"""Revisioned RUBISE mobile protocol backed by canonical alarm authorities."""

from __future__ import annotations

import asyncio
import base64
import binascii
import copy
import hashlib
import logging
import json
import re
import secrets
import unicodedata
from collections import OrderedDict
from collections.abc import Mapping
from datetime import datetime, timedelta, timezone
from importlib import import_module
from typing import Any

from homeassistant.core import callback
from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec

from .const import CREDENTIAL_ACTIONS, DOMAIN, STATE_DISARMED, user_can
from .pin_checks import async_prime_pin
from .mobile_device_manager import MobileDeviceError, MobileDeviceManager, role_controls_paused
from .storage_transaction import storage_config_transaction
from .mobile_secure_actions import (
    authority_for,
    registration_recovery_authority_for,
    rotation_authority_for,
    widget_action_authority_for,
    widget_registration_authority_for,
)


_LOGGER = logging.getLogger(__name__)


PROTOCOL_VERSION = 1
WIDGET_PROJECTION_DELIVERY_TIMEOUT_SECONDS = 10.0
NOTIFICATION_HISTORY_INVALIDATED_EVENT = (
    "home_alarm_notification_history_invalidated"
)
MAX_IDEMPOTENCY_RECORDS = 512
RUBISE_NATIVE_APP_ID = "eu.rubise.homealarm"
# Includes the ID before the store release and the SPIKE Home Alarm app IDs
# from before the RUBISE rebrand.
RUBISE_NATIVE_APP_IDS = frozenset({
    RUBISE_NATIVE_APP_ID,
    "com.rubisehomealarm.mobile",
    "io.rubisehomealarm.app",
    "com.spikehomealarm.mobile",
    "io.spikehomealarm.app",
})
INCIDENT_ACTIONS = ("sos_acknowledge", "sos_clear")
MOBILE_ACTIONS = CREDENTIAL_ACTIONS + INCIDENT_ACTIONS
WIDGET_ARM_ACTIONS = (
    "arm_home",
    "arm_away",
    "arm_night",
    "arm_vacation",
    "arm_custom_bypass",
)
WIDGET_ACTIONS = WIDGET_ARM_ACTIONS + ("disarm",)
PERSONAL_SESSION_ACTIONS = frozenset(WIDGET_ARM_ACTIONS)


def _consume_late_mobile_delivery_result(task: asyncio.Task) -> None:
    """Consume a delivery result that completed after its caller's deadline."""
    if task.cancelled():
        return
    try:
        task.exception()
    except Exception:
        return


class MobileProtocolError(ValueError):
    """Error with a stable, non-sensitive wire code."""

    def __init__(self, code: str) -> None:
        super().__init__(code)
        self.code = code


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="milliseconds")


def _required_text(message: dict, key: str, limit: int = 160) -> str:
    value = message.get(key)
    if not isinstance(value, str) or not value.strip() or len(value) > limit:
        raise MobileProtocolError(f"invalid_{key}")
    return value.strip()


def _parse_location_timestamp(message: dict, key: str, *, required: bool = True) -> datetime | None:
    value = message.get(key)
    if value is None and not required:
        return None
    if not isinstance(value, str) or not value:
        raise MobileProtocolError(f"invalid_{key}")
    try:
        parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
        if parsed.tzinfo is None:
            raise ValueError
        return parsed.astimezone(timezone.utc)
    except ValueError as exc:
        raise MobileProtocolError(f"invalid_{key}") from exc


def _required_int(message: dict, key: str) -> int:
    value = message.get(key)
    if isinstance(value, bool) or not isinstance(value, int) or value < 0:
        raise MobileProtocolError(f"invalid_{key}")
    return value


def _exact_mobile_tracker(
    installation_id: str,
    webhook_id: str,
    config_entries: list,
    entity_entries: list,
) -> str | None:
    """Resolve one enabled tracker through exact registration identifiers."""
    matching_configs = [
        entry
        for entry in config_entries
        if getattr(entry, "data", {}).get("device_id") == installation_id
        and getattr(entry, "data", {}).get("webhook_id") == webhook_id
    ]
    if len(matching_configs) != 1:
        return None
    config_entry_id = matching_configs[0].entry_id
    matches = [
        entry.entity_id
        for entry in entity_entries
        if entry.config_entry_id == config_entry_id
        and entry.platform == "mobile_app"
        and entry.entity_id.startswith("device_tracker.")
        and entry.unique_id == installation_id
        and entry.disabled_by is None
    ]
    return matches[0] if len(matches) == 1 else None


