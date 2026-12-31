# Recipes

Recipes can arm the alarm on a schedule, arm it when you leave, switch things on
when it goes off, or turn off the lights when you scan a tag.

You build them in the panel by picking options, without YAML, and they run
inside RUBISE. If you need branches, loops or templates, write a Home Assistant
automation instead; see [automations](../automations.md).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/tab-recipes-dark.webp">
  <img src="../images/manual/tab-recipes-light.webp" width="760" alt="The Recipes tab with the Alarm Scheduler and its bedtime schedules, Smart Arm Triggers, Alarm Reactions, Action Schedules, Vacation Schedules and Tags.">
</picture>

## The six views

| View | What it does | Can it change the alarm? |
| --- | --- | --- |
| **Alarm Scheduler** | Arms or disarms at fixed times. | Yes |
| **Smart Arm Triggers** | Arms when a sensor does something, such as the bedroom door closing at bedtime, after its checks pass. Phone departure arming, when everyone has left, is set up separately below. | Arms only, never disarms |
| **Alarm Reactions** | Runs actions when the alarm changes state, an SOS starts or ends, or a Sensor Alert fires. | No |
| **Action Schedules** | Runs actions at set times, optionally only in some alarm modes. | No |
| **Vacation Schedules** | Runs actions at set times while you're away, for example lights to look occupied. | No |
| **Tags** | Runs actions, arms or disarms when someone scans a tag at a reader, or a sticker or printed code with the RUBISE app. | Yes, once the person is known |

All times use Home Assistant's time zone. Runs missed while Home Assistant was
off are not replayed. RUBISE schedules the next one.

Each recipe shows a status: active, suspended, needs attention or invalid. A
recipe is suspended when an action it uses was removed or disabled in
[Devices](devices.md). It recovers when the action is enabled again, unless you
edited the recipe in the meantime.

## Actions

Reactions, schedules and tags run actions on Home Assistant entities registered in
[Devices](devices.md) → Alarm Actions: lights, switches, sirens, scripts,
scenes, locks, covers and more. RUBISE only offers actions the entity
supports. A raw Home Assistant service call or custom event is available for
anything else, after you acknowledge the risk.

If you type in an entity that isn't an Alarm Action yet, the action shows a
warning with **Register as target**. Register it there first: RUBISE doesn't
save an action it couldn't run.

## Common tasks

### Arm every night at a fixed time

1. Open **Alarm Scheduler** and add a schedule.
2. Choose the action, such as arm Night, then the time and days. **Only when
   nobody is home** skips the arming if anyone is home, or if RUBISE can't
   tell.
3. Optionally add **success actions**: things to do once the alarm accepts
   the arm request, such as switching off the lights.
4. Approve it with an admin PIN (in the app, an administrator's app password
   works too). Changing the action, time, days or success
   actions later removes the approval.

**Skip next run** leaves out one run, for example on a night you have guests.
A schedule shows **Approval required** until an admin selects **Review and
approve**. A scheduled disarm also needs **Allow this schedule to disarm the
alarm**, because it lowers protection even if nobody is home. Prefer scheduled
arming.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/recipe-schedule-dark.webp">
  <img src="../images/manual/recipe-schedule-light.webp" width="480" alt="A schedule called Arm Night on weeknights: arm night at 11:30 PM, every week from Sunday to Thursday.">
</picture>

### Arm when the last person leaves (phone departure)

Phone departure arming is under **Smart Arm Triggers**. It uses the location
of your phones in Home Assistant: when the people you choose leave the Home
zone (the circle around your house in Home Assistant), RUBISE arms. It never
disarms.

Each departure profile does one of three things:

- **Automatically arm**: arms by itself after the grace period.
- **Send quick-arm notification**: instead of arming, sends the person who
  left a notification with an arm button (the **Quick Arm notification**). **Require PIN** (safer) or **Do not require
  PIN** for a trusted personal phone.
- **Monitor only**: records departures without arming, to try it out.

Before you start:

- Home Assistant's Home zone must have the right center and radius.
- Each phone must report its location in the background: the RUBISE app with
  location on, or the Home Assistant Companion app.
- A Home Assistant Person is best when one person has several trackers.

Then:

1. Select **Set up & test**. It walks through these checks, and you
   acknowledge the safety note.
2. Choose who to watch: one person, any of the selected people, or everyone
   selected.
3. Choose the arm mode, the grace period before arming, and any "do not arm
   when" conditions.
4. Under **Notification routing**, choose where Quick Arm prompts and results
   go. Automatic and Quick Arm profiles need at least one. **Arm
   confirmation** chooses who is told when an arm succeeds or is blocked: the
   phone that left, selected people, or every phone.
5. Run **Run safe readiness test** and **Simulate departure**. Neither arms
   the alarm. **Live location test** shows the Home zone and where each phone
   is right now, without changing anything.
6. Test for real. Keep the alarm disarmed, set a short grace period, leave
   with the phone, check the mode arms, then disarm.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/recipe-departure-dark.webp">
  <img src="../images/manual/recipe-departure-light.webp" width="760" alt="Two departure profiles, one that arms Away when everyone has left and one that asks Miguel to arm, with the Household check below.">
