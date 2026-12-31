"""Safe notification message template rendering for RUBISE Home Alarm."""

from __future__ import annotations

import copy
import logging
import re
import time
from datetime import datetime, timezone
from typing import Any
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

try:
    from .notification_i18n import (
        FALLBACK_NOTIFICATION_LANGUAGE,
        MESSAGES,
        format_absence_until,
        format_notification_duration,
        get_notification_label,
        get_notification_language,
        get_supported_language_ids,
        resolve_mode_label,
    )
except ImportError:  # pragma: no cover - local helper/test import path
    from notification_i18n import (  # type: ignore
        FALLBACK_NOTIFICATION_LANGUAGE,
        MESSAGES,
        format_absence_until,
        format_notification_duration,
        get_notification_label,
        get_notification_language,
        get_supported_language_ids,
        resolve_mode_label,
    )

try:
    from .notification_targets import normalize_notification_media_path
except ImportError:  # pragma: no cover - local helper/test import path
    from notification_targets import normalize_notification_media_path  # type: ignore

_LOGGER = logging.getLogger(__name__)

TEMPLATE_FIELDS = ("title", "message", "subtitle", "image")
ACTION_FIELDS = (
    "open",
    "silence",
    "open_rubise",
    "disarm",
    "disarm_with_pin",
    "acknowledge",
    "clear",
    "clear_with_pin",
    "arm",
)
FIELD_LIMITS = {
    "title": 120,
    "subtitle": 160,
    "message": 1000,
    "image": 512,
    "action": 32,
}

WARNING_REASON_IDS = {
    "missing_recommended_placeholder",
    "critical_terms_missing",
    "raw_duration_seconds",
    "raw_enum_placeholder",
}

_PLACEHOLDER_RE = re.compile(r"(?<!\{)\{([A-Za-z_][A-Za-z0-9_]*)\}(?!\})")
_BLOCKED_SYNTAX_RE = re.compile(r"(\$\{|{{|}}|\||\(|\)|\[|\]|;)")
# A field is only ever {name}: no format spec, conversion or attribute access.
_NON_PLAIN_FIELD_RE = re.compile(r"\{[^{}]*[^A-Za-z0-9_{}][^{}]*\}")
_RAW_SECONDS_RE = re.compile(r"\{(duration|remaining_seconds)\}\s*s\b", re.I)
_FALLBACK_LOG_CACHE: dict[tuple[str, str, str, str], float] = {}
_FALLBACK_LOG_COOLDOWN_SECONDS = 300

SENSITIVE_PLACEHOLDERS = {
    "pin",
    "code",
    "raw_pin",
    "sos_pin",
    "duress_pin",
    "rfid_uid",
    "raw_credential",
    "credential_secret",
}

COMMON_PLACEHOLDERS = {
    "alarm_state",
    "armed_mode",
    "sensor",
    "sensor_id",
    "sensor_name",
    "sensor_type",
    "zone",
    "zone_name",
    "user_name",
    "severity",
    "time",
    "date",
    "remaining_seconds",
    "remaining_text",
    "incident_id",
    "incident_type",
    "rule_name",
    "schedule_name",
    "duration",
    "duration_text",
    "lockout_text",
    "days",
    "mode",
    "trigger",
    "source",
    "state",
    "action",
    "result",
    "reason",
    "device_name",
    "profile_name",
    "departure_entity_name",
    "departure_actor",
    "departure_actor_name",
    "departure_actor_type",
    "departure_person",
    "departure_person_name",
    "departure_device",
    "departure_device_name",
    "departure_trigger_entity",
    "departure_trigger_entity_id",
    "departure_profile",
    "departure_profile_name",
    "departure_subjects",
    "departure_subject_count",
    "departure_action_type",
    "departure_trigger_policy",
    "departure_episode_id",
    "home_zone",
    "person",
    "device",
    "tracker",
    "target_action",
    "requested_mode",
    "current_mode",
    "mode_label",
}

PHONE_DEPARTURE_PLACEHOLDERS = {
    "profile_name", "departure_entity_name", "departure_actor", "departure_actor_name",
    "departure_actor_type", "departure_person", "departure_person_name", "departure_device",
    "departure_device_name", "departure_trigger_entity", "departure_trigger_entity_id",
    "departure_profile", "departure_profile_name", "departure_subjects",
    "departure_subject_count", "departure_action_type", "departure_trigger_policy",
    "departure_episode_id", "home_zone", "person", "device", "tracker", "mode_label",
    "requested_mode", "current_mode", "reason", "device_name", "source", "time", "date",
}

# Absence notices go to the absent person's own phones. {absence_until_text}
# is the whole "until ..." phrase in the device language, or an open-ended one.
ABSENCE_NOTICE_PLACEHOLDERS = {"absence_until_text", "user_name", "source", "time", "date"}

# Tells administrators that someone used a tag. {tag_source} is the person and
# the place, as far as they are known.
TAG_NOTICE_PLACEHOLDERS = {"tag_name", "tag_source", "user_name", "device_name", "time", "date"}

_DEPARTURE_ACTOR_FALLBACKS = {
    "en": "the tracked device",
    "fr": "l'appareil suivi",
    "pt-PT": "o dispositivo monitorizado",
    "pt-BR": "o dispositivo monitorado",
    "es": "el dispositivo rastreado",
    "it": "il dispositivo monitorato",
    "de": "das verfolgte Gerät",
    "nl": "het gevolgde apparaat",
    "ru": "отслеживаемое устройство",
    "ja": "追跡中のデバイス",
    "pl": "śledzone urządzenie",
    "cs": "sledované zařízení",
    "ro": "dispozitivul urmărit",
    "uk": "відстежуваний пристрій",
    "tr": "izlenen cihaz",
    "el": "η συσκευή που παρακολουθείται",
    "sv": "den spårade enheten",
    "nb": "den sporede enheten",
    "da": "den sporede enhed",
    "fi": "seurattu laite",
    "hu": "a követett eszköz",
    "sk": "sledované zariadenie",
    "sl": "sledena naprava",
    "hr": "praćeni uređaj",
    "sr": "праћени уређај",
    "zh-Hans": "被追踪的设备",
    "zh-Hant": "被追蹤的裝置",
    "ko": "추적 중인 기기",
    "id": "perangkat yang dilacak",
}
# How each language joins the people who left: (separator, last separator).
_DEPARTURE_LIST_JOINERS = {
    "en": (", ", " and "), "fr": (", ", " et "), "es": (", ", " y "), "pt-PT": (", ", " e "),
    "pt-BR": (", ", " e "), "it": (", ", " e "), "de": (", ", " und "), "nl": (", ", " en "),
    "ru": (", ", " и "), "ja": ("、", "、"), "pl": (", ", " i "), "cs": (", ", " a "),
    "ro": (", ", " și "), "uk": (", ", " і "), "tr": (", ", " ve "), "el": (", ", " και "),
    "sv": (", ", " och "), "nb": (", ", " og "), "da": (", ", " og "), "fi": (", ", " ja "),
    "hu": (", ", " és "), "sk": (", ", " a "), "sl": (", ", " in "), "hr": (", ", " i "),
    "sr": (", ", " i "), "zh-Hans": ("、", "和"), "zh-Hant": ("、", "和"), "ko": (", ", ", "),
    "id": (", ", " dan "), "x-orcish": (", ", " an' "), "x-uwu": (", ", " and "),
    "x-medieval-peasant": (", ", " and "), "x-galactic-wise": (", ", " and "),
    "x-shakespearean": (", ", " and "), "x-pirate": (", ", " an' "), "x-caveman": (", ", " and "),
    "x-pig-latin": (", ", " andway "),
}
RECEIPT_POLICY_VALUES = ("inherit", "request", "disabled")

LABEL_PLACEHOLDERS = {
    "alarm_state_label",
    "armed_mode_label",
    "mode_label",
    "sensor_type_label",
    "severity_label",
    "incident_type_label",
    "source_label",
    "state_label",
    "action_label",
    "result_label",
    "reason_label",
}

RAW_ENUM_PLACEHOLDER_REPLACEMENTS = {
    "alarm_state": "alarm_state_label",
    "armed_mode": "armed_mode_label",
    "mode": "mode_label",
    "sensor_type": "sensor_type_label",
    "severity": "severity_label",
    "incident_type": "incident_type_label",
    "source": "source_label",
    "state": "state_label",
    "action": "action_label",
    "result": "result_label",
    "reason": "reason_label",
}

COMMON_PLACEHOLDERS |= LABEL_PLACEHOLDERS

