# Home Assistant events

Every Home Assistant event RUBISE fires or listens for, with its fields. Your
own automations can react to them; [Use RUBISE in
automations](../automations.md) has worked examples.

This trigger runs an automation when the alarm goes off:

```yaml
triggers:
  - trigger: event
    event_type: home_alarm_triggered
```

Events never contain PINs or credential data. Don't fire RUBISE's own event
names yourself; use the services instead.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/ha-event-listen-dark.webp">
  <img src="../images/manual/ha-event-listen-light.webp" width="450" alt="The Events page in Home Assistant's Tools, listening to home_alarm_sensor_activity and showing the report of a kitchen window that opened.">
</picture>

The payloads below are examples. An event can carry extra fields.

## Alarm events

### `home_alarm_card_update`

Direction: emitted

When it fires: something the alarm card shows has changed, such as the alarm
state, sensor activity, a trigger or a command result.

Payload fields:

- `schema`
- `reason`
- `state`
- `ts`
- optional context such as `mode`, `sensor_id`, or `command`

Example:

```json
{
  "schema": "rubise_home_alarm_card_event_v1",
  "reason": "state_changed",
  "state": "armed_home",
  "ts": "2026-05-14T01:43:09+00:00"
}
```

Notes: used by the RUBISE alarm card. It doesn't fire every second during a
countdown; the card counts down by itself from the `ends_at` values in the
status API.

### `home_alarm_state_changed`

Direction: emitted and consumed

When it fires: the alarm changes state.

Payload fields:

- `alarm_entity`
- `old_state`
- `new_state`
- `armed_mode`
- `phase`
- `remaining_seconds`
- `ts`

Example:

```json
{
  "alarm_entity": "alarm_control_panel.home_alarm",
  "old_state": "arming_away",
  "new_state": "armed_away",
  "armed_mode": "armed_away",
  "phase": "armed",
  "remaining_seconds": null,
  "ts": "2026-05-06T12:00:00+00:00"
}
```

Notes: used by notifications, recipes and ESPHome Manager.

### `home_alarm_state_heartbeat`

Direction: emitted and consumed

When it fires: at regular intervals, even when nothing has changed.

Payload fields:

- `alarm_entity`
- `alarm_state`
- `armed_mode`
- `phase`
- `remaining_seconds`
- `ts`

Notes: ESPHome Manager uses it to keep devices showing the right state.

### `home_alarm_triggered`

Direction: emitted and consumed

When it fires: the alarm enters `triggered`.

Payload fields:

- `alarm_entity`
- `armed_mode`
- `triggered_at`
- `initial_sensor`
- `initial_sensor_id`
- `trigger_source`: `sensor`, `sos`, or `always_on` (a sensor in an Always on
  zone; `armed_mode` is `null` when the alarm was disarmed)
- `zone`
- `sensors`

Example:

```json
{
  "alarm_entity": "alarm_control_panel.home_alarm",
  "armed_mode": "armed_home",
  "triggered_at": "2026-05-06T12:01:00+00:00",
  "initial_sensor": "Hall PIR",
  "initial_sensor_id": "hall_pir",
  "zone": "Interior",
  "sensors": ["Hall PIR"]
}
```

Notes: used by notifications and ESPHome Manager. Each trigger is stored in
`alarm_triggers`.

### `home_alarm_entry_delay_started`

Direction: emitted

When it fires: a protected sensor starts the entry delay and the alarm enters
Pending.

Payload fields:

- `alarm_entity`
- `entry_delay_id`
- `alarm_incident_id`
- `sensor_id`, `sensor_name`, and `sensor_type`
- `zone`
- `armed_mode`
- `remaining_seconds`
- `started_at`

### `home_alarm_open_sensors`

Direction: emitted

When it fires: arming starts, or the alarm becomes armed, while door, window,
garage-door, or other open/close contacts that protect the target mode are open
or unavailable. Motion sensors are not checked.

Payload fields:

- `alarm_entity`
- `phase`: `arming` (at the arm request) or `armed` (when the exit delay ends)
- `mode`: the target armed mode
- `armed_policy`: `bypass` or `violation`
- `sensors`: open or unavailable contacts, each with `sensor_id`, `name`,
  `zone`, and `state` (`open` or `unavailable`)
