import contextvars
import functools
import asyncio
import logging

from homeassistant import config_entries
import copy
import voluptuous as vol
from homeassistant.helpers.selector import selector
from homeassistant.util.dt import utcnow
from uuid import uuid4

from .const import (
    DOMAIN, UNASSIGNED_ZONE, SOS_ZONE,
    PIN_LOCKOUT_DEFAULT_MAX_FAILURES,
    PIN_LOCKOUT_DEFAULT_INITIAL_SECONDS,
    PIN_LOCKOUT_DEFAULT_MULTIPLIER,
    SOS_BEHAVIOR_OPTIONS,
    default_emergency_pin_would_disarm,
    SOS_DEFAULT_PIN,
    SOS_SOURCE_KINDS,
)
from .pin_checks import async_prime_new_pin, async_prime_pin, hash_new_pin
from .notifications import async_discover_devices, DEFAULT_DEVICE_SETTINGS, DEFAULT_ESCALATION_SETTINGS
from .config_lock import restore_configuration_snapshot
from .runtime_deadline import await_started_operation, finish_once_started
from .storage_transaction import storage_config_transaction


_LOGGER = logging.getLogger(__name__)


_ROLE_OPTIONS = [
    {"value": "admin", "label": "🔑 Admin — full control"},
    {"value": "user",  "label": "👤 User — arm & disarm"},
    {"value": "guest", "label": "👥 Guest — arm only"},
]

_TRIGGER_TYPE_OPTIONS = [
    {"value": "instant", "label": "Instant — sensor immediately triggers alarm"},
    {"value": "entry",   "label": "Entry — countdown starts before triggering"},
]

_SOS_BEHAVIOR_OPTIONS = [
    {"value": "silent_disarm", "label": "Silent disarm"},
    {"value": "standalone_sos", "label": "Standalone SOS"},
]

_SOS_SOURCE_KIND_OPTIONS = [
    {"value": "rf_bridge_event", "label": "RF Bridge event"},
    {"value": "ha_entity_state", "label": "HA entity state"},
    {"value": "manual_test", "label": "Manual test"},
]

# ─────────────────────────────────────────────
# Notification step constants
# ─────────────────────────────────────────────

_NOTIFICATION_MODE_OPTIONS = [
    {"value": "silent",  "label": "Silent — no alert"},
    {"value": "vibrate", "label": "Vibrate — quiet alert"},
    {"value": "sound",   "label": "Sound — full alert"},
]
_VALID_MODES = {"silent", "vibrate", "sound"}

_ESCALATION_MODE_OPTIONS = [
    {"value": "same",    "label": "Same as notification mode"},
    {"value": "silent",  "label": "Silent — no alert"},
    {"value": "vibrate", "label": "Vibrate — quiet alert"},
    {"value": "sound",   "label": "Sound — full alert"},
]

_LANGUAGE_OPTIONS = [
    {"value": "en",    "label": "English"},
    {"value": "fr",    "label": "Français"},
    {"value": "es",    "label": "Español"},
    {"value": "de",    "label": "Deutsch"},
    {"value": "it",    "label": "Italiano"},
    {"value": "pt",    "label": "Português (Portugal)"},
    {"value": "pt_br", "label": "Português (Brasil)"},
    {"value": "nl",    "label": "Nederlands"},
    {"value": "ru",    "label": "Русский"},
    {"value": "ja",    "label": "日本語"},
    {"value": "pl",    "label": "Polski"},
    {"value": "cs",    "label": "Čeština"},
    {"value": "ro",    "label": "Română"},
]

_GROUP_OPTIONS = [
    {"value": "all",            "label": "All devices"},
    {"value": "security_admin", "label": "Security admin"},
]


def _notification_group_options(storage) -> list[dict]:
    notif = storage.data.get("notifications", {}) if storage else {}
    groups = notif.get("groups", {})
    labels = notif.get("group_labels", {})
    builtins = list(_GROUP_OPTIONS)
    custom = [
        {"value": key, "label": labels.get(key) or key.replace("_", " ").title()}
        for key in sorted(groups)
        if key not in ("all", "security_admin")
    ]
    return builtins + custom

_SENSOR_EVENT_TYPE_OPTIONS = [
    {"value": "any",       "label": "Any activation"},
    {"value": "motion",    "label": "Motion (PIR)"},
    {"value": "contact",   "label": "Contact (door/window)"},
    {"value": "signal",    "label": "RF signal"},
    {"value": "vibration", "label": "Vibration"},
    {"value": "smoke",     "label": "Smoke"},
    {"value": "co",        "label": "CO"},
    {"value": "water",     "label": "Water"},
    {"value": "activity",  "label": "Generic activity"},
]

_ALARM_MODE_OPTIONS = [
    {"value": "disarmed",            "label": "Disarmed"},
    {"value": "armed_home",          "label": "Home"},
    {"value": "armed_away",          "label": "Away"},
    {"value": "armed_night",         "label": "Night"},
    {"value": "armed_vacation",      "label": "Vacation"},
    {"value": "armed_custom_bypass", "label": "Custom Bypass"},
]

_SA_TYPE_OPTIONS = [
    {"value": "sensor", "label": "Specific sensor(s)"},
    {"value": "zone",   "label": "Zone (all sensors in zone)"},
]

_DEFAULT_RULES = {
    "alarm_triggered": {"enabled": True,  "target": {"groups": ["all"],            "devices": []}},
    "alarm_armed":     {"enabled": False, "target": {"groups": [],                 "devices": []}},
    "alarm_disarmed":  {"enabled": False, "target": {"groups": [],                 "devices": []}},
    "failed_pin":      {"enabled": False, "target": {"groups": ["security_admin"], "devices": []}},
    "locked_out":      {"enabled": True,  "target": {"groups": ["security_admin"], "devices": []}},
    "sensor_anomaly":  {"enabled": True,  "target": {"groups": ["security_admin"], "devices": []}},
    "sos_triggered":   {"enabled": False, "target": {"groups": [],                 "devices": []}},
}


def _is_hidden_zone(zone_key: str, zone_data: dict | None) -> bool:
    zone_data = zone_data or {}
    return (
        zone_key == SOS_ZONE
        or zone_data.get("hidden") is True
        or zone_data.get("system") == "sos"
    )


def _visible_zones(zones: dict) -> dict:
    return {
        key: zone
        for key, zone in (zones or {}).items()
        if not _is_hidden_zone(key, zone)
    }


def _known_sensor_options(storage, *, include_sos: bool = False) -> list[dict]:
    stats = storage.data.get("sensor_stats", {})
    managed = storage.data.get("sensor_manager", {}).get("sensors", {})
    sos_ids = set(storage.data.get("zones", {}).get(SOS_ZONE, {}).get("sensors", []))
    sensor_ids = set(stats) | set(managed)
    options = []
    for sensor_id in sorted(sensor_ids):
        if not include_sos and sensor_id in sos_ids:
            continue
        managed_rec = managed.get(sensor_id, {})
        stat_rec = stats.get(sensor_id, {})
        name = managed_rec.get("sensor_name") or stat_rec.get("sensor_name") or sensor_id
        sensor_type = managed_rec.get("sensor_type") or stat_rec.get("sensor_type")
        suffix = f" ({sensor_type})" if sensor_type else ""
        options.append({"value": sensor_id, "label": f"{name}{suffix}"})
    return options


async def _throttled_admin_pin(storage, admin_pin: str) -> dict | None:
    """Check an admin PIN under the same lockout as every other PIN path.

    A locked system checks the PIN only while the admin override budget lasts,
    a wrong PIN is always counted, and a right one resets the episode counter.
    """
    await async_prime_pin(storage, admin_pin, "admins")
    available = getattr(storage, "admin_pin_override_available", None)
    if callable(available) and not available():
        return None
    admin_user = storage.find_authorized_admin_by_pin(admin_pin)
    if admin_user:
        await storage.record_successful_auth(admin_user)
        return admin_user
    await storage.record_failed_attempt()
    return None


