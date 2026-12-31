# Sensor Alerts

A Sensor Alert is a message you get when a sensor reports something, whether or
not the alarm is armed.

Use one for a water leak under the sink, the shed door opening at night, the
mailbox flap or a freezer left open. A Sensor Alert never triggers, arms or
disarms the alarm.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/tab-sensor-alerts-dark.webp">
  <img src="../images/manual/tab-sensor-alerts-light.webp" width="760" alt="The Sensor Alerts tab with five rules: Water leak, Smoke detected, Garage opened at night, Office window left open, and Garden shed opened.">
</picture>

## Sensor Alerts or the alarm?

| | The alarm | Sensor Alerts |
| --- | --- | --- |
| Works when | Armed (or Always on zones) | Any time you choose, armed or not |
| What happens | Entry delay, then sirens, reactions and alarm notifications | One message to the people you choose |
| Typical sensors | Doors, windows, motion | Leak, smoke, mailbox, shed, garage |

A sensor can do both. While the alarm is armed, one door opening can send a
Sensor Alert and trigger the alarm.

## What you see

- **Enable sensor alerts**: the main switch for this feature.
- **Rules**: your alert rules. Create, edit, **Test**, enable and delete them
  here. **Device rules** lists rules that a managed device created for itself,
  such as an ESPHome alarm panel.
- **Recent alerts**: a feed of the alerts that fired. Each entry shows the
  rule, sensor, zone, severity, recipients and time.
- **Settings**: defaults for new rules, and how long Recent alerts keeps its
  entries.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/sensor-alert-rules-dark.webp">
  <img src="../images/manual/sensor-alert-rules-light.webp" width="760" alt="Five alert rules, for water, smoke, the garage at night, an open office window and the garden shed, each with a switch and Test, Edit and Delete.">
</picture>

## Rule types

Choose what a rule watches under **Source**:

| Type | Watches |
| --- | --- |
| **Sensor rule** | Selected RUBISE sensors, including RF Bridge, MQTT and camera sensors. |
| **Binary sensor rule** | Selected Home Assistant `binary_sensor` entities, such as smoke, gas, leak, door or occupancy. They don't need to be RUBISE sensors. |
| **Zone rule** | Every sensor in the chosen zones. Sensors added to a zone later are included automatically. |

For a number, such as a temperature or CO₂ reading, create a threshold or
template `binary_sensor` in Home Assistant first. Then alert on that entity.

## Rule settings

