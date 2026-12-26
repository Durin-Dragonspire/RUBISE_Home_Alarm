![RUBISE emblem: a red bird in a beret holding a ruby, inside a gold-edged shield](images/banner.webp)

# RUBISE Home Alarm

**Protect what is precious.**

RUBISE turns Home Assistant into a complete home alarm: a card everyone in the
house can use, and a panel where you set up everything else without writing
YAML. It works with the sensors you already own.

[![HACS custom repository](https://img.shields.io/badge/HACS-Custom-650E28)](https://hacs.xyz/)
[![Home Assistant 2026.12 or newer](https://img.shields.io/badge/Home%20Assistant-2026.12%2B-650E28)](https://www.home-assistant.io/)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/License-AGPL--3.0--or--later-650E28)](https://www.gnu.org/licenses/agpl-3.0.html)

[Install](#install) ·
[See the panels](#a-panel-for-everything) ·
[All features](#all-features) ·
[Website and documentation](https://rubise.eu/)

![A Home Assistant dashboard in dark mode with the RUBISE alarm card](images/dashboard.webp)

## Why RUBISE

- **It lives in your Home Assistant.** The alarm runs on your own system. There
  is no RUBISE account to create.
- **No YAML needed.** Guided setup takes you from the first PIN to a test
  notification, and every setting has a place in the panel.
- **Use the sensors you have.** Home Assistant entities, MQTT, ESPHome and
  inexpensive 433 MHz sensors work side by side in the same zones.
- **Made for a household.** Everyone gets their own PIN, role and tags. Guests
  can get access that ends by itself.
- **You know what happened.** Who armed, what opened, which message was sent and
  to whom: it's all recorded.
- **It fits in.** RUBISE is one standard alarm entity, so dashboards,
  automations, Apple Home and Google Home can use it like any other alarm.

## The alarm card

One card for arming, disarming and seeing what's going on, with a keypad and
live countdowns. Choose the standard, compact, monitor or wall panel layout,
and a theme that suits your dashboard.

![The alarm card in four states: arming with a countdown, armed, entry delay and triggered](images/alarm-card.webp)

## A panel for everything

| Overview | Sensors |
| :---: | :---: |
| ![Overview with the alarm status and what needs attention](images/overview.webp) | ![The sensor list with paired door, window and motion sensors and their zones](images/sensors.webp) |
| Is everything ready? See it at a glance. | Every sensor in one list, wherever it comes from. |

| Zones | Modes |
| :---: | :---: |
| ![Zones for the entrance, perimeter, interior, garage and fire sensors](images/zones.webp) | ![Alarm modes with their own delays and zones](images/modes.webp) |
| Group sensors, keep smoke alarms always on, or ask for a second sensor before an alarm. | Home, Away, Night, Vacation and Custom Bypass, each with its own zones and delays. |

| Users | Credentials |
| :---: | :---: |
| ![Household members with their roles](images/users.webp) | ![Keyring tags linked to household members](images/credentials.webp) |
| Personal PINs, roles, and access that expires. | NFC tags, RFID cards, QR codes and fingerprints, each linked to a person. |

| Notifications | SOS / Duress |
| :---: | :---: |
| ![Notification rules for each alarm event](images/notifications.webp) | ![SOS and duress settings with trusted contacts](images/sos.webp) |
| Decide who hears about what, and who is next if nobody responds. | Call for help openly, or quietly with a duress PIN that appears to disarm normally. |

| Recipes | Alarm History |
| :---: | :---: |
| ![Recipes with bedtime arming schedules](images/recipes.webp) | ![The history timeline with arming, sensor and user events](images/history-timeline.webp) |
| Arm at bedtime, when everyone leaves, or switch on the lights when the alarm goes off. | Search everything that happened, replay an alarm, or export it. |

The heatmap shows how active each sensor was, day by day:

![A heatmap of activity for each sensor over the last 14 days](images/history-heatmap.webp)

## ESPHome Manager

**Confirm the device's role. RUBISE handles the conversation, both ways.**

A keypad on the wall should know what the alarm is doing, and the alarm should
know what was typed on the keypad. Normally you would build that yourself, with
an automation for every message in each direction. RUBISE sets it up for you.

![Two-way link: RUBISE sends alarm state, countdowns, triggers, SOS, allowed commands and results to the ESPHome device; the device sends arm and disarm requests, PINs, tag and fingerprint scans, SOS and connection checks to RUBISE](images/esphome-two-way.webp)

- **Set up automatically.** RUBISE finds the ESPHome devices already in Home
  Assistant. You confirm what each one is, and it connects the matching
  services. There are no automations or MQTT topics to write.
- **From RUBISE to the device.** Alarm state, countdowns, what triggered, SOS,
  which commands are allowed, and the result of each one.
- **From the device to RUBISE.** Arm and disarm requests, PINs, tag and
  fingerprint scans, and SOS. RUBISE checks the PINs and permissions, so the
  device never decides on its own.
- **Keeps itself in step.** Devices check the full round trip every minute, and
  get the current alarm state again after a restart or a lost connection.
- **Your hardware, your firmware.** The YAML Builder writes a starting file for
  your board and draws the wiring. Your own YAML works too, as long as it keeps
  the same service names and fields.

| YAML Builder | Wiring preview |
| :---: | :---: |
| ![The YAML Builder with an entrance keypad, an RF receiver and a garage status display](images/esphome-builder.webp) | ![The wiring preview for the entrance keypad](images/esphome-wiring.webp) |
| Pick a role and a board, and get a working starting point. | See which pin goes where before you solder. |

| Role | What it does |
| --- | --- |
| **Alarm Panel** | A keypad with a display: arm, disarm and call for help, with live status and countdowns. |
| **Credential Reader** | Reads tags or fingerprints, shows the result, and helps you enroll new ones. |
| **State Checker** | A status display with lights for your sensors. It listens and never controls the alarm. |
| **RF receiver** | Passes 433 MHz codes on to the RF Bridge. It mainly sends. |

ESPHome devices need the option **Allow the device to perform Home Assistant
actions**, which you turn on once per device in Home Assistant.

## RF Bridge

**Give inexpensive 433 MHz sensors a place in a real alarm.**

Many low-cost door contacts, motion sensors and remotes only send a short radio
code. RF Bridge learns those codes through a small receiver, and then treats
each one like any other sensor.

- **Guided pairing.** Choose the type, trigger the sensor, review the result.
  For a door, RUBISE wants to see both open and closed before it trusts it.
- **Only trusted codes count.** Battery, tamper and unknown codes don't set off
  the alarm.
- **See what arrives.** A live view, sensor health, and a review list for codes
  it doesn't recognize.
- **Import and export.** Back up your paired sensors or move them.

| Overview | Pairing |
| :---: | :---: |
| ![RF Bridge quick actions and the latest activity of paired sensors](images/rf-overview.webp) | ![Choosing a sensor type for guided 433 MHz pairing](images/rf-pairing.webp) |

## MQTT Manager

**Add MQTT sensors by triggering them, not by typing topics.**

Tell RUBISE what kind of device it is, open the door, and it finds the sensor
and confirms both states. It uses the MQTT connection Home Assistant already
has, and everything is off until you turn it on.

- **Guided sensor setup** for Zigbee2MQTT, Tasmota, Tasmota RF bridges, ESPHome,
  Shelly, OpenMQTTGateway, rtl_433 and other devices.
- **Import from Zigbee2MQTT.** Load your devices, choose the zones, done.
- **Share the alarm** with other systems by publishing its state and events.
- **Accept commands** from an MQTT keypad, checked against a PIN.
- **Tag readers** that send their tags over MQTT.
- **Diagnostics** that say why a message was accepted, ignored or rejected.

| MQTT sensors | Zigbee2MQTT import |
| :---: | :---: |
| ![MQTT sensors with their state, battery and last message](images/mqtt-sensors.webp) | ![Choosing Zigbee2MQTT sensors to import and the zone for each](images/mqtt-import.webp) |

## All features

<details>
<summary><b>Alarm, modes and zones</b></summary>

- Five modes: Home, Away, Night, Vacation and Custom Bypass
- Exit and entry delays per mode
- Always-on zones for smoke, water and CO sensors
- Two-sensor confirmation to avoid false alarms
- Rules for sensors that are open or offline when you arm

</details>

<details>
<summary><b>People and access</b></summary>

- Admin, user and guest roles
- Temporary access that ends by itself
- Lockout after wrong PINs
- NFC tags, RFID cards, QR codes, barcodes and fingerprints
- PIN rules for Apple Home and Google Home

</details>

<details>
<summary><b>Notifications and emergencies</b></summary>

- Groups, and a rule for each kind of event
- Reminders while an alarm is active, and escalation to more people
- Buttons on the notification, such as Disarm or Acknowledge
- Your own wording for messages, per language or device
- Sensor Alerts that work whether or not the alarm is armed
- SOS and duress with silent, loud and incident-only behavior

</details>

<details>
<summary><b>Automation</b></summary>

- Alarm Scheduler to arm and disarm at set times
- Smart Arm Triggers and arming when everyone has left
- Alarm Reactions for lights, sirens, locks, scripts and scenes
- Action Schedules and Vacation Schedules
- A standard alarm entity and events for your own automations

</details>

<details>
<summary><b>History</b></summary>

- Timeline, alarms, sensors, users and heatmap views
- Step-by-step alarm replay
- Search, CSV export and printing
- A record of which notifications were sent, and the result

</details>

<details>
<summary><b>Setup and care</b></summary>

- Guided setup and guided sensor tests
- Configuration lock and an audit log of settings changes
- Backup and restore
- Panel and notifications translated into many languages

</details>

## Install

You need **Home Assistant 2026.12 or newer** and an administrator account.
MQTT, ESPHome and extra hardware are optional.

### With HACS

[![Open this repository in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Durin-Dragonspire&repository=RUBISE_Home_Alarm&category=integration)

1. Select the button above. Or, in HACS, open **Custom repositories** and add
   `https://github.com/Durin-Dragonspire/RUBISE_Home_Alarm` with the type
   **Integration**.
2. Select **Download**, then restart Home Assistant.
3. Go to **Settings → Devices & services → Add integration** and choose
   **RUBISE Home Alarm**.
4. Open **RUBISE Home Alarm** in the sidebar and follow **Guided setup**.

### Manually

1. Download `home_alarm.zip` from the
   [latest release](https://github.com/Durin-Dragonspire/RUBISE_Home_Alarm/releases/latest).
2. Create the folder `custom_components/home_alarm` in your Home Assistant
   configuration folder, and extract the files into it.
3. Restart Home Assistant, then continue with step 3 above.

## Use it in your automations

RUBISE adds `alarm_control_panel.home_alarm`. This example turns on a light when
the alarm goes off:

```yaml
alias: Light up the hallway when the alarm goes off
triggers:
  - trigger: state
    entity_id: alarm_control_panel.home_alarm
    to: triggered
actions:
  - action: light.turn_on
    target:
      entity_id: light.hallway
    data:
      brightness_pct: 100
```

You can do the same without YAML, with an **Alarm Reaction** in Recipes.

## Good to know

> **Safety notice.** RUBISE is not a certified alarm system or a monitoring
> service. It is provided as is, without any warranty, and you are responsible
> for your installation. Don't rely on it alone for fire, medical or police
> response. Read the [disclaimer](DISCLAIMER.md) before you rely on it.

- Change the default SOS and duress PINs before you turn that feature on.
- Test your sensors, delays, sirens and notifications before you count on them,
  and again after larger changes.
- Turn on the configuration lock and export a backup when you're done.

**Need help?** Report problems in the
[issue tracker](https://github.com/Durin-Dragonspire/RUBISE_Home_Alarm/issues)
with your Home Assistant and RUBISE versions. Never post PINs, tokens or other
credentials.

## License

RUBISE Home Alarm is free software under the [AGPL-3.0-or-later](LICENSE).
See [NOTICE](NOTICE) for the additional terms. The fingerprint component is
based on ESPHome's and is licensed under GPL-3.0.
