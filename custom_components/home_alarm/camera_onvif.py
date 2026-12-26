"""Optional direct ONVIF capability path, isolated from HA camera entities."""

from __future__ import annotations

import asyncio
from collections import OrderedDict
from datetime import datetime, timedelta, timezone
from functools import partial
import hashlib
import ipaddress
import logging
import re
from typing import Any, Callable
from urllib.parse import quote, urlparse, urlunparse

_LOGGER = logging.getLogger(__name__)
REQUIREMENTS = ["onvif-zeep-async==4.2.1"]
MAX_TOPICS = 64
MAX_MESSAGES = 100
MAX_SNAPSHOT_BYTES = 2 * 1024 * 1024
MAX_HOST_LENGTH = 253
LOCAL_NETWORKS = tuple(ipaddress.ip_network(cidr) for cidr in (
    "10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16",
))
POLL_TIMEOUT = timedelta(seconds=30)
SUBSCRIPTION_TIME = timedelta(minutes=10)
MAX_EVENT_AGE_SECONDS = 60
CLOCK_RECHECK_SECONDS = 60
ONVIF_TOPIC_NAMESPACE = "http://www.onvif.org/ver10/topics"
TOPIC_ATTRIBUTE = "{http://docs.oasis-open.org/wsn/t-1}topic"
DETECTION_TOPIC_HINT = re.compile(r"ruleengine|motion|human|person|people|vehicle|tamper|intrusion", re.I)


def validate_endpoint(host: str, port: int) -> tuple[str, int]:
    host = str(host or "").strip().lower()
    try:
        port = int(port)
    except (TypeError, ValueError):
        raise ValueError("onvif_endpoint_invalid") from None
    if not host or len(host) > MAX_HOST_LENGTH or not 1 <= port <= 65535:
        raise ValueError("onvif_endpoint_invalid")
    if any(value in host for value in ("/", "\\", "@", "#", "?", "%", ":")):
        raise ValueError("onvif_endpoint_invalid")
    try:
        address = ipaddress.ip_address(host)
    except ValueError:
        raise ValueError("onvif_endpoint_invalid") from None
    if not isinstance(address, ipaddress.IPv4Address) or not any(
        address in network for network in LOCAL_NETWORKS
    ):
        raise ValueError("onvif_endpoint_invalid")
    return host, port


def onvif_source_ref(topic: str) -> str:
    return "onvif." + hashlib.sha256(topic.encode("utf-8")).hexdigest()[:16]


def _field(value: Any, key: str, default=None):
    return value.get(key, default) if isinstance(value, dict) else getattr(value, key, default)


def _topic_text(message: Any) -> str:
    topic = _field(message, "Topic")
    value = _field(topic, "_value_1", topic)
    candidate = str(value or "").rstrip("/.")
    return candidate if len(candidate) <= 256 and re.fullmatch(r"[A-Za-z0-9_:/.-]+", candidate) else ""


def _simple_items(value: Any, depth: int = 0) -> list[tuple[str, str]]:
    if depth > 8 or value is None:
        return []
    if isinstance(value, (list, tuple)):
        return [item for member in value[:MAX_MESSAGES] for item in _simple_items(member, depth + 1)]
    if isinstance(value, dict):
        if "Name" in value and "Value" in value:
            return [(str(value["Name"])[:80], str(value["Value"])[:80])]
        return [item for member in value.values() for item in _simple_items(member, depth + 1)]
    name, item_value = _field(value, "Name"), _field(value, "Value")
    if name is not None and item_value is not None:
        return [(str(name)[:80], str(item_value)[:80])]
    result = []
    for key in ("Message", "Data", "SimpleItem", "Source", "_value_1", "NotificationMessage"):
        result.extend(_simple_items(_field(value, key), depth + 1))
    return result[:MAX_MESSAGES]


