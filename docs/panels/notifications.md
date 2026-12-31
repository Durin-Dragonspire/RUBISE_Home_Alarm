# Notifications

In the Notifications tab you choose which alarm events send a message, who gets
it and how loud it is.

You add the phones, browsers and services that receive messages in
[Devices](devices.md) → Notification Devices. Here you put them into
**groups**, choose which **events** go to which groups, and check what was sent.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/tab-notifications-dark.webp">
  <img src="../images/manual/tab-notifications-light.webp" width="760" alt="Notifications, General: notifications enabled, with shortcuts to Devices, Groups, Rules and Escalation.">
</picture>

## How a message is routed

```text
event → rule → groups → devices → message
```

Say the alarm triggers (the **event**). The **Alarm triggered** rule sends it to
the group Owners, which contains your phone and your partner's phone (the
**devices**). Both phones get the message.

A message goes out only if all of these hold:

- **Enable notifications** is on.
- The event's rule is on and routes to at least one group or device.
- The device is enabled and available.
- The person isn't marked Absent. SOS and duress still reach them, and so does
  an alarm when [nobody else is left to tell](users.md#mark-someone-as-absent).
- The person isn't switched off, and their temporary access hasn't ended.
- The phone allows notifications.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/notifications-groups-dark.webp">
  <img src="../images/manual/notifications-groups-light.webp" width="760" alt="The Groups sub-tab with the built-in groups All devices and Security Admin, and two custom groups called Family and Parents.">
</picture>

## The sub-tabs

| Sub-tab | What it is for |
| --- | --- |
| **General** | The **Enable notifications** main switch, and shortcuts to the other sub-tabs and to [Devices](devices.md) → Notification Devices. |
| **Groups** | Named sets of recipients, such as "Owners", to reuse across rules. |
| **Rules** | One rule per event: on or off, and which groups or devices receive it. Reminders are at the end, under **Repeat / reminder policies**. |
| **Escalation** | The last resort when an alarm or SOS stays unresolved: start your own automation, or message more of the household. |
| **Actionable** | Buttons on phone notifications, such as Disarm or Acknowledge. |
| **Message Editor** | Change the wording of messages, per language or per device. |
| **History** | What RUBISE tried to send, to whom, and the result. |
| **Help** | The full notifications guide. |

## Events you can route

| Event | When it is sent |
| --- | --- |
| **Alarm triggered** | The alarm goes off. Start with this one. |
| **Entry delay started** | A protected door opened while armed, and the countdown started. |
| **Alarm armed** / **Alarm disarmed** | Routine arming and disarming. Leave them off unless someone wants them. |
| **Armed with open sensors** | The alarm armed while a door or window was open. |
| **Alarm still triggered (reminder)** | The alarm is still going off; see Reminder below. |
| **Failed PIN** / **Account locked out** | Wrong PINs and lockouts. |
| **Sensor offline** / **Sensor battery low** / **Sensor tampered** / **Sensor anomaly** | Sensor health problems. |
| **SOS / duress** | An emergency incident; see [SOS / Duress](sos.md). |
| **Sensor alerts** | Messages from your [Sensor Alerts](sensor-alerts.md) rules. Their recipients are set in each rule. |

Temporary access, Phone Departure and system messages use the same devices and
groups.

## Common tasks

### Send your first alert

1. In [Devices](devices.md) → Notification Devices, enable your phone or
   notify service and select **Test**.
2. In **Groups**, create a group and add the device.
3. In **Rules**, turn on **Alarm triggered** and select the group.
4. Check that **Enable notifications** is on in General.
5. Trigger a test alarm, or send a test, and confirm the message arrives.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/notification-rule-dark.webp">
  <img src="../images/manual/notification-rule-light.webp" width="760" alt="The Alarm triggered rule, switched on for the Family group, with single devices listed beside the groups.">
</picture>

Sending to the RUBISE phone app also needs permission on the phone. In the app,
**Settings → Phone readiness → Run readiness check** tests this phone.

### Decide who may change a rule on their phone

People with the RUBISE app can choose some alerts for themselves. In each rule,
under **On people's phones**:

- **Always on (people can't turn it off)**: everyone in the rule gets it.
- **Who else can turn it on**: **Anyone**, **Administrators only** or
  **Nobody**. This lets people outside the rule's groups opt in.
- **Alert through Silent and Do Not Disturb**: asks phones to get past
  Silent and Do Not Disturb for this event. It's a request: each phone still
  follows its own RUBISE setting (a phone set to vibrate only vibrates), and
  the phone's system permissions must allow it.

Safety alerts (the alarm itself, SOS) are always on; a phone can only stop all
alerts.

On each device, **What this device receives** in Devices → Notification
Devices shows every event the device will get and why ("From Owners", "Named
in the rule", "Always on for safety"). **Skip my own actions** stops a phone
being told about arming or disarming it did itself. Alarms, SOS and failures
always come through.

When a phone moved from the Home Assistant Companion app to the RUBISE app,
the choices made in the RUBISE app cover both. An alert turned off there
doesn't arrive through the Companion app instead.

### Choose how each phone alerts

Each notification device has delivery settings in Devices → Notification
Devices:

- **Default notification mode**: Silent, Vibrate or Sound.
- A mode per notification type, if one type should behave differently.
- **Severity behavior**: Silent, Vibrate or Sound for Info, Warning, Critical
  and Emergency. **Reset defaults** restores them.
- **Volume override**: off by default. When on, alerts set to Sound can break
  through silent mode on supported phones. Choose which severities may do this
  and the **Override profile**: **Android alarm stream** or **iOS critical
  alert**. **Send test critical notification** tries it.
- **Triggered alarm alert** (RUBISE app): how a triggered alarm or SOS looks.
  **Alert style** is a normal **Notification** or **Full screen, over the lock
  screen**. **Sound** can be the **Alarm siren**, the notification sound,
  vibrate only or silent. **Keep until handled** and **Repeat the sound until
  opened** make it hard to miss. Alarm panels start with full screen and the
  siren; personal phones start with a normal notification. Duress alerts always
  stay discreet.

  On Android the full-screen alert shows the RUBISE logo, the time, what
  happened and when, in the app's alarm colors. Its buttons are **Disarm**
  and **Silence siren** when the notification offers them with a PIN (they
  open the PIN keypad over the lock screen, which stays locked), **Mute this
  alert** while the alert's own sound repeats (otherwise **Close**), and
  **Open RUBISE**, which asks to unlock first. With **Lock-screen privacy**
  set to anything but full content it shows only the generic text and no PIN
  buttons. RUBISE's own siren keeps ringing until the household stops it. An
  Alarm Panel that is already showing its alarm screen skips this alert.
- **Lock-screen privacy** (RUBISE app): what shows before the phone is
  unlocked: **Show full content**, **Hide sensitive details**, **Hide user and
  sensor names** or **Show a generic alarm alert**.
- **Alarm buttons** (RUBISE app): how this phone confirms **Disarm**,
  **Silence siren** and **False alarm** from a notification: **Unlock this
  phone (no PIN)**, **PIN keypad pop-up** or **Type the PIN in the
  notification**. A phone with no screen lock uses the PIN keypad.
- **Companion receipt tracking** (Companion app): **Automatic**, **Always
  request** or **Disabled**. When on, the phone confirms it received each
  message. That doesn't prove someone read it.
- The notification language.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/notification-target-dark.webp">
  <img src="../images/manual/notification-target-light.webp" width="760" alt="Two phones under Companion App devices, each with Manage, an enabled switch, Test and Remove from RUBISE.">
</picture>

The alarm itself, its reminders and its escalation use the device's default
mode, unless a mode's **Alarm notification severity** in [Modes](modes.md) says
otherwise. SOS, duress and Sensor Alerts use the per-severity setting.

The phone's own settings still win. Android notification channels, iOS
permissions and Do Not Disturb can make an alert quieter than RUBISE asked.
Test each phone after you change these settings.

### Reminder while the alarm stays triggered

A reminder is a follow-up message about an alarm that is still triggered. Turn
it on in **Rules**, under **Repeat / reminder policies**.

By default, **Require new sensor activity** is on. After the cooldown, a
reminder goes out only when a sensor reports again while the alarm is still
triggered. Turn it off for a reminder on a timer.

Example with a 5-minute cooldown, alarm at 20:00:

- Motion at 20:02 sends nothing. That is still inside the cooldown.
- With **Require new sensor activity** on, motion at 20:06 sends a reminder
  at once.
- With it off, a reminder goes at about 20:05 if the alarm is still triggered.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/notification-reminders-dark.webp">
  <img src="../images/manual/notification-reminders-light.webp" width="760" alt="Repeat / reminder policies in Rules: the reminder itself, new sensor activity, the trigger timeout as cooldown, and actionable reminders.">
</picture>

### Escalation

Escalation is the last resort, for an alarm or SOS that nobody deals with. Your
normal recipients are told at once, as usual. Escalation starts only if it's
still unresolved after the delay.

```text
Alarm goes off → Your usual recipients → Nobody disarms → Delay ends → Your automation
```

It can message more of your household, but it's meant for reaching people outside
it. RUBISE can only notify people who use your Home Assistant, so anyone else,
such as a relative, a neighbor or the police, has to be reached by an automation
you make. Every home needs something different here, so plan this part yourself:
who to contact, how, and after how long.

1. Turn on **Enable escalation**. It is off by default.
2. Set **Escalate after**: 600 seconds (10 minutes) by default, 60 at least.
3. Leave **Fire Home Assistant event** on, and make
   [an automation that reacts to it](../automations.md#reach-people-when-nobody-answers).
   It needs a text message or calling service you've added to Home Assistant, or
   another way to contact people.
4. If you also want RUBISE to message more of your household, choose
   **Escalation targets**: people (each on every phone assigned to them), groups
   or single devices. You can leave this empty; the event is still sent.
5. Choose a **Severity**.
6. Test the automation with your own number before you rely on it.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/notification-escalation-dark.webp">
  <img src="../images/manual/notification-escalation-light.webp" width="450" alt="Alarm escalation set to contact Teresa Costa with Emergency severity if the alarm is still triggered after 600 seconds.">
</picture>

There are separate settings for **Alarm escalation** and **SOS / Duress
escalation**. Disarming, or clearing the incident, stops it. **Stop when
acknowledged** also stops it on acknowledgement. For SOS, the **Acknowledgement
stops escalation** switch in [SOS / Duress](sos.md) does the same; either one
is enough. If one recipient fails, the
others still get their message.

**Auto-reset after timeout** in [Modes](modes.md) also ends the alarm and its
escalation. If a mode resets before the escalation delay ends, the alarm never
escalates; the Alarm escalation card names those modes. Use a shorter delay, or
turn auto-reset off.

### Buttons on phone notifications

**Actionable** is off by default. When on, notifications can carry buttons:

- **Alarm triggered actions**: **Show Disarm with PIN**, **Silence siren** (the
  alarm stays triggered but sirens go quiet) and **Mark false alarm** (disarms
  and records it as a false alarm). **Show actions on alarm reminders** adds
  them to reminders too.
- **Entry delay actions**: **Show Disarm with PIN** on the entry-delay warning,
  so you can disarm before the alarm goes off.
- **SOS / Duress actions**: **Acknowledge**, **Clear** and open. Clear keeps
  its own protection.
- **Action result confirmations**: a message back confirming the button
  worked.

How a button is approved:

- **RUBISE PIN**: the button asks for a RUBISE PIN. Wrong PINs count toward
  lockout.
- **Secure device approval**: a personal phone assigned to one RUBISE user
  approves with its own unlock, such as fingerprint, face or device PIN.
  Shared panels and notification-only devices can't approve. Set up the
  phone-to-user link on the phone's **RUBISE App** card in Devices →
  Notification Devices, or for the Companion app in
  [Credentials](credentials.md#let-a-phone-approve-notification-buttons).

Each button works once, and only for the alarm or incident it was sent for.
Pressing a button on an old notification is checked against the alarm's state
*now*. Removing the phone or disabling its user cancels pending buttons. Test
the buttons on each phone before relying on them.

**Actionable notification display mode** decides whether each update (entry
delay, triggered, reminder) adds a new notification or replaces the last one.
**Compatibility mode** is the default. **Replace per incident** keeps one
notification per alarm. **Clear then replace** is for Android phones where
replacing doesn't work well.

### Change the wording

In **Message Editor**, choose an event and edit the title and message for a
language (**Language templates**), or for one device (**Device templates**).
Placeholders such as `{sensor_name}`, `{zone_name}`, `{armed_mode}` and
`{time}` are filled in when the message is sent; **Available placeholders**
lists them. **Preview** shows the result before you save.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/notification-editor-dark.webp">
  <img src="../images/manual/notification-editor-light.webp" width="480" alt="The Message Editor for Alarm Triggered, with the delivery behavior above the title and the message, which uses the sensor and mode_label placeholders.">
</picture>

- **Fallback order**: a device's wording wins over the language's, which wins
  over the built-in text. A broken template falls back to the built-in text. It
  never stops a message.
- Some events have a plain entry and more specific ones: **Alarm armed** and
  one per mode, or **Alarm triggered** and the version **with actions** that
  phones with buttons get. A specific entry without a text of its own uses the
  text you wrote for the plain one.
- **Template warning**s point out a missing recommended placeholder or an
  emergency message that isn't clear enough.
- **State labels** change how alarm states are written in messages.
- **Delivery behavior** sets how one event is delivered (silent, vibrate,
  sound, volume override), separately from the wording. **Use event default**
  keeps RUBISE's recommendation.
- **RUBISE app phones** show your title, message and button labels as written.
  Delivery behavior applies only partly: alarm, SOS and duress always use the
  alarm channel, severity chooses critical or emergency, and duress stays
  silent. Sound, vibration and volume override are for Companion app phones.
  Over cloud delivery, a RUBISE phone shows up to 128 bytes of title, 512 bytes
  of message and 40 characters per button label; the editor warns when the
  text is longer. When a phone hides alert details on the lock screen, the app
  shows its own generic text there.
- **Spoken alerts that must not say names** use your wording only when it has
  no person, sensor or zone placeholders.
- **Send test** uses the event's normal severity, and for a RUBISE phone shows
  how the app will display it.
- **Reset** brings back the built-in text.

### Check what was sent

**History** lists each attempt per device. It is kept for 1–7 days (7 by
default).

| Result | Meaning |
| --- | --- |
| **Accepted** | Home Assistant accepted the message. It doesn't prove the phone showed it. |
| **Failed** | RUBISE couldn't hand the message to Home Assistant. |
| **Skipped** | RUBISE didn't send it on purpose. For example: the device is disabled, the group is empty, or the person is marked Absent. |
| **Pending** | Not finished yet. |
| **Interrupted** | Home Assistant restarted before the result was known. |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/notifications-history-dark.webp">
  <img src="../images/manual/notifications-history-light.webp" width="760" alt="Notifications, History: retention of 7 days, the receipt timeout, Retry and Clear notification history, the last 24 hours with 4 Accepted and none failed, and filters by time, device, group, result and category.">
</picture>

Home Assistant Companion App phones can also confirm receipt. History then
shows that the app confirmed it. That still doesn't prove a person read it.
Open an entry for its details. Message previews in History are off by default.

## Kinds of recipient

| Kind | Notes |
| --- | --- |
| **RUBISE App** | The RUBISE phone app. Full alarm alerts, buttons, and receipts. |
| **Home Assistant Companion App** | Full mobile alerts and buttons, with receipts. |
| **HTML5 push** | Browser notifications through Home Assistant. |
| **Notify entity** or **notify service** | Basic title and message through any Home Assistant notify integration. |
| **Event Output** | Fires a Home Assistant event for your own automation to deliver. A "sent" result only means the event fired. |

New recipients start disabled, so nothing is routed to them by accident. Enable
a recipient before testing it or adding it to rules.

### Fix a browser (HTML5) target

A new Home Assistant notify entity shows the HA state `unknown` until it first
sends. RUBISE treats that initial state as targetable. Newly discovered RUBISE
targets are disabled by default as a routing safety measure. Enable the
browser target before you test it.

When a browser target shows **Needs attention**:

1. Open Home Assistant in that browser and allow notifications. Register it
   for HTML5 push in Home Assistant.
2. In Devices → Notification Devices, open the target and choose **Repair**,
   then **I registered this browser**.
3. Reload the HTML5 integration when offered, then recheck.
4. If Home Assistant created a new entity, choose it as the replacement.
   RUBISE keeps the stable RUBISE target, so your groups and rules keep
   working.
5. Send a test. The result says whether the browser confirmed it. If it says
   that Home Assistant's push provider accepted the test but no confirmation
   came within 3 seconds, the push left Home Assistant and the browser didn't
   answer. In both cases, check on the device that the notification
   physically appeared.

During an alarm or SOS, each new browser alert replaces the previous one. The
last one closes when the alarm or SOS ends.

RUBISE never reads or exports browser push secrets, endpoints or
encryption keys. On Home Assistant 2026.8 and later, RUBISE reads browser
callbacks from the HTML5 event entity. It does not subscribe to the deprecated
`html5_notification` events.

Behind a reverse proxy, browser push needs HTTPS. It also needs
`/api/websocket`, `/api/notify.html5` and `/api/notify.html5/callback` to
pass through without caching.

### Remove or restore a recipient

**Remove from RUBISE** in Devices → Notification Devices first shows what
depends on the recipient. Removing it disables it and takes it out of groups
and rules. It does not delete anything in Home Assistant. A Sensor Alert left
with no recipient is suspended until you choose another.

**Removed devices** keeps removed recipients. **Restore** brings one back
disabled and re-attaches it where nothing has changed meanwhile. Button
permissions and trusted SOS-clear access must be granted again by hand.

## Technical details

- **Defaults:** notifications are off on a new install. A new device alerts
  in **Vibrate** mode; by severity, Info is silent, Warning vibrates and
  Critical / Emergency make a sound. Volume override applies to Emergency
  only. Reminders are off by default.
- **Reminder timing:** with **Use trigger timeout as cooldown** on (the
  default), the wait is the armed mode's trigger timeout (300 s by default).
  Otherwise the delay is 10–3,600 s (default 300).
- **What phones receive** (Companion app notify data):

  | Mode | Android | iOS |
  | --- | --- | --- |
  | Silent | channel `rubise_silent`, low importance | `interruption-level: passive` |
  | Vibrate | channel `rubise_vibrate`, low importance, vibration `0, 400, 200, 400` | `active` |
  | Sound | channel `default`, high priority | `time-sensitive` for Critical / Emergency |
  | Volume override | `channel: alarm_stream`, `ttl: 0` | critical sound, volume 1.0 |

  A third override profile, **Critical notification**, picks the right one
  for the device's platform and does nothing on an unknown platform. Each
  device has a platform setting (auto, Android, iOS, unknown) that decides
  this.
- **Escalation:**
  - **Fire Home Assistant event** is on by default, as
    `rubise_home_alarm_alarm_escalated` or `rubise_home_alarm_sos_escalated`.
    Event names may use only letters, digits and `_`, and can't start with a
    digit.
  - Event fields: `source`, `incident_id`, `alarm_state`, `profile`,
    `behavior`, `started_at`, `escalated_at`, `delay_seconds`,
    `repeat_index`, `targeted_devices`, and `is_test` for tests. See
    [Events](../reference/events.md#rubise_home_alarm_alarm_escalated).
  - Default severity Emergency; delay 60–86,400 s.
  - It can repeat: a repeat interval of at least 60 s (default 600) and a
    maximum number of repeats (0–1,000, 0 = no limit). The first message
    doesn't count: 1 means two messages in total.
  - Escalation can be on without targets if the event is on.
  - A failed recipient is retried every 60 s, up to 3 times. This includes a
    notify service that hasn't loaded yet.
- **History** keeps up to 10,000 records. A delivery counts as unconfirmed
  after 15 minutes without a receipt (5–60).
- **Event Output** fires `home_alarm_notification` by default, with a
  payload preset of standard, compact, full_safe or legacy
  (`schema_version: 1`).

## Help

**Notifications → Help** is the full guide. Each sub-tab has a link that opens
it at the matching topic. Your unsaved changes stay as they are while you read.

## Related

- [Devices](devices.md): add and configure recipients.
- [Sensor Alerts](sensor-alerts.md) and [SOS / Duress](sos.md): their own
  recipients.
- [Troubleshooting](../troubleshooting.md#an-alert-doesnt-arrive)
