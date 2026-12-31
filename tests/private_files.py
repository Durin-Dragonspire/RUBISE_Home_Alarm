"""Files that the public repository may not have.

RUBISE is developed in a repository that also holds the maintenance scripts, the
developer notes and the phone app. The public repository has the integration, the
user guides and these tests. A test that also reads one of the other files asks for
it with ``private()``. In the public repository that test is skipped, and says why.
"""

from __future__ import annotations

import importlib.util
import unittest
from functools import lru_cache
from pathlib import Path

_REPOSITORY = Path(__file__).resolve().parent.parent
PUBLIC = (_REPOSITORY / "custom_components" / "home_alarm").is_dir()


def private(name: str) -> Path:
    """The path of a file of the development repository, or skip the test."""
    if PUBLIC and not (_REPOSITORY / name).exists():
        raise unittest.SkipTest(f"{name} isn't part of the public repository")
    return _REPOSITORY / name


@lru_cache(maxsize=None)
def fun_styles():
    """The script that writes the fun languages, such as Pirate."""
    spec = importlib.util.spec_from_file_location("style_fun_i18n", private("scripts/style_fun_i18n.py"))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module