def _element_payload(element: Any) -> dict:
    """Read a tt:Message that the SOAP library left as a raw XML element."""
    payload = {key: element.get(key) for key in ("UtcTime", "PropertyOperation")}
    for section in element:
        if isinstance(section.tag, str):
            payload[section.tag.rpartition("}")[2]] = [
                {"Name": item.get("Name"), "Value": item.get("Value")} for item in section
                if isinstance(item.tag, str) and item.tag.rpartition("}")[2] == "SimpleItem"
            ]
    return payload


def _message_payload(message: Any) -> Any:
    """The event is the wildcard child of the Message element (``_value_1``)."""
    wrapper = _field(message, "Message")
    payload = _field(wrapper, "_value_1")
    if isinstance(payload, (list, tuple)):
        payload = payload[0] if payload else None
    if payload is None:
        payload = _field(wrapper, "Message", wrapper)
    return _element_payload(payload) if isinstance(getattr(payload, "tag", None), str) else payload


def _parsed_message(message: Any) -> dict | None:
    """Topic, boolean items and camera time of an event, before any clock check."""
    topic = _topic_text(message)
    if not topic:
        return None
    payload = _message_payload(message)
    raw_time = _field(payload, "UtcTime")
    if isinstance(raw_time, datetime):
        stamp = raw_time
    else:
        try:
            stamp = datetime.fromisoformat(str(raw_time or "").replace("Z", "+00:00"))
        except ValueError:
            stamp = None
    if stamp is not None and stamp.tzinfo is None:
        stamp = stamp.replace(tzinfo=timezone.utc)  # ONVIF defines UtcTime as UTC.
    data = _field(payload, "Data")
    items = _simple_items(payload if data is None else data)
    values = {}
    for name, value in items:
        normalized_name = name.strip().lower()
        normalized_value = value.strip().lower()
        if not re.fullmatch(r"[a-z][a-z0-9_]{0,79}", normalized_name):
            continue
        if normalized_value in {"true", "1", "on", "active"}:
            values[normalized_name] = True
        elif normalized_value in {"false", "0", "off", "inactive"}:
            values[normalized_name] = False
    if not values:
        return None
    return {"topic": topic, "source_ref": onvif_source_ref(topic), "items": values, "stamp": stamp,
            "source": tuple(sorted(_simple_items(_field(payload, "Source")))),
            "initialized": str(_field(payload, "PropertyOperation", "") or "").lower() == "initialized"}


def _event_record(parsed: dict, clock_offset: timedelta | None = None) -> dict | None:
    """A detection record, or None when the event is undated or not from now."""
    stamp = parsed["stamp"]
    camera_now = datetime.now(timezone.utc) + (clock_offset or timedelta())
    if stamp is None or abs((camera_now - stamp).total_seconds()) > MAX_EVENT_AGE_SECONDS:
        return None
    return {"topic": parsed["topic"], "source_ref": parsed["source_ref"], "items": parsed["items"],
            "timestamp": stamp.astimezone(timezone.utc).isoformat(timespec="microseconds")}


def normalized_message(message: Any, clock_offset: timedelta | None = None) -> dict | None:
    parsed = _parsed_message(message)
    return None if parsed is None or parsed["initialized"] else _event_record(parsed, clock_offset)


async def camera_clock_offset(camera: Any) -> timedelta | None:
    """How far the camera's clock is ahead of ours, or None when it won't say."""
    try:
        async with asyncio.timeout(5):
            service = await camera.create_devicemgmt_service()
            started = datetime.now(timezone.utc)
            try:
                reply = await service.authless_GetSystemDateAndTime()
            except Exception:
                started = datetime.now(timezone.utc)
                reply = await service.GetSystemDateAndTime()
            midpoint = started + (datetime.now(timezone.utc) - started) / 2
        utc = _field(reply, "UTCDateTime")
        date, clock = _field(utc, "Date"), _field(utc, "Time")
        return datetime(
            *(int(_field(date, key)) for key in ("Year", "Month", "Day")),
            *(int(_field(clock, key)) for key in ("Hour", "Minute", "Second")), tzinfo=timezone.utc,
        ) - midpoint
    except Exception:
        return None


