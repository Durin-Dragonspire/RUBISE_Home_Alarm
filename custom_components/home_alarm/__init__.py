import asyncio
import logging

from homeassistant.core import HomeAssistant
from homeassistant.config_entries import ConfigEntry
from homeassistant.components.http import StaticPathConfig
from homeassistant.components.frontend import async_remove_panel

from .const import DOMAIN
from .storage import AlarmStorage
from .api import async_register_api
from .mobile_api import async_register_mobile_api
from .mobile_device_manager import MobileDeviceManager
from .secure_notification_actions import secure_action_registry
from .mobile_protocol import MobileProtocolManager
from .profile_auth import ProfileAuthAuthority
from .panel import async_register_panel as async_register_native_panel
from .panel import remove_brand_icons
from .panel_history import async_register_history_panel_if_enabled
from .notifications import HomeAlarmNotificationManager
from .esphome_manager import ESPHomeManager
from .credential_manager import CredentialManager
from .rf_bridge import HomeAlarmRFBridgeManager
from .mqtt_manager import HomeAlarmMQTTManager
from .entity_renames import EntityRenameManager
from .escalation_manager import EscalationManager
from .system_backup_manager import SystemBackupManager
from .guided_test_manager import GuidedTestManager
from .camera_manager import CameraManager
from .system_health import get_system_health_registry
from .storage_transaction import storage_config_transaction

try:  # Lightweight unit tests may not provide Home Assistant's validation helpers.
    from homeassistant.helpers import config_validation as cv
except ImportError:  # pragma: no cover - exercised by isolated source tests
    cv = None

# RUBISE Home Alarm is set up from the UI only; YAML configuration is not read.
_config_entry_only = getattr(cv, "config_entry_only_config_schema", None)
CONFIG_SCHEMA = _config_entry_only(DOMAIN) if _config_entry_only else None

try:  # Lightweight unit tests may not provide Home Assistant's callback helper.
    from homeassistant.core import callback
except ImportError:  # pragma: no cover - exercised by isolated source tests
    def callback(func):
        setattr(func, "_hass_callback", True)
        return func

# homeassistant.const values; literal so stubbed test environments import cleanly.
EVENT_HOMEASSISTANT_STOP = "homeassistant_stop"
EVENT_HOMEASSISTANT_FINAL_WRITE = "homeassistant_final_write"


PLATFORMS: list[str] = ["alarm_control_panel", "binary_sensor"]

_STATIC_GUARD_KEY = "home_alarm_static_registered"
_CANCELLED_SETUP_KEY = "home_alarm_cancelled_setup_retried"
_LOGGER = logging.getLogger(__name__)


async def _async_setup_optional_manager(
    hass: HomeAssistant,
    domain_data: dict,
    key: str,
    manager,
    *,
    setup_method: str = "async_setup",
) -> bool:
    """Start a non-core subsystem without taking down the alarm runtime."""
    domain_data[key] = manager
    setup = getattr(manager, setup_method)
    try:
        await setup()
    except asyncio.CancelledError:
        raise
    except Exception as exc:  # noqa: BLE001 - deliberate subsystem boundary
        teardown = None
        for method_name in ("async_teardown", "async_unload"):
            candidate = getattr(manager, method_name, None)
            if callable(candidate):
                teardown = candidate
                break
        if teardown is not None:
            try:
                await teardown()
            except asyncio.CancelledError:
                raise
            except Exception:  # noqa: BLE001 - preserve setup failure
                _LOGGER.exception(
                    "home_alarm: optional subsystem cleanup failed subsystem=%s",
                    key,
                )
        domain_data.pop(key, None)
        domain_data.setdefault("startup_degraded_subsystems", {})[key] = {
            "reason": "setup_failed",
            "error_type": type(exc).__name__,
        }
        _LOGGER.exception(
            "home_alarm: optional subsystem startup failed subsystem=%s; "
            "core alarm remains available",
            key,
        )
        return False
    domain_data.setdefault("startup_degraded_subsystems", {}).pop(key, None)
    return True


async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    """RUBISE Home Alarm is config-entry only."""
    return True


