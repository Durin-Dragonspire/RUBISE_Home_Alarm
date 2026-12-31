# Services

Every service RUBISE offers, with its fields. A *service*, which Home Assistant
also calls an *action*, is a command you can run from an automation, a script or
**Settings → Tools → Actions** (**Developer tools** in older versions).

If you're writing your first automation, start with
[Use RUBISE in automations](../automations.md). You may not need one:
[Recipes](../panels/recipes.md) cover the common cases without YAML.

This arms Away:

```yaml
action: alarm_control_panel.alarm_arm_away
target:
  entity_id: alarm_control_panel.home_alarm
```

The names of RUBISE's own services all start with `home_alarm`.

The MQTT bridge has no services. You reload it and send test messages from
[MQTT Manager](../panels/mqtt.md).

## Alarm control panel services

Home Assistant's standard `alarm_control_panel` services work with
`alarm_control_panel.home_alarm`:

```yaml
action: alarm_control_panel.alarm_arm_home
target:
  entity_id: alarm_control_panel.home_alarm
data:
  code: "1234"
```

```yaml
action: alarm_control_panel.alarm_disarm
target:
  entity_id: alarm_control_panel.home_alarm
data:
  code: "1234"
```

You can arm Home, Away, Night, Vacation and Custom Bypass, and disarm.

By default, these services arm without a PIN but need a valid one to disarm.
You can change that under **System → External Platforms** (stored as
`compatibility.external_platforms.pin_policy`). A PIN sent this way goes
through the same lockout and role checks as one typed in the panel.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/ha-action-arm-dark.webp">
  <img src="../images/manual/ha-action-arm-light.webp" width="760" alt="The Actions page in Home Assistant's Tools, with Arm alarm away chosen for the Home Alarm entity.">
</picture>

## Integrated RF Bridge services

These services exist only while the integrated RF Bridge is enabled. If you
also run the standalone RF Bridge integration, RUBISE leaves its `rf_bridge.*`
services alone.

### `home_alarm.rf_bridge_boot_announce`

Records when a receiver started.

Fields:

- `device`: device/relay name; default `unknown`
- `source`: source string; default `homeassistant`

Example:

```yaml
action: home_alarm.rf_bridge_boot_announce
data:
  device: alarm-relay
  source: esphome
```

Notes: writes `rf_bridge.anchors[device]`.

### `home_alarm.rf_bridge_start_pairing`

Starts listening for a new RF sensor to pair.

Fields:

- `source`: optional source label; default `service`
- `window_seconds`: optional length of the pairing window, kept within RF
  Bridge's limits

Example:

```yaml
action: home_alarm.rf_bridge_start_pairing
data:
  source: service
  window_seconds: 30
```

Notes: emits `home_alarm_rf_bridge_pairing_started`.

### `home_alarm.rf_bridge_ingest`

Passes raw RF frames from a receiver to RF Bridge.

Fields:

- `device`: bridge/relay name
- `payload`: list of frame objects or JSON string containing a list

Example:

```yaml
action: home_alarm.rf_bridge_ingest
data:
  device: alarm-relay
  payload:
    - v: "12345:1"
      p: 1
      bits: 24
```

Notes: fires the burst and frame events. The frames are used for pairing and
for recognizing sensors, so a known sensor also fires its sensor event.

### `home_alarm.rf_bridge_export_sensors`

Saves the paired RF sensors to a JSON file.

Fields:

- `filename`: optional filename; default `sensors_<timestamp>.json`

Example:

```yaml
action: home_alarm.rf_bridge_export_sensors
data:
  filename: rf_bridge_backup.json
```

Notes: writes under `/config/home_alarm_rf_bridge_backups`. `filename` must be a plain filename. Absolute paths, subdirectories, `..`, and empty names are rejected with `invalid_filename` or `backup_path_forbidden`.

### `home_alarm.rf_bridge_import_sensors`

Loads paired RF sensors from a backup file.

Fields:

- `filename`: required file name under `/config/home_alarm_rf_bridge_backups`
- `mode`: `merge` or `replace`; default `merge`

Example:

```yaml
action: home_alarm.rf_bridge_import_sensors
data:
  filename: rf_bridge_backup.json
  mode: merge
```

Notes:

- the RF Bridge HTTP API uses other names for these modes.
- `merge` skips sensors that were excluded or suppressed, and logs a warning. `replace` pairs them again and drops the old exclusion or suppression.
- `replace` raises `sensor_id_conflict_requires_explicit_resolution` when the file uses the ID of a different excluded or suppressed sensor.
- `filename` must be a plain filename inside `/config/home_alarm_rf_bridge_backups`.
- missing files raise `backup_file_not_found`.

### `home_alarm.rf_bridge_reset_sensor_learning`

Makes RF Bridge forget what it has learned about a paired sensor.

Fields:

- `sensor_id`: required
- `mode`: `reset_learning_only` or `reset_learning_and_override`

Example:

```yaml
action: home_alarm.rf_bridge_reset_sensor_learning
data:
  sensor_id: sensor_4
  mode: reset_learning_only
```

Notes:

- `reset_learning_only` keeps the sensor type you chose.
- `reset_learning_and_override` resets the stored type to `unknown`.

## ESPHome Manager registered services

For each enabled managed device, ESPHome Manager registers services that the
device calls to reach RUBISE. They are named:

`home_alarm.<esphome_node_name>_<profile_key>`

Before 1.1.0 they were in the `esphome` domain. See
[Upgrading to RUBISE 1.1.0](esphome.md#upgrading-to-rubise-110).

Which ones exist depends on the device's role:

- relay incoming: `rf_sensor_event`, `relay_transport_probe`, `pairing_signal`, `status_ping` (legacy)
- state checker incoming: `status_ping`
- alarm panel incoming: `arm_home`, `arm_away`, `arm_night`, `arm_vacation`, `arm_custom_bypass`, `disarm`, `status_ping`, `keypad_intent`, `credential_scan`
- credential reader incoming: `status_ping`, `credential_scan`, `reader_status`, `fingerprint_enrollment_progress`, `fingerprint_enrollment_result`, `reader_feedback_acknowledged`

Examples:

```yaml
action: home_alarm.alarm_relay_rf_sensor_event
data:
  payload:
    - v: "12345:1"
      p: 1
```

```yaml
action: home_alarm.alarm_panel_keypad_intent
data:
  intent: rfid_tag
  tag_uid: "04AABBCC"
  requested_action: arm_home
  pending_action_id: abc123
```

Notes:

- RUBISE sends nothing to a current relay. The relay calls
  `<node>_relay_transport_probe` to check its connection. The older
  `<node>_alarm_state_update` still works, but RUBISE doesn't use it to judge
  whether the relay is reachable.
- RUBISE sends a State Checker the alarm state, triggers, sensor activity, RF
  pairing and SOS status.
- An Alarm Panel gets the same, plus credential enrollment feedback, command
  results, the PIN policy and fingerprint enrollment control.
- A Credential Reader gets only credential enrollment feedback, reader
  feedback, identify requests and fingerprint enrollment control. It passes on
  what it reads and never decides whether an alarm action is allowed.
- ESPHome Manager calls only the services that belong to the device's role. If
  the device is missing one or has renamed it, RUBISE records a delivery
  failure and the alarm state doesn't change.

## Credential and SOS services

There are no `home_alarm.*` services for credentials or SOS. They are handled
in the panel, the app and managed ESPHome devices.
