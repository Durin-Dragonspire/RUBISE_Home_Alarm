# Glossary

The words RUBISE and these guides use, and what they mean. A word in **bold**
inside an explanation has its own entry.

## The alarm

**Alarm.** What you arm and disarm. In Home Assistant it appears as one entity,
`alarm_control_panel.home_alarm`.

**Arm.** Switch the alarm on, so that **sensors** can set it off.

**Disarm.** Switch the alarm off. Sensors are then only recorded. Disarming
normally needs a **PIN** or another allowed **credential**.

**Arm mode** (or just **mode**). A saved way of arming. RUBISE has five: Home,
Away, Night, Vacation and Custom bypass. Night, Vacation and Custom bypass
start turned off; turn them on in **Modes**. You can rename a mode, so your
buttons may say something else, such as "Perimeter only". Each mode decides which **zones**
are watched and how much time you get to leave and to come back in. Example:
Home watches the doors while you're inside; Away also watches the rooms.

**State.** What the alarm is doing right now: Disarmed, Arming, Armed (in a
mode), Pending or Triggered.

**Arming.** The alarm has been told to arm and is counting down the **exit
delay**.

**Pending.** A protected door opened while armed. The **entry delay** is
counting down. Disarm now, or the alarm triggers.

**Triggered.** The alarm has gone off. Sirens, lights and alerts that you set
up now run.

**Exit delay.** Seconds you get to leave after arming, before the alarm starts
watching.

**Entry delay.** Seconds you get to disarm after opening a protected door,
before the alarm triggers.

**Instant.** No entry delay: the alarm triggers as soon as the sensor reports.
Typical for windows, which nobody uses to come home.

**Trigger timeout.** How long the alarm stays Triggered (300 seconds by
default). What happens then depends on **Auto-reset after timeout**: off
(the default), the alarm stays triggered until someone disarms, and
reminders may start; on, it re-arms in the mode it was in. It never disarms
by itself. Set both per mode in **Modes → Timing**.

**Ready.** The alarm can be armed now. It doesn't mean that your sensors and
alerts have been tested.

**Bypass.** Ignore one sensor for now, usually because it's open when you arm.
A bypassed sensor starts protecting again once it closes.

## Sensors and zones

**Sensor.** Anything that tells RUBISE something happened: a door contact, a
motion detector, a window contact, a leak sensor, a camera detection. In
RUBISE a sensor is a "managed sensor": one entry with a name, a type and a
**binding**.

**Binding.** The link between a RUBISE sensor and the real device or signal it
listens to, such as a Home Assistant **entity**, an **MQTT** topic or a
**433 MHz** code.

**Active / open.** The sensor is reporting: the door is open, motion is seen,
water is detected. **Inactive / closed** is the opposite.

**Unavailable.** RUBISE can't tell what the sensor is doing (dead battery, out
of range, device offline). It doesn't count as open or closed.

**Zone.** A named group of sensors, such as Entrance, Perimeter (windows) or
Interior (rooms). Modes switch whole zones on and off. One sensor can be in
several zones.

**Unassigned.** A sensor that isn't in any zone yet. Modes still watch these by
default, using the mode's own delay, so a new sensor isn't ignored. It's still
better to put every sensor in a zone, so you decide when it protects.

**Always on zone** (24-hour zone). A zone that triggers the alarm in every
state, even Disarmed. For tamper switches, or a gas or smoke sensor that
must sound the siren. (Panic buttons belong in **SOS / Duress**: a sensor of
type Remote / Button never triggers the alarm by itself.) A disabled sensor
never triggers, even in an Always on zone.

**Alert-only.** A sensor that can send you a message but can never trigger the
alarm. For leak, smoke or freezer sensors.

**Sensor exception.** A sensor you've told one mode to ignore, set in
**Modes**. Example: Night watches the hallway motion zone, except the motion
sensor outside the children's bedroom.

## People and access

**User / profile.** A person in RUBISE, with a name, a **role** and a PIN.

**Role.** What a person may do. **Admin**: everything, including settings.
**User**: arm and disarm. **Guest**: arm only.

**PIN.** A number code that proves who you are. Each person has their own.

**Admin PIN.** The PIN of an Admin. Needed to change important settings. In the
app, an administrator's app password works in its place.

**PIN lockout.** After too many wrong PINs, every keypad, phone and dashboard
refuses PINs for a while. It stops people guessing.

**Credential.** Anything other than a PIN that identifies a person: an RFID
tag or card, an NFC tag, a fingerprint.

**Reader.** The device that reads a credential: an RFID reader, a fingerprint
sensor, a phone reading NFC.

**Temporary guest.** A profile that only works between a start and end time,
for a cleaner or a visitor.

**Absent.** A person marked as away for a while (on a trip, for example). They
get no alarm alerts until they're back, but SOS still reaches them. They can
still arm and disarm.

**Home Assistant administrator.** A person who is an administrator in Home
Assistant itself. This is not the same as a RUBISE Admin. HA administrators can
open the RUBISE panel.

## Emergencies

**SOS.** A call for help: a panic button, a special PIN or a button in the app.

**Duress.** Someone is forcing you to disarm. You enter the **duress PIN**
instead of your own. The alarm looks as if it disarmed normally, but your
emergency contacts get a silent alert.

**Incident.** The record RUBISE opens when an SOS or duress happens. It stays
open until someone clears it.

