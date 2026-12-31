"""Pinned distribution metadata for the standalone fingerprint component."""

FINGERPRINT_COMPONENT_REPOSITORY = (
    "https://github.com/Durin-Dragonspire/rubise-esphome-components"
)
FINGERPRINT_COMPONENT_GIT_URL = FINGERPRINT_COMPONENT_REPOSITORY + ".git"
FINGERPRINT_COMPONENT_RELEASE_TAG = "fingerprint-grow-v4.0.0"
FINGERPRINT_COMPONENT_VERSION = "4.0.0"
FINGERPRINT_COMPONENT_PROTOCOL_VERSION = 2
# Handshake protocol 2 is independent from the enhanced runtime-control ABI.
# GitHub and local-copy enhanced modes ship the same ABI 2 component;
# generated YAML still owns the correlated request/response envelope.
# 3.0.0 renamed the component's C++ control methods from spike_* to rubise_*
# for the RUBISE rebrand (a source change, hence the major version); its
# runtime behaviour and ABI are those of 2.10.0. Releases up to 2.10.0 stay
# published, immutable, in the former spike-esphome-components repository.
# 4.0.0 removed the deprecated spike_* aliases that 3.0.0 kept, and ships the
# corrected GPL-3.0 license; its runtime behaviour and ABI are unchanged.
FINGERPRINT_FIRMWARE_PROTOCOL_VERSION = 2
FINGERPRINT_FIRMWARE_MANIFEST_VERSION = 2
# Revision of the generated protocol-v2 YAML contract. This is independent of
# the enhanced component tag: callback correlation or state-machine fixes can
# require a reflash even when the bundled C++ component itself is unchanged.
FINGERPRINT_GENERATED_CONTRACT_REVISION = 4
FINGERPRINT_RELEASE_MANIFEST_VERSION = 2
# Recorded after publishing. The immutable tag and commit are the generator's
# trust anchors; RUBISE never silently follows a branch.
FINGERPRINT_COMPONENT_RELEASE_COMMIT = "1adb0754febb2d0916c88c700ef4f249e649ecdf"

# Local-copy mode is the same published 4.0.0 artifact, sourced from
# checksum-verified bundled files instead of the git tag.
FINGERPRINT_LOCAL_COMPONENT_VERSION = FINGERPRINT_COMPONENT_VERSION
FINGERPRINT_LOCAL_COMPONENT_PROTOCOL_VERSION = FINGERPRINT_COMPONENT_PROTOCOL_VERSION
FINGERPRINT_LOCAL_COMPONENT_RELEASE_TAG = FINGERPRINT_COMPONENT_RELEASE_TAG

# Releases that behave exactly like the current one at runtime. Readers
# flashed with them stay ready without a reflash. 2.10.0 and 3.0.0 differ
# from 4.0.0 only in the C++ method names that generated YAML compiles
# against (3.0.0 accepted both spellings). The 4.0.0 entry is the commit its
# tag first pointed to: the same files, republished on 28 December 2026 only
# to change the author's email address.
FINGERPRINT_EQUIVALENT_RELEASES = (
    {
        "component_version": "4.0.0",
        "component_protocol_version": 2,
        "contract_revision": 4,
        "release_tag": "fingerprint-grow-v4.0.0",
        "release_commit": "a7ad773bf05f98fd2df351218f5245216316e88e",
    },
    {
        "component_version": "3.0.0",
        "component_protocol_version": 2,
        "contract_revision": 4,
        "release_tag": "fingerprint-grow-v3.0.0",
        "release_commit": "9caace24083db7769c268cc44099f1b0e78a2d23",
    },
    {
        "component_version": "2.10.0",
        "component_protocol_version": 2,
        "contract_revision": 4,
        "release_tag": "fingerprint-grow-v2.10.0",
        "release_commit": "8b8881e3ebb18143ade5f54bea647f9e1fb4b829",
    },
)
FINGERPRINT_RELEASE_IDENTITY_FIELDS = (
    "component_version",
    "component_protocol_version",
    "contract_revision",
    "release_tag",
    "release_commit",
)

FINGERPRINT_SECURITY_METHODS = {
    "enhanced_github",
    "native_two_flash",
    "enhanced_local_copy",
    "unprotected_native",
}
DEFAULT_FINGERPRINT_SECURITY_METHOD = "enhanced_github"


def normalize_fingerprint_security_method(value, legacy=None, *, strict: bool = False) -> str:
    """Normalize the new method while preserving legacy boolean definitions."""
    method = str(value or "").strip().lower()
    if method in FINGERPRINT_SECURITY_METHODS:
        return method
    if method:
        if strict:
            raise ValueError("invalid_fingerprint_security_method")
        return ""
    if legacy is not None:
        return "enhanced_github" if bool(legacy) else "unprotected_native"
    return DEFAULT_FINGERPRINT_SECURITY_METHOD


def uses_enhanced_fingerprint_component(method: str) -> bool:
    return method in {"enhanced_github", "enhanced_local_copy"}