- `allowed_open`: open contacts the mode allows to be open (never notified)

Notes: the `armed` phase drives the `armed_with_open_sensors` notification.
Under `bypass`, a known open contact is bypassed until it reports closed.
Under `violation`, each known open contact is handled as if it had just opened.
An unavailable contact is listed because RUBISE can't tell whether it is open.

### `home_alarm_alarm_still_triggered`

Direction: emitted

When it fires: the alarm is still triggered and a reminder is due. In timer
mode, that is when the reminder cooldown ends. In activity mode, it is the
first sensor activity after the cooldown; the cooldown ending is not enough.

Payload fields:

- `sensor_id`
- `sensor_name`
- `sensor_type`
- `duration`
- `since`
- `last_event`
- `mode`

Notes: does not change alarm state.

### `home_alarm_siren_silenced`

Direction: emitted

When it fires: someone uses **Silence siren** on a triggered-alarm notification (or the card command `silence_siren`) with disarm authority, while the alarm is triggered. It fires once per incident.

Payload fields:

- `alarm_entity`
- `incident_id`
- `user_id`

Notes: does not change alarm state; the incident and its escalation continue. Every RUBISE alarm panel stops its siren for this incident. Use it in an automation to switch off physical sirens.

### `home_alarm_false_alarm`

Direction: emitted

When it fires: someone uses **Mark false alarm** (or the card command `false_alarm`) and the disarm succeeds.

Payload fields:

- `alarm_entity`
- `incident_id`
- `user_id`

Notes: the alarm is disarmed exactly as by a normal disarm, and the audit log records a `false_alarm` entry for the incident. A duress PIN takes the same silent duress path as a disarm.

### `rubise_home_alarm_alarm_escalated`

Direction: emitted

When it fires: alarm escalation is on and set to fire an event, and the alarm
is still triggered when the escalation delay ends.

Payload fields:

- `source`: `alarm`
- `incident_id`
- `alarm_state`: the state when the event fires
- `profile` and `behavior`: `null` for an alarm
- `started_at` and `escalated_at`
- `delay_seconds`
- `repeat_index`: `1` for the first escalation, then one more for each repeat
- `targeted_devices`: the notification devices RUBISE messaged itself; empty when none are chosen
- `is_test`: `true` only for a test; left out otherwise

Notes: you can change the event name. The default event does not change the
alarm state. The payload doesn't name the sensor; `home_alarm_triggered` with
the same `incident_id` does.

`is_test` is set by the panel's test event button (with `repeat_index` `0`), and when an SOS test with **Trigger alarm** started the alarm. An alarm that a real sensor starts is never marked, even if you set it off to test. A **Trigger alarm** test stops being marked when a real SOS or an Always on sensor joins it, or, if the alarm was armed, any sensor the alarm is watching.

### `home_alarm_user_absence_changed`

Direction: emitted

When it fires: a person is marked Absent, their absence is changed or ended, or it expires.

Payload fields:

- `user_id` and `name`
- `reason`: `started`, `changed`, `ended`, or `expired`
- `since`
- `until` (for `started` and `changed`; `null` means until someone ends it)
- `on_hold`: `true` when, after this change, the whole household is marked
  Absent and the household safeguard holds it, so nobody counts as absent

The alarm panel entity also carries `absent_users` (names of everyone whose
absence is in effect) and `absence_on_hold` attributes for automation
conditions.

While someone is absent, alarm notifications to their targets are recorded in
Notification History as skipped with `failure_code: "user_absent"`. SOS and
duress alerts still reach them.

### `home_alarm_security_alert`

Direction: emitted and consumed

When it fires: a wrong PIN, the start of a lockout, an attempt during a
lockout, or a wrong PIN for a protected setting.

`event_type` says which one it is, and the other fields depend on it.

Examples:

```json
{"event_type": "failed_pin", "attempted_action": "disarm", "ts": "2026-05-06T12:02:00+00:00"}
```

```json
{"event_type": "lockout_triggered", "lock_duration_seconds": 60, "lockout_count": 2, "ts": "2026-05-06T12:03:00+00:00"}
```

Notes: lockout events can send a notification, depending on your notification
rules.

### `home_alarm_notification_history_invalidated`

Direction: emitted and consumed internally

