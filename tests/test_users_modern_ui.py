"""Static regression coverage for the modern Users surface."""

from pathlib import Path
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
USERS = (ROOT / "www/home_alarm/components/users.js").read_text(encoding="utf-8")
API = (ROOT / "api.py").read_text(encoding="utf-8")
PANEL = (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8")
PANEL_PY = (ROOT / "panel.py").read_text(encoding="utf-8")


class UsersModernUiTests(unittest.TestCase):
    def test_modern_surface_and_local_tools_are_present(self):
        for marker in (
            'class="feature-header"',
            'class="summary-strip"',
            'class="filter-chips"',
            'type="search"',
            "_userSearch",
            "_expandedUsers",
            "_renderUserCard(user)",
        ):
            self.assertIn(marker, USERS)

    def test_status_resolution_is_shared_and_disabled_wins(self):
        self.assertIn('if (user?.enabled === false) return "disabled";', USERS)
        self.assertIn('return ["scheduled", "expired"].includes(status) ? status : "active";', USERS)
        self.assertIn('this._userStatus(user)', USERS)

    def test_credentials_are_contained_and_empty_state_is_compact(self):
        card = USERS[USERS.index("_renderUserCard(user)"):USERS.index("_renderUserList()")]
        self.assertIn("this._openCredentialManager(user.id)", card)
        self.assertIn('class="credential-empty-state"', USERS)
        self.assertIn("_renderCredentialsWorkspace()", USERS)
        self.assertNotIn("users.map(user => this._renderCredentialPanel(user))", USERS)

    def test_expand_control_is_accessible_and_view_only(self):
        self.assertIn("aria-expanded=${String(expanded)}", USERS)
        self.assertIn("aria-controls=${detailsId}", USERS)
        toggle = USERS[USERS.index("_toggleUserExpanded(userId)"):USERS.index("_sortUsers(users)")]
        self.assertNotIn("config-update", toggle)
        self.assertNotIn("_api(", toggle)

    def test_public_pin_summary_is_boolean_and_hashes_remain_private(self):
        self.assertIn('safe["pin_configured"] = bool(user.get("pin_hash"))', API)
        serializer = API.split("def _sanitize_user_for_api", 1)[1].split("\ndef ", 1)[0]
        self.assertIn(
            'for key in ("id", "name", "role", "enabled", "allow_personal_device_registration")',
            serializer,
        )
        self.assertNotIn("user.items()", serializer)

    def test_security_impact_warnings_are_present(self):
        self.assertIn("users.modern.roleChangeWarning", USERS)
        self.assertIn("users.modern.disableWarning", USERS)
        self.assertIn("users.modern.removalImpact", USERS)

    def test_personal_registration_and_profile_auth_are_admin_managed(self):
        self.assertIn("allow_personal_device_registration", USERS)
        self.assertIn("users.profileAuth.personalRegistration", USERS)
        self.assertIn("users.profileAuth.haLinkWarning", USERS)
        self.assertIn('_dispatch("profile_auth_link"', USERS)
        self.assertIn('_dispatch("profile_auth_reset"', USERS)
        link = USERS.split("_linkProfileHaUser(", 1)[1].split("_resetProfilePassword(", 1)[0]
        reset = USERS.split("_resetProfilePassword(", 1)[1].split("_restoreEnrollmentWizard(", 1)[0]
        self.assertIn("onDiscard: () => { this._saving = false; }", link)
        self.assertIn("onDiscard: () => { this._saving = false; }", reset)

    def test_new_and_existing_users_can_disable_device_enrollment(self):
        add = USERS.split("  _renderAddDialog()", 1)[1].split("  _renderEditDialog()", 1)[0]
        edit = USERS.split("  _renderEditDialog()", 1)[1].split("  _renderPinDialog()", 1)[0]
        for form in (add, edit):
            self.assertIn('t("users.profileAuth.personalRegistration")', form)
            self.assertIn(".checked=${f.allow_personal_device_registration !== false}", form)
            self.assertIn("allow_personal_device_registration: e.target.checked", form)

    def test_all_user_pin_mutations_use_the_canonical_validator(self):
        self.assertIn("def is_valid_user_pin", (ROOT / "const.py").read_text(encoding="utf-8"))
        self.assertEqual(3, API.count("if not is_valid_user_pin(new_pin):"))
        self.assertNotIn("if not new_pin.isdigit() or len(new_pin) < 4:", API)
        self.assertNotIn('replace(/[^0-9]/g, "").slice(0, 10)', USERS)
        self.assertEqual(2, USERS.count('/^[0-9]{4,10}$/.test(new_pin)'))

    def test_layout_wraps_without_horizontal_scrolling(self):
        self.assertIn("@media (max-width: 760px)", USERS)
        self.assertIn("@media (max-width: 480px)", USERS)
        self.assertNotIn("overflow-x: auto", USERS)

    def test_credential_actions_have_modern_hierarchy_and_row_feedback(self):
        for marker in (
            "_renderCredentialAction({",
            'class=${`credential-action ${variant}${compact ? " compact" : ""}${iconOnly ? " icon-only" : ""}${extraClass ? ` ${extraClass}` : ""}`}',
            'aria-busy=${String(Boolean(busy))}',
            'class="card-actions reader-card-actions"',
            'variant: "danger"',
            'variant: "primary"',
            'variant: "tonal"',
            "_credentialReaderOperations",
            "_readerOperationKey(row)",
            "_managedCredentialDevices(type)",
        ):
            self.assertIn(marker, USERS)
        self.assertIn(".credential-action:focus-visible", USERS)
        self.assertIn(".credential-action .spin", USERS)
        self.assertIn(".credential-action.warning", USERS)
        self.assertIn(".reader-policy-details > summary:hover", USERS)
        self.assertIn('type === "fingerprint"', USERS)
        self.assertIn("fingerprint_enroll", USERS)
        self.assertIn('_renderCredentialMenu(key, actions = [])', USERS)
        self.assertIn('ariaHaspopup: "menu"', USERS)
        self.assertIn('role="menu"', USERS)
        self.assertIn('event.key === "Escape"', USERS)
        self.assertIn('class="credential-live-region" aria-live="polite"', USERS)

    def test_fingerprint_enrollment_uses_exact_reader_binding_and_incarnation(self):
        for marker in (
            "_fingerprintEnrollmentReaders()",
            "ref.reader_id === form.reader_id && ref.owner_incarnation_id === form.owner_incarnation_id",
            "reader_id: form.reader_id",
            "owner_incarnation_id: form.owner_incarnation_id",
            "credentialManager.readers.exactBindingRequired",
        ):
            self.assertIn(marker, USERS)

    def test_unlinked_esphome_readers_have_lifecycle_aware_actions(self):
        for marker in (
            "_renderEsphomeReaderCandidate(candidate)",
            'not_registered: "add_to_reader_bindings"',
            'disabled_current: "enable"',
            'excluded_current: "restore"',
            'suppressed: "forget_and_add"',
            'stale_incarnation: "retire_and_add"',
            'offline: "diagnose"',
            "reader_id: ref.reader_id",
            "owner_incarnation_id: ref.owner_incarnation_id",
        ):
            self.assertIn(marker, USERS)

    def test_credential_reader_errors_are_localized_and_physical_controls_are_read_only(self):
        for marker in (
            "_credentialApiErrorLabel(",
            "credentialManager.discovery.actionFailed",
            "credentialManager.readers.physicalManagedByEsphome",
            "credentialManager.readers.openEsphomeManager",
            "templatePolicyAdoptMatched",
            "enroll/adopt/complete",
            "enroll/preflight",
            "_navigateReaderOwner(",
        ):
            self.assertIn(marker, USERS)
        self.assertNotIn('this._credentialDiscoveryError = err?.message', USERS)

    def test_credential_secrets_and_mutations_are_lifecycle_safe(self):
        activity = USERS[USERS.index("async _loadCredentialActivity") : USERS.index("async _mutateCredentialActivity")]
        legacy_toggle = USERS[USERS.index("async _saveCredentialToggle") : USERS.index("_toggleTagIdentity")]
        self.assertIn('if (key === "admin_pin") continue;', activity)
        self.assertIn("_credentialLifecycleGeneration", USERS)
        self.assertIn("_credentialOperationIsCurrent(token)", USERS)
        self.assertIn("this._credentialOperationTokens.clear()", USERS)
        self.assertIn("this._credentialForm = {};", USERS)
        self.assertIn("this._credentialActivityFilters = {};", USERS)
        self.assertIn("admin_pin: form.admin_pin", legacy_toggle)
        self.assertIn('_openIdentityAction(identity, enabled ? "enable" : "disable")', USERS)

    def test_cache_versions_are_bumped(self):
        self.assertIn('users.js?v=135', PANEL)
        self.assertIn('panel.js?v=493', PANEL_PY)


if __name__ == "__main__":
    unittest.main()
