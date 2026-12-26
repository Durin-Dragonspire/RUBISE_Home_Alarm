![RUBISE Home Alarm: the emblem, a red bird in a beret holding a ruby inside a gold-edged shield, beside the name](images/banner.webp)

# RUBISE Home Alarm

RUBISE turns Home Assistant into a complete home alarm: a card everyone in the
house can use, and a panel where you set up everything else without writing
YAML. It works with the sensors you already own.

[![HACS custom repository](https://img.shields.io/badge/HACS-Custom-650E28)](https://hacs.xyz/)
[![Home Assistant 2026.10 or newer](https://img.shields.io/badge/Home%20Assistant-2026.10%2B-650E28)](https://www.home-assistant.io/)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/License-AGPL--3.0--or--later-650E28)](https://www.gnu.org/licenses/agpl-3.0.html)

[Install](#install) ·
[Alarm card](#the-alarm-card) ·
[Arms when you leave](#leave-home-rubise-arms-itself) ·
[Notifications](#alerts-that-reach-someone) ·
[SOS and duress](#sos-and-duress) ·
[Tags and fingerprints](#a-tag-on-your-keyring) ·
[Sensor Alerts](#sensor-alerts) ·
[Alarm History](#alarm-history) ·
[Phone app](#the-rubise-phone-app-coming-soon) ·
[Hardware](#hardware-and-integrations) ·
[All features](#all-features) ·
[Website and documentation](https://rubise.eu/)

![A Home Assistant dashboard in dark mode with the RUBISE alarm card armed in Away mode, beside the doors, windows and motion sensors](images/dashboard.webp)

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

### More than arming and disarming

Home Assistant can already switch an alarm on and off. RUBISE adds what usually
takes a folder of automations to build, or isn't there at all:

- **It arms when the house empties**, after checking that nobody stayed behind.
- **An alarm nobody answers moves on** to the next people, with buttons on the
  message to deal with it.
- **A duress PIN** looks like a normal disarm and quietly calls for help.
- **A tag, a card or a fingerprint** disarms for the person it belongs to.
- **A history you can replay**, to see how an alarm started, step by step.
- **In your language.** The panel and the notifications come in 29 languages,
  and in eight styles for fun, from Pirate to Shakespearean.

Every release runs through more than 5,500 automated tests.

## The alarm card

One card for arming, disarming and seeing what's going on, with a keypad and
live countdowns.

![The alarm card in four states: arming with a countdown, armed, entry delay and triggered](images/alarm-card.webp)

### Make it yours

Seven themes, each in light and dark. The glow behind the color can be off, soft
or full.

![The alarm card in seven themes: RUBISE, Blue, Noir, Red, Gold, Green and Pink, plus RUBISE with full glow](images/card-themes.webp)

Four layouts, from a small card for your phone to large buttons for the tablet
in the hallway:

![The alarm card in four layouts: Standard, Compact, Monitor with active sensors first, and Wall panel with large buttons](images/card-layouts.webp)

- **Set each card on its own.** The wall tablet, the phone and the admin
  dashboard can all look different.
- **Size it to fit.** Scale the whole card, or only the keypad buttons and their
  spacing.
- **Show what matters.** Choose how many active sensors and recent events to
  list, and whether the keypad is always there, only when needed, or hidden.
- **Use your own icon** in place of the RUBISE emblem, or none at all.
- **No code.** Pick everything in Home Assistant's dashboard editor, or start
  from a ready-made template in the panel's Alarm Card tab.

## Leave home. RUBISE arms itself.

No more "did anyone set the alarm?". RUBISE follows the phones Home Assistant
already knows. When the last person leaves, it waits a few minutes, checks that
nobody is still home, and arms.

![Phone departure arming with a rule for the whole household and a reminder for one person](images/departure.webp)

- **You choose who counts.** One person, anyone in a group, or only when
  everyone has left.
- **Arm, ask or just watch.** RUBISE can arm by itself, send a notification with
  an arm button, or only record what it would have done.
- **It makes sure first.** It won't arm while someone else is home, and it waits
  for a location that confirms you really left. Come back during the countdown
  and it stops.
- **It never disarms.** A phone arriving home doesn't switch the alarm off.
- **Try it safely.** Simulate a departure or watch your phones on a live map
  without arming anything.
- **See every step.** Each departure is recorded: who left, when the countdown
  started, and why the alarm was or wasn't armed. Coordinates aren't stored
  unless you ask for them.

It uses the location in Home Assistant, for example from the Home Assistant
Companion app. How soon it notices depends on how often the phone reports.

## Alerts that reach someone

**An alarm is only useful if someone hears about it.**

Choose who is told about each kind of event. If nobody deals with it, RUBISE
reminds them, and then tells more people.

![Escalation settings: ten minutes after an unanswered alarm, the neighbor is told on their phone](images/notifications.webp)

- **A rule for each event.** The alarm going off, the entry delay, an SOS, a
  sensor that went offline: each goes to the groups or phones you choose.
- **Choose a person, not a phone.** For an SOS or an escalation, pick someone by
  name and RUBISE tells every phone that belongs to them.
- **Reminders.** While the alarm stays triggered, RUBISE can keep reminding you.
  It waits for new movement unless you change that, so one event doesn't become
  ten messages.
- **Escalation.** Still unanswered after ten minutes? Tell the neighbor, or
  anyone else you choose. Disarming stops it.
- **Buttons on the message.** Disarm, Silence siren or False alarm, straight
  from the notification. Each one is checked with a PIN or an approved phone.
- **Loud when it matters.** Set each phone to silent, vibrate or sound for each
  level of urgency, and let real alarms through Silent and Do Not Disturb.
- **Your words, their language.** Rewrite any message, and send it to each phone
  in its own language.
- **A record of every message.** See what was sent to whom, and whether the
  phone confirmed it.

![An unanswered alarm, step by step: the family is told with Disarm, Silence siren and False alarm buttons, a reminder follows new movement, and after ten minutes the neighbor is told](images/escalation.webp)

Reminders, escalation and buttons are off until you turn them on. Notifications
use what Home Assistant already offers, such as the Home Assistant Companion app.

## SOS and duress

**Ask for help out loud, or without anyone noticing.**

![SOS and duress: who gets told, the readiness check and the PIN settings](images/sos.webp)

- **Duress PIN.** Someone forces you to disarm. You type the duress PIN instead
  of your own. The alarm switches off as if nothing happened, and the people you
  chose get an emergency message.
- **It stays hidden.** The phone the duress PIN was typed on isn't alerted, and
  duress messages never use the alarm sound.
- **SOS.** A panic button, an SOS PIN, a button or hidden gesture on the alarm
  card, or a keypad on the wall.
- **You choose what happens.** Stay silent, sound the sirens, only tell your
  contacts, or trigger the full alarm.
- **Someone takes charge.** Acknowledge an incident to show you're on it. It
  stays open until someone clears it, and the history records who did.
- **Test it safely.** A readiness check shows what is missing, and a preview
  shows exactly who would be told.

## A tag on your keyring

**Tap to disarm. No PIN to remember, and the history knows it was you.**

NFC tags, RFID cards, key fobs and fingerprints. Each one belongs to a person.

![Credential Manager: tags and cards grouped under the household member who owns them](images/credentials.webp)

- **Decide what a scan does.** Arm or disarm at once, approve the next button
  press on the wall tablet, or only record who came home.
- **Decide where it works.** At one reader, at the controls you pick, or
  anywhere.
- **Lost a tag?** Switch that one off. Everyone else's keep working.
- **Private.** Tag numbers and fingerprint data are never shown, logged or put in
  a backup.
- **Readers you can build or buy.** An ESPHome tag or fingerprint reader, an
  MQTT reader, or a phone that scans tags into Home Assistant. QR codes and
  barcodes arrive with the phone app.

## Sensor Alerts

**Not every door deserves a siren. Some just deserve a message.**

Sensor Alerts tell you when something happens, whether or not the alarm is
armed. They never set it off.

![Alert rules for water leaks, smoke, the garage at night, an open window and the garden shed](images/sensor-alerts.webp)

- **The garage.** The door opens and closes all day, and that's fine. At three
  in the morning it isn't. Set the rule to run from 22:00 to 06:00, and RUBISE
  only messages you if it opens at night.
- **The shed you hardly use.** Nobody goes there for weeks, so any visit is worth
  knowing about. Leave the rule on all the time and make the sensor
  **Alert-only**: you get a message when the door opens, and it can never set off
  the alarm.
- **Water, smoke and the window you forgot.** Choose who is told and how urgent
  it is, from a quiet note to a critical alert.

Each rule can cover single sensors or a whole zone, follow its own hours and
days, and wait between messages, so a door banging in the wind doesn't fill your
phone. Want more than a message? Link an Alarm Reaction and switch on the light
when the shed opens.

## Alarm History

**Your alarm's diary, with its own panel.**

Every arm, disarm, opened door and alarm, with the time and the person or sensor
behind it. Search it, filter it, browse by date, or replay an alarm step by step
to see what started it.

| Timeline | Users |
| :---: | :---: |
| ![The history timeline with sensor events and filters](images/history-timeline.webp) | ![The Users view with who armed and disarmed, day by day](images/history-users.webp) |
| Everything in order, with filters for alarms, sensors and arming. | Who armed, who disarmed, and who got the PIN wrong. |

The heatmap shows how active each sensor was, day by day. It makes a sensor that
has gone quiet, or one that is too sensitive, easy to spot:

![A heatmap of activity for each sensor over the last 14 days](images/history-heatmap.webp)

It has looks of its own too: six color themes in light and dark, and a lighter
Barebones mode for slow tablets.

![The history timeline in six themes: Blue, Noir, Red, Gold, Green and Pink](images/history-themes.webp)

- **Take it with you.** Export to CSV, or print a range of dates.
- **You decide how long it's kept.** Security events stay until you clean them
  up; sensor activity is kept for 30 days unless you change it.
- **Private by design.** PINs, raw card numbers and fingerprint data are never
  written to the history.
- **For the whole house, if you want.** Give it its own entry in the sidebar, or
  keep it as a tab in the panel.

## The RUBISE phone app (coming soon)

RUBISE has its own phone app on the way. It will be released once its
reliability testing is finished: an alarm app has to deliver every time, so it
isn't shipping before that is proven.

![The RUBISE phone app in three states: armed away, the entry delay with its countdown, and the alarm triggered with a Disarm button](images/app-screens.webp)

What it's being built for:

- **Alerts that behave like an alarm.** A full-screen alert and a siren that
  rings like a phone call, not a notification you can miss.
- **Arm, disarm and see what's happening** from anywhere, with home-screen
  widgets.
- **A tablet on the wall.** An Alarm Panel mode for a shared keypad, with its own
  siren. It reads QR codes and barcodes with the camera, and NFC tags held to
  the tablet.
- **Three kinds of device.** A personal phone, a shared wall panel, or a device
  that only receives alerts.

### Make the app yours too

Seven color themes, each in light and dark. Or build a theme from your own
colors.

![The app's alarm screen in the RUBISE, Green, Blue, Violet, Graphite, Burgundy and Emerald themes, and in a custom theme](images/app-themes.webp)

Sixteen layouts for the alarm screen, from a large status dial to a compact list
or your recent activity first:

![The alarm screen in four of its layouts: Status dial, Color block, Compact and Activity first](images/app-layouts.webp)

On a tablet by the door, Alarm Panel mode shows the time, the alarm and a keypad
for the whole household:

![The app as a wall panel on a tablet, with the clock, the alarm state, recent activity and a PIN keypad](images/app-wall-panel.webp)

These pictures come from the app in development, so details may still change.

You don't need it to use RUBISE. Apart from QR codes and barcodes, everything on
this page works today with Home Assistant and the Home Assistant Companion app.

## Install

You need **Home Assistant 2026.10 or newer** and an administrator account.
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

## The configuration panel

Everything about the alarm is set up in one place in Home Assistant's sidebar.
Each topic has its own tab with its own help, and you can hide the tabs you
don't use. Select a picture to see it full size.

| Guided setup | Overview |
| :---: | :---: |
| ![Guided setup at the step for choosing who gets notifications](images/guided-setup.webp) | ![Overview with the alarm status and what needs attention](images/overview.webp) |
| Start here. It takes you through the basics one step at a time. | Is everything ready? See it at a glance. |

| Sensors | Zones |
| :---: | :---: |
| ![The sensor list with paired door, window and motion sensors and their zones](images/sensors.webp) | ![Zones for the entrance, perimeter, interior, garage and fire sensors](images/zones.webp) |
| Every sensor in one list, wherever it comes from. | Group sensors, keep smoke alarms always on, or ask for a second sensor before an alarm. |

| Modes | Alarm Card |
| :---: | :---: |
| ![Alarm modes with their own delays and zones](images/modes.webp) | ![Alarm Card settings with theme, glow, layout, size and keypad](images/alarm-card-settings.webp) |
| Home, Away, Night, Vacation and Custom Bypass, each with its own zones and delays. | Pick the look once for every card, and change it on any single one. |

| Users | Recipes |
| :---: | :---: |
| ![Household members with their roles](images/users.webp) | ![Recipes with bedtime arming schedules](images/recipes.webp) |
| Personal PINs, roles, and access that expires. | Arm at bedtime, or switch on the lights when the alarm goes off. |

| System |
| :---: |
| ![Configuration Lock and the backup assistant](images/system.webp) |
| Lock the settings behind a PIN, back them up, and see who changed what. |

## Hardware and integrations

Optional. RUBISE works with the sensors Home Assistant already has. These three
tabs are for wall keypads, low-cost radio sensors and MQTT devices.

### ESPHome Manager

**Confirm the device's role. RUBISE handles the conversation, both ways.**

A keypad on the wall should know what the alarm is doing, and the alarm should
know what was typed on the keypad. Normally you would build that yourself, with
an automation for every message in each direction. RUBISE sets it up for you.

![Two-way link: RUBISE sends alarm state, countdowns, triggers, SOS, allowed commands and results to the ESPHome device; the device sends arm and disarm requests, PINs, tag and fingerprint scans, SOS and connection checks to RUBISE](images/esphome-two-way.webp)

- **Set up automatically.** RUBISE finds the ESPHome devices already in Home
  Assistant. You confirm what each one is, and it connects the matching
  services. There are no automations to write.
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

### RF Bridge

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

### MQTT Manager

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
- NFC tags, RFID cards, key fobs and fingerprints
- PIN rules for Apple Home and Google Home

</details>

<details>
<summary><b>Notifications and emergencies</b></summary>

- Groups, and a rule for each kind of event
- Reminders while an alarm is active, and escalation to more people
- Buttons on the notification, such as Disarm or Silence siren
- Your own wording for messages, per language or device
- Sensor Alerts that work whether or not the alarm is armed
- SOS and duress with silent, loud and incident-only behavior

</details>

<details>
<summary><b>Automation</b></summary>

- Alarm Scheduler to arm and disarm at set times
- Phone departure arming: arm by itself, ask first or only monitor
- Smart Arm Triggers that arm from a sensor or another Home Assistant entity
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
- Panel and notifications in 29 languages, plus eight playful styles
- More than 5,500 automated tests behind every release

</details>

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

- Choose your own SOS and duress PINs. RUBISE won't let a default PIN disarm the
  alarm.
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
