# MQTT reference

The topics, payloads, commands and results of RUBISE's optional MQTT bridge, for
connecting a wall panel, Node-RED, an MQTT-only sensor, a dashboard or a second
Home Assistant.

Set MQTT up in [MQTT Manager](../panels/mqtt.md) first. With publishing turned
on, for example, a dashboard can subscribe to `home_alarm/state` and show
`armed_away` as soon as the alarm is armed.

## What MQTT does here

With MQTT, devices and apps send messages to named topics, and other devices
subscribe to the topics they need. A broker passes the messages between them.

RUBISE Home Alarm uses MQTT only to pass messages. RUBISE itself still makes
every decision about the alarm.

A command sent over MQTT goes through the same checks as one from the panel:
the PIN, the lockout, the user's role and whether the mode is enabled. SOS PINs
work the same way. The command is recorded in history and can set off
notifications, recipes and sensor alerts.

A sensor message over MQTT is handled like a report from any other sensor,
whether that comes from RF Bridge, ESPHome or a Home Assistant entity.

The bridge, its commands, sensor messages and MQTT Discovery are each off until
you turn them on.

## Before you start

You need:

1. Home Assistant's MQTT integration configured and connected to a broker.
2. RUBISE Home Alarm installed and loaded.
3. The RUBISE **MQTT Manager** tab.
4. A test client such as MQTT Explorer, Node-RED, or `mosquitto_pub`.

If the MQTT Manager says `MQTT unavailable`, Home Assistant's MQTT integration
is not loaded or not connected. The alarm still works normally, but the bridge
can't send or receive anything.

### Where the broker runs

Home Assistant, RUBISE and all your MQTT devices share one broker. Most people
use the Mosquitto Broker add-on on Home Assistant OS, but Mosquitto on another
trusted machine, or a broker already connected to Home Assistant, works too.

RUBISE sends and receives through Home Assistant's MQTT integration. It has no
broker connection of its own and stores no broker usernames, passwords or
certificates. Set the connection up under **Settings -> Devices & services ->
MQTT**.

The broker address used by `mosquitto_pub` is the address of the broker machine from the client machine:

- `127.0.0.1` means the same machine that is running `mosquitto_pub`.
- A Windows computer connecting to a broker on Home Assistant must normally use the Home Assistant host's LAN name or IP, not `127.0.0.1`.
- Port `1883` is usually unencrypted MQTT and `8883` MQTT over TLS, but your
  broker may be set up differently.
- Authenticated clients may require `-u <USERNAME>` and the client's secure password option. TLS clients may also require `--cafile` or related certificate options.

Keep command and credential topics on a trusted network. Don't put broker
passwords in RUBISE fields or in diagnostics you share.

To add sensors with the guided setup, or import them from Zigbee2MQTT, see
[MQTT Manager](../panels/mqtt.md).

## Quick start: publish your first command

This example arms Home mode.

1. In MQTT Manager -> Publishing, enable **Enable MQTT bridge**.
2. In MQTT Manager -> Commands, enable **Enable command topic**.
3. Keep **Require PIN for commands** enabled.
4. Confirm the command topic is `home_alarm/command`.
5. Confirm command results are enabled and the result topic is `home_alarm/command_result`.
6. Subscribe to `home_alarm/command_result` in MQTT Explorer or another client.
7. Publish this JSON to `home_alarm/command`:

```json
{"command":"ARM_HOME","code":"0012","request_id":"arm-1","expires_at":"2026-09-08T14:30:30Z","source":"my_test"}
```

Use a valid RUBISE user PIN for `code`. Keep it as a string so leading zeroes are preserved.

Expected accepted result:

```json
{
  "schema": "rubise_home_alarm_mqtt_v1",
  "type": "command_result",
  "request_id": "arm-1",
  "source": "my_test",
  "command": "ARM_HOME",
  "accepted": true,
  "state": "arming",
  "message": "Command accepted",
  "lockout_active": false,
  "lockout_remaining": 0,
  "timestamp": "2026-05-09T12:34:56Z"
}
```

If the PIN is wrong, expect `accepted: false` with `reason: "invalid_code"` or `reason: "lockout_active"`.

## PowerShell and Mosquitto

PowerShell often changes the quotes it passes to other programs. Let it build
the JSON for you instead:

```powershell
$payload = @{
  command = "ARM_HOME"
  code = "0012"
  request_id = [guid]::NewGuid().ToString()
  expires_at = [DateTime]::UtcNow.AddSeconds(30).ToString("o")
  source = "windows_test"
} | ConvertTo-Json -Compress

.\mosquitto_pub -h 127.0.0.1 -p 1883 -t home_alarm/command -m $payload
```

If your shell keeps quotes as they are, you can also write the JSON yourself:

```powershell
.\mosquitto_pub -h 127.0.0.1 -p 1883 -t home_alarm/command -m '{"command":"ARM_HOME","code":"0012","request_id":"arm-1","expires_at":"2026-09-08T14:30:30Z","source":"windows_test"}'
```

If a shell strips quotes and RUBISE receives this shape:

```text
{command:ARM_HOME,code:0012,request_id:arm-1,expires_at:2026-09-08T14:30:30Z,source:windows_test}
```

RUBISE still accepts it, and does the same for generic sensor events and JSON
state bindings. This is only there to make quick tests on Windows easier. Send
real JSON from devices, Node-RED and dashboards, and whenever the payload is
nested.

Never retain command messages.

## Default topics