class HomeAlarmOptionsFlow(config_entries.OptionsFlow):
    """Options flow for RUBISE Home Alarm (HA 2025 compatible)."""

    async def _reload_runtime_best_effort(self, manager, *, name: str) -> None:
        """Bound post-save reconciliation without failing an already durable save."""
        try:
            await await_started_operation(
                self.hass, manager.async_reload(), timeout=10.0
            )
        except asyncio.TimeoutError:
            _LOGGER.warning(
                "home_alarm: options flow %s reload outcome unknown", name
            )

    # ─────────────────────────────────────────────
    # MAIN MENU
    # ─────────────────────────────────────────────

    async def async_step_init(self, user_input=None):
        storage = self._get_storage()
        if storage and storage.get_config_lock().get("enabled"):
            return self.async_show_menu(
                step_id="init",
                menu_options=["system_recovery"],
            )
        return self.async_show_menu(
            step_id="init",
            menu_options=["users", "alarm_modes", "zones", "sensors", "recipes", "notifications", "sensor_alerts", "system"],
        )

    # ─────────────────────────────────────────────
    # 👥 USER MANAGEMENT — entry
    # ─────────────────────────────────────────────

    async def async_step_users(self, user_input=None):
        return self.async_show_menu(
            step_id="users",
            menu_options=["users_add", "users_select", "users_lockout", "users_sos"],
        )

    # ─────────────────────────────────────────────
    # 👥 USER MANAGEMENT — add user
    # ─────────────────────────────────────────────

    async def async_step_users_add(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        errors: dict = {}

        if user_input is not None:
            name     = str(user_input.get("name", "")).strip()
            pin      = str(user_input.get("pin", ""))
            confirm  = str(user_input.get("confirm_pin", ""))
            role     = user_input.get("role", "user")
            if pin == confirm:
                await async_prime_new_pin(storage, pin)

            if not name:
                errors["name"] = "required"
            if not pin.isdigit() or len(pin) < 4:
                errors["pin"] = "invalid_pin"
            elif pin != confirm:
                errors["confirm_pin"] = "pin_mismatch"
            elif not storage.is_pin_unique(pin):
                errors["pin"] = "pin_not_unique"
            elif storage.get_sos_config().get("enabled") and storage.is_sos_pin(pin):
                errors["pin"] = "pin_not_unique"

            if not errors:
                new_user = {
                    "id":       f"user_{uuid4().hex[:8]}",
                    "name":     name,
                    "pin_hash": hash_new_pin(storage, pin),
                    "role":     role,
                    "enabled":  True,
                }
                storage.data.setdefault("users", []).append(new_user)
                await self._save_config(storage)
                return self.async_create_entry(title="", data={})

        return self.async_show_form(
            step_id="users_add",
            data_schema=vol.Schema({
                vol.Required("name"):        str,
                vol.Required("pin"):         str,
                vol.Required("confirm_pin"): str,
                vol.Required("role", default="user"): selector({
                    "select": {"options": _ROLE_OPTIONS, "translation_key": "role"}
                }),
            }),
            errors=errors,
        )

    # ─────────────────────────────────────────────
    # 👥 USER MANAGEMENT — select user to manage
    # ─────────────────────────────────────────────

    async def async_step_users_select(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        users = storage.data.get("users", [])
        if not users:
            return self.async_abort(reason="no_users")

        if user_input is not None:
            self._editing_user_id = user_input["user_id"]
            return await self.async_step_users_manage()

        user_options = [
            {
                "value": u["id"],
                "label": (
                    f"{u.get('name', u['id'])}"
                    f" [{u.get('role', 'user')}]"
                    f"{'  ⛔' if not u.get('enabled', True) else ''}"
                ),
            }
            for u in users
        ]

        return self.async_show_form(
            step_id="users_select",
            data_schema=vol.Schema({
                vol.Required("user_id"): selector({
                    "select": {"options": user_options}
                }),
            }),
        )

    # ─────────────────────────────────────────────
    # 👥 USER MANAGEMENT — per-user action menu
    # ─────────────────────────────────────────────

    async def async_step_users_manage(self, user_input=None):
        return self.async_show_menu(
            step_id="users_manage",
            menu_options=["users_edit", "users_change_pin_auth", "users_remove"],
        )

    # ─────────────────────────────────────────────
    # 👥 USER MANAGEMENT — edit name / role / enabled
    # ─────────────────────────────────────────────

    async def async_step_users_edit(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        uid = getattr(self, "_editing_user_id", None)
        target = next((u for u in storage.data.get("users", []) if u["id"] == uid), None)
        if not target:
            return self.async_abort(reason="user_not_found")

        errors: dict = {}

        if user_input is not None:
            new_name    = str(user_input.get("name", "")).strip()
            new_role    = user_input.get("role", target.get("role", "user"))
            new_enabled = bool(user_input.get("enabled", True))

            if not new_name:
                errors["name"] = "required"

            # Safety: keep one enabled administrator with unlimited access.
            resulting = dict(target)
            resulting.update({"role": new_role, "enabled": new_enabled})
            if (
                storage.is_permanent_admin(target)
                and not storage.is_permanent_admin(resulting)
                and storage.count_permanent_admins() <= 1
            ):
                errors["role" if new_role != "admin" else "enabled"] = "last_admin"

            if not errors:
                target["name"]    = new_name
                target["role"]    = new_role
                target["enabled"] = new_enabled
                await self._save_config(storage)
                return self.async_create_entry(title="", data={})

        return self.async_show_form(
            step_id="users_edit",
            data_schema=vol.Schema({
                vol.Required("name",    default=target.get("name", "")): str,
                vol.Required("role",    default=target.get("role", "user")): selector({
                    "select": {"options": _ROLE_OPTIONS, "translation_key": "role"}
                }),
                vol.Required("enabled", default=target.get("enabled", True)): selector({
                    "boolean": {}
                }),
            }),
            errors=errors,
            description_placeholders={"user_name": target.get("name", "?")},
        )

    # ─────────────────────────────────────────────
    # 👥 USER MANAGEMENT — PIN change: security gate
    # ─────────────────────────────────────────────

    async def async_step_users_change_pin_auth(self, user_input=None):
        """Require any valid admin PIN before allowing a PIN change.

        This step is intentionally strict: even HA admin session access is
        not sufficient — the operator must physically know an admin PIN.
        """
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        uid = getattr(self, "_editing_user_id", None)
        target = next((u for u in storage.data.get("users", []) if u["id"] == uid), None)
        if not target:
            return self.async_abort(reason="user_not_found")

        errors: dict = {}

        if user_input is not None:
            admin_pin = str(user_input.get("admin_pin", ""))
            verifier = await _throttled_admin_pin(storage, admin_pin)
            if not verifier:
                errors["admin_pin"] = "invalid_admin_pin"
            else:
                # Security gate passed — proceed to new PIN form
                self._change_pin_verified = True
                return await self.async_step_users_change_pin_new()

        return self.async_show_form(
            step_id="users_change_pin_auth",
            data_schema=vol.Schema({
                vol.Required("admin_pin"): str,
            }),
            errors=errors,
            description_placeholders={"user_name": target.get("name", "?")},
        )

    # ─────────────────────────────────────────────
    # 👥 USER MANAGEMENT — PIN change: new PIN
    # ─────────────────────────────────────────────

    async def async_step_users_change_pin_new(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        # Reject if security gate was skipped
        if not getattr(self, "_change_pin_verified", False):
            return self.async_abort(reason="not_authenticated")

        uid = getattr(self, "_editing_user_id", None)
        target = next((u for u in storage.data.get("users", []) if u["id"] == uid), None)
        if not target:
            return self.async_abort(reason="user_not_found")

        errors: dict = {}

        if user_input is not None:
            new_pin = str(user_input.get("new_pin", ""))
            confirm = str(user_input.get("confirm_pin", ""))
            if new_pin == confirm:
                await async_prime_new_pin(storage, new_pin)
                target = next((u for u in storage.data.get("users", []) if u["id"] == uid), None)
                if not target:
                    return self.async_abort(reason="user_not_found")

            if not new_pin.isdigit() or len(new_pin) < 4:
                errors["new_pin"] = "invalid_pin"
            elif new_pin != confirm:
                errors["confirm_pin"] = "pin_mismatch"
            elif not storage.is_pin_unique(new_pin, exclude_id=uid):
                errors["new_pin"] = "pin_not_unique"
            elif storage.get_sos_config().get("enabled") and storage.is_sos_pin(new_pin):
                errors["new_pin"] = "pin_not_unique"
            else:
                storage.set_user_pin(target, new_pin)
                self._change_pin_verified = False   # reset gate
                await self._save_config(storage)
                return self.async_create_entry(title="", data={})

        return self.async_show_form(
            step_id="users_change_pin_new",
            data_schema=vol.Schema({
                vol.Required("new_pin"):     str,
                vol.Required("confirm_pin"): str,
            }),
            errors=errors,
            description_placeholders={"user_name": target.get("name", "?")},
        )

    # ─────────────────────────────────────────────
    # 👥 USER MANAGEMENT — remove (soft-delete)
    # ─────────────────────────────────────────────

    async def async_step_users_remove(self, user_input=None):
        """Soft-delete a user by setting enabled=False.

        The user record is kept so their name appears in historical log entries.
        They can be re-enabled via 'Edit user info'.
        """
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        uid = getattr(self, "_editing_user_id", None)
        target = next((u for u in storage.data.get("users", []) if u["id"] == uid), None)
        if not target:
            return self.async_abort(reason="user_not_found")

        errors: dict = {}

        if user_input is not None:
            # Guard: cannot soft-delete the last admin
            if storage.is_permanent_admin(target) and storage.count_permanent_admins() <= 1:
                errors["base"] = "last_admin"
            else:
                target["enabled"] = False
                await self._save_config(storage)
                return self.async_create_entry(title="", data={})

        return self.async_show_form(
            step_id="users_remove",
            data_schema=vol.Schema({}),     # confirmation: just submit
            errors=errors,
            description_placeholders={"user_name": target.get("name", "?")},
        )

    # ─────────────────────────────────────────────
    # 👥 USER MANAGEMENT — lockout settings
    # ─────────────────────────────────────────────

    async def async_step_users_lockout(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        sec = storage.data.setdefault("security", {})
        pl  = sec.setdefault("pin_lockout", {})
        pl.setdefault("enabled",                True)
        pl.setdefault("log_failed_attempts",     True)
        pl.setdefault("max_failures",            PIN_LOCKOUT_DEFAULT_MAX_FAILURES)
        pl.setdefault("initial_lockout_seconds", PIN_LOCKOUT_DEFAULT_INITIAL_SECONDS)
        pl.setdefault("multiplier",              PIN_LOCKOUT_DEFAULT_MULTIPLIER)

        if user_input is not None:
            pl["enabled"]                = bool(user_input.get("enabled", True))
            pl["log_failed_attempts"]    = bool(user_input.get("log_failed_attempts", True))
            pl["max_failures"]           = max(3, int(user_input.get("max_failures", 5)))
            pl["initial_lockout_seconds"] = max(10, int(user_input.get("initial_lockout_seconds", 30)))
            pl["multiplier"]             = max(1.0, float(user_input.get("multiplier", 2.0)))
            await self._save_config(storage)
            return self.async_create_entry(title="", data={})

        return self.async_show_form(
            step_id="users_lockout",
            data_schema=vol.Schema({
                vol.Required("enabled", default=pl["enabled"]): selector({"boolean": {}}),
                vol.Required("log_failed_attempts", default=pl["log_failed_attempts"]): selector({"boolean": {}}),
                vol.Required("max_failures", default=pl["max_failures"]): selector({
                    "number": {"min": 3, "max": 20, "mode": "box"},
                }),
                vol.Required("initial_lockout_seconds", default=pl["initial_lockout_seconds"]): selector({
                    "number": {"min": 10, "max": 3600, "mode": "box", "unit_of_measurement": "s"},
                }),
                vol.Required("multiplier", default=pl["multiplier"]): selector({
                    "number": {"min": 1.0, "max": 10.0, "step": 0.5, "mode": "box"},
                }),
            }),
        )

    # ─────────────────────────────────────────────
    # SOS / DURESS MODE
    # ─────────────────────────────────────────────

    async def async_step_users_sos(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")
        sos = storage.get_sos_config()
        menu = [
            "users_sos_settings",
            "users_sos_change_pin_auth",
            "users_sos_clear_policy_auth",
            "users_sos_source_add",
            "users_sos_test",
        ]
        if sos.get("trigger_sources"):
            menu.append("users_sos_source_select")
        if storage.get_sos_runtime().get("sos_active"):
            if sos.get("require_admin_to_clear", True):
                menu.append("users_sos_clear_auth")
            else:
                menu.append("users_sos_clear")
        return self.async_show_menu(step_id="users_sos", menu_options=menu)

    async def async_step_users_sos_settings(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")
        sos = storage.get_sos_config()
        errors: dict = {}

        if user_input is not None:
            enabling = bool(user_input.get("enabled", False))
            if default_emergency_pin_would_disarm(
                enabled=enabling and bool(user_input.get("pin_enabled", True)),
                was_enabled=bool(sos.get("enabled")) and bool(sos.get("pin_enabled", True)),
                behavior=user_input.get("pin_behavior"),
                previous_behavior=sos.get("pin_behavior", "silent_disarm"),
                is_default=storage.is_sos_pin_default(),
            ):
                # A well-known default PIN that disarms is a public disarm code.
                errors["pin_behavior"] = "default_pin_disarms"
            elif enabling and storage.is_sos_pin_default() and not user_input.get("confirm_default_pin"):
                errors["confirm_default_pin"] = "required"
            elif user_input.get("pin_behavior") not in SOS_BEHAVIOR_OPTIONS:
                errors["pin_behavior"] = "invalid"
            elif user_input.get("source_behavior") not in SOS_BEHAVIOR_OPTIONS:
                errors["source_behavior"] = "invalid"
            else:
                sos["enabled"] = enabling
                sos["pin_enabled"] = bool(user_input.get("pin_enabled", True))
                sos["allow_lockout_bypass"] = bool(user_input.get("allow_lockout_bypass", True))
                sos["silent_success"] = bool(user_input.get("silent_success", True))
                sos["pin_behavior"] = user_input.get("pin_behavior", "silent_disarm")
                sos["source_behavior"] = user_input.get("source_behavior", "standalone_sos")
                sos["log_to_history"] = bool(user_input.get("log_to_history", True))
                groups = list(user_input.get("notification_groups", []))
                enabled_devices = {
                    dev_id
                    for dev_id, dev in storage.data.get("notifications", {}).get("devices", {}).items()
                    if dev.get("enabled", False)
                }
                devices = [
                    d for d in list(user_input.get("notification_devices", []))
                    if d in enabled_devices
                ]
                sos["notification_targets"] = {"groups": groups, "devices": devices}
                rules = storage.data.setdefault("notifications", {}).setdefault("rules", {})
                rules["sos_triggered"] = {
                    "enabled": bool(groups or devices),
                    "target": sos["notification_targets"],
                }
                await self._save_config(storage)
                adapter_mgr = self.hass.data.get(DOMAIN, {}).get("event_adapters")
                if adapter_mgr:
                    await self._reload_runtime_best_effort(adapter_mgr, name="event_adapters")
                return self.async_create_entry(title="", data={})

        target = sos.get("notification_targets", {})
        group_options = _notification_group_options(storage)
        device_options = [
            {"value": dev_id, "label": dev.get("name", dev_id)}
            for dev_id, dev in storage.data.get("notifications", {}).get("devices", {}).items()
            if dev.get("enabled", False)
        ]
        target_devices = [d for d in target.get("devices", []) if any(o["value"] == d for o in device_options)]
        return self.async_show_form(
            step_id="users_sos_settings",
            data_schema=vol.Schema({
                vol.Required("enabled", default=sos.get("enabled", False)): selector({"boolean": {}}),
                vol.Required("pin_enabled", default=sos.get("pin_enabled", True)): selector({"boolean": {}}),
                vol.Required("allow_lockout_bypass", default=sos.get("allow_lockout_bypass", True)): selector({"boolean": {}}),
                vol.Required("silent_success", default=sos.get("silent_success", True)): selector({"boolean": {}}),
                vol.Required("pin_behavior", default=sos.get("pin_behavior", "silent_disarm")): selector({"select": {"options": _SOS_BEHAVIOR_OPTIONS, "translation_key": "sos_behavior"}}),
                vol.Required("source_behavior", default=sos.get("source_behavior", "standalone_sos")): selector({"select": {"options": _SOS_BEHAVIOR_OPTIONS, "translation_key": "sos_behavior"}}),
                vol.Required("log_to_history", default=sos.get("log_to_history", True)): selector({"boolean": {}}),
                vol.Optional("notification_groups", default=target.get("groups", [])): selector({"select": {"multiple": True, "options": group_options}}),
                vol.Optional("notification_devices", default=target_devices): selector({"select": {"multiple": True, "options": device_options}}),
                vol.Optional("confirm_default_pin", default=False): selector({"boolean": {}}),
            }),
            errors=errors,
            description_placeholders={
                "default_pin": SOS_DEFAULT_PIN,
                "pin_note": "Required only when enabling SOS while the default SOS PIN is still set.",
            },
        )

    async def async_step_users_sos_change_pin_auth(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")
        errors: dict = {}
        if user_input is not None:
            admin_pin = str(user_input.get("admin_pin", ""))
            admin_user = await _throttled_admin_pin(storage, admin_pin)
            if not admin_user:
                errors["admin_pin"] = "invalid_admin_pin"
            else:
                self._sos_pin_admin = admin_user
                return await self.async_step_users_sos_change_pin_new()
        return self.async_show_form(
            step_id="users_sos_change_pin_auth",
            data_schema=vol.Schema({vol.Required("admin_pin"): str}),
            errors=errors,
        )

    async def async_step_users_sos_change_pin_new(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")
        if not getattr(self, "_sos_pin_admin", None):
            return self.async_abort(reason="not_authenticated")
        errors: dict = {}
        if user_input is not None:
            new_pin = str(user_input.get("new_pin", ""))
            confirm = str(user_input.get("confirm_pin", ""))
            if new_pin == confirm:
                await async_prime_new_pin(storage, new_pin)
            if not new_pin.isdigit() or len(new_pin) < 6:
                errors["new_pin"] = "invalid_pin"
            elif new_pin != confirm:
                errors["confirm_pin"] = "pin_mismatch"
            elif not storage.is_pin_unique(new_pin):
                errors["new_pin"] = "pin_not_unique"
            else:
                storage.set_sos_pin(new_pin)
                await storage.log_sos_audit(
                    "sos_pin_changed",
                    extra={"admin_user_id": self._sos_pin_admin.get("id")},
                )
                self._sos_pin_admin = None
                await self._save_config(storage)
                return self.async_create_entry(title="", data={})
        return self.async_show_form(
            step_id="users_sos_change_pin_new",
            data_schema=vol.Schema({
                vol.Required("new_pin"): str,
                vol.Required("confirm_pin"): str,
            }),
            errors=errors,
        )

    async def async_step_users_sos_clear_policy_auth(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")
        errors: dict = {}
        if user_input is not None:
            admin_pin = str(user_input.get("admin_pin", ""))
            admin_user = await _throttled_admin_pin(storage, admin_pin)
            if not admin_user:
                errors["admin_pin"] = "invalid_admin_pin"
            else:
                self._sos_policy_admin = admin_user
                return await self.async_step_users_sos_clear_policy()
        return self.async_show_form(
            step_id="users_sos_clear_policy_auth",
            data_schema=vol.Schema({vol.Required("admin_pin"): str}),
            errors=errors,
        )

    async def async_step_users_sos_clear_policy(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")
        if not getattr(self, "_sos_policy_admin", None):
            return self.async_abort(reason="not_authenticated")
        sos = storage.get_sos_config()
        if user_input is not None:
            sos["require_admin_to_clear"] = bool(user_input.get("require_admin_to_clear", True))
            await storage.log_sos_audit(
                "sos_clear_policy_changed",
                extra={"admin_user_id": self._sos_policy_admin.get("id")},
            )
            self._sos_policy_admin = None
            await self._save_config(storage)
            return self.async_create_entry(title="", data={})
        return self.async_show_form(
            step_id="users_sos_clear_policy",
            data_schema=vol.Schema({
                vol.Required("require_admin_to_clear", default=sos.get("require_admin_to_clear", True)): selector({"boolean": {}}),
            }),
        )

    async def async_step_users_sos_source_add(self, user_input=None):
        return await self._users_sos_source_form(None, user_input, "users_sos_source_add")

    async def async_step_users_sos_source_select(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")
        sources = storage.get_sos_config().get("trigger_sources", [])
        if not sources:
            return self.async_abort(reason="no_sources")
        if user_input is not None:
            self._editing_sos_source_id = user_input.get("source_id")
            return await self.async_step_users_sos_source_manage()
        return self.async_show_form(
            step_id="users_sos_source_select",
            data_schema=vol.Schema({
                vol.Required("source_id"): selector({"select": {
                    "options": [{"value": s["id"], "label": s.get("label", s["id"])} for s in sources]
                }}),
            }),
        )

    async def async_step_users_sos_source_manage(self, user_input=None):
        return self.async_show_menu(
            step_id="users_sos_source_manage",
            menu_options=["users_sos_source_edit", "users_sos_source_delete"],
        )

    async def async_step_users_sos_source_edit(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")
        source_id = getattr(self, "_editing_sos_source_id", None)
        source = next((s for s in storage.get_sos_config().get("trigger_sources", []) if s.get("id") == source_id), None)
        if not source:
            return self.async_abort(reason="source_not_found")
        return await self._users_sos_source_form(source, user_input, "users_sos_source_edit")

    async def async_step_users_sos_source_delete(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")
        source_id = getattr(self, "_editing_sos_source_id", None)
        if user_input is not None:
            sos = storage.get_sos_config()
            sos["trigger_sources"] = [s for s in sos.get("trigger_sources", []) if s.get("id") != source_id]
            storage.sync_sos_zone()
            await self._save_config(storage)
            adapter_mgr = self.hass.data.get(DOMAIN, {}).get("event_adapters")
            if adapter_mgr:
                await self._reload_runtime_best_effort(adapter_mgr, name="event_adapters")
            return self.async_create_entry(title="", data={})
        return self.async_show_form(step_id="users_sos_source_delete", data_schema=vol.Schema({}))

    async def _users_sos_source_form(self, existing: dict | None, user_input, step_id: str):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")
        errors: dict = {}
        cfg = existing.get("config", {}) if existing else {}
        managed_sensors = storage.data.get("sensor_manager", {}).get("sensors", {})
        existing_managed_id = str(
            cfg.get("managed_sensor_id")
            or (cfg.get("sensor_id") if cfg.get("sensor_id") in managed_sensors else "")
            or ""
        ).strip()

        if user_input is not None:
            label = str(user_input.get("label", "")).strip()
            managed_sensor_id = str(user_input.get("managed_sensor_id", "")).strip()
            managed_sensor = managed_sensors.get(managed_sensor_id)
            if not managed_sensor_id:
                errors["managed_sensor_id"] = "required"
            elif not managed_sensor:
                errors["managed_sensor_id"] = "invalid"
            elif not label:
                label = managed_sensor.get("sensor_name") or managed_sensor_id
            if not label:
                errors["label"] = "required"

            if not errors:
                sos = storage.get_sos_config()
                sources = list(sos.get("trigger_sources", []))
                record = {
                    "id": existing.get("id") if existing else f"sos_{uuid4().hex[:8]}",
                    "label": label,
                    "enabled": bool(user_input.get("enabled", True)),
                    "kind": "managed_sensor",
                    "config": {"managed_sensor_id": managed_sensor_id},
                }
                def _source_fp(src: dict) -> tuple:
                    sc = src.get("config", {})
                    return ("managed_sensor", str(sc.get("managed_sensor_id", "")).strip())

                existing_fps = {
                    _source_fp(src)
                    for src in sources
                    if src.get("id") != record["id"]
                }
                if _source_fp(record) in existing_fps:
                    errors["label"] = "already_exists"
                else:
                    if existing:
                        idx = next((i for i, src in enumerate(sources) if src.get("id") == existing.get("id")), None)
                        if idx is not None:
                            sources[idx] = record
                        else:
                            sources.append(record)
                    else:
                        sources.append(record)
                    sos["trigger_sources"] = sources
                    storage.sync_sos_zone()
                    await self._save_config(storage)
                    adapter_mgr = self.hass.data.get(DOMAIN, {}).get("event_adapters")
                    if adapter_mgr:
                        await self._reload_runtime_best_effort(adapter_mgr, name="event_adapters")
                    return self.async_create_entry(title="", data={})

        managed_options = [
            {"value": sid, "label": f"{sensor.get('sensor_name', sid)} ({sid})"}
            for sid, sensor in managed_sensors.items()
        ]

        return self.async_show_form(
            step_id=step_id,
            data_schema=vol.Schema({
                vol.Optional("label", default=(existing or {}).get("label", "")): str,
                vol.Required("managed_sensor_id", default=existing_managed_id): selector({"select": {"options": managed_options}}),
                vol.Required("enabled", default=(existing or {}).get("enabled", True)): selector({"boolean": {}}),
            }),
            errors=errors,
        )

    async def async_step_users_sos_test(self, user_input=None):
        # A test incident notifies trusted contacts, so a menu click alone
        # must not start it.
        errors: dict = {}
        if user_input is not None:
            if user_input.get("confirm") is not True:
                errors["confirm"] = "sos_test_confirmation_required"
            else:
                alarm_entity = self.hass.data.get(DOMAIN, {}).get("alarm_entity")
                if not alarm_entity:
                    return self.async_abort(reason="alarm_unavailable")
                await alarm_entity._trigger_sos(
                    "manual_test",
                    {"source": "options_flow", "is_test": True},
                    "standalone_sos",
                    initiated_by="options_flow",
                )
                return self.async_create_entry(title="", data={})
        return self.async_show_form(
            step_id="users_sos_test",
            data_schema=vol.Schema({vol.Required("confirm", default=False): bool}),
            errors=errors,
        )

    async def async_step_users_sos_clear_auth(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")
        errors: dict = {}
        if user_input is not None:
            admin_pin = str(user_input.get("admin_pin", ""))
            admin_user = await _throttled_admin_pin(storage, admin_pin)
            if not admin_user:
                errors["admin_pin"] = "invalid_admin_pin"
            else:
                alarm_entity = self.hass.data.get(DOMAIN, {}).get("alarm_entity")
                if not alarm_entity:
                    return self.async_abort(reason="alarm_unavailable")
                await alarm_entity._clear_sos(cleared_by=admin_user.get("name"))
                return self.async_create_entry(title="", data={})
        return self.async_show_form(
            step_id="users_sos_clear_auth",
            data_schema=vol.Schema({vol.Required("admin_pin"): str}),
            errors=errors,
        )

    async def async_step_users_sos_clear(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")
        if storage.get_sos_config().get("require_admin_to_clear", True):
            return await self.async_step_users_sos_clear_auth()
        alarm_entity = self.hass.data.get(DOMAIN, {}).get("alarm_entity")
        if not alarm_entity:
            return self.async_abort(reason="alarm_unavailable")
        await alarm_entity._clear_sos(cleared_by="options_flow")
        return self.async_create_entry(title="", data={})

    # ─────────────────────────────────────────────
    # 🛡 ALARM MODES — menu
    # ─────────────────────────────────────────────

    async def async_step_alarm_modes(self, user_input=None):
        return self.async_show_menu(
            step_id="alarm_modes",
            menu_options=["mode_home", "mode_away", "mode_night", "mode_vacation", "mode_custom_bypass", "alarm_modes_ui"],
        )

    async def async_step_mode_home(self, user_input=None):
        return await self._mode_config_step("armed_home", "mode_home", user_input)

    async def async_step_mode_away(self, user_input=None):
        return await self._mode_config_step("armed_away", "mode_away", user_input)

    async def async_step_mode_night(self, user_input=None):
        return await self._mode_config_step("armed_night", "mode_night", user_input)

    async def async_step_mode_vacation(self, user_input=None):
        return await self._mode_config_step("armed_vacation", "mode_vacation", user_input)

    async def async_step_mode_custom_bypass(self, user_input=None):
        return await self._mode_config_step("armed_custom_bypass", "mode_custom_bypass", user_input)

    async def _mode_config_step(self, mode_key: str, step_id: str, user_input=None):
        """Shared handler for all five alarm mode configuration steps."""
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        mode_cfg       = storage.data.get("modes", {}).get(mode_key, {})
        all_zones      = storage.data.get("zones", {})
        zones          = _visible_zones(all_zones)
        current_zones = mode_cfg.get("zones", {})
        current_ztd   = mode_cfg.get("zone_trigger_delays", {})
        sensor_options = _known_sensor_options(storage)

        # All zone keys shown in zone UI = named zones + virtual unassigned zone
        all_zone_keys = list(zones.keys()) + [UNASSIGNED_ZONE]

        if user_input is not None:
            # Zone activation: multiselect → dict of {zone_key: bool}
            active_zones = user_input.get("active_zones", [])
            zone_map = {zk: zk in active_zones for zk in all_zone_keys}

            # Zone trigger delays: one field per zone, -1 = use mode default
            new_ztd = {}
            for zk in all_zone_keys:
                raw = user_input.get(f"ztd_{zk}")
                try:
                    val = int(raw) if raw is not None else -1
                except (TypeError, ValueError):
                    val = -1
                if val >= 0:
                    new_ztd[zk] = val

            storage.data["modes"][mode_key].update({
                "enabled":            bool(user_input.get("enabled", False)),
                "label":              str(user_input.get("label", mode_key)).strip() or mode_key,
                "exit_delay":         int(user_input.get("exit_delay", 0)),
                "entry_delay":        int(user_input.get("entry_delay", 0)),
                "trigger_delay":      int(user_input.get("trigger_delay", 300)),
                "watchdog_retrigger": bool(user_input.get("auto_reset_after_timeout", False)),
                "trigger_type":       user_input.get("trigger_type", "instant"),
                "zones":              zone_map,
                "zone_trigger_delays": new_ztd,
                "excluded_sensors":   list(user_input.get("excluded_sensors", [])),
            })
            storage.sync_sos_zone()
            await self._save_config(storage)
            return self.async_create_entry(title="", data={})

        schema_dict = {
            vol.Required("enabled", default=mode_cfg.get("enabled", False)): selector({"boolean": {}}),
            vol.Required("label",   default=mode_cfg.get("label",   mode_key)): str,
            vol.Required("exit_delay",    default=mode_cfg.get("exit_delay",    0)): selector({
                "number": {"min": 0, "max": 600, "mode": "box", "unit_of_measurement": "s"}
            }),
            vol.Required("entry_delay",   default=mode_cfg.get("entry_delay",   0)): selector({
                "number": {"min": 0, "max": 600, "mode": "box", "unit_of_measurement": "s"}
            }),
            vol.Required("trigger_delay", default=mode_cfg.get("trigger_delay", 300)): selector({
                "number": {"min": 10, "max": 3600, "mode": "box", "unit_of_measurement": "s"}
            }),
            vol.Required("trigger_type",  default=mode_cfg.get("trigger_type",  "instant")): selector({
                "select": {"options": _TRIGGER_TYPE_OPTIONS, "translation_key": "trigger_type"}
            }),
            vol.Required("auto_reset_after_timeout", default=mode_cfg.get("watchdog_retrigger", False)): selector({
                "boolean": {}
            }),
        }

        # ── Zone activation multiselect ──────────────────────────────────────
        # Count sensors per zone to show feedback in labels
        assigned_sensors: set[str] = {
            s for zd in all_zones.values() for s in zd.get("sensors", [])
        }
        unassigned_count = sum(1 for opt in sensor_options if opt["value"] not in assigned_sensors)

        zone_options = []
        for zk, zd in zones.items():
            count = len(zd.get("sensors", []))
            suffix = f"{count} sensor{'s' if count != 1 else ''}"
            zone_options.append({"value": zk, "label": f"{zd['name']} ({suffix})"})
        zone_options.append({
            "value": UNASSIGNED_ZONE,
            "label": f"Unassigned ({unassigned_count} sensor{'s' if unassigned_count != 1 else ''})",
        })

        active_default = [zk for zk in all_zone_keys if current_zones.get(zk, True)]
        schema_dict[vol.Required("active_zones", default=active_default)] = selector({
            "select": {"multiple": True, "options": zone_options}
        })

        # ── Per-zone trigger delay overrides ────────────────────────────────
        # -1 means "use mode default"; ≥ 0 is an explicit delay in seconds
        # (0 = instant even for entry-mode zones; > 0 = custom entry countdown)
        for zk in all_zone_keys:
            zone_label = (
                zones[zk]["name"] if zk in zones else "Unassigned"
            )
            ztd_val = current_ztd.get(zk, -1)
            schema_dict[vol.Optional(
                f"ztd_{zk}",
                default=ztd_val,
            )] = selector({
                "number": {"min": -1, "max": 600, "mode": "box", "unit_of_measurement": "s"}
            })

        # ── Excluded sensors multiselect ─────────────────────────────────────
        if sensor_options:
            schema_dict[vol.Optional(
                "excluded_sensors",
                default=mode_cfg.get("excluded_sensors", []),
            )] = selector({"select": {"multiple": True, "options": sensor_options}})

        return self.async_show_form(
            step_id=step_id,
            data_schema=vol.Schema(schema_dict),
        )

    # ─────────────────────────────────────────────
    # 🛡 ALARM MODES — UI settings
    # ─────────────────────────────────────────────

    async def async_step_alarm_modes_ui(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        ui = storage.data.get("ui", {})

        if user_input is not None:
            storage.data.setdefault("ui", {})["hide_disabled_modes"] = bool(
                user_input.get("hide_disabled_modes", True)
            )
            await self._save_config(storage)
            return self.async_create_entry(title="", data={})

        return self.async_show_form(
            step_id="alarm_modes_ui",
            data_schema=vol.Schema({
                vol.Required(
                    "hide_disabled_modes",
                    default=ui.get("hide_disabled_modes", True),
                ): selector({"boolean": {}}),
            }),
        )

    # ─────────────────────────────────────────────
    # 📍 ZONES — menu
    # ─────────────────────────────────────────────

    async def async_step_zones(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        zones = _visible_zones(storage.data.get("zones", {}))
        menu: list[str] = ["zone_add"]
        if zones:
            menu += ["zone_select_edit", "zone_select_delete"]

        return self.async_show_menu(step_id="zones", menu_options=menu)

    # ─────────────────────────────────────────────
    # 📍 ZONES — select zone to edit
    # ─────────────────────────────────────────────

    async def async_step_zone_select_edit(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        zones = _visible_zones(storage.data.get("zones", {}))

        if user_input is not None:
            self._editing_zone_key = user_input["zone_key"]
            return await self.async_step_zone_edit()

        zone_options = [
            {"value": zk, "label": zd.get("name", zk)}
            for zk, zd in zones.items()
        ]

        return self.async_show_form(
            step_id="zone_select_edit",
            data_schema=vol.Schema({
                vol.Required("zone_key"): selector({"select": {"options": zone_options}})
            }),
        )

    # ─────────────────────────────────────────────
    # 📍 ZONES — edit zone name + sensor list
    # ─────────────────────────────────────────────

    async def async_step_zone_edit(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        zone_key  = getattr(self, "_editing_zone_key", None)
        zones     = storage.data.get("zones", {})
        if not zone_key or zone_key not in zones:
            return self.async_abort(reason="zone_not_found")
        if _is_hidden_zone(zone_key, zones.get(zone_key)):
            return self.async_abort(reason="zone_not_found")

        zone_data    = zones[zone_key]

        if user_input is not None:
            new_name    = str(user_input.get("name", "")).strip() or zone_data.get("name", zone_key)
            new_sensors = list(user_input.get("sensors", []))

            # Enforce one sensor → one zone: remove newly assigned sensors from all other zones
            for other_key, other_data in zones.items():
                if other_key != zone_key:
                    other_data["sensors"] = [
                        s for s in other_data.get("sensors", []) if s not in new_sensors
                    ]

            zones[zone_key]["name"]    = new_name
            zones[zone_key]["sensors"] = new_sensors
            storage.sync_sos_zone()
            await self._save_config(storage)
            return self.async_create_entry(title="", data={})

        sensor_options = _known_sensor_options(storage)
        current_sensors = zone_data.get("sensors", [])

        schema_dict: dict = {
            vol.Required("name", default=zone_data.get("name", zone_key)): str,
        }
        if sensor_options:
            schema_dict[vol.Optional("sensors", default=current_sensors)] = selector({
                "select": {"multiple": True, "options": sensor_options}
            })

        return self.async_show_form(
            step_id="zone_edit",
            data_schema=vol.Schema(schema_dict),
            description_placeholders={"zone_name": zone_data.get("name", zone_key)},
        )

    # ─────────────────────────────────────────────
    # 📍 ZONES — add new zone
    # ─────────────────────────────────────────────

    async def async_step_zone_add(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        errors: dict = {}

        if user_input is not None:
            name = str(user_input.get("name", "")).strip()
            if not name:
                errors["name"] = "required"
            else:
                zone_key = f"zone_{uuid4().hex[:8]}"
                storage.data.setdefault("zones", {})[zone_key] = {"name": name, "sensors": []}
                # Register the new zone in all existing mode configs as enabled (True)
                for mode_cfg in storage.data.get("modes", {}).values():
                    mode_cfg.setdefault("zones", {})[zone_key] = True
                storage.sync_sos_zone()
                await self._save_config(storage)

                self._editing_zone_key = zone_key
                return await self.async_step_zone_edit()

        return self.async_show_form(
            step_id="zone_add",
            data_schema=vol.Schema({vol.Required("name"): str}),
            errors=errors,
        )

    # ─────────────────────────────────────────────
    # 📍 ZONES — select zone to delete
    # ─────────────────────────────────────────────

    async def async_step_zone_select_delete(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        zones        = _visible_zones(storage.data.get("zones", {}))
        sensor_labels = {
            opt["value"]: opt["label"]
            for opt in _known_sensor_options(storage, include_sos=True)
        }

        if user_input is not None:
            zone_key = user_input["zone_key"]
            if _is_hidden_zone(zone_key, storage.data.get("zones", {}).get(zone_key)):
                return self.async_abort(reason="zone_not_found")
            # Sensors in this zone become unassigned (active by default) - no data loss
            storage.delete_zone(zone_key)
            storage.sync_sos_zone()
            await self._save_config(storage)
            return self.async_create_entry(title="", data={})

        # Build option labels that include the names of sensors that will become unassigned
        zone_options = []
        for zk, zd in zones.items():
            assigned = zd.get("sensors", [])
            if assigned:
                names = [sensor_labels.get(s) or s for s in assigned]
                suffix = f" - {', '.join(names)} will become unassigned"
            else:
                suffix = ""
            zone_options.append({"value": zk, "label": f"{zd.get('name', zk)}{suffix}"})

        return self.async_show_form(
            step_id="zone_select_delete",
            data_schema=vol.Schema({
                vol.Required("zone_key"): selector({"select": {"options": zone_options}})
            }),
        )

    # ─────────────────────────────────────────────
    # 🔔 NOTIFICATIONS — Step 1: Enable
    # ─────────────────────────────────────────────

    async def async_step_notifications(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        notif = storage.data.setdefault("notifications", {})
        notif.setdefault("enabled", False)

        if user_input is not None:
            notif["enabled"] = bool(user_input.get("enabled", False))
            await async_discover_devices(self.hass, storage)
            await self._save_config(storage, domains={"notifications"})
            return await self.async_step_notifications_devices()

        return self.async_show_form(
            step_id="notifications",
            data_schema=vol.Schema({
                vol.Required("enabled", default=notif.get("enabled", False)): selector({"boolean": {}}),
            }),
        )

    # ─────────────────────────────────────────────
    # 🔔 NOTIFICATIONS — Step 2: Select devices
    # ─────────────────────────────────────────────

    async def async_step_notifications_devices(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        notif   = storage.data.setdefault("notifications", {})
        devices = notif.setdefault("devices", {})

        if user_input is not None:
            selected: list[str] = user_input.get("devices", [])
            for device_id in devices:
                devices[device_id]["enabled"] = device_id in selected

            # Auto-manage "all" group = all enabled devices
            groups = notif.setdefault("groups", {})
            groups["all"] = list(selected)
            groups.setdefault("security_admin", [])
            # Purge deselected devices from security_admin
            groups["security_admin"] = [
                d for d in groups.get("security_admin", []) if d in selected
            ]
            await self._save_config(storage)

            if selected:
                return await self.async_step_notifications_configure_menu()
            return await self.async_step_notifications_groups()

        device_options = [
            {"value": dev_id, "label": dev.get("name", dev_id)}
            for dev_id, dev in devices.items()
        ]
        currently_enabled = [d for d, dev in devices.items() if dev.get("enabled")]

        return self.async_show_form(
            step_id="notifications_devices",
            data_schema=vol.Schema({
                vol.Optional("devices", default=currently_enabled): selector({
                    "select": {
                        "multiple": True,
                        "options": device_options,
                    }
                }),
            }),
        )

    # ─────────────────────────────────────────────
    # 🔔 NOTIFICATIONS — Step 3a: Device picker
    # ─────────────────────────────────────────────

    async def async_step_notifications_configure_menu(self, user_input=None):
        """Let the user pick which device to configure, or proceed to groups."""
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        notif   = storage.data.get("notifications", {})
        devices = notif.get("devices", {})
        enabled_devices = [(d, dev) for d, dev in devices.items() if dev.get("enabled")]

        if user_input is not None:
            selection = user_input.get("device", "__done__")
            if selection == "__done__":
                return await self.async_step_notifications_groups()
            self._current_device_id = selection
            return await self.async_step_notifications_device_settings()

        device_options = [
            {"value": dev_id, "label": f"⚙️  {dev.get('name', dev_id)}"}
            for dev_id, dev in enabled_devices
        ] + [{"value": "__done__", "label": "✅  Done — continue to groups"}]

        return self.async_show_form(
            step_id="notifications_configure_menu",
            data_schema=vol.Schema({
                vol.Required("device", default="__done__"): selector({
                    "select": {"options": device_options}
                }),
            }),
        )

    # ─────────────────────────────────────────────
    # 🔔 NOTIFICATIONS — Step 3b: Per-device settings
    # ─────────────────────────────────────────────

    async def async_step_notifications_device_settings(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        device_id: str | None = getattr(self, "_current_device_id", None)
        if not device_id:
            return await self.async_step_notifications_groups()

        devices  = storage.data["notifications"].get("devices", {})
        dev      = devices.get(device_id, {})
        settings = {**DEFAULT_DEVICE_SETTINGS, **dev.get("settings", {})}
        esc      = {**DEFAULT_ESCALATION_SETTINGS, **dev.get("escalation", {})}

        # Normalise stored "critical" (removed) or any unknown value → "sound"
        current_mode = settings.get("notification_mode", "sound")
        if current_mode not in _VALID_MODES:
            current_mode = "sound"

        # Normalise escalation mode_override
        esc_mode = esc.get("mode_override") or "same"
        if esc_mode not in _VALID_MODES:
            esc_mode = "same"

        if user_input is not None:
            dev.setdefault("settings", {}).update({
                "language":          user_input.get("language",          "en"),
                "notification_mode": user_input.get("notification_mode", "sound"),
            })
            raw_esc_mode = user_input.get("esc_mode_override", "") or None
            dev.setdefault("escalation", {}).update({
                "enabled":          bool(user_input.get("esc_enabled",          False)),
                "interval_seconds": int(user_input.get("esc_interval_seconds",  30)),
                "max_repeats":      int(user_input.get("esc_max_repeats",        0)),
                "mode_override":    raw_esc_mode if raw_esc_mode in _VALID_MODES else None,
            })
            await self._save_config(storage)
            return await self.async_step_notifications_configure_menu()

        return self.async_show_form(
            step_id="notifications_device_settings",
            data_schema=vol.Schema({
                # ── Notification settings ──────────────────────────────
                vol.Required("language", default=settings.get("language", "en")): selector({
                    "select": {"options": _LANGUAGE_OPTIONS}
                }),
                vol.Required("notification_mode", default=current_mode): selector({
                    "select": {"options": _NOTIFICATION_MODE_OPTIONS, "translation_key": "notification_mode"}
                }),
                # ── Escalation settings ───────────────────────────────
                vol.Required("esc_enabled", default=esc.get("enabled", False)): selector({
                    "boolean": {}
                }),
                vol.Required("esc_interval_seconds", default=esc.get("interval_seconds", 30)): selector({
                    "number": {"min": 10, "max": 3600, "mode": "box", "unit_of_measurement": "s"}
                }),
                vol.Required("esc_max_repeats", default=esc.get("max_repeats", 0)): selector({
                    "number": {"min": 0, "max": 100, "mode": "box"}
                }),
                vol.Required("esc_mode_override", default=esc_mode): selector({
                    "select": {"options": _ESCALATION_MODE_OPTIONS, "translation_key": "escalation_mode"}
                }),
            }),
            description_placeholders={"device_name": dev.get("name", device_id)},
        )

    # ─────────────────────────────────────────────
    # 🔔 NOTIFICATIONS — Step 4: Security admin group
    # ─────────────────────────────────────────────

    async def async_step_notifications_groups(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        notif   = storage.data.setdefault("notifications", {})
        groups  = notif.setdefault("groups", {"all": [], "security_admin": []})
        groups.setdefault("all", [])
        groups.setdefault("security_admin", [])
        devices = notif.get("devices", {})
        enabled_devices = [(d, dev) for d, dev in devices.items() if dev.get("enabled")]
        enabled_ids = {d for d, _ in enabled_devices}

        if user_input is not None:
            groups["security_admin"] = user_input.get("security_admin", [])
            await self._save_config(storage)
            return await self.async_step_notifications_rules()

        device_options = [
            {"value": dev_id, "label": dev.get("name", dev_id)}
            for dev_id, dev in enabled_devices
        ]
        current_sec_admin = [d for d in groups.get("security_admin", []) if d in enabled_ids]

        return self.async_show_form(
            step_id="notifications_groups",
            data_schema=vol.Schema({
                vol.Optional("security_admin", default=current_sec_admin): selector({
                    "select": {
                        "multiple": True,
                        "options": device_options,
                    }
                }),
            }),
        )

    # ─────────────────────────────────────────────
    # 🔔 NOTIFICATIONS — Step 5: Rules
    # ─────────────────────────────────────────────

    async def async_step_notifications_rules(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        notif = storage.data.setdefault("notifications", {})
        rules = notif.setdefault("rules", {})
        for k, v in _DEFAULT_RULES.items():
            rules.setdefault(k, copy.deepcopy(v))
        group_options = _notification_group_options(storage)

        def _rule_groups(event_type):
            r = rules.get(event_type, _DEFAULT_RULES[event_type])
            if isinstance(r, dict):
                return r.get("target", {}).get("groups", [])
            if isinstance(r, list):
                return r
            return []

        if user_input is not None:
            for event_type in _DEFAULT_RULES:
                groups = user_input.get(event_type, [])
                existing_devices = rules.get(event_type, {})
                if isinstance(existing_devices, dict):
                    existing_devices = existing_devices.get("target", {}).get("devices", [])
                else:
                    existing_devices = []
                rules[event_type] = {
                    "enabled": bool(groups),
                    "target": {"groups": groups, "devices": existing_devices},
                }
            await self._save_config(storage)
            return await self.async_step_notifications_reminder()

        return self.async_show_form(
            step_id="notifications_rules",
            description_placeholders={
                "targeting_note": (
                    "Rules target notification groups. To target one device, "
                    "create a custom group with only that device in the Groups submenu."
                ),
            },
            data_schema=vol.Schema({
                vol.Optional(event_type, default=_rule_groups(event_type)): selector({
                    "select": {
                        "multiple": True,
                        "options": group_options,
                    }
                })
                for event_type in _DEFAULT_RULES
            }),
        )

    # ─────────────────────────────────────────────
    # 🔔 NOTIFICATIONS — Step 6: Reminder (event-based escalation)
    # ─────────────────────────────────────────────

    async def async_step_notifications_reminder(self, user_input=None):
        """Configure the event-based notification reminder.

        A reminder sends a follow-up 'alarm still active' notification when
        the alarm is triggered AND a new sensor event occurs AND enough time
        has passed since the last notification.  It does NOT change alarm
        state or create new trigger sessions.
        """
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        notif    = storage.data.setdefault("notifications", {})
        reminder = notif.setdefault("reminder", {})
        reminder.setdefault("enabled",            False)
        reminder.setdefault("delay_seconds",      300)
        reminder.setdefault("require_new_event",  True)
        reminder.setdefault("use_watchdog_delay", True)

        if user_input is not None:
            reminder["enabled"]           = bool(user_input.get("reminder_enabled", False))
            reminder["require_new_event"] = bool(user_input.get("require_new_event", True))
            # Form field "use_auto_reset_delay" maps to storage key "use_watchdog_delay"
            reminder["use_watchdog_delay"] = bool(user_input.get("use_auto_reset_delay", True))
            # Form field "custom_delay_seconds" maps to storage key "delay_seconds"
            reminder["delay_seconds"] = max(1, int(user_input.get("custom_delay_seconds", 300)))

            await self._save_config(storage)
            return self.async_create_entry(title="", data={})

        return self.async_show_form(
            step_id="notifications_reminder",
            data_schema=vol.Schema({
                vol.Required(
                    "reminder_enabled",
                    default=reminder.get("enabled", False),
                ): selector({"boolean": {}}),
                vol.Required(
                    "require_new_event",
                    default=reminder.get("require_new_event", True),
                ): selector({"boolean": {}}),
                # "use_auto_reset_delay" = UI label; maps to storage key "use_watchdog_delay"
                vol.Required(
                    "use_auto_reset_delay",
                    default=reminder.get("use_watchdog_delay", True),
                ): selector({"boolean": {}}),
                # "custom_delay_seconds" = UI label; maps to storage key "delay_seconds"
                vol.Required(
                    "custom_delay_seconds",
                    default=reminder.get("delay_seconds", 300),
                ): selector({
                    "number": {
                        "min": 10,
                        "max": 3600,
                        "mode": "box",
                        "unit_of_measurement": "s",
                    }
                }),
            }),
        )

    # ─────────────────────────────────────────────
    # ⚙️ SYSTEM SETTINGS
    # ─────────────────────────────────────────────

    async def async_step_system_recovery(self, user_input=None):
        """Config Lock recovery from the locked menu: the System settings form."""
        return await self.async_step_system(user_input)

    async def async_step_system(self, user_input=None):
        """Toggle visibility of the RUBISE Home Alarm config panel in the HA sidebar."""
        errors: dict[str, str] = {}
        if user_input is not None:
            new_options = dict(self.config_entry.options)
            new_options["show_config_panel"] = bool(user_input.get("show_config_panel", True))
            if bool(user_input.get("reset_config_lock", False)):
                storage = self._get_storage()
                confirmation = str(
                    user_input.get("reset_config_lock_confirmation", "")
                ).strip()
                if confirmation != "RESET CONFIG LOCK":
                    errors["reset_config_lock_confirmation"] = "confirmation_required"
                elif storage:
                    cfg = storage.get_config_lock()
                    cfg["enabled"] = False
                    cfg["password_hash"] = None
                    cfg["failed_attempts"] = 0
                    cfg["lockout_until"] = None
                    cfg["last_disabled_at"] = utcnow().isoformat(timespec="seconds")
                    await storage.log_user_activity(
                        None,
                        "config_lock_reset_from_options_flow",
                        "success",
                        details="options_flow",
                    )
                    await self._save_config(storage, domains={"system"})
                else:
                    errors["base"] = "storage_unavailable"
            if not errors:
                return self.async_create_entry(title="", data=new_options)

        return self.async_show_form(
            step_id="system",
            data_schema=vol.Schema({
                vol.Required(
                    "show_config_panel",
                    default=self.config_entry.options.get("show_config_panel", True),
                ): selector({"boolean": {}}),
                vol.Optional("reset_config_lock", default=False): selector({"boolean": {}}),
                vol.Optional(
                    "reset_config_lock_confirmation",
                    default="",
                ): str,
            }),
            errors=errors,
            description_placeholders={
                "note": "Changes take effect after reloading the integration. To reset Config Lock, enable the reset toggle and type RESET CONFIG LOCK exactly.",
            },
        )

    # ─────────────────────────────────────────────
    # 📡 SENSOR MANAGER
    # ─────────────────────────────────────────────

    async def async_step_sensors(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        sensors = storage.data.get("sensor_manager", {}).get("sensors", {})
        menu: list[str] = ["sensors_add"]
        if sensors:
            menu.append("sensors_select")
        return self.async_show_menu(step_id="sensors", menu_options=menu)

    async def async_step_sensors_add(self, user_input=None):
        import re
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        errors: dict = {}

        if user_input is not None:
            sensor_id   = str(user_input.get("sensor_id", "")).strip()
            sensor_name = str(user_input.get("sensor_name", "")).strip()
            sensor_type = user_input.get("sensor_type", "unknown")
            enabled     = bool(user_input.get("enabled", True))

            if not sensor_id:
                errors["sensor_id"] = "required"
            elif not re.fullmatch(r"[a-z0-9_]+", sensor_id):
                errors["sensor_id"] = "invalid_sensor_id"
            elif sensor_id in storage.data.get("sensor_manager", {}).get("sensors", {}):
                errors["sensor_id"] = "sensor_id_exists"
            if not sensor_name:
                errors["sensor_name"] = "required"

            if not errors:
                storage.add_managed_sensor(sensor_id, sensor_name, sensor_type, enabled=enabled)
                storage.sync_sos_zone()
                await self._save_config(storage)
                adapter_mgr = self.hass.data.get(DOMAIN, {}).get("event_adapters")
                if adapter_mgr:
                    await self._reload_runtime_best_effort(adapter_mgr, name="event_adapters")
                return self.async_create_entry(title="", data={})

        _SENSOR_TYPE_OPTIONS = [
            {"value": v, "label": l} for v, l in [
                ("pir", "Motion (PIR)"), ("door", "Door"), ("contact", "Contact"),
                ("window", "Window"), ("rf", "RF Signal"), ("vibration", "Vibration"),
                ("smoke", "Smoke"), ("co", "CO"), ("water", "Water"), ("unknown", "Unknown"),
            ]
        ]
        return self.async_show_form(
            step_id="sensors_add",
            data_schema=vol.Schema({
                vol.Required("sensor_id"):   str,
                vol.Required("sensor_name"): str,
                vol.Required("sensor_type", default="pir"): selector({"select": {"options": _SENSOR_TYPE_OPTIONS, "translation_key": "sensor_type"}}),
                vol.Required("enabled", default=True): selector({"boolean": {}}),
            }),
            errors=errors,
        )

    async def async_step_sensors_select(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        sensors = storage.data.get("sensor_manager", {}).get("sensors", {})
        if not sensors:
            return self.async_abort(reason="no_sensors")

        if user_input is not None:
            self._editing_sensor_id = user_input["sensor_id"]
            return await self.async_step_sensors_manage()

        options = [
            {"value": sid, "label": f"{s.get('sensor_name', sid)} ({sid})"}
            for sid, s in sensors.items()
        ]
        return self.async_show_form(
            step_id="sensors_select",
            data_schema=vol.Schema({
                vol.Required("sensor_id"): selector({"select": {"options": options}}),
            }),
        )

    async def async_step_sensors_manage(self, user_input=None):
        return self.async_show_menu(
            step_id="sensors_manage",
            menu_options=["sensors_edit", "sensors_remove"],
        )

    async def async_step_sensors_edit(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        sid = getattr(self, "_editing_sensor_id", None)
        sensor = storage.data.get("sensor_manager", {}).get("sensors", {}).get(sid)
        if not sensor:
            return self.async_abort(reason="sensor_not_found")

        errors: dict = {}

        if user_input is not None:
            sensor_name = str(user_input.get("sensor_name", "")).strip()
            if not sensor_name:
                errors["sensor_name"] = "required"
            else:
                storage.update_managed_sensor(sid, {
                    "sensor_name": sensor_name,
                    "sensor_type": user_input.get("sensor_type", sensor["sensor_type"]),
                    "enabled":     bool(user_input.get("enabled", True)),
                })
                storage.sync_sos_zone()
                await self._save_config(storage)
                adapter_mgr = self.hass.data.get(DOMAIN, {}).get("event_adapters")
                if adapter_mgr:
                    await self._reload_runtime_best_effort(adapter_mgr, name="event_adapters")
                return self.async_create_entry(title="", data={})

        _SENSOR_TYPE_OPTIONS = [
            {"value": v, "label": l} for v, l in [
                ("pir", "Motion (PIR)"), ("door", "Door"), ("contact", "Contact"),
                ("window", "Window"), ("rf", "RF Signal"), ("vibration", "Vibration"),
                ("smoke", "Smoke"), ("co", "CO"), ("water", "Water"), ("unknown", "Unknown"),
            ]
        ]
        return self.async_show_form(
            step_id="sensors_edit",
            data_schema=vol.Schema({
                vol.Required("sensor_name", default=sensor.get("sensor_name", "")): str,
                vol.Required("sensor_type", default=sensor.get("sensor_type", "pir")): selector({"select": {"options": _SENSOR_TYPE_OPTIONS, "translation_key": "sensor_type"}}),
                vol.Required("enabled",     default=sensor.get("enabled", True)):     selector({"boolean": {}}),
            }),
            errors=errors,
            description_placeholders={"sensor_id": sid},
        )

    async def async_step_sensors_remove(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        sid = getattr(self, "_editing_sensor_id", None)
        sensor = storage.data.get("sensor_manager", {}).get("sensors", {}).get(sid)
        if not sensor:
            return self.async_abort(reason="sensor_not_found")

        if user_input is not None:
            storage.delete_managed_sensor(
                sid,
                remove_from_zones=True,
                clear_stats=bool(user_input.get("clear_stats", False)),
            )
            storage.sync_sos_zone()
            await self._save_config(storage)
            adapter_mgr = self.hass.data.get(DOMAIN, {}).get("event_adapters")
            if adapter_mgr:
                await self._reload_runtime_best_effort(adapter_mgr, name="event_adapters")
            return self.async_create_entry(title="", data={})

        return self.async_show_form(
            step_id="sensors_remove",
            data_schema=vol.Schema({
                vol.Required("clear_stats",        default=False): selector({"boolean": {}}),
            }),
            description_placeholders={"sensor_name": sensor.get("sensor_name", sid)},
        )

    # ─────────────────────────────────────────────
    # ⚡ AUTOMATION RECIPES
    # ─────────────────────────────────────────────

    async def async_step_recipes(self, user_input=None):
        return self.async_show_menu(
            step_id="recipes",
            menu_options=["recipes_reaction_add", "recipes_adapter_add", "recipes_schedule_add"],
        )

    async def async_step_recipes_reaction_add(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        errors: dict = {}

        _ALARM_STATE_OPTIONS = [
            {"value": v, "label": l} for v, l in [
                ("triggered", "Alarm Triggered"), ("armed_home", "Armed: Home"),
                ("armed_away", "Armed: Away"), ("armed_night", "Armed: Night"),
                ("armed_vacation", "Armed: Vacation"), ("armed_custom_bypass", "Armed: Custom Bypass"),
                ("disarmed", "Disarmed"), ("pending", "Entry delay"),
                ("sos_triggered", "SOS / Duress Triggered"), ("sos_cleared", "SOS / Duress Cleared"),
            ]
        ]

        if user_input is not None:
            label         = str(user_input.get("label", "")).strip()
            trigger_states = list(user_input.get("trigger_states", []))
            domain        = str(user_input.get("domain", "switch")).strip()
            service       = str(user_input.get("service", "turn_on")).strip()
            entity_id     = str(user_input.get("entity_id", "")).strip()

            if not label:         errors["label"]         = "required"
            if not trigger_states: errors["trigger_states"] = "required"
            if not entity_id:     errors["entity_id"]     = "required"

            if not errors:
                reactions = storage.data.setdefault("sensor_manager", {}).setdefault("recipes", {}).setdefault("alarm_reactions", [])
                reactions.append({
                    "id":             f"rxn_{uuid4().hex[:8]}",
                    "label":          label,
                    "enabled":        True,
                    "trigger_states": trigger_states,
                    "action": {"domain": domain, "service": service, "entity_id": entity_id, "service_data": {}},
                })
                await self._save_config(storage)
                recipe_eng = self.hass.data.get(DOMAIN, {}).get("recipe_engine")
                if recipe_eng:
                    await self._reload_runtime_best_effort(recipe_eng, name="recipe_engine")
                return self.async_create_entry(title="", data={})

        return self.async_show_form(
            step_id="recipes_reaction_add",
            data_schema=vol.Schema({
                vol.Required("label"):  str,
                vol.Required("trigger_states"): selector({"select": {"multiple": True, "options": _ALARM_STATE_OPTIONS, "translation_key": "alarm_state"}}),
                vol.Required("domain",  default="switch"): str,
                vol.Required("service", default="turn_on"): str,
                vol.Required("entity_id"): str,
            }),
            errors=errors,
        )

    async def async_step_recipes_adapter_add(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        errors: dict = {}
        sensors = storage.data.get("sensor_manager", {}).get("sensors", {})
        sensor_options = [
            {"value": sid, "label": s.get("sensor_name", sid)}
            for sid, s in sensors.items()
        ]

        if user_input is not None:
            label            = str(user_input.get("label", "")).strip()
            entity_id        = str(user_input.get("entity_id", "")).strip()
            target_sensor_id = str(user_input.get("target_sensor_id", "")).strip()
            active_states    = str(user_input.get("active_states", "on")).strip()

            if not label:            errors["label"]            = "required"
            if not entity_id:        errors["entity_id"]        = "required"
            if not target_sensor_id: errors["target_sensor_id"] = "required"

            if not errors:
                adapters = storage.data.setdefault("sensor_manager", {}).setdefault("recipes", {}).setdefault("input_adapters", [])
                adapters.append({
                    "id":               f"adp_{uuid4().hex[:8]}",
                    "label":            label,
                    "enabled":          True,
                    "entity_id":        entity_id,
                    "active_states":    [s.strip() for s in active_states.split(",") if s.strip()],
                    "target_sensor_id": target_sensor_id,
                    "event_override":   None,
                })
                await self._save_config(storage)
                adapter_mgr = self.hass.data.get(DOMAIN, {}).get("event_adapters")
                if adapter_mgr:
                    await self._reload_runtime_best_effort(adapter_mgr, name="event_adapters")
                return self.async_create_entry(title="", data={})

        schema: dict = {
            vol.Required("label"):     str,
            vol.Required("entity_id"): str,
            vol.Required("active_states", default="on"): str,
        }
        if sensor_options:
            schema[vol.Required("target_sensor_id")] = selector({"select": {"options": sensor_options}})
        else:
            schema[vol.Required("target_sensor_id")] = str

        return self.async_show_form(
            step_id="recipes_adapter_add",
            data_schema=vol.Schema(schema),
            errors=errors,
        )

    async def async_step_recipes_schedule_add(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        errors: dict = {}

        if user_input is not None:
            label    = str(user_input.get("label", "")).strip()
            on_time  = str(user_input.get("on_time",  "")).strip()
            off_time = str(user_input.get("off_time", "")).strip()
            entity_id = str(user_input.get("entity_id", "")).strip()
            domain   = str(user_input.get("domain", "light")).strip()
            only_vacation = bool(user_input.get("only_when_armed_vacation", True))

            if not label:     errors["label"]     = "required"
            if not on_time:   errors["on_time"]   = "required"
            if not off_time:  errors["off_time"]  = "required"
            if not entity_id: errors["entity_id"] = "required"

            if not errors:
                schedules = storage.data.setdefault("sensor_manager", {}).setdefault("recipes", {}).setdefault("vacation_schedules", [])
                schedules.append({
                    "id":                       f"vac_{uuid4().hex[:8]}",
                    "label":                    label,
                    "enabled":                  True,
                    "on_time":                  on_time if ":" in on_time and len(on_time) >= 5 else on_time + ":00",
                    "off_time":                 off_time if ":" in off_time and len(off_time) >= 5 else off_time + ":00",
                    "days_of_week":             [0,1,2,3,4,5,6],
                    "only_when_armed_vacation": only_vacation,
                    "actions": [{"domain": domain, "service": "turn_on", "entity_id": entity_id, "service_data": {}}],
                })
                await self._save_config(storage)
                recipe_eng = self.hass.data.get(DOMAIN, {}).get("recipe_engine")
                if recipe_eng:
                    await self._reload_runtime_best_effort(recipe_eng, name="recipe_engine")
                return self.async_create_entry(title="", data={})

        return self.async_show_form(
            step_id="recipes_schedule_add",
            data_schema=vol.Schema({
                vol.Required("label"):    str,
                vol.Required("on_time"):  str,
                vol.Required("off_time"): str,
                vol.Required("entity_id"): str,
                vol.Required("domain", default="light"): str,
                vol.Required("only_when_armed_vacation", default=True): selector({"boolean": {}}),
            }),
            errors=errors,
        )

    # ─────────────────────────────────────────────
    # HELPERS
    # ─────────────────────────────────────────────

    def _get_storage(self):
        return self.hass.data.get(DOMAIN, {}).get("storage")

    async def _save_config(self, storage, *, domains=None):
        """Persist an options-flow mutation through the canonical revision stream."""
        save_kwargs = {
            "emit_config_changed": True,
            "changed_domains": set(domains or {"system"}),
            "change_source": "options_flow",
        }
        if _OPTIONS_TRANSACTION_STORAGE.get() is storage:
            return await storage.save(**save_kwargs)
        async with storage_config_transaction(storage):
            return await storage.save(**save_kwargs)

    # ─────────────────────────────────────────────
    # 🚨 SENSOR ALERTS — enable toggle
    # ─────────────────────────────────────────────

    async def async_step_sensor_alerts(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        notif = storage.data.setdefault("notifications", {})
        sa    = notif.setdefault("sensor_alerts", {"enabled": False, "rules": []})
        sa.setdefault("enabled", False)
        sa.setdefault("rules",   [])

        if user_input is not None:
            sa["enabled"] = bool(user_input.get("enabled", False))
            await self._save_config(storage)
            return await self.async_step_sensor_alerts_menu()

        return self.async_show_form(
            step_id="sensor_alerts",
            data_schema=vol.Schema({
                vol.Required("enabled", default=sa.get("enabled", False)): selector({"boolean": {}}),
            }),
        )

    async def async_step_sensor_alerts_menu(self, user_input=None):
        return self.async_show_menu(
            step_id="sensor_alerts_menu",
            menu_options=["sensor_alerts_add", "sensor_alerts_select"],
        )

    # ─────────────────────────────────────────────
    # 🚨 SENSOR ALERTS — add rule
    # ─────────────────────────────────────────────

    async def async_step_sensor_alerts_add(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        return await self._sensor_alert_rule_form(
            storage, step_id="sensor_alerts_add", existing_rule=None, user_input=user_input
        )

    # ─────────────────────────────────────────────
    # 🚨 SENSOR ALERTS — select rule to edit/delete
    # ─────────────────────────────────────────────

    async def async_step_sensor_alerts_select(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        sa    = storage.data.get("notifications", {}).get("sensor_alerts", {})
        rules = sa.get("rules", [])

        if not rules:
            return self.async_create_entry(title="", data={})

        if user_input is not None:
            self._sa_rule_id = user_input.get("rule_id")
            return await self.async_step_sensor_alerts_edit()

        options = [{"value": r["id"], "label": r.get("name", r["id"])} for r in rules]
        return self.async_show_form(
            step_id="sensor_alerts_select",
            data_schema=vol.Schema({
                vol.Required("rule_id"): selector({"select": {"options": options}}),
            }),
        )

    # ─────────────────────────────────────────────
    # 🚨 SENSOR ALERTS — edit / delete selected rule
    # ─────────────────────────────────────────────

    async def async_step_sensor_alerts_edit(self, user_input=None):
        storage = self._get_storage()
        if not storage:
            return self.async_abort(reason="storage_unavailable")

        rule_id = getattr(self, "_sa_rule_id", None)
        sa      = storage.data.get("notifications", {}).get("sensor_alerts", {})
        rules   = sa.get("rules", [])
        rule    = next((r for r in rules if r.get("id") == rule_id), None)

        if rule is None:
            return self.async_create_entry(title="", data={})

        if user_input is not None and user_input.get("delete"):
            sa["rules"] = [r for r in rules if r.get("id") != rule_id]
            await self._save_config(storage)
            return self.async_create_entry(title="", data={})

        return await self._sensor_alert_rule_form(
            storage, step_id="sensor_alerts_edit", existing_rule=rule, user_input=user_input
        )

    # ─────────────────────────────────────────────
    # 🚨 SENSOR ALERTS — shared rule form
    # ─────────────────────────────────────────────

    async def _sensor_alert_rule_form(self, storage, step_id: str, existing_rule: dict | None, user_input):
        """Build and process the add/edit form for a sensor alert rule."""
        notif    = storage.data.get("notifications", {})
        sa       = notif.get("sensor_alerts", {})
        rules    = sa.get("rules", [])
        devices  = notif.get("devices", {})
        zones        = _visible_zones(storage.data.get("zones", {}))

        r = existing_rule or {}

        if user_input is not None:
            # Edit path: if delete checked, handled upstream — here we only save
            rule_type = user_input.get("type", "sensor")
            new_rule = {
                "id":   r.get("id") or f"sa_{uuid4().hex[:8]}",
                "name": str(user_input.get("name", "Rule")).strip() or "Rule",
                "type": rule_type,
                "sensors": list(user_input.get("sensors", [])) if rule_type == "sensor" else [],
                "zones":   list(user_input.get("zones",   [])) if rule_type == "zone"   else [],
                "event_types": list(user_input.get("event_types", ["any"])),
                "target": {
                    "groups":  list(user_input.get("target_groups",  [])),
                    "devices": list(user_input.get("target_devices", [])),
                },
                "mode_filter": {
                    "enabled": bool(user_input.get("mode_filter_enabled", False)),
                    "modes":   list(user_input.get("mode_filter_modes", [])),
                },
                "cooldown_seconds": max(0, int(user_input.get("cooldown_seconds", 0))),
                "enabled":          bool(user_input.get("enabled", True)),
                "last_triggered":   r.get("last_triggered"),
            }
            if existing_rule:
                # Replace in-place
                idx = next((i for i, x in enumerate(rules) if x.get("id") == r["id"]), None)
                if idx is not None:
                    rules[idx] = new_rule
            else:
                rules.append(new_rule)
            await self._save_config(storage)
            return self.async_create_entry(title="", data={})

        # ── Build schema ──────────────────────────────────────────────────
        sensor_options = _known_sensor_options(storage)
        zone_options = [
            {"value": zk, "label": zd.get("name", zk)}
            for zk, zd in zones.items()
        ] + [{"value": "_unassigned", "label": "Unassigned sensors"}]

        enabled_device_options = [
            {"value": did, "label": dev.get("name", did)}
            for did, dev in devices.items()
            if dev.get("enabled")
        ]

        schema_dict = {
            vol.Required("name", default=r.get("name", "")): str,
            vol.Required("type", default=r.get("type", "sensor")): selector({
                "select": {"options": _SA_TYPE_OPTIONS, "translation_key": "sensor_alert_type"}
            }),
            vol.Optional("sensors", default=r.get("sensors", [])): selector({
                "select": {"multiple": True, "options": sensor_options}
            }),
            vol.Optional("zones", default=r.get("zones", [])): selector({
                "select": {"multiple": True, "options": zone_options}
            }),
            vol.Required("event_types", default=r.get("event_types", ["any"])): selector({
                "select": {"multiple": True, "options": _SENSOR_EVENT_TYPE_OPTIONS, "translation_key": "sensor_event_type"}
            }),
            vol.Required("mode_filter_enabled", default=r.get("mode_filter", {}).get("enabled", False)): selector({
                "boolean": {}
            }),
            vol.Optional("mode_filter_modes", default=r.get("mode_filter", {}).get("modes", [])): selector({
                "select": {"multiple": True, "options": _ALARM_MODE_OPTIONS, "translation_key": "alarm_mode"}
            }),
            vol.Optional("target_groups", default=r.get("target", {}).get("groups", [])): selector({
                "select": {"multiple": True, "options": _GROUP_OPTIONS, "translation_key": "notification_group"}
            }),
        }
        if enabled_device_options:
            schema_dict[vol.Optional("target_devices", default=r.get("target", {}).get("devices", []))] = selector({
                "select": {"multiple": True, "options": enabled_device_options}
            })
        schema_dict[vol.Required("cooldown_seconds", default=r.get("cooldown_seconds", 0))] = selector({
            "number": {"min": 0, "max": 86400, "mode": "box", "unit_of_measurement": "s"}
        })
        schema_dict[vol.Required("enabled", default=r.get("enabled", True))] = selector({"boolean": {}})
        if existing_rule:
            schema_dict[vol.Required("delete", default=False)] = selector({"boolean": {}})

        return self.async_show_form(
            step_id=step_id,
            data_schema=vol.Schema(schema_dict),
        )

_OPTIONS_TRANSACTION_STORAGE = contextvars.ContextVar(
    "home_alarm_options_transaction_storage",
    default=None,
)


def _serialize_options_step(method):
    """Hold the shared config transaction and roll back failed mutations."""
    @functools.wraps(method)
    async def wrapped(self, *args, **kwargs):
        user_input = args[0] if args else kwargs.get("user_input")
        storage = self._get_storage()
        if storage is None or user_input is None:
            return await method(self, *args, **kwargs)

        lock_enabled = bool(storage.get_config_lock().get("enabled"))
        is_recovery = method.__name__ == "async_step_system" and bool(
            isinstance(user_input, dict) and user_input.get("reset_config_lock")
        )
        if lock_enabled and not is_recovery:
            return self.async_abort(reason="config_locked")

        if _OPTIONS_TRANSACTION_STORAGE.get() is storage:
            return await method(self, *args, **kwargs)

        async def run_step():
            async with storage_config_transaction(storage):
                original = copy.deepcopy(storage.data)
                token = _OPTIONS_TRANSACTION_STORAGE.set(storage)
                try:
                    return await method(self, *args, **kwargs)
                except BaseException:
                    # Options steps historically mutate the canonical mapping before
                    # calling save().  A failed validation/persistence operation must
                    # not leave those uncommitted values live for the rest of HA's
                    # process lifetime.  Preserve mapping identity and concurrent
                    # history / runtime evidence the same way Config Lock rollbacks do.
                    restore_configuration_snapshot(storage.data, original)
                    raise
                finally:
                    _OPTIONS_TRANSACTION_STORAGE.reset(token)

        # Closing the browser must not undo in memory what is already on disk.
        return await finish_once_started(run_step)

    return wrapped


for _step_name, _step_method in list(vars(HomeAlarmOptionsFlow).items()):
    if _step_name.startswith("async_step_") and callable(_step_method):
        setattr(HomeAlarmOptionsFlow, _step_name, _serialize_options_step(_step_method))
