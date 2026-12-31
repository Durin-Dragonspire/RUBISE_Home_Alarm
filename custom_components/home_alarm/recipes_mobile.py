"""Recipes for the RUBISE app: Alarm Scheduler, Smart Arm Triggers, Alarm
Reactions, Action Schedules and Vacation Schedules.

Every personal phone may view every recipe and its status. Every change and
every test needs admin access (``mobile_admin_access``), the same grant
Phone Departure uses, which follows Config Lock. Changes go through the same
validation and storage form as the config panel (``recipe_mutations`` and
``smart_arm_triggers.apply_smart_arm_rule_mutation``), with revision checks,
an audit entry, a config-changed event so open panels refresh, and a runtime
reload.
"""

from __future__ import annotations

import copy
import json
import time

from .const import DOMAIN
from .mobile_admin_access import admin_access_for
from .storage_transaction import storage_config_transaction

MAX_REQUEST_BYTES = 64 * 1024
MAX_CATALOG_ENTITIES = 200
COLLECTIONS = (
    "alarm_schedules", "smart_arm_rules", "alarm_reactions", "action_schedules", "vacation_schedules",
    "action_tags",
)
OPERATIONS = {
    "upsert", "delete", "set_enabled", "set_manual", "regenerate_end_actions",
    "skip_next", "clear_skip", "rearm",
}
_REQUIRED = {"operation", "request_id", "collection", "id"}
_OPTIONAL = {"expected_revision", "record", "enabled", "manual_on", "link"}
_SMART_ARM_OPERATIONS = {"upsert", "delete", "set_enabled", "rearm"}
_TAG_OPERATIONS = {"upsert", "delete", "set_enabled"}


class RecipesMobileError(ValueError):
    def __init__(self, code: str):
        super().__init__(code)
        self.code = code