| Purpose | Default topic | Direction | Retained by default |
|---|---|---|---:|
| Availability | `home_alarm/availability` | RUBISE publishes | yes |
| Simple state | `home_alarm/state` | RUBISE publishes | yes |
| Rich status | `home_alarm/status` | RUBISE publishes | yes |
| Event stream | `home_alarm/event` | RUBISE publishes | no |
| Commands | `home_alarm/command` | RUBISE subscribes | never |
| Command results | `home_alarm/command_result` | RUBISE publishes | no |
| Generic sensor events | `home_alarm/sensor_event` | RUBISE subscribes | never |
| Discovery sensor state | `home_alarm/sensors/<sensor_id>/state` | RUBISE publishes when enabled | yes |

You can change topics in MQTT Manager. Topics must be non-empty and cannot contain MQTT wildcards `+` or `#`.

## QoS and retain

QoS sets how hard MQTT tries to deliver a message:

| QoS | Meaning | Recommendation |
|---:|---|---|
| 0 | At most once | Fine for frequent sensor chatter |
| 1 | At least once | Recommended default |
| 2 | Exactly once | Usually unnecessary |

The broker keeps a retained message and sends it to anyone who subscribes later. What to retain:

| Topic type | Retain? | Why |
|---|---:|---|
| Availability | yes | New subscribers see at once whether the bridge is online |
| State | yes | Dashboards see the current alarm state at once |
| Status | yes | Dashboards get the current details at once |
| Events | no | An old event would look as if it had just happened |
| Commands | never | Retained commands can cause unwanted actions |
| Sensor events | never | Retained sensor events can cause false activity |
| Discovery configs | yes | MQTT Discovery expects retained config payloads |

## Availability topic

Topic:

```text
home_alarm/availability
```

Payloads:

```text
online
offline
```

RUBISE publishes `online` after MQTT setup succeeds and `offline` during unload when possible.

## Simple state topic

Topic:

```text
home_alarm/state
```

Payload is a raw alarm state string:

```text
disarmed
armed_home
armed_away
armed_night
armed_vacation
armed_custom_bypass
arming
pending
triggered
unavailable
unknown
```

