"""People-first SOS targets and the RUBISE-aware Message Editor (panel side)."""

from __future__ import annotations

import json
import subprocess
import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
WWW = ROOT / "www" / "home_alarm"
MODULE = WWW / "notification_targets_ui.js"
SOS = WWW / "components" / "sos.js"
NOTIFICATIONS = WWW / "components" / "notifications.js"
EN = WWW / "i18n" / "en.js"


def _text(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def _method(text: str, name: str) -> str:
    start = text.index(f"\n  {name}(")
    end = text.index("\n  }\n", start)
    return text[start:end]


class NotificationPeopleHelperTests(unittest.TestCase):
    def _run(self):
        script = f"""
          import {{ notificationPeople, notificationTargetCatalog, notificationTargetDisplayName }} from {json.dumps(MODULE.as_uri())};
          const notifications = {{ devices: {{
            ana_rubise: {{
              name: "Pixel 9", target_type: "rubise_native_app", enabled: true,
              rubise_mobile_device_id: "reg-1", rubise_mobile_status: "active",
              rubise_assigned_user_id: "ana", mobile_app_webhook_id: "hook-1",
            }},
            ana_companion: {{
              name: "Pixel 9", target_type: "mobile_app", enabled: true,
              companion_security: {{ assigned_user_id: "ana" }},
            }},
            ana_off: {{
              name: "Old phone", target_type: "mobile_app", enabled: false,
              companion_security: {{ assigned_user_id: "ana" }},
            }},
            shared: {{ name: "Kitchen tablet", target_type: "mobile_app", enabled: true }},
          }} }};
          const users = [
            {{ id: "ana", name: "Ana" }},
            {{ id: "ben", name: "Ben" }},
            {{ id: "gone", name: "Gone", enabled: false }},
          ];
          const catalog = notificationTargetCatalog(notifications, users);
          const t = (key) => ({{
            "notifications.targets.rubiseApp": "RUBISE App",
            "notifications.targets.companionApp": "Companion app",
          }})[key] || key;
          console.log(JSON.stringify({{
            people: notificationPeople(users, catalog).map(p => ({{ id: p.id, devices: p.devices.map(d => d.id) }})),
            names: Object.fromEntries(catalog.map(row => [row.id, notificationTargetDisplayName(row, t)])),
          }}));
        """
        result = subprocess.run(
            ["node", "--input-type=module", "-e", script],
            check=True, capture_output=True, text=True, encoding="utf-8", cwd=ROOT,
        )
        return json.loads(result.stdout)

    def test_people_list_enabled_users_with_their_enabled_phones(self):
        people = {p["id"]: p["devices"] for p in self._run()["people"]}
        self.assertEqual(set(people), {"ana", "ben"})
        self.assertEqual(sorted(people["ana"]), ["ana_companion", "ana_rubise"])
        self.assertEqual(people["ben"], [])

    def test_two_phones_with_one_name_are_told_apart_by_app_and_owner(self):
        names = self._run()["names"]
        self.assertEqual(names["ana_rubise"], "Pixel 9 · RUBISE App · Ana")
        self.assertEqual(names["ana_companion"], "Pixel 9 · Companion app · Ana")
        self.assertEqual(names["shared"], "Kitchen tablet · Companion app")


class SosPeopleCardTests(unittest.TestCase):
    def test_card_and_guide_share_the_people_first_picker(self):
        text = _text(SOS)
        self.assertEqual(text.count("${this._renderSosTargets(target)}"), 2)
        targets = _method(text, "_renderSosTargets")
        self.assertIn("_renderPeoplePicker(users", targets)
        self.assertIn('<details class="advanced-box more-targets" ?open=${extra > 0}>', targets)
        self.assertIn("this._patchTargets({ users: next })", targets)

    def test_people_are_kept_in_the_draft_copy_and_save(self):
        text = _text(SOS)
        self.assertIn("users: [...(f.notification_targets?.users ?? [])]", _method(text, "_recipientDraft"))
        self.assertIn("users: [...(sos.notification_targets?.users ?? [])]", _method(text, "_copySos"))
        self.assertIn("{ groups: [], devices: [], users: [] }", text)

    def test_devices_show_app_and_owner(self):
        text = _text(SOS)
        self.assertIn("notificationTargetDisplayName(row, t)", _method(text, "_deviceOptions"))
        self.assertIn("notifications.targets.${appKey}", _method(text, "_renderDeviceChip"))
        self.assertIn("person?.owner_name", _method(text, "_recipientLabel"))
        self.assertIn("people_without_phone", _method(text, "_renderRecipientList"))

    def test_volume_override_is_described_as_companion_only(self):
        text = _text(SOS)
        self.assertIn("sos.notifications.volumeOverrideCompanionHint", text)
        self.assertNotIn('"sos.notifications.volumeOverrideHint"', text)


class MessageEditorRubiseTests(unittest.TestCase):
    def test_escalation_offers_people(self):
        text = _text(NOTIFICATIONS)
        picker = _method(text, "_renderEscalationTargetPicker")
        self.assertIn('this._toggleEscalationTarget(kind, "users", person.id', picker)
        self.assertIn("users: []", _method(text, "_toggleEscalationTarget"))

    def test_editor_explains_both_apps_and_cloud_limits(self):
        text = _text(NOTIFICATIONS)
        for key in (
            "deviceDeliveryNote", "companionBehavior", "appBehavior", "lengthHint",
            "actionLengthHint", "speechNote", "lockScreenNote", "titleCut", "bodyCut",
        ):
            self.assertIn(f"notifications.messageEditor.rubise.{key}", text)
        self.assertIn("const RUBISE_CLOUD_TITLE_BYTES = 128;", text)
        self.assertIn("const RUBISE_CLOUD_BODY_BYTES = 512;", text)

    def test_test_result_shows_the_rubise_preview(self):
        text = _text(NOTIFICATIONS)
        self.assertIn("templateTestTargets.filter(item => item?.rubise_preview)", text)
        self.assertIn("preview.cloud_body_cut", _method(text, "_renderRubiseTestPreview"))

    def test_person_reasons_are_named(self):
        text = _text(NOTIFICATIONS)
        self.assertIn('value.startsWith("user:")', _method(text, "_viaLabel"))
        self.assertIn("this._viaLabel(v)", text)


class EnglishStringsTests(unittest.TestCase):
    def test_new_keys_exist(self):
        text = _text(EN)
        for key in (
            '"companionApp": "Companion App"', '"peopleLabel"', '"moreTargetsCount"',
            '"volumeOverrideCompanionHint"', '"personDisabled"', '"viaPerson"',
            '"unknown_notification_users"', '"people": "People"', '"previewSeverity"',
        ):
            self.assertIn(key, text)


if __name__ == "__main__":
    unittest.main()