async def _async_teardown_runtime(
    hass: HomeAssistant,
    entry: ConfigEntry,
    *,
    unload_platforms: bool,
    force_cleanup: bool = False,
) -> bool:
    """Best-effort teardown used by normal unload and failed setup rollback."""
    domain_data = hass.data.get(DOMAIN, {})
    pending_cancellation: asyncio.CancelledError | None = None
    platforms_ok = True
    if unload_platforms:
        # HA unloads a group concurrently. Keep the alarm running until the
        # auxiliary platform has agreed to unload.
        groups = (PLATFORMS,) if force_cleanup else (["binary_sensor"], ["alarm_control_panel"])
        for group in groups:
            try:
                group_ok = await hass.config_entries.async_unload_platforms(entry, group)
            except asyncio.CancelledError as err:
                pending_cancellation = pending_cancellation or err
                group_ok = False
                _LOGGER.info("home_alarm: platform teardown cancelled; continuing cleanup")
            except Exception:
                group_ok = False
                _LOGGER.exception("home_alarm: platform teardown failed platforms=%s", group)
            platforms_ok = platforms_ok and group_ok
            if group_ok:
                continue
            alarm = domain_data.get("alarm_entity")
            if not force_cleanup and pending_cancellation is None and not getattr(alarm, "_removed", False):
                if group == ["alarm_control_panel"]:
                    # Modern HA permits forwarding while the unload owner
                    # holds the lock in UNLOAD_IN_PROGRESS. Older versions
                    # can try to reacquire that lock while still LOADED.
                    entry_state = getattr(getattr(entry, "state", None), "value", "unload_in_progress")
                    if entry_state == "unload_in_progress":
                        try:
                            await hass.config_entries.async_forward_entry_setups(entry, ["binary_sensor"])
                        except Exception:
                            _LOGGER.exception("home_alarm: RF binary sensor platform could not be restored after failed unload")
                    else:
                        _LOGGER.warning("home_alarm: RF binary sensor platform needs a restart after failed unload")
                return False

    callbacks = domain_data.pop("entry_cleanup_callbacks", [])
    rf_cleanup = domain_data.get("rf_binary_sensor_cleanup")
    if rf_cleanup is not None:
        callbacks.append(rf_cleanup)
    for cleanup in reversed(callbacks):
        try:
            cleanup()
        except Exception:
            _LOGGER.exception("home_alarm: entry callback cleanup failed")

    reconciliation = domain_data.get("resource_lifecycle_reconciliation")
    reconciliation_task = reconciliation.get("task") if isinstance(reconciliation, dict) else None
    if reconciliation_task is not None and not reconciliation_task.done():
        reconciliation_task.cancel()
        try:
            await reconciliation_task
        except asyncio.CancelledError:
            pass
        except Exception:
            _LOGGER.exception("home_alarm: resource reconciliation failed during unload")
    for key, method_name in (
        ("system_health_registry", "async_shutdown"),
        ("system_backup_manager", "async_unload"),
        ("guided_test_manager", "async_unload"),
        ("absence_manager", "async_unload"),
        ("mobile_camera_media", "async_teardown"),
        ("camera_manager", "async_teardown"),
        ("credential_manager", "async_teardown"),
        ("esphome_manager", "async_teardown"),
        ("mqtt_manager", "async_unload"),
        ("smart_arm_triggers", "async_teardown"),
        ("recipe_engine", "async_teardown"),
        ("event_adapters", "async_teardown"),
        ("mobile_protocol_manager", "async_teardown"),
        ("profile_auth", "async_teardown"),
        ("mobile_device_manager", "async_teardown"),
        ("escalation_manager", "async_teardown"),
        ("notification_manager", "async_teardown"),
        ("rf_bridge_manager", "async_unload"),
    ):
        manager = domain_data.get(key)
        teardown = getattr(manager, method_name, None) if manager else None
        if not callable(teardown):
            continue
        try:
            await teardown()
        except asyncio.CancelledError as err:
            # Complete teardown of the remaining owners before preserving the
            # caller's cancellation. A reload task disappearing halfway
            # through cleanup must not strand listeners or services.
            pending_cancellation = pending_cancellation or err
            _LOGGER.info(
                "home_alarm: runtime teardown cancelled manager=%s; continuing cleanup",
                key,
            )
        except Exception:
            _LOGGER.exception(
                "home_alarm: runtime teardown failed manager=%s method=%s",
                key,
                method_name,
            )

    storage_ok = True
    storage = domain_data.get("storage")
    shutdown = getattr(storage, "async_shutdown", None) if storage else None
    if callable(shutdown):
        try:
            await shutdown()
        except asyncio.CancelledError as err:
            pending_cancellation = pending_cancellation or err
            _LOGGER.info("home_alarm: storage shutdown cancelled after runtime cleanup")
        except Exception:
            storage_ok = False
            _LOGGER.exception("home_alarm: storage shutdown failed")

    # Once teardown has started, the entry cannot serve requests even if the
    # final flush failed. Report failure to HA without advertising dead managers.
    hass.data.pop(DOMAIN, None)
    _remove_registered_panels(hass)
    if pending_cancellation is not None:
        raise pending_cancellation
    return platforms_ok and storage_ok


