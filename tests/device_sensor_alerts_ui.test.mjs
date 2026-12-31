import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {test} from 'node:test';
import labels from '../custom_components/home_alarm/www/home_alarm/device_alert_labels.js';

const source = fs.readFileSync(new URL('../custom_components/home_alarm/www/home_alarm/components/sensor_alerts.js', import.meta.url), 'utf8')
  .replace(/^import .*;\r?\n/gm, '').replace('export {};', '');
let Component;
const template = (strings, ...values) => strings.reduce((text, part, i) => text + part +
  (Array.isArray(values[i]) ? values[i].join('') : values[i] ?? ''), '');
vm.runInNewContext(source, {
  getLit: () => ({LitElement: class {}, html: template, css: template}),
  rubiseStyles: value => value,
  customElements: {get: () => null, define: (_, value) => { Component = value; }},
  deviceAlertLabels: labels, crypto: globalThis.crypto, Intl, Date,
  formatApiError: error => error.message,
});

test('admin retries an uncertain edit with the same request id and no target fields', async () => {
  const view = new Component();
  const requests = [];
  let fail = true;
  view._loadDeviceRules = async () => {};
  view.hass = {callApi: async (_, __, request) => {
    requests.push(request);
    if (fail) throw new Error('offline');
    return {result: {revision: 2}};
  }};
  const rule = {id: 'one', revision: 1, owner_device_id: 'phone', name: 'Door',
    sensor_ids: ['door'], source_type: 'sensor', targets: {groups: ['all']}, enabled: false};
  await assert.rejects(view._deviceMutation('update', rule));
  fail = false;
  await view._deviceMutation('update', rule);
  assert.equal(requests[0].request_id, requests[1].request_id);
  assert.equal(requests[0].configuration.owner_device_id, undefined);
  assert.equal(requests[0].configuration.targets, undefined);
});

test('the mode filter offers disarmed alongside the armed modes', () => {
  const view = new Component();
  view.t = key => (key === 'common.states.disarmed' ? 'Disarmed' : key);
  view.config = {modes: {armed_home: {label: 'Home'}, armed_away: {label: 'Away'}}};
  const options = view._modeFilterOptions();
  assert.deepEqual([...options].map(([mode]) => mode), ['disarmed', 'armed_home', 'armed_away']);
  assert.equal(options[0][1].label, 'Disarmed');
});

test('expiry uses Home Assistant timezone and invalid or past expiry remains expired', () => {
  const view = new Component();
  view.hass = {config: {time_zone: 'Europe/Lisbon'}};
  assert.equal(view._expiryLocal('2026-07-01T16:00:00Z'), '2026-07-01T17:00');
  assert.equal(view._ruleLifecycleState({enabled: true, expires_at: '2000-01-01T00:00:00Z'}), 'expired');
  assert.equal(view._ruleLifecycleState({enabled: true, expires_at: 'invalid'}), 'expired');
});

// The public repository doesn't have the phone app.
const publicCopy = fs.existsSync(path.join(import.meta.dirname, '..', 'custom_components'));

test('new device and notification labels match every generated mobile locale',
  { skip: publicCopy && "the phone app isn't part of the public repository" }, () => {
  const directory = new URL('../custom_components/home_alarm/Mobile_app/apps/rubise_home_alarm/lib/l10n/', import.meta.url);
  const files = fs.readdirSync(directory).filter(name => /^app_.*\.arb$/.test(name));
  assert.equal(files.length, 31);
  for (const file of files) {
    const arb = JSON.parse(fs.readFileSync(new URL(file, directory), 'utf8'));
    const locale = file.slice(4, -4);
    const native = ({pt: 'pt-PT', pt_PT: 'pt-PT', pt_BR: 'pt-BR', zh: 'zh-Hans', zh_Hans: 'zh-Hans', zh_Hant: 'zh-Hant'})[locale] || locale;
    for (const [key, value] of Object.entries(labels[native])) {
      assert.equal(arb[key], value, `${locale}.${key}`);
      assert.equal(typeof value, 'string');
      assert.ok(value.trim());
      assert.ok(!/[\u0000-\u001f]/.test(value), `${locale}.${key}`);
    }
  }
});

test('the integration has the same device and notification labels as the panel', () => {
  const backend = JSON.parse(fs.readFileSync(new URL('../custom_components/home_alarm/device_alert_labels.json', import.meta.url), 'utf8'));
  assert.deepEqual(backend, labels);
});
