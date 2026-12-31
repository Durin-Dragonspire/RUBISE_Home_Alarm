"""Shared Home Assistant stubs must keep what the alarm needs at call time.

unittest imports every test module before running any test, so a module that
permanently replaces ``homeassistant.core`` decides what every later alarm
test sees. The alarm imports ``Context`` when it publishes its triggered
event and authorises PIN actions; a stub without it made safety tests fail
depending only on which modules ran together.
"""

from pathlib import Path
import re
import unittest

TESTS = Path(__file__).resolve().parent
PERMANENT_CORE_STUB = re.compile(r'sys\.modules\["homeassistant\.core"\]\s*=')
DEFINES_CONTEXT = re.compile(r"\.Context\s*=|\bContext\s*=")


class HomeAssistantStubContractTests(unittest.TestCase):
    def test_every_permanent_core_stub_defines_context(self):
        missing = [
            path.name
            for path in sorted(TESTS.glob("test_*.py"))
            if PERMANENT_CORE_STUB.search(text := path.read_text(encoding="utf-8"))
            and not DEFINES_CONTEXT.search(text)
        ]
        self.assertEqual([], missing)


if __name__ == "__main__":
    unittest.main()
