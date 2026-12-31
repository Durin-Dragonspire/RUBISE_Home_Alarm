"""Owner setup transactional and isolation regression tests."""
import asyncio
import copy
import importlib
import json
import sys
import types
import unittest
from pathlib import Path
from unittest.mock import patch

PACKAGE = "_mobile_setup_test"
package = types.ModuleType(PACKAGE)
package.__path__ = [str((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm"))]
sys.modules[PACKAGE] = package
module = importlib.import_module(f"{PACKAGE}.mobile_setup")


class Storage:
    def __init__(self):
        self._persistence_lock = asyncio.Lock()
        self.fail = False
        self.data = {"notifications": {"devices": {"target": {
            "rubise_mobile_device_id": "phone", "enabled": True,
            "settings": {"language": "en", "notification_mode": "vibrate"},
        }}, "groups": {"all": [], "security_admin": [], "private": []}}}

    async def _save_system_restore_state_locked(self, **kwargs):
        if self.fail:
            raise OSError("disk full")
        self.saved = copy.deepcopy(self.data)


class Devices:
    def __init__(self):
        self.record = {"device_id": "phone", "assigned_user_id": "alice", "status": "active",
                       "usage_profile": "personal", "security_epoch": 1, "native_target_id": "target"}
        self.data = {"devices": {"phone": self.record}}

    def require_for_connection(self, profile_id, ha_user_id):
        if (profile_id, ha_user_id) != ("profile", "ha"):
            raise module.MobileSetupError("permission_denied")
        return copy.deepcopy(self.record)


class SetupFixture(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.storage, self.devices = Storage(), Devices()
        self.principal = types.SimpleNamespace(profile_id="profile", ha_user_id="ha", user_id="alice",
                                               scope="personal", device_id="phone")
        self.now = 100000
        self.service = module.MobileSetupService(self.storage, self.devices, clock=lambda: self.now,
                                                normalize=lambda value: value,
                                                readiness=lambda *a, **k: {"ready": False},
                                                subscriptions=lambda storage, target_id: self.rows)
        self.rows = []

    def authorize(self):
        return self.principal

    def save_request(self, **configuration):
        current = self.service.read(self.principal)
        return {"operation": "save", "request_id": "save", "expected_revision": current["revision"],
                "security_epoch": 1, "configuration": configuration}

    async def create(self, request_id="create"):
        return await self.service.mutate(self.authorize, {"operation": "create_group", "request_id": request_id,
                                                         "security_epoch": 1, "label": "Family"})


class SetupTests(SetupFixture):
    async def test_android_recommendation_uses_vibration_without_mutating_saved_choices(self):
        self.devices.record["platform"] = "android"
        self.devices.record["notification_setup_defaults_eligible"] = True
        settings = self.storage.data["notifications"]["devices"]["target"]["settings"]
        settings["severity_modes"] = {"critical": "sound", "emergency": "sound"}
        before = copy.deepcopy(self.storage.data)
        recommended = self.service.read(self.principal)["recommended_defaults"]["configuration"]["settings"]
        self.assertEqual(recommended["severity_modes"], {key: "vibrate" for key in ("info", "warning", "critical", "emergency")})
        self.assertEqual(recommended["alarm_presentation"]["sound"], "default")
        self.assertEqual(self.storage.data, before)
    async def test_recommendations_are_read_only_and_policy_aware(self):
        self.devices.record["notification_setup_defaults_eligible"] = True
        self.rows = [
            {"key": "alarm_triggered", "changeable": True, "targeted": False},
            {"key": "sos_triggered", "changeable": False, "targeted": False},
            {"key": "entry_delay_started", "changeable": False, "targeted": True, "locked": True},
            {"key": "alarm_armed", "changeable": True, "targeted": True},
            {"key": "failed_pin", "changeable": False, "targeted": True, "locked": True},
        ]
        before = copy.deepcopy(self.storage.data)
        recommendation = self.service.read(self.principal)["recommended_defaults"]
        self.assertTrue(recommendation["eligible"])
        config = recommendation["configuration"]
        self.assertTrue(config["enabled"])
        self.assertEqual({"alarm_triggered": True, "alarm_armed": True}, config["settings"]["subscriptions"])
        self.assertEqual({"info": "silent", "warning": "vibrate", "critical": "sound", "emergency": "sound"},
                         config["settings"]["severity_modes"])
        self.assertEqual(before, self.storage.data)

    async def test_readback_says_whether_the_household_sos_feature_is_on(self):
        # The phone stops warning about missing SOS recipients only when it is
        # told SOS itself is off; anything unclear must read as on.
        read = self.service.read(self.principal)
        self.assertIs(read["capabilities"]["sos_feature_state_v1"], True)
        self.assertIs(read["sos_feature_enabled"], False)
        for stored, expected in (({"enabled": True}, True), ({"enabled": False}, False),
                                 ({"enabled": "true"}, False), ({}, False), ("broken", False)):
            self.storage.data["security"] = {"sos": stored}
            self.assertIs(self.service.read(self.principal)["sos_feature_enabled"], expected, stored)
        self.storage.data["security"] = {"sos": {"enabled": True}}
        before = copy.deepcopy(self.storage.data)
        self.service.read(self.principal)
        self.assertEqual(before, self.storage.data)

    async def test_new_types_are_listed_apart_so_older_apps_keep_their_list(self):
        self.rows = [
            {"key": "alarm_armed", "changeable": True, "targeted": True},
            {"key": "phone_departure_armed", "changeable": True, "targeted": True},
            {"key": "notification_action_confirmation", "changeable": True, "targeted": True},
        ]
        read = self.service.read(self.principal)
        self.assertEqual(["alarm_armed"], [row["key"] for row in read["subscriptions"]])
        self.assertEqual(["phone_departure_armed", "notification_action_confirmation"],
                         [row["key"] for row in read["direct_subscriptions"]])

    async def test_recommended_defaults_return_new_types_to_on(self):
        self.devices.record["notification_setup_defaults_eligible"] = True
        settings = self.storage.data["notifications"]["devices"]["target"]["settings"]
        settings["subscriptions"] = {"phone_departure_armed": False}
        self.rows = [{"key": "alarm_armed", "changeable": True, "targeted": True},
                     {"key": "phone_departure_armed", "changeable": True, "targeted": True}]
        recommended = self.service.read(self.principal)["recommended_defaults"]["configuration"]
        self.assertEqual({"alarm_armed": True}, recommended["settings"]["subscriptions"])

    async def test_legacy_explicit_and_completed_devices_are_not_defaulted(self):
        self.assertFalse(self.service.read(self.principal)["recommended_defaults"]["eligible"])
        self.devices.record["notification_setup_defaults_eligible"] = True
        target = self.storage.data["notifications"]["devices"]["target"]
        target["settings_meta"] = {"enabled": {"v": 1, "by": "panel", "at": self.now}}
        self.assertFalse(self.service.read(self.principal)["recommended_defaults"]["eligible"])
        target.pop("settings_meta")
        await self.service.mutate(self.authorize, self.save_request(enabled=False))
        self.assertFalse(self.devices.record["notification_setup_defaults_eligible"])
        self.assertFalse(self.service.read(self.principal)["recommended_defaults"]["eligible"])

    async def test_recommendations_save_and_reopen_preserve_routing_choices(self):
        self.devices.record["device_name"] = "Phone"
        self.devices.record["notification_setup_defaults_eligible"] = True
        self.rows = [{"key": "alarm_triggered", "changeable": True, "targeted": False},
                     {"key": "alarm_armed", "changeable": True, "targeted": True}]
        recommended = self.service.read(self.principal)["recommended_defaults"]["configuration"]
        await self.service.mutate(self.authorize, self.save_request(**recommended))
        saved = self.storage.saved["notifications"]["devices"]["target"]
        self.assertTrue(saved["enabled"])
        self.assertEqual({"alarm_triggered": True, "alarm_armed": True}, saved["settings"]["subscriptions"])
        self.assertEqual([], self.storage.saved["notifications"]["groups"]["all"])

    async def test_policy_change_rejects_whole_save_before_acknowledgment(self):
        self.rows = [{"key": "alarm_triggered", "changeable": True, "targeted": False}]
        recommended = self.service.read(self.principal)["recommended_defaults"]["configuration"]
        request = self.save_request(**recommended)
        self.rows[0]["changeable"] = False
        before = copy.deepcopy(self.storage.data)
        with self.assertRaisesRegex(module.MobileSetupError, "setup_subscription_policy_changed"):
            await self.service.mutate(self.authorize, request)
        self.assertEqual(before, self.storage.data)
        self.assertNotIn("mobile_setup_completed_at", self.devices.record)

    async def test_locked_opt_out_is_rejected_but_unchanged_legacy_choice_survives(self):
        self.rows = [{"key": "alarm_triggered", "changeable": False, "targeted": True, "locked": True}]
        with self.assertRaisesRegex(module.MobileSetupError, "setup_subscription_policy_changed"):
            await self.service.mutate(self.authorize, self.save_request(settings={"subscriptions": {"alarm_triggered": False}}))
        self.storage.data["notifications"]["devices"]["target"]["settings"]["subscriptions"] = {"alarm_triggered": False}
        await self.service.mutate(self.authorize, self.save_request(enabled=True))

    async def test_save_never_grants_security_authority(self):
        result = await self.service.mutate(self.authorize, self.save_request(name="My phone", enabled=False))
        self.assertEqual("saved", result["status"])
        self.assertEqual(1, self.devices.record["security_epoch"])
        current = self.service.read(self.principal)
        self.assertTrue(current["completed"])
        self.assertFalse(current["readiness"]["protected_actions"]["ready"])
        self.assertEqual("disabled", current["readiness"]["notifications"])

    async def test_owner_can_choose_how_a_triggered_alarm_looks(self):
        current = self.service.read(self.principal)
        self.assertEqual("notification", current["alarm_presentation_defaults"]["style"])
        choice = {"style": "full_screen", "sound": "alarm", "repeat_sound": True}
        await self.service.mutate(self.authorize, self.save_request(settings={"alarm_presentation": choice}))
        settings = self.storage.data["notifications"]["devices"]["target"]["settings"]
        self.assertEqual(choice, settings["alarm_presentation"])
        self.assertEqual(choice, self.service.read(self.principal)["configuration"]["settings"]["alarm_presentation"])

    async def test_alarm_panel_defaults_to_full_screen_siren(self):
        self.devices.record.update(usage_profile="shared_alarm_interface",
                                   approved_usage_profile="shared_alarm_interface")
        panel = types.SimpleNamespace(profile_id="profile", ha_user_id="ha", user_id="",
                                      scope="shared_terminal", device_id="phone")
        defaults = self.service.read(panel)["alarm_presentation_defaults"]
        self.assertEqual(("full_screen", "alarm"), (defaults["style"], defaults["sound"]))

    async def test_protected_fields_and_bad_types_rejected(self):
        for value in ({"assigned_user_id": "bob"}, {"enabled": 1},
                      {"settings": {"platform_override": "ios"}}, {"settings": {"allow_volume_override": True}}):
            with self.assertRaises(module.MobileSetupError):
                await self.service.mutate(self.authorize, self.save_request(**value))

    async def test_stale_panel_edit_rejected(self):
        request = self.save_request(enabled=False)
        self.storage.data["notifications"]["devices"]["target"]["settings"]["language"] = "pt-PT"
        with self.assertRaisesRegex(module.MobileSetupError, "setup_revision_conflict"):
            await self.service.mutate(self.authorize, request)

    async def test_follow_app_language_is_resolved_and_persisted(self):
        await self.service.mutate(
            self.authorize,
            self.save_request(settings={
                "language_mode": "follow_app",
                "observed_device_locale": "pt-BR",
            }),
        )
        settings = self.storage.data["notifications"]["devices"]["target"]["settings"]
        self.assertEqual("follow_app", settings["language_mode"])
        self.assertEqual("pt-BR", settings["resolved_language"])
        self.assertEqual("pt-BR", settings["language"])
        self.assertEqual(2, settings["language_schema_version"])

    async def test_follow_app_uses_effective_app_language_not_os_locale(self):
        await self.service.mutate(
            self.authorize,
            self.save_request(settings={
                "language_mode": "follow_app",
                "observed_device_locale": "pt-BR",
                "resolved_language": "fr",
            }),
        )
        settings = self.storage.data["notifications"]["devices"]["target"]["settings"]
        self.assertEqual("pt-BR", settings["observed_device_locale"])
        self.assertEqual("fr", settings["resolved_language"])
        self.assertEqual("fr", settings["language"])

    async def test_explicit_mobile_language_excludes_novelty_catalogs(self):
        with self.assertRaisesRegex(module.MobileSetupError, "invalid_notification_settings"):
            await self.service.mutate(
                self.authorize,
                self.save_request(settings={
                    "language_mode": "explicit",
                    "language_explicit": "x-pirate",
                    "language": "x-pirate",
                }),
            )

    async def test_existing_novelty_language_is_preserved_until_changed(self):
        settings = self.storage.data["notifications"]["devices"]["target"]["settings"]
        settings["language"] = "x-pirate"
        await self.service.mutate(
            self.authorize,
            self.save_request(settings={
                "language_mode": "explicit",
                "language_explicit": "x-pirate",
                "language": "x-pirate",
            }),
        )
        committed = self.storage.data["notifications"]["devices"]["target"]["settings"]
        self.assertEqual("x-pirate", committed["language"])
        self.assertEqual("explicit", committed["language_mode"])

    async def test_legacy_language_save_migrates_as_explicit(self):
        await self.service.mutate(
            self.authorize,
            self.save_request(settings={"language": "fr"}),
        )
        settings = self.storage.data["notifications"]["devices"]["target"]["settings"]
        self.assertEqual("explicit", settings["language_mode"])
        self.assertEqual("fr", settings["language_explicit"])
        self.assertEqual("fr", settings["resolved_language"])

    async def test_storage_failure_rolls_back_completion_receipt_and_target(self):
        before = copy.deepcopy(self.storage.data)
        record = copy.deepcopy(self.devices.record)
        self.storage.fail = True
        with self.assertRaises(OSError):
            await self.service.mutate(self.authorize, self.save_request(enabled=False))
        self.assertEqual(before, self.storage.data)
        self.assertEqual(record, self.devices.record)

    async def test_duplicate_create_and_conflicting_reuse(self):
        first = await self.create()
        self.assertEqual(first, await self.create())
        self.assertEqual(4, first["setup"]["group_creations_remaining"])
        self.assertEqual(first["group_id"], first["setup"]["groups"][1]["id"])
        self.assertEqual(1, self.service._used(self.storage.data["notifications"], "alice"))
        metadata = self.storage.data["notifications"]["group_metadata"][first["group_id"]]
        self.assertEqual("alice", metadata["created_by"])
        self.assertEqual("phone", metadata["created_by_device_id"])
        self.assertEqual("profile", metadata["created_by_profile_id"])
        with self.assertRaisesRegex(module.MobileSetupError, "setup_request_conflict"):
            await self.service.mutate(self.authorize, {"operation": "create_group", "request_id": "create",
                                                     "security_epoch": 1, "label": "Changed"})

    async def test_blank_group_name_is_rejected_before_quota_or_persistence(self):
        before = copy.deepcopy(self.storage.data)
        for label in (None, "", "   "):
            with self.assertRaisesRegex(module.MobileSetupError, "invalid_setup_text"):
                await self.service.mutate(self.authorize, {
                    "operation": "create_group", "request_id": f"blank-{label!r}",
                    "security_epoch": 1, "label": label,
                })
        self.assertEqual(before, self.storage.data)
        self.assertEqual(0, self.service._used(
            self.storage.data["notifications"], "alice"
        ))

    async def test_blank_group_name_does_not_change_exhausted_quota(self):
        for index in range(5):
            await self.create(f"quota-{index}")
        before = copy.deepcopy(self.storage.data)
        with self.assertRaisesRegex(module.MobileSetupError, "invalid_setup_text"):
            await self.service.mutate(self.authorize, {
                "operation": "create_group", "request_id": "blank-at-limit",
                "security_epoch": 1, "label": "  ",
            })
        self.assertEqual(before, self.storage.data)
        self.assertEqual(5, self.service._used(
            self.storage.data["notifications"], "alice"
        ))

    async def test_group_quota_serializes_concurrent_requests_and_expires(self):
        results = await asyncio.gather(*(self.create(str(i)) for i in range(8)), return_exceptions=True)
        self.assertEqual(5, sum(isinstance(item, dict) for item in results))
        self.now += 86400
        await self.create("tomorrow")

    async def test_group_quota_is_profile_user_wide_across_owned_devices(self):
        for i in range(4):
            await self.create(f"first-{i}")
        second = {
            "device_id": "tablet", "assigned_user_id": "alice", "status": "active",
            "usage_profile": "personal", "security_epoch": 2,
            "native_target_id": "target-two",
        }
        self.devices.record = second
        self.devices.data["devices"]["tablet"] = second
        self.storage.data["notifications"]["devices"]["target-two"] = {
            "rubise_mobile_device_id": "tablet", "enabled": True,
            "settings": {"language": "en", "notification_mode": "vibrate"},
        }
        principal = types.SimpleNamespace(
            profile_id="profile", ha_user_id="ha", user_id="alice",
            scope="personal", device_id="tablet",
        )
        request = {
            "operation": "create_group", "request_id": "tablet-five",
            "security_epoch": 2, "expected_device_id": "tablet",
            "expected_user_id": "alice", "label": "Tablet",
        }
        await self.service.mutate(lambda: principal, request)
        with self.assertRaisesRegex(module.MobileSetupError, "setup_group_limit_reached"):
            await self.service.mutate(
                lambda: principal, dict(request, request_id="tablet-six")
            )

    async def test_failed_group_persistence_rolls_back_group_quota_and_receipt(self):
        before = copy.deepcopy(self.storage.data)
        self.storage.fail = True
        with self.assertRaises(OSError):
            await self.create("failed-create")
        self.assertEqual(before, self.storage.data)
        self.storage.fail = False
        await self.create("failed-create")
        self.assertEqual(1, self.service._used(self.storage.data["notifications"], "alice"))

    async def test_quota_survives_service_restart_and_group_deletion(self):
        for i in range(5):
            result = await self.create(str(i))
            self.storage.data["notifications"]["groups"].pop(result["group_id"])
        service = module.MobileSetupService(self.storage, self.devices, clock=lambda: self.now,
                                            subscriptions=lambda storage, target_id: [])
        with self.assertRaisesRegex(module.MobileSetupError, "setup_group_limit_reached"):
            await service.mutate(self.authorize, {"operation": "create_group", "request_id": "six",
                                                 "security_epoch": 1, "label": "Family"})

    async def test_reserved_and_restricted_groups_not_disclosed_or_joinable(self):
        groups = self.service.read(self.principal)["groups"]
        self.assertEqual(["all"], [row["id"] for row in groups])
        self.assertTrue(groups[0]["automatic"])
        for key in ("all", "security_admin", "private"):
            with self.assertRaisesRegex(module.MobileSetupError, "setup_group_unavailable"):
                await self.service.mutate(self.authorize, {"operation": "join_group", "request_id": key,
                                                         "security_epoch": 1, "group_id": key})

    async def test_group_membership_changes_only_current_target(self):
        result = await self.create()
        self.storage.data["notifications"]["groups"][result["group_id"]].append("other")
        row = next(
            item for item in self.service.read(self.principal)["groups"]
            if item["id"] == result["group_id"]
        )
        self.assertNotIn("members", row)
        await self.service.mutate(self.authorize, {"operation": "leave_group", "request_id": "leave",
            "security_epoch": 1, "group_id": row["id"], "expected_revision": row["revision"]})
        self.assertEqual(["other"], self.storage.data["notifications"]["groups"][row["id"]])

    async def test_roles_owner_and_epoch_are_rechecked(self):
        request = self.save_request(enabled=False)
        for field, value in (("assigned_user_id", "bob"), ("status", "revoked"),
                             ("usage_profile", "shared_alarm_interface"), ("security_epoch", 2)):
            old = self.devices.record[field]
            self.devices.record[field] = value
            with self.assertRaises(module.MobileSetupError):
                await self.service.mutate(self.authorize, request)
            self.devices.record[field] = old
        self.devices.record["usage_profile"] = "notification_only"
        await self.service.mutate(self.authorize, request)

    async def test_reviewed_identity_cannot_be_reused_on_another_device(self):
        for field in ("expected_user_id", "expected_device_id"):
            request = self.save_request(enabled=False)
            request[field] = "other"
            with self.assertRaisesRegex(module.MobileSetupError, "setup_session_changed"):
                await self.service.mutate(self.authorize, request)

    async def test_existing_devices_are_not_forced_into_onboarding(self):
        self.assertFalse(self.service.read(self.principal)["onboarding_required"])
        self.devices.record["mobile_setup_required"] = True
        self.assertTrue(self.service.read(self.principal)["onboarding_required"])
        await self.service.mutate(self.authorize, self.save_request(enabled=True))
        self.assertFalse(self.service.read(self.principal)["onboarding_required"])

    async def test_approved_shared_panel_can_only_complete_its_local_setup(self):
        self.devices.record.update({
            "assigned_user_id": None,
            "usage_profile": "shared_alarm_interface",
            "approved_usage_profile": "shared_alarm_interface",
            "mobile_setup_required": True,
        })
        principal = types.SimpleNamespace(
            profile_id="profile", ha_user_id="ha", user_id="",
            scope="shared_terminal", device_id="phone",
        )
        current = self.service.read(principal)
        self.assertFalse(current["configuration_editable"])
        self.assertTrue(current["language_editable"])
        self.assertEqual([], current["groups"])
        settings = dict(current["configuration"]["settings"])
        settings.update({
            "language_mode": "follow_app",
            "observed_device_locale": "fr-FR",
            "resolved_language": "fr",
            "language": "fr",
        })
        await self.service.mutate(lambda: principal, {
            "operation": "save_language", "request_id": "shared-language",
            "security_epoch": 1, "expected_device_id": "phone",
            "expected_user_id": "", "expected_revision": current["revision"],
            "configuration": {"settings": {
                key: value for key, value in settings.items()
                if key in {
                    "language", "language_schema_version", "language_mode",
                    "language_explicit", "observed_device_locale",
                    "resolved_language",
                }
            }},
        })
        self.assertEqual(
            "fr",
            self.storage.data["notifications"]["devices"]["target"]["settings"]["language"],
        )
        current = self.service.read(principal)
        request = {
            "operation": "complete_shared", "request_id": "shared-complete",
            "security_epoch": 1, "expected_device_id": "phone",
            "expected_user_id": "", "expected_revision": current["revision"],
        }
        result = await self.service.mutate(lambda: principal, request)
        self.assertEqual("saved", result["status"])
        self.assertFalse(self.service.read(principal)["onboarding_required"])
        for operation in ("save", "create_group", "join_group", "leave_group"):
            rejected = dict(request, operation=operation, request_id=f"shared-{operation}")
            with self.assertRaisesRegex(module.MobileSetupError, "setup_owner_required"):
                await self.service.mutate(lambda: principal, rejected)

    async def test_unapproved_or_personal_principal_cannot_use_shared_completion(self):
        current = self.service.read(self.principal)
        request = {
            "operation": "complete_shared", "request_id": "not-shared",
            "security_epoch": 1, "expected_device_id": "phone",
            "expected_user_id": "alice", "expected_revision": current["revision"],
        }
        with self.assertRaisesRegex(module.MobileSetupError, "invalid_setup_operation"):
            await self.service.mutate(self.authorize, request)
        self.devices.record.update({
            "assigned_user_id": None,
            "usage_profile": "shared_alarm_interface",
            "approved_usage_profile": "personal",
        })
        shared = types.SimpleNamespace(
            profile_id="profile", ha_user_id="ha", user_id="",
            scope="shared_terminal", device_id="phone",
        )
        with self.assertRaisesRegex(module.MobileSetupError, "setup_owner_required"):
            self.service.read(shared)


class PatchTests(SetupFixture):
    """Per-setting sync: each change applies on its own and the latest wins."""

    def patch(self, *changes, request_id="patch", complete=None):
        request = {"operation": "patch", "request_id": request_id, "security_epoch": 1,
                   "changes": [dict(change) for change in changes]}
        if complete is not None:
            request["complete"] = complete
        return self.service.mutate(self.authorize, request)

    @property
    def target(self):
        return self.storage.data["notifications"]["devices"]["target"]

    async def test_each_change_applies_and_is_versioned(self):
        result = await self.patch({"path": "severity_modes.critical", "value": "sound", "base_version": 0},
                                  {"path": "enabled", "value": False, "base_version": 0},
                                  {"path": "name", "value": "Kitchen phone"})
        self.assertEqual([row["outcome"] for row in result["results"]], ["applied"] * 3)
        self.assertEqual(self.target["settings"]["severity_modes"], {"critical": "sound"})
        self.assertFalse(self.target["enabled"])
        self.assertEqual(self.devices.record["device_name"], "Kitchen phone")
        setup = result["setup"]
        self.assertEqual(setup["settings_seq"], 3)
        self.assertEqual(setup["field_versions"]["severity_modes.critical"], 1)
        self.assertTrue(setup["capabilities"]["patch_v1"])
        # A patch does not finish setup unless asked to.
        self.assertFalse(setup["completed"])
        done = await self.patch({"path": "notification_mode", "value": "sound"}, request_id="p2", complete=True)
        self.assertTrue(done["setup"]["completed"])

    async def test_the_latest_edit_wins(self):
        # The panel changed this setting at "now" (version 1).
        self.target["settings_meta"] = {"notification_mode": {"v": 1, "at": self.now, "by": "panel"}}
        older = await self.patch({"path": "notification_mode", "value": "silent", "base_version": 0,
                                  "age_ms": 60_000}, request_id="old")
        self.assertEqual(older["results"][0]["outcome"], "superseded")
        self.assertEqual(older["results"][0]["value"], "vibrate")
        self.now += 10
        newer = await self.patch({"path": "notification_mode", "value": "silent", "base_version": 0,
                                  "age_ms": 1_000}, request_id="new")
        self.assertEqual(newer["results"][0]["outcome"], "applied")
        self.assertEqual(self.target["settings"]["notification_mode"], "silent")
        # A phone that saw the latest version always applies.
        seen = await self.patch({"path": "notification_mode", "value": "sound", "base_version": 2,
                                 "age_ms": 999_999_999}, request_id="seen")
        self.assertEqual(seen["results"][0]["outcome"], "applied")

    async def test_a_wrong_phone_clock_cannot_win_forever(self):
        self.target["settings_meta"] = {"notification_mode": {"v": 3, "at": self.now, "by": "panel"}}
        # A negative age (clock set back) counts as "just now", not the future.
        self.now += 1
        result = await self.patch({"path": "notification_mode", "value": "silent", "base_version": 1,
                                   "age_ms": -86_400_000})
        self.assertEqual(result["results"][0]["outcome"], "applied")
        self.assertEqual(self.target["settings_meta"]["notification_mode"]["at"], self.now)

    async def test_retry_gets_the_same_answer_and_changed_retry_conflicts(self):
        first = await self.patch({"path": "notification_mode", "value": "sound"})
        again = await self.patch({"path": "notification_mode", "value": "sound"})
        self.assertEqual(first["results"], again["results"])
        self.assertEqual(self.target["settings_seq"], 1)
        with self.assertRaisesRegex(module.MobileSetupError, "setup_request_conflict"):
            await self.patch({"path": "notification_mode", "value": "silent"})

    async def test_receipts_expire_after_a_week(self):
        await self.patch({"path": "notification_mode", "value": "sound"})
        self.now += 8 * 86400
        await self.patch({"path": "notification_mode", "value": "silent"}, request_id="later")
        receipts = self.storage.data["notifications"]["mobile_setup"]["receipts"]
        self.assertEqual(len(receipts), 1)

    async def test_one_phone_keeps_only_its_newest_receipts(self):
        receipts = self.storage.data["notifications"].setdefault(
            "mobile_setup", {"schema_version": 1}).setdefault("receipts", {})
        other = json.dumps(["someone-else", "other-device", "keep"])
        receipts[other] = {"digest": "x", "result": {"status": "saved"}, "at": self.now}
        with patch.object(module, "RECEIPTS_PER_DEVICE", 3):
            for index in range(5):
                self.now += 1
                await self.patch({"path": "notification_mode",
                                  "value": ["sound", "silent"][index % 2]},
                                 request_id=f"r{index}")
        receipts = self.storage.data["notifications"]["mobile_setup"]["receipts"]
        own = sorted(json.loads(key)[2] for key in receipts if key != other)
        self.assertEqual(own, ["r2", "r3", "r4"])
        self.assertIn(other, receipts)

    async def test_invalid_locked_and_restricted_changes_are_reported(self):
        self.rows = [
            {"key": "alarm_triggered", "targeted": True, "locked": True, "changeable": False},
            {"key": "failed_pin", "targeted": False, "locked": False, "changeable": False},
            {"key": "alarm_armed", "targeted": True, "locked": False, "changeable": True},
        ]
        result = await self.patch({"path": "assigned_user_id", "value": "bob"},
                                  {"path": "subscriptions.alarm_triggered", "value": False},
                                  {"path": "subscriptions.failed_pin", "value": True},
                                  {"path": "subscriptions.alarm_armed", "value": False},
                                  {"path": "enabled", "value": "yes"})
        self.assertEqual([row["outcome"] for row in result["results"]],
                         ["invalid", "locked", "restricted", "applied", "invalid"])
        self.assertEqual(self.target["settings"]["subscriptions"], {"alarm_armed": False})
        await self.patch({"path": "subscriptions.alarm_armed", "value": None}, request_id="reset")
        self.assertNotIn("subscriptions", self.target["settings"])

    async def test_alarm_panel_may_only_change_its_language(self):
        self.devices.record.update(usage_profile="shared_alarm_interface",
                                   approved_usage_profile="shared_alarm_interface")
        self.principal = types.SimpleNamespace(profile_id="profile", ha_user_id="ha", user_id="",
                                               scope="shared_terminal", device_id="phone")
        with self.assertRaisesRegex(module.MobileSetupError, "setup_owner_required"):
            await self.patch({"path": "notification_mode", "value": "sound"})

    async def test_full_save_stamps_what_it_changed(self):
        await self.service.mutate(self.authorize, self.save_request(settings={"notification_mode": "sound"}))
        self.assertEqual(self.target["settings_meta"]["notification_mode"]["by"], "phone")
        self.assertNotIn("language", self.target["settings_meta"])
