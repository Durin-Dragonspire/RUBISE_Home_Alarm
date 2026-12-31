"""Home Assistant's entity registry as the tag integration fills it."""

from __future__ import annotations

import sys
import types
from types import SimpleNamespace
from unittest.mock import patch


def tag_registry(tags: dict[str, str | None]) -> types.ModuleType:
    """A stand-in for the registry module. ``tags`` maps IDs to names, and may change later."""
    def entry(tag_id):
        return SimpleNamespace(domain="tag", platform="tag", unique_id=tag_id, name=tags[tag_id])

    # Someone else's entity must never be taken for a tag.
    other = SimpleNamespace(domain="light", platform="hue", unique_id="hue-1", name="Lamp")
    registry = SimpleNamespace(
        entities=SimpleNamespace(values=lambda: [other, *map(entry, tags)]),
        async_get_entity_id=lambda domain, platform, unique_id: (
            f"tag.{unique_id}" if (domain, platform) == ("tag", "tag") and unique_id in tags else None),
        async_get=lambda entity_id: (
            entry(entity_id.removeprefix("tag.")) if entity_id.removeprefix("tag.") in tags else None),
    )
    module = types.ModuleType("homeassistant.helpers.entity_registry")
    module.async_get = lambda _hass: registry
    return module


def use_tag_registry(test, tags: dict[str, str | None]) -> None:
    """Let the code under test see these tags until the test ends."""
    module = tag_registry(tags)
    for patcher in (
        patch.dict(sys.modules, {"homeassistant.helpers.entity_registry": module}),
        patch.object(sys.modules["homeassistant.helpers"], "entity_registry", module, create=True),
    ):
        patcher.start()
        test.addCleanup(patcher.stop)
