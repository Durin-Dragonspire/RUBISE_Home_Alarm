"""Per-phone push services: the RUBISE cloud, a household's own Firebase project and UnifiedPush."""
import importlib
import json
from copy import deepcopy
from pathlib import Path
import sys
from types import SimpleNamespace
import unittest
from urllib.parse import parse_qs

import jwt
from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.primitives.asymmetric import rsa

sys.path.insert(0, str(Path(__file__).resolve().parent))
from test_mobile_cloud_state import package

state_module = importlib.import_module(package.__name__ + '.mobile_cloud_state')
protocol = importlib.import_module(package.__name__ + '.mobile_cloud_protocol')
services = importlib.import_module(package.__name__ + '.mobile_push_services')
transport = importlib.import_module(package.__name__ + '.mobile_cloud_transport')
home_firebase = importlib.import_module(package.__name__ + '.mobile_home_firebase')
unifiedpush = importlib.import_module(package.__name__ + '.mobile_unifiedpush')

PRIVATE_KEY = rsa.generate_private_key(public_exponent=65537, key_size=2048)
PEM = PRIVATE_KEY.private_bytes(serialization.Encoding.PEM, serialization.PrivateFormat.PKCS8,
                                serialization.NoEncryption()).decode()
APP_ID = '1:123456789012:android:0123456789abcdef'
SERVICE_ACCOUNT = {
    'type': 'service_account', 'project_id': 'example-alarm-123', 'private_key_id': 'a' * 40,
    'private_key': PEM, 'client_email': 'rubise-sender@example-alarm-123.iam.gserviceaccount.com',
    'token_uri': 'https://oauth2.googleapis.com/token', 'client_id': '1',
}
GOOGLE_SERVICES = {
    'project_info': {'project_number': '123456789012', 'project_id': 'example-alarm-123'},
    'client': [
        {'client_info': {'mobilesdk_app_id': '1:123456789012:android:ffffffffffffffff',
                         'android_client_info': {'package_name': 'org.example.other'}},
         'api_key': [{'current_key': 'B' * 39}]},
        {'client_info': {'mobilesdk_app_id': APP_ID,
                         'android_client_info': {'package_name': 'eu.rubise.homealarm'}},
         'api_key': [{'current_key': 'A' * 39}]},
    ],
}
ENDPOINT = 'https://ntfy.example.org/upAbCdEf0123456789?up=1'


class Response:
    def __init__(self, status, body=None, headers=None):
        self.status, self.headers = status, headers or {}
        self._body = body if isinstance(body, bytes) else json.dumps(body or {}).encode()
        self.content = SimpleNamespace(iter_chunked=self._chunks)

    async def _chunks(self, size):
        for start in range(0, len(self._body), size):
            yield self._body[start:start + size]

    async def __aenter__(self):
        return self

    async def __aexit__(self, *args):
        return False


class Session:
    """Records every request; answers from a queue keyed by URL prefix."""

    def __init__(self):
        self.requests, self.answers = [], {}

    def post(self, url, **kwargs):
        self.requests.append((url, kwargs))
        for prefix, answers in self.answers.items():
            if url.startswith(prefix):
                answer = answers.pop(0) if len(answers) > 1 else answers[0]
                if isinstance(answer, Exception):
                    raise answer
                return answer
        raise AssertionError('unexpected request ' + url)


