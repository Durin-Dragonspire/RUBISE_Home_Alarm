"""MQTT learn mode: listen while the user triggers a sensor, then propose a binding.

Like RF guided pairing, the user presses Start, triggers the sensor (opens
the door), then produces the opposite state (closes it). The session
records what each device sent during that window and proposes the topic,
state field and values. It is in memory only, bounded, and never captures
sensitive topics or RUBISE's own output.
"""
from __future__ import annotations

import json
import time
from datetime import UTC, datetime
from typing import Any, Callable

try:
    from .mqtt_diagnostics import MAX_MQTT_PAYLOAD_BYTES, json_value_text, lookup_json_path, json_path_present
    from . import mqtt_presets as presets
except ImportError:  # Standalone tools and tests.
    from mqtt_diagnostics import MAX_MQTT_PAYLOAD_BYTES, json_value_text, lookup_json_path, json_path_present
    import mqtt_presets as presets

DEFAULT_LEARN_SECONDS = 120
MAX_LEARN_SECONDS = 300
MAX_CANDIDATES = 200
MAX_MESSAGES = 2000
MAX_VALUES_PER_FIELD = 8
MAX_RESULTS = 20
MAX_CODES_PER_TOPIC = 16
PREVIEW_CHARS = 160
_BOOLISH = {"true", "false", "on", "off", "open", "closed", "close", "1", "0", "online", "offline"}


def _decode(payload) -> str | None:
    raw = payload if isinstance(payload, bytes) else str(payload or "").encode("utf-8", errors="replace")
    if len(raw) > MAX_MQTT_PAYLOAD_BYTES:
        return None
    try:
        return raw.decode("utf-8").strip()
    except UnicodeDecodeError:
        return None


def _parse(text: str):
    if not text.startswith("{"):
        return None
    try:
        data = json.loads(text)
    except (json.JSONDecodeError, ValueError):
        return None
    return data if isinstance(data, dict) else None


def validate_learn_topic(topic: str | None) -> str:
    """A user-entered learn filter: wildcards allowed, but not the whole broker."""
    value = str(topic or "").strip()
    if not value or len(value) > 256 or "\x00" in value:
        raise ValueError("invalid_topic")
    levels = value.split("/")
    if levels[0] in {"#", "+"} and all(level in {"#", "+"} for level in levels):
        raise ValueError("topic_too_broad")
    if "#" in value and (levels[-1] != "#" or value.count("#") > 1):
        raise ValueError("invalid_topic")
    if any("+" in level and level != "+" for level in levels):
        raise ValueError("invalid_topic")
    return value


