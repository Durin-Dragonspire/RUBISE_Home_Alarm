export default {
  "cameras": {
    "title": "Spyglasses",
    "intro": "Use camera spottin's as alarm snitches and alerts. Home Assistant runs the live picture.",
    "monitor": "Watch",
    "manage": "Mind",
    "noPreview": "No peek yet",
    "refreshPreview": "Freshen still",
    "eventStills": "Spottin' stills",
    "eventStillAlt": "Camera spottin' still",
    "captureQueued": "Still shot queued.",
    "captureFailed": "Capture flopped",
    "captureInterval": "Auto peek",
    "captureOnDetection": "Snap a still on this spottin'",
    "previewOff": "Auto peek off",
    "genericMediaOnly": "Generic Camera sends video, not spottin' events. State 'idle' don't mean motion or a person. Add a vendor or ONVIF spottin' source, or pick an HA entity below.",
    "availableDetectionSources": "Home Assistant spottin' sources",
    "chooseDetectionSource": "Pick a spottin' source",
    "sameDevice": "Same gear",
    "sameDeviceSources": "unmapped sources on this HA gear",
    "noPublishedSources": "Home Assistant has no spottin' entities. A camera feed alone can't spot folk.",
    "catalogSafety": "New sources start as notes only. Pick an exact person source and alarm deck before alarm use.",
    "refreshPartial": "Change may be buried, but camera status wouldn't freshen. Refresh the page before retryin'.",
    "snapshotSourceFailed": "Home Assistant couldn't grab a still. Check the camera's Still Image URL or stream source there.",
    "snapshotNotSupported": "This camera has no workin' snapshot source. Rig a still-image maker in Home Assistant or use ONVIF snapshots.",
    "detectedAt": "Spotted",
    "capturedAt": "Snapped",
    "noEventStills": "No spottin' stills",
    "previous": "Back",
    "next": "Onward",
    "seconds": "ticks",
    "off": "Off",
    "actionsMore": "More deeds",
    "overview": "Crow's Nest",
    "diagnostics": "Ship's surgeon",
    "access": "Pocket spyin'",
    "mobileAccess": "Who can peek at this camera",
    "mobileAccessMode": "Peekin' rules",
    "mobileAccessAllow": "Allowed crew",
    "mobileAccessDeny": "Barred crew",
    "mobileControls": "Mobile camera helm",
    "mobileAccessModes": {
      "all": "All pocket profiles",
      "restricted": "Picked crew only",
      "admin_only": "Captains only"
    },
    "discover": "Find cameras",
    "addManual": "Add spyglass source",
    "add": "Mind camera",
    "managed": "Spyglasses looked after",
    "candidates": "Home Assistant spyglasses",
    "detections": "Spottin' channels",
    "alarmSensors": "Spyglass Snitches",
    "alertOnly": "Holler only",
    "attention": "Need swabbin'",
    "available": "Ready",
    "unavailable": "Off sailing",
    "configure": "Rig",
    "openCamera": "Open spyglass",
    "test": "Test spottin's",
    "stopTest": "Stop test",
    "testObserved": "Spottin's seen",
    "save": "Bury it",
    "saved": "Camera setup buried.",
    "close": "Shut it",
    "working": "Workin'...",
    "empty": "No cameras minded yet.",
    "noDetections": "No spottin' sources rigged. Add a supported Home Assistant entity.",
    "noMedia": "No spyglass entity",
    "cameraEntity": "Home Assistant camera entity (optional)",
    "detectionSource": "Spottin' entity",
    "sourceEventType": "Source event kind",
    "addDetection": "Add spottin' source",
    "addCatalogDetection": "Add from catalogue",
    "addManualDetection": "Add by hand",
    "onvifTopic": "ONVIF event topic",
    "onvifItem": "ONVIF event item (exact input, e.g. ishuman)",
    "unknownTopics": "Unmapped ONVIF topics",
    "mapTopic": "Add as notes",
    "onvif": {
      "title": "Add straight ONVIF camera",
      "host": "Local camera IP address",
      "port": "ONVIF port",
      "username": "Username",
      "password": "Secret word",
      "name": "Display name (optional)",
      "test": "Test link",
      "add": "Add spyglass",
      "relink": "Re-moor ONVIF camera",
      "discover": "Find local cameras",
      "select": "Use this spyglass",
      "probeReady": "Link proven",
      "profiles": "media profiles",
      "topics": "event topics",
      "ptzAvailable": "PTZ ready",
      "ptzUnavailable": "No PTZ skill",
      "ptzControls": "Spyglass pan, tilt and zoom",
      "left": "Pan to port",
      "right": "Pan to starboard",
      "up": "Tilt aloft",
      "down": "Tilt below",
      "zoom_in": "Spy closer",
      "zoom_out": "Spy wider",
      "safeDefaults": "Event topics start as notes only. Pick an alarm input yerself after enrollin'.",
      "clockProblem": "The spyglass's clock be wrong or can't be read, so RUBISE ignores its sightings. Set the spyglass's date and time, then check a live sighting.",
      "haTransportGuidance": "In Home Assistant, open Settings > Devices & services > ONVIF > Configure. For Tapo C200, try RTSP transport UDP first; UDP multicast also sent Person events in one test, TCP/HTTP didn't. RTSP transport steers video, so prove a live Person event per camera before alarm use."
    },
    "enable": "Rouse",
    "disable": "Brig it",
    "discoveryUnavailable": "Camera findin' off sailing. Minded camera spottin's stay live.",
    "exclude": "Shut out",
    "restore": "Fish it back",
    "forget": "Forget it",
    "forgetConfirm": "Forget this camera and any stashed direct ONVIF keys?",
    "reconcile": "Freshen skills",
    "lastDetection": "Last spottin'",
    "takeSnapshot": "Snap a likeness",
    "snapshotLoading": "Hoistin' snapshot",
    "observedLive": "Live doin's seen",
    "advertisedOnly": "Ready, not yet seen",
    "neverObserved": "No spottin' doin's logged yet",
    "inferredType": "Kind guessed from name",
    "useForAlerts": "Squawks",
    "useForAlarm": "Alarm spark",
    "motionWarning": "Plain motion can be set off by bugs, pets or touchy cameras. Prove real events before alarm use.",
    "advancedSource": "Source details and hand map",
    "addOrRepairSource": "Add or patch a spottin' source",
    "snapshotAlt": "Spyglass setup snap",
    "snapshotUnavailable": "Home Assistant gives no snapshot proxy for this camera.",
    "snapshotFailed": "Snapshot ask flopped; spottin' is unharmed.",
    "snapshotPrivacy": "RUBISE don't stash this setup peek.",
    "group": {
      "home_assistant": "Home Assistant Spyglasses",
      "onvif": "Straight ONVIF Cameras",
      "manual": "Plain / Hand Cameras",
      "unavailable": "Off Sailing / Needs Patchin'"
    },
    "lifecycle": {
      "managed": "Looked after",
      "disabled": "In the brig",
      "excluded": "Shut out"
    },
    "name": "Spyglass name",
    "identity": "Stable source ID",
    "detectionType": "Spottin' kind",
    "destinationLabel": "RUBISE use",
    "zone": "Deck",
    "keepZone": "Keep current deck",
    "manualMediaNote": "Video-only sources spot nothin'. Bind a binary sensor or event entity for alarm use.",
    "error": "The camera job couldn't finish.",
    "errors": {
      "camera_zone_required": "Pick a deck before usin' this spottin' for the alarm.",
      "camera_event_type_required": "Enter the exact source event kind before usin' it for alerts or alarms.",
      "camera_detection_entity_missing": "The spottin' entity ain't in Home Assistant now.",
      "camera_detection_source_conflict": "This spottin' source already serves another camera channel.",
      "sensor_binding_conflict": "This entity is bound to another minded snitch.",
      "camera_save_failed": "Camera setup couldn't be buried. Nothin' changed.",
      "camera_test_already_active": "A camera spottin' test is runnin'. Stop it first.",
      "onvif_endpoint_invalid": "Enter a valid local ONVIF host and port.",
      "onvif_credentials_invalid": "Enter the camera username and password.",
      "onvif_dependency_unavailable": "The extra ONVIF library couldn't install. Home Assistant camera spottin' is unharmed.",
      "onvif_connect_timeout": "The ONVIF camera didn't answer in time.",
      "onvif_connect_failed": "Couldn't reach the ONVIF camera. Check address and keys.",
      "onvif_probe_busy": "Too many camera link tests at once. Try again soon.",
      "onvif_discovery_unavailable": "Local ONVIF findin' is off sailing; enter the address by hand.",
      "onvif_discovery_failed": "ONVIF findin' flopped; enter the address by hand.",
      "onvif_already_in_home_assistant": "This ONVIF camera is already in Home Assistant. Use its HA entities.",
      "onvif_endpoint_already_managed": "RUBISE already minds this ONVIF endpoint.",
      "onvif_ptz_unsupported": "This camera profile can't do safe continuous PTZ.",
      "onvif_ptz_busy": "Another PTZ move is underway.",
      "onvif_ptz_failed": "PTZ command flopped. Spottin' is unharmed.",
      "onvif_ptz_stop_failed": "PTZ stop flopped. Check the camera; its own timeout should stop it."
    },
    "destination": {
      "ignore": "Ignore",
      "diagnostics": "Look-only",
      "alarm_sensor": "Alarm Sensor",
      "alert_only": "Holler only"
    },
    "type": {
      "motion": "Stirrin'",
      "person": "Soul",
      "occupancy": "Bums in seats",
      "vehicle": "Wagon",
      "pet": "Ship's pet",
      "package": "Parcel",
      "sound": "Racket",
      "crying": "Baby cryin'",
      "glass_break": "Glass smash",
      "doorbell": "Door bell",
      "line_crossing": "Line crossin'",
      "intrusion": "Boarders",
      "tamper": "Meddlin'",
      "scene_change": "Scene change",
      "health_problem": "Camera trouble",
      "custom": "Custom"
    }
  },
  "mqttReliability": {
    "retainedPolicy": "Saved broker readin's",
    "ignore": "Ignore saved readin's",
    "state_only": "Show saved state only",
    "trigger": "Let saved readin's trigger deeds",
    "queueDepth": "Queued messages",
    "overflow": "Lost-at-sea messages",
    "duplicates": "Twin commands",
    "expired": "Stale commands",
    "cleanup": "Topic cleanup pendin'",
    "retainedState": "Saved broker state"
  },
  "meta": {
    "id": "x-pirate",
    "label": "Pirate Speak",
    "nativeLabel": "Pirate Speak",
    "category": "fun",
    "description": "A comic pirate crew runs yer alarm: short, salty lines, snitches for sensors and parrots for notifications.",
    "styleGuide": "Short comic pirate talk, about as long as the English. Sensors are snitches, notifications parrots, zones decks, modes watches. Help stays in normal English, and alarm, SOS and duress messages always say plainly what happened.",
    "examples": [
      {
        "source": "The system is ready",
        "output": "The ship be ready, arr"
      },
      {
        "source": "Alarm triggered",
        "output": "ALARM TRIGGERED!"
      },
      {
        "source": "Review your notification history",
        "output": "Squint at yer parrot log"
      }
    ]
  },
  "credentialManager": {
    "title": "Keys & Booty",
    "errors": {
      "enrollmentFailed": "Key enrollin' couldn't finish.",
      "enrollmentStatusFailed": "Couldn't freshen enrollin' status.",
      "activityLoadFailed": "Couldn't load key goings-on.",
      "activityCleanupFailed": "Couldn't finish key log swabbin'.",
      "policyTestFailed": "Couldn't finish the key policy test.",
      "readerPolicySaveFailed": "Couldn't bury the reader policy.",
      "defaultsSaveFailed": "Couldn't bury key defaults.",
      "bindingSaveFailed": "Couldn't bury the reader link.",
      "bindingRemoveFailed": "Couldn't pull the reader link.",
      "haDiscoveryFailed": "Couldn't finish Home Assistant reader findin'.",
      "esphomeDiscoveryFailed": "Couldn't finish ESPHome reader findin'.",
      "haReaderAddFailed": "Couldn't add the Home Assistant reader.",
      "readerRestoreFailed": "Couldn't bring back the key reader.",
      "readerLifecycleFailed": "Couldn't finish the reader change.",
      "fingerprintPreviewFailed": "Couldn't load fingerprint guard preview.",
      "fingerprintOperationFailed": "Couldn't finish the fingerprint guard job.",
      "alarm_not_disarmed": "Stand down the alarm afore ye start a test.",
      "test_busy": "Another test or enrollin' be under way. Try again when 'tis done."
    },
    "tabs": {
      "credentials": "Booty Keys",
      "readers": "Readers",
      "help": "Lend a Hand"
    },
    "actions": {
      "enroll": "Enroll key",
      "activity": "Stirrin'",
      "test": "Try it",
      "add": "Add key",
      "configureSource": "Rig or pull source",
      "removeSource": "Pull source",
      "forgetReader": "Forget stale spyer",
      "configureBehavior": "Rig reader ways",
      "addOverride": "Add override",
      "removeOverride": "Pull override",
      "close": "Shut it",
      "previous": "Back",
      "next": "Onward",
      "applyFilters": "Apply sieve",
      "runSafeTest": "Run safe trial",
      "cleanupNow": "Swab now",
      "deleteFiltered": "Sink filtered",
      "clearAll": "Clear the lot",
      "enableReader": "Rouse reader",
      "disableReader": "Brig reader",
      "restoreReader": "Bring reader back",
      "configureDefault": "Rig default",
      "addTag": "Add tag or fingerprint"
    },
    "labels": {
      "active": "On watch",
      "signed_out": "Gone ashore",
      "disabled": "In the brig",
      "removed": "Cast off",
      "orphaned": "Castaway",
      "replaced": "Swapped out",
      "unavailable": "Off sailing",
      "securityCapability": "Guard capability",
      "additionalVerification": "Extra check",
      "credential": "Key",
      "reader": "Reader",
      "event": "Event",
      "result": "Result",
      "allUsers": "All crew",
      "allCredentials": "All keys",
      "allReaders": "All readers",
      "chooseCredential": "Pick a key",
      "chooseReader": "Pick a reader",
      "unknownUser": "Unknown crewmate",
      "unknownReader": "Unknown reader",
      "review": "Look over",
      "user": "Crewmate",
      "label": "Name tag"
    },
    "behavior": {
      "inheritReader": "Copy the reader",
      "identifyOnly": "Just identify",
      "authorizeNextAction": "Prove it",
      "directAction": "Do it now",
      "credentialOnly": "Key only",
      "credentialThenPin": "Key, then PIN",
      "singleAction": "One deed",
      "stateAware": "State-smart Arm / Disarm"
    },
    "policy": {
      "inheritHelp": "Use the next rule down the peckin' order.",
      "identifyHelp": "Log who flashed the key, but don't open or steer the alarm.",
      "authenticateHelp": "Make a short one-use leave for the next fit hand-on alarm deed.",
      "directHelp": "Ask for the set alarm deed at once after all access and reader checks pass."
    },
    "companion": {
      "title": "Crew's Companion gear",
      "description": "Give RUBISE crew trusted Companion App targets and pick how guarded alarm deeds get approved. Credential Manager rules this trust.",
      "empty": "No Companion App targets aboard. Find one in Devices first.",
      "configure": "Rig guardin'",
      "check": "Check readiness",
      "saved": "Companion guardin' buried.",
      "ready": "Secure approval be ready.",
      "notReady": "Secure approval ain't ready: {{reason}}.",
      "reason": "Readiness: {{reason}}",
      "unassigned": "Stray",
      "assignedUser": "Posted RUBISE crewmate",
      "chooseUser": "Pick a crewmate",
      "usageProfile": "Gear use kind",
      "secureApproval": "Secure gear approval",
      "secureApprovalHelp": "Let this personal gear nod a fit notification deed after unlockin' it. The grant is one-use, short-lived and tied to this gear, crewmate, deed and incident.",
      "defaultPolicy": "Default guarded-deed policy",
      "pinFallback": "Allow RUBISE PIN fallback",
      "pinFallbackHelp": "Make the old PIN deed when secure nod can't be offered safely. A guard mismatch or replay never falls back after the tap.",
      "actionOverrides": "Per-deed overrides",
      "securityWarning": "Only give gear this crewmate controls. Shared alarm tablets and parrot-only gear can't approve guarded deeds.",
      "sosUnchanged": "SOS heard and clear keep their RUBISE PIN and trusted-gear rules; this don't widen SOS power.",
      "unassign": "Unpost gear",
      "dialogTitle": "Secure deeds — {{name}}",
      "userSummary": "{{count}} Companion gear posted",
      "profiles": {
        "personal": "Personal",
        "shared_alarm_interface": "Alarm Helm",
        "notification_only": "Parrot Only"
      },
      "profileHelp": {
        "personal": "Gear run by one posted crewmate. Fit for secure nods.",
        "shared_alarm_interface": "A shared alarm helm. It may get parrots but can't pose as one matey for secure nods.",
        "notification_only": "Gets parrots only, no noddin' guarded deeds."
      },
      "status": {
        "ready": "Ship-shape",
        "notReady": "Not ship-shape"
      },
      "capabilities": {
        "supported": "Supported",
        "unsupported": "No can do",
        "unknown": "Who knows"
      },
      "policies": {
        "inherit": "Follow the ship's policy",
        "rubise_pin": "RUBISE PIN",
        "secure_device": "Secure gear approval",
        "secure_device_with_pin_fallback": "Secure gear, with PIN fallback"
      },
      "actions": {
        "disarm": "Stand down",
        "arm_home": "Guard Home",
        "arm_away": "Guard Away",
        "arm_night": "Night Watch",
        "arm_vacation": "Shore Leave Watch",
        "arm_custom_bypass": "Arm custom skip"
      }
    },
    "scope": {
      "linkedHelp": "Only controls tied to this reader may spend the leave. A lone minded reader links to RUBISE's built-in alarm controls; a minded panel links to itself. Else use Selected controls.",
      "selectedHelp": "Only the ticked RUBISE or Home Assistant controls may spend the leave.",
      "anyHelp": "Any supported hand-on RUBISE or Home Assistant alarm control may spend it. Automations and captain's chores stay out.",
      "manualCompatibility": "Old salt: legacy or outside control IDs"
    },
    "defaults": {
      "title": "Key defaults",
      "help": "Pick what each key usually does on every fit reader. A key-and-reader override still wins."
    },
    "discovery": {
      "title": "Hunt readers",
      "help": "Find Home Assistant gear sendin' tag_scanned events and minded ESPHome readers. New ones start brigged and Identify only. An HA reader can be learned safely at its first scan.",
      "scan": "Sniff out likely readers",
      "scanning": "Sniffin' for readers…",
      "showAll": "Show all HA gear",
      "unknownIntegration": "Unknown integration",
      "notAdded": "Not aboard",
      "added": "Aboard",
      "add": "Add in the brig",
      "manual": "Old salt: add by Home Assistant device ID",
      "deviceId": "Home Assistant device ID",
      "working": "Heave ho…",
      "actionFailed": "Couldn't finish the reader change.",
      "noEsphomeReaders": "No free or unlinked ESPHome key readers found.",
      "actions": {
        "add_to_reader_bindings": "Add to Reader Bindings",
        "open": "Open reader",
        "enable": "Rouse reader",
        "restore": "Bring reader back",
        "forget_and_add": "Forget the hush and add",
        "retire_and_add": "Retire stale link and add",
        "diagnose": "Sniff out reader"
      },
      "states": {
        "not_registered": "Not listed",
        "active_current": "Current link",
        "disabled_current": "Current link is in the brig",
        "excluded_current": "Current link is shut out",
        "suppressed": "Re-findin' is hushed",
        "stale_incarnation": "Old reader spirit",
        "offline": "Reader is off sailing"
      }
    },
    "readers": {
      "safeFallback": "Safe ship fallback",
      "safeFallbackHelp": "Used only when neither key-and-reader override nor reader default picks a way.",
      "overrides": "Key and reader overrides",
      "overridesHelp": "Only for a key that should act different at one reader. Pair overrides beat key defaults; orphans stay shown but grant nothin'.",
      "pairHelp": "This exception covers only the named key and reader. Remove it to return to the key default.",
      "inactiveGroup": "Missin', removed and orphaned",
      "retiredHelp": "This reader is kept for audit and orphan rules. It can't spot, grant, enroll or act.",
      "exactBindingRequired": "Pick a current Reader Binding with a checked reader before enrollin' fingerprints.",
      "physicalManagedByEsphome": "Real reader minded by ESPHome Manager",
      "physicalManagedByEsphomeHelp": "Firmware, module guard, rescue, swap and hardware notes live in ESPHome Manager. Credential Manager only minds bindings and enrollin'.",
      "openEsphomeManager": "Open ESPHome Manager",
      "availableUnlinked": "Free / Unlinked ESPHome Readers",
      "availableUnlinkedHelp": "Check minded ESPHome readers with no current Reader Binding, needin' upkeep, or offline.",
      "chooseExactBinding": "Pick an exact Reader Binding",
      "templatePolicy": "Old prints aboard",
      "templatePolicyErase": "Scrub prints and enroll fresh",
      "templatePolicyAdopt": "Keep and adopt old prints (live match)",
      "templatePolicyFresh": "Enroll into the next empty slot",
      "templateInventory": "Module tally: {{occupied}} of {{capacity}} slots full.",
      "templatePolicyHelp": "Adopt a live match only after the slot shows; slot numbers never pick owners. Erase sinks every mould on the module, crew fingers too.",
      "templatePolicyAdoptMatched": "Slot {{slot}} matched. Pick crewmate and label. A slot number alone owns nothin'.",
      "templatePolicyAdoptConfirm": "Adopt matched print",
      "chooseAdoptUser": "Pick whose fingerprint this is",
      "labels": {
        "desiredMethod": "Wished method",
        "expectedFirmware": "Expected firmware",
        "observedFirmware": "Spotted firmware",
        "growStatus": "Grow module"
      },
      "readiness": {
        "ready": "Ready to enroll",
        "notReady": "Not ready to enroll"
      },
      "sources": {
        "esphome": "ESPHome readers",
        "mqtt": "MQTT readers",
        "homeAssistant": "Home Assistant tags",
        "companion": "Home Assistant / Companion readers",
        "rfBridge": "RF Bridge readers",
        "external": "Outside readers"
      },
      "policySummary": "Ways: {{behavior}} · Check: {{verification}} · Max power: {{capability}}"
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "This firmware needs a guarded reflash. Open the linked ESPHome Builder design, flash the stage shown, then come back when the reader's back.",
      "title": "Fingerprint module guard",
      "failure": "Guard check failed: {{reason}}",
      "working": "Heave ho…",
      "refreshingStatus": "Freshenin' firmware status…",
      "statusReady": "Fingerprint reader firmware and Grow module be ready to enroll.",
      "credentialsRestored": "Module credentials checked and restored. Freshen readiness before enrollin'.",
      "freshEnrollmentRequired": "Every fingerprint must be enrolled anew on the new module. Old slot numbers ain't trusted.",
      "appearsFactoryDefault": "Looks factory-fresh",
      "inventoryCount": "Checked print count: {{count}}",
      "setupWarnings": "Grow hardware can't prove it's truly new. RUBISE will change this module's password and address for good, kept only in the locked local vault. Stock setups can't use it while guarded. Unguard it online before movin' it. Lose both vault and module keys and ye may need the maker or a new module. Setup won't enroll or scrub prints.",
      "setupAcknowledgement": "I get the module stays locked to this RUBISE till unguarded online.",
      "freshEnrollmentAcknowledgement": "I get old print links be paused and every finger enrolls anew.",
      "credentialsAcknowledgement": "Bury these credentials only after live auth and inventory check succeed.",
      "detection": {
        "factory_empty": "Looks factory-fresh and empty. Ready for guarded setup.",
        "factory_with_templates": "Factory keys work, but prints exist. Setup is blocked till replacement or adoption review.",
        "known_protected": "The vaulted auth tuple opens this module.",
        "known_recoverable": "A saved auth tuple for this module link opens it. Rescue keeps prints, slots, generation and key links.",
        "credentials_required": "The module talks, but none o' RUBISE's auth tuples open it.",
        "unreachable": "The module ignored the look-only probes.",
        "unsupported": "This firmware can't do guarded module setup.",
        "ambiguous": "The module answered muddled. Sniff it out before changin' guardin'."
      },
      "credentialResults": {
        "restore_known_binding": "Credentials match this reader's trusted module link.",
        "setup_empty": "Credentials open an empty module. RUBISE will swap in new guarded ones.",
        "inventory_review_required": "Credentials work, but the inventory can't keep this link. Use replacement or adoption review."
      },
      "credentials": {
        "password": "Current module password",
        "passwordHelp": "Exactly eight hex digits. Checked once, never sent back to the browser.",
        "address": "Current module address",
        "addressHelp": "Exactly eight hex digits. Factory address: FFFFFFFF."
      },
      "states": {
        "unknown": "Fingerprint readiness unconfirmed. Freshen or sniff the reader in ESPHome Manager.",
        "offline": "The fingerprint reader is off sailing.",
        "ha_actions_disabled": "Home Assistant blocks this ESPHome gizmo's deeds. Open Settings > Devices & services > ESPHome, open its setup and rouse ‘Allow the device to perform Home Assistant actions’.",
        "ha_actions_unknown": "RUBISE couldn't check this ESPHome gizmo's Home Assistant deed leave. Check its ESPHome entry still owns it, is loaded and allows Home Assistant actions.",
        "esphome_entry_unavailable": "The reader's ESPHome entry ain't loaded. Reload it and see the node return.",
        "action_registration_pending": "Reader's aboard but needed Home Assistant deeds still be registerin'. Wait a wee bit, then freshen firmware status.",
        "firmware_update_required": "The firmware can't answer a print status ask. Reflash it with a current RUBISE design.",
        "firmware_response_timeout": "RUBISE asked for fresh firmware papers, but the reader didn't answer in time. Check HA deed leave, link and status deed.",
        "component_failed": "The print module didn't answer over UART. Wire ESP32 TX to module RX and ESP32 RX to module TX, common ground, 57,600 baud. UART uses 3.3 V logic, but module V+ needs its datasheet voltage (often 5 V for optical 300-slot Grow). Don't wire TX to TX.",
        "revision_stale": "The reader setup changed while ye looked. Check the status and start again.",
        "preview_required": "This confirm expired or no longer fits the reader. Start again from its card.",
        "service_rejected": "Home Assistant refused the print deed payload. Reload RUBISE and retry Recover. If it keeps on, reflash the reader YAML.",
        "firmware_manifest_unavailable": "The reader hasn't published fit firmware papers.",
        "firmware_mismatch": "Live firmware don't match the set print guard method.",
        "native_stage2_required": "Native guard stage 1 is in. Flash stage 2 before enrollin' or checkin'.",
        "native_stage2_ready": "Native two-flash guard stage 2 be active.",
        "protected_verified": "This reader is bound to its checked print module.",
        "provisioning_required": "Guard is on, but the module must be secured before prints can act.",
        "provisioning": "Module guard bein' rigged. Print leave stays blocked.",
        "disabling": "Module resettin' to factory guard values. Print leave stays blocked till saved for sure.",
        "verification_unavailable": "The last module check couldn't finish. Use Recover before usin' prints.",
        "verification_required": "Firmware's linked, but the vaulted key isn't checked this boot. Use Recover.",
        "replacement_suspected": "The module didn't prove who it be. Print leave is quarantined.",
        "inventory_mismatch": "The module's slot tally changed oddly. Look it over before restorin' print leave.",
        "recovery_required": "The guard secret be missin' or a halted job needs a captain's rescue. Grow modules can't reset by software without the current password; use the maker's rescue or swap the module if no vaulted key opens it.",
        "unprotected": "Module link is brigged. Another module with matchin' slots may be taken."
      },
      "shortStates": {
        "offline": "Overboard",
        "action_registration_pending": "Deeds pendin'",
        "component_failed": "Part failed",
        "revision_stale": "Retry Recover",
        "preview_required": "Reopen Recover",
        "service_rejected": "Deed refused",
        "firmware_manifest_unavailable": "Papers missin'",
        "firmware_mismatch": "Firmware mismatch",
        "native_stage2_required": "Stage 2 needed",
        "native_stage2_ready": "Native guarded",
        "protected_verified": "Guarded",
        "provisioning_required": "Setup needed",
        "provisioning": "Riggin'",
        "disabling": "Briggin'",
        "verification_unavailable": "Check unavailable",
        "replacement_suspected": "Swap suspected",
        "inventory_mismatch": "Tally mismatch",
        "recovery_required": "Rescue needed",
        "unprotected": "Unguarded"
      },
      "actions": {
        "provision": "Set up reader",
        "verify": "Check now",
        "recover": "Recover",
        "refreshStatus": "Freshen firmware status",
        "replace": "Swap module",
        "disable": "Drop the guard",
        "setup_new": "Set up this module",
        "setup_with_templates": "Set up and check prints",
        "reconnect_existing": "Rejoin listed module",
        "reconnectExisting": "Rejoin old module",
        "recoverExisting": "Recover old module",
        "enterCredentials": "Type module credentials",
        "verifyCredentials": "Check credentials",
        "restore_credentials": "Fish back keys",
        "useFactoryProfile": "Use stock Grow factory profile",
        "manageSlots": "Mind saved slots",
        "reviewSlots": "Look over saved prints",
        "delete_slot": "Sink slot"
      },
      "dialogTitles": {
        "provision": "Guard fingerprint module",
        "verify": "Check fingerprint module",
        "recover": "Set up or patch print reader",
        "replace": "Swap fingerprint module",
        "disable": "Drop fingerprint guard",
        "setup_new": "Guard and set up module",
        "setup_with_templates": "Set up and check saved prints",
        "reconnect_existing": "Rejoin listed print module",
        "restore_credentials_input": "Type module credentials",
        "restore_credentials": "Restore checked module keys",
        "slots": "Saved print slots",
        "delete_slot": "Sink saved print slot"
      },
      "previews": {
        "provision": "RUBISE will keep prints that are there, set a private module password and address, check the tally and bind keys to this module.",
        "verify": "RUBISE will check the module and compare its size, guard level and full slot tally with the guarded record.",
        "recover": "RUBISE first tries the current secret, saved half-stage pairs and clean rescue entries from halted jobs. Look-only checks; module NVM changes only after one opens. Prints stay blocked till the final check passes.",
        "replace": "RUBISE will make a new module link generation. All old print keys be paused and need fresh enrollin'.",
        "disable": "RUBISE will check the module, reset password and address to factory, then allow old slot-only matchin'. Weaker against swaps.",
        "setup_new": "This empty module opened with a known factory profile. Confirm before RUBISE makes a new link and sets random guard keys.",
        "setup_with_templates": "This new module opened with a factory profile and holds prints. RUBISE will guard it without scrubbin', then show the print review.",
        "reconnect_existing": "The factory-opened module tally matches this listed reader exactly. RUBISE will restore the guarded tuple and keep link, generation and crew.",
        "restore_credentials_input": "Type a known current password and address. RUBISE checks look-only before offerin' to bury anything.",
        "restore_credentials": "The given auth tuple opened this boot. Confirm the hidden result before restorin' the vault or guardin' an empty module.",
        "slots": "RUBISE will open the guarded module and read its whole slot tally. Nothin' changes.",
        "delete_slot": "Look over this loose print before sinkin' it. Bound keys must be removed in Credential Manager."
      },
      "slots": {
        "summary": "{{occupied}} of {{capacity}} slots full",
        "empty": "{{count}} bare slots",
        "bindingSummary": "{{bound}} bound · {{unbound}} loose",
        "slot": "Slot {{slot}}",
        "bound": "Bound to {{name}}. Remove it in Credential Manager.",
        "unbound": "Loose real print",
        "delete": "Sink it",
        "deleteWarning": "Sink the print in real slot {{slot}}? No takin' it back.",
        "none": "The module holds no prints.",
        "deleted": "Print slot sunk and the tally updated.",
        "identifyAssign": "Identify and post"
      },
      "reconciliation": {
        "ready": "Module checked by itself.",
        "recovered": "Halted module guard mended by itself.",
        "factory_reconnect_required": "The listed module uses factory auth and needs a rejoin confirm.",
        "factory_empty": "This module looks factory-fresh and ready for setup.",
        "factory_with_templates": "This module looks factory-fresh but holds prints needin' a look.",
        "inventory_mismatch": "The saved print tally don't match this listed module.",
        "credentials_required": "The module talks, but no known auth tuple opens it.",
        "unreachable": "The module ignored the limited auth checks.",
        "ambiguous": "The module answered, but its state can't be safely judged.",
        "known_protected": "The listed RUBISE auth tuple opened.",
        "known_recoverable": "A saved rescue key opened. Confirm rescue before usin' this reader.",
        "unsupported": "The firmware can't do this squarin' job.",
        "disable_completed": "The halted unguard job finished by itself."
      },
      "uiStates": {
        "checking": "Checkin' module",
        "reconnecting": "Rejoinin' by itself",
        "ready": "Ship-shape",
        "reconnectRequired": "Rejoin needs a confirm",
        "reviewTemplates": "Look over saved prints",
        "replacementRequired": "Swap review needed"
      }
    },
    "test": {
      "title": "Test yer tags an' fingerprints",
      "help": "This test checks spottin' readiness and live rule. It never enrolls a key or touches the alarm.",
      "ready": "Ship-shape",
      "needsAttention": "Needs swabbin'",
      "testing": "Testin'…",
      "scanHelp": "Scan a tag or finger to see if we know it. While we test, scans at this reader only show a result here, arr. They don't steer the alarm. Other readers sail on as usual.",
      "start": "Start the test",
      "stop": "Belay the test",
      "waiting": "Watchin' for a scan. Time left: {{time}}",
      "ended": "The test be done, matey.",
      "endedArmed": "The test be over, for the alarm ain't stood down no more. Scans work as normal again.",
      "withoutScan": "Check without scannin'",
      "recognized": "We know this one!",
      "notRecognized": "Never seen this one",
      "refused": "Known, but turned away",
      "outcome": "On a normal day: {{result}}",
      "failed": "Couldn't start or update the scan test, arr.",
      "reasons": {
        "credentialDisabled": "This key be in the brig.",
        "userDisabled": "This sailor's account be in the brig.",
        "access": "This sailor's leave ain't good right now.",
        "credentialKind": "This reader won't take this kind o' key.",
        "role": "This sailor's rank ain't welcome at this reader.",
        "credentialReader": "This key ain't welcome at this reader.",
        "reader": "This reader be brigged or too shifty.",
        "action": "This order ain't allowed or ain't set up.",
        "tagContent": "The tag's cargo has changed or can't be checked.",
        "fingerprintModule": "The fingerprint module couldn't vouch for this scan.",
        "tagReader": "This tag be not rigged for this reader.",
        "tagLimits": "The tag can't be used now. Check its days, times and last day in Standing Orders."
      }
    },
    "add": {
      "help": "Make the logical key first. It sleeps till ye enroll or link a reader alias.",
      "failed": "Couldn't make the key."
    },
    "activity": {
      "title": "Key goings-on",
      "loading": "Hoistin'…",
      "records": "{{count}} records · page {{page}} of {{pages}}",
      "cleanupHelp": "Swabbin' needs an admin PIN and Config Lock leave. Delete filtered needs one filter on.",
      "entry": "Key goings-on",
      "actions": {
        "credential_authenticated": "Key accepted",
        "credential_denied": "Key denied",
        "credential_identity_denied": "Key denied",
        "credential_identity_seen": "Key recognized",
        "credential_identity_missing": "Unknown key",
        "credential_identity_unknown_reader": "Scan from a mystery reader",
        "credential_identity_created": "Key made",
        "credential_identity_deleted": "Key sunk",
        "credential_alias_added": "Alias aboard",
        "credential_alias_deleted": "Alias sunk",
        "credential_alias_revoked": "Alias keelhauled",
        "credential_removed": "Key removed",
        "credential_authorization_defaults_changed": "Leave defaults changed",
        "credential_enrollment_started": "Enrollin' started",
        "credential_enrollment_scan_captured": "Enrollin' scan caught",
        "credential_enrollment_verified": "Enrollin' checked",
        "credential_enrollment_completed": "Enrollin' done",
        "credential_enrollment_cancelled": "Enrollin' cancelled",
        "credential_enrollment_failed": "Enrollin' flopped",
        "credential_enrollment_confirmation_failed": "Enrollin' confirm flopped",
        "credential_enrollment_duplicate": "Key already aboard",
        "credential_enrollment_mismatch": "Enrollin' scans didn't match",
        "credential_enrollment_wrong_device": "Scan from the wrong reader, matey",
        "credential_enrollment_inventory_rejected": "Reader tally refused",
        "credential_enrollment_event_ignored": "Enrollin' event ignored",
        "credential_enrollment_changed": "Enrollin' changed",
        "credential_enrollment_update": "Enrollin' updated",
        "credential_session_started": "Leave started",
        "credential_session_consumed": "Leave used",
        "credential_session_denied": "Leave denied",
        "credential_session_expired": "Leave expired",
        "credential_session_invalidated": "Leave cancelled",
        "credential_session_absent": "No active leave",
        "credential_issuance_prepared": "Key issuin' readied",
        "credential_issuance_cancelled": "Key issuin' cancelled",
        "credential_issued": "Key issued",
        "fingerprint_backend_mapping_removed": "Print link removed",
        "fingerprint_delete_requested": "Print sinkin' asked",
        "credential_scan_test_started": "Scan test set sail",
        "credential_scan_test_ended": "Scan test ashore",
        "tag_run": "Tag used"
      },
      "results": {
        "success": "Huzzah",
        "failure": "Flopped",
        "denied": "Turned away",
        "accepted": "Taken aboard",
        "failed": "Flopped",
        "info": "Gossip",
        "pending": "Holdin' breath",
        "cancelled": "Called off"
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
      "untrusted": "Shifty",
      "identity_only": "Just identify",
      "authentication": "Prove it",
      "direct_action": "Do it now"
    },
    "actionTags": {
      "title": "Tags that run deeds",
      "count_one": "{{count}} tag",
      "count": "{{count}} tags",
      "edit": "Edit in Standing Orders",
      "purpose": "What be it for?",
      "person": "Show who a hand is",
      "personHelp": "A tag, card or finger that arms and disarms as that hand.",
      "actions": "Run deeds",
      "actionsHelp": "A sticker or code that douses the lights, arms Night and more. Rig it in Standing Orders.",
      "homeAssistantTitle": "Home Assistant tags",
      "homeAssistantHelp": "RUBISE has no settings for these. Home Assistant may already use 'em in an automation.",
      "giveActions": "Give it deeds",
      "makePersonal": "Make it personal",
      "open": "Show this tag",
      "loadFailed": "Home Assistant's tags couldn't be hauled aboard.",
      "labelFailed": "The label wouldn't open."
    }
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "RUBISE Home Alarm panel ran aground."
    },
    "tabs": {
      "overview": "Crow's Nest",
      "users": "Motley Crew",
      "modes": "Watch Orders",
      "zones": "Decks",
      "sensors": "Snitches",
      "mqttManager": "MQTT Bottle Post",
      "rfBridge": "RF Bridge Mast",
      "devices": "Ship's Gear",
      "recipes": "Standing Orders",
      "esphomeManager": "ESPHome Engine",
      "notifications": "Parrot Mail",
      "sensorAlerts": "Squawks",
      "sos": "SOS / Duress!",
      "system": "Fiddly Bits",
      "help": {
        "overview": "Alarm status and setup at a glance.",
        "users": "PINs, roles and keys.",
        "modes": "How arm modes behave.",
        "zones": "Snitch decks and areas.",
        "sensors": "Minded alarm snitches.",
        "sensorAlerts": "Per-snitch squawk rules.",
        "sos": "Silent duress, panic sources and emergencies.",
        "notifications": "Parrot gear, groups and rules.",
        "recipes": "Alarm deeds and schedules.",
        "devices": "Find Home Assistant entities.",
        "mqttManager": "MQTT bridge and findin'.",
        "rfBridge": "Built-in RF pairin' and notes.",
        "esphomeManager": "ESPHome gear and YAML builder.",
        "system": "Global setup.",
        "alarmCard": "Fit out the dashboard alarm card and riggin' mate."
      },
      "alarmCard": "Alarm Helm"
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
      "info": "Gossip",
      "warning": "Heads up",
      "critical": "Critical, arr",
      "emergency": "Mayday"
    },
    "common": {
      "actions": "Deeds",
      "add": "Haul in",
      "adding": "Haulin' in...",
      "advancedMode": "Old salt mode",
      "alarm": "Alarm",
      "all": "The lot",
      "apply": "Make it so",
      "available": "ready",
      "bindings": "knot(s)",
      "cancel": "Belay",
      "close": "Shut it",
      "help": "Lend a Hand",
      "change": "Swap",
      "clear": "Swab",
      "confirm": "Aye!",
      "conflict": "Someone moved the fiddly bits. Refresh and peek before saving.",
      "continue": "Sail on",
      "copy": "Parrot it",
      "copied": "parroted",
      "delete": "Sink it",
      "deleteConfirm": "Send {{name}} to Davy Jones?",
      "disable": "Brig it",
      "diagnostics": "Ship's surgeon",
      "disabled": "in the brig",
      "duplicate": "Clone it",
      "edit": "Tinker",
      "enable": "Rouse",
      "enabled": "on watch",
      "error": "Blunder",
      "export": "Ship out",
      "import": "Haul aboard",
      "inactive": "Snoozing",
      "active": "On watch",
      "id": "ID",
      "language": "Lingo",
      "loading": "Hoistin'",
      "managed": "Looked after",
      "no": "Nay",
      "never": "never, ever",
      "none": "Nothin'",
      "refresh": "Squint again",
      "print": "Scrawl it",
      "reload": "Reload",
      "remove": "Toss it",
      "replace": "Swap out",
      "retry": "Again!",
      "reset": "Start fresh",
      "resetStats": "Wipe the tallies",
      "save": "Bury it",
      "saved": "Buried",
      "saving": "Buryin'...",
      "search": "Hunt",
      "settings": "Fiddly bits",
      "showAll": "Show the lot ({{count}})",
      "showLess": "Show less",
      "unavailable": "off sailing",
      "unknown": "Who knows",
      "unsaved": "Not buried",
      "validate": "Sniff test",
      "yes": "Aye-aye",
      "states": {
        "disarmed": "Disarmed, arr",
        "armed_home": "Armed, home",
        "armed_away": "Armed, ashore",
        "armed_night": "Armed, night",
        "armed_vacation": "Armed, shore leave",
        "armed_custom_bypass": "Armed, custom skip",
        "arming_home": "Arming, home",
        "arming_away": "Arming, away",
        "arming": "Battenin' down",
        "pending": "Holdin' breath",
        "triggered": "TRIGGERED!",
        "sos_triggered": "SOS / Duress triggered!",
        "sos_cleared": "SOS / Duress stood down, all calm"
      },
      "enabledLabel": "On watch",
      "disabledLabel": "In the brig",
      "typeToConfirm": "Type the magic words",
      "ok": "Got it",
      "hide": "Stow away"
    },
    "settingsSave": {
      "saved": "Buried",
      "unsaved": "{{count}} change(s) not buried",
      "saving": "Buryin'...",
      "discard": "Chuck it",
      "retry": "Again!",
      "failed": "Didn't bury",
      "failedWithReason": "Didn't bury: {{reason}}",
      "configLockRequired": "Unlock first",
      "conflict": "Someone moved the fiddly bits. Refresh and peek before saving.",
      "partialFailure": "Some fiddly bits didn't bury.",
      "reloaded": "Buried and freshened up.",
      "noPendingChanges": "Nothin' waitin'",
      "discardConfirm": "Chuck {{count}} unburied change(s)?",
      "leaveConfirm": "Some changes may not be buried yet. Leave anyway?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Doin's and History",
        "description": "Squash repeat PIR or motion bursts into one tidy session in Overview, History and the Smart Alarm Card. Raw RF Bridge notes and alarm triggerin' stay.",
        "enabled": {
          "label": "Squash repeat motion",
          "description": "When on, repeat motion from one snitch shows as one short session, not a flood of twins."
        },
        "viewMode": {
          "label": "Default doin's view",
          "description": "Grouped keeps the log tidy. Raw is still in the activity API with view=raw."
        }
      },
      "viewModes": {
        "grouped": "Bundled watches",
        "raw": "Raw goin's-on"
      },
      "defaults": {
        "title": "Default groupin' rule",
        "description": "Every doin' kind on the default rule uses these times."
      },
      "overrides": {
        "title": "Snitch kind rules",
        "description": "Pick which kinds get grouped. Open a row only if it needs its own timin'.",
        "effectiveTiming": "{{gap}}s gap · {{max}}s max"
      },
      "status": {
        "enabled": "On watch",
        "disabled": "In the brig",
        "default": "Uses default",
        "custom": "Own timin'"
      },
      "override": {
        "edit": "Tinker",
        "close": "Shut it",
        "done": "Done",
        "reset": "Back to the old ways",
        "policy": "Ship rule",
        "defaultDescription": "This kind uses the default: {{gap}}s before a new session and {{max}}s longest session.",
        "disabledDescription": "This kind stays exact, no groupin'.",
        "modes": {
          "default": "Use default",
          "custom": "Custom",
          "disabled": "In the brig"
        }
      },
      "types": {
        "pir": "PIR motion",
        "motion": "Stirrin'",
        "door": "Door",
        "contact": "Contact",
        "window": "Porthole",
        "generic": "Plain doin's"
      },
      "typeHelp": {
        "pir": "On by default for common PIR bursts.",
        "motion": "On by default for motion events.",
        "door": "Off by default so open/shut history stays exact.",
        "contact": "Off by default so contact changes stay exact.",
        "window": "Off by default so porthole open/shut history stays exact.",
        "generic": "Off by default for mystery or mixed doin's."
      },
      "fields": {
        "gapSeconds": "New session after",
        "gapSecondsHelp": "If the same snitch squeals again after this many seconds, log a new row.",
        "maxSessionSeconds": "Longest grouped session",
        "maxSessionSecondsHelp": "Longest one squashed session covers before a new one starts."
      },
      "sensor": {
        "title": "Doin's squashin'",
        "description": "Own groupin' for this snitch only. The alarm still acts on the first event.",
        "modes": {
          "default": "Use system default",
          "enabled": "Always group this snitch",
          "disabled": "Never group this snitch"
        }
      },
      "card": {
        "repeatCount": "{{count}} events",
        "repeatCount_one": "{{count}} event"
      },
      "history": {
        "session": "Doin's session",
        "sessionSummary": "{{count}} raw goin'(s)-on over {{seconds}}s",
        "started": "Set sail",
        "ended": "Docked"
      }
    },
    "errors": {
      "unexpected": "Blimey, something odd happened",
      "loadConfig": "Couldn't load the setup",
      "panelSectionFailed": "This part o' the ship didn't load",
      "sectionFailedToLoad": "This part o' the ship didn't load",
      "sectionFailedToRender": "This part o' the ship won't show",
      "configReloadFailed": "Setup reload sprung a leak",
      "retry": "Again!",
      "reloadPanel": "Freshen panel",
      "resumeRecovered": "Panel woke up from its nap",
      "activeTabUnavailable": "That part o' the ship sailed off",
      "saveFailed": "Didn't bury",
      "adminPinRequired": "Captain's PIN needed for this",
      "reloadFailed": "Reload flopped",
      "actionFailed": "That didn't work",
      "adminPinTitle": "Swear with admin PIN",
      "admin_pin_required": "Captain's PIN needed for this",
      "transitionRecovered": {
        "title": "Alarm hiccup sorted",
        "message": "The last arming got stuck, so the alarm is Disarmed again."
      },
      "adminPinNotEntered": "Not saved. This change needs an admin PIN.",
      "adminPinWrong": "Not saved. That admin PIN be wrong.",
      "door_side_unknown": "RUBISE didn't hear the door clearly. Open or shut it once, then answer again.",
      "integrated_rf_bridge_disabled": "RF Bridge be off. Turn it on in RF Bridge setup.",
      "notifications_disabled": "Parrot Mail be turned off. Turn it on in Parrot Mail.",
      "notification_device_disabled": "This device gets no RUBISE alerts yet. Enable it first.",
      "no_enabled_notification_targets": "No device be enabled for Parrot Mail yet.",
      "pin_already_in_use": "That PIN be taken already. Pick another.",
      "invalid_pin_format": "A PIN has 4 to 10 digits."
    },
    "overview": {
      "currentState": "How she sails",
      "armDisarm": "Arm / Stand down",
      "dashboards": "Lookout board",
      "enterPin": "Type PIN",
      "pinRequired": "PIN needed",
      "submit": "Send it",
      "cancelAction": "Belay",
      "noActiveZones": "No decks on watch",
      "sensorsOnline": "Snitches awake",
      "zonesCovered": "Decks guarded",
      "recentActivity": "Recent goings-on",
      "hero": {
        "title": "How the alarm fares",
        "description": "Overview shows health and where to sail. Use the Smart Alarm Card to arm or disarm.",
        "ready": "Ship-shape",
        "protected": "Guarded",
        "pending": "Arming or waitin'",
        "triggered": "Alarm triggered!",
        "triggeredBy": "Set off by {{sensor}}",
        "exitDelay": "Exit delay: {{seconds}}s",
        "entryDelay": "Entry delay: {{seconds}}s",
        "waiting": "Waitin' for word",
        "lastActivity": "Last squawk: {{sensor}} · {{time}}",
        "noActivity": "No snitch has squawked lately"
      },
      "actions": {
        "openAlarmCard": "Open Alarm Helm",
        "openHistory": "Open Ship's Log",
        "enableHistory": "Start the Ship's Log",
        "openNotifications": "Open Parrot Mail",
        "openSensors": "Open Snitches",
        "openSensorAlerts": "Open Squawks",
        "openSystem": "Open Fiddly Bits",
        "openUsers": "Open Motley Crew",
        "openRecipes": "Open Standing Orders",
        "openRfBridge": "Open RF Bridge",
        "openEspHome": "Open ESPHome Manager"
      },
      "tones": {
        "ok": "Aye!",
        "info": "Gossip",
        "warn": "Needs swabbin'",
        "critical": "Critical, arr",
        "neutral": "How she fares"
      },
      "health": {
        "title": "Ship's Health",
        "description": "Wee status cards for the main parts o' RUBISE Home Alarm.",
        "notifications": {
          "title": "Parrot targets",
          "ok": "Every parrot can land",
          "unavailable": "{{count}} target(s) off sailing",
          "disabled": "Parrots grounded"
        },
        "sensors": {
          "title": "Snitch tally",
          "ok": "Snitches be quiet",
          "active": "{{count}} squawkin' snitch(es)"
        },
        "system": {
          "title": "Ship setup",
          "ok": "Core setup looks shipshape",
          "historyOff": "History panel in the brig"
        },
        "automation": {
          "title": "Automation tally",
          "summary": "{{reactions}} reactions · {{schedules}} schedules",
          "invalid": "{{count}} rotten schedule(s)"
        },
        "rfBridge": {
          "title": "RF Bridge Mast",
          "active": "Runtime awake",
          "enabled": "On watch, waitin' for a squawk",
          "disabled": "RF Bridge in the brig"
        },
        "esphome": {
          "title": "ESPHome Engine",
          "summary": "{{count}} looked-after gizmo(s)",
          "empty": "No gizmos looked after"
        }
      },
      "metrics": {
        "enabled": "On watch",
        "available": "Ready",
        "unavailable": "Off sailing",
        "total": "All told",
        "managed": "Looked after",
        "known": "Known",
        "alerts": "Squawks",
        "alertRules": "Squawk rules",
        "armModes": "Arm modes",
        "visibleZones": "Decks in view",
        "admins": "Captains",
        "users": "Motley Crew",
        "otherUsers": "Other crew",
        "alarmActions": "Alarm deeds",
        "inputAdapters": "Input adapters",
        "schedules": "Ship's timetable",
        "targets": "Targets",
        "reactions": "Alarm deeds",
        "actionSchedules": "Action schedules",
        "vacationSchedules": "Shore leave schedules",
        "alarmSchedules": "Alarm schedules",
        "paired": "Paired",
        "warnings": "Grumbles",
        "bursts": "Bursts",
        "runtime": "Runtime",
        "devices": "Ship's Gear",
        "panels": "Panels"
      },
      "attention": {
        "title": "Needs Swabbin'",
        "description": "Things to fix, with why and what happens.",
        "dismiss": "Shoo",
        "dismissAria": "Shoo {{title}}",
        "showDismissed": "Show shooed ({{count}})",
        "dismissedDescription": "These notices be shooed. They'll be back if things change.",
        "labels": {
          "reason": "Why:",
          "impact": "So what:"
        },
        "notificationsDisabled": {
          "title": "Parrots be grounded",
          "description": "RUBISE is set not to send any parrots.",
          "reason": "The big Notifications switch be off.",
          "impact": "Alarm, SOS and Sensor Alert events may be logged, but nobody gets word."
        },
        "noNotificationTargets": {
          "title": "No parrot targets set up",
          "description": "There's nowhere to send alerts.",
          "reason": "No mobile app, notify service or custom event target is set up.",
          "impact": "Even with parrots on, RUBISE has nowhere to send alarm or sensor news."
        },
        "notificationRuleNoRecipients": {
          "title": "\"{{rule}}\" tells nobody",
          "description": "This parrot is on, but no group has a phone or target on watch.",
          "reason": "Every group here is empty, or its gear is in the brig or has no captain.",
          "impact": "RUBISE logs it, but nobody hears. Add gear to the group or pick another."
        },
        "notificationUnavailable": {
          "title": "{{count}} parrot target(s) off sailing",
          "description": "Some targets on watch can't be reached.",
          "reason": "{{count}} target(s) on watch be unreachable or missin' status.",
          "impact": "Key alarm or sensor parrots may not reach everyone."
        },
        "noManagedSensors": {
          "title": "No snitches looked after",
          "description": "The alarm has no snitches to weigh.",
          "reason": "No RUBISE snitches be set up.",
          "impact": "Decks and watches can't guard home till snitches are added and placed."
        },
        "activeSensors": {
          "title": "{{count}} squawkin' snitch(es)",
          "description": "Snitches be squawkin' while it matters.",
          "reason": "The alarm is armed, arming, pending or triggered and {{count}} snitch(es) be squawkin'.",
          "impact": "Open or busy snitches may change readiness, delays or the trigger story."
        },
        "sensorAlertsDisabled": {
          "title": "Sensor Alerts set up but in the brig",
          "description": "Quiet presence alerts are set up but won't fire.",
          "reason": "{{count}} Sensor Alert rule(s) sit while the feature is in the brig.",
          "impact": "The main alarm's fine, but those rules won't squawk when snitches wake."
        },
        "historyDisabled": {
          "title": "History panel in the brig",
          "description": "The full Ship's Log panel isn't hoisted.",
          "reason": "The Alarm History panel is off.",
          "impact": "Overview shows a short tally, but no timelines, replay, heatmaps or exports."
        },
        "noAdmins": {
          "title": "No captains aboard",
          "description": "No RUBISE user wears the admin hat.",
          "reason": "The crew list has zero captains.",
          "impact": "Captain-only jobs get murky without an admin account."
        },
        "invalidSchedules": {
          "title": "{{count}} rotten schedule(s)",
          "description": "Some Standing Orders schedules wouldn't register.",
          "reason": "{{count}} schedule(s) have rotten time, day, deed or safety setup.",
          "impact": "Those schedules won't run till fixed."
        },
        "noNextRun": {
          "title": "{{count}} schedule(s) have no next run",
          "description": "Some schedules on watch ain't due to run again.",
          "reason": "{{count}} schedule(s) are on watch with no next run.",
          "impact": "Mayhap on purpose, or days, time, deeds or modes need a tweak."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge off but snitches paired",
          "description": "Paired RF snitches exist, but the RF Bridge is off.",
          "reason": "The RF Bridge keeps paired snitches while RF listenin' is off.",
          "impact": "Snitches stay saved, but live RF squawks go unheard."
        },
        "rfWarnings": {
          "title": "{{count}} RF Bridge grumble(s)",
          "description": "RF Bridge sniffin' found grumbles worth a squint.",
          "reason": "{{count}} RF Bridge grumble group(s) right now.",
          "impact": "Some RF snitches may have mappin', recognition, hush or trigger woes."
        },
        "esphomeWarnings": {
          "title": "{{count}} ESPHome grumble(s)",
          "description": "ESPHome Manager has grumbles about its makin's or gizmos.",
          "reason": "{{count}} ESPHome grumble(s) right now.",
          "impact": "Panels may still work, but check the setup before ye trust 'em."
        }
      },
      "registry": {
        "description": "Ship's health from shared checks. Healthy extras stay wee.",
        "openConfiguration": "Check the setup",
        "healthySystems": "Healthy bits ({{count}})",
        "details": "Details ({{count}})",
        "noConfigured": "Nothin' set up",
        "loading": "Takin' the ship's pulse.",
        "states": {
          "healthy": "Aye!",
          "informational": "Gossip",
          "degraded": "Needs swabbin'",
          "critical": "Critical, arr",
          "unknown": "Who knows",
          "disabled": "In the brig",
          "not_configured": "Not set up"
        },
        "categories": {
          "core_protection": "Core guardin'",
          "communications": "Parrot lines",
          "automation": "Self-workin' deeds",
          "integrity": "Upkeep and soundness"
        },
        "providers": {
          "alarm_runtime": "Alarm runtime",
          "protection_coverage": "Guardin' coverage",
          "sensors": "Snitches",
          "cameras": "Spyglasses",
          "credentials_access": "Keys and access",
          "notifications": "Parrot delivery",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge Mast",
          "esphome": "ESPHome",
          "recipes": "Orders and schedules",
          "sensor_alerts": "Squawks",
          "storage": "Hold health",
          "backup_recovery": "Backup and rescue",
          "sos_duress": "SOS / Duress!",
          "phone_departure": "Phone Departure",
          "capability_registry": "Alarm deeds",
          "configuration_sync": "Setup sync",
          "history_retention": "Log keepin'",
          "guided_test": "Guided alarm drill"
        },
        "summary": {
          "access": "{{users}} crew; {{admins}} captains",
          "sos": "SOS incident afoot: {{active}}",
          "phoneDeparture": "{{rules}} Smart Arm rules; {{profiles}} location profiles",
          "capabilities": "{{targets}} targets listed; {{unavailable}} off sailing",
          "sync": "Setup revision {{revision}} be synced",
          "history": "Log kept: {{days}} days",
          "guidedTest": "Guided test: {{status}}",
          "alarmRuntime": "Now: {{state}}",
          "protection": "{{modes}} modes guard {{sensors}} snitches",
          "sensors": "{{enabled}} on watch; {{unavailable}} off sailing",
          "cameras": "{{enabled}} spyglass detections used; {{unavailable}} off sailing",
          "notifications": "{{available}} of {{eligible}} targets reachable",
          "mqtt": "{{subscriptions}} active subscriptions",
          "rfBridge": "{{paired}} paired snitches; runtime active: {{runtime}}",
          "esphome": "{{enabled}} gizmos; {{unavailable}} off sailing; {{unknown}} awaitin' word",
          "recipes": "{{active}} automations; {{invalid}} rotten",
          "sensorAlerts": "{{rules}} rules; {{suspended}} paused",
          "storage": "Keepin' an eye on the hold writes",
          "backup": "{{snapshots}} rescue copies ready",
          "checkFailed": "This check couldn't finish",
          "unknown": "Health be a mystery",
          "sosClear": "No active SOS incident · delivery targets: {{targets}}",
          "sosActive": "SOS incident active · delivery targets: {{targets}}",
          "rfBridgeRunning": "Receiver runnin' · paired snitches: {{paired}}",
          "rfBridgeStopped": "Receiver stopped · paired snitches: {{paired}}"
        },
        "metrics": {
          "needs_review": "Needs a squint",
          "active_incident": "Trouble afoot",
          "delivery_targets": "Delivery targets",
          "profiles": "Sailor profiles",
          "targets": "Targets",
          "revision": "Revision",
          "retention_days": "Days kept",
          "active_session": "Active session",
          "state": "State",
          "transition": "Transition",
          "enabled_modes": "Modes on watch",
          "protected_sensors": "Guarded snitches",
          "zones": "Decks",
          "enabled": "On watch",
          "unavailable": "Off sailing",
          "active": "On watch",
          "users": "Motley Crew",
          "admins": "Captains",
          "reachable": "Within hail",
          "needs_attention": "Need swabbin'",
          "unknown": "Who knows",
          "subscriptions": "Subscriptions",
          "available": "Ready",
          "paired": "Paired",
          "runtime": "Runtime",
          "warnings": "Grumbles",
          "invalid": "No good",
          "rules": "Rules",
          "suspended": "Paused",
          "write_failures": "Write blunders",
          "blocked": "Writes blocked",
          "recovery_snapshots": "Rescue copies",
          "history_pending": "History waitin' to bury",
          "oldest_unsaved_seconds": "Oldest unburied change",
          "unmerged_bytes": "Log not yet stitched",
          "merge_failures": "Merge blunders",
          "cleanup_backlog": "Cleanup backlog",
          "rf_pending": "RF learnin' waitin' to bury",
          "rf_unmerged_bytes": "RF learnin' not yet merged",
          "rf_commit_ms": "Last RF bury time",
          "rf_cleanup_backlog": "RF cleanup backlog",
          "pending_mutation_estimated_bytes": "Unburied change size",
          "pending_mutation_count": "Unburied changes",
          "capacity_warning": "Hold runnin' low",
          "capacity_available": "Hold check workin'",
          "recovery_archive_bytes": "Rescue archive size"
        },
        "issues": {
          "guidedTest": {
            "title": "The latest guided test needs a squint",
            "description": "{{count}} test items failed or need a captain.",
            "impact": "Don't call it fully checked till those are sorted.",
            "description_one": "{{count}} test item failed or needs a captain."
          },
          "alarmUnavailable": {
            "title": "Alarm runtime be missin'",
            "description": "The main alarm entity ain't loaded.",
            "impact": "Don't count on alarm state or safety deeds till it's back."
          },
          "transition": {
            "title": "Alarm transition needs a squint",
            "description": "Watchdog reports a muddled or failed transition.",
            "impact": "An entry or exit delay may not finish right."
          },
          "noModes": {
            "title": "No alarm modes on watch",
            "description": "Can't arm, every mode is in the brig.",
            "impact": "Home has no usable armed mode."
          },
          "sensorsUnavailable": {
            "title": "{{count}} snitches on watch are off sailing",
            "description": "Guardin' snitches are missin' or unavailable in Home Assistant.",
            "impact": "Those decks may not report intruders.",
            "title_one": "{{count}} snitch on watch is off sailing"
          },
          "cameraDetection": {
            "title": "{{count}} spyglass detection inputs off sailing",
            "description": "A spyglass detection entity is missin' or unavailable in Home Assistant.",
            "impact": "Those spyglass channels can't report new sightings."
          },
          "notificationTarget": {
            "title": "A parrot target needs swabbin'",
            "description": "The target is unreachable ({{reason}}).",
            "impact": "Alarm or SOS parrots sent there may not arrive."
          },
          "mqtt": {
            "title": "MQTT is on but adrift",
            "description": "The MQTT bridge can't use Home Assistant's MQTT right now.",
            "impact": "MQTT inputs and outputs may stop updatin'."
          },
          "rfRuntime": {
            "title": "RF Bridge runtime be asleep",
            "description": "The RF Bridge is on, but no runtime is awake.",
            "impact": "Paired RF snitches may not reach the alarm."
          },
          "esphome": {
            "title": "{{name}} is off sailing",
            "description": "RUBISE can't confirm this gizmo works. A sound one hails at least once a minute, and no hail came lately. Home Assistant may still call it available.",
            "impact": "This panel or module may miss or not send alarm news."
          },
          "sensorAlerts": {
            "title": "Sensor Alert rules need hand-patchin'",
            "description": "{{count}} rules lost parrot links that can't self-heal.",
            "impact": "Those rules won't squawk till targets are checked.",
            "description_one": "{{count}} rule lost a parrot link that can't self-heal."
          },
          "sensorAlertsSuspended": {
            "title": "Sensor Alert rules be on pause",
            "description": "{{count}} rules are waitin' on removed parrot gear.",
            "impact": "Those rules are safe but can't deliver till a route returns.",
            "description_one": "{{count}} rule is waitin' on removed parrot gear."
          },
          "storage": {
            "title": "Hold writes be failin'",
            "description": "RUBISE saw {{count}} hold write failures in a row.",
            "impact": "Changes may not survive a restart. Check hold health now!"
          },
          "backup": {
            "title": "Backup rescue failed",
            "description": "The last restore journal reports a failed rescue or rollback.",
            "impact": "Check the setup is sound before another restore."
          },
          "sos": {
            "title": "SOS has nowhere to go",
            "description": "An SOS or duress incident is active, but no target can get it.",
            "impact": "Emergency messages can't get out till a route is back."
          },
          "phoneDeparture": {
            "title": "Phone Departure profiles need a squint",
            "description": "{{count}} Smart Arm or location profile(s) have broken links.",
            "impact": "Departure armin' may not run till they're fixed."
          },
          "capabilities": {
            "title": "Alarm deed targets need a squint",
            "description": "{{count}} deed target(s) on watch are unavailable.",
            "impact": "Orders or controls usin' them may not finish."
          },
          "history": {
            "title": "Log keepin' is rotten",
            "description": "Alarm History is on, but the keep period is wrong.",
            "impact": "Log cleanup won't behave till that's fixed."
          },
          "checkFailed": {
            "title": "A health check failed",
            "description": "One part couldn't work out its health.",
            "impact": "Other results hold, but this part's state is a mystery."
          },
          "noProtectingSensors": {
            "title": "No snitch guards yer home",
            "description": "Ye have snitches, but no enabled arm mode uses any of 'em.",
            "impact": "Armin' won't spot a thing till a mode watches a deck with snitches on it."
          },
          "sensorAlertsNoPhone": {
            "description": "Alert rules with no soul to tell: {{count}}."
          },
          "esphomeFirmware": {
            "title": "{{name}} needs new firmware",
            "description": "The firmware on this gizmo be too old for this RUBISE, so nothin' it sends comes ashore. Open ESPHome Engine in the RUBISE panel, remake the gizmo's file and flash it.",
            "impact": "Till then, a keypad or reader can't arm or disarm, and a relay don't pass on its 433 MHz lookouts."
          },
          "esphomeRfSensors": {
            "title": "433 MHz lookouts may show an old state",
            "description": "No relay be known to work, so RUBISE hears nothin' from yer 433 MHz lookouts ({{count}}). Each one keeps showin' its last state.",
            "impact": "An open hatch can look shut, and these lookouts can't raise the alarm."
          }
        }
      },
      "activity": {
        "title": "Recent Goings-on",
        "description": "A light look at recent squawks. Open History for the full log.",
        "empty": "No goings-on yet.",
        "unknownTime": "Time unknown",
        "justNow": "just now, arr",
        "minutesAgo": "{{count}} min astern",
        "hoursAgo": "{{count}} h astern"
      },
      "quickActions": {
        "title": "Quick Deeds",
        "description": "Sail straight to the right spot.",
        "sensors": "Snitches",
        "sensorAlerts": "Squawks",
        "notifications": "Parrot Mail",
        "rfBridge": "RF Bridge Mast",
        "esphomeManager": "ESPHome Engine",
        "recipes": "Standing Orders",
        "alarmCard": "Alarm Helm",
        "history": "Ship's Log",
        "guidedTest": "Run guided alarm drill"
      },
      "cards": {
        "companionTargets": "Companion parrot targets",
        "cameras": "Spyglasses looked after",
        "notificationTargets": "Parrot Targets",
        "sensorSummary": "Snitch Tally",
        "systemSetup": "Ship Setup",
        "automationSummary": "Automation Tally"
      },
      "status": {
        "allTargetsReachable": "Every parrot can land",
        "noEnabledTargets": "No parrot targets on watch",
        "noActiveSensorAlerts": "No squawkin' sensor alerts",
        "historyPanelEnabled": "History panel on watch",
        "historyPanelDisabled": "History panel in the brig",
        "noAutomationRecipes": "No automation recipes set up",
        "moreUnavailable": "{{count}} more off sailing",
        "armModesEnabled": "{{count}} arm modes on watch",
        "usersGuests": "{{users}} crew, {{guests}} stowaways",
        "reactionsSchedules": "{{reactions}} reactions, {{schedules}} schedules",
        "targetsCount": "{{count}} target(s)",
        "knownSensorsCount": "{{count}} known snitch(es)",
        "sensorAlertsCount": "{{count}} sensor alert(s)",
        "actionTargetsCount": "{{count}} action target(s)",
        "armModesEnabled_one": "{{count}} arm mode on watch"
      }
    },
    "setupWizard": {
      "title": "Guided Alarm Riggin'",
      "description": "Rig crew, decks, watches, parrot targets, RUBISE App phones, SOS, Devices/cameras and a snitch map, with full tabs a click away.",
      "loading": "Hoistin' setup status...",
      "exit": "Shut it",
      "back": "Go back",
      "next": "Onward",
      "skip": "Skip fer now",
      "finish": "Finish setup check",
      "saved": "Buried. Guided Setup rechecked readiness.",
      "notCompleted": "The setup wizard ain't done yet.",
      "lastCompleted": "Last done: {{time}}",
      "stepProgress": "Step {{current}} of {{total}}",
      "testResult": "{{status}} at {{time}}",
      "welcome": {
        "title": "Set up RUBISE Home Alarm right here",
        "description": "This guide makes the key crew, decks, watches, parrot targets, RUBISE App phone path, SOS / Duress check, history settings, Devices/cameras tips and a snitch tour.",
        "principle": "The wizard writes to the same setup as the normal tabs. Only progress is kept apart."
      },
      "overviewPrompt": {
        "title": "Finish guided alarm riggin'",
        "description": "A short wizard checks crew, decks, watches, parrots, RUBISE App phones, SOS / Duress, history, Devices/cameras and how snitches join.",
        "start": "Start guided riggin'",
        "dismiss": "Shoo"
      },
      "status": {
        "ready": "Ship-shape",
        "warning": "Needs a squint",
        "missing": "Missin'",
        "optional": "If ye like",
        "skipped": "Skipped over"
      },
      "readiness": {
        "ready": "This check passes.",
        "warning": "Usable, but give it a squint or test.",
        "missing": "This needs riggin' before ye trust the alarm.",
        "optional": "Optional for parrot-only or manual setups.",
        "skipped": "Ye skipped this for now."
      },
      "overall": {
        "ready": {
          "title": "Setup looks shipshape",
          "description": "Needed checks passed. Extras can wait."
        },
        "warning": {
          "title": "Setup works, with bits to check",
          "description": "Nothin' needed is missin', but test or look over a few spots first."
        },
        "missing": {
          "title": "Setup still needs bits",
          "description": "Finish the missin' bits before trustin' RUBISE Home Alarm."
        }
      },
      "steps": {
        "welcome": {
          "short": "Welcome aboard",
          "title": "Welcome aboard",
          "description": "Start with the basics; old-salt fiddlin' is a click away.",
          "helper": "Use this wizard for the maiden voyage. Open the full tabs to fine-tune."
        },
        "users": {
          "short": "Motley Crew",
          "title": "Crew and PINs",
          "description": "Make sure one admin on watch can mind and rescue the alarm.",
          "helper": "Make an admin with a PIN or fit key. PIN values go through the same secure user API as the Users tab."
        },
        "zones": {
          "short": "Decks",
          "title": "Alarm decks",
          "description": "Make the normal areas yer snitches belong to.",
          "helper": "Use decks for real alarm cover. Alert-only and SOS-only spots stay apart from alarm triggerin'."
        },
        "sensors": {
          "short": "Snitches",
          "title": "Snitches",
          "description": "Check looked-after snitches and post the ones on watch to decks.",
          "helper": "Rig snitches in the full Sensors tab so pairin', bindings and check queues stay in view."
        },
        "modes": {
          "short": "Watch Orders",
          "title": "Arm modes",
          "description": "Make sure Arm Home or Arm Away guards a normal deck.",
          "helper": "Check which decks join each arm mode. The wizard only checks readiness; it don't arm."
        },
        "notifications": {
          "short": "Targets",
          "title": "Parrot targets",
          "description": "Rig at least one parrot gear or group (Home Assistant notify services, HTML5 or others).",
          "helper": "For plain notify services and groups. RUBISE App phones come next, under Devices."
        },
        "mobile": {
          "short": "Pocket phones",
          "title": "RUBISE App / mobile phones",
          "description": "Enlist companion phones as parrot targets and unlock secure phone deeds later.",
          "helper": "Phones enroll under Devices → Notification Devices. No cloud App Check here."
        },
        "notification_test": {
          "short": "Test parrot",
          "title": "Parrot delivery test",
          "description": "Send a safe setup parrot to see it land.",
          "helper": "Sends a test message only. No alarm, SOS / Duress, Sensor Alerts or Orders set off."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Duress!",
          "description": "Check emergency PINs, silent duress, panic ways and targets.",
          "helper": "SOS / Duress is optional, but plan emergency ways before anyone leans on 'em."
        },
        "history_card": {
          "short": "History/card",
          "title": "Ship's Log and Smart Alarm Card",
          "description": "Make sure ye have a daily helm and a way to read history.",
          "helper": "Overview is the health lookout. Smart Alarm Card is the helm, History the full log."
        },
        "devices": {
          "short": "Ship's Gear",
          "title": "Gear and spyglasses",
          "description": "Use the Devices hub for phones, cameras, alarm deeds, event sources and upkeep.",
          "helper": "Cameras enrolled here make Camera Sensors ye post later in Sensors or Zones."
        },
        "sensors_guide": {
          "short": "Snitch map",
          "title": "How snitches join RUBISE",
          "description": "Snitches live in the Sensors tab. RF Bridge, MQTT Manager, ESPHome Manager and Cameras each feed it their own way.",
          "helper": "This step only shows the chart. No pairin', no snitch edits."
        },
        "review": {
          "short": "Look over",
          "title": "Readiness check",
          "description": "Read the tally and finish the wizard.",
          "helper": "Finishin' stows a readiness snapshot for the UI. Alarm state and ways don't change."
        }
      },
      "actions": {
        "openUsers": "Open Motley Crew",
        "openZones": "Open Decks",
        "openSensors": "Open Snitches",
        "openRfBridge": "Open RF Bridge",
        "openMqttManager": "Open MQTT Manager",
        "openEsphomeManager": "Open ESPHome Manager",
        "openDevices": "Open Devices",
        "openMobileDevices": "Open Devices (phones)",
        "openCameras": "Open Spyglasses",
        "openAlarmActions": "Open Alarm Actions",
        "openModes": "Open Watch Orders",
        "openNotifications": "Open Parrot Mail",
        "openSos": "Open SOS / Duress",
        "sendTestNotification": "Send test parrot",
        "saveUser": "Bury crewmate",
        "updateUser": "Update crewmate",
        "saveZone": "Bury deck",
        "saveMode": "Bury watch",
        "saveNotifyTarget": "Bury target",
        "saveNotificationGroup": "Bury group",
        "saveSos": "Bury SOS / Duress basics",
        "saveHistoryCard": "Bury history and card settings",
        "openRecipes": "Open Standing Orders",
        "openAlarmCard": "Open Alarm Helm",
        "openHistory": "Open Ship's Log",
        "openOverview": "Open Crow's Nest",
        "openTab": "Open the hatch",
        "markReviewed": "Mark checked"
      },
      "fields": {
        "testTarget": "Try a target",
        "severity": "Try severity",
        "userToEdit": "Crewmate to edit",
        "createNewUser": "Make new crewmate",
        "userName": "Crewmate name",
        "role": "Role",
        "userEnabled": "Crewmate on watch",
        "pin": "PIN",
        "confirmPin": "Confirm PIN",
        "adminPin": "Admin PIN",
        "zoneToEdit": "Deck to edit",
        "createNewZone": "Make new deck",
        "zoneName": "Deck name",
        "zoneSensors": "Snitches on this deck",
        "sensorToEdit": "Snitch to edit",
        "createNewSensor": "Make new snitch",
        "sensorSource": "Snitch source",
        "sensorId": "Sensor ID",
        "sensorIdHelper": "A stable lowercase ID like entry_door.",
        "sensorName": "Snitch name",
        "sensorType": "Snitch kind",
        "zone": "Deck",
        "noZone": "No deck yet",
        "recommendedHaSensor": "Top Home Assistant snitch",
        "chooseHaSensor": "Pick a Home Assistant snitch",
        "entityId": "Entity ID",
        "mqttTopic": "MQTT topic",
        "mqttTopicHelper": "The per-snitch topic publishin' this state.",
        "sensorEnabled": "Snitch on watch",
        "armMode": "Arm watch",
        "modeLabel": "Watch name",
        "triggerType": "Trigger type",
        "exitDelay": "Exit delay",
        "entryDelay": "Entry delay",
        "modeEnabled": "Watch on duty",
        "activeZones": "Active decks",
        "notificationsEnabled": "Parrots on watch",
        "notifyService": "Notify service",
        "notifyServiceHelper": "Example: notify.mobile_app_pixel_9",
        "notifyName": "Target name",
        "notificationLanguage": "Parrot lingo",
        "targetEnabled": "Target on watch",
        "groupName": "Group name",
        "sosEnabled": "Rouse SOS / Duress",
        "defaultDuressBehavior": "Default Duress ways",
        "defaultSosBehavior": "Default SOS ways",
        "actionType": "Deed kind",
        "actionName": "Deed target name",
        "actionEntityId": "Deed entity ID",
        "eventType": "Event kind",
        "eventDataJson": "Event data JSON",
        "actionTarget": "Deed target",
        "testAction": "Test deed",
        "historyPanel": "Start the History panel",
        "cardResourceUrl": "Smart Alarm Card resource URL"
      },
      "lists": {
        "users": "Motley Crew",
        "credentials": "Key relink notes",
        "zones": "Decks",
        "sensors": "Snitches",
        "notificationTargets": "Parrot targets",
        "actionTargets": "Deed targets",
        "companionTargets": "RUBISE App companion targets",
        "cameras": "Spyglasses looked after"
      },
      "direct": {
        "users": {
          "title": "Make or edit a crewmate",
          "enabledHelp": "Brigged crew stay saved but can't work the alarm.",
          "adminPinHelp": "Needed when guarded settings want admin confirm.",
          "firstAdminHelp": "No RUBISE admin yet, so ye can make the first without a PIN. Admins change every setting and open setup from the app. For daily use, give a User profile."
        },
        "zones": {
          "title": "Make or edit a normal alarm deck",
          "templates": {
            "entrance": "Gangway",
            "perimeter": "Hull",
            "interior": "Below deck",
            "garage": "Wagon shed",
            "outdoor": "Outdoors"
          }
        },
        "sensors": {
          "title": "Make or edit a looked-after snitch",
          "enabledHelp": "Brigged snitches stay saved but sit out arm modes.",
          "rfHelp": "RF pairin' is on the RF Bridge tab so no details get lost."
        },
        "modes": {
          "title": "Rig a normal arm watch",
          "enabledHelp": "Brigged watches stay saved but aren't normal arm deeds.",
          "advancedTitle": "Watch coverage",
          "advancedHelp": "Pick which decks this mode guards. Entry and exit delays in seconds."
        },
        "notifications": {
          "explanation": "Make a parrot target or group so alarm news reaches folk.",
          "enabledHelp": "Parrots off keeps targets saved but stops delivery.",
          "targetTitle": "Add a notify service or plain target",
          "targetEnabledHelp": "Brigged targets stay saved but get nothin'.",
          "groupTitle": "Add a parrot group",
          "groupsExisting": "Old groups are listed in Notifications > Groups.",
          "groupsEmpty": "No parrot groups set up yet."
        },
        "actions": {
          "title": "Add a safe deed target",
          "entityHelp": "A controllable Home Assistant entity like light.hall, switch.siren, scene.night or script.alert."
        },
        "history": {
          "explanation": "Start History and make sure the Smart Alarm Card resource is ready for dashboards.",
          "historyHelp": "The full event log for review and fixin'.",
          "cardHelp": "Use the installed Smart Alarm Card resource URL unless ye host it elsewhere."
        },
        "mobile": {
          "explanation": "The RUBISE App signs up under Devices → Notification Devices. Linked phones get parrots and can later unlock secure deeds after checks.",
          "statusTitle": "Phone sign-up status",
          "empty": "No RUBISE App parrot targets linked yet.",
          "pendingHelp": "{{count}} pendin' sign-up(s) await admin riggin' in Devices.",
          "helper": "Allow personal phone sign-up on the crewmate if needed, then finish it on Devices → Notification Devices."
        },
        "devices": {
          "explanation": "Devices is the hub for phones, cameras, alarm deeds, event sources and upkeep. Heavy enrollin' stays there.",
          "hubTitle": "Gear hub",
          "hubBody": "Notification Devices for RUBISE App phones, Cameras for sightings, Alarm Actions for sirens/lights/scripts, Event Sources for custom intake.",
          "camerasTitle": "Spyglasses",
          "camerasBody": "Enlist Home Assistant or ONVIF cameras, rouse detection channels (like Person), then post the Camera Sensors in Sensors or Zones.",
          "camerasEmpty": "No spyglasses yet."
        },
        "sensorsGuide": {
          "title": "Add yer snitches",
          "description": "The alarm only heeds snitches ye add. Choose where yers come from.",
          "pathsTitle": "Where snitches come from",
          "assignReminder": "Once snitches exist, post 'em to decks and check Arm Home / Arm Away covers those.",
          "paths": {
            "sensors": {
              "title": "Sensors tab",
              "body": "Add Home Assistant binary sensors and other entities, check untended ones and edit snitch details."
            },
            "rf_bridge": {
              "title": "RF Bridge Mast",
              "body": "Pair RF snitches here. Paired gear shows as RF snitches in the Sensors tab."
            },
            "mqtt_manager": {
              "title": "MQTT Bottle Post",
              "body": "Rouse MQTT links and discovery. Linked topics become MQTT snitches."
            },
            "esphome_manager": {
              "title": "ESPHome Engine",
              "body": "Build and mind keypads, panels and key readers. This path is more hardware than door snitches."
            },
            "cameras": {
              "title": "Devices → Cameras",
              "body": "Camera channels make Camera Sensors that can trigger or squawk once posted."
            }
          }
        }
      },
      "sos": {
        "explanation": "SOS / Duress is emergency-only. Duress is for secret forced disarm; SOS is for loud panic or help-now.",
        "enabledHelp": "Lets emergency PINs, set sources, card swipes and panels raise SOS / Duress incidents.",
        "duressPinHelp": "Default Duress PIN: {{pin}}. For when someone forces ye to disarm; trusted mates hear silently.",
        "sosPinHelp": "Default SOS PIN: {{pin}}. For a clear emergency: loud panic, log-only, or triggerin' the alarm, per the rule.",
        "defaultPinWarning": "Default emergency PINs be easy to guess. Change both before trustin' SOS / Duress, or allow defaults for testin'.",
        "adminPinHelp": "Needed as SOS / Duress setup is guard-touchy.",
        "behaviorGuide": "How it behaves",
        "targetsConfigured": "SOS / Duress has {{groups}} parrot group(s) and {{devices}} single gear picked.",
        "inheritsNotificationTargets": "No special SOS / Duress targets picked. Normal parrot delivery still works; {{count}} target(s) on watch.",
        "noNotificationTargets": "No parrot targets on watch. Add one before trustin' SOS / Duress alerts."
      },
      "review": {
        "coreTitle": "Core setup tally",
        "optionalTitle": "Optional old-salt bits",
        "optionalDescription": "Handy tabs, but not needed for first setup. Open 'em when ye want to fine-tune.",
        "tabGuideTitle": "What each tab be for",
        "tabGuideDescription": "A quick map o' where each fiddly bit lives.",
        "status": {
          "configured": "Rigged",
          "reviewed": "Checked",
          "notReviewed": "Not checked",
          "available": "Ready",
          "disabled": "In the brig"
        },
        "optionalDetails": {
          "configured": "There be a setup here.",
          "notConfigured": "Nothin' set up yet; look only if ye need it.",
          "available": "Here for later.",
          "disabled": "Feature off or unavailable."
        },
        "tabs": {
          "overview": {
            "title": "Crow's Nest",
            "description": "Health board, readiness tally, things to fix, recent goings-on and shortcuts."
          },
          "users": {
            "title": "Motley Crew",
            "description": "Folk, admin PINs, keys, PIN lockout and account leave."
          },
          "modes": {
            "title": "Watch Orders",
            "description": "Arm Home, Arm Away, Night, Vacation, delays and deck postings."
          },
          "zones": {
            "title": "Decks",
            "description": "Named alarm areas like entrance, hull, inside, garage or outside."
          },
          "sensors": {
            "title": "Snitches",
            "description": "Snitch register. HA entities join here; RF, MQTT, ESPHome and Cameras feed it too."
          },
          "sensor_alerts": {
            "title": "Squawks",
            "description": "Squawk-only rules that tell without touchin' the main alarm."
          },
          "sos": {
            "title": "SOS / Duress!",
            "description": "Silent duress, panic ways, emergency PINs, sources, incidents and tests."
          },
          "notifications": {
            "title": "Parrot Mail",
            "description": "Parrot gear, groups, rules, escalation, reminders and message moulds."
          },
          "recipes": {
            "title": "Standing Orders",
            "description": "Alarm reactions, timed deeds, vacation schedules and alarm scheduler shortcuts."
          },
          "devices": {
            "title": "Ship's Gear",
            "description": "Notification Devices (RUBISE App phones), Cameras, Alarm Sensors, Alarm Actions, Event Sources and upkeep."
          },
          "mqtt_manager": {
            "title": "MQTT Bottle Post",
            "description": "Optional MQTT publishin', commands, discovery and MQTT snitches."
          },
          "rf_bridge": {
            "title": "RF Bridge Mast",
            "description": "Built-in RF pairin', recognizin', review queues, sniffin' and import/export."
          },
          "esphome_manager": {
            "title": "ESPHome Engine",
            "description": "Made-to-order ESPHome alarm panels, keypad intents and gizmo status."
          },
          "alarm_card": {
            "title": "Alarm Helm",
            "description": "Smart Alarm Card setup, resources, dashboard ways and looks."
          },
          "system": {
            "title": "Fiddly Bits",
            "description": "Ship-wide setup, backup/restore, audit log, guided setup and upkeep."
          }
        }
      },
      "sensorSources": {
        "custom": "Hand-made snitch",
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
        "toggle": "Flip"
      },
      "empty": {
        "noNotificationTargets": "No parrot targets on watch",
        "noneYet": "Nary a one yet",
        "noSensors": "No looked-after snitches yet",
        "noZones": "No normal decks yet",
        "noActionTargets": "No deed targets yet"
      },
      "errors": {
        "loadFailed": "Couldn't load guided setup status.",
        "saveFailed": "Couldn't bury setup progress.",
        "testFailed": "Couldn't send the setup test.",
        "nameRequired": "Name needed.",
        "pinRequired": "PIN needed.",
        "pinMismatch": "PINs don't match.",
        "adminPinRequired": "Admin PIN needed.",
        "userRequired": "Pick a crewmate first.",
        "zoneNameRequired": "Deck name needed.",
        "sensorIdRequired": "Sensor ID needed.",
        "sensorIdFormat": "Sensor ID takes letters, numbers, underscores and hyphens.",
        "sensorNameRequired": "Snitch name needed.",
        "entityRequired": "Entity ID needed.",
        "topicRequired": "MQTT topic needed.",
        "notifyServiceRequired": "Notify service needed.",
        "groupNameRequired": "Yer crew needs a name.",
        "eventTypeRequired": "Event kind needed.",
        "jsonRequired": "Event data must be proper JSON. Use {} if none needed.",
        "actionTargetRequired": "Pick a deed target first."
      },
      "metrics": {
        "users": "Motley Crew",
        "admins": "Captains",
        "admin_credentials": "Captain keys",
        "normal_zones": "Normal decks",
        "managed": "Looked after",
        "enabled": "On watch",
        "enabled_modes": "Modes on watch",
        "assigned_enabled": "Posted and on watch",
        "unassigned_enabled": "Stray but on watch",
        "rf_bridge_paired": "RF paired",
        "armed_home_zones": "Arm Home decks",
        "armed_away_zones": "Arm Away decks",
        "armed_home_sensors": "Arm Home snitches",
        "armed_away_sensors": "Arm Away snitches",
        "notifications_enabled": "Parrots on watch",
        "enabled_devices": "Gear on watch",
        "companion_devices": "Companion phones",
        "pending_registrations": "Sign-ups pendin'",
        "active_registrations": "Active sign-ups",
        "managed_cameras": "Spyglasses looked after",
        "groups": "Groups",
        "unavailable": "Off sailing",
        "ok": "Result",
        "target_type": "Target kind",
        "target_id": "Target",
        "sent_devices": "Gear sent to",
        "tested_at": "Tested at",
        "alarm_reactions": "Alarm reactions",
        "action_targets": "Deed targets",
        "last_test": "Last test",
        "history_enabled": "History on watch",
        "smart_card_ready": "Smart card ready",
        "sos_enabled": "SOS on watch",
        "duress_pin_enabled": "Duress PIN",
        "sos_pin_enabled": "SOS PIN",
        "skipped": "Skipped over",
        "execution": "Run",
        "message": "Message",
        "cameras": "Spyglasses",
        "devices_reviewed": "Gear checked",
        "enabled_managed": "Snitches on watch"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "Taken aboard",
        "armingHome": "Arming, home",
        "armingAway": "Arming, away",
        "armingNight": "Armin' night",
        "armingVacation": "Armin' vacation",
        "armingCustom": "Armin' custom",
        "disarmed": "Disarmed, arr",
        "sosAcknowledged": "SOS heard",
        "sosCleared": "SOS stood down",
        "sending": "Sendin'...",
        "confirming": "Confirmin'...",
        "triggering": "Triggerin'...",
        "codeRequired": "Code needed",
        "invalidCode": "Bad code",
        "lockedOut": "Locked out - {{time}}",
        "commandNotAllowed": "Order refused",
        "cannotArmOpenSensors": "Can't arm - snitches open",
        "alarmUnavailable": "Alarm off sailing",
        "commandRejected": "Order rejected"
      },
      "unavailable": {
        "stateUnavailable": "State unknown",
        "reconnecting": "Relinkin'...",
        "lastKnown": "Last sighted",
        "reconnectingLastKnown": "Relinkin'... showin' last known state.",
        "commandNotSent": "Order couldn't be sent. Home Assistant is relinkin'."
      },
      "pin": {
        "sosControlGeneric": "Deed ready - enter control PIN",
        "sosControlAcknowledge": "SOS on - enter SOS control PIN to acknowledge",
        "sosControlClear": "SOS on - enter SOS control PIN to clear",
        "sosControlAcknowledgeThenClear": "SOS on - enter SOS control PIN to acknowledge. Enter again to clear."
      },
      "settings": {
        "title": "Crow's Nest card",
        "description": "Rig the wee alarm card on the Overview tab.",
        "theme": {
          "label": "Card colours",
          "description": "Pick the colours of the Overview alarm card.",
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
          "label": "Match card buttons to theme",
          "description": "Paint buttons, keypad, activity panels, borders and glow with the theme colour. Critical alarms still use warnin' colours."
        },
        "themeGlow": {
          "label": "Theme glimmer",
          "description": "Add a soft glow and theme wash to the card. Off for a plain one.",
          "options": {
            "off": "Off",
            "soft": "Soft",
            "full": "Full"
          }
        },
        "showHeaderIcon": {
          "label": "Show header icon",
          "description": "Show the RUBISE emblem or yer own picture by the card title."
        },
        "activeSensorLimit": {
          "label": "Busy snitches shown",
          "description": "0 hides Active Sensors. Go higher for wall or monitor layouts."
        },
        "recentActivityLimit": {
          "label": "Recent goings-on shown",
          "description": "0 hides Recent Activity."
        },
        "keypadMode": {
          "label": "Keypad ways",
          "description": "Always show suits wall panels.",
          "options": {
            "auto": "Show when needed",
            "always": "Always show keypad",
            "hidden": "Hide keypad"
          }
        },
        "pinPromptArm": {
          "label": "PIN ask for armin'",
          "description": "When the card asks a PIN before armin'. Backend checks still apply."
        },
        "pinPromptDisarm": {
          "label": "PIN ask for disarmin'",
          "description": "When the card asks a PIN before disarmin'. Backend checks still apply."
        },
        "pinPrompt": {
          "options": {
            "system": "Follow alarm setup",
            "always": "Always ask first",
            "onReject": "Ask only if needed"
          }
        },
        "fastFeedback": {
          "label": "Quick visual reply",
          "description": "Update the card at once while Home Assistant confirms the alarm state."
        },
        "unavailableGrace": {
          "label": "Off-sailing grace",
          "description": "Keep the last state on show this many seconds while Home Assistant relinks. 0 shows off sailing at once."
        },
        "showSensorSource": {
          "label": "Show snitch source"
        },
        "showSensorDuration": {
          "label": "Show snitch duration"
        },
        "layout": {
          "label": "Card layout",
          "description": "Pick how much the Overview alarm card shows.",
          "options": {
            "auto": "Auto",
            "compact": "Snug",
            "standard": "Standard",
            "monitor": "Watch",
            "wallPanel": "Wall panel"
          }
        },
        "pinTakeoverEnabled": {
          "label": "PIN confirm screen",
          "description": "Show a PIN confirm screen before guarded alarm commands go."
        },
        "pinTakeoverTimeout": {
          "label": "PIN confirm timeout",
          "description": "How long the confirm screen waits before cancellin'."
        },
        "keypadButtonSize": {
          "label": "Keypad button size",
          "description": "Pick the keypad button size on the Overview card."
        },
        "keypadDensity": {
          "label": "Keypad spacin'",
          "description": "Pick how snug the keypad sits."
        },
        "sos": {
          "title": "SOS / Duress show",
          "description": "How the Smart Alarm Card shows live emergencies. Silent duress stays hidden unless switched on.",
          "showSosIncidents": {
            "label": "Show SOS incidents",
            "description": "Show visible SOS or loud panic on the card."
          },
          "showDuressIncidents": {
            "label": "Show duress incidents",
            "description": "Show silent duress on this card. Keep off on shared or public dashboards."
          },
          "showButton": {
            "label": "Show the big SOS button",
            "description": "Adds a hold-to-confirm SOS button. Off by default so nobody panics by accident."
          },
          "holdSeconds": {
            "label": "SOS button hold time",
            "description": "How long to hold the SOS button before the confirm shows."
          },
          "showAcknowledge": {
            "label": "Show acknowledge deed",
            "description": "Let the card hear active incidents when policy allows."
          },
          "showClear": {
            "label": "Show clear deed",
            "description": "Let the card clear active incidents when policy allows."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "PIN confirm screen",
        "pinTakeoverTimeout": "PIN confirm timeout",
        "keypadButtonSize": "Keypad button size",
        "keypadDensity": "Keypad spacin'",
        "advancedKeypad": "Keypad options",
        "keypadMode": "Keypad ways",
        "activeSensorLimit": "Busy snitches shown",
        "recentActivityLimit": "Recent goings-on shown"
      },
      "keypad": {
        "size": {
          "auto": "Auto",
          "small": "Wee",
          "medium": "Middlin'",
          "large": "Big",
          "xl": "Whale-sized",
          "custom": "Custom"
        },
        "density": {
          "compact": "Snug",
          "balanced": "Evenly stowed",
          "comfortable": "Comfy"
        }
      },
      "takeover": {
        "title": "Confirm the order",
        "prompt": "Type a valid PIN to confirm {{action}}.",
        "cancel": "Belay",
        "ok": "Aye!",
        "timeout": "Calls off in {{seconds}}s",
        "accepted": "Aye, command taken",
        "cancelled": "PIN entry called off",
        "expired": "PIN entry ran out of sand",
        "invalidPin": "Bad PIN",
        "lockedOut": "Locked in the brig",
        "commandRejected": "Order rejected"
      },
      "layouts": {
        "monitorLabel": "Snitch monitor",
        "recentCount": "{{count}} recent"
      },
      "sos": {
        "title": "SOS incident afoot",
        "duressTitle": "Mayday afoot",
        "active": "On watch",
        "acknowledged": "Heard",
        "activeFor": "afoot for {{time}}",
        "source": "Source: {{source}}",
        "acknowledge": "I hear ye",
        "acknowledgeWithPin": "Hear it with PIN",
        "clear": "Swab",
        "clearWithPin": "Stand down with PIN",
        "acknowledgeCommand": "Hear SOS incident",
        "clearCommand": "Stand down SOS incident",
        "noActiveIncident": "All quiet, no SOS incident",
        "button": "SOS",
        "buttonAria": "Hold to raise SOS mayday",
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
        "title": "Still agape",
        "consequenceBypass": "Still open when armed? They're bypassed till shut.",
        "consequenceViolation": "Still open when armed? They'll set off the alarm.",
        "armAnyway": "Arm regardless",
        "cancel": "Belay",
        "cancelled": "Armin' cancelled.",
        "armingWithOpen": "Armin'. Still open: {{sensors}}",
        "bypassed": "Bypassed till shut: {{sensors}}",
        "verificationFailed": "Couldn’t check doors and portholes.",
        "unavailableSensor": "{{name}} (off sailing)"
      }
    },
    "users": {
      "title": "Motley Crew",
      "addUser": "Add crewmate",
      "editUser": "Edit crewmate",
      "name": "Name",
      "role": "Role",
      "pin": "PIN",
      "adminPin": "Admin PIN",
      "adminPinAddHelp": "Needed to approve addin' crew",
      "accountEnabled": "Account on watch",
      "profileAuth": {
        "heading": "Crewmate login - {{name}}",
        "open": "Crewmate login",
        "password": "Secret word",
        "setupRequired": "Setup needed",
        "configured": "Rigged",
        "pinLogin": "PIN login",
        "passwordRequired": "Needs an app password. Captains can't log in with their alarm PIN; reset it for a one-time setup code.",
        "personalActivation": "Personal phone activation",
        "allowed": "Allowed",
        "adminApprovalRequired": "Captain's say-so needed",
        "personalRegistration": "Allow personal phone sign-up",
        "personalRegistrationHelp": "The crewmate may rouse new personal phones. Turnin' this off don't revoke old ones.",
        "setupCodeTitle": "One-time secret setup code",
        "setupCodeHelp": "Shown once; expires in 15 minutes.",
        "haUser": "Home Assistant user",
        "haLinkWarning": "Anyone signed in to a shared Home Assistant account can reach this RUBISE profile from an approved personal gadget.",
        "linkHaUser": "Link HA user",
        "resetPassword": "Reset the secret word",
        "unlink": "Cut loose",
        "noLinks": "No Home Assistant users linked."
      },
      "noUsers": "No crew set up",
      "credentials": "Booty Keys",
      "credentialEnrollment": "Key Enrollin'",
      "pinLockout": "PIN Lockout",
      "sosDuressMode": "SOS / Duress Mode",
      "sosSources": "SOS Sources",
      "rfidTags": "RFID tags",
      "fingerprints": "Fingerprints",
      "roles": {
        "admin": "Captain",
        "user": "Crewmate",
        "guest": "Passenger"
      },
      "modern": {
        "subtitle": "Mind crew leave, PINs, short stays and keys like tags, RFID and prints.",
        "summaryLabel": "Crew leave tally",
        "summary": {
          "total": "Motley Crew",
          "active": "On watch",
          "scheduled": "On the timetable",
          "expired": "Gone stale",
          "disabled": "In the brig",
          "temporary": "Short stay"
        },
        "filterLabel": "Sift crew",
        "search": "Hunt crew",
        "noMatches": "No crew match those filters or search.",
        "temporary": "Short stay",
        "status": {
          "active": "On watch",
          "scheduled": "On the timetable",
          "expired": "Gone stale",
          "disabled": "In the brig"
        },
        "credentialSummary": "{{count}} keys",
        "pinConfigured": "PIN set",
        "noPin": "No PIN",
        "managePin": "Mind PIN",
        "expandUser": "Unroll {{name}}",
        "collapseUser": "Roll up {{name}}",
        "accessPermissions": "Leave and permissions",
        "currentAccess": "Leave now",
        "accessWindow": "Leave window",
        "userEnabled": "Crewmate on watch",
        "roleDescriptions": {
          "admin": "Full setup and alarm control, subject to PIN and Config Lock. Captains can change everything and open setup from the app. For daily use, pick a User profile.",
          "user": "Standard alarm control per the role's leave.",
          "guest": "Limited alarm leave per role and window."
        },
        "editUser": "Edit crewmate",
        "authentication": "Prove it",
        "configured": "Rigged",
        "notConfigured": "Not set up",
        "lockoutPolicy": "Lockout rules",
        "sharedLockoutPolicy": "Follows the ship's PIN lockout",
        "credentialAccess": "Key leave",
        "pinSecurityHelp": "PINs grant fit alarm deeds, still bound by PIN lockout and this matey's status.",
        "pinInactiveHelp": "This PIN stays stored but does nothin' while the crewmate is inactive.",
        "changePin": "Change yer PIN",
        "setPin": "Set a PIN",
        "securityStatus": "Guard status",
        "securitySummary": "Leave is {{status}}. {{count}} hardware keys follow this crewmate's role and window.",
        "userId": "Crew ID: {{id}}",
        "noCredentials": "No keys given",
        "noCredentialsHelp": "Add a tag, RFID key or fingerprint so trusted readers know this matey.",
        "roleChangeWarning": "Changin' the role from {{from}} to {{to}} changes what they can approve.",
        "disableWarning": "Briggin' them at once stops their PIN and keys from workin' the alarm.",
        "removalImpact": "Keys hit by removin' them",
        "adminManagementNote": "Captains can change everything and open setup from the app. For daily use, pick a User profile.",
        "credentialSummary_one": "{{count}} key"
      },
      "temporaryAccess": {
        "title": "Short stay",
        "addGuest": "Add short-stay guest",
        "enable": "Rouse short stay",
        "help": "Bind this crewmate and all their keys to a time window. Expiry refuses them but don't brig or delete.",
        "starts": "Casts off",
        "ends": "Drops anchor",
        "timezone": "Timezone",
        "quickDuration": "Quick length",
        "sharedGuestWarning": "Shared guest accounts muddy the audit, since several folk may use one PIN or tag.",
        "quick2h": "2 hours",
        "quick4h": "4 hours",
        "quick1d": "1 day",
        "quickWeekend": "Week's end",
        "quick1w": "1 week",
        "credentialsFollow": "Their keys follow the same stay window.",
        "unlimited": "Endless leave",
        "activeUntil": "Active till {{time}}",
        "startsAt": "Starts {{time}}",
        "expiredAt": "Expired {{time}}",
        "status": {
          "unlimited": "Endless",
          "active": "Short stay active",
          "scheduled": "On the timetable",
          "expired": "Gone stale",
          "disabled": "In the brig"
        },
        "filters": {
          "all": "The lot",
          "active": "On watch",
          "scheduled": "On the timetable",
          "expired": "Gone stale",
          "disabled": "In the brig",
          "temporary": "Short stays only"
        },
        "noFilterMatches": "No crew match this filter",
        "errors": {
          "endRequired": "Pick an end time for the short stay",
          "invalidRange": "The end must come after the start"
        }
      },
      "errors": {
        "adminPinRequiredAdd": "Admin PIN needed to add crew",
        "nameRequired": "Name needed",
        "pinRequired": "PIN needed",
        "pinMin4": "PIN needs at least 4 digits",
        "addFailed": "Couldn't add crewmate",
        "saveFailed": "Couldn't bury crewmate",
        "currentAdminPinRequired": "Current admin PIN needed",
        "newPinRequired": "New PIN needed",
        "pinsDoNotMatch": "PINs don't match",
        "changePinFailed": "Couldn't change PIN",
        "adminPinRequiredRemove": "Admin PIN needed to remove crew",
        "removeFailed": "Couldn't remove crewmate",
        "lockoutMaxFailures": "Max failures must be 1 to 50",
        "lockoutInitial": "First lockout must be 1 to 86400 seconds",
        "lockoutMultiplier": "Multiplier must be 1 to 100",
        "confirmDefaultSosPin": "Confirm the default SOS PIN before rousin' SOS",
        "adminPinRequired": "Admin PIN needed",
        "sosPinMin6": "SOS PIN needs at least 6 digits",
        "pickManagedSensor": "Pick a looked-after snitch first",
        "managedSensorNotFound": "Looked-after snitch not found",
        "selectManagedPanel": "Pick a managed alarm panel",
        "credentialStartFailed": "Couldn't start enrollin'",
        "credentialUpdateFailed": "Couldn't update key",
        "credentialRemoveFailed": "Couldn't remove key",
        "credentialCancelFailed": "Couldn't cancel enrollin'",
        "fingerprint_slot_in_use": "Another fingerprint holds this slot now. Sink this one and enroll the finger again.",
        "enrollment_active": "Another enrollin' be still under way. Cancel it first, or wait till it ends."
      },
      "lockout": {
        "enable": "Rouse lockout",
        "enableHelp": "Lock out after repeated PIN flops",
        "logFailedAttempts": "Log failed tries",
        "logFailedAttemptsHelp": "Log every failed PIN",
        "maxFailures": "Failures before lockout",
        "maxFailuresHelp": "Wrong PINs in a row before the first lockout",
        "initialDuration": "First lockout length",
        "initialDurationHelp": "How long the first lockout lasts",
        "escalationMultiplier": "Lockout multiplier",
        "escalationMultiplierHelp": "Each later lockout lasts this many times longer",
        "units": {
          "failures": "failures",
          "seconds": "ticks",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "SOS sources should be emergency-only. A snitch used here moves to a hidden SOS deck and leaves all normal watches.",
        "activeIncident": "Active incident: {{type}} at {{time}}",
        "noActiveIncident": "All quiet, no SOS incident",
        "enable": "Rouse SOS / Duress mode",
        "enableHelp": "Lets duress PIN and set sources make SOS incidents",
        "confirmDefaultPin": "Swear off the default SOS PIN",
        "confirmDefaultPinHelp": "Needed before enablin' while an emergency PIN is still default.",
        "enablePin": "Rouse SOS PIN",
        "enablePinHelp": "Heed the SOS PIN for arm and disarm",
        "allowDuringLockout": "Allow during lockout",
        "allowDuringLockoutHelp": "Let the SOS and duress PINs work durin' a PIN lockout. After 3 wrong PINs, every PIN be blocked till the lockout ends.",
        "pinBehavior": "PIN ways",
        "pinBehaviorHelp": "Silent disarm is for forced-disarm trouble",
        "sourceBehavior": "Source ways",
        "sourceBehaviorHelp": "Lone SOS leaves the alarm state be",
        "silentDisarm": "Silent stand down",
        "standaloneSos": "Lone SOS",
        "logIncidents": "Log SOS incidents",
        "logIncidentsHelp": "Stow entries in the admin-only SOS audit log",
        "requireAdminClear": "Need admin PIN to clear",
        "requireAdminClearHelp": "When on, clearin' an incident needs an admin PIN",
        "notifyGroupsHelp": "Targets for the sos_triggered parrot rule",
        "notifyDevices": "Gear to tell",
        "notifyDevicesHelp": "Direct gear targets for the sos_triggered parrot rule",
        "noEnabledDevices": "No gear on watch",
        "noSources": "No SOS sources set up",
        "sourceMetaManaged": "Looked-after snitch {{id}} - {{summary}}",
        "sourceMetaLegacy": "old source",
        "sourceStatus": "{{summary}} - {{state}}",
        "changePin": "Change SOS PIN",
        "addSource": "Add source",
        "changePinTitle": "Change SOS PIN",
        "newPin": "New SOS PIN",
        "confirmPin": "Confirm SOS PIN",
        "pinMinHelp": "At least 6 digits",
        "clearIncidentTitle": "Stand Down SOS",
        "clearWarning": "Clearin' SOS acknowledges the active incident.",
        "clearAdminDisabled": "Admin PIN need is off for clearin'.",
        "clearPolicyTitle": "Clear Rules",
        "clearPolicyWarning": "Changin' this needs an admin PIN.",
        "addSourceTitle": "Add SOS Source",
        "editSourceTitle": "Edit SOS Source",
        "sourceDialogWarning": "SOS sources must first be snitches in Sensors or Devices. Pick an emergency-only one; it leaves normal decks for the hidden SOS deck.",
        "sourceDialogHelp": "The picked snitch can set off SOS from RF Bridge, HA entity, outside or hand inputs that land on it.",
        "pickManagedSensor": "Pick a snitch source...",
        "noManagedSensors": "No snitches ready. Add the emergency input in Sensors or Devices, then come back.",
        "supportedThrough": "Works through: {{summary}}",
        "movedToTab": "SOS and Duress now live in the SOS / Duress tab. Crew keys stay here; emergency ways, sources and incident tools live there.",
        "openSosTab": "Open SOS / Duress"
      },
      "dialogs": {
        "changePinTitle": "Change PIN - {{name}}",
        "currentAdminPin": "Current admin PIN",
        "newPin": "New PIN",
        "confirmNewPin": "Confirm new PIN",
        "removeUserTitle": "Remove Crewmate - {{name}}",
        "removeUserWarning": "This strikes {{name}} off for good, so their name won't show in new logs. To keep history but bar 'em, use Edit -> disable the account.",
        "removalAuthHelp": "Needed to approve removal",
        "removeUser": "Remove crewmate"
      },
      "credentialsManager": {
        "navigationLabel": "Crew and keys",
        "usersTab": "Motley Crew",
        "credentialsTab": "Booty Keys",
        "title": "Keys & Booty",
        "subtitle": "Mind non-PIN identities, aliases, reader links, leave, enrollin' and recent key goings-on in one spot.",
        "manageUser": "Mind keys",
        "userSummaryHelp": "PINs stay apart. Tags, RFID keys and fingerprints are minded in one place.",
        "userSummary": "{{total}} total · {{tag}} tags · {{rfid}} RFID · {{fingerprint}} fingerprints",
        "addCredential": "Add key",
        "summaryLabel": "Key tally",
        "summary": {
          "total": "All told",
          "enabled": "On watch",
          "disabled": "In the brig",
          "tag": "Tags",
          "rfid": "RFID",
          "fingerprint": "Fingerprints",
          "action_tag": "Deed tags"
        },
        "search": "Hunt keys",
        "filterByUser": "Sift by crewmate",
        "allUsers": "All crew",
        "filterByTypeStatus": "Sift by kind or status",
        "filterByReader": "Sift by reader",
        "allReaders": "All readers",
        "filterBySource": "Sort by source",
        "allSources": "All sources",
        "attentionOnly": "Needs swabbin' only",
        "filters": {
          "all": "All keys",
          "tag": "Tags",
          "rfid": "RFID",
          "fingerprint": "Fingerprints",
          "active": "On watch",
          "signed_out": "Gone ashore",
          "disabled": "In the brig",
          "expired": "Gone stale",
          "needs_attention": "Needs swabbin'",
          "action_tag": "Runs deeds"
        },
        "types": {
          "tag": "Tag",
          "rfid": "RFID",
          "fingerprint": "Fingerprint",
          "action_tag": "Runs deeds"
        },
        "status": {
          "active": "On watch",
          "signed_out": "Gone ashore",
          "disabled": "In the brig",
          "revoked": "Keelhauled",
          "expired": "Gone stale",
          "scheduled": "On the timetable",
          "needs_attention": "Needs swabbin'",
          "pending_cleanup": "Cleanup pendin'",
          "offline": "Reader off sailing",
          "confirmed": "Sworn"
        },
        "chooseUser": "Pick a crewmate",
        "chooseUserError": "Pick who owns this key.",
        "credentialType": "Key kind",
        "continue": "Sail on",
        "collapseCredential": "Roll up key details",
        "expandCredential": "Unroll key details",
        "aliasBindingSummary": "Aliases: {{aliases}} · Reader links: {{bindings}}",
        "identityDetails": "Identity and leave",
        "owner": "Owner o' it",
        "allowedActions": "Allowed deeds",
        "inheritRole": "Follows the role's leave",
        "created": "Made",
        "lastUsed": "Last used",
        "lastReader": "Last reader",
        "neverUsed": "Never used",
        "aliases": "Aliases",
        "anyReader": "Any fit reader",
        "noAliases": "No aliases on this identity.",
        "readerBindings": "Reader links",
        "fingerprintBinding": "{{reader}} · template {{slot}}",
        "readerBinding": "Reader link",
        "noBindings": "No hardware reader links.",
        "activity": "Recent goings-on and test",
        "noActivity": "No recent key goings-on.",
        "testCredential": "Test readiness",
        "testing": "Checkin' key readiness...",
        "testReady": "Ready. This test didn't arm, disarm or approve a deed.",
        "testNeedsAttention": "Not ready: {{status}}. No alarm deed done.",
        "testFailed": "Key readiness test flopped.",
        "security": "Guard and hardware rule",
        "effectiveStatus": "Real status",
        "userAccess": "Crew leave window",
        "hardwareAuthority": "Hardware owner",
        "hardwareAuthorityHelp": "RUBISE owns the logical key and access rule. The reader or ESPHome gear keeps its physical fingerprint/RFID mould.",
        "empty": "No keys match those filters.",
        "emptyHelp": "Clear filters or add a non-PIN key.",
        "actionTitles": {
          "policy": "Edit leave policy",
          "enable": "Rouse key",
          "disable": "Brig key",
          "delete": "Sink key",
          "binding_enable": "Rouse reader link",
          "binding_disable": "Brig reader link"
        },
        "actionHelp": {
          "policy": "Pick how {{name}} acts after a good scan. Beats the system default unless a reader binding says else.",
          "enable": "Enable {{name}} and let it follow the owner's access rule.",
          "disable": "Brig {{name}} without sinkin' aliases or hardware bindings.",
          "delete": "Sink {{name}} for good. Unhook hardware bindings first.",
          "binding_enable": "Enable this hardware binding for {{name}}.",
          "binding_disable": "Brig this hardware binding, keepin' the gear's mould."
        },
        "confirmAction": "Aye!",
        "enrollmentHelp": "Start guided enrollin', show the key to the picked reader and follow the countdown.",
        "authorization": {
          "behavior": "Ways",
          "window": "Leave window (seconds)",
          "scope": "Grant reach",
          "controlSurfaces": "Allowed helms",
          "systemDefaults": "Ship's safe defaults",
          "systemDefaultsHelp": "Used only when neither key nor reader binding picks a way.",
          "readerTrust": "How far to trust this spyer",
          "authenticationPolicy": "Auth rules",
          "directActionType": "Direct deed kind",
          "directAction": "Do it now",
          "disarmedAction": "Deed while disarmed",
          "readerOverrides": "Key and reader overrides",
          "chooseCredential": "Pick a key",
          "chooseReader": "Pick a reader",
          "addBinding": "Add link",
          "noOverrides": "No key-special reader overrides.",
          "editPolicy": "Leave policy"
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
        "userGroupSummary": "{{count}} keys · {{active}} active",
        "userGroupSummary_one": "{{count}} key · {{active}} active",
        "userGroupAttention": "{{count}} need swabbin'",
        "userGroupAttention_one": "{{count}} needs swabbin'"
      },
      "credentialsPanel": {
        "help": "Hardware keys follow this matey's role leave.",
        "addTag": "Add tag",
        "addRfid": "Add RFID",
        "addFingerprint": "Add fingerprint",
        "rfidTags": "RFID tags",
        "fingerprints": "Fingerprints",
        "tagIdentities": "Tag identities",
        "noRfid": "No RFID keys given.",
        "noFingerprints": "No fingerprint keys given.",
        "noTagIdentities": "No unified tag identities given.",
        "rfidTag": "RFID tag",
        "fingerprint": "Fingerprint",
        "tagIdentity": "Tag identity",
        "noTagAliases": "No aliases",
        "linkAlias": "Link alias",
        "revokeAlias": "Keelhaul alias",
        "deleteAlias": "Sink alias",
        "revoked": "Keelhauled",
        "unverified": "Unchecked",
        "finger": "Finger {{id}}",
        "maskedUidUnavailable": "Masked UID missin'",
        "panel": "Panel {{id}}",
        "confidence": "Confidence {{value}}",
        "created": "Made {{value}}",
        "lastUsed": "Last used {{value}}",
        "noActiveEnrollment": "No key enrollin' underway.",
        "fingerprintEnrollmentActive": "Fingerprint enrollin' underway",
        "fingerprintReady": "Put the same finger on the sensor {{total}} times. Lift and reset after each catch.",
        "fingerprintProgress": "Print catch {{current}} of {{total}} taken.",
        "fingerprintFinalizing": "Both scans taken. Checkin' the print and buryin' its guarded link...",
        "fingerprintReposition": "Lift yer finger, reset and scan again.",
        "fingerprintSuccess": "Fingerprint enrolled, smashin'!",
        "fingerprintSavedAs": "Saved as {{label}}.",
        "fingerprintFailed": "Print enrollin' ended: {{reason}}",
        "rfidEnrollmentActive": "RFID enrollin' underway",
        "tagEnrollmentActive": "Tag enrollin' underway",
        "enrollmentUser": "Crewmate: {{user}}",
        "enrollmentPanel": "Panel: {{panel}}",
        "enrollmentReader": "Reader: {{reader}}",
        "enrollmentStarted": "Started: {{time}}",
        "enrollmentExpires": "Ends: {{time}}",
        "fingerSlot": "Finger slot: {{id}}",
        "tagScanProgress": "Tag scans: {{count}} of 2. Scan the same tag again to prove it.",
        "tagVerified": "Tag proven - 2 of 2 matchin' scans.",
        "waitingForConfirmation": "Waitin' for a captain's nod.",
        "confirmationExpiresIn": "Nod runs out in: {{time}}",
        "enrollmentExpiresIn": "Enrollin' runs out in: {{time}}",
        "capturedAlias": "Caught alias: {{value}}",
        "cancelEnrollment": "Cancel enrollin'",
        "addCredentialTitle": "Add {{type}} - {{user}}",
        "addTagTitle": "Add tag - {{user}}",
        "linkAliasTitle": "Link alias - {{name}}",
        "enrollHelp": "Opens a 3-minute enroll window on the picked panel. The next {{event}} binds to this crewmate.",
        "tagEnrollHelp": "Opens a guided tag enroll window. Scans are for setup only, no armin' or disarmin'. Scan the same tag twice, then confirm.",
        "linkAliasHelp": "Links a new reader alias to the picked tag ID. ID and leave stay the same.",
        "fingerprintCompletion": "fingerprint enrollin' finished",
        "rfidScan": "RFID tag scan",
        "selectPanel": "Pick a managed alarm panel...",
        "defaultHaTagReader": "Stock Home Assistant tag reader",
        "labelOptional": "Label (optional)",
        "fingerprintLabelHelp": "Friendly name for this stored fingerprint",
        "rfidLabelHelp": "Friendly name for this stored tag",
        "tagIdentityLabelHelp": "Friendly name for this joined tag ID",
        "startEnrollment": "Start enrollin'",
        "startTagEnrollment": "Start tag enrollin'",
        "starting": "Startin'...",
        "confirmTagTitle": "Confirm tag enrollin'",
        "confirmTagHelp": "Confirm the proven tag alias {{value}}. Raw tag IDs are never shown or stored here.",
        "confirmTag": "Confirm tag",
        "confirming": "Confirmin'...",
        "tagProtection": "Tag guardin'",
        "compositeProtected": "UID + NDEF guarded",
        "compositeProtectedHelp": "Strict composite check wants the same hardware UID and full ordered NDEF on a PN532 reader.",
        "uidOnlyLegacy": "UID only · leaky",
        "uidOnlyLegacyHelp": "This old key checks only the hardware UID and could be cloned. Scan twice on a PN532 to upgrade.",
        "compositeEnrollmentHelp": "This PN532 reader saves a strict UID + full NDEF print after two matchin' scans.",
        "uidOnlyEnrollmentWarning": "This reader can't check NDEF. UID-only enrollin' guards weaker against clones.",
        "tagDetails": "Safe tag details",
        "haUuidPresent": "Home Assistant tag UUID aboard",
        "haUuidAbsent": "No Home Assistant tag UUID",
        "uidStage": "Hardware UID",
        "ndefStage": "NDEF content",
        "haUuidStage": "Home Assistant UUID",
        "notRequired": "Not needed",
        "confirmTagFailed": "Couldn't confirm tag enrollin'.",
        "confirmErrors": {
          "invalid_admin_pin": "Admin PIN refused. The checked tag still waits.",
          "config_lock_required": "Config Lock say-so needed.",
          "enrollment_not_found": "This enrollin' run is gone. Start again.",
          "enrollment_not_verified": "Scan the same tag twice first.",
          "enrollment_expired": "The tag scan window shut. Start again.",
          "confirmation_expired": "The confirm window shut. Start again.",
          "credential_missing": "The checked key vanished. Start again.",
          "credential_already_assigned_same_user": "This tag is already this crewmate's.",
          "credential_already_assigned_other_user": "Another RUBISE crewmate has this tag. Remove or pass it over first.",
          "user_not_found": "That crewmate be gone.",
          "reader_not_found": "That tag reader be gone.",
          "reader_disabled": "That tag reader is in the brig.",
          "storage_failed": "Couldn't bury the key. The checked tag waits; try again.",
          "instance_reloaded": "Enrollin' cancelled as RUBISE Home Alarm reloaded. Start again."
        },
        "revokeAliasTitle": "Revoke tag alias",
        "revokeAliasHelp": "Revokin' {{value}} brigs this alias but keeps audit trail and tag record.",
        "deleteAliasTitle": "Sink tag alias",
        "deleteAliasHelp": "Sinkin' {{value}} takes this alias off the ID. Revoke instead to keep a brigged record.",
        "removeRfidTitle": "Remove RFID Tag",
        "removeFingerprintTitle": "Remove Fingerprint",
        "removeHelp": "This removes {{name}}. Fingerprints get wiped from the reader before the backend map.",
        "removing": "Removin'...",
        "cancelTitle": "Cancel Key Enrollin'",
        "cancelHelp": "Cancellin' from the same session usually needs no admin PIN. If asked, type it and retry.",
        "adminPinOptional": "Admin PIN (optional)",
        "cancelling": "Cancellin'...",
        "enrollmentErrors": {
          "wrong_reader": "Scan at the picked reader.",
          "wrong_source": "Scan from the picked source kind.",
          "reader_enrollment_disabled": "Enrollin' is brigged for this reader.",
          "credential_value_missing": "The scan had no usable tag value.",
          "enrollment_mismatch": "Second scan didn't match. Scan the same tag again.",
          "ndef_unavailable": "The reader couldn't read the needed NDEF message.",
          "ndef_malformed": "The tag gave mangled NDEF content.",
          "ndef_too_large": "NDEF message busts the 2 KiB safety limit.",
          "reader_cannot_verify_composite": "The reader can't check a composite tag. Use a PN532 with current RUBISE firmware.",
          "ha_tag_uuid_invalid": "The NDEF message has a bad Home Assistant tag UUID.",
          "scans_do_not_match": "The two print scans didn't match. Nothin' enrolled; same finger, reset between scans.",
          "image_too_messy": "Print too smudgy. Swab the sensor, reset yer finger and try again.",
          "features_not_found": "Not enough print detail. Reset yer finger and try again.",
          "invalid_slot": "The module refused the slot. Freshen the slot tally and retry.",
          "storage_write_failed": "The module couldn't save the print. Check it and retry.",
          "sensor_error": "The print sensor refused. Check its wirin' and try again.",
          "device_failed": "The print module couldn't finish enrollin'.",
          "fingerprint_slot_owned": "This print already belongs to a RUBISE crewmate. Nothin' was changed.",
          "wrong_reader_named": "That scan came from {{reader}}. Scan at the picked reader, or cancel and pick {{reader}} instead.",
          "wrong_reader_disabled": "That scan came from {{reader}}, and she be in the brig. Cancel, enable {{reader}} under Reader links, then enroll again and pick her.",
          "credential_used_by_action_tag": "This tag already runs deeds, so it can't be a personal tag."
        },
        "tagReaderChoiceHelp": "Pick the reader for scannin'. Once enrollin' starts, scan the tag twice.",
        "tagScanFirst": "Scan the tag on the picked reader.",
        "tagReviewHelp": "Check the details, start enrollin' and scan twice here.",
        "tagEnrolled": "Tag taken aboard",
        "rfidEnrolled": "RFID key enrolled",
        "fingerprintEnrolled": "Fingerprint taken aboard",
        "enrollmentFailed": "Enrollin' didn't finish",
        "enrollmentEnded": "Enrollin' ended: {{reason}}",
        "panelScannerGroup": "Alarm panel scanner",
        "panelScannerBusy": "{{panel}} (swamped)",
        "panelScannerHelp": "The panel shows the matey's name and takes the next QR code, barcode or NFC tag. One scan does it.",
        "copyNote": "Printed QR codes and barcodes can be copied. Use 'em only where that risk is fine.",
        "panelScanTitle": "Scan on an alarm panel",
        "panelScanWaiting": "Waitin' for a scan on {{panel}}.",
        "panelScanRegistered": "Listed: {{value}}",
        "panelScanSameUser": "This matey already has this code or tag.",
        "panelScanOtherUser": "This code or tag is another's. Nothin' changed.",
        "panelScanExpired": "Nothin' scanned in time.",
        "panelScanCancelled": "Scan ask cancelled.",
        "panelScanAction": "Scan on alarm panel",
        "panelScannerChoose": "Or scan with an alarm panel tablet:",
        "panelScanHold": "{{panel}} asks to scan for {{user}}. Hold the QR code, barcode or NFC tag to its camera or NFC reader.",
        "panelScanHelp": "Sign up a QR code, barcode or NFC tag with a tablet runnin' the RUBISE app as an Alarm Panel. One scan does it. Captains can also do it in the RUBISE app, under Tools → Tags.",
        "panelScanNoPanels": "No Alarm Panel aboard. Give a tablet the Alarm Panel role in the RUBISE app to scan here."
      },
      "absence": {
        "open": "Away…",
        "manage": "Gone ashore…",
        "badge": "Away",
        "badgeUntil": "Away till {until}",
        "dialogTitle": "{name} is ashore",
        "explain": "Mark someone Absent while they be away, say on a trip. All returns by itself after.",
        "effectAlerts": "Their phones get no alarm parrots.",
        "effectDeparture": "Phone departure skips 'em: their departure rules pause and never stall others' armin'.",
        "effectSos": "SOS and duress alerts still reach 'em if they're an SOS recipient.",
        "effectApp": "They can still open the app, spy the alarm and use their PIN.",
        "untilDate": "Till a date and time",
        "until": "Away till",
        "untilTurnedOff": "Till someone ends it",
        "pinHelp": "An admin PIN is needed to start, change or end an absence.",
        "pinRequired": "Type a captain's PIN.",
        "untilInvalid": "Pick a proper date and time.",
        "untilPast": "The end must be ahead.",
        "noAdminWarning": "Every captain would be away, so nobody hears security alerts like failed PIN tries.",
        "start": "Mark as away",
        "update": "Bury changes",
        "end": "Back aboard",
        "saveFailed": "Couldn't bury the absence.",
        "badgeOnHold": "Away · on hold",
        "householdOnHold": "That'd mark the whole household Absent, so Absent goes on hold: alarm alerts still reach all till one returns. If all leave, arm Away or Vacation.",
        "householdUncovered": "That'd mark the whole household Absent with the safeguard off, so nobody hears the alarm. If all leave, arm Away or Vacation.",
        "onHoldNow": "The whole household is Absent, so it's on hold: alarm alerts reach all till one returns.",
        "householdUncoveredNow": "The whole household is Absent and the safeguard is off: nobody is told if the alarm goes off.",
        "safeguardTitle": "Away household mates",
        "safeguardExplain": "Absent is set by hand only. Household safeguard: if all with a phone or target in RUBISE are Absent, it goes on hold and alerts keep reachin' all. Changin' this needs a captain's PIN.",
        "safeguardOn": "Household safeguard on",
        "safeguardOff": "Household safeguard off",
        "safeguardTurnOn": "Rouse the household safeguard",
        "safeguardTurnOff": "Brig the household safeguard",
        "safeguardOffWarning": "With the safeguard off, all Absent means nobody is told if the alarm goes off."
      },
      "pinRule": "A PIN has 4 to 10 digits.",
      "guestCannotDisarm": "A passenger can arm but not disarm. Pick Crewmate if they need to board while the alarm be on."
    },
    "sos": {
      "title": "SOS / Duress!",
      "description": "Rig silent duress, panic deeds, emergency-only sources, incident parrots and outside SOS events.",
      "status": {
        "disabled": "In the brig",
        "ready": "Ship-shape",
        "active": "Trouble afoot",
        "acknowledged": "Heard"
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
        "silentDuressDescription": "Keeps alarm screens calm while a hidden emergency incident is made and trusted mates told.",
        "loudPanicDescription": "Makes a visible emergency and sends emergency parrots. Pair with sirens or deeds.",
        "incidentOnlyDescription": "Makes and tells an SOS/Duress incident without changin' the alarm state.",
        "triggerAlarmDescription": "Makes an SOS/Duress incident and triggers the alarm the normal way.",
        "silent_duress": {
          "label": "Silent duress",
          "description": "Keeps alarm screens calm while a hidden emergency incident is made and trusted mates told."
        },
        "loud_panic": {
          "label": "Loud panic",
          "description": "Makes a visible emergency and sends emergency parrots. Pair with sirens or deeds."
        },
        "incident_only": {
          "label": "Incident only",
          "description": "Makes and tells an SOS/Duress incident without changin' the alarm state."
        },
        "trigger_alarm": {
          "label": "Trigger alarm",
          "description": "Makes an SOS/Duress incident and triggers the alarm the normal way."
        }
      },
      "behavior": {
        "title": "Ways",
        "guideTitle": "How it behaves"
      },
      "fields": {
        "clearAtPanelHelp": "A duress or SOS PIN starts an incident, and a normal PIN at a physical panel ends it, whatever this says.",
        "enabled": "Rouse SOS / Duress",
        "enabledHelp": "Lets emergency PINs, set sources, card swipes and panels raise SOS / Duress incidents.",
        "defaultDuressBehavior": "Default Duress ways",
        "defaultDuressBehaviorHelp": "Silent duress keeps the alarm lookin' calm while tellin' trusted mates.",
        "defaultSosBehavior": "Default SOS ways",
        "defaultSosBehaviorHelp": "Loud panic is for clear emergencies and can be set to trigger the alarm.",
        "blockAudibleDuringDuress": "Keep automations quiet in duress",
        "blockAudibleDuringDuressHelp": "While duress is live, automations skip noisy steps like sirens, speakers and spoken words. Lights, webhooks and parrots still run. Turn this off and a siren might give away that someone called for help.",
        "unknownSoundTitle": "RUBISE can't tell if these steps make noise",
        "unknownSoundBody": "These automation steps run on during duress. One drivin' a siren or speaker could give away a cry for help. Check each and remove noisy ones.",
        "unknownSoundMore": "And {{count}} more scallywags.",
        "includeDuressDetailsInEvents": "Put duress details in events",
        "includeDuressDetailsInEventsHelp": "Off by default, so Home Assistant events, MQTT and ESPHome nodes see duress as a plain silent SOS. Only for private watchin': anyone listenin' to HA events or MQTT could tell duress was used. “SOS cleared” reactions never run for duress, even with this on."
      },
      "incident": {
        "title": "Incident status",
        "none": "All quiet, no SOS incident.",
        "activeTitle": "Mayday afoot",
        "acknowledgedTitle": "Emergency incident heard",
        "started": "Started {{time}}",
        "acknowledgedBy": "Heard by {{actor}} at {{time}}",
        "acknowledgeHelp": "Acknowledgin' logs that an admin saw it. The incident stays live till cleared.",
        "acknowledgeDialogHelp": "Enter an admin PIN or enabled SOS incident control PIN to acknowledge.",
        "acknowledgeAdminPinHelp": "Enter an admin PIN or a valid SOS incident control PIN allowed to acknowledge.",
        "source": "Source: {{source}}",
        "clearHelp": "Clearin' stops repeat parrots and logs who ended the emergency.",
        "clearAdminPinHelp": "Enter an admin PIN or a valid SOS incident control PIN allowed to clear."
      },
      "pins": {
        "title": "PIN settings",
        "duressTitle": "Duress PIN",
        "duressDescription": "Use when forced to disarm. The system can seem to disarm while trusted mates are told in silence and a Duress incident is logged.",
        "duressDefaultPin": "Default Duress PIN: {{pin}}",
        "sosTitle": "SOS PIN",
        "sosDescription": "For loud panic or emergency. It can panic, trigger the alarm or just log, per the chosen ways.",
        "sosDefaultPin": "Default SOS PIN: {{pin}}",
        "incidentControlSection": "Trouble helm",
        "incidentControlTitle": "SOS incident control PIN",
        "incidentControlDescription": "Optional PIN to hear or clear an active SOS/Duress incident from the keypad. It won't raise SOS; works only during an SOS/Duress incident.",
        "incidentControlDefaultPin": "Default SOS incident control PIN: {{pin}}",
        "incidentControlMode": "When this PIN is typed",
        "incidentControlModeHelp": "Pick what this PIN does while an SOS/Duress incident is live.",
        "incidentControlModeHelpAcknowledgeThenClear": "First good entry acknowledges and pauses nags. A second clears it.",
        "incidentControlModes": {
          "disabled": "Do nothin' / Brigged",
          "acknowledge": "Hear incident",
          "clear": "Stand down incident",
          "acknowledgeThenClear": "Hear first, clear on second entry"
        },
        "defaultPinHelp": "Change this PIN before leanin' on emergency mode. Default emergency PINs must be changed or plainly confirmed first.",
        "defaultWarning": "Default emergency PINs are easy to guess. Change the Duress PIN, SOS PIN and SOS incident control PIN before trustin' SOS / Duress, or tick \"I understand\" to test with 'em.",
        "confirmDefaultPin": "I grasp the risk and allow default emergency PINs",
        "adminPinDialogHelp": "Enter an admin PIN to approve this emergency PIN change.",
        "newDuressPin": "New Duress PIN",
        "newSosPin": "New SOS PIN",
        "newIncidentControlPin": "New SOS incident control PIN",
        "defaultPinChanged": "The default PIN has been swapped out.",
        "offWarning": "SOS / Duress be in the brig, so these PINs do nothin' yet."
      },
      "notifications": {
        "title": "Parrots and escalation",
        "severity": "How dire",
        "severityHelp": "Sets how the parrot engine sends SOS/Duress alerts, with per-gear sound, buzz and volume override.",
        "volumeOverrideTitle": "Volume override",
        "volumeOverrideHint": "Volume override is set per gear in Notifications > Devices.",
        "openDevices": "Open parrot gear",
        "repeatUntil": "Repeat parrots",
        "repeatUntilHelp": "Sets when emergency nags stop.",
        "repeatInterval": "Repeat gap (seconds)",
        "repeatIntervalHelp": "At least 30 seconds. Default 300.",
        "groupsHelp": "Parrot groups that get SOS / Duress incidents.",
        "devicesHelp": "Direct parrot gear that gets SOS / Duress incidents.",
        "peopleLabel": "Folk to tell",
        "peopleHelp": "Each matey hears on every phone posted to 'em. A phone with both apps hears once, via the RUBISE app.",
        "personNoPhone": "No phone given. Give one in Users.",
        "noPeople": "No crew on watch yet. Add folk in Users.",
        "moreTargets": "More targets",
        "moreTargetsCount": "More targets ({{count}} picked)",
        "moreTargetsHelp": "Parrot groups and lone phones, for setups not by person.",
        "volumeOverrideCompanionHint": "For Companion app phones only, set per gear in Notifications > Devices. RUBISE app phones use the app's alarm sound."
      },
      "acknowledgement": {
        "title": "Heard ways",
        "description": "Hearin' confirms the incident is seen. It don't clear the emergency.",
        "stopReminders": "Hearin' stops repeat reminders",
        "stopRemindersHelp": "On by default. The incident stays live, but nags stop once acknowledged.",
        "stopEscalation": "Hearin' stops escalation",
        "stopEscalationHelp": "Off by default. Leave escalation on unless an acknowledge is enough to stop it.",
        "sendConfirmation": "Send heard confirm",
        "sendConfirmationHelp": "Send a result nod back to the gear that acknowledged, when action confirms are on.",
        "requirePin": "Need PIN to hear",
        "requirePinHelp": "When on, acknowledgin' here needs an admin PIN or enabled SOS incident control PIN."
      },
      "repeat": {
        "never": "Don't repeat",
        "acknowledged": "Till heard",
        "cleared": "Till cleared"
      },
      "readiness": {
        "title": "Mayday readiness",
        "description": "Run this list before trustin' SOS / Duress for real. It's a guide; the ship still enforces all guard rules.",
        "readyBadge": "Ship-shape",
        "warningBadgeOne": "1 item",
        "warningBadgeMany": "{{count}} items",
        "summaryReady": "Core SOS / Duress setup looks ready.",
        "summaryWarningOne": "1 item may need a squint before ye rely on it.",
        "summaryWarnings": "{{count}} items may need a squint before ye rely on it.",
        "privacyTitle": "Silent duress secrecy",
        "privacyDesc": "Silent duress keeps alarm screens calm. Admin/config views may still show incidents for safety and audit.",
        "systemEnabledTitle": "SOS / Duress on watch",
        "systemEnabledDesc": "Emergency PINs, sources, gestures and panel intents can make incidents.",
        "systemDisabledTitle": "SOS / Duress in the brig",
        "systemDisabledDesc": "Emergency signals make no SOS / Duress incidents till the feature is roused.",
        "duressReadyTitle": "Duress PIN ready",
        "duressReadyDesc": "The Duress PIN is on and not the default.",
        "duressDefaultTitle": "Duress PIN still default",
        "duressDefaultDesc": "Change the Duress PIN or confirm the default before real use.",
        "duressDisabledTitle": "Duress PIN in the brig",
        "duressDisabledDesc": "Forced-disarm duress by PIN is off. Other sources still work if on.",
        "sosReadyTitle": "SOS PIN ready",
        "sosReadyDesc": "The SOS PIN is on and not the default.",
        "sosDefaultTitle": "SOS PIN still default",
        "sosDefaultDesc": "Change the SOS PIN or confirm the default before real use.",
        "sosDisabledTitle": "SOS PIN in the brig",
        "sosDisabledDesc": "SOS PIN activation is off. Other sources still work if on.",
        "notificationsReadyTitle": "Parrots ready",
        "notificationsReadyDesc": "SOS / Duress can use the parrot engine and gear delivery rules.",
        "notificationsDisabledTitle": "Parrots grounded",
        "notificationsDisabledDesc": "Incidents still get logged, but parrots may reach no one.",
        "targetsReadyTitle": "Parrot targets picked",
        "targetsReadyDesc": "Set groups or gear will get SOS / Duress parrots.",
        "targetsMissingTitle": "No SOS / Duress targets picked",
        "targetsMissingDesc": "Pick a parrot group or gear so trusted mates hear.",
        "testReadyTitle": "Test sent lately",
        "testReadyDesc": "A config-panel SOS / Duress test is in the audit log.",
        "testMissingTitle": "No recent test",
        "testMissingDesc": "Send a test incident after riggin' targets and delivery.",
        "repeatReadyTitle": "Repeat reminders on",
        "repeatReadyDesc": "Active incidents repeat till the stop condition.",
        "repeatOffTitle": "Nags off",
        "repeatOffDesc": "Emergency parrots go once unless another incident deed happens.",
        "clearProtectedTitle": "Clear needs admin PIN",
        "clearProtectedDesc": "Clearin' an active incident needs admin confirm.",
        "clearUnprotectedTitle": "Clear needs no admin PIN",
        "clearUnprotectedDesc": "Incidents can be cleared here with no admin PIN.",
        "sourcesReadyTitle": "Emergency sources rigged",
        "sourcesReadyDesc": "A dedicated sensor or hardware source can make incidents.",
        "sourcesMissingTitle": "No emergency sources rigged",
        "sourcesMissingDesc": "Fine if ye only use emergency PINs or card gestures.",
        "warningBadgeMany_one": "{{count}} item",
        "summaryWarnings_one": "{{count}} item may need a squint before ye rely on it."
      },
      "testing": {
        "title": "Testin' and delivery peek",
        "summary": "Peek who gets told and send test incidents.",
        "description": "Use before trustin' SOS / Duress. Tests leave audit entries marked as config-panel tests.",
        "severity": "How dire",
        "targets": "Will tell",
        "repeat": "Repeat rules",
        "lastTest": "Last test",
        "noLastTest": "No test incident sent yet",
        "lastTestBadge": "Tested",
        "noTestBadge": "Untried",
        "noTargets": "No targets picked",
        "moreTargets": "+ {{count}} more",
        "deliveryTitle": "Gear delivery ways",
        "deliveryDesc": "SOS / Duress uses the parrot engine, with per-gear sound, buzz, lingo and volume override.",
        "confirm": "This sends real parrots to all who get SOS / Duress incidents and makes a test incident. Clear it after.",
        "send": "Send a trial"
      },
      "escalation": {
        "summary": "SOS / Duress escalation is rigged in Notifications. It runs only if an incident stays active past the delay.",
        "openSettings": "Open escalation setup"
      },
      "sources": {
        "title": "Mayday sources",
        "description": "Dedicated sensors and hardware can make SOS / Duress incidents without bein' alarm controls.",
        "addTitle": "Add mayday source",
        "editTitle": "Edit mayday source",
        "profile": "Profile",
        "behavior": "Ways",
        "participation": "Alarm part",
        "emergencyOnly": "Mayday-only source",
        "alsoAlarmSensor": "Also alarm snitch",
        "emergencyOnlyHelp": "Emergency-only sources go to a hidden non-triggerin' SOS deck. Use also-alarm-sensor only if it should join normal watches."
      },
      "haEvents": {
        "title": "Home Assistant events",
        "description": "SOS/Duress incidents also fire Home Assistant events for automations beyond RUBISE Home Alarm.",
        "expand": "Show event names"
      },
      "actions": {
        "acknowledge": "I hear ye",
        "clearIncident": "Stand down incident",
        "setDuressPin": "Set Duress PIN",
        "setSosPin": "Set SOS PIN",
        "setIncidentControlPin": "Set SOS control PIN",
        "addSource": "Add source",
        "testDuress": "Test Duress incident",
        "testSos": "Test SOS incident"
      },
      "recent": {
        "title": "Recent mishaps",
        "description": "Recent SOS/Duress doin's at a glance. Audit records stay even if this list is cleared.",
        "displayWindow": "Recent incident window",
        "displayWindowHelp": "How long cleared incidents stay listed. Audit records stay.",
        "displayWindow7": "7 days",
        "displayWindow14": "14 days",
        "displayWindow30": "30 days",
        "displayWindowAll": "The lot",
        "clear": "Swab recent incidents",
        "clearConfirmTitle": "Swab recent incidents?",
        "clearConfirmBody": "This only hides cleared incidents from the SOS / Duress list. Audit records and alarm history stay.",
        "empty": "No recent incidents.",
        "emptyAfterClear": "Cleared incidents stay in audit history."
      },
      "incidents": {
        "duressCreated": "Duress incident made",
        "sosCreated": "SOS incident made",
        "cleared": "SOS incident stood down",
        "acknowledged": "SOS incident heard",
        "event": "SOS / Duress trouble",
        "testIncident": "Practice incident",
        "sourceLine": "Source: {{source}}",
        "actorLine": "Source: {{source}} · By: {{actor}}",
        "acknowledgeAdminPinHelp": "Enter an admin PIN or a valid SOS incident control PIN allowed to acknowledge.",
        "clearAdminPinHelp": "Enter an admin PIN or a valid SOS incident control PIN allowed to clear.",
        "statusCreated": "On watch",
        "statusAcknowledged": "Heard",
        "statusCleared": "All clear",
        "statusHeldBack": "Kept hushed"
      },
      "audit": {
        "sos_triggered": "Incident made",
        "sos_cleared": "Trouble stood down",
        "sos_acknowledged": "Incident heard",
        "sos_pin_changed": "SOS PIN changed",
        "duress_pin_changed": "Duress PIN changed",
        "ack_clear_pin_changed": "SOS incident control PIN changed",
        "sos_acknowledged_by_incident_control_pin": "Incident heard with SOS incident control PIN",
        "sos_cleared_by_incident_control_pin": "Incident cleared with SOS incident control PIN",
        "sos_incident_control_pin_rejected": "SOS incident control PIN refused",
        "sos_notification_action_rejected": "SOS notification action refused",
        "sos_clear_policy_changed": "Clear rules changed",
        "sos_audible_action_blocked": "Automation step hushed in duress"
      },
      "errors": {
        "pinMin6": "Emergency PIN needs at least 6 digits",
        "pickSource": "Pick a looked-after emergency source first",
        "confirmDefaultDuressPin": "Change the Duress PIN or tick \"I understand\" before rousin' it.",
        "confirmDefaultSosPin": "Change the SOS PIN or tick \"I understand\" before rousin' it.",
        "confirmDefaultIncidentControlPin": "Change the SOS incident control PIN or tick \"I understand\" before rousin' it."
      },
      "recipients": {
        "title": "Who hears",
        "noOneElse": "Nobody else would hear. Add another phone or matey.",
        "noOneElseHelp": "Ye can still bury. A one-matey home can lean on sirens or automations.",
        "affected": "Touches: {{ways}}",
        "checking": "Checkin' who would hear...",
        "unavailable": "Couldn't check who would hear.",
        "unavailableHelp": "This don't prove anyone would hear.",
        "nobodyElse": "Nobody else",
        "viaEscalation": "{{name}} (later, if not cleared)",
        "noWays": "No way to raise SOS is on yet.",
        "phoneWay": "SOS button on {{name}}",
        "pill": "See who hears",
        "personNoPhone": "{{name}} has no phone that can get alerts.",
        "personDisabled": "{{name}} is brigged or gone."
      },
      "guide": {
        "howItEnds": "To end an incident, type a normal PIN at a wall panel or keypad, even if it shows Disarmed.",
        "open": "Guided riggin'",
        "stepOf": "Step {{step}} of {{total}}: {{title}}",
        "stepStart": "How it starts",
        "stepAction": "What it does",
        "stepWho": "Who hears",
        "stepTest": "Safe drill",
        "testHelp": "Sends a test notice to these phones. No siren, alarm or incident.",
        "testSend": "Send a trial",
        "checkReceipts": "Check receipts",
        "sent": "Sent",
        "received": "Received",
        "unknown": "Unconfirmed",
        "failed": "Not received",
        "cooldown": "Wait a tick, then retry.",
        "testFailed": "Couldn't send the test."
      }
    },
    "escalation": {
      "title": "Escalation",
      "description": "Extra parrots if an alarm or SOS stays unsolved. Default targets hear at once; escalation targets only after the delay.",
      "enabled": "Rouse escalation",
      "delayValue": "{{seconds}}s delay",
      "delay": {
        "label": "Escalate after",
        "default": "Default is 600 seconds (10 minutes). Least is 60 seconds."
      },
      "targets": "Escalation targets",
      "targetsHelp": "Pick extra parrot groups or gear to hail only on escalation.",
      "targetCount": "{{count}} targets",
      "groups": "Parrot groups",
      "devices": "Single gear",
      "severity": "How dire",
      "fireEvent": "Fire Home Assistant event",
      "eventName": "Event name",
      "eventHelp": "Fancy automations can listen for this Home Assistant event.",
      "stopWhenAcknowledged": "Stop when heard",
      "alarm": {
        "title": "Alarm raised higher",
        "description": "Escalate if the alarm stays triggered past the delay.",
        "flowHelp": "Normal alarm targets hear at once. Escalation targets hear only if the alarm's still on after the delay."
      },
      "sos": {
        "title": "SOS / Duress escalation",
        "description": "Escalate if an SOS or duress incident stays active past the delay.",
        "flowHelp": "Normal SOS targets hear at once. Escalation targets only if the incident's still live after the delay."
      },
      "repeat": {
        "enabled": "Repeat escalation",
        "interval": "Repeat every",
        "maxRepeats": "Most repeats",
        "maxRepeatsHelp": "0 means repeat till the alarm or incident is sorted."
      },
      "warning": {
        "title": "Mind the escalation",
        "body": "It can tell more folk or fire automations if an alarm or SOS stays unsolved. Test it and make sure they know what it means.",
        "silentDuress": "Escalatin' silent duress can give away the emergency to more folk. Only escalate to trusted targets.",
        "autoReset": "These modes stow the alarm afore the delay be done, so it never escalates: {modes}. Use a shorter delay, or turn off “Auto-stow after timeout” for these modes."
      },
      "test": {
        "alarmNotification": "Test alarm escalation parrot",
        "sosNotification": "Test SOS escalation parrot",
        "event": "Fire test escalation event",
        "success": "Escalation test sent.",
        "failed": "Escalation test flopped."
      },
      "history": {
        "alarmScheduled": "Alarm escalation planned",
        "alarmCancelled": "Alarm escalation cancelled",
        "alarmSent": "Alarm escalation sent",
        "sosScheduled": "SOS escalation planned",
        "sosCancelled": "SOS escalation cancelled",
        "sosSent": "SOS escalation sent"
      },
      "events": {
        "alarmEscalated": "Alarm raised higher",
        "sosEscalated": "SOS raised higher"
      },
      "errors": {
        "noTargets": "Pick escalation targets or rouse the Home Assistant event.",
        "invalidDelay": "Escalation delay must be at least 60 seconds.",
        "targetMissing": "An escalation target be gone."
      },
      "targetCount_one": "{{count}} target",
      "people": "Folk"
    },
    "modes": {
      "title": "Watch Orders",
      "subtitle": "Compare and rig how each watch guards decks, handles timin' and skips snitches.",
      "sharedZones": "Shared across decks",
      "expand": "Unroll watch details",
      "collapse": "Roll up watch details",
      "summary": {
        "label": "Watch setup tally",
        "modes": "Watch Orders",
        "enabled": "Modes on watch",
        "zonesUsed": "Decks used",
        "customDelays": "Custom delays",
        "exceptions": "Snitch exceptions"
      },
      "sections": {
        "identity": "Watch identity",
        "identityHelp": "Set the label and whether guarded snitch doin's trigger at once or start an entry delay.",
        "protection": "Guardin'",
        "timing": "Timin'",
        "notifications": "Alarm parrots",
        "notificationsHelp": "Pick how severe this mode's trigger and later still-triggered nags are. Entry Delay and other parrots keep their own.",
        "zoneDelays": "Deck delays",
        "exceptions": "Snitch exceptions",
        "impact": "Setup impact",
        "impactHelp": "These count maybe-guarded snitches from the setup. Live state gets judged when the mode is used."
      },
      "card": {
        "zoneCount": "{{count}} active decks",
        "sensorCount": "{{count}} snitches",
        "customDelayCount": "{{count}} custom delays",
        "exceptionCount": "{{count}} exceptions",
        "noProtectedZones": "No guarded decks",
        "noProtectedZonesHelp": "This watch guards no decks now. It can arm, but deck snitches won't trigger it.",
        "includesUnassigned": "Includes strays",
        "unassignedWarning": "Strays are included. New or messy snitches may sway this watch till placed on a deck.",
        "emptyZone": "Empty deck",
        "noZonesConfigured": "No guard decks yet. Make some before ye trust this watch.",
        "activateZoneForDelay": "Wake a deck in Guardin' before givin' it a delay.",
        "noSensorsConfigured": "No snitches for watch exceptions.",
        "redundantException": "Not on an active deck now; kept for later",
        "alwaysOnSensor": "On an Always-on deck; never sleeps",
        "potentiallyProtected": "Possibly guarded snitches",
        "activeExceptions": "Exceptions on active decks",
        "sensorCount_one": "{{count}} snitch",
        "exceptionCount_one": "{{count}} exception",
        "zoneCount_one": "{{count}} active deck"
      },
      "labels": {
        "disarmed": "Disarmed, arr",
        "armed_home": "Armed, home",
        "armed_away": "Armed, ashore",
        "armed_night": "Armed, night",
        "armed_vacation": "Armed, shore leave",
        "armed_custom_bypass": "Custom skip",
        "triggered": "TRIGGERED!",
        "pending": "Holdin' breath",
        "arming": "Battenin' down",
        "arming_home": "Arming, home",
        "arming_away": "Arming, away",
        "sos_triggered": "SOS / Duress triggered!",
        "sos_cleared": "SOS / Duress stood down, all calm"
      },
      "exitDelay": "Exit delay",
      "entryDelay": "Entry delay",
      "triggerDelay": "Trigger delay",
      "enabled": "Watch on duty",
      "fields": {
        "modeLabel": "Watch name",
        "modeLabelDescription": "A custom name for the panel and Smart Alarm Card. Leave empty for the translated default.",
        "useTranslatedDefault": "Use the translated default",
        "triggerType": "Trigger type",
        "triggerTypeDescription": "Instant rings at once. Entry delay gives ye time to disarm first.",
        "exitDelaySeconds": "Exit delay (seconds)",
        "exitDelayDescription": "Time to leg it before this watch arms.",
        "entryDelaySeconds": "Time to disarm after an entry-delay deck squawks.",
        "triggerTimeoutSeconds": "Trigger timeout (seconds)",
        "triggerTimeoutDescription": "How long the alarm rings before it resets.",
        "autoResetAfterTimeout": "Auto-stow after timeout",
        "autoResetDescription": "When off, the alarm rings till disarmed.",
        "activeZonesAndDelays": "Active decks",
        "excludedSensors": "Snitch exceptions",
        "excludedSensorsDescription": "Skip single snitches in this watch only if decks aren't enough.",
        "delay": "Delay",
        "delayMinusOne": "Use watch delay",
        "zoneDelayDescription": "Pick which decks this watch guards."
      },
      "delays": {
        "title": "Timin'",
        "edit": "Set exit time, entry time and alarm length.",
        "exitDelay": "Exit delay",
        "entryDelay": "Entry delay",
        "triggerTimeout": "Trigger timeout",
        "autoReset": "Auto-stow after timeout",
        "summary": "Exit: {exit}s · Entry: {entry}s · Trigger timeout: {timeout}",
        "stayTriggeredUntilDisarmed": "Alarm rings till disarmed.",
        "untilDisarmed": "Till disarmed"
      },
      "zoneDelays": {
        "title": "Deck delays",
        "description": "Give each deck its own entry delay.",
        "sharedSensorHelp": "A snitch in many live decks needs the same delay from each. Line 'em up before buryin' the mode.",
        "edit": "Edit deck delays",
        "useModeDefault": "Use watch delay",
        "instant": "At once",
        "custom": "Custom delay",
        "customSeconds": "Custom delay seconds",
        "inactive": "Asleep",
        "summary": {
          "default": "Uses watch delay",
          "instant": "At once",
          "custom": "Custom delay: {seconds}s"
        },
        "validation": {
          "invalid": "Give a delay in seconds."
        }
      },
      "triggerTypes": {
        "instant": "At once",
        "entry": "Entry delay"
      },
      "notificationSeverity": {
        "label": "Alarm parrot severity",
        "description": "For Alarm Triggered and Still-Triggered Reminder parrots from this watch. Message Editor delivery settings win.",
        "cardSummary": "Parrots: {{severity}}",
        "options": {
          "device_default": "Use the gear's default",
          "info": "Gossip",
          "warning": "Heads up",
          "critical": "Critical, arr",
          "emergency": "Mayday"
        },
        "help": {
          "device_default": "Each spot uses its own default parrot mode unless Message Editor says else.",
          "info": "Uses each spot's Info ways.",
          "warning": "Uses each spot's Warning ways.",
          "critical": "Uses each spot's Critical ways. Check sound and volume override before trustin' it.",
          "emergency": "Uses each spot's Emergency ways, maybe the strongest delivery."
        }
      },
      "openSensors": {
        "title": "Open doors and portholes",
        "description": "What RUBISE does if a door or porthole gapes while armin'. Motion snitches aren't checked.",
        "promptLabel": "When ye arm from the Smart Alarm Card",
        "prompt": {
          "confirm": "Ask first",
          "confirmHelp": "List open snitches and arm only after ye pick Arm anyway.",
          "warn": "Arm, then grumble",
          "warnHelp": "Arm at once and show what's open."
        },
        "armedLabel": "If a snitch is still open when armed",
        "armed": {
          "bypass": "Skip it till it shuts",
          "bypassHelp": "The alarm arms, sends an Armed with open sensors parrot and ignores that snitch till it shuts. Then it guards as usual.",
          "violation": "Treat it as an openin'",
          "violationHelp": "An open entry snitch starts the entry delay; an open instant one triggers the alarm, as if just opened."
        },
        "unattendedNote": "Schedules, phone departure, MQTT, NFC tags and HomeKit or Google can't ask, so they arm and warn. App widgets and parrot buttons too.",
        "allowedTitle": "Allowed agape",
        "allowedDescription": "Contacts that may stay open here, like a bunk door at night. Never reported, and skipped till they shut.",
        "notProtectedInMode": "not guarded in this watch",
        "noContacts": "No door, porthole or contact snitches set up."
      }
    },
    "zones": {
      "title": "Decks",
      "subtitle": "Sort snitches into decks and see how each joins the watches.",
      "addZone": "Add deck",
      "editZone": "Edit deck",
      "noZones": "No decks set up",
      "zoneName": "Deck name",
      "zoneNameRequired": "A deck needs a name",
      "options": {
        "title": "Deck ways"
      },
      "alwaysOn": {
        "label": "Always on watch (24-hour)",
        "help": "Snitches in this deck trigger the alarm at once in every state, even Disarmed and durin' delays. No mode turns 'em off. For gas, water or tamper snitches that must sound the siren.",
        "warning": "Alarm, sirens and Alarm Reactions go off day and night, even while ye be home and disarmed. Only add snitches that must always ring.",
        "badge": "Always on watch",
        "impact": "Instant in every state, even Disarmed"
      },
      "confirmation": {
        "label": "Needs a second snitch",
        "help": "One snitch won't trigger the alarm. A second in this deck must trip within the window. Cuts false alarms from a twitchy one.",
        "notWithAlwaysOn": "Not for Always-on decks, they ring at once.",
        "window": "Confirmin' window",
        "note": "One trip is just logged. A lone door contact here won't ring the alarm by itself.",
        "needsTwo": "Two-snitch confirmin' needs two snitches on the deck.",
        "windowRange": "The window must be 10 to 600 seconds.",
        "badge": "Second snitch in {seconds}s"
      },
      "deleteZone": "Sink deck",
      "sensorsInZone": "Snitches on this deck",
      "noSensorsDiscovered": "No snitches found yet",
      "assignedSensors": "Posted snitches",
      "sensorCount": "{{count}} snitches",
      "unassignedDescription": "{{count}} snitches on no deck",
      "noSensors": "No snitches posted",
      "emptyZoneHelp": "Post snitches now or keep the deck for later gear.",
      "modeCount": "{{count}} active watches",
      "entryDelayCount": "{{count}} with entry delay",
      "notUsedByModes": "No watch on duty uses this deck.",
      "notUsedByModesShort": "Unused by watches",
      "modeImpact": "Watch impact",
      "modeImpactHelp": "A deck crew change touches every enabled mode guardin' it.",
      "entryDelay": "Entry delay",
      "instant": "At once",
      "customDelay": "{{seconds}} s custom",
      "manageSensors": "Mind snitches",
      "assignSensors": "Post snitches",
      "reviewModes": "Check watches",
      "unassignedWarning": "These snitches have no deck, so they count in every arm mode. Pick a deck for each one.",
      "unassignedEmpty": "All found snitches are posted",
      "unassignedHelp": "Fresh unposted snitches show here.",
      "sensorPickerHelp": "Pick the snitches this deck guards. One can sit in many normal decks.",
      "alsoBelongsTo": "Also on {{zones}}",
      "zoneIdentity": "Deck identity",
      "membershipWarning": "Changin' the crew here touches {{count}} watches on duty. Check their guardin' after buryin'.",
      "overlapReview": {
        "title": "Confirm shared snitches",
        "body": "These snitches already sit on another deck. Check the shared guardin' first.",
        "warning": "Wakin' any deck with a shared snitch guards it. One squawk counts once.",
        "memberships": "Decks: {{zones}}",
        "modes": "Watches maybe touched: {{modes}}",
        "delayConflictTitle": "Line up deck delays first",
        "delayConflict": "{{sensor}} has clashin' delays in {{mode}}: {{zones}}.",
        "confirm": "Confirm shared postin'",
        "back": "Go back"
      },
      "expand": "Unroll deck details",
      "collapse": "Roll up deck details",
      "summary": {
        "label": "Deck setup tally",
        "zones": "Decks",
        "assigned": "Posted snitches",
        "unassigned": "Strays",
        "empty": "Empty decks"
      },
      "emptyState": {
        "title": "Build yer first guard deck",
        "body": "Decks group snitches into areas the watches guard. Add one, then post snitches."
      },
      "deleteDialog": {
        "title": "Sink deck",
        "question": "Sink {{zone}}? Check the damage first.",
        "sensors": "Snitches with no other deck go stray",
        "modes": "Watches on duty use this deck",
        "delays": "Custom delay mentions",
        "result": "Snitches be kept. One goes stray only with no other deck. Watches and timin' stay put.",
        "confirm": "Sink deck"
      },
      "builtin": {
        "entrance": "Gangway",
        "perimeter": "Hull",
        "interior": "Below deck",
        "unassigned": "Stray"
      },
      "sensorCount_one": "{{count}} snitch",
      "unassignedDescription_one": "{{count}} snitch on no deck",
      "modeCount_one": "{{count}} active watch",
      "chooseZone": "Pick a deck",
      "elsewhere": {
        "updated": "This deck was just changed elsewhere. Them changes show here now too.",
        "conflict": "This was changed elsewhere too: {{changes}}. Buryin' it keeps yer version.",
        "deleted": "This deck was scuttled elsewhere. Close this window to sail on."
      },
      "alertOnlyMember": "Squawk-only now: it sends word but don't sound the alarm. Tick it to move it to this deck.",
      "zoneNameTaken": "There be a deck called \"{{name}}\" already. Pick another name."
    },
    "sensorTypes": {
      "door": "Door",
      "contact": "Contact",
      "window": "Porthole",
      "pir": "Motion (PIR)",
      "motion": "Stirrin'",
      "rf": "RF Signal",
      "remote": "Remote / Button",
      "vibration": "Wobble",
      "smoke": "Smoke",
      "co": "Carbon monoxide",
      "water": "Water",
      "unknown": "Who knows",
      "camera": "Spyglass cam",
      "garage_door": "Garage hatch",
      "garage": "Garage hatch",
      "opening": "Openin'",
      "laser": "Laser beam",
      "glass_break": "Glass smash",
      "tamper": "Meddlin'",
      "gas": "Gas",
      "moisture": "Water leak",
      "leak": "Water leak",
      "occupancy": "Bums in seats",
      "presence": "Presence",
      "heat": "Heat",
      "sound": "Racket",
      "safety": "Safety"
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge built in",
      "externalRfBridge": "RF Bridge outside",
      "mqtt": "MQTT",
      "haEntity": "HA Entity",
      "camera": "Spyglass cam",
      "custom": "Custom",
      "unknown": "Who knows",
      "unmanaged": "Untended"
    },
    "sensors": {
      "title": "Snitches",
      "guidedTest": {
        "title": "Guided alarm drill",
        "subtitle": "Check snitches, keys, delays, parrots and outputs in a safe shadow run.",
        "notReady": "Can't start till the readiness checks pass.",
        "waiting": "Waitin' for a real squawk...",
        "events": "Sightin's",
        "shadow": {
          "title": "Shadow drill: the live alarm stays disarmed",
          "body": "Picked snitch and key events be watched with no entry delay, alarm, orders or hardware."
        },
        "errors": {
          "acknowledge": "Accept the shadow-test safety limit first.",
          "popupBlocked": "The browser blocked the print window. Allow pop-ups for Home Assistant and try again."
        },
        "readiness": {
          "warningTitle": "Readiness warnin'",
          "alarm_not_disarmed": "Disarm the alarm before a guided test.",
          "alarm_transition_or_incident_active": "Wait for the current alarm transition or incident to end.",
          "sos_incident_active": "Sort the active SOS or duress incident first.",
          "system_restore_active": "Wait for the system restore to finish.",
          "session_already_active": "A guided test is already runnin'.",
          "credential_enrollment_active": "Key enrollin' is on and may muddle key sightin's.",
          "rf_pairing_active": "RF pairin' is on and may muddle snitch sightin's."
        },
        "setup": {
          "session": "Test setup",
          "presets": "Quick presets",
          "sessionType": "Test kind",
          "name": "Test name",
          "namePlaceholder": "Riggin' drill",
          "duration": "Test length",
          "mode": "Watch to compare",
          "noMode": "No watch to compare",
          "phases": "Test stages",
          "zones": "Decks",
          "sensors": "Snitches",
          "credentials": "Keys and readers",
          "credentialsHelp": "Pick the real keys and readers for the shadow run.",
          "readers": "Key readers",
          "outputs": "Parrots and outputs",
          "outputsHelp": "Pick parrot and output targets. Parrots go the usual way. A picked output runs only after clear confirm and admin PIN.",
          "notificationTarget": "Parrot target",
          "actionTargets": "Deed and siren targets",
          "acknowledge": "I get it's a shadow test and the real alarm stays disarmed."
        },
        "presets": {
          "full_installation": "Whole ship",
          "sensors": "All alarm snitches",
          "credentials": "Keys and readers",
          "notifications": "Parrots only",
          "actions": "Sirens and deeds only"
        },
        "sessionTypes": {
          "full_installation": "Whole ship",
          "selected_zones": "Picked decks",
          "selected_sensors": "Picked snitches",
          "post_maintenance": "After-repair check",
          "failed_items_retest": "Retest the flops"
        },
        "actions": {
          "run": "Run guided drill",
          "sessions": "Test runs",
          "start": "Start drill",
          "resume": "Carry on",
          "pause": "Belay",
          "finish": "Finish drill",
          "needsReview": "Needs a squint",
          "inaccessible": "Mark out o' reach",
          "skip": "Skip it",
          "retest": "Try again",
          "rehearseDelays": "Rehearse delays in shadow",
          "sendNotification": "Send test parrot",
          "confirmOutput": "Do a live test of {target}? It may switch, sound or move. The alarm state won't change.",
          "liveTitle": "Live output test",
          "liveWarning": "This may wake the picked device. Needs a clear yes and a captain's PIN. It never arms or disarms RUBISE.",
          "adminPin": "Captain's PIN",
          "testOutput": "Run the test",
          "none": "No deed or siren target picked for this run."
        },
        "confirm": {
          "finish": "Finish this guided test and write the report?",
          "finishIncomplete": "{{count}} picked snitches aren't done. Finish and mark 'em for swabbin'?",
          "cancel": "Cancel this guided test? Sightin's so far stay in the report."
        },
        "tabs": {
          "session": "Test run",
          "reports": "Reports"
        },
        "phases": {
          "walk_test": "Snitch walkabout",
          "delays": "Delay check",
          "credentials": "Key test",
          "notifications": "Parrot check",
          "actions": "Deed and output check",
          "review": "Last look"
        },
        "phaseHelp": {
          "walk_test": "Set off each picked snitch. Contacts must open and shut; motion needs one wake.",
          "delays": "Check the mode's entry and exit timin' with no live countdown.",
          "credentials": "Show approved keys at their readers. The scan is watched but no alarm deed runs.",
          "notifications": "Check routin' and use the controlled parrot test to prove delivery.",
          "actions": "Check sirens, relays, MQTT, ESPHome and Orders outputs. The shadow run don't fire 'em.",
          "review": "Confirm results, limits and follow-up before finishin' the report."
        },
        "phaseResult": {
          "reviewed": "Checked in shadow; a live check may still be needed.",
          "inaccessible": "Couldn't be safely reached this time."
        },
        "credentials": {
          "waiting": "Show a real key at a reader. It's noted, but no alarm deed runs."
        },
        "delays": {
          "mode": "Watch to compare",
          "exit": "Exit delay",
          "entry": "Entry delay",
          "trigger": "Trigger delay",
          "noMode": "Pick a watch when makin' the run to rehearse its timin'."
        },
        "notifications": {
          "none": "No parrot target picked for this run."
        },
        "unknownReader": "Unknown reader",
        "session": {
          "expires": "Run ends {{value}}"
        },
        "metrics": {
          "total": "Picked",
          "passed": "Passed muster",
          "progress": "Headway",
          "attention": "Needs swabbin'",
          "credentials": "Keys sighted"
        },
        "status": {
          "waiting": "Waitin'",
          "in_progress": "Underway",
          "passed": "Passed muster",
          "needs_review": "Needs a squint",
          "skipped": "Skipped over",
          "inaccessible": "Out o' reach",
          "recognized": "Recognized",
          "denied": "Turned away",
          "starting": "Startin'",
          "active": "On watch",
          "paused": "Belayed",
          "completed": "Done",
          "cancelled": "Called off",
          "expired": "Gone stale",
          "failed": "Flopped",
          "unavailable": "Off sailing",
          "idle": "Not runnin'"
        },
        "event": {
          "start": "Drill started",
          "pause": "Drill belayed",
          "resume": "Drill carryin' on",
          "finish": "Drill finished",
          "cancel": "Drill called off",
          "sensor_observed": "Snitch sighted",
          "credential_observed": "Key sighted",
          "observation_ignored": "Dodgy sightin' ignored",
          "out_of_scope_sensor_observed": "Outsider snitch seen safely",
          "phase_result": "Stage result logged",
          "needs_review": "Snitch marked for a squint",
          "skip": "Snitch skipped",
          "inaccessible": "Snitch marked out o' reach",
          "retest_sensor": "Snitch retest started"
        },
        "reports": {
          "empty": "No guided test reports yet.",
          "json": "Fetch JSON",
          "csv": "Fetch CSV"
        }
      },
      "modern": {
        "title": "Snitches",
        "subtitle": "Mind who snitches are, their links, alarm part, decks, doin's and checkups.",
        "addSensor": "Add snitch",
        "addFromHa": "Add from Home Assistant",
        "addMqtt": "Add MQTT snitch",
        "addCustom": "Add custom snitch",
        "pairRf": "Pair RF snitch",
        "search": "Hunt snitches",
        "lastActivity": "Last squawk: {{value}}",
        "summary": {
          "label": "Snitch tally",
          "total": "Looked-after snitches",
          "enabled": "On watch",
          "disabled": "In the brig",
          "unassigned": "Stray",
          "alertOnly": "Squawk-only",
          "attention": "Need swabbin'"
        },
        "filters": {
          "source": "Sort by source",
          "status": "Sort by status",
          "all": "The lot",
          "integrated_rf_bridge": "RF Bridge Mast",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "camera": "Spyglass cam",
          "custom": "Custom",
          "unmanaged": "Untended",
          "event_mappings": "Event charts"
        },
        "status": {
          "all": "All statuses",
          "enabled": "On watch",
          "disabled": "In the brig",
          "alert_only": "Squawk-only",
          "unassigned": "Stray",
          "needs_attention": "Needs swabbin'"
        },
        "groups": {
          "count": "{{count}} items",
          "attention": "{{count}} need swabbin'",
          "integrated_rf_bridge": {
            "title": "Built-in RF Bridge Snitches",
            "description": "Paired snitches owned by the built-in RF Bridge."
          },
          "mqtt": {
            "title": "MQTT Snitches",
            "description": "Snitches run by plain MQTT events or state-topic links."
          },
          "ha_entity": {
            "title": "Home Assistant Entity Snitches",
            "description": "Home Assistant entities rigged as alarm inputs."
          },
          "camera": {
            "title": "Spyglass Snitches",
            "description": "Spyglass sightings run through the main snitch line."
          },
          "custom": {
            "title": "Custom Snitches",
            "description": "Hand-made and outside snitches RUBISE minds itself."
          },
          "unmanaged": {
            "title": "Untended Snitches",
            "description": "Squawk records with no looked-after snitch yet."
          },
          "event_mappings": {
            "title": "Outside Event Translation",
            "description": "Maps turnin' custom Home Assistant events into proper snitch squawks."
          },
          "count_one": "{{count}} item"
        },
        "badges": {
          "alertOnly": "Squawk-only",
          "unassigned": "Stray"
        },
        "health": {
          "healthy": "Link healthy",
          "available": "Entity ready",
          "manual": "No auto link",
          "missingBinding": "Needed link be missin'",
          "sourceUnavailable": "Source off sailing",
          "deviceIssue": "Gizmo needs swabbin'"
        },
        "details": {
          "identity": "Identity and part",
          "sourceBinding": "Source and link",
          "zoneModes": "Deck and watch impact",
          "participation": "Alarm part",
          "origin": "Origin",
          "bindings": "Links",
          "bindingHealth": "Link health",
          "currentState": "How she sails",
          "zone": "Deck",
          "activeModes": "Active in watches",
          "policy": "Ship rule",
          "normalPolicy": "Normal alarm part"
        },
        "actions": {
          "configure": "Rig",
          "more": "More snitch deeds",
          "expand": "Unroll snitch details",
          "collapse": "Roll up snitch details",
          "openRf": "Open RF Bridge",
          "openMqtt": "Open MQTT Manager",
          "openZones": "Open Decks",
          "openModes": "Open Watch Orders",
          "openAlerts": "Open Squawks",
          "splitCameraChannel": "Split snitch off",
          "channelSplit": "Detection got its own snitch. Post it on a deck in Decks.",
          "addMapping": "Add mapping"
        },
        "empty": {
          "noMatchesTitle": "No snitches match",
          "noMatches": "Change the hunt or filters, or add a snitch for this source.",
          "noUnmanaged": "No untended records match the filters.",
          "noMappings": "No outside mappings match the filters."
        }
      },
      "help": {
        "panelDescription": "Mind snitch ID, source bindings, alarm part and notes across RF, MQTT, Home Assistant and custom links.",
        "openAria": "Open Sensors help",
        "links": {
          "rf": "How RF snitch ownin' works",
          "mqtt": "How MQTT snitch bindings work",
          "ha": "How Home Assistant entity snitches work",
          "custom": "How custom snitches work",
          "unmanaged": "Check unminded doin's sources",
          "externalEvents": "How outside event tidyin' works"
        }
      },
      "managed": "Looked-after snitches",
      "unmanaged": "Untended snitches",
      "integratedRfBridge": "Built-in RF Bridge snitches",
      "externalRfBridge": "Outside RF Bridge compat snitches",
      "external": "Outside snitches",
      "custom": "Custom snitches",
      "externalEventNormalization": "Outside Event Translation",
      "addSensor": "Add snitch",
      "promoteToManaged": "Take aboard",
      "resetStats": "Wipe the tallies",
      "clearHistory": "Scrub history",
      "inject": "Fake a squawk",
      "reportStatistics": "Report tallies",
      "noCustomSensors": "No custom snitches yet. Add one below, or they show up when taken aboard.",
      "unmanagedDescription": "{{count}} have squawk history but no record",
      "unmanagedHelp": "have doin's history but no minded record",
      "unmanagedBadge": "Untended",
      "lastSeen": "Last sighted",
      "sections": {
        "integratedRfBridge": "Built-in RF Bridge Snitches",
        "integratedRfBridgeDesc": "Snitches from the built-in RF Bridge pairin' and import.",
        "mqtt": "MQTT Snitches",
        "mqttDesc": "Snitches run by MQTT sensor_event payloads or per-snitch MQTT state topics.",
        "haEntity": "HA Entity Snitches",
        "haEntityDesc": "Home Assistant binary_sensor entities rigged as alarm inputs.",
        "custom": "Custom Snitches",
        "customDesc": "Hand-made, stand-in, test or outside snitches with no source manager.",
        "unmanaged": "Untended Snitches",
        "unmanagedDesc": "Snitches with squawk history but no record.",
        "externalNormalization": "Outside Event Translation",
        "externalNormalizationDesc": "Map custom Home Assistant events into the alarm line by sayin' which fields be sensor ID, name, type, state and event."
      },
      "empty": {
        "noRfBridgeSensors": "No built-in RF Bridge snitches. Pair or import from the RF Bridge tab.",
        "noMqttSensors": "No MQTT snitches yet.",
        "noHaEntitySensors": "No HA entity snitches. Add one from Devices -> Alarm Inputs.",
        "noCustomSensors": "No custom snitches yet."
      },
      "warnings": {
        "rfBridgeDisabled": "Built-in RF Bridge is off. RF snitches stay for history, decks and fiddlin', but live RF is off.",
        "mqttDisabled": "MQTT Bridge is off. MQTT snitches be stored but get no updates."
      },
      "details": {
        "genericMqttSensorEvent": "Plain MQTT sensor_event source",
        "entity": "Entity",
        "format": "Format",
        "rfBridgeBinding": "RF Bridge link",
        "sourceHint": "Where from"
      },
      "origins": {
        "integratedRfBridge": "RF Bridge built in",
        "externalRfBridge": "RF Bridge outside compat",
        "external": "Outside"
      },
      "fields": {
        "sensorId": "Sensor ID",
        "sensorType": "Snitch kind",
        "sensorIdHelp": "Lowercase letters, digits, underscores only",
        "sensorName": "Snitch name",
        "displayName": "Display name",
        "stateOverride": "State override (optional)",
        "stateOverrideHelp": "e.g. \"open\" - blank to auto-spot",
        "alarmStateOverride": "Alarm state override (optional)",
        "alarmStateOverrideHelp": "Leave blank for current alarm state",
        "removeFromZones": "Take off decks",
        "removeFromZonesHelp": "Take this snitch out of all alarm decks.",
        "removeFromHeatmap": "Take off heatmap",
        "removeFromHeatmapHelp": "Hide from Heatmap, keepin' regular history.",
        "clearHistoryHelp": "Sink this snitch's doin's history and heatmap data for good.",
        "eventType": "Event kind",
        "maps": "Maps",
        "label": "Name tag",
        "haEventType": "HA Event kind",
        "mqttPerSensorTopic": "Per-snitch state topic",
        "mqttGenericSensorEvent": "Plain MQTT sensor_event topic",
        "mqttGenericSensorEventHelp": "This snitch listens on the shared MQTT sensor_event topic. The payload needs this sensor ID.",
        "activeOpenPayloads": "Active/open payloads",
        "inactiveClosedPayloads": "Quiet/shut payloads",
        "binarySensorEntityHelp": "Only binary_sensor entities work as alarm inputs for now."
      },
      "bindings": {
        "entityBindings": "Entity links",
        "noBindings": "No links, this snitch only hears RF",
        "addBinding": "Add link",
        "editBinding": "Edit link",
        "addEntityBinding": "Add entity link",
        "entityBinding": "Entity link",
        "mqttStateTopic": "MQTT state topic",
        "rfBridgeEvent": "RF Bridge event",
        "manualOnly": "Hand only",
        "enableBinding": "Turn link on",
        "entityId": "Entity ID",
        "activeStates": "Active states (comma-separated)",
        "activeStatesHelp": "Default: \"on\"",
        "mqttHelp": "MQTT bindings turn gear messages into Home Alarm snitch events.",
        "topic": "Topic",
        "topicHelp": "No wildcards in v1.1.",
        "payloadFormatText": "Text payload",
        "payloadFormatJson": "JSON payload",
        "qos": "QoS",
        "ignoreRetained": "Ignore retained messages",
        "ignoreRetainedHelp": "Advised. Retained MQTT messages shouldn't usually ring alarms.",
        "retainedCanTriggerAlarm": "Retained messages can ring the alarm",
        "retainedCanTriggerAlarmHelp": "Only if ye grasp the risk of replayed retained states.",
        "openPayloads": "Open payloads",
        "closedPayloads": "Shut payloads",
        "activePayloads": "Active payloads",
        "inactivePayloads": "Quiet payloads",
        "wetPayloads": "Wet payloads",
        "dryPayloads": "Dry payloads",
        "detectedPayloads": "Sighted payloads",
        "clearPayloads": "All-clear payloads",
        "jsonSensorIdPath": "JSON sensor ID path",
        "jsonSensorIdPathHelp": "Dot path for shared topics, like payload.id",
        "burstAndHealth": "Repeats and watchin'",
        "retriggerSeconds": "Repeat window (seconds)",
        "retriggerSecondsHelp": "Repeats of one live message in this window count once. Handy for chatty RF snitches.",
        "autoClearSeconds": "Clear after (seconds)",
        "autoClearSecondsHelp": "For trigger-only snitches: go clear after this time. Ignored if the snitch sends its own clear.",
        "supervisionHours": "Report missin' after (hours)",
        "supervisionHoursHelp": "Mark the snitch mum and tell ye when nothin' comes this long. 0 or empty is off.",
        "presetHealth": "Guided setup rigs these too: {{fields}}.",
        "jsonStatePath": "JSON state path",
        "jsonStatePathHelp": "Needed in JSON mode, like state or payload.state",
        "jsonEventPath": "JSON event path",
        "jsonEventPathHelp": "Optional. Beats the derived event.",
        "jsonNamePath": "JSON name path",
        "jsonNamePathHelp": "Optional display name for the log only.",
        "matchSensorId": "Match sensor ID",
        "matchSensorIdHelp": "Advised for shared JSON topics so one feeds many snitches.",
        "retainedWarning": "Don't let retained messages ring the alarm unless ye truly want old state replayed into it.",
        "normalization": "Payload tidyin'",
        "trimWhitespace": "Trim outer blank space",
        "trimWhitespaceHelp": "Strips spaces, tabs and line ends before matchin'.",
        "normalizeLineEndings": "Tidy line endings",
        "normalizeLineEndingsHelp": "Treats Windows and Unix line ends alike.",
        "caseSensitive": "Mind the capitals",
        "caseSensitiveHelp": "When on, ON and on differ.",
        "stripSurroundingQuotes": "Strip matchin' quotes",
        "stripSurroundingQuotesHelp": "Old salt fit option for gear that sends literal quotes.",
        "unknownPayloadPolicy": "Strange payload plan",
        "rejectKeepState": "Reject, keep current state",
        "removeKeepsSensor": "Removin' a link keeps the snitch and its sensor ID. Use Delete sensor to sink it and free the ID.",
        "kinds": {
          "ha_entity_state": "Entity link",
          "rf_bridge_event": "RF Bridge event",
          "manual": "Hand only",
          "mqtt_state": "MQTT state topic",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "validation": {
          "entityIdRequired": "Entity ID needed",
          "topicRequired": "Topic needed",
          "wildcardsNotSupported": "MQTT wildcards don't sail here yet",
          "invalidQos": "QoS must be 0, 1, or 2",
          "payloadMappingRequired": "Add one payload mappin' for text mode",
          "jsonStatePathRequired": "JSON state path needed",
          "payloadMappingOverlap": "One value can't mean both active and quiet: {{values}}",
          "invalidNumber": "Give a whole number from 0 to {{max}}."
        },
        "entityMissing": "Home Assistant knows no entity called {{entity}}. Check yer spellin'. Till it be there, this snitch guards nothin'."
      },
      "mqttHealth": {
        "inputOff": "MQTT sensor input is off. MQTT snitches be ignored till it's on.",
        "turnOn": "Turn on",
        "importZigbee2mqtt": "Haul in from Zigbee2MQTT",
        "online": "Aboard",
        "offline": "Overboard",
        "silent": "Mum",
        "battery": "Battery {{value}}%",
        "batteryLow": "Low battery {{value}}%",
        "tamper": "Meddlin'",
        "state": "State: {{value}}",
        "title": "MQTT gizmo",
        "lastMessage": "Last squawk",
        "connection": "Link",
        "unknown": "Who knows",
        "notReported": "Gizmo won't say",
        "batteryLabel": "Battery",
        "signal": "Signal",
        "subscribed": "Ears on topic",
        "recent": "Recent squawks",
        "noRecent": "No recent squawks. Hit Listen, then poke the snitch.",
        "listen": "Listen for the next squawk",
        "refresh": "Squint again",
        "listening": "Listenin' 2 minutes. Poke the snitch now.",
        "listenFailed": "Couldn't start listenin'."
      },
      "dialogs": {
        "injectEvent": "Fake an event",
        "injectHelp": "Fires a snitch event by hand, as if it had triggered.",
        "resetStatsHelp": "This zeroes tallies for {{name}}. Doin's history stays browsable.",
        "clearHistoryWarning": "This sinks every log entry for this snitch, all dates. No takin' it back. Tallies zero too.",
        "clearHistoryCannotUndo": "This sinks every log entry for this snitch, all dates. No takin' it back.",
        "typeSensorNameToConfirm": "Type the snitch's name to confirm",
        "deleteSensor": "Sink snitch",
        "deleteWarning": "Sinks the record for {{name}}. History stays unless ye scrub it below."
      },
      "delete": {
        "title": "Sink snitch",
        "description": "Send {{name}} ({{id}}) and all its active links to Davy Jones.",
        "dependencies": "Setup touched",
        "bindingsRemoved": "{{count}} link(s) get sunk.",
        "membershipsRemoved": "{{count}} deck or watch postin'(s) get pulled.",
        "rulesDisabled": "{{count}} Sensor Alert or recipe rule(s) get brigged.",
        "historyPreserved": "Old logs and tallies stay readable.",
        "releaseId": "Sensor ID {{id}} be free to use again at once.",
        "confirm": "Sink snitch",
        "success": "{{name}} sunk. ID {{id}} is free.",
        "failed": "Couldn't sink the snitch.",
        "instanceMismatch": "This snitch changed while ye looked. Refresh before sinkin' it.",
        "idNowAvailable": "ID {{id}} is free."
      },
      "actions": {
        "injecting": "Fakin'...",
        "injectAccepted": "Fake squawk taken aboard.",
        "clearAllHistory": "Scrub all history",
        "addMqttSensor": "Add MQTT Sensor",
        "addCustomSensor": "Add Custom Sensor",
        "addHaEntitySensor": "Add HA Entity Sensor",
        "addFromDevices": "Add from Devices",
        "openRfBridge": "Open RF Bridge",
        "promoteToMqtt": "Take up to MQTT",
        "promoteToCustom": "Take up to Custom",
        "promoteToHaEntity": "Take up to HA Entity",
        "configureMqttBinding": "Rig MQTT link",
        "configureEntityBinding": "Rig entity link"
      },
      "validation": {
        "sensorIdRequired": "Sensor ID needed",
        "sensorIdFormat": "ID takes small letters, numbers or underscores",
        "sensorNameRequired": "Snitch name needed",
        "sensorIdExists": "That sensor ID be taken",
        "binarySensorRequired": "Alarm inputs need a binary_sensor entity",
        "injectFailed": "Fake squawk flopped",
        "nameDoesNotMatch": "Name don't match. Type it exactly to confirm",
        "nameDoesNotMatchClearHistory": "Name don't match. Type it exactly to scrub history",
        "labelRequired": "Label needed",
        "eventTypeRequired": "Event kind needed",
        "sensorIdMappingRequired": "sensor_id mappin' needed, or we can't tell which snitch"
      },
      "externalEventHelp": "Map custom HA event types to the alarm line by namin' which fields are sensor_id, name, type and state. Unmapped ones use safe fallbacks.",
      "noExternalEventSources": "No outside event sources set up.",
      "externalSources": {
        "notes": {
          "sensorId": "Names the sensor",
          "sensorName": "Blank uses the sensor ID",
          "state": "Fer example motion or open; can be blank",
          "time": "Blank uses the time right now",
          "unused": "Stowed with the event but the alarm don't use it"
        },
        "add": "Add outside event source",
        "edit": "Edit outside event source"
      },
      "badges": {
        "haEntityExposed": "HA entity on show",
        "internalOnly": "Below deck only"
      }
    },
    "sensorAlerts": {
      "title": "Squawks",
      "cameraChannels": "Sighting channels for this squawk",
      "rules": "Rules",
      "addRule": "Add rule",
      "enable": "Rouse sensor alerts",
      "enableDescription": "Send parrots when snitches squawk outside an alarm",
      "noRules": "No rules. Add one to hear from single snitches.",
      "addRuleDialog": "New Squawk Rule",
      "editRuleDialog": "Edit Squawk Rule",
      "deleteRule": "Sink rule",
      "monitoring": {
        "title": "Home Assistant binary sensor alerts",
        "description": "Home Assistant binary sensor alerts tell ye when picked snitches squawk, even disarmed. They don't ring the alarm or change its state.",
        "notAlarm": "Home Assistant binary sensor alerts ignore armin'. They send parrots and events but don't ring the alarm."
      },
      "tabs": {
        "rules": "Rules",
        "active": "Recent squawks",
        "settings": "Fiddly bits"
      },
      "actions": {
        "addRule": "Add squawk rule",
        "addMonitoringAlert": "Add Home Assistant binary sensor alert",
        "addRuleShort": "Add Rule",
        "test": "Try it",
        "edit": "Tinker",
        "delete": "Sink it",
        "acknowledge": "I hear ye",
        "mute": "Hush 1 hour",
        "muteUntilCleared": "Hush till all clear",
        "save": "Bury it",
        "cancel": "Belay",
        "createAlert": "Make alert",
        "selectSensors": "Pick snitches",
        "selectZones": "Pick decks",
        "selectTargets": "Pick targets",
        "advancedSettings": "Old salt fiddlin'",
        "saveSelection": "Bury pickin's",
        "saveTargets": "Bury targets",
        "saveAdvanced": "Bury fiddlin's",
        "addSensorAlert": "Add squawk rule",
        "refreshHelp": "Reload Squawk rules and recent squawk status"
      },
      "dialog": {
        "addTitle": "Add Sensor Alert",
        "editTitle": "Edit Sensor Alert",
        "subtitle": "Send a parrot when picked snitches or decks wake. It won't ring the alarm.",
        "selectSensorsTitle": "Pick Snitches",
        "selectTargetsTitle": "Pick Parrot Targets",
        "advancedTitle": "Old Salt Fiddlin'",
        "selectMonitoringSensorsTitle": "Pick watchin' snitches"
      },
      "alertTypes": {
        "default": {
          "title": "Default - any squawk",
          "description": "Tell me when picked snitches change or wake."
        },
        "activity": {
          "title": "Somethin' stirrin'",
          "description": "For motion, occupancy, wobble, presence and sound snitches."
        },
        "opened": {
          "title": "Door/porthole opened",
          "description": "For doors, portholes, gates, garage hatches and mailbox snitches."
        },
        "leftOpen": {
          "title": "Left agape",
          "description": "Tell me if a door, porthole, gate or garage hatch gapes too long."
        },
        "safety": {
          "title": "Safety squawk",
          "description": "For water leak, smoke, CO, gas, heat and safety snitches."
        },
        "deviceHealth": {
          "title": "Gizmo needs swabbin'",
          "description": "For low battery, tamper, problem, unavailable or stale snitches."
        },
        "unavailable": {
          "title": "Snitch off sailing",
          "description": "Tell me if picked snitches stay unavailable."
        },
        "silent": {
          "title": "Snitch gone quiet",
          "description": "Tell me if picked snitches stay mum too long."
        },
        "custom": {
          "title": "Custom binary alert",
          "description": "Pick the trigger yerself."
        }
      },
      "steps": {
        "template": "Pick a mould"
      },
      "fields": {
        "ruleName": "Rule name",
        "sensors": "Snitches",
        "targets": "Targets",
        "zones": "Decks",
        "eventTypes": "Event kinds",
        "onlySpecificModes": "Only in certain watches",
        "notifyGroups": "Groups to tell",
        "notifySpecificDevices": "Single gear to tell",
        "cooldown": "Cooldown",
        "cooldownSeconds": "Cooldown (seconds)",
        "ruleEnabled": "Rule on watch",
        "sensor": "Snitch",
        "trigger": "Trigger",
        "duration": "Duration (seconds)",
        "noActivityDuration": "Quiet time (seconds)",
        "notificationGroups": "Parrot groups",
        "repeat": "Repeat parrots",
        "repeatInterval": "Repeat gap",
        "notifyOnClear": "Tell when all clear",
        "title": "Alert name",
        "message": "Custom message",
        "messagePreview": "Message peek",
        "fireEvents": "Fire Home Assistant events",
        "defaultGroup": "Default parrot group",
        "showAcknowledged": "Show heard alerts",
        "severity": "How dire",
        "category": "Kind",
        "alertType": "Alert kind",
        "searchSensors": "Hunt snitches...",
        "notify": "Tell",
        "summary": "Tally",
        "advancedOptions": "Old salt options",
        "notifyWhen": "Tell me when",
        "waitBeforeNotifying": "Wait before squawkin'",
        "activeStates": "Active states",
        "clearStates": "Clear states",
        "alarmStateCondition": "Only when alarm is",
        "groups": "Groups",
        "mobileDevices": "Pocket gear",
        "customEventTargets": "Custom event targets",
        "sendTo": "Send to",
        "off": "Off",
        "source": "Where from",
        "schedule": "Timetable",
        "searchZones": "Hunt decks",
        "devices": "Ship's Gear",
        "modeFilter": "Watch filter",
        "searchMonitoringSensors": "Hunt watchin' snitches",
        "unknownBinaryClass": "Mystery binary kind"
      },
      "types": {
        "specificSensors": "Picked snitches",
        "zone": "Deck"
      },
      "eventTypes": {
        "any": "Any goin's-on",
        "motion": "Stirrin'",
        "contact": "Contact (open/close)",
        "signal": "Signal gone",
        "vibration": "Wobble",
        "smoke": "Smoke",
        "co": "CO",
        "water": "Water",
        "activity": "Stirrin'"
      },
      "categories": {
        "activity": "Stirrin'",
        "safety": "Safety",
        "maintenance": "Upkeep",
        "perimeter": "Hull",
        "deviceHealth": "Gizmo health",
        "custom": "Custom"
      },
      "severity": {
        "info": "Gossip",
        "warning": "Heads up",
        "critical": "Critical, arr",
        "emergency": "Mayday"
      },
      "templates": {
        "activityDetected": {
          "title": "Somethin' stirrin'",
          "description": "For motion, occupancy, wobble, sound or presence."
        },
        "opened": {
          "title": "Door/porthole opened",
          "description": "For doors, portholes, openin's and garage hatches."
        },
        "leftOpen": {
          "title": "Left agape",
          "description": "Tell me if a door, porthole or openin' stays active a while."
        },
        "waterLeak": {
          "title": "Water leak",
          "description": "Urgent squawk for leak or damp snitches."
        },
        "smokeFire": {
          "title": "Smoke / fire",
          "description": "Emergency squawk for smoke or heat snitches."
        },
        "coGas": {
          "title": "CO / gas",
          "description": "Emergency squawk for carbon monoxide or gas snitches."
        },
        "tamperDetected": {
          "title": "Tamper spotted",
          "description": "Urgent squawk for tamper or problem snitches."
        },
        "batteryLow": {
          "title": "Battery low",
          "description": "Upkeep squawk for battery or problem snitches."
        },
        "sensorUnavailable": {
          "title": "Snitch off sailing",
          "description": "Warn if a Home Assistant binary sensor stays unavailable."
        },
        "sensorSilent": {
          "title": "Snitch gone quiet",
          "description": "Warn if a snitch or binary sensor stays mum too long."
        },
        "customBinary": {
          "title": "Custom Home Assistant binary sensor alert",
          "description": "Make yer own alert for snitches or binary_sensor entities."
        }
      },
      "triggers": {
        "becomesActive": "Snitch wakes",
        "staysActive": "Snitch stays active a while",
        "becomesInactive": "Snitch settles",
        "anyChange": "Snitch changes",
        "unavailableFor": "Snitch is unavailable",
        "noActivityFor": "Snitch mum a while"
      },
      "durations": {
        "immediately": "Right away",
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
        "selectedSensor": "Picked snitch",
        "selectedSensors": "Picked snitches",
        "noSensorsSelected": "0 picked",
        "noTargetsSelected": "No targets picked",
        "oneSensor": "1 sensor",
        "sensorCount": "{{count}} snitches",
        "targetCount": "{{count}} targets",
        "zoneCount": "{{count}} decks",
        "default": "{{sensor}} tells {{targets}} when somethin' stirs.",
        "activity": "{{sensor}} tells {{targets}} when somethin' stirs.",
        "opened": "{{sensor}} tells {{targets}} when it opens.",
        "leftOpen": "{{sensor}} tells {{targets}} if it gapes for {{duration}}.",
        "safety": "{{sensor}} tells {{targets}} when danger shows.",
        "deviceHealth": "{{sensor}} tells {{targets}} when the gizmo needs swabbin'.",
        "unavailable": "{{sensor}} tells {{targets}} if it stays unavailable.",
        "silent": "{{sensor}} tells {{targets}} if mum for {{duration}}.",
        "custom": "{{sensor}} tells {{targets}} on the picked trigger.",
        "binarySensorWithSeverity": "{{sensors}} binary sensor(s) -> {{targets}} target(s) · {{severity}}",
        "managedSensorWithSeverity": "{{sensors}} snitch(es) -> {{targets}} target(s) · {{severity}}",
        "zoneWithSeverity": "{{sensors}} deck(s) -> {{targets}} target(s) · {{severity}}",
        "sensorCount_one": "{{count}} snitch",
        "targetCount_one": "{{count}} target",
        "zoneCount_one": "{{count}} deck"
      },
      "conditions": {
        "always": "Any time",
        "disarmedOnly": "Only when stood down",
        "armedOnly": "Only when armed",
        "selectedStates": "Picked alarm states"
      },
      "discovery": {
        "recommended": "Top Home Assistant snitches",
        "rubiseManaged": "RUBISE snitches",
        "sourceManaged": "RF Bridge / MQTT snitches",
        "otherBinary": "Other Home Assistant binary sensors",
        "usesDevicesDiscovery": "Snitch findin' borrows the Devices view's data.",
        "custom": "Custom",
        "recommendedManaged": "Top looked-after snitches",
        "recommendedBinary": "Top binary sensors",
        "securityBinary": "Security binary sensors",
        "deviceHealthBinary": "Gizmo health binary sensors",
        "rfBridge": "RF Bridge Mast",
        "mqtt": "MQTT",
        "haEntity": "HA entity"
      },
      "help": {
        "numericThresholds": "For temperature, humidity, CO2 or other numbers, make a Home Assistant threshold or template binary_sensor first, then add it here.",
        "binaryOnly": "Home Assistant entity targets stick to binary_sensor for now, but Home Assistant binary sensor alerts can watch minded RUBISE snitches too.",
        "canAlsoTriggerAlarm": "Adds parrots only. A snitch also in Zones can still trigger the alarm when armed.",
        "numericSensorsUnsupported": "Number sensors can't do Home Assistant binary sensor alerts yet.",
        "safetyBinarySensor": "Safety snitches should usually be critical or emergency.",
        "severityBehavior": "Severity sets how the picked targets get hailed.",
        "notificationOnly": "Sensor Alerts send parrots and events only. No alarm triggerin'.",
        "rulesIntro": "Sensor Alerts hail targets when snitches or decks stir. They work even disarmed and never trigger the alarm.",
        "recentAlerts": "Recent squawks show here. Ye don't add alerts by hand from this tab."
      },
      "settings": {
        "description": "Used when new Squawk rules don't set their own targets, severity or cooldown. Schedules follow Home Assistant time. Main alarm untouched.",
        "defaultGroupHelp": "Used when a new Squawk rule picks no target.",
        "defaultSeverity": "Usual severity",
        "defaultSeverityHelp": "For new or unsaid Squawk rules. Severity sets how the parrot engine delivers.",
        "defaultCooldown": "Default cooldown",
        "defaultCooldownHelp": "How long the same rule and snitch wait before squawkin' again.",
        "scheduleTimezoneHelp": "For timed Squawk windows, night ones like 22:00 to 06:00 too.",
        "fireEventsHelp": "Also send the rubise_home_alarm_sensor_alert event on a squawk. For Home Assistant automations and logs only; no alarm. Alarm Reactions tied to a rule run either way."
      },
      "recent": {
        "clear": "Clear recent squawks",
        "clearConfirmTitle": "Clear recent squawks?",
        "clearConfirmBody": "Clear the Recent alerts feed? Only the Sensor Alerts feed goes. Alarm history and rules stay.",
        "clearSuccess": "Recent squawks cleared.",
        "retentionTitle": "Recent squawk feed",
        "retentionDescription": "A light feed of squawk rules firin', to check which one went off.",
        "retentionDays": "Keep recent squawks for",
        "retentionDaysHelp": "Days to keep squawk feed entries. 1 to 365.",
        "maxEntries": "Most recent squawks",
        "maxEntriesHelp": "Most squawk feed entries to keep. 10 to 1000.",
        "notAlarmHistory": "This feed ain't the alarm history or audit log.",
        "invalidSettings": "Keep-values must be within range.",
        "timeToday": "Today, {{time}}",
        "timeYesterday": "Yesterday, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "sourceTypes": {
        "sensorRule": "Snitch rule",
        "zoneRule": "Deck rule",
        "binaryRule": "Binary sensor rule",
        "managedSensors": "Looked-after snitches",
        "zones": "Decks",
        "homeAssistantBinarySensors": "Home Assistant binary sensors"
      },
      "badges": {
        "info": "Gossip",
        "warning": "Heads up",
        "critical": "Critical, arr",
        "emergency": "Mayday"
      },
      "sourceDescriptions": {
        "managed": "RUBISE snitches the alarm minds. Best for doors, motion, RF Bridge and other rigged snitches.",
        "zone": "Watch every snitch on picked decks. Later additions join on their own.",
        "binary": "Home Assistant safety or presence sensors: smoke, gas, leak, door, motion, wobble or occupancy."
      },
      "selection": {
        "managedHelp": "Pick RUBISE minded snitches to watch.",
        "zoneHelp": "Pick decks. The rule watches the snitches posted there.",
        "zonesHelp": "Pick decks. The rule watches the snitches posted there.",
        "binaryHelp": "Pick Home Assistant binary sensors to watch.",
        "missingSaved": "Saved snitches needin' swabbin'",
        "missingSavedHelp": "This saved snitch is gone from the list. Untick to drop it."
      },
      "schedule": {
        "always": "Always on",
        "scheduled": "On the timetable",
        "disabled": "In the brig",
        "from": "Active from",
        "to": "Active till",
        "timezone": "Schedule time",
        "scheduledRange": "Scheduled {{start}}-{{end}}",
        "overnightHelp": "Night ranges work: 22:00 to 06:00 starts on the picked day and runs into mornin'."
      },
      "scheduleDescriptions": {
        "always": "This rule can squawk any time.",
        "scheduled": "This rule only squawks in picked windows.",
        "disabled": "Saved but mum till roused."
      },
      "zonePicker": {
        "title": "Pick decks",
        "subtitle": "Deck rules cover whatever snitches be on each picked deck.",
        "sensorCount": "{{count}} snitches",
        "emptyWarning": "This deck has no snitches.",
        "emptyBadge": "Empty deck",
        "sensorCount_one": "{{count}} snitch"
      },
      "preview": {
        "willNotify": "Will tell:"
      },
      "empty": {
        "noSensors": "No snitches found",
        "noRulesTitle": "No Squawk rules yet",
        "noRulesBody": "Make alerts for motion, doors, leaks, smoke, battery, tamper or missin' snitches. They send parrots even disarmed.",
        "noRules": "No Home Assistant binary sensor alert rules. Add one to hear from picked snitches even disarmed.",
        "noActiveAlerts": "No recent squawks. Peace!",
        "noRecentAlertsTitle": "No recent squawks. Peace!",
        "noRecentAlertsBody": "When a Squawk rule fires it shows here with rule, snitch, severity, target and time."
      },
      "status": {
        "active": "active",
        "critical": "critical",
        "acknowledged": "heard"
      },
      "validation": {
        "ruleNameRequired": "Rule name needed",
        "selectSensor": "Pick a snitch",
        "selectZone": "Pick a deck",
        "selectEventType": "Pick an event kind",
        "selectTarget": "Pick a parrot target",
        "invalidSchedule": "Fix the schedule times.",
        "invalidCooldown": "Give a cooldown from 0 to 86400 seconds."
      },
      "errors": {
        "invalid_source": "Pick what this rule watches.",
        "notification_target_required": "Pick a parrot target.",
        "unknown_notification_groups": "A picked parrot group be gone.",
        "unknown_notification_devices": "A picked parrot gear be gone.",
        "invalid_severity": "Pick a proper severity.",
        "invalid_sensor_alert_severity": "Pick a proper default severity.",
        "invalid_schedule_mode": "Pick a proper schedule mode.",
        "invalid_schedule_window": "Fix the schedule times.",
        "scheduled_windows_required": "Add a window or choose Always active.",
        "invalid_schedule_time": "Use proper HH:MM times.",
        "invalid_schedule_day": "Pick proper schedule days.",
        "invalid_cooldown": "Give a cooldown from 0 to 86400 seconds.",
        "zones_required": "Pick a deck.",
        "sensors_required": "Pick a snitch.",
        "entities_required": "Pick a Home Assistant binary sensor.",
        "only_binary_sensor_supported": "Only Home Assistant binary_sensor entities work here.",
        "unknown_managed_sensors": "A picked snitch be gone.",
        "rule_not_found": "This Squawk rule be lost.",
        "duplicate_rule_id": "A Squawk rule with this ID already exists.",
        "no_enabled_notification_targets": "No picked parrot target is on watch and ready.",
        "notification_delivery_failed": "No picked target got the test.",
        "unknown_notification_users": "A picked crewmate be gone."
      },
      "description": "Send parrots from picked snitches even disarmed.",
      "saved": "Squawk rule buried.",
      "alertSent": "Test squawk sent.",
      "alertSentCount": "Test squawk taken by {{count}} target(s).",
      "testPartial": "Test squawk taken by {{accepted}} target(s); {{failed}} target(s) flopped.",
      "testOutcomeUnknown": "The parrot timed out after leavin'. It may still land.",
      "testNotSent": "Test not sent. This rule can't deliver now. Check it and Sensor Alerts be on.",
      "testWouldNotFireNow": "Test sent. A real one wouldn't fire now due to schedule or watch filter.",
      "confirmDelete": "Sink this squawk rule?",
      "sections": {
        "managed": "Looked-after snitches",
        "binary": "Home Assistant binary sensors"
      },
      "sources": {
        "managed": "Looked-after snitches",
        "managedShort": "Looked after",
        "binary": "Home Assistant binary sensors",
        "binaryShort": "HA binary",
        "zone": "Decks",
        "zoneShort": "Deck"
      },
      "cooldowns": {
        "none": "No cooldown"
      },
      "alertOnly": {
        "label": "Squawk-only mode",
        "badge": "Squawk-only",
        "help": "Move picked snitches to an alert-only deck. They squawk but won't trigger the main alarm from there.",
        "secondaryHelp": "For snitches ye want watched without makin' 'em alarm triggers.",
        "zoneName": "Squawk-only snitches",
        "unassignWhenUnchecked": "Unticked, RUBISE can pull picked snitches off the squawk-only deck and leave 'em stray.",
        "confirmTitle": "Move snitches to squawk-only?",
        "confirmMessage": "Some picked snitches sit on alarm decks. Squawk-only pulls 'em off.",
        "confirmMove": "Move to squawk-only"
      },
      "reactions": {
        "runs": "Runs: {{reactions}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Rules on watch",
          "temporarily_suspended": "Paused fer now",
          "user_disabled": "Brigged by ye",
          "needs_attention": "Needs swabbin' / hand fix"
        },
        "descriptions": {
          "enabled": "These should run and have no missin' gear.",
          "temporarily_suspended": "These rules be on, but can't send nothin' right now. Each one says what it be waitin' for.",
          "user_disabled": "A captain brigged these. They never rouse themselves.",
          "needs_attention": "No safe fix left. Check and bury a valid target before rousin' the rule."
        },
        "badges": {
          "suspended": "Paused",
          "needsAttention": "Needs swabbin'"
        },
        "blockedBy": "Stuck on parrot gear: {{devices}}",
        "unknownDevice": "sunk or brigged target",
        "openDevices": "Open Devices",
        "noPhone": "Not a soul would be told. Rouse a phone in Ship's Gear, or edit the rule and pick who to tell."
      },
      "deviceRules": {
        "help": "Rules made by minded gear, like an ESPHome panel. Edit here or on the gear.",
        "status": "How she fares",
        "empty": "No gear rules yet. Gizmos that make their own alerts list 'em here."
      }
    },
    "devices": {
      "title": "Ship's Gear",
      "intro": {
        "title": "Hook up gear",
        "body": "Link Home Assistant entities to RUBISE Home Alarm. Devices helps ye find and add 'em; long-term mindin' is in Sensors, Recipes and Notifications."
      },
      "tabs": {
        "alarmSensors": "Alarm Snitches",
        "alarmActions": "Alarm Deeds",
        "eventSources": "Event Springs",
        "notificationDevices": "Parrot Gear",
        "lifecycle": "Upkeep"
      },
      "lifecycle": {
        "sosUse": "SOS trigger sources usin' this sensor: {{count}}. They can't raise an SOS while it be gone, and purgin' sinks 'em too.",
        "recoveryUnavailable": "The saved settings o' this item be lost, so it can't be restored. Pick “{{purge}}”, then “{{forget}}” under “{{suppressed}}”, and add it again.",
        "title": "Upkeep Deck",
        "description": "Mind general RUBISE resources in one spot. ESPHome Manager and RF Bridge keep their own.",
        "viewsLabel": "Upkeep views",
        "views": {
          "active": "On watch",
          "excluded": "Shut out",
          "suppressed": "Hushed",
          "needs_attention": "Needs swabbin'"
        },
        "types": {
          "alarm_sensor": "Alarm snitch",
          "action_target": "Alarm deed",
          "event_source": "Event spring",
          "notification_target": "Parrot target",
          "credential_reader": "Key reader"
        },
        "actions": {
          "enable": "Rouse",
          "disable": "Brig it",
          "exclude": "Shut out",
          "restore": "Fish it back",
          "purge": "Scuttle",
          "forget": "Forget it"
        },
        "selected": "{{count}} picked",
        "selectResource": "Pick {{name}}",
        "empty": "Nothin' fits this upkeep view.",
        "previewTitle": "Check upkeep changes",
        "previewDescription": "Check {{action}} for {{count}} resource(s). All of 'em succeed or nothin' is saved.",
        "confirm": {
          "enable": "Back to work. Paused links resume only when all needed bits are active and on.",
          "disable": "Work pauses, but saved links stay.",
          "exclude": "The resource gets brigged, cut from live use and hidden from findin'. Safe links are kept for a checked restore.",
          "restore": "Restored in the brig. Rules on it stay paused till ye press Enable. Safe links return now; guard power still needs a hand nod.",
          "purge": "Setup and rescue data are sunk for good. A wee tombstone stays so findin' can't remake it.",
          "forget": "The hush tombstone is sunk. Findin' may offer it again."
        },
        "providers": {
          "manual": "Hand",
          "home_assistant": "Home Assistant",
          "companion_app": "Companion app",
          "mobile_app": "Mobile app",
          "ha_entity": "Home Assistant entity",
          "mqtt": "MQTT",
          "home_assistant_tag": "Home Assistant tag",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge Mast",
          "camera": "Spyglass cam"
        },
        "availability": {
          "unknown": "Status a mystery",
          "runtime": "Runtime",
          "available": "Ready",
          "unavailable": "Off sailing"
        }
      },
      "mobileDevices": "Pocket Gear",
      "manualAddedDevices": "Hand-Added Gear",
      "customEventTargets": "Custom Event Targets",
      "alarmInputs": "Alarm Inputs - Binary Sensors",
      "alarmInputsTab": "Alarm Inputs",
      "actionTargets": {
        "title": "Alarm Deeds",
        "description": "Link lights, switches, buttons, scripts, scenes, sirens and more so Orders can act when the alarm changes.",
        "sections": {
          "connected": "Hooked deed gear",
          "available": "Free deed gear",
          "manual": "Hand-added deed gear"
        },
        "actions": {
          "addAsActionDevice": "Add as deed gear",
          "useInRecipes": "Use in Orders",
          "addManualActionDevice": "Add deed gear by hand"
        }
      },
      "rfBridgeBinarySensors": "RF-Bridge Binary Sensors",
      "manualInput": "Hand Input",
      "registeredTargets": "Listed Targets",
      "discoveredOutputEntities": "Found Output Entities",
      "eventEntities": "Event Entities",
      "managedDevices": "Looked-after gear",
      "notes": {
        "mobileDevices": "Android and iPhone targets come from Home Assistant mobile_app notify services. Openin' Devices or Notifications freshens the list. Availability is just news.",
        "manualNotify": "Add notify services that didn't turn up. Use HA's service name, like notify.mobile_app_phone or mobile_app_phone.",
        "customEventTargets": "Custom event targets pick like phones, but fire a Home Assistant event instead of a push.",
        "rfBridgeBinarySensors": "RF Bridge minds and tracks these. Use Bind as Input for a live entity link.",
        "manualInput": "Add any HA entity as an alarm input, for unfound ones, virtual snitches or custom integrations.",
        "registeredTargets": "These targets show in Alarm Actions and Schedules. Add custom ones for unfound entities.",
        "discoveredOutputs": "Found lights, switches and other controllable entities.",
        "eventEntities": "Event entities fire on real doin's like button presses and doorbells. State is a timestamp; any change is an event. Add as a Sensor Source to feed the alarm."
      },
      "alarmSensors": {
        "title": "Alarm Snitches",
        "description": "Link Home Assistant binary sensors like doors, portholes, motion, smoke and leak so they can ring the alarm.",
        "recommendedDescription": "Advised outside Home Assistant binary sensors make the best alarm snitches.",
        "rubiseEntitiesDescription": "RUBISE Home Alarm makes these to show in Home Assistant. Already hooked through their source; no need to re-add.",
        "sourceManagedDescription": "These come from MQTT or RF Bridge sources RUBISE Home Alarm already minds. Hidden to dodge double links.",
        "otherDescription": "Other binary sensors may work but aren't a usual alarm class. Check the state first.",
        "manualDescription": "Add any Home Assistant binary_sensor by hand, with the entity ID exactly as HA shows it.",
        "sections": {
          "connected": "Hooked alarm snitches",
          "recommended": "Top Home Assistant snitches",
          "rubiseEntities": "RUBISE Home Alarm entities",
          "sourceManaged": "Source-minded binary sensors",
          "mqttBinary": "MQTT binary sensors",
          "rfBridgeBinary": "RF Bridge binary sensors",
          "other": "Other binary sensors",
          "manual": "Hand-added alarm snitch"
        },
        "empty": {
          "noConnected": "No Home Assistant alarm snitches hooked yet.",
          "noRecommended": "No advised outside binary sensors found.",
          "noOther": "No other binary sensors found."
        },
        "actions": {
          "addAsAlarmSensor": "Add as alarm snitch",
          "manageInSensors": "Mind in Sensors",
          "viewInSensors": "See in Sensors",
          "alreadyRepresented": "Already aboard",
          "addManualAlarmSensor": "Add alarm snitch by hand",
          "manageInMqttManager": "Mind in MQTT Manager",
          "manageInRfBridge": "Mind in RF Bridge"
        },
        "typesHelp": "What do these kinds mean?"
      },
      "eventSources": {
        "title": "Event Springs",
        "description": "Link Home Assistant event entities like buttons, doorbells or remotes so their events count as snitch squawks.",
        "help": "Event sources ain't open/shut snitches. They fire on an event, then wait for the next.",
        "sections": {
          "connected": "Hooked event sources",
          "available": "Free event sources",
          "manual": "Hand event source"
        },
        "actions": {
          "addEventSource": "Add event spring",
          "manageNormalization": "Mind translation",
          "addManualEventSource": "Add event source by hand"
        },
        "typesLabel": "kinds",
        "lastLabel": "last"
      },
      "dialogs": {
        "notifyService": "Notify service",
        "notifyEntityHelp": "Pick or type a Home Assistant notify entity. Browser Push uses HTML5 callbacks where it can.",
        "notifyServiceHelp": "Use the Home Assistant notify service name. The notify. prefix is optional.",
        "payloadProfiles": {
          "basicMessage": "Plain message",
          "titleMessage": "Title + message",
          "mobileApp": "Mobile App fit",
          "customData": "Yer own data"
        },
        "targetExists": "Target's already aboard. Buryin' updates its name and on/off.",
        "displayNameOptional": "Display name (optional)",
        "displayNameHelp": "Defaults to a readable service name",
        "displayNamePickerHelp": "Shown in parrot target pickers",
        "enableTargetNow": "Rouse as parrot target now",
        "eventType": "Event kind",
        "eventTypeHelp": "Home Assistant event type to fire when this target gets a parrot",
        "outputModes": {
          "routedTarget": "Charted target",
          "notificationMirror": "Mirror every matchin' parrot"
        },
        "payloadPresets": {
          "compact": "Snug",
          "standard": "Standard",
          "full_safe": "Full safe",
          "custom_fields": "Custom fields",
          "custom_payload": "Custom payload"
        },
        "staticEventData": "Static event data JSON",
        "staticEventDataHelp": "Optional object merged into the fired Home Assistant event. Like: {\"route\":\"security\"}",
        "bindHeading": "Bind — {{name}}",
        "addAlarmInput": "Add alarm input",
        "entityLabel": "Entity",
        "entityId": "Entity ID",
        "entityIdHelp": "Full Home Assistant entity ID for an alarm input trigger",
        "entityFound": "Found: {{name}} — state: {{state}}",
        "entityFoundName": "Found: {{name}}",
        "entityNotFound": "Not in Home Assistant — still buried.",
        "createNewSensor": "Make new snitch",
        "linkExistingSensor": "Link to a snitch",
        "sensorIdExtHelp": "Entity-bound snitches must end with _ext",
        "sensorIdPatternHelp": "Must match [a-z0-9_]+; endin' with _ext is advised",
        "selectSensor": "Pick snitch",
        "activeStates": "Active states (comma-separated)",
        "activeStatesHelp": "Default: on",
        "bind": "Bind",
        "addCustomTarget": "Add yer own target",
        "customTargetEntityHelp": "The gear's full Home Assistant entity ID",
        "customTargetNameHelp": "Defaults to entity friendly name or entity ID",
        "addTarget": "Add target",
        "addCustomEvent": "Add custom event",
        "customEventTypeHelp": "The Home Assistant event type string to fire",
        "customEventNameHelp": "Readable label in the Orders deed picker",
        "customEventIntro": "Custom events show in the Orders builder and fire on Home Assistant's event bus. Use 'em to run yer own automations.",
        "addEvent": "Add event",
        "addSensorSource": "Add as sensor source",
        "label": "Name tag",
        "eventTypesFilter": "Event kinds filter (optional — none picked means all)",
        "customEventTypes": "Custom kinds (comma-separated, optional)",
        "targetSensor": "Target snitch",
        "missingEventType": "missin' event kind"
      },
      "errors": {
        "eventTypeFormat": "Event type can only hold letters, numbers an' underscores",
        "alreadyRegistered": "This target be already on the manifest",
        "notifyEntityRequired": "Notify entity needed",
        "notifyServiceRequired": "Notify service needed",
        "eventTypeRequired": "Event kind needed",
        "entityIdRequired": "Entity ID needed",
        "sensorIdRequired": "Sensor ID needed",
        "sensorNameRequired": "Snitch name needed",
        "selectExistingSensor": "Pick a listed snitch",
        "sensorNotFound": "Snitch not found",
        "sensorIdFormat": "Sensor ID must match [a-z0-9_]+",
        "sensorIdExists": "Sensor ID be taken",
        "bindingFailed": "Snitch link flopped",
        "lifecycleFailed": "Parrot gear change flopped"
      },
      "notificationDevices": {
        "title": "Parrot Gear",
        "description": "Mind Companion App, HTML5 browser push, notify entity, legacy service and event-output targets.",
        "help": "Find notification targets from Home Assistant, then check and enable 'em in RUBISE. Hand services and event outputs stay for unfindable links.",
        "appLabel": "RUBISE App",
        "status": {
          "ready": "Ship-shape",
          "setupRequired": "Setup needed",
          "needsAttention": "Needs swabbin'"
        },
        "summary": {
          "user": "Crewmate: {{user}}",
          "profile": "Profile: {{profile}}",
          "delivery": "Delivery: {{status}}",
          "secureActions": "Secure deeds: {{status}}"
        },
        "registrations": {
          "title": "App sign-ups",
          "description": "Mind RUBISE App installs linked to this Home Assistant. Sign-up power is apart from parrot delivery.",
          "status": {
            "pending": "Awaitin' setup",
            "active": "On watch",
            "signed_out": "Gone ashore",
            "disabled": "In the brig",
            "revoked": "Keelhauled"
          },
          "select": "Pick {{name}}",
          "reportedName": "Gear's name: {{name}}",
          "platformVersion": "{{platform}} · app {{version}}",
          "lastSeen": "Last seen: {{time}}",
          "stableId": "Sign-up ID: {{id}}",
          "assignedUser": "Posted crewmate: {{user}}",
          "effectiveRole": "Approved role: {{role}}",
          "linkedTarget": "Parrot target: {{target}}",
          "notLinked": "Not tied",
          "revokedAt": "Revoked: {{time}}",
          "manageTarget": "Mind target",
          "manageRegistration": "Mind sign-up",
          "rename": "Rechristen",
          "enable": "Rouse again",
          "disable": "Brig it",
          "revoke": "Strip leave",
          "selected": "{{count}} pendin' sign-ups picked",
          "revokeSelected": "Revoke picked",
          "empty": "No RUBISE App sign-ups yet.",
          "revokedTitle": "Old Salt · Sign-up log",
          "revokedDescription": "Revoked records hide from the main list and get swept after the keep time.",
          "noRevoked": "No sign-ups revoked.",
          "historyPage": "Page {{page}} of {{pages}}",
          "ready": "Ship-shape",
          "setupRequired": "Setup needed",
          "signedOut": "Gone ashore",
          "offline": "Overboard",
          "disabled": "In the brig",
          "needsAttention": "Needs swabbin'",
          "takeoverPending": "A rejoin from another Home Assistant user was proven by this gizmo on {{time}}. No power moved. Check the account and revoke if unexpected.",
          "roleRequestPending": "Wanted role: {{role}}. Alarm controls pause till sorted in gizmo setup.",
          "denyRoleRequest": "Refuse role ask",
          "approveWithoutNotifications": "Approve without parrots",
          "denyRoleConfirm": "Refuse the ask for {{role}}? The current role and sign-up stay.",
          "approveTakeover": "Nod the account change",
          "rejectTakeover": "Reject ask",
          "approveTakeoverTitle": "Nod this account change?",
          "rejectTakeoverTitle": "Turn down this account change?",
          "approveTakeoverWarning": "The old postin' and every gear key get removed. The new Home Assistant account must set up before it gets any RUBISE power.",
          "rejectTakeoverWarning": "The askin' account gets no power. Current sign-up and postin' stay.",
          "orphanedTransport": "The old Home Assistant app link couldn't be sunk by itself. It has no RUBISE power; scrub the old entry at upkeep time.",
          "advancedDiagnostics": "Old salt notes",
          "registrationHistory": "Sign-up log",
          "inactiveExpiry": "Idle sign-up expiry (days)",
          "revokedRetention": "Revoked record keep (days)",
          "retentionHelp": "Pendin', active and signed-out gear gets revoked after 1–365 idle days. Brigged gear is spared. Revoked details are kept 7–365 days.",
          "saveRetention": "Bury keep setup",
          "haCleanup": "Swab Home Assistant app gear",
          "haCleanupHelp": "Removes gear and sensors old RUBISE app logins left in Home Assistant. Home Assistant Companion gear is never touched.",
          "haCleanupConfirm": "Remove {count} stale RUBISE app gear from Home Assistant? {names}",
          "haCleanupNone": "No stale RUBISE app gear in Home Assistant.",
          "haCleanupDone": "Removed {count} stale RUBISE app gear from Home Assistant.",
          "retentionConfirm": "{{count}} sign-up(s) already passed {{days}} idle days and get revoked at once. Apply shorter expiry?",
          "lastTrustedActivity": "Last trusted doin': {{time}}",
          "notificationReady": "RUBISE alerts ready",
          "notificationPaused": "RUBISE alerts belayed",
          "revocationReason": "Why: {{reason}}",
          "feedback": {
            "set_alias": "Sign-up name buried.",
            "disable": "{{count}} sign-ups brigged.",
            "enable": "{{count}} sign-ups roused.",
            "revoke": "{{count}} sign-ups revoked and unlinked from RUBISE.",
            "approve_takeover": "Account change approved. The gear must set up again.",
            "reject_takeover": "Account change ask rejected.",
            "deny_role_request": "Role ask denied. The old role stays.",
            "approve_targetless_panel": "Alarm Panel approved. Parrot delivery stays unlinked.",
            "disable_one": "{{count}} sign-up brigged.",
            "enable_one": "{{count}} sign-up roused.",
            "revoke_one": "{{count}} sign-up revoked and unlinked from RUBISE.",
            "sos_button_on": "SOS button on for this phone.",
            "sos_button_off": "SOS button off for this phone."
          },
          "manageFailed": "Couldn't bury the sign-up change.",
          "noTarget": "RUBISE couldn't make a setup target yet. Keep the app connected, then try Complete setup again.",
          "renameTitle": "Rename app sign-up",
          "selectTargetTitle": "Pick parrot target",
          "revokeTitle": "Revoke {{count}} app sign-ups?",
          "alias": "Captain's alias",
          "aliasHelp": "This name lives only in RUBISE and survives relinkin'. Leave empty to use the gear's own.",
          "selectTargetHelp": "Pick the Home Assistant notification target for {{name}}.",
          "notificationTarget": "Parrot target",
          "revokeWarning": "Revocation is for good. RUBISE leave, keys, postin's and pendin' approvals for these get removed.",
          "haRegistrationRemains": "RUBISE also removes this phone and its sensors from Home Assistant. Companion gear ain't touched.",
          "confirmRevoke": "Revoke sign-up",
          "sosButton": {
            "title": "SOS button",
            "confirm": "This phone will show an SOS button. Press and hold raises an emergency. No PIN.",
            "limit": "Personal phones only for now.",
            "hiddenUntilOn": "The button hides till SOS is on."
          },
          "notifyNameConflict": "This RUBISE sign-up and another app on the phone, usually the Home Assistant Companion, share the notify name {{service}}. Automations may hit the wrong app. Revoke this if the RUBISE app is gone, or open it so it signs up under its own name.",
          "replacedTargetOff": "This phone took over parrots from {{name}}, which still gets no alerts.",
          "bringBackReplaced": "Bring back {{name}}"
        },
        "readinessChecks": {
          "target_active": {
            "label": "Gear is on watch",
            "help": "Restore this gear if it was removed from RUBISE."
          },
          "target_enabled": {
            "label": "RUBISE alerts are on",
            "help": "Turn on Receive RUBISE alerts on this device, then bury again."
          },
          "target_available": {
            "label": "Home Assistant can reach the app",
            "help": "Open the app and check its Home Assistant notification sign-up and leave."
          },
          "user_assigned": {
            "label": "A RUBISE crewmate is posted",
            "help": "Pick who owns or uses this gear."
          },
          "user_access": {
            "label": "The posted crewmate has leave",
            "help": "Check the matey's access schedule and leave."
          },
          "personal_profile": {
            "label": "Personal profile picked",
            "help": "Secure gear nod needs the Personal profile."
          },
          "secure_action_enabled": {
            "label": "Secure gear approval is on",
            "help": "Enable secure gear nod for guarded alarm deeds."
          },
          "capability_supported": {
            "label": "Proven deeds are supported",
            "help": "Update or re-sign the RUBISE app so Home Assistant reports proven deeds."
          },
          "restore_reconciled": {
            "label": "Restored guard state is squared",
            "help": "Check and bury the gear postin' after restorin' a backup."
          }
        },
        "setup": {
          "title": "Rig parrot target",
          "appTitle": "Set up RUBISE App",
          "essentials": "Basics",
          "appRegistration": "App sign-up",
          "appRegistrationHelp": "Pick the pendin' RUBISE App sign-up shown on the phone ye're riggin'.",
          "selectAppRegistration": "Pick an app sign-up",
          "appRegistrationRequired": "Pick the pendin' RUBISE App sign-up for this target.",
          "advanced": "Old salt parrot and guard setup",
          "advancedSecurity": "Guarded deed rules",
          "total": "All targets",
          "companionDevices": "Companion App gear",
          "browserPush": "Browser push",
          "noBrowserPush": "No browser push targets set up.",
          "otherServices": "Other parrot services",
          "progressLabel": "Gear setup headway",
          "identityStep": "Identity",
          "alertsStep": "Alerts and guardin'",
          "reviewStep": "Look over",
          "previous": "Go back",
          "next": "Onward",
          "delivery": "Get RUBISE alerts on this gear",
          "deliveryHelp": "When on, RUBISE parrots alarm and system news to this gear. Off pauses alerts, keeps setup.",
          "companionSecurity": "Personal Companion guardin'",
          "securityHelp": "Guarded deed nod is guard-touchy, buried at once through Credential Manager with admin and Config Lock checks.",
          "assignedUser": "Posted RUBISE crewmate",
          "unassigned": "Not posted",
          "usageProfile": "Gear use kind",
          "secureApproval": "Allow secure gear approval",
          "pinFallback": "Allow RUBISE PIN fallback",
          "readiness": "Readiness",
          "readinessHelp": "Every check must pass before this personal gear can nod guarded alarm deeds.",
          "deliveryReadinessHelp": "Checks delivery and the picked profile's needs.",
          "readinessNotChecked": "Bury and check to test this gear.",
          "userRequired": "Pick a RUBISE crewmate for Personal or Shared alarm interface profiles.",
          "saveAndVerify": "Bury and check",
          "savingAndVerifying": "Buryin' and checkin'…",
          "verifiedReady": "Buried, and this gear is ready.",
          "verifiedAttention": "Buried, but some checks need swabbin'.",
          "savedVerificationFailed": "Buried, but readiness couldn't be checked. Check the link and retry.",
          "partialSave": "Companion guardin' buried, parrot setup didn't. Guard state freshened; check the blunder and bury again.",
          "saveFailed": "Couldn't bury Companion App setup.",
          "staleConflict": "This setup changed while ye edited. Yer draft is kept. Check these before buryin': {{fields}}",
          "useDeviceDefault": "Use gear default",
          "testTitle": "Test parrot target",
          "testKind": "Test kind",
          "testPlain": "Plain parrot",
          "testPlainHelp": "Tests plain delivery, no buttons.",
          "testActionable": "Button parrot",
          "testActionableHelp": "Sends a harmless Open RUBISE button. No armin', disarmin', acknowledgin' or clearin'.",
          "testSeverity": "Try severity",
          "sendTest": "Send a trial",
          "testConfirmed": "The target confirmed the test parrot.",
          "testAccepted": "Home Assistant took the test. Check it showed up.",
          "testUnconfirmed": "Home Assistant sent it, but RUBISE got no gear confirm. Check Companion App parrot sign-up, leave and push notes.",
          "transport": "Transport",
          "receipt": "Receipt status",
          "effectiveMode": "Real mode",
          "overrideApplied": "Volume override applied",
          "addTarget": "Add target"
        },
        "companionSecurity": {
          "summary": "{{profile}} · secure deeds: {{status}}",
          "configured": "rigged",
          "notConfigured": "not rigged",
          "configure": "Rig in Credential Manager",
          "profiles": {
            "personal": "Personal",
            "shared_alarm_interface": "Alarm Helm",
            "notification_only": "Parrot Only"
          }
        },
        "sections": {
          "mobile": "Found parrot targets",
          "manual": "Hand-added notify services",
          "customEvents": "Custom event targets"
        },
        "actions": {
          "completeSetup": "Finish setup",
          "manage": "Mind",
          "configureInNotifications": "Rig in Notifications",
          "addManualNotifyService": "Add notify service by hand",
          "addCustomEventTarget": "Add custom event target",
          "editEventTarget": "Edit event",
          "removeFromRubise": "Remove from RUBISE",
          "restore": "Fish it back",
          "deletePermanently": "Sink for good"
        },
        "lifecycle": {
          "removedTitle": "Removed gear",
          "removedDescription": "Shut-out targets stay saved so findin' can't re-add 'em. Brigged and cut from every RUBISE route.",
          "empty": "No removed parrot gear.",
          "removedAt": "Removed: {{time}}",
          "stableId": "Stable ID: {{id}}",
          "notAvailable": "Not available",
          "feedback": {
            "removed": "Gear removed from RUBISE and {{count}} live links cut. Safe routes saved for rescue.",
            "restored": "Gear restored in the brig. {{restored}} safe routes back; {{conflicts}} clashes and {{manual}} hand links need a look.",
            "purged": "Gear setup sunk for good. Delivery history stays. Rules on it are paused till fixed by hand.",
            "restoredStillOff": "Gear's back but still off, so it gets nothin'. Switch it on when ready.",
            "turnOn": "Turn on"
          },
          "dialog": {
            "title": "Remove parrot gear from RUBISE?",
            "detach": "The target gets brigged and cut from all RUBISE parrot routes.",
            "discovery": "Findin' remembers the shut-out and won't re-add or rouse it.",
            "homeAssistant": "The Home Assistant entity, gear, service or HTML5 sign-up itself stays.",
            "restore": "Ye can restore it later, but it returns brigged and unrouted."
          },
          "purgeDialog": {
            "title": "Sink this removed gear for good?",
            "warning": "This sinks its RUBISE setup, likes and gear-special moulds. No restorin'.",
            "history": "Old delivery history stays.",
            "homeAssistant": "The Home Assistant entity, gear, service or HTML5 sign-up itself stays.",
            "suppression": "For Home Assistant-found targets, RUBISE keeps only a hidden marker so findin' can't remake it."
          },
          "preview": {
            "automatic": "Safe route changes",
            "routeCount": "{{count}} safe route links can be cut or restored by themselves.",
            "sensorAlerts": "{{count}} Squawk rules may pause or resume with usable targets.",
            "manual": "Needs a hand nod or stays revoked",
            "conflicts": "{{count}} routes can't restore by themselves as their owner changed or vanished.",
            "conflicts_one": "{{count}} route can't restore by itself as its owner changed or vanished."
          },
          "restoreDialog": {
            "title": "Restore this parrot gear to RUBISE?",
            "disabled": "The gear returns brigged. Routes may return, but nothin' sends till a captain rouses it.",
            "manual": "Trusted no-PIN power, Quick Arm power and revoked deeds never restore by themselves."
          }
        },
        "html5": {
          "manualPath": "Settings > Devices & services > HTML5 Push Notifications",
          "lastFailure": "Last send flop: {{time}}",
          "status": {
            "available": "Ready",
            "temporarilyUnavailable": "Away for now",
            "subscriptionExpired": "Sign-up expired",
            "registrationRemoved": "Sign-up removed",
            "entityMissing": "Entity missin'",
            "disabled": "In the brig",
            "pendingReload": "Reload underway",
            "replacementAvailable": "Replacement ready",
            "unknown": "Status a mystery"
          },
          "reason": {
            "available": "Home Assistant shows this browser push target now.",
            "temporarilyUnavailable": "The saved target is away for now. Setup and links are kept.",
            "subscriptionExpired": "The browser sign-up refused a send as expired. Sign up browser push again, then swap in the new one.",
            "registrationRemoved": "The old browser sign-up is gone from Home Assistant.",
            "entityMissing": "The saved Home Assistant parrot entity ain't loaded.",
            "disabled": "This parrot entity is brigged in Home Assistant's registry.",
            "pendingReload": "RUBISE asked Home Assistant to reload HTML5 Push Notifications and waits.",
            "replacementAvailable": "A fresh unrigged browser sign-up turned up. Check it before swappin'.",
            "unknown": "RUBISE couldn't read this target's health."
          },
          "feedback": {
            "replaced": "Swap buried. Groups, rules and moulds still point to the same RUBISE target.",
            "registrationReady": "Browser sign-up noted. Reload HTML5 Push Notifications, then recheck.",
            "reloaded": "HTML5 Push Notifications reloaded and status rechecked.",
            "reloadUnavailable": "No auto reload. Open {{path}}, reload it, then recheck.",
            "rechecked": "Status rechecked.",
            "testAccepted": "Home Assistant took the test. That don't prove the browser showed it.",
            "testConfirmed": "Browser confirmed the test parrot.",
            "testUnconfirmed": "Home Assistant's push provider took it, but RUBISE got no browser confirm in 3 seconds. Check browser and OS parrot leave, site data, the service worker, and proxy HTTPS and WebSockets."
          },
          "repair": {
            "title": "Patch browser push target",
            "stepsTitle": "Rescue steps",
            "stepOpen": "Open Home Assistant in the browser that should get parrots.",
            "stepRegister": "Allow parrots and sign up HTML5 browser push again.",
            "stepRecheck": "Come back and hit Recheck. If a new endpoint shows, swap the saved one below.",
            "manualPath": "Hand path: {{path}}.",
            "endpoint": "Fresh HTML5 endpoint",
            "chooseReplacement": "Pick a replacement",
            "preserveReferences": "Swappin' only changes the Home Assistant endpoint. The stable RUBISE target ID and all links stay."
          },
          "actions": {
            "repair": "Patch",
            "registrationReady": "I signed up this browser",
            "recheck": "Look again",
            "reload": "Reload integration",
            "sendTest": "Send a trial",
            "useReplacement": "Use the stand-in",
            "addTarget": "Add target"
          },
          "candidates": {
            "title": "New browser sign-ups",
            "description": "Home Assistant sees these HTML5 endpoints but RUBISE ain't rigged 'em. Check the browser name first; RUBISE never guesses owners by name.",
            "available": "Ready to add"
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Door / gate",
          "description": "Says if a door, gate or like contact is open or shut. Usually rings the alarm when opened."
        },
        "window": {
          "label": "Porthole",
          "description": "Says if a porthole contact is open or shut. Usually rings the alarm when opened."
        },
        "opening": {
          "label": "Openin'",
          "description": "Says if a door, porthole, hatch or like openin' is open or shut."
        },
        "motion": {
          "label": "Stirrin'",
          "description": "Reports stirrin'. Usually rings the alarm when motion wakes."
        },
        "occupancy": {
          "label": "Bums in seats",
          "description": "Reports presence or bums in seats. Usually rings the alarm when presence wakes."
        },
        "vibration": {
          "label": "Wobble",
          "description": "Reports shakin', tamperin', knocks or movement on a guarded thing."
        },
        "smoke": {
          "label": "Smoke",
          "description": "Reports smoke. Usually for safety alerts and urgent parrots."
        },
        "moisture": {
          "label": "Damp / water leak",
          "description": "Reports water or damp. Usually for safety alerts or deeds."
        },
        "gas": {
          "label": "Gas",
          "description": "Reports nasty gas. Usually for safety alerts and urgent parrots."
        },
        "carbonMonoxide": {
          "label": "Carbon monoxide",
          "description": "Reports carbon monoxide. Usually for safety alerts and urgent parrots."
        },
        "tamper": {
          "label": "Meddlin'",
          "description": "Reports a snitch or gear may have been opened, moved or tampered."
        },
        "battery": {
          "label": "Battery",
          "description": "Reports a low battery. Good for upkeep parrots, not intrusion alarms."
        },
        "unknown": {
          "label": "Who knows",
          "description": "No known class. Add it by hand, but check which state counts as active."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Light",
          "description": "Switches on and off, maybe with brightness, colour or effects."
        },
        "switch": {
          "label": "Switch",
          "description": "Simple on/off gear like a siren relay, plug or power switch."
        },
        "button": {
          "label": "Button",
          "description": "One-shot deed like reboot, pulse, test or trigger. Buttons don't stay on or off."
        },
        "script": {
          "label": "Script",
          "description": "Runs a Home Assistant script. Handy for fancy alarm reactions."
        },
        "scene": {
          "label": "Scene",
          "description": "Wakes a saved Home Assistant scene."
        },
        "siren": {
          "label": "Siren",
          "description": "Works a siren entity if there. Handy for alarm reactions."
        },
        "select": {
          "label": "Select",
          "description": "Old salt entity with pickable options. Only if ye know how it behaves."
        },
        "number": {
          "label": "Number",
          "description": "Old salt entity with number values. Only if ye know how it behaves."
        }
      },
      "badges": {
        "connected": "Hooked",
        "autoDiscovered": "Auto",
        "available": "Ready",
        "unavailable": "Off sailing",
        "unknown": "Who knows",
        "rubiseEntity": "RUBISE entity",
        "sourceManaged": "Source minded",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge Mast",
        "integratedRfBridge": "Built-in RF Bridge",
        "externalRfBridge": "Outside RF Bridge"
      },
      "empty": {
        "noMobileDevices": "No mobile app parrot gear found yet.",
        "noManualDevices": "No hand-added parrot gear.",
        "noCustomEventTargets": "No custom event parrot targets added.",
        "noBinarySensors": "No fit binary sensors found.",
        "noRegisteredTargets": "No listed targets yet. List entities below or add custom ones.",
        "noOutputEntities": "No output entities found.",
        "noEventEntities": "No event entities found by findin'.",
        "noConnectedEventSources": "No event sources hooked. Add one from the list below."
      },
      "actions": {
        "bindAsInput": "Bind as input",
        "scanning": "Scannin'...",
        "refreshMobileDevices": "Find parrot targets",
        "manualNotifyDevice": "Hand-added parrot gear",
        "customEventTarget": "Custom event target",
        "addAlarmInput": "Add alarm input",
        "customTarget": "Custom target",
        "customEvent": "Custom event",
        "registerAsTarget": "List as target",
        "addAsSensorSource": "Add as sensor source",
        "addCustomEventEntity": "Add custom event entity"
      },
      "labels": {
        "customEvent": "Custom event",
        "registered": "Listed",
        "sensorSourceActive": "Sensor source on watch"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "RF Bridge binary sensors"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Binary sensors from the built-in RF Bridge. Only shown when their showin' is on."
      },
      "sourceManaged": {
        "title": "Source-minded binary sensors",
        "description": "RUBISE Home Alarm sources like MQTT or RF Bridge make and mind these. Hidden to dodge double links.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge Mast",
          "externalRfBridge": "Outside RF Bridge",
          "haEntity": "HA entity",
          "rubiseInternal": "RUBISE",
          "unknown": "Who knows"
        },
        "actions": {
          "manageMqtt": "Mind in MQTT Manager",
          "manageRfBridge": "Mind in RF Bridge",
          "manageSensors": "Mind in Sensors",
          "internalSource": "Inner source",
          "unknownSource": "Mystery source"
        }
      },
      "entityLifecycle": {
        "excludeWarning": "Remove this entity from RUBISE? Live RUBISE links get cut, and it waits in Removed devices for restorin'.",
        "purgeTitle": "Sink this removed entity from RUBISE for good?",
        "purgeWarning": "This drops the saved shut-out, no takin' it back. If it's still in Home Assistant, findin' may offer it anew.",
        "homeAssistantUnchanged": "The Home Assistant entity or gizmo itself stays.",
        "excludedFeedback": "The entity left RUBISE. {{count}} live links cut.",
        "restoredFeedback": "The entity is back in findin'. Check and rouse it before it can ring the alarm.",
        "purgedFeedback": "The removed entity was sunk from RUBISE's hold. It may turn up again if still in Home Assistant."
      }
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Disarmed, arr",
        "arming": "Battenin' down",
        "arming_home": "Battenin' Home",
        "arming_away": "Battenin' Away",
        "armed_home": "Guardin' Home",
        "armed_away": "Guardin' Away",
        "armed_night": "Night Watch Set",
        "armed_vacation": "Armed Shore Leave",
        "armed_custom_bypass": "Armed Custom Skip",
        "pending": "Entry delay",
        "triggered": "TRIGGERED!",
        "lockedOut": "Locked in the brig",
        "unavailable": "Off sailing",
        "unknown": "Who knows"
      },
      "actions": {
        "armHome": "Guard Home",
        "armAway": "Guard Away",
        "armNight": "Night Watch",
        "armVacation": "Shore Leave Watch",
        "armCustomBypass": "Arm Custom",
        "disarm": "Stand down",
        "clear": "Swab",
        "enter": "Enter",
        "backspace": "Rub out",
        "history": "Ship's Log",
        "guidedTest": "Run guided alarm drill"
      },
      "pin": {
        "code": "Code",
        "enterCode": "Type code",
        "enterCodeForAction": "Type code to {{action}}"
      },
      "status": {
        "ready": "Ship-shape",
        "readyToArm": "Ready to arm",
        "protected": "Guarded",
        "stateUnavailable": "State unknown",
        "alarmTriggered": "Alarm triggered!",
        "triggeredBy": "Set off by {{sensor}}",
        "entryDelay": "Entry delay · {{time}}",
        "exitDelay": "Exit delay · {{time}}",
        "lockedOutRemaining": "Locked out · {{time}}",
        "activeSensors": "{{count}} busy snitches",
        "lastSensor": "Last snitch: {{sensor}}",
        "lastActivity": "Last squawk: {{sensor}}",
        "activeSensors_one": "{{count}} busy snitch"
      },
      "sections": {
        "activeSensors": "Busy snitches",
        "recentActivity": "Recent goings-on"
      },
      "sensors": {
        "more": "+ {{count}} more",
        "noneActive": "No busy snitches",
        "noRecentActivity": "All quiet lately"
      },
      "timers": {
        "exit_delay": "Exit delay",
        "entry_delay": "Entry delay",
        "trigger_timeout": "Trigger timeout",
        "lockout": "PIN lockout"
      },
      "messages": {
        "ready": "Ship-shape",
        "readyToArm": "Ready to arm",
        "sensorsActive": "{{count}} snitches busy",
        "noModesEnabled": "No arm modes on watch. Rig 'em in RUBISE Home Alarm.",
        "enterPin": "Type PIN",
        "pinRequired": "PIN needed",
        "wrongPin": "Wrong PIN, barnacle",
        "pinLocked": "PIN locked",
        "commandAccepted": "Aye, command taken",
        "commandUnavailable": "Order off sailing",
        "commandNotAllowed": "Order refused",
        "missingCode": "PIN needed",
        "invalidPayload": "Garbled command payload",
        "triggeredBy": "Set off by {{sensor}}",
        "recentActivity": "Recent goings-on",
        "activeSensors": "Busy snitches",
        "lastAction": "Last deed",
        "sourceHealth": "Source health",
        "configError": "Set an alarm_control_panel entity for this card.",
        "eventsUnavailable": "Live news unavailable; pollin' may be needed.",
        "safetyGestureEnabled": "Safety gesture on",
        "sensorsActive_one": "{{count}} snitch busy"
      },
      "editor": {
        "layout": "Layout",
        "autoProfile": "Auto profile",
        "updateMode": "Update mode",
        "pinEntryMode": "PIN entry mode",
        "showRecentSensors": "Show recent snitches",
        "showActiveSensors": "Show busy snitches",
        "showZones": "Show decks",
        "showSourceHealth": "Show source health",
        "sosEnabled": "Safety twitch",
        "sosGesture": "Gesture",
        "sosHoldSeconds": "Hold seconds",
        "activityTimeFormat": {
          "label": "Squawk time",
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
          "label": "Lingo",
          "auto": "Auto",
          "description": "Auto follows the RUBISE panel lingo, then Home Assistant's, with English as backup."
        },
        "iconUrl": {
          "label": "Custom icon URL",
          "description": "Optional pic URL. If it fails, the RUBISE emblem flies."
        },
        "hiddenAction": {
          "title": "Secret deed",
          "enabled": "Rouse secret deed",
          "description": "Optional secret gesture for emergency/SOS with no SOS button on show.",
          "gesture": "Gesture",
          "gestures": {
            "disabled": "In the brig",
            "cornerTopLeft": "Hold top-left corner",
            "cornerTopRight": "Hold top-right corner",
            "cornerBottomLeft": "Hold bottom-left corner",
            "cornerBottomRight": "Hold bottom-right corner",
            "holdDisarm": "Hold Disarm",
            "holdPinButton": "Hold keypad button"
          },
          "holdSeconds": "Hold length",
          "pinButton": "Keypad button",
          "confirm": "Need a confirm",
          "disarmWarning": "If Disarm opens PIN confirm, set a keypad-button gesture as backup."
        }
      },
      "more": {
        "showAll": "Show all",
        "back": "Go back",
        "close": "Shut it",
        "recentActivityTitle": "Recent goings-on",
        "activeSensorsTitle": "Busy snitches",
        "count": "{{count}} items",
        "count_one": "{{count}} item"
      },
      "hiddenAction": {
        "ready": "Deed ready",
        "confirm": "Aye!",
        "cancel": "Belay",
        "sent": "Deed sent",
        "failed": "That didn't work",
        "prompt": "Confirm this deed or cancel."
      },
      "sensorStates": {
        "open": "Open",
        "closed": "Shut",
        "detected": "Spotted",
        "clear": "Swab",
        "active": "On watch",
        "inactive": "Snoozing",
        "wet": "Wet",
        "dry": "Dry",
        "on": "On",
        "off": "Off",
        "cleared": "All clear",
        "alarm": "Alarm",
        "triggered": "TRIGGERED!",
        "motion": "Stirrin'",
        "no_motion": "No stirrin'",
        "normal": "Ship-shape",
        "idle": "Idle",
        "activity": "Stirrin'"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge Mast",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "Custom snitch"
      }
    },
    "recipes": {
      "repeat": {
        "label": "Repeat",
        "weekly": "Every week",
        "once": "Just once",
        "date": "Date",
        "onceHelp": "Runs once on this date, then turns itself off. Ye can re-arm it.",
        "onceOn": "Once on {{date}}",
        "dateRequired": "Pick the day to run."
      },
      "skip": {
        "skipNext": "Skip next run",
        "undo": "Unskip",
        "skipping": "Skippin' {{date}}"
      },
      "runOnce": {
        "label": "Run once, then doze",
        "help": "Turns off after its next good run. Re-arm to reuse.",
        "badge": "Runs once",
        "rearm": "Rouse again"
      },
      "nobodyHome": {
        "label": "Only when the ship's empty",
        "help": "Uses the Phone Departure household, or every Home Assistant person if none. Anyone home, or presence unknown, and nothin' arms.",
        "badge": "Nobody aboard"
      },
      "dateRange": {
        "label": "Only on some dates",
        "help": "Runs only between these dates, then turns itself off.",
        "from": "From",
        "to": "To",
        "badge": "{{start}} – {{end}}"
      },
      "randomOffset": {
        "label": "Random nudge (minutes)",
        "help": "Jiggles each start and end by up to this many minutes daily, so the house don't look robotic. 0 is off.",
        "badge": "Random ±{{minutes}} min"
      },
      "reactionLimits": {
        "title": "When to react",
        "delay": "Delay (seconds)",
        "delayHelp": "With a delay, deeds run only if the alarm state's still the same after.",
        "cooldown": "Cooldown (minutes)",
        "window": "Only between these hours",
        "windowHelp": "The range can cross midnight.",
        "mode": "Only when armed as",
        "modeHelp": "Checks the mode the alarm was armed in.",
        "sensorAlertNote": "For Sensor Alerts the watch is the current one, and Only when disarmed matches while disarmed. After a delay, deeds run if the reaction is still on and linked.",
        "delayBadge": "After {{seconds}} s",
        "cooldownBadge": "Cooldown {{minutes}} min"
      },
      "results": {
        "skipped_by_user": "Skipped over",
        "household_home": "Somebody was home",
        "householdHomeNamed": "{{name}} was aboard",
        "household_unknown": "A mate's whereabouts were unknown",
        "household_unavailable": "Household presence was missin'",
        "missed_while_offline": "Missed while Home Assistant was adrift",
        "cooldown_active": "Cooldown",
        "outside_schedule": "Outside its days or hours",
        "mode_filter_inactive": "The watch didn't match",
        "state_changed_during_delay": "The alarm changed during the delay",
        "action_target_not_registered": "The gizmo ain't in Devices → Alarm Actions",
        "action_target_unavailable": "The gizmo is off sailing",
        "action_capability_changed": "The gizmo can't do this deed no more",
        "action_confirmation_required": "The deed must be confirmed in the recipe",
        "action_target_excluded": "The gizmo left Alarm Actions",
        "action_validation_failed": "The deed setup don't suit the gizmo",
        "incomplete_action": "A deed be half-done",
        "service_call_timeout": "Home Assistant didn't confirm in time"
      },
      "errors": {
        "once_date_in_past": "That day and hour be past.",
        "date_range_in_past": "That date stretch already ended.",
        "no_next_run": "No next run to skip.",
        "smart_arm_rule_revision_conflict": "This rule changed elsewhere, say in the RUBISE app. Reload and retry.",
        "invalid_recurrence": "Pick a proper repeat.",
        "nobody_home_requires_arm": "\"Only when nobody is home\" is for armin' only.",
        "invalid_date_range": "Start date must be on or before the end.",
        "invalid_random_offset": "Random nudge must be 0 to 60 minutes.",
        "invalid_cooldown_seconds": "Cooldown must be 0 to 1440 minutes.",
        "invalid_delay_seconds": "Delay must be 0 to 3600 seconds.",
        "invalid_time_window": "Start and end times must differ.",
        "scheduler_unavailable": "The scheduler ain't awake yet. Try shortly.",
        "tag_is_personal": "This be someone's personal tag, so it can't run deeds.",
        "tag_already_used": "Another tag on this list already uses it.",
        "tag_not_in_home_assistant": "Home Assistant has lost this tag overboard.",
        "alarm_step_not_allowed": "Choose what the alarm does under Alarm, not as a deed."
      },
      "title": "Standing Orders",
      "description": "Orders run simple deeds when the alarm changes or a schedule hits: lights, switches, scenes, scripts or compat events. They're handy alarm shortcuts, not a swap for Home Assistant automations.",
      "time": {
        "automaticTimezone": "Follows Home Assistant time ({{timezone}}). Timezone and 12/24-hour changes apply without editin' this schedule."
      },
      "tabs": {
        "alarmReactions": "Alarm Deeds",
        "actionSchedules": "Deed Schedules",
        "vacationSchedules": "Shore Leave Schedules",
        "alarmScheduler": "Alarm Timekeeper",
        "smartArmTriggers": "Smart Arm Triggers",
        "tags": "Tags"
      },
      "help": {
        "alarmReactions": "Run deeds when the alarm hits a picked state, like triggered, armed away or disarmed, or a linked Squawk rule fires.",
        "actionSchedules": "Run deeds at set times, maybe for one alarm mode only.",
        "vacationSchedules": "Fake someone home while ye're away or Vacation mode is on.",
        "alarmScheduler": "Arm the alarm at set times. Timed disarm is optional; use with care.",
        "smartArmTriggers": "Let picked snitches ask for armin' through the usual line. Smart Arm only arms, never disarms."
      },
      "alarmReactions": "Alarm reactions",
      "inputAdapters": "Input adapters",
      "vacationSchedules": "Shore leave schedules",
      "addAlarmAction": "Add Alarm Deed",
      "editAlarmAction": "Edit Alarm Deed",
      "addSchedule": "Add Schedule",
      "editSchedule": "Edit Schedule",
      "noAlarmActions": "No alarm deeds set up.",
      "noSchedules": "No schedules set up.",
      "noActions": "No deeds",
      "test": "Try it",
      "testing": "Testin'...",
      "fired": "Fired away!",
      "confirmDelete": "Sink {{name}}? Its runtime state goes too.",
      "testLiveConfirm": "Live test of {{name}}: runs {{count}} real deed(s). It may work real gear or change the alarm. Sail on?",
      "testUnnamedRecipe": "this order",
      "operationalStates": {
        "active": "Ship-shape",
        "suspended": "Paused",
        "needs_attention": "Needs swabbin'",
        "invalid": "No good"
      },
      "issues": {
        "invalid_recurrence": "Bad repeat setting",
        "invalid_date_range": "Bad date stretch",
        "invalid_random_offset": "Bad random nudge",
        "nobody_home_requires_arm": "Empty-ship check is for armin' only",
        "invalid_cooldown_seconds": "Bad cooldown",
        "invalid_delay_seconds": "Bad delay",
        "invalid_time_window": "Bad time window",
        "invalid_days": "Bad days",
        "action_target_removed": "A deed target was removed",
        "action_target_disabled": "A deed target is brigged",
        "action_target_purged": "A deed target was sunk for good",
        "recipe_changed_while_suspended": "The order changed while paused",
        "approval_required": "Captain's say-so needed",
        "approval_revoked": "Captain's say-so was pulled",
        "approval_schedule_changed": "Schedule changes pulled the say-so",
        "legacy_pin_migration_review_required": "Needs a squint after removin' old stored PIN power",
        "invalid_name": "The name be bad",
        "invalid_alarm_action": "The alarm deed be bad",
        "days_required": "Pick at least one weekday",
        "invalid_time": "The scheduled time be bad",
        "invalid_timezone": "That timezone ain't a real IANA one",
        "scheduled_disarm_not_allowed": "Timed disarm ain't allowed yet",
        "id_required": "The order's ID be missin'",
        "trigger_states_required": "Pick an alarm state or Squawk rule",
        "invalid_trigger_state": "A trigger state ain't supported",
        "invalid_sensor_alert_rule_ids": "A linked Squawk rule be bad",
        "too_many_sensor_alert_rules": "Link up to 16 Squawk rules",
        "invalid_start_time": "The start time be bad",
        "action_required": "Add at least one deed",
        "invalid_event_action": "The custom event deed be bad",
        "invalid_service_action": "The Home Assistant service deed be bad",
        "invalid_mode_filter": "The watch limit be bad",
        "no_end_action": "An end time needs an end deed",
        "too_many_actions": "Too many deeds in this order",
        "invalid_action": "The deed design be bad",
        "invalid_json_payload": "The deed data ain't proper JSON",
        "json_payload_must_be_object": "Deed data must be a JSON object",
        "manual_action_acknowledgement_required": "A compat deed needs a captain's nod",
        "missing_event_type": "The custom event name is missin' or bad",
        "action_payload_too_large": "The deed data be too big"
      },
      "actions": {
        "title": "Deeds",
        "add": "Add deed",
        "addReaction": "Add reaction",
        "deviceAction": "Gizmo deed",
        "deviceActionHelp": "Steer a known Home Assistant entity RUBISE handles, like a light, switch, scene, script or helper.",
        "customEvent": "Custom event",
        "customEventHelp": "Custom Event fires a Home Assistant event for automations RUBISE don't steer.",
        "editorHelp": "Pick a listed target if ye can. Type an entity ID only when it's missin'.",
        "eventType": "Event kind",
        "eventData": "Event data JSON",
        "eventDataHelp": "Use valid JSON. Use {} if no data is needed.",
        "customEvents": "Custom events",
        "devicesGroup": "Ship's Gear",
        "eventOptionPrefix": "[Event] {{name}}",
        "noTargets": "No targets listed. Add one in Devices, or type an entity ID.",
        "compatibilityWarning": "Hand-made service calls skip the deed editor. RUBISE still checks domain, service, entity and data when run.",
        "compatibilityAcknowledge": "I get this compat deed may work the picked Home Assistant entity.",
        "entityId": "Entity ID",
        "state": "State",
        "entityNotFound": "Entity not found in Home Assistant",
        "selectAction": "Pick a deed...",
        "service": "Service, like turn_on",
        "types": {
          "device": "Gizmo deed",
          "homeAssistantService": "Home Assistant service",
          "sceneScript": "Scene or script",
          "customEvent": "Custom event"
        },
        "helpers": {
          "device": "Steer a known Home Assistant entity RUBISE handles, like a light, switch, scene, script or helper.",
          "homeAssistantService": "Call a Home Assistant service like light.turn_on, switch.turn_off or script.turn_on.",
          "sceneScript": "Wake a scene or run a script.",
          "customEvent": "Fire a Home Assistant event for other automations or links.",
          "eventData": "Event data must be valid JSON. Use {} if none is needed.",
          "serviceData": "Optional Home Assistant service data as JSON. Use {} if none is needed."
        },
        "editor": {
          "type": "Deed kind",
          "target": "Target",
          "chooseRegisteredTarget": "Pick listed target",
          "manualEntityId": "Typed entity ID",
          "manualEntityHelp": "Only when the target ain't listed.",
          "noTargets": "No listed targets. Type a Home Assistant entity ID.",
          "remove": "Remove deed",
          "serviceName": "Service name",
          "serviceData": "Service data JSON",
          "addSuccessAction": "Add success deed",
          "addReactionAction": "Add reaction deed",
          "addScheduledAction": "Add timed deed",
          "addStartAction": "Add start deed",
          "addEndAction": "Add end deed"
        },
        "validation": {
          "invalidJson": "Event data must be proper JSON. Use {} if none needed."
        }
      },
      "dialogs": {
        "addReaction": "Add alarm reaction",
        "editReaction": "Edit alarm reaction",
        "reactionSubtitle": "Send a Home Assistant deed on picked alarm states or a linked squawk.",
        "triggerHelp": "Pick which alarm states run this reaction. Like: Triggered lights up the deck when the alarm fires.",
        "sensorAlertTriggerHelp": "Pick Squawk rules that run this reaction when they fire, even if no phone hears. Use alarm states, Squawk rules or both.",
        "noSensorAlertRules": "No Squawk rules yet. Add one in Squawks.",
        "actionScheduleSubtitle": "Run deeds at a set hour, maybe only in one watch.",
        "vacationSubtitle": "Fake a busy ship while ye be away or Vacation is on.",
        "alarmScheduleSubtitle": "Ask to arm, or maybe disarm, the normal way.",
        "overnightHelp": "Night ranges work: 22:00 to 06:00 starts on the picked day and runs into mornin'."
      },
      "validation": {
        "nameRequired": "Name needed",
        "daysRequired": "Pick a day",
        "invalidTime": "Type a proper time",
        "invalidJson": "Event data must be proper JSON. Use {} if none needed.",
        "triggerRequired": "Pick an alarm state or Squawk rule"
      },
      "modeFilters": {
        "always": "Any time",
        "disarmed": "Only when stood down",
        "armedHome": "Only when armed home",
        "armedAway": "Only when armed away",
        "armedNight": "Only when armed night",
        "armedVacation": "Only when armed vacation",
        "armedCustomBypass": "Only when armed custom skip"
      },
      "actionSchedules": {
        "add": "Add deed schedule",
        "edit": "Edit deed schedule",
        "modeFilter": "Watch limit",
        "startActions": "Start deeds",
        "endActions": "End deeds",
        "endActionsHelp": "End deeds run at end time in shown order, stored apart from the start.",
        "regenerateEndActions": "Redo end deeds",
        "regenerateConfirm": "Swap end deeds for safe opposites of the start deeds?",
        "empty": {
          "title": "No deed schedules yet.",
          "description": "Add one to run simple Home Assistant deeds at set hours."
        }
      },
      "reactions": {
        "add": "Add reaction",
        "edit": "Edit reaction",
        "sensorAlertBadge": "Sensor Alert: {{name}}",
        "ruleRemoved": "Rule walked the plank"
      },
      "schedules": {
        "addActionSchedule": "Add deed schedule",
        "addVacationSchedule": "Add vacation schedule"
      },
      "scheduler": {
        "add": "Add alarm schedule",
        "edit": "Edit alarm schedule",
        "alarmAction": "Alarm deed",
        "time": "Time",
        "timezone": "Timezone",
        "scopedApprovalHelp": "Buryin' changes drops any old approval. A captain must check and approve this exact deed, time, repeat and success deed before enablin'. Schedule time follows Home Assistant.",
        "approved": "Sworn",
        "approvalRequired": "Say-so needed",
        "reviewApprove": "Check and approve",
        "approvalConfirm": "Approve this exact schedule? Changin' deed, time, repeat or success deeds pulls approval. Time follows Home Assistant.",
        "allowDisarm": "Let this schedule disarm the alarm",
        "allowDisarmHelp": "Timed disarm can weaken yer guard. Only for trusted routines.",
        "disarmWarning": "Timed disarm can weaken guardin'. Trusted routines only.",
        "disarmBadge": "Timed disarm",
        "successActions": "Deeds after success",
        "successActionsHelp": "Extra deeds to run only after the timed alarm deed works.",
        "empty": {
          "title": "No alarm schedules yet.",
          "description": "Add one to arm the alarm by itself."
        },
        "actions": {
          "armHome": "Arm home",
          "armAway": "Arm away",
          "armNight": "Arm night",
          "armVacation": "Arm vacation",
          "armCustomBypass": "Arm custom skip",
          "disarm": "Stand down"
        },
        "pinPolicies": {
          "backend": "Follow alarm setup",
          "always": "Always need PIN",
          "never": "No PIN, if the ship allows"
        },
        "validation": {
          "disarmRequiresConfirmation": "Tick the timed-disarm confirm before buryin' a disarm schedule."
        }
      },
      "smartArm": {
        "add": "Add Smart Arm trigger",
        "enableFeature": "Rouse Smart Arm Triggers",
        "globalStatus": "Smart Arm",
        "enabled": "On watch",
        "disabled": "In the brig",
        "invalid": "No good",
        "rulesConfigured": "rules rigged",
        "conditions": "Terms",
        "cooldown": "{{seconds}}s cooldown",
        "oncePerWindow": "Once per window",
        "delay": "pendin' delay",
        "lastResult": "Last tally",
        "lastOk": "Ready to arm",
        "test": "Try it",
        "testWouldRun": "Test would ask to arm",
        "testWouldNotRun": "Test wouldn't run",
        "sourceUnknown": "Mystery source",
        "safetyNote": "Smart Arm only asks to arm the normal way. It can't disarm, skip PIN rules or change the alarm directly.",
        "armOnlyWarning": "Smart Arm only arms. Use Alarm Scheduler for timed disarm, opt-in there.",
        "empty": {
          "title": "No Smart Arm triggers yet.",
          "description": "Add one so a trusted snitch can ask to arm when conditions fit."
        },
        "pending": {
          "title": "Smart Arm pendin'",
          "runsAt": "runs at",
          "cancel": "Cancel pendin' arm"
        },
        "dialog": {
          "add": "Add Smart Arm trigger",
          "edit": "Edit Smart Arm trigger",
          "subtitle": "Pick snitch, trigger, arm deed, schedule and guards. Armin' only."
        },
        "templates": {
          "title": "Starter moulds",
          "leave_house": {
            "title": "Leave the house",
            "description": "Use a final exit, gate or outer door to ask for Arm Away."
          },
          "bedtime": {
            "title": "Bunk time",
            "description": "Use a hall or bunk snitch to ask for Arm Night of an evenin'."
          },
          "manual_sensor": {
            "title": "Custom snitch",
            "description": "Start from a simple snitch-based arm ask."
          },
          "area_protection": {
            "title": "Area guardin'",
            "description": "Use an area snitch to ask for a picked watch after a pendin' delay."
          }
        },
        "sections": {
          "source": "Where from",
          "trigger": "Trigger",
          "action": "Arm ask",
          "schedule": "Timetable",
          "conditions": "Guards"
        },
        "fields": {
          "name": "Trigger name",
          "enabledHelp": "Brigged Smart Arm triggers stay saved but don't ask to arm.",
          "manualEntity": "Typed Home Assistant entity ID",
          "durationSeconds": "Length in seconds",
          "windowSeconds": "Shut window seconds",
          "delaySeconds": "Pendin' delay seconds",
          "pinPolicy": "PIN rules",
          "allowCancel": "Allow cancel during delay",
          "allowCancelHelp": "If the sensor turns back durin' the wait, the pendin' arm be cancelled. Not so for “Wakes” and “Opens”, as buttons and motion sensors settle on their own.",
          "from": "From",
          "to": "To",
          "timezone": "Timezone",
          "blockTriggered": "Block while alarm rings",
          "blockTriggeredHelp": "Stops a new armin' ask durin' a live alarm.",
          "blockPending": "Block while pendin'",
          "blockPendingHelp": "Stops Smart Arm asks pilin' on entry or exit delay.",
          "blockSos": "Block during SOS / Duress",
          "blockSosHelp": "Emergencies block auto armin' asks.",
          "cooldownSeconds": "Cooldown seconds",
          "disarmBlockSeconds": "Wait after a disarm (seconds)",
          "disarmBlockHelp": "The sensor can't arm this soon after a disarm, so comin' home won't arm it again. 0 turns this off.",
          "oncePerWindow": "Once per window",
          "oncePerWindowHelp": "Stops one trigger armin' again in the same window."
        },
        "sources": {
          "choose": "Pick snitch source",
          "managed": "Looked-after snitches",
          "rfBridge": "RF Bridge snitches",
          "binarySensors": "Home Assistant binary sensors",
          "sensor": "Looked-after snitch",
          "rf_bridge_sensor": "RF Bridge snitch",
          "ha_binary_sensor": "Home Assistant binary sensor",
          "service": "Service source"
        },
        "sourceHelp": "Use trusted snitches that show real presence or leavin'. Not ones that flap or trip by chance.",
        "triggers": {
          "becomesActive": "Wakes",
          "becomesInactive": "Settles",
          "opens": "Opens",
          "closes": "Shuts",
          "activeFor": "Busy for",
          "inactiveFor": "Idle for",
          "opensThenCloses": "Opens then shuts"
        },
        "triggerHelp": "Pick the snitch change that asks to arm. Duration triggers wait first.",
        "pinPolicies": {
          "useAlarmSettings": "Follow alarm setup",
          "neverRequirePin": "No PIN, if the ship allows",
          "requireConfirmation": "Need a confirm"
        },
        "schedule": {
          "always": "Always on",
          "scheduled": "On the timetable",
          "disabled": "In the brig"
        },
        "scheduleHelp": {
          "always": "This trigger can ask to arm any time.",
          "scheduled": "This trigger asks only in the picked window. Night ranges work.",
          "disabled": "Saved, but won't ask to arm till enabled again."
        },
        "validation": {
          "sourceRequired": "Pick a source snitch or type a Home Assistant binary sensor."
        },
        "blockReasons": {
          "household_home": "Somebody's home",
          "household_unknown": "A mate's whereabouts be unknown",
          "household_unavailable": "Household presence be missin'",
          "none": "Nothin' blockin'",
          "allowed": "Allowed",
          "disabled": "In the brig",
          "feature_disabled": "Smart Arm in the brig",
          "rule_disabled": "Rule in the brig",
          "global_disabled": "Smart Arm in the brig",
          "validation_failed": "Check flopped",
          "schedule_disabled": "Schedule brigged",
          "schedule_inactive": "Outside schedule",
          "outside_schedule": "Outside schedule",
          "alarm_state_not_allowed": "Alarm state not allowed",
          "alarm_triggered": "Alarm be ringin'",
          "alarm_pending": "Alarm be pendin'",
          "sos_active": "SOS / Duress active",
          "pending_rule_exists": "Another Smart Arm ask is pendin'",
          "pending_exists": "Another Smart Arm ask is pendin'",
          "cooldown_active": "Still coolin' down",
          "already_fired_this_window": "Already ran this window",
          "already_ran_this_window": "Already ran this window",
          "zone_not_clear": "A needed clear deck is busy",
          "clear_zone_active": "A needed clear deck is busy",
          "sensor_not_clear": "A needed clear snitch is busy",
          "clear_sensor_active": "A needed clear snitch is busy",
          "entity_condition_failed": "Entity condition not met",
          "required_entity_inactive": "A needed entity is idle",
          "required_entity_active": "A must-be-idle entity is busy",
          "motion_recently_detected": "Recent motion not met",
          "no_motion_window": "No-motion not met",
          "manual_disarm_block": "Blocked after hand disarm",
          "presence_home": "Presence says someone's home",
          "presence_away": "Presence says all away",
          "requires_confirmation": "Confirm needed",
          "pending_expired": "The wait ended while Home Assistant were off",
          "confirmation_not_sent": "No phone could be asked",
          "dependency_suspended": "Paused: a sensor it uses were disabled or tossed overboard",
          "no_matching_rule": "No matchin' rule",
          "unknown_source": "Mystery source",
          "source_inactive": "Source is idle",
          "trigger_not_matched": "Trigger not matched",
          "waiting_for_close": "Waitin' for shut",
          "rule_not_found": "Rule not found",
          "disarm_not_supported": "Smart Arm can't disarm",
          "invalid_alarm_action": "Bad arm deed",
          "source_required": "Source needed",
          "invalid_schedule": "Bad schedule",
          "days_required": "Pick a day",
          "location_profile_disabled": "Phone departure profile brigged",
          "location_safety_ack_required": "Safety nod needed",
          "location_entity_required": "Presence entity needed",
          "location_invalid_entity": "Bad presence entity",
          "location_state_unsafe": "Presence unknown or missin'",
          "location_not_home_before_departure": "Wasn't Home before leavin'",
          "location_not_away": "Not away from Home",
          "location_not_everyone_away": "Not all picked folk are away",
          "location_stale": "Presence news too old",
          "location_condition_failed": "A don't-arm condition is on",
          "location_episode_active": "A departure is already pendin'",
          "location_episode_completed": "This departure already ran",
          "location_alarm_not_disarmed": "Alarm ain't disarmed",
          "user_absent": "Mate is marked Absent"
        }
      },
      "locationAware": {
        "departureSystem": {
          "peerRefresh": "Ask other phones for fresh whereabouts when one leaves",
          "peerRefreshHelp": "Armin' waits up to 60 seconds after grace for their answers. Phones with location off are never asked.",
          "createdOn": "Made on {name}",
          "unknownPhone": "a pocket phone",
          "reportingOff": "Location updates off",
          "reportingZones": "Zone updates only",
          "reportingInterval": "Updates every {minutes} min",
          "homeNetworks": "{count} home Wi-Fi networks",
          "departureGrace": "Departure range: {meters} m",
          "wifiArming": "Home Wi-Fi armin'",
          "wifiArmingHelp": "{name} reports when it leaves yer home Wi-Fi. RUBISE still decides, with every household check.",
          "wifiModes": {
            "wifi_and_location": "Wi-Fi and location (safest)",
            "wifi_or_location": "Wi-Fi or location",
            "wifi_only": "Wi-Fi only"
          },
          "wifiGrace": "Minutes off home Wi-Fi",
          "wifiOnlyWarning": "Wi-Fi drops for many reasons, like a router reboot or weak signal. With Wi-Fi only, the grace time is yer only guard.",
          "wifiOnlyAck": "I get the risk of armin' from Wi-Fi alone",
          "wifiOnlyAckRequired": "Confirm the Wi-Fi only warnin' first.",
          "exempt": "Skips household check",
          "exemptLabel": "Arm even if others are home",
          "exemptHelp": "Skips the household check for this rule. Only for Home or Night modes.",
          "exemptAck": "I get this rule can arm with folk inside",
          "exemptAckRequired": "Confirm the household warnin' first.",
          "householdTitle": "Crew check",
          "householdHelp": "Departure rules don't arm while anyone else RUBISE tracks is home. Everyone a rule watches counts, plus folk ye tick here.",
          "householdOffWarning": "Household check is off: each rule arms alone, even if someone's still home.",
          "unknownAsHome": "Count unknown whereabouts as home",
          "unknownAsHomeWarning": "If on, one dead or offline phone blocks every departure rule.",
          "extraPeople": "Also count these folk:",
          "state": {
            "home": "Home",
            "away": "Away at sea",
            "unknown": "Who knows",
            "absent": "Away"
          }
        },
        "title": "Phone departure armin'",
        "description": "Arm the alarm when picked Home Assistant presence entities leave Home. Uses HA's Home zone only.",
        "globalEnabled": "Rouse phone departure armin'",
        "add": "Add phone armin' profile",
        "minutes": "min grace",
        "graceRadiusSummary": "+ {distance} {unit} map margin",
        "episode": "Voyage",
        "resetEpisode": "Reset voyage",
        "testWouldArm": "Test would ask to arm",
        "testWouldNotArm": "Test wouldn't arm",
        "testArmAccepted": "Test arm taken",
        "testArmFailed": "Test arm flopped",
        "safetyNote": "Departure armin' is optional and careful. It never disarms, only stores GPS if ye turn that on, and checks it's still disarmed before askin'.",
        "armOnlyWarning": "This only arms. It never disarms and never skips the normal alarm way.",
        "policyHelp": "Specific person watches one matey. Any selected watches the first picked entity to leave Home. Everyone selected waits till all are away.",
        "behavior": {
          "autoArm": "Arm by itself",
          "quickArmPrompt": "Send quick-arm parrot",
          "monitorOnly": "Just watch",
          "help": "Pick what happens after the departure grace ends and all safety checks pass."
        },
        "noPresenceEntities": "No person or device_tracker entities found. Make a Home Assistant person or tracker first.",
        "noNotificationDestination": "No parrot gear set up yet.",
        "safetyAckText": "Read carefully before rousin'. Unknown whereabouts fail shut, and phones away after a restart won't arm till they come home and leave anew.",
        "setupAndTest": "Set up and test",
        "setupPrimary": "Set up phone departure armin'",
        "onboardingAction": "Add profile",
        "viewSetupSteps": "See setup steps",
        "warning": {
          "title": "Phone whereabouts can lag",
          "body": "Departure armin' leans on Home Assistant presence. Phones may delay GPS for battery, data, system or Companion App limits. Test with yer own phone first.",
          "learnMore": "Open setup and test guide",
          "dismissForever": "Never show again",
          "dismissConfirmBody": "Hide this warnin'? Ye can bring it back in System > UI Settings."
        },
        "liveMap": {
          "action": "Live location test",
          "actionShort": "Live test",
          "openForProfile": "Open live location test for this profile",
          "title": "Live Home Zone Test",
          "description": "Check the Home Assistant Home zone and live gear spots used by departure armin'.",
          "safetyNote": "Look-only view. It never touches the alarm, and RUBISE keeps no location log.",
          "trackedOnly": "Tracked gear only",
          "allLocationDevices": "All HA gear with location",
          "deviceScope": "Which gear to show",
          "homeZone": "Home zone",
          "devices": "Gear and trackin' status",
          "available": "Ready",
          "unavailable": "Off sailing",
          "needsAttention": "Needs swabbin'",
          "takeoverPending": "A rejoin from another Home Assistant user was proven by this gizmo on {{time}}. No power moved. Check the account and revoke if unexpected.",
          "roleRequestPending": "Wanted role: {{role}}. Alarm controls pause till sorted in gizmo setup.",
          "denyRoleRequest": "Refuse role ask",
          "denyRoleConfirm": "Refuse the ask for {{role}}? The current role and sign-up stay.",
          "orphanedTransport": "The old Home Assistant app link couldn't be sunk by itself. It has no RUBISE power; scrub the old entry at upkeep time.",
          "radius": "Radius",
          "sourceHomeAssistant": "Source: Home Assistant",
          "centerConfigured": "Centre set",
          "coordinatesHidden": "Coordinates hidden in RUBISE reports.",
          "homeZoneNeedsAttention": "Home Assistant gave no usable Home zone spot and radius.",
          "liveDiagnosticOnly": "Live peek only",
          "diagnosticOnly": "Just a picture. Home Assistant's state still rules departure armin'.",
          "coordinatesAvailable": "Coordinates ready",
          "coordinatesUnavailable": "Coordinates missin'",
          "mapPreviewLimited": "Map peek limited",
          "nativeRendererUnavailable": "Native map won't draw",
          "fallbackDiagram": "Home Zone Chart",
          "retryRenderer": "Redraw the map",
          "copySafeDiagnostics": "Copy safe notes",
          "copied": "Copied",
          "refreshState": "Freshen live state",
          "profileSelector": "Test profile",
          "allProfiles": "All profiles",
          "trackedByRubise": "Tracked by RUBISE",
          "trackedByProfile": "Tracked by {profile}",
          "diagnosticsOnly": "Look-only",
          "historicalSnapshot": "Old snapshot",
          "historicalDiagnosticSnapshot": "Old look-only snapshot. Home Assistant live state still rules.",
          "lastUpdated": "Last updated",
          "updatedSeconds": "Updated {seconds}s ago",
          "updatedMinutes": "Updated {minutes} min ago",
          "updatedHours": "Updated {hours} h ago",
          "updatedDays": "Updated {days} days ago",
          "unknownAge": "Last update unknown",
          "accuracy": "Accuracy +/- {meters} m",
          "notStored": "Live spots show only in this peek and RUBISE don't keep 'em.",
          "noProfiles": "No departure profiles on watch yet.",
          "noEntities": "No location gear to show here.",
          "noMarkerExplanation": "Departure armin' can still use Home/Away, but there's no live marker.",
          "visualOnly": "Look-only chart",
          "insideVisual": "Looks inside Home zone",
          "outsideVisual": "Looks outside Home zone",
          "mapUnavailable": "Map peek unavailable. Departure armin' ain't affected.",
          "diagnosticListAvailable": "The live list still works, and no alarm deed runs.",
          "readinessResult": "Readiness result",
          "simulationResult": "Departure pretend-run",
          "unnamedProfile": "Nameless profile",
          "stale": "Stale",
          "states": {
            "home": "Home",
            "not_home": "Away at sea",
            "away": "Away at sea",
            "unknown": "Who knows",
            "unavailable": "Off sailing",
            "namedZone": "{state}"
          }
        },
        "status": {
          "noProfiles": "Off - no profiles",
          "paused": "Belayed",
          "monitoring": "Watchin' {count} profiles"
        },
        "master": {
          "title": "Phone departure self-workin's",
          "description": "Off means all departure profiles pause. Hand controls and saved setup stay."
        },
        "readiness": {
          "ready": "Ship-shape",
          "paused": "Belayed",
          "needs_home_zone": "Needs swabbin'",
          "needs_presence_entity": "Needs swabbin'",
          "entity_unavailable": "Needs swabbin'",
          "presence_stale": "Needs swabbin'",
          "needs_notification_target": "Needs parrot target",
          "coordinates_unavailable": "Map marker missin'",
          "invalid_profile": "Needs swabbin'",
          "condition_error": "Blocked",
          "blocked": "Blocked",
          "waiting_for_departure": "Waitin' for departure",
          "grace_active": "Grace time",
          "already_armed": "Skipped over",
          "suppressed": "Hushed"
        },
        "readinessDescriptions": {
          "ready": "The profile has all it needs for a safe departure.",
          "feature_disabled": "Departure automation or Smart Arm is paused.",
          "location_profile_disabled": "This profile is saved but brigged.",
          "needs_home_zone": "Home Assistant Home zone spot or radius be missin'.",
          "needs_presence_entity": "Pick a proper person or device_tracker entity.",
          "entity_unavailable": "The picked presence entity be unknown or unavailable.",
          "presence_stale": "The picked phone or mate sent no fresh update.",
          "notification_target_required": "Pick a parrot gear or group before rousin' this profile.",
          "notification_target_unavailable": "The departure parrot target has no gear on watch.",
          "coordinates_unavailable": "This tracker shares zone only. Armin' may still work, but no marker.",
          "invalid_profile": "The profile has missin' or bad setup.",
          "condition_error": "A Do Not Arm condition couldn't be checked.",
          "location_condition_failed": "A Do Not Arm condition is on.",
          "already_armed": "Alarm ain't disarmed, so no auto arm ask.",
          "waiting_for_departure": "The profile waits for a true Home to Away move.",
          "already_away_no_episode": "They're already away. Come Home and leave again to start a new voyage.",
          "grace_active": "A departure was spotted; grace time is runnin'.",
          "suppressed": "Hand-disarm guard hushes another auto arm for this voyage.",
          "allowed": "All checks passed.",
          "location_not_away": "The picked entity ain't away from Home.",
          "location_not_everyone_away": "Not all picked folk are away yet.",
          "location_grace_radius_unavailable": "The map margin peek needs live coordinates for the tracker.",
          "location_within_grace_radius": "The tracker looks inside the Home zone plus map margin.",
          "location_stale": "Presence news be too old.",
          "location_alarm_not_disarmed": "Alarm ain't disarmed.",
          "paused_alarm_not_disarmed": "Location freshenin' paused since the alarm ain't disarmed. Checks resume on disarm.",
          "diagnostic_map_margin_only": "The margin is just for show. Home Assistant Home/Away rules.",
          "stale_home_verification_disabled": "Stale-Home checkin' is off for this profile.",
          "fresh_home": "The picked phone or mate is Home and fresh.",
          "stale_home": "The picked phone or mate is still Home but quiet lately.",
          "no_companion_refresh_target": "No fit Companion App gear set for this profile.",
          "multiple_companion_refresh_targets": "Several Companion App targets found. Pick one.",
          "stale_home_no_refresh_target": "The Home news is stale, but RUBISE has no Companion App gear to ask.",
          "location_refresh_pending": "A location ask already waits for an answer.",
          "location_refresh_cooldown": "A location ask just went. RUBISE waits before askin' again.",
          "location_refresh_no_timely_response": "Home Assistant took the ask, but no tracker update came in time.",
          "location_refresh_command_received_no_tracker_yet": "The phone seems to have the ask, but Home Assistant has no fresh update yet.",
          "location_refresh_phone_ack_no_tracker_update": "The phone seems to have the ask, but Home Assistant got no fresh update before the late window shut.",
          "location_refresh_no_phone_ack": "RUBISE couldn't confirm the phone got the ask, and no fresh update came.",
          "location_refresh_no_response": "No fresh Home Assistant location update before the late window shut.",
          "location_refresh_no_response_final": "No tracker update before the late window shut.",
          "location_refresh_request_failed": "Home Assistant refused the Companion location ask.",
          "last_update_trigger_push_notification": "The Companion App reported a push location update.",
          "last_update_trigger_observed": "The Companion App last-update snitch changed after the ask.",
          "tracker_updated_after_refresh": "Home Assistant updated this tracker after the ask.",
          "tracker_updated_still_home": "Tracker updated and still Home.",
          "tracker_updated_away": "Tracker updated and Away. Armin' still needs a normal Home to Away change.",
          "tracker_updated_unavailable": "Tracker updated but be unknown or unavailable.",
          "home_update_not_stale": "The Home update ain't old enough for a stale check.",
          "not_home": "The picked phone or mate ain't Home.",
          "companion_location_refresh_unavailable": "The Companion location adapter be unavailable.",
          "quick_arm_device_required": "Pick the gear to get the Quick Arm parrot.",
          "quick_arm_user_required": "Pick the RUBISE mate behind this no-PIN Quick Arm.",
          "quick_arm_no_pin_ack_required": "Accept the no-PIN Quick Arm warnin' first.",
          "quick_arm_prompt_failed": "RUBISE couldn't send the Quick Arm parrot.",
          "monitor_only": "This profile logs the departure but don't arm or prompt.",
          "stale_departure_episode": "This Quick Arm no longer fits the current voyage.",
          "user_absent": "Paused while marked Absent. Resumes by itself after."
        },
        "map": {
          "title": "Home zone peek",
          "currentHomeZone": "Current Home waters",
          "radius": "Radius: {radius} m",
          "homeZoneNeedsAttention": "Home zone needs swabbin'. RUBISE won't departure-arm till Home Assistant has a proper Home spot and radius.",
          "liveLocationNote": "Live spots show only in this peek and RUBISE don't keep 'em.",
          "coordinatesUnavailable": "Coordinates missin'. This tracker gives zone only.",
          "coordinatesUnavailableShort": "No map marker: this tracker gives zone only.",
          "lastUpdated": "Last updated",
          "updatedSeconds": "Updated {seconds}s ago",
          "accuracy": "Accuracy +/- {meters} m",
          "diagnosticOnly": "Map is just for lookin'; Home Assistant state rules automation.",
          "markerAvailable": "Map peek ready",
          "noSelectedTrackers": "No trackers picked yet."
        },
        "history": {
          "title": "Phone departure log",
          "description": "Recent departure choices, updates, asks, grace times and arm results. Just for checkin'; never controls armin'.",
          "unavailable": "Departure log unavailable for now.",
          "disabledNotice": "Departure log paused. Armin' still works, but nothin' new is logged.",
          "capacityWarning": "Old departure records swept as the safety cap was hit.",
          "enabled": "Log phone departures",
          "enabledHelp": "Keeps a short notes log of presence changes, freshen asks, grace time and departure armin' results.",
          "retention": "Keep for",
          "retentionHelp": "Records are swept after the picked keep time.",
          "longRetentionConfirm": "Long keep can give away household habits and fill the hold fast. Carry on?",
          "days": "{count} day(s)",
          "coordinatePolicy": "Coordinate snapshots",
          "coordinatePolicyHelp": "Default is none. Rough and exact snapshots are extra fixin' data, never shown in bulk history, parrots or logs.",
          "exactCoordinatesConfirm": "Exact snapshots can show household travels, kept here till swabbed. Rouse exact storage?",
          "detailedUpdates": "Log detailed tracker updates",
          "detailedUpdatesHelp": "When on, meanin'ful tracker updates are kept besides the summary.",
          "coordinateScope": "Coordinate catch reach",
          "profileSection": "Activity history",
          "profileSectionHelp": "Pick whether this profile logs extra tracker updates or overrides the global coordinate rule.",
          "profileDetailedUpdates": "Log detail for this profile",
          "profileDetailedUpdatesHelp": "For fixin' one phone or person without detailed capture for every profile.",
          "profileCoordinatePolicy": "Profile snapshot rules",
          "profileCoordinatePolicyHelp": "Global follows the ship-wide Phone Departure Activity History setting.",
          "clearConfirm": "Clear the Phone Departure log? Alarm history, parrot history and profiles stay.",
          "retry": "Again!",
          "downloadSnapshot": "Fetch log snapshot",
          "downloadSnapshotFailed": "Couldn't fetch the departure log snapshot.",
          "downloadSnapshotPrivacy": "This snapshot holds only the safe bulk view. No exact coordinates, PINs, tags, keys, parrot tokens or raw tracker payloads.",
          "clear": "Clear the log",
          "open": "Open the log",
          "modalTitle": "Phone Departure Log",
          "modalDescription": "Check tracker updates, asks, grace times and arm results without loadin' the whole log up front.",
          "settings": "Log setup",
          "advancedFilters": "Filters",
          "calendarView": "Calendar view",
          "monthPrevious": "Last month",
          "monthNext": "Next month",
          "calendarUnavailable": "Calendar view unavailable for now.",
          "coordinateMarker": "{count} location",
          "selectedDay": "Picked day: {day}",
          "noActivityForDay": "No departure doin's logged this day.",
          "lastActivity": "Last doin'",
          "noRecentActivity": "All quiet lately",
          "viewActivity": "See doin's",
          "closeDetail": "Shut details",
          "viewOnMap": "See on Home zone test map",
          "loadMore": "Load more",
          "noRecords": "No departure records fit this view.",
          "unknownProfile": "Unknown profile",
          "noReason": "No extra reason logged.",
          "coordinatesStored": "Coordinate snapshot stored",
          "coordinatesHidden": "No coordinate snapshot",
          "coordinatesHiddenHelp": "Coordinates are off for this record, missin' from Home Assistant, or hidden by rule.",
          "coordinateSnapshotVisible": "Snapshot shows only here since ye switched it on.",
          "ranges": {
            "1": "Last 24 hours",
            "7": "Last 7 days",
            "30": "Last 30 days",
            "90": "Last 90 days"
          },
          "filters": {
            "timeRange": "Time range",
            "profile": "Profile",
            "entity": "Matey or tracker",
            "category": "Kind",
            "outcome": "How it ended",
            "detailLevel": "Detail",
            "coordinates": "Coordinates",
            "allProfiles": "All profiles",
            "allEntities": "All folk and trackers",
            "allCategories": "All kinds",
            "allOutcomes": "All outcomes",
            "allDetails": "Tally and detail",
            "allCoordinates": "All coordinate states",
            "withCoordinates": "With snapshot",
            "withoutCoordinates": "Without snapshot",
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
            "refresh": "Location freshenin'",
            "episode": "Departure voyage",
            "grace": "Grace time",
            "arm": "Arm ask",
            "quick_arm": "Quick Arm",
            "profile": "Profile",
            "system": "Fiddly Bits"
          },
          "outcomes": {
            "success": "Huzzah",
            "failure": "Flopped",
            "blocked": "Blocked",
            "skipped": "Skipped over",
            "cancelled": "Called off",
            "info": "Gossip",
            "pending": "Holdin' breath",
            "no_timely_response": "No timely answer",
            "no_response": "No answer"
          },
          "detailLevels": {
            "summary": "Tally",
            "detailed": "Detailed"
          },
          "coordinatePolicies": {
            "global": "Follow ship setup",
            "none": "Don't store coordinates",
            "approximate": "Store rough snapshots",
            "exact": "Store exact snapshots"
          },
          "coordinateScopes": {
            "significant": "Big events only",
            "detailed": "Tally and detailed updates"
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
            "tracker_update_observed": "Tracker update spotted",
            "tracker_stale_detected": "Tracker went stale",
            "tracker_recovered": "Tracker recovered",
            "wifi_hint_detected": "Wi-Fi leavin' hint spotted",
            "wifi_hint_ignored": "Wi-Fi leavin' hint ignored",
            "location_refresh_planned": "Location ask planned",
            "location_refresh_preflight_blocked": "Location ask precheck blocked",
            "location_refresh_requested": "Location ask sent",
            "location_refresh_accepted": "Location ask taken",
            "location_refresh_failed": "Location ask flopped",
            "location_refresh_receipt_confirmed": "Location ask receipt confirmed",
            "location_refresh_command_accepted": "Location command taken",
            "location_refresh_command_failed": "Location command flopped",
            "location_refresh_update_trigger_observed": "Update trigger spotted",
            "location_refresh_tracker_response_timely": "Timely tracker answer",
            "location_refresh_tracker_response_late": "Late tracker answer",
            "location_refresh_no_timely_response": "No timely answer",
            "location_refresh_no_response_final": "No answer before late window shut",
            "location_refresh_command_received_no_tracker_yet": "Command got, waitin' on tracker",
            "location_refresh_phone_ack_no_tracker_update": "Phone answered, tracker didn't",
            "location_refresh_no_phone_ack": "Phone didn't answer",
            "location_refresh_paused_alarm_not_disarmed": "Location ask paused, alarm ain't disarmed",
            "location_refresh_response_fresh": "Fresh location update spotted",
            "location_refresh_response_late": "Late location update spotted",
            "location_refresh_no_response": "No location answer",
            "departure_episode_started": "Departure voyage started",
            "departure_grace_started": "Grace time started",
            "departure_grace_cancelled": "Grace time cancelled",
            "departure_grace_completed": "Grace time done",
            "quick_arm_prompt_sent": "Quick Arm parrot sent",
            "quick_arm_action_used": "Quick Arm button used",
            "auto_arm_requested": "Auto arm asked",
            "arm_request_accepted": "Arm ask taken",
            "arm_request_blocked": "Arm ask blocked",
            "arm_request_failed": "Arm ask flopped",
            "arm_request_skipped_already_armed": "Arm ask skipped, already armed",
            "profile_paused": "Profile paused",
            "profile_resumed": "Profile resumed",
            "profile_needs_attention": "Profile needs swabbin'",
            "history_capacity_cleanup": "Log capacity swab"
          },
          "detailTitle": "Departure doin' details",
          "detail": {
            "event": "Event",
            "time": "Time",
            "outcome": "How it ended",
            "profile": "Profile",
            "entity": "Matey or tracker",
            "state": "State change",
            "category": "Kind",
            "detailLevel": "Detail level",
            "reason": "Reason",
            "coordinates": "Coordinate snapshot",
            "safeSummaryParams": "Safe tally data",
            "safeDiagnostics": "Safe notes",
            "privacyNote": "This view never stores PINs, tags, keys, parrot tokens or raw tracker payloads. Snapshots show only when roused."
          }
        },
        "test": {
          "safeReadiness": "Run safe readiness test",
          "simulateDeparture": "Pretend a departure",
          "noAlarmActionPerformed": "No alarm deed done.",
          "wouldRequest": "Test would ask to arm",
          "wouldNotRequest": "Test wouldn't arm",
          "simulationComplete": "Pretend-run done",
          "simulationWouldArm": "RUBISE would ask {action}"
        },
        "setup": {
          "title": "Set up phone departure armin'",
          "subtitle": "RUBISE uses Home Assistant's Home zone and presence. No outside map, and it never disarms by itself.",
          "homeBoundary": "1. Yer Home boundary",
          "homeBoundaryIntro": "RUBISE draws no border. It uses Home Assistant's Home zone centre and radius and watches for a Home to Away change.",
          "openZoneSettings": "Open Home Assistant zone setup",
          "zoneSteps": {
            "openSettings": "Open Home Assistant Settings.",
            "openZones": "Open Areas, labels & zones.",
            "selectHome": "Pick the Home zone.",
            "adjust": "Fix map spot, GPS or radius if needed.",
            "save": "Save, come back to RUBISE and freshen this list."
          },
          "phoneTracking": "2. Rig phone location trackin'",
          "phoneTrackingIntro": "For sure departures, Home Assistant must get background location from the phone.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Install and sign in to the Home Assistant Companion App.",
          "iphoneAlways": "In iOS Settings, allow Location Access: Always.",
          "iphonePrecise": "Keep Precise Location on.",
          "androidTitle": "Android",
          "androidInstall": "Install and sign in to the Home Assistant Companion App.",
          "androidAlways": "Allow location all the time and keep location on.",
          "androidBackground": "Rouse Background Location and Zone Based Tracking in the Companion App.",
          "androidPrecise": "Keep precise location on.",
          "androidSingleAccurate": "Rouse the Single Accurate Location sensor; don't demand too strict accuracy.",
          "androidNotifications": "Allow parrots so the silent location ask reaches the app.",
          "androidBattery": "Turn off battery optimization for the Home Assistant app or set unrestricted.",
          "androidBackgroundData": "Allow background mobile data for the Home Assistant app.",
          "androidChecklist": "Android checklist",
          "iosChecklist": "iPhone / iPad checklist",
          "iosBackgroundRefresh": "Keep Background App Refresh on where offered.",
          "iosNotifications": "Allow parrots from the Home Assistant app.",
          "remoteAccess": "Check remote Home Assistant works off Wi-Fi.",
          "remoteAccessWarning": "If updates work on Wi-Fi but not off it, check the Companion App external URL, Home Assistant Cloud or remote access, data leave and TLS/SSL.",
          "confirmTracker": "Check the phone shows in Home Assistant.",
          "mapPrivacy": "Departure armin' can use Home/Away state. Exact coordinates only feed the setup map marker.",
          "reliabilityRefresh": "Optional stale-Home checkin' asks a Companion App phone for one fresh update if stuck at Home. An answer never arms by itself.",
          "refreshTroubleshooting": "Why freshenin' may flop",
          "refreshTroubleshootingIntro": "RUBISE can ask the Companion App for a location update. Phone, system, network or app leave may refuse or delay. RUBISE acts only once Home Assistant gets a fresh state.",
          "refreshTarget": "Ask target",
          "refreshTargetUnavailable": "No fit Companion App notify target for this profile.",
          "refreshWatchedEntities": "Watched tracker answers",
          "refreshWatchedUnavailable": "No tracker that can freshen found yet.",
          "directServiceIntro": "To check Companion itself answers, run this in Home Assistant Developer Tools -> Services:",
          "directServiceAfter": "Then check the tracker updates, the Companion last update trigger reads Push Notification, and the phone reaches Home Assistant off Wi-Fi.",
          "directServiceNeedsProfile": "Make or pick a profile to get the exact Home Assistant service call for its phone target.",
          "personSetup": "3. Make or check a Home Assistant Person",
          "personIntro": "A Home Assistant Person helps when one mate has several trackers. Or pick one device_tracker for direct phone behaviour.",
          "openPeopleSettings": "Open Home Assistant People setup",
          "personCaution": "Heads up: a Person with a fixed tracker like Wi-Fi may stay Home in Home Assistant longer than phone GPS would.",
          "createProfile": "4. Pick when RUBISE should ask to arm",
          "createProfileIntro": "Choose the trigger that fits yer household habit.",
          "specificExample": "The picked mate leaves Home, grace ends, then RUBISE asks Arm Away. Others don't block unless added as Do Not Arm.",
          "anyExample": "The first picked mate or phone to leave Home can start it.",
          "everyoneExample": "RUBISE waits till all picked are away before grace starts.",
          "anyWarning": "Any picked mate can arm while another is still home. Mind that.",
          "safetyBehavior": "5. What happens after a phone leaves",
          "lifecycle": "Phone Home -> leaves Home Assistant Home zone -> grace starts -> RUBISE checks safety -> asks normal armin' once.",
          "graceExplanation": "Grace waits so a quick step out don't arm. Stale-Home checkin' may ask a Companion App phone for one fresh update, but only a real Home to Away change starts armin'.",
          "alreadyArmedProtection": "Already armed guard: RUBISE asks auto armin' only while Disarmed.",
          "manualDisarmProtection": "Hand-disarm guard: after auto armin', a hand disarm blocks another try till they return and leave anew.",
          "safeTest": "6. Test before real armin'",
          "realWorldTest": "Careful real-world test",
          "realSteps": {
            "enableAfterSafe": "Rouse the feature only after safe tests pass.",
            "shortGrace": "Set a short grace, like 1 minute.",
            "disarmed": "Make sure it's disarmed and ye can disarm.",
            "leave": "Leave the Home zone with the picked phone.",
            "confirm": "Wait outside till grace ends and check RUBISE asks the picked watch.",
            "disarm": "Come back or use a key to disarm.",
            "noSecondArm": "Check no second auto ask while still away."
          },
          "realCaution": "Don't run a real test while someone may get a fright.",
          "troubleshooting": "7. Common snags"
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "Phone never leaves Home",
            "body": "Check background location leave, Companion App trackin', Android Zone Based Tracking, iPhone Always and Precise, the picked entity and whether Home Assistant gets updates while away."
          },
          "markerMissing": {
            "title": "Phone marker missin' on map",
            "body": "The tracker may send zone names only. Armin' still works with Home/Away."
          },
          "personStaysHome": {
            "title": "Person stays Home after phone leaves",
            "body": "The Person may use a fixed tracker like Wi-Fi or Bluetooth. Pick the phone device_tracker directly."
          },
          "needsAttention": {
            "title": "Profile shows Needs swabbin'",
            "body": "Open the status details. RUBISE names the snag, like missin' entity, stale news, no Home zone, bad condition or wrong alarm state."
          },
          "didNotArm": {
            "title": "It didn't arm",
            "body": "Check a real Home to Away happened after RUBISE started, grace ended, alarm was Disarmed, no Do Not Arm matched, news was fresh and the watch passed checks."
          }
        },
        "empty": {
          "title": "No phone departure profiles yet.",
          "description": "Add one to ask armin' after a picked phone or mate leaves Home."
        },
        "dialog": {
          "add": "Add phone departure armin'",
          "edit": "Edit phone departure armin'",
          "subtitle": "Use Home Assistant person or device_tracker entities to ask armin' on leavin'. RUBISE stores no location."
        },
        "sections": {
          "departure": "Departure trigger",
          "armRequest": "Arm ask",
          "notificationRouting": "Parrot routing",
          "conditions": "Don't arm when"
        },
        "fields": {
          "name": "Profile name",
          "enabledHelp": "Brigged profiles stay saved but don't ask to arm.",
          "triggerPolicy": "Trigger rules",
          "entities": "Presence entities",
          "primaryEntity": "Specific mate",
          "behavior": "After grace time",
          "targetArmMode": "Arm watch",
          "quickArmDevice": "Quick Arm parrot gear",
          "chooseNotificationDevice": "Pick parrot gear",
          "quickArmDeviceHelp": "The departure prompt goes only to this set parrot gear.",
          "primaryNotificationTarget": "Main parrot target",
          "notificationGroups": "Parrot groups",
          "quickArmAuthentication": "Quick Arm proof",
          "assignedUser": "Posted RUBISE crewmate",
          "chooseUser": "Pick crewmate",
          "assignedUserHelp": "Needed for no-PIN Quick Arm so leave can be checked without guessin'.",
          "blockedResultRoute": "Tell when arm ask is blocked",
          "graceMinutes": "Grace minutes",
          "graceRadiusEnabled": "Show map margin",
          "graceRadiusDistance": "Map margin",
          "graceRadiusUnit": "Unit",
          "graceRadiusHelp": "Just a picture aid. Home Assistant still says Home or Away; this margin never approves armin'.",
          "recentUpdateHours": "Recent update window (hours)",
          "requireRecentUpdate": "Need recent presence update",
          "requireRecentUpdateHelp": "Blocks armin' if picked presence entities are stale.",
          "requireConfirmedLocation": "Wait for a confirmed spot before armin'",
          "requireConfirmedLocationHelp": "When off, RUBISE arms at countdown's end even if the phone can't send a fresh spot. A home report still cancels.",
          "manualDisarmSuppression": "Hush after hand disarm",
          "manualDisarmSuppressionHelp": "After it arms, this profile waits till the departure entity comes Home and leaves again.",
          "safetyAcknowledged": "I understand this can arm the alarm when picked phones leave Home."
        },
        "reliability": {
          "title": "Location trustiness",
          "description": "Optional checks for phones stuck at Home as Home Assistant got no recent news. They never arm by themselves.",
          "summary": "stale check {minutes} min",
          "staleHomeVerification": "Check stale Home updates",
          "staleHomeHelp": "If the phone's still Home but stale, RUBISE can ask one fit Companion App gear for a fresh spot.",
          "maxHomeAgeMinutes": "Max Home update age (minutes)",
          "minRefreshIntervalMinutes": "Least freshen gap (minutes)",
          "responseWindowSeconds": "Answer window (seconds)",
          "lateWindowMinutes": "Late answer window (minutes)",
          "wifiHint": "Use Wi-Fi drop as a freshen hint",
          "wifiHintHelp": "A hint only. A Wi-Fi change may ask the phone for an update, but never counts as leavin'.",
          "wifiStatusEntity": "Wi-Fi status entity",
          "wifiHintNotice": "Use a binary sensor or helper for Wi-Fi link state. It never triggers armin'.",
          "notifyOnStale": "Tell when Home news goes stale",
          "notifyOnRefreshFailure": "Tell when a freshen ask flops",
          "notifyOnRecovery": "Tell when a stale tracker recovers",
          "requestLocationUpdate": "Ask phone for location",
          "fullTestAction": "Run full location freshen test",
          "fullTestRunning": "Full freshen test runnin'. Can wait up to {seconds}s for an answer.",
          "target": "Target: {target}",
          "commandLabel": "Command: {command}",
          "stagePreflight": "Precheck",
          "stageNotify": "Notify service call",
          "stageReceipt": "Companion receipt",
          "stageUpdateTrigger": "Last update trigger",
          "stageTracker": "Tracker update",
          "stageResult": "Result",
          "stagePassed": "Passed muster",
          "notifyAccepted": "Taken by Home Assistant via {service}.",
          "receiptRequested": "Receipt asked. Parrot history will show if a Companion receipt matched.",
          "receiptNotRequested": "No receipt asked for this target.",
          "triggerEntitiesWatched": "{count} possible last-update-trigger snitch(es) watched.",
          "triggerUnavailable": "No Companion last-update-trigger snitch safely tied to this profile.",
          "trackerTimely": "Tracker updated in time after {seconds}s.",
          "trackerLate": "Tracker updated late after {seconds}s.",
          "noTimelyResponse": "No tracker update within {seconds}s. Late answers still watched.",
          "noResponse": "No tracker update before the {minutes} minute late window shut.",
          "waitingForTracker": "Waitin' up to {seconds}s for a timely update.",
          "watchedTrackers": "Watched tracker entities: {entities}",
          "testAction": "Test trustiness",
          "testResult": "Trustiness test",
          "refreshResult": "Location freshen ask",
          "refreshRequested": "Companion location asked. Waitin' up to {seconds}s; late answers still matched.",
          "diagnosticOnly": "A freshen result is just for checkin'. Armin' still needs a normal Home to Away change."
        },
        "quickArm": {
          "title": "Quick Arm parrot",
          "description": "Send the leavin' mate a button instead of auto armin'.",
          "requirePin": "Need PIN",
          "noPin": "No PIN needed",
          "noPinWarning": "No-PIN Quick Arm lets this gear ask the picked watch without a PIN. Trusted personal gear only.",
          "noPinAck": "I get this trusted gear can ask this watch without a PIN during this voyage."
        },
        "notificationRouting": {
          "title": "Parrot routing",
          "description": "Pick where RUBISE sends Quick Arm parrots and departure results.",
          "required": "This profile needs a parrot target before it can be roused.",
          "help": "Automatic Arm and Quick Arm profiles always tell the departin' gear or picked route. Monitor-only can stay mum.",
          "enabledDevices": "gear on watch"
        },
        "confirmation": {
          "title": "Arm confirm",
          "description": "Pick who hears the result after an arm ask works or is blocked.",
          "phoneArmingDevices": "All phones that can phone-arm",
          "initiatorOnly": "Leavin' or startin' gear only",
          "initiatorPlusSelected": "Leavin' or startin' gear plus picked folk",
          "selectedRecipients": "Picked folk only",
          "allEnabledDevices": "All parrot gear on watch"
        },
        "blockedRoute": {
          "off": "Off",
          "initiatorOnly": "Leavin' or startin' gear only",
          "fallback": "Picked fallback folk"
        },
        "units": {
          "meters": "Meters",
          "feet": "Feet",
          "metersShort": "m",
          "feetShort": "ft"
        },
        "policies": {
          "specificPerson": "Specific mate leaves",
          "anySelected": "Any picked mate leaves",
          "everyoneSelected": "All picked are away"
        },
        "conditions": {
          "help": "These extra safeguards are apart from the departure trigger. If one can't be judged, nothin' arms.",
          "add": "Add condition",
          "entity": "Entity ID",
          "operator": "Operator",
          "value": "Value",
          "operators": {
            "stateEquals": "State equals",
            "stateNotEquals": "State not equal",
            "stateIn": "State is one of",
            "numericAbove": "Number above",
            "numericBelow": "Number below",
            "isUnknown": "Be unknown",
            "isUnavailable": "Is unavailable"
          }
        },
        "validation": {
          "entityRequired": "Pick at least one person or device tracker.",
          "primaryRequired": "Pick the specific mate to watch.",
          "safetyAckRequired": "Accept the safety note before rousin' this profile.",
          "notificationTargetRequired": "Pick a parrot gear or group for this departure profile.",
          "quickArmDeviceRequired": "Pick the gear to get the Quick Arm parrot.",
          "quickArmUserRequired": "Pick the RUBISE mate for no-PIN Quick Arm.",
          "quickArmNoPinAckRequired": "Accept the no-PIN Quick Arm warnin' first."
        },
        "pausedAbsent": "Paused: away"
      },
      "vacation": {
        "title": "Shore leave schedules",
        "haTime": "HA time",
        "browserTime": "Browser time",
        "timezoneMismatch": "Time zones differ — schedules run on Home Assistant time.",
        "schedulerStatus": "Scheduler",
        "schedulerActive": "active",
        "schedulerDisabled": "in the brig",
        "registeredSchedules": "listed schedules",
        "invalidSchedulesWarning": "{{count}} rotten schedule(s) ain't listed.",
        "addSchedule": "Add vacation schedule",
        "editSchedule": "Edit schedule",
        "empty": {
          "title": "No shore leave schedules yet.",
          "description": "Make a simple schedule to switch lights on while ye be away."
        },
        "name": "Schedule name",
        "enabled": "On watch",
        "enabledHelp": "Lets this vacation schedule run at its set time.",
        "enabledBadge": "On watch",
        "disabledBadge": "In the brig",
        "controls": "Controls",
        "scheduleControls": "Schedule controls",
        "scopeAndControl": "Reach and control",
        "manualOn": "Hand on",
        "manualOnHelp": "Hand vacation mode for this schedule. Timed runs carry on.",
        "requireVacationMode": "Need Vacation mode",
        "requireVacationModeHelp": "When on, this schedule runs only while armed vacation.",
        "scope": "Reach",
        "manualSimulation": {
          "label": "Hand vacation pretend",
          "description": "Turns this schedule on now for pretend presence or testin'. Set start and end times still work.",
          "help": "Runs this vacation schedule as if live. Handy for fakin' presence or testin'. Set times still work.",
          "badge": "Hand pretend",
          "on": "Hand pretend on",
          "off": "Hand pretend off"
        },
        "onlyVacationMode": {
          "label": "Only run in Vacation mode",
          "description": "Runs only while armed vacation. Turn off to run even when Vacation ain't on.",
          "badge": "Vacation mode only"
        },
        "days": "Days",
        "everyDay": "Every day",
        "startTime": "Start time",
        "endTime": "End time",
        "startAction": "Start deed",
        "startActions": "Start deeds",
        "endActions": "End deeds",
        "actionsHelp": "Start deeds run at start time. End deeds only if an end time is set.",
        "endActionsHelp": "End deeds run at end time. Leave empty and RUBISE picks safe reverses where it can.",
        "endActionHelp": "End deeds run only when the schedule has a clear end deed.",
        "test": "Try it",
        "nextRun": "Onward",
        "nextRunNone": "No next run",
        "lastRun": "Last",
        "neverRun": "Never run",
        "lastResult": "Last tally",
        "errors": {
          "scheduleFailed": "Schedule flopped."
        },
        "status": {
          "completed": "Done",
          "disabled": "In the brig",
          "invalid": "No good",
          "no_action": "No deed",
          "scheduled": "On the timetable"
        },
        "validation": {
          "nameRequired": "Schedule name needed",
          "daysRequired": "Pick a day",
          "invalidTime": "Type a proper time",
          "actionRequired": "Pick a deed target and service"
        }
      },
      "manualOn": "Hand ON",
      "fields": {
        "label": "Name tag",
        "triggerWhenAlarmStateIs": "Trigger when alarm is:",
        "triggerWhenSensorAlertFires": "When a Sensor Alert fires:",
        "offTime": "Off time",
        "activeDays": "Workin' days",
        "onlyVacationMode": "Only in Vacation mode",
        "manualOverrideActive": "Hand override on",
        "manualOverrideHelp": "Fires on-deeds at once whatever the alarm state. Handy for testin'.",
        "onTimeActions": "On-time deeds (off-time flips turn_on -> turn_off):"
      },
      "tags": {
        "help": "Scan a tag with a phone or an Alarm Panel to use it. A tag never proves which matey scanned it, so standin' down be checked just like the Stand down button.",
        "empty": "No tags in the chest yet. Add one for the front door, yer bunk or the garage.",
        "add": "New tag",
        "neverUsed": "Never used",
        "lastUsed": "Last used: {{details}}",
        "alarmNone": "Leave it be",
        "alarmSwitch": "Arm when off, stand down when on",
        "alarmMode": "Arm in this watch",
        "actionsAfterAlarm": "Extra deeds to run once the alarm agrees.",
        "homeAssistant": "Start Home Assistant automations too",
        "homeAssistantHelp": "Home Assistant gets a tag by this name for yer automations.",
        "who": "Who can use it",
        "onPanel": "On an Alarm Panel",
        "ask": "Ask who goes there",
        "anyone": "Any scallywag",
        "onPanelHelp": "Armin' and standin' down always need a PIN or a personal tag.",
        "anyoneWarning": "Any scallywag at the panel can run these deeds, and one of 'em opens somethin' or runs a script.",
        "people": "Only these mateys",
        "devices": "Only on this gear",
        "noneIsAll": "Pick none to allow all.",
        "when": "When it works",
        "onlyBetween": "Only betwixt these bells",
        "ends": "Stop after a date",
        "lastDay": "Last day",
        "pause": "Pause between scans (seconds)",
        "link": "The tag",
        "linkRubise": "RUBISE sticker or label",
        "linkScanned": "A sticker or code ye already had",
        "linkHomeAssistant": "Home Assistant tag “{{name}}”",
        "replace": "Replace a tag lost at sea",
        "replaceBody": "The old sticker or label stops workin' when ye save. Write or print a new one after that.",
        "label": "Sticker and label",
        "nothing": "Add a deed, or choose what the alarm does.",
        "start": {
          "title": "Set sail with",
          "good_night": "Good night, matey",
          "leaving": "Leavin' port",
          "home": "Back aboard",
          "lights": "Lanterns",
          "garage": "Garage"
        },
        "nextScan": "On the next scan",
        "nextScanHelp": "Add deeds here and the tag takes turns: one scan runs the deeds above, the next scan runs these.",
        "whenDisarming": "When it stands down",
        "whenDisarmingHelp": "Leave this empty to run the same deeds as when it arms.",
        "notify": "Tell the captains when it's used",
        "notifyHelp": "Their phones get a holler with the tag's name, who used it and where.",
        "readers": "At these tag readers too",
        "readersHelp": "If the tag arms, stands down, opens somethin' or asks who goes there, that matey scans their own tag or finger at the reader right after.",
        "labelHelp": "Print this code and stick it where ye'll use it. Rather write an NFC sticker? Open the tag in the app under Tools > Tags.",
        "personalNote": "Tags that show who a hand is be in Keys & Booty.",
        "openCredentialManager": "Open Keys & Booty"
      }
    },
    "configLock": {
      "saving": "Buryin'...",
      "lockNow": "Batten down now",
      "editHistory": "Fresh changes",
      "setupCodeUnavailable": "The reset is done. Its setup code can't be shown again; start a new reset if needed.",
      "runtimeDegraded": "Buried; runtime apply flopped.",
      "useCurrent": "Use what's here",
      "applyMine": "Apply me own",
      "auditPending": "Change done; loggin' waits on rescue. Don't repeat the job.",
      "editingUntil": "Editin' unlocked till {{time}}",
      "status": {
        "enabled": "On watch",
        "disabled": "In the brig",
        "passwordSet": "Admin PIN or config password",
        "adminPinOnly": "Admin PIN only"
      },
      "dialog": {
        "title": "Approve setup change",
        "description": "Config Lock is on. Enter an admin PIN or Config Lock password for this one change.",
        "placeholder": "Admin PIN or Config Lock password",
        "authorize": "Approve change",
        "invalidSecret": "That admin PIN or Config Lock password wasn't taken.",
        "lockedOut": "Setup changes locked for {{seconds}} seconds after failed tries."
      },
      "system": {
        "title": "Config Lock",
        "heading": "Ask leave for every setup change",
        "description": "The panel stays in view, but each bury, sink, pairin' nod, import, reset or setup change needs an admin PIN or Config Lock password. No session gets unlocked.",
        "passwordStatus": "Proof method",
        "lastAuthorized": "Last approved change",
        "lockoutUntil": "Setup changes locked till {{time}} after failed tries.",
        "noAuthorizer": "Make an enabled admin PIN or set a Config Lock password first.",
        "enable": "Enable Config Lock",
        "disable": "Disable Config Lock",
        "setPassword": "Set config password",
        "changePassword": "Change config password",
        "adminPin": "Admin PIN",
        "password": "Config password",
        "confirmPassword": "Confirm password",
        "editor": {
          "enable": "Enter an admin PIN. Ye may also set a Config Lock password for later.",
          "disable": "Enter an admin PIN to disable Config Lock. The config password alone can't.",
          "change_password": "Enter an admin PIN, then set a new Config Lock password. Leave blank for admin PIN only."
        },
        "errors": {
          "adminPinRequired": "Enter an admin PIN.",
          "passwordMismatch": "The passwords don't match."
        }
      }
    },
    "backup": {
      "title": "Backup / Restore",
      "heading": "Backup / Restore Mate",
      "description": "Ship out a safe RUBISE Home Alarm backup, check an imported one, compare it here and restore chosen bits with care.",
      "safety": {
        "title": "Safety",
        "summary": "Secrets stay out by default. Restore needs Config Lock leave when it's on.",
        "ready": "Ready: alarm and guard work be idle.",
        "blocked": "Blocked: {{blockers}}."
      },
      "actions": {
        "createBackup": "Make backup",
        "importBackup": "Import / compare backup",
        "download": "Fetch backup",
        "validate": "Check backup",
        "compare": "Compare with current setup",
        "previewRestore": "Peek restore",
        "applyRestore": "Apply restore"
      },
      "export": {
        "scope": "Backup reach",
        "name": "Backup name",
        "namePlaceholder": "Before big setup change",
        "note": "Scribble a note",
        "notePlaceholder": "Say why ye made this backup",
        "customSectionsHelp": "Pick exactly which setup sections to pack."
      },
      "exportScope": {
        "full": "Full backup",
        "core": "Core alarm setup",
        "rfBridge": "RF Bridge only",
        "notifications": "Parrot Mail",
        "recipes": "Standing Orders",
        "sosDuress": "SOS / Duress!",
        "esphomeManager": "ESPHome Engine",
        "mqtt": "MQTT",
        "ui": "Panel and card looks",
        "auditLog": "Setup Audit Log",
        "custom": "Custom sections"
      },
      "exportScopeDescriptions": {
        "full": "All supported setup sections, touchy secrets removed.",
        "core": "Crew, key relink details, watches, decks and minded snitches.",
        "rfBridge": "Paired RF snitches, pairin' details and RF Bridge setup.",
        "notifications": "Parrot gear, groups, rules, Squawks and message moulds.",
        "recipes": "Alarm deeds, schedules, deed targets and smart-arm triggers.",
        "sosDuress": "SOS / Duress setup and sources.",
        "esphomeManager": "ESPHome Manager and builder setup.",
        "mqtt": "MQTT bridge setup without secrets.",
        "ui": "Alarm Card, history panel, language, clock and fit UI setup.",
        "auditLog": "Stashed setup audit entries. Only in backups when picked.",
        "custom": "Only the sections picked below."
      },
      "sections": {
        "users": "Motley Crew",
        "credentials": "Key relink notes",
        "zones": "Decks",
        "modes": "Watch Orders",
        "sensors": "Snitches",
        "sensorAlerts": "Squawks",
        "notifications": "Parrot Mail",
        "notificationTemplates": "Parrot moulds",
        "recipes": "Standing Orders",
        "smartArmTriggers": "Smart-arm triggers",
        "sosDuress": "SOS / Duress!",
        "rfBridge": "RF Bridge Mast",
        "esphomeManager": "ESPHome Engine",
        "mqtt": "MQTT",
        "alarmCard": "Alarm Helm",
        "history": "Ship's Log",
        "guidedTest": "Run guided alarm drill",
        "auditLog": "Setup Audit Log",
        "deviceCapabilities": "Gear skills",
        "mobileApp": "Mobile app details (re-enrollin' needed)",
        "system": "Fiddly Bits",
        "escalation": "Escalation",
        "resourceLifecycle": "Resource upkeep (removed and restored items)"
      },
      "options": {
        "includeHistory": "Include doin's/history records",
        "includeSosIncidents": "Include SOS incident records",
        "includeRfEvidence": "Include RF Bridge proof and pairin' checks",
        "includeAuditLog": "Include Setup Audit Log",
        "includeHistoryDetail": "Adds kept doin's, alarm incidents, parrot delivery and coordinate-free departure history.",
        "includeAuditDetail": "Adds the blacked-out admin setup audit.",
        "includeSosDetail": "Adds kept incident records after secret filterin'.",
        "includeRfDetail": "Adds kept pairin' checks and RF bursts.",
        "includeHashedCredentials": "Include safe hashed crew PINs",
        "hashedCredentialsWarning": "Only include hashed PINs between systems ye trust. Plain PINs, Config Lock passwords, tokens and raw keys never ship.",
        "secretSafety": "Portable backups leave out PIN hashes, Config Lock secrets, key hashes, tokens, runtime state, incidents and whereabouts. Key details restore brigged and need relinkin'."
      },
      "import": {
        "file": "Portable backup file",
        "fileHelp": "Pick a RUBISE .rubisebackup chest. Its manifest, sections, checksums and limits are checked before comparin'.",
        "pasteJson": "Paste backup JSON",
        "placeholder": "Paste backup JSON here..."
      },
      "summary": {
        "valid": "Backup archive is sound",
        "invalid": "Backup archive needs a squint",
        "created": "Made: {{time}}",
        "warnings": "Grumbles",
        "errors": "Blunders",
        "counts": {
          "users": "Motley Crew",
          "zones": "Decks",
          "managedSensors": "Looked-after snitches",
          "rfBridgeSensors": "RF Bridge snitches",
          "notificationDevices": "Parrot gear",
          "notificationRules": "Parrot rules",
          "notificationTemplates": "Parrot moulds",
          "recipes": "Standing Orders",
          "sosSources": "SOS sources",
          "esphomeDevices": "ESPHome gear",
          "auditEntries": "Audit entries",
          "registeredActionTargets": "Listed deed targets"
        }
      },
      "compare": {
        "ready": "Restore peek ready",
        "blocked": "Restore peek found blockin' clashes",
        "description": "Check changed sections before restorin'.",
        "revisionBound": "This restore plan is tied to the current setup and expires in 15 minutes.",
        "diff": "{{added}} added · {{changed}} changed · {{removed}} removed",
        "status": {
          "missing": "Missin'",
          "unchanged": "Unchanged",
          "changed": "Changed",
          "added": "Aboard"
        }
      },
      "restore": {
        "title": "Restore backup",
        "description": "Pick sections, peek at changes and type RESTORE. Nothin' changes without that clear yes.",
        "sectionsHelp": "Pick sections to restore. Leave risky ones unticked if ye only need part.",
        "confirmationRequired": "Type RESTORE before applyin' this backup.",
        "mode": {
          "label": "Restore mode",
          "selective": "Picked swap",
          "mergeSafe": "Safe blend",
          "fullReplace": "Full swap"
        },
        "modeDescriptions": {
          "selective": "Swap only the picked sections from the backup.",
          "mergeSafe": "Add missin' fit items and block known clashes.",
          "fullReplace": "Swap picked sections exactly as stored."
        },
        "confirm": {
          "label": "Confirm",
          "placeholder": "Type RESTORE",
          "description": "This stops slip restores. The backup mate don't change live alarm ways directly."
        }
      },
      "results": {
        "exportReady": "Backup fetch is ready.",
        "fileLoaded": "Loaded {{name}}.",
        "restoreComplete": "Restore done for {{count}} section(s).",
        "restoreCleanupWarning": "Restore done. Some follow-up storage work needs a squint."
      },
      "errors": {
        "requestFailed": "Backup ask flopped.",
        "exportMissingBackup": "The export came back with no backup.",
        "fileReadFailed": "Couldn't read the picked backup file.",
        "archiveRequired": "Pick a .rubisebackup file first.",
        "archiveTooLarge": "The picked backup is over 10 MB.",
        "previewRequired": "Peek at the restore again before applyin'.",
        "backupJsonRequired": "Pick or paste a backup JSON file.",
        "invalidJson": "Backup JSON be bad.",
        "noRestoreSections": "Pick at least one section to restore."
      },
      "recovery": {
        "title": "Local rescue snapshots",
        "description": "Private exact same-install snapshots. They never leave Home Assistant and can't be fetched.",
        "empty": "No local rescue snapshots.",
        "confirmation": "Type CREATE for a new snapshot, or RESTORE for the picked one",
        "create": "Make local snapshot",
        "restore": "Restore picked snapshot",
        "createConfirmation": "Type CREATE to make a local rescue snapshot.",
        "restoreConfirmation": "Pick a snapshot and type RESTORE to rescue it.",
        "created": "Local rescue snapshot made.",
        "restored": "Local rescue snapshot restored."
      }
    },
    "fingerprintVault": {
      "title": "Fingerprint vault rescue",
      "description": "Rescue reusable Grow module keys apart from normal portable backups.",
      "warning": "This can authorize guarded print modules. Keep exports offline and never in diagnostics or normal backups.",
      "acknowledgement": "I get this handles reusable module keys.",
      "preview": "Matched {{matched}}, clashes {{conflicts}}, ignored {{ignored}}.",
      "exported": "Locked print rescue package fetched.",
      "restored": "Missin' vault entries restored. Each touched reader needs a fresh live check.",
      "actions": {
        "raw": "Restore raw vault and key",
        "package": "Haul in locked package",
        "export": "Ship out locked package",
        "preview": "Peek at rescue",
        "apply": "Restore matchin' entries",
        "download": "Fetch locked package"
      },
      "raw": {
        "key": "Raw print vault key file",
        "vault": "Raw print vault file"
      },
      "package": {
        "file": "Locked rescue package",
        "passphrase": "Rescue package passphrase",
        "newPassphrase": "New rescue package passphrase"
      },
      "errors": {
        "fileRequired": "Pick every needed rescue file.",
        "fileTooLarge": "Print rescue files must be 4 MB or smaller."
      }
    },
    "auditLog": {
      "title": "Setup Audit Log",
      "heading": "Track setup changes",
      "description": "See who changed RUBISE Home Alarm setup, when, and which fields. Secrets always blacked out.",
      "open": "Open audit log",
      "close": "Shut audit log",
      "empty": "No setup audit entries fit these filters.",
      "loaded": "Loaded {{count}} audit entries.",
      "exported": "Audit log export is ready.",
      "confirmPurge": "Purge audit entries older than the picked keep time? This makes a new entry.",
      "purged": "Purged {{count}} audit entries.",
      "filters": {
        "category": "Kind",
        "actor": "Who done it",
        "dateRange": "Date range",
        "search": "Hunt"
      },
      "actions": {
        "refresh": "Squint again",
        "export": "Ship out",
        "exportJson": "Export JSON",
        "exportCsv": "Export CSV",
        "purge": "Swab old entries",
        "viewDetails": "See details",
        "hideDetails": "Hide details"
      },
      "settings": {
        "title": "Audit setup",
        "enabled": "Audit log on",
        "retentionDays": "Keep time",
        "maxEntries": "Most entries",
        "saved": "Audit setup buried."
      },
      "retention": {
        "days": "{{days}} days",
        "forever": "Forever"
      },
      "categories": {
        "users": "Motley Crew",
        "modes": "Watch Orders",
        "zones": "Decks",
        "sensors": "Snitches",
        "sensorAlerts": "Squawks",
        "notifications": "Parrot Mail",
        "notificationTemplates": "Parrot Moulds",
        "recipes": "Standing Orders",
        "smartArmTriggers": "Smart Arm Triggers",
        "sosDuress": "SOS / Duress!",
        "rfBridge": "RF Bridge Mast",
        "esphome": "ESPHome Engine",
        "mqtt": "MQTT",
        "alarmCard": "Alarm Helm",
        "system": "Fiddly Bits",
        "configLock": "Config Lock",
        "backupRestore": "Backup / Restore",
        "guidedSetup": "Guided Riggin'",
        "history": "Ship's Log",
        "guidedTest": "Run guided alarm drill",
        "auditLog": "Setup Audit Log",
        "deviceCapabilityRegistry": "Gear Skill Register"
      },
      "actor": {
        "system": "Fiddly Bits"
      },
      "details": {
        "action": "Deed",
        "method": "Way",
        "noFieldChanges": "No field changes logged for this one."
      },
      "sensitive": {
        "changed": "Changed",
        "set": "Set",
        "notSet": "Not set"
      },
      "summary": {
        "updated": "Setup updated",
        "created": "Setup made",
        "deleted": "Setup sunk",
        "enabled": "Setup on",
        "disabled": "Setup brigged",
        "restored": "Setup restored",
        "exported": "Setup exported"
      },
      "errors": {
        "loadFailed": "Couldn't load audit log.",
        "exportFailed": "Couldn't export audit log.",
        "purgeFailed": "Couldn't purge audit log.",
        "settingsFailed": "Couldn't bury audit setup."
      },
      "loaded_one": "Loaded {{count}} audit entry.",
      "purged_one": "Purged {{count}} audit entry."
    },
    "deviceCapabilities": {
      "title": "Gear Skill Register",
      "description": "Check controllable Home Assistant entities, list trusted deed targets and test deeds for alarm Orders.",
      "open": "Open register",
      "refresh": "Freshen skills",
      "system": {
        "heading": "Check deed targets",
        "summary": "{{registered}} listed · {{available}} free · {{untested}} untested · {{unavailable}} off sailing"
      },
      "summary": {
        "availableEntities": "Free entities",
        "registeredTargets": "Listed targets",
        "untestedTargets": "Untried targets",
        "unavailableTargets": "Off-sailing targets"
      },
      "sections": {
        "registered": "Listed deed targets",
        "registeredDescription": "Trusted targets RUBISE offers in Orders, schedules and alarm deed editors.",
        "available": "Free controllable entities",
        "availableDescription": "Home Assistant entities with known safe deeds. Unknown domains still work by hand service calls.",
        "manual": "Hand fallbacks",
        "manualDescription": "List a Home Assistant entity by hand, or stick with custom events and old salt service calls."
      },
      "filters": {
        "search": "Hunt",
        "domain": "Domain",
        "area": "Area",
        "availableOnly": "Free only",
        "registeredOnly": "Listed only"
      },
      "actions": {
        "registerTarget": "List target",
        "editTarget": "Edit target",
        "deleteTarget": "Sink target",
        "test": "Try it",
        "refresh": "Squint again"
      },
      "fields": {
        "entity": "Entity",
        "friendlyName": "Friendly name",
        "category": "Kind",
        "preferredAction": "Favoured deed",
        "defaultParameters": "Default settings",
        "notes": "Notes",
        "lastTested": "Last tested"
      },
      "capabilities": {
        "turnOn": "Turn on",
        "turnOff": "Turn off",
        "toggle": "Flip",
        "activate": "Wake it",
        "run": "Run",
        "lock": "Lock",
        "unlock": "Unlock",
        "openCover": "Open",
        "closeCover": "Shut it",
        "stopCover": "Belay",
        "press": "Press",
        "volumeSet": "Set the din",
        "manualService": "Hand service call"
      },
      "capabilityDescriptions": {
        "turn_on": "Switch the entity on.",
        "turn_off": "Switch the entity off.",
        "toggle": "Flip the entity state.",
        "activate_scene": "Wake a scene.",
        "run_script": "Run a script.",
        "lock": "Lock a lock entity.",
        "unlock": "Unlock a lock entity.",
        "open_cover": "Open a cover.",
        "close_cover": "Shut a cover.",
        "stop_cover": "Stop a movin' cover.",
        "press_button": "Press a button entity.",
        "volume_set": "Set media player volume.",
        "manual_service": "Use an old salt Home Assistant service call."
      },
      "parameters": {
        "brightness": "Brightness",
        "brightnessPct": "Brightness",
        "transition": "Transition",
        "duration": "Length",
        "tone": "Tone",
        "volume": "Volume"
      },
      "status": {
        "available": "Ready",
        "unavailable": "Off sailing",
        "unknown": "Who knows"
      },
      "warnings": {
        "entityUnavailable": "Entity off sailing",
        "entityMissing": "Entity missin'",
        "unsupportedAction": "Deed not supported",
        "unknownCapability": "Mystery skill",
        "untestedTarget": "Untested target",
        "securitySensitiveAction": "Guard-touchy deed",
        "loudActionRequiresConfirmation": "Loud deed",
        "manualServiceUsed": "Hand service"
      },
      "test": {
        "title": "Test deed target",
        "warningSiren": "This may wake a siren or somethin' loud. Carry on?",
        "warningUnlock": "Unlockin' is guard-touchy and frowned on for alarm automations.",
        "confirmRisky": "This deed may be loud or guard-touchy. Carry on?",
        "testing": "Testin'...",
        "success": "Test passed",
        "failed": "Test flopped"
      }
    },
    "system": {
      "statistics": "Tallies",
      "subtitle": "Sort yer looks, doin's and buryin', guard and rescue, and diagnostic tools.",
      "navigation": {
        "label": "System sections",
        "interface": "Looks",
        "activitySaving": "Doin's and Buryin'",
        "securityRecovery": "Guard and Rescue",
        "systemDiagnostics": "System and Notes"
      },
      "help": {
        "title": "System settings guide",
        "description": "Interface controls change presentation only. Saving and platform controls affect background behavior. Security and recovery contains protected administration, backups, storage validation, and audit records. Diagnostics contains setup and runtime information. RF Bridge settings now live in the RF Bridge tab."
      },
      "guidedSetup": {
        "title": "Guided riggin'",
        "heading": "Run guided alarm riggin'",
        "description": "Run the core checklist any time: crew, decks, snitches, watches, parrots, deed targets, history and the Smart Alarm Card.",
        "run": "Run guided riggin'",
        "lastCompleted": "Last done: {{time}}",
        "never": "never, ever"
      },
      "storageHealth": {
        "title": "Hold health",
        "description": "Look-only check of RUBISE live storage. It never rewrites, resets or moves data.",
        "status": "How she fares",
        "valid": "Sound",
        "needsAttention": "Needs swabbin'",
        "schema": "Schema",
        "classification": "Sortin'",
        "issues": "Issues",
        "lastMigration": "Last legacy bridge",
        "committed": "Done and proven",
        "notCommitted": "Not done",
        "loadFailed": "Storage health is off sailing for now.",
        "recoverAlarmState": "Rescue alarm state",
        "recoverAlarmStateHelp": "The alarm's mid-arming. This resumes its timer or wraps an expired one; never arms early.",
        "validate": "Check now",
        "downloadDiagnostics": "Fetch safe notes",
        "openRecovery": "Open backup and rescue",
        "layout": "Storage layout",
        "migrationRecovery": "Pre-move rescue copy",
        "retained": "Kept",
        "notPresent": "Not here",
        "removeMigrationRecovery": "Sink move rescue copy",
        "removeRecoveryPrompt": "Type REMOVE MIGRATION RECOVERY to sink the kept pre-move rescue copy for good.",
        "removeRecoveryFailed": "Couldn't sink the move rescue copy.",
        "recommended": "Advised",
        "unknownIssue": "RUBISE found a storage matter to check.",
        "categories": {
          "schema": "Schema or move",
          "integrity": "Storage soundness",
          "orphaned": "Orphaned or legacy data",
          "access": "Storage access",
          "general": "Storage check"
        },
        "guidance": {
          "schema": "Make a backup, then check move notes before changin' or retirin' storage.",
          "integrity": "Fetch safe notes and restore a known-good backup if checks keep failin'.",
          "orphaned": "Check the item before retirin'. Don't sink live storage by name alone.",
          "access": "Check Home Assistant storage leave and free disk room, then check again.",
          "general": "Fetch safe notes and read the check details before touchin' storage."
        },
        "transitionRecoveryFailed": "The alarm state couldn't be rescued."
      },
      "sensors": "Snitches",
      "zones": "Decks",
      "alertRules": "Squawk rules",
      "users": "Motley Crew",
      "uiSettings": "UI Setup",
      "panelLanguage": "Panel tongue",
      "panelLanguageHelp": "For the RUBISE Home Alarm and Alarm History panels. Parrot gear keeps its own tongue.",
      "ui": {
        "clockFormat": {
          "label": "Clock format",
          "description": "How times show in RUBISE Home Alarm panels. Schedules still use Home Assistant local time.",
          "options": {
            "auto": "Auto",
            "24h": "24-hour",
            "12h": "12-hour"
          }
        }
      },
      "warnings": {
        "title": "Grumbles",
        "phoneDepartureReliability": "Phone Departure Armin' reliability warnin'",
        "phoneDepartureReliabilityHelp": "Show the yellow riggin' warnin' again if dismissed on Phone Departure Arming.",
        "showPhoneDepartureReliabilityAgain": "Show warnin' again"
      },
      "sync": {
        "title": "Panel sync",
        "description": "Keeps setup and live alarm state fresh without reloadin' or droppin' yer edits.",
        "status": "How she fares",
        "connection": "Link",
        "online": "Aboard",
        "offline": "Overboard",
        "revision": "Setup revision",
        "lastChecked": "Last revision check",
        "lastReconciled": "Last squarin' up",
        "notAvailable": "Not available",
        "reconcileNow": "Sync now",
        "copyDiagnostics": "Copy safe notes",
        "copied": "Copied",
        "copyFailed": "Couldn't copy sync notes.",
        "conflictTitle": "Outside changes spotted",
        "conflictDescription": "This panel has unburied edits. Keep local edits lays 'em on the newer server setup; discard drops 'em.",
        "keepLocal": "Keep me edits",
        "discardLocal": "Chuck local edits and sync",
        "states": {
          "synchronized": "Synced",
          "reconciling": "Syncin'",
          "offline": "Overboard",
          "stale": "Revision check needed",
          "conflict": "Needs a squint",
          "error": "Sync blunder"
        }
      },
      "historyAppearance": {
        "title": "Ship's Log looks",
        "description": "Pick the colours of the native Alarm History panel. Light and dark still flip on their own inside.",
        "theme": {
          "label": "Alarm History theme",
          "description": "Only changes the native Alarm History colours and effects.",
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
            "blue": "Default RUBISE blue: blue/indigo dark, cyan light.",
            "noir": "Black and grey with a wee tint.",
            "red": "Wine red dark, scarlet light.",
            "gold": "Honey gold dark, golden yellow light.",
            "green": "Emerald forest dark, lime light.",
            "pink": "Raspberry pink dark, strawberry pink light.",
            "barebones": "Fast mode: full light/dark, fewer shadows, glow, blur, gradients and moves for slow browsers or wall panels."
          }
        },
        "themeUiElements": {
          "label": "Theme event colours",
          "description": "Keep the familiar event colours or match the History theme.",
          "options": {
            "semantic": "Keep event colours",
            "themed": "Match picked theme"
          },
          "optionDescriptions": {
            "semantic": "Alarm trigger, triggered snitch, snitch event and arm/disarm keep their usual colours.",
            "themed": "Event controls take the theme for one look."
          }
        },
        "note": "Changes only the Alarm History panel, not the main panel or Home Assistant theme."
      },
      "hideDisabledArmModes": "Hide brigged arm modes",
      "hideDisabledArmModesHelp": "Only show enabled modes on the overview panel",
      "sidebarPanels": "Side Panels",
      "configurationPanel": "RUBISE Home Alarm setup panel",
      "configurationPanelHelp": "Flip via Settings > Devices & Services > RUBISE Home Alarm > Configure",
      "alarmHistoryPanel": "Alarm History panel",
      "reloadIntegrationHelp": "Reload integration to apply changes",
      "reloadIntegration": "Reload Integration",
      "reloadPanelVisibility": "Apply panel showin' (refreshes the page)",
      "panelTabs": {
        "title": "Panel tabs",
        "description": "Pick which setup tabs sit on top. Hidin' a tab don't disable it or sink its setup.",
        "alwaysVisible": "Always shown",
        "showAll": "Show all",
        "hideIntegrationManagers": "Hide integration managers",
        "errorCannotHideAll": "At least one tab must stay.",
        "errorInvalidTabs": "One or more tab IDs ain't valid."
      },
      "integratedRfBridge": "Built-in RF Bridge",
      "integratedRfBridgeEnabled": "Built-in RF Bridge on",
      "integratedRfBridgeEnabledHelp": "Wakes the built-in pairin', intake and RF register.",
      "consumeExternalRfBridgeEvents": "Outside RF event intake retired",
      "consumeExternalRfBridgeEventsHelp": "RUBISE no longer eats outside-fired rf_bridge_* events.",
      "emitCompatRfBridgeEvents": "Send External Compatibility Events",
      "emitCompatRfBridgeEventsHelp": "Publish checked built-in RF doin's as documented rf_bridge_* events for automations and others.",
      "createRfBinarySensors": "Make RF binary sensor entities",
      "createRfBinarySensorsHelp": "Show built-in RF snitches as Home Assistant binary_sensor entities.",
      "pairingWindowSeconds": "Pairin' window seconds",
      "pairingWindowSecondsHelp": "How long the learn window stays open before the grace.",
      "pairingSafetyEnabled": "Pairin' safety window on",
      "pairingSafetyEnabledHelp": "Take a short late-burst grace after the main pairin' window shuts.",
      "pairingSafetySeconds": "Pairin' safety window seconds",
      "pairingSafetySecondsHelp": "Late-burst grace length after the learn window.",
      "maxStoredBursts": "Most kept bursts",
      "maxStoredBurstsHelp": "Cap the kept burst buffer for notes and import.",
      "integratedRuntime": "Built-in runtime",
      "standaloneCompatRuntime": "Retired outside intake runtime",
      "pairedRfSensors": "Paired RF snitches",
      "storedBursts": "Kept bursts",
      "externalPlatforms": {
        "title": "Outside Platforms",
        "alarmEntity": "Alarm entity",
        "pinPolicy": "Outside platform PIN rule",
        "pinPolicyHelp": "Sets how Home Assistant alarm_control_panel calls act for HomeKit, Google Home and other outsiders.",
        "codeRequiredForArming": "Code needed to arm",
        "enabledModes": "Modes on watch",
        "configureInHomeAssistant": "Rig HomeKit and Google Home in Home Assistant, not here.",
        "noPinWarning": "Disarm without PIN is on for outside platforms. Only if yer Home Assistant, voice helpers and network are fully trusted.",
        "policies": {
          "armWithoutPin": "Arm without PIN, disarm with PIN",
          "alwaysRequirePin": "Always need PIN",
          "noPinRequired": "Allow arm and disarm without PIN"
        }
      },
      "systemInfo": "System Info",
      "haVersion": "Home Assistant version",
      "alarmState": "Alarm state",
      "integration": "Integration",
      "alwaysOn": "ON",
      "officialLanguages": "Official tongues",
      "funStyles": "Jolly styles",
      "selectedLanguage": "Picked tongue: {{language}}",
      "description": "About: {{description}}",
      "smartCardSetup": {
        "title": "Smart RUBISE Home Alarm Card",
        "description": "Rig the fine RUBISE alarm card on yer Home Assistant dashboard. The default HA alarm entity keeps workin' below decks.",
        "profile": {
          "expert": {
            "title": "Old Salt",
            "description": "Only register the card. Best if ye edit dashboards yerself.",
            "action": "Apply old salt riggin'"
          },
          "recommended": {
            "title": "Advised",
            "description": "Add the RUBISE card to Overview and hide the default Home Assistant alarm card where possible.",
            "action": "Apply advised riggin'"
          },
          "compatibility": {
            "title": "Compatibility",
            "description": "Add the RUBISE card but keep the default Home Assistant one too.",
            "action": "Apply fit-in riggin'"
          }
        },
        "resource": {
          "title": "Card resource",
          "register": "List Smart Card resource",
          "installed": "Installed",
          "missing": "Missin'",
          "needsReload": "Reload needed",
          "manualRequired": "Hand setup needed",
          "unknown": "Who knows"
        },
        "dashboard": {
          "title": "Dashboard card",
          "add": "Add RUBISE Smart Card to Overview",
          "remove": "Remove RUBISE-made card",
          "added": "Aboard",
          "notAdded": "Not aboard",
          "alreadyExists": "Already aboard",
          "manualRequired": "Hand setup needed",
          "target": "Target dashboard",
          "unknown": "Who knows"
        },
        "defaultCard": {
          "title": "Default Home Assistant alarm card",
          "hide": "Hide default Home Assistant alarm card",
          "show": "Show default Home Assistant alarm card",
          "visible": "Shown",
          "hidden": "Stowed away",
          "notSupported": "Not supported",
          "manualRequired": "Hand setup needed",
          "unknown": "Who knows",
          "description": "Keeps the alarm entity, automations, services and history workin', but hides the default card from auto Overview dashboards where possible."
        },
        "actions": {
          "check": "Check riggin'",
          "copyYaml": "Copy hand card YAML",
          "copyResource": "Copy resource URL",
          "copied": "Copied",
          "openHelp": "Open riggin' help"
        },
        "manual": {
          "title": "Hand riggin'",
          "description": "Use these if Home Assistant can't update the dashboard safely by itself."
        },
        "result": {
          "applied": "Smart card riggin' applied.",
          "expertApplied": "Old salt smart card riggin' applied.",
          "recommendedApplied": "Advised smart card riggin' applied.",
          "compatibilityApplied": "Fit-in smart card riggin' applied.",
          "resourceRegistered": "Smart card resource listed.",
          "cardAdded": "RUBISE card added to Overview.",
          "cardRemoved": "RUBISE-made card removed.",
          "defaultHidden": "Default Home Assistant alarm card hidden.",
          "defaultShown": "Default Home Assistant alarm card shown.",
          "noDuplicate": "A RUBISE Home Alarm card is already on this dashboard.",
          "notManaged": "RUBISE didn't make this card and won't remove it.",
          "manualFallback": "Auto riggin' weren't possible. Ye can still add the card by hand.",
          "notSafe": "This dashboard couldn't be changed safely, so nothin' was touched.",
          "reloadRequired": "Listed",
          "copied": "Copied",
          "copyFailed": "Copy flopped.",
          "statusFailed": "Couldn't check riggin' status.",
          "actionFailed": "Smart card riggin' flopped.",
          "ok": "Done, arr.",
          "registered": "Smart card resource listed.",
          "updated": "Smart card resource updated.",
          "removed": "RUBISE-made card removed.",
          "hidden": "Default Home Assistant alarm card hidden.",
          "visible": "Default Home Assistant alarm card shown.",
          "notFound": "No RUBISE-made card found.",
          "addFailed": "The RUBISE card couldn't be added by itself.",
          "manualRequired": "Hand riggin' needed.",
          "targetViewMissing": "The target dashboard view weren't found.",
          "entityNotFound": "The alarm entity weren't in the entity registry.",
          "notManagedOrEdited": "The RUBISE-made card was edited or can't be proven, so it stays.",
          "defaultNotHiddenCardMissing": "The default card stays shown, as the RUBISE card couldn't be proven first.",
          "invalidProfile": "Unknown smart card riggin' profile."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Alarm Helm",
          "description": "Rig the RUBISE alarm card and dashboard from the Alarm Card tab.",
          "open": "Open Alarm Helm"
        }
      },
      "appAccess": {
        "label": "Way in from the RUBISE app",
        "help": "Only RUBISE captain profiles on live personal phones open Configuration and Alarm history.",
        "allowUsers": "Let User profiles open Configuration",
        "usersHelp": "Captains open both. Users on live personal phones open Configuration. Guests never.",
        "configLockRecommendation": "This grants full setup access. Config Lock is advised to guard changes. Guests never get in.",
        "allowUsersHistory": "Let User profiles open Alarm history",
        "historyUsersHelp": "Needs Alarm history on. Configuration access is apart. No guests.",
        "options": {
          "all": "Straight in",
          "elevation": "Confirm needed",
          "disabled": "No leave"
        },
        "optionDescriptions": {
          "all": "Allowed profiles open straight away.",
          "elevation": "Confirm with phone unlock or admin PIN.",
          "disabled": "No leave"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Before restore",
          "manual": "Hand snapshot",
          "recovery": "Rescue snapshot",
          "pre_import": "Before import",
          "scheduled": "Scheduled snapshot"
        }
      },
      "pushServices": {
        "title": "Push services",
        "description": "How cloud alerts reach phones when RUBISE ain't linked to Home Assistant. Each phone picks under Settings > Advanced > Delivery readiness > Push service. Alerts are end-to-end encrypted whichever carries 'em.",
        "saved": "Buried. Phones can now pick this home's Firebase project.",
        "removed": "Removed. Phones on it drop to Local only till they pick another.",
        "updated": "Freshened.",
        "service": {
          "rubiseCloud": "RUBISE cloud",
          "homeFirebase": "This home's Firebase project",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Local only"
        },
        "homeFirebase": {
          "title": "This home's Firebase project",
          "description": "Home Assistant sends alerts through yer own Firebase project, no RUBISE gateway between. Google still carries 'em.",
          "project": "Project",
          "sender": "Sends as",
          "remove": "Toss it",
          "keyWarning": "The service-account key can send parrots as yer project. Home Assistant keeps it private, never shows it again nor backs it up.",
          "keyFile": "Service-account key (JSON)",
          "clientFile": "google-services.json",
          "save": "Use this project"
        },
        "unifiedpush": {
          "title": "Allow UnifiedPush",
          "description": "Phones can use a UnifiedPush distributor like ntfy, so no Google service carries alerts. Its address must use https."
        },
        "phones": {
          "title": "Pocket phones",
          "unavailable": "not in this home"
        },
        "errors": {
          "projectMismatch": "The two files belong to different Firebase projects.",
          "keyInvalid": "That ain't a Firebase service-account key file.",
          "clientInvalid": "That google-services.json has no Android app for eu.rubise.homealarm.",
          "keyRefused": "Google refused this key. Check it's still active and may send with Firebase Cloud Messaging.",
          "googleUnreachable": "Couldn't reach Google to check this key, so nothin' was changed. Check Home Assistant's internet and try again.",
          "failed": "Couldn't change push services. Try again.",
          "filesRequired": "Pick both files.",
          "fileTooLarge": "These files are never over 64 KB.",
          "notJson": "One file ain't valid JSON."
        }
      },
      "safetyDisclaimer": "Safety warnin'",
      "disclaimerAccepted": "Accepted on {{date}} (version {{version}})",
      "disclaimerNotAccepted": "Not accepted yet — check Settings › Repairs"
    },
    "rfBridge": {
      "title": "RF Bridge Mast",
      "subtitle": "Built-in RF snitches, pairin' and sniffin'",
      "disabledNotice": "Built-in RF Bridge is off. Ye can still peek at records and notes, but pairin' and live intake wait till ye switch it on in RF Bridge Settings.",
      "refreshed": "RF Bridge data freshened.",
      "views": {
        "overview": "Crow's Nest",
        "pairing": "Pairin'",
        "sensors": "Snitches",
        "importExport": "Haul in / Ship out",
        "diagnostics": "Ship's surgeon",
        "settings": "Fiddly bits",
        "help": "Lend a Hand"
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
      "startPairing": "Start Pairin'",
      "refreshSensors": "Freshen Snitches",
      "exportSensors": "Ship Out Snitches",
      "downloadDiagnostics": "Fetch Notes",
      "openLiveView": "Open live view",
      "notices": {
        "liveOpened": "Live snitch squawks opened.",
        "liveEnabled": "Live snitch squawks on.",
        "livePaused": "Live snitch squawks paused.",
        "liveClosed": "Live snitch squawks shut.",
        "liveRefreshed": "Live snitch squawks freshened.",
        "pairingStarted": "Pairin' window started{{suffix}}.",
        "guidedPairingSaved": "Guided pairin' buried {{sensorId}}.",
        "manualCreated": "Hand-made snitch made as {{sensorId}}.",
        "metadataUpdated": "Snitch details updated.",
        "resetDone": "{{name}} reset in mode {{mode}}.",
        "codesUpdated": "Codes updated.",
        "codesUpdatedResetRecommended": "Codes updated. A learnin' reset is wise for big signature changes.",
        "importFileLoaded": "Loaded import file {{name}}. Check it before applyin'.",
        "invalidJson": "That file ain't proper JSON.",
        "chooseImportFile": "Pick an import file first.",
        "importPreviewUpdated": "Import peek updated.",
        "importComplete": "Import done. Added: {{added}}, swapped: {{replaced}}, skipped: {{skipped}}.",
        "noExistingSignatureMatch": "No matchin' signature",
        "exactSignatureMatch": "Exact signature already aboard{{suffix}}",
        "overlappingSignatureMatch": "Overlappin' signature aboard{{suffix}}",
        "onSensor": " on {{name}}",
        "anomalyUpdated": "Oddity updated.",
        "anomaliesDismissed": "Oddities shooed."
      },
      "confirm": {
        "deletedNotice": "{{name}} was tossed from RF Bridge. Ye can haul it back later.",
        "resetLearningTitle": "Reset learnin'",
        "resetLearningAndOverrideTitle": "Reset learnin' and clear override",
        "resetLearningMessage": "Keeps owner and yer kind, but scrubs learned state.",
        "resetLearningAndOverrideMessage": "Keeps owner but scrubs learned state and yer kind override.",
        "deleteSensorTitle": "Sink snitch",
        "deleteSensorMessage": "Sink {{name}}? Goodbye paired snitch and its learnin'.",
        "editCodesTitle": "Edit paired codes",
        "editCodesMessage": "Changin' paired codes can break recognizin', spoil learnin' and need a reset.",
        "editCodesAcknowledge": "I get this may break recognizin'",
        "fullReplaceTitle": "Full swap import",
        "fullReplaceMessage": "This swaps the whole snitch set for the imported one.",
        "replaceAll": "Swap all",
        "replaceAllTyped": "REPLACE ALL",
        "currentSensors": "Aboard now: {{count}}",
        "incomingSensors": "Comin' in: {{count}}",
        "replaceConflictsTitle": "Swap clashin' snitches",
        "replaceConflictsMessage": "This may write over snitches whose signatures overlap the import.",
        "applyImport": "Apply import",
        "sensorId": "Sensor ID: {{id}}",
        "type": "Kind: {{type}}",
        "signature": "Signature: {{signature}}",
        "currentSignature": "Current signature: {{signature}}",
        "typeToContinue": "Type {{value}} to sail on",
        "lifecycleRestore": "Restore brigged",
        "lifecyclePurge": "Sink setup for good",
        "lifecycleForget": "Forget the hush",
        "lifecycleTitle": "{{action}}: {{name}}",
        "lifecycleRestoreMessage": "RUBISE records get remade with no trigger power.",
        "lifecycleIrreversibleMessage": "This can't bring back the old RF setup by itself.",
        "lifecycleDone": "RF snitch upkeep done: {{action}}.",
        "lifecyclePreviewFailed": "RF Bridge upkeep peek flopped"
      },
      "overview": {
        "systemSummary": "System tally",
        "systemSummaryDescription": "Current RF Bridge stock and recognizin' cover.",
        "pairedSensors": "Paired snitches",
        "manualOverrides": "Hand overrides",
        "sensorsWithWarnings": "Snitches with grumbles",
        "pairingStatus": "Pairin' status",
        "pairingStatusDescription": "Current pairin' state and latest outcome.",
        "pairingIdle": "Pairin' idle",
        "recentActivitySnapshot": "Recent squawk snapshot",
        "recentActivityDescription": "Latest sighted snitches from the last freshen.",
        "noRecentActivity": "No recent squawk snapshot",
        "liveViewHint": "Use Sensors > Live view to watch snitches live.",
        "sensorHealth": "Snitch health / grumbles",
        "sensorHealthDescription": "Open grumble groups and snitches to check.",
        "diagnosticsHint": "Old salt oddity and learnin' notes live in Diagnostics.",
        "quickActions": {
          "title": "Quick deeds",
          "description": "Common RF Bridge upkeep.",
          "pair": {
            "title": "Pair a snitch",
            "description": "Open the pairin' window and learn a new RF snitch."
          },
          "sensors": {
            "title": "Check snitches",
            "description": "Hunt, peek and mind paired RF snitches."
          },
          "importExport": {
            "title": "Backup or restore",
            "description": "Ship out paired RF snitches or check an import file."
          },
          "diagnostics": {
            "title": "Ship's surgeon",
            "description": "Check grumbles and fetch RF Bridge notes."
          }
        },
        "quickActionsDescription": "Common RF Bridge upkeep.",
        "remaining": "{{seconds}}s left",
        "status": {
          "title": "RF Bridge status",
          "description": "Current RF Bridge stock and recognizin' cover."
        },
        "runtime": "Runtime",
        "recentActivityCount": "Recent goings-on",
        "warnings": {
          "title": "Grumbles"
        },
        "recentActivity": {
          "title": "Recent squawk snapshot",
          "description": "Latest sighted snitches from the last freshen.",
          "emptyTitle": "No recent squawk snapshot",
          "emptyDescription": "Use Sensors > Live view to watch snitches live."
        },
        "noWarnings": "No RF Bridge grumbles.",
        "warningGroups": {
          "mappingPending": "Open/shut not known yet",
          "modeBlocked": "Mode blocked",
          "suppressed": "Hushed",
          "needsReview": "Needs a squint",
          "noTriggerAnchor": "No trigger anchor",
          "anomaly": "Oddity",
          "override": "Override",
          "sliceEmpty": "Slice-empty",
          "codeEvidence": "Code proof"
        }
      },
      "live": {
        "title": "Live snitch squawks",
        "description": "Real-time snitch hits while this drawer's open.",
        "emptyTitle": "No live squawks yet",
        "emptyDescription": "Poke a snitch while the drawer's open to see it here."
      },
      "importExport": {
        "exportTitle": "Ship out",
        "exportDescription": "Fetch current paired snitches or a notes snapshot.",
        "exportSensors": "Ship Out Snitches",
        "downloadDiagnostics": "Fetch Notes",
        "importTitle": "Haul aboard",
        "importDescription": "Pick a snitch JSON file and check it before applyin'.",
        "chooseJson": "Pick snitch JSON",
        "validateImport": "Check import",
        "previewTitle": "Peek / apply",
        "previewDescription": "Check comin' changes and pick how to apply.",
        "safe": "Safe",
        "duplicates": "Doubles",
        "conflicts": "Clashes",
        "addSafe": "Add safe ones",
        "replaceConflicts": "Swap clashes",
        "fullReplace": "Full swap",
        "fullReplaceWarning": "Full swap removes and replaces old snitches.",
        "applyImport": "Apply import",
        "noPreviewTitle": "No import peek yet",
        "noPreviewDescription": "Pick a file and check it to peek at changes.",
        "table": {
          "nameId": "Name / ID",
          "type": "Kind",
          "action": "Deed",
          "reason": "Reason"
        },
        "backup": {
          "title": "Backup",
          "description": "Ship out paired RF snitches or fetch a notes snapshot."
        },
        "restore": {
          "title": "Fish it back",
          "description": "Pick a snitch JSON file and check it before applyin'."
        },
        "noPreview": "No import peek yet."
      },
      "diagnostics": {
        "emptyTitle": "No notes loaded",
        "emptyDescription": "Freshen or fetch the latest notes.",
        "snapshotSummary": "Snapshot tally",
        "snapshotDescription": "Home Assistant and RF Bridge totals.",
        "generated": "Made",
        "haVersion": "HA version",
        "python": "Python",
        "timeZone": "Time zone",
        "totalSensors": "Total snitches",
        "uniqueCodes": "Unique RF codes",
        "dominantCodes": {
          "title": "Top RF codes"
        },
        "sensorSummary": "Snitch notes tally",
        "sensorSummaryDescription": "Paired snitches with current grumbles.",
        "anomalies": "Oddities",
        "codeEvidence": "Code proof",
        "sliceEmpty": "Slice-empty",
        "downloadTitle": "Fetch / raw notes",
        "downloadDescription": "Fetch the snapshot or peek at raw notes.",
        "downloadJson": "Fetch notes JSON",
        "rawJson": "Raw notes JSON",
        "snapshot": {
          "title": "Snapshot tally"
        },
        "warnings": {
          "title": "Snitch grumbles"
        },
        "dominantCodesDescription": "Most-heard RF codes in this snapshot.",
        "noDominantCodes": "No top RF codes here.",
        "showingTopCodes": "Showin' top RF codes.",
        "anomalyReview": {
          "title": "Oddity check",
          "description": "Check RF codes that seem tied to paired snitches but ain't trusted triggers.",
          "empty": "No unsolved RF oddities.",
          "unresolved": "Unsolved",
          "associated": "Tied",
          "dismissed": "Shooed",
          "doesNotTrigger": "Won't ring the alarm",
          "autoEvidenceNote": "Auto proof only flags maybe-companion or status codes. A tamper or status kind needs a hand or clear gizmo proof. RF Bridge can't spot low battery.",
          "seenInLastActivations": "Seen in {{count}} of last {{total}} accepted wakes",
          "associateNonTriggering": "Tie as non-triggerin'",
          "dismiss": "Shoo",
          "restore": "Fish it back",
          "unassociate": "Untie",
          "markAsBattery": "Mark as battery",
          "markAsTamper": "Mark as tamper"
        }
      },
      "detail": {
        "selectTitle": "Pick a snitch",
        "selectDescription": "Pick one from the list to peek here.",
        "summary": "Tally",
        "summaryDescription": "Mind who the snitch is and yer overrides.",
        "name": "Name",
        "nameHelp": "Name shown on the panel",
        "userTypeOverride": "Yer kind override",
        "userTypeOverrideHelp": "Optional hand override. Leave unset to keep the guess.",
        "useInferredType": "Use guessed kind",
        "sensorId": "Sensor ID",
        "effectiveType": "Real kind",
        "userType": "Yer kind",
        "inherited": "Inherited",
        "inferredType": "Guessed kind",
        "managedZone": "Managed deck",
        "managedOrigin": "Managed origin",
        "confidence": "Sureness",
        "created": "Made",
        "saveChanges": "Bury changes",
        "resetChanges": "Undo changes",
        "alarmRouting": "Alarm routin'",
        "alarmRoutingDescription": "How the alarm line weighs this snitch now.",
        "alarmState": "Alarm state",
        "currentArmMode": "Current arm mode",
        "triggerPathNow": "Trigger path now",
        "blockReason": "Why blocked",
        "noTriggerContext": "No live trigger context",
        "blocked": "Blocked",
        "notBlocked": "Not blocked",
        "recognition": "Recognizin'",
        "recognitionDescription": "Current trigger power and recognizin' health.",
        "recognitionMode": "Recognizin' mode",
        "triggerGate": "Trigger gate",
        "totalAttempts": "Total tries",
        "recognizedBursts": "Known bursts",
        "suppressionRatio": "Hush ratio",
        "lastSuppressedReason": "Last hush reason",
        "triggerCapableCodes": "Trigger-able codes",
        "triggerCapableHelp": "Codes allowed to trigger this snitch",
        "associatedOnlyCodes": "Tied-only codes",
        "associatedOnlyHelp": "Owned codes that aren't first trigger anchors",
        "stateLearning": "State learnin'",
        "stateLearningDescription": "Door state buckets, meanin's and change proof.",
        "stateKind": "State kind",
        "learningStatus": "Learnin' status",
        "semanticMapping": "Meanin' map",
        "mappingReady": "Map ready",
        "mappingSource": "Map source",
        "transitions": "Changes",
        "longIdleResolutions": "Long idle fixes",
        "bucketA": "Signal A",
        "bucketAHelp": "Current state bucket A",
        "bucketB": "Signal B",
        "bucketBHelp": "Current state bucket B",
        "seedBucketA": "Seed bucket A",
        "seedBucketAHelp": "First A-side pairin' seeds",
        "seedBucketB": "Seed bucket B",
        "seedBucketBHelp": "First B-side pairin' seeds",
        "noStateTitle": "No lastin' state model",
        "noStateDescription": "This snitch shows no lastin' state model.",
        "diagnosticsSummary": "Notes tally",
        "diagnosticsSummaryDescription": "A plain tally of deeper signals. Full detail in Diagnostics.",
        "anomaliesDetected": "Oddities spotted",
        "recognitionSuppressions": "Recognizin' hushes",
        "sliceEmptyCount": "Slice-empty count",
        "advancedDiagnostics": "Old salt notes",
        "availableInDiagnostics": "In Diagnostics",
        "viewDiagnostics": "See notes",
        "codes": "Codes",
        "codesDescription": "Look-only owner and trigger code groups.",
        "primarySignatureCodes": "Main / signature codes",
        "primarySignatureHelp": "Main owner anchors",
        "baseline": "Baseline",
        "baselineHelp": "Owned baseline codes",
        "triggerCapable": "Trigger-able",
        "triggerCapableInitialHelp": "First trigger anchors",
        "secondaryAssociated": "Second / tied",
        "secondaryAssociatedHelp": "Owned non-trigger codes",
        "editPairedCodes": "Edit Paired Codes",
        "actionsDescription": "Safe, touchy and risky upkeep.",
        "safe": "Safe",
        "sensitive": "Touchy",
        "acceptedValues": "Taken values",
        "dangerous": "Risky",
        "saveNameType": "Bury name/kind",
        "resetLearning": "Reset learnin'",
        "resetLearningAndOverride": "Reset learnin' and clear override",
        "deleteSensor": "Sink snitch",
        "openClosedOverride": "Open / shut override",
        "needsBothSides": "Needs both A and B door sides first",
        "mappingConfidence": "Sureness {{confidence}} - {{reason}}",
        "unmapped": "unmapped",
        "swap": "Swap",
        "automatic": "By itself",
        "lastSeen": "Last sighted",
        "primaryCodes": "Main codes",
        "secondaryCodes": "Second codes"
      },
      "codeList": {
        "none": "Nothin'",
        "codes": "Codes",
        "copied": "{{title}} copied"
      },
      "codeKinds": {
        "batteryLow": "Battery low",
        "tamper": "Meddlin'",
        "supervision": "Watchin'",
        "status": "Status code",
        "unknownSecondary": "Mystery second code",
        "unknownCompanion": "Mystery companion code",
        "possibleCompanion": "Maybe companion code",
        "possibleStatusCompanion": "Maybe status / companion code",
        "possibleBatteryStatusCompanion": "Maybe battery/status companion",
        "possibleTamperStatusCompanion": "Maybe tamper/status companion",
        "other": "Other code",
        "associated": "Tied code",
        "trigger": "Trigger code"
      },
      "signature": {
        "title": "Edit Paired Codes",
        "warning": "Signature changes can break recognizin', spoil learnin' and need a learnin' reset.",
        "currentSignature": "Current signature",
        "currentBaseline": "Current baseline",
        "currentTriggerCodes": "Current trigger-able codes",
        "proposedSignature": "Proposed signature",
        "added": "Aboard",
        "removed": "Cast off",
        "validation": "Check",
        "valid": "Signature looks sound",
        "invalid": "Signature can't be empty",
        "likelyConflicts": "Likely clashes",
        "exact": "exact",
        "overlap": "overlap",
        "acknowledge": "I get this may break recognizin'",
        "typeUpdate": "Type UPDATE to sail on",
        "saveCodes": "Bury codes",
        "discardConfirm": "Chuck unburied signature changes?"
      },
      "time": {
        "never": "Never",
        "none": "Nothin'",
        "noRecentActivity": "All quiet lately",
        "justNow": "Just now, arr",
        "secondsAgo": "{{count}}s ago",
        "minutesAgo": "{{count}}m ago",
        "hoursAgo": "{{count}}h ago"
      },
      "warnings": {
        "mappingPending": {
          "label": "Open/shut not known yet",
          "description": "This snitch needs a squint before RUBISE can fully sort its RF doin's.",
          "effect": "The snitch may be known, but not all it does is trusted yet.",
          "recommendedAction": "Open Sensors and check the snitch mappin'."
        },
        "modeBlocked": {
          "label": "Mode blocked",
          "description": "This snitch has squawks blocked in some modes.",
          "effect": "Squawks may be ignored where the snitch ain't allowed to trigger.",
          "recommendedAction": "Check the snitch's mode setup and decks."
        },
        "suppressed": {
          "label": "Hushed",
          "description": "This snitch's squawks are hushed by RF Bridge safety rules.",
          "effect": "Hushed squawks won't count as trusted triggers.",
          "recommendedAction": "Open Diagnostics and check recent RF before changin' anythin'."
        },
        "needsReview": {
          "label": "Needs a squint",
          "description": "This snitch has learnin' or details worth checkin'.",
          "effect": "RUBISE may still work, but the snitch may not be best sorted.",
          "recommendedAction": "Open Sensors and confirm kind, room and trigger ways."
        },
        "noTriggerAnchor": {
          "label": "No trigger anchor",
          "description": "RUBISE has no trusted trigger code for this snitch.",
          "effect": "It may not ring the alarm till a trusty code is learned.",
          "recommendedAction": "Trigger it or pair again so RUBISE learns the right code."
        },
        "common": {
          "whatItMeans": "What it means:",
          "effect": "Effect:",
          "recommendedAction": "What to do:"
        },
        "anomaly": {
          "label": "Oddity",
          "description": "This snitch sends RF codes that don't fit its usual ways.",
          "effect": "Some may be tamper, restore, status or gizmo signals.",
          "recommendedAction": "Check Diagnostics and keep extra codes tied-only or promote after more proof."
        },
        "override": {
          "label": "Override",
          "description": "This snitch has hand setup over RF Bridge learnin'.",
          "effect": "Yer picks beat the auto learnin'.",
          "recommendedAction": "Check the snitch if the override ain't needed."
        },
        "sliceEmpty": {
          "label": "Slice empty",
          "description": "RUBISE got no useful wake slice from recent RF.",
          "effect": "Learnin' and notes may have thinner proof here.",
          "recommendedAction": "Trigger again and check Diagnostics if it lingers."
        },
        "codeEvidence": {
          "label": "Code proof",
          "description": "This snitch's RF proof ain't strong enough to auto-promote.",
          "effect": "RUBISE stays careful till more squawks confirm the code's role.",
          "recommendedAction": "Use the snitch as usual and check the code stays tied-only."
        }
      },
      "status": {
        "idle": "Idle",
        "success": "Huzzah",
        "confirm": "Aye!",
        "warning": "Heads up",
        "review": "Needs a squint",
        "failed": "Flopped",
        "duplicate": "Clone it",
        "latestOutcome": "Latest pairin' outcome"
      },
      "warningFilters": {
        "override": "Override",
        "mapping_pending": "Open/shut not known yet",
        "suppressed": "Hushed",
        "mode_blocked": "Mode blocked",
        "unresolved": "Unsolved",
        "needs_review": "Needs a squint",
        "no_trigger_anchor": "No trigger anchor",
        "anomaly": "Oddity",
        "slice_empty": "Slice empty",
        "code_evidence": "Code proof"
      },
      "sort": {
        "name": "Name",
        "activity": "Stirrin'",
        "type": "Kind",
        "created": "Made"
      },
      "sensors": {
        "description": "Hunt, filter and peek at paired snitches.",
        "searchPlaceholder": "Hunt name, id or codes",
        "type": "Kind",
        "warning": "Heads up",
        "sort": "Sort",
        "liveViewOpen": "Live view open",
        "resetFilters": "Clear the sieve",
        "filtersActive": "Filters on",
        "clearFilters": "Clear filters",
        "activeSearch": "Hunt: {{value}}",
        "activeType": "Kind: {{value}}",
        "activeWarning": "Warnin': {{value}}",
        "noMatch": "No snitches fit these filters",
        "noMatchDescription": "Try clearin' the hunt or warnin' filters.",
        "backToSensors": "Back to snitches",
        "empty": {
          "title": "No paired RF snitches yet",
          "description": "Start pairin' to learn a new RF door, PIR, remote or mystery snitch."
        },
        "details": {
          "triggerCapableCodes": "Trigger-able codes",
          "triggerCapableDescription": "Codes trusted to wake this RF snitch.",
          "associatedCodes": "Tied non-triggerin' codes",
          "associatedDescription": "Codes tied to this snitch, like tamper, watchin', status or mystery second signals. They don't ring the alarm.",
          "unresolvedAnomalies": "Unsolved oddities",
          "noAssociatedCodes": "No tied non-triggerin' codes.",
          "noUnresolvedAnomalies": "No unsolved oddities."
        },
        "lifecycleRemovedTitle": "Removed RF snitches",
        "lifecycleRemovedBody": "RF Bridge keeps these so they can be restored safely. Restored snitches stay brigged.",
        "lifecycleSuppressedTitle": "Hushed RF signatures",
        "lifecycleSuppressedBody": "Forget a hushed signature to let the same RF gizmo pair again."
      },
      "pairing": {
        "control": "Pairin' helm",
        "controlDescription": "Open a pairin' window and watch its state.",
        "profile": {
          "title": "What are ye pairin'?",
          "auto": {
            "label": "Auto / Smart spottin'",
            "description": "RUBISE studies the RF doin's and picks the best snitch model. The default, and good for most."
          },
          "doorContact": {
            "label": "Door / Contact snitch",
            "description": "For open/shut snitches like doors, portholes, gates, drawers or contacts. RUBISE needs proof of both states before trustin' it as a door."
          },
          "pirMotion": {
            "label": "PIR / Motion snitch",
            "description": "For motion snitches. RUBISE expects repeat motion wakes without lastin' open/shut states."
          },
          "remoteOther": {
            "label": "Remote / Button / Other",
            "description": "For remotes, panic buttons, doorbells, one-shots or mystery RF gizmos. RUBISE won't treat it as a door unless ye check it later."
          }
        },
        "instructions": {
          "auto": "Use the old auto pairin'. Best when unsure or the RF acts odd.",
          "doorContact": "For door/contact snitches, do 3 full open/shut rounds while pairin'. Wait 2 to 3 seconds between moves so RUBISE can tell the states apart.\n\nLike so:\nOpen -> wait 2-3s -> Close -> wait 2-3s -> Open -> wait 2-3s -> Close -> wait 2-3s -> Open -> wait 2-3s -> Close\n\nDon't pair a door snitch with one move. RUBISE needs both states to trust it as a door/contact snitch.",
          "pirMotion": "Poke the motion snitch a few times while pairin'. Wait a few seconds if it has a cooldown.",
          "remoteOther": "For remotes, buttons, doorbells, panic buttons or RF gizmos with no lastin' open/shut state."
        },
        "window": "Pairin' window",
        "windowHelp": "Default {{defaultSeconds}}s. Pick a window per session, {{minSeconds}}s to {{maxSeconds}}s.",
        "finalizing": "Wrappin' up - takin' late bursts for {{seconds}}s",
        "active": "Pairin' on - {{remaining}}s left of a {{window}}s window",
        "notRunYet": "No pairin' run yet.",
        "manualAdd": "Add snitch by hand",
        "manualAddDescription": "Old salt fallback for addin' a snitch from known codes.",
        "optionalDisplayName": "Display name, if ye like",
        "typeOverride": "Kind override",
        "unknownUnset": "Mystery / unset",
        "signatureCodes": "Signature codes",
        "signaturePlaceholder": "One code a line, or comma-split",
        "signatureHelp": "Add only owned signature codes. The sensor ID makes itself.",
        "result": "Pairin' result",
        "resultDescription": "Latest pairin' outcome and owned code groups.",
        "diagnostics": "Pairin' notes",
        "diagnosticsDescription": "Winner pickin' and pairin' profile tally.",
        "summaryMode": "Mode",
        "summaryWinnerReject": "Winner / reject",
        "summaryCoverage": "Coverage",
        "summaryMargin": "Margin",
        "stateAnchorPrimaryCodes": "State anchor main codes",
        "familyAuxiliaryCodes": "Family helper codes",
        "companionOnlyCodes": "Companion-only codes",
        "rawPairingProfile": "Raw pairin' profile",
        "lastCreated": "Last pairin' made {{sensor}}",
        "lastPendingConfirmation": "Last pairin' awaits yer nod: {{reason}}",
        "lastNeedsReview": "Last pairin' needs a squint: {{reason}}",
        "lastDuplicate": "Last pairin' matched an old snitch.",
        "lastFailed": "Last pairin' flopped: {{reason}}",
        "pairedWithAuxiliary": "Paired with helper codes",
        "pairedAsDoorFamilySensor": "Paired as door-family snitch",
        "pairedAsSimpleSensor": "Paired as simple snitch",
        "matchedExistingSensor": "Matched old snitch {{sensor}}",
        "failedGeneric": "Pairin' flopped.",
        "openSensor": "Open snitch",
        "openExistingSensor": "Open the old snitch",
        "pairAnother": "Pair another",
        "openDiagnostics": "Open notes",
        "confirm": {
          "title": "New RF snitch found",
          "detectedType": "Spotted kind",
          "expectedProfile": "Expected profile",
          "triggerCapableCodes": "Trigger-able codes",
          "nonTriggeringCodes": "Tied-only / non-triggerin' codes",
          "stateMapping": "Open/shut state map",
          "warnings": "Grumbles"
        },
        "review": {
          "title": "Pairin' needs a squint"
        },
        "validation": {
          "autoMode": "Auto mode kept the old pairin' ways.",
          "guidedConfirmRequired": "Check the spotted RF snitch before buryin' it.",
          "doorTwoStateConfirmed": "Door/contact pairin' found trusty proof of both states.",
          "pirStatelessTriggerConfirmed": "Motion pairin' found trusty trigger proof.",
          "remoteStatelessTriggerConfirmed": "Remote/button pairin' found trusty trigger proof.",
          "doorMissingSecondState": "Door pairin' half done. RUBISE saw only one trusty state, so it ain't buried as a trusted door/contact snitch.",
          "doorSemanticMappingAmbiguous": "Door state map is muddy. Confirm open/shut sides before trustin' it as a door.",
          "doorSecondSideOnlyAnomaly": "The second door side only showed as oddity or non-triggerin' proof.",
          "doorNoTriggerAnchor": "Door pairin' found no trigger-able anchor code.",
          "pirLooksTwoState": "Smells more like a door snitch than a PIR motion one.",
          "pirNoReliableTrigger": "PIR pairin' found no trusty trigger code.",
          "remoteLooksTwoState": "Smells more like a door snitch than a remote/button.",
          "ownerConflict": "Pairin' found codes another snitch seems to own.",
          "duplicateSensor": "Pairin' matched an old snitch.",
          "notEnoughEvidence": "Pairin' didn't get enough trusty RF proof."
        },
        "actions": {
          "tryAgain": "Try pairin' again",
          "saveAsUnknown": "Bury as mystery / stateless snitch",
          "saveForReview": "Bury for a squint only",
          "confirmSave": "Confirm bury",
          "saveAsPirAnyway": "Bury as PIR anyway",
          "saveAsRemoteAnyway": "Bury as remote/button anyway"
        },
        "title": "Pair RF snitch",
        "description": "Open a short learn window and poke one RF snitch.",
        "disabled": "No pairin' while RF Bridge is off.",
        "status": {
          "idle": "Idle",
          "listening": "Listenin'",
          "success": "Huzzah",
          "failed": "Flopped",
          "duplicate": "Clone it"
        },
        "sharedCodesWarning": "Another snitch uses these too: {{codes}}. These codes never trigger this one.",
        "openSettings": "Open RF setup",
        "signalsHeard": "Signals heard: {{count}}",
        "failure": {
          "noSignal": "RUBISE heard no signal. Check the RF module be online, bring the snitch closer and try again.",
          "tooFew": "RUBISE didn't hear enough clear signals. Set off the snitch 3 or 4 times, a few seconds apart, and try again."
        },
        "doorNow": {
          "question": "Be the door open or shut right now?",
          "help": "This tells RUBISE which signal means open, so shuttin' the door never looks like openin' it.",
          "notSure": "Not sure",
          "savedOpen": "Saved: the door be open.",
          "savedClosed": "Saved: the door be shut."
        }
      },
      "actions": {
        "startPairing": "Start pairin'",
        "openSensors": "Open snitches",
        "openImportExport": "Open import / export",
        "openDiagnostics": "Open notes",
        "openLiveView": "Open live view",
        "openSystemSettings": "Open RF Bridge setup",
        "openSettings": "Open setup",
        "openDiagnosticsFiltered": "Open notes",
        "openSensorsFiltered": "Open Snitches",
        "openSensor": "Open snitch",
        "dismissAllAnomalies": "Shoo all oddities"
      },
      "settings": {
        "title": "RF Bridge setup",
        "description": "Rig built-in RF intake, External Compatibility Event sendin', pairin' windows and kept notes space.",
        "runtime": {
          "title": "Runtime and outside hookups",
          "description": "Mind built-in intake, External Compatibility Event sendin' and optional Home Assistant entities."
        },
        "pairing": {
          "title": "Pairin' and keepin'",
          "description": "Tune the learn window, late-burst safety time and notes burst space."
        },
        "status": {
          "title": "Runtime status",
          "description": "Look-only status for built-in runtime, External Compatibility Event sendin', paired snitches and kept bursts."
        },
        "exposeBinarySensors": {
          "label": "Show RF Bridge binary sensors",
          "description": "Make Home Assistant binary_sensor entities for built-in RF Bridge snitches. Turn off if only RUBISE should mind 'em.",
          "warningDuplicateAvoidance": "RF Bridge snitches stay in the RF Bridge tab either way. Turn showin' off to dodge double Home Assistant binary_sensor rows."
        }
      },
      "disabled": {
        "title": "RF Bridge is off",
        "description": "Saved RF snitches and notes stay. Pairin' and live intake need the built-in RF Bridge on."
      },
      "errors": {
        "codeOwnedByOtherSensor": "One of these RF codes belongs to another snitch, so it wasn't buried. Open that snitch or pair again."
      }
    },
    "esphome": {
      "title": "ESPHome Engine",
      "yamlBuilder": "YAML Builder",
      "builder": {
        "cancel": "Belay",
        "edit": "Tinker",
        "duplicate": "Clone it",
        "validate": "Sniff test",
        "generate": "Conjure",
        "delete": "Sink it",
        "deleteConfirm": "Send {{name}} to Davy Jones?",
        "moduleDeleted": "Module sunk.",
        "configureRc522": "Rig RC522",
        "save": "Bury it",
        "saving": "Buryin'…",
        "addModule": "Add module/gear",
        "editModule": "Edit ESPHome Module",
        "addModuleHeading": "Add ESPHome Module",
        "moduleType": "Module kind",
        "moduleTypeHelp": "Pick the hardware role. Relay, State Checker, Alarm Panel and Credential Reader share the builder, each with its own controls.",
        "moduleLabel": "Module label",
        "moduleLabelHelp": "Saved builder name here; also seeds friendly name, slug and secret names.",
        "scaffoldOnly": "YAML is bare-bones only for this kind in v1.",
        "intro": "Build Home Alarm hardware YAML from saved module plans. Relay, State Checker, Alarm Panel and Credential Reader share this builder.",
        "toolbarHint": "This builder checks setup and structure, but won't compile ESPHome inside Home Assistant.",
        "empty": "No hardware modules yet. Add a Relay, State Checker, Alarm Panel or Credential Reader to make yer first ESPHome YAML.",
        "currentGenerator": "Current generator",
        "scaffold": "Bare bones",
        "notValidated": "Not checked",
        "definitionValid": "Plan sound",
        "definitionValidWarnings": "Plan sound, with grumbles",
        "needsConfiguration": "Needs riggin'",
        "validationPassed": "Plan passed. ESPHome CLI checkin' and compilin' are apart.",
        "validationBlocked": "Plan check blocked makin'.",
        "validationWarnings": "Plan passed with grumbles. ESPHome CLI checkin' and compilin' are apart.",
        "noYamlUntilValid": "No YAML till the check passes. ESPHome still compiles outside Home Assistant.",
        "generatedSecrets": "Made secrets.yaml",
        "generatedSecretsHelp": "Holds the plain values for secret names in the main YAML. Put 'em in ESPHome's secrets.yaml or merge with yer old one.",
        "copySecrets": "Copy secrets.yaml",
        "downloadSecrets": "Fetch secrets.yaml",
        "copied": "Copied!",
        "wiringPreview": "Wirin' peek",
        "close": "Shut it",
        "expandedHint": "A bigger view of the wirin' peek.",
        "zoomTip": "Tip: zoom the browser or pinch to squint at tight routes.",
        "guidelineTitle": "The made YAML is a startin' point",
        "guidelineNotice": "It works as made, but treat it as a guide and fit it to yer own hardware. The real treasure is ESPHome Manager's protocols: it finds any ESPHome gear keepin' the node prefix and its role's service names and fields, keeps it in step with the alarm, checks its link and passes commands through RUBISE's usual guard checks. Help lists every service."
      },
      "fingerprintSecurity": {
        "title": "Fingerprint module guardin'",
        "default": "Advised default",
        "consider": "Weigh:",
        "meta": {
          "oneFlash": "1 firmware flash",
          "twoFlashes": "2 firmware flashes",
          "firstCompileInternet": "Internet for first compile",
          "offlineCompile": "Offline after local copy",
          "noManualFiles": "No hand files",
          "manualCopy": "Hand part copy",
          "stockEsphome": "Stock ESPHome part",
          "enhanced": "Password and address bind",
          "passwordBinding": "Password bind",
          "noModuleIdentity": "No module ID check"
        },
        "methods": {
          "github": {
            "title": "Extra guard from a pinned GitHub release",
            "body": "Paste one YAML and flash once. ESPHome fetches RUBISE's own fingerprint part from a fixed release. Once linked, RUBISE sets and checks a random module password and address.",
            "risk": "The first compile needs GitHub. The release is pinned and only changes when ye pick a newer one."
          },
          "native": {
            "title": "Native ESPHome two-flash guard",
            "body": "Uses stock ESPHome. Stage 1 changes the module password; Stage 2 relinks with it and drops the change step.",
            "risk": "Both flashes needed. Lose the password or skip Stage 2 and the module may be locked for good."
          },
          "local": {
            "title": "Extra guard from a local part copy",
            "body": "Same guard part with no online fetch once ye copy the five part files into ESPHome's components folder by hand.",
            "risk": "Keep the local copy whole and update it by hand for a newer protocol."
          },
          "unprotected": {
            "title": "Unguarded native mode",
            "body": "Stock slot fingerprint work, one flash, no outside part.",
            "risk": "Good talk don't prove it's the same physical module. A fit swap with matchin' slots may be let in."
          }
        },
        "localIntro": "Copy the part-only release, or copy",
        "localTo": "to",
        "localFiles": "The spot must hold exactly:",
        "nativeWarning": "Finish Stage 1 before Stage 2. Both files share one password. Stash it safe; RUBISE never prints it in notes.",
        "output": {
          "title": "Made YAML",
          "stageOneTitle": "Stage 1: swap the module password",
          "stageOneHelp": "Flash this file first. It links with the current or factory password and writes the new one.",
          "copyStageOne": "Copy Stage 1 YAML",
          "downloadStageOne": "Fetch Stage 1",
          "stageOneAck": "I flashed Stage 1 fine and kept the password handy.",
          "stageTwoTitle": "Stage 2: relink with the new password",
          "stageTwoHelp": "Flash this second. Same new password, no second swap.",
          "copyStageTwo": "Copy Stage 2 YAML",
          "downloadStageTwo": "Fetch Stage 2",
          "stageTwoLocked": "Confirm Stage 1 is done to unveil Stage 2.",
          "copied": "Copied",
          "savedApiKey": "Saved API encryption key for this YAML",
          "savedApiKeyHelp": "This key is stored with this module and reused when the YAML is remade.",
          "copyKey": "Copy key",
          "copyYaml": "Copy YAML",
          "download": "Fetch"
        }
      },
      "gpioPlanner": {
        "resolve": "Settle clashes / Reapply advice",
        "planning": "Plottin'…",
        "applied": "A clash-free GPIO plan is set.",
        "insufficient": "Them modules need more GPIOs; check the pins shown.",
        "capacity": "No safe GPIO left for {roles}. Disable a module, shrink the keypad or rig a bigger board below.",
        "risky": "Risky pins: {details}.",
        "unverified": "Unchecked board pins: {details}.",
        "extendedTitle": "Me board has extra GPIOs",
        "extendedHelp": "Allows hand GPIO0–GPIO99 outside the classic ESP32 profile. Not twin non-bus wirin' or known bad pins.",
        "auto": "Auto-picked",
        "custom": "Custom pins",
        "shared": "{source}; shared {bus} bus line.",
        "displayEnable": "Enable display",
        "displayHelp": "Turn off for button-only, key-only or screenless panels.",
        "ledEnable": "Enable status LEDs",
        "ledHelp": "Turn off if the panel has no single or RGB status lamp.",
        "addButton": "Add real button",
        "buttonLimit": "Up to eight buttons. Each full hold runs one timed deed on release.",
        "press": "Tap (under 3 seconds)",
        "hold3": "Hold 3–5 seconds",
        "hold5": "Hold 5–10 seconds",
        "hold10": "Hold 10 seconds or more",
        "moveUp": "Move button aloft",
        "moveDown": "Move button below",
        "removeButton": "Toss button"
      },
      "rc522": {
        "enable": "Enable RC522 RFID/NFC reader",
        "description": "The RC522 needs a full SPI bus. Clock, MOSI and MISO come from the board profile by default.",
        "spi": {
          "title": "RC522 SPI bus",
          "useBoardDefaults": "Use advised SPI pins for this board",
          "resolved": "From the board: Clock {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "This custom board has no known SPI defaults. Turn 'em off and pick all three SPI pins.",
          "custom": "Custom SPI mode: pick Clock, MOSI and MISO."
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
          "resetHelp": "Optional. IRQ usually stays unhooked."
        },
        "powerWarning": "Feed the RC522 3.3 V only. 5 V may fry the reader."
      },
      "devices": "Looked-after gear",
      "managedDevices": "Minded ESPHome Gear",
      "discoveryResults": "Findin' Results",
      "relay": "Relay",
      "stateChecker": "State Checker",
      "alarmPanel": "Alarm Helm",
      "manager": {
        "intro": "Add ESPHome gear already linked to Home Assistant, give it a RUBISE Home Alarm role and peek at its role services.",
        "discoveryHint": "Findin' is opt-in. Spotted gear ain't minded till ye add it.",
        "discovering": "Seekin'...",
        "discover": "Find ESPHome",
        "reloadBridge": "Reload bridge",
        "addManually": "Add by hand",
        "noManagedDevices": "No minded ESPHome gear yet. Use findin' or add by hand.",
        "discoveryIntro": "ESPHome gear is spotted in Home Assistant's registries. Role guessin' is careful; check or override before buryin'.",
        "noDiscoveryResults": "No ESPHome gear found. Ye can still add by hand with its node/service prefix.",
        "availableEntities": "Free entities",
        "alreadyManaged": "Already minded",
        "addDevice": "Add Minded ESPHome Gear",
        "editDevice": "Edit Minded ESPHome Gear",
        "modern": {
          "navigation": "ESPHome Manager views",
          "subtitle": "{{count}} minded gizmos",
          "deviceCount": "{{count}} gizmos",
          "deviceCountOne": "1 gizmo",
          "unknownNode": "Mystery node",
          "notLinked": "Not tied",
          "notObserved": "Not seen since restart",
          "manual": "Hand",
          "copied": "Copied to clipboard.",
          "copyFailed": "Couldn't copy to the clipboard.",
          "serviceCount": "{{incoming}} comin' in · {{outgoing}} goin' out",
          "entitySummary": "{{count}} linked Home Assistant entities",
          "noEntities": "No Home Assistant entities linked.",
          "outgoingServices": "Home Assistant to ESPHome",
          "incomingServices": "ESPHome to Home Alarm",
          "noOutgoingServices": "No goin'-out services for this role.",
          "noIncomingServices": "No comin'-in services for this role.",
          "noFingerprint": "This reader claims no fingerprint skill.",
          "noReaderDiagnostics": "No reader notes for this gear role.",
          "relayTransport": {
            "healthy": "Shipshape",
            "application_error": "Home Alarm route off sailing",
            "transport_unconfirmed": "Transport unsure",
            "disconnected": "Cut off",
            "unknown": "No probe seen"
          },
          "bootAnnouncement": {
            "pending": "Holdin' breath",
            "received": "Received"
          },
          "synchronization": {
            "pending": "Holdin' breath",
            "ready": "Ship-shape",
            "unavailable": "Off sailing",
            "unknown": "Not seen"
          },
          "transportHealthySyncUnavailable": "Link fine, state sync off sailing.",
          "groups": {
            "credential_reader": "Key readers",
            "alarm_panel": "Alarm panels",
            "relay": "Relays",
            "state_checker": "State checkers",
            "other": "Other gear"
          },
          "availability": {
            "online": "Aboard",
            "unavailable": "Off sailing",
            "waiting": "Waitin'"
          },
          "health": {
            "fingerprintAction": "Fingerprint guard needs a squint.",
            "firmwareAction": "Fingerprint firmware needs a squint.",
            "fingerprintReady": "Fingerprint reader is ready, arr.",
            "unavailable": "No linked entity is here now.",
            "disabled": "Gear brigged in RUBISE.",
            "online": "Linked to Home Assistant.",
            "waiting": "Waitin' on a linked entity state."
          },
          "actions": {
            "details": "Details",
            "more": "More deeds",
            "copy": "Parrot it",
            "testReader": "Test reader",
            "toggle": "Enable or disable {{name}}"
          },
          "feedback": {
            "saved": "Minded ESPHome gear buried, bridge reloaded.",
            "enabled": "Gear on watch, bridge reloaded.",
            "disabled": "Gear brigged, bridge reloaded.",
            "excluded": "Minded ESPHome gear shut out, bridge reloaded.",
            "restored": "Minded ESPHome gear restored in the brig.",
            "rediscoveryAllowed": "Auto refindin' allowed again.",
            "purged": "Minded ESPHome gear purged.",
            "reloaded": "ESPHome bridge reloaded.",
            "discoveryFound": "Findin' spotted {{count}} ESPHome gear hopefuls.",
            "partialFailure": "Setup buried, but a follow-up is pendin' or flopped. Check gear status and retry.",
            "operationFailed": "The ESPHome Manager deed didn't finish. Freshen status before retryin'."
          },
          "form": {
            "roleRequired": "Pick a gear role before buryin'.",
            "suggestedRole": "Advised role: {{role}}.",
            "deviceLabel": "Gear label",
            "deviceLabelHelp": "Friendly name shown in Home Alarm only.",
            "role": "Role",
            "chooseRole": "Pick role",
            "credentialReader": "Credential Reader",
            "roleHelp": "Sets the made comin'-in and goin'-out service profile.",
            "node": "ESPHome node / service prefix",
            "nodeHelp": "Builds service names like node_alarm_state_update.",
            "haDeviceId": "HA device id",
            "haDeviceIdHelp": "Optional registry device id. Findin' fills it when it can.",
            "builderModule": "Linked YAML builder module",
            "noBuilderLink": "No builder link",
            "builderModuleHelp": "Optional tie only. Builder YAML and live gear care stay apart.",
            "entityIds": "Linked entity ids",
            "entityIdsHelp": "Optional comma-split entities for context and later skill guessin'.",
            "bridgeBehavior": "Bridge ways",
            "bridgeBehaviorHelp": "Incomin' ESPHome arm and disarm use the usual Home Assistant alarm path with the given code or PIN. No skippin' PIN or lockout."
          },
          "confirm": {
            "remove": "Remove {{name}} from ESPHome Manager? Its RUBISE services and derived key power get revoked, but history stays and it can be restored brigged.",
            "restore": "Restore {{name}}?",
            "rediscovery": "Let {{name}} be found again?"
          },
          "purge": {
            "title": "Scuttle {{name}}",
            "warning": "Sink this ESPHome setup for good. Fingerprint keys for this life are revoked at once. Hardware cleanup runs now if it can, else waits for that exact retired gear.",
            "deleteAll": "Sink all fingerprint moulds",
            "resetSecurity": "Reset module guardin'",
            "keepSecurityHelp": "Without this reset the module stays locked. RUBISE keeps its password, so ye can add the module again.",
            "deleteSlot": "Sink one mould slot"
          },
          "sections": {
            "removed": "Removed gear",
            "suppressed": "Hushed findin's"
          },
          "sectionHelp": {
            "discovered": "Hopefuls found in Home Assistant.",
            "removed": "Shut out of findin'.",
            "suppressed": "Auto refindin' is blocked."
          },
          "discovery": {
            "reachable": "Within hail",
            "noLiveEntities": "No live entities",
            "unknownRole": "Mystery role",
            "prefixConflict": "Prefix clash",
            "addressConflict": "HA address clash",
            "identityChanged": "Node ID changed",
            "cleanupCandidate": "HA cleanup hopeful",
            "resolveFirst": "Sort it in HA first",
            "conflictHelp": "RUBISE won't relink it by itself. Sort the clashin' ESPHome entry in Home Assistant first."
          },
          "drawer": {
            "navigation": "Gear details",
            "overview": "Crow's Nest",
            "entities": "Entities",
            "services": "Services",
            "diagnostics": "Ship's surgeon"
          },
          "labels": {
            "role": "Role",
            "node": "ESPHome node",
            "state": "State",
            "origin": "Origin",
            "haDevice": "Home Assistant gear",
            "capabilities": "Skills",
            "entities": "Entities",
            "services": "Services",
            "lastActivity": "Last safe doin'",
            "profile": "Role profile",
            "availability": "Availability",
            "inputs": "Key inputs",
            "lastEvent": "Last event",
            "readerChannel": "Reader channel",
            "credentialClass": "Key class",
            "relayTransport": "Relay transport",
            "transport": "Native API transport",
            "probeResult": "Probe result",
            "lastProbe": "Last probe",
            "lastProbeSuccess": "Last good probe",
            "bootAnnouncement": "Boot call",
            "synchronization": "State sync",
            "recoveryLevel": "Rescue backoff level",
            "pendingReboot": "Pendin' reboot reason"
          },
          "deviceCount_one": "{{count}} gizmo",
          "subtitle_one": "{{count}} minded gizmo"
        },
        "fingerprint": {
          "title": "Fingerprint guardin' and readiness",
          "help": "ESPHome Manager owns firmware and module guard. Credential Manager owns crew bindings and enrollin'.",
          "labels": {
            "haPermission": "HA deed leave",
            "actionRegistration": "Needed deeds",
            "lastManifest": "Last firmware list",
            "readinessReason": "Readiness"
          },
          "actions": {
            "refresh": "Freshen status",
            "openBuilder": "Open firmware builder",
            "openStage2": "Open stage 2 firmware",
            "reviewUnprotected": "Check unguarded mode",
            "diagnostics": "Ship's surgeon"
          },
          "refreshing": "Freshenin' fingerprint status…",
          "statusRefreshed": "Fingerprint readiness freshened.",
          "statusRefreshFailed": "Fingerprint readiness couldn't freshen.",
          "openingBuilder": "Openin' the linked firmware plan…",
          "builderUnavailable": "No exact YAML Builder plan linked to this reader.",
          "permission": {
            "enabled": "On watch",
            "disabled": "In the brig",
            "unknown": "Not proven"
          },
          "registration": {
            "ready": "Listed",
            "pending": "Sign-up pendin'",
            "unknown": "Not proven"
          },
          "grow": {
            "ready": "Ready to sail",
            "failed": "Start-up flopped",
            "unknown": "Not proven"
          },
          "readiness": {
            "unknown": "Readiness unknown"
          },
          "methods": {
            "enhanced_github": "Enhanced GitHub",
            "enhanced_local_copy": "Enhanced local copy",
            "native_two_flash": "Native two-flash",
            "unprotected_native": "Unguarded native",
            "unknown": "Not told"
          },
          "stage": "stage {{stage}}",
          "notObserved": "Not seen"
        },
        "relay": {
          "health": {
            "firmwareUpdateRequired": "The firmware on this gizmo be too old for this RUBISE, so nothin' it sends comes ashore.",
            "applicationError": "The Native API round trip works, but the built-in RF route is off sailing."
          },
          "actions": {
            "openBuilder": "Open relay firmware builder",
            "regenerateV3": "Make new firmware"
          },
          "labels": {
            "connection": "Found link",
            "connectionEvidence": "Link proof",
            "actionPermission": "HA deed leave",
            "actionRegistered": "RF deed listed",
            "expectedFirmware": "Expected firmware",
            "observedFirmware": "Spotted firmware",
            "lastIngress": "Last taken RF intake",
            "ingressCounts": "Intake got / taken / refused",
            "lastIngressResult": "Last intake result"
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
        "actionButtons": "Button parrot",
        "activeBuzzer": "Active buzzer",
        "activeBuzzerSounder": "Active buzzer / sounder",
        "advanced": "Old Salt",
        "advancedPathBoardsNotListed": "Old salt path for boards not listed. Enter the exact ESPHome board id.",
        "alarmPanelWiringGuide": "Alarm Panel wirin' guide",
        "alarmPanelWiringPreview": "Alarm Panel wirin' peek",
        "allListedLevelsEmittedExactly": "All levels come out as picked. NONE mutes firmware logs; DEBUG, VERBOSE and VERY_VERBOSE also turn on serial UART logs at 115200 baud.",
        "allowedControlledBenchSetupBut": "Fine on a controlled bench, but strongly frowned upon: anyone nearby can hop on the fallback AP while it's up.",
        "allowedControlledBenchSetupBut2": "Fine on a controlled bench, but strongly frowned upon.",
        "alwaysRequirePinLocally": "Always ask PIN here",
        "anyInputCapableGpioChoose": "Any input-able GPIO ye like. Wire this ESP32 pin to the fingerprint module TX pad.",
        "anyOutputCapableGpioChoose": "Any output-able GPIO ye like. Wire this ESP32 pin to the fingerprint module RX pad.",
        "apiEncryptionKeyCopied": "API encryption key copied.",
        "apiEncryptionKeyGeneratedSave": "API encryption key made. Bury the module to keep it for this YAML.",
        "apiEncryptionKeyValue": "API encryption key value",
        "apiSecretName": "API secret name",
        "arduinoDefaultAlarmPanelCredential": "Arduino is the default for Alarm Panel, Credential Reader and State Checker, but ye can switch to test another.",
        "armingRepeatInterval": "Arming repeat gap",
        "assignManagedSensor": "post a minded snitch",
        "backendStillValidatesEveryCommand": "The backend still checks every order; this only sets when the panel asks locally.",
        "backlightGpio": "Backlight GPIO",
        "base64Hint": "ESPHome wants base64 made from 32 random bytes.",
        "beepDuringArmingCountdown": "Beep in arming countdown",
        "beepDuringTrigger": "Beep on trigger",
        "beepSensorEvents": "Beep on snitch events",
        "beepStateChanges": "Beep on state changes",
        "bindEachLed": "Bind each LED to a RUBISE minded snitch. Out with the old hard-coded {{first}}, {{second}} and such.",
        "blueLed": "Blue LED",
        "boardIdHint": "Pick the ESPHome board id apart from the framework. Relay defaults to ESP-IDF; Alarm Panel, Credential Reader and State Checker to Arduino.",
        "boardPreset": "Board preset",
        "boardSpiDefaults": "Use board SPI defaults",
        "builderGeneratesEsphomeMatrixKeypad": "The builder makes ESPHome matrix_keypad plus key_collector. If 2 reads as 4, or A as *, yer rows and columns are swapped.",
        "buzzerBeepDuration": "Buzzer beep length",
        "buzzerSignalGpio": "Buzzer signal GPIO",
        "buzzerVoltage": "Buzzer voltage",
        "chooseHomeAlarmManagedSensor": "Pick the RUBISE minded snitch for this LED.",
        "clearGpios": "Clear GPIOs",
        "clockFormat": "Clock format",
        "colorTag": "Colour tag",
        "columnsFirst": "columns first",
        "columnsFirst2": "Columns first",
        "commandFeedbackWakeDuration": "Command reply wake time",
        "commonAnodeShownFourthLed": "Common anode shows only as the fourth LED pin. Power wirin' left off on purpose.",
        "commonCathodeShownFourthLed": "Common cathode shows only as the fourth LED pin. Ground wirin' left off on purpose.",
        "compactDashboardLayoutEnabledLarger": "Tight dashboard on for bigger snitch sets.",
        "connectPn532Sck": "Hook to PN532 SCK.",
        "connectorOrder": "Plug order",
        "connectorOrderCurrently": "Plug order now {{order}}.",
        "connectorOrderPreviewNote": "Plug order: {{order}} · Peek uses the builder's current GPIO picks.",
        "connectorShort": "Plug: {{order}}",
        "controlsSmallClockShownGenerated": "Works the wee clock on alarm-panel screens.",
        "copied": "Copied!",
        "copy": "Parrot it",
        "copyFailedSelectTextCopy": "Copy flopped. Select the text and copy by hand.",
        "credentialOutput": "Key output",
        "credentials": "Booty Keys",
        "currentlyDisabled": "now off",
        "customBoardHasNoKnown": "This custom board has no known SPI defaults. Pick all three bus pins.",
        "customSpiStored": "Custom SPI bus pins live in this panel plan.",
        "dedicatedPn532ChipSelectPin": "PN532 chip-select pin of its own.",
        "defaultBackendBehaviorRequiresPin": "By default the backend wants a PIN to disarm unless RUBISE says otherwise.",
        "defaultOneBeepPerSecond": "Default is one beep a second while pendin'/arming.",
        "defaultPathLowCurrentActive": "Default path for low-draw active buzzers switched straight from a 3.3V GPIO.",
        "definitionValidationFoundIssues": "Plan check found trouble.",
        "definitionValidationPassed": "Plan check passed.",
        "deviceSlug": "Gear slug",
        "disabled": "in the brig",
        "disabledBecauseSetupApOpen": "Off as the setup AP is open.",
        "discreteLedCount": "Single LED count",
        "display": "Display",
        "displayBacklight": "Screen backlight",
        "displayDisabled": "Screen off",
        "displayI2cAddress": "Display I2C address",
        "displayPreset": "Screen preset",
        "displayReset": "Screen reset",
        "displayUpdateInterval": "Screen update gap",
        "displayedHomeAssistantUsedFallback": "Shown in Home Assistant and names the fallback setup access point.",
        "displayedHomeAssistantUsedSetup": "Shown in Home Assistant and labels the setup AP.",
        "eachLedSlotBindsOne": "Each LED slot binds one minded snitch. Many can glow at once.",
        "editMs": "Edit in ms",
        "editSeconds": "Edit in seconds",
        "effectiveMatrixMapping": "Real matrix map",
        "enableActiveBuzzerSounder": "Enable active buzzer / sounder",
        "enableAs608GrowFingerprintReader": "Enable AS608 / Grow fingerprint reader",
        "enableMatrixKeypad": "Enable matrix keypad",
        "enablePhysicalActionButtons": "Enable real action buttons",
        "enablePn532NfcReaderSpi": "Enable PN532 NFC reader (SPI)",
        "enabledDefaultPanelSoundsAlive": "On by default so the panel hollers during a triggered alarm.",
        "enabledLedChannels": "LED channels on",
        "enablesDetailedFingerprintComponentMessages": "Shows fingerprint part details when Logger level is DEBUG or chattier. The Logger level still rules, and GPIO1/GPIO3 stay reserved when the reader uses 'em.",
        "encryptedApiKeyEsphome2026": "Encrypted with the API key (ESPHome 2026.9 or newer)",
        "esp32ControllerOutputPn532Mosi": "ESP32 output to PN532 MOSI.",
        "espIdfDefaultRelayBuilds": "ESP-IDF is the default for Relay builds.",
        "espIdfDefaultsCanVery": "ESP-IDF defaults can be short for iffy OLED wirin'. Use 10ms or 13ms when the screen NACKs or stumbles.",
        "esphomeApiEncryptionExpectsBase64": "ESPHome API encryption wants base64 from exactly 32 random bytes.",
        "esphomeDefault50khz": "ESPHome default (50kHz)",
        "esphomeDeviceBuilderOlderThan": "Only if yer ESPHome Device Builder is older than 2026.9 and don't know OTA encryption. The password proves updates but firmware sails unencrypted, and ESPHome 2026.9+ warns it wastes flash and RAM. Gear already on encrypted firmware needs one install from a 2026.9+ builder in this mode (or USB flash) before an older builder can update it.",
        "esphomeFrameworkDefault": "ESPHome/framework default",
        "esphomeManagerCompatibility": "ESPHome Manager fit",
        "esphomeNodeNameHaService": "ESPHome node name. HA service prefix turns dashes to underscores.",
        "esphomeNodeNameKeepLowercase": "ESPHome node name. Lowercase with dashes.",
        "esphomeNodeNameLowercaseLetters": "ESPHome node name. Lowercase letters, numbers and dashes.",
        "esphomeReportsDisplayCommunicationFailed": "If ESPHome says display communication failed, start at default or 50kHz, check the address in the I2C scan log, then SDA/SCL wirin' and pullups.",
        "esphomeSecretsYamlReferences": "Use ESPHome secrets.yaml names",
        "expandPreview": "Widen peek",
        "expandTimingLedBehaviorControls": "Open for timin' and LED controls. Hidden by default to keep wirin' clean.",
        "expandedViewDisplayBusPer": "Wide view of the screen bus and per-snitch LEDs.",
        "expandedViewEsp32RelayBoard": "Wide view of the ESP32 relay board and RF receiver wirin'.",
        "expandedViewKeypadDisplayLeds": "Wide view of keypad, screen, LEDs, buzzer and extra module wirin'.",
        "fingerprintReader": "Fingerprint Reader",
        "fingerprintSensing": "Fingerprint feelin'",
        "fingerprintStartupDiagnostics": "Fingerprint start-up notes",
        "fingerprintUartBaudRate": "Fingerprint UART baud rate",
        "fingerprintWorkflow": "Fingerprint {{action}} job opened. Check the made firmware before flashin'.",
        "fingerprintWorkflowStage": "Fingerprint {{action}} job opened for stage {{stage}}. Check, fetch and flash the lit firmware stage.",
        "firmwareUpdatesApiEncryptionKey": "Updates use the API encryption key, so the upload is encrypted, no extra OTA password. Needs ESPHome Device Builder 2026.9+. If the gear runs firmware built on ESPHome older than 2026.9, the builder won't send it an encrypted update: install once in legacy mode from a 2026.9+ builder, then switch back.",
        "firstKeypadWiresInterpretedColumns": "First keypad wires read as columns, the rest as rows.",
        "firstKeypadWiresInterpretedRows": "First keypad wires read as rows, the rest as columns.",
        "followRubiseBackendPolicy": "Follow RUBISE backend rules",
        "framework": "Framework",
        "friendlyDeviceName": "Friendly gear name",
        "future": "later",
        "generatedPanelServicesMatchAlarm": "Made panel services match the alarm_panel role: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update, and goin'-out arm/disarm/keypad_intent calls. Alarm panels use Home Assistant ESPHome API services, not MQTT.",
        "generatedServicesMatchCredentialReader": "Made services match the credential_reader role: canonical credential_scan intake plus matched reader replies, enrollin', spottin' and status services. This gear never shows arm/disarm and never grants keys on its own.",
        "generationBlockedValidation": "Makin' blocked by the check.",
        "genericSensorType": "plain",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 is advised for common ESP32 relay builds. Pins above GPIO39 show for plottin' but the check blocks 'em on ESP32.",
        "gpioAssignments": "GPIO pins",
        "gpioNumber": "GPIO number",
        "greenLed": "Green LED",
        "ground3v3OtherCommonReturn": "Ground, 3V3 and other return paths left off to keep it readable.",
        "groundReturnShownPinoutRouted": "Ground/return shown on the pinout only. The wirin' peek draws just the signal.",
        "howLongDisplayStaysAwake": "How long the screen stays awake after a change or relink.",
        "howLongEachSensorLed": "How long each snitch LED glows after doin's.",
        "howLongPairingSuccessDuplicate": "How long pairin' success/double/flop words stay up.",
        "howLongSensorActivityStays": "How long snitch doin's stay on screen.",
        "howLongStartupScreenStays": "How long the start screen stays after boot.",
        "howLongStartupStatusLed": "How long start status and LED self-test run after boot.",
        "howManyPerSensorLeds": "How many snitch LEDs this dashboard drives.",
        "i2cAddress": "I2C address",
        "i2cBusSpeed": "I2C bus speed",
        "i2cDisplayHeader": "I2C screen header",
        "i2cTimeout": "I2C timeout",
        "inputFeedbackWakeDuration": "Input reply wake time",
        "integratedHomeAlarmRfBridge": "Built-in RUBISE RF Bridge",
        "keep0DoNotWant": "Keep at 0 so heartbeats don't wake the panel screen.",
        "keypad": "Keypad",
        "keypadConnectorStatus": "Keypad plug order set to {{order}}. Real rows: {{rows}}. Real columns: {{columns}}.",
        "keypadDisabled": "Keypad off",
        "keypadRecommendedDefaults": "Advised: A = Arm Home, B = Arm Away, C = Clear Input, D = Disarm. Key # can confirm Disarm, and * can swab the typed PIN.",
        "keypadSize": "Keypad size",
        "keypadTransposedHint": "If presses look flipped, use the plug order toggle above instead of repinnin' by hand.",
        "keypadWithSize": "Keypad {{size}}",
        "label": "Name tag",
        "ledCommandDuration": "LED command time",
        "ledCommandFeedback": "LED on command reply",
        "ledDuringPairing": "LED during pairin'",
        "ledHeartbeatDuration": "LED heartbeat time",
        "ledHoldDuration": "LED hold time",
        "ledPairingResult": "LED on pairin' result",
        "ledSelfTestDuration": "LED self-test time",
        "ledSensorEventDuration": "LED snitch event time",
        "ledSensorEvents": "LED on snitch events",
        "ledSlotCount": "LED slot count",
        "ledStartupSelfTest": "LED start-up self-test",
        "ledStateHeartbeat": "LED on state heartbeat",
        "ledStateUpdates": "LED on state updates",
        "ledTriggeredAlarm": "LED on triggered alarm",
        "ledType": "LED kind",
        "leds": "LEDs",
        "legacyOtaPasswordEsphomeDevice": "Legacy OTA password (ESPHome Device Builder older than 2026.9)",
        "lengthEachOffBeepPulse": "Length of each beep pulse.",
        "loggerLevel": "Logger level",
        "lowCurrent33vActive": "Low-draw 3.3V active buzzers often run straight off an ESP32 GPIO, but check the draw first.",
        "lowerValuesMakeKeypadPresses": "Lower shows keypad presses faster, with more redraws.",
        "lowerValuesRedrawOledMore": "Lower redraws the OLED more and shows changes faster.",
        "managedSensor": "Looked-after snitch",
        "managedSensorLabelsComeHome": "Minded snitch labels come from RUBISE. Power and ground left off to keep signals readable.",
        "managedSensorLedMap": "Minded snitch LED map",
        "manualBoardId": "Hand board id",
        "mapsOneGpioOutputOne": "Maps one GPIO output to one minded snitch lamp.",
        "matrixColumns": "Columns: {{pins}}",
        "matrixRows": "Rows: {{pins}}",
        "milliseconds": "Milliseconds",
        "moduleDuplicated": "Module copied.",
        "moduleSaved": "Module buried.",
        "mostGrowCompatibleReaders57600": "Most Grow readers use 57600. Change only if the reader's papers say so.",
        "mostSmallOleds0x3cTry": "Most wee OLEDs use 0x3C; try 0x3D if it stays mum.",
        "mustLeast8CharactersUsed": "At least 8 characters if used.",
        "n100khzStandardMode": "100kHz - standard mode",
        "n10khzConservativeOledDefault": "10kHz - careful OLED default",
        "n10khzTroubleshootingLongWires": "10kHz - fixin' / long wires",
        "n10msRecommendedEspIdfOled": "10ms - advised for ESP-IDF OLED fixin'",
        "n13msEspIdfMaximum": "13ms - ESP-IDF most",
        "n1Led": "1 LED",
        "n2Leds": "2 LEDs",
        "n33vActiveBuzzer": "3.3V active buzzer",
        "n33vActiveBuzzerDirect": "3.3V active buzzer · straight GPIO if draw is low",
        "n3Leds": "3 LEDs",
        "n3x3KeypadsCanCollectDigits": "3x3 keypads take digits 1-9 only. Add action buttons to arm/disarm.",
        "n433MhzRfReceiver": "433 MHz RF receiver",
        "n50khzConservative": "50kHz - careful",
        "n50khzModerate": "50kHz - middlin'",
        "n50msArduinoStyleForgivingTimeout": "50ms - Arduino-style lenient timeout",
        "n5vActiveBuzzer": "5V active buzzer",
        "n5vActiveBuzzerDriverTransistor": "5V active buzzer · needs driver/transistor",
        "n5vActiveBuzzersShouldDriven": "Drive 5V active buzzers through a transistor or driver, not straight off the ESP32 pin.",
        "noBoardSelected": "No board picked",
        "noManagedSensorsAvailableYet": "No minded snitches yet. Add 'em in Sensors/Devices, then post 'em to LED slots here.",
        "noOutgoingServices": "no goin'-out services",
        "noTagGeneric": "No tag / plain",
        "none": "none",
        "normalizedEsphome": "tidied in ESPHome",
        "notUsed": "Not used",
        "offDefaultBecauseStateChanges": "Off by default as state changes already show on screen.",
        "offDefaultKeepNormalActivity": "Off by default to keep the ship quiet.",
        "oledDisplay": "OLED screen",
        "oneTwoThreeChannelsDepending": "Use one, two or three channels to match the LED colours ye wired.",
        "openSectionTuneDisplayWording": "Open to tune screen words for start-up, snitch events, alarms and pairin'.",
        "openSectionTuneTextPrinted": "Open to tune the panel screen text. Each group below runs a different moment.",
        "openSetupApWithoutPassword": "Open setup AP without password",
        "optionalBacklightControlTftPresets": "Backlight control for TFT presets, if ye like.",
        "optionalConnectReaderPinExplicitly": "Optional. Hook only to a reader pin clearly marked WAKEUP, TOUCH or finger-detect; else leave empty.",
        "optionalModules": "Extra modules",
        "optionalOledsRequiredSomeTft": "Optional for OLEDs; some TFT presets need it.",
        "optionalResetLineDisplaysExpose": "Optional reset line for screens that have one.",
        "optionalTftBacklightControl": "Optional TFT backlight control.",
        "otaPasswordValue": "OTA password value",
        "otaSecretName": "OTA secret name",
        "otaUpdateSecurity": "OTA update guard",
        "outputStaysConfiguredHoldTime": "This output stays on for the set hold when its snitch reports doin's.",
        "pairingResultWakeDuration": "Pairin' result wake time",
        "pathDesignedActiveBuzzersBuilt": "For active buzzers with their own oscillator. The ESP32 just switches 'em on and off for alarm beeps.",
        "pinMaxLength": "PIN longest",
        "pinPolicyArming": "PIN rule for arming",
        "pinPolicyDisarming": "PIN rule for disarming",
        "pinoutPreview13Discrete": "Pinout peek for 1-3 single LEDs",
        "pinsColumnsThenRows": "Pins 1-{{count}} read as columns, then {{start}}-{{end}} as rows.",
        "pinsRowsThenColumns": "Pins 1-{{count}} read as rows, then {{start}}-{{end}} as columns.",
        "pn532Cs": "PN532 CS",
        "pn532GndGround": "PN532 GND -> Ground",
        "pn532OutputEsp32ControllerInput": "PN532 output to ESP32 input.",
        "pn532SpiClock": "PN532 SPI clock",
        "pn532SpiWiring": "PN532 SPI wirin'",
        "pn532Vcc3v3VerifyBoard": "PN532 VCC -> 3V3 (check yer board)",
        "presetsLimitedVerifiedEsphomeDriver": "Presets stick to proven ESPHome driver/bus pairs, not grand sales names.",
        "previewShowsCurrentDisplayBus": "Shows the screen bus wirin' plus the LED slot map bound to RUBISE minded snitches.",
        "previewShowsPhysicalReceiverWiring": "Shows the receiver wirin' only.",
        "quickVisualCheckBeforeSaving": "A quick squint before buryin' or flashin': pin plan, plug order and extra modules.",
        "rc522GndGround": "RC522 GND -> Ground",
        "rc522ResetNotConnected": "RC522 RESET -> Not connected",
        "rc522Vcc3v3": "RC522 VCC -> 3V3 only",
        "readsIso14443NfcTags": "Reads ISO 14443-A NFC tags and sends every UID to the RUBISE Credential Manager.",
        "recommendedAlternativeRc522Rc522Pn532": "Advised swap for RC522. One panel can't have both RC522 and PN532.",
        "recommendedDefaultGpio4DataCommon": "Advised: GPIO4 for DATA on common ESP32 relay builds. Peek follows the builder picks.",
        "recommendedGpios": "Use advised GPIOs",
        "recommendedGpiosMirrorKnownGood": "Advised GPIOs copy the trusty old controller layout. Adjust if yers differs.",
        "recommendedGpiosPreselectedWorkingBaseline": "Advised GPIOs are prepicked as a workin' start. Change any to fit yer wirin'.",
        "recommendedHomeAssistantAllowsAction": "Advised. When Home Assistant allows a deed without PIN, require one # press before sendin' to stop slips.",
        "redLed": "Red LED",
        "relayConnectionCaption": "Shows the receiver link only: DATA -> {{pin}}, plus 3V3 and GND.",
        "relayManagerCompat": "Made relay bursts go through {{burst}}, the node hails with {{ping}}, and the relay shows {{outgoing}} for manager sync. Current relay role: comin' in {{incoming}}.",
        "relayV3SendsRawRf": "Relay sends raw RF bursts through the minded built-in RF Bridge route.",
        "relayV3WorkflowOpenedRegenerate": "The gizmo's file be open. Remake it, check it and flash the gizmo yerself.",
        "relayWiringGuide": "Relay wirin' guide",
        "relayWiringPreview": "Relay wirin' peek",
        "requireConfirmationPinFreeActions": "Ask confirm for PIN-free deeds",
        "resolvedSpiBus": "SPI bus: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "RF burst caught",
        "rfBurstTarget": "RF burst target",
        "rfReceiverGpio": "RF receiver GPIO",
        "routingLegend": "Route key",
        "rowsFirst": "rows first",
        "rowsFirst2": "Rows first",
        "rubisePanelSetting": "Use RUBISE panel setup",
        "saveBeforeGenerating": "Bury the module before makin' YAML so the swapped map goes out.",
        "savedModuleUsedOptionalSecrets": "Saved with this module and used in the optional secrets.yaml peek.",
        "savedModuleWrittenDirectlyMain": "Saved with this module and written straight into the main YAML.",
        "screenText": "Screen text",
        "seconds": "Seconds",
        "secretsModeExplainer": "secrets.yaml mode keeps the main YAML clean, pointin' to names in ESPHome's secrets.yaml. Plain mode writes the real key/password straight into the YAML.",
        "secretsModeKeepsMainYaml": "Secrets mode keeps the main YAML clean and can make a matchin' secrets.yaml peek. Plain mode writes touchy values straight into the gear YAML.",
        "secretsYamlKeyFallbackProvisioning": "The secrets.yaml key for the fallback AP password. ESPHome/WPA passwords need 8 characters or more.",
        "secretsYamlKeyUsedEsphome": "The secrets.yaml key ESPHome uses for API encryption.",
        "secretsYamlKeyUsedLegacy": "The secrets.yaml key for the legacy ESPHome OTA password.",
        "selectGpio": "Pick GPIO",
        "selectManagedSensor": "Pick minded snitch",
        "sendWithoutPin": "Send without PIN",
        "sensorEventRepeatInterval": "Snitch event repeat gap",
        "sensorEventWakeDuration": "Snitch event wake time",
        "sensorLeds": "Snitch LEDs",
        "sensorOfType": "{{type}} snitch",
        "sensorWakeDuration": "Snitch wake time",
        "sentUpstreamHomeAlarm": "sent up to RUBISE",
        "setHardwareSwitchesJumpersSpi": "Set switches/jumpers to SPI mode before power",
        "setPn532BoardSwitchesJumpers": "Set PN532 switches or jumpers to SPI mode before power. Mind the voltage printed on yer module.",
        "setupApPasswordValue": "Setup AP password value",
        "setupApSecretName": "Setup AP secret name",
        "setupApSecurity": "Setup AP guard",
        "shownHomeAssistantUsedSetup": "Shown in Home Assistant and names the setup AP.",
        "showsTimeAlarmStateMost": "Shows time, alarm state and latest minded snitch doin's.",
        "signalFlow": "Signal flow",
        "singleColumnLayoutShownSmaller": "One column for smaller snitch sets.",
        "singleLedsShownStandardTwo": "Single LEDs show as two-pin parts. Power returns on pinout only, not routed.",
        "spiDisplayHeader": "SPI screen header",
        "startupMessageDuration": "Start words time",
        "startupScreenDuration": "Start screen time",
        "stateChangeRepeatInterval": "State change repeat gap",
        "stateCheckerCaption": "State Checker maps each LED slot to a RUBISE minded snitch, so the gear shows yer real snitch IDs, not made-up names.",
        "stateCheckerReusesVerifiedDisplay": "State Checker reuses Alarm Panel's proven screen presets, but only makes the screen/output bits.",
        "stateCheckerUsesManagedSensor": "State Checker uses RUBISE minded snitch IDs. Post snitches here instead of hard-codin' sensor_1, sensor_2 and so on.",
        "stateCheckerWiringGuide": "State Checker wirin' guide",
        "stateCheckerWiringPreview": "State Checker wirin' peek",
        "stateHeartbeatWakeDuration": "State heartbeat wake time",
        "stateUpdateWakeDuration": "State update wake time",
        "stateWakeDuration": "State wake time",
        "switchBetweenSecondsMillisecondsEditing": "Flip between seconds and milliseconds for screen and LED timin's.",
        "taggedBlue": "Tagged blue",
        "taggedGreen": "Tagged green",
        "taggedRed": "Tagged red",
        "theseLabelsFeedStraightGenerated": "These labels feed the screen lambda, so ye can change panel words without hand-editin' YAML after.",
        "theseLabelsFeedStraightGenerated2": "These labels feed the State Checker screen lambda, so ye can change dashboard words without hand-editin' YAML after.",
        "timingEditorUnits": "Timin' editor units",
        "timingValuesStoredMillisecondsCan": "Timin's are stored in milliseconds. Edit in seconds or raw milliseconds here.",
        "timingsOptionalDisplayWordingState": "Timin's and screen words for the State Checker dashboard.",
        "transistorDriverStage5vActive": "Use a transistor or driver for 5V active buzzers. Same GPIO logic, but the hardware needs a buffer.",
        "triggerRepeatInterval": "Trigger repeat gap",
        "triggeredWakeDuration": "Triggered wake time",
        "uartLinesCrossEsp32Tx": "UART lines cross: ESP32 TX → reader RX, reader TX → ESP32 RX. Share ground and use the reader's voltage.",
        "unassigned": "Stray",
        "upThreeSeparateSingleColor": "Use up to three single-colour LEDs. Tag 'em red, green and blue for a homemade RGB lamp.",
        "usedGenerateOptionalSecretsYaml": "Feeds the optional secrets.yaml peek. 8 characters or more if typed.",
        "usedGenerateOptionalSecretsYaml2": "Feeds the optional secrets.yaml peek.",
        "usedOledDisplayBus": "For the OLED/screen bus.",
        "useful3x3KeypadsPanelsDedicated": "Handy for 3x3 keypads or panels with Home/Away/Disarm buttons.",
        "usesEsphomeFingerprintGrowOver": "Uses ESPHome fingerprint_grow over UART. Credential Manager runs enrollin' and checkin'.",
        "vcc3v3GndGroundIrq": "VCC: 3V3 only · GND: Ground · IRQ: Not connected",
        "visualGuideDisplayBusSensor": "A picture of the screen bus and snitch LEDs now picked in the builder.",
        "visualGuideEsp32RelayBoard": "A picture of the ESP32 relay board and RF receiver wirin'.",
        "wakeDisplayShowState": "Wake screen / show state",
        "wiringBoardPins": "Pins on yer board",
        "wiringBoardPinsHelp": "Count the pins along both edges o' yer board and pick the same number here.",
        "wiringBuiltInScreen": "Built into the board, nothin' to connect.",
        "wiringChoiceCaution": "{{net}}, also used by the ESP32 itself",
        "wiringChoiceSwap": "{{net}}, swap with {{pin}}",
        "wiringChoosePin": "Pick a pin",
        "wiringClear": "Swab the ticks",
        "wiringFit": "Fit to window",
        "wiringFixAll": "Fix all",
        "wiringFixMove": "Move to {{pins}}",
        "wiringFixScreen": "Use these pins",
        "wiringFixUse": "Use {{pins}}",
        "wiringGenericBoard": "RUBISE has no chart o' the pins on this board, so it lists only those in use. Steer by the names printed on it.",
        "wiringIntro": "Point at a wire, a pin or a part to follow it. Tick off each line as ye tie it.",
        "wiringIssueBoot": "The ESP32 also checks these pins when it sets sail: {{pins}}. If the board won't start with all connected, move one o' them to another pin.",
        "wiringIssueBuiltIn": "The screen on this board be wired to fixed pins, so the settings must match: {{pins}}.",
        "wiringIssueConflict": "{{pin}} be used more than once: {{parts}}.",
        "wiringIssueConsole": "The USB line also uses these pins: {{pins}}. Loadin' by USB can fail while somethin' be connected to them.",
        "wiringIssueFlash": "{{pin}} belongs to the ESP32's own memory and can't be used.",
        "wiringIssueInputOnly": "{{pin}} can only read signals, so it can't drive {{parts}}.",
        "wiringIssueMissing": "{{pin}} has no pin yet.",
        "wiringIssueNoPull": "{{pin}} has no pull resistor inside the ESP32, so {{parts}} would need one added by hand.",
        "wiringIssueNotOnBoard": "{{pin}} be not among the pins o' this board.",
        "wiringIssueOctal": "Boards with extra memory (their module name ends in R8 or R16) use these pins for it: {{pins}}. Check yers afore ye connect anythin' there.",
        "wiringMove": "{{pin}} be on {{net}}. Pick a lit pin to move it. Green pins be free. Orange ones be taken by another wire, which then swaps berths, or have a second duty on the ESP32.",
        "wiringMoveMissing": "{{pin}} has no pin yet. Pick one o' the lit pins.",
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
        "wiringNeedUsb": "USB cable that hauls data too, not only power",
        "wiringNeedWires": "Jumper wires, or a few more",
        "wiringNeeds": "What ye need",
        "wiringNoFreePin": "No free pin be left for this. Turn off a part, or use a board with more pins.",
        "wiringNotConnected": "Not connected",
        "wiringPinCount": "{{count}} pins",
        "wiringPlaceLeft": "Port edge o' the board (left), pin {{hole}} from the antenna end",
        "wiringPlaceLeftInner": "Left side, inner row, pin {{hole}} from the antenna end",
        "wiringPlaceRight": "Starboard edge o' the board (right), pin {{hole}} from the antenna end",
        "wiringPlaceRightInner": "Right side, inner row, pin {{hole}} from the antenna end",
        "wiringPreview": "Wirin' peek",
        "wiringPrint": "Print",
        "wiringPrintCheck": "Check afore ye connect anythin'",
        "wiringPrintPart": "Part",
        "wiringPrintPin": "Pin on the part",
        "wiringPrintPlace": "Where to find it",
        "wiringPrintProblems": "Solve these troubles afore ye connect anythin'",
        "wiringPrintTarget": "Connects to",
        "wiringPrintWires": "Connections",
        "wiringProgress": "{{done}} of {{total}} connected",
        "wiringRail": "{{net}} rail",
        "wiringRailHint": "A rail be one long line of a breadboard, or a wee connector block. One wire from the board feeds it, and every part that needs {{net}} ties up to it.",
        "wiringRails": "Power rails",
        "wiringResistor": "A 220–330 Ω resistor in series with each color",
        "wiringSave": "Stow picture",
        "wiringStepBack": "Back",
        "wiringStepCount": "Wire {{step}} of {{total}}",
        "wiringStepDone": "Done, next",
        "wiringStepPower": "Keep the board unplugged while ye connect the wires.",
        "wiringStepSkip": "Skip",
        "wiringSteps": "Wire it step by step",
        "wiringStepsFinished": "All be connected",
        "wiringStepsFinishedHelp": "Afore ye plug the board in, check once more that no 3V3 or 5V wire touches GND.",
        "wiringStepsLeave": "Show all",
        "wiringTick": "{{part}}: {{pin}} to {{target}}",
        "wiringTransistor": "Use an NPN transistor such as a BC547 or 2N2222. The order o' its legs (C, B, E) differs by type, so check yers.",
        "wiringUartCross": "TX and RX cross over betwixt module and board",
        "wiringVoltageChoice": "Check yer module: some need 3.3 V, others 5 V.",
        "wiringWhichBoard": "Yer board",
        "wiringWhichBoardHelp": "Boards with this id come in more than one shape. Pick the one that looks like yers.",
        "wiringZoomIn": "Zoom in",
        "wiringZoomOut": "Zoom out",
        "writePlainValuesYaml": "Write plain values into the YAML",
        "writtenDirectlyMainYaml": "Written straight into the main YAML.",
        "writtenDirectlyMainYamlMust": "Written straight into the main YAML. 8 characters or more.",
        "yamlCopied": "YAML copied.",
        "yamlGenerated": "YAML made.",
        "messages": {
          "state_checker_startup": {
            "title": "Start-up and idle",
            "description": "Opens the text shown while the screen boots, waits for time or lost Home Assistant.",
            "fields": {
              "startup_title": {
                "label": "Start-up title",
                "help": "Top headin' at boot."
              },
              "startup_line1": {
                "label": "Start-up line 1",
                "help": "Main start line while the checker wakes."
              },
              "startup_line2": {
                "label": "Start-up line 2",
                "help": "Second start line under the headin'."
              },
              "no_time": {
                "label": "No-time label",
                "help": "Shown when the checker has no true clock."
              },
              "ha_off": {
                "label": "HA off sailing label",
                "help": "Shown when Wi-Fi is up but HA API is off."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Snitch and alarm overlays",
            "description": "Opens labels for snitch doin's, fallback snitch names and armin'/countdown words.",
            "fields": {
              "sensor_title": {
                "label": "Snitch event title",
                "help": "Shown while a snitch LED/event overlay is up."
              },
              "sensor_fallback": {
                "label": "Snitch fallback name",
                "help": "Used when Home Assistant gives no snitch name."
              },
              "alarm_fallback": {
                "label": "Alarm fallback label",
                "help": "Fallback if a triggered alarm has no snitch label."
              },
              "pending_title": {
                "label": "Armin' title",
                "help": "Shown while countin' down to armed."
              },
              "entry_title": {
                "label": "Entry delay title",
                "help": "Shown while the entry delay counts down an' ye can still stand down."
              },
              "pending_default_mode": {
                "label": "Armin' fallback mode",
                "help": "Used when the armed mode words are missin'."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Pairin' words",
            "description": "Opens labels for active pairin' and success, double or flop results.",
            "fields": {
              "pairing_title": {
                "label": "Pairin' title",
                "help": "Headin' while pairin' is on."
              },
              "pairing_result_title": {
                "label": "Pairin' result title",
                "help": "Headin' when pairin' is done."
              },
              "pairing_success": {
                "label": "Pairin' success words",
                "help": "Main words for a good pairin'."
              },
              "pairing_duplicate": {
                "label": "Pairin' double words",
                "help": "Main words when the snitch is known."
              },
              "pairing_fail": {
                "label": "Pairin' flop words",
                "help": "Main words when pairin' flops."
              }
            }
          },
          "startup_idle": {
            "title": "Start-up and idle",
            "description": "Opens text shown while the panel boots, waits for time, or idles not fully linked.",
            "fields": {
              "startup_title": {
                "label": "Start-up title",
                "help": "Top headin' on the start screen."
              },
              "startup_line1": {
                "label": "Start-up line 1",
                "help": "First main line while the panel wakes."
              },
              "startup_line2": {
                "label": "Start-up line 2",
                "help": "Second line under the start message."
              },
              "no_time": {
                "label": "No-time label",
                "help": "Shown when the panel has no true clock."
              },
              "ha_off": {
                "label": "HA off sailing label",
                "help": "Shown when powered but not linked to Home Assistant."
              }
            }
          },
          "arming_pin": {
            "title": "Armin' and PIN prompts",
            "description": "Opens text for countdown, PIN ready and the local keypad flow.",
            "fields": {
              "pending_title": {
                "label": "Armin' title",
                "help": "Headin' while countin' down to an armed mode."
              },
              "entry_title": {
                "label": "Entry delay title",
                "help": "Shown while the entry delay counts down an' ye can still stand down."
              },
              "pending_default_mode": {
                "label": "Armin' fallback mode",
                "help": "Fallback mode words when the armed one's missin'."
              },
              "pin_ready_title": {
                "label": "PIN-ready title",
                "help": "Headin' after digits are typed, awaitin' a deed."
              },
              "pin_ready_detail": {
                "label": "PIN-ready detail",
                "help": "Wee helper line under the PIN-ready headin'."
              },
              "action_selected_title": {
                "label": "Deed picked title",
                "help": "Wee headin' after arm/disarm is picked, awaitin' proof."
              },
              "pin_confirm_detail": {
                "label": "Confirm detail",
                "help": "Wee helper line after a deed pick, usually: type PIN, confirm with #."
              },
              "pinless_confirm_detail": {
                "label": "Pinless confirm detail",
                "help": "Helper line when a no-PIN deed awaits confirm."
              },
              "cmd_pin_entry": {
                "label": "PIN entry label",
                "help": "Overlay words while digits are typed."
              },
              "cmd_pin_ready": {
                "label": "PIN ready label",
                "help": "Overlay words when the keypad says PIN ready."
              }
            }
          },
          "sensor_alarm": {
            "title": "Snitch and alarm overlays",
            "description": "Opens labels for snitch doin's, alarm fallback state or command overlays on screen.",
            "fields": {
              "sensor_title": {
                "label": "Snitch event title",
                "help": "Headin' above the current snitch/event overlay."
              },
              "sensor_fallback": {
                "label": "Snitch fallback name",
                "help": "Used when Home Assistant gives no snitch name."
              },
              "alarm_fallback": {
                "label": "Alarm fallback label",
                "help": "Fallback label for a plain alarm name."
              },
              "command_title": {
                "label": "Command title",
                "help": "Headin' above short command/deed messages."
              }
            }
          },
          "pairing": {
            "title": "Pairin' words",
            "description": "Opens text for pairin' mode and success, double or flop results.",
            "fields": {
              "pairing_title": {
                "label": "Pairin' title",
                "help": "Headin' while pairin' is on."
              },
              "pairing_result_title": {
                "label": "Pairin' result title",
                "help": "Headin' with a pairin' result."
              },
              "pairing_success": {
                "label": "Pairin' success words",
                "help": "Main result for a good pair."
              },
              "pairing_duplicate": {
                "label": "Pairin' double words",
                "help": "Main result when the snitch is known."
              },
              "pairing_fail": {
                "label": "Pairin' flop words",
                "help": "Main result when pairin' flops."
              }
            }
          },
          "commands": {
            "title": "Command and deed labels",
            "description": "Opens the short labels for when the panel wakes, links, loses Wi-Fi, does deeds or reads RFID/fingerprints.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Panel ready",
                "help": "Shown when booted and ready."
              },
              "cmd_waiting_for_ha": {
                "label": "Waitin' for HA",
                "help": "Shown while a command waits on Home Assistant or the API is off."
              },
              "cmd_ha_connected": {
                "label": "HA linked",
                "help": "Shown when HA API returns."
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi lost",
                "help": "Shown when the panel loses Wi-Fi."
              },
              "cmd_cleared": {
                "label": "Input swabbed",
                "help": "Shown after clear-input swabs the PIN."
              },
              "cmd_disarm_first": {
                "label": "Disarm-first warnin'",
                "help": "Shown when armin' is tried while the alarm's triggered."
              },
              "cmd_arm_home": {
                "label": "Guard Home",
                "help": "Deed label for Arm Home."
              },
              "cmd_arm_away": {
                "label": "Guard Away",
                "help": "Deed label for Arm Away."
              },
              "cmd_arm_night": {
                "label": "Night Watch",
                "help": "Deed label for Arm Night."
              },
              "cmd_arm_vacation": {
                "label": "Shore Leave Watch",
                "help": "Deed label for Arm Vacation."
              },
              "cmd_arm_custom_bypass": {
                "label": "Custom skip",
                "help": "Deed label for Custom Bypass."
              },
              "cmd_disarm": {
                "label": "Stand down",
                "help": "Deed label for Disarm."
              },
              "cmd_pairing": {
                "label": "Pairin' deed",
                "help": "Deed label for startin' pairin'."
              },
              "cmd_no_action": {
                "label": "No deed",
                "help": "Shown when a key/button is mapped to do nothin'."
              },
              "cmd_rfid_tag": {
                "label": "RFID tag",
                "help": "Shown when an RFID/NFC tag is scanned."
              },
              "cmd_finger": {
                "label": "Finger scan",
                "help": "Shown while the fingerprint reader waits for a finger."
              },
              "cmd_finger_ok": {
                "label": "Finger match",
                "help": "Shown on a fingerprint match."
              },
              "cmd_finger_fail": {
                "label": "Finger flop",
                "help": "Shown on no fingerprint match."
              }
            }
          }
        },
        "types": {
          "relay": "ESP32 RF receiver bridge sendin' buffered 433 MHz bursts to Home Assistant.",
          "state_checker": "ESP32 alarm dashboard with per-snitch LEDs and a shared status screen.",
          "alarm_panel": "ESP32 keypad/screen alarm panel with extra buttons, RC522 and fingerprint reader.",
          "credential_reader": "A lone ESP32 NFC/fingerprint reader with local status hints."
        }
      }
    },
    "validation": {
      "required": "Needed",
      "invalid": "No good"
    },
    "dialogs": {
      "confirmDelete": "Confirm sinkin'",
      "confirm": "Aye!"
    },
    "notifications": {
      "title": "Parrot Mail",
      "general": {
        "label": "Odds and ends",
        "shortcuts": {
          "title": "Shortcuts",
          "devices": {
            "title": "Ship's Gear",
            "description": "Check parrot gear and volume override.",
            "action": "Open gear"
          },
          "groups": {
            "title": "Groups",
            "description": "Make and mind parrot groups.",
            "action": "Open crews"
          },
          "rules": {
            "title": "Rules",
            "description": "Pick who hears each alarm doin'.",
            "action": "Open rules"
          },
          "escalation": {
            "title": "Escalation",
            "description": "Hail extra mates if an alarm or SOS stays unsolved.",
            "action": "Open escalation"
          },
          "reminder": {
            "title": "Nag",
            "description": "Rig still-triggered reminder parrots.",
            "action": "Open nag"
          },
          "messageEditor": {
            "title": "Message Editor",
            "description": "Make yer own parrot words per lingo and event.",
            "action": "Open message editor"
          },
          "actionable": {
            "title": "Parrots with buttons",
            "description": "Let trusted phone parrots offer safe alarm and SOS deeds.",
            "action": "Open button parrots"
          }
        }
      },
      "devices": {
        "label": "Ship's Gear",
        "setupMoved": {
          "title": "Parrot gear setup has moved",
          "description": "Findin', delivery likes, testin', patchin', Companion guardin' and removal now live in Devices.",
          "total": "{{count}} active targets",
          "enabled": "{{count}} on watch",
          "removed": "{{count}} walked the plank",
          "help": "Groups, event rules, escalation, Message Editor moulds and parrot history stay in Notifications.",
          "open": "Open Notification Devices",
          "total_one": "{{count}} active target"
        },
        "defaultMode": "Default parrot mode",
        "defaultModeHelp": "For every parrot kind without its own mode on this gear, Alarm Triggered and Still-Triggered Reminder too. A severity way ye never changed follows this mode and is never louder.",
        "defaultModeClarification": "A mode picked for a parrot kind always wins. Else alarm, entry delay, armin' and reminders use this, whatever the watch or Message Editor says. SOS and Squawk rules follow severity below.",
        "severity": {
          "info": "Gossip",
          "warning": "Heads up",
          "critical": "Critical, arr",
          "emergency": "Mayday"
        },
        "severityBehavior": {
          "title": "Severity ways",
          "description": "Pick silent, buzz or sound fer each severity.",
          "osWarning": "Phones may still apply their own sound and focus rules unless ye override the volume.",
          "resetDefaults": "Back to the old ways"
        },
        "volumeOverride": {
          "title": "Volume override",
          "description": "Use critical payloads fer picked severities when the mode be Sound.",
          "allow": "Allow volume/gear override",
          "severities": "Override severities",
          "profile": "Override profile",
          "profileCritical": "Critical parrot",
          "profileAndroidAlarmStream": "Android alarm stream",
          "profileIosCritical": "iOS critical alert",
          "warning": "Only fer severities that must blast past normal volume.",
          "test": "Send test critical parrot",
          "testSent": "Test parrot sent.",
          "testFailed": "Test parrot flopped.",
          "lastTest": "Last test details",
          "effectiveMode": "Real mode",
          "overrideActive": "Override on",
          "service": "Service",
          "payloadPreview": "Payload peek",
          "platformUnknownChooseProfile": "Platform be a mystery. Pick Android alarm stream or iOS critical alert by hand fer a trusty override."
        },
        "receipts": {
          "title": "Companion receipt trackin'",
          "description": "Where supported, ask the Home Assistant Companion App to confirm yer phone got it. Don't prove anyone read it.",
          "automatic": "By itself",
          "request": "Always ask",
          "disabled": "In the brig"
        },
        "alarmPresentation": {
          "title": "Alarm-ringin' alert",
          "description": "How this gear shows a ringin' alarm or SOS. Duress alerts always stay sly.",
          "defaultsPanel": "Alarm panels start full-screen with the siren wailin'.",
          "defaultsPersonal": "Personal phones start with a normal parrot.",
          "style": "Alert style",
          "styles": {
            "notification": "Parrot",
            "full_screen": "Full screen, clean over yer lock screen"
          },
          "sound": "Racket",
          "sounds": {
            "default": "Same as parrot setup",
            "alarm": "Alarm siren",
            "notification": "Parrot sound",
            "vibrate": "Buzz only",
            "silent": "Mum"
          },
          "persistent": "Keep till handled",
          "repeatSound": "Holler on repeat till opened",
          "reset": "Use defaults"
        },
        "lockScreenPrivacy": {
          "title": "Lock-screen secrecy",
          "description": "Pick what the RUBISE app may show before unlockin'. The real parrot inbox don't change.",
          "duress": "Duress parrots are always sly and generic, never with deeds or media.",
          "companionNote": "On Companion, this text replaces the whole alert, and hidden ones have no buttons or pics. A Companion copy of a phone moved to RUBISE follows yer stricter RUBISE setup.",
          "full": "Show it all",
          "hide_sensitive": "Hide touchy bits",
          "generic": "Show a plain alarm holler",
          "hide_names": "Hide crew and snitch names"
        },
        "platform": {
          "title": "Platform",
          "detected": "Spotted platform",
          "effective": "Real platform",
          "source": "Where from",
          "confidence": {
            "label": "Sureness",
            "high": "High",
            "medium": "Middlin'",
            "low": "Low",
            "unknown": "Who knows"
          },
          "sources": {
            "mobile_app_device_info": "Mobile app gear info",
            "mobile_app_entities": "Mobile app entities",
            "service_name": "Notify service name",
            "device_id": "Device ID",
            "manual": "Hand override",
            "auto": "Sniff by itself",
            "unknown": "Who knows"
          },
          "override": "Platform override",
          "auto": "Sniff by itself",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Unknown / careful",
          "help": "Auto-detect reads Home Assistant mobile app details if there. If it guesses wrong, ye pick Android or iOS by hand.",
          "detectedAndroidRecommendation": "Best override: Android alarm stream.",
          "detectedIosRecommendation": "Best override: iOS critical alert.",
          "unknownWarning": "Platform be a mystery. Pick Android alarm stream or iOS critical alert by hand fer a trusty override.",
          "profileMismatchWarning": "The profile don't match the platform. RUBISE still obeys yer pick."
        },
        "actionInput": {
          "title": "Alarm buttons",
          "description": "How this phone confirms Disarm, Silence siren and False alarm from a parrot. The alarm PIN does, even locked.",
          "noScreenLock": "No screen lock, so the PIN keypad is used till ye set one.",
          "methods": {
            "device_unlock": "Unlock yer phone (no PIN)",
            "pin_keypad": "PIN keypad pop-up",
            "pin_reply": "Type the PIN in the parrot"
          }
        },
        "receives": {
          "title": "What this gear gets",
          "description": "Each phone's owner can change these in the RUBISE app. Safety alerts and always-on ones can't be shut off.",
          "loadFailed": "Couldn't hoist the list. Try again.",
          "skipOwnActions": "Skip me own deeds",
          "skipOwnActionsHelp": "Don't tell this gear when it armed or disarmed the alarm itself. Alarms, SOS and flops always get through.",
          "reasons": {
            "groups": "From {groups}",
            "direct": "Named in the ship's rule",
            "sensorRules": "From yer rules {rules}",
            "safety": "Always on fer safety",
            "admin": "Always on (yer call)",
            "opt_in": "Not sent to its crews; the owner can switch it on fer 'em",
            "rule_off": "Off in the rules",
            "admins_only": "Only captains can switch this on",
            "not_offered": "Not offered to this gear"
          },
          "viaPerson": "as {{name}}"
        },
        "phoneSettings": {
          "title": "This phone follows its own parrot setup",
          "upToDate": "Ship-shape with Home Assistant",
          "waiting": "Waitin' for the phone to sync"
        }
      },
      "groupTab": "Groups",
      "rules": "Rules",
      "reminder": "Nag",
      "rulesPanel": {
        "title": "Parrot Rules",
        "description": "Pick who hears alarm, SOS, snitch and system events. Rig repeat reminders for unsolved ones.",
        "eventRouting": "Event routin'",
        "repeatPolicies": "Repeat / reminder rules",
        "reminderPolicy": "Still-triggered reminder rules",
        "reminderPolicyDescription": "Send follow-ups while an alarm or SOS stays unsolved, matey.",
        "remindersAreFollowUps": "Nags ain't new alarms, just follow-ups fer unsolved alarm or SOS states.",
        "diagnostics": "Rule sniffin'",
        "diagnosticsDescription": "Quick tally of the routin' setup.",
        "routingCount": "{count} event routes",
        "enabledDevicesCount": "{count} gear on watch",
        "followsRule": "Follows “{rule}” till ye change it.",
        "phoneChoices": "On folks' phones",
        "safetyLocked": "Safety holler: always on. A phone can only stop all of 'em.",
        "alwaysOn": "Always on (folk can't shut it off)",
        "whoCanTurnOn": "Who else can switch it on",
        "optIn": {
          "anyone": "Any soul",
          "admins": "Captains only",
          "none": "Nary a soul"
        },
        "ringThrough": "Break through Silent and Do Not Disturb",
        "ringThroughHelp": "Gets past Silent and Do Not Disturb. Each RUBISE phone still keeps its own setting: vibrate stays vibrate."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Still-triggered activity reminder",
          "description": "After cooldown, remind while the alarm stays triggered."
        },
        "activityGateDescription": "Activity mode waits for a new squawk after cooldown. Timer mode sends at cooldown's end while still ringin'. Use Escalation for extra targets or automations.",
        "requireNewSensorEvent": "Need a new squawk",
        "requireNewSensorEventDescription": "Remind only after a new squawk past cooldown. Off sends timed reminders while still ringin'.",
        "useWatchdogDelay": "Use trigger timeout as yer cooldown",
        "useWatchdogDelayDescription": "Use the watch's trigger timeout as the reminder cooldown.",
        "customDelay": "Activity reminder cooldown",
        "customDelayDescription": "A new squawk must come after this long since the alarm rang or the last reminder.",
        "actionableReminder": "Reminders with buttons",
        "actionableReminderDescription": "With button parrots on, reminders can carry deeds. The reminder itself is still ruled here.",
        "actionableReminderActive": "Nags will carry fresh buttons to phones that can."
      },
      "messageEditor": {
        "title": "Message Editor",
        "description": "Customize parrot titles and words, per lingo or per gear. A bad mould falls back to safe RUBISE defaults so parrots never stall.",
        "enableCustomTemplates": "Rouse custom moulds",
        "enableCustomTemplatesHelp": "When off, RUBISE uses its built-in tongue defaults for every parrot.",
        "scope": {
          "label": "Edit reach",
          "language": "Lingo",
          "device": "Device"
        },
        "mode": {
          "languageTemplates": "Lingo moulds",
          "deviceTemplates": "Gear moulds"
        },
        "language": {
          "label": "Lingo",
          "devicesUsing": "{count} gear use this parrot lingo.",
          "impact": "Changes hit {count} gear without their own override."
        },
        "languageList": {
          "title": "Lingo moulds",
          "deviceCount": "{count} device(s)",
          "customCount": "{count} custom mould(s)",
          "usingDefaults": "Usin' defaults"
        },
        "device": {
          "label": "Device",
          "fallback": "Gear lingo: {language}. Fallback: gear override, lingo override, lingo default, then English default.",
          "inheritsLanguage": "This gear uses the custom {language} mould till ye bury a gear override."
        },
        "deviceList": {
          "title": "Gear moulds",
          "customCount": "{count} gear override(s)",
          "usingInherited": "Usin' lingo/default moulds"
        },
        "eventType": {
          "label": "Event kind",
          "defaultDescription": "Mould for this event."
        },
        "editor": "Mould",
        "delivery": {
          "title": "Delivery ways",
          "description": "Pick how this event lands. It rules silent, buzz, sound and volume override, not words.",
          "useEventDefaultWithValue": "Use event default, arr · {behavior}",
          "useInheritedWithValue": "Use inherited · {behavior} from {source}",
          "fromSource": "{behavior} from {source}",
          "selected": "Picked: {behavior}",
          "effective": "Real: {behavior}",
          "sourceLabel": "Source: {source}",
          "resolved": "Delivery: {behavior} from {source}.",
          "preview": "Delivery: {behavior}, straight from {source}.",
          "testResult": "Last test used {behavior} from {source}. Real mode: {mode}. Volume override: {override}.",
          "guideTitle": "Delivery guide",
          "guide": "Event default keeps RUBISE's advice. Device default uses each gear's Silent, Vibrate or Sound. Severity picks use each gear's severity table and may override volume if allowed.",
          "modeSeverityInheritance": "For Alarm Triggered and Still-Triggered Reminder, Inherit uses the watch severity from the start. A Message Editor pick wins; choosin' Device default skips watch severity.",
          "ruleSeverityUnavailable": "Rule severity shows only for kinds that carry one, like Sensor Alerts.",
          "recommendations": {
            "general": "Stick to the event default unless ye mean to override it.",
            "alarm": "Advised for alarm events: Use device default mode, so alarm parrots follow each gear's default.",
            "sos": "Advised for SOS / Duress: Emergency, unless silent duress keeps it quiet.",
            "sensorAlert": "Advised for Sensor Alerts: Use rule severity, so each rule picks info, warning, critical or emergency."
          },
          "options": {
            "inherit": "Use event default",
            "device_default": "Use yer gear's default mode",
            "info": "Gossip",
            "warning": "Heads up",
            "critical": "Critical, arr",
            "emergency": "Mayday",
            "rule_severity": "Use rule severity"
          },
          "behavior": {
            "inherit": "Inherited ways",
            "device_default": "Device default mode",
            "info": "Gossip",
            "warning": "Heads up",
            "critical": "Critical, arr",
            "emergency": "Mayday",
            "rule_severity": "Rule severity"
          },
          "optionDescriptions": {
            "inherit": "Use RUBISE's default delivery for this event.",
            "device_default": "Use each gear's default mode, the normal alarm path.",
            "info": "Send as Info per gear's Info ways.",
            "warning": "Send as Warning per gear's Warning ways.",
            "critical": "Send as Critical per gear's Critical ways.",
            "emergency": "Send as Emergency per gear's Emergency ways.",
            "rule_severity": "Use the severity from the Squawk rule or event."
          },
          "receipts": {
            "title": "Companion receipt confirm",
            "description": "Ask the Home Assistant Companion App to confirm the parrot landed. Others show only as taken by Home Assistant.",
            "inherit": "Use gear and history setup",
            "request": "Ask for receipt",
            "disabled": "Don't ask for receipts"
          },
          "sources": {
            "runtime_override": "peek override",
            "device_override": "gear override",
            "language_override": "lingo override",
            "event_default": "event default",
            "safe_fallback": "safe fallback"
          },
          "source": {
            "runtime_override": "Peek override",
            "device_override": "Gear override",
            "language_override": "Lingo override",
            "event_default": "Event default",
            "rule_severity": "Sensor Alert rule",
            "safe_fallback": "Safe fallback",
            "invalid_fallback": "Bad fallback",
            "languageOverrideNamed": "{language} lingo override",
            "deviceOverrideNamed": "{device} gear override"
          }
        },
        "titleField": "Title",
        "messageField": "Message",
        "titleTemplate": {
          "label": "Title mould"
        },
        "bodyTemplate": {
          "label": "Message mould"
        },
        "subtitleField": "Subtitle",
        "imageField": "Parrot pic",
        "imageHelp": "Optional Home Assistant path startin' with /api/ or /local/. RUBISE fetches one image signed in; redirects, odd types and files over 2 MB are refused.",
        "imagePreview": "Pic: {path}",
        "advancedActions": "Optional button labels",
        "primaryAction": "Main button label",
        "secondaryAction": "Second button label",
        "actionLabels": {
          "acknowledge": "I hear ye",
          "arm": "Arm",
          "arm_now": "Arm right now",
          "clear": "Swab",
          "clear_with_pin": "Stand down with PIN",
          "disarm": "Stand down",
          "disarm_with_pin": "Disarm with PIN",
          "false_alarm": "False alarm",
          "false_alarm_with_pin": "False alarm (PIN)",
          "open": "Open button",
          "open_rubise": "Open RUBISE",
          "silence": "Silence button",
          "silence_siren": "Hush siren",
          "silence_siren_with_pin": "Hush siren (PIN)"
        },
        "actionLabelsHelp": "Deed labels saved for supported parrot platforms. Blank inherits defaults.",
        "placeholders": {
          "title": "Fill-in words",
          "description": "Click one to copy. Only listed ones allowed; unknown or risky ones are refused. Use labels like {mode_label}, {alarm_state_label} and {severity_label} for friendly text.",
          "translatedLabels": "Translated labels",
          "translatedLabelsHelp": "For alarm states, modes, severity, snitch kinds, sources, deeds, results and reasons in the picked parrot tongue.",
          "namesAndIds": "Names and IDs",
          "namesAndIdsHelp": "Names and IDs from the event: snitch, deck, crewmate, incident, rule or schedule.",
          "timing": "Timin'",
          "timingHelp": "Readable time slots like {duration_text} and {remaining_text} speak the picked parrot tongue.",
          "rawAdvanced": "Raw old-salt values",
          "rawAdvancedHelp": "Raw slots help with notes or automations but may show stored ids like armed_home.",
          "other": "Other fill-ins",
          "otherHelp": "Extra safe values this parrot event supports."
        },
        "preview": {
          "title": "Peek",
          "action": "Peek message",
          "ok": "Peek OK",
          "invalid": "Bad mould"
        },
        "defaultPreview": "Lingo default",
        "customPreview": "Custom peek",
        "inheritedPreview": "Inherited fallback",
        "devicePreview": "Gear custom peek",
        "resetEvent": "Reset event",
        "resetLanguage": "Reset lingo",
        "resetDevice": "Reset gear",
        "resetAll": "Reset all moulds",
        "sendTest": "Send a trial",
        "testTarget": "Try a target",
        "selectTarget": "Pick a gear or group",
        "testHelp": "Sends a test parrot with sample data. Routin' and severity stay.",
        "testSent": "Test parrot sent.",
        "saved": "Parrot mould buried.",
        "importExport": "Haul in / Ship out",
        "importExportHelp": "Export only custom overrides. Imports are checked before replacin'.",
        "exportTemplates": "Ship out moulds",
        "importTemplates": "Haul in moulds",
        "importJson": "Mould JSON",
        "importInvalidJson": "Mould import must be proper JSON.",
        "loadFailed": "Couldn't load parrot moulds.",
        "updateFailed": "Couldn't update parrot moulds.",
        "resetFailed": "Couldn't reset parrot moulds.",
        "exportFailed": "Mould export flopped.",
        "importFailed": "Mould import flopped.",
        "importSucceeded": "Mould import done.",
        "futureReady": "This event has moulds but may not be sent yet.",
        "emergencyWarning": "SOS, Duress and alarm messages be emergencies. Keep 'em clear.",
        "fallbackChain": "Gear override -> lingo override -> lingo default -> English default -> emergency fallback",
        "statusHelp": "The picked mould follows the fallback chain. Ye bad custom words be ignored at send.",
        "resetOptions": "Reset options",
        "resetOptionsHelp": "Reset removes custom overrides only. Built-ins and safe fallbacks stay.",
        "actions": {
          "save": "Bury override",
          "reset": "Back to the old ways",
          "test": "Send test parrot",
          "import": "Haul in moulds",
          "export": "Ship out moulds",
          "saveLanguageOverride": "Bury lingo override",
          "saveDeviceOverride": "Bury gear override",
          "resetThisEvent": "Reset this event",
          "resetSelectedLanguage": "Reset picked lingo",
          "resetSelectedDevice": "Reset picked gear",
          "resetAllCustomTemplates": "Reset all custom moulds"
        },
        "status": {
          "usingDefault": "Usin' default",
          "unsavedChanges": "Unburied changes",
          "languageOverride": "Custom lingo override on",
          "deviceOverride": "Custom gear override on",
          "deviceAndLanguageOverride": "Gear override on; a lingo one too",
          "inheritsLanguageOverride": "Followin' lingo override",
          "invalidIgnored": "Bad override ignored",
          "languageOverrideActive": "Custom lingo override on",
          "deviceOverrideActive": "Custom gear override on",
          "languageOverrideAvailable": "Lingo override ready"
        },
        "errors": {
          "unknownPlaceholder": "Unknown fill-in",
          "noDevices": "No parrot gear yet. Add some before gear-special words.",
          "saveFailed": "Didn't bury",
          "previewFailed": "Peek flopped"
        },
        "confirmReset": {
          "title": "Reset parrot mould?",
          "body": "Reset to the inherited default? Delivery keeps usin' the fallback chain.",
          "allBody": "Reset all custom moulds? Built-in lingo defaults stay."
        },
        "fallbackOrder": {
          "title": "Fallback order",
          "view": "See fallback order",
          "deviceOverride": "Gear override",
          "languageOverride": "Lingo override",
          "languageDefault": "Lingo default",
          "englishDefault": "English default",
          "emergencyFallback": "Emergency fallback"
        },
        "fallback": {
          "custom": "Usin' custom mould",
          "languageDefault": "Usin' lingo default",
          "englishDefault": "Usin' English default",
          "hardcoded": "Usin' emergency fallback"
        },
        "warnings": {
          "title": "Mould warnin'",
          "saveAnyway": "Bury anyway",
          "ignoreForTemplate": "Ignore fer this mould",
          "insertPlaceholder": "Drop in {placeholder}",
          "missingPlaceholder": {
            "title": "Advised fill-in missin': {placeholder}",
            "description": "This drops in RUBISE's translated alarm state or value, like Triggered, Armed home or Disarmed. Helps folk know why, but skip it if yer words are clearer."
          },
          "emergencyClarity": {
            "title": "Emergency clarity warnin'",
            "description": "This parrot is for SOS, duress, panic or emergencies. Name the emergency clearly with {incident_type}, {source}, {time} or yer own words."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} shows the stored value, not words",
            "description": "This drops the inner value, like armed_home. Use {replacement} for words in their lingo."
          }
        },
        "stateLabels": {
          "title": "State labels",
          "description": "{alarm_state_label}, {mode_label} and {severity_label} use RUBISE's labels in the picked lingo. Raw ones like {mode} stay for old-salt or sniffin' moulds.",
          "triggered": "TRIGGERED!",
          "armedHome": "Armed, home",
          "armedAway": "Armed, ashore",
          "disarmed": "Disarmed, arr",
          "pending": "Holdin' breath",
          "sosTriggered": "SOS / Duress triggered!",
          "sosCleared": "SOS / Duress stood down, all calm"
        },
        "unsaved": {
          "title": "Unburied mould changes",
          "body": "Ye have unburied changes. Bury 'em, chuck 'em, or cancel to keep editin'.",
          "save": "Bury it",
          "discard": "Chuck it",
          "cancel": "Belay"
        },
        "validation": {
          "errorTitle": "Mould blunder",
          "empty_required": "This field is needed for this emergency",
          "unsupported_syntax": "Only plain {name} fill-ins work. Parentheses, brackets, | and ; ain't allowed.",
          "invalid_media_path": "Use a safe Home Assistant /api/ or /local/ pic path",
          "media_placeholders_not_supported": "Pic paths can't hold fill-ins",
          "unknown_placeholder": "Unknown fill-in",
          "sensitive_placeholder": "Touchy fill-ins ain't allowed",
          "too_long": "Text too long",
          "missing_recommended_placeholder": "Advised fill-in missin'",
          "critical_terms_missing": "Emergency moulds must name the emergency",
          "target_required": "Pick a test target",
          "save_failed": "Didn't bury",
          "preview_failed": "Peek flopped",
          "test_failed": "Test flopped",
          "invalid": "Bad mould",
          "raw_duration_seconds": "This uses raw seconds. Use {duration_text} or {remaining_text} to sound natural.",
          "raw_enum_placeholder": "This drops an inner value. Use the *_label one for proper words."
        },
        "testFailed": "Couldn't send the test parrot.",
        "rubise": {
          "deviceDeliveryNote": "This phone uses the RUBISE app. Yer title, text and buttons show as written. Severity only picks critical or emergency; sound, buzz and volume override are for Companion phones.",
          "companionBehavior": "Follows the picked ways: sound, buzz, channel and volume override where the gear allows.",
          "appBehavior": "Shows yer title, text and buttons. Alarm, SOS and duress use the alarm channel, severity picks critical or emergency, and duress stays silent. Phone settings may quiet alerts.",
          "lengthHint": "Over the cloud, RUBISE app phones show up to 128 bytes of title and 512 bytes of text.",
          "actionLengthHint": "Over the cloud, RUBISE app phones show up to 40 characters per button.",
          "titleCut": "Title tops 128 bytes and gets cut over the cloud.",
          "bodyCut": "Text tops 512 bytes and gets cut over the cloud.",
          "speechNote": "Spoken alerts that mustn't name names use yer text only with no person, snitch or deck fill-ins. Else they use stock words.",
          "lockScreenNote": "If a phone hides lock-screen details, the RUBISE app shows yer phone its plain text instead.",
          "previewTitle": "RUBISE app peek: {{device}}",
          "previewSeverity": "Shown as: {{severity}}",
          "severity": {
            "emergency": "Emergency (alarm channel)",
            "critical": "Critical (alarm channel)",
            "high": "High priority",
            "app_default": "App default"
          }
        },
        "textFallback": "With no words of its own, this event borrows yer words for \"{{event}}\"."
      },
      "history": {
        "title": "Ship's Log",
        "heading": "Parrot Log",
        "description": "Recent parrot tries from RUBISE Home Alarm. Kept up to 7 days, swabbed by itself.",
        "retention": "Keep for",
        "retentionDays": "{days} day(s)",
        "retentionHelp": "Parrot history is short-term delivery fixin', not lastin' incident storage.",
        "storeMessagePreview": "Keep message peeks in the log",
        "storeMessagePreviewWarning": "Peeks may hold alarm and household news. Keep off unless ye need to sniff delivery.",
        "receiptThreshold": "Receipt timeout (minutes)",
        "receiptThresholdHelp": "After this long, an accepted phone parrot with no Companion receipt shows as none seen. 5–60 minutes.",
        "retry": "Again!",
        "clearHistory": "Clear parrot log",
        "clearHistoryConfirm": "Clear the parrot log? Alarm History, SOS history, incidents and settings stay.",
        "clearHistoryDone": "Parrot log cleared.",
        "clearHistoryFailed": "Couldn't clear the parrot log.",
        "settingsSaved": "Parrot log setup buried.",
        "settingsFailed": "Couldn't bury parrot log setup.",
        "last24Hours": "Last 24 hours",
        "last2Days": "Last 2 days",
        "last3Days": "Last 3 days",
        "last7Days": "Last 7 days",
        "customRange": "Custom stretch",
        "timeRange": "Time range",
        "destinationDevice": "Destination gear",
        "destinationGroup": "Destination crew",
        "result": "Result",
        "categoryFilter": "Kind",
        "allDevices": "All gear",
        "allGroups": "All crews",
        "allResults": "All results",
        "allCategories": "All kinds",
        "clearFilters": "Clear filters",
        "loadMore": "Load more",
        "noRecords": "No parrot tries in this stretch. Send a test or wait for the next RUBISE event.",
        "noMatches": "No parrots match these filters.",
        "historyUnavailable": "Parrot log unavailable for now. RUBISE can still send parrots.",
        "unknownDestination": "Unknown port o' call",
        "viaGroup": "via {group}",
        "sentAt": "Sent to Home Assistant at {time}",
        "acceptedAt": "Home Assistant took it at {time}",
        "notSent": "Never sent",
        "notAccepted": "Not taken yet",
        "receiptUntil": "waitin' till {time}",
        "viewDetails": "Peek",
        "directDevice": "Direct gear",
        "defaultSeverity": "Gear default",
        "detailTitle": "Parrot {status}",
        "messagePreview": "Message peek",
        "column": {
          "time": "Time",
          "result": "Result",
          "destination": "Destination",
          "reason": "Reason",
          "category": "Kind",
          "delivery": "Delivery",
          "details": "Details"
        },
        "status": {
          "accepted": "Taken aboard",
          "failed": "Flopped",
          "skipped": "Skipped over",
          "pending": "Holdin' breath",
          "interrupted": "Cut short"
        },
        "resultHelp": {
          "accepted": "Home Assistant took the parrot ask.",
          "failed": "RUBISE couldn't send the parrot ask.",
          "skipped": "RUBISE held this parrot back on purpose.",
          "pending": "The parrot ask has no final outcome yet.",
          "interrupted": "RUBISE restarted or reloaded before the outcome was known."
        },
        "category": {
          "alarm_lifecycle": "Alarm life",
          "actionable_alarm": "Alarm with buttons",
          "sos_duress": "SOS / Duress!",
          "sensor_alerts": "Squawks",
          "temporary_access": "Short stay",
          "phone_departure": "Phone departure armin'",
          "system": "Fiddly Bits",
          "test": "Try it"
        },
        "detail": {
          "result": "Result",
          "time": "Time",
          "sendAttemptedAt": "Send try",
          "haAcceptedAt": "Home Assistant took it",
          "deviceDelivery": "Gear delivery confirm",
          "receipt": "Companion receipt",
          "interaction": "Tap",
          "destination": "Destination",
          "originalRoute": "First route",
          "category": "Kind",
          "reason": "Reason",
          "severity": "How dire",
          "deliveryBehavior": "Delivery ways",
          "alarmMode": "Watch snapshot",
          "modeNotificationSeverity": "Watch parrot severity",
          "requestedDeliveryBehavior": "Asked delivery ways",
          "effectiveDeliveryBehavior": "Real delivery ways",
          "effectiveNotificationMode": "Real gear mode",
          "deliveryResolutionSource": "Worked out from",
          "messageEditorScope": "Message Editor reach",
          "language": "Lingo",
          "actionable": "Has buttons",
          "availableActions": "Deeds on offer",
          "authorizationMethod": "Proof method",
          "authorizationResult": "Proof result",
          "authorizationReason": "Proof reason",
          "assignedUser": "Posted crewmate",
          "sourceEvent": "Source event",
          "failureReason": "Why it flopped",
          "messagePreview": "Message peek"
        },
        "authorizationMethods": {
          "secure_device": "Secure gear approval",
          "rubise_pin": "RUBISE PIN",
          "trusted_device": "Gear trusted by ye"
        },
        "authorizationResults": {
          "accepted": "Taken aboard",
          "rejected": "Refused"
        },
        "deviceDelivery": {
          "not_available": "No gear receipt for this target. Home Assistant took it, but RUBISE can't prove the phone showed it.",
          "not_confirmed": "Gear didn't confirm.",
          "confirmed": "Gear confirmed.",
          "failed": "Gear delivery flopped."
        },
        "receiptState": {
          "not_requested": "No receipt asked.",
          "awaiting_receipt": "Waitin' for Companion receipt.",
          "receipt_confirmed": "Companion receipt confirmed.",
          "receipt_confirmed_late": "Companion receipt confirmed late.",
          "receipt_event_unmatched": "Companion receipt seen but unmatched.",
          "no_receipt_observed": "No Companion receipt spotted.",
          "unsupported": "Receipt trackin' ain't offered here."
        },
        "receiptMatch": {
          "device_alias": "matched gear",
          "no_device_id": "matched sans gear id",
          "token_only": "matched by receipt token, arr",
          "fallback_correlation": "matched by parrot data",
          "fallback_content": "matched by parrot content",
          "fallback_message": "matched by parrot message"
        },
        "receiptDiagnosticsTitle": "A recent Companion receipt couldn't be matched.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "The phone sent a receipt RUBISE couldn't match to one parrot.",
          "unmatched_cleared_event": "The phone sent a cleared event RUBISE couldn't match to one parrot.",
          "ambiguous_tokenless_receipt": "The receipt had no token and fit more than one pendin' parrot.",
          "receipt_not_requested": "The event matched a parrot that asked no receipt."
        },
        "interactionState": {
          "none": "No parrot button used.",
          "action_used": "Parrot button used.",
          "notification_cleared": "Parrot cleared."
        },
        "deliveryBehavior": {
          "device_default": "Gear default",
          "info": "Gossip",
          "warning": "Heads up",
          "critical": "Critical, arr",
          "emergency": "Mayday",
          "rule_severity": "Rule severity"
        },
        "notificationMode": {
          "silent": "Mum",
          "vibrate": "Buzz",
          "sound": "Racket"
        },
        "resolutionSource": {
          "message_editor_device": "Message Editor gear override",
          "message_editor_language": "Message Editor lingo override",
          "message_editor_event": "Message Editor event override, yer own",
          "message_editor_device_default": "Message Editor's set device default",
          "message_editor_rule_severity": "Message Editor rule severity, yer own",
          "arm_mode": "Watch incident snapshot",
          "arm_mode_device_default": "Watch device-default rule",
          "device_default": "Parrot gear default",
          "fallback_device_default": "Safe device-default fallback"
        },
        "messageEditorScope": {
          "device": "Device",
          "language": "Lingo",
          "event": "Event"
        },
        "reason": {
          "alarmTriggered": "Alarm triggered by {sensor_name}! All hands!",
          "entryDelay": "Entry delay started fer {sensor_name}",
          "stillTriggeredActivity": "Alarm has been ringin' {minutes} minute(s)",
          "alarmEscalation": "Escalation for the unsolved alarm",
          "sos": "SOS / Duress incident parrot",
          "sensorAlert": "Squawk rule {rule_name}",
          "temporaryAccess": "Short-stay parrot for {user_name}",
          "locationAutoArm": "Phone departure parrot for {profile_name}",
          "test": "Test parrot",
          "system": "System parrot"
        }
      },
      "enableNotifications": "Rouse parrots",
      "enableNotificationsHelp": "Lets RUBISE Home Alarm send parrots to set targets.",
      "noTargets": "No parrot targets set up.",
      "targets": {
        "rubiseApp": "RUBISE App",
        "assignedUser": "Posted to {{user}}",
        "status": {
          "ready": "Ship-shape",
          "disabled": "In the brig",
          "needs_attention": "Needs swabbin'"
        },
        "companionApp": "Companion App"
      },
      "silent": "Mum",
      "vibrate": "Buzz",
      "sound": "Racket",
      "sameAsNotificationMode": "Same as parrot mode",
      "customEventMeta": "Custom event: {{event}}",
      "compatibility": {
        "addTarget": "Add parrot target",
        "addEventOutput": "Add Event Output",
        "targetType": "Target kind",
        "targetTypes": {
          "mobileApp": "Mobile App",
          "html5Push": "Browser Push (HTML5)",
          "notifyEntity": "Notify entity",
          "legacyNotifyService": "Legacy notify service",
          "eventOutput": "Event Output",
          "generic": "Parrot target"
        },
        "payloadProfile": "Payload profile",
        "outputMode": "Output mode",
        "payloadPreset": "Payload preset",
        "capabilityCount": "{{count}} skills",
        "capabilitiesTitle": "Transport skills",
        "capabilitiesHelp": "Setup is limited to what this target can do. Unsupported sound, critical-volume and deed controls aren't applied.",
        "eventOutputSummary": "Fires a privacy-safe Home Assistant event in {{mode}} mode with the {{preset}} payload preset.",
        "eventOutputPrivacy": "Event Outputs send a tight, safe envelope. Never PINs, action tokens, keys or raw notify setup.",
        "capabilityCount_one": "{{count}} skill"
      },
      "notificationLanguage": "Parrot lingo",
      "delivery": "Delivery",
      "deliveryHelp": "This target sends custom events, not phone parrots.",
      "notificationMode": "Parrot mode",
      "notificationModeHelp": "Sets how this gear gets parrots.",
      "escalation": "Escalation",
      "escalationHelp": "Repeat parrots while the alarm's still on.",
      "repeatInterval": "Repeat gap (seconds)",
      "maxRepeats": "Most repeats",
      "maxRepeatsHelp": "0 = repeat till the alarm's no longer on.",
      "escalationOverride": "Escalation mode",
      "virtualAllHelp": "A pretend group of every enabled parrot gear.",
      "builtInGroupHelp": "Built-in crew minded by RUBISE Home Alarm.",
      "customGroupHelp": "Custom parrot target group.",
      "noDevices": "No gear.",
      "noEnabledDevices": "No gear on watch.",
      "customGroups": "Custom crews",
      "customGroupsHelp": "Make reusable parrot groups for rules.",
      "addGroup": "Add crew",
      "editGroup": "Edit crew",
      "addNotificationGroup": "Add parrot group",
      "groupName": "Group name",
      "groupNameRequired": "Yer crew needs a name.",
      "internalKey": "Inner key",
      "builtInFixedKey": "This built-in crew has a fixed key.",
      "members": "Mateys",
      "noTargetsConfigured": "No targets set up.",
      "nobody": "Nary a soul",
      "ruleHelp": "Pick which groups or gear get each event kind.",
      "disabled": "in the brig",
      "enabled": "on watch",
      "notifyGroups": "Groups to tell",
      "individualDevices": "Single gear",
      "stillTriggeredReminder": "Still-triggered activity reminder",
      "stillTriggeredReminderHelp": "After cooldown, nag while the alarm stays triggered. Keep new-snitch doin's needed, or turn off for timed nags.",
      "requireNewSensorEvent": "Need a new squawk",
      "requireNewSensorEventHelp": "When on, nags go only after fresh snitch doin's past the cooldown. Off sends timed nags while triggered.",
      "useWatchdogDelay": "Use trigger timeout as yer cooldown",
      "useWatchdogDelayHelp": "Use the armed mode trigger timeout as the doin's-nag cooldown.",
      "customDelay": "Doin's-nag cooldown (seconds), arr",
      "eventTypes": {
        "alarm_triggered": "Alarm triggered!",
        "entry_delay_started": "Entry delay has begun!",
        "alarm_armed": "Alarm armed",
        "alarm_disarmed": "Alarm stood down",
        "failed_pin": "Wrong PIN",
        "locked_out": "Crewmate locked in the brig",
        "sensor_anomaly": "Snitch oddity",
        "sos_triggered": "SOS / duress",
        "alarm_still_triggered_reminder": "Alarm still triggered (nag, matey)",
        "sensor_offline": "Snitch adrift",
        "sensor_battery_low": "Snitch battery low",
        "sensor_tamper": "Snitch tampered",
        "sensor_alert": "Squawks",
        "armed_with_open_sensors": "Armed with open snitches"
      },
      "messageEvents": {
        "alarmTriggered": "Alarm triggered!",
        "alarmTriggeredActionable": "Alarm triggered, with yer buttons",
        "alarmDisarmed": "Alarm stood down",
        "alarmArmed": "Alarm armed",
        "alarmArmedHome": "Arm home",
        "alarmArmedAway": "Arm away",
        "alarmArmedNight": "Arm night",
        "alarmArmedVacation": "Arm vacation",
        "alarmArmedCustomBypass": "Arm custom skip",
        "alarmPending": "Alarm pendin'",
        "entryDelay": "Entry delay",
        "entryDelayStarted": "Entry delay has begun!",
        "entryDelayStartedActionable": "Entry delay started, with yer buttons",
        "exitDelay": "Exit delay",
        "invalidPin": "Bad PIN",
        "failedPin": "Wrong PIN",
        "pinLockout": "PIN lockout",
        "lockedOut": "System lockout",
        "sensorAlert": "Snitch squawk",
        "zoneAlert": "Deck squawk",
        "sosIncidentCreated": "SOS incident made",
        "sosIncidentCreatedActionable": "SOS incident raised, with yer buttons",
        "sosIncidentCleared": "SOS incident stood down",
        "duressIncidentCreated": "Duress incident made",
        "duressIncidentCreatedActionable": "Duress incident raised, with yer buttons",
        "duressIncidentCleared": "Duress incident cleared",
        "sosTriggered": "SOS / Duress triggered!",
        "reminderAlarmActive": "Alarm still on, a friendly nag",
        "alarmStillTriggeredReminder": "Alarm still triggered, a fresh nag",
        "alarmStillTriggeredReminderActionable": "Alarm still triggered nag, with yer buttons",
        "alarmStillActive": "Alarm still on",
        "alarmEscalation": "Alarm raised higher",
        "sosStillActiveReminder": "SOS still on, a friendly nag",
        "sosStillActiveReminderActionable": "SOS still on nag, with yer buttons",
        "duressStillActiveReminder": "Duress still on, a friendly nag",
        "duressStillActiveReminderActionable": "Duress still on nag, with yer buttons",
        "sosEscalation": "SOS escalation",
        "duressEscalation": "Duress escalation",
        "reminderSensorOpen": "Snitch still open reminder",
        "sensorAnomaly": "Snitch oddity",
        "sensorOffline": "Snitch adrift",
        "sensorBatteryLow": "Snitch battery low",
        "sensorTamper": "Snitch tamper",
        "rfBridgeSensorEvent": "RF Bridge snitch event",
        "rfBridgeWarning": "RF Bridge warnin'",
        "esphomePanelCommandResult": "ESPHome panel reports back, arr",
        "vacationScheduleRun": "Vacation schedule run",
        "alarmSchedulerRun": "Alarm scheduler run",
        "actionScheduleRun": "Deed schedule run",
        "phoneDepartureQuickArmPrompt": "Phone departure Quick Arm ask",
        "smartArmConfirmation": "Smart Arm confirm",
        "phoneDepartureArmSuccess": "Phone departure armed the ship",
        "phoneDepartureArmBlocked": "Phone departure arm blocked, arr",
        "phoneDepartureArmFailed": "Phone departure arm flopped",
        "phoneDepartureArmSkipped": "Phone departure arm skipped, matey",
        "armRequestAlreadyArmed": "Arm ask, already armed",
        "notificationActionResult": "Parrot button result",
        "alarmActionDisarmAccepted": "Alarm disarm accepted",
        "alarmActionDisarmRejected": "Alarm disarm rejected",
        "entryDelayActionDisarmAccepted": "Entry delay disarm taken, arr",
        "entryDelayActionDisarmRejected": "Entry delay disarm turned down, matey",
        "sosActionClearAccepted": "SOS clear accepted",
        "sosActionClearRejected": "SOS clear rejected",
        "sosActionAcknowledgeAccepted": "SOS heard accepted",
        "sosActionAcknowledgeRejected": "SOS heard rejected",
        "notificationActionExpired": "Parrot button expired",
        "notificationActionNoLongerApplies": "Parrot button no longer fits",
        "alarmActionSilenceAccepted": "Siren hush accepted",
        "alarmActionSilenceRejected": "Siren hush rejected",
        "armedWithOpenSensors": "Armed with open snitches",
        "userAbsenceStarted": "Gone ashore",
        "userAbsenceEnded": "Back aboard",
        "tagUsed": "Tag used"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Sent when the alarm triggers, all hands.",
        "alarm_triggered_actionable": "Sent when the alarm triggers with buttons on.",
        "alarm_disarmed": "Sent when the alarm stands down.",
        "alarm_armed": "Sent when the alarm be armed.",
        "alarm_armed_home": "Sent when Home mode arms.",
        "alarm_armed_away": "Sent when Away mode arms.",
        "alarm_armed_night": "Sent when Night mode arms.",
        "alarm_armed_vacation": "Sent when Vacation mode arms.",
        "alarm_armed_custom_bypass": "Sent when Custom Bypass mode arms.",
        "alarm_pending": "Sent durin' entry or exit delay.",
        "entry_delay": "Sent when entry delay starts, arr.",
        "entry_delay_started": "Sent when a guarded snitch starts entry delay before the full alarm.",
        "entry_delay_started_actionable": "Sent when entry delay starts with buttons on.",
        "exit_delay": "Sent when exit delay starts, arr.",
        "invalid_pin": "Sent when some landlubber types a bad PIN.",
        "failed_pin": "Sent when a PIN try flops.",
        "pin_lockout": "Sent durin' PIN lockout.",
        "locked_out": "Sent when the system locks out.",
        "sensor_alert": "Sent when a Squawk rule fires.",
        "zone_alert": "Sent when a Zone Alert rule squawks, arr.",
        "sos_incident_created": "Sent when an SOS mayday incident be raised.",
        "sos_incident_created_actionable": "Sent when an SOS emergency is made with buttons on.",
        "sos_incident_cleared": "Sent when an SOS incident be stood down.",
        "duress_incident_created": "Sent when a duress PIN or source be used.",
        "duress_incident_created_actionable": "Sent when a duress incident is made with buttons on.",
        "duress_incident_cleared": "Sent when a duress incident be stood down.",
        "sos_triggered": "Sent when SOS or duress be triggered.",
        "reminder_alarm_active": "Sent while the alarm's still on with reminders on.",
        "alarm_still_triggered_reminder": "Sent while the alarm stays triggered with reminders on.",
        "alarm_still_triggered_reminder_actionable": "Sent while the alarm stays triggered, reminders with buttons.",
        "alarm_still_active": "Sent while the alarm stays on.",
        "alarm_escalation": "Sent when escalation fires as the alarm stays triggered.",
        "sos_still_active_reminder": "Sent while an SOS incident stays on with reminders on.",
        "sos_still_active_reminder_actionable": "Sent while SOS stays on, reminders with buttons.",
        "duress_still_active_reminder": "Sent while a duress incident stays on with reminders on.",
        "duress_still_active_reminder_actionable": "Sent while duress stays on, reminders with buttons.",
        "sos_escalation": "Sent when SOS escalation fires as an incident stays on.",
        "duress_escalation": "Sent when duress escalation fires as a duress incident stays on.",
        "reminder_sensor_open": "Sent when a watched snitch stays open.",
        "sensor_anomaly": "Sent when RUBISE reports a snitch oddity.",
        "sensor_offline": "Sent when an MQTT snitch reports adrift or stays mum past its watch time.",
        "sensor_battery_low": "Sent when an MQTT snitch reports a low battery.",
        "sensor_tamper": "Sent when an MQTT snitch reports tamperin'.",
        "rf_bridge_sensor_event": "Sent for RF Bridge snitch doin's.",
        "rf_bridge_warning": "Sent for RF Bridge warnin's.",
        "esphome_panel_command_result": "Sent when an ESPHome panel reports back, arr.",
        "vacation_schedule_run": "Sent when a vacation schedule runs, arr.",
        "alarm_scheduler_run": "Sent when an alarm schedule runs, arr.",
        "action_schedule_run": "Sent when a deed schedule runs.",
        "phone_departure_quick_arm_prompt": "Sent to the departure gear when a profile asks for Quick Arm.",
        "smart_arm_confirmation": "Sent to phones that can arm when a Smart Arm trigger needs a confirm.",
        "phone_departure_arm_success": "Sent when a phone departure arm works, huzzah.",
        "phone_departure_arm_blocked": "Sent when a phone departure arm is blocked, like when already armed.",
        "phone_departure_arm_failed": "Sent when a phone departure arm fails checks.",
        "phone_departure_arm_skipped": "Sent when a departure profile skips armin' or askin'.",
        "arm_request_already_armed": "Sent when an arm ask is refused as it's already armed.",
        "notification_action_result": "Sent after a parrot button is accepted or rejected.",
        "alarm_action_disarm_accepted": "Sent to the tapper when parrot disarm works.",
        "alarm_action_disarm_rejected": "Sent to the tapper when parrot disarm is rejected.",
        "entry_delay_action_disarm_accepted": "Sent to the tapper when entry-delay disarm works.",
        "entry_delay_action_disarm_rejected": "Sent to the tapper when entry-delay disarm is rejected.",
        "sos_action_clear_accepted": "Sent to the tapper when SOS clear works.",
        "sos_action_clear_rejected": "Sent to the tapper when SOS clear is rejected.",
        "sos_action_acknowledge_accepted": "Sent to the tapper when SOS heard works.",
        "sos_action_acknowledge_rejected": "Sent to the tapper when SOS heard is rejected.",
        "notification_action_expired": "Sent when a no-PIN parrot button expired.",
        "notification_action_no_longer_applies": "Sent when a button no longer fits the alarm or incident.",
        "alarm_action_silence_accepted": "Sent to the tapper when hushin' the siren works.",
        "alarm_action_silence_rejected": "Sent to the tapper when hushin' the siren flops.",
        "armed_with_open_sensors": "Sent when the alarm arms with a door, porthole or contact open.",
        "user_absence_started": "Sent to the away mate's phones when the absence starts or its end changes. The until-text fill-in reads \"until\" plus the end time, or \"until someone ends your absence\".",
        "user_absence_ended": "Sent to their phones when the absence ends or expires.",
        "tag_used": "Sent to the captains when some matey uses a tag that be set to tell 'em."
      },
      "actionable": {
        "title": "Has buttons",
        "description": "Optional parrot buttons for alarm and SOS/Duress. Parrots stay as they are while off.",
        "defaultOff": "Off by default. Rouse only for trusted mobile app gear. PIN deeds are checked against the live alarm or SOS state on tap.",
        "enable": "Rouse parrot buttons",
        "enableHelp": "Lets RUBISE add secure deed buttons to picked phone parrots.",
        "secureDevice": {
          "title": "Guarded deed say-so",
          "description": "Pick the ship-wide default for alarm deeds. Gear postin', profile, skill and per-deed overrides live in Credential Manager.",
          "globalPolicy": "Ship-wide guarded-deed rule",
          "policies": {
            "rubise_pin": "RUBISE PIN",
            "secure_device": "Secure gear approval",
            "secure_device_with_pin_fallback": "Secure gear, with PIN fallback"
          },
          "policyHelp": {
            "rubise_pin": "Keep the old inline RUBISE PIN way, matey.",
            "secure_device": "Offer only a one-use secure nod button to ready posted personal gear.",
            "secure_device_with_pin_fallback": "Prefer secure gear nod; fall back to the old PIN way when it ain't ready."
          },
          "profiles": {
            "personal": "Personal",
            "shared_alarm_interface": "Alarm Helm",
            "notification_only": "Parrot Only"
          },
          "unassigned": "Stray",
          "configured": "Secure approval rigged",
          "notConfigured": "PIN or parrot only",
          "openCredentialManager": "Mind gear postin's",
          "sosUnchanged": "SOS heard and clear keep their PIN or trusted-gear rules."
        },
        "openUri": "Open RUBISE URI",
        "openUriHelp": "URI the Open RUBISE deed uses, like /lovelace or a dashboard path.",
        "openRubise": "Show yer Open RUBISE button",
        "requireUnlock": "Need gear unlock where offered",
        "expiration": "Max button age (seconds)",
        "expirationHelp": "0 means no time limit, or 60 to 604800 seconds. The button is one-use and works only while the same incident, alarm state, gear postin' and leave hold.",
        "display": {
          "title": "Parrot button looks",
          "description": "How alarm and SOS button parrots show on phones. Replace modes only change the visible one; old PIN deeds stay.",
          "mode": "Button parrot show mode",
          "compatibility": "Compatibility mode",
          "compatibilityDescription": "Keep today's parrot ways. Widest fit and the default.",
          "replace_per_incident": "Replace per incident",
          "replace_per_incidentDescription": "One visible button parrot per alarm or SOS incident. Delay, triggered, reminder and escalation updates replace the old one where apps allow.",
          "clear_then_replace": "Clear then replace",
          "clear_then_replaceDescription": "Clear the old incident parrot before sendin' the new one. Only if Replace per incident misbehaves on Android.",
          "warning": "Only changes looks. PIN deeds from old parrots still need a valid PIN and check the live alarm or SOS state."
        },
        "alarm": {
          "title": "Alarm-ringin' buttons",
          "description": "Adds safe buttons to alarm parrots. Disarm always asks a PIN and takes the normal alarm way.",
          "enable": "Rouse alarm buttons",
          "enableHelp": "Add deeds to alarm triggered parrots.",
          "disarmWithPin": "Show yer Disarm with PIN button",
          "silenceSiren": "Hush siren (alarm stays triggered; RUBISE panels go quiet and automations get an event)",
          "falseAlarm": "Mark false alarm (disarms and logs it as false)",
          "reminderActions": "Buttons on alarm reminders",
          "pinSafety": "Disarm from a parrot never skips PIN check or lockout. Old PIN deeds still run against the live state."
        },
        "entryDelay": {
          "title": "Entry delay buttons",
          "description": "Adds safe buttons to entry-delay warnin's, sent before the full alarm.",
          "enable": "Rouse entry delay buttons",
          "enableHelp": "Add deeds to entry-delay warnin' parrots.",
          "disarmWithPin": "Show yer Disarm with PIN button",
          "pinSafety": "Entry-delay disarm always asks a PIN and takes the normal way. Old PIN buttons work only when state and PIN allow."
        },
        "sos": {
          "title": "SOS / Duress buttons",
          "description": "Adds heard, clear and open to SOS/Duress parrots. Clear stays ruled by policy.",
          "enable": "Rouse SOS / Duress buttons",
          "enableHelp": "Add deeds to SOS/Duress incident parrots.",
          "acknowledge": "Show Acknowledge button",
          "acknowledgePolicy": "Heard rules",
          "acknowledgePolicyHelp": "Pick whether acknowledgin' from a parrot needs an admin PIN.",
          "clear": "Show Clear button",
          "clearPolicy": "Clear rules",
          "clearPolicyHelp": "Pick how a parrot may clear a live incident.",
          "trustedDevices": "Trusted clearin' gear",
          "trustedDevicesHelp": "Only picked phones can clear without admin PIN. Use sparin'ly.",
          "noMobileDevices": "No mobile app parrot gear set up.",
          "reminderActions": "Buttons on SOS / Duress reminders",
          "safety": "Silent duress stays calm on normal screens. Admin-PIN SOS deeds last for the current incident; trusted no-PIN ones stay with their own."
        },
        "confirmations": {
          "title": "Deed result confirms",
          "description": "After a parrot button, RUBISE can try to send a confirm back to the gear that tapped.",
          "enable": "Rouse result confirms",
          "enableHelp": "Confirms go only to the actin' gear and never carry PIN text.",
          "accepted": "Send accepted confirms",
          "rejected": "Send rejected confirms",
          "expired": "Send expired or no-longer-fits confirms",
          "silentDuressStyle": "Silent duress confirm style",
          "silentDuressStyleHelp": "Pick how much detail to send when a silent duress deed works.",
          "bestEffort": "Confirms are best-try. A failed one never undoes the deed.",
          "styles": {
            "none": "No confirm",
            "generic": "Plain confirm",
            "full": "Full emergency detail"
          }
        },
        "policies": {
          "no_pin": "No PIN",
          "admin_pin": "Admin PIN needed",
          "trusted_device_no_pin": "Trusted gear, no PIN",
          "disabled": "In the brig"
        }
      },
      "groups": {
        "builtin": {
          "all": "All gear",
          "securityAdmin": "Security Captain"
        }
      },
      "notifyGroupsLabel": "Groups to tell",
      "modes": {
        "silent": "Mum",
        "vibrate": "Buzz",
        "sound": "Racket"
      },
      "enumLabels": {
        "results": {
          "ok": "Aye!",
          "success": "Huzzah",
          "failure": "Flop",
          "failed": "Flopped",
          "error": "Blunder",
          "accepted": "Taken aboard",
          "rejected": "Refused",
          "expired": "Gone stale",
          "cancelled": "Called off",
          "canceled": "Cancelled",
          "no_longer_applies": "No longer fits"
        },
        "reasons": {
          "invalid_pin": "Bad PIN",
          "pin_required": "PIN needed",
          "code_required": "Code needed",
          "locked_out": "Locked in the brig",
          "lockout": "Locked in the brig",
          "permission_denied": "Leave denied",
          "not_allowed": "No leave",
          "already_disarmed": "Already stood down",
          "already_armed": "Already armed",
          "backend_error": "Backend blunder",
          "ha_unavailable": "Home Assistant unavailable",
          "open_sensors": "Open snitches",
          "location_fix_unconfirmed": "Whereabouts couldn't be confirmed"
        },
        "sources": {
          "rf_bridge": "RF Bridge Mast",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant entity",
          "manual": "Hand",
          "keypad": "Keypad",
          "smart_card": "Smart Alarm Card",
          "card_gesture": "Card gesture",
          "esphome": "ESPHome",
          "esphome_panel": "ESPHome panel",
          "pin": "PIN",
          "service": "Service",
          "test": "Try it",
          "manual_test": "Config panel test"
        },
        "incident_types": {
          "sos": "SOS",
          "duress": "Duress",
          "emergency": "Mayday",
          "sos_incident": "SOS incident",
          "duress_incident": "Duress incident",
          "alarm_notification": "Alarm parrot"
        }
      }
    },
    "mqtt": {
      "title": "MQTT Bridge",
      "description": "Bridge RUBISE Home Alarm state, events, commands and snitch events through Home Assistant MQTT.",
      "general": {
        "enable": "Enable MQTT bridge",
        "status": "MQTT status",
        "baseTopic": "Base topic",
        "baseTopicHelp": "Default topic prefix. Old custom topics stay.",
        "qos": "QoS",
        "qosHelp": "MQTT quality of service: 0, 1 or 2."
      },
      "publishing": {
        "title": "Publishin'",
        "availability": "Publish availability",
        "availabilityTopic": "Availability topic",
        "state": "Publish state",
        "stateTopic": "State topic",
        "status": "Publish rich status",
        "statusTopic": "Status topic",
        "events": "Publish events",
        "eventTopic": "Event topic",
        "sensorActivity": "Publish snitch doin's",
        "sensorActivityHelp": "Publishes tidied snitch doin's only when on.",
        "retainState": "Keep state retained",
        "retainStateHelp": "Keeps the latest plain alarm state for new subscribers.",
        "retainStatus": "Keep status retained",
        "retainStatusHelp": "Keeps the latest rich status JSON for new subscribers.",
        "retainEvents": "Keep events retained"
      },
      "commands": {
        "title": "Commands",
        "enable": "Enable command topic",
        "enableHelp": "Lets MQTT payloads ask arm/disarm/status through the usual PIN checks.",
        "commandTopic": "Command topic",
        "requireCode": "Ask PIN for commands",
        "requireCodeHelp": "Advised. PINs are never logged or published.",
        "allowArmWithoutCode": "Allow arm without PIN",
        "allowArmWithoutCodeHelp": "Only when PIN requirement is off.",
        "allowDisarmWithoutCode": "Allow disarm without PIN",
        "allowDisarmWithoutCodeHelp": "Strongly frowned on unless broker and network are fully trusted.",
        "publishResults": "Publish command results",
        "publishResultsHelp": "Publishes accepted/denied without showin' PINs.",
        "commandResultTopic": "Command result topic",
        "allowedSources": "Allowed sources",
        "allowedSourcesHelp": "Comma-split source names. Empty allows any."
      },
      "sensors": {
        "title": "MQTT Snitches",
        "enableGeneric": "Enable plain snitch event topic",
        "enableGenericHelp": "Takes tidied JSON snitch events on the set topic.",
        "sensorEventTopic": "Snitch event topic",
        "allowUnknown": "Allow unknown snitches",
        "allowUnknownHelp": "Unknown MQTT snitches log only when this or auto-promote is on.",
        "autoPromote": "Auto-promote unknown snitches",
        "autoPromoteHelp": "Makes Sensor Manager records for new MQTT sensor IDs.",
        "ignoreRetained": "Ignore retained snitch events",
        "ignoreRetainedHelp": "Advised. Retained MQTT snitch messages shouldn't usually ring alarms.",
        "enableBindings": "Enable MQTT snitch bindings",
        "enableBindingsHelp": "Subscribe to Sensor Manager MQTT state-topic bindings for minded snitches."
      },
      "tagReaders": {
        "help": "MQTT Tag Readers take scans from set topics. A reader spots the matey first; any alarm deed still goes the usual RUBISE way.",
        "safety": "Unknown readers and keys are ignored. Retained MQTT scans are refused and don't count as failed PIN tries.",
        "saved": "MQTT tag reader buried.",
        "deleted": "MQTT tag reader sunk.",
        "saveFailed": "Couldn't bury MQTT tag reader.",
        "deleteFailed": "Couldn't sink MQTT tag reader.",
        "noTopic": "No topic set",
        "lastScan": "Last scan: {{time}}",
        "defaultName": "MQTT tag reader",
        "readerIdentity": "Reader ID",
        "scanFormat": "Comin' scan shape",
        "authenticationBehavior": "Proof ways",
        "safetyTiming": "Safety and timin'",
        "name": "Reader name",
        "nameHelp": "Friendly name shown in RUBISE Home Alarm.",
        "topic": "MQTT topic",
        "topicHelp": "Exact topic this reader publishes scans to.",
        "payloadFormat": "Payload shape",
        "payloadFormatHelp": "Pick if the reader sends the key as plain text or in JSON. Plain text takes the whole payload as the key.",
        "payloadFormats": {
          "plain": "Plain text",
          "json": "JSON"
        },
        "jsonPath": "JSON path",
        "jsonPathHelp": "The JSON field holdin' the tag or UID.",
        "format": "Key shape",
        "formatHelp": "How RUBISE reads this reader's key value.",
        "formats": {
          "mqttUid": "MQTT UID",
          "nfcUid": "NFC UID",
          "rfidUid": "RFID UID",
          "externalUid": "External UID"
        },
        "normalization": {
          "label": "UID tidyin'",
          "raw": "Raw",
          "upperHex": "Uppercase hex",
          "lower": "Lowercase text",
          "stripSeparators": "Strip separators",
          "help": "Tidy scanned keys before matchin' known aliases."
        },
        "operationMode": "Reader mode",
        "modes": {
          "authenticatePending": "Prove pendin' deed",
          "identityOnly": "Just identify",
          "directAction": "Do it now"
        },
        "pendingActionHelp": "A good scan grants one Smart Alarm Card deed for 30 seconds. Minded panels may show the deed first, then ask for a scan.",
        "identityOnlyHelp": "Scans spot a known key but don't change the alarm.",
        "directActionHelp": "Scans can ask for the picked deed via the usual alarm line.",
        "authenticationPolicy": "Auth rules",
        "authenticationPolicyHelp": "Pick if a tag alone will do or this reader wants a PIN too.",
        "authPolicies": {
          "tagOnly": "Tag only",
          "tagThenPin": "Tag then PIN"
        },
        "directAction": "Do it now",
        "modeReview": "This reader be set to “{{chosen}}” here before, but she still works as “{{current}}”. Which one d'ye want?",
        "useMode": "Use: {{mode}}",
        "trustLimit": "Reader trust be too low for this mode. Scans be refused or only tell who the person be.",
        "directActionSelectHelp": "Deed to ask for in Direct action mode.",
        "directActions": {
          "none": "No direct deed",
          "armHome": "Arm home",
          "armAway": "Arm away",
          "armNight": "Arm night",
          "disarm": "Stand down"
        },
        "cooldown": "Scan cooldown seconds",
        "cooldownHelp": "Ignore repeat scans of one key on this reader for this long.",
        "trust": {
          "trusted": "Trusted",
          "untrusted": "Shifty",
          "enrollmentOnly": "Enrollin' only"
        },
        "deleteReader": "Sink reader",
        "empty": "No MQTT tag readers rigged yet.",
        "add": "Add MQTT tag reader",
        "subscriptionCount": "{{count}} tag reader subscription(s)"
      },
      "diagnostics": {
        "title": "MQTT Diagnostics",
        "description": "Peek at bridge health, subscriptions, caught bytes, bindin' picks and the snitch line without changin' alarm state.",
        "bridgeHealth": "Bridge health",
        "bridge": "MQTT bridge",
        "bridgeEnabled": "Bridge on",
        "haMqtt": "Home Assistant MQTT",
        "subscriptions": "All subscriptions",
        "bindingSubscriptions": "Snitch bindin' topics",
        "tagSubscriptions": "Tag Reader topics",
        "commandSubscription": "Command subscription",
        "lastMessage": "Last MQTT message",
        "activeBindings": "MQTT snitch bindings",
        "topic": "Topic",
        "expectedActive": "Expected active/open",
        "expectedInactive": "Expected idle/shut",
        "lastResult": "Last tally",
        "inspect": "Inspect",
        "listenNext": "Listen nearby",
        "testPayload": "Test payload",
        "openSensor": "Open Snitches",
        "noBindings": "No MQTT state bindings rigged.",
        "liveInspector": "Live message spyglass",
        "listening": "Listenin'",
        "notListening": "Not listenin'",
        "scope": "Listenin' reach",
        "scopeConfigured": "Rigged bindin' traffic",
        "scopeBinding": "Picked bindin' and nearby topics",
        "scopeAllRubise": "All RUBISE base-topic traffic",
        "scopeTopic": "One topic",
        "binding": "Snitch bindin'",
        "duration": "Length",
        "startListening": "Start listenin'",
        "stopListening": "Stop listenin'",
        "clear": "Swab notes",
        "listeningUntil": "Short listener stops at {{time}}.",
        "noEvents": "No MQTT messages in these notes yet.",
        "dryRun": "Dry run",
        "simulateRetained": "Judge as retained",
        "evaluate": "Judge",
        "wouldAccept": "This payload would pass.",
        "wouldReject": "This payload would be refused.",
        "noPublishNoAlarm": "This test publishes no MQTT and touches neither snitch nor alarm.",
        "rawPayload": "Raw payload",
        "escapedPayload": "Escaped payload",
        "hexPreview": "Hex bytes",
        "payloadLength": "Payload length",
        "normalizedPayload": "Tidied payload",
        "expectedValues": "Expected values",
        "mappingResult": "Map result",
        "pipelineResult": "Snitch line",
        "submittedToPipeline": "Sent to the usual alarm snitch line",
        "notSubmittedToPipeline": "Not sent",
        "overviewHelp": "Peek at snitch binding subscriptions, latest map results and safe payload notes.",
        "openDiagnostics": "Open notes",
        "generatedCommands": "Copy-ready test commands",
        "windowsCmd": "Windows Command Prompt",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Windows Command Prompt keeps single quotes. Use -m OPEN, not -m 'OPEN', or the apostrophes join the MQTT payload.",
        "retained": "retained",
        "notRetained": "not retained",
        "qos": "QoS",
        "durationMinutes": "{{count}} min",
        "bindingMatched": "Matched bindin' {{id}}",
        "noBindingMatched": "No bindin' matched this topic",
        "closestTopic": "Closest set topic: {{topic}}",
        "sensitivePayloadHidden": "Touchy payload hidden",
        "identicalRepeated": "{{count}} twin refused messages seen; shown as one capped note.",
        "loadFailed": "Couldn't load MQTT notes.",
        "listenFailed": "Couldn't start MQTT notes listener.",
        "stopFailed": "Couldn't stop MQTT notes listener.",
        "evaluateFailed": "Couldn't judge this MQTT payload.",
        "clearFailed": "Couldn't swab MQTT notes.",
        "health": {
          "healthy": "Shipshape",
          "never_received": "Waitin' for first message",
          "repeated_unmapped_payloads": "Payloads not mapped",
          "subscription_missing": "Not subscribed",
          "binding_conflict": "Topic clash",
          "sensor_disabled": "Snitch brigged",
          "binding_disabled": "Bindin' brigged"
        },
        "results": {
          "observed": "Seen",
          "accepted": "Taken aboard",
          "rejected": "Refused",
          "passed": "Passed muster",
          "failed": "Flopped",
          "changed": "Changed",
          "unchanged": "Unchanged",
          "submitted": "Sent",
          "presentation_only": "Show only",
          "not_reached": "Not reached",
          "not_run_dry_test": "Not run in dry test",
          "ignored": "Ignored",
          "absent": "Away"
        },
        "reasons": {
          "invalid_payload": "Couldn't decode or parse the payload.",
          "payload_not_mapped": "The tidied value matches none of this bindin's set values.",
          "sensor_id_mismatch": "The shared-topic sensor ID belongs to another bindin'.",
          "retained_message_ignored": "The retained-message safety rule refused this one.",
          "topic_not_matched": "The topic don't exactly match any set bindin'.",
          "internal_error": "The snitch line flopped safely.",
          "state_field_absent": "No state field (like battery-only news), so the snitch state stays.",
          "duplicate_state": "The snitch repeated its old state.",
          "retrigger_suppressed": "A twin event inside the repeat window.",
          "auto_clear": "The snitch went clear after its clear delay.",
          "retained_state_only": "A retained message set the state without triggerin'."
        },
        "stages": {
          "message_received": "Message caught",
          "binding_match": "Topic matched bindin'",
          "binding_enabled": "Bindin' on",
          "payload_decode": "UTF-8 decode",
          "retained_policy": "Retained-message rule",
          "payload_parse": "Payload parse",
          "sensor_id_match": "Shared-topic sensor ID",
          "normalization": "Tidyin'",
          "payload_mapping": "Payload map",
          "activity_coalescing": "Log bunchin'",
          "sensor_pipeline": "Canonical snitch line",
          "payload_size": "Payload size",
          "state_field": "State field"
        }
      },
      "discovery": {
        "title": "Findin' / Old Salt",
        "enable": "Enable MQTT findin'",
        "enableHelp": "Publish extra MQTT discovery setups for outsiders or second Home Assistants.",
        "prefix": "Findin' prefix",
        "publishAlarmPanel": "Publish alarm panel findin'",
        "publishBinarySensors": "Publish known snitch binary findin'",
        "managedSensorSources": "Minded snitch sources",
        "managedSensorSourcesHelp": "MQTT Discovery shows RUBISE Home Alarm minded snitches: RF Bridge, MQTT, ESPHome, HA entity-bound and hand-added.",
        "sourceMqtt": "MQTT snitches",
        "sourceRfBridge": "RF Bridge snitches",
        "sourceEsphome": "ESPHome snitches",
        "sourceHaEntity": "HA entity-bound snitches",
        "sourceManual": "Custom / hand snitches",
        "publishSensorActivity": "Publish per-snitch state topics",
        "publishSensorActivityHelp": "Needed so MQTT discovery binary sensors get ON/OFF.",
        "retainDiscovery": "Retain findin' setups",
        "retainDiscoveryHelp": "Advised so outsiders keep findin' setup across relinks.",
        "warning": "MQTT Discovery is for outside MQTT folk or second Home Assistants. On the same HA it may make twin entities.",
        "alarmPanelUnavailable": "Alarm findin' is off while commands still need guarded PIN ways. It's only safe with MQTT commands on and arm/disarm both allowed without PINs.",
        "statusWarning": "Findin' warnin': {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "Alarm panel findin' skipped ({{value}}).",
          "binary_sensor_state_topics_disabled": "Snitch findin' is on but per-snitch state topics are off, so found snitches won't update.",
          "skipped_rf_bridge_duplicates": "RF Bridge snitches skipped to dodge twins: {{value}}.",
          "stale_discovery_clear_failed": "Couldn't swab old findin' setups.",
          "discovery_publish_failed": "Findin' setups that failed to publish: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Test publish",
        "reload": "Reload MQTT bridge",
        "publishDiscovery": "Publish findin' now",
        "clearDiscovery": "Swab findin' setups"
      },
      "warnings": {
        "security": "MQTT commands can control the alarm. Only enable command topics on a trusted broker and network.",
        "commands": "Disarm commands should need a PIN. Never publish retained command messages.",
        "retainedEvents": "Retained events can muddle subscribers. Leave off unless ye know ye need it."
      },
      "status": {
        "available": "ready",
        "unavailable": "MQTT off sailing",
        "disabled": "in the brig",
        "subscriptions": "{{count}} live subscriptions",
        "lastError": "Last blunder: {{error}}"
      },
      "errors": {
        "reloadFailed": "MQTT bridge reload flopped.",
        "testPublishFailed": "MQTT test publish flopped.",
        "discoveryPublishFailed": "MQTT findin' publish flopped.",
        "discoveryClearFailed": "MQTT findin' swab flopped."
      }
    },
    "zonePolicy": {
      "off": "Off",
      "instant": "At once",
      "delay": "{{seconds}} s to disarm",
      "unassignedWarning": "No deck: on in every watch, with each watch's own delay. Pick one in Decks.",
      "autoZone": "RUBISE put {{sensor}} on the {{zone}} deck when it first sang out.",
      "changeZone": "Change deck"
    },
    "mqttWizard": {
      "title": "Add MQTT snitch",
      "steps": {
        "ecosystem": "Gear kind",
        "listen": "Listen",
        "confirm": "Aye!",
        "details": "Name",
        "import": "Pick gear",
        "done": "Done",
        "protect": "Guard",
        "test": "Try it"
      },
      "ecosystemIntro": "Where does the snitch send MQTT messages from? RUBISE fills in topic and values for ye.",
      "inputOff": "MQTT snitch input is off, so MQTT snitches can't reach the alarm yet.",
      "presets": {
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Zigbee snitches through Zigbee2MQTT. Ye can haul 'em all in at once too."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Tasmota switches and inputs wired to a door, porthole or motion contact."
        },
        "tasmota_rf": {
          "name": "Tasmota RF bridge",
          "description": "433 MHz snitches caught by a Sonoff RF Bridge runnin' Tasmota."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "ESPHome binary sensors publishin' to MQTT."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Shelly door, porthole and motion snitches and Shelly inputs."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "433 MHz snitches caught by an OpenMQTTGateway."
        },
        "rtl_433": {
          "name": "rtl_433",
          "description": "Snitches caught by an rtl_433 radio."
        },
        "generic": {
          "name": "Other gear",
          "description": "Any other gear: enter the topic to listen to."
        }
      },
      "fields": {
        "baseTopic": "Zigbee2MQTT base topic",
        "baseTopicHelp": "Usually zigbee2mqtt.",
        "learnTopic": "Topic to listen to",
        "learnTopicHelp": "Like home/garage/#. A whole-broker wildcard is barred.",
        "device": "Device",
        "topic": "Topic",
        "stateField": "State field",
        "code": "Code",
        "sensorType": "Snitch kind",
        "name": "Name",
        "sensorId": "Sensor ID",
        "sensorIdHelp": "Lowercase letters, numbers and underscores.",
        "protection": "Guardin'",
        "advanced": "Old Salt",
        "health": "Health reportin'"
      },
      "actions": {
        "turnOnInput": "Switch on MQTT snitch input",
        "advanced": "Rig it by hand instead",
        "importDevices": "Haul gear in",
        "listen": "Start listenin'",
        "listenAgain": "Listen again",
        "stop": "Belay",
        "back": "Go back",
        "next": "Onward",
        "swap": "Swap the two values",
        "useSecondCode": "Use it",
        "add": "Add snitch",
        "saving": "Buryin'…",
        "refresh": "Squint again",
        "importSelected": "Haul in {{count}}",
        "addAnother": "Add another",
        "walkTest": "Run a full walk test",
        "finish": "Finish"
      },
      "listening": "Listenin'… {{seconds}} s left",
      "listenEnded": "Listenin' stopped",
      "triggerNow": {
        "zigbee2mqtt": "Now poke the snitch: open the door or porthole, walk past the motion eye, or press the button.",
        "tasmota": "Now poke the snitch: open the door or porthole, or press the button.",
        "tasmota_rf": "Now poke the snitch: open the door or press the remote. RF snitches repeat their code; that's normal.",
        "esphome": "Now poke the snitch: open the door or porthole, or walk past the motion eye.",
        "shelly": "Now poke the snitch: open the door or porthole, or walk past the motion eye.",
        "openmqttgateway": "Now poke the snitch: open the door or press the remote.",
        "rtl_433": "Now poke the snitch: open the door or press the remote.",
        "generic": "Now poke the snitch. Gear that speaks shows below."
      },
      "waiting": "Waitin' on the snitch…",
      "nothingHeard": "Heard nothin'. Check the gear kind and listen again.",
      "codeLabel": "Code {{code}}",
      "badges": {
        "likely": "Most likely",
        "bothStates": "Both states seen",
        "messages": "{{count}} messages",
        "alreadyAdded": "Already aboard",
        "messages_one": "{{count}} message"
      },
      "values": {
        "open": "Open",
        "closed": "Shut",
        "wet": "Wet",
        "dry": "Dry",
        "detected": "Spotted",
        "clear": "Swab",
        "active": "On watch",
        "inactive": "Snoozing"
      },
      "autoClears": "Clears by itself after {{seconds}} s",
      "secondCode": "Another code ({{code}}) came right after. If this door snitch has split open and shut codes, use it as the shut one.",
      "doOpposite": "Now do the opposite (shut the door or porthole) so RUBISE can prove both states.",
      "confirmed": "Both states proven.",
      "unconfirmedNote": "Only one state seen. Ye can carry on, but check the values first.",
      "willTurnOnInput": "MQTT snitch input switches on when ye bury.",
      "readiness": {
        "title": "Afore ye start",
        "allReady": "MQTT is linked and snitch input is on.",
        "blocked": {
          "haMqtt": "Home Assistant's MQTT integration ain't set up, so RUBISE can't hear any MQTT gear.",
          "broker": "Home Assistant can't reach yer MQTT broker right now.",
          "input": "MQTT snitch input is off, so MQTT snitches can't reach the alarm yet."
        },
        "haMqtt": {
          "label": "Home Assistant MQTT integration",
          "help": "Add the MQTT integration (say with the Mosquitto broker add-on) in Settings → Devices & services.",
          "fix": "Set up MQTT"
        },
        "broker": {
          "label": "Linked to the MQTT broker",
          "help": "Check the broker runs and the MQTT integration's address, username and password are right.",
          "fix": "Open MQTT setup"
        },
        "input": {
          "label": "RUBISE MQTT snitch input",
          "help": "Switches on the MQTT bridge and per-snitch bindings."
        }
      },
      "protect": {
        "intro": "How should this snitch guard yer home? The line under each pick shows what it does in each arm mode.",
        "introHazard": "Smoke, leak and CO snitches usually send ye a parrot any time instead of soundin' the burglar alarm.",
        "notify": "Tell me any time",
        "notifyHelp": "Never sounds the alarm. Parrots {{group}} whenever it triggers, armed or not.",
        "none": "No deck",
        "noneHelp": "Not advised: the snitch counts in every arm mode, with that mode's own entry delay.",
        "noneWarning": "With no deck this snitch is live in every arm mode: {{summary}}.",
        "suggested": "Suggested",
        "noTargets": "Nobody's in {{group}} yet, so parrots would fly nowhere. Add a phone in Notifications.",
        "noAlarmType": "Buttons and remotes never sound the alarm; use 'em in Orders."
      },
      "test": {
        "sensorAlertsOn": "Sensor Alerts were off, now on, so hazard parrots can fly.",
        "trigger": {
          "stateful": "Now open and shut it once. RUBISE shows here when it hears.",
          "moment": "Now trigger it once. RUBISE shows here when it hears."
        },
        "triggerMany": "Poke each snitch once. Each gets a tick when RUBISE hears it.",
        "received": "Got: {{state}}",
        "message": "a message",
        "waiting": "Waitin' on the snitch…",
        "policyNotify": "It tells {{group}} any time and never sounds the alarm.",
        "policyDelay": "{{mode}}: ye have {{seconds}} s to disarm before the alarm sounds.",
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
      "loadingDevices": "Readin' the Zigbee2MQTT gear list…",
      "noDevices": "No supported Zigbee2MQTT snitches found.",
      "importIntro": "Pick snitches to add. Each gets its state field, open/shut values, availability and battery set up.",
      "done": "{{count}} snitch(es) added.",
      "errors": {
        "generic": "The MQTT snitch couldn't be rigged.",
        "nameRequired": "Enter a name.",
        "idFormat": "Use lowercase letters, numbers and underscores for the sensor ID.",
        "noActiveValue": "No value caught for the triggered state.",
        "nothingSelected": "Pick at least one gizmo.",
        "mqtt_unavailable": "The MQTT bridge ain't runnin'. Switch it on in MQTT Manager first.",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT didn't answer. Check the base topic and that it's runnin'.",
        "invalid_base_topic": "The base topic ain't valid.",
        "topic_required": "Enter a topic to listen to.",
        "topic_too_broad": "That topic hears the whole broker. Narrow it.",
        "invalid_topic": "The topic ain't valid.",
        "binding_overlap": "Another snitch already uses this topic and value.",
        "sensor_id_exists": "A snitch with this ID be aboard.",
        "unknown_preset": "Mystery gear kind.",
        "ha_mqtt_not_set_up": "Home Assistant's MQTT integration ain't set up. Add it in Settings → Devices & services first.",
        "broker_disconnected": "Home Assistant ain't linked to the MQTT broker. Check broker and MQTT integration.",
        "mqtt_bridge_off": "MQTT snitch input is off. Switch it on first.",
        "unknown_zone": "That deck be gone. Pick another.",
        "invalid_protection": "Pick how the snitch should guard yer home."
      }
    },
    "mqttManager": {
      "title": "MQTT Bottle Post",
      "subtitle": "Rig the extra MQTT Bridge for state publishin', secure commands, snitch event intake, per-snitch bindings and Discovery.",
      "getStarted": {
        "title": "Get goin' with MQTT snitches",
        "description": "A few steps from no MQTT to snitches guardin' yer home.",
        "status": {
          "haMqtt": "Home Assistant's MQTT integration ain't set up",
          "broker": "Broker cut off"
        },
        "steps": {
          "haMqtt": "Home Assistant MQTT integration",
          "broker": "Linked to the MQTT broker",
          "input": "MQTT snitch input on",
          "sensors": "MQTT snitches added: {{count}}",
          "zones": "Snitches in a deck: {{count}} of {{total}}"
        },
        "help": {
          "haMqtt": "Add the MQTT integration in Settings → Devices & services.",
          "broker": "Check the broker runs and the MQTT integration can log in.",
          "input": "Switches on the MQTT bridge and per-snitch bindings.",
          "sensors": "Guided riggin' listens while ye poke each snitch.",
          "zones": "A snitch with no deck counts in every arm mode."
        },
        "fix": {
          "haMqtt": "Set up MQTT",
          "broker": "Open MQTT setup",
          "zones": "Open Decks"
        }
      },
      "sensorsTab": {
        "description": "Snitches reportin' over MQTT, with their health. Add 'em here or in Sensors.",
        "add": "Add MQTT snitch",
        "importZigbee2mqtt": "Haul in from Zigbee2MQTT",
        "inputOff": "MQTT snitch input is off, so MQTT snitches are ignored.",
        "turnOn": "Turn on",
        "listTitle": "MQTT snitches",
        "summary": "Snitches: {{sensors}} · Online: {{online}} · Offline: {{offline}} · Need a squint: {{attention}}",
        "empty": "No MQTT snitches yet. Use Add MQTT sensor.",
        "online": "Aboard",
        "offline": "Overboard",
        "silent": "Mum",
        "tamper": "Meddlin'",
        "battery": "Battery {{value}}%",
        "batteryLow": "Low battery {{value}}%",
        "state": "State: {{value}}",
        "lastMessage": "Last message: {{value}}",
        "listen": "Listen",
        "edit": "Edit in Sensors",
        "genericTitle": "Old salt: shared snitch event topic",
        "healthTitle": "Snitch health",
        "healthHelp": "Online state, battery and silence of MQTT snitches.",
        "healthSensors": "MQTT snitches",
        "lowBatteryCount": "Low battery",
        "open": "Open MQTT snitches"
      },
      "commandsProtocol": {
        "title": "Command shape",
        "help": "Pick what the command topic takes.",
        "strict": "Strict (RUBISE)",
        "compatible": "Lenient",
        "strictHelp": "Every arm or disarm needs a request ID and expiry time. Repeats and late ones are refused. For yer own automations and RUBISE gear.",
        "compatibleHelp": "Takes what standard MQTT alarm keypads send: plain ARM_AWAY or DISARM, or JSON with command and code. For Home Assistant's MQTT alarm panel, Alarmo-style keypads and wall tablets.",
        "compatibleRisk": "Anyone who can publish to this topic can try commands. Disarm always needs a code here, and wrong codes count toward PIN lockout. Guard yer broker with a username and password.",
        "payloadNames": "Command names (leave empty for the usual)",
        "actions": {
          "arm_away": "Arm away",
          "arm_home": "Arm home",
          "arm_night": "Arm night",
          "arm_vacation": "Arm vacation",
          "arm_custom_bypass": "Arm custom skip",
          "disarm": "Stand down"
        },
        "haExample": "Home Assistant MQTT alarm panel",
        "shellExample": "Command line test",
        "stateNames": "State names on the state topic",
        "stateNamesHelp": "Leave empty to publish Home Assistant's state names (armed_away, disarmed…). Set one only if yer keypad wants another.",
        "disarmNeedsCode": "In lenient mode, disarmin' always needs a code."
      },
      "modern": {
        "summary": "MQTT workin' tally",
        "section": "MQTT Manager section",
        "subscriptions": "Subscriptions",
        "attention": "Needs swabbin'",
        "overviewDescription": "Check bridge health, publishin', comin'-in controls and safety at a glance.",
        "bridgeHealth": "Bridge health",
        "bridgeHealthHelp": "Home Assistant MQTT availability and the current RUBISE link tally.",
        "outbound": "Goin'-out publishin'",
        "outboundHelp": "State and event channels RUBISE publishes.",
        "inbound": "Comin'-in skills",
        "inboundHelp": "Commands, snitch events, bindings and key readers RUBISE takes.",
        "security": "Guard stance",
        "securityHelp": "Big-guns guards and extra findin' ways.",
        "attentionHelp": "Setup or runtime matters worth a squint.",
        "noAttention": "No MQTT setup warnin's to mind.",
        "publishingDescription": "Pick which RUBISE state and event streams publish and how retained state goes.",
        "commandsDescription": "Steer the alarm via a trusted MQTT command topic through the usual approval line.",
        "sensorsDescription": "Catch tidied snitch events and mind per-snitch MQTT state bindings.",
        "tagReadersDescription": "Mind trusted MQTT key readers without showin' key values.",
        "discoveryDescription": "Publish extra Home Assistant MQTT Discovery entities and pick fit minded snitch sources.",
        "advancedDescription": "Inspect the live schema, topic register and safe payload samples.",
        "schemaHelp": "Current RUBISE MQTT schema and topic register.",
        "editReader": "Edit reader",
        "collapseReader": "Fold reader setup"
      },
      "sections": {
        "overview": "Crow's Nest",
        "publishing": "Publishin'",
        "commands": "Commands",
        "sensors": "Snitches",
        "tagReaders": "Tag Readers",
        "diagnostics": "Ship's surgeon",
        "discovery": "Discovery",
        "advanced": "Old Salt",
        "help": "Lend a Hand"
      },
      "fields": {
        "securityEvents": "Publish guard events",
        "integrationEvents": "Publish integration events",
        "schema": "MQTT schema",
        "topicSummary": "Topic tally",
        "commandExample": "Command sample",
        "sensorEventExample": "Snitch event sample"
      },
      "warnings": {
        "mqttUnavailable": "For MQTT, rig Home Assistant's MQTT integration with a broker, then hit Reload MQTT bridge here.",
        "commandTopicEnabled": "MQTT commands can control the alarm. Only with a trusted broker and network.",
        "commandsWithoutPin": "No-PIN commands are less safe. Ask PIN unless the source is fully trusted.",
        "disarmWithoutPin": "Disarm without PIN is unsafe unless broker and network are strictly trusted.",
        "genericSensorEvents": "Plain MQTT snitch events join the usual alarm snitch line.",
        "unknownSensors": "Unknown MQTT snitches are allowed. Check source names and IDs.",
        "autoPromoteSensors": "Auto-promote can make minded snitches from new MQTT IDs.",
        "retainEvents": "Retained events can muddle subscribers and should stay off.",
        "discoveryEnabled": "MQTT Discovery is old salt stuff and may make twins on this Home Assistant."
      },
      "actions": {
        "openMqttManager": "Open MQTT Manager",
        "openSensors": "Rig snitch bindings in Sensors"
      },
      "status": {
        "bridge": "MQTT Bridge",
        "baseTopic": "Base topic",
        "stateTopic": "State topic",
        "commandTopic": "Command topic",
        "genericSensorTopic": "Plain snitch topic",
        "sensorBindings": "Snitch bindings",
        "discovery": "Discovery",
        "reloaded": "MQTT bridge reload asked.",
        "testPublished": "MQTT test publish asked.",
        "discoveryPublished": "MQTT findin' publish asked.",
        "discoveryCleared": "MQTT findin' swab asked."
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
        "actionFailed": "MQTT deed flopped."
      }
    },
    "alarmCard": {
      "title": "Alarm Helm",
      "description": "List the RUBISE card resource, copy dashboard moulds and mind fallbacks for bare cards.",
      "sections": {
        "appearance": {
          "title": "Fallback card looks",
          "description": "Set how the RUBISE custom alarm card shows on dashboards."
        },
        "content": {
          "title": "Fallback dashboard stuff",
          "description": "Pick how much snitch detail the card shows."
        },
        "keypad": {
          "title": "Fallback keypad and PIN",
          "description": "Set how the card asks for and shows the PIN."
        },
        "setup": {
          "title": "Smart card riggin'",
          "description": "List the custom card resource and check hand riggin' tips."
        },
        "manual": {
          "title": "Hand riggin'",
          "description": "Copy the resource URL or card YAML to rig it yerself."
        }
      },
      "setupGuidance": {
        "title": "Riggin' tips",
        "description": "List the resource, restart or reload Home Assistant, then add and rig each RUBISE card in the card editor.",
        "perCard": "Each card can have its own layout, size, theme, keypad ways and snitch view.",
        "globalFallback": "Global settings are only fallbacks. Per-card ones win."
      },
      "templates": {
        "title": "Card moulds",
        "description": "Copy a startin' YAML for different dashboard kinds.",
        "standard": "Standard dashboard card",
        "mobile": "Mobile wee card",
        "wall": "Tablet / wall panel card",
        "monitor": "Snitch watch card",
        "compatibility": "Fit-in card",
        "copy": "Copy YAML",
        "copied": "Copied"
      },
      "everyday": {
        "description": "Defaults for every RUBISE card. A card can override 'em in its editor."
      },
      "globalFallback": {
        "title": "Global fallbacks",
        "description": "Used only when a RUBISE card sets nothin' of its own. Rig each card in the editor for per-gear layouts.",
        "advanced": "Old salt fallbacks"
      },
      "smartSetup": {
        "title": "Smart RUBISE Home Alarm Card",
        "description": "List the RUBISE card resource, then restart or reload Home Assistant before addin' the card to yer dashboard.",
        "resource": {
          "title": "Card resource",
          "register": "List Smart Card resource",
          "check": "Check resource",
          "installed": "Installed",
          "missing": "Missin'",
          "reloadRequired": "Listed",
          "manualRequired": "Hand setup needed",
          "unknown": "Who knows",
          "registered": "Listed",
          "refreshNotice": "Resource listed. Restart or reload Home Assistant before addin' the RUBISE card in the dashboard editor.",
          "reloadNotice": "Restart or reload Home Assistant before addin' the RUBISE card in the dashboard editor.",
          "refreshHelp": "If the card ain't in the picker, restart or reload Home Assistant and reopen the dashboard editor.",
          "refreshButton": "Reload Home Assistant",
          "refreshConfirm": "Reload Home Assistant now? Unburied dashboard edits may be lost."
        },
        "suggestions": {
          "title": "Setup tips",
          "expert": {
            "title": "Old Salt",
            "description": "List the card resource, then add the card to any dashboard by hand."
          },
          "recommended": {
            "title": "Advised",
            "description": "Use the RUBISE smart card as yer main alarm card. Add it to Overview by hand after listin' the resource. Hide the default Home Assistant alarm card if ye want just one."
          },
          "compatibility": {
            "title": "Compatibility",
            "description": "Use both. Keep the default Home Assistant alarm card and add the RUBISE one beside it."
          }
        },
        "manual": {
          "title": "Hand card setup",
          "subtitle": "Resource URL and sample YAML for hand setup.",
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
        "title": "Alarm Helm",
        "description": "List the RUBISE card resource, restart or reload Home Assistant, then add and rig each card in the dashboard card editor.",
        "guidance": "Each card can have its own layout, size, theme, keypad ways and snitch view. Card settings come first."
      }
    },
    "notificationDependencyHealth": {
      "notifications": "{{count}} parrot routes are hit by removed gear. Check restorin' or swap routes.",
      "sos": "{{count}} SOS delivery or trusted-gear links are hit by removed gear. Guard power needs a hand nod.",
      "recipes": "{{count}} Smart Arm parrot or Quick Arm links are hit by removed gear.",
      "action": "Check removed gear",
      "sos_one": "{{count}} SOS delivery or trusted-gear link is hit by removed gear. Guard power needs a hand nod."
    }
  },
  "history": {
    "title": "Ship's Log",
    "subtitle": "Event log · snitch doin's · replay",
    "panelFailed": "Alarm History panel failed to load",
    "loading": "Hoistin'...",
    "failedToLoad": "Failed to load",
    "failedToLoadData": "Failed to load data",
    "retry": "Again!",
    "refresh": "Squint again",
    "csvLabel": "CSV",
    "exportCsv": "Export CSV",
    "print": "Scrawl it",
    "choosePrint": "Pick what to print",
    "theme": "Colours",
    "appearance": "Looks",
    "navigation": "History view",
    "search": "Hunt the log",
    "searchPlaceholder": "Hunt names, deeds, snitches, modes and results",
    "colorMode": "Light and dark mode",
    "themeFamily": "Colour theme",
    "eventColors": "Event colours",
    "appearancePreview": {
      "title": "Looks peek",
      "alarm": "Alarm spark",
      "sensor": "Snitch doin's",
      "user": "Crew deed"
    },
    "appearanceDescriptions": {
      "family": "Changes panel faces, borders, accents, charts and picked controls, not what events mean.",
      "semantic": "Keeps alarm, snitch and crew colours apart so kinds stand out.",
      "themed": "Uses the theme colour for event accents, keepin' labels, icons and readable text."
    },
    "eventColorModes": {
      "semantic": "Keep kind colours",
      "themed": "Match picked theme"
    },
    "noDataTitle": "No data yet",
    "noDataDetail": "Events show here as yer alarm gets used.",
    "newActivity": "New alarm doin's spotted",
    "dismiss": "Shoo",
    "tabs": {
      "timeline": "Voyage line",
      "timelineShort": "Time",
      "alarms": "Alarms",
      "alarmsShort": "Alrm",
      "sensors": "Snitches",
      "sensorsShort": "Sens",
      "users": "Motley Crew",
      "usersShort": "Crewmate",
      "heatmap": "Heatmap",
      "heatmapShort": "Heat",
      "maintenance": "Upkeep",
      "maintenanceShort": "Upkeep"
    },
    "date": {
      "today": "Today"
    },
    "common": {
      "unknown": "Who knows",
      "unknownMode": "Mystery mode",
      "unknownSensor": "Mystery snitch",
      "unknownAction": "mystery deed",
      "eventSingular": "{{count}} event",
      "eventPlural": "{{count}} events",
      "triggerSingular": "{{count}} trigger",
      "triggerPlural": "{{count}} triggers",
      "itemSingular": "{{count}} matchin' item",
      "itemPlural": "{{count}} matchin' items",
      "itemForDaySingular": "{{count}} matchin' item this day",
      "itemForDayPlural": "{{count}} matchin' items this day",
      "noEvents": "All quiet, no events"
    },
    "themes": {
      "light": "Light",
      "dark": "Dark",
      "system": "Fiddly Bits"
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
      "disarmed": "Disarmed, arr",
      "armed_home": "Home",
      "armed_away": "Away at sea",
      "armed_night": "Night",
      "armed_vacation": "Vacation",
      "armed_custom_bypass": "Custom skip",
      "triggered": "TRIGGERED!",
      "pending": "Holdin' breath",
      "arming": "Battenin' down"
    },
    "contexts": {
      "instant": "At once",
      "triggered": "TRIGGERED!"
    },
    "results": {
      "success": "success",
      "failure": "flop",
      "blocked": "blocked",
      "warn": "warnin'",
      "cancelled": "cancelled"
    },
    "actions": {
      "arm_home": "Guard Home",
      "arm_away": "Guard Away",
      "arm_night": "Night Watch",
      "arm_vacation": "Shore Leave Watch",
      "arm_custom_bypass": "Arm Custom Bypass",
      "disarm": "Stand down",
      "set_pin": "Set a PIN",
      "set_delays": "Set Delays",
      "failed_pin": "Wrong PIN",
      "locked_out": "System Lockout",
      "locked": "Rejected (system locked)",
      "command_pin_cancelled": "PIN entry called off",
      "history_purge_recoverable": "History purged",
      "history_cleanup": "History swabbed",
      "history_restore": "History restored",
      "history_recovery_deleted": "Rescue snapshot sunk",
      "history_settings_update": "History setup updated",
      "armed_with_open_sensors": "Armed with open snitches",
      "entry_delay_started": "Entry delay has begun!",
      "configuration_updated": "Setup updated",
      "configuration_auto_configured": "Snitch rigged by itself",
      "configuration_created": "Setup item made",
      "configuration_deleted": "Setup item sunk",
      "tag_run": "Tag used"
    },
    "timeline": {
      "filters": {
        "trigger": "Alarm spark",
        "trigger_event": "Triggered snitch",
        "sensor": "Snitch event",
        "user": "Arm / Stand down",
        "system": "Fiddly Bits"
      },
      "types": {
        "trigger": "Alarm Trigger",
        "trigger_event": "Triggered Sensor",
        "sensor": "Sensor Event",
        "user": "Crew Deed",
        "system": "System Event"
      },
      "openCalendar": "Open calendar",
      "calendar": "Calendar",
      "noMatchingEvents": "No events fit these filters.",
      "replay": "Replay",
      "session": "Session",
      "details": {
        "mode": "Mode",
        "sensor": "Snitch",
        "events": "Events",
        "closed": "Shut",
        "zone": "Deck",
        "context": "Context",
        "id": "ID",
        "type": "Kind",
        "event": "Event",
        "state": "State",
        "time": "Time",
        "user": "Crewmate",
        "action": "Deed",
        "result": "Result",
        "details": "Details"
      }
    },
    "alarms": {
      "noTriggers": "No alarm triggers logged yet.",
      "noSubEvents": "No sub-events logged."
    },
    "sensors": {
      "noActivity": "No snitch doin's logged yet."
    },
    "users": {
      "noActivity": "No crew doin's logged yet.",
      "correctPinLockout": "Right PIN - lockout enforced",
      "failedAttemptBefore": "{{count}} failed try before the right code",
      "failedAttemptsBefore": "{{count}} failed tries before the right code",
      "timestamp": "Timestamp",
      "userId": "User ID",
      "details": "Details",
      "pinEntered": "PIN typed",
      "digits": "{{count}} digits",
      "note": "Note",
      "validPinRejected": "Valid PIN refused - system lockout on",
      "unknown": "Who knows",
      "pinFailures": "PIN flops",
      "episode": "episode {{number}}",
      "attemptSingular": "{{count}} try",
      "attemptPlural": "{{count}} tries",
      "lockedDuration": "locked {{duration}}",
      "noLockout": "no lockout",
      "failedAttempts": "Failed tries",
      "systemLocked": "System locked",
      "duringLockout": "While lockout",
      "correctPin": "Right PIN",
      "accessRejected": "Access refused",
      "correctPinBadge": "RIGHT PIN"
    },
    "heatmap": {
      "noData": "No snitch data for the heatmap.",
      "activeSensors": "Busy snitches",
      "activeInRange": "Live in range",
      "events": "Events",
      "anomalies": "Oddities",
      "trackedAnalytics": "Tracked tallies",
      "hiddenRows": "Stowaway rows",
      "days": "{{count}} days",
      "sensor": "Snitch",
      "showAllAnalytics": "Show all tally rows",
      "showAllAnalyticsHelp": "Include tracked tally rows even if the snitch never stirred in range.",
      "hide": "Hide",
      "hideFromHeatmap": "Hide from heatmap",
      "noActivityInRange": "No snitches stirred in the picked {{days}} days. Use Show all analytics rows to see older tracked ones.",
      "eventSingular": "{{count}} event",
      "eventPlural": "{{count}} events",
      "noEvents": "no events",
      "anomaly": "Oddity",
      "status": {
        "current": "Current",
        "inactive": "Snoozing",
        "removed": "Cast off",
        "history_only": "History only",
        "analytics_only": "Tallies only",
        "hidden": "Stowed away"
      },
      "lastSeen": "Last sighted",
      "avgInterval": "Avg gap",
      "samples": "Samples",
      "pattern": "Pattern",
      "activeDays": "Workin' days",
      "totalEvents": "Total events",
      "stateBreakdown": "State split",
      "lessThanOneDay": "< 1 day",
      "avgDays": "{{count}} days",
      "inRange": "{{count}} in range"
    },
    "maintenance": {
      "title": "Log upkeep",
      "description": "Swab old doin's, set keep times and rescue recent upkeep. Timeline stays the main view.",
      "adminPin": "Admin PIN",
      "adminPinAction": "Admin PIN for guarded deeds",
      "adminPinActionHelp": "Needed to bury setup, swab, purge shown history or restore snapshots. Peeks need no PIN.",
      "pinRequired": "Enter an admin PIN to run this guarded deed.",
      "retention": {
        "title": "Keep rule",
        "description": "Pick how long RUBISE keeps history and rescue snapshots. Locked to 30 days or more, but guard events can be kept forever with -1.",
        "security": "Guard event keep days",
        "foreverHint": "-1 keeps guard events forever. Else 30 days or more.",
        "minimumHelp": "At least 30 days.",
        "sensorActivity": "Snitch doin's keep days",
        "heatmap": "Heatmap tally keep days",
        "recovery": "Rescuable purge days",
        "recoveryHelp": "At least 30 days. Rescue snapshots expire by this keep rule, not by hand here.",
        "flushInterval": "Bury history every (seconds)",
        "flushIntervalHelp": "2-60 seconds; default 10. A power cut may lose unburied info history. Guard counters and receipts are buried at once.",
        "mergeInterval": "Blend history every (minutes)",
        "mergeIntervalHelp": "1-1440 minutes; default 15. Journal saves carry on during blends.",
        "rfLearningHelp": "These gaps apply to RF learnin' too. History keep don't sink RF trainin' data."
      },
      "heatmapDisplay": {
        "title": "Heatmap display",
        "description": "Pick which tally rows show in the Heatmap without sinkin' history or snitch tallies.",
        "explanation": "The Heatmap now shows snitches active in the picked range. Hidden rows only hide from view; history and tallies stay till keep cleanup takes 'em.",
        "analyticsRetentionHelp": "Heatmap tally keep follows the rule above, apart from the 7/14/30 day view range.",
        "hiddenTitle": "Hidden heatmap rows",
        "hiddenEmpty": "No heatmap rows hidden.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Unstow"
      },
      "counts": {
        "visibleEvents": "Shown events",
        "alarmTriggers": "Alarm triggers",
        "sensorActivity": "Snitch doin's",
        "sensorProfiles": "Snitch profiles",
        "internalDiagnostics": "Inner notes",
        "visible_events": "Shown events",
        "activity_days": "Doin's days",
        "activity_events": "Doin's events",
        "user_activity_days": "Crew doin's days",
        "user_events": "Crew events",
        "alarm_triggers": "Alarm triggers",
        "alarm_trigger_events": "Trigger events",
        "sensor_stats": "Snitch profiles",
        "activity_sessions": "Doin's sessions",
        "heatmap_analytics": "Heatmap tallies",
        "security_events": "Guard events"
      },
      "scopes": {
        "sensorActivity": "Snitch doin's",
        "sensorActivityHelp": "Removes old snitch doin's rows from Timeline and Sensors.",
        "heatmapAnalytics": "Heatmap tallies",
        "heatmapAnalyticsHelp": "Removes old snitch profile tallies from Heatmap.",
        "securityEvents": "Guard events",
        "securityEventsHelp": "Includes alarm triggers and crew/admin audit rows. Only for deliberate upkeep."
      },
      "cleanup": {
        "title": "Swabbin' mate",
        "description": "Peek at old records before swabbin'. A rescue snapshot is made before anythin' goes.",
        "olderThan": "Remove records older than days",
        "olderThanHelp": "At least 14 days. Peek first to see exactly what goes.",
        "securityWarning": "Guard history is audit-touchy. Include only if ye truly mean to swab old alarm and crew records.",
        "confirmSecurity": "I get this swab includes guard events.",
        "fullWarning": "This swab would remove all shown History. Only if ye truly want a purge-like clean.",
        "confirmFull": "I get this swab removes all shown History."
      },
      "purge": {
        "title": "Rescuable purge",
        "description": "Clear shown History at once, keepin' a rescue snapshot for the set window.",
        "warning": "This hides current History at once. A rescue snapshot is kept a while so ye can restore it from here.",
        "confirm": "I get this clears shown History now.",
        "confirmHelp": "The rescue snapshot stays till the keep rule expires it.",
        "quotaTitle": "Monthly purge cap",
        "quotaHelp": "{{remaining}} of {{limit}} rescuable purges left for {{month}}.",
        "quotaBlocked": "The monthly rescuable purge cap is hit. No new purge snapshots till next month."
      },
      "preview": {
        "title": "Peek",
        "cutoff": "{{total}} item(s) would be hit, older than {{days}} days.",
        "total": "{{total}} item(s) would be hit."
      },
      "recovery": {
        "title": "Rescue copies",
        "description": "Snapshots are made before rescuable purge or swab and expire by themselves.",
        "snapshotTitle": "Snapshot {{id}}",
        "created": "Made {{time}}",
        "expires": "Expires {{time}}",
        "additiveHelp": "Restore adds: it blends rescued rows into current History without replacin' newer ones.",
        "retentionManagedHelp": "Snapshots go only by the keep rule, not from here.",
        "empty": "No rescue snapshots."
      },
      "actions": {
        "saveSettings": "Bury keep setup",
        "previewCleanup": "Peek swab",
        "runCleanup": "Run swab",
        "previewPurge": "Peek purge",
        "purgeVisible": "Purge shown history",
        "restoreSnapshot": "Restore snapshot",
        "restoreMerge": "Restore blend",
        "restoreReplace": "Restore swap",
        "deleteSnapshot": "Sink snapshot"
      },
      "messages": {
        "settingsSaved": "History setup buried.",
        "purgeComplete": "Shown history purged; rescue is ready.",
        "cleanupComplete": "History swab done.",
        "restoreComplete": "Rescue snapshot restored.",
        "snapshotDeleted": "Rescue snapshot sunk.",
        "heatmapSensorUnhidden": "Heatmap row restored."
      },
      "errors": {
        "noHass": "Home Assistant API ain't ready.",
        "loadFailed": "Couldn't load history upkeep data.",
        "saveFailed": "Couldn't bury history setup.",
        "previewFailed": "Couldn't peek at the upkeep deed.",
        "purgeFailed": "Couldn't purge shown history.",
        "cleanupFailed": "Couldn't run the swab.",
        "restoreFailed": "Couldn't restore the rescue snapshot.",
        "deleteFailed": "Couldn't sink the rescue snapshot.",
        "heatmapDisplayFailed": "Couldn't update heatmap setup."
      }
    },
    "calendar": {
      "previousMonth": "Last month",
      "nextMonth": "Next month",
      "close": "Shut it",
      "latest": "Freshest",
      "activeDaySingular": "{{count}} busy day this month",
      "activeDayPlural": "{{count}} busy days this month",
      "noActivityThisMonth": "No doin's this month",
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
      "stop": "Belay",
      "noEvents": "Nothin' to replay."
    },
    "printDialog": {
      "title": "Print {{title}}",
      "description": "Pick days and item kinds before the print peek is made.",
      "allDays": "All days",
      "latest7": "Latest 7 days",
      "latest30": "Latest 30 days",
      "clearDays": "Clear days",
      "allTypes": "All {{type}}",
      "clearTypes": "Clear {{type}}",
      "daysHelp": "Trim the chest to just the dates ye want on paper.",
      "typesHelp": "Keep only the row kinds that matter for this report.",
      "noFilters": "This tab has no extra print filters, so the whole view prints.",
      "cancel": "Belay",
      "print": "Scrawl it",
      "defaultRecentNote": "Defaultin' to the latest 7 days to keep the peek light. Pick all days for the full log.",
      "allRowsSummary": "All rows from this tab",
      "allDaysSummary": "all days",
      "allTypesSummary": "all item kinds",
      "unableToPrepare": "Couldn't ready print filters",
      "printFailed": "Print flopped",
      "noDataForView": "No data for this view.",
      "documentTitle": "Alarm History - {{title}}",
      "eventLog": "RUBISE Home Alarm event log",
      "printed": "Printed {{time}}",
      "rows": "Rows: {{count}}",
      "footer": "Made by the RUBISE Home Alarm History panel."
    },
    "printDatasets": {
      "timeline": "Voyage line",
      "alarms": "Alarms",
      "sensors": "Snitches",
      "users": "Motley Crew",
      "heatmap": "Heatmap ({{days}} days)",
      "days": "Days",
      "itemTypes": "Item kinds",
      "timelineItemTypes": "Timeline item kinds",
      "alarmItemTypes": "Alarm item kinds",
      "sensorEventTypes": "Snitch event kinds",
      "userActionTypes": "Crew deed kinds",
      "daysColumns": "Days / columns",
      "sensorStatus": "Snitch status",
      "triggerSummary": "Trigger tally",
      "anomalySensors": "Odd snitches",
      "activeSensors": "Busy snitches",
      "idleSensors": "Idle snitches",
      "statusAnomaly": "Oddity",
      "statusActive": "On watch",
      "statusIdle": "Idle"
    },
    "csv": {
      "ts": "Timestamp",
      "type": "Kind",
      "title": "Title",
      "start": "Start",
      "mode": "Mode",
      "initialSensor": "First snitch",
      "eventTs": "Event timestamp",
      "eventSensor": "Event snitch",
      "zone": "Deck",
      "context": "Context",
      "day": "Day",
      "sensorId": "Sensor ID",
      "sensorName": "Snitch name",
      "sensorType": "Snitch kind",
      "event": "Event",
      "state": "State",
      "userId": "User ID",
      "userName": "Crewmate name",
      "action": "Deed",
      "result": "Result",
      "details": "Details",
      "time": "Time",
      "sensor": "Snitch",
      "id": "ID",
      "total": "All told",
      "lastSeen": "Last sighted",
      "status": "How she fares"
    }
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 ALARM TRIGGERED!",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_triggered_actionable": {
      "title": "🚨 ALARM TRIGGERED!",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "entry_delay_started": {
      "title": "Entry delay has begun!",
      "message": "{{sensor_name}} opened while {{alarm_state_label}}. Disarm within {{remaining_text}} or the alarm rings!"
    },
    "entry_delay_started_actionable": {
      "title": "Entry delay has begun!",
      "message": "{{sensor_name}} opened while {{alarm_state_label}}. Disarm within {{remaining_text}} or the alarm rings!"
    },
    "alarm_armed": {
      "title": "🔒 Alarm Armed, Hatches Shut",
      "message": "Watch: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm Armed, Hatches Shut",
      "message": "{{user_name}} armed the alarm, hatches shut · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm Disarmed, Stand Easy",
      "message": "System disarmed, stand easy"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm Disarmed, Stand Easy",
      "message": "{{user_name}} disarmed the alarm, stand easy"
    },
    "failed_pin": {
      "title": "⚠️ Failed PIN Try",
      "message": "Some barnacle may be pryin'"
    },
    "locked_out": {
      "title": "🔒 System Locked in the Brig",
      "message": "Too many tries. Locked for {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "SOS / Duress mayday!",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS mayday! Emergency active",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS mayday! Emergency active",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Disarm done, stand easy",
      "message": "The alarm was disarmed from the parrot button."
    },
    "alarm_action_disarm_rejected": {
      "title": "Disarm turned down",
      "message": "The parrot button couldn't disarm the alarm."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Entry delay stood down",
      "message": "The entry-delay warnin' was disarmed."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Entry delay disarm turned down, matey",
      "message": "The parrot button couldn't disarm the entry-delay warnin'."
    },
    "sos_action_clear_accepted": {
      "title": "SOS stood down",
      "message": "The SOS incident was stood down."
    },
    "sos_action_clear_rejected": {
      "title": "SOS clear rejected",
      "message": "The SOS incident couldn't be cleared."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS heard",
      "message": "The SOS incident was heard. Clear it once the emergency's over."
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS heard rejected",
      "message": "The SOS incident couldn't be heard."
    },
    "notification_action_expired": {
      "title": "Button expired",
      "message": "This no-PIN button has expired. Open RUBISE Home Alarm for the latest."
    },
    "notification_action_no_longer_applies": {
      "title": "Button no longer fits",
      "message": "This button no longer fits the current alarm or incident."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Quick Arm ready",
      "message": "{{departure_entity_name}} left Home. Tap to arm in {{mode_label}}."
    },
    "smart_arm_confirmation": {
      "title": "Arm the alarm, matey?",
      "message": "{{rule_name}} asks to arm in {{mode_label}}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm armed, {{mode_label}} it is",
      "message": "Alarm armed by phone departure at {{time}} after {{departure_subjects}} left, arr."
    },
    "phone_departure_arm_blocked": {
      "title": "Arm ask not done",
      "message": "Already armed in {{current_mode}}. Disarm and re-arm to change watch."
    },
    "phone_departure_arm_failed": {
      "title": "Departure arm flopped",
      "message": "Couldn't ask for {{mode_label}} after departure. Why: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "Departure arm skipped",
      "message": "{{profile_name}} didn't ask to arm. Why: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Arm ask not done",
      "message": "Already armed in {{current_mode}}. Disarm and re-arm to change watch."
    },
    "sensor_anomaly": {
      "title": "⚠️ Snitch Gone Mum",
      "message": "{{sensor}} quiet for {{days}} days"
    },
    "sensor_offline": {
      "title": "📴 Snitch Adrift",
      "message": "{{sensor}} stopped reportin'"
    },
    "sensor_battery_low": {
      "title": "🪫 Low Battery, Feed the Snitch",
      "message": "{{sensor}} battery be runnin' low"
    },
    "sensor_tamper": {
      "title": "⚠️ Snitch Tamper",
      "message": "{{sensor}} reports tamperin'"
    },
    "sensor_alert": {
      "title": "⚠️ Snitch Squawk!",
      "message": "{{sensor}} spotted somethin' stirrin'"
    },
    "sensor_alert_open": {
      "title": "⚠️ Snitch Squawk!",
      "message": "{{sensor_name}} was flung open"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Snitch Squawk!",
      "message": "{{sensor_name}} spotted motion"
    },
    "sensor_alert_water": {
      "title": "⚠️ Snitch Squawk!",
      "message": "{{sensor_name}} spotted water"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Snitch Squawk!",
      "message": "{{sensor_name}} smelled smoke"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Snitch Squawk!",
      "message": "{{sensor_name}} sniffed gas"
    },
    "sensor_alert_test": {
      "title": "🧪 Test squawk",
      "message": "Drill of {{rule_name}}. The alarm was not triggered."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm Still Ringin'!",
      "message": "The alarm's been on for {{duration_text}}."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm still triggered!",
      "message": "Alarm triggered for {{duration_text}}. Latest snitch: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm still triggered!",
      "message": "Alarm triggered for {{duration_text}}. Latest snitch: {{sensor}}."
    },
    "alarm_escalation": {
      "title": "Alarm raised higher",
      "message": "The alarm's still on after {{duration_text}}, ye hear?"
    },
    "sos_still_active_reminder": {
      "title": "SOS incident still afoot",
      "message": "Incident {{incident_id}} be active fer {{duration_text}}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS incident still afoot",
      "message": "Incident {{incident_id}} be active fer {{duration_text}}."
    },
    "duress_still_active_reminder": {
      "title": "SOS incident still afoot",
      "message": "Incident {{incident_id}} be active fer {{duration_text}}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS incident still afoot",
      "message": "Incident {{incident_id}} be active fer {{duration_text}}."
    },
    "sos_escalation": {
      "title": "SOS escalation",
      "message": "An SOS / Duress incident be still active after {{duration_text}}."
    },
    "duress_escalation": {
      "title": "SOS escalation",
      "message": "An SOS / Duress incident be still active after {{duration_text}}."
    },
    "alarm_action_silence_accepted": {
      "title": "Siren hushed",
      "message": "The siren be hushed. The alarm is still triggered."
    },
    "alarm_action_silence_rejected": {
      "title": "Siren not hushed",
      "message": "The parrot button couldn't hush the siren."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Armed with snitches open",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Card size",
        "description": "Scale the Overview alarm card for dashboards, tablets or wall panels.",
        "custom": "Custom size",
        "percent": "{{value}}%"
      },
      "sos": {
        "title": "SOS / Duress show",
        "description": "How the Smart Alarm Card shows live emergencies. Silent duress stays hidden unless switched on.",
        "showSosIncidents": {
          "label": "Show SOS incidents",
          "description": "Show visible SOS or loud panic on the card."
        },
        "showDuressIncidents": {
          "label": "Show duress incidents",
          "description": "Show silent duress on this card. Keep off on shared or public dashboards."
        },
        "showButton": {
          "label": "Show the big SOS button",
          "description": "Adds a hold-to-confirm SOS button. Off by default so nobody panics by accident."
        },
        "holdSeconds": {
          "label": "SOS button hold time",
          "description": "How long to hold the SOS button before the confirm shows."
        },
        "showAcknowledge": {
          "label": "Show acknowledge deed",
          "description": "Let the card hear active incidents when policy allows."
        },
        "showClear": {
          "label": "Show clear deed",
          "description": "Let the card clear active incidents when policy allows."
        }
      }
    },
    "editor": {
      "size": "Card size",
      "custom": "Custom",
      "customSize": "Custom size",
      "theme": "Colours",
      "matchThemeElements": "Match controls to theme",
      "themeGlow": "Theme glimmer",
      "everyday": "Everyday",
      "appearance": "Looks",
      "changed": "Changed",
      "showHeaderIcon": "Show header icon",
      "pinTakeoverEnabled": "PIN confirm screen",
      "pinTakeoverTimeout": "PIN confirm timeout",
      "keypadButtonSize": "Keypad button size",
      "keypadDensity": "Keypad spacin'",
      "advancedKeypad": "Keypad options",
      "keypadMode": "Keypad ways",
      "activeSensorLimit": "Busy snitches shown",
      "recentActivityLimit": "Recent goings-on shown",
      "general": "Odds and ends",
      "entity": "Entity",
      "name": "Name",
      "content": "Content",
      "keypadPin": "Keypad and PIN",
      "feedback": "Feedback"
    },
    "keypad": {
      "size": {
        "auto": "Auto",
        "small": "Wee",
        "medium": "Middlin'",
        "large": "Big",
        "xl": "Whale-sized",
        "custom": "Custom"
      },
      "density": {
        "compact": "Snug",
        "balanced": "Evenly stowed",
        "comfortable": "Comfy"
      }
    },
    "takeover": {
      "title": "Confirm the order",
      "prompt": "Type a valid PIN to confirm {{action}}.",
      "cancel": "Belay",
      "ok": "Aye!",
      "timeout": "Calls off in {{seconds}}s",
      "accepted": "Aye, command taken",
      "cancelled": "PIN entry called off",
      "expired": "PIN entry ran out of sand",
      "invalidPin": "Bad PIN",
      "lockedOut": "Locked in the brig",
      "commandRejected": "Order rejected"
    },
    "layouts": {
      "monitorLabel": "Snitch monitor",
      "recentCount": "{{count}} recent"
    },
    "sos": {
      "title": "SOS incident afoot",
      "duressTitle": "Mayday afoot",
      "active": "On watch",
      "acknowledged": "Heard",
      "activeFor": "afoot for {{time}}",
      "source": "Source: {{source}}",
      "acknowledge": "I hear ye",
      "acknowledgeWithPin": "Hear it with PIN",
      "clear": "Swab",
      "clearWithPin": "Stand down with PIN",
      "acknowledgeCommand": "Hear SOS incident",
      "clearCommand": "Stand down SOS incident",
      "noActiveIncident": "All quiet, no SOS incident",
      "button": "SOS",
      "buttonAria": "Hold to raise SOS mayday",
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
      "ready": "{{user}} proven",
      "nextAction": "The next allowed arm or disarm uses this key."
    },
    "status": {
      "lastActivityLabel": "Last squawk:",
      "lastActivityShortLabel": "Last:"
    },
    "more": {
      "showAll": "Show all",
      "back": "Go back",
      "close": "Shut it",
      "recentActivityTitle": "Recent goings-on",
      "activeSensorsTitle": "Busy snitches",
      "count": "{{count}} items"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "Squawk time",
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
        "description": "Optional pic URL. If it fails, the RUBISE emblem flies."
      },
      "hiddenAction": {
        "title": "Secret deed",
        "enabled": "Rouse secret deed",
        "description": "Optional secret gesture for emergency/SOS with no SOS button on show.",
        "gesture": "Gesture",
        "gestures": {
          "disabled": "In the brig",
          "cornerTopLeft": "Hold top-left corner",
          "cornerTopRight": "Hold top-right corner",
          "cornerBottomLeft": "Hold bottom-left corner",
          "cornerBottomRight": "Hold bottom-right corner",
          "holdDisarm": "Hold Disarm",
          "holdPinButton": "Hold keypad button"
        },
        "holdSeconds": "Hold length",
        "pinButton": "Keypad button",
        "confirm": "Need a confirm",
        "disarmWarning": "If Disarm opens PIN confirm, set a keypad-button gesture as backup."
      }
    },
    "hiddenAction": {
      "ready": "Deed ready",
      "confirm": "Aye!",
      "cancel": "Belay",
      "sent": "Deed sent",
      "failed": "That didn't work",
      "prompt": "Confirm this deed or cancel."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Smart RUBISE Home Alarm Card",
      "description": "List the RUBISE card resource, then restart or reload Home Assistant before addin' the card to yer dashboard.",
      "resource": {
        "title": "Card resource",
        "register": "List Smart Card resource",
        "check": "Check resource",
        "installed": "Installed",
        "missing": "Missin'",
        "reloadRequired": "Listed",
        "manualRequired": "Hand setup needed",
        "unknown": "Who knows",
        "registered": "Listed",
        "refreshNotice": "Resource listed. Restart or reload Home Assistant before addin' the RUBISE card in the dashboard editor.",
        "reloadNotice": "Restart or reload Home Assistant before addin' the RUBISE card in the dashboard editor.",
        "refreshHelp": "If the card ain't in the picker, restart or reload Home Assistant and reopen the dashboard editor.",
        "refreshButton": "Reload Home Assistant",
        "refreshConfirm": "Reload Home Assistant now? Unburied dashboard edits may be lost."
      },
      "suggestions": {
        "title": "Setup tips",
        "expert": {
          "title": "Old Salt",
          "description": "List the card resource, then add the card to any dashboard by hand."
        },
        "recommended": {
          "title": "Advised",
          "description": "Use the RUBISE smart card as yer main alarm card. Add it to Overview by hand after listin' the resource. Hide the default Home Assistant alarm card if ye want just one."
        },
        "compatibility": {
          "title": "Compatibility",
          "description": "Use both. Keep the default Home Assistant alarm card and add the RUBISE one beside it."
        }
      },
      "manual": {
        "title": "Hand card setup",
        "subtitle": "Resource URL and sample YAML for hand setup.",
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
      "title": "Alarm Helm",
      "description": "List the RUBISE card resource, restart or reload Home Assistant, then add and rig each card in the dashboard card editor.",
      "guidance": "Each card can have its own layout, size, theme, keypad ways and snitch view. Card settings come first."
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
      "capacityUsage": "Storage {used}; rescue {recovery}; free {free}",
      "capacityForecast": "Journal grows {daily}/day; reserve runway {days} days (no reclaimin')",
      "capacityWarning": "Storage may hit its journal reserve within 7 days.",
      "pendingMutations": "Pendin' {count}; about {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "Export fits importer limits.",
      "importWarning": "Export is near or past importer limits, or fit unknown.",
      "importNearLimit": "Export fits but is near an importer size limit.",
      "importIncompatible": "Export don't meet current importer limits or schema.",
      "importUnknown": "Export fit unknown as the HTTP limit is off sailing."
    }
  }
};
