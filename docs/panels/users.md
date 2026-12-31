# Users

In the Users tab you add the people who can use the alarm, give them PINs and
decide what each of them may do.

Each person has a profile with a name, a **role** and a **PIN** (a number
code), so RUBISE knows who armed or disarmed. The same
profiles sign in to the [RUBISE phone app](https://rubise.eu/app/). Cards, tags and
fingerprints are added in [Credentials](credentials.md).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/tab-users-dark.webp">
  <img src="../images/manual/tab-users-light.webp" width="760" alt="The Users tab with four active people: Ana Ribeiro as Admin, and Miguel Ribeiro, Sofia Ribeiro and Teresa Costa as Users.">
</picture>

## Roles: who may do what

| Role | Can do | Give it to |
| --- | --- | --- |
| **Admin** | Arm, disarm, change PINs and approve protected configuration changes. Can open the configuration from the app. | The one or two people who look after the system. |
| **User** | Arm and disarm. | Everyone who lives in the home. |
| **Guest** | Arm only. | Someone who should be able to lock up but never switch the alarm off. |

Give people the lowest role that covers what they do every day. A tag, card or
fingerprint never gives anyone more than their role allows, and a disabled user
can't do anything.

Keep one Admin for setup and recovery, and use a separate **User** profile for
your own everyday arming. With one PIN per person you can change one person's
access without affecting anyone else, and History shows who armed or disarmed.

## What you see

- A summary at the top: how many users are **Active**, **Scheduled**,
  **Expired**, **Disabled** or **Temporary**.
- **Search users** and filters (All, Active, Scheduled, Expired, Disabled,
  Temporary only).
- One card per person, showing the role, **PIN configured** or **No PIN**, and
  how many credentials they have. Expand a card to see **Access and
  permissions**, **Authentication**, **Security status** and their
  credentials.
- **Add user** and **Add temporary guest** buttons.
- **PIN Lockout** settings.

| Status | Meaning |
| --- | --- |
| **Active** | The person can use the alarm now. |
| **Scheduled** | A temporary profile whose time window hasn't started yet. |
| **Expired** | A temporary profile whose time window has ended. |
| **Disabled** | Switched off. Their PIN and credentials don't work. |

## Common tasks

### Add a person

1. Select **Add user**. You are asked for an admin PIN.
2. Enter the name, choose the role and type a PIN.
3. Save, and check that the card shows the role and **PIN configured**.

PIN rules:

- digits only;
- 4 to 10 digits;
- not used by any other user, including disabled ones;
- not the same as the SOS or duress PIN while SOS / Duress is on.

The first administrator's PIN is chosen when you add the integration. It must
be 6–12 digits, and obvious PINs such as `123456` are refused. (Later PIN
changes in Users follow the 4–10 digit rule, so an 11- or 12-digit setup PIN
can't be set again from Users.) There is no known default admin PIN.

Never put a PIN in a person's name.

### Change someone's name, role or PIN

- **Edit** changes the name and role. Changing the role changes what the
  person can do straight away, and RUBISE warns you first.
- **Manage PIN** sets a new PIN. It asks for an admin PIN. Each person can also
  change their own PIN and app password in the RUBISE app.

### Switch someone off, or remove them

- Turn off **User enabled** to stop a person for now, for example a lost phone
  or a cleaner who left. Their PIN and credentials stop working at once, and
  phones assigned to them get no more notifications, in the RUBISE app or the
  Home Assistant Companion app. Everything is kept for later.
- **Delete** removes the person and their PIN. It needs an admin PIN. RUBISE
  refuses while the person still has credentials, Phone Departure profiles,
  a tag enrollment in progress or assigned phones: remove those first, so
  nothing is left pointing at a deleted person.

The last enabled Admin cannot be disabled or removed, so you can't lock
yourself out.

### Give a visitor temporary access

**Add temporary guest** creates a profile that only works during a time window.
Use it for a cleaner, a dog walker or a contractor.

1. Select **Add temporary guest**.
2. Pick a quick duration (**2 hours**, **4 hours**, **1 day**, **Weekend**,
   **1 week**) or set **Starts** and **Ends** yourself. An end time is
   required.
3. Choose the role and set a PIN.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/user-temporary-dark.webp">
  <img src="../images/manual/user-temporary-light.webp" width="480" alt="The Add temporary guest dialog for a cleaner: name, PIN, the Guest role, and temporary access set to 4 hours with start and end times.">
</picture>

How temporary access works:

- The standard **Guest** role can only arm. If the visitor must also disarm,
  give the temporary profile the **User** role.
- The window applies to every credential the person has: PIN, tag, card and
  fingerprint. Outside it, phones assigned to them get no notifications.
- Outside the window, the credential is refused as unavailable. That does not
  count as a wrong PIN and does not add to the lockout.
- When the window ends, nothing happens to the alarm. Expiry never arms or
  disarms, and doesn't delete the person. Expired profiles stay in the list so
  you can reuse or delete them.
- The window is one start and one end. For a regular visitor, such as every
  Tuesday, extend the window each time, or use a normal User profile.

Prefer one temporary profile per person over one shared Guest PIN. With a
shared PIN, History can't tell people apart.

You can also turn on **Enable temporary access** for an existing user to give
them a window.

### Mark someone as absent

When a household member is away, for example on a week's trip, choose
**Absent…** on their card. Pick an end date and time, or leave it until someone
ends it, then confirm with an admin PIN. The app offers the same under
**Settings → Absent household members**.

While someone is absent:

- They get no alarm notifications. That covers arming, disarming, entry delay,
  the alarm itself, reminders, escalation and Sensor Alerts. Notification
  History lists these sends as skipped.
- SOS and duress alerts still reach them if they are an SOS recipient.
- Phone Departure ignores them. Their departure rules pause, and they don't
  block arming for everyone else.
- They can still open the app and arm or disarm with their PIN. Their phone
  shows that they are marked Absent.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/user-absent-dark.webp">
  <img src="../images/manual/user-absent-light.webp" width="480" alt="The Absent dialog for Sofia Ribeiro, with what changes while they are away, an end date and time, and Until someone ends it as the other choice.">
</picture>

The absence ends by itself at the chosen time, even if Home Assistant was off
then. Ending it early also needs an admin PIN.

**Household safeguard.** If everyone in the household is marked absent, Absent
goes **on hold** and alerts reach everyone again, so that a break-in doesn't go
unnoticed. The household is every enabled person with their own phone
or notification target in RUBISE. A visitor whose temporary access has ended
doesn't count. This safeguard is on by default, and you can
turn it off under **Absent household members**. Absent is never set
automatically. For a trip where everyone leaves, arm **Away** or **Vacation**
instead.

**When only absent people are left to tell.** If others are home but a rule
names only absent people, an alarm, an entry delay or a Critical or Emergency
Sensor Alert still goes to them. The **Security Admin** group first uses the
phones of administrators who aren't absent, even if they aren't in the group.
Less urgent alerts are skipped. This also follows the household safeguard:
turn it off and absent people get no alarm alerts at all.

For automations, the alarm entity has the attributes `absent_users` and
`absence_on_hold`; see [automations](../automations.md). Absences are also
written to the activity log.

### Set the PIN lockout

**PIN Lockout** stops people guessing PINs. After too many wrong PINs, RUBISE
refuses PINs for a while. The lockout applies to the whole system, not to one
person: every keypad, phone and dashboard is locked together.

| Setting | Meaning | Default |
| --- | --- | --- |
| **Enable lockout** | Turns on locking after repeated failures. | On |
| **Log failed attempts** | Records each failed PIN in the activity history. | On |
| **Max failures before lockout** | Wrong PINs in a row before the first lockout (1–50). | 5 |
| **Initial lockout duration** | Length of the first lockout, in seconds. | 30 |
| **Escalation multiplier** | Each later lockout lasts this many times longer. | 2 |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/user-lockout-dark.webp">
  <img src="../images/manual/user-lockout-light.webp" width="760" alt="PIN Lockout with the defaults: 5 failures before lockout, 30 seconds for the first lockout, and each later one twice as long.">
</picture>

With the defaults: 5 wrong PINs lock for 30 seconds, the next lockout lasts 60,
then 120, and so on. A lockout ends by itself when its time runs out. A correct
PIN resets the counter. During a lockout, an admin PIN still works. Other
users are refused even with the right PIN.

A tag or card that isn't recognized doesn't count as a wrong PIN.

Fewer failures or a longer lockout make guessing harder, but can also block
someone who mistypes. Don't turn the lockout off just to make testing easier;
use a test user instead.

## Phone app sign-in

Each profile is also an account in the RUBISE app. After signing in to Home
Assistant, the app lists the profiles that person may use.

- A User or Guest profile without an app password signs in with its PIN.
- An **Admin** needs an app password. Admins can't sign in to the app with
  their alarm PIN.
- An app password has 8 to 128 characters and can't be only digits, so that it
  is never mistaken for a PIN. Someone with a password always signs in with it,
  not with their PIN.
- When the app asks for an administrator, for example to set up an Alarm Panel,
  open its settings or approve a schedule, it takes either an admin PIN or any
  administrator's app password. The Home Assistant panel, keypads and disarming
  still take the PIN.
- If you go back to an older version of the RUBISE integration, passwords under
  15 characters stop working until you update again or reset them.
- **Reset password** shows a one-time setup code. The person enters it in the
  app within 15 minutes and chooses a new password. The reset signs the profile
  out everywhere. Use it when someone forgot their app password or lost a
  phone.
- **Allow personal phone registration** decides whether the person can add new
  personal phones themselves. Turning it off doesn't remove phones they already
  have.
- **Link HA user** connects a Home Assistant account to the profile. Anyone who
  can sign in to that Home Assistant account then enters this profile
  automatically from an approved personal phone. Only link a shared account if
  everyone who uses it may do that.

## Test a new person safely

1. Do it while the alarm is disarmed, with another way to disarm at hand.
2. Check the person is enabled and their status is **Active**.
3. Arm a mode, then let them disarm with their own PIN (if their role allows).
4. Check [History](history.md) shows their name.

> [!WARNING]
> Warn your household before testing lockout, duress or SOS: those can send
> real emergency messages.

## When someone can't get in

Check in this order:

1. **Is the person enabled?** Disabled users are refused.
2. **Is their window open?** Scheduled and Expired temporary profiles are
   refused.
3. **Does the role allow it?** A Guest can't disarm.
4. **Is the PIN right?** Set it again with **Manage PIN** if unsure.
5. **Is there a lockout?** Wait, or use an admin PIN.
6. **Tag or fingerprint ignored?** See [Credentials](credentials.md).

If someone got in who shouldn't have, disable them first, then check their
credentials and recent activity before switching anything back on.

## Technical details

- **PIN storage:** PINs are hashed with PBKDF2-SHA256 (260,000 iterations)
  and can't be read back.
- **Roles:** at least one enabled Admin *without* a time window must remain;
  a temporary Admin doesn't count. A disabled user, or an unknown role, has no
  permissions. RUBISE roles are separate from Home Assistant roles: only Home
  Assistant administrators can open the panel at all.
- **Lockout ranges:** initial duration 1–86,400 s, multiplier 1–100, and no
  single lockout lasts longer than 86,400 s (24 h).
- **Lockout rules:**
  - A correct PIN resets the failure count and the escalation level.
  - Separately, 15 wrong PINs within any hour cause a lockout, even with
    correct PINs in between.
  - During a lockout only 3 wrong tries against the admin override are
    allowed; after that no PIN is checked until it ends.
  - SOS and duress PINs still work during a lockout by default.
- **After a restart:** the lockout end time is saved, so a lockout
  continues. The one-hour window and the admin override budget are kept in
  memory and start fresh.
- **Temporary access:** times are stored in UTC and shown in Home Assistant's
  time zone. The end must be after the start.
- **Events:** `home_alarm_security_alert` fires with `event_type` set to
  `failed_pin`, `lockout_triggered` (with `lock_duration_seconds` and
  `lockout_count`) or `access_rejected_locked`. See
  [Events](../reference/events.md).

## Help

**? Help** in the panel has more examples, safe tests and troubleshooting.

## Related

- [Credentials](credentials.md): cards, tags and fingerprints.
- [SOS / Duress](sos.md): duress and SOS PINs.
- [Safety and security](../safety-and-security.md)
