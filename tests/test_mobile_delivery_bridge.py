"""Recipient and restart boundaries, without HA or live provider requests."""
from __future__ import annotations

import asyncio
from dataclasses import replace
from datetime import datetime, timezone
import importlib
from pathlib import Path
import sys
import time
from types import ModuleType, SimpleNamespace
import unittest
from unittest.mock import AsyncMock, patch

PACKAGE = '_delivery_bridge_security_test'
package = ModuleType(PACKAGE)
package.__path__ = [str((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm"))]
sys.modules[PACKAGE] = package
protocol = ModuleType(PACKAGE + '.mobile_protocol')
protocol.MobileProtocolError = type('MobileProtocolError', (ValueError,), {})
sys.modules[protocol.__name__] = protocol
bridge_module = importlib.import_module(PACKAGE + '.mobile_delivery_bridge')
transport_module = importlib.import_module(PACKAGE + '.mobile_cloud_transport')


class BridgeTestCase(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.record = {'profile_id': 'profile', 'device_id': 'device', 'status': 'active',
                       'assigned_user_id': 'user', 'usage_profile': 'personal', 'security_epoch': 1}
        self.user = {'id': 'user', 'enabled': True}
        self.target = {'enabled': True, 'rubise_profile_id': 'profile', 'rubise_mobile_device_id': 'device'}
        self.window_allowed = True
        self.events = []
        # Subscription keys are HA connection objects, which must be hashable.
        connection = type('Connection', (), {'send_event': lambda _, *args: self.events.append(args)})()
        storage = SimpleNamespace(data={'users': [self.user], 'notifications': {'devices': {'target': self.target}}},
                                  evaluate_user_access_window=lambda _: {'allowed': self.window_allowed})
        self.manager = SimpleNamespace(
            hass=SimpleNamespace(), storage=storage,
            devices=SimpleNamespace(get_by_profile=lambda _: self.record, server_generation='server',
                                    require_for_connection=lambda *_: self.record),
            _subscriptions={connection: {'sub': {'profile_id': 'profile', 'device_id': 'device',
                                                'notification_generation': 'connection', 'notification_ha_user_id': 'ha-user'}}},
            _require_subscription_authority=lambda *_: None,
            _current_incident_identity=lambda: ('episode', None, 1))
        self.bridge = bridge_module.NativeDeliveryBridge(self.manager)
        self.cloud = transport_module.HouseholdCloudTransport(self.manager, None, None)
        self.cloud.policy = lambda *_: (True, 1)
        self.cloud.send = AsyncMock(return_value={'status': 'accepted_by_fcm'})
        self.bridge.cloud = self.cloud
        self.box = bridge_module.DeliveryOutbox({'version': 1, 'pending': {}}, AsyncMock())
        self.ledger = bridge_module.DeliveryLedger(bridge_module.DeliveryLedger.empty(), AsyncMock())
        self.coordinator = bridge_module.DirectFirstDelivery(
            self.ledger, self.bridge.direct, self.bridge.send_cloud, self.bridge.policy,
            outbox=self.box, ack_seconds=.001, grace_seconds=0)
        self.bridge.coordinator = self.coordinator
        self.bridge.test_ledger = bridge_module.CloudTestLedger(
            {'version': 1, 'day': int(time.time()) // 86400, 'used': 0}, AsyncMock())

    async def asyncTearDown(self):
        await self.bridge.close()
        await self.coordinator.close()

    def payload(self):
        return {'message': 'private', 'data': {'rubise_native_envelope': {
            'notification_id': 'notification', 'delivery_id': 'delivery', 'profile_id': 'profile',
            'event_type': 'sensor_alert', 'created_at': datetime.now(timezone.utc).isoformat(),
            'title': 'Private', 'body': 'private'}}}

    def item(self, push_fallback='all'):
        return bridge_module.NotificationDelivery(
            'profile', 'device', 'notification', 'delivery', 1, self.payload(),
            expires_at=time.time() + 60, policy_epoch=1,
            authority=self.bridge.delivery_authority('profile', 'device'),
            push_fallback=push_fallback)


class BridgeSecurityTests(BridgeTestCase):
    async def test_current_user_and_window_checked_before_submit(self):
        self.user['enabled'] = False
        self.assertFalse(self.bridge.submit(self.target, self.payload())['accepted'])
        self.user['enabled'] = True
        self.window_allowed = False
        self.assertFalse(self.bridge.submit(self.target, self.payload())['accepted'])
        self.assertFalse(self.coordinator.pending)

    def resolve_payload(self):
        payload = self.payload()
        payload['data']['rubise_native_envelope'].update(
            event_type='incident_resolved', resolve=True, notification_id='resolve',
            delivery_id='resolve', incident_id='incident')
        return payload

    async def test_a_switched_off_or_held_phone_still_gets_the_incident_resolve_only(self):
        self.cloud.policy = lambda *_args, **_kwargs: (True, 1)
        # Switched off after the incident reached it.
        self.target['enabled'] = False
        self.assertFalse(self.bridge.submit(self.target, self.payload())['accepted'])
        self.assertTrue(self.bridge.submit(self.target, self.resolve_payload())['accepted'])
        await self.coordinator.close()
        self.coordinator.closed = False
        self.coordinator.pending.clear()
        # Held by its access window.
        self.target['enabled'] = True
        self.window_allowed = False
        self.assertFalse(self.bridge.submit(self.target, self.payload())['accepted'])
        self.assertTrue(self.bridge.submit(self.target, self.resolve_payload())['accepted'])
        # A lost phone (user disabled) gets nothing, not even a resolve.
        self.user['enabled'] = False
        self.assertFalse(self.bridge.submit(self.target, self.resolve_payload())['accepted'])

    async def test_a_held_phone_pulls_only_resolves(self):
        self.window_allowed = False
        resolve = replace(self.item(), payload=self.resolve_payload(), notification='resolve', delivery='resolve')
        for item in (self.item(), resolve):
            self.coordinator.pending[(item.profile, item.device, item.delivery)] = SimpleNamespace(
                item=item, persisted=True, acknowledged=asyncio.Event(), pull_generation=None)
        pulled = self.bridge.pull('profile', 'device', [])['deliveries']
        self.assertEqual([row['payload']['data']['rubise_native_envelope']['delivery_id'] for row in pulled],
                         ['resolve'])
        self.coordinator.pending.clear()

    async def test_visible_alert_lives_longer_only_for_an_app_that_can_show_it(self):
        self.record['app_version'] = '2.0'
        self.assertTrue(self.bridge.submit(self.target, self.payload())['accepted'])
        legacy = next(iter(self.coordinator.pending.values())).item
        self.assertLessEqual(legacy.expires_at, time.time() + 90)
        await self.coordinator.close()
        self.coordinator.closed = False
        self.coordinator.pending.clear()
        self.record['delivery_features'] = {'app_version': '2.0', 'features': ['visible_content_v1']}
        self.assertTrue(self.bridge.submit(self.target, self.payload())['accepted'])
        current = next(iter(self.coordinator.pending.values())).item
        self.assertGreater(current.expires_at, time.time() + 200)

    async def test_declared_features_end_when_the_app_version_changes(self):
        self.record.update(app_version='2.0', delivery_features={
            'app_version': '2.0', 'features': ['visible_content_v1', 'made_up']})
        self.assertEqual(frozenset({'visible_content_v1'}), self.bridge.features_for('profile', 'device'))
        self.assertEqual(frozenset(), self.bridge.features_for('profile', 'another-device'))
        self.record['app_version'] = '2.1'
        self.assertEqual(frozenset(), self.bridge.features_for('profile', 'device'))

    async def test_disconnected_collecting_phone_gets_push_without_catchup_storage(self):
        self.record.update(app_version='2.0', delivery_features={
            'app_version': '2.0', 'features': sorted(bridge_module.DELIVERY_FEATURES)})
        self.manager._subscriptions.clear()
        self.coordinator.features = self.bridge.delivery_features
        sent = asyncio.Event()

        async def send_cloud(*_):
            sent.set()
            return {'status': 'accepted_by_fcm'}

        self.cloud.send.side_effect = send_cloud
        self.assertIsNone(self.bridge.catchup_store)
        item = self.item()
        self.assertTrue(self.coordinator.submit(item)['accepted'])
        await asyncio.wait_for(sent.wait(), timeout=1)
        self.cloud.send.assert_awaited_once()
        self.assertEqual('content', self.cloud.send.await_args.args[1])
        self.assertEqual(bridge_module.DELIVERY_FEATURES, self.bridge.features_for('profile', 'device'))

    async def test_failed_catchup_write_falls_back_to_push_before_expiry(self):
        catchup = importlib.import_module(PACKAGE + '.mobile_delivery_catchup')
        self.bridge.catchup_store = catchup.MissedAlertStore(None, AsyncMock(side_effect=OSError('disk')))
        self.record.update(app_version='2.0', delivery_features={
            'app_version': '2.0', 'features': sorted(bridge_module.DELIVERY_FEATURES)})
        self.manager._subscriptions.clear()
        self.coordinator.features = self.bridge.delivery_features
        self.coordinator.collect = self.bridge.remember_missed
        sent = asyncio.Event()

        async def send_cloud(*_):
            sent.set()
            return {'status': 'accepted_by_fcm'}

        self.cloud.send.side_effect = send_cloud
        # This phone chose to have routine alerts wait for its next contact.
        self.assertTrue(self.coordinator.submit(self.item('urgent'))['accepted'])
        await asyncio.wait_for(sent.wait(), timeout=1)
        self.bridge.catchup_store.save.assert_awaited_once()
        self.assertEqual('content', self.cloud.send.await_args.args[1])

    async def test_successful_catchup_write_defers_push_and_ack_removes_the_row(self):
        catchup = importlib.import_module(PACKAGE + '.mobile_delivery_catchup')
        self.bridge.catchup_store = catchup.MissedAlertStore(None, AsyncMock())
        self.record.update(app_version='2.0', delivery_features={
            'app_version': '2.0', 'features': sorted(bridge_module.DELIVERY_FEATURES)})
        self.manager._subscriptions.clear()
        self.coordinator.features = self.bridge.delivery_features
        self.coordinator.collect = self.bridge.remember_missed
        self.coordinator.discard_collected = self.bridge._discard_collected
        collected = asyncio.Event()
        self.bridge.catchup_store.save.side_effect = lambda _: collected.set()
        item = self.item('urgent')
        self.coordinator.observe = self.bridge.record_attempt
        history = ModuleType(PACKAGE + '.notification_history')
        history.record_notification_delivery_attempt = AsyncMock()
        with patch.dict(sys.modules, {history.__name__: history}):
            self.assertTrue(self.coordinator.submit(item)['accepted'])
            pending = self.coordinator.pending[(item.profile, item.device, item.delivery)]
            await asyncio.wait_for(collected.wait(), timeout=1)
            self.assertTrue(pending.queued_for_collection)
            self.cloud.send.assert_not_awaited()
            self.assertTrue(self.bridge.confirm_receipt(
                item.profile, item.device, item.notification, item.delivery,
            ))
            await asyncio.wait_for(pending.task, timeout=1)
        history.record_notification_delivery_attempt.assert_awaited_once_with(
            self.manager.storage, item.delivery, 'direct', 'unavailable',
        )
        self.assertEqual([], self.bridge.catchup_store.rows(
            item.profile, item.device, self.bridge._missed_owner(self.record),
        ))
        self.assertEqual({}, self.bridge.routine_deliveries)

    async def test_phone_features_save_only_when_they_change(self):
        self.record['app_version'] = '2.0'
        self.manager.devices.data = {'devices': {'device': self.record}}
        self.manager.storage.save = AsyncMock()
        await self.bridge._remember_delivery_features('device', ['visible_content_v1', 'made_up'])
        await self.bridge._remember_delivery_features('device', ['visible_content_v1'])
        self.manager.storage.save.assert_awaited_once()
        self.assertEqual(['visible_content_v1'], self.record['delivery_features']['features'])

    async def test_failed_feature_save_leaves_the_record_unchanged(self):
        self.record['app_version'] = '2.0'
        self.manager.devices.data = {'devices': {'device': self.record}}
        self.manager.storage.save = AsyncMock(side_effect=OSError('disk'))
        with self.assertRaises(OSError):
            await self.bridge._remember_delivery_features('device', ['visible_content_v1'])
        self.assertNotIn('delivery_features', self.record)

    async def test_envelope_cannot_claim_another_profile(self):
        payload = self.payload()
        payload['data']['rubise_native_envelope']['profile_id'] = 'other-profile'
        self.assertEqual('delivery_profile_mismatch', self.bridge.submit(self.target, payload)['status'])

    async def test_direct_self_test_never_uses_cloud_fallback(self):
        payload = self.payload()
        payload['data']['rubise_native_envelope']['context'] = {
            'test': True, 'source': 'mobile_self_test', 'cloud_test_mode': None}
        self.assertTrue(self.bridge.submit(self.target, payload)['accepted'])
        await asyncio.sleep(.03)
        self.cloud.send.assert_not_called()
        self.assertFalse(self.ledger.data['attempts'])

    async def test_diagnostic_requires_one_use_self_bound_quota_reservation(self):
        payload = self.payload()
        envelope = payload['data']['rubise_native_envelope']
        envelope['context'] = {'cloud_test_mode': 'critical_content'}
        self.assertEqual('cloud_test_not_reserved', self.bridge.submit(self.target, payload)['status'])
        self.assertEqual(9, await self.bridge.reserve_cloud_test('profile', 'device', 'critical_content'))
        envelope.update(title='arbitrary text', body='private content', actions=[{'id': 'RUBISE_DISARM'}],
                        media=[{'url': '/private'}], speech={'text': 'private content'}, deep_link='/control',
                        privacy={'mode': 'hidden', 'public_body': 'private content'})
        self.assertTrue(self.bridge.submit(self.target, payload)['accepted'])
        item = self.coordinator.pending[('profile', 'device', 'delivery')].item
        native = item.payload['data']['rubise_native_envelope']
        self.assertEqual('notification_test', native['event_type'])
        self.assertEqual(bridge_module.TEST_BODY, native['body'])
        self.assertEqual(bridge_module.TEST_TITLE, native['title'])
        self.assertEqual([], native['actions'])
        self.assertEqual([], native['media'])
        self.assertNotIn('speech', native)
        self.assertNotIn('deep_link', native)
        self.assertEqual(bridge_module.TEST_BODY, native['privacy']['public_body'])
        self.assertNotIn('private content', repr(item.payload))
        self.assertEqual('cloud_test_not_reserved', self.bridge.submit(self.target, payload)['status'])
        self.assertEqual(1, self.bridge.test_ledger.data['used'])

    async def test_diagnostic_grant_cannot_cross_mode_device_or_deadline(self):
        payload = self.payload()
        payload['data']['rubise_native_envelope']['context'] = {'cloud_test_mode': 'critical_content'}
        await self.bridge.reserve_cloud_test('profile', 'other-device', 'critical_content')
        await self.bridge.reserve_cloud_test('profile', 'device', 'wake_recovery')
        self.assertEqual('cloud_test_not_reserved', self.bridge.submit(self.target, payload)['status'])
        await self.bridge.reserve_cloud_test('profile', 'device', 'critical_content')
        self.bridge.test_grants[('profile', 'device', 'critical_content')] = time.time() - 1
        self.assertEqual('cloud_test_not_reserved', self.bridge.submit(self.target, payload)['status'])

    async def test_suppressed_receipt_is_not_reported_as_handled(self):
        item = self.item()
        self.coordinator.submit(item, direct_only=True)
        await asyncio.sleep(.01)
        connection = next(iter(self.manager._subscriptions))
        reported = []
        self.bridge._report_device_presentation = lambda device, suppressed: reported.append(suppressed)
        message = {'profile_id': 'profile', 'notification_id': 'notification', 'delivery_id': 'delivery',
                   'notification_revision': 1, 'connection_generation': 'connection',
                   'presentation': 'suppressed'}
        result = self.bridge.acknowledge(connection, message, 'ha-user')
        self.assertEqual((True, False), (result['accepted'], result['handled']))
        self.assertEqual([True], reported)
        self.assertTrue(self.coordinator.pending[('profile', 'device', 'delivery')].device_suppressed)

    async def test_reassigned_or_new_server_cannot_receive_queued_payload(self):
        item = self.item()
        self.coordinator.submit(item, direct_only=True)
        await asyncio.sleep(.01)
        self.events.clear()
        self.record['assigned_user_id'] = 'replacement-user'
        self.user['id'] = 'replacement-user'
        self.assertFalse(self.bridge.relevant(item))
        self.assertIsNone(self.bridge.direct(item))
        self.assertEqual([], self.bridge.pull('profile', 'device', [])['deliveries'])
        self.record['assigned_user_id'] = self.user['id'] = 'user'
        self.manager.devices.server_generation = 'replacement-server'
        self.assertFalse(self.bridge.relevant(item))
        self.assertIsNone(self.bridge.direct(item))
        self.assertFalse(self.events)

    async def test_disabled_user_and_window_cannot_receive_live_outbox(self):
        item = self.item()
        self.coordinator.submit(item, direct_only=True)
        await asyncio.sleep(.01)
        self.events.clear()
        for enabled, allowed in ((False, True), (True, False)):
            self.user['enabled'], self.window_allowed = enabled, allowed
            self.assertIsNone(self.bridge.direct(item))
            self.assertEqual([], self.bridge.pull('profile', 'device', [])['deliveries'])
        self.assertFalse(self.events)

    async def test_managed_profile_owns_delivery_before_first_ready(self):
        self.assertFalse(self.bridge.enabled_profiles)
        self.assertTrue(self.bridge.handles(self.target))
        self.manager.devices.get_by_profile = lambda _: None
        self.bridge.enabled_profiles.add('profile')
        self.assertTrue(self.bridge.handles(self.target))

    async def test_notification_only_pull_omits_controls_but_legacy_pull_keeps_location(self):
        notification = self.item()
        location = replace(notification, notification='location', delivery='location', payload={
            'control': 'location_request', 'request': {'request_id': 'request'}})
        future_control = replace(notification, notification='control', delivery='control', payload={
            'control': 'future_control', 'secret': 'not-notification-content'})
        for item in (location, future_control, notification):
            self.coordinator.submit(item, direct_only=True)
        await asyncio.sleep(.01)
        restricted = self.bridge.pull('profile', 'device', [], notification_only=True)['deliveries']
        self.assertEqual([notification.payload], [row['payload'] for row in restricted])
        self.assertIsNone(self.coordinator.pending[('profile', 'device', 'location')].pull_generation)
        legacy = self.bridge.pull('profile', 'device', [])['deliveries']
        self.assertEqual('location_request', legacy[0]['event_type'])
        self.assertEqual(location.payload['request'], legacy[0]['request'])

    async def test_notification_only_ack_cannot_suppress_location_delivery(self):
        item = replace(self.item(), payload={'control': 'location_request', 'request': {'request_id': 'request'}})
        self.coordinator.submit(item, direct_only=True)
        await asyncio.sleep(.01)
        row = self.bridge.pull('profile', 'device', [])['deliveries'][0]
        ack = {'notification_id': item.notification, 'delivery_id': item.delivery,
               'notification_revision': item.revision, 'connection_generation': row['connection_generation']}
        self.bridge.pull('profile', 'device', [ack], acknowledgments_only=True, notification_only=True)
        self.assertFalse(self.coordinator.pending[('profile', 'device', 'delivery')].acknowledged.is_set())
        self.bridge.pull('profile', 'device', [ack], acknowledgments_only=True)
        self.assertTrue(self.coordinator.pending[('profile', 'device', 'delivery')].acknowledged.is_set())

    async def restore(self, item):
        await self.coordinator.close()
        await self.box.retain(item)
        self.bridge.coordinator = None
        with patch.object(bridge_module.DeliveryLedger, 'create', AsyncMock(return_value=self.ledger)), \
             patch.object(transport_module.HouseholdCloudTransport, 'create', AsyncMock(return_value=self.cloud)), \
             patch.object(bridge_module.DeliveryOutbox, 'create', AsyncMock(return_value=self.box)), \
             patch.object(bridge_module.CloudTestLedger, 'create', AsyncMock()):
            self.cloud.state = SimpleNamespace(data={'destinations': {}})
            await self.bridge.initialize()

    async def test_restore_is_direct_only_even_for_unattempted_critical_diagnostic(self):
        item = replace(self.item(), critical=True, episode='cloud-test-notification', test_mode='critical_content')
        await self.restore(item)
        await asyncio.sleep(.01)
        self.assertEqual(1, len(self.events))
        self.assertFalse(self.bridge.coordinator.pending[('profile', 'device', 'delivery')].cloud_allowed)
        self.assertFalse(self.ledger.data['attempts'])
        self.cloud.send.assert_not_awaited()

    async def test_direct_send_prefers_the_most_recently_readied_connection(self):
        newer_events = []
        newer = type('Connection', (), {'send_event': lambda _, *args: newer_events.append(args)})()
        stale = next(iter(self.manager._subscriptions))
        self.manager._subscriptions[stale]['sub']['notification_ready_sequence'] = 1
        self.manager._subscriptions[newer] = {'sub-2': {
            'profile_id': 'profile', 'device_id': 'device', 'notification_generation': 'newer',
            'notification_ha_user_id': 'ha-user', 'notification_ready_sequence': 2}}
        self.assertEqual('newer', self.bridge.direct(self.item()))
        self.assertEqual([], self.events)
        self.assertEqual(1, len(newer_events))

    async def test_restored_alarm_without_a_cloud_attempt_may_still_use_cloud(self):
        item = replace(self.item(), critical=True, episode='episode')
        await self.restore(item)
        self.assertTrue(self.bridge.coordinator.pending[('profile', 'device', 'delivery')].cloud_allowed)

    async def test_restored_alarm_never_repeats_a_cloud_attempt(self):
        item = replace(self.item(), critical=True, episode='episode')
        self.assertIsNotNone(await self.ledger.reserve(item, 'wake'))
        await self.restore(item)
        self.assertFalse(self.bridge.coordinator.pending[('profile', 'device', 'delivery')].cloud_allowed)

    async def test_restored_routine_notice_stays_direct_only(self):
        await self.restore(self.item())
        self.assertFalse(self.bridge.coordinator.pending[('profile', 'device', 'delivery')].cloud_allowed)

    async def test_restore_discards_unbound_legacy_work(self):
        await self.restore(replace(self.item(), authority=None))
        self.assertFalse(self.bridge.coordinator.pending)
        self.assertFalse(self.box.restore())

    async def recover_with_store(self, item, *, expired=False):
        catchup = importlib.import_module(PACKAGE + '.mobile_delivery_catchup')
        store = catchup.MissedAlertStore({'version': 1, 'devices': {}}, AsyncMock())
        self.record.update(app_version='2.0', delivery_features={
            'app_version': '2.0', 'features': ['notification_catchup_v1']})
        self.manager.devices.data = {'devices': {'device': self.record}}
        await self.coordinator.close()
        await self.box.retain(item)
        return store, expired

    async def run_recovery(self, store, expired):
        catchup = importlib.import_module(PACKAGE + '.mobile_delivery_catchup')
        if expired:
            self.box.clock = lambda: time.time() + 3600
        self.bridge.coordinator = None
        self.cloud.state = SimpleNamespace(data={'destinations': {}})
        with patch.object(bridge_module.DeliveryLedger, 'create', AsyncMock(return_value=self.ledger)), \
             patch.object(transport_module.HouseholdCloudTransport, 'create', AsyncMock(return_value=self.cloud)), \
             patch.object(bridge_module.DeliveryOutbox, 'create', AsyncMock(return_value=self.box)), \
             patch.object(bridge_module.CloudTestLedger, 'create', AsyncMock()), \
             patch.object(catchup.MissedAlertStore, 'create', AsyncMock(return_value=store)):
            await self.bridge.initialize()

    async def test_restart_never_hands_a_previous_owners_alert_to_the_next_owner(self):
        for expired in (False, True):
            with self.subTest(expired=expired):
                await self.asyncSetUp()
                store, flag = await self.recover_with_store(self.item(), expired=expired)
                self.record['assigned_user_id'] = 'next-owner'
                self.user['id'] = 'next-owner'
                self.record['security_epoch'] += 1
                await self.run_recovery(store, flag)
                self.assertEqual({}, store.data['devices'])
                await self.bridge.close()

    async def test_restart_keeps_an_expired_alert_for_its_own_owner(self):
        store, flag = await self.recover_with_store(self.item(), expired=True)
        await self.run_recovery(store, flag)
        rows = store.rows('profile', 'device', self.bridge._missed_owner(self.record))
        self.assertEqual(['delivery'], [row['delivery'] for row in rows])

    async def test_expired_outbox_write_failure_keeps_delivery_available(self):
        store, expired = await self.recover_with_store(self.item(), expired=True)
        with patch.object(self.box, 'remove', AsyncMock(side_effect=OSError('disk unavailable'))):
            await self.run_recovery(store, expired)
        self.assertFalse(self.bridge.coordinator.closed)
        self.assertTrue(self.box.expired())
        alive = replace(self.item(), delivery='new-delivery', expires_at=self.box.clock() + 60)
        self.assertTrue(self.bridge.coordinator.submit(alive, direct_only=True)['accepted'])

    async def test_restore_discards_reassigned_work(self):
        item = self.item()
        self.record['security_epoch'] += 1
        await self.restore(item)
        self.assertFalse(self.bridge.coordinator.pending)
        self.assertFalse(self.box.restore())


class EscalationTestDeliveryTests(unittest.IsolatedAsyncioTestCase):
    """A test of an alarm message has no incident, and must still arrive."""

    asyncSetUp = BridgeSecurityTests.asyncSetUp
    asyncTearDown = BridgeSecurityTests.asyncTearDown
    payload = BridgeSecurityTests.payload

    def escalation_test(self, **extra):
        payload = self.payload()
        payload['data']['rubise_native_envelope'].update(
            event_type='alarm_escalation', notification_type='alarm_escalation',
            incident_id='test_incident', replacement_id='rubise_incident_alarm_test_incident',
            requested_severity='emergency', actions=[{'id': 'RUBISE_DISARM'}], media=[{'kind': 'image'}],
            context={'test': True, 'source': 'config_panel', 'incident_id': 'test_incident'},
            presentation={'severity': 'emergency', 'behavior': 'vibrate', 'alarm_stream': True,
                          'alarm_sound': True, 'style': 'full_screen', 'persistent': True,
                          'insistent': True, 'intent': {'v': 1}},
            privacy={'mode': 'full', 'effective_mode': 'full', 'classification': 'ordinary',
                     'actions_allowed': True, 'media_allowed': True}, **extra)
        return payload

    async def sent(self):
        for _ in range(100):
            if self.events:
                return self.events[-1][1]['payload']['data']['rubise_native_envelope']
            await asyncio.sleep(0)
        self.fail('the test notification never reached the phone')

    async def test_it_reaches_a_phone_with_no_active_incident(self):
        self.manager._current_incident_identity = lambda: (None, None, 1)
        self.assertTrue(self.bridge.submit(self.target, self.escalation_test())['accepted'])
        self.assertEqual('notification_test', (await self.sent())['event_type'])

    async def test_it_cannot_ring_or_act_like_an_alarm(self):
        self.manager._current_incident_identity = lambda: (None, None, 1)
        self.bridge.submit(self.target, self.escalation_test())
        envelope = await self.sent()
        for key in ('alarm_sound', 'insistent', 'persistent', 'style', 'intent'):
            self.assertNotIn(key, envelope['presentation'])
        self.assertIs(False, envelope['presentation']['alarm_stream'])
        self.assertEqual('high', envelope['presentation']['severity'])
        self.assertEqual('vibrate', envelope['presentation']['behavior'])
        self.assertEqual('high', envelope['requested_severity'])
        self.assertEqual(([], []), (envelope['actions'], envelope['media']))
        self.assertIs(False, envelope['privacy']['actions_allowed'])
        self.assertNotIn('incident_id', envelope)
        self.assertNotIn('replacement_id', envelope)
        self.assertIn('No alarm action', envelope['body'])

    async def test_it_leaves_no_incident_state_behind(self):
        self.manager._current_incident_identity = lambda: (None, None, 1)
        self.bridge.submit(self.target, self.escalation_test())
        item = next(iter(self.coordinator.pending.values())).item
        self.assertFalse(item.critical)
        self.assertIsNone(item.episode)
        self.assertEqual({}, self.bridge.open_alerts)

    async def test_a_failed_test_is_not_kept_as_a_missed_alert(self):
        self.manager._current_incident_identity = lambda: (None, None, 1)
        self.record.update(app_version='2.0', delivery_features={
            'app_version': '2.0', 'features': [bridge_module.CATCHUP_FEATURE]})
        self.bridge.catchup_store = SimpleNamespace(add=AsyncMock())
        self.bridge.submit(self.target, self.escalation_test())
        item = next(iter(self.coordinator.pending.values())).item
        await self.bridge.remember_missed(item)
        self.bridge.catchup_store.add.assert_not_awaited()

    async def test_it_cannot_replace_a_real_alarm_on_the_phone(self):
        real = self.payload()
        real['data']['rubise_native_envelope'].update(event_type='alarm_triggered', incident_id='episode')
        self.assertTrue(self.bridge.submit(self.target, real)['accepted'])
        test = self.escalation_test()
        test['data']['rubise_native_envelope'].update(
            notification_id='test-notification', delivery_id='test-delivery', incident_id='episode')
        self.assertTrue(self.bridge.submit(self.target, test)['accepted'])
        original = self.coordinator.pending[('profile', 'device', 'delivery')]
        self.assertFalse(original.superseded)

    async def test_a_real_alarm_for_an_ended_incident_is_still_refused(self):
        self.manager._current_incident_identity = lambda: (None, None, 1)
        real = self.payload()
        real['data']['rubise_native_envelope'].update(event_type='alarm_triggered', incident_id='old')
        with patch.object(self.bridge, '_keep_missed', AsyncMock()):
            self.assertEqual('incident_ended', self.bridge.submit(self.target, real)['status'])
            await asyncio.sleep(0)


class ReconnectDuringAlarmTests(unittest.IsolatedAsyncioTestCase):
    """Task 1.10: a phone that returns during an alarm is told, exactly once."""

    REPLACEMENT = 'rubise_incident_alarm_episode'
    asyncTearDown = BridgeSecurityTests.asyncTearDown
    payload = BridgeSecurityTests.payload
    item = BridgeSecurityTests.item

    async def asyncSetUp(self):
        await BridgeSecurityTests.asyncSetUp(self)
        self.manager.alarm = SimpleNamespace(alarm_state='triggered')
        self.coordinator.observe = self.bridge.record_attempt
        self.connection = next(iter(self.manager._subscriptions))

    def alarm_payload(self, delivery='alarm-delivery', event='alarm_triggered', seconds_left=.04, **envelope):
        ttl = 600 if event.startswith('sos_') else 300
        created = datetime.fromtimestamp(time.time() - ttl + seconds_left, timezone.utc)
        return {'message': 'Alarm', 'data': {'rubise_native_envelope': {
            'notification_id': delivery, 'delivery_id': delivery, 'profile_id': 'profile',
            'event_type': event, 'created_at': created.isoformat(), 'incident_id': 'episode',
            'replacement_id': self.REPLACEMENT, 'title': 'Alarm', 'body': 'Front door', **envelope}}}

    async def settled(self):
        for _ in range(200):
            if not self.coordinator.pending:
                return
            await asyncio.sleep(.005)
        self.fail('delivery did not finish')

    async def missed_alert(self, **kwargs):
        self.assertTrue(self.bridge.submit(self.target, self.alarm_payload(**kwargs))['accepted'])
        await self.settled()
        self.events.clear()

    async def reconnect(self):
        await self.bridge.ready(self.connection, 'profile', 'ha-user')
        await asyncio.sleep(0)
        await asyncio.sleep(.002)

    def frames(self):
        return [args[1] for args in self.events]

    async def test_returning_phone_gets_the_alarm_with_the_same_ids(self):
        await self.missed_alert()
        await self.reconnect()
        self.assertEqual(1, len(self.frames()))
        frame = self.frames()[0]
        envelope = frame['payload']['data']['rubise_native_envelope']
        # The same delivery ID is what lets the phone drop it if a push got there first.
        self.assertEqual('alarm-delivery', envelope['delivery_id'])
        self.assertEqual(self.REPLACEMENT, envelope['replacement_id'])
        self.assertGreater(frame['expires_at'], time.time() * 1000)

    async def test_resend_uses_only_the_live_connection(self):
        await self.missed_alert()
        self.cloud.send.reset_mock()
        await self.reconnect()
        pending = self.coordinator.pending[('profile', 'device', 'alarm-delivery')]
        self.assertFalse(pending.cloud_allowed)
        self.cloud.send.assert_not_awaited()

    async def test_newest_alert_for_the_incident_is_the_one_resent(self):
        await self.missed_alert(delivery='first')
        await self.missed_alert(delivery='reminder', event='alarm_still_triggered_reminder')
        await self.reconnect()
        self.assertEqual(['reminder'], [frame['payload']['data']['rubise_native_envelope']['delivery_id']
                                        for frame in self.frames()])

    async def test_alert_the_phone_acknowledged_is_not_resent(self):
        # Far from its deadline, so a busy machine can't let it expire first.
        self.bridge.submit(self.target, self.alarm_payload(seconds_left=30))
        await asyncio.sleep(0)
        await asyncio.sleep(.001)
        self.assertTrue(self.acknowledge())
        await self.settled()
        self.events.clear()
        await self.reconnect()
        self.assertEqual([], self.frames())

    def acknowledge(self, **changes):
        pending = self.coordinator.pending.get(('profile', 'device', 'alarm-delivery'))
        return pending is not None and self.coordinator.acknowledge(**{
            'profile': 'profile', 'device': 'device', 'notification': 'alarm-delivery',
            'delivery': 'alarm-delivery', 'revision': 1, 'generation': pending.generation, **changes})

    async def alert_that_ran_out(self):
        """Sent and never confirmed. No real deadline, so a busy machine can't miss it."""
        async def run(pending):
            pending.generation = self.coordinator.direct(pending.item)

        self.coordinator._run = run
        await self.missed_alert(seconds_left=30)

    async def confirmed_at_the_deadline(self, confirm):
        """Confirm while the expired alert is being written down as unconfirmed."""
        catchup = importlib.import_module(PACKAGE + '.mobile_delivery_catchup')
        self.bridge.catchup_store = catchup.MissedAlertStore({'version': 1, 'devices': {}}, AsyncMock())
        self.bridge.features_for = lambda *_: frozenset({'notification_catchup_v1'})
        self.coordinator.missed = self.bridge.remember_missed
        self.coordinator.discard_collected = self.bridge._discard_collected
        accepted, statuses = [], []
        keep = self.coordinator.missed

        async def observe(item, channel, status):
            statuses.append((channel, status))
            await self.bridge.record_attempt(item, channel, status)

        async def missed(item):
            await keep(item)
            accepted.append(confirm())

        self.coordinator.observe, self.coordinator.missed = observe, missed
        await self.alert_that_ran_out()
        self.assertEqual([True], accepted)
        return statuses

    async def test_alert_acknowledged_right_at_its_deadline_is_not_resent(self):
        statuses = await self.confirmed_at_the_deadline(self.acknowledge)
        self.assertEqual([('direct', 'unconfirmed'), ('direct', 'handled')], statuses[-2:])
        self.assertFalse(self.bridge.unconfirmed_alerts)
        self.assertFalse(self.bridge.catchup_store.contains(
            'profile', 'device', self.bridge._missed_owner(self.record), 'alarm-delivery'))
        await self.reconnect()
        self.assertEqual([], self.frames())

    async def test_alert_a_receipt_confirmed_right_at_its_deadline_is_not_resent(self):
        statuses = await self.confirmed_at_the_deadline(lambda: self.coordinator.confirm_receipt(
            profile='profile', device='device', notification='alarm-delivery', delivery='alarm-delivery'))
        self.assertEqual([('direct', 'unconfirmed'), ('device', 'handled')], statuses[-2:])
        await self.reconnect()
        self.assertEqual([], self.frames())

    async def test_alert_the_phone_hid_right_at_its_deadline_is_still_missed(self):
        statuses = await self.confirmed_at_the_deadline(lambda: self.acknowledge(suppressed=True))
        self.assertEqual([('direct', 'unconfirmed'), ('direct', 'device_suppressed')], statuses[-2:])
        self.assertTrue(self.bridge.catchup_store.contains(
            'profile', 'device', self.bridge._missed_owner(self.record), 'alarm-delivery'))
        await self.reconnect()
        self.assertEqual(1, len(self.frames()))

    async def test_confirmation_is_never_accepted_after_the_last_check(self):
        """Once nothing would act on it any more, the phone must not hear yes."""
        accepted = []
        remove = self.box.remove

        async def last_step(item):
            await remove(item)
            # Runs as soon as the delivery has finished its last step.
            asyncio.get_running_loop().call_soon(lambda: accepted.append(self.acknowledge()))

        self.box.remove = last_step
        await self.alert_that_ran_out()
        await asyncio.sleep(.01)
        self.assertEqual([False], accepted)

    async def test_alert_stays_confirmed_when_home_assistant_cannot_save(self):
        self.ledger.save = AsyncMock(side_effect=OSError('disk full'))
        self.bridge.submit(self.target, self.alarm_payload(seconds_left=30))
        await asyncio.sleep(.001)
        with self.assertLogs(level='WARNING'):
            self.assertTrue(self.acknowledge())
            await self.settled()
        self.events.clear()
        await self.reconnect()
        self.assertEqual([], self.frames())

    async def test_alert_a_push_receipt_confirmed_is_not_resent(self):
        await self.missed_alert()
        await self.bridge.forget_missed('profile', 'device', 'alarm-delivery')
        await self.reconnect()
        self.assertEqual([], self.frames())

    async def test_alert_collected_by_check_in_is_not_resent(self):
        catchup = importlib.import_module(PACKAGE + '.mobile_delivery_catchup')
        self.bridge.catchup_store = catchup.MissedAlertStore({'version': 1, 'devices': {}}, AsyncMock())
        await self.missed_alert()
        await self.bridge.catch_up('profile', 'device', ['alarm-delivery'])
        await self.reconnect()
        self.assertEqual([], self.frames())

    async def test_live_delivery_is_replayed_once_not_doubled(self):
        self.bridge.submit(self.target, self.alarm_payload(seconds_left=.5))
        await asyncio.sleep(.01)
        self.events.clear()
        await self.reconnect()
        self.assertEqual(1, len(self.frames()))
        self.assertEqual(1, len(self.coordinator.pending))

    async def test_each_reconnect_reuses_one_delivery_id(self):
        await self.missed_alert()
        await self.reconnect()
        await self.reconnect()
        ids = {frame['payload']['data']['rubise_native_envelope']['delivery_id'] for frame in self.frames()}
        self.assertEqual({'alarm-delivery'}, ids)
        self.assertEqual(1, len(self.coordinator.pending))

    async def test_nothing_is_sent_after_the_alarm_ends(self):
        await self.missed_alert()
        self.manager._current_incident_identity = lambda: (None, None, None)
        await self.reconnect()
        self.assertEqual([], self.frames())
        self.assertEqual({}, self.bridge.open_alerts)

    async def test_nothing_is_sent_after_the_alarm_reset_itself_to_armed(self):
        # A watchdog reset returns to armed but leaves the incident ID set.
        await self.missed_alert()
        self.manager.alarm.alarm_state = 'armed_away'
        await self.reconnect()
        self.assertEqual([], self.frames())
        self.assertEqual({}, self.bridge.open_alerts)

    async def test_active_sos_is_resent_whatever_the_alarm_state(self):
        self.manager._current_incident_identity = lambda: (None, 'episode', 'active')
        self.manager.alarm.alarm_state = 'disarmed'
        await self.missed_alert(event='sos_incident_created')
        await self.reconnect()
        self.assertEqual(1, len(self.frames()))

    async def test_a_late_alarm_for_an_ended_incident_is_refused_and_kept_for_check_in(self):
        catchup = importlib.import_module(PACKAGE + '.mobile_delivery_catchup')
        self.bridge.catchup_store = catchup.MissedAlertStore({'version': 1, 'devices': {}}, AsyncMock())
        self.record.update(app_version='2.0', delivery_features={
            'app_version': '2.0', 'features': ['notification_catchup_v1']})
        self.manager._current_incident_identity = lambda: (None, None, None)
        result = self.bridge.submit(self.target, self.alarm_payload(seconds_left=30))
        self.assertEqual((False, 'incident_ended'), (result['accepted'], result['status']))
        self.assertFalse(self.coordinator.pending)
        self.assertEqual({}, self.bridge.open_alerts)
        await asyncio.sleep(.01)
        rows = self.bridge.catchup_store.rows('profile', 'device', self.bridge._missed_owner(self.record))
        self.assertEqual(['alarm-delivery'], [row['delivery'] for row in rows])

    async def test_a_new_incident_is_never_refused_because_of_an_older_one(self):
        old = self.alarm_payload(delivery='old-clear', event='incident_resolved', seconds_left=30,
                                 incident_id='older-episode', resolve=True)
        self.assertTrue(self.bridge.submit(self.target, old)['accepted'])
        result = self.bridge.submit(self.target, self.alarm_payload(delivery='new-alarm', seconds_left=30))
        self.assertTrue(result['accepted'])
        self.assertFalse(self.coordinator.pending[('profile', 'device', 'old-clear')].superseded)

    async def test_a_late_sos_for_an_ended_incident_is_refused(self):
        self.manager._current_incident_identity = lambda: ('another-alarm', None, None)
        result = self.bridge.submit(self.target, self.alarm_payload(event='sos_incident_created', seconds_left=30))
        self.assertEqual('incident_ended', result['status'])

    async def test_a_critical_self_test_is_not_treated_as_an_ended_incident(self):
        self.manager._current_incident_identity = lambda: (None, None, None)
        for source in ('mobile_self_test', 'config_panel'):
            with self.subTest(source=source):
                payload = self.alarm_payload(delivery=f'test-{source}', seconds_left=30,
                                             context={'test': True, 'source': source})
                self.assertTrue(self.bridge.submit(self.target, payload)['accepted'])

    async def test_phone_never_sent_this_alarm_gets_nothing(self):
        await self.reconnect()
        self.assertEqual([], self.frames())

    async def test_incident_control_matches_a_pending_delivery_in_current_authority(self):
        self.assertFalse(self.bridge.has_incident_delivery(self.target, 'episode'))
        self.assertTrue(self.bridge.submit(self.target, self.alarm_payload(seconds_left=30))['accepted'])
        self.assertTrue(self.bridge.has_incident_delivery(self.target, 'episode'))
        self.assertFalse(self.bridge.has_incident_delivery(self.target, 'different-episode'))
        self.record['security_epoch'] += 1
        self.assertFalse(self.bridge.has_incident_delivery(self.target, 'episode'))

    async def test_other_phone_alert_is_not_sent_here(self):
        await self.missed_alert()
        moved = {key: replace(item, device='other-device') for key, item in self.bridge.open_alerts.items()}
        self.bridge.open_alerts = {('profile', 'other-device', key[2]): item for key, item in moved.items()}
        await self.reconnect()
        self.assertEqual([], self.frames())

    async def test_phone_reassigned_during_the_outage_gets_nothing(self):
        await self.missed_alert()
        self.record['security_epoch'] += 1
        await self.reconnect()
        self.assertEqual([], self.frames())

    async def test_duress_is_never_resent(self):
        for envelope in ({'event': 'duress_incident_created'},
                         {'privacy': {'classification': 'duress'}}):
            with self.subTest(envelope=envelope):
                event = envelope.get('event', 'sos_incident_created')
                extra = {key: value for key, value in envelope.items() if key != 'event'}
                self.manager._current_incident_identity = lambda: (None, 'episode', 'active')
                await self.missed_alert(event=event, **extra)
                await self.reconnect()
                self.assertEqual([], self.frames())

    async def test_entry_delay_notice_is_not_resent(self):
        self.assertFalse(self.bridge._remember_open_alert(replace(
            self.item(), critical=True, episode='episode', low_priority=True)))

    async def test_alert_interrupted_by_a_restart_can_still_be_resent(self):
        item = replace(self.item(), critical=True, episode='episode', expires_at=time.time() - 1)
        self.assertTrue(self.bridge._remember_open_alert(item))
        await self.reconnect()
        self.assertEqual(1, len(self.frames()))


class PhoneNoticeTests(BridgeTestCase):
    """The repair notices that say a phone doesn't confirm alarms."""

    OLD = {'profile_id': 'old', 'device_id': 'old-device', 'status': 'active', 'platform': 'android',
           'device_name': 'Pixel', 'usage_profile': 'personal', 'assigned_user_id': 'user', 'ha_user_id': 'ha-user',
           'created_at': '2026-12-01T10:00:00+00:00', 'last_seen_at': '2026-12-26T04:09:17+00:00'}
    NEW = {**OLD, 'profile_id': 'new', 'device_id': 'new-device',
           'created_at': '2026-12-26T04:29:44+00:00', 'last_seen_at': '2026-12-30T17:00:00+00:00'}

    async def asyncSetUp(self):
        await super().asyncSetUp()
        self.issues = {}
        registry = ModuleType('homeassistant.helpers.issue_registry')
        registry.IssueSeverity = SimpleNamespace(WARNING='warning')
        registry.async_get = lambda _hass: SimpleNamespace(issues=self.issues)
        registry.async_create_issue = lambda _hass, domain, issue, **kw: self.issues.__setitem__((domain, issue), kw)
        registry.async_delete_issue = lambda _hass, domain, issue: self.issues.pop((domain, issue), None)
        helpers, util = ModuleType('homeassistant.helpers'), ModuleType('homeassistant.util')
        helpers.issue_registry = registry
        util.dt = SimpleNamespace(as_local=lambda value: value)
        modules = patch.dict(sys.modules, {
            'homeassistant': ModuleType('homeassistant'), 'homeassistant.helpers': helpers,
            'homeassistant.helpers.issue_registry': registry, 'homeassistant.util': util})
        modules.start()
        self.addCleanup(modules.stop)
        self.push = True
        self.cloud.state = SimpleNamespace(policy=lambda *_: (self.push, 1))
        self.phones(self.OLD)

    def phones(self, *records):
        self.records = {record['device_id']: dict(record) for record in records}
        self.manager.devices.data = {'devices': self.records}
        self.manager.devices.get_by_profile = lambda profile: next(
            (record for record in self.records.values() if record['profile_id'] == profile), None)

    def alarm(self, delivery='alarm', record=None):
        record = record or self.OLD
        return replace(self.item(), profile=record['profile_id'], device=record['device_id'], delivery=delivery,
                       critical=True, episode='episode', expires_at=1000)

    def miss(self, count=3, record=None):
        for number in range(count):
            self.bridge._track_alert_confirmation(self.alarm(f'alarm-{number}', record), 'direct', 'unconfirmed')

    def shown(self):
        return sorted(issue['translation_key'] for issue in self.issues.values())

    def sweep(self):
        self.bridge.refresh_phone_notices()
        self.bridge.refresh_check_in_issues()
        self.bridge._drop_stale_notices()

    async def test_admin_is_told_after_three_missed_alarms_until_one_is_confirmed(self):
        routine = replace(self.alarm(), critical=False)
        for _ in range(5):
            self.bridge._track_alert_confirmation(routine, 'direct', 'unconfirmed')
        self.miss(2)
        self.assertEqual([], self.shown())
        self.miss(3)
        self.assertEqual(['native_notifications_unconfirmed'], self.shown())
        self.assertEqual({'device': 'Pixel'}, next(iter(self.issues.values()))['translation_placeholders'])
        self.sweep()
        self.assertEqual(['native_notifications_unconfirmed'], self.shown())
        self.bridge._track_alert_confirmation(routine, 'device', 'handled')
        self.assertEqual([], self.shown())

    async def test_a_late_receipt_for_an_alarm_shown_in_time_clears_the_notice(self):
        self.miss()
        self.bridge.confirm_receipt('old', 'old-device', 'notification', 'alarm-1', displayed_at=990)
        self.assertEqual([], self.shown())
        # The two others still count.
        self.bridge._track_alert_confirmation(self.alarm('alarm-9'), 'direct', 'unconfirmed')
        self.assertEqual(['native_notifications_unconfirmed'], self.shown())

    async def test_an_alarm_shown_too_late_was_still_missed(self):
        self.miss()
        self.bridge.confirm_receipt('old', 'old-device', 'notification', 'alarm-1', displayed_at=5000)
        self.bridge.confirm_receipt('old', 'old-device', 'notification', 'alarm-1')
        self.bridge.confirm_receipt('old', 'old-device', 'notification', 'another', displayed_at=990)
        self.assertEqual(['native_notifications_unconfirmed'], self.shown())

    async def test_a_notice_from_before_a_reload_clears_with_the_next_confirmation(self):
        self.miss()
        reloaded = bridge_module.NativeDeliveryBridge(self.manager)
        reloaded._track_alert_confirmation(self.alarm(), 'direct', 'handled')
        self.assertEqual([], self.shown())

    async def test_notices_of_a_removed_phone_go_away(self):
        self.miss()
        self.issues[('home_alarm', 'native_notifications_blocked_0123456789abcdef')] = {'translation_key': 'left'}
        self.issues[('home_alarm', 'native_notification_store_recovered')] = {'translation_key': 'store'}
        self.issues[('other', 'native_notifications_blocked_0123456789abcdef')] = {'translation_key': 'other'}
        self.records['old-device']['status'] = 'revoked'
        self.sweep()
        self.assertEqual(['other', 'store'], self.shown())
        self.assertEqual({}, self.bridge.unconfirmed_alerts)

    async def test_an_old_registration_is_named_instead_of_blaming_the_phone(self):
        self.phones(self.OLD, self.NEW)
        self.miss()
        self.assertEqual(['native_phone_replaced'], self.shown())
        self.assertEqual({'device': 'Pixel', 'last_seen': '2026-12-26'},
                         next(iter(self.issues.values()))['translation_placeholders'])
        self.sweep()
        self.assertEqual(['native_phone_replaced'], self.shown())
        # The phone in use is still judged on its own.
        self.miss(record=self.NEW)
        self.assertEqual(['native_notifications_unconfirmed', 'native_phone_replaced'], self.shown())
        self.records['old-device']['status'] = 'revoked'
        self.sweep()
        self.assertEqual(['native_notifications_unconfirmed'], self.shown())

    async def test_a_silent_phone_that_comes_back_is_a_second_phone(self):
        self.phones(self.OLD, self.NEW)
        self.sweep()
        self.assertEqual(['native_phone_replaced'], self.shown())
        self.records['old-device']['last_seen_at'] = '2026-12-30T18:00:00+00:00'
        self.sweep()
        self.assertEqual([], self.shown())

    async def test_only_the_same_persons_same_phone_counts_as_replaced(self):
        for change in ({'device_name': 'Tablet'}, {'assigned_user_id': 'other'}, {'ha_user_id': 'other'},
                       {'usage_profile': 'notification_only'}, {'platform': 'ios'}, {'status': 'pending'},
                       {'created_at': '2026-12-20T00:00:00+00:00'}, {'created_at': None},
                       {'last_seen_at': None}):
            with self.subTest(change):
                self.phones(self.OLD, {**self.NEW, **change})
                self.sweep()
                self.assertEqual([], self.shown())
        panel = {'usage_profile': 'shared_alarm_interface', 'assigned_user_id': None}
        self.phones({**self.OLD, **panel}, {**self.NEW, **panel})
        self.sweep()
        self.assertEqual([], self.shown())

    async def test_without_backup_delivery_the_notice_says_so(self):
        self.push = False
        self.miss()
        self.assertEqual(['native_notifications_push_off'], self.shown())
        self.sweep()
        self.assertEqual(['native_notifications_push_off'], self.shown())
        self.push = True
        self.sweep()
        self.assertEqual([], self.shown())
        self.miss(2)
        self.assertEqual([], self.shown())

    async def test_an_alarm_panel_checks_in_only_with_an_app_that_can(self):
        self.phones({**self.OLD, 'usage_profile': 'shared_alarm_interface', 'assigned_user_id': None,
                     'app_version': '2.0'})
        both = [bridge_module.CATCHUP_FEATURE, bridge_module.NATURAL_DELIVERY_FEATURE]
        declared = lambda *extra: self.records['old-device'].update(
            delivery_features={'app_version': '2.0', 'features': ['visible_content_v1', *both, *extra]})
        self.bridge.catchup_store = SimpleNamespace(is_overdue=lambda *_: True)
        self.bridge.refresh_location_precision_issues = lambda: None
        # Without this, routine alerts would wait for a check-in that never comes.
        declared()
        self.assertEqual({'visible_content_v1'}, self.bridge.features_for('old', 'old-device'))
        self.sweep()
        self.assertEqual([], self.shown())
        declared(bridge_module.PANEL_CATCHUP_FEATURE)
        self.assertLessEqual(set(both), self.bridge.features_for('old', 'old-device'))
        self.sweep()
        self.assertEqual(['native_phone_check_in_overdue'], self.shown())
        # A phone was never affected.
        declared()
        self.records['old-device']['usage_profile'] = 'personal'
        self.assertLessEqual(set(both), self.bridge.features_for('old', 'old-device'))

    async def test_an_alarm_panel_without_backup_delivery_is_told_too(self):
        self.push = False
        self.phones({**self.OLD, 'usage_profile': 'shared_alarm_interface', 'assigned_user_id': None})
        self.miss()
        self.assertEqual(['native_notifications_push_off'], self.shown())

    async def test_an_old_registration_gets_only_one_notice(self):
        self.phones(self.OLD, self.NEW)
        self.bridge.features_for = lambda *_: frozenset({bridge_module.CATCHUP_FEATURE})
        self.bridge.refresh_location_precision_issues = lambda: None
        self.bridge.catchup_store = SimpleNamespace(is_overdue=lambda profile, _device: profile == 'old')
        self.sweep()
        self.assertEqual(['native_phone_replaced'], self.shown())

    async def test_every_notice_has_its_text(self):
        import json
        strings = json.loads((Path(bridge_module.__file__).parent / 'strings.json').read_text(encoding='utf-8'))
        for key, fields in {'native_phone_replaced': {'{device}', '{last_seen}'},
                            'native_notifications_push_off': {'{device}'}}.items():
            for field in fields:
                self.assertIn(field, strings['issues'][key]['description'])