class ServiceRuleTests(unittest.TestCase):
    def test_missing_service_means_the_legacy_rubise_cloud(self):
        self.assertEqual(protocol.LEGACY_RUBISE_CLOUD, services.validate_service(None))
        self.assertIsNot(protocol.LEGACY_RUBISE_CLOUD, services.validate_service(None))

    def test_any_project_may_declare_a_rubise_protocol_gateway_on_google_hosts(self):
        fork = {'type': 'rubise_cloud', 'project_id': 'example-alarm-123', 'app_id': APP_ID,
                'gateway_url': 'https://example-abc.ew.gateway.dev/', 'issuer': 'https://example.org/v3',
                'jwks_url': 'https://storage.googleapis.com/example-jwks/keys.json'}
        self.assertEqual('https://example-abc.ew.gateway.dev', services.validate_service(fork)['gateway_url'])
        for change in ({'gateway_url': 'https://evil.example.org'}, {'gateway_url': 'http://x.ew.gateway.dev'},
                       {'gateway_url': 'https://x.ew.gateway.dev/path'}, {'gateway_url': 'https://u:p@x.ew.gateway.dev'},
                       {'gateway_url': 'https://x.ew.gateway.dev:8443'},
                       {'jwks_url': 'https://evil.example.org/keys.json'}, {'issuer': 'http://example.org'},
                       {'project_id': 'X'}, {'app_id': '1:1:ios:00'}, {'extra': 'field'}):
            with self.subTest(change=change), self.assertRaises(state_module.CloudStateError):
                services.validate_service({**fork, **change})

    def test_direct_services_carry_only_what_they_need(self):
        self.assertEqual({'type': 'unifiedpush'}, services.validate_service({'type': 'unifiedpush'}))
        self.assertEqual({'type': 'home_firebase', 'project_id': 'example-alarm-123', 'app_id': APP_ID},
                         services.validate_service({'type': 'home_firebase', 'project_id': 'example-alarm-123',
                                                    'app_id': APP_ID}))
        for raw in ({'type': 'unifiedpush', 'endpoint': ENDPOINT}, {'type': 'other'}, 'unifiedpush',
                    {'type': 'home_firebase', 'project_id': 'example-alarm-123'}):
            with self.subTest(raw=raw), self.assertRaises(state_module.CloudStateError):
                services.validate_service(raw)

    def test_unifiedpush_addresses_are_https_and_never_ha_itself(self):
        for value in (ENDPOINT, 'https://192.168.1.20:2586/upX?up=1', 'https://push.example/up/abc'):
            self.assertEqual(value, services.unifiedpush_endpoint(value))
        for value in ('http://ntfy.example.org/upX', 'https://localhost/upX', 'https://127.0.0.1:8123/api/x',
                      'https://[::1]/upX', 'https://169.254.1.1/upX', 'https://user:pw@ntfy.example.org/upX',
                      'https://ntfy.example.org/upX#frag', 'ftp://ntfy.example.org/x', 'https://ntfy .org/x'):
            with self.subTest(value=value), self.assertRaises(state_module.CloudStateError):
                services.unifiedpush_endpoint(value)

    def test_household_firebase_needs_matching_key_and_client_files(self):
        settings = services.home_firebase_settings(SERVICE_ACCOUNT, GOOGLE_SERVICES)
        self.assertEqual(('example-alarm-123', '123456789012', APP_ID, 'A' * 39),
                         (settings['project_id'], settings['project_number'], settings['app_id'], settings['api_key']))
        other = {**GOOGLE_SERVICES, 'project_info': {'project_number': '123456789012', 'project_id': 'another-project'}}
        with self.assertRaisesRegex(state_module.CloudStateError, 'project_mismatch'):
            services.home_firebase_settings(SERVICE_ACCOUNT, other)
        for change in ({'type': 'authorized_user'}, {'private_key': 'not a key'},
                       {'token_uri': 'https://evil.example.org/token'}, {'client_email': 'me@gmail.com'}):
            with self.subTest(change=change), self.assertRaises(state_module.CloudStateError):
                services.parse_service_account({**SERVICE_ACCOUNT, **change})
        wrong_number = deepcopy(GOOGLE_SERVICES)
        wrong_number['client'][1]['client_info']['mobilesdk_app_id'] = '1:999999999:android:0123456789abcdef'
        with self.assertRaises(state_module.CloudStateError):
            services.parse_google_services(wrong_number)
        no_rubise = deepcopy(GOOGLE_SERVICES)
        no_rubise['client'].pop()
        with self.assertRaises(state_module.CloudStateError):
            services.parse_google_services(no_rubise)


