# Credentials

With Credentials, people can use a tag, a card, a code or a fingerprint instead
of typing a PIN.

The tab opens the **Credential Manager**, which handles:

- **NFC tags and stickers**, read by a phone or an NFC reader;
- **RFID cards and key fobs**, read by an RFID reader;
- **QR codes and barcodes**, read by a wall tablet's camera;
- **fingerprints**, read by a fingerprint sensor.

It also manages the **readers**, the devices that read them. Every credential
belongs to a person in [Users](users.md) and can never do more than that
person's role allows. PINs stay in Users.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/tab-credential-manager-dark.webp">
  <img src="../images/manual/tab-credential-manager-light.webp" width="760" alt="The Credential Manager tab with Add tag or fingerprint, Activity, Test and Help, the Credentials, Reader bindings and Users help views, the number of personal tags and action tags, and the household's tags grouped by person.">
</picture>

## Before you start: what you need

You need at least one reader:

| Reader | Where it comes from |
| --- | --- |
| An ESPHome RFID reader, keypad with RFID, or fingerprint sensor | Built and added in [ESPHome Manager](esphome.md). |
| An MQTT tag reader | Set up in [MQTT Manager](mqtt.md) → Tag Readers. |
| A phone with the Home Assistant Companion app, or another device that sends Home Assistant `tag_scanned` events | Found with **Find readers** here. |
| A tablet running the RUBISE app as an **Alarm Panel** (camera and NFC) | Set up in the [RUBISE app](https://rubise.eu/app/). It appears here by itself. |

## What you see

- **Credentials**: every tag, card and fingerprint in one list. People come
  first, each with their own; people without any are hidden. Then:
  - **Tags that run actions**: what each tag does, whether it's on and who used
    it last. **Edit in Recipes** opens it where you set it up, and **Sticker and
    label** shows its QR code to print or save.
  - **Home Assistant tags**: tags Home Assistant knows and RUBISE has no settings
    for. **Give it actions** makes one run actions, and **Make it personal**
    gives it to a person.
- **Reader bindings**: every reader, grouped by source (ESPHome, MQTT, Home Assistant
  tags and others). Here you decide what each reader may do.
- **Users help**: the credential guide.
- Buttons in the header: **Add tag or fingerprint**, **Scan on alarm
  panel** (add one by scanning it on a wall tablet; shown when an Alarm Panel
  is connected), **Activity** (recent scans) and **Test** (try a credential
  without doing anything).

Search and the filters cover tags that run actions too. **Runs actions** shows
only those, and choosing a person also shows the action tags limited to them.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/credential-card-dark.webp">
  <img src="../images/manual/credential-card-light.webp" width="760" alt="Ana Ribeiro's credentials: an active keyring tag with an Authorization policy button, and a disabled spare tag with an Enable button.">
</picture>

## What a scan can do

When someone scans a tag or finger, RUBISE first works out who it is. The
credential's **behavior** then decides what happens:

| Behavior | What a scan does | Example |
| --- | --- | --- |
| **Identify only** | Records who scanned. Nothing else happens. | Logging who came home. |
| **Authentication** | Approves that person's next alarm action at a nearby control, for a short window (30 seconds by default). | Scan your tag, then press Disarm on the wall tablet without typing a PIN. |
| **Direct action** | Arms or disarms straight away. **Single action** always does the same thing (for example, always disarm). **State-aware Arm / Disarm** arms when disarmed and disarms when armed. A second scan during the exit delay cancels arming. | Tap your tag on the reader by the door to arm or disarm. |

**Additional verification** can ask for a PIN after the scan (**Credential,
then PIN**), which is safer, or accept the credential alone (**Credential
only**). With **Credential, then PIN**, the scan does nothing by itself, even
for a **Direct action**: choose the action at a control and enter the PIN of the
person who scanned.

These rules apply to tags and fingerprints alike.

### Where an Authentication approval works

The approval is used up by the first matching action. It only works at
interactive alarm controls: the Smart Alarm Card, Home Assistant alarm
controls, ESPHome keypads and the RUBISE app.

- **Linked**: only at the controls tied to that reader. For a keypad with a
  built-in reader, that's the keypad itself.
- **Selected**: only at the controls you tick.
- **Any**: at any supported control.

Recipes, schedules, MQTT commands and background automations can never use an
approval. Approvals are lost when Home Assistant restarts.

### Which setting wins

A behavior can be set in several places. The most specific wins:

1. A **credential and reader override**: one credential at one reader.
2. The credential's own behavior. A new tag has none yet, so it follows the
   next levels until you choose one.
3. The reader's behavior, under **Configure reader behavior**.
4. The **Safe system fallback**, when nothing above decides.

A setting that inherits passes the decision to the next level.

**Reader trust** sets the most a reader may do: untrusted, identify only,
authentication, or direct action. You can limit a reader in the garden to
Identify only, for example, whatever its credentials would allow elsewhere.

Every scan is also checked against the person's role, their access window,
the alarm state and the normal sensor checks.

## Common tasks

### Add a reader

1. Open **Reader bindings** and select **Find readers** → **Find likely readers**.
   RUBISE lists Home Assistant devices that send tag scans, and managed
   ESPHome readers. **Show all HA devices** widens the list.
2. Select **Add disabled** on the reader you want.
3. Enable the reader and choose its trust and default behavior.

Other ways in:

- **ESPHome** readers appear once the device is added in
  [ESPHome Manager](esphome.md).
- **MQTT** readers come from [MQTT Manager](mqtt.md) → Tag Readers.
- A **Home Assistant** reader is also learned from its first scan. A phone with
  the Companion app becomes a reader when it scans a tag.
- **Advanced: add by Home Assistant device ID** adds one by hand.

New readers you find or add start **disabled** and set to Identify only, so
a new device can't disarm the alarm until you allow it. The one exception is the
built-in **Home Assistant tags** reader: it's enabled, trusted to identify
people only, and accepts Admin and User profiles (not Guests).

### Enroll a tag or card

1. Select **Add tag or fingerprint** and leave **Show who someone is** chosen.
   **Run actions** opens a new tag in [Recipes](recipes.md#make-a-tag) instead.
   Choose the owner and whether it's a **Tag** or an **RFID** card. **Enroll
   credential** next to a person does the same for that person.
2. Choose the reader and scan the same tag twice. The first scan shows
   **1 of 2**, and the second matching scan saves it.
3. Find the new row under **Credentials** and choose its behavior.

A tag is either personal or runs actions, never both. If you scan one that
already runs actions, it isn't registered, and **Show this tag** opens it.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/credential-enroll-dark.webp">
  <img src="../images/manual/credential-enroll-light.webp" width="480" alt="The first step of Add credential: Show who someone is, or Run actions. Ana Ribeiro is chosen as the owner, with Tag, RFID and Fingerprint as the types.">
</picture>

Check that the reader and the person shown are right before you confirm.

Scanning with a phone? RUBISE adds the phone as its own reader the first time
it scans a tag, turned off. If the wizard says the scan came from your phone,
cancel, enable the phone under **Reader bindings**, then enroll again and choose
it as the reader.

Tags that are already registered keep working at the other readers while you
enroll. A tag you revoked works again once you link it to the same credential.

The reader decides how strong the credential is:

- A **PN532** reader checks both the tag's UID (its serial number) and its
  stored content. These credentials show **UID + NDEF protected**.
- **RC522** readers and Home Assistant tag events check the UID only. These
  credentials show **UID only · weaker**, because a UID can be copied. To
  upgrade one, enroll it again on a PN532 reader. It keeps its owner and
  history.

A credential can have several tags. Each keeps its own check, so linking
another tag never changes the first one. The badge shows the weakest tag;
**Aliases** marks the protected ones. Enrolling a protected tag again on
a reader that can't check its content is refused.

### Use an action tag at a reader

A tag from [Recipes → Tags](recipes.md#make-a-tag) can also work at an ESPHome,
MQTT or Home Assistant tag reader, for example to turn off the lights at the
front door.

1. Edit the tag and choose the reader under **Also at these tag readers**. Until
   you do, the reader ignores the tag.
2. Scan the tag at the reader. Simple actions run at once.
3. If the tag arms, disarms, opens something or is set to **Ask who it is**, scan
   your own tag or finger at the same reader within 20 seconds. Nothing happens
   until you do.

Your own tag then follows the reader's usual rules, so your role, access times
and the sensor checks still count. If the alarm changes or another tag is
scanned at that reader in between, start again. At a reader that also asks for a
PIN, or is set to **Identify only**, only the simple tags work.

Which tag to use depends on the reader:

- **PN532** readers with RUBISE firmware read the link on a sticker you wrote in
  the app.
- **RC522** readers, and most MQTT and Zigbee ones, only read the number of the
  chip. For those, open the tag in the app, choose **Use a tag you already
  have**, and scan a card or blank sticker with the phone. Without the app,
  choose a tag that Home Assistant already knows under **The tag** in Recipes.

A phone with Home Assistant's Companion app isn't such a reader. It can
read your own tag, but never runs a tag's actions.

### Scan on an Alarm Panel

The easiest way to add a QR code, barcode or NFC tag is to scan it once on a
wall tablet that runs the RUBISE app as an **Alarm Panel**. It uses the
tablet's camera (front camera unless changed in the app) or its NFC reader, and
reads RUBISE codes, Home Assistant tags, NFC tags and ordinary QR codes and
barcodes.

1. Select **Scan on alarm panel** in the header. (You can also select
   **Add tag or fingerprint** and pick a tablet under **Or scan with an alarm panel
   tablet**.)
2. Choose the owner, check the tablet, add a label if you like, and confirm
   with the admin PIN.
3. The tablet opens a scanner that names the person. Hold the code or tag to
   its camera or NFC reader once.
4. The dialog shows the result. If the code or tag already belongs to someone,
   nothing is changed.

While you scan:

- The tablet has two minutes. Closing the dialog cancels the request, and a
  tablet handles one request at a time.
- The tablet needs no PIN of its own: the request carries your admin approval.
- If the alarm goes off, the scanner closes so the alarm screen stays visible.
- Printed QR codes and barcodes can be copied or photographed. Use them where a
  copy is an acceptable risk, and use NFC tags or a fingerprint where it isn't.

### Use a code or tag at an Alarm Panel

A registered code or tag works at a tablet once that tablet's scanners may be
used for the alarm. Turn this on once per tablet: in the app, **Register codes
and tags** → **Use this panel's scanners to arm and disarm** (or under
**Reader bindings** here, plus the reader switches on the tablet).

Then, on the tablet, press the scan icon at the top of the alarm screen, left of
the connection status, and hold the code or tag to the scanner that opens. If
the alarm is on, this disarms it. If it is off and there are several arm modes,
choose one after the scan. The action runs once RUBISE recognizes the person,
within the limits of their role.

A narrow screen has no scan icon. There, press **Arm** or
**Disarm** and choose **Scan a code or tag**. If the PIN keypad opens instead,
press **Other ways** first.

NFC tags are quicker on Android tablets, because no scanner has to be open:

- **Alarm armed, arming or going off:** hold the tag to the tablet on the
  alarm screen to disarm.
- **Alarm off:** hold the tag to the tablet, then choose the arm mode. Or press
  the arm mode first and hold the tag to the tablet while the sheet shows.
- **Reader set to a direct action** (under **Reader bindings** here): the tag does that
  action, for example arming when off and disarming when on.

This uses NFC only while the alarm screen or that sheet is showing. It can be
turned off with **Read NFC tags on the alarm screen** in the tablet's panel
settings. iPhones and iPads always need the scanner, because iOS only reads
NFC tags in its own sheet. Tablets without NFC use QR codes and barcodes.

On a Personal phone, only the owner's own codes and tags work, and they do the
same as the phone's Arm and Disarm buttons. Both devices can also scan tags that
run actions, such as one that turns off the lights. Set those up under
[Recipes → Tags](recipes.md#make-a-tag). A tag can be one or the other: a
personal tag can't run actions.

### Register from the app

Alarm Panels and administrators' phones can register codes and tags without
the Users panel:

- **On an Alarm Panel:** **Settings** → **Alarm Panel** → **Credential
  readers**, then **Register codes and tags**.
- **On an administrator's phone or an Alarm Panel:** **Tools** → **Tags** →
  **New tag** → **Show who someone is**. A phone offers it when its Home
  Assistant user is an administrator or its RUBISE user has the Admin role.
  Select a tag under **Personal tags** to add another code to it.

Unlock with the admin PIN or an administrator's app password (while Config Lock
is on, with what the lock accepts); admin access lasts ten minutes. Choose the person, then **New
credential** or **Add to** one of theirs, scan, check the type and masked
value, and select **Register**.

On a panel, **Use this panel's scanners to arm and disarm** turns on and trusts
the panel's camera and NFC readers, the same as doing it under **Reader bindings**.
Registered codes and tags then work at that panel. The panel opens its scanner
on the front camera; change it in the app under **Alarm Panel settings** →
**Scanner camera**.

### Enroll a fingerprint

Before you start:

1. In Home Assistant, open the reader's ESPHome entry and turn on **Allow the
   device to perform Home Assistant actions**.
2. Protect the module in [ESPHome Manager](esphome.md#fingerprint-readers).

Then:

1. Select **Add tag or fingerprint**. Choose the owner, **Fingerprint** and the
   fingerprint reader.
2. Place the finger when asked. After **1 of 2**, lift it and place it again.
3. Wait for the success message. You have three minutes.

RUBISE only stores which person owns which slot on which reader. The
fingerprint itself stays on the sensor. Deleting a fingerprint ends its access
at once and erases it from the sensor. If the reader is offline, the erasure
waits until it is back.

Disabling a fingerprint keeps its slot. If the slot was reused before, RUBISE
refuses to enable the old fingerprint: delete it and enroll the finger again.

If enrollment says the reader isn't ready, **Refresh firmware status** runs a
live check. Check the wiring (TX/RX pins as set in the YAML Builder, by default 57,600
baud), the power supply and the sensor's free slots.

### Set what credentials do by default

Both settings are under **Reader bindings**:

- **Safe system fallback** covers every credential and reader that has no
  behavior of its own.
- **Credential defaults** lists each credential. **Configure default** sets what
  that one does on every compatible reader.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/credential-defaults-dark.webp">
  <img src="../images/manual/credential-defaults-light.webp" width="760" alt="Safe system fallback set to Authentication, with Direct action and Identify only as the other choices, and a Configure default button for each credential below it.">
</picture>

Start with **Identify only** or **Authentication**, and give **Direct action**
only to credentials and readers you trust. An override on one credential at one
reader still wins.

### Let a phone approve notification buttons

**Personal Companion devices** lets a phone with the Home Assistant Companion
app approve buttons on alarm notifications (such as **Disarm**) with the phone's
own fingerprint, face or unlock code instead of a RUBISE PIN.

1. Add the phone as a notification device in [Devices](devices.md) first.
2. In **Personal Companion devices**, select **Configure security** on the
   phone.
3. Choose the **Assigned RUBISE user** and set **Device usage profile** to
   **Personal**.
4. Turn on **Secure device approval** and choose the **Default
   protected-action policy**: **RUBISE PIN**, **Secure device approval**, or
   **Secure device, with PIN fallback**. **Per-action overrides** can set a
   different policy for Disarm or each arm mode.
5. Select **Check readiness**.

Only assign a phone that one person controls. Shared tablets (**Alarm Panel**)
and **Notification Only** devices can't approve. Each approval works once, for
one action on one alarm. SOS acknowledge and clear keep their own rules.

The RUBISE phone app sets this up itself; see [Devices](devices.md#connect-a-phone).

### Check a credential before relying on it

- **Test** shows who a tag or fingerprint belongs to. Choose a reader, select
  **Start test** and scan. For two minutes, scans at that reader only show a
  result: who it is, what the scan would normally do, or why it would be
  refused. They don't arm, disarm or create an approval. Other readers work as
  usual. A tag that runs actions shows its name, and its actions don't run.
  The alarm must be disarmed; if it gets armed or goes off, the test ends
  and scans work normally again. Closing the dialog also ends it.
- **Check without scanning**, in the same dialog, shows what a credential would
  be allowed to do at a reader, without a tag or finger.
- **Activity** shows recent scans, which reader saw them and why a scan was
  refused. Tags that run actions are listed by name, also when they were used
  with the app; choose **Tags that run actions** in the credential filter to see
  only those. It keeps 30 days.

If a credential doesn't work, check:

1. its owner is enabled and inside their access window;
2. the credential is enabled;
3. the reader is enabled, available and trusted enough for the behavior;
4. the behavior allows that action at that control.

"Action denied" after a successful scan means RUBISE recognized the person, but
their role or the behavior doesn't allow that action.

### When a tag is lost

Disable it straight away and check that its status changed. Disabling keeps
the record and its history. Then enroll a replacement. The person's PIN and
other credentials keep working.

### Remove a reader

**Remove source** retires a reader. It is disabled, and its overrides stop
applying. Credentials and activity are kept, and a later scan won't bring it
back. **Restore reader** returns it, still disabled. **Forget stale reader**
deletes the record for good, so the reader can be found again later.

## Privacy

The panel only shows masked identifiers. Raw tag IDs, UIDs and fingerprint data
are never shown, logged or included in backups. Unknown tags and unknown readers
do nothing and don't count toward PIN lockout.

Scans don't count as PIN attempts. They keep working during a PIN lockout,
unless the credential or its owner is disabled or the reader also asks for a
PIN.

## Technical details

- **Per reader:** a scan cooldown (default 2 s, 0–3,600 s) ignores repeated
  scans, and a list of allowed roles can refuse some roles.
- **Ranges:** the authentication window is 5–120 s (default 30). With
  **Credential, then PIN**, the PIN must follow within 60 s. After that, or at a
  control the reader isn't linked to, a PIN works as it does without a scan. Tag enrollment
  allows 120 s to scan and 300 s to confirm. A scan on an Alarm Panel allows
  120 s.
- **Codes from the app:** an ordinary QR code or barcode (1–512 printable
  characters, format `scanned_code_v1`) is stored like a Home Assistant tag ID:
  as a keyed hash with a masked value. Registrations from the app are recorded
  in the credential audit log with the admin or panel that made them.
- **Activity log:** kept 1–90 days (default 30), and 20–1,000 records
  (default 1,000).
- **Events:** `home_alarm_credential_authenticated`,
  `home_alarm_credential_denied`, `home_alarm_credential_pin_required` and
  the `home_alarm_credential_enrollment_*` events. See
  [Events](../reference/events.md).

## Related

- [ESPHome Manager](esphome.md): reader hardware and fingerprint module
  protection.
- [MQTT Manager](mqtt.md): MQTT tag readers.
- [Users](users.md): owners, roles and access windows.
