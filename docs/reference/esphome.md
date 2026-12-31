# ESPHome services and updates

The services, fields and update protection of the ESPHome modules RUBISE works
with, for building your own device, editing generated YAML by hand or finding
out why a device isn't accepted.

If you only use the Builder in the panel, the [ESPHome Manager
guide](../panels/esphome.md) is enough.

**ESPHome Manager → Help** in the panel lists the same services. If the two
ever differ, trust the panel: it matches the version you have installed.

## What ESPHome Manager does

ESPHome Manager gives an ESPHome device that is already in Home Assistant one
RUBISE role. The role decides which services the device can call and which ones
RUBISE calls on it. They talk through Home Assistant's ESPHome integration, so
MQTT isn't needed.

It doesn't compile, flash, update or recover firmware. Discovery suggests
devices, but you decide which ones to manage.

### How devices are identified

RUBISE recognizes a device by its entry in Home Assistant, not by its IP
address, because a router can give the same address to another device later. If
two ESPHome entries in Home Assistant point at the same address, RUBISE tells
you and won't add the device until you fix it. Open **Settings → Devices &
services → ESPHome** and remove the entry whose device no longer exists. RUBISE
doesn't change or delete those entries for you.

Removing a device from RUBISE only stops its RUBISE services. Home Assistant
keeps trying to connect to it.

The device's friendly name in Home Assistant can also differ from its ESPHome
node name. RUBISE uses the `device_name` in the ESPHome entry to find the
services, and reports a mismatch rather than linking a saved device to another
node.

### Connection checks and recovery

State Checkers, Alarm Panels and Credential Readers call
`transport_probe` once they have been connected to Home Assistant for five
seconds, and every 60 seconds after that. An answer shows that calls work in
both directions. After a restart or a lost connection, the first answer also
makes the device announce itself, and RUBISE sends devices that show the alarm
its state, the PIN policy, any trigger and any SOS. Diagnostics shows the
connection and this synchronization separately.

If an answer doesn't come:

- After 30 seconds the connection counts as unconfirmed, and after 90 seconds
  the device starts to recover, which can include a reboot. If only Wi-Fi is
  lost, it waits 15 minutes.
- Between reboots it waits 5, 10, 20, 40 and then 60 minutes. The wait starts
  over after 30 minutes without problems.
- A panel or reader that is in use puts recovery off, for ten minutes at most.
- An error message from Home Assistant means the connection works, so it never
  causes a reboot.
- PINs, scans, commands and enrollments are never stored and sent later.

Older firmware keeps its own simpler recovery. RUBISE polls it instead, and
stops as soon as it sees a `transport_probe`.

A `status_ping` tells RUBISE that the device is there, and makes it retry calls
that failed earlier. It doesn't prove those calls work; the next real one has
to succeed. RUBISE never sends a Credential Reader a call just to test it,
because every call to a reader does something people can see or that affects
security.

## YAML Builder

YAML Builder writes a starting configuration for the board, display and role
you choose. It doesn't compile it: validate and compile the YAML in the ESPHome
installation you flash from. Keep Wi-Fi, API encryption, OTA and other secrets
in ESPHome secrets.

You can change the generated YAML to suit your hardware, or write your own.
These parts of ESPHome Manager work the same either way:

