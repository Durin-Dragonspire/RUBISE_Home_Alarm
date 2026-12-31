import assert from 'node:assert/strict';
import fs from 'node:fs';
import {test} from 'node:test';

const source = fs.readFileSync(
  new URL('../custom_components/home_alarm/www/home_alarm/components/notifications.js', import.meta.url),
  'utf8',
);
const python = fs.readFileSync(
  new URL('../custom_components/home_alarm/notification_subscriptions.py', import.meta.url),
  'utf8',
);

test('safety events show a fixed lock instead of an "always on" choice', () => {
  for (const key of ['alarm_triggered', 'alarm_still_triggered_reminder', 'entry_delay_started', 'sos_triggered']) {
    assert.match(source, new RegExp(String.raw`SAFETY_EVENTS = new Set\([^)]*"${key}"`));
    assert.match(python, new RegExp(String.raw`SubscriptionEvent\(\s*"${key}"(?:(?!SubscriptionEvent\().)*safety=True`, 's'));
  }
  assert.match(source, /SAFETY_EVENTS\.has\(et\.key\) \? html`\s*<span class="tag" data-safety-lock>/);
});

test('each rule offers always-on, who can turn it on, and ring-through', () => {
  assert.match(source, /data-policy-locked/);
  assert.match(source, /data-policy-opt-in/);
  assert.match(source, /data-policy-ring-through/);
  assert.match(source, /this\._patchNotif\(\{ event_policies: \{ \[et\.key\]: change \} \}\)/);
  assert.match(source, /const OPT_IN_POLICIES = \["anyone", "admins", "none"\]/);
});

test('rule defaults mirror the server so the panel shows what HA sends', () => {
  assert.match(source, /sensor_anomaly: \{ enabled: true, target: \{ groups: \["security_admin"\]/);
  assert.match(source, /inherits: "sensor_anomaly"/);
  assert.match(source, /inherits: "alarm_triggered"/);
});

test('device cards read what each device receives from the server', () => {
  assert.match(source, /home_alarm\/notifications\/device_subscriptions\?device_id=/);
  assert.match(source, /settings: \{ subscriptions: \{ \[key\]: on \} \}/);
  assert.match(source, /\.disabled=\$\{!row\.changeable\}/);
  assert.match(source, /data-phone-settings=/);
});

test('a device can skip its own armed and disarmed notices, off by default', () => {
  assert.match(source, /data-skip-own-actions=/);
  assert.match(source, /settings\?\.skip_own_actions === true/);
  assert.match(source, /settings: \{ skip_own_actions: e\.target\.checked \}/);
});

test('a Sensor Alert test reports a rule that cannot deliver', () => {
  const alerts = fs.readFileSync(
    new URL('../custom_components/home_alarm/www/home_alarm/components/sensor_alerts.js', import.meta.url),
    'utf8',
  );
  assert.match(alerts, /body\?\.sent === false \|\| body\?\.error === "device_alert_disabled"/);
  assert.match(alerts, /sensorAlerts\.testNotSent/);
  assert.match(alerts, /result\?\.would_fire_now === false/);
  assert.match(alerts, /sensorAlerts\.testWouldNotFireNow/);
});
