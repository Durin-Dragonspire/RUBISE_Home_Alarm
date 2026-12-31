"""Both direct push senders over a real aiohttp client and a local HTTPS server.

The other sender tests answer through a stand-in session, which accepts any
arguments. Here every request is built and sent by aiohttp itself, so argument
names, form and JSON encoding, header types and redirect handling are what a
real push server sees. The server plays ntfy, Google's token endpoint and FCM,
and checks what it receives the way they would, including the signed
assertion of the household's service account.
"""
import asyncio
from datetime import datetime, timedelta, timezone
import ipaddress
import json
from pathlib import Path
import ssl
import sys
import tempfile
import unittest
from urllib.parse import parse_qsl, urlsplit, urlunsplit

import aiohttp
import aiohttp.abc
from aiohttp import web
import jwt
from cryptography import x509
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.x509.oid import NameOID

sys.path.insert(0, str(Path(__file__).resolve().parent))
from test_mobile_push_services import (  # noqa: E402
    ENDPOINT, GOOGLE_SERVICES, PRIVATE_KEY, SERVICE_ACCOUNT, home_firebase, protocol, services, unifiedpush,
)

FCM_PATH = '/fcm.googleapis.com/v1/projects/example-alarm-123/messages:send'
TOKEN_PATH = '/oauth2.googleapis.com/token'
SCOPE = 'https://www.googleapis.com/auth/firebase.messaging'


def _certificate(directory):
    key = ec.generate_private_key(ec.SECP256R1())
    name = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, 'localhost')])
    now = datetime.now(timezone.utc)
    certificate = (x509.CertificateBuilder().subject_name(name).issuer_name(name).public_key(key.public_key())
                   .serial_number(x509.random_serial_number())
                   .not_valid_before(now - timedelta(minutes=5)).not_valid_after(now + timedelta(hours=1))
                   .add_extension(x509.SubjectAlternativeName([x509.IPAddress(ipaddress.ip_address('127.0.0.1'))]),
                                  critical=False)
                   .sign(key, hashes.SHA256()))
    cert, private = Path(directory) / 'cert.pem', Path(directory) / 'key.pem'
    cert.write_bytes(certificate.public_bytes(serialization.Encoding.PEM))
    private.write_bytes(key.private_bytes(serialization.Encoding.PEM, serialization.PrivateFormat.PKCS8,
                                          serialization.NoEncryption()))
    context = ssl.create_default_context(ssl.Purpose.CLIENT_AUTH)
    context.load_cert_chain(cert, private)
    return context, str(cert)


class LocalHosts:
    """A real aiohttp session; every host it is asked for is this test's server.

    The original host becomes the first path segment, so the server knows
    which service was meant, and the client still verifies the server's
    certificate.
    """

    def __init__(self, session, port):
        self.session, self.port = session, port

    def post(self, url, **kwargs):
        parts = urlsplit(url)
        local = urlunsplit(('https', f'127.0.0.1:{self.port}', f'/{parts.hostname}{parts.path}', parts.query, ''))
        return self.session.post(local, **kwargs)


class SenderHttpTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.requests, self.answers = [], {}
        self.directory = tempfile.TemporaryDirectory()
        server_tls, ca = _certificate(self.directory.name)
        application = web.Application()
        application.router.add_route('*', '/{tail:.*}', self.handle)
        self.runner = web.AppRunner(application)
        await self.runner.setup()
        site = web.TCPSite(self.runner, '127.0.0.1', 0, ssl_context=server_tls)
        await site.start()
        port = self.runner.addresses[0][1]
        client_tls = ssl.create_default_context(cafile=ca)
        self.client = aiohttp.ClientSession(connector=aiohttp.TCPConnector(ssl=client_tls))
        self.session = LocalHosts(self.client, port)
        self.home = services.home_firebase_settings(SERVICE_ACCOUNT, GOOGLE_SERVICES)

    async def asyncTearDown(self):
        await self.client.close()
        await self.runner.cleanup()
        self.directory.cleanup()

    async def handle(self, request):
        body = await request.read()
        self.requests.append({'method': request.method, 'path': request.path, 'query': request.query_string,
                              'headers': dict(request.headers), 'body': body})
        answers = self.answers.get(request.path) or []
        if answers:
            return answers.pop(0)(request, body)
        if request.path == TOKEN_PATH:
            return self.token(request, body)
        if request.path == FCM_PATH:
            return self.fcm(request, body)
        return web.Response(status=201)

    def token(self, request, body):
        """Google's token endpoint: a form-encoded, RS256-signed JWT bearer grant."""
        self.assertEqual('application/x-www-form-urlencoded', request.content_type)
        form = dict(parse_qsl(body.decode()))
        self.assertEqual('urn:ietf:params:oauth:grant-type:jwt-bearer', form['grant_type'])
        header = jwt.get_unverified_header(form['assertion'])
        self.assertEqual(('RS256', SERVICE_ACCOUNT['private_key_id']), (header['alg'], header['kid']))
        claims = jwt.decode(form['assertion'], PRIVATE_KEY.public_key(), algorithms=['RS256'],
                            audience=SERVICE_ACCOUNT['token_uri'])
        self.assertEqual((SERVICE_ACCOUNT['client_email'], SCOPE), (claims['iss'], claims['scope']))
        self.assertLessEqual(claims['exp'] - claims['iat'], 3600)
        return web.json_response({'access_token': 'ya29.local-test-token', 'expires_in': 3599,
                                  'token_type': 'Bearer'})

    def fcm(self, request, body):
        self.assertEqual('Bearer ya29.local-test-token', request.headers['Authorization'])
        self.assertEqual('application/json', request.content_type)
        message = json.loads(body)['message']
        self.assertTrue(all(isinstance(value, str) for value in message['data'].values()))
        return web.json_response({'name': 'projects/example-alarm-123/messages/0:1800000000%local'})

    def paths(self):
        return [request['path'] for request in self.requests]

    # UnifiedPush

    async def test_unifiedpush_posts_the_exact_envelope_bytes(self):
        sender = unifiedpush.UnifiedPushSender(lambda: self.session)
        envelope = {'schema': 'rubise_fcm_encrypted_v3', 'registration_id': 'r' * 43, 'ciphertext': 'c' * 40}
        result = await sender.send(ENDPOINT, envelope, priority='high', ttl=300)
        self.assertEqual('accepted_by_push_server', result['status'])
        [request] = self.requests
        self.assertEqual(('POST', '/ntfy.example.org/upAbCdEf0123456789', 'up=1'),
                         (request['method'], request['path'], request['query']))
        self.assertEqual(protocol.canonical(envelope), request['body'])
        self.assertEqual(('application/json', '300', 'high'),
                         tuple(request['headers'].get(name) for name in ('Content-Type', 'TTL', 'Urgency')))
        self.assertNotIn('Topic', request['headers'])
        # The phone's distributor parses the body as JSON.
        self.assertEqual(envelope, json.loads(request['body']))

    async def test_unifiedpush_wake_collapses_and_waits(self):
        sender = unifiedpush.UnifiedPushSender(lambda: self.session)
        await sender.send(ENDPOINT, {'schema': 'x'}, priority='normal', ttl=90, collapse='rubise_sync_v3')
        headers = self.requests[0]['headers']
        self.assertEqual(('normal', '90', 'rubise_sync_v3'), (headers['Urgency'], headers['TTL'], headers['Topic']))

    async def test_unifiedpush_never_follows_a_redirect(self):
        sender = unifiedpush.UnifiedPushSender(lambda: self.session)
        path = '/ntfy.example.org/upAbCdEf0123456789'
        self.answers[path] = [lambda request, body: web.Response(
            status=307, headers={'Location': 'https://example.org/elsewhere'})]
        result = await sender.send(ENDPOINT, {'schema': 'x'}, priority='high', ttl=60)
        self.assertEqual('provider_rejected', result['status'])
        self.assertEqual([path], self.paths())

    async def test_unifiedpush_answers_map_to_delivery_outcomes(self):
        sender = unifiedpush.UnifiedPushSender(lambda: self.session)
        path = '/ntfy.example.org/upAbCdEf0123456789'
        cases = ((web.Response(status=200), 'accepted_by_push_server', None),
                 (web.Response(status=410), 'invalid_destination', None),
                 (web.Response(status=413), 'payload_too_large', None),
                 (web.Response(status=429, headers={'Retry-After': '120'}), 'provider_temporarily_unavailable', 120),
                 (web.Response(status=503), 'provider_temporarily_unavailable', 60))
        for answer, status, retry in cases:
            self.answers[path] = [lambda request, body, answer=answer: answer]
            result = await sender.send(ENDPOINT, {'schema': 'x'}, priority='high', ttl=60)
            self.assertEqual((status, retry), (result['status'], result.get('retry_after_seconds')))

    async def test_unifiedpush_unreachable_server_is_retried_later(self):
        closed = LocalHosts(self.client, self.session.port)
        await self.runner.cleanup()
        sender = unifiedpush.UnifiedPushSender(lambda: closed)
        result = await sender.send(ENDPOINT, {'schema': 'x'}, priority='high', ttl=60)
        self.assertEqual(('provider_temporarily_unavailable', 60),
                         (result['status'], result.get('retry_after_seconds')))

    async def test_unresolvable_host_is_retried_later_by_both_senders(self):
        class NoSuchHost(aiohttp.abc.AbstractResolver):
            async def resolve(self, host, port=0, family=0):
                raise OSError(f'{host} does not resolve')

            async def close(self):
                pass

        offline = aiohttp.ClientSession(connector=aiohttp.TCPConnector(resolver=NoSuchHost()))
        try:
            results = [
                await unifiedpush.UnifiedPushSender(lambda: offline).send(
                    ENDPOINT, {'schema': 'x'}, priority='high', ttl=60),
                await home_firebase.HomeFirebaseSender(lambda: offline, lambda: self.home).send(
                    'fcm-token-' + 'x' * 40, {'schema': 'x'}, priority='high', ttl=60),
            ]
        finally:
            await offline.close()
        # Firebase cannot sign in, so it reports that; neither guesses "unknown".
        self.assertEqual([('provider_temporarily_unavailable', 60), ('provider_auth_error', 60)],
                         [(result['status'], result.get('retry_after_seconds')) for result in results])

    async def test_unifiedpush_untrusted_certificate_is_not_delivered(self):
        untrusted = aiohttp.ClientSession()
        try:
            sender = unifiedpush.UnifiedPushSender(lambda: LocalHosts(untrusted, self.session.port))
            result = await sender.send(ENDPOINT, {'schema': 'x'}, priority='high', ttl=60)
        finally:
            await untrusted.close()
        self.assertEqual('provider_temporarily_unavailable', result['status'])
        self.assertEqual([], self.requests)

    # The household's own Firebase project

    async def test_firebase_signs_in_once_and_sends_fcm_v1(self):
        sender = home_firebase.HomeFirebaseSender(lambda: self.session, lambda: self.home)
        data = {'schema': 'rubise_fcm_encrypted_v3', 'notification_id': 'n1', 'ciphertext': 'c' * 40}
        first = await sender.send('fcm-token-' + 'x' * 40, data, priority='high', ttl=300)
        second = await sender.send('fcm-token-' + 'x' * 40, data, priority='normal', ttl=90,
                                   collapse='rubise_sync_v3')
        self.assertEqual(['accepted_by_fcm', 'accepted_by_fcm'], [first['status'], second['status']])
        self.assertEqual([TOKEN_PATH, FCM_PATH, FCM_PATH], self.paths())
        message = json.loads(self.requests[1]['body'])['message']
        self.assertEqual({'token': 'fcm-token-' + 'x' * 40, 'data': data,
                          'android': {'priority': 'high', 'ttl': '300s'}}, message)
        wake = json.loads(self.requests[2]['body'])['message']['android']
        self.assertEqual({'priority': 'normal', 'ttl': '90s', 'collapse_key': 'rubise_sync_v3'}, wake)

    async def test_firebase_errors_map_to_delivery_outcomes(self):
        sender = home_firebase.HomeFirebaseSender(lambda: self.session, lambda: self.home)

        def fcm_error(status, code):
            body = {'error': {'code': status, 'status': 'ERROR', 'details': [
                {'@type': 'type.googleapis.com/google.firebase.fcm.v1.FcmError', 'errorCode': code}]}}
            return lambda request, body_bytes: web.json_response(body, status=status)

        self.answers[FCM_PATH] = [fcm_error(404, 'UNREGISTERED'), fcm_error(403, 'SENDER_ID_MISMATCH'),
                                  lambda request, body: web.json_response({}, status=429,
                                                                          headers={'Retry-After': '90'})]
        results = [await sender.send('fcm-token-' + 'x' * 40, {'schema': 'x'}, priority='high', ttl=60)
                   for _ in range(3)]
        self.assertEqual([('invalid_destination', None), ('sender_project_mismatch', None),
                          ('provider_temporarily_unavailable', 90)],
                         [(result['status'], result.get('retry_after_seconds')) for result in results])
        # A 403 drops the token, so the next send signs in again.
        self.assertEqual([TOKEN_PATH, FCM_PATH, FCM_PATH, TOKEN_PATH, FCM_PATH], self.paths())

    async def test_firebase_rejected_sign_in_sends_nothing(self):
        sender = home_firebase.HomeFirebaseSender(lambda: self.session, lambda: self.home)
        self.answers[TOKEN_PATH] = [lambda request, body: web.json_response({'error': 'invalid_grant'}, status=400)]
        result = await sender.send('fcm-token-' + 'x' * 40, {'schema': 'x'}, priority='high', ttl=60)
        self.assertEqual(('provider_auth_error', 60), (result['status'], result.get('retry_after_seconds')))
        self.assertEqual([TOKEN_PATH], self.paths())

    async def test_settings_check_asks_google_without_sending(self):
        self.answers[FCM_PATH] = [lambda request, body: web.json_response({}, status=400)]
        await home_firebase.check_settings(lambda: self.session, self.home)
        self.assertEqual([TOKEN_PATH, FCM_PATH], self.paths())
        body = json.loads(self.requests[1]['body'])
        self.assertIs(True, body['validate_only'])
        self.assertEqual(home_firebase.CHECK_TOKEN, body['message']['token'])

    async def test_settings_check_tells_a_refusal_from_no_answer(self):
        def answer(status):
            return lambda request, body: web.json_response({}, status=status)

        for path, status, code in ((TOKEN_PATH, 400, 'refused'), (TOKEN_PATH, 401, 'refused'),
                                   (TOKEN_PATH, 503, 'unreachable'), (FCM_PATH, 403, 'refused'),
                                   (FCM_PATH, 429, 'unreachable'), (FCM_PATH, 503, 'unreachable')):
            with self.subTest(path=path, status=status):
                self.answers[path] = [answer(status)]
                with self.assertRaises(home_firebase.FirebaseCheckError) as raised:
                    await home_firebase.check_settings(lambda: self.session, self.home)
                self.assertEqual(f'home_firebase_{code}', str(raised.exception))
        await self.runner.cleanup()
        with self.assertRaises(home_firebase.FirebaseCheckError) as raised:
            await home_firebase.check_settings(lambda: self.session, self.home)
        self.assertEqual('home_firebase_unreachable', str(raised.exception))


if __name__ == '__main__':
    unittest.main()
