# Privacy

RUBISE stores your alarm data in your own Home Assistant and sends nothing to
anyone unless you set it up. This page lists what it stores, and what it keeps
out of screens, notifications, logs and backups.

## Summary

- **Storage.** RUBISE runs inside your Home Assistant and stores
  its data there. It doesn't collect usage data.
- **Secrets.** PINs, tag and card numbers, and fingerprint
  data are stored in a protected form and never appear in the panel,
  notifications, history or downloaded backups. (Paired 433 MHz sensor codes
  may be in a backup; see below.)
- **Location.** Phone departure uses Home Assistant's own
  location data. Phone coordinates aren't stored unless you turn that on.
- **Cloud.** The phone app's **Backup delivery** sends alerts
  through a push service only if you turn it on, and they're encrypted so
  only your Home Assistant and your app can read them. Each phone chooses the
  service: RUBISE cloud, your household's own Firebase project, or
  UnifiedPush, which uses no Google service at all. See the
  [app guide](https://rubise.eu/app/).
- **The developer.** RUBISE's developer collects no
  personally identifiable information about you and has no interest in your
  data. The only exception is the optional RUBISE cloud delivery service,
  which handles push tokens, alerts it can't read, and short-lived delivery
  counters. Any other collection of personal data would be unintentional.
  Once the developer becomes aware of it, through a report or otherwise, the
  data will be deleted without undue delay and the cause corrected. Write to
  privacy@rubise.eu if you believe the developer holds data about you. The
  [safety notice and disclaimer](../DISCLAIMER.md) says the same in its
  section 10.

## Phone departure arming

Phone departure arming checks whether phones are inside Home Assistant's
**Home** zone, using the location data Home Assistant already has.

- **The Home zone map** in Recipes only shows the current Home zone and phone
  positions. Nothing on it is saved to RUBISE storage, history, audit logs,
  notifications, exports or diagnostics. The map is never used to decide
  whether to arm.
- **Fresh location checks:** if a phone's location looks out of date, RUBISE
  can ask that phone for a one-time update. It records only whether the update
  was requested, accepted or timed out, never the coordinates. An update is
  never treated as permission to arm.
- **Wi-Fi hints** only help decide when to check sooner. Losing Wi-Fi is never
  treated as "left home".
- **Departure activity history** is a short-lived troubleshooting log, so an
  admin can see when someone left, came back and whether arming happened.
  Detailed tracker updates are optional, per profile.
- **Coordinate snapshots** are off by default. If you turn them on,
  approximate positions are rounded before saving, and exact positions need
  an extra confirmation. Coordinates never appear in the history list,
  notifications, Alarm History, logs or normal diagnostics. Only one
  authorized detail view can show a saved snapshot. RUBISE's own backups
  leave them out by default, but a full Home Assistant backup may still
  include RUBISE's stored data.

## PINs, tags and fingerprints

PINs, emergency PINs, tag IDs, card numbers, fingerprint templates and other
credential secrets are never shown in the panel, in notifications, in history
rows or in backups. RUBISE stores them in a protected (hashed) form instead
of the original:

- PINs use PBKDF2-SHA256 with 260,000 rounds. This makes guessing slow, but a
  short PIN can still be guessed offline by someone who has a copy of the
  storage file.
- Tag and card numbers use HMAC-SHA256 with a secret kept in the same
  storage.

Protect Home Assistant's `.storage` folder and its backups as carefully as the
alarm.

## Backups

A downloaded `.rubisebackup` file contains your configuration. You can
choose to add some history, the audit log (with secrets removed), closed SOS
records and RF evidence.

It never contains:

- PINs, Config Lock passwords, or credential secrets of any kind;
- notification and service passwords or tokens;
- MQTT and Home Assistant secrets;
- the current alarm or SOS state, or pairing in progress;
- phone coordinates.

Notification previews in exported history are hidden. Credentials in a backup
only carry what's needed to relink them, so they restore disabled and can't
arm or disarm until an administrator relinks them. RF sensor codes may be
included so paired 433 MHz sensors can be rebuilt; the panel masks them in
previews.

**Local recovery snapshots** are different: exact private copies kept inside
Home Assistant for undo. They may contain sensitive data, can't be downloaded
and expire on their own.

See [System → Backup / Restore](panels/system.md#backup--restore).

## Notifications

- Messages are built from your templates. PINs, credential secrets and tag or
  card numbers can't be put into a message, even by mistake.
- **Notification History** keeps short-lived delivery records, not the full
  messages. A record can show that Home Assistant accepted the alert and, for
  compatible phones, that the phone received it. It can't show that a person
  read it.
- Matching receipts to alerts uses random delivery IDs and safe details such
  as device names and times. It never uses PINs, action tokens, tag numbers,
  webhook addresses, GPS coordinates or message text.
