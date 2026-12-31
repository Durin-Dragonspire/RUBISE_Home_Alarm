from __future__ import annotations

import base64
import importlib.util
import unittest
from pathlib import Path

from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
SPEC = importlib.util.spec_from_file_location(
    "mobile_secure_actions_test_module", ROOT / "mobile_secure_actions.py"
)
MODULE = importlib.util.module_from_spec(SPEC)
assert SPEC.loader is not None
SPEC.loader.exec_module(MODULE)


class _Devices:
    def __init__(self, algorithm: str, public_key: bytes) -> None:
        self.data = {
            "devices": {
                "device-1": {
                    "action_key": {
                        "algorithm": algorithm,
                        "public_key": base64.b64encode(public_key).decode(),
                    }
                }
            }
        }


def _record() -> dict:
    return {"device_id": "device-1", "profile_id": "profile-1"}


class SecureActionAuthorityTests(unittest.TestCase):
    def _exercise(self, algorithm: str, public_key: bytes) -> None:
        private = self.private
        authority = MODULE.MobileSecureActionAuthority(_Devices(algorithm, public_key))
        challenge = authority.issue(
            record=_record(),
            ha_user_id="ha-user-1",
            server_generation="generation-1",
            alarm_revision=7,
            action="disarm",
        )
        canonical = base64.b64decode(challenge["challenge"])
        signature = private.sign(canonical, ec.ECDSA(hashes.SHA256()))
        authorization = {
            "method": "signature",
            "challenge_id": challenge["challenge_id"],
            "signature": base64.b64encode(signature).decode(),
        }
        self.assertIsNone(
            authority.verify(
                record=_record(),
                ha_user_id="ha-user-1",
                server_generation="generation-1",
                alarm_revision=7,
                action="disarm",
                authorization=authorization,
            )
        )
        self.assertEqual(
            "action_challenge_expired",
            authority.verify(
                record=_record(),
                ha_user_id="ha-user-1",
                server_generation="generation-1",
                alarm_revision=7,
                action="disarm",
                authorization=authorization,
            ),
        )

    def setUp(self) -> None:
        self.private = ec.generate_private_key(ec.SECP256R1())

    def test_android_der_public_key_and_one_use_signature(self):
        public = self.private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )
        self._exercise("ES256_DER", public)

    def test_ios_x963_public_key_and_one_use_signature(self):
        public = self.private.public_key().public_bytes(
            serialization.Encoding.X962,
            serialization.PublicFormat.UncompressedPoint,
        )
        self._exercise("ES256_X963", public)

    def test_challenge_is_bound_to_action_context(self):
        public = self.private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )
        authority = MODULE.MobileSecureActionAuthority(_Devices("ES256_DER", public))
        challenge = authority.issue(
            record=_record(),
            ha_user_id="ha-user-1",
            server_generation="generation-1",
            alarm_revision=7,
            action="disarm",
        )
        canonical = base64.b64decode(challenge["challenge"])
        signature = self.private.sign(canonical, ec.ECDSA(hashes.SHA256()))
        reason = authority.verify(
            record=_record(),
            ha_user_id="ha-user-1",
            server_generation="generation-1",
            alarm_revision=7,
            action="arm_home",
            authorization={
                "method": "signature",
                "challenge_id": challenge["challenge_id"],
                "signature": base64.b64encode(signature).decode(),
            },
        )
        self.assertEqual("action_challenge_mismatch", reason)


    def test_security_epoch_change_invalidates_an_issued_challenge(self):
        public = self.private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )
        devices = _Devices("ES256_DER", public)
        devices.data["devices"]["device-1"]["security_epoch"] = 4
        authority = MODULE.MobileSecureActionAuthority(devices)
        challenge = authority.issue(
            record=_record(),
            ha_user_id="ha-user-1",
            server_generation="generation-1",
            alarm_revision=7,
            action="disarm",
        )
        canonical = base64.b64decode(challenge["challenge"])
        signature = self.private.sign(canonical, ec.ECDSA(hashes.SHA256()))

        devices.data["devices"]["device-1"]["security_epoch"] = 5

        self.assertEqual(
            "action_challenge_mismatch",
            authority.verify(
                record=_record(),
                ha_user_id="ha-user-1",
                server_generation="generation-1",
                alarm_revision=7,
                action="disarm",
                authorization={
                    "method": "signature",
                    "challenge_id": challenge["challenge_id"],
                    "signature": base64.b64encode(signature).decode(),
                },
            ),
        )

    def test_widget_action_challenge_is_scoped_one_use_and_epoch_bound(self):
        public = self.private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )
        devices = _Devices("ES256_DER", public)
        stored = devices.data["devices"]["device-1"]
        stored["security_epoch"] = 4
        stored["widget_action_key"] = {
            "algorithm": "ES256_DER",
            "public_key": base64.b64encode(public).decode(),
            "allowed_actions": ["arm_home"],
        }
        authority = MODULE.MobileWidgetActionAuthority(devices)
        challenge = authority.issue(
            record=_record(),
            server_generation="generation-1",
            alarm_revision=11,
            action="arm_home",
        )
        signature = self.private.sign(
            base64.b64decode(challenge["challenge"]),
            ec.ECDSA(hashes.SHA256()),
        )
        authorization = {
            "challenge_id": challenge["challenge_id"],
            "signature": base64.b64encode(signature).decode(),
        }
        self.assertIsNone(
            authority.verify(
                record=_record(),
                server_generation="generation-1",
                alarm_revision=11,
                action="arm_home",
                authorization=authorization,
            )
        )
        self.assertEqual(
            "widget_challenge_expired",
            authority.verify(
                record=_record(),
                server_generation="generation-1",
                alarm_revision=11,
                action="arm_home",
                authorization=authorization,
            ),
        )
        with self.assertRaisesRegex(
            MODULE.MobileSecureActionError, "widget_action_out_of_scope"
        ):
            authority.issue(
                record=_record(),
                server_generation="generation-1",
                alarm_revision=11,
                action="disarm",
            )

    def test_widget_confirmed_challenge_cannot_be_verified_by_fast_key_class(self):
        public = self.private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )
        devices = _Devices("ES256_DER", public)
        stored = devices.data["devices"]["device-1"]
        stored["security_epoch"] = 4
        stored["widget_action_key"] = {
            "algorithm": "ES256_DER",
            "public_key": base64.b64encode(public).decode(),
            "allowed_actions": ["disarm"],
        }
        stored["widget_confirmed_action_key"] = dict(stored["widget_action_key"])
        authority = MODULE.MobileWidgetActionAuthority(devices)

        def signed_challenge():
            challenge = authority.issue(
                record=_record(),
                server_generation="generation-1",
                alarm_revision=11,
                action="disarm",
                key_class="widget_confirmed_action",
            )
            signature = self.private.sign(
                base64.b64decode(challenge["challenge"]),
                ec.ECDSA(hashes.SHA256()),
            )
            return challenge, {
                "challenge_id": challenge["challenge_id"],
                "signature": base64.b64encode(signature).decode(),
            }

        challenge, authorization = signed_challenge()
        self.assertEqual(
            "widget_challenge_mismatch",
            authority.verify(
                record=_record(),
                server_generation="generation-1",
                alarm_revision=11,
                action="disarm",
                authorization=authorization,
                key_class="widget_action",
            ),
        )
        challenge, authorization = signed_challenge()
        self.assertIsNone(
            authority.verify(
                record=_record(),
                server_generation="generation-1",
                alarm_revision=11,
                action="disarm",
                authorization=authorization,
                key_class="widget_confirmed_action",
            )
        )

    def test_widget_epoch_change_invalidates_issued_challenge(self):
        public = self.private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )
        devices = _Devices("ES256_DER", public)
        stored = devices.data["devices"]["device-1"]
        stored["security_epoch"] = 4
        stored["widget_security_epoch"] = 9
        stored["widget_action_key"] = {
            "algorithm": "ES256_DER",
            "public_key": base64.b64encode(public).decode(),
            "allowed_actions": ["arm_home"],
        }
        authority = MODULE.MobileWidgetActionAuthority(devices)
        challenge = authority.issue(
            record=_record(),
            server_generation="generation-1",
            alarm_revision=11,
            action="arm_home",
        )
        signature = self.private.sign(
            base64.b64decode(challenge["challenge"]),
            ec.ECDSA(hashes.SHA256()),
        )
        stored["widget_security_epoch"] = 10
        self.assertEqual(
            "widget_challenge_mismatch",
            authority.verify(
                record=_record(),
                server_generation="generation-1",
                alarm_revision=11,
                action="arm_home",
                authorization={
                    "challenge_id": challenge["challenge_id"],
                    "signature": base64.b64encode(signature).decode(),
                },
            ),
        )

    def test_widget_registration_requires_existing_action_key_proof(self):
        public = self.private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )
        devices = _Devices("ES256_DER", public)
        devices.data["devices"]["device-1"]["security_epoch"] = 2
        authority = MODULE.MobileWidgetRegistrationAuthority(devices)
        candidate = {
            "algorithm": "ES256_DER",
            "public_key": base64.b64encode(public).decode(),
            "hardware_backed": True,
            "authentication_required": False,
            "protection_class": "device_unlocked",
            "allowed_actions": ["arm_home", "arm_away"],
        }
        challenge = authority.issue(
            record=_record(),
            ha_user_id="ha-user-1",
            server_generation="generation-1",
            candidate=candidate,
        )
        signature = self.private.sign(
            base64.b64decode(challenge["challenge"]),
            ec.ECDSA(hashes.SHA256()),
        )
        self.assertIsNone(
            authority.verify(
                record=_record(),
                ha_user_id="ha-user-1",
                server_generation="generation-1",
                candidate=candidate,
                authorization={
                    "challenge_id": challenge["challenge_id"],
                    "signature": base64.b64encode(signature).decode(),
                },
            )
        )


if __name__ == "__main__":
    unittest.main()