## Alerts

**Notification.** A message RUBISE sends: a phone alert, a browser
notification, a message through another service.

**Notification device / target / recipient.** Where a notification goes: a
phone with the RUBISE app, the Home Assistant Companion App, a browser, a
notify service.

**Group.** A named set of notification devices, such as "Owners".

**Rule.** For one alarm event (such as "Alarm triggered"), which groups or
devices get a message.

**Escalation.** The last resort if the alarm stays triggered or an SOS stays
open. It starts your own automation, which can contact people outside the
household, and it can message more of the household.

**Sensor Alert.** A message about a sensor that doesn't need the alarm to be
armed: "the garage door opened", "water detected". It reacts when a sensor
*becomes* active. For "open for 10 minutes", make a Home Assistant helper
that turns on after 10 minutes; see [Sensor Alerts](panels/sensor-alerts.md).

**Severity.** How important a message is: from information up to emergency.
Phones can sound differently per severity.

**Cooldown.** A quiet period after a message, so a busy sensor doesn't send
dozens of messages in a row.

**Reminder.** A repeat message while the alarm stays triggered or an SOS stays
open, until someone deals with it.

**Notify service.** Home Assistant's built-in way to send a message, such as
`notify.mobile_app_anas_phone`, a chat app or an email. RUBISE can send to
any of them.

**Companion app.** Home Assistant's own phone app. It can receive RUBISE
alerts too, but the RUBISE app adds alarm controls, full-screen alarm alerts and
widgets.

**Event Output.** A recipient that, instead of sending a message, fires a Home
Assistant event, so your own automation can forward it anywhere, such as an
SMS gateway.

## Automation

**Recipe.** A ready-made automation built in the RUBISE panel: arm on a
schedule, turn on a siren when the alarm triggers, arm when everyone leaves.

**Alarm reaction.** A recipe that does something when the alarm changes state,
such as switching on lights when it triggers.

**Alarm action** (or action target). A device RUBISE can switch: a siren, a
light, a switch, a speaker.

**Phone Departure.** Arming automatically when the people you choose have left
home, based on their phones' location in Home Assistant.

## Devices and connections

**Home Assistant (HA).** The home automation software RUBISE runs inside.

**Integration.** An add-on for Home Assistant that adds a feature. RUBISE is
one.

**Entity.** Anything Home Assistant shows with a state, such as
`binary_sensor.front_door` or `light.hall`.

**Zigbee / Z-Wave.** Wireless standards many door and motion sensors use. Home
Assistant connects to them through ZHA, Zigbee2MQTT or Z-Wave JS, and RUBISE
then uses the entities.

**MQTT.** A messaging system many devices use to report. A **broker** (such as
Mosquitto) passes the messages along. **Topics** are the message addresses,
like `zigbee2mqtt/front_door`.

**433 MHz / RF.** A cheap radio signal used by many simple door contacts,
remotes and PIR sensors. RUBISE hears it through an **RF Bridge**.

**RF Bridge.** RUBISE's built-in receiver for 433 MHz devices, using a small
ESPHome board as the radio.

**ESPHome.** Software for small boards (ESP32 and others) that you can turn
into keypads, card readers, fingerprint readers or sensors. (A siren
connected to an ESPHome board is switched through **Recipes**.) RUBISE's
**YAML Builder** writes the setup for you.

**Firmware / YAML.** The program a board runs. ESPHome builds it from a YAML
text file.

**OTA.** "Over the air": updating a board's firmware over Wi-Fi.

**Alarm Panel.** A shared keypad used by everyone in the home. It can be an
ESPHome keypad (the **Alarm Panel** module in ESPHome Manager) or a tablet
running the app with the **Alarm Panel** device role. Not to be confused
with the app's **Alarm Panel** appearance page, which only changes the look
of the Alarm screen.

**Smart Alarm Card.** The RUBISE card you add to a Home Assistant dashboard to
arm, disarm and see activity.

**Configuration Lock.** A setting that makes every change in the panel ask for
an admin PIN. Useful when the panel is open on a shared screen.

**Backup.** A file with your RUBISE setup that you can restore later.

## The phone app

**Device role.** What a phone or tablet running the RUBISE app is for:
**Personal** (your own phone, acts as you), **Alarm Panel** (a shared wall
tablet) or **Notification Only** (only receives alerts). A Home Assistant
administrator approves it.

**App password.** How administrators sign in to the app (8–128 characters,
not only digits). It also confirms administrator actions in the app. Everyday
users sign in with their PIN. Set it with a one-time setup code from **Users**.

**Backup delivery.** An optional way for encrypted alerts to reach the app
through a push service when the phone can't reach Home Assistant directly.

**Push service.** What carries backup delivery to a phone: RUBISE's cloud
service, your own Firebase project, or UnifiedPush. Each phone chooses one.

**UnifiedPush.** An open way for another app on the phone, such as ntfy, to
receive alerts for RUBISE without any Google service. Android only.

**Remote access.** A way to reach your Home Assistant from outside your home,
such as Home Assistant Cloud (Nabu Casa) or your own HTTPS address. The app
works best with it.

**HTTPS.** An encrypted web address (`https://…`). Use one for the app, so
your login and PIN can't be read on the network.

**Secure action key.** A key stored only inside your phone that signs your
alarm commands, so nobody else can pretend to be your phone.
