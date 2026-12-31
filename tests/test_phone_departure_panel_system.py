from pathlib import Path
import re
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class PhoneDeparturePanelSystemTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.recipes = (ROOT / "www/home_alarm/components/recipes.js").read_text(encoding="utf-8")

    def _method(self, name, until):
        start, end = (rf"  (?:async )?{item}\(" for item in (name, until))
        return re.split(end, re.split(start, self.recipes, maxsplit=1)[1], maxsplit=1)[0]

    def test_deleting_a_rule_is_explicit_so_phone_rules_survive_stale_pages(self):
        method = self._method("_deleteLocationAware", "_toggleLocationAwareProfile")
        self.assertIn("location.deleted_profile_ids = [profile.id]", method)

    def test_panel_edits_keep_phone_owned_fields(self):
        record = self._method("_locationAwareRecordFromForm", "_saveLocationAware")
        self.assertIn("household_guard_exempt_acknowledged", record)
        # Wi-Fi evidence only comes from the rule's own phone.
        self.assertIn("...(f.owner_device_id ? { wifi_arming:", record)
        save = self._method("_saveLocationAware", "_renderDepartureOwnerSummary")
        # The loaded rule (with revision and phone fields) is merged, not replaced.
        self.assertIn("profiles[idx] = { ...profiles[idx], ...record }", save)
        self.assertIn("exemptAckRequired", save)
        self.assertIn("wifiOnlyAckRequired", save)

    def test_household_check_is_saved_through_the_atomic_smart_arm_section(self):
        method = self._method("_saveHouseholdGuard", "_deleteLocationAware")
        self.assertIn("location.household_guard = guard", method)
        self.assertIn('"recipes_smart_arm_triggers"', method)
        self.assertIn("atomicSection: true", method)

    def test_household_saves_keep_the_active_refresh_settings(self):
        method = self._method("_renderHouseholdGuard", "_saveHouseholdGuard")
        self.assertIn("peer_refresh: {", method)
        self.assertIn("confirm_departing: location.household_guard?.peer_refresh?.confirm_departing !== false", method)
        self.assertIn('t("recipes.locationAware.departureSystem.peerRefresh")', method)

    def test_companion_refresh_floors_are_five_minutes(self):
        self.assertIn("defaults.maximum_home_update_age_seconds, 300, 86400", self.recipes)
        self.assertIn("defaults.minimum_refresh_interval_seconds, 300, 86400", self.recipes)
        self.assertNotIn("Math.max(15, Number(e.target.value || 60)) * 60", self.recipes)


if __name__ == "__main__":
    unittest.main()
