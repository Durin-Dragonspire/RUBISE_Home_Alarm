from __future__ import annotations

import importlib.util
import sys
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_modules():
    package_name = "_home_alarm_mobile_receipts_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package
    const = types.ModuleType(f"{package_name}.const")
    const.DOMAIN = "home_alarm"
    const.STATE_DISARMED = "disarmed"
    const.CREDENTIAL_ACTIONS = ()
    const.user_can = lambda *_: False
    sys.modules[const.__name__] = const
    homeassistant = types.ModuleType("homeassistant")
    homeassistant.__path__ = []
    util = types.ModuleType("homeassistant.util")
    util.__path__ = []
    dt = types.ModuleType("homeassistant.util.dt")
    dt.utcnow = lambda: datetime.now(timezone.utc)
    core = types.ModuleType("homeassistant.core")
    core.callback = lambda function: function
    stubs = {
        "homeassistant": homeassistant,
        "homeassistant.core": core,
        "homeassistant.util": util,
        "homeassistant.util.dt": dt,
    }
    # Other test modules share `homeassistant.*` and import from it when
    # called, so put theirs back once these modules hold their own references.
    saved = {key: sys.modules.get(key) for key in stubs}
    sys.modules.update(stubs)
    loaded = []
    try:
        for name in ("mobile_device_manager", "mobile_protocol", "notification_history", "mobile_receipts"):
            spec = importlib.util.spec_from_file_location(f"{package_name}.{name}", ROOT / f"{name}.py")
            module = importlib.util.module_from_spec(spec)
            sys.modules[spec.name] = module
            spec.loader.exec_module(module)
            loaded.append(module)
    finally:
        for key, previous in saved.items():
            if previous is not None:
                sys.modules[key] = previous
    return loaded


device_module, protocol_module, history_module, receipt_module = _load_modules()


class _Hass:
    def __init__(self):
        self.data = {"home_alarm": {}}


class _Storage:
    def __init__(self):
        self.data = {"users": [{"id": "alice"}], "notifications": {}}
        self.saves = 0

    async def save(self, **_kwargs):
        self.saves += 1


