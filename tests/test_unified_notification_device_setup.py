"""Executable source-contract checks for unified notification device setup."""

from __future__ import annotations

import ast
import importlib.util
import subprocess
import sys
import types
import unittest
from pathlib import Path

from private_files import private


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
DEVICES = (ROOT / "www" / "home_alarm" / "components" / "devices.js").read_text(encoding="utf-8")
USERS = (ROOT / "www" / "home_alarm" / "components" / "users.js").read_text(encoding="utf-8")
NOTIFICATIONS = (ROOT / "www" / "home_alarm" / "components" / "notifications.js").read_text(encoding="utf-8")
PANEL = (ROOT / "www" / "home_alarm" / "panel.js").read_text(encoding="utf-8")
ENGLISH = (ROOT / "www" / "home_alarm" / "i18n" / "en.js").read_text(encoding="utf-8")
I18N_CATALOGS = [
    path for path in (ROOT / "www" / "home_alarm" / "i18n").glob("*.js")
    if path.name not in {"index.js", "registry.js"}
]


class UnifiedNotificationDeviceSetupTests(unittest.TestCase):
    def test_devices_frontend_parses_as_an_es_module(self) -> None:
        result = subprocess.run(
            ["node", "--input-type=module", "--check"],
            input=DEVICES,
            text=True,
            encoding="utf-8",
            capture_output=True,
            check=False,
        )
        self.assertEqual(result.returncode, 0, result.stderr)

    def test_notification_devices_is_the_default_and_first_inner_view(self) -> None:
        self.assertIn('this._section         = "mobile";', DEVICES)
        notification = DEVICES.index('class="nav-btn ${this._section === "mobile"')
        sensors = DEVICES.index('class="nav-btn ${this._section === "inputs"')
        self.assertLess(notification, sensors)

    def test_devices_owns_setup_without_duplicating_backend_storage(self) -> None:
        for marker in (
            'home_alarm/discover_devices',
            'home_alarm/companion_devices',
            'home_alarm/companion_devices/security',
            'home_alarm/notifications/test_device',
            'this._dispatch("notifications", { devices:',
            'immediate: true',
            'flushNow: true',
        ):
            self.assertIn(marker, DEVICES)
        self.assertNotIn('companion_security:', DEVICES)

    def test_rubise_notify_services_are_not_discovered_as_companion_cards(self) -> None:
        notifications = (ROOT / "notifications.py").read_text(encoding="utf-8")
        self.assertIn('service not in rubise_transport["services"]', notifications)
        self.assertIn("_quarantine_leftover_rubise_notify_targets", notifications)
        self.assertIn("Do not create Companion", notifications)
        self.assertIn("synthesize_rubise_native_app_targets(", notifications)
        self.assertIn("app_data.get(\"installation_id\") or data.get(\"device_id\")", notifications)

    def test_security_is_only_written_when_the_canonical_draft_changes(self) -> None:
        self.assertIn('const companion = dialog.companion || {};', DEVICES)
        self.assertIn('const securityChanged = (', DEVICES)
        self.assertIn('isCompanionSecurity && (', DEVICES)
        self.assertIn('storedProfile !== "notification_only") ? storedProfile : "personal"', DEVICES)
        self.assertIn('if (securityChanged) {', DEVICES)
        self.assertIn('_notificationSecurityPayload(form = {})', DEVICES)
        self.assertIn('secure_action_enabled: personal && form.secure_action_enabled === true', DEVICES)
        self.assertIn('personal ? "secure_device"', DEVICES)
        self.assertIn('profile === "shared_alarm_interface" ? "rubise_pin"', DEVICES)
        self.assertIn('pin_fallback: personal && form.pin_fallback === true', DEVICES)
        self.assertIn('JSON.parse(JSON.stringify(form.action_overrides || {}))', DEVICES)

    def test_setup_verifies_readiness_against_saved_settings(self) -> None:
        self.assertIn(
            "const readiness = this._notificationReadinessResult",
            DEVICES,
        )
        self.assertIn(
            "|| await this._checkNotificationReadiness({ reportError: false })",
            DEVICES,
        )
        self.assertIn('"companion_readiness_timeout"', DEVICES)
        self.assertIn("stored?.setup_readiness", DEVICES)
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        self.assertIn("stamp_companion_secure_setup", api)
        self.assertIn("live=True", api)
        notifications = (ROOT / "notifications.py").read_text(encoding="utf-8")
        self.assertIn("def stamp_companion_secure_setup(", notifications)
        self.assertIn("companion_secure_transport_unavailable", notifications)
        self.assertNotIn(
            'if companion_secure_action_capability(grant.target_id, device) != "supported":',
            notifications,
        )
        self.assertIn('action: form.assigned_user_id ? "configure" : "unassign"', DEVICES)
        self.assertIn('confirmed: true', DEVICES)

    def test_saved_companion_assignment_is_not_hidden_by_async_catalog_loading(self) -> None:
        self.assertIn('_companionForTarget(deviceId, dev = null)', DEVICES)
        self.assertIn('_isCompanionSecurityTarget(deviceId, dev)', DEVICES)
        self.assertIn('dev?.companion_security', DEVICES)
        self.assertIn('const companion = this._companionForTarget(deviceId, dev)', DEVICES)
        self.assertIn('...(stored || {})', DEVICES)
        self.assertNotIn('if (!this._isRubiseAppTarget(deviceId, dev)) return null;', DEVICES)

    def test_setup_is_categorized_testable_and_responsive(self) -> None:
        for marker in (
            'setup.companionDevices', 'setup.browserPush', 'setup.otherServices',
            'sections.customEvents', 'lifecycle.removedTitle',
            '_renderNotificationSetupDialog()', '_renderNotificationTestDialog()',
            'overflow-x:hidden', 'grid-template-columns:1fr',
        ):
            self.assertIn(marker, DEVICES)

    def test_complete_delivery_contract_is_editable_and_security_is_profile_bound(self) -> None:
        for marker in (
            'severity_modes: effectiveSeverityModes(settings)',
            'override_severities: effectiveOverrideSeverities(settings)',
            '_checkNotificationReadiness',
            'home_alarm/companion_devices", { target_id:',
            'mode_override: form.escalation_mode || null',
            'secure_action_enabled: personal && form.secure_action_enabled === true',
            'personal ? "secure_device"',
            'profile === "shared_alarm_interface" ? "rubise_pin"',
            'pin_fallback: personal && form.pin_fallback === true',
            'JSON.parse(JSON.stringify(form.action_overrides || {}))',
        ):
            self.assertIn(marker, DEVICES)
        self.assertNotIn('COMPANION_SECURITY_POLICIES', DEVICES)
        self.assertNotIn('COMPANION_PROTECTED_ACTIONS', DEVICES)

    def test_all_target_types_use_the_structured_test_contract(self) -> None:
        self.assertIn('result?.browser_confirmed', DEVICES)
        self.assertIn('result?.device_confirmed', DEVICES)
        self.assertIn('test_kind: dialog.testKind || "plain"', DEVICES)
        self.assertIn('result?.transport_accepted !== false', DEVICES)
        self.assertIn('this._notificationTestResult.result.receipt_state', DEVICES)
        self.assertNotIn('${!isEvent ? html`<rubise-button outlined icon="mdi:send-check-outline"', DEVICES)

    def test_notification_setup_is_not_blocked_by_general_entity_discovery(self) -> None:
        self.assertIn('this._section !== "mobile" && this._loading && !this._entities', DEVICES)

    def test_notifications_has_no_duplicate_device_setup_tab(self) -> None:
        self.assertNotIn('{ id: "devices",  labelKey: "notifications.devices.label"', NOTIFICATIONS)
        self.assertNotIn('devices: () => this._renderDevicesSetupSummary()', NOTIFICATIONS)
        self.assertNotIn('_renderDevicesSetupSummary()', NOTIFICATIONS)
        self.assertIn('if (section === "devices") {', NOTIFICATIONS)
        self.assertIn('detail: { tab: "devices", section: "mobile" }', NOTIFICATIONS)
        self.assertIn('openSection?.(requestedSection)', PANEL)

    def test_companion_cards_are_app_specific_and_have_one_setup_entry_point(self) -> None:
        for marker in (
            'devices.notificationDevices.appLabel',
            'devices.notificationDevices.status.${companionState.status}',
            'actions.${companionState.configured ? "manage" : "completeSetup"}',
            'devices.notificationDevices.summary.user',
            'devices.notificationDevices.summary.profile',
            'devices.notificationDevices.summary.delivery',
            'devices.notificationDevices.summary.secureActions',
        ):
            self.assertIn(marker, DEVICES)
        self.assertNotIn('_navigateTab("credential_manager")', DEVICES)
        self.assertIn('_applyConfigMobileRegistrations()', DEVICES)
        self.assertIn('_loadMobileAppDevices(', DEVICES)
        self.assertIn('_fetchMobileRegistrationRows(', DEVICES)
        self.assertIn('home_alarm/mobile/admin_device_catalog', DEVICES)
        self.assertIn('sendMessagePromise', DEVICES)
        self.assertIn('home_alarm/mobile_app_devices/ensure_setup_target', DEVICES)
        self.assertIn('"home_alarm/mobile_app_devices"', DEVICES)
        self.assertIn('config?.mobile_app_devices', DEVICES)
        self.assertIn('_isRubiseOwnedTarget(deviceId, dev)', DEVICES)
        self.assertIn('&& !this._isRubiseOwnedTarget(id, dev)', DEVICES)
        self.assertIn('_openRegistrationForget', DEVICES)
        self.assertIn('"forget"', DEVICES)

    def test_rubise_identity_requires_a_canonical_two_way_registration_link(self) -> None:
        helper = DEVICES[
            DEVICES.index("  _isRubiseAppTarget("):
            DEVICES.index("  _notificationTargetType(", DEVICES.index("  _isRubiseAppTarget("))
        ]
        self.assertIn('raw !== "rubise_native_app"', helper)
        self.assertIn('dev?.rubise_mobile_device_id', helper)
        self.assertIn('row?.mobile_device_id', helper)
        self.assertIn('row?.native_target_id', helper)
        self.assertIn('String(deviceId || "")', helper)
        self.assertIn('row?.status', helper)
        self.assertIn('row?.link_verified === true', helper)
        card = DEVICES[
            DEVICES.index("  _renderNotificationTargetRow("):
            DEVICES.index("  _renderNotificationSetupDialog(")
        ]
        self.assertIn('const isRubiseApp = this._isRubiseAppTarget(deviceId, dev);', card)
        self.assertIn('const isCompanionSecurity = isRubiseApp || this._isOfficialCompanionTarget(deviceId, dev);', card)
        self.assertIn('isCompanionSecurity ? this._companionSetupState(deviceId, dev)', card)
        self.assertIn('${isRubiseApp ? html`<span class="badge badge-app">', card)
        self.assertIn('${!isRubiseApp ? html`<span class="field-desc">', card)
        self.assertIn('isCompanionSecurity ? t(`devices.notificationDevices.actions.${companionState.configured ? "manage" : "completeSetup"}`)', card)

    def test_rubise_identity_behavior_rejects_ordinary_and_one_sided_mobile_targets(self) -> None:
        helper = DEVICES[
            DEVICES.index("  _isRubiseAppTarget("):
            DEVICES.index("  _notificationTargetType(", DEVICES.index("  _isRubiseAppTarget("))
        ]
        script = f"""
class Harness {{
{helper}
}}
const harness = new Harness();
harness._mobileAppDevices = [];
const ordinary = harness._isRubiseAppTarget("pixel", {{
  target_type: "mobile_app",
  companion_security: {{ assigned_user_id: "owner" }},
}});
const oneSided = harness._isRubiseAppTarget("pixel", {{
  target_type: "rubise_native_app",
  rubise_mobile_device_id: "registration-1",
  rubise_mobile_status: "active",
}});
harness._mobileAppDevices = [{{
  mobile_device_id: "registration-1",
  native_target_id: "pixel",
  status: "active",
  link_verified: true,
}}];
const linked = harness._isRubiseAppTarget("pixel", {{
  target_type: "rubise_native_app",
  rubise_mobile_device_id: "registration-1",
  rubise_mobile_status: "active",
}});
harness._mobileAppDevices[0].link_verified = false;
const mismatch = harness._isRubiseAppTarget("pixel", {{
  target_type: "rubise_native_app",
  rubise_mobile_device_id: "registration-1",
  rubise_mobile_status: "active",
}});
harness._mobileAppDevices[0].link_verified = true;
harness._mobileAppDevices[0].status = "revoked";
const revoked = harness._isRubiseAppTarget("pixel", {{
  target_type: "rubise_native_app",
  rubise_mobile_device_id: "registration-1",
  rubise_mobile_status: "active",
}});
process.stdout.write(JSON.stringify({{ ordinary, oneSided, linked, mismatch, revoked }}));
"""
        result = subprocess.run(
            ["node", "--input-type=module"], input=script, text=True,
            encoding="utf-8", capture_output=True, check=False,
        )
        self.assertEqual(0, result.returncode, result.stderr)
        self.assertEqual(
            '{"ordinary":false,"oneSided":false,"linked":true,"mismatch":false,"revoked":false}',
            result.stdout,
        )

    def test_official_companion_keeps_secure_actions_without_becoming_rubise_app(self) -> None:
        helper = DEVICES[
            DEVICES.index("  _isRubiseOwnedTarget("):
            DEVICES.index("  _notificationTargetType(", DEVICES.index("  _isRubiseAppTarget("))
        ]
        script = f"""
class Harness {{
{helper}
  _notificationTargetType(deviceId, dev) {{
    const raw = dev?.target_type || (String(deviceId || "").startsWith("mobile_app_") ? "mobile_app" : "legacy_notify_service");
    if (raw === "rubise_native_app") return "mobile_app";
    return raw;
  }}
}}
const harness = new Harness();
harness._mobileAppDevices = [];
const pixel = {{
  target_type: "mobile_app",
  companion_security: {{ assigned_user_id: "owner", secure_action_enabled: true }},
}};
process.stdout.write(JSON.stringify({{
  official: harness._isOfficialCompanionTarget("mobile_app_pixel_9", pixel),
  rubise: harness._isRubiseAppTarget("mobile_app_pixel_9", pixel),
  security: harness._isCompanionSecurityTarget("mobile_app_pixel_9", pixel),
  owned: harness._isRubiseOwnedTarget("rubise_app_mobile_1", {{ target_type: "rubise_native_app" }}),
}}));
"""
        result = subprocess.run(
            ["node", "--input-type=module"], input=script, text=True,
            encoding="utf-8", capture_output=True, check=False,
        )
        self.assertEqual(0, result.returncode, result.stderr)
        self.assertEqual(
            '{"official":true,"rubise":false,"security":true,"owned":true}',
            result.stdout,
        )

    def test_registration_identity_has_a_dedicated_responsive_layout(self) -> None:
        self.assertIn('.setup-essentials-grid { display:grid;', DEVICES)
        self.assertIn('.setup-registration-block { grid-column:1 / -1;', DEVICES)
        self.assertIn('.setup-registration-help {', DEVICES)
        self.assertIn('.setup-grid, .setup-essentials-grid { grid-template-columns:1fr; }', DEVICES)
        self.assertIn('class="setup-registration-block"', DEVICES)
        self.assertIn('class="setup-registration-help"', DEVICES)
        self.assertIn('const setupText = (key, fallback)', DEVICES)
        self.assertIn('value === key ? fallback : value', DEVICES)
        self.assertIn('class="setup-field setup-identity-field"', DEVICES)
        self.assertIn('dialog.rubiseSetupRequested === true', DEVICES)
        self.assertIn('_openNotificationSetup(selected[0], selected[1], null, row)', DEVICES)

    def test_registration_pairing_requires_backend_verified_target_eligibility(self) -> None:
        self.assertIn('row?.link_verified === true', DEVICES)
        self.assertIn('row?.eligible_target_ids', DEVICES)
        self.assertIn('return [...eligible].map(targetId =>', DEVICES)
        self.assertNotIn('|| !row?.native_target_id', DEVICES)
    def test_mobile_setup_is_essentials_first_with_collapsed_advanced_settings(self) -> None:
        for marker in (
            'setup.essentials', 'setup-advanced', '?open=${!isRubiseApp}',
            'severity_modes', 'receipt_tracking',
            'allow_volume_override', 'escalation_enabled',
        ):
            self.assertIn(marker, DEVICES)
        setup_render = DEVICES[
            DEVICES.index("  _renderNotificationSetupDialog()"):
            DEVICES.index("  _renderNotificationTestDialog()")
        ]
        self.assertNotIn('setup.advancedSecurity', setup_render)
        self.assertNotIn('companionSecurity.policy', setup_render)
        self.assertNotIn('companionSecurity.pinFallback', setup_render)
        self.assertNotIn('companionSecurity.actionOverrides', setup_render)

    def test_profile_assignment_validation_is_explicit(self) -> None:
        validation = DEVICES[
            DEVICES.index("  _notificationSetupIsValid("):
            DEVICES.index("  _openNotificationSetup(", DEVICES.index("  _notificationSetupIsValid("))
        ]
        self.assertIn('profile !== "notification_only"', validation)
        self.assertIn("assigned_user_id", validation)
        self.assertIn("setup.userRequired", validation)

    def test_save_verifies_without_sending_a_notification(self) -> None:
        save = DEVICES[
            DEVICES.index("  async _saveNotificationSetup() {"):
            DEVICES.index("  _openNotificationTest(", DEVICES.index("  async _saveNotificationSetup() {"))
        ]
        self.assertIn('const readiness = this._notificationReadinessResult', save)
        self.assertIn("this._notificationSetupVerified = true", save)
        self.assertIn("home_alarm/companion_devices/setup", save)
        self.assertIn("base_revision:", save)
        self.assertIn("registrationVerified", save)
        self.assertIn("_reconcileNotificationSetupConfig", save)
        self.assertIn("void this._reconcileNotificationSetupConfig().catch(() => {})", save)
        self.assertNotIn("notifications/test_device", save)
        self.assertIn('setup.sendTest', DEVICES)

    def test_companion_configuration_is_exclusive_to_devices(self) -> None:
        for marker in (
            "_renderCompanionDeviceSecurity()",
            "_renderCompanionSecurityDialog()",
            "home_alarm/companion_devices",
        ):
            self.assertNotIn(marker, USERS)
        self.assertIn("home_alarm/companion_devices/security", DEVICES)
    def test_devices_exposes_complete_app_registration_management(self) -> None:
        for marker in (
            'devices.notificationDevices.registrations.title',
            '_renderRegistrationManager()',
            '_renderRegistrationDialog()',
            'home_alarm/mobile_app_devices/manage',
            'mobile_device_ids: ids',
            '"set_alias"', '"disable"', '"enable"', '"revoke"',
            '_openRegistrationSetup', '_registrationSelection',
        ):
            self.assertIn(marker, DEVICES)
        registration = DEVICES.index('${this._renderRegistrationManager()}')
        companions = DEVICES.index('setup.companionDevices', registration)
        self.assertLess(registration, companions)

    def test_registration_management_api_is_protected_and_secret_safe(self) -> None:
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        manager = (ROOT / "mobile_device_manager.py").read_text(encoding="utf-8")
        targets = (ROOT / "notification_targets.py").read_text(encoding="utf-8")
        self.assertIn('url = "/api/home_alarm/mobile_app_devices/manage"', api)
        self.assertIn('url = "/api/home_alarm/mobile_app_devices"', api)
        self.assertIn('url = "/api/home_alarm/mobile_app_devices/ensure_setup_target"', api)
        ensure = api[
            api.index("class AlarmMobileAppDeviceEnsureView"):
            api.index("class AlarmMobileAppDevicesManageView")
        ]
        self.assertIn("snapshot_mapping_roots(storage.data, mutation_roots)", ensure)
        self.assertIn("restore_configuration_roots_snapshot(storage.data, original, mutation_roots)", ensure)
        self.assertIn('register(AlarmMobileAppDevicesView, protect=False)', api)
        self.assertIn('register(AlarmDiscoverDevicesView, protect=False)', api)
        self.assertIn("config_lock_exempt = True", api)
        self.assertIn("def panel_catalog(self)", manager)
        self.assertIn("reconcile_targets=False", manager)
        self.assertIn("_hydrateMobileCatalogs", DEVICES)
        self.assertIn("this._hydrateMobileCatalogs();", DEVICES)
        self.assertNotIn("this._discoverMobileDevices();\n    this._loadCapabilities();", DEVICES)
        compat = (ROOT / "storage_compat.py").read_text(encoding="utf-8")
        self.assertIn("_capture_concurrent_mobile_app", compat)
        self.assertIn("_restore_concurrent_mobile_app", compat)
        self.assertIn("_capture_concurrent_companion_security", compat)
        self.assertIn("_restore_concurrent_companion_security", compat)
        self.assertIn("class AlarmCompanionDevicesView", api)
        companion_devices = api[
            api.index("class AlarmCompanionDevicesView"):
            api.index("class AlarmCompanionDeviceSetupView")
        ]
        self.assertIn("config_lock_exempt = True", companion_devices)
        mobile_api = (ROOT / "mobile_api.py").read_text(encoding="utf-8")
        self.assertIn('home_alarm/mobile/admin_device_catalog', mobile_api)
        self.assertIn("websocket_admin_device_catalog", mobile_api)
        self.assertIn('register(AlarmMobileAppDeviceEnsureView)', api)
        self.assertIn('register(AlarmMobileAppDevicesManageView)', api)
        self.assertIn('await manager.async_admin_manage(', api)
        self.assertIn('async def async_admin_manage(', manager)
        self.assertIn('explicit_confirmation_required', manager)
        self.assertIn('def audit_record(record: dict)', manager)
        self.assertIn('== "revoked"', targets)

    def test_mobile_reports_native_device_name_with_legacy_vault_compatibility(self) -> None:
        registration = private("Mobile_app/apps/rubise_home_alarm/lib/src/features/connection/data/mobile_registration.dart").read_text(encoding="utf-8")
        controller = private("Mobile_app/apps/rubise_home_alarm/lib/src/features/connection/application/connection_controller.dart").read_text(encoding="utf-8")
        self.assertIn("final String? deviceName;", registration)
        self.assertIn("deviceName: data['device_name'] as String?", registration)
        self.assertIn("'device_name': value.deviceName", registration)
        self.assertIn("final deviceName = registration.deviceName?.trim().isNotEmpty == true", controller)
        self.assertIn("'device_name': deviceName", controller)
    def test_registration_selector_uses_safe_unique_identity_details(self) -> None:
        for marker in (
            'this._registrationDisplayName(item)',
            'item.short_id', 'item.app_version',
            'this._registrationTimestamp(item.last_seen_at)',
            'row?.status !== "revoked"',
        ):
            self.assertIn(marker, DEVICES)
    def test_all_catalogs_include_the_stable_app_setup_contract(self) -> None:
        for path in I18N_CATALOGS:
            source = path.read_text(encoding="utf-8")
            with self.subTest(catalog=path.name):
                self.assertIn('"appLabel": "RUBISE App"', source)
                self.assertIn('"saveAndVerify"', source)
                self.assertIn('"readinessChecks"', source)
                self.assertIn('"registrations"', source)
                self.assertIn('"confirmRevoke"', source)

    def test_fun_languages_keep_the_app_name(self) -> None:
        script = private("scripts/style_fun_i18n.py").read_text(encoding="utf-8")
        self.assertIn("fun_protected_product_label", script)
        self.assertIn('return "RUBISE App"', script)

    def test_native_app_registration_is_part_of_the_same_setup(self) -> None:
        for marker in (
            'response?.mobile_devices',
            'mobile_device_id: form.mobile_device_id',
            'setup.appRegistration',
            'setup.appRegistrationRequired',
            'raw === "rubise_native_app"',
        ):
            self.assertIn(marker, DEVICES)
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        self.assertIn("mobile_app_devices", api)
        self.assertIn("from .notification_targets import RUBISE_NATIVE_ACTIVE_APP_IDS", api)
        self.assertIn("_mobile_app_device_catalog(storage", api)
        self.assertIn('from .mobile_device_manager import MobileDeviceManager', api)
        self.assertIn('await manager.async_assign(', api)
        self.assertIn('await manager.async_set_status(native_device_id, "disabled")', api)
        notifications = (ROOT / "notifications.py").read_text(encoding="utf-8")
        self.assertIn("stored_version = int(stored_version)", notifications)

    def test_native_catalog_omits_registration_secrets(self) -> None:
        package_name = "_unified_notification_device_setup_test"
        package = types.ModuleType(package_name)
        package.__path__ = [str(ROOT)]
        sys.modules[package_name] = package
        spec = importlib.util.spec_from_file_location(
            f"{package_name}.mobile_device_manager",
            ROOT / "mobile_device_manager.py",
        )
        module = importlib.util.module_from_spec(spec)
        sys.modules[spec.name] = module
        spec.loader.exec_module(module)
        MobileDeviceManager = module.MobileDeviceManager

        class Storage:
            data = {
                "users": [{"id": "alice", "name": "Alice"}],
                "mobile_app": {"devices": {"native-one": {
                    "device_name": "Phone", "platform": "android", "status": "pending",
                    "assigned_user_id": "", "installation_id": "secret-installation",
                    "ha_registration_id": "secret-webhook", "native_target_id": "pixel",
                }}},
                "notifications": {"devices": {"pixel": {
                    "name": "Pixel", "rubise_mobile_device_id": "native-one",
                    "mobile_app_app_id": "io.rubisehomealarm.app",
                    "mobile_app_webhook_id": "different-webhook",
                }}},
            }

            @staticmethod
            def find_user_by_id(user_id):
                return None

        rows = MobileDeviceManager(None, Storage()).panel_catalog()
        self.assertEqual("native-one", rows[0]["mobile_device_id"])
        self.assertNotIn("secret-installation", str(rows))
        self.assertNotIn("secret-webhook", str(rows))
        self.assertFalse(rows[0]["link_verified"])
        self.assertEqual([], rows[0]["eligible_target_ids"])
    def test_atomic_setup_endpoint_is_protected_transactional_and_revisioned(self) -> None:
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        manager = (ROOT / "mobile_device_manager.py").read_text(encoding="utf-8")
        block = api[
            api.index("class AlarmCompanionDeviceSetupView"):
            api.index("class AlarmCompanionDeviceSecurityView")
        ]
        for marker in (
            'url = "/api/home_alarm/companion_devices/setup"',
            'base_revision', 'stale_config_revision',
            'async with config_lock_transaction(request, storage)',
            '_three_way_rebase(',
            'snapshot_mapping_roots(storage.data, mutation_roots)',
            'restore_configuration_roots_snapshot(storage.data, original, mutation_roots)',
            'companion_setup_validation_failed',
            'already_bound',
            'manager.assign_in_memory(',
            'reconcile_rubise_native_notification_targets',
            '_save_specialized_mutation(',
            '"sync": sync or storage.get_panel_sync_state()',
            '"registration": registration,',
            '"stage": "verified"',
        ):
            self.assertIn(marker, block)
        self.assertIn("register(AlarmCompanionDeviceSetupView)", api)
        self.assertIn("def assign_in_memory(", manager)

        catalog_block = api[
            api.index("class AlarmCompanionDevicesView"):
            api.index("class AlarmCompanionDeviceSetupView")
        ]
        self.assertIn('"sync": storage.get_panel_sync_state()', catalog_block)
        self.assertIn('this._adoptMobileSetupRevision(response)', DEVICES)

    def test_devices_awaits_authoritative_revision_after_atomic_setup(self) -> None:
        panel = (ROOT / "www" / "home_alarm" / "panel.js").read_text(encoding="utf-8")
        self.assertIn('home_alarm/companion_devices/setup', DEVICES)
        self.assertIn('_mobileSetupRevision', DEVICES)
        self.assertIn('stale_config_revision', DEVICES)
        self.assertIn('base_revision: this._mobileSetupBaseRevision()', DEVICES)
        self.assertIn('const staleBody = this._apiErrorBody(error)', DEVICES)
        self.assertIn('this._adoptMobileSetupRevision(staleBody)', DEVICES)
        self.assertIn('baseState: JSON.parse(JSON.stringify(staleBody.current_state))', DEVICES)
        self.assertIn('payload?.sync?.revision || payload?._sync?.revision', DEVICES)
        self.assertIn('await this._reconcileNotificationSetupConfig()', DEVICES)
        self.assertIn('onComplete: (snapshot, error)', DEVICES)
        self.assertIn('const onComplete = typeof detail.onComplete', panel)
        self.assertIn('onComplete?.(snapshot, null)', panel)

        self.assertIn("_notificationTestFailureMessage", DEVICES)
        self.assertIn("rubise_native_notify_service_unavailable", DEVICES)

        retry = DEVICES[
            DEVICES.index('if (!this._adoptMobileSetupRevision(staleBody))'):
            DEVICES.index('response = await this.hass.callApi("POST", "home_alarm/companion_devices/setup", setupPayload());', DEVICES.index('if (!this._adoptMobileSetupRevision(staleBody))'))
        ]
        self.assertIn('await this._reconcileNotificationSetupConfig()', retry)

    def test_setup_preserves_existing_security_policy_and_uses_one_payload_builder(self) -> None:
        self.assertIn("hasStoredAssignment ? companion?.secure_action_enabled === true : true", DEVICES)
        self.assertIn("default_policy: String(companion?.default_policy || defaultSecurityPolicy)", DEVICES)
        self.assertIn("pin_fallback: companion?.pin_fallback === true", DEVICES)
        self.assertIn("_notificationSecurityPayload(form = {})", DEVICES)
        self.assertGreaterEqual(
            DEVICES.count("this._notificationSecurityPayload(form)"),
            2,
        )

    def test_registration_mutations_share_one_transaction_lane(self) -> None:
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        classes = (
            ("AlarmMobileAppRegistrationSettingsView", "AlarmMobileAppDeviceEnsureView"),
            ("AlarmMobileAppDeviceEnsureView", "AlarmMobileAppDevicesManageView"),
            ("AlarmMobileAppDevicesManageView", "AlarmCompanionDevicesView"),
            ("AlarmCompanionDeviceSetupView", "AlarmCompanionDeviceSecurityView"),
            ("AlarmCompanionDeviceSecurityView", "AlarmDiscoverDevicesView"),
        )
        for start, end in classes:
            block = api[api.index(f"class {start}"):api.index(f"class {end}")]
            self.assertIn(
                "async with config_lock_transaction(request, storage)",
                block,
            )

    def test_registration_catalog_discards_late_responses_and_queues_refresh(self) -> None:
        self.assertIn("_mobileAppDevicesRefreshQueued", DEVICES)
        self.assertIn("_companionDevicesRequestId", DEVICES)
        self.assertIn("requestId !== this._mobileAppDevicesRequestId", DEVICES)
        self.assertIn("requestId !== this._companionDevicesRequestId", DEVICES)
        self.assertIn("The endpoint response is authoritative", DEVICES)

    def test_setup_draft_invalidates_persisted_readiness(self) -> None:
        block = DEVICES[
            DEVICES.index('_patchNotificationSetup(patch)'):
            DEVICES.index('_closeNotificationSetup()', DEVICES.index('_patchNotificationSetup(patch)'))
        ]
        for marker in (
            '"enabled"',
            '"assigned_user_id"',
            '"mobile_device_id"',
            '"usage_profile"',
            'this._notificationReadinessResult = null',
            'this._notificationSetupVerified = false',
        ):
            self.assertIn(marker, block)
        self.assertNotIn(
            "queueMicrotask(() => this._checkNotificationReadiness",
            DEVICES,
        )
        self.assertIn(
            'this._notificationSetupVerified ? html`<rubise-button outlined',
            DEVICES,
        )

    def test_mobile_pending_screen_exposes_exact_registration_and_refreshes_in_place(self) -> None:
        controller = private("Mobile_app/apps/rubise_home_alarm/lib/src/features/connection/application/connection_controller.dart").read_text(encoding="utf-8")
        gate = private("Mobile_app/apps/rubise_home_alarm/lib/src/features/connection/presentation/connection_gate.dart").read_text(encoding="utf-8")
        role_screen = private("Mobile_app/apps/rubise_home_alarm/lib/src/features/device/presentation/device_role_screen.dart").read_text(encoding="utf-8")
        for marker in (
            "pendingRegistrationResponse", "registrationShortId",
            "Future<void> refreshAssignment", "_syncAssignmentRefresh",
            "setAppForeground", "Duration(seconds: 10)",
        ):
            self.assertIn(marker, controller)
        self.assertIn("connectionRegistrationId", role_screen)
        self.assertIn("registrationDeviceName", role_screen)
        self.assertIn(".refreshAssignment(", role_screen)
        self.assertIn("ConnectionStage.assignmentPending => const DeviceRoleScreen", gate)
        self.assertNotIn("ConnectionStage.assignmentPending => _MessageScreen(\n          icon: Icons.person_add_alt_1,\n          title: l10n.connectionAssignmentPendingTitle,\n          message: l10n.connectionAssignmentPendingBody,", gate)
    def test_pending_registration_does_not_wait_for_ha_notify_entity(self) -> None:
        notifications = (ROOT / "notifications.py").read_text(encoding="utf-8")
        targets = (ROOT / "notification_targets.py").read_text(encoding="utf-8")
        mobile_api = (ROOT / "mobile_api.py").read_text(encoding="utf-8")
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        for marker in (
            "synthesize_rubise_native_app_targets(",
            'generic_service_available="mobile_app" in notify_service_ids',
            'registered_notify_service',
        ):
            self.assertIn(marker, notifications)
        self.assertIn('target_id = existing_id or f"rubise_app_{safe_device_id}"', targets)
        self.assertIn('"service": registered_service or "mobile_app"', targets)
        self.assertIn('await async_discover_devices(hass, _devices(hass).storage)', mobile_api)
        self.assertIn("connection.send_result(msg[\"id\"], result)", mobile_api)
        self.assertIn("async_create_task", mobile_api)
        self.assertIn('def _is_companion_notification_target(', api)
        self.assertIn('str(device.get("service") or "").strip() == "mobile_app"', api)
        self.assertIn('async _openRegistrationSetup(', DEVICES)
        self.assertIn('await this._ensureRegistrationSetupTarget(row)', DEVICES)
        self.assertIn('async _approveRegistrationWithoutNotifications(row)', DEVICES)
        self.assertIn('target_id: ""', DEVICES)
        self.assertIn('notification: {}', DEVICES)
        self.assertIn('usage_profile: "shared_alarm_interface"', DEVICES)
        self.assertIn('(row?.effective_role || row?.usage_profile) === "shared_alarm_interface"', DEVICES)
        self.assertIn('const summary = (this._companionDevices || []).find', DEVICES)
    def test_localization_contract_is_present(self) -> None:
        self.assertIn('"companionSecurity": "Personal Companion security"', ENGLISH)
        self.assertIn('"testSeverity": "Test severity"', ENGLISH)
        self.assertIn('"testActionable": "Action buttons"', ENGLISH)


if __name__ == "__main__":
    unittest.main()
