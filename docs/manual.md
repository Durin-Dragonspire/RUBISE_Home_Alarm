# RUBISE Home Alarm Manual

RUBISE turns Home Assistant into a home alarm. It watches your doors, windows
and motion sensors. If someone comes in while the alarm is on, it alerts your
phone, and it can sound a siren or switch on lights.

This manual takes you through the setup in order and finishes with a test of
the whole alarm. You should know your way around Home Assistant a little, but
you don't need to have set up an alarm before. Each step ends with a
**✓ Check** that tells you what you should see before you go on.

The screenshots show an example home, the Ribeiro family's, with 17 Zigbee
sensors. Your names and numbers will differ. If you come across a word you
don't know, look it up in the [glossary](glossary.md).

| I want to… | Go to |
| --- | --- |
| Understand the basic idea | [How an alarm works](#how-an-alarm-works) |
| Set up RUBISE from the start | [The guided setup](#getting-started) |
| Connect my phone | [Set up the phone app](#set-up-the-phone-app) |
| Know how to arm and disarm every day | [Daily use](#daily-use) |
| Check that the alarm and alerts work | [Test your alarm](#test-your-alarm) |
| Find which tab does what | [The panel tabs](#the-panel-tabs) |
| Fix a problem | [Troubleshooting](troubleshooting.md) |
| Find a quick answer | [FAQ](faq.md) |

## How an alarm works

These are the parts of the alarm. The rest of the manual uses these names.

- **Sensors** tell RUBISE what is happening. A door contact reports open or
  closed, and a motion sensor reports movement. RUBISE uses sensors that
  already work in Home Assistant, or ones you add through MQTT, 433 MHz radio
  or ESPHome.
- **Zones** are groups of sensors, such as **Entrance** (the front door) or
  **Interior** (motion sensors inside). One sensor can be in more than one
  zone.
- **Arm modes** decide which zones are watched:
  - **Away** watches everything, because nobody is home. Coming back in
    through the front door starts an entry countdown.
  - **Home** watches the doors and windows but ignores indoor motion, so you
    can move around. By default it's **instant**. Any watched door that opens
    sets the alarm off at once, because you're already inside.
  - **Night** is like Home, for when you go to bed. It starts turned off;
    turn it on in [Modes](panels/modes.md) and choose what it watches.
  - **Vacation** is like Away, for long trips. It also starts turned off.
  - **Custom bypass** is a spare mode for your own special case. It starts
    turned off.

  You can rename modes, so your buttons may show other names, such as
  "Perimeter only".
- **Arming** turns the alarm on in one mode. **Disarming** turns it off.
- **Delays** let you get in and out. The **exit delay** lets you leave after
  arming. The **entry delay** lets you come in and disarm before the alarm goes
  off. An **instant** zone, such as a back window, sets the alarm off at once.
- **Triggered** means the alarm went off. RUBISE then alerts phones and, if
  you set them up, runs sirens and lights.

RUBISE also needs to know who is using it:

- **Users** are the people in your home. Each has their own **PIN** to arm
  and disarm, and a role: **Admin** (can change settings), **User** (everyday
  use) or **Guest** (can arm only, never disarm).
- **Credentials** are tags, cards and fingerprints that work like a PIN.
- **SOS / Duress** handles emergencies: a panic button, or a secret PIN to use
  if someone forces you to disarm.

You can use the alarm from several places:

| Place | Used for |
| --- | --- |
| The **RUBISE Home Alarm** panel in Home Assistant's sidebar | Setting everything up. It has one tab per topic. |
| The [Smart Alarm Card](panels/alarm-card.md) | Arming and disarming from a Home Assistant dashboard. |
| The [RUBISE phone app](https://rubise.eu/app/) | Arming, disarming, alerts and history on your phone or a wall tablet. |
| **Alarm History** in the sidebar | Everything that happened, day by day. |
| Keypads, tags and buttons | Arming and disarming at the door. |
| Apple Home and Google Home | Arming by voice; see [HomeKit and Google Home](homekit-google.md). |

Every panel tab has a **? Help** button with examples for that tab.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/ha-sidebar-dark.webp">
  <img src="images/manual/ha-sidebar-light.webp" width="760" alt="Home Assistant with RUBISE Home Alarm selected in the sidebar. The panel shows the RUBISE logo, a row of tabs from Overview to System, and the Overview tab: Disarmed, Ready, and the last activity.">
</picture>

## Getting started

The setup has thirteen steps. Allow about an hour for a small home. RUBISE
saves as you go, so you can stop after any step and carry on later.

Before you start, you need:

- Home Assistant 2026.10 or later, and an administrator account on it;
- your sensors already working in Home Assistant. Check one now: open a door
  sensor in Home Assistant and make sure it changes when you open the door.
  (Sensors that aren't in Home Assistant yet, such as 433 MHz radio sensors,
  have their own guides; see [step 5](#5-add-your-sensors).)
- a piece of paper for the PINs you're about to choose.

If you're unsure, start with one door, one mode and one phone that gets alerts.
That's already a working alarm. You can add the rest later by repeating steps 5
to 8.

### 1. Install RUBISE

Install RUBISE in one of these ways:

- **HACS** (the Home Assistant Community Store): add the RUBISE repository as
  a custom repository of type **Integration**, then install **RUBISE Home
  Alarm**.
- **By hand:** download `home_alarm.zip` from the latest release on GitHub.
  Create the folder `custom_components/home_alarm` in your Home Assistant
  configuration folder and extract the files into it. `manifest.json` must sit
  directly inside `home_alarm`.

Then restart Home Assistant.

**✓ Check:** after the restart, **Settings → Devices & services → Add
integration** finds **RUBISE Home Alarm** when you search for it.

### 2. Add the integration and choose the administrator PIN

1. Open **Settings → Devices & services → Add integration** and select
   **RUBISE Home Alarm**. You can add it only once per Home Assistant.
2. Choose and confirm a **6–12 digit administrator PIN**. This makes you the
   first RUBISE administrator. You need the PIN to add people and change
   security settings, and there is no default PIN to fall back on, so write it
   down and keep it somewhere safe.

   If you removed RUBISE earlier, its settings are still in Home Assistant.
   Setup then says so instead of asking for a PIN: your earlier users and PINs
   keep working.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/ha-add-integration-dark.webp">
  <img src="images/manual/ha-add-integration-light.webp" width="760" alt="Home Assistant's add-integration dialog for RUBISE Home Alarm, asking for the administrator PIN and its confirmation, with a Submit button.">
</picture>

**✓ Check:** **RUBISE Home Alarm** now appears in the sidebar. Open it: the
**Overview** tab says **Disarmed** and offers **Start guided setup**. Home
Assistant also has a new alarm entity, `alarm_control_panel.home_alarm`.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/overview-first-run-dark.webp">
  <img src="images/manual/overview-first-run-light.webp" width="760" alt="The RUBISE Overview tab right after installation: Disarmed and Ready, a Finish guided alarm setup prompt with Start guided setup, and Needs Attention items saying that notifications are off and there are no managed alarm sensors yet.">
</picture>

### 3. Walk through the setup wizard

On **Overview**, select **Start guided setup**. The wizard explains each part
of the alarm and lets you do the basics in one place. You can leave it at any
time and reopen it later from **System → Guided setup**.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/setup-welcome-dark.webp">
  <img src="images/manual/setup-welcome-light.webp" width="760" alt="The Guided Alarm Setup welcome step, with the list of steps and a Next button.">
</picture>

This first time, go through it like this:

1. **Users and PINs:** check that you are listed as administrator.
2. **Sensors, Zones and Arm modes:** look at where sensors come from and at
   the ready-made zones and modes. You set them up properly in steps 5 to 7.
   Sensors stays **Missing** until you've added one, because the alarm can't
   detect anything without them.
3. **Phone, SOS, history, card and devices:** use **Skip for now**. Later
   steps cover them.
4. The last step, **Readiness review**, marks each area **Ready**,
   **Missing**, **Needs review** or **Optional**. Come back to it at the end.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/setup-review-dark.webp">
  <img src="images/manual/setup-review-light.webp" width="760" alt="The wizard's Readiness review on a new install: Users and PINs, Alarm zones and Arm modes are Ready, Sensors and Notification targets are Missing, and the phone, SOS, history and devices steps are Optional.">
</picture>

**✓ Check:** the wizard's progress shows the steps you completed or skipped.
You can close it now; the rest of this guide uses the panel's tabs.

### 4. Add the people in your home

Give everyone who arms or disarms their own PIN. That way the history shows who
did it, and you can remove one person without changing everyone else's PIN.

1. Open **Users** and select **Add user**.
2. Enter your **Admin PIN** (it authorizes the change), the person's
   **Name**, their **PIN** (4–10 digits, different from everyone else's) and
   their role:
   - **User** for everyday arming and disarming. Use this for the household,
     and for yourself day to day.
   - **Admin** only for people who change settings.
   - **Guest** can arm but never disarm.
3. Select **Add**.

For a cleaner, a babysitter or a visitor, use **Add temporary guest**, or turn
on **Temporary access** so the person's PIN works only between two times.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/user-add-dark.webp">
  <img src="images/manual/user-add-light.webp" width="640" alt="The Add user dialog: Admin PIN, Name, PIN with a 4 to 10 digit hint, a role picker set to User, the Allow personal phone registration switch, and the Temporary access section with quick durations.">
</picture>

**✓ Check:** **Users** lists every person as **Active**, with **PIN
configured**.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/tab-users-dark.webp">
  <img src="images/manual/tab-users-light.webp" width="760" alt="The Users tab with four active people: Ana Ribeiro as Admin, and Miguel Ribeiro, Sofia Ribeiro and Teresa Costa as Users, each with PIN configured.">
</picture>

### 5. Add your sensors

RUBISE only watches the sensors you give it. Each one you add becomes a
**managed sensor**, with its own name and type.

1. Open **Devices → Alarm Sensors**. It lists the doors, windows, motion,
   smoke and leak sensors Home Assistant already has. (From **Sensors**,
   **Add sensor → Add from Home Assistant** opens the same list.)
2. Next to a sensor, select **Add as alarm sensor**. Choose **Create new
   sensor** and check the name and the type.
3. Choose what the sensor should protect. RUBISE marks its suggestion: a zone
   for doors, windows and motion, or **Notify me any time** for smoke, leak and
   gas sensors. The line under each choice shows what it does in each mode.
   Then select **Add sensor**.
4. Repeat for each sensor. Start with the doors you use most.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/devices-alarm-sensors-dark.webp">
  <img src="images/manual/devices-alarm-sensors-light.webp" width="760" alt="Devices, Alarm Sensors: the Home Assistant door, window, motion, smoke and leak sensors, each with an Add as alarm sensor button.">
</picture>

Sensors that aren't in Home Assistant have their own guides: MQTT devices in
[MQTT Manager](panels/mqtt.md), 433 MHz radio sensors in
[RF Bridge](panels/rf-bridge.md), and home-built ESPHome boards in
[ESPHome Manager](panels/esphome.md).

**✓ Check:** **Sensors** lists every sensor you added, enabled, with its
current state. Open a door: its activity updates within a second or two.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/sensors-list-dark.webp">
  <img src="images/manual/sensors-list-light.webp" width="760" alt="The Sensors tab filtered to Home Assistant sensors: counters for managed, enabled, unassigned and alert-only sensors, and the list of sensors with their type, zone and state.">
</picture>

### 6. Group the sensors into zones

Each mode switches whole zones on or off. You already chose a zone for each
sensor in step 5. Here you check those choices and add zones of your own. A
typical house uses:

| Zone | Sensors | Why |
| --- | --- | --- |
| **Entrance** | The front door and the hall motion sensor | You come in this way, so it gets the entry delay. |
| **Perimeter** | Other doors and windows | Watched whenever the alarm is on. |
| **Interior** | Motion sensors inside | Watched only when nobody is home. |
| **Garage** | The garage door and garage motion | So you can include or leave out the garage per mode. |
| **Fire** | Smoke detectors | An **Always on** zone: it sets the alarm off even when disarmed. |

1. Open **Zones**. Select **Edit** on a zone, or **Add zone**.
2. Tick its sensors under **Sensors in this zone** and select **Save**.
   **Mode impact** shows which modes watch the zone. For sensors that have no
   zone yet, **Assign sensors** lists them with a zone picker next to each.
3. For smoke or gas detectors that must sound the siren, make a zone, tick
   them and turn on **Always on (24-hour)**. They're listed as alert-only until
   you move them into a zone this way.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/zone-edit-dark.webp">
  <img src="images/manual/zone-edit-light.webp" width="640" alt="The Edit zone dialog for Entrance: Front door and Hallway motion ticked under Sensors in this zone, the Always on (24-hour) and Needs a second sensor switches, and Mode impact below.">
</picture>

**Leak sensors** usually shouldn't set off a burglar alarm, but you still want
a message. If you chose **Notify me any time** when you added one, that's
already done. Otherwise make it **alert-only** instead of putting it in a zone: in
[Sensor Alerts](panels/sensor-alerts.md), create a rule for them with
**Alert-only mode** on, and confirm **Move to alert-only**.

**✓ Check:** the **Zones** counters show **0 unassigned sensors**, or only
sensors you've chosen to leave out.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/tab-zones-dark.webp">
  <img src="images/manual/tab-zones-light.webp" width="760" alt="The Zones tab: Entrance, Perimeter, Interior, Garage and Fire, each with its sensor count, active modes and entry delay summary.">
</picture>

### 7. Choose what each mode watches

Open **Modes**. For each mode you'll use:

1. Turn the mode on (Night, Vacation and Custom bypass start off).
2. Switch on the zones it watches. A common choice:

   | Mode | Entrance | Perimeter | Interior | Garage |
   | --- | --- | --- | --- | --- |
   | Away | On | On | On | On |
   | Home | On | On | Off | On |
   | Night | On | On | Off | On |
   | Vacation | On | On | On | On |

3. Set the delays. The **exit delay** must be long enough to leave (60
   seconds is typical for Away). The **entry delay** must be long enough to
   reach the card, keypad or phone after opening the door (30 seconds is
   typical).
4. Choose what happens when a door or window is still open as you arm, under
   **Open doors and windows**. The default asks you to confirm and then
   ignores that sensor until it closes.

You can rename a mode. The example home renamed Custom bypass to **Perimeter
only**, for the evenings when they're home but want every door and window
watched.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/tab-modes-dark.webp">
  <img src="images/manual/tab-modes-light.webp" width="760" alt="The Modes tab with the arm modes, their delays and the Open doors and windows settings.">
</picture>

**✓ Check:** **Overview → System Health → Protection coverage** says how many
enabled modes protect how many sensors, and shows **OK**.

### 8. Decide who gets alerted

RUBISE sends no messages until you turn them on.

1. **Turn notifications on.** Open [Notifications](panels/notifications.md) →
   **General** and turn on **Enable notifications**.
2. **Add where alerts go.** The RUBISE app (step 10) adds each phone for you.
   Without the app, add any Home Assistant notify service in
   [Devices → Notification Devices](panels/devices.md) with **Add target**.
   New targets start disabled, so nothing is sent by accident: enable the
   ones you want.
3. **Make groups** in **Notifications → Groups**, such as **Parents** and
   **Family**, so rules can name a group instead of every phone.
4. **Check the rules** in **Notifications → Rules**. By default, **Alarm
   triggered**, **Entry delay started** and the **still triggered** reminder
   go to **All devices**, and sensor problems go to **Security Admin**.
   Armed, disarmed and wrong PIN messages start off; turn on the ones you
   want. Repeat reminders are also off until you turn them on.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/notifications-rules-dark.webp">
  <img src="images/manual/notifications-rules-light.webp" width="760" alt="Notifications, Rules: each alarm event with the groups and devices that receive it.">
</picture>

**✓ Check:** the **Notifications** header shows **Enabled** and at least one
device. In **Notifications → History**, a test message you sent shows as
**Accepted**.

### 9. Put the alarm card on a dashboard

The Smart Alarm Card lets you arm and disarm from a Home Assistant dashboard,
on a computer, in a phone's browser or on a wall tablet.

1. Open **Alarm Card** and select **Check resource**. If the card isn't
   registered yet, select **Register Smart Card resource**.
2. Refresh the page in your browser. On a phone, close the Home Assistant app
   and open it again.
3. Open a dashboard, select the pencil to edit it and select **Add card**.
   Choose **By card** and search for **RUBISE**. Or paste one of the **Card templates**.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/dashboard-dark.webp">
  <img src="images/manual/dashboard-light.webp" width="760" alt="A Home Assistant dashboard called Security: the RUBISE alarm card with Home, Away, Night, Vacation and Perimeter only buttons and a keypad, next to Doors and windows tiles showing each one closed, except the Office window, which is open.">
</picture>

**✓ Check:** the card shows **Disarmed**, one button per mode you turned on,
and the last sensor activity.

### 10. Connect your phone

The [RUBISE app](https://rubise.eu/app/) is the easiest way to arm, disarm and get alerts away
from the dashboard. Follow [Set up the phone app](#set-up-the-phone-app) below
for each phone, then come back here.

**✓ Check:** each phone is listed and enabled under **Devices → Notification
Devices**, and its **Phone readiness** check in the app passes.

### 11. Add the extras you need

The alarm works without any of these. Add the ones you want:

| If you want… | Set up | Guide |
| --- | --- | --- |
| A message when water leaks, a window stays open, or the garage opens at night | Sensor Alerts | [Sensor Alerts](panels/sensor-alerts.md) |
| A panic button, or a secret PIN for when someone forces you to disarm | SOS / Duress | [SOS / Duress](panels/sos.md) |
| Arming at bedtime, a siren and lights when the alarm goes off, lights while you're away | Recipes | [Recipes](panels/recipes.md) |
| Tags, cards or fingerprints instead of a PIN | Credential Manager | [Credentials](panels/credentials.md) |
| Arming from Apple Home or Google Home | The Home Assistant bridges | [HomeKit and Google Home](homekit-google.md) |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/tab-sensor-alerts-dark.webp">
  <img src="images/manual/tab-sensor-alerts-light.webp" width="760" alt="The Sensor Alerts tab with four rules: Water leak, Smoke detected, Garage opened at night, and Office window left open.">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/recipes-reactions-dark.webp">
  <img src="images/manual/recipes-reactions-light.webp" width="760" alt="Recipes, Alarm Reactions: Siren and porch light when the alarm goes off, and Hallway light during the entry delay.">
</picture>

**✓ Check:** you've tried each extra once. The SOS tab's **Guided setup** and
the **Test** buttons in Recipes help with that.

### 12. Test everything

Follow [Test your alarm](#test-your-alarm): a walk test with the alarm
disarmed, then one real armed test.

**✓ Check:** every item on the [checklist](#checklist) is ticked.

### 13. Keep it healthy

1. **Make a backup:** **System → Backup / Restore → Export**. Keep the file
   somewhere other than Home Assistant.
2. **Look at the history now and then.** Open **Alarm History** in the
   sidebar (turn it on in **System → Interface → Sidebar Panels** if it's
   missing). The **Heatmap** shows when each sensor is normally active, so a
   sensor that went quiet stands out.
3. **Watch Overview.** **Needs Attention** lists problems with a reason and a
   link: a sensor offline, a battery low, a phone that stopped answering.
4. **Lock the settings** with **System → Configuration Lock** once you're
   happy, so nobody changes them by accident.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/history-heatmap-dark.webp">
  <img src="images/manual/history-heatmap-light.webp" width="760" alt="Alarm History, Heatmap for 14 days: one row per sensor and one column per day, shaded by how many events each sensor reported.">
</picture>

**✓ Check:** **Overview** shows no unexpected items under **Needs Attention**,
and you have a backup file.

## Set up the phone app

The [RUBISE app](https://rubise.eu/app/) is the easiest way to arm, disarm and get alerts. If
you'd rather not use it, add the [Smart Alarm Card](panels/alarm-card.md) to a
dashboard and pick any notify service for alerts.

### Connect and sign in

**Before you start:** if you're an administrator, open [Users](panels/users.md)
in the panel and get a one-time setup code for your profile first; you'll
need it in step 4. Decide too whether this phone should act as you (an Admin)
or as an everyday **User** profile. For daily use, a User profile is safer;
keep the Admin for changes.

1. Open **RUBISE Home Alarm** on the phone. Enter a device name and the
   address you use to reach Home Assistant from that phone. **Find on local
   network** can help on home Wi-Fi. Use a trusted HTTPS address for alarm
   controls.
2. Tap **Continue securely** and sign in to Home Assistant.
3. Under **What is this device for?**, choose:
   - **Personal** for your own phone. It acts as your RUBISE user.
   - **Alarm Panel** for a shared keypad, such as a wall tablet. Type a RUBISE
     administrator's PIN or app password and the panel is ready: nobody signs in on it.
   - **Notification Only** for a device that only receives alerts.
4. On a personal or notification device, choose your RUBISE user and sign in.
   Users sign in with their PIN. Administrators need an app password instead:
   get a one-time setup code in [Users](panels/users.md) and enter it here.

   If the app shows the role as pending, a Home Assistant administrator
   approves it in [Devices](panels/devices.md#connect-a-phone).

<p>
<img src="images/user-manual/mobile-connect.webp" width="250" alt="Connect RUBISE Home Alarm with local discovery, device name, Home Assistant URL, and Continue securely." />
<img src="images/user-manual/mobile-device-role.webp" width="250" alt="Device role screen showing Personal, Alarm Panel, and Notification Only, with Save at the bottom." />
</p>

### Turn on alerts

1. In **Alerts & sound**, turn on **Receive RUBISE alerts on this device**,
   allow notifications when the phone asks, and choose how it should alert
   you: Silent, Vibrate or Sound.
2. Consider **Backup delivery**. Without it, alerts arrive only when the phone
   can reach Home Assistant directly: at home, or away if you have remote
   access (such as Home Assistant Cloud). Turn it on if you want alarm alerts
   on mobile data without remote access. Alerts then also travel, encrypted,
   through RUBISE's cloud service, or through
   [your own Firebase project or ntfy](https://rubise.eu/app/)
   if you prefer. It stays off until you turn it on. The
   other setup steps (location for leaving-home arming, and home screen
   widgets) can wait; see the [app guide](https://rubise.eu/app/).
3. In the panel, open **Devices → Notification Devices** and check that the
   phone is enabled. New notification devices start disabled, so nothing is
   sent to them by accident.
4. In the panel, open **Notifications → Rules** and make sure the phone (or
   its group) is selected for **Alarm triggered** and any other events you
   want. A phone gets alerts only if it's selected in a rule *and* allowed to
   notify on the phone.
5. In the app, open **Settings → Phone readiness → Run readiness check**. It
   sends one notification now and another about 30 seconds later. After the
   first arrives, lock the phone and wait for the second.

<p>
<img src="images/user-manual/mobile-alert-setup.webp" width="250" alt="Alerts and sound setup with the receive-alerts switch and choices for Silent, Vibrate, and Sound." />
<img src="images/user-manual/mobile-phone-readiness.webp" width="250" alt="Phone readiness example showing a working connection and a notification issue that needs attention." />
</p>

Everything else in the app, including widgets, leaving-home arming, absence
and wall tablets, is in the [app guide](https://rubise.eu/app/).

## Daily use

**Leaving home:**

1. Close doors and windows.
2. Arm **Away** from the card, the app, a keypad or a tag.
3. Leave before the exit countdown ends.

If something is still open, RUBISE warns you. Depending on your settings it
ignores that sensor until it closes, or treats it as an opening. See
[Modes → Open doors and windows](panels/modes.md#open-doors-and-windows).

**Coming home:** open the door, and disarm within the entry delay with your
PIN, tag, or the app. The card shows the countdown and which door started it.

<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/card-arming-dark.webp">
  <img src="images/manual/card-arming-light.webp" width="240" alt="The alarm card while arming Away: the exit countdown and a Disarm button.">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/card-armed-dark.webp">
  <img src="images/manual/card-armed-light.webp" width="240" alt="The alarm card armed Away, with a Disarm button and the keypad.">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/card-entry-delay-dark.webp">
  <img src="images/manual/card-entry-delay-light.webp" width="240" alt="The alarm card during the entry delay after the Front door opened, counting down to the alarm.">
</picture>
</p>

**Going to bed:** arm **Night** (turn it on in [Modes](panels/modes.md)
first) or **Home**, so the doors and windows are watched while you move
around inside. Remember that Home is instant by default: open a watched door
and the alarm goes off at once. Disarm before you open the door in the
morning. A [recipe](panels/recipes.md) can arm Night for you at bedtime.

**In the app:** on the **Alarm** screen, check that it says **Connected** and
shows the current state before you tap a button. The screen only changes once
RUBISE confirms it.

<p>
<img src="images/user-manual/mobile-disarmed.webp" width="270" alt="The Alarm screen while disarmed and connected, with buttons to arm Home, Away, Night and Vacation, and the recent activity." />
<img src="images/user-manual/mobile-armed-home.webp" width="270" alt="The Alarm screen armed Home, with a Disarm button and the recent activity." />
</p>

- **History** shows sensor reports and the alerts this phone received.
- **Tools** has sensor alerts, recipes, cameras, and the configuration and
  alarm history if your account may use them.
- **Settings → Phone readiness** finds connection and delivery problems on
  this phone.

**If the alarm goes off:** the card turns red and shows which sensor started
it. If the mode resets by itself (**Auto-reset after timeout**), the card also
counts down to that moment. Check your alert to see which
sensor and zone started it. If it's a false alarm, disarm. (Reminders, repeat
messages about the alarm, only continue while it's still triggered.) To find
out what happened afterwards, open [Alarm History](panels/history.md):
**Alarms** lists each alarm with what followed, and **Replay** plays it back.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/card-triggered-dark.webp">
  <img src="images/manual/card-triggered-light.webp" width="240" alt="The alarm card while triggered: Triggered, the Front door as the cause, and a large Disarm button above the keypad.">
</picture>

**In an emergency:** if someone forces you to disarm, use your duress PIN
instead of your normal PIN. RUBISE looks like it disarmed normally but
silently alerts your chosen contacts. You set the duress PIN and choose who
is told in [SOS / Duress](panels/sos.md); it's off until you set it up.

**Without the app or the card:**

- Arm and disarm from Apple Home and Google Home, by voice or in their apps.
  By default arming needs no PIN and disarming does; see
  [HomeKit and Google Home](homekit-google.md).
- Arm and disarm on a schedule, or when everyone leaves, with
  [Recipes](panels/recipes.md).

## Test your alarm

The setup review only looks at your settings. It can't tell whether a sensor
really reports, whether its zone is watched in the mode you use, or whether an
alert reaches your phone. Test all of that, and disarming, before you rely on
the alarm.

### Walk test (disarmed)

A walk test checks that sensors report, without setting off the alarm. The
live alarm stays disarmed throughout.

1. Open **Sensors → Run guided test**. Choose a preset such as **All alarm
   sensors**, or tick zones and sensors yourself. Keep **Sensor walk test**
   selected, accept the safety notice and select **Start test**.
2. Walk round the house: open and close each door and window, and walk past
   each motion sensor. A sensor shows **Passed** once RUBISE has seen it
   report. Select **Finish test** when every sensor has passed.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/sensor-guided-test-dark.webp">
  <img src="images/manual/sensor-guided-test-light.webp" width="760" alt="The Guided alarm test dialog: a note that the live alarm stays disarmed, quick test presets, the session setup with Sensor walk test selected, and the zones and sensors to include.">
</picture>

A walk test doesn't check notifications. Test those separately.

### Armed test

This test sets off the real alarm.

1. Tell everyone at home, and have a way to disarm ready. Check which sirens
   or automations would run, and warn your neighbors if a siren is loud.
2. Close the door, go outside, arm **Away** (from the card or the app) and
   wait for the exit delay to end.
3. Open the door. The entry countdown should start, or the alarm should
   trigger at once for an instant zone.
4. For a full test, let the entry delay run out. Check that alerts arrive and
   that sirens and other outputs run, then disarm and check that they stop.
5. When everything works, export a backup from
   [System → Backup / Restore](panels/system.md#backup--restore).

### Checklist

- [ ] Administrator PIN chosen and written down; everyday Users set up.
- [ ] Every sensor reports, and is in a zone (or alert-only on purpose).
- [ ] Each mode you use watches the right zones, with delays you've tried.
- [ ] Exit delay, entry delay (or instant trigger) and disarm all checked.
- [ ] Every phone or notify target you rely on received a test.
- [ ] Sirens, lights and emergency actions tested on purpose, if you use them.
- [ ] Backup exported.

If something fails, see [Troubleshooting](troubleshooting.md).

## What happens if Home Assistant restarts

RUBISE saves the alarm state and picks up where it left off:

| State at restart | After the restart |
| --- | --- |
| Disarmed or armed | Same as before. |
| Arming (exit countdown) | The countdown carries on to its original end time. If it ran out while Home Assistant was down, the alarm arms at once. |
| Pending (entry countdown) | The countdown carries on. If it ran out while Home Assistant was down, the alarm **triggers at once**: someone opened a door and nobody disarmed. |
| Triggered | Stays triggered, with its incident, reminders and sirens-silenced state. |

If the saved countdown data is damaged, RUBISE falls back safely: an exit
countdown goes to Disarmed, an entry countdown triggers. Who last changed the
state isn't kept across a restart.

## Technical details

- **Who can open the panel:** only Home Assistant administrators.
- **The alarm entity:** `alarm_control_panel.home_alarm` by default (you can
  rename it in Home Assistant). It offers only the modes you've turned on, so
  `alarm_arm_night` fails while Night is off. See
  [Use RUBISE in automations](automations.md).
- **Mode defaults:**

  | Mode | Exit delay | Entry delay | Trigger type | On by default |
  | --- | --- | --- | --- | --- |
  | Home | 10 s | — | Instant | Yes |
  | Away | 60 s | 60 s | Entry delay | Yes |
  | Night | 10 s | — | Instant | No |
  | Vacation | 60 s | 60 s | Entry delay | No |
  | Custom bypass | 0 s | — | Instant | No |

  Every mode has a 300 s trigger timeout. With **Auto-reset after timeout**
  off, the default, the alarm stays triggered after it until someone disarms.
  Delays can be 0–3,600 s; the trigger timeout 0–86,400 s.
- **PINs:** user PINs are 4–10 digits, unique, and can't match an enabled
  emergency PIN. The setup admin PIN is 6–12 digits and refuses `000000`,
  `111111`, `123456` and `654321`. Pick 6–10 digits, so you can set it again
  later from Users.
- **Open doors at arming:** only contacts (door, window, garage door,
  opening) are checked, never motion. The check runs when you arm and again
  when the exit delay ends. By default RUBISE asks you to confirm, then
  bypasses the open sensor until it closes.

## The panel tabs

| Tab | Use it to |
| --- | --- |
| [Overview](panels/overview.md) | See the alarm state, warnings and setup progress; run the guided setup. |
| [Users](panels/users.md) | Add people, PINs, roles, guests and absence. |
| [Credential Manager](panels/credentials.md) | Manage tags, cards and fingerprints, and where they're accepted. |
| [Modes](panels/modes.md) | Choose zones, delays and open-door behavior for each arm mode. |
| [Zones](panels/zones.md) | Group sensors and set always-on (24-hour) zones. |
| [Sensors](panels/sensors.md) | Check, enable and test alarm sensors. |
| [Sensor Alerts](panels/sensor-alerts.md) | Get a message from a sensor without arming, such as a leak or an open window. |
| [SOS / Duress](panels/sos.md) | Set the duress and SOS PINs and handle emergencies. |
| [Notifications](panels/notifications.md) | Choose targets, rules and how alerts are delivered. |
| [Devices](panels/devices.md) | Find sensors, connect phones, set up alarm outputs and cameras. |
| [Recipes](panels/recipes.md) | Build ready-made alarm automations: schedules, smart arming, sirens. |
| [MQTT Manager](panels/mqtt.md) | Use MQTT sensors, keypads and status topics. |
| [RF Bridge](panels/rf-bridge.md) | Use 433 MHz sensors and remotes. |
| [ESPHome Manager](panels/esphome.md) | Add ESPHome keypads, readers, sirens and sensors, and build firmware. |
| [Alarm Card](panels/alarm-card.md) | Set up the Smart Alarm Card for dashboards. |
| [Alarm History](panels/history.md) | Review alarm events and clean up stored history. It opens from the sidebar; **System → Panel tabs** can add it as a tab. |
| [System](panels/system.md) | Configuration Lock, backups, settings and maintenance. |

You can hide tabs you don't use in **System → Panel tabs**.

## More guides

- [The RUBISE phone app](https://rubise.eu/app/)
- [Glossary](glossary.md)
- [FAQ](faq.md) and [Troubleshooting](troubleshooting.md)
- [Set up RUBISE with an AI agent](ai-agents.md)
- [Use RUBISE in automations](automations.md)
- [HomeKit and Google Home](homekit-google.md)
- [Safety and security](safety-and-security.md)
- [Privacy](privacy.md)
- [Services](reference/services.md), [Events](reference/events.md),
  [MQTT reference](reference/mqtt.md) and [ESPHome reference](reference/esphome.md)
