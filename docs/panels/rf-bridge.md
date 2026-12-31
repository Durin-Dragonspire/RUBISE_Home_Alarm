# RF Bridge

With RF Bridge, RUBISE can use cheap 433 MHz door contacts, motion sensors and
remotes.

These sensors don't use Wi-Fi or Zigbee. They send a short radio code on 433 MHz
when something happens. RF Bridge listens for those codes through a small
receiver and learns which ones belong to which sensor and what they mean. After
that, the sensor works like any other.

The receiver is usually an ESPHome board with a 433 MHz receiver module, built
with RUBISE's [YAML Builder](esphome.md).

If a 433 MHz sensor already reaches Home Assistant or MQTT with a clean
open/closed state, add it that way instead; see [Sensors](sensors.md). RF
Bridge is for raw radio codes.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/tab-rf-bridge-dark.webp">
  <img src="../images/manual/tab-rf-bridge-light.webp" width="760" alt="The RF Bridge tab with Pairing, Sensors, Import / Export and Diagnostics.">
</picture>

## The views

| View | What it is for |
| --- | --- |
| **Overview** | Status, quick actions, recent RF activity and warnings. |
| **Pairing** | Learn a new sensor. |
| **Sensors** | Your paired RF sensors, the door open/closed mapping and the **Live view**. |
| **Import / Export** | Back up, move or import a paired-sensor list. |
| **Diagnostics** | Warnings, sensor health and the review of unknown codes. |
| **Settings** | Turn RF Bridge on, and tune pairing. |
| **Help** | The full 433 MHz guide. |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/rf-sensor-list-dark.webp">
  <img src="../images/manual/rf-sensor-list-light.webp" width="760" alt="The Sensors view of RF Bridge with search and filters, and three paired sensors, two of them marked Needs review.">
</picture>

## Set up

1. **Receiver.** Build an ESPHome module with the **Relay** role in
   [ESPHome Manager](esphome.md) → YAML Builder, flash it and add it as a
   managed device. Its RF input feeds RF Bridge.
2. **Turn it on.** In **Settings**, enable the integrated RF Bridge. Pairing is
   unavailable while it is off. Saved sensors still show.
3. **Check reception.** Trigger a sensor and watch for activity in Overview or
   **Sensors → Live view**.

## Common tasks

### Pair a sensor

1. Open **Pairing** and choose what you are pairing: a door or contact sensor, a
   motion sensor, or a remote or button. **Auto / Smart detection** suits most
   sensors. Then select **Start Pairing**.
2. Trigger the sensor while the pairing window is open. For a door, open
   **and** close it three times. RF Bridge needs evidence of both states before
   it trusts a door. **Signals heard** counts up as the radio picks them up. If
   it stays at 0, the module is offline or out of range.
3. Review the result and save.
4. For a door, answer **Is the door open or closed right now?** RUBISE matches
   your answer to the last signal it heard, so it knows from the start which
   signal means open. With **Not sure** it works that out over time, from which
   side the door rests on; until then, closing the door can look like opening it.
5. Select **Choose a zone** and pick one. The sensor also appears in RF Bridge
   **Sensors** and in the main [Sensors](sensors.md) tab under Integrated RF
   Bridge Sensors.
6. Test it: arm, trigger, disarm, with a way to disarm at hand.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/rf-pair-dark.webp">
  <img src="../images/manual/rf-pair-light.webp" width="760" alt="Pairing in RF Bridge: a choice between Auto, Door / Contact, PIR / Motion and Remote / Button, a 30-second window and Start Pairing.">
</picture>

Not every code from a paired sensor can trigger the alarm. Only codes that RF
Bridge trusts as real activations reach it. Battery, tamper and unknown codes
don't.

If you edit a sensor's codes, the codes you add can trigger the alarm. Codes
that were already there keep the choice they had. RUBISE refuses the change if
no code would be left that can trigger.

### Fix a door that reports the wrong way round

Many 433 MHz contacts send one code for open and another for closed. If RF
Bridge guessed them the wrong way round, set or swap the open/closed mapping on
the sensor in **Sensors**. Check the fix in **Live view**.

Some contacts also send a code that is the same for open and closed. RF Bridge
doesn't use it to decide the state. If pairing can't find a separate code for
each side, it asks you to review the result. A door whose state is unclear shows
as unknown and still counts as activity, so it can trigger the alarm.

### Review unknown codes

**Diagnostics → Anomaly review** lists codes that look related to a paired
sensor but aren't trusted. For each code, you can:

- link it as non-triggering;
- mark it as battery, tamper, supervision or status;
- dismiss it, or restore it later;
- leave it to learn more.

None of these choices make the code trigger the alarm.