EVENT_DEFINITIONS: dict[str, dict[str, Any]] = {
    "alarm_triggered": {
        "label_key": "notifications.messageEvents.alarmTriggered",
        "base_event": "alarm_triggered",
        "active": True,
        "required": ["alarm_state"],
        "optional": ["sensor_name", "sensor_id", "sensor_type", "zone_name", "armed_mode", "time", "date"],
        "critical_terms": ["alarm", "trigger"],
    },
    "alarm_triggered_actionable": {
        "label_key": "notifications.messageEvents.alarmTriggeredActionable",
        "base_event": "alarm_triggered",
        "active": True,
        "required": ["alarm_state"],
        "optional": ["sensor_name", "sensor_id", "sensor_type", "zone_name", "armed_mode", "time", "date"],
        "critical_terms": ["alarm", "trigger"],
    },
    "alarm_disarmed": {
        "label_key": "notifications.messageEvents.alarmDisarmed",
        "base_event": "alarm_disarmed",
        "active": True,
        "required": [],
        "optional": ["user_name", "time", "date"],
    },
    "alarm_armed": {
        "label_key": "notifications.messageEvents.alarmArmed",
        "base_event": "alarm_armed",
        "active": True,
        "required": [],
        "optional": ["armed_mode", "user_name", "time", "date"],
    },
    "alarm_armed_home": {
        "label_key": "notifications.messageEvents.alarmArmedHome",
        "base_event": "alarm_armed",
        "active": True,
        "required": [],
        "optional": ["armed_mode", "user_name", "time", "date"],
    },
    "alarm_armed_away": {
        "label_key": "notifications.messageEvents.alarmArmedAway",
        "base_event": "alarm_armed",
        "active": True,
        "required": [],
        "optional": ["armed_mode", "user_name", "time", "date"],
    },
    "alarm_armed_night": {
        "label_key": "notifications.messageEvents.alarmArmedNight",
        "base_event": "alarm_armed",
        "active": True,
        "required": [],
        "optional": ["armed_mode", "user_name", "time", "date"],
    },
    "alarm_armed_vacation": {
        "label_key": "notifications.messageEvents.alarmArmedVacation",
        "base_event": "alarm_armed",
        "active": True,
        "required": [],
        "optional": ["armed_mode", "user_name", "time", "date"],
    },
    "alarm_armed_custom_bypass": {
        "label_key": "notifications.messageEvents.alarmArmedCustomBypass",
        "base_event": "alarm_armed",
        "active": True,
        "required": [],
        "optional": ["armed_mode", "user_name", "time", "date"],
    },
    "armed_with_open_sensors": {
        "label_key": "notifications.messageEvents.armedWithOpenSensors",
        "base_event": "armed_with_open_sensors",
        "active": True,
        "required": [],
        "optional": ["sensor_name", "armed_mode", "time", "date"],
    },
    "alarm_pending": {
        "label_key": "notifications.messageEvents.alarmPending",
        "base_event": "alarm_armed",
        "active": False,
        "required": [],
        "optional": ["armed_mode", "remaining_seconds", "time", "date"],
    },
    "entry_delay": {
        "label_key": "notifications.messageEvents.entryDelay",
        "base_event": "alarm_triggered",
        "active": False,
        "required": [],
        "optional": ["sensor_name", "zone_name", "remaining_seconds", "time", "date"],
    },
    "entry_delay_started": {
        "label_key": "notifications.messageEvents.entryDelayStarted",
        "base_event": "entry_delay_started",
        "active": True,
        "required": [],
        "optional": [
            "alarm_state",
            "armed_mode",
            "sensor_name",
            "sensor_id",
            "sensor_type",
            "zone_name",
            "remaining_seconds",
            "time",
            "date",
        ],
    },
    "entry_delay_started_actionable": {
        "label_key": "notifications.messageEvents.entryDelayStartedActionable",
        "base_event": "entry_delay_started",
        "active": True,
        "required": [],
        "optional": [
            "alarm_state",
            "armed_mode",
            "sensor_name",
            "sensor_id",
            "sensor_type",
            "zone_name",
            "remaining_seconds",
            "time",
            "date",
        ],
    },
    "exit_delay": {
        "label_key": "notifications.messageEvents.exitDelay",
        "base_event": "alarm_armed",
        "active": False,
        "required": [],
        "optional": ["armed_mode", "remaining_seconds", "time", "date"],
    },
    "invalid_pin": {
        "label_key": "notifications.messageEvents.invalidPin",
        "base_event": "failed_pin",
        "active": True,
        "required": [],
        "optional": ["user_name", "source", "time", "date"],
    },
    "failed_pin": {
        "label_key": "notifications.messageEvents.failedPin",
        "base_event": "failed_pin",
        "active": True,
        "required": [],
        "optional": ["user_name", "source", "time", "date"],
    },
    "pin_lockout": {
        "label_key": "notifications.messageEvents.pinLockout",
        "base_event": "locked_out",
        "active": True,
        "required": [],
        "optional": ["duration", "remaining_seconds", "time", "date"],
    },
    "locked_out": {
        "label_key": "notifications.messageEvents.lockedOut",
        "base_event": "locked_out",
        "active": True,
        "required": [],
        "optional": ["duration", "remaining_seconds", "time", "date"],
    },
    "sensor_alert": {
        "label_key": "notifications.messageEvents.sensorAlert",
        "base_event": "sensor_alert",
        "active": True,
        "required": ["rule_name"],
        "optional": ["sensor_name", "sensor_type", "zone_name", "severity", "time", "date"],
    },
    "zone_alert": {
        "label_key": "notifications.messageEvents.zoneAlert",
        "base_event": "sensor_alert",
        "active": True,
        "required": ["rule_name"],
        "optional": ["sensor_name", "sensor_type", "zone_name", "severity", "time", "date"],
    },
    "sos_incident_created": {
        "label_key": "notifications.messageEvents.sosIncidentCreated",
        "base_event": "sos_triggered",
        "active": True,
        "required": ["incident_id"],
        "optional": ["trigger", "source", "severity", "time", "date"],
        "critical_terms": ["sos", "emergency", "panic"],
    },
    "sos_incident_created_actionable": {
        "label_key": "notifications.messageEvents.sosIncidentCreatedActionable",
        "base_event": "sos_triggered",
        "active": True,
        "required": ["incident_id"],
        "optional": ["trigger", "source", "severity", "time", "date"],
        "critical_terms": ["sos", "emergency", "panic"],
    },
    "sos_incident_cleared": {
        "label_key": "notifications.messageEvents.sosIncidentCleared",
        "base_event": "sos_triggered",
        "active": False,
        "required": ["incident_id"],
        "optional": ["user_name", "time", "date"],
        "critical_terms": ["sos", "clear"],
    },
    "duress_incident_created": {
        "label_key": "notifications.messageEvents.duressIncidentCreated",
        "base_event": "sos_triggered",
        "active": True,
        "required": ["incident_id"],
        "optional": ["trigger", "source", "severity", "time", "date"],
        "critical_terms": ["duress", "emergency"],
    },
    "duress_incident_created_actionable": {
        "label_key": "notifications.messageEvents.duressIncidentCreatedActionable",
        "base_event": "sos_triggered",
        "active": True,
        "required": ["incident_id"],
        "optional": ["trigger", "source", "severity", "time", "date"],
        "critical_terms": ["duress", "emergency"],
    },
    "duress_incident_cleared": {
        "label_key": "notifications.messageEvents.duressIncidentCleared",
        "base_event": "sos_triggered",
        "active": False,
        "required": ["incident_id"],
        "optional": ["user_name", "time", "date"],
        "critical_terms": ["duress", "clear"],
    },
    "sos_triggered": {
        "label_key": "notifications.messageEvents.sosTriggered",
        "base_event": "sos_triggered",
        "active": True,
        "required": [],
        "optional": ["trigger", "source", "mode", "severity", "time", "date"],
        "critical_terms": ["sos", "duress", "emergency", "panic"],
    },
    "reminder_alarm_active": {
        "label_key": "notifications.messageEvents.reminderAlarmActive",
        "base_event": "alarm_still_active",
        "active": True,
        "required": [],
        "optional": ["sensor_name", "duration", "time", "date"],
        "critical_terms": ["alarm"],
    },
    "alarm_still_triggered_reminder": {
        "label_key": "notifications.messageEvents.alarmStillTriggeredReminder",
        "base_event": "alarm_still_active",
        "active": True,
        "required": [],
        "optional": ["alarm_state", "mode", "sensor", "sensor_name", "zone", "zone_name", "duration", "remaining_seconds", "time", "date", "severity", "source"],
        "critical_terms": ["alarm"],
    },
    "alarm_still_triggered_reminder_actionable": {
        "label_key": "notifications.messageEvents.alarmStillTriggeredReminderActionable",
        "base_event": "alarm_still_active",
        "active": True,
        "required": [],
        "optional": ["alarm_state", "mode", "sensor", "sensor_name", "zone", "zone_name", "duration", "remaining_seconds", "time", "date", "severity", "source"],
        "critical_terms": ["alarm"],
    },
    "alarm_still_active": {
        "label_key": "notifications.messageEvents.alarmStillActive",
        "base_event": "alarm_still_active",
        "active": True,
        "required": [],
        "optional": ["sensor_name", "duration", "time", "date"],
        "critical_terms": ["alarm"],
    },
    "alarm_escalation": {
        "label_key": "notifications.messageEvents.alarmEscalation",
        "base_event": "alarm_escalation",
        "active": True,
        "required": [],
        "optional": ["duration", "severity", "time", "date"],
        "critical_terms": ["alarm", "escalation"],
    },
    "sos_still_active_reminder": {
        "label_key": "notifications.messageEvents.sosStillActiveReminder",
        "base_event": "sos_triggered",
        "active": True,
        "required": ["incident_id"],
        "optional": ["source", "duration", "severity", "time", "date", "mode", "trigger"],
        "critical_terms": ["sos", "emergency"],
    },
    "sos_still_active_reminder_actionable": {
        "label_key": "notifications.messageEvents.sosStillActiveReminderActionable",
        "base_event": "sos_triggered",
        "active": True,
        "required": ["incident_id"],
        "optional": ["source", "duration", "severity", "time", "date", "mode", "trigger"],
        "critical_terms": ["sos", "emergency"],
    },
    "duress_still_active_reminder": {
        "label_key": "notifications.messageEvents.duressStillActiveReminder",
        "base_event": "sos_triggered",
        "active": True,
        "required": ["incident_id"],
        "optional": ["source", "duration", "severity", "time", "date", "mode", "trigger"],
        "critical_terms": ["duress", "emergency"],
    },
    "duress_still_active_reminder_actionable": {
        "label_key": "notifications.messageEvents.duressStillActiveReminderActionable",
        "base_event": "sos_triggered",
        "active": True,
        "required": ["incident_id"],
        "optional": ["source", "duration", "severity", "time", "date", "mode", "trigger"],
        "critical_terms": ["duress", "emergency"],
    },
    "sos_escalation": {
        "label_key": "notifications.messageEvents.sosEscalation",
        "base_event": "sos_escalation",
        "active": True,
        "required": [],
        "optional": ["incident_id", "trigger", "source", "severity", "duration", "time", "date"],
        "critical_terms": ["sos", "emergency", "escalation"],
    },
    "duress_escalation": {
        "label_key": "notifications.messageEvents.duressEscalation",
        "base_event": "duress_escalation",
        "active": True,
        "required": [],
        "optional": ["incident_id", "trigger", "source", "severity", "duration", "time", "date"],
        "critical_terms": ["duress", "emergency", "escalation"],
    },
    "reminder_sensor_open": {
        "label_key": "notifications.messageEvents.reminderSensorOpen",
        "base_event": "sensor_alert",
        "active": False,
        "required": [],
        "optional": ["sensor_name", "duration", "zone_name", "time", "date"],
    },
    "sensor_anomaly": {
        "label_key": "notifications.messageEvents.sensorAnomaly",
        "base_event": "sensor_anomaly",
        "active": True,
        "required": [],
        "optional": ["sensor_name", "days", "time", "date"],
    },
    # Sensor health (MQTT today): delivered through the Sensor anomaly rule.
    "sensor_offline": {
        "label_key": "notifications.messageEvents.sensorOffline",
        "base_event": "sensor_anomaly",
        "active": True,
        "required": [],
        "optional": ["sensor", "sensor_name", "time", "date"],
    },
    "sensor_battery_low": {
        "label_key": "notifications.messageEvents.sensorBatteryLow",
        "base_event": "sensor_anomaly",
        "active": True,
        "required": [],
        "optional": ["sensor", "sensor_name", "time", "date"],
    },
    "sensor_tamper": {
        "label_key": "notifications.messageEvents.sensorTamper",
        "base_event": "sensor_anomaly",
        "active": True,
        "required": [],
        "optional": ["sensor", "sensor_name", "time", "date"],
    },
    "rf_bridge_sensor_event": {
        "label_key": "notifications.messageEvents.rfBridgeSensorEvent",
        "base_event": "sensor_alert",
        "active": False,
        "required": [],
        "optional": ["sensor_name", "sensor_id", "sensor_type", "time", "date"],
    },
    "rf_bridge_warning": {
        "label_key": "notifications.messageEvents.rfBridgeWarning",
        "base_event": "sensor_anomaly",
        "active": False,
        "required": [],
        "optional": ["sensor_name", "sensor_id", "severity", "time", "date"],
    },
    "esphome_panel_command_result": {
        "label_key": "notifications.messageEvents.esphomePanelCommandResult",
        "base_event": "sensor_alert",
        "active": False,
        "required": [],
        "optional": ["source", "state", "severity", "time", "date"],
    },
    "vacation_schedule_run": {
        "label_key": "notifications.messageEvents.vacationScheduleRun",
        "base_event": "sensor_alert",
        "active": False,
        "required": ["schedule_name"],
        "optional": ["state", "severity", "time", "date"],
    },
    "alarm_scheduler_run": {
        "label_key": "notifications.messageEvents.alarmSchedulerRun",
        "base_event": "alarm_armed",
        "active": False,
        "required": ["schedule_name"],
        "optional": ["armed_mode", "state", "severity", "time", "date"],
    },
    "action_schedule_run": {
        "label_key": "notifications.messageEvents.actionScheduleRun",
        "base_event": "sensor_alert",
        "active": False,
        "required": ["schedule_name"],
        "optional": ["state", "severity", "time", "date"],
    },
    "phone_departure_quick_arm_prompt": {
        "label_key": "notifications.messageEvents.phoneDepartureQuickArmPrompt",
        "base_event": "phone_departure_quick_arm_prompt",
        "active": True,
        "required": [],
        "optional": sorted(PHONE_DEPARTURE_PLACEHOLDERS),
    },
    "smart_arm_confirmation": {
        "label_key": "notifications.messageEvents.smartArmConfirmation",
        "base_event": "smart_arm_confirmation",
        "active": True,
        "required": [],
        "optional": ["armed_mode", "mode_label", "rule_name", "sensor_name", "time", "date"],
    },
    "phone_departure_arm_success": {
        "label_key": "notifications.messageEvents.phoneDepartureArmSuccess",
        "base_event": "phone_departure_arm_success",
        "active": True,
        "required": [],
        "optional": sorted(PHONE_DEPARTURE_PLACEHOLDERS),
    },
    "phone_departure_arm_blocked": {
        "label_key": "notifications.messageEvents.phoneDepartureArmBlocked",
        "base_event": "phone_departure_arm_blocked",
        "active": True,
        "required": [],
        "optional": sorted(PHONE_DEPARTURE_PLACEHOLDERS),
    },
    "phone_departure_arm_failed": {
        "label_key": "notifications.messageEvents.phoneDepartureArmFailed",
        "base_event": "phone_departure_arm_failed",
        "active": True,
        "required": [],
        "optional": sorted(PHONE_DEPARTURE_PLACEHOLDERS),
    },
    "phone_departure_arm_skipped": {
        "label_key": "notifications.messageEvents.phoneDepartureArmSkipped",
        "base_event": "phone_departure_arm_skipped",
        "active": True,
        "required": [],
        "optional": sorted(PHONE_DEPARTURE_PLACEHOLDERS),
    },
    "arm_request_already_armed": {
        "label_key": "notifications.messageEvents.armRequestAlreadyArmed",
        "base_event": "phone_departure_arm_blocked",
        "active": False,
        "required": [],
        "optional": ["requested_mode", "current_mode", "source", "device_name", "time", "date"],
    },
    "notification_action_result": {
        "label_key": "notifications.messageEvents.notificationActionResult",
        "base_event": "alarm_disarmed",
        "active": False,
        "required": [],
        "optional": ["action", "result", "reason", "incident_type", "alarm_state", "device_name", "user_name", "source", "time", "date"],
    },
    "alarm_action_disarm_accepted": {
        "label_key": "notifications.messageEvents.alarmActionDisarmAccepted",
        "base_event": "notification_action_result",
        "active": False,
        "required": [],
        "optional": ["action", "result", "alarm_state", "device_name", "user_name", "time", "date", "source"],
    },
    "alarm_action_disarm_rejected": {
        "label_key": "notifications.messageEvents.alarmActionDisarmRejected",
        "base_event": "notification_action_result",
        "active": False,
        "required": [],
        "optional": ["action", "result", "reason", "alarm_state", "device_name", "time", "date", "source"],
    },
    "alarm_action_silence_accepted": {
        "label_key": "notifications.messageEvents.alarmActionSilenceAccepted",
        "base_event": "notification_action_result",
        "active": False,
        "required": [],
        "optional": ["action", "result", "alarm_state", "device_name", "user_name", "time", "date", "source"],
    },
    "alarm_action_silence_rejected": {
        "label_key": "notifications.messageEvents.alarmActionSilenceRejected",
        "base_event": "notification_action_result",
        "active": False,
        "required": [],
        "optional": ["action", "result", "reason", "alarm_state", "device_name", "time", "date", "source"],
    },
    "entry_delay_action_disarm_accepted": {
        "label_key": "notifications.messageEvents.entryDelayActionDisarmAccepted",
        "base_event": "notification_action_result",
        "active": False,
        "required": [],
        "optional": ["action", "result", "alarm_state", "device_name", "user_name", "time", "date", "source"],
    },
    "entry_delay_action_disarm_rejected": {
        "label_key": "notifications.messageEvents.entryDelayActionDisarmRejected",
        "base_event": "notification_action_result",
        "active": False,
        "required": [],
        "optional": ["action", "result", "reason", "alarm_state", "device_name", "time", "date", "source"],
    },
    "sos_action_clear_accepted": {
        "label_key": "notifications.messageEvents.sosActionClearAccepted",
        "base_event": "notification_action_result",
        "active": False,
        "required": [],
        "optional": ["action", "result", "incident_type", "device_name", "user_name", "time", "date", "source"],
    },
    "sos_action_clear_rejected": {
        "label_key": "notifications.messageEvents.sosActionClearRejected",
        "base_event": "notification_action_result",
        "active": False,
        "required": [],
        "optional": ["action", "result", "reason", "incident_type", "device_name", "time", "date", "source"],
    },
    "sos_action_acknowledge_accepted": {
        "label_key": "notifications.messageEvents.sosActionAcknowledgeAccepted",
        "base_event": "notification_action_result",
        "active": False,
        "required": [],
        "optional": ["action", "result", "incident_type", "device_name", "user_name", "time", "date", "source"],
    },
    "sos_action_acknowledge_rejected": {
        "label_key": "notifications.messageEvents.sosActionAcknowledgeRejected",
        "base_event": "notification_action_result",
        "active": False,
        "required": [],
        "optional": ["action", "result", "reason", "incident_type", "device_name", "time", "date", "source"],
    },
    "notification_action_expired": {
        "label_key": "notifications.messageEvents.notificationActionExpired",
        "base_event": "notification_action_result",
        "active": False,
        "required": [],
        "optional": ["action", "result", "reason", "device_name", "time", "date", "source"],
    },
    "notification_action_no_longer_applies": {
        "label_key": "notifications.messageEvents.notificationActionNoLongerApplies",
        "base_event": "notification_action_result",
        "active": False,
        "required": [],
        "optional": ["action", "result", "reason", "device_name", "time", "date", "source"],
    },
    "user_absence_started": {
        "label_key": "notifications.messageEvents.userAbsenceStarted",
        "base_event": "user_absence_started",
        "active": True,
        "required": [],
        "optional": sorted(ABSENCE_NOTICE_PLACEHOLDERS),
    },
    "user_absence_ended": {
        "label_key": "notifications.messageEvents.userAbsenceEnded",
        "base_event": "user_absence_ended",
        "active": True,
        "required": [],
        "optional": sorted(ABSENCE_NOTICE_PLACEHOLDERS - {"absence_until_text"}),
    },
    "tag_used": {
        "label_key": "notifications.messageEvents.tagUsed",
        "base_event": "tag_used",
        "active": True,
        "required": [],
        "optional": sorted(TAG_NOTICE_PLACEHOLDERS),
    },
}