When it fires: a change to the notification history has been saved to disk.
That can be a new notification, a delivery update, a receipt, someone using the
notification, or clearing it.

Payload fields:

- `feeds`: a list that currently contains only `notifications`

Notes: ordinary updates are saved together at the history flush interval (10
seconds by default, 2 to 60). Delivery IDs and receipts are saved at once. If
saving fails, RUBISE tries again and fires the event after it succeeds. The
event contains no notification text, identifiers or device secrets. Phones
receive it as `feed_invalidated`, a hint to refresh, and a phone that
reconnects refreshes its whole Inbox anyway.

## Sensor events

### `home_alarm_sensor_activity`

Direction: emitted

When it fires: RUBISE accepts a report from a sensor. This comes before it
checks the alarm mode and zone to decide whether to start a delay or trigger
the alarm.

Payload fields:

- `sensor_id`, `sensor_name`, and `sensor_type`
- normalized `event` and `state`
- `mode`
- `source_type` and `source`
- `ts`

Firing an event with this name yourself does not create a sensor reading in
RUBISE.

ESPHome Manager passes it to State Checkers as `sensor_activity`, except for duress
buttons.

### `home_alarm_unconfirmed_activity`

Direction: emitted

When it fires: a sensor in a zone with two-sensor confirmation tripped while
armed and no different sensor in that zone confirmed it within the window. The
alarm did not trigger. The trip is also recorded in the sensor's activity
history with event `unconfirmed`.

Payload fields:

- `sensor_id` and `sensor_name`
- `zone_id` and `zone_name`
- `window_seconds`
- `mode`
- `first_trip_at`

Firing this event yourself does not affect the alarm.

### `home_alarm_sensor_anomaly`

Direction: emitted and consumed

When it fires: a monitored sensor has been quiet for longer than RUBISE has
learned to expect from it.

Payload fields:

- `sensor_id`
- `sensor_name`
- `sensor_type`
- `last_seen`
- `elapsed_days`
- `expected_days`
- `threshold_days`
- `pattern`
- `pattern_confidence`

Notes: used by notifications.

### `home_alarm_sensor_restored`

Direction: emitted and consumed

When it fires: a sensor that was reported as silent sends activity again.

Payload fields:

- `sensor_id`
- `sensor_name`
- `sensor_type`
- `restored_at`
- `elapsed_days`

Notes: ESPHome Manager passes it to devices as `sensor_activity`.

### `home_alarm_esphome_rf_sensor_event`

Direction: emitted

When it fires: an ESPHome device sends a finished sensor event rather than raw
RF frames.

Payload fields:

- `source_type`
- `source_id`
- `sensor_id`
- `sensor_name`
- `sensor_type`
- `event`
- `state`
- `alarm_state`
- `entity_id`
- `ts`
- `raw`

Notes: the alarm handles the same payload as a sensor report.

## Integrated RF Bridge events

These fire only while the integrated RF Bridge is on (`rf_bridge.enabled`).

### `home_alarm_rf_bridge_burst`

Direction: emitted

When it fires: a receiver sends a burst of raw RF frames.

Payload fields:

- `device`
- `ts`
- `payload`
- `alarm_state`
- `alarm_entity`
- `intent`

### `home_alarm_rf_bridge_frame`

Direction: emitted

When it fires: once for each frame in a burst.

Payload fields:

- `device`
- `ts`
- `frame`
- `alarm_state`
- `alarm_entity`
- `intent`

### `home_alarm_rf_bridge_sensor_event`

Direction: emitted and consumed

When it fires: RF Bridge recognizes a paired sensor and accepts its report.

Payload fields:

- `sensor_id`
- `sensor_name`
- `sensor_type`
- `state`
- `variant`
- `variants_seen`
- `confidence`
- `ts`
- `bridges`
- `alarm_state`
- `alarm_entity`
- `intent`

Example:

```json
{
  "sensor_id": "sensor_4",
  "sensor_name": "Hall",
  "sensor_type": "pir",
  "state": "motion",
  "variant": "12345:1",
  "variants_seen": ["12345:1"],
  "confidence": 0.8,
  "bridges": ["alarm-relay"],
  "intent": "candidate"
}
```

Notes: used by the alarm, ESPHome Manager and the optional RF binary sensors.

