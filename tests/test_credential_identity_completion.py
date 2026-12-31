from __future__ import annotations

import asyncio
import copy
import importlib.util
import json
import sys
import unittest
from unittest.mock import AsyncMock, patch
from pathlib import Path

from tests.test_setup_wizard_storage import storage_module


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
API_MODULE = ROOT / "api.py"
CREDENTIAL_MANAGER = ROOT / "credential_manager.py"
STORAGE_MODULE = ROOT / "storage.py"
USERS_COMPONENT = ROOT / "www" / "home_alarm" / "components" / "users.js"
MQTT_COMPONENT = ROOT / "www" / "home_alarm" / "components" / "mqtt_manager.js"


def _load_credential_manager_module():
    package_name = storage_module.__package__
    module_name = f"{package_name}.credential_manager"
    existing = sys.modules.get(module_name)
    if existing:
        return existing
    spec = importlib.util.spec_from_file_location(module_name, CREDENTIAL_MANAGER)
    module = importlib.util.module_from_spec(spec)
    sys.modules[module_name] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


credential_manager_module = _load_credential_manager_module()


class _WritableAlarmStorage(storage_module.AlarmStorage):
    """Schema-2 fixture for tests that intentionally bypass HA startup."""

    def __init__(self, hass):
        super().__init__(hass)
        generation = "credential-test-history"
        self._history_generation = generation
        self._split_layout.activate_generation(generation)


def _read(path: Path) -> str:
    return path.read_text(encoding="utf-8")


