# System

The System tab has the settings for the whole panel, such as its language, clock
and tabs, along with backups, the Configuration Lock and the storage checks.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/tab-system-dark.webp">
  <img src="../images/manual/tab-system-light.webp" width="760" alt="The System tab with Interface, Activity & Saving, Security & Recovery, and System & Diagnostics.">
</picture>

Only Home Assistant administrators see the RUBISE Home Alarm panel in the
sidebar. Other Home Assistant users can't open it. Hiding a tab under **Panel
tabs** tidies the panel but doesn't stop anyone from reaching that setting.

## What you see

System has four areas. Each groups related settings:

| Area | What it's for |
| --- | --- |
| **Interface** | How the panel looks: language, clock, tabs, the Alarm History panel, phone access and dismissed warnings. |
| **Activity & Saving** | How activity is shown, and Apple Home / Google Home. |
| **Security & Recovery** | Configuration Lock, backups, push services, storage health and the audit log. |
| **System & Diagnostics** | System Health, guided setup, the Device Capability Registry, keeping browsers in step, version and statistics. |

## Interface

| Setting | What it does |
| --- | --- |
| **Panel language** | The language of the panel and Alarm History. A new installation starts in Home Assistant's language, or in English when RUBISE has no translation for it. Choose an official language or a fun style. Phones choose their own notification language in [Notifications](notifications.md). |
| **Clock format** | Auto, 24-hour or 12-hour, for the panel and Alarm History. Schedules always run in Home Assistant's local time, whatever you pick here. |
| **Panel tabs** | Show or hide tabs. Hiding a tab only hides it: its settings keep working. **Overview** and **System** are always visible. |
| **Sidebar Panels** | Whether the separate **Alarm History panel** appears in Home Assistant's sidebar, and whether the app may open configuration and history (below). Changes here need **Reload Integration** and a browser refresh. |
| **Alarm History appearance** | Colors for the Alarm History panel only. Pick a theme (Blue / Default, Noir, Red, Gold, Green, Pink, or **Barebones** for slow devices: fewer shadows and animations). **Theme event colors** chooses between **Keep event colors** (alarm events keep their usual colors) and **Match selected theme**. |
| **Hide disabled arm modes** | Only show the modes you turned on, so Overview isn't cluttered. |
| **Phone Departure Arming reliability warning** | **Show warning again** brings back this warning if you dismissed it earlier. |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/system-language-dark.webp">
  <img src="../images/manual/system-language-light.webp" width="760" alt="UI Settings with the panel language, the clock format, Hide disabled arm modes, and the phone departure warning.">
</picture>

If you never use MQTT or ESPHome, for example, hide **MQTT Manager** and
**ESPHome Manager** under **Panel tabs**. You can show them again at any time.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/system-panel-tabs-dark.webp">
  <img src="../images/manual/system-panel-tabs-light.webp" width="760" alt="Panel tabs with a switch for each tab. Overview and System are always visible.">
</picture>

### Configuration and History in the RUBISE app