### `home_alarm_rf_bridge_sensor_low_battery`

Direction: emitted and consumed

When it fires: a paired sensor sends the code confirmed as its low-battery
signal. It fires once, until the battery counts as good again: after 20
recognized activations without the code, RUBISE clears `low_battery` without
firing an event.

Payload fields:

- `sensor_id`
- `sensor_name`
- `sensor_type`
- `battery_code`
- `confidence`
- `first_seen`
- `suspected`

Notes: a low battery never triggers the alarm.

## RF Bridge pairing events

### `home_alarm_rf_bridge_pairing_started`

Direction: emitted and consumed

When it fires: pairing starts.

Payload fields:

- `expires_in`
- `started_at`
- `source`
- `window_seconds`
- `final_expires_at`
- `safety_window_sec`
- `ts`
- `window_bounds`

### `home_alarm_rf_bridge_pairing_succeeded`

Direction: emitted and consumed

When it fires: pairing adds a new sensor.

Payload fields:

- `status`
- `sensor_id`
- `sensor_data`
- `signature`
- `trigger_capable_codes`
- `stats`
- `pairing_profile`

### `home_alarm_rf_bridge_pairing_failed`

Direction: emitted and consumed

When it fires: pairing ends without receiving enough of the sensor's signal.

Payload fields:

- `status`
- `reason`
- `stats`
- `pairing_profile`

### `home_alarm_rf_bridge_pairing_failed_duplicate`

Direction: emitted and consumed

When it fires: the signal belongs to, or clashes with, a sensor that is already
paired.

Payload fields:

- `status`
- `reason`
- `conflicting_sensor_id`
- `signature`
- `trigger_capable_codes`
- `stats`
- `pairing_profile`

## External compatibility events

Other integrations and older automations may expect the standalone RF Bridge's
event names. With `rf_bridge.emit_compat_events` on, RUBISE also fires its RF
events under these names:

- `rf_bridge_burst`
- `rf_bridge_frame`
- `rf_bridge_sensor_event`
- `rf_bridge_sensor_low_battery`
- `rf_bridge_pairing_started`
- `rf_bridge_pairing_succeeded`
- `rf_bridge_pairing_failed`
- `rf_bridge_pairing_failed_duplicate`

Direction: emitted only. RUBISE ignores `rf_bridge_*` events fired by anything
else, so it never reacts to its own.

Every one of these events carries:

```json
{
  "rf_bridge_origin": "home_alarm_integrated",
  "rf_bridge_source_mode": "integrated",
  "home_alarm_rf_bridge": true
}
```

The other fields are:

- `rf_bridge_burst`: `device`, ISO-8601 `ts`, normalized `payload` frame array,
  `alarm_state`, `alarm_entity`, and `intent`.
- `rf_bridge_frame`: `device`, ISO-8601 `ts`, one normalized `frame`, alarm
  context, and `intent`.
- `rf_bridge_sensor_event`: `sensor_id`, `sensor_name`, `sensor_type`, `state`,
  `variant`, `confidence`, ISO-8601 `ts`, `bridges`, alarm context, and `intent`.
- `rf_bridge_sensor_low_battery`: sensor identity/type, `battery_code`,
  `confidence`, ISO-8601 `first_seen`, and `suspected`.
- `rf_bridge_pairing_started`: ISO-8601 `started_at`, expiry/window fields,
  source, profile, and safety-window bounds.
- Pairing result events: `status`, a `reason` where there is one, the sensor or
  the sensor it clashes with, the profile, and some diagnostic fields.

The Help page in RF Bridge lists every field with examples. RF codes and sensor
IDs say a lot about your home, so don't send them to systems you don't trust.

## ESPHome Manager events

### `home_alarm_esphome_intent`

Direction: emitted

When it fires: a managed ESPHome device calls any of its RUBISE services.

Payload fields:

- `managed_id`
- `label`
- `role`
- `esphome_node_name`
- `intent`
- `payload`
- `ts`

### `home_alarm_esphome_keypad_intent`

Direction: emitted and consumed

When it fires: a managed Alarm Panel calls its `keypad_intent` service.

Payload fields:

- the same fields as `home_alarm_esphome_intent`
- `payload` holds the details of the keypad, RFID or fingerprint request

