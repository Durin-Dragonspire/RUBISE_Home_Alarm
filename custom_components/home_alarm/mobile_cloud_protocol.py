"""HA-side v3 signing and app-owned notification encryption.

Home Assistant retains only the app's X25519 public key. The corresponding
private key never leaves the app; the gateway only forwards opaque envelopes.
"""
from __future__ import annotations

import base64
import hashlib
import json
import re
import secrets

from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey, X25519PublicKey
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.kdf.hkdf import HKDF

# Each phone tells HA which push service it uses when it enrolls. Only phones
# enrolled before that, or app versions that don't say, fall back to this one:
# the RUBISE cloud the first app releases were built for.
LEGACY_RUBISE_CLOUD = {
    "type": "rubise_cloud",
    "project_id": "rubise-home",
    "app_id": "1:847621685679:android:60c4b832770050703e2f5a",
    "gateway_url": "https://rubise-notifications-v3-ate42egf.ew.gateway.dev",
    "jwks_url": ("https://storage.googleapis.com/rubise-home-push-jwks/v3/"
                 "keys-4374f6591b3d610e6012a5475ca8539b3691c9f0d97b54596ed5c6f4dd0bcfb0.json"),
    "issuer": "https://rubise-home.delivery.rubise/v3",
}
AUDIENCE = "rubise-cloud-delivery-v3"
ENVELOPE_SCHEMA = "rubise_fcm_encrypted_v3"


def b64(value: bytes) -> str:
    return base64.urlsafe_b64encode(value).decode("ascii").rstrip("=")


def unb64(value: str, maximum=8192) -> bytes:
    if not isinstance(value, str) or not value or len(value) > maximum or not re.fullmatch(r"[A-Za-z0-9_-]+", value):
        raise ValueError("invalid_base64url")
    decoded = base64.urlsafe_b64decode(value + "=" * (-len(value) % 4))
    if b64(decoded) != value:
        raise ValueError("invalid_base64url")
    return decoded


def sha(value: bytes) -> str:
    return hashlib.sha256(value).hexdigest()


def canonical(value):
    def validate(item, depth=0):
        if depth > 8:
            raise ValueError("payload_invalid")
        if item is None or isinstance(item, (str, bool)):
            return
        if type(item) is int and abs(item) <= 2**53 - 1:
            return
        if isinstance(item, list):
            for child in item:
                validate(child, depth + 1)
            return
        if isinstance(item, dict) and all(isinstance(key, str) for key in item):
            for child in item.values():
                validate(child, depth + 1)
            return
        raise ValueError("payload_invalid")
    validate(value)
    return json.dumps(value, ensure_ascii=True, separators=(",", ":"), sort_keys=True, allow_nan=False).encode("ascii")


def key_from_seed(seed):
    return Ed25519PrivateKey.from_private_bytes(unb64(seed, 64))


def consent(transcript, root_seed):
    unsigned = {key: value for key, value in transcript.items() if key != "root_proof"}
    return {**unsigned, "root_proof": b64(key_from_seed(root_seed).sign(b"RUBISE-CONSENT-V3\x00" + canonical(unsigned)))}


def signed_request(path, body, capability, sender_seed):
    if path not in {"/v3/push", "/v3/capabilities/renew", "/v3/capabilities/revoke"}:
        raise ValueError("operation_invalid")
    unsigned = {key: value for key, value in body.items() if key != "proof"}
    proof = b"RUBISE-REQUEST-V3\x00" + canonical({
        "version": 3, "method": "POST", "path": path,
        "capability_sha256": sha(capability.encode("ascii")), "request_id": unsigned["request_id"],
        "issued_at": unsigned["issued_at"], "expires_at": unsigned["expires_at"],
        "body_sha256": sha(canonical(unsigned)),
    })
    return {**unsigned, "proof": b64(key_from_seed(sender_seed).sign(proof))}


def encrypt(clear: dict, content_key: str, registration: str, notification_id: str, *,
            nonce: bytes | None = None, ephemeral_private: X25519PrivateKey | None = None) -> dict:
    if (not re.fullmatch(r"[A-Za-z0-9_-]{16,160}", registration)
            or len(unb64(content_key, 64)) != 32):
        raise ValueError("content_key_invalid")
    ephemeral_private = ephemeral_private or X25519PrivateKey.generate()
    ephemeral_key = b64(ephemeral_private.public_key().public_bytes_raw())
    shared = ephemeral_private.exchange(X25519PublicKey.from_public_bytes(unb64(content_key, 64)))
    key = HKDF(algorithm=hashes.SHA256(), length=32, salt=None,
               info=b"RUBISE-FCM-CONTENT-V3\x00" + registration.encode()).derive(shared)
    nonce = nonce if nonce is not None else secrets.token_bytes(12)
    if len(nonce) != 12:
        raise ValueError("nonce_invalid")
    aad = f"{ENVELOPE_SCHEMA}\0{registration}\0{notification_id}\0{ephemeral_key}".encode()
    encrypted = AESGCM(key).encrypt(nonce, canonical(clear), aad)
    return {"schema": ENVELOPE_SCHEMA, "registration_id": registration, "notification_id": notification_id,
            "ephemeral_key": ephemeral_key, "nonce": b64(nonce),
            "ciphertext": b64(encrypted[:-16]), "tag": b64(encrypted[-16:])}
