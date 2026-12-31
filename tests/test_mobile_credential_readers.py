from __future__ import annotations

import copy
import importlib.util
import sys
import types
import unittest
from unittest.mock import AsyncMock
from pathlib import Path

from tests.test_setup_wizard_storage import storage_module


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_module():
    package_name = "_home_alarm_mobile_reader_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package

    const = types.ModuleType(f"{package_name}.const")
    const.DOMAIN = "home_alarm"
    sys.modules[const.__name__] = const

    secure = types.ModuleType(f"{package_name}.mobile_secure_actions")
    secure._verify_es256 = (
        lambda _key, _canonical, signature: None
        if signature == "valid"
        else "identity_signature_invalid"
    )
    sys.modules[secure.__name__] = secure

    compat = types.ModuleType(f"{package_name}.storage_compat")
    compat.snapshot_mapping_roots = lambda data, roots: {
        root: copy.deepcopy(data.get(root)) for root in roots
    }

    def restore(data, snapshot, roots):
        for root in roots:
            if snapshot.get(root) is None:
                data.pop(root, None)
            else:
                data[root] = copy.deepcopy(snapshot[root])

    compat.restore_mapping_roots_in_place = restore
    sys.modules[compat.__name__] = compat

    spec = importlib.util.spec_from_file_location(
        f"{package_name}.mobile_credential_readers",
        ROOT / "mobile_credential_readers.py",
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


mobile = _load_module()


class _Devices:
    def __init__(self, role="shared_alarm_interface"):
        self.record = {
            "device_id": "device-1",
            "device_name": "Hall panel",
            "profile_id": "profile-1",
            "status": "active",
            "usage_profile": role,
            "security_epoch": 4,
        }
        self.data = {
            "devices": {
                "device-1": {
                    **self.record,
                    "identity_key": {"public_key": "test-key"},
                }
            }
        }

    def require_for_connection(self, profile_id, ha_user_id):
        if profile_id != "profile-1" or ha_user_id != "ha-user-1":
            raise ValueError("device_connection_mismatch")
        return dict(self.record)


class _Storage:
    def __init__(self):
        self.data = {"credential_identity": {}, "credential_audit_log": []}
        self.readers = {}
        self.saved = 0

    def find_credential_reader(self, reader_id):
        return self.readers.get(reader_id)

    def upsert_credential_reader(self, reader):
        current = dict(self.readers.get(reader["reader_id"], {}))
        current.update(copy.deepcopy(reader))
        self.readers[current["reader_id"]] = current
        return current

    def get_credential_identity_registry(self):
        return {"readers": list(self.readers.values())}

    async def save(self, **_kwargs):
        self.saved += 1


class _CredentialManager:
    def __init__(self):
        self.presentations = []
        self.feedback = None

    async def async_process_credential_presentation(self, presentation):
        self.presentations.append(presentation)
        self.feedback = {
            "feedback_id": f"feedback-{len(self.presentations)}",
            "result": "accepted",
            "reason": "credential_verified",
            "action": presentation.get("requested_action"),
            "pending_action_id": presentation.get("pending_action_id"),
        }
        return True

    def credential_feedback_public_payload(self):
        return copy.deepcopy(self.feedback)

    def credential_auth_session_public_payload(self):
        return None


class _Protocol:
    def __init__(self, role="shared_alarm_interface"):
        self.devices = _Devices(role)
        self.storage = _Storage()
        self.manager = _CredentialManager()
        self.hass = types.SimpleNamespace(
            data={"home_alarm": {"credential_manager": self.manager}}
        )


class MobileCredentialReaderTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.protocol = _Protocol()
        self.service = mobile.MobileCredentialReaderService(self.protocol)

    async def _approved_reader(self, channel="qr"):
        projection = await self.service.report_capabilities(
            "profile-1",
            "ha-user-1",
            {
                "channel": channel,
                "hardware": "present",
                "platform_support": "supported",
                "permission": "granted",
                "readiness": "ready",
                "local_enabled": True,
            },
        )
        reader = self.protocol.storage.readers[projection["reader_id"]]
        reader.update(
            {
                "enabled": True,
                "lifecycle_state": "active",
                "trust_level": "trusted_authentication",
                "security_capability": "authentication",
                "authorization_policy": {
                    "behavior": "authorize_next_action",
                    "trust_level": "trusted_authentication",
                },
            }
        )
        return reader

    async def test_capability_report_never_self_authorizes_reader(self):
        result = await self.service.report_capabilities(
            "profile-1",
            "ha-user-1",
            {
                "channel": "qr",
                "hardware": "present",
                "platform_support": "supported",
                "permission": "granted",
                "readiness": "ready",
                "local_enabled": True,
            },
        )

        self.assertFalse(result["enabled"])
        self.assertFalse(result["server_authorized"])
        self.assertEqual("untrusted", result["security_capability"])
        with self.assertRaisesRegex(
            mobile.MobileCredentialReaderError, "reader_not_approved"
        ):
            self.service.open_session(
                "profile-1",
                "ha-user-1",
                reader_id=result["reader_id"],
                purpose="runtime",
            )

    async def test_enabled_but_untrusted_reader_still_fails_closed(self):
        reader = await self._approved_reader()
        reader["trust_level"] = "untrusted"
        reader["security_capability"] = "untrusted"
        reader["authorization_policy"]["trust_level"] = "untrusted"

        with self.assertRaisesRegex(
            mobile.MobileCredentialReaderError, "reader_not_trusted"
        ):
            self.service.open_session(
                "profile-1",
                "ha-user-1",
                reader_id=reader["reader_id"],
                purpose="runtime",
            )

    async def test_reader_trust_is_rechecked_after_session_opens(self):
        reader = await self._approved_reader()
        session = self.service.open_session(
            "profile-1", "ha-user-1", reader_id=reader["reader_id"], purpose="runtime"
        )
        value = "RUBISE-CREDENTIAL:v1:AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
        challenge = self.service.presentation_challenge(
            "profile-1", "ha-user-1",
            session_id=session["reader_session_id"],
            presentation_id="trust-downgraded",
            credential_format="rubise_opaque_v1",
            evidence_digest=__import__("hashlib").sha256(value.encode()).hexdigest(),
            requested_action="disarm",
            pending_action_id="pending-trust",
        )
        reader["authorization_policy"]["trust_level"] = "untrusted"
        with self.assertRaisesRegex(
            mobile.MobileCredentialReaderError, "reader_not_trusted"
        ):
            await self.service.present(
                "profile-1", "ha-user-1",
                session_id=session["reader_session_id"],
                presentation_id="trust-downgraded",
                credential_format="rubise_opaque_v1",
                credential_value=value,
                challenge_id=challenge["challenge_id"],
                signature="valid",
                requested_action="disarm",
                pending_action_id="pending-trust",
            )

    async def test_non_runtime_session_cannot_carry_alarm_action(self):
        reader = await self._approved_reader()
        session = self.service.open_session(
            "profile-1", "ha-user-1",
            reader_id=reader["reader_id"], purpose="readiness_test",
        )
        value = "RUBISE-CREDENTIAL:v1:AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
        challenge = self.service.presentation_challenge(
            "profile-1", "ha-user-1",
            session_id=session["reader_session_id"],
            presentation_id="readiness-action",
            credential_format="rubise_opaque_v1",
            evidence_digest=__import__("hashlib").sha256(value.encode()).hexdigest(),
            requested_action="disarm",
            pending_action_id="pending-readiness",
        )
        with self.assertRaisesRegex(
            mobile.MobileCredentialReaderError, "reader_session_purpose_invalid"
        ):
            await self.service.present(
                "profile-1", "ha-user-1",
                session_id=session["reader_session_id"],
                presentation_id="readiness-action",
                credential_format="rubise_opaque_v1",
                credential_value=value,
                challenge_id=challenge["challenge_id"],
                signature="valid",
                requested_action="disarm",
                pending_action_id="pending-readiness",
            )

    async def test_reader_has_single_capture_owner(self):
        reader = await self._approved_reader()
        session = self.service.open_session(
            "profile-1", "ha-user-1", reader_id=reader["reader_id"], purpose="runtime"
        )
        with self.assertRaisesRegex(mobile.MobileCredentialReaderError, "reader_busy"):
            self.service.open_session(
                "profile-1",
                "ha-user-1",
                reader_id=reader["reader_id"],
                purpose="enrollment_capture",
            )
        self.service.close_session(
            "profile-1", "ha-user-1", session["reader_session_id"]
        )
        replacement = self.service.open_session(
            "profile-1",
            "ha-user-1",
            reader_id=reader["reader_id"],
            purpose="enrollment_capture",
        )
        self.assertTrue(replacement["reader_session_id"])

    async def test_capability_reports_are_monotonic_and_conflict_safe(self):
        base = {
            "channel": "qr",
            "hardware": "present",
            "platform_support": "supported",
            "permission": "granted",
            "readiness": "ready",
            "local_enabled": True,
            "capability_revision": 2,
        }
        current = await self.service.report_capabilities(
            "profile-1", "ha-user-1", base
        )
        stale = await self.service.report_capabilities(
            "profile-1", "ha-user-1", {**base, "capability_revision": 1, "local_enabled": False}
        )
        self.assertEqual(current["capability"], stale["capability"])
        with self.assertRaisesRegex(
            mobile.MobileCredentialReaderError, "capability_revision_conflict"
        ):
            await self.service.report_capabilities(
                "profile-1", "ha-user-1", {**base, "local_enabled": False}
            )

    async def test_only_shared_alarm_panels_can_report_or_scan(self):
        service = mobile.MobileCredentialReaderService(_Protocol(role="personal"))
        with self.assertRaisesRegex(
            mobile.MobileCredentialReaderError, "alarm_panel_required"
        ):
            await service.report_capabilities(
                "profile-1", "ha-user-1", {"channel": "qr"}
            )

    async def test_only_alarm_panels_can_issue_credentials(self):
        for role in ("personal", "notification_only"):
            service = mobile.MobileCredentialReaderService(_Protocol(role=role))
            with self.assertRaisesRegex(
                mobile.MobileCredentialReaderError, "alarm_panel_required"
            ):
                service.require_panel("profile-1", "ha-user-1")
        panel = mobile.MobileCredentialReaderService(
            _Protocol(role="shared_alarm_interface")
        )
        panel.require_panel("profile-1", "ha-user-1")

    async def test_challenge_binds_evidence_and_is_single_use(self):
        reader = await self._approved_reader()
        session = self.service.open_session(
            "profile-1",
            "ha-user-1",
            reader_id=reader["reader_id"],
            purpose="runtime",
        )
        value = "RUBISE-CREDENTIAL:v1:AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
        digest = __import__("hashlib").sha256(value.encode()).hexdigest()
        challenge = self.service.presentation_challenge(
            "profile-1",
            "ha-user-1",
            session_id=session["reader_session_id"],
            presentation_id="presentation-1",
            credential_format="rubise_opaque_v1",
            evidence_digest=digest,
        )

        with self.assertRaisesRegex(
            mobile.MobileCredentialReaderError, "presentation_challenge_mismatch"
        ):
            await self.service.present(
                "profile-1",
                "ha-user-1",
                session_id=session["reader_session_id"],
                presentation_id="presentation-1",
                credential_format="rubise_opaque_v1",
                credential_value=f"{value}x",
                challenge_id=challenge["challenge_id"],
                signature="valid",
            )
        with self.assertRaisesRegex(
            mobile.MobileCredentialReaderError, "presentation_challenge_expired"
        ):
            await self.service.present(
                "profile-1",
                "ha-user-1",
                session_id=session["reader_session_id"],
                presentation_id="presentation-1",
                credential_format="rubise_opaque_v1",
                credential_value=value,
                challenge_id=challenge["challenge_id"],
                signature="valid",
            )

    async def test_valid_presentation_is_processed_once(self):
        reader = await self._approved_reader()
        session = self.service.open_session(
            "profile-1",
            "ha-user-1",
            reader_id=reader["reader_id"],
            purpose="runtime",
        )
        value = "RUBISE-CREDENTIAL:v1:AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
        digest = __import__("hashlib").sha256(value.encode()).hexdigest()
        challenge = self.service.presentation_challenge(
            "profile-1",
            "ha-user-1",
            session_id=session["reader_session_id"],
            presentation_id="presentation-2",
            credential_format="rubise_opaque_v1",
            evidence_digest=digest,
            requested_action="disarm",
            pending_action_id="pending-2",
        )
        arguments = dict(
            session_id=session["reader_session_id"],
            presentation_id="presentation-2",
            credential_format="rubise_opaque_v1",
            credential_value=value,
            challenge_id=challenge["challenge_id"],
            signature="valid",
            requested_action="disarm",
            pending_action_id="pending-2",
        )

        first = await self.service.present(
            "profile-1", "ha-user-1", **arguments
        )
        second = await self.service.present(
            "profile-1", "ha-user-1", **arguments
        )

        self.assertEqual("accepted", first["result"])
        self.assertEqual(first, second)
        self.assertEqual(1, len(self.protocol.manager.presentations))
        forwarded = self.protocol.manager.presentations[0]
        self.assertEqual(challenge["expires_at"], forwarded["expires_at"])
        self.assertIsNone(forwarded["authority_guard"]())

        self.protocol.devices.data["devices"]["device-1"]["status"] = "revoked"
        self.assertEqual(
            "mobile_panel_authority_changed", forwarded["authority_guard"]()
        )

    async def test_external_fingerprint_catalog_is_panel_scoped(self):
        self.protocol.storage.readers["fingerprint-a"] = {
            "reader_id": "fingerprint-a",
            "name": "Entrance reader",
            "enabled": True,
            "lifecycle_state": "active",
            "source_type": "esphome",
            "capabilities": {"credential_inputs": ["fingerprint"]},
            "mobile_panel_device_ids": [],
        }
        self.assertEqual([], self.service.catalog(
            "profile-1", "ha-user-1"
        )["linked_external_readers"])
        available = self.service.external_reader_catalog(
            "profile-1", "ha-user-1"
        )
        self.assertEqual("fingerprint-a", available[0]["reader_id"])
        self.assertFalse(available[0]["linked"])

        linked = await self.service.set_external_reader_link(
            "profile-1", "ha-user-1", reader_id="fingerprint-a", linked=True
        )
        self.assertTrue(linked["linked"])
        catalog = self.service.catalog("profile-1", "ha-user-1")
        self.assertEqual(
            ["fingerprint-a"],
            [row["reader_id"] for row in catalog["linked_external_readers"]],
        )

    async def test_external_session_is_projected_only_for_linked_reader(self):
        self.protocol.storage.readers["fingerprint-a"] = {
            "reader_id": "fingerprint-a",
            "name": "Entrance reader",
            "enabled": True,
            "lifecycle_state": "active",
            "source_type": "esphome",
            "capabilities": {"credential_inputs": ["fingerprint"]},
            "mobile_panel_device_ids": ["device-1"],
        }
        self.protocol.manager.credential_auth_session_public_payload = lambda: {
            "reader_id": "fingerprint-a",
            "expires_at": "2099-01-01T00:00:00+00:00",
            "allowed_actions": ["disarm"],
        }
        catalog = self.service.catalog("profile-1", "ha-user-1")
        self.assertEqual(
            "fingerprint-a", catalog["external_credential_session"]["reader_id"]
        )
        self.protocol.storage.readers["fingerprint-a"]["mobile_panel_device_ids"] = []
        self.assertIsNone(
            self.service.catalog("profile-1", "ha-user-1")["external_credential_session"]
        )

    async def test_stale_global_feedback_is_not_attributed_to_new_scan(self):
        reader = await self._approved_reader()
        session = self.service.open_session(
            "profile-1", "ha-user-1", reader_id=reader["reader_id"], purpose="runtime"
        )
        value = "RUBISE-CREDENTIAL:v1:AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
        digest = __import__("hashlib").sha256(value.encode()).hexdigest()
        challenge = self.service.presentation_challenge(
            "profile-1",
            "ha-user-1",
            session_id=session["reader_session_id"],
            presentation_id="presentation-stale",
            credential_format="rubise_opaque_v1",
            evidence_digest=digest,
            requested_action="disarm",
            pending_action_id="pending-new",
        )
        self.protocol.manager.feedback = {
            "feedback_id": "old-feedback",
            "result": "accepted",
            "reason": "credential_verified",
            "action": "disarm",
            "pending_action_id": "pending-old",
        }

        async def process_without_feedback(presentation):
            self.protocol.manager.presentations.append(presentation)

        self.protocol.manager.async_process_credential_presentation = process_without_feedback
        result = await self.service.present(
            "profile-1",
            "ha-user-1",
            session_id=session["reader_session_id"],
            presentation_id="presentation-stale",
            credential_format="rubise_opaque_v1",
            credential_value=value,
            challenge_id=challenge["challenge_id"],
            signature="valid",
            requested_action="disarm",
            pending_action_id="pending-new",
        )
        self.assertEqual("processed", result["result"])
        self.assertEqual("processed", result["reason_code"])
        self.assertIsNone(result["request_id"])

    async def test_security_epoch_change_invalidates_open_session(self):
        reader = await self._approved_reader()
        session = self.service.open_session(
            "profile-1",
            "ha-user-1",
            reader_id=reader["reader_id"],
            purpose="runtime",
        )
        self.protocol.devices.data["devices"]["device-1"]["security_epoch"] = 5

        with self.assertRaisesRegex(
            mobile.MobileCredentialReaderError, "reader_session_invalidated"
        ):
            self.service.presentation_challenge(
                "profile-1",
                "ha-user-1",
                session_id=session["reader_session_id"],
                presentation_id="presentation-3",
                credential_format="rubise_opaque_v1",
                evidence_digest="0" * 64,
            )

    def test_private_and_home_assistant_formats_are_strict(self):
        private = "RUBISE-CREDENTIAL:v1:AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
        self.assertEqual(
            ("external_uid", "external_uid", private),
            self.service._decode_credential("rubise_opaque_v1", private),
        )
        uuid = "123e4567-e89b-12d3-a456-426614174000"
        self.assertEqual(
            ("home_assistant_tag", "ha_tag_id", uuid),
            self.service._decode_credential(
                "ha_tag_v1", f"https://www.home-assistant.io/tag/{uuid}"
            ),
        )
        self.assertEqual(
            ("external_uid", "external_uid", "4006381333931"),
            self.service._decode_credential("scanned_code_v1", "  4006381333931 "),
        )
        self.assertEqual(
            ("external_uid", "external_uid", private),
            self.service._decode_credential("scanned_code_v1", private),
        )
        for value in ("", "   ", "bad\x07code", "x" * 513):
            with self.subTest(scanned=value), self.assertRaises(mobile.MobileCredentialReaderError):
                self.service._decode_credential("scanned_code_v1", value)
        rejected = (
            "rubise1.credential.secret",
            "RUBISE-CREDENTIAL:v1:short",
            f"http://www.home-assistant.io/tag/{uuid}",
            f"https://home-assistant.io/tag/{uuid}",
            f"https://www.home-assistant.io/tag/{uuid}?action=disarm",
            f"https://www.home-assistant.io/tag/{uuid}/extra",
        )
        for value in rejected:
            with self.subTest(value=value), self.assertRaises(
                mobile.MobileCredentialReaderError
            ):
                self.service._decode_credential(
                    "rubise_opaque_v1"
                    if value.startswith(("rubise1", "RUBISE"))
                    else "ha_tag_v1",
                    value,
                )

    async def test_issued_secret_is_one_time_and_never_persisted_plaintext(self):
        storage = storage_module.AlarmStorage(None)
        storage.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        storage.data["users"] = [
            {
                "id": "user-1",
                "name": "Alex",
                "role": "admin",
                "enabled": True,
                "permissions": ["arm", "disarm"],
                "rfid_tags": [],
                "fingerprints": [],
            }
        ]
        protocol = _Protocol()
        protocol.storage = storage
        storage.log_credential_audit = AsyncMock()
        service = mobile.MobileCredentialReaderService(protocol)

        issued = await service.issue_opaque_credential(
            user_id="user-1",
            label="Hall card",
            allowed_actions=["disarm"],
            state_aware_arm_action="arm_away",
            actor="ha-admin",
            request_id="issue-request-1",
        )

        retried = await service.issue_opaque_credential(
            user_id="user-1",
            label="Hall card",
            allowed_actions=["disarm"],
            state_aware_arm_action="arm_away",
            actor="ha-admin",
            request_id="issue-request-1",
        )
        self.assertEqual(issued["issuance_id"], retried["issuance_id"])
        self.assertEqual(issued["credential_value"], retried["credential_value"])
        self.assertEqual(
            1,
            len(storage.get_credential_identity_registry()["mobile_issuances"]),
        )

        self.assertRegex(
            issued["credential_value"],
            r"^RUBISE-CREDENTIAL:v1:[A-Za-z0-9_-]{43}$",
        )
        self.assertTrue(issued["display_once"])
        self.assertEqual("prepared", issued["status"])
        persisted = __import__("json").dumps(storage.data, sort_keys=True)
        self.assertNotIn(issued["credential_value"], persisted)
        identity = storage.get_credential_identity_by_id(issued["credential_id"])
        self.assertEqual(["disarm"], identity["allowed_actions"])
        self.assertFalse(identity["enabled"])

        confirmed = await service.confirm_opaque_credential(
            issuance_id=issued["issuance_id"],
            credential_value=issued["credential_value"],
            actor="ha-admin",
        )
        self.assertEqual("active", confirmed["status"])
        self.assertTrue(
            storage.get_credential_identity_by_id(issued["credential_id"])["enabled"]
        )
        self.assertEqual([True], [
            alias["verified"]
            for alias in storage.get_credential_identity_by_id(issued["credential_id"])["aliases"]
        ])
        repeated = await service.confirm_opaque_credential(
            issuance_id=issued["issuance_id"],
            credential_value=issued["credential_value"],
            actor="ha-admin",
        )
        self.assertEqual(confirmed, repeated)
        wrong = "RUBISE-CREDENTIAL:v1:BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB"
        with self.assertRaisesRegex(
            mobile.MobileCredentialReaderError,
            "credential_issuance_verification_failed",
        ):
            await service.confirm_opaque_credential(
                issuance_id=issued["issuance_id"],
                credential_value=wrong,
                actor="ha-admin",
            )

    async def test_concurrent_same_request_issuance_returns_one_usable_secret(self):
        storage = storage_module.AlarmStorage(None)
        storage.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        storage.data["users"] = [{
            "id": "user-1", "name": "Alex", "role": "admin", "enabled": True,
            "permissions": ["arm", "disarm"], "rfid_tags": [], "fingerprints": [],
        }]
        protocol = _Protocol()
        protocol.storage = storage
        storage.log_credential_audit = AsyncMock()
        service = mobile.MobileCredentialReaderService(protocol)
        first, second = await __import__("asyncio").gather(*[
            service.issue_opaque_credential(
                user_id="user-1", label="Hall card", actor="ha-admin",
                request_id="same-request",
            ) for _ in range(2)
        ])
        self.assertEqual(first["issuance_id"], second["issuance_id"])
        self.assertEqual(first["credential_value"], second["credential_value"])
        self.assertIsNotNone(storage.get_credential_identity_by_id(first["credential_id"]))

    async def test_cancel_rolls_back_identity_and_material_when_save_fails(self):
        storage = storage_module.AlarmStorage(None)
        storage.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        storage.data["users"] = [{
            "id": "user-1", "name": "Alex", "role": "admin", "enabled": True,
            "permissions": ["arm", "disarm"], "rfid_tags": [], "fingerprints": [],
        }]
        protocol = _Protocol()
        protocol.storage = storage
        storage.log_credential_audit = AsyncMock()
        service = mobile.MobileCredentialReaderService(protocol)
        issued = await service.issue_opaque_credential(
            user_id="user-1", label="Hall card", actor="ha-admin"
        )
        storage.log_credential_audit = AsyncMock(side_effect=OSError("disk unavailable"))
        with self.assertRaises(OSError):
            await service.cancel_opaque_credential(
                issuance_id=issued["issuance_id"], actor="ha-admin"
            )
        identity = storage.get_credential_identity_by_id(issued["credential_id"])
        self.assertIsNotNone(identity)
        issuance = storage.get_credential_identity_registry()["mobile_issuances"][0]
        self.assertEqual("prepared", issuance["status"])
        self.assertEqual(
            issued["credential_value"], service._issuance_material[issued["issuance_id"]]
        )

    async def test_issuance_wrong_readback_never_activates_credential(self):
        storage = storage_module.AlarmStorage(None)
        storage.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        storage.data["users"] = [{
            "id": "user-1", "name": "Alex", "role": "admin", "enabled": True,
            "permissions": ["arm", "disarm"], "rfid_tags": [], "fingerprints": [],
        }]
        protocol = _Protocol()
        protocol.storage = storage
        storage.log_credential_audit = AsyncMock()
        service = mobile.MobileCredentialReaderService(protocol)
        issued = await service.issue_opaque_credential(
            user_id="user-1", label="Hall card", actor="ha-admin"
        )
        wrong = "RUBISE-CREDENTIAL:v1:BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB"
        with self.assertRaisesRegex(
            mobile.MobileCredentialReaderError,
            "credential_issuance_verification_failed",
        ):
            await service.confirm_opaque_credential(
                issuance_id=issued["issuance_id"],
                credential_value=wrong,
                actor="ha-admin",
            )
        identity = storage.get_credential_identity_by_id(issued["credential_id"])
        self.assertFalse(identity["enabled"])

    async def test_cancelled_issuance_removes_inactive_identity(self):
        storage = storage_module.AlarmStorage(None)
        storage.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        storage.data["users"] = [{
            "id": "user-1", "name": "Alex", "role": "admin", "enabled": True,
            "permissions": ["arm", "disarm"], "rfid_tags": [], "fingerprints": [],
        }]
        protocol = _Protocol()
        protocol.storage = storage
        storage.log_credential_audit = AsyncMock()
        service = mobile.MobileCredentialReaderService(protocol)
        issued = await service.issue_opaque_credential(
            user_id="user-1", label="Cancelled card", actor="ha-admin"
        )
        cancelled = await service.cancel_opaque_credential(
            issuance_id=issued["issuance_id"], actor="ha-admin"
        )
        self.assertEqual("cancelled", cancelled["status"])
        self.assertIsNone(storage.get_credential_identity_by_id(issued["credential_id"]))

    async def test_restart_abandons_unrecoverable_issuance_and_identity(self):
        storage = storage_module.AlarmStorage(None)
        storage.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        storage.data["users"] = [{
            "id": "user-1", "name": "Alex", "role": "admin", "enabled": True,
            "permissions": ["arm", "disarm"], "rfid_tags": [], "fingerprints": [],
        }]
        protocol = _Protocol()
        protocol.storage = storage
        storage.log_credential_audit = AsyncMock()
        service = mobile.MobileCredentialReaderService(protocol)
        issued = await service.issue_opaque_credential(
            user_id="user-1", label="Interrupted card", actor="ha-admin",
            request_id="restart-request",
        )

        storage.save = AsyncMock(return_value=True)
        restarted = mobile.MobileCredentialReaderService(protocol)
        with self.assertRaisesRegex(
            mobile.MobileCredentialReaderError,
            "credential_issuance_material_unavailable",
        ):
            await restarted.issue_opaque_credential(
                user_id="user-1", label="Interrupted card", actor="ha-admin",
                request_id="restart-request",
            )
        self.assertIsNone(
            storage.get_credential_identity_by_id(issued["credential_id"])
        )
        issuance = storage.get_credential_identity_registry()["mobile_issuances"][0]
        self.assertEqual("abandoned", issuance["status"])


if __name__ == "__main__":
    unittest.main()
