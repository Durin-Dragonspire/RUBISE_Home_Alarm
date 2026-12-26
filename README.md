![RUBISE Home Alarm: the emblem, a red bird in a beret holding a ruby inside a gold-edged shield, beside the name](images/banner.webp)

# RUBISE Home Alarm

A home alarm that runs inside Home Assistant. You get an alarm card for the
dashboard and a panel in the sidebar where everything is set up, without YAML.

[![HACS custom repository](https://img.shields.io/badge/HACS-Custom-650E28)](https://hacs.xyz/)
[![Home Assistant 2026.10 or newer](https://img.shields.io/badge/Home%20Assistant-2026.10%2B-650E28)](https://www.home-assistant.io/)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/License-AGPL--3.0--or--later-650E28)](https://www.gnu.org/licenses/agpl-3.0.html)

[Install](#install) ·
[Alarm card](#the-alarm-card) ·
[Phone departure](#arming-when-everyone-leaves) ·
[Notifications](#notifications) ·
[SOS and duress](#sos-and-duress) ·
[Tags and fingerprints](#tags-and-fingerprints) ·
[Sensor Alerts](#sensor-alerts) ·
[Alarm History](#alarm-history) ·
[Phone app](#the-phone-app-coming-soon) ·
[Hardware](#hardware-and-integrations) ·
[Other features](#other-features) ·
[Website and documentation](https://rubise.eu/)

![A Home Assistant dashboard in dark mode with the RUBISE alarm card armed in Away mode, beside the doors, windows and motion sensors](images/dashboard.webp)

## Why I made this

This project started because my cheap home alarm began to malfunction, and I
didn't want to spend 70 euros on another low-quality one that uses the Smart Life
app. I couldn't find a mid-range alarm that supported Home Assistant, or one that
could grow with cheap sensors. There seemed to be a gap in the market for people
who don't care about top-of-the-line encrypted sensors and proprietary software.

It was meant to be a simple automation that mimicked an alarm, and I knew little
about RF. But I'm too much of a perfectionist to rely on automations that need
manual maintenance for something long-term. I had been working with Python for
more than five years, so I decided to write an integration. That way I knew the
alarm logic would keep working.

I started in December 2025 and only had a good enough prototype by March. Then the
feature ideas started flowing. In May I called version 120 the "pretty much done
build". It obviously wasn't: it worked, but it lacked much of the refinement that
came in the months after.

I made RUBISE for my own personal use, and it will be maintained because I use it
myself. I wouldn't call it feature complete yet, but it's close, and I listen to
[feedback](https://github.com/Durin-Dragonspire/RUBISE_Home_Alarm/issues).

## What you get

RUBISE uses the sensors you already have in Home Assistant. MQTT, ESPHome and
433 MHz sensors can share the same zones. Everyone in the house gets their own PIN
and role, and guests can have access that ends on a date you set.

It all runs on your own Home Assistant, with no RUBISE account to create. To the
rest of the system it's one standard alarm entity, so dashboards, automations,
Apple Home and Google Home can use it.

The panel and the notifications are translated into 29 languages. There are also
eight joke styles, including Pirate and Shakespearean. More than 5,500 automated
tests run before each release.

## The alarm card

The card arms and disarms the alarm, with a keypad and a countdown for the exit
and entry delays.

![The alarm card in four states: arming with a countdown, armed, entry delay and triggered](images/alarm-card.webp)

There are seven themes, each in light and dark. You can also turn the glow behind
the color down or off.

![The alarm card in seven themes: RUBISE, Blue, Noir, Red, Gold, Green and Pink, plus RUBISE with full glow](images/card-themes.webp)

It comes in four layouts, from a compact one for a phone to a wall panel with
large buttons:

![The alarm card in four layouts: Standard, Compact, Monitor with active sensors first, and Wall panel with large buttons](images/card-layouts.webp)

Each card has its own settings, so the hallway tablet doesn't have to look like the
card on your phone. You can scale it, choose what it lists, hide the keypad until
it's needed, or use your own icon. All of this is in Home Assistant's dashboard
editor.

## Arming when everyone leaves

RUBISE can arm the alarm when the last person leaves home. It uses the phone
locations Home Assistant already has, for example from the Home Assistant
Companion app.

![Phone departure arming with a rule for the whole household and a reminder for one person](images/departure.webp)

After someone leaves, RUBISE waits a few minutes and looks for a location that
confirms they're really gone. It doesn't arm while someone else is home, and it
stops if the person comes back during the countdown. A phone coming home never
disarms the alarm. Coordinates aren't stored unless you ask for them.

If you don't trust it yet, have it ask you first, or only record what it would have
done. You can also simulate a departure without arming anything. How quickly it
notices that you left depends on how often the phone reports its location.

## Notifications

You decide who hears about what. An alarm, an SOS or a sensor that went offline can
each go to different groups or phones. If nobody responds to an alarm, RUBISE can
send reminders, and after a time you set it can tell someone else, such as a
neighbor. Disarming stops it.

![Escalation settings: ten minutes after an unanswered alarm, the neighbor is told on their phone](images/notifications.webp)

For an SOS or an escalation you can pick a person by name, and every phone assigned
to them gets the message. Reminders wait for new movement by default, so you don't
get ten messages about one opened door.

![An unanswered alarm, step by step: the family is told with Disarm, Silence siren and False alarm buttons, a reminder follows new movement, and after ten minutes the neighbor is told](images/escalation.webp)

Notifications can have buttons to disarm, silence the siren or mark a false alarm.
At first you approved them by replying to the notification with your PIN. I found
that pretty smart, but a friend told me it looked unprofessional and users might
not like it, so I took the advice and kept it as a fallback. A phone linked to your
user can now approve the button with its own screen lock, with no PIN to type.

You can rewrite the messages, and set the language and sound for each phone,
including whether a real alarm gets through Do Not Disturb. The history shows what
was sent to whom.

Reminders, escalation and buttons are off until you turn them on. Notifications go
through what Home Assistant already offers, such as the Companion app.

## SOS and duress

The duress PIN is for when someone forces you to disarm. You type it instead of
your own PIN, the alarm switches off as usual, and the people you chose get an
emergency message. The phone it was typed on isn't alerted, and duress messages
never use the alarm sound.

![SOS and duress: who gets told, the readiness check and the PIN settings](images/sos.webp)

You can raise an SOS with a panic button, an SOS PIN, a wall keypad, or a button or
hidden gesture on the alarm card. It can stay silent, sound the sirens, tell only
your contacts, or trigger the full alarm.

The incident stays open until someone clears it. Before you rely on any of this,
the readiness check lists what's missing and a preview shows who would be told.

## Tags and fingerprints

At first, PINs were the only way to disarm. Now you can also use NFC tags, RFID
cards, key fobs and fingerprints. Each one belongs to a person, so the history
shows who used it.

![Credential Manager: tags and cards grouped under the household member who owns them](images/credentials.webp)

A scan can arm or disarm straight away, approve the next button press on the wall
tablet, or only record who came home. You can limit it to one reader or to certain
controls. If a tag gets lost, you switch off that one and the others keep working.

The fingerprint reader was an interesting over-engineering problem. These modules
usually store fingerprints in numbered slots inside the module itself. I found out
that if you replace the module with a similar one, the fingerprints saved in the
new one are accepted as valid, and that nearly all of them have this issue. So I
reworked ESPHome's fingerprint component. When you set up the reader, RUBISE gives
the module its own random password and address. Both are checked every time a
finger matches, before the match counts, so a swapped module is refused. The code
is in
[rubise-esphome-components](https://github.com/Durin-Dragonspire/rubise-esphome-components).

You can build a reader with ESPHome, use one that works over MQTT, or scan tags
with a phone. QR codes and barcodes will come with the phone app. Tag numbers and
fingerprint data are never shown, logged or put in a backup.

## Sensor Alerts

Sensor Alerts send you a message when a sensor changes, whether or not the alarm is
armed. They never set off the alarm.

![Alert rules for water leaks, smoke, the garage at night, an open window and the garden shed](images/sensor-alerts.webp)

A garage door is a good example. It opens and closes all day and nobody needs to
know, but at three in the morning you want a message. Set the rule to run from
22:00 to 06:00 and you only hear about it at night.

A shed you rarely use is the opposite case, because any visit is worth knowing
about. Leave that rule on all the time and mark the sensor **Alert-only**, so it
can't set off the alarm.

The same rules work for water leaks, smoke or a window left open. A rule can cover
single sensors or a whole zone, and it waits between messages so a door banging in
the wind doesn't fill your phone. If you want more than a message, link an Alarm
Reaction, for example to turn on the light when the shed opens.

## Alarm History

The history records when the alarm was armed and disarmed, which sensors opened,
and who or what was behind it. You can search and filter it, or replay an alarm
step by step to see what started it.

| Timeline | Users |
| :---: | :---: |
| ![The history timeline with sensor events and filters](images/history-timeline.webp) | ![The Users view with who armed and disarmed, day by day](images/history-users.webp) |
| Events in order, with filters. | Who armed, disarmed or got the PIN wrong. |

The heatmap shows how active each sensor was per day, which makes it easy to spot
one that has gone quiet or is too sensitive.

![A heatmap of activity for each sensor over the last 14 days](images/history-heatmap.webp)

The history can be a tab in the panel or have its own entry in the sidebar. It has
six color themes, and a Barebones mode for slow tablets.

![The history timeline in six themes: Blue, Noir, Red, Gold, Green and Pink](images/history-themes.webp)

You can export it to CSV or print a range of dates. Security events are kept until
you clean them up. Sensor activity is kept for 30 days unless you change that. PINs
and raw card numbers are never written to it.

## The phone app (coming soon)

I decided to make an app for RUBISE because the Companion app limits what I can do
with notifications and alerts. It also let me flesh out phone departure and the
sensor controls, and turn an Android tablet into a full alarm panel. It will be
released once its reliability testing is finished.

![The RUBISE phone app in three states: armed away, the entry delay with its countdown, and the alarm triggered with a Disarm button](images/app-screens.webp)

An alarm can take over the whole screen and ring like a phone call. You can arm and
disarm from anywhere and put widgets on your home screen. A phone can also be set
up to only receive alerts.

It has seven color themes in light and dark, or you can build one from your own
colors:

![The app's alarm screen in the RUBISE, Green, Blue, Violet, Graphite, Burgundy and Emerald themes, and in a custom theme](images/app-themes.webp)

There are sixteen layouts for the alarm screen. These are four of them:

![The alarm screen in four of its layouts: Status dial, Color block, Compact and Activity first](images/app-layouts.webp)

On a tablet by the door, Alarm Panel mode shows the time, the alarm and a keypad.
It has its own siren, and it reads NFC tags, QR codes and barcodes.

![The app as a wall panel on a tablet, with the clock, the alarm state, recent activity and a PIN keypad](images/app-wall-panel.webp)

These pictures come from the app in development, so details may still change. You
don't need the app to use RUBISE. Apart from QR codes and barcodes, everything
outside this section already works with Home Assistant and the Companion app.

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

The alarm is set up in one place in Home Assistant's sidebar. Each topic has its
own tab and help, and you can hide the tabs you don't use. Select a picture to see
it full size.

| Guided setup | Overview |
| :---: | :---: |
| ![Guided setup at the step for choosing who gets notifications](images/guided-setup.webp) | ![Overview with the alarm status and what needs attention](images/overview.webp) |
| Takes you through the basics one step at a time. | The alarm's status and anything that needs attention. |

| Sensors | Zones |
| :---: | :---: |
| ![The sensor list with paired door, window and motion sensors and their zones](images/sensors.webp) | ![Zones for the entrance, perimeter, interior, garage and fire sensors](images/zones.webp) |
| All sensors in one list, wherever they come from. | Groups of sensors. Smoke can stay always on, and a zone can wait for a second sensor before it sets off the alarm. |

| Modes | Alarm Card |
| :---: | :---: |
| ![Alarm modes with their own delays and zones](images/modes.webp) | ![Alarm Card settings with theme, glow, layout, size and keypad](images/alarm-card-settings.webp) |
| Home, Away, Night, Vacation and Custom Bypass, with their own zones and delays. | The default look for every card. |

| Users | Recipes |
| :---: | :---: |
| ![Household members with their roles](images/users.webp) | ![Recipes with bedtime arming schedules](images/recipes.webp) |
| PINs, roles and access that expires. | Schedules and reactions, such as arming at bedtime. |

| System |
| :---: |
| ![Configuration Lock and the backup assistant](images/system.webp) |
| Backups, a lock for the settings, and a log of who changed what. |

## Hardware and integrations

These three tabs are optional. RUBISE works with the sensors Home Assistant already
has.

### ESPHome Manager

I used to program my own ESPHome relays with custom YAML, and each one needed its
own changes. That wasn't really viable, so I built the ESPHome Manager. It writes
the YAML and handles the communication between the device and Home Assistant.

That communication goes both ways. A keypad has to know what the alarm is doing,
and the alarm has to know what was typed on the keypad. Normally you'd build an
automation for every message in each direction.

![Two-way link: RUBISE sends alarm state, countdowns, triggers, SOS, allowed commands and results to the ESPHome device; the device sends arm and disarm requests, PINs, tag and fingerprint scans, SOS and connection checks to RUBISE](images/esphome-two-way.webp)

Once the device is flashed and added to Home Assistant, RUBISE finds it. You confirm
what it is, and RUBISE connects the matching services. The PINs and permissions are
checked by RUBISE, so the device never decides on its own.

Devices check the connection every minute, and get the current alarm state again
after a restart or a lost connection.

| YAML Builder | Wiring preview |
| :---: | :---: |
| ![The YAML Builder with an entrance keypad, an RF receiver and a garage status display](images/esphome-builder.webp) | ![The wiring preview for the entrance keypad](images/esphome-wiring.webp) |
| Pick a role and a board to get a starting file. | Check the pins before you solder. |

| Role | What it does |
| --- | --- |
| **Alarm Panel** | A keypad with a display: arm, disarm and call for help, with live status and countdowns. |
| **Credential Reader** | Reads tags or fingerprints, shows the result, and helps you enroll new ones. |
| **State Checker** | A status display with lights for your sensors. It listens and never controls the alarm. |
| **RF receiver** | Passes 433 MHz codes on to the RF Bridge. It mainly sends. |

Your own YAML works too, as long as it keeps the same service names and fields.
ESPHome devices need the option **Allow the device to perform Home Assistant
actions**, which you turn on once per device in Home Assistant.

### RF Bridge

Many cheap door contacts, motion sensors and remotes only send a short 433 MHz
code. RF Bridge learns those codes through a small receiver, and from then on they
work like any other sensor.

To pair one, choose its type, trigger it and review the result. For a door, RUBISE
wants to see both open and closed before it trusts the sensor. Codes it doesn't
recognize go to a review list and can't set off the alarm, and neither can battery
and tamper codes. There's also a live view of what the receiver picks up.

| Overview | Pairing |
| :---: | :---: |
| ![RF Bridge quick actions and the latest activity of paired sensors](images/rf-overview.webp) | ![Choosing a sensor type for guided 433 MHz pairing](images/rf-pairing.webp) |

### MQTT Manager

I found out that most people in Home Assistant rely on Zigbee or other sensors that
come in over MQTT, so I decided it was worth supporting. You tell RUBISE what kind
of device it is and open the door, and it finds the sensor and confirms both
states. Sensors from Zigbee2MQTT can be imported as a list.

There are presets for Zigbee2MQTT, Tasmota, Tasmota RF bridges, ESPHome, Shelly,
OpenMQTTGateway and rtl_433, and other devices can be added too.

| MQTT sensors | Zigbee2MQTT import |
| :---: | :---: |
| ![MQTT sensors with their state, battery and last message](images/mqtt-sensors.webp) | ![Choosing Zigbee2MQTT sensors to import and the zone for each](images/mqtt-import.webp) |

RUBISE can also publish the alarm's state for other systems, accept commands from an
MQTT keypad with a PIN, and read tags from MQTT readers. When a message doesn't do
what you expected, the diagnostics say why it was ignored or rejected. It uses the
MQTT connection Home Assistant already has, and it's off until you turn it on.

## Other features

- Rules for sensors that are open or offline when you arm
- Always-on zones for smoke, water and CO sensors
- Lockout after wrong PINs, and separate PIN rules for Apple Home and Google Home
- Alarm Scheduler to arm and disarm at set times, plus Vacation Schedules
- Smart Arm Triggers that arm from a sensor or another Home Assistant entity
- Alarm Reactions and Action Schedules for lights, sirens, locks, scripts and scenes
- Guided sensor tests
- Alarm events for your own automations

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

Choose your own SOS and duress PINs; RUBISE won't let a default PIN disarm the
alarm. Test your sensors, delays, sirens and notifications before you count on
them, and again after larger changes. When you're done, turn on the configuration
lock and export a backup.

**Need help?** Report problems in the
[issue tracker](https://github.com/Durin-Dragonspire/RUBISE_Home_Alarm/issues)
with your Home Assistant and RUBISE versions. Never post PINs, tokens or other
credentials.

## License

RUBISE Home Alarm is free software under the [AGPL-3.0-or-later](LICENSE).
See [NOTICE](NOTICE) for the additional terms. The fingerprint component is
based on ESPHome's and is licensed under GPL-3.0.