def _element_topics(element: Any, prefix: str = "", namespace: str = "", depth: int = 0) -> list[str]:
    """Topic paths below one raw TopicSet element, spelled as events spell them."""
    if depth > 12 or len(prefix) > 240 or not isinstance(element.tag, str):
        return []
    own_namespace, _, name = element.tag.rpartition("}")
    own_namespace = own_namespace.lstrip("{")
    if name == "MessageDescription":
        return []
    if own_namespace and own_namespace != namespace:
        label = "tns1" if own_namespace == ONVIF_TOPIC_NAMESPACE else getattr(element, "prefix", None)
        name = f"{label}:{name}" if label else name
    path = f"{prefix}/{name}" if prefix else name
    described = any(isinstance(child.tag, str) and child.tag.rpartition("}")[2] == "MessageDescription"
                    for child in element)
    is_topic = described or str(element.get(TOPIC_ATTRIBUTE) or "").strip().lower() in {"true", "1"}
    paths = [path] if is_topic else []
    for child in element:
        paths.extend(_element_topics(child, path, own_namespace or namespace, depth + 1))
    return paths


def _advertised_topics(topic_set: Any) -> list[str]:
    elements = [row for row in (_field(topic_set, "_value_1") or [])
                if isinstance(getattr(row, "tag", None), str)]
    if elements:
        paths = [path for element in elements for path in _element_topics(element)]
    elif isinstance(topic_set, dict):
        paths = _topic_paths(topic_set)
    else:
        from zeep.helpers import serialize_object
        paths = _topic_paths(serialize_object(topic_set))
    # A camera keeps a limited number of channels, so list likely detections first.
    paths = list(dict.fromkeys(path for path in paths if re.fullmatch(r"[A-Za-z0-9_:/.-]{1,256}", path)))
    return sorted(paths, key=lambda path: not DETECTION_TOPIC_HINT.search(path))[:MAX_TOPICS]


def _topic_paths(value: Any, prefix: str = "", depth: int = 0) -> list[str]:
    if depth > 12 or len(prefix) > 240:
        return []
    if not isinstance(value, dict):
        return [prefix] if prefix else []
    paths = []
    for key, child in value.items():
        if str(key).startswith("_") or (not depth and key == "documentation"):
            continue
        path = f"{prefix}/{key}" if prefix else str(key)
        paths.extend(_topic_paths(child, path, depth + 1))
        if len(paths) >= MAX_TOPICS:
            break
    return paths[:MAX_TOPICS]


async def ensure_library(hass) -> None:
    try:
        import onvif  # noqa: F401
        return
    except ImportError:
        pass
    try:
        from homeassistant.requirements import async_process_requirements
        await async_process_requirements(hass, "home_alarm_camera_onvif", REQUIREMENTS, is_built_in=False)
        import onvif  # noqa: F401
    except Exception as exc:
        raise ValueError("onvif_dependency_unavailable") from exc


async def discover(hass, *, discover_sync: Callable | None = None) -> list[dict]:
    if discover_sync is None:
        try:
            from wsdiscovery.discovery import ThreadedWSDiscovery
            from wsdiscovery.qname import QName
            from wsdiscovery.scope import Scope
        except ImportError:
            try:
                from homeassistant.requirements import async_process_requirements
                await async_process_requirements(hass, "home_alarm_camera_onvif_discovery",
                                                 ["WSDiscovery==2.1.2"], is_built_in=False)
                from wsdiscovery.discovery import ThreadedWSDiscovery
                from wsdiscovery.qname import QName
                from wsdiscovery.scope import Scope
            except Exception as exc:
                raise ValueError("onvif_discovery_unavailable") from exc

        def discover_sync():
            browser = ThreadedWSDiscovery(ttl=4, relates_to=True)
            try:
                browser.start()
                return browser.searchServices(
                    types=[QName("http://www.onvif.org/ver10/network/wsdl", "NetworkVideoTransmitter", "dp0")],
                    scopes=[Scope("onvif://www.onvif.org/Profile/Streaming")], timeout=5,
                )
            finally:
                browser.stop()

    try:
        services = await asyncio.wait_for(hass.async_add_executor_job(discover_sync), timeout=10)
    except Exception as exc:
        raise ValueError("onvif_discovery_failed") from exc
    found = {}
    for service in services[:64]:
        try:
            address = urlparse(service.getXAddrs()[0])
            host, port = validate_endpoint(address.hostname, address.port or 80)
            found[(host, port)] = {"host": host, "port": port,
                                   "name": str(service.getEPR() or host)[:128]}
        except (ValueError, TypeError, IndexError, AttributeError):
            continue
    return list(found.values())


