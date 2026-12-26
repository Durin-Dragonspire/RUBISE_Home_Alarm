"""Which push service carries a phone's cloud alerts, and the household's own settings.

Each phone declares its service when it enrolls. HA never ships a list of
gateways: it checks that what a phone declares has a safe shape, and the
household decides whether its own Firebase project or UnifiedPush may be used.
Alert content is end-to-end encrypted to the phone whichever service carries it.
"""
from __future__ import annotations

from copy import deepcopy
import ipaddress
import re
from urllib.parse import urlparse

from .mobile_cloud_protocol import LEGACY_RUBISE_CLOUD
from .mobile_cloud_state import CloudStateError

RUBISE_CLOUD = "rubise_cloud"
HOME_FIREBASE = "home_firebase"
UNIFIEDPUSH = "unifiedpush"
SERVICE_TYPES = (RUBISE_CLOUD, HOME_FIREBASE, UNIFIEDPUSH)
GATEWAY_SERVICES = frozenset({RUBISE_CLOUD})
# Package the phones' Firebase client settings are read for.
ANDROID_PACKAGE = "com.rubisehomealarm.mobile"

_PROJECT_ID = re.compile(r"^[a-z][a-z0-9-]{4,28}[a-z0-9]$")
_PROJECT_NUMBER = re.compile(r"^[0-9]{6,20}$")
_ANDROID_APP_ID = re.compile(r"^1:([0-9]{6,20}):android:[0-9a-f]{16,64}$")
_API_KEY = re.compile(r"^[A-Za-z0-9_-]{30,128}$")
_EMAIL = re.compile(r"^[a-z0-9][a-z0-9._-]{0,99}@[a-z0-9][a-z0-9.-]{1,150}\.iam\.gserviceaccount\.com$")
_KEY_ID = re.compile(r"^[0-9a-f]{16,64}$")
GOOGLE_TOKEN_URI = "https://oauth2.googleapis.com/token"


def _clean_url(value, *, maximum=2048):
    if not isinstance(value, str) or not 12 <= len(value) <= maximum or any(ord(c) < 33 or ord(c) > 126 for c in value):
        raise CloudStateError("push_service_invalid")
    try:
        parsed = urlparse(value)
        parsed.port
    except ValueError:
        raise CloudStateError("push_service_invalid") from None
    if parsed.scheme != "https" or not parsed.hostname or parsed.username or parsed.password or parsed.fragment:
        raise CloudStateError("push_service_invalid")
    return parsed


def gateway_address_rules(gateway_url, jwks_url):
    """The rules any RUBISE-protocol gateway must meet: Google API Gateway and
    Google Cloud Storage only, so a phone can't point HA at other hosts."""
    gateway, jwks = _clean_url(gateway_url), _clean_url(jwks_url)
    if (gateway.path not in {"", "/"} or gateway.query or gateway.port is not None
            or not gateway.hostname.endswith(".gateway.dev")):
        raise CloudStateError("push_service_invalid")
    if jwks.hostname != "storage.googleapis.com" or jwks.query or jwks.port is not None:
        raise CloudStateError("push_service_invalid")


def unifiedpush_endpoint(value):
    """A phone's UnifiedPush address: https only, never HA's own loopback."""
    parsed = _clean_url(value, maximum=2048)
    host = parsed.hostname.lower().rstrip(".")
    if host == "localhost" or host.endswith(".localhost"):
        raise CloudStateError("push_service_invalid")
    try:
        address = ipaddress.ip_address(host)
    except ValueError:
        return value
    if address.is_loopback or address.is_link_local or address.is_unspecified or address.is_multicast:
        raise CloudStateError("push_service_invalid")
    return value


def validate_service(raw):
    """Return a normalized copy of a phone's declared push service."""
    if raw is None:
        return deepcopy(LEGACY_RUBISE_CLOUD)
    if not isinstance(raw, dict) or raw.get("type") not in SERVICE_TYPES:
        raise CloudStateError("push_service_invalid")
    kind = raw["type"]
    if kind == UNIFIEDPUSH:
        if set(raw) != {"type"}:
            raise CloudStateError("push_service_invalid")
        return {"type": UNIFIEDPUSH}
    expected = ({"type", "project_id", "app_id"} if kind == HOME_FIREBASE
                else {"type", "project_id", "app_id", "gateway_url", "jwks_url", "issuer"})
    if set(raw) != expected or not all(isinstance(raw[key], str) for key in expected):
        raise CloudStateError("push_service_invalid")
    if not _PROJECT_ID.fullmatch(raw["project_id"]) or not _ANDROID_APP_ID.fullmatch(raw["app_id"]):
        raise CloudStateError("push_service_invalid")
    if kind == HOME_FIREBASE:
        return {key: raw[key] for key in ("type", "project_id", "app_id")}
    gateway_address_rules(raw["gateway_url"], raw["jwks_url"])
    issuer = _clean_url(raw["issuer"], maximum=256)
    if issuer.query:
        raise CloudStateError("push_service_invalid")
    return {"type": RUBISE_CLOUD, "project_id": raw["project_id"], "app_id": raw["app_id"],
            "gateway_url": raw["gateway_url"].rstrip("/"), "jwks_url": raw["jwks_url"], "issuer": raw["issuer"]}