class MobileProtocolManager:
    """Build snapshots and serialize every mobile alarm command."""

    def __init__(self, hass, storage, devices: MobileDeviceManager) -> None:
        self.hass = hass
        self.storage = storage
        self.devices = devices
        self._revision = int(devices.data.get("alarm_revision", 0))
        self._incident_revision = int(devices.data.get("incident_revision", 0))
        self._sensor_policy_revision = int(
            devices.data.get("sensor_policy_revision", 0)
        )
        self._incident_identity = self._current_incident_identity()
        self._subscriptions: dict[object, dict[int, dict]] = {}
        self._unsubscribe_alarm = None
        self._unsubscribe_config = None
        self._unsubscribe_feed = None
        self._unsubscribe_heartbeat = None
        self._unsubscribe_sos: list = []
        self._pending_feed_invalidations: set[str] = set()
        self._feed_invalidation_task: asyncio.Task | None = None
        self._widget_projection_task: asyncio.Task | None = None
        self._widget_projection_dirty = False
        # Heartbeat is the neutral/default source. A real state change may
        # upgrade a pending batch and must win coalescing, but an initial
        # heartbeat must never be mislabeled as a transition.
        self._widget_projection_source = "heartbeat"
        self._widget_projection_sequence = int(
            datetime.now(timezone.utc).timestamp() * 1000
        )
        self._event_loop: asyncio.AbstractEventLoop | None = None
        self._tearing_down = False
        self._command_lock = asyncio.Lock()
        self._notification_test_lock = asyncio.Lock()
        self._notification_test_last_at: dict[str, datetime] = {}
        self._widget_request_times: OrderedDict[str, list[datetime]] = OrderedDict()
        raw_location_requests = devices.data.get("location_requests")
        self._location_requests: OrderedDict[str, dict] = OrderedDict(
            (str(key), copy.deepcopy(value))
            for key, value in (raw_location_requests.items() if isinstance(raw_location_requests, dict) else ())
            if isinstance(value, dict)
        )
        raw_ledger = devices.data.get("idempotency")
        self._ledger: OrderedDict[str, dict] = OrderedDict(
            (str(key), copy.deepcopy(value))
            for key, value in (raw_ledger.items() if isinstance(raw_ledger, dict) else ())
            if isinstance(value, dict)
        )

    async def async_setup(self) -> None:
        self._event_loop = asyncio.get_running_loop()
        self._tearing_down = False
        if self.devices.data.get("readiness_checks"):
            from .mobile_readiness import service_for as readiness_for
            await readiness_for(self).initialize()
        from .mobile_reliable_commands import service_for as reliable_service_for
        await reliable_service_for(self).async_initialize()
        from .mobile_credential_readers import service_for as credential_readers_for
        credential_readers_for(self).schedule_issuance_cleanup()
        if getattr(self, "_device_alert_delivery_task", None) is None:
            # The first import reads the bundled alert labels from disk.
            alerts = await asyncio.to_thread(
                import_module, ".device_sensor_alerts", __package__
            )
            self._device_alert_delivery_task = asyncio.create_task(
                alerts.service_for(self).run_delivery()
            )
        self._incident_identity = self._current_incident_identity()
        if self._unsubscribe_alarm is None:
            self._unsubscribe_alarm = self.hass.bus.async_listen(
                "home_alarm_card_update", self._handle_alarm_update
            )
        if self._unsubscribe_config is None:
            self._unsubscribe_config = self.hass.bus.async_listen(
                "home_alarm_config_changed", self._handle_config_update
            )
        if self._unsubscribe_feed is None:
            self._unsubscribe_feed = self.hass.bus.async_listen(
                NOTIFICATION_HISTORY_INVALIDATED_EVENT,
                self._handle_feed_invalidation,
            )
        if self._unsubscribe_heartbeat is None:
            self._unsubscribe_heartbeat = self.hass.bus.async_listen(
                "home_alarm_state_heartbeat",
                self._handle_alarm_heartbeat,
            )
        if not self._unsubscribe_sos:
            self._unsubscribe_sos = [
                self.hass.bus.async_listen(event_type, self._handle_alarm_update)
                for event_type in (
                    "rubise_home_alarm_sos_incident_created",
                    "rubise_home_alarm_sos_incident_acknowledged",
                    "rubise_home_alarm_sos_incident_cleared",
                )
            ]

    async def async_teardown(self) -> None:
        readiness = getattr(self, "_mobile_readiness", None)
        if readiness is not None:
            await readiness.close()
        credential_readers = getattr(self, "_mobile_credential_reader_service", None)
        if credential_readers is not None:
            await credential_readers.async_close()
        panel_access = getattr(self, "_rubise_panel_access", None)
        if panel_access is not None:
            panel_access.revoke_all()
        native_delivery = getattr(self, "_native_delivery_bridge", None)
        if native_delivery is not None:
            await native_delivery.close()
        reliable_commands = getattr(self, "_reliable_command_service", None)
        if reliable_commands is not None:
            await reliable_commands.async_shutdown()
        delivery_task = getattr(self, "_device_alert_delivery_task", None)
        if delivery_task is not None:
            delivery_task.cancel()
            try:
                await delivery_task
            except asyncio.CancelledError:
                pass
            self._device_alert_delivery_task = None
        # Event callbacks may originate in executor threads. Block new
        # cross-thread scheduling before listeners and tasks are dismantled.
        self._tearing_down = True
        if callable(self._unsubscribe_alarm):
            self._unsubscribe_alarm()
        if callable(self._unsubscribe_config):
            self._unsubscribe_config()
        if callable(self._unsubscribe_feed):
            self._unsubscribe_feed()
        if callable(self._unsubscribe_heartbeat):
            self._unsubscribe_heartbeat()
        for unsubscribe in self._unsubscribe_sos:
            if callable(unsubscribe):
                unsubscribe()
        self._unsubscribe_alarm = None
        self._unsubscribe_config = None
        self._unsubscribe_feed = None
        self._unsubscribe_heartbeat = None
        self._unsubscribe_sos = []
        task = self._feed_invalidation_task
        if task is not None and not task.done():
            task.cancel()
            try:
                await task
            except asyncio.CancelledError:
                pass
        self._feed_invalidation_task = None
        self._pending_feed_invalidations.clear()
        widget_task = self._widget_projection_task
        if widget_task is not None and not widget_task.done():
            widget_task.cancel()
            try:
                await widget_task
            except asyncio.CancelledError:
                pass
        self._widget_projection_task = None
        self._widget_projection_dirty = False
        self._subscriptions.clear()
        self._event_loop = None

    @property
    def alarm(self):
        alarm = self.hass.data.get(DOMAIN, {}).get("alarm_entity")
        if alarm is None:
            raise MobileProtocolError("alarm_unavailable")
        return alarm

    def negotiate(
        self,
        profile_id: str,
        ha_user_id: str,
        app_protocol_versions: list,
        app_version: str,
    ) -> dict:
        """Select a mutually supported protocol before bootstrap."""
        record = self.devices.require_for_connection(profile_id, ha_user_id)
        _required_text({"app_version": app_version}, "app_version", 32)
        if (
            not isinstance(app_protocol_versions, list)
            or not app_protocol_versions
            or len(app_protocol_versions) > 8
            or any(
                isinstance(version, bool)
                or not isinstance(version, int)
                or version < 1
                for version in app_protocol_versions
            )
        ):
            raise MobileProtocolError("invalid_app_protocol_versions")
        compatible = PROTOCOL_VERSION in app_protocol_versions
        from .notification_templates import event_type_registry
        speech_events = [
            {"id": item["id"], "group": item["base_event"]}
            for item in event_type_registry()
            if item["active"] and "duress" not in item["id"]
        ]
        from .mobile_active_incidents import service_for as active_incidents_for
        from .mobile_reliable_commands import service_for as reliable_commands_for
        return {
            "schema_version": PROTOCOL_VERSION,
            "outcome": "compatible" if compatible else "backend_upgrade_required",
            "selected_protocol_version": PROTOCOL_VERSION if compatible else None,
            "spoken_notification_events": speech_events if compatible else [],
            "backend_protocol_versions": [PROTOCOL_VERSION],
            "features": {
                "alarm_snapshot_v1": True,
                "alarm_patch_v1": True,
                "domain_patch_v1": True,
                "full_snapshot_events_v1": False,
                "secure_actions_v1": True,
                "registration_recovery_v1": True,
                "native_notifications_v1": True,
                "direct_first_notifications_v3": True,
                "notification_sync_authority_v1": True,
                "notification_delivery_features_v1": True,
                "notification_catchup_v1": True,
                "panel_notification_catchup_v1": True,
                "incident_cause_sensor_only_v1": True,
                "device_settings_patch_v1": True,
                "device_subscriptions_v1": True,
                "mobile_sensors_v1": True,
                "direct_location_v1": True,
                "location_request_v1": True,
                "phone_departure_v2": True,
                "phone_departure_idempotency_v1": True,
                "location_background_execution_v1": True,
                "recipes_v1": True,
                "safe_diagnostics_v1": True,
                "app_unlock_pin_v1": True,
                "companion_migration_v1": True,
                "sos_incident_v1": True,
                "sos_raise_v1": True,
                "activity_time_window_v1": True,
                "incident_history_v1": True,
                "phone_readiness_check_v1": True,
                "notification_execution_context_v1": True,
                "device_role_intent_v1": True,
                "panel_siren_state_v1": True,
                "device_sensor_alerts_v1": True,
                "device_setup_v1": True,
                "notification_transport_repair_v1": True,
                "device_language_v1": True,
                "spoken_notifications_v1": True,
                "direct_commands_v1": True,
                "arming_check_v1": True,
                "mobile_credential_readers_v1": True,
                "mobile_credential_enrollment_v1": True,
                "mobile_credential_registration_v1": True,
                "mobile_panel_approval_v1": True,
                "tags_v1": True,
                "action_tags_v1": True,
                "panel_access_v1": True,
                "panel_silence_verify_v1": True,
                # Per phone: whether it may clear, never whether anything is live.
                "active_incidents_v1": active_incidents_for(self).eligible(record),
            },
            "direct_commands": reliable_commands_for(self).capabilities(),
            "minimum_app_version": "0.1.0",
            "minimum_backend_version": "1.0.0",
        }

    def bootstrap(self, profile_id: str, ha_user_id: str,
                  request_received_at: datetime | None = None, *, connection=None) -> dict:
        record = self.devices.require_for_connection(profile_id, ha_user_id)
        snapshot = self._snapshot(record, request_received_at=request_received_at)
        if connection is not None:
            from .mobile_panel_access import service_for

            snapshot["device_policy"]["panel_access"] = service_for(self).status(
                profile_id, ha_user_id, connection)
        return snapshot

    def arming_check(self, profile_id: str, ha_user_id: str, action: str) -> dict:
        """Open sensors the arming policy asks the user to confirm.

        Read-only. The panel and card ask before arming over open sensors when
        the policy is "confirm"; the app asks this first and shows the same
        question. The command itself is unchanged: confirmed open sensors are
        handled by the open-sensor armed policy exactly as before.
        """
        from .open_sensors import PROMPT_CONFIRM, needs_attention

        record = self.devices.require_for_connection(profile_id, ha_user_id)
        mode_key = {
            "arm_home": "armed_home",
            "arm_away": "armed_away",
            "arm_night": "armed_night",
            "arm_vacation": "armed_vacation",
            "arm_custom_bypass": "armed_custom_bypass",
        }.get(action)
        if mode_key is None:
            raise MobileProtocolError("unsupported_action")
        if (
            record.get("usage_profile") == "notification_only"
            or role_controls_paused(record)
        ):
            raise MobileProtocolError("action_not_permitted")
        alarm = self.alarm
        attention = needs_attention(alarm._open_sensor_check(mode_key))
        policy = alarm._arming_policy()
        return {
            "schema_version": PROTOCOL_VERSION,
            "action": action,
            "confirm_required": bool(attention)
            and policy.get("open_sensor_prompt") == PROMPT_CONFIRM,
            "armed_policy": policy.get("open_sensor_armed"),
            "sensors": [
                {
                    "name": str(row.get("name") or row.get("sensor_id") or ""),
                    "zone": row.get("zone"),
                    "state": row.get("state"),
                }
                for row in attention[:20]
            ],
        }

    def diagnostics(self, profile_id: str, ha_user_id: str) -> dict:
        """Return an intentionally small, non-sensitive support snapshot."""
        record = self.devices.require_for_connection(profile_id, ha_user_id)
        private_record = self.devices.data.get("devices", {}).get(
            record.get("device_id"), {}
        )
        recipes = (
            self.storage.data.get("sensor_manager", {})
            .get("recipes", {})
            .get("smart_arm_triggers", {})
            .get("location_aware_arming", {})
        )
        profiles = recipes.get("profiles", []) if isinstance(recipes, dict) else []
        assigned_user_id = record.get("assigned_user_id")
        matching_profiles = [
            item
            for item in profiles
            if isinstance(item, dict)
            and item.get("assigned_user_id") == assigned_user_id
        ]
        enabled_profiles = [
            item
            for item in matching_profiles
            if recipes.get("enabled") is True and item.get("enabled", True) is True
        ]
        tracker_selected = any(
            isinstance(entity_id, str) and entity_id.startswith("device_tracker.")
            for item in enabled_profiles
            for key in ("device_trackers", "trackers", "entities")
            for entity_id in (
                item.get(key, []) if isinstance(item.get(key), list) else []
            )
        )
        domain_data = self.hass.data.get(DOMAIN, {})
        smart_arm = domain_data.get("smart_arm_triggers")
        dedicated_tracker = self._dedicated_mobile_tracker(record, domain_data)
        dedicated_tracker_selected = bool(dedicated_tracker) and any(
            dedicated_tracker in (
                item.get("entities", [])
                if isinstance(item.get("entities"), list)
                else []
            )
            for item in enabled_profiles
        )
        return {
            "schema_version": PROTOCOL_VERSION,
            "generated_at": _now_iso(),
            "protocol_version": PROTOCOL_VERSION,
            "alarm_revision": self._revision,
            "device": {
                "status": str(record.get("status") or "unknown")[:32],
                "platform": str(record.get("platform") or "unknown")[:16],
                "app_version": str(record.get("app_version") or "unknown")[:32],
                "usage_profile": str(record.get("usage_profile") or "personal")[:32],
                "assigned": bool(assigned_user_id),
                "mobile_registration_linked": bool(record.get("ha_registration_id")),
                "identity_key_ready": isinstance(private_record.get("identity_key"), dict),
                "action_key_ready": isinstance(private_record.get("action_key"), dict),
            },
            "runtime": {
                "alarm_ready": domain_data.get("alarm_entity") is not None,
                "notifications_ready": domain_data.get("notification_manager") is not None,
                "smart_arm_ready": smart_arm is not None,
            },
            "phone_departure": {
                "eligible_profile": record.get("usage_profile") == "personal",
                "configuration_detected": bool(matching_profiles),
                "enabled_profile_count": len(enabled_profiles),
                "tracker_selected": tracker_selected,
                "dedicated_tracker_registered": bool(dedicated_tracker),
                "dedicated_tracker_selected": dedicated_tracker_selected,
                "listener_ready": smart_arm is not None,
            },
        }

    def _dedicated_mobile_tracker(
        self,
        record: dict,
        domain_data: dict,
    ) -> str | None:
        """Resolve only the tracker owned by this exact mobile registration."""
        installation_id = str(record.get("installation_id") or "")
        webhook_id = str(record.get("ha_registration_id") or "")
        if not installation_id or not webhook_id:
            return None
        resolver = domain_data.get("mobile_tracker_resolver")
        if callable(resolver):
            entity_id = resolver(installation_id, webhook_id)
            return (
                entity_id
                if isinstance(entity_id, str)
                and entity_id.startswith("device_tracker.")
                else None
            )
        try:
            from homeassistant.helpers import entity_registry as er
        except ImportError:
            return None
        config_entries = getattr(self.hass, "config_entries", None)
        if config_entries is None:
            return None
        registry = er.async_get(self.hass)
        return _exact_mobile_tracker(
            installation_id,
            webhook_id,
            list(config_entries.async_entries("mobile_app")),
            list(registry.entities.values()),
        )

    def subscribe(
        self,
        connection: object,
        subscription_id: int,
        profile_id: str,
        ha_user_id: str,
    ):
        self.devices.require_for_connection(profile_id, ha_user_id)
        subscriptions = self._subscriptions.setdefault(connection, {})
        record = self.devices.require_for_connection(profile_id, ha_user_id)
        subscriptions[subscription_id] = {
            "profile_id": profile_id,
            "device_id": record.get("device_id"),
            "revisions": self._revision_vector(record),
            "sos_button_visible": self._sos_button_visible(record),
        }

        def unsubscribe() -> None:
            current = self._subscriptions.get(connection)
            if current is None:
                return
            current.pop(subscription_id, None)
            if not current:
                self._subscriptions.pop(connection, None)

        return unsubscribe

    def revoke_profile_connection(self, connection: object, *, reason: str = "security_changed") -> None:
        """End RUBISE subscriptions after profile authority is revoked."""
        if reason not in {"access_expired", "session_invalid", "signed_out", "security_changed"}:
            reason = "session_invalid"
        subscriptions = self._subscriptions.pop(connection, {})
        for subscription_id in tuple(subscriptions):
            try:
                connection.send_event(subscription_id, {
                    "schema_version": PROTOCOL_VERSION,
                    "event_type": "profile_authority_revoked",
                    "reason": reason,
                })
            except Exception:
                pass
            unsubscribe = getattr(connection, "subscriptions", {}).pop(
                subscription_id, None
            )
            if callable(unsubscribe):
                try:
                    unsubscribe()
                except Exception:
                    _LOGGER.warning("RUBISE mobile subscription cleanup failed during revocation")

    def _require_subscription_authority(
        self, connection: object, profile_id: str
    ) -> None:
        authority = self.hass.data.get(DOMAIN, {}).get("profile_auth")
        if authority is not None and getattr(authority, "key_update_pending", lambda _: False)(connection):
            # A key commit may precede continuation of its initiating session.
            # Drop this projection, not the session; publish fresh state after
            # the small transaction resolves. No feed is admitted meanwhile.
            raise MobileProtocolError("profile_key_update_pending")
        try:
            if authority is None:
                raise MobileProtocolError("profile_auth_unavailable")
            authority.require_connection(connection, profile_id=profile_id)
        except (MobileDeviceError, MobileProtocolError) as error:
            self.revoke_profile_connection(
                connection, reason=getattr(error, "authority_reason", "session_invalid"))
            raise MobileProtocolError("profile_login_required") from None

    @staticmethod
    def _mobile_notify_service_slug(value: object) -> str:
        text = unicodedata.normalize("NFKD", str(value or ""))
        ascii_text = text.encode("ascii", "ignore").decode("ascii").lower()
        slug = re.sub(r"[^a-z0-9]+", "_", ascii_text).strip("_")
        return f"mobile_app_{slug}" if slug else ""

    def _exact_location_notify_service(self, record: dict) -> str | None:
        """Resolve only this RUBISE installation's HA-owned notify service.

        Provider URLs and tokens intentionally remain inside Home Assistant's
        mobile_app registration.  The integration enters through notify and
        lets HA select an active WebSocket or the app-specific cloud gateway.
        """
        config_entries = getattr(self.hass, "config_entries", None)
        if config_entries is None:
            return None
        installation_id = str(record.get("installation_id") or "")
        webhook_id = str(record.get("ha_registration_id") or "")
        matches = [
            entry
            for entry in config_entries.async_entries("mobile_app")
            if isinstance(getattr(entry, "data", None), Mapping)
            and getattr(entry, "data", {}).get("app_id") in RUBISE_NATIVE_APP_IDS
            and getattr(entry, "data", {}).get("device_id") == installation_id
            and getattr(entry, "data", {}).get("webhook_id") == webhook_id
        ]
        if len(matches) != 1:
            return None

        try:
            notify_services = set(
                self.hass.services.async_services().get("notify", {})
            )
        except Exception:  # noqa: BLE001 - unavailable HA service registry
            return None

        # The generic mobile_app notify service accepts an exact webhook ID as
        # its target. Prefer it whenever available so reinstallations with the
        # same device name cannot collide in HA's name-derived service map.
        if "mobile_app" in notify_services:
            return "mobile_app"

        notifications = self.storage.data.get("notifications", {})
        devices = notifications.get("devices", {}) if isinstance(notifications, dict) else {}
        target_id = str(record.get("native_target_id") or "").strip()
        target = devices.get(target_id) if isinstance(devices, dict) else None
        if isinstance(target, dict):
            service = str(target.get("service") or target_id).strip()
            exact_target = (
                str(target.get("target_type") or "") == "rubise_native_app"
                and str(target.get("mobile_app_app_id") or "") in RUBISE_NATIVE_APP_IDS
                and str(target.get("mobile_app_device_id") or "") == installation_id
                and str(target.get("mobile_app_webhook_id") or "") == webhook_id
                and service in notify_services
            )
            if exact_target:
                return service

        data = getattr(matches[0], "data", {})
        app_data = data.get("app_data") if isinstance(data.get("app_data"), dict) else {}
        names = (
            data.get("device_name"),
            data.get("name"),
            app_data.get("device_name"),
            app_data.get("name"),
            getattr(matches[0], "title", None),
        )
        candidates = {
            candidate
            for candidate in (self._mobile_notify_service_slug(name) for name in names)
            if candidate in notify_services
        }
        if len(candidates) != 1:
            return None
        return candidates.pop()

    async def _async_send_location_notification(self, record: dict, command: dict) -> bool:
        override = self.hass.data.get(DOMAIN, {}).get("mobile_location_notify_sender")
        if callable(override):
            try:
                return bool(await override(copy.deepcopy(record), copy.deepcopy(command)))
            except Exception:  # noqa: BLE001 - transport fallback remains safe
                return False
        service = self._exact_location_notify_service(record)
        if service is None:
            return False
        payload = {
            "message": "RUBISE background request",
            "data": {"rubise_envelope": copy.deepcopy(command)},
        }
        if service == "mobile_app":
            payload["target"] = [str(record.get("ha_registration_id") or "")]
        try:
            service_task = asyncio.ensure_future(
                self.hass.services.async_call(
                    "notify",
                    service,
                    payload,
                    blocking=True,
                )
            )
            await asyncio.wait_for(
                asyncio.shield(service_task),
                timeout=15,
            )
            return True
        except asyncio.TimeoutError:
            service_task.add_done_callback(_consume_late_mobile_delivery_result)
            return False
        except Exception:  # noqa: BLE001 - no secret or payload logging
            return False

    async def async_request_location(self, request: dict) -> dict:
        """Issue one bounded, correlated location refresh to an active device."""
        request_id = _required_text(request, "request_id", 128)
        profile_id = _required_text(request, "profile_id", 128)
        freshness = _required_int(request, "freshness_seconds")
        if not 1 <= freshness <= 3600:
            raise MobileProtocolError("invalid_freshness_seconds")
        accuracy = _required_text(request, "accuracy_class", 24)
        if accuracy not in {"balanced", "high"}:
            raise MobileProtocolError("invalid_accuracy_class")
        reason = _required_text(request, "reason", 80)
        deadline_raw = _required_text(request, "deadline", 64)
        deadline = _parse_location_timestamp({"deadline": deadline_raw}, "deadline")
        now = datetime.now(timezone.utc)
        if deadline <= now or deadline > now + timedelta(minutes=15):
            raise MobileProtocolError("invalid_deadline")
        matches = [
            record
            for record in self.devices.data.get("devices", {}).values()
            if isinstance(record, dict) and record.get("profile_id") == profile_id
        ]
        if len(matches) != 1:
            raise MobileProtocolError("mobile_device_unavailable")
        record = matches[0]
        if record.get("status") != "active" or record.get("usage_profile") != "personal" or role_controls_paused(record):
            raise MobileProtocolError("location_not_allowed")
        authority = self.hass.data.get(DOMAIN, {}).get("profile_auth")
        if authority is None or not authority.has_device_authority(record["device_id"]):
            raise MobileProtocolError("profile_login_required")
        if not record.get("ha_registration_id"):
            raise MobileProtocolError("mobile_registration_unavailable")
        command = {
            "schema": "rubise_mobile_location_request_v1",
            "request_id": request_id,
            "device_id": str(record.get("ha_registration_id")),
            "freshness_seconds": freshness,
            "accuracy_class": accuracy,
            "reason": reason,
            "deadline": deadline.isoformat(),
        }
        existing = self._location_requests.get(request_id)
        if existing is not None:
            if existing.get("request") != command:
                raise MobileProtocolError("location_request_conflict")
            if existing.get("status") != "received" or existing.get("delivery") in {"live", "ha_notify", "push"}:
                return copy.deepcopy(existing["request"])
            stored = existing
        else:
            stored = {
                "profile_id": profile_id,
                "request": copy.deepcopy(command),
                "status": "received",
                "created_at": _now_iso(),
                "delivery": "pending",
            }
            self._location_requests[request_id] = stored
            self._location_requests.move_to_end(request_id)
            while len(self._location_requests) > MAX_IDEMPOTENCY_RECORDS:
                self._location_requests.popitem(last=False)
            self.devices.data["location_requests"] = dict(self._location_requests)
            await self.storage.save(
                emit_config_changed=False,
                changed_domains={"mobile_app"},
                change_source="mobile_protocol",
                operation="mobile_location_request",
            )

        delivered_live = False
        for connection, subscriptions in tuple(self._subscriptions.items()):
            for subscription_id, subscription in tuple(subscriptions.items()):
                if subscription.get("profile_id") != profile_id:
                    continue
                try:
                    self._require_subscription_authority(connection, profile_id)
                    connection.send_event(
                        subscription_id,
                        {
                            "schema_version": PROTOCOL_VERSION,
                            "event_type": "location_request",
                            "request": copy.deepcopy(command),
                        },
                    )
                    delivered_live = True
                except Exception:  # noqa: BLE001 - stale subscription
                    continue
        delivered_notify = False
        bridge = getattr(self, "_native_delivery_bridge", None)
        direct_first = bridge is not None and profile_id in bridge.enabled_profiles
        if not delivered_live:
            delivered_notify = bridge.wake_location(record, command) if direct_first else await self._async_send_location_notification(record, command)
        stored["delivery"] = "live" if delivered_live else "direct_first" if delivered_notify and direct_first else "ha_notify" if delivered_notify else "unavailable"
        self.devices.data["location_requests"] = dict(self._location_requests)
        await self.storage.save(
            emit_config_changed=False,
            changed_domains={"mobile_app"},
            change_source="mobile_protocol",
            operation="mobile_location_request_delivery",
        )
        if not delivered_live and not delivered_notify:
            raise MobileProtocolError("mobile_device_unreachable")
        return copy.deepcopy(command)

    async def async_location_request_result(self, message: dict, ha_user_id: str) -> dict:
        """Record one coordinate-free terminal result for a live request."""
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        profile_id = _required_text(message, "profile_id", 128)
        request_id = _required_text(message, "request_id", 128)
        result = _required_text(message, "result", 24)
        if result not in {"completed", "deferred", "timed_out", "failed", "rejected"}:
            raise MobileProtocolError("invalid_location_result")
        source = _required_text(message, "source", 24)
        if source not in {"push_requested", "live_requested"}:
            raise MobileProtocolError("invalid_location_source")
        upload_time = _parse_location_timestamp(message, "upload_time")
        sample_time = _parse_location_timestamp(message, "sample_time", required=False)
        if any(key in message for key in ("gps", "latitude", "longitude", "coordinates")):
            raise MobileProtocolError("location_coordinates_forbidden")
        record = self.devices.require_for_connection(profile_id, ha_user_id)
        stored = self._location_requests.get(request_id)
        if stored is None or stored.get("profile_id") != profile_id:
            raise MobileProtocolError("location_request_unknown")
        if record.get("status") != "active" or record.get("usage_profile") != "personal" or role_controls_paused(record):
            raise MobileProtocolError("location_not_allowed")
        expected_device_id = str(record.get("ha_registration_id") or "")
        if (
            not expected_device_id
            or stored.get("request", {}).get("device_id") != expected_device_id
        ):
            raise MobileProtocolError("location_request_device_mismatch")
        expected_source = {
            "live": "live_requested",
            "push": "push_requested",
            "ha_notify": "push_requested",
        }.get(stored.get("delivery"))
        if source != expected_source and not (stored.get("delivery") == "direct_first" and source in {"live_requested", "push_requested"}):
            raise MobileProtocolError("invalid_location_source")
        safe_reason = message.get("safe_reason")
        if safe_reason is not None:
            safe_reason = _required_text({"safe_reason": safe_reason}, "safe_reason", 80)
        accuracy = message.get("accuracy")
        if accuracy is not None and (
            isinstance(accuracy, bool)
            or not isinstance(accuracy, int)
            or not 1 <= accuracy <= 100000
        ):
            raise MobileProtocolError("invalid_location_accuracy")
        if result == "completed":
            if sample_time is None or accuracy is None:
                raise MobileProtocolError("incomplete_location_result")
        elif sample_time is not None or accuracy is not None:
            raise MobileProtocolError("unexpected_location_sample")
        response = {
            "request_id": request_id,
            "result": result,
            "source": source,
            "upload_time": upload_time.isoformat(),
        }
        if sample_time is not None:
            response["sample_time"] = sample_time.isoformat()
        if isinstance(safe_reason, str):
            response["safe_reason"] = safe_reason
        if isinstance(accuracy, int):
            response["accuracy"] = accuracy
        if stored.get("status") != "received":
            existing_result = stored.get("result")
            if (
                not isinstance(existing_result, dict)
                or any(existing_result.get(key) != value for key, value in response.items())
                or any(
                    key in existing_result and key not in response
                    for key in ("sample_time", "safe_reason", "accuracy")
                )
            ):
                raise MobileProtocolError("location_result_conflict")
            return copy.deepcopy(existing_result)
        deadline = datetime.fromisoformat(
            str(stored["request"]["deadline"]).replace("Z", "+00:00")
        ).astimezone(timezone.utc)
        created_at = datetime.fromisoformat(
            str(stored["created_at"]).replace("Z", "+00:00")
        ).astimezone(timezone.utc)
        now = datetime.now(timezone.utc)
        if (
            upload_time < created_at - timedelta(minutes=1)
            or upload_time > now + timedelta(minutes=1)
        ):
            raise MobileProtocolError("invalid_location_upload_time")
        if result == "completed":
            if now > deadline:
                raise MobileProtocolError("location_request_expired")
            if upload_time > deadline + timedelta(minutes=1):
                raise MobileProtocolError("location_result_late")
        elif upload_time > deadline + timedelta(hours=24):
            raise MobileProtocolError("location_result_late")
        if sample_time is not None and sample_time > upload_time + timedelta(minutes=1):
            raise MobileProtocolError("invalid_location_sample_time")
        if sample_time is not None:
            freshness = int(stored["request"]["freshness_seconds"])
            if sample_time < created_at - timedelta(
                seconds=freshness,
                minutes=1,
            ):
                raise MobileProtocolError("location_sample_stale")
            if sample_time > deadline:
                raise MobileProtocolError("location_sample_late")
        response["recorded_at"] = _now_iso()
        stored["status"] = result
        stored["result"] = copy.deepcopy(response)
        stored["completed_by"] = str(record.get("device_id") or "")
        self.devices.data["location_requests"] = dict(self._location_requests)
        await self.storage.save(emit_config_changed=False, changed_domains={"mobile_app"}, change_source="mobile_protocol", operation="mobile_location_request_result")
        bridge = getattr(self, "_native_delivery_bridge", None)
        if bridge is not None:
            bridge.location_handled(profile_id, record["device_id"], request_id)
        return response

    def location_request_status(self, request_id: str) -> dict | None:
        """Return coordinate-free internal status for Smart Arm correlation."""
        request_id = _required_text({"request_id": request_id}, "request_id", 128)
        stored = self._location_requests.get(request_id)
        if not isinstance(stored, dict):
            return None
        response = {
            "request_id": request_id,
            "status": str(stored.get("status") or "received"),
        }
        result = stored.get("result")
        if isinstance(result, dict):
            response["result"] = copy.deepcopy(result)
        return response

    async def async_register_key(
        self,
        message: dict,
        ha_user_id: str,
    ) -> dict:
        """Register a device key; action-key replacement needs native recovery proof."""
        async with storage_config_transaction(self.devices.storage, fallback_lock=self.devices._role_request_lock):
            return await self._async_register_key_verified(message, ha_user_id)

    async def _async_register_key_verified(self, message: dict, ha_user_id: str) -> dict:
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        profile_id = _required_text(message, "profile_id", 128)
        purpose = _required_text(message, "purpose", 16)
        if purpose not in {"identity", "device_anchor", "action", "recovery", "trusted_action"}:
            raise MobileProtocolError("invalid_key_purpose")
        algorithm = _required_text(message, "algorithm", 32)
        public_key = _required_text(message, "public_key", 4096)
        hardware_backed = message.get("hardware_backed")
        authentication_required = message.get("authentication_required")
        if not isinstance(hardware_backed, bool) or not isinstance(
            authentication_required, bool
        ):
            raise MobileProtocolError("invalid_key_properties")
        if purpose in {"identity", "device_anchor"} and authentication_required:
            raise MobileProtocolError("invalid_key_properties")

        public = self.devices.require_for_connection(profile_id, ha_user_id)
        record = self.devices.data["devices"][public["device_id"]]
        if purpose == "trusted_action":
            if (
                record.get("status") != "active"
                or record.get("usage_profile") != "personal"
                or role_controls_paused(record)
                or authentication_required is not False
            ):
                raise MobileProtocolError("trusted_actions_not_available")
            authorization = message.get("trusted_authorization")
            if not isinstance(authorization, dict):
                raise MobileProtocolError("device_authentication_required")
            epoch = authorization.get("security_epoch")
            generation = authorization.get("server_generation")
            if (
                isinstance(epoch, bool)
                or epoch != int(record.get("security_epoch", 0))
                or generation != self.devices.server_generation
            ):
                raise MobileProtocolError("trusted_action_authorization_stale")
            canonical = json.dumps(
                {
                    "algorithm": algorithm,
                    "hardware_backed": hardware_backed,
                    "profile_id": profile_id,
                    "public_key": public_key,
                    "security_epoch": epoch,
                    "server_generation": generation,
                    "trusted_unlocked_actions_enabled": True,
                },
                ensure_ascii=True,
                separators=(",", ":"),
                sort_keys=True,
            ).encode("utf-8")
            action_key = record.get("action_key")
            if not isinstance(action_key, dict):
                raise MobileProtocolError("action_key_not_registered")
            try:
                public_bytes = base64.b64decode(
                    action_key.get("public_key", ""), validate=True
                )
                signature = base64.b64decode(
                    _required_text(authorization, "signature", 2048),
                    validate=True,
                )
                if action_key.get("algorithm") == "ES256_DER":
                    verifier = serialization.load_der_public_key(public_bytes)
                elif action_key.get("algorithm") == "ES256_X963":
                    verifier = ec.EllipticCurvePublicKey.from_encoded_point(
                        ec.SECP256R1(), public_bytes
                    )
                else:
                    raise MobileProtocolError("unsupported_key_algorithm")
                verifier.verify(signature, canonical, ec.ECDSA(hashes.SHA256()))
            except MobileProtocolError:
                raise
            except (ValueError, TypeError, binascii.Error, InvalidSignature) as error:
                raise MobileProtocolError("invalid_action_signature") from error
        existing = record.get(f"{purpose}_key")
        candidate = {
            "algorithm": algorithm,
            "public_key": public_key,
            "hardware_backed": hardware_backed,
            "authentication_required": authentication_required,
        }
        replacing = isinstance(existing, dict) and any(
            existing.get(key) != value for key, value in candidate.items()
        )
        if replacing:
            if purpose not in {"action", "trusted_action"}:
                raise MobileProtocolError("key_rotation_not_supported")
            if (
                record.get("status") != "active"
                or record.get("usage_profile") != "personal"
                or role_controls_paused(record)
            ):
                raise MobileProtocolError("key_rotation_not_available")
            if self._assigned_user(record) is None:
                raise MobileProtocolError("user_unavailable")
            if purpose == "action":
                authorization = message.get("rotation_authorization")
                if not isinstance(authorization, dict):
                    raise MobileProtocolError("key_rotation_authorization_required")
                reason = rotation_authority_for(self.devices).verify(
                    record=record,
                    ha_user_id=ha_user_id,
                    server_generation=self.devices.server_generation,
                    candidate=candidate,
                    authorization=authorization,
                )
                if reason is not None:
                    raise MobileProtocolError(reason)
            else:
                # The trusted-action candidate was authenticated above by the
                # currently registered, per-use action key and current epoch.
                trusted = message.get("trusted_authorization")
                if (
                    not isinstance(trusted, dict)
                    or trusted.get("security_epoch")
                    != int(record.get("security_epoch", 0))
                    or trusted.get("server_generation")
                    != self.devices.server_generation
                ):
                    raise MobileProtocolError("trusted_action_authorization_stale")

        return await self.devices.async_store_key(
            profile_id,
            ha_user_id,
            purpose=purpose,
            algorithm=algorithm,
            public_key=public_key,
            hardware_backed=hardware_backed,
            authentication_required=authentication_required,
            allow_replacement=replacing,
        )

    async def async_set_trusted_actions(
        self, message: dict, ha_user_id: str
    ) -> dict:
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        profile_id = _required_text(message, "profile_id", 128)
        if message.get("enabled") is not False:
            raise MobileProtocolError("trusted_action_registration_required")
        return await self.devices.async_disable_trusted_actions(
            profile_id, ha_user_id
        )

    def _registration_recovery_candidate(
        self, message: dict, *, require_transport: bool = False
    ) -> dict:
        platform = _required_text(message, "platform", 16).lower()
        if platform not in {"android", "ios"}:
            raise MobileProtocolError("unsupported_platform")
        ha_registration_id = message.get("ha_registration_id")
        if ha_registration_id is not None and (
            not isinstance(ha_registration_id, str) or len(ha_registration_id) > 160
        ):
            raise MobileProtocolError("invalid_ha_registration_id")
        if require_transport and not str(ha_registration_id or "").strip():
            raise MobileProtocolError("invalid_ha_registration_id")
        return {
            "installation_id": _required_text(message, "installation_id", 160),
            "platform": platform,
            "app_version": _required_text(message, "app_version", 64),
            "device_name": _required_text(message, "device_name", 80),
            "ha_registration_id": ha_registration_id or None,
        }

    def registration_recovery_challenge(self, message: dict, ha_user_id: str) -> dict:
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        profile_id = _required_text(message, "profile_id", 128)
        candidate = self._registration_recovery_candidate(message)
        record = self.devices.require_for_connection(profile_id, ha_user_id)
        private = self.devices.data["devices"][record["device_id"]]
        identity = private.get("identity_key")
        if not isinstance(identity, dict):
            raise MobileProtocolError("registration_recovery_unavailable")
        algorithm = _required_text(message, "algorithm", 32)
        public_key = _required_text(message, "public_key", 4096)
        if (
            identity.get("algorithm") != algorithm
            or identity.get("public_key") != public_key
        ):
            raise MobileProtocolError("registration_identity_mismatch")
        return registration_recovery_authority_for(self.devices).issue(
            record=record,
            ha_user_id=ha_user_id,
            server_generation=self.devices.server_generation,
            candidate=candidate,
        )

    async def async_recover_registration(self, message: dict, ha_user_id: str) -> dict:
        async with storage_config_transaction(
            self.devices.storage, fallback_lock=self.devices._role_request_lock
        ):
            return await self._async_recover_registration_verified(message, ha_user_id)

    async def _async_recover_registration_verified(self, message: dict, ha_user_id: str) -> dict:
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        profile_id = _required_text(message, "profile_id", 128)
        candidate = self._registration_recovery_candidate(message)
        record = self.devices.require_for_connection(profile_id, ha_user_id)
        authorization = message.get("authorization")
        if not isinstance(authorization, dict):
            raise MobileProtocolError("registration_recovery_authorization_required")
        reason = registration_recovery_authority_for(self.devices).verify(
            record=record,
            ha_user_id=ha_user_id,
            server_generation=self.devices.server_generation,
            candidate=candidate,
            authorization=authorization,
        )
        if reason is not None:
            raise MobileProtocolError(reason)
        return await self.devices.async_recover_registration(
            profile_id,
            ha_user_id,
            **candidate,
        )

    def device_anchor_rebind_challenge(self, message: dict, ha_user_id: str) -> dict:
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        profile_id = _required_text(message, "profile_id", 128)
        candidate = self._registration_recovery_candidate(
            message, require_transport=True
        )
        record = self.devices.get_by_profile(profile_id)
        if not isinstance(record, dict):
            raise MobileProtocolError("device_not_registered")
        if record.get("status") == "revoked":
            raise MobileProtocolError("device_revoked")
        if record.get("status") == "disabled":
            raise MobileProtocolError("device_disabled")
        private = self.devices.data["devices"][record["device_id"]]
        anchor = private.get("device_anchor_key")
        if not isinstance(anchor, dict):
            raise MobileProtocolError("device_anchor_rebind_unavailable")
        if record.get("status") not in {"pending", "active", "signed_out"}:
            raise MobileProtocolError("device_anchor_rebind_unavailable")
        algorithm = _required_text(message, "algorithm", 32)
        public_key = _required_text(message, "public_key", 4096)
        if anchor.get("algorithm") != algorithm or anchor.get("public_key") != public_key:
            raise MobileProtocolError("device_anchor_mismatch")
        return registration_recovery_authority_for(self.devices).issue(
            record=record,
            ha_user_id=ha_user_id,
            server_generation=self.devices.server_generation,
            candidate=candidate,
            key_purpose="device_anchor",
        )

    async def async_rebind_registration(self, message: dict, ha_user_id: str) -> dict:
        async with storage_config_transaction(
            self.devices.storage, fallback_lock=self.devices._role_request_lock
        ):
            return await self._async_rebind_registration_verified(message, ha_user_id)

    async def _async_rebind_registration_verified(self, message: dict, ha_user_id: str) -> dict:
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        profile_id = _required_text(message, "profile_id", 128)
        candidate = self._registration_recovery_candidate(
            message, require_transport=True
        )
        record = self.devices.get_by_profile(profile_id)
        if not isinstance(record, dict):
            raise MobileProtocolError("device_not_registered")
        if record.get("status") == "revoked":
            raise MobileProtocolError("device_revoked")
        if record.get("status") == "disabled":
            raise MobileProtocolError("device_disabled")
        authorization = message.get("authorization")
        if not isinstance(authorization, dict):
            raise MobileProtocolError("device_anchor_authorization_required")
        reason = registration_recovery_authority_for(self.devices).verify(
            record=record,
            ha_user_id=ha_user_id,
            server_generation=self.devices.server_generation,
            candidate=candidate,
            authorization=authorization,
            key_purpose="device_anchor",
        )
        if reason is not None:
            raise MobileProtocolError(reason)
        if record.get("ha_user_id") != ha_user_id:
            await self.devices.async_record_takeover_request(
                profile_id,
                ha_user_id,
                candidate=candidate,
            )
            raise MobileProtocolError("device_takeover_review_required")
        return await self.devices.async_rebind_registration(
            profile_id,
            ha_user_id,
            **candidate,
        )

    def key_rotation_challenge(self, message: dict, ha_user_id: str) -> dict:
        """Bind one native recovery-key proof to one exact replacement key."""
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        profile_id = _required_text(message, "profile_id", 128)
        purpose = _required_text(message, "purpose", 16)
        if purpose != "action":
            raise MobileProtocolError("invalid_key_purpose")
        candidate = {
            "algorithm": _required_text(message, "algorithm", 32),
            "public_key": _required_text(message, "public_key", 4096),
            "hardware_backed": message.get("hardware_backed"),
            "authentication_required": message.get("authentication_required"),
        }
        if candidate["algorithm"] not in {"ES256_DER", "ES256_X963"}:
            raise MobileProtocolError("unsupported_key_algorithm")
        if not isinstance(candidate["hardware_backed"], bool) or not isinstance(
            candidate["authentication_required"], bool
        ):
            raise MobileProtocolError("invalid_key_properties")
        if candidate["authentication_required"] is not True:
            raise MobileProtocolError("action_key_requires_authentication")
        public = self.devices.require_for_connection(profile_id, ha_user_id)
        record = self.devices.data["devices"][public["device_id"]]
        if record.get("status") != "active" or record.get("usage_profile") != "personal" or role_controls_paused(record):
            raise MobileProtocolError("key_rotation_not_available")
        if self._assigned_user(record) is None:
            raise MobileProtocolError("user_unavailable")
        existing = record.get("action_key")
        if not isinstance(existing, dict):
            raise MobileProtocolError("action_key_not_registered")
        if all(existing.get(key) == value for key, value in candidate.items()):
            raise MobileProtocolError("action_key_unchanged")
        return rotation_authority_for(self.devices).issue(
            record=record,
            ha_user_id=ha_user_id,
            server_generation=self.devices.server_generation,
            candidate=candidate,
        )

    def action_challenge(
        self,
        profile_id: str,
        ha_user_id: str,
        action: str,
        alarm_revision: int,
    ) -> dict:
        profile_id = _required_text({"profile_id": profile_id}, "profile_id", 128)
        action = _required_text({"action": action}, "action", 80)
        if action not in MOBILE_ACTIONS:
            raise MobileProtocolError("unsupported_action")
        if isinstance(alarm_revision, bool) or not isinstance(alarm_revision, int):
            raise MobileProtocolError("invalid_alarm_revision")
        if alarm_revision != self._revision:
            raise MobileProtocolError("stale_alarm_revision")
        record = self.devices.require_for_connection(profile_id, ha_user_id)
        if record.get("status") != "active":
            raise MobileProtocolError("device_not_active")
        if record.get("usage_profile") != "personal":
            raise MobileProtocolError("signed_actions_not_available")
        if action not in self._snapshot(record)["supported_actions"]:
            raise MobileProtocolError("action_not_available")
        return authority_for(self.devices).issue(
            record=record,
            ha_user_id=ha_user_id,
            server_generation=self.devices.server_generation,
            alarm_revision=alarm_revision,
            action=action,
        )

    def _widget_key_candidate(self, message: dict) -> dict:
        scope = message.get("allowed_actions")
        if not isinstance(scope, list) or not scope or len(scope) > len(WIDGET_ACTIONS):
            raise MobileProtocolError("invalid_widget_action_scope")
        allowed_actions = list(dict.fromkeys(str(value) for value in scope))
        if any(value not in WIDGET_ACTIONS for value in allowed_actions):
            raise MobileProtocolError("invalid_widget_action_scope")
        algorithm = _required_text(message, "algorithm", 32)
        if algorithm not in {"ES256_DER", "ES256_X963"}:
            raise MobileProtocolError("unsupported_key_algorithm")
        hardware_backed = message.get("hardware_backed")
        if not isinstance(hardware_backed, bool):
            raise MobileProtocolError("invalid_key_properties")
        protection_class = _required_text(message, "protection_class", 40)
        key_class = str(message.get("key_class") or "widget_action")
        authentication_required = message.get("authentication_required", False)
        expected = {
            "widget_action": ("device_unlocked", False),
            "widget_confirmed_action": ("user_presence", True),
        }.get(key_class)
        if not isinstance(authentication_required, bool) or expected != (
            protection_class, authentication_required
        ):
            raise MobileProtocolError("invalid_widget_key_protection")
        return {
            "key_class": key_class,
            "algorithm": algorithm,
            "public_key": _required_text(message, "public_key", 4096),
            "hardware_backed": hardware_backed,
            "authentication_required": authentication_required,
            "protection_class": protection_class,
            "allowed_actions": allowed_actions,
        }

    def widget_key_challenge(self, message: dict, ha_user_id: str) -> dict:
        """Require the personal action key before granting background scope."""
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        profile_id = _required_text(message, "profile_id", 128)
        candidate = self._widget_registration_candidate(message)
        record = self.devices.require_for_connection(profile_id, ha_user_id)
        if record.get("status") != "active" or record.get("usage_profile") != "personal" or role_controls_paused(record):
            raise MobileProtocolError("widget_actions_not_available")
        if self._assigned_user(record) is None:
            raise MobileProtocolError("user_unavailable")
        return widget_registration_authority_for(self.devices).issue(
            record=record,
            ha_user_id=ha_user_id,
            server_generation=self.devices.server_generation,
            candidate=candidate,
        )

    async def async_register_widget_key(self, message: dict, ha_user_id: str) -> dict:
        async with storage_config_transaction(
            self.devices.storage, fallback_lock=self.devices._role_request_lock
        ):
            return await self._async_register_widget_key_locked(message, ha_user_id)

    async def _async_register_widget_key_locked(self, message: dict, ha_user_id: str) -> dict:
        """Store a scoped widget public key and return its non-authorizing handle."""
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        profile_id = _required_text(message, "profile_id", 128)
        candidate = self._widget_registration_candidate(message)
        authorization = message.get("authorization")
        if not isinstance(authorization, dict):
            raise MobileProtocolError("widget_registration_authorization_required")
        record = self.devices.require_for_connection(profile_id, ha_user_id)
        if record.get("status") != "active" or record.get("usage_profile") != "personal" or role_controls_paused(record):
            raise MobileProtocolError("widget_actions_not_available")
        if self._assigned_user(record) is None:
            raise MobileProtocolError("user_unavailable")
        reason = widget_registration_authority_for(self.devices).verify(
            record=record,
            ha_user_id=ha_user_id,
            server_generation=self.devices.server_generation,
            candidate=candidate,
            authorization=authorization,
        )
        if reason is not None:
            raise MobileProtocolError(reason)
        handle = secrets.token_urlsafe(32)
        handle_hash = hashlib.sha256(handle.encode("ascii")).hexdigest()
        keys = candidate.get("keys") if isinstance(candidate.get("keys"), list) else [candidate]
        public = await self.devices.async_store_widget_keys(
            profile_id, ha_user_id, keys=keys, handle_hash=handle_hash,
            replace_missing="keys" in candidate,
        )
        return {
            "schema_version": PROTOCOL_VERSION,
            "widget_handle": handle,
            "security_epoch": public.get("security_epoch"),
            "allowed_actions": list(dict.fromkeys(
                action for key in keys for action in key["allowed_actions"]
            )),
            "key_classes": [key["key_class"] for key in keys],
            "key_class": keys[-1]["key_class"],
            "protection_class": keys[-1]["protection_class"],
        }

    def _widget_registration_candidate(self, message: dict) -> dict:
        raw_keys = message.get("keys")
        if raw_keys is None:
            return self._widget_key_candidate(message)
        if not isinstance(raw_keys, list) or not 1 <= len(raw_keys) <= 2:
            raise MobileProtocolError("invalid_widget_key_bundle")
        keys = []
        for item in raw_keys:
            if not isinstance(item, dict):
                raise MobileProtocolError("invalid_widget_key_bundle")
            keys.append(
                self._widget_key_candidate(
                    {**item, "profile_id": message.get("profile_id")}
                )
            )
        classes = [key["key_class"] for key in keys]
        if len(set(classes)) != len(classes):
            raise MobileProtocolError("invalid_widget_key_bundle")
        scopes = [
            action for key in keys for action in key["allowed_actions"]
        ]
        if len(set(scopes)) != len(scopes):
            raise MobileProtocolError("invalid_widget_key_bundle")
        return {"keys": keys}

    async def async_revoke_widget_key(self, message: dict, ha_user_id: str) -> dict:
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        profile_id = _required_text(message, "profile_id", 128)
        public = await self.devices.async_revoke_widget_key(profile_id, ha_user_id)
        return {
            "schema_version": PROTOCOL_VERSION,
            "revoked": (
                public.get("widget_action_key_registered") is not True
                and public.get("widget_confirmed_action_key_registered") is not True
            ),
            "security_epoch": public.get("security_epoch"),
        }

    def _record_for_widget_handle(self, handle: str) -> dict:
        if not isinstance(handle, str) or not 32 <= len(handle) <= 128:
            raise MobileProtocolError("invalid_widget_handle")
        digest = hashlib.sha256(handle.encode("utf-8")).hexdigest()
        matches = [
            record
            for record in self.devices.data.get("devices", {}).values()
            if isinstance(record, dict)
            and isinstance(record.get("widget_handle_hash"), str)
            and secrets.compare_digest(record["widget_handle_hash"], digest)
        ]
        if len(matches) != 1:
            raise MobileProtocolError("widget_authority_unavailable")
        record = matches[0]
        if record.get("usage_profile") == "personal":
            authority = self.hass.data.get(DOMAIN, {}).get("profile_auth")
            if authority is None or not authority.has_device_authority(record["device_id"]):
                raise MobileProtocolError("profile_login_required")
        return record

    def _check_widget_rate(self, handle: str) -> None:
        now = datetime.now(timezone.utc)
        cutoff = now - timedelta(minutes=1)
        key = hashlib.sha256(handle.encode("utf-8")).hexdigest()
        recent = [value for value in self._widget_request_times.get(key, ()) if value > cutoff]
        if len(recent) >= 24:
            raise MobileProtocolError("widget_rate_limited")
        recent.append(now)
        self._widget_request_times[key] = recent
        self._widget_request_times.move_to_end(key)
        while len(self._widget_request_times) > 512:
            self._widget_request_times.popitem(last=False)

    def _widget_projection(
        self,
        record: dict,
        *,
        feedback: dict | None = None,
        source: str = "server",
    ) -> dict:
        snapshot = self._snapshot(record)
        # Status follows the same rule as the live snapshot: a person must be
        # assigned, except on an Alarm Panel, which acts as nobody and shows
        # the state on its screen anyway. Controls stay Personal-only below.
        display_eligible = record.get("status") == "active" and (
            self._assigned_user(record) is not None
            or record.get("usage_profile") == "shared_alarm_interface"
        )
        control_eligible = (
            display_eligible and record.get("usage_profile") == "personal"
            and not role_controls_paused(record)
        )
        fast_key = record.get("widget_action_key")
        confirmed_key = record.get("widget_confirmed_action_key")
        fast_scope = (
            set(fast_key.get("allowed_actions") or ())
            if control_eligible and isinstance(fast_key, dict)
            else set()
        )
        confirmed_scope = (
            set(confirmed_key.get("allowed_actions") or ())
            if control_eligible and isinstance(confirmed_key, dict)
            else set()
        )
        supported = [
            action for action in snapshot.get("supported_actions", ())
            if control_eligible and action in WIDGET_ACTIONS
        ]
        assigned = self._assigned_user(record) is not None
        projected_state = str(snapshot.get("state") or "unavailable")[:40]
        # Native clients localize standard states themselves. Only project a
        # configured custom mode label; never leak raw values such as
        # ``armed_home`` into the user-facing widget.
        projected_mode = str(snapshot.get("mode_label") or "")[:80]
        if not display_eligible:
            projected_state = (
                "assignment_pending"
                if record.get("status") == "active"
                and record.get("usage_profile") == "personal"
                and not assigned
                else "unavailable"
            )
            # Standard unavailable/assignment states are localized by native
            # widget code. Only custom administrator labels cross the wire.
            projected_mode = ""
        self._widget_projection_sequence = max(
            self._widget_projection_sequence + 1,
            int(datetime.now(timezone.utc).timestamp() * 1000),
        )
        return {
            "schema": "rubise_widget_server_projection_v2",
            "profile_id": str(record.get("profile_id") or "")[:128],
            "state": projected_state,
            "mode_label": projected_mode,
            # Exit or entry delay end, for the widget's countdown, and how
            # many sensors were bypassed open at arming. A count, never names.
            "deadline": snapshot.get("deadline") if display_eligible else None,
            "open_sensor_count": (
                int(snapshot.get("open_sensor_count") or 0) if display_eligible else 0
            ),
            "alarm_revision": self._revision,
            "server_generation": self.devices.server_generation,
            "security_epoch": int(record.get("security_epoch", 0)),
            "supported_actions": supported,
            "action_labels": {
                action: str(label)[:80]
                for action, label in (snapshot.get("action_labels") or {}).items()
                if action in supported and isinstance(label, str)
            },
            "fast_action_scope": [action for action in WIDGET_ACTIONS if action in fast_scope],
            "confirmed_action_scope": [action for action in WIDGET_ACTIONS if action in confirmed_scope],
            "policy_ready": bool(
                fast_scope
                or confirmed_scope
                or (display_eligible and record.get("usage_profile") != "personal")
            ),
            "observed_at": str(snapshot.get("observed_at") or _now_iso())[:48],
            "command_feedback": copy.deepcopy(feedback),
            "state_source": str(source)[:32],
            "server_confirmed_at": _now_iso(),
            "projection_sequence": self._widget_projection_sequence,
        }

    def widget_status(self, message: dict) -> dict:
        """Return the bounded projection available to a registered widget.

        The lookup handle identifies the device but grants no command authority.
        Commands still require an action-bound challenge signed by the widget key.
        """
        handle = _required_text(message, "widget_handle", 128)
        self._check_widget_rate(handle)
        record = self._record_for_widget_handle(handle)
        if record.get("status") != "active" or record.get("usage_profile") != "personal" or role_controls_paused(record):
            raise MobileProtocolError("widget_authority_unavailable")
        if self._assigned_user(record) is None:
            raise MobileProtocolError("user_unavailable")
        return self._widget_projection(record)

    def widget_rejection_projection(
        self,
        message: dict,
        reason: str,
    ) -> dict | None:
        """Return fresh status for a rejected public widget request when safe."""
        try:
            handle = _required_text(message, "widget_handle", 128)
            record = self._record_for_widget_handle(handle)
            feedback = self._result("", "rejected", str(reason)[:80])
            return self._widget_projection(record, feedback=feedback)
        except (MobileDeviceError, MobileProtocolError):
            return None

    def widget_action_challenge(self, message: dict) -> dict:
        handle = _required_text(message, "widget_handle", 128)
        self._check_widget_rate(handle)
        action = _required_text(message, "action", 80)
        key_class = str(message.get("key_class") or "widget_action")
        if key_class not in {"widget_action", "widget_confirmed_action"}:
            raise MobileProtocolError("invalid_widget_key_class")
        if action not in WIDGET_ACTIONS:
            raise MobileProtocolError("unsupported_action")
        record = self._record_for_widget_handle(handle)
        if record.get("status") != "active" or record.get("usage_profile") != "personal" or role_controls_paused(record):
            raise MobileProtocolError("widget_authority_unavailable")
        if self._assigned_user(record) is None:
            raise MobileProtocolError("user_unavailable")
        projection = self._widget_projection(record)
        if action not in projection["supported_actions"]:
            raise MobileProtocolError("action_not_available")
        challenge = widget_action_authority_for(self.devices).issue(
            record=record,
            server_generation=self.devices.server_generation,
            alarm_revision=self._revision,
            action=action,
            key_class=key_class,
        )
        return challenge | {"projection": projection}

    async def async_widget_action(self, message: dict) -> dict:
        handle = _required_text(message, "widget_handle", 128)
        self._check_widget_rate(handle)
        command_id = _required_text(message, "command_id", 128)
        idempotency_key = "widget:" + _required_text(message, "idempotency_key", 128)
        action = _required_text(message, "action", 80)
        key_class = str(message.get("key_class") or "widget_action")
        if key_class not in {"widget_action", "widget_confirmed_action"}:
            raise MobileProtocolError("invalid_widget_key_class")
        revision = _required_int(message, "alarm_revision")
        authorization = message.get("authorization")
        if action not in WIDGET_ACTIONS:
            raise MobileProtocolError("unsupported_action")
        if not isinstance(authorization, dict):
            raise MobileProtocolError("authorization_required")
        async with self._command_lock:
            record = self._record_for_widget_handle(handle)
            request_context = {
                "device_id": record["device_id"], "action": action,
                "revision": revision, "key_class": key_class,
                "generation": self.devices.server_generation,
            }
            previous = self._cached_action_result(idempotency_key, command_id, request_context)
            if previous is not None:
                return previous | {
                    "projection": self._widget_projection(record)
                }
            if record.get("status") != "active" or record.get("usage_profile") != "personal" or role_controls_paused(record):
                result = self._result(command_id, "rejected", "widget_authority_unavailable")
                return result | {"projection": self._widget_projection(record, feedback=result)}
            if revision != self._revision:
                result = self._result(command_id, "rejected", "stale_alarm_revision")
                return result | {"projection": self._widget_projection(record, feedback=result)}
            user = self._assigned_user(record)
            snapshot = self._snapshot(record)
            if user is None:
                result = self._result(command_id, "rejected", "user_unavailable")
            elif action not in snapshot.get("supported_actions", ()):
                result = self._result(command_id, "rejected", "action_not_available")
            else:
                authority = widget_action_authority_for(self.devices)
                deadline = authority.challenge_deadline(authorization.get("challenge_id"))
                reason = authority.verify(
                    record=record,
                    server_generation=self.devices.server_generation,
                    alarm_revision=revision,
                    action=action,
                    authorization=authorization,
                    key_class=key_class,
                )
                if reason is not None:
                    result = self._result(command_id, "rejected", reason)
                else:
                    execution_guard = self._action_execution_guard(
                        record, user=user, action=action, revision=revision, deadline=deadline,
                        widget_epoch=int(record.get("widget_security_epoch", record.get("security_epoch", 0))),
                    )
                    await self._remember(
                        idempotency_key,
                        command_id,
                        self._result(command_id, "pending", None),
                        request_context=request_context,
                    )
                    try:
                        accepted = await self.alarm.async_execute_authenticated_action(
                            action,
                            user,
                            "mobile_widget_signed",
                            source_context={
                                "source": "rubise_mobile_widget",
                                "managed_device_id": record["device_id"],
                                "control_surface_id": record["device_id"],
                                "request_id": command_id,
                            },
                            execution_guard=execution_guard,
                        )
                    except asyncio.TimeoutError:
                        result = self._result(
                            command_id, "rejected", "server_busy"
                        )
                    else:
                        result = self._result(
                            command_id,
                            "completed" if accepted else "rejected",
                            None if accepted else execution_guard() or "action_rejected",
                        )
            await self._remember(idempotency_key, command_id, result, request_context=request_context)
            return result | {
                "projection": self._widget_projection(record, feedback=result)
            }

    def _notification_action_data(
        self,
        message: dict,
        ha_user_id: str,
    ) -> tuple[dict, dict]:
        profile_id = _required_text(message, "profile_id", 128)
        action_id = _required_text(message, "action_id", 80)
        delivery_id = _required_text(message, "delivery_id", 160)
        if not action_id.startswith("RUBISE_"):
            raise MobileProtocolError("invalid_notification_action")
        record = self.devices.require_for_connection(profile_id, ha_user_id)
        if role_controls_paused(record):
            raise MobileProtocolError("role_change_pending")
        if record.get("status") != "active":
            raise MobileProtocolError("device_not_active")
        registration_id = str(record.get("ha_registration_id") or "").strip()
        if not registration_id:
            raise MobileProtocolError("mobile_registration_unavailable")
        data = {
            "action": action_id,
            "rubise_action_correlation_id": delivery_id,
            "rubise_delivery_id": delivery_id,
            "webhook_id": registration_id,
            "source_device_id": registration_id,
            "action_data": {
                "webhook_id": registration_id,
                "source_device_id": registration_id,
                "rubise_action_correlation_id": delivery_id,
            },
        }
        return record, data

    def _mobile_notification_target(self, record: dict) -> str | None:
        """Resolve exactly one notification target owned by this registration."""
        webhook_id = str(record.get("ha_registration_id") or "").strip()
        if not webhook_id:
            return None
        domain_data = self.hass.data.get(DOMAIN, {})
        resolver = domain_data.get("mobile_notification_target_resolver")
        if callable(resolver):
            target_id = resolver(record)
            return str(target_id).strip() if target_id else None

        notifications = self.storage.data.get("notifications", {})
        devices = (
            notifications.get("devices", {})
            if isinstance(notifications, dict)
            else {}
        )
        if not isinstance(devices, dict):
            return None
        installation_id = str(record.get("installation_id") or "").strip()
        profile_id = str(record.get("profile_id") or "").strip()
        matches = [
            str(target_id)
            for target_id, device in devices.items()
            if isinstance(device, dict)
            and str(device.get("target_type") or "") == "rubise_native_app"
            and str(device.get("mobile_app_app_id") or "").strip()
            in RUBISE_NATIVE_APP_IDS
            and device.get("lifecycle_state", "active") == "active"
            and device.get("enabled", False) is True
            and str(device.get("mobile_app_webhook_id") or "").strip()
            == webhook_id
            and (
                not installation_id
                or str(device.get("rubise_installation_id") or "").strip()
                == installation_id
            )
            and (
                not profile_id
                or str(device.get("rubise_profile_id") or "").strip()
                == profile_id
            )
        ]
        return matches[0] if len(matches) == 1 else None

    async def async_test_notification(
        self,
        message: dict,
        ha_user_id: str,
    ) -> dict:
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        profile_id = _required_text(message, "profile_id", 128)
        request_id = _required_text(message, "request_id", 128)
        idempotency_key = _required_text(message, "idempotency_key", 128)
        test_mode = str(message.get("mode") or "direct")
        if test_mode not in {"direct", "wake_recovery", "critical_content", "offline_guard"}:
            raise MobileProtocolError("cloud_test_mode_invalid")
        record = self.devices.require_for_connection(profile_id, ha_user_id)
        if record.get("status") != "active":
            raise MobileProtocolError("device_not_active")
        if self._assigned_user(record) is None:
            raise MobileProtocolError("user_unavailable")
        target_id = self._mobile_notification_target(record)
        if target_id is None:
            raise MobileProtocolError("notification_target_unavailable")

        ledger_key = f"notification_test:{idempotency_key}"
        async with self._notification_test_lock:
            previous = self._ledger.get(ledger_key)
            if previous is not None:
                if previous.get("command_id") != request_id:
                    raise MobileProtocolError("idempotency_conflict")
                return copy.deepcopy(previous["result"])

            now = datetime.now(timezone.utc)
            last_at = self._notification_test_last_at.get(profile_id)
            if last_at is not None and (now - last_at).total_seconds() < 30:
                raise MobileProtocolError("notification_test_rate_limited")
            self._notification_test_last_at[profile_id] = now

            remaining = None
            if test_mode != "direct":
                bridge = getattr(self, "_native_delivery_bridge", None)
                if bridge is None:
                    raise MobileProtocolError("cloud_transport_unavailable")
                remaining = await bridge.reserve_cloud_test(
                    profile_id, record["device_id"], test_mode
                )

            context = {
                "sensor": "RUBISE mobile delivery test",
                "mode": "Test",
                "severity": "info",
                "test": True,
                "force_notification_test": True,
                "notification_title": "RUBISE Home Alarm test",
                "notification_message": (
                    "Encrypted notification delivery test. No alarm action "
                    "was performed."
                ),
                "source": "mobile_self_test",
                "cloud_test_mode": test_mode if test_mode != "direct" else None,
            }
            sender = self.hass.data.get(DOMAIN, {}).get(
                "mobile_notification_test_sender"
            )
            if callable(sender):
                delivery = await sender(target_id, context)
                target_ids = set(delivery.get("target_ids", ()))
                report = delivery.get("report", {})
            else:
                from .notifications import async_send_notification

                reports: dict[str, dict] = {}
                target_ids = await async_send_notification(
                    self.hass,
                    self.storage,
                    "sensor_alert",
                    context,
                    target_device_id=target_id,
                    propagate_target_errors=True,
                    delivery_reports=reports,
                )
                report = reports.get(target_id, {})
            if target_id not in target_ids:
                raise MobileProtocolError("notification_test_not_dispatched")

            result = {
                "request_id": request_id,
                "status": "submitted",
                "transport_accepted": report.get("accepted") is not False,
            }
            delivery_id = report.get("delivery_id")
            if isinstance(delivery_id, str) and delivery_id:
                result["delivery_id"] = delivery_id[:160]
            result["mode"] = test_mode
            if remaining is not None:
                result["cloud_tests_remaining"] = remaining
            await self._remember(ledger_key, request_id, result)
            return result

    def prepare_notification_action(self, message: dict, ha_user_id: str) -> dict:
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        _record, data = self._notification_action_data(message, ha_user_id)
        manager = self.hass.data.get(DOMAIN, {}).get("notification_manager")
        if manager is None:
            raise MobileProtocolError("notification_runtime_unavailable")
        policy = manager.mobile_notification_action_authorization(data, ha_user_id)
        if not isinstance(policy, dict):
            raise MobileProtocolError("notification_action_unavailable")
        return {
            "requires_pin": policy.get("requires_pin") is True,
            "label": str(policy.get("label") or "Notification action")[:80],
        }

    async def async_notification_action(
        self,
        message: dict,
        ha_user_id: str,
    ) -> dict:
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        request_id = _required_text(message, "request_id", 128)
        idempotency_key = _required_text(message, "idempotency_key", 128)
        _record, data = self._notification_action_data(message, ha_user_id)
        manager = self.hass.data.get(DOMAIN, {}).get("notification_manager")
        if manager is None:
            raise MobileProtocolError("notification_runtime_unavailable")

        try:
            # Do not leave a request queued behind an unrelated long-running
            # command after the phone has already timed out. Only acquisition
            # is bounded; an accepted mutation is never cancelled halfway.
            await asyncio.wait_for(self._command_lock.acquire(), timeout=2.0)
        except asyncio.TimeoutError:
            return {"id": request_id, "status": "rejected", "reason": "server_busy"}
        try:
            record, data = self._notification_action_data(message, ha_user_id)
            request_context = {
                "purpose": "notification_action", "device_id": record["device_id"],
                "ha_user_id": ha_user_id, "action_id": data["action"],
                "delivery_id": data["rubise_action_correlation_id"],
                "generation": self.devices.server_generation,
            }
            previous = self._cached_action_result(idempotency_key, request_id, request_context)
            if previous is not None:
                return previous

            policy = manager.mobile_notification_action_authorization(
                data,
                ha_user_id,
            )
            if not isinstance(policy, dict):
                raise MobileProtocolError("notification_action_unavailable")
            reply_text = message.get("reply_text")
            if policy.get("requires_pin") is True:
                if (
                    not isinstance(reply_text, str)
                    or not reply_text.isdigit()
                    or not 4 <= len(reply_text) <= 10
                ):
                    raise MobileProtocolError("notification_action_pin_required")
                data["reply_text"] = reply_text
            pending = {"id": request_id, "status": "pending"}
            await self._remember(idempotency_key, request_id, pending, request_context=request_context)
            outcome = await manager.async_process_authenticated_mobile_notification_action(
                data,
                ha_user_id,
            )
            outcome = outcome if isinstance(outcome, dict) else {}
            result = {
                "id": request_id,
                "status": str(outcome.get("status") or "submitted"),
            }
            if outcome.get("reason"):
                result["reason"] = str(outcome["reason"])
            await self._remember(idempotency_key, request_id, result)
            return result
        finally:
            self._command_lock.release()

    async def async_app_unlock(self, message: dict, ha_user_id: str) -> dict:
        """Verify the assigned user's PIN without creating alarm authority."""
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        request_id = _required_text(message, "request_id", 128)
        idempotency_key = _required_text(message, "idempotency_key", 128)
        profile_id = _required_text(message, "profile_id", 128)
        pin = message.get("pin")
        if (
            not isinstance(pin, str)
            or not pin.isdigit()
            or not 4 <= len(pin) <= 10
        ):
            raise MobileProtocolError("invalid_pin")

        async with self._command_lock:
            record = self.devices.require_for_connection(profile_id, ha_user_id)
            request_context = {
                "purpose": "app_unlock", "device_id": record["device_id"],
                "ha_user_id": ha_user_id, "generation": self.devices.server_generation,
                "security_epoch": record.get("security_epoch"),
                "assigned_user_id": record.get("assigned_user_id"),
            }
            previous = self._cached_action_result(idempotency_key, request_id, request_context)
            if previous is not None:
                return previous

            if record.get("status") != "active":
                result = self._app_unlock_result(
                    request_id, "rejected", "device_not_active"
                )
                await self._remember(idempotency_key, request_id, result, request_context=request_context)
                return result
            assigned = self._assigned_user(record)
            if assigned is None:
                result = self._app_unlock_result(
                    request_id, "rejected", "user_unavailable"
                )
                await self._remember(idempotency_key, request_id, result, request_context=request_context)
                return result

            # Persist only a non-secret pending marker. A retry after a process
            # interruption must not count the same failed PIN twice.
            pending = self._app_unlock_result(request_id, "pending", None)
            await self._remember(idempotency_key, request_id, pending, request_context=request_context)
            authenticated = await self.alarm._authenticate_code(pin, "app_unlock")
            if (
                authenticated is not None
                and authenticated.get("id") == record.get("assigned_user_id")
            ):
                result = self._app_unlock_result(request_id, "verified", None)
            else:
                try:
                    lockout = self.storage.get_lockout_state()
                except (AttributeError, TypeError, ValueError):
                    lockout = {}
                reason = (
                    "lockout_active"
                    if isinstance(lockout, dict) and lockout.get("locked") is True
                    else "invalid_pin"
                )
                result = self._app_unlock_result(request_id, "rejected", reason)
            await self._remember(idempotency_key, request_id, result)
            return result

    async def async_panel_silence_verify(self, message: dict, ha_user_id: str) -> dict:
        """Check a household PIN before an Alarm Panel silences its own siren.

        Only this panel's local sound stops; the alarm, its other sirens and
        the incident carry on. The PIN must be allowed to disarm, as for the
        household-wide "Silence siren". A duress PIN looks accepted and raises
        the configured SOS, exactly as it does for that action.
        """
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        request_id = _required_text(message, "request_id", 128)
        idempotency_key = _required_text(message, "idempotency_key", 128)
        profile_id = _required_text(message, "profile_id", 128)
        episode_id = _required_text(message, "episode_id", 160)
        pin = message.get("pin")
        if not isinstance(pin, str) or not pin.isdigit() or not 4 <= len(pin) <= 10:
            raise MobileProtocolError("invalid_pin")

        def finish(status: str, reason: str | None) -> dict:
            return self._app_unlock_result(
                request_id, status, reason, purpose="panel_silence"
            )

        async with self._command_lock:
            record = self.devices.require_for_connection(profile_id, ha_user_id)
            request_context = {
                "purpose": "panel_silence", "device_id": record["device_id"],
                "ha_user_id": ha_user_id, "generation": self.devices.server_generation,
                "security_epoch": record.get("security_epoch"),
                "episode_id": episode_id,
            }
            previous = self._cached_action_result(idempotency_key, request_id, request_context)
            if previous is not None:
                return previous

            state = str(getattr(self.alarm, "alarm_state", None) or "unavailable")
            siren = self._panel_siren_projection(record, state)
            reason = None
            if not self.is_approved_wall_panel(record) or not siren.get("approved_panel"):
                reason = "alarm_panel_required"
            elif siren.get("episode_id") != episode_id:
                reason = "siren_not_sounding"
            if reason is not None:
                result = finish("rejected", reason)
                await self._remember(idempotency_key, request_id, result, request_context=request_context)
                return result

            # A retry after an interruption must not count the same PIN twice.
            pending = finish("pending", None)
            await self._remember(idempotency_key, request_id, pending, request_context=request_context)
            source_context = {"source": "mobile_panel_silence", "managed_device_id": record["device_id"]}
            await async_prime_pin(self.storage, pin, "emergency")
            lockout = self.storage.get_lockout_state()
            sos_match = self.storage.match_emergency_pin(pin)
            sos_config = self.storage.get_sos_config()
            if sos_match and (
                not lockout.get("locked") or sos_config.get("allow_lockout_bypass", True)
            ):
                # Same effect as a duress PIN on "Silence siren"; the person
                # at the wall sees an ordinary success.
                await self.alarm.async_execute_authenticated_action(
                    "silence_siren",
                    self.alarm._sos_auth_user(str(sos_match.get("profile") or "duress")),
                    "pin",
                    source_context=source_context,
                )
                result = finish("verified", None)
            else:
                authenticated = await self.alarm._authenticate_code(pin, "panel_silence")
                if authenticated is None:
                    locked = self.storage.get_lockout_state().get("locked") is True
                    result = finish("rejected", "lockout_active" if locked else "invalid_pin")
                elif not user_can(authenticated, "disarm") or not self.storage.evaluate_user_access_window(
                    authenticated
                ).get("allowed"):
                    result = finish("rejected", "permission_denied")
                else:
                    await self.storage.log_user_activity(
                        authenticated, "panel_silence", "success",
                        details=record.get("device_name") or record["device_id"],
                    )
                    result = finish("verified", None)
            await self._remember(idempotency_key, request_id, result)
            return result

    def _app_unlock_result(
        self,
        request_id: str,
        status: str,
        reason: str | None,
        purpose: str = "app_unlock",
    ) -> dict:
        result = {
            "schema_version": PROTOCOL_VERSION,
            "request_id": request_id,
            "purpose": purpose,
            "status": status,
            "verified": status == "verified",
            "reason": reason,
        }
        if reason == "lockout_active":
            try:
                retry_after = self.storage.get_lockout_state().get("retry_after")
            except (AttributeError, TypeError, ValueError):
                retry_after = None
            if (
                isinstance(retry_after, int)
                and not isinstance(retry_after, bool)
                and 0 <= retry_after <= 86_400
            ):
                result["retry_after"] = retry_after
        return result

    async def async_command(self, message: dict, ha_user_id: str) -> dict:
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        command_id = _required_text(message, "command_id", 128)
        idempotency_key = _required_text(message, "idempotency_key", 128)
        profile_id = _required_text(message, "profile_id", 128)
        generation = _required_text(message, "server_generation", 128)
        revision = _required_int(message, "alarm_revision")
        action = _required_text(message, "action", 80)
        if action not in MOBILE_ACTIONS:
            raise MobileProtocolError("unsupported_action")
        if generation != self.devices.server_generation:
            raise MobileProtocolError("server_generation_mismatch")

        arguments = message.get("arguments")
        sealed = arguments.get("sealed_owner_command") if isinstance(arguments, dict) else None
        if sealed is not None:
            record = self.devices.require_for_connection(profile_id, ha_user_id)
            if (not isinstance(sealed, dict) or record.get("usage_profile") != "personal"
                    or sealed.get("profile_id") != profile_id
                    or sealed.get("command_id") != command_id or sealed.get("action") != action
                    or sealed.get("alarm_revision") != revision
                    or sealed.get("server_generation") != generation
                    or not isinstance(sealed.get("authorization"), dict)
                    or sealed["authorization"].get("method") not in {"owner_credential", "alarm_pin"}):
                raise MobileProtocolError("authorization_method_not_allowed")
            from .mobile_reliable_commands import service_for
            receipt = await service_for(self).submit(sealed)
            return {"id": command_id, "status": receipt["status"],
                    "reason": receipt.get("reason"), "alarm_revision": receipt["alarm_revision"]}

        try:
            # Do not leave a request queued behind an unrelated long-running
            # command after the phone has already timed out. Only acquisition
            # is bounded; an accepted mutation is never cancelled halfway.
            await asyncio.wait_for(self._command_lock.acquire(), timeout=2.0)
        except asyncio.TimeoutError:
            return self._result(command_id, "rejected", "server_busy")
        try:
            record = self.devices.require_for_connection(profile_id, ha_user_id)
            request_context = {
                "device_id": record["device_id"], "ha_user_id": ha_user_id,
                "action": action, "revision": revision, "generation": generation,
            }
            previous = self._cached_action_result(idempotency_key, command_id, request_context)
            if previous is not None:
                return previous
            if record.get("status") != "active":
                return self._result(command_id, "rejected", "device_not_active")
            if role_controls_paused(record):
                return self._result(command_id, "rejected", "role_change_pending")
            if revision != self._revision:
                return self._result(command_id, "rejected", "stale_alarm_revision")
            user = self._assigned_user(record)
            shared_terminal = record.get("usage_profile") == "shared_alarm_interface"
            if record.get("usage_profile") not in {"personal", "shared_alarm_interface"}:
                return self._result(command_id, "rejected", "action_not_available")
            if user is None and not shared_terminal:
                return self._result(command_id, "rejected", "user_unavailable")
            snapshot = self._snapshot(record)
            incident_action = action in INCIDENT_ACTIONS
            if incident_action and action not in snapshot["supported_actions"]:
                return self._result(command_id, "rejected", "action_not_available")
            if not incident_action:
                permission = "disarm" if action == "disarm" else "arm"
                if not shared_terminal and not user_can(user, permission):
                    return self._result(command_id, "rejected", "permission_denied")

            authorization = message.get("authorization")
            if not isinstance(authorization, dict):
                return self._result(command_id, "rejected", "authorization_required")
            method = authorization.get("method")
            if method not in {"pin", "signature", "session", "credential_session"}:
                return self._result(
                    command_id, "rejected", "authorization_method_invalid"
                )
            usage_profile = str(record.get("usage_profile") or "personal")
            if usage_profile == "personal":
                allowed_methods = (
                    {"signature", "session"}
                    if action in PERSONAL_SESSION_ACTIONS and not incident_action
                    else {"signature"}
                )
            elif usage_profile == "shared_alarm_interface":
                allowed_methods = (
                    {"pin"}
                    if incident_action
                    else {"pin", "credential_session"}
                )
            else:
                allowed_methods = None
            if allowed_methods is None:
                return self._result(command_id, "rejected", "action_not_available")
            if method not in allowed_methods:
                return self._result(
                    command_id, "rejected", "authorization_method_not_allowed"
                )
            sos_incident = snapshot.get("sos_incident")
            if (
                incident_action
                and isinstance(sos_incident, dict)
                and sos_incident.get("action_requires_pin", {}).get(action) is True
                and method != "pin"
            ):
                return self._result(command_id, "rejected", "authorization_required")

            # Persist intent before mutation. A retry can therefore never
            # execute an alarm or incident transition twice.
            deadline = (
                authority_for(self.devices).challenge_deadline(authorization.get("challenge_id"))
                if method == "signature"
                else datetime.now(timezone.utc) + timedelta(seconds=90)
            )
            pending = self._result(command_id, "pending", None)
            await self._remember(idempotency_key, command_id, pending, request_context=request_context)
            source_context = {
                "source": "rubise_mobile_app",
                "managed_device_id": record["device_id"],
                "control_surface_id": record["device_id"],
                "request_id": command_id,
            }

            if incident_action:
                reason = None
                if method == "signature":
                    reason = authority_for(self.devices).verify(
                        record=record,
                        ha_user_id=ha_user_id,
                        server_generation=generation,
                        alarm_revision=revision,
                        action=action,
                        authorization=authorization,
                    )
                if reason is None:
                    pin = (
                        str(authorization.get("pin") or "")
                        if method == "pin"
                        else None
                    )
                    control_pin = pin
                    policy_requires_pin = self._sos_policy_requires_pin(action)
                    if (
                        method == "pin"
                        and self._control_surface_requires_pin(record)
                        and not policy_requires_pin
                    ):
                        authenticated = await self.alarm._authenticate_code(
                            pin,
                            f"mobile_{action}",
                        )
                        if authenticated is None:
                            lockout = self.storage.get_lockout_state()
                            reason = (
                                "lockout_active"
                                if lockout.get("locked")
                                else "invalid_code"
                            )
                        elif not self.storage.evaluate_user_access_window(authenticated).get("allowed"):
                            reason = "permission_denied"
                        else:
                            user = authenticated
                            control_pin = None
                    if reason is not None:
                        result = self._result(command_id, "rejected", reason)
                        await self._remember(
                            idempotency_key, command_id, result
                        )
                        return result
                    control = await self.alarm._handle_card_sos_incident_command(
                        action,
                        control_pin,
                        source_context=source_context,
                        request_id=command_id,
                        timestamp=_now_iso(),
                        authenticated_user=user if method == "signature" or control_pin is None else None,
                        execution_guard=self._action_execution_guard(
                            record, user=user, action=action,
                            revision=None if method == "pin" else revision,
                            deadline=deadline,
                            incident_identity=self._current_incident_identity() if method == "pin" else None,
                        ),
                    )
                    accepted = bool(control.get("accepted"))
                    reason = control.get("reason")
                    result = self._result(
                        command_id,
                        "completed" if accepted else "rejected",
                        None if accepted else str(reason or "action_rejected"),
                    )
                else:
                    result = self._result(command_id, "rejected", reason)
            else:
                if method == "signature":
                    reason = authority_for(self.devices).verify(
                        record=record,
                        ha_user_id=ha_user_id,
                        server_generation=generation,
                        alarm_revision=revision,
                        action=action,
                        authorization=authorization,
                    )
                    authenticated = user if reason is None else None
                    auth_method = "mobile_app_signed" if reason is None else None
                elif method == "session":
                    # The WebSocket is OAuth-authenticated and
                    # require_for_connection above binds it to this active,
                    # assigned personal installation. Session authority is
                    # deliberately limited to arming actions.
                    reason = None
                    authenticated = user
                    auth_method = "mobile_app_session"
                elif method == "credential_session":
                    source_context["credential_interactive"] = True
                    authenticated, auth_method, reason = (
                        await self.alarm._resolve_service_action_auth(
                            action, None, source_context=source_context
                        )
                    )
                else:
                    pin = str(authorization.get("pin") or "")
                    authenticated, auth_method, reason = (
                        await self.alarm._resolve_service_action_auth(
                            action, pin, source_context=source_context
                        )
                    )
                if reason or not authenticated or not auth_method:
                    result = self._result(
                        command_id, "rejected", reason or "authorization_failed"
                    )
                elif not shared_terminal and authenticated.get("id") != record.get("assigned_user_id"):
                    result = self._result(
                        command_id, "rejected", "assigned_user_mismatch"
                    )
                elif (
                    not self.storage.evaluate_user_access_window(authenticated).get("allowed")
                    or not user_can(authenticated, permission)
                ):
                    result = self._result(command_id, "rejected", "permission_denied")
                else:
                    execution_guard = self._action_execution_guard(
                        record, user=authenticated, action=action, revision=revision, deadline=deadline,
                    )
                    wall_pin = (
                        method == "pin" and action == "disarm"
                        and self.is_approved_wall_panel(record)
                    )
                    panel_marker = self.alarm.panel_incident_marker() if wall_pin else None
                    try:
                        accepted = await self.alarm.async_execute_authenticated_action(
                            action,
                            authenticated,
                            auth_method,
                            source_context=source_context,
                            execution_guard=execution_guard,
                        )
                    except asyncio.TimeoutError:
                        result = self._result(
                            command_id, "rejected", "server_busy"
                        )
                    else:
                        result = self._result(
                            command_id,
                            "completed" if accepted else "rejected",
                            None if accepted else execution_guard() or "action_rejected",
                        )
                        if accepted and wall_pin:
                            # The disarm moved the revision, so this guard omits it.
                            await self.alarm.async_end_incident_from_panel_pin(
                                panel_kind="shared_wall_panel",
                                panel_device_id=record["device_id"],
                                user=authenticated,
                                auth_method=auth_method,
                                marker=panel_marker,
                                execution_guard=self._action_execution_guard(
                                    record, user=authenticated, action=action, deadline=deadline,
                                ),
                            )
            await self._remember(idempotency_key, command_id, result)
            return result
        finally:
            self._command_lock.release()

    def _action_execution_guard(
        self, record, *, user, action, revision=None, deadline=None,
        widget_epoch=None, incident_identity=None,
    ):
        """Bind queued work to the authority that authorized this exact action."""
        fields = (
            "device_id", "profile_id", "installation_id", "ha_user_id",
            "assigned_user_id", "usage_profile", "security_epoch",
        )
        binding = {key: record.get(key) for key in fields}
        generation = self.devices.server_generation
        alarm = self.alarm
        user_id = user.get("id") if user else None
        pin_hash = user.get("pin_hash") if user else None
        emergency = bool(user and user_id == "sos_duress" and user.get("_sos") is True)
        def emergency_policy():
            return json.dumps({key: value for key, value in self.storage.get_sos_config().items()
                               if key != "active_incident_id"}, sort_keys=True)
        emergency_version = emergency_policy() if emergency else None

        def guard():
            if self._tearing_down or self.alarm is not alarm or self.devices.server_generation != generation:
                return "command_invalidated"
            if deadline is not None and datetime.now(timezone.utc) >= deadline:
                return "command_expired"
            current = self.devices.get_by_profile(binding["profile_id"])
            if not current or current.get("status") != "active":
                return "device_not_active"
            if any(current.get(key) != value for key, value in binding.items()):
                return "device_authority_changed"
            if widget_epoch is not None and int(
                current.get("widget_security_epoch", current.get("security_epoch", 0))
            ) != widget_epoch:
                return "widget_authority_changed"
            if role_controls_paused(current):
                return "role_change_pending"
            if current.get("usage_profile") == "personal":
                authority = self.hass.data.get(DOMAIN, {}).get("profile_auth")
                if authority is None or not authority.has_device_authority(current["device_id"]):
                    return "profile_login_required"
            if emergency:
                cfg = self.storage.get_sos_config()
                if not cfg.get("enabled") or emergency_policy() != emergency_version:
                    return "user_authority_changed"
                if self.storage.get_lockout_state()["locked"] and not cfg.get("allow_lockout_bypass", True):
                    return "permission_denied"
            elif user_id:
                live_user = next((item for item in self.storage.data.get("users", [])
                                  if isinstance(item, dict) and item.get("id") == user_id), None)
                if not live_user or not self.storage.evaluate_user_access_window(live_user).get("allowed"):
                    return "user_unavailable"
                if live_user.get("pin_hash") != pin_hash:
                    return "user_authority_changed"
                permission = "disarm" if action in {"disarm", "silence_siren", "false_alarm"} else "arm" if action.startswith("arm_") else None
                if permission and not user_can(live_user, permission):
                    return "permission_denied"
            if revision is not None and self._revision != revision:
                return "stale_alarm_revision"
            # A PIN check publishes its own alarm update, so a PIN-authorized
            # incident control is bound to the incident it was issued for
            # instead of to the revision its own authentication advances.
            if incident_identity is not None and self._current_incident_identity() != incident_identity:
                return "stale_incident"
            return None

        return guard

    def _assigned_user(self, record: dict) -> dict | None:
        user_id = record.get("assigned_user_id")
        user = next(
            (
                item
                for item in self.storage.data.get("users", [])
                if isinstance(item, dict) and item.get("id") == user_id
            ),
            None,
        )
        if user is None:
            return None
        access = self.storage.evaluate_user_access_window(user)
        return user if access.get("allowed") else None

    def _assigned_absence(self, record: dict) -> dict | None:
        user_id = record.get("assigned_user_id")
        payload = getattr(self.storage, "absence_public_payload", None)
        if not user_id or not callable(payload):
            return None
        user = next(
            (
                item
                for item in self.storage.data.get("users", [])
                if isinstance(item, dict) and item.get("id") == user_id
            ),
            None,
        )
        return payload(user) if user is not None else None

    def _panel_revisions(self) -> tuple[int, dict]:
        getter = getattr(self.storage, "get_panel_sync_state", None)
        sync = getter() if callable(getter) else {}
        domains = sync.get("domain_revisions", {}) if isinstance(sync, dict) else {}
        return (
            int(sync.get("revision", 0)) if isinstance(sync, dict) else 0,
            domains if isinstance(domains, dict) else {},
        )

    def _revision_vector(self, record: dict) -> dict:
        global_revision, domains = self._panel_revisions()
        return {
            "global": global_revision,
            "alarm": self._revision,
            "incident": self._incident_revision,
            "notification": int(domains.get("notifications", 0)),
            "device_policy": max(
                int(record.get("security_epoch", 0)),
                int(record.get("device_policy_revision", 0)),
            ),
            "sensor_policy": self._sensor_policy_revision,
        }

    def _sensor_policy(self, record: dict) -> dict:
        profile = str(record.get("usage_profile") or "personal")
        return {
            "location_allowed": profile == "personal",
            "health_only": profile == "notification_only",
        }

    def _incident_context(
        self,
        record: dict,
        user: dict | None,
        state: str,
    ) -> dict | None:
        """Return the minimum display-safe context for the active incident."""
        if record.get("status") != "active" or state != "triggered":
            return None
        # A person must be assigned, except on an approved Alarm Panel: the
        # household at the wall needs to know where to look.
        approved_panel = (
            record.get("usage_profile") == "shared_alarm_interface"
            and not role_controls_paused(record)
        )
        if user is None and not approved_panel:
            return None
        initial = getattr(self.alarm, "_trigger_initial_sensor_data", None)
        occurred_at = getattr(self.alarm, "_trigger_started_at", None)
        if not isinstance(initial, dict) or occurred_at is None:
            return None
        # Only a real sensor is named. An SOS or duress source has no sensor ID,
        # and its label can say what it is on a screen an intruder may see.
        if not initial.get("sensor_id"):
            return None

        def safe_label(value: object) -> str | None:
            if not isinstance(value, str):
                return None
            value = value.strip()
            return value[:160] if value else None

        sensor_name = safe_label(
            initial.get("sensor_name") or initial.get("sensor")
        )
        if sensor_name is None:
            return None
        occurred_iso = (
            occurred_at.isoformat(timespec="seconds")
            if hasattr(occurred_at, "isoformat")
            else None
        )
        if not occurred_iso:
            return None
        return {
            "sensor_name": sensor_name,
            "zone_name": safe_label(
                initial.get("zone_name") or initial.get("zone")
            ),
            "occurred_at": occurred_iso,
        }

    def _current_incident_identity(
        self,
    ) -> tuple[str | None, str | None, str | None]:
        alarm_id = getattr(self.alarm, "_alarm_incident_id", None)
        try:
            runtime = self.storage.get_sos_runtime()
        except (AttributeError, TypeError, ValueError):
            runtime = {}
        active = isinstance(runtime, dict) and runtime.get("sos_active") is True
        sos_id = str(runtime.get("sos_incident_id") or "") if active else ""
        sos_state = str(runtime.get("sos_incident_state") or "") if active else ""
        return (
            str(alarm_id) if alarm_id else None,
            sos_id or None,
            sos_state or None,
        )

    def _sos_policy_requires_pin(self, action: str) -> bool:
        try:
            sos = self.storage.get_sos_config()
            notifications = self.storage.data.get("notifications", {})
            actionable = self.storage.ensure_notification_actionable_schema(
                notifications if isinstance(notifications, dict) else {}
            )
        except (AttributeError, TypeError, ValueError):
            return True
        settings = actionable.get("sos") if isinstance(actionable, dict) else {}
        settings = settings if isinstance(settings, dict) else {}
        policy = sos.get("incident_policy") if isinstance(sos, dict) else {}
        policy = policy if isinstance(policy, dict) else {}
        if action == "sos_acknowledge":
            configured = str(
                settings.get("acknowledge_policy") or "no_pin"
            ).strip().lower()
            return configured == "admin_pin" or bool(
                policy.get("acknowledge_requires_pin", False)
            )
        configured = str(
            settings.get("clear_policy") or "admin_pin"
        ).strip().lower()
        return configured != "trusted_device_no_pin" or bool(
            policy.get(
                "require_admin_pin_to_clear",
                sos.get("require_admin_to_clear", True),
            )
        )

    @staticmethod
    def is_approved_wall_panel(record: dict) -> bool:
        """An active shared alarm interface whose role the server approved.

        The role is approved either by an administrator or, during a phone's
        first setup, by the signed-in owner choosing it for their own phone.
        A later role change needs administrator approval. The wall panel
        still needs an alarm PIN for every disarm.
        """
        return (
            record.get("status") == "active"
            and record.get("usage_profile") == "shared_alarm_interface"
            and record.get("approved_usage_profile") == "shared_alarm_interface"
            and not role_controls_paused(record)
        )

    def _control_surface_requires_pin(self, record: dict) -> bool:
        return str(record.get("usage_profile") or "personal") == "shared_alarm_interface"
    def _sos_incident(
        self,
        record: dict,
        user: dict | None,
    ) -> dict | None:
        """Return only a visible, display-safe SOS incident.

        Duress is deliberately absent from this live surface. Its existing
        discreet notification and history policies remain the only presentation
        paths, preventing a shared or attacker-visible screen from revealing it.
        """
        if record.get("status") != "active" or (
            user is None and record.get("usage_profile") != "shared_alarm_interface"
        ):
            return None
        try:
            runtime = self.storage.get_sos_runtime()
            sos = self.storage.get_sos_config()
        except (AttributeError, TypeError, ValueError):
            return None
        if not isinstance(runtime, dict) or runtime.get("sos_active") is not True:
            return None
        profile = str(runtime.get("sos_profile") or "").strip().lower()
        behavior = str(runtime.get("sos_behavior") or "").strip().lower()
        if profile == "duress" or behavior in {"silent_duress", "silent_disarm"}:
            return None
        incident_id = str(runtime.get("sos_incident_id") or "").strip()
        created_at = str(runtime.get("sos_triggered_at") or "").strip()
        if not incident_id or len(incident_id) > 160 or not created_at:
            return None

        notifications = self.storage.data.get("notifications", {})
        try:
            actionable = self.storage.ensure_notification_actionable_schema(
                notifications if isinstance(notifications, dict) else {}
            )
        except (AttributeError, TypeError, ValueError):
            actionable = {}
        settings = actionable.get("sos") if isinstance(actionable, dict) else {}
        settings = settings if isinstance(settings, dict) else {}
        policy = sos.get("incident_policy") if isinstance(sos, dict) else {}
        policy = policy if isinstance(policy, dict) else {}
        acknowledged = bool(runtime.get("sos_acknowledged_at")) or (
            runtime.get("sos_incident_state") == "acknowledged"
        )
        usage_profile = str(record.get("usage_profile") or "personal")
        can_control = usage_profile in {"personal", "shared_alarm_interface"} and not role_controls_paused(record)
        actions: list[str] = []
        requires_pin: dict[str, bool] = {}

        acknowledge_policy = str(
            settings.get("acknowledge_policy") or "no_pin"
        ).strip().lower()
        if acknowledge_policy not in {"no_pin", "admin_pin", "disabled"}:
            acknowledge_policy = "no_pin"
        if (
            can_control
            and not acknowledged
            and settings.get("show_acknowledge", True) is not False
            and acknowledge_policy != "disabled"
        ):
            actions.append("sos_acknowledge")
            requires_pin["sos_acknowledge"] = bool(usage_profile == "shared_alarm_interface" and (
                acknowledge_policy == "admin_pin"
                or policy.get("acknowledge_requires_pin", False)
                or self._control_surface_requires_pin(record)
            ))

        clear_policy = str(
            settings.get("clear_policy") or "admin_pin"
        ).strip().lower()
        if clear_policy not in {
            "admin_pin",
            "trusted_device_no_pin",
            "disabled",
        }:
            clear_policy = "admin_pin"
        trusted = str(record.get("native_target_id") or "") in {
            str(value)
            for value in settings.get("trusted_clear_devices", [])
            if isinstance(value, str)
        }
        clear_available = clear_policy == "admin_pin" or (
            clear_policy == "trusted_device_no_pin" and trusted
        )
        if (
            can_control
            and settings.get("show_clear", True) is not False
            and clear_policy != "disabled"
            and clear_available
        ):
            actions.append("sos_clear")
            requires_pin["sos_clear"] = bool(usage_profile == "shared_alarm_interface" and (
                clear_policy != "trusted_device_no_pin"
                or policy.get(
                    "require_admin_pin_to_clear",
                    sos.get("require_admin_to_clear", True),
                )
                or self._control_surface_requires_pin(record)
            ))

        source = runtime.get("sos_trigger_source")
        source_label = None
        if isinstance(source, dict):
            source_label = (
                source.get("label")
                or source.get("source_name")
                or source.get("sensor_name")
            )
        elif isinstance(source, str):
            source_label = source
        if isinstance(source_label, str):
            source_label = source_label.strip()[:160] or None
        else:
            source_label = None
        return {
            "incident_id": incident_id,
            "state": "acknowledged" if acknowledged else "active",
            "created_at": created_at,
            "source_label": source_label,
            "supported_actions": actions,
            "action_requires_pin": requires_pin,
        }
    def _panel_siren_projection(self, record: dict, state: str) -> dict:
        approved = (record.get("status") == "active"
                    and record.get("usage_profile") == "shared_alarm_interface"
                    and not role_controls_paused(record))
        incident = getattr(self.alarm, "_alarm_incident_id", None)
        # Only the public alarm machine owns audible episodes. Standalone SOS,
        # hidden duress metadata, and notification delivery are never inputs.
        audible = (approved and state == "triggered" and isinstance(incident, str)
                   and 0 < len(incident.strip()) <= 160
                   # "Silence siren" quiets every panel for this incident.
                   and getattr(self.alarm, "_siren_silenced_incident", None) != incident)
        return {"schema_version": 1, "approved_panel": approved,
                "audible_alarm": audible, "episode_id": incident if audible else None}

    def _transition_timing(self, state: str,
                           request_received_at: datetime | None = None) -> dict | None:
        alarm = self.alarm
        deadline = getattr(alarm, "_deadline", None)
        if deadline is None or state not in ("arming", "pending"):
            return None
        import time
        sampled_at = datetime.now(timezone.utc)
        sampled_monotonic = time.monotonic()
        transition = getattr(alarm, "_transition", None)
        if state == "arming":
            if transition is None or getattr(transition, "status", "active") != "active":
                return None
            started = transition.started_at
            identity = transition.transition_id
            remaining = max(0.0, transition.deadline_monotonic - sampled_monotonic)
        else:
            entry = self.storage.data.get("entry_transition", {})
            if not isinstance(entry, dict) or not entry.get("started_at"):
                return None
            try:
                started = datetime.fromisoformat(entry["started_at"])
            except (TypeError, ValueError):
                return None
            identity = entry.get("transition_id")
            if not identity or started.tzinfo is None:
                return None
            remaining = max(0.0, (deadline - sampled_at).total_seconds())
        duration = (deadline - started).total_seconds()
        if duration <= 0:
            return None
        duration_ms = int(duration * 1000)
        remaining_ms = max(0, min(duration_ms, int(remaining * 1000)))
        return {"id": identity, "kind": "exit" if state == "arming" else "entry",
                "started_at": started.isoformat(), "deadline": deadline.isoformat(),
                "remaining_ms": remaining_ms,
                "sampled_at": sampled_at.isoformat(),
                **({"request_received_at": request_received_at.isoformat()}
                   if request_received_at is not None else {})}

    def _state_changed_at(self, alarm) -> str | None:
        """Return when Home Assistant last saw the alarm state value change."""
        entity_id = getattr(alarm, "entity_id", None)
        if not entity_id:
            return None
        try:
            state = self.hass.states.get(entity_id)
        except Exception:  # noqa: BLE001 - presentation hint only
            return None
        changed = getattr(state, "last_changed", None)
        if not isinstance(changed, datetime):
            return None
        return changed.astimezone(timezone.utc).isoformat(timespec="milliseconds")

    @staticmethod
    def _open_sensor_count(alarm, state: str) -> int:
        """Sensors still bypassed because they were open when the alarm armed."""
        if not (state.startswith("armed_") or state == "arming"):
            return 0
        bypass = getattr(alarm, "_open_sensor_bypass", None)
        try:
            rows = bypass() if callable(bypass) else []
        except Exception:  # noqa: BLE001 - a count must never break a snapshot
            return 0
        return min(len(rows), 99) if isinstance(rows, list) else 0

    def _snapshot(self, record: dict,
                  request_received_at: datetime | None = None) -> dict:
        from .mobile_reliable_commands import service_for as reliable_commands_for
        alarm = self.alarm
        user = self._assigned_user(record)
        status = record.get("status")
        usage_profile = record.get("usage_profile", "personal")
        can_operate = (

            status == "active"
            and not role_controls_paused(record)
            and (user is not None or usage_profile == "shared_alarm_interface")
            and usage_profile in {"personal", "shared_alarm_interface"}
        )
        state = str(getattr(alarm, "alarm_state", None) or "unavailable")
        modes = self.storage.data.get("modes", {})
        modes = modes if isinstance(modes, dict) else {}
        action_modes = (
            ("arm_home", "armed_home"),
            ("arm_away", "armed_away"),
            ("arm_night", "armed_night"),
            ("arm_vacation", "armed_vacation"),
            ("arm_custom_bypass", "armed_custom_bypass"),
        )

        def safe_mode_label(mode_key: str | None) -> str | None:
            mode = modes.get(mode_key) if mode_key else None
            value = mode.get("label") if isinstance(mode, dict) else None
            if not isinstance(value, str):
                return None
            value = value.strip()
            return value[:80] if value else None

        supported: list[str] = []
        action_labels: dict[str, str] = {}
        if can_operate:
            if state == STATE_DISARMED:
                for action, mode_key in action_modes:
                    mode = modes.get(mode_key)
                    if (
                        isinstance(mode, dict)
                        and mode.get("enabled", False)
                        and (usage_profile == "shared_alarm_interface" or user_can(user, "arm"))
                    ):
                        supported.append(action)
                        label = safe_mode_label(mode_key)
                        if label is not None:
                            action_labels[action] = label
            elif usage_profile == "shared_alarm_interface" or user_can(user, "disarm"):
                supported.append("disarm")
        sos_incident = self._sos_incident(record, user)
        if sos_incident is not None:
            for incident_action in sos_incident["supported_actions"]:
                # No label: the app shows its own translated one.
                supported.append(incident_action)
        requires_signed = usage_profile == "personal"
        requires_pin = usage_profile == "shared_alarm_interface"
        fast_key = record.get("widget_action_key")
        confirmed_key = record.get("widget_confirmed_action_key")
        fast_scope = [
            action
            for action in WIDGET_ACTIONS
            if usage_profile == "personal"
            and isinstance(fast_key, dict)
            and action in set(fast_key.get("allowed_actions") or ())
        ]
        confirmed_scope = [
            action
            for action in WIDGET_ACTIONS
            if usage_profile == "personal"
            and isinstance(confirmed_key, dict)
            and action in set(confirmed_key.get("allowed_actions") or ())
        ]
        deadline = getattr(alarm, "_deadline", None)
        # Present only when true, so every other phone's policy is unchanged.
        sos_button = {"sos_button_visible": True} if self._sos_button_visible(record) else {}
        # Likewise only while a scan request from the Users panel is waiting.
        registration = self._credential_registration_policy(record)
        return {
            "schema_version": PROTOCOL_VERSION,
            "profile_id": record["profile_id"],
            "server_generation": self.devices.server_generation,
            "alarm_revision": self._revision,
            "domain_revisions": self._revision_vector(record),
            "state": state,
            "mode": getattr(alarm, "_mode", None),
            "mode_label": safe_mode_label(getattr(alarm, "_mode", None)),
            "deadline": deadline.isoformat() if deadline else None,
            "open_sensor_count": self._open_sensor_count(alarm, state),
            "transition_timing": self._transition_timing(state, request_received_at),
            "clock_sync": (
                {"request_received_at": request_received_at.isoformat(),
                 "sampled_at": datetime.now(timezone.utc).isoformat()}
                if request_received_at is not None else None
            ),
            "incident_id": getattr(alarm, "_alarm_incident_id", None),
            "incident_context": self._incident_context(record, user, state),
            "sos_incident": sos_incident,
            "panel_siren": self._panel_siren_projection(record, state),
            "changed_by": getattr(alarm, "_changed_by", None),
            "observed_at": _now_iso(),
            "state_changed_at": self._state_changed_at(alarm),
            "supported_actions": supported,
            "action_labels": action_labels,
            "direct_commands": reliable_commands_for(self).capabilities(),
            "setup_complete": (
                record.get("mobile_setup_required") is not True
                or bool(record.get("mobile_setup_completed_at"))
            ),
            "device_policy": {
                "panel_access": {"visible": False, "mode": "disabled"},
                "profile": usage_profile,
                "device_status": status,
                "security_epoch": int(record.get("security_epoch", 0)),
                "controls_paused": role_controls_paused(record),
                "assigned_user_id": record.get("assigned_user_id"),
                # This phone's person is marked Absent: {since, until|null}.
                "absence": self._assigned_absence(record),
                "can_operate": can_operate,
                "requires_pin": requires_pin,
                "requires_signed_action": requires_signed,
                "pin_fallback_allowed": False,
                "trusted_unlocked_actions_enabled": bool(
                    record.get("trusted_unlocked_actions_enabled")
                    and isinstance(record.get("trusted_action_key"), dict)
                ),
                "trusted_action_key_registered": isinstance(
                    record.get("trusted_action_key"), dict
                ),
                "widget_fast_action_scope": fast_scope,
                "widget_confirmed_action_scope": confirmed_scope,
                "widget_policy_ready": bool(
                    fast_scope
                    or confirmed_scope
                    or (
                        status == "active"
                        and usage_profile in {"shared_alarm_interface", "notification_only"}
                    )
                ),
                **sos_button,
                **registration,
            },
        }

    def _credential_registration_policy(self, record: dict) -> dict:
        service = getattr(self, "_rubise_credential_registration", None)
        view = service.device_policy(record) if service is not None else None
        return {"credential_registration": view} if view else {}

    def publish_credential_registration(self, device_id: str) -> int:
        """Tell this panel's open subscriptions about its scan request now.

        Sent as its own event, not a snapshot, because no revision changes;
        ``credential_registration`` is null once the request is finished.
        """
        record = self.devices.data.get("devices", {}).get(str(device_id))
        if not isinstance(record, dict):
            return 0
        view = self._credential_registration_policy(record).get("credential_registration")
        delivered = 0
        for connection, subscriptions in tuple(self._subscriptions.items()):
            for subscription_id, subscription in tuple(subscriptions.items()):
                if str(subscription.get("device_id")) != str(device_id):
                    continue
                profile_id = str(subscription.get("profile_id"))
                try:
                    self._require_subscription_authority(connection, profile_id)
                    connection.send_event(subscription_id, {
                        "schema_version": PROTOCOL_VERSION,
                        "event_type": "credential_registration",
                        "profile_id": profile_id,
                        "credential_registration": copy.deepcopy(view),
                    })
                    delivered += 1
                except Exception:  # noqa: BLE001 - stale subscription
                    continue
        return delivered

    def _sos_button_visible(self, record: dict) -> bool:
        from .mobile_sos_raise import service_for as sos_raise_for

        return sos_raise_for(self).visible(record)

    def _cached_action_result(self, key, command_id, request_context):
        previous = self._ledger.get(key)
        if previous is None:
            return None
        if previous.get("command_id") != command_id or previous.get("request_context") != request_context:
            raise MobileProtocolError("idempotency_conflict")
        result = copy.deepcopy(previous["result"])
        if result.get("status") == "pending":
            result.update(status="outcome_unknown", reason="execution_interrupted")
        return result

    async def _remember(
        self, idempotency_key: str, command_id: str, result: dict, *, request_context=None
    ) -> None:
        context = request_context if request_context is not None else self._ledger.get(idempotency_key, {}).get("request_context")
        self._ledger[idempotency_key] = {
            "command_id": command_id,
            "result": copy.deepcopy(result),
            "updated_at": _now_iso(),
            "request_context": copy.deepcopy(context),
        }
        self._ledger.move_to_end(idempotency_key)
        while len(self._ledger) > MAX_IDEMPOTENCY_RECORDS:
            self._ledger.popitem(last=False)
        self.devices.data["idempotency"] = dict(self._ledger)
        # Replay reservations must survive a crash before alarm mutation.
        # A scheduled/coalesced write is not a durable execution claim.
        saved = await self.storage.save(
            emit_config_changed=False,
            changed_domains={"mobile_app"},
            change_source="mobile_protocol",
            operation="mobile_command_ledger",
        )
        if saved is False:
            raise MobileProtocolError("command_persistence_unavailable")

    def _result(self, command_id: str, status: str, reason: str | None) -> dict:
        result = {
            "id": command_id,
            "status": status,
            "alarm_revision": self._revision,
            "reason": reason,
        }
        if reason == "lockout_active":
            try:
                retry_after = self.storage.get_lockout_state().get("retry_after")
            except (AttributeError, TypeError, ValueError):
                retry_after = None
            if (
                isinstance(retry_after, int)
                and not isinstance(retry_after, bool)
                and retry_after > 0
            ):
                result["retry_after_seconds"] = min(86400, retry_after)
        return result

    def _send_domain_patch(
        self,
        connection: object,
        subscription_id: int,
        profile_id: str,
        *,
        domain: str,
        base_revision: int,
        revision: int,
        global_revision: int,
        data: dict,
    ) -> None:
        self._require_subscription_authority(connection, profile_id)
        connection.send_event(
            subscription_id,
            {
                "schema_version": PROTOCOL_VERSION,
                "schema": "rubise_mobile_patch_v1",
                "event_type": "patch",
                "patch": {
                    "schema_version": PROTOCOL_VERSION,
                    "domain": domain,
                    "operation": "replace",
                    "profile_id": profile_id,
                    "server_generation": self.devices.server_generation,
                    "base_revision": base_revision,
                    "revision": revision,
                    "global_revision": global_revision,
                    "data": copy.deepcopy(data),
                },
            },
        )

    def _send_authoritative_snapshot(
        self,
        connection: object,
        subscription_id: int,
        profile_id: str,
        ha_user_id: str,
    ) -> dict:
        """Replace coupled alarm/authorization state as one atomic projection.

        Device assignment, lifecycle, and usage-profile changes affect both
        ``device_policy`` and the top-level ``supported_actions`` catalog. A
        device-policy-only patch can therefore make a client look ready while
        retaining the empty action list from its pending-registration
        bootstrap. Full snapshots keep those fields on the same revision
        boundary.
        """
        self._require_subscription_authority(connection, profile_id)
        snapshot = self.bootstrap(profile_id, ha_user_id, connection=connection)
        connection.send_event(
            subscription_id,
            {
                "schema_version": PROTOCOL_VERSION,
                "schema": "rubise_mobile_snapshot_v1",
                "event_type": "snapshot",
                "snapshot": copy.deepcopy(snapshot),
            },
        )
        return snapshot

    @callback
    def _handle_alarm_update(self, _event: Any) -> None:
        event_payload = getattr(_event, "data", _event)
        event_payload = event_payload if isinstance(event_payload, dict) else {}
        if event_payload.get("reason") == "lockout_cleared":
            # Sent for every correct PIN. The alarm itself didn't change, so the
            # arm request that this PIN is for must not become out of date.
            return
        activity_invalidated = event_payload.get("reason") in {
            "sensor_activity",
            "state_changed",
            "command_result",
            "triggered",
        }
        self._revision += 1
        self.devices.data["alarm_revision"] = self._revision
        incident_id = getattr(self.alarm, "_alarm_incident_id", None)
        incident_identity = self._current_incident_identity()
        incident_changed = incident_identity != self._incident_identity
        if incident_changed:
            self._incident_identity = incident_identity
            self._incident_revision += 1
            self.devices.data["incident_revision"] = self._incident_revision
        global_revision, _domains = self._panel_revisions()
        for connection, subscriptions in tuple(self._subscriptions.items()):
            ha_user_id = str(getattr(getattr(connection, "user", None), "id", ""))
            for subscription_id, subscription in tuple(subscriptions.items()):
                profile_id = str(subscription["profile_id"])
                try:
                    self._require_subscription_authority(connection, profile_id)
                    snapshot = self.bootstrap(profile_id, ha_user_id, connection=connection)
                    connection.send_event(
                        subscription_id,
                        {
                            "schema_version": PROTOCOL_VERSION,
                            "schema": "rubise_mobile_patch_v1",
                            "event_type": "patch",
                            "patch": {
                                "schema_version": PROTOCOL_VERSION,
                                "domain": "alarm",
                                "operation": "replace",
                                "profile_id": profile_id,
                                "server_generation": self.devices.server_generation,
                                "base_revision": self._revision - 1,
                                "revision": self._revision,
                                "transition_timing": snapshot.get("transition_timing"),
                                # Beside ``data``: older apps reject unknown data keys.
                                "state_changed_at": snapshot.get("state_changed_at"),
                                "open_sensor_count": snapshot.get("open_sensor_count", 0),
                                "data": {
                                    key: copy.deepcopy(snapshot.get(key))
                                    for key in (
                                        "state",
                                        "mode",
                                        "mode_label",
                                        "deadline",
                                        "incident_id",
                                        "incident_context",
                                        "sos_incident",
                                        "panel_siren",
                                        "changed_by",
                                        "observed_at",
                                        "supported_actions",
                                        "action_labels",
                                        "device_policy",
                                    )
                                },
                            },
                        },
                    )
                    subscription["revisions"]["alarm"] = self._revision
                    if incident_changed:
                        base = self._incident_revision - 1
                        self._send_domain_patch(
                            connection,
                            subscription_id,
                            profile_id,
                            domain="incident",
                            base_revision=base,
                            revision=self._incident_revision,
                            global_revision=global_revision,
                            data={
                                "active": any(incident_identity[:2]),
                                "incident_id": incident_id,
                            },
                        )
                        subscription["revisions"]["incident"] = self._incident_revision
                except (MobileDeviceError, MobileProtocolError):
                    continue
        if activity_invalidated:
            self._queue_feed_invalidation({"activity"})
        self._queue_widget_projection_push(source="state_change")

    @callback
    def _handle_alarm_heartbeat(self, _event: Any) -> None:
        """Use the existing five-minute alarm heartbeat as widget recovery."""
        self._queue_widget_projection_push(source="heartbeat")

    def _queue_widget_projection_push(self, *, source: str = "state_change") -> None:
        """Coalesce widget updates for the apps' live connections.

        Widgets are updated only over the direct connection, never by cloud
        push; with the app closed the widget asks Home Assistant itself.
        """
        if self._tearing_down:
            return
        self._widget_projection_dirty = True
        if source == "state_change" or self._widget_projection_source != "state_change":
            self._widget_projection_source = source
        if (
            self._widget_projection_task is not None
            and not self._widget_projection_task.done()
        ):
            return

        async def _send() -> None:
            try:
                while self._widget_projection_dirty and not self._tearing_down:
                    self._widget_projection_dirty = False
                    source_for_batch = self._widget_projection_source
                    self._widget_projection_source = "heartbeat"
                    await asyncio.sleep(0.35)
                    targets = self.storage.data.get("notifications", {}).get("devices", {})
                    targets = targets if isinstance(targets, dict) else {}
                    for record in tuple(self.devices.data.get("devices", {}).values()):
                        widget_status = (
                            record.get("widget_status")
                            if isinstance(record, dict)
                            else None
                        )
                        configured_count = (
                            widget_status.get("configured_count")
                            if isinstance(widget_status, dict)
                            else None
                        )
                        if (
                            not isinstance(record, dict)
                            or record.get("status") != "active"
                            or record.get("usage_profile") not in {
                                "personal", "shared_alarm_interface", "notification_only"
                            }
                            or configured_count == 0
                        ):
                            continue
                        try:
                            target_id = self._mobile_notification_target(record)
                        except Exception:
                            _LOGGER.debug(
                                "RUBISE widget target resolution failed for profile %s",
                                str(record.get("profile_id") or "")[:32],
                            )
                            continue
                        target = targets.get(target_id) if target_id else None
                        if not isinstance(target, dict):
                            continue
                        try:
                            projection = self._widget_projection(
                                record,
                                source=source_for_batch,
                            )
                        except Exception:
                            _LOGGER.debug(
                                "RUBISE widget projection failed for profile %s",
                                str(record.get("profile_id") or "")[:32],
                            )
                            continue
                        envelope = {
                            "schema": "rubise_widget_projection_v1",
                            "profile_id": str(record.get("profile_id") or "")[:128],
                            "projection": projection,
                        }
                        for connection, subscriptions in tuple(self._subscriptions.items()):
                            for subscription_id, subscription in tuple(subscriptions.items()):
                                if (subscription.get("profile_id") != record.get("profile_id")
                                        or subscription.get("device_id") != record.get("device_id")):
                                    continue
                                try:
                                    self._require_subscription_authority(connection, record["profile_id"])
                                    connection.send_event(subscription_id, {
                                        "schema_version": PROTOCOL_VERSION, "event_type": "widget_projection",
                                        "profile_id": record["profile_id"], "envelope": envelope,
                                    })
                                except Exception:
                                    # Headless native status refresh remains available offline.
                                    continue
            finally:
                self._widget_projection_task = None

        creator = getattr(self.hass, "async_create_task", None)
        coroutine = _send()
        if callable(creator):
            self._widget_projection_task = creator(coroutine)
            return
        try:
            loop = asyncio.get_running_loop()
        except RuntimeError:
            # Some synchronous lifecycle callbacks and lightweight adapters do
            # not own an event loop. The next live state/action/refresh remains
            # authoritative, so dropping this refresh hint is safe.
            coroutine.close()
            return
        self._widget_projection_task = loop.create_task(coroutine)

    @callback
    def _handle_feed_invalidation(self, event: Any) -> None:
        payload = getattr(event, "data", event)
        payload = payload if isinstance(payload, dict) else {}
        feeds = {
            str(feed)
            for feed in payload.get("feeds", [])
            if str(feed) in {"activity", "notifications"}
        }
        self._queue_feed_invalidation(feeds)

    def _queue_feed_invalidation(self, feeds: set[str]) -> None:
        bounded = frozenset(
            feed for feed in feeds if feed in {"activity", "notifications"}
        )
        if not bounded or self._tearing_down:
            return

        try:
            running_loop = asyncio.get_running_loop()
        except RuntimeError:
            running_loop = None
        loop = self._event_loop
        if loop is None and running_loop is not None:
            # Unit callers and early setup calls may legitimately reach this
            # method before async_setup has stored the Home Assistant loop.
            loop = running_loop
            self._event_loop = loop
        if loop is None or loop.is_closed():
            return
        if running_loop is not loop:
            # Never construct a coroutine or touch asyncio tasks from an
            # executor callback. Marshal the complete operation back to HA's
            # event loop first.
            try:
                loop.call_soon_threadsafe(
                    self._queue_feed_invalidation_on_loop, bounded
                )
            except RuntimeError:
                # The integration can be unloaded between the closed-loop
                # check and the cross-thread callback submission.
                return
            return
        self._queue_feed_invalidation_on_loop(bounded)

    def _queue_feed_invalidation_on_loop(
        self, feeds: frozenset[str]
    ) -> None:
        """Coalesce and schedule invalidations on Home Assistant's loop."""
        if self._tearing_down:
            return
        self._pending_feed_invalidations.update(feeds)
        task = self._feed_invalidation_task
        if task is not None and not task.done():
            return

        async def _flush() -> None:
            try:
                await asyncio.sleep(0.2)
                while self._pending_feed_invalidations:
                    pending = sorted(self._pending_feed_invalidations)
                    self._pending_feed_invalidations.clear()
                    event = {
                        "schema_version": PROTOCOL_VERSION,
                        "schema": "rubise_mobile_feed_invalidation_v1",
                        "event_type": "feed_invalidated",
                        "feeds": pending,
                        "observed_at": _now_iso(),
                    }
                    for connection, subscriptions in tuple(
                        self._subscriptions.items()
                    ):
                        for subscription_id in tuple(subscriptions):
                            try:
                                profile_id = str(subscriptions[subscription_id]["profile_id"])
                                self._require_subscription_authority(connection, profile_id)
                                connection.send_event(
                                    subscription_id, copy.deepcopy(event)
                                )
                            except MobileProtocolError as error:
                                # The person was signed out, which the app was told, or is
                                # just changing a key. Neither is a fault.
                                _LOGGER.debug("RUBISE left a phone out of a feed update: %s", error)
                                break
                            except Exception:  # noqa: BLE001 - payload is not logged
                                _LOGGER.warning(
                                    "RUBISE mobile feed invalidation delivery failed for subscription %s",
                                    subscription_id,
                                    exc_info=True,
                                )
                    if self._pending_feed_invalidations:
                        await asyncio.sleep(0.2)
            finally:
                self._feed_invalidation_task = None

        creator = getattr(self.hass, "async_create_task", None)
        coroutine = _flush()
        self._feed_invalidation_task = (
            creator(coroutine)
            if callable(creator)
            else asyncio.create_task(coroutine)
        )

    @callback
    def _handle_config_update(self, event: Any) -> None:
        bridge = getattr(self, "_native_delivery_bridge", None)
        if bridge is not None and bridge.cloud is not None:
            bridge.cloud.state.changed.set()
        payload = getattr(event, "data", event)
        payload = payload if isinstance(payload, dict) else {}
        changed = {
            str(item) for item in payload.get("domains", []) if isinstance(item, str)
        }
        panel_access = getattr(self, "_rubise_panel_access", None)
        if panel_access is not None and changed & {"ui_panels", "users"}:
            panel_access.policy_changed()
        if payload.get("source") == "device_sensor_alerts" or "sensors" in changed:
            self._queue_feed_invalidation({"notifications"})
        if changed & {"sensors", "recipes"}:
            self._sensor_policy_revision += 1
            self.devices.data["sensor_policy_revision"] = self._sensor_policy_revision
        global_revision = int(payload.get("revision", 0))
        domain_revisions = payload.get("domain_revisions", {})
        domain_revisions = (
            domain_revisions if isinstance(domain_revisions, dict) else {}
        )
        for connection, subscriptions in tuple(self._subscriptions.items()):
            ha_user_id = str(getattr(getattr(connection, "user", None), "id", ""))
            for subscription_id, subscription in tuple(subscriptions.items()):
                profile_id = str(subscription["profile_id"])
                try:
                    record = self.devices.require_for_connection(
                        profile_id, ha_user_id
                    )
                    revisions = subscription["revisions"]
                    if "notifications" in changed:
                        revision = int(domain_revisions.get("notifications", 0))
                        if revision > int(revisions.get("notification", 0)):
                            self._send_domain_patch(
                                connection,
                                subscription_id,
                                profile_id,
                                domain="notification",
                                base_revision=revision - 1,
                                revision=revision,
                                global_revision=global_revision,
                                data={"invalidated": True},
                            )
                            revisions["notification"] = revision
                    if changed & {"sensors", "recipes"}:
                        revision = self._sensor_policy_revision
                        self._send_domain_patch(
                            connection,
                            subscription_id,
                            profile_id,
                            domain="sensor_policy",
                            base_revision=revision - 1,
                            revision=revision,
                            global_revision=global_revision,
                            data=self._sensor_policy(record),
                        )
                        revisions["sensor_policy"] = revision
                    device_revision = max(
                        int(record.get("security_epoch", 0)),
                        int(record.get("device_policy_revision", 0)),
                    )
                    # Turning SOS off is a config change the device revision
                    # does not see, and it must remove the button at once.
                    sos_button = self._sos_button_visible(record)
                    if (device_revision > int(revisions.get("device_policy", 0))
                            or sos_button != subscription.get("sos_button_visible", False)
                            or changed & {"ui_panels", "history", "system", "users"}):
                        snapshot = self._send_authoritative_snapshot(
                            connection,
                            subscription_id,
                            profile_id,
                            ha_user_id,
                        )
                        subscription["sos_button_visible"] = sos_button
                        revisions.clear()
                        revisions.update(snapshot["domain_revisions"])
                    revisions["global"] = max(
                        int(revisions.get("global", 0)), global_revision
                    )
                except (MobileDeviceError, MobileProtocolError):
                    continue
                except Exception:  # noqa: BLE001 - isolate stale subscribers
                    _LOGGER.warning(
                        "RUBISE mobile config update delivery failed for subscription %s",
                        subscription_id,
                        exc_info=True,
                    )
