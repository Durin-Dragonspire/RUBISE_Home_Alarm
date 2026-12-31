# Use RUBISE in automations

Your own Home Assistant automations can arm RUBISE, disarm it, set it off and
react when it goes off.

Look at [Recipes](panels/recipes.md) first. They arm on a schedule, arm when
everyone leaves and run sirens when the alarm triggers, all without YAML. Write
an automation when you need something they don't do, such as closing the blinds
when you arm Away or sending the alarm to an SMS gateway.

## The alarm entity

The alarm is `alarm_control_panel.home_alarm`. Its states are the standard Home
Assistant ones:

`disarmed`, `arming`, `armed_home`, `armed_away`, `armed_night`,
`armed_vacation`, `armed_custom_bypass`, `pending` (entry delay) and
`triggered`.

Useful attributes:

| Attribute | Meaning |
| --- | --- |
| `absent_users` | Names of people marked Absent. Empty while Absent is on hold. |
| `absence_on_hold` | `true` when everyone is Absent, so Absent is paused. |
| `mode` | The mode being armed or in use, also while `arming`. |
| `phase` | Where the alarm is in its cycle, such as `entry` or `triggered`. |
| `remaining_seconds` | Seconds left on the current exit or entry countdown. |
| `transition` | Details of a countdown in progress. |

People are marked Absent in [Users](panels/users.md). When everyone is Absent,
absence goes on hold and `absent_users` is empty, so check `absence_on_hold`
too if that matters.

Example condition: Dad isn't marked absent, and absence isn't on hold.

```yaml
condition:
  - condition: template
    value_template: >
      {{ 'Dad' not in state_attr('alarm_control_panel.home_alarm', 'absent_users')
         and not state_attr('alarm_control_panel.home_alarm', 'absence_on_hold') }}
```

## Arm and disarm

Use the standard services. By default a disarm needs a valid RUBISE PIN and
an arm doesn't. **System → Activity & Saving → External Platforms** changes
this.

```yaml
action: alarm_control_panel.alarm_arm_away
target:
  entity_id: alarm_control_panel.home_alarm
data:
  code: "1234"
```

Quote PINs so leading zeroes are kept. Commands go through the same PIN check,
roles and lockout as the keypad. If an automation must disarm, create a
separate RUBISE user just for it in [Users](panels/users.md), so its PIN can
be changed or disabled on its own.

Paste these snippets into an automation in YAML mode: **Settings →
Automations & scenes → Create automation → ⋮ → Edit in YAML**.

