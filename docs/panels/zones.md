# Zones

In the Zones tab you group your sensors, so that each arm mode can switch a
whole group on or off.

A **zone** could be every door you come in through (Entrance) or the motion
sensors inside (Interior). You don't arm a zone directly. Each mode in
[Modes](modes.md) has a list of the zones it watches, so the zone you put a
sensor in decides when it protects your home.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/tab-zones-dark.webp">
  <img src="../images/manual/tab-zones-light.webp" width="760" alt="The Zones tab: Entrance, Perimeter, Interior, Garage and the always-on Fire zone, each with its sensor count and active modes.">
</picture>

## What you see

The summary at the top counts **Zones**, **Assigned sensors**, **Unassigned
sensors** and **Empty zones**. Each zone card shows its sensors and the modes
that use it. Expand a card to see the details.

New installations start with three zones:

| Zone | Use it for |
| --- | --- |
| **Entrance** | The doors you use to come in. Give them an entry delay in Modes. |
| **Perimeter** | Windows and other outside openings. Usually instant. |
| **Interior** | Indoor motion. Usually off in Home mode, on in Away. |

**Unassigned** isn't a real zone. It lists sensors that aren't in any zone yet.
Modes can still protect unassigned sensors, and every mode does by default.
The setting is in each mode's zone list in [Modes](modes.md).

**Assign sensors** opens that list with a zone picker next to each sensor.

When a sensor reports for the first time and nobody has chosen a zone for it,
RUBISE puts it in one automatically, based on its type: doors and contacts go
to Entrance, windows and vibration sensors to Perimeter, and PIR motion sensors
to Interior. A notice at the top of the panel then names the sensor and the
zone. Pick another zone under **Change zone** to move it, or choose **OK** to
keep it there. Other types (other motion types, garage doors, glass break…)
stay Unassigned.

RUBISE never moves a sensor you placed yourself. That includes choosing **No
zone** when you add it, or taking it out of its last zone.

### An example layout

A two-floor house might use:

| Zone | Sensors | Watched in |
| --- | --- | --- |
| Entrance | Front door, back door | Home (30 s delay), Night, Away |
| Perimeter | Every window, garage door | Home, Night, Away |
| Downstairs | Living-room and hall motion | Night, Away |
| Upstairs | Landing motion | Away |

Think about when each sensor should protect, as well as which room it's in.

## Common tasks

### Create or edit a zone

1. Select **Add zone**, or **Edit** on a zone.
2. Name it and tick its sensors under **Sensors in this zone**. With many
   sensors, a search box helps you find them.
3. Check **Mode impact**. It lists the modes that will protect these sensors.
4. Save, then check in [Modes](modes.md) that the zone is on in the modes you
   use.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/zone-edit-dark.webp">
  <img src="../images/manual/zone-edit-light.webp" width="760" alt="The Edit zone dialog for Entrance, with Front door and Hallway motion ticked under Sensors in this zone, the Always on and Needs a second sensor switches, and Mode impact.">
</picture>

A new zone is **on in every mode** until you switch it off in a mode,
because a mode only stores the zones you change. Check each mode after you
add a zone.

### Put one sensor in two zones

A sensor can be in several zones, for example **Exterior** and **Upstairs**.
RUBISE asks you to confirm the shared membership. If both zones are active in
the same mode, they must have the same delay for that sensor. RUBISE refuses
the save and asks you to align them.

Keep one managed sensor per physical device. Add it to several zones rather
than creating a second sensor.

### Rename or move sensors