async def probe(hass, host: str, port: int, username: str, password: str,
                *, camera_factory: Callable | None = None) -> dict:
    host, port = validate_endpoint(host, port)
    if not username or not password or len(username) > 128 or len(password) > 512:
        raise ValueError("onvif_credentials_invalid")
    if camera_factory is None:
        await ensure_library(hass)
        from onvif import ONVIFCamera
        camera_factory = partial(ONVIFCamera, nat_override=True)
    camera = None
    try:
        camera = camera_factory(host, port, username, password)
        async with asyncio.timeout(15):
            await camera.update_xaddrs()
            device = await camera.create_devicemgmt_service()
            info = await device.GetDeviceInformation()
            capabilities = await camera.get_capabilities() or {}
            media_profiles = []
            try:
                media = await camera.create_media_service()
                for profile in (await media.GetProfiles())[:16]:
                    ptz = _field(profile, "PTZConfiguration")
                    media_profiles.append({"token": str(_field(profile, "token") or "")[:128],
                                           "name": str(_field(profile, "Name") or "")[:128],
                                           "ptz_continuous": bool(ptz and _field(ptz, "DefaultContinuousPanTiltVelocitySpace"))})
            except Exception:
                pass
            topics = []
            try:
                events = await camera.create_events_service()
                properties = await events.GetEventProperties()
                topics = _advertised_topics(_field(properties, "TopicSet"))
            except Exception:
                pass
            return {
                "manufacturer": str(_field(info, "Manufacturer") or "")[:128],
                "model": str(_field(info, "Model") or "")[:128],
                "firmware": str(_field(info, "FirmwareVersion") or "")[:64],
                "serial_hash": hashlib.sha256(str(_field(info, "SerialNumber") or "").encode()).hexdigest()[:16],
                "profiles": media_profiles,
                "topics": [{"topic": topic, "source_ref": onvif_source_ref(topic)} for topic in topics],
                "events_supported": bool(_field(capabilities, "Events")),
                "ptz_supported": bool(_field(capabilities, "PTZ")),
            }
    except asyncio.TimeoutError as exc:
        raise ValueError("onvif_connect_timeout") from exc
    except ValueError:
        raise
    except Exception as exc:
        _LOGGER.warning("ONVIF probe failed error_type=%s", type(exc).__name__)
        raise ValueError("onvif_connect_failed") from exc
    finally:
        if camera is not None:
            try:
                await asyncio.wait_for(camera.close(), timeout=5)
            except Exception:
                _LOGGER.debug("ONVIF probe cleanup failed")


