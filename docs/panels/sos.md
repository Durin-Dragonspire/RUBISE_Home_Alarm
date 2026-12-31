# SOS / Duress

With SOS / Duress you can call for help openly or in secret, including when
someone is forcing you to switch the alarm off.

It works separately from normal arming. When someone uses it, RUBISE opens an
emergency **incident**, tells the contacts you chose and, if you want, sounds or
triggers the alarm. Set up only the emergency triggers you intend to use, and
warn your contacts before you test them.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/tab-sos-duress-dark.webp">
  <img src="../images/manual/tab-sos-duress-light.webp" width="760" alt="The SOS / Duress tab with the current incident status, who gets told, the panic button source, and the testing sections.">
</picture>

## Turn it on

**Enable SOS / Duress** is the main switch. While it's off, emergency PINs,
sources, card buttons and keypads can't create incidents.

## Duress and SOS

- **Duress** is for when someone is forcing you to use the alarm. You enter
  the **Duress PIN** instead of your normal PIN. With the default **Silent
  duress** behavior the alarm really disarms and looks normal, while your
  contacts are told.
- **SOS** is an open call for help: a panic button, the **SOS PIN**, a button
  or gesture on the Smart Alarm Card, or a keypad.

For example, a burglar forces you to disarm and you type the duress PIN. The
alarm switches off as usual, and your partner's phone gets an emergency message.

## Behaviors

Choose a behavior for Duress and one for SOS:

| Behavior | What happens |
| --- | --- |
| **Silent duress** | The alarm appears to disarm normally, and a hidden incident is created. Your contacts are told. |
| **Loud panic** | A visible incident is created. It doesn't start a siren by itself: add a reaction for **SOS / Duress Triggered** in [Recipes](recipes.md). |
| **Incident only** | An incident is created and contacts are told. The alarm state doesn't change. |
| **Trigger alarm** | An incident is created, and the alarm triggers as for any break-in. Normal alarm reactions and alarm notifications run too. |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/sos-behavior-dark.webp">
  <img src="../images/manual/sos-behavior-light.webp" width="450" alt="The Behavior card, with Silent duress for the duress PIN, and Loud panic for SOS.">
</picture>

## PINs

| PIN | Use | Default |
| --- | --- | --- |
| **Duress PIN** | Starts a duress incident. | `000000` |
| **SOS PIN** | Starts an SOS incident. | `111111` |
| **SOS incident control PIN** | Optional. Acknowledges or clears an incident from a keypad. It doesn't start one. | Off |

> [!WARNING]
> Change the default PINs before real use. They are the same on every RUBISE
> installation.

RUBISE won't enable a default PIN with a behavior that disarms the alarm. For
other behaviors, keeping a default needs explicit confirmation, for testing
only. SOS PINs need at least 6 digits. Don't reuse any normal user's PIN.

The page shows which PINs are still the default. If you set a PIN while
**Enable SOS / Duress** is off, a warning reminds you that it doesn't do
anything yet.

A valid emergency PIN doesn't count as a failed PIN attempt.

On a keypad, use an emergency PIN as you would your own: type it, then press
**Disarm**.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/sos-pins-dark.webp">
  <img src="../images/manual/sos-pins-light.webp" width="450" alt="The PIN settings card, with a switch and a Set button for the duress PIN and for the SOS PIN.">
</picture>

## Incidents

An incident is the record of an emergency, kept separately from the alarm
state. There can be an open duress incident while the alarm shows Disarmed. An
incident is **Active**, **Acknowledged** or **Cleared**.

- **Acknowledge** records that someone has seen it. It can stop reminders,
  but the incident is still open.
- **Clear** ends the incident, stops its reminders and records who cleared
  it. By default only an administrator can clear (**Require administrator to
  clear**).

A normal PIN entered at a physical panel (a registered ESPHome keypad or an
approved shared wall panel) also ends an incident, even if the alarm is already
disarmed. Disarming any other way, such as from a phone or the card, doesn't.
Pressing SOS again while an incident is open updates the same incident, and
escalates again if its escalation had already finished. Don't clear an
incident just to stop the messages: make sure the emergency is over first.

### Acknowledgement behavior

| Setting | Default | Meaning |
| --- | --- | --- |
| **Acknowledgement stops repeat reminders** | On | After someone acknowledges, reminders stop. The incident stays open. |
| **Acknowledgement stops escalation** | Off | Leave off unless an acknowledgement is enough for your household. The SOS escalation's **Stop when acknowledged** switch in [Notifications](notifications.md#escalation) does the same; either one is enough. |
| **Send acknowledgement confirmation** | On | Tells the phone that acknowledged that it worked. A failed acknowledgement is always reported. |
| **Require PIN to acknowledge** | Off | Acknowledging from the panel needs an admin PIN or the incident control PIN. |