Only enabled modes can be armed: the entity only offers the modes turned on
in [Modes](panels/modes.md). `alarm_control_panel.alarm_trigger` isn't
supported; [fire an event](#set-off-the-alarm-from-an-automation) instead.

**When a command is refused** (wrong PIN, lockout, not allowed), the action
raises an error and the automation stops at that step. Add
`continue_on_error: true` to the step if the rest should still run.

Entering an SOS or duress PIN as the `code` starts SOS / duress instead of
arming or disarming, just as on a keypad. RUBISE's own services, such as RF Bridge
pairing and credential tools, are listed in [Services](reference/services.md).

## Set off the alarm from an automation

Your automation fires an event with a name you choose, and RUBISE treats it like
a report from a sensor. If what you want to use is already an entity in Home
Assistant, such as a motion sensor, you don't need this:
[add it as a sensor](panels/sensors.md) instead.

Tell RUBISE about the event once:

1. In **Sensors**, open **External Event Normalization** and select **Add
   mapping**.
2. Enter a **Label**, such as `My automations`, and `my_alarm_request` as the
   **HA Event type**.
3. Enter `sensor` for **sensor_id**, `name` for **sensor_name**, `type` for
   **sensor_type** and `state` for **state**. These are the names used in the
   example below.

Then fire it from your automation. In this example, a camera sees a person in
the driveway at night:

```yaml
triggers:
  - trigger: state
    entity_id: binary_sensor.driveway_person
    to: "on"
conditions:
  - condition: state
    entity_id: sun.sun
    state: below_horizon
actions:
  - event: my_alarm_request
    event_data:
      sensor: driveway_camera
      name: Driveway camera
      type: motion
      state: detected
```

Run it once with the alarm disarmed. **Driveway camera** then shows up in
Sensors, and you can put it in a zone. From then on it follows the same rules as
your other sensors:

- It sets off the alarm while a mode that watches its zone is armed, after the
  entry delay if there is one.
- In an [Always on zone](panels/zones.md#always-on-24-hour), it sets off the
  alarm at once, even while disarmed.

Choose your own event name, not one of RUBISE's. RUBISE ignores the event when a
signed-in user fires it, for example from Home Assistant's **Tools** page, so
test it with the automation.

## React to alarm events

RUBISE fires Home Assistant events you can trigger on. The most useful:

| Event | When |
| --- | --- |
| `home_alarm_triggered` | The alarm goes off. Includes the first sensor, its zone and the mode. |
| `home_alarm_entry_delay_started` | A protected door opened while armed. |
| `home_alarm_state_changed` | Any alarm state change. |
| `home_alarm_open_sensors` | The alarm armed with doors or windows open. |
| `home_alarm_sensor_activity` | A sensor reported. Fires before the alarm decides what to do with it. |
| `home_alarm_sos_triggered`, `home_alarm_sos_acknowledged`, `home_alarm_sos_cleared` | An SOS incident starts, is acknowledged, or ends. |
| `rubise_home_alarm_alarm_escalated`, `rubise_home_alarm_sos_escalated` | Nobody dealt with an alarm or SOS in time. See [Reach people when nobody answers](#reach-people-when-nobody-answers). |
| `rubise_home_alarm_sensor_alert` | A Sensor Alert rule fired, when **Fire Home Assistant events** is on in Sensor Alerts. |
| `home_alarm_user_absence_changed` | Someone was marked Absent or back. |

Example: flash the hall light when the alarm goes off.

```yaml
triggers:
  - trigger: event
    event_type: home_alarm_triggered
actions:
  - action: light.turn_on
    target:
      entity_id: light.hall
    data:
      flash: long
```

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/ha-automation-dark.webp">
  <img src="images/manual/ha-automation-light.webp" width="760" alt="The same automation in Home Assistant's editor: when the home_alarm_triggered event is fired, turn on the hallway light.">
</picture>

Every event and its fields are in [Events](reference/events.md). Events never
contain PINs or credential data.

Don't fire RUBISE's event names yourself. Some of them, such as
`home_alarm_triggered`, are also used inside RUBISE to start notifications,
escalation and device actions. RUBISE ignores them when they come from a
signed-in user (for example from Home Assistant's **Tools** page), but one fired by an
automation can still start those actions. To control the alarm, use the services instead.

### Reach people when nobody answers

Turn on [escalation](panels/notifications.md#escalation) to get an event when an
alarm or SOS is still active after the time you set. RUBISE can only notify people
who use your Home Assistant, so this event is how you reach anyone else as a last
resort: text a relative, call a neighbor or contact the police, with a calling or
text message service you've added to Home Assistant. Change this example to fit
your home:

```yaml
triggers:
  - trigger: event
    event_type: rubise_home_alarm_alarm_escalated
conditions:
  - "{{ not trigger.event.data.is_test | default(false) }}"
actions:
  - action: notify.your_sms_service
    data:
      target: "+15555550123"
      message: "The alarm at our house is still going. Can you take a look?"
```

Keep the condition: the panel's test event and SOS tests carry `is_test`. An
alarm you set off with a real sensor isn't marked, so disarm it before the time
is up when you're testing. Check your local rules before an automation contacts
the police or emergency services.

## Notifications through your own automation

An **Event Output** recipient in [Devices](panels/devices.md) → Notification
Devices fires a Home Assistant event each time RUBISE would notify it. Your
automation can then send it anywhere, such as an SMS gateway, a smart speaker
or a chat service. Only forward the fields you need.

## Things to avoid

- Don't feed RUBISE's own entities back into RUBISE as sensors. That creates
  duplicate activity or a loop.
- During a silent duress, the alarm looks disarmed on purpose. An automation
  that reacts to SOS events can give the duress away. Outside RUBISE, duress
  shows as an ordinary silent SOS.
- Keep PINs out of automations where you can. Use a dedicated user with only
  the role it needs.