def parse_service_account(raw):
    """The fields HA needs from a Firebase service-account key file."""
    if not isinstance(raw, dict) or raw.get("type") != "service_account":
        raise CloudStateError("home_firebase_key_invalid")
    fields = {key: raw.get(key) for key in ("project_id", "client_email", "private_key", "private_key_id", "token_uri")}
    if (not all(isinstance(value, str) for value in fields.values())
            or not _PROJECT_ID.fullmatch(fields["project_id"]) or not _EMAIL.fullmatch(fields["client_email"])
            or not _KEY_ID.fullmatch(fields["private_key_id"]) or fields["token_uri"] != GOOGLE_TOKEN_URI
            or len(fields["private_key"]) > 8192):
        raise CloudStateError("home_firebase_key_invalid")
    try:
        from cryptography.hazmat.primitives.asymmetric.rsa import RSAPrivateKey
        from cryptography.hazmat.primitives.serialization import load_pem_private_key
        key = load_pem_private_key(fields["private_key"].encode(), password=None)
    except Exception:
        raise CloudStateError("home_firebase_key_invalid") from None
    if not isinstance(key, RSAPrivateKey) or not 2048 <= key.key_size <= 4096:
        raise CloudStateError("home_firebase_key_invalid")
    return fields


def parse_google_services(raw):
    """The RUBISE Android client's public settings from google-services.json."""
    try:
        project = raw["project_info"]
        clients = raw["client"]
        if not isinstance(clients, list):
            raise TypeError
        client = next(item for item in clients
                      if item["client_info"]["android_client_info"]["package_name"] == ANDROID_PACKAGE)
        keys = client["api_key"]
        result = {"project_id": project["project_id"], "project_number": project["project_number"],
                  "app_id": client["client_info"]["mobilesdk_app_id"],
                  "api_key": keys[0]["current_key"] if isinstance(keys, list) and keys else None}
    except (KeyError, TypeError, StopIteration, IndexError):
        raise CloudStateError("home_firebase_client_invalid") from None
    match = _ANDROID_APP_ID.fullmatch(result["app_id"]) if isinstance(result["app_id"], str) else None
    if (not all(isinstance(value, str) for value in result.values())
            or not _PROJECT_ID.fullmatch(result["project_id"]) or not _PROJECT_NUMBER.fullmatch(result["project_number"])
            or not match or match.group(1) != result["project_number"] or not _API_KEY.fullmatch(result["api_key"])):
        raise CloudStateError("home_firebase_client_invalid")
    return result


def home_firebase_settings(service_account, google_services):
    key, client = parse_service_account(service_account), parse_google_services(google_services)
    if key["project_id"] != client["project_id"]:
        raise CloudStateError("home_firebase_project_mismatch")
    return {**key, **{name: client[name] for name in ("project_number", "app_id", "api_key")}}


HOME_FIREBASE_FIELDS = {"project_id", "client_email", "private_key", "private_key_id", "token_uri",
                        "project_number", "app_id", "api_key"}


class PushServiceSettings:
    """The household's choices. The private key never leaves this object
    except to sign HA's own token request."""

    STORE_KEY = "home_alarm.push_services_v1"

    def __init__(self, data=None, save=None):
        data = deepcopy(data) if data is not None else self.empty()
        self.validate(data)
        self.data, self.save = data, save

    @staticmethod
    def empty():
        return {"version": 1, "unifiedpush_allowed": True, "home_firebase": None}

    @staticmethod
    def validate(data):
        if (not isinstance(data, dict) or set(data) != {"version", "unifiedpush_allowed", "home_firebase"}
                or data["version"] != 1 or type(data["unifiedpush_allowed"]) is not bool):
            raise CloudStateError("push_settings_invalid")
        home = data["home_firebase"]
        if home is not None:
            if not isinstance(home, dict) or set(home) != HOME_FIREBASE_FIELDS:
                raise CloudStateError("push_settings_invalid")

    @classmethod
    async def create(cls, hass):
        from homeassistant.helpers.storage import Store
        store = Store(hass, 1, cls.STORE_KEY, private=True)
        data = await store.async_load()

        async def save(updated):
            await store.async_save(updated)

        try:
            return cls(data, save)
        except CloudStateError:
            # Like the cloud state: leave a damaged file for repair, offer only RUBISE cloud.
            settings = cls(None, None)
            settings.data["unifiedpush_allowed"] = False
            return settings

    async def _commit(self, updated):
        self.validate(updated)
        if self.save is None:
            raise CloudStateError("push_settings_unavailable")
        await self.save(updated)
        self.data = updated

    @property
    def home_firebase(self):
        return deepcopy(self.data["home_firebase"]) if self.data["home_firebase"] else None

    @property
    def unifiedpush_allowed(self):
        return self.data["unifiedpush_allowed"]

    async def set_home_firebase(self, service_account, google_services):
        settings = home_firebase_settings(service_account, google_services)
        await self._commit({**self.data, "home_firebase": settings})

    async def remove_home_firebase(self):
        await self._commit({**self.data, "home_firebase": None})

    async def set_unifiedpush_allowed(self, allowed):
        if type(allowed) is not bool:
            raise CloudStateError("push_settings_invalid")
        await self._commit({**self.data, "unifiedpush_allowed": allowed})

    def client_settings(self):
        """Public Firebase settings a phone needs; nothing secret."""
        home = self.data["home_firebase"]
        if not home:
            return None
        return {"project_id": home["project_id"], "sender_id": home["project_number"],
                "app_id": home["app_id"], "api_key": home["api_key"]}

    def admin_status(self):
        home = self.data["home_firebase"]
        return {"unifiedpush_allowed": self.data["unifiedpush_allowed"],
                "home_firebase": None if not home else {
                    "project_id": home["project_id"], "client_email": home["client_email"],
                    "app_id": home["app_id"]}}

    def offers(self, service):
        """Whether this household lets a phone use ``service``."""
        kind = service.get("type")
        if kind == RUBISE_CLOUD:
            return True
        if kind == UNIFIEDPUSH:
            return self.data["unifiedpush_allowed"]
        home = self.data["home_firebase"]
        return bool(kind == HOME_FIREBASE and home and service.get("project_id") == home["project_id"]
                    and service.get("app_id") == home["app_id"])