**Recent incidents** is a review list. Hiding entries there doesn't delete
History or audit records.

## Common tasks

### Check the Emergency readiness list

**Emergency readiness** is a checklist. Every line should be green:

- SOS / Duress enabled;
- Duress PIN and SOS PIN ready, and not still the default;
- notifications available, and SOS / Duress targets selected;
- a test sent recently;
- repeat reminders on;
- clearing protected by an admin PIN;
- emergency sources configured, if you use them.

### Set up with the guide

Select **Guided setup**. It has four steps:

1. **How it starts**: the PINs and sources you will use.
2. **What it does**: the behavior.
3. **Who is told**: the recipients.
4. **Safe test**: **Send test** sends a labelled test notice to the recipients
   without creating an incident. **Check receipts** shows **Sent**,
   **Received**, **Not confirmed** or **Not received** for each phone.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/sos-guided-dark.webp">
  <img src="../images/manual/sos-guided-light.webp" width="480" alt="Step 1 of the SOS guided setup, How it starts: switches for SOS, the SOS PIN and the duress PIN, and a button to add an emergency source.">
</picture>

Start with one trigger and one trusted recipient, then add more.

### Check who is told

**Who gets told** lists the recipients for each way an emergency can start.
**Check who is told** previews it, including changes you haven't saved yet.
Fix an empty list or a failed check before relying on that method.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/sos-who-dark.webp">
  <img src="../images/manual/sos-who-light.webp" width="760" alt="Who gets told, listing the phones that a duress PIN and a bedside panic button would reach, and who is told later if nobody clears it.">
</picture>

Choose **People to notify** first. Each person is told on every phone assigned
to them in [Users](users.md), and a phone that has both the RUBISE app and the
Companion app is told once, through the RUBISE app. Each phone is shown with
its app and status. A person with no phone is flagged, so you can assign one.
**More targets** holds notification groups and single phones, for setups that
don't go by person; it opens on its own when either is already in use. See
[Notifications](notifications.md). SOS alerts still reach people marked Absent.

### Add an emergency source

**Emergency sources** turns a sensor into a panic input, such as a panic
button or a hidden switch. The sensor must already be a managed sensor in
[Sensors](sensors.md).

- **Emergency-only source**: only starts incidents. It leaves normal alarm
  zones.
- **Also alarm sensor**: starts incidents and still protects its zone.

Use emergency-only for dedicated panic buttons.

### Run a full test

1. Tell every recipient that you are testing.
2. Send the safe test from **Guided setup** and confirm it arrived.
3. Run an **Incident only** test. Check that the incident goes from Active to
   Acknowledged to Cleared, and that reminders stop.
4. Only then test Silent duress, Loud panic or Trigger alarm, with a way to
   disarm at hand. Trigger alarm also runs your normal alarm reactions.
5. Review History and the Configuration Audit Log.

## Reminders and escalation