The values are the same in every language. You can [rename them](#state-names)
for a keypad that expects other words.

## Rich status topic

Topic:

```text
home_alarm/status
```

Payload is retained JSON:

```json
{
  "schema": "rubise_home_alarm_mqtt_v1",
  "type": "status",
  "state": "armed_home",
  "mode": "armed_home",
  "mode_label": "Home",
  "last_armed": "armed_home",
  "entry_delay": 30,
  "exit_delay": 0,
  "trigger_delay": 300,
  "countdown_remaining": 12,
  "triggered_sensor_id": "hall_pir",
  "triggered_sensor_name": "Hall PIR",
  "triggered_zone": "interior",
  "sos_active": false,
  "pin_lockout_active": false,
  "pin_lockout_remaining": 0,
  "mqtt_enabled": true,
  "timestamp": "2026-05-09T12:34:56Z"
}
```

Fields that aren't known are left out. PINs, raw codes and credential secrets
are never published.

Use this topic for a dashboard or wall panel that needs the full current status.

## Event topic

Topic:

```text
home_alarm/event
```

Payload is non-retained JSON:

```json
{
  "schema": "rubise_home_alarm_mqtt_v1",
  "type": "event",
  "event": "ALARM_TRIGGERED",
  "state": "triggered",
  "mode": "armed_home",
  "sensor": {
    "id": "hall_pir",
    "name": "Hall PIR",
    "zone": "interior"
  },
  "timestamp": "2026-05-09T12:34:56Z"
}
```

Common events include:

```text
ARM_HOME
ARM_AWAY
ARM_NIGHT
ARM_VACATION
ARM_CUSTOM_BYPASS
DISARM
PENDING
ALARM_TRIGGERED
TRIGGER_CLEARED
COMMAND_ACCEPTED
COMMAND_DENIED
INVALID_CODE
PIN_LOCKOUT_STARTED
PIN_LOCKOUT_EXTENDED
PIN_LOCKOUT_CLEARED
SOS_TRIGGERED
SOS_CLEARED
SENSOR_ACTIVITY
SENSOR_ANOMALY
SENSOR_RESTORED
REMINDER_SENT
MQTT_SENSOR_EVENT_REJECTED
```

A duress incident is published as an ordinary silent SOS unless **Include duress details in events** is on, and a message naming duress is never retained. Every clear publishes `SOS_CLEARED`, whichever path ended the incident, with the same fields and retain setting as an ordinary SOS clear; for duress, `cleared_by` is `SOS incident control PIN`. See [Duress event payloads](events.md#duress-event-payloads).

`SENSOR_ACTIVITY` is only published when **Publish sensor activity** is
enabled. Activity from RF Bridge and ESPHome is only published when **Publish
integration events** is enabled.

## Command topic

Topic:

```text
home_alarm/command
```

Commands are disabled by default. Enable them in **MQTT Manager -> Commands**.

Command payloads may be JSON objects:

```json
{
  "command": "ARM_HOME",
  "code": "0012",
  "request_id": "hall-panel-1",
  "expires_at": "2026-09-08T14:30:30Z",
  "source": "hallway_panel"
}
```

Fields:

| Field | Required | Meaning |
|---|---:|---|
| `command` | yes | Command name |
| `code` | usually | RUBISE user PIN as a string |
| `request_id` | arm/disarm | Nonempty client-generated ID, at most 128 characters |
| `expires_at` | arm/disarm | Timezone-aware ISO 8601 deadline no more than 60 seconds ahead |
| `source` | no | Client name, useful for allowed-source filtering and logs |
| `skip_delay` | no | Has no effect at the moment |

Supported commands:

```text
ARM_HOME
ARM_AWAY
ARM_NIGHT
ARM_VACATION
ARM_CUSTOM_BYPASS
DISARM
STATUS
PING
```

Command names can be in upper or lower case.

`PING` and `STATUS` can be sent as plain text. In the default strict format,
every arm or disarm command needs `request_id` and `expires_at`.

### Sending protected commands

The request ID and the deadline stop an old or repeated message from arming or
disarming your alarm. In every panel, automation, script or Node-RED flow that
sends commands:

1. Create a new request ID for each action.
2. Set `expires_at` just before sending, with a timezone and no more than 60
   seconds ahead. Thirty seconds is a good choice.
3. If you aren't sure the command arrived, send exactly the same one again,
   with the same source, ID and deadline. A slow answer is no reason for a new
   ID.
4. If the result is `outcome_unknown`, check the alarm's real state and have a
   person decide what to do. Don't resend automatically with a new ID.

RUBISE records each command before acting on it. If it can't save the record,
it refuses the command. It keeps up to 2,048 commands until their deadlines
pass, and a repeated command gets the recorded result.

How commands are checked:

- Send the PIN as a quoted string, so leading zeroes are kept.
- PINs are never logged, published, included in events or saved with the
  command records.
- A wrong PIN counts towards the lockout, as anywhere else.
- An SOS PIN raises an SOS, as anywhere else.
- Disabled arm modes are rejected.
- Arming and disarming without a PIN are rejected by default.
- Only the MQTT **Commands** settings decide this. The PIN policy under **System → External Platforms** doesn't apply to MQTT commands.
- A code that is sent is always checked, even when PIN-less commands are allowed. A wrong code is refused, and an SOS or duress PIN keeps its behavior.
- If **Allowed sources** is not empty, `source` must match one of the configured names.
- Retained command messages are ignored when Home Assistant says they are
  retained.
- The deadline is checked when the command arrives and again just before RUBISE
  acts on it.
- The same source and request ID with the same command returns the recorded
  result; RUBISE doesn't act twice.
- The same source and request ID with a different command is rejected.
- If Home Assistant restarts before a command's result is recorded, the result
  is `outcome_unknown`. RUBISE doesn't run the command again.

### Compatible command mode

Standard MQTT alarm keypads can't send the request ID and deadline that strict
mode needs: Home Assistant's MQTT alarm panel, Alarmo-style keypads and wall
tablets publish plain `ARM_AWAY` / `DISARM`, or JSON with a command and a code.

**MQTT Manager -> Commands -> Command format -> Compatible** accepts them:

- Plain text: `ARM_AWAY`, `ARM_HOME`, `ARM_NIGHT`, `ARM_VACATION`, `ARM_CUSTOM_BYPASS`, `DISARM`, `STATUS`, `PING` (any case).
- JSON: `{"command": "ARM_AWAY", "code": "1234"}`. The command can also be under `action` or `state`.
- Renamed commands: the **Command names** fields map your keypad's own words (for example `away`) to each action. The standard names always keep working.

Safeguards in compatible mode:

- Disarm always needs a code. **Allow disarm without PIN** is turned off and hidden.
- Arming without a code works only when **Require PIN for commands** is off and **Allow arm without PIN** is on.
- Codes go through the same PIN check, failed-PIN logging and lockout as strict mode.
- Retained command messages are ignored.
- An identical command (same source, command and code) inside 3 seconds is the
  same request and is answered from the first result instead of acting twice. A
  different command in between, such as a disarm, makes the next one a new
  request. If a client sends its own `request_id`, repeats of that ID are
  ignored for 30 seconds, or until the `expires_at` it sends.
- **Allowed sources** still applies when the payload carries `source`.

Anyone who can publish to the command topic can try commands, so protect the broker with a username and password and keep it on a trusted network.

Home Assistant MQTT alarm panel example (`configuration.yaml`):

```yaml
mqtt:
  alarm_control_panel:
    - name: RUBISE keypad
      state_topic: "home_alarm/state"
      command_topic: "home_alarm/command"
      code: REMOTE_CODE
      command_template: >-
        {"command": "{{ action }}", "code": "{{ code }}"}
```

Command line test:

```bash
mosquitto_pub -t 'home_alarm/command' -m '{"command":"ARM_AWAY","code":"1234"}'
```

#### State names

The state topic uses the names listed under [Simple state
topic](#simple-state-topic). If a keypad expects other words, set them under
**Commands -> State names on the state topic**. While the alarm is arming, the
topic says `arming`, unless you set a name for `arming_home` (arming Home) or
`arming_away` (arming any other mode). When MQTT Discovery publishes the alarm
panel, RUBISE adds a `value_template` that maps the renamed values back, so a
discovered panel keeps working.

## Command results

Topic:

```text
home_alarm/command_result
```

Accepted example:

```json
{
  "schema": "rubise_home_alarm_mqtt_v1",
  "type": "command_result",
  "request_id": "hall-panel-1",
  "source": "hallway_panel",
  "command": "ARM_HOME",
  "accepted": true,
  "state": "arming",
  "message": "Command accepted",
  "lockout_active": false,
  "lockout_remaining": 0,
  "timestamp": "2026-05-09T12:34:56Z"
}
```

Denied example:

```json
{
  "schema": "rubise_home_alarm_mqtt_v1",
  "type": "command_result",
  "request_id": "hall-panel-2",
  "source": "hallway_panel",
  "command": "DISARM",
  "accepted": false,
  "state": "armed_home",
  "reason": "invalid_code",
  "lockout_active": false,
  "lockout_remaining": 0,
  "timestamp": "2026-05-09T12:35:10Z"
}
```

Stable denial reasons:

| Reason | Meaning |
|---|---|
| `invalid_payload` | Payload was not valid JSON or a known plain-text command |
| `unknown_command` | Command is not supported |
| `commands_disabled` | Command topic is disabled |
| `missing_code` | PIN required but missing |
| `invalid_code` | PIN did not match a RUBISE user |
| `lockout_active` | PIN lockout blocked the command |
| `mode_disabled` | Requested arm mode is disabled |
| `not_allowed` | The alarm refused the action |
| `source_not_allowed` | `source` was not in Allowed sources |
| `retained_message_ignored` | Retained command was ignored |
| `invalid_request_id` | Arm/disarm request ID was missing, empty, or longer than 128 characters |
| `missing_expiry` | Arm/disarm command omitted `expires_at` |
| `invalid_expiry` | Deadline was malformed or did not include a timezone |
| `command_expired` | Deadline passed before RUBISE could act |
| `expiry_too_far` | Deadline was more than 60 seconds ahead |
| `request_id_conflict` | The same source and ID were reused for a different command |
| `command_ledger_full` | 2,048 commands are already waiting for their deadlines |
| `command_persistence_unavailable` | The command could not be recorded, so RUBISE did nothing |
| `outcome_unknown` | A restart or a failed save means the result isn't known |
| `command_invalidated` | The bridge was turned off or reloaded, or its topics changed, while the command was waiting |
| `mqtt_unavailable` | MQTT bridge was unavailable |
| `internal_error` | Something unexpected went wrong in RUBISE |

## Generic sensor event topic

Topic:

```text
home_alarm/sensor_event
```

For devices you can program to send RUBISE's own sensor format. It is off by
default.

Example:

```json
{
  "sensor_id": "garage_door",
  "sensor_name": "Garage Door",
  "sensor_type": "door",
  "event": "contact",
  "state": "open",
  "source": "mqtt",
  "device": "garage_panel",
  "timestamp": "2026-05-09T12:34:56Z"
}
```

In quick tests on Windows, RUBISE can also read a flat object that has lost its
quotes:

```text
{sensor_id:mqtt_test_door,sensor_name:MQTT Test Door,sensor_type:door,event:contact,state:open,source:windows_test}
```

Shorter field names also work:

| Field | Also accepted |
|---|---|
| `sensor_id` | `id` |
| `sensor_name` | `name` |
| `sensor_type` | `type` |
| `timestamp` | `ts` |

Validation rules:

- `sensor_id` is required.
- `sensor_id` may contain only letters, numbers, `_` and `-`.
- For a sensor RUBISE already knows, a missing `sensor_name` or `sensor_type` is filled in from its saved record.
- Unknown sensors are rejected by default.
- Unknown sensors may be accepted if **Allow unknown sensors** is enabled.
- Unknown sensors may be created in Sensor Manager if **Auto-promote unknown sensors** is enabled. Auto-promoted MQTT records use origin `mqtt` and appear under Sensors -> MQTT Sensors.
- Low-battery events are logged but never trigger the alarm.
- Retained messages are ignored by default when Home Assistant says they are
  retained.

These messages count as sensor reports straight away. They are not used for RF
Bridge pairing or learning.

## Per-sensor MQTT state bindings

Use this when an existing MQTT device publishes simple state messages such as:

```text
OPEN
CLOSED
ON
OFF
detected
clear
```

Configure these from **Sensors -> MQTT Sensors -> Add MQTT sensor** for a new record, or under **Sensors -> Edit sensor -> MQTT state topic** for an existing managed sensor.

For a binding to work, the MQTT bridge, **MQTT Manager -> Sensors -> Enable
MQTT sensor bindings**, the sensor and the binding itself must all be on,
and the topic must be valid.

Text payloads must match exactly, including upper and lower case. To test a
binding, the Help tab can write the `mosquitto_pub` commands for its open and
closed states, using its own topic and payloads.

### Text binding example

```json
{
  "kind": "mqtt_state",
  "enabled": true,
  "id": "mqtt_garage_door_state",
  "config": {
    "topic": "home/garage/door/state",
    "payload_format": "text",
    "open_payloads": ["OPEN", "open", "ON", "1"],
    "closed_payloads": ["CLOSED", "closed", "OFF", "0"],
    "ignore_retained": true,
    "retained_can_trigger_alarm": false,
    "qos": 1
  }
}
```

What each payload list means:

| Sensor type | Payload list | Event | State |
|---|---|---|---|
| door/window/contact | `open_payloads` | `contact` | `open` |
| door/window/contact | `closed_payloads` | `contact` | `closed` |
| motion/pir | `active_payloads` | `motion` | `active` |
| motion/pir | `inactive_payloads` | `motion` | `inactive` |
| water/leak/moisture | `wet_payloads` | `water` | `wet` |
| water/leak/moisture | `dry_payloads` | `water` | `dry` |
| smoke | `detected_payloads` | `smoke` | `detected` |
| smoke | `clear_payloads` | `smoke` | `clear` |
| co/carbon_monoxide | `detected_payloads` | `co` | `detected` |
| co/carbon_monoxide | `clear_payloads` | `co` | `clear` |
| vibration | `active_payloads` | `vibration` | `active` |
| vibration | `inactive_payloads` | `vibration` | `inactive` |
| unknown/generic | `active_payloads` | `activity` | `active` |
| unknown/generic | `inactive_payloads` | `activity` | `inactive` |

Text that isn't in any list is rejected and does not trigger the alarm.

### Repeats, clear delay and attribute-only messages

- **JSON values.** `true` / `false` in a JSON payload match `true`, `True` or `TRUE` in the payload lists. Whole numbers match without a decimal (`1.0` matches `1`). Text payloads keep exact, case-sensitive matching.
- **Attribute-only messages.** A JSON message without the state field (for example Zigbee2MQTT reporting only battery or signal) is **ignored**, not rejected. It still updates the sensor's last message, battery, tamper and signal.
- **Repeated states.** A door, window, contact, water, smoke or CO sensor
  forwards a state only when it changes. Repeating the same state creates no
  new history, activity or alerts. (Zigbee2MQTT sends the whole state again
  whenever anything about the device changes.) A repeated clear state is never
  forwarded.
- **Repeat window** (`retrigger_seconds`, 0-3600). Repeats of the same active report inside this window are one event. Default: 0 for motion, 2 seconds for remotes and RF codes.
- **Clear after** (`auto_clear_seconds`, 0-3600). For sensors that only report when triggered, the sensor returns to clear after this delay. The clear is logged as an inactive state and can never trigger the alarm. It is ignored when the binding has its own clear payload.
- **Several codes** (`match_sensor_id` as a list). A shared-topic binding can match more than one ID, for example an RF door sensor's open and closed codes. Two bindings on one topic may not share an ID.

Ignored messages appear in Diagnostics with the reasons `state_field_absent`, `duplicate_state` and `retrigger_suppressed`. They never publish `MQTT_SENSOR_EVENT_REJECTED`.

### Sensor health

Each MQTT sensor can report its health. The guided setup fills these fields for you; they can also be set in the binding.

| Field | Meaning |
|---|---|
| `availability` | `{topic, online_payloads, offline_payloads, json_path}`: the device's online/offline topic, for example `zigbee2mqtt/<name>/availability` or Tasmota `tele/<device>/LWT` |
| `battery_path` | Battery percentage in the state message |
| `battery_low_path` | A yes/no low-battery flag |
| `battery_ok_path` | A yes/no battery-OK flag (rtl_433 `battery_ok`) |
| `battery_low_threshold` | Percentage at or below which the battery counts as low when there is no flag (default 20) |
| `tamper_path` | A yes/no tamper flag |
| `signal_path` | Signal quality, for display |
| `supervision_hours` | Mark the sensor **Silent** when nothing arrives for this many hours (0 = off). A stored (retained) message that the broker replays doesn't count |

You can see these readings on each MQTT sensor's card on the Sensors page, and
in **MQTT Manager** under **Sensors** and **Overview**. RUBISE saves them every
few minutes, so they survive a restart.

When a sensor goes offline or silent, reports a low battery, or reports tampering, RUBISE sends the **Sensor offline**, **Sensor battery low** or **Sensor tamper** notification through the **Sensor anomaly** notification rule. A repeat of the same problem within 30 minutes does not notify again. Each change is also published as a `SENSOR_HEALTH` event. Health problems do not trigger the alarm.


### Binding rejection and subscription diagnostics

If a sensor doesn't react, find the result shown in Diagnostics:

| Result | Meaning | What to check |
|---|---|---|
| No subscription | RUBISE never received the message | MQTT bridge enabled, global MQTT bindings enabled, sensor enabled, binding enabled, exact topic valid, no `+`/`#`, no reserved-topic collision, bridge reloaded |
| `invalid_payload` | JSON parsing or payload processing failed | JSON syntax and configured dot paths |
| `payload_not_mapped` | State matched no configured payload value | Exact spelling and case in active/inactive/open/closed lists |
| `sensor_id_mismatch` | Shared-topic JSON belongs to another binding | `json_sensor_id_path` and `match_sensor_id` |
| `retained_message_ignored` | The binding is set to ignore retained messages | Publish without retain; keep retained triggering disabled |
| `internal_error` | RUBISE could not process the sensor report | Home Assistant logs and MQTT availability |

Rejected messages never trigger the alarm. RUBISE logs the reason and, if it
publishes events, sends `MQTT_SENSOR_EVENT_REJECTED`. On a shared topic,
`sensor_id_mismatch` is normal: the message was for another binding on that
topic.

### JSON binding example

```json
{
  "kind": "mqtt_state",
  "enabled": true,
  "id": "mqtt_shared_sensor_topic",
  "config": {
    "topic": "home/sensors/events",
    "payload_format": "json",
    "json_sensor_id_path": "id",
    "json_state_path": "state",
    "json_event_path": "event",
    "json_name_path": "name",
    "match_sensor_id": "garage_door",
    "open_payloads": ["open"],
    "closed_payloads": ["closed"],
    "ignore_retained": true,
    "retained_can_trigger_alarm": false,
    "qos": 1
  }
}
```

Write JSON paths with dots. Full JSONPath isn't supported:

```text
state
payload.state
event.type
```

For shared topics, set `match_sensor_id` and `json_sensor_id_path` so each binding only reacts to its own device.

### Retained binding messages

Each binding says what to do with a retained message:

| Policy | Behavior |
|---|---|
| `ignore` | Ignore it. This is the default. |
| `state_only` | Use it to show the sensor's state, and to know whether a door or window is open when you arm. A reported close can also restore protection for a contact that was bypassed at arming. |
| `trigger` | Treat it like a live report. It can trigger the alarm. |

The guided setup picks `state_only` for sensors that report a lasting state,
including Zigbee2MQTT contacts. In this mode a retained message only updates
the reading you see, with one exception: when the broker connection returns and
a door, window, water, smoke, CO or gas sensor that last reported closed or
clear is now stored as open or active, that change counts as a real event and
can trigger the alarm. This comparison doesn't survive a Home Assistant
restart, after which the stored state is only displayed. When you later arm, a
retained open contact is included in the usual [open-contact
policy](../panels/modes.md#open-doors-and-windows). When the broker comes back,
RUBISE can publish the saved state again without repeating the activity.

The older `ignore_retained` and `retained_can_trigger_alarm` settings still
work. If retained messages were both allowed and able to trigger the alarm,
that now counts as `trigger`; anything else counts as `ignore`. RUBISE never
switches an old binding to `state_only` by itself.

## MQTT Discovery

MQTT Discovery announces the alarm and its sensors to a second Home Assistant,
or to anything else that understands Home Assistant's discovery messages. It is
off by default.

Don't turn it on for the Home Assistant that already runs RUBISE: you can end
up with every entity twice.

Discovery settings:

| Setting | Meaning |
|---|---|
| Enable MQTT Discovery | Allows discovery config publishing |
| Discovery prefix | Usually `homeassistant` |
| Publish alarm control panel discovery | Announces the alarm panel, including PIN entry |
| Publish known binary sensor discovery | Announces your managed sensors |
| Managed sensor sources | Filters which managed sensor origins are exposed |
| Publish per-sensor state topics | Publishes `ON`/`OFF` sensor state topics |
| Retain discovery configs | Recommended for discovery config messages |

Sensor discovery covers all your managed sensors, not only the MQTT ones.
Sensors from the integrated RF Bridge are left out, because RF Bridge can
already create its own binary sensors and you would get duplicates.

You can choose which sources to include:

| Source | Default | Meaning |
|---|---:|---|
| MQTT sensors | On | Sensors created from generic MQTT sensor events or MQTT state bindings |
| RF Bridge sensors | On | Older RF sensor records. Sensors from the integrated RF Bridge are still left out. |
| ESPHome sensors | On | Managed sensors that came from ESPHome |
| HA entity-bound sensors | On | Managed sensors using Home Assistant entity bindings |
| Manually added sensors | On | Managed sensors without a more specific source |

With **Publish per-sensor state topics** on, the copy of a sensor that reads
Home Assistant entities shows their current state right away and follows every
change, including a smoke detector going back to clear. While an entity is
unavailable, the copy keeps its last state. If the entity has never had a
state, the copy stays unknown. Other sensors, and sensors that also have an
MQTT topic or another source, change when RUBISE receives a report. A sensor
without a Home Assistant entity is unknown until its first one.

Binary sensor discovery topic pattern:

```text
homeassistant/binary_sensor/rubise_home_alarm_<sensor_id>/config
```

The alarm panel uses `homeassistant/alarm_control_panel/rubise_home_alarm/config`.
Unique IDs are `rubise_home_alarm_alarm` and `rubise_home_alarm_sensor_<sensor_id>`,
on the device identifier `rubise_home_alarm`.

If you used discovery when the integration was still called SPIKE, RUBISE moves
you over once: it clears the old `spike_home_alarm` configs, waits 3 seconds
and publishes the new ones with `default_entity_id` set to the old entity ID
and the old device identifier included. Your entity IDs and device stay the
same. Turning discovery off clears both the new and the old topics, and no
binding can use either.

Per-sensor state topic pattern:

```text
home_alarm/sensors/<sensor_id>/state
```

A discovered alarm panel sends the code you type to RUBISE, which checks it.
Each command gets a new request ID and expires after 30 seconds. The discovery
message itself contains no PIN. The panel offers the modes that are enabled in
RUBISE and asks for a PIN when your settings require one.

The alarm panel isn't announced while commands are off, or if the command topic
is the same as one RUBISE publishes to.

## API endpoints

Read the MQTT configuration with:

```text
GET /api/home_alarm/config
```

Change MQTT settings with:

```text
POST /api/home_alarm/config/update
```

Example body:

```json
{
  "section": "mqtt",
  "data": {
    "enabled": true,
    "commands": {
      "enabled": true
    },
    "discovery": {
      "sensor_sources": {
        "mqtt": true,
        "rf_bridge": true,
        "esphome": true,
        "ha_entity": true,
        "manual": true
      }
    }
  }
}
```

Action endpoints:

```text
POST /api/home_alarm/mqtt/reload
POST /api/home_alarm/mqtt/test_publish
POST /api/home_alarm/mqtt/discovery/publish
POST /api/home_alarm/mqtt/discovery/clear
```

Guided setup endpoints:

```text
GET  /api/home_alarm/mqtt/presets
GET  /api/home_alarm/mqtt/learn
POST /api/home_alarm/mqtt/learn               {"action": "start" | "stop", "preset", "base_topic", "topic", "duration_seconds"}
GET  /api/home_alarm/mqtt/zigbee2mqtt/devices?base_topic=zigbee2mqtt
POST /api/home_alarm/mqtt/bindings/preview    {"config", "payload", "sensor_type", "retained"}
POST /api/home_alarm/mqtt/sensors/import      {"sensors": [{..., "protection": {"zone_id": "entrance"} | {"notify": true} | {}}], "enable_input": true}
```

`sensors/import` changes configuration, so it follows Config Lock; the others only read or listen.

These endpoints require Home Assistant authentication. The result of an action
is `ok`, `partial_failure`, `disabled` or `unavailable`. A successful HTTP
response doesn't mean the action worked, so check the result and the
publication counts.

## Reconnecting and busy periods

MQTT Manager shows three things separately: whether Home Assistant's MQTT
integration is loaded, whether it is connected to the broker, and whether the
bridge is ready.

If MQTT isn't available when RUBISE starts, the bridge keeps trying; you don't
need to restart Home Assistant. The first retry comes after 15 seconds, and the
wait then grows to at most five minutes. Changing the configuration can make it
try at once, and turning the bridge off stops the retries. The first failure is
logged as a warning, and repeats at most once every five minutes.

After a reconnect, RUBISE subscribes again, finishes any topic cleanup, and
publishes the current state and saved sensor states. Only then does it report
ready.

Messages wait in queues with a fixed size: 64 commands, 64 credential scans,
and four sensor queues of 128 messages each. Within a queue they are handled in
order. When a queue is full, new messages are rejected. Status and Diagnostics
show how full the queues are and what was rejected, along with expired and
repeated commands, topic conflicts and unfinished cleanup.

When you turn the bridge off, or change the availability or discovery topics,
RUBISE publishes `offline` and removes its discovery messages from the old
topics. If that fails, it tries again after the next reconnect. It only removes
discovery messages it published itself.

## Node-RED example

Basic command flow:

1. Add an MQTT Out node.
2. Topic: `home_alarm/command`.
3. Retain: false.
4. Payload type: JSON.
5. Payload:

```json
{
  "command": "ARM_HOME",
  "code": "0012",
  "request_id": "node-red-arm-home-1",
  "expires_at": "2026-09-08T14:30:30Z",
  "source": "node_red"
}
```

Create a new `request_id` and `expires_at` just before each publish. Don't copy
the ones in this example.

Then add an MQTT In node:

```text
home_alarm/command_result
```

Use `request_id` to match the result to the command.

For dashboards, subscribe to:

```text
home_alarm/state
home_alarm/status
home_alarm/event
```

## Wall panel pattern

A wall panel should:

1. Subscribe to `home_alarm/status` for current state.
2. Subscribe to `home_alarm/event` for live events.
3. Publish commands to `home_alarm/command`.
4. Include a stable `source`, for example `hallway_panel`.
5. Generate a unique `request_id` for each intended action.
6. Generate a timezone-aware `expires_at` deadline, normally 30 seconds ahead.
7. Prompt for PIN whenever the configured action requires it.
8. Retry with the same ID and deadline only when delivery or the result is uncertain.
9. Never retain command messages.

Recommended disarm payload:

```json
{
  "command": "DISARM",
  "code": "0012",
  "request_id": "hallway-disarm-42",
  "expires_at": "2026-09-08T14:30:30Z",
  "source": "hallway_panel"
}
```

A ready-made keypad or tablet that cannot generate request IDs needs [compatible command mode](#compatible-command-mode) instead.

## MQTT, RF Bridge or ESPHome?

Use MQTT for devices that only speak MQTT, and for other apps, wall panels,
Node-RED and dashboards.

For ESPHome panels and readers, use [ESPHome Manager](../panels/esphome.md),
which talks to them directly. To pair RF sensors, use [RF
Bridge](../panels/rf-bridge.md); it doesn't learn from MQTT messages.

The Devices tab may list binary sensors created through MQTT in a collapsed
section. They aren't suggested as alarm sensors, because adding one there would
bring the same sensor into RUBISE twice. Manage them in Sensors or MQTT
Manager.

## MQTT tag readers

An RFID, NFC or keypad reader that speaks MQTT can send the ID of a scanned tag
to RUBISE.

- Each reader has its own topic, without wildcards.
- Retained tag messages are ignored.
- Unknown readers and tags do nothing by default.
- A scan never counts as a failed PIN attempt.
- The panel and the audit log show tag IDs masked, not in full.

Reader modes:

| Mode | Behavior |
|---|---|
| Authenticate pending action | A known tag lets that person arm or disarm once in the next 30 seconds without a PIN. On a managed panel, the person can also choose the action first and then scan. |
| Identify only | Records who scanned, without controlling the alarm. This is the safest choice for tags scanned with a phone or the Companion app. |
| Direct action | Scanning a known tag arms or disarms straight away. Use it only for a reader you trust, placed where nobody scans by accident. The usual state, role and PIN rules still apply. |

Payload formats:

| Format | Example |
|---|---|
| Plain text | `04A1B2C3D4` |
| JSON | `{"credential":"04A1B2C3D4","event_id":"scan-123"}` |

For JSON, set the path to the tag's ID. The default is `credential`.

Plain-text Mosquitto example:

```powershell
mosquitto_pub -h <BROKER_HOST> -p 1883 -t 'home_alarm/tag_reader/front_door' -m '<TAG_UID>'
```

JSON Mosquitto example:

```powershell
$payload = @{
  credential = "<TAG_UID>"
  event_id = "scan-1"
} | ConvertTo-Json -Compress

mosquitto_pub -h <BROKER_HOST> -p 1883 -t 'home_alarm/tag_reader/front_door' -m $payload
```

Use the topic and JSON path shown for your reader. Never retain a tag scan.

[Credential Manager](../panels/credentials.md) lists every tag, the readers it
works on and what it may do. A tag already used on an ESPHome reader can work
on an MQTT reader too.

To run a light or a scene from an MQTT reader, see
[Use an action tag at a reader](../panels/credentials.md#use-an-action-tag-at-a-reader).

### Reader action modes

**Authenticate pending action** is the usual choice. After a scan, the Smart
Alarm Card shows whose tag it was, and that person can arm or disarm without a
PIN from the places the reader is set to allow: the Smart Alarm Card, Home
Assistant's alarm controls, the RUBISE app or a managed ESPHome alarm panel.
MQTT commands, recipes and schedules can't use the scan.

The scan is good for 30 seconds and one attempt. A newer successful scan
replaces it, and reloading the integration clears it. If the person types a PIN
anyway, the PIN is used and the scan stays available. The scan only replaces
the PIN: the person's role, access times and credential permissions, the
enabled modes and the open-sensor check still apply. See [Credential
Manager](../panels/credentials.md) for the full behavior.

On a managed ESPHome panel, the person can also choose Arm or Disarm first; the
panel then asks for the tag. That works separately from the 30-second scan
above.

**Direct action** arms or disarms as soon as a known tag is scanned, within
that person's permissions. A scan message can carry an expiry time; without
one, it doesn't expire.

**Identify only** records and publishes who scanned, and does nothing else.

## Troubleshooting

### MQTT Manager shows MQTT unavailable

Check:

- Home Assistant MQTT integration is installed.
- Home Assistant MQTT integration is connected to the broker.
- RUBISE MQTT bridge is enabled.
- RUBISE was reloaded after you set MQTT up.

### Command result says `invalid_payload`

RUBISE couldn't read the payload as JSON or as a plain-text command. In
PowerShell, build the JSON like this:

```powershell
$payload = @{
  command = "ARM_HOME"
  code = "0012"
  request_id = [guid]::NewGuid().ToString()
  expires_at = [DateTime]::UtcNow.AddSeconds(30).ToString("o")
  source = "windows_test"
} | ConvertTo-Json -Compress

.\mosquitto_pub -h 127.0.0.1 -p 1883 -t home_alarm/command -m $payload
```

### Command result says `missing_code`

The command needs a PIN and `code` was missing or empty.

### Command result says `invalid_code`

The PIN did not match a RUBISE user PIN. Use quotes around PINs so leading zeroes survive.

### Command result says `lockout_active`

There were too many wrong PINs. Wait until the [lockout](../panels/users.md#set-the-pin-lockout) ends.

### Command result says `source_not_allowed`

The `source` field is not in MQTT Manager -> Commands -> Allowed sources.

Either add the source or clear the allowed sources list.

### Sensor events are rejected

Check:

- Generic sensor-event topic is enabled if using `home_alarm/sensor_event`.
- Per-sensor MQTT bindings are globally enabled if using `mqtt_state` bindings.
- The managed sensor is enabled.
- The topic does not overlap reserved bridge topics.
- The payload matches configured payload lists.
- If RUBISE doesn't know the sensor yet, **Allow unknown sensors** is on.

### Nothing updates after changing topics

Use **Reload MQTT bridge** in MQTT Manager.

RUBISE normally reloads the bridge by itself after a change, but doing it by
hand helps while you test other clients.

## Safety checklist

Before leaving MQTT commands enabled:

- [ ] You trust the broker and the network it runs on.
- [ ] Only devices you trust can publish to the command topic.
- [ ] Your clients never retain command messages.
- [ ] **Require PIN for commands** is on, unless you have a good reason to turn
  it off.
- [ ] **Allow disarm without PIN** is off, unless you control everything that
  can reach the broker.
- [ ] **Allowed sources** is filled in, if you want to limit which clients can
  send commands.
- [ ] You have tried a wrong PIN and seen the lockout work.

Before enabling MQTT sensor events:

- [ ] Only devices you trust can publish to the sensor event topic.
- [ ] Unknown sensors are rejected, unless you chose to allow them.
- [ ] Retained sensor messages are ignored.
- [ ] You have tested every payload with the alarm disarmed.

## MQTT diagnostics console

**MQTT Manager -> Diagnostics** shows what arrives over MQTT and what RUBISE
makes of it, without sending anything or changing the alarm:

- whether MQTT is available, and how many topics RUBISE is subscribed to;
- each state binding, with its topic, the values it expects and whether its
  subscription works;
- recent messages, as raw text, escaped text and hex;
- what happened to a message at each step, from the raw payload to the sensor
  report;
- a way to try a payload without sending it, and Mosquitto commands to copy.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/mqtt-diagnostics-dark.webp">
  <img src="../images/manual/mqtt-diagnostics-light.webp" width="760" alt="MQTT diagnostics for two sensors, with their topics, expected values and last results.">
</picture>

The message list isn't saved. A temporary listener stops after 15 minutes, or
when you leave Diagnostics or the bridge reloads.

Commands, PINs, credentials and tag scans are always hidden. If Diagnostics
itself fails, sensor messages still reach the alarm.

### Windows Command Prompt quoting

Windows Command Prompt doesn't treat single quotes as quotes. It sends them as
part of the message, so this doesn't match `ON`:

```bat
mosquitto_pub -h 127.0.0.1 -t house/hall/pir -m 'ON'
```

Use this instead:

```bat
mosquitto_pub -h 127.0.0.1 -t house/hall/pir -m ON
```

PowerShell and Linux shells have their own rules. Diagnostics writes the right
command for each.

### Default payloads

A new binding starts with these payloads:

- PIR/motion: `ON` / `OFF`
- Door/contact/window: `OPEN` / `CLOSED`
- Water: `WET` / `DRY`
- Smoke/CO/vibration: `DETECTED` / `CLEAR`

An older text binding without any payload lists uses these too. RUBISE never
replaces payloads you set yourself.

### How text is matched

Before comparing, RUBISE evens out line endings and removes spaces around the
text. Upper and lower case and quote characters count. You can change this in
the binding editor under Sensors. A payload that doesn't match is rejected and
the sensor keeps its current state.

The active and inactive lists can't contain the same value; RUBISE refuses to
save that.

### Repeated rejections

If the same message is rejected over and over, RUBISE publishes the first
rejection and only counts the repeats for a short while, so they don't flood
MQTT. The rejection event never contains the payload or a credential.