The [RUBISE app](https://rubise.eu/app/) can open the full configuration panel and Alarm
History from its **Tools** screen. Under **Sidebar Panels → Access from the
RUBISE app**, choose how:

| Choice | What happens |
| --- | --- |
| **Direct access** | Allowed profiles open them straight away. |
| **Confirmation required** | The default. The person confirms with the phone's unlock (fingerprint, face or passcode), an admin PIN or an administrator's app password. Access lasts ten minutes. |
| **Not allowed** | The app doesn't offer them. |

Who is allowed:

- By default, only admin profiles on active personal phones.
- **Allow User profiles to open Configuration** gives User profiles *full*
  configuration access, not read-only. If you turn this on, also turn on
  [Configuration Lock](#configuration-lock).
- **Allow User profiles to open Alarm history** is a separate switch. It needs
  the Alarm History panel turned on.
- Guests never get either.

For Configuration, the phone's Home Assistant account must also be an
administrator. Opening these screens never arms or disarms the alarm.

## Activity & Saving

### Activity and History (grouping repeated motion)

A motion sensor can report many times while someone walks around a room.
Without grouping, History would show dozens of identical rows. With grouping,
RUBISE shows them as one **activity session**, such as "PIR motion, 12 events
over 40 s".

Grouping only changes how activity is shown. The alarm still reacts to the first
report straight away.

| Setting | What it does |
| --- | --- |
| **Compress repeated motion activity** | Turns grouping on or off. |
| **Default activity view** | **Grouped sessions** (easy to read) or **Raw events** (every single report). |
| **Default grouping policy** | Two timings used by every type set to **Use default**: **Start new session after** (if the sensor stays quiet this many seconds, the next report starts a new row) and **Maximum grouped session** (the longest one row can cover). |
| **Sensor type policies** | For each type (PIR motion, Motion, Door, Contact, Window, Generic activity), choose **Use default**, **Custom** timing, or **Disabled** (never grouped). |

By default only PIR motion and Motion are grouped. Doors, contacts, windows and
generic activity stay exact, so you can always see each open and close.

To change one sensor only, open it in [Sensors](sensors.md) and use its
**Activity coalescing** setting: **Use system default**, **Always group this
sensor** or **Never group this sensor**.

### External Platforms

This decides how Apple Home, Google Home and other platforms that use Home
Assistant's alarm entity may arm and disarm. You set up those platforms in
Home Assistant itself, not here.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/system-external-dark.webp">
  <img src="../images/manual/system-external-light.webp" width="760" alt="External Platforms set to Arm without PIN, disarm with PIN, with the alarm entity and the enabled modes.">
</picture>

| PIN policy | What it means |
| --- | --- |
| **Arm without PIN, disarm with PIN** | The default. Anyone can arm by voice or the Home app; disarming needs a PIN. |
| **Always require PIN** | Both need a PIN. |
| **Allow arm and disarm without PIN** | No PIN at all. Anyone who can talk to your voice assistant could disarm. Only use this if you trust everyone and every device with access. |

See [HomeKit and Google Home](../homekit-google.md).

## Security & Recovery

### Configuration Lock

Configuration Lock stops anyone from changing settings without an admin PIN.
Use it if other people can open the panel, for example family members with
Home Assistant accounts, or User profiles allowed to open Configuration from
the app.

When it's on, people can still open and read every tab. But every change asks
for an admin PIN or the optional Config Lock password: saves, deletes,
imports, resets, pairing approvals and the setup wizard.

To turn it on:

1. Make sure at least one enabled admin user has a PIN.
2. Choose **Enable Config Lock** and enter an admin PIN.
3. Optionally **Set config password**: a separate password for changes, so you
   don't have to share your admin PIN.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/system-config-lock-dark.webp">
  <img src="../images/manual/system-config-lock-light.webp" width="760" alt="Configuration Lock while it is off, with the Enable Config Lock button and fields for an admin PIN and a separate password.">
</picture>

While it's on:

- It asks every time. There is no "unlocked for 10 minutes" period.
- It locks the settings on every tab, including notification and device
  settings. Arming, disarming, notifications and sensor reports work as usual.
- In the RUBISE app, an administrator's app password works wherever the lock
  accepts an admin PIN. The Home Assistant panel takes only the PIN or the
  config password.
- **Disable Config Lock** needs an admin PIN. The config password alone can't
  turn it off.
- Too many wrong tries lock changes for a while; the panel shows until when.
- **Locked out?** In Home Assistant, go to **Settings → Devices & services →
  RUBISE Home Alarm → Configure** and use the recovery reset. It turns Config
  Lock off and deletes nothing else.

### Backup / Restore

A backup is a file with your RUBISE setup: users, zones, modes, sensors,
notifications and so on. Make one when everything works, and again before
upgrades or big changes.

**Make a backup:**

1. Select **Create backup**. Under **Backup scope**, choose what to include. **Full backup** is the
   simplest. Smaller choices include **Core alarm setup** (users, zones,
   modes, sensors), **RF Bridge only**, **Notifications**, **Recipes**,
   **SOS / Duress**, **ESPHome Manager**, **MQTT**, **Panel and card UI**, or
   **Custom sections** to tick exactly what you want.
2. Add a **Backup name** and an **Optional note**, such as "Before adding the
   garage sensors".
3. Optionally include History, the Configuration Audit Log, closed SOS
   incidents or RF evidence. These are left out unless you choose them.
4. Select **Download backup** and keep the `.rubisebackup` file somewhere safe, away from the
   Home Assistant machine.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/system-backup-dark.webp">
  <img src="../images/manual/system-backup-light.webp" width="760" alt="The Backup / Restore Assistant with a full backup chosen, a name, a note, and optional history and audit records.">
</picture>

**What a backup never contains:** PINs, Config Lock passwords, raw tag, card
and fingerprint data, tokens and service passwords. It also doesn't contain
the live alarm state. Even so, it describes your home's security setup, so
treat it as private.

**Tags from Recipes are different.** The backup includes the codes on your RUBISE
stickers and labels, so they keep working after a restore. Someone with the file
could copy such a tag, but still needs a PIN, a personal tag or a phone to arm
or disarm with it.

Because secrets are left out, after a restore:

- people who are still on this installation keep their PIN, tags, cards and
  fingerprints;
- other tags, cards and fingerprints come back disabled and marked
  **Relink required**: present each one again;
- users with no matching PIN on this installation are disabled until you give
  them a new PIN.

A guest's access times are part of the backup, so an expired guest stays
expired. Backups made before December 2026 didn't record them; people who are
still here then keep the times they have now.

If a restore would leave no permanent administrator who can sign in, for example
when the backup comes from another installation, the preview blocks the
restore. Restore without **Users**, or use **Merge safe** to keep your current
users.

**Restore a backup:**

1. Disarm the alarm. The **Safety** box must say **Ready**: no SOS, pairing or
   enrollment in progress. If it says **Blocked**, it lists what to finish
   first.
2. Select **Import / compare backup** and choose the file. **Validate backup**
   checks it.
3. Choose a **Restore mode**:
   - **Selective replace**: replace only the sections you tick.
   - **Merge safe**: add items you don't have yet, and refuse anything that
     would clash with what you have.
   - **Full replace**: replace the chosen sections exactly as stored in the
     backup.
4. Read the preview of what will change, then apply. With Configuration Lock
   on, this asks for authorization. It also asks for an admin PIN when the
   sections can affect who may disarm or who gets SOS alerts: **Users**,
   **SOS / Duress**, **System**, **Notifications**, **Escalation**, **Recipes**
   and **RF Bridge**.

A restore never turns Configuration Lock on or off.

If only your notification rules are broken, for example, use **Selective
replace** and tick only Notifications. Your users and sensors stay as they are.

Before any restore, RUBISE takes a recovery snapshot. If the
restore fails, it rolls back on its own. If the rollback fails too, restart
Home Assistant: RUBISE puts the snapshot back before the alarm starts.

### Local recovery snapshots

These are private copies of your exact setup, kept inside Home Assistant for a
quick undo. You can't download them and they only work on this installation, so
keep a downloaded backup as well.

- **Create local snapshot**: type `CREATE` to confirm.
- **Restore selected snapshot**: pick one, type `RESTORE` and enter an admin
  PIN. A snapshot brings back the users and PINs from that moment.

RUBISE keeps up to five snapshots. Normal ones expire after 7 days, and those
from a failed restore after 30. They are separate from the history snapshots
in [History](history.md).

### Fingerprint vault recovery

Only for [protected fingerprint readers](esphome.md#fingerprint-readers).
RUBISE keeps the passwords that unlock those modules in an encrypted vault, and
ordinary backups leave them out. If you move to a new Home Assistant without
the vault, the modules stay locked.

- **Export encrypted package** downloads the vault, protected by a passphrase
  you choose.
- **Import encrypted package** brings it back.
- **Restore raw vault and key** does the same from the two files in an old Home
  Assistant installation or its backup.

A preview shows what matches first. Only missing entries that belong to your
readers are restored, and each of those readers then needs a new live check.

> [!WARNING]
> Anyone with the package and its passphrase can unlock your fingerprint
> modules. Keep it offline, away from your other backups.

### Push services

When a phone can't reach Home Assistant, its backup delivery carries alerts
through a push service. Each phone chooses one in the app under **Settings →
Advanced → Delivery readiness → Push service** (see the [app guide](https://rubise.eu/app/)).
Alerts are end-to-end encrypted whichever service carries them. This card
decides which services phones in this home may use, and lists each phone's
choice.

**This home's Firebase project** lets Home Assistant send alerts through your
own Firebase project, with no RUBISE service in between. Google still carries
them. It works for Android phones. To set it up:

1. In the [Firebase console](https://console.firebase.google.com/), create a
   project (or use one you have).
2. Add an Android app with the package name `eu.rubise.homealarm`, then
   download its `google-services.json`.
3. In the Google Cloud console, under **Service accounts**, create an account
   with only the **Firebase Cloud Messaging API Admin** role, then add a JSON
   key to it and download the key file.
4. Here, choose both files and **Use this project**. Home Assistant asks Google
   whether the key works before it saves it. If Google refuses a key you just
   created, wait about five minutes and try again.
5. Choose the service on each phone.

[RUBISE Push Services](https://github.com/Durin-Dragonspire/RUBISE-Push-Services)
has the full illustrated guide, and a script that does steps 1 to 3 for you.
Afterwards the card shows your project:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/user-manual/push-services-dark.webp">
  <img src="../images/user-manual/push-services-light.webp" width="760" alt="The Push services card with a Firebase project, Allow UnifiedPush turned on, and the service each of three phones uses.">
</picture>

The key file can send notifications as your project. Home Assistant keeps it
private, never shows it again and leaves it out of backups. **Remove** forgets
it; phones that used it stop getting backup delivery until they choose another
service.

**Allow UnifiedPush** lets phones use a UnifiedPush distributor such as ntfy,
so no Google service carries alerts at all. It works for Android phones, and its
address must use `https`. The same guides explain how to use ntfy.sh or
[run your own ntfy server](https://github.com/Durin-Dragonspire/RUBISE-Push-Services/tree/main/unifiedpush).
Turn it off to stop every phone in this home from using it.

### Storage health

RUBISE saves its settings and history on the Home Assistant machine. Storage
health checks those saved files without changing them.

- **Status** shows **Valid** or **Needs attention**. Each issue says what it
  means and what to do next.
- It also shows storage use, free disk space and how fast data is growing.
- **Validate now** runs the check again.
- **Download safe diagnostics** saves a report without secrets. Do this
  before restoring or removing anything, and attach it when asking for help.
- **Recover alarm state** appears only if the alarm got stuck while arming
  (for example after a restart). It resumes the countdown, or finishes it if
  the time has passed. It never arms early.
- **Remove migration recovery** deletes an old copy kept from an upgrade.
  Only do this once everything has worked for a while; you have to type
  `REMOVE MIGRATION RECOVERY` to confirm.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/system-storage-dark.webp">
  <img src="../images/manual/system-storage-light.webp" width="760" alt="Storage health with the status Valid, no issues, and buttons to validate again, download diagnostics or open backups.">
</picture>

### Configuration Audit Log

The audit log records each settings change with the person and the time, and
the old and new values where that's safe. Secret values only show as
**Changed**, **Set** or **Not set**.

**Open audit log** shows the entries, with filters and an export to JSON or
CSV. Under **Audit settings**: **Audit log enabled**, **Retention period** (how
long to keep entries) and **Maximum entries**. Deleting old entries is itself
recorded.

Arming, alarms and sensor reports are in [Alarm History](history.md) instead.

## System & Diagnostics

- **Guided setup**: **Run guided setup** opens the setup wizard again, for
  example after a reset. See [Overview](overview.md#run-the-guided-setup).
- **Device Capability Registry**: a list of the Home Assistant devices that
  [Recipes](recipes.md) can control (lights, sirens, locks, scripts…), and
  what each can do. **Open registry** to review them, **Refresh capabilities**
  after adding devices, and use **Test action target** to try an action. A
  test of a siren or an unlock asks you to confirm first. If a device goes
  missing, it shows **Unavailable** and recipes skip it with a warning instead
  of failing.
- **System Info** and **Statistics**: versions, the alarm state and counts of
  users, sensors and so on. Useful when asking for help.
- The integration row shows the RUBISE Home Alarm version and its license.

### Panel synchronization

If two people have the panel open, or you have it open on a laptop and a
tablet, this keeps every browser showing the latest settings without a
reload.

- The status shows **Synchronized** when all is well. Other states include
  **Offline**, **Revision check needed** and **Synchronization error**.
- If someone else saves something different at the same moment, both changes are
  kept and nothing is asked. If you both changed the same setting, or one of you
  added or removed something, RUBISE asks: **Use current** keeps what the other
  person saved, **Apply mine** saves yours over it.
- If someone else saves while you still have unsaved edits, RUBISE shows **External
  changes detected**. Choose **Keep local edits** to put your edits on top of
  the newer version, or **Discard local edits and synchronize** to drop yours.
- **Synchronize now** checks straight away. **Copy safe diagnostics** copies a
  report without secrets, for troubleshooting.

## Technical details

- **Restoring Users or SOS / Duress** always needs the alarm admin PIN once an
  admin exists, even without Configuration Lock, because those sections hold
  PINs and roles.
- **Restore:** the preview expires after 15 minutes. A tag enrollment in
  progress also blocks a restore. Backups made before the rebrand still
  restore.
- **File format:** a `.rubisebackup` is a ZIP with `manifest.json` (format
  `rubise_system_backup` version 1, backup ID, versions, name up to 120
  characters, note up to 500, and a SHA-256 checksum per section) and one
  `sections/<id>.json` per section. Limits: 10 MiB file, 40 MiB unpacked,
  8 MiB per section. **Panel and card UI** covers the Alarm Card, History and
  System settings.
- **Audit log:** 180 days and 2,000 entries by default; maximum entries
  100–10,000; a retention of 0 keeps everything.
- **Configuration Lock:** 5 wrong tries lock changes for 60 seconds.
- **App access:** confirmed access to Configuration lasts 10 minutes.

## Related

- [Alarm History](history.md)
- [HomeKit and Google Home](../homekit-google.md)
- [Troubleshooting](../troubleshooting.md)
- [Glossary](../glossary.md)