for _definition in EVENT_DEFINITIONS.values():
    _optional = set(_definition.get("optional", []))
    if "duration" in _optional:
        _optional.add("duration_text")
    if "remaining_seconds" in _optional:
        _optional.add("remaining_text")
    _definition["optional"] = sorted(_optional)
for _event_id in ("pin_lockout", "locked_out"):
    if _event_id in EVENT_DEFINITIONS:
        _optional = set(EVENT_DEFINITIONS[_event_id].get("optional", []))
        _optional.add("lockout_text")
        EVENT_DEFINITIONS[_event_id]["optional"] = sorted(_optional)

DELIVERY_BEHAVIOR_VALUES: tuple[str, ...] = (
    "inherit",
    "device_default",
    "info",
    "warning",
    "critical",
    "emergency",
    "rule_severity",
)
DELIVERY_SEVERITY_VALUES: set[str] = {"info", "warning", "critical", "emergency"}
MODE_AWARE_DELIVERY_EVENTS = frozenset({
    "alarm_triggered",
    "alarm_triggered_actionable",
    "alarm_still_triggered_reminder",
    "alarm_still_triggered_reminder_actionable",
})
MODE_NOTIFICATION_SEVERITY_VALUES = frozenset({
    "device_default",
    "info",
    "warning",
    "critical",
    "emergency",
})

_ALARM_DEVICE_DEFAULT_DELIVERY_EVENTS: set[str] = {
    "alarm_triggered",
    "alarm_triggered_actionable",
    "alarm_disarmed",
    "alarm_armed",
    "alarm_armed_home",
    "alarm_armed_away",
    "alarm_armed_night",
    "alarm_armed_vacation",
    "alarm_armed_custom_bypass",
    "armed_with_open_sensors",
    "alarm_pending",
    "entry_delay",
    "entry_delay_started",
    "entry_delay_started_actionable",
    "exit_delay",
    "reminder_alarm_active",
    "alarm_still_triggered_reminder",
    "alarm_still_triggered_reminder_actionable",
    "alarm_still_active",
    "alarm_action_disarm_accepted",
    "alarm_action_disarm_rejected",
    "entry_delay_action_disarm_accepted",
    "entry_delay_action_disarm_rejected",
    "phone_departure_quick_arm_prompt",
    "smart_arm_confirmation",
    "phone_departure_arm_success",
    "phone_departure_arm_blocked",
    "phone_departure_arm_skipped",
    "arm_request_already_armed",
}

_RULE_SEVERITY_DELIVERY_EVENTS: set[str] = {
    "sensor_alert",
    "zone_alert",
    "reminder_sensor_open",
    "sensor_anomaly",
    "sensor_offline",
    "sensor_battery_low",
    "sensor_tamper",
    "rf_bridge_sensor_event",
    "rf_bridge_warning",
    "esphome_panel_command_result",
    "vacation_schedule_run",
    "alarm_scheduler_run",
    "action_schedule_run",
}

_EXPLICIT_DELIVERY_DEFAULTS: dict[str, str] = {
    **{event_id: "device_default" for event_id in _ALARM_DEVICE_DEFAULT_DELIVERY_EVENTS},
    **{event_id: "rule_severity" for event_id in _RULE_SEVERITY_DELIVERY_EVENTS},
    "invalid_pin": "warning",
    "failed_pin": "warning",
    "pin_lockout": "critical",
    "locked_out": "critical",
    "alarm_escalation": "emergency",
    "phone_departure_arm_failed": "warning",
    "notification_action_result": "device_default",
    "notification_action_expired": "device_default",
    "notification_action_no_longer_applies": "device_default",
    # A confirmation reports a result; it is not itself an SOS incident.
    "sos_action_clear_accepted": "device_default",
    "sos_action_clear_rejected": "device_default",
    "sos_action_acknowledge_accepted": "device_default",
    "sos_action_acknowledge_rejected": "device_default",
    # About the person's own status, never an alarm.
    "user_absence_started": "info",
    "user_absence_ended": "info",
    "tag_used": "info",
}


def _event_supports_rule_severity(event_type: str) -> bool:
    event_id = str(event_type or "").strip()
    definition = EVENT_DEFINITIONS.get(event_id, {})
    return event_id in _RULE_SEVERITY_DELIVERY_EVENTS or "severity" in set(definition.get("optional", []))


def _default_delivery_behavior_for_event(event_type: str) -> str:
    event_id = str(event_type or "").strip()
    if event_id in _EXPLICIT_DELIVERY_DEFAULTS:
        return _EXPLICIT_DELIVERY_DEFAULTS[event_id]
    if "sos" in event_id or "duress" in event_id:
        return "emergency"
    base_event = str(EVENT_DEFINITIONS.get(event_id, {}).get("base_event") or "")
    if base_event == "sos_triggered" or "sos" in base_event or "duress" in base_event:
        return "emergency"
    if base_event == "sensor_alert":
        return "rule_severity"
    return "device_default"


for _event_id, _definition in EVENT_DEFINITIONS.items():
    _definition["default_delivery_behavior"] = _default_delivery_behavior_for_event(_event_id)
    _definition["supports_rule_severity"] = _event_supports_rule_severity(_event_id)

