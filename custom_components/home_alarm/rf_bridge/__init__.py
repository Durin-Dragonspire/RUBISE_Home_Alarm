from __future__ import annotations

import asyncio
import logging
from dataclasses import dataclass, field
from typing import Any

from ..const import DOMAIN
from .bridge import RFBridgeNormalizedBridge
from .const import RUNTIME_KEY
from . import services as rf_services


_LOGGER = logging.getLogger(__name__)
RELOAD_INGRESS_WAIT_SEC = 10.0
_EXTERNAL_MANAGED_ORIGINS = {"rf_bridge", "rf_bridge_external"}


def _json_safe_value(value: Any) -> Any:
    if value is None or isinstance(value, (str, int, float, bool)):
        return value
    if isinstance(value, dict):
        return {str(key): _json_safe_value(item) for key, item in value.items()}
    if isinstance(value, (list, tuple, set)):
        return [_json_safe_value(item) for item in value]
    return str(value)


def _sanitize_pairing_ui(pairing_ui: dict[str, Any] | None) -> dict[str, Any]:
    if not isinstance(pairing_ui, dict):
        return {"active": False, "last_result": None}
    sanitized = {
        str(key): _json_safe_value(value)
        for key, value in pairing_ui.items()
        if key != "pending_result"
    }
    sanitized.setdefault("active", False)
    sanitized.setdefault("last_result", None)
    return sanitized


def _is_rubise_created_rf_bridge_entity_binding(binding: dict | None) -> bool:
    if not isinstance(binding, dict):
        return False
    if str(binding.get("kind") or "").strip().lower() != "ha_entity_state":
        return False
    cfg = binding.get("config", {}) or {}
    entity_id = str(cfg.get("entity_id") or "").strip().lower()
    if not entity_id.startswith("binary_sensor."):
        return False
    return (
        entity_id.startswith("binary_sensor.integrated_rf_bridge_")
        or entity_id.startswith("binary_sensor.rubise_home_alarm_")
        or entity_id.startswith("binary_sensor.rf_bridge_")
    )


class _RFBridgeStoreShim:
    """Tiny compatibility wrapper for ported RF Bridge code.

    Standalone RF Bridge expects a store object with async_save(data). Here we
    keep the API shape but delegate to Home Alarm's real storage layer.
    """

    def __init__(self, storage) -> None:
        self._storage = storage

    async def async_save(self, _data=None, *, emit_event: bool = True) -> None:
        save_rf = getattr(self._storage, "save_rf_configuration", None)
        if callable(save_rf):
            await save_rf(emit_event=emit_event)
            return
        await self._storage.save(
            emit_event=emit_event,
            changed_domains={"rf_bridge", "sensors"},
            change_source="rf_bridge_store_adapter",
            operation="rf_bridge_store_save",
        )


@dataclass
class IntegratedRFBridgeRuntime:
    manager: "HomeAlarmRFBridgeManager"
    data: dict
    pairing_manager: Any = None
    live_activity: dict[str, Any] = field(default_factory=dict)
    pairing_ui: dict[str, Any] = field(default_factory=dict)
    merge_debug: dict[str, Any] = field(default_factory=dict)
    pending_sensor_events: dict[str, Any] = field(default_factory=dict)
    # sensor_id -> recent learned activations [{device, codes, ts}], used to
    # recognise another bridge's copy of the same burst (learn once only).
    recent_activations: dict[str, list[dict[str, Any]]] = field(default_factory=dict)
    # Sends every event still waiting in the merge window.
    flush_pending_events: Any = None
    unsubs: list[Any] = field(default_factory=list)
    registered_services: set[str] = field(default_factory=set)
    tasks: set[Any] = field(default_factory=set)
    ingest_handler: Any = None
    persistence: Any = None
    active: bool = False