class MobileReceiptTests(unittest.IsolatedAsyncioTestCase):
    async def test_receipt_execution_context_cannot_be_upgraded_after_restart(self):
        await receipt_module.async_record_mobile_notification_receipt(
            self.hass, self.storage, self.devices, self.message(execution_context="foreground"), "ha-user-1")
        self.hass.data["home_alarm"].pop("mobile_notification_receipts", None)
        with self.assertRaisesRegex(protocol_module.MobileProtocolError, "receipt_execution_context_conflict"):
            await receipt_module.async_record_mobile_notification_receipt(
                self.hass, self.storage, self.devices,
                self.message(idempotency_key="different-key", execution_context="background"), "ha-user-1")
        record = self.storage.data["notifications"]["history"]["records"][0]
        self.assertEqual(record["mobile_receipt_timeline"][0]["execution_context"], "foreground")
    async def test_receipt_requests_strict_history_and_waits_before_acknowledgement(self):
        import asyncio
        started, release = asyncio.Event(), asyncio.Event()
        options = []

        async def save(**kwargs):
            options.append(kwargs)
            started.set()
            await release.wait()

        self.storage.save = save
        task = asyncio.create_task(receipt_module.async_record_mobile_notification_receipt(
            self.hass, self.storage, self.devices, self.message(), "ha-user-1"))
        await started.wait()
        self.assertFalse(task.done())
        self.assertTrue(options[0]["durable_history"])
        self.assertFalse(self.hass.data["home_alarm"].get("mobile_notification_receipts"))
        release.set()
        self.assertTrue((await task)["accepted"])

    async def asyncSetUp(self):
        self.hass = _Hass()
        self.storage = _Storage()
        self.devices = device_module.MobileDeviceManager(self.hass, self.storage)
        pending = await self.devices.async_register_pending(
            profile_id="profile-1", ha_user_id="ha-user-1",
            installation_id="installation-1", platform="android",
            app_version="1.0.0", device_name="Phone", ha_registration_id="webhook-1",
        )
        await self.devices.async_assign(
            pending["device_id"], assigned_user_id="alice", usage_profile="personal"
        )
        history = history_module.normalize_notification_history_schema(self.storage.data)
        history["records"] = [{
            "id": "notification-1", "receipt_requested": True,
            "receipt_state": "awaiting_receipt",
            "delivery_correlation_hash": history_module.notification_delivery_digest("delivery-1"),
            "receipt_device_aliases": ["webhook-1"],
        }]

    def message(self, **overrides):
        return {
            "schema_version": 1, "profile_id": "profile-1",
            "notification_id": "notification-1", "delivery_id": "delivery-1",
            "stage": "app_received", "platform": "android",
            "observed_at": datetime.now(timezone.utc).isoformat(),
            "idempotency_key": "receipt-1",
        } | overrides

    async def test_accepts_matching_receipt_and_deduplicates(self):
        saves = self.storage.saves
        first = await receipt_module.async_record_mobile_notification_receipt(
            self.hass, self.storage, self.devices, self.message(), "ha-user-1"
        )
        second = await receipt_module.async_record_mobile_notification_receipt(
            self.hass, self.storage, self.devices, self.message(), "ha-user-1"
        )
        self.assertFalse(first["duplicate"])
        self.assertTrue(second["duplicate"])
        record = self.storage.data["notifications"]["history"]["records"][0]
        self.assertEqual("receipt_confirmed", record["receipt_state"])
        self.assertEqual(1, len(record["mobile_receipt_timeline"]))
        self.assertEqual(saves + 1, self.storage.saves)

    async def test_failed_save_is_not_acknowledged_and_retry_does_not_duplicate(self):
        save = self.storage.save
        async def fail(**kwargs):
            raise OSError("disk unavailable")
        self.storage.save = fail
        with self.assertRaises(OSError):
            await receipt_module.async_record_mobile_notification_receipt(
                self.hass, self.storage, self.devices, self.message(), "ha-user-1")
        self.assertFalse(receipt_module._runtime_ledger(self.hass))
        self.storage.save = save
        result = await receipt_module.async_record_mobile_notification_receipt(
            self.hass, self.storage, self.devices, self.message(), "ha-user-1")
        self.assertFalse(result["duplicate"])
        record = self.storage.data["notifications"]["history"]["records"][0]
        self.assertEqual(1, len(record["mobile_receipt_timeline"]))
        self.assertEqual("receipt_confirmed", record["receipt_state"])

    async def test_transport_attempts_do_not_confirm_device_receipt_or_leak_result(self):
        for index in range(40):
            await history_module.record_notification_delivery_attempt(
                self.storage, "delivery-1", "wake", "accepted_by_fcm" if index % 2 else "secret provider response")
        record = self.storage.data["notifications"]["history"]["records"][0]
        self.assertEqual("awaiting_receipt", record["receipt_state"])
        rows = history_module.public_delivery_attempts(record)
        self.assertEqual(32, len(rows))
        self.assertEqual({"accepted_by_fcm", "provider_outcome_unknown"}, {r["status"] for r in rows})
        self.assertEqual({"channel", "status", "observed_at"}, set(rows[0]))

    async def test_records_bounded_action_presentation_limitation(self):
        await receipt_module.async_record_mobile_notification_receipt(
            self.hass,
            self.storage,
            self.devices,
            self.message(
                stage="opened",
                platform="android",
                action_presentation="open_app_confirmation",
            ),
            "ha-user-1",
        )
        record = self.storage.data["notifications"]["history"]["records"][0]
        self.assertEqual(
            "open_app_confirmation",
            record["mobile_receipt_timeline"][0]["action_presentation"],
        )
        with self.assertRaisesRegex(
            protocol_module.MobileProtocolError, "invalid_action_presentation"
        ):
            await receipt_module.async_record_mobile_notification_receipt(
                self.hass,
                self.storage,
                self.devices,
                self.message(
                    idempotency_key="receipt-invalid",
                    action_presentation="wrong_dynamic_category",
                ),
                "ha-user-1",
            )

    async def test_rejects_foreign_delivery_and_platform(self):
        with self.assertRaisesRegex(protocol_module.MobileProtocolError, "receipt_target_mismatch"):
            await receipt_module.async_record_mobile_notification_receipt(
                self.hass, self.storage, self.devices, self.message(delivery_id="foreign"), "ha-user-1"
            )
        with self.assertRaisesRegex(protocol_module.MobileProtocolError, "platform_mismatch"):
            await receipt_module.async_record_mobile_notification_receipt(
                self.hass, self.storage, self.devices, self.message(platform="ios"), "ha-user-1"
            )

    async def test_delivery_status_is_correlated_and_target_bound(self):
        await history_module.record_notification_delivery_attempt(
            self.storage, "delivery-1", "direct", "test_bypassed"
        )
        await history_module.record_notification_delivery_attempt(
            self.storage, "delivery-1", "content", "accepted_by_fcm"
        )
        before = receipt_module.mobile_notification_delivery_status(
            self.storage, self.devices, profile_id="profile-1",
            ha_user_id="ha-user-1", delivery_id="delivery-1",
        )
        self.assertEqual("accepted", before["status"])
        self.assertEqual(
            [("direct", "test_bypassed"), ("content", "accepted_by_fcm")],
            [(row["channel"], row["status"]) for row in before["delivery_attempts"]],
        )
        await receipt_module.async_record_mobile_notification_receipt(
            self.hass, self.storage, self.devices, self.message(), "ha-user-1"
        )
        after = receipt_module.mobile_notification_delivery_status(
            self.storage, self.devices, profile_id="profile-1",
            ha_user_id="ha-user-1", delivery_id="delivery-1",
        )
        self.assertEqual("delivered", after["status"])
        foreign = receipt_module.mobile_notification_delivery_status(
            self.storage, self.devices, profile_id="profile-1",
            ha_user_id="ha-user-1", delivery_id="foreign",
        )
        self.assertEqual("unverified", foreign["status"])
        self.assertEqual([], foreign["delivery_attempts"])

    async def test_known_delivery_for_another_device_cannot_mutate_history(self):
        history = self.storage.data["notifications"]["history"]["records"][0]
        history["receipt_device_aliases"] = ["other-webhook"]
        saves = self.storage.saves
        with self.assertRaisesRegex(protocol_module.MobileProtocolError, "receipt_target_mismatch"):
            await receipt_module.async_record_mobile_notification_receipt(
                self.hass, self.storage, self.devices, self.message(), "ha-user-1"
            )
        self.assertEqual(saves, self.storage.saves)
        self.assertFalse(history.get("mobile_receipt_timeline"))
        self.assertFalse(self.hass.data["home_alarm"].get("mobile_notification_receipts"))

    async def test_notification_target_id_resolves_only_with_both_bindings(self):
        device = self.devices.get_by_profile("profile-1")
        record = self.storage.data["notifications"]["history"]["records"][0]
        record["expected_mobile_device_id"] = "notify-target"
        self.storage.data["notifications"]["devices"] = {"notify-target": {
            "rubise_mobile_device_id": device["device_id"],
            "rubise_profile_id": "profile-1",
        }}
        result = await receipt_module.async_record_mobile_notification_receipt(
            self.hass, self.storage, self.devices, self.message(), "ha-user-1"
        )
        self.assertTrue(result["accepted"])
        status = receipt_module.mobile_notification_delivery_status(
            self.storage, self.devices, profile_id="profile-1",
            ha_user_id="ha-user-1", delivery_id="delivery-1",
        )
        self.assertEqual("delivered", status["status"])

    async def test_target_binding_does_not_override_saved_receipt_scope(self):
        device = self.devices.get_by_profile("profile-1")
        record = self.storage.data["notifications"]["history"]["records"][0]
        record["expected_mobile_device_id"] = "notify-target"
        for target, aliases in (
            ({"rubise_mobile_device_id": "other-device", "rubise_profile_id": "profile-1"}, ["webhook-1"]),
            ({"rubise_mobile_device_id": device["device_id"], "rubise_profile_id": "other-profile"}, ["webhook-1"]),
            ({"rubise_mobile_device_id": device["device_id"], "rubise_profile_id": "profile-1"}, ["old-registration"]),
            ({}, ["webhook-1"]),
        ):
            record = self.storage.data["notifications"]["history"]["records"][0]
            record["receipt_device_aliases"] = aliases
            self.storage.data["notifications"]["devices"] = {"notify-target": target}
            with self.assertRaisesRegex(protocol_module.MobileProtocolError, "receipt_target_mismatch"):
                await receipt_module.async_record_mobile_notification_receipt(
                    self.hass, self.storage, self.devices, self.message(), "ha-user-1"
                )
            self.assertEqual("unverified", receipt_module.mobile_notification_delivery_status(
                self.storage, self.devices, profile_id="profile-1",
                ha_user_id="ha-user-1", delivery_id="delivery-1",
            )["status"])


if __name__ == "__main__":
    unittest.main()