def normalize_fingerprint_native_stage(value, *, strict: bool = False) -> int:
    """Return the only supported native two-flash stage values."""
    try:
        stage = int(value)
    except (TypeError, ValueError):
        if strict and value not in (None, ""):
            raise ValueError("invalid_fingerprint_native_stage") from None
        stage = 1
    if stage in {1, 2}:
        return stage
    if strict:
        raise ValueError("invalid_fingerprint_native_stage")
    return 1


def fingerprint_release_matches(reported: dict, expected: dict) -> bool:
    """Return whether a reader's reported enhanced release is acceptable.

    It must be the expected release, or a release listed as runtime
    equivalent to it in FINGERPRINT_EQUIVALENT_RELEASES.
    """
    fields = FINGERPRINT_RELEASE_IDENTITY_FIELDS
    if all(reported.get(field) == expected.get(field) for field in fields):
        return True
    if any(
        expected.get(field) != current
        for field, current in (
            ("component_version", FINGERPRINT_COMPONENT_VERSION),
            ("release_tag", FINGERPRINT_COMPONENT_RELEASE_TAG),
        )
    ):
        return False
    return any(
        all(reported.get(field) == release[field] for field in fields)
        for release in FINGERPRINT_EQUIVALENT_RELEASES
    )


def fingerprint_method_capabilities(method: str, *, native_stage: int = 1) -> list[str]:
    """Return the firmware operations that may be advertised for a method."""
    normalized = normalize_fingerprint_security_method(method)
    if uses_enhanced_fingerprint_component(normalized):
        return ["enroll", "delete", "inventory", "module_control", "runtime_verify"]
    if normalized == "native_two_flash":
        return ["enroll", "delete"] if normalize_fingerprint_native_stage(native_stage) == 2 else []
    return ["enroll", "delete"]


def fingerprint_firmware_manifest(method: str, *, native_stage: int = 1) -> dict:
    """Build the safe firmware capability contract emitted to Home Assistant."""
    normalized = normalize_fingerprint_security_method(method)
    enhanced = uses_enhanced_fingerprint_component(normalized)
    if enhanced:
        component_version = FINGERPRINT_COMPONENT_VERSION
        component_protocol = FINGERPRINT_COMPONENT_PROTOCOL_VERSION
        release_tag = FINGERPRINT_COMPONENT_RELEASE_TAG
        release_commit = FINGERPRINT_COMPONENT_RELEASE_COMMIT
    else:
        component_version = "esphome-native"
        component_protocol = 0
        release_tag = ""
        release_commit = ""
    return {
        "manifest_version": FINGERPRINT_FIRMWARE_MANIFEST_VERSION,
        "security_method": normalized,
        "native_stage": normalize_fingerprint_native_stage(native_stage),
        "component_kind": "enhanced" if enhanced else "native",
        "component_version": component_version,
        "component_protocol_version": component_protocol,
        "protocol_version": FINGERPRINT_FIRMWARE_PROTOCOL_VERSION,
        "contract_revision": FINGERPRINT_GENERATED_CONTRACT_REVISION,
        "release_tag": release_tag,
        "release_commit": release_commit,
        "operations": fingerprint_method_capabilities(normalized, native_stage=native_stage),
        "inventory_capability": "full" if enhanced else "count_only",
        "enrollment_capability": (
            "blocked_stage_1"
            if normalized == "native_two_flash"
            and normalize_fingerprint_native_stage(native_stage) == 1
            else "multi_scan"
        ),
    }


def fingerprint_release_metadata(method: str, *, native_stage: int = 1) -> dict:
    normalized = normalize_fingerprint_security_method(method)
    enhanced = uses_enhanced_fingerprint_component(normalized)
    if enhanced:
        component_version = FINGERPRINT_COMPONENT_VERSION
        component_protocol = FINGERPRINT_COMPONENT_PROTOCOL_VERSION
        release_tag = FINGERPRINT_COMPONENT_RELEASE_TAG
        release_commit = FINGERPRINT_COMPONENT_RELEASE_COMMIT
        release_status = (
            "local_copy"
            if normalized == "enhanced_local_copy"
            else "published" if release_commit else "publication_required"
        )
    else:
        component_version = "esphome-native"
        component_protocol = 0
        release_tag = ""
        release_commit = ""
        release_status = "esphome_native"
    return {
        "security_method": normalized,
        "component_version": component_version,
        "component_protocol_version": component_protocol,
        "protocol_version": FINGERPRINT_FIRMWARE_PROTOCOL_VERSION,
        "contract_revision": FINGERPRINT_GENERATED_CONTRACT_REVISION,
        "release_tag": release_tag,
        "release_commit": release_commit,
        "release_status": release_status,
        "protection_capabilities": (
            [
                "password_binding",
                "address_binding",
                "inventory_verification",
                "replacement_detection",
            ]
            if enhanced
            else (["password_binding"] if normalized == "native_two_flash" else [])
        ),
        "operations": fingerprint_method_capabilities(
            normalized, native_stage=native_stage
        ),
    }
