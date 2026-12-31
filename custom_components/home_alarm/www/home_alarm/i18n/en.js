export default {
  "cameras": {
    "title": "Cameras",
    "intro": "Use camera detections as alarm sensors and alerts. Home Assistant handles live video.",
    "monitor": "Monitor",
    "manage": "Manage",
    "noPreview": "No preview yet",
    "refreshPreview": "Refresh still",
    "eventStills": "Detection stills",
    "eventStillAlt": "Camera detection still",
    "captureQueued": "Still capture queued.",
    "captureFailed": "Capture failed",
    "captureInterval": "Automatic preview",
    "captureOnDetection": "Capture a still on this detection",
    "previewOff": "Automatic preview off",
    "genericMediaOnly": "Generic Camera publishes video, not detection events. Camera state 'idle' does not indicate motion or a person. Add a vendor or ONVIF detection source, or choose an existing HA entity below.",
    "availableDetectionSources": "Home Assistant detection sources",
    "chooseDetectionSource": "Choose a detection source",
    "sameDevice": "Same device",
    "sameDeviceSources": "unmapped sources on this HA device",
    "noPublishedSources": "Home Assistant has not published any detection entities. A camera feed alone cannot provide person detection.",
    "catalogSafety": "New sources start as diagnostics only. Choose an exact person source and alarm zone before enabling alarm use.",
    "refreshPartial": "The change may have saved, but camera status could not be refreshed. Refresh the page before trying again.",
    "snapshotSourceFailed": "Home Assistant could not fetch a still. Check the camera's Still Image URL or stream source in Home Assistant.",
    "snapshotNotSupported": "This camera has no working snapshot source. Configure a still-image provider in Home Assistant or use ONVIF snapshots.",
    "detectedAt": "Detected",
    "capturedAt": "Captured",
    "noEventStills": "No detection stills",
    "previous": "Previous",
    "next": "Next",
    "seconds": "seconds",
    "off": "Off",
    "actionsMore": "More actions",
    "overview": "Overview",
    "diagnostics": "Diagnostics",
    "access": "Mobile access",
    "mobileAccess": "Who can view this camera",
    "mobileAccessMode": "Viewing policy",
    "mobileAccessAllow": "Allowed users",
    "mobileAccessDeny": "Excluded users",
    "mobileControls": "Mobile camera controls",
    "mobileAccessModes": {
      "all": "All mobile profiles",
      "restricted": "Selected users only",
      "admin_only": "Admins only"
    },
    "discover": "Discover cameras",
    "addManual": "Add camera source",
    "add": "Manage camera",
    "managed": "Managed cameras",
    "candidates": "Home Assistant cameras",
    "detections": "Detection channels",
    "alarmSensors": "Camera Sensors",
    "alertOnly": "Alert only",
    "attention": "Need attention",
    "available": "Available",
    "unavailable": "Unavailable",
    "configure": "Configure",
    "openCamera": "Open camera",
    "test": "Test detections",
    "stopTest": "Stop test",
    "testObserved": "Detections observed",
    "save": "Save",
    "saved": "Camera settings saved.",
    "close": "Close",
    "working": "Working...",
    "empty": "No cameras managed yet.",
    "noDetections": "No detection sources are configured. Add a supported Home Assistant entity.",
    "noMedia": "No camera entity",
    "cameraEntity": "Home Assistant camera entity (optional)",
    "detectionSource": "Detection entity",
    "sourceEventType": "Source event type",
    "addDetection": "Add detection source",
    "addCatalogDetection": "Add from catalog",
    "addManualDetection": "Add manually",
    "onvifTopic": "ONVIF event topic",
    "onvifItem": "ONVIF event item (exact input, e.g. ishuman)",
    "unknownTopics": "Unmapped ONVIF topics",
    "mapTopic": "Add as diagnostics",
    "onvif": {
      "title": "Add direct ONVIF camera",
      "host": "Local camera IP address",
      "port": "ONVIF port",
      "username": "Username",
      "password": "Password",
      "name": "Display name (optional)",
      "test": "Test connection",
      "add": "Add camera",
      "relink": "Re-link ONVIF camera",
      "discover": "Discover local cameras",
      "select": "Use this camera",
      "probeReady": "Connection verified",
      "profiles": "media profiles",
      "topics": "event topics",
      "ptzAvailable": "PTZ available",
      "ptzUnavailable": "No PTZ capability",
      "ptzControls": "Camera pan, tilt and zoom",
      "left": "Pan left",
      "right": "Pan right",
      "up": "Tilt up",
      "down": "Tilt down",
      "zoom_in": "Zoom in",
      "zoom_out": "Zoom out",
      "safeDefaults": "Event topics start as diagnostics only. Choose an alarm input explicitly after enrollment.",
      "clockProblem": "The camera's clock is wrong or can't be read, so RUBISE ignores its detections. Set the camera's date and time, then check a live detection.",
      "haTransportGuidance": "In Home Assistant, open Settings > Devices & services > ONVIF > Configure. For Tapo C200, try RTSP transport UDP first; UDP multicast also delivered Person events in one test, while TCP/HTTP did not. RTSP transport controls video, so verify a live Person event for each camera before alarm use."
    },
    "enable": "Enable",
    "disable": "Disable",
    "discoveryUnavailable": "Camera discovery is unavailable. Managed camera detections remain active.",
    "exclude": "Exclude",
    "restore": "Restore",
    "forget": "Forget",
    "forgetConfirm": "Forget this camera and any stored direct ONVIF credentials?",
    "reconcile": "Refresh capabilities",
    "lastDetection": "Last detection",
    "takeSnapshot": "Take snapshot",
    "snapshotLoading": "Loading snapshot",
    "observedLive": "Live activity observed",
    "advertisedOnly": "Available, not yet observed",
    "neverObserved": "No detection activity recorded yet",
    "inferredType": "Type inferred from name",
    "useForAlerts": "Sensor Alerts",
    "useForAlarm": "Alarm trigger",
    "motionWarning": "Generic motion can be triggered by insects, pets, or camera sensitivity. Verify real events before using it for the alarm.",
    "advancedSource": "Source details and manual mapping",
    "addOrRepairSource": "Add or repair a detection source",
    "snapshotAlt": "Camera setup snapshot",
    "snapshotUnavailable": "Home Assistant does not provide a snapshot proxy for this camera.",
    "snapshotFailed": "The snapshot request failed; camera detection is unaffected.",
    "snapshotPrivacy": "This setup preview is not stored by RUBISE.",
    "group": {
      "home_assistant": "Home Assistant Cameras",
      "onvif": "Direct ONVIF Cameras",
      "manual": "Generic / Manual Cameras",
      "unavailable": "Unavailable / Needs Repair"
    },
    "lifecycle": {
      "managed": "Managed",
      "disabled": "Disabled",
      "excluded": "Excluded"
    },
    "name": "Camera name",
    "identity": "Stable source identity",
    "detectionType": "Detection type",
    "destinationLabel": "RUBISE use",
    "zone": "Zone",
    "keepZone": "Keep current zone",
    "manualMediaNote": "Video-only sources do not provide detections. Bind a binary sensor or event entity for alarm use.",
    "error": "The camera operation could not be completed.",
    "errors": {
      "camera_zone_required": "Choose a zone before using this detection for the alarm.",
      "camera_event_type_required": "Enter the exact source event type before using this event for alerts or alarms.",
      "camera_detection_entity_missing": "The detection entity is not currently available in Home Assistant.",
      "camera_detection_source_conflict": "This detection source is already assigned to another camera channel.",
      "sensor_binding_conflict": "This entity is already bound to another managed sensor.",
      "camera_save_failed": "The camera configuration could not be saved. No changes were applied.",
      "camera_test_already_active": "A camera detection test is already running. Stop it first.",
      "onvif_endpoint_invalid": "Enter a valid local ONVIF host and port.",
      "onvif_credentials_invalid": "Enter the camera username and password.",
      "onvif_dependency_unavailable": "The optional ONVIF library could not be installed. Home Assistant camera detections are unaffected.",
      "onvif_connect_timeout": "The ONVIF camera did not respond in time.",
      "onvif_connect_failed": "Could not connect to the ONVIF camera. Check its address and credentials.",
      "onvif_probe_busy": "Too many camera connection tests are running. Try again shortly.",
      "onvif_discovery_unavailable": "Local ONVIF discovery is unavailable; enter the camera address manually.",
      "onvif_discovery_failed": "ONVIF discovery failed; enter the camera address manually.",
      "onvif_already_in_home_assistant": "This ONVIF camera is already configured in Home Assistant. Use its HA entities instead.",
      "onvif_endpoint_already_managed": "This ONVIF endpoint is already managed by RUBISE.",
      "onvif_ptz_unsupported": "This camera profile does not support safe continuous PTZ movement.",
      "onvif_ptz_busy": "Another PTZ movement is in progress.",
      "onvif_ptz_failed": "The PTZ command failed. Detection is unaffected.",
      "onvif_ptz_stop_failed": "The PTZ stop command failed. Check the camera position; the device-side timeout should stop movement."
    },
    "destination": {
      "ignore": "Ignore",
      "diagnostics": "Diagnostics only",
      "alarm_sensor": "Alarm Sensor",
      "alert_only": "Alert only"
    },
    "type": {
      "motion": "Motion",
      "person": "Person",
      "occupancy": "Occupancy",
      "vehicle": "Vehicle",
      "pet": "Pet",
      "package": "Package",
      "sound": "Sound",
      "crying": "Baby crying",
      "glass_break": "Glass break",
      "doorbell": "Doorbell",
      "line_crossing": "Line crossing",
      "intrusion": "Intrusion",
      "tamper": "Tamper",
      "scene_change": "Scene change",
      "health_problem": "Camera problem",
      "custom": "Custom"
    }
  },
  "mqttReliability": {
    "retainedPolicy": "Saved broker readings",
    "ignore": "Ignore saved readings",
    "state_only": "Display saved state only",
    "trigger": "Allow saved readings to trigger actions",
    "queueDepth": "Queued messages",
    "overflow": "Dropped messages",
    "duplicates": "Duplicate commands",
    "expired": "Expired commands",
    "cleanup": "Pending topic cleanup",
    "retainedState": "Saved broker state"
  },
  "meta": {
    "id": "en",
    "label": "English",
    "nativeLabel": "English",
    "category": "official"
  },
  "credentialManager": {
    "title": "Credential Manager",
    "errors": {
      "enrollmentFailed": "Credential enrollment could not be completed.",
      "enrollmentStatusFailed": "Credential enrollment status could not be refreshed.",
      "activityLoadFailed": "Credential activity could not be loaded.",
      "activityCleanupFailed": "Credential activity cleanup could not be completed.",
      "policyTestFailed": "Credential policy test could not be completed.",
      "readerPolicySaveFailed": "Credential reader policy could not be saved.",
      "defaultsSaveFailed": "Credential defaults could not be saved.",
      "bindingSaveFailed": "Credential reader binding could not be saved.",
      "bindingRemoveFailed": "Credential reader binding could not be removed.",
      "haDiscoveryFailed": "Home Assistant reader discovery could not be completed.",
      "esphomeDiscoveryFailed": "ESPHome reader discovery could not be completed.",
      "haReaderAddFailed": "The Home Assistant reader could not be added.",
      "readerRestoreFailed": "The credential reader could not be restored.",
      "readerLifecycleFailed": "The credential reader lifecycle change could not be completed.",
      "fingerprintPreviewFailed": "Fingerprint protection preview could not be loaded.",
      "fingerprintOperationFailed": "Fingerprint protection operation could not be completed.",
      "alarm_not_disarmed": "Disarm the alarm before you start a test.",
      "test_busy": "Another test or an enrollment is running. Try again when it has finished."
    },
    "tabs": {
      "credentials": "Credentials",
      "readers": "Readers",
      "help": "Help"
    },
    "actions": {
      "enroll": "Enroll credential",
      "activity": "Activity",
      "test": "Test",
      "add": "Add credential",
      "configureSource": "Configure or remove source",
      "removeSource": "Remove source",
      "forgetReader": "Forget stale reader",
      "configureBehavior": "Configure reader behavior",
      "addOverride": "Add override",
      "removeOverride": "Remove override",
      "close": "Close",
      "previous": "Previous",
      "next": "Next",
      "applyFilters": "Apply filters",
      "runSafeTest": "Run safe test",
      "cleanupNow": "Cleanup now",
      "deleteFiltered": "Delete filtered",
      "clearAll": "Clear all",
      "enableReader": "Enable reader",
      "disableReader": "Disable reader",
      "restoreReader": "Restore reader",
      "configureDefault": "Configure default",
      "addTag": "Add tag or fingerprint"
    },
    "labels": {
      "active": "Active",
      "signed_out": "Signed out",
      "disabled": "Disabled",
      "removed": "Removed",
      "orphaned": "Orphaned",
      "replaced": "Replaced",
      "unavailable": "Unavailable",
      "securityCapability": "Security capability",
      "additionalVerification": "Additional verification",
      "credential": "Credential",
      "reader": "Reader",
      "event": "Event",
      "result": "Result",
      "allUsers": "All users",
      "allCredentials": "All credentials",
      "allReaders": "All readers",
      "chooseCredential": "Choose credential",
      "chooseReader": "Choose reader",
      "unknownUser": "Unknown user",
      "unknownReader": "Unknown reader",
      "review": "Review",
      "user": "User",
      "label": "Label"
    },
    "behavior": {
      "inheritReader": "Inherit reader",
      "identifyOnly": "Identify only",
      "authorizeNextAction": "Authentication",
      "directAction": "Direct action",
      "credentialOnly": "Credential only",
      "credentialThenPin": "Credential, then PIN",
      "singleAction": "Single action",
      "stateAware": "State-aware Arm / Disarm"
    },
    "policy": {
      "inheritHelp": "Use the next configured policy in the precedence chain.",
      "identifyHelp": "Record who presented the credential, but do not authorize or operate the alarm.",
      "authenticateHelp": "Create a short, one-use authorization for the next eligible interactive alarm action.",
      "directHelp": "Immediately request the configured alarm action after all access and reader checks pass."
    },
    "companion": {
      "title": "Personal Companion devices",
      "description": "Assign trusted Companion App notification targets to RUBISE users and choose how protected alarm actions are approved. Credential Manager is the source of truth for this security relationship.",
      "empty": "No Companion App notification targets are registered. Discover one from Devices first.",
      "configure": "Configure security",
      "check": "Check readiness",
      "saved": "Companion device security was saved.",
      "ready": "Secure device approval is ready.",
      "notReady": "Secure device approval is not ready: {{reason}}.",
      "reason": "Readiness: {{reason}}",
      "unassigned": "Unassigned",
      "assignedUser": "Assigned RUBISE user",
      "chooseUser": "Choose a user",
      "usageProfile": "Device usage profile",
      "secureApproval": "Secure device approval",
      "secureApprovalHelp": "Allow this personal device to approve an eligible notification action after device authentication. The grant is single-use, short-lived, and bound to this device, user, action, and incident.",
      "defaultPolicy": "Default protected-action policy",
      "pinFallback": "Allow RUBISE PIN fallback",
      "pinFallbackHelp": "Generate the existing PIN action when secure approval cannot safely be offered. A security mismatch or replay never falls back after the button is tapped.",
      "actionOverrides": "Per-action overrides",
      "securityWarning": "Only assign a personal device controlled by this user. Shared alarm tablets and notification-only devices cannot approve protected actions.",
      "sosUnchanged": "SOS acknowledgement and clear keep their existing RUBISE PIN and trusted-device policies; this setting does not broaden SOS authority.",
      "unassign": "Unassign device",
      "dialogTitle": "Secure actions — {{name}}",
      "userSummary": "{{count}} assigned Companion device(s)",
      "profiles": {
        "personal": "Personal",
        "shared_alarm_interface": "Alarm Panel",
        "notification_only": "Notification Only"
      },
      "profileHelp": {
        "personal": "A device controlled by one assigned user. Eligible for secure device approval.",
        "shared_alarm_interface": "A shared alarm control. It may receive notifications but cannot impersonate one user for secure approval.",
        "notification_only": "Receives notifications only and cannot approve protected actions."
      },
      "status": {
        "ready": "Ready",
        "notReady": "Not ready"
      },
      "capabilities": {
        "supported": "Supported",
        "unsupported": "Unsupported",
        "unknown": "Capability unknown"
      },
      "policies": {
        "inherit": "Inherit global policy",
        "rubise_pin": "RUBISE PIN",
        "secure_device": "Secure device approval",
        "secure_device_with_pin_fallback": "Secure device, with PIN fallback"
      },
      "actions": {
        "disarm": "Disarm",
        "arm_home": "Arm Home",
        "arm_away": "Arm Away",
        "arm_night": "Arm Night",
        "arm_vacation": "Arm Vacation",
        "arm_custom_bypass": "Arm custom bypass"
      }
    },
    "scope": {
      "linkedHelp": "Only controls physically or logically linked to this reader may consume the authorization. A dedicated managed reader links to RUBISE's built-in interactive alarm controls; a managed alarm panel links to itself. For other unlinked readers, use Selected controls.",
      "selectedHelp": "Only the checked RUBISE or Home Assistant controls may consume the authorization.",
      "anyHelp": "Any supported interactive RUBISE or Home Assistant alarm control may consume it. Background automations and administrative operations remain excluded.",
      "manualCompatibility": "Advanced: legacy or external control IDs"
    },
    "defaults": {
      "title": "Credential defaults",
      "help": "Choose what each credential normally does on every compatible reader. A specific credential-and-reader override still wins."
    },
    "discovery": {
      "title": "Find readers",
      "help": "Find Home Assistant devices that emit tag_scanned events and managed ESPHome readers. New readers start disabled and Identify only. A Home Assistant reader can also be learned safely when its first scan arrives.",
      "scan": "Find likely readers",
      "scanning": "Finding readers…",
      "showAll": "Show all HA devices",
      "unknownIntegration": "Unknown integration",
      "notAdded": "Not added",
      "added": "Added",
      "add": "Add disabled",
      "manual": "Advanced: add by Home Assistant device ID",
      "deviceId": "Home Assistant device ID",
      "working": "Working…",
      "actionFailed": "The reader lifecycle action could not be completed.",
      "noEsphomeReaders": "No available or unlinked ESPHome credential readers were found.",
      "actions": {
        "add_to_reader_bindings": "Add to Reader Bindings",
        "open": "Open reader",
        "enable": "Enable reader",
        "restore": "Restore reader",
        "forget_and_add": "Forget suppression and add",
        "retire_and_add": "Retire stale binding and add",
        "diagnose": "Diagnose reader"
      },
      "states": {
        "not_registered": "Not registered",
        "active_current": "Current binding",
        "disabled_current": "Current binding is disabled",
        "excluded_current": "Current binding is excluded",
        "suppressed": "Rediscovery is suppressed",
        "stale_incarnation": "Stale reader incarnation",
        "offline": "Reader is offline"
      }
    },
    "readers": {
      "safeFallback": "Safe system fallback",
      "safeFallbackHelp": "Used only when neither a credential-and-reader override nor the reader default selects a behavior.",
      "overrides": "Credential and reader overrides",
      "overridesHelp": "Use these only when one credential should behave differently at one reader. Pair overrides win over the credential default; orphaned overrides remain visible but cannot grant authority.",
      "pairHelp": "This exception applies only to the credential and reader named above. Remove it to return to the credential default.",
      "inactiveGroup": "Unavailable, removed, and orphaned",
      "retiredHelp": "This reader is retained for audit and orphaned policy visibility. It cannot identify, authorize, enroll, or execute actions.",
      "exactBindingRequired": "Select a current Reader Binding with a verified reader identity before starting fingerprint enrollment.",
      "physicalManagedByEsphome": "Physical reader managed by ESPHome Manager",
      "physicalManagedByEsphomeHelp": "Firmware, module security, recovery, replacement, and hardware diagnostics are controlled in ESPHome Manager. Credential Manager only manages logical bindings and enrollment.",
      "openEsphomeManager": "Open ESPHome Manager",
      "availableUnlinked": "Available / Unlinked ESPHome Readers",
      "availableUnlinkedHelp": "Review managed ESPHome readers that are not linked to a current Reader Binding, need lifecycle repair, or are offline.",
      "chooseExactBinding": "Choose an exact Reader Binding",
      "templatePolicy": "Existing templates",
      "templatePolicyErase": "Erase templates and enroll fresh",
      "templatePolicyAdopt": "Keep and adopt existing templates (live match)",
      "templatePolicyFresh": "Enroll into the next empty slot",
      "templateInventory": "Physical module inventory: {{occupied}} occupied of {{capacity}} slots.",
      "templatePolicyHelp": "Adopt a live match only after the matched slot is shown; slot numbers never assign ownership. Erase deletes every template on the module, including fingerprints already assigned to users.",
      "templatePolicyAdoptMatched": "Matched slot {{slot}}. Choose the user and label. Slot number alone does not assign ownership.",
      "templatePolicyAdoptConfirm": "Adopt matched template",
      "chooseAdoptUser": "Choose the user who owns this fingerprint",
      "labels": {
        "desiredMethod": "Desired method",
        "expectedFirmware": "Expected firmware",
        "observedFirmware": "Observed firmware",
        "growStatus": "Grow module"
      },
      "readiness": {
        "ready": "Ready for enrollment",
        "notReady": "Not ready for enrollment"
      },
      "sources": {
        "esphome": "ESPHome readers",
        "mqtt": "MQTT readers",
        "homeAssistant": "Home Assistant tags",
        "companion": "Home Assistant / Companion readers",
        "rfBridge": "RF Bridge readers",
        "external": "External readers"
      },
      "policySummary": "Behavior: {{behavior}} · Verification: {{verification}} · Max authority: {{capability}}"
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "This firmware uses a protected reflash workflow. Open the linked ESPHome Builder definition, complete the indicated flash stage, then return here after the reader reconnects.",
      "title": "Fingerprint module protection",
      "failure": "Protection check failed: {{reason}}",
      "working": "Working…",
      "refreshingStatus": "Refreshing firmware status…",
      "statusReady": "Fingerprint reader firmware and Grow module are ready for enrollment.",
      "credentialsRestored": "Module authorization credentials were verified and restored. Refresh readiness before enrollment.",
      "freshEnrollmentRequired": "Every fingerprint must be enrolled again on the replacement module. Existing slot numbers are not trusted.",
      "appearsFactoryDefault": "Appears factory-default",
      "inventoryCount": "Verified template count: {{count}}",
      "setupWarnings": "Grow hardware cannot prove that it is genuinely new. RUBISE will permanently change this module's password and address, and the new credentials will exist only in the encrypted local vault. Stock or factory-default configurations cannot use it while protection is enabled. Disable protection while the module is online before moving it to another controller. Losing both the vault and module credentials may require vendor recovery or module replacement. Setup does not enroll or erase fingerprint templates.",
      "setupAcknowledgement": "I understand the module will be locked to this RUBISE installation until protection is disabled online.",
      "freshEnrollmentAcknowledgement": "I understand previous fingerprint bindings will be suspended and every fingerprint must be enrolled again.",
      "credentialsAcknowledgement": "Save these credentials only after live authentication and inventory verification succeeds.",
      "detection": {
        "factory_empty": "Appears factory-default and empty. Ready for protected setup.",
        "factory_with_templates": "Factory credentials authenticate, but templates exist. Setup is blocked pending replacement or adoption review.",
        "known_protected": "The existing vaulted authorization tuple authenticates this module.",
        "known_recoverable": "A persisted authorization tuple for this same module binding authenticates it. Recovery preserves its templates, slots, generation, and credential bindings.",
        "credentials_required": "The module communicates, but none of RUBISE's known authorization tuples authenticate it.",
        "unreachable": "The module did not answer the bounded read-only detection probes.",
        "unsupported": "This firmware cannot perform protected module setup.",
        "ambiguous": "The module answered inconsistently. Inspect diagnostics before changing security."
      },
      "credentialResults": {
        "restore_known_binding": "Credentials match this reader's trusted module binding.",
        "setup_empty": "Credentials authenticate an empty module. RUBISE will replace them with new protected credentials.",
        "inventory_review_required": "Credentials authenticate, but the inventory cannot inherit this binding. Use replacement or adoption review."
      },
      "credentials": {
        "password": "Current module password",
        "passwordHelp": "Exactly eight hexadecimal digits. It is verified once and never returned to the browser.",
        "address": "Current module address",
        "addressHelp": "Exactly eight hexadecimal digits. Standard factory address: FFFFFFFF."
      },
      "states": {
        "unknown": "Fingerprint readiness has not been confirmed. Refresh or diagnose the reader in ESPHome Manager.",
        "offline": "The fingerprint reader is offline.",
        "ha_actions_disabled": "Home Assistant is blocking actions sent by this ESPHome device. Open Settings > Devices & services > ESPHome, open this device's configuration, and enable ‘Allow the device to perform Home Assistant actions’.",
        "ha_actions_unknown": "RUBISE could not verify the Home Assistant action permission for this ESPHome device. Confirm that its ESPHome integration entry still owns the managed device, is loaded, and allows Home Assistant actions.",
        "esphome_entry_unavailable": "The reader's ESPHome integration entry is not loaded. Reload it and confirm the node reconnects.",
        "action_registration_pending": "The reader is online but required Home Assistant actions are still registering. Wait briefly, then refresh firmware status.",
        "firmware_update_required": "The installed firmware cannot answer an on-demand fingerprint status request. Reflash it with a current RUBISE definition.",
        "firmware_response_timeout": "RUBISE requested a fresh firmware manifest, but the reader did not answer in time. Check HA action permission, connectivity, and the generated status action.",
        "component_failed": "The fingerprint module did not answer over UART. Connect ESP32 TX to module RX and ESP32 RX to module TX, with a common ground and 57,600 baud. The UART signals use 3.3 V logic, but that is not necessarily the module supply voltage: connect module V+ to the voltage required by its datasheet (commonly 5 V for optical 300-slot Grow modules). Do not connect TX to TX.",
        "revision_stale": "The reader configuration changed after this confirmation opened. Review the current status and start the action again.",
        "preview_required": "This confirmation expired or no longer matches the reader. Start the action again from the current reader card.",
        "service_rejected": "Home Assistant rejected the fingerprint action payload. Reload RUBISE and retry Recover. If it persists, reflash the reader YAML.",
        "firmware_manifest_unavailable": "The reader has not published a compatible firmware manifest.",
        "firmware_mismatch": "Live firmware does not match the configured fingerprint security method.",
        "native_stage2_required": "Native protection stage 1 is installed. Flash stage 2 before enrollment or authentication.",
        "native_stage2_ready": "Native two-flash protection stage 2 is active.",
        "protected_verified": "This reader is bound to its verified physical fingerprint module.",
        "provisioning_required": "Protection is enabled but the physical module must be secured before fingerprints can authorize actions.",
        "provisioning": "Module security is being provisioned. Fingerprint authorization remains blocked.",
        "disabling": "The module is being reset to factory security values. Fingerprint authorization remains blocked until the change is durably saved.",
        "verification_unavailable": "The last module verification could not complete. Use Recover before using fingerprints.",
        "verification_required": "Firmware is connected, but the vaulted module credential has not been authenticated in this boot session. Use Recover.",
        "replacement_suspected": "The connected module did not prove the expected identity. Fingerprint authorization is quarantined.",
        "inventory_mismatch": "The module slot inventory changed unexpectedly. Review the module before restoring fingerprint access.",
        "recovery_required": "The local protection secret is unavailable or an interrupted operation needs administrator recovery. Grow modules cannot be reset through software without a valid current password; use documented vendor recovery or replace the module if no vaulted candidate authenticates.",
        "unprotected": "Module binding is disabled. Another module with matching occupied slots may be accepted."
      },
      "shortStates": {
        "offline": "Offline",
        "action_registration_pending": "Actions pending",
        "component_failed": "Component failed",
        "revision_stale": "Retry Recover",
        "preview_required": "Reopen Recover",
        "service_rejected": "Action rejected",
        "firmware_manifest_unavailable": "Manifest missing",
        "firmware_mismatch": "Firmware mismatch",
        "native_stage2_required": "Stage 2 required",
        "native_stage2_ready": "Native protected",
        "protected_verified": "Protected",
        "provisioning_required": "Setup required",
        "provisioning": "Provisioning",
        "disabling": "Disabling",
        "verification_unavailable": "Verify unavailable",
        "replacement_suspected": "Replacement suspected",
        "inventory_mismatch": "Inventory mismatch",
        "recovery_required": "Recovery required",
        "unprotected": "Unprotected"
      },
      "actions": {
        "provision": "Set up reader",
        "verify": "Verify now",
        "recover": "Recover",
        "refreshStatus": "Refresh firmware status",
        "replace": "Replace module",
        "disable": "Disable protection",
        "setup_new": "Set up this module",
        "setup_with_templates": "Set up and review templates",
        "reconnect_existing": "Reconnect registered module",
        "reconnectExisting": "Reconnect existing module",
        "recoverExisting": "Recover existing module",
        "enterCredentials": "Enter module authorization credentials",
        "verifyCredentials": "Verify credentials",
        "restore_credentials": "Restore credentials",
        "useFactoryProfile": "Use standard Grow factory profile",
        "manageSlots": "Manage saved slots",
        "reviewSlots": "Review saved fingerprints",
        "delete_slot": "Delete slot"
      },
      "dialogTitles": {
        "provision": "Secure fingerprint module",
        "verify": "Verify fingerprint module",
        "recover": "Set up or repair fingerprint reader",
        "replace": "Replace fingerprint module",
        "disable": "Disable fingerprint protection",
        "setup_new": "Protect and set up module",
        "setup_with_templates": "Set up and review saved fingerprints",
        "reconnect_existing": "Reconnect registered fingerprint module",
        "restore_credentials_input": "Enter module authorization credentials",
        "restore_credentials": "Restore verified module credentials",
        "slots": "Saved fingerprint slots",
        "delete_slot": "Delete saved fingerprint slot"
      },
      "previews": {
        "provision": "RUBISE will preserve existing templates that are physically present, set a private module password and address, verify the slot inventory, and bind credentials to this module.",
        "verify": "RUBISE will authenticate the current module and compare its capacity, security level, and complete slot inventory with the protected record.",
        "recover": "RUBISE will first try the current secret, persisted partial-stage pairs, and non-quarantined local recovery entries left by interrupted operations. These checks are read-only; module NVM is changed only after one authenticates. Fingerprints remain blocked until final verification succeeds.",
        "replace": "RUBISE will create a new module binding generation. All previous fingerprint credentials will be suspended and require fresh enrollment.",
        "disable": "RUBISE will authenticate the current module, reset its password and address to factory defaults, and then allow legacy slot-only matching. This reduces replacement protection.",
        "setup_new": "This empty module authenticated with a known factory profile. Confirm before RUBISE creates a new binding generation and installs random protection credentials.",
        "setup_with_templates": "This first-seen module authenticated with a known factory profile and contains saved fingerprints. RUBISE will protect it without erasing templates, then open the saved-fingerprint review.",
        "reconnect_existing": "The factory-authenticated module inventory exactly matches this registered reader. RUBISE will restore the existing protected tuple and preserve its binding, generation, and credential assignments.",
        "restore_credentials_input": "Enter a known current password and address. RUBISE performs read-only authentication and inventory verification before it offers to save anything.",
        "restore_credentials": "The submitted authorization tuple authenticated in the current boot session. Confirm the redacted result before restoring the encrypted vault entry or protecting an empty module.",
        "slots": "RUBISE will authenticate the protected module and read its complete slot inventory. This does not change the module.",
        "delete_slot": "Review this unbound physical template before deleting it. Bound credentials must be removed in Credential Manager."
      },
      "slots": {
        "summary": "{{occupied}} of {{capacity}} slots occupied",
        "empty": "{{count}} empty slots",
        "bindingSummary": "{{bound}} bound · {{unbound}} unbound",
        "slot": "Slot {{slot}}",
        "bound": "Bound to {{name}}. Remove it in Credential Manager.",
        "unbound": "Unbound physical template",
        "delete": "Delete",
        "deleteWarning": "Delete the fingerprint template stored in physical slot {{slot}}? This cannot be undone.",
        "none": "The module has no saved fingerprint templates.",
        "deleted": "The saved fingerprint slot was deleted and the verified inventory was updated.",
        "identifyAssign": "Identify and assign"
      },
      "reconciliation": {
        "ready": "Module verified automatically.",
        "recovered": "Interrupted module protection was recovered automatically.",
        "factory_reconnect_required": "The registered module is using factory authorization and requires reconnect confirmation.",
        "factory_empty": "This module appears factory-default and is ready for setup.",
        "factory_with_templates": "This module appears factory-default and contains saved fingerprints that require review.",
        "inventory_mismatch": "The saved fingerprint inventory does not match this registered module.",
        "credentials_required": "The module communicates, but no known authorization tuple authenticates.",
        "unreachable": "The module did not answer the bounded authorization checks.",
        "ambiguous": "The module answered, but its state could not be classified safely.",
        "known_protected": "The registered RUBISE authorization tuple authenticated.",
        "known_recoverable": "A saved recovery credential authenticated. Confirm recovery before using this reader.",
        "unsupported": "The installed firmware does not support this reconciliation workflow.",
        "disable_completed": "The interrupted protection-disable operation completed automatically."
      },
      "uiStates": {
        "checking": "Checking module",
        "reconnecting": "Reconnecting automatically",
        "ready": "Ready",
        "reconnectRequired": "Reconnect confirmation required",
        "reviewTemplates": "Review saved fingerprints",
        "replacementRequired": "Replacement review required"
      }
    },
    "test": {
      "title": "Test tags and fingerprints",
      "help": "This test resolves recognition readiness and effective policy. It never enrolls a credential or operates the alarm.",
      "ready": "Ready",
      "needsAttention": "Needs attention",
      "testing": "Testing…",
      "scanHelp": "Scan a tag or finger to see whether it is recognized. During the test, scans at this reader only show a result here. They don't control the alarm. Other readers work as usual.",
      "start": "Start test",
      "stop": "Stop test",
      "waiting": "Waiting for a scan. Time left: {{time}}",
      "ended": "The test has ended.",
      "endedArmed": "The test ended because the alarm is no longer disarmed. Scans work normally again.",
      "withoutScan": "Check without scanning",
      "recognized": "Recognized",
      "notRecognized": "Not recognized",
      "refused": "Recognized, but refused",
      "outcome": "In normal use: {{result}}",
      "failed": "The scan test could not be started or updated.",
      "reasons": {
        "credentialDisabled": "This credential is disabled.",
        "userDisabled": "This person's account is disabled.",
        "access": "This person's access is not valid right now.",
        "credentialKind": "This reader doesn't accept this type of credential.",
        "role": "This person's role isn't allowed on this reader.",
        "credentialReader": "This credential isn't allowed on this reader.",
        "reader": "This reader is disabled or not trusted enough.",
        "action": "This action isn't allowed or isn't set up.",
        "tagContent": "The tag's content has changed or can't be checked.",
        "fingerprintModule": "The fingerprint module couldn't verify this scan.",
        "tagReader": "This tag isn't set up for this reader.",
        "tagLimits": "The tag can't be used now. Check its days, times and last day in Recipes."
      }
    },
    "add": {
      "help": "Create the logical credential first. It remains inactive until you enroll or link a reader alias.",
      "failed": "Credential could not be created."
    },
    "activity": {
      "title": "Credential activity",
      "loading": "Loading…",
      "records": "{{count}} records · page {{page}} of {{pages}}",
      "cleanupHelp": "Cleanup actions require an admin PIN and Config Lock authorization. Delete filtered requires at least one active filter.",
      "entry": "Credential activity",
      "actions": {
        "credential_authenticated": "Credential accepted",
        "credential_denied": "Credential denied",
        "credential_identity_denied": "Credential denied",
        "credential_identity_seen": "Credential recognized",
        "credential_identity_missing": "Unknown credential",
        "credential_identity_unknown_reader": "Scan from an unknown reader",
        "credential_identity_created": "Credential created",
        "credential_identity_deleted": "Credential deleted",
        "credential_alias_added": "Alias added",
        "credential_alias_deleted": "Alias deleted",
        "credential_alias_revoked": "Alias revoked",
        "credential_removed": "Credential removed",
        "credential_authorization_defaults_changed": "Authorization defaults changed",
        "credential_enrollment_started": "Enrollment started",
        "credential_enrollment_scan_captured": "Enrollment scan captured",
        "credential_enrollment_verified": "Enrollment verified",
        "credential_enrollment_completed": "Enrollment completed",
        "credential_enrollment_cancelled": "Enrollment cancelled",
        "credential_enrollment_failed": "Enrollment failed",
        "credential_enrollment_confirmation_failed": "Enrollment confirmation failed",
        "credential_enrollment_duplicate": "Credential already enrolled",
        "credential_enrollment_mismatch": "Enrollment scans did not match",
        "credential_enrollment_wrong_device": "Scan from the wrong reader",
        "credential_enrollment_inventory_rejected": "Reader inventory rejected",
        "credential_enrollment_event_ignored": "Enrollment event ignored",
        "credential_enrollment_changed": "Enrollment changed",
        "credential_enrollment_update": "Enrollment updated",
        "credential_session_started": "Authorization started",
        "credential_session_consumed": "Authorization used",
        "credential_session_denied": "Authorization denied",
        "credential_session_expired": "Authorization expired",
        "credential_session_invalidated": "Authorization cancelled",
        "credential_session_absent": "No active authorization",
        "credential_issuance_prepared": "Credential issuance prepared",
        "credential_issuance_cancelled": "Credential issuance cancelled",
        "credential_issued": "Credential issued",
        "fingerprint_backend_mapping_removed": "Fingerprint mapping removed",
        "fingerprint_delete_requested": "Fingerprint deletion requested",
        "credential_scan_test_started": "Scan test started",
        "credential_scan_test_ended": "Scan test ended",
        "tag_run": "Tag used"
      },
      "results": {
        "success": "Success",
        "failure": "Failed",
        "denied": "Denied",
        "accepted": "Accepted",
        "failed": "Failed",
        "info": "Info",
        "pending": "Pending",
        "cancelled": "Cancelled"
      }
    },
    "help": {
      "topics": "Credential Manager help topics",
      "ownership": "Ownership",
      "flow": "How it works",
      "policy": "Policy",
      "security": "Security",
      "troubleshooting": "Troubleshooting",
      "flowTitle": "Credential flow",
      "present": "Present",
      "presentHelp": "A reader reports a credential alias.",
      "verify": "Verify",
      "verifyHelp": "RUBISE resolves its user and checks access.",
      "applyPolicy": "Apply policy",
      "applyPolicyHelp": "Override, reader default, then safe fallback.",
      "troubleshootingHelp": "Use Test to confirm recognition and effective policy without arming or disarming. Configure ESPHome and MQTT transport from their owning panels. Removed readers remain visible for audit until explicitly forgotten."
    },
    "capability": {
      "untrusted": "Untrusted",
      "identity_only": "Identify only",
      "authentication": "Authentication",
      "direct_action": "Direct action"
    },
    "actionTags": {
      "title": "Tags that run actions",
      "count_one": "{{count}} tag",
      "count": "{{count}} tags",
      "edit": "Edit in Recipes",
      "purpose": "What is it for?",
      "person": "Show who someone is",
      "personHelp": "A tag, card or finger that arms and disarms as that person.",
      "actions": "Run actions",
      "actionsHelp": "A sticker or code that turns off lights, arms Night and more. You set it up in Recipes.",
      "homeAssistantTitle": "Home Assistant tags",
      "homeAssistantHelp": "RUBISE has no settings for these. Home Assistant may already use them in an automation.",
      "giveActions": "Give it actions",
      "makePersonal": "Make it personal",
      "open": "Show this tag",
      "loadFailed": "Home Assistant's tags couldn't be loaded.",
      "labelFailed": "The label couldn't be opened."
    }
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "RUBISE Home Alarm panel failed to load."
    },
    "tabs": {
      "overview": "Overview",
      "users": "Users",
      "modes": "Modes",
      "zones": "Zones",
      "sensors": "Sensors",
      "mqttManager": "MQTT Manager",
      "rfBridge": "RF Bridge",
      "devices": "Devices",
      "recipes": "Recipes",
      "esphomeManager": "ESPHome Manager",
      "notifications": "Notifications",
      "sensorAlerts": "Sensor Alerts",
      "sos": "SOS / Duress",
      "system": "System",
      "help": {
        "overview": "Current alarm status and setup summary.",
        "users": "PINs, roles, and credentials.",
        "modes": "Arm mode behavior.",
        "zones": "Sensor groups and areas.",
        "sensors": "Managed alarm sensors.",
        "sensorAlerts": "Per-sensor alert rules.",
        "sos": "Silent duress, panic sources, and emergency incidents.",
        "notifications": "Notification devices, groups, and rules.",
        "recipes": "Alarm-triggered actions and schedules.",
        "devices": "Discover Home Assistant entities.",
        "mqttManager": "MQTT bridge and discovery.",
        "rfBridge": "Integrated RF sensor pairing and diagnostics.",
        "esphomeManager": "ESPHome devices and YAML builder.",
        "system": "Global settings.",
        "alarmCard": "Customize the dashboard alarm card and setup helper."
      },
      "alarmCard": "Alarm Card"
    },
    "help": {
      "shared": {
        "action": "? Help",
        "close": "Close help",
        "contents": "Help contents",
        "currentSnapshot": "Current configuration summary",
        "related": "Related settings",
        "on": "On",
        "off": "Off",
        "readOnly": "This guide is read-only. Opening it does not submit or delay configuration edits.",
        "open": {
          "sos": "Open SOS / Duress",
          "devices": "Open Devices",
          "mqtt_manager": "Open MQTT Manager",
          "esphome_manager": "Open ESPHome Manager",
          "system": "Open System",
          "zones": "Open Zones",
          "sensors": "Open Sensors",
          "alarm_card": "Open Alarm Card",
          "notifications": "Open Notifications",
          "modes": "Open Modes"
        }
      },
      "cameras": {
        "title": "Cameras help",
        "intro": "Connect camera detections to RUBISE without moving video transport or analysis into the alarm integration.",
        "safetyNote": "Camera detection changes can affect alarm coverage. Verify the exact Person source and its zone before relying on it.",
        "snapshot": {
          "managed": "Managed cameras",
          "alarm": "Alarm-enabled channels",
          "alerts": "Alert-enabled channels"
        },
        "related": {
          "cameras": "Open Cameras",
          "sensors": "Open Sensors",
          "zones": "Open Zones",
          "modes": "Open Modes",
          "alerts": "Open Sensor Alerts"
        },
        "sections": {
          "overview": {
            "title": "Camera ownership",
            "body": "A camera is a device with independent media and detection capabilities. RUBISE consumes detection metadata; Home Assistant and the camera integration own video, codecs, streams, and vendor controls."
          },
          "personOnly": {
            "title": "Person-only alarm setup",
            "body": "Enroll the camera, enable Alarm trigger on its observed Person channel, then assign its managed Camera Sensor to an entrance zone in Sensors or Zones. Choose armed-mode participation there.",
            "bullet1": "Leave generic Motion observed only, or enable Sensor Alerts without enabling alarm triggering.",
            "bullet2": "A channel name can suggest Person detection but does not prove events are delivered. Verify a live transition first.",
            "warning": "New channels are observed passively; alert and alarm routes start off."
          },
          "sources": {
            "title": "Camera sources",
            "body": "Home Assistant camera devices expose their same-device binary sensors and event entities automatically, including devices with several ONVIF video profiles.",
            "bullet1": "Use manual binding for NVRs, template entities, and analytics outside the camera device. Separate a channel in Sensor Manager when it needs a different zone.",
            "bullet2": "RTSP, MJPEG, HLS, WebRTC, and snapshots are media paths, not detection sources."
          },
          "onvif": {
            "title": "Direct ONVIF",
            "body": "Use HA ONVIF entities when the camera is already configured in Home Assistant. Direct ONVIF is for local cameras that need a separate event path.",
            "bullet1": "Discover a local device or enter its private IP address and port, test credentials, then review profiles and topics.",
            "bullet2": "Direct topics start as diagnostics only. Observe the real topic and exact boolean item before promoting a Person channel.",
            "bullet3": "Credentials are held by the HA config entry, not RUBISE's camera registry or portable Sensors backup.",
            "warning": "A failed ONVIF connection affects only that direct camera; re-link credentials after restoring to another HA installation."
          },
          "media": {
            "title": "Media and controls",
            "body": "Open camera uses Home Assistant's camera view. Take snapshot requests a one-shot HA proxy image for setup and does not save it in RUBISE.",
            "bullet1": "A video-only source cannot trigger an alarm without a detection entity.",
            "bullet2": "Use the owning HA integration for vendor controls and stream settings."
          },
          "alerts": {
            "title": "Alerts and health",
            "body": "Alert and Alarm trigger are independent channel controls. Sensor Alert rules can target exact channels on one Camera Sensor. Offline media by itself does not revoke a healthy detection entity.",
            "bullet1": "System Health warns when an enabled, actively used camera detection source is missing or unavailable."
          },
          "testing": {
            "title": "Testing",
            "body": "Run the passive camera detection test, trigger Person and generic Motion separately, and confirm only the configured Person sensor enters the alarm path.",
            "bullet1": "The test does not suppress production alarm processing. Test carefully while armed.",
            "bullet2": "Inspect last detection, source availability, queue depth, and ONVIF reconnect status."
          },
          "recovery": {
            "title": "Repair and recovery",
            "body": "Refresh capabilities to add new HA detection entities without replacing existing mappings. Rebind an existing channel to preserve its Sensor Manager ID.",
            "bullet1": "Disabled cameras keep their records but do not process events. Excluded cameras stay out of active discovery.",
            "bullet2": "Portable Sensors backups contain camera metadata and channels but not direct ONVIF passwords."
          },
          "privacy": {
            "title": "Privacy",
            "body": "RUBISE stores camera identity, detection type, timestamp, and alarm context. It does not record video, audio, faces, or setup snapshots.",
            "warning": "Do not place stream URLs with passwords in camera names, topics, or manual source labels."
          }
        }
      },
      "sensors": {
        "title": "Sensors help",
        "intro": "Understand sensor identity, source ownership, bindings, alarm participation, testing, and safe removal in RUBISE Home Alarm.",
        "safetyNote": "Sensor changes can alter what triggers the alarm. Review the sensor's zone, enabled state, bindings, and mode participation before relying on it.",
        "snapshot": {
          "managed": "Managed sensors",
          "enabled": "Enabled sensors",
          "alertOnly": "Alert-only sensors",
          "unassigned": "Unassigned sensors",
          "unmanaged": "Unmanaged activity sources",
          "externalMappings": "External event mappings"
        },
        "related": {
          "devices": "Open Devices alarm sensors",
          "rfBridge": "Open RF Bridge",
          "mqtt": "Open MQTT sensor settings",
          "mqttDiagnostics": "Open MQTT diagnostics",
          "zones": "Open Zones",
          "modes": "Open Modes",
          "sensorAlerts": "Open Sensor Alerts",
          "sos": "Open SOS / Duress",
          "recipes": "Open Smart Arm Triggers",
          "history": "Open Alarm History"
        },
        "sections": {
          "overview": {
            "title": "What Sensor Manager does",
            "body": "Sensor Manager is the canonical registry for sensor identity and alarm policy. The source sections are views over the same managed records, not separate sensor databases.",
            "bullet1": "A managed sensor has a stable sensor ID, display name, type, enabled state, source metadata, bindings, and policy context.",
            "bullet2": "RF Bridge, MQTT, Home Assistant entities, custom integrations, and external events all enter one normalized sensor pipeline.",
            "bullet3": "Activity history alone does not automatically make an unknown source trusted or alarm-capable."
          },
          "pipeline": {
            "title": "The normalized event pipeline",
            "body": "RUBISE translates each supported source into a normalized sensor event before applying sensor, zone, mode, and alarm rules.",
            "bullet1": "Source transport receives an event, then resolves it to a managed sensor identity.",
            "bullet2": "The sensor's type and mapped event determine active, inactive, open, closed, detected, or clear behavior.",
            "bullet3": "Enabled state, alert-only placement, zone membership, mode policy, entry delay, and other safeguards decide the outcome.",
            "bullet4": "A normalized event may update state and history without triggering the alarm."
          },
          "identity": {
            "title": "Sensor identity and stable IDs",
            "body": "The sensor ID is RUBISE's internal contract across bindings, zones, modes, history, alerts, recipes, and integrations.",
            "bullet1": "Changing a display name does not change the sensor ID.",
            "bullet2": "Several bindings may feed the same managed identity when they represent the same physical sensor.",
            "bullet3": "True managed deletion removes owned references and releases the ID for deliberate reuse.",
            "warning": "Do not encode PINs, tags, credentials, coordinates, or other secrets in sensor IDs or names."
          },
          "sources": {
            "title": "Source ownership",
            "body": "The source label tells you which subsystem owns discovery and transport. Sensor Manager owns the shared identity and alarm policy.",
            "bullet1": "Integrated RF Bridge: RF Bridge owns pairing and radio metadata; Sensor Manager mirrors the managed identity.",
            "bullet2": "MQTT: MQTT Manager owns subscriptions and payload transport; the Sensors binding maps payloads to normalized events.",
            "bullet3": "HA Entity: Home Assistant owns the source entity; RUBISE observes its state through a binding.",
            "bullet4": "Custom: RUBISE or an external integration owns event delivery for a manually created identity.",
            "bullet5": "Unmanaged: activity exists without a canonical managed record and is not automatically trusted.",
            "bullet6": "External event normalization: a mapping translates a chosen Home Assistant event into a managed sensor event."
          },
          "controls": {
            "title": "What the controls change",
            "body": "Edit changes identity and policy fields. Binding controls change how a source reaches that identity.",
            "bullet1": "Enable or disable controls whether the sensor participates in normal processing; it does not delete history.",
            "bullet2": "Reset statistics clears derived counters, not the managed sensor or its configuration.",
            "bullet3": "Clear history removes recorded activity according to maintenance safeguards, not the sensor definition.",
            "bullet4": "Delete is source-aware and removes the managed record plus owned references after confirmation.",
            "warning": "Inject activity uses the real sensor pipeline. Use it only for a deliberate test."
          },
          "states": {
            "title": "Sensor types, states, and events",
            "body": "Sensor type gives events their meaning. Doors and contacts are stateful; motion, vibration, smoke, water, and remote inputs may use different active and clear semantics.",
            "bullet1": "Door, contact, and window sources normally map to open and closed.",
            "bullet2": "Motion and PIR sources normally map to active and inactive; repeated activity can be grouped for display without delaying the first alarm event.",
            "bullet3": "Smoke, carbon monoxide, water, and vibration should use explicit detected/clear or wet/dry mappings.",
            "bullet4": "Unknown types are handled conservatively until their meaning is configured.",
            "bullet5": "Remote and button events require an explicit policy before they should request alarm, SOS, or recipe actions."
          },
          "rf": {
            "title": "Integrated and external RF sensors",
            "body": "Pair and diagnose integrated 433 MHz sensors in RF Bridge. The paired record is mirrored into Sensor Manager with the same stable sensor ID.",
            "bullet1": "Edit the managed name or type here; integrated RF metadata is synchronized back to the paired record.",
            "bullet2": "Optional Home Assistant RF binary sensors are compatibility mirrors, not a second source that should be fed back into RUBISE.",
            "bullet3": "External Compatibility Events are output-only and are never accepted back into RUBISE as RF observations.",
            "bullet4": "Deleting an integrated RF sensor removes its paired RF Bridge record through the owning manager.",
            "warning": "Confirm protocol, code, sensor type, and zone before testing an RF source while armed."
          },
          "mqtt": {
            "title": "MQTT sensors and bindings",
            "body": "MQTT can deliver normalized generic sensor events or simple per-sensor state payloads. Both routes enter the normal managed sensor pipeline.",
            "bullet1": "A per-sensor binding subscribes to one exact, non-reserved topic and maps configured text or JSON values.",
            "bullet2": "Text mappings are exact and case-sensitive by default. JSON paths are simple dot-separated property paths, not full JSONPath expressions.",
            "bullet3": "Shared topics can require a matching sensor ID so one message reaches only its intended binding.",
            "bullet4": "Retained security messages are rejected by default to prevent replay after restart.",
            "bullet5": "Malformed, unmapped, mismatched, retained, or unsubscribed payloads do not trigger the alarm; inspect MQTT Diagnostics for the safe reason.",
            "warning": "Never publish commands, credentials, tag scans, or active alarm sensor events with the MQTT retain flag."
          },
          "ha": {
            "title": "Home Assistant entity sensors",
            "body": "Home Assistant entity bindings observe an existing entity and translate configured active states into RUBISE events.",
            "bullet1": "Use Devices -> Alarm Sensors to discover and connect supported binary_sensor entities.",
            "bullet2": "The source entity remains owned by Home Assistant; deleting it there leaves the RUBISE binding unavailable until repaired or removed.",
            "bullet3": "Choose active states that match the entity's real domain and device class.",
            "bullet4": "Do not bind a RUBISE-created compatibility mirror back into the same sensor pipeline."
          },
          "custom": {
            "title": "Custom managed sensors",
            "body": "A custom sensor is a stable managed identity for manual testing or an external integration that does not use a built-in source manager.",
            "bullet1": "A custom sensor with no binding is inert until an injection or integration submits activity.",
            "bullet2": "Keep the same sensor ID for the lifetime of one physical source so zones, history, and rules remain coherent.",
            "bullet3": "The external integration remains responsible for reliable delivery and deduplication.",
            "warning": "Manual injection is an operational test and can trigger the alarm when current policy permits it."
          },
          "unmanaged": {
            "title": "Unmanaged activity sources",
            "body": "Unmanaged rows have appeared in activity or statistics but do not yet have a canonical managed sensor record.",
            "bullet1": "They are visible for review and diagnostics but are not automatically trusted as normal alarm sensors.",
            "bullet2": "Promote a source only after identifying its origin, type, and intended zone.",
            "bullet3": "Automatic promotion policies should be limited to trusted transports and well-formed normalized events.",
            "warning": "An unfamiliar ID can be noise, a stale integration, or an untrusted event source. Investigate it before promotion."
          },
          "externalEvents": {
            "title": "External event normalization",
            "body": "An external event mapping listens for one Home Assistant event type and converts its fields into a normalized RUBISE sensor event.",
            "bullet1": "Configure the event type plus the property paths for sensor ID and event; name, type, state, and timestamp are optional.",
            "bullet2": "Use a static sensor ID for one dedicated source or a dynamic path for a trusted multi-sensor event stream.",
            "bullet3": "Preview validates the mapping without submitting an alarm event.",
            "bullet4": "Unknown sensor handling determines whether a new identity is ignored, reviewed, or promoted.",
            "warning": "Only normalize events from trusted integrations. A Home Assistant event can otherwise become an alarm input."
          },
          "zonesModes": {
            "title": "Zones and arm modes",
            "body": "Zones group sensors by area or purpose. Arm modes decide which zones and sensor exceptions are protected.",
            "bullet1": "New sensors may begin in Unassigned until you deliberately place them.",
            "bullet2": "Moving a sensor changes which zone-level mode rules apply to it.",
            "bullet3": "Mode-specific sensor exceptions can override broader zone behavior.",
            "bullet4": "Review entry-delay and instant-trigger policy after changing a door, perimeter, or interior sensor's zone."
          },
          "alerts": {
            "title": "Sensor Alerts and alert-only sensors",
            "body": "Sensor Alerts can notify on sensor activity independently from the main alarm lifecycle.",
            "bullet1": "The hidden alert-only zone keeps a sensor available to Sensor Alerts while excluding it from normal alarm triggering.",
            "bullet2": "Alert-only activity can still appear in sensor history and diagnostics.",
            "bullet3": "Schedules, cooldowns, targets, and delivery behavior belong to the Sensor Alerts rule.",
            "warning": "Moving a protected sensor to alert-only removes it from alarm triggering in every mode."
          },
          "sosRecipes": {
            "title": "SOS, Recipes, and remote inputs",
            "body": "Emergency sources and automation triggers use explicit policies on top of managed sensor identity.",
            "bullet1": "SOS / Duress sources are configured separately and can be emergency-only or also participate in the alarm.",
            "bullet2": "Smart Arm Triggers may request arming through the normal alarm pipeline; they never bypass its state and authorization rules.",
            "bullet3": "Remote and button sensors should be assigned one clear purpose to avoid duplicate actions.",
            "warning": "Test emergency and automation inputs only after warning every person who may receive notifications or hardware actions."
          },
          "history": {
            "title": "History, statistics, and heatmap",
            "body": "Sensor activity supports recent activity, sensor history, statistics, heatmap analytics, and alarm incident context.",
            "bullet1": "Activity grouping changes presentation only; the first normalized event still reaches alarm evaluation immediately.",
            "bullet2": "Reset statistics, clear activity history, heatmap cleanup, and managed deletion are distinct operations.",
            "bullet3": "RF diagnostics and source logs may retain transport context separately from normal sensor history.",
            "bullet4": "Alarm History records alarm outcomes, not every transport-level message."
          },
          "testing": {
            "title": "Add and test a sensor safely",
            "body": "Start with the source owner, create or discover the identity, verify its binding, then confirm policy before an armed test.",
            "bullet1": "Use RF pairing, MQTT Diagnostics, Home Assistant entity state, or the source integration's own test first.",
            "bullet2": "Confirm the managed ID, type, enabled state, zone, mode participation, and expected active/clear mapping.",
            "bullet3": "Perform the first physical activity test while disarmed and verify history before testing a controlled armed mode.",
            "bullet4": "Keep an authorized disarm method available during every live alarm test.",
            "warning": "Preview tools are non-mutating; Inject activity and real source events are not."
          },
          "useCases": {
            "title": "Common setup patterns",
            "body": "Choose one clear ownership path for each physical source.",
            "bullet1": "Door contact: stateful open/closed mapping, entrance or perimeter zone, optional entry delay.",
            "bullet2": "Interior PIR: active/inactive motion mapping with activity grouping for readable history.",
            "bullet3": "Smoke or water sensor: explicit detected/clear mapping, safety-focused alerts, and carefully chosen alarm participation.",
            "bullet4": "Existing MQTT device: per-sensor exact topic binding with retained messages disabled.",
            "bullet5": "Third-party event integration: external event mapping into a stable managed ID."
          },
          "bestPractices": {
            "title": "Best practices",
            "body": "Prefer explicit identity, one source of truth, and conservative defaults.",
            "bullet1": "Use stable IDs and descriptive names that identify the physical location and purpose.",
            "bullet2": "Avoid feeding compatibility mirrors back into their originating pipeline.",
            "bullet3": "Reject retained alarm inputs and validate MQTT or event sources on a trusted network.",
            "bullet4": "Keep unknown or unavailable sources out of protected modes until verified.",
            "bullet5": "Document zone, mode, alert, SOS, and recipe dependencies before deleting a sensor."
          },
          "edgeCases": {
            "title": "Important edge cases",
            "body": "A source can be healthy while its binding or policy prevents an alarm outcome, and the reverse can also occur.",
            "bullet1": "A disabled sensor may still have old history but does not participate normally.",
            "bullet2": "An unavailable Home Assistant entity cannot provide a fresh transition.",
            "bullet3": "A retained MQTT message can be received yet intentionally rejected.",
            "bullet4": "Two bindings for one identity can produce duplicate activity unless the source supplies stable event IDs or cooldown behavior.",
            "bullet5": "Deleting and recreating an ID represents a new sensor instance even when the visible ID is reused."
          },
          "troubleshooting": {
            "title": "Troubleshooting",
            "body": "Trace failures from source transport to identity, mapping, policy, and final alarm outcome.",
            "bullet1": "No row appears: confirm the source manager is enabled, subscribed or listening, and using the expected topic, entity, code, or event type.",
            "bullet2": "Row appears but no alarm: check enabled state, alert-only placement, zone, current mode, event mapping, and alarm state.",
            "bullet3": "MQTT ignored: inspect subscription readiness, retain flag, exact text mapping, JSON path, shared sensor ID, and diagnostics reason.",
            "bullet4": "HA entity ignored: confirm the entity still exists, is available, and entered a configured active state.",
            "bullet5": "RF mismatch: review the paired protocol/code and any integrated versus external compatibility collision.",
            "bullet6": "Unexpected duplicates: check multiple bindings, compatibility event forwarding, and mirrored entities."
          },
          "security": {
            "title": "Security and privacy",
            "body": "Sensor inputs can initiate security actions, so transports and configuration access must be treated as trusted control surfaces.",
            "bullet1": "Use authenticated MQTT, scoped network access, exact topics, and non-retained security messages.",
            "bullet2": "Protect sensor edits, deletion, external event mappings, and source settings with the existing Config Lock policy.",
            "bullet3": "Normal diagnostics should not expose raw payloads, credentials, PINs, tags, webhook secrets, or coordinates.",
            "bullet4": "Use least privilege for external integrations and disable a compromised source before investigating it.",
            "warning": "A trusted transport does not make every incoming sensor ID trustworthy. Identity and policy must still be configured deliberately."
          }
        }
      },
      "users": {
        "title": "Users help",
        "intro": "Understand roles, PINs, temporary access, and the credentials that identify people to RUBISE Home Alarm.",
        "safetyNote": "Credentials authorize alarm actions. Disable an account or credential immediately when access should stop; do not share administrator PINs.",
        "snapshot": {
          "total": "Users",
          "enabled": "Enabled users",
          "temporary": "Temporary access schedules",
          "lockout": "PIN lockout"
        },
        "sections": {
          "overview": {
            "title": "How users and authorization work",
            "body": "A RUBISE user represents one person or access identity. The role defines which alarm actions are permitted, while each PIN, tag, RFID credential, or fingerprint proves which user is requesting the action.",
            "body2": "Disabling a user denies every credential associated with that user. A credential never grants more permission than its owner has.",
            "bullet1": "Use one user per person so activity and access decisions remain understandable.",
            "bullet2": "Use descriptive names, but never put a PIN or raw credential value in a name or label.",
            "bullet3": "Changes to protected user settings follow the existing Configuration Lock policy."
          },
          "roles": {
            "title": "Roles and permissions",
            "body": "Administrator, User, and Guest roles intentionally have different authority. Admin profiles can change every setting and open the configuration from the app. For everyday use, assign a User profile.",
            "bullet1": "Administrator: arm, disarm, change PINs, and configure protected timing settings.",
            "bullet2": "User: arm and disarm through approved RUBISE control paths.",
            "bullet3": "Guest: arm only. A Guest cannot disarm unless the role or implementation is changed by a future explicit policy.",
            "warning": "Choose the least powerful role that still supports the person's normal routine.",
            "example": "Example: a household member who operates the alarm normally uses User. A short-term visitor who should only secure the property can use Guest."
          },
          "credentials": {
            "title": "PINs, tags, RFID, and fingerprints",
            "body": "A PIN is verified by RUBISE and is never shown after it is saved. Tags and hardware credentials are stored as protected identities or masked aliases rather than exposed raw values.",
            "bullet1": "Tag enrollment requires the expected reader and matching verification scans before confirmation.",
            "bullet2": "RFID and fingerprint enrollment uses the selected managed ESPHome panel when supported.",
            "bullet3": "Disabling or revoking one credential does not automatically disable the user or their other credentials.",
            "bullet4": "Unknown readers, unknown credentials, and rejected retained MQTT scans do not count as failed PIN attempts.",
            "warning": "Confirm the reader and user shown in the enrollment panel before accepting a new credential.",
            "example": "Example: one user may have a PIN for the keypad and a tag alias for a wall reader. Both resolve to the same permissions and user activity identity."
          },
          "temporary": {
            "title": "Temporary and expiring access",
            "body": "Temporary access adds a start and end window to a user without creating a separate alarm engine. Before the window, access is scheduled; during it, credentials work normally; after it, authorization is denied.",
            "bullet1": "Times are stored safely and displayed using the configured Home Assistant timezone and RUBISE clock format.",
            "bullet2": "An end time is required when temporary access is enabled.",
            "bullet3": "Optional start, pre-expiry, and expiry notifications use normal notification routing.",
            "example": "Example: create a Guest whose access begins before a planned visit and expires shortly after it. Test the credential while the window is active."
          },
          "lockout": {
            "title": "PIN lockout and failed attempts",
            "body": "PIN lockout slows repeated incorrect PIN attempts. After the configured failure threshold, RUBISE blocks PIN authentication for the initial duration; later lockouts become longer using the escalation multiplier.",
            "bullet1": "A successful PIN authentication resets the accumulated lockout escalation state.",
            "bullet2": "Blank or invalid numeric settings are rejected instead of silently replacing saved values.",
            "bullet3": "Credential-reader rejection is kept separate from PIN failure accounting.",
            "warning": "Do not disable lockout merely to make testing easier. Use a dedicated test user and confirm the saved PIN instead."
          },
          "examples": {
            "title": "Common setup patterns",
            "body": "Build access around people and responsibilities, not around devices.",
            "bullet1": "Primary resident: User role, unique PIN, and optional personal tag or fingerprint.",
            "bullet2": "System maintainer: Administrator role with a strong PIN used only for protected configuration.",
            "bullet3": "Short visit: Guest role with a bounded temporary-access window.",
            "bullet4": "Lost tag: revoke or delete that alias, then enroll a replacement without changing the user's PIN.",
            "example": "When one credential is lost, remove only that credential unless all access for the person should stop."
          },
          "testing": {
            "title": "Test access safely",
            "body": "Test new users and credentials while the alarm is disarmed and another administrator-controlled disarm method is available.",
            "bullet1": "Confirm the user is enabled and the temporary-access status is Active or Unlimited.",
            "bullet2": "Arm a low-risk test mode, then verify the expected user can disarm when their role permits it.",
            "bullet3": "Test one credential at a time and inspect user activity or diagnostics for the resolved identity.",
            "bullet4": "Revoke the test credential after validation when it is not intended for ongoing use.",
            "warning": "Do not test lockout, duress, or SOS behavior without warning other people who may receive emergency notifications."
          },
          "troubleshooting": {
            "title": "Troubleshooting",
            "body": "When access is denied, check the account, schedule, role, credential, reader, and lockout state in that order.",
            "bullet1": "PIN rejected: confirm the correct user PIN, temporary window, and current lockout status.",
            "bullet2": "Tag ignored: confirm enrollment completed, the alias is enabled, and the configured reader received a non-retained scan.",
            "bullet3": "Fingerprint or RFID missing: confirm the managed ESPHome device and enrollment service are available.",
            "bullet4": "Action denied after identification: the credential worked, but the user's role or allowed-action policy did not permit the requested action.",
            "bullet5": "Unexpected access: disable the user first, then review each credential and recent activity before re-enabling anything."
          }
        }
      },
      "devices": {
        "title": "Devices help",
        "intro": "Learn how RUBISE discovers Home Assistant entities and connects alarm sensors, action targets, event sources, and notification destinations.",
        "openAria": "Open Devices help",
        "safetyNote": "Devices is an onboarding hub. Connecting an entity changes RUBISE configuration, but this read-only guide never saves, tests, or controls a device.",
        "snapshot": {
          "inputs": "Discovered binary sensors",
          "outputs": "Discovered action entities",
          "events": "Discovered event entities",
          "notifications": "Notification targets",
          "current": "Current Devices view"
        },
        "snapshotTabs": {
          "inputs": "Alarm Sensors",
          "outputs": "Alarm Actions",
          "events": "Event Sources",
          "mobile": "Notification Devices"
        },
        "related": {
          "alarmSensors": "Open Alarm Sensors",
          "alarmActions": "Open Alarm Actions",
          "eventSources": "Open Event Sources",
          "notificationDevices": "Open Notification Devices",
          "sensors": "Open Sensors",
          "sensorAlerts": "Open Sensor Alerts",
          "recipes": "Open Recipes",
          "notifications": "Open Notifications",
          "mqtt": "Open MQTT Manager",
          "rfBridge": "Open RF Bridge",
          "esphome": "Open ESPHome Manager"
        },
        "sections": {
          "overview": {
            "title": "1. What Devices does",
            "body": "Devices discovers compatible entities already present in Home Assistant and helps connect them to RUBISE. It does not replace the integration that owns the physical device.",
            "body2": "After onboarding, manage alarm sensor records in Sensors, actions in Recipes, notification routing in Notifications, and source-specific hardware in MQTT Manager, RF Bridge, or ESPHome Manager.",
            "bullet1": "Alarm Sensors connect activity inputs to the managed sensor pipeline.",
            "bullet2": "Alarm Actions register controllable Home Assistant entities for Recipes.",
            "bullet3": "Event Sources translate one-time Home Assistant events into managed sensor activity.",
            "bullet4": "Notification Devices register mobile notify services, manual notify services, or custom Home Assistant event targets.",
            "example": "A door contact may be discovered here, connected as an Alarm Sensor, assigned to a zone, and then evaluated by enabled arm modes."
          },
          "discovery": {
            "title": "2. Discovery and ownership",
            "body": "Refresh reads live Home Assistant states and registry metadata. RUBISE classifies managed sources from saved origin and binding data before using lower-confidence entity metadata.",
            "bullet1": "MQTT-owned sensors are managed in MQTT Manager.",
            "bullet2": "Integrated or external RF Bridge sensors are managed in RF Bridge.",
            "bullet3": "Home Assistant entity bindings and custom managed records are managed in Sensors.",
            "bullet4": "RUBISE-created mirrors are grouped separately so they are not connected a second time.",
            "bullet5": "Discovery does not take ownership away from the Home Assistant integration that created an entity.",
            "warning": "Do not bind a RUBISE mirror back into RUBISE. Use the source-management action shown beside the row.",
            "example": "An integrated RF Bridge binary sensor is informational in Devices because its paired managed sensor already exists in RF Bridge and Sensors."
          },
          "compatibility": {
            "title": "3. Compatible Home Assistant entities",
            "body": "Alarm input discovery accepts binary_sensor entities. It recognizes door, opening, motion, window, garage door, occupancy, smoke, moisture, vibration, gas, carbon monoxide, tamper, lock, sound, problem, safety, and battery device classes, while other binary sensors remain available for deliberate manual review.",
            "body2": "Automatic action discovery lists light, switch, button, select, number, script, scene, and siren entities. The capability registry can additionally model lock, cover, fan, input_boolean, and media_player targets when registered through supported or manual workflows.",
            "bullet1": "The Home Assistant device class changes meaning and display, but it does not prove that a sensor is safe for alarm use.",
            "bullet2": "Event Sources use event.* entities; external event sources can also listen to a named Home Assistant bus event.",
            "bullet3": "Unavailable and unknown entities remain visible for diagnosis but should not be relied on until their owning integration is healthy.",
            "example": "A numeric temperature sensor is not an alarm input directly. Create a Threshold helper or template binary sensor in Home Assistant, then connect that binary sensor."
          },
          "alarmSensors": {
            "title": "4. Alarm Sensors",
            "body": "Connecting an external binary_sensor creates or links a managed RUBISE sensor with a ha_entity_state binding. The binding converts Home Assistant state changes into normalized activity for zones, modes, history, and Sensor Alerts.",
            "bullet1": "Create new sensor gives the entity a new managed sensor ID and display name.",
            "bullet2": "Link to existing sensor attaches the entity to a managed record that already represents the same physical source.",
            "bullet3": "Choose the sensor type from physical behavior, not only from the entity name.",
            "bullet4": "Use alert-only when activity should support Sensor Alerts without triggering the armed alarm.",
            "bullet5": "After connecting, verify enabled state, bindings, and source ownership in Sensors.",
            "warning": "Do not connect the same physical contact through several live sources unless duplicate events are intentionally handled.",
            "example": "For binary_sensor.front_door, create a Door sensor, assign it to Entrance, and test closed to open transitions while disarmed."
          },
          "alarmActions": {
            "title": "5. Alarm Actions",
            "body": "Alarm Actions registers targets that Recipes may control after alarm events or schedules. Capability detection limits each target to actions supported by its Home Assistant domain and feature flags.",
            "bullet1": "Lights and switches commonly support turn on, turn off, and toggle.",
            "bullet2": "Scripts run, scenes activate, buttons press, locks lock or unlock, and covers open, close, or stop when supported.",
            "bullet3": "Sirens may expose tone, duration, and volume; activating one is a real high-impact test.",
            "bullet4": "Unlock and siren actions are marked risky and may require confirmation.",
            "bullet5": "A manual service fallback is advanced, may not be testable, and must use an exact domain, service, and entity ID.",
            "warning": "The Test action can call the real Home Assistant service. Warn occupants and choose a harmless state before testing.",
            "example": "Register a hallway light, then use an Alarm Reaction in Recipes to turn it on only when Triggered occurs."
          },
          "eventSources": {
            "title": "6. Event Sources",
            "body": "A Home Assistant event entity represents a one-time occurrence such as a button press or doorbell event. RUBISE detects its timestamp change and can optionally filter the event_type attribute before creating normalized sensor activity.",
            "body2": "A manual external event source listens to one exact Home Assistant bus event name and maps selected payload fields into sensor ID, name, type, state, and timestamp.",
            "bullet1": "Link each source to an existing managed sensor or create a clearly named target sensor.",
            "bullet2": "For event entities, select the accepted event types when only some presses or gestures should count.",
            "bullet3": "For bus events, the mapped sensor ID is required; missing or unknown targets are dropped safely.",
            "bullet4": "Inactive mappings can create a separate normalized inactive event when the source supplies one.",
            "warning": "Event payload layouts belong to the source integration and can change. Test after updating that integration.",
            "example": "Map event.doorbell to a managed Doorbell sensor and accept only the press event type."
          },
          "notificationDevices": {
            "title": "7. Notification Devices",
            "body": "Notification Devices registers delivery targets using one shared RUBISE model. Supported targets include Companion App Mobile App services, HTML5 browser push, notify entities, legacy notify services, and Home Assistant Event Outputs. Registration does not automatically add a target to every notification rule.",
            "body2": "Each target declares capabilities. RUBISE keeps routing, language, templates, groups, and History consistent while enabling only features that the selected transport can support safely.",
            "bullet1": "Mobile App targets use notify.mobile_app_* services and can support actions, platform delivery behavior, and Companion receipt events.",
            "bullet2": "HTML5 browser push targets use the Home Assistant HTML5 notify service. Browser and permission state affect delivery; Companion-only receipts and mobile actions are unavailable.",
            "bullet3": "Notify entity targets call a discovered notify.* entity through the supported notify action path. They are useful for integrations that expose entities instead of individual services.",
            "bullet4": "Legacy notify-service targets preserve compatibility with installed notify services that cannot be represented as a notify entity.",
            "bullet5": "Event Outputs fire a configured Home Assistant event with a bounded, versioned envelope for automations and external bridges; they are not push devices.",
            "bullet6": "Automatic discovery records Home Assistant ownership metadata and avoids silently merging targets that only happen to have similar names.",
            "bullet7": "Configure each target here: enablement, language, default and severity behavior, volume override, receipts, escalation, and platform diagnostics all use the canonical Notifications configuration.",
            "bullet8": "Use the target's Test workflow and inspect its transport, effective policy, and receipt result before relying on alarm, SOS, or Sensor Alert routing.",
            "bullet9": "For a personal Companion device, assign one RUBISE user and review secure approval, PIN fallback, default protected-action policy, per-action overrides, and readiness. Shared or notification-only devices cannot impersonate a user.",
            "bullet10": "HTML5 browser targets include repair, recheck, integration reload, test, and explicit replacement guidance. Service acceptance is not proof that the browser displayed the notification.",
            "bullet11": "Remove from RUBISE is reversible and suppresses rediscovery. Restore returns the target disabled; enable it deliberately after reviewing recovered routes. Permanent deletion retains the lifecycle suppression rules documented by RUBISE.",
            "bullet12": "Groups, event routing, templates, escalation policy ownership, and delivery history remain in Notifications. This page edits the target record without duplicating those stores.",
            "warning": "Home Assistant accepting a notify service call does not prove that a phone displayed or a person read the message. For other target types, acceptance likewise confirms only that Home Assistant accepted the service, action, or event request.",
            "example": "Discover a Companion phone, HTML5 browser target, or notify entity here; configure and test the destination, then open Notifications only when you need groups, event routes, templates, or History."
          },
          "manualFallbacks": {
            "title": "8. Manual additions and fallbacks",
            "body": "Manual additions exist for entities or services that safe discovery cannot classify. They require exact identifiers and do not bypass normal validation.",
            "bullet1": "Add manual alarm sensor accepts an exact binary_sensor entity ID.",
            "bullet2": "Manual action targets require an exact entity or service path and should be tested conservatively.",
            "bullet3": "Manual notify services omit the notify. prefix when that is how the form describes the service ID.",
            "bullet4": "Manual event sources require an exact event name and explicit field mappings.",
            "bullet5": "A manual entry remains dependent on the owning Home Assistant integration and can become unavailable if that entity or service is renamed.",
            "warning": "Never paste access tokens, passwords, PINs, tag values, webhook secrets, or broker credentials into names or event data.",
            "example": "If a supported notify service is installed but not discovered, add its exact notify service and send a low-risk test in Notifications."
          },
          "customEvents": {
            "title": "9. Event Outputs and compatibility automations",
            "body": "Event Outputs let RUBISE emit a Home Assistant bus event for an automation or compatibility bridge. They use the same notification routing model but do not call a phone, browser, or notify service.",
            "body2": "Choose direct mode for the configured event name or shared mode for a common RUBISE output event. Standard and minimal presets control how much safe context is included.",
            "bullet1": "Use a stable lowercase event name that matches project validation rules and document the listener that owns it.",
            "bullet2": "The canonical envelope is versioned and bounded. It identifies the event, category, target snapshot, rendered content, policy, safe context, and timestamp without exposing executable action secrets.",
            "bullet3": "Minimal output omits optional detail for integrations that need only routing and result context; standard output provides the normal safe troubleshooting fields.",
            "bullet4": "Event consumers must validate the schema version and fields before acting, and should ignore fields they do not understand.",
            "bullet5": "Keep consumers idempotent because restarts, retries, or duplicate upstream events can affect external workflows.",
            "warning": "Do not forward the complete event envelope to an untrusted system. Even redacted notification context can reveal household, alarm, incident, or recipient information.",
            "example": "Create an Event Output target, listen for its event in a Home Assistant automation, validate the envelope version, and forward only the fields required by the destination."
          },
          "unsupportedData": {
            "title": "10. Making unsupported data compatible",
            "body": "RUBISE alarm inputs are binary activity sources. Convert numeric, text, or composite data into a meaningful Home Assistant binary sensor before connecting it.",
            "bullet1": "Use a Threshold helper when a numeric sensor should become active above or below a limit.",
            "bullet2": "Use a Template binary sensor for conditions involving several entities or nonstandard states.",
            "bullet3": "Assign a suitable binary-sensor device class so Home Assistant presents on and off meaningfully.",
            "bullet4": "Use delay_on or delay_off in a template binary sensor when source noise needs intentional stabilization.",
            "warning": "RUBISE uses the binary sensor state it receives. A bad threshold or template can create false alarms or hide a real condition.",
            "example": "Current Home Assistant YAML pattern: template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem. Prefer the Threshold helper when one numeric threshold is sufficient."
          },
          "statesTesting": {
            "title": "11. States, availability, and testing",
            "body": "Home Assistant entity state is live operational data. RUBISE does not make an unavailable entity reliable by registering it.",
            "bullet1": "Confirm binary sensors switch between off and on in Home Assistant Developer Tools before connecting them.",
            "bullet2": "Confirm event entities update for every intended press or gesture.",
            "bullet3": "Confirm action targets expose the expected supported action and inspect warnings before testing.",
            "bullet4": "Confirm notification services are enabled and test each final resolved device.",
            "bullet5": "Repeat tests after entity renames, integration reloads, firmware updates, or registry changes.",
            "example": "A door shown as unavailable should be repaired in its owning integration before alarm mode testing."
          },
          "examples": {
            "title": "12. Common setup examples",
            "body": "Start with one input and one harmless output, verify the complete path, then add more devices.",
            "bullet1": "Door contact: connect binary_sensor.entry_door, choose Door, assign Entrance, and configure an entry delay.",
            "bullet2": "Motion: connect a motion binary sensor, assign Interior, and enable that zone only in suitable modes.",
            "bullet3": "Leak warning: connect a moisture binary sensor and use Sensor Alerts or alert-only behavior when it should never trigger the burglary alarm.",
            "bullet4": "Alarm light: register a light and add a Triggered reaction in Recipes.",
            "bullet5": "Doorbell event: map an event entity to a managed source and use a notification-only workflow.",
            "example": "Test the source in Home Assistant, connect it in Devices, verify it in Sensors, assign its policy, and finally run a controlled end-to-end test."
          },
          "edgeCases": {
            "title": "13. Edge cases",
            "body": "Entity registries and physical integrations change over time. RUBISE preserves saved configuration, so stale references require deliberate review.",
            "bullet1": "Renamed entity: update or recreate the binding; the old entity ID does not automatically become the new one in every saved record.",
            "bullet2": "Removed device: disable or delete its managed RUBISE record after confirming no Recipes, zones, or rules still reference it.",
            "bullet3": "Duplicate source: two bindings for one physical sensor can create repeated activity.",
            "bullet4": "Restored entity: verify source ownership before reconnecting so an internal mirror is not mistaken for an external source.",
            "bullet5": "Custom event schema change: update field mappings and retest before enabling alarm consequences.",
            "warning": "Deleting a Home Assistant entity does not automatically remove every RUBISE reference to its managed sensor or action target."
          },
          "safeTesting": {
            "title": "14. Safe testing checklist",
            "body": "Test while the alarm is disarmed, people are informed, and a known disarm method is available.",
            "bullet1": "Verify the source entity state or event in Home Assistant first.",
            "bullet2": "Connect one device and confirm its managed record and source ownership.",
            "bullet3": "For actions, choose a harmless target state and avoid unlock, siren, or destructive scripts.",
            "bullet4": "For notifications, send to one test device before testing groups.",
            "bullet5": "For alarm inputs, arm a controlled mode, exercise the intended delay, and disarm before escalating.",
            "bullet6": "Review Alarm History, Notification History, and source diagnostics afterward.",
            "warning": "The Devices Help dialog is read-only, but Test controls elsewhere can perform real service calls."
          },
          "troubleshooting": {
            "title": "15. Troubleshooting",
            "body": "Follow the chain from the owning integration to Home Assistant state, RUBISE discovery, saved binding, policy, and final action.",
            "bullet1": "Entity missing: refresh, confirm it exists in Home Assistant, and check that its domain is supported by the relevant discovery view.",
            "bullet2": "Wrong source group: inspect the managed sensor origin and binding in Sensors or its source manager.",
            "bullet3": "Input inactive: confirm the entity changes state and the managed sensor and binding are enabled.",
            "bullet4": "Action unavailable: inspect the capability registry, feature flags, entity availability, and exact service.",
            "bullet5": "Event ignored: confirm the exact event name, event type filter, sensor ID mapping, and payload fields.",
            "bullet6": "Notification missing: test the final device in Notifications and inspect Notification History for Accepted, Failed, or Skipped.",
            "bullet7": "Stale view: inspect synchronization status and resolve any visible unsaved change or conflict."
          },
          "limits": {
            "title": "16. Limits and advanced Home Assistant guidance",
            "body": "Devices intentionally provides safe onboarding, not a universal entity editor or automation builder. Home Assistant remains responsible for integrations, helpers, templates, entity registry changes, and service availability.",
            "bullet1": "Only binary_sensor entities are direct alarm inputs in this Devices workflow.",
            "bullet2": "Discovery is domain-based and does not guarantee that a physical device is suitable for security use.",
            "bullet3": "Custom event and manual service fallbacks require advanced Home Assistant knowledge.",
            "bullet4": "Use Home Assistant Threshold or Template helpers to normalize unsupported data before RUBISE.",
            "bullet5": "Use MQTT Manager, RF Bridge, or ESPHome Manager for source-specific configuration and diagnostics.",
            "bullet6": "RUBISE does not repair radio coverage, mobile push delivery, device firmware, or unavailable Home Assistant integrations.",
            "example": "Keep complex transformations in Home Assistant helpers or automations, then expose a small, stable binary sensor, event, or service contract to RUBISE."
          }
        }
      },
      "modes": {
        "title": "Modes help",
        "intro": "Learn how each armed mode selects zones, delays, and sensor exceptions before the alarm can trigger.",
        "safetyNote": "Mode changes affect future arming and trigger decisions. Test changes while the system is disarmed and verify every protected entrance before relying on them.",
        "snapshot": {
          "total": "Supported modes",
          "enabled": "Enabled modes",
          "zones": "Named zones",
          "sensors": "Known sensors"
        },
        "sections": {
          "overview": {
            "title": "What an arm mode controls",
            "body": "An arm mode is a saved protection policy. It controls whether the mode is available, its display label, which zones participate, which sensors are excluded, and how exit, entry, and trigger timing behaves.",
            "body2": "The stable technical mode key does not change when you customize its display label, so automations and stored references remain compatible.",
            "bullet1": "Disabled modes remain configured but cannot begin a new arm transition.",
            "bullet2": "A zero exit delay arms immediately; a positive delay enters the Arming state first.",
            "bullet3": "An alarm that is already armed must be disarmed before another mode can be selected."
          },
          "types": {
            "title": "Home, Away, Night, Vacation, and Custom Bypass",
            "body": "RUBISE supports five stable modes: Arm Home, Arm Away, Arm Night, Arm Vacation, and Arm Custom Bypass. Their names describe intended use, but the actual protection comes from your saved zone and timing configuration.",
            "bullet1": "Arm Home commonly protects entrances and perimeter sensors while people remain inside.",
            "bullet2": "Arm Away commonly includes interior motion sensors as well as entrances and perimeter sensors.",
            "bullet3": "Arm Night can be tailored for sleeping areas and overnight entry behavior.",
            "bullet4": "Arm Vacation can use stricter or longer-duration protection for an empty property.",
            "bullet5": "Arm Custom Bypass is an additional explicit policy, not an automatic temporary exception.",
            "warning": "Mode names are guidance only. Review the active zones shown in every mode card."
          },
          "settings": {
            "title": "Labels, delays, and trigger behavior",
            "body": "Exit delay controls how long arming waits. Entry delay controls the warning period before a protected event becomes a trigger. Trigger timeout applies only when automatic trigger reset is enabled.",
            "bullet1": "Instant trigger behavior uses no entry warning for the affected zone.",
            "bullet2": "Entry-delay behavior starts Pending, then triggers only if the alarm is not disarmed in time.",
            "bullet3": "With automatic reset off, Triggered remains active until an authorized disarm.",
            "bullet4": "Per-zone timing can use the mode default, force instant behavior, or define a custom delay.",
            "warning": "A short entry delay reduces response time. A long delay leaves more time before the alarm fully triggers."
          },
          "evaluation": {
            "title": "How sensor events are evaluated",
            "body": "RUBISE evaluates a managed sensor event in a fixed order before starting an entry delay or trigger.",
            "bullet1": "The managed sensor must be enabled and eligible for alarm triggering.",
            "bullet2": "A sensor listed in the mode's exclusions is ignored for that mode.",
            "bullet3": "The sensor's named zone, or Unassigned when it has none, must be active in the mode.",
            "bullet4": "The zone timing override is applied; otherwise the mode trigger type and entry delay are used.",
            "bullet5": "A duplicate or later event cannot bypass the canonical alarm-state rules.",
            "example": "Example: an enabled door sensor in an active Entrance zone with a 30-second custom zone delay starts Pending for 30 seconds, even if the mode default is instant."
          },
          "zones": {
            "title": "Zones and sensor exclusions",
            "body": "Zones are broad protection groups. Sensor exclusions are narrow exceptions inside one mode. Use zones for normal structure and exclusions only for deliberate per-sensor differences.",
            "bullet1": "A zone not yet stored in an older mode configuration is treated as active by default.",
            "bullet2": "Unassigned is a real policy group for sensors that are not in a named zone.",
            "bullet3": "Disabling a zone prevents its member sensors from triggering that mode.",
            "bullet4": "Excluding a sensor overrides its active zone for that mode.",
            "warning": "After adding, moving, renaming, or deleting zones, open every enabled mode and verify zone membership and delays."
          },
          "examples": {
            "title": "Mode examples and edge cases",
            "body": "Treat each mode as an independent checklist rather than assuming one mode inherits another.",
            "bullet1": "Home: entrance and perimeter active, interior motion inactive, entry door delayed.",
            "bullet2": "Away: entrance, perimeter, and interior active, with enough exit time to leave safely.",
            "bullet3": "Night: selected downstairs motion excluded while exterior openings remain active.",
            "bullet4": "Open sensor at arming: normal arm validation may block or report the condition according to current policy.",
            "example": "A sensor moved into a new zone may become active in modes where that zone has no saved setting yet. Review the mode instead of relying on the old zone assignment."
          },
          "testing": {
            "title": "Test a mode safely",
            "body": "Use a controlled walkthrough with notifications and a known disarm credential available.",
            "bullet1": "Confirm the mode is enabled and note its exit, entry, and per-zone delays.",
            "bullet2": "Arm the mode and verify the Arming countdown ends before the protected state appears.",
            "bullet3": "Activate one sensor from each active zone and confirm the expected Pending or Triggered behavior.",
            "bullet4": "Disarm during an entry delay and confirm no Triggered event follows.",
            "bullet5": "Review Alarm History and Notification History for separate entry-delay and trigger lifecycle events.",
            "warning": "Warn household members and disable siren actions when a silent test is required."
          },
          "troubleshooting": {
            "title": "Troubleshooting",
            "body": "When a mode behaves unexpectedly, compare the sensor, zone, exclusion, and timing layers.",
            "bullet1": "Mode missing: confirm it is enabled; hidden disabled modes may also be excluded by UI settings.",
            "bullet2": "Sensor did not trigger: confirm the sensor is enabled, not alert-only, not excluded, and in an active zone.",
            "bullet3": "Wrong delay: inspect the per-zone override before the mode-wide entry delay.",
            "bullet4": "Alarm reset unexpectedly: check whether automatic trigger reset is enabled and its timeout.",
            "bullet5": "New zone unexpectedly active: save an explicit zone setting in each affected mode."
          }
        }
      },
      "sensorAlerts": {
        "title": "Sensor Alerts help",
        "intro": "Learn how notification-only sensor and zone monitoring works without changing the main alarm state.",
        "openAria": "Open Sensor Alerts help",
        "safetyNote": "Sensor Alerts can notify while the alarm is disarmed, but they never arm, disarm, start Entry Delay, trigger sirens, or run alarm reactions.",
        "snapshot": {
          "total": "Rules",
          "enabled": "Enabled rules",
          "scheduled": "Scheduled rules",
          "disabled": "Disabled rules",
          "recent": "Recent alerts",
          "severity": "Default severity"
        },
        "severity": {
          "info": "Info",
          "warning": "Warning",
          "critical": "Critical",
          "emergency": "Emergency"
        },
        "related": {
          "rules": "Open Rules",
          "recent": "Open Recent alerts",
          "settings": "Open Sensor Alert settings",
          "sensors": "Open Sensors",
          "zones": "Open Zones",
          "notifications": "Open Notifications",
          "history": "Open Notification History",
          "messageEditor": "Open Message Editor"
        },
        "sections": {
          "overview": {
            "title": "1. What Sensor Alerts do",
            "body": "Sensor Alerts notify you when selected binary activity sources become active, even while RUBISE Home Alarm is disarmed. A matching rule checks its schedule, per-source cooldown, and enabled notification targets before sending.",
            "body2": "After a real send is attempted, RUBISE stores a sanitized Recent alerts entry and may fire an optional Home Assistant event.",
            "bullet1": "They do not arm or disarm the alarm.",
            "bullet2": "They do not enter Entry Delay or Triggered.",
            "bullet3": "They do not activate sirens, alarm reactions, or Recipes.",
            "bullet4": "Notification-device delivery settings and Message Editor behavior still apply.",
            "example": "Use Sensor Alerts for a shed, gate, mailbox, cabinet, freezer door, workshop, storage room, or other activity worth knowing about without treating it as an intrusion."
          },
          "comparison": {
            "title": "2. Sensor Alerts versus the main alarm",
            "body": "The main alarm protects active zones according to the current armed mode and can enter Entry Delay or Triggered. Sensor Alerts are independent, notification-only rules with their own sources, schedule, targets, severity, and cooldown.",
            "bullet1": "The same physical sensor may participate in both systems.",
            "bullet2": "A Sensor Alert never suppresses a normal alarm trigger when that sensor is eligible in the armed mode.",
            "bullet3": "Adding a sensor to every mode makes it intrusion detection; adding an alert rule only reports eligible activity.",
            "warning": "When testing a sensor that also belongs to an active alarm zone, expect both outcomes and plan for sirens, escalations, and alarm notifications."
          },
          "sources": {
            "title": "3. Sources and rule types",
            "body": "Managed sensor rules watch RUBISE-managed sources, including supported RF Bridge, MQTT, ESPHome, Home Assistant, and custom sensors. Home Assistant binary sensor rules watch selected binary_sensor entities. Zone rules watch the current members of selected RUBISE zones.",
            "bullet1": "Numeric entities are not watched directly; create a Home Assistant threshold or template binary sensor first.",
            "bullet2": "Zone rules store zone IDs and resolve current membership at runtime.",
            "bullet3": "Moving a sensor into or out of a selected zone changes what its zone rule watches.",
            "bullet4": "An empty, deleted, or invalid zone cannot produce an alert and requires configuration review.",
            "example": "Freezer temperature above a limit: numeric sensor -> Home Assistant threshold binary sensor -> Sensor Alert rule."
          },
          "creating": {
            "title": "4. Creating a rule",
            "body": "Open Rules, choose Add alert rule, give it a purpose-based name, then select Managed sensor, Home Assistant binary sensor, or Zone and choose the exact sources.",
            "bullet1": "Select one or more enabled notification devices or groups.",
            "bullet2": "Choose Info, Warning, Critical, or Emergency severity.",
            "bullet3": "Choose Always, Scheduled, or Disabled and configure a cooldown.",
            "bullet4": "Optional controls include a Home Assistant event and alert-only placement where the source type supports it.",
            "bullet5": "Save, then use Test to verify routing and message rendering without simulating a sensor state change.",
            "example": "A clear name such as Back Shed Activity is easier to diagnose than a device model or internal entity ID."
          },
          "targets": {
            "title": "5. Targets and severity",
            "body": "A rule resolves its selected groups and devices to currently enabled notification devices. Groups use their current membership. If no enabled destination resolves, RUBISE does not send or create a successful Recent alerts firing.",
            "bullet1": "Info is suitable for routine activity.",
            "bullet2": "Warning is for activity needing attention.",
            "bullet3": "Critical and Emergency can select stronger device behavior and should be used deliberately.",
            "bullet4": "Notification History records actual per-device delivery attempts; Recent alerts is only the Sensor Alerts firing feed.",
            "warning": "Routine motion at Critical or Emergency severity may produce sound or volume override behavior configured for that device."
          },
          "schedules": {
            "title": "6. Schedules and time windows",
            "body": "Always permits activity at any time. Scheduled permits activity only inside one of the saved windows. Disabled keeps the rule but never lets it fire.",
            "body2": "An overnight window such as Monday 22:00 to 06:00 starts Monday night and continues into Tuesday morning. The selected day is the start day.",
            "bullet1": "Multiple windows can cover different weekday and weekend periods.",
            "bullet2": "Home Assistant's current timezone is used automatically; an invalid platform timezone falls back safely to UTC at runtime.",
            "bullet3": "Daylight-saving changes follow the timezone data supplied by Home Assistant.",
            "example": "Detached garage: weekdays 22:00-06:00 and weekends 23:00-08:00."
          },
          "cooldown": {
            "title": "7. Cooldown and repeated activity",
            "body": "Cooldown is checked per rule and per triggering source. In a zone rule, one sensor's cooldown does not automatically suppress a different sensor in the same zone.",
            "bullet1": "Activity inside cooldown is discarded, not queued for later delivery.",
            "bullet2": "An activation is eligible when elapsed time is equal to or greater than the cooldown.",
            "bullet3": "Cooldown timestamps update after destinations are resolved and notification attempts complete.",
            "bullet4": "Clearing Recent alerts does not reset rule cooldown timestamps.",
            "example": "With a 60-second cooldown, activity at 12:00:20 is suppressed after a 12:00:00 alert; activity at 12:01:00 may be eligible."
          },
          "alertOnly": {
            "title": "8. Alert-only sensors",
            "body": "Supported managed sensor rules can move sensors into the dedicated alert-only area. The sensor remains enabled for Sensor Alerts but does not trigger the main alarm through that zone assignment.",
            "bullet1": "Alert-only is a sensor organization choice, not a notification switch.",
            "bullet2": "It does not apply to Home Assistant binary sensor rules or directly to zone rules.",
            "bullet3": "Moving a sensor changes its normal mode and zone behavior.",
            "warning": "Review Modes and zone membership before confirming an alert-only move."
          },
          "recent": {
            "title": "9. Recent alerts",
            "body": "Recent alerts is a short runtime feed of real Sensor Alert firings that passed source matching, schedule, cooldown, and target resolution. It may show the rule, source, zone, severity, destination summary, and time.",
            "bullet1": "It is not Alarm History, Notification History, or permanent audit storage.",
            "bullet2": "Retention days and maximum entries are controlled in Settings and cleaned automatically.",
            "bullet3": "Clear Recent alerts removes only this feed, not rules, sensors, cooldown timestamps, Alarm History, or Notification History."
          },
          "settings": {
            "title": "10. Sensor Alert settings",
            "body": "Settings contains Sensor Alert defaults and runtime-feed limits: default group, severity, cooldown, automatic Home Assistant time, Home Assistant event policy, and Recent alerts retention and maximum entries.",
            "bullet1": "Rule-specific targets, severity, cooldown, schedule, and event settings take precedence where stored.",
            "bullet2": "Defaults fill new or incomplete rule values; they do not alter main alarm modes.",
            "bullet3": "These settings do not change entry delay, trigger reminders, sirens, or alarm notification rules."
          },
          "events": {
            "title": "11. Home Assistant events",
            "body": "When global event publishing and the rule's event option are enabled, RUBISE fires rubise_home_alarm_sensor_alert after recording the eligible alert.",
            "bullet1": "The event contains sanitized rule, source, sensor, zone, severity, schedule, and target metadata where available.",
            "bullet2": "It is intended for advanced Home Assistant automations. To run actions from RUBISE itself, link the rule to an Alarm Reaction; Sensor Alerts do not run any other actions.",
            "warning": "Avoid automation loops that change the same source repeatedly. Add conditions and a suitable cooldown."
          },
          "tutorials": {
            "title": "12. Tutorials",
            "body": "Start with one low-risk source and one known device. Save an Always-active Info rule with a short cooldown, use Test, then perform one real activation while the alarm is disarmed.",
            "bullet1": "Confirm Test appears in Notification History.",
            "bullet2": "Confirm real activation appears in both Notification History and Recent alerts.",
            "bullet3": "Repeat inside cooldown and verify no second alert is sent.",
            "bullet4": "Use a short temporary schedule window to verify inside and outside behavior.",
            "example": "For a mailbox contact, choose the contact source, Info severity, Always, one personal device, and clear notification off."
          },
          "uses": {
            "title": "13. Common uses",
            "body": "Choose a severity and cooldown that match the cost of repeated activity rather than the importance of the room name.",
            "bullet1": "Back shed: motion, Always, owner device, Warning, 5-minute cooldown.",
            "bullet2": "Detached garage: zone, 22:00-07:00, security group, Warning, 2-minute cooldown.",
            "bullet3": "Medicine cabinet: contact, Always, caregiver device, Warning.",
            "bullet4": "Gate: contact, Always, 30-second cooldown.",
            "bullet5": "Freezer door: template binary sensor that activates only after the desired open duration."
          },
          "edgeCases": {
            "title": "14. Edge cases",
            "body": "Managed events are evaluated as activity; explicit inactive events and inactive states are ignored. Home Assistant binary sensors fire only on a real transition from an inactive value to the configured active value, not continuously while active.",
            "bullet1": "Disabled or unavailable sources do not produce an alert or change alarm state.",
            "bullet2": "Zone membership changes take effect at runtime; empty or deleted zones cannot fire.",
            "bullet3": "A deleted target or empty group can leave no enabled destination, so no send is claimed.",
            "bullet4": "Notification failure never changes alarm state and other resolved devices are still attempted in sequence.",
            "bullet5": "Rules, settings, Recent alerts, and cooldown timestamps are persisted in Sensor Alerts storage; retention cleanup still applies.",
            "warning": "An armed alarm may independently process the same source through its normal mode policy."
          },
          "testing": {
            "title": "15. Safe testing",
            "body": "First test routing, then real activation, cooldown, schedule, and finally alarm interaction in a controlled environment.",
            "bullet1": "Use one test device and Info or Warning severity.",
            "bullet2": "While disarmed, activate the source and confirm the main alarm remains Disarmed.",
            "bullet3": "Repeat inside and beyond cooldown to verify suppression boundaries.",
            "bullet4": "Test an overnight schedule near its start, midnight, and end.",
            "bullet5": "Only test an armed interaction after reviewing sirens, escalations, reactions, and a reliable disarm method.",
            "warning": "Warn people who may receive security notifications before testing Critical, Emergency, or armed-alarm behavior."
          },
          "troubleshooting": {
            "title": "16. Troubleshooting",
            "body": "If Test works but real activity does not, check global enablement, the rule, source state transition, schedule, cooldown, source enablement, current zone membership, and target availability in that order.",
            "bullet1": "Recent entry but no phone notification: inspect Notification History and device delivery behavior.",
            "bullet2": "No Recent entry: the event failed matching, schedule, cooldown, or target resolution.",
            "bullet3": "Too many alerts: lengthen cooldown, narrow the schedule, or use a duration-aware template binary sensor.",
            "bullet4": "Wrong time: verify Home Assistant's timezone, its 12/24-hour preference, and the overnight start day.",
            "bullet5": "Zone rule stopped: confirm the zone still exists and contains enabled sensors.",
            "bullet6": "HA event missing: enable both global Sensor Alert events and the rule's event option."
          },
          "limits": {
            "title": "17. Limits and Home Assistant automations",
            "body": "Sensor Alerts intentionally watch binary activity and provide notification-only routing. They are not a general automation engine.",
            "bullet1": "Use a Home Assistant threshold or template binary sensor for numeric values, durations, or compound conditions.",
            "bullet2": "Use Home Assistant automations for arbitrary services, scripts, retries, branching, or device control.",
            "bullet3": "Use the main alarm for intrusion state, entry delay, sirens, reactions, reminders, and escalation.",
            "bullet4": "Keep Sensor Alerts for concise activity awareness with predictable schedules, cooldowns, targets, and severity."
          }
        }
      },
      "sosDuress": {
        "title": "SOS / Duress help",
        "intro": "Understand emergency profiles, PINs, incidents, notifications, Smart Alarm Card controls, hardware sources, and safe testing.",
        "openAria": "Open SOS and Duress help",
        "safetyNote": "SOS and Duress can contact trusted people, create persistent emergency incidents, or trigger the normal alarm. Review every behavior and delivery target before anyone relies on it.",
        "snapshot": {
          "enabled": "Emergency workflow",
          "incident": "Current incident",
          "targets": "Direct routes",
          "sources": "Enabled sources",
          "repeat": "Repeat policy",
          "escalation": "Escalation"
        },
        "related": {
          "devices": "Open Notification Devices",
          "messageEditor": "Open Message Editor",
          "history": "Open Notification History",
          "alarmCard": "Open Alarm Card settings",
          "esphome": "Open ESPHome Manager",
          "users": "Open Users and credentials",
          "system": "Open System settings",
          "alarmHistory": "Open Alarm History"
        },
        "sections": {
          "overview": {
            "title": "1. What SOS / Duress is",
            "body": "SOS / Duress is RUBISE's emergency-only workflow. It creates a separate, persistent incident with an emergency profile, behavior, source, notification route, and incident lifecycle.",
            "body2": "It can remain independent of the normal alarm or deliberately enter the normal Triggered path. The selected behavior decides which effect occurs.",
            "bullet1": "Duress is intended for covert forced-disarm situations.",
            "bullet2": "SOS is intended for explicit panic or help-now situations.",
            "bullet3": "An active incident remains separately reviewable even when the normal alarm appears calm or later changes state.",
            "example": "A dedicated panic button can create a visible SOS incident, while a Duress PIN can create a covert incident during an apparently normal disarm."
          },
          "separation": {
            "title": "2. Why it is separate from the alarm",
            "body": "Normal alarm state answers whether the property is Disarmed, Arming, Pending, Armed, or Triggered. An emergency incident answers whether someone reported SOS or Duress and whether responders acknowledged or cleared it.",
            "bullet1": "Incident Only can notify and audit without changing the alarm state.",
            "bullet2": "Silent Duress can apply its covert effect while the incident remains active.",
            "bullet3": "Trigger Alarm deliberately creates both an emergency incident and a normal alarm trigger.",
            "warning": "Do not treat a calm or Disarmed alarm surface as proof that no Duress incident exists."
          },
          "comparison": {
            "title": "3. Duress versus SOS",
            "body": "The profile expresses the meaning of the activation. Duress prioritizes discretion; SOS prioritizes visible emergency response. Either profile can be paired with a compatible behavior, but the pairing should match the real use case.",
            "bullet1": "Duress profile: forced interaction, covert reporting, trusted recipients, discreet UI by default.",
            "bullet2": "SOS profile: explicit panic, visible incident, emergency notifications, optional alarm trigger.",
            "bullet3": "Use different PINs and clearly labeled hardware sources for the two profiles.",
            "warning": "Do not configure a covert Duress workflow to broadcast visible indicators that could place someone at greater risk."
          },
          "behaviors": {
            "title": "4. Behavior modes",
            "body": "Each activation uses one of four backend-owned behavior modes.",
            "bullet1": "Silent Duress: creates a covert incident, sends trusted notifications, and applies the configured calm-looking effect.",
            "bullet2": "Loud Panic: creates a visible emergency incident and can be paired with sirens or emergency actions.",
            "bullet3": "Incident Only: creates and notifies an incident without changing normal alarm state.",
            "bullet4": "Trigger Alarm: creates an incident and enters the normal alarm trigger pipeline, including its reactions and alarm notifications.",
            "warning": "Trigger Alarm can produce both SOS / Duress notifications and regular Alarm Triggered notifications. Test both routes."
          },
          "pins": {
            "title": "5. PINs, defaults, and lockout",
            "body": "Duress activation, SOS activation, and incident control use separate PIN settings. Raw PIN values are never shown by this guide, returned by configuration APIs, or included in notifications and events.",
            "bullet1": "The shipped Duress PIN is 000000. Change it before real use; Duress PIN support starts enabled in the default configuration.",
            "bullet2": "The shipped SOS PIN is 111111. SOS PIN support starts disabled.",
            "bullet3": "The shipped incident-control PIN is 222222. Incident control starts disabled and cannot activate SOS.",
            "bullet4": "Default emergency PINs require an explicit testing acknowledgement when retained.",
            "bullet5": "Emergency activation may be allowed during normal PIN lockout by policy. Incident-control lockout access is a separate setting and is off by default.",
            "bullet6": "Configuration changes and admin-protected clearing still follow Configuration Lock and backend authorization.",
            "warning": "Never reuse a normal user PIN, Duress PIN, SOS PIN, or incident-control PIN."
          },
          "lifecycle": {
            "title": "6. Incident lifecycle",
            "body": "An incident moves through Active, Acknowledged, and Cleared states. These states are independent of the normal alarm state.",
            "bullet1": "Active: the emergency remains unresolved and repeats or escalation may continue.",
            "bullet2": "Acknowledged: an authorized person records that the incident was seen; the incident is not resolved.",
            "bullet3": "Cleared: the incident is resolved, repeat notifications stop, and the resolver is recorded safely.",
            "bullet4": "Repeated activation while an incident is active updates the active incident rather than creating an unrelated normal alarm state.",
            "bullet5": "The recent incident list is a review surface; audit and alarm history remain the durable evidence surfaces.",
            "warning": "Acknowledged does not mean safe and does not automatically mean Cleared."
          },
          "notifications": {
            "title": "7. Notifications, repeats, and escalation",
            "body": "SOS / Duress uses the normal notification engine, including per-device language, severity behavior, delivery behavior, direct devices, groups, Message Editor templates, and Notification History.",
            "bullet1": "Repeat can be disabled, continue until acknowledgment, or continue until clearing.",
            "bullet2": "The default repeat interval is five minutes; runtime validation enforces a minimum of 30 seconds.",
            "bullet3": "Acknowledgment stops reminders when that policy is enabled. Clearing always stops the active incident's repeats.",
            "bullet4": "Escalation is optional and disabled by default. It runs only while the incident remains unresolved after the configured delay.",
            "bullet5": "Acknowledgment stops escalation only when the escalation policy explicitly says so; clearing stops it.",
            "bullet6": "Notification History records per-device attempts as Accepted, Failed, Skipped, Pending, or Interrupted without claiming human receipt.",
            "warning": "Choose only trusted recipients. Emergency messages can reveal that an incident or covert Duress event occurred."
          },
          "incidentControl": {
            "title": "8. Acknowledge and clear",
            "body": "Panel and Smart Alarm Card controls use backend authorization flags. Depending on policy, an operation may be available directly, require an incident-control PIN, or require an administrator PIN.",
            "bullet1": "Acknowledge records that someone saw the incident and may stop reminders when configured.",
            "bullet2": "Clear resolves the incident, stops repeat notifications, and records who resolved it.",
            "bullet3": "Require administrator to clear is enabled by default.",
            "bullet4": "The optional incident-control PIN can be configured for acknowledge, clear, or acknowledge-then-clear.",
            "bullet5": "Incident-control PIN entry works only while an SOS / Duress incident is active and does not trigger SOS itself.",
            "warning": "Do not clear an incident merely to silence notifications. Confirm the emergency is resolved first."
          },
          "sources": {
            "title": "9. Emergency sources",
            "body": "Dedicated source records can identify a managed sensor or hardware signal as Duress or SOS and select its behavior. Sources may be fed by supported RF Bridge, MQTT, Home Assistant, ESPHome, or managed-sensor paths.",
            "bullet1": "Emergency-only excludes the source from normal alarm participation.",
            "bullet2": "Also alarm sensor lets the source remain eligible for normal mode evaluation as well as emergency activation.",
            "bullet3": "Disabled, missing, unknown, or invalid sources do not gain emergency authority.",
            "bullet4": "A retained MQTT scan or unknown credential is rejected by its own safety path and does not become an emergency PIN attempt.",
            "warning": "Use Emergency-only for dedicated panic or covert inputs unless normal intrusion behavior is intentionally required."
          },
          "smartCard": {
            "title": "10. Smart Alarm Card setup",
            "body": "Alarm Card settings control incident visibility, optional actions, a visible SOS hold button, and hidden gestures. These are presentation and input controls; the backend still validates every request.",
            "bullet1": "Visible SOS incidents are on by default; discreet Duress incidents are hidden by default.",
            "bullet2": "Acknowledge and Clear controls are on by default but appear only when the incident and backend policy allow them.",
            "bullet3": "The visible SOS button is off by default. When enabled, it uses a confirmed hold with a default of three seconds.",
            "bullet4": "Hidden emergency actions are off by default and can use a top-left, top-right, bottom-left, or bottom-right corner hold, hold Disarm, or hold a selected PIN button.",
            "bullet5": "Hidden holds default to three seconds and can require a confirmation step.",
            "bullet6": "PIN-protected actionable controls remain subject to current incident state and authorization when used later.",
            "warning": "Hidden gestures are not security through obscurity. Test accidental activation risk on every phone and tablet layout."
          },
          "hardware": {
            "title": "11. ESPHome and hardware panels",
            "body": "Managed ESPHome panels and other configured integrations can submit an SOS / Duress intent through RUBISE's normal emergency pipeline. The panel supplies an intent; RUBISE owns identity, authorization, behavior, incident creation, and notification routing.",
            "bullet1": "Do not place real PINs, tags, or credential secrets in generated YAML, MQTT topics, logs, or button labels.",
            "bullet2": "Use distinct controls and deliberate hold behavior for SOS, Duress, acknowledge, and clear operations.",
            "bullet3": "Confirm offline, reconnect, duplicate press, and unavailable-service behavior before relying on hardware.",
            "bullet4": "A hardware success indicator must reflect the backend result, not merely a local button press.",
            "example": "A wall panic button submits an SOS intent. RUBISE creates the incident and returns the accepted or rejected result through the managed panel path."
          },
          "events": {
            "title": "12. Home Assistant events",
            "body": "Advanced automations can listen for sanitized lifecycle events without receiving PINs or credential secrets.",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "Automations must not assume an event was human-reviewed. Add explicit conditions, avoid loops, and preserve the distinction between Acknowledged and Cleared."
          },
          "uses": {
            "title": "13. Recommended uses",
            "body": "Use emergency profiles only for situations where a persistent incident and deliberate response path are valuable.",
            "bullet1": "Covert forced-disarm reporting with a unique Duress PIN and trusted private recipients.",
            "bullet2": "A deliberate panic button that creates a visible SOS incident.",
            "bullet3": "A medical or assistance button using Incident Only when normal alarm triggering is inappropriate.",
            "bullet4": "An emergency input that intentionally triggers sirens and the normal alarm through Trigger Alarm.",
            "bullet5": "A managed wall panel with explicit acknowledge and clear controls for authorized responders."
          },
          "unsafeUses": {
            "title": "14. Unsafe uses to avoid",
            "body": "Emergency behavior should not be attached to routine, noisy, or ambiguous controls.",
            "bullet1": "Do not use an easy-to-guess default PIN outside controlled testing.",
            "bullet2": "Do not send covert Duress notifications to untrusted, shared, or prominently displayed devices.",
            "bullet3": "Do not use ordinary motion sensors as panic inputs without strong filtering and a clear reason.",
            "bullet4": "Do not let a single accidental tap create an emergency; use deliberate holds or protected hardware.",
            "bullet5": "Do not assume acknowledgment resolves danger or that notification acceptance proves a person saw it.",
            "bullet6": "Do not create Home Assistant automations that clear incidents automatically without a verified safety process."
          },
          "setup": {
            "title": "15. Complete setup tutorial",
            "body": "Build the emergency workflow from notification delivery inward, then test each layer while everyone affected knows it is a test.",
            "bullet1": "Add and test trusted Notification Devices, groups, language, and delivery behavior.",
            "bullet2": "Enable SOS / Duress and choose separate default behaviors for Duress and SOS.",
            "bullet3": "Change every emergency PIN you plan to use; leave unused PIN types disabled.",
            "bullet4": "Choose repeat and escalation stop policies and verify their targets.",
            "bullet5": "Configure incident-control and administrator-clear policy deliberately.",
            "bullet6": "Add dedicated emergency sources and decide Emergency-only versus Also alarm sensor.",
            "bullet7": "Configure Smart Alarm Card visibility, controls, holds, and hidden gestures if needed.",
            "bullet8": "Configure and validate ESPHome or hardware intents without embedding secrets.",
            "bullet9": "Send delivery tests, then create, acknowledge, and clear one marked test incident.",
            "bullet10": "Review Notification History, Alarm History, and the Configuration Audit Log before declaring the workflow ready.",
            "warning": "Tell every recipient before tests. Loud Panic and Trigger Alarm can activate real household reactions."
          },
          "testing": {
            "title": "16. Safe testing tutorial",
            "body": "Start with notifications and Incident Only before testing visible panic or a normal alarm trigger.",
            "bullet1": "Confirm the alarm is Disarmed and a reliable administrator credential is available.",
            "bullet2": "Use the panel delivery test and verify each intended device in Notification History.",
            "bullet3": "Create an Incident Only test, verify Active, acknowledge it, verify Acknowledged, then clear it.",
            "bullet4": "Test repeat-until-acknowledged and repeat-until-cleared with a short safe interval, then restore the intended interval.",
            "bullet5": "Test one hardware or card source at a time and verify its profile, behavior, source label, and incident visibility.",
            "bullet6": "Only then test Silent Duress, Loud Panic, or Trigger Alarm with sirens and reactions controlled.",
            "warning": "Never perform an unannounced Duress or panic test. Emergency recipients may respond as if the incident is real."
          },
          "edgeCases": {
            "title": "17. Edge cases",
            "body": "Emergency handling remains conservative when configuration, identity, state, or delivery is incomplete.",
            "bullet1": "Acknowledging may stop reminders but leaves the incident unresolved.",
            "bullet2": "Escalation can continue after acknowledgment unless its stop-on-acknowledge option is enabled.",
            "bullet3": "A notification service failure does not erase or clear the incident.",
            "bullet4": "Trigger Alarm can generate both emergency and normal Alarm Triggered notification streams.",
            "bullet5": "Discreet Duress incidents are hidden by the card unless explicitly enabled, but remain active in the backend.",
            "bullet6": "A disabled incident-control PIN cannot acknowledge or clear from the normal keypad.",
            "bullet7": "Incident-control access during normal lockout is denied unless separately enabled.",
            "bullet8": "Clearing recent UI entries does not delete audit or alarm-history evidence.",
            "bullet9": "Duplicate or repeated activation updates the active emergency context rather than authorizing unrelated actions.",
            "bullet10": "Configuration Lock protects settings changes but does not replace runtime emergency authorization."
          },
          "troubleshooting": {
            "title": "18. Troubleshooting",
            "body": "Trace the workflow in order: global enablement, source or PIN, selected behavior, active incident, target resolution, per-device delivery, and incident-control authorization.",
            "bullet1": "No incident: confirm SOS / Duress, the PIN or source, and its profile are enabled.",
            "bullet2": "Incident but no phone message: inspect configured targets, Notification Devices, and Notification History.",
            "bullet3": "Duress not visible on the card: discreet incidents are hidden by default; review the card display setting safely.",
            "bullet4": "Acknowledge or Clear missing: inspect card visibility plus backend can_acknowledge and can_clear policy.",
            "bullet5": "Admin PIN requested: clearing is administrator-protected by default.",
            "bullet6": "Repeat continues after acknowledgment: repeat may be configured until cleared, or stop-on-acknowledge may be off.",
            "bullet7": "Escalation event missing: verify escalation is enabled, the delay elapsed, the incident remained unresolved, and event emission is enabled.",
            "bullet8": "Hardware press rejected: inspect the managed panel result and backend logs; do not trust a local LED alone."
          },
          "security": {
            "title": "19. Security and privacy boundaries",
            "body": "RUBISE keeps emergency authorization and incident state in the backend. This guide and its live summary are read-only and never display configured PINs, raw tags, credential aliases, action tokens, or notification credentials.",
            "bullet1": "PINs are verified through protected backend paths and are not returned to the panel.",
            "bullet2": "Notifications and events contain sanitized context, not raw credentials.",
            "bullet3": "Incident and audit records identify safe actors and sources where available without exposing secrets.",
            "bullet4": "Only authorized configuration users should access emergency settings, live incident details, and delivery targets.",
            "bullet5": "Review backup, diagnostics, MQTT, ESPHome, and automation outputs before sharing them outside the household.",
            "warning": "SOS / Duress is a local safety aid, not a monitored emergency service. Confirm how real help will be contacted in your location."
          }
        }
      },
      "recipes": {
        "title": "Recipes help",
        "intro": "Understand RUBISE's alarm-focused schedules and actions, choose the right tool, and test changes without surprises.",
        "openAria": "Open Recipes help",
        "safetyNote": "Some Recipe tests execute real actions and Alarm Scheduler tests can change alarm state. Read the test section before using Test.",
        "snapshot": {
          "alarmSchedules": "Enabled alarm schedules",
          "smartArm": "Enabled Smart Arm rules",
          "reactions": "Enabled reactions",
          "actionSchedules": "Enabled action schedules",
          "vacationSchedules": "Enabled vacation schedules",
          "current": "Current view"
        },
        "snapshotTabs": {
          "alarm_scheduler": "Alarm Scheduler",
          "smart_arm": "Smart Arm Triggers",
          "reactions": "Alarm Reactions",
          "action_schedules": "Action Schedules",
          "vacation_schedules": "Vacation Schedules",
          "tags": "Tags"
        },
        "related": {
          "alarmScheduler": "Open Alarm Scheduler",
          "smartArm": "Open Smart Arm Triggers",
          "phoneDeparture": "Open Phone Departure setup",
          "alarmReactions": "Open Alarm Reactions",
          "actionSchedules": "Open Action Schedules",
          "vacationSchedules": "Open Vacation Schedules",
          "modes": "Open Modes",
          "sensors": "Open Sensors",
          "notificationHistory": "Open Notification History",
          "alarmHistory": "Open Alarm History",
          "tags": "Open Tags"
        },
        "sections": {
          "overview": {
            "title": "1. What Recipes do",
            "body": "Recipes provide common alarm-focused orchestration without requiring a separate Home Assistant automation for every routine.",
            "bullet1": "Alarm Scheduler requests an arm or optional disarm action at a configured time.",
            "bullet2": "Smart Arm Triggers request arming after a sensor or presence rule passes its safeguards.",
            "bullet3": "Alarm Reactions run actions when selected alarm lifecycle states occur.",
            "bullet4": "Action and Vacation Schedules run registered Home Assistant actions or safe compatibility events."
          },
          "haAutomations": {
            "title": "2. Recipes and Home Assistant automations",
            "body": "Recipes are maintained shortcuts for common alarm routines. They do not replace Home Assistant automations.",
            "bullet1": "Use Recipes when the visible fields describe the whole routine.",
            "bullet2": "Use Home Assistant automations for complex branching, templates, numeric thresholds, retries, long action chains, or integrations not represented here.",
            "warning": "Avoid running the same routine in both systems unless duplicate execution is intentional."
          },
          "actions": {
            "title": "3. Action types and safety",
            "body": "Recipe actions can control a registered Home Assistant target, call a supported service, activate a scene or script, or emit a custom event.",
            "bullet1": "Prefer registered targets because RUBISE can validate and describe them clearly.",
            "bullet2": "Manual entity IDs are for targets that are not listed and must match Home Assistant exactly.",
            "bullet3": "Custom event data must be valid JSON and should contain no PINs, tokens, or credentials.",
            "warning": "A manual action test may switch a real device, run a script, or emit a real event."
          },
          "scheduleConcepts": {
            "title": "4. Schedule concepts",
            "body": "Schedules use Home Assistant local time. Stored times stay in 24-hour form even when the panel displays a 12-hour clock.",
            "bullet1": "Enabled and weekday settings must both permit a run.",
            "bullet2": "An overnight range starts on the selected day and ends the following morning.",
            "bullet3": "Mode limits are checked at execution time.",
            "bullet4": "Missed runs during a restart or outage are not replayed automatically.",
            "warning": "Check Home Assistant's timezone before relying on unattended schedules."
          },
          "alarmScheduler": {
            "title": "5. Alarm Scheduler",
            "body": "Alarm Scheduler sends Arm Home, Away, Night, Vacation, Custom Bypass, or an explicitly allowed Disarm request through the normal alarm pipeline.",
            "bullet1": "Name, enabled state, action, time, weekdays, PIN policy, cooldown, and optional success actions define each entry.",
            "bullet2": "Scheduled disarm is deliberately opt-in because it reduces security.",
            "bullet3": "Normal mode availability, sensor checks, authorization, and current-state guards still apply.",
            "warning": "Testing an Alarm Scheduler entry can arm or disarm the real alarm."
          },
          "smartArm": {
            "title": "6. Smart Arm Triggers",
            "body": "Smart Arm observes a configured managed sensor and can request one arm mode after its trigger, delay, schedule, PIN policy, conditions, and cooldown pass.",
            "bullet1": "Templates are starting points; review every generated field.",
            "bullet2": "Smart Arm is arm-only and never disarms.",
            "bullet3": "A pending delay is cancelled when the rule no longer qualifies.",
            "bullet4": "The test evaluator is a dry run and reports whether the rule would request arming.",
            "warning": "Use stable intentional sources, not sensors that commonly flap or activate accidentally."
          },
          "phoneDeparture": {
            "title": "7. Phone Departure Arming",
            "body": "Phone Departure profiles use Home Assistant person or device-tracker state as the authority for Home and Away transitions.",
            "bullet1": "Profiles can monitor, send a Quick Arm prompt, or request automatic arming after a grace period.",
            "bullet2": "Notification routing, freshness, Home zone readiness, and Do Not Arm conditions must pass.",
            "bullet3": "The live map is diagnostic only and never decides whether the alarm may arm.",
            "bullet4": "Phone Departure never disarms and cannot change an alarm that is already armed, pending, arming, triggered, unknown, or unavailable.",
            "warning": "Companion location refresh is best effort. Stale or unavailable presence data blocks safely."
          },
          "alarmReactions": {
            "title": "8. Alarm Reactions",
            "body": "Alarm Reactions run their action list when the alarm enters one of the selected lifecycle states, including armed, disarmed, triggered, pending, or configured SOS states.",
            "bullet1": "The label explains the routine; selected state chips define when it runs.",
            "bullet2": "Actions run in order through the shared action executor.",
            "bullet3": "A reaction does not directly mutate alarm state unless its configured action explicitly calls an alarm service.",
            "warning": "Prevent loops when a reaction action can produce another selected lifecycle event."
          },
          "actionSchedules": {
            "title": "9. Action Schedules",
            "body": "Action Schedules run a start action list at a fixed time and may run end actions at the end of a time range.",
            "bullet1": "Name, enabled state, weekdays, start and end time, and optional alarm-mode limit control eligibility.",
            "bullet2": "Overnight end actions run on the following day.",
            "bullet3": "Only configured end actions run; RUBISE does not infer how to reverse every service call.",
            "warning": "Test executes the configured actions against real Home Assistant targets."
          },
          "vacationSchedules": {
            "title": "10. Vacation Schedules",
            "body": "Vacation Schedules provide date-like recurring windows for routines that should run only during selected days and times.",
            "bullet1": "Manual On is a deliberate override and is separate from the calculated schedule window.",
            "bullet2": "Only Vacation mode can be required when the routine must not run in other alarm modes.",
            "bullet3": "Start and end actions remain explicit, including across overnight windows.",
            "warning": "Disable or clear Manual On after a temporary override is no longer needed."
          },
          "tests": {
            "title": "11. Test and manual-run behavior",
            "body": "Test does not mean the same thing in every Recipes area.",
            "bullet1": "Smart Arm rule testing and Phone Departure readiness or simulation are dry runs and do not arm.",
            "bullet2": "Alarm Scheduler testing follows the normal alarm pipeline and can change alarm state.",
            "bullet3": "Alarm Reaction, Action Schedule, and Vacation Schedule tests execute real configured actions.",
            "warning": "Before testing, identify every target and make sure sirens, locks, doors, lighting, and household members are prepared."
          },
          "statusResults": {
            "title": "12. Statuses and results",
            "body": "Recipe rows show saved enablement and runtime facts such as next run, last run, last result, pending delay, ready, blocked, skipped, or disabled.",
            "bullet1": "Disabled means the saved rule remains available but cannot run.",
            "bullet2": "Blocked or skipped explains why no requested action was applied.",
            "bullet3": "A successful action result means the configured pipeline accepted the request; inspect the target's Home Assistant state for its final condition.",
            "bullet4": "Use Alarm and Notification History for related lifecycle and delivery evidence."
          },
          "examples": {
            "title": "13. Practical examples",
            "body": "Start with one narrow routine, verify it, and only then add more conditions or recipients.",
            "bullet1": "Arm Away every weekday evening with an Alarm Scheduler entry.",
            "bullet2": "Request Arm Away after a stable final-exit sensor closes using Smart Arm.",
            "bullet3": "Turn selected lights on when the alarm becomes Triggered using an Alarm Reaction.",
            "bullet4": "Run a lighting scene at sunset-like fixed times using an Action Schedule.",
            "bullet5": "Use a Vacation Schedule for occupied-look routines while Vacation mode is active."
          },
          "connections": {
            "title": "14. Connections to the rest of RUBISE",
            "body": "Recipes reuse existing Modes, Sensors, Users, Notifications, action targets, history, and the canonical alarm pipeline.",
            "bullet1": "Mode labels and availability come from Modes.",
            "bullet2": "Smart Arm sources come from managed Sensors and their current state.",
            "bullet3": "Phone Departure outcomes and prompts use configured notification devices and groups.",
            "bullet4": "Alarm History explains state transitions; Notification History explains send attempts and receipts."
          },
          "edgeCases": {
            "title": "15. Edge cases",
            "body": "Runtime checks are intentionally conservative when configuration or Home Assistant state changes unexpectedly.",
            "bullet1": "Deleted or unavailable entities block or fail their action instead of being guessed.",
            "bullet2": "Overlapping schedules can both execute unless their mode limits or times prevent it.",
            "bullet3": "Restarts do not replay missed time callbacks.",
            "bullet4": "The global arm guard rejects every arm request unless the current alarm state is Disarmed.",
            "bullet5": "Duplicate callbacks are protected where possible, but independent recipes remain independent."
          },
          "safeTesting": {
            "title": "16. Safe testing workflow",
            "body": "Test new routines in a controlled window with one observable target before enabling unattended execution.",
            "bullet1": "Keep the recipe disabled while checking fields and targets.",
            "bullet2": "Use dry-run tests where available and read every blocker.",
            "bullet3": "For real-action tests, choose a harmless target and watch Home Assistant state and logs.",
            "bullet4": "Verify overnight timing, timezone, mode limits, and restart behavior.",
            "bullet5": "Enable the final recipe only after its result and history are understandable."
          },
          "troubleshooting": {
            "title": "17. Troubleshooting",
            "body": "When a recipe does not run, trace its saved enablement, schedule or trigger, runtime safeguards, target resolution, and last result in that order.",
            "bullet1": "No next run: check enabled state, weekdays, time, and scheduler status.",
            "bullet2": "Blocked arm: check current alarm state, mode availability, PIN policy, sensors, and conditions.",
            "bullet3": "Action failed: confirm the target still exists and the service or event data is valid.",
            "bullet4": "Wrong local time: check Home Assistant timezone and the panel clock display setting.",
            "bullet5": "Duplicate action: look for overlapping Recipes and Home Assistant automations."
          },
          "limits": {
            "title": "18. Limits and advanced guidance",
            "body": "Recipes favor visible, predictable routines over a general-purpose automation language.",
            "bullet1": "They do not provide arbitrary templates, loops, branching graphs, or guaranteed retries.",
            "bullet2": "They do not replay missed schedules after downtime.",
            "bullet3": "They do not infer ownership, reverse actions, or bypass alarm authorization and safety checks.",
            "bullet4": "Move advanced logic to Home Assistant automations and keep one clear owner for each routine."
          },
          "tags": {
            "title": "19. Tags",
            "body": "A tag is a sticker or printed code that arms, disarms or runs actions when someone scans it with a phone or an Alarm Panel.",
            "bullet1": "A tag never proves who scanned it. Arming and disarming still need a PIN, a personal tag or the person's own phone.",
            "bullet2": "On an Alarm Panel, choose for each tag whether anyone can run its actions or the panel asks who it is first.",
            "bullet3": "If the alarm refuses the request, the tag's other actions don't run.",
            "bullet4": "If a tag is lost, replace it here. The old sticker or label stops working when you save.",
            "warning": "Anyone who sees a printed code can copy it. For locks, garage doors and gates, let the panel ask who it is."
          }
        }
      },
      "zones": {
        "title": "Zones help",
        "intro": "Organize managed sensors into named protection groups and understand how zone changes affect armed modes.",
        "safetyNote": "Zones organize alarm decisions; they do not replace sensor enablement, mode exclusions, or per-mode timing.",
        "modeReviewWarning": "Important: after any zone membership, rename, or deletion change, review every enabled mode. New or unassigned zone policy may be active by default, and deleted-zone timing references can remain in saved mode data until the mode is updated.",
        "snapshot": {
          "named": "Named zones",
          "empty": "Empty zones",
          "assigned": "Assigned sensors",
          "unassigned": "Unassigned sensors"
        },
        "sections": {
          "overview": {
            "title": "What zones do",
            "body": "A zone groups managed alarm sensors so each mode can enable the group and apply one timing policy. A sensor can belong to more than one named zone.",
            "body2": "Zone names are for people; RUBISE keeps a stable internal zone key when you rename an existing zone.",
            "bullet1": "Use zones that match protection behavior, such as Entrance, Perimeter, Interior, or a floor or area.",
            "bullet2": "A zone can be empty while devices are being planned or replaced.",
            "bullet3": "Sensor Alerts and alert-only sources are separate from normal zone trigger evaluation."
          },
          "unassigned": {
            "title": "Unassigned sensors",
            "body": "Unassigned is the calculated group of managed sensors that do not belong to any named zone. It is not a stored zone that can be renamed or deleted.",
            "bullet1": "Each mode can protect or ignore Unassigned independently.",
            "bullet2": "When a named zone is deleted, its sensors with no other zone become Unassigned automatically.",
            "bullet3": "New sensors remain Unassigned until you deliberately place them in a named zone.",
            "warning": "Do not assume an unassigned sensor is ignored. The default mode policy may protect Unassigned."
          },
          "membership": {
            "title": "Add, rename, move, and delete",
            "body": "Adding or editing a zone sets which sensors it contains. Selected sensors also stay in any other named zones they belong to.",
            "bullet1": "Renaming keeps the existing internal zone key and sensor membership.",
            "bullet2": "Moving a sensor changes which zone policy and per-zone delay apply to future events.",
            "bullet3": "Deleting removes the named zone. Sensors with no other zone become Unassigned.",
            "bullet4": "Deleting a zone does not delete its sensors or their activity history.",
            "warning": "Current deletion does not automatically rewrite every saved mode delay reference. Review and save affected modes after deletion."
          },
          "modeImpact": {
            "title": "How zone changes affect modes",
            "body": "Modes store active-zone choices and optional delays by stable zone key. Changing membership can therefore change protection without changing the mode card itself.",
            "bullet1": "A sensor moved to another zone immediately follows the destination zone's mode policy.",
            "bullet2": "A newly created zone without an explicit older mode setting is treated as active.",
            "bullet3": "A renamed zone keeps its policy because the internal key is unchanged.",
            "bullet4": "A deleted zone disappears from the Zones UI; its sensors with no other zone follow Unassigned policy.",
            "example": "Example: moving an interior motion sensor into Entrance can give it an entry delay in Away mode if Entrance has a delayed override."
          },
          "behavior": {
            "title": "Always on and two-sensor confirmation",
            "body": "Each zone has two optional behaviors under Zone behavior in the zone dialog.",
            "bullet1": "Always on (24-hour): the zone's sensors trigger the alarm at once in every state, including Disarmed and during exit or entry delays. No mode, exception or open-sensor bypass can silence them.",
            "bullet2": "Use Always on for gas, water or tamper sensors that must sound the siren. Without it, these sensors only send their Sensor Alert while the alarm is disarmed.",
            "bullet3": "Needs a second sensor: a single trip does not trigger. A different sensor in the same zone must also trip within the window (10 to 600 seconds). An unconfirmed trip is only recorded in history.",
            "bullet4": "Confirmation needs at least two sensors and cannot be combined with Always on. A sensor that is also in a zone without confirmation still triggers on its own.",
            "warning": "An Always on zone goes off day and night, including while you are home and disarmed. A single door contact in a confirmation zone never triggers the alarm by itself."
          },
          "examples": {
            "title": "Practical layouts and edge cases",
            "body": "Prefer a small number of behavior-focused zones over many rooms with identical policies.",
            "bullet1": "Entrance: doors used for normal arrival, often with an entry delay.",
            "bullet2": "Perimeter: windows and exterior openings that may trigger instantly.",
            "bullet3": "Interior: motion sensors commonly active while Away and inactive while Home.",
            "bullet4": "Unassigned: temporary holding area that must still be reviewed in every mode.",
            "example": "If one window needs different behavior from the rest of Perimeter, use a mode sensor exclusion or a distinct zone only when the difference is intentional and maintained."
          },
          "testing": {
            "title": "Test zone changes safely",
            "body": "After editing zones, verify the resulting policy from both the Zones and Modes pages before arming normally.",
            "bullet1": "Expand each zone and confirm it contains the sensors you expect.",
            "bullet2": "Check the Unassigned list for sensors moved by a deletion or incomplete edit.",
            "bullet3": "Open every enabled mode and confirm active zones and per-zone delays.",
            "bullet4": "Arm a controlled test mode and activate one representative sensor per changed zone.",
            "bullet5": "Confirm the expected entry delay or instant trigger, then disarm using an authorized credential."
          },
          "troubleshooting": {
            "title": "Troubleshooting",
            "body": "When a sensor appears in the wrong policy, start with its managed sensor ID, review every normal zone containing it, and then check which of those zones are active in the mode.",
            "bullet1": "Sensor missing: confirm it exists and is enabled in Sensors before assigning it.",
            "bullet2": "Sensor appears in several policies: review all of its normal-zone memberships and the active zones in the current mode.",
            "bullet3": "Deleted zone still affects a mode summary: open and save the mode to remove or replace stale timing references.",
            "bullet4": "Sensor triggers while thought unprotected: inspect the destination zone or Unassigned policy and mode exclusions.",
            "bullet5": "Duplicate-looking names: compare managed sensor IDs in Sensors before changing membership."
          }
        }
      }
    },
    "severity": {
      "info": "Info",
      "warning": "Warning",
      "critical": "Critical",
      "emergency": "Emergency"
    },
    "common": {
      "actions": "Actions",
      "add": "Add",
      "adding": "Adding...",
      "advancedMode": "Advanced mode",
      "alarm": "Alarm",
      "all": "All",
      "apply": "Apply",
      "available": "available",
      "bindings": "binding(s)",
      "cancel": "Cancel",
      "close": "Close",
      "help": "Help",
      "change": "Change",
      "clear": "Clear",
      "confirm": "Confirm",
      "conflict": "Settings changed elsewhere. Refresh and review before saving.",
      "continue": "Continue",
      "copy": "Copy",
      "copied": "copied",
      "delete": "Delete",
      "deleteConfirm": "Delete {{name}}?",
      "disable": "Disable",
      "diagnostics": "Diagnostics",
      "disabled": "disabled",
      "duplicate": "Duplicate",
      "edit": "Edit",
      "enable": "Enable",
      "enabled": "enabled",
      "error": "Error",
      "export": "Export",
      "import": "Import",
      "inactive": "Inactive",
      "active": "Active",
      "id": "ID",
      "language": "Language",
      "loading": "Loading",
      "managed": "Managed",
      "no": "No",
      "never": "never",
      "none": "None",
      "refresh": "Refresh",
      "print": "Print",
      "reload": "Reload",
      "remove": "Remove",
      "replace": "Replace",
      "retry": "Retry",
      "reset": "Reset",
      "resetStats": "Reset stats",
      "save": "Save",
      "saved": "Saved",
      "saving": "Saving...",
      "search": "Search",
      "settings": "Settings",
      "showAll": "Show all ({{count}})",
      "showLess": "Show less",
      "unavailable": "unavailable",
      "unknown": "Unknown",
      "unsaved": "Unsaved",
      "validate": "Validate",
      "yes": "Yes",
      "states": {
        "disarmed": "Disarmed",
        "armed_home": "Armed home",
        "armed_away": "Armed away",
        "armed_night": "Armed night",
        "armed_vacation": "Armed vacation",
        "armed_custom_bypass": "Armed custom bypass",
        "arming_home": "Arming home",
        "arming_away": "Arming away",
        "arming": "Arming",
        "pending": "Pending",
        "triggered": "Triggered",
        "sos_triggered": "SOS / Duress triggered",
        "sos_cleared": "SOS / Duress cleared"
      },
      "enabledLabel": "Enabled",
      "disabledLabel": "Disabled",
      "typeToConfirm": "Type the phrase to confirm",
      "ok": "OK",
      "hide": "Hide"
    },
    "settingsSave": {
      "saved": "Saved",
      "unsaved": "{{count}} unsaved change(s)",
      "saving": "Saving...",
      "discard": "Discard",
      "retry": "Retry",
      "failed": "Save failed",
      "failedWithReason": "Save failed: {{reason}}",
      "configLockRequired": "Unlock required",
      "conflict": "Settings changed elsewhere. Refresh and review before saving.",
      "partialFailure": "Some settings could not be saved.",
      "reloaded": "Settings saved and refreshed.",
      "noPendingChanges": "No pending changes",
      "discardConfirm": "Discard {{count}} unsaved change(s)?",
      "leaveConfirm": "Some changes are not confirmed as saved yet. Leave anyway?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Activity and History",
        "description": "Compress repeated PIR or motion bursts into one readable activity session in Overview, History, and the Smart Alarm Card. Raw RF Bridge diagnostics and alarm trigger evaluation are unchanged.",
        "enabled": {
          "label": "Compress repeated motion activity",
          "description": "When enabled, repeated motion events from the same sensor are shown as one short session instead of many duplicate rows."
        },
        "viewMode": {
          "label": "Default activity view",
          "description": "Grouped view keeps normal history readable. Raw view is still available through the activity API with view=raw."
        }
      },
      "viewModes": {
        "grouped": "Grouped sessions",
        "raw": "Raw events"
      },
      "defaults": {
        "title": "Default grouping policy",
        "description": "These timings are used by every activity type set to use the default policy."
      },
      "overrides": {
        "title": "Sensor type policies",
        "description": "Choose which activity types are grouped. Open a row only when that type needs custom timing.",
        "effectiveTiming": "{{gap}}s gap · {{max}}s max"
      },
      "status": {
        "enabled": "Enabled",
        "disabled": "Disabled",
        "default": "Uses default",
        "custom": "Custom timing"
      },
      "override": {
        "edit": "Edit",
        "close": "Close",
        "done": "Done",
        "reset": "Reset to default",
        "policy": "Policy",
        "defaultDescription": "This type uses the global default: {{gap}}s before a new session and {{max}}s maximum session duration.",
        "disabledDescription": "This activity type stays exact and is not grouped.",
        "modes": {
          "default": "Use default",
          "custom": "Custom",
          "disabled": "Disabled"
        }
      },
      "types": {
        "pir": "PIR motion",
        "motion": "Motion",
        "door": "Door",
        "contact": "Contact",
        "window": "Window",
        "generic": "Generic activity"
      },
      "typeHelp": {
        "pir": "Enabled by default for common PIR bursts.",
        "motion": "Enabled by default for motion-style events.",
        "door": "Disabled by default so open/close history stays exact.",
        "contact": "Disabled by default so contact transitions stay exact.",
        "window": "Disabled by default so window open/close history stays exact.",
        "generic": "Disabled by default for unknown or mixed activity."
      },
      "fields": {
        "gapSeconds": "Start new session after",
        "gapSecondsHelp": "If the same sensor reports again after this many seconds, show it as a new activity row.",
        "maxSessionSeconds": "Maximum grouped session",
        "maxSessionSecondsHelp": "Longest time one compressed session can cover before later events start a new session."
      },
      "sensor": {
        "title": "Activity coalescing",
        "description": "Override activity grouping for this sensor only. Alarm triggering still uses the first event immediately.",
        "modes": {
          "default": "Use system default",
          "enabled": "Always group this sensor",
          "disabled": "Never group this sensor"
        }
      },
      "card": {
        "repeatCount": "{{count}} events",
        "repeatCount_one": "{{count}} event"
      },
      "history": {
        "session": "Activity session",
        "sessionSummary": "{{count}} raw event(s) over {{seconds}}s",
        "started": "Started",
        "ended": "Ended"
      }
    },
    "errors": {
      "unexpected": "An unexpected error occurred",
      "loadConfig": "Failed to load configuration",
      "panelSectionFailed": "Panel section failed to load",
      "sectionFailedToLoad": "Panel section failed to load",
      "sectionFailedToRender": "Panel section failed to render",
      "configReloadFailed": "Configuration reload failed",
      "retry": "Retry",
      "reloadPanel": "Reload panel",
      "resumeRecovered": "Panel recovered after browser resume",
      "activeTabUnavailable": "The active section is no longer available",
      "saveFailed": "Save failed",
      "adminPinRequired": "Admin PIN required for this change",
      "reloadFailed": "Reload failed",
      "actionFailed": "Action failed",
      "adminPinTitle": "Confirm with admin PIN",
      "admin_pin_required": "Admin PIN required for this change",
      "transitionRecovered": {
        "title": "Alarm transition recovered",
        "message": "The previous arming operation did not complete and the alarm was returned to Disarmed."
      },
      "adminPinNotEntered": "Not saved. This change needs an admin PIN.",
      "adminPinWrong": "Not saved. That admin PIN is wrong.",
      "door_side_unknown": "RUBISE didn't hear the door clearly. Open or close it once, then answer again.",
      "integrated_rf_bridge_disabled": "RF Bridge is off. Turn it on in RF Bridge Settings.",
      "notifications_disabled": "Notifications are turned off. Turn them on in Notifications.",
      "notification_device_disabled": "This device doesn't receive RUBISE alerts yet. Enable it first.",
      "no_enabled_notification_targets": "No device is enabled for notifications yet.",
      "pin_already_in_use": "This PIN is already in use. Choose a different one.",
      "invalid_pin_format": "A PIN has 4 to 10 digits."
    },
    "overview": {
      "currentState": "Current state",
      "armDisarm": "Arm / Disarm",
      "dashboards": "Dashboard",
      "enterPin": "Enter PIN",
      "pinRequired": "PIN required",
      "submit": "Submit",
      "cancelAction": "Cancel",
      "noActiveZones": "No active zones",
      "sensorsOnline": "Sensors online",
      "zonesCovered": "Zones covered",
      "recentActivity": "Recent activity",
      "hero": {
        "title": "Current Alarm Status",
        "description": "Overview is a health and navigation dashboard. Use the Smart Alarm Card for arm/disarm controls.",
        "ready": "Ready",
        "protected": "Protected",
        "pending": "Arming or waiting",
        "triggered": "Alarm triggered",
        "triggeredBy": "Triggered by {{sensor}}",
        "exitDelay": "Exit delay: {{seconds}}s",
        "entryDelay": "Entry delay: {{seconds}}s",
        "waiting": "Waiting for update",
        "lastActivity": "Last activity: {{sensor}} · {{time}}",
        "noActivity": "No recent sensor activity"
      },
      "actions": {
        "openAlarmCard": "Open Alarm Card",
        "openHistory": "Open History",
        "enableHistory": "Enable History",
        "openNotifications": "Open Notifications",
        "openSensors": "Open Sensors",
        "openSensorAlerts": "Open Sensor Alerts",
        "openSystem": "Open System",
        "openUsers": "Open Users",
        "openRecipes": "Open Recipes",
        "openRfBridge": "Open RF Bridge",
        "openEspHome": "Open ESPHome Manager"
      },
      "tones": {
        "ok": "OK",
        "info": "Info",
        "warn": "Needs attention",
        "critical": "Critical",
        "neutral": "Status"
      },
      "health": {
        "title": "System Health",
        "description": "Compact status cards for the main RUBISE Home Alarm subsystems.",
        "notifications": {
          "title": "Notification targets",
          "ok": "All enabled targets reachable",
          "unavailable": "{{count}} target(s) unavailable",
          "disabled": "Notifications disabled"
        },
        "sensors": {
          "title": "Sensor summary",
          "ok": "No active sensors reported",
          "active": "{{count}} active sensor(s)"
        },
        "system": {
          "title": "System setup",
          "ok": "Core setup looks ready",
          "historyOff": "History panel disabled"
        },
        "automation": {
          "title": "Automation summary",
          "summary": "{{reactions}} reactions · {{schedules}} schedules",
          "invalid": "{{count}} invalid schedule(s)"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "Runtime active",
          "enabled": "Enabled, waiting for activity",
          "disabled": "Integrated RF Bridge disabled"
        },
        "esphome": {
          "title": "ESPHome Manager",
          "summary": "{{count}} managed device(s)",
          "empty": "No managed devices"
        }
      },
      "metrics": {
        "enabled": "Enabled",
        "available": "Available",
        "unavailable": "Unavailable",
        "total": "Total",
        "managed": "Managed",
        "known": "Known",
        "alerts": "Alerts",
        "alertRules": "Alert rules",
        "armModes": "Arm modes",
        "visibleZones": "Visible zones",
        "admins": "Admins",
        "users": "Users",
        "otherUsers": "Other users",
        "alarmActions": "Alarm actions",
        "inputAdapters": "Input adapters",
        "schedules": "Schedules",
        "targets": "Targets",
        "reactions": "Reactions",
        "actionSchedules": "Action schedules",
        "vacationSchedules": "Vacation schedules",
        "alarmSchedules": "Alarm schedules",
        "paired": "Paired",
        "warnings": "Warnings",
        "bursts": "Bursts",
        "runtime": "Runtime",
        "devices": "Devices",
        "panels": "Panels"
      },
      "attention": {
        "title": "Needs Attention",
        "description": "Actionable items with a clear reason and impact.",
        "dismiss": "Dismiss",
        "dismissAria": "Dismiss {{title}}",
        "showDismissed": "Show dismissed ({{count}})",
        "dismissedDescription": "Current notices are dismissed. They will return if the related health state changes.",
        "labels": {
          "reason": "Reason:",
          "impact": "Why it matters:"
        },
        "notificationsDisabled": {
          "title": "Notifications are disabled",
          "description": "RUBISE is configured not to send notification deliveries.",
          "reason": "The global Notifications switch is off.",
          "impact": "Alarm, SOS, and Sensor Alert events may still be recorded, but nobody will be notified through configured targets."
        },
        "noNotificationTargets": {
          "title": "No notification targets configured",
          "description": "There is no destination for alert delivery.",
          "reason": "No mobile app, notify service, or custom event target is configured.",
          "impact": "Even if notifications are enabled, RUBISE has nowhere to send alarm or sensor-alert messages."
        },
        "notificationRuleNoRecipients": {
          "title": "\"{{rule}}\" notifies nobody",
          "description": "This notification is on, but none of its groups has an enabled phone or target.",
          "reason": "Every group on this rule is empty, or its devices are disabled or not assigned to an admin.",
          "impact": "When this happens, RUBISE records it but nobody receives a notification. Add a device to the group or choose another group."
        },
        "notificationUnavailable": {
          "title": "{{count}} notification target(s) unavailable",
          "description": "One or more enabled notification targets currently cannot be reached.",
          "reason": "{{count}} enabled target(s) are reporting unavailable or missing availability.",
          "impact": "Important alarm or sensor-alert notifications may not reach every intended device or service."
        },
        "noManagedSensors": {
          "title": "No managed alarm sensors",
          "description": "The alarm has no managed sensor inventory to evaluate.",
          "reason": "No RUBISE managed sensors are configured.",
          "impact": "Zones and alarm modes cannot protect the home until sensors are added and assigned."
        },
        "activeSensors": {
          "title": "{{count}} active sensor(s)",
          "description": "Sensors are active while the alarm state makes them relevant.",
          "reason": "The alarm is armed, arming, pending, or triggered and {{count}} sensor(s) are active.",
          "impact": "Open or active sensors may affect readiness, entry/exit delay, or the current trigger context."
        },
        "sensorAlertsDisabled": {
          "title": "Sensor Alerts configured but disabled",
          "description": "Silent presence alerts are configured but will not fire.",
          "reason": "{{count}} Sensor Alert rule(s) exist while the Sensor Alerts feature is disabled.",
          "impact": "The main alarm is unchanged, but those notification-only rules will not notify when matching sensors or zones become active."
        },
        "historyDisabled": {
          "title": "History panel disabled",
          "description": "The detailed native History panel is not registered.",
          "reason": "The Alarm History panel setting is off.",
          "impact": "Overview can still show a short recent activity summary, but detailed timelines, replay, heatmaps, and exports are unavailable from the sidebar."
        },
        "noAdmins": {
          "title": "No admin users configured",
          "description": "No RUBISE user currently has the admin role.",
          "reason": "The Users list has zero admin-role users.",
          "impact": "Management and recovery workflows can become unclear because admin-gated actions need an admin account."
        },
        "invalidSchedules": {
          "title": "{{count}} invalid schedule(s)",
          "description": "Some Recipes schedules could not be registered by the scheduler.",
          "reason": "{{count}} schedule(s) have invalid time, day, action, or safety configuration.",
          "impact": "Those schedules will not run until their configuration is corrected."
        },
        "noNextRun": {
          "title": "{{count}} schedule(s) have no next run",
          "description": "Some enabled schedules are not currently projected to run again.",
          "reason": "{{count}} schedule(s) are enabled but have no future run time.",
          "impact": "The schedule may be intentionally out of scope, or it may need its days, time, actions, or mode limits adjusted."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge disabled with paired sensors",
          "description": "Paired RF sensors exist, but the integrated RF Bridge runtime is off.",
          "reason": "The RF Bridge has paired sensors stored while integrated RF ingestion is disabled.",
          "impact": "Stored RF sensor definitions remain, but live RF activity will not be processed through the integrated bridge."
        },
        "rfWarnings": {
          "title": "{{count}} RF Bridge warning(s)",
          "description": "RF Bridge diagnostics found warning groups that may need review.",
          "reason": "{{count}} RF Bridge warning group(s) are currently reported.",
          "impact": "Some RF sensors may have mapping, recognition, suppression, or triggerability concerns."
        },
        "esphomeWarnings": {
          "title": "{{count}} ESPHome warning(s)",
          "description": "ESPHome Manager has generated or device-level warnings.",
          "reason": "{{count}} ESPHome warning(s) are currently reported.",
          "impact": "Generated panels or managed modules may still work, but their configuration should be reviewed before relying on them."
        }
      },
      "registry": {
        "description": "Current operational health from shared backend checks. Healthy optional systems stay compact.",
        "openConfiguration": "Review configuration",
        "healthySystems": "Healthy systems ({{count}})",
        "details": "Details ({{count}})",
        "noConfigured": "No configured systems",
        "loading": "System health is loading.",
        "states": {
          "healthy": "OK",
          "informational": "Info",
          "degraded": "Needs attention",
          "critical": "Critical",
          "unknown": "Unknown",
          "disabled": "Disabled",
          "not_configured": "Not configured"
        },
        "categories": {
          "core_protection": "Core protection",
          "communications": "Communications",
          "automation": "Automation",
          "integrity": "Integrity and maintenance"
        },
        "providers": {
          "alarm_runtime": "Alarm runtime",
          "protection_coverage": "Protection coverage",
          "sensors": "Sensors",
          "cameras": "Cameras",
          "credentials_access": "Credentials and access",
          "notifications": "Notification delivery",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "Recipes and schedules",
          "sensor_alerts": "Sensor Alerts",
          "storage": "Storage health",
          "backup_recovery": "Backup and recovery",
          "sos_duress": "SOS / Duress",
          "phone_departure": "Phone Departure",
          "capability_registry": "Alarm actions",
          "configuration_sync": "Configuration sync",
          "history_retention": "History retention",
          "guided_test": "Guided alarm test"
        },
        "summary": {
          "access": "{{users}} users; {{admins}} administrators",
          "sos": "SOS incident active: {{active}}",
          "phoneDeparture": "{{rules}} Smart Arm rules; {{profiles}} location profiles",
          "capabilities": "{{targets}} registered targets; {{unavailable}} unavailable",
          "sync": "Configuration revision {{revision}} is synchronized",
          "history": "History retention: {{days}} days",
          "guidedTest": "Guided test status: {{status}}",
          "alarmRuntime": "Current state: {{state}}",
          "protection": "{{modes}} enabled modes protect {{sensors}} sensors",
          "sensors": "{{enabled}} enabled; {{unavailable}} unavailable",
          "cameras": "{{enabled}} camera detections in use; {{unavailable}} unavailable",
          "notifications": "{{available}} of {{eligible}} enabled targets are reachable",
          "mqtt": "{{subscriptions}} active subscriptions",
          "rfBridge": "{{paired}} paired sensors; runtime active: {{runtime}}",
          "esphome": "{{enabled}} enabled devices; {{unavailable}} unavailable; {{unknown}} awaiting live status",
          "recipes": "{{active}} active automations; {{invalid}} invalid",
          "sensorAlerts": "{{rules}} rules; {{suspended}} suspended",
          "storage": "Canonical storage writes are monitored",
          "backup": "{{snapshots}} recovery snapshots available",
          "checkFailed": "This health check could not complete",
          "unknown": "Health is currently unknown",
          "sosClear": "No active SOS incident · delivery targets: {{targets}}",
          "sosActive": "SOS incident active · delivery targets: {{targets}}",
          "rfBridgeRunning": "Receiver running · paired sensors: {{paired}}",
          "rfBridgeStopped": "Receiver stopped · paired sensors: {{paired}}"
        },
        "metrics": {
          "needs_review": "Needs review",
          "active_incident": "Active incident",
          "delivery_targets": "Delivery targets",
          "profiles": "Profiles",
          "targets": "Targets",
          "revision": "Revision",
          "retention_days": "Retention days",
          "active_session": "Active session",
          "state": "State",
          "transition": "Transition",
          "enabled_modes": "Enabled modes",
          "protected_sensors": "Protected sensors",
          "zones": "Zones",
          "enabled": "Enabled",
          "unavailable": "Unavailable",
          "active": "Active",
          "users": "Users",
          "admins": "Admins",
          "reachable": "Reachable",
          "needs_attention": "Need attention",
          "unknown": "Unknown",
          "subscriptions": "Subscriptions",
          "available": "Available",
          "paired": "Paired",
          "runtime": "Runtime",
          "warnings": "Warnings",
          "invalid": "Invalid",
          "rules": "Rules",
          "suspended": "Suspended",
          "write_failures": "Write failures",
          "blocked": "Writes blocked",
          "recovery_snapshots": "Recovery snapshots",
          "history_pending": "History waiting to save",
          "oldest_unsaved_seconds": "Oldest unsaved change",
          "unmerged_bytes": "History not yet merged",
          "merge_failures": "Merge failures",
          "cleanup_backlog": "Cleanup backlog",
          "rf_pending": "RF learning waiting to save",
          "rf_unmerged_bytes": "RF learning not yet merged",
          "rf_commit_ms": "Last RF save time",
          "rf_cleanup_backlog": "RF cleanup backlog",
          "pending_mutation_estimated_bytes": "Unsaved changes size",
          "pending_mutation_count": "Unsaved changes",
          "capacity_warning": "Low disk space",
          "capacity_available": "Disk check working",
          "recovery_archive_bytes": "Recovery archive size"
        },
        "issues": {
          "guidedTest": {
            "title": "The latest guided test needs review",
            "description": "{{count}} test items failed or need administrator review.",
            "impact": "Protection should not be considered fully verified until those test items are resolved.",
            "description_one": "{{count}} test item failed or needs administrator review."
          },
          "alarmUnavailable": {
            "title": "Alarm runtime is unavailable",
            "description": "The primary alarm entity is not currently loaded.",
            "impact": "Alarm state and safety actions cannot be relied on until the runtime recovers."
          },
          "transition": {
            "title": "Alarm transition needs review",
            "description": "Transition diagnostics report an inconsistent or failed watchdog state.",
            "impact": "An entry or exit delay may not complete as expected."
          },
          "noModes": {
            "title": "No alarm modes are enabled",
            "description": "Protection cannot be armed because every alarm mode is disabled.",
            "impact": "The home has no usable armed protection mode."
          },
          "sensorsUnavailable": {
            "title": "{{count}} enabled sensors are unavailable",
            "description": "Configured protection sensors are missing or unavailable in Home Assistant.",
            "impact": "Affected areas may not report intrusion activity.",
            "title_one": "{{count}} enabled sensor is unavailable"
          },
          "cameraDetection": {
            "title": "{{count}} camera detection inputs are unavailable",
            "description": "A configured camera detection entity is missing or unavailable in Home Assistant.",
            "impact": "Affected camera alarm or alert channels cannot report new detections."
          },
          "notificationTarget": {
            "title": "A notification target needs attention",
            "description": "The enabled target is currently unavailable ({{reason}}).",
            "impact": "Alarm or SOS messages routed to this target may not arrive."
          },
          "mqtt": {
            "title": "MQTT is enabled but unavailable",
            "description": "The MQTT bridge cannot currently use Home Assistant's MQTT integration.",
            "impact": "Configured MQTT inputs and outputs may stop updating."
          },
          "rfRuntime": {
            "title": "RF Bridge runtime is inactive",
            "description": "The integrated RF Bridge is enabled but no runtime is active.",
            "impact": "Paired RF sensor activity may not reach the alarm."
          },
          "esphome": {
            "title": "{{name}} is unavailable",
            "description": "RUBISE can't confirm that this device works. A working device calls RUBISE at least once a minute, and no call has arrived lately. Home Assistant may still show it as available.",
            "impact": "This panel or module may not receive or send alarm updates."
          },
          "sensorAlerts": {
            "title": "Sensor Alert rules need manual repair",
            "description": "{{count}} rules lost notification dependencies that cannot be restored automatically.",
            "impact": "Those rules will not deliver alerts until their targets are reviewed.",
            "description_one": "{{count}} rule lost notification dependencies that cannot be restored automatically."
          },
          "sensorAlertsSuspended": {
            "title": "Sensor Alert rules are temporarily suspended",
            "description": "{{count}} rules are waiting for removed notification devices.",
            "impact": "Those rules remain safe but cannot deliver until an eligible route returns.",
            "description_one": "{{count}} rule is waiting for removed notification devices."
          },
          "storage": {
            "title": "Canonical storage writes are failing",
            "description": "RUBISE detected {{count}} consecutive storage write failures.",
            "impact": "Configuration changes may not survive a restart; review storage health immediately."
          },
          "backup": {
            "title": "Backup recovery failed",
            "description": "The latest restore journal reports a failed recovery or rollback.",
            "impact": "Configuration integrity must be reviewed before another restore."
          },
          "sos": {
            "title": "SOS has no notification route",
            "description": "An SOS or duress incident is active, but no enabled notification target is eligible.",
            "impact": "Emergency messages cannot be delivered until a notification route is restored."
          },
          "phoneDeparture": {
            "title": "Phone Departure profiles need review",
            "description": "{{count}} Smart Arm or location profile(s) have invalid dependencies.",
            "impact": "Departure-based arming may not run until those profiles are repaired."
          },
          "capabilities": {
            "title": "Alarm action targets need review",
            "description": "{{count}} enabled action target(s) are explicitly unavailable.",
            "impact": "Recipes or controls that use those targets may not complete."
          },
          "history": {
            "title": "History retention is invalid",
            "description": "Alarm History is enabled, but its retention period is not valid.",
            "impact": "History cleanup or retention cannot work predictably until the setting is corrected."
          },
          "checkFailed": {
            "title": "A system health check failed",
            "description": "One subsystem could not calculate its current health.",
            "impact": "Other health results remain valid, but this subsystem's state is unknown."
          },
          "noProtectingSensors": {
            "title": "No sensor protects your home",
            "description": "You have sensors, but no enabled arm mode uses any of them.",
            "impact": "Arming won't detect anything until a mode watches a zone with sensors in it."
          },
          "sensorAlertsNoPhone": {
            "description": "Alert rules with nobody to tell: {{count}}."
          },
          "esphomeFirmware": {
            "title": "{{name}} needs new firmware",
            "description": "The firmware on this device is too old for this version of RUBISE, so nothing it sends arrives. Open ESPHome Manager in the RUBISE panel, generate the device's file again and flash it.",
            "impact": "Until then, a keypad or reader can't arm or disarm, and a relay doesn't pass on its 433 MHz sensors."
          },
          "esphomeRfSensors": {
            "title": "433 MHz sensors may show an old state",
            "description": "No relay is confirmed to work, so RUBISE isn't hearing from your 433 MHz sensors ({{count}}). Each one keeps showing its last state.",
            "impact": "An open door can show as closed, and these sensors can't set off the alarm."
          }
        }
      },
      "activity": {
        "title": "Recent Activity",
        "description": "A lightweight view of recent sensor activity. Open History for the full event log.",
        "empty": "No recent activity is available yet.",
        "unknownTime": "Unknown time",
        "justNow": "just now",
        "minutesAgo": "{{count}} min ago",
        "hoursAgo": "{{count}} h ago"
      },
      "quickActions": {
        "title": "Quick Actions",
        "description": "Jump to the right setup or management area.",
        "sensors": "Sensors",
        "sensorAlerts": "Sensor Alerts",
        "notifications": "Notifications",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome Manager",
        "recipes": "Recipes",
        "alarmCard": "Alarm Card",
        "history": "History",
        "guidedTest": "Run guided alarm test"
      },
      "cards": {
        "companionTargets": "Companion notification targets",
        "cameras": "Managed cameras",
        "notificationTargets": "Notification Targets",
        "sensorSummary": "Sensor Summary",
        "systemSetup": "System Setup",
        "automationSummary": "Automation Summary"
      },
      "status": {
        "allTargetsReachable": "All enabled targets reachable",
        "noEnabledTargets": "No enabled notification targets",
        "noActiveSensorAlerts": "No active sensor alerts",
        "historyPanelEnabled": "History panel enabled",
        "historyPanelDisabled": "History panel disabled",
        "noAutomationRecipes": "No configured automation recipes",
        "moreUnavailable": "{{count}} more unavailable",
        "armModesEnabled": "{{count}} arm modes enabled",
        "usersGuests": "{{users}} users, {{guests}} guests",
        "reactionsSchedules": "{{reactions}} reactions, {{schedules}} schedules",
        "targetsCount": "{{count}} target(s)",
        "knownSensorsCount": "{{count}} known sensor(s)",
        "sensorAlertsCount": "{{count}} sensor alert(s)",
        "actionTargetsCount": "{{count}} action target(s)",
        "armModesEnabled_one": "{{count}} arm mode enabled"
      }
    },
    "setupWizard": {
      "title": "Guided Alarm Setup",
      "description": "Configure users, zones, modes, notification targets, RUBISE App phones, SOS, Devices/cameras, and a sensors map — with full tabs one click away.",
      "loading": "Loading setup status...",
      "exit": "Close",
      "back": "Back",
      "next": "Next",
      "skip": "Skip for now",
      "finish": "Finish setup review",
      "saved": "Saved. Guided Setup refreshed the readiness checks.",
      "notCompleted": "Setup wizard has not been completed yet.",
      "lastCompleted": "Last completed: {{time}}",
      "stepProgress": "Step {{current}} of {{total}}",
      "testResult": "{{status}} at {{time}}",
      "welcome": {
        "title": "Set up RUBISE Home Alarm without leaving the wizard",
        "description": "This assistant creates the essential users, zones, modes, notification targets, RUBISE App phone path, SOS / Duress review, history settings, Devices/cameras guidance, and a sensors orientation used by the rest of the panel.",
        "principle": "The wizard writes to the same configuration as the normal tabs. It stores only setup progress separately."
      },
      "overviewPrompt": {
        "title": "Finish guided alarm setup",
        "description": "A short wizard checks users, zones, arm modes, notifications, RUBISE App phones, SOS / Duress, history, Devices/cameras, and how sensors are added.",
        "start": "Start guided setup",
        "dismiss": "Dismiss"
      },
      "status": {
        "ready": "Ready",
        "warning": "Needs review",
        "missing": "Missing",
        "optional": "Optional",
        "skipped": "Skipped"
      },
      "readiness": {
        "ready": "Current configuration passes this check.",
        "warning": "This area is usable, but should be reviewed or tested.",
        "missing": "This required area still needs setup before you rely on the alarm.",
        "optional": "This step is optional for notification-only or manual setups.",
        "skipped": "You chose to skip this step for now."
      },
      "overall": {
        "ready": {
          "title": "Setup looks ready",
          "description": "The required alarm setup checks passed. Optional items can still be refined later."
        },
        "warning": {
          "title": "Setup is usable with review items",
          "description": "No required setup item is missing, but one or more areas should be tested or reviewed before relying on the system."
        },
        "missing": {
          "title": "Setup still needs required items",
          "description": "Complete the missing items before relying on RUBISE Home Alarm for protection."
        }
      },
      "steps": {
        "welcome": {
          "short": "Welcome",
          "title": "Welcome",
          "description": "Start with the essentials and keep advanced configuration one click away.",
          "helper": "Use this wizard for first-run setup. Open the full tabs whenever you need detailed tuning."
        },
        "users": {
          "short": "Users",
          "title": "Users and PINs",
          "description": "Make sure at least one enabled admin can manage and recover the alarm.",
          "helper": "Create an admin user with a PIN or supported credential. PIN values are written through the same secure user APIs as the Users tab."
        },
        "zones": {
          "short": "Zones",
          "title": "Alarm zones",
          "description": "Create the normal alarm areas that sensors belong to.",
          "helper": "Use zones for real alarm coverage. Alert-only and SOS-only areas stay separate from normal alarm triggering."
        },
        "sensors": {
          "short": "Sensors",
          "title": "Sensors",
          "description": "Review managed sensors and assign enabled sensors to normal alarm zones.",
          "helper": "Sensors are configured in the full Sensors tab so pairing, bindings, and review queues stay visible."
        },
        "modes": {
          "short": "Modes",
          "title": "Arm modes",
          "description": "Confirm Arm Home or Arm Away protects at least one normal zone.",
          "helper": "Review which zones participate in each arm mode. The wizard only checks readiness; it does not arm the alarm."
        },
        "notifications": {
          "short": "Targets",
          "title": "Notification targets",
          "description": "Configure at least one enabled notification device or group (Home Assistant notify services, HTML5, or other targets).",
          "helper": "Use this step for generic notify services and groups. RUBISE App phones are set up on the next step under Devices."
        },
        "mobile": {
          "short": "Phones",
          "title": "RUBISE App / mobile phones",
          "description": "Register companion phones so they become notification targets and can unlock secure phone actions later.",
          "helper": "Phones enroll under Devices → Notification Devices. This step does not configure cloud App Check."
        },
        "notification_test": {
          "short": "Test notify",
          "title": "Notification delivery test",
          "description": "Send a safe setup test notification to confirm delivery works.",
          "helper": "This sends a test message only. It does not trigger the alarm, SOS / Duress, Sensor Alerts, or recipes."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Duress",
          "description": "Review emergency PINs, silent duress, panic behavior, and notification targets.",
          "helper": "SOS / Duress is optional, but emergency behavior should be deliberate before anyone relies on it."
        },
        "history_card": {
          "short": "History/card",
          "title": "History and Smart Alarm Card",
          "description": "Confirm you have a clear day-to-day control surface and a way to review history.",
          "helper": "Overview is a health dashboard. The Smart Alarm Card is the control surface, and History is the detailed event log."
        },
        "devices": {
          "short": "Devices",
          "title": "Devices and cameras",
          "description": "Use the Devices hub for phones, cameras, alarm actions, event sources, and lifecycle tools.",
          "helper": "Cameras enrolled here create managed Camera Sensors that you later assign in Sensors or Zones."
        },
        "sensors_guide": {
          "short": "Sensors map",
          "title": "How sensors enter RUBISE",
          "description": "Sensors live in the Sensors tab. RF Bridge, MQTT Manager, ESPHome Manager, and Cameras each feed that registry differently.",
          "helper": "This step explains the map. It does not pair hardware or edit sensor records."
        },
        "review": {
          "short": "Review",
          "title": "Readiness review",
          "description": "Review the setup summary and finish the wizard.",
          "helper": "Completing the wizard stores a readiness snapshot for the UI. It does not change alarm state or behavior."
        }
      },
      "actions": {
        "openUsers": "Open Users",
        "openZones": "Open Zones",
        "openSensors": "Open Sensors",
        "openRfBridge": "Open RF Bridge",
        "openMqttManager": "Open MQTT Manager",
        "openEsphomeManager": "Open ESPHome Manager",
        "openDevices": "Open Devices",
        "openMobileDevices": "Open Devices (phones)",
        "openCameras": "Open Cameras",
        "openAlarmActions": "Open Alarm Actions",
        "openModes": "Open Modes",
        "openNotifications": "Open Notifications",
        "openSos": "Open SOS / Duress",
        "sendTestNotification": "Send test notification",
        "saveUser": "Save user",
        "updateUser": "Update user",
        "saveZone": "Save zone",
        "saveMode": "Save mode",
        "saveNotifyTarget": "Save target",
        "saveNotificationGroup": "Save group",
        "saveSos": "Save SOS / Duress basics",
        "saveHistoryCard": "Save history and card settings",
        "openRecipes": "Open Recipes",
        "openAlarmCard": "Open Alarm Card",
        "openHistory": "Open History",
        "openOverview": "Open Overview",
        "openTab": "Open tab",
        "markReviewed": "Mark reviewed"
      },
      "fields": {
        "testTarget": "Test target",
        "severity": "Test severity",
        "userToEdit": "User to edit",
        "createNewUser": "Create new user",
        "userName": "User name",
        "role": "Role",
        "userEnabled": "User enabled",
        "pin": "PIN",
        "confirmPin": "Confirm PIN",
        "adminPin": "Admin PIN",
        "zoneToEdit": "Zone to edit",
        "createNewZone": "Create new zone",
        "zoneName": "Zone name",
        "zoneSensors": "Sensors in this zone",
        "sensorToEdit": "Sensor to edit",
        "createNewSensor": "Create new sensor",
        "sensorSource": "Sensor source",
        "sensorId": "Sensor ID",
        "sensorIdHelper": "Use a stable lowercase ID such as entry_door.",
        "sensorName": "Sensor name",
        "sensorType": "Sensor type",
        "zone": "Zone",
        "noZone": "No zone yet",
        "recommendedHaSensor": "Recommended Home Assistant sensor",
        "chooseHaSensor": "Choose Home Assistant sensor",
        "entityId": "Entity ID",
        "mqttTopic": "MQTT topic",
        "mqttTopicHelper": "Use the per-sensor topic that publishes this sensor state.",
        "sensorEnabled": "Sensor enabled",
        "armMode": "Arm mode",
        "modeLabel": "Mode label",
        "triggerType": "Trigger type",
        "exitDelay": "Exit delay",
        "entryDelay": "Entry delay",
        "modeEnabled": "Mode enabled",
        "activeZones": "Active zones",
        "notificationsEnabled": "Notifications enabled",
        "notifyService": "Notify service",
        "notifyServiceHelper": "Example: notify.mobile_app_pixel_9",
        "notifyName": "Target name",
        "notificationLanguage": "Notification language",
        "targetEnabled": "Target enabled",
        "groupName": "Group name",
        "sosEnabled": "Enable SOS / Duress",
        "defaultDuressBehavior": "Default Duress behavior",
        "defaultSosBehavior": "Default SOS behavior",
        "actionType": "Action type",
        "actionName": "Action target name",
        "actionEntityId": "Action entity ID",
        "eventType": "Event type",
        "eventDataJson": "Event data JSON",
        "actionTarget": "Action target",
        "testAction": "Test action",
        "historyPanel": "Enable History panel",
        "cardResourceUrl": "Smart Alarm Card resource URL"
      },
      "lists": {
        "users": "Users",
        "credentials": "Credential relink metadata",
        "zones": "Zones",
        "sensors": "Sensors",
        "notificationTargets": "Notification targets",
        "actionTargets": "Action targets",
        "companionTargets": "RUBISE App companion targets",
        "cameras": "Managed cameras"
      },
      "direct": {
        "users": {
          "title": "Create or edit a user",
          "enabledHelp": "Disabled users stay saved but cannot operate the alarm.",
          "adminPinHelp": "Required when existing protected settings require admin confirmation.",
          "firstAdminHelp": "No RUBISE admin exists yet, so you can create the first admin without an existing admin PIN. Admin profiles can change every setting and open the configuration from the app. For everyday use, assign a User profile."
        },
        "zones": {
          "title": "Create or edit a normal alarm zone",
          "templates": {
            "entrance": "Entrance",
            "perimeter": "Perimeter",
            "interior": "Interior",
            "garage": "Garage",
            "outdoor": "Outdoor"
          }
        },
        "sensors": {
          "title": "Create or edit a managed sensor",
          "enabledHelp": "Disabled sensors stay saved but do not participate in arm modes.",
          "rfHelp": "RF pairing is handled by the RF Bridge tab so pairing details are not lost during review."
        },
        "modes": {
          "title": "Configure a normal arm mode",
          "enabledHelp": "Disabled modes remain saved but are not available as normal arm actions.",
          "advancedTitle": "Mode coverage",
          "advancedHelp": "Select which zones this mode protects. Entry and exit delays use seconds."
        },
        "notifications": {
          "explanation": "Create an enabled notification target or group so alarm events can reach people.",
          "enabledHelp": "Turning notifications off keeps targets saved but stops normal delivery.",
          "targetTitle": "Add a notify service or generic target",
          "targetEnabledHelp": "Disabled targets stay saved but are not used for delivery.",
          "groupTitle": "Add a notification group",
          "groupsExisting": "Existing groups are listed in Notifications > Groups.",
          "groupsEmpty": "No notification groups are configured yet."
        },
        "actions": {
          "title": "Add a safe action target",
          "entityHelp": "Use a controllable Home Assistant entity such as light.hall, switch.siren, scene.night, or script.alert."
        },
        "history": {
          "explanation": "Enable History and make sure the Smart Alarm Card resource is available for dashboards.",
          "historyHelp": "History stores the detailed event log used for review and troubleshooting.",
          "cardHelp": "Use the installed Smart Alarm Card resource URL unless you host the card somewhere else."
        },
        "mobile": {
          "explanation": "The RUBISE App registers under Devices → Notification Devices. Once linked, the phone becomes a notification target and can later unlock secure phone actions after setup readiness checks.",
          "statusTitle": "Phone registration status",
          "empty": "No RUBISE App companion notification targets are linked yet.",
          "pendingHelp": "{{count}} pending registration(s) are waiting for admin setup in Devices.",
          "helper": "Allow personal phone registration on the user if needed, then complete the pending registration on Devices → Notification Devices."
        },
        "devices": {
          "explanation": "Devices is the hub for phones, cameras, alarm actions, event sources, and lifecycle tools. Heavy enrollment stays in that tab.",
          "hubTitle": "Devices hub",
          "hubBody": "Use Notification Devices for RUBISE App phones, Cameras for detection sources, Alarm Actions for sirens/lights/scripts, and Event Sources for custom ingress.",
          "camerasTitle": "Cameras",
          "camerasBody": "Enroll Home Assistant or ONVIF cameras, enable detection channels (for example Person), then assign the resulting Camera Sensors in Sensors or Zones.",
          "camerasEmpty": "No managed cameras yet."
        },
        "sensorsGuide": {
          "title": "Add your sensors",
          "description": "The alarm only reacts to sensors you add. Choose where yours come from.",
          "pathsTitle": "Where sensors come from",
          "assignReminder": "After sensors exist, assign them to zones and confirm Arm Home / Arm Away covers those zones.",
          "paths": {
            "sensors": {
              "title": "Sensors tab",
              "body": "Add Home Assistant binary sensors and other entities, review unmanaged candidates, and edit managed sensor details."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "Pair RF sensors here. Paired devices appear as managed RF sensors in the Sensors tab."
            },
            "mqtt_manager": {
              "title": "MQTT Manager",
              "body": "Enable MQTT bindings and discovery. Bound topics become managed MQTT sensors."
            },
            "esphome_manager": {
              "title": "ESPHome Manager",
              "body": "Build and manage keypads, panels, and credential readers. This path is hardware/control more than door/window sensors."
            },
            "cameras": {
              "title": "Devices → Cameras",
              "body": "Camera detection channels create managed Camera Sensors that can trigger or alert when assigned."
            }
          }
        }
      },
      "sos": {
        "explanation": "SOS / Duress handles emergency-only signals. Duress is for covert forced-disarm situations; SOS is for explicit panic or help-now workflows.",
        "enabledHelp": "Allows emergency PINs, configured sources, card gestures, and hardware panels to create SOS / Duress incidents.",
        "duressPinHelp": "Default Duress PIN: {{pin}}. Use when someone is forcing you to disarm; trusted contacts can be notified silently.",
        "sosPinHelp": "Default SOS PIN: {{pin}}. Use for explicit emergency activation, loud panic, incident-only logging, or triggering the alarm depending on behavior.",
        "defaultPinWarning": "Default emergency PINs are easy to guess. Change both PINs before relying on SOS / Duress mode, or explicitly allow defaults for testing.",
        "adminPinHelp": "Required because SOS / Duress settings are security-sensitive.",
        "behaviorGuide": "Behavior guide",
        "targetsConfigured": "SOS / Duress has {{groups}} notification group(s) and {{devices}} direct device(s) selected.",
        "inheritsNotificationTargets": "No dedicated SOS / Duress targets are selected yet. It can still use existing notification delivery settings; {{count}} enabled notification target(s) are available.",
        "noNotificationTargets": "No enabled notification targets are configured yet. Add a notification target before relying on SOS / Duress alerts."
      },
      "review": {
        "coreTitle": "Core setup summary",
        "optionalTitle": "Optional advanced areas",
        "optionalDescription": "These tabs are useful, but they are not required to finish first-run setup. Open them when your setup needs deeper tuning.",
        "tabGuideTitle": "What each tab does",
        "tabGuideDescription": "Use this quick map when you need to know where a setting belongs.",
        "status": {
          "configured": "Configured",
          "reviewed": "Reviewed",
          "notReviewed": "Not reviewed",
          "available": "Available",
          "disabled": "Disabled"
        },
        "optionalDetails": {
          "configured": "Configuration exists in this area.",
          "notConfigured": "No setup found yet; review only if you need this feature.",
          "available": "Available for later configuration.",
          "disabled": "Feature is disabled or unavailable."
        },
        "tabs": {
          "overview": {
            "title": "Overview",
            "description": "Health dashboard, readiness summary, attention items, recent activity, and shortcuts."
          },
          "users": {
            "title": "Users",
            "description": "People, admin PINs, credentials, PIN lockout, and account access."
          },
          "modes": {
            "title": "Modes",
            "description": "Arm Home, Arm Away, Night, Vacation, delays, and zone participation."
          },
          "zones": {
            "title": "Zones",
            "description": "Named alarm areas such as entrance, perimeter, interior, garage, or outside."
          },
          "sensors": {
            "title": "Sensors",
            "description": "Managed alarm sensor registry. HA entities can be added here; RF, MQTT, ESPHome, and Cameras each feed this list."
          },
          "sensor_alerts": {
            "title": "Sensor Alerts",
            "description": "Alert-only rules that notify without changing the main alarm state."
          },
          "sos": {
            "title": "SOS / Duress",
            "description": "Silent duress, panic behavior, emergency PINs, sources, incidents, and tests."
          },
          "notifications": {
            "title": "Notifications",
            "description": "Notification devices, groups, rules, escalation, reminders, and message templates."
          },
          "recipes": {
            "title": "Recipes",
            "description": "Alarm reactions, scheduled actions, vacation schedules, and alarm scheduler shortcuts."
          },
          "devices": {
            "title": "Devices",
            "description": "Notification Devices (RUBISE App phones), Cameras, Alarm Sensors, Alarm Actions, Event Sources, and lifecycle tools."
          },
          "mqtt_manager": {
            "title": "MQTT Manager",
            "description": "Optional MQTT publishing, commands, discovery, and MQTT-driven sensors."
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "Integrated RF pairing, sensor recognition, review queues, diagnostics, and import/export."
          },
          "esphome_manager": {
            "title": "ESPHome Manager",
            "description": "Generated ESPHome alarm panels, keypad intents, panels, and device status."
          },
          "alarm_card": {
            "title": "Alarm Card",
            "description": "Smart Alarm Card setup, resources, dashboard behavior, and visual card options."
          },
          "system": {
            "title": "System",
            "description": "Global configuration, backup/restore, audit log, guided setup, and maintenance tools."
          }
        }
      },
      "sensorSources": {
        "custom": "Manual/custom sensor",
        "mqtt": "MQTT state topic",
        "ha_entity": "Home Assistant binary sensor"
      },
      "actionTypes": {
        "light": "Light",
        "switch": "Switch",
        "siren": "Siren",
        "scene": "Scene",
        "script": "Script",
        "helper": "Helper",
        "custom_event": "Custom event"
      },
      "testActions": {
        "turnOn": "Turn on",
        "turnOff": "Turn off",
        "toggle": "Toggle"
      },
      "empty": {
        "noNotificationTargets": "No enabled notification targets",
        "noneYet": "None yet",
        "noSensors": "No managed sensors yet",
        "noZones": "No normal zones yet",
        "noActionTargets": "No action targets yet"
      },
      "errors": {
        "loadFailed": "Failed to load guided setup status.",
        "saveFailed": "Failed to save guided setup progress.",
        "testFailed": "Failed to send setup test.",
        "nameRequired": "Name is required.",
        "pinRequired": "PIN is required.",
        "pinMismatch": "PIN values do not match.",
        "adminPinRequired": "Admin PIN is required.",
        "userRequired": "Choose a user first.",
        "zoneNameRequired": "Zone name is required.",
        "sensorIdRequired": "Sensor ID is required.",
        "sensorIdFormat": "Sensor ID can use letters, numbers, underscores, and hyphens.",
        "sensorNameRequired": "Sensor name is required.",
        "entityRequired": "Entity ID is required.",
        "topicRequired": "MQTT topic is required.",
        "notifyServiceRequired": "Notify service is required.",
        "groupNameRequired": "Group name is required.",
        "eventTypeRequired": "Event type is required.",
        "jsonRequired": "Event data must be valid JSON. Use {} if no data is needed.",
        "actionTargetRequired": "Choose an action target first."
      },
      "metrics": {
        "users": "Users",
        "admins": "Admins",
        "admin_credentials": "Admin credentials",
        "normal_zones": "Normal zones",
        "managed": "Managed",
        "enabled": "Enabled",
        "enabled_modes": "Enabled modes",
        "assigned_enabled": "Assigned enabled",
        "unassigned_enabled": "Unassigned enabled",
        "rf_bridge_paired": "RF paired",
        "armed_home_zones": "Arm Home zones",
        "armed_away_zones": "Arm Away zones",
        "armed_home_sensors": "Arm Home sensors",
        "armed_away_sensors": "Arm Away sensors",
        "notifications_enabled": "Notifications enabled",
        "enabled_devices": "Enabled devices",
        "companion_devices": "Companion phones",
        "pending_registrations": "Pending registrations",
        "active_registrations": "Active registrations",
        "managed_cameras": "Managed cameras",
        "groups": "Groups",
        "unavailable": "Unavailable",
        "ok": "Result",
        "target_type": "Target type",
        "target_id": "Target",
        "sent_devices": "Sent devices",
        "tested_at": "Tested at",
        "alarm_reactions": "Alarm reactions",
        "action_targets": "Action targets",
        "last_test": "Last test",
        "history_enabled": "History enabled",
        "smart_card_ready": "Smart card ready",
        "sos_enabled": "SOS enabled",
        "duress_pin_enabled": "Duress PIN",
        "sos_pin_enabled": "SOS PIN",
        "skipped": "Skipped",
        "execution": "Execution",
        "message": "Message",
        "cameras": "Cameras",
        "devices_reviewed": "Devices reviewed",
        "enabled_managed": "Enabled sensors"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "Accepted",
        "armingHome": "Arming home",
        "armingAway": "Arming away",
        "armingNight": "Arming night",
        "armingVacation": "Arming vacation",
        "armingCustom": "Arming custom",
        "disarmed": "Disarmed",
        "sosAcknowledged": "SOS acknowledged",
        "sosCleared": "SOS cleared",
        "sending": "Sending...",
        "confirming": "Confirming...",
        "triggering": "Triggering...",
        "codeRequired": "Code required",
        "invalidCode": "Invalid code",
        "lockedOut": "Locked out - {{time}}",
        "commandNotAllowed": "Command not allowed",
        "cannotArmOpenSensors": "Cannot arm - sensors open",
        "alarmUnavailable": "Alarm unavailable",
        "commandRejected": "Command rejected"
      },
      "unavailable": {
        "stateUnavailable": "State unavailable",
        "reconnecting": "Reconnecting...",
        "lastKnown": "Last known",
        "reconnectingLastKnown": "Reconnecting... showing last known state.",
        "commandNotSent": "Command could not be sent. Home Assistant is reconnecting."
      },
      "pin": {
        "sosControlGeneric": "Action available - enter control PIN",
        "sosControlAcknowledge": "SOS active - enter SOS control PIN to acknowledge",
        "sosControlClear": "SOS active - enter SOS control PIN to clear",
        "sosControlAcknowledgeThenClear": "SOS active - enter SOS control PIN to acknowledge. Enter again to clear."
      },
      "settings": {
        "title": "Overview card",
        "description": "Configure the compact alarm card shown on the Overview tab.",
        "theme": {
          "label": "Card theme",
          "description": "Choose the color style used by the Overview alarm card.",
          "options": {
            "merlot": "Merlot",
            "rubise": "RUBISE",
            "auto": "Auto",
            "blue": "Blue",
            "noir": "Noir",
            "red": "Red",
            "gold": "Gold",
            "green": "Green",
            "pink": "Pink"
          }
        },
        "matchThemeElements": {
          "label": "Match card controls to theme",
          "description": "Apply the selected theme color to action buttons, keypad accents, activity panels, borders, and glow. Critical alarm states still use warning colors."
        },
        "themeGlow": {
          "label": "Theme glow",
          "description": "Add a soft glow and a wash of the theme color to the card. Turn off for a plain card.",
          "options": {
            "off": "Off",
            "soft": "Soft",
            "full": "Full"
          }
        },
        "showHeaderIcon": {
          "label": "Show header icon",
          "description": "Show the RUBISE emblem, or your own image, beside the card title."
        },
        "activeSensorLimit": {
          "label": "Active sensors shown",
          "description": "Set to 0 to hide Active Sensors. Use higher values for monitor or wall panel layouts."
        },
        "recentActivityLimit": {
          "label": "Recent activity shown",
          "description": "Set to 0 to hide Recent Activity."
        },
        "keypadMode": {
          "label": "Keypad behavior",
          "description": "Always show is useful for wall panels.",
          "options": {
            "auto": "Show when needed",
            "always": "Always show keypad",
            "hidden": "Hide keypad"
          }
        },
        "pinPromptArm": {
          "label": "PIN prompt for arming",
          "description": "Controls when the card asks for a PIN before arming. Backend PIN checks still apply."
        },
        "pinPromptDisarm": {
          "label": "PIN prompt for disarming",
          "description": "Controls when the card asks for a PIN before disarming. Backend PIN checks still apply."
        },
        "pinPrompt": {
          "options": {
            "system": "Use alarm settings",
            "always": "Always ask first",
            "onReject": "Ask only if required"
          }
        },
        "fastFeedback": {
          "label": "Fast visual feedback",
          "description": "Update the card immediately while waiting for Home Assistant to confirm the alarm state."
        },
        "unavailableGrace": {
          "label": "Unavailable grace period",
          "description": "Keep the last known card state visible for this many seconds while Home Assistant reconnects. Set to 0 to show unavailable immediately."
        },
        "showSensorSource": {
          "label": "Show sensor source"
        },
        "showSensorDuration": {
          "label": "Show sensor duration"
        },
        "layout": {
          "label": "Card layout",
          "description": "Choose how much information the Overview alarm card shows.",
          "options": {
            "auto": "Auto",
            "compact": "Compact",
            "standard": "Standard",
            "monitor": "Monitor",
            "wallPanel": "Wall panel"
          }
        },
        "pinTakeoverEnabled": {
          "label": "PIN confirmation screen",
          "description": "Show a focused PIN confirmation screen before protected alarm commands are sent."
        },
        "pinTakeoverTimeout": {
          "label": "PIN confirmation timeout",
          "description": "How long the confirmation screen stays open before it cancels automatically."
        },
        "keypadButtonSize": {
          "label": "Keypad button size",
          "description": "Choose the keypad button size used by the Overview alarm card."
        },
        "keypadDensity": {
          "label": "Keypad spacing",
          "description": "Choose how tightly the keypad is spaced."
        },
        "sos": {
          "title": "SOS / Duress display",
          "description": "Control how the Smart Alarm Card shows active emergency incidents. Silent duress stays hidden unless explicitly enabled.",
          "showSosIncidents": {
            "label": "Show SOS incidents",
            "description": "Show visible SOS or loud panic incidents on the card."
          },
          "showDuressIncidents": {
            "label": "Show duress incidents",
            "description": "Show silent duress incidents on this card. Leave off for shared or public dashboards."
          },
          "showButton": {
            "label": "Show visible SOS button",
            "description": "Adds a hold-to-confirm SOS button. It is disabled by default to avoid accidental panic actions."
          },
          "holdSeconds": {
            "label": "SOS button hold time",
            "description": "How long the visible SOS button must be held before confirmation appears."
          },
          "showAcknowledge": {
            "label": "Show acknowledge action",
            "description": "Allow the card to acknowledge active incidents when backend policy allows it."
          },
          "showClear": {
            "label": "Show clear action",
            "description": "Allow the card to clear active incidents when backend policy allows it."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "PIN confirmation screen",
        "pinTakeoverTimeout": "PIN confirmation timeout",
        "keypadButtonSize": "Keypad button size",
        "keypadDensity": "Keypad spacing",
        "advancedKeypad": "Keypad options",
        "keypadMode": "Keypad behavior",
        "activeSensorLimit": "Active sensors shown",
        "recentActivityLimit": "Recent activity shown"
      },
      "keypad": {
        "size": {
          "auto": "Auto",
          "small": "Small",
          "medium": "Medium",
          "large": "Large",
          "xl": "Extra large",
          "custom": "Custom"
        },
        "density": {
          "compact": "Compact",
          "balanced": "Balanced",
          "comfortable": "Comfortable"
        }
      },
      "takeover": {
        "title": "Confirm command",
        "prompt": "Please insert a valid PIN to confirm {{action}}.",
        "cancel": "Cancel",
        "ok": "OK",
        "timeout": "Cancels in {{seconds}}s",
        "accepted": "Command accepted",
        "cancelled": "PIN entry cancelled",
        "expired": "PIN entry timed out",
        "invalidPin": "Invalid PIN",
        "lockedOut": "Locked out",
        "commandRejected": "Command rejected"
      },
      "layouts": {
        "monitorLabel": "Sensor monitor",
        "recentCount": "{{count}} recent"
      },
      "sos": {
        "title": "SOS incident active",
        "duressTitle": "Emergency incident active",
        "active": "Active",
        "acknowledged": "Acknowledged",
        "activeFor": "active for {{time}}",
        "source": "Source: {{source}}",
        "acknowledge": "Acknowledge",
        "acknowledgeWithPin": "Acknowledge with PIN",
        "clear": "Clear",
        "clearWithPin": "Clear with PIN",
        "acknowledgeCommand": "Acknowledge SOS incident",
        "clearCommand": "Clear SOS incident",
        "noActiveIncident": "No active SOS incident",
        "button": "SOS",
        "buttonAria": "Hold to start SOS emergency",
        "buttonHold": "Hold {{seconds}}s",
        "behaviors": {
          "silent_duress": "Silent duress",
          "silent_disarm": "Silent duress",
          "loud_panic": "Loud panic",
          "incident_only": "Incident only",
          "trigger_alarm": "Trigger alarm",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "Still open",
        "consequenceBypass": "If still open when the alarm arms, they are bypassed until they close.",
        "consequenceViolation": "If still open when the alarm arms, they will set off the alarm.",
        "armAnyway": "Arm anyway",
        "cancel": "Cancel",
        "cancelled": "Arming cancelled.",
        "armingWithOpen": "Arming. Still open: {{sensors}}",
        "bypassed": "Bypassed until closed: {{sensors}}",
        "verificationFailed": "Couldn’t verify doors and windows.",
        "unavailableSensor": "{{name}} (unavailable)"
      }
    },
    "users": {
      "title": "Users",
      "addUser": "Add user",
      "editUser": "Edit user",
      "name": "Name",
      "role": "Role",
      "pin": "PIN",
      "adminPin": "Admin PIN",
      "adminPinAddHelp": "Required to authorise adding a user",
      "accountEnabled": "Account enabled",
      "profileAuth": {
        "heading": "Profile login - {{name}}",
        "open": "Profile login",
        "password": "Password",
        "setupRequired": "Setup required",
        "configured": "Configured",
        "pinLogin": "PIN login",
        "passwordRequired": "Needs an app password. Administrators can't sign in to the app with their alarm PIN; reset the password to give them a one-time setup code.",
        "personalActivation": "Personal phone activation",
        "allowed": "Allowed",
        "adminApprovalRequired": "Administrator approval required",
        "personalRegistration": "Allow personal phone registration",
        "personalRegistrationHelp": "The user may activate new personal phones. Existing phones are not revoked when this is disabled.",
        "setupCodeTitle": "One-time password setup code",
        "setupCodeHelp": "This code is shown once and expires in 15 minutes.",
        "haUser": "Home Assistant user",
        "haLinkWarning": "Anyone who can sign in to a shared Home Assistant account can automatically access this RUBISE profile from an approved personal device.",
        "linkHaUser": "Link HA user",
        "resetPassword": "Reset password",
        "unlink": "Unlink",
        "noLinks": "No Home Assistant users are linked."
      },
      "noUsers": "No users configured",
      "credentials": "Credentials",
      "credentialEnrollment": "Credential Enrollment",
      "pinLockout": "PIN Lockout",
      "sosDuressMode": "SOS / Duress Mode",
      "sosSources": "SOS Sources",
      "rfidTags": "RFID tags",
      "fingerprints": "Fingerprints",
      "roles": {
        "admin": "Admin",
        "user": "User",
        "guest": "Guest"
      },
      "modern": {
        "subtitle": "Manage user permissions, PINs, temporary access, and credentials such as tags, RFID, and fingerprints.",
        "summaryLabel": "User access summary",
        "summary": {
          "total": "Users",
          "active": "Active",
          "scheduled": "Scheduled",
          "expired": "Expired",
          "disabled": "Disabled",
          "temporary": "Temporary"
        },
        "filterLabel": "Filter users",
        "search": "Search users",
        "noMatches": "No users match these filters or search.",
        "temporary": "Temporary",
        "status": {
          "active": "Active",
          "scheduled": "Scheduled",
          "expired": "Expired",
          "disabled": "Disabled"
        },
        "credentialSummary": "{{count}} credentials",
        "pinConfigured": "PIN configured",
        "noPin": "No PIN",
        "managePin": "Manage PIN",
        "expandUser": "Expand {{name}}",
        "collapseUser": "Collapse {{name}}",
        "accessPermissions": "Access and permissions",
        "currentAccess": "Current access",
        "accessWindow": "Access window",
        "userEnabled": "User enabled",
        "roleDescriptions": {
          "admin": "Full configuration and alarm-control access, subject to PIN and Config Lock requirements. Admin profiles can change every setting and open the configuration from the app. For everyday use, assign a User profile.",
          "user": "Standard alarm-control access according to the configured role permissions.",
          "guest": "Limited alarm access according to the configured role and access window."
        },
        "editUser": "Edit user",
        "authentication": "Authentication",
        "configured": "Configured",
        "notConfigured": "Not configured",
        "lockoutPolicy": "Lockout policy",
        "sharedLockoutPolicy": "Uses the system PIN lockout policy",
        "credentialAccess": "Credential access",
        "pinSecurityHelp": "PINs authorize supported alarm actions and remain subject to PIN lockout and this user's access status.",
        "pinInactiveHelp": "This PIN remains stored but cannot authorize actions while the user is inactive.",
        "changePin": "Change PIN",
        "setPin": "Set PIN",
        "securityStatus": "Security status",
        "securitySummary": "Current access is {{status}}. {{count}} hardware credentials inherit this user's role and access window.",
        "userId": "User ID: {{id}}",
        "noCredentials": "No credentials assigned",
        "noCredentialsHelp": "Add a tag, RFID credential, or fingerprint to let compatible trusted readers identify this user.",
        "roleChangeWarning": "Changing the role from {{from}} to {{to}} changes what this user can authorize.",
        "disableWarning": "Disabling this user immediately prevents their PIN and credentials from authorizing alarm actions.",
        "removalImpact": "Credentials affected by user removal",
        "adminManagementNote": "Admin profiles can change every setting and open the configuration from the app. For everyday use, assign a User profile.",
        "credentialSummary_one": "{{count}} credential"
      },
      "temporaryAccess": {
        "title": "Temporary access",
        "addGuest": "Add temporary guest",
        "enable": "Enable temporary access",
        "help": "Limit this user and all of their credentials to a time window. Expiry rejects access but does not disable or delete the user.",
        "starts": "Starts",
        "ends": "Ends",
        "timezone": "Timezone",
        "quickDuration": "Quick duration",
        "sharedGuestWarning": "Shared guest accounts reduce audit accuracy because several people may use the same PIN or tag.",
        "quick2h": "2 hours",
        "quick4h": "4 hours",
        "quick1d": "1 day",
        "quickWeekend": "Weekend",
        "quick1w": "1 week",
        "credentialsFollow": "Credentials for this user follow the same temporary access window.",
        "unlimited": "Unlimited access",
        "activeUntil": "Active until {{time}}",
        "startsAt": "Starts {{time}}",
        "expiredAt": "Expired {{time}}",
        "status": {
          "unlimited": "Unlimited",
          "active": "Temporary active",
          "scheduled": "Scheduled",
          "expired": "Expired",
          "disabled": "Disabled"
        },
        "filters": {
          "all": "All",
          "active": "Active",
          "scheduled": "Scheduled",
          "expired": "Expired",
          "disabled": "Disabled",
          "temporary": "Temporary only"
        },
        "noFilterMatches": "No users match this filter",
        "errors": {
          "endRequired": "Choose an end time for temporary access",
          "invalidRange": "Temporary access end time must be after the start time"
        }
      },
      "errors": {
        "adminPinRequiredAdd": "Admin PIN is required to add users",
        "nameRequired": "Name is required",
        "pinRequired": "PIN is required",
        "pinMin4": "PIN must be at least 4 digits",
        "addFailed": "Failed to add user",
        "saveFailed": "Failed to save user",
        "currentAdminPinRequired": "Current admin PIN is required",
        "newPinRequired": "New PIN is required",
        "pinsDoNotMatch": "PINs do not match",
        "changePinFailed": "Failed to change PIN",
        "adminPinRequiredRemove": "Admin PIN is required to remove users",
        "removeFailed": "Failed to remove user",
        "lockoutMaxFailures": "Max failures must be between 1 and 50",
        "lockoutInitial": "Initial lockout duration must be between 1 and 86400 seconds",
        "lockoutMultiplier": "Multiplier must be between 1 and 100",
        "confirmDefaultSosPin": "Confirm the default SOS PIN before enabling SOS",
        "adminPinRequired": "Admin PIN is required",
        "sosPinMin6": "SOS PIN must be at least 6 digits",
        "pickManagedSensor": "Pick a managed sensor first",
        "managedSensorNotFound": "Managed sensor not found",
        "selectManagedPanel": "Select a managed alarm panel",
        "credentialStartFailed": "Failed to start enrollment",
        "credentialUpdateFailed": "Failed to update credential",
        "credentialRemoveFailed": "Failed to remove credential",
        "credentialCancelFailed": "Failed to cancel enrollment",
        "fingerprint_slot_in_use": "Another fingerprint now uses this slot. Delete this one and enroll the finger again.",
        "enrollment_active": "Another enrollment is still running. Cancel it first, or wait until it ends."
      },
      "lockout": {
        "enable": "Enable lockout",
        "enableHelp": "Lock out access after repeated PIN failures",
        "logFailedAttempts": "Log failed attempts",
        "logFailedAttemptsHelp": "Record each failed PIN in the activity history",
        "maxFailures": "Max failures before lockout",
        "maxFailuresHelp": "Consecutive wrong PINs that trigger the first lockout",
        "initialDuration": "Initial lockout duration",
        "initialDurationHelp": "How long the first lockout lasts",
        "escalationMultiplier": "Escalation multiplier",
        "escalationMultiplierHelp": "Each later lockout lasts this many times longer",
        "units": {
          "failures": "failures",
          "seconds": "seconds",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "SOS sources should be dedicated emergency-only inputs. When a managed sensor is used here, it is moved to a hidden SOS zone and excluded from all normal alarm modes.",
        "activeIncident": "Active incident: {{type}} at {{time}}",
        "noActiveIncident": "No active SOS incident",
        "enable": "Enable SOS / Duress mode",
        "enableHelp": "Allows duress PIN and configured sources to create SOS incidents",
        "confirmDefaultPin": "Confirm default SOS PIN",
        "confirmDefaultPinHelp": "Required before enabling while an emergency PIN is still using its default value.",
        "enablePin": "Enable SOS PIN",
        "enablePinHelp": "Recognize the dedicated SOS PIN for arm and disarm actions",
        "allowDuringLockout": "Allow during lockout",
        "allowDuringLockoutHelp": "Let the SOS and duress PINs work during a PIN lockout. After 3 wrong PINs, every PIN is blocked until the lockout ends.",
        "pinBehavior": "PIN behavior",
        "pinBehaviorHelp": "Silent disarm is intended for forced-disarm situations",
        "sourceBehavior": "Source behavior",
        "sourceBehaviorHelp": "Standalone SOS leaves the alarm state unchanged",
        "silentDisarm": "Silent disarm",
        "standaloneSos": "Standalone SOS",
        "logIncidents": "Log SOS incidents",
        "logIncidentsHelp": "Store entries in the admin-only SOS audit log",
        "requireAdminClear": "Require admin PIN to clear",
        "requireAdminClearHelp": "When enabled, clearing an incident requires an admin PIN",
        "notifyGroupsHelp": "Targets for the sos_triggered notification rule",
        "notifyDevices": "Notify devices",
        "notifyDevicesHelp": "Direct device targets for the sos_triggered notification rule",
        "noEnabledDevices": "No enabled devices",
        "noSources": "No SOS sources configured",
        "sourceMetaManaged": "Managed sensor {{id}} - {{summary}}",
        "sourceMetaLegacy": "legacy source",
        "sourceStatus": "{{summary}} - {{state}}",
        "changePin": "Change SOS PIN",
        "addSource": "Add source",
        "changePinTitle": "Change SOS PIN",
        "newPin": "New SOS PIN",
        "confirmPin": "Confirm SOS PIN",
        "pinMinHelp": "Minimum 6 digits",
        "clearIncidentTitle": "Clear SOS Incident",
        "clearWarning": "Clearing SOS acknowledges the active incident.",
        "clearAdminDisabled": "Admin PIN requirement is disabled for clear operations.",
        "clearPolicyTitle": "Clear Policy",
        "clearPolicyWarning": "Changing this setting requires an admin PIN.",
        "addSourceTitle": "Add SOS Source",
        "editSourceTitle": "Edit SOS Source",
        "sourceDialogWarning": "SOS sources must be added as managed sensors first in the Sensors or Devices tabs. Pick a dedicated emergency-only sensor here; it will be removed from normal zones and placed in the hidden SOS zone.",
        "sourceDialogHelp": "The selected sensor can trigger SOS from RF Bridge events, HA entity bindings, external event sources, or manual/custom sensor injections as long as those inputs resolve to this managed sensor.",
        "pickManagedSensor": "Pick managed sensor source...",
        "noManagedSensors": "No managed sensors are available. Add the emergency input in Sensors or Devices first, then return here.",
        "supportedThrough": "Supported through: {{summary}}",
        "movedToTab": "SOS and Duress behavior is now configured in the SOS / Duress tab. User credentials remain here; emergency behavior, sources, and incident tools live in the dedicated workflow.",
        "openSosTab": "Open SOS / Duress"
      },
      "dialogs": {
        "changePinTitle": "Change PIN - {{name}}",
        "currentAdminPin": "Current admin PIN",
        "newPin": "New PIN",
        "confirmNewPin": "Confirm new PIN",
        "removeUserTitle": "Remove User - {{name}}",
        "removeUserWarning": "This permanently removes {{name}} from the system. Their name will no longer appear in future activity log entries. To keep history intact while preventing access, use Edit -> disable the account instead.",
        "removalAuthHelp": "Required to authorise removal",
        "removeUser": "Remove user"
      },
      "credentialsManager": {
        "navigationLabel": "Users and credentials",
        "usersTab": "Users",
        "credentialsTab": "Credentials",
        "title": "Credential Manager",
        "subtitle": "Manage non-PIN identities, aliases, reader bindings, access, enrollment, and recent credential activity in one place.",
        "manageUser": "Manage credentials",
        "userSummaryHelp": "PINs remain separate. Tags, RFID credentials, and fingerprints are managed centrally.",
        "userSummary": "{{total}} total · {{tag}} tags · {{rfid}} RFID · {{fingerprint}} fingerprints",
        "addCredential": "Add credential",
        "summaryLabel": "Credential summary",
        "summary": {
          "total": "Total",
          "enabled": "Active",
          "disabled": "Disabled",
          "tag": "Tags",
          "rfid": "RFID",
          "fingerprint": "Fingerprints",
          "action_tag": "Action tags"
        },
        "search": "Search credentials",
        "filterByUser": "Filter by user",
        "allUsers": "All users",
        "filterByTypeStatus": "Filter by type or status",
        "filterByReader": "Filter by reader",
        "allReaders": "All readers",
        "filterBySource": "Filter by source",
        "allSources": "All sources",
        "attentionOnly": "Needs attention only",
        "filters": {
          "all": "All credentials",
          "tag": "Tags",
          "rfid": "RFID",
          "fingerprint": "Fingerprints",
          "active": "Active",
          "signed_out": "Signed out",
          "disabled": "Disabled",
          "expired": "Expired",
          "needs_attention": "Needs attention",
          "action_tag": "Runs actions"
        },
        "types": {
          "tag": "Tag",
          "rfid": "RFID",
          "fingerprint": "Fingerprint",
          "action_tag": "Runs actions"
        },
        "status": {
          "active": "Active",
          "signed_out": "Signed out",
          "disabled": "Disabled",
          "revoked": "Revoked",
          "expired": "Expired",
          "scheduled": "Scheduled",
          "needs_attention": "Needs attention",
          "pending_cleanup": "Cleanup pending",
          "offline": "Reader offline",
          "confirmed": "Confirmed"
        },
        "chooseUser": "Choose a user",
        "chooseUserError": "Choose the user who owns this credential.",
        "credentialType": "Credential type",
        "continue": "Continue",
        "collapseCredential": "Collapse credential details",
        "expandCredential": "Expand credential details",
        "aliasBindingSummary": "Aliases: {{aliases}} · Reader bindings: {{bindings}}",
        "identityDetails": "Identity and access",
        "owner": "Owner",
        "allowedActions": "Allowed actions",
        "inheritRole": "Inherits user role permissions",
        "created": "Created",
        "lastUsed": "Last used",
        "lastReader": "Last reader",
        "neverUsed": "Not used yet",
        "aliases": "Aliases",
        "anyReader": "Any compatible reader",
        "noAliases": "No aliases are linked to this identity.",
        "readerBindings": "Reader bindings",
        "fingerprintBinding": "{{reader}} · template {{slot}}",
        "readerBinding": "Reader binding",
        "noBindings": "No hardware reader bindings are linked.",
        "activity": "Recent activity and test",
        "noActivity": "No recent credential activity.",
        "testCredential": "Test readiness",
        "testing": "Checking credential readiness...",
        "testReady": "Ready. This test did not arm, disarm, or authenticate an action.",
        "testNeedsAttention": "Not ready: {{status}}. No alarm action was performed.",
        "testFailed": "Credential readiness test failed.",
        "security": "Security and hardware authority",
        "effectiveStatus": "Effective status",
        "userAccess": "User access window",
        "hardwareAuthority": "Hardware ownership",
        "hardwareAuthorityHelp": "RUBISE owns the logical credential and access policy. The reader or ESPHome device still owns its physical fingerprint/RFID template.",
        "empty": "No credentials match these filters.",
        "emptyHelp": "Clear filters or add a non-PIN credential.",
        "actionTitles": {
          "policy": "Edit authorization policy",
          "enable": "Enable credential",
          "disable": "Disable credential",
          "delete": "Delete credential",
          "binding_enable": "Enable reader binding",
          "binding_disable": "Disable reader binding"
        },
        "actionHelp": {
          "policy": "Choose how {{name}} behaves after a successful scan. This override takes precedence over the system default unless a reader-specific binding overrides it.",
          "enable": "Enable {{name}} and allow it to follow the owner's current access policy.",
          "disable": "Disable {{name}} without deleting its aliases or hardware bindings.",
          "delete": "Permanently delete {{name}}. Hardware bindings must be removed first.",
          "binding_enable": "Enable this hardware binding for {{name}}.",
          "binding_disable": "Disable this hardware binding without deleting the device template."
        },
        "confirmAction": "Confirm",
        "enrollmentHelp": "Start a guided enrollment, present the credential to the selected reader, and follow the live countdown and confirmation steps.",
        "authorization": {
          "behavior": "Behavior",
          "window": "Authorization window (seconds)",
          "scope": "Grant scope",
          "controlSurfaces": "Allowed control surfaces",
          "systemDefaults": "System safe defaults",
          "systemDefaultsHelp": "Used only when neither a credential nor a reader binding selects a behavior.",
          "readerTrust": "Reader trust",
          "authenticationPolicy": "Authentication policy",
          "directActionType": "Direct action type",
          "directAction": "Direct action",
          "disarmedAction": "Action while disarmed",
          "readerOverrides": "Credential and reader overrides",
          "chooseCredential": "Choose credential",
          "chooseReader": "Choose reader",
          "addBinding": "Add binding",
          "noOverrides": "No credential-specific reader overrides.",
          "editPolicy": "Authorization policy"
        },
        "help": {
          "title": "Credential authorization guide",
          "intro": "Credential Manager is the single place where RUBISE assigns non-PIN credentials and decides what a successful presentation may do.",
          "ownershipTitle": "Identity and hardware ownership",
          "ownershipBody": "RUBISE owns logical identity, aliases, access, and authorization. MQTT, ESPHome, and Home Assistant pages own only reader transport or physical hardware configuration.",
          "precedenceTitle": "Policy precedence",
          "precedenceBody": "An enabled credential-and-reader override wins first, then the credential default, then the system default. Inherited fields continue to the next level.",
          "trustTitle": "Reader trust is a ceiling",
          "trustBody": "Trust limits the maximum authority a reader may exercise. It never chooses Identify Only, Authorize Next Action, or Direct Action by itself.",
          "nextActionTitle": "One-use next-action authorization",
          "nextActionBody": "Authorize Next Action creates one in-memory approval for the configured control surfaces and time window. The first matching permitted attempt consumes it. It is cleared on reload and never stored in backups.",
          "directActionTitle": "Direct and state-aware actions",
          "directActionBody": "Direct Action immediately uses the normal alarm pipeline. State-aware mode arms only while disarmed and requests disarm while pending, triggered, or armed. Unknown alarm state performs no action.",
          "privacyTitle": "Privacy and safety",
          "privacyBody": "Public data contains masked aliases and safe activity only. PINs, raw UIDs, fingerprint templates, secrets, and runtime approvals are never exposed here. All actions still enforce user access, permissions, alarm state, and sensor checks."
        },
        "userGroupSummary": "{{count}} credentials · {{active}} active",
        "userGroupSummary_one": "{{count}} credential · {{active}} active",
        "userGroupAttention": "{{count}} need attention",
        "userGroupAttention_one": "{{count}} needs attention"
      },
      "credentialsPanel": {
        "help": "Hardware credentials follow this user's existing role permissions.",
        "addTag": "Add tag",
        "addRfid": "Add RFID",
        "addFingerprint": "Add fingerprint",
        "rfidTags": "RFID tags",
        "fingerprints": "Fingerprints",
        "tagIdentities": "Tag identities",
        "noRfid": "No RFID credentials assigned.",
        "noFingerprints": "No fingerprint credentials assigned.",
        "noTagIdentities": "No unified tag identities assigned.",
        "rfidTag": "RFID tag",
        "fingerprint": "Fingerprint",
        "tagIdentity": "Tag identity",
        "noTagAliases": "No aliases",
        "linkAlias": "Link alias",
        "revokeAlias": "Revoke alias",
        "deleteAlias": "Delete alias",
        "revoked": "Revoked",
        "unverified": "Unverified",
        "finger": "Finger {{id}}",
        "maskedUidUnavailable": "Masked UID unavailable",
        "panel": "Panel {{id}}",
        "confidence": "Confidence {{value}}",
        "created": "Created {{value}}",
        "lastUsed": "Last used {{value}}",
        "noActiveEnrollment": "No active credential enrollment.",
        "fingerprintEnrollmentActive": "Fingerprint enrollment active",
        "fingerprintReady": "Place the same finger on the sensor {{total}} times. Remove and reposition it after each accepted capture.",
        "fingerprintProgress": "Fingerprint capture {{current}} of {{total}} accepted.",
        "fingerprintFinalizing": "Both scans were accepted. Verifying the saved template and committing its protected binding...",
        "fingerprintReposition": "Remove your finger, reposition it, and scan again.",
        "fingerprintSuccess": "Fingerprint enrolled successfully.",
        "fingerprintSavedAs": "Saved as {{label}}.",
        "fingerprintFailed": "Fingerprint enrollment ended: {{reason}}",
        "rfidEnrollmentActive": "RFID enrollment active",
        "tagEnrollmentActive": "Tag enrollment active",
        "enrollmentUser": "User: {{user}}",
        "enrollmentPanel": "Panel: {{panel}}",
        "enrollmentReader": "Reader: {{reader}}",
        "enrollmentStarted": "Started: {{time}}",
        "enrollmentExpires": "Expires: {{time}}",
        "fingerSlot": "Finger slot: {{id}}",
        "tagScanProgress": "Tag scans captured: {{count}} of 2. Scan the same tag a second time to verify it.",
        "tagVerified": "Tag verified - 2 of 2 matching scans captured.",
        "waitingForConfirmation": "Waiting for admin confirmation.",
        "confirmationExpiresIn": "Confirmation expires in: {{time}}",
        "enrollmentExpiresIn": "Enrollment expires in: {{time}}",
        "capturedAlias": "Captured alias: {{value}}",
        "cancelEnrollment": "Cancel enrollment",
        "addCredentialTitle": "Add {{type}} - {{user}}",
        "addTagTitle": "Add tag - {{user}}",
        "linkAliasTitle": "Link alias - {{name}}",
        "enrollHelp": "Starts a 3-minute enrollment window on the selected managed alarm panel. The next {{event}} binds to this user.",
        "tagEnrollHelp": "Starts a guided tag enrollment window. Scans during enrollment are captured for setup only and will not arm or disarm the alarm. Scan the same tag twice, then confirm.",
        "linkAliasHelp": "This links a new reader-specific alias to the selected tag identity. The existing identity and permissions stay the same.",
        "fingerprintCompletion": "fingerprint enrollment completion",
        "rfidScan": "RFID tag scan",
        "selectPanel": "Select managed alarm panel...",
        "defaultHaTagReader": "Default Home Assistant tag reader",
        "labelOptional": "Label (optional)",
        "fingerprintLabelHelp": "Friendly name for this stored fingerprint",
        "rfidLabelHelp": "Friendly name for this stored tag",
        "tagIdentityLabelHelp": "Friendly name for this unified tag identity",
        "startEnrollment": "Start enrollment",
        "startTagEnrollment": "Start tag enrollment",
        "starting": "Starting...",
        "confirmTagTitle": "Confirm tag enrollment",
        "confirmTagHelp": "Confirm the verified tag alias {{value}}. Raw tag IDs are never shown or stored in this panel.",
        "confirmTag": "Confirm tag",
        "confirming": "Confirming...",
        "tagProtection": "Tag protection",
        "compositeProtected": "UID + NDEF protected",
        "compositeProtectedHelp": "Strict composite verification requires the same hardware UID and complete ordered NDEF content on a PN532 reader.",
        "uidOnlyLegacy": "UID only · weaker",
        "uidOnlyLegacyHelp": "This legacy credential verifies only the hardware UID and may be cloned. Rescan it twice with a PN532 reader to upgrade it.",
        "compositeEnrollmentHelp": "This PN532 reader will save a strict UID + complete NDEF fingerprint after two matching scans.",
        "uidOnlyEnrollmentWarning": "This reader cannot verify NDEF. Enrollment will be UID-only and provides weaker cloning protection.",
        "tagDetails": "Safe tag details",
        "haUuidPresent": "Home Assistant tag UUID present",
        "haUuidAbsent": "No Home Assistant tag UUID",
        "uidStage": "Hardware UID",
        "ndefStage": "NDEF content",
        "haUuidStage": "Home Assistant UUID",
        "notRequired": "Not required",
        "confirmTagFailed": "Failed to confirm tag enrollment.",
        "confirmErrors": {
          "invalid_admin_pin": "Admin PIN was not accepted. The verified tag is still waiting for confirmation.",
          "config_lock_required": "Config Lock authorization is required.",
          "enrollment_not_found": "This enrollment session no longer exists. Start enrollment again.",
          "enrollment_not_verified": "Scan the same tag twice before confirming.",
          "enrollment_expired": "The tag scan window expired. Start enrollment again.",
          "confirmation_expired": "The confirmation window expired. Start enrollment again.",
          "credential_missing": "The verified credential is no longer available. Start enrollment again.",
          "credential_already_assigned_same_user": "This tag is already assigned to this user.",
          "credential_already_assigned_other_user": "This tag is already assigned to another RUBISE user. Remove or transfer it before enrolling again.",
          "user_not_found": "The selected user no longer exists.",
          "reader_not_found": "The selected tag reader no longer exists.",
          "reader_disabled": "The selected tag reader is disabled.",
          "storage_failed": "The credential could not be saved. The verified tag remains available; try again.",
          "instance_reloaded": "Enrollment was cancelled because RUBISE Home Alarm reloaded. Start enrollment again."
        },
        "revokeAliasTitle": "Revoke tag alias",
        "revokeAliasHelp": "Revoking {{value}} disables this alias but keeps the audit trail and tag identity record.",
        "deleteAliasTitle": "Delete tag alias",
        "deleteAliasHelp": "Deleting {{value}} removes this alias from the identity. Use revoke if you want a visible disabled record.",
        "removeRfidTitle": "Remove RFID Tag",
        "removeFingerprintTitle": "Remove Fingerprint",
        "removeHelp": "This removes {{name}}. Fingerprint removal also deletes the slot from the physical reader before the backend mapping is removed.",
        "removing": "Removing...",
        "cancelTitle": "Cancel Credential Enrollment",
        "cancelHelp": "Cancelling from the same session usually does not require an admin PIN. If the backend requests one, enter it here and try again.",
        "adminPinOptional": "Admin PIN (optional)",
        "cancelling": "Cancelling...",
        "enrollmentErrors": {
          "wrong_reader": "Scan from the selected reader.",
          "wrong_source": "Scan from the selected source type.",
          "reader_enrollment_disabled": "Enrollment is disabled for this reader.",
          "credential_value_missing": "The scan did not include a usable tag value.",
          "enrollment_mismatch": "The second scan did not match the first scan. Scan the same tag again.",
          "ndef_unavailable": "The reader could not read the NDEF message required by this credential.",
          "ndef_malformed": "The tag returned malformed NDEF content.",
          "ndef_too_large": "The NDEF message exceeds the 2 KiB safety limit.",
          "reader_cannot_verify_composite": "The selected reader cannot verify a composite tag credential. Use a PN532 reader with current RUBISE firmware.",
          "ha_tag_uuid_invalid": "The NDEF message contains an invalid Home Assistant tag UUID.",
          "scans_do_not_match": "The two fingerprint scans did not match. Nothing was enrolled; try again with the same finger and reposition it between scans.",
          "image_too_messy": "The fingerprint image was too unclear. Clean the sensor, reposition the finger, and try again.",
          "features_not_found": "The sensor could not extract enough fingerprint detail. Reposition the finger and try again.",
          "invalid_slot": "The module rejected the selected fingerprint slot. Refresh the saved-slot inventory and try again.",
          "storage_write_failed": "The module could not save the fingerprint template. Check the module and retry.",
          "sensor_error": "The fingerprint sensor rejected the enrollment operation. Check its connection and try again.",
          "device_failed": "The fingerprint module could not complete enrollment.",
          "fingerprint_slot_owned": "This fingerprint is already registered to a RUBISE user. Nothing was changed.",
          "wrong_reader_named": "That scan came from {{reader}}. Scan on the selected reader, or cancel and choose {{reader}} instead.",
          "wrong_reader_disabled": "That scan came from {{reader}}, which is turned off. Cancel, enable {{reader}} under Reader bindings, then enroll again and choose it.",
          "credential_used_by_action_tag": "This tag already runs actions, so it can't be a personal tag."
        },
        "tagReaderChoiceHelp": "Choose the reader you will scan the tag on. After you start enrollment, scan the tag twice.",
        "tagScanFirst": "Scan the tag on the selected reader.",
        "tagReviewHelp": "Check the details, then start enrollment and scan the tag twice on this reader.",
        "tagEnrolled": "Tag enrolled",
        "rfidEnrolled": "RFID credential enrolled",
        "fingerprintEnrolled": "Fingerprint enrolled",
        "enrollmentFailed": "Enrollment did not complete",
        "enrollmentEnded": "Enrollment ended: {{reason}}",
        "panelScannerGroup": "Alarm panel scanner",
        "panelScannerBusy": "{{panel}} (busy)",
        "panelScannerHelp": "The panel shows the person's name and registers the next QR code, barcode or NFC tag it reads. One scan is enough.",
        "copyNote": "Printed QR codes and barcodes can be copied. Use them where a copy is an acceptable risk.",
        "panelScanTitle": "Scan on an alarm panel",
        "panelScanWaiting": "Waiting for a scan on {{panel}}.",
        "panelScanRegistered": "Registered: {{value}}",
        "panelScanSameUser": "This person already has this code or tag.",
        "panelScanOtherUser": "This code or tag already belongs to someone else. Nothing was changed.",
        "panelScanExpired": "Nothing was scanned in time.",
        "panelScanCancelled": "The scan request was cancelled.",
        "panelScanAction": "Scan on alarm panel",
        "panelScannerChoose": "Or scan with an alarm panel tablet:",
        "panelScanHold": "{{panel}} now asks to scan for {{user}}. Hold the QR code, barcode or NFC tag to its camera or NFC reader.",
        "panelScanHelp": "Register a QR code, barcode or NFC tag with the camera or NFC reader of a tablet that runs the RUBISE app as an Alarm Panel. One scan is enough. Administrators can also do it in the RUBISE app, under Tools → Tags.",
        "panelScanNoPanels": "No Alarm Panel is connected yet. Give a tablet the Alarm Panel role in the RUBISE app to scan with it here."
      },
      "absence": {
        "open": "Absent…",
        "manage": "Absence…",
        "badge": "Absent",
        "badgeUntil": "Absent until {until}",
        "dialogTitle": "{name} is away",
        "explain": "Mark someone as Absent while they are away, for example on a trip. Everything comes back on its own when the absence ends.",
        "effectAlerts": "Their phones get no alarm notifications.",
        "effectDeparture": "Phone departure ignores them: their own departure rules pause, and they never block or delay arming for the others.",
        "effectSos": "SOS and duress alerts still reach them if they are an SOS recipient.",
        "effectApp": "They can still open the app, see the alarm and use their PIN.",
        "untilDate": "Until a date and time",
        "until": "Absent until",
        "untilTurnedOff": "Until someone ends it",
        "pinHelp": "An administrator PIN is needed to start, change or end an absence.",
        "pinRequired": "Enter an administrator PIN.",
        "untilInvalid": "Choose a valid date and time.",
        "untilPast": "The end must be in the future.",
        "noAdminWarning": "Every administrator would be absent, so nobody would receive security alerts such as failed PIN attempts.",
        "start": "Mark as absent",
        "update": "Save changes",
        "end": "End absence",
        "saveFailed": "The absence could not be saved.",
        "badgeOnHold": "Absent · on hold",
        "householdOnHold": "Everyone in the household would then be marked Absent, so Absent goes on hold: alarm alerts keep reaching everyone, them included, until one person's absence ends. For a trip where everyone leaves, arm Away or Vacation instead.",
        "householdUncovered": "Everyone in the household would then be marked Absent and the household safeguard is off, so nobody would be told if the alarm goes off. For a trip where everyone leaves, arm Away or Vacation instead.",
        "onHoldNow": "Everyone in the household is marked Absent, so Absent is on hold: alarm alerts reach everyone until one person's absence ends.",
        "householdUncoveredNow": "Everyone in the household is marked Absent and the household safeguard is off: nobody is told if the alarm goes off.",
        "safeguardTitle": "Absent household members",
        "safeguardExplain": "Absent is only ever set by hand. Household safeguard: if everyone with a phone or notification target in RUBISE is marked Absent, Absent goes on hold and alarm alerts keep reaching everyone. Changing this needs an administrator PIN.",
        "safeguardOn": "Household safeguard on",
        "safeguardOff": "Household safeguard off",
        "safeguardTurnOn": "Turn on the household safeguard",
        "safeguardTurnOff": "Turn off the household safeguard",
        "safeguardOffWarning": "With the safeguard off, marking everyone Absent means nobody is told if the alarm goes off."
      },
      "pinRule": "A PIN has 4 to 10 digits.",
      "guestCannotDisarm": "A guest can arm but not disarm. Choose User if they need to come in while the alarm is on."
    },
    "sos": {
      "title": "SOS / Duress",
      "description": "Configure silent duress, panic actions, emergency-only sources, incident notifications, and external SOS automation events.",
      "status": {
        "disabled": "Disabled",
        "ready": "Ready",
        "active": "Active incident",
        "acknowledged": "Acknowledged"
      },
      "profiles": {
        "duress": "Duress",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "Silent duress",
        "loudPanic": "Loud panic",
        "incidentOnly": "Incident only",
        "triggerAlarm": "Trigger alarm",
        "silentDuressDescription": "Keeps normal alarm surfaces calm while creating a hidden emergency incident and notifying trusted targets.",
        "loudPanicDescription": "Creates a visible emergency incident and sends emergency notifications. It can be paired with sirens or emergency actions.",
        "incidentOnlyDescription": "Creates and notifies an SOS/Duress incident without changing the alarm state.",
        "triggerAlarmDescription": "Creates an SOS/Duress incident and triggers the alarm through the normal alarm pipeline.",
        "silent_duress": {
          "label": "Silent duress",
          "description": "Keeps normal alarm surfaces calm while creating a hidden emergency incident and notifying trusted targets."
        },
        "loud_panic": {
          "label": "Loud panic",
          "description": "Creates a visible emergency incident and sends emergency notifications. It can be paired with sirens or emergency actions."
        },
        "incident_only": {
          "label": "Incident only",
          "description": "Creates and notifies an SOS/Duress incident without changing the alarm state."
        },
        "trigger_alarm": {
          "label": "Trigger alarm",
          "description": "Creates an SOS/Duress incident and triggers the alarm through the normal alarm pipeline."
        }
      },
      "behavior": {
        "title": "Behavior",
        "guideTitle": "Behavior guide"
      },
      "fields": {
        "clearAtPanelHelp": "A duress or SOS PIN starts an incident, and a normal PIN entered at a physical panel ends it, whatever this setting says.",
        "enabled": "Enable SOS / Duress",
        "enabledHelp": "Allows emergency PINs, configured sources, card gestures, and hardware panels to create SOS / Duress incidents.",
        "defaultDuressBehavior": "Default Duress behavior",
        "defaultDuressBehaviorHelp": "Silent duress keeps normal alarm surfaces calm while notifying trusted targets.",
        "defaultSosBehavior": "Default SOS behavior",
        "defaultSosBehaviorHelp": "Loud panic is for explicit emergency signals and can be configured to trigger the alarm.",
        "blockAudibleDuringDuress": "Keep automations quiet during duress",
        "blockAudibleDuringDuressHelp": "While a duress incident is active, automations skip steps that make sound, such as sirens, speakers, and spoken messages. Lights, webhooks, and notifications still run. If you turn this off, an automation could sound a siren and reveal that someone asked for help.",
        "unknownSoundTitle": "RUBISE cannot tell if these steps make sound",
        "unknownSoundBody": "These automation steps keep running during duress. If one drives a siren or speaker, it could reveal that someone asked for help. Check each one and remove any step that makes sound.",
        "unknownSoundMore": "And {{count}} more.",
        "includeDuressDetailsInEvents": "Include duress details in events",
        "includeDuressDetailsInEventsHelp": "Off by default, so Home Assistant events, MQTT, and ESPHome nodes show a duress incident as an ordinary silent SOS. Turn this on only for private monitoring: anything subscribed to Home Assistant events or MQTT could then see that duress was used. “SOS cleared” reactions never run for a duress incident, even with this on."
      },
      "incident": {
        "title": "Current incident status",
        "none": "No active SOS incident.",
        "activeTitle": "Emergency incident active",
        "acknowledgedTitle": "Emergency incident acknowledged",
        "started": "Started {{time}}",
        "acknowledgedBy": "Acknowledged by {{actor}} at {{time}}",
        "acknowledgeHelp": "Acknowledgement records that an admin has seen the incident. The incident remains active until cleared.",
        "acknowledgeDialogHelp": "Enter an admin PIN or enabled SOS incident control PIN to acknowledge this incident.",
        "acknowledgeAdminPinHelp": "Enter an admin PIN or a valid SOS incident control PIN that is allowed to acknowledge incidents.",
        "source": "Source: {{source}}",
        "clearHelp": "Clearing stops repeat notifications and records who resolved the emergency.",
        "clearAdminPinHelp": "Enter an admin PIN or a valid SOS incident control PIN that is allowed to clear incidents."
      },
      "pins": {
        "title": "PIN settings",
        "duressTitle": "Duress PIN",
        "duressDescription": "Use this when someone is forced to disarm the alarm. The system can appear to disarm normally while trusted contacts are notified silently and a Duress incident is recorded.",
        "duressDefaultPin": "Default Duress PIN: {{pin}}",
        "sosTitle": "SOS PIN",
        "sosDescription": "Use this for explicit panic or emergency activation. It can create a loud panic, trigger the alarm, or create an incident-only emergency depending on the selected behavior.",
        "sosDefaultPin": "Default SOS PIN: {{pin}}",
        "incidentControlSection": "Incident control",
        "incidentControlTitle": "SOS incident control PIN",
        "incidentControlDescription": "Optional PIN used to acknowledge or clear an active SOS/Duress incident from the normal alarm keypad. This PIN does not trigger SOS. It only works while an SOS/Duress incident is active.",
        "incidentControlDefaultPin": "Default SOS incident control PIN: {{pin}}",
        "incidentControlMode": "When this PIN is entered",
        "incidentControlModeHelp": "Choose what this PIN does while an SOS/Duress incident is active.",
        "incidentControlModeHelpAcknowledgeThenClear": "First valid entry acknowledges the active incident and pauses reminders. A second valid entry clears it.",
        "incidentControlModes": {
          "disabled": "Do nothing / Disabled",
          "acknowledge": "Acknowledge incident",
          "clear": "Clear incident",
          "acknowledgeThenClear": "Acknowledge first, clear on second entry"
        },
        "defaultPinHelp": "Change this PIN before relying on emergency mode. Default emergency PINs must be changed or explicitly confirmed before enabling.",
        "defaultWarning": "Default emergency PINs are easy to guess. Change Duress PIN, SOS PIN, and SOS incident control PIN before relying on SOS / Duress mode, or check \"I understand\" to allow default PINs for testing.",
        "confirmDefaultPin": "I understand and allow default emergency PINs",
        "adminPinDialogHelp": "Enter an existing admin PIN to authorize this emergency PIN change.",
        "newDuressPin": "New Duress PIN",
        "newSosPin": "New SOS PIN",
        "newIncidentControlPin": "New SOS incident control PIN",
        "defaultPinChanged": "The default PIN has been changed.",
        "offWarning": "SOS / Duress is off, so these PINs don't do anything yet."
      },
      "notifications": {
        "title": "Notifications and escalation",
        "severity": "Severity",
        "severityHelp": "Controls how SOS/Duress notifications are delivered by the existing notification engine, including per-device sound, vibration, and volume override rules.",
        "volumeOverrideTitle": "Volume override",
        "volumeOverrideHint": "Volume override is controlled per device in Notifications > Devices.",
        "openDevices": "Open notification devices",
        "repeatUntil": "Repeat notifications",
        "repeatUntilHelp": "Controls when emergency reminders stop.",
        "repeatInterval": "Repeat interval (seconds)",
        "repeatIntervalHelp": "Minimum 30 seconds. Default is 300 seconds.",
        "groupsHelp": "Notification groups that receive SOS / Duress incidents.",
        "devicesHelp": "Direct notification devices that receive SOS / Duress incidents.",
        "peopleLabel": "People to notify",
        "peopleHelp": "Each person is told on every phone assigned to them. A phone with both apps is told once, through the RUBISE app.",
        "personNoPhone": "No phone assigned. Assign one in Users.",
        "noPeople": "No enabled users yet. Add people in Users.",
        "moreTargets": "More targets",
        "moreTargetsCount": "More targets ({{count}} chosen)",
        "moreTargetsHelp": "Notification groups and single phones, for setups that don't go by person.",
        "volumeOverrideCompanionHint": "Applies to Companion app phones only, set per device in Notifications > Devices. RUBISE app phones use the alarm sound set in the app."
      },
      "acknowledgement": {
        "title": "Acknowledgement behavior",
        "description": "Acknowledgement confirms that the incident has been seen. It does not clear the emergency by itself.",
        "stopReminders": "Acknowledgement stops repeat reminders",
        "stopRemindersHelp": "Default on. The incident remains active, but reminder notifications stop after acknowledgement.",
        "stopEscalation": "Acknowledgement stops escalation",
        "stopEscalationHelp": "Default off. Leave escalation active unless your workflow treats acknowledgement as enough to stop escalation.",
        "sendConfirmation": "Send acknowledgement confirmation",
        "sendConfirmationHelp": "Send a result confirmation back to the device that acknowledged the incident when actionable confirmations are enabled.",
        "requirePin": "Require PIN to acknowledge",
        "requirePinHelp": "When enabled, acknowledging from this panel requires an admin PIN or enabled SOS incident control PIN."
      },
      "repeat": {
        "never": "Do not repeat",
        "acknowledged": "Until acknowledged",
        "cleared": "Until cleared"
      },
      "readiness": {
        "title": "Emergency readiness",
        "description": "Use this checklist before relying on SOS / Duress in a real emergency. It is only a guide; the backend still enforces all security rules.",
        "readyBadge": "Ready",
        "warningBadgeOne": "1 item",
        "warningBadgeMany": "{{count}} items",
        "summaryReady": "Core SOS / Duress settings look ready.",
        "summaryWarningOne": "1 item may need review before this is relied on.",
        "summaryWarnings": "{{count}} items may need review before this is relied on.",
        "privacyTitle": "Silent duress privacy",
        "privacyDesc": "Silent duress keeps normal alarm surfaces calm. Admin/config UI can still show incidents for safety and audit review.",
        "systemEnabledTitle": "SOS / Duress enabled",
        "systemEnabledDesc": "Emergency PINs, sources, gestures, and panel intents can create incidents.",
        "systemDisabledTitle": "SOS / Duress disabled",
        "systemDisabledDesc": "Emergency signals will not create SOS / Duress incidents until the feature is enabled.",
        "duressReadyTitle": "Duress PIN ready",
        "duressReadyDesc": "The Duress PIN is enabled and is not using the default emergency PIN.",
        "duressDefaultTitle": "Duress PIN is still default",
        "duressDefaultDesc": "Change the Duress PIN or explicitly confirm the default before enabling this for real use.",
        "duressDisabledTitle": "Duress PIN disabled",
        "duressDisabledDesc": "Forced-disarm duress by PIN is off. Other emergency sources can still be used if enabled.",
        "sosReadyTitle": "SOS PIN ready",
        "sosReadyDesc": "The SOS PIN is enabled and is not using the default emergency PIN.",
        "sosDefaultTitle": "SOS PIN is still default",
        "sosDefaultDesc": "Change the SOS PIN or explicitly confirm the default before enabling this for real use.",
        "sosDisabledTitle": "SOS PIN disabled",
        "sosDisabledDesc": "Explicit emergency activation by SOS PIN is off. Other emergency sources can still be used if enabled.",
        "notificationsReadyTitle": "Notifications available",
        "notificationsReadyDesc": "SOS / Duress can use the existing notification engine and device delivery rules.",
        "notificationsDisabledTitle": "Notifications disabled",
        "notificationsDisabledDesc": "Emergency incidents can still be recorded, but notifications may not reach anyone.",
        "targetsReadyTitle": "Notification targets selected",
        "targetsReadyDesc": "Configured groups or devices will receive SOS / Duress notifications.",
        "targetsMissingTitle": "No SOS / Duress targets selected",
        "targetsMissingDesc": "Choose at least one notification group or device so trusted contacts are alerted.",
        "testReadyTitle": "Test sent recently",
        "testReadyDesc": "A config-panel SOS / Duress test exists in the audit log.",
        "testMissingTitle": "No recent test found",
        "testMissingDesc": "Send a test incident after configuring targets and device delivery behavior.",
        "repeatReadyTitle": "Repeat reminders enabled",
        "repeatReadyDesc": "Active incidents will repeat until the configured stop condition.",
        "repeatOffTitle": "Repeat reminders off",
        "repeatOffDesc": "Emergency notifications are sent once unless another incident action occurs.",
        "clearProtectedTitle": "Clear requires admin PIN",
        "clearProtectedDesc": "Clearing an active incident requires admin confirmation.",
        "clearUnprotectedTitle": "Clear does not require admin PIN",
        "clearUnprotectedDesc": "Incidents can be cleared from this panel without entering an admin PIN.",
        "sourcesReadyTitle": "Emergency sources configured",
        "sourcesReadyDesc": "At least one dedicated sensor or hardware source can create incidents.",
        "sourcesMissingTitle": "No emergency sources configured",
        "sourcesMissingDesc": "This is fine if you only use emergency PINs or card gestures.",
        "warningBadgeMany_one": "{{count}} item",
        "summaryWarnings_one": "{{count}} item may need review before this is relied on."
      },
      "testing": {
        "title": "Testing and delivery preview",
        "summary": "Preview who will be notified and send deliberate test incidents.",
        "description": "Use this before relying on SOS / Duress. Tests create audit entries but are marked as config-panel tests.",
        "severity": "Severity",
        "targets": "Will notify",
        "repeat": "Repeat policy",
        "lastTest": "Last test",
        "noLastTest": "No test incident sent yet",
        "lastTestBadge": "Tested",
        "noTestBadge": "Not tested",
        "noTargets": "No targets selected",
        "moreTargets": "+ {{count}} more",
        "deliveryTitle": "Device delivery behavior",
        "deliveryDesc": "SOS / Duress uses the existing notification engine, including per-device sound, vibration, language, and volume override settings.",
        "confirm": "This sends real notifications to everyone who receives SOS / Duress incidents and creates a test incident. Clear it when you are done.",
        "send": "Send test"
      },
      "escalation": {
        "summary": "SOS / Duress escalation is configured in Notifications. It only runs if an incident remains active after the escalation delay.",
        "openSettings": "Open escalation settings"
      },
      "sources": {
        "title": "Emergency sources",
        "description": "Dedicated sensors and hardware inputs can create SOS / Duress incidents without becoming normal alarm controls.",
        "addTitle": "Add emergency source",
        "editTitle": "Edit emergency source",
        "profile": "Profile",
        "behavior": "Behavior",
        "participation": "Alarm participation",
        "emergencyOnly": "Emergency-only source",
        "alsoAlarmSensor": "Also alarm sensor",
        "emergencyOnlyHelp": "Emergency-only sources are moved to a hidden non-triggering SOS zone. Use also-alarm-sensor only if this same input should participate in normal alarm modes."
      },
      "haEvents": {
        "title": "Home Assistant events",
        "description": "SOS/Duress incidents also emit Home Assistant events so advanced users can build automations outside RUBISE Home Alarm.",
        "expand": "Show event names"
      },
      "actions": {
        "acknowledge": "Acknowledge",
        "clearIncident": "Clear incident",
        "setDuressPin": "Set Duress PIN",
        "setSosPin": "Set SOS PIN",
        "setIncidentControlPin": "Set SOS control PIN",
        "addSource": "Add source",
        "testDuress": "Test Duress incident",
        "testSos": "Test SOS incident"
      },
      "recent": {
        "title": "Recent incidents",
        "description": "Recent SOS/Duress activity shown for quick review. Audit records are kept even when this list is cleared.",
        "displayWindow": "Recent incident display window",
        "displayWindowHelp": "Controls how long cleared incidents remain visible in this list. It does not delete audit records.",
        "displayWindow7": "7 days",
        "displayWindow14": "14 days",
        "displayWindow30": "30 days",
        "displayWindowAll": "All",
        "clear": "Clear recent incidents",
        "clearConfirmTitle": "Clear recent incidents?",
        "clearConfirmBody": "This only hides cleared incidents from the SOS / Duress recent list. Audit records and alarm history are kept.",
        "empty": "No recent incidents to show.",
        "emptyAfterClear": "Cleared incidents are still retained in audit history."
      },
      "incidents": {
        "duressCreated": "Duress incident created",
        "sosCreated": "SOS incident created",
        "cleared": "SOS incident cleared",
        "acknowledged": "SOS incident acknowledged",
        "event": "SOS / Duress event",
        "testIncident": "Test incident",
        "sourceLine": "Source: {{source}}",
        "actorLine": "Source: {{source}} · By: {{actor}}",
        "acknowledgeAdminPinHelp": "Enter an admin PIN or a valid SOS incident control PIN that is allowed to acknowledge incidents.",
        "clearAdminPinHelp": "Enter an admin PIN or a valid SOS incident control PIN that is allowed to clear incidents.",
        "statusCreated": "Active",
        "statusAcknowledged": "Acknowledged",
        "statusCleared": "Cleared",
        "statusHeldBack": "Kept quiet"
      },
      "audit": {
        "sos_triggered": "Incident created",
        "sos_cleared": "Incident cleared",
        "sos_acknowledged": "Incident acknowledged",
        "sos_pin_changed": "SOS PIN changed",
        "duress_pin_changed": "Duress PIN changed",
        "ack_clear_pin_changed": "SOS incident control PIN changed",
        "sos_acknowledged_by_incident_control_pin": "Incident acknowledged with SOS incident control PIN",
        "sos_cleared_by_incident_control_pin": "Incident cleared with SOS incident control PIN",
        "sos_incident_control_pin_rejected": "SOS incident control PIN rejected",
        "sos_notification_action_rejected": "SOS notification action rejected",
        "sos_clear_policy_changed": "Clear policy changed",
        "sos_audible_action_blocked": "Automation step kept quiet during duress"
      },
      "errors": {
        "pinMin6": "Emergency PIN must be at least 6 digits",
        "pickSource": "Pick a managed emergency source first",
        "confirmDefaultDuressPin": "Change the Duress PIN or check \"I understand\" before enabling Duress PIN.",
        "confirmDefaultSosPin": "Change the SOS PIN or check \"I understand\" before enabling SOS PIN.",
        "confirmDefaultIncidentControlPin": "Change the SOS incident control PIN or check \"I understand\" before enabling it."
      },
      "recipients": {
        "title": "Who gets told",
        "noOneElse": "No one else would be told. Add another phone or person.",
        "noOneElseHelp": "You can still save. A one-person home can rely on sirens or automations.",
        "affected": "Affects: {{ways}}",
        "checking": "Checking who would be told...",
        "unavailable": "Could not check who would be told.",
        "unavailableHelp": "This does not confirm that anyone would be told.",
        "nobodyElse": "No one else",
        "viaEscalation": "{{name}} (later, if not cleared)",
        "noWays": "No way to start SOS is on yet.",
        "phoneWay": "SOS button on {{name}}",
        "pill": "Check who is told",
        "personNoPhone": "{{name}} has no phone that can receive alerts.",
        "personDisabled": "{{name}} is disabled or no longer exists."
      },
      "guide": {
        "howItEnds": "To end an incident, enter a normal PIN at a wall panel or keypad, even if the alarm already shows Disarmed.",
        "open": "Guided setup",
        "stepOf": "Step {{step}} of {{total}}: {{title}}",
        "stepStart": "How it starts",
        "stepAction": "What it does",
        "stepWho": "Who is told",
        "stepTest": "Safe test",
        "testHelp": "This sends a test notice to these phones. No siren, no alarm, and no incident.",
        "testSend": "Send test",
        "checkReceipts": "Check receipts",
        "sent": "Sent",
        "received": "Received",
        "unknown": "Not confirmed",
        "failed": "Not received",
        "cooldown": "Wait a few seconds, then try again.",
        "testFailed": "The test could not be sent."
      }
    },
    "escalation": {
      "title": "Escalation",
      "description": "Configure additional notifications if an alarm or SOS incident remains unresolved. Default targets are notified immediately as before; escalation targets are contacted only after the delay.",
      "enabled": "Enable escalation",
      "delayValue": "{{seconds}}s delay",
      "delay": {
        "label": "Escalate after",
        "default": "Default is 600 seconds (10 minutes). Minimum is 60 seconds."
      },
      "targets": "Escalation targets",
      "targetsHelp": "Choose extra notification groups or individual devices to contact only during escalation.",
      "targetCount": "{{count}} targets",
      "groups": "Notification groups",
      "devices": "Individual devices",
      "severity": "Severity",
      "fireEvent": "Fire Home Assistant event",
      "eventName": "Event name",
      "eventHelp": "Advanced automations can listen for this Home Assistant event.",
      "stopWhenAcknowledged": "Stop when acknowledged",
      "alarm": {
        "title": "Alarm escalation",
        "description": "Escalate when the alarm remains triggered after the delay.",
        "flowHelp": "Normal alarm targets are notified immediately. Escalation targets are notified only if the alarm remains active after the delay."
      },
      "sos": {
        "title": "SOS / Duress escalation",
        "description": "Escalate when an SOS or duress incident remains active after the delay.",
        "flowHelp": "Normal SOS targets are notified immediately. Escalation targets are notified only if the incident is still active after the delay."
      },
      "repeat": {
        "enabled": "Repeat escalation",
        "interval": "Repeat every",
        "maxRepeats": "Maximum repeats",
        "maxRepeatsHelp": "0 means keep repeating until the alarm or incident is resolved."
      },
      "warning": {
        "title": "Use escalation carefully",
        "body": "Escalation can notify additional people or trigger external automations if an alarm or SOS incident remains unresolved. Test the workflow and make sure recipients understand what the message means.",
        "silentDuress": "Escalating silent duress can reveal emergency status to more recipients or automations. Only escalate to trusted targets.",
        "autoReset": "These modes reset the alarm before the delay ends, so it never escalates: {modes}. Use a shorter delay, or turn off “Auto-reset after timeout” for these modes."
      },
      "test": {
        "alarmNotification": "Test alarm escalation notification",
        "sosNotification": "Test SOS escalation notification",
        "event": "Fire test escalation event",
        "success": "Escalation test sent.",
        "failed": "Escalation test failed."
      },
      "history": {
        "alarmScheduled": "Alarm escalation scheduled",
        "alarmCancelled": "Alarm escalation cancelled",
        "alarmSent": "Alarm escalation sent",
        "sosScheduled": "SOS escalation scheduled",
        "sosCancelled": "SOS escalation cancelled",
        "sosSent": "SOS escalation sent"
      },
      "events": {
        "alarmEscalated": "Alarm escalated",
        "sosEscalated": "SOS escalated"
      },
      "errors": {
        "noTargets": "Choose escalation targets or enable the Home Assistant event.",
        "invalidDelay": "Escalation delay must be at least 60 seconds.",
        "targetMissing": "One or more escalation targets no longer exists."
      },
      "targetCount_one": "{{count}} target",
      "people": "People"
    },
    "modes": {
      "title": "Modes",
      "subtitle": "Compare and configure how each armed mode protects zones, handles timing, and excludes individual sensors.",
      "sharedZones": "Shared across zones",
      "expand": "Expand mode details",
      "collapse": "Collapse mode details",
      "summary": {
        "label": "Mode configuration summary",
        "modes": "Modes",
        "enabled": "Enabled modes",
        "zonesUsed": "Zones used",
        "customDelays": "Custom delays",
        "exceptions": "Sensor exceptions"
      },
      "sections": {
        "identity": "Mode identity",
        "identityHelp": "Set the display label and choose whether protected sensor activity triggers immediately or starts an entry delay.",
        "protection": "Protection",
        "timing": "Timing",
        "notifications": "Alarm notifications",
        "notificationsHelp": "Choose the severity used when this mode triggers and for later still-triggered reminders. Entry Delay and unrelated notifications keep their own policy.",
        "zoneDelays": "Zone delays",
        "exceptions": "Sensor exceptions",
        "impact": "Configuration impact",
        "impactHelp": "These figures describe potentially protected sensors from the current configuration. Live availability and alarm conditions are evaluated when the mode is used."
      },
      "card": {
        "zoneCount": "{{count}} active zones",
        "sensorCount": "{{count}} sensors",
        "customDelayCount": "{{count}} custom delays",
        "exceptionCount": "{{count}} exceptions",
        "noProtectedZones": "No protected zones",
        "noProtectedZonesHelp": "This mode currently has no active protection zones. It can arm, but normal zone sensors will not trigger it.",
        "includesUnassigned": "Includes unassigned sensors",
        "unassignedWarning": "Unassigned sensors are included. New or unorganized sensors may affect this mode until they are assigned to a normal zone.",
        "emptyZone": "Empty zone",
        "noZonesConfigured": "No protection zones are configured yet. Create zones before relying on this mode.",
        "activateZoneForDelay": "Activate a zone in Protection before setting a zone-specific delay.",
        "noSensorsConfigured": "No sensors are available for mode-specific exceptions.",
        "redundantException": "Not currently in an active zone; kept for future configuration",
        "alwaysOnSensor": "In an Always on zone; always active",
        "potentiallyProtected": "Potentially protected sensors",
        "activeExceptions": "Exceptions in active zones",
        "sensorCount_one": "{{count}} sensor",
        "exceptionCount_one": "{{count}} exception",
        "zoneCount_one": "{{count}} active zone"
      },
      "labels": {
        "disarmed": "Disarmed",
        "armed_home": "Armed home",
        "armed_away": "Armed away",
        "armed_night": "Armed night",
        "armed_vacation": "Armed vacation",
        "armed_custom_bypass": "Custom bypass",
        "triggered": "Triggered",
        "pending": "Pending",
        "arming": "Arming",
        "arming_home": "Arming home",
        "arming_away": "Arming away",
        "sos_triggered": "SOS / Duress triggered",
        "sos_cleared": "SOS / Duress cleared"
      },
      "exitDelay": "Exit delay",
      "entryDelay": "Entry delay",
      "triggerDelay": "Trigger delay",
      "enabled": "Mode enabled",
      "fields": {
        "modeLabel": "Mode label",
        "modeLabelDescription": "Optional custom name shown in the panel and Smart Alarm Card. Leave empty to use the translated default for the selected language.",
        "useTranslatedDefault": "Use translated default",
        "triggerType": "Trigger type",
        "triggerTypeDescription": "Instant triggers immediately. Entry delay gives you time to disarm before the alarm fires.",
        "exitDelaySeconds": "Exit delay (seconds)",
        "exitDelayDescription": "Time to leave before this mode becomes armed.",
        "entryDelaySeconds": "Time to disarm after an entry-delay zone is triggered.",
        "triggerTimeoutSeconds": "Trigger timeout (seconds)",
        "triggerTimeoutDescription": "How long the alarm can stay triggered before auto-reset.",
        "autoResetAfterTimeout": "Auto-reset after timeout",
        "autoResetDescription": "When off, the alarm stays triggered until disarmed.",
        "activeZonesAndDelays": "Active zones",
        "excludedSensors": "Sensor exceptions",
        "excludedSensorsDescription": "Exclude individual sensors from this mode only when zone selection is not enough.",
        "delay": "Delay",
        "delayMinusOne": "Use mode delay",
        "zoneDelayDescription": "Choose which zones are protected in this mode."
      },
      "delays": {
        "title": "Timing",
        "edit": "Set exit time, entry time, and alarm duration.",
        "exitDelay": "Exit delay",
        "entryDelay": "Entry delay",
        "triggerTimeout": "Trigger timeout",
        "autoReset": "Auto-reset after timeout",
        "summary": "Exit: {exit}s · Entry: {entry}s · Trigger timeout: {timeout}",
        "stayTriggeredUntilDisarmed": "Alarm stays triggered until disarmed.",
        "untilDisarmed": "Until disarmed"
      },
      "zoneDelays": {
        "title": "Zone delays",
        "description": "Set different entry delays for individual zones.",
        "sharedSensorHelp": "When a sensor belongs to multiple active zones, every containing zone must give it the same effective delay. Align those zone delays before saving the mode.",
        "edit": "Edit zone delays",
        "useModeDefault": "Use mode delay",
        "instant": "Instant",
        "custom": "Custom delay",
        "customSeconds": "Custom delay seconds",
        "inactive": "Not active",
        "summary": {
          "default": "Uses mode delay",
          "instant": "Instant",
          "custom": "Custom delay: {seconds}s"
        },
        "validation": {
          "invalid": "Enter a custom delay in seconds."
        }
      },
      "triggerTypes": {
        "instant": "Instant",
        "entry": "Entry delay"
      },
      "notificationSeverity": {
        "label": "Alarm notification severity",
        "description": "Applies to Alarm Triggered and Still-Triggered Reminder notifications for incidents started in this mode. Explicit Message Editor delivery behavior takes precedence.",
        "cardSummary": "Notifications: {{severity}}",
        "options": {
          "device_default": "Use notification device default",
          "info": "Info",
          "warning": "Warning",
          "critical": "Critical",
          "emergency": "Emergency"
        },
        "help": {
          "device_default": "Each destination uses its own default notification mode unless Message Editor explicitly overrides it.",
          "info": "Uses each destination's configured Info behavior.",
          "warning": "Uses each destination's configured Warning behavior.",
          "critical": "Uses each destination's configured Critical behavior. Review sound and volume override settings before relying on it.",
          "emergency": "Uses each destination's configured Emergency behavior. This may use the strongest configured delivery treatment."
        }
      },
      "openSensors": {
        "title": "Open doors and windows",
        "description": "What RUBISE does when a door, window, or other contact is open while arming. Motion sensors are not checked.",
        "promptLabel": "When you arm from the Smart Alarm Card",
        "prompt": {
          "confirm": "Ask to confirm",
          "confirmHelp": "List the open sensors and arm only after you choose Arm anyway.",
          "warn": "Arm, then warn",
          "warnHelp": "Arm straight away and show which sensors are open."
        },
        "armedLabel": "If a sensor is still open when the alarm arms",
        "armed": {
          "bypass": "Bypass it until it closes",
          "bypassHelp": "The alarm arms, sends an Armed with open sensors notification, and ignores that sensor until it closes. Then it protects normally.",
          "violation": "Treat it as an opening",
          "violationHelp": "An open entry sensor starts the entry delay and an open instant sensor triggers the alarm, as if it had just opened."
        },
        "unattendedNote": "Schedules, phone departure, MQTT, NFC tags, and HomeKit or Google cannot ask, so they arm and warn. App widgets and notification buttons arm and warn too.",
        "allowedTitle": "Allowed open",
        "allowedDescription": "Contacts that may stay open in this mode, such as a bedroom door at night. They are never reported, and while open they stay bypassed until they close.",
        "notProtectedInMode": "not protected in this mode",
        "noContacts": "No door, window, or contact sensors are configured."
      }
    },
    "zones": {
      "title": "Zones",
      "subtitle": "Organize alarm sensors into clear protection areas and review how each zone participates in armed modes.",
      "addZone": "Add zone",
      "editZone": "Edit zone",
      "noZones": "No zones configured",
      "zoneName": "Zone name",
      "zoneNameRequired": "Zone name is required",
      "options": {
        "title": "Zone behavior"
      },
      "alwaysOn": {
        "label": "Always on (24-hour)",
        "help": "Sensors in this zone trigger the alarm at once in every state, including Disarmed and during exit or entry delays. No mode can turn them off. Use it for gas, water or tamper sensors that must sound the siren.",
        "warning": "The alarm, sirens and Alarm Reactions will go off day and night, including while you are home and disarmed. Only add sensors that must always raise the alarm.",
        "badge": "Always on",
        "impact": "Instant in every state, including Disarmed"
      },
      "confirmation": {
        "label": "Needs a second sensor",
        "help": "A single sensor does not trigger the alarm. A different sensor in this zone must also trip within the window. Cuts false alarms from one faulty or oversensitive sensor.",
        "notWithAlwaysOn": "Not available for an Always on zone, which triggers at once.",
        "window": "Confirmation window",
        "note": "One trip on its own is only recorded in history. A single door contact in this zone will not trigger the alarm by itself.",
        "needsTwo": "Two-sensor confirmation needs at least two sensors in the zone.",
        "windowRange": "The confirmation window must be 10 to 600 seconds.",
        "badge": "Second sensor within {seconds}s"
      },
      "deleteZone": "Delete zone",
      "sensorsInZone": "Sensors in this zone",
      "noSensorsDiscovered": "No sensors discovered yet",
      "assignedSensors": "Assigned sensors",
      "sensorCount": "{{count}} sensors",
      "unassignedDescription": "{{count}} sensors not in any zone",
      "noSensors": "No sensors assigned",
      "emptyZoneHelp": "Assign sensors now or keep this zone ready for future devices.",
      "modeCount": "{{count}} active modes",
      "entryDelayCount": "{{count}} with entry delay",
      "notUsedByModes": "This zone is not used by any enabled arm mode.",
      "notUsedByModesShort": "Not used by modes",
      "modeImpact": "Mode impact",
      "modeImpactHelp": "A zone membership change affects every enabled mode that protects this zone.",
      "entryDelay": "Entry delay",
      "instant": "Instant",
      "customDelay": "{{seconds}} s custom",
      "manageSensors": "Manage sensors",
      "assignSensors": "Assign sensors",
      "reviewModes": "Review modes",
      "unassignedWarning": "These sensors have no zone, so they count in every arm mode. Choose a zone for each one.",
      "unassignedEmpty": "All discovered sensors are assigned",
      "unassignedHelp": "New sensors that are not yet assigned will appear here.",
      "sensorPickerHelp": "Choose the sensors protected by this zone. A sensor may belong to more than one normal zone.",
      "alsoBelongsTo": "Also belongs to {{zones}}",
      "zoneIdentity": "Zone identity",
      "membershipWarning": "Changing membership affects {{count}} enabled modes that use this zone. Review their protection after saving.",
      "overlapReview": {
        "title": "Confirm shared sensor membership",
        "body": "These sensors already belong to another normal zone. Review the shared protection before saving.",
        "warning": "Activating any zone that contains a shared sensor protects that physical sensor. One event is evaluated only once.",
        "memberships": "Zones: {{zones}}",
        "modes": "Potentially affected modes: {{modes}}",
        "delayConflictTitle": "Align zone delays before saving",
        "delayConflict": "{{sensor}} has conflicting effective delays in {{mode}}: {{zones}}.",
        "confirm": "Confirm shared membership",
        "back": "Back"
      },
      "expand": "Expand zone details",
      "collapse": "Collapse zone details",
      "summary": {
        "label": "Zone configuration summary",
        "zones": "Zones",
        "assigned": "Assigned sensors",
        "unassigned": "Unassigned sensors",
        "empty": "Empty zones"
      },
      "emptyState": {
        "title": "Create your first protection zone",
        "body": "Zones group sensors into areas that armed modes can protect. Add a zone now, then assign discovered sensors."
      },
      "deleteDialog": {
        "title": "Delete zone",
        "question": "Delete {{zone}}? Review the impact before continuing.",
        "sensors": "Sensors with no other zone become unassigned",
        "modes": "Enabled modes use this zone",
        "delays": "Custom delay references",
        "result": "The sensors themselves are kept. A sensor becomes unassigned only when it has no other normal zone membership. Alarm modes and timing settings are not otherwise changed.",
        "confirm": "Delete zone"
      },
      "builtin": {
        "entrance": "Entrance",
        "perimeter": "Perimeter",
        "interior": "Interior",
        "unassigned": "Unassigned"
      },
      "sensorCount_one": "{{count}} sensor",
      "unassignedDescription_one": "{{count}} sensor not in any zone",
      "modeCount_one": "{{count}} active mode",
      "chooseZone": "Choose a zone",
      "elsewhere": {
        "updated": "This zone was just changed somewhere else. Those changes are now shown here too.",
        "conflict": "This was also changed somewhere else: {{changes}}. Saving keeps your version.",
        "deleted": "This zone was deleted somewhere else. Close this window to continue."
      },
      "alertOnlyMember": "Alert-only now: it notifies but doesn't sound the alarm. Tick it to move it into this zone.",
      "zoneNameTaken": "There is already a zone called \"{{name}}\". Choose another name."
    },
    "sensorTypes": {
      "door": "Door",
      "contact": "Contact",
      "window": "Window",
      "pir": "Motion (PIR)",
      "motion": "Motion",
      "rf": "RF Signal",
      "remote": "Remote / Button",
      "vibration": "Vibration",
      "smoke": "Smoke",
      "co": "Carbon monoxide",
      "water": "Water",
      "unknown": "Unknown",
      "camera": "Camera",
      "garage_door": "Garage door",
      "garage": "Garage door",
      "opening": "Opening",
      "laser": "Laser beam",
      "glass_break": "Glass break",
      "tamper": "Tamper",
      "gas": "Gas",
      "moisture": "Water leak",
      "leak": "Water leak",
      "occupancy": "Occupancy",
      "presence": "Presence",
      "heat": "Heat",
      "sound": "Sound",
      "safety": "Safety"
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge internal",
      "externalRfBridge": "RF Bridge external",
      "mqtt": "MQTT",
      "haEntity": "HA Entity",
      "camera": "Camera",
      "custom": "Custom",
      "unknown": "Unknown",
      "unmanaged": "Unmanaged"
    },
    "sensors": {
      "title": "Sensors",
      "guidedTest": {
        "title": "Guided alarm test",
        "subtitle": "Verify sensors, credentials, delays, notifications, and outputs in a controlled shadow session.",
        "notReady": "The test cannot start until the readiness checks pass.",
        "waiting": "Waiting for physical sensor activity...",
        "events": "Observed events",
        "shadow": {
          "title": "Shadow test: the live alarm stays disarmed",
          "body": "Selected physical sensor and credential events are observed without starting entry delay, triggering the alarm, running recipes, or controlling hardware."
        },
        "errors": {
          "acknowledge": "Acknowledge the shadow-test safety limitation before starting.",
          "popupBlocked": "The browser blocked the print window. Allow pop-ups for Home Assistant and try again."
        },
        "readiness": {
          "warningTitle": "Readiness warning",
          "alarm_not_disarmed": "Disarm the alarm before starting a guided test.",
          "alarm_transition_or_incident_active": "Wait for the active alarm transition or incident to finish.",
          "sos_incident_active": "Resolve the active SOS or duress incident before testing.",
          "system_restore_active": "Wait for the system restore operation to finish.",
          "session_already_active": "A guided test session is already active.",
          "credential_enrollment_active": "Credential enrollment is active and may affect credential observations.",
          "rf_pairing_active": "RF pairing is active and may affect sensor observations."
        },
        "setup": {
          "session": "Test session setup",
          "presets": "Quick test presets",
          "sessionType": "Session type",
          "name": "Session name",
          "namePlaceholder": "Installation test",
          "duration": "Session duration",
          "mode": "Reference arm mode",
          "noMode": "No reference mode",
          "phases": "Test phases",
          "zones": "Zones",
          "sensors": "Sensors",
          "credentials": "Credentials and readers",
          "credentialsHelp": "Choose the real credentials and readers that may be presented during the shadow session.",
          "readers": "Credential readers",
          "outputs": "Notifications and outputs",
          "outputsHelp": "Choose optional notification and output targets. Notifications use the normal delivery pipeline. A selected output runs only after explicit confirmation and administrator PIN authorization.",
          "notificationTarget": "Notification target",
          "actionTargets": "Action and siren targets",
          "acknowledge": "I understand this is a shadow test and the real alarm remains disarmed."
        },
        "presets": {
          "full_installation": "Full installation",
          "sensors": "All alarm sensors",
          "credentials": "Credentials and readers",
          "notifications": "Notifications only",
          "actions": "Sirens and actions only"
        },
        "sessionTypes": {
          "full_installation": "Full installation",
          "selected_zones": "Selected zones",
          "selected_sensors": "Selected sensors",
          "post_maintenance": "Post-maintenance check",
          "failed_items_retest": "Retest failed items"
        },
        "actions": {
          "run": "Run guided test",
          "sessions": "Test sessions",
          "start": "Start test",
          "resume": "Resume",
          "pause": "Pause",
          "finish": "Finish test",
          "needsReview": "Needs review",
          "inaccessible": "Mark inaccessible",
          "skip": "Skip",
          "retest": "Retest",
          "rehearseDelays": "Run shadow delay rehearsal",
          "sendNotification": "Send test notification",
          "confirmOutput": "Run a focused live test of {target}? The selected device may switch, sound, or move. The alarm state will not change.",
          "liveTitle": "Focused live output test",
          "liveWarning": "This optional test can activate the selected device. It requires explicit confirmation and an administrator PIN. It never arms or disarms RUBISE.",
          "adminPin": "Administrator PIN",
          "testOutput": "Run focused test",
          "none": "No action or siren target was selected for this session."
        },
        "confirm": {
          "finish": "Finish this guided test and create its report?",
          "finishIncomplete": "{{count}} selected sensors are still incomplete. Finish the test and record them as needing attention?",
          "cancel": "Cancel this guided test? Observations already collected will remain in its report."
        },
        "tabs": {
          "session": "Test session",
          "reports": "Reports"
        },
        "phases": {
          "walk_test": "Sensor walk test",
          "delays": "Delay review",
          "credentials": "Credential test",
          "notifications": "Notification review",
          "actions": "Action and output review",
          "review": "Final review"
        },
        "phaseHelp": {
          "walk_test": "Activate each selected physical sensor. Contacts must be opened and closed; motion sensors need one activation.",
          "delays": "Review the selected mode's entry and exit timing without starting a live countdown.",
          "credentials": "Present approved credentials through their normal readers. The scan is observed but no alarm action runs.",
          "notifications": "Review routing and use the existing controlled notification test when delivery verification is required.",
          "actions": "Review sirens, relays, MQTT, ESPHome, and recipe outputs. This shadow session does not activate them.",
          "review": "Confirm results, limitations, and follow-up work before completing the report."
        },
        "phaseResult": {
          "reviewed": "Reviewed in shadow mode; controlled live confirmation may still be required.",
          "inaccessible": "Could not be safely reached during this session."
        },
        "credentials": {
          "waiting": "Present a real credential at a configured reader. Recognition is recorded, but no alarm action will run."
        },
        "delays": {
          "mode": "Reference mode",
          "exit": "Exit delay",
          "entry": "Entry delay",
          "trigger": "Trigger delay",
          "noMode": "Select a reference mode when creating the session to rehearse its timing configuration."
        },
        "notifications": {
          "none": "No notification target was selected for this session."
        },
        "unknownReader": "Unknown reader",
        "session": {
          "expires": "Session expires {{value}}"
        },
        "metrics": {
          "total": "Selected",
          "passed": "Passed",
          "progress": "Progress",
          "attention": "Needs attention",
          "credentials": "Credentials observed"
        },
        "status": {
          "waiting": "Waiting",
          "in_progress": "In progress",
          "passed": "Passed",
          "needs_review": "Needs review",
          "skipped": "Skipped",
          "inaccessible": "Inaccessible",
          "recognized": "Recognized",
          "denied": "Denied",
          "starting": "Starting",
          "active": "Active",
          "paused": "Paused",
          "completed": "Completed",
          "cancelled": "Cancelled",
          "expired": "Expired",
          "failed": "Failed",
          "unavailable": "Unavailable",
          "idle": "Not running"
        },
        "event": {
          "start": "Test started",
          "pause": "Test paused",
          "resume": "Test resumed",
          "finish": "Test finished",
          "cancel": "Test cancelled",
          "sensor_observed": "Physical sensor observed",
          "credential_observed": "Credential observed",
          "observation_ignored": "Unsafe observation ignored",
          "out_of_scope_sensor_observed": "Out-of-scope sensor observed safely",
          "phase_result": "Phase result recorded",
          "needs_review": "Sensor marked for review",
          "skip": "Sensor skipped",
          "inaccessible": "Sensor marked inaccessible",
          "retest_sensor": "Sensor retest started"
        },
        "reports": {
          "empty": "No guided test reports are available yet.",
          "json": "Download JSON",
          "csv": "Download CSV"
        }
      },
      "modern": {
        "title": "Sensors",
        "subtitle": "Manage sensor identity, source bindings, alarm participation, zones, activity, and diagnostics.",
        "addSensor": "Add sensor",
        "addFromHa": "Add from Home Assistant",
        "addMqtt": "Add MQTT sensor",
        "addCustom": "Add custom sensor",
        "pairRf": "Pair RF sensor",
        "search": "Search sensors",
        "lastActivity": "Last activity: {{value}}",
        "summary": {
          "label": "Sensor summary",
          "total": "Managed sensors",
          "enabled": "Enabled",
          "disabled": "Disabled",
          "unassigned": "Unassigned",
          "alertOnly": "Alert-only",
          "attention": "Need attention"
        },
        "filters": {
          "source": "Filter by source",
          "status": "Filter by status",
          "all": "All",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "camera": "Camera",
          "custom": "Custom",
          "unmanaged": "Unmanaged",
          "event_mappings": "Event mappings"
        },
        "status": {
          "all": "All statuses",
          "enabled": "Enabled",
          "disabled": "Disabled",
          "alert_only": "Alert-only",
          "unassigned": "Unassigned",
          "needs_attention": "Needs attention"
        },
        "groups": {
          "count": "{{count}} items",
          "attention": "{{count}} need attention",
          "integrated_rf_bridge": {
            "title": "Integrated RF Bridge Sensors",
            "description": "Paired sensors owned by the integrated RF Bridge."
          },
          "mqtt": {
            "title": "MQTT Sensors",
            "description": "Sensors driven by generic MQTT events or state-topic bindings."
          },
          "ha_entity": {
            "title": "Home Assistant Entity Sensors",
            "description": "Home Assistant entities bound as alarm inputs."
          },
          "camera": {
            "title": "Camera Sensors",
            "description": "Camera detections managed through the central sensor pipeline."
          },
          "custom": {
            "title": "Custom Sensors",
            "description": "Manual and external integration sensors managed directly by RUBISE."
          },
          "unmanaged": {
            "title": "Unmanaged Sensors",
            "description": "Activity records that do not yet have a managed sensor identity."
          },
          "event_mappings": {
            "title": "External Event Normalization",
            "description": "Mappings that translate custom Home Assistant events into normalized sensor activity."
          },
          "count_one": "{{count}} item"
        },
        "badges": {
          "alertOnly": "Alert-only",
          "unassigned": "Unassigned"
        },
        "health": {
          "healthy": "Binding healthy",
          "available": "Entity available",
          "manual": "No automatic binding",
          "missingBinding": "Required binding is missing",
          "sourceUnavailable": "Source unavailable",
          "deviceIssue": "Device needs attention"
        },
        "details": {
          "identity": "Identity and participation",
          "sourceBinding": "Source and binding",
          "zoneModes": "Zone and mode impact",
          "participation": "Alarm participation",
          "origin": "Origin",
          "bindings": "Bindings",
          "bindingHealth": "Binding health",
          "currentState": "Current state",
          "zone": "Zone",
          "activeModes": "Active in modes",
          "policy": "Policy",
          "normalPolicy": "Normal alarm participation"
        },
        "actions": {
          "configure": "Configure",
          "more": "More sensor actions",
          "expand": "Expand sensor details",
          "collapse": "Collapse sensor details",
          "openRf": "Open RF Bridge",
          "openMqtt": "Open MQTT Manager",
          "openZones": "Open Zones",
          "openModes": "Open Modes",
          "openAlerts": "Open Sensor Alerts",
          "splitCameraChannel": "Separate sensor",
          "channelSplit": "Detection moved to its own sensor. Assign its zone in Zones.",
          "addMapping": "Add mapping"
        },
        "empty": {
          "noMatchesTitle": "No matching sensors",
          "noMatches": "Change the search or filters, or add a sensor for this source.",
          "noUnmanaged": "No unmanaged activity records match the current filters.",
          "noMappings": "No external event mappings match the current filters."
        }
      },
      "help": {
        "panelDescription": "Manage sensor identity, source bindings, alarm participation, and diagnostics across RF, MQTT, Home Assistant, and custom integrations.",
        "openAria": "Open Sensors help",
        "links": {
          "rf": "How RF sensor ownership works",
          "mqtt": "How MQTT sensor bindings work",
          "ha": "How Home Assistant entity sensors work",
          "custom": "How custom sensors work",
          "unmanaged": "Review unmanaged activity sources",
          "externalEvents": "How external event normalization works"
        }
      },
      "managed": "Managed sensors",
      "unmanaged": "Unmanaged sensors",
      "integratedRfBridge": "Integrated RF Bridge sensors",
      "externalRfBridge": "External RF Bridge compatibility sensors",
      "external": "External sensors",
      "custom": "Custom sensors",
      "externalEventNormalization": "External Event Normalization",
      "addSensor": "Add sensor",
      "promoteToManaged": "Promote to managed",
      "resetStats": "Reset stats",
      "clearHistory": "Clear history",
      "inject": "Inject",
      "reportStatistics": "Report statistics",
      "noCustomSensors": "No custom sensors yet - add one below or they appear here when promoted.",
      "unmanagedDescription": "{{count}} have activity history but no managed record",
      "unmanagedHelp": "have activity history but no managed record",
      "unmanagedBadge": "Unmanaged",
      "lastSeen": "Last seen",
      "sections": {
        "integratedRfBridge": "Integrated RF Bridge Sensors",
        "integratedRfBridgeDesc": "Sensors owned by the integrated RF Bridge pairing and import flow.",
        "mqtt": "MQTT Sensors",
        "mqttDesc": "Sensors driven by MQTT generic sensor_event payloads or per-sensor MQTT state-topic bindings.",
        "haEntity": "HA Entity Sensors",
        "haEntityDesc": "Home Assistant binary_sensor entities bound as alarm inputs.",
        "custom": "Custom Sensors",
        "customDesc": "Manual, placeholder, test, or external integration sensors that do not belong to a dedicated source manager.",
        "unmanaged": "Unmanaged Sensors",
        "unmanagedDesc": "Sensors with activity history but no managed record.",
        "externalNormalization": "External Event Normalization",
        "externalNormalizationDesc": "Map custom Home Assistant event types into the alarm pipeline by defining which incoming event fields correspond to sensor ID, name, type, state, and event."
      },
      "empty": {
        "noRfBridgeSensors": "No integrated RF Bridge sensors. Pair or import sensors from the RF Bridge tab.",
        "noMqttSensors": "No MQTT sensors yet.",
        "noHaEntitySensors": "No HA entity sensors. Add one from Devices -> Alarm Inputs.",
        "noCustomSensors": "No custom sensors yet."
      },
      "warnings": {
        "rfBridgeDisabled": "Integrated RF Bridge is disabled. Existing RF sensors remain available for history, zones, and settings, but live RF ingestion is disabled.",
        "mqttDisabled": "MQTT Bridge is disabled. Existing MQTT sensors are stored but will not receive MQTT updates."
      },
      "details": {
        "genericMqttSensorEvent": "Generic MQTT sensor_event source",
        "entity": "Entity",
        "format": "Format",
        "rfBridgeBinding": "RF Bridge binding",
        "sourceHint": "Source"
      },
      "origins": {
        "integratedRfBridge": "RF Bridge internal",
        "externalRfBridge": "RF Bridge external compat",
        "external": "External"
      },
      "fields": {
        "sensorId": "Sensor ID",
        "sensorType": "Sensor type",
        "sensorIdHelp": "Lowercase letters, digits, underscores only",
        "sensorName": "Sensor name",
        "displayName": "Display name",
        "stateOverride": "State override (optional)",
        "stateOverrideHelp": "e.g. \"open\" - leave blank to auto-detect",
        "alarmStateOverride": "Alarm state override (optional)",
        "alarmStateOverrideHelp": "Leave blank to use current alarm state",
        "removeFromZones": "Remove from zones",
        "removeFromZonesHelp": "Remove this sensor from any configured alarm zones.",
        "removeFromHeatmap": "Remove from heatmap",
        "removeFromHeatmapHelp": "Hide this sensor from Heatmap while keeping regular activity history.",
        "clearHistoryHelp": "Permanently delete this sensor's activity history and heatmap/stat data.",
        "eventType": "Event type",
        "maps": "Maps",
        "label": "Label",
        "haEventType": "HA Event type",
        "mqttPerSensorTopic": "Per-sensor state topic",
        "mqttGenericSensorEvent": "Generic MQTT sensor_event topic",
        "mqttGenericSensorEventHelp": "This sensor listens through the shared MQTT sensor_event topic. The payload must include this sensor ID.",
        "activeOpenPayloads": "Active/open payloads",
        "inactiveClosedPayloads": "Inactive/closed payloads",
        "binarySensorEntityHelp": "Only binary_sensor entities are supported as alarm inputs in this version."
      },
      "bindings": {
        "entityBindings": "Entity bindings",
        "noBindings": "No bindings - sensor receives RF events only",
        "addBinding": "Add binding",
        "editBinding": "Edit binding",
        "addEntityBinding": "Add entity binding",
        "entityBinding": "Entity binding",
        "mqttStateTopic": "MQTT state topic",
        "rfBridgeEvent": "RF Bridge event",
        "manualOnly": "Manual only",
        "enableBinding": "Enable binding",
        "entityId": "Entity ID",
        "activeStates": "Active states (comma-separated)",
        "activeStatesHelp": "Default: \"on\"",
        "mqttHelp": "MQTT bindings convert existing MQTT device messages into Home Alarm sensor events.",
        "topic": "Topic",
        "topicHelp": "Wildcards are not supported in v1.1.",
        "payloadFormatText": "Text payload",
        "payloadFormatJson": "JSON payload",
        "qos": "QoS",
        "ignoreRetained": "Ignore retained messages",
        "ignoreRetainedHelp": "Recommended. Retained MQTT messages should usually not trigger alarms.",
        "retainedCanTriggerAlarm": "Retained messages can trigger alarm",
        "retainedCanTriggerAlarmHelp": "Only enable this if you understand the risk of replayed retained states.",
        "openPayloads": "Open payloads",
        "closedPayloads": "Closed payloads",
        "activePayloads": "Active payloads",
        "inactivePayloads": "Inactive payloads",
        "wetPayloads": "Wet payloads",
        "dryPayloads": "Dry payloads",
        "detectedPayloads": "Detected payloads",
        "clearPayloads": "Clear payloads",
        "jsonSensorIdPath": "JSON sensor ID path",
        "jsonSensorIdPathHelp": "Dot path used for shared topics, for example payload.id",
        "burstAndHealth": "Repeats and supervision",
        "retriggerSeconds": "Repeat window (seconds)",
        "retriggerSecondsHelp": "Repeats of the same active message inside this window count as one event. Useful for RF sensors that send their code several times.",
        "autoClearSeconds": "Clear after (seconds)",
        "autoClearSecondsHelp": "For sensors that only report when triggered: return to clear after this time. Ignored when the sensor reports its own clear value.",
        "supervisionHours": "Report missing after (hours)",
        "supervisionHoursHelp": "Mark the sensor silent and notify when nothing arrives for this long. 0 or empty turns it off.",
        "presetHealth": "Also set up by the guided setup: {{fields}}.",
        "jsonStatePath": "JSON state path",
        "jsonStatePathHelp": "Required in JSON mode, for example state or payload.state",
        "jsonEventPath": "JSON event path",
        "jsonEventPathHelp": "Optional. Overrides the derived event when present.",
        "jsonNamePath": "JSON name path",
        "jsonNamePathHelp": "Optional display-name override for history/logging only.",
        "matchSensorId": "Match sensor ID",
        "matchSensorIdHelp": "Recommended for shared JSON topics so one topic can feed multiple managed sensors.",
        "retainedWarning": "Do not allow retained messages to trigger alarms unless you explicitly want replayed retained state to enter the alarm pipeline.",
        "normalization": "Payload normalization",
        "trimWhitespace": "Trim surrounding whitespace",
        "trimWhitespaceHelp": "Removes spaces, tabs, and line endings before matching.",
        "normalizeLineEndings": "Normalize line endings",
        "normalizeLineEndingsHelp": "Treats Windows and Unix line endings consistently.",
        "caseSensitive": "Case-sensitive matching",
        "caseSensitiveHelp": "When enabled, ON and on are different payloads.",
        "stripSurroundingQuotes": "Strip matching surrounding quotes",
        "stripSurroundingQuotesHelp": "Advanced compatibility option for devices that include literal quote characters.",
        "unknownPayloadPolicy": "Unknown payload behavior",
        "rejectKeepState": "Reject and keep current sensor state",
        "removeKeepsSensor": "Removing a binding keeps the managed sensor and reserves its sensor ID. Use Delete sensor to remove the sensor and release its ID.",
        "kinds": {
          "ha_entity_state": "Entity binding",
          "rf_bridge_event": "RF Bridge event",
          "manual": "Manual only",
          "mqtt_state": "MQTT state topic",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "validation": {
          "entityIdRequired": "Entity ID is required",
          "topicRequired": "Topic is required",
          "wildcardsNotSupported": "MQTT wildcards are not supported here yet",
          "invalidQos": "QoS must be 0, 1, or 2",
          "payloadMappingRequired": "Add at least one payload mapping for text mode",
          "jsonStatePathRequired": "JSON state path is required",
          "payloadMappingOverlap": "The same normalized value cannot mean both active and inactive: {{values}}",
          "invalidNumber": "Enter a whole number from 0 to {{max}}."
        },
        "entityMissing": "Home Assistant has no entity called {{entity}}. Check the spelling. Until it exists, this sensor doesn't protect anything."
      },
      "mqttHealth": {
        "inputOff": "MQTT sensor input is off. MQTT sensors are ignored until it is on.",
        "turnOn": "Turn on",
        "importZigbee2mqtt": "Import from Zigbee2MQTT",
        "online": "Online",
        "offline": "Offline",
        "silent": "Silent",
        "battery": "Battery {{value}}%",
        "batteryLow": "Low battery {{value}}%",
        "tamper": "Tamper",
        "state": "State: {{value}}",
        "title": "MQTT device",
        "lastMessage": "Last message",
        "connection": "Connection",
        "unknown": "Unknown",
        "notReported": "Not reported by the device",
        "batteryLabel": "Battery",
        "signal": "Signal",
        "subscribed": "Listening to topic",
        "recent": "Recent messages",
        "noRecent": "No recent messages. Use Listen, then trigger the sensor.",
        "listen": "Listen for the next message",
        "refresh": "Refresh",
        "listening": "Listening for 2 minutes. Trigger the sensor now.",
        "listenFailed": "Could not start listening."
      },
      "dialogs": {
        "injectEvent": "Inject event",
        "injectHelp": "Manually fires a sensor event into the alarm pipeline as if the sensor had triggered.",
        "resetStatsHelp": "This zeroes analytics data for {{name}}. Activity history remains intact and browsable.",
        "clearHistoryWarning": "This permanently deletes all activity log entries for this sensor across all dates. This cannot be undone. Stats will also be zeroed.",
        "clearHistoryCannotUndo": "This permanently deletes all activity log entries for this sensor across all dates. This cannot be undone.",
        "typeSensorNameToConfirm": "Type the sensor name to confirm",
        "deleteSensor": "Delete sensor",
        "deleteWarning": "Removes the managed record for {{name}}. Activity history is preserved unless you explicitly clear it below."
      },
      "delete": {
        "title": "Delete sensor",
        "description": "Permanently delete {{name}} ({{id}}) and all of its active bindings.",
        "dependencies": "Affected active configuration",
        "bindingsRemoved": "{{count}} binding(s) will be removed.",
        "membershipsRemoved": "{{count}} zone or mode membership(s) will be removed.",
        "rulesDisabled": "{{count}} Sensor Alert or recipe rule(s) will be disabled.",
        "historyPreserved": "Historical activity and analytics remain readable.",
        "releaseId": "Sensor ID {{id}} will become available for immediate reuse.",
        "confirm": "Delete sensor",
        "success": "{{name}} deleted. ID {{id}} is now available.",
        "failed": "The sensor could not be deleted.",
        "instanceMismatch": "This sensor changed after the dialog opened. Refresh before deleting it.",
        "idNowAvailable": "ID {{id}} is now available."
      },
      "actions": {
        "injecting": "Injecting...",
        "injectAccepted": "Sensor event accepted for processing.",
        "clearAllHistory": "Clear all history",
        "addMqttSensor": "Add MQTT Sensor",
        "addCustomSensor": "Add Custom Sensor",
        "addHaEntitySensor": "Add HA Entity Sensor",
        "addFromDevices": "Add from Devices",
        "openRfBridge": "Open RF Bridge",
        "promoteToMqtt": "Promote to MQTT",
        "promoteToCustom": "Promote to Custom",
        "promoteToHaEntity": "Promote to HA Entity",
        "configureMqttBinding": "Configure MQTT binding",
        "configureEntityBinding": "Configure entity binding"
      },
      "validation": {
        "sensorIdRequired": "Sensor ID is required",
        "sensorIdFormat": "ID must be lowercase letters, digits, or underscores",
        "sensorNameRequired": "Sensor name is required",
        "sensorIdExists": "A sensor with this ID already exists",
        "binarySensorRequired": "Use a binary_sensor entity for alarm inputs",
        "injectFailed": "Inject failed",
        "nameDoesNotMatch": "Name does not match - type the sensor name exactly to confirm",
        "nameDoesNotMatchClearHistory": "Name does not match - type the sensor name exactly to clear history",
        "labelRequired": "Label is required",
        "eventTypeRequired": "Event type is required",
        "sensorIdMappingRequired": "sensor_id field mapping is required - the system needs to identify the sensor"
      },
      "externalEventHelp": "Map custom HA event types into the alarm pipeline by defining which incoming event fields correspond to sensor_id, name, type, and state. Unmapped fields use safe fallbacks.",
      "noExternalEventSources": "No external event sources configured.",
      "externalSources": {
        "notes": {
          "sensorId": "Identifies the sensor",
          "sensorName": "Blank uses the sensor ID",
          "state": "For example motion or open; can be blank",
          "time": "Blank uses the current time",
          "unused": "Stored with the event but not used by the alarm"
        },
        "add": "Add external event source",
        "edit": "Edit external event source"
      },
      "badges": {
        "haEntityExposed": "HA entity exposed",
        "internalOnly": "Internal only"
      }
    },
    "sensorAlerts": {
      "title": "Sensor Alerts",
      "cameraChannels": "Detection channels for this alert",
      "rules": "Rules",
      "addRule": "Add rule",
      "enable": "Enable sensor alerts",
      "enableDescription": "Send notifications when individual sensors trigger outside of an alarm",
      "noRules": "No rules configured. Add a rule to receive alerts from individual sensors.",
      "addRuleDialog": "Add Sensor Alert Rule",
      "editRuleDialog": "Edit Sensor Alert Rule",
      "deleteRule": "Delete rule",
      "monitoring": {
        "title": "Home Assistant binary sensor alerts",
        "description": "Home Assistant binary sensor alerts notify you when selected sensors detect activity, even when the alarm is disarmed. They do not trigger the alarm or change the alarm state.",
        "notAlarm": "Home Assistant binary sensor alerts are independent from alarm arming. They send notifications and events, but do not trigger the alarm."
      },
      "tabs": {
        "rules": "Rules",
        "active": "Recent alerts",
        "settings": "Settings"
      },
      "actions": {
        "addRule": "Add alert rule",
        "addMonitoringAlert": "Add Home Assistant binary sensor alert",
        "addRuleShort": "Add Rule",
        "test": "Test",
        "edit": "Edit",
        "delete": "Delete",
        "acknowledge": "Acknowledge",
        "mute": "Mute 1 hour",
        "muteUntilCleared": "Mute until cleared",
        "save": "Save",
        "cancel": "Cancel",
        "createAlert": "Create alert",
        "selectSensors": "Select sensors",
        "selectZones": "Select zones",
        "selectTargets": "Select targets",
        "advancedSettings": "Advanced settings",
        "saveSelection": "Save selection",
        "saveTargets": "Save targets",
        "saveAdvanced": "Save advanced settings",
        "addSensorAlert": "Add alert rule",
        "refreshHelp": "Reload Sensor Alert rules and recent alert status"
      },
      "dialog": {
        "addTitle": "Add Sensor Alert",
        "editTitle": "Edit Sensor Alert",
        "subtitle": "Send a notification when selected sensors or zones become active. This will not trigger the alarm.",
        "selectSensorsTitle": "Select Sensors",
        "selectTargetsTitle": "Select Notification Targets",
        "advancedTitle": "Advanced Settings",
        "selectMonitoringSensorsTitle": "Select monitoring sensors"
      },
      "alertTypes": {
        "default": {
          "title": "Default - any sensor activity",
          "description": "Notify when selected sensors change or become active."
        },
        "activity": {
          "title": "Activity detected",
          "description": "For motion, occupancy, vibration, presence, and sound sensors."
        },
        "opened": {
          "title": "Door/window opened",
          "description": "For doors, windows, gates, garage doors, and mailbox sensors."
        },
        "leftOpen": {
          "title": "Left open",
          "description": "Notify if a door, window, gate, or garage door stays open too long."
        },
        "safety": {
          "title": "Safety detected",
          "description": "For water leak, smoke, CO, gas, heat, and safety sensors."
        },
        "deviceHealth": {
          "title": "Device needs attention",
          "description": "For battery low, tamper, problem, unavailable, or stale sensors."
        },
        "unavailable": {
          "title": "Sensor unavailable",
          "description": "Notify if selected sensors stay unavailable."
        },
        "silent": {
          "title": "Sensor silent too long",
          "description": "Notify if selected sensors have not reported for too long."
        },
        "custom": {
          "title": "Custom binary alert",
          "description": "Choose the trigger behavior manually."
        }
      },
      "steps": {
        "template": "Choose template"
      },
      "fields": {
        "ruleName": "Rule name",
        "sensors": "Sensors",
        "targets": "Targets",
        "zones": "Zones",
        "eventTypes": "Event types",
        "onlySpecificModes": "Only in specific modes",
        "notifyGroups": "Notify groups",
        "notifySpecificDevices": "Notify specific devices",
        "cooldown": "Cooldown",
        "cooldownSeconds": "Cooldown (seconds)",
        "ruleEnabled": "Rule enabled",
        "sensor": "Sensor",
        "trigger": "Trigger",
        "duration": "Duration (seconds)",
        "noActivityDuration": "No activity duration (seconds)",
        "notificationGroups": "Notification groups",
        "repeat": "Repeat notifications",
        "repeatInterval": "Repeat interval",
        "notifyOnClear": "Notify when cleared",
        "title": "Alert name",
        "message": "Custom message",
        "messagePreview": "Message preview",
        "fireEvents": "Fire Home Assistant events",
        "defaultGroup": "Default notification group",
        "showAcknowledged": "Show acknowledged alerts",
        "severity": "Severity",
        "category": "Category",
        "alertType": "Alert type",
        "searchSensors": "Search sensors...",
        "notify": "Notify",
        "summary": "Summary",
        "advancedOptions": "Advanced options",
        "notifyWhen": "Notify when",
        "waitBeforeNotifying": "Wait before notifying",
        "activeStates": "Active states",
        "clearStates": "Clear states",
        "alarmStateCondition": "Only when alarm is",
        "groups": "Groups",
        "mobileDevices": "Mobile devices",
        "customEventTargets": "Custom event targets",
        "sendTo": "Send to",
        "off": "Off",
        "source": "Source",
        "schedule": "Schedule",
        "searchZones": "Search zones",
        "devices": "Devices",
        "modeFilter": "Mode filter",
        "searchMonitoringSensors": "Search monitoring sensors",
        "unknownBinaryClass": "Unknown binary class"
      },
      "types": {
        "specificSensors": "Specific sensors",
        "zone": "Zone"
      },
      "eventTypes": {
        "any": "Any event",
        "motion": "Motion",
        "contact": "Contact (open/close)",
        "signal": "Signal lost",
        "vibration": "Vibration",
        "smoke": "Smoke",
        "co": "CO",
        "water": "Water",
        "activity": "Activity"
      },
      "categories": {
        "activity": "Activity",
        "safety": "Safety",
        "maintenance": "Maintenance",
        "perimeter": "Perimeter",
        "deviceHealth": "Device health",
        "custom": "Custom"
      },
      "severity": {
        "info": "Info",
        "warning": "Warning",
        "critical": "Critical",
        "emergency": "Emergency"
      },
      "templates": {
        "activityDetected": {
          "title": "Activity detected",
          "description": "Use for motion, occupancy, vibration, sound, or presence activity."
        },
        "opened": {
          "title": "Door/window opened",
          "description": "Use for doors, windows, openings, and garage doors."
        },
        "leftOpen": {
          "title": "Left open",
          "description": "Notify if a door, window, or opening stays active for a while."
        },
        "waterLeak": {
          "title": "Water leak",
          "description": "Critical alert for leak or moisture sensors."
        },
        "smokeFire": {
          "title": "Smoke / fire",
          "description": "Emergency alert for smoke or heat sensors."
        },
        "coGas": {
          "title": "CO / gas",
          "description": "Emergency alert for carbon monoxide or gas sensors."
        },
        "tamperDetected": {
          "title": "Tamper detected",
          "description": "Critical alert for tamper or problem sensors."
        },
        "batteryLow": {
          "title": "Battery low",
          "description": "Maintenance alert for battery or problem sensors."
        },
        "sensorUnavailable": {
          "title": "Sensor unavailable",
          "description": "Warn if a Home Assistant binary sensor stays unavailable."
        },
        "sensorSilent": {
          "title": "Sensor silent too long",
          "description": "Warn if a managed sensor or binary sensor has not reported for too long."
        },
        "customBinary": {
          "title": "Custom Home Assistant binary sensor alert",
          "description": "Create a custom alert for managed sensors or binary_sensor entities."
        }
      },
      "triggers": {
        "becomesActive": "Sensor becomes active",
        "staysActive": "Sensor stays active for a while",
        "becomesInactive": "Sensor becomes inactive",
        "anyChange": "Sensor changes state",
        "unavailableFor": "Sensor is unavailable",
        "noActivityFor": "Sensor has not reported for a while"
      },
      "durations": {
        "immediately": "Immediately",
        "seconds30": "30 seconds",
        "minute1": "1 minute",
        "minutes5": "5 minutes",
        "minutes10": "10 minutes",
        "minutes30": "30 minutes",
        "hour1": "1 hour",
        "hours24": "24 hours",
        "custom": "Custom"
      },
      "summary": {
        "selectedSensor": "Selected sensor",
        "selectedSensors": "Selected sensors",
        "noSensorsSelected": "0 selected",
        "noTargetsSelected": "No targets selected",
        "oneSensor": "1 sensor",
        "sensorCount": "{{count}} sensors",
        "targetCount": "{{count}} targets",
        "zoneCount": "{{count}} zones",
        "default": "{{sensor}} will notify {{targets}} when activity is detected.",
        "activity": "{{sensor}} will notify {{targets}} when activity is detected.",
        "opened": "{{sensor}} will notify {{targets}} when it opens.",
        "leftOpen": "{{sensor}} will notify {{targets}} if it stays open for {{duration}}.",
        "safety": "{{sensor}} will notify {{targets}} when a safety condition is detected.",
        "deviceHealth": "{{sensor}} will notify {{targets}} when the device needs attention.",
        "unavailable": "{{sensor}} will notify {{targets}} if it stays unavailable.",
        "silent": "{{sensor}} will notify {{targets}} if it has not reported for {{duration}}.",
        "custom": "{{sensor}} will notify {{targets}} using the selected trigger.",
        "binarySensorWithSeverity": "{{sensors}} binary sensor(s) -> {{targets}} target(s) · {{severity}}",
        "managedSensorWithSeverity": "{{sensors}} managed sensor(s) -> {{targets}} target(s) · {{severity}}",
        "zoneWithSeverity": "{{sensors}} zone(s) -> {{targets}} target(s) · {{severity}}",
        "sensorCount_one": "{{count}} sensor",
        "targetCount_one": "{{count}} target",
        "zoneCount_one": "{{count}} zone"
      },
      "conditions": {
        "always": "Always",
        "disarmedOnly": "Only when disarmed",
        "armedOnly": "Only when armed",
        "selectedStates": "Selected alarm states"
      },
      "discovery": {
        "recommended": "Recommended Home Assistant sensors",
        "rubiseManaged": "RUBISE managed sensors",
        "sourceManaged": "RF Bridge / MQTT sensors",
        "otherBinary": "Other Home Assistant binary sensors",
        "usesDevicesDiscovery": "Candidate discovery reuses the Devices view data model.",
        "custom": "Custom",
        "recommendedManaged": "Recommended managed sensors",
        "recommendedBinary": "Recommended binary sensors",
        "securityBinary": "Security binary sensors",
        "deviceHealthBinary": "Device health binary sensors",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "HA entity"
      },
      "help": {
        "numericThresholds": "For temperature, humidity, CO2, or other numeric thresholds, create a Home Assistant threshold or template binary_sensor first, then add it here.",
        "binaryOnly": "Home Assistant entity targets are limited to binary_sensor in this pass, but Home Assistant binary sensor alerts can also watch managed RUBISE sensors directly.",
        "canAlsoTriggerAlarm": "This adds notifications only. If a managed sensor is also used in Zones, it can still trigger the alarm when armed.",
        "numericSensorsUnsupported": "Numeric sensors are not supported for Home Assistant binary sensor alerts yet.",
        "safetyBinarySensor": "Safety sensors should usually use critical or emergency severity.",
        "severityBehavior": "Severity controls the notification behavior used by the selected targets.",
        "notificationOnly": "Sensor Alerts send notifications and events only. They do not trigger the alarm.",
        "rulesIntro": "Sensor Alerts notify selected targets when sensors or zones become active. They work even when the alarm is disarmed and never trigger the alarm.",
        "recentAlerts": "Recent Sensor Alert firings appear here. You do not add alerts manually from this tab."
      },
      "settings": {
        "description": "These defaults are used when new Sensor Alert rules do not specify their own targets, severity, or cooldown. Schedules automatically use Home Assistant time. They do not affect the main alarm.",
        "defaultGroupHelp": "Used when a new Sensor Alert rule does not choose its own notification target.",
        "defaultSeverity": "Default severity",
        "defaultSeverityHelp": "Used by new or unspecified Sensor Alert rules. Severity controls how the existing notification engine delivers the alert.",
        "defaultCooldown": "Default cooldown",
        "defaultCooldownHelp": "How long the same rule and sensor must wait before it can notify again.",
        "scheduleTimezoneHelp": "Used for scheduled Sensor Alert windows, including overnight ranges such as 22:00 to 06:00.",
        "fireEventsHelp": "Also emit the rubise_home_alarm_sensor_alert event when a Sensor Alert fires. This is for Home Assistant automations and logging only; it does not trigger the alarm. Alarm Reactions linked to a rule run whether or not this is on."
      },
      "recent": {
        "clear": "Clear recent alerts",
        "clearConfirmTitle": "Clear recent alerts?",
        "clearConfirmBody": "Clear the Recent alerts feed? This only clears the Sensor Alerts feed. It does not delete alarm history or alert rules.",
        "clearSuccess": "Recent alerts cleared.",
        "retentionTitle": "Recent alerts feed",
        "retentionDescription": "Recent alerts is a lightweight feed of Sensor Alert firings. It helps verify which rule fired recently.",
        "retentionDays": "Keep recent alerts for",
        "retentionDaysHelp": "Days to keep Sensor Alert feed entries. Allowed range: 1 to 365.",
        "maxEntries": "Maximum recent alerts",
        "maxEntriesHelp": "Maximum Sensor Alert feed entries to keep. Allowed range: 10 to 1000.",
        "notAlarmHistory": "This feed is not the alarm history or audit log.",
        "invalidSettings": "Enter recent alert retention values within the allowed range.",
        "timeToday": "Today, {{time}}",
        "timeYesterday": "Yesterday, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "sourceTypes": {
        "sensorRule": "Sensor rule",
        "zoneRule": "Zone rule",
        "binaryRule": "Binary sensor rule",
        "managedSensors": "Managed sensors",
        "zones": "Zones",
        "homeAssistantBinarySensors": "Home Assistant binary sensors"
      },
      "badges": {
        "info": "Info",
        "warning": "Warning",
        "critical": "Critical",
        "emergency": "Emergency"
      },
      "sourceDescriptions": {
        "managed": "RUBISE sensors managed by the alarm system. Best for doors, motion sensors, RF Bridge sensors, and other configured alarm sensors.",
        "zone": "Watch every managed sensor assigned to selected zones. Sensors added to the zone later are included automatically.",
        "binary": "Safety or presence sensors from Home Assistant, such as smoke, gas, leak, door, motion, vibration, or occupancy sensors."
      },
      "selection": {
        "managedHelp": "Choose one or more RUBISE managed sensors to watch.",
        "zoneHelp": "Choose one or more zones. The rule watches the sensors currently assigned to those zones.",
        "zonesHelp": "Choose one or more zones. The rule watches the sensors currently assigned to those zones.",
        "binaryHelp": "Choose one or more Home Assistant binary sensors to watch.",
        "missingSaved": "Saved sensors needing attention",
        "missingSavedHelp": "This saved sensor is no longer present in the current candidate catalog. Uncheck it to remove the reference."
      },
      "schedule": {
        "always": "Always active",
        "scheduled": "Scheduled",
        "disabled": "Disabled",
        "from": "Active from",
        "to": "Active until",
        "timezone": "Schedule time",
        "scheduledRange": "Scheduled {{start}}-{{end}}",
        "overnightHelp": "Overnight ranges are supported. For example, 22:00 to 06:00 starts on the selected day and continues into the next morning."
      },
      "scheduleDescriptions": {
        "always": "This rule can notify at any time.",
        "scheduled": "This rule only notifies during selected time windows.",
        "disabled": "The rule is saved but will not notify until re-enabled."
      },
      "zonePicker": {
        "title": "Select zones",
        "subtitle": "Zone rules automatically cover the sensors currently assigned to each selected zone.",
        "sensorCount": "{{count}} sensors",
        "emptyWarning": "This zone has no sensors assigned.",
        "emptyBadge": "Empty zone",
        "sensorCount_one": "{{count}} sensor"
      },
      "preview": {
        "willNotify": "Will notify:"
      },
      "empty": {
        "noSensors": "No sensors discovered",
        "noRulesTitle": "No Sensor Alert rules yet",
        "noRulesBody": "Create alerts for motion, doors, leaks, smoke, battery, tamper, or unavailable sensors. Sensor Alerts send notifications even when the alarm is disarmed.",
        "noRules": "No Home Assistant binary sensor alert rules configured. Add a rule to receive notifications from selected sensors even when the alarm is disarmed.",
        "noActiveAlerts": "No recent Sensor Alerts.",
        "noRecentAlertsTitle": "No recent Sensor Alerts.",
        "noRecentAlertsBody": "When a Sensor Alert rule fires, it will appear here with the rule, sensor, severity, target, and time."
      },
      "status": {
        "active": "active",
        "critical": "critical",
        "acknowledged": "acknowledged"
      },
      "validation": {
        "ruleNameRequired": "Rule name is required",
        "selectSensor": "Select at least one sensor",
        "selectZone": "Select at least one zone",
        "selectEventType": "Select at least one event type",
        "selectTarget": "Select at least one notification target",
        "invalidSchedule": "Fix the schedule time range.",
        "invalidCooldown": "Enter a cooldown from 0 to 86400 seconds."
      },
      "errors": {
        "invalid_source": "Choose what this rule should watch.",
        "notification_target_required": "Choose a notification target.",
        "unknown_notification_groups": "One of the selected notification groups no longer exists.",
        "unknown_notification_devices": "One of the selected notification devices no longer exists.",
        "invalid_severity": "Choose a valid severity.",
        "invalid_sensor_alert_severity": "Choose a valid default severity.",
        "invalid_schedule_mode": "Choose a valid schedule mode.",
        "invalid_schedule_window": "Fix the schedule time range.",
        "scheduled_windows_required": "Add a schedule window or choose Always active.",
        "invalid_schedule_time": "Use valid HH:MM schedule times.",
        "invalid_schedule_day": "Choose valid schedule days.",
        "invalid_cooldown": "Enter a cooldown from 0 to 86400 seconds.",
        "zones_required": "Select at least one zone.",
        "sensors_required": "Select at least one sensor.",
        "entities_required": "Select at least one Home Assistant binary sensor.",
        "only_binary_sensor_supported": "Only Home Assistant binary_sensor entities can be used here.",
        "unknown_managed_sensors": "One of the selected managed sensors no longer exists.",
        "rule_not_found": "This Sensor Alert rule was not found.",
        "duplicate_rule_id": "A Sensor Alert rule with this ID already exists.",
        "no_enabled_notification_targets": "No selected notification target is currently enabled and ready.",
        "notification_delivery_failed": "The test could not be delivered to any selected notification target.",
        "unknown_notification_users": "One of the selected people no longer exists."
      },
      "description": "Send notifications from selected sensors even when the alarm is disarmed.",
      "saved": "Sensor alert saved.",
      "alertSent": "Test alert sent.",
      "alertSentCount": "Test alert accepted by {{count}} target(s).",
      "testPartial": "Test alert accepted by {{accepted}} target(s); {{failed}} target(s) failed.",
      "testOutcomeUnknown": "The notification request timed out after dispatch and may still have been delivered.",
      "testNotSent": "Test not sent. This rule can't deliver alerts right now. Check that the rule and Sensor Alerts are on.",
      "testWouldNotFireNow": "Test sent. A real alert wouldn't fire right now because of this rule's schedule or mode filter.",
      "confirmDelete": "Delete this sensor alert rule?",
      "sections": {
        "managed": "Managed sensors",
        "binary": "Home Assistant binary sensors"
      },
      "sources": {
        "managed": "Managed sensors",
        "managedShort": "Managed",
        "binary": "Home Assistant binary sensors",
        "binaryShort": "HA binary",
        "zone": "Zones",
        "zoneShort": "Zone"
      },
      "cooldowns": {
        "none": "No cooldown"
      },
      "alertOnly": {
        "label": "Alert-only mode",
        "badge": "Alert-only",
        "help": "Move selected managed sensors to a non-triggering alert-only zone. They can send Sensor Alert notifications but will not trigger the main alarm from that zone.",
        "secondaryHelp": "Use this for sensors you want to monitor without making them alarm triggers.",
        "zoneName": "Alert-only sensors",
        "unassignWhenUnchecked": "When unchecked, RUBISE can remove the selected managed sensors from the alert-only zone and leave them unassigned.",
        "confirmTitle": "Move sensors to alert-only?",
        "confirmMessage": "Some selected sensors are assigned to alarm zones. Moving them to alert-only removes them from those zones.",
        "confirmMove": "Move to alert-only"
      },
      "reactions": {
        "runs": "Runs: {{reactions}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Enabled rules",
          "temporarily_suspended": "Temporarily suspended",
          "user_disabled": "Disabled by user",
          "needs_attention": "Needs attention / manual repair"
        },
        "descriptions": {
          "enabled": "These rules are intended to run and have no removed-device dependency blocker.",
          "temporarily_suspended": "These rules are on, but can't send anything right now. Each one says what it is waiting for.",
          "user_disabled": "These rules were disabled by an administrator and are never enabled automatically.",
          "needs_attention": "Recovery is no longer safe or possible. Review and save a valid replacement target before enabling the rule."
        },
        "badges": {
          "suspended": "Suspended",
          "needsAttention": "Needs attention"
        },
        "blockedBy": "Blocked by notification device dependency: {{devices}}",
        "unknownDevice": "removed or disabled target",
        "openDevices": "Open Devices",
        "noPhone": "Nobody would be told. Turn on a phone in Devices, or edit the rule and choose who to tell."
      },
      "deviceRules": {
        "help": "Rules created by managed devices, such as an ESPHome alarm panel. Edit them here or on the device.",
        "status": "Status",
        "empty": "No device rules yet. Managed devices that create their own alert rules list them here."
      }
    },
    "devices": {
      "title": "Devices",
      "intro": {
        "title": "Connect devices",
        "body": "Connect Home Assistant entities to RUBISE Home Alarm. Devices helps you discover and add entities; long-term management happens in Sensors, Recipes, and Notifications."
      },
      "tabs": {
        "alarmSensors": "Alarm Sensors",
        "alarmActions": "Alarm Actions",
        "eventSources": "Event Sources",
        "notificationDevices": "Notification Devices",
        "lifecycle": "Lifecycle"
      },
      "lifecycle": {
        "sosUse": "SOS trigger sources that use this sensor: {{count}}. They cannot start an SOS while it is removed, and purging deletes them.",
        "recoveryUnavailable": "The saved settings of this item are missing, so it cannot be restored. Choose “{{purge}}”, then “{{forget}}” under “{{suppressed}}”, and add it again.",
        "title": "Lifecycle Center",
        "description": "Manage general RUBISE resources in one place. ESPHome Manager and RF Bridge resources remain in their own panels.",
        "viewsLabel": "Lifecycle views",
        "views": {
          "active": "Active",
          "excluded": "Excluded",
          "suppressed": "Suppressed",
          "needs_attention": "Needs attention"
        },
        "types": {
          "alarm_sensor": "Alarm sensor",
          "action_target": "Alarm action",
          "event_source": "Event source",
          "notification_target": "Notification target",
          "credential_reader": "Credential reader"
        },
        "actions": {
          "enable": "Enable",
          "disable": "Disable",
          "exclude": "Exclude",
          "restore": "Restore",
          "purge": "Purge",
          "forget": "Forget"
        },
        "selected": "{{count}} selected",
        "selectResource": "Select {{name}}",
        "empty": "No resources match this lifecycle view.",
        "previewTitle": "Review lifecycle changes",
        "previewDescription": "Review {{action}} for {{count}} resource(s). The entire batch succeeds or no change is saved.",
        "confirm": {
          "enable": "Runtime use resumes. Unchanged dependencies resume only when every required resource is active and enabled.",
          "disable": "Runtime use pauses, but saved dependencies remain attached.",
          "exclude": "The resource will be disabled, detached from live use, and suppressed from discovery. Safe relationships are retained for conflict-checked restoration.",
          "restore": "The resource is restored disabled. Rules that depend on it remain suspended until you press Enable. Unchanged safe relationships are restored now; security authority still requires manual approval.",
          "purge": "Configuration and recovery data are permanently removed. A minimal tombstone remains so discovery cannot recreate the resource.",
          "forget": "The suppression tombstone is permanently deleted. Discovery may offer this resource again."
        },
        "providers": {
          "manual": "Manual",
          "home_assistant": "Home Assistant",
          "companion_app": "Companion app",
          "mobile_app": "Mobile app",
          "ha_entity": "Home Assistant entity",
          "mqtt": "MQTT",
          "home_assistant_tag": "Home Assistant tag",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "Camera"
        },
        "availability": {
          "unknown": "Status unknown",
          "runtime": "Runtime",
          "available": "Available",
          "unavailable": "Unavailable"
        }
      },
      "mobileDevices": "Mobile Devices",
      "manualAddedDevices": "Manual Added Devices",
      "customEventTargets": "Custom Event Targets",
      "alarmInputs": "Alarm Inputs - Binary Sensors",
      "alarmInputsTab": "Alarm Inputs",
      "actionTargets": {
        "title": "Alarm Actions",
        "description": "Connect lights, switches, buttons, scripts, scenes, sirens, and other controllable entities so Recipes can react when the alarm changes state.",
        "sections": {
          "connected": "Connected action devices",
          "available": "Available action devices",
          "manual": "Manual action device"
        },
        "actions": {
          "addAsActionDevice": "Add as action device",
          "useInRecipes": "Use in Recipes",
          "addManualActionDevice": "Add manual action device"
        }
      },
      "rfBridgeBinarySensors": "RF-Bridge Binary Sensors",
      "manualInput": "Manual Input",
      "registeredTargets": "Registered Targets",
      "discoveredOutputEntities": "Discovered Output Entities",
      "eventEntities": "Event Entities",
      "managedDevices": "Managed devices",
      "notes": {
        "mobileDevices": "Android and iPhone targets are discovered from Home Assistant mobile_app notify services. Opening either Devices or Notifications refreshes this list. Availability is informational only.",
        "manualNotify": "Add notify services that are not auto-discovered. Use the service name as shown in HA, for example notify.mobile_app_phone or mobile_app_phone.",
        "customEventTargets": "Custom event targets are selectable anywhere a phone target is selectable, but delivery fires a Home Assistant event instead of a push notification.",
        "rfBridgeBinarySensors": "These sensors are managed by the RF Bridge and automatically tracked. Use Bind as Input to add an entity binding for real-time state changes.",
        "manualInput": "Add any HA entity as an alarm input - useful for entities not auto-discovered, virtual sensors, or custom integrations.",
        "registeredTargets": "These targets are available in Alarm Actions and Schedules. Add custom targets for entities not auto-discovered.",
        "discoveredOutputs": "Auto-discovered lights, switches and other controllable entities.",
        "eventEntities": "Event entities fire on physical actions such as button presses and doorbell rings. Their state is always a timestamp; any state change means an event occurred. Add them as a Sensor Source below to route events into the alarm pipeline."
      },
      "alarmSensors": {
        "title": "Alarm Sensors",
        "description": "Connect Home Assistant binary sensors, such as doors, windows, motion sensors, smoke sensors, and leak sensors, so they can trigger the alarm.",
        "recommendedDescription": "Recommended external Home Assistant binary sensors are usually the best candidates to add as alarm sensors.",
        "rubiseEntitiesDescription": "These binary sensors are created by RUBISE Home Alarm for visibility in Home Assistant. They are usually already connected through their source system and do not need to be added back as alarm sensors.",
        "sourceManagedDescription": "These entities come from MQTT or RF Bridge sources that RUBISE Home Alarm can already manage through the Sensors, MQTT Manager, or RF Bridge tabs. They are hidden here by default to avoid duplicate bindings.",
        "otherDescription": "Other binary sensors may still be usable, but their device class is not one of the common alarm sensor types. Check the entity state before adding.",
        "manualDescription": "Add any Home Assistant binary_sensor as an alarm input if it was not discovered automatically. Use the entity ID exactly as shown in Home Assistant.",
        "sections": {
          "connected": "Connected alarm sensors",
          "recommended": "Recommended Home Assistant sensors",
          "rubiseEntities": "RUBISE Home Alarm entities",
          "sourceManaged": "Source-managed binary sensors",
          "mqttBinary": "MQTT binary sensors",
          "rfBridgeBinary": "RF Bridge binary sensors",
          "other": "Other binary sensors",
          "manual": "Manual alarm sensor"
        },
        "empty": {
          "noConnected": "No connected Home Assistant alarm sensors yet.",
          "noRecommended": "No recommended external binary sensors found.",
          "noOther": "No other binary sensors found."
        },
        "actions": {
          "addAsAlarmSensor": "Add as alarm sensor",
          "manageInSensors": "Manage in Sensors",
          "viewInSensors": "View in Sensors",
          "alreadyRepresented": "Already represented",
          "addManualAlarmSensor": "Add manual alarm sensor",
          "manageInMqttManager": "Manage in MQTT Manager",
          "manageInRfBridge": "Manage in RF Bridge"
        },
        "typesHelp": "What do these types mean?"
      },
      "eventSources": {
        "title": "Event Sources",
        "description": "Connect Home Assistant event entities, such as buttons, doorbells, remotes, or one-time actions, so their events can be converted into alarm sensor activity.",
        "help": "Event sources do not behave like normal open/closed sensors. They fire when an event occurs, then return to waiting for the next event.",
        "sections": {
          "connected": "Connected event sources",
          "available": "Available event sources",
          "manual": "Manual event source"
        },
        "actions": {
          "addEventSource": "Add event source",
          "manageNormalization": "Manage normalization",
          "addManualEventSource": "Add manual event source"
        },
        "typesLabel": "types",
        "lastLabel": "last"
      },
      "dialogs": {
        "notifyService": "Notify service",
        "notifyEntityHelp": "Select or enter a Home Assistant notify entity. Browser Push targets use HTML5 callbacks when available.",
        "notifyServiceHelp": "Use the Home Assistant notify service name. The notify. prefix is optional.",
        "payloadProfiles": {
          "basicMessage": "Basic message",
          "titleMessage": "Title + message",
          "mobileApp": "Mobile App compatibility",
          "customData": "Custom data"
        },
        "targetExists": "This target already exists. Saving will update its name and enabled state.",
        "displayNameOptional": "Display name (optional)",
        "displayNameHelp": "Defaults to a readable version of the service name",
        "displayNamePickerHelp": "Shown in notification target pickers",
        "enableTargetNow": "Enable as notification target now",
        "eventType": "Event type",
        "eventTypeHelp": "The Home Assistant event type to fire when this target receives a notification",
        "outputModes": {
          "routedTarget": "Routed target",
          "notificationMirror": "Mirror every matching notification"
        },
        "payloadPresets": {
          "compact": "Compact",
          "standard": "Standard",
          "full_safe": "Full safe",
          "custom_fields": "Custom fields",
          "custom_payload": "Custom payload"
        },
        "staticEventData": "Static event data JSON",
        "staticEventDataHelp": "Optional object merged into the fired Home Assistant event. Example: {\"route\":\"security\"}",
        "bindHeading": "Bind — {{name}}",
        "addAlarmInput": "Add alarm input",
        "entityLabel": "Entity",
        "entityId": "Entity ID",
        "entityIdHelp": "Full Home Assistant entity ID to use as an alarm input trigger",
        "entityFound": "Found: {{name}} — state: {{state}}",
        "entityFoundName": "Found: {{name}}",
        "entityNotFound": "Not found in Home Assistant — will still be saved.",
        "createNewSensor": "Create new sensor",
        "linkExistingSensor": "Link to existing sensor",
        "sensorIdExtHelp": "Must end with _ext for entity-bound sensors",
        "sensorIdPatternHelp": "Must match [a-z0-9_]+; ending with _ext is recommended",
        "selectSensor": "Select sensor",
        "activeStates": "Active states (comma-separated)",
        "activeStatesHelp": "Default: on",
        "bind": "Bind",
        "addCustomTarget": "Add custom target",
        "customTargetEntityHelp": "The full Home Assistant entity ID of the device",
        "customTargetNameHelp": "Defaults to entity friendly name or entity ID",
        "addTarget": "Add target",
        "addCustomEvent": "Add custom event",
        "customEventTypeHelp": "The Home Assistant event type string to fire",
        "customEventNameHelp": "Human-readable label shown in the Recipes action picker",
        "customEventIntro": "Custom events appear in the Recipes action builder and fire via the Home Assistant event bus. Use these when you want to trigger your own automations instead of directly controlling devices.",
        "addEvent": "Add event",
        "addSensorSource": "Add as sensor source",
        "label": "Label",
        "eventTypesFilter": "Event types filter (optional — if none selected, all events trigger)",
        "customEventTypes": "Custom types (comma-separated, optional)",
        "targetSensor": "Target sensor",
        "missingEventType": "missing event type"
      },
      "errors": {
        "eventTypeFormat": "Event type must contain only letters, numbers and underscores",
        "alreadyRegistered": "This target is already registered",
        "notifyEntityRequired": "Notify entity is required",
        "notifyServiceRequired": "Notify service is required",
        "eventTypeRequired": "Event type is required",
        "entityIdRequired": "Entity ID is required",
        "sensorIdRequired": "Sensor ID is required",
        "sensorNameRequired": "Sensor name is required",
        "selectExistingSensor": "Select an existing sensor",
        "sensorNotFound": "Sensor not found",
        "sensorIdFormat": "Sensor ID must match [a-z0-9_]+",
        "sensorIdExists": "Sensor ID already exists",
        "bindingFailed": "Sensor binding failed",
        "lifecycleFailed": "Notification device lifecycle change failed"
      },
      "notificationDevices": {
        "title": "Notification Devices",
        "description": "Manage Companion App, HTML5 browser push, notify entity, legacy service, and event-output targets.",
        "help": "Discover notification targets from Home Assistant, then review and enable them in RUBISE. Manual services and event outputs remain available for integrations that cannot be discovered.",
        "appLabel": "RUBISE App",
        "status": {
          "ready": "Ready",
          "setupRequired": "Setup required",
          "needsAttention": "Needs attention"
        },
        "summary": {
          "user": "User: {{user}}",
          "profile": "Profile: {{profile}}",
          "delivery": "Delivery: {{status}}",
          "secureActions": "Secure actions: {{status}}"
        },
        "registrations": {
          "title": "App registrations",
          "description": "Manage the RUBISE App installations that have connected to this Home Assistant instance. Registration authority is separate from notification-target delivery.",
          "status": {
            "pending": "Awaiting setup",
            "active": "Active",
            "signed_out": "Signed out",
            "disabled": "Disabled",
            "revoked": "Revoked"
          },
          "select": "Select {{name}}",
          "reportedName": "Reported device name: {{name}}",
          "platformVersion": "{{platform}} · app {{version}}",
          "lastSeen": "Last seen: {{time}}",
          "stableId": "Registration ID: {{id}}",
          "assignedUser": "Assigned user: {{user}}",
          "effectiveRole": "Approved role: {{role}}",
          "linkedTarget": "Notification target: {{target}}",
          "notLinked": "Not linked",
          "revokedAt": "Revoked: {{time}}",
          "manageTarget": "Manage target",
          "manageRegistration": "Manage registration",
          "rename": "Rename",
          "enable": "Re-enable",
          "disable": "Disable",
          "revoke": "Revoke",
          "selected": "{{count}} pending registrations selected",
          "revokeSelected": "Revoke selected",
          "empty": "No RUBISE App registrations have connected yet.",
          "revokedTitle": "Advanced · Registration history",
          "revokedDescription": "Revoked records are hidden from the primary device list and automatically purged after the configured retention period.",
          "noRevoked": "No registrations have been revoked.",
          "historyPage": "Page {{page}} of {{pages}}",
          "ready": "Ready",
          "setupRequired": "Setup required",
          "signedOut": "Signed out",
          "offline": "Offline",
          "disabled": "Disabled",
          "needsAttention": "Needs attention",
          "takeoverPending": "A reconnect from a different Home Assistant user was verified by this device on {{time}}. No authority was transferred. Review the account and revoke this registration if the change is expected.",
          "roleRequestPending": "Requested role: {{role}}. Alarm controls are paused until this request is resolved in device setup.",
          "denyRoleRequest": "Deny role request",
          "approveWithoutNotifications": "Approve without notifications",
          "denyRoleConfirm": "Deny the request for {{role}}? The current approved role and device registration will be preserved.",
          "approveTakeover": "Approve account change",
          "rejectTakeover": "Reject request",
          "approveTakeoverTitle": "Approve this account change?",
          "rejectTakeoverTitle": "Reject this account change?",
          "approveTakeoverWarning": "The previous assignment and every operational device key will be removed. The new Home Assistant account must complete setup before it receives any RUBISE authority.",
          "rejectTakeoverWarning": "The requesting account will receive no authority. The current registration and assignment remain unchanged.",
          "orphanedTransport": "The replaced Home Assistant mobile-app transport could not be deleted automatically. It has no RUBISE authority; remove the old Home Assistant device entry during maintenance.",
          "advancedDiagnostics": "Advanced diagnostics",
          "registrationHistory": "Registration history",
          "inactiveExpiry": "Inactive registration expiry (days)",
          "revokedRetention": "Revoked record retention (days)",
          "retentionHelp": "Pending, active, and signed-out devices are revoked after 1–365 inactive days. Disabled devices are exempt. Revoked details are retained for 7–365 days.",
          "saveRetention": "Save retention settings",
          "haCleanup": "Clean up Home Assistant app devices",
          "haCleanupHelp": "Removes the devices and sensors that old or replaced RUBISE app logins left in Home Assistant. Home Assistant Companion devices are never touched.",
          "haCleanupConfirm": "Remove {count} stale RUBISE app devices from Home Assistant? {names}",
          "haCleanupNone": "No stale RUBISE app devices in Home Assistant.",
          "haCleanupDone": "Removed {count} stale RUBISE app devices from Home Assistant.",
          "retentionConfirm": "{{count}} registration(s) have already exceeded {{days}} days of inactivity and will be revoked immediately. Apply this shorter expiry?",
          "lastTrustedActivity": "Last trusted activity: {{time}}",
          "notificationReady": "RUBISE alerts ready",
          "notificationPaused": "RUBISE alerts paused",
          "revocationReason": "Reason: {{reason}}",
          "feedback": {
            "set_alias": "Registration name saved.",
            "disable": "{{count}} registrations disabled.",
            "enable": "{{count}} registrations re-enabled.",
            "revoke": "{{count}} registrations revoked and unlinked from RUBISE.",
            "approve_takeover": "Account change approved. The device must complete setup again.",
            "reject_takeover": "Account change request rejected.",
            "deny_role_request": "Role request denied. The existing approved role is unchanged.",
            "approve_targetless_panel": "Alarm Panel approved. Notification delivery remains unlinked.",
            "disable_one": "{{count}} registration disabled.",
            "enable_one": "{{count}} registration re-enabled.",
            "revoke_one": "{{count}} registration revoked and unlinked from RUBISE.",
            "sos_button_on": "SOS button turned on for this phone.",
            "sos_button_off": "SOS button turned off for this phone."
          },
          "manageFailed": "The app registration change could not be saved.",
          "noTarget": "RUBISE could not create a setup target for this app registration yet. Keep the app connected, then try Complete setup again.",
          "renameTitle": "Rename app registration",
          "selectTargetTitle": "Choose notification target",
          "revokeTitle": "Revoke {{count}} app registrations?",
          "alias": "Administrator alias",
          "aliasHelp": "This name is stored only in RUBISE and is not overwritten when the app reconnects. Leave it empty to use the reported device name.",
          "selectTargetHelp": "Choose the Home Assistant notification target for {{name}}.",
          "notificationTarget": "Notification target",
          "revokeWarning": "Revocation is terminal. RUBISE access, registered keys, assignments, and pending secure approvals for the selected registrations will be removed.",
          "haRegistrationRemains": "RUBISE also removes this phone's device and its sensors from Home Assistant. Home Assistant Companion devices are not affected.",
          "confirmRevoke": "Revoke registration",
          "sosButton": {
            "title": "SOS button",
            "confirm": "This phone will show an SOS button. Press and hold raises an emergency. No PIN is needed.",
            "limit": "Personal phones only in this release.",
            "hiddenUntilOn": "Until SOS is on, the button stays hidden."
          },
          "notifyNameConflict": "This RUBISE registration and another app on the same phone, usually the Home Assistant Companion, share the Home Assistant notify name {{service}}. Automations that use it may reach the wrong app. Revoke this registration if the RUBISE app is no longer installed, or open the RUBISE app so it registers under its own name.",
          "replacedTargetOff": "This phone had taken over notifications from {{name}}, which is still not receiving any alerts.",
          "bringBackReplaced": "Bring back {{name}}"
        },
        "readinessChecks": {
          "target_active": {
            "label": "Device is active",
            "help": "Restore this device if it was removed from RUBISE."
          },
          "target_enabled": {
            "label": "RUBISE alerts are enabled",
            "help": "Turn on Receive RUBISE alerts on this device, then save again."
          },
          "target_available": {
            "label": "Home Assistant can reach the app",
            "help": "Open the app and check its Home Assistant notification registration and permissions."
          },
          "user_assigned": {
            "label": "A RUBISE user is assigned",
            "help": "Choose the person who owns or uses this device."
          },
          "user_access": {
            "label": "The assigned user currently has access",
            "help": "Review the user's access schedule and permissions."
          },
          "personal_profile": {
            "label": "Personal profile is selected",
            "help": "Secure device approval requires the Personal profile."
          },
          "secure_action_enabled": {
            "label": "Secure device approval is enabled",
            "help": "Enable secure device approval for protected alarm actions."
          },
          "capability_supported": {
            "label": "Authenticated actions are supported",
            "help": "Update or re-register the RUBISE app so Home Assistant reports authenticated action support."
          },
          "restore_reconciled": {
            "label": "Restored security state is reconciled",
            "help": "Review and save the device assignment after restoring a backup."
          }
        },
        "setup": {
          "title": "Configure notification target",
          "appTitle": "Set up RUBISE App",
          "essentials": "Essentials",
          "appRegistration": "App registration",
          "appRegistrationHelp": "Choose the pending RUBISE App registration shown on the phone you are setting up.",
          "selectAppRegistration": "Choose an app registration",
          "appRegistrationRequired": "Choose the pending RUBISE App registration for this notification target.",
          "advanced": "Advanced notification and security settings",
          "advancedSecurity": "Protected action policy",
          "total": "Total targets",
          "companionDevices": "Companion App devices",
          "browserPush": "Browser push",
          "noBrowserPush": "No browser push targets are configured.",
          "otherServices": "Other notification services",
          "progressLabel": "Device setup progress",
          "identityStep": "Identity",
          "alertsStep": "Alerts & security",
          "reviewStep": "Review",
          "previous": "Back",
          "next": "Next",
          "delivery": "Receive RUBISE alerts on this device",
          "deliveryHelp": "When enabled, RUBISE sends alarm and system messages to this device. Turning it off pauses alerts without deleting its setup.",
          "companionSecurity": "Personal Companion security",
          "securityHelp": "Protected action approval is security-sensitive and is saved immediately through Credential Manager with administrator and Config Lock checks.",
          "assignedUser": "Assigned RUBISE user",
          "unassigned": "Not assigned",
          "usageProfile": "Device usage profile",
          "secureApproval": "Allow secure device approval",
          "pinFallback": "Allow RUBISE PIN fallback",
          "readiness": "Setup readiness",
          "readinessHelp": "Every check must pass before this personal device can securely approve protected alarm actions.",
          "deliveryReadinessHelp": "Verification checks delivery and the requirements for the selected usage profile.",
          "readinessNotChecked": "Save and verify to check this device.",
          "userRequired": "Choose an assigned RUBISE user for Personal or Shared alarm interface profiles.",
          "saveAndVerify": "Save and verify",
          "savingAndVerifying": "Saving and verifying…",
          "verifiedReady": "Setup was saved and this device is ready.",
          "verifiedAttention": "Setup was saved, but one or more readiness checks need attention.",
          "savedVerificationFailed": "Setup was saved, but readiness could not be checked. Check the connection and try verification again.",
          "partialSave": "Companion security was saved, but notification settings were not. The saved security state was refreshed; review the error and save again.",
          "saveFailed": "Companion App setup could not be saved.",
          "staleConflict": "This setup changed elsewhere while you were editing. Your draft is preserved. Review these fields before saving again: {{fields}}",
          "useDeviceDefault": "Use device default",
          "testTitle": "Test notification target",
          "testKind": "Test type",
          "testPlain": "Plain notification",
          "testPlainHelp": "Tests basic delivery without action buttons.",
          "testActionable": "Action buttons",
          "testActionableHelp": "Sends a harmless Open RUBISE button. It does not arm, disarm, acknowledge, or clear anything.",
          "testSeverity": "Test severity",
          "sendTest": "Send test",
          "testConfirmed": "The target confirmed receipt of the test notification.",
          "testAccepted": "Home Assistant accepted the test. Check the destination to confirm that it was displayed.",
          "testUnconfirmed": "Home Assistant completed the send request, but RUBISE did not receive device confirmation. Check the Companion App notification registration, permissions, and push diagnostics.",
          "transport": "Transport",
          "receipt": "Receipt status",
          "effectiveMode": "Effective mode",
          "overrideApplied": "Volume override applied",
          "addTarget": "Add target"
        },
        "companionSecurity": {
          "summary": "{{profile}} · secure actions: {{status}}",
          "configured": "configured",
          "notConfigured": "not configured",
          "configure": "Configure in Credential Manager",
          "profiles": {
            "personal": "Personal",
            "shared_alarm_interface": "Alarm Panel",
            "notification_only": "Notification Only"
          }
        },
        "sections": {
          "mobile": "Discovered notification targets",
          "manual": "Manual notification services",
          "customEvents": "Custom event notification targets"
        },
        "actions": {
          "completeSetup": "Complete setup",
          "manage": "Manage",
          "configureInNotifications": "Configure in Notifications",
          "addManualNotifyService": "Add manual notify service",
          "addCustomEventTarget": "Add custom event target",
          "editEventTarget": "Edit event",
          "removeFromRubise": "Remove from RUBISE",
          "restore": "Restore",
          "deletePermanently": "Delete permanently"
        },
        "lifecycle": {
          "removedTitle": "Removed devices",
          "removedDescription": "Excluded targets stay saved so discovery cannot re-add them. They are disabled and detached from every RUBISE route.",
          "empty": "No removed notification devices.",
          "removedAt": "Removed: {{time}}",
          "stableId": "Stable ID: {{id}}",
          "notAvailable": "Not available",
          "feedback": {
            "removed": "Device removed from RUBISE and {{count}} live references were detached. Safe routes were saved for recovery.",
            "restored": "Device restored disabled. {{restored}} safe routes were recovered; {{conflicts}} conflicts and {{manual}} manual dependencies still need review.",
            "purged": "Device configuration was permanently deleted. Delivery history remains available. Suspended rules that depended on it now require manual repair.",
            "restoredStillOff": "The device is restored but still off, so it receives nothing yet. Turn it on when you are ready.",
            "turnOn": "Turn on"
          },
          "dialog": {
            "title": "Remove notification device from RUBISE?",
            "detach": "The target will be disabled and detached from all RUBISE notification routes.",
            "discovery": "Discovery will remember the exclusion and will not re-add or enable this target.",
            "homeAssistant": "The underlying Home Assistant entity, device, service, or HTML5 browser registration will not be deleted.",
            "restore": "You can restore it later, but it will return disabled and unrouted."
          },
          "purgeDialog": {
            "title": "Permanently delete this removed device?",
            "warning": "This permanently deletes the RUBISE device configuration, saved preferences, and device-specific message-template overrides. It cannot be restored.",
            "history": "Existing notification delivery history is preserved.",
            "homeAssistant": "The underlying Home Assistant entity, device, service, or HTML5 browser registration is not deleted.",
            "suppression": "For Home Assistant-discovered targets, RUBISE keeps only a hidden suppression marker so discovery cannot recreate the device."
          },
          "preview": {
            "automatic": "Dependency-safe route changes",
            "routeCount": "{{count}} safe route bindings can be detached or restored automatically.",
            "sensorAlerts": "{{count}} Sensor Alert rules may suspend or resume depending on usable enabled targets.",
            "manual": "Manual reapproval or permanently revoked state",
            "conflicts": "{{count}} routes cannot be restored automatically because their owner was edited or deleted.",
            "conflicts_one": "{{count}} route cannot be restored automatically because its owner was edited or deleted."
          },
          "restoreDialog": {
            "title": "Restore this notification device to RUBISE?",
            "disabled": "The device returns disabled. Routes may be recovered, but delivery will not resume until an administrator enables the device.",
            "manual": "Trusted no-PIN authority, Quick Arm authority, and revoked runtime actions are never restored automatically."
          }
        },
        "html5": {
          "manualPath": "Settings > Devices & services > HTML5 Push Notifications",
          "lastFailure": "Last send failure: {{time}}",
          "status": {
            "available": "Available",
            "temporarilyUnavailable": "Temporarily unavailable",
            "subscriptionExpired": "Subscription expired",
            "registrationRemoved": "Registration removed",
            "entityMissing": "Entity missing",
            "disabled": "Disabled",
            "pendingReload": "Reload in progress",
            "replacementAvailable": "Replacement available",
            "unknown": "Status unknown"
          },
          "reason": {
            "available": "Home Assistant currently exposes this browser push target.",
            "temporarilyUnavailable": "The saved target is temporarily unavailable. Its configuration and references are preserved.",
            "subscriptionExpired": "The browser subscription rejected a send as expired. Register browser push again, then replace this target with the new endpoint.",
            "registrationRemoved": "The previous browser registration is no longer present in Home Assistant.",
            "entityMissing": "The saved Home Assistant notification entity is not currently loaded.",
            "disabled": "This notification entity is disabled in Home Assistant's entity registry.",
            "pendingReload": "RUBISE asked Home Assistant to reload HTML5 Push Notifications and is waiting for reconciliation.",
            "replacementAvailable": "A new unconfigured browser registration is available. Review it before replacing the saved endpoint.",
            "unknown": "RUBISE could not determine the current runtime health of this target."
          },
          "feedback": {
            "replaced": "Replacement saved. Existing groups, rules, and templates still reference the same RUBISE target.",
            "registrationReady": "Browser registration noted. Reload HTML5 Push Notifications, then recheck for the new endpoint.",
            "reloaded": "HTML5 Push Notifications reloaded and runtime status rechecked.",
            "reloadUnavailable": "Automatic reload was not available. Open {{path}}, reload it, then recheck.",
            "rechecked": "Runtime status rechecked.",
            "testAccepted": "Home Assistant accepted the test request. This does not prove that the browser displayed it.",
            "testConfirmed": "Browser confirmed receipt of the test notification.",
            "testUnconfirmed": "Home Assistant's push provider accepted the test, but RUBISE did not receive browser confirmation within 3 seconds. Check browser and OS notification permissions, site data and the service worker, and reverse-proxy HTTPS and WebSocket handling."
          },
          "repair": {
            "title": "Repair browser push target",
            "stepsTitle": "Recovery steps",
            "stepOpen": "Open Home Assistant in the browser that should receive notifications.",
            "stepRegister": "Allow notifications and register HTML5 browser push again.",
            "stepRecheck": "Return here and select Recheck. If a new endpoint appears, replace the saved endpoint below.",
            "manualPath": "Manual path: {{path}}.",
            "endpoint": "Newly discovered HTML5 endpoint",
            "chooseReplacement": "Choose a replacement",
            "preserveReferences": "Replacement changes only the Home Assistant endpoint. The stable RUBISE target ID and all existing references are preserved."
          },
          "actions": {
            "repair": "Repair",
            "registrationReady": "I registered this browser",
            "recheck": "Recheck",
            "reload": "Reload integration",
            "sendTest": "Send test",
            "useReplacement": "Use replacement",
            "addTarget": "Add target"
          },
          "candidates": {
            "title": "New browser registrations",
            "description": "These HTML5 endpoints are visible in Home Assistant but are not configured in RUBISE. Review the browser name before adding one; RUBISE never guesses ownership by name.",
            "available": "Available to add"
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Door / gate",
          "description": "Reports whether a door, gate, or similar contact sensor is open or closed. Usually triggers the alarm when it becomes open."
        },
        "window": {
          "label": "Window",
          "description": "Reports whether a window contact sensor is open or closed. Usually triggers the alarm when it becomes open."
        },
        "opening": {
          "label": "Opening",
          "description": "Reports whether a door, window, hatch, or similar opening is open or closed."
        },
        "motion": {
          "label": "Motion",
          "description": "Reports movement. Usually triggers the alarm when motion becomes active."
        },
        "occupancy": {
          "label": "Occupancy",
          "description": "Reports presence or occupancy. Usually triggers the alarm when presence becomes active."
        },
        "vibration": {
          "label": "Vibration",
          "description": "Reports shaking, tampering, impact, or movement on a protected object."
        },
        "smoke": {
          "label": "Smoke",
          "description": "Reports smoke detection. Usually used for safety alerts and urgent notifications."
        },
        "moisture": {
          "label": "Moisture / water leak",
          "description": "Reports water or moisture detection. Usually used for safety alerts or automation reactions."
        },
        "gas": {
          "label": "Gas",
          "description": "Reports hazardous gas detection. Usually used for safety alerts and urgent notifications."
        },
        "carbonMonoxide": {
          "label": "Carbon monoxide",
          "description": "Reports carbon monoxide detection. Usually used for safety alerts and urgent notifications."
        },
        "tamper": {
          "label": "Tamper",
          "description": "Reports that a sensor or device may have been opened, moved, or tampered with."
        },
        "battery": {
          "label": "Battery",
          "description": "Reports a low-battery condition. Usually useful for maintenance notifications, not as an intrusion alarm trigger."
        },
        "unknown": {
          "label": "Unknown",
          "description": "The entity does not expose a recognized device class. You can still add it manually, but verify which state should count as active."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Light",
          "description": "Can be turned on/off and may support brightness, color, or effects."
        },
        "switch": {
          "label": "Switch",
          "description": "Simple on/off device such as a siren relay, plug, or power switch."
        },
        "button": {
          "label": "Button",
          "description": "Momentary action such as reboot, pulse, test, or trigger. Buttons do not stay on or off."
        },
        "script": {
          "label": "Script",
          "description": "Runs a Home Assistant script. Useful for complex alarm reactions."
        },
        "scene": {
          "label": "Scene",
          "description": "Activates a saved Home Assistant scene."
        },
        "siren": {
          "label": "Siren",
          "description": "Controls a siren entity if available. Useful for alarm-triggered reactions."
        },
        "select": {
          "label": "Select",
          "description": "Advanced controllable entity with selectable options. Use only when you understand the device behavior."
        },
        "number": {
          "label": "Number",
          "description": "Advanced controllable entity with numeric values. Use only when you understand the device behavior."
        }
      },
      "badges": {
        "connected": "Connected",
        "autoDiscovered": "Auto",
        "available": "Available",
        "unavailable": "Unavailable",
        "unknown": "Unknown",
        "rubiseEntity": "RUBISE entity",
        "sourceManaged": "Source managed",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "Integrated RF Bridge",
        "externalRfBridge": "External RF Bridge"
      },
      "empty": {
        "noMobileDevices": "No mobile app notification devices discovered yet.",
        "noManualDevices": "No manual notification devices added.",
        "noCustomEventTargets": "No custom event notification targets added.",
        "noBinarySensors": "No compatible binary sensors found.",
        "noRegisteredTargets": "No registered targets yet. Register entities below or add custom ones.",
        "noOutputEntities": "No output entities found.",
        "noEventEntities": "No event entities found via discovery.",
        "noConnectedEventSources": "No event sources connected yet. Add one from the list below."
      },
      "actions": {
        "bindAsInput": "Bind as input",
        "scanning": "Scanning...",
        "refreshMobileDevices": "Discover notification targets",
        "manualNotifyDevice": "Manual notify device",
        "customEventTarget": "Custom event target",
        "addAlarmInput": "Add alarm input",
        "customTarget": "Custom target",
        "customEvent": "Custom event",
        "registerAsTarget": "Register as target",
        "addAsSensorSource": "Add as sensor source",
        "addCustomEventEntity": "Add custom event entity"
      },
      "labels": {
        "customEvent": "Custom event",
        "registered": "Registered",
        "sensorSourceActive": "Sensor source active"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "RF Bridge binary sensors"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Binary sensors exposed by the integrated RF Bridge. These are only shown when RF Bridge binary sensor exposure is enabled."
      },
      "sourceManaged": {
        "title": "Source-managed binary sensors",
        "description": "These entities are generated or managed by RUBISE Home Alarm sources such as MQTT or RF Bridge. They are hidden here by default to avoid duplicate bindings.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "External RF Bridge",
          "haEntity": "HA entity",
          "rubiseInternal": "RUBISE",
          "unknown": "Unknown"
        },
        "actions": {
          "manageMqtt": "Manage in MQTT Manager",
          "manageRfBridge": "Manage in RF Bridge",
          "manageSensors": "Manage in Sensors",
          "internalSource": "Internal source",
          "unknownSource": "Unknown source"
        }
      },
      "entityLifecycle": {
        "excludeWarning": "Remove this entity from RUBISE? Its live RUBISE links will be detached, and it will remain available in Removed devices for restoration.",
        "purgeTitle": "Permanently delete this removed entity from RUBISE?",
        "purgeWarning": "This deletes the saved exclusion and cannot be undone. If the entity still exists in Home Assistant, discovery may offer it again as a new candidate.",
        "homeAssistantUnchanged": "The underlying Home Assistant entity or device is not deleted.",
        "excludedFeedback": "The entity was removed from RUBISE. {{count}} live links were detached.",
        "restoredFeedback": "The entity was restored to discovery. Review and re-enable it before it can trigger alarm routes.",
        "purgedFeedback": "The removed entity was permanently deleted from RUBISE storage. It may be discovered again if it still exists in Home Assistant."
      }
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Disarmed",
        "arming": "Arming",
        "arming_home": "Arming Home",
        "arming_away": "Arming Away",
        "armed_home": "Armed Home",
        "armed_away": "Armed Away",
        "armed_night": "Armed Night",
        "armed_vacation": "Armed Vacation",
        "armed_custom_bypass": "Armed Custom Bypass",
        "pending": "Entry delay",
        "triggered": "Triggered",
        "lockedOut": "Locked out",
        "unavailable": "Unavailable",
        "unknown": "Unknown"
      },
      "actions": {
        "armHome": "Arm Home",
        "armAway": "Arm Away",
        "armNight": "Arm Night",
        "armVacation": "Arm Vacation",
        "armCustomBypass": "Arm Custom",
        "disarm": "Disarm",
        "clear": "Clear",
        "enter": "Enter",
        "backspace": "Backspace",
        "history": "History",
        "guidedTest": "Run guided alarm test"
      },
      "pin": {
        "code": "Code",
        "enterCode": "Enter code",
        "enterCodeForAction": "Enter code to {{action}}"
      },
      "status": {
        "ready": "Ready",
        "readyToArm": "Ready to arm",
        "protected": "Protected",
        "stateUnavailable": "State unavailable",
        "alarmTriggered": "Alarm triggered",
        "triggeredBy": "Triggered by {{sensor}}",
        "entryDelay": "Entry delay · {{time}}",
        "exitDelay": "Exit delay · {{time}}",
        "lockedOutRemaining": "Locked out · {{time}}",
        "activeSensors": "{{count}} active sensors",
        "lastSensor": "Last sensor: {{sensor}}",
        "lastActivity": "Last activity: {{sensor}}",
        "activeSensors_one": "{{count}} active sensor"
      },
      "sections": {
        "activeSensors": "Active sensors",
        "recentActivity": "Recent activity"
      },
      "sensors": {
        "more": "+ {{count}} more",
        "noneActive": "No active sensors",
        "noRecentActivity": "No recent activity"
      },
      "timers": {
        "exit_delay": "Exit delay",
        "entry_delay": "Entry delay",
        "trigger_timeout": "Trigger timeout",
        "lockout": "PIN lockout"
      },
      "messages": {
        "ready": "Ready",
        "readyToArm": "Ready to arm",
        "sensorsActive": "{{count}} sensors active",
        "noModesEnabled": "No arm modes enabled. Configure modes in RUBISE Home Alarm.",
        "enterPin": "Enter PIN",
        "pinRequired": "PIN required",
        "wrongPin": "Wrong PIN",
        "pinLocked": "PIN locked",
        "commandAccepted": "Command accepted",
        "commandUnavailable": "Command unavailable",
        "commandNotAllowed": "Command not allowed",
        "missingCode": "PIN required",
        "invalidPayload": "Invalid command payload",
        "triggeredBy": "Triggered by {{sensor}}",
        "recentActivity": "Recent activity",
        "activeSensors": "Active sensors",
        "lastAction": "Last action",
        "sourceHealth": "Source health",
        "configError": "Configure an alarm_control_panel entity for this card.",
        "eventsUnavailable": "Live updates unavailable; polling fallback may be needed.",
        "safetyGestureEnabled": "Safety gesture enabled",
        "sensorsActive_one": "{{count}} sensor active"
      },
      "editor": {
        "layout": "Layout",
        "autoProfile": "Auto profile",
        "updateMode": "Update mode",
        "pinEntryMode": "PIN entry mode",
        "showRecentSensors": "Show recent sensors",
        "showActiveSensors": "Show active sensors",
        "showZones": "Show zones",
        "showSourceHealth": "Show source health",
        "sosEnabled": "Safety gesture",
        "sosGesture": "Gesture",
        "sosHoldSeconds": "Hold seconds",
        "activityTimeFormat": {
          "label": "Activity time",
          "elapsed": "How long ago",
          "clock": "Clock time",
          "both": "Both"
        },
        "moreViewMode": {
          "label": "More details view",
          "takeover": "Card screen",
          "dialog": "Popup"
        },
        "language": {
          "label": "Language",
          "auto": "Auto",
          "description": "Auto follows the RUBISE panel language when available, then the Home Assistant language, with English as fallback."
        },
        "iconUrl": {
          "label": "Custom icon URL",
          "description": "Optional image URL. If unavailable, the RUBISE emblem is used."
        },
        "hiddenAction": {
          "title": "Hidden action",
          "enabled": "Enable hidden action",
          "description": "Optional hidden gesture for emergency/SOS actions without showing a visible SOS button.",
          "gesture": "Gesture",
          "gestures": {
            "disabled": "Disabled",
            "cornerTopLeft": "Hold top-left corner",
            "cornerTopRight": "Hold top-right corner",
            "cornerBottomLeft": "Hold bottom-left corner",
            "cornerBottomRight": "Hold bottom-right corner",
            "holdDisarm": "Hold Disarm",
            "holdPinButton": "Hold keypad button"
          },
          "holdSeconds": "Hold duration",
          "pinButton": "Keypad button",
          "confirm": "Require confirmation",
          "disarmWarning": "If Disarm opens PIN confirmation, configure a keypad-button gesture as a backup."
        }
      },
      "more": {
        "showAll": "Show all",
        "back": "Back",
        "close": "Close",
        "recentActivityTitle": "Recent activity",
        "activeSensorsTitle": "Active sensors",
        "count": "{{count}} items",
        "count_one": "{{count}} item"
      },
      "hiddenAction": {
        "ready": "Action ready",
        "confirm": "Confirm",
        "cancel": "Cancel",
        "sent": "Action sent",
        "failed": "Action failed",
        "prompt": "Confirm this action or cancel."
      },
      "sensorStates": {
        "open": "Open",
        "closed": "Closed",
        "detected": "Detected",
        "clear": "Clear",
        "active": "Active",
        "inactive": "Inactive",
        "wet": "Wet",
        "dry": "Dry",
        "on": "On",
        "off": "Off",
        "cleared": "Cleared",
        "alarm": "Alarm",
        "triggered": "Triggered",
        "motion": "Motion",
        "no_motion": "No motion",
        "normal": "Normal",
        "idle": "Idle",
        "activity": "Activity"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "Custom sensor"
      }
    },
    "recipes": {
      "repeat": {
        "label": "Repeat",
        "weekly": "Every week",
        "once": "Once",
        "date": "Date",
        "onceHelp": "Runs once on this date, then turns itself off. You can re-arm it afterwards.",
        "onceOn": "Once on {{date}}",
        "dateRequired": "Choose the date to run on."
      },
      "skip": {
        "skipNext": "Skip next run",
        "undo": "Undo skip",
        "skipping": "Skipping {{date}}"
      },
      "runOnce": {
        "label": "Run once, then turn off",
        "help": "Turns itself off after its next successful run. Re-arm it to use it again.",
        "badge": "Runs once",
        "rearm": "Turn on again"
      },
      "nobodyHome": {
        "label": "Only when nobody is home",
        "help": "Uses the household from Phone Departure, or every Home Assistant person if there is none. If anyone is home, or presence can't be checked, nothing is armed.",
        "badge": "Nobody home"
      },
      "dateRange": {
        "label": "Limit to dates",
        "help": "Runs only between these dates, then turns itself off.",
        "from": "From",
        "to": "To",
        "badge": "{{start}} – {{end}}"
      },
      "randomOffset": {
        "label": "Random offset (minutes)",
        "help": "Moves each start and end by up to this many minutes, differently every day, so the house doesn't look automated. 0 turns it off.",
        "badge": "Random ±{{minutes}} min"
      },
      "reactionLimits": {
        "title": "When to react",
        "delay": "Delay (seconds)",
        "delayHelp": "With a delay, the actions run only if the alarm is still in the same state when the delay ends.",
        "cooldown": "Cooldown (minutes)",
        "window": "Only between these times",
        "windowHelp": "The range can cross midnight.",
        "mode": "Only when armed as",
        "modeHelp": "Checks the mode the alarm was armed in.",
        "sensorAlertNote": "For a Sensor Alert, the mode is the alarm's current mode, and Only when disarmed matches while the alarm is disarmed. After a delay, the actions run if the reaction is still on and still linked to the rule.",
        "delayBadge": "After {{seconds}} s",
        "cooldownBadge": "Cooldown {{minutes}} min"
      },
      "results": {
        "skipped_by_user": "Skipped",
        "household_home": "Someone was home",
        "householdHomeNamed": "{{name}} was home",
        "household_unknown": "A household member's location was unknown",
        "household_unavailable": "Household presence was unavailable",
        "missed_while_offline": "Missed while Home Assistant was offline",
        "cooldown_active": "Cooldown",
        "outside_schedule": "Outside its days or times",
        "mode_filter_inactive": "The alarm mode didn't match",
        "state_changed_during_delay": "The alarm state changed during the delay",
        "action_target_not_registered": "The device isn't added under Devices → Alarm Actions",
        "action_target_unavailable": "The device is unavailable",
        "action_capability_changed": "The device no longer supports this action",
        "action_confirmation_required": "The action must be confirmed in the recipe",
        "action_target_excluded": "The device was removed from Alarm Actions",
        "action_validation_failed": "The action settings don't suit the device",
        "incomplete_action": "An action is incomplete",
        "service_call_timeout": "Home Assistant didn't confirm the action in time"
      },
      "errors": {
        "once_date_in_past": "That date and time have already passed.",
        "date_range_in_past": "That date range has already ended.",
        "no_next_run": "There is no upcoming run to skip.",
        "smart_arm_rule_revision_conflict": "This rule was changed somewhere else, for example in the RUBISE app. Reload and try again.",
        "invalid_recurrence": "Choose a valid repeat setting.",
        "nobody_home_requires_arm": "\"Only when nobody is home\" is for arming only.",
        "invalid_date_range": "Choose a start date on or before the end date.",
        "invalid_random_offset": "The random offset must be 0 to 60 minutes.",
        "invalid_cooldown_seconds": "The cooldown must be 0 to 1440 minutes.",
        "invalid_delay_seconds": "The delay must be 0 to 3600 seconds.",
        "invalid_time_window": "Choose different start and end times.",
        "scheduler_unavailable": "The scheduler isn't running yet. Try again in a moment.",
        "tag_is_personal": "This is someone's personal tag, so it can't run actions.",
        "tag_already_used": "Another tag in this list already uses it.",
        "tag_not_in_home_assistant": "Home Assistant doesn't have this tag any more.",
        "alarm_step_not_allowed": "Choose what the alarm does under Alarm, not as an action."
      },
      "title": "Recipes",
      "description": "Recipes run simple actions when the alarm changes state or when a schedule is reached. They can control lights, switches, scenes, scripts, or emit compatibility events. Recipes do not replace Home Assistant automations; they provide common alarm-focused shortcuts.",
      "time": {
        "automaticTimezone": "Uses Home Assistant time automatically ({{timezone}}). Timezone and 12/24-hour display changes apply without editing this schedule."
      },
      "tabs": {
        "alarmReactions": "Alarm Reactions",
        "actionSchedules": "Action Schedules",
        "vacationSchedules": "Vacation Schedules",
        "alarmScheduler": "Alarm Scheduler",
        "smartArmTriggers": "Smart Arm Triggers",
        "tags": "Tags"
      },
      "help": {
        "alarmReactions": "Run actions when the alarm enters a selected state, such as triggered, armed away, or disarmed, or when a linked Sensor Alert rule fires.",
        "actionSchedules": "Run actions at a fixed time. You can optionally limit the schedule to one alarm mode.",
        "vacationSchedules": "Run presence-style actions while you are away or while Vacation mode is active.",
        "alarmScheduler": "Automatically arm the alarm at fixed times. Scheduled disarm is optional and should be used carefully.",
        "smartArmTriggers": "Let selected sensors request arming through the normal alarm pipeline. Smart Arm can arm only; it never disarms the alarm."
      },
      "alarmReactions": "Alarm reactions",
      "inputAdapters": "Input adapters",
      "vacationSchedules": "Vacation schedules",
      "addAlarmAction": "Add Alarm Action",
      "editAlarmAction": "Edit Alarm Action",
      "addSchedule": "Add Schedule",
      "editSchedule": "Edit Schedule",
      "noAlarmActions": "No alarm actions configured.",
      "noSchedules": "No schedules configured.",
      "noActions": "No actions",
      "test": "Test",
      "testing": "Testing...",
      "fired": "Fired!",
      "confirmDelete": "Delete {{name}}? Its runtime state will also be removed.",
      "testLiveConfirm": "This is a live test of {{name}} and will execute {{count}} real action(s). It may operate connected equipment or change the alarm state. Continue?",
      "testUnnamedRecipe": "this recipe",
      "operationalStates": {
        "active": "Ready",
        "suspended": "Suspended",
        "needs_attention": "Needs attention",
        "invalid": "Invalid"
      },
      "issues": {
        "invalid_recurrence": "Invalid repeat setting",
        "invalid_date_range": "Invalid date range",
        "invalid_random_offset": "Invalid random offset",
        "nobody_home_requires_arm": "Nobody-home check is for arming only",
        "invalid_cooldown_seconds": "Invalid cooldown",
        "invalid_delay_seconds": "Invalid delay",
        "invalid_time_window": "Invalid time window",
        "invalid_days": "Invalid days",
        "action_target_removed": "An action target was removed",
        "action_target_disabled": "An action target is disabled",
        "action_target_purged": "An action target was permanently deleted",
        "recipe_changed_while_suspended": "The recipe changed while suspended",
        "approval_required": "Administrator approval is required",
        "approval_revoked": "Administrator approval was revoked",
        "approval_schedule_changed": "Schedule changes revoked approval",
        "legacy_pin_migration_review_required": "Review is required after removing legacy stored PIN authority",
        "invalid_name": "The name is invalid",
        "invalid_alarm_action": "The alarm action is invalid",
        "days_required": "Select at least one weekday",
        "invalid_time": "The scheduled time is invalid",
        "invalid_timezone": "The timezone is not a valid IANA timezone",
        "scheduled_disarm_not_allowed": "Scheduled disarm has not been explicitly allowed",
        "id_required": "The recipe identifier is missing",
        "trigger_states_required": "Select at least one alarm state or Sensor Alert rule",
        "invalid_trigger_state": "A trigger state is not supported",
        "invalid_sensor_alert_rule_ids": "A linked Sensor Alert rule is invalid",
        "too_many_sensor_alert_rules": "Link up to 16 Sensor Alert rules",
        "invalid_start_time": "The start time is invalid",
        "action_required": "Add at least one action",
        "invalid_event_action": "The custom event action is invalid",
        "invalid_service_action": "The Home Assistant service action is invalid",
        "invalid_mode_filter": "The alarm mode limit is invalid",
        "no_end_action": "An end time requires an explicit end action",
        "too_many_actions": "The recipe contains too many actions",
        "invalid_action": "The action definition is invalid",
        "invalid_json_payload": "The action data is not valid JSON",
        "json_payload_must_be_object": "Action data must be a JSON object",
        "manual_action_acknowledgement_required": "A compatibility action requires administrator acknowledgement",
        "missing_event_type": "The custom event name is missing or invalid",
        "action_payload_too_large": "The action data exceeds the size limit"
      },
      "actions": {
        "title": "Actions",
        "add": "Add action",
        "addReaction": "Add reaction",
        "deviceAction": "Device action",
        "deviceActionHelp": "Control a known Home Assistant entity that RUBISE can handle directly, such as a light, switch, scene, script, or helper.",
        "customEvent": "Custom event",
        "customEventHelp": "Custom Event fires a Home Assistant event for compatibility with automations or integrations that are not directly controlled by RUBISE.",
        "editorHelp": "Choose a registered target when available. Use manual entity ID only when the target is not listed.",
        "eventType": "Event type",
        "eventData": "Event data JSON",
        "eventDataHelp": "Use valid JSON. Use {} if no data is needed.",
        "customEvents": "Custom events",
        "devicesGroup": "Devices",
        "eventOptionPrefix": "[Event] {{name}}",
        "noTargets": "No registered targets yet. Open Devices and register a target, or enter an entity ID manually.",
        "compatibilityWarning": "Advanced manual service calls bypass the registered action editor. RUBISE still validates their domain, service, entity, and data at execution time.",
        "compatibilityAcknowledge": "I understand this compatibility action may operate the selected Home Assistant entity.",
        "entityId": "Entity ID",
        "state": "State",
        "entityNotFound": "Entity not found in Home Assistant",
        "selectAction": "Select action...",
        "service": "Service, for example turn_on",
        "types": {
          "device": "Device action",
          "homeAssistantService": "Home Assistant service",
          "sceneScript": "Scene or script",
          "customEvent": "Custom event"
        },
        "helpers": {
          "device": "Control a known Home Assistant entity that RUBISE can handle directly, such as a light, switch, scene, script, or helper.",
          "homeAssistantService": "Call a Home Assistant service such as light.turn_on, switch.turn_off, or script.turn_on.",
          "sceneScript": "Activate a scene or run a script.",
          "customEvent": "Fire a Home Assistant event for compatibility with other automations or integrations.",
          "eventData": "Event data must be valid JSON. Use {} if no data is needed.",
          "serviceData": "Optional Home Assistant service data as JSON. Use {} if no data is needed."
        },
        "editor": {
          "type": "Action type",
          "target": "Target",
          "chooseRegisteredTarget": "Choose registered target",
          "manualEntityId": "Manual entity ID",
          "manualEntityHelp": "Use this only when the target is not listed.",
          "noTargets": "No registered targets found. Enter a Home Assistant entity ID manually.",
          "remove": "Remove action",
          "serviceName": "Service name",
          "serviceData": "Service data JSON",
          "addSuccessAction": "Add success action",
          "addReactionAction": "Add reaction action",
          "addScheduledAction": "Add scheduled action",
          "addStartAction": "Add start action",
          "addEndAction": "Add end action"
        },
        "validation": {
          "invalidJson": "Event data must be valid JSON. Use {} if no data is needed."
        }
      },
      "dialogs": {
        "addReaction": "Add alarm reaction",
        "editReaction": "Edit alarm reaction",
        "reactionSubtitle": "Send a Home Assistant action when selected alarm states occur or a linked Sensor Alert fires.",
        "triggerHelp": "Choose which alarm states will run this reaction. Example: Triggered turns on lights when the alarm fires.",
        "sensorAlertTriggerHelp": "Choose Sensor Alert rules that run this reaction when they fire, even if no phone receives the alert. Use alarm states, Sensor Alert rules, or both.",
        "noSensorAlertRules": "No Sensor Alert rules yet. Add one on the Sensor Alerts tab.",
        "actionScheduleSubtitle": "Run actions at a fixed time. You can optionally limit the schedule to one alarm mode.",
        "vacationSubtitle": "Run presence-style actions while you are away or while Vacation mode is active.",
        "alarmScheduleSubtitle": "Request alarm arming or optional disarming through the existing alarm pipeline.",
        "overnightHelp": "Overnight ranges are supported. For example, 22:00 to 06:00 starts on the selected day and continues into the next morning."
      },
      "validation": {
        "nameRequired": "Name is required",
        "daysRequired": "Select at least one day",
        "invalidTime": "Enter a valid time",
        "invalidJson": "Event data must be valid JSON. Use {} if no data is needed.",
        "triggerRequired": "Select at least one alarm state or Sensor Alert rule"
      },
      "modeFilters": {
        "always": "Always",
        "disarmed": "Only when disarmed",
        "armedHome": "Only when armed home",
        "armedAway": "Only when armed away",
        "armedNight": "Only when armed night",
        "armedVacation": "Only when armed vacation",
        "armedCustomBypass": "Only when armed custom bypass"
      },
      "actionSchedules": {
        "add": "Add action schedule",
        "edit": "Edit action schedule",
        "modeFilter": "Alarm mode limit",
        "startActions": "Start actions",
        "endActions": "End actions",
        "endActionsHelp": "End actions run at the end time in the displayed order. They are stored independently from the start phase.",
        "regenerateEndActions": "Regenerate end actions",
        "regenerateConfirm": "Replace the current end actions with safe inverses derived from the start actions?",
        "empty": {
          "title": "No action schedules yet.",
          "description": "Add a schedule to run simple Home Assistant actions at a fixed time."
        }
      },
      "reactions": {
        "add": "Add reaction",
        "edit": "Edit reaction",
        "sensorAlertBadge": "Sensor Alert: {{name}}",
        "ruleRemoved": "Rule removed"
      },
      "schedules": {
        "addActionSchedule": "Add action schedule",
        "addVacationSchedule": "Add vacation schedule"
      },
      "scheduler": {
        "add": "Add alarm schedule",
        "edit": "Edit alarm schedule",
        "alarmAction": "Alarm action",
        "time": "Time",
        "timezone": "Timezone",
        "scopedApprovalHelp": "Saving changes revokes any previous approval. An administrator must review and approve this exact action, timing, recurrence, and success-action definition before it can be enabled. Schedule time follows Home Assistant automatically.",
        "approved": "Approved",
        "approvalRequired": "Approval required",
        "reviewApprove": "Review and approve",
        "approvalConfirm": "Approve this exact schedule? Later changes to its action, timing, recurrence, or success actions will revoke approval. Time follows Home Assistant automatically.",
        "allowDisarm": "Allow this schedule to disarm the alarm",
        "allowDisarmHelp": "Scheduled disarm can reduce security. Enable it only for trusted routines.",
        "disarmWarning": "Scheduled disarm can reduce security. Use only for trusted routines.",
        "disarmBadge": "Scheduled disarm",
        "successActions": "Actions after success",
        "successActionsHelp": "Optional actions to run only after the scheduled alarm action succeeds.",
        "empty": {
          "title": "No alarm schedules yet.",
          "description": "Add a schedule to arm the alarm automatically."
        },
        "actions": {
          "armHome": "Arm home",
          "armAway": "Arm away",
          "armNight": "Arm night",
          "armVacation": "Arm vacation",
          "armCustomBypass": "Arm custom bypass",
          "disarm": "Disarm"
        },
        "pinPolicies": {
          "backend": "Use alarm settings",
          "always": "Always require PIN",
          "never": "No PIN, only if backend allows it"
        },
        "validation": {
          "disarmRequiresConfirmation": "Enable the scheduled-disarm confirmation before saving a disarm schedule."
        }
      },
      "smartArm": {
        "add": "Add Smart Arm trigger",
        "enableFeature": "Enable Smart Arm Triggers",
        "globalStatus": "Smart Arm",
        "enabled": "Enabled",
        "disabled": "Disabled",
        "invalid": "Invalid",
        "rulesConfigured": "rules configured",
        "conditions": "Conditions",
        "cooldown": "{{seconds}}s cooldown",
        "oncePerWindow": "Once per schedule window",
        "delay": "pending delay",
        "lastResult": "Last result",
        "lastOk": "Ready to arm",
        "test": "Test",
        "testWouldRun": "Test would request arming",
        "testWouldNotRun": "Test would not run",
        "sourceUnknown": "Unknown source",
        "safetyNote": "Smart Arm Triggers only request arming through the existing alarm pipeline. They cannot disarm, bypass PIN rules, or directly change alarm state.",
        "armOnlyWarning": "Smart Arm is arm-only. Use Alarm Scheduler for clock-based disarm, and keep disarm opt-in there.",
        "empty": {
          "title": "No Smart Arm triggers yet.",
          "description": "Add a trigger to let a trusted sensor request arming when the right conditions are met."
        },
        "pending": {
          "title": "Smart Arm pending",
          "runsAt": "runs at",
          "cancel": "Cancel pending arm"
        },
        "dialog": {
          "add": "Add Smart Arm trigger",
          "edit": "Edit Smart Arm trigger",
          "subtitle": "Choose a sensor, trigger, arm action, schedule, and safeguards. This feature requests arming only."
        },
        "templates": {
          "title": "Starter templates",
          "leave_house": {
            "title": "Leave the house",
            "description": "Use a final exit, gate, or outside door to request Arm Away."
          },
          "bedtime": {
            "title": "Bedtime",
            "description": "Use a hallway or bedroom sensor to request Arm Night during the evening."
          },
          "manual_sensor": {
            "title": "Custom sensor",
            "description": "Start from a simple sensor-based arm request."
          },
          "area_protection": {
            "title": "Area protection",
            "description": "Use an area sensor to request arming a chosen mode after a pending delay."
          }
        },
        "sections": {
          "source": "Source",
          "trigger": "Trigger",
          "action": "Arm request",
          "schedule": "Schedule",
          "conditions": "Safeguards"
        },
        "fields": {
          "name": "Trigger name",
          "enabledHelp": "Disabled Smart Arm triggers stay saved but do not request arming.",
          "manualEntity": "Manual Home Assistant entity ID",
          "durationSeconds": "Duration seconds",
          "windowSeconds": "Close window seconds",
          "delaySeconds": "Pending delay seconds",
          "pinPolicy": "PIN policy",
          "allowCancel": "Allow cancellation during pending delay",
          "allowCancelHelp": "If the sensor turns back during the delay, the pending arm is cancelled. “Becomes active” and “Opens” triggers don't do this, because buttons and motion sensors clear by themselves.",
          "from": "From",
          "to": "To",
          "timezone": "Timezone",
          "blockTriggered": "Block while alarm is triggered",
          "blockTriggeredHelp": "Avoids starting a new arming request during an active alarm.",
          "blockPending": "Block while alarm is pending",
          "blockPendingHelp": "Avoids stacking Smart Arm requests on top of entry or exit delay.",
          "blockSos": "Block during SOS / Duress",
          "blockSosHelp": "Emergency incidents prevent automatic arming requests.",
          "cooldownSeconds": "Cooldown seconds",
          "disarmBlockSeconds": "Wait after a disarm (seconds)",
          "disarmBlockHelp": "The sensor can't arm this soon after someone disarms, so coming home doesn't arm the alarm again. 0 turns this off.",
          "oncePerWindow": "Once per schedule window",
          "oncePerWindowHelp": "Prevents the same trigger from arming repeatedly during one scheduled window."
        },
        "sources": {
          "choose": "Choose sensor source",
          "managed": "Managed sensors",
          "rfBridge": "RF Bridge sensors",
          "binarySensors": "Home Assistant binary sensors",
          "sensor": "Managed sensor",
          "rf_bridge_sensor": "RF Bridge sensor",
          "ha_binary_sensor": "Home Assistant binary sensor",
          "service": "Service source"
        },
        "sourceHelp": "Use trusted sensors that represent intentional presence or exit behavior. Smart Arm sources should not be sensors that commonly flap or trigger accidentally.",
        "triggers": {
          "becomesActive": "Becomes active",
          "becomesInactive": "Becomes inactive",
          "opens": "Opens",
          "closes": "Closes",
          "activeFor": "Active for",
          "inactiveFor": "Inactive for",
          "opensThenCloses": "Opens then closes"
        },
        "triggerHelp": "Choose the sensor transition that should request arming. Duration triggers wait before evaluating conditions.",
        "pinPolicies": {
          "useAlarmSettings": "Use alarm settings",
          "neverRequirePin": "No PIN, only if backend allows it",
          "requireConfirmation": "Require confirmation"
        },
        "schedule": {
          "always": "Always active",
          "scheduled": "Scheduled",
          "disabled": "Disabled"
        },
        "scheduleHelp": {
          "always": "This trigger can request arming at any time.",
          "scheduled": "This trigger only requests arming during the selected time window. Overnight ranges are supported.",
          "disabled": "The trigger is saved but will not request arming until re-enabled."
        },
        "validation": {
          "sourceRequired": "Select a source sensor or enter a Home Assistant binary sensor entity."
        },
        "blockReasons": {
          "household_home": "Someone is home",
          "household_unknown": "A household member's location is unknown",
          "household_unavailable": "Household presence is unavailable",
          "none": "No blocking reason",
          "allowed": "Allowed",
          "disabled": "Disabled",
          "feature_disabled": "Smart Arm disabled",
          "rule_disabled": "Rule disabled",
          "global_disabled": "Smart Arm disabled",
          "validation_failed": "Validation failed",
          "schedule_disabled": "Schedule disabled",
          "schedule_inactive": "Outside schedule",
          "outside_schedule": "Outside schedule",
          "alarm_state_not_allowed": "Alarm state not allowed",
          "alarm_triggered": "Alarm is triggered",
          "alarm_pending": "Alarm is pending",
          "sos_active": "SOS / Duress active",
          "pending_rule_exists": "Another Smart Arm request is pending",
          "pending_exists": "Another Smart Arm request is pending",
          "cooldown_active": "Cooldown active",
          "already_fired_this_window": "Already ran during this schedule window",
          "already_ran_this_window": "Already ran during this schedule window",
          "zone_not_clear": "A required clear zone is active",
          "clear_zone_active": "A required clear zone is active",
          "sensor_not_clear": "A required clear sensor is active",
          "clear_sensor_active": "A required clear sensor is active",
          "entity_condition_failed": "Entity condition not met",
          "required_entity_inactive": "A required entity is inactive",
          "required_entity_active": "An entity that must be inactive is active",
          "motion_recently_detected": "Recent motion condition not met",
          "no_motion_window": "No-motion condition not met",
          "manual_disarm_block": "Blocked after manual disarm",
          "presence_home": "Presence condition says someone is home",
          "presence_away": "Presence condition says everyone is away",
          "requires_confirmation": "Confirmation required",
          "pending_expired": "The delay ended while Home Assistant was off",
          "confirmation_not_sent": "No phone could be asked to confirm",
          "dependency_suspended": "Paused: a sensor it uses was disabled or removed",
          "no_matching_rule": "No matching rule",
          "unknown_source": "Unknown source",
          "source_inactive": "Source is inactive",
          "trigger_not_matched": "Trigger condition not matched",
          "waiting_for_close": "Waiting for close event",
          "rule_not_found": "Rule not found",
          "disarm_not_supported": "Smart Arm cannot disarm",
          "invalid_alarm_action": "Invalid arm action",
          "source_required": "Source required",
          "invalid_schedule": "Invalid schedule",
          "days_required": "Select at least one day",
          "location_profile_disabled": "Phone departure profile disabled",
          "location_safety_ack_required": "Safety acknowledgement required",
          "location_entity_required": "Presence entity required",
          "location_invalid_entity": "Invalid presence entity",
          "location_state_unsafe": "Presence state is unknown or unavailable",
          "location_not_home_before_departure": "Entity was not Home before departure",
          "location_not_away": "Entity is not away from Home",
          "location_not_everyone_away": "Not everyone selected is away",
          "location_stale": "Presence update is too old",
          "location_condition_failed": "A do-not-arm condition is active",
          "location_episode_active": "A departure episode is already pending",
          "location_episode_completed": "This departure episode already ran",
          "location_alarm_not_disarmed": "Alarm is not disarmed",
          "user_absent": "Person is marked Absent"
        }
      },
      "locationAware": {
        "departureSystem": {
          "peerRefresh": "Ask other phones for a fresh location when someone leaves",
          "peerRefreshHelp": "Arming waits up to 60 seconds after the grace period for their answers. Phones with location updates turned off are never asked.",
          "createdOn": "Created on {name}",
          "unknownPhone": "a phone",
          "reportingOff": "Location updates off",
          "reportingZones": "Zone updates only",
          "reportingInterval": "Updates every {minutes} min",
          "homeNetworks": "{count} home Wi-Fi networks",
          "departureGrace": "Departure range: {meters} m",
          "wifiArming": "Home Wi-Fi arming",
          "wifiArmingHelp": "{name} reports when it leaves your home Wi-Fi. RUBISE still decides and applies every household check.",
          "wifiModes": {
            "wifi_and_location": "Wi-Fi and location (safest)",
            "wifi_or_location": "Wi-Fi or location",
            "wifi_only": "Wi-Fi only"
          },
          "wifiGrace": "Minutes away from home Wi-Fi",
          "wifiOnlyWarning": "Wi-Fi can drop for many reasons, such as a router restart or a weak signal. With Wi-Fi only, the grace period is the only protection.",
          "wifiOnlyAck": "I understand the risk of arming from Wi-Fi alone",
          "wifiOnlyAckRequired": "Confirm the Wi-Fi only warning before saving.",
          "exempt": "Ignores household check",
          "exemptLabel": "Arm even if others are home",
          "exemptHelp": "Skips the household check for this rule. Use it only for Home or Night modes.",
          "exemptAck": "I understand this rule can arm the alarm with people inside",
          "exemptAckRequired": "Confirm the household check warning before saving.",
          "householdTitle": "Household check",
          "householdHelp": "Departure rules don't arm while anyone else tracked by RUBISE is home. Everyone watched by a rule counts, plus the people you tick here.",
          "householdOffWarning": "The household check is off: each rule arms on its own, even if someone else is still home.",
          "unknownAsHome": "Count members with unknown location as home",
          "unknownAsHomeWarning": "If this is on, a phone that is off or offline blocks every departure rule.",
          "extraPeople": "Also count these people:",
          "state": {
            "home": "Home",
            "away": "Away",
            "unknown": "Unknown",
            "absent": "Absent"
          }
        },
        "title": "Phone departure arming",
        "description": "Optionally arm the alarm when selected Home Assistant presence entities leave Home. This uses Home Assistant's Home zone only.",
        "globalEnabled": "Enable phone departure arming",
        "add": "Add phone arming profile",
        "minutes": "min grace",
        "graceRadiusSummary": "+ {distance} {unit} map margin",
        "episode": "Episode",
        "resetEpisode": "Reset episode",
        "testWouldArm": "Test would request arming",
        "testWouldNotArm": "Test would not arm",
        "testArmAccepted": "Test arm accepted",
        "testArmFailed": "Test arm failed",
        "safetyNote": "Phone departure arming is optional and conservative. It never disarms, only stores GPS locations if you turn that on, and checks the alarm is still disarmed before requesting arming.",
        "armOnlyWarning": "This feature can arm only. It never disarms the alarm and never bypasses the normal alarm pipeline.",
        "policyHelp": "Specific person watches one selected person. Any selected watches the first selected entity that leaves Home. Everyone selected waits until all selected entities are away.",
        "behavior": {
          "autoArm": "Automatically arm",
          "quickArmPrompt": "Send quick-arm notification",
          "monitorOnly": "Monitor only",
          "help": "Choose what happens after the departure grace period completes and all safety checks pass."
        },
        "noPresenceEntities": "No person or device_tracker entities were found. Create a Home Assistant person or device tracker first.",
        "noNotificationDestination": "No notification devices are configured yet.",
        "safetyAckText": "Review this carefully before enabling. Unknown or unavailable location states fail closed, and already-away phones after restart do not arm until they return Home and leave again.",
        "setupAndTest": "Set up & test",
        "setupPrimary": "Set up phone departure arming",
        "onboardingAction": "Add profile",
        "viewSetupSteps": "View setup steps",
        "warning": {
          "title": "Phone location can be delayed",
          "body": "Phone Departure Arming depends on Home Assistant presence updates. Phones can delay background GPS updates because of battery, mobile data, operating-system, or Companion App limits. Test this feature with your own phone before relying on it.",
          "learnMore": "Open setup and testing guide",
          "dismissForever": "Dismiss forever",
          "dismissConfirmBody": "Hide this Phone Departure Arming reliability warning? You can show it again from System > UI Settings."
        },
        "liveMap": {
          "action": "Live location test",
          "actionShort": "Live test",
          "openForProfile": "Open live location test for this profile",
          "title": "Live Home Zone Test",
          "description": "Verify the Home Assistant Home zone and live device locations used by Phone Departure Arming.",
          "safetyNote": "This is a live diagnostic view only. It never changes the alarm state and RUBISE does not store location history.",
          "trackedOnly": "Tracked devices only",
          "allLocationDevices": "All location-capable HA devices",
          "deviceScope": "Location device scope",
          "homeZone": "Home zone",
          "devices": "Devices and tracking status",
          "available": "Available",
          "unavailable": "Unavailable",
          "needsAttention": "Needs attention",
          "takeoverPending": "A reconnect from a different Home Assistant user was verified by this device on {{time}}. No authority was transferred. Review the account and revoke this registration if the change is expected.",
          "roleRequestPending": "Requested role: {{role}}. Alarm controls are paused until this request is resolved in device setup.",
          "denyRoleRequest": "Deny role request",
          "denyRoleConfirm": "Deny the request for {{role}}? The current approved role and device registration will be preserved.",
          "orphanedTransport": "The replaced Home Assistant mobile-app transport could not be deleted automatically. It has no RUBISE authority; remove the old Home Assistant device entry during maintenance.",
          "radius": "Radius",
          "sourceHomeAssistant": "Source: Home Assistant",
          "centerConfigured": "Center configured",
          "coordinatesHidden": "Coordinates are hidden in RUBISE diagnostics.",
          "homeZoneNeedsAttention": "Home Assistant has not provided a usable Home zone location and radius.",
          "liveDiagnosticOnly": "Live diagnostic only",
          "diagnosticOnly": "Visual diagnostic only. Home Assistant entity state remains authoritative for departure arming.",
          "coordinatesAvailable": "Coordinates available",
          "coordinatesUnavailable": "Coordinates unavailable",
          "mapPreviewLimited": "Map preview limited",
          "nativeRendererUnavailable": "Native map renderer unavailable",
          "fallbackDiagram": "Home Zone Location Diagram",
          "retryRenderer": "Retry map renderer",
          "copySafeDiagnostics": "Copy safe diagnostics",
          "copied": "Copied",
          "refreshState": "Refresh live state",
          "profileSelector": "Testing profile",
          "allProfiles": "All profiles",
          "trackedByRubise": "Tracked by RUBISE",
          "trackedByProfile": "Tracked by {profile}",
          "diagnosticsOnly": "Diagnostics only",
          "historicalSnapshot": "Historical snapshot",
          "historicalDiagnosticSnapshot": "Historical diagnostic snapshot. Home Assistant live state remains authoritative.",
          "lastUpdated": "Last updated",
          "updatedSeconds": "Updated {seconds}s ago",
          "updatedMinutes": "Updated {minutes} min ago",
          "updatedHours": "Updated {hours} h ago",
          "updatedDays": "Updated {days} days ago",
          "unknownAge": "Last update unknown",
          "accuracy": "Accuracy +/- {meters} m",
          "notStored": "Live locations are shown only in this setup preview and are not stored by RUBISE.",
          "noProfiles": "No enabled phone departure profiles are configured yet.",
          "noEntities": "No location-capable entities are visible for this selection.",
          "noMarkerExplanation": "Departure arming can still use Home/Away state, but no live marker is available.",
          "visualOnly": "Diagnostic diagram",
          "insideVisual": "Visually inside Home zone",
          "outsideVisual": "Visually outside Home zone",
          "mapUnavailable": "Map preview unavailable. Phone Departure Arming remains unaffected.",
          "diagnosticListAvailable": "The live diagnostic list is still available, and no alarm action will be performed.",
          "readinessResult": "Readiness result",
          "simulationResult": "Departure simulation",
          "unnamedProfile": "Unnamed profile",
          "stale": "Stale",
          "states": {
            "home": "Home",
            "not_home": "Away",
            "away": "Away",
            "unknown": "Unknown",
            "unavailable": "Unavailable",
            "namedZone": "{state}"
          }
        },
        "status": {
          "noProfiles": "Off - no profiles",
          "paused": "Paused",
          "monitoring": "Monitoring {count} profiles"
        },
        "master": {
          "title": "Phone departure automation",
          "description": "When off, all phone departure profiles are paused. Manual alarm controls and saved profile settings are unchanged."
        },
        "readiness": {
          "ready": "Ready",
          "paused": "Paused",
          "needs_home_zone": "Needs attention",
          "needs_presence_entity": "Needs attention",
          "entity_unavailable": "Needs attention",
          "presence_stale": "Needs attention",
          "needs_notification_target": "Needs notification target",
          "coordinates_unavailable": "Map marker unavailable",
          "invalid_profile": "Needs attention",
          "condition_error": "Blocked",
          "blocked": "Blocked",
          "waiting_for_departure": "Waiting for departure",
          "grace_active": "Grace period",
          "already_armed": "Skipped",
          "suppressed": "Suppressed"
        },
        "readinessDescriptions": {
          "ready": "The profile has the information needed for a safe departure episode.",
          "feature_disabled": "Phone departure automation or Smart Arm is paused.",
          "location_profile_disabled": "This profile is saved but disabled.",
          "needs_home_zone": "Home Assistant Home zone location or radius is unavailable.",
          "needs_presence_entity": "Choose a valid person or device_tracker entity.",
          "entity_unavailable": "The selected presence entity is unknown or unavailable.",
          "presence_stale": "The selected phone or person has not provided a recent update.",
          "notification_target_required": "Choose at least one notification device or group before enabling this profile.",
          "notification_target_unavailable": "The configured departure notification target has no enabled devices.",
          "coordinates_unavailable": "This tracker shares zone state only. Departure arming may still work, but the marker cannot be shown.",
          "invalid_profile": "The profile has missing or invalid settings.",
          "condition_error": "A Do Not Arm condition could not be evaluated.",
          "location_condition_failed": "A Do Not Arm condition is active.",
          "already_armed": "The alarm is not disarmed, so no automatic arm request will be made.",
          "waiting_for_departure": "The profile is waiting for a real Home to Away transition.",
          "already_away_no_episode": "The selected entity is already away. Return Home, then leave again to start a new departure episode.",
          "grace_active": "A departure was detected and the grace period is running.",
          "suppressed": "Manual disarm protection is suppressing another automatic arm request for this departure.",
          "allowed": "Current checks passed.",
          "location_not_away": "The selected entity is not away from Home.",
          "location_not_everyone_away": "Not everyone selected is away yet.",
          "location_grace_radius_unavailable": "The map margin preview needs live coordinates for the selected tracker.",
          "location_within_grace_radius": "The selected tracker is visually inside the Home zone plus the diagnostic map margin.",
          "location_stale": "Presence data is too old.",
          "location_alarm_not_disarmed": "The alarm is not disarmed.",
          "paused_alarm_not_disarmed": "Location refresh is paused because the alarm is not disarmed. Checks resume when the alarm is disarmed.",
          "diagnostic_map_margin_only": "The display margin is visual only. Home Assistant Home/Away state remains authoritative.",
          "stale_home_verification_disabled": "Stale-Home verification is disabled for this profile.",
          "fresh_home": "The selected phone or person is Home and its update is still fresh.",
          "stale_home": "The selected phone or person is still Home but has not updated recently.",
          "no_companion_refresh_target": "No compatible Companion App notification device is configured for this profile.",
          "multiple_companion_refresh_targets": "More than one compatible Companion App target was found. Choose one notification target.",
          "stale_home_no_refresh_target": "The Home update is stale, but RUBISE has no compatible Companion App device to ask for a fresh update.",
          "location_refresh_pending": "A location refresh request is already waiting for a response.",
          "location_refresh_cooldown": "A recent location refresh was already requested. RUBISE is waiting before asking again.",
          "location_refresh_no_timely_response": "Home Assistant accepted the refresh command, but no tracker update was observed during the timely response window.",
          "location_refresh_command_received_no_tracker_yet": "The phone appears to have received the refresh command, but Home Assistant has not received a fresh tracker update yet.",
          "location_refresh_phone_ack_no_tracker_update": "The phone appears to have received the refresh command, but Home Assistant did not receive a fresh tracker update before the late response window expired.",
          "location_refresh_no_phone_ack": "RUBISE could not confirm that the phone received the location refresh command, and no fresh tracker update was observed.",
          "location_refresh_no_response": "No fresh Home Assistant location update was observed before the late response window expired.",
          "location_refresh_no_response_final": "No tracker update was observed before the late response window expired.",
          "location_refresh_request_failed": "Home Assistant rejected the Companion location refresh request.",
          "last_update_trigger_push_notification": "The Companion App reported a push-notification location update trigger.",
          "last_update_trigger_observed": "The Companion App last-update-trigger sensor changed after the refresh request.",
          "tracker_updated_after_refresh": "Home Assistant updated this tracker after the refresh request.",
          "tracker_updated_still_home": "The tracker updated after the refresh request and is still Home.",
          "tracker_updated_away": "The tracker updated after the refresh request and is Away. A normal Home to Away state change remains required for arming.",
          "tracker_updated_unavailable": "The tracker updated after the refresh request but is unknown or unavailable.",
          "home_update_not_stale": "The selected Home update is not old enough to request stale-Home verification.",
          "not_home": "The selected phone or person is not currently Home.",
          "companion_location_refresh_unavailable": "The Companion location refresh adapter is unavailable.",
          "quick_arm_device_required": "Choose the notification device that should receive the Quick Arm prompt.",
          "quick_arm_user_required": "Choose the RUBISE user authorized by this no-PIN Quick Arm profile.",
          "quick_arm_no_pin_ack_required": "Acknowledge the no-PIN Quick Arm warning before enabling this profile.",
          "quick_arm_prompt_failed": "RUBISE could not send the Quick Arm prompt.",
          "monitor_only": "This profile records the departure result but does not arm or send an action prompt.",
          "stale_departure_episode": "This Quick Arm action no longer matches the current departure episode.",
          "user_absent": "Paused while this person is marked Absent. It resumes by itself when the absence ends."
        },
        "map": {
          "title": "Home zone preview",
          "currentHomeZone": "Current Home zone",
          "radius": "Radius: {radius} m",
          "homeZoneNeedsAttention": "Home zone needs attention. RUBISE cannot safely use phone departure arming until Home Assistant has a valid Home location and radius.",
          "liveLocationNote": "Live locations are shown only in this setup preview and are not stored by RUBISE.",
          "coordinatesUnavailable": "Coordinates unavailable. This tracker currently provides zone state only.",
          "coordinatesUnavailableShort": "Map marker unavailable: this tracker provides zone state only.",
          "lastUpdated": "Last updated",
          "updatedSeconds": "Updated {seconds}s ago",
          "accuracy": "Accuracy +/- {meters} m",
          "diagnosticOnly": "The map is diagnostic only; Home Assistant entity state remains authoritative for automation.",
          "markerAvailable": "Map preview available",
          "noSelectedTrackers": "No selected trackers yet."
        },
        "history": {
          "title": "Phone departure activity history",
          "description": "Recent Phone Departure Arming decisions, tracker updates, refresh requests, grace periods, and arm outcomes. This log is diagnostic only and never controls arming.",
          "unavailable": "Phone departure activity history is temporarily unavailable.",
          "disabledNotice": "Phone Departure Activity History is paused. Phone Departure Arming still works normally, but new diagnostic activity is not recorded.",
          "capacityWarning": "Older phone departure activity records were cleaned up because the safety cap was reached.",
          "enabled": "Record Phone Departure Activity History",
          "enabledHelp": "Keeps a short diagnostic history for presence changes, refresh requests, grace periods, and departure arming outcomes.",
          "retention": "Retention",
          "retentionHelp": "Records are automatically cleaned after the selected retention period.",
          "longRetentionConfirm": "Long retention can reveal household routines and grow storage quickly. Continue with this retention period?",
          "days": "{count} day(s)",
          "coordinatePolicy": "Coordinate snapshots",
          "coordinatePolicyHelp": "Default is none. Approximate and exact snapshots are optional troubleshooting data and are never shown in bulk history, notifications, or logs.",
          "exactCoordinatesConfirm": "Exact location snapshots can reveal household travel patterns and are stored locally until cleanup. Enable exact coordinate storage?",
          "detailedUpdates": "Record detailed tracker updates",
          "detailedUpdatesHelp": "When enabled, meaningful tracker update observations are kept in addition to summary activity.",
          "coordinateScope": "Coordinate capture scope",
          "profileSection": "Activity history",
          "profileSectionHelp": "Choose whether this profile records extra tracker updates or overrides the global coordinate snapshot policy.",
          "profileDetailedUpdates": "Record detailed updates for this profile",
          "profileDetailedUpdatesHelp": "Use this when diagnosing one phone or person without enabling detailed capture for every profile.",
          "profileCoordinatePolicy": "Profile coordinate snapshot policy",
          "profileCoordinatePolicyHelp": "Global uses the system-wide Phone Departure Activity History setting.",
          "clearConfirm": "Clear Phone Departure Activity History? Alarm history, notification history, and profile settings are unaffected.",
          "retry": "Retry",
          "downloadSnapshot": "Download history snapshot",
          "downloadSnapshotFailed": "Could not download Phone Departure Activity History snapshot.",
          "downloadSnapshotPrivacy": "This diagnostic snapshot contains only the safe bulk history view. Exact coordinates, PINs, tags, credentials, notification tokens, and raw tracker payloads are not included.",
          "clear": "Clear activity history",
          "open": "Open activity history",
          "modalTitle": "Phone Departure Activity History",
          "modalDescription": "Review recent tracker updates, refresh requests, grace periods, and departure arming outcomes without loading the full log on the main page.",
          "settings": "History settings",
          "advancedFilters": "Filters",
          "calendarView": "Calendar view",
          "monthPrevious": "Previous month",
          "monthNext": "Next month",
          "calendarUnavailable": "Calendar view is temporarily unavailable.",
          "coordinateMarker": "{count} location",
          "selectedDay": "Selected day: {day}",
          "noActivityForDay": "No phone departure activity was recorded for this day.",
          "lastActivity": "Last activity",
          "noRecentActivity": "No recent activity",
          "viewActivity": "View activity",
          "closeDetail": "Close detail",
          "viewOnMap": "View on Home zone test map",
          "loadMore": "Load more",
          "noRecords": "No phone departure activity records match this view.",
          "unknownProfile": "Unknown profile",
          "noReason": "No extra reason was recorded.",
          "coordinatesStored": "Coordinate snapshot stored",
          "coordinatesHidden": "No coordinate snapshot",
          "coordinatesHiddenHelp": "Coordinates are disabled for this record, unavailable from Home Assistant, or hidden by policy.",
          "coordinateSnapshotVisible": "Coordinate snapshot is visible only in this detail view because it was explicitly enabled.",
          "ranges": {
            "1": "Last 24 hours",
            "7": "Last 7 days",
            "30": "Last 30 days",
            "90": "Last 90 days"
          },
          "filters": {
            "timeRange": "Time range",
            "profile": "Profile",
            "entity": "Person or tracker",
            "category": "Category",
            "outcome": "Outcome",
            "detailLevel": "Detail",
            "coordinates": "Coordinates",
            "allProfiles": "All profiles",
            "allEntities": "All people and trackers",
            "allCategories": "All categories",
            "allOutcomes": "All outcomes",
            "allDetails": "Summary and detailed",
            "allCoordinates": "All coordinate states",
            "withCoordinates": "With coordinate snapshot",
            "withoutCoordinates": "Without coordinate snapshot",
            "clear": "Clear filters"
          },
          "summary": {
            "total": "{count} total",
            "success": "{count} success",
            "failure": "{count} failed",
            "blocked": "{count} blocked",
            "cancelled": "{count} cancelled",
            "with_coordinates": "{count} with coordinates"
          },
          "categories": {
            "tracker": "Tracker",
            "refresh": "Location refresh",
            "episode": "Departure episode",
            "grace": "Grace period",
            "arm": "Arm request",
            "quick_arm": "Quick Arm",
            "profile": "Profile",
            "system": "System"
          },
          "outcomes": {
            "success": "Success",
            "failure": "Failed",
            "blocked": "Blocked",
            "skipped": "Skipped",
            "cancelled": "Cancelled",
            "info": "Info",
            "pending": "Pending",
            "no_timely_response": "No timely response",
            "no_response": "No response"
          },
          "detailLevels": {
            "summary": "Summary",
            "detailed": "Detailed"
          },
          "coordinatePolicies": {
            "global": "Use global setting",
            "none": "Do not store coordinates",
            "approximate": "Store approximate snapshots",
            "exact": "Store exact snapshots"
          },
          "coordinateScopes": {
            "significant": "Significant events only",
            "detailed": "Summary and detailed updates"
          },
          "weekdays": {
            "sun": "Sun",
            "mon": "Mon",
            "tue": "Tue",
            "wed": "Wed",
            "thu": "Thu",
            "fri": "Fri",
            "sat": "Sat"
          },
          "events": {
            "tracker_state_changed": "Tracker state changed",
            "tracker_update_observed": "Tracker update observed",
            "tracker_stale_detected": "Tracker became stale",
            "tracker_recovered": "Tracker recovered",
            "wifi_hint_detected": "Wi-Fi departure hint detected",
            "wifi_hint_ignored": "Wi-Fi departure hint ignored",
            "location_refresh_planned": "Location refresh planned",
            "location_refresh_preflight_blocked": "Location refresh preflight blocked",
            "location_refresh_requested": "Location refresh requested",
            "location_refresh_accepted": "Location refresh accepted",
            "location_refresh_failed": "Location refresh failed",
            "location_refresh_receipt_confirmed": "Location refresh receipt confirmed",
            "location_refresh_command_accepted": "Location refresh command accepted",
            "location_refresh_command_failed": "Location refresh command failed",
            "location_refresh_update_trigger_observed": "Location update trigger observed",
            "location_refresh_tracker_response_timely": "Timely tracker response observed",
            "location_refresh_tracker_response_late": "Late tracker response observed",
            "location_refresh_no_timely_response": "No timely response",
            "location_refresh_no_response_final": "No response before late window expired",
            "location_refresh_command_received_no_tracker_yet": "Command received, waiting for tracker",
            "location_refresh_phone_ack_no_tracker_update": "Phone acknowledged but tracker did not update",
            "location_refresh_no_phone_ack": "No phone acknowledgement",
            "location_refresh_paused_alarm_not_disarmed": "Location refresh paused because alarm is not disarmed",
            "location_refresh_response_fresh": "Fresh location update observed",
            "location_refresh_response_late": "Late location update observed",
            "location_refresh_no_response": "No location refresh response",
            "departure_episode_started": "Departure episode started",
            "departure_grace_started": "Departure grace period started",
            "departure_grace_cancelled": "Departure grace period cancelled",
            "departure_grace_completed": "Departure grace period completed",
            "quick_arm_prompt_sent": "Quick Arm prompt sent",
            "quick_arm_action_used": "Quick Arm action used",
            "auto_arm_requested": "Automatic arm requested",
            "arm_request_accepted": "Arm request accepted",
            "arm_request_blocked": "Arm request blocked",
            "arm_request_failed": "Arm request failed",
            "arm_request_skipped_already_armed": "Arm request skipped because alarm was already armed",
            "profile_paused": "Profile paused",
            "profile_resumed": "Profile resumed",
            "profile_needs_attention": "Profile needs attention",
            "history_capacity_cleanup": "History capacity cleanup"
          },
          "detailTitle": "Phone departure activity details",
          "detail": {
            "event": "Event",
            "time": "Time",
            "outcome": "Outcome",
            "profile": "Profile",
            "entity": "Person or tracker",
            "state": "State change",
            "category": "Category",
            "detailLevel": "Detail level",
            "reason": "Reason",
            "coordinates": "Coordinate snapshot",
            "safeSummaryParams": "Safe summary data",
            "safeDiagnostics": "Safe diagnostics",
            "privacyNote": "This detail view never stores PINs, tags, credentials, notification tokens, or raw tracker payloads. Coordinate snapshots appear only when explicitly enabled."
          }
        },
        "test": {
          "safeReadiness": "Run safe readiness test",
          "simulateDeparture": "Simulate departure",
          "noAlarmActionPerformed": "No alarm action was performed.",
          "wouldRequest": "Test would request arming",
          "wouldNotRequest": "Test would not arm",
          "simulationComplete": "Simulation complete",
          "simulationWouldArm": "RUBISE would request {action}"
        },
        "setup": {
          "title": "Set up phone departure arming",
          "subtitle": "RUBISE uses Home Assistant's Home zone and presence entities. It does not use an external map provider and never disarms automatically.",
          "homeBoundary": "1. Your Home boundary",
          "homeBoundaryIntro": "RUBISE does not create its own map boundary. It uses Home Assistant's Home zone center and radius, then watches the configured person or phone for a Home to Away change.",
          "openZoneSettings": "Open Home Assistant zone settings",
          "zoneSteps": {
            "openSettings": "Open Home Assistant Settings.",
            "openZones": "Open Areas, labels & zones.",
            "selectHome": "Select the Home zone.",
            "adjust": "Edit the map position, GPS coordinates, or radius if needed.",
            "save": "Save, then return to RUBISE and refresh this checklist."
          },
          "phoneTracking": "2. Set up phone location tracking",
          "phoneTrackingIntro": "For reliable departure detection, Home Assistant must receive background location updates from the phone.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Install and sign in to the Home Assistant Companion App.",
          "iphoneAlways": "In iOS Settings, allow Location Access: Always.",
          "iphonePrecise": "Keep Precise Location enabled.",
          "androidTitle": "Android",
          "androidInstall": "Install and sign in to the Home Assistant Companion App.",
          "androidAlways": "Allow location all the time and keep location services enabled.",
          "androidBackground": "Enable Background Location and Zone Based Tracking in the Companion App.",
          "androidPrecise": "Keep precise location enabled.",
          "androidSingleAccurate": "Enable the Single Accurate Location sensor and avoid an accuracy requirement that is too strict.",
          "androidNotifications": "Allow notifications so the silent location-refresh command can reach the app.",
          "androidBattery": "Disable battery optimization for the Home Assistant app or set it to unrestricted.",
          "androidBackgroundData": "Allow background mobile data for the Home Assistant app.",
          "androidChecklist": "Android checklist",
          "iosChecklist": "iPhone / iPad checklist",
          "iosBackgroundRefresh": "Keep Background App Refresh enabled where available.",
          "iosNotifications": "Allow notifications from the Home Assistant app.",
          "remoteAccess": "Confirm remote Home Assistant access works away from Wi-Fi.",
          "remoteAccessWarning": "If updates work on Wi-Fi but not away from Wi-Fi, check the Companion App external URL, Home Assistant Cloud or remote access, mobile data permission, and TLS/SSL connectivity.",
          "confirmTracker": "Confirm the phone appears in Home Assistant.",
          "mapPrivacy": "Departure arming can use Home/Away zone state. Exact coordinates are only needed for the live setup map marker.",
          "reliabilityRefresh": "Optional stale-Home verification can ask a compatible Companion App phone for one fresh update when it appears stuck at Home. A refresh response never arms the alarm by itself.",
          "refreshTroubleshooting": "Why refresh may not work",
          "refreshTroubleshootingIntro": "RUBISE can ask the Companion App to request a location update. The phone, operating system, network, and app permissions may still refuse, delay, or skip the update. RUBISE only acts after Home Assistant receives a fresh tracker state.",
          "refreshTarget": "Refresh command target",
          "refreshTargetUnavailable": "No compatible Companion App notify target is currently resolved for this profile.",
          "refreshWatchedEntities": "Tracker response watched",
          "refreshWatchedUnavailable": "No refresh-capable tracker has been resolved yet.",
          "directServiceIntro": "To verify whether Home Assistant Companion itself responds, run this from Home Assistant Developer Tools -> Services:",
          "directServiceAfter": "After running it, check whether the device tracker updates, the Companion last update trigger changes to Push Notification, and the phone can reach Home Assistant away from Wi-Fi.",
          "directServiceNeedsProfile": "Create or select a profile to generate an exact Home Assistant service call for its mobile target.",
          "personSetup": "3. Create or check a Home Assistant Person",
          "personIntro": "A Home Assistant Person is recommended when one household member has more than one tracker. For direct phone departure behavior, you may also select a specific device_tracker.",
          "openPeopleSettings": "Open Home Assistant People settings",
          "personCaution": "Heads-up: if a Person includes a stationary tracker such as Wi-Fi or router presence, Home Assistant may keep that Person at Home longer than the phone GPS tracker would.",
          "createProfile": "4. Choose when RUBISE should request arming",
          "createProfileIntro": "Choose the trigger style that matches your household routine.",
          "specificExample": "The selected person leaves Home, the grace period completes, then RUBISE requests Arm Away. Other household members do not block this unless added as Do Not Arm conditions.",
          "anyExample": "The first selected person or phone that leaves Home can start the profile.",
          "everyoneExample": "RUBISE waits until everyone selected is away before starting the grace period.",
          "anyWarning": "Any selected person can arm while someone else is still home. Use carefully.",
          "safetyBehavior": "5. What happens after a phone leaves",
          "lifecycle": "Phone is Home -> phone leaves Home Assistant Home zone -> grace period starts -> RUBISE checks safety conditions -> RUBISE requests normal arming once.",
          "graceExplanation": "Grace period: waits before arming so a short trip outside the zone or a quick return Home does not arm the alarm. Optional stale-Home verification can ask a compatible Companion App phone for one fresh update, but only a real Home to Away state change can start arming.",
          "alreadyArmedProtection": "Already armed protection: RUBISE requests automatic arming only while the alarm is Disarmed.",
          "manualDisarmProtection": "Manual disarm protection: after automatic departure arming, a manual disarm prevents another attempt until the person returns Home and leaves again.",
          "safeTest": "6. Test before enabling real arming",
          "realWorldTest": "Controlled real-world test",
          "realSteps": {
            "enableAfterSafe": "Enable the feature only after safe tests pass.",
            "shortGrace": "Set a short temporary grace period, such as 1 minute.",
            "disarmed": "Ensure the alarm is disarmed and you can disarm normally.",
            "leave": "Leave the Home zone with the selected phone.",
            "confirm": "Wait outside the Home zone until the grace period completes and confirm RUBISE requests the selected arm mode.",
            "disarm": "Return or use an authorized manual credential to disarm.",
            "noSecondArm": "Confirm no second automatic arm request occurs while the phone remains away."
          },
          "realCaution": "Do not run a real departure test while someone may be surprised by the alarm arming.",
          "troubleshooting": "7. Common problems"
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "Phone never leaves Home",
            "body": "Check background location permission, Companion App location tracking, Android Zone Based Tracking, iPhone Always and Precise Location, the selected entity, and whether Home Assistant receives updates while the phone is away."
          },
          "markerMissing": {
            "title": "Phone marker does not appear on map",
            "body": "The tracker may be sending zone names only rather than exact coordinates. Departure arming can still use Home/Away state."
          },
          "personStaysHome": {
            "title": "Person remains Home after phone leaves",
            "body": "The Person may use a stationary tracker such as Wi-Fi, Bluetooth, or router presence. Select the phone device_tracker directly for phone-specific departure behavior."
          },
          "needsAttention": {
            "title": "Profile shows Needs attention",
            "body": "Open the profile status details. RUBISE should show the exact issue, such as missing entity, unavailable entity, stale update, Home zone missing, invalid condition, or alarm state not eligible."
          },
          "didNotArm": {
            "title": "It did not arm",
            "body": "Check that a real Home to Away transition occurred after RUBISE started, the grace period completed, the alarm was Disarmed, no Do Not Arm condition matched, location data was fresh, and the selected mode passed normal arm checks."
          }
        },
        "empty": {
          "title": "No phone departure profiles yet.",
          "description": "Add a profile to request arming after a selected phone or person leaves Home."
        },
        "dialog": {
          "add": "Add phone departure arming",
          "edit": "Edit phone departure arming",
          "subtitle": "Use Home Assistant person or device_tracker entities to request arming after departure. Location values are not stored by RUBISE."
        },
        "sections": {
          "departure": "Departure trigger",
          "armRequest": "Arm request",
          "notificationRouting": "Notification routing",
          "conditions": "Do not arm when"
        },
        "fields": {
          "name": "Profile name",
          "enabledHelp": "Disabled profiles stay saved but do not request arming.",
          "triggerPolicy": "Trigger policy",
          "entities": "Presence entities",
          "primaryEntity": "Specific person",
          "behavior": "After departure grace period",
          "targetArmMode": "Target arm mode",
          "quickArmDevice": "Quick Arm notification device",
          "chooseNotificationDevice": "Choose notification device",
          "quickArmDeviceHelp": "The departure prompt is sent only to this configured notification device.",
          "primaryNotificationTarget": "Primary notification target",
          "notificationGroups": "Notification groups",
          "quickArmAuthentication": "Quick Arm authentication",
          "assignedUser": "Assigned RUBISE user",
          "chooseUser": "Choose user",
          "assignedUserHelp": "Required for no-PIN Quick Arm so permissions can be checked without guessing.",
          "blockedResultRoute": "Notify when arm request is blocked",
          "graceMinutes": "Grace period minutes",
          "graceRadiusEnabled": "Show diagnostic map margin",
          "graceRadiusDistance": "Map display margin",
          "graceRadiusUnit": "Unit",
          "graceRadiusHelp": "Visual aid only. Home Assistant state still decides Home or Away; this margin never authorizes arming.",
          "recentUpdateHours": "Recent update window hours",
          "requireRecentUpdate": "Require recent presence update",
          "requireRecentUpdateHelp": "Blocks arming if selected presence entities have not updated recently.",
          "requireConfirmedLocation": "Wait for a confirmed location before arming",
          "requireConfirmedLocationHelp": "When off, RUBISE arms when the countdown ends, even if this phone cannot send a fresh location. A home report still cancels it.",
          "manualDisarmSuppression": "Suppress after manual disarm",
          "manualDisarmSuppressionHelp": "After this profile arms, it will not arm again until the departure entity returns Home and leaves again.",
          "safetyAcknowledged": "I understand this can arm the alarm when selected phones leave Home."
        },
        "reliability": {
          "title": "Location reliability",
          "description": "Optional checks for phones that appear stuck at Home because Home Assistant has not received a recent update. These checks never arm by themselves.",
          "summary": "stale check {minutes} min",
          "staleHomeVerification": "Verify stale Home updates",
          "staleHomeHelp": "When the selected phone is still Home but has not updated recently, RUBISE can ask one compatible Companion App device for a fresh location update.",
          "maxHomeAgeMinutes": "Maximum Home update age (minutes)",
          "minRefreshIntervalMinutes": "Minimum refresh interval (minutes)",
          "responseWindowSeconds": "Response window (seconds)",
          "lateWindowMinutes": "Late response window (minutes)",
          "wifiHint": "Use Wi-Fi disconnect as a refresh hint",
          "wifiHintHelp": "Optional hint only. A Wi-Fi state change may request a fresh phone update, but it never counts as departure.",
          "wifiStatusEntity": "Wi-Fi status entity",
          "wifiHintNotice": "Use a binary sensor or helper that represents Wi-Fi connection state. This is never an arming trigger.",
          "notifyOnStale": "Notify when Home update becomes stale",
          "notifyOnRefreshFailure": "Notify when a refresh request fails",
          "notifyOnRecovery": "Notify when a stale tracker recovers",
          "requestLocationUpdate": "Request phone location update",
          "fullTestAction": "Run full Companion location refresh test",
          "fullTestRunning": "Running full refresh test. This can wait up to {seconds}s for a timely tracker response.",
          "target": "Target: {target}",
          "commandLabel": "Command: {command}",
          "stagePreflight": "Preflight",
          "stageNotify": "Notify service call",
          "stageReceipt": "Companion receipt",
          "stageUpdateTrigger": "Last update trigger",
          "stageTracker": "Tracker update",
          "stageResult": "Result",
          "stagePassed": "Passed",
          "notifyAccepted": "Accepted by Home Assistant through {service}.",
          "receiptRequested": "Receipt requested. Notification History will show whether a Companion receipt event matched this command.",
          "receiptNotRequested": "Receipt was not requested for this target.",
          "triggerEntitiesWatched": "{count} possible last-update-trigger sensor(s) watched.",
          "triggerUnavailable": "No Companion last-update-trigger sensor is safely associated with this profile.",
          "trackerTimely": "Tracker updated inside the timely window after {seconds}s.",
          "trackerLate": "Tracker updated late after {seconds}s.",
          "noTimelyResponse": "No tracker update was observed within {seconds}s. Late responses are still watched.",
          "noResponse": "No tracker update was observed before the {minutes} minute late-response window expired.",
          "waitingForTracker": "Waiting up to {seconds}s for a timely tracker update.",
          "watchedTrackers": "Watched tracker response entities: {entities}",
          "testAction": "Test reliability",
          "testResult": "Reliability test",
          "refreshResult": "Location refresh request",
          "refreshRequested": "Companion location update requested. Waiting up to {seconds}s for a timely tracker update; late responses are still correlated afterward.",
          "diagnosticOnly": "A refresh result is diagnostic only. Arming still requires a normal Home to Away state change."
        },
        "quickArm": {
          "title": "Quick Arm notification",
          "description": "Send the departing person a notification button instead of automatically arming.",
          "requirePin": "Require PIN",
          "noPin": "Do not require PIN",
          "noPinWarning": "No-PIN Quick Arm lets this device request the selected arm mode without entering a PIN. Use only on a trusted personal device.",
          "noPinAck": "I understand this trusted device can request this arm mode without a PIN during the current departure episode."
        },
        "notificationRouting": {
          "title": "Notification routing",
          "description": "Choose where RUBISE sends Quick Arm prompts and departure arm outcomes for this profile.",
          "required": "This profile needs a notification target before it can be enabled.",
          "help": "Automatic Arm and Quick Arm profiles always notify the affected departure device or selected route. Monitor-only profiles can stay silent.",
          "enabledDevices": "enabled devices"
        },
        "confirmation": {
          "title": "Arm confirmation",
          "description": "Choose who receives the result after a departure arm request succeeds or is blocked.",
          "phoneArmingDevices": "All phones with phone arming",
          "initiatorOnly": "Departure or initiating device only",
          "initiatorPlusSelected": "Departure or initiating device plus selected recipients",
          "selectedRecipients": "Selected recipients only",
          "allEnabledDevices": "All enabled notification devices"
        },
        "blockedRoute": {
          "off": "Off",
          "initiatorOnly": "Departure or initiating device only",
          "fallback": "Selected fallback recipients"
        },
        "units": {
          "meters": "Meters",
          "feet": "Feet",
          "metersShort": "m",
          "feetShort": "ft"
        },
        "policies": {
          "specificPerson": "Specific person leaves",
          "anySelected": "Any selected person leaves",
          "everyoneSelected": "Everyone selected is away"
        },
        "conditions": {
          "help": "These optional safeguards are separate from the departure trigger. If a condition cannot be evaluated, the profile does not arm.",
          "add": "Add condition",
          "entity": "Entity ID",
          "operator": "Operator",
          "value": "Value",
          "operators": {
            "stateEquals": "State equals",
            "stateNotEquals": "State does not equal",
            "stateIn": "State is one of",
            "numericAbove": "Numeric state above",
            "numericBelow": "Numeric state below",
            "isUnknown": "Is unknown",
            "isUnavailable": "Is unavailable"
          }
        },
        "validation": {
          "entityRequired": "Select at least one person or device tracker.",
          "primaryRequired": "Choose the specific person to watch.",
          "safetyAckRequired": "Acknowledge the safety note before enabling this profile.",
          "notificationTargetRequired": "Choose at least one notification device or group for this departure profile.",
          "quickArmDeviceRequired": "Choose the notification device that should receive the Quick Arm prompt.",
          "quickArmUserRequired": "Choose the RUBISE user for no-PIN Quick Arm.",
          "quickArmNoPinAckRequired": "Acknowledge the no-PIN Quick Arm warning before saving."
        },
        "pausedAbsent": "Paused: absent"
      },
      "vacation": {
        "title": "Vacation schedules",
        "haTime": "HA time",
        "browserTime": "Browser time",
        "timezoneMismatch": "Time zones differ — schedule times are interpreted in Home Assistant time.",
        "schedulerStatus": "Scheduler",
        "schedulerActive": "active",
        "schedulerDisabled": "disabled",
        "registeredSchedules": "registered schedules",
        "invalidSchedulesWarning": "{{count}} invalid schedule(s) are not registered.",
        "addSchedule": "Add vacation schedule",
        "editSchedule": "Edit schedule",
        "empty": {
          "title": "No vacation schedules yet.",
          "description": "Create a simple schedule to turn lights or switches on while you are away."
        },
        "name": "Schedule name",
        "enabled": "Enabled",
        "enabledHelp": "Allows this vacation schedule to run at its scheduled time.",
        "enabledBadge": "Enabled",
        "disabledBadge": "Disabled",
        "controls": "Controls",
        "scheduleControls": "Schedule controls",
        "scopeAndControl": "Scope and control",
        "manualOn": "Manual on",
        "manualOnHelp": "Manual vacation mode for this schedule. It does not disable scheduled execution.",
        "requireVacationMode": "Require Vacation mode",
        "requireVacationModeHelp": "When enabled, this schedule only runs while the alarm is armed vacation.",
        "scope": "Scope",
        "manualSimulation": {
          "label": "Manual vacation simulation",
          "description": "Turns this schedule on immediately for manual presence simulation or testing. Scheduled start and end times still work normally.",
          "help": "Runs this vacation schedule as if it is currently active. Useful for presence simulation or testing. Scheduled start and end times still work normally.",
          "badge": "Manual simulation",
          "on": "Manual simulation on",
          "off": "Manual simulation off"
        },
        "onlyVacationMode": {
          "label": "Only run in Vacation mode",
          "description": "When enabled, this schedule runs only while the alarm is armed vacation. Turn this off if you want the same presence routine to run even when Vacation mode is not active.",
          "badge": "Vacation mode only"
        },
        "days": "Days",
        "everyDay": "Every day",
        "startTime": "Start time",
        "endTime": "End time",
        "startAction": "Start action",
        "startActions": "Start actions",
        "endActions": "End actions",
        "actionsHelp": "Start actions run at the start time. End actions run only when an end time is configured.",
        "endActionsHelp": "End actions run at the end time. Leave empty to let RUBISE derive safe reverse actions when possible.",
        "endActionHelp": "End actions only run when the schedule has an explicit end action.",
        "test": "Test",
        "nextRun": "Next",
        "nextRunNone": "No next run",
        "lastRun": "Last",
        "neverRun": "Never run",
        "lastResult": "Last result",
        "errors": {
          "scheduleFailed": "Schedule failed."
        },
        "status": {
          "completed": "Completed",
          "disabled": "Disabled",
          "invalid": "Invalid",
          "no_action": "No action",
          "scheduled": "Scheduled"
        },
        "validation": {
          "nameRequired": "Schedule name is required",
          "daysRequired": "Select at least one day",
          "invalidTime": "Enter a valid time",
          "actionRequired": "Choose an action target and service"
        }
      },
      "manualOn": "Manual ON",
      "fields": {
        "label": "Label",
        "triggerWhenAlarmStateIs": "Trigger when alarm state is:",
        "triggerWhenSensorAlertFires": "When a Sensor Alert fires:",
        "offTime": "Off time",
        "activeDays": "Active days",
        "onlyVacationMode": "Only active in Vacation mode",
        "manualOverrideActive": "Manual override active",
        "manualOverrideHelp": "Forces on-actions to fire immediately regardless of alarm state. Useful for testing.",
        "onTimeActions": "On-time actions (off-time reverses turn_on -> turn_off automatically):"
      },
      "tags": {
        "help": "Scan a tag with a phone or an Alarm Panel to use it. A tag never proves who scanned it, so disarming is checked like the Disarm button.",
        "empty": "No tags yet. Add one for the front door, the bedside table or the garage.",
        "add": "New tag",
        "neverUsed": "Never used",
        "lastUsed": "Last used: {{details}}",
        "alarmNone": "Leave it as it is",
        "alarmSwitch": "Arm when off, disarm when on",
        "alarmMode": "Arm in this mode",
        "actionsAfterAlarm": "Optional actions that run after the alarm accepts the request.",
        "homeAssistant": "Start Home Assistant automations too",
        "homeAssistantHelp": "Home Assistant gets a tag with this name for your automations.",
        "who": "Who can use it",
        "onPanel": "On an Alarm Panel",
        "ask": "Ask who it is",
        "anyone": "Anyone",
        "onPanelHelp": "Arming and disarming always ask for a PIN or personal tag.",
        "anyoneWarning": "Anyone standing at the panel can run these actions, and one of them opens something or runs a script.",
        "people": "Only these people",
        "devices": "Only on these devices",
        "noneIsAll": "Choose none to allow all.",
        "when": "When it works",
        "onlyBetween": "Only between these times",
        "ends": "Stop after a date",
        "lastDay": "Last day",
        "pause": "Pause between scans (seconds)",
        "link": "The tag",
        "linkRubise": "RUBISE sticker or label",
        "linkScanned": "A sticker or code you already had",
        "linkHomeAssistant": "Home Assistant tag “{{name}}”",
        "replace": "Replace a lost tag",
        "replaceBody": "The old sticker or label stops working when you save. Write or print a new one after that.",
        "label": "Sticker and label",
        "nothing": "Add an action, or choose what the alarm does.",
        "start": {
          "title": "Start with",
          "good_night": "Good night",
          "leaving": "Leaving home",
          "home": "I'm home",
          "lights": "Lights",
          "garage": "Garage"
        },
        "nextScan": "On the next scan",
        "nextScanHelp": "Add actions here to make the tag take turns: one scan runs the actions above, the next scan runs these.",
        "whenDisarming": "When it disarms",
        "whenDisarmingHelp": "Leave this empty to run the same actions as when it arms.",
        "notify": "Tell administrators when it's used",
        "notifyHelp": "They get an alert on their phones with the tag's name, who used it and where.",
        "readers": "Also at these tag readers",
        "readersHelp": "If the tag arms, disarms, opens something or asks who it is, that person scans their own tag or finger at the reader right after.",
        "labelHelp": "Print this code and put it where you'll use it. To write an NFC sticker instead, open the tag in the app under Tools > Tags.",
        "personalNote": "Tags that show who someone is are in the Credential Manager.",
        "openCredentialManager": "Open Credential Manager"
      }
    },
    "configLock": {
      "saving": "Saving...",
      "lockNow": "Lock now",
      "editHistory": "Recent changes",
      "setupCodeUnavailable": "The reset is already committed. Its setup code cannot be displayed again; start a new reset if needed.",
      "runtimeDegraded": "Saved; runtime application failed.",
      "useCurrent": "Use current",
      "applyMine": "Apply mine",
      "auditPending": "Change committed; activity recording is pending recovery. Do not repeat the operation.",
      "editingUntil": "Editing unlocked until {{time}}",
      "status": {
        "enabled": "Enabled",
        "disabled": "Disabled",
        "passwordSet": "Admin PIN or config password",
        "adminPinOnly": "Admin PIN only"
      },
      "dialog": {
        "title": "Authorize configuration change",
        "description": "Configuration Lock is enabled. Enter an admin PIN or the Config Lock password to apply this one change.",
        "placeholder": "Admin PIN or Config Lock password",
        "authorize": "Authorize change",
        "invalidSecret": "That admin PIN or Config Lock password was not accepted.",
        "lockedOut": "Configuration changes are locked for {{seconds}} seconds after failed attempts."
      },
      "system": {
        "title": "Configuration Lock",
        "heading": "Require authorization for every configuration change",
        "description": "When enabled, the panel remains visible, but each save, delete, pairing approval, import, reset, or setup change requires an admin PIN or Config Lock password. This does not unlock a session.",
        "passwordStatus": "Authorization method",
        "lastAuthorized": "Last authorized change",
        "lockoutUntil": "Configuration changes are locked until {{time}} after failed authorization attempts.",
        "noAuthorizer": "Create an enabled admin PIN or set a Config Lock password before enabling.",
        "enable": "Enable Config Lock",
        "disable": "Disable Config Lock",
        "setPassword": "Set config password",
        "changePassword": "Change config password",
        "adminPin": "Admin PIN",
        "password": "Config password",
        "confirmPassword": "Confirm password",
        "editor": {
          "enable": "Enter an admin PIN. You may also set a Config Lock password for future changes.",
          "disable": "Enter an admin PIN to disable Config Lock. The optional config password alone cannot disable it.",
          "change_password": "Enter an admin PIN, then set a new Config Lock password. Leave the password blank to use admin PIN only."
        },
        "errors": {
          "adminPinRequired": "Enter an admin PIN.",
          "passwordMismatch": "The password confirmation does not match."
        }
      }
    },
    "backup": {
      "title": "Backup / Restore",
      "heading": "Backup / Restore Assistant",
      "description": "Export a safe RUBISE Home Alarm backup, validate an imported backup, compare it with this system, and restore selected sections deliberately.",
      "safety": {
        "title": "Safety",
        "summary": "Secrets are excluded by default. Restore requires Config Lock authorization when Config Lock is enabled.",
        "ready": "Ready: alarm and security workflows are idle.",
        "blocked": "Blocked: {{blockers}}."
      },
      "actions": {
        "createBackup": "Create backup",
        "importBackup": "Import / compare backup",
        "download": "Download backup",
        "validate": "Validate backup",
        "compare": "Compare with current setup",
        "previewRestore": "Preview restore",
        "applyRestore": "Apply restore"
      },
      "export": {
        "scope": "Backup scope",
        "name": "Backup name",
        "namePlaceholder": "Before major configuration change",
        "note": "Optional note",
        "notePlaceholder": "Describe why this backup was created",
        "customSectionsHelp": "Choose exactly which configuration sections to include."
      },
      "exportScope": {
        "full": "Full backup",
        "core": "Core alarm setup",
        "rfBridge": "RF Bridge only",
        "notifications": "Notifications",
        "recipes": "Recipes",
        "sosDuress": "SOS / Duress",
        "esphomeManager": "ESPHome Manager",
        "mqtt": "MQTT",
        "ui": "Panel and card UI",
        "auditLog": "Configuration Audit Log",
        "custom": "Custom sections"
      },
      "exportScopeDescriptions": {
        "full": "Includes all supported configuration sections with sensitive secrets removed.",
        "core": "Users, credential relink metadata, zones, modes, and managed sensors.",
        "rfBridge": "Paired RF sensors, pairing metadata, and RF Bridge settings.",
        "notifications": "Notification devices, groups, rules, Sensor Alerts, and message templates.",
        "recipes": "Alarm reactions, schedules, action targets, and smart-arm triggers.",
        "sosDuress": "SOS / Duress settings and sources.",
        "esphomeManager": "ESPHome Manager and builder configuration.",
        "mqtt": "MQTT bridge configuration without secrets.",
        "ui": "Alarm Card, history panel, language, clock, and compatibility UI settings.",
        "auditLog": "Archived configuration audit entries. This is not included in normal backups unless selected.",
        "custom": "Only the sections selected below."
      },
      "sections": {
        "users": "Users",
        "credentials": "Credential relink metadata",
        "zones": "Zones",
        "modes": "Modes",
        "sensors": "Sensors",
        "sensorAlerts": "Sensor Alerts",
        "notifications": "Notifications",
        "notificationTemplates": "Notification templates",
        "recipes": "Recipes",
        "smartArmTriggers": "Smart-arm triggers",
        "sosDuress": "SOS / Duress",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome Manager",
        "mqtt": "MQTT",
        "alarmCard": "Alarm Card",
        "history": "History",
        "guidedTest": "Run guided alarm test",
        "auditLog": "Configuration Audit Log",
        "deviceCapabilities": "Device capabilities",
        "mobileApp": "Mobile app metadata (re-enrollment required)",
        "system": "System",
        "escalation": "Escalation",
        "resourceLifecycle": "Resource lifecycle (removed and restored items)"
      },
      "options": {
        "includeHistory": "Include activity/history records",
        "includeSosIncidents": "Include SOS incident UI records",
        "includeRfEvidence": "Include RF Bridge evidence and pairing reviews",
        "includeAuditLog": "Include Configuration Audit Log",
        "includeHistoryDetail": "Adds retained activity, alarm incidents, notification delivery, and coordinate-free departure history.",
        "includeAuditDetail": "Adds the redacted administrator configuration audit section.",
        "includeSosDetail": "Adds retained incident records after portable secret filtering.",
        "includeRfDetail": "Adds retained pairing reviews and RF bursts.",
        "includeHashedCredentials": "Include safe hashed user PIN credentials",
        "hashedCredentialsWarning": "Only include hashed user PINs when moving between systems you trust. Plain PINs, Config Lock passwords, tokens, and raw credentials are never exported.",
        "secretSafety": "Portable backups exclude PIN hashes, Config Lock secrets, credential hashes, tokens, runtime state, incidents, and location data. Credential metadata is restored disabled and must be relinked."
      },
      "import": {
        "file": "Portable backup file",
        "fileHelp": "Choose a RUBISE .rubisebackup archive. Its manifest, sections, checksums, and safety limits are validated before comparison.",
        "pasteJson": "Paste backup JSON",
        "placeholder": "Paste backup JSON here..."
      },
      "summary": {
        "valid": "Backup archive is valid",
        "invalid": "Backup archive needs attention",
        "created": "Created: {{time}}",
        "warnings": "Warnings",
        "errors": "Errors",
        "counts": {
          "users": "Users",
          "zones": "Zones",
          "managedSensors": "Managed sensors",
          "rfBridgeSensors": "RF Bridge sensors",
          "notificationDevices": "Notification devices",
          "notificationRules": "Notification rules",
          "notificationTemplates": "Notification templates",
          "recipes": "Recipes",
          "sosSources": "SOS sources",
          "esphomeDevices": "ESPHome devices",
          "auditEntries": "Audit entries",
          "registeredActionTargets": "Registered action targets"
        }
      },
      "compare": {
        "ready": "Restore preview ready",
        "blocked": "Restore preview found blocking conflicts",
        "description": "Review changed sections before applying a restore.",
        "revisionBound": "This restore plan is bound to the current configuration and expires after 15 minutes.",
        "diff": "{{added}} added · {{changed}} changed · {{removed}} removed",
        "status": {
          "missing": "Missing",
          "unchanged": "Unchanged",
          "changed": "Changed",
          "added": "Added"
        }
      },
      "restore": {
        "title": "Restore backup",
        "description": "Choose sections, preview changes, and type RESTORE before applying. The restore updates configuration only after this explicit confirmation.",
        "sectionsHelp": "Select the sections to restore. Leave risky sections unchecked if you only need part of the backup.",
        "confirmationRequired": "Type RESTORE before applying this backup.",
        "mode": {
          "label": "Restore mode",
          "selective": "Selective replace",
          "mergeSafe": "Merge safe",
          "fullReplace": "Full replace"
        },
        "modeDescriptions": {
          "selective": "Replace only the selected sections from the backup.",
          "mergeSafe": "Add missing compatible items and block known conflicts.",
          "fullReplace": "Replace the selected sections exactly as stored in the backup."
        },
        "confirm": {
          "label": "Confirmation",
          "placeholder": "Type RESTORE",
          "description": "This prevents accidental restores. Active alarm behavior is not changed directly by the backup assistant."
        }
      },
      "results": {
        "exportReady": "Backup download is ready.",
        "fileLoaded": "Loaded {{name}}.",
        "restoreComplete": "Restore completed for {{count}} section(s).",
        "restoreCleanupWarning": "Restore completed. Some follow-up storage work needs attention."
      },
      "errors": {
        "requestFailed": "Backup request failed.",
        "exportMissingBackup": "The export response did not include a backup.",
        "fileReadFailed": "Could not read the selected backup file.",
        "archiveRequired": "Choose a .rubisebackup file first.",
        "archiveTooLarge": "The selected backup exceeds the 10 MB limit.",
        "previewRequired": "Preview the restore again before applying it.",
        "backupJsonRequired": "Choose or paste a backup JSON file.",
        "invalidJson": "Backup JSON is invalid.",
        "noRestoreSections": "Select at least one section to restore."
      },
      "recovery": {
        "title": "Local recovery snapshots",
        "description": "Private, exact same-install snapshots. They never leave Home Assistant and are not downloadable.",
        "empty": "No local recovery snapshots are available.",
        "confirmation": "Type CREATE for a new snapshot, or RESTORE for the selected snapshot",
        "create": "Create local snapshot",
        "restore": "Restore selected snapshot",
        "createConfirmation": "Type CREATE to make a local recovery snapshot.",
        "restoreConfirmation": "Select a snapshot and type RESTORE to recover it.",
        "created": "Local recovery snapshot created.",
        "restored": "Local recovery snapshot restored."
      }
    },
    "fingerprintVault": {
      "title": "Fingerprint vault recovery",
      "description": "Recover reusable Grow module authorization material separately from ordinary portable backups.",
      "warning": "This material can authorize protected fingerprint modules. Store exported packages offline and never include them in diagnostics or ordinary backups.",
      "acknowledgement": "I understand this operation handles reusable module authorization material.",
      "preview": "Matched {{matched}}, conflicts {{conflicts}}, ignored {{ignored}}.",
      "exported": "Encrypted fingerprint recovery package downloaded.",
      "restored": "Missing matching vault entries restored. Every affected reader now requires fresh live verification.",
      "actions": {
        "raw": "Restore raw vault and key",
        "package": "Import encrypted package",
        "export": "Export encrypted package",
        "preview": "Preview recovery",
        "apply": "Restore matching entries",
        "download": "Download encrypted package"
      },
      "raw": {
        "key": "Raw fingerprint vault key file",
        "vault": "Raw fingerprint vault file"
      },
      "package": {
        "file": "Encrypted recovery package",
        "passphrase": "Recovery package passphrase",
        "newPassphrase": "New recovery package passphrase"
      },
      "errors": {
        "fileRequired": "Choose every required recovery file.",
        "fileTooLarge": "Fingerprint recovery files must be 4 MB or smaller."
      }
    },
    "auditLog": {
      "title": "Configuration Audit Log",
      "heading": "Track configuration changes",
      "description": "Review who changed RUBISE Home Alarm settings, when it happened, and which fields changed. Secrets are always redacted.",
      "open": "Open audit log",
      "close": "Close audit log",
      "empty": "No configuration audit entries match the current filters.",
      "loaded": "Loaded {{count}} audit entries.",
      "exported": "Audit log export is ready.",
      "confirmPurge": "Purge audit entries older than the selected retention period? This action creates a new audit entry.",
      "purged": "Purged {{count}} audit entries.",
      "filters": {
        "category": "Category",
        "actor": "Actor",
        "dateRange": "Date range",
        "search": "Search"
      },
      "actions": {
        "refresh": "Refresh",
        "export": "Export",
        "exportJson": "Export JSON",
        "exportCsv": "Export CSV",
        "purge": "Purge old entries",
        "viewDetails": "View details",
        "hideDetails": "Hide details"
      },
      "settings": {
        "title": "Audit settings",
        "enabled": "Audit log enabled",
        "retentionDays": "Retention period",
        "maxEntries": "Maximum entries",
        "saved": "Audit settings saved."
      },
      "retention": {
        "days": "{{days}} days",
        "forever": "Forever"
      },
      "categories": {
        "users": "Users",
        "modes": "Modes",
        "zones": "Zones",
        "sensors": "Sensors",
        "sensorAlerts": "Sensor Alerts",
        "notifications": "Notifications",
        "notificationTemplates": "Notification Templates",
        "recipes": "Recipes",
        "smartArmTriggers": "Smart Arm Triggers",
        "sosDuress": "SOS / Duress",
        "rfBridge": "RF Bridge",
        "esphome": "ESPHome Manager",
        "mqtt": "MQTT",
        "alarmCard": "Alarm Card",
        "system": "System",
        "configLock": "Config Lock",
        "backupRestore": "Backup / Restore",
        "guidedSetup": "Guided Setup",
        "history": "History",
        "guidedTest": "Run guided alarm test",
        "auditLog": "Configuration Audit Log",
        "deviceCapabilityRegistry": "Device Capability Registry"
      },
      "actor": {
        "system": "System"
      },
      "details": {
        "action": "Action",
        "method": "Method",
        "noFieldChanges": "No field-level changes were recorded for this entry."
      },
      "sensitive": {
        "changed": "Changed",
        "set": "Set",
        "notSet": "Not set"
      },
      "summary": {
        "updated": "Configuration updated",
        "created": "Configuration created",
        "deleted": "Configuration deleted",
        "enabled": "Configuration enabled",
        "disabled": "Configuration disabled",
        "restored": "Configuration restored",
        "exported": "Configuration exported"
      },
      "errors": {
        "loadFailed": "Failed to load audit log.",
        "exportFailed": "Failed to export audit log.",
        "purgeFailed": "Failed to purge audit log.",
        "settingsFailed": "Failed to save audit settings."
      },
      "loaded_one": "Loaded {{count}} audit entry.",
      "purged_one": "Purged {{count}} audit entry."
    },
    "deviceCapabilities": {
      "title": "Device Capability Registry",
      "description": "Review controllable Home Assistant entities, register trusted action targets, and test actions used by alarm recipes.",
      "open": "Open registry",
      "refresh": "Refresh capabilities",
      "system": {
        "heading": "Review action targets",
        "summary": "{{registered}} registered · {{available}} available · {{untested}} untested · {{unavailable}} unavailable"
      },
      "summary": {
        "availableEntities": "Available entities",
        "registeredTargets": "Registered targets",
        "untestedTargets": "Untested targets",
        "unavailableTargets": "Unavailable targets"
      },
      "sections": {
        "registered": "Registered action targets",
        "registeredDescription": "Trusted targets that RUBISE can offer in Recipes, schedules, and alarm reaction editors.",
        "available": "Available controllable entities",
        "availableDescription": "Home Assistant entities with known safe actions. Unknown domains can still be used through manual service calls.",
        "manual": "Manual fallbacks",
        "manualDescription": "Register a Home Assistant entity manually or keep using custom events and advanced service calls."
      },
      "filters": {
        "search": "Search",
        "domain": "Domain",
        "area": "Area",
        "availableOnly": "Available only",
        "registeredOnly": "Registered only"
      },
      "actions": {
        "registerTarget": "Register target",
        "editTarget": "Edit target",
        "deleteTarget": "Delete target",
        "test": "Test",
        "refresh": "Refresh"
      },
      "fields": {
        "entity": "Entity",
        "friendlyName": "Friendly name",
        "category": "Category",
        "preferredAction": "Preferred action",
        "defaultParameters": "Default parameters",
        "notes": "Notes",
        "lastTested": "Last tested"
      },
      "capabilities": {
        "turnOn": "Turn on",
        "turnOff": "Turn off",
        "toggle": "Toggle",
        "activate": "Activate",
        "run": "Run",
        "lock": "Lock",
        "unlock": "Unlock",
        "openCover": "Open",
        "closeCover": "Close",
        "stopCover": "Stop",
        "press": "Press",
        "volumeSet": "Set volume",
        "manualService": "Manual service call"
      },
      "capabilityDescriptions": {
        "turn_on": "Turn the entity on.",
        "turn_off": "Turn the entity off.",
        "toggle": "Toggle the entity state.",
        "activate_scene": "Activate a scene.",
        "run_script": "Run a script.",
        "lock": "Lock a lock entity.",
        "unlock": "Unlock a lock entity.",
        "open_cover": "Open a cover.",
        "close_cover": "Close a cover.",
        "stop_cover": "Stop cover movement.",
        "press_button": "Press a button entity.",
        "volume_set": "Set media player volume.",
        "manual_service": "Use an advanced Home Assistant service call."
      },
      "parameters": {
        "brightness": "Brightness",
        "brightnessPct": "Brightness",
        "transition": "Transition",
        "duration": "Duration",
        "tone": "Tone",
        "volume": "Volume"
      },
      "status": {
        "available": "Available",
        "unavailable": "Unavailable",
        "unknown": "Unknown"
      },
      "warnings": {
        "entityUnavailable": "Entity unavailable",
        "entityMissing": "Entity missing",
        "unsupportedAction": "Unsupported action",
        "unknownCapability": "Unknown capability",
        "untestedTarget": "Untested target",
        "securitySensitiveAction": "Security-sensitive action",
        "loudActionRequiresConfirmation": "Loud action",
        "manualServiceUsed": "Manual service"
      },
      "test": {
        "title": "Test action target",
        "warningSiren": "This may activate a siren or loud device. Continue?",
        "warningUnlock": "Unlocking is security-sensitive and is not recommended for alarm automations.",
        "confirmRisky": "This action may be loud or security-sensitive. Continue?",
        "testing": "Testing...",
        "success": "Test succeeded",
        "failed": "Test failed"
      }
    },
    "system": {
      "statistics": "Statistics",
      "subtitle": "Organize interface preferences, activity and saving, security and recovery, and diagnostic tools.",
      "navigation": {
        "label": "System sections",
        "interface": "Interface",
        "activitySaving": "Activity & Saving",
        "securityRecovery": "Security & Recovery",
        "systemDiagnostics": "System & Diagnostics"
      },
      "help": {
        "title": "System settings guide",
        "description": "Interface controls change presentation only. Saving and platform controls affect background behavior. Security and recovery contains protected administration, backups, storage validation, and audit records. Diagnostics contains setup and runtime information. RF Bridge settings now live in the RF Bridge tab."
      },
      "guidedSetup": {
        "title": "Guided setup",
        "heading": "Run guided alarm setup",
        "description": "Review the core alarm setup checklist at any time: users, zones, sensors, arm modes, notifications, action targets, history, and the Smart Alarm Card.",
        "run": "Run guided setup",
        "lastCompleted": "Last completed: {{time}}",
        "never": "never"
      },
      "storageHealth": {
        "title": "Storage health",
        "description": "Read-only validation of RUBISE live storage. Validation never rewrites, resets, or migrates data.",
        "status": "Status",
        "valid": "Valid",
        "needsAttention": "Needs attention",
        "schema": "Schema",
        "classification": "Classification",
        "issues": "Issues",
        "lastMigration": "Last legacy bridge",
        "committed": "Committed and verified",
        "notCommitted": "Not committed",
        "loadFailed": "Storage health is temporarily unavailable.",
        "recoverAlarmState": "Recover alarm state",
        "recoverAlarmStateHelp": "The alarm is in an arming transition. This resumes its timer or completes an expired transition; it never arms before the deadline.",
        "validate": "Validate now",
        "downloadDiagnostics": "Download safe diagnostics",
        "openRecovery": "Open backup and recovery",
        "layout": "Storage layout",
        "migrationRecovery": "Pre-migration recovery",
        "retained": "Retained",
        "notPresent": "Not present",
        "removeMigrationRecovery": "Remove migration recovery",
        "removeRecoveryPrompt": "Type REMOVE MIGRATION RECOVERY to permanently remove the retained pre-migration recovery copy.",
        "removeRecoveryFailed": "The migration recovery copy could not be removed.",
        "recommended": "Recommended",
        "unknownIssue": "RUBISE found a storage condition that needs review.",
        "categories": {
          "schema": "Schema or migration",
          "integrity": "Storage integrity",
          "orphaned": "Orphaned or legacy data",
          "access": "Storage access",
          "general": "Storage validation"
        },
        "guidance": {
          "schema": "Create a backup, then review migration diagnostics before changing or retiring storage.",
          "integrity": "Download safe diagnostics and restore a known-good backup if validation continues to fail.",
          "orphaned": "Review the item before retirement. Do not remove live storage based on its name alone.",
          "access": "Check Home Assistant storage permissions and free disk space, then validate again.",
          "general": "Download safe diagnostics and review the validation details before making storage changes."
        },
        "transitionRecoveryFailed": "The alarm state could not be recovered."
      },
      "sensors": "Sensors",
      "zones": "Zones",
      "alertRules": "Alert rules",
      "users": "Users",
      "uiSettings": "UI Settings",
      "panelLanguage": "Panel language",
      "panelLanguageHelp": "Applies to the RUBISE Home Alarm and Alarm History panels. Notification devices keep their own language.",
      "ui": {
        "clockFormat": {
          "label": "Clock format",
          "description": "Controls how times are shown in RUBISE Home Alarm panels. Schedule execution still uses Home Assistant local time.",
          "options": {
            "auto": "Auto",
            "24h": "24-hour",
            "12h": "12-hour"
          }
        }
      },
      "warnings": {
        "title": "Warnings",
        "phoneDepartureReliability": "Phone Departure Arming reliability warning",
        "phoneDepartureReliabilityHelp": "Show the yellow setup warning again if it was dismissed from the Phone Departure Arming page.",
        "showPhoneDepartureReliabilityAgain": "Show warning again"
      },
      "sync": {
        "title": "Panel synchronization",
        "description": "Keeps configuration and live alarm state current without reloading the panel or discarding local edits.",
        "status": "Status",
        "connection": "Connection",
        "online": "Online",
        "offline": "Offline",
        "revision": "Configuration revision",
        "lastChecked": "Last revision check",
        "lastReconciled": "Last reconciliation",
        "notAvailable": "Not available",
        "reconcileNow": "Synchronize now",
        "copyDiagnostics": "Copy safe diagnostics",
        "copied": "Copied",
        "copyFailed": "Could not copy synchronization diagnostics.",
        "conflictTitle": "External changes detected",
        "conflictDescription": "This panel has unsaved edits. Keep local edits rebases them onto the newer server configuration; discard removes them.",
        "keepLocal": "Keep local edits",
        "discardLocal": "Discard local edits and synchronize",
        "states": {
          "synchronized": "Synchronized",
          "reconciling": "Synchronizing",
          "offline": "Offline",
          "stale": "Revision check needed",
          "conflict": "Review required",
          "error": "Synchronization error"
        }
      },
      "historyAppearance": {
        "title": "Alarm History appearance",
        "description": "Choose the color theme used by the native Alarm History panel. Light and dark mode still switch dynamically inside Alarm History.",
        "theme": {
          "label": "Alarm History theme",
          "description": "Controls only the native Alarm History panel colors and visual effects.",
          "options": {
            "blue": "Blue / Default",
            "noir": "Noir",
            "red": "Red",
            "gold": "Gold",
            "green": "Green",
            "pink": "Pink",
            "barebones": "Barebones"
          },
          "optionDescriptions": {
            "blue": "Default RUBISE blue theme with a blue/indigo dark palette and cyan light palette.",
            "noir": "Black and grayscale palettes with minimal color tint.",
            "red": "Wine red dark palette and scarlet red light palette.",
            "gold": "Honey gold dark palette and golden yellow light palette.",
            "green": "Emerald forest dark palette and lime green light palette.",
            "pink": "Raspberry pink dark palette and strawberry pink light palette.",
            "barebones": "Fast mode with full light/dark palettes and reduced shadows, glow, blur, gradients, and animations for slow browsers or wall panels."
          }
        },
        "themeUiElements": {
          "label": "Theme event colors",
          "description": "Choose whether event-category controls keep familiar colors or match the selected History theme.",
          "options": {
            "semantic": "Keep event colors",
            "themed": "Match selected theme"
          },
          "optionDescriptions": {
            "semantic": "Alarm trigger, triggered sensor, sensor event, and arm/disarm controls keep their familiar category colors.",
            "themed": "Event controls adapt to the selected theme for a more unified look."
          }
        },
        "note": "This changes the Alarm History panel only. It does not change the main config panel or Home Assistant theme."
      },
      "hideDisabledArmModes": "Hide disabled arm modes",
      "hideDisabledArmModesHelp": "Only show enabled modes on the overview panel",
      "sidebarPanels": "Sidebar Panels",
      "configurationPanel": "RUBISE Home Alarm configuration panel",
      "configurationPanelHelp": "Toggle via Settings > Devices & Services > RUBISE Home Alarm > Configure",
      "alarmHistoryPanel": "Alarm History panel",
      "reloadIntegrationHelp": "Reload integration to apply changes",
      "reloadIntegration": "Reload Integration",
      "reloadPanelVisibility": "Apply panel visibility changes (refreshes the page)",
      "panelTabs": {
        "title": "Panel tabs",
        "description": "Choose which configuration tabs appear in the top navigation. Hiding a tab does not disable that feature or delete its settings.",
        "alwaysVisible": "Always visible",
        "showAll": "Show all",
        "hideIntegrationManagers": "Hide integration managers",
        "errorCannotHideAll": "At least one configurable tab must remain visible.",
        "errorInvalidTabs": "One or more tab IDs are not valid."
      },
      "integratedRfBridge": "Integrated RF Bridge",
      "integratedRfBridgeEnabled": "Integrated RF Bridge enabled",
      "integratedRfBridgeEnabledHelp": "Turns on the internal pairing, ingest, and RF registry runtime.",
      "consumeExternalRfBridgeEvents": "External RF event ingress retired",
      "consumeExternalRfBridgeEventsHelp": "RUBISE no longer consumes externally fired rf_bridge_* events.",
      "emitCompatRfBridgeEvents": "Emit External Compatibility Events",
      "emitCompatRfBridgeEventsHelp": "Publish validated integrated RF activity as documented rf_bridge_* events for automations and other integrations.",
      "createRfBinarySensors": "Create RF binary sensor entities",
      "createRfBinarySensorsHelp": "Expose integrated RF sensors as Home Assistant binary_sensor entities.",
      "pairingWindowSeconds": "Pairing window seconds",
      "pairingWindowSecondsHelp": "How long the learn window stays open before the grace period.",
      "pairingSafetyEnabled": "Pairing safety window enabled",
      "pairingSafetyEnabledHelp": "Accept a short late-burst grace period after the main pairing window closes.",
      "pairingSafetySeconds": "Pairing safety window seconds",
      "pairingSafetySecondsHelp": "Late-burst grace period length after the main learn window.",
      "maxStoredBursts": "Max stored bursts",
      "maxStoredBurstsHelp": "Cap the retained burst buffer used for diagnostics and import context.",
      "integratedRuntime": "Integrated runtime",
      "standaloneCompatRuntime": "Retired external ingress runtime",
      "pairedRfSensors": "Paired RF sensors",
      "storedBursts": "Stored bursts",
      "externalPlatforms": {
        "title": "External Platforms",
        "alarmEntity": "Alarm entity",
        "pinPolicy": "External platform PIN policy",
        "pinPolicyHelp": "Controls how Home Assistant alarm_control_panel service calls behave for HomeKit, Google Home, and other external platforms.",
        "codeRequiredForArming": "Code required for arming",
        "enabledModes": "Enabled modes",
        "configureInHomeAssistant": "Configure HomeKit and Google Home in Home Assistant, not here.",
        "noPinWarning": "Disarm without PIN is enabled for external platforms. Only use this if your Home Assistant instance, voice assistants, and network are fully trusted.",
        "policies": {
          "armWithoutPin": "Arm without PIN, disarm with PIN",
          "alwaysRequirePin": "Always require PIN",
          "noPinRequired": "Allow arm and disarm without PIN"
        }
      },
      "systemInfo": "System Info",
      "haVersion": "Home Assistant version",
      "alarmState": "Alarm state",
      "integration": "Integration",
      "alwaysOn": "ON",
      "officialLanguages": "Official languages",
      "funStyles": "Fun styles",
      "selectedLanguage": "Selected language: {{language}}",
      "description": "Description: {{description}}",
      "smartCardSetup": {
        "title": "Smart RUBISE Home Alarm Card",
        "description": "Set up the modern RUBISE alarm card on your Home Assistant dashboard. The default Home Assistant alarm entity keeps working in the background.",
        "profile": {
          "expert": {
            "title": "Expert",
            "description": "Register the card only. Best if you prefer editing dashboards yourself.",
            "action": "Apply expert setup"
          },
          "recommended": {
            "title": "Recommended",
            "description": "Add the RUBISE card to Overview and hide the default Home Assistant alarm card where supported.",
            "action": "Apply recommended setup"
          },
          "compatibility": {
            "title": "Compatibility",
            "description": "Add the RUBISE card but keep the default Home Assistant alarm card visible too.",
            "action": "Apply compatibility setup"
          }
        },
        "resource": {
          "title": "Card resource",
          "register": "Register Smart Card resource",
          "installed": "Installed",
          "missing": "Missing",
          "needsReload": "Reload required",
          "manualRequired": "Manual setup required",
          "unknown": "Unknown"
        },
        "dashboard": {
          "title": "Dashboard card",
          "add": "Add RUBISE Smart Card to Overview",
          "remove": "Remove RUBISE-created card",
          "added": "Added",
          "notAdded": "Not added",
          "alreadyExists": "Already exists",
          "manualRequired": "Manual setup required",
          "target": "Target dashboard",
          "unknown": "Unknown"
        },
        "defaultCard": {
          "title": "Default Home Assistant alarm card",
          "hide": "Hide default Home Assistant alarm card",
          "show": "Show default Home Assistant alarm card",
          "visible": "Visible",
          "hidden": "Hidden",
          "notSupported": "Not supported",
          "manualRequired": "Manual setup required",
          "unknown": "Unknown",
          "description": "Keeps the alarm entity, automations, services, and history working, but hides the default card from automatic Overview dashboards where supported."
        },
        "actions": {
          "check": "Check setup",
          "copyYaml": "Copy manual card YAML",
          "copyResource": "Copy resource URL",
          "copied": "Copied",
          "openHelp": "Open setup help"
        },
        "manual": {
          "title": "Manual setup",
          "description": "Use these details if Home Assistant cannot safely update the dashboard automatically."
        },
        "result": {
          "applied": "Smart card setup applied.",
          "expertApplied": "Expert smart card setup applied.",
          "recommendedApplied": "Recommended smart card setup applied.",
          "compatibilityApplied": "Compatibility smart card setup applied.",
          "resourceRegistered": "Smart card resource registered.",
          "cardAdded": "RUBISE card added to Overview.",
          "cardRemoved": "RUBISE-created card removed.",
          "defaultHidden": "Default Home Assistant alarm card hidden.",
          "defaultShown": "Default Home Assistant alarm card shown.",
          "noDuplicate": "A RUBISE Home Alarm card already exists on this dashboard.",
          "notManaged": "This card was not created by RUBISE and will not be removed automatically.",
          "manualFallback": "Automatic setup was not possible. You can still add the card manually.",
          "notSafe": "This dashboard could not be changed safely, so no automatic changes were made.",
          "reloadRequired": "Registered",
          "copied": "Copied",
          "copyFailed": "Copy failed.",
          "statusFailed": "Setup status could not be checked.",
          "actionFailed": "Smart card setup action failed.",
          "ok": "Done.",
          "registered": "Smart card resource registered.",
          "updated": "Smart card resource updated.",
          "removed": "RUBISE-created card removed.",
          "hidden": "Default Home Assistant alarm card hidden.",
          "visible": "Default Home Assistant alarm card shown.",
          "notFound": "No RUBISE-created card was found.",
          "addFailed": "The RUBISE card could not be added automatically.",
          "manualRequired": "Manual setup required.",
          "targetViewMissing": "The target dashboard view was not found.",
          "entityNotFound": "The alarm entity was not found in the entity registry.",
          "notManagedOrEdited": "The RUBISE-created card was edited or could not be verified, so it was not removed automatically.",
          "defaultNotHiddenCardMissing": "The default card was not hidden because the RUBISE card could not be verified first.",
          "invalidProfile": "Unknown smart card setup profile."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Alarm Card",
          "description": "Customize the RUBISE alarm card and dashboard setup from the dedicated Alarm Card tab.",
          "open": "Open Alarm Card"
        }
      },
      "appAccess": {
        "label": "Access from the RUBISE app",
        "help": "Only RUBISE admin profiles on active personal phones can open Configuration and Alarm history.",
        "allowUsers": "Allow User profiles to open Configuration",
        "usersHelp": "Admins can open both panels. Users on active personal phones can open Configuration. Guests never get access.",
        "configLockRecommendation": "This grants full configuration access. Config Lock is recommended to protect changes. Guests never get access.",
        "allowUsersHistory": "Allow User profiles to open Alarm history",
        "historyUsersHelp": "Requires Alarm history to be enabled. Configuration access is separate. Guests cannot access.",
        "options": {
          "all": "Direct access",
          "elevation": "Confirmation required",
          "disabled": "Not allowed"
        },
        "optionDescriptions": {
          "all": "Allowed profiles can open directly.",
          "elevation": "Confirm with phone unlock or admin PIN.",
          "disabled": "Not allowed"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Before restore",
          "manual": "Manual snapshot",
          "recovery": "Recovery snapshot",
          "pre_import": "Before import",
          "scheduled": "Scheduled snapshot"
        }
      },
      "pushServices": {
        "title": "Push services",
        "description": "How cloud alerts reach phones when RUBISE isn't connected to Home Assistant. Each phone chooses under Settings > Advanced > Delivery readiness > Push service. Alerts are end-to-end encrypted whichever service carries them.",
        "saved": "Saved. Phones can now choose this home's Firebase project.",
        "removed": "Removed. Phones using it fall back to Local only until they choose another service.",
        "updated": "Updated.",
        "service": {
          "rubiseCloud": "RUBISE cloud",
          "homeFirebase": "This home's Firebase project",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Local only"
        },
        "homeFirebase": {
          "title": "This home's Firebase project",
          "description": "Home Assistant sends alerts through your own Firebase project, with no RUBISE gateway in between. Google still carries them.",
          "project": "Project",
          "sender": "Sends as",
          "remove": "Remove",
          "keyWarning": "The service-account key can send notifications as your project. Home Assistant keeps it private and never shows it again or includes it in backups.",
          "keyFile": "Service-account key (JSON)",
          "clientFile": "google-services.json",
          "save": "Use this project"
        },
        "unifiedpush": {
          "title": "Allow UnifiedPush",
          "description": "Phones can use a UnifiedPush distributor such as ntfy, so no Google service carries alerts. Its address must use https."
        },
        "phones": {
          "title": "Phones",
          "unavailable": "not available in this home"
        },
        "errors": {
          "projectMismatch": "The two files belong to different Firebase projects.",
          "keyInvalid": "That isn't a Firebase service-account key file.",
          "clientInvalid": "That google-services.json has no Android app for eu.rubise.homealarm.",
          "keyRefused": "Google refused this key. Check that it's still active and may send with Firebase Cloud Messaging.",
          "googleUnreachable": "Google couldn't check this key, so nothing was changed. Check Home Assistant's internet connection and try again.",
          "failed": "Push services could not be changed. Try again.",
          "filesRequired": "Choose both files.",
          "fileTooLarge": "These files are never larger than 64 KB.",
          "notJson": "One of the files isn't valid JSON."
        }
      },
      "safetyDisclaimer": "Safety notice",
      "disclaimerAccepted": "Accepted on {{date}} (version {{version}})",
      "disclaimerNotAccepted": "Not accepted yet — review it in Settings › Repairs"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "Integrated RF sensors, pairing, and diagnostics",
      "disabledNotice": "Integrated RF Bridge is disabled. You can still review registry data and diagnostics here, but pairing and live ingest actions stay blocked until you enable it in RF Bridge Settings.",
      "refreshed": "Refreshed RF Bridge data.",
      "views": {
        "overview": "Overview",
        "pairing": "Pairing",
        "sensors": "Sensors",
        "importExport": "Import / Export",
        "diagnostics": "Diagnostics",
        "settings": "Settings",
        "help": "Help"
      },
      "navSections": "RF Bridge sections",
      "help": {
        "title": "RF Bridge setup and safety guide",
        "description": "Learn how 433 MHz devices reach RUBISE, pair sensors safely, interpret diagnostics, and test without weakening alarm protections.",
        "backToOverview": "Back to overview",
        "loading": "Loading RF Bridge guide...",
        "loadFailed": "The Help view could not be loaded.",
        "failureIsolation": "RF Bridge pairing, recognition, and alarm operation are unaffected. Retry the guide or continue using the other tabs.",
        "snapshotUnavailable": "Live RF Bridge snapshot unavailable",
        "snapshotUnavailableHelp": "The guide remains available. Runtime metadata could not be loaded and no RF behavior was changed.",
        "safetyTitle": "Security boundary",
        "safetySummary": "Raw RF frames must not bypass the RF Bridge pairing and recognition manager. Pairing identifies ownership; normal Sensor Manager, zone, mode, and alarm checks still decide whether an event can trigger.",
        "jumpLabel": "Jump to RF Bridge help section",
        "snapshotTitle": "Current installation snapshot",
        "snapshotDescription": "Privacy-safe counts and switches from the current RF Bridge registry. Raw RF codes are never shown here.",
        "snapshot": {
          "runtime": "Integrated runtime",
          "paired": "Paired RF sensors",
          "bursts": "Stored diagnostic bursts",
          "binarySensors": "HA binary sensors",
          "externalEvents": "Standalone event compatibility",
          "compatEvents": "Legacy event emission"
        },
        "actions": {
          "openSystem": "Open System settings",
          "openPairing": "Open Pairing",
          "openSensors": "Open Sensors",
          "openDiagnostics": "Open Diagnostics",
          "openImportExport": "Open Import / Export"
        },
        "registry": {
          "pairingProfiles": "Pairing profiles supported by this version",
          "sensorTypes": "Managed RF sensor types",
          "warningCategories": "Diagnostic warning categories",
          "anomalyActions": "Available anomaly review actions",
          "compatibilityEvents": "Optional compatibility events",
          "services": "RF Bridge services"
        },
        "context": {
          "openGuide": "Open related guide",
          "what": {
            "title": "New to the RF Bridge?",
            "description": "Review the architecture, initial setup, and safety boundaries before pairing."
          },
          "pairing": {
            "title": "Pair with a deliberate test sequence",
            "description": "See sensor-specific pairing steps, expected captures, and duplicate handling."
          },
          "sensorManagement": {
            "title": "Understand ownership and trigger authority",
            "description": "Learn how paired records, managed sensors, zones, modes, and optional HA entities differ."
          },
          "importExport": {
            "title": "Back up without importing unsafe conflicts",
            "description": "Review validation, merge strategies, and what an RF export contains."
          },
          "settings": {
            "title": "Configure the integrated runtime",
            "description": "Enable RF processing, compatibility events, Home Assistant entities, and pairing retention from this dedicated settings view."
          },
          "diagnostics": {
            "title": "Turn warnings into safe actions",
            "description": "Use evidence and anomaly review without promoting uncertain RF codes."
          }
        },
        "sections": {
          "what": {
            "title": "What the RF Bridge does",
            "summary": "Connect common 433 MHz sensors to RUBISE's managed alarm pipeline.",
            "intro": "The integrated RF Bridge receives radio observations, groups bursts, recognizes paired devices, and emits normalized sensor activity.",
            "points": {
              "1": "Use it for compatible door contacts, PIR motion sensors, remotes, and similar one-way RF devices.",
              "2": "RF is often unauthenticated and one-way. Treat it as an alarm input, not as proof of identity.",
              "3": "The RF Bridge does not replace users, zones, modes, Sensor Manager, or the alarm state machine."
            }
          },
          "frequency": {
            "title": "433 MHz compatibility",
            "summary": "Frequency alone does not guarantee protocol compatibility.",
            "intro": "A receiver must support the modulation and protocol produced by the physical sensor.",
            "points": {
              "1": "Confirm the device frequency and local radio regulations before buying hardware.",
              "2": "Encrypted, rolling-code, bidirectional, or proprietary products may not be learnable.",
              "3": "Range depends on antennas, walls, interference, batteries, and receiver placement."
            }
          },
          "architecture": {
            "title": "How data reaches RUBISE",
            "summary": "Receiver to ESPHome or integration, then recognition, Sensor Manager, and alarm logic.",
            "intro": "RUBISE separates radio transport from recognition and alarm authorization.",
            "points": {
              "1": "A receiver captures a frame and a trusted integration forwards a normalized observation.",
              "2": "The RF Bridge groups repeated frames into bursts and matches them to an owned paired sensor.",
              "3": "A recognized event enters Sensor Manager, where zone and mode policy are applied.",
              "4": "Raw RF frames must not call alarm transitions directly or bypass the managed sensor pipeline."
            }
          },
          "esphome": {
            "title": "ESPHome relationship",
            "summary": "ESPHome can transport RF observations; RUBISE remains the recognition authority.",
            "intro": "An ESPHome receiver can expose captured data to Home Assistant and RUBISE without owning alarm decisions.",
            "points": {
              "1": "Use the documented RUBISE RF ingest service or supported event bridge.",
              "2": "Keep secrets in ESPHome/Home Assistant configuration, never in RF diagnostics or exports.",
              "3": "Validate generated ESPHome YAML before flashing and test reception before enabling alarm zones."
            }
          },
          "setup": {
            "title": "Initial setup",
            "summary": "Enable one authoritative runtime and verify clean RF reception.",
            "intro": "Start with hardware reception, then enable the integrated manager and only afterward pair alarm sensors.",
            "points": {
              "1": "Connect and validate the receiver or ESPHome bridge in Home Assistant.",
              "2": "Enable Integrated RF Bridge in System settings.",
              "3": "Choose whether standalone compatibility events should be consumed during migration.",
              "4": "Avoid running duplicate authoritative pipelines that ingest the same frame twice.",
              "5": "Open Diagnostics and confirm observations arrive before beginning pairing."
            }
          },
          "pairing": {
            "title": "Pairing guide",
            "summary": "Capture deliberate, repeated physical actions inside a bounded pairing window.",
            "intro": "Pair one device at a time in a quiet RF environment and use the matching profile.",
            "points": {
              "1": "Door contact: begin closed, start Door Contact pairing, then open and close it several times.",
              "2": "PIR: let it settle, start PIR Motion pairing, then create several separated motion activations.",
              "3": "Remote: start Remote / Other pairing and press only the intended button repeatedly.",
              "4": "Review primary trigger codes and secondary/status evidence before confirming.",
              "5": "A duplicate signature is rejected because one RF identity cannot safely belong to two records.",
              "6": "If the capture is noisy or ambiguous, cancel and repeat rather than forcing a mapping."
            }
          },
          "sensorBehavior": {
            "title": "Sensor behavior and learning",
            "summary": "Repeated observations separate trigger evidence from battery, tamper, and supervision traffic.",
            "intro": "Many RF sensors transmit several related codes; not every owned code should activate the alarm.",
            "points": {
              "1": "Primary codes identify activation evidence learned during deliberate pairing.",
              "2": "Secondary codes can represent battery, tamper, supervision, status, or unknown companion traffic.",
              "3": "Learning improves with clean repeated real-world observations.",
              "4": "Reset learning only when evidence is stale or a deliberate hardware change requires it."
            }
          },
          "triggerAuthority": {
            "title": "Ownership versus trigger authority",
            "summary": "A recognized code is not automatically allowed to trigger.",
            "intro": "Association does not grant trigger authority. RUBISE requires explicit learned trigger evidence and the normal alarm policy.",
            "points": {
              "1": "Pairing proves that codes belong to one RF sensor record.",
              "2": "Trigger-capable codes are a narrower subset supported by activation evidence.",
              "3": "Non-triggering companion codes may update diagnostics without emitting an activation.",
              "4": "Sensor enabled state, zone inclusion, arm mode, bypasses, and alarm state still apply."
            }
          },
          "doorMapping": {
            "title": "Door open and closed mapping",
            "summary": "Door state needs trustworthy directional evidence.",
            "intro": "A paired contact can be recognized before RUBISE confidently knows which observation means open or closed.",
            "points": {
              "1": "Use deliberate open and close cycles during pairing and avoid moving other RF devices.",
              "2": "\"Open/closed not known yet\" means RUBISE recognizes the sensor but not which signal means open.",
              "3": "Do not manually force a state mapping from a single observation.",
              "4": "Test both transitions in live activity before relying on open/closed history."
            }
          },
          "sensorManagement": {
            "title": "Managing RF sensors",
            "summary": "Know the difference between paired RF records, managed sensors, and HA entities.",
            "intro": "The RF Bridge registry owns radio identity; Sensor Manager owns alarm-facing configuration.",
            "points": {
              "1": "A paired RF sensor record stores recognition and learning metadata.",
              "2": "A Sensor Manager record controls name, type, enabled state, zone, and alarm behavior.",
              "3": "An optional Home Assistant binary_sensor is a convenience projection, not the RF source of truth.",
              "4": "Deleting or disabling one layer does not imply that every other layer was removed."
            }
          },
          "zonesModes": {
            "title": "Zones and armed modes",
            "summary": "Recognition happens first; current alarm policy decides the consequence.",
            "intro": "A valid RF activation can be intentionally blocked by zone and mode configuration.",
            "points": {
              "1": "Assign the managed sensor to the intended zone after pairing.",
              "2": "Include or exclude that zone in each armed mode deliberately.",
              "3": "Use live activity and a controlled arm test to verify the complete path."
            }
          },
          "diagnostics": {
            "title": "Diagnostics and warnings",
            "summary": "Read evidence, suppression, and policy blockers without exposing raw household signals.",
            "intro": "Diagnostics explain recognition quality and why an observation did or did not become an activation.",
            "points": {
              "1": "\"Open/closed not known yet\" and no trigger anchor indicate incomplete learning.",
              "2": "Mode blocked means recognition succeeded but alarm policy prevented a trigger.",
              "3": "Suppressed usually indicates duplicate burst or non-triggering companion traffic.",
              "4": "Needs review, anomaly, and code evidence require deliberate human interpretation.",
              "5": "Download diagnostics for support, but treat the file as sensitive household metadata."
            }
          },
          "anomalies": {
            "title": "Anomaly review",
            "summary": "Classify or dismiss evidence without accidentally promoting it to an alarm trigger.",
            "intro": "Anomalies are observations that do not yet fit the learned model confidently.",
            "points": {
              "1": "Associate only well-understood tamper, supervision, or status evidence.",
              "2": "Dismissal hides a reviewed anomaly; it does not make the code trigger-capable.",
              "3": "Unassociate a code when later evidence shows it does not belong to the sensor.",
              "4": "Repeat controlled testing after any model change."
            }
          },
          "importExport": {
            "title": "Import, export, and recovery",
            "summary": "Validate registry changes before applying them.",
            "intro": "Exports preserve paired sensor configuration for migration and recovery; imports can conflict with current ownership.",
            "points": {
              "1": "Export before significant RF registry maintenance.",
              "2": "Validate an import and review safe, duplicate, and conflicting signatures.",
              "3": "Add-safe is the conservative default; replace-conflicts and full-replace need deliberate review.",
              "4": "Imports do not replace a controlled physical test after restoration."
            }
          },
          "binarySensors": {
            "title": "Optional Home Assistant binary sensors",
            "summary": "Expose recognized states for dashboards and automations without creating a second alarm path.",
            "intro": "RUBISE can create HA binary_sensor entities for integrated RF sensors.",
            "points": {
              "1": "These entities mirror managed RF state and are optional.",
              "2": "Turning them off does not disable RUBISE's internal RF recognition.",
              "3": "Do not feed the projected entity back into RUBISE as a duplicate alarm source."
            }
          },
          "compatibility": {
            "title": "External Compatibility Events",
            "summary": "Publish validated integrated RF activity for automations and other integrations.",
            "intro": "External Compatibility Events are optional output-only events. RUBISE never treats externally fired rf_bridge_* events as RF ingress.",
            "points": {
              "1": "Enable emission only when a trusted automation or integration needs the public event contract.",
              "2": "The event names remain stable: rf_bridge_burst, rf_bridge_frame, sensor, battery, and pairing results.",
              "3": "Every emitted event carries integrated-origin markers and normalized fields.",
              "4": "Treat RF values and sensor identifiers as private household telemetry."
            }
          },
          "advanced": {
            "title": "Advanced mode and service reference",
            "summary": "Use low-level tools only when the normal guided workflow is insufficient.",
            "intro": "Advanced mode reveals evidence and maintenance controls; it does not relax alarm safety rules.",
            "points": {
              "1": "Use services for controlled ingest, pairing, export/import, boot announcement, and learning reset.",
              "2": "Service calls still validate payloads and pass through the RF Bridge manager.",
              "3": "Avoid manually editing signatures unless you have captured and verified the physical behavior."
            }
          },
          "testing": {
            "title": "Safe testing checklist",
            "summary": "Verify reception, recognition, policy, and alarm behavior one layer at a time.",
            "intro": "A successful radio capture alone is not an end-to-end alarm test.",
            "points": {
              "1": "Keep the alarm disarmed and confirm the receiver sees the physical device.",
              "2": "Pair one device and verify its name, type, and signature ownership.",
              "3": "Use live activity to test each intended state or motion activation.",
              "4": "Confirm companion/status traffic is not marked trigger-capable.",
              "5": "Assign the correct zone and verify inclusion in the intended armed mode.",
              "6": "Run a controlled arm test with an authorized disarm method ready."
            }
          },
          "edgeCases": {
            "title": "Important edge cases",
            "summary": "Plan for duplicate frames, battery messages, interference, and one-way state uncertainty.",
            "intro": "Simple RF devices have real limitations that configuration cannot completely remove.",
            "points": {
              "1": "One physical action commonly creates many duplicate frames; burst suppression is expected.",
              "2": "Battery or supervision frames can arrive without a user action.",
              "3": "A lost close frame can leave a projected contact state stale until the next observation.",
              "4": "Two devices with overlapping identifiers must not be assigned conflicting ownership.",
              "5": "Jamming, replay, interference, or a dead battery may prevent reliable reception."
            }
          },
          "troubleshooting": {
            "title": "Troubleshooting",
            "summary": "Locate failures by checking transport, ownership, learning, and policy in order.",
            "intro": "Start at the receiver and move forward through the pipeline instead of changing several settings at once.",
            "points": {
              "1": "No activity: verify receiver power, logs, frequency, protocol support, antenna, and ingest configuration.",
              "2": "Pairing finds nothing: move closer, increase deliberate repetitions, and reduce nearby RF traffic.",
              "3": "Duplicate rejected: locate the existing owner rather than creating a second record.",
              "4": "Recognized but no alarm: inspect trigger authority, sensor enabled state, zone, mode, and current alarm state.",
              "5": "Wrong open/closed state: repeat clean directional testing and review mapping evidence.",
              "6": "Too many anomalies: check receiver noise and hardware placement before manually classifying codes."
            }
          },
          "security": {
            "title": "Security and privacy",
            "summary": "Treat RF as observable, replayable input and keep sensitive evidence out of routine UI.",
            "intro": "Most low-cost 433 MHz sensors do not provide strong authentication or confidentiality.",
            "points": {
              "1": "Do not use an RF remote or sensor as the sole identity factor for sensitive disarm authorization.",
              "2": "Use PIN, tag, or other managed credentials through RUBISE's normal authorization pipeline.",
              "3": "Never publish raw RF codes, credentials, PINs, or household signatures in screenshots or public logs.",
              "4": "Limit compatibility event exposure and protect Home Assistant, MQTT, ESPHome, and network access.",
              "5": "Keep a tested backup and review unusual RF activity before trusting new mappings."
            }
          }
        },
        "eventsOutputOnly": "These events are output-only. RUBISE does not act on rf_bridge_* events fired by other systems.",
        "eventField": "Field",
        "eventFieldType": "Type",
        "eventFieldRequired": "Required"
      },
      "startPairing": "Start Pairing",
      "refreshSensors": "Refresh Sensors",
      "exportSensors": "Export Sensors",
      "downloadDiagnostics": "Download Diagnostics",
      "openLiveView": "Open live view",
      "notices": {
        "liveOpened": "Live sensor activity opened.",
        "liveEnabled": "Live sensor activity enabled.",
        "livePaused": "Live sensor activity paused.",
        "liveClosed": "Live sensor activity closed.",
        "liveRefreshed": "Live sensor activity refreshed.",
        "pairingStarted": "Pairing window started{{suffix}}.",
        "guidedPairingSaved": "Guided pairing saved {{sensorId}}.",
        "manualCreated": "Manual sensor created as {{sensorId}}.",
        "metadataUpdated": "Sensor metadata updated.",
        "resetDone": "{{name}} was reset in mode {{mode}}.",
        "codesUpdated": "Codes updated.",
        "codesUpdatedResetRecommended": "Codes updated. A learning reset is recommended for significant signature changes.",
        "importFileLoaded": "Loaded import file {{name}}. Validate it before applying.",
        "invalidJson": "The selected file is not valid JSON.",
        "chooseImportFile": "Choose an import file first.",
        "importPreviewUpdated": "Import preview updated.",
        "importComplete": "Import complete. Added: {{added}}, replaced: {{replaced}}, skipped: {{skipped}}.",
        "noExistingSignatureMatch": "No existing signature match",
        "exactSignatureMatch": "Exact signature already exists{{suffix}}",
        "overlappingSignatureMatch": "Overlapping signature exists{{suffix}}",
        "onSensor": " on {{name}}",
        "anomalyUpdated": "Anomaly updated.",
        "anomaliesDismissed": "Anomalies dismissed."
      },
      "confirm": {
        "deletedNotice": "{{name}} was removed from RF Bridge. You can restore it later.",
        "resetLearningTitle": "Reset learning",
        "resetLearningAndOverrideTitle": "Reset learning and clear override",
        "resetLearningMessage": "This keeps ownership and user type, but clears learned runtime state.",
        "resetLearningAndOverrideMessage": "This keeps ownership but clears learned runtime state and the user type override.",
        "deleteSensorTitle": "Delete sensor",
        "deleteSensorMessage": "Delete {{name}}? This removes the paired sensor and its learned model.",
        "editCodesTitle": "Edit paired codes",
        "editCodesMessage": "Changing paired codes can break recognition, invalidate learned behavior, and may require a learning reset.",
        "editCodesAcknowledge": "I understand this may break recognition",
        "fullReplaceTitle": "Full replace import",
        "fullReplaceMessage": "This will replace the current sensor set with the imported sensors.",
        "replaceAll": "Replace all",
        "replaceAllTyped": "REPLACE ALL",
        "currentSensors": "Current sensors: {{count}}",
        "incomingSensors": "Incoming sensors: {{count}}",
        "replaceConflictsTitle": "Replace conflicting sensors",
        "replaceConflictsMessage": "This may overwrite existing sensors that share overlapping signatures with the import.",
        "applyImport": "Apply import",
        "sensorId": "Sensor ID: {{id}}",
        "type": "Type: {{type}}",
        "signature": "Signature: {{signature}}",
        "currentSignature": "Current signature: {{signature}}",
        "typeToContinue": "Type {{value}} to continue",
        "lifecycleRestore": "Restore disabled",
        "lifecyclePurge": "Delete configuration permanently",
        "lifecycleForget": "Forget suppression",
        "lifecycleTitle": "{{action}}: {{name}}",
        "lifecycleRestoreMessage": "Derived RUBISE records will be recreated without trigger authority.",
        "lifecycleIrreversibleMessage": "This action cannot restore the previous RF configuration automatically.",
        "lifecycleDone": "RF sensor lifecycle action completed: {{action}}.",
        "lifecyclePreviewFailed": "RF Bridge lifecycle preview failed"
      },
      "overview": {
        "systemSummary": "System summary",
        "systemSummaryDescription": "Current RF Bridge inventory and recognition coverage.",
        "pairedSensors": "Paired sensors",
        "manualOverrides": "Manual overrides",
        "sensorsWithWarnings": "Sensors with warnings",
        "pairingStatus": "Pairing status",
        "pairingStatusDescription": "Current pairing state and most recent outcome.",
        "pairingIdle": "Pairing idle",
        "recentActivitySnapshot": "Recent activity snapshot",
        "recentActivityDescription": "Most recently seen sensors from the latest refresh.",
        "noRecentActivity": "No recent activity snapshot",
        "liveViewHint": "Use Sensors > Live view to monitor sensor activity in real time.",
        "sensorHealth": "Sensor health / warnings",
        "sensorHealthDescription": "Open warning groups and sensors that need review.",
        "diagnosticsHint": "Advanced anomaly and learning details are available in Diagnostics.",
        "quickActions": {
          "title": "Quick actions",
          "description": "Common RF Bridge maintenance actions.",
          "pair": {
            "title": "Pair a sensor",
            "description": "Open the pairing window and learn a new RF sensor."
          },
          "sensors": {
            "title": "Review sensors",
            "description": "Search, inspect, and manage paired RF sensors."
          },
          "importExport": {
            "title": "Backup or restore",
            "description": "Export paired RF sensors or validate an import file."
          },
          "diagnostics": {
            "title": "Diagnostics",
            "description": "Review warnings and download RF Bridge diagnostics."
          }
        },
        "quickActionsDescription": "Common RF Bridge maintenance actions.",
        "remaining": "{{seconds}}s remaining",
        "status": {
          "title": "RF Bridge status",
          "description": "Current RF Bridge inventory and recognition coverage."
        },
        "runtime": "Runtime",
        "recentActivityCount": "Recent activity",
        "warnings": {
          "title": "Warnings"
        },
        "recentActivity": {
          "title": "Recent activity snapshot",
          "description": "Most recently seen sensors from the latest refresh.",
          "emptyTitle": "No recent activity snapshot",
          "emptyDescription": "Use Sensors > Live view to monitor sensor activity in real time."
        },
        "noWarnings": "No RF Bridge sensor warnings.",
        "warningGroups": {
          "mappingPending": "Open/closed not known yet",
          "modeBlocked": "Mode blocked",
          "suppressed": "Suppressed",
          "needsReview": "Needs review",
          "noTriggerAnchor": "No trigger anchor",
          "anomaly": "Anomaly",
          "override": "Override",
          "sliceEmpty": "Slice-empty",
          "codeEvidence": "Code evidence"
        }
      },
      "live": {
        "title": "Live sensor activity",
        "description": "Real-time sensor hits while this drawer is open.",
        "emptyTitle": "No live sensor activity yet",
        "emptyDescription": "Trigger a sensor while this drawer is open to see activity appear here."
      },
      "importExport": {
        "exportTitle": "Export",
        "exportDescription": "Download the current paired sensors or a diagnostics snapshot.",
        "exportSensors": "Export Sensors",
        "downloadDiagnostics": "Download Diagnostics",
        "importTitle": "Import",
        "importDescription": "Select a sensors JSON file and validate it before applying.",
        "chooseJson": "Choose sensors JSON",
        "validateImport": "Validate import",
        "previewTitle": "Preview / apply",
        "previewDescription": "Review incoming changes and choose how to apply them.",
        "safe": "Safe",
        "duplicates": "Duplicates",
        "conflicts": "Conflicts",
        "addSafe": "Add safe",
        "replaceConflicts": "Replace conflicts",
        "fullReplace": "Full replace",
        "fullReplaceWarning": "Full replace removes and replaces existing sensors.",
        "applyImport": "Apply import",
        "noPreviewTitle": "No import preview yet",
        "noPreviewDescription": "Choose a file and validate it to preview the changes.",
        "table": {
          "nameId": "Name / ID",
          "type": "Type",
          "action": "Action",
          "reason": "Reason"
        },
        "backup": {
          "title": "Backup",
          "description": "Export paired RF sensors or download a diagnostics snapshot."
        },
        "restore": {
          "title": "Restore",
          "description": "Choose a sensor JSON file and validate it before applying changes."
        },
        "noPreview": "No import preview yet."
      },
      "diagnostics": {
        "emptyTitle": "No diagnostics loaded",
        "emptyDescription": "Use refresh or download to load the latest diagnostics snapshot.",
        "snapshotSummary": "Snapshot summary",
        "snapshotDescription": "Home Assistant environment and RF Bridge snapshot totals.",
        "generated": "Generated",
        "haVersion": "HA version",
        "python": "Python",
        "timeZone": "Time zone",
        "totalSensors": "Total sensors",
        "uniqueCodes": "Unique RF codes",
        "dominantCodes": {
          "title": "Dominant RF codes"
        },
        "sensorSummary": "Sensor diagnostics summary",
        "sensorSummaryDescription": "Paired sensors with current warning groups.",
        "anomalies": "Anomalies",
        "codeEvidence": "Code evidence",
        "sliceEmpty": "Slice-empty",
        "downloadTitle": "Download / raw diagnostics",
        "downloadDescription": "Download the snapshot or inspect the raw diagnostics payload.",
        "downloadJson": "Download diagnostics JSON",
        "rawJson": "Raw diagnostics JSON",
        "snapshot": {
          "title": "Snapshot summary"
        },
        "warnings": {
          "title": "Sensor warnings"
        },
        "dominantCodesDescription": "Most frequently observed RF codes in the current diagnostics snapshot.",
        "noDominantCodes": "No dominant RF codes in this snapshot.",
        "showingTopCodes": "Showing top RF codes.",
        "anomalyReview": {
          "title": "Anomaly review",
          "description": "Review RF codes that look related to paired sensors but are not trusted trigger codes.",
          "empty": "No unresolved RF anomalies.",
          "unresolved": "Unresolved",
          "associated": "Associated",
          "dismissed": "Dismissed",
          "doesNotTrigger": "Does not trigger alarm",
          "autoEvidenceNote": "Automatic evidence only marks possible companion or status codes. A tamper or status kind must be confirmed manually or by explicit device evidence. RF Bridge cannot detect low battery.",
          "seenInLastActivations": "Seen in {{count}} of last {{total}} accepted activations",
          "associateNonTriggering": "Associate as non-triggering",
          "dismiss": "Dismiss",
          "restore": "Restore",
          "unassociate": "Unassociate",
          "markAsBattery": "Mark as battery",
          "markAsTamper": "Mark as tamper"
        }
      },
      "detail": {
        "selectTitle": "Select a sensor",
        "selectDescription": "Pick a sensor from the list to inspect it here.",
        "summary": "Summary",
        "summaryDescription": "Manage the sensor identity and override metadata.",
        "name": "Name",
        "nameHelp": "Display name shown in the panel",
        "userTypeOverride": "User type override",
        "userTypeOverrideHelp": "Optional manual override. Leave unset to keep inferred behavior.",
        "useInferredType": "Use inferred type",
        "sensorId": "Sensor ID",
        "effectiveType": "Effective type",
        "userType": "User type",
        "inherited": "Inherited",
        "inferredType": "Inferred type",
        "managedZone": "Managed zone",
        "managedOrigin": "Managed origin",
        "confidence": "Confidence",
        "created": "Created",
        "saveChanges": "Save changes",
        "resetChanges": "Reset changes",
        "alarmRouting": "Alarm routing",
        "alarmRoutingDescription": "How this sensor is currently evaluated by the alarm pipeline.",
        "alarmState": "Alarm state",
        "currentArmMode": "Current arm mode",
        "triggerPathNow": "Trigger path now",
        "blockReason": "Block reason",
        "noTriggerContext": "No active trigger context",
        "blocked": "Blocked",
        "notBlocked": "Not blocked",
        "recognition": "Recognition",
        "recognitionDescription": "Current trigger authority and recognition health.",
        "recognitionMode": "Recognition mode",
        "triggerGate": "Trigger gate",
        "totalAttempts": "Total attempts",
        "recognizedBursts": "Recognized bursts",
        "suppressionRatio": "Suppression ratio",
        "lastSuppressedReason": "Last suppressed reason",
        "triggerCapableCodes": "Trigger-capable codes",
        "triggerCapableHelp": "Codes allowed to trigger this sensor",
        "associatedOnlyCodes": "Associated-only codes",
        "associatedOnlyHelp": "Owned codes that are not initial trigger anchors",
        "stateLearning": "State learning",
        "stateLearningDescription": "Door state buckets, semantics, and transition evidence.",
        "stateKind": "State kind",
        "learningStatus": "Learning status",
        "semanticMapping": "Semantic mapping",
        "mappingReady": "Mapping ready",
        "mappingSource": "Mapping source",
        "transitions": "Transitions",
        "longIdleResolutions": "Long idle resolutions",
        "bucketA": "Signal A",
        "bucketAHelp": "Current state bucket A",
        "bucketB": "Signal B",
        "bucketBHelp": "Current state bucket B",
        "seedBucketA": "Seed bucket A",
        "seedBucketAHelp": "Initial A-side pairing seeds",
        "seedBucketB": "Seed bucket B",
        "seedBucketBHelp": "Initial B-side pairing seeds",
        "noStateTitle": "No persistent state model",
        "noStateDescription": "This sensor does not currently expose a persistent state model.",
        "diagnosticsSummary": "Diagnostics summary",
        "diagnosticsSummaryDescription": "A simple summary of deeper runtime signals. Full breakdowns live in Diagnostics.",
        "anomaliesDetected": "Anomalies detected",
        "recognitionSuppressions": "Recognition suppressions",
        "sliceEmptyCount": "Slice-empty count",
        "advancedDiagnostics": "Advanced diagnostics",
        "availableInDiagnostics": "Available in Diagnostics",
        "viewDiagnostics": "View diagnostics",
        "codes": "Codes",
        "codesDescription": "Read-only ownership and trigger code groups.",
        "primarySignatureCodes": "Primary / signature codes",
        "primarySignatureHelp": "Primary ownership anchors",
        "baseline": "Baseline",
        "baselineHelp": "Owned baseline codes",
        "triggerCapable": "Trigger-capable",
        "triggerCapableInitialHelp": "Initial trigger anchors",
        "secondaryAssociated": "Secondary / associated",
        "secondaryAssociatedHelp": "Owned non-trigger codes",
        "editPairedCodes": "Edit Paired Codes",
        "actionsDescription": "Safe, sensitive, and dangerous maintenance operations.",
        "safe": "Safe",
        "sensitive": "Sensitive",
        "acceptedValues": "Accepted values",
        "dangerous": "Dangerous",
        "saveNameType": "Save name/type",
        "resetLearning": "Reset learning",
        "resetLearningAndOverride": "Reset learning and clear override",
        "deleteSensor": "Delete sensor",
        "openClosedOverride": "Open / closed override",
        "needsBothSides": "Needs both A and B door sides first",
        "mappingConfidence": "Confidence {{confidence}} - {{reason}}",
        "unmapped": "unmapped",
        "swap": "Swap",
        "automatic": "Automatic",
        "lastSeen": "Last seen",
        "primaryCodes": "Primary codes",
        "secondaryCodes": "Secondary codes"
      },
      "codeList": {
        "none": "None",
        "codes": "Codes",
        "copied": "{{title}} copied"
      },
      "codeKinds": {
        "batteryLow": "Battery low",
        "tamper": "Tamper",
        "supervision": "Supervision",
        "status": "Status code",
        "unknownSecondary": "Unknown secondary code",
        "unknownCompanion": "Unknown companion code",
        "possibleCompanion": "Possible companion code",
        "possibleStatusCompanion": "Possible status / companion code",
        "possibleBatteryStatusCompanion": "Possible battery/status companion",
        "possibleTamperStatusCompanion": "Possible tamper/status companion",
        "other": "Other code",
        "associated": "Associated code",
        "trigger": "Trigger code"
      },
      "signature": {
        "title": "Edit Paired Codes",
        "warning": "Signature changes can break recognition, invalidate learned behavior, and may require a learning reset afterwards.",
        "currentSignature": "Current signature",
        "currentBaseline": "Current baseline",
        "currentTriggerCodes": "Current trigger-capable codes",
        "proposedSignature": "Proposed signature",
        "added": "Added",
        "removed": "Removed",
        "validation": "Validation",
        "valid": "Signature looks valid",
        "invalid": "Signature cannot be empty",
        "likelyConflicts": "Likely conflicts",
        "exact": "exact",
        "overlap": "overlap",
        "acknowledge": "I understand this may break recognition",
        "typeUpdate": "Type UPDATE to continue",
        "saveCodes": "Save codes",
        "discardConfirm": "Discard unsaved signature changes?"
      },
      "time": {
        "never": "Never",
        "none": "None",
        "noRecentActivity": "No recent activity",
        "justNow": "Just now",
        "secondsAgo": "{{count}}s ago",
        "minutesAgo": "{{count}}m ago",
        "hoursAgo": "{{count}}h ago"
      },
      "warnings": {
        "mappingPending": {
          "label": "Open/closed not known yet",
          "description": "This sensor still needs review before RUBISE can fully classify its RF activity.",
          "effect": "The sensor may be recognized, but some behavior may not be trusted yet.",
          "recommendedAction": "Open Sensors and review the sensor mapping."
        },
        "modeBlocked": {
          "label": "Mode blocked",
          "description": "This sensor has activity that is blocked for one or more alarm modes.",
          "effect": "Activity may be ignored in modes where the sensor is not allowed to trigger.",
          "recommendedAction": "Review the sensor mode settings and zone assignments."
        },
        "suppressed": {
          "label": "Suppressed",
          "description": "This sensor has activity that is currently suppressed by RF Bridge safety rules.",
          "effect": "Suppressed activity will not be promoted as a trusted trigger.",
          "recommendedAction": "Open Diagnostics and review recent RF activity before changing behavior."
        },
        "needsReview": {
          "label": "Needs review",
          "description": "This sensor has learned behavior or metadata that should be checked.",
          "effect": "RUBISE may continue to work, but the sensor may not be optimally classified.",
          "recommendedAction": "Open Sensors and confirm the sensor type, room, and trigger behavior."
        },
        "noTriggerAnchor": {
          "label": "No trigger anchor",
          "description": "RUBISE has not identified a trusted trigger-capable RF code for this sensor.",
          "effect": "The sensor may not be able to trigger the alarm until a reliable code is learned.",
          "recommendedAction": "Trigger the sensor normally or pair it again so RUBISE can learn the correct code."
        },
        "common": {
          "whatItMeans": "What it means:",
          "effect": "Effect:",
          "recommendedAction": "What to do:"
        },
        "anomaly": {
          "label": "Anomaly",
          "description": "This sensor emits RF codes that do not match its normal learned behavior.",
          "effect": "Some codes may represent tamper, restore, status, or device-specific signals.",
          "recommendedAction": "Review Diagnostics and decide whether the extra codes should stay associated-only or be promoted after repeated evidence."
        },
        "override": {
          "label": "Override",
          "description": "This sensor has manual settings that override learned RF Bridge behavior.",
          "effect": "Manual choices take priority over automatic learning.",
          "recommendedAction": "Review the sensor if the override is no longer needed."
        },
        "sliceEmpty": {
          "label": "Slice empty",
          "description": "RUBISE could not derive a useful activation slice from recent RF activity.",
          "effect": "Learning and diagnostics may have less evidence for this sensor.",
          "recommendedAction": "Trigger the sensor again and review Diagnostics if the warning remains."
        },
        "codeEvidence": {
          "label": "Code evidence",
          "description": "This sensor has RF code evidence that is not yet strong enough for automatic promotion.",
          "effect": "RUBISE will keep the code cautious until repeated activity confirms its role.",
          "recommendedAction": "Use the sensor normally and review whether the code should remain associated-only."
        }
      },
      "status": {
        "idle": "Idle",
        "success": "Success",
        "confirm": "Confirm",
        "warning": "Warning",
        "review": "Needs review",
        "failed": "Failed",
        "duplicate": "Duplicate",
        "latestOutcome": "Latest pairing outcome"
      },
      "warningFilters": {
        "override": "Override",
        "mapping_pending": "Open/closed not known yet",
        "suppressed": "Suppressed",
        "mode_blocked": "Mode blocked",
        "unresolved": "Unresolved",
        "needs_review": "Needs review",
        "no_trigger_anchor": "No trigger anchor",
        "anomaly": "Anomaly",
        "slice_empty": "Slice empty",
        "code_evidence": "Code evidence"
      },
      "sort": {
        "name": "Name",
        "activity": "Activity",
        "type": "Type",
        "created": "Created"
      },
      "sensors": {
        "description": "Search, filter, and inspect paired sensors.",
        "searchPlaceholder": "Search name, id, or codes",
        "type": "Type",
        "warning": "Warning",
        "sort": "Sort",
        "liveViewOpen": "Live view open",
        "resetFilters": "Reset filters",
        "filtersActive": "Filters active",
        "clearFilters": "Clear filters",
        "activeSearch": "Search: {{value}}",
        "activeType": "Type: {{value}}",
        "activeWarning": "Warning: {{value}}",
        "noMatch": "No sensors match the current filters",
        "noMatchDescription": "Try clearing the search or warning filters.",
        "backToSensors": "Back to sensors",
        "empty": {
          "title": "No paired RF sensors yet",
          "description": "Start pairing to learn a new RF door, PIR, remote, or unknown sensor."
        },
        "details": {
          "triggerCapableCodes": "Trigger-capable codes",
          "triggerCapableDescription": "Codes trusted to activate this RF sensor.",
          "associatedCodes": "Associated non-triggering codes",
          "associatedDescription": "Codes related to this sensor, such as tamper, supervision, status, or unknown secondary signals. These do not trigger the alarm.",
          "unresolvedAnomalies": "Unresolved anomalies",
          "noAssociatedCodes": "No associated non-triggering codes.",
          "noUnresolvedAnomalies": "No unresolved anomalies."
        },
        "lifecycleRemovedTitle": "Removed RF sensors",
        "lifecycleRemovedBody": "RF Bridge keeps these records so they can be restored safely. Restored sensors stay disabled.",
        "lifecycleSuppressedTitle": "Suppressed RF signatures",
        "lifecycleSuppressedBody": "Forget a suppressed signature to allow the same RF device to be paired again."
      },
      "pairing": {
        "control": "Pairing control",
        "controlDescription": "Start a pairing window and monitor its current state.",
        "profile": {
          "title": "What are you pairing?",
          "auto": {
            "label": "Auto / Smart detection",
            "description": "RUBISE analyzes the RF activity and decides the best sensor model automatically. This is the default and works well for most sensors."
          },
          "doorContact": {
            "label": "Door / Contact sensor",
            "description": "Use for open/closed sensors such as doors, windows, gates, drawers, or contact sensors. RUBISE will require evidence of both states before saving it as a trusted door sensor."
          },
          "pirMotion": {
            "label": "PIR / Motion sensor",
            "description": "Use for motion sensors. RUBISE expects repeated motion-style activation without persistent open/closed states."
          },
          "remoteOther": {
            "label": "Remote / Button / Other",
            "description": "Use for remotes, panic buttons, doorbells, one-shot sensors, or unknown RF devices. RUBISE will avoid treating this as a door/contact sensor unless you later review it."
          }
        },
        "instructions": {
          "auto": "Use the existing automatic pairing logic. Best when you are unsure or when the sensor has unusual RF behavior.",
          "doorContact": "For door/contact sensors, complete 3 full open/close cycles during pairing. Wait 2 to 3 seconds between each movement so RUBISE can clearly separate the states.\n\nExample:\nOpen -> wait 2-3s -> Close -> wait 2-3s -> Open -> wait 2-3s -> Close -> wait 2-3s -> Open -> wait 2-3s -> Close\n\nDo not pair a door sensor using only one movement. RUBISE needs both states to safely use it as a door/contact sensor.",
          "pirMotion": "Trigger the motion sensor several times during pairing. Wait a few seconds between triggers if the sensor has a cooldown.",
          "remoteOther": "Use this for remotes, buttons, doorbells, panic buttons, or RF devices that do not represent a persistent open/closed state."
        },
        "window": "Pairing window",
        "windowHelp": "Default is {{defaultSeconds}}s. You can choose a per-session window between {{minSeconds}}s and {{maxSeconds}}s.",
        "finalizing": "Finalizing - accepting late bursts for {{seconds}}s",
        "active": "Pairing active - {{remaining}}s remaining of a {{window}}s window",
        "notRunYet": "No pairing has been run yet.",
        "manualAdd": "Manual add sensor",
        "manualAddDescription": "Advanced-only fallback for adding a sensor directly from known codes.",
        "optionalDisplayName": "Optional display name",
        "typeOverride": "Type override",
        "unknownUnset": "Unknown / unset",
        "signatureCodes": "Signature codes",
        "signaturePlaceholder": "One code per line, or comma-separated",
        "signatureHelp": "Add the owned signature codes only. The sensor ID is generated automatically.",
        "result": "Pairing result",
        "resultDescription": "Latest pairing outcome and owned code groups.",
        "diagnostics": "Pairing diagnostics",
        "diagnosticsDescription": "Winner selection and pairing-profile summary.",
        "summaryMode": "Mode",
        "summaryWinnerReject": "Winner / reject",
        "summaryCoverage": "Coverage",
        "summaryMargin": "Margin",
        "stateAnchorPrimaryCodes": "State anchor primary codes",
        "familyAuxiliaryCodes": "Family auxiliary codes",
        "companionOnlyCodes": "Companion-only codes",
        "rawPairingProfile": "Raw pairing profile",
        "lastCreated": "Last pairing created {{sensor}}",
        "lastPendingConfirmation": "Last pairing is ready to confirm: {{reason}}",
        "lastNeedsReview": "Last pairing needs review: {{reason}}",
        "lastDuplicate": "Last pairing matched an existing sensor.",
        "lastFailed": "Last pairing failed: {{reason}}",
        "pairedWithAuxiliary": "Paired with auxiliary codes",
        "pairedAsDoorFamilySensor": "Paired as door-family sensor",
        "pairedAsSimpleSensor": "Paired as simple sensor",
        "matchedExistingSensor": "Matched existing sensor {{sensor}}",
        "failedGeneric": "Pairing failed.",
        "openSensor": "Open sensor",
        "openExistingSensor": "Open existing sensor",
        "pairAnother": "Pair another",
        "openDiagnostics": "Open diagnostics",
        "confirm": {
          "title": "New RF sensor found",
          "detectedType": "Detected type",
          "expectedProfile": "Expected profile",
          "triggerCapableCodes": "Trigger-capable codes",
          "nonTriggeringCodes": "Associated-only / non-triggering codes",
          "stateMapping": "Open/closed state mapping",
          "warnings": "Warnings"
        },
        "review": {
          "title": "Pairing needs review"
        },
        "validation": {
          "autoMode": "Auto mode kept the existing pairing behavior.",
          "guidedConfirmRequired": "Review the detected RF sensor before saving it.",
          "doorTwoStateConfirmed": "Door/contact pairing found trusted evidence for both states.",
          "pirStatelessTriggerConfirmed": "Motion-style pairing found reliable trigger evidence.",
          "remoteStatelessTriggerConfirmed": "Remote/button pairing found reliable trigger evidence.",
          "doorMissingSecondState": "Door pairing incomplete. RUBISE only detected one reliable door state, so it was not saved as a trusted door/contact sensor.",
          "doorSemanticMappingAmbiguous": "Door state mapping is ambiguous. Confirm the open/closed sides before trusting this as a door/contact sensor.",
          "doorSecondSideOnlyAnomaly": "The second door side only appeared as anomaly or non-triggering evidence.",
          "doorNoTriggerAnchor": "Door pairing did not find a trigger-capable anchor code.",
          "pirLooksTwoState": "This looks more like a door/contact sensor than a PIR motion sensor.",
          "pirNoReliableTrigger": "PIR pairing did not find a reliable trigger code.",
          "remoteLooksTwoState": "This looks more like a door/contact sensor than a remote/button device.",
          "ownerConflict": "Pairing found codes that appear to be owned by another sensor.",
          "duplicateSensor": "Pairing matched an existing sensor.",
          "notEnoughEvidence": "Pairing did not collect enough reliable RF evidence."
        },
        "actions": {
          "tryAgain": "Try pairing again",
          "saveAsUnknown": "Save as unknown / stateless sensor",
          "saveForReview": "Save for review only",
          "confirmSave": "Confirm save",
          "saveAsPirAnyway": "Save as PIR anyway",
          "saveAsRemoteAnyway": "Save as remote/button anyway"
        },
        "title": "Pair RF sensor",
        "description": "Open a temporary learn window and trigger one RF sensor.",
        "disabled": "Pairing unavailable while RF Bridge is disabled.",
        "status": {
          "idle": "Idle",
          "listening": "Listening",
          "success": "Success",
          "failed": "Failed",
          "duplicate": "Duplicate"
        },
        "sharedCodesWarning": "Also used by another sensor: {{codes}}. These codes never trigger this sensor.",
        "openSettings": "Open RF settings",
        "signalsHeard": "Signals heard: {{count}}",
        "failure": {
          "noSignal": "RUBISE heard no signal. Check that the RF module is online, move the sensor closer and try again.",
          "tooFew": "RUBISE didn't hear enough clear signals. Trigger the sensor 3 or 4 times, a few seconds apart, and try again."
        },
        "doorNow": {
          "question": "Is the door open or closed right now?",
          "help": "This tells RUBISE which signal means open, so closing the door never looks like opening it.",
          "notSure": "Not sure",
          "savedOpen": "Saved: the door is open.",
          "savedClosed": "Saved: the door is closed."
        }
      },
      "actions": {
        "startPairing": "Start pairing",
        "openSensors": "Open sensors",
        "openImportExport": "Open import / export",
        "openDiagnostics": "Open diagnostics",
        "openLiveView": "Open live view",
        "openSystemSettings": "Open RF Bridge settings",
        "openSettings": "Open settings",
        "openDiagnosticsFiltered": "Open Diagnostics",
        "openSensorsFiltered": "Open Sensors",
        "openSensor": "Open sensor",
        "dismissAllAnomalies": "Dismiss all anomalies"
      },
      "settings": {
        "title": "RF Bridge settings",
        "description": "Configure integrated RF ingress, External Compatibility Event emission, pairing windows, and retained diagnostic capacity.",
        "runtime": {
          "title": "Runtime and external integrations",
          "description": "Control integrated ingress, External Compatibility Event emission, and optional Home Assistant entities."
        },
        "pairing": {
          "title": "Pairing and retention",
          "description": "Tune the learn window, late-burst safety period, and diagnostic burst capacity."
        },
        "status": {
          "title": "Runtime status",
          "description": "Read-only status for integrated runtime, External Compatibility Event emission, paired sensors, and retained bursts."
        },
        "exposeBinarySensors": {
          "label": "Expose RF Bridge binary sensors",
          "description": "Create Home Assistant binary_sensor entities for integrated RF Bridge sensors. Turn this off if you only want RUBISE to manage RF sensors internally.",
          "warningDuplicateAvoidance": "RF Bridge sensors remain managed in the RF Bridge tab either way. Disable exposure to avoid duplicate Home Assistant binary_sensor rows."
        }
      },
      "disabled": {
        "title": "RF Bridge is disabled",
        "description": "Saved RF sensors and diagnostics remain available. Pairing and live ingest require enabling the integrated RF Bridge runtime."
      },
      "errors": {
        "codeOwnedByOtherSensor": "One of these RF codes already belongs to another sensor, so it was not saved. Open that sensor, or pair again."
      }
    },
    "esphome": {
      "title": "ESPHome Manager",
      "yamlBuilder": "YAML Builder",
      "builder": {
        "cancel": "Cancel",
        "edit": "Edit",
        "duplicate": "Duplicate",
        "validate": "Validate",
        "generate": "Generate",
        "delete": "Delete",
        "deleteConfirm": "Delete {{name}}?",
        "moduleDeleted": "Module deleted.",
        "configureRc522": "Configure RC522",
        "save": "Save",
        "saving": "Saving…",
        "addModule": "Add module/device",
        "editModule": "Edit ESPHome Module",
        "addModuleHeading": "Add ESPHome Module",
        "moduleType": "Module type",
        "moduleTypeHelp": "Choose the hardware role. Relay, State Checker, Alarm Panel, and Credential Reader reuse the same builder flow, but expose only matching controls.",
        "moduleLabel": "Module label",
        "moduleLabelHelp": "Saved builder name shown in this panel; it also seeds the friendly name, slug, and secret-name defaults.",
        "scaffoldOnly": "YAML generation is scaffold-only for this type in v1.",
        "intro": "Build Home Alarm hardware YAML from saved module definitions. Relay, State Checker, Alarm Panel, and Credential Reader generation share this builder flow.",
        "toolbarHint": "This builder validates the configuration and generated structure, but it does not compile ESPHome inside Home Assistant.",
        "empty": "No hardware modules yet. Add a Relay, State Checker, Alarm Panel, or Credential Reader module to generate the first ESPHome YAML.",
        "currentGenerator": "Current generator",
        "scaffold": "Scaffold",
        "notValidated": "Not validated",
        "definitionValid": "Definition valid",
        "definitionValidWarnings": "Definition valid with warnings",
        "needsConfiguration": "Needs configuration",
        "validationPassed": "Definition validation passed. ESPHome CLI validation and compilation are separate checks.",
        "validationBlocked": "Definition validation blocked generation.",
        "validationWarnings": "Definition validation passed with warnings. ESPHome CLI validation and compilation are separate checks.",
        "noYamlUntilValid": "No YAML is shown until validation passes. ESPHome compilation still happens outside Home Assistant.",
        "generatedSecrets": "Generated secrets.yaml",
        "generatedSecretsHelp": "This file contains the plain values for the secret names referenced by the main YAML. Place these entries in ESPHome's secrets.yaml, or merge them into an existing file.",
        "copySecrets": "Copy secrets.yaml",
        "downloadSecrets": "Download secrets.yaml",
        "copied": "Copied!",
        "wiringPreview": "Wiring preview",
        "close": "Close",
        "expandedHint": "Expanded view of the current wiring preview.",
        "zoomTip": "Tip: browser zoom or pinch zoom works well here for inspecting tight routing details.",
        "guidelineTitle": "Generated YAML is a starting point",
        "guidelineNotice": "It works as generated, but treat it as a guideline and adapt it to your own hardware and needs. The real value is in ESPHome Manager's protocols: it finds any ESPHome device that keeps the node prefix and its role's service names and fields, keeps it in sync with the alarm, checks its connection, and passes its commands through RUBISE's normal security checks. Help lists every service."
      },
      "fingerprintSecurity": {
        "title": "Fingerprint module security",
        "default": "Recommended default",
        "consider": "Consider:",
        "meta": {
          "oneFlash": "1 firmware flash",
          "twoFlashes": "2 firmware flashes",
          "firstCompileInternet": "Internet for first compile",
          "offlineCompile": "Offline after local copy",
          "noManualFiles": "No manual files",
          "manualCopy": "Manual component copy",
          "stockEsphome": "Stock ESPHome component",
          "enhanced": "Password and address binding",
          "passwordBinding": "Password binding",
          "noModuleIdentity": "No module identity check"
        },
        "methods": {
          "github": {
            "title": "Enhanced protection from pinned GitHub release",
            "body": "Paste one YAML and flash once. ESPHome downloads RUBISE's standalone fingerprint component from an immutable release. After connection, RUBISE provisions and verifies a random module password and address.",
            "risk": "The first compile needs access to GitHub. The release is pinned and changes only when you deliberately select a newer version."
          },
          "native": {
            "title": "Native ESPHome two-flash protection",
            "body": "Uses stock ESPHome. Stage 1 changes the module password; Stage 2 reconnects with that same password and removes the password-change instruction.",
            "risk": "Both flashes are required. Losing the generated password or skipping Stage 2 can leave the module inaccessible."
          },
          "local": {
            "title": "Enhanced protection from a local component copy",
            "body": "Uses the same enhanced component without an online compile dependency after you manually copy the five component files into ESPHome's components folder.",
            "risk": "You must keep the local copy complete and update it manually when selecting a newer component protocol."
          },
          "unprotected": {
            "title": "Unprotected native compatibility mode",
            "body": "Uses stock slot-based fingerprint operation with one flash and no external component.",
            "risk": "Communication success does not identify the original physical module. A compatible replacement with matching enrolled slots may be accepted."
          }
        },
        "localIntro": "Copy the component-only release, or copy",
        "localTo": "to",
        "localFiles": "The destination must contain exactly:",
        "nativeWarning": "Complete Stage 1 before Stage 2. Both generated files share one password. Store it safely; RUBISE never prints it in diagnostics.",
        "output": {
          "title": "Generated YAML",
          "stageOneTitle": "Stage 1: rotate the module password",
          "stageOneHelp": "Flash this file first. It connects with the current or factory password and writes the new generated password.",
          "copyStageOne": "Copy Stage 1 YAML",
          "downloadStageOne": "Download Stage 1",
          "stageOneAck": "I flashed Stage 1 successfully and kept the generated password available.",
          "stageTwoTitle": "Stage 2: reconnect with the new password",
          "stageTwoHelp": "Flash this file second. It uses the same generated password and does not attempt another rotation.",
          "copyStageTwo": "Copy Stage 2 YAML",
          "downloadStageTwo": "Download Stage 2",
          "stageTwoLocked": "Confirm Stage 1 completion to reveal and enable Stage 2.",
          "copied": "Copied",
          "savedApiKey": "Saved API encryption key for this YAML",
          "savedApiKeyHelp": "This key is stored with this builder module and reused when this YAML is regenerated.",
          "copyKey": "Copy key",
          "copyYaml": "Copy YAML",
          "download": "Download"
        }
      },
      "gpioPlanner": {
        "resolve": "Resolve conflicts / Reapply recommendations",
        "planning": "Planning…",
        "applied": "A conflict-free GPIO plan was applied.",
        "insufficient": "The selected modules need more GPIOs; review the reported assignments.",
        "capacity": "No safe GPIO remains for {roles}. Disable a module, reduce keypad size, or configure a larger board below.",
        "risky": "Risky pins: {details}.",
        "unverified": "Unverified board pins: {details}.",
        "extendedTitle": "I am using a board with additional GPIOs",
        "extendedHelp": "Allows manual GPIO0–GPIO99 entry outside the selected classic ESP32 profile. It does not permit duplicate non-bus wiring or known electrically invalid assignments.",
        "auto": "Auto-selected",
        "custom": "Custom assignment",
        "shared": "{source}; shared {bus} bus line.",
        "displayEnable": "Enable display",
        "displayHelp": "Disable this for button-only, credential-only, or headless panels.",
        "ledEnable": "Enable status LEDs",
        "ledHelp": "Disable this when the panel has no discrete or RGB status indicator.",
        "addButton": "Add physical button",
        "buttonLimit": "Up to eight buttons. Each completed hold runs exactly one duration action when released.",
        "press": "Press (under 3 seconds)",
        "hold3": "Hold 3–5 seconds",
        "hold5": "Hold 5–10 seconds",
        "hold10": "Hold 10 seconds or longer",
        "moveUp": "Move button up",
        "moveDown": "Move button down",
        "removeButton": "Remove button"
      },
      "rc522": {
        "enable": "Enable RC522 RFID/NFC reader",
        "description": "The RC522 requires a complete SPI bus. Clock, MOSI, and MISO come from the selected board profile by default.",
        "spi": {
          "title": "RC522 SPI bus",
          "useBoardDefaults": "Use recommended SPI pins for this board",
          "resolved": "Resolved from the selected board: Clock {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "This custom board has no known SPI defaults. Turn off board defaults and choose all three SPI pins.",
          "custom": "Custom SPI mode: Clock, MOSI, and MISO must all be selected."
        },
        "pins": {
          "clock": "Clock / SCK",
          "clockHelp": "Required RC522 SPI clock.",
          "mosi": "MOSI",
          "mosiHelp": "Controller output to the reader.",
          "miso": "MISO",
          "misoHelp": "Reader output to the controller.",
          "cs": "Chip select / SDA",
          "csHelp": "The RC522 pin marked SDA is SPI chip select, not I²C SDA.",
          "reset": "Reset / RST",
          "resetHelp": "Optional. IRQ is normally left disconnected."
        },
        "powerWarning": "Power the RC522 from 3.3 V only. Connecting it to 5 V may damage the reader."
      },
      "devices": "Managed devices",
      "managedDevices": "Managed ESPHome Devices",
      "discoveryResults": "Discovery Results",
      "relay": "Relay",
      "stateChecker": "State Checker",
      "alarmPanel": "Alarm Panel",
      "manager": {
        "intro": "Add ESPHome devices that are already connected to Home Assistant, assign their RUBISE Home Alarm role, and inspect the role-specific services generated for them.",
        "discoveryHint": "Discovery is opt-in. Detected devices are never managed until you add them.",
        "discovering": "Discovering...",
        "discover": "Discover ESPHome",
        "reloadBridge": "Reload bridge",
        "addManually": "Add manually",
        "noManagedDevices": "No managed ESPHome devices yet. Use discovery or add a device manually.",
        "discoveryIntro": "ESPHome devices are detected from Home Assistant's device/entity registries. Role inference is conservative; review or override the role before saving.",
        "noDiscoveryResults": "No ESPHome devices were found. You can still add a device manually using its ESPHome node/service prefix.",
        "availableEntities": "Available entities",
        "alreadyManaged": "Already managed",
        "addDevice": "Add Managed ESPHome Device",
        "editDevice": "Edit Managed ESPHome Device",
        "modern": {
          "navigation": "ESPHome Manager views",
          "subtitle": "{{count}} managed devices",
          "deviceCount": "{{count}} devices",
          "deviceCountOne": "1 device",
          "unknownNode": "Unknown node",
          "notLinked": "Not linked",
          "notObserved": "Not observed since restart",
          "manual": "Manual",
          "copied": "Copied to clipboard.",
          "copyFailed": "Could not copy to the clipboard.",
          "serviceCount": "{{incoming}} incoming · {{outgoing}} outgoing",
          "entitySummary": "{{count}} linked Home Assistant entities",
          "noEntities": "No Home Assistant entities are linked.",
          "outgoingServices": "Home Assistant to ESPHome",
          "incomingServices": "ESPHome to Home Alarm",
          "noOutgoingServices": "No outgoing services for this role.",
          "noIncomingServices": "No incoming services for this role.",
          "noFingerprint": "This reader does not advertise fingerprint capability.",
          "noReaderDiagnostics": "No reader-specific diagnostics are available for this device role.",
          "relayTransport": {
            "healthy": "Healthy",
            "application_error": "Home Alarm route unavailable",
            "transport_unconfirmed": "Transport unconfirmed",
            "disconnected": "Disconnected",
            "unknown": "No probe observed"
          },
          "bootAnnouncement": {
            "pending": "Pending",
            "received": "Received"
          },
          "synchronization": {
            "pending": "Pending",
            "ready": "Ready",
            "unavailable": "Unavailable",
            "unknown": "Not observed"
          },
          "transportHealthySyncUnavailable": "Transport healthy, state synchronization unavailable.",
          "groups": {
            "credential_reader": "Credential readers",
            "alarm_panel": "Alarm panels",
            "relay": "Relays",
            "state_checker": "State checkers",
            "other": "Other devices"
          },
          "availability": {
            "online": "Online",
            "unavailable": "Unavailable",
            "waiting": "Waiting"
          },
          "health": {
            "fingerprintAction": "Fingerprint security needs attention.",
            "firmwareAction": "Fingerprint firmware needs attention.",
            "fingerprintReady": "Fingerprint reader is ready.",
            "unavailable": "No linked entity is currently available.",
            "disabled": "Device is disabled in RUBISE.",
            "online": "Connected to Home Assistant.",
            "waiting": "Waiting for a linked entity state."
          },
          "actions": {
            "details": "Details",
            "more": "More actions",
            "copy": "Copy",
            "testReader": "Test reader",
            "toggle": "Enable or disable {{name}}"
          },
          "feedback": {
            "saved": "Managed ESPHome device saved and bridge reloaded.",
            "enabled": "Device enabled and bridge reloaded.",
            "disabled": "Device disabled and bridge reloaded.",
            "excluded": "Managed ESPHome device excluded and bridge reloaded.",
            "restored": "Managed ESPHome device restored in the disabled state.",
            "rediscoveryAllowed": "Automatic rediscovery is allowed again.",
            "purged": "Managed ESPHome device purged.",
            "reloaded": "ESPHome bridge reloaded.",
            "discoveryFound": "Discovery found {{count}} ESPHome device candidates.",
            "partialFailure": "The configuration was saved, but a follow-up operation is still pending or failed. Review device status and retry.",
            "operationFailed": "The ESPHome Manager operation did not complete. Refresh device status before retrying."
          },
          "form": {
            "roleRequired": "Choose a managed device role before saving.",
            "suggestedRole": "Suggested role: {{role}}.",
            "deviceLabel": "Device label",
            "deviceLabelHelp": "Friendly name shown in Home Alarm only.",
            "role": "Role",
            "chooseRole": "Choose role",
            "credentialReader": "Credential Reader",
            "roleHelp": "Controls the generated incoming and outgoing service profile.",
            "node": "ESPHome node / service prefix",
            "nodeHelp": "Used to build service names such as node_alarm_state_update.",
            "haDeviceId": "HA device id",
            "haDeviceIdHelp": "Optional registry device id. Discovery fills this automatically when available.",
            "builderModule": "Linked YAML builder module",
            "noBuilderLink": "No builder link",
            "builderModuleHelp": "Optional relationship only. Builder YAML and live device management remain independent.",
            "entityIds": "Linked entity ids",
            "entityIdsHelp": "Optional comma-separated entities used for context and future capability inference.",
            "bridgeBehavior": "Bridge behavior",
            "bridgeBehaviorHelp": "Incoming ESPHome arm and disarm services use the normal Home Assistant alarm path with the provided code or PIN. They never bypass PIN or lockout checks."
          },
          "confirm": {
            "remove": "Remove {{name}} from ESPHome Manager? Its RUBISE services and derived credential authority will be revoked, but history is preserved and the device can be restored disabled.",
            "restore": "Restore {{name}}?",
            "rediscovery": "Allow rediscovery of {{name}}?"
          },
          "purge": {
            "title": "Purge {{name}}",
            "warning": "Permanently delete this ESPHome configuration. Fingerprint credentials for this incarnation are revoked immediately. Hardware cleanup runs now when possible and remains pending for the exact retired device when it is offline.",
            "deleteAll": "Delete all fingerprint templates",
            "resetSecurity": "Reset module security",
            "keepSecurityHelp": "Without this reset the module stays locked. RUBISE keeps its password, so the module can be added again.",
            "deleteSlot": "Delete one template slot"
          },
          "sections": {
            "removed": "Removed devices",
            "suppressed": "Suppressed discoveries"
          },
          "sectionHelp": {
            "discovered": "Candidates found in Home Assistant.",
            "removed": "Excluded from discovery.",
            "suppressed": "Automatic rediscovery is blocked."
          },
          "discovery": {
            "reachable": "Reachable",
            "noLiveEntities": "No live entities",
            "unknownRole": "Role unknown",
            "prefixConflict": "Prefix conflict",
            "addressConflict": "HA address conflict",
            "identityChanged": "Node identity changed",
            "cleanupCandidate": "HA cleanup candidate",
            "resolveFirst": "Resolve in HA first",
            "conflictHelp": "RUBISE will not relink it automatically. Resolve the conflicting ESPHome entry in Home Assistant first."
          },
          "drawer": {
            "navigation": "Device details",
            "overview": "Overview",
            "entities": "Entities",
            "services": "Services",
            "diagnostics": "Diagnostics"
          },
          "labels": {
            "role": "Role",
            "node": "ESPHome node",
            "state": "State",
            "origin": "Origin",
            "haDevice": "Home Assistant device",
            "capabilities": "Capabilities",
            "entities": "Entities",
            "services": "Services",
            "lastActivity": "Last safe activity",
            "profile": "Role profile",
            "availability": "Availability",
            "inputs": "Credential inputs",
            "lastEvent": "Last event",
            "readerChannel": "Reader channel",
            "credentialClass": "Credential class",
            "relayTransport": "Relay transport",
            "transport": "Native API transport",
            "probeResult": "Probe result",
            "lastProbe": "Last probe",
            "lastProbeSuccess": "Last successful probe",
            "bootAnnouncement": "Boot announcement",
            "synchronization": "State synchronization",
            "recoveryLevel": "Recovery backoff level",
            "pendingReboot": "Pending reboot reason"
          },
          "deviceCount_one": "{{count}} device",
          "subtitle_one": "{{count}} managed device"
        },
        "fingerprint": {
          "title": "Fingerprint security and readiness",
          "help": "ESPHome Manager owns firmware and physical module security. Credential Manager owns user bindings and enrollment.",
          "labels": {
            "haPermission": "HA action permission",
            "actionRegistration": "Required actions",
            "lastManifest": "Last firmware manifest",
            "readinessReason": "Readiness"
          },
          "actions": {
            "refresh": "Refresh status",
            "openBuilder": "Open firmware builder",
            "openStage2": "Open stage 2 firmware",
            "reviewUnprotected": "Review unprotected mode",
            "diagnostics": "Diagnostics"
          },
          "refreshing": "Refreshing fingerprint status…",
          "statusRefreshed": "Fingerprint readiness refreshed.",
          "statusRefreshFailed": "Fingerprint readiness could not be refreshed.",
          "openingBuilder": "Opening the linked firmware definition…",
          "builderUnavailable": "No exact YAML Builder definition is linked to this reader.",
          "permission": {
            "enabled": "Enabled",
            "disabled": "Disabled",
            "unknown": "Not verified"
          },
          "registration": {
            "ready": "Registered",
            "pending": "Registration pending",
            "unknown": "Not verified"
          },
          "grow": {
            "ready": "Initialized",
            "failed": "Initialization failed",
            "unknown": "Not verified"
          },
          "readiness": {
            "unknown": "Readiness unknown"
          },
          "methods": {
            "enhanced_github": "Enhanced GitHub",
            "enhanced_local_copy": "Enhanced local copy",
            "native_two_flash": "Native two-flash",
            "unprotected_native": "Unprotected native",
            "unknown": "Not reported"
          },
          "stage": "stage {{stage}}",
          "notObserved": "Not observed"
        },
        "relay": {
          "health": {
            "firmwareUpdateRequired": "The firmware on this device is too old for this version of RUBISE, so nothing it sends arrives.",
            "applicationError": "The Native API round trip works, but the integrated RF route is unavailable."
          },
          "actions": {
            "openBuilder": "Open relay firmware builder",
            "regenerateV3": "Generate new firmware"
          },
          "labels": {
            "connection": "Resolved connection",
            "connectionEvidence": "Connection evidence",
            "actionPermission": "HA action permission",
            "actionRegistered": "RF action registered",
            "expectedFirmware": "Expected firmware",
            "observedFirmware": "Observed firmware",
            "lastIngress": "Last accepted RF ingress",
            "ingressCounts": "Ingress received / accepted / rejected",
            "lastIngressResult": "Last ingress result"
          }
        }
      },
      "help": {
        "title": "Help",
        "description": "Set up ESPHome devices for RUBISE, understand each managed role, and use the complete native API service reference.",
        "unavailable": "ESPHome Help is temporarily unavailable. Managed Devices and YAML Builder remain available.",
        "nativeApiNotice": "RUBISE ESPHome modules use Home Assistant's native ESPHome API. MQTT is not required for these managed service contracts.",
        "openBuilder": "Open YAML Builder",
        "copyExample": "Copy example",
        "copySuccess": "Example copied.",
        "copyError": "The example could not be copied.",
        "availableRoles": "Available for roles",
        "acceptedValues": "Accepted values",
        "required": "Required",
        "optional": "Optional",
        "sensitive": "Sensitive",
        "noFields": "This service has no payload fields.",
        "filterRole": "Filter services by role",
        "filterDirection": "Filter services by direction",
        "pinPolicies": "External platform PIN policies",
        "direction": {
          "deviceToRubise": "Device to RUBISE",
          "rubiseToDevice": "RUBISE to device"
        },
        "manager": {
          "title": "Managed Devices",
          "description": "Managed Devices connects an ESPHome node already registered in Home Assistant to a RUBISE role. The role controls which node-scoped services RUBISE registers and calls.",
          "discovery": "Discovery only proposes candidates. Review the node prefix and role before adding a device; role inference is intentionally conservative. Reload the bridge after changing custom YAML services."
        },
        "builder": {
          "title": "YAML Builder",
          "description": "YAML Builder creates a supported starting configuration and service contract for a selected board, display, and RUBISE role.",
          "limit": "It is not the ESPHome Dashboard, compiler, or flasher. Validate the generated YAML in your ESPHome installation, keep secrets in ESPHome secrets, compile it, and test the real hardware before relying on it.",
          "supportedRoles": "Supported roles",
          "supportedBoards": "Supported board presets",
          "generatorVersion": "Generator contract version",
          "guideline": "Treat generated YAML as a working example, not the only supported design. ESPHome Manager's value is its protocols: role-based services over the native API, discovery by service signature, state and policy synchronization, connection checks, and RUBISE's command security. Adapted or hand-written YAML that implements the same services is supported in the same way."
        },
        "roles": {
          "title": "Managed roles",
          "relay": {
            "title": "RF receiver bridge",
            "description": "Receives raw or normalized RF sensor activity and forwards it into RUBISE. This role is not a generic physical siren, strobe, or output-relay controller."
          },
          "state_checker": {
            "title": "State Checker",
            "description": "A display or LED status device that receives alarm state, trigger, sensor, pairing, and SOS updates. Home Assistant remains authoritative."
          },
          "alarm_panel": {
            "title": "Alarm Panel",
            "description": "A keypad/display device that receives live state and policy updates and requests arm, disarm, credential, pairing, and emergency intents through RUBISE's normal security pipeline."
          }
        },
        "setup": {
          "title": "Complete setup tutorial",
          "step1": "Install ESPHome and add the ESPHome integration to Home Assistant.",
          "step2": "Create a YAML Builder module, choose the role and supported hardware, then generate the YAML.",
          "step3": "Review substitutions, pins, display wiring, API encryption, OTA authentication, and Wi-Fi secrets.",
          "step4": "Validate and compile the YAML in your ESPHome installation before flashing the device.",
          "step5": "Add the device to Home Assistant and enable Allow the device to perform Home Assistant actions when it calls RUBISE services.",
          "step6": "Open Managed Devices, discover or add the node, verify its service prefix, and assign the matching role.",
          "step7": "Reload the ESPHome bridge and confirm the expected node-scoped services exist in Home Assistant Developer Tools.",
          "step8": "Test status synchronization first, then test commands with the alarm disarmed and a normal authorized credential."
        },
        "sync": {
          "title": "State, policy, and result synchronization",
          "description": "A device status ping asks RUBISE to return current alarm state and, for Alarm Panels, the current command/PIN policy. State Checker and Alarm Panel updates carry backend snapshots rather than creating a second alarm state machine.",
          "authority": "Arm and disarm requests enter the normal RUBISE command path. PIN permissions, lockout, mode availability, triggered-state rules, and the global arm-state guard are enforced before the device receives a command result."
        },
        "custom": {
          "title": "Changing generated or custom YAML",
          "description": "You're encouraged to adapt generated YAML, or write your own, for other boards, displays, keypads, layouts, or extra sensors. Keep the node prefix, service keys, field names, and field types aligned with this runtime reference: that is what RUBISE relies on. Keep or reimplement the generated recovery and fingerprint-protection logic when you rewrite it.",
          "warning": "Regenerate into a separate file and compare changes before replacing deployed YAML. Revalidate and compile after every ESPHome version, board, framework, pin, component, or service-schema change."
        },
        "testing": {
          "title": "Safe testing workflow",
          "step1": "Keep a working recovery path and back up the deployed YAML.",
          "step2": "Validate and compile before flashing; warnings are not hardware proof.",
          "step3": "Confirm Wi-Fi, native API, encryption, OTA, and time synchronization.",
          "step4": "Use status_ping and inspect the returned state before testing controls.",
          "step5": "Test one authorized action at a time while the alarm is disarmed and no incident is active.",
          "step6": "Verify command_result, History, PIN lockout behavior, reconnect behavior, and physical inputs on the actual device."
        },
        "troubleshooting": {
          "title": "Troubleshooting",
          "item1": "Missing services: verify the node prefix, role, generated API services, bridge reload, and Home Assistant action permission.",
          "item2": "No state updates: send status_ping, confirm the device is enabled and online, then inspect ESPHome and Home Assistant logs.",
          "item3": "Command rejected: read command_result; check alarm state, mode availability, PIN policy, permissions, and lockout.",
          "item4": "RF activity ignored: confirm the RF receiver role and send either valid raw frames or a complete normalized sensor event.",
          "item5": "Display or keypad behaves incorrectly: compare generated board, display, rotation, dimensions, pins, and touch/key matrix settings with the real hardware.",
          "item6": "Generated YAML no longer validates: compare ESPHome release changes and regenerate, then run ESPHome validation and compile again.",
          "item7": "A Help example is stale: use the exact runtime service list shown here and report the schema version with safe diagnostics."
        },
        "limitations": {
          "title": "Current limitations",
          "item1": "ESPHome Manager does not compile, flash, update, or recover ESPHome firmware.",
          "item2": "Role discovery and hardware inference are suggestions, not proof of wiring or capability.",
          "item3": "The RF receiver role does not provide a generic physical alarm-output relay contract.",
          "item4": "Custom YAML and third-party components remain the administrator's responsibility and may change across ESPHome releases.",
          "item5": "Service acceptance confirms RUBISE processed a request; it does not prove a physical display, buzzer, reader, or relay acted correctly.",
          "item6": "fingerprint_delete_all may be declared by generated Alarm Panel YAML as a local compatibility hook, but RUBISE does not currently call it through the managed runtime contract."
        },
        "serviceReference": {
          "title": "Complete service reference",
          "description": "Services are scoped to the ESPHome node. Replace <NODE> with the configured service prefix. Device-to-RUBISE services are registered by RUBISE; RUBISE-to-device services must be declared by the device YAML."
        },
        "contract": {
          "command_result": "Runs the normal RUBISE alarm command pipeline and returns a structured command result to the originating managed device when supported.",
          "state_sync": "Requests a live backend state snapshot; Alarm Panels also receive command policy synchronization.",
          "sensor_pipeline": "Routes valid raw RF frames or normalized sensor activity through the appropriate RUBISE sensor pipeline.",
          "pairing_event": "Publishes a pairing signal for the configured RUBISE pairing workflow; it does not directly create an alarm sensor.",
          "intent_pipeline": "Routes keypad, credential, pairing, SOS, or duress intent into the corresponding RUBISE workflow.",
          "device_feedback": "Returns the backend command result so the device can show accepted, rejected, locked-out, or error feedback.",
          "device_policy_sync": "Sends current PIN requirements and external-platform policy to an Alarm Panel.",
          "event_or_state_update": "Sends a backend-authoritative event or state snapshot to the device. Delivery failure does not alter alarm state."
        }
      },
      "ui": {
        "actionButtons": "Action buttons",
        "activeBuzzer": "Active buzzer",
        "activeBuzzerSounder": "Active buzzer / sounder",
        "advanced": "Advanced",
        "advancedPathBoardsNotListed": "Advanced path for boards not listed above. Enter the exact ESPHome board id.",
        "alarmPanelWiringGuide": "Alarm Panel wiring guide",
        "alarmPanelWiringPreview": "Alarm Panel wiring preview",
        "allListedLevelsEmittedExactly": "All listed levels are emitted exactly as selected. NONE disables firmware logs; DEBUG, VERBOSE, and VERY_VERBOSE also enable serial UART logging at 115200 baud.",
        "allowedControlledBenchSetupBut": "Allowed for controlled bench setup, but strongly discouraged because anyone nearby can join the fallback AP while it is active.",
        "allowedControlledBenchSetupBut2": "Allowed for controlled bench setup, but strongly discouraged.",
        "alwaysRequirePinLocally": "Always require PIN locally",
        "anyInputCapableGpioChoose": "Any input-capable GPIO you choose. Wire this ESP32 pin to the fingerprint module TX pad.",
        "anyOutputCapableGpioChoose": "Any output-capable GPIO you choose. Wire this ESP32 pin to the fingerprint module RX pad.",
        "apiEncryptionKeyCopied": "API encryption key copied.",
        "apiEncryptionKeyGeneratedSave": "API encryption key generated. Save the module to keep it for this YAML.",
        "apiEncryptionKeyValue": "API encryption key value",
        "apiSecretName": "API secret name",
        "arduinoDefaultAlarmPanelCredential": "Arduino is the default for Alarm Panel, Credential Reader, and State Checker builds, but you can switch if you need to test another framework.",
        "armingRepeatInterval": "Arming repeat interval",
        "assignManagedSensor": "assign a managed sensor",
        "backendStillValidatesEveryCommand": "The backend still validates every command; this only controls when the hardware panel asks locally.",
        "backlightGpio": "Backlight GPIO",
        "base64Hint": "ESPHome expects a base64 value generated from 32 random bytes.",
        "beepDuringArmingCountdown": "Beep during arming countdown",
        "beepDuringTrigger": "Beep during trigger",
        "beepSensorEvents": "Beep on sensor events",
        "beepStateChanges": "Beep on state changes",
        "bindEachLed": "Bind each LED output to a managed sensor from RUBISE. This replaces the old hard-coded {{first}}, {{second}}, and similar naming.",
        "blueLed": "Blue LED",
        "boardIdHint": "Choose the ESPHome board id separately from the framework. Relay defaults to ESP-IDF; Alarm Panel, Credential Reader, and State Checker default to Arduino.",
        "boardPreset": "Board preset",
        "boardSpiDefaults": "Use board SPI defaults",
        "builderGeneratesEsphomeMatrixKeypad": "The builder generates ESPHome matrix_keypad plus key_collector. If pressing 2 reads as 4, or A reads as *, your row and column wiring is swapped.",
        "buzzerBeepDuration": "Buzzer beep duration",
        "buzzerSignalGpio": "Buzzer signal GPIO",
        "buzzerVoltage": "Buzzer voltage",
        "chooseHomeAlarmManagedSensor": "Choose the RUBISE managed sensor that should light this LED.",
        "clearGpios": "Clear GPIOs",
        "clockFormat": "Clock format",
        "colorTag": "Color tag",
        "columnsFirst": "columns first",
        "columnsFirst2": "Columns first",
        "commandFeedbackWakeDuration": "Command feedback wake duration",
        "commonAnodeShownFourthLed": "Common anode is shown as the fourth LED pin only. Power/common wiring is intentionally not routed.",
        "commonCathodeShownFourthLed": "Common cathode is shown as the fourth LED pin only. Ground/common wiring is intentionally not routed.",
        "compactDashboardLayoutEnabledLarger": "Compact dashboard layout is enabled for larger sensor sets.",
        "connectPn532Sck": "Connect to PN532 SCK.",
        "connectorOrder": "Connector order",
        "connectorOrderCurrently": "Connector order is currently {{order}}.",
        "connectorOrderPreviewNote": "Connector order: {{order}} · Preview uses the current GPIO selections from the builder.",
        "connectorShort": "Connector: {{order}}",
        "controlsSmallClockShownGenerated": "Controls the small clock shown on generated alarm-panel displays.",
        "copied": "Copied!",
        "copy": "Copy",
        "copyFailedSelectTextCopy": "Copy failed. Select the text and copy it manually.",
        "credentialOutput": "Credential output",
        "credentials": "Credentials",
        "currentlyDisabled": "currently disabled",
        "customBoardHasNoKnown": "This custom board has no known SPI defaults. Select all three bus pins.",
        "customSpiStored": "Custom SPI bus pins are stored in this panel definition.",
        "dedicatedPn532ChipSelectPin": "Dedicated PN532 chip-select pin.",
        "defaultBackendBehaviorRequiresPin": "Default backend behavior requires a PIN for disarm unless RUBISE is configured otherwise.",
        "defaultOneBeepPerSecond": "Default is one beep per second while the panel is in pending/arming mode.",
        "defaultPathLowCurrentActive": "Default path for low-current active buzzers that can be switched directly from a 3.3V GPIO.",
        "definitionValidationFoundIssues": "Definition validation found issues.",
        "definitionValidationPassed": "Definition validation passed.",
        "deviceSlug": "Device slug",
        "disabled": "disabled",
        "disabledBecauseSetupApOpen": "Disabled because the setup AP is open.",
        "discreteLedCount": "Discrete LED count",
        "display": "Display",
        "displayBacklight": "Display backlight",
        "displayDisabled": "Display disabled",
        "displayI2cAddress": "Display I2C address",
        "displayPreset": "Display preset",
        "displayReset": "Display reset",
        "displayUpdateInterval": "Display update interval",
        "displayedHomeAssistantUsedFallback": "Displayed in Home Assistant and used for the fallback setup access point name.",
        "displayedHomeAssistantUsedSetup": "Displayed in Home Assistant and used for the setup AP label.",
        "eachLedSlotBindsOne": "Each LED slot binds to one managed sensor. Multiple LEDs can remain lit at the same time.",
        "editMs": "Edit in ms",
        "editSeconds": "Edit in seconds",
        "effectiveMatrixMapping": "Effective matrix mapping",
        "enableActiveBuzzerSounder": "Enable active buzzer / sounder",
        "enableAs608GrowFingerprintReader": "Enable AS608 / Grow fingerprint reader",
        "enableMatrixKeypad": "Enable matrix keypad",
        "enablePhysicalActionButtons": "Enable physical action buttons",
        "enablePn532NfcReaderSpi": "Enable PN532 NFC reader (SPI)",
        "enabledDefaultPanelSoundsAlive": "Enabled by default so the panel sounds alive during a triggered alarm.",
        "enabledLedChannels": "Enabled LED channels",
        "enablesDetailedFingerprintComponentMessages": "Enables detailed fingerprint component messages when Logger level is DEBUG or more verbose. The selected Logger level remains authoritative, and GPIO1/GPIO3 remain reserved when used by the reader.",
        "encryptedApiKeyEsphome2026": "Encrypted with the API key (ESPHome 2026.9 or newer)",
        "esp32ControllerOutputPn532Mosi": "ESP32 controller output to PN532 MOSI.",
        "espIdfDefaultRelayBuilds": "ESP-IDF is the default for Relay builds.",
        "espIdfDefaultsCanVery": "ESP-IDF defaults can be very short for marginal OLED wiring. Use 10ms or 13ms when the display NACKs or intermittently fails.",
        "esphomeApiEncryptionExpectsBase64": "ESPHome API encryption expects base64 generated from exactly 32 random bytes.",
        "esphomeDefault50khz": "ESPHome default (50kHz)",
        "esphomeDeviceBuilderOlderThan": "Use only when your ESPHome Device Builder is older than 2026.9, which does not recognise OTA encryption. The password authenticates updates but the firmware is sent unencrypted, and ESPHome 2026.9+ warns that it wastes flash and RAM. A device already running encrypted firmware needs one install from a 2026.9+ builder in this mode (or a USB flash) before an older builder can update it.",
        "esphomeFrameworkDefault": "ESPHome/framework default",
        "esphomeManagerCompatibility": "ESPHome Manager compatibility",
        "esphomeNodeNameHaService": "ESPHome node name. HA service prefix will use underscores for dashes.",
        "esphomeNodeNameKeepLowercase": "ESPHome node name. Keep it lowercase with dashes.",
        "esphomeNodeNameLowercaseLetters": "ESPHome node name. Use lowercase letters, numbers, and dashes.",
        "esphomeReportsDisplayCommunicationFailed": "If ESPHome reports display communication failed, start with default or 50kHz, confirm the address in the I2C scan log, then check SDA/SCL wiring and pullups.",
        "esphomeSecretsYamlReferences": "Use ESPHome secrets.yaml references",
        "expandPreview": "Expand preview",
        "expandTimingLedBehaviorControls": "Expand for timing and LED behavior controls. These stay hidden by default so the common wiring path stays clean.",
        "expandedViewDisplayBusPer": "Expanded view for the display bus and per-sensor LED outputs.",
        "expandedViewEsp32RelayBoard": "Expanded view for the ESP32 relay board and RF receiver wiring path.",
        "expandedViewKeypadDisplayLeds": "Expanded view for keypad, display, LEDs, buzzer, and optional module routing.",
        "fingerprintReader": "Fingerprint Reader",
        "fingerprintSensing": "Fingerprint sensing",
        "fingerprintStartupDiagnostics": "Fingerprint startup diagnostics",
        "fingerprintUartBaudRate": "Fingerprint UART baud rate",
        "fingerprintWorkflow": "Fingerprint {{action}} workflow opened. Review the generated firmware before flashing.",
        "fingerprintWorkflowStage": "Fingerprint {{action}} workflow opened for stage {{stage}}. Review, download, and flash the highlighted firmware stage.",
        "firmwareUpdatesApiEncryptionKey": "Firmware updates use the API encryption key, so the upload is encrypted and no separate OTA password is needed. Requires ESPHome Device Builder 2026.9 or newer. If the device still runs firmware built with ESPHome older than 2026.9, the builder will not send it an encrypted update: install once in legacy mode from a 2026.9+ builder, then switch back.",
        "firstKeypadWiresInterpretedColumns": "The first keypad wires are interpreted as columns, then the remaining wires as rows.",
        "firstKeypadWiresInterpretedRows": "The first keypad wires are interpreted as rows, then the remaining wires as columns.",
        "followRubiseBackendPolicy": "Follow RUBISE backend policy",
        "framework": "Framework",
        "friendlyDeviceName": "Friendly device name",
        "future": "future",
        "generatedPanelServicesMatchAlarm": "Generated panel services match the alarm_panel role: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update, and outgoing arm/disarm/keypad_intent calls. Alarm panels use Home Assistant ESPHome API services, not MQTT.",
        "generatedServicesMatchCredentialReader": "Generated services match the credential_reader role: canonical credential_scan ingress plus correlated reader feedback, enrollment, identification, and status services. This device never exposes arm/disarm controls and never authorizes credentials locally.",
        "generationBlockedValidation": "Generation blocked by validation.",
        "genericSensorType": "generic",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 is the recommended default for common ESP32 relay builds. Pins above GPIO39 are shown for planning but validation blocks them for ESP32.",
        "gpioAssignments": "GPIO assignments",
        "gpioNumber": "GPIO number",
        "greenLed": "Green LED",
        "ground3v3OtherCommonReturn": "Ground, 3V3, and other common return paths are intentionally omitted to keep routing readable.",
        "groundReturnShownPinoutRouted": "Ground/return is shown as pinout only. The routed preview only draws the signal path.",
        "howLongDisplayStaysAwake": "How long the display stays awake after a state change or reconnect.",
        "howLongEachSensorLed": "How long each sensor LED remains lit after activity.",
        "howLongPairingSuccessDuplicate": "How long pairing success/duplicate/failure messages stay visible.",
        "howLongSensorActivityStays": "How long sensor activity stays visible on the display.",
        "howLongStartupScreenStays": "How long the startup screen stays visible after boot.",
        "howLongStartupStatusLed": "How long the startup status and LED self-test stay active after boot.",
        "howManyPerSensorLeds": "How many per-sensor LEDs this dashboard should drive.",
        "i2cAddress": "I2C address",
        "i2cBusSpeed": "I2C bus speed",
        "i2cDisplayHeader": "I2C display header",
        "i2cTimeout": "I2C timeout",
        "inputFeedbackWakeDuration": "Input feedback wake duration",
        "integratedHomeAlarmRfBridge": "Integrated RUBISE RF Bridge",
        "keep0DoNotWant": "Keep this at 0 if you do not want heartbeat traffic to wake the panel display.",
        "keypad": "Keypad",
        "keypadConnectorStatus": "Keypad connector order set to {{order}}. Effective rows: {{rows}}. Effective columns: {{columns}}.",
        "keypadDisabled": "Keypad disabled",
        "keypadRecommendedDefaults": "Recommended defaults: A = Arm Home, B = Arm Away, C = Clear Input, D = Disarm. Key # can confirm Disarm, and key * can clear the entered PIN.",
        "keypadSize": "Keypad size",
        "keypadTransposedHint": "If keypad presses look transposed, switch the connector order toggle above instead of rewriting every pin by hand.",
        "keypadWithSize": "Keypad {{size}}",
        "label": "Label",
        "ledCommandDuration": "LED command duration",
        "ledCommandFeedback": "LED on command feedback",
        "ledDuringPairing": "LED during pairing",
        "ledHeartbeatDuration": "LED heartbeat duration",
        "ledHoldDuration": "LED hold duration",
        "ledPairingResult": "LED on pairing result",
        "ledSelfTestDuration": "LED self-test duration",
        "ledSensorEventDuration": "LED sensor event duration",
        "ledSensorEvents": "LED on sensor events",
        "ledSlotCount": "LED slot count",
        "ledStartupSelfTest": "LED startup self-test",
        "ledStateHeartbeat": "LED on state heartbeat",
        "ledStateUpdates": "LED on state updates",
        "ledTriggeredAlarm": "LED on triggered alarm",
        "ledType": "LED type",
        "leds": "LEDs",
        "legacyOtaPasswordEsphomeDevice": "Legacy OTA password (ESPHome Device Builder older than 2026.9)",
        "lengthEachOffBeepPulse": "Length of each on/off beep pulse.",
        "loggerLevel": "Logger level",
        "lowCurrent33vActive": "Low-current 3.3V active buzzers can often be driven directly from an ESP32 GPIO, but still verify the current draw first.",
        "lowerValuesMakeKeypadPresses": "Lower values make keypad presses appear faster on screen, at the cost of more redraws.",
        "lowerValuesRedrawOledMore": "Lower values redraw the OLED more often and reflect changes faster.",
        "managedSensor": "Managed sensor",
        "managedSensorLabelsComeHome": "Managed sensor labels come from RUBISE. Power and ground are omitted so the signal routing stays readable.",
        "managedSensorLedMap": "Managed sensor LED map",
        "manualBoardId": "Manual board id",
        "mapsOneGpioOutputOne": "Maps one GPIO output to one managed sensor activity indicator.",
        "matrixColumns": "Columns: {{pins}}",
        "matrixRows": "Rows: {{pins}}",
        "milliseconds": "Milliseconds",
        "moduleDuplicated": "Module duplicated.",
        "moduleSaved": "Module saved.",
        "mostGrowCompatibleReaders57600": "Most Grow-compatible readers use 57600. Change this only when the reader documentation specifies another rate.",
        "mostSmallOleds0x3cTry": "Most small OLEDs use 0x3C; try 0x3D if the panel does not respond.",
        "mustLeast8CharactersUsed": "Must be at least 8 characters if used.",
        "n100khzStandardMode": "100kHz - standard mode",
        "n10khzConservativeOledDefault": "10kHz - conservative OLED default",
        "n10khzTroubleshootingLongWires": "10kHz - troubleshooting / long wires",
        "n10msRecommendedEspIdfOled": "10ms - recommended for ESP-IDF OLED troubleshooting",
        "n13msEspIdfMaximum": "13ms - ESP-IDF maximum",
        "n1Led": "1 LED",
        "n2Leds": "2 LEDs",
        "n33vActiveBuzzer": "3.3V active buzzer",
        "n33vActiveBuzzerDirect": "3.3V active buzzer · direct GPIO possible if current is low",
        "n3Leds": "3 LEDs",
        "n3x3KeypadsCanCollectDigits": "3x3 keypads can collect digits 1-9 only. Add action buttons for arm/disarm commands.",
        "n433MhzRfReceiver": "433 MHz RF receiver",
        "n50khzConservative": "50kHz - conservative",
        "n50khzModerate": "50kHz - moderate",
        "n50msArduinoStyleForgivingTimeout": "50ms - Arduino-style forgiving timeout",
        "n5vActiveBuzzer": "5V active buzzer",
        "n5vActiveBuzzerDriverTransistor": "5V active buzzer · driver/transistor required",
        "n5vActiveBuzzersShouldDriven": "5V active buzzers should be driven through a transistor or driver stage, not directly from the ESP32 pin.",
        "noBoardSelected": "No board selected",
        "noManagedSensorsAvailableYet": "No managed sensors are available yet. Add them first in the Sensors/Devices area, then come back and assign them to LED slots here.",
        "noOutgoingServices": "no outgoing services",
        "noTagGeneric": "No tag / generic",
        "none": "none",
        "normalizedEsphome": "normalized in ESPHome",
        "notUsed": "Not used",
        "offDefaultBecauseStateChanges": "Off by default because state changes are usually visible on the screen already.",
        "offDefaultKeepNormalActivity": "Off by default to keep normal activity quiet.",
        "oledDisplay": "OLED display",
        "oneTwoThreeChannelsDepending": "Use one, two, or three channels depending on how many LED colors you actually wired.",
        "openSectionTuneDisplayWording": "Open this section to tune the display wording for startup, sensor events, alarm overlays, and pairing.",
        "openSectionTuneTextPrinted": "Open this section to tune the text printed on the panel screen. Each group below controls a different moment in the panel experience.",
        "openSetupApWithoutPassword": "Open setup AP without password",
        "optionalBacklightControlTftPresets": "Optional backlight control for TFT presets.",
        "optionalConnectReaderPinExplicitly": "Optional. Connect only to a reader pin explicitly labelled WAKEUP, TOUCH, or finger-detect; otherwise leave empty.",
        "optionalModules": "Optional modules",
        "optionalOledsRequiredSomeTft": "Optional for OLEDs; required by some TFT presets.",
        "optionalResetLineDisplaysExpose": "Optional reset line for displays that expose it.",
        "optionalTftBacklightControl": "Optional TFT backlight control.",
        "otaPasswordValue": "OTA password value",
        "otaSecretName": "OTA secret name",
        "otaUpdateSecurity": "OTA update security",
        "outputStaysConfiguredHoldTime": "This output stays on for the configured hold time when the bound sensor reports activity.",
        "pairingResultWakeDuration": "Pairing result wake duration",
        "pathDesignedActiveBuzzersBuilt": "This path is designed for active buzzers with a built-in oscillator. The ESP32 simply turns the buzzer on and off to create alarm beeps.",
        "pinMaxLength": "PIN max length",
        "pinPolicyArming": "PIN policy for arming",
        "pinPolicyDisarming": "PIN policy for disarming",
        "pinoutPreview13Discrete": "Pinout preview for 1-3 discrete LEDs",
        "pinsColumnsThenRows": "Pins 1-{{count}} are treated as columns, then pins {{start}}-{{end}} as rows.",
        "pinsRowsThenColumns": "Pins 1-{{count}} are treated as rows, then pins {{start}}-{{end}} as columns.",
        "pn532Cs": "PN532 CS",
        "pn532GndGround": "PN532 GND -> Ground",
        "pn532OutputEsp32ControllerInput": "PN532 output to ESP32 controller input.",
        "pn532SpiClock": "PN532 SPI clock",
        "pn532SpiWiring": "PN532 SPI wiring",
        "pn532Vcc3v3VerifyBoard": "PN532 VCC -> 3V3 (verify your board)",
        "presetsLimitedVerifiedEsphomeDriver": "Presets are limited to verified ESPHome driver/bus combinations, not broad marketing names.",
        "previewShowsCurrentDisplayBus": "The preview shows the current display bus wiring plus the LED slot map bound to managed sensors from RUBISE.",
        "previewShowsPhysicalReceiverWiring": "Preview shows the physical receiver wiring only.",
        "quickVisualCheckBeforeSaving": "A quick visual check before saving or flashing. It shows the current pin plan, connector order, and optional modules.",
        "rc522GndGround": "RC522 GND -> Ground",
        "rc522ResetNotConnected": "RC522 RESET -> Not connected",
        "rc522Vcc3v3": "RC522 VCC -> 3V3 only",
        "readsIso14443NfcTags": "Reads ISO 14443-A NFC tags and sends every UID to the RUBISE Credential Manager.",
        "recommendedAlternativeRc522Rc522Pn532": "Recommended alternative to RC522. RC522 and PN532 are mutually exclusive on one panel definition.",
        "recommendedDefaultGpio4DataCommon": "Recommended default: use GPIO4 for DATA on common ESP32 relay builds. Preview follows the current builder selection.",
        "recommendedGpios": "Use recommended GPIOs",
        "recommendedGpiosMirrorKnownGood": "Recommended GPIOs mirror the known-good legacy controller layout. Adjust them if your wiring differs.",
        "recommendedGpiosPreselectedWorkingBaseline": "Recommended GPIOs are preselected for a working baseline. Change any of them to match your wiring.",
        "recommendedHomeAssistantAllowsAction": "Recommended. When Home Assistant allows an action without a PIN, require one press of # before sending to prevent accidental activation.",
        "redLed": "Red LED",
        "relayConnectionCaption": "The preview shows the physical receiver connection only: DATA -> {{pin}}, plus 3V3 and GND.",
        "relayManagerCompat": "Generated relay bursts are sent through {{burst}}, the node announces itself with {{ping}}, and the relay exposes {{outgoing}} for manager-driven sync. Current relay role profile: incoming {{incoming}}.",
        "relayV3SendsRawRf": "The relay sends raw RF bursts through the managed integrated RF Bridge route.",
        "relayV3WorkflowOpenedRegenerate": "The device's file is open. Generate it again, check it and flash the device yourself.",
        "relayWiringGuide": "Relay wiring guide",
        "relayWiringPreview": "Relay wiring preview",
        "requireConfirmationPinFreeActions": "Require confirmation for PIN-free actions",
        "resolvedSpiBus": "Resolved SPI bus: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "RF burst received",
        "rfBurstTarget": "RF burst target",
        "rfReceiverGpio": "RF receiver GPIO",
        "routingLegend": "Routing legend",
        "rowsFirst": "rows first",
        "rowsFirst2": "Rows first",
        "rubisePanelSetting": "Use RUBISE panel setting",
        "saveBeforeGenerating": "Save the module before generating YAML so the swapped mapping is what gets exported.",
        "savedModuleUsedOptionalSecrets": "Saved with this module and used in the optional secrets.yaml preview.",
        "savedModuleWrittenDirectlyMain": "Saved with this module and written directly into the main YAML.",
        "screenText": "On-screen text",
        "seconds": "Seconds",
        "secretsModeExplainer": "secrets.yaml mode keeps the main device YAML clean and references names stored in ESPHome's secrets.yaml. Plain mode writes the actual key/password values directly into the generated YAML.",
        "secretsModeKeepsMainYaml": "Secrets mode keeps the main YAML clean and can generate a matching secrets.yaml preview. Plain mode writes sensitive values directly into the device YAML.",
        "secretsYamlKeyFallbackProvisioning": "The secrets.yaml key for the fallback provisioning access point password. ESPHome/WPA passwords must be at least 8 characters.",
        "secretsYamlKeyUsedEsphome": "The secrets.yaml key used by ESPHome for API encryption.",
        "secretsYamlKeyUsedLegacy": "The secrets.yaml key used for the legacy ESPHome OTA password.",
        "selectGpio": "Select GPIO",
        "selectManagedSensor": "Select managed sensor",
        "sendWithoutPin": "Send without PIN",
        "sensorEventRepeatInterval": "Sensor event repeat interval",
        "sensorEventWakeDuration": "Sensor event wake duration",
        "sensorLeds": "Sensor LEDs",
        "sensorOfType": "{{type}} sensor",
        "sensorWakeDuration": "Sensor wake duration",
        "sentUpstreamHomeAlarm": "sent upstream to RUBISE",
        "setHardwareSwitchesJumpersSpi": "Set hardware switches/jumpers to SPI mode before power",
        "setPn532BoardSwitchesJumpers": "Set the PN532 board switches or jumpers to SPI mode before applying power. Follow the voltage requirements printed by your specific module.",
        "setupApPasswordValue": "Setup AP password value",
        "setupApSecretName": "Setup AP secret name",
        "setupApSecurity": "Setup AP security",
        "shownHomeAssistantUsedSetup": "Shown in Home Assistant and used for the setup AP name.",
        "showsTimeAlarmStateMost": "Shows time, alarm state, and the most recent managed sensor activity.",
        "signalFlow": "Signal flow",
        "singleColumnLayoutShownSmaller": "Single-column layout is shown for smaller sensor sets.",
        "singleLedsShownStandardTwo": "Single LEDs are shown as standard two-pin packages. Power/common returns are shown as pinout only and are not routed.",
        "spiDisplayHeader": "SPI display header",
        "startupMessageDuration": "Startup message duration",
        "startupScreenDuration": "Startup screen duration",
        "stateChangeRepeatInterval": "State change repeat interval",
        "stateCheckerCaption": "The State Checker maps each LED slot to a managed sensor from RUBISE, so the on-device dashboard reflects your actual sensor manager IDs rather than hard-coded names.",
        "stateCheckerReusesVerifiedDisplay": "State Checker reuses the verified display preset list from Alarm Panel, but only the display/output features are generated here.",
        "stateCheckerUsesManagedSensor": "The State Checker uses managed sensor IDs from RUBISE. Assign the sensors in this builder instead of hard-coding sensor_1, sensor_2, and so on.",
        "stateCheckerWiringGuide": "State Checker wiring guide",
        "stateCheckerWiringPreview": "State Checker wiring preview",
        "stateHeartbeatWakeDuration": "State heartbeat wake duration",
        "stateUpdateWakeDuration": "State update wake duration",
        "stateWakeDuration": "State wake duration",
        "switchBetweenSecondsMillisecondsEditing": "Switch between seconds and milliseconds while editing the display and LED timing values.",
        "taggedBlue": "Tagged blue",
        "taggedGreen": "Tagged green",
        "taggedRed": "Tagged red",
        "theseLabelsFeedStraightGenerated": "These labels feed straight into the generated display lambda, so you can change the panel wording without hand-editing YAML after export.",
        "theseLabelsFeedStraightGenerated2": "These labels feed straight into the generated State Checker display lambda, so you can customize the dashboard wording without hand-editing YAML after export.",
        "timingEditorUnits": "Timing editor units",
        "timingValuesStoredMillisecondsCan": "Timing values are stored in milliseconds. You can edit them in seconds or raw milliseconds here.",
        "timingsOptionalDisplayWordingState": "Timings and optional display wording for the State Checker dashboard.",
        "transistorDriverStage5vActive": "Use a transistor or driver stage for 5V active buzzers. The builder keeps the same GPIO logic, but the hardware path must be buffered.",
        "triggerRepeatInterval": "Trigger repeat interval",
        "triggeredWakeDuration": "Triggered wake duration",
        "uartLinesCrossEsp32Tx": "UART lines cross: ESP32 TX → reader RX, and reader TX → ESP32 RX. Use a common ground and the voltage required by the exact reader model.",
        "unassigned": "Unassigned",
        "upThreeSeparateSingleColor": "Use up to three separate single-color LEDs. Tagging them red, green, and blue lets them behave like a discrete RGB indicator.",
        "usedGenerateOptionalSecretsYaml": "Used to generate the optional secrets.yaml preview. Must be at least 8 characters if entered.",
        "usedGenerateOptionalSecretsYaml2": "Used to generate the optional secrets.yaml preview.",
        "usedOledDisplayBus": "Used for the OLED/display bus.",
        "useful3x3KeypadsPanelsDedicated": "Useful for 3x3 keypads or panels with dedicated Home/Away/Disarm buttons.",
        "usesEsphomeFingerprintGrowOver": "Uses ESPHome fingerprint_grow over UART. Enrollment and authentication are handled centrally by the Credential Manager.",
        "vcc3v3GndGroundIrq": "VCC: 3V3 only · GND: Ground · IRQ: Not connected",
        "visualGuideDisplayBusSensor": "Visual guide for the display bus and the sensor LED outputs currently assigned in the builder.",
        "visualGuideEsp32RelayBoard": "Visual guide for the ESP32 relay board and the RF receiver wiring path.",
        "wakeDisplayShowState": "Wake display / show state",
        "wiringBoardPins": "Pins on your board",
        "wiringBoardPinsHelp": "Count the pins along both edges of your board and pick the same number here.",
        "wiringBuiltInScreen": "Built into the board, nothing to connect.",
        "wiringChoiceCaution": "{{net}}, also used by the ESP32 itself",
        "wiringChoiceSwap": "{{net}}, swap with {{pin}}",
        "wiringChoosePin": "Choose a pin",
        "wiringClear": "Clear ticks",
        "wiringFit": "Fit to window",
        "wiringFixAll": "Fix all",
        "wiringFixMove": "Move to {{pins}}",
        "wiringFixScreen": "Use these pins",
        "wiringFixUse": "Use {{pins}}",
        "wiringGenericBoard": "RUBISE does not know where the pins are on this board, so it only lists the ones in use. Go by the names printed on the board.",
        "wiringIntro": "Point at a wire, a pin or a part to follow it. Tick each connection off as you make it.",
        "wiringIssueBoot": "The ESP32 also checks these pins when it starts: {{pins}}. If the board won't start with everything connected, move one of them to another pin.",
        "wiringIssueBuiltIn": "The screen on this board is wired to fixed pins, so the settings must match: {{pins}}.",
        "wiringIssueConflict": "{{pin}} is used more than once: {{parts}}.",
        "wiringIssueConsole": "The USB connection also uses these pins: {{pins}}. Uploading by USB can fail while something is connected to them.",
        "wiringIssueFlash": "{{pin}} belongs to the ESP32's own memory and can't be used.",
        "wiringIssueInputOnly": "{{pin}} can only read signals, so it can't drive {{parts}}.",
        "wiringIssueMissing": "{{pin}} has no pin yet.",
        "wiringIssueNoPull": "{{pin}} has no pull resistor inside the ESP32, so {{parts}} would need one added by hand.",
        "wiringIssueNotOnBoard": "{{pin}} is not among the pins of this board.",
        "wiringIssueOctal": "Boards with extra memory (their module name ends in R8 or R16) use these pins for it: {{pins}}. Check yours before you connect anything there.",
        "wiringMove": "{{pin}} is on {{net}}. Pick a lit pin to move it. Green pins are free. Orange ones are taken by another wire, which then swaps places, or have a second job on the ESP32.",
        "wiringMoveMissing": "{{pin}} has no pin yet. Pick one of the lit pins.",
        "wiringMoveNone": "No other pin on this board suits {{pin}}.",
        "wiringMoveTo": "Move to",
        "wiringNeedBaseResistor": "1 kΩ resistor, for the transistor",
        "wiringNeedBreadboard": "Breadboard, or a circuit board to solder on",
        "wiringNeedButton": "Push button",
        "wiringNeedBuzzer3": "Active buzzer, 3.3 V",
        "wiringNeedBuzzer5": "Active buzzer, 5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "220–330 Ω resistor, for the LEDs",
        "wiringNeedPullResistor": "10 kΩ resistor, for pins without one inside",
        "wiringNeedRgbAnode": "RGB LED, common anode",
        "wiringNeedRgbCathode": "RGB LED, common cathode",
        "wiringNeedTransistor": "NPN transistor, such as a BC547 or 2N2222",
        "wiringNeedUsb": "USB cable that also carries data, not only power",
        "wiringNeedWires": "Jumper wires, or a few more",
        "wiringNeeds": "What you need",
        "wiringNoFreePin": "No free pin is left for this. Turn off a part, or use a board with more pins.",
        "wiringNotConnected": "Not connected",
        "wiringPinCount": "{{count}} pins",
        "wiringPlaceLeft": "Left edge of the board, pin {{hole}} from the antenna end",
        "wiringPlaceLeftInner": "Left side, inner row, pin {{hole}} from the antenna end",
        "wiringPlaceRight": "Right edge of the board, pin {{hole}} from the antenna end",
        "wiringPlaceRightInner": "Right side, inner row, pin {{hole}} from the antenna end",
        "wiringPreview": "Wiring preview",
        "wiringPrint": "Print",
        "wiringPrintCheck": "Check before you connect anything",
        "wiringPrintPart": "Part",
        "wiringPrintPin": "Pin on the part",
        "wiringPrintPlace": "Where to find it",
        "wiringPrintProblems": "Solve these problems before you connect anything",
        "wiringPrintTarget": "Connects to",
        "wiringPrintWires": "Connections",
        "wiringProgress": "{{done}} of {{total}} connected",
        "wiringRail": "{{net}} rail",
        "wiringRailHint": "A rail is one long line of a breadboard, or a small connector block. One wire from the board feeds it, and every part that needs {{net}} connects to it.",
        "wiringRails": "Power rails",
        "wiringResistor": "A 220–330 Ω resistor in series with each color",
        "wiringSave": "Save picture",
        "wiringStepBack": "Back",
        "wiringStepCount": "Wire {{step}} of {{total}}",
        "wiringStepDone": "Done, next",
        "wiringStepPower": "Keep the board unplugged while you connect the wires.",
        "wiringStepSkip": "Skip",
        "wiringSteps": "Wire it step by step",
        "wiringStepsFinished": "Everything is connected",
        "wiringStepsFinishedHelp": "Before you plug the board in, check once more that no 3V3 or 5V wire touches GND.",
        "wiringStepsLeave": "Show everything",
        "wiringTick": "{{part}}: {{pin}} to {{target}}",
        "wiringTransistor": "Use an NPN transistor such as a BC547 or 2N2222. The order of its legs (C, B, E) differs between types, so check yours.",
        "wiringUartCross": "TX and RX cross over between module and board",
        "wiringVoltageChoice": "Check your module: some need 3.3 V, others 5 V.",
        "wiringWhichBoard": "Your board",
        "wiringWhichBoardHelp": "Boards with this id come in more than one shape. Pick the one that looks like yours.",
        "wiringZoomIn": "Zoom in",
        "wiringZoomOut": "Zoom out",
        "writePlainValuesYaml": "Write plain values into the YAML",
        "writtenDirectlyMainYaml": "Written directly into the main YAML.",
        "writtenDirectlyMainYamlMust": "Written directly into the main YAML. Must be at least 8 characters.",
        "yamlCopied": "YAML copied.",
        "yamlGenerated": "YAML generated.",
        "messages": {
          "state_checker_startup": {
            "title": "Startup and idle",
            "description": "Opens the text shown while the display is booting, waiting for time, or disconnected from Home Assistant.",
            "fields": {
              "startup_title": {
                "label": "Startup title",
                "help": "Top heading shown during boot."
              },
              "startup_line1": {
                "label": "Startup line 1",
                "help": "Main startup line while the checker is coming online."
              },
              "startup_line2": {
                "label": "Startup line 2",
                "help": "Secondary startup line under the heading."
              },
              "no_time": {
                "label": "No-time label",
                "help": "Shown when the checker has no valid clock yet."
              },
              "ha_off": {
                "label": "HA offline label",
                "help": "Shown when Wi-Fi is up but the HA API is offline."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Sensor and alarm overlays",
            "description": "Opens the labels used for current sensor activity, fallback sensor naming, and arming/countdown messages.",
            "fields": {
              "sensor_title": {
                "label": "Sensor event title",
                "help": "Shown while a sensor LED/event overlay is active."
              },
              "sensor_fallback": {
                "label": "Sensor fallback name",
                "help": "Used when Home Assistant does not provide a sensor name."
              },
              "alarm_fallback": {
                "label": "Alarm fallback label",
                "help": "Fallback text if a triggered alarm has no sensor label."
              },
              "pending_title": {
                "label": "Arming title",
                "help": "Shown while the system is counting down to an armed state."
              },
              "entry_title": {
                "label": "Entry delay title",
                "help": "Shown while the entry delay counts down and the alarm can still be disarmed."
              },
              "pending_default_mode": {
                "label": "Arming fallback mode",
                "help": "Used when the armed mode text is missing."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Pairing messages",
            "description": "Opens the labels used while pairing is active and for pairing success, duplicate, or failure results.",
            "fields": {
              "pairing_title": {
                "label": "Pairing title",
                "help": "Heading shown while pairing mode is active."
              },
              "pairing_result_title": {
                "label": "Pairing result title",
                "help": "Heading shown when pairing completes."
              },
              "pairing_success": {
                "label": "Pairing success text",
                "help": "Main text shown for successful pairing."
              },
              "pairing_duplicate": {
                "label": "Pairing duplicate text",
                "help": "Main text shown when the sensor is already known."
              },
              "pairing_fail": {
                "label": "Pairing failure text",
                "help": "Main text shown when pairing fails."
              }
            }
          },
          "startup_idle": {
            "title": "Startup and idle",
            "description": "Opens the text shown while the panel boots, waits for time, or is idle but not fully connected yet.",
            "fields": {
              "startup_title": {
                "label": "Startup title",
                "help": "Top heading shown during the startup screen."
              },
              "startup_line1": {
                "label": "Startup line 1",
                "help": "Main first line shown while the panel is coming online."
              },
              "startup_line2": {
                "label": "Startup line 2",
                "help": "Secondary line shown under the startup message."
              },
              "no_time": {
                "label": "No-time label",
                "help": "Shown when the panel has no valid clock yet."
              },
              "ha_off": {
                "label": "HA offline label",
                "help": "Shown when the panel has power but Home Assistant is not connected."
              }
            }
          },
          "arming_pin": {
            "title": "Arming and PIN prompts",
            "description": "Opens the text used for countdown, PIN entry readiness, and the local keypad flow.",
            "fields": {
              "pending_title": {
                "label": "Arming title",
                "help": "Heading shown while the system is counting down to an armed mode."
              },
              "entry_title": {
                "label": "Entry delay title",
                "help": "Shown while the entry delay counts down and the alarm can still be disarmed."
              },
              "pending_default_mode": {
                "label": "Arming fallback mode",
                "help": "Fallback mode text shown when the specific armed mode is not available."
              },
              "pin_ready_title": {
                "label": "PIN-ready title",
                "help": "Heading shown after digits have been entered and the panel is waiting for an action."
              },
              "pin_ready_detail": {
                "label": "PIN-ready detail",
                "help": "Smaller helper line shown under the PIN-ready heading."
              },
              "action_selected_title": {
                "label": "Action selected title",
                "help": "Small heading shown after an arm/disarm action is chosen and the panel is waiting for authentication."
              },
              "pin_confirm_detail": {
                "label": "Confirm detail",
                "help": "Smaller helper line shown after an action is chosen, usually telling the user to enter the PIN and confirm with #."
              },
              "pinless_confirm_detail": {
                "label": "Pinless confirm detail",
                "help": "Helper line shown when a PIN-free action is staged for confirmation."
              },
              "cmd_pin_entry": {
                "label": "PIN entry label",
                "help": "Command overlay text shown while digits are being typed."
              },
              "cmd_pin_ready": {
                "label": "PIN ready label",
                "help": "Command overlay text used when the keypad flow reports PIN readiness."
              }
            }
          },
          "sensor_alarm": {
            "title": "Sensor and alarm overlays",
            "description": "Opens the labels used when sensor activity, alarm fallback state, or generic command overlays appear on-screen.",
            "fields": {
              "sensor_title": {
                "label": "Sensor event title",
                "help": "Heading shown above the current sensor/event overlay."
              },
              "sensor_fallback": {
                "label": "Sensor fallback name",
                "help": "Used when no sensor name is available from Home Assistant."
              },
              "alarm_fallback": {
                "label": "Alarm fallback label",
                "help": "Fallback label used when the panel needs a generic alarm name."
              },
              "command_title": {
                "label": "Command title",
                "help": "Heading shown above temporary command/action messages."
              }
            }
          },
          "pairing": {
            "title": "Pairing messages",
            "description": "Opens the text used during pairing mode and for pairing success, duplicate, or failure results.",
            "fields": {
              "pairing_title": {
                "label": "Pairing title",
                "help": "Heading shown while pairing mode is active."
              },
              "pairing_result_title": {
                "label": "Pairing result title",
                "help": "Heading shown when a pairing result is displayed."
              },
              "pairing_success": {
                "label": "Pairing success text",
                "help": "Main result text shown for a successful pair."
              },
              "pairing_duplicate": {
                "label": "Pairing duplicate text",
                "help": "Main result text shown when the sensor is already known."
              },
              "pairing_fail": {
                "label": "Pairing failure text",
                "help": "Main result text shown when pairing fails."
              }
            }
          },
          "commands": {
            "title": "Command and action labels",
            "description": "Opens the short labels used for local feedback when the panel wakes, connects, loses Wi-Fi, runs actions, or reads RFID/fingerprint events.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Panel ready",
                "help": "Shown when the panel has booted and is ready."
              },
              "cmd_waiting_for_ha": {
                "label": "Waiting for HA",
                "help": "Shown while a command awaits Home Assistant or when the API connection is unavailable."
              },
              "cmd_ha_connected": {
                "label": "HA connected",
                "help": "Shown when the HA API connection comes back."
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi lost",
                "help": "Shown when the panel loses Wi-Fi connectivity."
              },
              "cmd_cleared": {
                "label": "Input cleared",
                "help": "Shown after the clear-input action wipes the entered PIN."
              },
              "cmd_disarm_first": {
                "label": "Disarm-first warning",
                "help": "Shown when an arm action is attempted while the alarm is triggered."
              },
              "cmd_arm_home": {
                "label": "Arm Home",
                "help": "Action label shown when the panel requests Arm Home."
              },
              "cmd_arm_away": {
                "label": "Arm Away",
                "help": "Action label shown when the panel requests Arm Away."
              },
              "cmd_arm_night": {
                "label": "Arm Night",
                "help": "Action label shown when the panel requests Arm Night."
              },
              "cmd_arm_vacation": {
                "label": "Arm Vacation",
                "help": "Action label shown when the panel requests Arm Vacation."
              },
              "cmd_arm_custom_bypass": {
                "label": "Custom bypass",
                "help": "Action label shown when the panel requests Custom Bypass."
              },
              "cmd_disarm": {
                "label": "Disarm",
                "help": "Action label shown when the panel requests Disarm."
              },
              "cmd_pairing": {
                "label": "Pairing action",
                "help": "Action label shown when the panel starts pairing."
              },
              "cmd_no_action": {
                "label": "No action",
                "help": "Shown when a key/button is intentionally mapped to do nothing."
              },
              "cmd_rfid_tag": {
                "label": "RFID tag",
                "help": "Shown when an RFID/NFC tag is scanned."
              },
              "cmd_finger": {
                "label": "Finger scan",
                "help": "Shown while the fingerprint reader is waiting for a finger."
              },
              "cmd_finger_ok": {
                "label": "Finger match",
                "help": "Shown when the fingerprint reader reports a successful match."
              },
              "cmd_finger_fail": {
                "label": "Finger fail",
                "help": "Shown when the fingerprint reader reports no match."
              }
            }
          }
        },
        "types": {
          "relay": "ESP32 RF receiver bridge that sends buffered 433 MHz bursts to Home Assistant.",
          "state_checker": "ESP32 alarm activity dashboard with per-sensor LEDs and a shared status display.",
          "alarm_panel": "ESP32 keypad/display alarm panel with optional buttons, RC522, and fingerprint reader.",
          "credential_reader": "Dedicated ESP32 NFC/fingerprint reader with optional local status feedback."
        }
      }
    },
    "validation": {
      "required": "Required",
      "invalid": "Invalid"
    },
    "dialogs": {
      "confirmDelete": "Confirm delete",
      "confirm": "Confirm"
    },
    "notifications": {
      "title": "Notifications",
      "general": {
        "label": "General",
        "shortcuts": {
          "title": "Shortcuts",
          "devices": {
            "title": "Devices",
            "description": "Review notification devices and volume override behavior.",
            "action": "Open devices"
          },
          "groups": {
            "title": "Groups",
            "description": "Create and maintain notification groups.",
            "action": "Open groups"
          },
          "rules": {
            "title": "Rules",
            "description": "Choose who receives each alarm event.",
            "action": "Open rules"
          },
          "escalation": {
            "title": "Escalation",
            "description": "Contact extra targets if an alarm or SOS incident remains unresolved.",
            "action": "Open escalation"
          },
          "reminder": {
            "title": "Reminder",
            "description": "Configure still-triggered reminder notifications.",
            "action": "Open reminder"
          },
          "messageEditor": {
            "title": "Message Editor",
            "description": "Customize notification text per language and event.",
            "action": "Open message editor"
          },
          "actionable": {
            "title": "Actionable notifications",
            "description": "Allow trusted mobile notifications to offer safe alarm and SOS actions.",
            "action": "Open actionable notifications"
          }
        }
      },
      "devices": {
        "label": "Devices",
        "setupMoved": {
          "title": "Notification device setup has moved",
          "description": "Device discovery, delivery preferences, testing, repair, Companion security, and removal are now managed together in Devices.",
          "total": "{{count}} active targets",
          "enabled": "{{count}} enabled",
          "removed": "{{count}} removed",
          "help": "Groups, event rules, escalation policies, Message Editor templates, and notification history remain in Notifications.",
          "open": "Open Notification Devices",
          "total_one": "{{count}} active target"
        },
        "defaultMode": "Default notification mode",
        "defaultModeHelp": "Used for every notification type without its own mode on this device, including Alarm Triggered and Still-Triggered Reminder. A severity behavior you never changed follows this mode and is never louder.",
        "defaultModeClarification": "A mode chosen for a notification type always wins. Otherwise alarm, entry delay, arming, and reminder notifications use this default mode, whatever severity the armed mode or Message Editor sets. SOS and Sensor Alert rules use the severity behavior below.",
        "severity": {
          "info": "Info",
          "warning": "Warning",
          "critical": "Critical",
          "emergency": "Emergency"
        },
        "severityBehavior": {
          "title": "Severity behavior",
          "description": "Choose whether each severity sends silent, vibrate, or sound notifications.",
          "osWarning": "Phone operating systems may still apply their own sound and focus rules unless volume override is enabled.",
          "resetDefaults": "Reset defaults"
        },
        "volumeOverride": {
          "title": "Volume override",
          "description": "Use critical notification payloads for selected severities when the effective mode is Sound.",
          "allow": "Allow volume/device override",
          "severities": "Override severities",
          "profile": "Override profile",
          "profileCritical": "Critical notification",
          "profileAndroidAlarmStream": "Android alarm stream",
          "profileIosCritical": "iOS critical alert",
          "warning": "Only enable this for alarm severities that should break through normal device volume behavior.",
          "test": "Send test critical notification",
          "testSent": "Test notification sent.",
          "testFailed": "Test notification failed.",
          "lastTest": "Last test details",
          "effectiveMode": "Effective mode",
          "overrideActive": "Override active",
          "service": "Service",
          "payloadPreview": "Payload preview",
          "platformUnknownChooseProfile": "Platform not detected. Choose Android alarm stream or iOS critical alert manually for reliable override behavior."
        },
        "receipts": {
          "title": "Companion receipt tracking",
          "description": "When supported, ask the Home Assistant Companion App to confirm that the phone received this notification. This does not prove the user read it.",
          "automatic": "Automatic",
          "request": "Always request",
          "disabled": "Disabled"
        },
        "alarmPresentation": {
          "title": "Triggered alarm alert",
          "description": "How this device shows a triggered alarm or SOS. Duress alerts always stay discreet.",
          "defaultsPanel": "Alarm panels start with a full-screen alert and the alarm siren.",
          "defaultsPersonal": "Personal phones start with a normal notification.",
          "style": "Alert style",
          "styles": {
            "notification": "Notification",
            "full_screen": "Full screen, over the lock screen"
          },
          "sound": "Sound",
          "sounds": {
            "default": "Same as notification settings",
            "alarm": "Alarm siren",
            "notification": "Notification sound",
            "vibrate": "Vibrate only",
            "silent": "Silent"
          },
          "persistent": "Keep until handled",
          "repeatSound": "Repeat the sound until opened",
          "reset": "Use defaults"
        },
        "lockScreenPrivacy": {
          "title": "Lock-screen privacy",
          "description": "Choose what the RUBISE app may reveal before the phone is unlocked. The authoritative notification inbox is unchanged.",
          "duress": "Duress notifications always use a discreet generic alert and never expose actions or media.",
          "companionNote": "On the Companion app this text replaces the whole alert, not only the lock-screen view, and hidden alerts have no buttons or images. A Companion copy of a phone that moved to RUBISE also follows the stricter RUBISE setting.",
          "full": "Show full content",
          "hide_sensitive": "Hide sensitive details",
          "generic": "Show a generic alarm alert",
          "hide_names": "Hide user and sensor names"
        },
        "platform": {
          "title": "Platform",
          "detected": "Detected platform",
          "effective": "Effective platform",
          "source": "Source",
          "confidence": {
            "label": "Confidence",
            "high": "High",
            "medium": "Medium",
            "low": "Low",
            "unknown": "Unknown"
          },
          "sources": {
            "mobile_app_device_info": "Mobile app device info",
            "mobile_app_entities": "Mobile app entities",
            "service_name": "Notify service name",
            "device_id": "Device ID",
            "manual": "Manual override",
            "auto": "Auto-detect",
            "unknown": "Unknown"
          },
          "override": "Platform override",
          "auto": "Auto-detect",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Unknown / conservative",
          "help": "Auto-detect uses Home Assistant mobile app metadata when available. If detection is wrong, choose Android or iOS manually.",
          "detectedAndroidRecommendation": "Recommended override profile: Android alarm stream.",
          "detectedIosRecommendation": "Recommended override profile: iOS critical alert.",
          "unknownWarning": "Platform not detected. Choose Android alarm stream or iOS critical alert manually for reliable override behavior.",
          "profileMismatchWarning": "Selected profile does not match the detected platform. RUBISE will still respect your explicit profile."
        },
        "actionInput": {
          "title": "Alarm buttons",
          "description": "How this phone confirms Disarm, Silence siren and False alarm from a notification. The alarm PIN is enough, even from the lock screen.",
          "noScreenLock": "This phone has no screen lock, so the PIN keypad is used until you set one.",
          "methods": {
            "device_unlock": "Unlock this phone (no PIN)",
            "pin_keypad": "PIN keypad pop-up",
            "pin_reply": "Type the PIN in the notification"
          }
        },
        "receives": {
          "title": "What this device receives",
          "description": "Each phone's owner can change these in the RUBISE app. Safety alerts and alerts you mark as always on can't be turned off.",
          "loadFailed": "Could not load this list. Try again.",
          "skipOwnActions": "Skip my own actions",
          "skipOwnActionsHelp": "Don't notify this device when it armed or disarmed the alarm itself. Alarms, SOS, and failures always come through.",
          "reasons": {
            "groups": "From {groups}",
            "direct": "Named in the rule",
            "sensorRules": "From the rules {rules}",
            "safety": "Always on for safety",
            "admin": "Always on (set by you)",
            "opt_in": "Not sent to its groups; the owner can turn it on",
            "rule_off": "Turned off in the rules",
            "admins_only": "Only administrators can turn this on",
            "not_offered": "Not offered to this device"
          },
          "viaPerson": "as {{name}}"
        },
        "phoneSettings": {
          "title": "This phone applies its own notification settings",
          "upToDate": "Up to date with Home Assistant",
          "waiting": "Waiting for the phone to sync the latest changes"
        }
      },
      "groupTab": "Groups",
      "rules": "Rules",
      "reminder": "Reminder",
      "rulesPanel": {
        "title": "Notification Rules",
        "description": "Choose who receives alarm, SOS, sensor, and system notification events. Configure repeat reminders for unresolved events.",
        "eventRouting": "Event routing",
        "repeatPolicies": "Repeat / reminder policies",
        "reminderPolicy": "Still-triggered reminder policy",
        "reminderPolicyDescription": "Send follow-up notifications when an alarm or SOS state is still unresolved.",
        "remindersAreFollowUps": "Reminders are not new alarm events. They are follow-up notifications for unresolved alarm or SOS states.",
        "diagnostics": "Rule diagnostics",
        "diagnosticsDescription": "Quick counts for the current routing configuration.",
        "routingCount": "{count} event routes",
        "enabledDevicesCount": "{count} enabled devices",
        "followsRule": "Follows “{rule}” until you change it.",
        "phoneChoices": "On people's phones",
        "safetyLocked": "Safety alert: always on. A phone can only stop all alerts.",
        "alwaysOn": "Always on (people can't turn it off)",
        "whoCanTurnOn": "Who else can turn it on",
        "optIn": {
          "anyone": "Anyone",
          "admins": "Administrators only",
          "none": "Nobody"
        },
        "ringThrough": "Alert through Silent and Do Not Disturb",
        "ringThroughHelp": "Gets past the phone's Silent and Do Not Disturb. Each RUBISE phone still follows its own setting: vibrate stays vibrate."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Still-triggered activity reminder",
          "description": "After the cooldown, send a reminder while the alarm remains triggered."
        },
        "activityGateDescription": "Activity-gated mode waits for new sensor activity after the cooldown. Timer mode sends when the cooldown expires while the alarm remains triggered. Use Escalation for notifying extra targets or firing automations.",
        "requireNewSensorEvent": "Require new sensor activity",
        "requireNewSensorEventDescription": "When enabled, reminders are sent only after new sensor activity occurs after the cooldown. Turn this off to send timer-based reminders while the alarm remains triggered.",
        "useWatchdogDelay": "Use trigger timeout as cooldown",
        "useWatchdogDelayDescription": "Use the armed mode trigger timeout as the activity reminder cooldown.",
        "customDelay": "Activity reminder cooldown",
        "customDelayDescription": "New sensor activity must occur after this time has elapsed since the alarm triggered, or since the previous activity reminder.",
        "actionableReminder": "Actionable reminders",
        "actionableReminderDescription": "When actionable notifications are enabled, reminders can include supported actions. The reminder itself remains controlled by this tab.",
        "actionableReminderActive": "Reminder notifications will include fresh action buttons when sent to supported mobile devices."
      },
      "messageEditor": {
        "title": "Message Editor",
        "description": "Customize notification titles and messages. Templates can be overridden globally by language or for a specific notification device. If a custom template is invalid, RUBISE falls back to safe defaults so notifications are never blocked.",
        "enableCustomTemplates": "Enable custom message templates",
        "enableCustomTemplatesHelp": "When disabled, RUBISE uses the built-in language defaults for every notification.",
        "scope": {
          "label": "Edit scope",
          "language": "Language",
          "device": "Device"
        },
        "mode": {
          "languageTemplates": "Language templates",
          "deviceTemplates": "Device templates"
        },
        "language": {
          "label": "Language",
          "devicesUsing": "{count} device(s) use this notification language.",
          "impact": "Changes here affect {count} device(s) unless they have their own device override."
        },
        "languageList": {
          "title": "Language templates",
          "deviceCount": "{count} device(s)",
          "customCount": "{count} custom template(s)",
          "usingDefaults": "Using defaults"
        },
        "device": {
          "label": "Device",
          "fallback": "Device language: {language}. Fallback: device override, then language override, then language default, then English default.",
          "inheritsLanguage": "This device currently inherits the custom {language} template until you save a device override."
        },
        "deviceList": {
          "title": "Device templates",
          "customCount": "{count} device override(s)",
          "usingInherited": "Using language/default templates"
        },
        "eventType": {
          "label": "Event type",
          "defaultDescription": "Template for this notification event."
        },
        "editor": "Template",
        "delivery": {
          "title": "Delivery behavior",
          "description": "Choose how this event is delivered. This controls silent, vibrate, sound, and volume override behavior, not the message text.",
          "useEventDefaultWithValue": "Use event default · {behavior}",
          "useInheritedWithValue": "Use inherited behavior · {behavior} from {source}",
          "fromSource": "{behavior} from {source}",
          "selected": "Selected: {behavior}",
          "effective": "Effective: {behavior}",
          "sourceLabel": "Source: {source}",
          "resolved": "Resolved delivery: {behavior} from {source}.",
          "preview": "Delivery: {behavior} from {source}.",
          "testResult": "Last test used {behavior} from {source}. Effective mode: {mode}. Volume override: {override}.",
          "guideTitle": "Delivery behavior guide",
          "guide": "Event default keeps RUBISE's recommended behavior for the selected notification type. Device default uses each target device's default Silent, Vibrate, or Sound mode. Severity options use that device's severity behavior table and may use volume override if the device allows it.",
          "modeSeverityInheritance": "For Alarm Triggered and Still-Triggered Reminder, Inherit uses the armed mode severity captured when the incident starts. An explicit Message Editor choice takes precedence; explicitly choosing Device default bypasses the mode severity.",
          "ruleSeverityUnavailable": "Rule severity is shown only for notification types that carry a rule or event severity, such as Sensor Alerts.",
          "recommendations": {
            "general": "Use event default unless this event needs a deliberate delivery override.",
            "alarm": "Recommended for alarm lifecycle events: Use device default mode, so alarm-related notifications follow each device's default notification mode.",
            "sos": "Recommended for SOS / Duress events: Emergency severity, unless a silent-duress policy intentionally keeps delivery quiet.",
            "sensorAlert": "Recommended for Sensor Alerts: Use rule severity, so each alert rule decides whether the notification is info, warning, critical, or emergency."
          },
          "options": {
            "inherit": "Use event default",
            "device_default": "Use device default mode",
            "info": "Info",
            "warning": "Warning",
            "critical": "Critical",
            "emergency": "Emergency",
            "rule_severity": "Use rule severity"
          },
          "behavior": {
            "inherit": "Inherited behavior",
            "device_default": "Device default mode",
            "info": "Info",
            "warning": "Warning",
            "critical": "Critical",
            "emergency": "Emergency",
            "rule_severity": "Rule severity"
          },
          "optionDescriptions": {
            "inherit": "Use RUBISE's default delivery behavior for this event type.",
            "device_default": "Use each target device's default notification mode. This is the normal alarm-lifecycle path.",
            "info": "Deliver as Info using each device's Info severity behavior.",
            "warning": "Deliver as Warning using each device's Warning severity behavior.",
            "critical": "Deliver as Critical using each device's Critical severity behavior.",
            "emergency": "Deliver as Emergency using each device's Emergency severity behavior.",
            "rule_severity": "Use the severity carried by the Sensor Alert rule or event context."
          },
          "receipts": {
            "title": "Companion receipt confirmation",
            "description": "Ask the Home Assistant Companion App to confirm that this notification reached the mobile device. Unsupported targets still show as accepted by Home Assistant only.",
            "inherit": "Use device and history settings",
            "request": "Request receipt confirmation",
            "disabled": "Do not request receipts"
          },
          "sources": {
            "runtime_override": "preview override",
            "device_override": "device override",
            "language_override": "language override",
            "event_default": "event default",
            "safe_fallback": "safe fallback"
          },
          "source": {
            "runtime_override": "Preview override",
            "device_override": "Device override",
            "language_override": "Language override",
            "event_default": "Event default",
            "rule_severity": "Sensor Alert rule",
            "safe_fallback": "Safe fallback",
            "invalid_fallback": "Invalid fallback",
            "languageOverrideNamed": "{language} language override",
            "deviceOverrideNamed": "{device} device override"
          }
        },
        "titleField": "Title",
        "messageField": "Message",
        "titleTemplate": {
          "label": "Title template"
        },
        "bodyTemplate": {
          "label": "Message template"
        },
        "subtitleField": "Subtitle",
        "imageField": "Notification image",
        "imageHelp": "Optional Home Assistant path beginning with /api/ or /local/. RUBISE downloads one image directly with the signed-in account; redirects, unsupported types, and files over 2 MB are rejected.",
        "imagePreview": "Image: {path}",
        "advancedActions": "Optional action labels",
        "primaryAction": "Primary action label",
        "secondaryAction": "Secondary action label",
        "actionLabels": {
          "acknowledge": "Acknowledge",
          "arm": "Arm",
          "arm_now": "Arm now",
          "clear": "Clear",
          "clear_with_pin": "Clear with PIN",
          "disarm": "Disarm",
          "disarm_with_pin": "Disarm with PIN",
          "false_alarm": "False alarm",
          "false_alarm_with_pin": "False alarm (PIN)",
          "open": "Open action",
          "open_rubise": "Open RUBISE",
          "silence": "Silence action",
          "silence_siren": "Silence siren",
          "silence_siren_with_pin": "Silence siren (PIN)"
        },
        "actionLabelsHelp": "Action labels are saved for supported notification platforms. Leave blank to inherit defaults.",
        "placeholders": {
          "title": "Available placeholders",
          "description": "Click a placeholder to copy it. Only listed placeholders are allowed; unknown or unsafe placeholders are rejected during validation. Use translated label placeholders such as {mode_label}, {alarm_state_label}, and {severity_label} for recipient-friendly text.",
          "translatedLabels": "Translated labels",
          "translatedLabelsHelp": "Use these for alarm states, modes, severity, sensor types, sources, actions, results, and reasons in the selected notification language.",
          "namesAndIds": "Names and IDs",
          "namesAndIdsHelp": "Names and identifiers from the event, such as sensor, zone, user, incident, rule, or schedule details.",
          "timing": "Timing",
          "timingHelp": "Readable time placeholders such as {duration_text} and {remaining_text} are localized for the selected notification language.",
          "rawAdvanced": "Raw advanced values",
          "rawAdvancedHelp": "Raw placeholders can be useful for diagnostics or external automations, but may show stored ids such as armed_home.",
          "other": "Other placeholders",
          "otherHelp": "Additional safe values supported by this notification event."
        },
        "preview": {
          "title": "Preview",
          "action": "Preview message",
          "ok": "Preview OK",
          "invalid": "Invalid template"
        },
        "defaultPreview": "Language default",
        "customPreview": "Custom preview",
        "inheritedPreview": "Inherited fallback",
        "devicePreview": "Device custom preview",
        "resetEvent": "Reset event",
        "resetLanguage": "Reset language",
        "resetDevice": "Reset device",
        "resetAll": "Reset all templates",
        "sendTest": "Send test",
        "testTarget": "Test target",
        "selectTarget": "Choose a device or group",
        "testHelp": "Sends a test notification with sample event data. Routing and severity behavior stay unchanged.",
        "testSent": "Test notification sent.",
        "saved": "Notification template saved.",
        "importExport": "Import / Export",
        "importExportHelp": "Export only custom overrides. Imports are validated before they replace current overrides.",
        "exportTemplates": "Export templates",
        "importTemplates": "Import templates",
        "importJson": "Template JSON",
        "importInvalidJson": "Template import must be valid JSON.",
        "loadFailed": "Failed to load notification templates.",
        "updateFailed": "Failed to update notification templates.",
        "resetFailed": "Failed to reset notification templates.",
        "exportFailed": "Template export failed.",
        "importFailed": "Template import failed.",
        "importSucceeded": "Template import completed.",
        "futureReady": "This event type is available for templates but may not be emitted by the current pipeline yet.",
        "emergencyWarning": "SOS, Duress, and alarm-triggered messages are emergency messages. Keep them clear and recognizable.",
        "fallbackChain": "Device override -> language override -> language default -> English default -> emergency fallback",
        "statusHelp": "The selected template follows the fallback chain automatically. Invalid custom text is ignored at delivery time.",
        "resetOptions": "Reset options",
        "resetOptionsHelp": "Reset actions remove custom overrides only. Built-in defaults and audit-safe fallback behavior stay available.",
        "actions": {
          "save": "Save override",
          "reset": "Reset to default",
          "test": "Send test notification",
          "import": "Import templates",
          "export": "Export templates",
          "saveLanguageOverride": "Save language override",
          "saveDeviceOverride": "Save device override",
          "resetThisEvent": "Reset this event",
          "resetSelectedLanguage": "Reset selected language",
          "resetSelectedDevice": "Reset selected device",
          "resetAllCustomTemplates": "Reset all custom templates"
        },
        "status": {
          "usingDefault": "Using default",
          "unsavedChanges": "Unsaved changes",
          "languageOverride": "Custom language override active",
          "deviceOverride": "Custom device override active",
          "deviceAndLanguageOverride": "Device override active; language override also exists",
          "inheritsLanguageOverride": "Inheriting language override",
          "invalidIgnored": "Invalid override ignored",
          "languageOverrideActive": "Custom language override active",
          "deviceOverrideActive": "Custom device override active",
          "languageOverrideAvailable": "Language override available"
        },
        "errors": {
          "unknownPlaceholder": "Unknown placeholder",
          "noDevices": "No notification devices configured yet. Add a notification device before creating device-specific message overrides.",
          "saveFailed": "Save failed",
          "previewFailed": "Preview failed"
        },
        "confirmReset": {
          "title": "Reset notification template?",
          "body": "Reset this override to the inherited default? Delivery will continue using the fallback chain.",
          "allBody": "Reset all custom notification templates? Built-in language defaults are kept."
        },
        "fallbackOrder": {
          "title": "Fallback order",
          "view": "View fallback order",
          "deviceOverride": "Device override",
          "languageOverride": "Language override",
          "languageDefault": "Language default",
          "englishDefault": "English default",
          "emergencyFallback": "Emergency fallback"
        },
        "fallback": {
          "custom": "Using custom template",
          "languageDefault": "Using language default",
          "englishDefault": "Using English default",
          "hardcoded": "Using emergency fallback"
        },
        "warnings": {
          "title": "Template warning",
          "saveAnyway": "Save anyway",
          "ignoreForTemplate": "Ignore for this template",
          "insertPlaceholder": "Insert {placeholder}",
          "missingPlaceholder": {
            "title": "Recommended placeholder missing: {placeholder}",
            "description": "This placeholder inserts RUBISE's translated alarm state or event value, such as Triggered, Armed home, or Disarmed. It can help recipients understand what caused the notification, but you may omit it if your custom wording is clearer."
          },
          "emergencyClarity": {
            "title": "Emergency clarity warning",
            "description": "This notification is used for SOS, duress, panic, or emergency situations. Make the emergency type clear to the recipient. You can use {incident_type}, {source}, {time}, or your own clear wording in this language."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} shows the stored value, not translated text",
            "description": "This inserts the internal value, such as armed_home. Use {replacement} when recipients should see wording in their notification language."
          }
        },
        "stateLabels": {
          "title": "State labels",
          "description": "{alarm_state_label}, {mode_label}, and {severity_label} use RUBISE's translated labels for the selected notification language. Raw placeholders like {mode} remain available for advanced or diagnostic templates.",
          "triggered": "Triggered",
          "armedHome": "Armed home",
          "armedAway": "Armed away",
          "disarmed": "Disarmed",
          "pending": "Pending",
          "sosTriggered": "SOS / Duress triggered",
          "sosCleared": "SOS / Duress cleared"
        },
        "unsaved": {
          "title": "Unsaved template changes",
          "body": "You have unsaved template changes. Save them, discard them, or cancel to keep editing.",
          "save": "Save",
          "discard": "Discard",
          "cancel": "Cancel"
        },
        "validation": {
          "errorTitle": "Template error",
          "empty_required": "This field is required for this emergency event",
          "unsupported_syntax": "Only simple {name} placeholders are supported. Parentheses, brackets, | and ; are not allowed.",
          "invalid_media_path": "Use a safe Home Assistant /api/ or /local/ image path",
          "media_placeholders_not_supported": "Image paths cannot contain placeholders",
          "unknown_placeholder": "Unknown placeholder",
          "sensitive_placeholder": "Sensitive placeholders are not allowed",
          "too_long": "Text is too long",
          "missing_recommended_placeholder": "Recommended placeholder missing",
          "critical_terms_missing": "Emergency templates must clearly mention the emergency type",
          "target_required": "Choose a test target",
          "save_failed": "Save failed",
          "preview_failed": "Preview failed",
          "test_failed": "Test failed",
          "invalid": "Invalid template",
          "raw_duration_seconds": "This uses raw seconds. Use {duration_text} or {remaining_text} for a more natural notification.",
          "raw_enum_placeholder": "This placeholder inserts an internal value. Use the matching *_label placeholder for translated notification text."
        },
        "testFailed": "The test notification could not be sent.",
        "rubise": {
          "deviceDeliveryNote": "This phone uses the RUBISE app. Your title, text and button labels are shown as written. Severity only chooses between critical and emergency; sound, vibration and volume override apply to Companion app phones only.",
          "companionBehavior": "Follows the chosen behavior: sound, vibration, notification channel, and volume override where the device allows it.",
          "appBehavior": "Shows your title, text and buttons. Alarm, SOS and duress alerts always use the alarm channel, severity chooses critical or emergency, and duress stays silent. The phone's own notification settings can make alerts quieter.",
          "lengthHint": "Over cloud delivery, RUBISE app phones show up to 128 bytes of title and 512 bytes of text.",
          "actionLengthHint": "Over cloud delivery, RUBISE app phones show up to 40 characters per button label.",
          "titleCut": "This title is longer than 128 bytes and will be shortened over cloud delivery.",
          "bodyCut": "This text is longer than 512 bytes and will be shortened over cloud delivery.",
          "speechNote": "Spoken alerts that must not say names use your text only when it has no person, sensor or zone placeholders. Otherwise they use the standard wording.",
          "lockScreenNote": "If a phone hides alert details on the lock screen, the RUBISE app shows its generic text there instead of this message.",
          "previewTitle": "RUBISE app preview: {{device}}",
          "previewSeverity": "Shown as: {{severity}}",
          "severity": {
            "emergency": "Emergency (alarm channel)",
            "critical": "Critical (alarm channel)",
            "high": "High priority",
            "app_default": "App default"
          }
        },
        "textFallback": "Without a text of its own, this event uses your text for \"{{event}}\"."
      },
      "history": {
        "title": "History",
        "heading": "Notification History",
        "description": "Recent notification delivery attempts from RUBISE Home Alarm. Records are retained for up to 7 days and cleaned automatically.",
        "retention": "Retention",
        "retentionDays": "{days} day(s)",
        "retentionHelp": "Notification history is short-term delivery troubleshooting history, not permanent incident storage.",
        "storeMessagePreview": "Store notification message preview in history",
        "storeMessagePreviewWarning": "Message previews may contain alarm and household information. Keep this disabled unless you need delivery troubleshooting.",
        "receiptThreshold": "Receipt timeout (minutes)",
        "receiptThresholdHelp": "After this time, an accepted mobile notification with no Companion receipt is shown as no receipt observed. Allowed range: 5–60 minutes.",
        "retry": "Retry",
        "clearHistory": "Clear notification history",
        "clearHistoryConfirm": "Clear notification history? Alarm History, SOS history, incidents, and notification settings are unaffected.",
        "clearHistoryDone": "Notification history cleared.",
        "clearHistoryFailed": "Failed to clear notification history.",
        "settingsSaved": "Notification history settings saved.",
        "settingsFailed": "Failed to save notification history settings.",
        "last24Hours": "Last 24 hours",
        "last2Days": "Last 2 days",
        "last3Days": "Last 3 days",
        "last7Days": "Last 7 days",
        "customRange": "Custom range",
        "timeRange": "Time range",
        "destinationDevice": "Destination device",
        "destinationGroup": "Destination group",
        "result": "Result",
        "categoryFilter": "Category",
        "allDevices": "All devices",
        "allGroups": "All groups",
        "allResults": "All results",
        "allCategories": "All categories",
        "clearFilters": "Clear filters",
        "loadMore": "Load more",
        "noRecords": "No notification attempts in this time range. Send a test notification or wait for the next RUBISE event.",
        "noMatches": "No notifications match these filters.",
        "historyUnavailable": "Notification history is temporarily unavailable. RUBISE can still send notifications normally.",
        "unknownDestination": "Unknown destination",
        "viaGroup": "via {group}",
        "sentAt": "Sent to Home Assistant at {time}",
        "acceptedAt": "Home Assistant accepted at {time}",
        "notSent": "Not sent",
        "notAccepted": "Not accepted yet",
        "receiptUntil": "waiting until {time}",
        "viewDetails": "View",
        "directDevice": "Direct device",
        "defaultSeverity": "Device default",
        "detailTitle": "Notification {status}",
        "messagePreview": "Message preview",
        "column": {
          "time": "Time",
          "result": "Result",
          "destination": "Destination",
          "reason": "Reason",
          "category": "Category",
          "delivery": "Delivery",
          "details": "Details"
        },
        "status": {
          "accepted": "Accepted",
          "failed": "Failed",
          "skipped": "Skipped",
          "pending": "Pending",
          "interrupted": "Interrupted"
        },
        "resultHelp": {
          "accepted": "Home Assistant accepted the notification service request.",
          "failed": "RUBISE could not submit the notification request successfully.",
          "skipped": "RUBISE intentionally did not submit this notification.",
          "pending": "The notification request has not reached a final outcome yet.",
          "interrupted": "RUBISE restarted or reloaded before the final outcome was known."
        },
        "category": {
          "alarm_lifecycle": "Alarm lifecycle",
          "actionable_alarm": "Actionable alarm",
          "sos_duress": "SOS / Duress",
          "sensor_alerts": "Sensor Alerts",
          "temporary_access": "Temporary access",
          "phone_departure": "Phone departure arming",
          "system": "System",
          "test": "Test"
        },
        "detail": {
          "result": "Result",
          "time": "Time",
          "sendAttemptedAt": "Send attempt",
          "haAcceptedAt": "Home Assistant accepted",
          "deviceDelivery": "Device delivery confirmation",
          "receipt": "Companion receipt",
          "interaction": "Interaction",
          "destination": "Destination",
          "originalRoute": "Original route",
          "category": "Category",
          "reason": "Reason",
          "severity": "Severity",
          "deliveryBehavior": "Delivery behavior",
          "alarmMode": "Armed mode snapshot",
          "modeNotificationSeverity": "Mode notification severity",
          "requestedDeliveryBehavior": "Requested delivery behavior",
          "effectiveDeliveryBehavior": "Effective delivery behavior",
          "effectiveNotificationMode": "Effective device mode",
          "deliveryResolutionSource": "Resolved from",
          "messageEditorScope": "Message Editor scope",
          "language": "Language",
          "actionable": "Actionable",
          "availableActions": "Available actions",
          "authorizationMethod": "Authorization method",
          "authorizationResult": "Authorization result",
          "authorizationReason": "Authorization reason",
          "assignedUser": "Assigned user",
          "sourceEvent": "Source event",
          "failureReason": "Failure reason",
          "messagePreview": "Message preview"
        },
        "authorizationMethods": {
          "secure_device": "Secure device approval",
          "rubise_pin": "RUBISE PIN",
          "trusted_device": "Explicitly trusted device"
        },
        "authorizationResults": {
          "accepted": "Accepted",
          "rejected": "Rejected"
        },
        "deviceDelivery": {
          "not_available": "No device delivery receipt is available for this target. Home Assistant accepted the request, but RUBISE cannot prove the phone displayed it.",
          "not_confirmed": "Not confirmed by the device.",
          "confirmed": "Confirmed by the device.",
          "failed": "Device delivery failed."
        },
        "receiptState": {
          "not_requested": "Receipt not requested.",
          "awaiting_receipt": "Awaiting Companion receipt.",
          "receipt_confirmed": "Companion receipt confirmed.",
          "receipt_confirmed_late": "Companion receipt confirmed after the timeout.",
          "receipt_event_unmatched": "Companion receipt event seen but not matched.",
          "no_receipt_observed": "No Companion receipt observed.",
          "unsupported": "Receipt tracking is not supported for this target."
        },
        "receiptMatch": {
          "device_alias": "matched device",
          "no_device_id": "matched without device id",
          "token_only": "matched by receipt token",
          "fallback_correlation": "matched by notification metadata",
          "fallback_content": "matched by notification content",
          "fallback_message": "matched by notification message"
        },
        "receiptDiagnosticsTitle": "Recent Companion receipt event could not be matched.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "The phone emitted a receipt event, but RUBISE could not match it to one notification record.",
          "unmatched_cleared_event": "The phone emitted a cleared event, but RUBISE could not match it to one notification record.",
          "ambiguous_tokenless_receipt": "The receipt event did not include a delivery token and matched more than one pending notification.",
          "receipt_not_requested": "The event matched a notification that was not requesting a Companion receipt."
        },
        "interactionState": {
          "none": "No notification action used.",
          "action_used": "Notification action used.",
          "notification_cleared": "Notification cleared."
        },
        "deliveryBehavior": {
          "device_default": "Device default",
          "info": "Info",
          "warning": "Warning",
          "critical": "Critical",
          "emergency": "Emergency",
          "rule_severity": "Rule severity"
        },
        "notificationMode": {
          "silent": "Silent",
          "vibrate": "Vibrate",
          "sound": "Sound"
        },
        "resolutionSource": {
          "message_editor_device": "Message Editor device override",
          "message_editor_language": "Message Editor language override",
          "message_editor_event": "Message Editor event override",
          "message_editor_device_default": "Explicit Message Editor device default",
          "message_editor_rule_severity": "Message Editor rule severity",
          "arm_mode": "Armed mode incident snapshot",
          "arm_mode_device_default": "Armed mode device-default policy",
          "device_default": "Notification device default",
          "fallback_device_default": "Safe device-default fallback"
        },
        "messageEditorScope": {
          "device": "Device",
          "language": "Language",
          "event": "Event"
        },
        "reason": {
          "alarmTriggered": "Alarm triggered by {sensor_name}",
          "entryDelay": "Entry delay started for {sensor_name}",
          "stillTriggeredActivity": "Alarm has been triggered for {minutes} minute(s)",
          "alarmEscalation": "Alarm escalation for unresolved triggered alarm",
          "sos": "SOS / Duress incident notification",
          "sensorAlert": "Sensor Alert rule {rule_name}",
          "temporaryAccess": "Temporary access notification for {user_name}",
          "locationAutoArm": "Phone departure arming notification for {profile_name}",
          "test": "Test notification",
          "system": "System notification"
        }
      },
      "enableNotifications": "Enable notifications",
      "enableNotificationsHelp": "Allows RUBISE Home Alarm to send notifications to configured targets.",
      "noTargets": "No notification targets are configured.",
      "targets": {
        "rubiseApp": "RUBISE App",
        "assignedUser": "Assigned to {{user}}",
        "status": {
          "ready": "Ready",
          "disabled": "Disabled",
          "needs_attention": "Needs attention"
        },
        "companionApp": "Companion App"
      },
      "silent": "Silent",
      "vibrate": "Vibrate",
      "sound": "Sound",
      "sameAsNotificationMode": "Same as notification mode",
      "customEventMeta": "Custom event: {{event}}",
      "compatibility": {
        "addTarget": "Add notification target",
        "addEventOutput": "Add Event Output",
        "targetType": "Target type",
        "targetTypes": {
          "mobileApp": "Mobile App",
          "html5Push": "Browser Push (HTML5)",
          "notifyEntity": "Notify entity",
          "legacyNotifyService": "Legacy notify service",
          "eventOutput": "Event Output",
          "generic": "Notification target"
        },
        "payloadProfile": "Payload profile",
        "outputMode": "Output mode",
        "payloadPreset": "Payload preset",
        "capabilityCount": "{{count}} capabilities",
        "capabilitiesTitle": "Transport capabilities",
        "capabilitiesHelp": "Settings are limited to features this target can represent. Unsupported mobile sound, critical-volume, and action controls are not applied.",
        "eventOutputSummary": "Fires a privacy-safe Home Assistant event in {{mode}} mode using the {{preset}} payload preset.",
        "eventOutputPrivacy": "Event Outputs expose a bounded, privacy-safe envelope. They never include PINs, action tokens, credentials, or raw notification service configuration.",
        "capabilityCount_one": "{{count}} capability"
      },
      "notificationLanguage": "Notification language",
      "delivery": "Delivery",
      "deliveryHelp": "This target sends custom events instead of mobile notifications.",
      "notificationMode": "Notification mode",
      "notificationModeHelp": "Controls how this device receives notifications.",
      "escalation": "Escalation",
      "escalationHelp": "Repeat notifications while the alarm remains active.",
      "repeatInterval": "Repeat interval (seconds)",
      "maxRepeats": "Maximum repeats",
      "maxRepeatsHelp": "0 = repeat until the alarm is no longer active.",
      "escalationOverride": "Escalation mode",
      "virtualAllHelp": "Virtual group containing every enabled notification device.",
      "builtInGroupHelp": "Built-in group managed by RUBISE Home Alarm.",
      "customGroupHelp": "Custom notification target group.",
      "noDevices": "No devices.",
      "noEnabledDevices": "No enabled devices.",
      "customGroups": "Custom groups",
      "customGroupsHelp": "Create reusable notification groups for rules.",
      "addGroup": "Add group",
      "editGroup": "Edit group",
      "addNotificationGroup": "Add notification group",
      "groupName": "Group name",
      "groupNameRequired": "Group name is required.",
      "internalKey": "Internal key",
      "builtInFixedKey": "This built-in group uses a fixed key.",
      "members": "Members",
      "noTargetsConfigured": "No targets configured.",
      "nobody": "Nobody",
      "ruleHelp": "Choose which groups or devices receive each event type.",
      "disabled": "disabled",
      "enabled": "enabled",
      "notifyGroups": "Notify groups",
      "individualDevices": "Individual devices",
      "stillTriggeredReminder": "Still-triggered activity reminder",
      "stillTriggeredReminderHelp": "After the cooldown, send a reminder while the alarm remains triggered. Keep new-sensor activity required for activity-gated reminders, or turn it off for timer reminders.",
      "requireNewSensorEvent": "Require new sensor activity",
      "requireNewSensorEventHelp": "When enabled, reminders are sent only after new sensor activity occurs after the cooldown. Turn this off to send timer-based reminders while the alarm remains triggered.",
      "useWatchdogDelay": "Use trigger timeout as cooldown",
      "useWatchdogDelayHelp": "Use the armed mode trigger timeout as the activity reminder cooldown.",
      "customDelay": "Activity reminder cooldown (seconds)",
      "eventTypes": {
        "alarm_triggered": "Alarm triggered",
        "entry_delay_started": "Entry delay started",
        "alarm_armed": "Alarm armed",
        "alarm_disarmed": "Alarm disarmed",
        "failed_pin": "Failed PIN",
        "locked_out": "Account locked out",
        "sensor_anomaly": "Sensor anomaly",
        "sos_triggered": "SOS / duress",
        "alarm_still_triggered_reminder": "Alarm still triggered (reminder)",
        "sensor_offline": "Sensor offline",
        "sensor_battery_low": "Sensor battery low",
        "sensor_tamper": "Sensor tampered",
        "sensor_alert": "Sensor alerts",
        "armed_with_open_sensors": "Armed with open sensors"
      },
      "messageEvents": {
        "alarmTriggered": "Alarm triggered",
        "alarmTriggeredActionable": "Alarm triggered with actions",
        "alarmDisarmed": "Alarm disarmed",
        "alarmArmed": "Alarm armed",
        "alarmArmedHome": "Arm home",
        "alarmArmedAway": "Arm away",
        "alarmArmedNight": "Arm night",
        "alarmArmedVacation": "Arm vacation",
        "alarmArmedCustomBypass": "Arm custom bypass",
        "alarmPending": "Alarm pending",
        "entryDelay": "Entry delay",
        "entryDelayStarted": "Entry delay started",
        "entryDelayStartedActionable": "Entry delay started with actions",
        "exitDelay": "Exit delay",
        "invalidPin": "Invalid PIN",
        "failedPin": "Failed PIN",
        "pinLockout": "PIN lockout",
        "lockedOut": "System lockout",
        "sensorAlert": "Sensor alert",
        "zoneAlert": "Zone alert",
        "sosIncidentCreated": "SOS incident created",
        "sosIncidentCreatedActionable": "SOS incident created with actions",
        "sosIncidentCleared": "SOS incident cleared",
        "duressIncidentCreated": "Duress incident created",
        "duressIncidentCreatedActionable": "Duress incident created with actions",
        "duressIncidentCleared": "Duress incident cleared",
        "sosTriggered": "SOS / Duress triggered",
        "reminderAlarmActive": "Alarm still active reminder",
        "alarmStillTriggeredReminder": "Alarm still triggered reminder",
        "alarmStillTriggeredReminderActionable": "Alarm still triggered reminder with actions",
        "alarmStillActive": "Alarm still active",
        "alarmEscalation": "Alarm escalation",
        "sosStillActiveReminder": "SOS still active reminder",
        "sosStillActiveReminderActionable": "SOS still active reminder with actions",
        "duressStillActiveReminder": "Duress still active reminder",
        "duressStillActiveReminderActionable": "Duress still active reminder with actions",
        "sosEscalation": "SOS escalation",
        "duressEscalation": "Duress escalation",
        "reminderSensorOpen": "Sensor still open reminder",
        "sensorAnomaly": "Sensor anomaly",
        "sensorOffline": "Sensor offline",
        "sensorBatteryLow": "Sensor battery low",
        "sensorTamper": "Sensor tamper",
        "rfBridgeSensorEvent": "RF Bridge sensor event",
        "rfBridgeWarning": "RF Bridge warning",
        "esphomePanelCommandResult": "ESPHome panel command result",
        "vacationScheduleRun": "Vacation schedule run",
        "alarmSchedulerRun": "Alarm scheduler run",
        "actionScheduleRun": "Action schedule run",
        "phoneDepartureQuickArmPrompt": "Phone departure Quick Arm prompt",
        "smartArmConfirmation": "Smart Arm confirmation",
        "phoneDepartureArmSuccess": "Phone departure arm success",
        "phoneDepartureArmBlocked": "Phone departure arm blocked",
        "phoneDepartureArmFailed": "Phone departure arm failed",
        "phoneDepartureArmSkipped": "Phone departure arm skipped",
        "armRequestAlreadyArmed": "Arm request already armed",
        "notificationActionResult": "Notification action result",
        "alarmActionDisarmAccepted": "Alarm disarm accepted",
        "alarmActionDisarmRejected": "Alarm disarm rejected",
        "entryDelayActionDisarmAccepted": "Entry delay disarm accepted",
        "entryDelayActionDisarmRejected": "Entry delay disarm rejected",
        "sosActionClearAccepted": "SOS clear accepted",
        "sosActionClearRejected": "SOS clear rejected",
        "sosActionAcknowledgeAccepted": "SOS acknowledge accepted",
        "sosActionAcknowledgeRejected": "SOS acknowledge rejected",
        "notificationActionExpired": "Notification action expired",
        "notificationActionNoLongerApplies": "Notification action no longer applies",
        "alarmActionSilenceAccepted": "Siren silence accepted",
        "alarmActionSilenceRejected": "Siren silence rejected",
        "armedWithOpenSensors": "Armed with open sensors",
        "userAbsenceStarted": "Absence started",
        "userAbsenceEnded": "Absence ended",
        "tagUsed": "Tag used"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Sent when the alarm enters triggered state.",
        "alarm_triggered_actionable": "Sent when the alarm enters triggered state and actionable buttons are enabled.",
        "alarm_disarmed": "Sent when the alarm is disarmed.",
        "alarm_armed": "Sent when the alarm is armed.",
        "alarm_armed_home": "Sent when Home mode is armed.",
        "alarm_armed_away": "Sent when Away mode is armed.",
        "alarm_armed_night": "Sent when Night mode is armed.",
        "alarm_armed_vacation": "Sent when Vacation mode is armed.",
        "alarm_armed_custom_bypass": "Sent when Custom Bypass mode is armed.",
        "alarm_pending": "Sent during entry or exit delay.",
        "entry_delay": "Sent when entry delay starts.",
        "entry_delay_started": "Sent when a protected sensor starts entry delay before the alarm fully triggers.",
        "entry_delay_started_actionable": "Sent when entry delay starts and actionable buttons are enabled.",
        "exit_delay": "Sent when exit delay starts.",
        "invalid_pin": "Sent when an invalid PIN is entered.",
        "failed_pin": "Sent when a PIN attempt fails.",
        "pin_lockout": "Sent when PIN lockout is active.",
        "locked_out": "Sent when the system is locked out.",
        "sensor_alert": "Sent when a Sensor Alert rule fires.",
        "zone_alert": "Sent when a Zone Alert rule fires.",
        "sos_incident_created": "Sent when an SOS emergency incident is created.",
        "sos_incident_created_actionable": "Sent when an SOS emergency incident is created and actionable buttons are enabled.",
        "sos_incident_cleared": "Sent when an SOS incident is cleared.",
        "duress_incident_created": "Sent when a duress PIN or duress source is used.",
        "duress_incident_created_actionable": "Sent when a duress incident is created and actionable buttons are enabled.",
        "duress_incident_cleared": "Sent when a duress incident is cleared.",
        "sos_triggered": "Sent when SOS or duress is triggered.",
        "reminder_alarm_active": "Sent when the alarm is still active and reminders are enabled.",
        "alarm_still_triggered_reminder": "Sent when the alarm remains triggered and reminder notifications are enabled.",
        "alarm_still_triggered_reminder_actionable": "Sent when the alarm remains triggered and reminder notifications include action buttons.",
        "alarm_still_active": "Sent while the alarm remains active.",
        "alarm_escalation": "Sent when alarm escalation fires after the alarm remains triggered.",
        "sos_still_active_reminder": "Sent when an SOS incident remains active and reminder notifications are enabled.",
        "sos_still_active_reminder_actionable": "Sent when an SOS incident remains active and reminder notifications include action buttons.",
        "duress_still_active_reminder": "Sent when a duress incident remains active and reminder notifications are enabled.",
        "duress_still_active_reminder_actionable": "Sent when a duress incident remains active and reminder notifications include action buttons.",
        "sos_escalation": "Sent when SOS escalation fires after an incident remains active.",
        "duress_escalation": "Sent when duress escalation fires after a duress incident remains active.",
        "reminder_sensor_open": "Sent when a watched sensor remains open.",
        "sensor_anomaly": "Sent when RUBISE reports a sensor anomaly.",
        "sensor_offline": "Sent when an MQTT sensor reports offline or stops sending messages for longer than its supervision time.",
        "sensor_battery_low": "Sent when an MQTT sensor reports a low battery.",
        "sensor_tamper": "Sent when an MQTT sensor reports tampering.",
        "rf_bridge_sensor_event": "Sent for RF Bridge sensor activity notifications.",
        "rf_bridge_warning": "Sent for RF Bridge warning notifications.",
        "esphome_panel_command_result": "Sent when an ESPHome panel command reports a result.",
        "vacation_schedule_run": "Sent when a vacation schedule runs.",
        "alarm_scheduler_run": "Sent when an alarm schedule runs.",
        "action_schedule_run": "Sent when an action schedule runs.",
        "phone_departure_quick_arm_prompt": "Sent to the configured departure device when a profile asks for Quick Arm approval.",
        "smart_arm_confirmation": "Sent to phones that can arm when a Smart Arm trigger requires confirmation.",
        "phone_departure_arm_success": "Sent when a phone departure arm request succeeds.",
        "phone_departure_arm_blocked": "Sent when a phone departure arm request is blocked, such as when the alarm is already armed.",
        "phone_departure_arm_failed": "Sent when a phone departure arm request fails normal validation.",
        "phone_departure_arm_skipped": "Sent when a phone departure profile intentionally skips arming or prompting.",
        "arm_request_already_armed": "Sent when an arm request is rejected because the alarm is already armed.",
        "notification_action_result": "Sent after a notification action is accepted or rejected.",
        "alarm_action_disarm_accepted": "Sent to the acting device when notification disarm succeeds.",
        "alarm_action_disarm_rejected": "Sent to the acting device when notification disarm is rejected.",
        "entry_delay_action_disarm_accepted": "Sent to the acting device when entry-delay disarm succeeds.",
        "entry_delay_action_disarm_rejected": "Sent to the acting device when entry-delay disarm is rejected.",
        "sos_action_clear_accepted": "Sent to the acting device when SOS clear succeeds.",
        "sos_action_clear_rejected": "Sent to the acting device when SOS clear is rejected.",
        "sos_action_acknowledge_accepted": "Sent to the acting device when SOS acknowledge succeeds.",
        "sos_action_acknowledge_rejected": "Sent to the acting device when SOS acknowledge is rejected.",
        "notification_action_expired": "Sent when a no-PIN notification action has expired.",
        "notification_action_no_longer_applies": "Sent when a notification action no longer matches the current alarm or incident state.",
        "alarm_action_silence_accepted": "Sent to the acting device when silencing the siren from a notification succeeds.",
        "alarm_action_silence_rejected": "Sent to the acting device when silencing the siren from a notification fails.",
        "armed_with_open_sensors": "Sent when the alarm becomes armed while a door, window, or contact is still open.",
        "user_absence_started": "Sent to the absent person's own phones when their absence starts or its end time changes. The until-text placeholder reads \"until\" plus the end time, or \"until someone ends your absence\".",
        "user_absence_ended": "Sent to the person's own phones when their absence ends or expires.",
        "tag_used": "Sent to administrators when someone uses a tag that is set to tell them."
      },
      "actionable": {
        "title": "Actionable",
        "description": "Add optional mobile notification buttons for alarm and SOS/Duress events. Existing notifications stay unchanged while this is disabled.",
        "defaultOff": "Disabled by default. Enable this only for trusted mobile app devices. PIN-protected actions remain valid and are checked against the current alarm or SOS state when tapped.",
        "enable": "Enable actionable notifications",
        "enableHelp": "Allows RUBISE to attach secure action buttons to selected mobile notifications.",
        "secureDevice": {
          "title": "Protected action authorization",
          "description": "Choose the system-wide default for alarm actions. Device assignment, usage profile, capability, and per-action overrides are managed in Credential Manager.",
          "globalPolicy": "Global protected-action policy",
          "policies": {
            "rubise_pin": "RUBISE PIN",
            "secure_device": "Secure device approval",
            "secure_device_with_pin_fallback": "Secure device, with PIN fallback"
          },
          "policyHelp": {
            "rubise_pin": "Keep the existing inline RUBISE PIN workflow.",
            "secure_device": "Offer only a single-use secure approval button to ready assigned personal devices.",
            "secure_device_with_pin_fallback": "Prefer secure device approval; generate the existing PIN workflow when capability or readiness is unavailable."
          },
          "profiles": {
            "personal": "Personal",
            "shared_alarm_interface": "Alarm Panel",
            "notification_only": "Notification Only"
          },
          "unassigned": "Unassigned",
          "configured": "Secure approval configured",
          "notConfigured": "PIN or notification only",
          "openCredentialManager": "Manage device assignments",
          "sosUnchanged": "SOS acknowledgement and clear continue to use their existing PIN or explicitly trusted-device policy."
        },
        "openUri": "Open RUBISE URI",
        "openUriHelp": "URI used by the Open RUBISE action, for example /lovelace or a dashboard path.",
        "openRubise": "Show Open RUBISE action",
        "requireUnlock": "Require device unlock when supported",
        "expiration": "Maximum action age (seconds)",
        "expirationHelp": "Use 0 for no time limit, or 60 to 604800 seconds. The button remains single-use and works only while the same incident, alarm state, device assignment, and user permission still apply.",
        "display": {
          "title": "Actionable notification display",
          "description": "Controls how actionable alarm and SOS notifications appear on mobile devices. Replacement modes only affect the visible notification; they do not revoke older PIN-protected actions.",
          "mode": "Actionable notification display mode",
          "compatibility": "Compatibility mode",
          "compatibilityDescription": "Keep the current notification behavior. Best compatibility and the default for existing systems.",
          "replace_per_incident": "Replace per incident",
          "replace_per_incidentDescription": "Use one visible actionable notification per alarm or SOS incident. Entry delay, triggered, reminder, and escalation updates replace the previous incident notification on supported mobile apps.",
          "clear_then_replace": "Clear then replace",
          "clear_then_replaceDescription": "Clear the previous visible incident notification before sending the updated one. Use only if Replace per incident is not reliable on your Android device.",
          "warning": "This only affects notification presentation. PIN-protected actions from older notifications still require a valid PIN and are evaluated against the current alarm or SOS state."
        },
        "alarm": {
          "title": "Alarm triggered actions",
          "description": "Adds safe actions to alarm triggered notifications. Disarm always asks for a PIN and goes through the normal alarm pipeline.",
          "enable": "Enable alarm actions",
          "enableHelp": "Attach actions to alarm triggered notifications.",
          "disarmWithPin": "Show Disarm with PIN",
          "silenceSiren": "Silence siren (the alarm stays triggered; every RUBISE panel goes quiet and automations get an event)",
          "falseAlarm": "Mark false alarm (disarms and records the incident as a false alarm)",
          "reminderActions": "Show actions on alarm reminders",
          "pinSafety": "Disarm from a notification never bypasses PIN validation or lockout. PIN-protected actions remain usable from older notifications, but they always run against the current alarm state."
        },
        "entryDelay": {
          "title": "Entry delay actions",
          "description": "Adds safe actions to pre-alarm entry-delay warnings. These are sent before the alarm fully triggers.",
          "enable": "Enable entry delay actions",
          "enableHelp": "Attach actions to entry-delay warning notifications.",
          "disarmWithPin": "Show Disarm with PIN",
          "pinSafety": "Entry-delay disarm always asks for a PIN and uses the normal alarm pipeline. Older PIN actions are accepted only when the current state and PIN validation allow them."
        },
        "sos": {
          "title": "SOS / Duress actions",
          "description": "Adds acknowledge, clear, and open actions to SOS/Duress notifications. Clear remains protected by the configured policy.",
          "enable": "Enable SOS / Duress actions",
          "enableHelp": "Attach actions to SOS/Duress incident notifications.",
          "acknowledge": "Show Acknowledge action",
          "acknowledgePolicy": "Acknowledge policy",
          "acknowledgePolicyHelp": "Choose whether acknowledging from a notification needs an admin PIN.",
          "clear": "Show Clear action",
          "clearPolicy": "Clear policy",
          "clearPolicyHelp": "Choose how a notification is allowed to clear an active incident.",
          "trustedDevices": "Trusted clear devices",
          "trustedDevicesHelp": "Only selected mobile devices can clear without an admin PIN. Use this sparingly.",
          "noMobileDevices": "No mobile app notification devices are configured.",
          "reminderActions": "Show actions on SOS / Duress reminders",
          "safety": "Silent duress stays calm on normal surfaces. Admin-PIN SOS actions remain durable and apply to the current incident; trusted no-PIN actions stay scoped to their original incident."
        },
        "confirmations": {
          "title": "Action result confirmations",
          "description": "After a notification action is processed, RUBISE can send a best-effort confirmation back to the device that tapped it.",
          "enable": "Enable action result confirmations",
          "enableHelp": "Confirmations are sent only to the acting device and never include submitted PIN text.",
          "accepted": "Send accepted confirmations",
          "rejected": "Send rejected confirmations",
          "expired": "Send expired or no-longer-applies confirmations",
          "silentDuressStyle": "Silent duress confirmation style",
          "silentDuressStyleHelp": "Choose how much detail to send when a silent duress action succeeds.",
          "bestEffort": "Confirmation delivery is best-effort. It never undoes a completed action if the confirmation notification fails.",
          "styles": {
            "none": "No confirmation",
            "generic": "Generic confirmation",
            "full": "Full emergency detail"
          }
        },
        "policies": {
          "no_pin": "No PIN",
          "admin_pin": "Admin PIN required",
          "trusted_device_no_pin": "Trusted device, no PIN",
          "disabled": "Disabled"
        }
      },
      "groups": {
        "builtin": {
          "all": "All devices",
          "securityAdmin": "Security Admin"
        }
      },
      "notifyGroupsLabel": "Notify groups",
      "modes": {
        "silent": "Silent",
        "vibrate": "Vibrate",
        "sound": "Sound"
      },
      "enumLabels": {
        "results": {
          "ok": "OK",
          "success": "Success",
          "failure": "Failure",
          "failed": "Failed",
          "error": "Error",
          "accepted": "Accepted",
          "rejected": "Rejected",
          "expired": "Expired",
          "cancelled": "Cancelled",
          "canceled": "Canceled",
          "no_longer_applies": "No longer applies"
        },
        "reasons": {
          "invalid_pin": "Invalid PIN",
          "pin_required": "PIN required",
          "code_required": "Code required",
          "locked_out": "Locked out",
          "lockout": "Locked out",
          "permission_denied": "Permission denied",
          "not_allowed": "Not allowed",
          "already_disarmed": "Already disarmed",
          "already_armed": "Already armed",
          "backend_error": "Backend error",
          "ha_unavailable": "Home Assistant unavailable",
          "open_sensors": "Open sensors",
          "location_fix_unconfirmed": "Location could not be confirmed"
        },
        "sources": {
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant entity",
          "manual": "Manual",
          "keypad": "Keypad",
          "smart_card": "Smart Alarm Card",
          "card_gesture": "Card gesture",
          "esphome": "ESPHome",
          "esphome_panel": "ESPHome panel",
          "pin": "PIN",
          "service": "Service",
          "test": "Test",
          "manual_test": "Config panel test"
        },
        "incident_types": {
          "sos": "SOS",
          "duress": "Duress",
          "emergency": "Emergency",
          "sos_incident": "SOS incident",
          "duress_incident": "Duress incident",
          "alarm_notification": "Alarm notification"
        }
      }
    },
    "mqtt": {
      "title": "MQTT Bridge",
      "description": "Bridge RUBISE Home Alarm state, events, commands, and optional sensor events through Home Assistant MQTT.",
      "general": {
        "enable": "Enable MQTT bridge",
        "status": "MQTT status",
        "baseTopic": "Base topic",
        "baseTopicHelp": "Used as the default topic prefix. Existing custom topics are not overwritten.",
        "qos": "QoS",
        "qosHelp": "MQTT quality of service: 0, 1, or 2."
      },
      "publishing": {
        "title": "Publishing",
        "availability": "Publish availability",
        "availabilityTopic": "Availability topic",
        "state": "Publish state",
        "stateTopic": "State topic",
        "status": "Publish rich status",
        "statusTopic": "Status topic",
        "events": "Publish events",
        "eventTopic": "Event topic",
        "sensorActivity": "Publish sensor activity",
        "sensorActivityHelp": "Publishes normalized sensor activity only when enabled.",
        "retainState": "Retain state",
        "retainStateHelp": "Keeps the latest simple alarm state for new subscribers.",
        "retainStatus": "Retain status",
        "retainStatusHelp": "Keeps the latest rich status JSON for new subscribers.",
        "retainEvents": "Retain events"
      },
      "commands": {
        "title": "Commands",
        "enable": "Enable command topic",
        "enableHelp": "Allows MQTT payloads to request arm/disarm/status actions through existing PIN validation.",
        "commandTopic": "Command topic",
        "requireCode": "Require PIN for commands",
        "requireCodeHelp": "Recommended. PINs are never logged or published.",
        "allowArmWithoutCode": "Allow arm without PIN",
        "allowArmWithoutCodeHelp": "Only applies when PIN requirement is disabled.",
        "allowDisarmWithoutCode": "Allow disarm without PIN",
        "allowDisarmWithoutCodeHelp": "Strongly discouraged unless your broker and network are fully trusted.",
        "publishResults": "Publish command results",
        "publishResultsHelp": "Publishes accepted/denied results without exposing PIN values.",
        "commandResultTopic": "Command result topic",
        "allowedSources": "Allowed sources",
        "allowedSourcesHelp": "Comma-separated source names. Leave empty to allow any source."
      },
      "sensors": {
        "title": "MQTT Sensors",
        "enableGeneric": "Enable generic sensor event topic",
        "enableGenericHelp": "Accepts normalized JSON sensor events on the configured topic.",
        "sensorEventTopic": "Sensor event topic",
        "allowUnknown": "Allow unknown sensors",
        "allowUnknownHelp": "Unknown MQTT sensors can log activity only when this is enabled or auto-promotion is enabled.",
        "autoPromote": "Auto-promote unknown sensors",
        "autoPromoteHelp": "Creates Sensor Manager records for new MQTT sensor IDs.",
        "ignoreRetained": "Ignore retained sensor events",
        "ignoreRetainedHelp": "Recommended. Retained MQTT sensor messages should usually not trigger alarms.",
        "enableBindings": "Enable MQTT sensor bindings",
        "enableBindingsHelp": "Subscribe to Sensor Manager MQTT state-topic bindings for managed sensors."
      },
      "tagReaders": {
        "help": "MQTT Tag Readers accept scans from configured MQTT topics. A reader identifies a user first; any alarm action still uses the normal RUBISE alarm pipeline.",
        "safety": "Unknown readers and unknown credentials are ignored. Retained MQTT scan messages are rejected and do not count as failed PIN attempts.",
        "saved": "MQTT tag reader saved.",
        "deleted": "MQTT tag reader deleted.",
        "saveFailed": "Failed to save MQTT tag reader.",
        "deleteFailed": "Failed to delete MQTT tag reader.",
        "noTopic": "No topic configured",
        "lastScan": "Last scan: {{time}}",
        "defaultName": "MQTT tag reader",
        "readerIdentity": "Reader identity",
        "scanFormat": "Incoming scan format",
        "authenticationBehavior": "Authentication behavior",
        "safetyTiming": "Safety and timing",
        "name": "Reader name",
        "nameHelp": "Friendly name shown in RUBISE Home Alarm.",
        "topic": "MQTT topic",
        "topicHelp": "Exact topic this reader publishes tag scans to.",
        "payloadFormat": "Payload format",
        "payloadFormatHelp": "Choose whether the reader sends the credential as plain text or inside a JSON payload. Plain text uses the entire payload as the credential value.",
        "payloadFormats": {
          "plain": "Plain text",
          "json": "JSON"
        },
        "jsonPath": "JSON path",
        "jsonPathHelp": "The JSON field containing the scanned tag or UID.",
        "format": "Credential format",
        "formatHelp": "How RUBISE should interpret the credential value from this reader.",
        "formats": {
          "mqttUid": "MQTT UID",
          "nfcUid": "NFC UID",
          "rfidUid": "RFID UID",
          "externalUid": "External UID"
        },
        "normalization": {
          "label": "UID normalization",
          "raw": "Raw",
          "upperHex": "Uppercase hex",
          "lower": "Lowercase text",
          "stripSeparators": "Strip separators",
          "help": "Normalize scanned credential values before matching known aliases."
        },
        "operationMode": "Reader mode",
        "modes": {
          "authenticatePending": "Authenticate pending action",
          "identityOnly": "Identify only",
          "directAction": "Direct action"
        },
        "pendingActionHelp": "A successful scan authorizes one permitted Smart Alarm Card action for 30 seconds. Managed panels may also present an action first and then request the scan.",
        "identityOnlyHelp": "Scans identify a known credential but do not change alarm state.",
        "directActionHelp": "Scans can request the selected action through the normal alarm pipeline.",
        "authenticationPolicy": "Authentication policy",
        "authenticationPolicyHelp": "Choose whether a tag alone is enough or whether this reader also requires a PIN.",
        "authPolicies": {
          "tagOnly": "Tag only",
          "tagThenPin": "Tag then PIN"
        },
        "directAction": "Direct action",
        "modeReview": "This reader was set to “{{chosen}}” here earlier, but it still works as “{{current}}”. Which one do you want?",
        "useMode": "Use: {{mode}}",
        "trustLimit": "Reader trust is too low for this mode. Scans are refused or only identify the person.",
        "directActionSelectHelp": "Action to request when this reader is in Direct action mode.",
        "directActions": {
          "none": "No direct action",
          "armHome": "Arm home",
          "armAway": "Arm away",
          "armNight": "Arm night",
          "disarm": "Disarm"
        },
        "cooldown": "Scan cooldown seconds",
        "cooldownHelp": "Ignore repeated scans of the same credential from this reader for this time.",
        "trust": {
          "trusted": "Trusted",
          "untrusted": "Untrusted",
          "enrollmentOnly": "Enrollment only"
        },
        "deleteReader": "Delete reader",
        "empty": "No MQTT tag readers configured yet.",
        "add": "Add MQTT tag reader",
        "subscriptionCount": "{{count}} tag reader subscription(s)"
      },
      "diagnostics": {
        "title": "MQTT Diagnostics",
        "description": "Inspect bridge health, subscriptions, received payload bytes, binding decisions, and the sensor pipeline without changing alarm state.",
        "bridgeHealth": "Bridge health",
        "bridge": "MQTT bridge",
        "bridgeEnabled": "Bridge enabled",
        "haMqtt": "Home Assistant MQTT",
        "subscriptions": "All subscriptions",
        "bindingSubscriptions": "Sensor binding topics",
        "tagSubscriptions": "Tag Reader topics",
        "commandSubscription": "Command subscription",
        "lastMessage": "Last MQTT message",
        "activeBindings": "MQTT sensor bindings",
        "topic": "Topic",
        "expectedActive": "Expected active/open",
        "expectedInactive": "Expected inactive/closed",
        "lastResult": "Last result",
        "inspect": "Inspect",
        "listenNext": "Listen nearby",
        "testPayload": "Test payload",
        "openSensor": "Open Sensors",
        "noBindings": "No MQTT state bindings are configured.",
        "liveInspector": "Live message inspector",
        "listening": "Listening",
        "notListening": "Not listening",
        "scope": "Listening scope",
        "scopeConfigured": "Configured binding traffic",
        "scopeBinding": "Selected binding and nearby topics",
        "scopeAllRubise": "All RUBISE base-topic traffic",
        "scopeTopic": "One topic",
        "binding": "Sensor binding",
        "duration": "Duration",
        "startListening": "Start listening",
        "stopListening": "Stop listening",
        "clear": "Clear diagnostics",
        "listeningUntil": "Temporary listener stops at {{time}}.",
        "noEvents": "No MQTT messages have been observed in this diagnostics buffer.",
        "dryRun": "Dry run",
        "simulateRetained": "Evaluate as a retained message",
        "evaluate": "Evaluate",
        "wouldAccept": "This payload would be accepted.",
        "wouldReject": "This payload would be rejected.",
        "noPublishNoAlarm": "This test does not publish MQTT, update the sensor, or affect the alarm.",
        "rawPayload": "Raw payload",
        "escapedPayload": "Escaped payload",
        "hexPreview": "Hex bytes",
        "payloadLength": "Payload length",
        "normalizedPayload": "Normalized payload",
        "expectedValues": "Expected values",
        "mappingResult": "Mapping result",
        "pipelineResult": "Sensor pipeline",
        "submittedToPipeline": "Submitted to the normal alarm sensor pipeline",
        "notSubmittedToPipeline": "Not submitted",
        "overviewHelp": "Inspect sensor binding subscriptions, recent mapping results, and safe payload diagnostics.",
        "openDiagnostics": "Open Diagnostics",
        "generatedCommands": "Copy-ready test commands",
        "windowsCmd": "Windows Command Prompt",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Windows Command Prompt does not remove single quotes. Use -m OPEN, not -m 'OPEN', or the apostrophes become part of the MQTT payload.",
        "retained": "retained",
        "notRetained": "not retained",
        "qos": "QoS",
        "durationMinutes": "{{count}} min",
        "bindingMatched": "Matched binding {{id}}",
        "noBindingMatched": "No binding matched this topic",
        "closestTopic": "Closest configured topic: {{topic}}",
        "sensitivePayloadHidden": "Sensitive payload hidden",
        "identicalRepeated": "{{count}} identical rejected messages observed; shown as one bounded diagnostic record.",
        "loadFailed": "Failed to load MQTT diagnostics.",
        "listenFailed": "Failed to start the MQTT diagnostics listener.",
        "stopFailed": "Failed to stop the MQTT diagnostics listener.",
        "evaluateFailed": "Failed to evaluate this MQTT payload.",
        "clearFailed": "Failed to clear MQTT diagnostics.",
        "health": {
          "healthy": "Healthy",
          "never_received": "Waiting for first message",
          "repeated_unmapped_payloads": "Payloads not mapped",
          "subscription_missing": "Not subscribed",
          "binding_conflict": "Topic conflict",
          "sensor_disabled": "Sensor disabled",
          "binding_disabled": "Binding disabled"
        },
        "results": {
          "observed": "Observed",
          "accepted": "Accepted",
          "rejected": "Rejected",
          "passed": "Passed",
          "failed": "Failed",
          "changed": "Changed",
          "unchanged": "Unchanged",
          "submitted": "Submitted",
          "presentation_only": "Presentation only",
          "not_reached": "Not reached",
          "not_run_dry_test": "Not run in dry test",
          "ignored": "Ignored",
          "absent": "Absent"
        },
        "reasons": {
          "invalid_payload": "The payload could not be decoded or parsed.",
          "payload_not_mapped": "The normalized value matches none of this binding's configured values.",
          "sensor_id_mismatch": "The shared-topic sensor ID belongs to another binding.",
          "retained_message_ignored": "The retained-message safety policy rejected this message.",
          "topic_not_matched": "The topic does not exactly match a configured binding.",
          "internal_error": "The sensor processing pipeline failed safely.",
          "state_field_absent": "The message has no state field (for example a battery-only update), so the sensor state is unchanged.",
          "duplicate_state": "The sensor repeated the state it already reported.",
          "retrigger_suppressed": "A repeat of the same event inside the repeat window.",
          "auto_clear": "The sensor returned to clear after its clear delay.",
          "retained_state_only": "A retained message set the current state without triggering."
        },
        "stages": {
          "message_received": "Message received",
          "binding_match": "Topic matched binding",
          "binding_enabled": "Binding enabled",
          "payload_decode": "UTF-8 decode",
          "retained_policy": "Retained-message policy",
          "payload_parse": "Payload parse",
          "sensor_id_match": "Shared-topic sensor ID",
          "normalization": "Normalization",
          "payload_mapping": "Payload mapping",
          "activity_coalescing": "Activity history coalescing",
          "sensor_pipeline": "Canonical sensor pipeline",
          "payload_size": "Payload size",
          "state_field": "State field"
        }
      },
      "discovery": {
        "title": "Discovery / Advanced",
        "enable": "Enable MQTT discovery",
        "enableHelp": "Publish optional MQTT discovery configs for external consumers or secondary Home Assistant instances.",
        "prefix": "Discovery prefix",
        "publishAlarmPanel": "Publish alarm control panel discovery",
        "publishBinarySensors": "Publish known sensor binary discovery",
        "managedSensorSources": "Managed sensor sources",
        "managedSensorSourcesHelp": "MQTT Discovery exposes RUBISE Home Alarm managed sensors, including RF Bridge, MQTT, ESPHome, HA entity-bound, and manually added sensors.",
        "sourceMqtt": "MQTT sensors",
        "sourceRfBridge": "RF Bridge sensors",
        "sourceEsphome": "ESPHome sensors",
        "sourceHaEntity": "HA entity-bound sensors",
        "sourceManual": "Custom / manual sensors",
        "publishSensorActivity": "Publish per-sensor state topics",
        "publishSensorActivityHelp": "Needed for MQTT discovery binary sensors to receive ON/OFF state updates.",
        "retainDiscovery": "Retain discovery configs",
        "retainDiscoveryHelp": "Recommended so external consumers keep their discovery configuration across reconnects.",
        "warning": "MQTT Discovery is intended for external MQTT consumers or secondary Home Assistant instances. It may create duplicate entities if enabled in the same Home Assistant instance.",
        "alarmPanelUnavailable": "Alarm discovery is unavailable while command handling still requires secure PIN-aware behavior. It only becomes safe when MQTT commands are enabled and both arm/disarm are explicitly allowed without PINs.",
        "statusWarning": "Discovery warning: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "Alarm panel discovery was skipped ({{value}}).",
          "binary_sensor_state_topics_disabled": "Sensor discovery is on but per-sensor state topics are off, so discovered sensors will not update.",
          "skipped_rf_bridge_duplicates": "RF Bridge sensors skipped to avoid duplicate entities: {{value}}.",
          "stale_discovery_clear_failed": "Old discovery configs could not be cleared.",
          "discovery_publish_failed": "Discovery configs that failed to publish: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Test publish",
        "reload": "Reload MQTT bridge",
        "publishDiscovery": "Publish discovery now",
        "clearDiscovery": "Clear discovery configs"
      },
      "warnings": {
        "security": "MQTT commands can control the alarm. Only enable command topics on a trusted broker and network.",
        "commands": "Disarm commands should require a PIN. Never publish retained command messages.",
        "retainedEvents": "Retained events can confuse subscribers. Leave this off unless you know you need it."
      },
      "status": {
        "available": "available",
        "unavailable": "MQTT unavailable",
        "disabled": "disabled",
        "subscriptions": "{{count}} active subscriptions",
        "lastError": "Last error: {{error}}"
      },
      "errors": {
        "reloadFailed": "MQTT bridge reload failed.",
        "testPublishFailed": "MQTT test publish failed.",
        "discoveryPublishFailed": "MQTT discovery publish failed.",
        "discoveryClearFailed": "MQTT discovery clear failed."
      }
    },
    "zonePolicy": {
      "off": "Off",
      "instant": "Instant",
      "delay": "{{seconds}} s to disarm",
      "unassignedWarning": "No zone: active in every arm mode, with each mode's own delay. Choose a zone in Zones.",
      "autoZone": "RUBISE put {{sensor}} in the {{zone}} zone when it first reported.",
      "changeZone": "Change zone"
    },
    "mqttWizard": {
      "title": "Add MQTT sensor",
      "steps": {
        "ecosystem": "Device type",
        "listen": "Listen",
        "confirm": "Confirm",
        "details": "Name",
        "import": "Choose devices",
        "done": "Done",
        "protect": "Protect",
        "test": "Test"
      },
      "ecosystemIntro": "Where does the sensor send its MQTT messages from? RUBISE fills in the topic and values for you.",
      "inputOff": "MQTT sensor input is off, so MQTT sensors cannot reach the alarm yet.",
      "presets": {
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Zigbee sensors through Zigbee2MQTT. You can also import them all at once."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Tasmota switches and inputs wired to a door, window or motion contact."
        },
        "tasmota_rf": {
          "name": "Tasmota RF bridge",
          "description": "433 MHz sensors received by a Sonoff RF Bridge running Tasmota."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "ESPHome binary sensors publishing to MQTT."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Shelly door, window and motion sensors and Shelly inputs."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "433 MHz sensors received by an OpenMQTTGateway."
        },
        "rtl_433": {
          "name": "rtl_433",
          "description": "Sensors received by an rtl_433 radio receiver."
        },
        "generic": {
          "name": "Other device",
          "description": "Any other device: enter the topic to listen to."
        }
      },
      "fields": {
        "baseTopic": "Zigbee2MQTT base topic",
        "baseTopicHelp": "Usually zigbee2mqtt.",
        "learnTopic": "Topic to listen to",
        "learnTopicHelp": "For example home/garage/#. A whole-broker wildcard is not allowed.",
        "device": "Device",
        "topic": "Topic",
        "stateField": "State field",
        "code": "Code",
        "sensorType": "Sensor type",
        "name": "Name",
        "sensorId": "Sensor ID",
        "sensorIdHelp": "Lowercase letters, numbers and underscores.",
        "protection": "Protection",
        "advanced": "Advanced",
        "health": "Health reporting"
      },
      "actions": {
        "turnOnInput": "Turn on MQTT sensor input",
        "advanced": "Set it up manually instead",
        "importDevices": "Import devices",
        "listen": "Start listening",
        "listenAgain": "Listen again",
        "stop": "Stop",
        "back": "Back",
        "next": "Next",
        "swap": "Swap the two values",
        "useSecondCode": "Use it",
        "add": "Add sensor",
        "saving": "Saving…",
        "refresh": "Refresh",
        "importSelected": "Import {{count}}",
        "addAnother": "Add another",
        "walkTest": "Run a full walk test",
        "finish": "Finish"
      },
      "listening": "Listening… {{seconds}} s left",
      "listenEnded": "Listening stopped",
      "triggerNow": {
        "zigbee2mqtt": "Now trigger the sensor: open the door or window, walk in front of the motion sensor, or press the button.",
        "tasmota": "Now trigger the sensor: open the door or window, or press the button.",
        "tasmota_rf": "Now trigger the sensor: open the door or press the remote button. RF sensors repeat their code several times; that is normal.",
        "esphome": "Now trigger the sensor: open the door or window or walk past the motion sensor.",
        "shelly": "Now trigger the sensor: open the door or window or walk past the motion sensor.",
        "openmqttgateway": "Now trigger the sensor: open the door or press the remote button.",
        "rtl_433": "Now trigger the sensor: open the door or press the remote button.",
        "generic": "Now trigger the sensor. Devices that send a message appear below."
      },
      "waiting": "Waiting for the sensor…",
      "nothingHeard": "Nothing was heard. Check the device type and listen again.",
      "codeLabel": "Code {{code}}",
      "badges": {
        "likely": "Most likely",
        "bothStates": "Both states seen",
        "messages": "{{count}} messages",
        "alreadyAdded": "Already added",
        "messages_one": "{{count}} message"
      },
      "values": {
        "open": "Open",
        "closed": "Closed",
        "wet": "Wet",
        "dry": "Dry",
        "detected": "Detected",
        "clear": "Clear",
        "active": "Active",
        "inactive": "Inactive"
      },
      "autoClears": "Clears by itself after {{seconds}} s",
      "secondCode": "Another code ({{code}}) arrived right after this one. If this is a door sensor with separate open and closed codes, use it as the closed code.",
      "doOpposite": "Now do the opposite (close the door or window) so RUBISE can confirm both states.",
      "confirmed": "Both states confirmed.",
      "unconfirmedNote": "Only one state was seen. You can continue, but check the values first.",
      "willTurnOnInput": "MQTT sensor input will be turned on when you save.",
      "readiness": {
        "title": "Before you start",
        "allReady": "MQTT is connected and sensor input is on.",
        "blocked": {
          "haMqtt": "Home Assistant's MQTT integration is not set up yet, so RUBISE cannot hear any MQTT device.",
          "broker": "Home Assistant cannot reach your MQTT broker right now.",
          "input": "MQTT sensor input is off, so MQTT sensors cannot reach the alarm yet."
        },
        "haMqtt": {
          "label": "Home Assistant MQTT integration",
          "help": "Add the MQTT integration (for example with the Mosquitto broker add-on) in Settings → Devices & services.",
          "fix": "Set up MQTT"
        },
        "broker": {
          "label": "Connected to the MQTT broker",
          "help": "Check that the broker is running and that the MQTT integration's address, username and password are right.",
          "fix": "Open MQTT settings"
        },
        "input": {
          "label": "RUBISE MQTT sensor input",
          "help": "Turns on the MQTT bridge and per-sensor bindings."
        }
      },
      "protect": {
        "intro": "How should this sensor protect your home? The line under each choice shows what it does in each arm mode.",
        "introHazard": "Smoke, leak and CO sensors usually notify you at any time instead of sounding the burglar alarm.",
        "notify": "Notify me any time",
        "notifyHelp": "Never sounds the alarm. Sends a notification to {{group}} whenever it triggers, armed or not.",
        "none": "No zone",
        "noneHelp": "Not recommended: the sensor counts in every arm mode, with that mode's own entry delay.",
        "noneWarning": "Without a zone this sensor is active in every arm mode: {{summary}}.",
        "suggested": "Suggested",
        "noTargets": "Nobody is in {{group}} yet, so notifications would go nowhere. Add a phone in Notifications.",
        "noAlarmType": "Buttons and remotes never sound the alarm; use them in Recipes."
      },
      "test": {
        "sensorAlertsOn": "Sensor Alerts were off and are now on, so hazard notifications can be sent.",
        "trigger": {
          "stateful": "Now open and close it once. RUBISE shows here when it hears it.",
          "moment": "Now trigger it once. RUBISE shows here when it hears it."
        },
        "triggerMany": "Trigger each sensor once. Each one gets a tick when RUBISE hears it.",
        "received": "Received: {{state}}",
        "message": "a message",
        "waiting": "Waiting for the sensor…",
        "policyNotify": "It notifies {{group}} at any time and never sounds the alarm.",
        "policyDelay": "{{mode}}: you have {{seconds}} s to disarm before the alarm sounds.",
        "policyInstant": "{{mode}}: the alarm sounds at once.",
        "policyOff": "Ignored when armed: {{modes}}."
      },
      "healthParts": {
        "availability": "online/offline",
        "battery": "battery",
        "tamper": "tamper",
        "signal": "signal",
        "none": "none"
      },
      "loadingDevices": "Reading the Zigbee2MQTT device list…",
      "noDevices": "No supported Zigbee2MQTT sensors were found.",
      "importIntro": "Choose the sensors to add. Each one gets its state field, open/closed values, availability and battery set up for you.",
      "done": "{{count}} sensor(s) added.",
      "errors": {
        "generic": "The MQTT sensor could not be set up.",
        "nameRequired": "Enter a name.",
        "idFormat": "Use lowercase letters, numbers and underscores for the sensor ID.",
        "noActiveValue": "No value was captured for the triggered state.",
        "nothingSelected": "Choose at least one device.",
        "mqtt_unavailable": "The MQTT bridge is not running. Turn on the MQTT bridge in MQTT Manager first.",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT did not answer. Check the base topic and that Zigbee2MQTT is running.",
        "invalid_base_topic": "The base topic is not valid.",
        "topic_required": "Enter a topic to listen to.",
        "topic_too_broad": "That topic would listen to the whole broker. Use a narrower topic.",
        "invalid_topic": "The topic is not valid.",
        "binding_overlap": "Another sensor already uses this topic and value.",
        "sensor_id_exists": "A sensor with this ID already exists.",
        "unknown_preset": "Unknown device type.",
        "ha_mqtt_not_set_up": "Home Assistant's MQTT integration is not set up. Add it in Settings → Devices & services first.",
        "broker_disconnected": "Home Assistant is not connected to the MQTT broker. Check the broker and the MQTT integration.",
        "mqtt_bridge_off": "MQTT sensor input is off. Turn it on first.",
        "unknown_zone": "That zone no longer exists. Choose another one.",
        "invalid_protection": "Choose how the sensor should protect your home."
      }
    },
    "mqttManager": {
      "title": "MQTT Manager",
      "subtitle": "Configure the optional MQTT Bridge for state publishing, secure commands, sensor event intake, per-sensor bindings, and Discovery.",
      "getStarted": {
        "title": "Get started with MQTT sensors",
        "description": "A few steps from no MQTT to sensors that protect your home.",
        "status": {
          "haMqtt": "Home Assistant's MQTT integration is not set up",
          "broker": "Broker disconnected"
        },
        "steps": {
          "haMqtt": "Home Assistant MQTT integration",
          "broker": "Connected to the MQTT broker",
          "input": "MQTT sensor input on",
          "sensors": "MQTT sensors added: {{count}}",
          "zones": "Sensors in a zone: {{count}} of {{total}}"
        },
        "help": {
          "haMqtt": "Add the MQTT integration in Settings → Devices & services.",
          "broker": "Check the broker is running and the MQTT integration can log in.",
          "input": "Turns on the MQTT bridge and per-sensor bindings.",
          "sensors": "The guided setup listens while you trigger each sensor.",
          "zones": "A sensor without a zone counts in every arm mode."
        },
        "fix": {
          "haMqtt": "Set up MQTT",
          "broker": "Open MQTT settings",
          "zones": "Open Zones"
        }
      },
      "sensorsTab": {
        "description": "Sensors that report through MQTT, with their health. Add sensors here or in Sensors.",
        "add": "Add MQTT sensor",
        "importZigbee2mqtt": "Import from Zigbee2MQTT",
        "inputOff": "MQTT sensor input is off, so MQTT sensors are ignored.",
        "turnOn": "Turn on",
        "listTitle": "MQTT sensors",
        "summary": "Sensors: {{sensors}} · Online: {{online}} · Offline: {{offline}} · Need attention: {{attention}}",
        "empty": "No MQTT sensors yet. Use Add MQTT sensor.",
        "online": "Online",
        "offline": "Offline",
        "silent": "Silent",
        "tamper": "Tamper",
        "battery": "Battery {{value}}%",
        "batteryLow": "Low battery {{value}}%",
        "state": "State: {{value}}",
        "lastMessage": "Last message: {{value}}",
        "listen": "Listen",
        "edit": "Edit in Sensors",
        "genericTitle": "Advanced: shared sensor event topic",
        "healthTitle": "Sensor health",
        "healthHelp": "Online state, battery and silence of MQTT sensors.",
        "healthSensors": "MQTT sensors",
        "lowBatteryCount": "Low battery",
        "open": "Open MQTT sensors"
      },
      "commandsProtocol": {
        "title": "Command format",
        "help": "Choose what the command topic accepts.",
        "strict": "Strict (RUBISE)",
        "compatible": "Compatible",
        "strictHelp": "Every arm or disarm must include a request ID and an expiry time. Repeated or late messages are refused. Use this for your own automations and RUBISE devices.",
        "compatibleHelp": "Accepts what standard MQTT alarm keypads send: plain ARM_AWAY or DISARM, or JSON with command and code. Use this for Home Assistant's MQTT alarm panel, Alarmo-style keypads and wall tablets.",
        "compatibleRisk": "Anyone who can publish to this topic can try commands. Disarm always needs a code in this mode, and wrong codes count toward the PIN lockout. Protect your broker with a username and password.",
        "payloadNames": "Command names (leave empty for the standard names)",
        "actions": {
          "arm_away": "Arm away",
          "arm_home": "Arm home",
          "arm_night": "Arm night",
          "arm_vacation": "Arm vacation",
          "arm_custom_bypass": "Arm custom bypass",
          "disarm": "Disarm"
        },
        "haExample": "Home Assistant MQTT alarm panel",
        "shellExample": "Command line test",
        "stateNames": "State names on the state topic",
        "stateNamesHelp": "Leave empty to publish Home Assistant's state names (armed_away, disarmed…). Set a name only if your keypad expects another one.",
        "disarmNeedsCode": "In compatible mode, disarming always needs a code."
      },
      "modern": {
        "summary": "MQTT operational summary",
        "section": "MQTT Manager section",
        "subscriptions": "Subscriptions",
        "attention": "Needs attention",
        "overviewDescription": "Review bridge health, outbound publishing, inbound controls, and safety settings at a glance.",
        "bridgeHealth": "Bridge health",
        "bridgeHealthHelp": "Home Assistant MQTT availability and the current RUBISE connection summary.",
        "outbound": "Outbound publishing",
        "outboundHelp": "State and event channels published by RUBISE.",
        "inbound": "Inbound features",
        "inboundHelp": "Commands, sensor events, bindings, and credential readers accepted by RUBISE.",
        "security": "Security posture",
        "securityHelp": "High-impact protections and optional discovery behavior.",
        "attentionHelp": "Settings or runtime conditions worth reviewing.",
        "noAttention": "No MQTT configuration warnings need attention.",
        "publishingDescription": "Choose which RUBISE state and event streams are published and how retained state is handled.",
        "commandsDescription": "Control the alarm through a trusted MQTT command topic using the existing authorization pipeline.",
        "sensorsDescription": "Receive normalized sensor events and manage per-sensor MQTT state bindings.",
        "tagReadersDescription": "Manage trusted MQTT credential readers without exposing credential values.",
        "discoveryDescription": "Publish optional Home Assistant MQTT Discovery entities and choose eligible managed sensor sources.",
        "advancedDescription": "Inspect the active schema, topic registry, and safe payload examples.",
        "schemaHelp": "Current RUBISE MQTT schema and configured topic registry.",
        "editReader": "Edit reader",
        "collapseReader": "Collapse reader settings"
      },
      "sections": {
        "overview": "Overview",
        "publishing": "Publishing",
        "commands": "Commands",
        "sensors": "Sensors",
        "tagReaders": "Tag Readers",
        "diagnostics": "Diagnostics",
        "discovery": "Discovery",
        "advanced": "Advanced",
        "help": "Help"
      },
      "fields": {
        "securityEvents": "Publish security events",
        "integrationEvents": "Publish integration events",
        "schema": "MQTT schema",
        "topicSummary": "Topic summary",
        "commandExample": "Command example",
        "sensorEventExample": "Sensor event example"
      },
      "warnings": {
        "mqttUnavailable": "To make MQTT available, configure Home Assistant's MQTT integration with a broker, then use Reload MQTT bridge here.",
        "commandTopicEnabled": "MQTT commands can control the alarm. Only use this with a trusted broker and network.",
        "commandsWithoutPin": "Commands without PIN are less safe. Require PIN unless the source is fully trusted.",
        "disarmWithoutPin": "Disarm without PIN is unsafe unless your broker and network are strictly trusted.",
        "genericSensorEvents": "Generic MQTT sensor events enter the normal alarm sensor pipeline.",
        "unknownSensors": "Unknown MQTT sensors are allowed. Review source names and IDs carefully.",
        "autoPromoteSensors": "Auto-promote can create managed sensors from new MQTT IDs.",
        "retainEvents": "Retained event messages can confuse subscribers and should normally stay disabled.",
        "discoveryEnabled": "MQTT Discovery is advanced and may create duplicate entities in this Home Assistant instance."
      },
      "actions": {
        "openMqttManager": "Open MQTT Manager",
        "openSensors": "Configure sensor bindings in Sensors"
      },
      "status": {
        "bridge": "MQTT Bridge",
        "baseTopic": "Base topic",
        "stateTopic": "State topic",
        "commandTopic": "Command topic",
        "genericSensorTopic": "Generic sensor topic",
        "sensorBindings": "Sensor bindings",
        "discovery": "Discovery",
        "reloaded": "MQTT bridge reload requested.",
        "testPublished": "MQTT test publish requested.",
        "discoveryPublished": "MQTT discovery publish requested.",
        "discoveryCleared": "MQTT discovery clear requested."
      },
      "help": {
        "intro": "Learn how to connect MQTT clients to the broker used by Home Assistant, understand RUBISE topics, and build safe commands, sensor events, bindings, and tag scans.",
        "platform": "Example format",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Linux / macOS shell",
          "raw": "Raw payload or topic"
        },
        "bridgeAvailable": "MQTT available · {{count}} active subscription(s)",
        "bridgeUnavailable": "MQTT is unavailable or disconnected",
        "copy": "Copy",
        "copied": "Copied",
        "copyLabel": "Copy {{label}}",
        "copySuccess": "MQTT example copied.",
        "copyFailed": "The browser could not copy this MQTT example.",
        "broker": {
          "title": "Broker and connection setup",
          "description": "An MQTT broker is the message server shared by Home Assistant, RUBISE, and MQTT clients. RUBISE uses Home Assistant's MQTT integration; it does not connect to the broker directly or store broker credentials.",
          "whereTitle": "Where the broker runs",
          "whereBody": "Use the Mosquitto Broker add-on on Home Assistant OS, another trusted machine on the local network, or another broker already configured for Home Assistant.",
          "addressTitle": "Which address to use",
          "addressBody": "127.0.0.1 means the machine running mosquitto_pub. From another computer, use the broker machine's LAN hostname or IP address.",
          "integrationTitle": "Home Assistant connection",
          "integrationBody": "Configure Settings → Devices & services → MQTT with the broker host, port, authentication, and TLS settings. MQTT Manager becomes available after Home Assistant connects.",
          "securityTitle": "Ports and security",
          "securityBody": "Port 1883 commonly means unencrypted MQTT and 8883 commonly means MQTT over TLS, but use the values configured on your broker. Keep command topics on a trusted network.",
          "stepInstall": "Install or identify the MQTT broker and create credentials according to the broker's documentation.",
          "stepIntegration": "Connect Home Assistant's MQTT integration to that broker and confirm it is available.",
          "stepEnable": "Enable the RUBISE MQTT bridge, then enable only the inbound features you intend to use.",
          "stepSubscribe": "Subscribe to a status or result topic before publishing a test request.",
          "authNote": "Authenticated clients may need -u <USERNAME> and their client's secure password option. Add TLS options such as --cafile only when required by the broker. RUBISE never stores these client arguments."
        },
        "topics": {
          "title": "Topics and message direction",
          "description": "A topic is the named channel used by publishers and subscribers. These values follow the current RUBISE configuration.",
          "purpose": "Purpose",
          "topic": "Current topic",
          "direction": "Direction",
          "behavior": "Behavior",
          "availability": "Availability",
          "availabilityDescription": "Retained online/offline bridge state.",
          "state": "Simple state",
          "stateDescription": "Retained machine-readable alarm state.",
          "status": "Rich status",
          "statusDescription": "Retained JSON status for dashboards and panels.",
          "events": "Event stream",
          "eventsDescription": "Non-retained alarm, security, integration, and optional sensor events.",
          "commands": "Commands",
          "commandsDescription": "Non-retained requests received and validated by RUBISE.",
          "commandResults": "Command results",
          "commandResultsDescription": "Non-retained accepted or denied result correlated by request_id.",
          "sensorEvents": "Generic sensor events",
          "sensorEventsDescription": "Non-retained normalized sensor JSON received by RUBISE.",
          "retainWarning": "Retain availability, state, and status when a current snapshot is useful. Never retain commands, generic sensor events, or tag scans."
        },
        "direction": {
          "inbound": "Client → RUBISE",
          "outbound": "RUBISE → broker"
        },
        "commands": {
          "summary": "PIN values are never published back by RUBISE Home Alarm. Command payloads are validated by the existing alarm logic.",
          "title": "Commands and command results",
          "description": "Subscribe to the result topic first, then publish a request. Supported commands are PING, STATUS, ARM_HOME, ARM_AWAY, ARM_NIGHT, ARM_VACATION, ARM_CUSTOM_BYPASS, and DISARM.",
          "choose": "Command example",
          "code": "RUBISE user PIN kept as a quoted string so leading zeroes are preserved. PING and STATUS do not need it.",
          "requestId": "Client-generated correlation value copied into the command result.",
          "source": "Stable client name used in audit context and optional Allowed sources filtering.",
          "resultsTitle": "Result handling",
          "results": "accepted reports whether RUBISE applied the request. A rejected result includes a safe reason and current lockout status.",
          "enabled": "The command subscription is currently enabled.",
          "disabled": "The command subscription is currently disabled. Enable it under Commands before testing.",
          "denials": "Common denial reasons include invalid_payload, unknown_command, missing_code, invalid_code, lockout_active, mode_disabled, not_allowed, source_not_allowed, and retained_message_ignored."
        },
        "genericSensors": {
          "title": "Generic sensor events",
          "description": "Use sensor_event when the publisher can send a complete normalized sensor object containing an ID, type, event, and state.",
          "enabled": "Generic sensor-event intake is currently enabled.",
          "disabled": "Generic sensor-event intake is currently disabled. Enable it under Sensors before testing.",
          "distinction": "Generic sensor events already describe a normalized RUBISE event. Per-sensor bindings instead translate a device's existing simple state payload into that normalized form."
        },
        "bindings": {
          "title": "Per-sensor MQTT bindings",
          "description": "MQTT state bindings are configured on managed sensors in the Sensors tab. They subscribe to an existing device topic and translate its text or JSON state into a RUBISE sensor event.",
          "openSensors": "Open Sensors",
          "stepNew": "For a new MQTT sensor, open Sensors → MQTT Sensors → Add MQTT Sensor.",
          "stepExisting": "For an existing managed sensor, edit it and add an MQTT state-topic binding.",
          "stepConfigure": "Set the exact topic, payload format, QoS, accepted values, JSON paths, and retained-message policy.",
          "stepReload": "Save the sensor and reload the MQTT bridge when a changed subscription is not active yet.",
          "choose": "Configured binding",
          "topic": "Exact topic",
          "format": "Format and QoS",
          "acceptedActive": "Open / active values",
          "acceptedInactive": "Closed / inactive values",
          "paths": "JSON paths: state={{state}}, sensor ID={{id}}, required ID={{match}}. These are simple dot paths, not full JSONPath.",
          "mapping": "Text payload lists are exact and case-sensitive. Contact sensors map open/closed values to contact states; motion and other sensors map configured active/inactive values using the managed sensor type.",
          "observability": "Rejected binding payloads never trigger the alarm. Safe reasons are logged and MQTT_SENSOR_EVENT_REJECTED is emitted on the event stream when event publishing is available; PINs and credential secrets are not included.",
          "noBindings": "No MQTT state bindings are configured. Use Open Sensors to create one, then return here for tailored examples.",
          "bridgeDisabled": "The MQTT bridge is disabled.",
          "globalDisabled": "Global MQTT sensor bindings are disabled.",
          "sensorDisabled": "The managed sensor is disabled.",
          "bindingDisabled": "This binding is disabled.",
          "topicMissing": "This binding has no topic.",
          "wildcardTopic": "Wildcard topics are not allowed for sensor bindings.",
          "reservedTopic": "This topic conflicts with a reserved RUBISE topic.",
          "ready": "This binding is eligible for subscription.",
          "qos": "QoS"
        },
        "readers": {
          "title": "MQTT Tag Readers",
          "description": "A Tag Reader subscribes to one exact topic and presents a credential to the unified identity system. It is not the same as the alarm command topic.",
          "choose": "Configured reader",
          "topic": "Exact scan topic",
          "payload": "Payload format and JSON path",
          "mode": "Reader mode",
          "policy": "Authentication and normalization",
          "noReaders": "No MQTT Tag Readers are configured. Add one under Tag Readers to generate a tailored example.",
          "safety": "Unknown credentials do nothing by default. Retained scans are rejected, repeated event IDs and cooldowns prevent duplicates, and any alarm action still uses the normal authorization pipeline."
        },
        "examples": {
          "subscribeStatus": "Subscribe to rich status",
          "subscribeResults": "Subscribe to command results",
          "publishCommand": "Publish selected command",
          "publishSensorEvent": "Publish generic sensor event",
          "publishBindingActive": "Publish open or active binding state",
          "publishBindingInactive": "Publish closed or inactive binding state",
          "publishTagScan": "Publish Tag Reader scan"
        },
        "rejections": {
          "reason": "Reason",
          "meaning": "Meaning",
          "action": "What to check",
          "effect": "Alarm effect",
          "invalidPayload": "JSON or payload parsing failed.",
          "notMapped": "The observed state matched none of the configured payload lists.",
          "idMismatch": "A shared-topic JSON message belongs to a different sensor ID.",
          "retained": "The broker marked the message retained and the safety policy rejected it.",
          "internal": "The normalized sensor pipeline was unavailable or processing failed.",
          "noSubscription": "No subscription",
          "noSubscriptionMeaning": "RUBISE never received the message because the bridge, global binding, sensor, binding, or topic is inactive.",
          "checkJson": "Validate JSON and configured dot paths.",
          "checkLists": "Match spelling and case exactly against accepted values.",
          "checkId": "Check json_sensor_id_path and match_sensor_id.",
          "publishWithoutRetain": "Publish without the retain flag.",
          "checkLogs": "Review safe Home Assistant logs and bridge availability.",
          "reload": "Enable all gates, use an exact non-reserved topic, and reload the bridge.",
          "noTrigger": "Rejected; no alarm trigger.",
          "intentionalIgnore": "Ignored for this binding.",
          "notReceived": "No event reaches the sensor pipeline."
        },
        "troubleshooting": {
          "title": "Troubleshooting and safety",
          "unavailable": "MQTT unavailable means Home Assistant is not connected to a broker or the MQTT integration is not loaded.",
          "noResult": "If commands produce no result, subscribe first, verify the exact current topics, enable command results, and confirm the source is allowed.",
          "invalidPayload": "Use real JSON for production. PowerShell users should prefer ConvertTo-Json to avoid quote stripping.",
          "retained": "Remove retained command, sensor, or scan messages from the broker before reconnecting clients.",
          "reload": "Reload the MQTT bridge after changing topics, bindings, readers, or Discovery settings when subscriptions do not update.",
          "privacy": "RUBISE does not include PIN values, raw credentials, or broker passwords in published results or normal diagnostics."
        },
        "sensors": "Generic sensor_event accepts normalized JSON. Per-sensor MQTT bindings are configured on each managed sensor in the Sensors tab.",
        "advanced": "These values are shown for MQTT clients and diagnostics. Data values, mode keys, event names, and topic names remain technical.",
        "securityEvents": "Publish alarm/security lifecycle events such as lockout, SOS, and command denial when available.",
        "integrationEvents": "Publish selected bridge/integration events such as RF Bridge or ESPHome activity when enabled."
      },
      "errors": {
        "actionFailed": "MQTT action failed."
      }
    },
    "alarmCard": {
      "title": "Alarm Card",
      "description": "Register the RUBISE card resource, copy dashboard templates, and manage fallback defaults for minimally configured cards.",
      "sections": {
        "appearance": {
          "title": "Fallback card appearance",
          "description": "Control how the RUBISE custom alarm card appears on dashboards."
        },
        "content": {
          "title": "Fallback dashboard content",
          "description": "Choose how much sensor information appears in the card."
        },
        "keypad": {
          "title": "Fallback keypad and PIN",
          "description": "Configure how the card asks for and displays PIN entry."
        },
        "setup": {
          "title": "Smart card setup",
          "description": "Register the custom card resource and review manual setup guidance."
        },
        "manual": {
          "title": "Manual setup",
          "description": "Copy the resource URL or card YAML if you prefer setting up the card yourself."
        }
      },
      "setupGuidance": {
        "title": "Setup guidance",
        "description": "Register the resource, restart or reload Home Assistant, then add and configure each RUBISE card from the dashboard card editor.",
        "perCard": "Each dashboard card can have its own layout, size, theme, keypad behavior, and sensor display.",
        "globalFallback": "Global settings are fallback defaults only. Per-card settings take priority."
      },
      "templates": {
        "title": "Card templates",
        "description": "Copy a starting YAML configuration for different dashboard types.",
        "standard": "Standard dashboard card",
        "mobile": "Mobile compact card",
        "wall": "Tablet / wall panel card",
        "monitor": "Sensor monitor card",
        "compatibility": "Compatibility card",
        "copy": "Copy YAML",
        "copied": "Copied"
      },
      "everyday": {
        "description": "Defaults for every RUBISE card. A card can override them in its dashboard editor."
      },
      "globalFallback": {
        "title": "Global fallback defaults",
        "description": "Used only when an individual RUBISE card does not define its own settings. Configure each card from the dashboard editor for per-device layouts.",
        "advanced": "Advanced fallback defaults"
      },
      "smartSetup": {
        "title": "Smart RUBISE Home Alarm Card",
        "description": "Register the RUBISE custom card resource, then restart or reload Home Assistant before adding the card to your dashboard.",
        "resource": {
          "title": "Card resource",
          "register": "Register Smart Card resource",
          "check": "Check resource",
          "installed": "Installed",
          "missing": "Missing",
          "reloadRequired": "Registered",
          "manualRequired": "Manual setup required",
          "unknown": "Unknown",
          "registered": "Registered",
          "refreshNotice": "Resource registered. Restart or reload Home Assistant before adding the RUBISE card in the dashboard editor.",
          "reloadNotice": "Restart or reload Home Assistant before adding the RUBISE card in the dashboard editor.",
          "refreshHelp": "If the card does not appear in the card picker, restart or reload Home Assistant and then reopen the dashboard editor.",
          "refreshButton": "Reload Home Assistant",
          "refreshConfirm": "Reload Home Assistant now? Unsaved dashboard edits may be lost."
        },
        "suggestions": {
          "title": "Setup suggestions",
          "expert": {
            "title": "Expert",
            "description": "Register the card resource, then add the card manually to any dashboard."
          },
          "recommended": {
            "title": "Recommended",
            "description": "Use the RUBISE smart card as your main alarm card. Add it manually to Overview after registering the resource. You may remove or hide the default Home Assistant alarm card yourself if you only want one visible card."
          },
          "compatibility": {
            "title": "Compatibility",
            "description": "Use both cards. Keep the default Home Assistant alarm card visible and add the RUBISE smart card beside it."
          }
        },
        "manual": {
          "title": "Manual card setup",
          "subtitle": "Resource URL and example YAML for advanced/manual setup.",
          "resourceUrl": "Resource URL",
          "resourceType": "Resource type",
          "module": "JavaScript module",
          "cardYaml": "Card YAML",
          "copyResource": "Copy resource URL",
          "copyYaml": "Copy card YAML",
          "copied": "Copied"
        }
      },
      "header": {
        "title": "Alarm Card",
        "description": "Register the RUBISE card resource, restart or reload Home Assistant, then add and configure each RUBISE card from the dashboard card editor.",
        "guidance": "Each dashboard card can have its own layout, size, theme, keypad behavior, and sensor display. Per-card settings take priority."
      }
    },
    "notificationDependencyHealth": {
      "notifications": "{{count}} notification routes are affected by removed devices. Review restoration or replace the routes.",
      "sos": "{{count}} SOS delivery or trusted-device dependencies are affected by removed devices. Security authority requires manual reapproval.",
      "recipes": "{{count}} Smart Arm notification or Quick Arm dependencies are affected by removed devices.",
      "action": "Review removed devices",
      "sos_one": "{{count}} SOS delivery or trusted-device dependency is affected by removed devices. Security authority requires manual reapproval."
    }
  },
  "history": {
    "title": "Alarm History",
    "subtitle": "Event log · sensor activity · replay",
    "panelFailed": "Alarm History panel failed to load",
    "loading": "Loading...",
    "failedToLoad": "Failed to load",
    "failedToLoadData": "Failed to load data",
    "retry": "Retry",
    "refresh": "Refresh",
    "csvLabel": "CSV",
    "exportCsv": "Export CSV",
    "print": "Print",
    "choosePrint": "Choose what to print",
    "theme": "Theme",
    "appearance": "Appearance",
    "navigation": "History view",
    "search": "Search history",
    "searchPlaceholder": "Search names, actions, sensors, modes, and results",
    "colorMode": "Light and dark mode",
    "themeFamily": "Color theme",
    "eventColors": "Event colors",
    "appearancePreview": {
      "title": "Appearance preview",
      "alarm": "Alarm trigger",
      "sensor": "Sensor activity",
      "user": "User action"
    },
    "appearanceDescriptions": {
      "family": "Changes panel surfaces, borders, accents, charts, and selected controls without changing event meaning.",
      "semantic": "Keeps distinct alarm, sensor, and user colors so event categories remain immediately recognizable.",
      "themed": "Uses the selected color theme for event accents while preserving labels, icons, and accessible text."
    },
    "eventColorModes": {
      "semantic": "Keep category colors",
      "themed": "Match selected theme"
    },
    "noDataTitle": "No data yet",
    "noDataDetail": "Events will appear here as your alarm system is used.",
    "newActivity": "New alarm activity detected",
    "dismiss": "Dismiss",
    "tabs": {
      "timeline": "Timeline",
      "timelineShort": "Time",
      "alarms": "Alarms",
      "alarmsShort": "Alrm",
      "sensors": "Sensors",
      "sensorsShort": "Sens",
      "users": "Users",
      "usersShort": "User",
      "heatmap": "Heatmap",
      "heatmapShort": "Heat",
      "maintenance": "Maintenance",
      "maintenanceShort": "Maint"
    },
    "date": {
      "today": "Today"
    },
    "common": {
      "unknown": "Unknown",
      "unknownMode": "Unknown mode",
      "unknownSensor": "Unknown sensor",
      "unknownAction": "unknown action",
      "eventSingular": "{{count}} event",
      "eventPlural": "{{count}} events",
      "triggerSingular": "{{count}} trigger",
      "triggerPlural": "{{count}} triggers",
      "itemSingular": "{{count}} matching item",
      "itemPlural": "{{count}} matching items",
      "itemForDaySingular": "{{count}} matching item for this day",
      "itemForDayPlural": "{{count}} matching items for this day",
      "noEvents": "No events"
    },
    "themes": {
      "light": "Light",
      "dark": "Dark",
      "system": "System"
    },
    "themeFamilies": {
      "current": "Current theme",
      "blue": "Blue / Default",
      "noir": "Noir",
      "red": "Red",
      "gold": "Gold",
      "green": "Green",
      "pink": "Pink",
      "barebones": "Barebones"
    },
    "modes": {
      "disarmed": "Disarmed",
      "armed_home": "Home",
      "armed_away": "Away",
      "armed_night": "Night",
      "armed_vacation": "Vacation",
      "armed_custom_bypass": "Custom bypass",
      "triggered": "Triggered",
      "pending": "Pending",
      "arming": "Arming"
    },
    "contexts": {
      "instant": "Instant",
      "triggered": "Triggered"
    },
    "results": {
      "success": "success",
      "failure": "failure",
      "blocked": "blocked",
      "warn": "warning",
      "cancelled": "cancelled"
    },
    "actions": {
      "arm_home": "Arm Home",
      "arm_away": "Arm Away",
      "arm_night": "Arm Night",
      "arm_vacation": "Arm Vacation",
      "arm_custom_bypass": "Arm Custom Bypass",
      "disarm": "Disarm",
      "set_pin": "Set PIN",
      "set_delays": "Set Delays",
      "failed_pin": "Failed PIN",
      "locked_out": "System Lockout",
      "locked": "Rejected (system locked)",
      "command_pin_cancelled": "PIN entry cancelled",
      "history_purge_recoverable": "History purged",
      "history_cleanup": "History cleanup",
      "history_restore": "History restored",
      "history_recovery_deleted": "Recovery snapshot deleted",
      "history_settings_update": "History settings updated",
      "armed_with_open_sensors": "Armed with open sensors",
      "entry_delay_started": "Entry delay started",
      "configuration_updated": "Configuration updated",
      "configuration_auto_configured": "Sensor set up automatically",
      "configuration_created": "Configuration item created",
      "configuration_deleted": "Configuration item deleted",
      "tag_run": "Tag used"
    },
    "timeline": {
      "filters": {
        "trigger": "Alarm trigger",
        "trigger_event": "Triggered sensor",
        "sensor": "Sensor event",
        "user": "Arm / Disarm",
        "system": "System"
      },
      "types": {
        "trigger": "Alarm Trigger",
        "trigger_event": "Triggered Sensor",
        "sensor": "Sensor Event",
        "user": "User Action",
        "system": "System Event"
      },
      "openCalendar": "Open calendar",
      "calendar": "Calendar",
      "noMatchingEvents": "No events match the current filters.",
      "replay": "Replay",
      "session": "Session",
      "details": {
        "mode": "Mode",
        "sensor": "Sensor",
        "events": "Events",
        "closed": "Closed",
        "zone": "Zone",
        "context": "Context",
        "id": "ID",
        "type": "Type",
        "event": "Event",
        "state": "State",
        "time": "Time",
        "user": "User",
        "action": "Action",
        "result": "Result",
        "details": "Details"
      }
    },
    "alarms": {
      "noTriggers": "No alarm triggers recorded yet.",
      "noSubEvents": "No sub-events recorded."
    },
    "sensors": {
      "noActivity": "No sensor activity recorded yet."
    },
    "users": {
      "noActivity": "No user activity recorded yet.",
      "correctPinLockout": "Correct PIN - lockout enforced",
      "failedAttemptBefore": "{{count}} failed attempt before correct code",
      "failedAttemptsBefore": "{{count}} failed attempts before correct code",
      "timestamp": "Timestamp",
      "userId": "User ID",
      "details": "Details",
      "pinEntered": "PIN entered",
      "digits": "{{count}} digits",
      "note": "Note",
      "validPinRejected": "Valid PIN rejected - system lockout active",
      "unknown": "Unknown",
      "pinFailures": "PIN failures",
      "episode": "episode {{number}}",
      "attemptSingular": "{{count}} attempt",
      "attemptPlural": "{{count}} attempts",
      "lockedDuration": "locked {{duration}}",
      "noLockout": "no lockout",
      "failedAttempts": "Failed attempts",
      "systemLocked": "System locked",
      "duringLockout": "During lockout",
      "correctPin": "Correct PIN",
      "accessRejected": "Access rejected",
      "correctPinBadge": "CORRECT PIN"
    },
    "heatmap": {
      "noData": "No sensor data available for heatmap.",
      "activeSensors": "Active sensors",
      "activeInRange": "Active in range",
      "events": "Events",
      "anomalies": "Anomalies",
      "trackedAnalytics": "Tracked analytics",
      "hiddenRows": "Hidden rows",
      "days": "{{count}} days",
      "sensor": "Sensor",
      "showAllAnalytics": "Show all analytics rows",
      "showAllAnalyticsHelp": "Include tracked analytics rows even when the sensor had no activity in the selected range.",
      "hide": "Hide",
      "hideFromHeatmap": "Hide from heatmap",
      "noActivityInRange": "No sensors had activity in the selected {{days}} day range. Use Show all analytics rows to review older tracked sensors.",
      "eventSingular": "{{count}} event",
      "eventPlural": "{{count}} events",
      "noEvents": "no events",
      "anomaly": "Anomaly",
      "status": {
        "current": "Current",
        "inactive": "Inactive",
        "removed": "Removed",
        "history_only": "History only",
        "analytics_only": "Analytics only",
        "hidden": "Hidden"
      },
      "lastSeen": "Last seen",
      "avgInterval": "Avg interval",
      "samples": "Samples",
      "pattern": "Pattern",
      "activeDays": "Active days",
      "totalEvents": "Total events",
      "stateBreakdown": "State breakdown",
      "lessThanOneDay": "< 1 day",
      "avgDays": "{{count}} days",
      "inRange": "{{count}} in range"
    },
    "maintenance": {
      "title": "History maintenance",
      "description": "Clean up old activity, manage retention, and recover recent maintenance changes. Timeline remains the main history view.",
      "adminPin": "Admin PIN",
      "adminPinAction": "Admin PIN for protected actions",
      "adminPinActionHelp": "Required to save settings, run cleanup, purge visible history, or restore snapshots. Preview actions do not need a PIN.",
      "pinRequired": "Enter an admin PIN to run this protected action.",
      "retention": {
        "title": "Retention policy",
        "description": "Choose how long RUBISE keeps visible history and recovery snapshots. Retention is locked to 30 days or more, except security events can be kept forever with -1.",
        "security": "Security events retention days",
        "foreverHint": "Use -1 to keep security events forever. Any other value is kept at 30 days or more.",
        "minimumHelp": "Minimum 30 days.",
        "sensorActivity": "Sensor activity retention days",
        "heatmap": "Heatmap analytics retention days",
        "recovery": "Recoverable purge days",
        "recoveryHelp": "Minimum 30 days. Recovery snapshots expire from this retention policy and are not manually deleted here.",
        "flushInterval": "Save history every (seconds)",
        "flushIntervalHelp": "2-60 seconds; default 10. A power loss may lose unsaved informational history. Security counters and receipts are saved immediately.",
        "mergeInterval": "Merge history every (minutes)",
        "mergeIntervalHelp": "1-1440 minutes; default 15. Journal saves continue during merges.",
        "rfLearningHelp": "These intervals also apply to RF learning. History retention does not delete RF training data."
      },
      "heatmapDisplay": {
        "title": "Heatmap display",
        "description": "Manage which analytics rows appear in the Heatmap without deleting history or sensor analytics.",
        "explanation": "The Heatmap now shows sensors with activity in the selected range by default. Hidden rows are only hidden from display; alarm history and heatmap analytics remain available until retention cleanup removes them.",
        "analyticsRetentionHelp": "Heatmap analytics retention is controlled by the retention policy above and is independent from the 7/14/30 day Heatmap view range.",
        "hiddenTitle": "Hidden heatmap rows",
        "hiddenEmpty": "No heatmap rows are hidden.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Unhide"
      },
      "counts": {
        "visibleEvents": "Visible events",
        "alarmTriggers": "Alarm triggers",
        "sensorActivity": "Sensor activity",
        "sensorProfiles": "Sensor profiles",
        "internalDiagnostics": "Internal diagnostics",
        "visible_events": "Visible events",
        "activity_days": "Activity days",
        "activity_events": "Activity events",
        "user_activity_days": "User activity days",
        "user_events": "User events",
        "alarm_triggers": "Alarm triggers",
        "alarm_trigger_events": "Trigger events",
        "sensor_stats": "Sensor profiles",
        "activity_sessions": "Activity sessions",
        "heatmap_analytics": "Heatmap analytics",
        "security_events": "Security events"
      },
      "scopes": {
        "sensorActivity": "Sensor activity",
        "sensorActivityHelp": "Removes old sensor activity rows from Timeline and Sensors.",
        "heatmapAnalytics": "Heatmap analytics",
        "heatmapAnalyticsHelp": "Removes old sensor profile analytics from Heatmap.",
        "securityEvents": "Security events",
        "securityEventsHelp": "Includes alarm triggers and user/admin audit rows. Use only for deliberate maintenance."
      },
      "cleanup": {
        "title": "Cleanup assistant",
        "description": "Preview old records before cleanup. A recovery snapshot is created before anything is removed.",
        "olderThan": "Remove records older than days",
        "olderThanHelp": "Minimum 14 days. Preview first to confirm exactly what will be removed.",
        "securityWarning": "Security history is audit-sensitive. Include it only when you intentionally want to clean old alarm and user records.",
        "confirmSecurity": "I understand this cleanup includes security events.",
        "fullWarning": "This cleanup would remove all currently visible History. Use this only when you deliberately want a purge-like cleanup.",
        "confirmFull": "I understand this cleanup will remove all currently visible History."
      },
      "purge": {
        "title": "Recoverable purge",
        "description": "Clear visible History immediately while keeping a recovery snapshot for the configured recovery window.",
        "warning": "This hides current History panel data right away. A recovery snapshot is kept temporarily so you can restore it from this tab.",
        "confirm": "I understand this will clear visible History now.",
        "confirmHelp": "The recovery snapshot remains available until the retention policy expires it.",
        "quotaTitle": "Monthly purge limit",
        "quotaHelp": "{{remaining}} of {{limit}} recoverable purges remain for {{month}}.",
        "quotaBlocked": "The monthly recoverable purge limit has been reached. New purge snapshots are blocked until next month."
      },
      "preview": {
        "title": "Preview",
        "cutoff": "{{total}} item(s) would be affected for records older than {{days}} days.",
        "total": "{{total}} item(s) would be affected."
      },
      "recovery": {
        "title": "Recovery snapshots",
        "description": "Snapshots are created before recoverable purge or cleanup and expire automatically.",
        "snapshotTitle": "Snapshot {{id}}",
        "created": "Created {{time}}",
        "expires": "Expires {{time}}",
        "additiveHelp": "Restore is additive: it merges recovered rows back into current History without replacing newer entries.",
        "retentionManagedHelp": "Snapshots are removed only by the retention policy, not from this maintenance UI.",
        "empty": "No recovery snapshots are available."
      },
      "actions": {
        "saveSettings": "Save retention settings",
        "previewCleanup": "Preview cleanup",
        "runCleanup": "Run cleanup",
        "previewPurge": "Preview purge",
        "purgeVisible": "Purge visible history",
        "restoreSnapshot": "Restore snapshot",
        "restoreMerge": "Restore merge",
        "restoreReplace": "Restore replace",
        "deleteSnapshot": "Delete snapshot"
      },
      "messages": {
        "settingsSaved": "History settings saved.",
        "purgeComplete": "Visible history was purged and recovery is available.",
        "cleanupComplete": "History cleanup completed.",
        "restoreComplete": "Recovery snapshot restored.",
        "snapshotDeleted": "Recovery snapshot deleted.",
        "heatmapSensorUnhidden": "Heatmap row restored."
      },
      "errors": {
        "noHass": "Home Assistant API is not ready.",
        "loadFailed": "Failed to load history maintenance data.",
        "saveFailed": "Failed to save history settings.",
        "previewFailed": "Failed to preview maintenance action.",
        "purgeFailed": "Failed to purge visible history.",
        "cleanupFailed": "Failed to run cleanup.",
        "restoreFailed": "Failed to restore recovery snapshot.",
        "deleteFailed": "Failed to delete recovery snapshot.",
        "heatmapDisplayFailed": "Failed to update heatmap display settings."
      }
    },
    "calendar": {
      "previousMonth": "Previous month",
      "nextMonth": "Next month",
      "close": "Close",
      "latest": "Latest",
      "activeDaySingular": "{{count}} active day this month",
      "activeDayPlural": "{{count}} active days this month",
      "noActivityThisMonth": "No activity this month",
      "jumpHere": "{{date}} - jump here",
      "weekdays": {
        "su": "Su",
        "mo": "Mo",
        "tu": "Tu",
        "we": "We",
        "th": "Th",
        "fr": "Fr",
        "sa": "Sa",
        "mon": "Mon",
        "tue": "Tue",
        "wed": "Wed",
        "thu": "Thu",
        "fri": "Fri",
        "sat": "Sat",
        "sun": "Sun"
      }
    },
    "replay": {
      "title": "Replay Mode",
      "stop": "Stop",
      "noEvents": "No events to replay."
    },
    "printDialog": {
      "title": "Print {{title}}",
      "description": "Choose the days and item types to include before the print preview is generated.",
      "allDays": "All days",
      "latest7": "Latest 7 days",
      "latest30": "Latest 30 days",
      "clearDays": "Clear days",
      "allTypes": "All {{type}}",
      "clearTypes": "Clear {{type}}",
      "daysHelp": "Trim the archive to just the dates you actually want on paper.",
      "typesHelp": "Keep only the row categories that matter for this report.",
      "noFilters": "This tab does not currently expose extra print filters, so the whole view will be printed.",
      "cancel": "Cancel",
      "print": "Print",
      "defaultRecentNote": "Defaulting to the latest 7 days so the print preview stays light. Switch to all days whenever you need the full archive.",
      "allRowsSummary": "All rows from the current tab",
      "allDaysSummary": "all days",
      "allTypesSummary": "all item types",
      "unableToPrepare": "Unable to prepare print filters",
      "printFailed": "Print failed",
      "noDataForView": "No data for this view.",
      "documentTitle": "Alarm History - {{title}}",
      "eventLog": "RUBISE Home Alarm event log",
      "printed": "Printed {{time}}",
      "rows": "Rows: {{count}}",
      "footer": "Generated by the RUBISE Home Alarm History panel."
    },
    "printDatasets": {
      "timeline": "Timeline",
      "alarms": "Alarms",
      "sensors": "Sensors",
      "users": "Users",
      "heatmap": "Heatmap ({{days}} days)",
      "days": "Days",
      "itemTypes": "Item types",
      "timelineItemTypes": "Timeline item types",
      "alarmItemTypes": "Alarm item types",
      "sensorEventTypes": "Sensor event types",
      "userActionTypes": "User action types",
      "daysColumns": "Days / columns",
      "sensorStatus": "Sensor status",
      "triggerSummary": "Trigger summary",
      "anomalySensors": "Anomaly sensors",
      "activeSensors": "Active sensors",
      "idleSensors": "Idle sensors",
      "statusAnomaly": "Anomaly",
      "statusActive": "Active",
      "statusIdle": "Idle"
    },
    "csv": {
      "ts": "Timestamp",
      "type": "Type",
      "title": "Title",
      "start": "Start",
      "mode": "Mode",
      "initialSensor": "Initial sensor",
      "eventTs": "Event timestamp",
      "eventSensor": "Event sensor",
      "zone": "Zone",
      "context": "Context",
      "day": "Day",
      "sensorId": "Sensor ID",
      "sensorName": "Sensor name",
      "sensorType": "Sensor type",
      "event": "Event",
      "state": "State",
      "userId": "User ID",
      "userName": "User name",
      "action": "Action",
      "result": "Result",
      "details": "Details",
      "time": "Time",
      "sensor": "Sensor",
      "id": "ID",
      "total": "Total",
      "lastSeen": "Last seen",
      "status": "Status"
    }
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 Alarm Triggered",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm Triggered",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "entry_delay_started": {
      "title": "Entry delay started",
      "message": "{{sensor_name}} opened while {{alarm_state_label}}. Disarm within {{remaining_text}} to prevent the alarm."
    },
    "entry_delay_started_actionable": {
      "title": "Entry delay started",
      "message": "{{sensor_name}} opened while {{alarm_state_label}}. Disarm within {{remaining_text}} to prevent the alarm."
    },
    "alarm_armed": {
      "title": "🔒 Alarm Armed",
      "message": "Mode: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm Armed",
      "message": "{{user_name}} armed the alarm · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm Disarmed",
      "message": "System disarmed"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm Disarmed",
      "message": "{{user_name}} disarmed the alarm"
    },
    "failed_pin": {
      "title": "⚠️ Failed PIN Attempt",
      "message": "Possible unauthorized access"
    },
    "locked_out": {
      "title": "🔒 System Locked",
      "message": "Too many attempts. Locked for {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "SOS / Duress Alert",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS emergency active",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS emergency active",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Disarm accepted",
      "message": "The alarm was disarmed from the notification action."
    },
    "alarm_action_disarm_rejected": {
      "title": "Disarm rejected",
      "message": "The alarm could not be disarmed from the notification action."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Entry delay disarmed",
      "message": "The entry-delay warning was disarmed."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Entry delay disarm rejected",
      "message": "The entry-delay warning could not be disarmed from the notification action."
    },
    "sos_action_clear_accepted": {
      "title": "SOS cleared",
      "message": "The SOS incident was cleared."
    },
    "sos_action_clear_rejected": {
      "title": "SOS clear rejected",
      "message": "The SOS incident could not be cleared."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS acknowledged",
      "message": "The SOS incident was acknowledged. Clear it when the emergency is resolved."
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS acknowledge rejected",
      "message": "The SOS incident could not be acknowledged."
    },
    "notification_action_expired": {
      "title": "Action expired",
      "message": "This no-PIN notification action has expired. Open RUBISE Home Alarm for the current status."
    },
    "notification_action_no_longer_applies": {
      "title": "Action no longer applies",
      "message": "This notification action no longer matches the current alarm or incident state."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Quick Arm available",
      "message": "{{departure_entity_name}} left Home. Tap to arm the alarm in {{mode_label}}."
    },
    "smart_arm_confirmation": {
      "title": "Arm the alarm?",
      "message": "{{rule_name}} asks to arm the alarm in {{mode_label}}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm armed {{mode_label}}",
      "message": "Alarm armed by phone departure at {{time}} after {{departure_subjects}} left."
    },
    "phone_departure_arm_blocked": {
      "title": "Arm request not applied",
      "message": "The alarm is already armed in {{current_mode}}. Disarm and re-arm to change mode."
    },
    "phone_departure_arm_failed": {
      "title": "Departure arm failed",
      "message": "{{mode_label}} could not be requested after departure. Reason: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "Departure arm skipped",
      "message": "{{profile_name}} did not request arming. Reason: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Arm request not applied",
      "message": "The alarm is already armed in {{current_mode}}. Disarm and re-arm to change mode."
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensor Silent",
      "message": "{{sensor}} inactive for {{days}} days"
    },
    "sensor_offline": {
      "title": "📴 Sensor Offline",
      "message": "{{sensor}} stopped reporting"
    },
    "sensor_battery_low": {
      "title": "🪫 Low Battery",
      "message": "{{sensor}} battery is low"
    },
    "sensor_tamper": {
      "title": "⚠️ Sensor Tamper",
      "message": "{{sensor}} reports tampering"
    },
    "sensor_alert": {
      "title": "⚠️ Sensor Alert",
      "message": "{{sensor}} detected activity"
    },
    "sensor_alert_open": {
      "title": "⚠️ Sensor Alert",
      "message": "{{sensor_name}} was opened"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Sensor Alert",
      "message": "{{sensor_name}} detected motion"
    },
    "sensor_alert_water": {
      "title": "⚠️ Sensor Alert",
      "message": "{{sensor_name}} detected water"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Sensor Alert",
      "message": "{{sensor_name}} detected smoke"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Sensor Alert",
      "message": "{{sensor_name}} detected gas"
    },
    "sensor_alert_test": {
      "title": "🧪 Test alert",
      "message": "Test of {{rule_name}}. The alarm was not triggered."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm Still Active",
      "message": "The alarm has been active for {{duration_text}}."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm still triggered",
      "message": "The alarm has been triggered for {{duration_text}}. Latest sensor: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm still triggered",
      "message": "The alarm has been triggered for {{duration_text}}. Latest sensor: {{sensor}}."
    },
    "alarm_escalation": {
      "title": "Alarm escalation",
      "message": "The alarm is still active after {{duration_text}}."
    },
    "sos_still_active_reminder": {
      "title": "SOS incident still active",
      "message": "Incident {{incident_id}} has been active for {{duration_text}}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS incident still active",
      "message": "Incident {{incident_id}} has been active for {{duration_text}}."
    },
    "duress_still_active_reminder": {
      "title": "SOS incident still active",
      "message": "Incident {{incident_id}} has been active for {{duration_text}}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS incident still active",
      "message": "Incident {{incident_id}} has been active for {{duration_text}}."
    },
    "sos_escalation": {
      "title": "SOS escalation",
      "message": "An SOS / Duress incident is still active after {{duration_text}}."
    },
    "duress_escalation": {
      "title": "SOS escalation",
      "message": "An SOS / Duress incident is still active after {{duration_text}}."
    },
    "alarm_action_silence_accepted": {
      "title": "Siren silenced",
      "message": "The siren was silenced. The alarm is still triggered."
    },
    "alarm_action_silence_rejected": {
      "title": "Siren not silenced",
      "message": "The siren could not be silenced from the notification action."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Armed with sensors open",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Card size",
        "description": "Scale the Overview alarm card for dashboards, tablets, or wall panels.",
        "custom": "Custom size",
        "percent": "{{value}}%"
      },
      "sos": {
        "title": "SOS / Duress display",
        "description": "Control how the Smart Alarm Card shows active emergency incidents. Silent duress stays hidden unless explicitly enabled.",
        "showSosIncidents": {
          "label": "Show SOS incidents",
          "description": "Show visible SOS or loud panic incidents on the card."
        },
        "showDuressIncidents": {
          "label": "Show duress incidents",
          "description": "Show silent duress incidents on this card. Leave off for shared or public dashboards."
        },
        "showButton": {
          "label": "Show visible SOS button",
          "description": "Adds a hold-to-confirm SOS button. It is disabled by default to avoid accidental panic actions."
        },
        "holdSeconds": {
          "label": "SOS button hold time",
          "description": "How long the visible SOS button must be held before confirmation appears."
        },
        "showAcknowledge": {
          "label": "Show acknowledge action",
          "description": "Allow the card to acknowledge active incidents when backend policy allows it."
        },
        "showClear": {
          "label": "Show clear action",
          "description": "Allow the card to clear active incidents when backend policy allows it."
        }
      }
    },
    "editor": {
      "size": "Card size",
      "custom": "Custom",
      "customSize": "Custom size",
      "theme": "Theme",
      "matchThemeElements": "Match controls to theme",
      "themeGlow": "Theme glow",
      "everyday": "Everyday",
      "appearance": "Appearance",
      "changed": "Changed",
      "showHeaderIcon": "Show header icon",
      "pinTakeoverEnabled": "PIN confirmation screen",
      "pinTakeoverTimeout": "PIN confirmation timeout",
      "keypadButtonSize": "Keypad button size",
      "keypadDensity": "Keypad spacing",
      "advancedKeypad": "Keypad options",
      "keypadMode": "Keypad behavior",
      "activeSensorLimit": "Active sensors shown",
      "recentActivityLimit": "Recent activity shown",
      "general": "General",
      "entity": "Entity",
      "name": "Name",
      "content": "Content",
      "keypadPin": "Keypad and PIN",
      "feedback": "Feedback"
    },
    "keypad": {
      "size": {
        "auto": "Auto",
        "small": "Small",
        "medium": "Medium",
        "large": "Large",
        "xl": "Extra large",
        "custom": "Custom"
      },
      "density": {
        "compact": "Compact",
        "balanced": "Balanced",
        "comfortable": "Comfortable"
      }
    },
    "takeover": {
      "title": "Confirm command",
      "prompt": "Please insert a valid PIN to confirm {{action}}.",
      "cancel": "Cancel",
      "ok": "OK",
      "timeout": "Cancels in {{seconds}}s",
      "accepted": "Command accepted",
      "cancelled": "PIN entry cancelled",
      "expired": "PIN entry timed out",
      "invalidPin": "Invalid PIN",
      "lockedOut": "Locked out",
      "commandRejected": "Command rejected"
    },
    "layouts": {
      "monitorLabel": "Sensor monitor",
      "recentCount": "{{count}} recent"
    },
    "sos": {
      "title": "SOS incident active",
      "duressTitle": "Emergency incident active",
      "active": "Active",
      "acknowledged": "Acknowledged",
      "activeFor": "active for {{time}}",
      "source": "Source: {{source}}",
      "acknowledge": "Acknowledge",
      "acknowledgeWithPin": "Acknowledge with PIN",
      "clear": "Clear",
      "clearWithPin": "Clear with PIN",
      "acknowledgeCommand": "Acknowledge SOS incident",
      "clearCommand": "Clear SOS incident",
      "noActiveIncident": "No active SOS incident",
      "button": "SOS",
      "buttonAria": "Hold to start SOS emergency",
      "buttonHold": "Hold {{seconds}}s",
      "behaviors": {
        "silent_duress": "Silent duress",
        "silent_disarm": "Silent duress",
        "loud_panic": "Loud panic",
        "incident_only": "Incident only",
        "trigger_alarm": "Trigger alarm",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "credentialAuth": {
      "ready": "{{user}} authenticated",
      "nextAction": "The next permitted arm or disarm action will use this credential."
    },
    "status": {
      "lastActivityLabel": "Last activity:",
      "lastActivityShortLabel": "Last:"
    },
    "more": {
      "showAll": "Show all",
      "back": "Back",
      "close": "Close",
      "recentActivityTitle": "Recent activity",
      "activeSensorsTitle": "Active sensors",
      "count": "{{count}} items"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "Activity time",
        "elapsed": "How long ago",
        "clock": "Clock time",
        "both": "Both"
      },
      "moreViewMode": {
        "label": "More details view",
        "takeover": "Card screen",
        "dialog": "Popup"
      },
      "iconUrl": {
        "label": "Custom icon URL",
        "description": "Optional image URL. If unavailable, the RUBISE emblem is used."
      },
      "hiddenAction": {
        "title": "Hidden action",
        "enabled": "Enable hidden action",
        "description": "Optional hidden gesture for emergency/SOS actions without showing a visible SOS button.",
        "gesture": "Gesture",
        "gestures": {
          "disabled": "Disabled",
          "cornerTopLeft": "Hold top-left corner",
          "cornerTopRight": "Hold top-right corner",
          "cornerBottomLeft": "Hold bottom-left corner",
          "cornerBottomRight": "Hold bottom-right corner",
          "holdDisarm": "Hold Disarm",
          "holdPinButton": "Hold keypad button"
        },
        "holdSeconds": "Hold duration",
        "pinButton": "Keypad button",
        "confirm": "Require confirmation",
        "disarmWarning": "If Disarm opens PIN confirmation, configure a keypad-button gesture as a backup."
      }
    },
    "hiddenAction": {
      "ready": "Action ready",
      "confirm": "Confirm",
      "cancel": "Cancel",
      "sent": "Action sent",
      "failed": "Action failed",
      "prompt": "Confirm this action or cancel."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Smart RUBISE Home Alarm Card",
      "description": "Register the RUBISE custom card resource, then restart or reload Home Assistant before adding the card to your dashboard.",
      "resource": {
        "title": "Card resource",
        "register": "Register Smart Card resource",
        "check": "Check resource",
        "installed": "Installed",
        "missing": "Missing",
        "reloadRequired": "Registered",
        "manualRequired": "Manual setup required",
        "unknown": "Unknown",
        "registered": "Registered",
        "refreshNotice": "Resource registered. Restart or reload Home Assistant before adding the RUBISE card in the dashboard editor.",
        "reloadNotice": "Restart or reload Home Assistant before adding the RUBISE card in the dashboard editor.",
        "refreshHelp": "If the card does not appear in the card picker, restart or reload Home Assistant and then reopen the dashboard editor.",
        "refreshButton": "Reload Home Assistant",
        "refreshConfirm": "Reload Home Assistant now? Unsaved dashboard edits may be lost."
      },
      "suggestions": {
        "title": "Setup suggestions",
        "expert": {
          "title": "Expert",
          "description": "Register the card resource, then add the card manually to any dashboard."
        },
        "recommended": {
          "title": "Recommended",
          "description": "Use the RUBISE smart card as your main alarm card. Add it manually to Overview after registering the resource. You may remove or hide the default Home Assistant alarm card yourself if you only want one visible card."
        },
        "compatibility": {
          "title": "Compatibility",
          "description": "Use both cards. Keep the default Home Assistant alarm card visible and add the RUBISE smart card beside it."
        }
      },
      "manual": {
        "title": "Manual card setup",
        "subtitle": "Resource URL and example YAML for advanced/manual setup.",
        "resourceUrl": "Resource URL",
        "resourceType": "Resource type",
        "module": "JavaScript module",
        "cardYaml": "Card YAML",
        "copyResource": "Copy resource URL",
        "copyYaml": "Copy card YAML",
        "copied": "Copied"
      }
    },
    "header": {
      "title": "Alarm Card",
      "description": "Register the RUBISE card resource, restart or reload Home Assistant, then add and configure each RUBISE card from the dashboard card editor.",
      "guidance": "Each dashboard card can have its own layout, size, theme, keypad behavior, and sensor display. Per-card settings take priority."
    }
  },
  "notificationsHelp": {
    "tab": "Help",
    "title": "Notifications help",
    "introduction": "Set up, test, and troubleshoot RUBISE notifications from routing through device receipt. This guide follows the current notification engine.",
    "readOnly": "This guide is read-only. Opening it does not save settings, discard drafts, or send notifications.",
    "tableOfContents": "Notification help topics",
    "copy": "Copy",
    "copied": "Copied",
    "copyAria": "Copy example to clipboard",
    "unavailable": "Notification help is temporarily unavailable.",
    "deliveryUnaffected": "Notification configuration and delivery remain available.",
    "metadataUnavailable": "The live notification registry could not be loaded. The setup guide remains available, but technical lists may be incomplete.",
    "context": {
      "description": "Need guidance for this section? Open the matching topic without leaving Notifications.",
      "open": "Open {{section}} help"
    },
    "sections": {
      "overview": "How notifications work",
      "quickSetup": "Complete setup",
      "general": "General",
      "devices": "Devices",
      "transports": "Target types and compatibility",
      "groups": "Groups",
      "rules": "Rules",
      "reminders": "Still-triggered reminders",
      "escalation": "Escalation",
      "actionable": "Actionable notifications",
      "editor": "Message Editor",
      "history": "Notification History",
      "testing": "Test checklist",
      "troubleshooting": "Troubleshooting",
      "security": "Privacy and security"
    },
    "content": {
      "overviewIntro": "RUBISE creates a structured event, resolves rules and targets, renders the correct language and template, applies delivery behavior, asks Home Assistant to call each notify service, and records one delivery result per resolved device.",
      "pipelineDiagram": "RUBISE event\n  -> event configuration and routing rules\n  -> group and device resolution\n  -> language and message template\n  -> severity and delivery behavior\n  -> Home Assistant notify service\n  -> optional Companion receipt\n  -> Notification History",
      "sharedEngineTitle": "One shared delivery engine",
      "sharedEngineBody": "Alarm lifecycle, SOS, Sensor Alerts, reminders, escalation, temporary access, phone departure, system messages, and test sends use the same device, group, behavior, language, and history model. A history write failure must never block an alarm or SOS notification.",
      "currentRegistryTitle": "Current event registry",
      "currentRegistryBody": "The running system reports {{count}} registered notification event definitions. Technical IDs are shown for automation and troubleshooting; normal messages use translated labels.",
      "deliveryKeysTitle": "Available delivery behavior keys",
      "receiptKeysTitle": "Available receipt policy keys",
      "quickSetupIntro": "Complete these steps in order for a predictable first setup. Test each layer before adding escalation or device overrides.",
      "generalEnableTitle": "Enable notifications",
      "generalEnableBody": "The global switch controls RUBISE notification dispatch. Turning it off pauses normal sends but does not change alarm state, incidents, rules, device records, or Home Assistant notifications created elsewhere.",
      "generalShortcutsTitle": "Configuration shortcuts",
      "generalShortcutsBody": "Use the General shortcuts to move directly to related settings. Switching tabs preserves draft values already held by Notifications.",
      "globalDisableWarning": "Disabling notifications can remove remote warning and control paths. Verify local sirens and panels independently before relying on this setup.",
      "devicesIntro": "A notification device is a RUBISE destination backed by a typed Home Assistant transport. It stores language, default behavior, severity behavior, receipt policy, platform metadata, and capabilities independently of its friendly label.",
      "deviceIdentityTitle": "Target identity and transport",
      "deviceIdentityBody": "Choose the exact discovered target or identifier for the endpoint. A friendly RUBISE name is only a label; delivery uses the saved target type and transport identifier.",
      "deviceLanguageTitle": "Notification language",
      "deviceLanguageBody": "Each device can receive its own language independently of the panel language.",
      "defaultModeTitle": "Default notification mode",
      "defaultModeBody": "Alarm-trigger events and events without a more specific behavior use the device default. Severity labels classify other events and do not replace the alarm stream default.",
      "severityTitle": "Severity behavior",
      "severityBody": "Info, Warning, Critical, and Emergency can resolve to silent, vibrate, or sound. Explicit Message Editor overrides take precedence.",
      "deliveryOrderTitle": "Behavior resolution order",
      "deliveryOrderBody": "RUBISE resolves an explicit Message Editor override first, then event and alarm-stream policy, then severity behavior, and finally the device default.",
      "receiptTitle": "Companion receipt policy",
      "receiptBody": "Home Assistant acceptance proves only that the notify call completed. Supported Companion Apps may later emit received or cleared events. These are app signals, not proof a person read the message.",
      "volumeOverrideTitle": "Volume and device override",
      "volumeOverrideBody": "Platform override payloads can bypass ordinary phone sound behavior for selected severities. Support differs by operating system and app version.",
      "platformTitle": "Platform capabilities",
      "platformBody": "Android and iOS differ in channels, replacement, receipts, and actions. RUBISE applies supported safe fields while keeping routing consistent.",
      "overrideWarning": "Sound or volume override may bypass a phone's usual volume or focus expectations. Reserve it for deliberate urgent paths and test every device.",
      "transportsIntro": "RUBISE normalizes several Home Assistant notification transports into one routing model. The target type determines which delivery features are available; unsupported features are omitted instead of being guessed.",
      "mobileAppTransportTitle": "Mobile App",
      "mobileAppTransportBody": "Calls a notify.mobile_app_* service owned by a Companion App registration. It is the richest target type and may support actionable buttons, Android or iOS delivery options, replacement behavior, and Companion receipt events.",
      "html5TransportTitle": "Browser Push (HTML5)",
      "html5TransportBody": "Uses Home Assistant HTML5 push for registered browsers. Browser permissions, background restrictions, and subscription health affect delivery. If a registration expires, register that browser again, reload HTML5 Push Notifications, recheck, and replace the saved endpoint when a new one appears. RUBISE preserves the stable target and its routes. Mobile-only actions, platform channels, and Companion receipt confirmation are not assumed.",
      "notifyEntityTransportTitle": "Notify entity",
      "notifyEntityTransportBody": "Calls a discovered notify.* entity through Home Assistant's supported notify action. Capabilities depend on the integration that owns the entity, so RUBISE sends the portable title and message envelope unless richer support is declared.",
      "legacyTransportTitle": "Legacy notify service",
      "legacyTransportBody": "Calls an explicitly configured notify service for integrations that do not expose a notify entity. This preserves compatibility, but service-specific options are not treated as portable capabilities.",
      "eventOutputTransportTitle": "Event Output",
      "eventOutputTransportBody": "Fires a Home Assistant event with a bounded, versioned notification envelope. It is intended for automations and compatibility bridges, not as proof of device delivery. Direct and shared event modes plus standard or minimal presets control routing and detail.",
      "capabilityNegotiationTitle": "Capability-aware delivery",
      "capabilityNegotiationBody": "Actions, receipt requests, sound overrides, platform payloads, and replacement metadata are applied only when the target declares support. Language, templates, groups, rules, and History remain common to every target type.",
      "transportDiscoveryTitle": "Discovery and ownership",
      "transportDiscoveryBody": "Discovery uses Home Assistant registry and service metadata where available. Review ambiguous candidates manually; RUBISE must not assign ownership by fuzzy name matching or silently redirect a target to another household device.",
      "transportReceiptTitle": "Acceptance and receipt limits",
      "transportReceiptBody": "Accepted means Home Assistant completed the service or action call. Supported Companion targets may later confirm an app receipt, and supported HTML5 browsers may emit received, clicked, or closed callbacks. Other notify entities, legacy services, and Event Outputs may have no comparable device-side receipt, so History must not call them delivered or read.",
      "eventOutputPrivacyHelp": "Event Outputs can expose rendered notification and alarm context to automations. Use minimal output where possible, validate the schema version, and forward only required fields. RUBISE never includes PINs, action tokens, credential secrets, or raw location coordinates in the canonical envelope.",
      "groupsPurposeTitle": "Why use groups",
      "groupsPurposeBody": "Groups provide reusable recipient sets such as administrators or emergency contacts.",
      "groupResolutionTitle": "Per-device expansion",
      "groupResolutionBody": "At send time, a group expands to enabled devices. Each destination receives its own language, behavior, service call, and History record while preserving the group route.",
      "emptyGroupTitle": "Empty or disabled groups",
      "emptyGroupBody": "A group with no enabled destinations cannot deliver. RUBISE records a safe skipped result and does not invent a fallback recipient.",
      "groupHistoryTitle": "History after configuration changes",
      "groupHistoryBody": "History keeps safe destination and group name snapshots for its retention window without retaining service credentials.",
      "rulesPurposeTitle": "Event routing rules",
      "rulesPurposeBody": "Rules decide which devices or groups receive each structured event. They do not match rendered message titles.",
      "ruleTargetsTitle": "Targets and duplicate protection",
      "ruleTargetsBody": "Select only recipients that need the event. Direct devices and groups may resolve to the same endpoint; routing applies duplicate protection per event and destination.",
      "ruleSeverityTitle": "Event severity",
      "ruleSeverityBody": "Severity affects device behavior unless a more specific event or Message Editor override exists.",
      "entryTriggeredBoundary": "Entry delay is only a pre-trigger warning. If the alarm transitions to Triggered, RUBISE independently creates and routes Alarm Triggered. Entry Delay must never suppress or substitute for it.",
      "ruleTemplateDifferenceTitle": "Routing rules versus templates",
      "ruleTemplateDifferenceBody": "Rules answer who receives an event. Message Editor answers what they see and can override delivery behavior.",
      "remindersIntro": "Still-triggered reminders report that an alarm remains Triggered. They are separate from the initial Alarm Triggered notification and sensor-only alerts.",
      "activityGatedTitle": "Require new activity",
      "activityGatedBody": "A reminder is sent only after qualifying new sensor activity while the alarm remains triggered.",
      "timerModeTitle": "Timer reminder",
      "timerModeBody": "When new activity is not required, remind on the configured interval. The message focus remains how long the alarm has been triggered.",
      "earlyActivityTitle": "Activity before the interval",
      "earlyActivityBody": "Activity can be observed before a reminder is due. The engine waits for the configured timing gate instead of sending uncontrolled duplicates.",
      "reminderRepeatTitle": "Repeat and maximum count",
      "reminderRepeatBody": "Repeat timing controls later reminders. A maximum limits sends; zero can continue until resolution where the UI states that behavior.",
      "reminderEscalationTitle": "Reminder versus escalation",
      "reminderEscalationBody": "Reminders keep current recipients informed. Escalation can contact additional recipients or fire an automation event after another delay.",
      "escalationIntro": "Escalation runs only when an alarm or SOS incident remains unresolved after its delay. Immediate targets are notified first.",
      "alarmEscalationTitle": "Alarm escalation",
      "alarmEscalationBody": "Configure delay, severity, additional targets, optional event, repeat interval, and maximum repeats for unresolved alarms.",
      "sosEscalationTitle": "SOS and Duress escalation",
      "sosEscalationBody": "SOS escalation is independent. Silent Duress can reveal emergency status, so choose trusted targets and test the workflow.",
      "escalationTargetsTitle": "Additional targets",
      "escalationTargetsBody": "Escalation targets are contacted after the delay and do not replace immediate event targets.",
      "escalationEventTitle": "Home Assistant event",
      "escalationEventBody": "An optional event lets advanced automations react. Use a stable name and avoid secrets in payloads.",
      "escalationSafety": "Escalation can notify additional people or reveal SOS state. Test delays, repeat limits, recipients, and listeners.",
      "actionableIntro": "Actionable notifications add commands such as Disarm or Open RUBISE. Requests still pass through RUBISE authorization and state checks.",
      "actionableOptionalTitle": "Optional by design",
      "actionableOptionalBody": "A notification can remain informational. Enable actions only where remote control is appropriate.",
      "disarmActionTitle": "Disarm and PIN verification",
      "disarmActionBody": "PIN-protected Disarm opens the secure RUBISE flow. PINs are never stored in templates or Notification History.",
      "durableActionsTitle": "Durable PIN-protected actions",
      "durableActionsBody": "A newer notification or visual replacement does not invalidate an older PIN-protected action. A valid PIN and current state decide the result.",
      "noPinActionsTitle": "Actions without a PIN",
      "noPinActionsBody": "No-PIN actions require explicit configuration and limited scope; they must not become reusable permanent controls.",
      "sosActionsTitle": "SOS incident actions",
      "sosActionsBody": "SOS acknowledge or clear actions use the incident-control policy and configured authorization path.",
      "openRubiseTitle": "Open RUBISE",
      "openRubiseBody": "Open RUBISE navigates to the relevant panel. It does not itself change alarm or incident state.",
      "compatibilityTitle": "Compatibility mode",
      "compatibilityBody": "Send lifecycle messages separately for devices with limited replacement support.",
      "replaceIncidentTitle": "Replace per incident",
      "replaceIncidentBody": "A higher lifecycle stage can visually replace an earlier stage. Alarm Triggered must remain newer than Entry Delay.",
      "clearReplaceTitle": "Clear then replace",
      "clearReplaceBody": "Clear the prior display before sending the newer stage without invalidating durable actions or history.",
      "actionSecurityWarning": "Treat actionable notifications as remote controls. Prefer PIN protection, trusted devices, and the least powerful action set required.",
      "editorIntro": "Message Editor customizes registered event titles, bodies, behavior, receipt policy, and actions without changing routing rules.",
      "languageTemplatesTitle": "Language templates",
      "languageTemplatesBody": "Edit one event and language at a time. Device language selects the rendered catalog and missing custom text follows the fallback chain.",
      "deviceTemplatesTitle": "Device-specific templates",
      "deviceTemplatesBody": "A device override can specialize one endpoint. Keep overrides rare so shared wording remains maintainable.",
      "templateFallbackDiagram": "device override\n  -> language event override\n  -> base event template\n  -> safe built-in fallback",
      "editorDeliveryTitle": "Delivery behavior override",
      "editorDeliveryBody": "Inherit keeps normal behavior. Explicit Silent, Vibrate, or Sound overrides that event template and is recorded in history.",
      "editorReceiptTitle": "Receipt policy override",
      "editorReceiptBody": "Inherit uses the device policy. Request receipt asks supported Companion Apps for correlation events. Not requested avoids waiting.",
      "placeholderTitle": "Placeholders",
      "placeholderBody": "Use only placeholders listed for the event. Test missing optional context rather than silently inserting unrelated data.",
      "validationTitle": "Preview and validation",
      "validationBody": "Preview each language and test the intended device, long names, action labels, severity, behavior, and receipts.",
      "writingTitle": "Writing useful messages",
      "writingBody": "Lead with the lifecycle fact, then source and timing. For reminders, alarm duration is primary and sensor activity is supporting context.",
      "historyIntro": "Notification History is a short-retention operational record explaining why RUBISE selected a destination and what it could verify.",
      "historyGroupsTitle": "Groups and resolved devices",
      "historyGroupsBody": "A group send creates one record per resolved device and preserves the original route.",
      "historyReceiptsTitle": "Service acceptance versus receipt",
      "historyReceiptsBody": "Accepted means Home Assistant completed the service call. Confirmed by Companion means a correlated app event arrived. Neither proves human reading.",
      "historyDismissedTitle": "Received and cleared events",
      "historyDismissedBody": "Supported received and cleared timestamps are device interaction evidence. Cleared may mean dismissal or replacement.",
      "historyRetentionTitle": "Retention and clearing",
      "historyRetentionBody": "Clearing removes only notification delivery records, not Alarm History, SOS history, configuration, or incidents.",
      "historyPrivacyTitle": "Message preview and privacy",
      "historyPrivacyBody": "Preview storage is off by default. PINs, action tokens, credentials, tag IDs, coordinates, service secrets, and raw payloads must never be stored.",
      "testingIntro": "Test from simple delivery through lifecycle behavior. A basic test does not prove alarm routing, override, actions, or receipts.",
      "securityIntro": "Notifications can expose household state and provide remote control. Apply least privilege to recipients, actions, previews, and urgent overrides."
    },
    "quickSetup": {
      "enable": {
        "title": "Enable notification delivery",
        "description": "Turn on Notifications and confirm Home Assistant notify services are available."
      },
      "discover": {
        "title": "Discover or add devices",
        "description": "Register each intended notify service and give it a clear name."
      },
      "configureDevice": {
        "title": "Configure each device",
        "description": "Set language, default mode, severity behavior, receipt policy, and necessary platform overrides."
      },
      "basicTest": {
        "title": "Send a basic test",
        "description": "Confirm Home Assistant accepts the service call and the intended endpoint receives it."
      },
      "groups": {
        "title": "Build recipient groups",
        "description": "Create reusable groups and verify every member is enabled."
      },
      "rules": {
        "title": "Assign event rules",
        "description": "Choose recipients and severity for registered events."
      },
      "reminders": {
        "title": "Configure reminders",
        "description": "Choose timer-only or activity gating, repeat timing, and limits."
      },
      "escalation": {
        "title": "Add escalation carefully",
        "description": "Select delayed additional targets, optional events, and bounded repeats."
      },
      "actionable": {
        "title": "Enable required actions",
        "description": "Prefer PIN-protected actions and test rejection as well as success."
      },
      "editor": {
        "title": "Customize messages",
        "description": "Preview translations, placeholders, behavior, receipt policy, and actions."
      },
      "history": {
        "title": "Verify Notification History",
        "description": "Check per-device attempts, routes, acceptance, receipts, failures, and skips."
      }
    },
    "tests": {
      "basic": {
        "title": "Basic device delivery",
        "description": "Send one ordinary test to every configured device."
      },
      "severity": {
        "title": "Severity behavior",
        "description": "Test Info, Warning, Critical, and Emergency mappings."
      },
      "override": {
        "title": "Sound and volume override",
        "description": "Verify urgent events on the real phone with its focus and volume settings."
      },
      "group": {
        "title": "Group expansion",
        "description": "Confirm one history result for every resolved device."
      },
      "lifecycle": {
        "title": "Entry Delay to Alarm Triggered",
        "description": "Allow entry delay to expire and verify a separate Alarm Triggered notification and history record."
      },
      "reminder": {
        "title": "Still-triggered reminder",
        "description": "Verify timing, activity gating, alarm-focused wording, and stop behavior."
      },
      "escalation": {
        "title": "Escalation delay and repeats",
        "description": "Verify additional targets, event firing, interval, and maximum count."
      },
      "actionable": {
        "title": "Action authorization",
        "description": "Test valid and invalid PINs, state rejection, durable older actions, and incident control."
      },
      "editor": {
        "title": "Template fallback",
        "description": "Test languages, long labels, missing context, and behavior overrides."
      },
      "receipt": {
        "title": "Receipt correlation",
        "description": "Verify supported received or cleared events match the right row; missing receipts remain unknown."
      }
    },
    "historyResults": {
      "accepted": {
        "title": "Accepted",
        "description": "Home Assistant completed the notify-service call. This does not prove phone display or human reading."
      },
      "failed": {
        "title": "Failed",
        "description": "RUBISE attempted the request, but it failed or timed out. The explanation is sanitized."
      },
      "skipped": {
        "title": "Skipped",
        "description": "RUBISE intentionally did not submit this destination because it was disabled, empty, filtered, deduplicated, or superseded."
      },
      "pending": {
        "title": "Pending",
        "description": "The request started but has no final service outcome yet."
      },
      "interrupted": {
        "title": "Interrupted",
        "description": "RUBISE restarted or reloaded before the outcome was known."
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "Nothing was sent",
        "description": "Check the global switch, event rule, device, notify service, group membership, and skipped history."
      },
      "triggerMissing": {
        "title": "Entry Delay arrived but Alarm Triggered did not",
        "description": "Confirm the alarm reached Triggered and Alarm Triggered is enabled and routed. Entry Delay is never a substitute."
      },
      "noSound": {
        "title": "The phone stayed silent",
        "description": "Check resolved behavior, severity mapping, channel, focus mode, volume, and platform restrictions."
      },
      "overrideMissing": {
        "title": "Volume override did not apply",
        "description": "Verify selected severity, effective Sound behavior, platform support, and history details."
      },
      "partialGroup": {
        "title": "Only part of a group received it",
        "description": "Filter by group and compare each device for disabled, skipped, failed, or unsupported results."
      },
      "actionsMissing": {
        "title": "Notification actions are missing",
        "description": "Confirm the event and device support actions and the send used an actionable path."
      },
      "actionRejected": {
        "title": "An action was rejected",
        "description": "Check PIN authorization, lockout, current state, permissions, and no-PIN scope."
      },
      "olderAction": {
        "title": "An older action still works",
        "description": "This is expected for durable PIN-protected actions; valid PIN and current state decide the result."
      },
      "editorOverride": {
        "title": "Message Editor behavior differs",
        "description": "An explicit event override precedes device defaults. Choose Inherit to restore normal resolution."
      },
      "acceptedNotReceived": {
        "title": "History says Accepted but the phone did not show it",
        "description": "Accepted only means Home Assistant accepted the call. Check network, app registration, OS restrictions, channels, and permissions."
      },
      "receiptMissing": {
        "title": "No Companion receipt appeared",
        "description": "Support varies. Confirm receipt was requested and inspect unmatched diagnostics. Absence is unknown, not proof of failure."
      }
    },
    "security": {
      "pin": "PINs are validated only through secure alarm or incident flows and never belong in templates, previews, history, or diagnostics.",
      "tokens": "Action signatures, webhook URLs, service credentials, and raw payloads are excluded from user-facing history and help metadata.",
      "receipts": "Companion receipts confirm a correlated app event, not that a person read or understood a message.",
      "coordinates": "Notifications and their history must not store GPS coordinates or tracker payloads.",
      "sharedDevices": "Review shared tablets, groups, escalation targets, and previews because messages can reveal household and security information."
    }
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "Storage {used}; recovery {recovery}; free {free}",
      "capacityForecast": "Journal growth {daily}/day; reserve runway {days} days (no reclamation)",
      "capacityWarning": "Storage may reach its journal reserve within 7 days.",
      "pendingMutations": "Pending {count}; estimated size {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "Export fits importer limits.",
      "importWarning": "Export is near or outside importer limits, or compatibility is unknown.",
      "importNearLimit": "Export fits but is near an importer size limit.",
      "importIncompatible": "Export does not meet the current importer limits or schema.",
      "importUnknown": "Export compatibility is unknown because the HTTP limit is unavailable."
    }
  }
};