HARD_CODED_FALLBACKS = {
    "alarm_triggered": {"title": "RUBISE Home Alarm", "message": "ALARM TRIGGERED"},
    "alarm_triggered_actionable": {"title": "RUBISE Home Alarm", "message": "ALARM TRIGGERED"},
    "entry_delay_started": {"title": "RUBISE Home Alarm", "message": "Entry delay started"},
    "entry_delay_started_actionable": {"title": "RUBISE Home Alarm", "message": "Entry delay started"},
    "sos_triggered": {"title": "RUBISE Home Alarm", "message": "SOS / Duress incident"},
    "sos_incident_created": {"title": "RUBISE Home Alarm", "message": "SOS / Duress incident"},
    "sos_incident_created_actionable": {"title": "RUBISE Home Alarm", "message": "SOS / Duress incident"},
    "duress_incident_created": {"title": "RUBISE Home Alarm", "message": "SOS / Duress incident"},
    "duress_incident_created_actionable": {"title": "RUBISE Home Alarm", "message": "SOS / Duress incident"},
    "reminder_alarm_active": {"title": "RUBISE Home Alarm", "message": "Alarm still active"},
    "alarm_still_triggered_reminder": {"title": "RUBISE Home Alarm", "message": "Alarm still triggered"},
    "alarm_still_triggered_reminder_actionable": {"title": "RUBISE Home Alarm", "message": "Alarm still triggered"},
    "alarm_still_active": {"title": "RUBISE Home Alarm", "message": "Alarm still active"},
    "sensor_offline": {"title": "RUBISE Home Alarm", "message": "Sensor offline"},
    "sensor_battery_low": {"title": "RUBISE Home Alarm", "message": "Sensor battery low"},
    "sensor_tamper": {"title": "RUBISE Home Alarm", "message": "Sensor tamper"},
    "alarm_escalation": {"title": "RUBISE Home Alarm", "message": "Alarm escalation"},
    "sos_still_active_reminder": {"title": "RUBISE Home Alarm", "message": "SOS incident still active"},
    "sos_still_active_reminder_actionable": {"title": "RUBISE Home Alarm", "message": "SOS incident still active"},
    "duress_still_active_reminder": {"title": "RUBISE Home Alarm", "message": "SOS incident still active"},
    "duress_still_active_reminder_actionable": {"title": "RUBISE Home Alarm", "message": "SOS incident still active"},
    "sos_escalation": {"title": "RUBISE Home Alarm", "message": "SOS / Duress escalation"},
    "duress_escalation": {"title": "RUBISE Home Alarm", "message": "SOS / Duress escalation"},
    "alarm_action_disarm_accepted": {"title": "RUBISE Home Alarm", "message": "Disarm accepted"},
    "alarm_action_disarm_rejected": {"title": "RUBISE Home Alarm", "message": "Disarm rejected"},
    "entry_delay_action_disarm_accepted": {"title": "RUBISE Home Alarm", "message": "Entry delay disarm accepted"},
    "entry_delay_action_disarm_rejected": {"title": "RUBISE Home Alarm", "message": "Entry delay disarm rejected"},
    "sos_action_clear_accepted": {"title": "RUBISE Home Alarm", "message": "SOS incident cleared"},
    "sos_action_clear_rejected": {"title": "RUBISE Home Alarm", "message": "SOS clear rejected"},
    "sos_action_acknowledge_accepted": {"title": "RUBISE Home Alarm", "message": "SOS incident acknowledged"},
    "sos_action_acknowledge_rejected": {"title": "RUBISE Home Alarm", "message": "SOS acknowledge rejected"},
    "notification_action_expired": {"title": "RUBISE Home Alarm", "message": "No-PIN notification action expired"},
    "notification_action_no_longer_applies": {"title": "RUBISE Home Alarm", "message": "Notification action no longer applies"},
    "phone_departure_quick_arm_prompt": {"title": "RUBISE Home Alarm", "message": "Quick Arm available"},
    "smart_arm_confirmation": {"title": "RUBISE Home Alarm", "message": "Arm the alarm?"},
    "phone_departure_arm_success": {"title": "RUBISE Home Alarm", "message": "Alarm armed after departure"},
    "phone_departure_arm_blocked": {"title": "RUBISE Home Alarm", "message": "Arm request not applied"},
    "phone_departure_arm_failed": {"title": "RUBISE Home Alarm", "message": "Departure arm failed"},
    "phone_departure_arm_skipped": {"title": "RUBISE Home Alarm", "message": "Departure arm skipped"},
    "arm_request_already_armed": {"title": "RUBISE Home Alarm", "message": "Alarm is already armed"},
    "user_absence_started": {"title": "RUBISE Home Alarm", "message": "Alarm alerts are paused. SOS alerts still reach you."},
    "user_absence_ended": {"title": "RUBISE Home Alarm", "message": "Alarm alerts are on again."},
    "tag_used": {"title": "RUBISE Home Alarm", "message": "A tag was used"},
    "default": {"title": "RUBISE Home Alarm", "message": "Alarm notification"},
}


# The Message Editor lists a plain event next to its variants (one per armed
# mode, one with buttons), and delivery always sends the variant. A variant
# without a text of its own uses the text written for the plain event, so that
# text is never silently ignored.
TEXT_FALLBACK_EVENTS: dict[str, tuple[str, ...]] = {
    **{
        f"alarm_armed_{mode}": ("alarm_armed",)
        for mode in ("home", "away", "night", "vacation", "custom_bypass")
    },
    "alarm_triggered_actionable": ("alarm_triggered",),
    "entry_delay_started_actionable": ("entry_delay_started",),
    "alarm_still_triggered_reminder": ("alarm_still_active", "reminder_alarm_active"),
    "alarm_still_triggered_reminder_actionable": (
        "alarm_still_triggered_reminder", "alarm_still_active", "reminder_alarm_active",
    ),
    "sos_incident_created_actionable": ("sos_incident_created", "sos_triggered"),
    "duress_incident_created_actionable": ("duress_incident_created", "sos_triggered"),
    "sos_still_active_reminder_actionable": ("sos_still_active_reminder",),
    "duress_still_active_reminder_actionable": ("duress_still_active_reminder",),
}


def event_type_registry() -> list[dict[str, Any]]:
    return [
        {
            "id": event_type,
            "label_key": definition["label_key"],
            "active": bool(definition.get("active")),
            "base_event": definition.get("base_event", event_type),
            "text_fallbacks": list(TEXT_FALLBACK_EVENTS.get(event_type, ())),
            "default_delivery_behavior": event_default_delivery_behavior(event_type),
            "delivery_behaviors": delivery_behavior_options(event_type),
            "supports_rule_severity": bool(definition.get("supports_rule_severity")),
            "required": list(definition.get("required", [])),
            "optional": list(definition.get("optional", [])),
            "placeholders": sorted(set(definition.get("required", [])) | set(definition.get("optional", [])) | COMMON_PLACEHOLDERS),
            "placeholder_groups": placeholder_groups(event_type),
        }
        for event_type, definition in EVENT_DEFINITIONS.items()
    ]


def normalize_message_templates_schema(notifications: dict) -> dict:
    templates = notifications.setdefault("message_templates", {})
    if not isinstance(templates, dict):
        templates = {}
        notifications["message_templates"] = templates
    raw_enabled = templates.get("enabled", True)
    templates["enabled"] = raw_enabled if isinstance(raw_enabled, bool) else False

    legacy_overrides = templates.get("overrides")
    language_overrides = templates.get("language_overrides")
    merged_language_overrides: dict[str, Any] = {}
    if isinstance(legacy_overrides, dict):
        merged_language_overrides.update(legacy_overrides)
    if isinstance(language_overrides, dict):
        merged_language_overrides.update(language_overrides)

    clean_language_overrides: dict[str, dict] = {}
    allowed_languages = get_supported_language_ids()
    for lang, lang_templates in merged_language_overrides.items():
        lang_id = get_notification_language(str(lang))
        if lang_id not in allowed_languages or not isinstance(lang_templates, dict):
            continue
        clean_lang: dict[str, dict] = {}
        for event_type, template in lang_templates.items():
            event_id = normalize_template_event_type(str(event_type))
            if event_id not in EVENT_DEFINITIONS or not isinstance(template, dict):
                continue
            normalized = normalize_template_payload(template, event_id)
            if normalized:
                clean_lang[event_id] = normalized
        if clean_lang:
            clean_language_overrides[lang_id] = clean_lang

    device_overrides = templates.get("device_overrides")
    if not isinstance(device_overrides, dict):
        device_overrides = {}
    clean_device_overrides: dict[str, dict] = {}
    for device_id, event_templates in device_overrides.items():
        did = str(device_id or "").strip()
        if not did or not isinstance(event_templates, dict):
            continue
        clean_device: dict[str, dict] = {}
        for event_type, template in event_templates.items():
            event_id = normalize_template_event_type(str(event_type))
            if event_id not in EVENT_DEFINITIONS or not isinstance(template, dict):
                continue
            normalized = normalize_template_payload(template, event_id)
            if normalized:
                clean_device[event_id] = normalized
        if clean_device:
            clean_device_overrides[did] = clean_device

    templates["language_overrides"] = clean_language_overrides
    # Backward-compatible alias for older UI/API clients.
    templates["overrides"] = clean_language_overrides
    templates["device_overrides"] = clean_device_overrides
    ignored_warnings = templates.get("ignored_warnings")
    if not isinstance(ignored_warnings, dict):
        ignored_warnings = {}
    clean_ignored: dict[str, list[str]] = {}
    for scope_key, warning_ids in ignored_warnings.items():
        key = str(scope_key or "").strip()
        if not key or not isinstance(warning_ids, list):
            continue
        clean_ids = sorted({
            str(item or "").strip()
            for item in warning_ids
            if str(item or "").strip()
        })
        if clean_ids:
            clean_ignored[key] = clean_ids
    templates["ignored_warnings"] = clean_ignored
    return templates


def template_warning_scope_key(
    *,
    override_scope: str = "language",
    language: str = "en",
    event_type: str = "alarm_triggered",
    device_id: str | None = None,
) -> str:
    event_id = normalize_template_event_type(event_type)
    scope = str(override_scope or "language").strip().lower()
    if scope == "device":
        return f"device:{str(device_id or '').strip()}:{event_id}"
    return f"language:{get_notification_language(language)}:{event_id}"


def template_warning_id(item: dict) -> str:
    reason = str(item.get("reason") or "warning").strip()
    if reason == "missing_recommended_placeholder":
        placeholders = item.get("placeholders")
        if isinstance(placeholders, list) and placeholders:
            return f"missing_placeholder:{str(placeholders[0]).strip()}"
        placeholder = str(item.get("placeholder") or "").strip()
        if placeholder:
            return f"missing_placeholder:{placeholder}"
    return reason


def apply_ignored_template_warnings(validation: dict, ignored_warning_ids: list[str] | set[str] | None) -> dict:
    ignored = {str(item or "").strip() for item in (ignored_warning_ids or []) if str(item or "").strip()}
    if not ignored:
        return validation
    filtered = []
    ignored_items = []
    for warning in validation.get("warnings", []):
        warning_id = template_warning_id(warning)
        if warning_id in ignored:
            ignored_items.append({**warning, "warning_id": warning_id})
        else:
            filtered.append(warning)
    return {
        **validation,
        "warnings": filtered,
        "ignored_warnings": ignored_items,
    }


def normalize_template_event_type(event_type: str | None, context: dict | None = None) -> str:
    event = str(event_type or "").strip()
    context = context or {}
    if event == "alarm_armed":
        mode = str(context.get("mode") or context.get("armed_mode") or "").strip().lower()
        mode = mode.replace(" ", "_").replace("-", "_")
        mode_map = {
            "home": "alarm_armed_home",
            "armed_home": "alarm_armed_home",
            "away": "alarm_armed_away",
            "armed_away": "alarm_armed_away",
            "night": "alarm_armed_night",
            "armed_night": "alarm_armed_night",
            "vacation": "alarm_armed_vacation",
            "armed_vacation": "alarm_armed_vacation",
            "custom_bypass": "alarm_armed_custom_bypass",
            "armed_custom_bypass": "alarm_armed_custom_bypass",
        }
        return mode_map.get(mode, "alarm_armed")
    if event == "failed_pin":
        return "invalid_pin"
    if event == "locked_out":
        return "pin_lockout"
    if event == "alarm_triggered" and context.get("is_reminder"):
        return "alarm_still_triggered_reminder"
    if event == "sos_triggered" and context.get("is_reminder"):
        profile = str(context.get("profile") or "").strip().lower()
        return "duress_still_active_reminder" if profile == "duress" else "sos_still_active_reminder"
    if event in EVENT_DEFINITIONS:
        return event
    return event if event in EVENT_DEFINITIONS else "alarm_triggered"


def base_event_for_template(event_type: str) -> str:
    return str(EVENT_DEFINITIONS.get(event_type, {}).get("base_event") or event_type)


def event_default_delivery_behavior(event_type: str) -> str:
    event_id = normalize_template_event_type(event_type)
    behavior = str(EVENT_DEFINITIONS.get(event_id, {}).get("default_delivery_behavior") or "").strip()
    return behavior if behavior in DELIVERY_BEHAVIOR_VALUES and behavior != "inherit" else (
        "emergency" if "sos" in event_id or "duress" in event_id else "device_default"
    )


# Incidents the phone must present as an alarm (alarm channel, alarm
# category) whatever the household's per-event severity setting; the
# device's sound/vibrate/silent choice still applies on top.
_NATIVE_EMERGENCY_EVENTS = frozenset({
    "sos_triggered", "sos_incident_created", "sos_incident_created_actionable",
    "sos_still_active_reminder", "sos_still_active_reminder_actionable", "sos_escalation",
    "duress_incident_created", "duress_incident_created_actionable",
    "duress_still_active_reminder", "duress_still_active_reminder_actionable", "duress_escalation",
})
_NATIVE_CRITICAL_EVENTS = frozenset({
    "alarm_triggered", "alarm_triggered_actionable", "alarm_still_triggered_reminder",
    "alarm_still_triggered_reminder_actionable", "reminder_alarm_active", "alarm_still_active",
    "alarm_escalation",
})
_NATIVE_URGENT_EVENTS = frozenset({
    "entry_delay", "entry_delay_started", "entry_delay_started_actionable", "sensor_tamper",
})
_NATIVE_SEVERITIES = frozenset({"info", "warning", "high", "critical", "emergency"})