| Setting | Meaning |
| --- | --- |
| **Rule name** | Appears in the notification and in Recent alerts. |
| **Schedule** | **Always active**, **Scheduled** (only between two times on chosen days) or **Disabled**. |
| **Notify** | The notification groups and devices to tell. **Select targets** opens the list. |
| **Severity** | How urgent the alert is: **Info**, **Warning**, **Critical** or **Emergency**. Each phone turns that into silent, vibrate or sound with its own settings in [Notifications](notifications.md#choose-how-each-phone-alerts). Use Critical or Emergency for leaks and smoke, Info for the mailbox. |
| **Cooldown** | How long the same rule and sensor wait before they can notify again. |
| **Mode filter** | Optionally, only notify in certain alarm modes. |
| **Alert-only mode** | For Sensor rules: moves the sensors out of alarm zones, so they notify but never trigger the alarm. |

**Schedules.** Windows use Home Assistant's time zone. A window can run
overnight. For example, 22:00–06:00 starting Monday runs from Monday night
until Tuesday 06:00.

**Cooldown.** Limits how often a busy sensor can message you. With a 5-minute
cooldown, the shed door opening ten times in five minutes sends one message.
Each sensor in a rule has its own cooldown. Activity during the cooldown is
dropped, not sent later.

A rule fires when a sensor changes to active. A sensor that stays active
doesn't send repeated alerts.

## Common tasks

### Create an alert

1. Turn on **Enable sensor alerts**.
2. Select **Add alert rule**.
3. Choose the type, the sensors or zones and the recipients.
4. Set the schedule, severity and cooldown, then save.
5. Use **Test** to check the message reaches the recipients. Test sends a real
   notification, but it doesn't fake a sensor report.
6. While disarmed, trigger the real sensor. Check **Recent alerts** and the
   recipient's phone.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/sensor-alert-edit-dark.webp">
  <img src="../images/manual/sensor-alert-edit-light.webp" width="480" alt="Editing the alert Garage opened at night: the garage side door notifies Parents between 10 PM and 6 AM, every day.">
</picture>

### Make a sensor notify only, never trigger

Some sensors, such as a leak sensor or a mailbox flap, should only ever send a
message. Turn on **Alert-only mode** in the rule (Sensor rules only). RUBISE
asks you to confirm, then moves those sensors out of the alarm zones. They keep
sending Sensor Alerts but can't trigger the alarm any more. You can see them as
**Alert-only** in [Sensors](sensors.md).

### Examples

- **Leak**: Sensor rule, Always active, Critical, to the owner.
- **Shed at night**: Zone rule, Scheduled 22:00–07:00, Warning, with a
  five-minute cooldown.
- **Mailbox**: Binary sensor rule, Always active, Info.
- **Freezer left open**: Sensor Alerts reacts when a sensor becomes active, and
  doesn't notice how long it stays that way. First create a Home Assistant
  template `binary_sensor` that turns on after the door has been open for a few
  minutes, then add a **Binary sensor** rule for it. In Home Assistant's
  `configuration.yaml`:

  ```yaml
  template:
    - binary_sensor:
        - name: Freezer open too long
          state: "{{ is_state('binary_sensor.freezer_door', 'on') }}"
          delay_on: "00:05:00"
  ```
You can do the same for a sensor that has been unavailable for an hour, or for
a low battery.

### Switch something on when an alert fires

A rule only notifies. To also run an action, such as a garage siren at night,
link an alarm reaction to the rule in [Recipes](recipes.md). The rule row
then shows **Runs: …**. Linked reactions run even if no phone accepts the
alert. Test doesn't run them.

## Smoke, gas, water and tamper while disarmed

By default, these sensors only notify while the alarm is disarmed. The
alarm stays Disarmed, and the sirens and reactions for a triggered alarm don't
run. A reaction you linked to the rule yourself still runs, if its mode filter
includes Disarmed; see [Recipes](recipes.md). Smoke alarms
sound on their own, so a notification is often enough. If you need the siren
for a gas or water sensor, put it in an **Always on** zone; see
[Zones](zones.md#always-on-24-hour).

## Things to know

- Overlapping rules are independent. A sensor rule and a zone rule that both
  include one sensor will both notify.
- While armed, one sensor report can send a Sensor Alert and trigger the alarm
  as well.
- If a rule's only recipient is removed, the rule is suspended until you
  choose another recipient.
- **Fire Home Assistant events** in Settings (on by default) also emits
  `rubise_home_alarm_sensor_alert` for your own automations. Each rule can
  turn it off for itself.
- **Recent alerts** keeps entries for **Keep recent alerts for** (1–365 days)
  and up to **Maximum recent alerts** (10–1000), both in Settings. **Clear
  recent alerts** empties the feed without touching rules or history.
- **Recent alerts** isn't a delivery log. Use Notification History in
  [Notifications](notifications.md) to see what each phone received.
  For phone setup and delivery problems, see Notifications → Help.

## Technical details

- **Needs notifications on:** Sensor Alerts only send while **Notifications →
  Enable notifications** is on.
- **Defaults:** severity Warning (picked automatically from the sensor type
  until you change it), cooldown 60 s, recipients the **Security Admin**
  group. While no administrator has a phone, new rules go to **All devices**
  instead, so a smoke or leak alert reaches somebody. The rule's cooldown choices are None, 30 s, 60 s, 5 min, 15 min and
  1 h; the default cooldown in Settings accepts 0–86,400 s. Rules a device
  created for itself use a 300 s cooldown and only Info, Warning or Critical.
- **Recent alerts** keeps 30 days and 100 entries by default.
- **Only successful sends count:** the cooldown starts, Recent alerts gets an
  entry and the event fires only if at least one recipient accepted the
  message. If every send failed, the next activity tries again. Each
  recipient has 25 seconds to accept. Alarm Reactions and mirrors keep the
  cooldown even when no recipient could be reached.
- **Expiry:** a rule can have an expiry time (Home Assistant's local time).
  Expired rules stop sending. A time that doesn't exist, or exists twice, at a
  daylight-saving change is refused.
- **Edge cases:**
  - A binary sensor coming back from `unavailable` straight to `on` counts
    as a new activation if it wasn't active before.
  - For the mode filter, the exit delay, entry delay and Triggered count as
    the mode being armed.
  - A mode filter that's on with no modes ticked always matches.
  - Rules a device created never start Alarm Reactions.
- **Event fields:** `event_type` (`sensor_alert`), `ts`, `rule_id`,
  `rule_name`, `source_type` (`sensor` or `zone`), `sensor_id`,
  `sensor_name`, `zone_ids`, `zone_names`, `severity`, `schedule_matched` and
  `targets` (`groups`, `devices`).

## Help

**? Help** opens the Sensor Alerts guide over the current tab, with tutorials,
common uses, safe tests and troubleshooting.

## Related

- [Notifications](notifications.md): recipients, groups and delivery.
- [Sensors](sensors.md): Alert-only sensors.