class HomeAlarmRFBridgeManager:
    def __init__(self, hass, storage) -> None:
        self.hass = hass
        self.storage = storage
        self.integrated_runtime: IntegratedRFBridgeRuntime | None = None
        self.bridge = RFBridgeNormalizedBridge(self)
        self._store_shim = _RFBridgeStoreShim(storage)
        self._started = False
        self._lifecycle_lock = asyncio.Lock()
        self._unloading = False

    async def async_setup(self) -> None:
        async with self._lifecycle_lock:
            self._unloading = False
            self._publish_shared_state()
            await self._async_reload_integrated_locked()
            self._started = True

    async def async_reload(self) -> None:
        async with self._lifecycle_lock:
            if self._unloading:
                return
            await self._async_reload_integrated_locked()

    async def async_reload_integrated(self) -> None:
        async with self._lifecycle_lock:
            if self._unloading:
                return
            await self._async_reload_integrated_locked()

    async def _async_reload_integrated_locked(self) -> None:
        if self.integrated_runtime:
            await rf_services.async_unload_integrated_runtime(self.hass, self.integrated_runtime)
            self.integrated_runtime = None
            self._publish_shared_state()

        if not self.storage.get_rf_bridge().get("enabled", False):
            return

        runtime = IntegratedRFBridgeRuntime(
            manager=self,
            data=self.storage.get_rf_bridge(),
            pairing_ui={
                "active": False,
                "started_at": None,
                "expires_at": None,
                "final_expires_at": None,
                "safety_window_sec": 0.0,
                "window_seconds": 30,
                "last_result": None,
            },
            merge_debug={
                "pending_merge_count": 0,
                "queued_event_count": 0,
                "flushed_event_count": 0,
            },
        )
        try:
            await rf_services.async_setup_integrated_runtime(self.hass, self, runtime)
        except Exception:
            await rf_services.async_unload_integrated_runtime(self.hass, runtime)
            raise
        runtime.active = True
        self.integrated_runtime = runtime
        self._publish_shared_state()

    async def async_unload(self) -> None:
        self._unloading = True
        async with self._lifecycle_lock:
            if self.integrated_runtime:
                await rf_services.async_unload_integrated_runtime(self.hass, self.integrated_runtime)
                self.integrated_runtime = None
            self._clear_shared_state()
            self._started = False

    def integrated_enabled(self) -> bool:
        return bool(self.storage.get_rf_bridge().get("enabled", False))

    def get_summary_payload(self) -> dict[str, Any]:
        config = self.storage.get_rf_bridge()
        runtime = self.integrated_runtime
        return {
            "enabled": bool(config.get("enabled", False)),
            "emit_compat_events": bool(config.get("emit_compat_events", False)),
            "create_binary_sensors": bool(config.get("create_binary_sensors", False)),
            "settings": dict(config.get("settings", {})),
            "paired_sensor_count": len(config.get("paired_sensors", {})),
            "stored_burst_count": len(config.get("bursts", [])),
            "integrated_runtime_active": bool(runtime and runtime.active),
            "listener_count": len(runtime.unsubs) if runtime else 0,
            "registered_service_count": len(runtime.registered_services) if runtime else 0,
            "active_background_task_count": int(
                bool(
                    runtime
                    and runtime.persistence
                    and runtime.persistence.scheduled_task
                    and not runtime.persistence.scheduled_task.done()
                )
            ),
            "pairing_status": _sanitize_pairing_ui(runtime.pairing_ui) if runtime else {"active": False},
            "merge_debug": dict(runtime.merge_debug) if runtime else {},
            "persistence": runtime.persistence.diagnostics() if runtime and runtime.persistence else {},
        }

    def ensure_integrated_runtime(self) -> IntegratedRFBridgeRuntime:
        runtime = self.integrated_runtime
        if not runtime or not runtime.active:
            raise RuntimeError("integrated_rf_bridge_disabled")
        return runtime

    async def async_handle_relay_ingress(self, device: dict, service_data: dict[str, Any]) -> bool:
        if (
            not (self.integrated_runtime and self.integrated_runtime.active)
            and self._lifecycle_lock.locked()
            and not self._unloading
        ):
            # A settings change is restarting the runtime; do not lose the burst.
            try:
                await asyncio.wait_for(self._lifecycle_lock.acquire(), RELOAD_INGRESS_WAIT_SEC)
            except asyncio.TimeoutError:
                pass
            else:
                self._lifecycle_lock.release()
        runtime = self.integrated_runtime
        if not runtime or not runtime.active or not callable(runtime.ingest_handler):
            raise ValueError("rf_bridge_disabled")
        payload_list = rf_services._normalize_ingest_payload(
            service_data.get("payload")
        )
        device_name = str(
            service_data.get("device")
            or service_data.get("bridge")
            or device.get("esphome_node_name")
            or device.get("managed_id")
            or "relay"
        ).strip() or "relay"
        await runtime.ingest_handler({"device": device_name, "frames": payload_list})
        return True

    def sync_rf_bridge_record_from_managed(self, sensor_id: str) -> bool:
        paired = self.storage.get_rf_bridge().get("paired_sensors", {})
        sensor = paired.get(sensor_id)
        if not isinstance(sensor, dict):
            return False
        managed = (
            self.storage.data
            .get("sensor_manager", {})
            .get("sensors", {})
            .get(sensor_id)
        )
        if not isinstance(managed, dict):
            return False
        managed_name = str(managed.get("sensor_name") or sensor_id).strip() or sensor_id
        managed_type = str(managed.get("sensor_type") or "unknown").strip().lower()
        mapped_type = {
            "door": "door",
            "contact": "door",
            "window": "door",
            "pir": "pir",
            "remote": "remote",
            "unknown": "unknown",
        }.get(managed_type, "unknown")
        changed = False
        if sensor.get("name") != managed_name:
            sensor["name"] = managed_name
            changed = True
        if sensor.get("type") != mapped_type:
            sensor["type"] = mapped_type
            changed = True
        return changed

    def delete_integrated_sensor(
        self,
        sensor_id: str,
        *,
        remove_from_zones: bool = True,
        clear_stats: bool = False,
        remove_from_heatmap: bool = False,
        clear_history: bool = False,
        expected_instance_id: str | None = None,
        expected_revision: int | None = None,
    ) -> dict | bool:
        sensor_id = str(sensor_id or "").strip()
        if not sensor_id:
            return False
        paired = self.storage.get_rf_bridge().get("paired_sensors", {})
        managed = (
            self.storage.data
            .get("sensor_manager", {})
            .get("sensors", {})
            .get(sensor_id)
        )
        if not isinstance(managed, dict):
            return False
        if expected_instance_id and managed.get("sensor_instance_id") != expected_instance_id:
            raise ValueError("sensor_instance_mismatch")
        if expected_revision is not None and int(managed.get("revision", 1)) != int(expected_revision):
            raise ValueError("stale_instance_revision")
        removed = paired.pop(sensor_id, None)
        runtime = self.integrated_runtime
        pairing_mgr = runtime.pairing_manager if runtime else None
        if pairing_mgr and hasattr(pairing_mgr, "_sensor_models"):
            try:
                pairing_mgr._sensor_models.pop(sensor_id, None)
            except Exception:  # noqa: BLE001
                _LOGGER.debug("home_alarm: failed to remove RF Bridge runtime model %s", sensor_id, exc_info=True)
        if isinstance(managed, dict) and managed.get("origin") == "integrated_rf_bridge":
            result = self.storage.delete_managed_sensor(
                sensor_id,
                remove_from_zones=remove_from_zones,
                clear_stats=clear_stats,
                remove_from_heatmap=remove_from_heatmap,
                clear_history=clear_history,
                expected_instance_id=expected_instance_id,
                expected_revision=expected_revision,
                expected_source="integrated_rf_bridge",
            )
            result["source_record_removed"] = removed is not None
            return result
        return removed is not None

    def prune_integrated_managed_sensors(self, keep_ids: set[str]) -> None:
        keep = {str(sensor_id).strip() for sensor_id in keep_ids if str(sensor_id).strip()}
        sensors = self.storage.data.get("sensor_manager", {}).get("sensors", {})
        stale_ids = [
            sensor_id
            for sensor_id, sensor in sensors.items()
            if isinstance(sensor, dict)
            and sensor.get("origin") == "integrated_rf_bridge"
            and sensor_id not in keep
        ]
        for sensor_id in stale_ids:
            self.storage.delete_managed_sensor(sensor_id)
        runtime = self.integrated_runtime
        pairing_mgr = runtime.pairing_manager if runtime else None
        if pairing_mgr and hasattr(pairing_mgr, "_sensor_models"):
            for sensor_id in list(getattr(pairing_mgr, "_sensor_models", {}).keys()):
                if sensor_id not in keep:
                    pairing_mgr._sensor_models.pop(sensor_id, None)

    def sync_managed_sensor(self, sensor_id: str, sensor_record: dict[str, Any]) -> None:
        sensor_name = str(sensor_record.get("name") or sensor_id)
        sensor_type = str(sensor_record.get("type") or "unknown")
        mapped_type = {
            "door": "door",
            "pir": "pir",
            "remote": "remote",
            "unknown": "unknown",
        }.get(sensor_type, "unknown")
        sensors = self.storage.data.setdefault("sensor_manager", {}).setdefault("sensors", {})
        binding = {"kind": "rf_bridge_event", "config": {"source": "integrated"}}
        if sensor_id not in sensors:
            self.storage.add_managed_sensor(
                sensor_id,
                sensor_name,
                mapped_type,
                enabled=True,
                bindings=[binding],
                origin="integrated_rf_bridge",
            )
            return

        managed = sensors[sensor_id]
        patch: dict[str, Any] = {
            "sensor_name": sensor_name,
            "sensor_type": mapped_type,
            "origin": "integrated_rf_bridge",
        }
        bindings = managed.get("bindings") if isinstance(managed.get("bindings"), list) else []
        non_rf_bindings = [
            b for b in bindings
            if not (
                (isinstance(b, dict) and b.get("kind") == "rf_bridge_event")
                or _is_rubise_created_rf_bridge_entity_binding(b)
            )
        ]
        binding["sensor_instance_id"] = managed.get("sensor_instance_id")
        patch["bindings"] = [*non_rf_bindings, binding]
        if any(managed.get(key) != value for key, value in patch.items()):
            self.storage.update_managed_sensor(sensor_id, patch)

    def _publish_shared_state(self) -> None:
        domain_data = self.hass.data.setdefault(DOMAIN, {})
        runtime = self.integrated_runtime
        domain_data[RUNTIME_KEY] = self
        domain_data["store"] = self._store_shim
        domain_data["data"] = self.storage.get_rf_bridge()
        domain_data["pairing_manager"] = runtime.pairing_manager if runtime else None
        domain_data["pairing_ui"] = runtime.pairing_ui if runtime else {"active": False, "last_result": None}
        domain_data["live_activity"] = runtime.live_activity if runtime else {}
        domain_data["merge_debug"] = runtime.merge_debug if runtime else {}

    def _clear_shared_state(self) -> None:
        domain_data = self.hass.data.get(DOMAIN, {})
        domain_data.pop(RUNTIME_KEY, None)
        domain_data.pop("store", None)
        domain_data.pop("data", None)
        domain_data.pop("pairing_manager", None)
        domain_data.pop("pairing_ui", None)
        domain_data.pop("live_activity", None)
        domain_data.pop("merge_debug", None)
