from __future__ import annotations

import logging
from typing import Any

from homeassistant.util.dt import utcnow

from .const import (
    COMPAT_EVENT_PAIRING_FAILED,
    COMPAT_EVENT_PAIRING_FAILED_DUPLICATE,
    COMPAT_EVENT_PAIRING_STARTED,
    COMPAT_EVENT_PAIRING_SUCCEEDED,
    COMPAT_EVENT_RF_BURST,
    COMPAT_EVENT_RF_FRAME,
    COMPAT_EVENT_SENSOR,
    COMPAT_EVENT_SENSOR_LOW_BATTERY,
    EVENT_PAIRING_FAILED,
    EVENT_PAIRING_FAILED_DUPLICATE,
    EVENT_PAIRING_STARTED,
    EVENT_PAIRING_SUCCEEDED,
    EVENT_RF_BURST,
    EVENT_RF_FRAME,
    EVENT_SENSOR,
    EVENT_SENSOR_LOW_BATTERY,
    FORWARDED_COMPAT_MARKERS,
    SENSOR_TYPE_REMOTE,
)


_LOGGER = logging.getLogger(__name__)

_COMPAT_FORWARD_MAP = {
    EVENT_RF_BURST: COMPAT_EVENT_RF_BURST,
    EVENT_RF_FRAME: COMPAT_EVENT_RF_FRAME,
    EVENT_SENSOR: COMPAT_EVENT_SENSOR,
    EVENT_SENSOR_LOW_BATTERY: COMPAT_EVENT_SENSOR_LOW_BATTERY,
    EVENT_PAIRING_STARTED: COMPAT_EVENT_PAIRING_STARTED,
    EVENT_PAIRING_SUCCEEDED: COMPAT_EVENT_PAIRING_SUCCEEDED,
    EVENT_PAIRING_FAILED: COMPAT_EVENT_PAIRING_FAILED,
    EVENT_PAIRING_FAILED_DUPLICATE: COMPAT_EVENT_PAIRING_FAILED_DUPLICATE,
}