async def _fetch_snapshot_bytes(uri: str, credentials: dict) -> bytes:
    from aiohttp import BasicAuth, ClientSession, ClientTimeout, DigestAuthMiddleware

    async def read_image(response) -> bytes:
        chunks = []
        size = 0
        async for chunk in response.content.iter_chunked(64 * 1024):
            size += len(chunk)
            if size > MAX_SNAPSHOT_BYTES:
                raise ValueError("onvif_snapshot_invalid")
            chunks.append(chunk)
        return b"".join(chunks)

    timeout = ClientTimeout(total=10)
    async with ClientSession(timeout=timeout, trust_env=False,
                             middlewares=(DigestAuthMiddleware(
                                 credentials["username"], credentials["password"],
                             ),)) as session:
        async with session.get(uri, allow_redirects=False) as response:
            if response.status == 401:
                async with session.get(uri, allow_redirects=False, auth=BasicAuth(
                    credentials["username"], credentials["password"],
                )) as basic_response:
                    if basic_response.status != 200:
                        raise ValueError("onvif_snapshot_failed")
                    image = await read_image(basic_response)
            elif response.status == 200:
                image = await read_image(response)
            else:
                raise ValueError("onvif_snapshot_failed")
    return image


def _snapshot_url(value: Any, host: str, onvif_port: int) -> str:
    """The camera's own picture address: always its host, on any of its ports."""
    try:
        parsed = urlparse(str(value or ""))
        if parsed.netloc.count(":") > 1 and "@" not in parsed.netloc:
            # Some cameras repeat the port (http://192.168.1.2:80:80/...).
            parsed = parsed._replace(netloc=parsed.netloc.rpartition(":")[0])
        if parsed.hostname != host and "@" not in parsed.netloc and any(
                ipaddress.ip_address(parsed.hostname or "") in network for network in LOCAL_NETWORKS):
            # A camera with a wrong idea of its own LAN address: ask the camera itself.
            parsed = parsed._replace(netloc=f"{host}:{onvif_port}")
        valid = (parsed.scheme in {"http", "https"} and parsed.hostname == host
                 and parsed.port != 0 and not parsed.username and not parsed.password)
    except ValueError:
        valid = False
    if not valid:
        raise ValueError("onvif_snapshot_uri_invalid")
    return urlunparse(parsed)


async def snapshot(hass, endpoint: dict, credentials: dict, profile_token: str,
                   *, camera_factory: Callable | None = None,
                   fetch_image: Callable | None = None) -> tuple[str, bytes]:
    host, port = validate_endpoint(endpoint.get("host"), endpoint.get("port"))
    if not profile_token or len(profile_token) > 128:
        raise ValueError("onvif_profile_invalid")
    if camera_factory is None:
        await ensure_library(hass)
        from onvif import ONVIFCamera
        camera_factory = partial(ONVIFCamera, nat_override=True)
    camera = None
    try:
        camera = camera_factory(host, port, credentials["username"], credentials["password"])
        async with asyncio.timeout(10):
            await camera.update_xaddrs()
            # The library's get_snapshot_uri() rewrites the port to the ONVIF port,
            # but many cameras serve pictures on another one.
            media = await camera.create_media_service()
            result = await media.GetSnapshotUri({"ProfileToken": profile_token})
            uri = _snapshot_url(_field(result, "Uri"), host, port)
            image = await (fetch_image or _fetch_snapshot_bytes)(uri, credentials)
        if not isinstance(image, bytes) or not 0 < len(image) <= MAX_SNAPSHOT_BYTES:
            raise ValueError("onvif_snapshot_invalid")
        if image.startswith(b"\xff\xd8\xff"):
            return "image/jpeg", image
        if image.startswith(b"\x89PNG\r\n\x1a\n"):
            return "image/png", image
        raise ValueError("onvif_snapshot_invalid")
    except asyncio.TimeoutError as exc:
        raise ValueError("onvif_snapshot_timeout") from exc
    except ValueError:
        raise
    except Exception as exc:
        _LOGGER.warning("ONVIF snapshot failed error_type=%s", type(exc).__name__)
        raise ValueError("onvif_snapshot_failed") from exc
    finally:
        if camera is not None:
            try:
                await asyncio.wait_for(camera.close(), timeout=5)
            except Exception:
                _LOGGER.debug("ONVIF snapshot cleanup failed")