class SettingsTests(unittest.IsolatedAsyncioTestCase):
    async def test_private_key_never_leaves_the_settings(self):
        saved = []

        async def save(data):
            saved.append(deepcopy(data))
        settings = services.PushServiceSettings(None, save)
        self.assertEqual({'services': None}, {'services': settings.client_settings()})
        await settings.set_home_firebase(SERVICE_ACCOUNT, GOOGLE_SERVICES)
        self.assertEqual(PEM, saved[-1]['home_firebase']['private_key'])
        for public in (settings.client_settings(), settings.admin_status()):
            self.assertNotIn('PRIVATE KEY', json.dumps(public))
            self.assertNotIn('a' * 40, json.dumps(public))
        self.assertEqual({'project_id': 'example-alarm-123', 'sender_id': '123456789012', 'app_id': APP_ID,
                          'api_key': 'A' * 39}, settings.client_settings())
        self.assertTrue(settings.offers({'type': 'home_firebase', 'project_id': 'example-alarm-123', 'app_id': APP_ID}))
        self.assertFalse(settings.offers({'type': 'home_firebase', 'project_id': 'other-project', 'app_id': APP_ID}))
        await settings.set_unifiedpush_allowed(False)
        self.assertFalse(settings.offers({'type': 'unifiedpush'}))
        await settings.remove_home_firebase()
        self.assertIsNone(settings.home_firebase)
        with self.assertRaises(state_module.CloudStateError):
            await settings.set_unifiedpush_allowed('yes')

    def test_damaged_settings_offer_only_the_rubise_cloud(self):
        with self.assertRaises(state_module.CloudStateError):
            services.PushServiceSettings({'version': 9}, None)


class StateTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.now = 1800000000
        self.saved = state_module.HouseholdCloudState.empty()
        self.state = state_module.HouseholdCloudState(self.saved, self.save, lambda: self.now)
        self.arguments = dict(profile='profile', device='device', destination=ENDPOINT,
                              app_key=protocol.b64(bytes(range(32))), content_key=protocol.b64(bytes(reversed(range(32)))),
                              platform='android', expected_epoch=0)

    async def save(self, data):
        self.saved = deepcopy(data)

    def test_rows_enrolled_before_push_services_keep_the_rubise_cloud(self):
        row = {'profile': 'profile', 'device': 'device', 'mode': 'cloud', 'epoch': 1, 'generation': 1,
               'registration_binding': 'binding', 'content_key': protocol.b64(bytes(32)),
               'destination': 'synthetic-destination-' + 'x' * 40, 'app_key': protocol.b64(bytes(32)),
               'transcript': {}, 'capability': 'capability', 'claims': {'exp': self.now + 10},
               'renew_at': 0, 'renew_failures': 0, 'remote_revoke_pending': False, 'retired': [],
               'revoke_at': 0, 'revoke_failures': 0, 'authority': '', 'paused_until': 0, 'pause_reason': '',
               'prepares': [], 'resumes': [0, 0]}
        data = {**state_module.HouseholdCloudState.empty(), 'destinations': {'device': row}}
        state = state_module.HouseholdCloudState(data, self.save, lambda: self.now)
        migrated = state.row('profile', 'device')
        self.assertEqual(protocol.LEGACY_RUBISE_CLOUD, migrated['service'])
        self.assertEqual({}, migrated['proof'])
        self.assertEqual('rubise_cloud', state.status('profile', 'device')['push_service'])

    async def test_rubise_cloud_transcript_is_unchanged_and_names_the_phones_app(self):
        fork = {'type': 'rubise_cloud', 'project_id': 'example-alarm-123', 'app_id': APP_ID,
                'gateway_url': 'https://example-abc.ew.gateway.dev', 'issuer': 'https://example.org/v3',
                'jwks_url': 'https://storage.googleapis.com/example-jwks/keys.json'}
        handoff = await self.state.prepare(**{**self.arguments, 'destination': 'fcm-token-' + 'x' * 40}, service=fork)
        self.assertNotIn('push_service', handoff['transcript'])
        self.assertEqual(APP_ID, handoff['transcript']['firebase_app_id'])
        self.assertEqual({}, self.state.row('profile', 'device')['proof'])
        legacy = await self.state.prepare(**{**self.arguments, 'device': 'other', 'profile': 'other',
                                             'destination': 'fcm-token-' + 'y' * 40})
        self.assertEqual(protocol.LEGACY_RUBISE_CLOUD['app_id'], legacy['transcript']['firebase_app_id'])

    async def test_direct_enrollment_needs_the_proof_pushed_through_the_service(self):
        handoff = await self.state.prepare(**self.arguments, service={'type': 'unifiedpush'})
        self.assertEqual('unifiedpush', handoff['transcript']['push_service'])
        self.assertEqual('', handoff['transcript']['firebase_app_id'])
        row = self.state.row('profile', 'device')
        frame = state_module.proof_frame(row)
        self.assertEqual(protocol.sha(protocol.canonical(handoff['transcript'])), frame['transcript_hash'])
        self.assertRegex(frame['ticket'], '^[0-9a-f]{64}$')
        self.assertEqual(32, len(protocol.unb64(frame['challenge'], 64)))
        self.assertNotIn(frame['challenge'], json.dumps(handoff))
        with self.assertRaisesRegex(state_module.CloudStateError, 'proof_invalid'):
            await self.state.install_direct(profile='profile', device='device', expected_epoch=1, challenge='wrong')
        self.now += state_module.PROOF_SECONDS + 1
        with self.assertRaisesRegex(state_module.CloudStateError, 'proof_invalid'):
            await self.state.install_direct(profile='profile', device='device', expected_epoch=1,
                                            challenge=frame['challenge'])
        self.now -= state_module.PROOF_SECONDS + 1
        family = await self.state.install_direct(profile='profile', device='device', expected_epoch=1,
                                                 challenge=frame['challenge'])
        self.assertRegex(family, '^[0-9a-f]{64}$')
        self.assertEqual((True, 1), self.state.policy('profile', 'device'))
        self.assertEqual('ready', self.state.status('profile', 'device')['status'])
        self.assertEqual({}, self.state.row('profile', 'device')['proof'])
        # Nothing expires or needs renewing for a direct service, and pausing still works.
        self.now += 400 * 86400
        self.assertTrue(self.state.policy('profile', 'device')[0])
        await self.state.pause('profile', 'device', 1)
        self.assertEqual('paused', self.state.row('profile', 'device')['mode'])

    async def test_unifiedpush_address_rules_apply_at_enrollment(self):
        with self.assertRaisesRegex(state_module.CloudStateError, 'destination_invalid'):
            await self.state.prepare(**{**self.arguments, 'destination': 'http://ntfy.example.org/upXXXXXXXXXX'},
                                     service={'type': 'unifiedpush'})

    async def test_leaving_the_rubise_cloud_keeps_its_gateway_for_the_revoke(self):
        handoff = await self.state.prepare(**{**self.arguments, 'destination': 'fcm-token-' + 'x' * 40})
        transcript = handoff['transcript']
        claims = {'sub': protocol.sha(protocol.unb64(transcript['root_key'], 64)),
                  'sender_key_thumbprint': protocol.sha(protocol.unb64(transcript['sender_key'], 64)),
                  'app_key_thumbprint': protocol.sha(protocol.unb64(transcript['app_key'], 64)),
                  **{k: transcript[k] for k in ('destination_hash', 'destination_generation', 'registration_binding',
                                                'content_key_digest', 'policy_epoch', 'platform', 'firebase_app_id')},
                  'iat': self.now, 'exp': self.now + 30 * 86400, 'authorization_family': 'family-1'}
        await self.state.install(profile='profile', device='device', expected_epoch=1, capability='cap', claims=claims)
        self.now += 60
        await self.state.prepare(**{**self.arguments, 'expected_epoch': 1}, service={'type': 'unifiedpush'})
        retired = self.state.row('profile', 'device')['retired']
        self.assertEqual([{'capability': 'cap', 'expires_at': claims['exp'],
                           'service': protocol.LEGACY_RUBISE_CLOUD}], retired)


class TransportTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.now = 1800000000
        self.state = state_module.HouseholdCloudState(state_module.HouseholdCloudState.empty(), self.save,
                                                      lambda: self.now)
        self.record = {'status': 'active', 'device_id': 'device', 'profile_id': 'profile',
                       'assigned_user_id': 'person', 'security_epoch': 1, 'usage_profile': 'personal'}
        targets = {'target': {'enabled': True, 'rubise_mobile_device_id': 'device', 'rubise_profile_id': 'profile'}}
        manager = SimpleNamespace(_revision=1, devices=SimpleNamespace(
            get_by_profile=lambda profile: self.record, server_generation='server-generation'),
            storage=SimpleNamespace(data={'users': [{'id': 'person', 'enabled': True}],
                                          'notifications': {'devices': targets}},
                                    evaluate_user_access_window=lambda _: {'allowed': True}))
        self.sent = []
        self.answer = {'status': 'accepted_by_push_server', 'device_receipt': False}

        async def send(destination, data, *, priority, ttl, collapse=None):
            self.sent.append((destination, deepcopy(data), priority, ttl, collapse))
            return self.answer
        sender = SimpleNamespace(send=send)
        self.settings = services.PushServiceSettings(None, self.save_settings)
        self.transport = transport.HouseholdCloudTransport(
            manager, self.state, None, settings=self.settings,
            senders={'unifiedpush': sender, 'home_firebase': sender})
        self.arguments = dict(profile='profile', device='device', destination=ENDPOINT,
                              app_key=protocol.b64(bytes(range(32))), content_key=protocol.b64(bytes(reversed(range(32)))),
                              platform='android', expected_epoch=0,
                              authority=self.transport.authority('profile', 'device'))

    async def save(self, data):
        pass

    async def save_settings(self, data):
        pass

    def item(self, epoch):
        return SimpleNamespace(profile='profile', device='device', policy_epoch=epoch, expires_at=self.now + 90,
                               notification='n', delivery='d', revision=1, episode=None, critical=False)

    async def enroll(self, service):
        await self.state.prepare(**self.arguments, service=service)
        await self.transport.send_proof('profile', 'device')
        challenge = self.sent[-1][1]['challenge']
        result = await self.transport.commit('profile', 'device', 1, challenge=challenge)
        return result

    async def test_unifiedpush_enrollment_and_delivery_go_to_the_phones_address(self):
        result = await self.enroll({'type': 'unifiedpush'})
        self.assertEqual('cloud', result['mode'])
        self.assertRegex(result['authorization_family'], '^[0-9a-f]{64}$')
        destination, frame, priority, _, _ = self.sent[0]
        self.assertEqual(ENDPOINT, destination)
        self.assertEqual('rubise_destination_proof_v3', frame['schema'])
        self.assertEqual('high', priority)
        self.assertTrue(self.transport.policy('profile', 'device')[0])
        self.assertEqual(self.answer, await self.transport.send(self.item(1), 'wake', 'attempt-1'))
        destination, envelope, priority, ttl, collapse = self.sent[-1]
        self.assertEqual((ENDPOINT, 'normal', 90, 'rubise_sync_v3'), (destination, priority, ttl, collapse))
        self.assertEqual(protocol.ENVELOPE_SCHEMA, envelope['schema'])
        self.assertTrue(all(isinstance(value, str) for value in envelope.values()))

    async def test_a_gone_address_drops_the_enrollment_so_the_phone_enrolls_again(self):
        await self.enroll({'type': 'unifiedpush'})
        self.answer = {'status': 'invalid_destination', 'device_receipt': False}
        await self.transport.send(self.item(1), 'wake', 'attempt-1')
        self.assertEqual('local_only', self.state.status('profile', 'device')['mode'])

    async def test_household_switches_decide_what_may_carry_alerts(self):
        await self.enroll({'type': 'unifiedpush'})
        await self.settings.set_unifiedpush_allowed(False)
        self.assertFalse(self.transport.policy('profile', 'device')[0])
        self.assertEqual({'services': ['rubise_cloud']}, self.transport.offers())
        await self.settings.set_unifiedpush_allowed(True)
        self.assertTrue(self.transport.policy('profile', 'device')[0])

    async def test_home_firebase_needs_the_households_matching_project(self):
        service = {'type': 'home_firebase', 'project_id': 'example-alarm-123', 'app_id': APP_ID}
        self.assertFalse(self.transport.available(service))
        await self.settings.set_home_firebase(SERVICE_ACCOUNT, GOOGLE_SERVICES)
        offers = self.transport.offers()
        self.assertEqual(['rubise_cloud', 'unifiedpush', 'home_firebase'], offers['services'])
        self.assertNotIn('private_key', json.dumps(offers))
        self.assertTrue(self.transport.available(service))
        await self.enroll(service)
        self.assertTrue(self.transport.policy('profile', 'device')[0])
        await self.settings.remove_home_firebase()
        self.assertFalse(self.transport.policy('profile', 'device')[0])

    async def test_only_a_key_google_accepts_replaces_the_saved_project(self):
        session = Session()
        session.answers = {
            'https://oauth2': [Response(200, {'access_token': 't' * 40, 'expires_in': 3600})],
            'https://fcm': [Response(400), Response(403), Response(503)],
        }
        self.transport._session = lambda: session
        await self.transport.set_home_firebase(SERVICE_ACCOUNT, GOOGLE_SERVICES)
        saved = self.settings.home_firebase
        self.assertEqual('a' * 40, saved['private_key_id'])
        newer = {**SERVICE_ACCOUNT, 'private_key_id': 'b' * 40}
        for code in ('home_firebase_refused', 'home_firebase_unreachable'):
            with self.assertRaisesRegex(home_firebase.FirebaseCheckError, code):
                await self.transport.set_home_firebase(newer, GOOGLE_SERVICES)
            self.assertEqual(saved, self.settings.home_firebase)
        requests = len(session.requests)
        with self.assertRaisesRegex(state_module.CloudStateError, 'home_firebase_key_invalid'):
            await self.transport.set_home_firebase({}, GOOGLE_SERVICES)
        self.assertEqual(requests, len(session.requests))

    async def test_a_refused_proof_is_reported_at_enrollment(self):
        self.answer = {'status': 'invalid_destination', 'device_receipt': False}
        await self.state.prepare(**self.arguments, service={'type': 'unifiedpush'})
        with self.assertRaisesRegex(state_module.CloudStateError, 'destination_unreachable'):
            await self.transport.send_proof('profile', 'device')

    async def test_gateway_capability_must_match_the_declared_app(self):
        fork = {'type': 'rubise_cloud', 'project_id': 'example-alarm-123', 'app_id': APP_ID,
                'gateway_url': 'https://example-abc.ew.gateway.dev', 'issuer': 'https://example.org/v3',
                'jwks_url': 'https://storage.googleapis.com/example-jwks/keys.json'}
        client = self.transport.gateway(fork)
        self.assertEqual(('example-alarm-123', 'https://example.org/v3'), (client.project_id, client.issuer))
        self.assertIs(client, self.transport.gateway(dict(fork)))
        self.assertIsNone(self.transport.gateway({**fork, 'gateway_url': 'https://evil.example.org'}))

        async def verify(token):
            return {'firebase_app_id': '1:123456789012:android:ffffffffffffffff'}
        client.verify_capability = verify
        await self.state.prepare(**{**self.arguments, 'destination': 'fcm-token-' + 'x' * 40}, service=fork)
        with self.assertRaisesRegex(state_module.CloudStateError, 'capability_invalid'):
            await self.transport.commit('profile', 'device', 1, capability='capability')


class HomeFirebaseSenderTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.now = 1800000000
        self.session = Session()
        self.home = services.home_firebase_settings(SERVICE_ACCOUNT, GOOGLE_SERVICES)
        self.sender = home_firebase.HomeFirebaseSender(lambda: self.session, lambda: self.home, lambda: self.now)
        self.session.answers['https://oauth2.googleapis.com/token'] = [
            Response(200, {'access_token': 'ya29.test-only-token', 'expires_in': 3599})]
        self.fcm = 'https://fcm.googleapis.com/v1/projects/example-alarm-123/messages:send'

    async def test_signs_its_own_token_and_sends_to_its_own_project(self):
        self.session.answers[self.fcm] = [Response(200, {'name': 'projects/example-alarm-123/messages/0:1'})]
        result = await self.sender.send('fcm-token', {'schema': 'x'}, priority='high', ttl=600)
        self.assertEqual({'status': 'accepted_by_fcm', 'device_receipt': False}, result)
        url, request = self.session.requests[0]
        form = request['data']
        self.assertEqual('urn:ietf:params:oauth:grant-type:jwt-bearer', form['grant_type'])
        claims = jwt.decode(form['assertion'], PRIVATE_KEY.public_key(), algorithms=['RS256'],
                            audience='https://oauth2.googleapis.com/token',
                            options={'verify_iat': False, 'verify_exp': False, 'verify_nbf': False})
        self.assertEqual(self.now + 3600, claims['exp'])
        self.assertEqual((SERVICE_ACCOUNT['client_email'], home_firebase.SCOPE), (claims['iss'], claims['scope']))
        self.assertEqual('a' * 40, jwt.get_unverified_header(form['assertion'])['kid'])
        self.assertFalse(request['allow_redirects'])
        url, request = self.session.requests[1]
        self.assertEqual(self.fcm, url)
        self.assertEqual('Bearer ya29.test-only-token', request['headers']['Authorization'])
        self.assertEqual({'token': 'fcm-token', 'data': {'schema': 'x'},
                          'android': {'priority': 'high', 'ttl': '600s'}}, request['json']['message'])
        # The token is reused until it is close to expiring.
        await self.sender.send('fcm-token', {'schema': 'x'}, priority='normal', ttl=90, collapse='c')
        self.assertEqual(3, len(self.session.requests))
        self.assertEqual('c', self.session.requests[2][1]['json']['message']['android']['collapse_key'])
        self.now += 3600
        await self.sender.send('fcm-token', {'schema': 'x'}, priority='high', ttl=1)
        self.assertEqual('https://oauth2.googleapis.com/token', self.session.requests[3][0])

    async def test_fcm_answers_map_to_delivery_statuses(self):
        unregistered = {'error': {'details': [{'@type': 'type.googleapis.com/google.firebase.fcm.v1.FcmError',
                                               'errorCode': 'UNREGISTERED'}]}}
        mismatch = {'error': {'details': [{'@type': 'type.googleapis.com/google.firebase.fcm.v1.FcmError',
                                           'errorCode': 'SENDER_ID_MISMATCH'}]}}
        for answer, status in ((Response(400, unregistered), 'invalid_destination'),
                               (Response(403, mismatch), 'sender_project_mismatch'),
                               (Response(401, {}), 'provider_auth_error'),
                               (Response(400, {}), 'payload_invalid'),
                               (Response(429, {}, {'retry-after': '120'}), 'provider_temporarily_unavailable'),
                               (Response(503, {}), 'provider_temporarily_unavailable'),
                               (Response(200, {'name': 'projects/someone-else/messages/1'}), 'provider_outcome_unknown'),
                               (Response(200, b'not json'), 'provider_outcome_unknown')):
            with self.subTest(status=status):
                self.session.answers[self.fcm] = [answer]
                result = await self.sender.send('fcm-token', {}, priority='high', ttl=60)
                self.assertEqual(status, result['status'])
        self.session.answers[self.fcm] = [Response(429, {}, {'retry-after': '120'})]
        self.assertEqual(120, (await self.sender.send('t', {}, priority='high', ttl=60))['retry_after_seconds'])

    async def test_a_refused_key_or_missing_settings_send_nothing(self):
        self.session.answers['https://oauth2.googleapis.com/token'] = [Response(400, {'error': 'invalid_grant'})]
        self.assertEqual('provider_auth_error', (await self.sender.send('t', {}, priority='high', ttl=60))['status'])
        self.assertFalse(any(url.startswith('https://fcm') for url, _ in self.session.requests))
        self.home = None
        self.assertEqual('forwarding_paused', (await self.sender.send('t', {}, priority='high', ttl=60))['status'])