def format_departure_subjects(names: list[str], language: str | None) -> str:
    """Everyone who left, joined the way this language lists people."""
    separator, last = _DEPARTURE_LIST_JOINERS.get(
        str(language or ""), _DEPARTURE_LIST_JOINERS["en"],
    )
    if len(names) < 2:
        return "".join(names)
    return separator.join(names[:-1]) + last + names[-1]


def native_presentation_severity(event_type: str, requested: str | None = None) -> str:
    """Severity the RUBISE app uses to pick a notification channel.

    Alarm, SOS and duress incidents always use an alarm channel, whatever
    severity the message editor gives them (that severity still chooses how
    the phone sounds). Other events use their explicit severity. Empty means
    "app default".
    """
    requested = str(requested or "").strip().lower()
    event_id = str(event_type or "")
    if event_id in _NATIVE_EMERGENCY_EVENTS:
        return "emergency" if requested != "critical" else "critical"
    if event_id in _NATIVE_CRITICAL_EVENTS:
        return requested if requested == "emergency" else "critical"
    if requested in _NATIVE_SEVERITIES:
        return requested
    if event_id in _NATIVE_URGENT_EVENTS:
        return "high"
    return ""


def event_supports_rule_severity(event_type: str) -> bool:
    event_id = normalize_template_event_type(event_type)
    return bool(EVENT_DEFINITIONS.get(event_id, {}).get("supports_rule_severity"))


def normalize_template_delivery_behavior(
    value: Any,
    event_type: str | None = None,
    *,
    fallback: str | None = "inherit",
) -> str | None:
    behavior = str(value or "").strip().lower()
    aliases = {
        "": fallback,
        "default": "inherit",
        "event_default": "inherit",
        "event-default": "inherit",
        "device-default": "device_default",
        "device default": "device_default",
        "rule-severity": "rule_severity",
        "rule severity": "rule_severity",
    }
    behavior = aliases.get(behavior, behavior)
    if behavior not in DELIVERY_BEHAVIOR_VALUES:
        return fallback
    if behavior == "rule_severity" and event_type and not event_supports_rule_severity(event_type):
        return fallback
    return behavior


def normalize_template_receipt_policy(
    value: Any,
    *,
    fallback: str | None = "inherit",
) -> str | None:
    policy = str(value or "").strip().lower()
    aliases = {
        "": fallback,
        "default": "inherit",
        "automatic": "inherit",
        "auto": "inherit",
        "device_default": "inherit",
        "device-default": "inherit",
        "device default": "inherit",
        "confirm": "request",
        "confirmation": "request",
        "requested": "request",
        "off": "disabled",
        "none": "disabled",
    }
    policy = aliases.get(policy, policy)
    if policy not in RECEIPT_POLICY_VALUES:
        return fallback
    return policy


def delivery_behavior_options(event_type: str) -> list[str]:
    options = ["inherit", "device_default", "info", "warning", "critical", "emergency"]
    if event_supports_rule_severity(event_type):
        options.append("rule_severity")
    return options


def _context_severity(context: dict | None) -> str:
    severity = str((context or {}).get("severity") or "").strip().lower()
    return severity if severity in DELIVERY_SEVERITY_VALUES else ""


def _delivery_result(
    event_type: str,
    behavior: str,
    *,
    source: str,
    context: dict | None = None,
) -> dict[str, Any]:
    event_id = normalize_template_event_type(event_type, context)
    requested = normalize_template_delivery_behavior(behavior, event_id, fallback="inherit") or "inherit"
    if requested == "inherit":
        requested = event_default_delivery_behavior(event_id)
        source = "event_default"
    severity = None
    effective = requested
    warning = None
    if requested == "rule_severity":
        severity = _context_severity(context)
        if severity:
            effective = severity
        else:
            severity = "warning"
            effective = "warning"
            warning = "missing_rule_severity"
    elif requested in DELIVERY_SEVERITY_VALUES:
        severity = requested
    elif requested != "device_default":
        requested = "device_default"
        effective = "device_default"
        source = "safe_fallback"
    return {
        "behavior": requested,
        "requested_behavior": requested,
        "effective_behavior": effective,
        "severity": severity,
        "source": source,
        "event_default": event_default_delivery_behavior(event_id),
        "supports_rule_severity": event_supports_rule_severity(event_id),
        "warning": warning,
    }


def _message_editor_delivery_result(
    event_type: str,
    behavior: str,
    *,
    source: str,
    scope: str,
    context: dict | None,
) -> dict[str, Any]:
    result = _delivery_result(event_type, behavior, source=source, context=context)
    requested = result.get("behavior")
    if requested == "device_default":
        resolution_source = "message_editor_device_default"
    elif requested == "rule_severity":
        resolution_source = "message_editor_rule_severity"
    else:
        resolution_source = f"message_editor_{scope}"
    result.update({
        "resolution_source": resolution_source,
        "message_editor_scope": scope,
        "mode_key": str((context or {}).get("alarm_mode_key") or "").strip() or None,
    })
    return result


def _inherited_delivery_result(
    event_type: str,
    context: dict | None,
) -> dict[str, Any]:
    """Resolve an inherited event default, including immutable incident policy."""
    event_id = normalize_template_event_type(event_type, context)
    event_default = event_default_delivery_behavior(event_id)
    mode_key = str((context or {}).get("alarm_mode_key") or "").strip() or None
    if event_id not in MODE_AWARE_DELIVERY_EVENTS or event_default != "device_default":
        result = _delivery_result(event_id, "inherit", source="event_default", context=context)
        result.update({
            "resolution_source": "device_default" if result.get("behavior") == "device_default" else "message_editor_event",
            "message_editor_scope": None,
            "mode_key": mode_key,
        })
        return result

    raw_severity = (context or {}).get("mode_notification_severity")
    severity = str(raw_severity or "").strip().lower()
    snapshot_resolution = str((context or {}).get("mode_notification_resolution") or "").strip().lower()
    snapshot_is_usable = snapshot_resolution not in {
        "legacy_incident",
        "mode_context_missing",
        "mode_not_found",
        "mode_severity_invalid",
    }
    if severity in MODE_NOTIFICATION_SEVERITY_VALUES and mode_key and snapshot_is_usable:
        result = _delivery_result(
            event_id,
            severity,
            source="arm_mode_device_default" if severity == "device_default" else "arm_mode",
            context=context,
        )
        result.update({
            "resolution_source": "arm_mode_device_default" if severity == "device_default" else "arm_mode",
            "message_editor_scope": None,
            "mode_key": mode_key,
            "mode_notification_severity": severity,
            "mode_notification_resolution": snapshot_resolution or (
                "device_default" if severity == "device_default" else "explicit_mode"
            ),
        })
        return result

    warning = snapshot_resolution or (
        "mode_context_missing" if not mode_key else
        "mode_severity_invalid" if raw_severity not in (None, "") else
        "legacy_incident"
    )
    result = _delivery_result(event_id, "device_default", source="safe_fallback", context=context)
    result.update({
        "resolution_source": "fallback_device_default",
        "message_editor_scope": None,
        "mode_key": mode_key,
        "mode_notification_severity": "device_default",
        "mode_notification_resolution": warning,
        "warning": warning,
    })
    return result


def normalize_template_payload(template: dict | None, event_type: str | None = None) -> dict:
    if not isinstance(template, dict):
        return {}
    result: dict[str, Any] = {}
    for field in TEMPLATE_FIELDS:
        value = template.get(field)
        if value is None:
            continue
        text = str(value)
        if text.strip():
            result[field] = text
    actions = template.get("actions")
    if isinstance(actions, dict):
        clean_actions = {
            key: str(actions.get(key) or "")
            for key in ACTION_FIELDS
            if str(actions.get(key) or "").strip()
        }
        if clean_actions:
            result["actions"] = clean_actions
    delivery = normalize_template_delivery_behavior(
        template.get("delivery_behavior"),
        event_type,
        fallback=None,
    )
    if delivery and delivery != "inherit":
        result["delivery_behavior"] = delivery
    receipt_policy = normalize_template_receipt_policy(
        template.get("receipt_policy") or template.get("receipt_tracking"),
        fallback=None,
    )
    if receipt_policy and receipt_policy != "inherit":
        result["receipt_policy"] = receipt_policy
    return result


def _template_duration_seconds(value: Any) -> int | None:
    if value is None or value == "":
        return None
    try:
        return max(0, int(float(value)))
    except (TypeError, ValueError):
        return None