async def stream_uri(hass, endpoint: dict, credentials: dict, profile_token: str,
                     *, camera_factory: Callable | None = None) -> str:
    host, port = validate_endpoint(endpoint.get("host"), endpoint.get("port"))
    if not profile_token or len(profile_token) > 128:
        raise ValueError("onvif_profile_invalid")
    if camera_factory is None:
        await ensure_library(hass)
        from onvif import ONVIFCamera
        camera_factory = partial(ONVIFCamera, nat_override=True)
    camera = None
    try:
        camera = camera_factory(host, port, credentials["username"], credentials["password"])
        async with asyncio.timeout(10):
            await camera.update_xaddrs()
            media = await camera.create_media_service()
            result = await media.GetStreamUri({
                "StreamSetup": {"Stream": "RTP-Unicast", "Transport": {"Protocol": "RTSP"}},
                "ProfileToken": profile_token,
            })
        raw = str(_field(result, "Uri") or "")
        parsed = urlparse(raw)
        if (parsed.scheme not in {"rtsp", "rtsps"} or parsed.hostname != host
                or parsed.username or parsed.password or parsed.fragment
                or not 1 <= (parsed.port or 554) <= 65535):
            raise ValueError("onvif_stream_uri_invalid")
        username = quote(credentials["username"], safe="")
        password = quote(credentials["password"], safe="")
        authority = f"{username}:{password}@{host}:{parsed.port or 554}"
        return urlunparse(parsed._replace(netloc=authority))
    except asyncio.TimeoutError as exc:
        raise ValueError("onvif_stream_timeout") from exc
    except ValueError:
        raise
    except Exception as exc:
        _LOGGER.warning("ONVIF stream source failed error_type=%s", type(exc).__name__)
        raise ValueError("onvif_stream_failed") from exc
    finally:
        if camera is not None:
            try:
                await asyncio.wait_for(camera.close(), timeout=5)
            except Exception:
                _LOGGER.debug("ONVIF stream cleanup failed")


async def ptz_step(hass, endpoint: dict, credentials: dict, profile_token: str,
                   direction: str, *, camera_factory: Callable | None = None) -> None:
    host, port = validate_endpoint(endpoint.get("host"), endpoint.get("port"))
    vectors = {
        "up": (0.0, 0.25, 0.0), "down": (0.0, -0.25, 0.0),
        "left": (-0.25, 0.0, 0.0), "right": (0.25, 0.0, 0.0),
        "zoom_in": (0.0, 0.0, 0.25), "zoom_out": (0.0, 0.0, -0.25),
    }
    if direction not in vectors or not profile_token or len(profile_token) > 128:
        raise ValueError("onvif_ptz_invalid")
    if camera_factory is None:
        await ensure_library(hass)
        from onvif import ONVIFCamera
        camera_factory = partial(ONVIFCamera, nat_override=True)
    camera = None
    service = None
    moved = False
    stop_failed = False
    try:
        camera = camera_factory(host, port, credentials["username"], credentials["password"])
        async with asyncio.timeout(8):
            await camera.update_xaddrs()
            service = await camera.create_ptz_service()
            request = service.create_type("ContinuousMove")
            request.ProfileToken = profile_token
            pan, tilt, zoom = vectors[direction]
            request.Velocity = ({"Zoom": {"x": zoom}} if zoom else
                                {"PanTilt": {"x": pan, "y": tilt}})
            request.Timeout = timedelta(milliseconds=500)
            await service.ContinuousMove(request)
            moved = True
            await asyncio.sleep(0.3)
    except asyncio.TimeoutError as exc:
        raise ValueError("onvif_ptz_timeout") from exc
    except ValueError:
        raise
    except Exception as exc:
        _LOGGER.warning("ONVIF PTZ command failed error_type=%s", type(exc).__name__)
        raise ValueError("onvif_ptz_failed") from exc
    finally:
        if service is not None and moved:
            try:
                await asyncio.wait_for(service.Stop({
                    "ProfileToken": profile_token, "PanTilt": True, "Zoom": True,
                }), timeout=3)
            except Exception:
                _LOGGER.error("ONVIF PTZ stop failed; device-side timeout is the fallback")
                stop_failed = True
        if camera is not None:
            try:
                await asyncio.wait_for(camera.close(), timeout=5)
            except Exception:
                _LOGGER.debug("ONVIF PTZ transport close failed")
    if stop_failed:
        raise ValueError("onvif_ptz_stop_failed")


