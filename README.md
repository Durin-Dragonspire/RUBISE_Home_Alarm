# RUBISE Home Alarm

A complete alarm system for Home Assistant: users and PINs, zones and arm
modes, entry and exit delays, sensors from Home Assistant, MQTT, ESPHome and
RF, notifications, SOS and duress handling, and a full alarm history. Configure
it from its own panel in Home Assistant, without writing YAML.

It adds one alarm entity, `alarm_control_panel.home_alarm`, that works with
dashboards, automations, voice assistants and HomeKit like any other alarm
panel.

Website and documentation: [rubise.eu](https://rubise.eu/)

> **Safety notice.** RUBISE is not a certified alarm system or a monitoring
> service. It is provided as is, without any warranty, and you are
> responsible for your installation. Read the
> [disclaimer](DISCLAIMER.md) before you rely on it.

## Features

- **Users and PINs:** admin, user and guest roles, with lockout after wrong
  PINs.
- **Arm modes and zones:** Home, Away, Night, Vacation and Custom Bypass;
  entry and exit delays per zone, instant zones, always-on zones, and
  two-sensor confirmation.
- **Sensors from anywhere:** Home Assistant binary sensors, MQTT topics, the
  built-in RF Bridge, ESPHome devices, and external events.
- **Notifications:** devices and groups, rules, escalation, reminders,
  actionable alerts, and a message per device language.
- **SOS and duress:** a separate duress PIN, SOS sources and incidents that
  are handled apart from the burglary alarm.
- **Sensor Alerts:** notify on a sensor without changing the alarm state.
- **Recipes:** schedules, smart arming, reactions and vacation plans.
- **ESPHome Manager:** generates firmware for relays, alarm panels and RFID or
  fingerprint readers.
- **Alarm History:** timeline, heatmap, per-user and per-sensor views, CSV
  export.
- **Safer administration:** guided setup, configuration lock, backup and
  restore, and an audit log.
- **Languages:** the panel and notifications are translated into many
  languages.

## Requirements

- Home Assistant 2026.12 or newer.
- An admin account to configure it.
- Optional: MQTT, ESPHome, an RF bridge, or alarm hardware such as sirens,
  keypads and readers. RUBISE uses them only if you add them.

## Installation

### With HACS

1. In Home Assistant, open **HACS**.
2. Open the menu in the top right, choose **Custom repositories**, add
   `https://github.com/Durin-Dragonspire/RUBISE_Home_Alarm` with the type
   **Integration**, and select **Add**.
3. Search for **RUBISE Home Alarm**, open it and select **Download**.
4. Restart Home Assistant.
5. Go to **Settings → Devices & services → Add integration** and choose
   **RUBISE Home Alarm**.

### Manually

1. Download the latest release.
2. Copy the `custom_components/home_alarm` folder into the
   `custom_components` folder of your Home Assistant configuration.
3. Restart Home Assistant and add the integration as above.

RUBISE Home Alarm runs once per Home Assistant instance.

## Getting started

Open **RUBISE Home Alarm** from the sidebar and follow **Guided setup**. It
walks you through users and PINs, zones, arm modes, notifications, a test
notification and the SOS settings, and checks that everything is ready.

Then add your sensors, and test the alarm, the delays and the notifications
before you rely on it.

## Safety

RUBISE Home Alarm is not a certified alarm or life-safety system. Don't rely
on it alone for fire, medical or police response.

- Change the default PINs before you use the alarm.
- Test notifications, sirens, delays and SOS deliberately.
- Turn on the configuration lock after setup.
- Use a trusted MQTT broker and trusted dashboard devices only.
- Export a backup after larger changes.

## Support

Report problems in the
[issue tracker](https://github.com/Durin-Dragonspire/RUBISE_Home_Alarm/issues).
Include your Home Assistant version, the RUBISE version, and what you expected
to happen. Never post PINs, tokens or other credentials.

## License

RUBISE Home Alarm is free software under the
[GNU Affero General Public License v3.0 or later](LICENSE), copyright 2026
Durin-Dragonspire. The [NOTICE](NOTICE) file adds three terms that section 7
of the license allows:

- Keep the author credit, and show it in the interface of any modified
  version.
- Don't call a modified version RUBISE or use the RUBISE name or logo for it.
- Mark modified versions as changed.

Anyone who distributes a modified version, or runs one as a network service,
must publish its full source under the same license. For other licensing,
including commercial use without those obligations, contact the copyright
holder.

The fingerprint component in `esphome_components/fingerprint_grow` is based on
ESPHome's component and is licensed under GPL-3.0 (see
`esphome_components/LICENSE` and `esphome_components/NOTICE`).
