import importlib
import json
from copy import deepcopy
from pathlib import Path
import sys
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch

from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey, X25519PublicKey
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.hkdf import HKDF

sys.path.insert(0, str(Path(__file__).resolve().parent))
from test_mobile_cloud_state import CloudStateTests, package

transport = importlib.import_module(package.__name__ + '.mobile_cloud_transport')
crypto = importlib.import_module(package.__name__ + '.mobile_cloud_protocol')


class CloudTransportTests(CloudStateTests):
    def test_cloud_fallback_keeps_presentation_for_alarm_channel(self):
        presentation = {"severity": "critical", "behavior": "vibrate", "alarm_stream": False}
        payload = {"data": {"rubise_native_envelope": {
            "notification_id": "n", "delivery_id": "d", "profile_id": "p", "title": "Alarm",
            "body": "Back door", "presentation": presentation}}}
        native = transport.compact_critical_payload(payload)["data"]["rubise_native_envelope"]
        self.assertEqual(presentation, native["presentation"])

    def test_compact_fallback_keeps_incident_buttons_that_need_unlock(self):
        actions = [
            {'id': 'RUBISE_SEC_disarm', 'label': 'Disarm', 'semantic_kind': 'disarm',
             'authorization': 'unlocked_device_fast'},
            {'id': 'RUBISE_SEC_arm', 'label': 'Arm away', 'semantic_kind': 'arm_away',
             'authorization': 'unlocked_device_fast'},
            {'id': 'RUBISE_OPEN', 'label': 'Open', 'semantic_kind': 'open', 'authorization': 'open_only'},
            {'id': 'RUBISE_SEC_pin', 'label': 'Disarm with PIN', 'semantic_kind': 'disarm',
             'authorization': 'shared_pin', 'input': 'reply'},
            {'id': 'RUBISE_SEC_silence', 'label': 'Silence', 'semantic_kind': 'silence_siren',
             'authorization': 'always_authenticate'},
        ]
        payload = {'data': {'rubise_native_envelope': {
            'notification_id': 'n', 'delivery_id': 'd', 'profile_id': 'p', 'title': 'Alarm',
            'body': 'Back door', 'actions': actions,
            'privacy': {'mode': 'full', 'effective_mode': 'full', 'actions_allowed': True}}}}
        native = transport.compact_critical_payload(payload)['data']['rubise_native_envelope']
        self.assertEqual(['RUBISE_SEC_disarm', 'RUBISE_SEC_pin'], [a['id'] for a in native['actions']])
        self.assertEqual(['always_authenticate', 'shared_pin'], [a['authorization'] for a in native['actions']])
        # The PIN button keeps how the owner answers it (reply or keypad).
        self.assertEqual([None, 'reply'], [a.get('input') for a in native['actions']])
        self.assertTrue(native['privacy']['actions_allowed'])
        self.assertEqual([], transport.compact_critical_payload(payload, actions=False)
                         ['data']['rubise_native_envelope']['actions'])
        hidden = deepcopy(payload)
        hidden['data']['rubise_native_envelope']['privacy']['effective_mode'] = 'generic'
        self.assertEqual([], transport.compact_critical_payload(hidden)['data']['rubise_native_envelope']['actions'])

    def test_worst_case_alarm_with_phone_intent_still_fits_with_buttons(self):
        # A long translated alarm with two PIN buttons, the legacy presentation
        # and the full phone intent with an override.
        presentation = {
            'severity': 'emergency', 'behavior': 'sound', 'alarm_stream': True, 'alarm_sound': True,
            'style': 'full_screen', 'persistent': True, 'insistent': True,
            'intent': {'v': 1, 'k': 'alarm_still_triggered_reminder', 's': 'emergency',
                       'q': 2 ** 31, 'f': 'vibrate', 'o': 'ring'},
        }
        actions = [
            {'id': 'RUBISE_ADP_' + 'x' * 12, 'label': 'Silenciar com PIN', 'semantic_kind': kind,
             'authorization': 'shared_pin', 'input': 'reply'}
            for kind in ('disarm', 'silence_siren')
        ]
        payload = {'data': {'rubise_native_envelope': {
            'schema_version': 2, 'notification_id': 'notification_delivery_' + 'a' * 32,
            'delivery_id': 'delivery_' + 'b' * 40, 'profile_id': 'profile_' + 'c' * 32,
            'event_type': 'alarm_still_triggered_reminder_actionable', 'created_at': '2026-10-07T12:00:00+00:00',
            'requested_severity': 'emergency', 'presentation': presentation,
            'replacement_id': 'alarm:entry_' + 'd' * 40, 'incident_id': 'entry_' + 'd' * 40,
            'title': '🚨 Alarme disparado', 'body': 'Sensor de movimento do corredor do andar de cima disparou o modo Fora',
            'actions': actions,
            'privacy': {'mode': 'full', 'effective_mode': 'full', 'classification': 'alarm',
                        'public_title': 'RUBISE Home Alarm', 'public_body': 'Open RUBISE', 'actions_allowed': True},
        }}}
        compact = transport.compact_critical_payload(payload)
        self.assertEqual(2, len(compact['data']['rubise_native_envelope']['actions']))
        self.assertIn('intent', compact['data']['rubise_native_envelope']['presentation'])
        clear = {
            'schema': 'rubise_notification_transport_v3', 'kind': 'content', 'profile_id': 'profile_' + 'c' * 32,
            'notification_id': 'notification_delivery_' + 'a' * 32, 'delivery_id': 'delivery_' + 'b' * 40,
            'attempt_id': 'attempt_' + 'e' * 32, 'notification_revision': 99, 'policy_epoch': 99,
            'destination_generation': 99, 'key_generation': 99, 'authorization_family': 'personal_v1',
            'episode_id': 'episode_' + 'f' * 40, 'expires_at': 2 ** 31, 'alarm_revision': 2 ** 31,
            'server_generation': 2 ** 31, 'payload': compact,
        }
        key = crypto.b64(X25519PrivateKey.generate().public_key().public_bytes_raw())
        envelope = crypto.encrypt(clear, key, 'registration_binding_' + 'g' * 40, 'notification-x')
        self.assertLessEqual(len(crypto.canonical(envelope)), 3500)

    def test_full_cloud_copy_never_keeps_a_fast_authorization(self):
        payload = {'data': {'rubise_native_envelope': {'actions': [
            {'id': 'RUBISE_SEC_ack', 'semantic_kind': 'sos_acknowledge', 'authorization': 'unlocked_device_fast'},
            {'id': 'RUBISE_SEC_pin', 'semantic_kind': 'disarm', 'authorization': 'shared_pin'}]}}}
        result = transport.require_unlock_for_cloud_actions(payload)
        self.assertEqual(['always_authenticate', 'shared_pin'],
                         [a['authorization'] for a in result['data']['rubise_native_envelope']['actions']])

    def test_oversize_fallback_keeps_privacy_and_identity_without_actions(self):
        payload = {'message': 'x' * 10000, 'data': {'rubise_native_envelope': {
            'notification_id': 'n', 'delivery_id': 'd', 'profile_id': 'p',
            'title': 'Alarm', 'body': '\u20ac' * 1000, 'actions': [{'id': 'RUBISE_DISARM'}],
            'media': [{'url': '/api/private-media'}], 'context': {'large': 'x' * 5000},
            'speech': {'name_free': 'x' * 5000}, 'deep_link': '/api/private',
            'privacy': {
                'mode': 'hidden', 'public_title': 'Private', 'public_body': 'Notification',
                'actions_allowed': True, 'media_allowed': True}}}}
        result = transport.compact_critical_payload(payload)
        native = result['data']['rubise_native_envelope']
        self.assertEqual('hidden', native['privacy']['mode'])
        self.assertEqual('n', native['notification_id'])
        self.assertLessEqual(len(native['body'].encode()), 512)
        self.assertEqual([], native['actions'])
        self.assertEqual([], native['media'])
        self.assertNotIn('context', native)
        self.assertNotIn('speech', native)
        self.assertNotIn('deep_link', native)
        self.assertEqual(native['body'], result['message'])
        self.assertTrue(payload['data']['rubise_native_envelope']['actions'])

    async def asyncSetUp(self):
        await super().asyncSetUp()
        self.record = {'status': 'active', 'device_id': 'device', 'profile_id': 'profile',
                       'assigned_user_id': 'person', 'security_epoch': 1, 'usage_profile': 'personal'}
        self.targets = {'target': {'enabled': True, 'rubise_mobile_device_id': 'device', 'rubise_profile_id': 'profile'}}
        self.calls = []
        self.bodies = []
        self.network_fails = False
        self.on_renew = None
        self.user = {'id': 'person', 'enabled': True}
        self.window_allowed = True

        async def call(path, body, capability, seed):
            self.calls.append(path)
            self.bodies.append(deepcopy(body))
            if self.network_fails:
                raise OSError('offline')
            if self.on_renew:
                await self.on_renew()
            return {'capability': 'renewed-test-only-capability'}

        async def verify(token):
            return {**self.state.row('profile', 'device')['claims'],
                    'iat': self.now, 'exp': self.now + 30 * 86400}

        manager = SimpleNamespace(_revision=1, devices=SimpleNamespace(
                                  get_by_profile=lambda profile: self.record,
                                  server_generation='server-generation'),
                                  storage=SimpleNamespace(data={
                                      'users': [self.user], 'notifications': {'devices': self.targets}},
                                      evaluate_user_access_window=lambda _: {'allowed': self.window_allowed}))
        self.client = SimpleNamespace(call=call, verify_capability=verify)
        self.transport = transport.HouseholdCloudTransport(manager, self.state, self.client)
        self.arguments['authority'] = self.transport.authority('profile', 'device')

    async def test_user_disable_deletion_and_access_window_fail_closed(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        self.assertTrue(self.transport.policy('profile', 'device')[0])
        self.user['enabled'] = False
        self.assertFalse(self.transport.authorized('profile', 'device'))
        self.user['enabled'] = True
        self.window_allowed = False
        self.assertFalse(self.transport.policy('profile', 'device')[0])
        self.window_allowed = True
        self.user['id'] = 'deleted-person'
        self.assertFalse(self.transport.authorized('profile', 'device'))
        self.assertEqual([], self.calls)

    async def test_invalid_cloud_state_leaves_direct_delivery_working(self):
        broken = AsyncMock(side_effect=transport.CloudStateError("cloud_state_invalid"))
        settings = AsyncMock(return_value=transport.PushServiceSettings())
        with patch.object(transport.HouseholdCloudState, "create", broken), \
                patch.object(transport.PushServiceSettings, "create", settings):
            manager = SimpleNamespace(**vars(self.transport.manager), hass=object())
            service = await transport.HouseholdCloudTransport.create(manager)
        self.assertIsNone(service.client)
        self.assertIsInstance(service.state, transport.UnavailableCloudState)
        self.assertIsNone(service.task)
        # Direct delivery asks only whether the phone is entitled, not the cloud state.
        self.assertTrue(service.authorized('profile', 'device'))
        # Cloud itself is off and cannot be changed until the file is repaired.
        self.assertFalse(service.policy('profile', 'device')[0])
        with self.assertRaises(transport.CloudStateError):
            await service.state.save({})

    async def test_reassigned_target_and_disabled_notifications_fail_closed(self):
        self.targets['target']['rubise_assigned_user_id'] = 'previous-owner'
        self.assertFalse(self.transport.authorized('profile', 'device'))
        self.targets['target']['rubise_assigned_user_id'] = 'person'
        self.assertTrue(self.transport.authorized('profile', 'device'))
        self.transport.manager.storage.data['notifications']['enabled'] = False
        self.assertFalse(self.transport.authorized('profile', 'device'))

    async def test_background_content_and_unknown_kind_never_reach_gateway(self):
        item = SimpleNamespace(critical=False, payload={'control': {'type': 'location_refresh'}})
        self.assertEqual({'status': 'suppressed'}, await self.transport.send(item, 'content', 'attempt'))
        self.assertEqual({'status': 'suppressed'}, await self.transport.send(item, 'unknown', 'attempt'))
        self.assertEqual([], self.calls)

    async def test_diagnostic_marker_is_inside_encryption_and_non_reused_key_nonce(self):
        private = X25519PrivateKey.generate()
        self.arguments['content_key'] = crypto.b64(private.public_key().public_bytes_raw())
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        item = SimpleNamespace(
            profile='profile', device='device', policy_epoch=handoff['policy_epoch'],
            expires_at=self.now + 120, notification='notification-test', delivery='delivery-test',
            revision=1, episode='cloud-test-notification-test', critical=True, test_mode='critical_content',
            payload={'data': {'rubise_native_envelope': {
                'schema_version': 2, 'notification_id': 'notification-test', 'delivery_id': 'delivery-test',
                'profile_id': 'profile', 'event_type': 'notification_test',
                'title': transport.TEST_TITLE, 'body': transport.TEST_BODY,
                'actions': [{'id': 'RUBISE_DISARM'}], 'media': [{'url': '/private'}],
                'speech': {'text': 'private'}, 'context': {'control': 'secret'}}}})
        await self.transport.send(item, 'wake', 'wake-attempt')
        await self.transport.send(item, 'content', 'content-attempt')
        wake, content = [body['envelope'] for body in self.bodies]
        self.assertNotEqual(wake['ephemeral_key'], content['ephemeral_key'])
        self.assertNotEqual(wake['nonce'], content['nonce'])
        clear = []
        for envelope in (wake, content):
            key = HKDF(algorithm=hashes.SHA256(), length=32, salt=None,
                       info=b'RUBISE-FCM-CONTENT-V3\x00' + envelope['registration_id'].encode()).derive(
                private.exchange(X25519PublicKey.from_public_bytes(crypto.unb64(envelope['ephemeral_key']))))
            aad = '\x00'.join(envelope[field] for field in (
                'schema', 'registration_id', 'notification_id', 'ephemeral_key')).encode()
            clear.append(json.loads(AESGCM(key).decrypt(crypto.unb64(envelope['nonce']),
                crypto.unb64(envelope['ciphertext']) + crypto.unb64(envelope['tag']), aad)))
        self.assertNotIn('diagnostic', clear[0])
        self.assertIs(True, clear[1]['diagnostic'])
        native = clear[1]['payload']['data']['rubise_native_envelope']
        self.assertEqual('notification_test', native['event_type'])
        self.assertEqual([], native['actions'])
        self.assertEqual([], native['media'])
        self.assertNotIn('context', native)
        self.assertNotIn('speech', native)
        self.assertNotIn('diagnostic', repr(self.bodies))

    async def test_a_location_request_goes_as_silent_high_priority_content(self):
        private = X25519PrivateKey.generate()
        self.arguments['content_key'] = crypto.b64(private.public_key().public_bytes_raw())
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        request = {'schema': 'rubise_mobile_location_request_v1', 'request_id': 'household_1',
                   'device_id': 'webhook', 'freshness_seconds': 60, 'accuracy_class': 'balanced',
                   'reason': 'household_departure_check', 'deadline': '2030-01-01T00:00:00+00:00'}
        item = SimpleNamespace(
            profile='profile', device='device', policy_epoch=handoff['policy_epoch'],
            expires_at=self.now + 300, notification='location-x', delivery='location-x',
            revision=1, episode=None, critical=False,
            payload={'control': 'location_request', 'request': request})
        await self.transport.send(item, 'content', 'attempt')
        body = self.bodies[-1]
        self.assertEqual('high', body['transport']['priority'])
        self.assertIsNone(body['transport']['collapse_id'])
        self.assertEqual('general', body['quota_class'])
        envelope = body['envelope']
        key = HKDF(algorithm=hashes.SHA256(), length=32, salt=None,
                   info=b'RUBISE-FCM-CONTENT-V3\x00' + envelope['registration_id'].encode()).derive(
            private.exchange(X25519PublicKey.from_public_bytes(crypto.unb64(envelope['ephemeral_key']))))
        aad = '\x00'.join(envelope[field] for field in (
            'schema', 'registration_id', 'notification_id', 'ephemeral_key')).encode()
        clear = json.loads(AESGCM(key).decrypt(crypto.unb64(envelope['nonce']),
            crypto.unb64(envelope['ciphertext']) + crypto.unb64(envelope['tag']), aad))
        self.assertEqual('content', clear['kind'])
        self.assertNotIn('visible', clear)
        self.assertEqual({'data': {'rubise_envelope': request}}, clear['payload'])
        self.assertNotIn('household', repr(body).replace(repr(envelope), ''))

    async def test_opt_out_during_encryption_suppresses_egress(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        item = SimpleNamespace(profile='profile', device='device', policy_epoch=handoff['policy_epoch'],
            expires_at=self.now + 90, notification='n', delivery='d', revision=1, episode=None, critical=False)
        original = transport.encrypt
        def encrypt_and_disable(*args, **kwargs):
            result = original(*args, **kwargs)
            self.user['enabled'] = False
            return result
        with patch.object(transport, 'encrypt', side_effect=encrypt_and_disable):
            result = await self.transport.send(item, 'wake', 'attempt')
        self.assertEqual({'status': 'suppressed'}, result)
        self.assertEqual([], self.calls)

    async def test_renewal_runs_without_phone_and_waits_until_next_due(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        due = self.state.row('profile', 'device')['renew_at']
        self.assertEqual(due, await self.transport._control_pass())
        self.assertEqual([], self.calls)
        self.now = due
        next_due = await self.transport._control_pass()
        self.assertEqual(['/v3/capabilities/renew'], self.calls)
        self.assertGreaterEqual(next_due, self.now + 7 * 86400)

    async def test_reassigned_target_revokes_without_waiting_for_renewal(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        self.targets['target']['rubise_assigned_user_id'] = 'previous-owner'
        self.assertFalse(self.transport.policy('profile', 'device')[0])
        await self.transport._control_pass()
        self.assertEqual(['/v3/capabilities/revoke'], self.calls)
        self.assertEqual('local_only', self.state.row('profile', 'device')['mode'])
        self.assertFalse(self.state.row('profile', 'device')['remote_revoke_pending'])

    async def test_disabled_target_stops_sending_at_once(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        self.targets['target']['enabled'] = False
        self.assertFalse(self.transport.policy('profile', 'device')[0])
        self.assertEqual('held', self.transport.access('profile', 'device'))

    async def test_changed_authority_rejects_late_renewal(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        self.now = self.state.row('profile', 'device')['renew_at']
        async def changed():
            self.record['assigned_user_id'] = 'other-person'
        self.on_renew = changed
        await self.transport._control_pass()
        self.assertEqual('test-only-capability', self.state.row('profile', 'device')['capability'])
        self.assertFalse(self.transport.policy('profile', 'device')[0])

    async def test_revocation_failure_is_durable_and_not_busy_polled(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        await self.state.disable('profile', 'device', handoff['policy_epoch'])
        self.network_fails = True
        due = await self.transport._control_pass()
        self.assertEqual(self.now + 300, due)
        await self.transport._control_pass()
        self.assertEqual(['/v3/capabilities/revoke'], self.calls)
        self.assertTrue(self.saved['destinations']['device']['remote_revoke_pending'])

    async def test_critical_test_content_is_encrypted_before_gateway_egress(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        item = SimpleNamespace(
            profile='profile', device='device', policy_epoch=handoff['policy_epoch'],
            expires_at=self.now + 120, notification='notification-test',
            delivery='delivery-test', revision=1, episode='test-episode',
            payload={'message': 'private body', 'data': {'rubise_native_envelope': {
                'notification_id': 'notification-test', 'delivery_id': 'delivery-test',
                'profile_id': 'profile', 'title': 'Private title', 'body': 'private body',
                'actions': [], 'media': [], 'privacy': {'mode': 'full'},
                'context': {'oversized': 'x' * 10000},
                'speech': {'name_free': 'y' * 10000}}}},
            critical=True,
        )
        result = await self.transport.send(item, 'content', 'attempt-test')
        self.assertEqual('/v3/push', self.calls[-1])
        body = self.bodies[-1]
        self.assertEqual('critical', body['quota_class'])
        self.assertEqual('rubise_fcm_encrypted_v3', body['envelope']['schema'])
        self.assertEqual(43, len(body['envelope']['ephemeral_key']))
        self.assertLessEqual(len(transport.canonical(body['envelope'])), 3500)
        self.assertNotIn('private body', repr(body))
        self.assertNotIn('Private title', repr(body))
        self.assertEqual({'capability': 'renewed-test-only-capability'}, result)


class CloudTransportNoticeTests(CloudTransportTests):
    def notice(self, handoff, **envelope):
        return SimpleNamespace(
            profile='profile', device='device', policy_epoch=handoff['policy_epoch'],
            expires_at=self.now + 120, notification='notification-notice',
            delivery='delivery-notice', revision=1, episode=None, critical=False,
            payload={'message': 'private body', 'data': {'rubise_native_envelope': {
                'notification_id': 'notification-notice', 'delivery_id': 'delivery-notice',
                'profile_id': 'profile', 'event_type': 'phone_departure_arm_success',
                'title': 'Private title', 'body': 'private body', 'actions': [], 'media': [],
                **envelope}}},
        )

    async def sent_clear_text(self, item):
        captured = []
        original = transport.encrypt
        def capture(clear, *args, **kwargs):
            captured.append(deepcopy(clear))
            return original(clear, *args, **kwargs)
        transport.encrypt = capture
        try:
            await self.transport.send(item, 'content', 'attempt-notice')
        finally:
            transport.encrypt = original
        return captured[-1]

    def test_an_action_result_keeps_its_link_through_compaction(self):
        payload = {'message': 'Result', 'data': {'rubise_native_envelope': {
            'schema_version': 2, 'notification_id': 'n', 'delivery_id': 'd', 'profile_id': 'p',
            'event_type': 'alarm_action_disarm_rejected', 'title': 'Result', 'body': 'Result',
            'action_delivery_id': 'delivery-original', 'action_keep_original': True,
            'actions': [], 'media': [],
        }}}
        native = transport.compact_critical_payload(payload)['data']['rubise_native_envelope']
        self.assertEqual('delivery-original', native['action_delivery_id'])
        self.assertIs(True, native['action_keep_original'])

    def test_a_pushed_action_result_still_says_whether_it_failed(self):
        for failed in (True, False):
            with self.subTest(failed=failed):
                payload = {'message': 'Result', 'data': {'rubise_native_envelope': {
                    'schema_version': 2, 'notification_id': 'n', 'delivery_id': 'd', 'profile_id': 'p',
                    'event_type': 'alarm_action_disarm_rejected', 'title': 'Result', 'body': 'Result',
                    'action_delivery_id': 'delivery-original', 'action_keep_original': True,
                    'action_failed': failed, 'actions': [], 'media': [],
                }}}
                native = transport.compact_critical_payload(payload)['data']['rubise_native_envelope']
                self.assertIs(failed, native['action_failed'])

    def test_an_older_result_gains_no_failure_field(self):
        payload = {'message': 'Result', 'data': {'rubise_native_envelope': {
            'schema_version': 2, 'notification_id': 'n', 'delivery_id': 'd', 'profile_id': 'p',
            'event_type': 'alarm_action_disarm_rejected', 'title': 'Result', 'body': 'Result',
            'action_delivery_id': 'delivery-original', 'action_keep_original': True,
            'actions': [], 'media': [],
        }}}
        native = transport.compact_critical_payload(payload)['data']['rubise_native_envelope']
        self.assertNotIn('action_failed', native)

    async def test_visible_alert_uses_the_general_pool(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        clear = await self.sent_clear_text(self.notice(handoff))
        body = self.bodies[-1]
        self.assertEqual('general', body['quota_class'])
        self.assertEqual('content', body['kind'])
        self.assertEqual('high', body['transport']['priority'])
        self.assertIs(True, clear['visible'])
        self.assertNotIn('private body', repr(body))

    async def test_resolve_uses_the_critical_pool_and_survives_compaction(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        item = self.notice(handoff, event_type='incident_resolved', resolve=True)
        clear = await self.sent_clear_text(item)
        self.assertEqual('critical', self.bodies[-1]['quota_class'])
        self.assertNotIn('visible', clear)
        compact = transport.compact_critical_payload(item.payload)
        self.assertIs(True, compact['data']['rubise_native_envelope']['resolve'])

    async def test_held_phone_can_receive_cleanup_but_no_new_alerts(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        for reason in ('target_off', 'access_window_closed'):
            self.targets['target']['enabled'] = reason != 'target_off'
            self.window_allowed = reason != 'access_window_closed'
            with self.subTest(reason=reason):
                self.assertEqual('held', self.transport.access('profile', 'device'))
                notice = self.notice(handoff)
                self.assertEqual({'status': 'suppressed'},
                                 await self.transport.send(notice, 'content', 'new-alert'))
                clear = self.notice(handoff, event_type='incident_resolved', resolve=True,
                                    siren_silenced=reason == 'access_window_closed')
                decrypted = await self.sent_clear_text(clear)
                native = decrypted['payload']['data']['rubise_native_envelope']
                self.assertTrue(native['resolve'])
                self.assertEqual(reason == 'access_window_closed', native['siren_silenced'])
                self.assertEqual('critical', self.bodies[-1]['quota_class'])
                await self.transport.send(clear, 'wake', 'legacy-cleanup')
                self.assertEqual('wake', self.bodies[-1]['kind'])
        self.assertEqual(['/v3/push'] * 4, self.calls)

    async def test_paused_or_lost_phone_cannot_receive_cleanup(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        clear = self.notice(handoff, event_type='incident_resolved', resolve=True)
        self.user['enabled'] = False
        self.assertEqual({'status': 'suppressed'}, await self.transport.send(clear, 'content', 'lost'))
        self.user['enabled'] = True
        self.targets['target']['enabled'] = False
        await self.state.pause('profile', 'device', handoff['policy_epoch'])
        self.assertEqual({'status': 'suppressed'}, await self.transport.send(clear, 'content', 'paused'))
        self.assertEqual([], self.calls)

    async def test_cleanup_rechecks_access_before_calling_the_relay(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        self.window_allowed = False
        clear = self.notice(handoff, event_type='incident_resolved', resolve=True)
        encrypt = transport.encrypt

        def lose_access_after_encryption(*args):
            envelope = encrypt(*args)
            self.user['enabled'] = False
            return envelope

        with patch.object(transport, 'encrypt', side_effect=lose_access_after_encryption) as seal:
            result = await self.transport.send(clear, 'content', 'revoked')
        seal.assert_called_once()
        self.assertEqual({'status': 'suppressed'}, result)
        self.assertEqual([], self.calls)


class CloudTransportPauseTests(CloudTransportTests):
    async def paused(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        await self.state.pause('profile', 'device', handoff['policy_epoch'])
        return handoff['policy_epoch']

    async def test_paused_device_never_sends_or_renews(self):
        epoch = await self.paused()
        item = SimpleNamespace(critical=True, profile='profile', device='device', policy_epoch=epoch)
        self.assertEqual({'status': 'suppressed'}, await self.transport.send(item, 'wake', 'attempt'))
        self.state.data['destinations']['device']['renew_at'] = self.now  # overdue renewal
        await self.transport._control_pass()
        self.assertEqual([], self.calls)

    async def test_expired_pause_becomes_remote_revoke(self):
        await self.paused()
        until = self.state.row('profile', 'device')['paused_until']
        self.assertLessEqual(await self.transport._control_pass(), until)
        self.now = until
        await self.transport._control_pass()
        self.assertEqual(['/v3/capabilities/revoke'], self.calls)
        row = self.state.row('profile', 'device')
        self.assertEqual(('local_only', ''), (row['mode'], row['capability']))

    async def test_unauthorized_while_paused_is_removed_immediately(self):
        await self.paused()
        self.user['enabled'] = False
        await self.transport._control_pass()
        self.assertEqual('local_only', self.state.row('profile', 'device')['mode'])
        self.assertEqual(['/v3/capabilities/revoke'], self.calls)

    async def test_disabled_target_holds_then_resumes_without_reenrollment(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        epoch = handoff['policy_epoch']
        self.targets['target']['enabled'] = False
        due = await self.transport._control_pass()
        row = self.state.row('profile', 'device')
        self.assertEqual(('paused', 'authorization'), (row['mode'], row['pause_reason']))
        self.assertTrue(row['capability'], msg='the enrollment is kept')
        self.assertEqual([], self.calls, msg='no remote revoke for a temporary hold')
        self.assertLessEqual(due, self.now + 60)
        self.assertEqual('authorization', self.transport.status('profile', 'device')['pause_reason'])
        self.targets['target']['enabled'] = True
        await self.transport._control_pass()
        row = self.state.row('profile', 'device')
        self.assertEqual(('cloud', '', epoch), (row['mode'], row['pause_reason'], row['epoch']))
        self.assertEqual((True, epoch), self.transport.policy('profile', 'device'))

    async def test_closed_access_window_holds_instead_of_revoking(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        self.window_allowed = False
        await self.transport._control_pass()
        self.assertEqual('paused', self.state.row('profile', 'device')['mode'])
        self.assertEqual([], self.calls)
        self.window_allowed = True
        await self.transport._control_pass()
        self.assertEqual('cloud', self.state.row('profile', 'device')['mode'])

    async def test_phone_pause_is_never_resumed_by_ha(self):
        await self.paused()
        await self.transport._control_pass()
        row = self.state.row('profile', 'device')
        self.assertEqual(('paused', 'user'), (row['mode'], row['pause_reason']))

    async def test_phone_pause_during_hold_becomes_a_user_pause(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        self.targets['target']['enabled'] = False
        await self.transport._control_pass()
        await self.state.pause('profile', 'device', handoff['policy_epoch'])
        self.targets['target']['enabled'] = True
        await self.transport._control_pass()
        row = self.state.row('profile', 'device')
        self.assertEqual(('paused', 'user'), (row['mode'], row['pause_reason']))

    async def test_hold_that_outlasts_the_pause_window_is_removed(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        self.targets['target']['enabled'] = False
        await self.transport._control_pass()
        self.now = self.state.row('profile', 'device')['paused_until']
        await self.transport._control_pass()
        self.assertEqual('local_only', self.state.row('profile', 'device')['mode'])
        self.assertEqual(['/v3/capabilities/revoke'], self.calls)

    async def test_resume_checks_authorization_and_renews_overdue_capability(self):
        epoch = await self.paused()
        args = ('profile', 'device', epoch, self.arguments['destination'],
                self.arguments['app_key'], self.arguments['content_key'])
        self.user['enabled'] = False
        with self.assertRaisesRegex(transport.CloudStateError, 'cloud_resume_unavailable'):
            await self.transport.resume(*args)
        self.user['enabled'] = True
        self.state.data['destinations']['device']['renew_at'] = self.now  # overdue renewal
        status = await self.transport.resume(*args)
        self.assertEqual('ready', status['status'])
        await self.transport._control_pass()
        self.assertEqual(['/v3/capabilities/renew'], self.calls)