Notes: used by Credential Manager. A duress intent is published with `intent`
and `profile` `sos` and `behavior` `standalone_sos`, here and in
`home_alarm_esphome_intent`, unless [duress details are
included](#duress-event-payloads).

### `home_alarm_esphome_pairing_signal`

Direction: emitted

When it fires: a managed ESPHome relay calls `pairing_signal`.

### `home_alarm_esphome_status_ping`

Direction: emitted

When it fires: a managed ESPHome device calls `status_ping`. If the device's
role shows the alarm state, ESPHome Manager answers with an update.

### `home_alarm_esphome_fingerprint_enrollment_progress`

Direction: emitted

When it fires: a managed Credential Reader reports another scan while a
fingerprint is being enrolled. The payload names the device and includes what
it sent and a timestamp. The credential doesn't exist yet; it is created when
the reader reports success and RUBISE has saved it.

### `home_alarm_esphome_fingerprint_enrollment_result`

Direction: emitted

When it fires: a managed Credential Reader reports that enrolling a fingerprint
finished, was cancelled or failed. ESPHome Manager also fires
`home_alarm_esphome_keypad_intent` with the same result, which is the one
Credential Manager acts on.

### `home_alarm_esphome_fingerprint_firmware_status_v2`

Direction: emitted

When it fires: a managed fingerprint reader answers a
`fingerprint_status_request`. The event identifies the reader; `payload`
contains the request ID, boot session, manifest sequence, protection method and
native stage, component version and commit, supported operations, the state of
the Grow module and its slots, and a failure reason if there is one. It never
contains passwords or fingerprint data.

Notes: RUBISE treats the firmware as ready only after an answer to its latest
request. Other activity from the device, or an answer from before a restart,
doesn't count.

### `home_alarm_esphome_reader_status`

Direction: emitted

When it fires: a dedicated Credential Reader reports its state. No settings
change.

### `home_alarm_esphome_reader_feedback_acknowledged`

Direction: emitted

When it fires: a Credential Reader confirms that it received RUBISE's feedback
for a scan. The confirmation can't sign anyone in or allow an alarm action.

## Credential events

### `home_alarm_credential_enrollment_started`

Direction: emitted

When it fires: an administrator starts enrolling an RFID tag or fingerprint, or
asks an Alarm Panel to scan one (`source` `mobile_registration_request`, with
`source_device_id` and `request_id`).

### `home_alarm_credential_enrollment_progress`

Direction: emitted

When it fires: enrolling a fingerprint, or adopting one already stored in the
reader, moves to its next step: another scan, a match, saving, checking the
stored slots, or choosing the person.

Payload fields include the credential type, reader identifiers, state and scan
count, and the matched slot when an adopted fingerprint is waiting for you to
choose its owner. The event never contains the module password, fingerprint
data or anything that could be used to operate the alarm.

### `home_alarm_credential_enrollment_completed`

Direction: emitted

When it fires: a tag or fingerprint has been enrolled.

For a tag, that is after the second, matching scan has been saved. A code or
tag registered from the RUBISE app is saved after one scan and has `source`
`mobile_registration`, the registering device in `source_device_id`,
`confirmed_by`, `capture` (`camera` or `nfc`) and the masked value. For a
fingerprint, it is after the reader reports success and Credential Manager has
saved which slot it uses.

### `home_alarm_credential_enrollment_scan_captured`

Direction: emitted

When it fires: a tag has been scanned once and RUBISE is waiting for the
second, matching scan.

Payload fields include the credential type, reader ID, masked value and
`verification_required`. Raw UIDs, tag UUIDs and alias hashes are left out.

### `home_alarm_credential_enrollment_verified`

Direction: emitted

When it fires: the second scan of a tag matches the first. RUBISE then saves
the tag straight away. The event itself doesn't allow the tag to operate the
alarm.

### `home_alarm_credential_enrollment_failed`

Direction: emitted

When it fires: enrollment fails, for example because the credential is already
registered, the device or finger number isn't valid, the user no longer exists
or the device failed. It also fires when the fingerprint module's saved slots
don't match, and with `reason` `fingerprint_slot_owned` when the finger already
belongs to someone.

### `home_alarm_credential_enrollment_cancelled`

Direction: emitted

When it fires: enrollment is cancelled by a person, the device or RUBISE, or
runs out of time. A scan on an Alarm Panel also reports `reason` `replaced`
when a new request for the same panel replaces it.

### `home_alarm_credential_authenticated`

Direction: emitted

When it fires: RUBISE accepts a tag or fingerprint. If the person scans first,
this starts a 30-second session that is good for one action; the scan does not
arm or disarm by itself. On a panel where the person chooses the action first,
that action can now go ahead, subject to the usual checks.

Payload fields may include:

- `credential_type`
- `user_id`
- `user_name`
- `reader_id` and `reader_name`
- `session_id` and `expires_at` for scan-first authentication
- `requested_action`
- `pending_action_id`
- `source`
- a masked credential value, or the fingerprint slot and match confidence
- `ts`

The event never includes raw credential values or anything that could be reused
to operate the alarm.

### `home_alarm_credential_denied`

Direction: emitted

When it fires: a scan is refused. The credential, alias, reader or user may be
unknown or disabled, the person's role or access times may not allow it, or the
action they chose may not be possible.

A refused scan also ends an earlier session that hasn't been used yet. A repeat
scan ignored by the reader's cooldown neither extends nor ends it.

### `home_alarm_credential_pin_required`

Direction: emitted

When it fires: a recognized tag or fingerprint is configured for **Credential,
then PIN**, so nothing is authorized until that person enters their PIN.
`home_alarm_credential_authenticated` does not fire for this scan.

Payload fields cover the person, the reader, the requested and pending action
and the masked value, plus `requires_pin: true` and `expires_at`. The action
fields are empty when no action was chosen before the scan. The event never
contains the PIN or raw credential value.

### `home_alarm_temporary_access_denied`

Direction: emitted

When it fires: someone uses a valid PIN, tag, fingerprint or protected action,
but their temporary access is off, hasn't started, has expired or isn't valid,
or their user account is disabled.

Payload fields:

- `user_id`
- `user_name`
- `role`
- `action`
- `reason`
- `status`
- `starts_at`
- `ends_at`
- `source`
- `reader_id`
- `reader_name`
- `ts`

Notes: the event does not include PINs, tag IDs, RFID UIDs, fingerprint secrets
or credential hashes. If you show it on a reader that others can see, use a
neutral message such as "Access unavailable".

### `home_alarm_tag_run`

Direction: emitted

When it fires: someone scanned a tag from [Recipes → Tags](../panels/recipes.md#make-a-tag)
with the RUBISE app or at a tag reader, and its actions ran. A refused scan
doesn't fire it, but is listed under **Activity** in the Credential Manager.

Which event a scan fires depends on the tag:

| Scan | Event |
|---|---|
| A tag that runs actions | `home_alarm_tag_run` |
| A personal tag at a reader | `home_alarm_credential_authenticated` or `home_alarm_credential_denied` |
| A Home Assistant tag, or a tag with **Start Home Assistant automations too** | Home Assistant's own `tag_scanned` |

A tag that runs actions never fires `home_alarm_credential_authenticated`,
because it doesn't show who scanned it.

Payload fields:

- `tag_id`
- `name`
- `ok`: `false` if at least one action failed
- `alarm_action`: what the alarm did for this tag, such as `arm_night` or
  `disarm`, or `null`
- `user_id` and `user_name`: `null` if the tag is open to anyone on a panel or at
  a reader, or a duress PIN was used
- `device_name`: the phone, Alarm Panel or tag reader

Notes: `tag_id` is RUBISE's own ID for the tag. The code on the sticker or label
is never in the event.

## SOS events

### `home_alarm_sos_triggered`

Direction: emitted and consumed

When it fires: an SOS or duress alert is raised by an SOS PIN, a configured
source or a manual test.

Payload fields:

- `incident_id`
- `trigger_type`
- `trigger_source`
- `behavior`
- `profile`: `sos`. It is `duress` only when [duress details are included](#duress-event-payloads)
- `alarm_state_before`
- `alarm_state_after`
- `ts`
- `entity_id` and `sensor_id`, only for an ordinary SOS whose source has them

Notes: `rubise_home_alarm_sos_incident_created` fires with the same payload. A duress incident is published as described under [Duress event payloads](#duress-event-payloads).

An ordinary SOS that arrives during an active duress incident joins that incident and is published with the incident's `incident_id`, in the same form. It does not sound the alarm, even if that source is set to, and it is not sent to the device that raised duress. Other responders are told in the same silent form.

### `home_alarm_sos_cleared`

Direction: emitted and consumed

When it fires: an active SOS is cleared.

Payload fields:

- `incident_id`
- `cleared_by`
- `profile`
- `behavior`
- `source_type`
- `source`
- `ts`

Notes: `rubise_home_alarm_sos_incident_cleared` fires with the same payload. A duress incident is published as described under [Duress event payloads](#duress-event-payloads).

How an incident ends: a duress or SOS PIN starts or extends it and never ends it. A normal PIN at a physical panel ends it, also while the alarm is already disarmed. This applies to a registered ESPHome keypad and an approved shared wall panel, and it does not depend on `require_admin_pin_to_clear`. A phone, the Home Assistant card, an API or service call, MQTT, a credential reader, a schedule, or an automation does not end an incident by disarming. The Active incidents page on an authorized phone stays available.

Every clear fires this event and `rubise_home_alarm_sos_incident_cleared`, and MQTT publishes `SOS_CLEARED`, whichever path ended the incident: a normal PIN at a physical panel, the Active incidents page on a phone, the web panel, a notification action, the incident control PIN, or a clear after a restart. A duress clear is published in the same form as an ordinary silent SOS raised with a PIN (see [Duress event payloads](#duress-event-payloads)), so an incident that was seen to start is also seen to end. Reminders, escalation, alerts, and ESPHome displays stop, and phones refresh, from this event. A panel clear is recorded in the admin-only SOS audit as `sos_cleared` with `cleared_via: physical_panel_pin`, `panel_kind`, `panel_device_id`, and `actor_user_id`.

"SOS cleared" reactions do not run when a duress incident ends, whichever path cleared it and whether or not duress details are included, because a visible action could reveal that a hidden incident ended. Skipped reactions are recorded only in the admin-only SOS audit as `sos_cleared_reactions_skipped`, with `incident_id` and `reaction_ids`.

The stored `auto_clear_on_disarm` setting no longer does anything.

### `home_alarm_sos_acknowledged`

Direction: emitted

When it fires: an active SOS or duress incident is acknowledged.

Payload fields:

- `incident_id`
- `acknowledged_by`
- `profile`
- `behavior`
- `ts`

Notes: `rubise_home_alarm_sos_incident_acknowledged` fires with the same payload. It carries no source. A duress incident is published with `profile: sos`, `behavior: standalone_sos`, and `acknowledged_by: SOS incident control PIN`.

### Duress event payloads

By default, every public SOS event for a duress incident has the same fields and values as an ordinary silent SOS raised with a PIN:

| Field | Published value |
| --- | --- |
| `profile` | `sos` |
| `behavior` | `standalone_sos` |
| `trigger_type`, `source_type` | `pin` |
| `trigger_source`, `source` | `{"action": "disarm", "profile": "sos"}` |
| `alarm_state_before` | the same value as `alarm_state_after` |
| `entity_id`, `sensor_id` | left out |
| `cleared_by`, `acknowledged_by` | `SOS incident control PIN` |

`cleared_by` and `acknowledged_by` name who ended or acknowledged an ordinary SOS, or how (`SOS incident control PIN`, `Smart Alarm Card`, `config_panel`). For a duress incident they are always `SOS incident control PIN`, a label ordinary acknowledgements and clears made with the incident control PIN also carry, so the person and the path are not published. The admin audit and the SOS runtime keep the real actor.

An SOS test keeps its `is_test` marker, `source`, `label`, and `trigger_type`, so an automation cannot take it for a real SOS. `rubise_home_alarm_sos_escalated` lists every configured target in `targeted_devices`, so the phone that raised duress does not stand out by its absence.

RUBISE keeps the real details internally and in the admin audit. Its own
notifications, escalation and Active incidents page work from those, as do the
rules that keep automations quiet and leave out the device that raised duress.

ESPHome nodes built by RUBISE receive the same neutral `sos_triggered`. Their firmware does nothing with this action. A node with hand-written YAML is not sent a duress `sos_triggered`, because RUBISE cannot know whether it would sound for the neutral value. Each node gets the `sos_cleared` for an incident only if it was sent that incident's start, so RUBISE-built nodes get the neutral clear and hand-written nodes get neither.

The MQTT mirror never retains a message that names duress. When the mirror starts, it removes such a message left on the event topic by an earlier version.

**Include duress details in events** (`security.sos.include_duress_details_in_events`, default off) is for private monitoring. When it is on, these events carry the real `profile`, `behavior`, `trigger_type`, and alarm states, ESPHome nodes all receive them, and `cleared_by` and `acknowledged_by` name the real actor. Anything subscribed to Home Assistant events or MQTT can then see that duress was used. Device, node, sensor, entity, label, and request identifiers are still removed from `trigger_source` and `source`, and MQTT still does not retain these messages. "SOS cleared" reactions stay off for duress.

### `rubise_home_alarm_sos_escalated`

Direction: emitted

When it fires: SOS / Duress escalation is on and set to fire an event, and the
incident is still unresolved when the escalation delay ends.

Payload fields:

- `source`: `sos`
- `incident_id`
- `alarm_state`: the state when the event fires
- `profile` and `behavior`
- `started_at` and `escalated_at`
- `delay_seconds`
- `repeat_index`: `1` for the first escalation, then one more for each repeat
- `targeted_devices`: the notification devices RUBISE messaged itself; empty when none are chosen
- `is_test`: `true` only for a test; left out otherwise

Notes: you can change the event name. The default event does not acknowledge,
clear or change the incident. `is_test` is set by the panel's test event button
(with `repeat_index` `0`), and when only a panel test raised the incident. A
real SOS that joins a test incident removes it. A duress incident is published
as described under [Duress event payloads](#duress-event-payloads).

## Recovery and configuration events

### `home_alarm_transition_recovered`

Direction: emitted

When it fires: arming was interrupted, for example by a restart, and can't
safely continue, so RUBISE returns the alarm to Disarmed. RUBISE checks for
this at startup, while the alarm is arming, and when asked.

Payload fields:

- `code` and optional safe `detail`
- `transition_id`
- `target_state`
- `at`

System Health may report it, but the alarm itself does the recovery.

### `home_alarm_config_changed`

Direction: emitted and consumed

When it fires: a change to the configuration has been saved.

Payload:

```json
{
  "revision": 42,
  "domain_revisions": {"modes": 4},
  "updated_at": "2026-07-28T12:00:00.000Z",
  "source": "panel",
  "operation_id": "save-...",
  "domains": ["modes"]
}
```

Notes: the payload says which parts changed and in what order, never the values
or any secrets. An open panel uses it to load changes made elsewhere, without
discarding edits you haven't saved. Saving history or the alarm's current state
does not fire it.

### `home_alarm_runtime_application`

Direction: emitted

When it fires: a configuration change has been saved and RUBISE has tried to
apply it to the running alarm.

Payload fields:

- `operation_id`
- `runtime_application`: the result, and which parts of RUBISE it affects

Notes: if applying the change fails, it stays saved. The event contains no
configuration values, credentials or secrets.

## Use other events as sensors

RUBISE can also treat events from other integrations as sensor reports. Connect
`event.*` entities, chosen from the list or entered by ID, in **Devices → Event
Sources**. Map bus events without an entity in **Sensors → External Event
Normalization**. Events you haven't set up are ignored. See
[Devices](../panels/devices.md#turn-a-home-assistant-event-into-sensor-reports)
and [Sensors](../panels/sensors.md#turn-a-home-assistant-event-into-sensor-reports).

## Event names in notification rules

Notification rules use their own names for events. Not all of them exist as
Home Assistant events:

- `alarm_triggered`
- `armed`
- `disarmed`
- `failed_pin`
- `locked_out`
- `sensor_anomaly`
- `sos_triggered`
- `sensor_alert`

A custom notification target can also fire any Home Assistant event you name.

## Sensor Alert event

### `rubise_home_alarm_sensor_alert`

Direction: emitted

When it fires: a Sensor Alert rule sends a notification, and firing events for
Sensor Alerts is turned on.

Payload fields include the rule's ID and name, source type, sensor ID and name,
zone IDs and names, severity, whether the schedule matched, targets and a
timestamp.

Notes: does not change the alarm state.
