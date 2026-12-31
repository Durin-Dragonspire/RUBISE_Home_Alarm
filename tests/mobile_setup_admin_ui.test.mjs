import assert from 'node:assert/strict';
import fs from 'node:fs';
import {test} from 'node:test';

const source = fs.readFileSync(
  new URL('../custom_components/home_alarm/www/home_alarm/components/notifications.js', import.meta.url),
  'utf8',
);

test('admin notification groups expose explicit self-join and quota controls', () => {
  assert.match(source, /group_metadata\?\.\[key\]\?\.self_join === true/);
  assert.match(source, /payload\.self_join = f\.self_join === true/);
  assert.match(source, /mobile_group_creation_limit/);
  assert.match(source, /!Number\.isInteger\(limit\) \|\| limit < 0 \|\| limit > 100/);
});

test('reserved groups never receive a self-join mutation control', () => {
  assert.match(source, /if \(!BUILTIN_GROUP_KEYS\.has\(key \|\| f\.key\)\) payload\.self_join/);
  assert.match(source, /\$\{!isBuiltin \? html`<label class="check-row">/);
});
