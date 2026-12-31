import importlib.util
import json
from pathlib import Path
import unittest
from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey

from private_files import private

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
spec = importlib.util.spec_from_file_location('_ha_cloud_protocol_test', ROOT / 'mobile_cloud_protocol.py')
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


class CloudProtocolTests(unittest.TestCase):
    def test_gateway_fixture_matches_ha(self):
        fixture = json.loads(private('Mobile_app/services/rubise_push_gateway/tests/fixtures/cloud_protocol_v3.json').read_text())
        self.assertEqual(fixture['canonical_ascii'], module.canonical(fixture['canonical_value']).decode())
        self.assertEqual(fixture['signed_request'], module.signed_request(
            '/v3/push', fixture['unsigned_request'], fixture['capability'], fixture['sender_seed']))
        self.assertEqual(fixture['encrypted'], module.encrypt(
            fixture['clear'], fixture['content_public_key'], 'fixture_registration_1',
            'fixture_notification_1', nonce=bytes(range(12)),
            ephemeral_private=X25519PrivateKey.from_private_bytes(bytes(reversed(range(32))))))

    def test_invalid_content_context_is_never_encrypted(self):
        for key in ('', 'short', 'not-a-32-byte-key'):
            with self.assertRaises(ValueError):
                module.encrypt({}, key, 'registration_identifier', 'notification')
