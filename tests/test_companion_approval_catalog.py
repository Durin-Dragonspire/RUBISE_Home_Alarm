from __future__ import annotations

import ast
import types
import unittest
from pathlib import Path
from unittest.mock import Mock


class ApprovalCatalogTests(unittest.IsolatedAsyncioTestCase):
    def namespace(self, *, authorized=True):
        source = ((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / 'api.py').read_text(encoding='utf-8')
        names = {'_companion_setup_user_choices', 'AlarmCompanionDevicesView'}
        nodes = [n for n in ast.parse(source).body if getattr(n, 'name', None) in names]
        storage = types.SimpleNamespace(
            data={'users': [
                {'id': 'enabled', 'name': 'Operator', 'pin': 'never-expose', 'enabled': True, 'role': 'admin'},
                {'id': 'legacy', 'name': 'Legacy'},
                {'id': 'disabled', 'name': 'Disabled', 'enabled': False},
                {'id': 'duplicate', 'name': 'One'}, {'id': 'duplicate', 'name': 'Two'},
            ]},
            get_panel_sync_state=lambda: {'revision': 5},
            get_config_lock=lambda: {'enabled': True, 'password_hash': 'never-expose'},
        )
        lookup = Mock(return_value=storage)
        namespace = {
            'HomeAssistantView': object,
            '_require_admin_session': lambda _: None if authorized else 'forbidden',
            '_get_storage': lookup,
            '_companion_device_catalog': lambda _: [],
            '_mobile_app_device_catalog': lambda *_, **__: [],
            '_no_cache_json': lambda value: value,
        }
        exec(compile(ast.Module(body=nodes, type_ignores=[]), 'api.py', 'exec'), namespace)
        return namespace, storage, lookup

    async def test_admin_catalog_exposes_only_enabled_unique_id_name_choices(self):
        namespace, _, _ = self.namespace()
        result = await namespace['AlarmCompanionDevicesView']().get(types.SimpleNamespace(app={'hass': object()}))
        # The role is included so the app can flag admin (management) profiles.
        self.assertEqual(result['assignment_users'], [
            {'id': 'enabled', 'name': 'Operator', 'role': 'admin'},
            {'id': 'legacy', 'name': 'Legacy', 'role': 'user'}])
        self.assertTrue(result['configuration_authorization_required'])
        self.assertNotIn('never-expose', repr(result))

    async def test_non_admin_cannot_read_users_or_configuration(self):
        namespace, _, lookup = self.namespace(authorized=False)
        result = await namespace['AlarmCompanionDevicesView']().get(types.SimpleNamespace(app={}))
        self.assertEqual(result, 'forbidden')
        lookup.assert_not_called()

    def test_dictionary_user_storage_uses_same_minimal_projection(self):
        namespace, storage, _ = self.namespace()
        storage.data['users'] = {'a': {'id': 'a', 'name': 'A', 'pin': 'secret'}}
        self.assertEqual(namespace['_companion_setup_user_choices'](storage), [{'id': 'a', 'name': 'A', 'role': 'user'}])


if __name__ == '__main__':
    unittest.main()
