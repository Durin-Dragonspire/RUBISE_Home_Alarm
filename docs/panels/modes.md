# Modes

In the Modes tab you choose which parts of the home are watched when you arm,
and how long you get to leave and come back in.

When you arm, you pick a **mode**. Each mode watches a set of **zones** (groups
of sensors, set up in [Zones](zones.md)) and has its own timing. Home, for
example, watches the doors while you walk around inside. Away watches the rooms
as well.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/tab-modes-dark.webp">
  <img src="../images/manual/tab-modes-light.webp" width="760" alt="The Modes tab with Home, Away, Night, Vacation and Perimeter only, their delays, and the Open doors and windows settings.">
</picture>

## The five modes

| Mode | Starts as | Default protection | Typical use |
| --- | --- | --- | --- |
| **Armed home** | Enabled | Entrance and Perimeter; Interior off. 10 s exit delay, **instant** trigger. | You're home and awake, or watching TV. |
| **Armed away** | Enabled | All zones. 60 s exit delay, 60 s entry delay. | Everyone has gone out. |
| **Armed night** | Disabled | Like Home. | Bedtime: doors and downstairs watched, upstairs free. |
| **Armed vacation** | Disabled | Like Away. | A long trip, maybe with longer delays or extra sensors. |
| **Custom bypass** | Disabled | Every zone (any zone it doesn't switch off is on), instant, no exit delay. | Your own special case. Set its zones before you turn it on. |

The names are only suggestions. A mode watches the zones you switch on in it, so
check them on every mode card.

With the defaults, **Home** triggers instantly. If someone
comes in through the front door while Home is armed, the alarm goes off at
once. If people come and go while Home is armed, give the Entrance zone an
entry delay in Home (see [Zone delays](#zone-delays)).

You can rename any mode with **Mode label**, for example "Perimeter only".
**Use translated default** brings back the built-in name. The internal mode
key, such as `armed_home`, never changes, so automations keep working.

A disabled mode keeps its settings but can't be armed until you enable it
again. If every mode is disabled, the alarm can't arm at all.

## What you see

At the top, a summary counts modes, **Enabled modes**, **Zones used**,
**Custom delays** and **Sensor exceptions**. Below it are the **Open doors and
windows** settings, then one card per mode. Each card shows how many zones and
sensors it watches. Expand it to change it.

Warnings on a card:

| Warning | Meaning |
| --- | --- |
| **No protected zones** | The mode can arm, but no sensor in a normal zone will trigger it. |
| **Includes unassigned sensors** | Sensors that aren't in any zone yet are watched by this mode. New sensors you add will count straight away until you put them in a zone. |
| **Empty zone** | A zone that's switched on has no sensors. |

## Mode settings

Expand a mode card to see its sections:

| Section | What you set |
| --- | --- |
| **Mode identity** | **Mode label**, **Mode enabled** and the **Trigger type**. |
| **Protection** | **Active zones**: the zones this mode watches. |
| **Timing** | **Exit delay**, **Entry delay**, **Trigger timeout** and **Auto-reset after timeout**. |
| **Alarm notifications** | **Alarm notification severity**: how loudly phones present this mode's alarm. |
| **Zone delays** | A different entry delay for one zone. |
| **Sensor exceptions** | Single sensors this mode ignores. |
| **Configuration impact** | How many sensors this mode would actually watch. |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/mode-edit-dark.webp">
  <img src="../images/manual/mode-edit-light.webp" width="760" alt="The Away mode opened, showing its label, the entry delay trigger type, and the zones it protects.">
</picture>

### Timing

This is what happens when you leave and come home in Away mode:

```text
You arm → Exit delay → Armed away → Door opens → Entry delay → You disarm
```

1. You arm. The **exit delay** starts (60 s by default). The alarm shows
   *Arming*. Leave the house before it ends.
2. The alarm is now *Armed away*.
3. You come home and open the front door. The **entry delay** starts (60 s
   by default). The alarm shows *Pending* and a countdown.
4. Disarm before it ends. If nobody does, the alarm *triggers*.

The settings:

- **Exit delay (seconds)**: time to leave after arming. 0 arms at once.
- **Trigger type**: **Entry delay** gives you time to disarm after a protected
  door opens. **Instant** triggers straight away. Instant suits windows and
  doors nobody uses to come in.
- **Entry delay**: the seconds you get to reach the keypad or phone. Allow for
  taking your shoes off and finding your phone.
- **Trigger timeout (seconds)** and **Auto-reset after timeout**: how long the
  alarm stays triggered. With auto-reset **off**, it stays triggered until
  someone disarms. With it **on**, it goes back to armed after the timeout
  (300 s by default), which also ends a waiting
  [escalation](notifications.md#escalation). Check your siren and notifications behave the way you
  want with your choice.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/mode-timing-dark.webp">
  <img src="../images/manual/mode-timing-light.webp" width="760" alt="The Timing section of Away: a 60-second exit delay, a 30-second entry delay, and an alarm that stays triggered until someone disarms.">
</picture>

A shorter entry delay gives a burglar less time, but it gives you less time too.

### Zone delays

Each zone can have its own timing in this mode:

- **Use mode delay**: follow the mode's trigger type and entry delay.
- **Instant**: no entry delay for this zone.
- **Custom delay**: its own number of seconds (1–3600).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/mode-zone-delays-dark.webp">
  <img src="../images/manual/mode-zone-delays-light.webp" width="760" alt="The Zone delays section with one list per zone, all set to Use mode delay.">
</picture>

Example: in Home, set Entrance to a custom 30-second delay so family can come
in, and leave Perimeter instant so an opened window triggers at once.

A zone must be switched on in **Protection** before you can give it a delay. If
a sensor is in two zones that are both on, both zones must give it the same
delay. RUBISE refuses the save and asks you to align them.

### Sensor exceptions

Use this when you want one sensor ignored in one mode, but switching off its
whole zone would be too much. Example: the hallway motion sensor in Night mode,
because someone walks to the kitchen at night. The exception applies only to
that mode. **Configuration impact** then shows the new count.

### Alarm notification severity

This decides how phones present an alarm that started in this mode, and its
reminders: as **Info**, **Warning**, **Critical** or **Emergency**. Each phone
turns that into silent, vibrate or sound according to its own settings in
[Notifications](notifications.md#choose-how-each-phone-alerts). Leave it on
**Use notification device default** unless you need something else. Emergency
may break through silent mode on phones set up for it.

## How a sensor is checked

When a sensor reports while a mode is armed, RUBISE checks in this order:

1. The sensor must be enabled.
2. If it is in the mode's **Sensor exceptions**, it is ignored.
3. One of its zones must be active in the mode. A sensor in no zone counts as
   **Unassigned**, which every mode protects by default.
4. A zone delay, if set, decides the timing.
5. Otherwise the mode's trigger type and entry delay decide.

Sensors in an **Always on** zone skip all of this; see [Zones](zones.md).

## Open doors and windows

Only a change can trigger the alarm, so a door or window that is already open
when you arm won't set it off. RUBISE therefore checks the doors, windows and
garage doors when you arm. It doesn't check motion sensors, because someone is
almost always moving while arming.

The settings are at the top of Modes, under **Open doors and windows**.

**When you arm from the Smart Alarm Card**

- **Ask to confirm** lists the open sensors and arms only after you choose
  **Arm anyway**. The question comes before the PIN, so it never costs a PIN
  attempt.
- **Arm, then warn** arms at once and shows which sensors are open.

Schedules, Phone Departure, MQTT, NFC tags, HomeKit, Google Home, app widgets
and notification buttons can't ask anyone. They always arm and warn.

**If a sensor is still open when the alarm arms**

- **Bypass it until it closes**: the alarm arms and ignores that sensor until
  it closes. Then it protects normally. The rest of the mode protects as usual.
- **Treat it as an opening**: the open sensor counts as if it had just opened.
  An entry-delay sensor starts the entry delay, and an instant sensor triggers
  the alarm.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/modes-open-doors-dark.webp">
  <img src="../images/manual/modes-open-doors-light.webp" width="760" alt="Open doors and windows, with Ask to confirm chosen for arming from the card and Bypass it until it closes chosen for sensors that are still open.">
</picture>

To be told on your phone when the alarm arms with something open, turn on the
**Armed with open sensors** rule in [Notifications](notifications.md).

**Allowed open** lists contacts that may stay open in a mode, such as a bedroom
door at night. They are never reported. If one is open at arming, it is
bypassed until it closes, then protects as normal.

A contact shown as **Unavailable** has an unknown position. Its Home Assistant
entity is unavailable, or its MQTT device reports offline. Fix it before you
rely on it.

## Common tasks

### Set up Home and Away

1. Expand **Armed home**. Turn on Entrance and Perimeter and leave Interior
   off. Set an exit delay. If people come in while Home is armed, give
   Entrance a custom delay.
2. Expand **Armed away**. Turn on all zones. Set an exit delay and an entry
   delay long enough to reach your keypad or phone.
3. Save each mode.
4. Run a test; see [Test your alarm](../manual.md#test-your-alarm).

### Set up Night

1. Enable **Armed night**.
2. Turn on Entrance and Perimeter. Leave Interior off, or add the downstairs
   motion sensors and put the upstairs ones in **Sensor exceptions**.
3. Add bedroom doors to **Allowed open**.
4. Save and test.

### Leave one sensor out of one mode

Add it to that mode's **Sensor exceptions**, then check **Configuration
impact**. The exception applies only to that mode.

## Technical details

- **Ranges:** exit delay and entry delay 0–3,600 s. Trigger timeout
  0–86,400 s (1–86,400 with **Auto-reset after timeout**). Zone delay: use
  the mode's delay, 0 (instant) or 1–3,600 s. Mode label up to 64
  characters. An **Entry delay** trigger type with a delay of 0 behaves as
  instant.
- **Zones a mode doesn't mention are on.** A mode only stores the zones you
  switch; any other zone, including one you add later, counts as on.
- **During countdowns:** except for Always on zones, sensors don't count
  while the exit delay runs or while an entry delay is already running. An
  instant window opened during an entry delay doesn't cut the countdown
  short.
- **Order of checks** for one sensor report:
  1. A disabled sensor never counts, even in an Always on zone.
  2. SOS and Alert-only zones take the sensor out of the normal alarm path.
  3. An Always on zone triggers, ignoring sensor exceptions.
  4. A sensor exception for this mode ignores it.
  5. Otherwise its zones decide. If several watched zones have different
     delays, instant wins, otherwise the shortest delay.
  6. Then the open-at-arming bypass and two-sensor confirmation apply.
- **Overlap check on save** covers only enabled modes and leaves out Always on
  zones.
- **Open doors at arming:**
  - The defaults are **Ask to confirm** and **Bypass**.
  - A sensor counts as a contact if its RUBISE type, or its Home Assistant
    `device_class`, is door, window, garage_door or opening. If one sensor
    has several entities, any one open makes it open.
  - The question is only shown by clients that support it (the Smart Alarm
    Card, the app). Home Assistant service calls and automations arm, then
    warn.
  - An **Unavailable** contact is reported but never bypassed. With **Treat
    it as an opening**, only open contacts trigger, not unavailable ones.
  - A bypass ends only on a real open → closed change, not when a sensor
    comes back from unavailable. One-way MQTT doors are never bypassed.
  - The bypass list is saved and survives a restart.
  - If the check itself fails, arming goes ahead and the card shows that the
    check failed.
  - RUBISE fires `home_alarm_open_sensors` with `alarm_entity`, `phase`,
    `mode`, `armed_policy`, `sensors` and `allowed_open`, and records
    `armed_with_open_sensors` in History.
- **After a restart:** exit and entry countdowns resume from their saved end
  time. If the time ran out while Home Assistant was down, they finish at
  once. Saved countdown data that is invalid or longer than 3,600 s
  disarms the alarm, which is the safe fallback.

## Help

**? Help** in the panel has examples and safe tests. Test mode changes while
disarmed.

## Related

- [Zones](zones.md): groups of sensors, Always on and two-sensor confirmation.
- [Alarm Card](alarm-card.md): where the open-sensor question appears.