Renaming a zone keeps its sensors and its place in every mode. To move a sensor,
untick it in one zone and tick it in another. After any change, check the zones
in each enabled mode in [Modes](modes.md), and walk-test the sensors you moved;
see [Sensors](sensors.md#run-the-guided-alarm-test).

If someone saves the same zone in another window while you have it open, their
changes appear in your dialog with a notice. If you both changed the same
setting, the dialog shows their value, and saving keeps yours.

### Delete a zone

Deleting a zone keeps its sensors. Sensors with no other zone become
Unassigned. The zone's switch and any zone delay for it are removed from
every mode. Review your modes afterwards, because those sensors now follow
each mode's Unassigned setting.

## Zone behavior

Two options change how a whole zone triggers.

### Always on (24-hour)

By default nothing triggers the alarm while it is Disarmed. A smoke, gas, water
or tamper sensor only sends its [Sensor Alert](sensor-alerts.md).

If you want the siren and your alarm reactions to run whatever the state, put
the sensor in a zone with **Always on (24-hour)** turned on. These sensors start
as alert-only. The zone editor lists them with a note saying so, and ticking one
moves it into the zone. Its Sensor Alert keeps working. A sensor in such a zone:

- triggers the alarm at once in every state, including Disarmed and during
  delays;
- can't be excluded by a mode or bypassed as an open sensor;
- never waits for an entry delay or a second sensor.

Disarming stops it as usual. Check these points first:

- It goes off day and night, including while you're home. Only add sensors
  that must always raise the alarm.
- An alarm reaction filtered to armed modes doesn't run for a trigger that
  started while disarmed. Give a siren reaction the mode filter **Always**.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/zone-always-on-dark.webp">
  <img src="../images/manual/zone-always-on-light.webp" width="760" alt="Zone behavior with Always on switched on and its warning that sirens and Alarm Reactions will go off day and night.">
</picture>

### Needs a second sensor

To cut false alarms from one faulty sensor, a zone can wait for a second
sensor. Turn on **Needs a second sensor** and choose a **Confirmation window**
of 10–600 seconds (60 by default). The zone needs at least two sensors.

While armed:

- The first trip in the zone does nothing yet. RUBISE waits for the window.
- A trip from a **different** sensor in the zone within the window carries on
  as normal. The entry delay starts, or the alarm triggers, using the shorter
  delay of the two.
- The same sensor tripping again doesn't confirm.
- If the window ends with no second sensor, nothing triggers. The trip is
  recorded as unconfirmed, and no notification is sent.

A single entry door in a confirming zone never triggers the alarm on its own.
Keep entry doors in a zone without confirmation, unless another sensor always
sees you come in.

## Special zones

**SOS** and **Alert-only** zones are managed by their features, and sensors in
them can't be in normal zones. Sensors join them from
[SOS / Duress](sos.md) or with Alert-only mode in [Sensors](sensors.md). To
make an alert-only sensor trigger the alarm, tick it in a normal zone.

## When a sensor doesn't protect

- **Is it in a zone?** If not, it's Unassigned. Modes watch it by default, but
  it's better to put it in a zone and choose when it protects.
- **Is its zone on in the mode you armed?** Check the mode in [Modes](modes.md).
- **Is it a sensor exception in that mode?** Check **Sensor exceptions**.
- **Is the zone set to Needs a second sensor?** Then one sensor alone only
  records a trip.

## Technical details

- **Two-sensor confirmation** (Needs a second sensor):
  - It applies only if *every* watched zone the sensor is in asks for it;
    the shortest window is used.
  - The same sensor tripping again restarts its own window.
  - Waiting trips are kept in memory only: a restart, or any alarm state
    change, clears them.
  - An unconfirmed trip is logged as `unconfirmed` and fires
    `home_alarm_unconfirmed_activity` with `sensor_id`, `zone_id`,
    `zone_name`, `window_seconds`, `mode` and `first_trip_at`.
  - A zone can't be both Always on and Needs a second sensor.
- **Always on:** a disabled sensor never triggers, even in an Always on zone.
- Zone names are limited to 64 characters, and two zones can't have the same name.

## Help

**? Help** in the panel has more example layouts, safe tests and
troubleshooting. Review every enabled mode after you add, move, rename or delete
a zone.

## Related

- [Modes](modes.md): turn zones on per mode and set their delays.
- [Sensors](sensors.md): add and bind sensors.