class RFBridgeNormalizedBridge:
    def __init__(self, manager) -> None:
        self.manager = manager
        self.hass = manager.hass
        self.storage = manager.storage

    async def async_process_integrated_sensor_event(self, data: dict[str, Any]) -> None:
        if not isinstance(data, dict):
            return
        normalized = self._normalize_sensor_payload(
            data,
            source_type="integrated_rf_bridge",
            source_integration="home_alarm",
            raw_event_type=EVENT_SENSOR,
            source_bridge=data.get("bridges") or [data.get("bridge") or data.get("device") or "integrated"],
        )
        if not normalized:
            return
        try:
            await self._dispatch_to_alarm(normalized)
        except Exception:
            _LOGGER.exception(
                "home_alarm: integrated RF runtime dispatch failed; ingress task contained"
            )

    async def async_process_integrated_low_battery(self, data: dict[str, Any]) -> None:
        await self._handle_low_battery(
            data,
            source_type="integrated_rf_bridge",
            source_integration="home_alarm",
            raw_event_type=EVENT_SENSOR_LOW_BATTERY,
        )

    async def async_clear_integrated_low_battery(self, sensor_id: str) -> None:
        """Drop a low-battery report once the sensor stopped sending the code."""

        entry = self.storage.data.get("sensor_stats", {}).get(sensor_id)
        metadata = entry.get("metadata") if isinstance(entry, dict) else None
        if not isinstance(metadata, dict) or "low_battery" not in metadata:
            return
        metadata.pop("low_battery", None)
        recorder = getattr(self.storage, "record_history_change", None)
        if callable(recorder):
            recorder(
                ("sensor_stats", sensor_id, "metadata", "low_battery"),
                operation="delete",
            )
        scheduler = getattr(self.storage, "schedule_save", None)
        if callable(scheduler):
            scheduler(
                emit_config_changed=False,
                operation="rf_low_battery_runtime",
                delay_seconds=0.25,
            )

    def maybe_forward_compat_event(self, event_type: str, payload: dict[str, Any]) -> None:
        if not self.storage.get_rf_bridge().get("emit_compat_events", False):
            return
        compat_event = _COMPAT_FORWARD_MAP.get(event_type)
        if not compat_event:
            return
        compat_payload = dict(payload or {})
        compat_payload.update(FORWARDED_COMPAT_MARKERS)
        self.hass.bus.async_fire(compat_event, compat_payload)

    async def _dispatch_to_alarm(self, normalized: dict[str, Any]) -> None:
        alarm_entity = self.hass.data.get("home_alarm", {}).get("alarm_entity")
        if not alarm_entity:
            _LOGGER.warning("home_alarm: RF Bridge event dropped because alarm entity is not ready")
            return
        await alarm_entity._process_normalized_sensor_event(normalized)

    async def _handle_low_battery(
        self,
        data: dict[str, Any] | None,
        *,
        source_type: str,
        source_integration: str,
        raw_event_type: str,
    ) -> None:
        data = dict(data or {})
        sensor_id = str(data.get("sensor_id") or "").strip()
        if not sensor_id:
            return
        sensor_name = data.get("sensor_name") or sensor_id
        sensor_type = data.get("sensor_type") or "unknown"
        stats = self.storage.data.setdefault("sensor_stats", {})
        entry = stats.get(sensor_id)
        if entry is None:
            return
        entry.setdefault("metadata", {})
        entry["metadata"]["low_battery"] = {
            "reported_at": data.get("first_seen") or utcnow().isoformat(timespec="seconds"),
            "battery_code": data.get("battery_code"),
            "source_type": source_type,
            "source_integration": source_integration,
            "raw_event_type": raw_event_type,
        }
        entry["sensor_name"] = sensor_name
        entry["sensor_type"] = sensor_type
        recorder = getattr(self.storage, "record_history_change", None)
        if callable(recorder):
            recorder(("sensor_stats", sensor_id, "metadata", "low_battery"))
            recorder(("sensor_stats", sensor_id, "sensor_name"))
            recorder(("sensor_stats", sensor_id, "sensor_type"))
        scheduler = getattr(self.storage, "schedule_save", None)
        if callable(scheduler):
            scheduler(
                emit_config_changed=False,
                operation="rf_low_battery_runtime",
                delay_seconds=0.25,
            )
        else:
            try:
                await self.storage.save(emit_config_changed=False)
            except Exception:
                _LOGGER.exception(
                    "home_alarm: optional RF low-battery persistence failed"
                )

    def _normalize_sensor_payload(
        self,
        data: dict[str, Any],
        *,
        source_type: str,
        source_integration: str,
        raw_event_type: str,
        source_bridge: Any,
    ) -> dict[str, Any] | None:
        sensor_id = str(data.get("sensor_id") or "").strip()
        if not sensor_id:
            return None
        sensor_type = str(data.get("sensor_type") or "unknown").strip() or "unknown"
        event_label = str(
            data.get("event")
            or data.get("state")
            or ("remote_press" if sensor_type == SENSOR_TYPE_REMOTE else "activity")
        )
        state = data.get("state")
        if sensor_type == SENSOR_TYPE_REMOTE:
            state = None
        alarm_entity = self.hass.data.get("home_alarm", {}).get("alarm_entity")
        return {
            "source_type": source_type,
            "source_integration": source_integration,
            "source_bridge": source_bridge,
            "raw_event_type": raw_event_type,
            "source_id": sensor_id,
            "sensor_id": sensor_id,
            "sensor_name": str(data.get("sensor_name") or sensor_id),
            "sensor_type": sensor_type,
            "event": event_label,
            "state": state,
            "alarm_state": data.get("alarm_state") or getattr(alarm_entity, "_mode", None),
            "entity_id": None,
            "ts": str(data.get("ts") or utcnow().isoformat(timespec="seconds")),
            "raw": dict(data),
        }
