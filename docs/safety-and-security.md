# Safety, security and limits

RUBISE is a home alarm you run yourself. It isn't a certified alarm system or a
monitoring service. Read this page before you rely on it to protect your home.

It covers what to check first, who can control the alarm, how PINs, tags and
the network are protected, and where the limits are. The legal terms are in the
[Safety Notice, Disclaimer and Limitation of Liability](../DISCLAIMER.md),
which you accept when you set up RUBISE.

## No one monitors your alarm

RUBISE runs in your own Home Assistant. There is no call center or guard behind
it, and it doesn't call the police. When the alarm goes off, RUBISE alerts the
people and devices you set up. If Home Assistant, your network or your phone is
down, those alerts may not arrive.

> [!IMPORTANT]
> Test the alarm for that reason, and use certified detectors for fire, smoke,
> CO and gas.

## Before you rely on it

- Run Home Assistant on trusted hardware and a trusted network.
- Give each person their own PIN. Change the default emergency PINs before
  you turn SOS / Duress on.
- Keep **PIN Lockout** on. It stops people from guessing PINs.
- Test every path you depend on: sensors, delays, disarming, each phone's
  alerts, sirens and SOS. Test again after updates to Home Assistant, RUBISE,
  the phone app or ESPHome firmware. [How RUBISE is tested](testing.md) says
  what was tried before the release, and what wasn't.
- Keep a way to disarm that doesn't depend on the device you're testing.
- Tell everyone at home before you test.
- Use certified smoke, CO, gas and fire alarms where they're required. Don't
  rely only on automations for life safety.