def _remove_registered_panels(hass: HomeAssistant) -> None:
    """Remove reloadable panels and their registration guards."""
    for panel_url, guard_key in (
        ("home-alarm", "home_alarm_native_panel_registered"),
        ("alarm-history", "home_alarm_history_panel_registered"),
    ):
        if not hass.data.get(guard_key):
            # Setup can fail before panel registration (for example during
            # storage admission). Asking Home Assistant to remove a panel we
            # never owned produces a misleading "Removing unknown panel"
            # warning and can interfere with another integration's panel.
            continue
        try:
            async_remove_panel(hass, panel_url)
        except Exception:
            _LOGGER.debug("home_alarm: panel was already absent url=%s", panel_url)
        hass.data.pop(guard_key, None)
    remove_brand_icons(hass)


def _register_entry_cleanup(hass: HomeAssistant, entry: ConfigEntry, remove) -> None:
    @callback
    def cleanup() -> None:
        nonlocal remove
        current, remove = remove, None
        if current is not None:
            current()

    hass.data[DOMAIN].setdefault("entry_cleanup_callbacks", []).append(cleanup)
    entry.async_on_unload(cleanup)


def _register_stop_flush(hass: HomeAssistant, entry: ConfigEntry, storage) -> None:
    """Write pending state promptly when Home Assistant stops.

    HA does not unload integrations on shutdown, so without these hooks a
    delayed background save made every shutdown stage wait for it.
    """
    bus = getattr(hass, "bus", None)
    on_unload = getattr(entry, "async_on_unload", None)
    if bus is None or not callable(on_unload):
        return

    @callback
    def _on_stop(_event) -> None:
        protocol = getattr(hass, "data", {}).get(DOMAIN, {}).get("mobile_protocol_manager")
        readiness = getattr(protocol, "_mobile_readiness", None)
        if readiness is not None:
            readiness.begin_stop()
        storage.begin_hass_stop()

    async def _on_final_write(_event) -> None:
        protocol = getattr(hass, "data", {}).get(DOMAIN, {}).get("mobile_protocol_manager")
        readiness = getattr(protocol, "_mobile_readiness", None)
        if readiness is not None:
            await readiness.close()
        await storage.async_shutdown()

    _register_entry_cleanup(hass, entry, bus.async_listen(EVENT_HOMEASSISTANT_STOP, _on_stop))
    _register_entry_cleanup(hass, entry, bus.async_listen(EVENT_HOMEASSISTANT_FINAL_WRITE, _on_final_write))


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up RUBISE Home Alarm from a config entry transactionally."""
    domain_data = hass.data.setdefault(DOMAIN, {})
    domain_data["config_entry"] = entry
    platforms_started = False
    # Entries created before the RUBISE rebrand keep the SPIKE title until
    # renamed here; a title the user chose is left alone.
    if getattr(entry, "title", None) == "SPIKE Home Alarm":
        hass.config_entries.async_update_entry(entry, title="RUBISE Home Alarm")
    # Installations set up before the safety notice was part of setup are
    # asked once through Repairs. This never limits the alarm.
    try:
        from . import legal_acceptance

        legal_acceptance.refresh_issue(hass, entry)
    except Exception:  # noqa: BLE001 - a notice must never stop the alarm loading
        _LOGGER.warning("RUBISE could not check the safety notice acceptance")

    try:
        entry_data = dict(getattr(entry, "data", {}) or {})
        initial_admin_pin_hash = str(
            entry_data.get("initial_admin_pin_hash") or ""
        ).strip()
        storage = (
            AlarmStorage(hass, initial_admin_pin_hash=initial_admin_pin_hash)
            if initial_admin_pin_hash
            else AlarmStorage(hass)
        )
        domain_data["storage"] = storage
        await storage.load()
        refresh_weak_pins = getattr(storage, "refresh_weak_pin_hash_issue", None)
        if callable(refresh_weak_pins):
            refresh_weak_pins()
        _register_stop_flush(hass, entry, storage)
        if initial_admin_pin_hash:
            updater = getattr(hass.config_entries, "async_update_entry", None)
            if callable(updater):
                entry_data.pop("initial_admin_pin_hash", None)
                updater(entry, data=entry_data)

        mobile_device_manager = MobileDeviceManager(hass, storage)
        domain_data["mobile_device_manager"] = mobile_device_manager
        profile_auth = ProfileAuthAuthority.for_hass(
            hass, storage, mobile_device_manager
        )
        await profile_auth.async_load()
        domain_data["profile_auth"] = profile_auth
        credential_manager = CredentialManager(hass, storage)
        domain_data["credential_manager"] = credential_manager
        backup_manager = SystemBackupManager(hass, storage)
        domain_data["system_backup_manager"] = backup_manager
        # Interrupted recovery is a mandatory startup admission gate. The
        # private-state owners above have no listeners yet, but are available
        # if rollback must restore their same-install recovery material.
        await backup_manager.async_setup()
        admit_cleanup = getattr(storage, "async_admit_history_cleanup", None)
        if callable(admit_cleanup):
            await admit_cleanup()
        try:
            await mobile_device_manager.async_migrate_profile_registration()
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001 - retry on the next setup
            _LOGGER.warning(
                "home_alarm: mobile profile registration migration remains pending "
                "error_type=%s",
                type(exc).__name__,
            )
            domain_data.setdefault("startup_degraded_subsystems", {})[
                "mobile_profile_registration_migration"
            ] = {
                "reason": "migration_pending",
                "error_type": type(exc).__name__,
            }
        await mobile_device_manager.async_setup()

        async def _on_ha_user_removed(event) -> None:
            user_id = str((getattr(event, "data", None) or {}).get("user_id") or "")
            if not user_id:
                return
            try:
                result = await mobile_device_manager.async_revoke_for_removed_ha_user(user_id)
                for device_id in result["device_ids"]:
                    await profile_auth.async_invalidate_device(device_id)
                registry = secure_action_registry(hass)
                for target_id in result["target_ids"]:
                    registry.invalidate_target(target_id)
            except asyncio.CancelledError:
                raise
            except Exception as exc:  # noqa: BLE001 - the admin can still revoke by hand
                _LOGGER.warning(
                    "home_alarm: could not revoke registrations of a removed Home Assistant user "
                    "error_type=%s",
                    type(exc).__name__,
                )

        user_bus = getattr(hass, "bus", None)
        if user_bus is not None:
            _register_entry_cleanup(hass, entry, user_bus.async_listen("user_removed", _on_ha_user_removed))

        entity_renames = EntityRenameManager(hass, storage, domain_data)
        if user_bus is not None:
            entity_renames.async_setup()
            _register_entry_cleanup(hass, entry, entity_renames.async_teardown)

        async with storage_config_transaction(storage):
            try:
                await profile_auth.async_project_config_audits()
            except Exception:
                _LOGGER.warning("Profile configuration audit projection remains pending")

        if not hass.data.get(_STATIC_GUARD_KEY):
            await hass.http.async_register_static_paths([
                StaticPathConfig(
                    "/home_alarm_static",
                    hass.config.path("custom_components/home_alarm/www"),
                    cache_headers=False,
                )
            ])
            hass.data[_STATIC_GUARD_KEY] = True

        await async_register_native_panel(
            hass,
            enabled=entry.options.get("show_config_panel", True),
        )
        await async_register_history_panel_if_enabled(hass, storage)
        await async_register_api(hass)
        await async_register_mobile_api(hass)

        # Mark before forwarding so a partially created platform is unloaded if
        # Home Assistant raises midway through platform setup.
        platforms_started = True
        await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)

        await _async_setup_optional_manager(
            hass,
            domain_data,
            "rf_bridge_manager",
            HomeAlarmRFBridgeManager(hass, storage),
        )
        await _async_setup_optional_manager(
            hass,
            domain_data,
            "notification_manager",
            HomeAlarmNotificationManager(hass, storage),
        )
        await _async_setup_optional_manager(
            hass,
            domain_data,
            "escalation_manager",
            EscalationManager(hass, storage),
        )

        from .user_absence import AbsenceManager
        await _async_setup_optional_manager(
            hass, domain_data, "absence_manager", AbsenceManager(hass, storage)
        )

        mobile_protocol_manager = MobileProtocolManager(
            hass,
            storage,
            mobile_device_manager,
        )
        await _async_setup_optional_manager(
            hass, domain_data, "mobile_protocol_manager", mobile_protocol_manager
        )

        from .mobile_delivery_bridge import service_for as native_delivery_for
        await _async_setup_optional_manager(
            hass, domain_data, "native_delivery_manager", native_delivery_for(mobile_protocol_manager)
        )

        mqtt_manager = HomeAlarmMQTTManager(
            hass,
            storage,
            domain_data.get("alarm_entity"),
        )
        await _async_setup_optional_manager(
            hass, domain_data, "mqtt_manager", mqtt_manager
        )

        esphome_manager = ESPHomeManager(hass, storage)
        await _async_setup_optional_manager(
            hass, domain_data, "esphome_manager", esphome_manager
        )

        await _async_setup_optional_manager(
            hass, domain_data, "credential_manager", credential_manager
        )

        guided_test_manager = GuidedTestManager(hass, storage)
        await _async_setup_optional_manager(
            hass, domain_data, "guided_test_manager", guided_test_manager
        )

        await _async_setup_optional_manager(
            hass, domain_data, "camera_manager",
            CameraManager(hass, storage, domain_data.get("alarm_entity")),
        )

        alarm = domain_data.get("alarm_entity")
        if alarm is not None:
            await alarm.async_finish_startup()

        # System Health is an optional observer. Register it after the alarm
        # runtime exists, but calculate its first snapshot in the background so
        # it can neither delay integration startup nor block alarm operations.
        try:
            await get_system_health_registry(hass).async_start(
                storage, wait_for_initial=False
            )
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001 - optional observer isolation
            # Listener registration and task creation are deliberately outside
            # the alarm's availability contract. A broken health observer must
            # not roll back a fully initialized alarm integration.
            _LOGGER.warning(
                "home_alarm: optional system health startup failed error_type=%s",
                type(exc).__name__,
            )
        if getattr(hass, "is_running", False):
            storage.start_history_merges()
        else:
            remove_merge_start = None

            @callback
            def _start_history_merges(_event):
                nonlocal remove_merge_start
                # HA removes one-shot listeners before invoking their callback.
                remove_merge_start = None
                if not storage._storage_shutting_down and not storage._hass_stopping:
                    storage.start_history_merges()

            @callback
            def _cancel_merge_start():
                nonlocal remove_merge_start
                remove = remove_merge_start
                remove_merge_start = None
                if remove is not None:
                    remove()

            remove_merge_start = hass.bus.async_listen_once("homeassistant_started", _start_history_merges)
            _register_entry_cleanup(hass, entry, _cancel_merge_start)
        hass.data.pop(_CANCELLED_SETUP_KEY, None)
        return True
    except BaseException as err:
        if isinstance(err, asyncio.CancelledError):
            _LOGGER.info("home_alarm: setup cancelled; rolling back partial runtime")
        else:
            _LOGGER.exception("home_alarm: setup failed; rolling back partial runtime")
        try:
            await _async_teardown_runtime(
                hass,
                entry,
                unload_platforms=platforms_started,
                force_cleanup=True,
            )
        finally:
            hass.data.pop(DOMAIN, None)
            _remove_registered_panels(hass)
            if isinstance(err, asyncio.CancelledError):
                _retry_cancelled_setup(hass, entry)
        raise


def _retry_cancelled_setup(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Set up again when a browser left before the setup it asked for finished.

    Home Assistant runs the first setup, and a manual reload, inside the web
    request and cancels it with the request. Without this the integration stays
    failed until someone reloads it. One retry, and none while stopping.
    """
    if not hass.is_running or hass.data.get(_CANCELLED_SETUP_KEY):
        return
    hass.data[_CANCELLED_SETUP_KEY] = True
    hass.config_entries.async_schedule_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload RUBISE Home Alarm."""
    return await _async_teardown_runtime(hass, entry, unload_platforms=True)
