from __future__ import annotations

import asyncio
import copy
import ast
import sys
import importlib.util
from pathlib import Path
import unittest
import base64
from types import SimpleNamespace
from datetime import datetime, timezone
from unittest.mock import AsyncMock, patch
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec
if "test_sensor_alerts_expansion" in sys.modules:
    notifications = sys.modules["test_sensor_alerts_expansion"].notifications
else:
    from tests.test_sensor_alerts_expansion import notifications

spec = importlib.util.spec_from_file_location(
    f"{notifications.__package__}.device_sensor_alert_store_test", (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "device_sensor_alerts.py")
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)
DeviceAlertStore = module.DeviceAlertStore
DeviceAlertError = module.DeviceAlertError


async def accept_notification(*_args, **kwargs):
    target = kwargs['target_device_id']
    kwargs['delivery_reports'][target] = {'accepted': True}
    return {target}


class Storage:
    def __init__(self):
        self.data = {"unrelated": {"keep": True}}
        self._persistence_lock = asyncio.Lock()
        self._config_transaction_lock = asyncio.Lock()
        self.disk = copy.deepcopy(self.data)
        self.fail = False

    async def _save_system_restore_state_locked(self, **kwargs):
        if self.fail:
            raise OSError("disk unavailable")
        self.disk = copy.deepcopy(self.data)

    async def save(self, **kwargs):
        await self._save_system_restore_state_locked(**kwargs)


class DeviceAlertStoreTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.storage = Storage()
        self.store = DeviceAlertStore(self.storage)

    async def create(self, **kwargs):
        return await self.store.mutate(**{
            "owner_device_id": "phone", "actor_id": "phone", "request_id": "create-1",
            "operation": "create", "configuration": {"name": "Arrival", "enabled": True},
            **kwargs,
        })

    async def test_retry_and_restart_preserve_identity(self):
        first = await self.create()
        self.store = DeviceAlertStore(self.storage)
        self.assertEqual(first, await self.create())
        self.assertEqual(1, len(self.store.list("phone")))
        self.assertEqual([], self.store.list("other-phone"))

    async def test_ownership_is_enforced_even_for_shared_actor(self):
        first = await self.create(actor_id="same-user")
        with self.assertRaisesRegex(DeviceAlertError, "not_found"):
            await self.store.mutate(owner_device_id="other-phone", actor_id="same-user",
                request_id="delete", operation="delete", rule_id=first["id"], expected_revision=1)

    async def test_conflicting_retry_is_rejected(self):
        await self.create()
        with self.assertRaisesRegex(DeviceAlertError, "request_conflict"):
            await self.create(configuration={"name": "Different"})

    async def test_stale_edit_is_rejected(self):
        first = await self.create()
        await self.store.mutate(owner_device_id="phone", actor_id="phone", request_id="edit",
            operation="update", rule_id=first["id"], expected_revision=1,
            configuration={"name": "Changed", "enabled": False})
        with self.assertRaisesRegex(DeviceAlertError, "revision_conflict"):
            await self.store.mutate(owner_device_id="phone", actor_id="phone", request_id="stale",
                operation="delete", rule_id=first["id"], expected_revision=1)

    async def test_admin_notice_commits_with_deletion_and_retry_deduplicates(self):
        first = await self.create()
        arguments = dict(owner_device_id="phone", actor_id="admin", request_id="delete",
            operation="delete", rule_id=first["id"], expected_revision=1, administrator=True)
        result = await self.store.mutate(**arguments)
        self.assertEqual(result, await self.store.mutate(**arguments))
        notices = self.storage.disk["device_sensor_alerts"]["change_notices"]
        self.assertEqual(1, len(notices))
        notice = next(iter(notices.values()))
        self.assertEqual("Arrival", notice["rule_name"])
        self.assertEqual("phone", notice["owner_device_id"])
        self.assertEqual("pending", notice["delivery_state"])
        self.assertEqual([], self.store.list())

    async def test_failed_save_rolls_back_rule_receipt_and_notice(self):
        first = await self.create()
        before = copy.deepcopy(self.storage.data)
        self.storage.fail = True
        with self.assertRaises(OSError):
            await self.store.mutate(owner_device_id="phone", actor_id="admin", request_id="delete",
                operation="delete", rule_id=first["id"], expected_revision=1, administrator=True)
        self.assertEqual(before, self.storage.data)
        self.assertEqual(before, self.storage.disk)

    async def test_protected_fields_cannot_be_supplied(self):
        for field in ("owner_device_id", "revision", "targets", "id"):
            with self.subTest(field=field), self.assertRaisesRegex(DeviceAlertError, "protected_field"):
                await self.create(configuration={field: "forged"})

    async def test_owner_can_enable_admin_disabled_rule(self):
        first = await self.create()
        second = await self.store.mutate(owner_device_id="phone", actor_id="admin", request_id="pause",
            operation="update", rule_id=first["id"], expected_revision=1, administrator=True,
            configuration={"name": "Arrival", "enabled": False})
        result = await self.store.mutate(owner_device_id="phone", actor_id="phone", request_id="enable",
            operation="update", rule_id=first["id"], expected_revision=second["revision"],
            configuration={"name": "Arrival", "enabled": True})
        self.assertTrue(result["enabled"])
        self.assertEqual(1, len(self.store.data["change_notices"]))

    async def test_cancelled_request_retains_successful_disk_receipt(self):
        entered, release = asyncio.Event(), asyncio.Event()
        original = self.storage._save_system_restore_state_locked
        async def delayed(**kwargs):
            entered.set()
            await release.wait()
            await original(**kwargs)
        self.storage._save_system_restore_state_locked = delayed
        task = asyncio.create_task(self.create())
        await entered.wait()
        self.assertEqual([], self.store.list())
        task.cancel()
        await asyncio.sleep(0)
        task.cancel()
        await asyncio.sleep(0)
        self.assertFalse(task.done())
        self.assertTrue(self.storage._persistence_lock.locked())
        release.set()
        with self.assertRaises(asyncio.CancelledError):
            await task
        first = self.store.list()[0]
        self.assertEqual(first, await self.create())
        self.assertEqual(self.storage.disk, self.storage.data)


class DeviceAlertProofTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.storage = Storage()
        self.storage.data['sensor_manager'] = {'sensors': {'door': {'sensor_name': 'Door'}}}
        self.storage.data['zones'] = {'hall': {'name': 'Hall'}}
        self.keys = {name: ec.generate_private_key(ec.SECP256R1()) for name in ('phone', 'other')}
        records = {name: {'device_id': name, 'profile_id': name, 'ha_user_id': 'same-user',
            'status': 'active', 'usage_profile': 'personal', 'security_epoch': 1,
            'identity_key': {'algorithm': 'ES256_DER', 'public_key': base64.b64encode(key.public_key().public_bytes(
                serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo)).decode()}}
            for name, key in self.keys.items()}
        def require(profile, user):
            if user != 'same-user': raise DeviceAlertError('device_connection_mismatch')
            return records[profile]
        devices = SimpleNamespace(data={'devices': records}, server_generation='generation-1', require_for_connection=require)
        self.protocol = SimpleNamespace(storage=self.storage, devices=devices,
            hass=SimpleNamespace(config=SimpleNamespace(time_zone='Europe/Lisbon')),
            _mobile_notification_target=lambda record: record['device_id'])
        self.service = module.DeviceAlertService(self.protocol)

    def authorization(self, request, *, profile='phone', key='phone'):
        challenge = self.service.challenge(profile, 'same-user', request)
        signature = self.keys[key].sign(base64.b64decode(challenge['challenge']), ec.ECDSA(hashes.SHA256()))
        return {'challenge_id': challenge['challenge_id'], 'signature': base64.b64encode(signature).decode()}

    async def execute(self, request, profile='phone'):
        return await self.service.execute(profile, 'same-user', request,
            self.authorization(request, profile=profile, key=profile))

    def create_request(self):
        return {'operation': 'create', 'request_id': 'create', 'configuration': {'name': 'Arrival', 'sensor_ids': ['door']}}

    async def test_catalog_uses_managed_sensor_names_with_legacy_and_id_fallbacks(self):
        self.storage.data['sensor_manager']['sensors'] = {
            'door': {'sensor_name': 'Front entrance', 'name': 'Outdated label'},
            'legacy': {'name': 'Garage motion'},
            'unnamed': {},
            'empty_name': {'sensor_name': '', 'name': 'Hall motion'},
            'invalid': None,
        }
        before = copy.deepcopy(self.storage.data)
        disk = copy.deepcopy(self.storage.disk)
        catalog = await self.execute({'operation': 'list'})
        self.assertEqual([
            {'id': 'door', 'name': 'Front entrance'},
            {'id': 'legacy', 'name': 'Garage motion'},
            {'id': 'unnamed', 'name': 'unnamed'},
            {'id': 'empty_name', 'name': 'Hall motion'},
        ], catalog['sources']['sensors'])
        self.assertEqual([{'id': 'hall', 'name': 'Hall'}], catalog['sources']['zones'])
        self.assertEqual(before, self.storage.data)
        self.assertEqual(disk, self.storage.disk)

    async def test_sensor_rename_refreshes_labels_without_changing_rule_identity(self):
        created = await self.execute(self.create_request())
        rule = created['result']
        self.storage.data['sensor_manager']['sensors']['door']['sensor_name'] = 'Renamed front door'
        catalog = await self.execute({'operation': 'list'})
        self.assertEqual([{'id': 'door', 'name': 'Renamed front door'}], catalog['sources']['sensors'])
        self.assertEqual(['door'], catalog['rules'][0]['sensor_ids'])
        self.assertEqual(rule['id'], catalog['rules'][0]['id'])
        self.assertEqual(rule['revision'], catalog['rules'][0]['revision'])

    async def test_another_device_key_cannot_read_same_users_pool(self):
        request = {'operation': 'list'}
        proof = self.authorization(request, profile='other', key='phone')
        with self.assertRaises(DeviceAlertError):
            await self.service.execute('other', 'same-user', request, proof)

    async def test_request_tampering_and_epoch_changes_rejected(self):
        request = self.create_request()
        proof = self.authorization(request)
        changed = copy.deepcopy(request)
        changed['configuration']['name'] = 'Tampered'
        with self.assertRaises(DeviceAlertError):
            await self.service.execute('phone', 'same-user', changed, proof)
        proof = self.authorization(request)
        self.protocol.devices.data['devices']['phone']['security_epoch'] += 1
        with self.assertRaises(DeviceAlertError):
            await self.service.execute('phone', 'same-user', request, proof)

    async def test_notification_only_can_create_without_alarm_authority(self):
        record = self.protocol.devices.data['devices']['phone']
        record['usage_profile'] = 'notification_only'
        result = await self.execute(self.create_request())
        self.assertEqual('phone', result['result']['owner_device_id'])
        self.assertNotIn('action_key', record)

    async def test_shared_and_revoked_devices_are_rejected(self):
        record = self.protocol.devices.data['devices']['phone']
        record['usage_profile'] = 'shared_alarm_interface'
        with self.assertRaises(DeviceAlertError): self.authorization({'operation': 'list'})
        record['usage_profile'] = 'personal'
        record['status'] = 'revoked'
        with self.assertRaises(DeviceAlertError): self.authorization({'operation': 'list'})

    async def test_raw_retry_survives_source_removal(self):
        request = self.create_request()
        result = await self.execute(request)
        self.storage.data['sensor_manager']['sensors'].clear()
        self.assertEqual(result, await self.execute(request))

    async def test_forged_target_and_arbitrary_entity_are_rejected(self):
        request = self.create_request()
        request['configuration']['targets'] = {'groups': ['all']}
        with self.assertRaises(DeviceAlertError): await self.execute(request)
        request = self.create_request()
        request['configuration']['sensor_ids'] = ['binary_sensor.private']
        with self.assertRaises(DeviceAlertError): await self.execute(request)

    async def test_test_requests_have_durable_idempotent_queue(self):
        rule = (await self.execute(self.create_request()))['result']
        request = {'operation': 'test', 'request_id': 'test', 'rule_id': rule['id'], 'expected_revision': 1}
        first = await self.execute(request)
        self.assertEqual(first, await self.execute(request))
        self.assertEqual(1, len(self.service.store.data['test_notices']))

    async def test_disabled_rule_refuses_a_test_and_says_why(self):
        for change in ({'enabled': False}, {'schedule': {'mode': 'disabled'}}):
            with self.subTest(change=change):
                rule = (await self.execute(self.create_request()))['result']
                self.service.store.data['rules'][rule['id']].update(change)
                with self.assertRaises(DeviceAlertError) as raised:
                    await self.execute({'operation': 'test', 'request_id': f'test-{rule["id"]}',
                                        'rule_id': rule['id'], 'expected_revision': 1})
                self.assertEqual('device_alert_disabled', raised.exception.code)
        self.assertEqual({}, self.service.store.data.get('test_notices', {}))

    async def test_test_uses_the_rule_severity(self):
        rule = (await self.execute(self.create_request()))['result']
        self.service.store.data['rules'][rule['id']]['severity'] = 'critical'
        await self.execute({'operation': 'test', 'request_id': 'test', 'rule_id': rule['id'], 'expected_revision': 1})
        notice = next(iter(self.service.store.data['test_notices'].values()))
        self.assertEqual('critical', notice['severity'])

    async def test_rule_disabled_after_queueing_cancels_the_test(self):
        rule = (await self.execute(self.create_request()))['result']
        await self.execute({'operation': 'test', 'request_id': 'test', 'rule_id': rule['id'], 'expected_revision': 1})
        notice = next(iter(self.service.store.data['test_notices'].values()))
        self.assertTrue(self.service._notice_dispatch_allowed(notice, True, 'phone'))
        self.service.store.data['rules'][rule['id']]['enabled'] = False
        self.assertFalse(self.service._notice_dispatch_allowed(notice, True, 'phone'))

    async def test_independent_pool_and_owner_only_dispatch(self):
        rule = (await self.execute(self.create_request()))['result']
        self.storage.data['notifications'] = {'enabled': True, 'sensor_alerts': {'enabled': False, 'rules': [{'id': 'panel'}]}}
        manager = notifications.HomeAlarmNotificationManager.__new__(notifications.HomeAlarmNotificationManager)
        manager._storage = self.storage
        manager._hass = SimpleNamespace(data={'home_alarm': {'mobile_protocol_manager': self.protocol}})
        self.protocol._device_alert_service = self.service
        manager._record_sensor_alert = lambda *args: None
        self.assertTrue(manager._sensor_alerts_enabled())
        self.assertEqual([rule['id']], [value['id'] for value in manager._sensor_alert_rules()])
        sender = AsyncMock(side_effect=accept_notification)
        with patch.object(notifications, 'async_send_notification', sender):
            self.assertTrue(await manager._send_sensor_alert_to_rule(rule, {'sensor': 'Door'}, datetime.now(timezone.utc)))
        self.assertEqual('phone', sender.call_args.kwargs['target_device_id'])
        self.assertFalse(sender.call_args.kwargs['_include_mirrors'])
        guard = sender.call_args.kwargs['_dispatch_guard']
        self.assertTrue(guard())
        self.protocol.devices.data['devices']['phone']['status'] = 'revoked'
        self.assertFalse(guard())

    async def test_dispatch_guard_rejects_deleted_or_revised_rule(self):
        rule = (await self.execute(self.create_request()))['result']
        manager = notifications.HomeAlarmNotificationManager.__new__(notifications.HomeAlarmNotificationManager)
        manager._storage = self.storage
        manager._hass = SimpleNamespace(data={'home_alarm': {'mobile_protocol_manager': self.protocol}})
        manager._record_sensor_alert = lambda *args: None
        self.protocol._device_alert_service = self.service
        sender = AsyncMock(side_effect=accept_notification)
        with patch.object(notifications, 'async_send_notification', sender):
            await manager._send_sensor_alert_to_rule(rule, {'sensor': 'Door'}, datetime.now(timezone.utc))
        guard = sender.call_args.kwargs['_dispatch_guard']
        self.storage.data['device_sensor_alerts']['rules'][rule['id']]['revision'] += 1
        self.assertFalse(guard())
        del self.storage.data['device_sensor_alerts']['rules'][rule['id']]
        self.assertFalse(guard())

    async def test_admin_deletion_notice_survives_offline_and_retries_stably(self):
        rule = (await self.execute(self.create_request()))['result']
        await self.service.store.mutate(owner_device_id='phone', actor_id='admin', request_id='delete',
            administrator=True, operation='delete', rule_id=rule['id'], expected_revision=1)
        self.protocol._mobile_notification_target = lambda record: None
        sender = AsyncMock(return_value=set())
        with patch.object(notifications, 'async_send_notification', sender):
            await self.service.deliver_pending()
        sender.assert_not_awaited()
        notice = next(iter(self.service.store.data['change_notices'].values()))
        self.assertEqual('pending', notice['delivery_state'])
        self.protocol._mobile_notification_target = lambda record: 'phone'
        async def accepted(*args, **kwargs):
            kwargs['delivery_reports']['phone'] = {'accepted': True}
            self.assertTrue(kwargs['_dispatch_guard']())
            return {'phone'}
        sender = AsyncMock(side_effect=accepted)
        with patch.object(notifications, 'async_send_notification', sender):
            await self.service.deliver_pending()
            await self.service.deliver_pending()
        self.assertEqual(1, sender.await_count)
        self.assertEqual('device_alert_notice_' + notice['id'], sender.call_args.kwargs['_stable_delivery_id'])
        self.assertEqual('accepted', self.service.store.data['change_notices'][notice['id']]['delivery_state'])

    async def test_corrupt_device_pool_does_not_disable_panel_rules(self):
        self.storage.data['device_sensor_alerts'] = {'schema_version': 99}
        self.storage.data['notifications'] = {'enabled': True, 'sensor_alerts': {'enabled': True, 'rules': [{'id': 'panel'}]}}
        manager = notifications.HomeAlarmNotificationManager.__new__(notifications.HomeAlarmNotificationManager)
        manager._storage = self.storage
        manager._hass = SimpleNamespace(data={})
        self.assertEqual([{'id': 'panel'}], manager._sensor_alert_rules())
        with self.assertRaises(DeviceAlertError):
            await self.execute(self.create_request())

    async def test_removed_source_can_be_disabled_but_not_forged_or_reenabled(self):
        rule = (await self.execute(self.create_request()))['result']
        self.storage.data['sensor_manager']['sensors'].clear()
        request = {'operation': 'update', 'request_id': 'disable', 'rule_id': rule['id'],
            'expected_revision': 1, 'configuration': {'name': 'Arrival', 'sensor_ids': ['door'], 'enabled': False}}
        updated = (await self.execute(request))['result']
        self.assertFalse(updated['enabled'])
        request.update(request_id='reenable', expected_revision=2)
        request['configuration']['enabled'] = True
        with self.assertRaises(DeviceAlertError): await self.execute(request)
        request['configuration'].update(enabled=False, sensor_ids=['private'])
        with self.assertRaises(DeviceAlertError): await self.execute(request)

    async def test_concurrent_events_share_committed_cooldown(self):
        rule = (await self.execute(self.create_request()))['result']
        manager = notifications.HomeAlarmNotificationManager.__new__(notifications.HomeAlarmNotificationManager)
        manager._storage = self.storage
        manager._hass = SimpleNamespace(data={'home_alarm': {'mobile_protocol_manager': self.protocol}})
        manager._record_sensor_alert = lambda *args: None
        self.protocol._device_alert_service = self.service
        sender = AsyncMock(side_effect=accept_notification)
        with patch.object(notifications, 'async_send_notification', sender):
            results = await asyncio.gather(*[
                manager._send_sensor_alert_to_rule(rule, {'sensor_id': 'door'}, datetime.now(timezone.utc)) for _ in range(2)])
        self.assertEqual([True, False], results)
        self.assertEqual(1, sender.await_count)

    async def test_notification_transport_does_not_hold_configuration_lock(self):
        rule = (await self.execute(self.create_request()))['result']
        manager = notifications.HomeAlarmNotificationManager.__new__(
            notifications.HomeAlarmNotificationManager
        )
        manager._storage = self.storage
        manager._hass = SimpleNamespace(
            data={'home_alarm': {'mobile_protocol_manager': self.protocol}}
        )
        manager._record_sensor_alert = lambda *args: None
        self.protocol._device_alert_service = self.service

        async def sender(*_args, **_kwargs):
            self.assertFalse(self.storage._config_transaction_lock.locked())
            return await accept_notification(*_args, **_kwargs)

        with patch.object(notifications, 'async_send_notification', sender):
            self.assertTrue(await manager._send_sensor_alert_to_rule(
                rule, {'sensor_id': 'door'}, datetime.now(timezone.utc)
            ))

    async def test_other_device_cannot_mutate_owned_rule(self):
        rule = (await self.execute(self.create_request()))['result']
        for operation in ('update', 'delete', 'test'):
            request = {'operation': operation, 'request_id': operation, 'rule_id': rule['id'], 'expected_revision': 1}
            if operation == 'update': request['configuration'] = self.create_request()['configuration']
            with self.subTest(operation=operation), self.assertRaises(DeviceAlertError):
                await self.execute(request, profile='other')

    async def test_admin_api_rejects_nonadmin_and_replays_deletion_notice(self):
        root = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
        node = next(value for value in ast.parse((root / 'api.py').read_text(encoding='utf-8')).body
                    if isinstance(value, ast.ClassDef) and value.name == 'AlarmDeviceSensorAlertsView')
        response = lambda value, status=200: SimpleNamespace(payload=value, status=status)
        namespace = {'__name__': module.__package__ + '.api_test', '__package__': module.__package__,
            'HomeAssistantView': object, 'DOMAIN': 'home_alarm', '_no_cache_json': response,
            '_error': lambda code, status: response({'error': code}, status),
            '_request_json_object': lambda request: request.json(),
            '_require_admin_session': lambda request: None if request['hass_user'].is_admin else response({}, 403)}
        exec(compile(ast.Module(body=[node], type_ignores=[]), str(root / 'api.py'), 'exec'), namespace)
        view = namespace['AlarmDeviceSensorAlertsView']()
        rule = (await self.execute(self.create_request()))['result']
        self.protocol._device_alert_service = self.service
        self.protocol.hass.data = {'home_alarm': {'mobile_protocol_manager': self.protocol}}
        class Request(dict):
            app = {'hass': self.protocol.hass}
            async def json(inner): return inner.body
        request = Request(hass_user=SimpleNamespace(id='admin', name='Administrator', is_admin=False))
        request.body = {'operation': 'delete', 'request_id': 'admin-delete', 'rule_id': rule['id'], 'expected_revision': 1}
        with patch.dict(sys.modules, {module.__package__ + '.device_sensor_alerts': module}):
            self.assertEqual(403, (await view.post(request)).status)
            request['hass_user'].is_admin = True
            first = await view.post(request)
            second = await view.post(request)
        self.assertEqual(200, first.status)
        self.assertEqual(first.payload, second.payload)
        self.assertEqual(1, len(self.service.store.data['change_notices']))
        self.assertEqual([], self.service.store.list())

    async def test_role_conversion_keeps_signed_notice_inbox_but_blocks_management(self):
        self.protocol.devices.data['devices']['phone']['usage_profile'] = 'shared_alarm_interface'
        self.authorization({'operation': 'inbox'})
        with self.assertRaises(DeviceAlertError): self.authorization({'operation': 'list'})

    async def test_queued_test_is_cancelled_by_expiry_edit_or_deletion(self):
        rule = (await self.execute(self.create_request()))['result']
        await self.execute({'operation': 'test', 'request_id': 'test', 'rule_id': rule['id'], 'expected_revision': 1})
        notice = next(iter(self.service.store.data['test_notices'].values()))
        self.assertTrue(self.service._notice_dispatch_allowed(notice, True, 'phone'))
        self.service.store.data['rules'][rule['id']]['expires_at'] = '2000-01-01T00:00:00Z'
        self.assertFalse(self.service._notice_dispatch_allowed(notice, True, 'phone'))
        del self.service.store.data['rules'][rule['id']]
        self.assertFalse(self.service._notice_dispatch_allowed(notice, True, 'phone'))


class DeviceAlertExpiryTests(unittest.TestCase):
    def test_ha_wall_time_uses_ha_zone_not_device_zone(self):
        self.assertEqual('2026-07-01T16:00:00+00:00',
            notifications.sensor_alert_local_expiry('2026-07-01T17:00', 'Europe/Lisbon'))

    def test_dst_gap_and_fold_are_rejected(self):
        for value in ('2026-03-29T01:30', '2026-10-25T01:30'):
            with self.subTest(value=value), self.assertRaises(ValueError):
                notifications.sensor_alert_local_expiry(value, 'Europe/Lisbon')


if __name__ == "__main__":
    unittest.main()