Other warnings explain what they mean and what to do. Examples: mapping
pending, needs review, weak code evidence, suppressed.

**Dominant RF codes** shows the codes heard most often, which helps spot a
neighbor's device or a chatty sensor. **Download diagnostics JSON** saves the
details for a support request.

### Change or relearn a sensor's codes

- **Edit paired codes** (advanced) changes which radio codes belong to a
  sensor. It shows the current and proposed codes and any likely conflicts.
  Changing codes can break recognition, so you must confirm.
- **Reset learning** keeps the sensor and its type but forgets what RF Bridge
  learned about its codes, so it can learn again. **Reset learning and clear
  override** also clears a type you set by hand.
- **Delete sensor** removes it and its pairing.

### Back up or move sensors

In **Import / Export**, **Export Sensors** saves your paired sensors to a file.
To bring them back, choose the file and select **Validate import**. The import
is checked and shown in a preview before anything changes:

- Sensors that clash with ones you have are listed under **Conflicts**.
  **Replace conflicts** overwrites them; otherwise they are kept.
- **Full replace** replaces your whole sensor list with the file.
- Sensors you excluded or removed for good count as conflicts, so a normal
  import doesn't bring them back. The two replace options do. If the file uses
  the ID of a different sensor you removed, forget or restore that one first.

After an import, check a real contact in both the RF and the main Sensors
views.

## Settings

| Setting | Meaning |
| --- | --- |
| Integrated RF Bridge enabled | Turns pairing and recognition on. |
| **Expose RF Bridge binary sensors** | Creates one Home Assistant `binary_sensor` per paired sensor, for dashboards and automations. RUBISE itself doesn't need them. |
| Emit External Compatibility Events | Fires `rf_bridge_*` events for your automations. They are output only. RUBISE never reads them back. |
| Pairing window, safety window, stored bursts | Tune pairing and how much diagnostic data is kept. |

Turning RF Bridge on or off and changing its event or entity output needs an
admin PIN.

## Things to know

- Don't add RUBISE's own RF Bridge binary sensors back as alarm sensors in
  Devices. That would count every report twice.
- Renaming a sensor in the main Sensors tab renames it in RF Bridge too.
  Deleting it there removes its pairing.
- Sensors you set to the type Remote are recorded as activity. They don't
  trigger the alarm. A sensor that only looks like a remote to RF Bridge still
  does.

## Technical details

- **Pairing:** the window is 30 s by default (10–180). A sensor needs at least
  2 matching frames (5 is the target) and can have up to 16 code variants.
  The safety window is 4 s and on by default; 200 bursts are stored,
  which is also the maximum (10–200).
- **Several receivers:** reports of the same code within 0.3 s are merged,
  and echoes within 1 s are ignored. A relay only forwards after a
  `relay_transport_probe` round trip, sent 5 s after it connects and then
  every 60 s; see the [ESPHome reference](../reference/esphome.md).
- **Entities:** each paired sensor gets a `binary_sensor` with unique ID
  `home_alarm_rf_bridge_<sensor_id>` on the "Integrated RF Bridge" device,
  device class `door` or `motion`, and the attributes `sensor_id`, `type`,
  `last_state`, `confidence`, `variants_seen` and `paired_sensor_exists`.
  PIR sensors turn off by themselves after 15 s, remotes after 1 s and
  unknown types after 2 s. Doors restore their last state after
  a restart, and show as unknown until a clear open or closed is received.
- **Files:** backups and exports are written to
  `/config/home_alarm_rf_bridge_backups`; give plain file names only.
- **Services and events:** the `home_alarm.rf_bridge_*` services are in
  [Services](../reference/services.md). For compatibility it also fires
  `rf_bridge_burst`, `rf_bridge_frame`, `rf_bridge_sensor_event`,
  `rf_bridge_sensor_low_battery` and `rf_bridge_pairing_*` events.

## Help

**RF Bridge → Help** has an introduction to 433 MHz sensors, pairing steps for
each type of sensor, safe tests and troubleshooting. Every view links to the
matching Help section.

## Where 433 MHz sensors fall short

These sensors aren't encrypted. Anyone nearby can listen to them, copy their
codes or jam them, and RUBISE can't warn you about it. They're good enough for a
shed, a garage or a second sensor, but use something better for the front door.
[Use cheap 433 MHz sensors](https://rubise.eu/docs/articles/433-mhz-alarm-sensors/)
explains the risks and what to use instead.

## Related

- [ESPHome Manager](esphome.md): build the RF receiver.
- [Sensors](sensors.md), [Zones](zones.md)
- [Troubleshooting](../troubleshooting.md#rf-bridge)
