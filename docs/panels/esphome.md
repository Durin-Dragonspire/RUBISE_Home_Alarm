# ESPHome Manager

With ESPHome Manager you can build your own alarm hardware from small ESP32
boards and connect it to RUBISE. It supports wall keypads, tag and fingerprint
readers, status displays and 433 MHz receivers.

**ESPHome** is free software for these boards. You describe the device in a text
file (YAML), and ESPHome builds the program (firmware) from it and puts it on
the board. RUBISE's **YAML Builder** writes that file for you. The modules talk
to RUBISE through Home Assistant's ESPHome integration, so you don't need MQTT.

The Builder's YAML works as generated. You can also adapt it to your own
hardware, or write your own. As long as a device keeps the node prefix and its
role's service names and fields, **Discover ESPHome** can find it, RUBISE keeps
it in sync with the alarm and checks its connection, and its commands go through
the normal security checks. [ESPHome services](../reference/esphome.md) lists
every service.

An ESPHome door contact that already appears as a Home Assistant
`binary_sensor` doesn't need a role here. Add it in [Devices](devices.md) →
Alarm Sensors like any other sensor.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/tab-esphome-manager-dark.webp">
  <img src="../images/manual/tab-esphome-manager-light.webp" width="760" alt="The ESPHome Manager tab with Managed devices and YAML Builder, and Discover ESPHome, Reload bridge and Add manually.">
</picture>

## Roles

| Role | Choose it for | Check that |
| --- | --- | --- |
| **State Checker** | A display or LEDs that show the alarm state, for example by the garage door. | It follows the real state after a change and after reconnecting. |
| **Alarm Panel** | A wall keypad or display that can arm and disarm, with an optional tag or fingerprint reader built in. | It shows the right state, and an authorized command gives the expected result. PINs are always checked by RUBISE, not on the module. |
| **Credential Reader** | A separate NFC, RFID or fingerprint reader, with optional feedback. | A scan reaches [Credential Manager](credentials.md) from the right reader. |
| **Relay** | An RF receiver that forwards 433 MHz codes to [RF Bridge](rf-bridge.md). | Activity from your sensors reaches RF Bridge. It doesn't switch outputs; use [Recipes](recipes.md) for sirens and lights. |

## The views

- **Managed devices**: the modules RUBISE knows, their role, connection and
  synchronization status.
- **YAML Builder**: create the ESPHome YAML for a new module.
- **Help**: the setup guide and the full service reference.

## Common tasks

### Build a new module

You need: an ESP32 board, the parts for its role (keypad, display, reader or
433 MHz receiver), and the ESPHome Device Builder add-on in Home Assistant to
compile and flash.

1. In **YAML Builder**, select **Add module/device**.
2. Fill in the module:

   | Field | What to choose |
   | --- | --- |
   | **Module type** | The role: Relay, State Checker, Alarm Panel or Credential Reader. |
   | **Module label** | A name for the panel. It also suggests the device name. |
   | **Board preset** | Your board. The original ESP32 DevKit is the default; boards with the ESP32-S2, S3, C3 and C6 chips are listed too. **Manual board id** for others. |
   | **Framework** | ESP-IDF or Arduino. The default suits the role. The ESP32-C6 only works with ESP-IDF. |
   | **Friendly device name** / **Device slug** | The name in Home Assistant and the ESPHome node name (lowercase, dashes). |
   | Pins | Match the keypad, display, reader or RF input to your actual wiring. **I am using a board with additional GPIOs** allows pins outside the list of your board. |
   | **LED slot count** | State Checker only: how many sensor lights the board has. It starts with one per sensor, already assigned, up to 14. |
   | **Logger level** | How much the board logs. INFO is fine. |
   | **Credential output** | **Use ESPHome secrets.yaml references** (recommended) keeps passwords out of the main file. |
   | **OTA update security** | Encryption by default; see below. |

