export default {
  "cameras": {
    "title": "Cameras",
    "intro": "Use camera sightings as alarm watchmen and alerts. Home Assistant governeth the living picture.",
    "monitor": "Monitor",
    "manage": "Manage",
    "noPreview": "No preview yet",
    "refreshPreview": "Refresh still",
    "eventStills": "Detection stills",
    "eventStillAlt": "Camera detection still",
    "captureQueued": "Still capture queued.",
    "captureFailed": "Capture failed",
    "captureInterval": "Automatic preview",
    "captureOnDetection": "Capture a still upon this sighting",
    "previewOff": "Automatic preview off",
    "genericMediaOnly": "Generic Camera showeth video, not detection events. The camera state 'idle' telleth not of motion nor a person. Add a vendor or ONVIF detection source, or choose a living HA entity below.",
    "availableDetectionSources": "Home Assistant detection sources",
    "chooseDetectionSource": "Choose a detection source",
    "sameDevice": "Same device",
    "sameDeviceSources": "unmapped sources on this HA engine",
    "noPublishedSources": "Home Assistant hath published no detection entities. A camera's picture alone cannot yield person detection.",
    "catalogSafety": "New sources begin as diagnostics only. Choose an exact person source and alarm zone ere thou enable alarm use.",
    "refreshPartial": "The change may be saved, yet camera status could not be refreshed. Refresh the page ere thou try anew.",
    "snapshotSourceFailed": "Home Assistant could not fetch a still. See to the camera's Still Image URL or stream source in Home Assistant.",
    "snapshotNotSupported": "This camera hath no working snapshot source. Appoint a still-image provider in Home Assistant or use ONVIF snapshots.",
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
    "mobileAccess": "Who may behold this camera",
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
    "save": "Seal It",
    "saved": "Camera settings saved.",
    "close": "Draw the Curtain",
    "working": "Working...",
    "empty": "No cameras are yet tended.",
    "noDetections": "No detection sources are appointed. Add a fitting Home Assistant entity.",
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
      "safeDefaults": "Event topics begin as diagnostics only. Choose an alarm input outright after enrolment.",
      "clockProblem": "The camera's clock doth err or cannot be read, wherefore RUBISE heedeth not its sightings. Set the camera's date and hour, then prove a living sighting.",
      "haTransportGuidance": "In Home Assistant, open Settings > Devices & services > ONVIF > Configure. For Tapo C200, try RTSP transport UDP first; UDP multicast also bore Person events in one test, whilst TCP/HTTP did not. RTSP transport governeth video, so prove a living Person event for each camera ere alarm use."
    },
    "enable": "Enable",
    "disable": "Disable",
    "discoveryUnavailable": "Camera discovery is not to be had. Tended camera sightings remain astir.",
    "exclude": "Exclude",
    "restore": "Restore",
    "forget": "Forget",
    "forgetConfirm": "Forget this camera and any stored direct ONVIF credentials for ever?",
    "reconcile": "Refresh capabilities",
    "lastDetection": "Last detection",
    "takeSnapshot": "Take snapshot",
    "snapshotLoading": "Loading snapshot",
    "observedLive": "Live activity observed",
    "advertisedOnly": "Available, not yet observed",
    "neverObserved": "No detection stirrings are yet recorded",
    "inferredType": "Type inferred from name",
    "useForAlerts": "Sensor Alerts",
    "useForAlarm": "Alarm trigger",
    "motionWarning": "Common motion may be roused by insects, beasts, or a camera's tenderness. Prove true events ere thou use it for the alarm.",
    "advancedSource": "Source details and manual mapping",
    "addOrRepairSource": "Add or mend a detection source",
    "snapshotAlt": "Camera setup snapshot",
    "snapshotUnavailable": "Home Assistant giveth no snapshot proxy for this camera.",
    "snapshotFailed": "The snapshot request hath failed; camera detection is unharmed.",
    "snapshotPrivacy": "RUBISE keepeth not this setup preview.",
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
    "manualMediaNote": "Video-only sources yield no detections. Bind a binary sensor or event entity for alarm use.",
    "error": "The camera deed could not be done.",
    "errors": {
      "camera_zone_required": "Choose a zone ere thou use this detection for the alarm.",
      "camera_event_type_required": "Write the exact source event type ere thou use this event for alerts or alarms.",
      "camera_detection_entity_missing": "The detection entity is not now to be had in Home Assistant.",
      "camera_detection_source_conflict": "This detection source is already given to another camera channel.",
      "sensor_binding_conflict": "This entity is already bound to another tended watchman.",
      "camera_save_failed": "The camera settings could not be saved. No changes were made.",
      "camera_test_already_active": "A camera detection test playeth already. Stop it first.",
      "onvif_endpoint_invalid": "Write a true local ONVIF host and port.",
      "onvif_credentials_invalid": "Write the camera's username and password.",
      "onvif_dependency_unavailable": "The optional ONVIF library could not be installed. Home Assistant camera detections are unharmed.",
      "onvif_connect_timeout": "The ONVIF camera answered not in time.",
      "onvif_connect_failed": "Could not join the ONVIF camera. See to its address and credentials.",
      "onvif_probe_busy": "Too many camera connection tests play at once. Try again anon.",
      "onvif_discovery_unavailable": "Local ONVIF discovery is not to be had; write the camera's address by hand.",
      "onvif_discovery_failed": "ONVIF discovery hath failed; write the camera's address by hand.",
      "onvif_already_in_home_assistant": "This ONVIF camera is already set in Home Assistant. Use its HA entities instead.",
      "onvif_endpoint_already_managed": "RUBISE already tendeth this ONVIF endpoint.",
      "onvif_ptz_unsupported": "This camera profile serveth not safe continuous PTZ motion.",
      "onvif_ptz_busy": "Another PTZ motion is yet underway.",
      "onvif_ptz_failed": "The PTZ command hath failed. Detection is unharmed.",
      "onvif_ptz_stop_failed": "The PTZ stop command hath failed. Look to the camera's aim; the device's own timeout should still its motion."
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
    "trigger": "Let saved readings rouse deeds",
    "queueDepth": "Queued messages",
    "overflow": "Dropped messages",
    "duplicates": "Duplicate commands",
    "expired": "Expired commands",
    "cleanup": "Pending topic cleanup",
    "retainedState": "Saved broker state"
  },
  "meta": {
    "id": "x-shakespearean",
    "label": "Shakespearean-ish",
    "nativeLabel": "Shakespearean-ish",
    "category": "fun",
    "description": "A grand security playhouse of watchmen, heralds, players and grave counsellors, written by hand in Early Modern English.",
    "styleGuide": "Write the whole thought as a player upon Shakespeare's stage would speak it, with sound thou/thee grammar and hath/doth forms. Sensors are watchmen, notifications are heralds. Alarm, SOS, smoke and gas messages say plainly what happened. Help pages stay English. Keep every negation, condition, number, placeholder and product name, and add no decorative openers.",
    "examples": [
      {
        "source": "System ready",
        "output": "The stage is set; all standeth ready."
      },
      {
        "source": "Alarm triggered",
        "output": "Peril bell soundeth!"
      },
      {
        "source": "Save settings",
        "output": "Seal These Ordinances"
      },
      {
        "source": "View alarm history",
        "output": "Behold the Watchman's Chronicle"
      }
    ]
  },
  "credentialManager": {
    "title": "Credential Manager",
    "errors": {
      "enrollmentFailed": "The credential enrolment could not be finished.",
      "enrollmentStatusFailed": "The enrolment's state could not be refreshed.",
      "activityLoadFailed": "The credential deeds could not be fetched.",
      "activityCleanupFailed": "The sweeping of credential deeds could not be finished.",
      "policyTestFailed": "The credential policy test could not be finished.",
      "readerPolicySaveFailed": "The credential reader's policy could not be sealed.",
      "defaultsSaveFailed": "The credential defaults could not be sealed.",
      "bindingSaveFailed": "The credential reader binding could not be sealed.",
      "bindingRemoveFailed": "The credential reader binding could not be removed.",
      "haDiscoveryFailed": "The search for Home Assistant readers could not be finished.",
      "esphomeDiscoveryFailed": "The search for ESPHome readers could not be finished.",
      "haReaderAddFailed": "The Home Assistant reader would not be added.",
      "readerRestoreFailed": "The credential reader would not be restored.",
      "readerLifecycleFailed": "The credential reader's life-change could not be finished.",
      "fingerprintPreviewFailed": "The fingerprint protection preview could not be fetched.",
      "fingerprintOperationFailed": "The fingerprint protection deed could not be finished.",
      "alarm_not_disarmed": "Disarm the alarm ere thou beginnest a trial.",
      "test_busy": "Another trial or enrollment is afoot. Try again when it is done."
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
      "forgetReader": "Forget the stale reader",
      "configureBehavior": "Configure reader behavior",
      "addOverride": "Add override",
      "removeOverride": "Remove override",
      "close": "Draw the Curtain",
      "previous": "Previous",
      "next": "Next",
      "applyFilters": "Apply filters",
      "runSafeTest": "Run a safe test",
      "cleanupNow": "Sweep now",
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
      "orphaned": "Left an orphan",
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
      "inheritHelp": "Use the next appointed policy in the chain of precedence.",
      "identifyHelp": "Chronicle who showed the credential, yet grant no leave nor work the alarm.",
      "authenticateHelp": "Make a brief leave of one use for the next fitting hand-wrought alarm deed.",
      "directHelp": "Ask the appointed alarm deed forthwith, once all access and reader proofs pass."
    },
    "companion": {
      "title": "Personal Companion devices",
      "description": "Give trusted Companion App notification targets to RUBISE users, and choose how guarded alarm deeds are approved. Credential Manager is the fount of truth for this trust.",
      "empty": "No Companion App notification targets are enrolled. Discover one from Devices first.",
      "configure": "Configure security",
      "check": "Check readiness",
      "saved": "The companion device's security is sealed.",
      "ready": "The secure device approval standeth ready.",
      "notReady": "The secure device approval is not ready: {{reason}}.",
      "reason": "Readiness: {{reason}}",
      "unassigned": "Unassigned",
      "assignedUser": "Assigned RUBISE user",
      "chooseUser": "Choose a user",
      "usageProfile": "Device usage profile",
      "secureApproval": "Secure device approval",
      "secureApprovalHelp": "Permit this personal device to approve a fitting notification deed once the device hath proven its bearer. The grant serveth once, liveth briefly, and is bound to this device, user, deed, and incident.",
      "defaultPolicy": "Default protected-action policy",
      "pinFallback": "Permit the RUBISE PIN as understudy",
      "pinFallbackHelp": "Make the old PIN deed when secure approval cannot safely be offered. A security mismatch or replay never falleth back once the button is tapped.",
      "actionOverrides": "Per-action overrides",
      "securityWarning": "Assign only a personal device that this user holdeth. Shared alarm tablets and notice-only devices cannot approve guarded deeds.",
      "sosUnchanged": "SOS acknowledgement and clearing keep their present RUBISE PIN and trusted-device policies; this ordinance doth not widen SOS power.",
      "unassign": "Unassign device",
      "dialogTitle": "Secure actions — {{name}}",
      "userSummary": "{{count}} assigned Companion device(s)",
      "profiles": {
        "personal": "Personal",
        "shared_alarm_interface": "Alarm Panel",
        "notification_only": "Notification Only"
      },
      "profileHelp": {
        "personal": "A device ruled by one appointed user. Fit for secure device approval.",
        "shared_alarm_interface": "A shared alarm control. It may receive notices but cannot play one user for secure approval.",
        "notification_only": "Receiveth notices alone and cannot approve guarded deeds."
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
      "linkedHelp": "Only controls bodily or in reason tied to this reader may spend the leave. A devoted tended reader tieth to RUBISE's own alarm controls; a tended alarm panel tieth to itself. For other untied readers, use Selected controls.",
      "selectedHelp": "Only the checked RUBISE or Home Assistant controls may spend the leave.",
      "anyHelp": "Any served living RUBISE or Home Assistant alarm control may spend it. Background automations and administrative deeds stay without.",
      "manualCompatibility": "Advanced: legacy or external control IDs"
    },
    "defaults": {
      "title": "Credential defaults",
      "help": "Choose what each credential commonly doth on every fitting reader. A particular credential-and-reader override yet prevaileth."
    },
    "discovery": {
      "title": "Find readers",
      "help": "Find Home Assistant devices that send tag_scanned events, and tended ESPHome readers. New readers begin disabled and Identify only. A Home Assistant reader may also be safely learned when its first scan cometh.",
      "scan": "Find likely readers",
      "scanning": "Seeking readers…",
      "showAll": "Show all HA devices",
      "unknownIntegration": "Unknown integration",
      "notAdded": "Not added",
      "added": "Added",
      "add": "Add disabled",
      "manual": "Advanced: add by Home Assistant device ID",
      "deviceId": "Home Assistant device ID",
      "working": "At work…",
      "actionFailed": "The reader's life-change could not be finished.",
      "noEsphomeReaders": "No free or unlinked ESPHome credential readers were found.",
      "actions": {
        "add_to_reader_bindings": "Add to Reader Bindings",
        "open": "Open reader",
        "enable": "Enable reader",
        "restore": "Restore reader",
        "forget_and_add": "Forget suppression and add",
        "retire_and_add": "Retire the stale binding and add",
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
      "safeFallbackHelp": "Used only when neither a credential-and-reader override nor the reader's custom chooseth a manner.",
      "overrides": "Credential and reader overrides",
      "overridesHelp": "Use these only when one credential should play otherwise at one reader. Pair overrides prevail over the credential's custom; orphaned overrides stay seen but cannot grant authority.",
      "pairHelp": "This exception serveth only the credential and reader named above. Remove it to return to the credential's custom.",
      "inactiveGroup": "Unavailable, removed, and orphaned",
      "retiredHelp": "This reader is kept for audit and the sight of orphaned policy. It cannot identify, grant leave, enrol, or perform deeds.",
      "exactBindingRequired": "Choose a present Reader Binding with a proven reader identity ere fingerprint enrolment beginneth.",
      "physicalManagedByEsphome": "The physical reader is tended by ESPHome Manager",
      "physicalManagedByEsphomeHelp": "Firmware, module security, recovery, replacement, and hardware diagnostics are governed in ESPHome Manager. Credential Manager but tendeth the ties of reason and enrolment.",
      "openEsphomeManager": "Open ESPHome Manager",
      "availableUnlinked": "Available / Unlinked ESPHome Readers",
      "availableUnlinkedHelp": "Ponder tended ESPHome readers that are not tied to a present Reader Binding, need lifecycle mending, or are offline.",
      "chooseExactBinding": "Choose thou an exact Reader Binding",
      "templatePolicy": "Existing templates",
      "templatePolicyErase": "Erase templates and enrol anew",
      "templatePolicyAdopt": "Keep and adopt living templates (live match)",
      "templatePolicyFresh": "Enroll into the next empty slot",
      "templateInventory": "The module's inventory: {{occupied}} of {{capacity}} slots are filled.",
      "templatePolicyHelp": "Adopt a living match only after the matched slot is shown; slot numbers never give ownership. Erase striketh every template on the module, even fingerprints already given to users.",
      "templatePolicyAdoptMatched": "Slot {{slot}} is matched. Choose the user and label. A slot number alone giveth no ownership.",
      "templatePolicyAdoptConfirm": "Adopt matched template",
      "chooseAdoptUser": "Choose who owneth this fingerprint",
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
      "policySummary": "Manner: {{behavior}} · Proof: {{verification}} · Utmost power: {{capability}}"
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "This firmware useth a guarded reflashing. Open the linked ESPHome Builder definition, complete the named flash stage, then return when the reader reconnecteth.",
      "title": "Fingerprint module protection",
      "failure": "The protection check hath failed: {{reason}}",
      "working": "At work…",
      "refreshingStatus": "Refreshing firmware status…",
      "statusReady": "The fingerprint reader's firmware and Grow module stand ready for enrolment.",
      "credentialsRestored": "The module's authorization credentials are proven and restored. Refresh readiness ere enrolment.",
      "freshEnrollmentRequired": "Every fingerprint must be enrolled anew upon the new module. The old slot numbers are not to be trusted.",
      "appearsFactoryDefault": "Seemeth fresh from the maker",
      "inventoryCount": "Verified template count: {{count}}",
      "setupWarnings": "Grow hardware cannot prove itself truly new. RUBISE shall change this module's password and address for good, and the new credentials shall live only in the encrypted local vault. Stock or factory settings cannot use it whilst protection is on. Disable protection whilst the module is online ere thou movest it to another controller. Lose both vault and module credentials, and only the maker's recovery or a new module may serve. Setup neither enrolls nor erases fingerprint templates.",
      "setupAcknowledgement": "I understand the module shall be locked to this RUBISE house until protection is disabled whilst online.",
      "freshEnrollmentAcknowledgement": "I understand former fingerprint bindings shall be suspended, and every finger must be enrolled anew.",
      "credentialsAcknowledgement": "Seal these credentials only after living authentication and inventory proof succeed.",
      "detection": {
        "factory_empty": "It seemeth fresh from the maker and empty. Ready for guarded setup.",
        "factory_with_templates": "Factory credentials pass, yet templates dwell within. Setup is barred until replacement or adoption is reviewed.",
        "known_protected": "The vaulted authorization tuple doth authenticate this module.",
        "known_recoverable": "A kept authorization tuple for this same module binding doth authenticate it. Recovery keepeth its templates, slots, generation, and bindings.",
        "credentials_required": "The module speaketh, yet none of RUBISE's known authorization tuples authenticate it.",
        "unreachable": "The module answered not the bounded, read-only probes.",
        "unsupported": "This firmware cannot perform guarded module setup.",
        "ambiguous": "The module answered in riddles. Examine the diagnostics ere thou changest security."
      },
      "credentialResults": {
        "restore_known_binding": "The credentials match this reader's trusted module binding.",
        "setup_empty": "The credentials authenticate an empty module. RUBISE shall put new guarded ones in their place.",
        "inventory_review_required": "The credentials pass, yet the inventory cannot inherit this binding. Review replacement or adoption."
      },
      "credentials": {
        "password": "Current module password",
        "passwordHelp": "Just eight hexadecimal digits. It is proven once and never returned to the browser.",
        "address": "Current module address",
        "addressHelp": "Just eight hexadecimal digits. The common factory address: FFFFFFFF."
      },
      "states": {
        "unknown": "Fingerprint readiness is not yet confirmed. Refresh or examine the reader in ESPHome Manager.",
        "offline": "The fingerprint reader slumbereth offline.",
        "ha_actions_disabled": "Home Assistant barreth the deeds this ESPHome device sends. Open Settings > Devices & services > ESPHome, open this device's configuration, and enable ‘Allow the device to perform Home Assistant actions’.",
        "ha_actions_unknown": "RUBISE could not prove the Home Assistant action permission for this ESPHome device. Confirm its ESPHome integration entry yet owneth the device, is loaded, and permitteth Home Assistant actions.",
        "esphome_entry_unavailable": "The reader's ESPHome integration entry is not loaded. Reload it, and confirm the node returneth.",
        "action_registration_pending": "The reader is online, yet the needed Home Assistant actions are still registering. Wait awhile, then refresh firmware status.",
        "firmware_update_required": "The installed firmware cannot answer a fingerprint status request on demand. Reflash it with a present RUBISE definition.",
        "firmware_response_timeout": "RUBISE asked a fresh firmware manifest, but the reader did not answer in time. Check HA action permission, the link, and the generated status action.",
        "component_failed": "The fingerprint module did not answer over UART. Join ESP32 TX to module RX and ESP32 RX to module TX, with a common ground and 57,600 baud. The UART signals use 3.3 V logic, yet that is not perforce the module's supply: give module V+ the voltage its datasheet asketh (often 5 V for optical 300-slot Grow modules). Join not TX to TX.",
        "revision_stale": "The reader's settings changed after this box was opened. Review the present state and begin the deed anew.",
        "preview_required": "This confirmation hath lapsed or no longer matcheth the reader. Begin anew from the present reader card.",
        "service_rejected": "Home Assistant refused the fingerprint action's burden. Reload RUBISE and retry Recover. Should it persist, reflash the reader YAML.",
        "firmware_manifest_unavailable": "The reader hath published no compatible firmware manifest.",
        "firmware_mismatch": "The living firmware matcheth not the appointed fingerprint security method.",
        "native_stage2_required": "Native protection stage 1 is in place. Flash stage 2 ere enrolment or authentication.",
        "native_stage2_ready": "Native two-flash guard, stage 2, standeth astir.",
        "protected_verified": "This reader is bound to its proven physical fingerprint module.",
        "provisioning_required": "Protection is enabled, yet the module must be secured ere fingerprints may authorize deeds.",
        "provisioning": "The module's security is being furnished. Fingerprint authorization remaineth barred.",
        "disabling": "The module is being returned to factory security. Fingerprint authorization remaineth barred until the change is surely kept.",
        "verification_unavailable": "The last module proof could not be finished. Use Recover ere thou usest fingerprints.",
        "verification_required": "The firmware is connected, yet the vaulted module credential is not authenticated in this boot. Use Recover.",
        "replacement_suspected": "The connected module proved not the expected identity. Fingerprint authorization is held in quarantine.",
        "inventory_mismatch": "The module's slot inventory changed unlooked-for. Review the module ere thou restorest fingerprint access.",
        "recovery_required": "The local protection secret is not to be had, or a broken deed needeth an administrator's recovery. Grow modules cannot be reset by software without a valid current password; use the maker's recovery, or replace the module if no vaulted candidate authenticates.",
        "unprotected": "The module binding is disabled. Another module with matching filled slots may be accepted."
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
        "recover": "Set up or mend fingerprint reader",
        "replace": "Replace fingerprint module",
        "disable": "Disable fingerprint protection",
        "setup_new": "Protect and set up module",
        "setup_with_templates": "Set up and ponder saved fingerprints",
        "reconnect_existing": "Reconnect registered fingerprint module",
        "restore_credentials_input": "Enter module authorization credentials",
        "restore_credentials": "Restore verified module credentials",
        "slots": "Saved fingerprint slots",
        "delete_slot": "Delete saved fingerprint slot"
      },
      "previews": {
        "provision": "RUBISE shall keep the templates truly present, set a private module password and address, prove the slot inventory, and bind credentials to this module.",
        "verify": "RUBISE shall authenticate the present module and compare its capacity, security level, and whole slot inventory with the guarded record.",
        "recover": "RUBISE shall first try the present secret, the kept partial pairs, and unquarantined local recovery entries left by broken deeds. These checks are read-only; the module NVM is changed only after one authenticates. Fingerprints stay barred until the final proof succeedeth.",
        "replace": "RUBISE shall forge a new module binding generation. All former fingerprint credentials shall be suspended and need fresh enrolment.",
        "disable": "RUBISE shall authenticate the module, reset its password and address to factory, then permit old slot-only matching. This lesseneth the guard against replacement.",
        "setup_new": "This empty module passed with a known factory profile. Confirm ere RUBISE forgeth a new binding and installeth random credentials.",
        "setup_with_templates": "This newly-seen module passed with a known factory profile and holdeth saved fingers. RUBISE shall guard it without erasing templates, then open the review.",
        "reconnect_existing": "The factory-passed inventory matcheth this reader exactly. RUBISE shall restore the guarded tuple and keep its binding, generation, and assignments.",
        "restore_credentials_input": "Write a known current password and address. RUBISE proveth them read-only ere it offereth to seal aught.",
        "restore_credentials": "The offered tuple passed in this boot. Confirm the veiled result ere thou restorest the vault entry or guardest an empty module.",
        "slots": "RUBISE shall authenticate the guarded module and read its whole inventory. This changeth not the module.",
        "delete_slot": "Review this unbound template ere thou strikest it. Bound credentials must be removed in Credential Manager."
      },
      "slots": {
        "summary": "{{occupied}} of {{capacity}} slots occupied",
        "empty": "{{count}} empty slots",
        "bindingSummary": "{{bound}} bound · {{unbound}} unbound",
        "slot": "Slot {{slot}}",
        "bound": "Bound to {{name}}. Remove it in Credential Manager forthwith.",
        "unbound": "Unbound physical template",
        "delete": "Delete",
        "deleteWarning": "Wilt thou strike the fingerprint template in slot {{slot}}? This cannot be undone.",
        "none": "The module keepeth no fingerprint templates.",
        "deleted": "The fingerprint slot is struck, and the proven inventory updated.",
        "identifyAssign": "Identify and assign"
      },
      "reconciliation": {
        "ready": "The module is proven of its own accord.",
        "recovered": "A broken module protection was recovered of its own accord.",
        "factory_reconnect_required": "The registered module useth factory authorization and needeth thy reconnect confirmation.",
        "factory_empty": "This module seemeth fresh from the maker and standeth ready for setup.",
        "factory_with_templates": "This module seemeth factory-fresh, yet keepeth fingerprints that crave review.",
        "inventory_mismatch": "The saved fingerprint inventory matcheth not this registered module.",
        "credentials_required": "The module speaketh, yet no known authorization tuple passeth.",
        "unreachable": "The module answered not the bounded authorization checks.",
        "ambiguous": "The module answered, yet its state could not be safely judged.",
        "known_protected": "The registered RUBISE authorization tuple hath passed.",
        "known_recoverable": "A saved recovery credential passed. Confirm recovery ere thou usest this reader.",
        "unsupported": "The installed firmware serveth not this reconciling.",
        "disable_completed": "The broken protection-disabling finished of its own accord."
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
      "title": "Prove thy tags and fingerprints",
      "help": "This rehearsal proveth recognition readiness and the policy in force. It never enrolleth a credential nor worketh the alarm.",
      "ready": "Ready",
      "needsAttention": "Craveth thy heed",
      "testing": "Testing, anon…",
      "scanHelp": "Scan a tag or finger, and learn whether it be known. Whilst the trial lasteth, scans at this reader but show a result here. They command not the alarm. All other readers serve as ever.",
      "start": "Begin the trial",
      "stop": "Halt the trial",
      "waiting": "We await a scan. Time that remaineth: {{time}}",
      "ended": "The trial is ended.",
      "endedArmed": "The trial is ended, for the alarm is disarmed no more. Scans serve again as they are wont.",
      "withoutScan": "Prove without a scan",
      "recognized": "'Tis known",
      "notRecognized": "'Tis not known",
      "refused": "Known, and yet refused",
      "outcome": "In common use: {{result}}",
      "failed": "The scan trial could not be begun or renewed.",
      "reasons": {
        "credentialDisabled": "This credential lieth disabled.",
        "userDisabled": "This person's account lieth disabled.",
        "access": "This person's access holdeth not at this hour.",
        "credentialKind": "This reader accepteth not a credential of this kind.",
        "role": "This person's role is not suffered at this reader.",
        "credentialReader": "This credential is not suffered at this reader.",
        "reader": "This reader is disabled, or trusted too little.",
        "action": "This deed is not permitted, or was never set.",
        "tagContent": "The tag's content hath changed or cannot be proved.",
        "fingerprintModule": "The fingerprint module could not vouch for this scan.",
        "tagReader": "This tag is not set for this reader.",
        "tagLimits": "The tag may not be used now. Look to its days, hours and last day in Plots and Cues."
      }
    },
    "add": {
      "help": "Make the credential in reason first. It stayeth idle till thou enrol or tie a reader alias.",
      "failed": "The credential could not be made."
    },
    "activity": {
      "title": "Credential activity",
      "loading": "Loading…",
      "records": "{{count}} records · page {{page}} of {{pages}}",
      "cleanupHelp": "Cleansing deeds need an admin PIN and Config Lock leave. Delete filtered needeth at least one filter in force.",
      "entry": "Credential activity",
      "actions": {
        "credential_authenticated": "Credential accepted",
        "credential_denied": "Credential denied",
        "credential_identity_denied": "Credential denied",
        "credential_identity_seen": "Credential recognized",
        "credential_identity_missing": "Unknown credential",
        "credential_identity_unknown_reader": "A scan from a stranger reader",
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
        "credential_enrollment_duplicate": "The credential is already enrolled",
        "credential_enrollment_mismatch": "The enrolment scans did not match",
        "credential_enrollment_wrong_device": "A scan from the wrong reader",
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
        "credential_scan_test_started": "Scan trial begun",
        "credential_scan_test_ended": "Scan trial ended",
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
      "title": "Tags that play deeds",
      "count_one": "{{count}} tag",
      "count": "{{count}} tags",
      "edit": "Amend in Plots and Cues",
      "purpose": "Wherefore is it?",
      "person": "Show who one is",
      "personHelp": "A tag, card or finger that armeth and disarmeth as that person.",
      "actions": "Play deeds",
      "actionsHelp": "A sticker or code that putteth out the lights, armeth Night and more. Thou settest it in Plots and Cues.",
      "homeAssistantTitle": "Home Assistant tags",
      "homeAssistantHelp": "RUBISE hath no settings for these. Home Assistant may already use them in an automation.",
      "giveActions": "Give it deeds",
      "makePersonal": "Make it personal",
      "open": "Show this tag",
      "loadFailed": "Home Assistant's tags could not be fetched.",
      "labelFailed": "The label could not be opened."
    }
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "The RUBISE Home Alarm stage hath failed to rise."
    },
    "tabs": {
      "overview": "Prologue",
      "users": "Dramatis Personae",
      "modes": "States of Vigil",
      "zones": "Guarded Quarters",
      "sensors": "The Watch",
      "mqttManager": "MQTT Messenger",
      "rfBridge": "RF Bridge Watch",
      "devices": "Stage Instruments",
      "recipes": "Plots and Cues",
      "esphomeManager": "ESPHome Artificer",
      "notifications": "Heralds",
      "sensorAlerts": "Watchmen's Cries",
      "sos": "Cries of Peril (SOS / Duress)",
      "system": "Stagecraft",
      "help": {
        "overview": "The present alarm status and setup summed.",
        "users": "PINs, roles, and credentials of the players.",
        "modes": "The manners of each arm mode.",
        "zones": "Watchman companies and quarters.",
        "sensors": "Tended alarm watchmen.",
        "sensorAlerts": "Per-watchman alert rules.",
        "sos": "Silent duress, panic sources, and cries of peril.",
        "notifications": "Notification devices, companies, and rules of the heralds.",
        "recipes": "Deeds and schedules roused by the alarm.",
        "devices": "Discover Home Assistant entities upon the stage.",
        "mqttManager": "The MQTT bridge and its discovery.",
        "rfBridge": "Integrated RF watchman pairing and diagnostics.",
        "esphomeManager": "ESPHome devices and the YAML builder.",
        "system": "House settings.",
        "alarmCard": "Shape the dashboard alarm card and setup helper."
      },
      "alarmCard": "Alarm Tableau"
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
      "advancedMode": "Master's mode",
      "alarm": "Alarm",
      "all": "All",
      "apply": "Apply",
      "available": "available",
      "bindings": "binding(s) sworn",
      "cancel": "Stay Thy Hand",
      "close": "Draw the Curtain",
      "help": "Help",
      "change": "Change",
      "clear": "Clear",
      "confirm": "Confirm",
      "conflict": "The ordinances were altered elsewhere. Refresh and ponder ere thou savest.",
      "continue": "Proceed",
      "copy": "Copy",
      "copied": "copied",
      "delete": "Delete",
      "deleteConfirm": "Shalt thou strike {{name}} from the scroll?",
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
      "remove": "Banish",
      "replace": "Replace",
      "retry": "Retry",
      "reset": "Reset",
      "resetStats": "Reset stats",
      "save": "Seal It",
      "saved": "Sealed",
      "saving": "Sealing...",
      "search": "Search",
      "settings": "Ordinances",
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
      "typeToConfirm": "Write the appointed words to confirm thy deed",
      "ok": "Aye",
      "hide": "Conceal"
    },
    "settingsSave": {
      "saved": "Sealed",
      "unsaved": "{{count}} unsealed change(s)",
      "saving": "Sealing...",
      "discard": "Discard",
      "retry": "Retry",
      "failed": "The sealing hath failed",
      "failedWithReason": "The sealing hath failed: {{reason}}",
      "configLockRequired": "Thou must unlock first",
      "conflict": "The ordinances were altered elsewhere. Refresh and ponder ere thou savest.",
      "partialFailure": "Some ordinances could not be sealed, alas.",
      "reloaded": "The ordinances are sealed and freshly read.",
      "noPendingChanges": "No deeds await",
      "discardConfirm": "Wilt thou cast away {{count}} unsealed change(s)?",
      "leaveConfirm": "Some changes are not yet confirmed as sealed. Wilt thou depart regardless?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Activity and History",
        "description": "Gather repeated PIR or motion bursts into one readable session in Overview, History, and the Smart Alarm Card. Raw RF Bridge diagnostics and alarm trigger judgement are unchanged.",
        "enabled": {
          "label": "Compress repeated motion activity",
          "description": "When enabled, repeated motion events of one watchman show as one brief session, not a crowd of rows."
        },
        "viewMode": {
          "label": "Default activity view",
          "description": "The grouped view keepeth common history readable. The raw view is yet to be had by the activity API with view=raw."
        }
      },
      "viewModes": {
        "grouped": "Grouped sessions",
        "raw": "Raw events"
      },
      "defaults": {
        "title": "Default grouping policy",
        "description": "These timings serve every activity kind set to use the common policy."
      },
      "overrides": {
        "title": "Sensor type policies",
        "description": "Choose which activity kinds are gathered. Open a row only when that kind needeth its own timing.",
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
        "close": "Draw the Curtain",
        "done": "Done",
        "reset": "Reset to default",
        "policy": "Policy",
        "defaultDescription": "This kind useth the house default: {{gap}}s ere a new session, and {{max}}s at most for one.",
        "disabledDescription": "This activity kind stayeth exact and is not gathered.",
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
        "pir": "Enabled of custom for common PIR bursts.",
        "motion": "Enabled of custom for motion-style events.",
        "door": "Disabled of custom, that open and shut history stay exact.",
        "contact": "Disabled of custom, that contact passages stay exact.",
        "window": "Disabled of custom, that window history stay exact.",
        "generic": "Disabled of custom for unknown or mingled stirrings."
      },
      "fields": {
        "gapSeconds": "Start new session after",
        "gapSecondsHelp": "If the same watchman speak again after these many seconds, show it as a new row.",
        "maxSessionSeconds": "Maximum grouped session",
        "maxSessionSecondsHelp": "The longest one gathered session may run ere later events begin a new one."
      },
      "sensor": {
        "title": "Activity coalescing",
        "description": "Overrule activity gathering for this watchman alone. Alarm triggering yet useth the first event forthwith.",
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
      "unexpected": "An unlooked-for mischance hath occurred",
      "loadConfig": "The ordinances could not be fetched",
      "panelSectionFailed": "This scene of the panel hath failed to load",
      "sectionFailedToLoad": "This scene of the panel hath failed to load",
      "sectionFailedToRender": "This scene of the panel hath failed to appear",
      "configReloadFailed": "The ordinances could not be reloaded",
      "retry": "Retry",
      "reloadPanel": "Raise the panel anew",
      "resumeRecovered": "The panel is revived after thy browser resumed its part",
      "activeTabUnavailable": "The present scene is no longer to be had",
      "saveFailed": "The sealing hath failed",
      "adminPinRequired": "An admin PIN is required ere this change may pass",
      "reloadFailed": "The reload hath failed",
      "actionFailed": "The deed hath failed",
      "adminPinTitle": "Confirm thou with an admin PIN",
      "admin_pin_required": "An admin PIN is required ere this change may pass",
      "transitionRecovered": {
        "title": "The alarm's passage is recovered",
        "message": "The former arming did not reach its end, and the alarm was returned to Disarmed."
      },
      "adminPinNotEntered": "Not saved. This change requireth an admin PIN.",
      "adminPinWrong": "Not saved. That admin PIN is false.",
      "door_side_unknown": "RUBISE heard not the door clearly. Open or close it once, then answer again.",
      "integrated_rf_bridge_disabled": "RF Bridge sleepeth. Wake it in RF Bridge settings.",
      "notifications_disabled": "The Heralds are silenced. Bid them speak again under Heralds.",
      "notification_device_disabled": "This device receiveth no RUBISE tidings yet. Enable it first.",
      "no_enabled_notification_targets": "No device is yet enabled for the Heralds.",
      "pin_already_in_use": "This PIN is already in use. Choose thou another.",
      "invalid_pin_format": "A PIN hath 4 to 10 digits."
    },
    "overview": {
      "currentState": "Current state",
      "armDisarm": "Arm / Disarm",
      "dashboards": "Dashboard",
      "enterPin": "Speak thy PIN",
      "pinRequired": "Thy PIN is required",
      "submit": "Submit",
      "cancelAction": "Stay Thy Hand",
      "noActiveZones": "No active zones",
      "sensorsOnline": "Sensors online",
      "zonesCovered": "Zones covered",
      "recentActivity": "Recent deeds",
      "hero": {
        "title": "Current Alarm Status",
        "description": "Overview doth show thy health and thy way about. Use the Smart Alarm Card to arm or disarm.",
        "ready": "Ready",
        "protected": "Protected",
        "pending": "Arming, or biding its time",
        "triggered": "The peril bell hath rung",
        "triggeredBy": "Stirred by {{sensor}}",
        "exitDelay": "Exit delay: {{seconds}}s",
        "entryDelay": "Entry delay: {{seconds}}s",
        "waiting": "Waiting for update",
        "lastActivity": "Last activity: {{sensor}} · {{time}}",
        "noActivity": "No watchman hath lately stirred"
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
        "warn": "Craveth thy heed",
        "critical": "Critical",
        "neutral": "Status"
      },
      "health": {
        "title": "System Health",
        "description": "Brief status cards of RUBISE Home Alarm's chief parts.",
        "notifications": {
          "title": "Notification targets",
          "ok": "Every enabled target may be reached",
          "unavailable": "{{count}} target(s) unavailable",
          "disabled": "Notifications disabled"
        },
        "sensors": {
          "title": "Sensor summary",
          "ok": "No watchman doth report a stir",
          "active": "{{count}} active sensor(s)"
        },
        "system": {
          "title": "System setup",
          "ok": "The core setup seemeth ready",
          "historyOff": "History panel disabled"
        },
        "automation": {
          "title": "Automation summary",
          "summary": "{{reactions}} reactions · {{schedules}} schedules",
          "invalid": "{{count}} invalid schedule(s)"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "The runtime playeth its part",
          "enabled": "Enabled, awaiting its cue",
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
        "description": "Matters for thy deed, each with its reason and its cost.",
        "dismiss": "Dismiss",
        "dismissAria": "Dismiss {{title}}",
        "showDismissed": "Show dismissed ({{count}})",
        "dismissedDescription": "The present notices are dismissed. They shall return, should the related health state change.",
        "labels": {
          "reason": "Reason:",
          "impact": "Why it doth matter:"
        },
        "notificationsDisabled": {
          "title": "Notifications are disabled",
          "description": "RUBISE is appointed to send no notification at all.",
          "reason": "The global Notifications switch standeth off.",
          "impact": "Alarm, SOS, and Sensor Alert events may yet be chronicled, but none shall be told through the appointed targets."
        },
        "noNotificationTargets": {
          "title": "No notification targets configured",
          "description": "No destination hath been given for the alerts.",
          "reason": "No mobile app, notify service, or custom event target is appointed.",
          "impact": "Even with notifications enabled, RUBISE hath nowhere to send alarm or sensor-alert tidings."
        },
        "notificationRuleNoRecipients": {
          "title": "\"{{rule}}\" notifies nobody",
          "description": "This notification standeth on, yet none of its groups hath an enabled phone or target.",
          "reason": "Every group on this rule is empty, or its devices are disabled or given to no admin.",
          "impact": "When this cometh to pass, RUBISE doth record it, but none receiveth notice. Add a device to the group, or choose another."
        },
        "notificationUnavailable": {
          "title": "{{count}} notification target(s) unavailable",
          "description": "One or more enabled notification targets cannot presently be reached.",
          "reason": "{{count}} enabled target(s) report unavailable, or lack availability altogether.",
          "impact": "Grave alarm or sensor-alert tidings may not reach every device or service thou dost intend."
        },
        "noManagedSensors": {
          "title": "No managed alarm sensors",
          "description": "The alarm hath no managed watchmen to judge.",
          "reason": "No RUBISE managed sensors are appointed.",
          "impact": "Zones and alarm modes cannot guard the house until watchmen are added and assigned."
        },
        "activeSensors": {
          "title": "{{count}} active sensor(s)",
          "description": "The watchmen are astir whilst the alarm's state maketh them matter.",
          "reason": "The alarm is armed, arming, pending, or triggered, and {{count}} sensor(s) are astir.",
          "impact": "Open or stirring watchmen may sway readiness, entry/exit delay, or the present trigger."
        },
        "sensorAlertsDisabled": {
          "title": "Sensor Alerts are set, yet stilled",
          "description": "Silent presence alerts are appointed, yet shall never sound.",
          "reason": "{{count}} Sensor Alert rule(s) exist, whilst the Sensor Alerts feature is disabled.",
          "impact": "The main alarm is unchanged, but those rules that only notify shall send naught, not one word, when watched sensors or zones stir."
        },
        "historyDisabled": {
          "title": "History panel disabled",
          "description": "The full native History panel standeth not enrolled.",
          "reason": "The Alarm History panel setting standeth off.",
          "impact": "Overview may yet show a brief chronicle, but full timelines, replay, heatmaps, and exports are not to be had from the sidebar."
        },
        "noAdmins": {
          "title": "No admin users configured",
          "description": "No RUBISE user presently holdeth the admin role.",
          "reason": "The Users list hath zero players of the admin role.",
          "impact": "Management and recovery grow murky, for deeds barred to admins need an admin account."
        },
        "invalidSchedules": {
          "title": "{{count}} invalid schedule(s)",
          "description": "Some Recipes schedules could not be entered in the scheduler's book.",
          "reason": "{{count}} schedule(s) bear invalid time, day, action, or safety ordinances.",
          "impact": "Those schedules shall not run until their ordinances are mended."
        },
        "noNextRun": {
          "title": "{{count}} schedule(s) have no run yet to come",
          "description": "Some enabled schedules are not foretold to run again.",
          "reason": "{{count}} schedule(s) are enabled, yet have no future hour.",
          "impact": "Perchance the schedule is meant to be done, or its days, time, actions, or mode limits want mending."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge stilled, yet watchmen are paired",
          "description": "Paired RF sensors exist, yet the integrated RF Bridge runtime lieth dark.",
          "reason": "The RF Bridge keepeth paired sensors whilst integrated RF ingestion is disabled.",
          "impact": "The stored RF sensor definitions remain, but living RF deeds shall not be processed through the integrated bridge."
        },
        "rfWarnings": {
          "title": "{{count}} RF Bridge warning(s)",
          "description": "RF Bridge diagnostics found warnings that may crave thy review.",
          "reason": "{{count}} RF Bridge warning group(s) are now reported.",
          "impact": "Some RF sensors may have troubles of mapping, recognition, suppression, or triggering."
        },
        "esphomeWarnings": {
          "title": "{{count}} ESPHome warning(s)",
          "description": "ESPHome Manager hath warnings, generated or of its devices.",
          "reason": "{{count}} ESPHome warning(s) are now reported.",
          "impact": "Generated panels or managed modules may yet serve, but review their ordinances ere thou dost rely on them."
        }
      },
      "registry": {
        "description": "The present health, from shared checks of the backend. Hale optional systems stand compact.",
        "openConfiguration": "Review configuration",
        "healthySystems": "Healthy systems ({{count}})",
        "details": "Details ({{count}})",
        "noConfigured": "No systems are appointed",
        "loading": "The system's health cometh anon.",
        "states": {
          "healthy": "OK",
          "informational": "Info",
          "degraded": "Craveth thy heed",
          "critical": "Critical",
          "unknown": "Unknown",
          "disabled": "Disabled",
          "not_configured": "Not yet appointed"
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
          "access": "{{users}} players; {{admins}} administrators",
          "sos": "SOS incident afoot: {{active}}",
          "phoneDeparture": "{{rules}} Smart Arm rules; {{profiles}} location profiles",
          "capabilities": "{{targets}} registered targets; {{unavailable}} unavailable",
          "sync": "Configuration revision {{revision}} standeth in step",
          "history": "History retention: {{days}} days",
          "guidedTest": "Guided test status: {{status}}",
          "alarmRuntime": "Current state: {{state}}",
          "protection": "{{modes}} enabled modes guard {{sensors}} sensors",
          "sensors": "{{enabled}} enabled; {{unavailable}} unavailable",
          "cameras": "{{enabled}} camera detections in use; {{unavailable}} unavailable",
          "notifications": "{{available}} of {{eligible}} enabled targets may be reached",
          "mqtt": "{{subscriptions}} active subscriptions",
          "rfBridge": "{{paired}} paired sensors; runtime active: {{runtime}}",
          "esphome": "{{enabled}} enabled devices; {{unavailable}} unavailable; {{unknown}} awaiting live status",
          "recipes": "{{active}} active automations; {{invalid}} invalid",
          "sensorAlerts": "{{rules}} rules; {{suspended}} suspended",
          "storage": "Writes to the canonical store are watched",
          "backup": "{{snapshots}} recovery snapshots available",
          "checkFailed": "This health check could not be finished",
          "unknown": "The health is presently unknown",
          "sosClear": "No SOS incident is afoot · delivery targets: {{targets}}",
          "sosActive": "An SOS incident is afoot · delivery targets: {{targets}}",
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
          "history_pending": "The chronicle awaiteth sealing",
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
            "title": "The latest guided rehearsal craveth review",
            "description": "{{count}} rehearsal items failed, or need an administrator's eye.",
            "impact": "Deem not the guard wholly proven until these rehearsal items are resolved.",
            "description_one": "{{count}} rehearsal item failed, or needs an administrator's eye."
          },
          "alarmUnavailable": {
            "title": "Alarm runtime is unavailable",
            "description": "The chief alarm entity is not presently raised.",
            "impact": "Trust neither the alarm state nor the safety deeds until the runtime recovereth."
          },
          "transition": {
            "title": "Alarm transition needs review",
            "description": "Transition diagnostics report a watchdog state inconsistent or failed.",
            "impact": "An entry or exit delay may not end as thou dost expect."
          },
          "noModes": {
            "title": "No alarm modes stand enabled",
            "description": "The watch cannot be set, for every alarm mode is disabled.",
            "impact": "The house hath no state of vigil fit for use."
          },
          "sensorsUnavailable": {
            "title": "{{count}} enabled watchmen are not to be had",
            "description": "Appointed guard sensors are missing or not to be had in Home Assistant.",
            "impact": "The affected quarters may not report intrusion.",
            "title_one": "{{count}} enabled watchman is not to be had"
          },
          "cameraDetection": {
            "title": "{{count}} camera detection inputs are unavailable",
            "description": "An appointed camera detection entity is missing or not to be had in Home Assistant.",
            "impact": "Touched camera alarm or alert channels cannot herald new sightings."
          },
          "notificationTarget": {
            "title": "A notification target craveth heed",
            "description": "The enabled target is presently not to be had ({{reason}}).",
            "impact": "Alarm or SOS tidings sent to this target may not arrive."
          },
          "mqtt": {
            "title": "MQTT is enabled, yet not to be had",
            "description": "The MQTT bridge cannot presently use Home Assistant's MQTT integration.",
            "impact": "Appointed MQTT inputs and outputs may cease to update."
          },
          "rfRuntime": {
            "title": "The RF Bridge runtime slumbereth",
            "description": "The integrated RF Bridge is enabled, yet no runtime doth play.",
            "impact": "Paired RF sensor deeds may not reach the alarm."
          },
          "esphome": {
            "title": "{{name}} is unavailable",
            "description": "RUBISE cannot confirm that this device doth work. A working device calleth at least once each minute, and of late no call hath come. Home Assistant may yet show it as available.",
            "impact": "This panel or module may not receive or send alarm tidings."
          },
          "sensorAlerts": {
            "title": "Sensor Alert rules need mending by hand",
            "description": "{{count}} rules lost notification ties that cannot be restored by themselves.",
            "impact": "Those rules shall deliver no alerts until thou hast reviewed their targets.",
            "description_one": "{{count}} rule lost notification ties that cannot be restored by itself."
          },
          "sensorAlertsSuspended": {
            "title": "Sensor Alert rules are for a time suspended",
            "description": "{{count}} rules await devices that were removed.",
            "impact": "Those rules stand safe, yet cannot deliver until an eligible route returneth.",
            "description_one": "{{count}} rule awaiteth devices that were removed."
          },
          "storage": {
            "title": "Writing to the true stores doth fail",
            "description": "RUBISE hath marked {{count}} storage write failures in a row.",
            "impact": "Configuration changes may not outlive a restart; review thou the storage health at once."
          },
          "backup": {
            "title": "Backup recovery failed",
            "description": "The latest restore journal telleth of a failed recovery or rollback.",
            "impact": "Configuration integrity must be reviewed ere another restore."
          },
          "sos": {
            "title": "SOS hath no notification road",
            "description": "An SOS or duress incident is afoot, yet no enabled notification target is eligible.",
            "impact": "Emergency tidings cannot be delivered until a notification route is restored."
          },
          "phoneDeparture": {
            "title": "Phone Departure profiles crave review",
            "description": "{{count}} Smart Arm or location profile(s) bear invalid ties.",
            "impact": "Arming by departure may not run until those profiles are mended."
          },
          "capabilities": {
            "title": "Alarm action targets crave review",
            "description": "{{count}} enabled action target(s) are plainly not to be had.",
            "impact": "Recipes or controls that use those targets may not finish."
          },
          "history": {
            "title": "History retention is invalid",
            "description": "Alarm History is enabled, yet its retention period is not valid.",
            "impact": "History cleanup or retention cannot work surely until the setting is mended."
          },
          "checkFailed": {
            "title": "A system health proof hath failed",
            "description": "One subsystem could not reckon its present health.",
            "impact": "Other health results stand true, but this subsystem's state is unknown."
          },
          "noProtectingSensors": {
            "title": "No watchman guardeth thy home",
            "description": "Thou hast watchmen, yet no enabled arm mode employeth any of them.",
            "impact": "Arming shall detect naught till a mode watcheth a zone with watchmen in it."
          },
          "sensorAlertsNoPhone": {
            "description": "Alert rules with none to tell: {{count}}."
          },
          "esphomeFirmware": {
            "title": "{{name}} hath need of new firmware",
            "description": "The firmware of this device is too old for this version of RUBISE, and naught it sendeth doth arrive. Open ESPHome Manager within the RUBISE panel, make the device's file anew, and flash it.",
            "impact": "Till then no keypad nor reader may arm or disarm, and a relay passeth on none of its 433 MHz sensors."
          },
          "esphomeRfSensors": {
            "title": "433 MHz sensors may show a state long past",
            "description": "No relay is proven to work, and RUBISE heareth naught from thy 433 MHz sensors ({{count}}). Each still showeth its last state.",
            "impact": "An open door may seem closed, and these sensors cannot raise the alarm."
          }
        }
      },
      "activity": {
        "title": "Recent Activity",
        "description": "A light view of recent sensor deeds. Open History for the whole chronicle.",
        "empty": "No recent deeds are yet to be had.",
        "unknownTime": "Unknown time",
        "justNow": "but now",
        "minutesAgo": "{{count}} min ago",
        "hoursAgo": "{{count}} h ago"
      },
      "quickActions": {
        "title": "Quick Actions",
        "description": "Hie thee to the proper setup or management chamber.",
        "sensors": "Sensors",
        "sensorAlerts": "Sensor Alerts",
        "notifications": "Notifications",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome Manager",
        "recipes": "Recipes",
        "alarmCard": "Alarm Card",
        "history": "History",
        "guidedTest": "Rehearse the alarm with a guide"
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
        "allTargetsReachable": "Every enabled target may be reached",
        "noEnabledTargets": "No enabled notification targets",
        "noActiveSensorAlerts": "No watchman's alert is afoot",
        "historyPanelEnabled": "History panel enabled",
        "historyPanelDisabled": "History panel disabled",
        "noAutomationRecipes": "No automation recipes are yet devised",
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
      "description": "Appoint users, zones, modes, heralds, RUBISE App phones, SOS, Devices/cameras, and a map of watchmen — with every full tab a click away.",
      "loading": "Fetching the setup's state...",
      "exit": "Draw the Curtain",
      "back": "Back",
      "next": "Next",
      "skip": "Skip for now",
      "finish": "Finish setup review",
      "saved": "Sealed. Guided Setup hath read the readiness anew.",
      "notCompleted": "The setup wizard is not yet completed.",
      "lastCompleted": "Last completed: {{time}}",
      "stepProgress": "Step {{current}} of {{total}}",
      "testResult": "{{status}} at {{time}}",
      "welcome": {
        "title": "Furnish RUBISE Home Alarm without quitting the wizard",
        "description": "This guide raiseth the needful users, zones, modes, heralds, RUBISE App phones, a SOS / Duress review, history ordinances, Devices/cameras counsel, and a watchmen's orientation used by the rest of the panel.",
        "principle": "The wizard writeth to the same settings as the common tabs. Only setup progress is kept apart."
      },
      "overviewPrompt": {
        "title": "Finish guided alarm setup",
        "description": "A short wizard proveth users, zones, arm modes, notifications, RUBISE App phones, SOS / Duress, history, Devices/cameras, and how watchmen are added.",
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
        "ready": "The present settings pass this check.",
        "warning": "This quarter may serve, yet should be reviewed or tried.",
        "missing": "This needful quarter wanteth setup ere thou dost rely on the alarm.",
        "optional": "This step is free for notice-only or hand-made setups.",
        "skipped": "Thou didst choose to pass over this step for now."
      },
      "overall": {
        "ready": {
          "title": "The setup seemeth ready",
          "description": "The needful checks are passed. Optional matters may be polished later."
        },
        "warning": {
          "title": "The setup serveth, with matters to review",
          "description": "No needful item is wanting, yet some quarters should be tried or reviewed ere thou dost rely upon the house."
        },
        "missing": {
          "title": "The setup still wanteth needful items",
          "description": "Complete what is wanting ere thou dost rely on RUBISE Home Alarm for thy guard."
        }
      },
      "steps": {
        "welcome": {
          "short": "Welcome",
          "title": "Welcome",
          "description": "Begin with the needful, and keep the deeper craft a click away.",
          "helper": "Use this guide for the first setting of the stage. Open the full tabs whene'er thou wouldst tune finely."
        },
        "users": {
          "short": "Users",
          "title": "Users and PINs",
          "description": "Make sure at least one enabled admin may govern and recover the alarm.",
          "helper": "Make an admin user with a PIN or served credential. PIN values are written through the same secure user APIs as the Users tab."
        },
        "zones": {
          "short": "Zones",
          "title": "Alarm zones",
          "description": "Raise the common quarters to which watchmen belong.",
          "helper": "Use zones for true alarm guard. Alert-only and SOS-only quarters stay apart from common alarm triggering."
        },
        "sensors": {
          "short": "Sensors",
          "title": "Sensors",
          "description": "Review managed watchmen and set the enabled ones into common zones.",
          "helper": "Watchmen are set in the full Sensors tab, that pairing, bindings, and review queues stay seen."
        },
        "modes": {
          "short": "Modes",
          "title": "Arm modes",
          "description": "Confirm that Arm Home or Arm Away guardeth at least one common zone.",
          "helper": "Ponder which zones play in each arm mode. The guide but proveth readiness; it armeth not the alarm."
        },
        "notifications": {
          "short": "Targets",
          "title": "Notification targets",
          "description": "Appoint at least one enabled device or group of heralds (Home Assistant notify services, HTML5, or other targets).",
          "helper": "Use this step for common notify services and companies. RUBISE App phones are set up on the next step under Devices."
        },
        "mobile": {
          "short": "Phones",
          "title": "RUBISE App / mobile phones",
          "description": "Register companion phones, that they be heralds' targets and later unlock guarded phone deeds.",
          "helper": "Phones enrol under Devices → Notification Devices. This step setteth not cloud App Check."
        },
        "notification_test": {
          "short": "Test notify",
          "title": "Notification delivery test",
          "description": "Send a safe rehearsal notice to prove delivery.",
          "helper": "This sendeth a trial message only. It rouseth not the alarm, SOS / Duress, Sensor Alerts, nor recipes."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Duress",
          "description": "Review emergency PINs, silent duress, panic manner, and notification targets.",
          "helper": "SOS / Duress is at thy choice, yet its emergency manners should be weighed ere any lean upon it."
        },
        "history_card": {
          "short": "History/card",
          "title": "History and Smart Alarm Card",
          "description": "Confirm thou hast a clear daily seat of command and a way to read the chronicle.",
          "helper": "Overview is a health board. The Smart Alarm Card is where thou dost command, and History is the full chronicle."
        },
        "devices": {
          "short": "Devices",
          "title": "Devices and cameras",
          "description": "Use the Devices hub for phones, cameras, alarm deeds, event sources, and life-tools.",
          "helper": "Cameras enrolled here make tended Camera Sensors, which thou shalt later appoint in Sensors or Zones."
        },
        "sensors_guide": {
          "short": "Sensors map",
          "title": "How sensors enter RUBISE",
          "description": "Watchmen dwell in the Sensors tab. RF Bridge, MQTT Manager, ESPHome Manager, and Cameras each feed that roll their own way.",
          "helper": "This step but showeth the map. It pairith no hardware nor amendeth watchman records."
        },
        "review": {
          "short": "Review",
          "title": "Readiness review",
          "description": "Review the setup's summary and end the wizard.",
          "helper": "Ending the guide keepeth a readiness snapshot for the display. It changeth not the alarm state nor its manners."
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
        "saveSos": "Seal SOS / Duress basics",
        "saveHistoryCard": "Seal history and card settings",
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
        "sensorIdHelper": "Use a steadfast lowercase ID, such as entry_door.",
        "sensorName": "Sensor name",
        "sensorType": "Sensor type",
        "zone": "Zone",
        "noZone": "No zone yet",
        "recommendedHaSensor": "Recommended Home Assistant sensor",
        "chooseHaSensor": "Choose Home Assistant sensor",
        "entityId": "Entity ID",
        "mqttTopic": "MQTT topic",
        "mqttTopicHelper": "Use the watchman's own topic that publisheth its state.",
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
          "title": "Make or amend a user",
          "enabledHelp": "Disabled users are yet saved but cannot work the alarm.",
          "adminPinHelp": "Required when guarded settings that live need an admin's confirming.",
          "firstAdminHelp": "No RUBISE admin liveth yet, so thou mayst make the first without one's PIN. Admin profiles may change every setting and open the settings from the app. For daily use, appoint a User profile."
        },
        "zones": {
          "title": "Make or amend a common alarm zone",
          "templates": {
            "entrance": "Entrance",
            "perimeter": "Perimeter",
            "interior": "Interior",
            "garage": "Garage",
            "outdoor": "Outdoor"
          }
        },
        "sensors": {
          "title": "Make or amend a tended watchman",
          "enabledHelp": "Disabled watchmen are yet saved but play no part in arm modes.",
          "rfHelp": "RF pairing is done in the RF Bridge tab, that no pairing news be lost in review."
        },
        "modes": {
          "title": "Set a common arm mode",
          "enabledHelp": "Disabled modes are kept yet not to be had as common arm deeds.",
          "advancedTitle": "Mode coverage",
          "advancedHelp": "Choose which zones this mode guardeth. Entry and exit delays are told in seconds."
        },
        "notifications": {
          "explanation": "Make an enabled notification target or company, that alarm tidings may reach folk.",
          "enabledHelp": "Turning notices off keepeth targets saved yet stayeth common delivery.",
          "targetTitle": "Add a notify service or generic target",
          "targetEnabledHelp": "Disabled targets are yet saved but used for no delivery.",
          "groupTitle": "Add a notification group",
          "groupsExisting": "The present groups are listed in Notifications > Groups.",
          "groupsEmpty": "No notification groups are yet appointed."
        },
        "actions": {
          "title": "Add a safe deed target",
          "entityHelp": "Use a governable Home Assistant entity, such as light.hall, switch.siren, scene.night, or script.alert."
        },
        "history": {
          "explanation": "Enable History, and see the Smart Alarm Card resource is to be had for dashboards.",
          "historyHelp": "History keepeth the full chronicle used for review and the mending of faults.",
          "cardHelp": "Use the installed Smart Alarm Card resource URL, unless thou dost host the card elsewhere."
        },
        "mobile": {
          "explanation": "The RUBISE App registers under Devices → Notification Devices. Once linked, the phone becometh a herald's target and may later unlock guarded deeds after readiness checks.",
          "statusTitle": "Phone registration status",
          "empty": "No RUBISE App companion notification targets are yet linked.",
          "pendingHelp": "{{count}} pending registration(s) await an admin's setup in Devices.",
          "helper": "Permit personal phone registration on the user if need be, then finish the pending one on Devices → Notification Devices."
        },
        "devices": {
          "explanation": "Devices is the hub for phones, cameras, alarm deeds, event sources, and life-tools. Weighty enrolment stayeth in that tab.",
          "hubTitle": "Devices hub",
          "hubBody": "Use Notification Devices for RUBISE App phones, Cameras for detection, Alarm Actions for sirens/lights/scripts, and Event Sources for custom intake.",
          "camerasTitle": "Cameras",
          "camerasBody": "Enrol Home Assistant or ONVIF cameras, enable detection channels (such as Person), then assign the Camera Sensors in Sensors or Zones.",
          "camerasEmpty": "No managed cameras yet."
        },
        "sensorsGuide": {
          "title": "Add thy watchmen",
          "description": "The alarm heedeth only the watchmen thou addest. Choose whence thine come.",
          "pathsTitle": "Where sensors come from",
          "assignReminder": "Once watchmen exist, set them into zones, and confirm Arm Home / Arm Away cover those zones.",
          "paths": {
            "sensors": {
              "title": "Sensors tab",
              "body": "Add Home Assistant binary sensors and others, review unmanaged candidates, and amend managed watchmen."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "Pair RF watchmen here. Paired devices appear as managed RF sensors in the Sensors tab."
            },
            "mqtt_manager": {
              "title": "MQTT Manager",
              "body": "Enable MQTT bindings and discovery. Bound topics become managed MQTT watchmen."
            },
            "esphome_manager": {
              "title": "ESPHome Manager",
              "body": "Build and tend keypads, panels, and credential readers. This road is more for hardware than for door or window watchmen."
            },
            "cameras": {
              "title": "Devices → Cameras",
              "body": "Camera detection channels make managed Camera Sensors that may trigger or alert when assigned."
            }
          }
        }
      },
      "sos": {
        "explanation": "SOS / Duress answereth emergency signals only. Duress is for a secret forced disarm; SOS for open panic or cries for help.",
        "enabledHelp": "Permitteth emergency PINs, appointed sources, card gestures, and hardware panels to make SOS / Duress incidents.",
        "duressPinHelp": "The custom Duress PIN is {{pin}}. Use it when one forceth thee to disarm; trusted contacts may be warned in silence.",
        "sosPinHelp": "The custom SOS PIN is {{pin}}. Use it for plain emergency calling, loud panic, chronicle alone, or rousing the alarm, as its manner be set.",
        "defaultPinWarning": "The default emergency PINs are easily guessed. Change both ere thou dost rely on SOS / Duress mode, or expressly allow defaults for testing.",
        "adminPinHelp": "Required, for SOS / Duress settings are tender to security.",
        "behaviorGuide": "Behavior guide",
        "targetsConfigured": "SOS / Duress hath {{groups}} notification group(s) and {{devices}} direct device(s) chosen.",
        "inheritsNotificationTargets": "No SOS / Duress targets of its own are chosen yet. It may still use present delivery ordinances; {{count}} enabled notification target(s) are to be had.",
        "noNotificationTargets": "No enabled notification targets are appointed. Add one ere thou dost rely on SOS / Duress cries."
      },
      "review": {
        "coreTitle": "Core setup summary",
        "optionalTitle": "Optional advanced areas",
        "optionalDescription": "These tabs are useful, yet not needful to finish the first setup. Open them when thy house wants finer craft.",
        "tabGuideTitle": "What each tab does",
        "tabGuideDescription": "Use this brief map to learn where an ordinance dwelleth.",
        "status": {
          "configured": "Configured",
          "reviewed": "Reviewed",
          "notReviewed": "Not reviewed",
          "available": "Available",
          "disabled": "Disabled"
        },
        "optionalDetails": {
          "configured": "Settings exist in this quarter.",
          "notConfigured": "No setup is found yet; review it only if thou needest the feature.",
          "available": "To be had for later appointing.",
          "disabled": "The feature is disabled or not to be had."
        },
        "tabs": {
          "overview": {
            "title": "Overview",
            "description": "The house's health, readiness, matters craving heed, recent deeds, and shortcuts."
          },
          "users": {
            "title": "Users",
            "description": "Persons, admin PINs, credentials, PIN lockout, and account access."
          },
          "modes": {
            "title": "Modes",
            "description": "Arm Home, Arm Away, Night, Vacation, delays, and zone parts."
          },
          "zones": {
            "title": "Zones",
            "description": "Named quarters such as entrance, perimeter, interior, garage, or outside."
          },
          "sensors": {
            "title": "Sensors",
            "description": "The roll of managed watchmen. HA entities may be added here; RF, MQTT, ESPHome, and Cameras each feed it."
          },
          "sensor_alerts": {
            "title": "Sensor Alerts",
            "description": "Alert-only rules that send word without changing the main alarm state."
          },
          "sos": {
            "title": "SOS / Duress",
            "description": "Silent duress, panic manner, emergency PINs, sources, incidents, and tests."
          },
          "notifications": {
            "title": "Notifications",
            "description": "Notification devices, groups, rules, escalation, reminders, and message templates."
          },
          "recipes": {
            "title": "Recipes",
            "description": "Alarm reactions, appointed deeds, vacation schedules, and schedule shortcuts."
          },
          "devices": {
            "title": "Devices",
            "description": "Notification Devices (RUBISE App phones), Cameras, Alarm Sensors, Alarm Actions, Event Sources, and life-tools."
          },
          "mqtt_manager": {
            "title": "MQTT Manager",
            "description": "MQTT publishing, commands, discovery, and MQTT-driven watchmen, at thy choosing."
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
            "description": "Smart Alarm Card setup, resources, dashboard manner, and visual options."
          },
          "system": {
            "title": "System",
            "description": "Global settings, backup/restore, audit log, guided setup, and tending tools."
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
        "loadFailed": "The guided setup's state could not be fetched.",
        "saveFailed": "The guided setup's progress could not be sealed.",
        "testFailed": "The setup test could not be sent.",
        "nameRequired": "A name is required.",
        "pinRequired": "A PIN is required.",
        "pinMismatch": "The PIN values do not match.",
        "adminPinRequired": "An admin PIN is required.",
        "userRequired": "Choose a user first.",
        "zoneNameRequired": "Zone name is required.",
        "sensorIdRequired": "Sensor ID is required.",
        "sensorIdFormat": "The sensor ID may use letters, numbers, underscores, and hyphens.",
        "sensorNameRequired": "Sensor name is required.",
        "entityRequired": "Entity ID is required.",
        "topicRequired": "MQTT topic is required.",
        "notifyServiceRequired": "Notify service is required.",
        "groupNameRequired": "A company name is required of thee.",
        "eventTypeRequired": "Event type is required.",
        "jsonRequired": "The event data must be sound JSON. Use {} if none is needed.",
        "actionTargetRequired": "Choose thou an action target first."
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
        "sosAcknowledged": "The SOS is acknowledged",
        "sosCleared": "The SOS is cleared",
        "sending": "Sending...",
        "confirming": "Confirming...",
        "triggering": "Triggering...",
        "codeRequired": "Code required",
        "invalidCode": "Invalid code",
        "lockedOut": "Locked out - {{time}}",
        "commandNotAllowed": "The command is not permitted",
        "cannotArmOpenSensors": "Cannot arm, for watchmen stand open",
        "alarmUnavailable": "Alarm unavailable",
        "commandRejected": "The command is refused"
      },
      "unavailable": {
        "stateUnavailable": "The state is not to be had",
        "reconnecting": "Reconnecting...",
        "lastKnown": "Last known",
        "reconnectingLastKnown": "Joining anew... the last known state is shown.",
        "commandNotSent": "The command could not be sent. Home Assistant joineth anew."
      },
      "pin": {
        "sosControlGeneric": "A deed is at hand: enter the control PIN",
        "sosControlAcknowledge": "SOS is astir: enter the SOS control PIN to acknowledge",
        "sosControlClear": "SOS is astir: enter the SOS control PIN to clear",
        "sosControlAcknowledgeThenClear": "SOS is astir: enter the SOS control PIN to acknowledge. Enter it again to clear."
      },
      "settings": {
        "title": "Overview card",
        "description": "Appoint the small alarm card shown upon the Overview tab.",
        "theme": {
          "label": "Card theme",
          "description": "Choose the colours of the Overview alarm card.",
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
          "description": "Lend the theme's colour to action buttons, keypad accents, activity panels, borders, and glow. Perilous alarm states yet wear warning colours."
        },
        "themeGlow": {
          "label": "Theme glow",
          "description": "Add a soft glow and a wash of the theme's colour to the card. Turn off for a plain one.",
          "options": {
            "off": "Off",
            "soft": "Soft",
            "full": "Full"
          }
        },
        "showHeaderIcon": {
          "label": "Show header icon",
          "description": "Show the RUBISE emblem, or thine own image, beside the card's title."
        },
        "activeSensorLimit": {
          "label": "Active sensors shown",
          "description": "Set 0 to hide Active Sensors. Higher values suit monitor or wall panel stages."
        },
        "recentActivityLimit": {
          "label": "Recent activity shown",
          "description": "Set 0 to hide Recent Activity."
        },
        "keypadMode": {
          "label": "Keypad behavior",
          "description": "Ever showing suiteth wall panels.",
          "options": {
            "auto": "Show when needed",
            "always": "Always show keypad",
            "hidden": "Hide keypad"
          }
        },
        "pinPromptArm": {
          "label": "PIN prompt for arming",
          "description": "Governeth when the card asketh a PIN ere arming. Backend PIN proofs yet hold."
        },
        "pinPromptDisarm": {
          "label": "PIN prompt for disarming",
          "description": "Governeth when the card asketh a PIN ere disarming. Backend PIN proofs yet hold."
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
          "description": "Amend the card forthwith whilst awaiting Home Assistant to confirm the alarm state."
        },
        "unavailableGrace": {
          "label": "Unavailable grace period",
          "description": "Keep the last known card state these many seconds whilst Home Assistant joineth anew. Set 0 to show it unavailable forthwith."
        },
        "showSensorSource": {
          "label": "Show sensor source"
        },
        "showSensorDuration": {
          "label": "Show sensor duration"
        },
        "layout": {
          "label": "Card layout",
          "description": "Choose how much the Overview alarm card telleth.",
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
          "description": "Show a focused PIN confirmation scene ere guarded alarm commands go forth."
        },
        "pinTakeoverTimeout": {
          "label": "PIN confirmation timeout",
          "description": "How long the confirmation scene standeth ere it closeth of itself."
        },
        "keypadButtonSize": {
          "label": "Keypad button size",
          "description": "Choose the keypad button size for the Overview alarm card."
        },
        "keypadDensity": {
          "label": "Keypad spacing",
          "description": "Choose how close the keypad keys do stand."
        },
        "sos": {
          "title": "SOS / Duress display",
          "description": "Appoint how the Smart Alarm Card doth show emergencies afoot. Silent duress lieth hidden unless thou dost expressly enable it.",
          "showSosIncidents": {
            "label": "Show SOS incidents",
            "description": "Show on the card any visible SOS or loud panic incident."
          },
          "showDuressIncidents": {
            "label": "Show duress incidents",
            "description": "Show silent duress incidents upon this card. Leave it off for shared or public dashboards."
          },
          "showButton": {
            "label": "Show visible SOS button",
            "description": "Addeth a hold-to-confirm SOS button. It is disabled from the first, lest a panic be raised by mischance."
          },
          "holdSeconds": {
            "label": "SOS button hold time",
            "description": "How long thou must hold the visible SOS button ere confirmation appeareth."
          },
          "showAcknowledge": {
            "label": "Show acknowledge action",
            "description": "Permit the card to acknowledge incidents afoot, when the backend's policy doth allow it."
          },
          "showClear": {
            "label": "Show clear action",
            "description": "Permit the card to clear incidents afoot, when the backend's policy doth allow it."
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
        "title": "Confirm thy command",
        "prompt": "Prithee, offer a valid PIN to confirm {{action}}.",
        "cancel": "Stay Thy Hand",
        "ok": "OK",
        "timeout": "The curtain falleth in {{seconds}}s",
        "accepted": "Thy command is accepted",
        "cancelled": "Thy PIN entry is cancelled",
        "expired": "Thy PIN entry hath timed out",
        "invalidPin": "A false PIN",
        "lockedOut": "Locked out",
        "commandRejected": "The command is refused"
      },
      "layouts": {
        "monitorLabel": "Sensor monitor",
        "recentCount": "{{count}} recent"
      },
      "sos": {
        "title": "An SOS incident is afoot",
        "duressTitle": "An emergency is afoot",
        "active": "Active",
        "acknowledged": "Acknowledged",
        "activeFor": "afoot for {{time}}",
        "source": "Source: {{source}}",
        "acknowledge": "Acknowledge",
        "acknowledgeWithPin": "Acknowledge with PIN",
        "clear": "Clear",
        "clearWithPin": "Clear with PIN",
        "acknowledgeCommand": "Acknowledge the SOS incident",
        "clearCommand": "Clear the SOS incident",
        "noActiveIncident": "No SOS incident is afoot",
        "button": "SOS",
        "buttonAria": "Hold to raise the SOS emergency cry",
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
        "consequenceBypass": "Those yet open when the alarm armeth are passed over till they close.",
        "consequenceViolation": "Those yet open when the alarm armeth shall rouse the alarm.",
        "armAnyway": "Arm anyway",
        "cancel": "Stay Thy Hand",
        "cancelled": "Arming cancelled.",
        "armingWithOpen": "Arming. Still open: {{sensors}}",
        "bypassed": "Bypassed until closed: {{sensors}}",
        "verificationFailed": "The doors and windows could not be proven.",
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
      "adminPinAddHelp": "Required to grant leave to add a user",
      "accountEnabled": "Account enabled",
      "profileAuth": {
        "heading": "Profile login - {{name}}",
        "open": "Profile login",
        "password": "Password",
        "setupRequired": "Setup required",
        "configured": "Configured",
        "pinLogin": "PIN login",
        "passwordRequired": "Needeth an app password. Administrators cannot enter the app with their alarm PIN; reset the password to grant them a one-time setup code.",
        "personalActivation": "Personal phone activation",
        "allowed": "Allowed",
        "adminApprovalRequired": "Administrator approval required",
        "personalRegistration": "Allow personal phone registration",
        "personalRegistrationHelp": "The user may enable new personal phones. Phones that live are not revoked when this is disabled.",
        "setupCodeTitle": "One-time password setup code",
        "setupCodeHelp": "This code is shown once and lapseth in 15 minutes.",
        "haUser": "Home Assistant user",
        "haLinkWarning": "Whoever may enter a shared Home Assistant account may reach this RUBISE profile from an approved personal device.",
        "linkHaUser": "Link HA user",
        "resetPassword": "Reset password",
        "unlink": "Unlink",
        "noLinks": "No Home Assistant users are joined."
      },
      "noUsers": "No users are appointed",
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
        "subtitle": "Govern each player's permissions, PINs, passing access, and credentials such as tags, RFID, and fingerprints.",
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
        "noMatches": "No players answer these filters or thy search.",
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
          "admin": "Full power of settings and alarm, subject to PIN and Config Lock. Admin profiles may change every ordinance and open them from the app. For daily use, assign a User profile.",
          "user": "The common alarm command, according to the role's permissions.",
          "guest": "A bounded alarm access, according to role and hours."
        },
        "editUser": "Edit user",
        "authentication": "Authentication",
        "configured": "Configured",
        "notConfigured": "Not yet appointed",
        "lockoutPolicy": "Lockout policy",
        "sharedLockoutPolicy": "Followeth the system's PIN lockout policy",
        "credentialAccess": "Credential access",
        "pinSecurityHelp": "PINs grant served alarm deeds and stay bound by PIN lockout and this user's standing.",
        "pinInactiveHelp": "This PIN is yet stored but cannot grant deeds whilst the user be idle.",
        "changePin": "Change PIN",
        "setPin": "Set PIN",
        "securityStatus": "Security status",
        "securitySummary": "The present access is {{status}}. {{count}} hardware credentials inherit this user's role and hours.",
        "userId": "User ID: {{id}}",
        "noCredentials": "No credentials assigned",
        "noCredentialsHelp": "Add a tag, RFID credential, or fingerprint, that fitting trusted readers may know this user.",
        "roleChangeWarning": "Changing the role from {{from}} to {{to}} doth change what this user may authorize.",
        "disableWarning": "Disabling this user doth at once bar their PIN and credentials from alarm deeds.",
        "removalImpact": "Credentials touched by this user's removal",
        "adminManagementNote": "Admin profiles may change every ordinance and open them from the app. For daily use, assign a User profile.",
        "credentialSummary_one": "{{count}} credential"
      },
      "temporaryAccess": {
        "title": "Temporary access",
        "addGuest": "Add temporary guest",
        "enable": "Enable temporary access",
        "help": "Bound this user and all their credentials to a span of time. Lapsing refuseth access but neither disableth nor striketh the user.",
        "starts": "Starts",
        "ends": "Ends",
        "timezone": "Timezone",
        "quickDuration": "Quick duration",
        "sharedGuestWarning": "Shared guest accounts muddy the audit, for many may use one PIN or tag.",
        "quick2h": "2 hours",
        "quick4h": "4 hours",
        "quick1d": "1 day",
        "quickWeekend": "Weekend",
        "quick1w": "1 week",
        "credentialsFollow": "This user's credentials keep the same passing hours.",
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
        "noFilterMatches": "No players answer this filter",
        "errors": {
          "endRequired": "Choose an hour for the passing access to end",
          "invalidRange": "The passing access must end after it beginneth"
        }
      },
      "errors": {
        "adminPinRequiredAdd": "An admin PIN is required to add users",
        "nameRequired": "Name is required",
        "pinRequired": "PIN is required",
        "pinMin4": "The PIN must be at least 4 digits",
        "addFailed": "Failed to add user",
        "saveFailed": "Failed to save user",
        "currentAdminPinRequired": "The present admin PIN is required",
        "newPinRequired": "New PIN is required",
        "pinsDoNotMatch": "PINs do not match",
        "changePinFailed": "Failed to change PIN",
        "adminPinRequiredRemove": "An admin PIN is required to banish users",
        "removeFailed": "Failed to remove user",
        "lockoutMaxFailures": "Max failures must stand between 1 and 50",
        "lockoutInitial": "The first lockout must last between 1 and 86400 seconds",
        "lockoutMultiplier": "Multiplier must be between 1 and 100",
        "confirmDefaultSosPin": "Confirm the default SOS PIN ere thou enablest SOS",
        "adminPinRequired": "Admin PIN is required",
        "sosPinMin6": "The SOS PIN must be at least 6 digits",
        "pickManagedSensor": "Pick thou a tended watchman first",
        "managedSensorNotFound": "Managed sensor not found",
        "selectManagedPanel": "Choose a tended alarm panel",
        "credentialStartFailed": "Failed to start enrollment",
        "credentialUpdateFailed": "Failed to update credential",
        "credentialRemoveFailed": "Failed to remove credential",
        "credentialCancelFailed": "Failed to cancel enrollment",
        "fingerprint_slot_in_use": "Another fingerprint now holdeth this slot. Strike this one and enrol the finger anew.",
        "enrollment_active": "Another enrolment yet runneth. Cancel it first, or tarry until it endeth."
      },
      "lockout": {
        "enable": "Enable lockout",
        "enableHelp": "Bar the door after repeated PIN failures",
        "logFailedAttempts": "Log failed attempts",
        "logFailedAttemptsHelp": "Chronicle each failed PIN in the history",
        "maxFailures": "Max failures before lockout",
        "maxFailuresHelp": "False PINs in a row that rouse the first lockout",
        "initialDuration": "Initial lockout duration",
        "initialDurationHelp": "How long the first lockout lasteth",
        "escalationMultiplier": "Escalation multiplier",
        "escalationMultiplierHelp": "Each later lockout lasteth so many times longer",
        "units": {
          "failures": "failures",
          "seconds": "seconds",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "SOS sources should be inputs for emergency alone. A watchman used here is moved to a hidden SOS zone and barred from all common modes.",
        "activeIncident": "An incident is afoot: {{type}} at {{time}}",
        "noActiveIncident": "No SOS incident is afoot",
        "enable": "Enable SOS / Duress mode",
        "enableHelp": "Permitteth the duress PIN and appointed sources to make SOS incidents",
        "confirmDefaultPin": "Confirm default SOS PIN",
        "confirmDefaultPinHelp": "Required ere enabling whilst an emergency PIN yet beareth its custom value.",
        "enablePin": "Enable SOS PIN",
        "enablePinHelp": "Know the devoted SOS PIN for arm and disarm deeds",
        "allowDuringLockout": "Allow during lockout",
        "allowDuringLockoutHelp": "Let the SOS and duress PINs yet serve during a PIN lockout. After 3 false PINs, every PIN is barred until the lockout endeth.",
        "pinBehavior": "PIN behavior",
        "pinBehaviorHelp": "Silent disarm is meant for forced disarming",
        "sourceBehavior": "Source behavior",
        "sourceBehaviorHelp": "A lone SOS leaveth the alarm state unchanged",
        "silentDisarm": "Silent disarm",
        "standaloneSos": "Standalone SOS",
        "logIncidents": "Log SOS incidents",
        "logIncidentsHelp": "Keep entries in the admin-only SOS audit log",
        "requireAdminClear": "Require an admin PIN to clear",
        "requireAdminClearHelp": "When enabled, clearing an incident needeth an admin PIN",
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
        "pinMinHelp": "At least 6 digits",
        "clearIncidentTitle": "Clear SOS Incident",
        "clearWarning": "Clearing SOS doth acknowledge the incident afoot.",
        "clearAdminDisabled": "The admin PIN is not required for clearing.",
        "clearPolicyTitle": "Clear Policy",
        "clearPolicyWarning": "Changing this ordinance needeth an admin PIN.",
        "addSourceTitle": "Add SOS Source",
        "editSourceTitle": "Edit SOS Source",
        "sourceDialogWarning": "SOS sources must first be added as managed watchmen in Sensors or Devices. Pick an emergency-only one here; it shall leave common zones for the hidden SOS zone.",
        "sourceDialogHelp": "The chosen watchman may raise SOS from RF Bridge events, HA entity bindings, outer event sources, or hand-made or custom injections, so those inputs lead to this tended watchman.",
        "pickManagedSensor": "Pick managed sensor source...",
        "noManagedSensors": "No managed watchmen are to be had. Add the emergency input in Sensors or Devices first, then return.",
        "supportedThrough": "Supported through: {{summary}}",
        "movedToTab": "SOS and Duress are now appointed in the SOS / Duress tab. User credentials stay here; emergency manner, sources, and incident tools dwell in their own chamber.",
        "openSosTab": "Open SOS / Duress"
      },
      "dialogs": {
        "changePinTitle": "Change PIN - {{name}}",
        "currentAdminPin": "Current admin PIN",
        "newPin": "New PIN",
        "confirmNewPin": "Confirm new PIN",
        "removeUserTitle": "Remove User - {{name}}",
        "removeUserWarning": "This striketh {{name}} from the system for ever. Their name shall appear no more in new log entries. To keep the chronicle whole yet bar them, use Edit -> disable instead.",
        "removalAuthHelp": "Required to grant leave to remove",
        "removeUser": "Remove user"
      },
      "credentialsManager": {
        "navigationLabel": "Users and credentials",
        "usersTab": "Users",
        "credentialsTab": "Credentials",
        "title": "Credential Manager",
        "subtitle": "Govern non-PIN names, aliases, reader bindings, access, enrolment, and recent credential deeds in one place.",
        "manageUser": "Manage credentials",
        "userSummaryHelp": "PINs stay apart. Tags, RFID credentials, and fingerprints are tended centrally.",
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
          "action_tag": "Deed tags"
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
          "needs_attention": "Craveth thy heed",
          "action_tag": "Playeth deeds"
        },
        "types": {
          "tag": "Tag",
          "rfid": "RFID",
          "fingerprint": "Fingerprint",
          "action_tag": "Playeth deeds"
        },
        "status": {
          "active": "Active",
          "signed_out": "Signed out",
          "disabled": "Disabled",
          "revoked": "Revoked",
          "expired": "Expired",
          "scheduled": "Scheduled",
          "needs_attention": "Craveth thy heed",
          "pending_cleanup": "Cleanup pending",
          "offline": "Reader offline",
          "confirmed": "Confirmed"
        },
        "chooseUser": "Choose a user",
        "chooseUserError": "Choose the user who owns this credential.",
        "credentialType": "Credential type",
        "continue": "Proceed",
        "collapseCredential": "Collapse credential details",
        "expandCredential": "Expand credential details",
        "aliasBindingSummary": "Aliases: {{aliases}} · Reader ties: {{bindings}}",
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
        "noAliases": "No aliases are joined to this identity.",
        "readerBindings": "Reader bindings",
        "fingerprintBinding": "{{reader}} · template {{slot}}",
        "readerBinding": "Reader binding",
        "noBindings": "No hardware reader bindings are joined.",
        "activity": "Recent activity and test",
        "noActivity": "No recent credential activity.",
        "testCredential": "Test readiness",
        "testing": "Proving the credential's readiness...",
        "testReady": "Ready. This test neither armed, disarmed, nor authenticated any deed.",
        "testNeedsAttention": "Not ready: {{status}}. No alarm deed was done.",
        "testFailed": "The credential readiness test hath failed.",
        "security": "Security and hardware authority",
        "effectiveStatus": "Effective status",
        "userAccess": "User access window",
        "hardwareAuthority": "Hardware ownership",
        "hardwareAuthorityHelp": "RUBISE owneth the credential in reason and its access policy. The reader or ESPHome device yet owneth its bodily fingerprint or RFID template.",
        "empty": "No credentials answer these filters.",
        "emptyHelp": "Clear the filters, or add a credential that is no PIN.",
        "actionTitles": {
          "policy": "Edit authorization policy",
          "enable": "Enable credential",
          "disable": "Disable credential",
          "delete": "Delete credential",
          "binding_enable": "Enable reader binding",
          "binding_disable": "Disable reader binding"
        },
        "actionHelp": {
          "policy": "Choose how {{name}} playeth after a sound scan. This override goeth above the system custom unless a reader binding overrule it.",
          "enable": "Enable {{name}} and let it follow the owner's present access policy.",
          "disable": "Disable {{name}} without striking its aliases nor hardware bindings.",
          "delete": "Strike {{name}} for ever. Hardware bindings must first be removed.",
          "binding_enable": "Enable this hardware binding for {{name}}.",
          "binding_disable": "Disable this hardware binding without striking the device template."
        },
        "confirmAction": "Confirm",
        "enrollmentHelp": "Begin a guided enrolment, present the credential to the chosen reader, and follow the living countdown and confirmation steps.",
        "authorization": {
          "behavior": "Behavior",
          "window": "Authorization window (seconds)",
          "scope": "Grant scope",
          "controlSurfaces": "Allowed control surfaces",
          "systemDefaults": "System safe defaults",
          "systemDefaultsHelp": "Used only when neither a credential nor a reader binding chooseth a manner.",
          "readerTrust": "Reader trust",
          "authenticationPolicy": "Authentication policy",
          "directActionType": "Direct action type",
          "directAction": "Direct action",
          "disarmedAction": "Action while disarmed",
          "readerOverrides": "Credential and reader overrides",
          "chooseCredential": "Choose credential",
          "chooseReader": "Choose reader",
          "addBinding": "Add binding",
          "noOverrides": "No reader overrides are set for this credential.",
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
        "help": "Hardware credentials follow this user's role permissions that live.",
        "addTag": "Add tag",
        "addRfid": "Add RFID",
        "addFingerprint": "Add fingerprint",
        "rfidTags": "RFID tags",
        "fingerprints": "Fingerprints",
        "tagIdentities": "Tag identities",
        "noRfid": "No RFID credentials are assigned.",
        "noFingerprints": "No fingerprint credentials are assigned.",
        "noTagIdentities": "No unified tag identities are assigned.",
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
        "noActiveEnrollment": "No credential enrolment is afoot.",
        "fingerprintEnrollmentActive": "Fingerprint enrollment active",
        "fingerprintReady": "Lay the same finger on the sensor {{total}} times. Lift and set it anew after each accepted capture.",
        "fingerprintProgress": "Fingerprint capture {{current}} of {{total}} is accepted.",
        "fingerprintFinalizing": "Both scans are accepted. Proving the template and sealing its guarded binding...",
        "fingerprintReposition": "Lift thy finger, set it anew, and scan again.",
        "fingerprintSuccess": "The fingerprint is enrolled, good friend.",
        "fingerprintSavedAs": "Saved as {{label}}.",
        "fingerprintFailed": "The fingerprint enrolment hath ended: {{reason}}",
        "rfidEnrollmentActive": "RFID enrollment active",
        "tagEnrollmentActive": "Tag enrollment active",
        "enrollmentUser": "User: {{user}}",
        "enrollmentPanel": "Panel: {{panel}}",
        "enrollmentReader": "Reader: {{reader}}",
        "enrollmentStarted": "Started: {{time}}",
        "enrollmentExpires": "Expires: {{time}}",
        "fingerSlot": "Finger slot: {{id}}",
        "tagScanProgress": "Tag scans caught: {{count}} of 2. Scan the same tag once more to prove it.",
        "tagVerified": "The tag is proven - 2 of 2 matching scans caught.",
        "waitingForConfirmation": "Awaiting the admin's word.",
        "confirmationExpiresIn": "The confirmation lapseth in: {{time}}",
        "enrollmentExpiresIn": "The enrolment lapseth in: {{time}}",
        "capturedAlias": "Captured alias: {{value}}",
        "cancelEnrollment": "Cancel enrollment",
        "addCredentialTitle": "Add {{type}} - {{user}}",
        "addTagTitle": "Add tag - {{user}}",
        "linkAliasTitle": "Link alias - {{name}}",
        "enrollHelp": "Beginneth a 3-minute enrolment window on the chosen tended alarm panel. The next {{event}} shall bind to this user.",
        "tagEnrollHelp": "Beginneth a guided tag enrolment window. Scans during it are caught for setup only and shall not arm nor disarm. Scan the same tag twice, then confirm.",
        "linkAliasHelp": "This tieth a new reader alias to the chosen tag identity. The identity and permissions that live stay the same.",
        "fingerprintCompletion": "fingerprint enrollment completion",
        "rfidScan": "RFID tag scan",
        "selectPanel": "Select managed alarm panel...",
        "defaultHaTagReader": "Default Home Assistant tag reader",
        "labelOptional": "Label (optional)",
        "fingerprintLabelHelp": "A friendly name for this stored fingerprint",
        "rfidLabelHelp": "A friendly name for this stored tag",
        "tagIdentityLabelHelp": "A friendly name for this one tag identity",
        "startEnrollment": "Start enrollment",
        "startTagEnrollment": "Start tag enrollment",
        "starting": "Starting...",
        "confirmTagTitle": "Confirm tag enrollment",
        "confirmTagHelp": "Confirm the proven tag alias {{value}}. Raw tag IDs are never shown nor stored in this panel.",
        "confirmTag": "Confirm tag",
        "confirming": "Confirming...",
        "tagProtection": "Tag protection",
        "compositeProtected": "UID + NDEF protected",
        "compositeProtectedHelp": "Strict twofold proof requireth the same hardware UID and the whole ordered NDEF content upon a PN532 reader.",
        "uidOnlyLegacy": "UID only · weaker",
        "uidOnlyLegacyHelp": "This old credential proveth only the hardware UID and may be counterfeited. Scan it twice with a PN532 reader to better it.",
        "compositeEnrollmentHelp": "This PN532 reader shall keep a strict UID and whole NDEF fingerprint after two like scans.",
        "uidOnlyEnrollmentWarning": "This reader cannot prove NDEF. The enrolment shall be UID-only, a weaker guard against copying.",
        "tagDetails": "Safe tag details",
        "haUuidPresent": "Home Assistant tag UUID present",
        "haUuidAbsent": "No Home Assistant tag UUID",
        "uidStage": "Hardware UID",
        "ndefStage": "NDEF content",
        "haUuidStage": "Home Assistant UUID",
        "notRequired": "Not required",
        "confirmTagFailed": "The tag enrolment could not be confirmed.",
        "confirmErrors": {
          "invalid_admin_pin": "The admin PIN was not accepted. The proven tag yet awaiteth confirmation.",
          "config_lock_required": "Config Lock leave is required.",
          "enrollment_not_found": "This enrolment session is no more. Begin the enrolment anew.",
          "enrollment_not_verified": "Scan the same tag twice ere thou confirmest.",
          "enrollment_expired": "The tag scan's hour hath lapsed. Begin the enrolment anew.",
          "confirmation_expired": "The confirmation's hour hath lapsed. Begin the enrolment anew.",
          "credential_missing": "The proven credential is no longer to be had. Begin the enrolment anew.",
          "credential_already_assigned_same_user": "This tag is already given to this user.",
          "credential_already_assigned_other_user": "This tag is already given to another RUBISE user. Remove or transfer it ere thou enrollest anew.",
          "user_not_found": "The chosen user is no more.",
          "reader_not_found": "The chosen tag reader is no more.",
          "reader_disabled": "The chosen tag reader is disabled.",
          "storage_failed": "The credential could not be sealed. The proven tag remaineth; try again.",
          "instance_reloaded": "The enrolment was called off, for RUBISE Home Alarm reloaded. Begin anew."
        },
        "revokeAliasTitle": "Revoke tag alias",
        "revokeAliasHelp": "Revoking {{value}} disableth this alias, yet keepeth the audit trail and the tag identity record.",
        "deleteAliasTitle": "Delete tag alias",
        "deleteAliasHelp": "Striking {{value}} removeth this alias from the identity. Use revoke if thou wouldst keep a disabled record in sight.",
        "removeRfidTitle": "Remove RFID Tag",
        "removeFingerprintTitle": "Remove Fingerprint",
        "removeHelp": "This removeth {{name}}. Removing a fingerprint also striketh the slot from the bodily reader ere the backend mapping is removed.",
        "removing": "Removing...",
        "cancelTitle": "Cancel Credential Enrollment",
        "cancelHelp": "Cancelling from the same session commonly needeth no admin PIN. If the backend ask one, write it here and try anew.",
        "adminPinOptional": "Admin PIN (optional)",
        "cancelling": "Cancelling...",
        "enrollmentErrors": {
          "wrong_reader": "Scan from the chosen reader.",
          "wrong_source": "Scan from the chosen kind of source.",
          "reader_enrollment_disabled": "Enrolment is disabled for this reader.",
          "credential_value_missing": "The scan bore no usable tag value.",
          "enrollment_mismatch": "The second scan matched not the first. Scan the same tag again.",
          "ndef_unavailable": "The reader could not read the NDEF message this credential requireth.",
          "ndef_malformed": "The tag gave forth garbled NDEF content.",
          "ndef_too_large": "The NDEF message passeth the 2 KiB safety limit.",
          "reader_cannot_verify_composite": "The chosen reader cannot prove a composite tag. Use a PN532 reader with current RUBISE firmware.",
          "ha_tag_uuid_invalid": "The NDEF message beareth an invalid Home Assistant tag UUID.",
          "scans_do_not_match": "The two fingerprint scans matched not. Nothing was enrolled; try the same finger again, setting it anew between scans.",
          "image_too_messy": "The print was too clouded. Clean the sensor, set thy finger anew, and try again.",
          "features_not_found": "The sensor could draw no sufficient detail. Set thy finger anew and try again.",
          "invalid_slot": "The module refused the chosen slot. Refresh the slot inventory and try again.",
          "storage_write_failed": "The module could not keep the template. Check the module and retry.",
          "sensor_error": "The fingerprint sensor refused the enrolment. Check its joining and try again.",
          "device_failed": "The fingerprint module could not finish the enrolment.",
          "fingerprint_slot_owned": "This fingerprint is already given to a RUBISE user. Naught was changed.",
          "wrong_reader_named": "That scan came from {{reader}}. Scan upon the chosen reader, or cancel and choose {{reader}} in its stead.",
          "wrong_reader_disabled": "That scan came from {{reader}}, which doth stand disabled. Cancel, enable {{reader}} under Reader bindings, then enroll anew and choose it.",
          "credential_used_by_action_tag": "This tag already playeth deeds, and so cannot be a personal tag."
        },
        "tagReaderChoiceHelp": "Choose the reader upon which thou shalt scan the tag. Once enrolment beginneth, scan the tag twice.",
        "tagScanFirst": "Scan thou the tag upon the chosen reader.",
        "tagReviewHelp": "Ponder the particulars, then begin enrolment and scan the tag twice upon this reader.",
        "tagEnrolled": "Tag enrolled",
        "rfidEnrolled": "RFID credential enrolled",
        "fingerprintEnrolled": "Fingerprint enrolled",
        "enrollmentFailed": "Enrollment did not complete",
        "enrollmentEnded": "Enrollment ended: {{reason}}",
        "panelScannerGroup": "Alarm panel scanner",
        "panelScannerBusy": "{{panel}} (busy)",
        "panelScannerHelp": "The panel showeth the person's name and registereth the next QR code, barcode or NFC tag it readeth. One scan sufficeth.",
        "copyNote": "Printed QR codes and barcodes may be copied. Use them only where a copy is a risk thou canst bear.",
        "panelScanTitle": "Scan on an alarm panel",
        "panelScanWaiting": "Awaiting a scan upon {{panel}}.",
        "panelScanRegistered": "Registered: {{value}}",
        "panelScanSameUser": "This person already hath this code or tag.",
        "panelScanOtherUser": "This code or tag already belongeth to another. Nothing was changed.",
        "panelScanExpired": "Naught was scanned in time.",
        "panelScanCancelled": "The scan request is called off.",
        "panelScanAction": "Scan on alarm panel",
        "panelScannerChoose": "Or scan with an alarm panel tablet of thine:",
        "panelScanHold": "{{panel}} now asketh to scan for {{user}}. Hold the QR code, barcode or NFC tag to its camera or NFC reader.",
        "panelScanHelp": "Register a QR code, barcode or NFC tag with the camera or NFC reader of a tablet running the RUBISE app as an Alarm Panel. One scan sufficeth. Administrators may also do it in the RUBISE app, under Tools → Tags.",
        "panelScanNoPanels": "No Alarm Panel is yet connected. Give a tablet the Alarm Panel role in the RUBISE app, to scan with it here."
      },
      "absence": {
        "open": "Absent…",
        "manage": "Absence…",
        "badge": "Absent",
        "badgeUntil": "Absent until {until}",
        "dialogTitle": "{name} is abroad",
        "explain": "Mark one as Absent whilst they are abroad, as on a journey. All returneth of its own accord when the absence endeth.",
        "effectAlerts": "Their phones receive no alarm notifications.",
        "effectDeparture": "Phone departure heedeth them not: their own departure rules pause, and they never bar nor delay the arming for others.",
        "effectSos": "SOS and duress cries yet reach them if they be an SOS recipient.",
        "effectApp": "They may still open the app, behold the alarm, and use their PIN.",
        "untilDate": "Until a date and time",
        "until": "Absent until",
        "untilTurnedOff": "Until someone ends it",
        "pinHelp": "An administrator PIN is needed to begin, change or end an absence.",
        "pinRequired": "Write an administrator PIN.",
        "untilInvalid": "Choose a true date and hour.",
        "untilPast": "The end must lie in the future.",
        "noAdminWarning": "Every administrator would be absent, so none would receive security cries such as failed PIN attempts.",
        "start": "Mark as absent",
        "update": "Save changes",
        "end": "End absence",
        "saveFailed": "The absence could not be sealed.",
        "badgeOnHold": "Absent · on hold",
        "householdOnHold": "All the household would then be Absent, so Absent is held: alarm cries reach everyone, them too, until one absence endeth. For a journey of all, arm Away or Vacation instead.",
        "householdUncovered": "All the household would then be Absent and the safeguard is off, so none would be told if the alarm soundeth. For a journey of all, arm Away or Vacation instead.",
        "onHoldNow": "All the household are marked Absent, so Absent is held: alarm cries reach all until one absence endeth.",
        "householdUncoveredNow": "All the household are marked Absent and the safeguard is off: none is told if the alarm soundeth.",
        "safeguardTitle": "Absent household members",
        "safeguardExplain": "Absent is only ever set by hand. Household safeguard: if all with a phone or target in RUBISE are Absent, Absent is held and cries still reach all. Changing this needeth an administrator PIN.",
        "safeguardOn": "Household safeguard on",
        "safeguardOff": "Household safeguard off",
        "safeguardTurnOn": "Turn on the household safeguard",
        "safeguardTurnOff": "Turn off the household safeguard",
        "safeguardOffWarning": "With the safeguard off, marking all Absent meaneth none is told if the alarm soundeth."
      },
      "pinRule": "A PIN hath 4 to 10 digits.",
      "guestCannotDisarm": "A guest may arm, yet not disarm. Choose User, should they need to enter whilst the alarm is set."
    },
    "sos": {
      "title": "SOS / Duress",
      "description": "Appoint silent duress, panic deeds, emergency-only sources, incident notices, and outward SOS events.",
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
        "silentDuressDescription": "Keepeth the alarm's face calm, whilst raising a hidden emergency and telling trusted targets.",
        "loudPanicDescription": "Raiseth a visible emergency and sendeth urgent notices. It may join with sirens or emergency deeds.",
        "incidentOnlyDescription": "Raiseth and telleth an SOS/Duress incident without changing the alarm state.",
        "triggerAlarmDescription": "Raiseth an SOS/Duress incident and rouseth the alarm by the common passage.",
        "silent_duress": {
          "label": "Silent duress",
          "description": "Keepeth the alarm's face calm, whilst raising a hidden emergency and telling trusted targets."
        },
        "loud_panic": {
          "label": "Loud panic",
          "description": "Raiseth a visible emergency and sendeth urgent notices. It may join with sirens or emergency deeds."
        },
        "incident_only": {
          "label": "Incident only",
          "description": "Raiseth and telleth an SOS/Duress incident without changing the alarm state."
        },
        "trigger_alarm": {
          "label": "Trigger alarm",
          "description": "Raiseth an SOS/Duress incident and rouseth the alarm by the common passage."
        }
      },
      "behavior": {
        "title": "Behavior",
        "guideTitle": "Behavior guide"
      },
      "fields": {
        "clearAtPanelHelp": "A duress or SOS PIN beginneth an incident, and a common PIN entered at a bodily panel endeth it, whatsoever this setting saith.",
        "enabled": "Enable SOS / Duress",
        "enabledHelp": "Permitteth emergency PINs, appointed sources, card gestures, and hardware panels to make SOS / Duress incidents.",
        "defaultDuressBehavior": "Default Duress behavior",
        "defaultDuressBehaviorHelp": "Silent duress keepeth common alarm faces calm whilst warning trusted targets.",
        "defaultSosBehavior": "Default SOS behavior",
        "defaultSosBehaviorHelp": "Loud panic is for plain emergency cries and may be set to rouse the alarm.",
        "blockAudibleDuringDuress": "Keep automations hushed during duress",
        "blockAudibleDuringDuressHelp": "Whilst a duress incident is afoot, automations pass over steps that make noise, as sirens, speakers, and spoken words. Lights, webhooks, and notices yet play. If thou turn this off, an automation might sound a siren and betray that one hath asked for help.",
        "unknownSoundTitle": "RUBISE cannot tell if these steps make a sound",
        "unknownSoundBody": "These steps run on during duress. Should one drive a siren or speaker, it might betray that help was sought. Check each, and remove any that sounds.",
        "unknownSoundMore": "And {{count}} more.",
        "includeDuressDetailsInEvents": "Include duress details in events",
        "includeDuressDetailsInEventsHelp": "Off of custom, so Home Assistant events, MQTT, and ESPHome nodes show a duress incident as a common silent SOS. Turn this on only for private watching: aught that heareth Home Assistant events or MQTT might then see that duress was used. “SOS cleared” reactions never play for a duress incident, even with this on."
      },
      "incident": {
        "title": "Current incident status",
        "none": "No SOS incident is afoot.",
        "activeTitle": "An emergency is afoot",
        "acknowledgedTitle": "Emergency incident acknowledged",
        "started": "Started {{time}}",
        "acknowledgedBy": "Acknowledged by {{actor}} at the hour {{time}}",
        "acknowledgeHelp": "Acknowledgement chronicleth that an admin hath seen the incident. It stayeth afoot till cleared.",
        "acknowledgeDialogHelp": "Enter an admin PIN or enabled SOS incident control PIN to acknowledge this incident.",
        "acknowledgeAdminPinHelp": "Enter an admin PIN or a true SOS incident control PIN that may acknowledge incidents.",
        "source": "Source: {{source}}",
        "clearHelp": "Clearing stayeth the repeated cries and chronicleth who ended the emergency.",
        "clearAdminPinHelp": "Enter an admin PIN or a true SOS incident control PIN that may clear incidents."
      },
      "pins": {
        "title": "PIN settings",
        "duressTitle": "Duress PIN",
        "duressDescription": "Use this when one is forced to disarm. The house may seem disarmed whilst trusted friends are silently told and a Duress incident is chronicled.",
        "duressDefaultPin": "Default Duress PIN: {{pin}}",
        "sosTitle": "SOS PIN",
        "sosDescription": "Use this for open panic or emergency. It may raise a loud panic, rouse the alarm, or make but an incident, by the chosen manner.",
        "sosDefaultPin": "Default SOS PIN: {{pin}}",
        "incidentControlSection": "Incident control",
        "incidentControlTitle": "SOS incident control PIN",
        "incidentControlDescription": "A PIN, if thou wilt, to acknowledge or clear a live SOS/Duress incident from the common keypad. It doth not raise SOS, and serveth only whilst an incident is afoot.",
        "incidentControlDefaultPin": "Default SOS incident control PIN: {{pin}}",
        "incidentControlMode": "When this PIN is offered",
        "incidentControlModeHelp": "Choose what this PIN doth whilst an SOS or Duress incident is afoot.",
        "incidentControlModeHelpAcknowledgeThenClear": "The first true entry acknowledgeth the incident and pauseth reminders. A second clearth it.",
        "incidentControlModes": {
          "disabled": "Do nothing / Disabled",
          "acknowledge": "Acknowledge incident",
          "clear": "Clear incident",
          "acknowledgeThenClear": "Acknowledge first, clear at the second entry"
        },
        "defaultPinHelp": "Change this PIN ere thou lean on emergency mode. Wonted emergency PINs must be changed or plainly confirmed ere enabling.",
        "defaultWarning": "The default emergency PINs are easily guessed. Change Duress, SOS, and control PINs ere thou dost rely on SOS / Duress, or check \"I understand\" to permit them for testing.",
        "confirmDefaultPin": "I understand and permit the common emergency PINs",
        "adminPinDialogHelp": "Enter a living admin PIN to grant this change of emergency PIN.",
        "newDuressPin": "New Duress PIN",
        "newSosPin": "New SOS PIN",
        "newIncidentControlPin": "New SOS incident control PIN",
        "defaultPinChanged": "The wonted PIN hath been changed.",
        "offWarning": "SOS / Duress doth sleep, so these PINs do naught as yet."
      },
      "notifications": {
        "title": "Notifications and escalation",
        "severity": "Severity",
        "severityHelp": "Governeth how SOS and Duress notices are borne by the living notification engine, with each device's sound, vibration, and volume override rules.",
        "volumeOverrideTitle": "Volume override",
        "volumeOverrideHint": "The volume override is governed per device in Notifications > Devices.",
        "openDevices": "Open notification devices",
        "repeatUntil": "Repeat notifications",
        "repeatUntilHelp": "Governeth when emergency reminders cease.",
        "repeatInterval": "Repeat interval (seconds)",
        "repeatIntervalHelp": "At least 30 seconds. The custom is 300 seconds.",
        "groupsHelp": "Notification companies that receive SOS / Duress incidents.",
        "devicesHelp": "Direct notification devices that receive SOS / Duress incidents.",
        "peopleLabel": "People to notify",
        "peopleHelp": "Each person is told on every phone given them. A phone with both apps is told but once, through the RUBISE app.",
        "personNoPhone": "No phone is assigned. Assign one in Users.",
        "noPeople": "No enabled users yet. Add folk in Users.",
        "moreTargets": "More targets",
        "moreTargetsCount": "More targets ({{count}} chosen)",
        "moreTargetsHelp": "Notification companies and single phones, for houses that go not by person.",
        "volumeOverrideCompanionHint": "For Companion app phones alone, set per device in Notifications > Devices. RUBISE app phones use the alarm sound set in the app."
      },
      "acknowledgement": {
        "title": "Acknowledgement behavior",
        "description": "Acknowledging confirmeth the incident is seen. It doth not of itself clear the emergency.",
        "stopReminders": "Acknowledgement stops repeat reminders",
        "stopRemindersHelp": "On of custom. The incident stayeth afoot, yet reminders cease after acknowledgement.",
        "stopEscalation": "Acknowledgement stops escalation",
        "stopEscalationHelp": "Off of custom. Leave escalation astir unless thy manner deem acknowledgement enough to stay it.",
        "sendConfirmation": "Send acknowledgement confirmation",
        "sendConfirmationHelp": "Send a result's confirmation back to the acknowledging device when actionable confirmations are enabled.",
        "requirePin": "Require PIN to acknowledge",
        "requirePinHelp": "When enabled, acknowledging from this panel needeth an admin PIN or enabled SOS incident control PIN."
      },
      "repeat": {
        "never": "Do not repeat",
        "acknowledged": "Until acknowledged",
        "cleared": "Until cleared"
      },
      "readiness": {
        "title": "Emergency readiness",
        "description": "Run through this list ere thou dost trust SOS / Duress in true peril. It is but a guide; the backend yet enforceth every security rule.",
        "readyBadge": "Ready",
        "warningBadgeOne": "1 item",
        "warningBadgeMany": "{{count}} items",
        "summaryReady": "The core SOS / Duress ordinances seem ready.",
        "summaryWarningOne": "1 item may crave review ere thou dost rely on this.",
        "summaryWarnings": "{{count}} items may crave review ere thou dost rely on this.",
        "privacyTitle": "Silent duress privacy",
        "privacyDesc": "Silent duress keepeth the alarm's face calm. Admin/config screens may still show incidents for safety and audit.",
        "systemEnabledTitle": "SOS / Duress enabled",
        "systemEnabledDesc": "Emergency PINs, sources, gestures, and panel intents may raise incidents.",
        "systemDisabledTitle": "SOS / Duress disabled",
        "systemDisabledDesc": "Emergency signals raise no SOS / Duress incidents until the feature is enabled, not one.",
        "duressReadyTitle": "Duress PIN ready",
        "duressReadyDesc": "The Duress PIN is enabled and is not the default emergency PIN.",
        "duressDefaultTitle": "The Duress PIN is yet the common one",
        "duressDefaultDesc": "Change the Duress PIN, or expressly confirm the default, ere thou dost enable it in earnest.",
        "duressDisabledTitle": "Duress PIN disabled",
        "duressDisabledDesc": "Forced-disarm duress by PIN is off. Other emergency sources may serve if enabled.",
        "sosReadyTitle": "SOS PIN ready",
        "sosReadyDesc": "The SOS PIN is enabled and is not the default emergency PIN.",
        "sosDefaultTitle": "The SOS PIN is yet the common one",
        "sosDefaultDesc": "Change the SOS PIN, or expressly confirm the default, ere thou dost enable it in earnest.",
        "sosDisabledTitle": "SOS PIN disabled",
        "sosDisabledDesc": "Emergency cries by SOS PIN are off. Other emergency sources may serve if enabled.",
        "notificationsReadyTitle": "Notifications available",
        "notificationsReadyDesc": "SOS / Duress may use the present notification engine and device delivery rules.",
        "notificationsDisabledTitle": "Notifications disabled",
        "notificationsDisabledDesc": "Incidents may yet be chronicled, but notices may reach nobody.",
        "targetsReadyTitle": "Notification targets selected",
        "targetsReadyDesc": "The appointed groups or devices shall receive SOS / Duress notices.",
        "targetsMissingTitle": "No SOS / Duress targets are chosen",
        "targetsMissingDesc": "Choose at least one group or device, that trusted friends be warned.",
        "testReadyTitle": "Test sent recently",
        "testReadyDesc": "A config-panel SOS / Duress test standeth in the audit log.",
        "testMissingTitle": "No recent test found",
        "testMissingDesc": "Send a test incident after appointing targets and delivery manner.",
        "repeatReadyTitle": "Repeat reminders enabled",
        "repeatReadyDesc": "Live incidents repeat until the appointed stop.",
        "repeatOffTitle": "Repeat reminders off",
        "repeatOffDesc": "Emergency notices go but once, unless another incident deed befall.",
        "clearProtectedTitle": "Clear requires admin PIN",
        "clearProtectedDesc": "Clearing a live incident needeth an admin's word.",
        "clearUnprotectedTitle": "To clear needeth no admin PIN",
        "clearUnprotectedDesc": "Incidents may be cleared from this panel with no admin PIN.",
        "sourcesReadyTitle": "Emergency sources configured",
        "sourcesReadyDesc": "At least one emergency watchman or hardware source may raise incidents.",
        "sourcesMissingTitle": "No emergency sources configured",
        "sourcesMissingDesc": "This is well enough if thou usest only emergency PINs or card gestures.",
        "warningBadgeMany_one": "{{count}} item",
        "summaryWarnings_one": "{{count}} item may crave review ere thou dost rely on this."
      },
      "testing": {
        "title": "Testing and delivery preview",
        "summary": "Preview who shall be told, and send deliberate test incidents.",
        "description": "Use this ere thou dost rely on SOS / Duress. Tests leave audit entries, marked as config-panel tests.",
        "severity": "Severity",
        "targets": "Will notify",
        "repeat": "Repeat policy",
        "lastTest": "Last test",
        "noLastTest": "No rehearsal incident is yet sent",
        "lastTestBadge": "Tested",
        "noTestBadge": "Not tested",
        "noTargets": "No targets selected",
        "moreTargets": "+ {{count}} more besides",
        "deliveryTitle": "Device delivery behavior",
        "deliveryDesc": "SOS / Duress useth the present notification engine, with per-device sound, vibration, language, and volume override ordinances.",
        "confirm": "This sendeth true notices to all who receive SOS / Duress incidents, and raiseth a test incident. Clear it when thou art done.",
        "send": "Send test"
      },
      "escalation": {
        "summary": "SOS / Duress escalation is appointed in Notifications. It runneth only if an incident is yet afoot after the delay.",
        "openSettings": "Open escalation settings"
      },
      "sources": {
        "title": "Emergency sources",
        "description": "Emergency watchmen and hardware may raise SOS / Duress incidents without becoming common alarm controls.",
        "addTitle": "Add emergency source",
        "editTitle": "Edit emergency source",
        "profile": "Profile",
        "behavior": "Behavior",
        "participation": "Alarm participation",
        "emergencyOnly": "Emergency-only source",
        "alsoAlarmSensor": "Also alarm sensor",
        "emergencyOnlyHelp": "Emergency-only sources are moved to a hidden SOS zone that triggereth not. Use also-alarm-sensor only if this input should also play in common alarm modes."
      },
      "haEvents": {
        "title": "Home Assistant events",
        "description": "SOS/Duress incidents also send forth Home Assistant events, that skilled folk may devise automations beyond RUBISE Home Alarm.",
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
        "description": "The late SOS/Duress deeds, for a swift review. Audit records are kept though this list be cleared.",
        "displayWindow": "Recent incident display window",
        "displayWindowHelp": "Governeth how long cleared incidents stay in this list. It striketh no audit records.",
        "displayWindow7": "7 days",
        "displayWindow14": "14 days",
        "displayWindow30": "30 days",
        "displayWindowAll": "All",
        "clear": "Clear recent incidents",
        "clearConfirmTitle": "Wilt thou clear the late incidents?",
        "clearConfirmBody": "This only hideth cleared incidents from the SOS / Duress list. Audit records and alarm history remain.",
        "empty": "No late incidents to show.",
        "emptyAfterClear": "Cleared incidents yet dwell in the audit chronicle."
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
        "acknowledgeAdminPinHelp": "Enter an admin PIN or a true SOS incident control PIN that may acknowledge incidents.",
        "clearAdminPinHelp": "Enter an admin PIN or a true SOS incident control PIN that may clear incidents.",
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
        "ack_clear_pin_changed": "The SOS incident control PIN is changed",
        "sos_acknowledged_by_incident_control_pin": "Incident acknowledged by SOS incident control PIN",
        "sos_cleared_by_incident_control_pin": "Incident cleared by SOS incident control PIN",
        "sos_incident_control_pin_rejected": "The SOS incident control PIN is refused",
        "sos_notification_action_rejected": "SOS notification action rejected",
        "sos_clear_policy_changed": "Clear policy changed",
        "sos_audible_action_blocked": "Automation step held hushed during duress"
      },
      "errors": {
        "pinMin6": "The emergency PIN must be at least 6 digits",
        "pickSource": "Pick a tended emergency source first",
        "confirmDefaultDuressPin": "Change the Duress PIN, or check \"I understand\", ere thou dost enable it.",
        "confirmDefaultSosPin": "Change the SOS PIN, or check \"I understand\", ere thou dost enable it.",
        "confirmDefaultIncidentControlPin": "Change the SOS incident control PIN, or check \"I understand\", ere thou dost enable it."
      },
      "recipients": {
        "title": "Who gets told",
        "noOneElse": "None else would be told. Add another phone or person.",
        "noOneElseHelp": "Thou mayst yet save. A house of one may lean upon sirens or automations.",
        "affected": "Affects: {{ways}}",
        "checking": "Seeking who would be told...",
        "unavailable": "It could not be learned who would be told.",
        "unavailableHelp": "This doth not confirm that any would be told.",
        "nobodyElse": "No one else",
        "viaEscalation": "{{name}} (later, if not cleared)",
        "noWays": "No way to raise SOS is yet enabled.",
        "phoneWay": "SOS button on {{name}}",
        "pill": "Check who is told",
        "personNoPhone": "{{name}} hath no phone that can receive alerts.",
        "personDisabled": "{{name}} is disabled, or is no more."
      },
      "guide": {
        "howItEnds": "To end an incident, enter a common PIN at a wall panel or keypad, though the alarm already show Disarmed.",
        "open": "Guided setup",
        "stepOf": "Step {{step}} of {{total}}: {{title}}",
        "stepStart": "How it starts",
        "stepAction": "What it does",
        "stepWho": "Who is told",
        "stepTest": "Safe test",
        "testHelp": "This sendeth a trial notice to these phones. No siren, no alarm, and no incident.",
        "testSend": "Send test",
        "checkReceipts": "Check receipts",
        "sent": "Sent",
        "received": "Received",
        "unknown": "Not confirmed",
        "failed": "Not received",
        "cooldown": "Tarry a few seconds, then try again.",
        "testFailed": "The rehearsal could not be sent."
      }
    },
    "escalation": {
      "title": "Escalation",
      "description": "Appoint further notices should an alarm or SOS incident stand unresolved. Default targets are told at once as ever; escalation targets only after the delay.",
      "enabled": "Enable escalation",
      "delayValue": "{{seconds}}s delay",
      "delay": {
        "label": "Escalate after",
        "default": "The default is 600 seconds (10 minutes). The least is 60 seconds."
      },
      "targets": "Escalation targets",
      "targetsHelp": "Choose further notification companies or single devices to call only upon escalation.",
      "targetCount": "{{count}} targets",
      "groups": "Notification groups",
      "devices": "Individual devices",
      "severity": "Severity",
      "fireEvent": "Fire Home Assistant event",
      "eventName": "Event name",
      "eventHelp": "Deep automations may hearken for this Home Assistant event.",
      "stopWhenAcknowledged": "Stop when acknowledged",
      "alarm": {
        "title": "The peril groweth",
        "description": "Escalate when the alarm is yet triggered after the delay.",
        "flowHelp": "Common alarm targets are told forthwith. Escalation targets only if the alarm yet soundeth after the delay."
      },
      "sos": {
        "title": "SOS / Duress escalation",
        "description": "Escalate when an SOS or duress incident is yet afoot after the delay.",
        "flowHelp": "Common SOS targets are told forthwith. Escalation targets only if the incident is yet afoot after the delay."
      },
      "repeat": {
        "enabled": "Repeat escalation",
        "interval": "Repeat every",
        "maxRepeats": "Maximum repeats",
        "maxRepeatsHelp": "0 meaneth repeating till the alarm or incident be resolved."
      },
      "warning": {
        "title": "Use escalation carefully",
        "body": "Escalation may tell more folk or rouse outside automations if an alarm or SOS incident stand unresolved. Rehearse it, and see all recipients know what it meaneth.",
        "silentDuress": "Escalating silent duress may betray the emergency to more ears or automations. Escalate only to trusted targets.",
        "autoReset": "These modes reset the alarm ere the delay be spent, so it never doth escalate: {modes}. Use a shorter delay, or turn off “Auto-reset after timeout” for these modes."
      },
      "test": {
        "alarmNotification": "Test alarm escalation notification",
        "sosNotification": "Test SOS escalation notification",
        "event": "Fire test escalation event",
        "success": "The escalation test is sent.",
        "failed": "The escalation test hath failed."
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
        "noTargets": "Choose escalation targets, or enable the Home Assistant event.",
        "invalidDelay": "The escalation delay must be at least 60 seconds.",
        "targetMissing": "One or more escalation targets are no more."
      },
      "targetCount_one": "{{count}} target",
      "people": "People"
    },
    "modes": {
      "title": "Modes",
      "subtitle": "Weigh and appoint how each state of vigil guardeth its quarters, keepeth time, and excuseth single watchmen.",
      "sharedZones": "Shared across zones",
      "expand": "Expand mode details",
      "collapse": "Collapse mode details",
      "summary": {
        "label": "Mode configuration summary",
        "modes": "Modes",
        "enabled": "Enabled modes",
        "zonesUsed": "Zones used",
        "customDelays": "Custom delays",
        "exceptions": "Watchmen excused"
      },
      "sections": {
        "identity": "Mode identity",
        "identityHelp": "Set the display label and choose whether guarded watchman stirrings rouse forthwith or begin an entry delay.",
        "protection": "Protection",
        "timing": "Timing",
        "notifications": "Alarm heralds",
        "notificationsHelp": "Choose the severity this mode useth when roused and for later still-triggered reminders. Entry Delay and unrelated notices keep their own policy.",
        "zoneDelays": "Zone delays",
        "exceptions": "Watchmen excused",
        "impact": "What the change doth touch",
        "impactHelp": "These sums tell of likely guarded watchmen from the present settings. Living availability and alarm conditions are judged when the mode is used."
      },
      "card": {
        "zoneCount": "{{count}} active zones",
        "sensorCount": "{{count}} sensors",
        "customDelayCount": "{{count}} custom delays",
        "exceptionCount": "{{count}} exceptions",
        "noProtectedZones": "No quarters are guarded",
        "noProtectedZonesHelp": "This mode hath now no zones of guard astir. It may arm, but common zone watchmen shall not rouse it.",
        "includesUnassigned": "Taketh in unassigned watchmen",
        "unassignedWarning": "Unassigned watchmen are counted in. New or unsorted watchmen may sway this mode until given to a normal quarter.",
        "emptyZone": "Empty zone",
        "noZonesConfigured": "No quarters of protection yet exist. Raise some ere thou dost trust this mode.",
        "activateZoneForDelay": "Rouse a zone in Protection ere thou givest it a delay of its own.",
        "noSensorsConfigured": "No watchmen are to be had for this mode's exceptions.",
        "redundantException": "In no active zone at present; kept for days to come",
        "alwaysOnSensor": "In an Always on zone; ever astir",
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
        "modeLabelDescription": "A name of thy choosing, shown on the panel and Smart Alarm Card. Leave it bare to use the translated default.",
        "useTranslatedDefault": "Use translated default",
        "triggerType": "Trigger type",
        "triggerTypeDescription": "Instant crieth at once. Entry delay granteth thee time to disarm ere the alarm sounds.",
        "exitDelaySeconds": "Exit delay (seconds)",
        "exitDelayDescription": "Time to quit the house ere this mode is set.",
        "entryDelaySeconds": "Time to disarm after an entry-delay zone is stirred.",
        "triggerTimeoutSeconds": "Trigger timeout (seconds)",
        "triggerTimeoutDescription": "How long the alarm may cry ere it resets itself.",
        "autoResetAfterTimeout": "Auto-reset after timeout",
        "autoResetDescription": "When off, the alarm crieth on until disarmed.",
        "activeZonesAndDelays": "Active zones",
        "excludedSensors": "Watchmen excused",
        "excludedSensorsDescription": "Excuse single watchmen from this mode only when zone choosing will not serve.",
        "delay": "Delay",
        "delayMinusOne": "Use mode delay",
        "zoneDelayDescription": "Choose thou which quarters this mode doth guard."
      },
      "delays": {
        "title": "Timing",
        "edit": "Appoint thy exit hour, entry hour, and the alarm's duration.",
        "exitDelay": "Exit delay",
        "entryDelay": "Entry delay",
        "triggerTimeout": "Trigger timeout",
        "autoReset": "Auto-reset after timeout",
        "summary": "Exit: {exit}s · Entry: {entry}s · Trigger timeout: {timeout}",
        "stayTriggeredUntilDisarmed": "The alarm crieth on until disarmed.",
        "untilDisarmed": "Until disarmed"
      },
      "zoneDelays": {
        "title": "Zone delays",
        "description": "Appoint a different entry delay for each zone.",
        "sharedSensorHelp": "When a watchman belongeth to many zones astir, every one must give it the same delay. Align them ere thou save the mode.",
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
          "invalid": "Write a delay of thy own in seconds."
        }
      },
      "triggerTypes": {
        "instant": "Instant",
        "entry": "Entry delay"
      },
      "notificationSeverity": {
        "label": "Alarm notification severity",
        "description": "Serveth the Alarm Triggered and Still-Triggered Reminder heralds for incidents begun in this mode. The Message Editor's express delivery doth take precedence.",
        "cardSummary": "Notifications: {{severity}}",
        "options": {
          "device_default": "Use notification device default",
          "info": "Info",
          "warning": "Warning",
          "critical": "Critical",
          "emergency": "Emergency"
        },
        "help": {
          "device_default": "Each destination useth its own custom notification mode unless Message Editor plainly overrule it.",
          "info": "Useth each destination's appointed Info manner.",
          "warning": "Useth each destination's appointed Warning manner.",
          "critical": "Useth each destination's appointed Critical manner. Ponder sound and volume override ere thou lean upon it.",
          "emergency": "Useth each destination's appointed Emergency manner. This may use the strongest delivery set."
        }
      },
      "openSensors": {
        "title": "Open doors and windows",
        "description": "What RUBISE doth when a door, window, or other contact standeth open whilst arming. Motion sensors are not examined.",
        "promptLabel": "When thou armest from the Smart Alarm Card",
        "prompt": {
          "confirm": "Ask to confirm",
          "confirmHelp": "Name the open watchmen and arm only when thou dost choose Arm anyway.",
          "warn": "Arm, then warn",
          "warnHelp": "Arm forthwith and show which watchmen stand open."
        },
        "armedLabel": "If a watchman yet standeth open when the alarm arms",
        "armed": {
          "bypass": "Pass it by till it closeth",
          "bypassHelp": "The alarm armeth, sendeth an Armed with open sensors notice, and heedeth that watchman not till it close. Then it guardeth as ever.",
          "violation": "Treat it as a breach",
          "violationHelp": "An open entry watchman beginneth the entry delay, and an open instant one rouseth the alarm, as if just opened."
        },
        "unattendedNote": "Schedules, phone departure, MQTT, NFC tags, and HomeKit or Google cannot ask, so they arm and warn. App widgets and notice buttons do likewise.",
        "allowedTitle": "Allowed open",
        "allowedDescription": "Contacts that may stand open in this mode, as a chamber door at night. They are never cried, and whilst open stay bypassed till they close.",
        "notProtectedInMode": "not guarded in this mode",
        "noContacts": "No door, window, or contact watchmen are appointed."
      }
    },
    "zones": {
      "title": "Zones",
      "subtitle": "Set thy watchmen into clear quarters, and see how each zone serveth the armed modes.",
      "addZone": "Add zone",
      "editZone": "Edit zone",
      "noZones": "No quarters are appointed",
      "zoneName": "Zone name",
      "zoneNameRequired": "A zone must have a name",
      "options": {
        "title": "Zone behavior"
      },
      "alwaysOn": {
        "label": "Always on (24-hour)",
        "help": "Watchmen in this zone rouse the alarm at once in every state, even Disarmed and during exit or entry delays. No mode can silence them. Use it for gas, water or tamper watchmen that must sound the siren.",
        "warning": "The alarm, sirens and Alarm Reactions shall sound by day and night, even whilst thou art home and disarmed. Add only watchmen that must ever raise the cry.",
        "badge": "Always on",
        "impact": "Instant in every state, Disarmed not excepted"
      },
      "confirmation": {
        "label": "Needs a second sensor",
        "help": "One watchman alone rouseth not the alarm. Another in this zone must also trip within the window. It cutteth false alarms from one faulty or over-tender watchman.",
        "notWithAlwaysOn": "Not to be had for an Always on zone, which crieth at once.",
        "window": "Confirmation window",
        "note": "A single trip is but chronicled. One door contact in this zone shall not rouse the alarm alone.",
        "needsTwo": "Two-watchman confirmation needeth two watchmen in the zone at the least.",
        "windowRange": "The confirmation window must be from 10 to 600 seconds.",
        "badge": "Second sensor within {seconds}s"
      },
      "deleteZone": "Delete zone",
      "sensorsInZone": "Sensors in this zone",
      "noSensorsDiscovered": "No watchmen are yet discovered",
      "assignedSensors": "Assigned sensors",
      "sensorCount": "{{count}} sensors",
      "unassignedDescription": "{{count}} watchmen dwell in no zone",
      "noSensors": "No watchmen are assigned",
      "emptyZoneHelp": "Appoint watchmen now, or keep this zone ready for devices to come.",
      "modeCount": "{{count}} active modes",
      "entryDelayCount": "{{count}} with entry delay",
      "notUsedByModes": "No enabled arm mode maketh use of this zone.",
      "notUsedByModesShort": "Not used by modes",
      "modeImpact": "Mode impact",
      "modeImpactHelp": "A change of zone membership toucheth every enabled mode that guardeth this zone.",
      "entryDelay": "Entry delay",
      "instant": "Instant",
      "customDelay": "{{seconds}} s custom",
      "manageSensors": "Manage sensors",
      "assignSensors": "Assign sensors",
      "reviewModes": "Review modes",
      "unassignedWarning": "These watchmen have no zone, and so they count in every arm mode. Choose thou a zone for each.",
      "unassignedEmpty": "Every discovered watchman hath a post",
      "unassignedHelp": "New watchmen not yet appointed shall appear here.",
      "sensorPickerHelp": "Choose the watchmen this zone guardeth. A watchman may belong to more than one common zone.",
      "alsoBelongsTo": "Also belongs to {{zones}}",
      "zoneIdentity": "Zone identity",
      "membershipWarning": "Changing its members toucheth {{count}} enabled modes that use this zone. Review their guard after sealing.",
      "overlapReview": {
        "title": "Confirm shared sensor membership",
        "body": "These watchmen already serve another normal zone. Ponder the shared guard ere thou savest.",
        "warning": "Rousing any zone that holdeth a shared watchman guardeth that one sensor. A single event is weighed but once.",
        "memberships": "Zones: {{zones}}",
        "modes": "Potentially affected modes: {{modes}}",
        "delayConflictTitle": "Set the zone delays in accord ere thou savest",
        "delayConflict": "{{sensor}} hath quarrelling delays in {{mode}}: {{zones}}.",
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
        "title": "Make thy first zone of guard",
        "body": "Zones gather watchmen into quarters that armed modes may guard. Raise a zone now, then assign the discovered watchmen."
      },
      "deleteDialog": {
        "title": "Delete zone",
        "question": "Shalt thou strike {{zone}}? Weigh what it toucheth ere thou goest on.",
        "sensors": "Watchmen with no other zone shall stand unassigned",
        "modes": "Enabled modes employ this zone",
        "delays": "Custom delay references",
        "result": "The watchmen themselves remain. One standeth unassigned only when it hath no other normal zone. Modes and timing are else unchanged.",
        "confirm": "Delete zone"
      },
      "builtin": {
        "entrance": "Entrance",
        "perimeter": "Perimeter",
        "interior": "Interior",
        "unassigned": "Unassigned"
      },
      "sensorCount_one": "{{count}} sensor",
      "unassignedDescription_one": "{{count}} watchman dwelleth in no zone",
      "modeCount_one": "{{count}} active mode",
      "chooseZone": "Choose thou a zone",
      "elsewhere": {
        "updated": "This zone was even now changed elsewhere. Those changes here too appear.",
        "conflict": "This was elsewhere changed as well: {{changes}}. To seal it keepeth thy version.",
        "deleted": "This zone was elsewhere struck out. Close this window to proceed."
      },
      "alertOnlyMember": "Alert-only at present: it sendeth word, yet soundeth not the alarm. Mark it to move it into this zone.",
      "zoneNameTaken": "A zone named \"{{name}}\" already liveth. Choose thou another name."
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
        "subtitle": "Prove watchmen, credentials, delays, heralds, and outputs in a safe shadow rehearsal.",
        "notReady": "The rehearsal cannot begin until the readiness checks are passed.",
        "waiting": "Awaiting a watchman's stir...",
        "events": "Observed events",
        "shadow": {
          "title": "Shadow rehearsal: the living alarm stayeth disarmed",
          "body": "Chosen sensor and credential events are marked without starting entry delay, rousing the alarm, running recipes, or moving hardware."
        },
        "errors": {
          "acknowledge": "Acknowledge the shadow rehearsal's safety limits ere thou beginnest.",
          "popupBlocked": "Thy browser barred the print window. Permit pop-ups for Home Assistant and try once more."
        },
        "readiness": {
          "warningTitle": "Readiness warning",
          "alarm_not_disarmed": "Disarm the alarm ere thou beginnest a guided rehearsal.",
          "alarm_transition_or_incident_active": "Wait till the present alarm passage or incident be ended.",
          "sos_incident_active": "Resolve the active SOS or duress incident ere thou rehearsest.",
          "system_restore_active": "Wait till the system's restoring be done.",
          "session_already_active": "A guided rehearsal is already afoot.",
          "credential_enrollment_active": "A credential enrolment is afoot and may sway what thou dost mark of credentials.",
          "rf_pairing_active": "RF pairing is afoot and may sway what the watchmen report."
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
          "credentialsHelp": "Choose the true credentials and readers to be presented in the shadow session.",
          "readers": "Credential readers",
          "outputs": "Notifications and outputs",
          "outputsHelp": "Choose notification and output targets, if thou wilt. Notices take the common road. A chosen output playeth only upon plain confirmation and an administrator's PIN.",
          "notificationTarget": "Notification target",
          "actionTargets": "Action and siren targets",
          "acknowledge": "I understand this is a shadow rehearsal, and the true alarm remaineth disarmed."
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
          "rehearseDelays": "Rehearse the delays in shadow",
          "sendNotification": "Send test notification",
          "confirmOutput": "Run one living test of {target}? The device may switch, sound, or move. The alarm state shall not change.",
          "liveTitle": "Focused live output test",
          "liveWarning": "This optional test may rouse the chosen device. It needeth express confirmation and an administrator PIN. It never armeth nor disarmeth RUBISE.",
          "adminPin": "Administrator PIN",
          "testOutput": "Run focused test",
          "none": "No action or siren target was chosen for this session."
        },
        "confirm": {
          "finish": "Wilt thou end this guided rehearsal and pen its report?",
          "finishIncomplete": "{{count}} chosen watchmen remain unfinished. End the test and mark them as craving heed?",
          "cancel": "Wilt thou call off this guided rehearsal? What was observed shall remain in its report."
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
          "walk_test": "Stir each chosen bodily watchman. Contacts must be opened and shut; motion watchmen need one stirring.",
          "delays": "Ponder the chosen mode's entry and exit timing without a living countdown.",
          "credentials": "Present approved credentials by their common readers. The scan is watched but no alarm deed is done.",
          "notifications": "Ponder the routing and use the living trial notice when delivery must be proven.",
          "actions": "Ponder sirens, relays, MQTT, ESPHome, and recipe outputs. This shadow session rouseth them not.",
          "review": "Confirm results, limits, and after-work ere thou finish the report."
        },
        "phaseResult": {
          "reviewed": "Reviewed in shadow; a careful living test may yet be needed.",
          "inaccessible": "Could not be safely reached this session."
        },
        "credentials": {
          "waiting": "Present a true credential at an appointed reader. Its recognition is chronicled, but no alarm deed is done."
        },
        "delays": {
          "mode": "Reference mode",
          "exit": "Exit delay",
          "entry": "Entry delay",
          "trigger": "Trigger delay",
          "noMode": "Choose a reference mode when creating the session, to rehearse its timing."
        },
        "notifications": {
          "none": "No notification target was chosen for this session."
        },
        "unknownReader": "Unknown reader",
        "session": {
          "expires": "Session expires {{value}}"
        },
        "metrics": {
          "total": "Selected",
          "passed": "Passed",
          "progress": "Progress",
          "attention": "Craveth thy heed",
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
          "empty": "No guided rehearsal reports are yet to be had.",
          "json": "Download JSON",
          "csv": "Download CSV"
        }
      },
      "modern": {
        "title": "Sensors",
        "subtitle": "Manage each watchman's name, sources, part in the alarm, zones, deeds, and diagnostics.",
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
          "needs_attention": "Craveth thy heed"
        },
        "groups": {
          "count": "{{count}} items",
          "attention": "{{count}} need attention",
          "integrated_rf_bridge": {
            "title": "Integrated RF Bridge Sensors",
            "description": "Paired watchmen owned by the integrated RF Bridge."
          },
          "mqtt": {
            "title": "MQTT Sensors",
            "description": "Watchmen stirred by generic MQTT events or state-topic ties."
          },
          "ha_entity": {
            "title": "Home Assistant Entity Sensors",
            "description": "Home Assistant entities bound to serve as alarm inputs."
          },
          "camera": {
            "title": "Camera Sensors",
            "description": "Camera detections tended through the central sensor passage."
          },
          "custom": {
            "title": "Custom Sensors",
            "description": "Hand-made and outland watchmen tended directly by RUBISE."
          },
          "unmanaged": {
            "title": "Unmanaged Sensors",
            "description": "Deeds recorded that have not yet a managed watchman's name."
          },
          "event_mappings": {
            "title": "External Event Normalization",
            "description": "Mappings that turn custom Home Assistant events into ordered watchman deeds."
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
          "missingBinding": "A required binding is wanting",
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
          "channelSplit": "The detection is moved to a watchman of its own. Assign its zone in Zones.",
          "addMapping": "Add mapping"
        },
        "empty": {
          "noMatchesTitle": "No matching sensors",
          "noMatches": "Change the search or filters, or add a watchman for this source.",
          "noUnmanaged": "No unmanaged records answer the present filters.",
          "noMappings": "No outland event mappings answer the present filters."
        }
      },
      "help": {
        "panelDescription": "Tend watchman identity, source bindings, alarm part, and diagnostics across RF, MQTT, Home Assistant, and custom crafts.",
        "openAria": "Open Sensors help",
        "links": {
          "rf": "How RF watchman ownership playeth",
          "mqtt": "How MQTT watchman bindings work",
          "ha": "How Home Assistant entity watchmen work",
          "custom": "How custom watchmen work",
          "unmanaged": "Ponder untended sources of stirring",
          "externalEvents": "How outer event normalization worketh"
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
      "noCustomSensors": "No custom watchmen yet. Add one below, or they appear here when raised in rank.",
      "unmanagedDescription": "{{count}} have a chronicle of deeds, yet no managed record",
      "unmanagedHelp": "have a chronicle of stirrings yet no tended record",
      "unmanagedBadge": "Unmanaged",
      "lastSeen": "Last seen",
      "sections": {
        "integratedRfBridge": "Integrated RF Bridge Sensors",
        "integratedRfBridgeDesc": "Watchmen owned by the integrated RF Bridge's pairing and import passage.",
        "mqtt": "MQTT Sensors",
        "mqttDesc": "Watchmen stirred by MQTT sensor_event payloads or per-sensor state-topic ties.",
        "haEntity": "HA Entity Sensors",
        "haEntityDesc": "Home Assistant binary_sensor entities bound as alarm inputs.",
        "custom": "Custom Sensors",
        "customDesc": "Hand-made, stand-in, rehearsal, or outland watchmen with no source manager of their own.",
        "unmanaged": "Unmanaged Sensors",
        "unmanagedDesc": "Watchmen with a chronicle of deeds, yet no managed record.",
        "externalNormalization": "External Event Normalization",
        "externalNormalizationDesc": "Map custom Home Assistant events into the alarm's passage, naming which incoming fields answer to sensor ID, name, type, state, and event."
      },
      "empty": {
        "noRfBridgeSensors": "No integrated RF Bridge watchmen. Pair or import them from the RF Bridge tab.",
        "noMqttSensors": "No MQTT watchmen yet.",
        "noHaEntitySensors": "No HA entity watchmen. Add one from Devices -> Alarm Inputs.",
        "noCustomSensors": "No custom watchmen yet."
      },
      "warnings": {
        "rfBridgeDisabled": "The integrated RF Bridge is disabled. Present RF watchmen remain for chronicle, zones, and ordinances, but living RF intake is stilled.",
        "mqttDisabled": "The MQTT Bridge is disabled. Present MQTT watchmen are kept but shall receive no MQTT tidings."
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
        "sensorIdHelp": "Lowercase letters, digits, and underscores alone",
        "sensorName": "Sensor name",
        "displayName": "Display name",
        "stateOverride": "State override (optional)",
        "stateOverrideHelp": "e.g. \"open\" - leave blank to auto-detect",
        "alarmStateOverride": "Alarm state override (optional)",
        "alarmStateOverrideHelp": "Leave blank to use the present alarm state",
        "removeFromZones": "Remove from zones",
        "removeFromZonesHelp": "Remove this watchman from any appointed alarm zones.",
        "removeFromHeatmap": "Remove from heatmap",
        "removeFromHeatmapHelp": "Hide this watchman from the Heatmap, yet keep its common chronicle.",
        "clearHistoryHelp": "Strike for ever this watchman's chronicle and heatmap and tally data.",
        "eventType": "Event type",
        "maps": "Maps",
        "label": "Label",
        "haEventType": "HA Event type",
        "mqttPerSensorTopic": "Per-sensor state topic",
        "mqttGenericSensorEvent": "Generic MQTT sensor_event topic",
        "mqttGenericSensorEventHelp": "This watchman hearkeneth through the shared MQTT sensor_event topic. The burden must bear this sensor ID.",
        "activeOpenPayloads": "Active/open payloads",
        "inactiveClosedPayloads": "Inactive/closed payloads",
        "binarySensorEntityHelp": "Only binary_sensor entities serve as alarm inputs in this version."
      },
      "bindings": {
        "entityBindings": "Entity bindings",
        "noBindings": "No bindings: the watchman but heareth RF events",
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
        "mqttHelp": "MQTT bindings turn MQTT device messages that live into Home Alarm watchman events.",
        "topic": "Topic",
        "topicHelp": "Wildcards are not yet served in v1.1.",
        "payloadFormatText": "Text payload",
        "payloadFormatJson": "JSON payload",
        "qos": "QoS",
        "ignoreRetained": "Ignore retained messages",
        "ignoreRetainedHelp": "Counselled. Retained MQTT messages ought commonly not to rouse alarms.",
        "retainedCanTriggerAlarm": "Retained messages may rouse the alarm",
        "retainedCanTriggerAlarmHelp": "Enable this only if thou dost grasp the peril of retained states played anew.",
        "openPayloads": "Open payloads",
        "closedPayloads": "Closed payloads",
        "activePayloads": "Active payloads",
        "inactivePayloads": "Inactive payloads",
        "wetPayloads": "Wet payloads",
        "dryPayloads": "Dry payloads",
        "detectedPayloads": "Detected payloads",
        "clearPayloads": "Clear payloads",
        "jsonSensorIdPath": "JSON sensor ID path",
        "jsonSensorIdPathHelp": "Dot path used for shared topics, as payload.id",
        "burstAndHealth": "Repeats and supervision",
        "retriggerSeconds": "Repeat window (seconds)",
        "retriggerSecondsHelp": "Repeats of the same message within this window count as one event. Good for RF watchmen that send their code many times.",
        "autoClearSeconds": "Clear after (seconds)",
        "autoClearSecondsHelp": "For watchmen that speak only when roused: return to clear after this time. Unheeded when the watchman telleth its own clear value.",
        "supervisionHours": "Report missing after (hours)",
        "supervisionHoursHelp": "Mark the watchman silent and send word when naught cometh this long. 0 or empty turneth it off.",
        "presetHealth": "Also set up by the guided setup: {{fields}}.",
        "jsonStatePath": "JSON state path",
        "jsonStatePathHelp": "Required in JSON mode, as state or payload.state",
        "jsonEventPath": "JSON event path",
        "jsonEventPathHelp": "At thy choice. Overruleth the derived event when present.",
        "jsonNamePath": "JSON name path",
        "jsonNamePathHelp": "A display name of thy choosing, for history and chronicle only.",
        "matchSensorId": "Match sensor ID",
        "matchSensorIdHelp": "Counselled for shared JSON topics, that one topic may feed many tended watchmen.",
        "retainedWarning": "Let retained messages not rouse alarms, unless thou dost expressly wish replayed state to enter the alarm's passage.",
        "normalization": "Payload normalization",
        "trimWhitespace": "Trim surrounding whitespace",
        "trimWhitespaceHelp": "Removeth spaces, tabs, and line ends ere matching.",
        "normalizeLineEndings": "Normalize line endings",
        "normalizeLineEndingsHelp": "Treateth Windows and Unix line ends alike.",
        "caseSensitive": "Case-sensitive matching",
        "caseSensitiveHelp": "When enabled, ON and on are diverse burdens.",
        "stripSurroundingQuotes": "Strip matching surrounding quotes",
        "stripSurroundingQuotesHelp": "A deeper compatibility choice for devices that send literal quote marks.",
        "unknownPayloadPolicy": "Unknown payload behavior",
        "rejectKeepState": "Refuse, and keep the watchman's present state",
        "removeKeepsSensor": "Removing a binding keepeth the watchman and holdeth its sensor ID. Use Delete sensor to remove it and free its ID.",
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
          "wildcardsNotSupported": "MQTT wildcards are not yet supported here",
          "invalidQos": "QoS must be 0, 1, or 2",
          "payloadMappingRequired": "Add at least one payload mapping for text mode",
          "jsonStatePathRequired": "JSON state path is required",
          "payloadMappingOverlap": "One ordered value cannot mean both active and inactive: {{values}}",
          "invalidNumber": "Enter a whole number from 0 to {{max}}."
        },
        "entityMissing": "Home Assistant knoweth no entity called {{entity}}. Look thou to the spelling. Until it exist, this watchman guardeth naught."
      },
      "mqttHealth": {
        "inputOff": "MQTT sensor input standeth off. MQTT watchmen are ignored until it is on.",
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
        "notReported": "The device telleth it not",
        "batteryLabel": "Battery",
        "signal": "Signal",
        "subscribed": "Listening to topic",
        "recent": "Recent messages",
        "noRecent": "No late tidings. Use Listen, then stir the watchman.",
        "listen": "Hearken for the next message",
        "refresh": "Refresh",
        "listening": "Listening for 2 minutes. Stir the watchman now.",
        "listenFailed": "Could not start listening."
      },
      "dialogs": {
        "injectEvent": "Inject event",
        "injectHelp": "By hand send a watchman event into the alarm passage, as if the watchman had stirred.",
        "resetStatsHelp": "This setteth to naught the analytics data of {{name}}. The chronicle stayeth whole and may yet be read.",
        "clearHistoryWarning": "This doth strike every log entry of this watchman, for all days, for ever. It cannot be undone. The stats too are brought to zero.",
        "clearHistoryCannotUndo": "This doth strike every log entry of this watchman, for all days, for ever. It cannot be undone.",
        "typeSensorNameToConfirm": "Write the watchman's name to confirm",
        "deleteSensor": "Delete sensor",
        "deleteWarning": "Removeth the managed record of {{name}}. Its chronicle is kept, unless thou dost expressly clear it below."
      },
      "delete": {
        "title": "Delete sensor",
        "description": "Strike {{name}} ({{id}}) and all its living bindings for ever.",
        "dependencies": "Affected active configuration",
        "bindingsRemoved": "{{count}} binding(s) shall be removed.",
        "membershipsRemoved": "{{count}} zone or mode membership(s) shall be removed.",
        "rulesDisabled": "{{count}} Sensor Alert or recipe rule(s) shall be stilled.",
        "historyPreserved": "The chronicle and analytics of old remain readable.",
        "releaseId": "Sensor ID {{id}} shall stand free for use at once.",
        "confirm": "Delete sensor",
        "success": "{{name}} is struck. ID {{id}} is now free.",
        "failed": "The watchman could not be struck.",
        "instanceMismatch": "This watchman changed after the box was opened. Refresh ere thou strikest it.",
        "idNowAvailable": "ID {{id}} is now free for thee."
      },
      "actions": {
        "injecting": "Injecting...",
        "injectAccepted": "The watchman's event is accepted.",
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
        "sensorIdFormat": "The ID must be lowercase letters, digits, or underscores",
        "sensorNameRequired": "Sensor name is required",
        "sensorIdExists": "A watchman of this ID liveth already",
        "binarySensorRequired": "Use a binary_sensor entity for alarm inputs",
        "injectFailed": "Inject failed",
        "nameDoesNotMatch": "The name doth not match. Write the watchman's name exactly to confirm",
        "nameDoesNotMatchClearHistory": "The name doth not match. Write it exactly to clear the chronicle",
        "labelRequired": "Label is required",
        "eventTypeRequired": "Event type is required",
        "sensorIdMappingRequired": "The sensor_id field mapping is required, that the system may know the watchman"
      },
      "externalEventHelp": "Map custom HA event kinds into the alarm passage by naming which fields answer to sensor_id, name, type, and state. Unmapped fields take safe fallbacks.",
      "noExternalEventSources": "No outer event sources are set.",
      "externalSources": {
        "notes": {
          "sensorId": "Doth identify the sensor",
          "sensorName": "If blank, the sensor ID is used",
          "state": "For example motion or open; it may be blank",
          "time": "If blank, the present time is used",
          "unused": "Stored with the event, yet the alarm useth it not"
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
      "enableDescription": "Send a herald when single watchmen stir outside of an alarm",
      "noRules": "No rules are appointed. Add one to hear from single watchmen.",
      "addRuleDialog": "Add Sensor Alert Rule",
      "editRuleDialog": "Edit Sensor Alert Rule",
      "deleteRule": "Delete rule",
      "monitoring": {
        "title": "Home Assistant binary sensor alerts",
        "description": "Home Assistant binary sensor alerts tell thee when chosen watchmen stir, even disarmed. They do not rouse the alarm nor change its state.",
        "notAlarm": "Home Assistant binary sensor alerts stand apart from arming. They send heralds and events, but do not rouse the alarm."
      },
      "tabs": {
        "rules": "Rules",
        "active": "Recent alerts",
        "settings": "Ordinances"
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
        "save": "Seal It",
        "cancel": "Stay Thy Hand",
        "createAlert": "Create alert",
        "selectSensors": "Select sensors",
        "selectZones": "Select zones",
        "selectTargets": "Select targets",
        "advancedSettings": "Advanced settings",
        "saveSelection": "Save selection",
        "saveTargets": "Save targets",
        "saveAdvanced": "Save advanced settings",
        "addSensorAlert": "Add alert rule",
        "refreshHelp": "Reload Sensor Alert rules and late alert status"
      },
      "dialog": {
        "addTitle": "Add Sensor Alert",
        "editTitle": "Edit Sensor Alert",
        "subtitle": "Send a herald when chosen watchmen or zones stir. This shall not rouse the alarm.",
        "selectSensorsTitle": "Select Sensors",
        "selectTargetsTitle": "Select Notification Targets",
        "advancedTitle": "Advanced Settings",
        "selectMonitoringSensorsTitle": "Select monitoring sensors"
      },
      "alertTypes": {
        "default": {
          "title": "Common: any watchman stirring",
          "description": "Tell me when chosen watchmen change or stir."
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
          "description": "Tell me if a door, window, gate, or garage door stands open overlong."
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
          "description": "Tell me if chosen watchmen stay unavailable."
        },
        "silent": {
          "title": "Sensor silent too long",
          "description": "Tell me if chosen watchmen have not reported overlong."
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
          "description": "For motion, occupancy, vibration, sound, or presence deeds, use this."
        },
        "opened": {
          "title": "Door/window opened",
          "description": "For doors, windows, openings, and garage doors, use this."
        },
        "leftOpen": {
          "title": "Left open",
          "description": "Tell me if a door, window, or opening stirs for a while."
        },
        "waterLeak": {
          "title": "Water leak",
          "description": "A grave alert for leak or moisture watchmen."
        },
        "smokeFire": {
          "title": "Smoke / fire",
          "description": "An urgent cry for smoke or heat watchmen."
        },
        "coGas": {
          "title": "CO / gas",
          "description": "An urgent cry for carbon monoxide or gas watchmen."
        },
        "tamperDetected": {
          "title": "Tamper detected",
          "description": "A grave alert for tamper or problem watchmen."
        },
        "batteryLow": {
          "title": "Battery low",
          "description": "A tending alert for battery or problem watchmen."
        },
        "sensorUnavailable": {
          "title": "Sensor unavailable",
          "description": "Warn me if a Home Assistant binary sensor stays unavailable."
        },
        "sensorSilent": {
          "title": "Sensor silent too long",
          "description": "Warn me if a managed or binary sensor hath not reported overlong."
        },
        "customBinary": {
          "title": "Custom Home Assistant binary sensor alert",
          "description": "Devise an alert of thy own for managed or binary_sensor entities."
        }
      },
      "triggers": {
        "becomesActive": "Sensor becomes active",
        "staysActive": "The watchman stayeth astir a while",
        "becomesInactive": "Sensor becomes inactive",
        "anyChange": "Sensor changes state",
        "unavailableFor": "Sensor is unavailable",
        "noActivityFor": "The watchman hath not spoken a while"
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
        "default": "{{sensor}} shall tell {{targets}} when it stirs.",
        "activity": "{{sensor}} shall tell {{targets}} when it stirs.",
        "opened": "{{sensor}} shall tell {{targets}} when it opens.",
        "leftOpen": "{{sensor}} shall tell {{targets}} if it stands open for {{duration}}.",
        "safety": "{{sensor}} shall tell {{targets}} when a peril is detected.",
        "deviceHealth": "{{sensor}} shall tell {{targets}} when the device craveth heed.",
        "unavailable": "{{sensor}} shall tell {{targets}} if it stays unavailable.",
        "silent": "{{sensor}} shall tell {{targets}} if it hath not reported for {{duration}}.",
        "custom": "{{sensor}} shall tell {{targets}} by the chosen trigger.",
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
        "usesDevicesDiscovery": "Candidate discovery useth the Devices view's own data model.",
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
        "numericThresholds": "For warmth, damp, CO2, or other numbered thresholds, make a Home Assistant threshold or template binary_sensor first, then add it here.",
        "binaryOnly": "Home Assistant entity targets are held to binary_sensor this time, yet Home Assistant binary sensor alerts may also watch tended RUBISE watchmen outright.",
        "canAlsoTriggerAlarm": "This addeth notices only. If a tended watchman also serve in Zones, it may yet rouse the alarm when armed.",
        "numericSensorsUnsupported": "Numbered watchmen are not yet served for Home Assistant binary sensor alerts.",
        "safetyBinarySensor": "Safety watchmen ought commonly to bear critical or emergency severity.",
        "severityBehavior": "Severity governeth the notification manner the chosen targets use.",
        "notificationOnly": "Sensor Alerts send notices and events only. They rouse not the alarm.",
        "rulesIntro": "Sensor Alerts warn the chosen targets when watchmen or zones stir. They play even whilst the alarm is disarmed and never rouse it.",
        "recentAlerts": "Late Sensor Alert cries appear here. Thou addest no alerts by hand from this tab."
      },
      "settings": {
        "description": "These serve new Sensor Alert rules that name no targets, severity, or cooldown of their own. Schedules follow Home Assistant time. The main alarm is untouched.",
        "defaultGroupHelp": "Used when a new Sensor Alert rule chooseth no target of its own.",
        "defaultSeverity": "Default severity",
        "defaultSeverityHelp": "Used by new or unnamed Sensor Alert rules. Severity governeth how the living notification engine bears the alert.",
        "defaultCooldown": "Default cooldown",
        "defaultCooldownHelp": "How long the same rule and watchman must wait ere they cry anew.",
        "scheduleTimezoneHelp": "Used for scheduled Sensor Alert windows, even overnight spans such as 22:00 to 06:00.",
        "fireEventsHelp": "Send forth also the rubise_home_alarm_sensor_alert event when a Sensor Alert soundeth. This is for Home Assistant automations and chronicle only; it rouseth not the alarm. Alarm Reactions tied to a rule play whether or not this be on."
      },
      "recent": {
        "clear": "Clear recent alerts",
        "clearConfirmTitle": "Clear the latest alerts, wilt thou?",
        "clearConfirmBody": "Wilt thou clear the Recent alerts feed? Only the Sensor Alerts feed is cleared. Alarm history and alert rules are not struck.",
        "clearSuccess": "The latest alerts are swept away.",
        "retentionTitle": "Recent alerts feed",
        "retentionDescription": "Recent alerts is a light feed of Sensor Alert firings, to show which rule did lately sound.",
        "retentionDays": "Keep recent alerts for",
        "retentionDaysHelp": "Days to keep Sensor Alert feed entries. Permitted span: 1 to 365.",
        "maxEntries": "Maximum recent alerts",
        "maxEntriesHelp": "The most Sensor Alert feed entries to keep. Permitted span: 10 to 1000.",
        "notAlarmHistory": "This feed is not the alarm's history nor the audit log.",
        "invalidSettings": "Write retention values for late alerts within the permitted range.",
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
        "managed": "RUBISE watchmen tended by the alarm. Best for doors, motion, RF Bridge watchmen, and other appointed guards.",
        "zone": "Watch every managed sensor in the chosen zones. Watchmen added later are counted of themselves.",
        "binary": "Safety or presence watchmen from Home Assistant, as smoke, gas, leak, door, motion, vibration, or occupancy."
      },
      "selection": {
        "managedHelp": "Choose one or more tended RUBISE watchmen to watch.",
        "zoneHelp": "Choose one or more zones. The rule watcheth the watchmen now given to them.",
        "zonesHelp": "Choose one or more zones. The rule watcheth the watchmen now given to them.",
        "binaryHelp": "Choose one or more Home Assistant binary sensors to watch.",
        "missingSaved": "Saved sensors needing attention",
        "missingSavedHelp": "This saved watchman is in the present candidate roll no more. Uncheck it to strike the reference."
      },
      "schedule": {
        "always": "Always active",
        "scheduled": "Scheduled",
        "disabled": "Disabled",
        "from": "Active from",
        "to": "Active until",
        "timezone": "Schedule time",
        "scheduledRange": "Scheduled {{start}}-{{end}}",
        "overnightHelp": "Overnight spans serve. For instance, 22:00 to 06:00 beginneth on the chosen day and runneth into the morrow."
      },
      "scheduleDescriptions": {
        "always": "This rule may cry at any hour.",
        "scheduled": "This rule crieth only within the chosen hours.",
        "disabled": "The rule is kept, yet shall not cry until enabled anew."
      },
      "zonePicker": {
        "title": "Select zones",
        "subtitle": "Zone rules of themselves cover the watchmen now in each chosen zone.",
        "sensorCount": "{{count}} sensors",
        "emptyWarning": "This zone hath no watchmen assigned.",
        "emptyBadge": "Empty zone",
        "sensorCount_one": "{{count}} sensor"
      },
      "preview": {
        "willNotify": "Shall notify:"
      },
      "empty": {
        "noSensors": "No watchmen are discovered",
        "noRulesTitle": "No Sensor Alert rules as yet",
        "noRulesBody": "Devise alerts for motion, doors, leaks, smoke, battery, tamper, or unavailable watchmen. Sensor Alerts cry even when disarmed.",
        "noRules": "No Home Assistant binary sensor alert rules. Add one to hear from chosen watchmen even when disarmed.",
        "noActiveAlerts": "No recent Sensor Alerts to tell.",
        "noRecentAlertsTitle": "No recent Sensor Alerts to tell.",
        "noRecentAlertsBody": "When a Sensor Alert rule soundeth, it appeareth here with rule, sensor, severity, target, and hour."
      },
      "status": {
        "active": "active",
        "critical": "critical",
        "acknowledged": "acknowledged"
      },
      "validation": {
        "ruleNameRequired": "The rule must bear a name",
        "selectSensor": "Choose at least one watchman",
        "selectZone": "Choose at least one zone",
        "selectEventType": "Choose at least one event type",
        "selectTarget": "Choose at least one notification target",
        "invalidSchedule": "Mend the schedule's hours.",
        "invalidCooldown": "Write a cooldown from 0 to 86400 seconds."
      },
      "errors": {
        "invalid_source": "Choose what this rule shall watch.",
        "notification_target_required": "Choose a herald's destination.",
        "unknown_notification_groups": "One of the chosen notification groups is no more.",
        "unknown_notification_devices": "One of the chosen notification devices is no more.",
        "invalid_severity": "Choose a true severity.",
        "invalid_sensor_alert_severity": "Choose a true default severity.",
        "invalid_schedule_mode": "Choose a true schedule mode.",
        "invalid_schedule_window": "Mend the schedule's hours.",
        "scheduled_windows_required": "Add a schedule window, or choose Always active.",
        "invalid_schedule_time": "Use true HH:MM hours.",
        "invalid_schedule_day": "Choose true days.",
        "invalid_cooldown": "Write a cooldown from 0 to 86400 seconds.",
        "zones_required": "Choose thou at least one zone.",
        "sensors_required": "Choose thou at least one watchman.",
        "entities_required": "Choose thou at least one Home Assistant binary sensor.",
        "only_binary_sensor_supported": "Only Home Assistant binary_sensor entities may serve here.",
        "unknown_managed_sensors": "One of the chosen managed watchmen is no more.",
        "rule_not_found": "This Sensor Alert rule is nowhere found.",
        "duplicate_rule_id": "A Sensor Alert rule with this ID already liveth.",
        "no_enabled_notification_targets": "No chosen notification target is now enabled and ready.",
        "notification_delivery_failed": "The test could reach no chosen notification target.",
        "unknown_notification_users": "One of the chosen persons is no more."
      },
      "description": "Send heralds from chosen watchmen even when disarmed.",
      "saved": "The sensor alert is sealed.",
      "alertSent": "A rehearsal cry is sent.",
      "alertSentCount": "The rehearsal cry is accepted by {{count}} target(s).",
      "testPartial": "The rehearsal cry is accepted by {{accepted}} target(s); {{failed}} target(s) failed.",
      "testOutcomeUnknown": "The notice request timed out after dispatch, yet may still have arrived.",
      "testNotSent": "The test was not sent. This rule cannot deliver alerts now. Check that the rule and Sensor Alerts are on.",
      "testWouldNotFireNow": "The test is sent. A true alert would not sound now, by reason of this rule's schedule or mode filter.",
      "confirmDelete": "Wilt thou strike this sensor alert rule?",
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
        "help": "Move chosen tended watchmen to an alert-only zone that rouseth naught. They may send Sensor Alert notices but shall not rouse the chief alarm from that zone.",
        "secondaryHelp": "Use this for watchmen thou wouldst watch without letting them rouse the alarm.",
        "zoneName": "Alert-only sensors",
        "unassignWhenUnchecked": "When unchecked, RUBISE may take the chosen watchmen out of the alert-only zone and leave them unassigned.",
        "confirmTitle": "Move watchmen to alert-only?",
        "confirmMessage": "Some chosen watchmen stand in alarm zones. Moving them to alert-only takes them out of those zones.",
        "confirmMove": "Move to alert-only"
      },
      "reactions": {
        "runs": "Runs: {{reactions}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Enabled rules",
          "temporarily_suspended": "For a time suspended",
          "user_disabled": "Disabled by user",
          "needs_attention": "Craveth heed and mending by hand"
        },
        "descriptions": {
          "enabled": "These rules are meant to run, and no removed device doth bar them.",
          "temporarily_suspended": "These rules are on, yet can send naught at present. Each doth say for what it waiteth.",
          "user_disabled": "These rules an administrator stilled; they are never roused of themselves.",
          "needs_attention": "Recovery is no longer safe or possible. Review and seal a sound new target ere thou enablest the rule."
        },
        "badges": {
          "suspended": "Suspended",
          "needsAttention": "Craveth thy heed"
        },
        "blockedBy": "Blocked by notification device dependency: {{devices}}",
        "unknownDevice": "removed or disabled target",
        "openDevices": "Open Devices",
        "noPhone": "None would be told. Rouse a phone in Devices, or edit the rule and choose whom to tell."
      },
      "deviceRules": {
        "help": "Rules made by tended devices, such as an ESPHome alarm panel. Amend them here or upon the device.",
        "status": "Status",
        "empty": "No device rules yet. Managed devices that make their own alert rules list them here."
      }
    },
    "devices": {
      "title": "Devices",
      "intro": {
        "title": "Connect devices",
        "body": "Connect Home Assistant entities to RUBISE Home Alarm. Devices helpeth thee find and add entities; their long tending is done in Sensors, Recipes, and Notifications."
      },
      "tabs": {
        "alarmSensors": "Alarm Sensors",
        "alarmActions": "Alarm Actions",
        "eventSources": "Event Sources",
        "notificationDevices": "Notification Devices",
        "lifecycle": "Lifecycle"
      },
      "lifecycle": {
        "sosUse": "SOS trigger sources that do use this sensor: {{count}}. They cannot start an SOS whilst it is removed, and purging doth delete them.",
        "recoveryUnavailable": "The saved settings of this item are lost, thus it cannot be restored. Choose “{{purge}}”, then “{{forget}}” under “{{suppressed}}”, and add it once more.",
        "title": "Lifecycle Center",
        "description": "Tend RUBISE's common stores in one place. ESPHome Manager and RF Bridge stores remain in their own panels.",
        "viewsLabel": "Lifecycle views",
        "views": {
          "active": "Active",
          "excluded": "Excluded",
          "suppressed": "Suppressed",
          "needs_attention": "Craveth thy heed"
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
        "empty": "No resources answer this lifecycle view.",
        "previewTitle": "Ponder these lifecycle changes",
        "previewDescription": "Ponder {{action}} for {{count}} resource(s). The whole batch prevaileth, or naught is saved.",
        "confirm": {
          "enable": "Living use resumeth. Unchanged ties resume only when every needful resource is active and enabled.",
          "disable": "Living use pauseth, yet saved ties remain bound.",
          "exclude": "The resource shall be disabled, parted from living use, and hidden from discovery. Safe ties are kept for a restoration proven free of quarrel.",
          "restore": "The resource is restored, yet disabled. Rules that lean on it remain suspended till thou press Enable. Unchanged safe ties return now; security authority still needeth a hand's approval.",
          "purge": "Settings and recovery records are struck for ever. A small tombstone remaineth, that discovery may not make the resource anew.",
          "forget": "The hushing tombstone is struck for ever. Discovery may offer this resource once more."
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
        "description": "Connect lights, switches, buttons, scripts, scenes, sirens, and other such engines, that Recipes may answer when the alarm changeth its state.",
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
        "mobileDevices": "Android and iPhone targets are found from Home Assistant's mobile_app notify services. Opening Devices or Notifications refresheth this list. Availability is but tidings.",
        "manualNotify": "Add notify services that are not found of themselves. Use the service name as HA showeth it, such as notify.mobile_app_phone or mobile_app_phone.",
        "customEventTargets": "Custom event targets may be chosen wherever a phone may, yet they fire a Home Assistant event and send no push notice.",
        "rfBridgeBinarySensors": "These watchmen are tended by the RF Bridge and followed of themselves. Use Bind as Input to tie an entity for living state tidings.",
        "manualInput": "Add any HA entity as an alarm input, good for entities not found of themselves, feigned watchmen, or custom crafts.",
        "registeredTargets": "These targets serve in Alarm Actions and Schedules. Add custom ones for entities not found of themselves.",
        "discoveredOutputs": "Lights, switches and other engines, found of themselves.",
        "eventEntities": "Event entities stir upon bodily deeds, as a button pressed or a doorbell rung. Their state is ever a timestamp; any change meaneth an event befell. Add them below as a Sensor Source to lead events into the alarm's passage."
      },
      "alarmSensors": {
        "title": "Alarm Sensors",
        "description": "Connect Home Assistant binary sensors, as doors, windows, motion, smoke, and leak watchmen, that they may rouse the alarm.",
        "recommendedDescription": "Counselled outer Home Assistant binary sensors are most often the fittest to add as alarm watchmen.",
        "rubiseEntitiesDescription": "These binary sensors are wrought by RUBISE Home Alarm to be seen in Home Assistant. They are commonly joined through their source already and need not be added back as alarm watchmen.",
        "sourceManagedDescription": "These entities come from MQTT or RF Bridge sources that RUBISE Home Alarm already tendeth through the Sensors, MQTT Manager, or RF Bridge tabs. They hide here of custom, to shun doubled bindings.",
        "otherDescription": "Other binary sensors may yet serve, but their device class is none of the common alarm kinds. Look upon the entity state ere thou addest.",
        "manualDescription": "Add any Home Assistant binary_sensor as an alarm input if it was not found of itself. Use the entity ID just as Home Assistant showeth it.",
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
          "noConnected": "No Home Assistant alarm watchmen are joined yet.",
          "noRecommended": "No counselled outer binary sensors are found.",
          "noOther": "No other binary sensors are found."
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
        "typesHelp": "What do these kinds signify?"
      },
      "eventSources": {
        "title": "Event Sources",
        "description": "Connect Home Assistant event entities, as buttons, doorbells, remotes, or single deeds, that their events may be turned into alarm watchman stirrings.",
        "help": "Event sources play not as common open and shut watchmen. They stir when an event befalleth, then await the next.",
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
        "notifyEntityHelp": "Choose or write a Home Assistant notify entity. Browser Push targets use HTML5 callbacks when at hand.",
        "notifyServiceHelp": "Use the Home Assistant notify service name. The notify. prefix is at thy choice.",
        "payloadProfiles": {
          "basicMessage": "Basic message",
          "titleMessage": "Title + message",
          "mobileApp": "Mobile App compatibility",
          "customData": "Custom data"
        },
        "targetExists": "This target liveth already. Saving shall amend its name and enabled state.",
        "displayNameOptional": "Display name (optional)",
        "displayNameHelp": "Falleth back to a readable form of the service name",
        "displayNamePickerHelp": "Shown in the notification target pickers",
        "enableTargetNow": "Enable as notification target now",
        "eventType": "Event type",
        "eventTypeHelp": "The Home Assistant event type to send when this target receiveth a notice",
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
        "staticEventDataHelp": "An object merged into the sent Home Assistant event, if thou wilt. Example: {\"route\":\"security\"}",
        "bindHeading": "Bind — {{name}}",
        "addAlarmInput": "Add alarm input",
        "entityLabel": "Entity",
        "entityId": "Entity ID",
        "entityIdHelp": "The full Home Assistant entity ID to use as an alarm input trigger",
        "entityFound": "Found: {{name}} — state: {{state}}",
        "entityFoundName": "Found: {{name}}",
        "entityNotFound": "Not found in Home Assistant, yet it shall be saved.",
        "createNewSensor": "Create new sensor",
        "linkExistingSensor": "Link to existing sensor",
        "sensorIdExtHelp": "Must end with _ext for entity-bound watchmen",
        "sensorIdPatternHelp": "Must match [a-z0-9_]+; an ending of _ext is counselled",
        "selectSensor": "Select sensor",
        "activeStates": "Active states (comma-separated)",
        "activeStatesHelp": "Default: on",
        "bind": "Bind",
        "addCustomTarget": "Add custom target",
        "customTargetEntityHelp": "The device's full Home Assistant entity ID",
        "customTargetNameHelp": "Falleth back to the entity's friendly name or ID",
        "addTarget": "Add target",
        "addCustomEvent": "Add custom event",
        "customEventTypeHelp": "The Home Assistant event type string to send",
        "customEventNameHelp": "A readable label shown in the Recipes deed picker",
        "customEventIntro": "Custom events appear in the Recipes deed builder and fire by the Home Assistant event bus. Use these when thou wouldst rouse thine own automations rather than rule engines outright.",
        "addEvent": "Add event",
        "addSensorSource": "Add as sensor source",
        "label": "Label",
        "eventTypesFilter": "Event types filter (if thou choose none, all events rouse)",
        "customEventTypes": "Custom types (comma-separated, optional)",
        "targetSensor": "Target sensor",
        "missingEventType": "missing event type"
      },
      "errors": {
        "eventTypeFormat": "The event type must contain naught but letters, numbers and underscores",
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
        "description": "Tend the Companion App, HTML5 browser push, notify entity, old service, and event-output targets.",
        "help": "Discover notification targets from Home Assistant, then ponder and enable them in RUBISE. Hand-made services and event outputs stay for crafts that cannot be discovered.",
        "appLabel": "RUBISE App",
        "status": {
          "ready": "Ready",
          "setupRequired": "Setup required",
          "needsAttention": "Craveth thy heed"
        },
        "summary": {
          "user": "User: {{user}}",
          "profile": "Profile: {{profile}}",
          "delivery": "Delivery: {{status}}",
          "secureActions": "Secure actions: {{status}}"
        },
        "registrations": {
          "title": "App registrations",
          "description": "Tend the RUBISE App installations that have joined this Home Assistant house. Registration authority is apart from notification-target delivery.",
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
          "empty": "No RUBISE App registrations have joined yet.",
          "revokedTitle": "Advanced · Registration history",
          "revokedDescription": "Revoked records hide from the chief device list and are swept of themselves after the appointed keeping.",
          "noRevoked": "No registrations have yet been revoked.",
          "historyPage": "Page {{page}} of {{pages}}",
          "ready": "Ready",
          "setupRequired": "Setup required",
          "signedOut": "Signed out",
          "offline": "Offline",
          "disabled": "Disabled",
          "needsAttention": "Craveth thy heed",
          "takeoverPending": "A reconnection from another Home Assistant user was proven by this device on {{time}}. No authority passed over. Review the account, and revoke this registration if the change was expected.",
          "roleRequestPending": "Role asked: {{role}}. Alarm controls pause until this request is settled in device setup.",
          "denyRoleRequest": "Deny role request",
          "approveWithoutNotifications": "Approve without notifications",
          "denyRoleConfirm": "Refuse the request for {{role}}? The present approved role and registration shall remain.",
          "approveTakeover": "Approve account change",
          "rejectTakeover": "Reject request",
          "approveTakeoverTitle": "Approve this account change?",
          "rejectTakeoverTitle": "Reject this account change?",
          "approveTakeoverWarning": "The former assignment and every working device key shall be struck. The new Home Assistant account must finish its setup ere it gaineth any RUBISE authority.",
          "rejectTakeoverWarning": "The asking account shall gain no authority. The present registration and assignment remain unchanged.",
          "orphanedTransport": "The old Home Assistant mobile-app transport could not be struck of itself. It holdeth no RUBISE authority; remove the old Home Assistant device entry at thy next tending.",
          "advancedDiagnostics": "Advanced diagnostics",
          "registrationHistory": "Registration history",
          "inactiveExpiry": "Inactive registration expiry (days)",
          "revokedRetention": "Revoked record retention (days)",
          "retentionHelp": "Pending, active, and signed-out devices are revoked after 1–365 idle days. Disabled devices are spared. Revoked particulars are kept 7–365 days.",
          "saveRetention": "Save retention settings",
          "haCleanup": "Clean up Home Assistant app devices",
          "haCleanupHelp": "Removeth the devices and watchmen that old or replaced RUBISE app sign-ins left in Home Assistant. Home Assistant Companion devices are never touched.",
          "haCleanupConfirm": "Remove {count} stale RUBISE app devices from Home Assistant? {names}",
          "haCleanupNone": "No stale RUBISE app devices dwell in Home Assistant.",
          "haCleanupDone": "Removed {count} stale RUBISE app devices from Home Assistant.",
          "retentionConfirm": "{{count}} registration(s) have already passed {{days}} days of idleness and shall be revoked forthwith. Apply this shorter span?",
          "lastTrustedActivity": "Last trusted activity: {{time}}",
          "notificationReady": "RUBISE alerts ready",
          "notificationPaused": "RUBISE alerts paused",
          "revocationReason": "Reason: {{reason}}",
          "feedback": {
            "set_alias": "Registration name saved.",
            "disable": "{{count}} registrations disabled.",
            "enable": "{{count}} registrations re-enabled.",
            "revoke": "{{count}} registrations revoked and unlinked from RUBISE.",
            "approve_takeover": "Account change approved. The device must finish its setup anew.",
            "reject_takeover": "Account change request rejected.",
            "deny_role_request": "Role request refused. The present approved role is unchanged.",
            "approve_targetless_panel": "Alarm Panel approved. Notification delivery stayeth unlinked.",
            "disable_one": "{{count}} registration disabled.",
            "enable_one": "{{count}} registration re-enabled.",
            "revoke_one": "{{count}} registration revoked and unlinked from RUBISE.",
            "sos_button_on": "SOS button turned on for this phone.",
            "sos_button_off": "SOS button turned off for this phone."
          },
          "manageFailed": "The app registration change could not be sealed.",
          "noTarget": "RUBISE could not yet make a setup target for this app registration. Keep the app joined, then try Complete setup anew.",
          "renameTitle": "Rename app registration",
          "selectTargetTitle": "Choose notification target",
          "revokeTitle": "Revoke {{count}} app registrations?",
          "alias": "Administrator alias",
          "aliasHelp": "This name dwelleth only in RUBISE and is not written over when the app joineth anew. Leave it empty to use the reported device name.",
          "selectTargetHelp": "Choose the Home Assistant notification target for {{name}}.",
          "notificationTarget": "Notification target",
          "revokeWarning": "Revocation is final. RUBISE access, registered keys, assignments, and awaiting secure approvals of the chosen registrations shall be struck.",
          "haRegistrationRemains": "RUBISE also striketh this phone's device and its sensors from Home Assistant. Home Assistant Companion devices are not touched.",
          "confirmRevoke": "Revoke registration",
          "sosButton": {
            "title": "SOS button",
            "confirm": "This phone shall bear an SOS button. Press and hold raiseth an emergency. No PIN is needed.",
            "limit": "Personal phones alone in this release.",
            "hiddenUntilOn": "Till SOS be on, the button stayeth hidden."
          },
          "notifyNameConflict": "This RUBISE registration and another app on the same phone, commonly the Home Assistant Companion, share the Home Assistant notify name {{service}}. Automations that use it may reach the wrong app. Revoke this registration if the RUBISE app be no longer installed, or open the RUBISE app that it may register under its own name.",
          "replacedTargetOff": "This phone had taken up the notices of {{name}}, which yet receiveth no alerts.",
          "bringBackReplaced": "Bring back {{name}}"
        },
        "readinessChecks": {
          "target_active": {
            "label": "Device is active",
            "help": "Restore this device if it was struck from RUBISE."
          },
          "target_enabled": {
            "label": "RUBISE alerts are enabled",
            "help": "Turn on Receive RUBISE alerts on this device, then save anew."
          },
          "target_available": {
            "label": "Home Assistant can reach the app",
            "help": "Open the app and see to its Home Assistant notification registration and permissions."
          },
          "user_assigned": {
            "label": "A RUBISE user is appointed",
            "help": "Choose the person that owneth or useth this device."
          },
          "user_access": {
            "label": "The appointed user presently hath access",
            "help": "Ponder the user's access schedule and permissions."
          },
          "personal_profile": {
            "label": "Personal profile is selected",
            "help": "Secure device approval needeth the Personal profile."
          },
          "secure_action_enabled": {
            "label": "Secure device approval is enabled",
            "help": "Enable secure device approval for guarded alarm deeds."
          },
          "capability_supported": {
            "label": "Authenticated actions are supported",
            "help": "Renew or register anew the RUBISE app, that Home Assistant may tell of authenticated action support."
          },
          "restore_reconciled": {
            "label": "Restored security state is reconciled",
            "help": "Ponder and save the device assignment after restoring a backup."
          }
        },
        "setup": {
          "title": "Appoint a notification target",
          "appTitle": "Set up RUBISE App",
          "essentials": "Essentials",
          "appRegistration": "App registration",
          "appRegistrationHelp": "Choose the pending RUBISE App registration shown on the phone thou art setting up.",
          "selectAppRegistration": "Choose an app registration",
          "appRegistrationRequired": "Choose the pending RUBISE App registration for this notification target.",
          "advanced": "Advanced notification and security settings",
          "advancedSecurity": "Protected action policy",
          "total": "Total targets",
          "companionDevices": "Companion App devices",
          "browserPush": "Browser push",
          "noBrowserPush": "No browser push targets are appointed.",
          "otherServices": "Other notification services",
          "progressLabel": "Device setup progress",
          "identityStep": "Identity",
          "alertsStep": "Alerts & security",
          "reviewStep": "Review",
          "previous": "Back",
          "next": "Next",
          "delivery": "Receive RUBISE alerts on this device",
          "deliveryHelp": "When enabled, RUBISE sendeth alarm and system tidings to this device. Turning it off pauseth alerts without striking its setup.",
          "companionSecurity": "Personal Companion security",
          "securityHelp": "Guarded deed approval is tender to security and is saved forthwith through Credential Manager, with administrator and Config Lock proofs.",
          "assignedUser": "Assigned RUBISE user",
          "unassigned": "Not assigned",
          "usageProfile": "Device usage profile",
          "secureApproval": "Allow secure device approval",
          "pinFallback": "Permit the RUBISE PIN as understudy",
          "readiness": "Setup readiness",
          "readinessHelp": "Every proof must pass ere this personal device may securely approve guarded alarm deeds.",
          "deliveryReadinessHelp": "Proving seeth to delivery and the needs of the chosen usage profile.",
          "readinessNotChecked": "Save and prove to try this device.",
          "userRequired": "Choose an appointed RUBISE user for Personal or Shared alarm interface profiles.",
          "saveAndVerify": "Save and verify",
          "savingAndVerifying": "Saving and verifying…",
          "verifiedReady": "Setup is saved and this device standeth ready.",
          "verifiedAttention": "Setup is saved, yet one or more readiness proofs need heed.",
          "savedVerificationFailed": "Setup is saved, but readiness could not be proven. See to the connection and try again.",
          "partialSave": "Companion security is saved, but notification settings are not. The saved security state was refreshed; ponder the error and save anew.",
          "saveFailed": "The Companion App setup could not be sealed.",
          "staleConflict": "This setup was changed elsewhere whilst thou wast amending. Thy draft is kept. Ponder these fields ere thou savest anew: {{fields}}",
          "useDeviceDefault": "Use device default",
          "testTitle": "Test notification target",
          "testKind": "Test type",
          "testPlain": "Plain notification",
          "testPlainHelp": "Proveth plain delivery without action buttons.",
          "testActionable": "Action buttons",
          "testActionableHelp": "Sendeth a harmless Open RUBISE button. It neither armeth, disarmeth, acknowledgeth, nor cleareth aught.",
          "testSeverity": "Test severity",
          "sendTest": "Send test",
          "testConfirmed": "The target confirmed receipt of the test notice.",
          "testAccepted": "Home Assistant took the test. Look upon the far end to confirm it was shown.",
          "testUnconfirmed": "Home Assistant finished the send, yet RUBISE had no word from the device. See to the Companion App notice registration, permissions, and push diagnostics.",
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
          "removedDescription": "Barred targets are kept saved, that discovery may not add them anew. They are disabled and parted from every RUBISE road.",
          "empty": "No struck notification devices.",
          "removedAt": "Removed: {{time}}",
          "stableId": "Stable ID: {{id}}",
          "notAvailable": "Not available",
          "feedback": {
            "removed": "The device is struck from RUBISE and {{count}} living ties were parted. Safe roads are saved for recovery.",
            "restored": "The device is restored, yet disabled. {{restored}} safe roads are regained; {{conflicts}} quarrels and {{manual}} hand-wrought ties yet need thine eye.",
            "purged": "The device's settings are struck for ever. Delivery history abideth. Suspended rules that leaned on it now need mending by hand.",
            "restoredStillOff": "The device is restored but yet off, so it receiveth naught. Turn it on when thou art ready.",
            "turnOn": "Turn on"
          },
          "dialog": {
            "title": "Remove this notification device from RUBISE?",
            "detach": "The target shall be disabled and parted from all RUBISE notification roads.",
            "discovery": "Discovery shall remember the barring and shall not add nor enable this target anew.",
            "homeAssistant": "The Home Assistant entity, device, service, or HTML5 browser registration beneath shall not be struck.",
            "restore": "Thou mayst restore it anon, but it shall return disabled and without road."
          },
          "purgeDialog": {
            "title": "Banish this removed device for ever?",
            "warning": "This striketh for ever the RUBISE device settings, saved tastes, and its own message template overrides. It cannot be restored.",
            "history": "The notification delivery history that liveth is kept.",
            "homeAssistant": "The Home Assistant entity, device, service, or HTML5 browser registration beneath is not struck.",
            "suppression": "For targets Home Assistant found, RUBISE keepeth only a hidden hushing mark, that discovery may not make the device anew."
          },
          "preview": {
            "automatic": "Dependency-safe route changes",
            "routeCount": "{{count}} safe road bindings may be parted or restored of themselves.",
            "sensorAlerts": "{{count}} Sensor Alert rules may suspend or resume, as usable enabled targets allow.",
            "manual": "Manual reapproval or permanently revoked state",
            "conflicts": "{{count}} roads cannot be restored of themselves, for their owner was amended or struck.",
            "conflicts_one": "{{count}} road cannot be restored of itself, for its owner was amended or struck."
          },
          "restoreDialog": {
            "title": "Restore this notification device unto RUBISE?",
            "disabled": "The device returneth disabled. Roads may be regained, but delivery resumeth not till an administrator enable it.",
            "manual": "Trusted no-PIN authority, Quick Arm authority, and revoked living deeds are never restored of themselves."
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
            "available": "Home Assistant doth presently offer this browser push target.",
            "temporarilyUnavailable": "The saved target is for now not to be had. Its settings and ties are kept.",
            "subscriptionExpired": "The browser subscription refused a send as lapsed. Register browser push anew, then set the new endpoint in this target's place.",
            "registrationRemoved": "The former browser registration is no longer present in Home Assistant.",
            "entityMissing": "The saved Home Assistant notification entity is not now loaded.",
            "disabled": "This notification entity is disabled in Home Assistant's entity registry.",
            "pendingReload": "RUBISE bade Home Assistant reload HTML5 Push Notifications and awaiteth the reckoning.",
            "replacementAvailable": "A new unsettled browser registration is at hand. Ponder it ere thou replace the saved endpoint.",
            "unknown": "RUBISE could not judge the present health of this target."
          },
          "feedback": {
            "replaced": "Replacement saved. The groups, rules, and templates that live still point to the same RUBISE target.",
            "registrationReady": "The browser registration is noted. Reload HTML5 Push Notifications, then seek the new endpoint anew.",
            "reloaded": "HTML5 Push Notifications reloaded and runtime status rechecked.",
            "reloadUnavailable": "Reloading of itself was not to be had. Open {{path}}, reload it, then look again.",
            "rechecked": "Runtime status rechecked.",
            "testAccepted": "Home Assistant took the test request. This proveth not that the browser showed it.",
            "testConfirmed": "The browser confirmed receipt of the test notice.",
            "testUnconfirmed": "Home Assistant's push provider took the test, but RUBISE had no browser word within 3 seconds. See to browser and OS notice permissions, site data and the service worker, and the reverse-proxy HTTPS and WebSocket handling."
          },
          "repair": {
            "title": "Repair browser push target",
            "stepsTitle": "Recovery steps",
            "stepOpen": "Open Home Assistant in the browser that ought to receive notices.",
            "stepRegister": "Permit notices and register HTML5 browser push anew.",
            "stepRecheck": "Return hither and choose Recheck. If a new endpoint appear, set it in the saved one's place below.",
            "manualPath": "Manual path: {{path}}.",
            "endpoint": "Newly discovered HTML5 endpoint",
            "chooseReplacement": "Choose a replacement",
            "preserveReferences": "Replacement changeth only the Home Assistant endpoint. The steadfast RUBISE target ID and all ties that live are kept."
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
            "description": "These HTML5 endpoints are seen in Home Assistant but not appointed in RUBISE. Ponder the browser name ere thou add one; RUBISE never guesseth an owner by name.",
            "available": "Available to add"
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Door / gate",
          "description": "Telleth whether a door, gate, or like contact watchman standeth open or shut. It commonly rouseth the alarm when opened."
        },
        "window": {
          "label": "Window",
          "description": "Telleth whether a window contact watchman standeth open or shut. It commonly rouseth the alarm when opened."
        },
        "opening": {
          "label": "Opening",
          "description": "Telleth whether a door, window, hatch, or like opening is open or shut."
        },
        "motion": {
          "label": "Motion",
          "description": "Telleth of movement. It commonly rouseth the alarm when motion stirreth."
        },
        "occupancy": {
          "label": "Occupancy",
          "description": "Telleth of presence or tenancy. It commonly rouseth the alarm when presence stirreth."
        },
        "vibration": {
          "label": "Vibration",
          "description": "Telleth of shaking, tampering, blow, or movement upon a guarded thing."
        },
        "smoke": {
          "label": "Smoke",
          "description": "Telleth of smoke. Commonly used for safety alerts and urgent notices."
        },
        "moisture": {
          "label": "Moisture / water leak",
          "description": "Telleth of water or damp. Commonly used for safety alerts or automation answers."
        },
        "gas": {
          "label": "Gas",
          "description": "Telleth of perilous gas. Commonly used for safety alerts and urgent notices."
        },
        "carbonMonoxide": {
          "label": "Carbon monoxide",
          "description": "Telleth of carbon monoxide. Commonly used for safety alerts and urgent notices."
        },
        "tamper": {
          "label": "Tamper",
          "description": "Telleth that a watchman or device may have been opened, moved, or tampered with."
        },
        "battery": {
          "label": "Battery",
          "description": "Telleth of a failing battery. Good for upkeep notices, not to rouse the alarm for intrusion."
        },
        "unknown": {
          "label": "Unknown",
          "description": "The entity showeth no known device class. Thou mayst yet add it by hand, but prove which state ought to count as stirring."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Light",
          "description": "May be turned on and off, and may serve brightness, colour, or effects."
        },
        "switch": {
          "label": "Switch",
          "description": "A plain on/off engine, as a siren relay, plug, or power switch."
        },
        "button": {
          "label": "Button",
          "description": "A momentary deed as reboot, pulse, test, or trigger. Buttons stay not on nor off."
        },
        "script": {
          "label": "Script",
          "description": "Runneth a Home Assistant script. Good for knotty alarm answers."
        },
        "scene": {
          "label": "Scene",
          "description": "Rouseth a saved Home Assistant scene."
        },
        "siren": {
          "label": "Siren",
          "description": "Ruleth a siren entity if one be had. Good for answers to a roused alarm."
        },
        "select": {
          "label": "Select",
          "description": "A deeper engine with choosable options. Use it only when thou knowest the device's manner."
        },
        "number": {
          "label": "Number",
          "description": "A deeper engine with numbered values. Use it only when thou knowest the device's manner."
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
        "noMobileDevices": "No mobile app notification devices are found yet.",
        "noManualDevices": "No hand-added notification devices yet.",
        "noCustomEventTargets": "No custom event notification targets yet.",
        "noBinarySensors": "No compatible binary sensors are found.",
        "noRegisteredTargets": "No registered targets yet. Register entities below or add thine own.",
        "noOutputEntities": "No output entities are found.",
        "noEventEntities": "No event entities were found by discovery.",
        "noConnectedEventSources": "No event sources are joined yet. Add one from the list below."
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
        "rubiseRfBridgeBinarySensors": "Binary sensors shown by the integrated RF Bridge. These appear only when RF Bridge binary sensor exposure is enabled."
      },
      "sourceManaged": {
        "title": "Source-managed binary sensors",
        "description": "These entities are wrought or tended by RUBISE Home Alarm sources such as MQTT or RF Bridge. They hide here of custom, to shun doubled bindings.",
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
        "excludeWarning": "Strike this entity from RUBISE? Its living RUBISE ties shall be parted, and it shall wait among Removed devices to be restored.",
        "purgeTitle": "Strike this removed entity for ever from RUBISE?",
        "purgeWarning": "This striketh the saved barring and cannot be undone. If the entity yet liveth in Home Assistant, discovery may offer it anew.",
        "homeAssistantUnchanged": "The Home Assistant entity or device beneath is not struck.",
        "excludedFeedback": "The entity is struck from RUBISE. {{count}} living ties were parted.",
        "restoredFeedback": "The entity is restored to discovery. Ponder and enable it anew ere it may rouse alarm roads.",
        "purgedFeedback": "The removed entity is struck for ever from RUBISE's stores. It may be found again if it yet liveth in Home Assistant."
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
        "guidedTest": "Rehearse the alarm with a guide"
      },
      "pin": {
        "code": "Code",
        "enterCode": "Enter code",
        "enterCodeForAction": "Speak thy code to {{action}}"
      },
      "status": {
        "ready": "Ready",
        "readyToArm": "The watch is ready to be set",
        "protected": "Protected",
        "stateUnavailable": "The state is not to be had",
        "alarmTriggered": "The peril bell hath rung",
        "triggeredBy": "Stirred by {{sensor}}",
        "entryDelay": "Entry delay · {{time}}",
        "exitDelay": "Exit delay · {{time}}",
        "lockedOutRemaining": "Locked out · {{time}}",
        "activeSensors": "{{count}} watchmen astir",
        "lastSensor": "Last watchman: {{sensor}}",
        "lastActivity": "Last deed: {{sensor}}",
        "activeSensors_one": "{{count}} watchman astir"
      },
      "sections": {
        "activeSensors": "Active sensors",
        "recentActivity": "Recent deeds"
      },
      "sensors": {
        "more": "+ {{count}} more besides",
        "noneActive": "No watchmen astir",
        "noRecentActivity": "No recent deeds"
      },
      "timers": {
        "exit_delay": "Exit delay",
        "entry_delay": "Entry delay",
        "trigger_timeout": "Trigger timeout",
        "lockout": "PIN lockout"
      },
      "messages": {
        "ready": "Ready",
        "readyToArm": "The watch is ready to be set",
        "sensorsActive": "{{count}} sensors active",
        "noModesEnabled": "No states of vigil are enabled. Appoint them in RUBISE Home Alarm.",
        "enterPin": "Speak thy PIN",
        "pinRequired": "Thy PIN is required",
        "wrongPin": "A false PIN",
        "pinLocked": "The PIN is barred",
        "commandAccepted": "Thy command is accepted",
        "commandUnavailable": "The command is not to be had",
        "commandNotAllowed": "The command is not permitted",
        "missingCode": "Thy PIN is required",
        "invalidPayload": "The command's burden is not sound",
        "triggeredBy": "Stirred by {{sensor}}",
        "recentActivity": "Recent deeds",
        "activeSensors": "Active sensors",
        "lastAction": "Last deed",
        "sourceHealth": "Source health",
        "configError": "Appoint an alarm_control_panel entity for this card.",
        "eventsUnavailable": "Living tidings are not to be had; thou mayst need to fall back on asking.",
        "safetyGestureEnabled": "The safety gesture standeth ready",
        "sensorsActive_one": "{{count}} watchman astir"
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
          "description": "Auto followeth the tongue of the RUBISE panel when it may, then that of Home Assistant, with English as the understudy."
        },
        "iconUrl": {
          "label": "Custom icon URL",
          "description": "An image URL, if thou wilt. Should it fail, the RUBISE emblem playeth its part."
        },
        "hiddenAction": {
          "title": "Hidden action",
          "enabled": "Enable hidden action",
          "description": "A hidden gesture, if thou wilt, for cries of emergency/SOS, with no SOS button upon the stage.",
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
          "confirm": "Require thy confirmation",
          "disarmWarning": "If Disarm doth open PIN confirmation, appoint a keypad-button gesture as an understudy."
        }
      },
      "more": {
        "showAll": "Show all",
        "back": "Back",
        "close": "Draw the Curtain",
        "recentActivityTitle": "Recent deeds",
        "activeSensorsTitle": "Active sensors",
        "count": "{{count}} items",
        "count_one": "{{count}} item"
      },
      "hiddenAction": {
        "ready": "The deed is ready",
        "confirm": "Confirm",
        "cancel": "Stay Thy Hand",
        "sent": "The deed is sent",
        "failed": "The deed hath failed",
        "prompt": "Confirm this deed, or stay thy hand."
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
        "onceHelp": "Playeth once upon this date, then turneth itself off. Thou mayst arm it anew after.",
        "onceOn": "Once on {{date}}",
        "dateRequired": "Choose the day it shall run."
      },
      "skip": {
        "skipNext": "Pass over the next run",
        "undo": "Undo skip",
        "skipping": "Passing over {{date}}"
      },
      "runOnce": {
        "label": "Run once, then fall silent",
        "help": "Turneth itself off after its next sound run. Arm it anew to use it again.",
        "badge": "Runs once",
        "rearm": "Turn on again"
      },
      "nobodyHome": {
        "label": "Only when none is home",
        "help": "Useth the household from Phone Departure, or every Home Assistant person if there be none. If any be home, or presence cannot be proven, naught is armed.",
        "badge": "Nobody home"
      },
      "dateRange": {
        "label": "Limit to dates",
        "help": "Playeth only between these dates, then turneth itself off.",
        "from": "From",
        "to": "To",
        "badge": "{{start}} – {{end}}"
      },
      "randomOffset": {
        "label": "Random offset (minutes)",
        "help": "Shifteth each start and end by up to these many minutes, diversely each day, that the house seem not automated. 0 turneth it off.",
        "badge": "Random ±{{minutes}} min"
      },
      "reactionLimits": {
        "title": "When to react",
        "delay": "Delay (seconds)",
        "delayHelp": "With a delay, the deeds play only if the alarm is yet in the same state when the delay endeth.",
        "cooldown": "Cooldown (minutes)",
        "window": "Only between these times",
        "windowHelp": "The span may cross midnight.",
        "mode": "Only when armed as",
        "modeHelp": "Proveth the mode in which the alarm was armed.",
        "sensorAlertNote": "For a Sensor Alert, the mode is the alarm's present mode, and Only when disarmed matcheth whilst the alarm is disarmed. After a delay, the deeds play if the reaction is yet on and yet joined to the rule.",
        "delayBadge": "After {{seconds}} s",
        "cooldownBadge": "Cooldown {{minutes}} min"
      },
      "results": {
        "skipped_by_user": "Skipped",
        "household_home": "Someone was at home",
        "householdHomeNamed": "{{name}} was at home",
        "household_unknown": "A household member's whereabouts were unknown",
        "household_unavailable": "The household's presence was not to be had",
        "missed_while_offline": "Missed whilst Home Assistant slept offline",
        "cooldown_active": "Cooldown",
        "outside_schedule": "Without its appointed days or hours",
        "mode_filter_inactive": "The alarm's mode did not match",
        "state_changed_during_delay": "The alarm's state changed during the delay",
        "action_target_not_registered": "The device is not yet set under Devices → Alarm Actions",
        "action_target_unavailable": "The device is not to be had",
        "action_capability_changed": "The device doth no longer support this deed",
        "action_confirmation_required": "The deed must be confirmed in the recipe",
        "action_target_excluded": "The device was removed from Alarm Actions",
        "action_validation_failed": "The deed's ordinances suit not the device",
        "incomplete_action": "A deed is left unfinished",
        "service_call_timeout": "Home Assistant did not confirm the deed in time"
      },
      "errors": {
        "once_date_in_past": "That day and hour are already past.",
        "date_range_in_past": "That span of days hath already ended.",
        "no_next_run": "There is no coming run to pass over.",
        "smart_arm_rule_revision_conflict": "This rule was changed elsewhere, as in the RUBISE app. Reload and try again.",
        "invalid_recurrence": "Choose a true repeat.",
        "nobody_home_requires_arm": "\"Only when nobody is home\" serveth for arming alone.",
        "invalid_date_range": "Choose a start on or before the end date.",
        "invalid_random_offset": "The random offset must be 0 to 60 minutes, good friend.",
        "invalid_cooldown_seconds": "The cooldown must be 0 to 1440 minutes, good friend.",
        "invalid_delay_seconds": "The delay must be 0 to 3600 seconds, good friend.",
        "invalid_time_window": "Choose thou different hours to start and end.",
        "scheduler_unavailable": "The scheduler doth not yet play. Try again anon.",
        "tag_is_personal": "This is another's personal tag, and so it cannot play deeds.",
        "tag_already_used": "Another tag in this list already useth it.",
        "tag_not_in_home_assistant": "Home Assistant hath this tag no more.",
        "alarm_step_not_allowed": "Choose what the alarm doth under Alarm, not as a deed."
      },
      "title": "Recipes",
      "description": "Recipes perform simple deeds when the alarm changeth state or a schedule's hour cometh. They may govern lights, switches, scenes, scripts, or send compatibility events. Recipes do not replace Home Assistant automations; they give swift alarm-minded shortcuts.",
      "time": {
        "automaticTimezone": "Followeth Home Assistant time of itself ({{timezone}}). Changes of timezone and 12/24-hour display apply without amending this schedule."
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
        "alarmReactions": "Play deeds when the alarm entereth a chosen state, as triggered, armed away, or disarmed, or when a tied Sensor Alert rule soundeth.",
        "actionSchedules": "Run deeds at a fixed hour. Thou mayst bind the schedule to one alarm mode.",
        "vacationSchedules": "Run deeds that feign presence whilst thou art away or Vacation mode reigneth.",
        "alarmScheduler": "Arm the alarm of itself at appointed hours. Scheduled disarm is at thy choice and should be used warily.",
        "smartArmTriggers": "Let chosen watchmen ask for arming by the common alarm passage. Smart Arm can arm only; it never disarmeth the alarm."
      },
      "alarmReactions": "Alarm reactions",
      "inputAdapters": "Input adapters",
      "vacationSchedules": "Vacation schedules",
      "addAlarmAction": "Add Alarm Action",
      "editAlarmAction": "Edit Alarm Action",
      "addSchedule": "Add Schedule",
      "editSchedule": "Edit Schedule",
      "noAlarmActions": "No alarm actions are appointed.",
      "noSchedules": "No schedules are appointed.",
      "noActions": "No actions",
      "test": "Test",
      "testing": "Testing...",
      "fired": "Fired!",
      "confirmDelete": "Shalt thou strike {{name}}? Its runtime state goeth with it.",
      "testLiveConfirm": "This is a living test of {{name}} and shall perform {{count}} true action(s). It may move connected engines or change the alarm state. Proceed?",
      "testUnnamedRecipe": "this recipe",
      "operationalStates": {
        "active": "Ready",
        "suspended": "Suspended",
        "needs_attention": "Craveth thy heed",
        "invalid": "Invalid"
      },
      "issues": {
        "invalid_recurrence": "A false repeat setting",
        "invalid_date_range": "A false span of dates",
        "invalid_random_offset": "A false random offset",
        "nobody_home_requires_arm": "The nobody-home check is for arming alone",
        "invalid_cooldown_seconds": "Invalid cooldown",
        "invalid_delay_seconds": "Invalid delay",
        "invalid_time_window": "Invalid time window",
        "invalid_days": "Invalid days",
        "action_target_removed": "An action target hath been removed",
        "action_target_disabled": "An action target is stilled",
        "action_target_purged": "An action target was struck for ever",
        "recipe_changed_while_suspended": "The recipe changed whilst suspended",
        "approval_required": "An administrator's approval is required",
        "approval_revoked": "The administrator's approval was revoked",
        "approval_schedule_changed": "Changes to the schedule revoked approval",
        "legacy_pin_migration_review_required": "Review is required after the old stored PIN authority was removed",
        "invalid_name": "The name is not valid",
        "invalid_alarm_action": "The alarm deed is not valid",
        "days_required": "Choose thou at least one weekday",
        "invalid_time": "The appointed hour is not valid",
        "invalid_timezone": "The timezone is not a true IANA timezone",
        "scheduled_disarm_not_allowed": "Scheduled disarm hath not been expressly permitted",
        "id_required": "The recipe's identifier is wanting",
        "trigger_states_required": "Choose at least one alarm state or Sensor Alert rule",
        "invalid_trigger_state": "A trigger state is not supported",
        "invalid_sensor_alert_rule_ids": "A linked Sensor Alert rule is not valid",
        "too_many_sensor_alert_rules": "Join up to 16 Sensor Alert rules",
        "invalid_start_time": "The start hour is not valid",
        "action_required": "Add at least one deed",
        "invalid_event_action": "The custom event action is invalid",
        "invalid_service_action": "The Home Assistant service action is invalid",
        "invalid_mode_filter": "The alarm mode limit is invalid",
        "no_end_action": "An end time requireth an express end action",
        "too_many_actions": "The recipe holdeth too many deeds",
        "invalid_action": "The deed's definition is not valid",
        "invalid_json_payload": "The action data is not sound JSON",
        "json_payload_must_be_object": "Action data must be a true JSON object",
        "manual_action_acknowledgement_required": "A compatibility deed needeth an administrator's acknowledgement",
        "missing_event_type": "The custom event name is missing or invalid",
        "action_payload_too_large": "The action data doth exceed the size bound"
      },
      "actions": {
        "title": "Actions",
        "add": "Add action",
        "addReaction": "Add reaction",
        "deviceAction": "Device action",
        "deviceActionHelp": "Govern a known Home Assistant entity that RUBISE may handle outright, such as a light, switch, scene, script, or helper.",
        "customEvent": "Custom event",
        "customEventHelp": "Custom Event sendeth a Home Assistant event, to serve automations or crafts that RUBISE governeth not outright.",
        "editorHelp": "Choose a registered target when one is at hand. Use a hand-written entity ID only when the target is not listed.",
        "eventType": "Event type",
        "eventData": "Event data JSON",
        "eventDataHelp": "Use sound JSON. Use {} if no data is needed.",
        "customEvents": "Custom events",
        "devicesGroup": "Devices",
        "eventOptionPrefix": "[Event] {{name}}",
        "noTargets": "No registered targets yet. Open Devices and register one, or write an entity ID by hand.",
        "compatibilityWarning": "Advanced hand-made service calls pass by the registered editor. RUBISE yet proveth their domain, service, entity, and data ere it executeth.",
        "compatibilityAcknowledge": "I understand this compatibility deed may work upon the chosen Home Assistant entity.",
        "entityId": "Entity ID",
        "state": "State",
        "entityNotFound": "The entity is not found in Home Assistant",
        "selectAction": "Select action...",
        "service": "Service, for example turn_on",
        "types": {
          "device": "Device action",
          "homeAssistantService": "Home Assistant service",
          "sceneScript": "Scene or script",
          "customEvent": "Custom event"
        },
        "helpers": {
          "device": "Govern a known Home Assistant entity that RUBISE may handle outright, such as a light, switch, scene, script, or helper.",
          "homeAssistantService": "Call thou a Home Assistant service such as light.turn_on, switch.turn_off, or script.turn_on.",
          "sceneScript": "Rouse a scene or run a script.",
          "customEvent": "Send a Home Assistant event to serve other automations or crafts.",
          "eventData": "The event data must be sound JSON. Use {} if none is needed.",
          "serviceData": "Home Assistant service data as JSON, if thou wilt. Use {} if no data is needed."
        },
        "editor": {
          "type": "Action type",
          "target": "Target",
          "chooseRegisteredTarget": "Choose registered target",
          "manualEntityId": "Manual entity ID",
          "manualEntityHelp": "Use this only when the target is not listed.",
          "noTargets": "No registered targets are found. Write a Home Assistant entity ID by hand.",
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
          "invalidJson": "The event data must be sound JSON. Use {} if none is needed."
        }
      },
      "dialogs": {
        "addReaction": "Add alarm reaction",
        "editReaction": "Edit alarm reaction",
        "reactionSubtitle": "Send a Home Assistant deed when chosen alarm states befall or a linked Sensor Alert soundeth.",
        "triggerHelp": "Choose which alarm states shall play this answer. Example: Triggered lighteth the lamps when the alarm soundeth.",
        "sensorAlertTriggerHelp": "Choose Sensor Alert rules that play this answer when they sound, though no phone receive the alert. Use alarm states, Sensor Alert rules, or both.",
        "noSensorAlertRules": "No Sensor Alert rules yet. Add one in the Sensor Alerts tab.",
        "actionScheduleSubtitle": "Run deeds at a fixed hour. Thou mayst bind the schedule to one alarm mode.",
        "vacationSubtitle": "Run deeds that feign presence whilst thou art away or Vacation mode reigneth.",
        "alarmScheduleSubtitle": "Ask for the alarm to be armed, or disarmed, by the present alarm passage.",
        "overnightHelp": "Overnight spans serve. For instance, 22:00 to 06:00 beginneth on the chosen day and runneth into the morrow."
      },
      "validation": {
        "nameRequired": "Name is required",
        "daysRequired": "Choose at the least one day",
        "invalidTime": "Enter a valid time",
        "invalidJson": "The event data must be sound JSON. Use {} if none is needed.",
        "triggerRequired": "Choose at least one alarm state or Sensor Alert rule"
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
        "endActionsHelp": "End deeds play at the end hour in the order shown. They are kept apart from the start phase.",
        "regenerateEndActions": "Regenerate end actions",
        "regenerateConfirm": "Put safe inverses of the start actions in place of the present end actions?",
        "empty": {
          "title": "No action schedules yet.",
          "description": "Add a schedule to run simple Home Assistant deeds at a fixed hour."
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
        "scopedApprovalHelp": "Saving changes revoketh any former approval. An administrator must ponder and approve this very deed, timing, recurrence, and success-deed definition ere it be enabled. Schedule time followeth Home Assistant of itself.",
        "approved": "Approved",
        "approvalRequired": "Approval required",
        "reviewApprove": "Review and give thy approval",
        "approvalConfirm": "Dost thou approve this very schedule? Later changes to its deed, timing, recurrence, or success actions shall revoke it. Time followeth Home Assistant.",
        "allowDisarm": "Permit this schedule to disarm the alarm",
        "allowDisarmHelp": "Scheduled disarm may lessen thy guard. Enable it only for trusted routines.",
        "disarmWarning": "Scheduled disarm may lessen thy guard. Use it only for trusted routines.",
        "disarmBadge": "Scheduled disarm",
        "successActions": "Actions after success",
        "successActionsHelp": "Deeds to play only after the scheduled alarm deed succeedeth, if thou wilt.",
        "empty": {
          "title": "No alarm schedules yet.",
          "description": "Add a schedule to arm the alarm of itself."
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
          "never": "No PIN, if the backend but permit it"
        },
        "validation": {
          "disarmRequiresConfirmation": "Enable the scheduled-disarm confirmation ere thou savest a disarm schedule."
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
        "lastOk": "The watch is ready to be set",
        "test": "Test",
        "testWouldRun": "Test would request arming",
        "testWouldNotRun": "The test would not run",
        "sourceUnknown": "Unknown source",
        "safetyNote": "Smart Arm Triggers only ask for arming by the present alarm passage. They cannot disarm, pass by PIN rules, or change the alarm state outright.",
        "armOnlyWarning": "Smart Arm doth arm and no more. Use the Alarm Scheduler for disarm by the clock, and keep disarm opt-in there.",
        "empty": {
          "title": "No Smart Arm triggers as yet.",
          "description": "Add a trigger, that a trusted watchman may ask for arming when the hour is right."
        },
        "pending": {
          "title": "Smart Arm pending",
          "runsAt": "runs at",
          "cancel": "Cancel pending arm"
        },
        "dialog": {
          "add": "Add Smart Arm trigger",
          "edit": "Edit Smart Arm trigger",
          "subtitle": "Choose a watchman, trigger, arm deed, schedule, and safeguards. This craft asketh for arming only."
        },
        "templates": {
          "title": "Starter templates",
          "leave_house": {
            "title": "Leave the house",
            "description": "Use a last exit, gate, or outer door to ask for Arm Away."
          },
          "bedtime": {
            "title": "Bedtime",
            "description": "Use a hallway or bedchamber watchman to ask for Arm Night in the evening."
          },
          "manual_sensor": {
            "title": "Custom sensor",
            "description": "Begin with a simple watchman-based arm request."
          },
          "area_protection": {
            "title": "Area protection",
            "description": "Use an area watchman to ask for a chosen mode after a pending delay."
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
          "enabledHelp": "Disabled Smart Arm triggers are yet saved but ask not for arming.",
          "manualEntity": "Manual Home Assistant entity ID",
          "durationSeconds": "Duration seconds",
          "windowSeconds": "Close window seconds",
          "delaySeconds": "Pending delay seconds",
          "pinPolicy": "PIN policy",
          "allowCancel": "Permit cancelling during the pending delay",
          "allowCancelHelp": "Should the sensor turn back during the delay, the pending arming is undone. Not so for “Becomes active” and “Opens”, for buttons and motion sensors clear of their own accord.",
          "from": "From",
          "to": "To",
          "timezone": "Timezone",
          "blockTriggered": "Block while alarm is triggered",
          "blockTriggeredHelp": "Shunneth a new arming request whilst an alarm soundeth.",
          "blockPending": "Block while alarm is pending",
          "blockPendingHelp": "Shunneth heaping Smart Arm requests upon entry or exit delay.",
          "blockSos": "Block during SOS / Duress",
          "blockSosHelp": "Cries of peril bar arming of itself.",
          "cooldownSeconds": "Cooldown seconds",
          "disarmBlockSeconds": "Wait after a disarm (seconds)",
          "disarmBlockHelp": "So soon after a disarm the sensor may not set the watch, that coming home set it not anew. 0 endeth this.",
          "oncePerWindow": "Once per schedule window",
          "oncePerWindowHelp": "Hindereth one trigger from arming again and again in one scheduled window."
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
        "sourceHelp": "Use trusted watchmen that show true intent of presence or going forth. Smart Arm sources should not be watchmen that flap or trip by chance.",
        "triggers": {
          "becomesActive": "Becomes active",
          "becomesInactive": "Becomes inactive",
          "opens": "Opens",
          "closes": "Closes",
          "activeFor": "Active for",
          "inactiveFor": "Inactive for",
          "opensThenCloses": "Opens then closes"
        },
        "triggerHelp": "Choose the watchman passage that should ask for arming. Duration triggers wait ere judging conditions.",
        "pinPolicies": {
          "useAlarmSettings": "Use alarm settings",
          "neverRequirePin": "No PIN, if the backend but permit it",
          "requireConfirmation": "Require thy confirmation"
        },
        "schedule": {
          "always": "Always active",
          "scheduled": "Scheduled",
          "disabled": "Disabled"
        },
        "scheduleHelp": {
          "always": "This trigger may ask for arming at any hour.",
          "scheduled": "This trigger asketh for arming only within the chosen window. Overnight spans serve.",
          "disabled": "The trigger is saved but shall ask no arming till enabled anew."
        },
        "validation": {
          "sourceRequired": "Choose a source watchman, or name a Home Assistant binary sensor entity."
        },
        "blockReasons": {
          "household_home": "Someone is at home",
          "household_unknown": "A household member's whereabouts are unknown",
          "household_unavailable": "The household's presence is not to be had",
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
          "pending_rule_exists": "Another Smart Arm plea is pending",
          "pending_exists": "Another Smart Arm plea is pending",
          "cooldown_active": "Cooldown active",
          "already_fired_this_window": "Already played within this schedule window",
          "already_ran_this_window": "Already played within this schedule window",
          "zone_not_clear": "A required clear zone is astir",
          "clear_zone_active": "A required clear zone is astir",
          "sensor_not_clear": "A required clear watchman is astir",
          "clear_sensor_active": "A required clear watchman is astir",
          "entity_condition_failed": "The entity condition is not met",
          "required_entity_inactive": "A required entity is idle",
          "required_entity_active": "An entity that must be idle is astir",
          "motion_recently_detected": "The late motion condition is not met",
          "no_motion_window": "No-motion condition not met",
          "manual_disarm_block": "Barred after a disarm by hand",
          "presence_home": "The presence condition saith someone is home",
          "presence_away": "The presence condition saith all are away",
          "requires_confirmation": "Confirmation required",
          "pending_expired": "The delay did end whilst Home Assistant slept",
          "confirmation_not_sent": "No phone could be asked for its assent",
          "dependency_suspended": "Paused: a sensor it useth was disabled or removed",
          "no_matching_rule": "No matching rule",
          "unknown_source": "Unknown source",
          "source_inactive": "Source is inactive",
          "trigger_not_matched": "The trigger's condition is not matched",
          "waiting_for_close": "Awaiting the closing event",
          "rule_not_found": "Rule not found",
          "disarm_not_supported": "Smart Arm cannot disarm",
          "invalid_alarm_action": "Invalid arm action",
          "source_required": "Source required",
          "invalid_schedule": "Invalid schedule",
          "days_required": "Choose at the least one day",
          "location_profile_disabled": "Phone departure profile disabled",
          "location_safety_ack_required": "Safety acknowledgement required",
          "location_entity_required": "Presence entity required",
          "location_invalid_entity": "Invalid presence entity",
          "location_state_unsafe": "The presence state is unknown or not to be had",
          "location_not_home_before_departure": "The entity was not Home ere it departed",
          "location_not_away": "The entity is not away from Home",
          "location_not_everyone_away": "Not all chosen are away",
          "location_stale": "The presence news is too stale",
          "location_condition_failed": "A do-not-arm condition is in force",
          "location_episode_active": "A departure episode doth already wait",
          "location_episode_completed": "This departure episode hath already run",
          "location_alarm_not_disarmed": "The alarm is not disarmed",
          "user_absent": "Person is marked Absent"
        }
      },
      "locationAware": {
        "departureSystem": {
          "peerRefresh": "Ask other phones for a fresh location when one departeth",
          "peerRefreshHelp": "Arming waiteth up to 60 seconds after the grace period for their answers. Phones with location updates turned off are never asked.",
          "createdOn": "Created on {name}",
          "unknownPhone": "a phone",
          "reportingOff": "Location updates off",
          "reportingZones": "Zone updates only",
          "reportingInterval": "Updates every {minutes} min",
          "homeNetworks": "{count} home Wi-Fi networks",
          "departureGrace": "Departure range: {meters} m",
          "wifiArming": "Arming by the home Wi-Fi",
          "wifiArmingHelp": "{name} telleth when it leaveth thy home Wi-Fi. RUBISE yet judgeth and applieth every household proof.",
          "wifiModes": {
            "wifi_and_location": "Wi-Fi and location (safest)",
            "wifi_or_location": "Wi-Fi or location",
            "wifi_only": "Wi-Fi only"
          },
          "wifiGrace": "Minutes away from home Wi-Fi",
          "wifiOnlyWarning": "Wi-Fi may fail for many causes, as a router's restart or a weak signal. With Wi-Fi alone, the grace period is thy only guard.",
          "wifiOnlyAck": "I understand the hazard of arming by Wi-Fi alone",
          "wifiOnlyAckRequired": "Confirm the Wi-Fi only warning ere thou savest.",
          "exempt": "Ignores household check",
          "exemptLabel": "Arm though others be home",
          "exemptHelp": "Passeth over the household proof for this rule. Use it only for Home or Night modes.",
          "exemptAck": "I understand this rule may arm the alarm with folk within",
          "exemptAckRequired": "Confirm the household check warning ere thou savest.",
          "householdTitle": "Household check",
          "householdHelp": "Departure rules arm not whilst any other that RUBISE tracketh is home. All watched by a rule count, and the persons thou tickest here.",
          "householdOffWarning": "The household check standeth off: each rule armeth alone, though another be yet at home.",
          "unknownAsHome": "Count members of unknown whereabouts as at home",
          "unknownAsHomeWarning": "If this be on, a phone switched off or offline barreth every departure rule.",
          "extraPeople": "Count these persons too:",
          "state": {
            "home": "Home",
            "away": "Away",
            "unknown": "Unknown",
            "absent": "Absent"
          }
        },
        "title": "Phone departure arming",
        "description": "Arm the alarm, if thou wilt, when chosen Home Assistant presence entities quit Home. This useth Home Assistant's Home zone only.",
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
        "safetyNote": "Phone departure arming is a free and cautious craft. It never disarmeth, storeth GPS places only if thou biddest it, and proveth the alarm yet disarmed ere it asketh for arming.",
        "armOnlyWarning": "This craft doth only arm. It never disarmeth the alarm and never passeth by the common alarm passage.",
        "policyHelp": "Specific person watcheth one chosen. Any selected watcheth the first chosen entity to quit Home. Everyone selected waiteth till all chosen are away.",
        "behavior": {
          "autoArm": "Automatically arm",
          "quickArmPrompt": "Send quick-arm notification",
          "monitorOnly": "Monitor only",
          "help": "Choose what befalleth after the departure grace period endeth and all safety proofs pass."
        },
        "noPresenceEntities": "No person or device_tracker entities are found. Make a Home Assistant person or device tracker first.",
        "noNotificationDestination": "No notification devices are yet appointed.",
        "safetyAckText": "Ponder well ere thou enablest. Unknown or unavailable places fail closed, and phones already away after a restart arm not until they come Home and leave again.",
        "setupAndTest": "Set up & test",
        "setupPrimary": "Set up phone departure arming",
        "onboardingAction": "Add profile",
        "viewSetupSteps": "View setup steps",
        "warning": {
          "title": "The phone's location may tarry",
          "body": "Phone Departure Arming leaneth on Home Assistant's presence news. Phones may delay GPS by battery, data, operating system, or Companion App limits. Rehearse it with thine own phone ere thou dost rely on it.",
          "learnMore": "Open setup and testing guide",
          "dismissForever": "Dismiss forever",
          "dismissConfirmBody": "Hide this Phone Departure Arming warning? Thou mayst show it anew from System > UI Settings."
        },
        "liveMap": {
          "action": "Live location test",
          "actionShort": "Live test",
          "openForProfile": "Open live location test for this profile",
          "title": "Live Home Zone Test",
          "description": "Prove the Home Assistant Home zone and the living device places that Phone Departure Arming useth.",
          "safetyNote": "This is a living view for diagnosis only. It changeth not the alarm, and RUBISE keepeth no history of places.",
          "trackedOnly": "Tracked devices only",
          "allLocationDevices": "All location-capable HA devices",
          "deviceScope": "Location device scope",
          "homeZone": "Home zone",
          "devices": "Devices and tracking status",
          "available": "Available",
          "unavailable": "Unavailable",
          "needsAttention": "Craveth thy heed",
          "takeoverPending": "A reconnection from another Home Assistant user was proven by this device on {{time}}. No authority passed over. Review the account, and revoke this registration if the change was expected.",
          "roleRequestPending": "Role asked: {{role}}. Alarm controls pause until this request is settled in device setup.",
          "denyRoleRequest": "Deny role request",
          "denyRoleConfirm": "Refuse the request for {{role}}? The present approved role and registration shall remain.",
          "orphanedTransport": "The old Home Assistant mobile-app transport could not be struck of itself. It holdeth no RUBISE authority; remove the old Home Assistant device entry at thy next tending.",
          "radius": "Radius",
          "sourceHomeAssistant": "Source: Home Assistant",
          "centerConfigured": "Center configured",
          "coordinatesHidden": "The coordinates lie hidden in RUBISE diagnostics.",
          "homeZoneNeedsAttention": "Home Assistant hath given no usable Home zone place and radius.",
          "liveDiagnosticOnly": "Live diagnostic only",
          "diagnosticOnly": "A visual diagnostic only. The Home Assistant entity state ruleth departure arming.",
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
          "historicalDiagnosticSnapshot": "A diagnostic snapshot of the past. The living Home Assistant state ruleth.",
          "lastUpdated": "Last updated",
          "updatedSeconds": "Updated {seconds}s ago",
          "updatedMinutes": "Updated {minutes} min ago",
          "updatedHours": "Updated {hours} h ago",
          "updatedDays": "Updated {days} days ago",
          "unknownAge": "Last update unknown",
          "accuracy": "Accuracy +/- {meters} m",
          "notStored": "Living places are shown only in this setup view; RUBISE keepeth them not.",
          "noProfiles": "No enabled phone departure profiles are yet appointed.",
          "noEntities": "No location-bearing entities are seen for this choosing.",
          "noMarkerExplanation": "Departure arming may yet use Home/Away, but no living marker is to be had.",
          "visualOnly": "Diagnostic diagram",
          "insideVisual": "Visually inside Home zone",
          "outsideVisual": "Visually outside Home zone",
          "mapUnavailable": "The map view is not to be had. Phone Departure Arming is unharmed.",
          "diagnosticListAvailable": "The living diagnostic list is yet to be had, and no alarm deed shall be done.",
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
          "description": "When off, all phone departure profiles rest. Hand controls and saved profiles are unchanged."
        },
        "readiness": {
          "ready": "Ready",
          "paused": "Paused",
          "needs_home_zone": "Craveth thy heed",
          "needs_presence_entity": "Craveth thy heed",
          "entity_unavailable": "Craveth thy heed",
          "presence_stale": "Craveth thy heed",
          "needs_notification_target": "Needs notification target",
          "coordinates_unavailable": "Map marker unavailable",
          "invalid_profile": "Craveth thy heed",
          "condition_error": "Blocked",
          "blocked": "Blocked",
          "waiting_for_departure": "Waiting for departure",
          "grace_active": "Grace period",
          "already_armed": "Skipped",
          "suppressed": "Suppressed"
        },
        "readinessDescriptions": {
          "ready": "The profile hath all it needeth for a safe departure episode.",
          "feature_disabled": "Phone departure automation, or Smart Arm, doth rest.",
          "location_profile_disabled": "This profile is kept but disabled.",
          "needs_home_zone": "The Home Assistant Home zone's place or radius is not to be had.",
          "needs_presence_entity": "Choose a true person or device_tracker entity.",
          "entity_unavailable": "The chosen presence entity is unknown or not to be had.",
          "presence_stale": "The chosen phone or person hath sent no late news.",
          "notification_target_required": "Choose at least one device or group ere thou enablest this profile.",
          "notification_target_unavailable": "The appointed departure target hath no enabled devices.",
          "coordinates_unavailable": "This tracker telleth zone state only. Departure arming may yet serve, but no marker can be shown.",
          "invalid_profile": "The profile's ordinances are wanting or not valid.",
          "condition_error": "A Do Not Arm condition could not be judged.",
          "location_condition_failed": "A Do Not Arm condition is in force.",
          "already_armed": "The alarm is not disarmed, so no arm request shall be made of itself.",
          "waiting_for_departure": "The profile awaiteth a true passage from Home to Away.",
          "already_away_no_episode": "The chosen entity is already away. Come Home, then depart again to start a new episode.",
          "grace_active": "A departure is marked, and the grace period runneth.",
          "suppressed": "The manual disarm guard holdeth back another arm request for this departure.",
          "allowed": "The present checks are passed.",
          "location_not_away": "The chosen entity is not away from Home.",
          "location_not_everyone_away": "Not all chosen are yet away.",
          "location_grace_radius_unavailable": "The map margin view needeth the chosen tracker's living coordinates.",
          "location_within_grace_radius": "The chosen tracker appeareth within the Home zone and its diagnostic margin.",
          "location_stale": "The presence news is too old.",
          "location_alarm_not_disarmed": "The alarm standeth not disarmed.",
          "paused_alarm_not_disarmed": "Location refresh resteth, for the alarm is not disarmed. Checks resume when it is.",
          "diagnostic_map_margin_only": "The display margin is for the eye only. Home Assistant's Home/Away ruleth.",
          "stale_home_verification_disabled": "Stale-Home proving is disabled for this profile.",
          "fresh_home": "The chosen phone or person is Home, and its news is fresh.",
          "stale_home": "The chosen phone or person is yet Home, yet hath sent no late news.",
          "no_companion_refresh_target": "No compatible Companion App device is appointed for this profile.",
          "multiple_companion_refresh_targets": "More than one compatible Companion App target was found. Choose but one.",
          "stale_home_no_refresh_target": "The Home news is stale, yet RUBISE hath no compatible Companion App device to ask anew.",
          "location_refresh_pending": "A location refresh already awaiteth an answer.",
          "location_refresh_cooldown": "A refresh was lately asked. RUBISE biddeth its time ere asking again.",
          "location_refresh_no_timely_response": "Home Assistant took the refresh command, but no tracker news came in the timely window.",
          "location_refresh_command_received_no_tracker_yet": "The phone seemeth to have heard the command, yet Home Assistant hath no fresh tracker news.",
          "location_refresh_phone_ack_no_tracker_update": "The phone seemeth to have heard the refresh command, yet Home Assistant gained no fresh tracker news ere the late window closed.",
          "location_refresh_no_phone_ack": "RUBISE could not confirm the phone heard the refresh, and no fresh tracker news came.",
          "location_refresh_no_response": "No fresh Home Assistant location news came ere the late window closed.",
          "location_refresh_no_response_final": "No tracker news came ere the late window closed.",
          "location_refresh_request_failed": "Home Assistant refused the Companion location refresh.",
          "last_update_trigger_push_notification": "The Companion App told of a push-notification location update.",
          "last_update_trigger_observed": "The Companion App last-update-trigger sensor changed after the refresh request.",
          "tracker_updated_after_refresh": "Home Assistant updated this tracker after the refresh request.",
          "tracker_updated_still_home": "The tracker updated after the request, and is yet Home.",
          "tracker_updated_away": "The tracker updated after the request and is Away. A true Home to Away change is yet required to arm.",
          "tracker_updated_unavailable": "The tracker updated after the request, but is unknown or not to be had.",
          "home_update_not_stale": "The chosen Home news is not old enough to ask for stale-Home proof.",
          "not_home": "The chosen phone or person is not now Home.",
          "companion_location_refresh_unavailable": "The Companion location refresh adapter is not to be had.",
          "quick_arm_device_required": "Choose the device that shall receive the Quick Arm prompt.",
          "quick_arm_user_required": "Choose the RUBISE user whom this no-PIN Quick Arm profile trusteth.",
          "quick_arm_no_pin_ack_required": "Acknowledge the no-PIN Quick Arm warning ere thou enablest this profile.",
          "quick_arm_prompt_failed": "RUBISE could not send the Quick Arm summons.",
          "monitor_only": "This profile chronicleth the departure but neither armeth nor sendeth a prompt.",
          "stale_departure_episode": "This Quick Arm deed no longer matcheth the present departure episode.",
          "user_absent": "Resting whilst this person is marked Absent. It resumeth of itself when the absence endeth."
        },
        "map": {
          "title": "Home zone preview",
          "currentHomeZone": "Current Home zone",
          "radius": "Radius: {radius} m",
          "homeZoneNeedsAttention": "The Home zone craveth heed. RUBISE cannot safely use phone departure arming until Home Assistant hath a true Home place and radius.",
          "liveLocationNote": "Living places are shown only in this setup view; RUBISE keepeth them not.",
          "coordinatesUnavailable": "Coordinates are not to be had. This tracker telleth zone state only.",
          "coordinatesUnavailableShort": "The map marker is not to be had: this tracker telleth zone state only.",
          "lastUpdated": "Last updated",
          "updatedSeconds": "Updated {seconds}s ago",
          "accuracy": "Accuracy +/- {meters} m",
          "diagnosticOnly": "The map is for diagnosis only; the Home Assistant entity state ruleth automation.",
          "markerAvailable": "Map preview available",
          "noSelectedTrackers": "No trackers are yet chosen."
        },
        "history": {
          "title": "Phone departure activity history",
          "description": "Late Phone Departure decisions, tracker news, refresh requests, grace periods, and arm outcomes. This log is for diagnosis only and never governeth arming.",
          "unavailable": "The phone departure chronicle is not to be had for now.",
          "disabledNotice": "The Phone Departure chronicle is paused. Arming by departure playeth on, yet new deeds are not recorded.",
          "capacityWarning": "Old departure records were swept away, for the safety cap was reached.",
          "enabled": "Record Phone Departure Activity History",
          "enabledHelp": "Keepeth a brief diagnostic history of presence changes, refresh requests, grace periods, and arming outcomes.",
          "retention": "Retention",
          "retentionHelp": "Records are swept of themselves after the chosen keeping.",
          "longRetentionConfirm": "Long keeping may betray thy household's ways and swell storage. Proceed with this span?",
          "days": "{count} day(s)",
          "coordinatePolicy": "Coordinate snapshots",
          "coordinatePolicyHelp": "The custom is none. Rough and exact snapshots are troubleshooting data at thy choice, never shown in bulk history, notices, or logs.",
          "exactCoordinatesConfirm": "Exact location snapshots may betray thy household's travels, and dwell locally until swept. Enable exact coordinate keeping?",
          "detailedUpdates": "Record detailed tracker updates",
          "detailedUpdatesHelp": "When enabled, meaningful tracker news is kept besides the summed activity.",
          "coordinateScope": "Coordinate capture scope",
          "profileSection": "Activity history",
          "profileSectionHelp": "Choose whether this profile chronicleth further tracker news or overruleth the house coordinate snapshot policy.",
          "profileDetailedUpdates": "Record detailed updates for this profile",
          "profileDetailedUpdatesHelp": "Use this when studying one phone or person without enabling full capture for every profile.",
          "profileCoordinatePolicy": "Profile coordinate snapshot policy",
          "profileCoordinatePolicyHelp": "Global useth the house-wide Phone Departure Activity History setting.",
          "clearConfirm": "Clear the Phone Departure chronicle? Alarm history, notification history, and profiles are untouched.",
          "retry": "Retry",
          "downloadSnapshot": "Download history snapshot",
          "downloadSnapshotFailed": "The Phone Departure chronicle snapshot could not be fetched.",
          "downloadSnapshotPrivacy": "This snapshot holdeth only the safe bulk view. No exact coordinates, PINs, tags, credentials, tokens, or raw tracker burdens are within.",
          "clear": "Clear activity history",
          "open": "Open activity history",
          "modalTitle": "Phone Departure Activity History",
          "modalDescription": "Review late tracker news, refresh requests, grace periods, and arming outcomes without the whole log on the main page.",
          "settings": "History settings",
          "advancedFilters": "Filters",
          "calendarView": "Calendar view",
          "monthPrevious": "Previous month",
          "monthNext": "Next month",
          "calendarUnavailable": "The calendar view is not to be had for now.",
          "coordinateMarker": "{count} location",
          "selectedDay": "Selected day: {day}",
          "noActivityForDay": "No phone departure deeds were recorded this day.",
          "lastActivity": "Last activity",
          "noRecentActivity": "No recent deeds",
          "viewActivity": "View activity",
          "closeDetail": "Close detail",
          "viewOnMap": "View on Home zone test map",
          "loadMore": "Load more",
          "noRecords": "No departure records answer this view.",
          "unknownProfile": "Unknown profile",
          "noReason": "No further reason was recorded.",
          "coordinatesStored": "Coordinate snapshot stored",
          "coordinatesHidden": "No coordinate snapshot",
          "coordinatesHiddenHelp": "Coordinates are disabled for this record, not to be had from Home Assistant, or hidden by policy.",
          "coordinateSnapshotVisible": "The coordinate snapshot shows only in this detail view, for thou didst expressly enable it.",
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
            "no_timely_response": "No timely answer",
            "no_response": "No answer"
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
            "tracker_state_changed": "The tracker's state changed",
            "tracker_update_observed": "Tracker update observed",
            "tracker_stale_detected": "The tracker grew stale",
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
            "location_refresh_no_timely_response": "No timely answer",
            "location_refresh_no_response_final": "No answer ere the late window closed",
            "location_refresh_command_received_no_tracker_yet": "The command is heard; awaiting the tracker",
            "location_refresh_phone_ack_no_tracker_update": "The phone answered, yet the tracker did not update",
            "location_refresh_no_phone_ack": "No answer from the phone",
            "location_refresh_paused_alarm_not_disarmed": "Location refresh resteth, for the alarm is not disarmed",
            "location_refresh_response_fresh": "Fresh location update observed",
            "location_refresh_response_late": "Late location update observed",
            "location_refresh_no_response": "No location refresh answer",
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
            "arm_request_skipped_already_armed": "Arm request passed over, for the alarm was already armed",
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
            "privacyNote": "This detail view never storeth PINs, tags, credentials, tokens, or raw tracker burdens. Coordinate snapshots appear only when expressly enabled."
          }
        },
        "test": {
          "safeReadiness": "Run safe readiness test",
          "simulateDeparture": "Simulate departure",
          "noAlarmActionPerformed": "No alarm deed was done.",
          "wouldRequest": "Test would request arming",
          "wouldNotRequest": "Test would not arm",
          "simulationComplete": "Simulation complete",
          "simulationWouldArm": "RUBISE would ask for {action}"
        },
        "setup": {
          "title": "Set up phone departure arming",
          "subtitle": "RUBISE useth Home Assistant's Home zone and presence entities. It useth no outside map, and never disarmeth of itself.",
          "homeBoundary": "1. Your Home boundary",
          "homeBoundaryIntro": "RUBISE draweth no border of its own. It useth the Home Assistant Home zone's centre and radius, then watcheth the person or phone for a Home to Away change.",
          "openZoneSettings": "Open Home Assistant zone settings",
          "zoneSteps": {
            "openSettings": "Open Home Assistant's Settings.",
            "openZones": "Open Areas, labels & zones.",
            "selectHome": "Choose thou the Home zone.",
            "adjust": "Amend the map position, GPS coordinates, or radius if need be.",
            "save": "Save, then return to RUBISE and refresh this list."
          },
          "phoneTracking": "2. Set up phone location tracking",
          "phoneTrackingIntro": "For sure departure marking, Home Assistant must receive the phone's background location news.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Install the Home Assistant Companion App and sign thyself in.",
          "iphoneAlways": "In iOS Settings, grant Location Access: Always.",
          "iphonePrecise": "Keep Precise Location enabled.",
          "androidTitle": "Android",
          "androidInstall": "Install the Home Assistant Companion App and sign thyself in.",
          "androidAlways": "Grant location at all times, and keep location services enabled.",
          "androidBackground": "Enable Background Location and Zone Based Tracking in the Companion App.",
          "androidPrecise": "Keep precise location enabled.",
          "androidSingleAccurate": "Enable the Single Accurate Location sensor, and set no accuracy demand too strict.",
          "androidNotifications": "Permit notifications, that the silent refresh command may reach the app.",
          "androidBattery": "Disable battery optimization for the Home Assistant app, or set it unrestricted.",
          "androidBackgroundData": "Permit background mobile data for the Home Assistant app.",
          "androidChecklist": "Android checklist",
          "iosChecklist": "iPhone / iPad checklist",
          "iosBackgroundRefresh": "Keep Background App Refresh enabled where it may be had.",
          "iosNotifications": "Permit notifications from the Home Assistant app.",
          "remoteAccess": "Confirm that far access to Home Assistant worketh away from Wi-Fi.",
          "remoteAccessWarning": "If news floweth on Wi-Fi but not abroad, check the Companion App external URL, Home Assistant Cloud or remote access, mobile data, and TLS/SSL.",
          "confirmTracker": "Confirm the phone appeareth in Home Assistant.",
          "mapPrivacy": "Departure arming may use Home/Away. Exact coordinates serve only the living setup map's marker.",
          "reliabilityRefresh": "Stale-Home proving, if thou wilt, may ask a compatible Companion App phone for one fresh word when it seemeth stuck at Home. An answer alone never armeth the alarm.",
          "refreshTroubleshooting": "Wherefore refresh may not work",
          "refreshTroubleshootingIntro": "RUBISE may ask the Companion App for a location update. Phone, system, network, and permissions may yet refuse or delay. RUBISE acteth only when Home Assistant receiveth fresh tracker news.",
          "refreshTarget": "Refresh command target",
          "refreshTargetUnavailable": "No compatible Companion App target is now resolved for this profile.",
          "refreshWatchedEntities": "Tracker response watched",
          "refreshWatchedUnavailable": "No refresh-capable tracker is yet resolved.",
          "directServiceIntro": "To prove whether Home Assistant Companion itself answereth, run this from Home Assistant Developer Tools -> Services:",
          "directServiceAfter": "Then see whether the tracker updateth, the Companion trigger turneth to Push Notification, and the phone reacheth Home Assistant from beyond the Wi-Fi.",
          "directServiceNeedsProfile": "Create or choose a profile to make an exact Home Assistant service call for its mobile target.",
          "personSetup": "3. Create or check a Home Assistant Person",
          "personIntro": "A Home Assistant Person is counselled when one member hath many trackers. For phone-only departure, thou mayst choose a device_tracker.",
          "openPeopleSettings": "Open Home Assistant People settings",
          "personCaution": "Take heed: if a Person holdeth a still tracker as Wi-Fi or router, Home Assistant may keep them Home longer than the phone's GPS would.",
          "createProfile": "4. Choose when RUBISE should request arming",
          "createProfileIntro": "Choose the trigger manner that suiteth thy household.",
          "specificExample": "The chosen person departeth, the grace period endeth, then RUBISE asketh Arm Away. Others bar it not, unless set as Do Not Arm conditions.",
          "anyExample": "The first chosen person or phone to depart may start the profile.",
          "everyoneExample": "RUBISE waiteth till all chosen are away ere the grace period beginneth.",
          "anyWarning": "Any chosen may arm whilst another is yet home. Use with care.",
          "safetyBehavior": "5. What happens after a phone leaves",
          "lifecycle": "Phone is Home -> phone leaveth the Home Assistant Home zone -> grace period beginneth -> RUBISE proveth safety -> RUBISE asketh common arming once.",
          "graceExplanation": "Grace period: waiteth ere arming, that a short stroll or swift return arm not the alarm. Stale-Home proving may ask a compatible Companion App phone for one fresh word, but only a true Home to Away change may begin arming.",
          "alreadyArmedProtection": "Already-armed guard: RUBISE asketh arming of itself only whilst the alarm is Disarmed.",
          "manualDisarmProtection": "Manual disarm guard: after departure arming, a hand's disarm barreth another try until the person cometh Home and departeth again.",
          "safeTest": "6. Test before enabling real arming",
          "realWorldTest": "Controlled real-world test",
          "realSteps": {
            "enableAfterSafe": "Enable the craft only after safe rehearsals pass.",
            "shortGrace": "Set a brief grace period, as 1 minute.",
            "disarmed": "See the alarm disarmed, and that thou mayst disarm as ever.",
            "leave": "Quit the Home zone with the chosen phone.",
            "confirm": "Wait without the zone till the grace period endeth, and confirm RUBISE asketh the chosen mode.",
            "disarm": "Return, or use an authorized credential, to disarm.",
            "noSecondArm": "Confirm no second arm request cometh whilst the phone stayeth away."
          },
          "realCaution": "Run no true departure test whilst any may be startled by the arming.",
          "troubleshooting": "7. Common problems"
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "Phone never leaves Home",
            "body": "Check background location, Companion App tracking, Android Zone Based Tracking, iPhone Always and Precise Location, the chosen entity, and whether Home Assistant heareth the phone abroad."
          },
          "markerMissing": {
            "title": "The phone's marker appeareth not upon the map",
            "body": "The tracker may send zone names only, not exact coordinates. Departure arming may yet use Home/Away."
          },
          "personStaysHome": {
            "title": "One remaineth Home after the phone departeth",
            "body": "The Person may use a still tracker as Wi-Fi, Bluetooth, or router. Choose the phone device_tracker outright for phone-only departure."
          },
          "needsAttention": {
            "title": "Profile shows Needs attention",
            "body": "Open the profile's status. RUBISE should name the very fault: missing or unavailable entity, stale news, Home zone missing, false condition, or alarm state not eligible."
          },
          "didNotArm": {
            "title": "It did not arm",
            "body": "Check that a true Home to Away passage came after RUBISE rose, the grace period ended, the alarm was Disarmed, no Do Not Arm matched, the news was fresh, and the mode passed its checks."
          }
        },
        "empty": {
          "title": "No phone departure profiles as yet.",
          "description": "Add a profile to ask for arming after a chosen phone or person quitteth Home."
        },
        "dialog": {
          "add": "Add phone departure arming",
          "edit": "Edit phone departure arming",
          "subtitle": "Use Home Assistant person or device_tracker entities to ask arming after departure. RUBISE keepeth no places."
        },
        "sections": {
          "departure": "Departure trigger",
          "armRequest": "Arm request",
          "notificationRouting": "Notification routing",
          "conditions": "Do not arm when"
        },
        "fields": {
          "name": "Profile name",
          "enabledHelp": "Disabled profiles are yet saved but ask no arming.",
          "triggerPolicy": "Trigger policy",
          "entities": "Presence entities",
          "primaryEntity": "Specific person",
          "behavior": "After departure grace period",
          "targetArmMode": "Target arm mode",
          "quickArmDevice": "Quick Arm notification device",
          "chooseNotificationDevice": "Choose notification device",
          "quickArmDeviceHelp": "The departure prompt goeth only to this appointed notification device.",
          "primaryNotificationTarget": "Primary notification target",
          "notificationGroups": "Notification groups",
          "quickArmAuthentication": "Quick Arm authentication",
          "assignedUser": "Assigned RUBISE user",
          "chooseUser": "Choose user",
          "assignedUserHelp": "Required for no-PIN Quick Arm, that permissions be proven without guessing.",
          "blockedResultRoute": "Herald when an arm plea is barred",
          "graceMinutes": "Grace period minutes",
          "graceRadiusEnabled": "Show diagnostic map margin",
          "graceRadiusDistance": "Map display margin",
          "graceRadiusUnit": "Unit",
          "graceRadiusHelp": "A picture aid only. Home Assistant's state yet judgeth Home or Away; this margin never granteth arming.",
          "recentUpdateHours": "Recent update window hours",
          "requireRecentUpdate": "Require recent presence update",
          "requireRecentUpdateHelp": "Barreth arming if the chosen presence entities have sent no late word.",
          "requireConfirmedLocation": "Await a confirmed location ere arming",
          "requireConfirmedLocationHelp": "When off, RUBISE armeth when the countdown endeth, though this phone cannot send a fresh location. A home report yet cancelleth it.",
          "manualDisarmSuppression": "Suppress after manual disarm",
          "manualDisarmSuppressionHelp": "After this profile armeth, it shall not arm again till the departing one cometh Home and leaveth anew.",
          "safetyAcknowledged": "I understand this may arm the alarm when chosen phones quit Home."
        },
        "reliability": {
          "title": "Location reliability",
          "description": "Checks for phones that seem stuck at Home, for Home Assistant hath had no late word. These never arm of themselves.",
          "summary": "stale check {minutes} min",
          "staleHomeVerification": "Verify stale Home updates",
          "staleHomeHelp": "When the chosen phone is yet Home but hath sent no late word, RUBISE may ask one compatible Companion App device for fresh location.",
          "maxHomeAgeMinutes": "Maximum Home update age (minutes)",
          "minRefreshIntervalMinutes": "Minimum refresh interval (minutes)",
          "responseWindowSeconds": "Response window (seconds)",
          "lateWindowMinutes": "Late response window (minutes)",
          "wifiHint": "Use Wi-Fi disconnect as a refresh hint",
          "wifiHintHelp": "A hint only. A Wi-Fi change may ask for a fresh phone word, yet it never counteth as departure.",
          "wifiStatusEntity": "Wi-Fi status entity",
          "wifiHintNotice": "Use a binary sensor or helper that telleth the Wi-Fi's state. It is never a trigger for arming.",
          "notifyOnStale": "Herald when the Home word groweth stale",
          "notifyOnRefreshFailure": "Herald when a refresh plea faileth",
          "notifyOnRecovery": "Herald when a stale tracker recovereth",
          "requestLocationUpdate": "Request phone location update",
          "fullTestAction": "Run full Companion location refresh test",
          "fullTestRunning": "Running the full refresh test. It may wait up to {seconds}s for a timely tracker answer.",
          "target": "Target: {target}",
          "commandLabel": "Command: {command}",
          "stagePreflight": "Preflight",
          "stageNotify": "Notify service call",
          "stageReceipt": "Companion receipt",
          "stageUpdateTrigger": "Last update trigger",
          "stageTracker": "Tracker update",
          "stageResult": "Result",
          "stagePassed": "Passed",
          "notifyAccepted": "Home Assistant took it through {service}.",
          "receiptRequested": "A receipt is asked. Notification History shall show whether a Companion receipt matched this command.",
          "receiptNotRequested": "No receipt was asked of this target.",
          "triggerEntitiesWatched": "{count} possible last-update-trigger sensor(s) are watched.",
          "triggerUnavailable": "No Companion last-update-trigger sensor is safely joined to this profile.",
          "trackerTimely": "The tracker updated within the timely window after {seconds}s.",
          "trackerLate": "The tracker updated late, after {seconds}s.",
          "noTimelyResponse": "No tracker news came within {seconds}s. Late answers are yet watched.",
          "noResponse": "No tracker news came ere the {minutes} minute late window closed.",
          "waitingForTracker": "Awaiting up to {seconds}s for timely tracker news.",
          "watchedTrackers": "Watched tracker response entities: {entities}",
          "testAction": "Test reliability",
          "testResult": "Reliability test",
          "refreshResult": "Location refresh request",
          "refreshRequested": "Companion location update asked. Awaiting up to {seconds}s for timely news; late answers are matched afterward.",
          "diagnosticOnly": "A refresh result is for diagnosis only. Arming yet needeth a true Home to Away change."
        },
        "quickArm": {
          "title": "Quick Arm notification",
          "description": "Send the departing one a button, instead of arming of itself.",
          "requirePin": "Require PIN",
          "noPin": "Do not require PIN",
          "noPinWarning": "No-PIN Quick Arm letteth this device ask the chosen mode without a PIN. Use only on a trusted personal device.",
          "noPinAck": "I understand this trusted device may ask this mode without a PIN in the present departure episode."
        },
        "notificationRouting": {
          "title": "Notification routing",
          "description": "Choose where RUBISE sendeth Quick Arm prompts and departure outcomes for this profile.",
          "required": "This profile needeth a target ere it may be enabled.",
          "help": "Automatic Arm and Quick Arm profiles ever tell the touched departure device or chosen road. Monitor-only profiles may stay silent.",
          "enabledDevices": "enabled devices"
        },
        "confirmation": {
          "title": "Arm confirmation",
          "description": "Choose who learneth the result when a departure arm request succeedeth or is barred.",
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
          "help": "These safeguards are apart from the departure trigger. If a condition cannot be judged, the profile armeth not.",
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
          "entityRequired": "Choose thou at least one person or tracker.",
          "primaryRequired": "Choose the one person to watch.",
          "safetyAckRequired": "Acknowledge the safety note ere thou enablest this profile.",
          "notificationTargetRequired": "Choose at least one device or group for this departure profile.",
          "quickArmDeviceRequired": "Choose the device that shall receive the Quick Arm prompt.",
          "quickArmUserRequired": "Choose the RUBISE user for no-PIN Quick Arm.",
          "quickArmNoPinAckRequired": "Acknowledge the no-PIN Quick Arm warning ere thou savest."
        },
        "pausedAbsent": "Paused: absent"
      },
      "vacation": {
        "title": "Vacation schedules",
        "haTime": "HA time",
        "browserTime": "Browser time",
        "timezoneMismatch": "The time zones differ — schedule hours are read in Home Assistant time.",
        "schedulerStatus": "Scheduler",
        "schedulerActive": "active",
        "schedulerDisabled": "disabled",
        "registeredSchedules": "registered schedules",
        "invalidSchedulesWarning": "{{count}} false schedule(s) are not registered.",
        "addSchedule": "Add vacation schedule",
        "editSchedule": "Edit schedule",
        "empty": {
          "title": "No vacation schedules yet.",
          "description": "Devise a simple schedule to kindle lights or switches whilst thou art away."
        },
        "name": "Schedule name",
        "enabled": "Enabled",
        "enabledHelp": "Permitteth this vacation schedule to play at its appointed hour.",
        "enabledBadge": "Enabled",
        "disabledBadge": "Disabled",
        "controls": "Controls",
        "scheduleControls": "Schedule controls",
        "scopeAndControl": "Scope and control",
        "manualOn": "Manual on",
        "manualOnHelp": "A hand-set vacation mode for this schedule. It disableth not the scheduled playing.",
        "requireVacationMode": "Require Vacation mode",
        "requireVacationModeHelp": "When enabled, this schedule playeth only whilst the alarm is armed vacation.",
        "scope": "Scope",
        "manualSimulation": {
          "label": "Manual vacation simulation",
          "description": "Turneth this schedule on at once, to feign presence or rehearse. Appointed hours yet serve.",
          "help": "Playeth this vacation schedule as if it were now astir. Good for feigning presence or rehearsing. Appointed hours yet serve.",
          "badge": "Manual simulation",
          "on": "Manual simulation on",
          "off": "Manual simulation off"
        },
        "onlyVacationMode": {
          "label": "Play only in Vacation mode",
          "description": "When enabled, this schedule runneth only whilst the alarm is armed vacation. Turn it off if thou wouldst have the same routine though Vacation mode be not set.",
          "badge": "Vacation mode only"
        },
        "days": "Days",
        "everyDay": "Every day",
        "startTime": "Start time",
        "endTime": "End time",
        "startAction": "Start action",
        "startActions": "Start actions",
        "endActions": "End actions",
        "actionsHelp": "Start deeds play at the start hour. End deeds only when an end time is set.",
        "endActionsHelp": "End deeds play at the end hour. Leave empty to let RUBISE derive safe reverse deeds where it may.",
        "endActionHelp": "End deeds play only when the schedule hath a plain end deed.",
        "test": "Test",
        "nextRun": "Next",
        "nextRunNone": "No next run",
        "lastRun": "Last",
        "neverRun": "Never yet run",
        "lastResult": "Last result",
        "errors": {
          "scheduleFailed": "The schedule hath failed."
        },
        "status": {
          "completed": "Completed",
          "disabled": "Disabled",
          "invalid": "Invalid",
          "no_action": "No action",
          "scheduled": "Scheduled"
        },
        "validation": {
          "nameRequired": "A schedule must have a name",
          "daysRequired": "Choose at the least one day",
          "invalidTime": "Enter a valid time",
          "actionRequired": "Choose thou an action target and service"
        }
      },
      "manualOn": "Manual ON",
      "fields": {
        "label": "Label",
        "triggerWhenAlarmStateIs": "Trigger when the alarm state is:",
        "triggerWhenSensorAlertFires": "When a Sensor Alert soundeth:",
        "offTime": "Off time",
        "activeDays": "Active days",
        "onlyVacationMode": "Astir only in Vacation mode",
        "manualOverrideActive": "Manual override active",
        "manualOverrideHelp": "Forceth on-deeds to play forthwith, whatsoever the alarm state. Good for rehearsing.",
        "onTimeActions": "On-time deeds (off-time doth reverse turn_on -> turn_off of itself):"
      },
      "tags": {
        "help": "Scan a tag with a phone or an Alarm Panel to use it. A tag never proveth who scanned it, so disarming is tested as with the Disarm button.",
        "empty": "No tags as yet. Add one for the front door, the bedside table or the garage.",
        "add": "New tag",
        "neverUsed": "Never used",
        "lastUsed": "Last used: {{details}}",
        "alarmNone": "Leave it as it is",
        "alarmSwitch": "Arm when off, disarm when on",
        "alarmMode": "Arm in this mode",
        "actionsAfterAlarm": "Deeds that play after the alarm accepteth the request, if thou wilt.",
        "homeAssistant": "Start Home Assistant automations too",
        "homeAssistantHelp": "Home Assistant receiveth a tag of this name for thine automations.",
        "who": "Who may use it",
        "onPanel": "On an Alarm Panel",
        "ask": "Ask who goeth there",
        "anyone": "Anyone",
        "onPanelHelp": "Arming and disarming ever ask for a PIN or personal tag.",
        "anyoneWarning": "Any soul that standeth at the panel may play these deeds, and one of them openeth something or runneth a script.",
        "people": "Only these persons",
        "devices": "Only on these devices",
        "noneIsAll": "Choose none to allow all.",
        "when": "When it worketh",
        "onlyBetween": "Only betwixt these hours",
        "ends": "Cease after a date",
        "lastDay": "Last day",
        "pause": "Pause betwixt scans (seconds)",
        "link": "The tag",
        "linkRubise": "RUBISE sticker or label",
        "linkScanned": "A sticker or code thou hadst already",
        "linkHomeAssistant": "Home Assistant tag “{{name}}”",
        "replace": "Replace a lost tag",
        "replaceBody": "The old sticker or label ceaseth to work when thou savest. Write or print a new one thereafter.",
        "label": "Sticker and label",
        "nothing": "Add a deed, or choose what the alarm doth.",
        "start": {
          "title": "Begin with",
          "good_night": "Good night",
          "leaving": "Leaving home",
          "home": "I am home",
          "lights": "Lights",
          "garage": "Garage"
        },
        "nextScan": "Upon the next scan",
        "nextScanHelp": "Add deeds here that the tag may take turns: one scan playeth the deeds above, the next scan playeth these.",
        "whenDisarming": "When it disarmeth",
        "whenDisarmingHelp": "Leave this empty to play the same deeds as when it armeth.",
        "notify": "Tell administrators when it is used",
        "notifyHelp": "They receive an alert upon their phones with the tag's name, who used it and where.",
        "readers": "Also at these tag readers",
        "readersHelp": "If the tag armeth, disarmeth, openeth something or asketh who goeth there, that person scanneth their own tag or finger at the reader straight after.",
        "labelHelp": "Print this code and place it where thou wilt use it. Wouldst thou write an NFC sticker instead, open the tag in the app under Tools > Tags.",
        "personalNote": "Tags that show who one is dwell in the Credential Manager.",
        "openCredentialManager": "Open Credential Manager"
      }
    },
    "configLock": {
      "saving": "Sealing...",
      "lockNow": "Lock now",
      "editHistory": "Recent changes",
      "setupCodeUnavailable": "The reset is already done. Its setup code cannot be shown again; begin a new reset if need be.",
      "runtimeDegraded": "Saved; yet the living application failed.",
      "useCurrent": "Use current",
      "applyMine": "Apply mine",
      "auditPending": "The change is done; recording it awaiteth recovery. Do not repeat the deed.",
      "editingUntil": "Editing unlocked until {{time}}",
      "status": {
        "enabled": "Enabled",
        "disabled": "Disabled",
        "passwordSet": "Admin PIN or config password",
        "adminPinOnly": "Admin PIN only"
      },
      "dialog": {
        "title": "Authorize configuration change",
        "description": "Configuration Lock standeth. Enter an admin PIN or Config Lock password to make this one change.",
        "placeholder": "Admin PIN or Config Lock password",
        "authorize": "Authorize change",
        "invalidSecret": "That admin PIN or Config Lock password was not admitted.",
        "lockedOut": "Settings are locked from change for {{seconds}} seconds after failed tries."
      },
      "system": {
        "title": "Configuration Lock",
        "heading": "Require leave for every change of settings",
        "description": "When enabled, the panel stayeth seen, but each save, strike, pairing approval, import, reset, or setup change needeth an admin PIN or Config Lock password. This unlocketh no session.",
        "passwordStatus": "Authorization method",
        "lastAuthorized": "Last authorized change",
        "lockoutUntil": "Settings are locked from change till {{time}} after failed tries for leave.",
        "noAuthorizer": "Make an enabled admin PIN or set a Config Lock password ere thou enable.",
        "enable": "Enable Config Lock",
        "disable": "Disable Config Lock",
        "setPassword": "Set config password",
        "changePassword": "Change config password",
        "adminPin": "Admin PIN",
        "password": "Config password",
        "confirmPassword": "Confirm password",
        "editor": {
          "enable": "Enter an admin PIN. Thou mayst also set a Config Lock password for later changes.",
          "disable": "Enter an admin PIN to disable Config Lock. The optional config password alone cannot.",
          "change_password": "Enter an admin PIN, then set a new Config Lock password. Leave it blank to use the admin PIN alone."
        },
        "errors": {
          "adminPinRequired": "Enter an admin PIN.",
          "passwordMismatch": "The two passwords match not."
        }
      }
    },
    "backup": {
      "title": "Backup / Restore",
      "heading": "Backup / Restore Assistant",
      "description": "Export a safe RUBISE Home Alarm backup, prove an imported one, set it beside this system, and restore chosen parts with care.",
      "safety": {
        "title": "Safety",
        "summary": "Secrets are left out of custom. Restoring needeth Config Lock leave when Config Lock standeth.",
        "ready": "Ready: the alarm and security scenes are idle.",
        "blocked": "Blocked: {{blockers}}."
      },
      "actions": {
        "createBackup": "Create backup",
        "importBackup": "Import / compare backup",
        "download": "Download backup",
        "validate": "Validate backup",
        "compare": "Compare with the present setup",
        "previewRestore": "Preview restore",
        "applyRestore": "Apply restore"
      },
      "export": {
        "scope": "Backup scope",
        "name": "Backup name",
        "namePlaceholder": "Before a great change of settings",
        "note": "Optional note",
        "notePlaceholder": "Tell why this backup was made",
        "customSectionsHelp": "Choose exactly which settings parts to carry."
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
        "full": "Beareth all served settings sections, with tender secrets struck out.",
        "core": "Users, credential relink metadata, zones, modes, and managed sensors.",
        "rfBridge": "Paired RF sensors, pairing metadata, and RF Bridge settings.",
        "notifications": "Notification devices, groups, rules, Sensor Alerts, and message templates.",
        "recipes": "Alarm answers, schedules, action targets, and smart-arm triggers.",
        "sosDuress": "SOS / Duress settings and sources.",
        "esphomeManager": "ESPHome Manager and builder configuration.",
        "mqtt": "MQTT bridge configuration without secrets.",
        "ui": "Alarm Card, history panel, language, clock, and compatibility UI settings.",
        "auditLog": "Archived configuration audit entries. This is not included in normal backups unless selected.",
        "custom": "Only the parts chosen below."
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
        "guidedTest": "Rehearse the alarm with a guide",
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
        "includeHistoryDetail": "Addeth kept activity, alarm incidents, notification delivery, and departure history bare of coordinates.",
        "includeAuditDetail": "Addeth the administrator audit section, its secrets hidden.",
        "includeSosDetail": "Addeth kept incident records, once portable secrets be sifted out.",
        "includeRfDetail": "Addeth kept pairing reviews and RF bursts.",
        "includeHashedCredentials": "Include safe hashed user PIN credentials",
        "hashedCredentialsWarning": "Carry hashed user PINs only between systems thou dost trust. Plain PINs, Config Lock passwords, tokens, and raw credentials are never exported.",
        "secretSafety": "Portable backups leave out PIN hashes, Config Lock secrets, credential hashes, tokens, living state, incidents, and place data. Credential records return disabled and must be relinked."
      },
      "import": {
        "file": "Portable backup file",
        "fileHelp": "Choose a RUBISE .rubisebackup archive. Its manifest, parts, checksums, and safety bounds are proven ere comparison.",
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
        "blocked": "The restore preview found barring quarrels",
        "description": "Ponder the changed parts ere thou apply a restore.",
        "revisionBound": "This restore plan is bound to the present settings and lapseth after 15 minutes.",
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
        "description": "Choose parts, preview the changes, and type RESTORE ere thou apply. Only upon this plain confirmation doth the restore amend settings.",
        "sectionsHelp": "Choose the parts to restore. Leave perilous ones unchecked if thou needest but part of the backup.",
        "confirmationRequired": "Type RESTORE ere thou apply this backup.",
        "mode": {
          "label": "Restore mode",
          "selective": "Selective replace",
          "mergeSafe": "Merge safe",
          "fullReplace": "Full replace"
        },
        "modeDescriptions": {
          "selective": "Replace only the chosen parts from the backup.",
          "mergeSafe": "Add missing fitting items and bar known quarrels.",
          "fullReplace": "Replace the chosen parts just as the backup holdeth them."
        },
        "confirm": {
          "label": "Confirmation",
          "placeholder": "Type RESTORE",
          "description": "This shunneth idle restores. The backup assistant changeth not the living alarm outright."
        }
      },
      "results": {
        "exportReady": "Backup download is ready.",
        "fileLoaded": "Loaded {{name}}.",
        "restoreComplete": "Restore is done for {{count}} part(s).",
        "restoreCleanupWarning": "Restore is done. Some later storage work yet needeth thine eye."
      },
      "errors": {
        "requestFailed": "The backup request hath failed.",
        "exportMissingBackup": "The export answer bore no backup.",
        "fileReadFailed": "The chosen backup file could not be read.",
        "archiveRequired": "Choose thou a .rubisebackup file first.",
        "archiveTooLarge": "The chosen backup passeth the 10 MB bound.",
        "previewRequired": "Preview the restore anew ere thou apply it.",
        "backupJsonRequired": "Choose or paste thou a backup JSON file.",
        "invalidJson": "The backup JSON is not sound.",
        "noRestoreSections": "Choose at least one part to restore."
      },
      "recovery": {
        "title": "Local recovery snapshots",
        "description": "Private, exact snapshots of this very house. They never leave Home Assistant and cannot be downloaded.",
        "empty": "No local recovery snapshots are at hand.",
        "confirmation": "Type CREATE for a new snapshot, or RESTORE for the chosen one",
        "create": "Create local snapshot",
        "restore": "Restore selected snapshot",
        "createConfirmation": "Type CREATE to forge a local recovery snapshot.",
        "restoreConfirmation": "Choose a snapshot and type RESTORE to recover it.",
        "created": "Local recovery snapshot created.",
        "restored": "Local recovery snapshot restored."
      }
    },
    "fingerprintVault": {
      "title": "Fingerprint vault recovery",
      "description": "Recover the Grow module's reusable authorization apart from common portable backups.",
      "warning": "This may authorize guarded fingerprint modules. Keep exported packets offline, and never put them in diagnostics or common backups.",
      "acknowledgement": "I understand this deed handleth reusable module authorization.",
      "preview": "Matched {{matched}}, conflicts {{conflicts}}, ignored {{ignored}}.",
      "exported": "Sealed fingerprint recovery package downloaded.",
      "restored": "Missing matching vault entries are restored. Every touched reader now needeth fresh living proof.",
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
        "fileRequired": "Choose every needful recovery file.",
        "fileTooLarge": "Fingerprint recovery files must be 4 MB or less."
      }
    },
    "auditLog": {
      "title": "Configuration Audit Log",
      "heading": "Track configuration changes",
      "description": "See who changed RUBISE Home Alarm settings, when, and which fields. Secrets are ever hidden.",
      "open": "Open audit log",
      "close": "Close audit log",
      "empty": "No settings audit entries answer the present filters.",
      "loaded": "{{count}} audit entries are fetched.",
      "exported": "The audit log export is ready.",
      "confirmPurge": "Sweep away audit entries older than the chosen keeping? This deed maketh a new audit entry.",
      "purged": "{{count}} audit entries swept away.",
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
        "guidedTest": "Rehearse the alarm with a guide",
        "auditLog": "Configuration Audit Log",
        "deviceCapabilityRegistry": "Device Capability Registry"
      },
      "actor": {
        "system": "System"
      },
      "details": {
        "action": "Action",
        "method": "Method",
        "noFieldChanges": "No field changes were recorded for this entry."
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
        "loadFailed": "The audit log could not be fetched.",
        "exportFailed": "The audit log could not be exported.",
        "purgeFailed": "The audit log could not be swept.",
        "settingsFailed": "The audit settings could not be saved."
      },
      "loaded_one": "{{count}} audit entry is fetched.",
      "purged_one": "{{count}} audit entry swept away."
    },
    "deviceCapabilities": {
      "title": "Device Capability Registry",
      "description": "Ponder governable Home Assistant entities, register trusted action targets, and rehearse deeds used by alarm recipes.",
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
        "registeredDescription": "Trusted targets RUBISE may offer in Recipes, schedules, and alarm answer editors.",
        "available": "Available controllable entities",
        "availableDescription": "Home Assistant entities with known safe deeds. Unknown domains may yet serve by hand-made service calls.",
        "manual": "Manual fallbacks",
        "manualDescription": "Register a Home Assistant entity by hand, or keep on with custom events and advanced service calls."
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
        "closeCover": "Draw the Curtain",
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
        "warningSiren": "This may rouse a siren or other loud engine. Proceed?",
        "warningUnlock": "Unlocking is a tender security deed and is not counselled for alarm automations.",
        "confirmRisky": "This deed may be loud or tender to security. Proceed?",
        "testing": "Testing...",
        "success": "Test succeeded",
        "failed": "Test failed"
      }
    },
    "system": {
      "statistics": "Statistics",
      "subtitle": "Order thy interface tastes, activity and saving, security and recovery, and diagnostic crafts.",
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
        "description": "Ponder the chief alarm setup list at any hour: users, zones, watchmen, arm modes, notifications, action targets, history, and the Smart Alarm Card.",
        "run": "Run guided setup",
        "lastCompleted": "Last completed: {{time}}",
        "never": "never"
      },
      "storageHealth": {
        "title": "Storage health",
        "description": "A reading-only proving of RUBISE's living stores. It never rewriteth, resetteth, nor moveth data.",
        "status": "Status",
        "valid": "Valid",
        "needsAttention": "Craveth thy heed",
        "schema": "Schema",
        "classification": "Classification",
        "issues": "Issues",
        "lastMigration": "Last legacy bridge",
        "committed": "Committed and verified",
        "notCommitted": "Not committed",
        "loadFailed": "Storage health is for now not to be had.",
        "recoverAlarmState": "Recover alarm state",
        "recoverAlarmStateHelp": "The alarm is mid-arming. This resumeth its timer or finisheth a lapsed passage; it never armeth ere the deadline.",
        "validate": "Validate now",
        "downloadDiagnostics": "Download safe diagnostics",
        "openRecovery": "Open backup and recovery",
        "layout": "Storage layout",
        "migrationRecovery": "Pre-migration recovery",
        "retained": "Retained",
        "notPresent": "Not present",
        "removeMigrationRecovery": "Remove migration recovery",
        "removeRecoveryPrompt": "Type REMOVE MIGRATION RECOVERY to strike for ever the kept copy from before the move.",
        "removeRecoveryFailed": "The migration recovery copy would not be removed.",
        "recommended": "Recommended",
        "unknownIssue": "RUBISE found a storage matter that needeth thine eye.",
        "categories": {
          "schema": "Schema or migration",
          "integrity": "Storage integrity",
          "orphaned": "Orphaned or legacy data",
          "access": "Storage access",
          "general": "Storage validation"
        },
        "guidance": {
          "schema": "Make a backup, then ponder migration diagnostics ere thou change or retire storage.",
          "integrity": "Download safe diagnostics and restore a known good backup if the proving keep failing.",
          "orphaned": "Ponder the item ere retiring it. Do not strike living storage by its name alone.",
          "access": "See to Home Assistant storage permissions and free disk room, then prove again.",
          "general": "Download safe diagnostics and ponder the proving's particulars ere thou change any storage."
        },
        "transitionRecoveryFailed": "The alarm state could not be regained."
      },
      "sensors": "Sensors",
      "zones": "Zones",
      "alertRules": "Alert rules",
      "users": "Users",
      "uiSettings": "UI Settings",
      "panelLanguage": "Panel language",
      "panelLanguageHelp": "Serveth the RUBISE Home Alarm and Alarm History panels. Notification devices keep their own tongue.",
      "ui": {
        "clockFormat": {
          "label": "Clock format",
          "description": "Governeth how hours are shown in RUBISE Home Alarm panels. Schedules yet run by Home Assistant's local time.",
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
        "phoneDepartureReliabilityHelp": "Show the yellow setup warning anew, if it was dismissed from the Phone Departure Arming page.",
        "showPhoneDepartureReliabilityAgain": "Show warning again"
      },
      "sync": {
        "title": "Panel synchronization",
        "description": "Keepeth settings and the living alarm state current without reloading the panel or casting away local amendments.",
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
        "copyFailed": "The synchronization diagnostics could not be copied.",
        "conflictTitle": "External changes detected",
        "conflictDescription": "This panel holdeth unsaved amendments. Keeping them setteth them upon the newer server settings; casting away removeth them.",
        "keepLocal": "Keep local edits",
        "discardLocal": "Cast off local edits and synchronize",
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
        "description": "Choose the colours of the native Alarm History panel. Light and dark yet change by themselves within.",
        "theme": {
          "label": "Alarm History theme",
          "description": "Governeth only the native Alarm History panel's colours and visual flourish.",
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
            "blue": "The common RUBISE blue theme, with a blue and indigo dark palette and a cyan light one.",
            "noir": "Black and grey palettes with scarce a tint.",
            "red": "A wine-red dark palette and a scarlet light one.",
            "gold": "A honey-gold dark palette and a golden-yellow light one.",
            "green": "An emerald-forest dark palette and a lime-green light one.",
            "pink": "A raspberry-pink dark palette and a strawberry-pink light one.",
            "barebones": "A swift mode with full light and dark palettes, and fewer shadows, glows, blurs, gradients, and motions for slow browsers or wall panels."
          }
        },
        "themeUiElements": {
          "label": "Theme event colors",
          "description": "Choose whether event controls keep their familiar colours or follow the chosen History theme.",
          "options": {
            "semantic": "Keep event colors",
            "themed": "Match selected theme"
          },
          "optionDescriptions": {
            "semantic": "Alarm trigger, triggered watchman, watchman event, and arm or disarm controls keep their familiar colours.",
            "themed": "Event controls don the chosen theme for one accord of look."
          }
        },
        "note": "This changeth the Alarm History panel only, not the chief settings panel nor Home Assistant's theme."
      },
      "hideDisabledArmModes": "Hide disabled arm modes",
      "hideDisabledArmModesHelp": "Show only enabled modes on the overview panel",
      "sidebarPanels": "Sidebar Panels",
      "configurationPanel": "RUBISE Home Alarm configuration panel",
      "configurationPanelHelp": "Toggle via Settings > Devices & Services > RUBISE Home Alarm > Configure",
      "alarmHistoryPanel": "Alarm History panel",
      "reloadIntegrationHelp": "Reload integration to apply the changes",
      "reloadIntegration": "Reload Integration",
      "reloadPanelVisibility": "Apply panel visibility changes (the page is refreshed anew)",
      "panelTabs": {
        "title": "Panel tabs",
        "description": "Choose which settings tabs show in the top bar. Hiding a tab disableth not its craft nor striketh its settings.",
        "alwaysVisible": "Always visible",
        "showAll": "Show all",
        "hideIntegrationManagers": "Hide integration managers",
        "errorCannotHideAll": "At least one settable tab must remain seen.",
        "errorInvalidTabs": "One or more tab IDs be not valid."
      },
      "integratedRfBridge": "Integrated RF Bridge",
      "integratedRfBridgeEnabled": "Integrated RF Bridge enabled",
      "integratedRfBridgeEnabledHelp": "Turneth on the inner pairing, intake, and RF registry runtime.",
      "consumeExternalRfBridgeEvents": "External RF event ingress retired",
      "consumeExternalRfBridgeEventsHelp": "RUBISE heedeth outwardly sent rf_bridge_* events no more.",
      "emitCompatRfBridgeEvents": "Emit External Compatibility Events",
      "emitCompatRfBridgeEventsHelp": "Publish proven integrated RF stirrings as written rf_bridge_* events for automations and other crafts.",
      "createRfBinarySensors": "Create RF binary sensor entities",
      "createRfBinarySensorsHelp": "Show integrated RF watchmen as Home Assistant binary_sensor entities.",
      "pairingWindowSeconds": "Pairing window seconds",
      "pairingWindowSecondsHelp": "How long the learning window standeth open ere the grace period.",
      "pairingSafetyEnabled": "Pairing safety window enabled",
      "pairingSafetyEnabledHelp": "Grant a brief late-burst grace once the main pairing window closeth.",
      "pairingSafetySeconds": "Pairing safety window seconds",
      "pairingSafetySecondsHelp": "The late-burst grace's length after the main learning window.",
      "maxStoredBursts": "Max stored bursts",
      "maxStoredBurstsHelp": "Bound the kept burst buffer used for diagnostics and import context.",
      "integratedRuntime": "Integrated runtime",
      "standaloneCompatRuntime": "Retired external ingress runtime",
      "pairedRfSensors": "Paired RF sensors",
      "storedBursts": "Stored bursts",
      "externalPlatforms": {
        "title": "External Platforms",
        "alarmEntity": "Alarm entity",
        "pinPolicy": "External platform PIN policy",
        "pinPolicyHelp": "Governeth how Home Assistant alarm_control_panel service calls behave for HomeKit, Google Home, and other outer platforms.",
        "codeRequiredForArming": "Code required for arming",
        "enabledModes": "Enabled modes",
        "configureInHomeAssistant": "Appoint HomeKit and Google Home in Home Assistant, not here.",
        "noPinWarning": "Disarm without PIN is enabled for outer platforms. Use it only if thy Home Assistant house, voice helpers, and network are wholly trusted.",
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
        "description": "Set the modern RUBISE alarm card upon thy Home Assistant dashboard. The common Home Assistant alarm entity keepeth working behind the curtain.",
        "profile": {
          "expert": {
            "title": "Expert",
            "description": "Register the card alone. Best if thou wouldst amend dashboards thyself.",
            "action": "Apply expert setup"
          },
          "recommended": {
            "title": "Recommended",
            "description": "Add the RUBISE card to Overview and hide the common Home Assistant alarm card where it may be.",
            "action": "Apply recommended setup"
          },
          "compatibility": {
            "title": "Compatibility",
            "description": "Add the RUBISE card, yet keep the common Home Assistant alarm card seen too.",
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
          "description": "Keepeth the alarm entity, automations, services, and history working, yet hideth the common card from automatic Overview dashboards where it may."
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
          "description": "Use these particulars if Home Assistant cannot safely amend the dashboard of itself."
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
          "noDuplicate": "A RUBISE Home Alarm card already standeth on this dashboard.",
          "notManaged": "RUBISE made not this card, and shall not remove it of itself.",
          "manualFallback": "Setting up of itself was not to be had. Thou mayst yet add the card by hand.",
          "notSafe": "This dashboard could not be safely changed, so nothing was altered of itself.",
          "reloadRequired": "Registered",
          "copied": "Copied",
          "copyFailed": "Copy failed.",
          "statusFailed": "The setup status could not be proven.",
          "actionFailed": "The smart card setup deed hath failed.",
          "ok": "Done.",
          "registered": "Smart card resource registered.",
          "updated": "Smart card resource updated.",
          "removed": "RUBISE-created card removed.",
          "hidden": "Default Home Assistant alarm card hidden.",
          "visible": "Default Home Assistant alarm card shown.",
          "notFound": "No card of RUBISE's making was found.",
          "addFailed": "The RUBISE card could not be added of itself.",
          "manualRequired": "Manual setup required.",
          "targetViewMissing": "The target dashboard view was nowhere found.",
          "entityNotFound": "The alarm entity was not found in the entity registry's rolls.",
          "notManagedOrEdited": "The RUBISE-made card was amended or could not be proven, so it was not removed of itself.",
          "defaultNotHiddenCardMissing": "The common card was not hidden, for the RUBISE card could not first be proven.",
          "invalidProfile": "An unknown smart card setup profile."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Alarm Card",
          "description": "Shape the RUBISE alarm card and dashboard setup from the Alarm Card tab, its own stage.",
          "open": "Open Alarm Card"
        }
      },
      "appAccess": {
        "label": "Access from the RUBISE app",
        "help": "Only RUBISE admin profiles on astir personal phones may open Configuration and Alarm history.",
        "allowUsers": "Allow User profiles to open Configuration",
        "usersHelp": "Admins may open both panels. Users on astir personal phones may open Configuration. Guests never gain access.",
        "configLockRecommendation": "This granteth full settings access. Config Lock is counselled to guard the changes. Guests never gain access.",
        "allowUsersHistory": "Allow User profiles to open Alarm history",
        "historyUsersHelp": "Needeth Alarm history enabled. Configuration access is apart. Guests gain no access.",
        "options": {
          "all": "Direct access",
          "elevation": "Confirmation required",
          "disabled": "Not allowed"
        },
        "optionDescriptions": {
          "all": "Permitted profiles may open outright.",
          "elevation": "Confirm with the phone's unlocking or an admin PIN.",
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
        "description": "How cloud alerts reach phones when RUBISE is not joined to Home Assistant. Each phone chooseth under Settings > Advanced > Delivery readiness > Push service. Alerts are sealed end to end, whichever service bear them.",
        "saved": "Saved. Phones may now choose this home's Firebase project.",
        "removed": "Removed. Phones that use it fall back to Local only till they choose another service.",
        "updated": "Updated.",
        "service": {
          "rubiseCloud": "RUBISE cloud",
          "homeFirebase": "This home's Firebase project",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Local only"
        },
        "homeFirebase": {
          "title": "This home's Firebase project",
          "description": "Home Assistant sendeth alerts through thine own Firebase project, with no RUBISE gateway between. Google yet carrieth them.",
          "project": "Project",
          "sender": "Sends as",
          "remove": "Banish",
          "keyWarning": "The service-account key may send notices as thy project. Home Assistant keepeth it private and never showeth it again nor putteth it in backups.",
          "keyFile": "Service-account key (JSON)",
          "clientFile": "google-services.json",
          "save": "Use this project"
        },
        "unifiedpush": {
          "title": "Allow UnifiedPush",
          "description": "Phones may use a UnifiedPush distributor such as ntfy, so no Google service carrieth alerts. Its address must use https."
        },
        "phones": {
          "title": "Phones",
          "unavailable": "not to be had in this home"
        },
        "errors": {
          "projectMismatch": "The two files belong not to one Firebase project.",
          "keyInvalid": "That is no Firebase service-account key file.",
          "clientInvalid": "That google-services.json holdeth no Android app for eu.rubise.homealarm.",
          "keyRefused": "Google hath refused this key. Check that it is yet active and may send with Firebase Cloud Messaging.",
          "googleUnreachable": "Google could not check this key, so naught was changed. Check Home Assistant's internet connection and try again.",
          "failed": "The push services could not be changed. Try again.",
          "filesRequired": "Choose both files.",
          "fileTooLarge": "These files are never greater than 64 KB.",
          "notJson": "One of the files is not valid JSON."
        }
      },
      "safetyDisclaimer": "Safety notice",
      "disclaimerAccepted": "Accepted on {{date}} (version {{version}})",
      "disclaimerNotAccepted": "Not accepted yet: ponder it in Settings › Repairs"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "Integrated RF sensors, pairing, and diagnostics",
      "disabledNotice": "Integrated RF Bridge is disabled. Thou mayst yet view its records and diagnostics here, but pairing and living intake stay barred till thou enable it in RF Bridge Settings.",
      "refreshed": "Refreshed RF Bridge data.",
      "views": {
        "overview": "Overview",
        "pairing": "Pairing",
        "sensors": "Sensors",
        "importExport": "Import / Export",
        "diagnostics": "Diagnostics",
        "settings": "Ordinances",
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
        "codesUpdatedResetRecommended": "Codes amended. A learning reset is counselled when signatures change greatly.",
        "importFileLoaded": "The import file {{name}} is loaded. Prove it ere thou apply.",
        "invalidJson": "The chosen file is not sound JSON.",
        "chooseImportFile": "Choose an import file first, prithee.",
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
        "deletedNotice": "{{name}} was removed from RF Bridge. Thou mayst restore it later.",
        "resetLearningTitle": "Reset learning",
        "resetLearningAndOverrideTitle": "Reset the learning and clear the override",
        "resetLearningMessage": "This keepeth ownership and user type, but sweepeth away the learned living state.",
        "resetLearningAndOverrideMessage": "This keepeth ownership but sweepeth the learned living state and the user's type override.",
        "deleteSensorTitle": "Delete sensor",
        "deleteSensorMessage": "Strike {{name}}? This removeth the paired watchman and its learned model.",
        "editCodesTitle": "Edit paired codes",
        "editCodesMessage": "Changing paired codes may break recognition, void learned manners, and may need a learning reset.",
        "editCodesAcknowledge": "I understand this may break the knowing",
        "fullReplaceTitle": "Full replace import",
        "fullReplaceMessage": "This shall set the imported watchmen in the present company's place.",
        "replaceAll": "Replace all",
        "replaceAllTyped": "REPLACE ALL",
        "currentSensors": "Current sensors: {{count}}",
        "incomingSensors": "Incoming sensors: {{count}}",
        "replaceConflictsTitle": "Replace conflicting sensors",
        "replaceConflictsMessage": "This may write over watchmen that live, which share signatures with the import.",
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
        "lifecycleRestoreMessage": "Derived RUBISE records shall be made anew without power to trigger.",
        "lifecycleIrreversibleMessage": "This deed cannot restore the former RF settings of itself.",
        "lifecycleDone": "RF sensor lifecycle action completed: {{action}}.",
        "lifecyclePreviewFailed": "The RF Bridge lifecycle preview hath failed"
      },
      "overview": {
        "systemSummary": "System summary",
        "systemSummaryDescription": "The present RF Bridge company and the reach of its recognition.",
        "pairedSensors": "Paired sensors",
        "manualOverrides": "Manual overrides",
        "sensorsWithWarnings": "Sensors with warnings",
        "pairingStatus": "Pairing status",
        "pairingStatusDescription": "The present pairing state and its latest end.",
        "pairingIdle": "Pairing idle",
        "recentActivitySnapshot": "Recent activity snapshot",
        "recentActivityDescription": "Watchmen lately seen at the last refresh.",
        "noRecentActivity": "No recent activity snapshot",
        "liveViewHint": "Use Sensors > Live view to watch the watchmen stir as it befalleth.",
        "sensorHealth": "Sensor health / warnings",
        "sensorHealthDescription": "Open warning groups and watchmen that crave thine eye.",
        "diagnosticsHint": "Deeper tidings of oddities and learning dwell in Diagnostics.",
        "quickActions": {
          "title": "Quick actions",
          "description": "Common RF Bridge upkeep deeds.",
          "pair": {
            "title": "Pair a sensor",
            "description": "Open the pairing window and learn a new RF watchman."
          },
          "sensors": {
            "title": "Review sensors",
            "description": "Search, inspect, and tend the paired RF watchmen."
          },
          "importExport": {
            "title": "Backup or restore",
            "description": "Export paired RF watchmen or prove an import file."
          },
          "diagnostics": {
            "title": "Diagnostics",
            "description": "Ponder warnings and download RF Bridge diagnostics."
          }
        },
        "quickActionsDescription": "Common RF Bridge upkeep deeds.",
        "remaining": "{{seconds}}s remaining",
        "status": {
          "title": "RF Bridge status",
          "description": "The present RF Bridge company and the reach of its recognition."
        },
        "runtime": "Runtime",
        "recentActivityCount": "Recent deeds",
        "warnings": {
          "title": "Warnings"
        },
        "recentActivity": {
          "title": "Recent activity snapshot",
          "description": "Watchmen lately seen at the last refresh.",
          "emptyTitle": "No recent activity snapshot",
          "emptyDescription": "Use Sensors > Live view to watch the watchmen stir as it befalleth."
        },
        "noWarnings": "No RF Bridge watchman warnings.",
        "warningGroups": {
          "mappingPending": "Open or closed not yet known",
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
        "description": "Living watchman hits, whilst this drawer standeth open.",
        "emptyTitle": "No living watchman stirrings yet",
        "emptyDescription": "Trigger a watchman whilst this drawer is open to see it stir here."
      },
      "importExport": {
        "exportTitle": "Export",
        "exportDescription": "Download the present paired watchmen or a diagnostics snapshot.",
        "exportSensors": "Export Sensors",
        "downloadDiagnostics": "Download Diagnostics",
        "importTitle": "Import",
        "importDescription": "Choose a sensors JSON file and prove it ere thou apply.",
        "chooseJson": "Choose sensors JSON",
        "validateImport": "Validate import",
        "previewTitle": "Preview / apply",
        "previewDescription": "Ponder the coming changes and choose how to apply them.",
        "safe": "Safe",
        "duplicates": "Duplicates",
        "conflicts": "Conflicts",
        "addSafe": "Add safe",
        "replaceConflicts": "Replace conflicts",
        "fullReplace": "Full replace",
        "fullReplaceWarning": "Full replace striketh and replaceth the watchmen that live.",
        "applyImport": "Apply import",
        "noPreviewTitle": "No import preview yet",
        "noPreviewDescription": "Choose a file and prove it to behold the changes.",
        "table": {
          "nameId": "Name / ID",
          "type": "Type",
          "action": "Action",
          "reason": "Reason"
        },
        "backup": {
          "title": "Backup",
          "description": "Export paired RF watchmen or download a diagnostics snapshot."
        },
        "restore": {
          "title": "Restore",
          "description": "Choose a sensor JSON file and prove it ere thou apply changes."
        },
        "noPreview": "No import preview yet."
      },
      "diagnostics": {
        "emptyTitle": "No diagnostics loaded",
        "emptyDescription": "Use refresh or download to fetch the latest diagnostics snapshot.",
        "snapshotSummary": "Snapshot summary",
        "snapshotDescription": "The Home Assistant realm and RF Bridge snapshot sums.",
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
        "sensorSummaryDescription": "Paired watchmen with present warning groups.",
        "anomalies": "Anomalies",
        "codeEvidence": "Code evidence",
        "sliceEmpty": "Slice-empty",
        "downloadTitle": "Download / raw diagnostics",
        "downloadDescription": "Download the snapshot or look upon the raw diagnostics burden.",
        "downloadJson": "Download diagnostics JSON",
        "rawJson": "Raw diagnostics JSON",
        "snapshot": {
          "title": "Snapshot summary"
        },
        "warnings": {
          "title": "Sensor warnings"
        },
        "dominantCodesDescription": "The RF codes most often seen in this diagnostics snapshot.",
        "noDominantCodes": "No ruling RF codes in this snapshot.",
        "showingTopCodes": "Showing top RF codes.",
        "anomalyReview": {
          "title": "Anomaly review",
          "description": "Ponder RF codes that seem kin to paired watchmen yet are not trusted trigger codes.",
          "empty": "No unsettled RF oddities.",
          "unresolved": "Unresolved",
          "associated": "Associated",
          "dismissed": "Dismissed",
          "doesNotTrigger": "Rouseth not the alarm",
          "autoEvidenceNote": "Evidence of itself but marketh likely companion or status codes. A tamper or status kind must be confirmed by hand or plain device proof. RF Bridge cannot perceive a low battery.",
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
        "selectDescription": "Pick a watchman from the list to look upon it here.",
        "summary": "Summary",
        "summaryDescription": "Tend the watchman's identity and override records.",
        "name": "Name",
        "nameHelp": "Display name shown in the panel",
        "userTypeOverride": "User type override",
        "userTypeOverrideHelp": "A hand-set override, if thou wilt. Leave unset to keep the inferred manner.",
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
        "alarmRoutingDescription": "How this watchman is now judged by the alarm's passage.",
        "alarmState": "Alarm state",
        "currentArmMode": "Current arm mode",
        "triggerPathNow": "Trigger path now",
        "blockReason": "Block reason",
        "noTriggerContext": "No active trigger context",
        "blocked": "Blocked",
        "notBlocked": "Not blocked",
        "recognition": "Recognition",
        "recognitionDescription": "The present power to trigger, and the health of recognition.",
        "recognitionMode": "Recognition mode",
        "triggerGate": "Trigger gate",
        "totalAttempts": "Total attempts",
        "recognizedBursts": "Recognized bursts",
        "suppressionRatio": "Suppression ratio",
        "lastSuppressedReason": "Last suppressed reason",
        "triggerCapableCodes": "Trigger-capable codes",
        "triggerCapableHelp": "Codes permitted to rouse this watchman",
        "associatedOnlyCodes": "Associated-only codes",
        "associatedOnlyHelp": "Owned codes that are not first trigger anchors",
        "stateLearning": "State learning",
        "stateLearningDescription": "Door state buckets, meanings, and proofs of passage.",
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
        "noStateDescription": "This watchman doth not now show a lasting state model.",
        "diagnosticsSummary": "Diagnostics summary",
        "diagnosticsSummaryDescription": "A plain summing of deeper living signs. The full tale dwelleth in Diagnostics.",
        "anomaliesDetected": "Anomalies detected",
        "recognitionSuppressions": "Recognition suppressions",
        "sliceEmptyCount": "Slice-empty count",
        "advancedDiagnostics": "Advanced diagnostics",
        "availableInDiagnostics": "Available in Diagnostics",
        "viewDiagnostics": "View diagnostics",
        "codes": "Codes",
        "codesDescription": "Code groups of ownership and trigger, for reading only.",
        "primarySignatureCodes": "Primary / signature codes",
        "primarySignatureHelp": "Primary ownership anchors",
        "baseline": "Baseline",
        "baselineHelp": "Owned baseline codes",
        "triggerCapable": "Trigger-capable",
        "triggerCapableInitialHelp": "Initial trigger anchors",
        "secondaryAssociated": "Secondary / associated",
        "secondaryAssociatedHelp": "Owned non-trigger codes",
        "editPairedCodes": "Edit Paired Codes",
        "actionsDescription": "Upkeep deeds: safe, tender, and perilous.",
        "safe": "Safe",
        "sensitive": "Sensitive",
        "acceptedValues": "Accepted values",
        "dangerous": "Dangerous",
        "saveNameType": "Save name/type",
        "resetLearning": "Reset learning",
        "resetLearningAndOverride": "Reset the learning and clear the override",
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
        "warning": "Signature changes may break recognition, void learned manners, and may need a learning reset after.",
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
        "acknowledge": "I understand this may break the knowing",
        "typeUpdate": "Type UPDATE to continue",
        "saveCodes": "Save codes",
        "discardConfirm": "Cast away unsaved signature changes?"
      },
      "time": {
        "never": "Never",
        "none": "None",
        "noRecentActivity": "No recent deeds",
        "justNow": "Just now",
        "secondsAgo": "{{count}}s ago",
        "minutesAgo": "{{count}}m ago",
        "hoursAgo": "{{count}}h ago"
      },
      "warnings": {
        "mappingPending": {
          "label": "Open or closed not yet known",
          "description": "This watchman yet needeth thine eye ere RUBISE can fully sort its RF stirrings.",
          "effect": "The watchman may be known, yet some of its ways are not yet trusted.",
          "recommendedAction": "Open Sensors and ponder the watchman's mapping."
        },
        "modeBlocked": {
          "label": "Mode blocked",
          "description": "This watchman's stirrings are barred for one or more alarm modes.",
          "effect": "Stirrings may be unheeded in modes where the watchman is not permitted to trigger.",
          "recommendedAction": "Ponder the watchman's mode settings and zone appointments."
        },
        "suppressed": {
          "label": "Suppressed",
          "description": "This watchman's stirrings are now hushed by RF Bridge safety rules.",
          "effect": "Hushed stirrings shall not be raised to a trusted trigger.",
          "recommendedAction": "Open Diagnostics and ponder late RF stirrings ere thou change its ways."
        },
        "needsReview": {
          "label": "Needs review",
          "description": "This watchman hath learned manners or records that ought to be proven.",
          "effect": "RUBISE may yet serve, but the watchman may not be sorted to the best.",
          "recommendedAction": "Open Sensors and confirm the watchman's kind, room, and trigger manner."
        },
        "noTriggerAnchor": {
          "label": "No trigger anchor",
          "description": "RUBISE hath found no trusted trigger-capable RF code for this watchman.",
          "effect": "The watchman may not rouse the alarm till a sure code be learned.",
          "recommendedAction": "Trigger the watchman as ever, or pair it anew, that RUBISE may learn the true code."
        },
        "common": {
          "whatItMeans": "What it means:",
          "effect": "Effect:",
          "recommendedAction": "What to do:"
        },
        "anomaly": {
          "label": "Anomaly",
          "description": "This watchman giveth forth RF codes that match not its learned wont.",
          "effect": "Some codes may tell of tampering, restoring, status, or signs peculiar to the device.",
          "recommendedAction": "Open Diagnostics and judge whether the extra codes stay associated-only or be raised upon repeated proof."
        },
        "override": {
          "label": "Override",
          "description": "This watchman hath hand-set choices that overrule learned RF Bridge ways.",
          "effect": "Choices made by hand stand above learning done of itself.",
          "recommendedAction": "Ponder the watchman if the override be needed no more."
        },
        "sliceEmpty": {
          "label": "Slice empty",
          "description": "RUBISE could draw no useful slice from late RF stirrings.",
          "effect": "Learning and diagnostics may have scanter proof for this watchman.",
          "recommendedAction": "Trigger the watchman anew and see Diagnostics if the warning abide."
        },
        "codeEvidence": {
          "label": "Code evidence",
          "description": "This watchman's RF code proof is not yet strong enough to be raised of itself.",
          "effect": "RUBISE shall hold the code warily till repeated stirring confirmeth its part.",
          "recommendedAction": "Use the watchman as ever and judge whether the code should stay associated-only."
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
        "mapping_pending": "Open or closed not yet known",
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
        "description": "Search, sift, and look upon paired watchmen.",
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
        "noMatch": "No watchmen answer the present filters",
        "noMatchDescription": "Clear the search or warning filters and try anew.",
        "backToSensors": "Back to sensors",
        "empty": {
          "title": "No paired RF watchmen yet",
          "description": "Begin pairing to learn a new RF door, PIR, remote, or unknown watchman."
        },
        "details": {
          "triggerCapableCodes": "Trigger-capable codes",
          "triggerCapableDescription": "Codes trusted to rouse this RF watchman.",
          "associatedCodes": "Associated non-triggering codes",
          "associatedDescription": "Codes kin to this watchman, as tamper, supervision, status, or unknown lesser signs. These rouse not the alarm.",
          "unresolvedAnomalies": "Unresolved anomalies",
          "noAssociatedCodes": "No associated codes that trigger not.",
          "noUnresolvedAnomalies": "No unsettled oddities."
        },
        "lifecycleRemovedTitle": "Removed RF sensors",
        "lifecycleRemovedBody": "RF Bridge keepeth these records, that they may be safely restored. Restored watchmen stay disabled.",
        "lifecycleSuppressedTitle": "Suppressed RF signatures",
        "lifecycleSuppressedBody": "Forget a hushed signature, that the same RF device may be paired anew."
      },
      "pairing": {
        "control": "Pairing control",
        "controlDescription": "Open a pairing window and watch its present state.",
        "profile": {
          "title": "What are you pairing?",
          "auto": {
            "label": "Auto / Smart detection",
            "description": "RUBISE studieth the RF stirrings and chooseth the best watchman model of itself. This is the default and serveth most well."
          },
          "doorContact": {
            "label": "Door / Contact sensor",
            "description": "Use for open/closed watchmen, as doors, windows, gates, drawers, or contacts. RUBISE shall require proof of both states ere it saveth it as a trusted door watchman."
          },
          "pirMotion": {
            "label": "PIR / Motion sensor",
            "description": "Use for motion watchmen. RUBISE looketh for repeated motion stirrings with no lasting open/closed states."
          },
          "remoteOther": {
            "label": "Remote / Button / Other",
            "description": "Use for remotes, panic buttons, doorbells, single-shot watchmen, or unknown RF devices. RUBISE shall not treat this as a door/contact watchman unless thou judge it so anon."
          }
        },
        "instructions": {
          "auto": "Use the present pairing logic. Best when thou art unsure, or the watchman hath strange RF ways.",
          "doorContact": "For door/contact watchmen, perform 3 full open/close rounds during pairing. Wait 2 to 3 seconds between each motion, that RUBISE may clearly part the states.\n\nExample:\nOpen -> wait 2-3s -> Close -> wait 2-3s -> Open -> wait 2-3s -> Close -> wait 2-3s -> Open -> wait 2-3s -> Close\n\nDo not pair a door watchman with but one motion. RUBISE needeth both states to use it safely as a door/contact watchman.",
          "pirMotion": "Trigger the motion watchman several times during pairing. Wait some seconds between if it hath a cooldown.",
          "remoteOther": "Use this for remotes, buttons, doorbells, panic buttons, or RF devices that show no lasting open/closed state."
        },
        "window": "Pairing window",
        "windowHelp": "The custom is {{defaultSeconds}}s. Thou mayst choose a window for each session between {{minSeconds}}s and {{maxSeconds}}s.",
        "finalizing": "Finalizing - accepting late bursts for {{seconds}}s",
        "active": "Pairing active - {{remaining}}s remaining of a {{window}}s window",
        "notRunYet": "No pairing hath yet been played.",
        "manualAdd": "Manual add sensor",
        "manualAddDescription": "A deeper fallback to add a watchman outright from known codes.",
        "optionalDisplayName": "Optional display name",
        "typeOverride": "Type override",
        "unknownUnset": "Unknown / unset",
        "signatureCodes": "Signature codes",
        "signaturePlaceholder": "One code per line, or comma-separated",
        "signatureHelp": "Add the owned signature codes only. The sensor ID is made of itself.",
        "result": "Pairing result",
        "resultDescription": "The latest pairing's end and the code groups it owneth.",
        "diagnostics": "Pairing diagnostics",
        "diagnosticsDescription": "The choosing of the winner and the pairing profile summed.",
        "summaryMode": "Mode",
        "summaryWinnerReject": "Winner / reject",
        "summaryCoverage": "Coverage",
        "summaryMargin": "Margin",
        "stateAnchorPrimaryCodes": "State anchor primary codes",
        "familyAuxiliaryCodes": "Family auxiliary codes",
        "companionOnlyCodes": "Companion-only codes",
        "rawPairingProfile": "Raw pairing profile",
        "lastCreated": "Last pairing created {{sensor}}",
        "lastPendingConfirmation": "The last pairing awaiteth thy confirmation: {{reason}}",
        "lastNeedsReview": "The last pairing craveth review: {{reason}}",
        "lastDuplicate": "The last pairing matched a watchman already known.",
        "lastFailed": "Last pairing failed: {{reason}}",
        "pairedWithAuxiliary": "Paired with auxiliary codes",
        "pairedAsDoorFamilySensor": "Paired as door-family sensor",
        "pairedAsSimpleSensor": "Paired as simple sensor",
        "matchedExistingSensor": "Matched existing sensor {{sensor}}",
        "failedGeneric": "Pairing hath failed.",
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
          "autoMode": "Auto mode kept the former pairing manner.",
          "guidedConfirmRequired": "Ponder the found RF watchman ere thou savest it.",
          "doorTwoStateConfirmed": "Door/contact pairing found trusted proof for both states.",
          "pirStatelessTriggerConfirmed": "Motion-style pairing found sure trigger proof.",
          "remoteStatelessTriggerConfirmed": "Remote/button pairing found sure trigger proof.",
          "doorMissingSecondState": "Door pairing is unfinished. RUBISE found but one sure door state, so it was not saved as a trusted door/contact watchman.",
          "doorSemanticMappingAmbiguous": "The door state mapping is doubtful. Confirm the open and shut sides ere thou trust it as a door/contact watchman.",
          "doorSecondSideOnlyAnomaly": "The second door side appeared only as oddity or non-triggering proof.",
          "doorNoTriggerAnchor": "Door pairing found no trigger-capable anchor code.",
          "pirLooksTwoState": "This seemeth more a door/contact watchman than a PIR motion watchman.",
          "pirNoReliableTrigger": "PIR pairing found no sure trigger code.",
          "remoteLooksTwoState": "This seemeth more a door/contact watchman than a remote/button device.",
          "ownerConflict": "Pairing found codes that seem owned by another watchman.",
          "duplicateSensor": "Pairing matched a watchman that liveth already.",
          "notEnoughEvidence": "Pairing gathered not enough sure RF proof."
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
        "description": "Open a brief learning window and trigger one RF watchman.",
        "disabled": "Pairing is not to be had whilst RF Bridge is disabled.",
        "status": {
          "idle": "Idle",
          "listening": "Listening",
          "success": "Success",
          "failed": "Failed",
          "duplicate": "Duplicate"
        },
        "sharedCodesWarning": "Also used by another watchman: {{codes}}. These codes never trigger this one.",
        "openSettings": "Open the RF settings",
        "signalsHeard": "Signals heard: {{count}}",
        "failure": {
          "noSignal": "RUBISE heard no signal. See that the RF module is online, bring the watchman nearer and try again.",
          "tooFew": "RUBISE heard too few clear signals. Rouse the watchman 3 or 4 times, a few seconds apart, and try again."
        },
        "doorNow": {
          "question": "Is the door open or closed at this moment?",
          "help": "This telleth RUBISE which signal meaneth open, that closing the door may never seem an opening.",
          "notSure": "I know not",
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
        "description": "Appoint the integrated RF intake, External Compatibility Event sending, pairing windows, and kept diagnostic room.",
        "runtime": {
          "title": "Runtime and external integrations",
          "description": "Govern the integrated intake, External Compatibility Event sending, and optional Home Assistant entities."
        },
        "pairing": {
          "title": "Pairing and retention",
          "description": "Tune the learning window, the late-burst safety span, and the diagnostic burst room."
        },
        "status": {
          "title": "Runtime status",
          "description": "A reading-only view of the integrated runtime, External Compatibility Event sending, paired watchmen, and kept bursts."
        },
        "exposeBinarySensors": {
          "label": "Expose RF Bridge binary sensors",
          "description": "Make Home Assistant binary_sensor entities for integrated RF Bridge watchmen. Turn this off if thou wouldst have RUBISE tend RF watchmen within alone.",
          "warningDuplicateAvoidance": "RF Bridge watchmen are tended in the RF Bridge tab either way. Disable showing them to shun doubled Home Assistant binary_sensor rows."
        }
      },
      "disabled": {
        "title": "RF Bridge is disabled",
        "description": "Saved RF watchmen and diagnostics abide. Pairing and living intake need the integrated RF Bridge runtime enabled."
      },
      "errors": {
        "codeOwnedByOtherSensor": "One of these RF codes belongeth to another watchman, so it was not saved. Open that watchman, or pair anew."
      }
    },
    "esphome": {
      "title": "ESPHome Manager",
      "yamlBuilder": "YAML Builder",
      "builder": {
        "cancel": "Stay Thy Hand",
        "edit": "Edit",
        "duplicate": "Duplicate",
        "validate": "Validate",
        "generate": "Generate",
        "delete": "Delete",
        "deleteConfirm": "Shalt thou strike {{name}} from the scroll?",
        "moduleDeleted": "Module deleted.",
        "configureRc522": "Configure RC522",
        "save": "Seal It",
        "saving": "Saving…",
        "addModule": "Add module/device",
        "editModule": "Edit ESPHome Module",
        "addModuleHeading": "Add ESPHome Module",
        "moduleType": "Module type",
        "moduleTypeHelp": "Choose the hardware part. Relay, State Checker, Alarm Panel, and Credential Reader share one builder passage, yet show only fitting controls.",
        "moduleLabel": "Module label",
        "moduleLabelHelp": "The builder's saved name in this panel; it seedeth also the friendly name, slug, and secret-name customs.",
        "scaffoldOnly": "YAML generation is scaffold-only for this type in v1.",
        "intro": "Raise Home Alarm hardware YAML from saved module definitions. Relay, State Checker, Alarm Panel, and Credential Reader share this builder's passage.",
        "toolbarHint": "This builder proveth the settings and the wrought form, but compileth not ESPHome within Home Assistant.",
        "empty": "No hardware modules yet. Add a Relay, State Checker, Alarm Panel, or Credential Reader module to make the first ESPHome YAML.",
        "currentGenerator": "Current generator",
        "scaffold": "Scaffold",
        "notValidated": "Not validated",
        "definitionValid": "Definition valid",
        "definitionValidWarnings": "Definition valid with warnings",
        "needsConfiguration": "Needs configuration",
        "validationPassed": "The definition is proven. ESPHome CLI proving and compiling are apart.",
        "validationBlocked": "Definition proving barred the making.",
        "validationWarnings": "The definition is proven, with warnings. ESPHome CLI proving and compiling are apart.",
        "noYamlUntilValid": "No YAML is shown till proving passeth. ESPHome compiling still befalleth without Home Assistant.",
        "generatedSecrets": "Generated secrets.yaml",
        "generatedSecretsHelp": "This file holdeth the plain values for the secret names the main YAML calleth. Put these in ESPHome's secrets.yaml, or merge them into one that liveth.",
        "copySecrets": "Copy secrets.yaml",
        "downloadSecrets": "Download secrets.yaml",
        "copied": "Copied!",
        "wiringPreview": "Wiring preview",
        "close": "Draw the Curtain",
        "expandedHint": "A wider view of the present wiring preview.",
        "zoomTip": "Counsel: browser zoom or pinch zoom serveth well here to study close routing.",
        "guidelineTitle": "Generated YAML is a starting point",
        "guidelineNotice": "It worketh as wrought, yet take it as a guide and fit it to thine own hardware and needs. The true worth lieth in ESPHome Manager's protocols: it findeth any ESPHome device that keepeth the node prefix and its role's service names and fields, keepeth it in step with the alarm, proveth its connection, and passeth its commands through RUBISE's common security proofs. Help listeth every service."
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
            "body": "Paste one YAML and flash once. ESPHome fetcheth RUBISE's own fingerprint component from an unchanging release. Once joined, RUBISE appointeth and proveth a random module password and address.",
            "risk": "The first compile needeth access to GitHub. The release is pinned and changeth only when thou dost choose a newer version."
          },
          "native": {
            "title": "Native ESPHome two-flash protection",
            "body": "Useth stock ESPHome. Stage 1 changeth the module password; Stage 2 joineth anew with that same password and removeth the password-change order.",
            "risk": "Both flashes are required. Losing the wrought password or skipping Stage 2 may leave the module beyond reach."
          },
          "local": {
            "title": "Enhanced protection from a local component copy",
            "body": "Useth the same stronger component with no online compile need, after thou hast copied the five component files by hand into ESPHome's components folder.",
            "risk": "Thou must keep the local copy whole and renew it by hand when choosing a newer component protocol."
          },
          "unprotected": {
            "title": "Unprotected native compatibility mode",
            "body": "Useth common slot-based fingerprint working, with one flash and no outer component.",
            "risk": "That it speaketh proveth not the first true module. A fitting replacement with like enrolled slots may be accepted."
          }
        },
        "localIntro": "Copy the component-only release, or copy",
        "localTo": "to",
        "localFiles": "The destination must contain exactly:",
        "nativeWarning": "Finish Stage 1 ere Stage 2. Both wrought files share one password. Keep it safe; RUBISE never printeth it in diagnostics.",
        "output": {
          "title": "Generated YAML",
          "stageOneTitle": "Stage 1: rotate the module password",
          "stageOneHelp": "Flash this file first. It joineth with the present or factory password and writeth the new one.",
          "copyStageOne": "Copy Stage 1 YAML",
          "downloadStageOne": "Download Stage 1",
          "stageOneAck": "I flashed Stage 1 with success and have kept the wrought password at hand.",
          "stageTwoTitle": "Stage 2: reconnect with the new password",
          "stageTwoHelp": "Flash this file second. It useth the same new password and attempteth no second turning.",
          "copyStageTwo": "Copy Stage 2 YAML",
          "downloadStageTwo": "Download Stage 2",
          "stageTwoLocked": "Confirm Stage 1 is done to reveal and enable Stage 2.",
          "copied": "Copied",
          "savedApiKey": "Saved API encryption key for this YAML",
          "savedApiKeyHelp": "This key is kept with this builder module and used anew when this YAML is made again.",
          "copyKey": "Copy key",
          "copyYaml": "Copy YAML",
          "download": "Download"
        }
      },
      "gpioPlanner": {
        "resolve": "Resolve conflicts / Reapply recommendations",
        "planning": "Planning…",
        "applied": "A GPIO plan free of quarrel was applied.",
        "insufficient": "The chosen modules need more GPIOs; ponder the reported assignments.",
        "capacity": "No safe GPIO remaineth for {roles}. Disable a module, shrink the keypad, or appoint a greater board below.",
        "risky": "Risky pins: {details}.",
        "unverified": "Unverified board pins: {details}.",
        "extendedTitle": "I employ a board with more GPIOs",
        "extendedHelp": "Permitteth hand entry of GPIO0–GPIO99 beyond the chosen classic ESP32 profile. It permitteth no doubled non-bus wiring nor assignments known unsound.",
        "auto": "Auto-selected",
        "custom": "Custom assignment",
        "shared": "{source}; shared {bus} bus line.",
        "displayEnable": "Enable display",
        "displayHelp": "Still this for button-only, credential-only, or headless panels.",
        "ledEnable": "Enable status LEDs",
        "ledHelp": "Disable this when the panel hath no single or RGB status lamp.",
        "addButton": "Add physical button",
        "buttonLimit": "Up to eight buttons. Each completed hold performeth but one duration deed when released.",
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
        "description": "The RC522 needeth a whole SPI bus. Clock, MOSI, and MISO come from the chosen board profile of custom.",
        "spi": {
          "title": "RC522 SPI bus",
          "useBoardDefaults": "Use recommended SPI pins for this board",
          "resolved": "Resolved from the selected board: Clock {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "This custom board hath no known SPI defaults. Turn off board defaults and choose all three SPI pins.",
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
          "resetHelp": "At thy choice. IRQ is commonly left unjoined."
        },
        "powerWarning": "Feed the RC522 from 3.3 V alone. Joining it to 5 V may harm the reader."
      },
      "devices": "Managed devices",
      "managedDevices": "Managed ESPHome Devices",
      "discoveryResults": "Discovery Results",
      "relay": "Relay",
      "stateChecker": "State Checker",
      "alarmPanel": "Alarm Panel",
      "manager": {
        "intro": "Add ESPHome devices already joined to Home Assistant, appoint their RUBISE Home Alarm part, and look upon the role's services made for them.",
        "discoveryHint": "Discovery is by thy choice. Found devices are never tended till thou add them.",
        "discovering": "Discovering...",
        "discover": "Discover ESPHome",
        "reloadBridge": "Reload bridge",
        "addManually": "Add manually",
        "noManagedDevices": "No tended ESPHome devices yet. Use discovery or add one by hand.",
        "discoveryIntro": "ESPHome devices are found from Home Assistant's device and entity registries. Role guessing is wary; ponder or overrule it ere thou savest.",
        "noDiscoveryResults": "No ESPHome devices were found. Thou mayst yet add one by hand with its ESPHome node or service prefix.",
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
          "copyFailed": "Could not copy unto the clipboard.",
          "serviceCount": "{{incoming}} incoming · {{outgoing}} outgoing",
          "entitySummary": "{{count}} linked Home Assistant entities",
          "noEntities": "No Home Assistant entities are joined.",
          "outgoingServices": "Home Assistant to ESPHome",
          "incomingServices": "ESPHome to Home Alarm",
          "noOutgoingServices": "No outgoing services for this part.",
          "noIncomingServices": "No incoming services for this part.",
          "noFingerprint": "This reader doth not proclaim a fingerprint power.",
          "noReaderDiagnostics": "No reader diagnostics are to be had for this device role.",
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
          "transportHealthySyncUnavailable": "Transport is hale, yet state synchronization is not to be had.",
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
            "unavailable": "No joined entity is presently to be had.",
            "disabled": "The device is stilled in RUBISE.",
            "online": "Connected to Home Assistant.",
            "waiting": "Awaiting a joined entity's state."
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
            "rediscoveryAllowed": "Rediscovery of itself is permitted anew.",
            "purged": "Managed ESPHome device purged.",
            "reloaded": "ESPHome bridge reloaded.",
            "discoveryFound": "Discovery found {{count}} ESPHome device candidates.",
            "partialFailure": "The settings are saved, but a following task yet waiteth or hath failed. Ponder device status and try again.",
            "operationFailed": "The ESPHome Manager task was not finished. Refresh device status ere thou try anew."
          },
          "form": {
            "roleRequired": "Choose a tended device role ere sealing.",
            "suggestedRole": "Suggested role: {{role}}.",
            "deviceLabel": "Device label",
            "deviceLabelHelp": "A friendly name shown in Home Alarm only.",
            "role": "Role",
            "chooseRole": "Choose role",
            "credentialReader": "Credential Reader",
            "roleHelp": "Governeth the incoming and outgoing service profile wrought.",
            "node": "ESPHome node / service prefix",
            "nodeHelp": "Used to build service names such as node_alarm_state_update.",
            "haDeviceId": "HA device id",
            "haDeviceIdHelp": "A registry device id, if thou wilt. Discovery filleth this of itself when it may.",
            "builderModule": "Linked YAML builder module",
            "noBuilderLink": "No builder link",
            "builderModuleHelp": "A tie of kinship only. Builder YAML and living device tending stay apart.",
            "entityIds": "Linked entity ids",
            "entityIdsHelp": "Comma-parted entities for context and future guessing of powers, if thou wilt.",
            "bridgeBehavior": "Bridge behavior",
            "bridgeBehaviorHelp": "Incoming ESPHome arm and disarm services take the common Home Assistant alarm road with the given code or PIN. They never pass by PIN nor lockout proofs."
          },
          "confirm": {
            "remove": "Strike {{name}} from ESPHome Manager? Its RUBISE services and derived credential authority shall be revoked, yet history is kept and the device may be restored disabled.",
            "restore": "Restore {{name}}?",
            "rediscovery": "Allow rediscovery of {{name}}?"
          },
          "purge": {
            "title": "Purge {{name}}",
            "warning": "Strike this ESPHome setting for ever. This incarnation's fingerprint credentials are revoked forthwith. Hardware cleansing runneth now if it may, and waiteth for that very retired device when it is offline.",
            "deleteAll": "Delete all fingerprint templates",
            "resetSecurity": "Reset module security",
            "keepSecurityHelp": "Without this reset the module remaineth locked. RUBISE keepeth its password, that the module may be added again.",
            "deleteSlot": "Delete one template slot"
          },
          "sections": {
            "removed": "Removed devices",
            "suppressed": "Suppressed discoveries"
          },
          "sectionHelp": {
            "discovered": "Candidates found in Home Assistant.",
            "removed": "Barred from discovery.",
            "suppressed": "Rediscovery of itself is barred."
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
            "conflictHelp": "RUBISE shall not tie it anew of itself. First resolve the quarrelling ESPHome entry in Home Assistant."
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
          "help": "ESPHome Manager tendeth firmware and the module's bodily security. Credential Manager tendeth user bindings and enrolment.",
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
          "statusRefreshFailed": "Fingerprint readiness could not be refreshed anew.",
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
            "firmwareUpdateRequired": "The firmware of this device is too old for this version of RUBISE, and naught it sendeth doth arrive.",
            "applicationError": "The Native API round trip works, but the integrated RF route is unavailable."
          },
          "actions": {
            "openBuilder": "Open relay firmware builder",
            "regenerateV3": "Make new firmware"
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
        "advancedPathBoardsNotListed": "A deeper road for boards not listed above. Write the exact ESPHome board id.",
        "alarmPanelWiringGuide": "Alarm Panel wiring guide",
        "alarmPanelWiringPreview": "Alarm Panel wiring preview",
        "allListedLevelsEmittedExactly": "All listed levels are sent forth just as chosen. NONE stilleth firmware logs; DEBUG, VERBOSE, and VERY_VERBOSE also enable serial UART logging at 115200 baud.",
        "allowedControlledBenchSetupBut": "Permitted for a guarded bench, yet strongly discouraged, for any nigh may join the fallback AP whilst it liveth.",
        "allowedControlledBenchSetupBut2": "Permitted for a guarded bench, yet strongly discouraged.",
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
        "backendStillValidatesEveryCommand": "The backend yet proveth every command; this governeth only when the hardware panel asketh locally.",
        "backlightGpio": "Backlight GPIO",
        "base64Hint": "ESPHome expects a base64 value generated from 32 random bytes.",
        "beepDuringArmingCountdown": "Beep during arming countdown",
        "beepDuringTrigger": "Beep during trigger",
        "beepSensorEvents": "Beep on sensor events",
        "beepStateChanges": "Beep on state changes",
        "bindEachLed": "Bind each LED output to a tended watchman from RUBISE. This replaceth the old hard-writ {{first}}, {{second}}, and like naming.",
        "blueLed": "Blue LED",
        "boardIdHint": "Choose the ESPHome board id separately from the framework. Relay defaults to ESP-IDF; Alarm Panel, Credential Reader, and State Checker default to Arduino.",
        "boardPreset": "Board preset",
        "boardSpiDefaults": "Use board SPI defaults",
        "builderGeneratesEsphomeMatrixKeypad": "The builder maketh ESPHome matrix_keypad with key_collector. If a press of 2 readeth as 4, or A readeth as *, thy row and column wiring is crossed.",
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
        "commonAnodeShownFourthLed": "Common anode is shown as the fourth LED pin only. Power and common wiring is purposely not drawn.",
        "commonCathodeShownFourthLed": "Common cathode is shown as the fourth LED pin only. Ground and common wiring is purposely not drawn.",
        "compactDashboardLayoutEnabledLarger": "Compact dashboard layout is enabled for larger sensor sets.",
        "connectPn532Sck": "Connect to PN532 SCK.",
        "connectorOrder": "Connector order",
        "connectorOrderCurrently": "Connector order is currently {{order}}.",
        "connectorOrderPreviewNote": "Connector order: {{order}} · Preview uses the current GPIO selections from the builder.",
        "connectorShort": "Connector: {{order}}",
        "controlsSmallClockShownGenerated": "Controls the small clock shown on generated alarm-panel displays.",
        "copied": "Copied!",
        "copy": "Copy",
        "copyFailedSelectTextCopy": "Copy hath failed. Select the text and copy it by hand.",
        "credentialOutput": "Credential output",
        "credentials": "Credentials",
        "currentlyDisabled": "currently disabled",
        "customBoardHasNoKnown": "This custom board hath no known SPI defaults. Choose all three bus pins.",
        "customSpiStored": "Custom SPI bus pins are stored in this panel definition.",
        "dedicatedPn532ChipSelectPin": "Dedicated PN532 chip-select pin.",
        "defaultBackendBehaviorRequiresPin": "By default the backend asketh a PIN to disarm, unless RUBISE be set otherwise.",
        "defaultOneBeepPerSecond": "By default one beep each second whilst the panel awaiteth or armeth.",
        "defaultPathLowCurrentActive": "Default path for low-current active buzzers that can be switched directly from a 3.3V GPIO.",
        "definitionValidationFoundIssues": "Definition validation found issues.",
        "definitionValidationPassed": "Definition validation passed.",
        "deviceSlug": "Device slug",
        "disabled": "disabled",
        "disabledBecauseSetupApOpen": "Stilled, for the setup AP standeth open.",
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
        "enablesDetailedFingerprintComponentMessages": "Enableth full fingerprint component messages when the Logger level is DEBUG or wordier. The chosen Logger level yet ruleth, and GPIO1/GPIO3 stay reserved when the reader useth them.",
        "encryptedApiKeyEsphome2026": "Encrypted with the API key (ESPHome 2026.9 or newer)",
        "esp32ControllerOutputPn532Mosi": "ESP32 controller output to PN532 MOSI.",
        "espIdfDefaultRelayBuilds": "ESP-IDF is the default for Relay builds.",
        "espIdfDefaultsCanVery": "ESP-IDF defaults may be too brief for frail OLED wiring. Use 10ms or 13ms when the display NACKs or faileth by fits.",
        "esphomeApiEncryptionExpectsBase64": "ESPHome API encryption expects base64 generated from exactly 32 random bytes.",
        "esphomeDefault50khz": "ESPHome default (50kHz)",
        "esphomeDeviceBuilderOlderThan": "Use only when thy ESPHome Device Builder is older than 2026.9, which knoweth not OTA encryption. The password proveth updates, yet the firmware is sent unsealed, and ESPHome 2026.9+ warneth that it wasteth flash and RAM. A device already running sealed firmware needeth one install from a 2026.9+ builder in this mode (or a USB flash) ere an older builder may update it.",
        "esphomeFrameworkDefault": "ESPHome/framework default",
        "esphomeManagerCompatibility": "ESPHome Manager compatibility",
        "esphomeNodeNameHaService": "ESPHome node name. HA service prefix will use underscores for dashes.",
        "esphomeNodeNameKeepLowercase": "ESPHome node name. Keep it lowercase with dashes.",
        "esphomeNodeNameLowercaseLetters": "ESPHome node name. Use lowercase letters, numbers, and dashes.",
        "esphomeReportsDisplayCommunicationFailed": "If ESPHome telleth display communication failed, begin with default or 50kHz, confirm the address in the I2C scan log, then see to SDA/SCL wiring and pullups.",
        "esphomeSecretsYamlReferences": "Use ESPHome secrets.yaml references",
        "expandPreview": "Expand preview",
        "expandTimingLedBehaviorControls": "Unfold for timing and LED manner controls. They hide of custom, that the common wiring road stay clean.",
        "expandedViewDisplayBusPer": "Expanded view for the display bus and per-sensor LED outputs.",
        "expandedViewEsp32RelayBoard": "Expanded view for the ESP32 relay board and RF receiver wiring path.",
        "expandedViewKeypadDisplayLeds": "Expanded view for keypad, display, LEDs, buzzer, and optional module routing.",
        "fingerprintReader": "Fingerprint Reader",
        "fingerprintSensing": "Fingerprint sensing",
        "fingerprintStartupDiagnostics": "Fingerprint startup diagnostics",
        "fingerprintUartBaudRate": "Fingerprint UART baud rate",
        "fingerprintWorkflow": "Fingerprint {{action}} workflow opened. Review the generated firmware before flashing.",
        "fingerprintWorkflowStage": "Fingerprint {{action}} workflow opened for stage {{stage}}. Review, download, and flash the highlighted firmware stage.",
        "firmwareUpdatesApiEncryptionKey": "Firmware updates use the API encryption key, so the upload is sealed and no separate OTA password is needed. Needeth ESPHome Device Builder 2026.9 or newer. If the device yet runneth firmware built with ESPHome older than 2026.9, the builder will not send it a sealed update: install once in legacy mode from a 2026.9+ builder, then turn back.",
        "firstKeypadWiresInterpretedColumns": "The first keypad wires are read as columns, and the rest as rows.",
        "firstKeypadWiresInterpretedRows": "The first keypad wires are read as rows, and the rest as columns.",
        "followRubiseBackendPolicy": "Follow RUBISE backend policy",
        "framework": "Framework",
        "friendlyDeviceName": "Friendly device name",
        "future": "future",
        "generatedPanelServicesMatchAlarm": "The wrought panel services suit the alarm_panel role: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, living command_policy_update, and outgoing arm/disarm/keypad_intent calls. Alarm panels use Home Assistant ESPHome API services, not MQTT.",
        "generatedServicesMatchCredentialReader": "The wrought services suit the credential_reader role: canonical credential_scan intake with matched reader answers, enrolment, identification, and status services. This device never showeth arm or disarm controls and never judgeth credentials locally.",
        "generationBlockedValidation": "Generation blocked by validation.",
        "genericSensorType": "generic",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 is the counselled default for common ESP32 relay builds. Pins above GPIO39 are shown for planning, yet proving barreth them for ESP32.",
        "gpioAssignments": "GPIO assignments",
        "gpioNumber": "GPIO number",
        "greenLed": "Green LED",
        "ground3v3OtherCommonReturn": "Ground, 3V3, and other common returns are purposely left out, that the routing be readable.",
        "groundReturnShownPinoutRouted": "Ground and return are shown as pinout only. The drawn preview showeth the signal road alone.",
        "howLongDisplayStaysAwake": "How long the display waketh after a state change or rejoining.",
        "howLongEachSensorLed": "How long each watchman LED stayeth lit after a stirring.",
        "howLongPairingSuccessDuplicate": "How long pairing tidings of success, duplicate, or failure stay seen.",
        "howLongSensorActivityStays": "How long watchman stirrings stay upon the display.",
        "howLongStartupScreenStays": "How long the startup scene stayeth after boot.",
        "howLongStartupStatusLed": "How long the startup status and LED self-proof play after boot.",
        "howManyPerSensorLeds": "How many per-sensor LEDs this dashboard should drive.",
        "i2cAddress": "I2C address",
        "i2cBusSpeed": "I2C bus speed",
        "i2cDisplayHeader": "I2C display header",
        "i2cTimeout": "I2C timeout",
        "inputFeedbackWakeDuration": "Input feedback wake duration",
        "integratedHomeAlarmRfBridge": "Integrated RUBISE RF Bridge",
        "keep0DoNotWant": "Keep this at 0 if thou wouldst not have heartbeat traffic wake the panel display.",
        "keypad": "Keypad",
        "keypadConnectorStatus": "Keypad connector order set to {{order}}. Effective rows: {{rows}}. Effective columns: {{columns}}.",
        "keypadDisabled": "Keypad disabled",
        "keypadRecommendedDefaults": "Counselled defaults: A = Arm Home, B = Arm Away, C = Clear Input, D = Disarm. Key # may confirm Disarm, and key * may clear the entered PIN.",
        "keypadSize": "Keypad size",
        "keypadTransposedHint": "If keypad presses seem crossed, turn the connector order toggle above rather than rewriting every pin by hand.",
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
        "lowCurrent33vActive": "Low-current 3.3V active buzzers may oft be driven straight from an ESP32 GPIO, yet prove the draw first.",
        "lowerValuesMakeKeypadPresses": "Lower values make keypad presses show swifter, at the cost of more redraws.",
        "lowerValuesRedrawOledMore": "Lower values redraw the OLED oftener and show changes swifter.",
        "managedSensor": "Managed sensor",
        "managedSensorLabelsComeHome": "Tended watchman labels come from RUBISE. Power and ground are left out, that the routing be readable.",
        "managedSensorLedMap": "Managed sensor LED map",
        "manualBoardId": "Manual board id",
        "mapsOneGpioOutputOne": "Maps one GPIO output to one managed sensor activity indicator.",
        "matrixColumns": "Columns: {{pins}}",
        "matrixRows": "Rows: {{pins}}",
        "milliseconds": "Milliseconds",
        "moduleDuplicated": "Module duplicated.",
        "moduleSaved": "Module saved.",
        "mostGrowCompatibleReaders57600": "Most Grow-compatible readers use 57600. Change this only when the reader documentation specifies another rate.",
        "mostSmallOleds0x3cTry": "Most small OLEDs use 0x3C; try 0x3D if the panel answereth not.",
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
        "n5vActiveBuzzersShouldDriven": "5V active buzzers ought to be driven through a transistor or driver stage, not straight from the ESP32 pin.",
        "noBoardSelected": "No board selected",
        "noManagedSensorsAvailableYet": "No tended watchmen are to be had yet. Add them first in Sensors or Devices, then return and appoint them to LED slots here.",
        "noOutgoingServices": "no outgoing services",
        "noTagGeneric": "No tag / generic",
        "none": "none",
        "normalizedEsphome": "normalized in ESPHome",
        "notUsed": "Not used",
        "offDefaultBecauseStateChanges": "Off of custom, for state changes are commonly seen upon the screen already.",
        "offDefaultKeepNormalActivity": "Off of custom, to keep common doings quiet.",
        "oledDisplay": "OLED display",
        "oneTwoThreeChannelsDepending": "Use one, two, or three channels, as many as the LED colours thou hast truly wired.",
        "openSectionTuneDisplayWording": "Unfold this to tune the display's words for startup, watchman events, alarm overlays, and pairing.",
        "openSectionTuneTextPrinted": "Unfold this to tune the words upon the panel screen. Each group below governeth a different scene of the panel's life.",
        "openSetupApWithoutPassword": "Open setup AP without password",
        "optionalBacklightControlTftPresets": "Optional backlight control for TFT presets.",
        "optionalConnectReaderPinExplicitly": "If thou wilt. Connect only to a reader pin plainly marked WAKEUP, TOUCH, or finger-detect; else leave empty.",
        "optionalModules": "Optional modules",
        "optionalOledsRequiredSomeTft": "Optional for OLEDs; required by some TFT presets.",
        "optionalResetLineDisplaysExpose": "Optional reset line for displays that expose it.",
        "optionalTftBacklightControl": "Optional TFT backlight control.",
        "otaPasswordValue": "OTA password value",
        "otaSecretName": "OTA secret name",
        "otaUpdateSecurity": "OTA update security",
        "outputStaysConfiguredHoldTime": "This output stayeth on for the appointed hold when the bound watchman telleth of stirring.",
        "pairingResultWakeDuration": "Pairing result wake duration",
        "pathDesignedActiveBuzzersBuilt": "This road is made for active buzzers with their own oscillator. The ESP32 but turneth the buzzer on and off to make alarm beeps.",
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
        "presetsLimitedVerifiedEsphomeDriver": "Presets are held to proven ESPHome driver and bus pairings, not broad market names.",
        "previewShowsCurrentDisplayBus": "The preview showeth the present display bus wiring and the LED slot map bound to RUBISE's tended watchmen.",
        "previewShowsPhysicalReceiverWiring": "The preview showeth only the receiver's bodily wiring.",
        "quickVisualCheckBeforeSaving": "A swift look ere thou save or flash. It showeth the present pin plan, connector order, and optional modules.",
        "rc522GndGround": "RC522 GND -> Ground",
        "rc522ResetNotConnected": "RC522 RESET -> Not connected",
        "rc522Vcc3v3": "RC522 VCC -> 3V3 only",
        "readsIso14443NfcTags": "Readeth ISO 14443-A NFC tags and sendeth every UID to the RUBISE Credential Manager.",
        "recommendedAlternativeRc522Rc522Pn532": "A counselled stead for RC522. RC522 and PN532 may not both serve one panel definition.",
        "recommendedDefaultGpio4DataCommon": "Counselled default: use GPIO4 for DATA on common ESP32 relay builds. The preview followeth the builder's present choice.",
        "recommendedGpios": "Use recommended GPIOs",
        "recommendedGpiosMirrorKnownGood": "The counselled GPIOs mirror the proven old controller's lay. Fit them if thy wiring differ.",
        "recommendedGpiosPreselectedWorkingBaseline": "The counselled GPIOs stand chosen for a working start. Change any to match thy wiring.",
        "recommendedHomeAssistantAllowsAction": "Counselled. When Home Assistant permitteth a deed without a PIN, require one press of # ere sending, to shun an idle waking.",
        "redLed": "Red LED",
        "relayConnectionCaption": "The preview showeth only the receiver's bodily tie: DATA -> {{pin}}, with 3V3 and GND.",
        "relayManagerCompat": "Wrought relay bursts go through {{burst}}, the node announceth itself with {{ping}}, and the relay offereth {{outgoing}} for manager-driven sync. Present relay role profile: incoming {{incoming}}.",
        "relayV3SendsRawRf": "Relay sendeth raw RF bursts by the tended integrated RF Bridge road.",
        "relayV3WorkflowOpenedRegenerate": "The device's file lieth open. Make it anew, ponder it, and flash the device thyself.",
        "relayWiringGuide": "Relay wiring guide",
        "relayWiringPreview": "Relay wiring preview",
        "requireConfirmationPinFreeActions": "Require confirmation for deeds done without PIN",
        "resolvedSpiBus": "Resolved SPI bus: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "RF burst received",
        "rfBurstTarget": "RF burst target",
        "rfReceiverGpio": "RF receiver GPIO",
        "routingLegend": "Routing legend",
        "rowsFirst": "rows first",
        "rowsFirst2": "Rows first",
        "rubisePanelSetting": "Use RUBISE panel setting",
        "saveBeforeGenerating": "Save the module ere making YAML, that the crossed mapping be the one carried forth.",
        "savedModuleUsedOptionalSecrets": "Saved with this module and used in the optional secrets.yaml preview.",
        "savedModuleWrittenDirectlyMain": "Saved with this module and writ straight into the main YAML.",
        "screenText": "On-screen text",
        "seconds": "Seconds",
        "secretsModeExplainer": "secrets.yaml mode keepeth the main device YAML clean and nameth things stored in ESPHome's secrets.yaml. Plain mode writeth the true key and password straight into the wrought YAML.",
        "secretsModeKeepsMainYaml": "Secrets mode keepeth the main YAML clean and may make a matching secrets.yaml preview. Plain mode writeth tender values straight into the device YAML.",
        "secretsYamlKeyFallbackProvisioning": "The secrets.yaml key for the fallback access point's password. ESPHome/WPA passwords must be at least 8 characters.",
        "secretsYamlKeyUsedEsphome": "The secrets.yaml key ESPHome useth for API encryption.",
        "secretsYamlKeyUsedLegacy": "The secrets.yaml key used for the old ESPHome OTA password.",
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
        "setPn532BoardSwitchesJumpers": "Set the PN532 board switches or jumpers to SPI mode ere thou give it power. Heed the voltage printed on thy module.",
        "setupApPasswordValue": "Setup AP password value",
        "setupApSecretName": "Setup AP secret name",
        "setupApSecurity": "Setup AP security",
        "shownHomeAssistantUsedSetup": "Shown in Home Assistant and used for the setup AP name.",
        "showsTimeAlarmStateMost": "Showeth the hour, alarm state, and the latest tended watchman stirring.",
        "signalFlow": "Signal flow",
        "singleColumnLayoutShownSmaller": "Single-column layout is shown for smaller sensor sets.",
        "singleLedsShownStandardTwo": "Single LEDs are shown as common two-pin packages. Power and common returns are shown as pinout only and are not routed.",
        "spiDisplayHeader": "SPI display header",
        "startupMessageDuration": "Startup message duration",
        "startupScreenDuration": "Startup screen duration",
        "stateChangeRepeatInterval": "State change repeat interval",
        "stateCheckerCaption": "The State Checker setteth each LED slot to a tended RUBISE watchman, so the device's dashboard beareth thy true sensor manager IDs, not hard-writ names.",
        "stateCheckerReusesVerifiedDisplay": "State Checker borroweth Alarm Panel's proven display presets, yet here only display and output parts are made.",
        "stateCheckerUsesManagedSensor": "The State Checker useth tended watchman IDs from RUBISE. Appoint them in this builder rather than hard-writing sensor_1, sensor_2, and so forth.",
        "stateCheckerWiringGuide": "State Checker wiring guide",
        "stateCheckerWiringPreview": "State Checker wiring preview",
        "stateHeartbeatWakeDuration": "State heartbeat wake duration",
        "stateUpdateWakeDuration": "State update wake duration",
        "stateWakeDuration": "State wake duration",
        "switchBetweenSecondsMillisecondsEditing": "Switch between seconds and milliseconds while editing the display and LED timing values.",
        "taggedBlue": "Tagged blue",
        "taggedGreen": "Tagged green",
        "taggedRed": "Tagged red",
        "theseLabelsFeedStraightGenerated": "These labels go straight into the wrought display lambda, so thou mayst change the panel's words without mending YAML by hand.",
        "theseLabelsFeedStraightGenerated2": "These labels go straight into the wrought State Checker display lambda, so thou mayst shape the dashboard's words without mending YAML by hand.",
        "timingEditorUnits": "Timing editor units",
        "timingValuesStoredMillisecondsCan": "Timing values are kept in milliseconds. Here thou mayst amend them in seconds or raw milliseconds.",
        "timingsOptionalDisplayWordingState": "Timings and optional display words for the State Checker dashboard.",
        "transistorDriverStage5vActive": "Use a transistor or driver stage for 5V active buzzers. The builder keepeth the same GPIO logic, but the hardware road must be buffered.",
        "triggerRepeatInterval": "Trigger repeat interval",
        "triggeredWakeDuration": "Triggered wake duration",
        "uartLinesCrossEsp32Tx": "UART lines cross: ESP32 TX → reader RX, and reader TX → ESP32 RX. Use a common ground and the voltage that very reader model requireth.",
        "unassigned": "Unassigned",
        "upThreeSeparateSingleColor": "Use up to three single-colour LEDs. Tagged red, green, and blue, they play as a parted RGB lamp.",
        "usedGenerateOptionalSecretsYaml": "Used to make the optional secrets.yaml preview. It must be at least 8 characters if written.",
        "usedGenerateOptionalSecretsYaml2": "Used to generate the optional secrets.yaml preview.",
        "usedOledDisplayBus": "Used for the OLED/display bus.",
        "useful3x3KeypadsPanelsDedicated": "Good for 3x3 keypads or panels with their own Home/Away/Disarm buttons.",
        "usesEsphomeFingerprintGrowOver": "Useth ESPHome fingerprint_grow over UART. Enrolment and proof are governed centrally by the Credential Manager.",
        "vcc3v3GndGroundIrq": "VCC: 3V3 only · GND: Ground · IRQ: Not connected",
        "visualGuideDisplayBusSensor": "A picture guide to the display bus and the watchman LED outputs now appointed in the builder.",
        "visualGuideEsp32RelayBoard": "A picture guide to the ESP32 relay board and the RF receiver's wiring road.",
        "wakeDisplayShowState": "Wake display / show state",
        "wiringBoardPins": "Pins upon thy board",
        "wiringBoardPinsHelp": "Count the pins along both edges of thy board and choose the same number here.",
        "wiringBuiltInScreen": "Built into the board, naught to connect.",
        "wiringChoiceCaution": "{{net}}, also used by the ESP32 itself",
        "wiringChoiceSwap": "{{net}}, exchange with {{pin}}",
        "wiringChoosePin": "Choose a pin",
        "wiringClear": "Clear ticks",
        "wiringFit": "Fit to window",
        "wiringFixAll": "Mend all",
        "wiringFixMove": "Move to {{pins}}",
        "wiringFixScreen": "Use these pins",
        "wiringFixUse": "Use {{pins}}",
        "wiringGenericBoard": "RUBISE knoweth not where the pins lie on this board, so it listeth only those in use. Trust the names printed upon it.",
        "wiringIntro": "Point at a wire, a pin or a part to follow it. Tick each connection when thou hast made it.",
        "wiringIssueBoot": "The ESP32 also examineth these pins when it starteth: {{pins}}. If the board will not start with all connected, move one of them to another pin.",
        "wiringIssueBuiltIn": "The screen on this board is wired to fixed pins, so the settings must match: {{pins}}.",
        "wiringIssueConflict": "{{pin}} is used more than once: {{parts}}.",
        "wiringIssueConsole": "The USB connection also useth these pins: {{pins}}. Uploading by USB can fail whilst aught is connected to them.",
        "wiringIssueFlash": "{{pin}} belongeth to the ESP32's own memory and cannot be used.",
        "wiringIssueInputOnly": "{{pin}} can but read signals, so it cannot drive {{parts}}.",
        "wiringIssueMissing": "{{pin}} hath no pin yet.",
        "wiringIssueNoPull": "{{pin}} hath no pull resistor inside the ESP32, so {{parts}} would need one added by hand.",
        "wiringIssueNotOnBoard": "{{pin}} is not among the pins of this board.",
        "wiringIssueOctal": "Boards with extra memory (their module name endeth in R8 or R16) use these pins for it: {{pins}}. Examine thine ere thou connect aught there.",
        "wiringMove": "{{pin}} is on {{net}}. Choose a lit pin to move it. Green pins are free. Orange ones are taken by another wire, which then changeth places, or have a second office on the ESP32.",
        "wiringMoveMissing": "{{pin}} hath no pin yet. Choose one of the lit pins.",
        "wiringMoveNone": "No other pin on this board befitteth {{pin}}.",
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
        "wiringNeedUsb": "USB cable that beareth data too, not only power",
        "wiringNeedWires": "Jumper wires, or a few more",
        "wiringNeeds": "What thou needest",
        "wiringNoFreePin": "No free pin remaineth for this. Turn off a part, or use a board with more pins.",
        "wiringNotConnected": "Not connected",
        "wiringPinCount": "{{count}} pins",
        "wiringPlaceLeft": "Left edge of the board, pin {{hole}} from the antenna end",
        "wiringPlaceLeftInner": "Left side, inner row, pin {{hole}} from the antenna end",
        "wiringPlaceRight": "Right edge of the board, pin {{hole}} from the antenna end",
        "wiringPlaceRightInner": "Right side, inner row, pin {{hole}} from the antenna end",
        "wiringPreview": "Wiring preview",
        "wiringPrint": "Print",
        "wiringPrintCheck": "Examine ere thou connect aught",
        "wiringPrintPart": "Part",
        "wiringPrintPin": "Pin on the part",
        "wiringPrintPlace": "Where to find it",
        "wiringPrintProblems": "Solve these troubles ere thou connect aught",
        "wiringPrintTarget": "Connecteth to",
        "wiringPrintWires": "Connections",
        "wiringProgress": "{{done}} of {{total}} connected",
        "wiringRail": "{{net}} rail",
        "wiringRailHint": "A rail is one long line of a breadboard, or a small connector block. One wire from the board feedeth it, and every part that needeth {{net}} joineth it.",
        "wiringRails": "Power rails",
        "wiringResistor": "A 220–330 Ω resistor in series with each color",
        "wiringSave": "Keep picture",
        "wiringStepBack": "Back",
        "wiringStepCount": "Wire {{step}} of {{total}}",
        "wiringStepDone": "'Tis done, next",
        "wiringStepPower": "Keep the board unplugged whilst thou connectest the wires.",
        "wiringStepSkip": "Skip",
        "wiringSteps": "Wire it step by step",
        "wiringStepsFinished": "All is connected",
        "wiringStepsFinishedHelp": "Ere thou plug the board in, look once more that no 3V3 or 5V wire toucheth GND.",
        "wiringStepsLeave": "Show all",
        "wiringTick": "{{part}}: {{pin}} to {{target}}",
        "wiringTransistor": "Use an NPN transistor such as a BC547 or 2N2222. The order of its legs (C, B, E) differeth between types, so examine thine.",
        "wiringUartCross": "TX and RX cross over 'twixt module and board",
        "wiringVoltageChoice": "Examine thy module: some need 3.3 V, others 5 V.",
        "wiringWhichBoard": "Thy board",
        "wiringWhichBoardHelp": "Boards with this id come in more than one shape. Choose the one that looketh like thine.",
        "wiringZoomIn": "Draw nearer",
        "wiringZoomOut": "Draw back",
        "writePlainValuesYaml": "Write plain values into the YAML",
        "writtenDirectlyMainYaml": "Written directly into the main YAML.",
        "writtenDirectlyMainYamlMust": "Written directly into the main YAML. Must be at least 8 characters.",
        "yamlCopied": "YAML copied.",
        "yamlGenerated": "YAML generated.",
        "messages": {
          "state_checker_startup": {
            "title": "Startup and idle",
            "description": "Unfoldeth the words shown whilst the display booteth, awaiteth the hour, or is parted from Home Assistant.",
            "fields": {
              "startup_title": {
                "label": "Startup title",
                "help": "The chief heading shown during boot."
              },
              "startup_line1": {
                "label": "Startup line 1",
                "help": "The chief startup line whilst the checker cometh to life."
              },
              "startup_line2": {
                "label": "Startup line 2",
                "help": "The second startup line beneath the heading."
              },
              "no_time": {
                "label": "No-time label",
                "help": "Shown when the checker hath no true clock yet."
              },
              "ha_off": {
                "label": "HA offline label",
                "help": "Shown when Wi-Fi is up but the HA API is offline."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Sensor and alarm overlays",
            "description": "Unfoldeth the labels for present watchman stirrings, fallback names, and arming countdowns.",
            "fields": {
              "sensor_title": {
                "label": "Sensor event title",
                "help": "Shown whilst a watchman LED or event overlay playeth."
              },
              "sensor_fallback": {
                "label": "Sensor fallback name",
                "help": "Used when Home Assistant giveth no watchman name."
              },
              "alarm_fallback": {
                "label": "Alarm fallback label",
                "help": "Fallback words if a roused alarm hath no watchman label."
              },
              "pending_title": {
                "label": "Arming title",
                "help": "Shown whilst the system counteth down to an armed state."
              },
              "entry_title": {
                "label": "Entry delay title",
                "help": "Shown whilst the entry delay counteth down and the alarm may yet be disarmed."
              },
              "pending_default_mode": {
                "label": "Arming fallback mode",
                "help": "Used when the armed mode's words are wanting."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Pairing messages",
            "description": "Unfoldeth the labels used whilst pairing playeth, and for its success, duplicate, or failure.",
            "fields": {
              "pairing_title": {
                "label": "Pairing title",
                "help": "Heading shown whilst pairing mode playeth."
              },
              "pairing_result_title": {
                "label": "Pairing result title",
                "help": "Heading shown when pairing endeth."
              },
              "pairing_success": {
                "label": "Pairing success text",
                "help": "Chief words shown for a successful pairing."
              },
              "pairing_duplicate": {
                "label": "Pairing duplicate text",
                "help": "Chief words shown when the watchman is already known."
              },
              "pairing_fail": {
                "label": "Pairing failure text",
                "help": "Chief words shown when pairing faileth."
              }
            }
          },
          "startup_idle": {
            "title": "Startup and idle",
            "description": "Unfoldeth the words shown whilst the panel booteth, awaiteth the hour, or idleth not yet fully joined.",
            "fields": {
              "startup_title": {
                "label": "Startup title",
                "help": "The chief heading shown during the startup scene."
              },
              "startup_line1": {
                "label": "Startup line 1",
                "help": "The first line shown whilst the panel cometh to life."
              },
              "startup_line2": {
                "label": "Startup line 2",
                "help": "The second line shown beneath the startup tidings."
              },
              "no_time": {
                "label": "No-time label",
                "help": "Shown when the panel hath no true clock yet."
              },
              "ha_off": {
                "label": "HA offline label",
                "help": "Shown when the panel hath power but Home Assistant is not joined."
              }
            }
          },
          "arming_pin": {
            "title": "Arming and PIN prompts",
            "description": "Unfoldeth the words for countdown, readiness for the PIN, and the local keypad's passage.",
            "fields": {
              "pending_title": {
                "label": "Arming title",
                "help": "Heading shown whilst the system counteth down to an armed mode."
              },
              "entry_title": {
                "label": "Entry delay title",
                "help": "Shown whilst the entry delay counteth down and the alarm may yet be disarmed."
              },
              "pending_default_mode": {
                "label": "Arming fallback mode",
                "help": "Fallback mode words when the armed mode is not to be had."
              },
              "pin_ready_title": {
                "label": "PIN-ready title",
                "help": "Heading shown once digits are entered and the panel awaiteth a deed."
              },
              "pin_ready_detail": {
                "label": "PIN-ready detail",
                "help": "A lesser helper line beneath the PIN-ready heading."
              },
              "action_selected_title": {
                "label": "Action selected title",
                "help": "A small heading shown once arm or disarm is chosen and the panel awaiteth proof."
              },
              "pin_confirm_detail": {
                "label": "Confirm detail",
                "help": "A lesser helper line shown once a deed is chosen, commonly bidding the user write the PIN and confirm with #."
              },
              "pinless_confirm_detail": {
                "label": "Pinless confirm detail",
                "help": "Helper line shown when a PIN-free deed awaiteth confirmation."
              },
              "cmd_pin_entry": {
                "label": "PIN entry label",
                "help": "Command overlay words shown whilst digits are written."
              },
              "cmd_pin_ready": {
                "label": "PIN ready label",
                "help": "Command overlay words when the keypad telleth the PIN is ready."
              }
            }
          },
          "sensor_alarm": {
            "title": "Sensor and alarm overlays",
            "description": "Unfoldeth the labels seen when watchman stirrings, alarm fallback state, or command overlays take the screen.",
            "fields": {
              "sensor_title": {
                "label": "Sensor event title",
                "help": "Heading shown above the present watchman or event overlay."
              },
              "sensor_fallback": {
                "label": "Sensor fallback name",
                "help": "Used when no watchman name cometh from Home Assistant."
              },
              "alarm_fallback": {
                "label": "Alarm fallback label",
                "help": "Fallback label when the panel needeth a common alarm name."
              },
              "command_title": {
                "label": "Command title",
                "help": "Heading shown above brief command and action tidings."
              }
            }
          },
          "pairing": {
            "title": "Pairing messages",
            "description": "Unfoldeth the words used in pairing and for its success, duplicate, or failure.",
            "fields": {
              "pairing_title": {
                "label": "Pairing title",
                "help": "Heading shown whilst pairing mode playeth."
              },
              "pairing_result_title": {
                "label": "Pairing result title",
                "help": "Heading shown when a pairing result appeareth."
              },
              "pairing_success": {
                "label": "Pairing success text",
                "help": "Chief result words for a successful pair."
              },
              "pairing_duplicate": {
                "label": "Pairing duplicate text",
                "help": "Chief result words when the watchman is already known."
              },
              "pairing_fail": {
                "label": "Pairing failure text",
                "help": "Chief result words when pairing faileth."
              }
            }
          },
          "commands": {
            "title": "Command and action labels",
            "description": "Unfoldeth the brief labels for the panel's local answers when it waketh, joineth, loseth Wi-Fi, performeth deeds, or readeth RFID or fingerprints.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Panel ready",
                "help": "Shown when the panel hath booted and standeth ready."
              },
              "cmd_waiting_for_ha": {
                "label": "Waiting for HA",
                "help": "Shown whilst a command awaiteth Home Assistant, or the API connection is not to be had."
              },
              "cmd_ha_connected": {
                "label": "HA connected",
                "help": "Shown when the HA API connection returneth."
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi lost",
                "help": "Shown when the panel loseth Wi-Fi."
              },
              "cmd_cleared": {
                "label": "Input cleared",
                "help": "Shown after the clear-input deed wipeth the written PIN."
              },
              "cmd_disarm_first": {
                "label": "Disarm-first warning",
                "help": "Shown when arming is tried whilst the alarm soundeth."
              },
              "cmd_arm_home": {
                "label": "Arm Home",
                "help": "Action label shown when the panel asketh Arm Home."
              },
              "cmd_arm_away": {
                "label": "Arm Away",
                "help": "Action label shown when the panel asketh Arm Away."
              },
              "cmd_arm_night": {
                "label": "Arm Night",
                "help": "Action label shown when the panel asketh Arm Night."
              },
              "cmd_arm_vacation": {
                "label": "Arm Vacation",
                "help": "Action label shown when the panel asketh Arm Vacation."
              },
              "cmd_arm_custom_bypass": {
                "label": "Custom bypass",
                "help": "Action label shown when the panel asketh Custom Bypass."
              },
              "cmd_disarm": {
                "label": "Disarm",
                "help": "Action label shown when the panel asketh Disarm."
              },
              "cmd_pairing": {
                "label": "Pairing action",
                "help": "Action label shown when the panel beginneth pairing."
              },
              "cmd_no_action": {
                "label": "No action",
                "help": "Shown when a key or button is purposely set to do naught."
              },
              "cmd_rfid_tag": {
                "label": "RFID tag",
                "help": "Shown when an RFID or NFC tag is scanned."
              },
              "cmd_finger": {
                "label": "Finger scan",
                "help": "Shown whilst the fingerprint reader awaiteth a finger."
              },
              "cmd_finger_ok": {
                "label": "Finger match",
                "help": "Shown when the fingerprint reader findeth a match."
              },
              "cmd_finger_fail": {
                "label": "Finger fail",
                "help": "Shown when the fingerprint reader findeth no match."
              }
            }
          }
        },
        "types": {
          "relay": "An ESP32 RF receiver bridge that sendeth gathered 433 MHz bursts to Home Assistant.",
          "state_checker": "An ESP32 alarm dashboard with a LED for each watchman and a shared status display.",
          "alarm_panel": "An ESP32 keypad and display alarm panel, with optional buttons, RC522, and fingerprint reader.",
          "credential_reader": "A devoted ESP32 NFC and fingerprint reader, with optional local status answers."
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
            "description": "Ponder the notification devices and volume override counsel.",
            "action": "Open devices"
          },
          "groups": {
            "title": "Groups",
            "description": "Create and tend thy notification groups.",
            "action": "Open groups"
          },
          "rules": {
            "title": "Rules",
            "description": "Choose who receiveth tidings of each alarm event.",
            "action": "Open rules"
          },
          "escalation": {
            "title": "Escalation",
            "description": "Call further targets whilst an alarm or SOS incident stand unresolved.",
            "action": "Open escalation"
          },
          "reminder": {
            "title": "Reminder",
            "description": "Appoint the still-triggered reminders.",
            "action": "Open reminder"
          },
          "messageEditor": {
            "title": "Message Editor",
            "description": "Fashion notification text for each tongue and event, as thou wilt.",
            "action": "Open message editor"
          },
          "actionable": {
            "title": "Actionable notifications",
            "description": "Let trusted mobile notices offer safe alarm and SOS deeds.",
            "action": "Open actionable notifications"
          }
        }
      },
      "devices": {
        "label": "Devices",
        "setupMoved": {
          "title": "Notification device setup hath moved",
          "description": "Device discovery, delivery ways, testing, repair, companion security, and removal now dwell together in Devices.",
          "total": "{{count}} active targets",
          "enabled": "{{count}} enabled",
          "removed": "{{count}} removed",
          "help": "Companies, event rules, escalation policies, Message Editor templates, and notification history dwell yet in Notifications.",
          "open": "Open Notification Devices",
          "total_one": "{{count}} active target"
        },
        "defaultMode": "Default notification mode",
        "defaultModeHelp": "Used for every notice kind without its own mode on this device, Alarm Triggered and Still-Triggered Reminder among them. A severity manner thou hast never changed followeth this mode and is never louder.",
        "defaultModeClarification": "A mode chosen for a notice type ever prevaileth. Else alarm, entry delay, arming, and reminder notices use this appointed one, whatever the armed mode or Message Editor saith. SOS and Sensor Alert rules follow the severity counsel below.",
        "severity": {
          "info": "Info",
          "warning": "Warning",
          "critical": "Critical",
          "emergency": "Emergency"
        },
        "severityBehavior": {
          "title": "Severity behavior",
          "description": "Choose whether each severity sendeth silent, vibrate, or sound tidings.",
          "osWarning": "Phone systems may yet apply their own sound and focus ordinances, unless volume override is enabled.",
          "resetDefaults": "Reset defaults"
        },
        "volumeOverride": {
          "title": "Volume override",
          "description": "Use critical payloads for appointed severities when the effective mode is Sound.",
          "allow": "Allow volume/device override",
          "severities": "Override severities",
          "profile": "Override profile",
          "profileCritical": "Critical notification",
          "profileAndroidAlarmStream": "Android alarm stream",
          "profileIosCritical": "iOS critical alert",
          "warning": "Enable only for alarm severities that must break through a device's volume whilst in peril.",
          "test": "Send a critical notification of peril, to prove it",
          "testSent": "The test notice is sent.",
          "testFailed": "The test notice hath failed.",
          "lastTest": "Last test details",
          "effectiveMode": "Effective mode",
          "overrideActive": "Override active",
          "service": "Service",
          "payloadPreview": "Payload preview",
          "platformUnknownChooseProfile": "The platform is not found. Choose thou the Android alarm stream or iOS critical alert by hand for a sure override."
        },
        "receipts": {
          "title": "Companion receipt tracking",
          "description": "Where it may, ask the Home Assistant Companion App to confirm the phone received this notice. It proveth not that any did read it.",
          "automatic": "Automatic",
          "request": "Always request",
          "disabled": "Disabled"
        },
        "alarmPresentation": {
          "title": "Triggered alarm alert",
          "description": "How this device showeth tidings of a triggered alarm or SOS. Duress alerts are ever discreet.",
          "defaultsPanel": "Alarm panels begin with a full-screen peril alert and the alarm siren.",
          "defaultsPersonal": "Personal phones begin with a common notice, as appointed.",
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
          "repeatSound": "Repeat the sound till it is opened",
          "reset": "Use defaults"
        },
        "lockScreenPrivacy": {
          "title": "Lock-screen privacy",
          "description": "Choose what the RUBISE app may reveal ere the phone is unlocked. The true inbox is unchanged.",
          "duress": "Duress notices ever use a discreet common alert, and never show deeds or images.",
          "companionNote": "On the Companion app this text replaceth the whole alert, not the lock screen alone, and hidden alerts have no buttons or images. A Companion copy of a phone moved to RUBISE followeth the stricter RUBISE ordinance.",
          "full": "Show full content",
          "hide_sensitive": "Hide sensitive details",
          "generic": "Show a generic alarm of peril",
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
          "help": "Auto-detect useth Home Assistant mobile app records when at hand. If the guess be wrong, choose Android or iOS by hand.",
          "detectedAndroidRecommendation": "Recommended override profile: Android alarm stream.",
          "detectedIosRecommendation": "Recommended override profile: iOS critical alert.",
          "unknownWarning": "The platform is not found. Choose thou the Android alarm stream or iOS critical alert by hand for a sure override.",
          "profileMismatchWarning": "The chosen profile matcheth not the detected platform. RUBISE yet honoureth thy choice."
        },
        "actionInput": {
          "title": "Alarm buttons",
          "description": "How this phone confirmeth Disarm, Silence siren and False alarm from a notice. The alarm PIN sufficeth, though it be from the lock screen, as thou seest.",
          "noScreenLock": "This phone hath no screen lock, so the PIN keypad serveth until thou settest one.",
          "methods": {
            "device_unlock": "Unlock this phone (no PIN)",
            "pin_keypad": "PIN keypad pop-up",
            "pin_reply": "Type the PIN in the notification"
          }
        },
        "receives": {
          "title": "What this device receives",
          "description": "Each phone's owner may change these in the RUBISE app. Safety tidings, and those marked always on, can't be turned off.",
          "loadFailed": "This roll of tidings could not be fetched. Prithee, try again.",
          "skipOwnActions": "Skip my own actions",
          "skipOwnActionsHelp": "Tell not this device when it armed or disarmed the alarm itself. Alarms, SOS, and failures shall ever come through.",
          "reasons": {
            "groups": "From {groups}",
            "direct": "Named in the rule",
            "sensorRules": "From the rules {rules}",
            "safety": "Always on for safety",
            "admin": "Always on (set by you)",
            "opt_in": "Not sent to its groups; the owner may turn it on, if thou ask.",
            "rule_off": "Turned off in the rules",
            "admins_only": "Only administrators may turn this on, as appointed.",
            "not_offered": "Not offered to this device"
          },
          "viaPerson": "as {{name}}"
        },
        "phoneSettings": {
          "title": "This phone followeth its own notification ordinances",
          "upToDate": "Keepeth step with Home Assistant",
          "waiting": "Awaiting the phone to take the latest changes, ere it be current"
        }
      },
      "groupTab": "Groups",
      "rules": "Rules",
      "reminder": "Reminder",
      "rulesPanel": {
        "title": "Notification Rules",
        "description": "Choose who receiveth alarm, SOS, sensor, and system tidings. Appoint reminders for unresolved events.",
        "eventRouting": "Event routing",
        "repeatPolicies": "Repeat / reminder policies",
        "reminderPolicy": "Still-triggered reminder policy",
        "reminderPolicyDescription": "Send follow-up notices whilst an alarm or SOS state is yet unresolved.",
        "remindersAreFollowUps": "Reminders are no new alarm events. They are but follow-up tidings for unresolved alarm or SOS.",
        "diagnostics": "Rule diagnostics",
        "diagnosticsDescription": "Swift counts for the present routing.",
        "routingCount": "{count} event routes",
        "enabledDevicesCount": "{count} enabled devices",
        "followsRule": "Followeth “{rule}” until thou changest it.",
        "phoneChoices": "On people's phones",
        "safetyLocked": "A safety alert: ever on. A phone may only stop all tidings.",
        "alwaysOn": "Always on (folk cannot turn it off)",
        "whoCanTurnOn": "Who else can turn it on",
        "optIn": {
          "anyone": "Anyone",
          "admins": "Administrators only",
          "none": "Nobody"
        },
        "ringThrough": "Cry through Silent and Do Not Disturb",
        "ringThroughHelp": "Passeth the phone's Silent and Do Not Disturb. Each RUBISE phone yet followeth its own ordinance: vibrate stayeth vibrate."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Still-triggered activity reminder",
          "description": "After the cooldown, send a reminder whilst the alarm is yet triggered."
        },
        "activityGateDescription": "Activity-gated mode awaiteth a fresh watchman's stir after the cooldown. Timer mode sendeth when the cooldown endeth whilst triggered. Use Escalation to call more targets or rouse automations.",
        "requireNewSensorEvent": "Require new watchman stirring",
        "requireNewSensorEventDescription": "When enabled, reminders go only after a fresh stir past the cooldown. Turn this off for timed reminders whilst the alarm is yet triggered.",
        "useWatchdogDelay": "Use trigger timeout as cooldown",
        "useWatchdogDelayDescription": "Use the armed mode's appointed trigger timeout as the reminder cooldown.",
        "customDelay": "Activity reminder cooldown",
        "customDelayDescription": "A new watchman's stir must come after this time since the alarm triggered, or since the last reminder.",
        "actionableReminder": "Actionable reminders",
        "actionableReminderDescription": "When actionable notices are on, reminders may carry supported deeds. The reminder itself is governed by this tab.",
        "actionableReminderActive": "Reminders shall bear fresh action buttons when heralded to supported mobile devices."
      },
      "messageEditor": {
        "title": "Message Editor",
        "description": "Fashion notification titles and messages, by tongue or by device. Should a template be false, RUBISE falleth back to safe defaults, lest any notice be barred. Never let one be barred.",
        "enableCustomTemplates": "Enable custom message templates",
        "enableCustomTemplatesHelp": "When disabled, RUBISE useth the built-in tongue customs for every herald's notice.",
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
          "devicesUsing": "{count} device(s) receive tidings in this notification tongue.",
          "impact": "Changes here touch {count} device(s), unless they keep their own appointed override."
        },
        "languageList": {
          "title": "Language templates",
          "deviceCount": "{count} device(s)",
          "customCount": "{count} custom template(s)",
          "usingDefaults": "Using defaults"
        },
        "device": {
          "label": "Device",
          "fallback": "Device tongue: {language}. Fallback: device override, then language override, then language custom, then English custom, as appointed.",
          "inheritsLanguage": "This device yet inheriteth the custom {language} template, till thou savest a device override."
        },
        "deviceList": {
          "title": "Device templates",
          "customCount": "{count} device override(s)",
          "usingInherited": "Using language/default templates"
        },
        "eventType": {
          "label": "Event type",
          "defaultDescription": "The template appointed for this notification event."
        },
        "editor": "Template",
        "delivery": {
          "title": "Delivery behavior",
          "description": "Choose how these tidings are delivered. This governeth silent, vibrate, sound, and volume override, not the words.",
          "useEventDefaultWithValue": "Use event default · {behavior}",
          "useInheritedWithValue": "Use inherited behavior · {behavior} from {source}",
          "fromSource": "{behavior} from {source}",
          "selected": "Selected: {behavior}",
          "effective": "Effective: {behavior}",
          "sourceLabel": "Source: {source}",
          "resolved": "Resolved delivery: {behavior}, as appointed by {source}.",
          "preview": "Delivery: {behavior} from {source}.",
          "testResult": "The last rehearsal used {behavior} from {source}. Effective mode: {mode}. Volume override: {override}. So standeth the chronicle.",
          "guideTitle": "Delivery behavior guide",
          "guide": "Event default keepeth RUBISE's counsel for the type. Device default useth each target's Silent, Vibrate, or Sound. Severity choices use the device's severity table, and may override volume if the device allow.",
          "modeSeverityInheritance": "For Alarm Triggered and Still-Triggered Reminder, Inherit useth the armed mode severity taken when the incident began. A plain Message Editor choice prevaileth; choosing Device default passeth by the mode severity, forthwith.",
          "ruleSeverityUnavailable": "Rule severity showeth only for types appointed to bear one, as Sensor Alerts.",
          "recommendations": {
            "general": "Use the appointed event default, unless this event needeth a deliberate override.",
            "alarm": "Counselled for alarm events: Use device default mode, that alarm tidings follow each device's own.",
            "sos": "Counselled for SOS / Duress: Emergency severity, unless a silent-duress policy keepeth delivery quiet by design.",
            "sensorAlert": "Counselled for Sensor Alerts: Use rule severity, that each rule may decree: info, warning, critical, or emergency."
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
            "inherit": "Use RUBISE's appointed delivery for this event.",
            "device_default": "Use each target device's appointed mode. This is the common alarm road.",
            "info": "Deliver as Info, by each device's Info severity ordinance.",
            "warning": "Deliver as Warning, by each device's Warning severity ordinance.",
            "critical": "Deliver as Critical, by each device's Critical severity ordinance.",
            "emergency": "Deliver as Emergency, by each device's Emergency severity ordinance.",
            "rule_severity": "Use the severity the Sensor Alert rule or event doth bear."
          },
          "receipts": {
            "title": "Companion receipt confirmation",
            "description": "Ask the Home Assistant Companion App to confirm these tidings reached the device. Unsupported targets show only as accepted by Home Assistant.",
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
        "imageHelp": "A Home Assistant path beginning with /api/ or /local/, if thou wilt. RUBISE fetcheth one image with the signed-in account; redirects, unfit kinds, and files over 2 MB are refused.",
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
          "false_alarm": "A false alarm",
          "false_alarm_with_pin": "A false alarm (PIN)",
          "open": "Open action",
          "open_rubise": "Open RUBISE",
          "silence": "Silence action",
          "silence_siren": "Hush the siren",
          "silence_siren_with_pin": "Hush the siren (PIN)"
        },
        "actionLabelsHelp": "Action labels are saved for appointed notification platforms. Leave blank to inherit the customs.",
        "placeholders": {
          "title": "Available placeholders",
          "description": "Click a placeholder to copy it. Only those listed may pass; unknown or unsafe ones are refused. Use label placeholders as {mode_label}, {alarm_state_label}, and {severity_label} for words thou mayst read.",
          "translatedLabels": "Translated labels",
          "translatedLabelsHelp": "Use these for alarm states, modes, severity, watchman kinds, sources, deeds, results, and reasons in the chosen notification tongue.",
          "namesAndIds": "Names and IDs",
          "namesAndIdsHelp": "Names and marks from the event, such as watchman, zone, user, incident, rule, or schedule particulars.",
          "timing": "Timing",
          "timingHelp": "Readable time placeholders such as {duration_text} and {remaining_text} are told in the appointed notification tongue.",
          "rawAdvanced": "Raw advanced values",
          "rawAdvancedHelp": "Raw placeholders serve for diagnostics or outer automations, yet may show stored ids such as armed_home, as thou seest.",
          "other": "Other placeholders",
          "otherHelp": "Further safe values this notification event doth serve."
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
        "testHelp": "Sendeth a trial notice with sample event particulars. Routing and severity ordinances stay unchanged.",
        "testSent": "The test notice is sent.",
        "saved": "Notification template saved.",
        "importExport": "Import / Export",
        "importExportHelp": "Export only custom overrides. Imports are proven ere they replace the present ones.",
        "exportTemplates": "Export templates",
        "importTemplates": "Import templates",
        "importJson": "Template JSON",
        "importInvalidJson": "The template import must be sound JSON.",
        "loadFailed": "The notification templates would not come forth.",
        "updateFailed": "The notification templates could not be updated, as appointed.",
        "resetFailed": "The notification templates could not be reset, alas, by this deed.",
        "exportFailed": "Template export failed.",
        "importFailed": "Template import failed.",
        "importSucceeded": "Template import completed.",
        "futureReady": "This event type may have templates, yet the present scene may not yet send it.",
        "emergencyWarning": "SOS, Duress, and alarm-triggered messages are tidings of emergency. Keep them clear and plain.",
        "fallbackChain": "Device override -> language override -> language custom -> English custom -> emergency fallback, as appointed",
        "statusHelp": "The appointed template followeth the fallback chain of itself. False custom words are unheeded at delivery.",
        "resetOptions": "Reset options",
        "resetOptionsHelp": "Reset deeds remove custom overrides only. Built-in customs and audit-safe fallbacks abide.",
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
          "noDevices": "No notification devices are yet appointed. Add one ere thou fashionest device overrides.",
          "saveFailed": "The sealing hath failed",
          "previewFailed": "The preview hath failed"
        },
        "confirmReset": {
          "title": "Reset notification template?",
          "body": "Reset this override to the inherited custom? Delivery proceedeth by the appointed fallback chain.",
          "allBody": "Reset all custom templates? The built-in tongue customs remaineth."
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
            "description": "This placeholder inserteth RUBISE's translated alarm state or event, as Triggered, Armed home, or Disarmed. It helpeth folk know the cause, yet thou mayst omit it if thy words be clearer."
          },
          "emergencyClarity": {
            "title": "Emergency clarity warning",
            "description": "This notice serveth SOS, duress, panic, or emergency. Make the peril's kind plain. Thou mayst use {incident_type}, {source}, {time}, or thine own clear words in this tongue."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} shows the stored value, not translated text",
            "description": "This inserteth the inner value, as armed_home. Use {replacement} when thou wouldst have folk read words in their own tongue."
          }
        },
        "stateLabels": {
          "title": "State labels",
          "description": "{alarm_state_label}, {mode_label}, and {severity_label} use RUBISE's translated labels for the appointed tongue. Raw ones like {mode} remain for diagnosis.",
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
          "body": "Thou hast unsealed template changes. Save them, discard them, or cancel to keep amending.",
          "save": "Seal It",
          "discard": "Discard",
          "cancel": "Stay Thy Hand"
        },
        "validation": {
          "errorTitle": "Template error",
          "empty_required": "This field is required for this cry of emergency",
          "unsupported_syntax": "Only simple {name} placeholders serve, good scribe. Parentheses, brackets, | and ; are not permitted by this ordinance.",
          "invalid_media_path": "Use a safe Home Assistant /api/ or /local/ image path",
          "media_placeholders_not_supported": "Image paths may hold no placeholders",
          "unknown_placeholder": "Unknown placeholder",
          "sensitive_placeholder": "Tender placeholders are not permitted",
          "too_long": "Text is too long",
          "missing_recommended_placeholder": "Recommended placeholder missing",
          "critical_terms_missing": "Emergency templates must plainly name the kind of peril.",
          "target_required": "Choose a test target",
          "save_failed": "The sealing hath failed",
          "preview_failed": "The preview hath failed",
          "test_failed": "Test failed",
          "invalid": "Invalid template",
          "raw_duration_seconds": "This useth raw seconds. Use {duration_text} or {remaining_text} for tidings more fair.",
          "raw_enum_placeholder": "This placeholder inserteth an inner value. Use thou the matching *_label placeholder for translated words."
        },
        "testFailed": "The trial tidings could not be sent.",
        "rubise": {
          "deviceDeliveryNote": "This phone useth the RUBISE app. Thy title, text and labels show as written. Severity but chooseth critical or emergency; sound, vibration and volume override serve Companion app phones only.",
          "companionBehavior": "Followeth the appointed manner: sound, vibration, channel, and volume override where the device allows it.",
          "appBehavior": "Showeth thy title, text and buttons. Alarm, SOS and duress ever take the alarm channel, severity chooseth critical or emergency, and duress stayeth silent. The phone's own ordinances may make alerts quieter.",
          "lengthHint": "Over cloud delivery, RUBISE app phones show up to 128 bytes of title and 512 bytes of text, as decreed.",
          "actionLengthHint": "Over cloud delivery, RUBISE app phones show up to 40 characters per button label, as decreed.",
          "titleCut": "This title passeth 128 bytes and shalt be cut short over cloud delivery.",
          "bodyCut": "This text passeth 512 bytes and shalt be cut short over cloud delivery.",
          "speechNote": "Spoken alerts that must name none use thy text only when it hath no person, sensor or zone placeholders. Else they use the common words.",
          "lockScreenNote": "If a phone hideth alert particulars on the lock screen, the RUBISE app showeth its common text instead of this.",
          "previewTitle": "RUBISE app preview: {{device}}",
          "previewSeverity": "Shown as: {{severity}}",
          "severity": {
            "emergency": "Emergency (alarm channel)",
            "critical": "Critical (alarm channel)",
            "high": "High priority",
            "app_default": "App default"
          }
        },
        "textFallback": "Having no text of its own, this event useth thy text for \"{{event}}\"."
      },
      "history": {
        "title": "History",
        "heading": "Notification History",
        "description": "Late attempts of tidings from RUBISE Home Alarm. Records are kept up to 7 days and swept of themselves.",
        "retention": "Retention",
        "retentionDays": "{days} day(s)",
        "retentionHelp": "Notification history is a short chronicle for mending delivery, not a lasting record of incidents.",
        "storeMessagePreview": "Store notification message preview in history",
        "storeMessagePreviewWarning": "Previews may hold alarm and household news. Keep this off unless thou must mend delivery.",
        "receiptThreshold": "Receipt timeout (minutes)",
        "receiptThresholdHelp": "After this time, an accepted mobile notice with no Companion receipt is chronicled as no receipt observed. Permitted span: 5–60 minutes.",
        "retry": "Retry",
        "clearHistory": "Clear notification history",
        "clearHistoryConfirm": "Clear the notification history? Alarm History, SOS history, incidents, and ordinances are untouched.",
        "clearHistoryDone": "The notification chronicle is swept clean.",
        "clearHistoryFailed": "The notification chronicle could not be cleared.",
        "settingsSaved": "Notification history settings saved.",
        "settingsFailed": "The notification history settings could not be sealed.",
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
        "noRecords": "No tidings were attempted in this span. Send a trial, or await the next RUBISE event.",
        "noMatches": "No tidings answer these filters, as thou seest.",
        "historyUnavailable": "The chronicle is not to be had for now. RUBISE may yet send notices as ever.",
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
          "accepted": "Home Assistant took the herald's notification service request.",
          "failed": "RUBISE could not send the herald's notification request with success.",
          "skipped": "RUBISE purposely sent not these tidings.",
          "pending": "The notification request hath not reached its end yet.",
          "interrupted": "RUBISE restarted or reloaded ere the end was known."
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
          "not_available": "No delivery receipt is to be had for this target. Home Assistant took the request, but RUBISE cannot prove the phone showed those tidings.",
          "not_confirmed": "The device hath not confirmed it.",
          "confirmed": "Confirmed by the device.",
          "failed": "Device delivery failed."
        },
        "receiptState": {
          "not_requested": "Receipt not requested.",
          "awaiting_receipt": "Awaiting Companion receipt.",
          "receipt_confirmed": "Companion receipt confirmed.",
          "receipt_confirmed_late": "Companion receipt confirmed after the timeout.",
          "receipt_event_unmatched": "A Companion receipt event was seen, yet not matched.",
          "no_receipt_observed": "No Companion receipt was observed.",
          "unsupported": "Receipt tracking is not served for this target."
        },
        "receiptMatch": {
          "device_alias": "matched device",
          "no_device_id": "matched without device id",
          "token_only": "matched by receipt token",
          "fallback_correlation": "matched by notification metadata",
          "fallback_content": "matched by notification content",
          "fallback_message": "matched by notification message"
        },
        "receiptDiagnosticsTitle": "A late Companion receipt could not be matched to any deed.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "The phone sent a receipt, but RUBISE could not match it to one record in the chronicle.",
          "unmatched_cleared_event": "The phone sent a cleared event, but RUBISE could not match it to one record in the chronicle.",
          "ambiguous_tokenless_receipt": "The receipt bore no delivery token and matched more than one waiting herald.",
          "receipt_not_requested": "The event matched a herald that asked no Companion receipt."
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
          "alarmTriggered": "Peril! The alarm was triggered by {sensor_name}, forthwith",
          "entryDelay": "Entry delay hath begun for {sensor_name}",
          "stillTriggeredActivity": "The alarm hath been triggered for {minutes} minute(s)",
          "alarmEscalation": "Alarm escalation for unresolved triggered alarm",
          "sos": "SOS / Duress incident tidings",
          "sensorAlert": "Sensor Alert rule {rule_name}",
          "temporaryAccess": "Temporary access tidings for {user_name}",
          "locationAutoArm": "Phone departure arming tidings for {profile_name}",
          "test": "Test notification",
          "system": "System notification"
        }
      },
      "enableNotifications": "Enable notifications",
      "enableNotificationsHelp": "Permitteth RUBISE Home Alarm to send notices to appointed targets.",
      "noTargets": "No notification targets are appointed.",
      "targets": {
        "rubiseApp": "RUBISE App",
        "assignedUser": "Assigned to {{user}}",
        "status": {
          "ready": "Ready",
          "disabled": "Disabled",
          "needs_attention": "Craveth thy heed"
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
        "capabilitiesHelp": "Settings are held to what this target can show. Unserved mobile sound, critical volume, and action controls are not applied to thy tidings.",
        "eventOutputSummary": "Fires a privacy-safe Home Assistant event in {{mode}} mode using the {{preset}} payload preset, as appointed.",
        "eventOutputPrivacy": "Event Outputs show a bounded, privacy-safe envelope. They never hold PINs, action tokens, credentials, or raw notification settings, lest aught be betrayed.",
        "capabilityCount_one": "{{count}} capability"
      },
      "notificationLanguage": "Notification language",
      "delivery": "Delivery",
      "deliveryHelp": "This target sendeth custom events in place of mobile heralds.",
      "notificationMode": "Notification mode",
      "notificationModeHelp": "Governeth how this device receiveth tidings.",
      "escalation": "Escalation",
      "escalationHelp": "Repeat notices whilst the alarm yet soundeth.",
      "repeatInterval": "Repeat interval (seconds)",
      "maxRepeats": "Maximum repeats",
      "maxRepeatsHelp": "0 = repeat till the alarm is no longer astir, forthwith.",
      "escalationOverride": "Escalation mode",
      "virtualAllHelp": "A company of reason holding every enabled notification device.",
      "builtInGroupHelp": "A built-in company tended by RUBISE Home Alarm.",
      "customGroupHelp": "A company of notification targets of thine own.",
      "noDevices": "No devices.",
      "noEnabledDevices": "No enabled devices.",
      "customGroups": "Custom groups",
      "customGroupsHelp": "Make reusable heraldic companies for thy rules.",
      "addGroup": "Add group",
      "editGroup": "Edit group",
      "addNotificationGroup": "Add notification group",
      "groupName": "Group name",
      "groupNameRequired": "A company name is required of thee.",
      "internalKey": "Internal key",
      "builtInFixedKey": "This built-in company hath a fixed key.",
      "members": "Members",
      "noTargetsConfigured": "No targets configured.",
      "nobody": "Nobody",
      "ruleHelp": "Choose which companies or devices receive tidings of each event kind.",
      "disabled": "disabled",
      "enabled": "enabled",
      "notifyGroups": "Notify groups",
      "individualDevices": "Individual devices",
      "stillTriggeredReminder": "Still-triggered activity reminder",
      "stillTriggeredReminderHelp": "After the cooldown, send a reminder whilst the alarm yet soundeth. Keep new watchman stirring required for activity-gated reminders, or turn it off for timed ones.",
      "requireNewSensorEvent": "Require new watchman stirring",
      "requireNewSensorEventHelp": "When enabled, reminders go only after a fresh stir past the cooldown. Turn this off for timed reminders whilst the alarm is yet triggered.",
      "useWatchdogDelay": "Use trigger timeout as cooldown",
      "useWatchdogDelayHelp": "Use the armed mode's appointed trigger timeout as the reminder cooldown.",
      "customDelay": "Activity reminder cooldown (seconds)",
      "eventTypes": {
        "alarm_triggered": "The peril bell hath rung",
        "entry_delay_started": "Final grace hath begun.",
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
        "alarmTriggered": "The peril bell hath rung",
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
        "entryDelayStarted": "Final grace hath begun.",
        "entryDelayStartedActionable": "Entry delay started with actions",
        "exitDelay": "Exit delay",
        "invalidPin": "A false PIN",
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
        "alarmEscalation": "The peril groweth",
        "sosStillActiveReminder": "SOS still active reminder",
        "sosStillActiveReminderActionable": "SOS still active reminder with actions",
        "duressStillActiveReminder": "Duress still active reminder",
        "duressStillActiveReminderActionable": "Duress still active reminder with actions",
        "sosEscalation": "The SOS cry groweth louder",
        "duressEscalation": "The duress cry groweth louder",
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
        "entryDelayActionDisarmRejected": "The entry delay disarm is refused",
        "sosActionClearAccepted": "SOS clear accepted",
        "sosActionClearRejected": "The SOS clearing is refused",
        "sosActionAcknowledgeAccepted": "SOS acknowledge accepted",
        "sosActionAcknowledgeRejected": "The SOS acknowledgement is refused",
        "notificationActionExpired": "Notification action expired",
        "notificationActionNoLongerApplies": "The notification deed applieth no more",
        "alarmActionSilenceAccepted": "Siren silence accepted",
        "alarmActionSilenceRejected": "Siren silence rejected",
        "armedWithOpenSensors": "Armed with open sensors",
        "userAbsenceStarted": "Absence started",
        "userAbsenceEnded": "Absence ended",
        "tagUsed": "Tag employed"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "A herald crieth when the alarm entereth the triggered state.",
        "alarm_triggered_actionable": "A herald crieth when the alarm entereth the triggered state and deed buttons are enabled.",
        "alarm_disarmed": "A herald crieth when the alarm is disarmed, forthwith.",
        "alarm_armed": "A herald crieth when the alarm is armed, forthwith.",
        "alarm_armed_home": "A herald crieth when Home mode keepeth watch.",
        "alarm_armed_away": "A herald crieth when Away mode keepeth watch.",
        "alarm_armed_night": "A herald crieth when Night mode keepeth watch.",
        "alarm_armed_vacation": "A herald crieth when Vacation mode keepeth watch.",
        "alarm_armed_custom_bypass": "A herald crieth when Custom Bypass mode keepeth watch.",
        "alarm_pending": "A herald crieth in entry or exit delay.",
        "entry_delay": "Sent forth when entry delay beginneth.",
        "entry_delay_started": "Sent when a guarded watchman starteth entry delay, ere the alarm fully soundeth.",
        "entry_delay_started_actionable": "Sent forth when entry delay beginneth and action buttons are enabled.",
        "exit_delay": "Sent forth when exit delay beginneth.",
        "invalid_pin": "A herald crieth when a false PIN is offered at the guarded door.",
        "failed_pin": "A herald crieth when a PIN attempt doth fail.",
        "pin_lockout": "A herald crieth whilst the PIN lockout is in force.",
        "locked_out": "A herald crieth when thou art barred from the system.",
        "sensor_alert": "A herald crieth when a Sensor Alert rule doth sound.",
        "zone_alert": "A herald crieth when a Zone Alert rule doth sound.",
        "sos_incident_created": "A herald crieth when an SOS emergency incident is made, in peril.",
        "sos_incident_created_actionable": "A herald crieth when an SOS incident is made and deed buttons are enabled.",
        "sos_incident_cleared": "A herald crieth when an SOS incident is cleared.",
        "duress_incident_created": "A herald crieth when a duress PIN or source is used, in peril.",
        "duress_incident_created_actionable": "A herald crieth when a duress incident is made and deed buttons are enabled.",
        "duress_incident_cleared": "A herald crieth when a duress incident is cleared.",
        "sos_triggered": "A herald crieth when SOS or duress is raised, in peril.",
        "reminder_alarm_active": "A herald crieth whilst the alarm yet soundeth and reminders are enabled.",
        "alarm_still_triggered_reminder": "Sent when the alarm remaineth triggered and reminders are enabled.",
        "alarm_still_triggered_reminder_actionable": "Sent when the alarm remaineth triggered and reminders bear action buttons.",
        "alarm_still_active": "Sent forth whilst the alarm remaineth astir.",
        "alarm_escalation": "Sent when alarm escalation soundeth after the alarm remaineth triggered.",
        "sos_still_active_reminder": "Sent when an SOS incident remaineth afoot and reminders are enabled.",
        "sos_still_active_reminder_actionable": "Sent when an SOS incident remaineth afoot and reminders bear action buttons.",
        "duress_still_active_reminder": "Sent when a duress incident remaineth afoot and reminders are enabled.",
        "duress_still_active_reminder_actionable": "Sent when a duress incident remaineth afoot and reminders bear action buttons.",
        "sos_escalation": "Sent when SOS escalation soundeth after an incident remaineth afoot.",
        "duress_escalation": "Sent when duress escalation soundeth after a duress incident remaineth afoot.",
        "reminder_sensor_open": "Sent forth when a watched sensor remaineth open.",
        "sensor_anomaly": "A herald crieth when RUBISE telleth of a watchman's strange conduct.",
        "sensor_offline": "A herald crieth when an MQTT watchman goeth offline, or is silent beyond its appointed time.",
        "sensor_battery_low": "A herald crieth when an MQTT watchman telleth of a low battery.",
        "sensor_tamper": "A herald crieth when an MQTT watchman telleth of tampering.",
        "rf_bridge_sensor_event": "Sent forth for RF Bridge watchman notices.",
        "rf_bridge_warning": "A herald crieth for RF Bridge watchman warnings.",
        "esphome_panel_command_result": "A herald crieth when an ESPHome panel command telleth its result, forthwith.",
        "vacation_schedule_run": "A herald crieth when a vacation schedule playeth its cue.",
        "alarm_scheduler_run": "A herald crieth when an alarm schedule playeth its cue.",
        "action_schedule_run": "A herald crieth when an action schedule playeth its cue.",
        "phone_departure_quick_arm_prompt": "Sent to the appointed departure device when a profile asketh Quick Arm approval.",
        "smart_arm_confirmation": "Sent to phones that may set the watch when a Smart Arm trigger requireth confirmation.",
        "phone_departure_arm_success": "A herald crieth when a phone departure arm request succeedeth.",
        "phone_departure_arm_blocked": "A herald crieth when a phone departure arm request is barred, as when the watch is already set and guarded.",
        "phone_departure_arm_failed": "A herald crieth when a phone departure arm request faileth common proof, as is its counsel.",
        "phone_departure_arm_skipped": "A herald crieth when a departure profile of purpose passeth over arming or prompting, ere the deed be done.",
        "arm_request_already_armed": "A herald crieth when an arm request is refused, the watch being already guarded.",
        "notification_action_result": "Sent after a notification deed is accepted or refused.",
        "alarm_action_disarm_accepted": "A herald telleth the acting device when a disarm deed from a notice succeedeth.",
        "alarm_action_disarm_rejected": "A herald telleth the acting device when a disarm deed from a notice is refused.",
        "entry_delay_action_disarm_accepted": "A herald telleth the acting device when an entry-delay disarm deed succeedeth.",
        "entry_delay_action_disarm_rejected": "A herald telleth the acting device when an entry-delay disarm deed is refused.",
        "sos_action_clear_accepted": "A herald telleth the acting device when an SOS clearing deed succeedeth.",
        "sos_action_clear_rejected": "A herald telleth the acting device when an SOS clearing deed is refused.",
        "sos_action_acknowledge_accepted": "A herald telleth the acting device when an SOS acknowledge deed succeedeth.",
        "sos_action_acknowledge_rejected": "A herald telleth the acting device when an SOS acknowledge deed is refused.",
        "notification_action_expired": "Sent forth when a no-PIN notification deed hath lapsed.",
        "notification_action_no_longer_applies": "Sent when a deed no longer matcheth the present alarm or incident.",
        "alarm_action_silence_accepted": "A herald telleth the acting device when the siren is hushed from a notice, as thou didst ask.",
        "alarm_action_silence_rejected": "A herald telleth the acting device when the hushing of the siren from a notice hath failed.",
        "armed_with_open_sensors": "Sent when the alarm is armed whilst a door, window, or contact yet standeth open.",
        "user_absence_started": "Sent to the absent one's own phones when the absence beginneth or its end changeth. The until-text placeholder readeth \"until\" and the end time, or \"until someone ends your absence\".",
        "user_absence_ended": "Sent to the person's own phones when their absence endeth or lapseth.",
        "tag_used": "Sent to administrators when someone useth a tag that is set to tell them."
      },
      "actionable": {
        "title": "Actionable",
        "description": "Add mobile notification buttons, if thou wilt, for alarm and SOS/Duress events. Present notices stay unchanged whilst this is off.",
        "defaultOff": "Disabled from the first. Enable only for trusted mobile devices. PIN-guarded deeds remain sound, and are judged against the present alarm or SOS state when tapped.",
        "enable": "Enable actionable notifications",
        "enableHelp": "Permitteth RUBISE to fix secure deed buttons to appointed mobile notices.",
        "secureDevice": {
          "title": "Protected action authorization",
          "description": "Choose the house-wide default for alarm deeds. Device assignment, usage, capability, and overrides are governed in Credential Manager.",
          "globalPolicy": "Global protected-action policy",
          "policies": {
            "rubise_pin": "RUBISE PIN",
            "secure_device": "Secure device approval",
            "secure_device_with_pin_fallback": "Secure device, with PIN fallback"
          },
          "policyHelp": {
            "rubise_pin": "Keep the old inline RUBISE PIN passage.",
            "secure_device": "Offer only a secure approval button of one use, to ready appointed personal devices.",
            "secure_device_with_pin_fallback": "Prefer secure device approval; make the old PIN passage when power or readiness be wanting, as appointed."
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
          "sosUnchanged": "SOS acknowledgement and clearing yet use their appointed PIN or trusted-device policy."
        },
        "openUri": "Open RUBISE URI",
        "openUriHelp": "URI used by the Open RUBISE action, as /lovelace or a dashboard path.",
        "openRubise": "Show Open RUBISE action",
        "requireUnlock": "Require device unlock when supported",
        "expiration": "Maximum action age (seconds)",
        "expirationHelp": "Use 0 for no time bound, or 60 to 604800 seconds. The button serveth once, and only whilst the same incident, alarm state, device assignment, and user permission yet hold.",
        "display": {
          "title": "Actionable notification display",
          "description": "Governeth how actionable alarm and SOS notices appear on mobile devices. Replacement changeth only what is seen; it revoketh not old PIN-guarded deeds.",
          "mode": "Actionable notification display mode",
          "compatibility": "Compatibility mode",
          "compatibilityDescription": "Keep the present manner. Best for fellowship, and the default for present systems.",
          "replace_per_incident": "Replace per incident",
          "replace_per_incidentDescription": "One visible actionable notice per alarm or SOS incident. Delay, triggered, reminder, and escalation tidings replace the last on supported apps.",
          "clear_then_replace": "Clear then replace",
          "clear_then_replaceDescription": "Clear the last visible notice ere the new is sent. Use only if Replace per incident is not to be trusted on thy Android device.",
          "warning": "This touches only the showing of notices. PIN-guarded deeds from old notices yet need a valid PIN and are judged by the present alarm or SOS state."
        },
        "alarm": {
          "title": "Alarm triggered actions",
          "description": "Addeth safe deeds to alarm triggered notices. Disarm ever asketh a PIN and goeth by the common alarm passage.",
          "enable": "Enable alarm actions",
          "enableHelp": "Attach deeds to alarm triggered notices.",
          "disarmWithPin": "Show Disarm with PIN",
          "silenceSiren": "Hush the siren (the alarm remaineth triggered; every RUBISE panel falls quiet and automations get an event)",
          "falseAlarm": "Mark a false alarm (disarms and chronicleth the incident as false)",
          "reminderActions": "Show deeds on alarm reminders",
          "pinSafety": "Disarm from a notice never passeth by PIN proof or lockout. PIN-guarded deeds serve from old notices, yet ever run against the present alarm state."
        },
        "entryDelay": {
          "title": "Entry delay actions",
          "description": "Addeth safe deeds to entry-delay warnings, sent ere the alarm fully soundeth.",
          "enable": "Enable entry delay deeds",
          "enableHelp": "Attach deeds to entry-delay warnings.",
          "disarmWithPin": "Show Disarm with PIN",
          "pinSafety": "Entry-delay disarm ever asketh a PIN and useth the common passage. Old PIN deeds serve only when the present state and PIN allow."
        },
        "sos": {
          "title": "SOS / Duress actions",
          "description": "Addeth acknowledge, clear, and open deeds to SOS/Duress notices. Clear stayeth guarded by the appointed policy.",
          "enable": "Enable SOS / Duress actions",
          "enableHelp": "Attach deeds to SOS and Duress incident notices.",
          "acknowledge": "Show Acknowledge action",
          "acknowledgePolicy": "Acknowledge policy",
          "acknowledgePolicyHelp": "Choose whether acknowledging from a herald's notice needeth an admin PIN.",
          "clear": "Show Clear action",
          "clearPolicy": "Clear policy",
          "clearPolicyHelp": "Choose how a herald's notice may clear an incident afoot.",
          "trustedDevices": "Trusted clear devices",
          "trustedDevicesHelp": "Only appointed mobile devices may clear without an admin PIN. Use this sparingly.",
          "noMobileDevices": "No mobile app notification devices are appointed.",
          "reminderActions": "Show deeds on SOS / Duress reminders",
          "safety": "Silent duress stayeth calm on common surfaces. Admin-PIN SOS deeds remain and apply to the present incident; trusted no-PIN deeds keep to their own."
        },
        "confirmations": {
          "title": "Action result confirmations",
          "description": "After a notice deed, RUBISE may send, as best it can, a confirmation to the device that tapped.",
          "enable": "Enable action result confirmations",
          "enableHelp": "Confirmations go only to the acting device and never bear submitted PIN words, lest they be betrayed.",
          "accepted": "Send accepted confirmations",
          "rejected": "Send rejected confirmations",
          "expired": "Send expired or no-longer-applies confirmations",
          "silentDuressStyle": "Silent duress confirmation style",
          "silentDuressStyleHelp": "Choose how much to tell when a silent duress deed succeedeth.",
          "bestEffort": "Confirmation is best-effort. It never undoeth a finished deed if the notice faileth.",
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
          "invalid_pin": "A false PIN",
          "pin_required": "Thy PIN is required",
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
          "location_fix_unconfirmed": "The location could not be confirmed"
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
      "description": "Bridge RUBISE Home Alarm state, events, commands, and optional watchman events through Home Assistant MQTT.",
      "general": {
        "enable": "Enable MQTT bridge",
        "status": "MQTT status",
        "baseTopic": "Base topic",
        "baseTopicHelp": "Used as the custom topic prefix. Custom topics that live are not written over.",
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
        "sensorActivityHelp": "Publisheth normalized watchman stirrings only when enabled.",
        "retainState": "Retain state",
        "retainStateHelp": "Keepeth the latest plain alarm state for new hearers.",
        "retainStatus": "Retain status",
        "retainStatusHelp": "Keepeth the latest rich status JSON for new hearers.",
        "retainEvents": "Retain events"
      },
      "commands": {
        "title": "Commands",
        "enable": "Enable command topic",
        "enableHelp": "Permitteth MQTT burdens to ask arm, disarm, and status deeds through the living PIN proof.",
        "commandTopic": "Command topic",
        "requireCode": "Require PIN for commands",
        "requireCodeHelp": "Counselled. PINs are never chronicled nor published.",
        "allowArmWithoutCode": "Allow arm without PIN",
        "allowArmWithoutCodeHelp": "Serveth only when the PIN requirement is disabled.",
        "allowDisarmWithoutCode": "Allow disarm without PIN",
        "allowDisarmWithoutCodeHelp": "Strongly discouraged unless thy broker and network be wholly trusted.",
        "publishResults": "Publish command results",
        "publishResultsHelp": "Publisheth accepted or refused results without showing PIN values.",
        "commandResultTopic": "Command result topic",
        "allowedSources": "Allowed sources",
        "allowedSourcesHelp": "Comma-parted source names. Leave empty to permit any source."
      },
      "sensors": {
        "title": "MQTT Sensors",
        "enableGeneric": "Enable generic sensor event topic",
        "enableGenericHelp": "Taketh normalized JSON watchman events upon the appointed topic.",
        "sensorEventTopic": "Sensor event topic",
        "allowUnknown": "Allow unknown sensors",
        "allowUnknownHelp": "Unknown MQTT watchmen may be chronicled only when this is enabled or auto-promotion is.",
        "autoPromote": "Auto-promote unknown sensors",
        "autoPromoteHelp": "Maketh Sensor Manager records for new MQTT sensor IDs.",
        "ignoreRetained": "Ignore retained sensor events",
        "ignoreRetainedHelp": "Counselled. Retained MQTT watchman messages ought commonly not to rouse alarms.",
        "enableBindings": "Enable MQTT sensor bindings",
        "enableBindingsHelp": "Subscribe to Sensor Manager MQTT state-topic bindings for tended watchmen."
      },
      "tagReaders": {
        "help": "MQTT Tag Readers take scans from appointed MQTT topics. A reader first knoweth a user; any alarm deed yet goeth by the common RUBISE passage.",
        "safety": "Unknown readers and unknown credentials are unheeded. Retained MQTT scan messages are refused and count not as failed PIN tries.",
        "saved": "MQTT tag reader saved.",
        "deleted": "MQTT tag reader deleted.",
        "saveFailed": "The MQTT tag reader could not be saved.",
        "deleteFailed": "The MQTT tag reader could not be struck.",
        "noTopic": "No topic configured",
        "lastScan": "Last scan: {{time}}",
        "defaultName": "MQTT tag reader",
        "readerIdentity": "Reader identity",
        "scanFormat": "Incoming scan format",
        "authenticationBehavior": "Authentication behavior",
        "safetyTiming": "Safety and timing",
        "name": "Reader name",
        "nameHelp": "A friendly name shown in RUBISE Home Alarm.",
        "topic": "MQTT topic",
        "topicHelp": "The very topic to which this reader sendeth tag scans.",
        "payloadFormat": "Payload format",
        "payloadFormatHelp": "Choose whether the reader sendeth the credential as plain words or within a JSON burden. Plain words make the whole burden the credential.",
        "payloadFormats": {
          "plain": "Plain text",
          "json": "JSON"
        },
        "jsonPath": "JSON path",
        "jsonPathHelp": "The JSON field that holdeth the scanned tag or UID.",
        "format": "Credential format",
        "formatHelp": "How RUBISE should read the credential value of this reader.",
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
          "help": "Normalize scanned values ere matching known aliases."
        },
        "operationMode": "Reader mode",
        "modes": {
          "authenticatePending": "Authenticate pending action",
          "identityOnly": "Identify only",
          "directAction": "Direct action"
        },
        "pendingActionHelp": "A sound scan granteth one permitted Smart Alarm Card deed for 30 seconds. Tended panels may also offer a deed first and then ask the scan.",
        "identityOnlyHelp": "Scans know a credential but change not the alarm state.",
        "directActionHelp": "Scans may ask the chosen deed by the common alarm passage.",
        "authenticationPolicy": "Authentication policy",
        "authenticationPolicyHelp": "Choose whether a tag alone sufficeth, or this reader also asketh a PIN.",
        "authPolicies": {
          "tagOnly": "Tag only",
          "tagThenPin": "Tag then PIN"
        },
        "directAction": "Direct action",
        "modeReview": "This reader was set to “{{chosen}}” here ere now, yet still it works as “{{current}}”. Which wouldst thou have?",
        "useMode": "Use: {{mode}}",
        "trustLimit": "Reader trust is too low for this mode. Scans are refused, or do but name the person.",
        "directActionSelectHelp": "The deed to ask when this reader is in Direct action mode.",
        "directActions": {
          "none": "No direct action",
          "armHome": "Arm home",
          "armAway": "Arm away",
          "armNight": "Arm night",
          "disarm": "Disarm"
        },
        "cooldown": "Scan cooldown seconds",
        "cooldownHelp": "Heed not repeated scans of one credential from this reader within this time.",
        "trust": {
          "trusted": "Trusted",
          "untrusted": "Untrusted",
          "enrollmentOnly": "Enrollment only"
        },
        "deleteReader": "Delete reader",
        "empty": "No MQTT tag readers are appointed yet.",
        "add": "Add MQTT tag reader",
        "subscriptionCount": "{{count}} tag reader subscription(s)"
      },
      "diagnostics": {
        "title": "MQTT Diagnostics",
        "description": "Look upon bridge health, subscriptions, received burdens, binding judgements, and the watchman passage without changing the alarm state.",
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
        "noBindings": "No MQTT state bindings are appointed.",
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
        "noEvents": "No MQTT messages have been seen in this diagnostics buffer.",
        "dryRun": "Dry run",
        "simulateRetained": "Evaluate as a retained message",
        "evaluate": "Evaluate",
        "wouldAccept": "This burden would be accepted.",
        "wouldReject": "This burden would be refused.",
        "noPublishNoAlarm": "This rehearsal doth not publish MQTT, amend the watchman, nor touch the alarm.",
        "rawPayload": "Raw payload",
        "escapedPayload": "Escaped payload",
        "hexPreview": "Hex bytes",
        "payloadLength": "Payload length",
        "normalizedPayload": "Normalized payload",
        "expectedValues": "Expected values",
        "mappingResult": "Mapping result",
        "pipelineResult": "Sensor pipeline",
        "submittedToPipeline": "Sent into the common alarm watchman passage",
        "notSubmittedToPipeline": "Not submitted",
        "overviewHelp": "Inspect watchman binding subscriptions, late mapping results, and safe burden diagnostics.",
        "openDiagnostics": "Open Diagnostics",
        "generatedCommands": "Copy-ready test commands",
        "windowsCmd": "Windows Command Prompt",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Windows Command Prompt doth not strip single quotes. Use -m OPEN, not -m 'OPEN', else the apostrophes become part of the MQTT burden.",
        "retained": "retained",
        "notRetained": "not retained",
        "qos": "QoS",
        "durationMinutes": "{{count}} min",
        "bindingMatched": "Matched binding {{id}}",
        "noBindingMatched": "No binding answered this topic",
        "closestTopic": "Closest configured topic: {{topic}}",
        "sensitivePayloadHidden": "Sensitive payload hidden",
        "identicalRepeated": "{{count}} like refused messages were seen; shown as one bounded diagnostic record.",
        "loadFailed": "The MQTT diagnostics could not be fetched.",
        "listenFailed": "The MQTT diagnostics listener would not start.",
        "stopFailed": "The MQTT diagnostics listener would not stop.",
        "evaluateFailed": "This MQTT burden could not be judged.",
        "clearFailed": "The MQTT diagnostics could not be cleared.",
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
          "invalid_payload": "The burden could not be decoded or parsed.",
          "payload_not_mapped": "The normalized value answereth none of this binding's appointed values.",
          "sensor_id_mismatch": "The shared-topic sensor ID belongeth to another binding.",
          "retained_message_ignored": "The retained-message safety policy refused this message.",
          "topic_not_matched": "The topic matcheth not exactly any appointed binding.",
          "internal_error": "The watchman passage failed, yet safely.",
          "state_field_absent": "The message beareth no state field (such as a battery word alone), so the watchman's state is unchanged.",
          "duplicate_state": "The watchman but repeated the state it had told already.",
          "retrigger_suppressed": "A repeat of the same event within the repeat window.",
          "auto_clear": "The watchman returned to clear after its clear delay.",
          "retained_state_only": "A retained message set the present state, yet roused not the alarm."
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
        "enableHelp": "Publish MQTT discovery settings for outer hearers or second Home Assistant houses, if thou wilt.",
        "prefix": "Discovery prefix",
        "publishAlarmPanel": "Publish alarm control panel discovery",
        "publishBinarySensors": "Publish known sensor binary discovery",
        "managedSensorSources": "Managed sensor sources",
        "managedSensorSourcesHelp": "MQTT Discovery showeth RUBISE Home Alarm's tended watchmen, of RF Bridge, MQTT, ESPHome, HA entity-bound, and hand-added kinds.",
        "sourceMqtt": "MQTT sensors",
        "sourceRfBridge": "RF Bridge sensors",
        "sourceEsphome": "ESPHome sensors",
        "sourceHaEntity": "HA entity-bound sensors",
        "sourceManual": "Custom / manual sensors",
        "publishSensorActivity": "Publish per-sensor state topics",
        "publishSensorActivityHelp": "Needed that MQTT discovery binary sensors receive ON and OFF tidings.",
        "retainDiscovery": "Retain discovery configs",
        "retainDiscoveryHelp": "Counselled, that outer hearers keep their discovery settings across rejoinings.",
        "warning": "MQTT Discovery is meant for outer MQTT hearers or second Home Assistant houses. It may make doubled entities if enabled in the same Home Assistant house.",
        "alarmPanelUnavailable": "Alarm discovery is not to be had whilst command handling still needeth sound PIN-aware conduct. It is safe only when MQTT commands are enabled and both arm and disarm are plainly permitted without PINs.",
        "statusWarning": "Discovery warning: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "Alarm panel discovery was skipped ({{value}}).",
          "binary_sensor_state_topics_disabled": "Sensor discovery is on but per-sensor state topics are off, so found watchmen will not update.",
          "skipped_rf_bridge_duplicates": "RF Bridge sensors skipped to avoid duplicate entities: {{value}}.",
          "stale_discovery_clear_failed": "The old discovery settings could not be cleared.",
          "discovery_publish_failed": "Discovery settings that failed to publish: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Test publish",
        "reload": "Reload MQTT bridge",
        "publishDiscovery": "Publish discovery now",
        "clearDiscovery": "Clear discovery configs"
      },
      "warnings": {
        "security": "MQTT commands may govern the alarm. Enable command topics only upon a trusted broker and network.",
        "commands": "Disarm commands ought to require a PIN. Never publish retained command messages.",
        "retainedEvents": "Retained events may confound hearers. Leave this off unless thou knowest thou needest it."
      },
      "status": {
        "available": "available",
        "unavailable": "MQTT unavailable",
        "disabled": "disabled",
        "subscriptions": "{{count}} active subscriptions",
        "lastError": "Last error: {{error}}"
      },
      "errors": {
        "reloadFailed": "The MQTT bridge would not reload.",
        "testPublishFailed": "The MQTT test publish hath failed.",
        "discoveryPublishFailed": "The MQTT discovery publish hath failed.",
        "discoveryClearFailed": "The MQTT discovery clearing hath failed."
      }
    },
    "zonePolicy": {
      "off": "Off",
      "instant": "Instant",
      "delay": "{{seconds}} s to disarm",
      "unassignedWarning": "No zone: this watchman standeth in every mode, with each mode's own delay. Choose thou a zone in Zones.",
      "autoZone": "RUBISE did set {{sensor}} in the {{zone}} zone when first it spake.",
      "changeZone": "Change the zone"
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
      "ecosystemIntro": "Whence doth the sensor send its MQTT messages? RUBISE filleth in topic and values for thee.",
      "inputOff": "MQTT sensor input is off, so MQTT watchmen cannot yet reach the alarm.",
      "presets": {
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Zigbee watchmen through Zigbee2MQTT. Thou mayst import them all at once."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Tasmota switches and inputs wired to a door, window or motion contact."
        },
        "tasmota_rf": {
          "name": "Tasmota RF bridge",
          "description": "433 MHz watchmen heard by a Sonoff RF Bridge running Tasmota."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "ESPHome binary sensors crying to MQTT."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Shelly door, window and motion watchmen, and Shelly inputs."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "433 MHz watchmen heard by an OpenMQTTGateway."
        },
        "rtl_433": {
          "name": "rtl_433",
          "description": "Watchmen heard by an rtl_433 radio receiver."
        },
        "generic": {
          "name": "Other device",
          "description": "Any other device: write the topic to listen upon."
        }
      },
      "fields": {
        "baseTopic": "Zigbee2MQTT base topic",
        "baseTopicHelp": "Commonly zigbee2mqtt.",
        "learnTopic": "Topic to listen to",
        "learnTopicHelp": "For example home/garage/#. A wildcard of the whole broker is not permitted.",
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
        "zigbee2mqtt": "Now trigger the watchman: open the door or window, walk before the motion sensor, or press the button.",
        "tasmota": "Now trigger the watchman: open the door or window, or press the button.",
        "tasmota_rf": "Now trigger the watchman: open the door or press the remote button. RF sensors repeat their code several times; that is their wont.",
        "esphome": "Now trigger the watchman: open the door or window, or walk past the motion sensor.",
        "shelly": "Now trigger the watchman: open the door or window, or walk past the motion sensor.",
        "openmqttgateway": "Now trigger the watchman: open the door or press the remote button.",
        "rtl_433": "Now trigger the watchman: open the door or press the remote button.",
        "generic": "Now trigger the watchman. Devices that send a message appear below."
      },
      "waiting": "Awaiting the watchman…",
      "nothingHeard": "Naught was heard. See to the device kind and listen anew.",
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
      "secondCode": "Another code ({{code}}) came right after this one. If this be a door sensor with parted open and shut codes, use it as the closed code.",
      "doOpposite": "Now do the contrary (close the door or window), that RUBISE may confirm both states.",
      "confirmed": "Both states confirmed.",
      "unconfirmedNote": "But one state was seen. Thou mayst go on, yet see to the values first.",
      "willTurnOnInput": "MQTT sensor input shall be turned on when thou savest.",
      "readiness": {
        "title": "Before you start",
        "allReady": "MQTT is joined and sensor input is on.",
        "blocked": {
          "haMqtt": "Home Assistant's MQTT integration is not yet set up, so RUBISE cannot hear any MQTT device.",
          "broker": "Home Assistant cannot reach thy MQTT broker just now.",
          "input": "MQTT sensor input is off, so MQTT watchmen cannot yet reach the alarm."
        },
        "haMqtt": {
          "label": "Home Assistant MQTT integration",
          "help": "Add the MQTT integration (as by the Mosquitto broker add-on) in Settings → Devices & services.",
          "fix": "Set up MQTT"
        },
        "broker": {
          "label": "Connected to the MQTT broker",
          "help": "See that the broker is running and that the MQTT integration's address, username and password be right.",
          "fix": "Open MQTT settings"
        },
        "input": {
          "label": "RUBISE MQTT sensor input",
          "help": "Turneth on the MQTT bridge and per-sensor bindings."
        }
      },
      "protect": {
        "intro": "How should this watchman guard thy home? The line beneath each choice showeth its deed in each arm mode.",
        "introHazard": "Smoke, leak and CO watchmen commonly send thee word at any hour, rather than sound the burglar alarm.",
        "notify": "Notify me any time",
        "notifyHelp": "Never soundeth the alarm. Sendeth word to {{group}} whene'er it stirreth, armed or no.",
        "none": "No zone",
        "noneHelp": "Not counselled: the watchman counteth in every arm mode, with that mode's own entry delay.",
        "noneWarning": "Without a zone this watchman standeth astir in every arm mode: {{summary}}.",
        "suggested": "Suggested",
        "noTargets": "Nobody is in {{group}} yet, so tidings would go nowhere. Add a phone in Notifications.",
        "noAlarmType": "Buttons and remotes never ring the alarm; employ them in Recipes."
      },
      "test": {
        "sensorAlertsOn": "Sensor Alerts were off and now stand on, that hazard tidings may be sent.",
        "trigger": {
          "stateful": "Now open and shut it once. RUBISE showeth here when it heareth.",
          "moment": "Now trigger it once. RUBISE showeth here when it heareth."
        },
        "triggerMany": "Trigger each watchman once. Each gaineth a tick when RUBISE heareth it.",
        "received": "Received: {{state}}",
        "message": "a message",
        "waiting": "Awaiting the watchman…",
        "policyNotify": "It giveth {{group}} word at any hour and never soundeth the alarm.",
        "policyDelay": "{{mode}}: thou hast {{seconds}} s to disarm ere the alarm soundeth.",
        "policyInstant": "{{mode}}: the alarm soundeth forthwith.",
        "policyOff": "Ignored when armed: {{modes}}."
      },
      "healthParts": {
        "availability": "online/offline",
        "battery": "battery",
        "tamper": "tamper",
        "signal": "signal",
        "none": "none"
      },
      "loadingDevices": "Reading the Zigbee2MQTT device roll…",
      "noDevices": "No served Zigbee2MQTT watchmen were found.",
      "importIntro": "Choose the watchmen to add. Each hath its state field, open and closed values, availability and battery set for thee.",
      "done": "{{count}} sensor(s) added.",
      "errors": {
        "generic": "The MQTT watchman could not be set up.",
        "nameRequired": "Enter a name.",
        "idFormat": "Use lowercase letters, numbers and underscores for the watchman ID.",
        "noActiveValue": "No value was caught for the triggered state.",
        "nothingSelected": "Choose at the least one device.",
        "mqtt_unavailable": "The MQTT bridge is not astir. Turn on the MQTT bridge in MQTT Manager first.",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT answered not. See to the base topic and that Zigbee2MQTT be running.",
        "invalid_base_topic": "The base topic is not a true one.",
        "topic_required": "Write thou a topic to hearken unto.",
        "topic_too_broad": "That topic would hearken to the whole broker. Use a narrower one.",
        "invalid_topic": "The topic is not a true one.",
        "binding_overlap": "Another watchman already useth this topic and value.",
        "sensor_id_exists": "A watchman of this ID liveth already.",
        "unknown_preset": "Unknown device type.",
        "ha_mqtt_not_set_up": "Home Assistant's MQTT integration is not yet set up. Add it in Settings → Devices & services first.",
        "broker_disconnected": "Home Assistant is not joined to the MQTT broker. See to the broker and the MQTT integration.",
        "mqtt_bridge_off": "MQTT sensor input is stilled. Turn it on first.",
        "unknown_zone": "That zone is no more. Choose another.",
        "invalid_protection": "Choose how the watchman should guard thy home."
      }
    },
    "mqttManager": {
      "title": "MQTT Manager",
      "subtitle": "Appoint the optional MQTT Bridge for state publishing, secure commands, watchman event intake, per-sensor bindings, and Discovery.",
      "getStarted": {
        "title": "Get started with MQTT sensors",
        "description": "But a few steps from no MQTT to watchmen that guard thy home.",
        "status": {
          "haMqtt": "Home Assistant's MQTT integration is not yet set up",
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
          "broker": "See the broker is running and the MQTT integration can sign in.",
          "input": "Turneth on the MQTT bridge and per-sensor bindings.",
          "sensors": "The guided setup hearkeneth whilst thou triggerest each watchman.",
          "zones": "A watchman without a zone counteth in every arm mode."
        },
        "fix": {
          "haMqtt": "Set up MQTT",
          "broker": "Open MQTT settings",
          "zones": "Open Zones"
        }
      },
      "sensorsTab": {
        "description": "Watchmen that report through MQTT, with their health. Add watchmen here or in Sensors.",
        "add": "Add MQTT sensor",
        "importZigbee2mqtt": "Import from Zigbee2MQTT",
        "inputOff": "MQTT sensor input is off, so MQTT watchmen are unheeded.",
        "turnOn": "Turn on",
        "listTitle": "MQTT sensors",
        "summary": "Sensors: {{sensors}} · Online: {{online}} · Offline: {{offline}} · Need attention: {{attention}}",
        "empty": "No MQTT watchmen yet. Use Add MQTT sensor.",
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
        "healthHelp": "The online state, battery and silence of MQTT watchmen.",
        "healthSensors": "MQTT sensors",
        "lowBatteryCount": "Low battery",
        "open": "Open MQTT sensors"
      },
      "commandsProtocol": {
        "title": "Command format",
        "help": "Choose what the command topic accepteth.",
        "strict": "Strict (RUBISE)",
        "compatible": "Compatible",
        "strictHelp": "Every arm or disarm must bear a request ID and an expiry hour. Repeated or late messages are refused. Use this for thine own automations and RUBISE devices.",
        "compatibleHelp": "Taketh what common MQTT alarm keypads send: plain ARM_AWAY or DISARM, or JSON with command and code. Use this for Home Assistant's MQTT alarm panel, Alarmo-style keypads and wall tablets.",
        "compatibleRisk": "Any that may publish to this topic may try commands. Disarm ever needeth a code in this mode, and false codes count toward the PIN lockout. Guard thy broker with username and password.",
        "payloadNames": "Command names (leave empty for the common names)",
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
        "stateNamesHelp": "Leave empty to publish Home Assistant's state names (armed_away, disarmed…). Name one only if thy keypad looketh for another.",
        "disarmNeedsCode": "In compatible mode, disarming ever needeth a code."
      },
      "modern": {
        "summary": "MQTT operational summary",
        "section": "MQTT Manager section",
        "subscriptions": "Subscriptions",
        "attention": "Craveth thy heed",
        "overviewDescription": "Look upon bridge health, outbound publishing, inbound governance, and safety settings at a glance.",
        "bridgeHealth": "Bridge health",
        "bridgeHealthHelp": "Home Assistant MQTT availability and the present RUBISE connection summed.",
        "outbound": "Outbound publishing",
        "outboundHelp": "State and event channels RUBISE publisheth.",
        "inbound": "Inbound features",
        "inboundHelp": "Commands, watchman events, bindings, and credential readers RUBISE accepteth.",
        "security": "Security posture",
        "securityHelp": "Weighty guards and discovery manners at thy choice.",
        "attentionHelp": "Settings or runtime matters worth thy pondering.",
        "noAttention": "No MQTT settings warnings crave thine eye.",
        "publishingDescription": "Choose which RUBISE state and event streams go forth, and how retained state is handled.",
        "commandsDescription": "Govern the alarm by a trusted MQTT command topic through the living authorization passage.",
        "sensorsDescription": "Receive normalized watchman events and tend per-sensor MQTT state bindings.",
        "tagReadersDescription": "Tend trusted MQTT credential readers without showing credential values.",
        "discoveryDescription": "Publish optional Home Assistant MQTT Discovery entities and choose fitting tended watchman sources.",
        "advancedDescription": "Look upon the present schema, topic registry, and safe burden examples.",
        "schemaHelp": "The present RUBISE MQTT schema and appointed topic registry.",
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
        "mqttUnavailable": "To make MQTT ready, set Home Assistant's MQTT integration with a broker, then use Reload MQTT bridge here.",
        "commandTopicEnabled": "MQTT commands may govern the alarm. Use this only with a trusted broker and network.",
        "commandsWithoutPin": "Commands without PIN are less safe. Require a PIN unless the source be wholly trusted.",
        "disarmWithoutPin": "Disarm without PIN is unsafe unless thy broker and network be strictly trusted.",
        "genericSensorEvents": "Generic MQTT sensor events enter the common alarm watchman passage.",
        "unknownSensors": "Unknown MQTT watchmen are permitted. Ponder source names and IDs with care.",
        "autoPromoteSensors": "Auto-promote may make tended watchmen from new MQTT IDs.",
        "retainEvents": "Retained event messages may confound hearers and ought commonly to stay disabled.",
        "discoveryEnabled": "MQTT Discovery is deep craft and may make doubled entities in this Home Assistant house."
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
      "description": "Register the RUBISE card resource, copy dashboard templates, and tend fallback defaults for barely set cards.",
      "sections": {
        "appearance": {
          "title": "Fallback card appearance",
          "description": "Govern how the RUBISE alarm card appeareth on dashboards."
        },
        "content": {
          "title": "Fallback dashboard content",
          "description": "Choose how much watchman news the card telleth."
        },
        "keypad": {
          "title": "Fallback keypad and PIN",
          "description": "Appoint how the card asketh and showeth the PIN."
        },
        "setup": {
          "title": "Smart card setup",
          "description": "Register the custom card resource and ponder the hand setup guidance."
        },
        "manual": {
          "title": "Manual setup",
          "description": "Copy the resource URL or card YAML if thou wouldst set up the card thyself."
        }
      },
      "setupGuidance": {
        "title": "Setup guidance",
        "description": "Register the resource, restart or reload Home Assistant, then add and shape each RUBISE card from the dashboard card editor.",
        "perCard": "Each dashboard card may hold its own lay, size, theme, keypad manner, and watchman display.",
        "globalFallback": "House settings are but fallback defaults. Each card's own settings come first."
      },
      "templates": {
        "title": "Card templates",
        "description": "Copy a starting YAML configuration for diverse dashboard kinds.",
        "standard": "Standard dashboard card",
        "mobile": "Mobile compact card",
        "wall": "Tablet / wall panel card",
        "monitor": "Sensor monitor card",
        "compatibility": "Compatibility card",
        "copy": "Copy YAML",
        "copied": "Copied"
      },
      "everyday": {
        "description": "Defaults for every RUBISE card. A card may overrule them in its dashboard editor."
      },
      "globalFallback": {
        "title": "Global fallback defaults",
        "description": "Used only when a RUBISE card nameth no settings of its own. Appoint each card from the dashboard editor for each device's lay.",
        "advanced": "Advanced fallback defaults"
      },
      "smartSetup": {
        "title": "Smart RUBISE Home Alarm Card",
        "description": "Register the RUBISE custom card resource, then restart or reload Home Assistant ere thou addest the card to thy dashboard.",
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
          "refreshNotice": "The resource is registered. Restart or reload Home Assistant ere thou addest the RUBISE card in the dashboard editor.",
          "reloadNotice": "Restart or reload Home Assistant ere thou addest the RUBISE card in the dashboard editor.",
          "refreshHelp": "If the card appear not in the picker, restart or reload Home Assistant and open the dashboard editor anew.",
          "refreshButton": "Reload Home Assistant",
          "refreshConfirm": "Wilt thou reload Home Assistant now? Unsealed dashboard edits may be lost."
        },
        "suggestions": {
          "title": "Setup suggestions",
          "expert": {
            "title": "Expert",
            "description": "Register the card resource, then set the card by thine own hand upon any dashboard."
          },
          "recommended": {
            "title": "Recommended",
            "description": "Let the RUBISE smart card be thy chief alarm card. Set it upon Overview by hand once the resource is registered. Thou mayst remove or hide the default Home Assistant alarm card thyself, if thou wouldst see but one."
          },
          "compatibility": {
            "title": "Compatibility",
            "description": "Use both cards. Keep the default Home Assistant alarm card in view, and set the RUBISE smart card beside it."
          }
        },
        "manual": {
          "title": "Manual card setup",
          "subtitle": "The resource URL and a sample YAML, for those who set it up by hand.",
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
        "description": "Register the RUBISE card resource, restart or reload Home Assistant, then add and fashion each RUBISE card from the dashboard card editor.",
        "guidance": "Each dashboard card may have its own layout, size, theme, keypad manner, and watchman display. The card's own ordinances take precedence."
      }
    },
    "notificationDependencyHealth": {
      "notifications": "{{count}} notification roads are touched by struck devices. Ponder restoration or replace the roads.",
      "sos": "{{count}} SOS delivery or trusted-device ties are touched by struck devices. Security authority needeth approval by hand anew.",
      "recipes": "{{count}} Smart Arm notification or Quick Arm ties are touched by struck devices.",
      "action": "Review removed devices",
      "sos_one": "{{count}} SOS delivery or trusted-device tie is touched by struck devices. Security authority needeth approval by hand anew."
    }
  },
  "history": {
    "title": "Alarm History",
    "subtitle": "Event chronicle · watchman stirrings · replay",
    "panelFailed": "The Alarm History panel failed to load",
    "loading": "Loading...",
    "failedToLoad": "Failed to load",
    "failedToLoadData": "The data could not be fetched",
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
      "family": "Changeth panel faces, borders, accents, charts, and chosen controls without changing what events mean.",
      "semantic": "Keepeth alarm, watchman, and user colours apart, that event kinds be known at once.",
      "themed": "Lendeth the chosen theme's colour to event accents, yet keepeth labels, icons, and readable text."
    },
    "eventColorModes": {
      "semantic": "Keep category colors",
      "themed": "Match selected theme"
    },
    "noDataTitle": "No data yet",
    "noDataDetail": "Events shall appear here as thy alarm system playeth on.",
    "newActivity": "New alarm stirring is perceived",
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
      "command_pin_cancelled": "Thy PIN entry is cancelled",
      "history_purge_recoverable": "History purged",
      "history_cleanup": "History cleanup",
      "history_restore": "History restored",
      "history_recovery_deleted": "Recovery snapshot deleted",
      "history_settings_update": "History settings updated",
      "armed_with_open_sensors": "Armed with open sensors",
      "entry_delay_started": "Final grace hath begun.",
      "configuration_updated": "Configuration updated",
      "configuration_auto_configured": "Sensor set up automatically",
      "configuration_created": "Configuration item created",
      "configuration_deleted": "Configuration item deleted",
      "tag_run": "Tag employed"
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
      "noMatchingEvents": "No events answer the present filters.",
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
      "noTriggers": "No alarm triggers are chronicled yet.",
      "noSubEvents": "No lesser events are chronicled."
    },
    "sensors": {
      "noActivity": "No watchman stirrings are chronicled yet."
    },
    "users": {
      "noActivity": "No user deeds are chronicled yet.",
      "correctPinLockout": "Correct PIN - lockout enforced",
      "failedAttemptBefore": "{{count}} failed try ere the true code",
      "failedAttemptsBefore": "{{count}} failed tries ere the true code",
      "timestamp": "Timestamp",
      "userId": "User ID",
      "details": "Details",
      "pinEntered": "PIN entered",
      "digits": "{{count}} digits",
      "note": "Note",
      "validPinRejected": "A true PIN refused: the system lockout standeth",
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
      "noData": "No watchman data is to be had for the heatmap.",
      "activeSensors": "Active sensors",
      "activeInRange": "Active in range",
      "events": "Events",
      "anomalies": "Anomalies",
      "trackedAnalytics": "Tracked analytics",
      "hiddenRows": "Hidden rows",
      "days": "{{count}} days",
      "sensor": "Sensor",
      "showAllAnalytics": "Show all analytics rows",
      "showAllAnalyticsHelp": "Show tracked analytics rows even when the watchman stirred not in the chosen span.",
      "hide": "Hide",
      "hideFromHeatmap": "Hide from heatmap",
      "noActivityInRange": "No watchmen stirred within the chosen {{days}} days. Use Show all analytics rows to ponder older tracked ones.",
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
      "description": "Sweep old deeds, tend keeping, and regain late upkeep changes. Timeline remaineth the chief history view.",
      "adminPin": "Admin PIN",
      "adminPinAction": "Admin PIN for protected actions",
      "adminPinActionHelp": "Required to save settings, play cleanup, sweep the seen history, or restore snapshots. Previews need no PIN.",
      "pinRequired": "Enter an admin PIN to perform this guarded deed.",
      "retention": {
        "title": "Retention policy",
        "description": "Choose how long RUBISE keepeth the seen history and recovery snapshots. Keeping is held to 30 days or more, save that security events may be kept for ever with -1.",
        "security": "Security events retention days",
        "foreverHint": "Use -1 to keep security events for ever. Any other value is kept at 30 days or more.",
        "minimumHelp": "At least 30 days.",
        "sensorActivity": "Sensor activity retention days",
        "heatmap": "Heatmap analytics retention days",
        "recovery": "Recoverable purge days",
        "recoveryHelp": "At least 30 days. Recovery snapshots lapse by this keeping policy and are not struck by hand here.",
        "flushInterval": "Save history every (seconds)",
        "flushIntervalHelp": "2-60 seconds; the custom is 10. A loss of power may lose unsaved history of mere tidings. Security counters and receipts are saved forthwith.",
        "mergeInterval": "Merge history every (minutes)",
        "mergeIntervalHelp": "1-1440 minutes; the custom is 15. Journal saves go on through merges.",
        "rfLearningHelp": "These spans serve also for RF learning. History keeping striketh no RF training data."
      },
      "heatmapDisplay": {
        "title": "Heatmap display",
        "description": "Govern which analytics rows show in the Heatmap without striking history or watchman analytics.",
        "explanation": "The Heatmap now showeth of custom the watchmen that stirred within the chosen span. Hidden rows are hidden only from view; alarm history and heatmap analytics abide till keeping cleanup sweep them.",
        "analyticsRetentionHelp": "Heatmap analytics keeping is ruled by the policy above, and is apart from the 7/14/30 day Heatmap view.",
        "hiddenTitle": "Hidden heatmap rows",
        "hiddenEmpty": "No heatmap rows are hidden from thee.",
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
        "sensorActivityHelp": "Sweepeth old watchman stirring rows from Timeline and Sensors.",
        "heatmapAnalytics": "Heatmap analytics",
        "heatmapAnalyticsHelp": "Sweepeth old watchman profile analytics from the Heatmap.",
        "securityEvents": "Security events",
        "securityEventsHelp": "Includeth alarm triggers and user and admin audit rows. Use only for upkeep done of purpose."
      },
      "cleanup": {
        "title": "Cleanup assistant",
        "description": "Preview old records ere cleanup. A recovery snapshot is made ere anything is removed.",
        "olderThan": "Remove records older than days",
        "olderThanHelp": "At least 14 days. Preview first to confirm exactly what shall be removed.",
        "securityWarning": "Security history is tender to audit. Include it only when thou dost mean to sweep old alarm and user records.",
        "confirmSecurity": "I understand this cleanup taketh in security events.",
        "fullWarning": "This cleanup would remove all History now seen. Use it only when thou dost mean a purge in earnest.",
        "confirmFull": "I understand this cleanup shall remove all History now seen."
      },
      "purge": {
        "title": "Recoverable purge",
        "description": "Sweep the seen History forthwith, yet keep a recovery snapshot for the appointed window.",
        "warning": "This hideth the present History records at once. A recovery snapshot is kept a while, that thou mayst restore it from this tab.",
        "confirm": "I understand this shall sweep the seen History now.",
        "confirmHelp": "The recovery snapshot abideth till the keeping policy lapse it.",
        "quotaTitle": "Monthly purge limit",
        "quotaHelp": "{{remaining}} of {{limit}} recoverable purges remain for {{month}}.",
        "quotaBlocked": "The month's recoverable purge bound is reached. New purge snapshots are barred till next month."
      },
      "preview": {
        "title": "Preview",
        "cutoff": "{{total}} item(s) would be touched, being older than {{days}} days.",
        "total": "{{total}} item(s) would be affected."
      },
      "recovery": {
        "title": "Recovery snapshots",
        "description": "Snapshots are made ere a recoverable purge or cleanup and lapse of themselves.",
        "snapshotTitle": "Snapshot {{id}}",
        "created": "Created {{time}}",
        "expires": "Expires {{time}}",
        "additiveHelp": "Restore is additive: it mergeth recovered rows into present History without replacing newer entries.",
        "retentionManagedHelp": "Snapshots are removed only by the keeping policy, not from this upkeep display.",
        "empty": "No recovery snapshots are at hand."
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
        "purgeComplete": "The seen history is swept away, and recovery is at hand.",
        "cleanupComplete": "The history cleanup is done.",
        "restoreComplete": "Recovery snapshot restored.",
        "snapshotDeleted": "Recovery snapshot deleted.",
        "heatmapSensorUnhidden": "Heatmap row restored."
      },
      "errors": {
        "noHass": "The Home Assistant API is not yet ready.",
        "loadFailed": "The history upkeep data could not be fetched.",
        "saveFailed": "The history settings could not be saved.",
        "previewFailed": "The upkeep deed could not be previewed.",
        "purgeFailed": "The seen history could not be swept.",
        "cleanupFailed": "The cleanup could not be played.",
        "restoreFailed": "The recovery snapshot could not be restored.",
        "deleteFailed": "The recovery snapshot could not be struck.",
        "heatmapDisplayFailed": "The heatmap display settings could not be amended."
      }
    },
    "calendar": {
      "previousMonth": "Previous month",
      "nextMonth": "Next month",
      "close": "Draw the Curtain",
      "latest": "Latest",
      "activeDaySingular": "{{count}} day astir this month",
      "activeDayPlural": "{{count}} days astir this month",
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
      "description": "Choose the days and item kinds ere the print preview is made.",
      "allDays": "All days",
      "latest7": "Latest 7 days",
      "latest30": "Latest 30 days",
      "clearDays": "Clear days",
      "allTypes": "All {{type}}",
      "clearTypes": "Clear {{type}}",
      "daysHelp": "Trim the archive to but the dates thou dost truly want upon paper.",
      "typesHelp": "Keep only the row kinds that matter for this report.",
      "noFilters": "This tab offereth no further print sifting, so the whole view shall be printed.",
      "cancel": "Stay Thy Hand",
      "print": "Print",
      "defaultRecentNote": "The latest 7 days stand chosen, that the print preview stay light. Turn to all days whene'er thou wouldst have the whole archive.",
      "allRowsSummary": "All rows from the current tab",
      "allDaysSummary": "all days",
      "allTypesSummary": "all item types",
      "unableToPrepare": "The print filters could not be made ready",
      "printFailed": "Print failed",
      "noDataForView": "No data for this view as yet.",
      "documentTitle": "Alarm History - {{title}}",
      "eventLog": "RUBISE Home Alarm event log",
      "printed": "Printed {{time}}",
      "rows": "Rows: {{count}}",
      "footer": "Wrought by the RUBISE Home Alarm History panel."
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
      "title": "🚨 Peril Bell Hath Rung!",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Peril Bell Hath Rung!",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "entry_delay_started": {
      "title": "Final grace hath begun.",
      "message": "{{sensor_name}} was opened whilst {{alarm_state_label}}. Disarm within {{remaining_text}} to stay the alarm."
    },
    "entry_delay_started_actionable": {
      "title": "Final grace hath begun.",
      "message": "{{sensor_name}} was opened whilst {{alarm_state_label}}. Disarm within {{remaining_text}} to stay the alarm."
    },
    "alarm_armed": {
      "title": "🔒 The Watch Standeth Set",
      "message": "Mode: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 The Watch Standeth Set",
      "message": "{{user_name}} hath set the watch · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 The Watch Is Dismissed",
      "message": "The system standeth disarmed"
    },
    "alarm_disarmed_by": {
      "title": "🔓 The Watch Is Dismissed",
      "message": "{{user_name}} hath dismissed the watch"
    },
    "failed_pin": {
      "title": "⚠️ False PIN Offered",
      "message": "Some stranger may seek entry"
    },
    "locked_out": {
      "title": "🔒 The System Is Barred",
      "message": "Too many attempts. Thou art barred for {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "SOS / Duress: A Cry of Peril!",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "An SOS emergency is afoot",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "An SOS emergency is afoot",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Thy disarm is accepted",
      "message": "By thy notice, the alarm was disarmed."
    },
    "alarm_action_disarm_rejected": {
      "title": "Thy disarm is refused",
      "message": "By thy notice, the alarm could not be disarmed."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "The entry delay is disarmed",
      "message": "The entry-delay warning is now disarmed."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "The entry delay disarm is refused",
      "message": "By thy notice, the entry-delay warning could not be disarmed."
    },
    "sos_action_clear_accepted": {
      "title": "The SOS is cleared",
      "message": "The peril hath passed: SOS cleared."
    },
    "sos_action_clear_rejected": {
      "title": "The SOS clearing is refused",
      "message": "The SOS incident could not be cleared, alas; the peril remaineth."
    },
    "sos_action_acknowledge_accepted": {
      "title": "The SOS is acknowledged",
      "message": "The SOS incident hath been acknowledged. Clear it when the emergency is resolved."
    },
    "sos_action_acknowledge_rejected": {
      "title": "The SOS acknowledgement is refused",
      "message": "The SOS incident could not be acknowledged, alas; the peril remaineth."
    },
    "notification_action_expired": {
      "title": "The deed hath lapsed",
      "message": "This no-PIN notice hath lapsed. Open RUBISE Home Alarm to learn the present state."
    },
    "notification_action_no_longer_applies": {
      "title": "The deed no longer serveth",
      "message": "This notice doth no longer match the present alarm or incident."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "A swift arming awaiteth thee",
      "message": "{{departure_entity_name}} hath quit Home. Tap to set the watch in {{mode_label}}."
    },
    "smart_arm_confirmation": {
      "title": "Shall the watch be set?",
      "message": "{{rule_name}} doth ask to set the watch in {{mode_label}}."
    },
    "phone_departure_arm_success": {
      "title": "The watch is set: {{mode_label}}",
      "message": "The watch was set by a phone's departure at {{time}}, after {{departure_subjects}} did quit the house, as thou seest."
    },
    "phone_departure_arm_blocked": {
      "title": "The arming deed was not performed",
      "message": "The watch already standeth in {{current_mode}}. Disarm and arm anew to change the mode."
    },
    "phone_departure_arm_failed": {
      "title": "The departure arming hath failed",
      "message": "{{mode_label}} could not be asked after the departure. Reason: {{reason_label}}. So standeth the chronicle."
    },
    "phone_departure_arm_skipped": {
      "title": "The departure arming was passed over",
      "message": "{{profile_name}} did not ask for arming. Reason: {{reason_label}}. So standeth the chronicle."
    },
    "arm_request_already_armed": {
      "title": "The arming deed was not performed",
      "message": "The watch already standeth in {{current_mode}}. Disarm and arm anew to change the mode."
    },
    "sensor_anomaly": {
      "title": "⚠️ A Watchman Is Mute",
      "message": "{{sensor}} hath not stirred for {{days}} days"
    },
    "sensor_offline": {
      "title": "📴 A Watchman Is Gone",
      "message": "{{sensor}} hath ceased to report"
    },
    "sensor_battery_low": {
      "title": "🪫 The Battery Waneth",
      "message": "The watchman {{sensor}} runneth low of battery"
    },
    "sensor_tamper": {
      "title": "⚠️ Foul Play Upon a Watchman",
      "message": "{{sensor}} doth report tampering"
    },
    "sensor_alert": {
      "title": "⚠️ A Watchman Crieth",
      "message": "{{sensor}} hath marked movement"
    },
    "sensor_alert_open": {
      "title": "⚠️ A Watchman Crieth",
      "message": "{{sensor_name}} hath been opened"
    },
    "sensor_alert_motion": {
      "title": "⚠️ A Watchman Crieth",
      "message": "{{sensor_name}} hath marked motion"
    },
    "sensor_alert_water": {
      "title": "⚠️ A Watchman Crieth",
      "message": "{{sensor_name}} hath found water"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ A Watchman Crieth",
      "message": "{{sensor_name}} hath found smoke"
    },
    "sensor_alert_gas": {
      "title": "⚠️ A Watchman Crieth",
      "message": "{{sensor_name}} hath found gas"
    },
    "sensor_alert_test": {
      "title": "🧪 A rehearsal cry",
      "message": "A rehearsal of {{rule_name}}. The alarm was not triggered."
    },
    "alarm_still_active": {
      "title": "🚨 Peril Bell Yet Soundeth!",
      "message": "The alarm hath been sounding for {{duration_text}}."
    },
    "alarm_still_triggered_reminder": {
      "title": "Peril bell yet soundeth!",
      "message": "The alarm hath been triggered for {{duration_text}}. Last watchman to cry: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Peril bell yet soundeth!",
      "message": "The alarm hath been triggered for {{duration_text}}. Last watchman to cry: {{sensor}}."
    },
    "alarm_escalation": {
      "title": "The peril groweth",
      "message": "The alarm yet soundeth after {{duration_text}}."
    },
    "sos_still_active_reminder": {
      "title": "The SOS incident is not yet ended; the peril remaineth",
      "message": "Incident {{incident_id}} hath been afoot for {{duration_text}}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "The SOS incident is not yet ended; the peril remaineth",
      "message": "Incident {{incident_id}} hath been afoot for {{duration_text}}."
    },
    "duress_still_active_reminder": {
      "title": "The SOS incident is not yet ended; the peril remaineth",
      "message": "Incident {{incident_id}} hath been afoot for {{duration_text}}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "The SOS incident is not yet ended; the peril remaineth",
      "message": "Incident {{incident_id}} hath been afoot for {{duration_text}}."
    },
    "sos_escalation": {
      "title": "The SOS cry groweth louder",
      "message": "An SOS / Duress incident is yet afoot after {{duration_text}}."
    },
    "duress_escalation": {
      "title": "The SOS cry groweth louder",
      "message": "An SOS / Duress incident is yet afoot after {{duration_text}}."
    },
    "alarm_action_silence_accepted": {
      "title": "The siren is hushed",
      "message": "The siren is hushed, yet the alarm is still triggered."
    },
    "alarm_action_silence_rejected": {
      "title": "The siren is not hushed",
      "message": "By thy notice, the siren could not be hushed."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ The Watch Is Set With Portals Open",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Card size",
        "description": "Scale the Overview alarm card to suit thy dashboards, tablets, or wall panels.",
        "custom": "Custom size",
        "percent": "{{value}}%"
      },
      "sos": {
        "title": "SOS / Duress display",
        "description": "Appoint how the Smart Alarm Card doth show emergencies afoot. Silent duress lieth hidden unless thou dost expressly enable it.",
        "showSosIncidents": {
          "label": "Show SOS incidents",
          "description": "Show on the card any visible SOS or loud panic incident."
        },
        "showDuressIncidents": {
          "label": "Show duress incidents",
          "description": "Show silent duress incidents upon this card. Leave it off for shared or public dashboards."
        },
        "showButton": {
          "label": "Show visible SOS button",
          "description": "Addeth a hold-to-confirm SOS button. It is disabled from the first, lest a panic be raised by mischance."
        },
        "holdSeconds": {
          "label": "SOS button hold time",
          "description": "How long thou must hold the visible SOS button ere confirmation appeareth."
        },
        "showAcknowledge": {
          "label": "Show acknowledge action",
          "description": "Permit the card to acknowledge incidents afoot, when the backend's policy doth allow it."
        },
        "showClear": {
          "label": "Show clear action",
          "description": "Permit the card to clear incidents afoot, when the backend's policy doth allow it."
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
      "title": "Confirm thy command",
      "prompt": "Prithee, offer a valid PIN to confirm {{action}}.",
      "cancel": "Stay Thy Hand",
      "ok": "OK",
      "timeout": "The curtain falleth in {{seconds}}s",
      "accepted": "Thy command is accepted",
      "cancelled": "Thy PIN entry is cancelled",
      "expired": "Thy PIN entry hath timed out",
      "invalidPin": "A false PIN",
      "lockedOut": "Locked out",
      "commandRejected": "The command is refused"
    },
    "layouts": {
      "monitorLabel": "Sensor monitor",
      "recentCount": "{{count}} recent"
    },
    "sos": {
      "title": "An SOS incident is afoot",
      "duressTitle": "An emergency is afoot",
      "active": "Active",
      "acknowledged": "Acknowledged",
      "activeFor": "afoot for {{time}}",
      "source": "Source: {{source}}",
      "acknowledge": "Acknowledge",
      "acknowledgeWithPin": "Acknowledge with PIN",
      "clear": "Clear",
      "clearWithPin": "Clear with PIN",
      "acknowledgeCommand": "Acknowledge the SOS incident",
      "clearCommand": "Clear the SOS incident",
      "noActiveIncident": "No SOS incident is afoot",
      "button": "SOS",
      "buttonAria": "Hold to raise the SOS emergency cry",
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
      "ready": "{{user}} is made known",
      "nextAction": "The next permitted arm or disarm deed shall use this credential."
    },
    "status": {
      "lastActivityLabel": "Last activity:",
      "lastActivityShortLabel": "Last:"
    },
    "more": {
      "showAll": "Show all",
      "back": "Back",
      "close": "Draw the Curtain",
      "recentActivityTitle": "Recent deeds",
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
        "description": "An image URL, if thou wilt. Should it fail, the RUBISE emblem playeth its part."
      },
      "hiddenAction": {
        "title": "Hidden action",
        "enabled": "Enable hidden action",
        "description": "A hidden gesture, if thou wilt, for cries of emergency/SOS, with no SOS button upon the stage.",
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
        "confirm": "Require thy confirmation",
        "disarmWarning": "If Disarm doth open PIN confirmation, appoint a keypad-button gesture as an understudy."
      }
    },
    "hiddenAction": {
      "ready": "The deed is ready",
      "confirm": "Confirm",
      "cancel": "Stay Thy Hand",
      "sent": "The deed is sent",
      "failed": "The deed hath failed",
      "prompt": "Confirm this deed, or stay thy hand."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Smart RUBISE Home Alarm Card",
      "description": "Register the RUBISE custom card resource, then restart or reload Home Assistant ere thou addest the card to thy dashboard.",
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
        "refreshNotice": "The resource is registered. Restart or reload Home Assistant ere thou addest the RUBISE card in the dashboard editor.",
        "reloadNotice": "Restart or reload Home Assistant ere thou addest the RUBISE card in the dashboard editor.",
        "refreshHelp": "If the card appear not in the picker, restart or reload Home Assistant and open the dashboard editor anew.",
        "refreshButton": "Reload Home Assistant",
        "refreshConfirm": "Wilt thou reload Home Assistant now? Unsealed dashboard edits may be lost."
      },
      "suggestions": {
        "title": "Setup suggestions",
        "expert": {
          "title": "Expert",
          "description": "Register the card resource, then set the card by thine own hand upon any dashboard."
        },
        "recommended": {
          "title": "Recommended",
          "description": "Let the RUBISE smart card be thy chief alarm card. Set it upon Overview by hand once the resource is registered. Thou mayst remove or hide the default Home Assistant alarm card thyself, if thou wouldst see but one."
        },
        "compatibility": {
          "title": "Compatibility",
          "description": "Use both cards. Keep the default Home Assistant alarm card in view, and set the RUBISE smart card beside it."
        }
      },
      "manual": {
        "title": "Manual card setup",
        "subtitle": "The resource URL and a sample YAML, for those who set it up by hand.",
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
      "description": "Register the RUBISE card resource, restart or reload Home Assistant, then add and fashion each RUBISE card from the dashboard card editor.",
      "guidance": "Each dashboard card may have its own layout, size, theme, keypad manner, and watchman display. The card's own ordinances take precedence."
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
      "capacityWarning": "Storage may reach its journal reserve ere 7 days pass.",
      "pendingMutations": "Pending {count}; estimated size {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "The export fitteth the importer's bounds.",
      "importWarning": "The export nigh passeth or passeth the importer's bounds, or its fitness is unknown.",
      "importNearLimit": "The export fitteth, yet standeth nigh an importer size bound.",
      "importIncompatible": "The export meeteth not the importer's present bounds or schema.",
      "importUnknown": "Export fitness is unknown, for the HTTP bound is not to be had."
    }
  }
};
