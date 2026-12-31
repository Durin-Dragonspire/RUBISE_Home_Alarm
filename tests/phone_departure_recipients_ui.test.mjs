import assert from 'node:assert/strict';
import fs from 'node:fs';
import {test} from 'node:test';

const source = fs.readFileSync(
  new URL('../custom_components/home_alarm/www/home_alarm/components/recipes.js', import.meta.url),
  'utf8',
);

function helpers() {
  const start = source.indexOf('function locationConfirmationChoice');
  const end = source.indexOf('\n}', source.indexOf('function locationConfirmationPatch')) + 2;
  assert.ok(start > 0 && end > start);
  return new Function(
    'LOCATION_CONFIRMATION_DEFAULT',
    `${source.slice(start, end)}; return {locationConfirmationChoice, locationConfirmationPatch};`,
  )('phone_arming_devices');
}

test('every stored route shows an option the dropdown really has', () => {
  const {locationConfirmationChoice: choice} = helpers();
  assert.equal(choice(undefined, []), 'phone_arming_devices');
  assert.equal(choice('initiator_only', []), 'phone_arming_devices');
  assert.equal(choice('phone_arming_devices', []), 'phone_arming_devices');
  assert.equal(choice('initiator_plus_selected', []), 'rule_only');
  assert.equal(choice('initiator_only', ['device:a']), 'rule_only');
  assert.equal(choice('initiator_plus_selected', ['device:a']), 'initiator_plus_selected');
  assert.equal(choice('selected', ['device:a']), 'selected');
  assert.equal(choice('all_enabled', []), 'all_enabled');
});

test('only this rule is saved in the form that survives a rollback', () => {
  const {locationConfirmationPatch: patch} = helpers();
  assert.deepEqual(patch('rule_only', ['device:a']), {
    confirmation_route: 'initiator_plus_selected',
    confirmation_targets: [],
  });
  assert.deepEqual(patch('all_enabled', ['device:a']), {
    confirmation_route: 'all_enabled',
    confirmation_targets: ['device:a'],
  });
});