def template_context(event_type: str, context: dict | None = None, *, language: str | None = None) -> dict[str, str]:
    source = context if isinstance(context, dict) else {}
    timezone_name = str(source.get("time_zone") or source.get("timezone") or "UTC").strip() or "UTC"
    try:
        local_timezone = ZoneInfo(timezone_name)
    except ZoneInfoNotFoundError:
        local_timezone = timezone.utc
    now = datetime.now(timezone.utc).astimezone(local_timezone)
    sensor_name = source.get("sensor_name") or source.get("sensor") or source.get("source") or "Unknown sensor"
    armed_mode = source.get("armed_mode") or source.get("mode") or source.get("alarm_state") or ""
    zone_name = source.get("zone_name") or source.get("zone") or ""
    remaining = source.get("remaining_seconds") or source.get("duration") or ""
    lang = get_notification_language(language or source.get("notification_template_language") or source.get("language") or "en")
    duration_seconds = _template_duration_seconds(source.get("duration") or remaining)
    remaining_seconds = _template_duration_seconds(source.get("remaining_seconds") or remaining)
    duration_text = source.get("duration_text") or format_notification_duration(duration_seconds, lang)
    remaining_text = source.get("remaining_text") or format_notification_duration(remaining_seconds, lang)
    lockout_text = source.get("lockout_text") or format_notification_duration(
        remaining_seconds if remaining_seconds is not None else duration_seconds,
        lang,
    )
    alarm_state = source.get("alarm_state") or source.get("state") or event_type
    sensor_type = source.get("sensor_type") or ""
    severity = source.get("severity") or ""
    incident_type = source.get("incident_type") or (
        "duress_incident" if "duress" in event_type else "sos_incident" if "sos" in event_type else "alarm_notification"
    )
    raw_trigger = str(source.get("trigger") or "").strip()
    # SOS trigger values are source-type ids ("pin", "card_gesture"); show them localized.
    trigger = (
        get_notification_label(lang, "sources", raw_trigger, raw_trigger)
        if raw_trigger
        else source.get("source_name") or source.get("source") or ""
    )
    source_value = source.get("source") or source.get("source_name") or ""
    state = source.get("state") or ""
    action = source.get("action") or ""
    result = source.get("result") or ""
    reason = source.get("reason") or ""
    def identity_text(*candidates: Any) -> str:
        for candidate in candidates:
            text = str(candidate or "").strip()
            if not text or text.lower() in {"?", "none", "null", "undefined"}:
                continue
            if text.startswith(("person.", "device_tracker.")):
                continue
            return text
        return ""

    profile_name = identity_text(
        source.get("departure_profile_name"), source.get("profile_name"), source.get("departure_profile")
    )
    actor_is_generic = str(source.get("departure_actor_source") or "").strip() == "generic_fallback"
    actor_name = "" if actor_is_generic else identity_text(
        source.get("departure_actor_name"), source.get("departure_actor"),
        source.get("departure_person_name"), source.get("departure_device_name"),
        source.get("departure_entity_name"), profile_name,
    )
    actor_name = actor_name or _DEPARTURE_ACTOR_FALLBACKS.get(lang, _DEPARTURE_ACTOR_FALLBACKS["en"])
    person_name = identity_text(source.get("departure_person_name"), source.get("departure_person"))
    device_name = identity_text(
        source.get("departure_device_name"), source.get("departure_device"), source.get("tracker")
    )
    subject_names = source.get("departure_subject_names")
    if isinstance(subject_names, (list, tuple, set)):
        departure_subjects = format_departure_subjects(
            [identity_text(item) for item in subject_names if identity_text(item)], lang,
        )
    else:
        departure_subjects = identity_text(source.get("departure_subjects"))
    departure_subjects = departure_subjects or actor_name
    try:
        departure_subject_count = max(1, int(source.get("departure_subject_count") or len(subject_names or []) or 1))
    except (TypeError, ValueError):
        departure_subject_count = 1
    values = {
        "alarm_state": alarm_state,
        "alarm_state_label": get_notification_label(lang, "mode_states", str(alarm_state), str(alarm_state)),
        "armed_mode": armed_mode,
        "armed_mode_label": get_notification_label(lang, "modes", str(armed_mode), str(armed_mode)),
        "sensor": sensor_name,
        "sensor_id": source.get("sensor_id") or "",
        "sensor_name": sensor_name,
        "sensor_type": sensor_type,
        "sensor_type_label": get_notification_label(lang, "sensor_types", str(sensor_type), str(sensor_type)),
        "zone": zone_name,
        "zone_name": zone_name,
        "user_name": source.get("user_name") or "",
        "severity": severity,
        "severity_label": get_notification_label(lang, "severity", str(severity), str(severity)),
        "time": source.get("time") or (
            now.strftime("%I:%M %p").lstrip("0")
            if str(source.get("clock_format") or "").lower() == "12h"
            else now.strftime("%H:%M")
        ),
        "date": source.get("date") or now.strftime("%Y-%m-%d"),
        "remaining_seconds": remaining,
        "remaining_text": remaining_text,
        "incident_id": source.get("incident_id") or "",
        "incident_type": incident_type,
        "incident_type_label": get_notification_label(lang, "incident_types", str(incident_type), str(incident_type)),
        "rule_name": source.get("rule_name") or source.get("rule") or "",
        "schedule_name": source.get("schedule_name") or source.get("schedule") or "",
        "duration": source.get("duration") or remaining,
        "duration_text": duration_text,
        "lockout_text": lockout_text,
        "days": source.get("days") or "",
        "mode": armed_mode,
        "mode_label": resolve_mode_label(lang, {**source, "armed_mode": armed_mode}),
        "trigger": trigger,
        "source": source_value,
        "source_label": get_notification_label(lang, "sources", str(source_value), str(source_value)),
        "state": state,
        "state_label": get_notification_label(lang, "states", str(state), str(state)),
        "action": action,
        "action_label": get_notification_label(lang, "actions", str(action), str(action)),
        "result": result,
        "result_label": get_notification_label(lang, "results", str(result), str(result)),
        "reason": reason,
        "reason_label": get_notification_label(lang, "reasons", str(reason), str(reason)),
        "device_name": source.get("device_name") or "",
        "profile_name": profile_name,
        "departure_entity_name": actor_name,
        "departure_actor": actor_name,
        "departure_actor_name": actor_name,
        "departure_actor_type": source.get("departure_actor_type") or "device",
        "departure_person": person_name,
        "departure_person_name": person_name,
        "departure_device": device_name,
        "departure_device_name": device_name,
        "departure_trigger_entity": source.get("departure_trigger_entity") or source.get("departure_trigger_entity_id") or source.get("departure_entity") or "",
        "departure_trigger_entity_id": source.get("departure_trigger_entity_id") or source.get("departure_trigger_entity") or source.get("departure_entity") or "",
        "departure_profile": profile_name,
        "departure_profile_name": profile_name,
        "departure_subjects": departure_subjects,
        "departure_subject_count": departure_subject_count,
        "departure_action_type": source.get("departure_action_type") or source.get("target_action") or "",
        "departure_trigger_policy": source.get("departure_trigger_policy") or "specific_person",
        "departure_episode_id": source.get("departure_episode_id") or source.get("episode_id") or "",
        "home_zone": source.get("departure_home_zone_name") or source.get("home_zone") or "Home",
        "person": person_name or actor_name,
        "device": device_name or actor_name,
        "tracker": device_name or actor_name,
        "target_action": source.get("target_action") or "",
        "requested_mode": source.get("requested_mode") or source.get("requested_mode_label") or armed_mode,
        # Callers pass the raw alarm state ("armed_away"); show it as the
        # device language's mode name, as {mode_label} does.
        "current_mode": get_notification_label(
            lang, "modes", str(source.get("current_mode") or ""), str(source.get("current_mode") or ""),
        ) if source.get("current_mode") else "",
        "absence_until_text": source.get("absence_until_text") or format_absence_until(
            source.get("absence_until"),
            lang,
            time_zone=timezone_name,
            clock_format=source.get("clock_format"),
            now=now,
        ),
        "tag_name": source.get("tag_name") or "",
        "tag_source": source.get("tag_source") or "",
    }
    return {
        key: _safe_template_value(value)
        for key, value in values.items()
        if key not in SENSITIVE_PLACEHOLDERS
    }


def _safe_template_value(value: Any) -> str:
    if value is None:
        return ""
    if isinstance(value, (str, int, float, bool)):
        return str(value)
    return str(value)[:120]


def placeholders_in_template(template: str) -> set[str]:
    return set(_PLACEHOLDER_RE.findall(str(template or "")))


def allowed_placeholders(event_type: str) -> set[str]:
    definition = EVENT_DEFINITIONS.get(event_type, {})
    return (
        set(definition.get("required", []))
        | set(definition.get("optional", []))
        | COMMON_PLACEHOLDERS
    ) - SENSITIVE_PLACEHOLDERS


def placeholder_groups(event_type: str) -> dict[str, list[str]]:
    """Return UI-friendly placeholder groups for the Message Editor."""
    allowed = allowed_placeholders(event_type)
    translated = sorted(LABEL_PLACEHOLDERS & allowed)
    raw = sorted(set(RAW_ENUM_PLACEHOLDER_REPLACEMENTS) & allowed)
    timing = sorted({
        "time",
        "date",
        "duration_text",
        "remaining_text",
        "lockout_text",
        "absence_until_text",
        "duration",
        "remaining_seconds",
        "days",
    } & allowed)
    names = sorted({
        "sensor",
        "sensor_name",
        "sensor_id",
        "zone",
        "zone_name",
        "user_name",
        "device_name",
        "rule_name",
        "schedule_name",
        "tag_name",
        "tag_source",
        "incident_id",
        "trigger",
    } & allowed)
    grouped = set(translated) | set(raw) | set(timing) | set(names)
    other = sorted(allowed - grouped)
    groups = {
        "translatedLabels": translated,
        "namesAndIds": names,
        "timing": timing,
        "rawAdvanced": raw,
    }
    if other:
        groups["other"] = other
    return {key: values for key, values in groups.items() if values}


def validate_template_field(
    event_type: str,
    field: str,
    value: str,
    *,
    allow_empty: bool = True,
) -> tuple[list[dict], list[dict]]:
    errors: list[dict] = []
    warnings: list[dict] = []
    value = str(value or "")
    if not value.strip():
        if allow_empty:
            return errors, warnings
        errors.append({"field": field, "reason": "empty_required"})
        return errors, warnings
    if field == "image":
        if placeholders_in_template(value):
            errors.append({"field": field, "reason": "media_placeholders_not_supported"})
        if normalize_notification_media_path(value) is None:
            errors.append({"field": field, "reason": "invalid_media_path"})
        return errors, warnings
    if _BLOCKED_SYNTAX_RE.search(value) or _NON_PLAIN_FIELD_RE.search(value):
        errors.append({"field": field, "reason": "unsupported_syntax"})
    known = allowed_placeholders(event_type)
    for placeholder in sorted(placeholders_in_template(value)):
        if placeholder in SENSITIVE_PLACEHOLDERS:
            errors.append({"field": field, "reason": "sensitive_placeholder", "placeholder": placeholder})
        elif placeholder not in known:
            errors.append({"field": field, "reason": "unknown_placeholder", "placeholder": placeholder})
        elif placeholder in RAW_ENUM_PLACEHOLDER_REPLACEMENTS:
            replacement = RAW_ENUM_PLACEHOLDER_REPLACEMENTS[placeholder]
            warnings.append({
                "field": field,
                "reason": "raw_enum_placeholder",
                "level": "suggestion",
                "warning_id": f"raw_enum_placeholder:{placeholder}",
                "placeholder": placeholder,
                "replacement": replacement,
            })
    limit = FIELD_LIMITS.get("action" if field.startswith("actions.") else field)
    if limit and len(value) > limit:
        errors.append({"field": field, "reason": "too_long", "limit": limit})
    raw_seconds = _RAW_SECONDS_RE.search(value)
    if raw_seconds:
        preferred = "remaining_text" if raw_seconds.group(1) == "remaining_seconds" else "duration_text"
        warnings.append({
            "field": field,
            "reason": "raw_duration_seconds",
            "level": "warning",
            "warning_id": "raw_duration_seconds",
            "placeholder": preferred,
        })
    definition = EVENT_DEFINITIONS.get(event_type, {})
    required = set(definition.get("required", []))
    missing = sorted(required - placeholders_in_template(value))
    if field in {"message", "title"} and missing:
        warnings.append({
            "field": field,
            "reason": "missing_recommended_placeholder",
            "level": "suggestion",
            "warning_id": f"missing_placeholder:{missing[0]}",
            "placeholders": missing,
        })
    return errors, warnings


def validate_template_payload(
    event_type: str,
    template: dict | None,
) -> dict:
    event_id = normalize_template_event_type(event_type)
    source_template = template if isinstance(template, dict) else {}
    normalized = normalize_template_payload(source_template, event_id)
    errors: list[dict] = []
    warnings: list[dict] = []
    critical = _critical_template(event_id)
    has_title = bool(str(normalized.get("title") or "").strip())
    has_message = bool(str(normalized.get("message") or "").strip())
    has_message_text = has_title or has_message
    raw_delivery = source_template.get("delivery_behavior")
    if raw_delivery is not None and str(raw_delivery or "").strip():
        delivery = normalize_template_delivery_behavior(raw_delivery, event_id, fallback=None)
        if delivery is None:
            errors.append({
                "field": "delivery_behavior",
                "reason": "invalid_delivery_behavior",
                "behavior": str(raw_delivery),
            })
    raw_receipt_policy = source_template.get("receipt_policy") or source_template.get("receipt_tracking")
    if raw_receipt_policy is not None and str(raw_receipt_policy or "").strip():
        receipt_policy = normalize_template_receipt_policy(raw_receipt_policy, fallback=None)
        if receipt_policy is None:
            errors.append({
                "field": "receipt_policy",
                "reason": "invalid_receipt_policy",
                "policy": str(raw_receipt_policy),
            })
    for field in TEMPLATE_FIELDS:
        field_errors, field_warnings = validate_template_field(
            event_id,
            field,
            str(normalized.get(field) or ""),
            allow_empty=not (critical and has_message_text and field in {"title", "message"}),
        )
        errors.extend(field_errors)
        warnings.extend(field_warnings)
    actions = normalized.get("actions") if isinstance(normalized.get("actions"), dict) else {}
    for key, label in actions.items():
        field_errors, field_warnings = validate_template_field(
            event_id,
            f"actions.{key}",
            str(label or ""),
            allow_empty=True,
        )
        errors.extend(field_errors)
        warnings.extend(field_warnings)
    if critical and has_title and has_message:
        combined = f"{normalized.get('title', '')} {normalized.get('message', '')}".lower()
        terms = [str(term).lower() for term in EVENT_DEFINITIONS.get(event_id, {}).get("critical_terms", [])]
        if terms and not any(term in combined for term in terms):
            warnings.append({
                "field": "message",
                "reason": "critical_terms_missing",
                "level": "warning",
                "warning_id": "critical_terms_missing",
                "terms": terms,
            })
    return {"ok": not errors, "errors": errors, "warnings": warnings, "template": normalized}


def _critical_template(event_type: str) -> bool:
    return event_type in {
        "alarm_triggered",
        "alarm_triggered_actionable",
        "sos_triggered",
        "sos_incident_created",
        "sos_incident_created_actionable",
        "duress_incident_created",
        "duress_incident_created_actionable",
        "reminder_alarm_active",
        "alarm_still_active",
    }