class UnifiedPushSenderTests(unittest.IsolatedAsyncioTestCase):
    async def test_posts_ciphertext_without_redirects_and_maps_answers(self):
        session = Session()
        sender = unifiedpush.UnifiedPushSender(lambda: session)
        for answer, status in ((Response(201), 'accepted_by_push_server'), (Response(204), 'accepted_by_push_server'),
                               (Response(404), 'invalid_destination'), (Response(410), 'invalid_destination'),
                               (Response(413), 'payload_too_large'), (Response(429), 'provider_temporarily_unavailable'),
                               (Response(502), 'provider_temporarily_unavailable'), (Response(302), 'provider_rejected')):
            with self.subTest(status=status):
                session.answers[ENDPOINT] = [answer]
                result = await sender.send(ENDPOINT, {'schema': 'x', 'ciphertext': 'y'}, priority='high', ttl=600)
                self.assertEqual(status, result['status'])
        url, request = session.requests[0]
        self.assertEqual(ENDPOINT, url)
        self.assertFalse(request['allow_redirects'])
        self.assertEqual({'schema': 'x', 'ciphertext': 'y'}, json.loads(request['data']))
        self.assertEqual(('600', 'high'), (request['headers']['TTL'], request['headers']['Urgency']))
        self.assertEqual('invalid_destination',
                         (await sender.send('http://ntfy.example.org/upX', {}, priority='high', ttl=1))['status'])
        self.assertEqual(len(session.requests), 8)

    async def test_network_failures_are_reported_without_raising(self):
        session = Session()
        sender = unifiedpush.UnifiedPushSender(lambda: session)
        session.answers[ENDPOINT] = [TimeoutError()]
        self.assertEqual('provider_outcome_unknown', (await sender.send(ENDPOINT, {}, priority='high', ttl=1))['status'])
        session.answers[ENDPOINT] = [type('ClientConnectorError', (Exception,), {})()]
        self.assertEqual('provider_temporarily_unavailable',
                         (await sender.send(ENDPOINT, {}, priority='high', ttl=1))['status'])


if __name__ == '__main__':
    unittest.main()
