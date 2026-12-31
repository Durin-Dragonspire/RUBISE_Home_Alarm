# Overview

Overview is the first tab of the RUBISE panel. It shows the alarm's state,
anything that needs fixing and the latest activity.

You can't arm or disarm from here. For that, use the
[Smart Alarm Card](alarm-card.md), the [RUBISE phone app](https://rubise.eu/app/) or a
keypad.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/tab-overview-dark.webp">
  <img src="../images/manual/tab-overview-light.webp" width="760" alt="The Overview tab of a configured home: Disarmed and Ready, recent sensor activity, Needs Attention, and System Health.">
</picture>

## What's on the page

From top to bottom:

| Area | What it tells you |
| --- | --- |
| **Current Alarm Status** | What the alarm is doing now, in one word. |
| **Finish guided alarm setup** | Only on a new installation: a shortcut to the setup wizard. |
| **Needs Attention** | Problems you should fix, each with a button that takes you to the fix. |
| **System Health** | A traffic-light check of every part of RUBISE. |
| **Recent Activity** | The last things your sensors reported. |
| **Quick Actions** | Buttons that jump to the other tabs. |

## Current Alarm Status

The big card at the top shows the alarm's state and one of these words:

| Word | Meaning |
| --- | --- |
| **Ready** | Disarmed, and nothing stops you from arming. |
| **Protected** | Armed. |
| **Arming or waiting** | Counting down. **Exit delay: 30s** means you have 30 seconds to leave. **Entry delay: 20s** means a door opened and someone has 20 seconds to disarm. |
| **Alarm triggered** | The alarm has gone off. **Triggered by Front door** names the sensor that set it off. |
| **Waiting for update** | The panel hasn't heard from the alarm yet. Wait a moment or reload the page. |

Below it, **Last activity** shows the most recent sensor report. Buttons open
the Alarm Card and History.

**Ready** only means the alarm can arm. To find out whether your sensors cover
the right doors and alerts reach your phone, [test the
alarm](../manual.md#test-your-alarm).

## Run the guided setup

On a new installation, **Finish guided alarm setup** appears. **Start guided
setup** opens a wizard with these steps:

1. **Welcome**: a summary of what is already set up.
2. **Users and PINs**: check your admin, add the people who live with you.
3. **Alarm zones**: group your sensors, such as Entrance and Perimeter.
4. **Sensors**: see which sensors RUBISE already knows.
5. **Arm modes**: switch on the modes you want and choose their delays.
6. **Notification targets**: choose who gets alarm messages.
7. **RUBISE App / mobile phones**: connect phones.
8. **SOS / Duress**: emergency PINs and contacts.
9. **Devices and cameras**: sirens, lights and cameras.
10. **Readiness review**: what still needs attention.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/setup-welcome-dark.webp">
  <img src="../images/manual/setup-welcome-light.webp" width="760" alt="The Guided Alarm Setup welcome step, with the list of steps and a Next button.">
</picture>

Every step has **Skip for now**. Nothing in the wizard is required, and it
only saves what you change. **Finish setup review** at the end records your
progress, and the shortcut disappears.

You can open the wizard again any time from **System → Guided setup**. The
[manual](../manual.md#getting-started) walks through a complete first setup.

## Needs Attention

This list appears only when [System Health](#system-health) finds a problem
with a part of RUBISE you use. Each item says what's wrong (**Reason**) and
what could happen (**Why it matters**). **Review configuration** opens the
exact setting that fixes it.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/overview-attention-dark.webp">
  <img src="../images/manual/overview-attention-light.webp" width="760" alt="Needs Attention with one item, 1 enabled sensor is unavailable, its reason and why it matters, and buttons to review or dismiss it.">
</picture>

| Item | What it means | What to do |
| --- | --- | --- |
| Alarm runtime is unavailable | The alarm itself isn't running. | Restart Home Assistant. If it stays, see [Troubleshooting](../troubleshooting.md). |
| Alarm transition needs review | An exit or entry countdown didn't finish normally. | Disarm, then arm again. |
| A system health check failed | RUBISE couldn't work out the state of one part. The other checks still count. | Reload the page. If it stays, restart Home Assistant. |
| No sensor protects your home | You have sensors, but no enabled mode watches any of them. | Check the zones in [Modes](modes.md) and [Zones](zones.md). |
| No alarm modes are enabled | Every mode is off, so you can't arm. | Enable a mode in [Modes](modes.md). |
| No managed alarm sensors | The alarm has no sensors, so it can never trigger. | Add a sensor; see [Sensors](sensors.md). |
| *N* enabled sensors are unavailable | Sensors have gone silent (battery, range, device off). | Check the devices; see [Sensors](sensors.md). |
| *N* camera detection inputs are unavailable | A camera detection RUBISE uses has disappeared from Home Assistant. | Check the camera in [Devices](devices.md) → Cameras. |
| No admin users configured | Nobody can change protected settings. | Create an Admin in [Users](users.md). |
| Notifications are disabled | The main switch for all alarm messages is off. Nobody gets alerts. | Turn on **Enable notifications** in [Notifications](notifications.md) → General. |
| No notification targets configured | Rules are switched on, but RUBISE has nowhere to send messages. | Add a phone or service in [Devices](devices.md) → Notification Devices. |
| "*rule*" notifies nobody | An alarm event is switched on, but no device would receive it. | Add a device to the rule's group, or pick another group. For **Security Admin**, you can also assign a phone to an administrator. |
| A notification target needs attention | A phone or service can't receive messages. | Check it in Devices → Notification Devices. |
| MQTT is enabled but unavailable | RUBISE can't reach Home Assistant's MQTT integration. | Check MQTT in Home Assistant; see [MQTT Manager](mqtt.md). |
| RF Bridge runtime is inactive | RF Bridge is on, but its receiver isn't running. | See [RF Bridge](rf-bridge.md). |
| *N* RF Bridge warning(s) | A paired 433 MHz sensor needs a review. | Open [RF Bridge](rf-bridge.md) → Diagnostics. |
| *Device* needs new firmware | The device's firmware is too old for this version of RUBISE, so nothing it sends arrives. | Open [ESPHome Manager](esphome.md#read-the-status) and select **Generate new firmware**. |
| 433 MHz sensors may show an old state | RUBISE doesn't hear from any RF receiver, so these sensors can't set off the alarm. | Check your receivers in [ESPHome Manager](esphome.md#read-the-status). |
| *Device* is unavailable | RUBISE hasn't heard from an ESPHome keypad, reader or module lately. | Check its power and Wi-Fi; see [ESPHome Manager](esphome.md). |
| Sensor Alert rules need manual repair / are temporarily suspended | A rule lost the device it sends to. | Pick a new recipient in [Sensor Alerts](sensor-alerts.md). |
| Canonical storage writes are failing | RUBISE can't save its settings to disk. Changes may be lost at the next restart. | Check the disk space on your Home Assistant machine straight away. |
| Backup recovery failed | The last restore didn't finish cleanly. | Check your settings before restoring again; see [System](system.md#backup--restore). |
| SOS has no notification route | An emergency is open, but no device can receive it. | Add or enable a device for SOS in [SOS / Duress](sos.md). |
| *N* invalid schedule(s) | An automatic arm or disarm schedule can't run. | Open it in [Recipes](recipes.md). |
| Phone Departure profiles need review | Automatic arming when you leave can't run. | Open it in [Recipes](recipes.md). |
| Alarm action targets need review | A siren, light or switch RUBISE uses is unavailable. | Check it in [Devices](devices.md) → Alarm Actions. |
| History retention is invalid | The setting for how long history is kept is wrong. | Fix it in [History](history.md). |
| The latest guided test needs review | Some items failed in your last guided test. | Open the report in [Sensors](sensors.md) and test again. |

**Dismiss** hides an item you've decided to live with. It comes back if the
problem changes. **Show dismissed** brings hidden items back into view.

## System Health

System Health checks every part of RUBISE and gives each a status:

| Status | Meaning |
| --- | --- |
| **OK** | Working. |
| **Info** | Worth knowing, nothing broken. |
| **Needs attention** | Something works less well than it should. |
| **Critical** | Something important is broken. Fix it before relying on the alarm. |
| **Unknown** | RUBISE couldn't check it. |
| **Disabled** / **Not configured** | You don't use this part. That's fine. |

The checks are grouped:

- **Core protection**: the alarm itself, the modes, your sensors, cameras and
  credentials.
- **Communications**: notification delivery, MQTT, RF Bridge and ESPHome.
- **Automation**: recipes and schedules, Sensor Alerts, Phone Departure and
  alarm actions.
- **Integrity and maintenance**: storage, backups, SOS / Duress, configuration
  sync, history retention and the guided alarm test.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/overview-health-dark.webp">
  <img src="../images/manual/overview-health-light.webp" width="760" alt="System Health with an OK status on each card, grouped under Core protection, Communications and Automation.">
</picture>

Parts you don't use stay small, under **Details**. Problems found here are listed
under [Needs Attention](#needs-attention).

## Recent Activity

The last few sensor reports, newest first, with links to Sensors and History.
Use it as a quick check:

1. Open and close a door that you added to RUBISE.
2. Check that it appears here within a few seconds.
3. If it doesn't, open the sensor in [Sensors](sensors.md) and check its
   binding.

A report here means RUBISE heard the sensor. Whether that sensor can trigger the
alarm depends on its zones and your modes; see [Modes](modes.md).

## Quick Actions

Buttons that jump to Sensors, Sensor Alerts, Notifications, Recipes, Alarm Card
and History, and to RF Bridge and ESPHome Manager if you use them. **Run guided alarm test** starts the
sensor walk test described in [Sensors](sensors.md#run-the-guided-alarm-test).

## Technical details

- **The alarm entity** is `alarm_control_panel.home_alarm` ("Home Alarm",
  unique ID `home_alarm_<entry_id>_alarm`). Besides its state it has the
  attributes `phase`, `mode`, `remaining_seconds` (the countdown shown here),
  `transition`, `absent_users` and `absence_on_hold`.
- **Dismissed** Needs Attention items are remembered in this browser only
  (local storage), per problem. Another browser or device still shows them.

## Related

- [History](history.md): the full event log.
- [Manual](../manual.md): first setup from start to finish.
- [Troubleshooting](../troubleshooting.md)
