from __future__ import annotations

import asyncio
import base64
import copy
import importlib
import unittest
from types import SimpleNamespace

from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec

from tests.test_profile_auth import auth, Store, Storage

mobile = importlib.import_module(auth.__package__ + ".mobile_device_manager")
reenrollment = importlib.import_module(auth.__package__ + ".mobile_reenrollment")


class Configuration(Storage):
    def __init__(self):
        super().__init__()
        self.disk = None
        self.fail = False
        self.writes = 0
        self._config_transaction_lock = asyncio.Lock()

    async def save(self, **kwargs):
        if self.fail:
            raise OSError("configuration unavailable")
        self.disk = copy.deepcopy(self.data)
        self.writes += 1

    def append_config_audit(self, **kwargs):
        self.data.setdefault("audit_log", []).append(copy.deepcopy(kwargs))
        self.data.setdefault("_history_projection_outbox", []).append(copy.deepcopy(kwargs))


class ReenrollmentTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.now = 2_000_000_000.
        self.storage = await asyncio.to_thread(Configuration)
        self.devices = mobile.MobileDeviceManager(SimpleNamespace(data={}), self.storage)
        self.store = Store()
        self.authority = auth.ProfileAuthAuthority(self.storage, self.devices, self.store, clock=lambda: self.now)
        await self.authority.async_load()
        self.service = self.authority.reenrollment
        self.key = ec.generate_private_key(ec.SECP256R1())
        self.key_record = {"algorithm": "ES256_DER", "hardware_backed": False,
                           "authentication_required": False,
                           "public_key": base64.b64encode(self.key.public_key().public_bytes(
                               serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo)).decode()}
        old = await self.devices.async_register_pending(
            profile_id="old-profile", ha_user_id="ha", installation_id="installation",
            platform="android", app_version="1", device_name="Phone", ha_registration_id="old-webhook")
        self.old = self.devices.data["devices"][old["device_id"]]
        self.old.update(assigned_user_id="alice", status="active", native_target_id="old-target",
                        location_reporting={"mode": "balanced", "interval_minutes": 5})
        self.storage.data["notifications"] = {"devices": {"old-target": {
            "enabled": True, "settings": {"language": "de", "allow_volume_override": True},
            "lifecycle_state": "excluded"}},
            "groups": {"owned": ["old-target"], "security_admin": ["old-target"], "private": ["old-target"]},
            "group_metadata": {"owned": {"self_join": True}, "private": {"self_join": False}}}
        self.storage.data["device_sensor_alerts"] = {"rules": {"alert": {
            "id": "alert", "name": "Battery", "enabled": True, "owner_device_id": old["device_id"], "revision": 1}}}
        self.storage.data["sensor_manager"] = {"recipes": {"smart_arm_triggers": {
            "location_aware_arming": {"enabled": True, "profiles": [{
                "id": "departure", "enabled": True, "owner_device_id": old["device_id"], "revision": 1,
                "notification_target": {"devices": ["old-target"], "groups": []}, "quick_arm_device_id": "old-target"}]}}}}
        self.active_source = copy.deepcopy(self.old)
        self.devices._set_status_in_memory(old["device_id"], "revoked")
        await self.storage.save()
        self.request = dict(ha_user_id="ha", request_id="request", profile_id="new-profile",
                            installation_id="installation", platform="android", app_version="2",
                            device_name="Phone", ha_registration_id="new-webhook", key=self.key_record,
                            identity_key=self.key_record)

    async def execute(self, operation, payload=None, **overrides):
        payload = payload or {}
        context = {"ha_user_id": "ha", "request_id": "request"}
        challenge = await self.service.challenge(**context, operation=operation, payload=payload)
        signature = self.key.sign(base64.b64decode(challenge["challenge"]), ec.ECDSA(hashes.SHA256()))
        return await self.service.execute(**context, operation=operation, payload=payload,
                                          authorization={"challenge_id": challenge["challenge_id"],
                                                         "signature": base64.b64encode(signature).decode()}, **overrides)

    async def authenticate(self):
        await self.service.begin(**self.request)
        return await self.execute("authenticate", {"user_id": "alice", "credential": "123456"})

    async def activate_source(self):
        self.old.clear()
        self.old.update(copy.deepcopy(self.active_source), device_anchor_key=copy.deepcopy(self.key_record))
        self.devices.data["tombstones"].pop(self.old["device_id"], None)
        self.storage.data["notifications"]["devices"]["old-target"].update(
            lifecycle_state="active", rubise_profile_id="old-profile", rubise_mobile_device_id=self.old["device_id"],
            companion_security={"assigned_user_id": "alice", "usage_profile": "personal", "secure_action_enabled": True})
        self.request["replace_active"] = True
        await self.storage.save()

    async def test_unanswered_enrollment_does_not_block_another_phones_challenges(self):
        other = await self.devices.async_register_pending(
            profile_id="other", ha_user_id="ha2", installation_id="installation-2",
            platform="android", app_version="1", device_name="Other", ha_registration_id="other-webhook")
        self.devices.data["devices"][other["device_id"]].update(
            device_anchor_key=self.key_record, assigned_user_id="bob", status="active")
        context = dict(profile_id="other", ha_user_id="ha2", installation_id="installation-2")
        await self.service.begin(**self.request)
        challenge = dict(ha_user_id="ha", request_id="request", operation="authenticate",
                         payload={"user_id": "alice", "credential": "123456"})
        await self.service.challenge(**challenge)
        self.authority.challenge(**context, operation="notification_catchup", user_id="bob")
        # Sign-in challenges do not use up the enrollment limit, or the reverse.
        for _ in range(127):
            await self.service.challenge(**challenge)
        with self.assertRaisesRegex(auth.ProfileAuthError, "reenrollment_capacity"):
            await self.service.challenge(**challenge)
        self.authority.challenge(**context, operation="login", user_id="bob")

    async def test_active_collision_offers_review_without_registering_or_revoking(self):
        await self.activate_source()
        metadata = {key: self.request[key] for key in ("profile_id", "ha_user_id", "installation_id",
                    "platform", "app_version", "device_name", "ha_registration_id")}
        before = copy.deepcopy(self.storage.data)
        with self.assertRaisesRegex(mobile.MobileDeviceError, "installation_replacement_required"):
            await self.devices.async_discover_registration(**metadata)
        with self.assertRaisesRegex(mobile.MobileDeviceError, "installation_already_registered"):
            await self.devices.async_register_pending(**metadata)
        self.assertEqual(before, self.storage.data)
        preview = await self.authenticate()
        self.assertTrue(preview["can_accept"])
        self.assertEqual(preview["revision"], (await self.execute("preview"))["revision"])
        self.assertEqual(before, self.storage.data)
        self.assertEqual({}, self.store.saved["sessions"])

    async def test_active_replacement_needs_explicit_opt_in_and_exact_owner(self):
        await self.activate_source()
        with self.assertRaisesRegex(mobile.MobileDeviceError, "installation_already_registered"):
            await self.service.begin(**{**self.request, "replace_active": False})
        for flag in (1, "true", None):
            with self.assertRaisesRegex(mobile.MobileDeviceError, "invalid_reenrollment_request"):
                await self.service.begin(**{**self.request, "replace_active": flag})
        await self.service.begin(**self.request)
        with self.assertRaisesRegex(mobile.MobileDeviceError, "profile_authentication_failed"):
            await self.execute("authenticate", {"user_id": "bob", "credential": "654321"})
        self.assertEqual("active", self.old["status"])
        self.assertIsNone(self.devices.get_by_profile("new-profile"))

    async def test_active_accept_revokes_and_transfers_in_one_commit(self):
        self.active_source["mobile_setup_completed_at"] = 1.0  # the reviewed phone finished setup
        await self.activate_source()
        preview = await self.authenticate()
        writes = self.storage.writes
        result = await self.execute("commit", {"choice": "accept", "revision": preview["revision"]})
        self.assertEqual(writes + 1, self.storage.writes)
        record = self.devices.get_by_profile("new-profile")
        self.assertEqual("revoked", self.old["status"])
        self.assertIsNone(self.old["device_anchor_key"])
        self.assertEqual("excluded", self.storage.data["notifications"]["devices"]["old-target"]["lifecycle_state"])
        old_target = self.storage.data["notifications"]["devices"]["old-target"]
        self.assertNotIn("rubise_profile_id", old_target)
        self.assertNotIn("rubise_mobile_device_id", old_target)
        self.assertEqual("", old_target["companion_security"]["assigned_user_id"])
        self.assertFalse(old_target["companion_security"]["secure_action_enabled"])
        self.assertEqual([], self.storage.data["notifications"]["groups"]["security_admin"])
        self.assertEqual([], self.storage.data["notifications"]["groups"]["private"])
        self.assertEqual([record["native_target_id"]], self.storage.data["notifications"]["groups"]["owned"])
        self.assertEqual(record["device_id"], reenrollment.departure_root(self.storage.data)["profiles"][0]["owner_device_id"])
        self.assertIn("departure_evidence_after", record)
        # Accepting the reviewed configuration finishes setup: the phone is not
        # sent through the guided setup again.
        self.assertTrue(record["mobile_setup_completed_at"])
        self.assertEqual("revoked", self.storage.disk["mobile_app"]["devices"][self.old["device_id"]]["status"])
        self.assertEqual(result["session"], (await self.execute("commit", {"choice": "accept", "revision": preview["revision"]}))["session"])
        self.assertEqual(writes + 1, self.storage.writes)

    async def test_accept_does_not_finish_setup_the_source_never_finished(self):
        self.active_source.pop("mobile_setup_completed_at", None)
        self.active_source["mobile_setup_required"] = True
        await self.activate_source()
        preview = await self.authenticate()
        await self.execute("commit", {"choice": "accept", "revision": preview["revision"]})
        record = self.devices.get_by_profile("new-profile")
        self.assertTrue(record["mobile_setup_required"])
        self.assertNotIn("mobile_setup_completed_at", record)

    async def test_a_finished_reenrollment_does_not_block_the_next_one(self):
        """A reinstall right after re-enrolling must not be stuck as already pending."""
        await self.activate_source()
        preview = await self.authenticate()
        await self.execute("commit", {"choice": "accept", "revision": preview["revision"]})
        started = await self.service.begin(**{**self.request, "request_id": "request-2",
                                              "profile_id": "newer-profile", "replace_active": True})
        self.assertEqual("request-2", started["request_id"])
        # The finished request is gone, so it no longer holds a slot either.
        rows = self.service._requests()
        self.assertEqual(["request-2"], list(rows))

    async def test_an_unfinished_reenrollment_still_blocks_a_second_one(self):
        await self.activate_source()
        await self.authenticate()
        with self.assertRaisesRegex(mobile.MobileDeviceError, "reenrollment_already_pending"):
            await self.service.begin(**{**self.request, "request_id": "request-2",
                                        "profile_id": "newer-profile"})

    async def test_active_fresh_does_not_transfer_or_adopt_old_rules(self):
        await self.activate_source()
        preview = await self.authenticate()
        await self.execute("commit", {"choice": "fresh", "revision": preview["revision"]})
        record = self.devices.get_by_profile("new-profile")
        self.assertEqual("revoked", self.old["status"])
        self.assertEqual([], record["reenrollment"]["rule_ids"])
        self.assertNotIn("location_reporting", record)
        # A fresh setup still walks the guided setup.
        self.assertTrue(record["mobile_setup_required"])
        self.assertNotIn("mobile_setup_completed_at", record)
        self.assertEqual(self.old["device_id"], self.storage.data["device_sensor_alerts"]["rules"]["alert"]["owner_device_id"])
        self.assertEqual({}, self.storage.data["notifications"]["devices"][record["native_target_id"]]["settings"])

    async def test_active_failure_restores_authority_and_every_detached_domain(self):
        await self.activate_source()
        self.storage.data["security"] = {"sos": {"trusted_clear_devices": ["old-target"]}}
        self.storage.data["escalation"] = {"alarm": {"targets": {"devices": ["old-target"]}}}
        await self.storage.save()
        preview = await self.authenticate()
        before = copy.deepcopy(self.storage.data)
        target = self.storage.data["notifications"]["devices"]["old-target"]
        escalation = self.storage.data["escalation"]["alarm"]["targets"]["devices"]
        self.storage.fail = True
        with self.assertRaises(OSError):
            await self.execute("commit", {"choice": "accept", "revision": preview["revision"]})
        self.assertEqual(before, self.storage.data)
        self.assertEqual(before, self.storage.disk)
        self.assertIs(self.old, self.devices.data["devices"][self.old["device_id"]])
        self.assertIs(target, self.storage.data["notifications"]["devices"]["old-target"])
        self.assertIs(escalation, self.storage.data["escalation"]["alarm"]["targets"]["devices"])

    async def test_active_review_rechecks_all_matches_roles_and_owner(self):
        await self.activate_source()
        preview = await self.authenticate()
        for field, value, code in (("assigned_user_id", "bob", "profile_authentication_failed"),
                                   ("ha_user_id", "other", "installation_already_registered"),
                                   ("status", "disabled", "device_disabled"),
                                   ("usage_profile", "shared_alarm_interface", "installation_already_registered"),
                                   ("security_epoch", 20, "revision_conflict")):
            before = self.old.get(field)
            self.old[field] = value
            with self.assertRaisesRegex(mobile.MobileDeviceError, code):
                await self.execute("commit", {"choice": "fresh", "revision": preview["revision"]})
            self.old[field] = before
        self.devices.data["devices"]["racing"] = {**self.old, "device_id": "racing", "profile_id": "racing"}
        with self.assertRaisesRegex(mobile.MobileDeviceError, "revision_conflict"):
            await self.execute("commit", {"choice": "fresh", "revision": preview["revision"]})
        self.assertIsNone(self.devices.get_by_profile("new-profile"))

    async def test_active_cancel_preserves_old_authority(self):
        await self.activate_source()
        await self.authenticate()
        before = copy.deepcopy(self.storage.data)
        await self.execute("cancel")
        self.assertEqual(before, self.storage.data)

    async def test_active_session_failure_restart_does_not_repeat_transfer(self):
        await self.activate_source()
        preview = await self.authenticate()
        self.store.fail = True
        with self.assertRaises(OSError):
            await self.execute("commit", {"choice": "accept", "revision": preview["revision"]})
        self.storage.data = copy.deepcopy(self.storage.disk)
        self.store.fail = False
        await self.authority.async_load()
        writes = self.storage.writes
        result = await self.execute("status")
        self.assertEqual("committed", result["status"])
        self.assertEqual(writes, self.storage.writes)
        self.assertEqual(1, sum(row["status"] == "active" for row in self.devices._all_records()))

    async def test_active_replacement_invalidates_old_sessions_and_live_bindings(self):
        await self.activate_source()
        state = copy.deepcopy(self.authority._ready())
        binding = self.authority._binding("old-profile", "ha", "installation")
        session = self.authority._new_session(state, "alice", binding, "pin")
        await self.authority._commit(state)
        connection = SimpleNamespace(subscriptions={})
        self.authority.bind_connection(connection, session["access_token"],
            profile_id="old-profile", ha_user_id="ha", installation_id="installation")
        preview = await self.authenticate()
        await self.execute("commit", {"choice": "fresh", "revision": preview["revision"]})
        self.assertNotIn(id(connection), self.authority._connections)
        with self.assertRaises(mobile.MobileDeviceError):
            self.authority.require_session(session["access_token"],
                profile_id="old-profile", ha_user_id="ha", installation_id="installation")

    async def test_active_pending_role_review_and_other_ha_owner_cannot_be_bypassed(self):
        await self.activate_source()
        self.old["role_request"] = {"status": "pending_approval"}
        with self.assertRaisesRegex(mobile.MobileDeviceError, "profile_device_approval_required"):
            await self.service.begin(**self.request)
        self.old.pop("role_request")
        with self.assertRaisesRegex(mobile.MobileDeviceError, "installation_already_registered"):
            await self.service.begin(**{**self.request, "ha_user_id": "other"})

    async def test_active_heartbeats_do_not_expire_review_but_settings_edits_do(self):
        await self.activate_source()
        preview = await self.authenticate()
        self.old.update(last_seen_at="2099-01-01T00:00:00Z", updated_at="2099-01-01T00:00:00Z")
        self.assertEqual(preview["revision"], (await self.execute("preview"))["revision"])
        self.storage.data["notifications"]["devices"]["old-target"]["settings"]["language"] = "fr"
        with self.assertRaisesRegex(mobile.MobileDeviceError, "revision_conflict"):
            await self.execute("commit", {"choice": "accept", "revision": preview["revision"]})

    async def test_active_all_installation_owners_must_match_even_for_fresh_setup(self):
        await self.activate_source()
        self.devices.data["devices"]["second"] = {**self.old, "device_id": "second", "profile_id": "second", "assigned_user_id": "bob"}
        await self.service.begin(**self.request)
        for user, credential in (("alice", "123456"), ("bob", "654321")):
            with self.assertRaisesRegex(mobile.MobileDeviceError, "profile_authentication_failed"):
                await self.execute("authenticate", {"user_id": user, "credential": credential})
        self.assertIsNone(self.devices.get_by_profile("new-profile"))

    async def test_active_notification_only_replacement_preserves_role_restrictions(self):
        await self.activate_source()
        self.old.update(usage_profile="notification_only", approved_usage_profile="notification_only")
        preview = await self.authenticate()
        self.assertEqual("notification_only", preview["configuration"]["usage_profile"])
        await self.execute("commit", {"choice": "fresh", "revision": preview["revision"]})
        record = self.devices.get_by_profile("new-profile")
        self.assertEqual("notification_only", record["usage_profile"])
        self.assertEqual("notification_only", record["approved_usage_profile"])
        self.assertFalse(record["trusted_unlocked_actions_enabled"])
        self.assertEqual("revoked", self.old["status"])

    async def test_active_commit_revalidates_generation_after_waiting_for_config_lock(self):
        await self.activate_source()
        preview = await self.authenticate()
        lock = self.storage._config_transaction_lock
        await lock.acquire()
        task = asyncio.create_task(self.execute("commit", {"choice": "fresh", "revision": preview["revision"]}))
        try:
            await asyncio.sleep(0)
            await asyncio.sleep(0)
            self.devices.data["server_generation"] = "restored-generation"
        finally:
            lock.release()
        with self.assertRaisesRegex(mobile.MobileDeviceError, "expired"):
            await asyncio.wait_for(task, 2)
        self.assertEqual("active", self.old["status"])
        self.assertIsNone(self.devices.get_by_profile("new-profile"))

    async def test_accept_is_one_config_commit_and_keeps_old_authority_revoked(self):
        preview = await self.authenticate()
        writes = self.storage.writes
        result = await self.execute("commit", {"choice": "accept", "revision": preview["revision"]})
        self.assertEqual(writes + 1, self.storage.writes)
        self.assertEqual("personal", result["session"]["scope"])
        record = self.devices.data["devices"][result["device_id"]]
        self.assertEqual("revoked", self.old["status"])
        self.assertIsNone(self.old["device_anchor_key"])
        target = self.storage.data["notifications"]["devices"][record["native_target_id"]]
        self.assertEqual({"language": "de"}, target["settings"])
        self.assertEqual("excluded", self.storage.data["notifications"]["devices"]["old-target"]["lifecycle_state"])
        self.assertEqual(record["device_id"], self.storage.data["device_sensor_alerts"]["rules"]["alert"]["owner_device_id"])
        self.assertIn("departure_evidence_after", record)
        self.assertEqual([record["native_target_id"]], self.storage.data["notifications"]["groups"]["owned"])
        self.assertEqual(["old-target"], self.storage.data["notifications"]["groups"]["security_admin"])
        self.assertEqual(["old-target"], self.storage.data["notifications"]["groups"]["private"])
        self.assertNotIn("restoration_capsule", self.devices.public_record(self.old))
        self.assertNotIn("reenrollment", self.devices.public_record(record))
        replay = await self.execute("commit", {"choice": "accept", "revision": preview["revision"]})
        self.assertEqual(result["session"], replay["session"])
        self.assertEqual(writes + 1, self.storage.writes)

    async def test_fresh_does_not_transfer_rules_or_preferences(self):
        preview = await self.authenticate()
        result = await self.execute("commit", {"choice": "fresh", "revision": preview["revision"]})
        record = self.devices.data["devices"][result["device_id"]]
        self.assertNotIn("location_reporting", record)
        self.assertEqual(self.old["device_id"], self.storage.data["device_sensor_alerts"]["rules"]["alert"]["owner_device_id"])
        self.assertEqual({}, self.storage.data["notifications"]["devices"][record["native_target_id"]]["settings"])

    async def test_recovering_system_managed_policy_does_not_restore_location_authority(self):
        policy = {"mode": "interval", "interval_minutes": 30, "background_execution": "system_managed"}
        self.old["restoration_capsule"]["location_reporting"] = copy.deepcopy(policy)
        preview = await self.authenticate()
        result = await self.execute("commit", {"choice": "accept", "revision": preview["revision"]})
        record = self.devices.data["devices"][result["device_id"]]
        self.assertEqual(policy, record["location_reporting"])
        self.assertEqual(policy, self.storage.disk[mobile.MOBILE_STORAGE_KEY]["devices"][record["device_id"]]["location_reporting"])
        self.assertNotIn("location_activation", record)
        self.assertIn("departure_evidence_after", record)

    async def test_accepting_restores_the_departure_grace(self):
        self.old["restoration_capsule"]["departure_grace_meters"] = 500
        preview = await self.authenticate()
        result = await self.execute("commit", {"choice": "accept", "revision": preview["revision"]})
        self.assertEqual(500, self.devices.data["devices"][result["device_id"]]["departure_grace_meters"])

    async def test_a_fresh_start_does_not_restore_the_departure_grace(self):
        self.old["restoration_capsule"]["departure_grace_meters"] = 500
        preview = await self.authenticate()
        result = await self.execute("commit", {"choice": "fresh", "revision": preview["revision"]})
        self.assertNotIn("departure_grace_meters", self.devices.data["devices"][result["device_id"]])

    async def test_candidates_have_no_operational_registration_or_session(self):
        await self.authenticate()
        self.assertIsNone(self.devices.get_by_profile("new-profile"))
        self.assertEqual({}, self.store.saved["sessions"])
        with self.assertRaises(mobile.MobileDeviceError):
            self.devices.require_for_connection("new-profile", "ha")

    async def test_all_matches_checked_regardless_of_insertion_order(self):
        for status, ha_user, expected in (("disabled", "ha", "device_disabled"),
                                          ("active", "ha", "installation_already_registered"),
                                          ("revoked", "other", "installation_already_registered")):
            self.devices.data["devices"]["second"] = {**self.old, "device_id": "second", "profile_id": "other", "status": status, "ha_user_id": ha_user}
            with self.assertRaisesRegex(mobile.MobileDeviceError, expected):
                await self.service.begin(**self.request)
        self.devices.data["devices"].pop("second")

    async def test_different_rubise_owner_cannot_preview_old_settings(self):
        await self.service.begin(**self.request)
        preview = await self.execute("authenticate", {"user_id": "bob", "credential": "654321"})
        self.assertFalse(preview["can_accept"])
        self.assertEqual({}, preview["configuration"]["settings"])
        self.assertEqual([], preview["configuration"]["sensor_alerts"])

    async def test_missing_legacy_owner_allows_only_fresh_setup(self):
        self.old.pop("restoration_capsule")
        preview = await self.authenticate()
        self.assertTrue(preview["legacy_unavailable"])
        with self.assertRaisesRegex(mobile.MobileDeviceError, "configuration_unavailable"):
            await self.execute("commit", {"choice": "accept", "revision": preview["revision"]})
        self.assertEqual("committed", (await self.execute("commit", {"choice": "fresh", "revision": preview["revision"]}))["status"])

    async def test_conflicting_rule_edit_requires_review_again(self):
        preview = await self.authenticate()
        self.storage.data["device_sensor_alerts"]["rules"]["alert"]["enabled"] = False
        with self.assertRaisesRegex(mobile.MobileDeviceError, "revision_conflict"):
            await self.execute("commit", {"choice": "accept", "revision": preview["revision"]})
        self.assertIsNone(self.devices.get_by_profile("new-profile"))

    async def test_config_failure_restores_container_identities_and_outbox(self):
        preview = await self.authenticate()
        root = self.devices.data
        rule = self.storage.data["device_sensor_alerts"]["rules"]["alert"]
        before = copy.deepcopy(self.storage.data)
        self.storage.fail = True
        with self.assertRaises(OSError):
            await self.execute("commit", {"choice": "accept", "revision": preview["revision"]})
        self.assertEqual(before, self.storage.data)
        self.assertIs(root, self.devices.data)
        self.assertIs(rule, self.storage.data["device_sensor_alerts"]["rules"]["alert"])

    async def test_session_failure_reopens_and_resumes_committed_replacement(self):
        preview = await self.authenticate()
        self.store.fail = True
        with self.assertRaises(OSError):
            await self.execute("commit", {"choice": "accept", "revision": preview["revision"]})
        persisted = copy.deepcopy(self.storage.disk)
        writes = self.storage.writes
        self.store.fail = False
        self.storage.data = persisted
        await self.authority.async_load()
        result = await self.execute("status")
        self.assertEqual("committed", result["status"])
        self.assertEqual("personal", result["session"]["scope"])
        self.assertEqual(writes, self.storage.writes)

    async def test_response_recovery_expires_without_minting_new_authority(self):
        preview = await self.authenticate()
        result = await self.execute("commit", {"choice": "fresh", "revision": preview["revision"]})
        self.now += 91
        recovered = await self.execute("status")
        self.assertTrue(recovered["login_required"])
        self.assertIsNone(recovered["session"])
        self.assertEqual(result["device_id"], recovered["device_id"])

    async def test_revocation_after_commit_blocks_session_recovery(self):
        preview = await self.authenticate()
        result = await self.execute("commit", {"choice": "fresh", "revision": preview["revision"]})
        self.devices._set_status_in_memory(result["device_id"], "revoked")
        with self.assertRaises(mobile.MobileDeviceError):
            await self.execute("status")

    async def test_generation_change_and_expiry_fail_closed(self):
        await self.authenticate()
        generation = self.devices.server_generation
        self.devices.data["server_generation"] = "changed"
        with self.assertRaisesRegex(mobile.MobileDeviceError, "expired"):
            await self.execute("preview")
        self.devices.data["server_generation"] = generation
        self.now += 901
        with self.assertRaisesRegex(mobile.MobileDeviceError, "expired"):
            await self.execute("preview")

    async def test_disabled_account_and_registration_policy_checked_at_commit(self):
        preview = await self.authenticate()
        self.storage.data["users"][0]["allow_personal_device_registration"] = False
        with self.assertRaisesRegex(mobile.MobileDeviceError, "not_permitted"):
            await self.execute("commit", {"choice": "fresh", "revision": preview["revision"]})

    async def test_pending_sources_pinned_and_backup_drops_candidate_authority(self):
        await self.authenticate()
        self.assertIn(self.old["device_id"], self.service.pinned_device_ids())
        with self.assertRaisesRegex(mobile.MobileDeviceError, "source_pinned"):
            await self.devices.async_admin_manage(action="forget", device_ids=[self.old["device_id"]], confirmed=True)
        exported = await self.authority.async_export_recovery()
        self.assertEqual({}, exported["reenrollment_requests"])
        await self.execute("cancel")
        self.assertEqual(set(), self.service.pinned_device_ids())

    async def test_bad_credential_never_grants_preview(self):
        await self.service.begin(**self.request)
        with self.assertRaises(mobile.MobileDeviceError):
            await self.execute("authenticate", {"user_id": "alice", "credential": "bad"})
        with self.assertRaises(mobile.MobileDeviceError):
            await self.execute("preview")

    async def test_unrelated_same_name_does_not_enable_restoration(self):
        with self.assertRaises(mobile.MobileDeviceError):
            await self.service.begin(**{**self.request, "installation_id": "unrelated"})

    async def test_cancel_after_commit_revokes_only_the_candidate(self):
        import sys
        import types
        from unittest.mock import patch
        preview = await self.authenticate()
        result = await self.execute("commit", {"choice": "fresh", "revision": preview["revision"]})
        notifications = types.ModuleType(auth.__package__ + ".notifications")
        notifications.companion_device_security = lambda _, target: target.setdefault("companion_security", {})
        notifications.reconcile_rubise_native_notification_targets = lambda *_: 0
        with patch.dict(sys.modules, {notifications.__name__: notifications}):
            cancelled = await self.execute("cancel")
        self.assertEqual("cancelled", cancelled["status"])
        self.assertEqual("revoked", self.devices.data["devices"][result["device_id"]]["status"])
        self.assertEqual("revoked", self.old["status"])
        with self.assertRaises(mobile.MobileDeviceError):
            self.authority.require_session(result["session"]["access_token"],
                profile_id="new-profile", ha_user_id="ha", installation_id="installation")

    async def test_cancellation_drains_dispatched_configuration_commit(self):
        await self.assert_cancellation_drains_commit()

    async def test_active_cancellation_drains_dispatched_configuration_commit(self):
        await self.activate_source()
        await self.assert_cancellation_drains_commit()
        self.assertEqual("revoked", self.old["status"])

    async def assert_cancellation_drains_commit(self):
        preview = await self.authenticate()
        original = self.storage.save
        started, release = asyncio.Event(), asyncio.Event()
        async def blocked(**kwargs):
            started.set()
            await release.wait()
            await original(**kwargs)
        self.storage.save = blocked
        task = asyncio.create_task(self.execute("commit", {"choice": "fresh", "revision": preview["revision"]}))
        await started.wait()
        task.cancel()
        await asyncio.sleep(0)
        self.assertFalse(task.done())
        release.set()
        with self.assertRaises(asyncio.CancelledError):
            await task
        self.assertIsNotNone(self.devices.get_by_profile("new-profile"))
        self.assertEqual("committed", (await self.execute("status"))["status"])

    async def test_write_then_raise_keeps_committed_authority_retryable(self):
        await self.assert_uncertain_commit_resumes()

    async def test_active_write_then_raise_keeps_exactly_one_authority(self):
        await self.activate_source()
        await self.assert_uncertain_commit_resumes()
        self.assertEqual("revoked", self.old["status"])

    async def assert_uncertain_commit_resumes(self):
        preview = await self.authenticate()
        original = self.storage.save
        async def uncertain(**kwargs):
            await original(**kwargs)
            raise OSError("response lost after publication")
        async def load():
            return copy.deepcopy(self.storage.disk)
        self.storage._store = SimpleNamespace(async_load=load)
        self.storage.save = uncertain
        with self.assertRaises(OSError):
            await self.execute("commit", {"choice": "accept", "revision": preview["revision"]})
        result = await self.execute("status")
        self.assertEqual("committed", result["status"])
        self.assertEqual(self.storage.disk["mobile_app"]["devices"], self.devices.data["devices"])

    async def test_fresh_profile_race_cannot_create_duplicate_profile_ownership(self):
        preview = await self.authenticate()
        self.devices.data["devices"]["collision"] = {"device_id": "collision", "profile_id": "new-profile", "installation_id": "unrelated", "ha_user_id": "ha", "status": "pending"}
        with self.assertRaisesRegex(mobile.MobileDeviceError, "fresh_profile_required"):
            await self.execute("commit", {"choice": "fresh", "revision": preview["revision"]})

    async def test_response_recovery_never_recreates_an_invalidated_session(self):
        preview = await self.authenticate()
        await self.execute("commit", {"choice": "fresh", "revision": preview["revision"]})
        self.authority._state["sessions"].clear()
        result = await self.execute("status")
        self.assertTrue(result["login_required"])
        self.assertEqual({}, self.authority._state["sessions"])

    async def test_admin_route_is_not_replaced_during_restoration(self):
        rule = reenrollment.departure_root(self.storage.data)["profiles"][0]
        rule["notification_target"] = {"devices": ["administrator-selected"], "groups": []}
        rule["quick_arm_device_id"] = "administrator-selected"
        preview = await self.authenticate()
        await self.execute("commit", {"choice": "accept", "revision": preview["revision"]})
        self.assertEqual(["administrator-selected"], rule["notification_target"]["devices"])
        self.assertEqual("administrator-selected", rule["quick_arm_device_id"])

    async def test_administrator_can_close_a_self_join_group_before_review(self):
        self.storage.data["notifications"]["group_metadata"]["owned"]["self_join"] = False
        preview = await self.authenticate()
        self.assertFalse(preview["configuration"]["notification_groups"][0]["available"])
        await self.execute("commit", {"choice": "accept", "revision": preview["revision"]})
        self.assertEqual(["old-target"], self.storage.data["notifications"]["groups"]["owned"])

    async def test_changed_authority_blocks_old_review_status_and_cancellation(self):
        preview = await self.authenticate()
        result = await self.execute("commit", {"choice": "fresh", "revision": preview["revision"]})
        self.devices.data["devices"][result["device_id"]]["assigned_user_id"] = "bob"
        for operation in ("status", "cancel"):
            with self.assertRaisesRegex(mobile.MobileDeviceError, "authority_changed"):
                await self.execute(operation)

    async def test_corrupt_preferences_never_block_revocation_or_retain_an_old_owner(self):
        self.old.update(status="active", assigned_user_id="bob")
        self.storage.data["notifications"]["devices"]["old-target"] = None
        self.devices._set_status_in_memory(self.old["device_id"], "revoked")
        self.assertEqual("revoked", self.old["status"])
        self.assertNotIn("restoration_capsule", self.old)

    async def test_revocation_precommit_failure_restores_capsule_and_identity(self):
        fresh = await self.devices.async_register_pending(profile_id="separate", ha_user_id="ha", installation_id="other",
            platform="android", app_version="1", device_name="Other phone")
        live = self.devices.data["devices"][fresh["device_id"]]
        live.update(status="active", assigned_user_id="alice")
        before = copy.deepcopy(self.storage.data)
        self.storage.fail = True
        with self.assertRaises(OSError):
            await self.devices.async_set_status(live["device_id"], "revoked")
        self.assertEqual(before, self.storage.data)
        self.assertIs(live, self.devices.data["devices"][live["device_id"]])

    async def test_native_activation_requires_current_session_and_fresh_proof_and_is_idempotent(self):
        preview = await self.authenticate()
        result = await self.execute("commit", {"choice": "accept", "revision": preview["revision"]})
        context = {"profile_id": "new-profile", "ha_user_id": "ha", "installation_id": "installation"}
        connection = SimpleNamespace(subscriptions={})
        self.authority.bind_connection(connection, result["session"]["access_token"], **context)
        record = self.devices.data["devices"][result["device_id"]]
        writes = self.storage.writes
        for _ in range(2):
            challenge = self.authority.challenge(**context, operation="location_activation", user_id="alice")
            signature = self.key.sign(base64.b64decode(challenge["challenge"]), ec.ECDSA(hashes.SHA256()))
            await self.authority.async_confirm_location_activation(connection, **context, authorization={
                "challenge_id": challenge["challenge_id"], "signature": base64.b64encode(signature).decode()})
        self.assertIn("departure_location_activated_at", record)
        self.assertEqual(writes + 1, self.storage.writes)

    async def test_teardown_drains_commit_and_new_instance_resolves_it(self):
        preview = await self.authenticate()
        original = self.storage.save
        started, release = asyncio.Event(), asyncio.Event()
        async def blocked(**kwargs):
            started.set()
            await release.wait()
            await original(**kwargs)
        self.storage.save = blocked
        commit = asyncio.create_task(self.execute("commit", {"choice": "fresh", "revision": preview["revision"]}))
        await started.wait()
        shutdown = asyncio.create_task(self.authority.async_teardown())
        await asyncio.sleep(0)
        self.assertFalse(shutdown.done())
        release.set()
        with self.assertRaisesRegex(mobile.MobileDeviceError, "profile_auth_unavailable"):
            await commit
        await shutdown
        await self.authority.async_teardown()
        with self.assertRaisesRegex(mobile.MobileDeviceError, "profile_auth_unavailable"):
            await self.authority.async_load()
        self.authority = auth.ProfileAuthAuthority(self.storage, self.devices, self.store, clock=lambda: self.now)
        await self.authority.async_load()
        self.service = self.authority.reenrollment
        self.assertEqual("committed", (await self.execute("status"))["status"])

    async def test_existing_one_use_password_setup_policy_works_without_device_authority(self):
        await self.service.begin(**self.request)
        reset = await self.authority.async_admin_reset("alice")
        password = "a new fixture-only password"
        with self.assertRaises(mobile.MobileDeviceError):
            await self.execute("setup", {"user_id": "alice", "setup_code": "wrong", "password": password})
        await self.execute("setup", {"user_id": "alice", "setup_code": reset["setup_code"], "password": password})
        self.assertIsNone(self.devices.get_by_profile("new-profile"))
        self.assertEqual({}, self.store.saved["sessions"])
        preview = await self.execute("authenticate", {"user_id": "alice", "credential": password})
        self.assertTrue(preview["can_accept"])

    async def test_request_capacity_never_evicts_unexpired_work(self):
        self.authority._state["reenrollment_requests"] = {str(i): {
            "ha_user_id": "other", "installation_id": str(i),
            "server_generation": self.devices.server_generation, "expires_at": self.now + 900,
        } for i in range(reenrollment.MAX_REQUESTS)}
        before = copy.deepcopy(self.authority._state["reenrollment_requests"])
        with self.assertRaisesRegex(mobile.MobileDeviceError, "capacity"):
            await self.service.begin(**self.request)
        self.assertEqual(before, self.authority._state["reenrollment_requests"])


if __name__ == "__main__":
    unittest.main()