- Check that siren volume and timing are safe for people and pets.
- Export a backup once everything works; see
  [System → Backup / Restore](panels/system.md#backup--restore).

## Who can control the alarm

There are three levels of trust:

**1. Home Assistant administrators are fully trusted.** A Home Assistant
administrator can already install anything, read and edit stored data, and
restart Home Assistant. RUBISE can't fully defend itself against that account,
so give Home Assistant administrator rights only to people you would trust with
the alarm.

- A Home Assistant administrator can change which readers are trusted, link
  Home Assistant accounts to RUBISE users, and issue app password reset codes
  without the alarm PIN.
- **Configuration Lock** protects against accidents and an admin browser left
  open, such as on a wall panel. It doesn't stop a determined Home Assistant
  administrator, who can turn it off from the integration options.

**2. The alarm admin PIN guards disarming and emergencies.** Even a Home
Assistant administrator needs it for changes that would let someone disarm
without a PIN, or that would silence or redirect SOS alerts. Examples:

- turning off the disarm PIN for Apple Home and Google Home;
- changing a user's role;
- turning notifications off;
- changing who receives SOS alerts;
- restoring users, SOS, notification, recipe, RF Bridge or System settings from
  a backup, or restoring a local recovery snapshot.

**3. Everyone else only gets their role.** Other Home Assistant users, app
users and devices on your network can only do what their RUBISE role allows.
The PIN lockout limits guessing.

Phones and tablets also get a **device role** (Personal, Alarm Panel or
Notification Only) that limits what they may do, whoever uses them. See
[What each role can do, and why](https://rubise.eu/app/).

An **Alarm Panel** tablet is within reach of anyone in the house, so its
settings open only with an alarm admin PIN or an administrator's app password,
for ten minutes. Home Assistant also refuses a role change or sign-out from a
panel without it. Silencing a
panel's siren needs a PIN that can disarm, and counts toward the shared
lockout like any other PIN. An administrator can still remove the device in
Home Assistant.

A refused PIN on a panel never says whether it was wrong, a guest PIN on
**Disarm**, or a PIN outside its allowed hours. On Android, an approved panel
shows the alarm screen over the lock screen only during an exit delay, an entry
delay, an alarm or an SOS. Nothing else in the app can be opened from there,
the lock screen is never unlocked, and it returns when that ends. Screen
pinning is optional and always confirmed on the tablet itself. Kiosk mode
combines pinning, hidden system bars and a lit display. It needs no special
device rights, and you shouldn't treat it as a lock.

The full-screen alarm alert on Android never unlocks the phone. Its
**Disarm** and **Silence siren** buttons appear only when the notification
itself offers them with a PIN, and they always ask for that PIN; **Open
RUBISE** asks for the phone's unlock first.

RUBISE checks every command itself, wherever it comes from. Even so, don't put
a dashboard or card with alarm controls where people you don't trust can reach
it.

## PINs and lockout

- **One shared lockout.** Every place you can type a PIN shares one lockout:
  keypads, the panel, the app, notification buttons and settings dialogs. This
  makes guessing much slower, but it also means that someone who keeps typing
  wrong PINs at one keypad can lock everyone out for a while.
- The default lockout starts after 5 wrong PINs, lasts 30 seconds, and
  doubles each time, up to 24 hours.
- An admin PIN still works during a lockout, but only 3 wrong tries are
  allowed against it per lockout.
- 15 wrong PINs within an hour cause a lockout, even with correct PINs in
  between.
- An administrator's app password typed in the app is not a PIN: wrong ones never
  lock the keypads. They count as app sign-in attempts, limited to five before a
  lockout that doubles each time.
- App sign-in lockouts are separate for a person's own phone. Wrong guesses
  from other phones can't lock someone out of their own phone.
- The default emergency PINs (Duress `000000`, SOS `111111`) can never be set
  to a behavior that disarms the alarm.
- PINs saved by very old versions use a weaker format. Each one upgrades the
  next time it's entered. Until then, a Home Assistant Repairs notice lists
  them.
- Keep PINs out of automations, MQTT messages, templates, screenshots and
  support logs. Where a PIN must be stored, such as the HomeKit `code` or
  Google's `secure_devices_pin`, use a separate RUBISE user created only for
  that, so you can change or disable it on its own.

See [Users](panels/users.md) for the lockout settings.

## Tags, cards and fingerprints

How safe a tag is depends on the reader. A tag's **UID** is its serial number,
and on some tags anyone can copy it.

| Reader | How it checks a tag | How safe |
| --- | --- | --- |
| **PN532** NFC reader | The UID *and* data RUBISE wrote on the tag. Rewriting the tag invalidates it. | Detects simple copies. Not proof against someone who copies both. |
| **RC522** reader, or Home Assistant tag events | The UID only. | A copied UID works. RUBISE marks these **UID only · weaker**. |
| **Alarm Panel** tablet (RUBISE app) | The RUBISE code written on the tag, or its UID if it has none. | Any phone can read and copy either. Printed QR codes and barcodes can be photographed. |

- A tag scanned on a reader that isn't registered is refused and logged.
- Don't let a Home Assistant automation disarm the alarm when a tag is scanned.
  The automation can't tell who scanned the tag, so anyone with a copy or a
  photo of it could switch the alarm off. Use a personal tag to disarm.
- An Alarm Panel asks for a PIN or a personal tag before it passes a scan on to
  Home Assistant. A Personal phone passes it on as its owner.
- A tag made under [Recipes → Tags](panels/recipes.md#make-a-tag) never arms or
  disarms by itself. A panel asks for a PIN or a personal tag, and a phone does
  the same as its own buttons. Its other actions can run for anyone at a panel,
  if you choose **Anyone**. Don't choose that for locks, garage doors or gates:
  a photo of a printed code is enough to copy it.
- The same goes for ESPHome, MQTT and Home Assistant tag readers. There, a tag
  that arms, disarms or opens something always waits for a person's own tag or
  finger, also if you chose **Anyone**.
- The link in a tag's QR code opens the RUBISE app on Android. The app always
  shows what the tag does and asks before it runs, in case someone sent you the
  link. On an Alarm Panel, a link never counts as a personal tag. The tag's code
  isn't sent to rubise.eu.
- Fingerprint module protection notices if someone swaps the fingerprint
  module. It doesn't protect against changed ESP32 firmware.
- ESPHome fingerprint firmware offers enroll and delete actions that RUBISE
  can't block. A Home Assistant account allowed to call ESPHome services
  could wipe the fingerprint library. RUBISE then suspends those
  fingerprints, so the result is lost access, not a way in. Don't give
  untrusted accounts access to ESPHome services.

See [Credentials](panels/credentials.md).

## Network

- **Use HTTPS for the app.** If the app's server profile also includes a plain
  `http://` local address, the app may use it when HTTPS can't be reached,
  and its login token then travels unencrypted on your network.
- **MQTT commands can control the alarm.** Turn them on only with a trusted
  broker and a password. Keep PINs required (by default MQTT commands need a
  PIN even to arm). **Allowed sources** filters on a `source` field that the
  sender writes itself, so it stops mistakes, not attackers; the broker
  password is the real protection.
  See [MQTT Manager](panels/mqtt.md).

- **Your own Firebase key can send notifications as your project.** If you
  set up [your own Firebase project](panels/system.md#push-services), keep the
  key file you downloaded somewhere safe or delete it after uploading. Home
  Assistant keeps its copy private and leaves it out of backups, so after a
  restore you upload it again.

## Automations and schedules

Take extra care with:

- scheduled disarms;
- sirens and hidden actions;
- unlocking doors;
- smart arming in homes with several people;
- phone departure, which depends on up-to-date phone locations;
- vacation schedules while someone is home.

Built-in protections:

- A scheduled disarm needs an administrator's explicit approval, tied to that
  exact schedule. Change the schedule and it needs approval again.
- Phone departure only arms, never disarms, and only arms from Disarmed.
- Testing a recipe or schedule runs the real actions, so it needs
  Configuration Lock approval.

See [Recipes](panels/recipes.md).

## Limits to know about

- **One alarm per Home Assistant.** You can't run two separate RUBISE systems
  in one Home Assistant.
- **When disarmed,** only sensors in an **Always on**
  zone and SOS sources set off the alarm. Smoke, gas, water and tamper sensors
  elsewhere only send their Sensor Alert.
- **Two-sensor confirmation** forgets a waiting first trip if Home Assistant
  restarts.
- **Absent people can still arm and disarm.** Absent only stops their alarm
  alerts and phone departure. If every admin is absent, nobody receives
  security alerts such as failed PINs. RUBISE warns you but allows it.
- **Schedules run on their own.** Overlapping schedules aren't merged, and
  runs missed while Home Assistant was off aren't caught up.
- **Notifications** report what Home Assistant accepted. Only some apps
  confirm receipt, and nothing proves a person read a message.
- **Apple Home and Google Home** show fewer details than RUBISE, and may need
  a resync after you change modes.
- **Sidebar panel changes** need an integration reload and a browser refresh.
- **Number sensors** (such as a temperature) need a threshold or template
  `binary_sensor` before they can be alarm inputs or Sensor Alerts.
- **Fingerprint deletion** ends access at once, but erasing the module waits
  until the module is online.
- **Translations:** technical values stay the same in every language. That
  includes entity IDs, services, events, MQTT topics and YAML.

## The External Platforms PIN policy covers everything

The PIN policy in **System → External Platforms** applies to *every* call to
the Home Assistant alarm entity: automations, scripts, dashboards,
voice assistants, HomeKit and Google. With **Allow arm and disarm without
PIN**, any Home Assistant user or automation can disarm. While a tag-scan
authorization is active, the entity briefly stops asking for a code, so
dashboards and bridges don't prompt for one.

## Privacy

See [Privacy](privacy.md) for what RUBISE stores, and what stays out of logs,
backups and notifications.