- **Role services** over the native API, named `home_alarm.<NODE>_<SERVICE_KEY>`
  when the device calls RUBISE and `esphome.<NODE>_<SERVICE_KEY>` when RUBISE calls the device
  (see [Service naming and direction](#service-naming-and-direction)).
- **Discovery** of every ESPHome node in Home Assistant, together with the
  role services it declares; you confirm the role.
- **State and policy synchronization**: after `status_ping`, RUBISE sends the
  current alarm state, command policy, trigger and SOS.
- **Connection checks**: `transport_probe` (`relay_transport_probe` for RF
  receivers) shows that calls work in both directions. RUBISE polls State
  Checkers, Alarm Panels and Credential Readers that don't have it.
- **Command security**: arm, disarm, credential, SOS, and duress requests pass
  RUBISE's permissions, PIN lockout, alarm-state, and incident rules, and each
  result is matched to its request.

Keep the node prefix, service keys, field names, and field types when you adapt
a file. Some things happen only in the generated firmware, such as connection
recovery and fingerprint module protection. If you write your own YAML, keep
them or build your own. See [Changing YAML safely](#changing-yaml-safely).

### OTA update security

Each builder module has an **OTA update security** setting. It controls how
the ESPHome Device Builder proves it may send new firmware to the device over
the network.

| Setting | Generated `ota:` | Generated `min_version` | Use with |
|---|---|---|---|
| **Encrypted with the API key** (default) | `encryption:` | `2026.9.0` | ESPHome Device Builder 2026.9.0 or newer |
| **Legacy OTA password** | `password:` | `2026.8.1` | ESPHome Device Builder older than 2026.9.0 (2026.8.x) |

- **Encrypted** reuses the device's API encryption key. The upload itself is
  encrypted and authenticated, there is no separate OTA password to keep, and
  the password code is not compiled into the firmware. This is what ESPHome
  recommends; from 2026.9.0 it warns that an OTA password "wastes significant
  flash and RAM" when the API already has a key.
- **Legacy OTA password** produces the same OTA section as earlier RUBISE
  versions. The password authenticates the uploader, but the firmware image is
  sent unencrypted. Choose it only when the Device Builder that compiles and
  uploads the YAML cannot be updated to 2026.9.0 or newer. A builder older than
  2026.9.0 cannot use encrypted mode: it stops with *"Your ESPHome version is
  too old. Please update to at least 2026.9.0."*
- The setting can be changed at any time. The stored OTA password is kept, so
  switching back to legacy restores it. In secrets mode the OTA password secret
  is required, and listed in the secrets preview, only in legacy mode.

**Moving an existing device to encrypted updates.** Check the device's
current firmware in Home Assistant (**Settings → Devices & services → ESPHome
→ device → Firmware**):

- **ESPHome 2026.9.0 or newer:** select **Encrypted**, regenerate, and install
  as usual. The device already accepts encrypted updates.
- **Older than 2026.9.0:** the device cannot accept an encrypted update yet,
  and the builder refuses to send it unencrypted (*"The running firmware
  predates ESPHome 2026.9.0"*); nothing is flashed. Install once with
  **Legacy OTA password** from a 2026.9.0+ Device Builder, then select
  **Encrypted** and install again. A USB flash also works.

**Going back to an older Device Builder.** A device running encrypted
firmware only accepts encrypted updates, so a Device Builder older than
2026.9.0 cannot update it over the network, even in legacy mode. Before
moving that device to an older builder, select **Legacy OTA password** and
install once from a 2026.9.0+ Device Builder (that firmware accepts both
kinds of update), or flash it over USB.

## Managed roles

### RF receiver bridge (`relay`)

Receives RF sensor signals and passes them to RUBISE. Despite the name `relay`,
it doesn't switch a siren, strobe or other output. It calls
`relay_transport_probe` after five seconds connected to Home Assistant and
every 60 seconds after that. It forwards RF signals only once that call has
been answered.

### State Checker (`state_checker`)

A display or LED that shows the alarm's status. It receives alarm state,
trigger, sensor, pairing and SOS updates. It sends one `status_ping`
after its first successful `transport_probe`.

### Alarm Panel (`alarm_panel`)

A keypad with a display. It receives state, policy, pairing, credential and
command-result updates. RUBISE checks every arm, disarm, credential, SOS and
duress request against its permissions, PIN lockout, alarm state and incident
rules. The panel doesn't start recovery while someone is typing or a command
is running, or for a short time afterward.

### Credential Reader (`credential_reader`)

An NFC reader, a fingerprint reader or both, with an optional display or status
LED. It passes scans to Credential Manager and never decides anything itself.
An Alarm Panel with a built-in reader stays an Alarm Panel. The reader sends
its full `reader_status` only after a restart or a lost connection.

### NFC scans

A PN532 reader generated by a current RUBISE version announces `pn532_ndef_v2`
and sends `credential_scan_v2`. The scan contains the tag's NDEF content (up to
four records and 2 KiB), its technology and UID length, a Home Assistant UUID
if it has one, and a code that can be used only once. This applies to Alarm
Panels and Credential Readers alike.

An RC522 reader sends only the UID, because ESPHome's RC522 component can't
read NDEF content. A credential that needs both UID and NDEF is refused on an
RC522 or on older firmware.

## Upgrading to RUBISE 1.1.0

RUBISE 1.1.0 needs new firmware on **every** device: Alarm Panels, State Checkers,
Credential Readers and RF receivers. Older firmware calls `esphome.<NODE>_...`,
and those actions no longer exist. Devices now call `home_alarm.<NODE>_...`.

| Device | Works with 1.1.0 | Too old |
| --- | --- | --- |
| Alarm Panel, State Checker, Credential Reader | YAML version v5 | v4.1 and older |
| RF receiver | YAML version v4 | v3 and older |

Until a device has its new firmware, nothing it sends arrives:

- A keypad or reader can't arm or disarm, and can't raise an SOS.
- An RF receiver doesn't pass on its 433 MHz sensors. Each sensor keeps showing
  its last state, so an open door can still read as closed.
- Screens and LEDs may still show the alarm state, because RUBISE can still reach
  the device. That doesn't mean the device works.

To upgrade:

1. Disarm the alarm. Keep the RUBISE panel, the dashboard card or the app at hand:
   they all keep working.
2. Update RUBISE and restart Home Assistant. You get one notice in
   **Settings → System → Repairs** for each device that needs new firmware, and
   **ESPHome Manager** names the same devices.
3. In **ESPHome Manager**, select **Generate new firmware** on the first device.
   Its file opens. Generate it, check it, and flash the device in ESPHome. The
   device keeps its name, keys, pins and settings.
4. Wait until the device shows **Online**. Its notice disappears by itself.
5. Test it with the alarm disarmed: a code on a keypad, a scan on a reader, or a
   door on a 433 MHz sensor.
6. Repeat for the other devices.

If you changed the generated YAML, or wrote your own, replace `esphome.` with
`home_alarm.` in every `homeassistant.action` that calls RUBISE. Leave the
actions the device itself offers under `api:` as they are. If the file still has
RUBISE's `project:` block, set its `version` to `v5`, or `v4` for an RF receiver.
Without that block RUBISE can't tell that a file is old: the device just shows as
unavailable in ESPHome Manager until a call arrives.

`command_result_v2` has the `command_result` fields (`result`, `action`,
`reason`, `message`, `lockout_seconds`, `ts`) plus required string
`request_id`. RUBISE fills it with the request's `pending_action_id`, and uses
this action if the node has registered it. Older firmware gets the original
action, without the new field. A result counts only if it matches the
waiting request and arrives in time; one in the old format can't replace an
active command.

After a wrong or missing PIN, the panel may send the same `pending_action_id`
and `expires_at` again with another code, and RUBISE checks the new code as a new
attempt. Any other repeated request, including the same code again, gets the
stored result and does nothing. Failed attempts count towards the PIN lockout.

A panel can ask to start RF pairing with `keypad_intent` and
`intent: pairing_start`. This calls `home_alarm.rf_bridge_start_pairing`, which only a
Home Assistant administrator may use, and pressing a button on a panel doesn't
identify one. If the panel shows that pairing was refused, start it from RF
Bridge in the RUBISE panel. Config Lock doesn't block starting to pair, because
that only listens for a while. It does protect saving the sensor you paired.

A reader gives each scan an ID made of its boot session and a counter. Feedback
must match a scan that is still waiting and arrive within 30 seconds; after
that, the scan times out. A scan that could allow an action is never sent
again.

A device announces itself once after it starts and doesn't wait for a reply.
The probe and the announcement carry the same `boot_id`, so RUBISE synchronizes
the device only once per start. If that fails, the next probe tries again. A
working connection doesn't mean the fingerprint module is ready; that is
checked separately.

ESPHome events in Home Assistant and MQTT never contain credentials. A State
Checker keeps showing the sensor that triggered the alarm until there is a new
trigger or the alarm state changes.

## First-time setup

1. Install ESPHome and add the ESPHome integration to Home Assistant.
2. Create a YAML Builder module and select the intended role and hardware.
3. Review substitutions, pins, wiring, display geometry, API encryption, OTA
   authentication, and Wi-Fi secrets.
4. Validate and compile in ESPHome before flashing.
5. Add the node to Home Assistant. For nodes that call RUBISE services, enable
   **Allow the device to perform Home Assistant actions** in the ESPHome
   integration options.
6. Open **ESPHome Manager → Managed Devices**, discover or add the node, verify
   its service prefix, and assign the matching role.
7. Reload the ESPHome bridge. Confirm expected services in Home Assistant
   Tools.
8. Test `status_ping`, then one authorized command at a time while the alarm is
   disarmed and no incident is active.

## Service naming and direction

The name depends on who calls whom:

```text
home_alarm.<NODE>_<SERVICE_KEY>    the device calls RUBISE
esphome.<NODE>_<SERVICE_KEY>       RUBISE calls the device
```

- **Device → RUBISE**: generated/custom YAML calls a service that RUBISE
  registers in Home Assistant.
- **RUBISE → device**: RUBISE calls a service declared by the ESPHome node under
  `api.services`. ESPHome's own integration registers these.

The prefix must match exactly. If you change it, change it in the YAML and in
Managed Devices, then reload the bridge.

Two devices can end up with the same service name. An RF receiver called `hall`
and an Alarm Panel called `hall_relay` both need `hall_relay_transport_probe`.
RUBISE can't tell their calls apart, so it shows both as unavailable. Rename one
of them and flash it again.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/esphome-services-dark.webp">
  <img src="../images/manual/esphome-services-light.webp" width="760" alt="The service reference in ESPHome Manager, filtered by role and by direction.">
</picture>

## Device → RUBISE services

| Service key | Roles | Important fields | Result |
| --- | --- | --- | --- |
| `status_ping` | legacy relay, State Checker, Alarm Panel, Credential Reader | `status`, `source`, `node` | Asks for the current status; it doesn't show that a relay's connection works |
| `transport_probe` | State Checker, Alarm Panel, Credential Reader | recovery level and pending-reboot reason | Checks that calls work in both directions and changes nothing; state synchronization is reported separately |
| `rf_sensor_event` | RF receiver | required `device` plus JSON `payload`; finished sensor events from older firmware are still accepted | Raw frames go to RF Bridge; finished sensor events go to the alarm |
| `relay_transport_probe` | RF receiver | none | Checks that the relay is enabled and RF Bridge is ready to receive; changes nothing |
| `pairing_signal` | RF receiver | `result`, `sensor_id`, `source` | Fires a pairing event; it does not create a sensor by itself |
| `arm_home` | Alarm Panel | `code`, required `pending_action_id`, required `expires_at`, `source` | Arms Home after the usual checks; RUBISE answers with `command_result` |
| `arm_away` | Alarm Panel | same | Arms Away, in the same way |
| `arm_night` | Alarm Panel | same | Arms Night, in the same way |
| `arm_vacation` | Alarm Panel | same | Arms Vacation, in the same way |
| `arm_custom_bypass` | Alarm Panel | same | Arms Custom Bypass, in the same way |
| `disarm` | Alarm Panel | same | Disarms after the usual checks; RUBISE answers with `command_result` |
| `keypad_intent` | Alarm Panel | `intent`, optional credential/action context and `source` | Sends a keypad, credential, pairing, SOS or duress request to RUBISE |
| `credential_scan` | Alarm Panel, Credential Reader | `credential_type`, `credential_value`, `reader_channel`, `sequence_id`, optional `confidence` | Sends a scanned credential to Credential Manager |
| `reader_status` | Credential Reader | `status`, `source`, `reader_channel`, `message`, `sequence_id` | Announces the reader after a restart or a lost connection; changes no settings |
| `fingerprint_enrollment_progress` | Credential Reader | `finger_id`, `scan`, `sequence_id` | Updates the enrollment in progress |
| `fingerprint_enrollment_result` | Credential Reader | `finger_id`, `result`, `reason`, `sequence_id` | Finishes the enrollment, or says that it failed |
| `fingerprint_module_result` | Alarm Panel, Credential Reader | operation result, binding generation, single-use nonce, capacity, security level, and complete slot inventory | Reports a protected module operation without revealing the module's password or address |
| `reader_feedback_acknowledged` | Credential Reader | `sequence_id`, `result` | Confirms that the reader got the feedback; allows nothing |

Don't print `code`, PINs, tag UIDs or credential values in logs or status
sensors. `pending_action_id` only links a request to its answer; it doesn't
allow anything by itself.

Example device call:

```yaml
- homeassistant.action:
    action: home_alarm.<NODE>_arm_away
    data:
      code: !lambda 'return id(entered_pin);'
      pending_action_id: !lambda 'return id(pending_action_id);'
      source: "esphome_alarm_panel"
```

Example of a relay sending raw RF:

```yaml
- homeassistant.action:
    action: home_alarm.<NODE>_rf_sensor_event
    data:
      device: "alarm_relay_1"
      payload: '[{"v":"123456:1","t":0}]'
```

RUBISE logs and ignores RF payloads it can't interpret. RF Bridge decides which
sensor a raw frame belongs to.

## RUBISE → device services

### RF receiver bridge

RUBISE sends nothing to current relay firmware. Older firmware may still have
an `alarm_state_update` service, but RUBISE doesn't use it to judge the
connection.

### State Checker

- `alarm_state_update`: `alarm_state`, `armed_mode`, `phase`,
  `remaining_seconds`, `update_kind`, `ts`
- `alarm_triggered`: `armed_mode`, `triggered_at`, `initial_sensor`,
  `initial_sensor_id`, `zone`, `sensors`
- `sensor_activity`: `sensor_id`, `sensor_name`, `sensor_type`, `event`,
  `state`, `confidence`, `ts`
- `pairing_started`: `expires_in`
- `pairing_result`: `result`, `sensor_id`
- `sos_triggered`: `incident_id`, `trigger_type`, `behavior`,
  `alarm_state_before`, `alarm_state_after`, `ts`
- `sos_cleared`: `incident_id`, `cleared_by`, `ts`

`remaining_seconds` is the time left in the entry delay (`alarm_state: pending`)
or the exit delay (`arming_home`, `arming_away`), and `-1` when no countdown runs.
`update_kind` is `state_changed`, `heartbeat`, or `sync` for a resend. If an alarm
state, trigger, PIN policy, or SOS update does not reach a node, RUBISE resends
the current state once the node answers again. Meanwhile the node is shown as
degraded.

A duress incident reaches RUBISE-built nodes as an ordinary silent SOS
(`behavior: standalone_sos`). A node with hand-written YAML is not sent a duress
`sos_triggered` unless **Include duress details in events** is on, so that it
cannot start sounding for a neutral value.

A `keypad_intent` with `intent` `sos`, `duress`, or `hidden_action` uses the
**SOS behavior** or **Duress behavior** from the SOS settings. An optional
`behavior` field overrides it for that button. In Home Assistant events and MQTT,
a duress intent reads as an ordinary SOS unless the option above is on.

### Alarm Panel

The Alarm Panel receives `alarm_state_update`, `alarm_triggered`,
`sensor_activity`, `pairing_started`, and `pairing_result` as above. It gets
`sensor_activity` only from 433 MHz sensors, so that not every movement in the
house wakes its screen. A State Checker gets it from every sensor. Neither gets it
from a duress button, unless you publish duress details. The panel also receives:

- `credential_enrollment_update`: `status`, `credential_type`, `target_user`,
  `finger_id`, `remaining_seconds`
- `command_result`: `result`, `action`, `reason`, `message`,
  `lockout_seconds`, `ts`
- `command_policy_update`: `pin_policy`, one `*_requires_pin` boolean for each
  arm/disarm command, and `ts`
- `fingerprint_enroll`: `finger_id`, `num_scans`
- `fingerprint_cancel_enroll`: no fields
- `fingerprint_delete`: `finger_id`
- `fingerprint_status_request`: `request_id`; asks what the firmware supports
  before a protected enrollment or recovery
- `fingerprint_module_control`: an operation on the protected module, with its
  password, module address, binding generation and optional single-use scan
  nonce

The device answers `fingerprint_status_request` with the Home Assistant action
`fingerprint_firmware_status_v2`. The answer carries the request ID, the boot
session and a manifest sequence number that only goes up, so an old message
can't pass for a new answer. RUBISE checks the firmware protocol version and
the fingerprint component's own version (its ABI) separately. Both are
currently 2.

Generated Alarm Panel YAML may also declare `fingerprint_delete_all` as a
device-local compatibility hook. RUBISE does not currently invoke that service
through the managed runtime profile, so it is not an active RUBISE-to-device
contract.

### Credential Reader

- `credential_enrollment_update`: enrollment state and remaining time
- `reader_feedback`: `sequence_id`, `result`, requested `action`, `reason`,
  `display_message` (safe to show to anyone), `feedback_profile`, `message`
  (for older firmware), `remaining_seconds`, and `ts`
- `reader_identify`: `sequence_id`, `duration_seconds`
- `fingerprint_enroll`: `finger_id`, `num_scans`
- `fingerprint_cancel_enroll`: no fields
- `fingerprint_delete`: `finger_id`
- `fingerprint_status_request` and `fingerprint_module_control`: the same as
  for an Alarm Panel

The generated YAML waits a moment before its first announcement and sends no
Home Assistant action until `api.connected` with
`state_subscription_only: true` is true. If you write your own, put that option on the `api.connected`
condition; `homeassistant.action` doesn't have it.

New fingerprint readers use RUBISE's component from GitHub, fixed to release
`fingerprint-grow-v4.0.0`. You don't need to copy any files, but the first
compile needs access to GitHub. The Builder also offers the same component as a
local copy for compiling offline, password protection with stock ESPHome in two
flashes, and stock ESPHome without protection. Only RUBISE's component can
control the module and check its stored fingerprints on request. [ESPHome
Manager](../panels/esphome.md#fingerprint-readers) compares the methods and
explains the two flashes.

RUBISE checks the module once after setup and once after each reconnect. It
doesn't poll it in between.

`sequence_id` links feedback to one scan. It doesn't allow anything, and the
firmware ignores results for an earlier scan. If you write your own reader
firmware, always wait for RUBISE's answer: don't remember earlier decisions or
work out access on the device.

To declare an action on your own node:

```yaml
api:
  actions:
    - action: command_result
      variables:
        result: string
        action: string
        reason: string
        message: string
        lockout_seconds: int
        ts: string
      then:
        - lambda: |-
            // Show RUBISE's answer on the display.
```

## Alarm state and PIN rules

RUBISE decides the alarm state; a device only shows it. After connecting or
recovering, a device can send `status_ping` to get the current state.

The PIN policy is one of:

- `arm_without_pin`
- `always_require_pin`
- `no_pin_required`

Don't work out from the policy name whether to ask for a PIN. Use the
`*_requires_pin` value for each action in `command_policy_update`.

A `command_result` can be `accepted`, `invalid_pin`, `locked_out`, `rejected`
or `error`. While the alarm is triggered, RUBISE rejects requests to arm;
disarm first.

## Changing YAML safely

1. Keep a backup of the deployed YAML and working firmware.
2. Regenerate to a separate file and compare it with the deployed version.
3. Preserve exact node prefix, service keys, field names, and types.
4. Check the ESPHome release notes for changes to your framework, board, pins
   and components, including external ones. To copy a string from an API
   service, use `std::string(value)`; `.str()` doesn't exist in every release.
5. Validate and compile.
6. Flash with a recoverable method, then test reconnect, state sync, commands,
   physical input, display, and OTA.

Changes to the display layout, LEDs or extra sensors rarely cause trouble.
After changing the board, framework, pins, services, credentials or alarm
commands, go through every step.

## Troubleshooting

- **Device needs new firmware:** see
  [Upgrading to RUBISE 1.1.0](#upgrading-to-rubise-110).
- **Services missing:** verify the node prefix, role, generated `api.services`,
  Home Assistant action permission, and bridge reload.
- **No state updates:** call `status_ping`, confirm the managed device is
  enabled/online, and inspect ESPHome and Home Assistant logs.
- **Command rejected:** inspect `command_result`, current alarm state, mode
  availability, action PIN requirement, user permission, and lockout.
- **Every command from a generated keypad ends in `command_expired`:** firmware
  generated by RUBISE 1.0.1 or older sends a deadline that has already passed.
  Generate and flash new firmware with RUBISE 1.1.0. With your own YAML, check
  the device's clock, and don't add seconds to `ESPTime::timestamp` before
  `strftime`: it ignores that field. Use
  `ESPTime::from_epoch_utc(time.timestamp + 30)`.
- **RF activity ignored:** confirm the integrated RF Bridge and managed relay
  are enabled, Home Assistant action permission is enabled for the ESPHome
  node, and `relay_transport_probe` succeeds. RF frames receive no
  per-frame acknowledgement.
- **Display/keypad mismatch:** verify board, display model, dimensions,
  rotation, pins, touch, and key matrix against the physical module.
- **YAML stopped validating after an update:** regenerate, compare ESPHome
  release changes, then validate and compile again.
- **"Your ESPHome version is too old. Please update to at least 2026.9.0":**
  the module uses encrypted OTA updates and the Device Builder is older than
  2026.9.0. Update the builder, or set **OTA update security** to **Legacy OTA
  password** for that module. See [OTA update security](#ota-update-security).
- **OTA upload refused because "the running firmware predates ESPHome
  2026.9.0":** the device is still on firmware that cannot accept encrypted
  updates. Install once in legacy mode, then switch back to encrypted.
- **A Device Builder older than 2026.9.0 cannot update a device (the upload
  stops during the handshake, for example "Device closed connection without
  responding"):** the device runs encrypted firmware, which turns away builders
  that cannot encrypt. Older builders do not recognize that refusal, so the
  message is vague. See [Going back to an older Device
  Builder](#ota-update-security).
- **Device Builder warns that the OTA password "wastes significant flash and
  RAM":** the module is in legacy password mode on a 2026.9.0+ builder. Switch
  it to **Encrypted**.
- **`fingerprint_grow took a long time` warning:** usually harmless. Reading
  and matching a finger can take about a second, and ESPHome waits for it. The
  `max` in the message changes because ESPHome raises it each time. Look into
  it if the device stalls for several seconds again and again, or you see UART
  errors, disconnects or watchdog resets.
- **Compile error saying `std::string` has no member named `str`:** an older
  RUBISE version generated the YAML, or a lambda you added uses `.str()`.
  Regenerate it with the current version, and use `std::string(value)` in your
  own lambdas.

## Limitations

- RUBISE can't check your wiring. When a device accepts a call, that doesn't
  prove its display, buzzer or reader did what it should, so test the hardware
  yourself.
- The devices and roles that discovery suggests can be wrong.
- An ESPHome update can break your own YAML or third-party components.
- The RF receiver role can't switch a siren or other output.
