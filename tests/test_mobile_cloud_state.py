import importlib
from copy import deepcopy
from pathlib import Path
import sys
import types
import unittest

package = types.ModuleType('_ha_cloud_state_test')
package.__path__ = [str((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm"))]
sys.modules[package.__name__] = package
state_module = importlib.import_module(package.__name__ + '.mobile_cloud_state')
protocol = importlib.import_module(package.__name__ + '.mobile_cloud_protocol')


class CloudStateTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.now = 1800000000
        self.fail = False
        self.saved = state_module.HouseholdCloudState.empty()
        self.state = state_module.HouseholdCloudState(self.saved, self.save, lambda: self.now)
        self.arguments = dict(profile='profile', device='device', destination='synthetic-destination-' + 'x' * 100,
            app_key=protocol.b64(bytes(range(32))), content_key=protocol.b64(bytes(reversed(range(32)))),
            platform='android', expected_epoch=0)

    async def save(self, data):
        if self.fail:
            raise OSError('disk unavailable')
        self.saved = deepcopy(data)

    def claims(self, handoff):
        transcript = handoff['transcript']
        return {
            'sub': protocol.sha(protocol.unb64(transcript['root_key'], 64)),
            'sender_key_thumbprint': protocol.sha(protocol.unb64(transcript['sender_key'], 64)),
            'app_key_thumbprint': protocol.sha(protocol.unb64(transcript['app_key'], 64)),
            **{k: transcript[k] for k in ('destination_hash', 'destination_generation', 'registration_binding',
                'content_key_digest', 'policy_epoch', 'platform', 'firebase_app_id')},
            'iat': self.now, 'exp': self.now + 30 * 86400, 'authorization_family': 'family-1',
        }

    async def install(self, handoff, claims=None):
        await self.state.install(profile='profile', device='device', expected_epoch=handoff['policy_epoch'],
            capability='test-only-capability', claims=claims or self.claims(handoff))

    async def test_lost_prepare_response_is_idempotent(self):
        first = await self.state.prepare(**self.arguments)
        second = await self.state.prepare(**self.arguments)
        self.assertEqual(first, second)
        self.assertFalse(self.state.policy('profile', 'device')[0])

    async def test_install_is_bound_to_all_consent_fields(self):
        handoff = await self.state.prepare(**self.arguments)
        for field in ('sub', 'sender_key_thumbprint', 'app_key_thumbprint', 'destination_hash',
                      'destination_generation', 'registration_binding', 'content_key_digest', 'policy_epoch'):
            claims = {**self.claims(handoff), field: 'wrong'}
            with self.assertRaisesRegex(state_module.CloudStateError, 'binding_mismatch'):
                await self.install(handoff, claims)
        await self.install(handoff)
        self.assertTrue(self.state.policy('profile', 'device')[0])
        self.assertEqual('ready', self.state.status('profile', 'device')['status'])

    async def test_opt_out_wins_over_inflight_completion(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.state.disable('profile', 'device', handoff['policy_epoch'])
        with self.assertRaisesRegex(state_module.CloudStateError, 'policy_changed'):
            await self.install(handoff)
        self.assertFalse(self.state.policy('profile', 'device')[0])

    async def test_failed_write_preserves_previous_selection(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        previous = deepcopy(self.state.data)
        self.fail = True
        with self.assertRaises(OSError):
            await self.state.disable('profile', 'device', handoff['policy_epoch'])
        self.assertEqual(previous, self.state.data)

    async def test_local_only_survives_restart_without_renewal(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        await self.state.disable('profile', 'device', handoff['policy_epoch'])
        restarted = state_module.HouseholdCloudState(self.saved, self.save, lambda: self.now)
        self.assertFalse(restarted.policy('profile', 'device')[0])
        self.assertEqual(0, restarted.row('profile', 'device')['renew_at'])
        self.assertTrue(restarted.status('profile', 'device')['remote_revoke_pending'])

    async def test_renewal_has_persisted_bounded_backoff(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        initial = self.state.row('profile', 'device')['renew_at']
        self.assertGreaterEqual(initial, self.now + 7 * 86400)
        self.assertLessEqual(initial, self.now + 7 * 86400 + 3600)
        for expected in (300, 3600, 21600, 86400, 86400):
            await self.state.renewal_failed('profile', 'device', handoff['policy_epoch'])
            self.assertEqual(self.now + expected, self.state.row('profile', 'device')['renew_at'])
        self.assertEqual('renewal_degraded', self.state.status('profile', 'device')['status'])
        self.now += 31 * 86400
        self.assertEqual('expired', self.state.status('profile', 'device')['status'])
        self.assertFalse(self.state.policy('profile', 'device')[0])

    async def test_profile_cannot_inherit_another_profiles_key_context(self):
        await self.state.prepare(**self.arguments)
        self.assertIsNone(self.state.row('other-profile', 'device'))
        with self.assertRaisesRegex(state_module.CloudStateError, 'profile_mismatch'):
            await self.state.prepare(**{**self.arguments, 'profile': 'other-profile'})

    async def test_status_never_exposes_secret_material(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        status = repr(self.state.status('profile', 'device'))
        for secret in (self.arguments['destination'], self.saved['root_seed'], 'test-only-capability'):
            self.assertNotIn(secret, status)
        self.assertNotIn('content_key', status)

    async def test_token_rotation_keeps_old_family_until_revoked(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        self.now += state_module.PREPARE_INTERVAL
        rotated = await self.state.prepare(**{**self.arguments, 'destination': 'new-synthetic-destination', 'expected_epoch': 1})
        row = self.state.row('profile', 'device')
        self.assertEqual(1, len(row['retired']))
        self.assertEqual('test-only-capability', row['retired'][0]['capability'])
        self.assertEqual(2, rotated['policy_epoch'])
        self.assertFalse(self.state.policy('profile', 'device')[0])
        await self.state.revoked('profile', 'device', 'test-only-capability')
        self.assertEqual([], self.state.row('profile', 'device')['retired'])
        self.assertEqual('cloud_pending', self.state.row('profile', 'device')['mode'])

    async def test_legacy_shared_secret_is_removed_and_enrollment_disabled(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        legacy = deepcopy(self.saved)
        row = legacy['destinations']['device']
        row['content_token'] = 'spg1.' + row['registration_binding'] + '.' + protocol.b64(bytes(32))
        row.pop('content_key')

        migrated = state_module.HouseholdCloudState(legacy, self.save, lambda: self.now)

        migrated_row = migrated.row('profile', 'device')
        self.assertNotIn('content_token', migrated_row)
        self.assertEqual('local_only', migrated_row['mode'])
        self.assertFalse(migrated.policy('profile', 'device')[0])
        self.assertEqual(1, len(migrated_row['retired']))

    async def test_revoking_old_family_never_clears_new_cloud_context(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        await self.state.revoked('profile', 'device', 'unrelated-capability')
        self.assertTrue(self.state.policy('profile', 'device')[0])

    async def test_opt_out_retry_is_durable_and_expiry_can_finish_cleanup(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        await self.state.disable('profile', 'device', 1)
        for delay in (300, 3600, 21600, 86400, 86400):
            await self.state.revocation_failed('profile', 'device')
            self.assertEqual(self.now + delay, self.state.row('profile', 'device')['revoke_at'])
        await self.state.revoked('profile', 'device', 'test-only-capability')
        self.assertFalse(self.state.status('profile', 'device')['remote_revoke_pending'])
        self.assertEqual('', self.state.row('profile', 'device')['capability'])


class CloudPauseTests(CloudStateTests):
    """Pause keeps the enrollment; resume needs no provider token or gateway call."""

    async def enrolled(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.install(handoff)
        return handoff['policy_epoch']

    def resume_arguments(self, epoch, **changes):
        return {'profile': 'profile', 'device': 'device', 'expected_epoch': epoch,
                'destination': self.arguments['destination'], 'app_key': self.arguments['app_key'],
                'content_key': self.arguments['content_key'],
                'authority': self.arguments.get('authority', ''), **changes}

    async def test_pause_keeps_capability_and_epoch_but_stops_policy(self):
        epoch = await self.enrolled()
        await self.state.pause('profile', 'device', epoch)
        row = self.state.row('profile', 'device')
        self.assertEqual(('paused', epoch, 'test-only-capability'), (row['mode'], row['epoch'], row['capability']))
        self.assertEqual(self.now + state_module.PAUSE_SECONDS, row['paused_until'])
        self.assertFalse(row['remote_revoke_pending'])
        self.assertFalse(self.state.policy('profile', 'device')[0])
        self.assertEqual(row['paused_until'], self.state.status('profile', 'device')['paused_until'])

    async def test_resume_restores_cloud_without_prepare(self):
        epoch = await self.enrolled()
        await self.state.pause('profile', 'device', epoch)
        self.now += 3600
        await self.state.resume(**self.resume_arguments(epoch))
        row = self.state.row('profile', 'device')
        self.assertEqual(('cloud', 0, 1), (row['mode'], row['paused_until'], len(row['prepares'])))
        self.assertTrue(self.state.policy('profile', 'device')[0])

    async def test_resume_rejects_expiry_and_any_changed_binding(self):
        epoch = await self.enrolled()
        await self.state.pause('profile', 'device', epoch)
        for changes in ({'destination': 'other-synthetic-destination-xxxxxxxx'},
                        {'app_key': protocol.b64(bytes(32))}, {'content_key': protocol.b64(bytes(32))},
                        {'authority': 'a' * 64}, {'expected_epoch': epoch + 1}):
            with self.assertRaisesRegex(state_module.CloudStateError, 'cloud_resume_unavailable'):
                await self.state.resume(**self.resume_arguments(epoch, **changes))
        self.now += state_module.PAUSE_SECONDS
        with self.assertRaisesRegex(state_module.CloudStateError, 'cloud_resume_unavailable'):
            await self.state.resume(**self.resume_arguments(epoch))

    async def test_pause_near_capability_expiry_removes_instead(self):
        epoch = await self.enrolled()
        self.now += 29 * 86400 + 1
        await self.state.pause('profile', 'device', epoch)
        row = self.state.row('profile', 'device')
        self.assertEqual(('local_only', epoch + 1, True), (row['mode'], row['epoch'], row['remote_revoke_pending']))

    async def test_pause_of_pending_enrollment_removes_it(self):
        handoff = await self.state.prepare(**self.arguments)
        await self.state.pause('profile', 'device', handoff['policy_epoch'])
        self.assertEqual('local_only', self.state.row('profile', 'device')['mode'])

    async def test_late_install_cannot_override_pause(self):
        epoch = await self.enrolled()
        await self.state.pause('profile', 'device', epoch)
        handoff = {'policy_epoch': epoch, 'transcript': self.state.row('profile', 'device')['transcript']}
        with self.assertRaisesRegex(state_module.CloudStateError, 'cloud_policy_changed'):
            await self.install(handoff)

    async def test_pause_survives_restart(self):
        epoch = await self.enrolled()
        await self.state.pause('profile', 'device', epoch)
        restored = state_module.HouseholdCloudState(self.saved, self.save, lambda: self.now)
        self.assertEqual('paused', restored.row('profile', 'device')['mode'])

    async def test_rows_from_before_pause_support_migrate(self):
        await self.enrolled()
        legacy = deepcopy(self.saved)
        for field in ('paused_until', 'pause_reason', 'prepares', 'resumes'):
            legacy['destinations']['device'].pop(field)
        migrated = state_module.HouseholdCloudState(legacy, self.save, lambda: self.now)
        row = migrated.row('profile', 'device')
        self.assertEqual(([], [0, 0], 0, ''),
                         (row['prepares'], row['resumes'], row['paused_until'], row['pause_reason']))
        self.assertTrue(migrated.policy('profile', 'device')[0])

    async def test_pause_saved_before_reasons_loads_as_a_phone_pause(self):
        await self.enrolled()
        await self.state.pause('profile', 'device', self.state.row('profile', 'device')['epoch'])
        legacy = deepcopy(self.saved)
        legacy['destinations']['device'].pop('pause_reason')
        migrated = state_module.HouseholdCloudState(legacy, self.save, lambda: self.now)
        self.assertEqual('user', migrated.row('profile', 'device')['pause_reason'])
        self.assertFalse(await migrated.resume_held(
            'profile', 'device', migrated.row('profile', 'device')['epoch'],
            migrated.row('profile', 'device')['authority']))

    async def test_full_enrollments_are_rate_limited_per_device(self):
        epoch = 0
        for index in range(state_module.PREPARE_LIMIT):
            handoff = await self.state.prepare(**{**self.arguments, 'expected_epoch': epoch,
                'destination': 'synthetic-destination-' + str(index) + 'x' * 40})
            epoch = handoff['policy_epoch']
            with self.assertRaises(state_module.CloudRateLimited) as caught:
                await self.state.prepare(**{**self.arguments, 'expected_epoch': epoch, 'destination': 'y' * 64})
            if index < state_module.PREPARE_LIMIT - 1:
                self.assertEqual(state_module.PREPARE_INTERVAL, caught.exception.retry_after)
            self.now += state_module.PREPARE_INTERVAL
        with self.assertRaises(state_module.CloudRateLimited) as caught:
            await self.state.prepare(**{**self.arguments, 'expected_epoch': epoch, 'destination': 'y' * 64})
        self.assertEqual(86400 - state_module.PREPARE_LIMIT * state_module.PREPARE_INTERVAL, caught.exception.retry_after)
        self.assertEqual(caught.exception.retry_after,
                         self.state.status('profile', 'device')['enrollment_retry_after'])
        self.now += 86400
        await self.state.prepare(**{**self.arguments, 'expected_epoch': epoch, 'destination': 'y' * 64})

    async def test_lost_prepare_retry_is_not_rate_limited(self):
        first = await self.state.prepare(**self.arguments)
        self.assertEqual(first, await self.state.prepare(**self.arguments))

    async def test_repeated_pause_resume_never_accumulates_revocations(self):
        epoch = await self.enrolled()
        for _ in range(20):
            await self.state.pause('profile', 'device', epoch)
            await self.state.resume(**self.resume_arguments(epoch))
        row = self.state.row('profile', 'device')
        self.assertEqual(([], 'cloud', 1), (row['retired'], row['mode'], len(row['prepares'])))

    async def test_resume_is_bounded_per_day(self):
        epoch = await self.enrolled()
        for _ in range(state_module.RESUME_LIMIT):
            await self.state.pause('profile', 'device', epoch)
            await self.state.resume(**self.resume_arguments(epoch))
        await self.state.pause('profile', 'device', epoch)
        with self.assertRaises(state_module.CloudRateLimited):
            await self.state.resume(**self.resume_arguments(epoch))
        self.now += 86400
        await self.state.resume(**self.resume_arguments(epoch))
