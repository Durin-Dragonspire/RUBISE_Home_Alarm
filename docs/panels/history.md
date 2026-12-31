# Alarm History

Alarm History records every arm, disarm, alarm, sensor report and emergency,
with the time and the person or sensor behind it.

Changes to settings are kept separately, in the Configuration Audit Log in
[System](system.md).

RUBISE always records history in the background, but the view is off by default.
Turn on the tab or the sidebar entry below to see it.

## Turn it on

- **As a tab in the panel**: **System → Interface → Panel tabs**, turn on
  **Alarm History**. The tab appears straight away.
- **As its own sidebar entry** (`/alarm-history`): **System → Interface →
  Sidebar Panels**, turn on **Alarm History panel**. Then reload the
  integration and refresh the browser. Unlike the main panel, this sidebar
  entry is visible to *every* Home Assistant user, not only administrators.

You can use either or both. They show the same data and settings. **Open
History** on [Overview](overview.md) jumps to it.

## The views

| View | Shows |
| --- | --- |
| **Timeline** | Everything in order: alarm state changes, sensors, users, actions, SOS and maintenance. Start here. |
| **Alarms** | Each alarm, with what triggered it and what followed. **Replay Mode** plays it back step by step, like a recording; **Stop** ends it. |
| **Sensors** | Activity per sensor. |
| **Users** | Who armed, disarmed or failed a PIN. |
| **Heatmap** | When each sensor is active over 7, 14 or 30 days. Hiding a row only hides it from the view. |
| **Maintenance** | Retention, cleanup, recovery snapshots and save intervals. |

Search in the header filters every view. You can also export CSV, print a date
or type range, and browse by calendar. **Appearance** sets light or dark mode,
the theme and the event colors. **Barebones** is a lighter mode for slow
tablets and wall panels.

Motion bursts show as one activity session. The raw reports are still kept.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/history-timeline-dark.webp">
  <img src="../images/manual/history-timeline-light.webp" width="760" alt="Alarm History, Timeline: today's events with the sensor event, user action, alarm trigger and triggered sensor filters, recent days to jump to, and each event with Details and Replay.">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/history-heatmap-dark.webp">
  <img src="../images/manual/history-heatmap-light.webp" width="760" alt="Alarm History, Heatmap for 14 days: one row per sensor and one column per day, shaded by how many events the sensor reported that day.">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/history-alarms-dark.webp">
  <img src="../images/manual/history-alarms-light.webp" width="760" alt="Alarm History, Alarms: today's triggers in Away mode, started by the Front door, each with Replay, and earlier triggers grouped by date.">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/history-replay-dark.webp">
  <img src="../images/manual/history-replay-light.webp" width="480" alt="Replay Mode for an alarm in Night mode, with a time slider, speeds from 1x to 10x, and the three sensors in the order they reported.">
</picture>

## Retention and cleanup

Default retention:

| Data | Kept for |
| --- | --- |
| Sensor activity, including activity sessions | 30 days |
| Heatmap analytics of sensors no longer set up | 180 days after their last activity |
| Security events | Until you clean them up |

A sensor that is still set up keeps its heatmap analytics, because the warning
about silent sensors needs them.

Leaving a retention field empty keeps the saved value. Values below 30 days are
refused, except **-1** for security events, which keeps them forever. Keeping
security events for a shorter time deletes the older ones for good, so you have
to confirm it.

Maintenance actions need an admin PIN:

- The **Cleanup assistant** removes records older than an age you choose, at least 14 days.
  Security events are only included if you confirm it.
- **Recoverable purge** clears the visible history at once, but keeps a
  recovery snapshot. A **Monthly purge limit** of 5 caps how many you can do
  each month, so storage can't fill up with snapshots.
- **Preview** shows what a cleanup would remove before you run it. Choose at
  least one kind of record.

The Cleanup assistant and Recoverable purge both create a history recovery
snapshot first. Snapshots are kept for 31 days, but only the newest 8: a ninth pushes out the oldest. Restore them
from Maintenance.

**Save history every (seconds)**, 10 by default, sets how often routine
activity is written to disk. A sudden power cut can lose up to that much
activity. Security events (arming, disarming, PIN failures and alarms) and
credential use don't wait for it: they are saved within about two seconds.
Notification receipts are saved at once.

## What History never stores

PINs (normal, SOS or duress), passwords, raw tag or card IDs, fingerprint data
and notification secrets. Sensitive values appear only as safe summaries.

## Common uses

- **Who disarmed last night?** Open **Users** or search the Timeline for the
  time.
- **Why did the alarm go off?** Open **Alarms**, pick the alarm and use Replay
  Mode to see which sensor started it and what followed.
- **Is a sensor too sensitive?** The **Heatmap** shows when it's busiest.
- **Keep a record for the police:** print or export CSV for the
  dates you need.

## If History looks stale

1. Select refresh.
2. Check that History is turned on.
3. After changing the sidebar entry, reload the integration and refresh the
   browser.

## Technical details

- **Where it's stored:** history is written as journal segments in
  `.storage/home_alarm_history/` (`runtime.N.jsonl`), with index and cleanup
  data in `home_alarm_history_storage`, `home_alarm_history_head` and
  `home_alarm_history_cleanup`. The main RUBISE settings are in
  `.storage/home_alarm_storage`. A Home Assistant backup includes them all.
- **Retention:** 30–3,650 days per category; security events are kept
  forever by default. Cleanup can't remove anything younger than 14 days.
- **Save history every:** 2–60 seconds (default 10), at most two for security
  events. Records still waiting to be saved can be lost if Home Assistant stops
  suddenly.
- The Configuration Audit Log is stored separately; see
  [System](system.md#configuration-audit-log).

## Related

- [System](system.md): Configuration Audit Log, language, clock and themes.
- [Notifications](notifications.md): Notification History is separate.