3. Select **Validate**. The YAML is shown only once the definition passes.
   **Wiring preview** draws the board with every connection; see
   [Wiring preview](#wiring-preview) below.
4. Select **Generate**. Copy the YAML into a new device in the ESPHome
   dashboard. Copy or download **secrets.yaml** into ESPHome's secrets, then
   validate, compile and flash there. The first time, plug the board into
   your computer by USB and use **Install** in the ESPHome dashboard; later
   updates go over Wi-Fi (OTA).
5. Add the module in Home Assistant's ESPHome integration, then register it
   below.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/esphome-builder-dark.webp">
  <img src="../images/manual/esphome-builder-light.webp" width="760" alt="The YAML Builder with an entrance keypad, a hallway RF receiver and a garage status display, each with Edit, Duplicate, Validate, Generate and Delete.">
</picture>

**Duplicate** copies a module definition as a starting point for the next one.
The copy keeps the name with a number added, such as "Hall reader 2".
Validation here checks the definition only; ESPHome's own compile is a separate
step.

Generated YAML protects OTA updates with encryption by default. If your
ESPHome Device Builder is older than 2026.9.0, set **OTA update security** to
**Legacy OTA password**; see [ESPHome services](../reference/esphome.md#ota-update-security). After you upgrade RUBISE,
regenerate the YAML before compiling if the release notes mention the Builder.
A compile error saying `std::string` has no member named `str` means the YAML
is from an older version. Regenerate it rather than editing one line.

Never drive sirens, relay coils or other high-current loads straight from an
ESP pin. Use a properly rated, isolated interface.

### Wiring preview

The picture shows your board, the parts you chose and the wire between each
pair of pins. It appears while you edit a module and again after **Generate**.
**Expand preview** opens it on the whole screen.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/esphome-wiring-dark.webp">
  <img src="../images/manual/esphome-wiring-light.webp" width="760" alt="The wiring preview of an entrance keypad: an ESP32 board in the middle, connected to an RGB LED, a display and a keypad, with a list of the connections to tick off.">
</picture>

Point at a wire, a pin or a part to follow it, and tick each connection off as
you make it; the ticks are kept in this browser. **What you need** lists the
parts to have ready. **Wire it step by step** shows one wire at a time, with
the place of the pin on the board. You can also save the picture or print it
together with the list of connections.

While you edit a module, select a pin on a part and then a lit pin on the board
to move the wire there. When a pin is used twice or doesn't suit its job, a
message explains why, and **Fix all** moves the wires to pins that work. The
changes are kept once you save the module.

Boards sold under the same id can look different. If the picture doesn't match
yours, choose **Your board** or the number of pins above it, and always go by
the names printed on the board. The preview can't see your actual wiring, so
check it yourself before you connect the power.

### Register a module

1. Make sure the node works in Home Assistant's ESPHome integration.
2. In its ESPHome integration options, turn on **Allow the device to perform
   Home Assistant actions**. Keypads and readers need this.
3. In **Managed devices**, select **Discover ESPHome**. RUBISE proposes nodes
   it recognizes. Confirm the role and save. Use **Add manually** only if you
   know the node's name and service prefix.
4. Run the check for its role from the table above, with the alarm disarmed.

**Reload bridge** reconnects RUBISE to its modules after changes.

The **Device label** is just a name. The **ESPHome node / service prefix**
must match the node in Home Assistant. If two ESPHome entries in Home Assistant
point to the same address, tidy them up there before adopting the device
again.

### Read the status

- **Transport**: whether RUBISE can reach the module through Home
  Assistant. Current firmware answers a round-trip check.
- **Needs new firmware**: the firmware is too old for this version of RUBISE, so
  nothing the device sends arrives. Select **Generate new firmware**, check the
  file and flash the device. Home Assistant shows the same notice under
  **Settings → System → Repairs** until the device is back with the new firmware.
- **Unavailable**: RUBISE hasn't heard from the module for more than 90 seconds.
  Home Assistant may still show its entities, such as the reboot button. They
  only prove that Home Assistant reaches the module, not the other way around.
- **State synchronization**: whether the current alarm state and PIN policy
  reached the module. If a module is connected but shows an old state, check
  its role, node prefix and synchronization details.

Removing a node from RUBISE ends its role. Its entry in Home Assistant's
ESPHome integration stays until you remove it there.

**Purge** deletes a removed module's configuration for good. For a fingerprint
reader it revokes that module's fingerprints at once, and can **Delete all
fingerprint templates**, **Reset module security** or **Delete one template
slot** on the hardware. Without **Reset module security** the module stays
locked. RUBISE keeps its password and uses it when you add the module again.

### Adapt the generated YAML

You can change the generated YAML to suit another board, display or keypad
layout, or to add LEDs and extra sensors. You can also write your own. RUBISE
relies on:

- the node prefix (the ESPHome node name);
- the service names of the module's role;
- the fields and field types of each service.

Keep those as listed in [ESPHome services](../reference/esphome.md). The
generated firmware also recovers by itself from a lost connection and, for
fingerprint readers, protects the module. Keep that logic, or build your own,
when you rewrite a file.

An adapted file is yours to maintain. When a RUBISE update changes the
Builder, regenerate into a new file, compare, and carry your changes over.
Validate and compile again after every ESPHome, board, pin or component
change.

## Alarm Panel keypads

- **Action first**: choose the action, enter the PIN and press `#`.
- **PIN first**: enter the PIN, then press the action to send it at once.
- Actions without a PIN need a single `#` to confirm by default. You can turn
  this off in the Builder.
- While the alarm is triggered, the keypad can still disarm, but it can't arm.
- The screen and speaker count down the exit delay while arming, and the entry
  delay while there is still time to disarm. The speaker beeps can be turned off
  in the Builder. Typing a PIN shows your digits in place of the countdown.
- After a wrong PIN, type the right one and press `#` again.
- The clock can follow the system, or show 12-hour or 24-hour time.

## Fingerprint readers

Grow-compatible fingerprint modules can be locked to one physical module, so
that a swapped module can't be used with your enrolled fingers. Choose a
method in the YAML Builder:

| Method | Flashes | Protection |
| --- | ---: | --- |
| **Enhanced protection from pinned GitHub release** (default) | 1 | Module password, address and slot inventory bound to RUBISE. First compile needs internet. |
| **Native ESPHome two-flash protection** | 2 | Password change with stock ESPHome. |
| **Enhanced protection from a local component copy** | 1 | Same as GitHub, for offline builds. You copy the component files yourself. |
| **Unprotected native compatibility mode** | 1 | Slot numbers only. No physical module check. |

For the enhanced methods:

1. Flash once and let the reader connect.
2. In **Managed devices**, review the reader's firmware and Grow status.
3. Select **Set up reader** to secure the module. Fingerprints stay blocked
   until the module shows **Protected**.

For the two-flash method, generate both stages together. Flash Stage 1,
confirm it completed, then flash Stage 2. Don't regenerate between stages. A
lost stage-2 password can lock the module.

Enrollment itself happens in [Credential Manager](credentials.md). If the
reader isn't ready, check the UART wiring (the TX and RX pins chosen in the
Builder; 57,600 baud unless you chose another speed), the power supply and the free slots.

The enhanced component comes from the public
[rubise-esphome-components](https://github.com/Durin-Dragonspire/rubise-esphome-components)
repository. Generated YAML pins a fixed release tag, so builds don't change
unexpectedly.

## Technical details

- **Encrypted OTA updates:** a board still running firmware from before
  ESPHome 2026.9 can't receive an encrypted update. Install once in legacy
  mode from a 2026.9 or later Builder, or flash it by USB, then switch.
- **Service names:** RUBISE calls the board as `esphome.<node>_<service_key>`, and
  the board calls RUBISE as `home_alarm.<node>_<service_key>`. The node prefix
  must match exactly. See the [ESPHome reference](../reference/esphome.md).
- **Fingerprint UART speed:** 57,600 baud by default, selectable from 9,600
  to 115,200 in the Builder.

## Help

**Help** has a complete setup tutorial, safe tests, troubleshooting and the
current limitations. It also lists every service each role sends and receives,
as [ESPHome services](../reference/esphome.md) does.

## Related

- [Credential Manager](credentials.md), [RF Bridge](rf-bridge.md)
- [ESPHome services](../reference/esphome.md)