_RENDER_TOKEN_RE = re.compile(r"\{\{|\}\}|\{([A-Za-z_][A-Za-z0-9_]*)\}|[{}]")


def _render_string(template: str, context_values: dict[str, str]) -> str:
    # Only exact {name} fields are filled. Width, conversion and attribute
    # syntax ({x:>999999}, {x!r}, {x.__class__}) is refused, never formatted.
    def replace(match: re.Match) -> str:
        token = match.group(0)
        if token == "{{":
            return "{"
        if token == "}}":
            return "}"
        if match.group(1) is None:
            raise ValueError("unsupported_template_field")
        value = context_values.get(match.group(1), "?")
        return str(value)

    return _RENDER_TOKEN_RE.sub(replace, str(template or "")).strip()


def _log_fallback(event_type: str, language: str, field: str, reason: str) -> None:
    key = (event_type, language, field, reason)
    now = time.monotonic()
    last = _FALLBACK_LOG_CACHE.get(key, 0)
    if now - last < _FALLBACK_LOG_COOLDOWN_SECONDS:
        return
    _FALLBACK_LOG_CACHE[key] = now
    _LOGGER.warning(
        "Notification template fallback used: event=%s language=%s field=%s reason=%s",
        event_type,
        language,
        field,
        reason,
    )


def default_template(language: str, event_type: str, field: str) -> tuple[str, str]:
    lang = get_notification_language(language)
    event_id = normalize_template_event_type(event_type)
    base_event = base_event_for_template(event_id)
    candidates = [
        ("language_default", MESSAGES.get(lang, {}).get(event_id, {})),
        ("language_default", MESSAGES.get(lang, {}).get(base_event, {})),
        ("english_default", MESSAGES.get(FALLBACK_NOTIFICATION_LANGUAGE, {}).get(event_id, {})),
        ("english_default", MESSAGES.get(FALLBACK_NOTIFICATION_LANGUAGE, {}).get(base_event, {})),
        ("hardcoded", HARD_CODED_FALLBACKS.get(event_id, {})),
        ("hardcoded", HARD_CODED_FALLBACKS.get(base_event, {})),
        ("hardcoded", HARD_CODED_FALLBACKS["default"]),
    ]
    for fallback, template in candidates:
        value = template.get(field)
        if value:
            return str(value), fallback
    if field not in {"title", "message"}:
        return "", "language_default"
    return "", "hardcoded"


# What a sensor's type says happened. A word outside the activation list (a
# tamper report, say) keeps the plain wording rather than claim a door opened.
_SENSOR_ALERT_WORDING: dict[str, str] = {
    **dict.fromkeys(("door", "window", "contact", "garage_door", "garage", "opening"), "sensor_alert_open"),
    **dict.fromkeys(("pir", "motion", "occupancy", "presence", "moving"), "sensor_alert_motion"),
    **dict.fromkeys(("water", "moisture", "leak"), "sensor_alert_water"),
    "smoke": "sensor_alert_smoke",
    **dict.fromkeys(("gas", "co", "carbon_monoxide"), "sensor_alert_gas"),
}
_SENSOR_ALERT_ACTIVATIONS = frozenset({
    "activity", "active", "on", "open", "opened", "detected", "triggered",
    "motion", "wet", "alarm", "occupied", "present",
})
_ACTOR_WORDING = {"alarm_armed": "alarm_armed_by", "alarm_disarmed": "alarm_disarmed_by"}


def _catalog_text(lang: str, key: str, field: str) -> str:
    for catalog in (MESSAGES.get(lang, {}), MESSAGES.get(FALLBACK_NOTIFICATION_LANGUAGE, {})):
        value = (catalog.get(key) or {}).get(field)
        if value:
            return str(value)
    return ""


def _sensor_alert_wording_key(source: dict) -> str:
    kind = str(source.get("sensor_type") or source.get("device_class") or "").strip().lower()
    key = _SENSOR_ALERT_WORDING.get(kind)
    reported = [
        str(source.get(field)).strip().lower()
        for field in ("event", "state") if source.get(field) not in (None, "")
    ]
    return key if key and all(word in _SENSOR_ALERT_ACTIVATIONS for word in reported) else "sensor_alert"


def default_event_wording(language: str, event_type: str, context: dict | None) -> dict[str, Any]:
    """Default text chosen from what actually happened, in the device's language.

    It replaces only the catalog default: a Message Editor template still wins.
    The exception is a test ("forced"), which must always say it is a test.
    """
    source = context if isinstance(context, dict) else {}
    lang = get_notification_language(language)
    if event_type in _ACTOR_WORDING:
        if not str(source.get("user_name") or "").strip():
            return {}
        template = _catalog_text(lang, _ACTOR_WORDING[event_type], "message")
        if not template:
            return {}
        rendered = _render_string(template, template_context(event_type, source, language=lang))
        return {"message": rendered[:FIELD_LIMITS["message"]]}
    if event_type != "sensor_alert" or source.get("sensor_alert_copy") not in {"rule", "test"}:
        return {}
    values = template_context("sensor_alert", source, language=lang)
    if source.get("sensor_alert_copy") == "test":
        return {
            "title": _render_string(_catalog_text(lang, "sensor_alert_test", "title"), values),
            "message": _render_string(_catalog_text(lang, "sensor_alert_test", "message"), values),
            "forced": True,
        }
    zone = str(source.get("sensor_alert_zone") or "").strip()
    name = str((source.get("sensor_name") if zone else source.get("sensor")) or values["sensor_name"])
    values = {**values, "sensor": name, "sensor_name": name}
    message = _render_string(_catalog_text(lang, _sensor_alert_wording_key(source), "message"), values)
    return {
        "title": _render_string(_catalog_text(lang, "sensor_alert", "title"), values),
        "message": (f"{zone}: {message}" if zone else message)[:FIELD_LIMITS["message"]],
    }


def render_name_free_speech(
    language: str,
    event_type: str,
    context: dict | None = None,
    custom_templates: dict | None = None,
) -> dict | None:
    """Render complete clauses without interpolating configured names.

    A Message Editor template (``custom_templates``, unrendered, per field) is
    preferred over the catalog text. Either way, every sentence that names a
    sensor, zone, person or anything configured is left out.
    """
    if event_type not in EVENT_DEFINITIONS and event_type not in {"failed_pin", "locked_out"}:
        return None
    if event_type == "sensor_alert" and isinstance(context, dict) and context.get("sensor_alert_copy") == "test":
        # A spoken test must say it is a test too.
        lang = get_notification_language(language)
        title = _catalog_text(lang, "sensor_alert_test", "title")
        locale = lang if (MESSAGES.get(lang, {}).get("sensor_alert_test") or {}).get("title") else "en"
        return {"version": 1, "title": title, "body": "", "title_locale": locale, "body_locale": locale}
    event_id = normalize_template_event_type(event_type, context)
    if event_id not in EVENT_DEFINITIONS:
        return None
    lang = get_notification_language(language)
    source = context if isinstance(context, dict) else {}
    numeric = {
        key: value for key, value in source.items()
        if key in {"duration", "remaining_seconds", "days", "count", "attempts"}
        and isinstance(value, (int, float)) and not isinstance(value, bool)
        and 0 <= value <= 31536000
    }
    values = template_context(event_id, numeric, language=lang)
    allowed = {"duration_text", "remaining_text", "lockout_text", "duration",
               "remaining_seconds", "days", "count", "attempts"}
    rendered = {}
    locales = {}

    def name_free(template: str) -> str:
        clauses = re.split(r"(?<=[.!?。！？])\s*|[•|·]\s*", template)
        safe = []
        for clause in clauses:
            placeholders = set(_PLACEHOLDER_RE.findall(clause))
            if placeholders - allowed:
                continue
            if placeholders & {"remaining_text", "remaining_seconds"} and "remaining_seconds" not in numeric:
                continue
            if placeholders & {"duration", "duration_text", "lockout_text"} and "duration" not in numeric:
                continue
            if any(key not in values for key in placeholders):
                continue
            safe.append(_render_string(clause, values).strip())
        return " ".join(part for part in safe if part)[:FIELD_LIMITS[field]]

    for field in ("title", "message"):
        summary_event = "alarm_armed" if event_id == "phone_departure_arm_success" and field == "title" else event_id
        custom = (custom_templates or {}).get(field) if isinstance(custom_templates, dict) else None
        text = name_free(custom) if isinstance(custom, str) and custom.strip() else ""
        fallback = "custom"
        if not text:
            # Nothing name-free left of the custom text: the catalog speaks.
            template, fallback = default_template(lang, summary_event, field)
            text = name_free(template)
        rendered[field] = text
        locales[field] = "en" if fallback in {"english_default", "hardcoded"} else lang
    if not rendered["title"]:
        return None
    return {"version": 1, "title": rendered["title"], "body": rendered["message"],
            "title_locale": locales["title"], "body_locale": locales["message"]}


def default_template_payload(language: str, event_type: str) -> dict:
    event_id = normalize_template_event_type(event_type)
    return {
        field: default_template(language, event_id, field)[0]
        for field in TEMPLATE_FIELDS
        if default_template(language, event_id, field)[0]
    }


def all_default_templates(language: str) -> dict[str, dict]:
    return {
        event_type: default_template_payload(language, event_type)
        for event_type in EVENT_DEFINITIONS
    }


def _custom_template(
    storage_data: dict | None,
    language: str,
    event_type: str,
    runtime_override: dict | None = None,
    *,
    device_id: str | None = None,
) -> dict:
    chain = _custom_template_chain(
        storage_data,
        language,
        event_type,
        runtime_override,
        device_id=device_id,
    )
    return chain[0] if chain else {}


def _custom_template_chain(
    storage_data: dict | None,
    language: str,
    event_type: str,
    runtime_override: dict | None = None,
    *,
    device_id: str | None = None,
) -> list[dict]:
    chain: list[dict] = []
    event_id = normalize_template_event_type(event_type)
    if isinstance(runtime_override, dict):
        normalized = normalize_template_payload(runtime_override, event_id)
        if normalized:
            chain.append(normalized)
        if not device_id:
            return chain
    notif = storage_data.get("notifications", {}) if isinstance(storage_data, dict) else {}
    templates = notif.get("message_templates", {}) if isinstance(notif.get("message_templates"), dict) else {}
    if templates.get("enabled") is False:
        return []
    device_overrides = templates.get("device_overrides", {}) if isinstance(templates.get("device_overrides"), dict) else {}
    language_overrides = templates.get("language_overrides", {}) if isinstance(templates.get("language_overrides"), dict) else {}
    legacy_overrides = templates.get("overrides", {}) if isinstance(templates.get("overrides"), dict) else {}
    lang = get_notification_language(language)
    did = str(device_id or "").strip()
    if did:
        device_templates = device_overrides.get(did, {}) if isinstance(device_overrides.get(did), dict) else {}
        template = device_templates.get(event_id)
        if isinstance(template, dict):
            normalized = normalize_template_payload(template, event_id)
            if normalized:
                chain.append(normalized)
    lang_templates = language_overrides.get(lang, {}) if isinstance(language_overrides.get(lang), dict) else {}
    if not lang_templates:
        lang_templates = legacy_overrides.get(lang, {}) if isinstance(legacy_overrides.get(lang), dict) else {}
    template = lang_templates.get(event_id)
    if isinstance(template, dict):
        normalized = normalize_template_payload(template, event_id)
        if normalized:
            chain.append(normalized)
    return chain


def _text_template_chain(
    storage_data: dict | None,
    language: str,
    event_type: str,
    runtime_override: dict | None = None,
    *,
    device_id: str | None = None,
    context: dict | None = None,
) -> list[dict]:
    """Custom texts for this event, then those of the plain event it varies.

    Only the wording falls back: how an event is delivered stays its own.
    """
    chain = _custom_template_chain(
        storage_data, language, event_type, runtime_override, device_id=device_id,
    )
    event_id = normalize_template_event_type(event_type)
    fallbacks = TEXT_FALLBACK_EVENTS.get(event_id, ())
    if event_id == "sos_triggered":
        # Sent for both kinds of incident when their buttons are off.
        profile = str((context or {}).get("profile") or "").strip().lower()
        fallbacks = ("duress_incident_created",) if profile == "duress" else ("sos_incident_created",)
    for fallback in fallbacks:
        chain.extend(_custom_template_chain(storage_data, language, fallback, device_id=device_id))
    return chain


