"""Registering the alarm card goes through Home Assistant's own list of resources."""

import logging
import unittest
from types import SimpleNamespace

from tests.rf_backup_test_support import definitions

URL = "/home_alarm_static/card/rubise-alarm-card.js?v=99"


class Resources:
    """Home Assistant's list in memory; its file is written from it, never read again."""

    def __init__(self, items):
        self.loaded = False
        self.stored = items
        self.items = []

    async def async_get_info(self):
        self.items = [dict(item) for item in self.stored]
        self.loaded = True
        return {"resources": len(self.items)}

    def async_items(self):
        return self.items

    async def async_create_item(self, data):
        self.items.append({"id": f"id{len(self.items)}", "url": data["url"], "type": data["res_type"]})
        self.stored = [dict(item) for item in self.items]

    async def async_update_item(self, item_id, data):
        item = next(item for item in self.items if item["id"] == item_id)
        item.update(url=data["url"], type=data["res_type"])
        self.stored = [dict(item) for item in self.items]


class YamlResources:
    loaded = True

    def __init__(self, items):
        self.items = items

    async def async_get_info(self):
        return {"resources": len(self.items)}

    def async_items(self):
        return self.items


class SmartCardResourceTests(unittest.IsolatedAsyncioTestCase):
    def _api(self, resources):
        namespace = {
            "HomeAssistant": object, "SMART_CARD_RESOURCE_URL": URL, "SMART_CARD_RESOURCE_TYPE": "module",
            "_LOGGER": logging.getLogger("test"),
            "uuid": __import__("uuid"),
        }
        definitions("api.py", {
            "_smart_card_normalize_url", "_smart_card_resource_matches", "_smart_card_failure",
            "_smart_card_live_resources", "_smart_card_resource_status",
            "_smart_card_register_resource",
        }, namespace)
        hass = SimpleNamespace(data={"lovelace": SimpleNamespace(resources=resources)})
        return namespace, hass

    async def test_the_card_stays_when_another_card_is_added_afterwards(self):
        resources = Resources([])
        await resources.async_get_info()  # a dashboard was opened before
        api, hass = self._api(resources)
        self.assertEqual((await api["_smart_card_resource_status"](hass))["status"], "missing")
        self.assertTrue((await api["_smart_card_register_resource"](hass))["ok"])
        await resources.async_create_item({"res_type": "module", "url": "/hacsfiles/other/other.js"})
        self.assertEqual([item["url"] for item in resources.stored], [URL, "/hacsfiles/other/other.js"])
        self.assertEqual((await api["_smart_card_resource_status"](hass))["status"], "installed")
        self.assertFalse((await api["_smart_card_register_resource"](hass))["changed"])

    async def test_an_older_address_is_updated_and_other_cards_are_kept(self):
        other = {"id": "o", "url": "/hacsfiles/other/other.js", "type": "module"}
        resources = Resources([other, {"id": "a", "url": "/home_alarm_static/card/spike-alarm-card.js?v=3", "type": "module"}])
        api, hass = self._api(resources)
        self.assertTrue((await api["_smart_card_register_resource"](hass))["changed"])
        self.assertEqual(resources.stored, [other, {"id": "a", "url": URL, "type": "module"}])

    async def test_resources_kept_in_yaml_are_left_to_the_user(self):
        api, hass = self._api(YamlResources([]))
        result = await api["_smart_card_register_resource"](hass)
        self.assertFalse(result["ok"])
        self.assertEqual(result["warnings"], ["manual_required"])
        self.assertEqual((await api["_smart_card_resource_status"](hass))["status"], "missing")

    async def test_without_dashboards_the_user_is_asked_to_add_it(self):
        api, _hass = self._api(None)
        status = await api["_smart_card_resource_status"](SimpleNamespace(data={}))
        self.assertEqual("manual_required", status["status"])
        self.assertFalse(status["installed"])


if __name__ == "__main__":
    unittest.main()