</picture>

How it decides:

- A phone must actually change from Home to away in Home Assistant. A marker
  outside the circle on the preview map doesn't count.
- An unknown or unavailable phone blocks arming.
- **Household check**, on by default: RUBISE won't arm while anyone else in
  the household is home. It asks the other phones for a fresh location before
  deciding.
- Phones already away when Home Assistant starts won't arm until they come
  back and leave again.
- Changing a rule while its grace period runs cancels that departure. Departures
  of other rules carry on.
- After you disarm by hand, no automatic arming happens until the phone comes
  home and leaves again.
- People marked Absent in [Users](users.md) are ignored.

The RUBISE app can also manage its own departure rules under **Tools → Phone
departure arming**. With Wi-Fi arming, a phone that has been off your home
Wi-Fi for the grace period can count as leaving. Wi-Fi alone never arms unless
you choose that mode.

**Location reliability** helps phones that look "stuck at Home" because Home
Assistant hasn't heard from them for a while. **Verify stale Home updates** asks
the phone (Companion app) for a fresh location. **Use Wi-Fi disconnect as a
refresh hint** can prompt that request when the phone leaves your Wi-Fi, but
Wi-Fi alone never counts as leaving. These checks never arm by themselves.

**Phone Departure Activity History** shows each departure step for
troubleshooting. It doesn't store locations unless you turn that on.