def resolve_notification_delivery_behavior(
    storage_data: dict | None,
    event_type: str,
    language: str,
    context: dict | None = None,
    *,
    runtime_override: dict | None = None,
    device_id: str | None = None,
) -> dict[str, Any]:
    event_id = normalize_template_event_type(event_type, context)
    lang = get_notification_language(language)
    if isinstance(runtime_override, dict):
        normalized = normalize_template_payload(runtime_override, event_id)
        behavior = normalized.get("delivery_behavior")
        if behavior:
            return _message_editor_delivery_result(
                event_id,
                behavior,
                source="runtime_override",
                scope="event",
                context=context,
            )
        if not device_id:
            return _inherited_delivery_result(event_id, context)

    notif = storage_data.get("notifications", {}) if isinstance(storage_data, dict) else {}
    templates = notif.get("message_templates", {}) if isinstance(notif.get("message_templates"), dict) else {}
    if templates.get("enabled") is False:
        return _inherited_delivery_result(event_id, context)

    did = str(device_id or "").strip()
    device_overrides = templates.get("device_overrides", {}) if isinstance(templates.get("device_overrides"), dict) else {}
    if did:
        device_templates = device_overrides.get(did, {}) if isinstance(device_overrides.get(did), dict) else {}
        device_template = device_templates.get(event_id)
        if isinstance(device_template, dict):
            behavior = normalize_template_payload(device_template, event_id).get("delivery_behavior")
            if behavior:
                return _message_editor_delivery_result(
                    event_id,
                    behavior,
                    source="device_override",
                    scope="device",
                    context=context,
                )

    language_overrides = templates.get("language_overrides", {}) if isinstance(templates.get("language_overrides"), dict) else {}
    legacy_overrides = templates.get("overrides", {}) if isinstance(templates.get("overrides"), dict) else {}
    lang_templates = language_overrides.get(lang, {}) if isinstance(language_overrides.get(lang), dict) else {}
    if not lang_templates:
        lang_templates = legacy_overrides.get(lang, {}) if isinstance(legacy_overrides.get(lang), dict) else {}
    lang_template = lang_templates.get(event_id)
    if isinstance(lang_template, dict):
        behavior = normalize_template_payload(lang_template, event_id).get("delivery_behavior")
        if behavior:
            return _message_editor_delivery_result(
                event_id,
                behavior,
                source="language_override",
                scope="language",
                context=context,
            )

    return _inherited_delivery_result(event_id, context)


def _receipt_result(policy: str | None, *, source: str) -> dict[str, Any]:
    normalized = normalize_template_receipt_policy(policy, fallback="inherit") or "inherit"
    if normalized == "inherit":
        return {"policy": "automatic", "source": "default"}
    return {"policy": normalized, "source": source}


def resolve_notification_receipt_policy(
    storage_data: dict | None,
    event_type: str,
    language: str,
    context: dict | None = None,
    *,
    runtime_override: dict | None = None,
    device_id: str | None = None,
) -> dict[str, Any]:
    event_id = normalize_template_event_type(event_type, context)
    lang = get_notification_language(language)
    if isinstance(runtime_override, dict):
        normalized = normalize_template_payload(runtime_override, event_id)
        policy = normalized.get("receipt_policy")
        if policy:
            return _receipt_result(policy, source="runtime_override")
        if not device_id:
            return _receipt_result("inherit", source="default")

    notif = storage_data.get("notifications", {}) if isinstance(storage_data, dict) else {}
    templates = notif.get("message_templates", {}) if isinstance(notif.get("message_templates"), dict) else {}
    if templates.get("enabled") is False:
        return _receipt_result("inherit", source="default")

    did = str(device_id or "").strip()
    device_overrides = templates.get("device_overrides", {}) if isinstance(templates.get("device_overrides"), dict) else {}
    if did:
        device_templates = device_overrides.get(did, {}) if isinstance(device_overrides.get(did), dict) else {}
        device_template = device_templates.get(event_id)
        if isinstance(device_template, dict):
            policy = normalize_template_payload(device_template, event_id).get("receipt_policy")
            if policy:
                return _receipt_result(policy, source="device_override")

    language_overrides = templates.get("language_overrides", {}) if isinstance(templates.get("language_overrides"), dict) else {}
    legacy_overrides = templates.get("overrides", {}) if isinstance(templates.get("overrides"), dict) else {}
    lang_templates = language_overrides.get(lang, {}) if isinstance(language_overrides.get(lang), dict) else {}
    if not lang_templates:
        lang_templates = legacy_overrides.get(lang, {}) if isinstance(legacy_overrides.get(lang), dict) else {}
    lang_template = lang_templates.get(event_id)
    if isinstance(lang_template, dict):
        policy = normalize_template_payload(lang_template, event_id).get("receipt_policy")
        if policy:
            return _receipt_result(policy, source="language_override")

    return _receipt_result("inherit", source="default")


def render_notification_template_field(
    storage_data: dict | None,
    event_type: str,
    language: str,
    field: str,
    context: dict | None = None,
    *,
    runtime_override: dict | None = None,
    device_id: str | None = None,
) -> dict:
    lang = get_notification_language(language)
    event_id = normalize_template_event_type(event_type, context)
    values = template_context(event_id, context, language=lang)
    custom_chain = _text_template_chain(
        storage_data, lang, event_id, runtime_override, device_id=device_id, context=context,
    )
    for custom in custom_chain:
        if field not in custom:
            continue
        payload_validation = validate_template_payload(event_id, custom)
        validation = validate_template_field(
            event_id,
            field,
            str(custom.get(field) or ""),
            allow_empty=not (_critical_template(event_id) and field in {"title", "message"}),
        )[0]
        validation.extend(
            error for error in payload_validation.get("errors", [])
            if error.get("field") == field or error.get("reason") == "critical_terms_missing"
        )
        if not validation:
            try:
                rendered = _render_string(str(custom.get(field) or ""), values)
                if rendered and len(rendered) <= FIELD_LIMITS.get(field, 1000):
                    # The unrendered text lets name-free speech reuse it.
                    return {"value": rendered, "fallback": "custom", "template": str(custom.get(field) or "")}
            except Exception as exc:  # noqa: BLE001
                _log_fallback(event_id, lang, field, f"render_error:{type(exc).__name__}")
        else:
            _log_fallback(event_id, lang, field, validation[0].get("reason", "invalid_custom"))

    template, fallback = default_template(lang, event_id, field)
    try:
        rendered = _render_string(template, values)
    except Exception:
        rendered = template
    if rendered:
        return {"value": rendered[: FIELD_LIMITS.get(field, 1000)], "fallback": fallback}
    if field not in {"title", "message"}:
        return {"value": "", "fallback": fallback}
    hardcoded = HARD_CODED_FALLBACKS.get(event_id) or HARD_CODED_FALLBACKS["default"]
    return {"value": hardcoded.get(field) or hardcoded.get("message", "Alarm notification"), "fallback": "hardcoded"}


def render_notification_template_fields(
    storage_data: dict | None,
    event_type: str,
    language: str,
    context: dict | None = None,
    *,
    runtime_override: dict | None = None,
    device_id: str | None = None,
) -> dict:
    event_id = normalize_template_event_type(event_type, context)
    lang = get_notification_language(language)
    delivery = resolve_notification_delivery_behavior(
        storage_data,
        event_id,
        lang,
        context,
        runtime_override=runtime_override,
        device_id=device_id,
    )
    receipt_policy = resolve_notification_receipt_policy(
        storage_data,
        event_id,
        lang,
        context,
        runtime_override=runtime_override,
        device_id=device_id,
    )
    rendered: dict[str, str] = {}
    fallback: dict[str, str] = {}
    custom_sources: dict[str, str] = {}
    for field in TEMPLATE_FIELDS:
        result = render_notification_template_field(
            storage_data,
            event_id,
            lang,
            field,
            context,
            runtime_override=runtime_override,
            device_id=device_id,
        )
        if result["value"]:
            rendered[field] = result["value"]
        fallback[field] = result["fallback"]
        if result.get("template"):
            custom_sources[field] = result["template"]
    actions: dict[str, str] = {}
    custom_chain = _text_template_chain(
        storage_data,
        lang,
        event_id,
        runtime_override,
        device_id=device_id,
        context=context,
    )
    for action in ACTION_FIELDS:
        for custom in custom_chain:
            label = (custom.get("actions") or {}).get(action) if isinstance(custom.get("actions"), dict) else None
            if not label:
                continue
            errors, _warnings = validate_template_field(
                normalize_template_event_type(event_type, context),
                f"actions.{action}",
                str(label),
                allow_empty=True,
            )
            if not errors:
                actions[action] = _render_string(
                    str(label),
                    template_context(event_id, context, language=lang),
                )[: FIELD_LIMITS["action"]]
                break
    if actions:
        rendered["actions"] = actions
    return {
        "event_type": event_id,
        "language": lang,
        "device_id": str(device_id or "").strip(),
        "rendered": rendered,
        "fallback": fallback,
        "custom_sources": custom_sources,
        "delivery": delivery,
        "receipt_policy": receipt_policy,
    }


def sample_context(event_type: str, language: str = "en") -> dict[str, Any]:
    event_id = normalize_template_event_type(event_type)
    lang = get_notification_language(language)
    return {
        "alarm_state": "triggered" if "trigger" in event_id else "armed_home",
        "armed_mode": "armed_home",
        "mode": "armed_home",
        "sensor": "Hall Motion",
        "sensor_name": "Hall Motion",
        "sensor_id": "sensor_hall_motion",
        "sensor_type": "motion",
        "zone": "Entrance",
        "zone_name": "Entrance",
        "user_name": "Admin",
        "severity": "emergency" if "sos" in event_id or "duress" in event_id else "warning",
        "time": "22:14",
        "date": "2026-06-01",
        "remaining_seconds": 30,
        "remaining_text": format_notification_duration(120, lang),
        "incident_id": "sos_example",
        "rule_name": "Garage Night Watch",
        "schedule_name": "Night arm",
        "duration": 300,
        "duration_text": format_notification_duration(300, lang),
        "lockout_text": format_notification_duration(300, lang),
        "days": 3,
        "trigger": "Duress PIN" if "duress" in event_id else "Panic button",
        "source": "Wall panel",
        "state": "success",
        "profile_name": "Phone departure",
        "departure_entity_name": "Selected phone",
        "target_action": "arm_away",
        "requested_mode": "Away",
        "current_mode": "Home",
        "mode_label": "Away",
        "absence_until": "2026-06-02T18:00:00+00:00",
        "tag_name": "Lights",
        "tag_source": "Admin · Hall",
    }


def public_payload(storage_data: dict | None) -> dict:
    notif = storage_data.get("notifications", {}) if isinstance(storage_data, dict) else {}
    templates = copy.deepcopy(notif.get("message_templates", {})) if isinstance(notif.get("message_templates"), dict) else {}
    normalize_message_templates_schema({"message_templates": templates})
    languages = sorted(get_supported_language_ids())
    return {
        "templates": templates,
        "languages": languages,
        "event_types": event_type_registry(),
        "defaults": {lang: all_default_templates(lang) for lang in languages},
        "contexts": {
            event_type: {
                "required": list(definition.get("required", [])),
                "optional": list(definition.get("optional", [])),
                "placeholders": sorted(allowed_placeholders(event_type)),
                "placeholder_groups": placeholder_groups(event_type),
                "default_delivery_behavior": event_default_delivery_behavior(event_type),
                "delivery_behaviors": delivery_behavior_options(event_type),
                "supports_rule_severity": event_supports_rule_severity(event_type),
            }
            for event_type, definition in EVENT_DEFINITIONS.items()
        },
        "delivery_behaviors": list(DELIVERY_BEHAVIOR_VALUES),
        "receipt_policies": list(RECEIPT_POLICY_VALUES),
        "limits": copy.deepcopy(FIELD_LIMITS),
    }
