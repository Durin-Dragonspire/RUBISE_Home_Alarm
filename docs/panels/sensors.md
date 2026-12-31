# Sensors

The Sensors tab lists every door contact, motion detector and other input the
alarm listens to. You also test them here.

For each sensor you see what it is, where its reports come from, which zones
it's in and whether it can trigger the alarm.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/tab-sensors-dark.webp">
  <img src="../images/manual/tab-sensors-light.webp" width="760" alt="The Sensors tab with counters, Run guided test, and the household's door, window, motion, smoke and leak sensors.">
</picture>

## How a sensor reaches the alarm

A device such as a door contact talks to Home Assistant, or to RUBISE directly.
RUBISE keeps one **managed sensor** for it, with a name, a type and a
**binding** that says where its reports come from. When the device reports,
RUBISE checks the sensor's zones and the current mode (see
[Modes](modes.md#how-a-sensor-is-checked)) and decides what to do.

```text
Device reports → Managed sensor → Its zones → Armed mode → Alarm or countdown
```

For a sensor to protect you, check three things:

1. **It reports**: open and close the door and watch its activity change.
2. **It's enabled** and not Alert-only.
3. **It's in a zone that the armed mode watches**; see [Zones](zones.md).

## What you see

The header counts sensors: managed, enabled, disabled, unassigned,
**Alert-only** and needing attention. **Search** finds a sensor by name, ID,
zone, type, entity or MQTT topic. The source chips and the status filter
narrow the list.

Sensors are grouped by where their reports come from:

| Group | Source |
| --- | --- |
| **Integrated RF Bridge Sensors** | 433 MHz sensors paired in [RF Bridge](rf-bridge.md). |
| **Camera Sensors** | Camera detections added in [Devices](devices.md) → Cameras. |
| **MQTT Sensors** | Sensors read from an MQTT topic; see [MQTT Manager](mqtt.md). |
| **Home Assistant Entity Sensors** | A Home Assistant `binary_sensor` (Zigbee, Z-Wave, Wi-Fi and so on), usually added from [Devices](devices.md) → Alarm Sensors. |
| **Custom Sensors** | Sensors you created by hand, fed by an automation or another integration. |
| **Unmanaged Sensors** | Names RUBISE has seen activity from but doesn't manage yet. They can't trigger the alarm. |
| **External Event Normalization** | Rules that turn a custom Home Assistant event into sensor reports. |

The groups are views of one list. A sensor appears in only one group. The
first group that has sensors is open when you come to the page.

Expand a sensor card to see:

- its binding and whether it's healthy (for MQTT sensors, the **MQTT device**
  status);
- its zones, and what it does in each enabled mode, for example "Away: 60 s to
  disarm · Home: Off";
- recent activity and statistics.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/sensor-details-dark.webp">
  <img src="../images/manual/sensor-details-light.webp" width="760" alt="The opened card of an MQTT window sensor: its binding, its zone, the delay in each mode, battery and signal, and the latest messages.">
</picture>

**Configure** and **Edit** change it. The ⋮ menu holds **Inject**, **Reset stats**, **Clear history** and **Delete
sensor**.

## Sensor types

The type tells RUBISE what a report means. Choose the one that matches the
device:

| Kind | Types | Reports |
| --- | --- | --- |
| Openings | Door, Window, Contact, Garage door, Opening | open / closed |
| Movement | Motion (PIR), Motion, Occupancy, Presence, Laser beam | active / inactive |
| Break-in | Glass break, Vibration, Tamper | detected / clear |
| Safety | Smoke, Carbon monoxide, Gas, Heat, Water leak, Safety | detected / clear |
| Other | Remote / Button, Camera, Sound, RF Signal, Unknown | depends on the device |

Only door, window and other opening types are checked for "open" when you arm.
A **Remote / Button** is recorded as activity; it never triggers the alarm by
itself. Use [Recipes](recipes.md) or [SOS / Duress](sos.md) to give a button a
job. **Unknown** is treated carefully until you set a type.

## Common tasks

### Add a sensor

Select **Add sensor**, then pick the path that matches how the sensor reaches
you:

- **Already a Home Assistant entity** (ZHA, Z-Wave, ESPHome, or a Zigbee2MQTT
  sensor you already use in Home Assistant): open [Devices](devices.md) →
  Alarm Sensors, find the entity and select **Add as alarm sensor**. This is
  the simplest path. **Add from Home Assistant** takes you there.
