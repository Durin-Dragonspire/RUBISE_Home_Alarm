# FAQ

Short answers to the questions people ask most, with links to the pages that
have the details. Alarm words are explained in the [glossary](glossary.md).

## Getting started

**What is RUBISE?**
It's a home alarm that runs inside Home Assistant. It watches the door, window
and motion sensors you give it. If someone gets in while the alarm is on, it
alerts your phones, and it can sound sirens or switch on lights. See
[How an alarm works](manual.md#how-an-alarm-works).

**Do I need special hardware?**
No. RUBISE uses sensors Home Assistant already knows. A siren, keypad or tag
reader is optional. A door contact is the best first sensor.

**I'm new. What should I set up first?**
Start with one door sensor, one mode (Away), your own PIN and alerts on one
phone. Test that, then add the rest. The [manual](manual.md#getting-started)
has the steps.

**What's the difference between a Home Assistant admin and a RUBISE admin?**
A Home Assistant administrator can change anything in Home Assistant,
including RUBISE's settings. A RUBISE **Admin** is a person in
[Users](panels/users.md) whose PIN approves sensitive alarm changes. They're
often the same person, but they don't have to be. See
[Safety and security](safety-and-security.md#who-can-control-the-alarm).

**Does RUBISE work without internet?**
Yes. RUBISE runs inside your Home Assistant, so sensors, arming and local
sirens keep working without internet. Alerts to phones away from home need
a way to reach them: remote access to Home Assistant, or the app's Backup
delivery.

**What do I need to run RUBISE?**
Home Assistant, an administrator account and at least one sensor Home
Assistant can already see. The phone app is optional: the panel, the Smart
Alarm Card and Home Assistant's own alarm controls all work without it. See
[Getting started](manual.md#getting-started).

**Can I run more than one RUBISE alarm in one Home Assistant?**
No. RUBISE allows one instance per Home Assistant. Use zones and modes to
cover different parts of the home.

**Is there a default admin PIN?**
No. You choose a 6–12 digit administrator PIN when you add the integration.
The emergency PINs do have defaults (Duress `000000`, SOS `111111`); change
them before you turn them on. See [SOS / Duress](panels/sos.md).

**I forgot my app password, or can't sign in to the app. Can I reset my
account?**
Yes. A Home Assistant administrator opens [Users](panels/users.md), selects
**Reset password** on the profile and gets a one-time setup code. No alarm PIN
is needed, unless Configuration Lock is on. Enter the code on the app's profile sign-in screen within 15
minutes and choose a new password. The code is shown only once. Issuing it signs the
profile out on every phone straight away, not when the new password is set.
Enter it on a Personal or Notification Only device; an Alarm Panel tablet
can't use it.

**I forgot my admin PIN. What can I do?**
Another admin can set a new one with **Manage PIN** in
[Users](panels/users.md). Changing a PIN always needs an admin PIN, and there
is no master PIN, so keep yours somewhere safe or keep a second admin.

**Which sensors work?**
Anything Home Assistant shows as an entity (Zigbee, Z-Wave, Wi-Fi and
others), plus MQTT topics, 433 MHz sensors through an RF Bridge and ESPHome
devices. See [Sensors](panels/sensors.md) and [Devices](panels/devices.md).

## Arming and disarming

**What is the difference between Home, Away, Night and Vacation?**
Each mode watches a different set of zones with its own delays. By default,
Home leaves interior motion off and triggers instantly; Away watches every zone
with a 60-second exit and entry delay. Night and Vacation start turned off.
See [Modes](panels/modes.md).

**Can a sensor be in more than one zone?**
Yes. A sensor protects in a mode if any of its zones is watched in that mode.
See [Zones](panels/zones.md).

**What happens if I arm with a window open?**
The Smart Alarm Card can ask you to confirm first. Once armed, the open sensor
is either bypassed until it closes, or treated as an opening. See
[Modes → Open doors and windows](panels/modes.md#open-doors-and-windows).

**Do I need a PIN to arm?**
From Home Assistant's own alarm controls, HomeKit and Google Home: not by
default, but disarming needs one. **System → Activity & Saving → External
Platforms** can require a PIN for arming too. See
[HomeKit and Google Home](homekit-google.md).

**I typed the wrong PIN a few times and now nothing works.** You've hit the PIN
lockout, which covers every keypad, phone and dashboard at once. By default it
starts after 5 wrong PINs, lasts 30 seconds and doubles each time. Wait for it
to end, or use an admin PIN, which still works. See [Users → Set the PIN
lockout](panels/users.md#set-the-pin-lockout).

**Can a tag or fingerprint disarm?**
Yes, if the reader and the credential allow it. A credential can never do more
than its owner's role allows: a Guest can only arm. See
[Credentials](panels/credentials.md).

**How do I give a cleaner or visitor access for a few hours?**
Add them as a temporary guest in [Users](panels/users.md#give-a-visitor-temporary-access).
Their PIN only works between the start and end you set.

**Someone is away for a week. How do I stop their alerts?**
Mark them **Absent** in [Users](panels/users.md#mark-someone-as-absent) or in
the [app](https://rubise.eu/app/). They get no alarm alerts until
the date you pick, but SOS still reaches them.

**Can the alarm arm itself when everyone leaves?**
Yes. Phone Departure can arm when the selected people have left home, and
Recipes can arm on a schedule. See [Recipes](panels/recipes.md) and
[Privacy → Phone Departure Arming](privacy.md#phone-departure-arming).

**The alarm went off. What should I do?**
Check the alert to see which sensor and zone started it. If it's a false
alarm, disarm with your PIN, tag or the app; that ends the alarm. To see what happened, open [History](panels/history.md).

## Alerts

**My phone didn't get an alert. Where do I start?**
Check that the phone is enabled in **Devices → Notification Devices** and
selected in a rule under **Notifications → Rules**. Then run **Settings →
Phone readiness → Run readiness check** in the app. See
[Troubleshooting → An alert doesn't arrive](troubleshooting.md#an-alert-doesnt-arrive).

**Can I get alerts when my phone isn't on the home network?**
Yes, if the phone can reach Home Assistant remotely. If it can't, the app's
optional **Backup delivery** can send encrypted alerts through RUBISE's cloud
service. It is off until you turn it on.

**Can I get those alerts without RUBISE's cloud?**
Yes, on Android. Use your own Firebase project, or UnifiedPush with ntfy, which
needs no Google service. [RUBISE Push Services](https://github.com/Durin-Dragonspire/RUBISE-Push-Services)
has step-by-step guides for both. Each phone chooses its own service.

**Can I send alerts somewhere RUBISE doesn't support, such as SMS?**
Yes. Add an **Event Output** recipient and forward the event with your own
automation. See [Use RUBISE in automations](automations.md).

**How do I get a message when a window is left open or a leak is detected,
without arming?**
Use [Sensor Alerts](panels/sensor-alerts.md).

## Emergencies

**What is a duress PIN?**
A PIN you enter when someone forces you to disarm. The alarm disarms as
normal, but a silent alert goes to your emergency contacts. See
[SOS / Duress](panels/sos.md).

**Does disarming end an SOS?**
No. An SOS or duress incident is separate from the alarm. Acknowledge or
clear it in [SOS / Duress](panels/sos.md), or under **Active incidents** in
the app.

**Is RUBISE a monitored alarm service?**
No. There is no monitoring center behind it, and it isn't certified for life
safety. Use certified smoke, CO and fire alarms where they're required. See
[Safety and security](safety-and-security.md).

## Devices and integrations

**Does RUBISE work with Apple Home or Google Home?**
Yes, through Home Assistant's own HomeKit Bridge and Google Assistant
integrations. See [HomeKit and Google Home](homekit-google.md).

**Can I build my own keypad or fingerprint reader?**
Yes. ESPHome Manager's YAML Builder writes a working ESPHome file for keypads,
tag and fingerprint readers, status displays and 433 MHz receivers. Treat it as
a starting point: adapt it to your hardware, or write your own. Any ESPHome
device that speaks ESPHome Manager's services is set up the same way. See
[ESPHome Manager](panels/esphome.md).

**Can I use a tablet on the wall as a keypad?**
Yes. Install the RUBISE app on it and give it the **Alarm Panel** role. People
then arm and disarm with their own PIN or tag, and it can play a local siren.
See [the app guide](https://rubise.eu/app/).

**Can I arm from my phone's home screen?**
Yes, with the app's widgets. See [Widgets](https://rubise.eu/app/).

**Can I use RUBISE in my own automations?**
Yes. The alarm is a normal `alarm_control_panel` entity, and RUBISE fires
events you can trigger on. See [Use RUBISE in automations](automations.md).

## Settings and data

**How do I stop someone changing the settings from a wall tablet?**
Turn on **Configuration Lock** in System. Every change then needs an admin PIN
or the optional Config Lock password.
See [System → Configuration Lock](panels/system.md#configuration-lock).

**How do I back up my alarm?**
Use **System → Backup / Restore** and keep the file somewhere safe. It
contains your users and settings. See
[System → Backup / Restore](panels/system.md#backup--restore).

**There are too many tabs. Can I hide some?**
Yes. **System → Panel tabs** hides tabs you don't use. Their settings keep
working.

**How long is history kept?**
Sensor activity starts at 30 days; security history is kept until you clean
it up. You can change both. See [History](panels/history.md).

**Does RUBISE send my data anywhere?**
Only what you set up: notify services you choose, and Backup delivery if you
turn it on. Phone Departure uses Home Assistant's own presence states, and
RUBISE doesn't store coordinates unless you turn that on.
See [Privacy](privacy.md).