class NativeOnvifAdapter:
    def __init__(self, hass, camera_id: str, endpoint: dict, credentials: dict,
                 callback: Callable[[str, dict], None], *, camera_factory: Callable | None = None,
                 known_sources: set[str] | None = None):
        self.hass = hass
        self.camera_id = camera_id
        self.endpoint = endpoint
        self.credentials = credentials
        self.callback = callback
        self.camera_factory = camera_factory
        self.task: asyncio.Task | None = None
        self.connected = False
        self.last_error: str | None = None
        self.reconnects = 0
        self.clock_offset: timedelta | None = None
        self.clock_drops = 0
        self.clock_problem = False
        self._clock_checked = 0.0
        self._states: dict[tuple[str, tuple, str], bool] = {}
        self._last_occurrence: dict[str, str] = {}
        self._known_sources = known_sources or set()
        self._unknown: OrderedDict[str, dict] = OrderedDict()
        self._observed: OrderedDict[str, dict] = OrderedDict()

    async def start(self) -> None:
        if self.task is None or self.task.done():
            self.task = self.hass.async_create_background_task(
                self._run(), f"home_alarm_camera_onvif_{self.camera_id}",
            )

    async def stop(self) -> None:
        if self.task:
            self.task.cancel()
            try:
                await self.task
            except asyncio.CancelledError:
                pass
            self.task = None
        self.connected = False

    def status(self) -> dict:
        return {"connected": self.connected, "last_error": self.last_error,
                "reconnects": self.reconnects, "clock_problem": self.clock_problem,
                "clock_drops": self.clock_drops, "unknown_topics": list(self._unknown.values()),
                "observed_topics": list(self._observed.values())}

    def _set_state(self, key: tuple[str, tuple, str], active: bool) -> bool | None:
        previous = self._states.get(key)
        self._states[key] = active
        if len(self._states) > MAX_TOPICS * 16:
            self._states.pop(next(iter(self._states)))
        return previous

    async def _measure_clock(self, camera: Any) -> bool:
        """Refresh the clock offset; True when it changed enough to matter."""
        self._clock_checked = asyncio.get_running_loop().time()
        offset = await camera_clock_offset(camera)
        if offset is None:
            return False
        previous, self.clock_offset = self.clock_offset, offset
        self.clock_problem = False
        return abs(offset - (previous or timedelta())) > timedelta(seconds=5)

    async def _receive(self, camera: Any, message: Any) -> None:
        if self._accept(message):
            return
        # The camera's clock may have been set since it was last read.
        if (asyncio.get_running_loop().time() - self._clock_checked >= CLOCK_RECHECK_SECONDS
                and await self._measure_clock(camera) and self._accept(message)):
            return
        self.clock_drops += 1
        if self.clock_offset is None or _parsed_message(message)["stamp"] is None:
            self.clock_problem = True

    def _accept(self, message: Any) -> bool:
        """Handle one event. False only when its time made it unusable."""
        parsed = _parsed_message(message)
        if parsed is None:
            return True
        if parsed["initialized"]:
            # The state at subscription time is a baseline, never a detection. An
            # active one must not hide a change already seen on this connection.
            for item_name, active in parsed["items"].items():
                key = (parsed["source_ref"], parsed["source"], item_name)
                if not active or key not in self._states:
                    self._set_state(key, active)
            return True
        record = _event_record(parsed, self.clock_offset)
        if record is None:
            return False
        self.clock_problem = False
        ref = record["source_ref"]
        observed = self._observed.pop(ref, {"source_ref": ref, "topic": record["topic"], "count": 0, "items": []})
        observed["count"] += 1
        observed["last_seen"] = datetime.now(timezone.utc).isoformat(timespec="seconds")
        observed["items"] = sorted(set(observed["items"]) | set(record["items"]))[:16]
        self._observed[ref] = observed
        if len(self._observed) > MAX_TOPICS:
            self._observed.popitem(last=False)
        if ref not in self._known_sources:
            row = self._unknown.pop(ref, {"source_ref": ref, "topic": record["topic"], "count": 0, "items": []})
            row["count"] += 1
            row["last_seen"] = datetime.now(timezone.utc).isoformat(timespec="seconds")
            row["items"] = sorted(set(row["items"]) | set(record["items"]))[:16]
            self._unknown[ref] = row
            if len(self._unknown) > MAX_TOPICS:
                self._unknown.popitem(last=False)
        for item_name, active in record["items"].items():
            previous = self._set_state((ref, parsed["source"], item_name), active)
            if not active or previous is not False:
                continue
            occurrence_key = f"{ref}:{item_name}"
            if self._last_occurrence.get(occurrence_key) == record["timestamp"]:
                continue
            self._last_occurrence[occurrence_key] = record["timestamp"]
            if len(self._last_occurrence) > MAX_TOPICS * 16:
                self._last_occurrence.pop(next(iter(self._last_occurrence)))
            self.callback(self.camera_id, {**record, "item_name": item_name})
        return True

    async def _run(self) -> None:
        backoff = 5
        while True:
            camera = None
            manager = None
            try:
                factory = self.camera_factory
                if factory is None:
                    await ensure_library(self.hass)
                    from onvif import ONVIFCamera
                    factory = partial(ONVIFCamera, nat_override=True)
                camera = factory(self.endpoint["host"], self.endpoint["port"],
                                 self.credentials["username"], self.credentials["password"])
                subscription_lost = asyncio.Event()
                async with asyncio.timeout(15):
                    await camera.update_xaddrs()
                    manager = await camera.create_pullpoint_manager(
                        SUBSCRIPTION_TIME, subscription_lost.set,
                    )
                    await manager.set_synchronization_point()
                self.clock_offset = None
                await self._measure_clock(camera)
                self.connected = True
                self.last_error = None
                backoff = 5
                self._states.clear()
                service = manager.get_service()
                while True:
                    if subscription_lost.is_set() or manager.closed:
                        raise ConnectionError("onvif_subscription_lost")
                    response = await asyncio.wait_for(service.PullMessages({
                        "MessageLimit": MAX_MESSAGES, "Timeout": POLL_TIMEOUT,
                    }), timeout=40)
                    if subscription_lost.is_set() or manager.closed:
                        raise ConnectionError("onvif_subscription_lost")
                    messages = _field(response, "NotificationMessage", []) or []
                    if not isinstance(messages, (list, tuple)):
                        messages = [messages]
                    for message in messages[:MAX_MESSAGES]:
                        await self._receive(camera, message)
            except asyncio.CancelledError:
                raise
            except Exception as exc:
                self.connected = False
                self.last_error = ("dependency_unavailable" if str(exc) == "onvif_dependency_unavailable"
                                   else "onvif_connection_failed")
                self.reconnects += 1
                _LOGGER.warning("ONVIF camera adapter failed camera_id=%s error_type=%s",
                                self.camera_id, type(exc).__name__)
            finally:
                self.connected = False
                if manager is not None:
                    try:
                        await asyncio.wait_for(manager.shutdown(), timeout=5)
                    except Exception:
                        _LOGGER.debug("ONVIF unsubscribe failed camera_id=%s", self.camera_id)
                if camera is not None:
                    try:
                        await asyncio.wait_for(camera.close(), timeout=5)
                    except Exception:
                        _LOGGER.debug("ONVIF transport close failed camera_id=%s", self.camera_id)
            await asyncio.sleep(backoff)
            backoff = min(backoff * 2, 300)