- **Read straight from MQTT** (Zigbee2MQTT, Tasmota, Shelly and others):
  **Add MQTT sensor**. A guided setup listens while you trigger the sensor;
  see [MQTT Manager](mqtt.md#add-an-mqtt-sensor).
- **433 MHz sensor**: **Pair RF sensor** opens [RF Bridge](rf-bridge.md).
- **Camera detection**: add the camera in [Devices](devices.md#add-a-camera).
- **Anything else**: **Add custom sensor** (see below).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/sensor-add-dark.webp">
  <img src="../images/manual/sensor-add-light.webp" width="760" alt="The Sensors tab with the Add sensor menu open: Add from Home Assistant, Add MQTT sensor, Add custom sensor and Pair RF sensor.">
</picture>

Give each physical sensor one managed sensor. A second sensor for the same door
records every opening twice and complicates zones.

After adding a sensor:

1. Open and close it, and check that both states arrive.
2. Check the zone you chose for it, and that the zone is on in the modes you
   use. You can change it in [Zones](zones.md).

### Check the open and closed states

A door must show open when it is open and closed when it is shut. If a sensor
reports the wrong way round, fix the mapping on its binding: **Configure
entity binding**, **Configure MQTT binding**, or the open/closed mapping in RF
Bridge.

**Unavailable** means the sensor's position is unknown: a dead battery, out of
range or switched off. A battery or signal report doesn't count as an opening
or closing.

### Enabled, Alert-only and zones

These do different things:

- **Disabled**: the sensor can't trigger the alarm. Use it while
  troubleshooting.
- **Alert-only**: the sensor can send [Sensor Alerts](sensor-alerts.md) but
  never triggers the alarm. It is taken out of normal zones. Use it for leak,
  smoke or freezer sensors that should only send a message.
- **In a zone**: the sensor protects your home in every mode that uses the
  zone.

A sensor in no zone counts as **Unassigned**. Every mode protects Unassigned
sensors by default, using that mode's own trigger type and entry delay. It's
better to put every sensor in a zone, so you choose when it protects.

If RUBISE put the sensor in a zone by itself (see [Zones](zones.md)), the
sensor's card says so until you confirm or change it.

### Run the guided alarm test

**Run guided test** checks your installation while the real alarm stays
disarmed. Nothing triggers, no countdown starts, and no recipes or hardware run.

1. Choose what to test, or pick a preset: **All alarm sensors**,
   **Credentials and readers**, **Notifications only** or **Sirens and actions
   only**. You can also pick single zones, **Individual sensors** and readers.
2. Keep **Sensor walk test** selected, confirm that you understand the alarm
   stays disarmed, then select **Start test**.
3. Walk around the home. A door or window passes after you open it and close
   it. A motion sensor passes after one detection. Scan each tag or finger on
   the readers you picked.
4. Select **Finish test**. The report is kept under **Test sessions** for
   about 30 days. You can export it as JSON or CSV, or print it.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/sensor-walk-test-dark.webp">
  <img src="../images/manual/sensor-walk-test-light.webp" width="760" alt="A guided alarm test in progress: Front door, Back door and Kitchen window have passed, and the other sensors wait for activity with Needs review, Mark inaccessible and Skip.">
</picture>

Only real reports count. Injected or replayed activity, and retained MQTT
messages, don't pass a test. A session lasts 30 minutes by default, 60 at most,
and survives a page reload. You can pause and resume it. A credential scan in
a test only proves the reader recognized it; it never arms or disarms.

Delay rehearsal is simulated. Notification and output tests inside the
session are optional. A test notification goes out for real. A **Focused live
output test** needs an admin PIN and can switch or sound the device, but it
never arms or disarms.

The guided test doesn't replace a real armed test; see
[Test your alarm](../manual.md#test-your-alarm).

### Add a custom sensor

A **custom sensor** is a sensor with no built-in source. Something else must
report for it, using the sensor's ID:

- a message on the shared MQTT topic `home_alarm/sensor_event`; see the
  [MQTT reference](../reference/mqtt.md);
- an [event mapping](#turn-a-home-assistant-event-into-sensor-reports) that
  turns a Home Assistant event into reports;
- **Inject** in the sensor's ⋮ menu, for testing.

It does nothing until something reports.

1. Select **Add sensor** → **Add custom sensor**. Give it a **Sensor ID**
   (lowercase letters, digits and underscores), a name and a type.
2. Put it in a zone.
3. Keep the same ID for as long as you use that device, so zones and history
   stay together.

### Turn a Home Assistant event into sensor reports

Some devices send a Home Assistant *event* rather than a state (for example an
alarm keypad, a doorbell or a third-party integration). **External Event
Normalization** maps such an event to RUBISE sensor reports:

1. Open **External Event Normalization** and select **Add mapping**.
2. Give it a **Label** and enter the **HA Event type** to listen to.
3. For each field, enter the name of the key in the event's data that holds it.
   Only **sensor_id** is required. Name, type, state and time are optional.
4. Fire the event with the alarm disarmed and check that the sensor shows up in
   Sensors.

Only listen to events you trust: an ID RUBISE doesn't know yet becomes a new,
enabled sensor. If the event names a sensor you already have, that sensor
reports. Events fired by a signed-in user, for example from Developer tools,
are ignored. They have to come from an integration or an automation.

### Keep or ignore an unmanaged sensor

**Unmanaged Sensors** are names RUBISE has seen reports from, but that it
doesn't manage. They can't trigger the alarm. (Exception: a new ID reported
through RF Bridge or External Event Normalization becomes an enabled managed
sensor at once, up to 1,024, and follows its zones, or Unassigned, from then
on. MQTT sensor reports from unknown IDs are refused unless you allow unknown
or auto-promoted sensors in MQTT Manager.) Find out what the device is
first. Then use **Promote to HA Entity**, **Promote to MQTT** or **Promote to
Custom** to turn it into a managed sensor, give it a type and put it in a zone.
Leave it alone if you don't recognize it.

### Clean up a sensor's history

In the sensor's ⋮ menu:

- **Reset stats** clears the counters.
- **Clear history** permanently deletes this sensor's activity, statistics and
  heatmap data. **Clear all history** does this for every sensor.
- **Remove from heatmap** hides the sensor from the History heatmap but keeps
  its activity.

These only affect display and history. They never change whether the sensor
protects.

### Delete a sensor

**Delete sensor** removes the sensor. You can choose **Remove from zones**, and
whether to delete its statistics and history too. Deleting an RF Bridge sensor
also removes its pairing. A sensor created again later with the same ID counts
as a new sensor.

## Other behavior

- **Motion bursts.** Repeated motion reports are shown as one activity session
  in History, Overview and the Alarm Card. The first report still reaches the
  alarm at once. You can change this in [System](system.md) or for one sensor
  under **Activity coalescing**.
- **Remotes** are recorded as activity. They don't trigger the alarm.
- **Inject** sends a pretend report through the real alarm path, with
  an optional **State override** (such as `open`). Use it only while disarmed:
  it can trigger the alarm.
- **Mistyped entity IDs.** When you type an entity ID that Home Assistant doesn't
  have, a warning appears when you save, and nothing is saved yet. Correct the
  ID, or choose **Save anyway** if the device will be added later. Until the
  entity exists, the sensor doesn't protect anything and is listed under **Need
  attention**.
- **Changed entity IDs.** When you change the ID of an entity in Home
  Assistant, its sensor follows and keeps protecting. RUBISE must be running
  when you do it; otherwise edit the sensor and choose the entity again.
- **Duplicates.** If one door has two bindings (for example both a Home
  Assistant entity and an MQTT topic), every opening is recorded twice. Keep
  one.

## Technical details

- **State words:** a report counts as active for `open`, `motion`, `active`,
  `on`, `detected`, `triggered`, `alarm` or `wet`, and as inactive for
  `closed`, `idle`, `off`, `clear`, `cleared`, `normal`, `restored`,
  `inactive`, `no_motion` or `dry`.
- **Unavailable and unknown:** a change to `unavailable` or `unknown` isn't
  sent to the alarm as a report. When the entity comes back in the same state
  as before, no report is made; a different state counts as a real change.
  Attribute-only updates are ignored.
- **Guided test:** 1–60 minutes (default 30). It keeps the newest 20 reports,
  none older than 30 days, and ignores injected, manual-test, replayed and
  retained MQTT reports.
- **Custom sensor IDs** may only use `a–z`, `0–9` and `_`.

## Help

**? Help** opens the sensor setup and safety guide. Each source group also has
its own link to the matching part of the guide. Opening it
does not submit or delay configuration edits.

## Related

- [Zones](zones.md) and [Modes](modes.md): when a sensor protects your home.
- [Devices](devices.md): find Home Assistant entities to add.
- [Troubleshooting](../troubleshooting.md#a-sensor-reports-but-the-alarm-doesnt-react)