class CredentialIdentityCompletionTests(unittest.TestCase):
    def setUp(self):
        self._original_alarm_storage = storage_module.AlarmStorage
        storage_module.AlarmStorage = _WritableAlarmStorage
        self.addCleanup(
            setattr,
            storage_module,
            "AlarmStorage",
            self._original_alarm_storage,
        )

    def test_pending_actions_fail_closed_on_invalid_expiry_and_duplicate_ids(self):
        store = storage_module.AlarmStorage(None)
        store.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        registry = store.get_credential_identity_registry()
        registry["readers"] = [{"reader_id": "reader_1", "enabled": True}]
        now = credential_manager_module.utcnow().replace(microsecond=0)

        registry["pending_actions"] = [{
            "pending_action_id": "missing_expiry",
            "reader_id": "reader_1",
            "action": "arm_home",
        }]
        self.assertEqual(store._active_credential_pending_actions(), [])

        pending = store.start_credential_pending_action(
            reader_id="reader_1",
            action="arm_home",
            pending_action_id="one_shot",
        )
        self.assertEqual(pending["pending_action_id"], "one_shot")
        generated = store.start_credential_pending_action(
            reader_id="reader_1",
            action="arm_home",
            pending_action_id="   ",
        )
        self.assertTrue(generated["pending_action_id"].startswith("pending_"))
        with self.assertRaisesRegex(ValueError, "already exists"):
            store.start_credential_pending_action(
                reader_id="reader_1",
                action="disarm",
                pending_action_id="one_shot",
            )
        with self.assertRaisesRegex(ValueError, "allowed window"):
            store.start_credential_pending_action(
                reader_id="reader_1",
                action="arm_home",
                pending_action_id="too_long",
                expires_at=(now + credential_manager_module.timedelta(minutes=10)).isoformat(),
            )

    def test_tag_enrollment_rejects_reader_source_and_capability_mismatches(self):
        class _Bus:
            def async_fire(self, *_args, **_kwargs):
                return None

        class _Hass:
            bus = _Bus()

        store = storage_module.AlarmStorage(None)
        store.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        store.data["users"] = [{
            "id": "user_1", "name": "Test", "role": "admin", "enabled": True,
            "permissions": ["arm", "disarm"], "rfid_tags": [], "fingerprints": [],
        }]
        reader = store.upsert_credential_reader({
            "reader_id": "fingerprint_only",
            "enabled": True,
            "lifecycle_state": "active",
            "enrollment_enabled": True,
            "source_type": "esphome",
            "source_binding": {"device_id": "panel_1", "normalization": "upper_hex"},
            "capabilities": {
                "accepted_formats": ["fingerprint_template"],
                "credential_inputs": ["fingerprint"],
            },
        })
        manager = credential_manager_module.CredentialManager(_Hass(), store)

        async def scenario():
            with self.assertRaisesRegex(ValueError, "format does not match"):
                await manager.async_start_tag_enrollment(
                    user_id="user_1",
                    initiated_by="Admin",
                    expected_reader_id=reader["reader_id"],
                    expected_source_type="esphome",
                    expected_alias_kind="hardware_uid",
                    expected_alias_format="rfid_uid",
                    expected_normalization="upper_hex",
                )
            reader["capabilities"]["accepted_formats"] = ["rfid_uid"]
            with self.assertRaisesRegex(ValueError, "source does not match"):
                await manager.async_start_tag_enrollment(
                    user_id="user_1",
                    initiated_by="Admin",
                    expected_reader_id=reader["reader_id"],
                    expected_source_type="mqtt",
                    expected_alias_kind="hardware_uid",
                    expected_alias_format="rfid_uid",
                    expected_normalization="upper_hex",
                )

        asyncio.run(scenario())

    def test_stale_enrollment_token_cannot_cancel_a_newer_session(self):
        store = storage_module.AlarmStorage(None)
        store.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        runtime = store.get_credential_runtime()
        runtime.update({
            "active": True,
            "enrollment_id": "current-enrollment",
            "enrollment_token": "current-enrollment",
            "type": "tag_identity",
        })
        manager = credential_manager_module.CredentialManager(object(), store)

        with self.assertRaisesRegex(ValueError, "credential_enrollment_changed"):
            asyncio.run(manager.async_cancel_enrollment(
                cancelled_by="Admin",
                expected_enrollment_token="stale-enrollment",
            ))

        self.assertTrue(store.get_credential_runtime()["active"])

    def test_pending_action_processing_is_serialized_and_consumption_is_persisted(self):
        text = _read(CREDENTIAL_MANAGER)
        process = text[
            text.index("async def async_process_credential_presentation") :
            text.index("async def async_start_credential_auth_session")
        ]
        self.assertIn("async with self._credential_action_lock", process)
        self.assertIn("credential_pending_action_consumed_retry", process)
        self.assertIn('changed_domains={"credentials"}', process)
        self.assertLess(
            process.index("consume_credential_pending_action"),
            process.index("credential_pending_action_consumed_retry"),
        )

    def test_invalid_enrollment_expiry_fails_closed(self):
        text = _read(CREDENTIAL_MANAGER)
        scan = text[
            text.index("async def async_handle_enrollment_scan") :
            text.index("def validate_tag_enrollment_confirmation")
        ]
        timeout = text[
            text.index("def _refresh_enrollment_timeout_task") :
            text.index("async def _watch_enrollment_timeout")
        ]
        self.assertIn("if not expires_at or expires_at <= utcnow()", scan)
        self.assertIn("if expires_at\n            else 0.0", timeout)

    def test_expired_enrollment_cleanup_retries_transient_failure(self):
        runtime = {
            "active": True,
            "enrollment_id": "enrollment-1",
            "state": "waiting_first_scan",
        }

        class _Storage:
            def get_credential_runtime(self):
                return dict(runtime)

        manager = object.__new__(credential_manager_module.CredentialManager)
        manager.storage = _Storage()
        manager._tearing_down = False
        attempts = 0

        async def cancel(**_kwargs):
            nonlocal attempts
            attempts += 1
            if attempts == 1:
                raise OSError("temporary storage failure")
            runtime["active"] = False
            return True

        manager.async_cancel_enrollment = cancel
        with patch.object(
            credential_manager_module.asyncio,
            "sleep",
            new=AsyncMock(return_value=None),
        ):
            asyncio.run(manager._watch_enrollment_timeout(0, "enrollment-1"))

        self.assertEqual(2, attempts)
        self.assertFalse(runtime["active"])

    def test_consumed_hardware_action_replay_is_bounded_and_rejected(self):
        store = storage_module.AlarmStorage(None)
        store.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        first = store.record_consumed_credential_action(
            "panel_request_1", scope="panel_1"
        )
        self.assertTrue(first["expires_at"])
        self.assertTrue(
            store.credential_action_was_consumed(
                "panel_request_1", scope="panel_1"
            )
        )
        self.assertFalse(
            store.credential_action_was_consumed(
                "panel_request_1", scope="panel_2"
            )
        )
        with self.assertRaisesRegex(ValueError, "already consumed"):
            store.record_consumed_credential_action(
                "panel_request_1", scope="panel_1"
            )

        manager_text = _read(CREDENTIAL_MANAGER)
        handler = manager_text[
            manager_text.index("async def _handle_authenticated_credential_locked") :
            manager_text.index("async def _audit_unknown_rfid")
        ]
        self.assertIn("pending_action_replayed", handler)
        self.assertIn("record_consumed_credential_action", handler)

    def test_tag_enrollment_api_endpoints_are_registered(self):
        text = _read(API_MODULE)

        for endpoint in (
            "/api/home_alarm/credentials/enrollment/status",
            "/api/home_alarm/credentials/tag_enrollment/start",
            "/api/home_alarm/credentials/tag_enrollment/confirm",
            "/api/home_alarm/credentials/tag_enrollment/cancel",
            "/api/home_alarm/credentials/alias/revoke",
            "/api/home_alarm/credentials/alias/delete",
        ):
            self.assertIn(endpoint, text)

        registration_block = text[text.index("def async_register_api") :]
        for view in (
            "AlarmCredentialEnrollmentStatusView",
            "AlarmCredentialTagEnrollmentConfirmView",
            "AlarmCredentialAliasRevokeView",
            "AlarmCredentialAliasDeleteView",
        ):
            self.assertIn(f"register({view})", registration_block)
        for view in (
            "AlarmCredentialTagEnrollmentStartView",
            "AlarmCredentialTagEnrollmentCancelView",
        ):
            self.assertIn(f"register({view}, protect=False)", registration_block)

    def test_two_scan_enrollment_runs_before_normal_action_handling(self):
        text = _read(CREDENTIAL_MANAGER)
        enrollment_block = text[text.index("async def async_handle_enrollment_scan") : text.index("async def async_confirm_tag_enrollment")]
        process_block = text[text.index("async def async_process_credential_presentation") : text.index("def _reader_primary_format")]
        keypad_block = text[text.index('if intent == "rfid_tag"') : text.index('if intent in {"fingerprint_matched"')]

        self.assertIn("first_scan_hash", enrollment_block)
        self.assertIn("verification_ready", enrollment_block)
        self.assertIn("scan_count", enrollment_block)
        self.assertLess(process_block.index("find_credential_identity_by_alias"), process_block.index("async_handle_enrollment_scan"))
        self.assertLess(process_block.index("async_handle_enrollment_scan"), process_block.index("if not user or not identity or not alias"))
        self.assertLess(process_block.index("guided_test.observe_credential"), process_block.index("async_handle_enrollment_scan"))
        self.assertIn("allow_legacy_fallback", keypad_block)
        self.assertIn("async_process_credential_presentation", keypad_block)
        self.assertIn("async_ensure_esphome_reader", keypad_block)

    def test_scan_from_a_device_without_a_reader_record_is_denied(self):
        from types import SimpleNamespace
        manager = SimpleNamespace(
            _tearing_down=False,
            async_ensure_esphome_reader=AsyncMock(return_value=None),
            _handle_rfid_enrollment=AsyncMock(return_value=False),
            async_process_credential_presentation=AsyncMock(return_value=True),
            async_invalidate_credential_auth_session=AsyncMock(),
            _audit_unknown_rfid=AsyncMock(),
            _masked_uid=lambda uid: "****",
        )
        event = SimpleNamespace(context=SimpleNamespace(user_id=None), data={
            "managed_id": "panel-1",
            "payload": {"intent": "rfid_tag", "tag_uid": "04A1B2C3", "reader_type": "rc522"},
        })
        asyncio.run(credential_manager_module.CredentialManager._handle_keypad_intent(manager, event))
        manager.async_process_credential_presentation.assert_not_awaited()
        manager.async_invalidate_credential_auth_session.assert_awaited_once_with("reader_not_registered")

    def test_pending_actions_remain_reader_scoped_with_scan_first_fallback(self):
        storage_text = _read(STORAGE_MODULE)
        manager_text = _read(CREDENTIAL_MANAGER)
        process_block = manager_text[manager_text.index("async def async_process_credential_presentation") : manager_text.index("def _reader_primary_format")]

        self.assertIn("def start_credential_pending_action", storage_text)
        self.assertIn("def find_credential_pending_action", storage_text)
        self.assertIn("def consume_credential_pending_action", storage_text)
        self.assertIn("reader_id=reader_id", process_block)
        self.assertIn("async_start_credential_auth_session", process_block)
        self.assertIn("if accepted and pending_action and pending_action_id", process_block)

    def test_users_ui_exposes_tag_enrollment_and_alias_management(self):
        text = _read(USERS_COMPONENT)

        for token in (
            "_openTagEnrollmentDialog",
            "_saveTagEnrollmentStart",
            "_confirmTagEnrollment",
            "_openTagAliasActionDialog",
            "_saveTagAliasAction",
            "credentials/tag_enrollment/start",
            "credentials/tag_enrollment/confirm",
            "credentials/alias/revoke",
            "credentials/alias/delete",
        ):
            self.assertIn(token, text)

    def test_credential_dialog_handoff_keeps_enrollment_progress_open(self):
        text = _read(USERS_COMPONENT)

        self.assertIn("_closeCredentialDialogFor(mode)", text)
        self.assertIn('@closed=${this._handleCredentialWizardClosed}', text)
        self.assertIn(
            'this._showEnrollmentProgress(dialog.user, "tag_identity", response?.credential_enrollment)',
            text,
        )
        self.assertIn(
            "this._showEnrollmentProgress(dialog.user, dialog.type, response?.credential_enrollment)",
            text,
        )
        self.assertIn('dialog.mode === "enrollment_wizard" && dialog.step === 4', text)
        self.assertIn("_restoreEnrollmentWizard()", text)
        self.assertIn("confirmationExpiresIn", text)

    def test_unified_reader_ui_uses_lightweight_status_polling(self):
        text = _read(USERS_COMPONENT)
        timer = text[
            text.index("_startCredentialProgressTimer()") :
            text.index("_showEnrollmentProgress(")
        ]
        self.assertIn("credentials/enrollment/status?enrollment_id=", timer)
        self.assertNotIn("_requestReload()", timer)
        self.assertIn(
            'credential_type: this._credentialReaderType(form.source_type, form.alias_format)',
            text,
        )
        self.assertNotIn('_openCredentialEnrollDialog(user, "rfid")', text)
        self.assertIn("_credentialReaderOptionLabel(reader)", text)

    def test_fingerprint_progress_is_enrollment_scoped_and_monotonic(self):
        text = _read(USERS_COMPONENT)
        start = text.index("  _applyEnrollmentSnapshot(runtime) {")
        merger = text[start : start + 1800]
        self.assertIn("incomingId !== dialog.enrollmentId", merger)
        self.assertIn("if (terminal.has(current.state)) return", merger)
        self.assertIn("rank[runtime.state]", merger)
        self.assertIn("statusUnavailable: true", text)
        self.assertIn("fingerprintFinalizing", text)
        self.assertIn(
            "this._credentialEnrollmentSnapshot || dialog.runtime || {}", text
        )

    def test_tag_confirmation_is_correlated_and_never_posts_the_mask(self):
        api_text = _read(API_MODULE)
        ui_text = _read(USERS_COMPONENT)
        confirm_view = api_text[
            api_text.index("class AlarmCredentialTagEnrollmentConfirmView") :
            api_text.index("class AlarmCredentialTagEnrollmentCancelView")
        ]
        confirm_ui = ui_text[
            ui_text.index("async _confirmTagEnrollment") :
            ui_text.index("_openTagConfirmDialog")
        ]

        self.assertIn('body.get("enrollment_id")', confirm_view)
        self.assertIn("validate_tag_enrollment_confirmation", confirm_view)
        self.assertLess(
            confirm_view.index("validate_tag_enrollment_confirmation"),
            confirm_view.index("_validate_admin_pin_from_body"),
        )
        self.assertIn("async_record_tag_confirmation_failure", confirm_view)
        self.assertIn("enrollment_id:", confirm_ui)
        self.assertNotIn("masked_value:", confirm_ui)
        self.assertNotIn("raw_value:", confirm_ui)

    def test_verified_tag_is_committed_automatically_after_second_scan(self):
        text = _read(CREDENTIAL_MANAGER)
        scan_block = text[
            text.index("async def async_handle_enrollment_scan") :
            text.index("def validate_tag_enrollment_confirmation")
        ]

        self.assertIn("TAG_ENROLLMENT_SCAN_SECONDS = 120", text)
        self.assertIn("TAG_ENROLLMENT_CONFIRMATION_SECONDS = 300", text)
        self.assertIn('"state": "verified_waiting_confirmation"', scan_block)
        self.assertIn('runtime["confirmation_expires_at"]', scan_block)
        self.assertIn('runtime["expires_at"] = runtime["confirmation_expires_at"]', scan_block)
        self.assertIn("_async_commit_tag_enrollment", scan_block)
        self.assertIn('confirmed_by="matching_scan"', scan_block)

    def test_second_matching_esphome_scan_auto_saves_rfid_and_retains_safe_result(self):
        class _Bus:
            def async_fire(self, *_args, **_kwargs):
                return None

        class _Hass:
            bus = _Bus()

        class _StrictStore:
            async def async_save(self, data):
                json.dumps(data)

        async def scenario():
            store = storage_module.AlarmStorage(_Hass())
            store._store = _StrictStore()
            store.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
            store.data["users"] = [{
                "id": "user_1",
                "name": "Test user",
                "role": "admin",
                "enabled": True,
                "permissions": ["arm", "disarm", "configure"],
                "rfid_tags": [],
                "fingerprints": [],
            }]
            reader = {
                "reader_id": "esphome_panel_1",
                "name": "Alarm Panel 1",
                "enabled": True,
                "enrollment_enabled": True,
                "source_type": "esphome",
                "source_binding": {"normalization": "upper_hex"},
                "capabilities": {"accepted_formats": ["rfid_uid"], "normalization": "upper_hex"},
            }
            store.get_credential_identity_registry()["readers"].append(reader)
            manager = credential_manager_module.CredentialManager(_Hass(), store)
            started = await manager.async_start_tag_enrollment(
                user_id="user_1",
                initiated_by="Admin",
                expected_reader_id=reader["reader_id"],
                expected_source_type="esphome",
                expected_alias_kind="hardware_uid",
                expected_alias_format="rfid_uid",
                expected_normalization="upper_hex",
            )
            self.assertEqual(started["credential_type"], "rfid")
            presentation = {
                "reader": reader,
                "reader_id": reader["reader_id"],
                "source_type": "esphome",
                "alias_kind": "hardware_uid",
                "alias_format": "rfid_uid",
                "normalization": "upper_hex",
                "value": "F2-08-FB-03",
            }
            await manager.async_handle_enrollment_scan(presentation)
            self.assertEqual(store.get_credential_runtime()["scan_count"], 1)
            manager._enrollment_scan_debounce.clear()
            await manager.async_handle_enrollment_scan(presentation)

            runtime = store.get_credential_runtime()
            self.assertFalse(runtime["active"])
            self.assertEqual(runtime["state"], "completed")
            self.assertEqual(runtime["scan_count"], 2)
            self.assertEqual(runtime["credential_type"], "rfid")
            self.assertTrue(runtime["credential_id"])
            self.assertTrue(runtime["alias_id"])
            self.assertTrue(runtime["completed_at"])
            identity = store.get_credential_identity_by_id(runtime["credential_id"])
            self.assertEqual(identity["credential_type"], "rfid")
            public = store.credential_enrollment_public_payload(runtime)
            self.assertEqual(public["state"], "completed")
            self.assertEqual(public["credential_type"], "rfid")
            self.assertNotIn("first_scan_hash", public)
            self.assertNotIn("F2-08-FB-03", repr(public))

        asyncio.run(scenario())

    def test_confirmation_preflights_duplicates_and_rolls_back_storage(self):
        text = _read(CREDENTIAL_MANAGER)
        confirm_block = text[
            text.index("async def async_confirm_tag_enrollment") :
            text.index("async def _record_tag_enrollment_error")
        ]

        self.assertLess(
            confirm_block.index("find_credential_alias_by_hash"),
            confirm_block.index("add_credential_identity"),
        )
        self.assertIn("credential_already_assigned_same_user", confirm_block)
        self.assertIn("credential_already_assigned_other_user", confirm_block)
        self.assertIn("_snapshot_storage_roots", confirm_block)
        self.assertIn("_restore_storage_roots", confirm_block)

    def test_mqtt_tag_alias_kind_is_canonical_and_old_sessions_are_repaired(self):
        manager_text = _read(CREDENTIAL_MANAGER)
        users_text = _read(USERS_COMPONENT)

        self.assertIn('"mqtt_tag": "mqtt_uid"', manager_text)
        self.assertIn("_canonical_tag_alias_kind(runtime.get(\"expected_alias_kind\"))", manager_text)
        self.assertNotIn('? "mqtt_tag" : "hardware_uid"', users_text)
        self.assertIn('if (format === "mqtt_uid") return "mqtt_uid"', users_text)
        self.assertIn('except (KeyError, ValueError) as exc:', manager_text)

    def test_legacy_mqtt_tag_session_confirms_and_persists(self):
        class _Bus:
            def async_fire(self, *_args, **_kwargs):
                return None

        class _Hass:
            bus = _Bus()

        class _StrictStore:
            async def async_save(self, data):
                json.dumps(data)

        store = storage_module.AlarmStorage(_Hass())
        store._store = _StrictStore()
        store.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        store.data["users"] = [{
            "id": "user_1",
            "name": "Test user",
            "role": "admin",
            "enabled": True,
            "permissions": ["arm", "disarm", "configure"],
            "rfid_tags": [],
            "fingerprints": [],
        }]
        registry = store.get_credential_identity_registry()
        registry["readers"].append({
            "reader_id": "mqtt_reader_1",
            "name": "MQTT reader",
            "enabled": True,
            "enrollment_enabled": True,
            "source_type": "mqtt",
            "source_binding": {"topic": "home_alarm/tag", "normalization": "raw"},
            "capabilities": {"accepted_formats": ["mqtt_uid"], "normalization": "raw"},
        })
        runtime = store.get_credential_runtime()
        runtime.update({
            "active": True,
            "enrollment_id": "enrollment_1",
            "enrollment_token": "enrollment_1",
            "state": "verified_waiting_confirmation",
            "type": "tag_identity",
            "user_id": "user_1",
            "expected_reader_id": "mqtt_reader_1",
            "expected_source_type": "mqtt",
            "expected_alias_kind": "mqtt_tag",
            "expected_alias_format": "mqtt_uid",
            "expected_normalization": "raw",
            "first_scan_hash": "a" * 64,
            "first_scan_masked_value": "TES****001",
            "verification_ready": True,
            "scan_count": 2,
            "confirmation_expires_at": "2026-06-03T12:05:00+00:00",
            "expires_at": "2026-06-03T12:05:00+00:00",
        })
        store.update_credential_identity_enrollment(runtime)
        manager = credential_manager_module.CredentialManager(_Hass(), store)

        result = asyncio.run(manager.async_confirm_tag_enrollment(
            enrollment_id="enrollment_1",
            confirmed_by="Admin",
        ))

        self.assertEqual(result["alias"]["kind"], "mqtt_uid")
        self.assertFalse(store.get_credential_runtime()["active"])

    def test_scan_first_session_is_visible_and_consumed_once(self):
        class _Bus:
            def __init__(self):
                self.events = []

            def async_fire(self, event, payload):
                self.events.append((event, payload))

        class _Hass:
            def __init__(self):
                self.bus = _Bus()

        class _StrictStore:
            async def async_save(self, data):
                json.dumps(data)

        hass = _Hass()
        store = storage_module.AlarmStorage(hass)
        store._store = _StrictStore()
        store.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        user = {
            "id": "user_1", "name": "Test user", "role": "admin", "enabled": True,
            "permissions": ["arm", "disarm", "configure"], "rfid_tags": [], "fingerprints": [],
        }
        store.data["users"] = [user]
        identity = store.add_credential_identity("user_1", allowed_actions=["arm_home", "disarm"])
        alias = store.add_credential_alias_hash(
            identity["credential_id"], kind="mqtt_uid", value_format="mqtt_uid",
            value_hash="b" * 64, masked_value="TES****001", source="mqtt", reader_id="reader_1",
        )
        reader = {"reader_id": "reader_1", "name": "Front reader"}
        store.upsert_credential_reader({
            **reader,
            "enabled": True,
            "trust_level": "trusted",
            "allowed_user_roles": ["admin", "user"],
        })
        manager = credential_manager_module.CredentialManager(hass, store)

        asyncio.run(manager.async_start_credential_auth_session(
            reader=reader, user=user, identity=identity, alias=alias,
            source_type="mqtt", source_device_id="home_alarm/tag",
        ))

        public = manager.credential_auth_session_public_payload()
        self.assertEqual(public["user_name"], "Test user")
        self.assertIn("disarm", public["allowed_actions"])
        self.assertIsNotNone(manager.consume_credential_auth_session("disarm"))
        self.assertIsNone(manager.consume_credential_auth_session("disarm"))
        self.assertTrue(any(event == "home_alarm_card_update" for event, _ in hass.bus.events))

    def test_dedicated_reader_session_authorizes_enabled_esphome_alarm_panel(self):
        class _Bus:
            def async_fire(self, _event, _payload):
                return None

        class _Hass:
            def __init__(self):
                self.bus = _Bus()

        class _StrictStore:
            async def async_save(self, data):
                json.dumps(data)

        hass = _Hass()
        store = storage_module.AlarmStorage(hass)
        store._store = _StrictStore()
        store._canonical_live_storage_loaded = False
        store.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        store.get_esphome_manager()["devices"] = {
            "reader_device": {
                "managed_id": "reader_device",
                "role": "credential_reader",
                "enabled": True,
            },
            "alarm_panel_device": {
                "managed_id": "alarm_panel_device",
                "role": "alarm_panel",
                "enabled": True,
            },
            "disabled_panel": {
                "managed_id": "disabled_panel",
                "role": "alarm_panel",
                "enabled": False,
            },
        }
        user = {
            "id": "user_1", "name": "Test user", "role": "admin", "enabled": True,
            "permissions": ["arm", "disarm", "configure"], "rfid_tags": [], "fingerprints": [],
        }
        store.data["users"] = [user]
        identity = store.add_credential_identity("user_1", allowed_actions=["disarm"])
        reader = store.upsert_credential_reader({
            "reader_id": "reader_1",
            "name": "Fingerprint reader",
            "enabled": True,
            "lifecycle_state": "active",
            "source_type": "esphome",
            "source_binding": {"device_id": "reader_device"},
            "trust_level": "trusted",
            "authorization_policy": {
                "trust_level": "trusted_authentication",
                "grant_scope": "linked_control_surface",
            },
            "allowed_user_roles": ["admin", "user"],
        })
        binding = store._normalize_credential_binding({
            "reader_id": "reader_1",
            "managed_device_id": "reader_device",
            "template_slot": 0,
        })
        manager = credential_manager_module.CredentialManager(hass, store)
        reader = store.find_credential_reader("reader_1")
        identity = store.get_credential_identity_by_id(identity["credential_id"])
        identity["bindings"] = [binding]

        asyncio.run(manager.async_start_credential_auth_session(
            reader=reader,
            user=user,
            identity=identity,
            alias=None,
            binding=binding,
            source_type="esphome",
            source_device_id="reader_device",
        ))
        self.assertIn(
            "alarm_panel_device",
            manager._credential_auth_session["control_surface_ids"],
        )
        self.assertNotIn(
            "disabled_panel",
            manager._credential_auth_session["control_surface_ids"],
        )

        accepted = asyncio.run(manager.claim_credential_auth_session(
            "disarm",
            source_context={
                "credential_interactive": True,
                "managed_device_id": "alarm_panel_device",
            },
        ))
        self.assertEqual("accepted", accepted["status"])

        store.data.setdefault("mobile_app", {})["devices"] = {
            "mobile_panel": {
                "profile_id": "mobile_panel_profile",
                "status": "active",
                "usage_profile": "shared_alarm_interface",
            },
            "other_panel": {
                "profile_id": "other_panel_profile",
                "status": "active",
                "usage_profile": "shared_alarm_interface",
            },
        }
        reader["mobile_panel_link_policy_configured"] = True
        reader["mobile_panel_device_ids"] = ["mobile_panel"]
        reader = store.upsert_credential_reader(reader)
        asyncio.run(manager.async_start_credential_auth_session(
            reader=reader,
            user=user,
            identity=identity,
            alias=None,
            binding=binding,
            source_type="esphome",
            source_device_id="reader_device",
        ))
        scoped = manager._credential_auth_session["control_surface_ids"]
        self.assertIn("mobile_panel", scoped)
        self.assertNotIn("mobile_panel_profile", scoped)
        self.assertNotIn("other_panel", scoped)
        self.assertNotIn("alarm_panel_device", scoped)
        self.assertNotIn("smart_alarm_card", scoped)
        reader["mobile_panel_device_ids"] = []
        store.upsert_credential_reader(reader)
        denied = asyncio.run(manager.claim_credential_auth_session(
            "disarm",
            source_context={
                "credential_interactive": True,
                "control_surface_id": "mobile_panel",
            },
        ))
        self.assertEqual("denied", denied["status"])
        self.assertEqual("credential_control_surface_changed", denied["reason"])

    def test_fingerprint_session_preserves_credential_type_and_effective_policy(self):
        manager_text = _read(CREDENTIAL_MANAGER)
        fingerprint_handler = manager_text[
            manager_text.index("async def _handle_fingerprint_auth") :
            manager_text.index("async def _handle_unknown_fingerprint")
        ]
        self.assertIn("_async_authorize_recognized_credential", fingerprint_handler)
        self.assertIn('credential_type="fingerprint"', fingerprint_handler)
        shared_policy = manager_text[
            manager_text.index("async def _async_authorize_recognized_credential") :
            manager_text.index("async def async_start_credential_auth_session")
        ]
        session_handler = manager_text[
            manager_text.index("async def async_start_credential_auth_session") :
            manager_text.index("async def _send_reader_feedback")
        ]
        verdict = manager_text[
            manager_text.index("def _credential_scan_verdict") :
            manager_text.index("async def _async_authorize_recognized_credential")
        ]
        self.assertIn("credential_effective_authorization_policy", verdict)
        self.assertIn("self._credential_scan_verdict(", shared_policy)
        self.assertIn(
            "authorization_policy=effective_policy", shared_policy
        )
        self.assertIn('"credential_type": session["credential_type"]', session_handler)

    def test_direct_action_ignores_missing_expiry_instead_of_parsing_none(self):
        manager_text = _read(CREDENTIAL_MANAGER)
        handler = manager_text[
            manager_text.index("async def _handle_authenticated_credential") :
            manager_text.index("async def _audit_unknown_rfid")
        ]
        self.assertIn('if isinstance(raw_expires_at, str) and raw_expires_at.strip()', handler)
        self.assertNotIn('parse_datetime(payload.get("expires_at"))', handler)

    def test_direct_action_without_expiry_reaches_alarm_pipeline(self):
        class _Bus:
            def __init__(self):
                self.events = []

            def async_fire(self, event, payload):
                self.events.append((event, payload))

        class _Alarm:
            def __init__(self):
                self.calls = []

            async def async_execute_authenticated_action(self, action, user, credential_type, context, execution_guard=None):
                if execution_guard and execution_guard():
                    return False
                self.calls.append((action, user.get("id"), credential_type, context))
                return True

        class _Hass:
            def __init__(self, alarm):
                self.bus = _Bus()
                self.data = {credential_manager_module.DOMAIN: {"alarm_entity": alarm}}

        class _StrictStore:
            async def async_save(self, data):
                json.dumps(data)

        alarm = _Alarm()
        hass = _Hass(alarm)
        store = storage_module.AlarmStorage(hass)
        store._store = _StrictStore()
        store.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        user = {
            "id": "user_1", "name": "Test user", "role": "admin", "enabled": True,
            "permissions": ["arm", "disarm", "configure"], "rfid_tags": [], "fingerprints": [],
        }
        store.data["users"] = [user]
        store.upsert_credential_reader({
            "reader_id": "reader_1", "name": "Front reader", "enabled": True,
            "source_type": "mqtt", "source_binding": {"topic": "reader/tag"},
            "security_capability": "direct_action",
        })
        identity = store.add_credential_identity("user_1", allowed_actions=["arm_home", "disarm"])
        alias = store.add_credential_alias_hash(
            identity["credential_id"], kind="mqtt_uid", value_format="mqtt_uid",
            value_hash="c" * 64, masked_value="TES****002", source="mqtt", reader_id="reader_1",
        )
        manager = credential_manager_module.CredentialManager(hass, store)

        accepted = asyncio.run(manager._handle_authenticated_credential(
            {"managed_id": "", "credential_reader_id": "reader_1", "credential_reader_name": "Front reader"},
            {},
            credential_type="tag_identity",
            user=user,
            credential={
                "id": identity["credential_id"], "enabled": True,
                "allowed_actions": ["arm_home", "disarm"],
                "uid_masked": alias["masked_value"], "_identity": identity, "_alias": alias,
            },
            requested_action="arm_home",
            pending_action_id="direct_reader_1",
            source="mqtt_tag_reader",
        ))

        self.assertTrue(accepted)
        self.assertEqual(alarm.calls[0][0:3], ("arm_home", "user_1", "tag_identity"))
        feedback = manager.credential_feedback_public_payload()
        self.assertEqual(feedback["user_name"], "Test user")
        self.assertEqual(feedback["requested_action"], "arm_home")
        self.assertTrue(any(
            event == "home_alarm_card_update" and payload.get("credential_feedback", {}).get("result") == "accepted"
            for event, payload in hass.bus.events
        ))

    def test_alarm_pipeline_consumes_credential_session_system_wide(self):
        api_text = _read(API_MODULE)
        card_text = _read(ROOT / "www" / "card" / "rubise-alarm-card.js")
        alarm_text = _read(ROOT / "alarm_control_panel.py")
        mqtt_text = _read(ROOT / "mqtt_manager.py")

        resolver = alarm_text[
            alarm_text.index("async def _resolve_service_action_auth") :
            alarm_text.index("async def _execute_action_with_context")
        ]
        self.assertIn("claim_credential_auth_session", resolver)
        self.assertIn('return claim.get("user"), "credential_session", None', resolver)
        self.assertLess(resolver.index("claim_credential_auth_session"), resolver.index("if code:"))
        self.assertNotIn("consume_credential_auth_session(command)", api_text)
        self.assertNotIn("credential_auth_session_allows(action)", mqtt_text)
        self.assertIn("self.alarm.async_execute_card_command", mqtt_text)
        self.assertIn("status?.credential_auth", card_text)
        self.assertIn("_renderCredentialAuth", card_text)
        self.assertIn("_applyCredentialFeedback(data.credential_feedback)", card_text)
        self.assertIn("credential_feedback_public_payload", api_text)

    def test_public_enrollment_payload_exposes_state_but_not_lookup_hash(self):
        text = _read(STORAGE_MODULE)
        payload_block = text[
            text.index("def credential_enrollment_public_payload") :
            text.index("def find_credential_alias_by_hash")
        ]

        self.assertIn('"enrollment_id": enrollment_id', payload_block)
        self.assertIn('"verification_ready":', payload_block)
        self.assertIn('"confirmation_expires_at":', payload_block)
        self.assertNotIn('"first_scan_hash":', payload_block)

        store = storage_module.AlarmStorage(None)
        store.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        runtime = store.get_credential_runtime()
        runtime.update({
            "active": True,
            "enrollment_id": "opaque-session",
            "enrollment_token": "opaque-session",
            "state": "verified_waiting_confirmation",
            "verification_ready": True,
            "scan_count": 2,
            "first_scan_hash": "protected-lookup-value",
            "first_scan_masked_value": "TES****001",
            "confirmation_expires_at": "2026-06-03T12:05:00+00:00",
        })

        public = store.credential_enrollment_public_payload(runtime)

        self.assertEqual(public["enrollment_id"], "opaque-session")
        self.assertEqual(public["state"], "verified_waiting_confirmation")
        self.assertTrue(public["verification_ready"])
        self.assertNotIn("first_scan_hash", public)
        self.assertNotIn("protected-lookup-value", repr(public))

    def test_mqtt_tag_readers_expose_tag_then_pin_policy(self):
        text = _read(MQTT_COMPONENT)

        self.assertIn("authPolicyOptions", text)
        self.assertIn("tag_then_pin", text)
        self.assertIn("authentication_policy", text)

    def test_canonical_delete_removes_legacy_records_and_does_not_remigrate(self):
        store = storage_module.AlarmStorage(None)
        store.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        store.data["users"] = [{
            "id": "user_1",
            "name": "Credential owner",
            "role": "admin",
            "enabled": True,
            "permissions": ["arm", "disarm", "configure"],
            "rfid_tags": [{
                "id": "rfid_1", "label": "Key tag", "uid": "A1B2C3D4",
                "enabled": True, "allowed_actions": ["arm_home"],
            }],
            "fingerprints": [{
                "id": "fp_1", "label": "Index finger", "managed_device_id": "panel_1",
                "finger_id": 4, "enabled": True, "allowed_actions": ["disarm"],
            }],
        }]

        registry = store.get_credential_identity_registry()
        ids = {item["credential_id"] for item in registry["identities"]}
        self.assertIn("cred_rfid_1", ids)
        self.assertIn("cred_fp_1", ids)

        store.delete_credential_identity("cred_rfid_1")
        store.delete_credential_identity("cred_fp_1")
        self.assertEqual(store.data["users"][0]["rfid_tags"], [])
        self.assertEqual(store.data["users"][0]["fingerprints"], [])

        store._ensure_credential_schema()
        ids_after_sync = {
            item["credential_id"]
            for item in store.get_credential_identity_registry()["identities"]
        }
        self.assertNotIn("cred_rfid_1", ids_after_sync)
        self.assertNotIn("cred_fp_1", ids_after_sync)

    def test_canonical_delete_removes_reader_bindings_for_identity(self):
        store = storage_module.AlarmStorage(None)
        store.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        store.data["users"] = [
            {
                "id": "user_1",
                "name": "Credential owner",
                "role": "user",
                "enabled": True,
                "permissions": ["arm", "disarm"],
                "rfid_tags": [],
                "fingerprints": [],
            }
        ]
        identity = store.add_credential_identity("user_1")
        credential_id = identity["credential_id"]
        retained_identity = store.add_credential_identity("user_1", label="Retained tag")
        reader = store.upsert_credential_reader({
            "reader_id": "reader_1",
            "source_type": "mqtt",
        })
        removed_binding = store.upsert_credential_reader_binding({
            "credential_id": credential_id,
            "reader_id": reader["reader_id"],
        })
        retained_binding = store.upsert_credential_reader_binding({
            "credential_id": retained_identity["credential_id"],
            "reader_id": reader["reader_id"],
        })

        store.delete_credential_identity(credential_id)

        registry = store.get_credential_identity_registry()
        self.assertEqual(
            [retained_binding["binding_id"]],
            [item["binding_id"] for item in registry["reader_bindings"]],
        )
        self.assertNotEqual(removed_binding["binding_id"], retained_binding["binding_id"])

    def test_legacy_credential_migration_is_idempotent(self):
        store = storage_module.AlarmStorage(None)
        store.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        store.data["users"] = [{
            "id": "user_1", "name": "Credential owner", "role": "user", "enabled": True,
            "permissions": ["arm", "disarm"],
            "rfid_tags": [{"id": "rfid_1", "uid": "11:22:33:44", "enabled": True}],
            "fingerprints": [],
        }]

        first = copy.deepcopy(store.get_credential_identity_registry()["identities"])
        store._ensure_credential_schema()
        second = copy.deepcopy(store.get_credential_identity_registry()["identities"])

        self.assertEqual([item["credential_id"] for item in first], [item["credential_id"] for item in second])
        self.assertEqual(len(first), 1)
        self.assertEqual(len(second), 1)
        stored_tag = store.data["users"][0]["rfid_tags"][0]
        self.assertNotIn("uid", stored_tag)
        self.assertNotIn("uid_hash", stored_tag)
        self.assertNotIn("11223344", repr(store.data))
        user, tag = store.find_user_by_rfid("11:22:33:44")
        self.assertEqual(user["id"], "user_1")
        self.assertEqual(tag["id"], "rfid_1")
        self.assertFalse(store.is_rfid_uid_unique("11223344"))

    def test_central_manager_readiness_test_is_non_mutating_and_unlocked(self):
        api_text = _read(API_MODULE)
        view = api_text[
            api_text.index("class AlarmCredentialsView") :
            api_text.index("class AlarmCredentialReadersView")
        ]
        test_start = view.index('if action == "test_identity"')
        pin_start = view.index("_validate_admin_pin_from_body")
        test_block = view[test_start:pin_start]

        self.assertLess(test_start, pin_start)
        self.assertIn('"non_mutating": True', test_block)
        self.assertNotIn("async_save", test_block)

        users_text = _read(USERS_COMPONENT)
        for marker in (
            '_activeSection === "credentials"',
            "_credentialReaderFilter",
            "_credentialSourceFilter",
            "_credentialAttentionOnly",
            "_testCredentialIdentity",
            'action: "test_identity"',
            "hardwareAuthority",
            "recent_scans",
        ):
            self.assertIn(marker, users_text)

    def test_fingerprint_removal_is_logical_first_and_physical_cleanup_is_optional(self):
        api_text = _read(API_MODULE)
        view = api_text[
            api_text.index("class AlarmCredentialFingerprintRemoveView") :
            api_text.index("class AlarmCredentialToggleView")
        ]

        remove_index = view.index("storage.remove_fingerprint_credential")
        save_index = view.index("await _save_specialized_mutation")
        invalidate_index = view.index(
            "await manager.async_invalidate_credential_auth_session_for_credentials"
        )
        cleanup_index = view.index("await manager.async_remove_fingerprint_credential")
        self.assertLess(remove_index, save_index)
        self.assertLess(save_index, invalidate_index)
        self.assertLess(invalidate_index, cleanup_index)
        self.assertLess(save_index, cleanup_index)
        self.assertIn('"logical_removed": True', view)
        self.assertEqual(view.count("persist=False"), 3)
        self.assertIn('"response_patch": {"physical_cleanup": cleanup}', view)
        self.assertIn('name="credential_removal_runtime"', view)

    def test_reader_policy_changes_invalidate_live_credential_sessions(self):
        api_text = _read(API_MODULE)
        view = api_text[
            api_text.index("class AlarmCredentialReadersView") :
            api_text.index("class AlarmCredentialPolicyTestView")
        ]

        for marker in (
            "affected_reader_ids",
            "affected_credential_ids",
            "invalidate_all_credential_sessions",
            "async_invalidate_credential_auth_session_for_readers",
            "async_invalidate_credential_auth_session_for_credentials",
            "async_invalidate_credential_auth_session(",
            "credential_authorization_defaults_changed",
        ):
            self.assertIn(marker, view)
        self.assertGreaterEqual(
            view.count("restore_configuration_snapshot(storage.data, original)"), 2
        )

    def test_fingerprint_adoption_requires_the_current_enrollment_token(self):
        class _Storage:
            def get_credential_runtime(self):
                return {
                    "active": True,
                    "type": "fingerprint",
                    "template_policy": "adopt",
                    "state": "waiting_for_adopt_assignment",
                    "enrollment_token": "current-enrollment",
                }

        manager = credential_manager_module.CredentialManager(object(), _Storage())
        with self.assertRaisesRegex(ValueError, "credential_enrollment_changed"):
            asyncio.run(manager.async_complete_fingerprint_adoption(
                user_id="user-1",
                initiated_by="admin",
                expected_enrollment_token="stale-enrollment",
            ))

        manager_source = _read(CREDENTIAL_MANAGER)
        method_start = manager_source.index("async def async_complete_fingerprint_adoption")
        method = manager_source[method_start - 80:manager_source.index(
            "async def async_start_tag_enrollment", method_start
        )]
        self.assertIn("@_serialized_enrollment_mutation", method)
        self.assertIn("hmac.compare_digest(expected_token, current_token)", method)

    def test_reader_lifecycle_rejects_stale_physical_incarnations(self):
        api_text = _read(API_MODULE)
        helper = api_text[
            api_text.index("def _credential_reader_identity_error") :
            api_text.index("class AlarmCredentialReadersView")
        ]
        view = api_text[
            api_text.index("class AlarmCredentialReadersView") :
            api_text.index("class AlarmCredentialPolicyTestView")
        ]
        self.assertIn("hmac.compare_digest(stored_owner, supplied_owner)", helper)
        self.assertIn("credential_reader_incarnation_stale", helper)
        self.assertGreaterEqual(
            view.count("_credential_reader_identity_error(existing_reader"), 4
        )

    def test_mqtt_reader_changes_report_missing_runtime(self):
        api_text = _read(API_MODULE)
        helper = api_text[
            api_text.index("def _mqtt_reader_subscription_signature") :
            api_text.index("class AlarmCredentialReadersView")
        ]
        view = api_text[
            api_text.index("class AlarmCredentialReadersView") :
            api_text.index("class AlarmCredentialPolicyTestView")
        ]
        self.assertIn('str(binding.get("topic") or "").strip()', helper)
        self.assertIn('bool(reader.get("enabled", True))', helper)
        self.assertIn("mqtt_runtime_required = False", view)
        self.assertIn("if manager and mqtt_runtime_required:", view)
        self.assertIn('not mqtt_status.get("ready")', view)
        self.assertIn('elif mqtt_runtime_required:\n                status = "unavailable"', view)

    def test_credential_mutation_errors_restore_live_storage(self):
        api_text = _read(API_MODULE)
        view = api_text[
            api_text.index("class AlarmCredentialsView") :
            api_text.index("def _preserve_credential_reader_server_state")
        ]
        self.assertIn("restore_configuration_snapshot(storage.data, original)", view)
        self.assertNotIn("restore_mapping_in_place(storage.data, original)", view)

    def test_canonical_delete_accepts_bound_fingerprints_and_isolates_optional_cleanup(self):
        api_text = _read(API_MODULE)
        view = api_text[
            api_text.index("class AlarmCredentialsView") :
            api_text.index("class AlarmCredentialReadersView")
        ]
        delete_block = view[view.index('elif action == "delete_identity"') :]

        self.assertNotIn("Remove hardware bindings before deleting this credential", delete_block)
        self.assertIn('body.get("delete_physical_template") is True', delete_block)
        self.assertIn("storage.delete_credential_identity(credential_id)", delete_block)
        self.assertIn("await manager.async_remove_fingerprint_credential(candidate)", delete_block)
        self.assertLess(
            delete_block.index("storage.delete_credential_identity(credential_id)"),
            delete_block.index("await manager.async_remove_fingerprint_credential(candidate)"),
        )
        self.assertIn('"logical_removed": action == "delete_identity"', delete_block)
        self.assertIn('"physical_cleanup": physical_cleanup', delete_block)

    def test_manager_teardown_clears_replay_and_feedback_runtime(self):
        text = _read(CREDENTIAL_MANAGER)
        teardown = text[
            text.index("async def async_teardown") :
            text.index("def _remove_listeners")
        ]
        for cache in (
            "_tag_scan_nonces",
            "_reader_feedback_results",
            "_fingerprint_verified_runtime",
        ):
            self.assertIn(f"self.{cache}.clear()", teardown)
        process = text[
            text.index("async def async_process_credential_presentation") :
            text.index("async def _deny_tag_material")
        ]
        self.assertGreaterEqual(process.count("if self._tearing_down:"), 2)

    def test_credential_json_path_preserves_zero_and_booleans(self):
        manager = credential_manager_module.CredentialManager(None, None)
        self.assertEqual("0", manager._json_path_value({"credential": 0}, "credential"))
        self.assertEqual("false", manager._json_path_value({"credential": False}, "credential"))
        self.assertEqual("true", manager._json_path_value({"credential": True}, "credential"))
        self.assertEqual("", manager._json_path_value({"credential": None}, "credential"))

    def test_early_reader_rejections_return_correlated_feedback(self):
        class _Storage:
            @staticmethod
            def mask_credential_value(value, _normalization):
                return "masked" if value else ""

        cases = (
            ({"enabled": False, "lifecycle_state": "disabled"}, "value", "reader_disabled"),
            ({
                "enabled": True,
                "lifecycle_state": "active",
                "authorization_policy": {"trust_level": "untrusted"},
            }, "value", "reader_untrusted"),
            ({
                "enabled": True,
                "lifecycle_state": "active",
                "authorization_policy": {"trust_level": "identity_only"},
                "security_capability": "identity_only",
            }, "", "credential_value_missing"),
        )
        for reader_updates, value, expected_reason in cases:
            with self.subTest(reason=expected_reason):
                manager = credential_manager_module.CredentialManager(None, _Storage())
                manager.async_invalidate_credential_auth_session = AsyncMock()
                manager._audit_identity_scan = AsyncMock()
                manager._send_reader_feedback = AsyncMock(return_value=True)
                reader = {"reader_id": "reader_1", **reader_updates}
                presentation = {
                    "reader": reader,
                    "source_type": "esphome",
                    "alias_kind": "hardware_uid",
                    "alias_format": "rfid_uid",
                    "normalization": "upper_hex",
                    "value": value,
                    "source_device_id": "managed_reader_1",
                    "event_id": "scan_1",
                }

                handled = asyncio.run(
                    manager.async_process_credential_presentation(presentation)
                )

                self.assertTrue(handled)
                manager._send_reader_feedback.assert_awaited_once()
                self.assertEqual(
                    expected_reason,
                    manager._send_reader_feedback.await_args.kwargs["reason"],
                )


    def test_enrollment_start_is_not_exposed_when_durable_save_fails(self):
        class _Bus:
            def async_fire(self, *_args, **_kwargs):
                raise AssertionError("events must not publish before durability")

        class _Hass:
            bus = _Bus()

        class _FailingStorage:
            def __init__(self):
                self.data = {
                    "security_runtime": {"credential_enrollment": {"active": False}},
                    "credential_identity": {},
                }

            def get_credential_runtime(self):
                return self.data["security_runtime"]["credential_enrollment"]

            def find_user_by_id(self, user_id):
                return {"id": user_id, "name": "Test user"}

            def find_managed_esphome_device(self, device_id):
                return {"id": device_id, "role": "alarm_panel", "enabled": True}

            def find_credential_reader(self, _reader_id):
                return None

            def update_credential_identity_enrollment(self, runtime):
                self.data["credential_identity"]["active"] = bool(runtime.get("active"))

            async def save(self, **_kwargs):
                raise RuntimeError("canonical storage unavailable")

        for starter in ("panel", "tag"):
            with self.subTest(starter=starter):
                storage = _FailingStorage()
                before = copy.deepcopy(storage.data)
                manager = credential_manager_module.CredentialManager(_Hass(), storage)
                with self.assertRaisesRegex(RuntimeError, "canonical storage unavailable"):
                    if starter == "panel":
                        asyncio.run(manager.async_start_enrollment(
                            credential_type="rfid",
                            user_id="user_1",
                            managed_device_id="panel_1",
                            initiated_by="Admin",
                        ))
                    else:
                        asyncio.run(manager.async_start_tag_enrollment(
                            user_id="user_1",
                            initiated_by="Admin",
                        ))
                self.assertEqual(storage.data, before)
                self.assertIsNone(manager._enrollment_timeout_task)

    def test_hardware_enrollment_completion_uses_one_atomic_save(self):
        text = _read(CREDENTIAL_MANAGER)
        rfid = text[
            text.index("async def _handle_rfid_enrollment") :
            text.index("async def _handle_fingerprint_enrollment_progress")
        ]
        fingerprint = text[
            text.index("async def _handle_fingerprint_enrollment_done") :
            text.index("async def _handle_fingerprint_enrollment_failed")
        ]
        for name, block in (("rfid", rfid), ("fingerprint", fingerprint)):
            with self.subTest(kind=name):
                self.assertEqual(block.count("await self.storage.save("), 1)
                self.assertIn("emit_config_changed=True", block)
                self.assertIn(f'change_source="{name}_credential_enrollment"', block)
                self.assertIn("_snapshot_storage_roots", block)
                self.assertIn("_restore_storage_roots", block)
                if name == "rfid":
                    self.assertLess(
                        block.index("self.storage.clear_credential_enrollment()"),
                        block.index("await self.storage.save("),
                    )
                else:
                    self.assertNotIn("self.storage.clear_credential_enrollment()", block)
                    self.assertIn('"state": "completed"', block)
                    self.assertIn("update_credential_identity_enrollment", block)

    def test_fingerprint_capture_progress_is_persisted_for_status_polling(self):
        class _Bus:
            def __init__(self):
                self.events = []

            def async_fire(self, name, payload):
                self.events.append((name, payload))

        class _Hass:
            def __init__(self):
                self.bus = _Bus()

        class _Storage:
            def __init__(self):
                self.data = {
                    "security_runtime": {"credential_enrollment": {
                        "active": True,
                        "enrollment_id": "enrollment_1",
                        "type": "fingerprint",
                        "managed_device_id": "reader_1",
                        "user_id": "user_1",
                        "finger_id": 4,
                        "num_scans": 2,
                        "scan_count": 0,
                    }},
                    "credential_identity": {},
                }
                self.saved = 0

            def get_credential_runtime(self):
                return self.data["security_runtime"]["credential_enrollment"]

            def update_credential_identity_enrollment(self, runtime):
                self.data["credential_identity"]["active_enrollment"] = dict(runtime)

            def find_managed_esphome_device(self, managed_id):
                return {"managed_id": managed_id, "role": "credential_reader", "esphome_node_name": "reader"}

            def find_user_by_id(self, user_id):
                return {"id": user_id, "name": "Test user"}

            async def save(self):
                self.saved += 1

        hass = _Hass()
        storage = _Storage()
        manager = credential_manager_module.CredentialManager(hass, storage)
        asyncio.run(manager._handle_fingerprint_enrollment_progress(
            {"managed_id": "reader_1"},
            {"finger_id": 4, "scan": 1},
        ))
        runtime = storage.get_credential_runtime()
        self.assertEqual(runtime["state"], "capturing")
        self.assertEqual(runtime["scan_count"], 1)
        self.assertEqual(storage.saved, 1)
        self.assertEqual(
            hass.bus.events[-1][0],
            "home_alarm_credential_enrollment_scan_captured",
        )
        self.assertEqual(hass.bus.events[-1][1]["num_scans"], 2)

    def test_credential_auth_session_is_not_exposed_when_durable_save_fails(self):
        class _Bus:
            def async_fire(self, *args, **kwargs):
                raise AssertionError("events must not publish before durability")

        class _Hass:
            def __init__(self):
                self.bus = _Bus()

        class _FailingStore:
            async def async_save(self, data):
                raise RuntimeError("canonical storage unavailable")

        hass = _Hass()
        store = storage_module.AlarmStorage(hass)
        store._store = _FailingStore()
        store.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        user = {
            "id": "user_1",
            "name": "Test user",
            "role": "admin",
            "enabled": True,
            "permissions": ["arm", "disarm", "configure"],
            "rfid_tags": [],
            "fingerprints": [],
        }
        store.data["users"] = [user]
        identity = store.add_credential_identity(
            "user_1",
            allowed_actions=["disarm"],
        )
        alias = store.add_credential_alias_hash(
            identity["credential_id"],
            kind="mqtt_uid",
            value_format="mqtt_uid",
            value_hash="c" * 64,
            masked_value="TES****002",
            source="mqtt",
            reader_id="reader_1",
        )
        before = copy.deepcopy(store.data)
        manager = credential_manager_module.CredentialManager(hass, store)

        with self.assertLogs(credential_manager_module._LOGGER, level="ERROR"):
            with self.assertRaises(RuntimeError):
                asyncio.run(manager.async_start_credential_auth_session(
                    reader={"reader_id": "reader_1", "name": "Front reader"},
                    user=user,
                    identity=identity,
                    alias=alias,
                    source_type="mqtt",
                    source_device_id="home_alarm/tag",
                ))

        self.assertIsNone(manager._credential_auth_session)
        self.assertIsNone(manager._credential_auth_timeout_task)
        self.assertEqual(store.data, before)

    def test_credential_task_helper_closes_coroutine_when_owner_rejects_it(self):
        class _Hass:
            @staticmethod
            def async_create_task(coro):
                raise RuntimeError("task owner unavailable")

        manager = credential_manager_module.CredentialManager(_Hass(), object())

        async def pending_work():
            await asyncio.sleep(0)

        coro = pending_work()
        with self.assertRaises(RuntimeError):
            manager._create_observed_task(
                "_credential_auth_timeout_task",
                coro,
                name="credential-test",
                context="credential-test",
            )
        self.assertIsNone(coro.cr_frame)

    def test_credential_rate_limit_maps_have_hard_cardinality_bounds(self):
        class _Storage:
            @staticmethod
            def credential_value_hash(_kind, _format, value, _normalization):
                return str(value)

        manager = credential_manager_module.CredentialManager(object(), _Storage())
        reader = {"reader_id": "reader", "scan_cooldown_seconds": 30}
        for index in range(credential_manager_module.MAX_CREDENTIAL_RATE_LIMIT_KEYS + 25):
            manager._allow_credential_scan(
                reader, "mqtt_uid", "mqtt_uid", f"value-{index}", "raw"
            )
        self.assertLessEqual(
            len(manager._credential_scan_cooldowns),
            credential_manager_module.MAX_CREDENTIAL_RATE_LIMIT_KEYS,
        )

        for index in range(credential_manager_module.MAX_UNKNOWN_CREDENTIAL_KEYS + 25):
            manager._allow_unknown_event(manager._unknown_rfid_until, f"key-{index}", 30)
        self.assertLessEqual(
            len(manager._unknown_rfid_until),
            credential_manager_module.MAX_UNKNOWN_CREDENTIAL_KEYS,
        )

    def test_legacy_naive_credential_session_expiry_is_treated_as_utc(self):
        class _Storage:
            @staticmethod
            def find_user_by_id(_user_id):
                return {"id": "user_1", "name": "Admin", "role": "admin", "enabled": True}

            @staticmethod
            def evaluate_user_access_window(_user):
                return {"allowed": True}

            @staticmethod
            def get_credential_identity_registry():
                return {"identities": [{
                    "credential_id": "credential_1",
                    "enabled": True,
                    "allowed_actions": ["disarm"],
                    "aliases": [{"alias_id": "alias_1", "enabled": True}],
                }]}

            @staticmethod
            def find_credential_reader(_reader_id):
                return {
                    "enabled": True,
                    "trust_level": "trusted",
                    "authorization_policy": {"trust_level": "trusted_authentication"},
                    "allowed_user_roles": ["admin", "user"],
                }

        manager = credential_manager_module.CredentialManager(object(), _Storage())
        manager._credential_auth_session = {
            "session_id": "session_1",
            "user_id": "user_1",
            "credential_id": "credential_1",
            "alias_id": "alias_1",
            "reader_id": "reader_1",
            "user_name": "Admin",
            "reader_name": "Reader",
            "allowed_actions": ["disarm"],
            "expires_at": "2099-01-01T00:00:00",
        }
        self.assertTrue(manager.credential_auth_session_public_payload()["active"])

    def test_cancel_enrollment_rolls_back_when_storage_fails(self):
        class _Bus:
            @staticmethod
            def async_fire(*_args, **_kwargs):
                return None

        class _Hass:
            bus = _Bus()
            data = {}

        class _FailingStore:
            async def async_save(self, _data):
                raise OSError("disk unavailable")

        store = storage_module.AlarmStorage(_Hass())
        store._store = _FailingStore()
        store.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        runtime = store.get_credential_runtime()
        runtime.update({
            "active": True,
            "type": "tag_identity",
            "enrollment_id": "enrollment_1",
            "enrollment_token": "enrollment_1",
            "state": "waiting_first_scan",
            "user_id": "user_1",
        })
        before = copy.deepcopy(runtime)
        manager = credential_manager_module.CredentialManager(_Hass(), store)

        with self.assertRaisesRegex(OSError, "disk unavailable"):
            asyncio.run(manager.async_cancel_enrollment(cancelled_by="test"))
        self.assertEqual(before, store.get_credential_runtime())

    def test_enrollment_mutations_are_task_reentrant_and_serialized(self):
        text = _read(CREDENTIAL_MANAGER)
        self.assertIn("class _ReentrantAsyncLock", text)
        self.assertIn(
            "self._enrollment_mutation_lock = _ReentrantAsyncLock()", text
        )
        for method in (
            "async_start_enrollment",
            "async_start_tag_enrollment",
            "async_cancel_enrollment",
            "_async_handle_enrollment_scan",
            "async_record_tag_confirmation_failure",
            "async_confirm_tag_enrollment",
            "_async_handle_rfid_enrollment",
            "_handle_fingerprint_enrollment_progress",
            "_handle_fingerprint_enrollment_done",
            "_handle_fingerprint_enrollment_failed",
        ):
            marker = f"async def {method}"
            location = text.index(marker)
            prefix = text[max(0, location - 80):location]
            self.assertIn("@_serialized_enrollment_mutation", prefix, method)

        async def exercise_lock():
            lock = credential_manager_module._ReentrantAsyncLock()
            order = []

            async def first():
                async with lock:
                    order.append("first-enter")
                    async with lock:
                        order.append("first-nested")
                    await asyncio.sleep(0)
                    order.append("first-exit")

            async def second():
                await asyncio.sleep(0)
                async with lock:
                    order.append("second-enter")

            await asyncio.gather(first(), second())
            return order

        self.assertEqual(
            ["first-enter", "first-nested", "first-exit", "second-enter"],
            asyncio.run(exercise_lock()),
        )

    def test_completed_credential_action_survives_usage_and_audit_storage_failure(self):
        class _Bus:
            @staticmethod
            def async_fire(*_args, **_kwargs):
                return None

        class _Alarm:
            def __init__(self):
                self.calls = 0

            async def async_execute_authenticated_action(self, *_args, **_kwargs):
                self.calls += 1
                return True

        class _Hass:
            bus = _Bus()
            alarm = _Alarm()
            data = {credential_manager_module.DOMAIN: {"alarm_entity": alarm}}

        class _Storage:
            def __init__(self):
                self.consumed_actions = set()
                self.save_calls = 0

            def find_user_by_id(self, _user_id):
                return user

            def find_user_by_rfid(self, _uid):
                return user, credential

            @staticmethod
            def find_managed_esphome_device(_device_id):
                return None

            @staticmethod
            def evaluate_user_access_window(_user):
                return {"allowed": True}

            def credential_action_was_consumed(self, pending_action_id, *, scope):
                return (pending_action_id, scope) in self.consumed_actions

            def record_consumed_credential_action(self, pending_action_id, *, scope):
                self.consumed_actions.add((pending_action_id, scope))

            async def save(self, **_kwargs):
                self.save_calls += 1
                if self.save_calls > 1:
                    raise OSError("disk unavailable after commit")

            async def log_credential_audit(self, *_args, **_kwargs):
                raise OSError("audit unavailable")

        class _Manager(credential_manager_module.CredentialManager):
            async def _send_command_result(self, *_args, **kwargs):
                self.command_result = kwargs.get("result")
                return True

        manager = _Manager(_Hass(), _Storage())
        user = {
            "id": "user_1",
            "name": "Admin",
            "enabled": True,
            "role": "admin",
            "permissions": ["arm", "disarm"],
        }
        credential = {
            "enabled": True,
            "allowed_actions": ["disarm"],
            "uid_masked": "••••12",
        }
        with self.assertLogs(credential_manager_module._LOGGER, level="ERROR"):
            accepted = asyncio.run(manager._handle_authenticated_credential(
                {"managed_id": "panel_1", "esphome_node_name": "panel"},
                {},
                credential_type="rfid",
                user=user,
                credential=credential,
                requested_action="disarm",
                pending_action_id="pending_1",
                source="rfid",
            ))
        self.assertTrue(accepted)
        self.assertEqual("accepted", manager.command_result)
        replayed = asyncio.run(manager._handle_authenticated_credential(
            {"managed_id": "panel_1", "esphome_node_name": "panel"},
            {},
            credential_type="rfid",
            user=user,
            credential=credential,
            requested_action="disarm",
            pending_action_id="pending_1",
            source="rfid",
        ))
        self.assertFalse(replayed)
        self.assertEqual("rejected", manager.command_result)
        self.assertEqual(1, _Hass.alarm.calls)
if __name__ == "__main__":
    unittest.main()