class MQTTLearnSession:
    """One bounded learn window."""

    def __init__(
        self,
        preset_id: str,
        *,
        base_topic: str | None = None,
        topic: str | None = None,
        duration_seconds: int = DEFAULT_LEARN_SECONDS,
        excluded: Callable[[str], bool] | None = None,
        clock: Callable[[], float] = time.monotonic,
    ):
        if presets.preset(preset_id) is None:
            raise ValueError("unknown_preset")
        if topic is not None and preset_id == "generic":
            topic = validate_learn_topic(topic)
        self.preset_id = preset_id
        self.base_topic = base_topic
        self.filters = presets.learn_topics(preset_id, base_topic=base_topic, topic=topic)
        self.duration = max(10, min(int(duration_seconds or DEFAULT_LEARN_SECONDS), MAX_LEARN_SECONDS))
        self._clock = clock
        self._excluded = excluded or (lambda _topic: False)
        self.started = clock()
        self.started_at = datetime.now(UTC).isoformat(timespec="seconds").replace("+00:00", "Z")
        self.stopped = False
        self.message_count = 0
        self.dropped = 0
        self.candidates: dict[str, dict[str, Any]] = {}
        self._codes_by_topic: dict[str, list[str]] = {}

    # ── recording ─────────────────────────────────────────────────────────
    def active(self) -> bool:
        return not self.stopped and self._clock() - self.started < self.duration

    def stop(self) -> None:
        self.stopped = True

    def observe(self, topic: str, payload, retained: bool = False) -> None:
        """Record one message. Never raises: learning must not disturb MQTT."""
        try:
            self._observe(str(topic or ""), payload, bool(retained))
        except Exception:  # noqa: BLE001
            self.dropped += 1

    def _observe(self, topic: str, payload, retained: bool) -> None:
        if not self.active() or not topic:
            return
        if self._excluded(topic) or presets.skip_topic(self.preset_id, topic, base_topic=self.base_topic):
            return
        if self.message_count >= MAX_MESSAGES:
            self.dropped += 1
            return
        text = _decode(payload)
        if text is None:
            self.dropped += 1
            return
        self.message_count += 1
        spec = presets.preset(self.preset_id) or {}
        parsed = _parse(text)
        if spec.get("payload_format") == "json" and parsed is None:
            return
        id_value = None
        if spec.get("kind") == "code":
            found = lookup_json_path(parsed or {}, spec["id_path"])
            if not json_path_present(found) or found in (None, ""):
                return
            id_value = json_value_text(found)[:128]
            key = f"{topic}#{id_value}"
        else:
            key = topic
        candidate = self.candidates.get(key)
        if candidate is None:
            if len(self.candidates) >= MAX_CANDIDATES:
                self.dropped += 1
                return
            candidate = {
                "key": key,
                "topic": topic,
                "id_value": id_value,
                "payload_format": "json" if parsed is not None else "text",
                "first_seen": self._elapsed(),
                "count": 0,
                "live_count": 0,
                "fields": {},
                "last_change": None,
                "transitions": 0,
                "health_source": None,
            }
            self.candidates[key] = candidate
        candidate["count"] += 1
        candidate["last_seen"] = self._elapsed()
        if not retained:
            candidate["live_count"] += 1
        candidate["preview"] = text[:PREVIEW_CHARS]
        if id_value is not None and not retained:
            codes = self._codes_by_topic.setdefault(topic, [])
            if id_value not in codes and len(codes) < MAX_CODES_PER_TOPIC:
                codes.append(id_value)
            candidate["last_change"] = self._elapsed()
        if parsed is not None:
            candidate["health_source"] = {
                key: True for key in presets.health_paths(self.preset_id, parsed)
            }
            fields = presets.flatten_fields(parsed)
        else:
            fields = {"": text[:64]}
        for path, value in fields.items():
            self._record_field(candidate, path, value, retained)

    def _record_field(self, candidate: dict, path: str, value: str, retained: bool) -> None:
        fields = candidate["fields"]
        record = fields.get(path)
        if record is None:
            if len(fields) >= 40:
                return
            record = {"baseline": None, "sequence": [], "values": []}
            fields[path] = record
        if value not in record["values"] and len(record["values"]) < MAX_VALUES_PER_FIELD * 2:
            record["values"].append(value)
        if retained:
            # A retained message is the state before the user did anything.
            if record["baseline"] is None:
                record["baseline"] = value
            return
        sequence = record["sequence"]
        if sequence and sequence[-1] == value:
            return
        if len(sequence) >= MAX_VALUES_PER_FIELD:
            return
        sequence.append(value)
        if path in presets.NOISY_FIELDS or path.rsplit(".", 1)[-1] in presets.NOISY_FIELDS:
            return
        candidate["last_change"] = self._elapsed()
        if len(sequence) > 1 or (record["baseline"] is not None and value != record["baseline"]):
            # The device went from one state to another while we listened.
            candidate["transitions"] += 1

    def _elapsed(self) -> float:
        return round(self._clock() - self.started, 3)

    # ── proposals ─────────────────────────────────────────────────────────
    def snapshot(self) -> dict:
        # Devices that changed state while listening first, newest first;
        # then devices that only spoke once; then quiet ones.
        ranked = sorted(
            self.candidates.values(),
            key=lambda item: (
                item["transitions"] > 0,
                item["last_change"] is not None,
                item["last_change"] or 0.0,
                item["live_count"],
            ),
            reverse=True,
        )
        return {
            "active": self.active(),
            "preset": self.preset_id,
            "filters": list(self.filters),
            "started_at": self.started_at,
            "duration_seconds": self.duration,
            "remaining_seconds": max(0, round(self.duration - (self._clock() - self.started))) if self.active() else 0,
            "message_count": self.message_count,
            "dropped": self.dropped,
            "candidate_count": len(self.candidates),
            "candidates": [self._public(candidate) for candidate in ranked[:MAX_RESULTS]],
        }

    def _public(self, candidate: dict) -> dict:
        proposal = self.proposal(candidate)
        return {
            "key": candidate["key"],
            "topic": candidate["topic"],
            "device": presets.device_name(self.preset_id, candidate["topic"], base_topic=self.base_topic),
            "id_value": candidate["id_value"],
            "payload_format": candidate["payload_format"],
            "count": candidate["count"],
            "live_count": candidate["live_count"],
            "changed": candidate["last_change"] is not None,
            "transitions": candidate["transitions"],
            "last_seen": candidate.get("last_seen"),
            "preview": candidate.get("preview", ""),
            "proposal": proposal,
        }

    def proposal(self, candidate: dict) -> dict | None:
        spec = presets.preset(self.preset_id) or {}
        common: dict[str, Any] = {
            "preset": self.preset_id,
            "topic": candidate["topic"],
            "payload_format": candidate["payload_format"],
            "availability": presets.availability_for(self.preset_id, candidate["topic"], base_topic=self.base_topic),
        }
        for key in (candidate.get("health_source") or {}):
            common[key] = (spec.get("health") or {}).get(key)
        if spec.get("kind") == "code":
            return self._code_proposal(candidate, spec, common)
        field, hint = self._state_field(candidate, spec)
        if field is None:
            return None
        record = candidate["fields"][field]
        if hint and hint.get("event_only"):
            active = [value for value in record["sequence"] or record["values"]][:MAX_VALUES_PER_FIELD]
            return {
                **common, "json_state_path": field or None, "sensor_type": hint.get("sensor_type", "remote"),
                "active_values": active, "inactive_values": [], "event_only": True, "confirmed": bool(active),
            }
        if hint and not spec.get("learn_polarity") and hint.get("active"):
            active, inactive = list(hint["active"]), list(hint.get("inactive") or [])
            sensor_type = hint.get("sensor_type")
        else:
            active, inactive = self._learned_polarity(record)
            sensor_type = (hint or {}).get("sensor_type")
            text_values = spec.get("text_values") or {}
            if field == "" and active and active[0] in text_values:
                sensor_type = text_values[active[0]][0]
                if text_values[active[0]][1] == "inactive":
                    active, inactive = inactive, active
        observed = record["sequence"]
        confirmed = bool(
            active and inactive
            and any(value in observed for value in active)
            and any(value in observed[self._first_index(observed, active) + 1:] for value in inactive)
        )
        proposal = {
            **common,
            "sensor_type": sensor_type,
            "active_values": active,
            "inactive_values": inactive,
            "confirmed": confirmed,
            "observed_values": list(record["values"])[:MAX_VALUES_PER_FIELD],
        }
        if candidate["payload_format"] == "json":
            proposal["json_state_path"] = field
        if (hint or {}).get("retrigger_seconds"):
            proposal["retrigger_seconds"] = hint["retrigger_seconds"]
        return proposal

    @staticmethod
    def _first_index(sequence: list[str], values: list[str]) -> int:
        return next((index for index, value in enumerate(sequence) if value in values), len(sequence))

    def _state_field(self, candidate: dict, spec: dict) -> tuple[str | None, dict | None]:
        fields = candidate["fields"]
        if candidate["payload_format"] == "text":
            return ("", spec.get("text_hint")) if "" in fields else (None, None)
        for name, hint in spec.get("fields", []):
            if name in fields:
                return name, hint
        quiet = [
            path for path, record in fields.items()
            if path not in presets.NOISY_FIELDS
            and path.rsplit(".", 1)[-1] not in presets.NOISY_FIELDS
            and len(set(record["values"])) <= 4
        ]
        changed = [
            path for path in quiet
            if len(set(fields[path]["sequence"])) > 1 or (fields[path]["baseline"] is not None and any(
                value != fields[path]["baseline"] for value in fields[path]["sequence"]
            ))
        ]
        if not changed:
            # Only one state seen so far: a yes/no-looking field is the best guess.
            changed = [
                path for path in quiet
                if fields[path]["sequence"]
                and all(value.lower() in _BOOLISH for value in fields[path]["values"])
            ]
        if not changed:
            return None, None
        changed.sort(key=lambda path: (
            not all(value.lower() in _BOOLISH for value in fields[path]["values"]),
            path.count("."),
        ))
        return changed[0], None

    @staticmethod
    def _learned_polarity(record: dict) -> tuple[list[str], list[str]]:
        """Active is what the sensor changed to first; inactive is where it was."""
        baseline = record["baseline"]
        sequence = record["sequence"]
        if baseline is not None:
            # A retained value is the resting state before the user acted.
            active = next((value for value in sequence if value != baseline), None)
            inactive = baseline if active is not None else None
        else:
            # Most devices do not retain: the first live value is the one the
            # user caused (the door opening), the next different one is rest.
            active = sequence[0] if sequence else None
            inactive = next((value for value in sequence[1:] if value != active), None)
        return ([active] if active is not None else []), ([inactive] if inactive is not None else [])

    def _code_proposal(self, candidate: dict, spec: dict, common: dict) -> dict:
        id_path = spec["id_path"]
        code = candidate["id_value"]
        codes = self._codes_by_topic.get(candidate["topic"], [])
        later = codes[codes.index(code) + 1:] if code in codes else []
        proposal = {
            **common,
            "json_state_path": id_path,
            "json_sensor_id_path": id_path,
            "match_sensor_id": code,
            "active_values": [code],
            "inactive_values": [],
            "event_only": True,
            "next_code": later[0] if later else None,
            "confirmed": True,
            "retrigger_seconds": spec.get("retrigger_seconds"),
            "auto_clear_seconds": spec.get("auto_clear_seconds"),
        }
        # rtl_433 devices often report their own state next to their ID.
        for field in spec.get("state_fields", []):
            record = candidate["fields"].get(field)
            if record and len(set(record["values"])) > 1:
                active, inactive = self._learned_polarity(record)
                proposal.update({
                    "json_state_path": field, "active_values": active, "inactive_values": inactive,
                    "event_only": False, "confirmed": bool(active and inactive),
                })
                break
        return proposal


def pair_codes(proposal: dict, closed_code: str) -> dict:
    """Combine an open code and a closed code into one door proposal."""
    open_code = str(proposal["match_sensor_id"])
    return {
        **proposal,
        "match_sensor_id": [open_code, str(closed_code)],
        "json_state_path": proposal["json_sensor_id_path"],
        "active_values": [open_code],
        "inactive_values": [str(closed_code)],
        "event_only": False,
        "auto_clear_seconds": None,
        "confirmed": True,
    }
