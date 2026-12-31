import importlib
from copy import deepcopy
from pathlib import Path
import sys
import types
import unittest

package = types.ModuleType('_ha_cloud_diagnostics_test')
package.__path__ = [str((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm"))]
sys.modules[package.__name__] = package
diagnostics = importlib.import_module(package.__name__ + '.mobile_cloud_diagnostics')


class CloudTestLedgerTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.now = 1_800_000_000
        self.saved = {'version': 1, 'day': self.now // 86400, 'used': 0}
        self.fail = False
        self.ledger = diagnostics.CloudTestLedger(self.saved, self.save, lambda: self.now)

    async def save(self, value):
        if self.fail:
            raise OSError('storage unavailable')
        self.saved = deepcopy(value)

    async def test_ten_per_utc_day_and_midnight_reset(self):
        for remaining in range(9, -1, -1):
            self.assertEqual(remaining, await self.ledger.reserve())
        with self.assertRaisesRegex(diagnostics.CloudTestLimitError, 'cloud_test_daily_limit'):
            await self.ledger.reserve()
        self.now = (self.now // 86400 + 1) * 86400
        self.assertEqual(9, await self.ledger.reserve())

    async def test_failed_persistence_never_consumes_or_allows_a_send(self):
        self.fail = True
        with self.assertRaises(OSError):
            await self.ledger.reserve()
        self.assertEqual(0, self.ledger.data['used'])


if __name__ == '__main__':
    unittest.main()