Under **Notifications and escalation**, incident reminders can be off, repeat
until acknowledged, or repeat until cleared. The default interval is five
minutes, and the minimum is 30 seconds. Escalation, off by default, is
the last resort if the incident is still open after a delay: it can notify more
of the household, or start
[your own automation](../automations.md#reach-people-when-nobody-answers) to
contact people outside it. Clearing always
stops escalation. Acknowledging stops it only if you choose that.

## Delivery to phones

SOS / Duress uses the normal notification system, so each phone's language
applies. On Companion app phones, sound, vibration and **Volume override** also
apply; Volume override is set per device in [Devices](devices.md) →
Notification Devices. RUBISE app phones always use the alarm channel for SOS
and duress, with the alarm sound set in the app; duress stays silent. **Testing and
delivery preview** shows how each device would receive the alert.

### Make a phone ring

A duress alert and its reminders arrive without sound or vibration on every phone,
even one set to **Sound**. A phone in the same room then doesn't give you away. But
a person far away may not notice the alert for a while.

If you have somebody who is usually elsewhere, this Home Assistant automation makes
their phone ring as well. It's for the Companion app on Android:

```yaml
triggers:
  - trigger: event
    event_type: home_alarm_sos_triggered
conditions:
  - "{{ not trigger.event.data.is_test | default(false) }}"
actions:
  - action: notify.mobile_app_partner_phone
    data:
      title: "Help needed at home"
      message: "Call me first. If I don't answer, call the police."
      data:
        ttl: 0
        priority: high
        channel: alarm_stream
```

It rings for an ordinary SOS too, because outside RUBISE the two look the same.
Never use it for a phone that could be near you: the sound would give you away.

## Keypads and hardware

ESPHome keypads and other managed panels can start SOS or duress. The keypad
sends the request, and RUBISE works out who it is, creates the incident and
sends the messages. Give SOS, duress, acknowledge and clear their own buttons,
and use a deliberate hold so nothing starts by accident. Check what happens if
the keypad is offline or a button is pressed twice.

## Privacy

- **Keep automations quiet during duress** stops sound-making actions while a
  silent duress is active. Leave it on if you need silence. **RUBISE cannot
  tell if these steps make sound** lists automation steps it can't classify:
  check each and remove any that drives a siren or speaker.
- Outside RUBISE, a duress incident looks like an ordinary silent SOS. That
  covers Home Assistant events, MQTT and ESPHome panels. Its end looks like an
  ordinary SOS clear.
- **Include duress details in events** is off by default. Turn it on only for
  private monitoring. Anything that can read Home Assistant events or MQTT
  would then see that duress was used.
- PINs never appear in notifications, history, events or logs.
- **Home Assistant events**: incidents also fire events you can use in your own
  automations. **Show event names** lists them; see
  [Events](../reference/events.md).

## On the Smart Alarm Card

- Visible SOS incidents are shown by default.
- Duress incidents are hidden by default. Even when turned on, only Home
  Assistant administrators see them.
- **Acknowledge** and **Clear** appear when the user may use them.
- The visible SOS button and the hidden gestures are off by default. When on,
  they need a hold of three seconds by default.

Test each gesture on every phone and tablet that shows the card. Make sure it
is hard to trigger by accident.

## Mistakes to avoid

- Don't keep an easy default PIN outside a test.
- Don't send duress alerts to shared or visible screens, such as a kitchen
  tablet. RUBISE already leaves out devices set up as an **Alarm Panel** in
  its phone app.
- Don't use an ordinary motion sensor as a panic button.
- Don't let a single accidental tap start an emergency.
- Don't assume an acknowledged incident is safe, or that a delivered message
  was read.
- Don't build automations that clear incidents by themselves.

## Technical details

- **Defaults:** duress behavior **Silent duress**; SOS behavior **Loud
  panic**; reminders repeat until the incident is cleared, every 300 s
  (30–86,400); severity Emergency; escalation after 600 s (60–86,400); keep
  automations quiet during duress on. Incident history is kept 90 days, and
  Recent incidents shows the last 14 days. Escalation can't be turned on
  without targets.
- **Incident control PIN:** once you turn it on, it starts as `222222`;
  change it.
- **Lockout:** emergency PINs still work during a PIN lockout by default.
  After 3 wrong PINs in the same lockout, every PIN is blocked until it ends.
- **Who is told about duress:** the phone or notification target that
  entered the duress PIN is deliberately *not* alerted, so the attacker
  doesn't see it. Devices with the **Alarm Panel** role in the RUBISE app are
  never alerted either, because anyone in the house can see them; choose
  somebody's own phone as well. If the source can't be tied to a device (a browser, a Home
  Assistant service call), everyone is still told, silently. Duress alerts
  never use Android's alarm sound.
- **Events:** a trigger fires `home_alarm_sos_triggered` and
  `rubise_home_alarm_sos_incident_created`, with `trigger_type`,
  `trigger_source`, `behavior`, `profile`, `alarm_state_before`,
  `alarm_state_after`, `incident_id` and `ts` (plus `entity_id` or
  `sensor_id` where relevant); duress details are filtered out. Escalation
  fires `rubise_home_alarm_sos_escalated`. See [Events](../reference/events.md).
- **After a restart:** a pending escalation carries on without restarting its
  delay. One that is already due waits up to 3 minutes for Home Assistant to
  finish starting, then sends.

## Help

**Help** beside the incident status opens the full SOS / Duress guide, with a
setup tutorial, a testing tutorial and troubleshooting. It never shows your
PINs. For phone delivery, see Notifications → Help.

## Related

- [Notifications](notifications.md): recipients, severity and escalation.
- [Alarm Card](alarm-card.md): SOS button and gestures.
- [Events](../reference/events.md): SOS events for automations.