class RecipesMobileService:
    """Mobile entry point for recipes."""

    def __init__(self, protocol, *, clock=time.monotonic):
        from .mobile_secure_actions import MobileRegistrationRecoveryAuthority

        self.protocol = protocol
        self.hass = protocol.hass
        self.storage = protocol.storage
        self.authority = MobileRegistrationRecoveryAuthority(protocol.devices, operation="recipes_request")
        self.access = admin_access_for(protocol, clock=clock, error=RecipesMobileError)

    # --- identity -----------------------------------------------------------

    def _device(self, profile_id: str, ha_user_id: str) -> dict:
        from .mobile_device_manager import role_controls_paused

        record = self.protocol.devices.require_for_connection(profile_id, ha_user_id)
        if record.get("status") != "active":
            raise RecipesMobileError("recipes_approval_required")
        if record.get("usage_profile") != "personal" or role_controls_paused(record):
            raise RecipesMobileError("recipes_role_unavailable")
        return record

    def _access_device(self, profile_id: str, ha_user_id: str) -> dict:
        """Devices that may hold admin access: Personal phones and Alarm Panels.

        Recipes themselves stay Personal-only through ``_device``; a panel's
        grant is only seen by tools that accept panels.
        """
        from .mobile_device_manager import role_controls_paused

        record = self.protocol.devices.require_for_connection(profile_id, ha_user_id)
        if record.get("status") != "active":
            raise RecipesMobileError("recipes_approval_required")
        if record.get("usage_profile") not in {"personal", "shared_alarm_interface"} or role_controls_paused(record):
            raise RecipesMobileError("recipes_role_unavailable")
        return record

    def _request_device(self, profile_id: str, ha_user_id: str, request: dict) -> dict:
        """Tags can be managed on an Alarm Panel too; other recipes cannot."""
        if request.get("collection") == "action_tags":
            return self._access_device(profile_id, ha_user_id)
        return self._device(profile_id, ha_user_id)

    def _domain_data(self) -> dict:
        return self.hass.data.get(DOMAIN, {})

    def _require_admin(self, profile_id: str, record: dict, connection, *, shared: bool = False) -> dict:
        grant = self.access.grant(profile_id, record["device_id"], connection, include_shared=shared)
        if grant is None:
            raise RecipesMobileError("recipes_admin_required")
        return grant

    # --- read ---------------------------------------------------------------

    def _collections(self) -> dict:
        from .recipe_engine import (
            inspect_action_schedule,
            inspect_alarm_schedule,
            inspect_vacation_schedule,
            project_alarm_reaction,
        )

        recipes = self.storage.data.get("sensor_manager", {}).get("recipes", {})
        engine = self._domain_data().get("recipe_engine")
        if engine is not None:
            alarm = engine.get_alarm_schedule_views()
            action = engine.get_action_schedule_views()
            vacation = engine.get_vacation_schedule_views()
            reactions = engine.get_alarm_reaction_views()
        else:
            alarm = [inspect_alarm_schedule(item) for item in recipes.get("alarm_schedules", []) if isinstance(item, dict)]
            action = [inspect_action_schedule(item) for item in recipes.get("action_schedules", []) if isinstance(item, dict)]
            vacation = [inspect_vacation_schedule(item) for item in recipes.get("vacation_schedules", []) if isinstance(item, dict)]
            reactions = [project_alarm_reaction(item) for item in recipes.get("alarm_reactions", []) if isinstance(item, dict)]
        for view in (*alarm, *action):
            view.setdefault("skipped_occurrence", (view.get("skip_next") or {}).get("date"))
        return {
            "alarm_schedules": alarm,
            "action_schedules": action,
            "vacation_schedules": vacation,
            "alarm_reactions": reactions,
        }

    def _smart_arm(self) -> dict:
        from .smart_arm_triggers import (
            SMART_ARM_ACTIONS,
            SMART_ARM_PIN_POLICIES,
            SMART_ARM_TRIGGER_TYPES,
            inspect_smart_arm_rule,
            normalize_smart_arm_config,
            smart_arm_templates,
        )

        manager = self._domain_data().get("smart_arm_triggers")
        if manager is not None:
            payload = manager.payload()
            rules = payload.get("rules") or []
            enabled = payload.get("enabled", True)
            sources = payload.get("source_options") or {}
            templates = payload.get("templates") or smart_arm_templates()
        else:
            config = normalize_smart_arm_config(
                self.storage.data.get("sensor_manager", {}).get("recipes", {}).get("smart_arm_triggers")
            )
            rules = [inspect_smart_arm_rule(item) for item in config.get("rules", [])]
            enabled = config.get("enabled", True)
            sources = {}
            templates = smart_arm_templates()
        return {
            "enabled": bool(enabled),
            # Phone Departure profiles are their own tool, never listed here.
            "rules": copy.deepcopy(rules),
            "templates": copy.deepcopy(templates),
            "source_options": copy.deepcopy(sources),
            "trigger_types": list(SMART_ARM_TRIGGER_TYPES),
            "alarm_actions": [item for item in SMART_ARM_ACTIONS if item != "disarm"],
            "pin_policies": list(SMART_ARM_PIN_POLICIES),
        }

    def _entities(self, domain: str) -> list[dict]:
        states = getattr(self.hass, "states", None)
        try:
            items = list(states.async_all(domain)) if states is not None and hasattr(states, "async_all") else []
        except Exception:  # noqa: BLE001 - the catalog is best effort
            items = []
        result = []
        for state in items[:MAX_CATALOG_ENTITIES]:
            entity_id = str(getattr(state, "entity_id", "") or "")
            attributes = getattr(state, "attributes", {}) or {}
            if entity_id:
                result.append({"entity_id": entity_id, "name": str(attributes.get("friendly_name") or entity_id)})
        return sorted(result, key=lambda item: item["name"].lower())

    def _action_targets(self) -> list[dict]:
        try:
            from .device_capabilities import build_device_capability_registry

            registry = build_device_capability_registry(self.hass, self.storage.data)
        except Exception:  # noqa: BLE001 - the catalog is best effort
            return []
        targets = []
        for target in registry.get("registered_targets", []) or []:
            if not isinstance(target, dict) or target.get("enabled") is False:
                continue
            capability = target.get("capability") or {}
            actions = []
            for action in capability.get("actions") or []:
                if not isinstance(action, dict) or action.get("supported") is False or not action.get("service"):
                    continue
                parameters = [
                    {key: param.get(key) for key in ("key", "type", "min", "max", "options", "optional", "unknown")
                     if param.get(key) is not None}
                    for param in (action.get("parameters") or {}).values()
                    if isinstance(param, dict) and param.get("supported") is not False
                ]
                actions.append({
                    "id": action.get("id"),
                    "service": action.get("service"),
                    "requires_confirmation": bool(action.get("requires_confirmation")),
                    "warnings": list(action.get("warnings") or []),
                    "parameters": parameters,
                })
            entity_id = str(target.get("entity_id") or "")
            targets.append({
                "id": str(target.get("id") or ""),
                "entity_id": entity_id,
                "domain": str(target.get("domain") or entity_id.split(".", 1)[0]),
                "name": str(target.get("friendly_name") or capability.get("name") or entity_id),
                "available": bool(target.get("available")),
                "warnings": list(target.get("warnings") or []),
                "actions": actions,
            })
        return targets

    def _sensor_alert_rules(self) -> list[dict]:
        """Administrator Sensor Alert rules a reaction can be linked to."""
        sensor_alerts = (self.storage.data.get("notifications") or {}).get("sensor_alerts") or {}
        rules = sensor_alerts.get("rules") if isinstance(sensor_alerts, dict) else None
        return [
            {"id": str(rule["id"]), "name": str(rule.get("name") or rule["id"])}
            for rule in (rules if isinstance(rules, list) else [])
            if isinstance(rule, dict) and rule.get("id")
        ]

    def _catalog(self) -> dict:
        from .recipe_engine import (
            ALARM_REACTION_TRIGGER_STATES,
            ALARM_SCHEDULE_ACTIONS,
            MODE_FILTER_VALUES,
            RECIPE_ACTION_LIMIT,
        )

        return {
            "action_targets": self._action_targets(),
            "scenes": self._entities("scene"),
            "scripts": self._entities("script"),
            "reaction_trigger_states": sorted(ALARM_REACTION_TRIGGER_STATES),
            "sensor_alert_rules": self._sensor_alert_rules(),
            "mode_filters": [item for item in MODE_FILTER_VALUES if item != "selected"],
            "alarm_actions": list(ALARM_SCHEDULE_ACTIONS),
            "action_limit": RECIPE_ACTION_LIMIT,
        }

    def overview(self, profile_id: str, ha_user_id: str, connection=None) -> dict:
        record = self._device(profile_id, ha_user_id)
        elevation = self.access.view(profile_id, record["device_id"], connection)
        manager = self._domain_data().get("smart_arm_triggers")
        household = manager.household_status() if manager is not None and hasattr(manager, "household_status") else {}
        engine = self._domain_data().get("recipe_engine")
        config = getattr(self.hass, "config", None)
        return {
            "schema_version": 1,
            **self._collections(),
            "smart_arm": self._smart_arm(),
            "catalog": self._catalog(),
            "household": {"members": [
                {"name": item.get("name"), "state_kind": item.get("state_kind")}
                for item in (household.get("members") or [])
            ]},
            "time_zone": str(getattr(config, "time_zone", "") or ""),
            "today": engine.local_today().isoformat() if engine is not None else None,
            "scheduler_active": engine is not None,
            "elevation": elevation,
            "elevation_methods": self.access.methods_for(connection, profile_id),
            # Approval always takes the PIN or password, also under Config Lock.
            "admin_password_accepted": self.access.admin_password_accepted(),
            "approval_password_accepted": True,
            "editable": bool(elevation.get("active")),
        }

    # --- action tags --------------------------------------------------------

    def tags_overview(self, profile_id: str, ha_user_id: str, connection) -> dict:
        """The action tags, and everything their editor offers."""
        from .action_tag_links import records
        from .action_tags import ARM_ACTIONS, editor_options, project_action_tag

        record = self._access_device(profile_id, ha_user_id)
        self._require_admin(profile_id, record, connection, shared=True)
        tags = [project_action_tag(row) for row in records(self.storage)]
        try:
            from .recipe_engine import apply_recipe_action_readiness

            apply_recipe_action_readiness(self.hass, self.storage.data, {"action_tags": tags})
        except Exception:  # noqa: BLE001 - readiness is only shown
            pass
        catalog = self._catalog()
        return {
            "schema_version": 1,
            "tags": tags,
            "catalog": {
                key: catalog[key]
                for key in ("action_targets", "scenes", "scripts", "mode_filters", "action_limit")
            } | {"arm_actions": list(ARM_ACTIONS)},
            **editor_options(self.hass, self.storage),
        }

    def tag_label(self, profile_id: str, ha_user_id: str, connection, tag_id: str) -> dict:
        """What to print, or to write on a sticker."""
        from .action_tag_links import label_url, records

        record = self._access_device(profile_id, ha_user_id)
        self._require_admin(profile_id, record, connection, shared=True)
        tag = next((row for row in records(self.storage) if str(row.get("id") or "") == tag_id), None)
        if tag is None:
            raise RecipesMobileError("recipe_not_found")
        url = label_url(tag)
        if url is None:
            raise RecipesMobileError("tag_has_no_label")
        return {"schema_version": 1, "name": str(tag.get("name") or ""), "url": url}

    def tag_preview(self, profile_id: str, ha_user_id: str, connection, tag_id: str) -> dict:
        """What a scan on this device would do now. Runs nothing."""
        from .action_tag_runner import second_is_next, step_name
        from .action_tag_links import records
        from .action_tags import inspect_action_tag
        from .mobile_tags import service_for as tag_service_for
        from .recipe_engine import recipe_action_preflight

        record = self._access_device(profile_id, ha_user_id)
        self._require_admin(profile_id, record, connection, shared=True)
        raw = next((row for row in records(self.storage) if str(row.get("id") or "") == tag_id), None)
        if raw is None:
            raise RecipesMobileError("recipe_not_found")
        tag = inspect_action_tag(raw)
        service = tag_service_for(self.protocol)
        plan = service.plan(tag, record)
        second = second_is_next(self.hass, tag, plan["alarm_action"])
        steps = []
        for action in tag["second_actions" if second else "actions"]:
            _normalized, failure = recipe_action_preflight(self.hass, self.storage.data, action)
            steps.append({
                "name": step_name(self.hass, action), "service": action.get("service"),
                "error": (failure or {}).get("error"),
            })
        return {"schema_version": 1, **plan, "steps": steps}

    # --- admin access -------------------------------------------------------

    async def elevate(self, profile_id: str, ha_user_id: str, connection, *, method: str, credential: str) -> dict:
        record = self._access_device(profile_id, ha_user_id)
        return await self.access.elevate(profile_id, ha_user_id, connection, record,
                                         method=method, credential=credential)

    def end_elevation(self, profile_id: str, ha_user_id: str) -> dict:
        record = self._access_device(profile_id, ha_user_id)
        return self.access.end(profile_id, record["device_id"])

    def elevation_status(self, profile_id: str, ha_user_id: str, connection) -> dict:
        record = self._access_device(profile_id, ha_user_id)
        panel = record.get("usage_profile") == "shared_alarm_interface"
        return {
            "elevation": self.access.view(profile_id, record["device_id"], connection, include_shared=panel),
            # A panel has nobody signed in, so it never offers "your own password".
            "elevation_methods": self.access.methods() if panel else self.access.methods_for(connection, profile_id),
            "admin_password_accepted": self.access.admin_password_accepted(),
        }

    # --- signed writes ------------------------------------------------------

    @staticmethod
    def _validate_request(request: dict) -> None:
        if not isinstance(request, dict) or not _REQUIRED <= set(request) or set(request) - _REQUIRED - _OPTIONAL:
            raise RecipesMobileError("invalid_recipe_request")
        if request.get("operation") not in OPERATIONS or request.get("collection") not in COLLECTIONS:
            raise RecipesMobileError("invalid_recipe_request")
        request_id = request.get("request_id")
        if not isinstance(request_id, str) or not 8 <= len(request_id) <= 128:
            raise RecipesMobileError("invalid_request_id")
        record_id = request.get("id")
        if not isinstance(record_id, str) or not 1 <= len(record_id) <= 128:
            raise RecipesMobileError("invalid_recipe_request")
        operation = request["operation"]
        if operation == "upsert" and not isinstance(request.get("record"), dict):
            raise RecipesMobileError("recipe_record_required")
        if operation != "upsert" and "record" in request:
            raise RecipesMobileError("invalid_recipe_request")
        if "link" in request and (
            operation != "upsert" or request["collection"] != "action_tags"
            or not isinstance(request["link"], dict)
        ):
            raise RecipesMobileError("invalid_recipe_request")
        if request["collection"] == "action_tags" and operation not in _TAG_OPERATIONS:
            raise RecipesMobileError("invalid_recipe_mutation")
        if operation not in {"upsert"} and type(request.get("expected_revision")) is not int:
            raise RecipesMobileError("expected_revision_required")
        if operation == "set_enabled" and type(request.get("enabled")) is not bool:
            raise RecipesMobileError("enabled_must_be_boolean")
        if operation == "set_manual" and type(request.get("manual_on")) is not bool:
            raise RecipesMobileError("manual_on_must_be_boolean")
        if request["collection"] == "smart_arm_rules" and operation not in _SMART_ARM_OPERATIONS:
            raise RecipesMobileError("invalid_recipe_mutation")
        if len(json.dumps(request)) > MAX_REQUEST_BYTES:
            raise RecipesMobileError("recipe_request_too_large")

    def challenge(self, profile_id: str, ha_user_id: str, request: dict) -> dict:
        self._validate_request(request)
        record = self._request_device(profile_id, ha_user_id, request)
        return self.authority.issue(
            record=record, ha_user_id=ha_user_id,
            server_generation=self.protocol.devices.server_generation, candidate=request,
        )

    async def execute(self, profile_id: str, ha_user_id: str, request: dict, authorization: dict,
                      connection=None) -> dict:
        self._validate_request(request)
        record = self._request_device(profile_id, ha_user_id, request)
        reason = self.authority.verify(
            record=record, ha_user_id=ha_user_id,
            server_generation=self.protocol.devices.server_generation,
            candidate=request, authorization=authorization if isinstance(authorization, dict) else {},
        )
        if reason:
            raise RecipesMobileError(reason)
        grant = self._require_admin(
            profile_id, record, connection, shared=request["collection"] == "action_tags",
        )
        if request["operation"] == "upsert" and "expected_revision" not in request and self._exists(
            request["collection"], request["id"]
        ):
            # Changing an existing recipe must name the version it changes.
            raise RecipesMobileError("expected_revision_required")
        data = {
            "collection": request["collection"],
            "action": request["operation"],
            "id": request["id"],
            **{key: request[key] for key in ("expected_revision", "record", "enabled", "manual_on", "link") if key in request},
        }
        return await self._apply(record, grant, data)

    def _exists(self, collection: str, record_id: str) -> bool:
        recipes = self.storage.data.get("sensor_manager", {}).get("recipes", {})
        if collection == "smart_arm_rules":
            items = (recipes.get("smart_arm_triggers") or {}).get("rules") or []
        else:
            items = recipes.get(collection) or []
        return any(
            isinstance(item, dict) and str(item.get("id") or item.get("schedule_id") or "") == record_id
            for item in items
        )

    async def _apply(self, record: dict, grant: dict, data: dict, *, approved_by: str | None = None) -> dict:
        from .config_audit import category_for_section, snapshot_for_section
        from .notification_device_lifecycle import excluded_notification_target_references
        from .recipe_mutations import apply_recipe_mutation
        from .smart_arm_triggers import apply_smart_arm_rule_mutation

        collection = data["collection"]
        section = "recipes_smart_arm_triggers" if collection == "smart_arm_rules" else "recipes_mutation"
        engine = self._domain_data().get("recipe_engine")
        async with storage_config_transaction(self.storage):
            recipes = self.storage.data.setdefault("sensor_manager", {}).setdefault("recipes", {})
            before = copy.deepcopy(recipes)
            audit_before = snapshot_for_section(self.storage.data, section)
            try:
                if collection == "smart_arm_rules":
                    updated, result = apply_smart_arm_rule_mutation(recipes.get("smart_arm_triggers"), data)
                    recipes["smart_arm_triggers"] = updated
                else:
                    result = apply_recipe_mutation(
                        self.storage, data, approved_by=approved_by, engine=engine, today=self._today(engine),
                    )
                if excluded_notification_target_references(self.storage.data):
                    raise RecipesMobileError("excluded_notification_target_reference")
            except KeyError as exc:
                self._restore(recipes, before)
                raise RecipesMobileError(str(exc).strip("'\"") or "recipe_not_found") from None
            except (RuntimeError, ValueError, PermissionError) as exc:
                self._restore(recipes, before)
                if isinstance(exc, RecipesMobileError):
                    raise
                raise RecipesMobileError(str(exc) or "recipe_request_failed") from None
            stored = result.get("record") if isinstance(result.get("record"), dict) else result.get("removed") or {}
            try:
                self.storage.append_config_audit(
                    category=category_for_section(section),
                    action=data["action"],
                    target_type=collection,
                    target_id=data["id"],
                    target_name=str(stored.get("name") or stored.get("label") or ""),
                    before=audit_before,
                    after=snapshot_for_section(self.storage.data, section),
                    actor={
                        "type": "mobile_device",
                        "id": record["device_id"],
                        "elevated": True,
                        "elevated_by": grant.get("admin_user_id") or None,
                        "elevation_method": grant.get("proof"),
                    },
                    metadata={"source": "mobile_recipes", "section": section},
                )
                await self.storage.save(
                    emit_config_changed=True,
                    changed_domains={"sensor_manager"},
                    change_source="mobile_recipes",
                    operation=f"recipes_{data['action']}",
                )
            except Exception:
                self._restore(recipes, before)
                raise
        await self._reload(collection)
        saved = result.get("record")
        if collection == "action_tags" and saved is not None:
            from .action_tags import project_action_tag

            saved = project_action_tag(saved)
        return {"schema_version": 1, "result": {
            "action": data["action"], "collection": collection, "id": data["id"],
            "record": saved,
        }}

    @staticmethod
    def _today(engine):
        if engine is not None:
            return engine.local_today()
        try:
            from homeassistant.util import dt as dt_util

            return dt_util.as_local(dt_util.utcnow()).date()
        except Exception:  # noqa: BLE001 - isolated tests without Home Assistant
            return None

    @staticmethod
    def _restore(recipes: dict, before: dict) -> None:
        recipes.clear()
        recipes.update(before)

    async def _reload(self, collection: str) -> None:
        domain = self._domain_data()
        try:
            if collection == "smart_arm_rules":
                manager = domain.get("smart_arm_triggers")
                if manager is not None:
                    await manager.async_reload(preserve_location_episodes=True)
            else:
                engine = domain.get("recipe_engine")
                if engine is not None:
                    await engine.async_reload()
        except Exception:  # noqa: BLE001 - saved; the next reload applies it
            import logging

            logging.getLogger(__name__).warning("Recipe runtime reload after an app change failed", exc_info=True)

    # --- approval and tests -------------------------------------------------

    async def approve(self, profile_id: str, ha_user_id: str, connection, *, schedule_id: str,
                      expected_revision: int, pin: str) -> dict:
        """Approve a scheduled arm/disarm with an administrator's PIN or app password."""
        record = self._device(profile_id, ha_user_id)
        grant = self._require_admin(profile_id, record, connection)
        if type(expected_revision) is not int:
            raise RecipesMobileError("expected_revision_required")
        authority = self.access._authority()
        principal = authority.require_connection(connection, profile_id=profile_id)
        admin = await self.access.verify_admin_secret(
            authority, principal, ha_user_id, pin, attempted_action="recipes_approve",
        )
        return await self._apply(record, grant, {
            "collection": "alarm_schedules", "action": "approve", "id": schedule_id,
            "expected_revision": expected_revision,
        }, approved_by=str(admin.get("id") or ""))

    async def test(self, profile_id: str, ha_user_id: str, connection, *, collection: str,
                   record_id: str, phase: str = "start", confirm_live: bool = False) -> dict:
        """Test a stored recipe. Live tests run real actions and need confirmation."""
        record = self._device(profile_id, ha_user_id)
        self._require_admin(profile_id, record, connection)
        if collection not in COLLECTIONS or collection == "action_tags" or phase not in {"start", "end"}:
            raise RecipesMobileError("invalid_recipe_request")
        domain = self._domain_data()
        if collection == "smart_arm_rules":
            manager = domain.get("smart_arm_triggers")
            if manager is None:
                raise RecipesMobileError("scheduler_unavailable")
            result = await manager.async_test_rule(record_id)
            return {"schema_version": 1, "result": {**result, "dry_run": True}}
        engine = domain.get("recipe_engine")
        if engine is None:
            raise RecipesMobileError("scheduler_unavailable")
        views = self._collections()[collection]
        target = next((item for item in views if str(item.get("id") or "") == record_id), None)
        if target is None:
            raise RecipesMobileError("recipe_not_found")
        if collection == "alarm_reactions":
            action_count = len(target.get("actions") or [])
        elif collection == "alarm_schedules":
            action_count = 1
        else:
            action_count = len(target.get("start_actions" if phase == "start" else "end_actions") or [])
        preview = {
            "collection": collection, "id": record_id, "phase": phase,
            "action_count": action_count, "may_change_alarm": collection == "alarm_schedules",
        }
        if confirm_live is not True:
            return {"schema_version": 1, "result": {"ok": True, "preview": preview, "live": False}}
        if collection == "alarm_schedules":
            result = await engine.async_test_alarm_schedule(record_id)
        elif collection == "action_schedules":
            result = await engine.async_test_action_schedule(record_id, phase=phase)
        elif collection == "vacation_schedules":
            result = await engine.async_test_schedule(record_id, phase=phase)
        else:
            result = await engine.async_test_reaction(record_id)
        return {"schema_version": 1, "result": {**result, "preview": preview, "live": True}}


def service_for(protocol) -> RecipesMobileService:
    service = getattr(protocol, "_recipes_mobile_service", None)
    if service is None:
        service = RecipesMobileService(protocol)
        protocol._recipes_mobile_service = service
    return service
