"""Exercise the actual route validators without requiring a running HA instance."""
import ast
from pathlib import Path
import unittest

import voluptuous as vol


class WidgetWebSocketSchemaTests(unittest.TestCase):
    def schemas(self):
        tree = ast.parse(((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "mobile_api.py").read_text(encoding="utf-8"))
        for node in tree.body:
            if isinstance(node, ast.AsyncFunctionDef) and node.name in {
                "websocket_mobile_widget_key_challenge",
                "websocket_register_mobile_widget_key",
            }:
                decorator = node.decorator_list[0]
                schema = eval(compile(ast.Expression(decorator.args[0]), "mobile_api.py", "eval"), {"vol": vol})
                yield node.name, vol.Schema(schema)

    def test_native_key_candidates_pass_both_route_schemas(self):
        schemas = list(self.schemas())
        self.assertEqual(len(schemas), 2)
        for name, schema in schemas:
            for key_class, protection, authentication in (
                ("widget_action", "device_unlocked", False),
                ("widget_confirmed_action", "user_presence", True),
            ):
                with self.subTest(route=name, key_class=key_class):
                    registering = name == "websocket_register_mobile_widget_key"
                    request = {
                        "type": "home_alarm/mobile/" + ("register_widget_key" if registering else "widget_key_challenge"),
                        "schema_version": 1,
                        "profile_id": "test-profile",
                        "key_class": key_class,
                        "algorithm": "ES256_DER",
                        "public_key": "test-public-key",
                        "hardware_backed": False,
                        "authentication_required": authentication,
                        "protection_class": protection,
                        "allowed_actions": ["arm_home", "disarm"],
                        **({"authorization": {"challenge_id": "test", "signature": "test"}} if registering else {}),
                    }
                    self.assertEqual(schema(request), request)
                    with self.assertRaises(vol.Invalid):
                        schema({**request, "key_class": "unrestricted"})
                    with self.assertRaises(vol.Invalid):
                        schema({**request, "authentication_required": "false"})

    def test_atomic_key_bundle_passes_both_route_schemas(self):
        keys = [
            {
                "key_class": "widget_action",
                "algorithm": "ES256_DER",
                "public_key": "fast-public-key",
                "hardware_backed": True,
                "authentication_required": False,
                "protection_class": "device_unlocked",
                "allowed_actions": ["arm_home"],
            },
            {
                "key_class": "widget_confirmed_action",
                "algorithm": "ES256_DER",
                "public_key": "confirmed-public-key",
                "hardware_backed": True,
                "authentication_required": True,
                "protection_class": "user_presence",
                "allowed_actions": ["disarm"],
            },
        ]
        for name, schema in self.schemas():
            registering = name == "websocket_register_mobile_widget_key"
            request = {
                "type": "home_alarm/mobile/" + (
                    "register_widget_key" if registering else "widget_key_challenge"
                ),
                "schema_version": 1,
                "profile_id": "test-profile",
                "keys": keys,
                **({
                    "authorization": {"challenge_id": "test", "signature": "test"}
                } if registering else {}),
            }
            validated = schema(request)
            self.assertEqual(keys, validated["keys"])
            with self.assertRaises(vol.Invalid):
                schema({**request, "keys": keys + [keys[0]]})


if __name__ == "__main__":
    unittest.main()