If it doesn't arm, see
[Troubleshooting](../troubleshooting.md#phone-departure-doesnt-arm). The
in-panel guide also covers "Phone never leaves Home", "Phone marker does not
appear on map" and "Person remains Home after phone leaves".

### Arm when the last door closes

A **Smart Arm Trigger** arms when a sensor does something. You can start from
one of the **Starter templates**:

- **Leave the house**: a final exit, gate or outside door requests Arm Away.
- **Bedtime**: a hallway or bedroom sensor requests Arm Night in the evening.
- **Area protection**: an area sensor arms a chosen mode after a delay.
- **Custom sensor**: start from scratch.

Then:

1. Choose the sensor and what it must do: **Opens**, **Closes**, **Opens then
   closes**, **Becomes active**, **Becomes inactive**, **Active for** or
   **Inactive for** a time.
2. Choose the arm mode, a schedule (days and times it may run) and a short
   pending delay.
3. While the delay runs, the card shows **Smart Arm pending** and when it
   **runs at**. **Cancel pending arm** stops it. With **Allow cancellation
   during pending delay** on, the sensor turning back (the door opening again,
   someone getting out of bed) also stops it. This doesn't apply to **Becomes
   active** and **Opens**, because buttons and motion sensors clear by
   themselves.
4. With the PIN policy **Require confirmation**, phones that can arm are asked
   first. Pressing **Arm** in the notification within 10 minutes arms the
   alarm, with the same PIN or unlock as other notification actions.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/recipe-smart-arm-dark.webp">
  <img src="../images/manual/recipe-smart-arm-light.webp" width="480" alt="The Add Smart Arm trigger dialog, with the starter templates, the sensor source, the trigger, and the mode to arm.">
</picture>

Safeguards stop it from arming while the alarm is triggered, an entry delay is
running, or an SOS is open. **Wait after a disarm** (10 minutes unless you
change it) stops the door you close when you come home from arming the alarm
again. The **Custom sensor** template starts with 0, so an arm button works at
once. A scheduled disarm doesn't start this wait.

If a sensor the trigger uses is disabled or removed, the trigger is paused. It
resumes when the sensor is back, when you choose another sensor, or when you
turn the trigger off and on again.

### Turn on a light when the alarm goes off

1. Register the light in [Devices](devices.md) → Alarm Actions.
2. In **Alarm Reactions**, add a reaction for **Triggered** that turns the
   light on.
3. Optionally limit it by mode filter, days, time window or cooldown, or use
   **Run once, then turn off**.
4. Test it with a harmless action first.

A reaction can also start **When a Sensor Alert fires**. For example, sound a
garage siren at night when a garage-door Sensor Alert rule fires. While
disarmed, a mode filter only matches if it includes Disarmed. Use **Always** to
run in every state.

During a silent duress, sound-making actions are kept quiet.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/recipe-reaction-dark.webp">
  <img src="../images/manual/recipe-reaction-light.webp" width="480" alt="A reaction called Siren and porch light when the alarm goes off, set to run when the alarm is Triggered.">
</picture>

### Run something at a fixed time

**Action Schedules** run actions at a time, without changing the alarm. For
example: switch the porch light on at 19:00 and off at 23:00. Set the **Start
actions** and **End actions**, the days, and optionally an **Alarm mode limit**
(only when armed away, for example). If the start actions ran, the end actions
run too, even if the alarm mode has changed by then. **Regenerate end actions** creates the
matching "off" actions for you.

### Simulate someone at home on holiday

In **Vacation Schedules**, add lights with an on time and an off time. Times can
run past midnight. **Only run in Vacation mode** limits the schedule to
Vacation mode. **Random offset** moves the times a little each day, so the lights don't
look automated. If a schedule has only on-actions, RUBISE creates matching
off-actions when you save it. To create them again after a change, remove the end
actions and save. A scene, a script or an event can't be undone that way, so it needs its own
end action or no end time.

### Make a tag

These tags run actions. Tags that show who someone is are in the
[Credential Manager](credentials.md), which lists both kinds.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/recipes-tags-dark.webp">
  <img src="../images/manual/recipes-tags-light.webp" width="760" alt="The Tags view with two tags: Good night, which arms Night and turns off the hallway light, and Hallway light, which turns the light on and, on the next scan, off.">
</picture>

> [!NOTE]
> The RUBISE app isn't out yet. Until then, these tags work at an ESPHome, MQTT or
> Home Assistant tag reader, with a tag that Home Assistant already knows: choose it
> under **The tag**, and the reader under **Also at these tag readers**. Home
> Assistant's Companion app can't run them.

A tag is an NFC sticker or a printed QR code. People scan it with the RUBISE app
on their phone, or on an Alarm Panel. To make a **Good night** tag for the
bedroom:

1. Open **Tags** and select **New tag**.
2. Under **Start with**, select **Good night**. It arms Night and turns off the
   lights you registered here. Change what you like.
3. Under **On an Alarm Panel**, choose **Anyone** or **Ask who it is**.
4. Select **Add**. The label opens: **Print** it, or **Save picture**. To write
   an NFC sticker, open the tag in the app under **Tools** → **Tags**.

A tag never proves who scanned it. When it arms or disarms, a panel always asks
for a PIN or a personal tag, and a phone acts as its owner. The actions run only
if the alarm accepted the request.

Anyone who sees a printed code can copy it. For locks, garage doors, gates and
scripts, keep **Ask who it is**, which is what a new tag starts with.

Add actions under **On the next scan** to make a tag take turns, for example
lights off, then on. A tag that arms when off and disarms when on shows **When it
disarms** there instead. **Tell administrators when it's used** sends them an
alert with the tag's name, who used it and where.

A tag can also work at an ESPHome, MQTT or Home Assistant tag reader. Choose it
under **Also at these tag readers**, and see
[Use an action tag at a reader](credentials.md#use-an-action-tag-at-a-reader).

You can limit a tag to some people or devices, to days, times and alarm modes,
or give it a last day. **The tag** also lets you use a tag that Home Assistant
already has. If a sticker or label is lost, edit the tag and choose **Replace a
lost tag** there. The old one stops working when you save.

See [Scan tags](https://rubise.eu/app/) for what happens after a scan.

## What Test does

> [!WARNING]
> Some of these tests do the real thing. Check the table before you press
> **Test**.

| Recipe | Test |
| --- | --- |
| Smart Arm, phone departure | A dry run. Nothing arms. |
| Alarm Scheduler | **Changes the alarm for real.** |
| Alarm Reactions, Action and Vacation Schedules | **Runs the real actions.** |
| Tags | No test here. In the app, **Try without running** checks a tag without changing anything. |

## Technical details

- **How actions run:** one after another, each as a Home Assistant service
  call that waits up to 15 seconds. A timeout is recorded as "outcome
  unknown". A failed action doesn't stop the next ones; the run only counts
  as OK if every action succeeded.
- **Limits:** 128 recipes per view, 32 actions per recipe (a tag has 32 for each
  of its two lists); reaction delay
  0–3,600 s, reaction cooldown 0–86,400 s; up to 16 Sensor Alert rules per
  reaction; vacation random offset 0–60 minutes; pause between tag scans
  0–3,600 s (default 3). A schedule won't run twice
  within 60 seconds.
- **Reaction triggers:** Pending, Arming, each armed mode, Disarmed, SOS
  triggered and SOS cleared, as well as Triggered.
- **After a restart:** a reaction waiting out its delay is lost. If the alarm
  state changes during the delay, the reaction is skipped
  (`state_changed_during_delay`). A one-off schedule missed while Home
  Assistant was down is marked done as `missed_while_offline`. A Smart Arm
  delay that ended more than 5 minutes earlier is dropped, and **Active for**
  and **Inactive for** start counting at the next change. A sensor coming back
  after an outage only counts if its state really changed.
- **Smart Arm history:** a trigger blocked for the same reason is recorded
  once an hour, not for every movement.
- **Smart Arm and departure:** pending delay 0–3,600 s (default 0);
  departure grace 0–60 minutes (default 5); Wi-Fi grace 3–60 minutes. After
  a departure arms, overlapping arm requests are blocked for 10 minutes.

## Help

**?** at the top right opens the Recipes guide at the view you are on, with examples, safe tests and troubleshooting.

## Related

- [Devices](devices.md): register actions.
- [Sensor Alerts](sensor-alerts.md): link a reaction to an alert rule.
- [Troubleshooting](../troubleshooting.md#phone-departure-doesnt-arm)
