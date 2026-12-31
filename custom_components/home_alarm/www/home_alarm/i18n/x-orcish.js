export default {
  "cameras": {
    "title": "Cameras",
    "intro": "Use camera spottin's as alarm snitches an' yells. Home Assistant handles live video.",
    "monitor": "Watch",
    "manage": "Run",
    "noPreview": "No peek yet",
    "refreshPreview": "Freshen still",
    "eventStills": "Spottin' stills",
    "eventStillAlt": "Camera spottin' still",
    "captureQueued": "Still grab queued.",
    "captureFailed": "Grab failed",
    "captureInterval": "Auto peek",
    "captureOnDetection": "Grab a still on dis spottin'",
    "previewOff": "Auto peek off",
    "genericMediaOnly": "Generic Camera sends video, not spottin' events. Camera state 'idle' does not mean motion or a person. Add a maker or ONVIF spottin' source, or pick an old HA entity below.",
    "availableDetectionSources": "Home Assistant spottin' sources",
    "chooseDetectionSource": "Pick a spottin' source",
    "sameDevice": "Same gubbin",
    "sameDeviceSources": "sources not mapped on dis HA gubbin",
    "noPublishedSources": "Home Assistant ain't put out no spottin' entities. A camera feed alone can't spot people.",
    "catalogSafety": "New sources start as checks only. Pick an exact person source an' alarm turf before switchin' on alarm use.",
    "refreshPartial": "Da change may have saved, but camera status couldn't be freshened. Freshen da page before tryin' again.",
    "snapshotSourceFailed": "Home Assistant couldn't grab a still. Check da camera's Still Image URL or stream source in Home Assistant.",
    "snapshotNotSupported": "Dis camera got no workin' snapshot source. Set a still-picture giver in Home Assistant or use ONVIF snapshots.",
    "detectedAt": "Spotted",
    "capturedAt": "Grabbed",
    "noEventStills": "No spottin' stills",
    "previous": "Back",
    "next": "Next",
    "seconds": "seconds",
    "off": "Off",
    "actionsMore": "More doin's",
    "overview": "Boss Lookout",
    "diagnostics": "Pokin' About",
    "access": "Phone peekin'",
    "mobileAccess": "Who can peek dis camera",
    "mobileAccessMode": "Peekin' rule",
    "mobileAccessAllow": "Allowed mob",
    "mobileAccessDeny": "Left-out mob",
    "mobileControls": "Phone camera buttons",
    "mobileAccessModes": {
      "all": "All phone profiles",
      "restricted": "Picked mob only",
      "admin_only": "Bosses only"
    },
    "discover": "Find cameras",
    "addManual": "Add camera source",
    "add": "Run camera",
    "managed": "Looked-after cameras",
    "candidates": "Home Assistant cameras",
    "detections": "Spottin' lines",
    "alarmSensors": "Camera Snitches",
    "alertOnly": "Yell only",
    "attention": "Need a lookin' at",
    "available": "Ready",
    "unavailable": "Ain't About",
    "configure": "Set Up",
    "openCamera": "Open camera",
    "test": "Test spottin's",
    "stopTest": "Stop test",
    "testObserved": "Spottin's seen",
    "save": "Nail It Down",
    "saved": "Camera knobs saved.",
    "close": "Shut It",
    "working": "Workin' on it...",
    "empty": "No cameras looked after yet.",
    "noDetections": "No spottin' sources set up. Add a supported Home Assistant entity.",
    "noMedia": "No camera entity",
    "cameraEntity": "Home Assistant camera entity (extra)",
    "detectionSource": "Spottin' entity",
    "sourceEventType": "Source event kind",
    "addDetection": "Add spottin' source",
    "addCatalogDetection": "Add from list",
    "addManualDetection": "Add by hand",
    "onvifTopic": "ONVIF event topic",
    "onvifItem": "ONVIF event item (exact input, like ishuman)",
    "unknownTopics": "ONVIF topics not mapped",
    "mapTopic": "Add as checks",
    "onvif": {
      "title": "Add straight ONVIF camera",
      "host": "Local camera IP address",
      "port": "ONVIF port",
      "username": "Username",
      "password": "Password",
      "name": "Shown name (if ya like)",
      "test": "Test link",
      "add": "Add camera",
      "relink": "Hook back ONVIF camera",
      "discover": "Find local cameras",
      "select": "Use dis camera",
      "probeReady": "Link checked",
      "profiles": "media profiles",
      "topics": "event topics",
      "ptzAvailable": "PTZ ready",
      "ptzUnavailable": "No PTZ smarts",
      "ptzControls": "Camera swivel, tilt an' zoom",
      "left": "Swivel left",
      "right": "Swivel right",
      "up": "Tilt up",
      "down": "Tilt down",
      "zoom_in": "Zoom in",
      "zoom_out": "Zoom out",
      "safeDefaults": "Event topics start as checks only. Pick an alarm input on purpose after sign-up.",
      "clockProblem": "Camera's clock is wrong or can't be read, so RUBISE ignores its spottin's. Set da camera's date an' time, then check a live spottin'.",
      "haTransportGuidance": "In Home Assistant, open Settings > Devices & services > ONVIF > Configure. Fer Tapo C200, try RTSP transport UDP first; UDP multicast also sent Person events in one test, but TCP/HTTP did not. RTSP transport runs video, so check a live Person event per camera before alarm use."
    },
    "enable": "Switch On",
    "disable": "Shut Off",
    "discoveryUnavailable": "Camera findin' ain't about. Looked-after camera spottin's stay live.",
    "exclude": "Leave Out",
    "restore": "Bring Back",
    "forget": "Forget",
    "forgetConfirm": "Forget dis camera an' any kept straight ONVIF keys?",
    "reconcile": "Freshen smarts",
    "lastDetection": "Last spottin'",
    "takeSnapshot": "Snap a picture",
    "snapshotLoading": "Haulin' snapshot",
    "observedLive": "Live goin's-on spotted",
    "advertisedOnly": "Ready, not spotted yet",
    "neverObserved": "No spottin' goin's-on noted yet",
    "inferredType": "Kind guessed from name",
    "useForAlerts": "Snitch Yells",
    "useForAlarm": "Alarm trigger",
    "motionWarning": "Plain motion can be set off by bugs, pets, or camera touchiness. Check real events before usin' it fer da alarm.",
    "advancedSource": "Source bits an' by-hand map",
    "addOrRepairSource": "Add or patch a spottin' source",
    "snapshotAlt": "Camera setup snapshot",
    "snapshotUnavailable": "Home Assistant don't give a snapshot go-between fer dis camera.",
    "snapshotFailed": "Da snapshot ask failed; camera spottin' ain't hurt.",
    "snapshotPrivacy": "Dis setup peek ain't stored by RUBISE.",
    "group": {
      "home_assistant": "Home Assistant Cameras",
      "onvif": "Straight ONVIF Cameras",
      "manual": "Plain / By-hand Cameras",
      "unavailable": "Gone / Needs Patchin'"
    },
    "lifecycle": {
      "managed": "Looked after",
      "disabled": "Shut off",
      "excluded": "Left out"
    },
    "name": "Camera name",
    "identity": "Fixed source name",
    "detectionType": "Spottin' kind",
    "destinationLabel": "RUBISE use",
    "zone": "Turf",
    "keepZone": "Keep turf now",
    "manualMediaNote": "Video-only sources don't give spottin's. Hook a binary sensor or event entity fer alarm use.",
    "error": "Da camera job couldn't be done.",
    "errors": {
      "camera_zone_required": "Pick a turf before usin' dis spottin' fer da alarm.",
      "camera_event_type_required": "Punch in da exact source event kind before usin' dis event fer yells or alarms.",
      "camera_detection_entity_missing": "Da spottin' entity ain't about in Home Assistant right now.",
      "camera_detection_source_conflict": "Dis spottin' source is already given to anuvver camera line.",
      "sensor_binding_conflict": "Dis entity's already hooked to anuvver looked-after snitch.",
      "camera_save_failed": "Da camera setup couldn't be saved. No changes got made.",
      "camera_test_already_active": "A camera spottin' test is already runnin'. Stop it first.",
      "onvif_endpoint_invalid": "Punch in a good local ONVIF host an' port.",
      "onvif_credentials_invalid": "Punch in da camera username an' password.",
      "onvif_dependency_unavailable": "Da extra ONVIF library couldn't be installed. Home Assistant camera spottin's ain't hurt.",
      "onvif_connect_timeout": "Da ONVIF camera didn't answer in time.",
      "onvif_connect_failed": "Couldn't link to da ONVIF camera. Check its address an' keys.",
      "onvif_probe_busy": "Too many camera link tests runnin'. Try again in a bit.",
      "onvif_discovery_unavailable": "Local ONVIF findin' ain't about; punch in da camera address by hand.",
      "onvif_discovery_failed": "ONVIF findin' failed; punch in da camera address by hand.",
      "onvif_already_in_home_assistant": "Dis ONVIF camera's already set up in Home Assistant. Use its HA entities instead.",
      "onvif_endpoint_already_managed": "Dis ONVIF endpoint's already looked after by RUBISE.",
      "onvif_ptz_unsupported": "Dis camera profile don't support safe non-stop PTZ movin'.",
      "onvif_ptz_busy": "Anuvver PTZ move's underway.",
      "onvif_ptz_failed": "Da PTZ order failed. Spottin' ain't hurt.",
      "onvif_ptz_stop_failed": "Da PTZ stop order failed. Check where da camera points; da gubbin's own timeout oughta stop it."
    },
    "destination": {
      "ignore": "Ignore",
      "diagnostics": "Checks only",
      "alarm_sensor": "Alarm Snitch",
      "alert_only": "Yell only"
    },
    "type": {
      "motion": "Motion",
      "person": "Person",
      "occupancy": "Sumone inside",
      "vehicle": "Cart",
      "pet": "Pet",
      "package": "Parcel",
      "sound": "Racket",
      "crying": "Baby wailin'",
      "glass_break": "Glass smash",
      "doorbell": "Doorbell",
      "line_crossing": "Line crossin'",
      "intrusion": "Sneakin' in",
      "tamper": "Tamper",
      "scene_change": "Scene change",
      "health_problem": "Camera trouble",
      "custom": "Own"
    }
  },
  "mqttReliability": {
    "retainedPolicy": "Saved broker readin's",
    "ignore": "Ignore saved readin's",
    "state_only": "Just show saved state",
    "trigger": "Let saved readin's trigger doin's",
    "queueDepth": "Queued messages",
    "overflow": "Dropped messages",
    "duplicates": "Twin orders",
    "expired": "Ran-out orders",
    "cleanup": "Topic cleanup waitin'",
    "retainedState": "Saved broker state"
  },
  "meta": {
    "id": "x-orcish",
    "label": "Orcish",
    "nativeLabel": "Orcish",
    "category": "fun",
    "description": "Orc talk written by hand: loud, blunt and comic, with da mob's own names for things.",
    "styleGuide": "Loud, blunt comic orc in short lines: da, dis, dat, yer, an', gubbinz, krump and dropped g's, with a Bah! or Oi! only now and then. Keep every negation, condition and order of steps. Alarm, SOS, smoke and gas warnings say plainly what happened, Help pages stay English, and names, placeholders, numbers and technical words stay exact.",
    "examples": [
      {
        "source": "Save",
        "output": "Nail It Down"
      },
      {
        "source": "Arm Away",
        "output": "Guard, Mob's Out"
      },
      {
        "source": "Some settings could not be saved.",
        "output": "Bah! Some knobs didn't stick."
      },
      {
        "source": "Alarm triggered",
        "output": "ALARM TRIGGERED!"
      }
    ]
  },
  "credentialManager": {
    "title": "Da Key Hoard",
    "errors": {
      "enrollmentFailed": "Key sign-up couldn't finish.",
      "enrollmentStatusFailed": "Couldn't freshen key sign-up status.",
      "activityLoadFailed": "Couldn't haul in key goin's-on.",
      "activityCleanupFailed": "Key goin's-on cleanup couldn't finish.",
      "policyTestFailed": "Key rule test couldn't finish.",
      "readerPolicySaveFailed": "Couldn't save da key sniffer rule.",
      "defaultsSaveFailed": "Couldn't save da key usuals.",
      "bindingSaveFailed": "Couldn't save da key sniffer hook-up.",
      "bindingRemoveFailed": "Couldn't chuck da key sniffer hook-up.",
      "haDiscoveryFailed": "Home Assistant sniffer hunt couldn't finish.",
      "esphomeDiscoveryFailed": "ESPHome sniffer hunt couldn't finish.",
      "haReaderAddFailed": "Da Home Assistant sniffer couldn't be added.",
      "readerRestoreFailed": "Da key sniffer couldn't be brought back.",
      "readerLifecycleFailed": "Da key sniffer life-change couldn't finish.",
      "fingerprintPreviewFailed": "Couldn't haul in da thumbprint guard peek.",
      "fingerprintOperationFailed": "Thumbprint guard job couldn't finish.",
      "alarm_not_disarmed": "Stand da alarm down before ya start a test.",
      "test_busy": "Anuvver test or sign-up is goin'. Try again when it's done."
    },
    "tabs": {
      "credentials": "Keys",
      "readers": "Key Sniffers",
      "help": "Help"
    },
    "actions": {
      "enroll": "Sign up key",
      "activity": "Goin's-on",
      "test": "Test",
      "add": "Bung in key",
      "configureSource": "Set up or chuck source",
      "removeSource": "Chuck source",
      "forgetReader": "Forget stale sniffer",
      "configureBehavior": "Set up sniffer ways",
      "addOverride": "Bung in override",
      "removeOverride": "Chuck override",
      "close": "Shut It",
      "previous": "Back",
      "next": "Next",
      "applyFilters": "Apply sifts",
      "runSafeTest": "Run safe test",
      "cleanupNow": "Tidy up now",
      "deleteFiltered": "Krump sifted",
      "clearAll": "Wipe da lot",
      "enableReader": "Switch sniffer on",
      "disableReader": "Shut sniffer off",
      "restoreReader": "Bring sniffer back",
      "configureDefault": "Set up usual",
      "addTag": "Add tag or thumbprint"
    },
    "labels": {
      "active": "Awake",
      "signed_out": "Signed out",
      "disabled": "Shut off",
      "removed": "Chucked",
      "orphaned": "Orphaned",
      "replaced": "Swapped out",
      "unavailable": "Ain't About",
      "securityCapability": "Safety smarts",
      "additionalVerification": "Extra proof",
      "credential": "Key",
      "reader": "Sniffer",
      "event": "Event",
      "result": "How it went",
      "allUsers": "Whole mob",
      "allCredentials": "All keys",
      "allReaders": "All sniffers",
      "chooseCredential": "Pick key",
      "chooseReader": "Pick sniffer",
      "unknownUser": "Mystery mob member",
      "unknownReader": "Mystery sniffer",
      "review": "Eyeball",
      "user": "Mob member",
      "label": "Tag"
    },
    "behavior": {
      "inheritReader": "Copy da sniffer",
      "identifyOnly": "Just say who",
      "authorizeNextAction": "Provin' who ya are",
      "directAction": "Straight doin'",
      "credentialOnly": "Key only",
      "credentialThenPin": "Key, den PIN",
      "singleAction": "One doin'",
      "stateAware": "State-smart Guard / Stand Down"
    },
    "policy": {
      "inheritHelp": "Use da next set rule down da pecking order.",
      "identifyHelp": "Note who showed da key, but don't okay or work da alarm.",
      "authenticateHelp": "Make a short, one-go okay fer da next fittin' alarm doin' ya poke.",
      "directHelp": "Ask fer da set alarm doin' right away once all entry an' sniffer checks pass."
    },
    "companion": {
      "title": "Own Companion gubbinz",
      "description": "Give trusted Companion App shout targets to RUBISE mob members an' pick how guarded alarm doin's get okayed. Da Key Hoard holds da truth fer dis safety link.",
      "empty": "No Companion App shout targets signed up. Find one from Gubbinz first.",
      "configure": "Set up safety",
      "check": "Check if ready",
      "saved": "Companion gubbin safety saved.",
      "ready": "Safe gubbin okayin' is ready.",
      "notReady": "Safe gubbin okayin' ain't ready: {{reason}}.",
      "reason": "Readiness: {{reason}}",
      "unassigned": "Homeless",
      "assignedUser": "Given RUBISE mob member",
      "chooseUser": "Pick a mob member",
      "usageProfile": "What da gubbin's fer",
      "secureApproval": "Safe gubbin okayin'",
      "secureApprovalHelp": "Let dis own gubbin okay a fittin' shout button after gubbin proof. Da okay is one-go, short-lived, an' tied to dis gubbin, mob member, doin', an' trouble.",
      "defaultPolicy": "Usual guarded-doin' rule",
      "pinFallback": "Allow RUBISE PIN as backup",
      "pinFallbackHelp": "Make da old PIN button when safe okayin' can't be offered. A safety mismatch or replay never falls back after da button's poked.",
      "actionOverrides": "Per-doin' overrides",
      "securityWarning": "Only give an own gubbin dis mob member holds. Shared alarm tablets an' shout-only gubbinz can't okay guarded doin's.",
      "sosUnchanged": "SOS 'heard ya' an' clear keep dere old RUBISE PIN an' trusted-gubbin rules; dis knob don't widen SOS power.",
      "unassign": "Take gubbin back",
      "dialogTitle": "Safe doin's — {{name}}",
      "userSummary": "{{count}} given Companion gubbin(s)",
      "profiles": {
        "personal": "Own",
        "shared_alarm_interface": "Alarm Panel",
        "notification_only": "Shouts Only"
      },
      "profileHelp": {
        "personal": "A gubbin held by one given mob member. Fit fer safe gubbin okayin'.",
        "shared_alarm_interface": "A shared alarm button. It can get shouts but can't pretend to be one mob member fer safe okayin'.",
        "notification_only": "Only gets shouts an' can't okay guarded doin's."
      },
      "status": {
        "ready": "Ready",
        "notReady": "Not ready"
      },
      "capabilities": {
        "supported": "Supported",
        "unsupported": "Not supported",
        "unknown": "Smarts a mystery"
      },
      "policies": {
        "inherit": "Copy da boss rule",
        "rubise_pin": "RUBISE PIN",
        "secure_device": "Safe gubbin okayin'",
        "secure_device_with_pin_fallback": "Safe gubbin, PIN as backup"
      },
      "actions": {
        "disarm": "Stand Down",
        "arm_home": "Guard, Mob In",
        "arm_away": "Guard, Mob's Out",
        "arm_night": "Night Guard",
        "arm_vacation": "Guard, Gone Raidin'",
        "arm_custom_bypass": "Guard own-way skip"
      }
    },
    "scope": {
      "linkedHelp": "Only buttons really or on paper hooked to dis sniffer can spend da okay. An own looked-after sniffer hooks to RUBISE's built-in alarm buttons; a looked-after alarm panel hooks to itself. Fer uvver unhooked sniffers, use Selected controls.",
      "selectedHelp": "Only da ticked RUBISE or Home Assistant buttons can spend da okay.",
      "anyHelp": "Any supported pokeable RUBISE or Home Assistant alarm button can spend it. Background auto-doin's an' boss jobs stay left out.",
      "manualCompatibility": "Big-brain: old or outside control IDs"
    },
    "defaults": {
      "title": "Key usuals",
      "help": "Pick what each key normally does on every fittin' sniffer. A key-an'-sniffer override still beats it."
    },
    "discovery": {
      "title": "Find sniffers",
      "help": "Find Home Assistant gubbinz dat send tag_scanned events an' looked-after ESPHome sniffers. New sniffers start shut off an' Identify only. A Home Assistant sniffer can also be learned safe when its first sniff turns up.",
      "scan": "Find likely sniffers",
      "scanning": "Huntin' sniffers…",
      "showAll": "Show all HA gubbinz",
      "unknownIntegration": "Mystery integration",
      "notAdded": "Not added",
      "added": "Added",
      "add": "Add shut off",
      "manual": "Big-brain: add by Home Assistant gubbin ID",
      "deviceId": "Home Assistant gubbin ID",
      "working": "Workin' on it…",
      "actionFailed": "Da sniffer life-change couldn't finish.",
      "noEsphomeReaders": "No free or unhooked ESPHome key sniffers found.",
      "actions": {
        "add_to_reader_bindings": "Add to Sniffer Hook-ups",
        "open": "Open sniffer",
        "enable": "Switch sniffer on",
        "restore": "Bring sniffer back",
        "forget_and_add": "Forget da hush an' add",
        "retire_and_add": "Retire stale hook-up an' add",
        "diagnose": "Check sniffer"
      },
      "states": {
        "not_registered": "Not signed up",
        "active_current": "Hook-up now",
        "disabled_current": "Hook-up now is shut off",
        "excluded_current": "Hook-up now is left out",
        "suppressed": "Findin' again is hushed",
        "stale_incarnation": "Stale sniffer copy",
        "offline": "Sniffer's offline"
      }
    },
    "readers": {
      "safeFallback": "Safe system backup",
      "safeFallbackHelp": "Only used when no key-an'-sniffer override or sniffer usual picks a way.",
      "overrides": "Key an' sniffer overrides",
      "overridesHelp": "Only use dese when one key should act diff'rent at one sniffer. Pair overrides beat da key usual; orphaned ones stay seen but can't give power.",
      "pairHelp": "Dis let-off only goes fer da key an' sniffer named above. Chuck it to go back to da key usual.",
      "inactiveGroup": "Gone, chucked, an' orphaned",
      "retiredHelp": "Dis sniffer's kept fer audit an' seein' orphaned rules. It can't spot, okay, sign up, or run doin's.",
      "exactBindingRequired": "Pick a live Sniffer Hook-up wiv a checked sniffer name before startin' thumbprint sign-up.",
      "physicalManagedByEsphome": "Real sniffer run by ESPHome Tinkerin'",
      "physicalManagedByEsphomeHelp": "Firmware, module safety, rescue, swap, an' gubbin checks are run in ESPHome Tinkerin'. Da Key Hoard only runs paper hook-ups an' sign-up.",
      "openEsphomeManager": "Open ESPHome Tinkerin'",
      "availableUnlinked": "Free / Unhooked ESPHome Sniffers",
      "availableUnlinkedHelp": "Eyeball looked-after ESPHome sniffers dat ain't hooked to a live Sniffer Hook-up, need patchin', or are offline.",
      "chooseExactBinding": "Pick an exact Sniffer Hook-up",
      "templatePolicy": "Old prints",
      "templatePolicyErase": "Wipe prints an' sign up fresh",
      "templatePolicyAdopt": "Keep an' take in old prints (live match)",
      "templatePolicyFresh": "Sign up into next empty slot",
      "templateInventory": "Real module count: {{occupied}} full o' {{capacity}} slots.",
      "templatePolicyHelp": "Only take in a live match after da matched slot shows; slot numbers never say whose. Wipe krumps every print on da module, even ones already given to mob.",
      "templatePolicyAdoptMatched": "Matched slot {{slot}}. Pick da mob member an' tag. Slot number alone don't say whose it is.",
      "templatePolicyAdoptConfirm": "Take in matched print",
      "chooseAdoptUser": "Pick who owns dis thumbprint",
      "labels": {
        "desiredMethod": "Wanted way",
        "expectedFirmware": "Wanted firmware",
        "observedFirmware": "Spotted firmware",
        "growStatus": "Grow module"
      },
      "readiness": {
        "ready": "Ready fer sign-up",
        "notReady": "Not ready fer sign-up"
      },
      "sources": {
        "esphome": "ESPHome sniffers",
        "mqtt": "MQTT sniffers",
        "homeAssistant": "Home Assistant tags",
        "companion": "Home Assistant / Companion sniffers",
        "rfBridge": "RF Bridge sniffers",
        "external": "Outside sniffers"
      },
      "policySummary": "Ways: {{behavior}} · Proof: {{verification}} · Most power: {{capability}}"
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "Dis firmware uses a guarded reflash job. Open da hooked ESPHome Builder plan, do da shown flash step, den come back after da sniffer reconnects.",
      "title": "Thumbprint module guard",
      "failure": "Guard check failed: {{reason}}",
      "working": "Workin' on it…",
      "refreshingStatus": "Freshenin' firmware status…",
      "statusReady": "Thumbprint sniffer firmware an' Grow module ready fer sign-up.",
      "credentialsRestored": "Module pass keys checked an' brought back. Freshen readiness before sign-up.",
      "freshEnrollmentRequired": "Every thumbprint gotta be signed up again on da new module. Old slot numbers ain't trusted.",
      "appearsFactoryDefault": "Looks fresh from da factory",
      "inventoryCount": "Checked print count: {{count}}",
      "setupWarnings": "Grow gubbinz can't prove dey're truly new. RUBISE will change dis module's password an' address fer good, an' da new keys live only in da locked local vault. Plain or factory-fresh setups can't use it while guard is on. Shut da guard off while da module's online before movin' it to anuvver controller. Lose both da vault an' module keys an' ya might need da maker or a new module. Setup does not sign up or wipe no thumbprints.",
      "setupAcknowledgement": "I get it: da module gets locked to dis RUBISE till da guard gets shut off online.",
      "freshEnrollmentAcknowledgement": "I get it: old thumbprint hook-ups go on hold an' every thumbprint gets signed up again.",
      "credentialsAcknowledgement": "Only save dese keys after live proof an' count check work out.",
      "detection": {
        "factory_empty": "Looks factory-fresh an' empty. Ready fer guarded setup.",
        "factory_with_templates": "Factory keys work, but prints are dere. Setup's blocked till swap or take-in check.",
        "known_protected": "Da vaulted pass set proves dis module.",
        "known_recoverable": "A saved pass set fer dis same module hook-up proves it. Rescue keeps its prints, slots, batch, an' key hook-ups.",
        "credentials_required": "Da module talks, but none o' RUBISE's known pass sets prove it.",
        "unreachable": "Da module didn't answer da short read-only pokes.",
        "unsupported": "Dis firmware can't do guarded module setup.",
        "ambiguous": "Da module answered all muddled. Check it before changin' safety."
      },
      "credentialResults": {
        "restore_known_binding": "Keys match dis sniffer's trusted module hook-up.",
        "setup_empty": "Keys prove an empty module. RUBISE will swap 'em fer new guarded keys.",
        "inventory_review_required": "Keys prove it, but da count can't take over dis hook-up. Use swap or take-in check."
      },
      "credentials": {
        "password": "Module password now",
        "passwordHelp": "Exactly eight hex digits. It gets checked once an' never goes back to da browser.",
        "address": "Module address now",
        "addressHelp": "Exactly eight hex digits. Plain factory address: FFFFFFFF."
      },
      "states": {
        "unknown": "Thumbprint readiness ain't confirmed. Freshen or check da sniffer in ESPHome Tinkerin'.",
        "offline": "Da thumbprint sniffer's offline.",
        "ha_actions_disabled": "Home Assistant is blockin' doin's sent by dis ESPHome gubbin. Open Settings > Devices & services > ESPHome, open dis gubbin's setup, an' switch on ‘Allow the device to perform Home Assistant actions’.",
        "ha_actions_unknown": "RUBISE couldn't check da Home Assistant doin' okay fer dis ESPHome gubbin. Make sure its ESPHome integration entry still owns da looked-after gubbin, is loaded, an' lets Home Assistant doin's.",
        "esphome_entry_unavailable": "Da sniffer's ESPHome integration entry ain't loaded. Reload it an' check da node reconnects.",
        "action_registration_pending": "Da sniffer's online but needed Home Assistant doin's are still signin' up. Hang on a bit, den freshen firmware status.",
        "firmware_update_required": "Da firmware on it can't answer a thumbprint status ask. Reflash it wiv a new RUBISE plan.",
        "firmware_response_timeout": "RUBISE asked fer a fresh firmware list, but da sniffer didn't answer in time. Check HA doin' okay, link, an' da built status doin'.",
        "component_failed": "Da thumbprint module didn't answer over UART. Hook ESP32 TX to module RX an' ESP32 RX to module TX, wiv shared ground an' 57,600 baud. Da UART signals use 3.3 V logic, but dat ain't always da module's power: feed module V+ da volts its datasheet wants (often 5 V fer optical 300-slot Grow modules). Do not hook TX to TX.",
        "revision_stale": "Da sniffer setup changed after dis confirm popped up. Eyeball da status now an' start again.",
        "preview_required": "Dis confirm ran out or don't match da sniffer no more. Start again from da sniffer card.",
        "service_rejected": "Home Assistant turned away da thumbprint doin' payload. Reload RUBISE an' hit Recover again. If it keeps on, reflash da sniffer YAML.",
        "firmware_manifest_unavailable": "Da sniffer ain't put out no fittin' firmware list.",
        "firmware_mismatch": "Live firmware don't match da set thumbprint safety way.",
        "native_stage2_required": "Built-in guard stage 1 is on. Flash stage 2 before sign-up or proof.",
        "native_stage2_ready": "Built-in two-flash guard stage 2 is live.",
        "protected_verified": "Dis sniffer's tied to its checked real thumbprint module.",
        "provisioning_required": "Guard is on but da real module gotta be locked before thumbprints can okay doin's.",
        "provisioning": "Module safety's bein' set up. Thumbprint okay stays blocked.",
        "disabling": "Da module's bein' reset to factory safety. Thumbprint okay stays blocked till da change is saved proper.",
        "verification_unavailable": "Last module check couldn't finish. Hit Recover before usin' thumbprints.",
        "verification_required": "Firmware's hooked, but da vaulted module key ain't been proved since boot. Hit Recover.",
        "replacement_suspected": "Da hooked module didn't prove who it is. Thumbprint okay is locked away.",
        "inventory_mismatch": "Da module slot count changed outta nowhere. Eyeball da module before lettin' thumbprints back.",
        "recovery_required": "Da local guard secret ain't about, or a cut-off job needs boss rescue. Grow modules can't be reset by software wivout a good password; use da maker's rescue or swap da module if no vaulted try proves it.",
        "unprotected": "Module hook-up is shut off. Anuvver module wiv matchin' full slots might get taken."
      },
      "shortStates": {
        "offline": "Offline",
        "action_registration_pending": "Doin's waitin'",
        "component_failed": "Part failed",
        "revision_stale": "Hit Recover Again",
        "preview_required": "Open Recover Again",
        "service_rejected": "Doin' turned away",
        "firmware_manifest_unavailable": "List missin'",
        "firmware_mismatch": "Firmware don't match",
        "native_stage2_required": "Stage 2 needed",
        "native_stage2_ready": "Built-in guarded",
        "protected_verified": "Guarded",
        "provisioning_required": "Setup needed",
        "provisioning": "Settin' up",
        "disabling": "Shuttin' off",
        "verification_unavailable": "Can't check",
        "replacement_suspected": "Swap smelled",
        "inventory_mismatch": "Count don't match",
        "recovery_required": "Rescue needed",
        "unprotected": "Not guarded"
      },
      "actions": {
        "provision": "Set up sniffer",
        "verify": "Check now",
        "recover": "Recover",
        "refreshStatus": "Freshen firmware status",
        "replace": "Swap module",
        "disable": "Shut off guard",
        "setup_new": "Set up dis module",
        "setup_with_templates": "Set up an' eyeball prints",
        "reconnect_existing": "Hook back signed-up module",
        "reconnectExisting": "Hook back old module",
        "recoverExisting": "Rescue old module",
        "enterCredentials": "Punch in module pass keys",
        "verifyCredentials": "Check keys",
        "restore_credentials": "Bring keys back",
        "useFactoryProfile": "Use plain Grow factory profile",
        "manageSlots": "Run saved slots",
        "reviewSlots": "Eyeball saved thumbprints",
        "delete_slot": "Krump slot"
      },
      "dialogTitles": {
        "provision": "Lock thumbprint module",
        "verify": "Check thumbprint module",
        "recover": "Set up or patch thumbprint sniffer",
        "replace": "Swap thumbprint module",
        "disable": "Shut off thumbprint guard",
        "setup_new": "Guard an' set up module",
        "setup_with_templates": "Set up an' eyeball saved thumbprints",
        "reconnect_existing": "Hook back signed-up thumbprint module",
        "restore_credentials_input": "Punch in module pass keys",
        "restore_credentials": "Bring back checked module keys",
        "slots": "Saved thumbprint slots",
        "delete_slot": "Krump saved thumbprint slot"
      },
      "previews": {
        "provision": "RUBISE will keep da old prints dat are really dere, set a secret module password an' address, check da slot count, an' tie keys to dis module.",
        "verify": "RUBISE will prove da module now an' compare its room, safety level, an' full slot count wiv da guarded notes.",
        "recover": "RUBISE will first try da secret now, saved half-done pairs, an' local rescue bits left by cut-off jobs dat ain't locked away. Dese checks only read; module NVM only changes after one proves it. Thumbprints stay blocked till da last check passes.",
        "replace": "RUBISE will make a new module hook-up batch. All old thumbprint keys go on hold an' need fresh sign-up.",
        "disable": "RUBISE will prove da module, reset its password an' address to factory usuals, den allow old slot-only matchin'. Dat means weaker swap guard.",
        "setup_new": "Dis empty module proved itself wiv a known factory profile. Confirm before RUBISE makes a new hook-up batch an' bungs in random guard keys.",
        "setup_with_templates": "Dis first-time module proved itself wiv a known factory profile an' holds saved thumbprints. RUBISE will guard it wivout wipin' prints, den open da saved-print check.",
        "reconnect_existing": "Da factory-proved module count matches dis signed-up sniffer spot on. RUBISE will bring back da old guarded set an' keep its hook-up, batch, an' key givin's.",
        "restore_credentials_input": "Punch in a known password an' address. RUBISE does read-only proof an' count check before it offers to save nuffin'.",
        "restore_credentials": "Da sent pass set proved itself since boot. Confirm da hidden result before bringin' back da locked vault bit or guardin' an empty module.",
        "slots": "RUBISE will prove da guarded module an' read its whole slot count. Dis does not change da module.",
        "delete_slot": "Eyeball dis unhooked real print before krumpin' it. Hooked keys gotta be chucked in Da Key Hoard."
      },
      "slots": {
        "summary": "{{occupied}} o' {{capacity}} slots full",
        "empty": "{{count}} empty slots",
        "bindingSummary": "{{bound}} hooked · {{unbound}} unhooked",
        "slot": "Slot {{slot}}",
        "bound": "Hooked to {{name}}. Chuck it in Da Key Hoard.",
        "unbound": "Unhooked real print",
        "delete": "Krump",
        "deleteWarning": "Krump da thumbprint stored in real slot {{slot}}? Dis can't be undone.",
        "none": "Da module got no saved thumbprints.",
        "deleted": "Da saved thumbprint slot got krumped an' da checked count updated.",
        "identifyAssign": "Say who an' give"
      },
      "reconciliation": {
        "ready": "Module checked by itself.",
        "recovered": "Cut-off module guard got rescued by itself.",
        "factory_reconnect_required": "Da signed-up module's usin' factory pass keys an' needs a hook-back confirm.",
        "factory_empty": "Dis module looks factory-fresh an' is ready fer setup.",
        "factory_with_templates": "Dis module looks factory-fresh an' holds saved thumbprints dat need a look.",
        "inventory_mismatch": "Da saved thumbprint count don't match dis signed-up module.",
        "credentials_required": "Da module talks, but no known pass set proves it.",
        "unreachable": "Da module didn't answer da short pass checks.",
        "ambiguous": "Da module answered, but its state couldn't be sorted safe.",
        "known_protected": "Da signed-up RUBISE pass set proved itself.",
        "known_recoverable": "A saved rescue key proved itself. Confirm da rescue before usin' dis sniffer.",
        "unsupported": "Da firmware on it don't support dis make-up job.",
        "disable_completed": "Da cut-off guard shut-off finished by itself."
      },
      "uiStates": {
        "checking": "Checkin' module",
        "reconnecting": "Hookin' back by itself",
        "ready": "Ready",
        "reconnectRequired": "Hook-back confirm needed",
        "reviewTemplates": "Eyeball saved thumbprints",
        "replacementRequired": "Swap check needed"
      }
    },
    "test": {
      "title": "Test tags an' thumbprints",
      "help": "Dis test sorts spottin' readiness an' da live rule. It never signs up a key or works da alarm.",
      "ready": "Ready",
      "needsAttention": "Needs a lookin' at",
      "testing": "Testin'…",
      "scanHelp": "Scan a tag or finger ta see if we knows it. While testin', scans at dis sniffer only show da answer 'ere. Dey don't boss da alarm. Uvver sniffers work like always.",
      "start": "Start da test",
      "stop": "Stop da test",
      "waiting": "Waitin' fer a scan. Time left: {{time}}",
      "ended": "Da test is done.",
      "endedArmed": "Da test stopped 'cos da alarm ain't stood down no more. Scans work proppa again.",
      "withoutScan": "Check wivout scannin'",
      "recognized": "We knows dis one",
      "notRecognized": "Dunno dis one",
      "refused": "Knows 'em, but nah",
      "outcome": "On a normal day: {{result}}",
      "failed": "Da scan test wouldn't start or update.",
      "reasons": {
        "credentialDisabled": "Dis key is shut off.",
        "userDisabled": "Dis git's account is shut off.",
        "access": "Dis git ain't allowed in right now.",
        "credentialKind": "Dis sniffer don't take dis kind o' key.",
        "role": "Dis git's rank ain't allowed at dis sniffer.",
        "credentialReader": "Dis key ain't allowed at dis sniffer.",
        "reader": "Dis sniffer is shut off or not trusted enough.",
        "action": "Dis job ain't allowed or ain't set up.",
        "tagContent": "Da tag's guts 'ave changed or can't be checked.",
        "fingerprintModule": "Da thumbprint module couldn't prove dis scan.",
        "tagReader": "Dis tag ain't set up for dis sniffer.",
        "tagLimits": "Tag can't be used now. Check its days, times an' last day in Cunnin' Plans."
      }
    },
    "add": {
      "help": "Make da paper key first. It stays snoozin' till ya sign up or hook a sniffer nickname.",
      "failed": "Key couldn't be made."
    },
    "activity": {
      "title": "Key goin's-on",
      "loading": "Haulin'…",
      "records": "{{count}} notes · page {{page}} o' {{pages}}",
      "cleanupHelp": "Cleanup doin's need an admin PIN an' Config Lock okay. Delete filtered needs at least one sift on.",
      "entry": "Key goin's-on",
      "actions": {
        "credential_authenticated": "Key taken",
        "credential_denied": "Key turned away",
        "credential_identity_denied": "Key turned away",
        "credential_identity_seen": "Key known",
        "credential_identity_missing": "Mystery key",
        "credential_identity_unknown_reader": "Sniff from a mystery sniffer",
        "credential_identity_created": "Key made",
        "credential_identity_deleted": "Key krumped",
        "credential_alias_added": "Nickname added",
        "credential_alias_deleted": "Nickname krumped",
        "credential_alias_revoked": "Nickname yanked",
        "credential_removed": "Key chucked",
        "credential_authorization_defaults_changed": "Usual okays changed",
        "credential_enrollment_started": "Sign-up started",
        "credential_enrollment_scan_captured": "Sign-up sniff caught",
        "credential_enrollment_verified": "Sign-up checked",
        "credential_enrollment_completed": "Sign-up done",
        "credential_enrollment_cancelled": "Sign-up called off",
        "credential_enrollment_failed": "Sign-up failed",
        "credential_enrollment_confirmation_failed": "Sign-up confirm failed",
        "credential_enrollment_duplicate": "Key already signed up",
        "credential_enrollment_mismatch": "Sign-up sniffs didn't match",
        "credential_enrollment_wrong_device": "Sniff from da wrong sniffer",
        "credential_enrollment_inventory_rejected": "Sniffer count turned away",
        "credential_enrollment_event_ignored": "Sign-up goin's-on ignored",
        "credential_enrollment_changed": "Sign-up changed",
        "credential_enrollment_update": "Sign-up updated",
        "credential_session_started": "Okay started",
        "credential_session_consumed": "Okay used",
        "credential_session_denied": "Okay refused",
        "credential_session_expired": "Okay ran out",
        "credential_session_invalidated": "Okay called off",
        "credential_session_absent": "No live okay",
        "credential_issuance_prepared": "Key handout ready",
        "credential_issuance_cancelled": "Key handout called off",
        "credential_issued": "Key handed out",
        "fingerprint_backend_mapping_removed": "Thumbprint map chucked",
        "fingerprint_delete_requested": "Thumbprint krump asked fer",
        "credential_scan_test_started": "Scan test started, oi",
        "credential_scan_test_ended": "Scan test done",
        "tag_run": "Tag used"
      },
      "results": {
        "success": "Nailed it",
        "failure": "Failed",
        "denied": "Turned away",
        "accepted": "Taken",
        "failed": "Failed",
        "info": "Da Gossip",
        "pending": "Hangin' on",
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
      "untrusted": "Not trusted",
      "identity_only": "Just say who",
      "authentication": "Provin' who ya are",
      "direct_action": "Straight doin'"
    },
    "actionTags": {
      "title": "Tags dat run doin's",
      "count_one": "{{count}} tag",
      "count": "{{count}} tags",
      "edit": "Change in Cunnin' Plans",
      "purpose": "Wot's it for?",
      "person": "Show who sumwun is",
      "personHelp": "A tag, card or finger dat guards an' unguards as dat git.",
      "actions": "Run doin's",
      "actionsHelp": "A sticker or code dat kills da lights, starts night guard an' more. Ya set it up in Cunnin' Plans.",
      "homeAssistantTitle": "Home Assistant tags",
      "homeAssistantHelp": "RUBISE got no settin's for dese. Home Assistant might already use 'em in an automation.",
      "giveActions": "Give it doin's",
      "makePersonal": "Make it personal",
      "open": "Show dis tag",
      "loadFailed": "Couldn't load Home Assistant's tags.",
      "labelFailed": "Da label wouldn't open."
    }
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "Bah! RUBISE Home Alarm panel didn't load."
    },
    "tabs": {
      "overview": "Boss Lookout",
      "users": "Da Mob",
      "modes": "Guard Plans",
      "zones": "Our Turf",
      "sensors": "Da Snitches",
      "mqttManager": "MQTT War Drums",
      "rfBridge": "RF Bridge Gubbinz",
      "devices": "Gubbinz",
      "recipes": "Cunnin' Plans",
      "esphomeManager": "ESPHome Tinkerin'",
      "notifications": "Da Shoutin'",
      "sensorAlerts": "Snitch Yells",
      "sos": "SOS / Duress, Oi!",
      "system": "Boss Tent",
      "help": {
        "overview": "Alarm status now an' setup tally.",
        "users": "PINs, jobs, an' keys.",
        "modes": "Guard plan ways.",
        "zones": "Snitch lots an' turf.",
        "sensors": "Looked-after alarm snitches.",
        "sensorAlerts": "Per-snitch yell rules.",
        "sos": "Silent duress, panic sources, an' emergency trouble.",
        "notifications": "Shout gubbinz, mobs, an' rules.",
        "recipes": "Alarm-triggered doin's an' schedules.",
        "devices": "Find Home Assistant entities.",
        "mqttManager": "MQTT bridge an' findin'.",
        "rfBridge": "Built-in RF snitch pairin' an' checks.",
        "esphomeManager": "ESPHome gubbinz an' YAML builder.",
        "system": "Boss knobs.",
        "alarmCard": "Make da dashboard alarm card yer own, wiv setup helper."
      },
      "alarmCard": "Da Big Alarm Slab"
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
      "info": "Da Gossip",
      "warning": "Watch It",
      "critical": "Real Bad",
      "emergency": "Emergency"
    },
    "common": {
      "actions": "Doin's",
      "add": "Bung In",
      "adding": "Bungin' it in...",
      "advancedMode": "Big-brain mode",
      "alarm": "Alarm",
      "all": "Da lot",
      "apply": "Do It",
      "available": "ready",
      "bindings": "hook-up(s)",
      "cancel": "Nah",
      "close": "Shut It",
      "help": "Help",
      "change": "Swap",
      "clear": "Wipe",
      "confirm": "Aye, Do It",
      "conflict": "Knobs got changed elsewhere. Refresh an' eyeball before savin'.",
      "continue": "Onward",
      "copy": "Copy",
      "copied": "copied",
      "delete": "Krump",
      "deleteConfirm": "Krump {{name}}?",
      "disable": "Shut Off",
      "diagnostics": "Pokin' About",
      "disabled": "shut off",
      "duplicate": "Make Twin",
      "edit": "Tinker",
      "enable": "Switch On",
      "enabled": "switched on",
      "error": "Cock-up",
      "export": "Ship Out",
      "import": "Haul In",
      "inactive": "Snoozin'",
      "active": "Awake",
      "id": "ID",
      "language": "Yappin' tongue",
      "loading": "Haulin'",
      "managed": "Looked after",
      "no": "Nah",
      "never": "never",
      "none": "Nuffin'",
      "refresh": "Freshen",
      "print": "Print",
      "reload": "Load Again",
      "remove": "Chuck Out",
      "replace": "Swap Out",
      "retry": "Have Anuvver Go",
      "reset": "Reset",
      "resetStats": "Reset tallies",
      "save": "Nail It Down",
      "saved": "Nailed down",
      "saving": "Nailin' it down...",
      "search": "Sniff Out",
      "settings": "Knobs",
      "showAll": "Show da lot ({{count}})",
      "showLess": "Show less",
      "unavailable": "ain't about",
      "unknown": "Dunno",
      "unsaved": "Not nailed down",
      "validate": "Check It",
      "yes": "Aye",
      "states": {
        "disarmed": "Stood down",
        "armed_home": "Guardin', mob in",
        "armed_away": "Guardin', mob out",
        "armed_night": "Night guard on",
        "armed_vacation": "Guardin', gone raidin'",
        "armed_custom_bypass": "Own-way guard on",
        "arming_home": "Settin' guard, mob in",
        "arming_away": "Settin' guard, mob out",
        "arming": "Settin' guard",
        "pending": "Hangin' on",
        "triggered": "TRIGGERED",
        "sos_triggered": "SOS / Duress TRIGGERED",
        "sos_cleared": "SOS / Duress cleared"
      },
      "enabledLabel": "Switched on",
      "disabledLabel": "Shut off",
      "typeToConfirm": "Type da magic words to confirm",
      "ok": "Yeh",
      "hide": "Hide"
    },
    "settingsSave": {
      "saved": "Nailed down",
      "unsaved": "{{count}} change(s) not nailed down",
      "saving": "Nailin' it down...",
      "discard": "Bin It",
      "retry": "Have Anuvver Go",
      "failed": "Save didn't stick",
      "failedWithReason": "Save didn't stick: {{reason}}",
      "configLockRequired": "Unlock needed",
      "conflict": "Knobs got changed elsewhere. Refresh an' eyeball before savin'.",
      "partialFailure": "Bah! Some knobs didn't stick.",
      "reloaded": "Knobs nailed down an' freshened.",
      "noPendingChanges": "No changes hangin' about",
      "discardConfirm": "Bin {{count}} change(s) not nailed down?",
      "leaveConfirm": "Some changes ain't confirmed as saved yet. Leg it anyway?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Goin's-on an' Old Scraps",
        "description": "Squash repeated PIR or motion bursts into one readable goin's-on go in Boss Lookout, Old Scraps, an' da Smart Alarm Card. Raw RF Bridge checks an' alarm trigger sizin' stay da same.",
        "enabled": {
          "label": "Squash repeated motion goin's-on",
          "description": "When on, repeated motion events from da same snitch show as one short go instead o' loads o' twin rows."
        },
        "viewMode": {
          "label": "Usual goin's-on view",
          "description": "Lumped view keeps plain Old Scraps readable. Raw view's still ready through da goin's-on API wiv view=raw."
        }
      },
      "viewModes": {
        "grouped": "Lumped goes",
        "raw": "Raw events"
      },
      "defaults": {
        "title": "Usual lumpin' rule",
        "description": "Dese timin's go fer every goin's-on kind set to use da usual rule."
      },
      "overrides": {
        "title": "Snitch kind rules",
        "description": "Pick which goin's-on kinds get lumped. Only open a row when dat kind needs own timin'.",
        "effectiveTiming": "{{gap}}s gap · {{max}}s most"
      },
      "status": {
        "enabled": "Switched on",
        "disabled": "Shut off",
        "default": "Uses usual",
        "custom": "Own timin'"
      },
      "override": {
        "edit": "Tinker",
        "close": "Shut It",
        "done": "Done",
        "reset": "Reset to usual",
        "policy": "Rules",
        "defaultDescription": "Dis kind uses da boss usual: {{gap}}s before a new go an' {{max}}s most go length.",
        "disabledDescription": "Dis goin's-on kind stays exact an' ain't lumped.",
        "modes": {
          "default": "Use usual",
          "custom": "Own",
          "disabled": "Shut off"
        }
      },
      "types": {
        "pir": "PIR motion",
        "motion": "Motion",
        "door": "Door",
        "contact": "Contact",
        "window": "Winda",
        "generic": "Plain goin's-on"
      },
      "typeHelp": {
        "pir": "On by usual fer common PIR bursts.",
        "motion": "On by usual fer motion-style events.",
        "door": "Off by usual so open/shut Old Scraps stay exact.",
        "contact": "Off by usual so contact switches stay exact.",
        "window": "Off by usual so winda open/shut Old Scraps stay exact.",
        "generic": "Off by usual fer mystery or mixed goin's-on."
      },
      "fields": {
        "gapSeconds": "Start new go after",
        "gapSecondsHelp": "If da same snitch reports again after dis many seconds, show it as a new goin's-on row.",
        "maxSessionSeconds": "Most lumped go",
        "maxSessionSecondsHelp": "Longest one squashed go can cover before later events start a new one."
      },
      "sensor": {
        "title": "Goin's-on squashin'",
        "description": "Override goin's-on lumpin' fer dis snitch only. Alarm triggerin' still uses da first event right away.",
        "modes": {
          "default": "Use system usual",
          "enabled": "Always lump dis snitch",
          "disabled": "Never lump dis snitch"
        }
      },
      "card": {
        "repeatCount": "{{count}} events",
        "repeatCount_one": "{{count}} event"
      },
      "history": {
        "session": "Goin's-on go",
        "sessionSummary": "{{count}} raw event(s) over {{seconds}}s",
        "started": "Started",
        "ended": "Ended"
      }
    },
    "errors": {
      "unexpected": "Summat unexpected went wrong",
      "loadConfig": "Bah! Couldn't haul in da setup",
      "panelSectionFailed": "Panel bit didn't load",
      "sectionFailedToLoad": "Panel bit didn't load",
      "sectionFailedToRender": "Panel bit didn't draw",
      "configReloadFailed": "Setup reload didn't work",
      "retry": "Have Anuvver Go",
      "reloadPanel": "Reload panel",
      "resumeRecovered": "Panel woke back up after da browser snooze",
      "activeTabUnavailable": "Dat bit ain't about no more",
      "saveFailed": "Save didn't stick",
      "adminPinRequired": "Admin PIN needed fer dis change",
      "reloadFailed": "Reload didn't work",
      "actionFailed": "Dat didn't work",
      "adminPinTitle": "Confirm wiv admin PIN",
      "admin_pin_required": "Admin PIN needed fer dis change",
      "transitionRecovered": {
        "title": "Alarm switch-over patched up",
        "message": "Last guard-settin' didn't finish, so da alarm went back to Disarmed."
      },
      "adminPinNotEntered": "Not saved. Dis change needs an admin PIN.",
      "adminPinWrong": "Not saved. Dat admin PIN is wrong.",
      "door_side_unknown": "RUBISE didn't hear da door clear. Open or shut it once, den answer again.",
      "integrated_rf_bridge_disabled": "RF Bridge is off. Turn it on in RF Bridge settings.",
      "notifications_disabled": "Da Shoutin' is off. Turn it on in Da Shoutin'.",
      "notification_device_disabled": "Dis gubbin don't get RUBISE shouts yet. Turn it on first.",
      "no_enabled_notification_targets": "No gubbin is turned on for shoutin' yet.",
      "pin_already_in_use": "Dis PIN is already took. Pick anuvver.",
      "invalid_pin_format": "A PIN got 4 to 10 numbers."
    },
    "overview": {
      "currentState": "How fings stand",
      "armDisarm": "Guard / Stand Down",
      "dashboards": "Dashboard",
      "enterPin": "Punch in PIN",
      "pinRequired": "PIN needed",
      "submit": "Send It",
      "cancelAction": "Nah",
      "noActiveZones": "No turf squealin'",
      "sensorsOnline": "Snitches online",
      "zonesCovered": "Turf watched",
      "recentActivity": "Latest goin's-on",
      "hero": {
        "title": "Alarm Right Now",
        "description": "Boss Lookout's fer checkin' health an' gettin' about. Use da Smart Alarm Card fer guard/stand down buttons.",
        "ready": "Ready",
        "protected": "Guarded",
        "pending": "Settin' guard or hangin' on",
        "triggered": "ALARM TRIGGERED!",
        "triggeredBy": "Set off by {{sensor}}",
        "exitDelay": "Exit delay: {{seconds}}s",
        "entryDelay": "Entry delay: {{seconds}}s",
        "waiting": "Waitin' fer news",
        "lastActivity": "Last stirrin': {{sensor}} · {{time}}",
        "noActivity": "No snitch stirrin' lately"
      },
      "actions": {
        "openAlarmCard": "Open Alarm Card",
        "openHistory": "Open Old Scraps",
        "enableHistory": "Switch On Old Scraps",
        "openNotifications": "Open Da Shoutin'",
        "openSensors": "Open Da Snitches",
        "openSensorAlerts": "Open Snitch Yells",
        "openSystem": "Open Boss Tent",
        "openUsers": "Open Da Mob",
        "openRecipes": "Open Cunnin' Plans",
        "openRfBridge": "Open RF Bridge",
        "openEspHome": "Open ESPHome Tinkerin'"
      },
      "tones": {
        "ok": "OK",
        "info": "Da Gossip",
        "warn": "Needs a lookin' at",
        "critical": "Real Bad",
        "neutral": "How it stands"
      },
      "health": {
        "title": "System Health",
        "description": "Little health cards fer da main bits o' RUBISE Home Alarm.",
        "notifications": {
          "title": "Shout targets",
          "ok": "All switched-on targets reachable",
          "unavailable": "{{count}} target(s) ain't about",
          "disabled": "Shouts shut off"
        },
        "sensors": {
          "title": "Snitch tally",
          "ok": "No squealin' snitches reported",
          "active": "{{count}} squealin' snitch(es)"
        },
        "system": {
          "title": "System setup",
          "ok": "Main setup looks ready",
          "historyOff": "Old Scraps panel shut off"
        },
        "automation": {
          "title": "Auto-doin's tally",
          "summary": "{{reactions}} reactions · {{schedules}} schedules",
          "invalid": "{{count}} duff schedule(s)"
        },
        "rfBridge": {
          "title": "RF Bridge Gubbinz",
          "active": "Engine runnin'",
          "enabled": "Switched on, waitin' fer stirrin'",
          "disabled": "Built-in RF Bridge shut off"
        },
        "esphome": {
          "title": "ESPHome Tinkerin'",
          "summary": "{{count}} looked-after gubbin(s)",
          "empty": "No looked-after gubbinz"
        }
      },
      "metrics": {
        "enabled": "Switched on",
        "available": "Ready",
        "unavailable": "Ain't About",
        "total": "Da lot",
        "managed": "Looked after",
        "known": "Known",
        "alerts": "Yells",
        "alertRules": "Yell rules",
        "armModes": "Guard plans",
        "visibleZones": "Turf on show",
        "admins": "Bosses",
        "users": "Da Mob",
        "otherUsers": "Uvver lot",
        "alarmActions": "Alarm doin's",
        "inputAdapters": "Input hook-ups",
        "schedules": "Schedules",
        "targets": "Targets",
        "reactions": "Reactions",
        "actionSchedules": "Doin' schedules",
        "vacationSchedules": "Holiday schedules",
        "alarmSchedules": "Alarm schedules",
        "paired": "Paired",
        "warnings": "Warnin's",
        "bursts": "Bursts",
        "runtime": "Engine",
        "devices": "Gubbinz",
        "panels": "Panels"
      },
      "attention": {
        "title": "Needs A Lookin' At",
        "description": "Fings to sort, wiv a clear why an' what it hurts.",
        "dismiss": "Wave Off",
        "dismissAria": "Wave off {{title}}",
        "showDismissed": "Show waved off ({{count}})",
        "dismissedDescription": "Current notes got waved off. Dey come back if dat health fing changes.",
        "labels": {
          "reason": "Why:",
          "impact": "Why it matters:"
        },
        "notificationsDisabled": {
          "title": "Shouts are shut off",
          "description": "RUBISE is set not to send no shouts.",
          "reason": "Da big Shouts switch is off.",
          "impact": "Alarm, SOS, an' Snitch Yell goin's-on might still get noted, but nobody will get told through yer targets."
        },
        "noNotificationTargets": {
          "title": "No shout targets set up",
          "description": "Nowhere fer da yells to go.",
          "reason": "No mobile app, notify service, or own event target set up.",
          "impact": "Even if shouts are on, RUBISE has nowhere to send alarm or snitch yells."
        },
        "notificationRuleNoRecipients": {
          "title": "\"{{rule}}\" shouts at nobody",
          "description": "Dis shout is on, but none o' its mobs has a switched-on phone or target.",
          "reason": "Every mob on dis rule is empty, or their gubbinz are shut off or not given to a boss.",
          "impact": "When dis happens, RUBISE notes it but nobody gets a shout. Bung a gubbin in da mob or pick anuvver mob."
        },
        "notificationUnavailable": {
          "title": "{{count}} shout target(s) ain't about",
          "description": "One or more switched-on shout targets can't be reached right now.",
          "reason": "{{count}} switched-on target(s) say dey ain't about or got no status.",
          "impact": "Big alarm or snitch yells might not reach every gubbin or service ya meant."
        },
        "noManagedSensors": {
          "title": "No looked-after alarm snitches",
          "description": "Da alarm has no looked-after snitches to size up.",
          "reason": "No RUBISE looked-after snitches set up.",
          "impact": "Turf an' guard plans can't guard da home till snitches get added an' given out."
        },
        "activeSensors": {
          "title": "{{count}} squealin' snitch(es)",
          "description": "Snitches squeal while da alarm state makes 'em matter.",
          "reason": "Da alarm is on guard, settin' guard, hangin' on, or triggered an' {{count}} snitch(es) squealin'.",
          "impact": "Open or squealin' snitches might mess wiv readiness, entry/exit delay, or why it went off."
        },
        "sensorAlertsDisabled": {
          "title": "Snitch Yells set up but shut off",
          "description": "Quiet-sneak yells are set up but won't go off.",
          "reason": "{{count}} Snitch Yell rule(s) sit dere while da Snitch Yells bit is shut off.",
          "impact": "Da main alarm's same as ever, but dem shout-only rules won't shout when matchin' snitches or turf wake up."
        },
        "historyDisabled": {
          "title": "Old Scraps panel shut off",
          "description": "Da proper built-in Old Scraps panel ain't signed up.",
          "reason": "Da Alarm Old Scraps panel knob is off.",
          "impact": "Boss Lookout can still show a short bit o' latest goin's-on, but full timelines, replays, heatmaps, an' exports ain't about in da sidebar."
        },
        "noAdmins": {
          "title": "No bosses set up",
          "description": "No RUBISE mob member got da boss job right now.",
          "reason": "Da Mob list got no boss-job mob members.",
          "impact": "Lookin' after an' rescue jobs can get muddled cuz boss-only doin's need a boss."
        },
        "invalidSchedules": {
          "title": "{{count}} duff schedule(s)",
          "description": "Some Cunnin' Plans schedules couldn't be signed up by da scheduler.",
          "reason": "{{count}} schedule(s) got duff time, day, doin', or safety setup.",
          "impact": "Dem schedules will not run till dere setup gets fixed."
        },
        "noNextRun": {
          "title": "{{count}} schedule(s) got no next run",
          "description": "Some switched-on schedules ain't lined up to run again.",
          "reason": "{{count}} schedule(s) switched on but got no run comin'.",
          "impact": "Might be left out on purpose, or da days, time, doin's, or plan limits need a tinker."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge shut off wiv paired snitches",
          "description": "Paired RF snitches are dere, but da built-in RF Bridge engine is off.",
          "reason": "Da RF Bridge has paired snitches stored while built-in RF listenin' is shut off.",
          "impact": "Stored RF snitch notes stay, but live RF stirrin' will not go through da built-in bridge."
        },
        "rfWarnings": {
          "title": "{{count}} RF Bridge warnin'(s)",
          "description": "RF Bridge checks found warnin' lots dat might need a look.",
          "reason": "{{count}} RF Bridge warnin' lot(s) reported right now.",
          "impact": "Some RF snitches might have mappin', spottin', hushin', or triggerin' troubles."
        },
        "esphomeWarnings": {
          "title": "{{count}} ESPHome warnin'(s)",
          "description": "ESPHome Tinkerin' got warnin's from da builds or gubbinz.",
          "reason": "{{count}} ESPHome warnin'(s) reported right now.",
          "impact": "Built panels or looked-after modules might still work, but eyeball dere setup before ya trust 'em."
        }
      },
      "registry": {
        "description": "Health right now from da shared engine checks. Healthy extra bits stay small.",
        "openConfiguration": "Eyeball setup",
        "healthySystems": "Healthy bits ({{count}})",
        "details": "Da details ({{count}})",
        "noConfigured": "No bits set up",
        "loading": "Haulin' in system health.",
        "states": {
          "healthy": "OK",
          "informational": "Da Gossip",
          "degraded": "Needs a lookin' at",
          "critical": "Real Bad",
          "unknown": "Dunno",
          "disabled": "Shut off",
          "not_configured": "Not set up"
        },
        "categories": {
          "core_protection": "Main guard",
          "communications": "Comms",
          "automation": "Auto-doin's",
          "integrity": "Wholeness an' upkeep"
        },
        "providers": {
          "alarm_runtime": "Alarm engine",
          "protection_coverage": "What's guarded",
          "sensors": "Da Snitches",
          "cameras": "Cameras",
          "credentials_access": "Keys an' gettin' in",
          "notifications": "Shout delivery",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge Gubbinz",
          "esphome": "ESPHome",
          "recipes": "Cunnin' Plans an' schedules",
          "sensor_alerts": "Snitch Yells",
          "storage": "Storage health",
          "backup_recovery": "Backup an' rescue",
          "sos_duress": "SOS / Duress, Oi!",
          "phone_departure": "Phone Leavin'",
          "capability_registry": "Alarm doin's",
          "configuration_sync": "Setup sync",
          "history_retention": "Old Scraps keepin'",
          "guided_test": "Guided alarm test"
        },
        "summary": {
          "access": "{{users}} mob members; {{admins}} bosses",
          "sos": "SOS trouble goin' on: {{active}}",
          "phoneDeparture": "{{rules}} Smart Arm rules; {{profiles}} spot profiles",
          "capabilities": "{{targets}} signed-up targets; {{unavailable}} ain't about",
          "sync": "Setup revision {{revision}} is synced up",
          "history": "Old Scraps kept: {{days}} days",
          "guidedTest": "Guided test: {{status}}",
          "alarmRuntime": "Right now: {{state}}",
          "protection": "{{modes}} switched-on plans guard {{sensors}} snitches",
          "sensors": "{{enabled}} switched on; {{unavailable}} ain't about",
          "cameras": "{{enabled}} camera spottin's in use; {{unavailable}} ain't about",
          "notifications": "{{available}} o' {{eligible}} switched-on targets reachable",
          "mqtt": "{{subscriptions}} live sign-ups",
          "rfBridge": "{{paired}} paired snitches; engine runnin': {{runtime}}",
          "esphome": "{{enabled}} switched-on gubbinz; {{unavailable}} ain't about; {{unknown}} waitin' on live status",
          "recipes": "{{active}} live auto-doin's; {{invalid}} duff",
          "sensorAlerts": "{{rules}} rules; {{suspended}} on hold",
          "storage": "Main storage writes get watched",
          "backup": "{{snapshots}} rescue snapshots ready",
          "checkFailed": "Dis health check couldn't finish",
          "unknown": "Health's a mystery right now",
          "sosClear": "No SOS trouble goin' on · delivery targets: {{targets}}",
          "sosActive": "SOS trouble goin' on · delivery targets: {{targets}}",
          "rfBridgeRunning": "Listener runnin' · paired snitches: {{paired}}",
          "rfBridgeStopped": "Listener stopped · paired snitches: {{paired}}"
        },
        "metrics": {
          "needs_review": "Needs a look",
          "active_incident": "Live trouble",
          "delivery_targets": "Delivery targets",
          "profiles": "Profiles",
          "targets": "Targets",
          "revision": "Revision",
          "retention_days": "Keepin' days",
          "active_session": "Live session",
          "state": "State",
          "transition": "Switch-over",
          "enabled_modes": "Switched-on plans",
          "protected_sensors": "Guarded snitches",
          "zones": "Our Turf",
          "enabled": "Switched on",
          "unavailable": "Ain't About",
          "active": "Awake",
          "users": "Da Mob",
          "admins": "Bosses",
          "reachable": "Reachable",
          "needs_attention": "Need a lookin' at",
          "unknown": "Dunno",
          "subscriptions": "Sign-ups",
          "available": "Ready",
          "paired": "Paired",
          "runtime": "Engine",
          "warnings": "Warnin's",
          "invalid": "Duff",
          "rules": "Rules",
          "suspended": "On hold",
          "write_failures": "Write cock-ups",
          "blocked": "Writes blocked",
          "recovery_snapshots": "Rescue snapshots",
          "history_pending": "Old Scraps waitin' to save",
          "oldest_unsaved_seconds": "Oldest change not saved",
          "unmerged_bytes": "Old Scraps not yet merged",
          "merge_failures": "Merge cock-ups",
          "cleanup_backlog": "Cleanup pile-up",
          "rf_pending": "RF learnin' waitin' to save",
          "rf_unmerged_bytes": "RF learnin' not yet merged",
          "rf_commit_ms": "Last RF save time",
          "rf_cleanup_backlog": "RF cleanup pile-up",
          "pending_mutation_estimated_bytes": "Size o' changes not saved",
          "pending_mutation_count": "Changes not saved",
          "capacity_warning": "Disk's near full",
          "capacity_available": "Disk check workin'",
          "recovery_archive_bytes": "Rescue archive size"
        },
        "issues": {
          "guidedTest": {
            "title": "Latest guided test needs a look",
            "description": "{{count}} test bits failed or need a boss to eyeball 'em.",
            "impact": "Don't count da guard as fully checked till dem test bits get sorted.",
            "description_one": "{{count}} test bit failed or needs a boss to eyeball it."
          },
          "alarmUnavailable": {
            "title": "Alarm engine ain't about",
            "description": "Da main alarm entity ain't loaded right now.",
            "impact": "Alarm state an' safety doin's can't be trusted till da engine recovers."
          },
          "transition": {
            "title": "Alarm switch-over needs a look",
            "description": "Switch-over checks say da watchdog's muddled or failed.",
            "impact": "An entry or exit delay might not finish like it should."
          },
          "noModes": {
            "title": "No alarm guard plans switched on",
            "description": "Guard can't be set cuz every alarm plan is shut off.",
            "impact": "Da home got no guard plan it can use."
          },
          "sensorsUnavailable": {
            "title": "{{count}} switched-on snitches ain't about",
            "description": "Guard snitches ya set up are missin' or ain't about in Home Assistant.",
            "impact": "Dem spots might not report no sneaks.",
            "title_one": "{{count}} switched-on snitch ain't about"
          },
          "cameraDetection": {
            "title": "{{count}} camera spottin' inputs ain't about",
            "description": "A set-up camera spottin' entity is missin' or ain't about in Home Assistant.",
            "impact": "Dem camera alarm or yell lines can't report no new spottin's."
          },
          "notificationTarget": {
            "title": "A shout target needs a look",
            "description": "Da switched-on target ain't about right now ({{reason}}).",
            "impact": "Alarm or SOS shouts sent to dis target might not get dere."
          },
          "mqtt": {
            "title": "MQTT is on but ain't about",
            "description": "Da MQTT bridge can't use Home Assistant's MQTT hook-up right now.",
            "impact": "Set-up MQTT ins an' outs might stop updatin'."
          },
          "rfRuntime": {
            "title": "RF Bridge engine's snoozin'",
            "description": "Da built-in RF Bridge is on but no engine is runnin'.",
            "impact": "Paired RF snitch stirrin' might not reach da alarm."
          },
          "esphome": {
            "title": "{{name}} ain't about",
            "description": "RUBISE can't tell if dis gubbin works. A workin' one shouts at least once a minute, an' no shout came lately. Home Assistant might still say it's fine.",
            "impact": "Dis panel or module might not get or send alarm updates."
          },
          "sensorAlerts": {
            "title": "Snitch Yell rules need fixin' by hand",
            "description": "{{count}} rules lost shout hook-ups dat can't come back by demselves.",
            "impact": "Dem rules will not send yells till dere targets get eyeballed.",
            "description_one": "{{count}} rule lost shout hook-ups dat can't come back by demselves."
          },
          "sensorAlertsSuspended": {
            "title": "Snitch Yell rules on hold fer now",
            "description": "{{count}} rules waitin' on shout gubbinz dat got chucked out.",
            "impact": "Dem rules stay safe but can't deliver till a good route comes back.",
            "description_one": "{{count}} rule waitin' on shout gubbinz dat got chucked out."
          },
          "storage": {
            "title": "Main storage writes keep failin'",
            "description": "RUBISE spotted {{count}} storage write cock-ups in a row.",
            "impact": "Setup changes might not live through a restart; check storage health right now."
          },
          "backup": {
            "title": "Backup rescue failed",
            "description": "Da latest restore log says a rescue or roll-back failed.",
            "impact": "Eyeball da setup is whole before anuvver restore."
          },
          "sos": {
            "title": "SOS got no shout route",
            "description": "An SOS or duress trouble is goin' on, but no switched-on shout target fits.",
            "impact": "Emergency shouts can't get dere till a shout route comes back."
          },
          "phoneDeparture": {
            "title": "Phone Leavin' profiles need a look",
            "description": "{{count}} Smart Arm or spot profile(s) got duff hook-ups.",
            "impact": "Guard-on-leavin' might not run till dem profiles get fixed."
          },
          "capabilities": {
            "title": "Alarm doin' targets need a look",
            "description": "{{count}} switched-on doin' target(s) ain't about for sure.",
            "impact": "Cunnin' Plans or buttons using dem targets might not finish."
          },
          "history": {
            "title": "Old Scraps keepin' time is duff",
            "description": "Alarm Old Scraps is on, but its keepin' time ain't good.",
            "impact": "Old Scraps cleanup can't work right till dat knob gets fixed."
          },
          "checkFailed": {
            "title": "A system health check failed",
            "description": "One bit couldn't work out its health.",
            "impact": "Uvver health results still count, but dis bit's state is a mystery."
          },
          "noProtectingSensors": {
            "title": "No snitch guards yer home",
            "description": "You got snitches, but no guard plan dat's on uses any of 'em.",
            "impact": "Guardin' won't spot nuffin' till a plan watches a turf wiv snitches in it."
          },
          "sensorAlertsNoPhone": {
            "description": "Yell rules wiv nobody to tell: {{count}}."
          },
          "esphomeFirmware": {
            "title": "{{name}} needs new firmware",
            "description": "Da firmware on dis gubbin is too old fer dis RUBISE, so nuffin' it sends gets 'ere. Open ESPHome Tinkerin' in da RUBISE panel, rebuild da gubbin's file an' flash it.",
            "impact": "Till den, a keypad or reader can't arm or disarm, an' a relay don't pass on its 433 MHz sensors."
          },
          "esphomeRfSensors": {
            "title": "433 MHz sensors might show an old state",
            "description": "No relay is known to work, so RUBISE don't 'ear yer 433 MHz sensors ({{count}}). Each one keeps showin' its last state.",
            "impact": "An open door can look shut, an' dese sensors can't set off da alarm."
          }
        }
      },
      "activity": {
        "title": "Latest Goin's-on",
        "description": "A light peek at latest snitch stirrin'. Open Old Scraps fer da full log.",
        "empty": "No goin's-on to show yet.",
        "unknownTime": "Dunno when",
        "justNow": "just now",
        "minutesAgo": "{{count}} min ago",
        "hoursAgo": "{{count}} h ago"
      },
      "quickActions": {
        "title": "Quick Doin's",
        "description": "Hop to da right setup or lookin'-after spot.",
        "sensors": "Da Snitches",
        "sensorAlerts": "Snitch Yells",
        "notifications": "Da Shoutin'",
        "rfBridge": "RF Bridge Gubbinz",
        "esphomeManager": "ESPHome Tinkerin'",
        "recipes": "Cunnin' Plans",
        "alarmCard": "Da Big Alarm Slab",
        "history": "Old Scraps",
        "guidedTest": "Run guided alarm test"
      },
      "cards": {
        "companionTargets": "Companion shout targets",
        "cameras": "Looked-after cameras",
        "notificationTargets": "Shout Targets",
        "sensorSummary": "Snitch Tally",
        "systemSetup": "System Setup",
        "automationSummary": "Auto-doin's Tally"
      },
      "status": {
        "allTargetsReachable": "All switched-on targets reachable",
        "noEnabledTargets": "No switched-on shout targets",
        "noActiveSensorAlerts": "No live snitch yells",
        "historyPanelEnabled": "Old Scraps panel switched on",
        "historyPanelDisabled": "Old Scraps panel shut off",
        "noAutomationRecipes": "No auto-doin' plans set up",
        "moreUnavailable": "{{count}} more ain't about",
        "armModesEnabled": "{{count}} guard plans switched on",
        "usersGuests": "{{users}} mob members, {{guests}} guests",
        "reactionsSchedules": "{{reactions}} reactions, {{schedules}} schedules",
        "targetsCount": "{{count}} target(s)",
        "knownSensorsCount": "{{count}} known snitch(es)",
        "sensorAlertsCount": "{{count}} snitch yell(s)",
        "actionTargetsCount": "{{count}} doin' target(s)",
        "armModesEnabled_one": "{{count}} guard plan switched on"
      }
    },
    "setupWizard": {
      "title": "Guided Alarm Setup",
      "description": "Set up mob, turf, guard plans, shout targets, RUBISE App phones, SOS, Gubbinz/cameras, an' a snitch map — full tabs one click off.",
      "loading": "Haulin' setup status...",
      "exit": "Shut It",
      "back": "Back",
      "next": "Next",
      "skip": "Skip fer now",
      "finish": "Finish setup check",
      "saved": "Saved. Guided Setup freshened da readiness checks.",
      "notCompleted": "Setup wizard ain't done yet.",
      "lastCompleted": "Last done: {{time}}",
      "stepProgress": "Step {{current}} o' {{total}}",
      "testResult": "{{status}} at {{time}}",
      "welcome": {
        "title": "Set up RUBISE Home Alarm wivout leavin' da wizard",
        "description": "Dis helper makes da must-have mob, turf, guard plans, shout targets, RUBISE App phone path, SOS / Duress check, Old Scraps knobs, Gubbinz/camera tips, an' a snitch tour used by da rest o' da panel.",
        "principle": "Da wizard writes da same setup as da normal tabs. It only keeps setup progress on da side."
      },
      "overviewPrompt": {
        "title": "Finish guided alarm setup",
        "description": "A short wizard checks mob, turf, guard plans, shouts, RUBISE App phones, SOS / Duress, Old Scraps, Gubbinz/cameras, an' how snitches get added.",
        "start": "Start guided setup",
        "dismiss": "Wave Off"
      },
      "status": {
        "ready": "Ready",
        "warning": "Needs a look",
        "missing": "Missin'",
        "optional": "Extra",
        "skipped": "Skipped"
      },
      "readiness": {
        "ready": "Setup now passes dis check.",
        "warning": "Dis bit works, but give it a look or a test.",
        "missing": "Dis needed bit still needs setup before ya trust da alarm.",
        "optional": "Dis step's extra fer shout-only or by-hand setups.",
        "skipped": "Ya picked skippin' dis step fer now."
      },
      "overall": {
        "ready": {
          "title": "Setup looks ready",
          "description": "Needed alarm setup checks passed. Extra bits can get polished later."
        },
        "warning": {
          "title": "Setup works, wiv bits to eyeball",
          "description": "No needed bit's missin', but test or eyeball some bits before ya trust da system."
        },
        "missing": {
          "title": "Setup still needs must-haves",
          "description": "Finish da missin' bits before trustin' RUBISE Home Alarm to guard ya."
        }
      },
      "steps": {
        "welcome": {
          "short": "Welcome, boss",
          "title": "Welcome, boss",
          "description": "Start wiv da must-haves; big-brain setup's one click off.",
          "helper": "Use dis wizard fer first-run setup. Open da full tabs when ya need fine tinkerin'."
        },
        "users": {
          "short": "Da Mob",
          "title": "Mob an' PINs",
          "description": "Make sure at least one switched-on boss can run an' rescue da alarm.",
          "helper": "Make a boss wiv a PIN or supported key. PIN values get written through da same safe user APIs as da Mob tab."
        },
        "zones": {
          "short": "Our Turf",
          "title": "Alarm turf",
          "description": "Make da normal alarm spots snitches belong to.",
          "helper": "Use turf fer real alarm coverage. Yell-only an' SOS-only spots stay apart from normal alarm triggerin'."
        },
        "sensors": {
          "short": "Da Snitches",
          "title": "Da Snitches",
          "description": "Eyeball looked-after snitches an' give switched-on ones to normal alarm turf.",
          "helper": "Snitches get set up in da full Da Snitches tab so pairin', hook-ups, an' check lines stay seen."
        },
        "modes": {
          "short": "Guard Plans",
          "title": "Guard plans",
          "description": "Check Guard, Mob In or Guard, Mob Out watches at least one normal turf.",
          "helper": "Eyeball which turf joins each guard plan. Da wizard just checks readiness; it does not set guard."
        },
        "notifications": {
          "short": "Targets",
          "title": "Shout targets",
          "description": "Set up at least one switched-on shout gubbin or mob (Home Assistant notify services, HTML5, or uvver targets).",
          "helper": "Use dis step fer plain notify services an' mobs. RUBISE App phones get set up next step under Gubbinz."
        },
        "mobile": {
          "short": "Phones",
          "title": "RUBISE App / phones",
          "description": "Sign up companion phones so dey become shout targets an' can unlock safe phone doin's later.",
          "helper": "Phones sign up under Devices → Notification Devices. Dis step does not set up cloud App Check."
        },
        "notification_test": {
          "short": "Test shout",
          "title": "Shout delivery test",
          "description": "Send a safe setup test shout to check delivery works.",
          "helper": "Dis just sends a test message. It does not trigger da alarm, SOS / Duress, Snitch Yells, or recipes."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Duress, Oi!",
          "description": "Eyeball emergency PINs, silent duress, panic ways, an' shout targets.",
          "helper": "SOS / Duress is extra, but sort emergency ways on purpose before anyone leans on it."
        },
        "history_card": {
          "short": "Old Scraps/card",
          "title": "Old Scraps an' Smart Alarm Card",
          "description": "Make sure ya got a clear everyday control spot an' a way to check Old Scraps.",
          "helper": "Boss Lookout's a health board. Da Smart Alarm Card is fer buttons, an' Old Scraps is da full log."
        },
        "devices": {
          "short": "Gubbinz",
          "title": "Gubbinz an' cameras",
          "description": "Use da Gubbinz hub fer phones, cameras, alarm doin's, event sources, an' life tools.",
          "helper": "Cameras signed up here make looked-after Camera Snitches ya later give turf in Da Snitches or Our Turf."
        },
        "sensors_guide": {
          "short": "Snitch map",
          "title": "How snitches get into RUBISE",
          "description": "Snitches live in da Snitches tab. RF Bridge, MQTT War Drums, ESPHome Tinkerin', an' Cameras each feed dat list diff'rent.",
          "helper": "Dis step explains da map. It don't pair gubbinz or tinker snitch notes."
        },
        "review": {
          "short": "Eyeball",
          "title": "Readiness check",
          "description": "Eyeball da setup tally an' finish da wizard.",
          "helper": "Finishin' da wizard keeps a readiness snapshot fer da screen. It don't change alarm state or ways."
        }
      },
      "actions": {
        "openUsers": "Open Da Mob",
        "openZones": "Open Our Turf",
        "openSensors": "Open Da Snitches",
        "openRfBridge": "Open RF Bridge",
        "openMqttManager": "Open MQTT War Drums",
        "openEsphomeManager": "Open ESPHome Tinkerin'",
        "openDevices": "Open Gubbinz",
        "openMobileDevices": "Open Gubbinz (phones)",
        "openCameras": "Open Cameras",
        "openAlarmActions": "Open Alarm Doin's",
        "openModes": "Open Guard Plans",
        "openNotifications": "Open Da Shoutin'",
        "openSos": "Open SOS / Duress",
        "sendTestNotification": "Send test shout",
        "saveUser": "Save mob member",
        "updateUser": "Update mob member",
        "saveZone": "Save turf",
        "saveMode": "Save plan",
        "saveNotifyTarget": "Save target",
        "saveNotificationGroup": "Save mob",
        "saveSos": "Save SOS / Duress basics",
        "saveHistoryCard": "Save Old Scraps an' card knobs",
        "openRecipes": "Open Cunnin' Plans",
        "openAlarmCard": "Open Alarm Card",
        "openHistory": "Open Old Scraps",
        "openOverview": "Open Boss Lookout",
        "openTab": "Open tab",
        "markReviewed": "Mark eyeballed"
      },
      "fields": {
        "testTarget": "Test target",
        "severity": "Test nastiness",
        "userToEdit": "Mob member to tinker",
        "createNewUser": "Make new mob member",
        "userName": "Mob name",
        "role": "Job",
        "userEnabled": "Mob member switched on",
        "pin": "PIN",
        "confirmPin": "Confirm PIN",
        "adminPin": "Admin PIN",
        "zoneToEdit": "Turf to tinker",
        "createNewZone": "Make new turf",
        "zoneName": "Turf name",
        "zoneSensors": "Snitches on dis turf",
        "sensorToEdit": "Snitch to tinker",
        "createNewSensor": "Make new snitch",
        "sensorSource": "Snitch source",
        "sensorId": "Snitch ID",
        "sensorIdHelper": "Use a fixed small-letter ID like entry_door.",
        "sensorName": "Snitch name",
        "sensorType": "Snitch kind",
        "zone": "Turf",
        "noZone": "No turf yet",
        "recommendedHaSensor": "Boss-picked Home Assistant snitch",
        "chooseHaSensor": "Pick Home Assistant snitch",
        "entityId": "Entity ID",
        "mqttTopic": "MQTT topic",
        "mqttTopicHelper": "Use da own-snitch topic dat shouts dis snitch's state.",
        "sensorEnabled": "Snitch switched on",
        "armMode": "Guard plan",
        "modeLabel": "Plan's tag",
        "triggerType": "Trigger kind",
        "exitDelay": "Exit delay",
        "entryDelay": "Entry delay",
        "modeEnabled": "Plan switched on",
        "activeZones": "Live turf",
        "notificationsEnabled": "Shouts switched on",
        "notifyService": "Notify service",
        "notifyServiceHelper": "Like: notify.mobile_app_pixel_9",
        "notifyName": "Target name",
        "notificationLanguage": "Shout tongue",
        "targetEnabled": "Target switched on",
        "groupName": "Mob name",
        "sosEnabled": "Switch on SOS / Duress",
        "defaultDuressBehavior": "Usual Duress ways",
        "defaultSosBehavior": "Usual SOS ways",
        "actionType": "Doin' kind",
        "actionName": "Doin' target name",
        "actionEntityId": "Doin' entity ID",
        "eventType": "Event kind",
        "eventDataJson": "Event data JSON",
        "actionTarget": "Doin' target",
        "testAction": "Test doin'",
        "historyPanel": "Switch on Old Scraps panel",
        "cardResourceUrl": "Smart Alarm Card resource URL"
      },
      "lists": {
        "users": "Da Mob",
        "credentials": "Key hook-back notes",
        "zones": "Our Turf",
        "sensors": "Da Snitches",
        "notificationTargets": "Shout targets",
        "actionTargets": "Doin' targets",
        "companionTargets": "RUBISE App companion targets",
        "cameras": "Looked-after cameras"
      },
      "direct": {
        "users": {
          "title": "Make or tinker a mob member",
          "enabledHelp": "Shut-off mob members stay saved but can't work da alarm.",
          "adminPinHelp": "Needed when old guarded knobs want a boss confirm.",
          "firstAdminHelp": "No RUBISE boss yet, so ya can make da first one wivout an admin PIN. Boss profiles can change every knob an' open da setup from da app. Fer everyday, give a User profile."
        },
        "zones": {
          "title": "Make or tinker a normal alarm turf",
          "templates": {
            "entrance": "Front Gate",
            "perimeter": "Edges",
            "interior": "Inside",
            "garage": "Garage",
            "outdoor": "Outside"
          }
        },
        "sensors": {
          "title": "Make or tinker a looked-after snitch",
          "enabledHelp": "Shut-off snitches stay saved but don't join guard plans.",
          "rfHelp": "RF pairin' happens in da RF Bridge tab so pairin' bits ain't lost durin' checks."
        },
        "modes": {
          "title": "Set up a normal guard plan",
          "enabledHelp": "Shut-off plans stay saved but ain't offered as guard doin's.",
          "advancedTitle": "Plan coverage",
          "advancedHelp": "Pick which turf dis plan guards. Entry an' exit delays use seconds."
        },
        "notifications": {
          "explanation": "Make a switched-on shout target or mob so alarm goin's-on reach folks.",
          "enabledHelp": "Shuttin' shouts off keeps targets saved but stops normal delivery.",
          "targetTitle": "Add a notify service or plain target",
          "targetEnabledHelp": "Shut-off targets stay saved but get nuffin'.",
          "groupTitle": "Add a shout mob",
          "groupsExisting": "Old mobs are listed in Da Shoutin' > Groups.",
          "groupsEmpty": "No shout mobs set up yet."
        },
        "actions": {
          "title": "Add a safe doin' target",
          "entityHelp": "Use a workable Home Assistant entity like light.hall, switch.siren, scene.night, or script.alert."
        },
        "history": {
          "explanation": "Switch on Old Scraps an' make sure da Smart Alarm Card resource is ready fer dashboards.",
          "historyHelp": "Old Scraps keeps da full event log fer checkin' an' trouble-chasin'.",
          "cardHelp": "Use da installed Smart Alarm Card resource URL unless ya host da card somewhere else."
        },
        "mobile": {
          "explanation": "Da RUBISE App signs up under Devices → Notification Devices. Once hooked, da phone's a shout target an' can later unlock safe phone doin's after setup checks.",
          "statusTitle": "Phone sign-up status",
          "empty": "No RUBISE App companion shout targets hooked yet.",
          "pendingHelp": "{{count}} waitin' sign-up(s) need boss setup in Gubbinz.",
          "helper": "Allow own phone sign-up on da mob member if needed, den finish da waitin' sign-up on Devices → Notification Devices."
        },
        "devices": {
          "explanation": "Gubbinz is da hub fer phones, cameras, alarm doin's, event sources, an' life tools. Heavy sign-up stays in dat tab.",
          "hubTitle": "Gubbinz hub",
          "hubBody": "Use Notification Devices fer RUBISE App phones, Cameras fer spottin' sources, Alarm Actions fer sirens/lights/scripts, an' Event Sources fer own ways in.",
          "camerasTitle": "Cameras",
          "camerasBody": "Sign up Home Assistant or ONVIF cameras, switch on spottin' lines (like Person), den give da Camera Snitches turf in Da Snitches or Our Turf.",
          "camerasEmpty": "No looked-after cameras yet."
        },
        "sensorsGuide": {
          "title": "Add yer snitches",
          "description": "Da alarm only cares 'bout snitches you add. Pick where yers come from.",
          "pathsTitle": "Where snitches come from",
          "assignReminder": "Once snitches are dere, give 'em turf an' check Guard, Mob In / Guard, Mob Out watches dat turf.",
          "paths": {
            "sensors": {
              "title": "Snitches tab",
              "body": "Add Home Assistant binary sensors an' uvver entities, eyeball stray ones, an' tinker looked-after snitch bits."
            },
            "rf_bridge": {
              "title": "RF Bridge Gubbinz",
              "body": "Pair RF snitches here. Paired gubbinz turn up as looked-after RF snitches in da Snitches tab."
            },
            "mqtt_manager": {
              "title": "MQTT War Drums",
              "body": "Switch on MQTT hook-ups an' findin'. Hooked topics become looked-after MQTT snitches."
            },
            "esphome_manager": {
              "title": "ESPHome Tinkerin'",
              "body": "Build an' run keypads, panels, an' key sniffers. Dis path's more gubbinz/control dan door/winda snitches."
            },
            "cameras": {
              "title": "Devices → Cameras",
              "body": "Camera spottin' lines make looked-after Camera Snitches dat can trigger or yell once given turf."
            }
          }
        }
      },
      "sos": {
        "explanation": "SOS / Duress handles emergency-only signals. Duress is fer sneaky forced stand-downs; SOS is fer clear panic or help-now.",
        "enabledHelp": "Lets emergency PINs, set sources, card wiggles, an' gubbin panels make SOS / Duress trouble.",
        "duressPinHelp": "Usual Duress PIN: {{pin}}. Use when sumone's forcin' ya to stand down; trusted mates get a quiet shout.",
        "sosPinHelp": "Usual SOS PIN: {{pin}}. Use fer clear emergency, loud panic, note-only, or triggerin' da alarm, by da set ways.",
        "defaultPinWarning": "Usual emergency PINs are easy to guess. Change both before trustin' SOS / Duress mode, or clearly allow usuals fer testin'.",
        "adminPinHelp": "Needed cuz SOS / Duress knobs are safety-touchy.",
        "behaviorGuide": "Ways guide",
        "targetsConfigured": "SOS / Duress has {{groups}} shout mob(s) an' {{devices}} straight gubbin(s) picked.",
        "inheritsNotificationTargets": "No SOS / Duress own targets picked yet. It can still use old shout knobs; {{count}} switched-on shout target(s) are ready.",
        "noNotificationTargets": "No switched-on shout targets yet. Add one before trustin' SOS / Duress yells."
      },
      "review": {
        "coreTitle": "Main setup tally",
        "optionalTitle": "Extra big-brain bits",
        "optionalDescription": "Dese tabs are handy, but not needed to finish first-run setup. Open 'em when ya need deeper tinkerin'.",
        "tabGuideTitle": "What each tab does",
        "tabGuideDescription": "Use dis quick map when ya need to know where a knob lives.",
        "status": {
          "configured": "Set up",
          "reviewed": "Eyeballed",
          "notReviewed": "Not eyeballed",
          "available": "Ready",
          "disabled": "Shut off"
        },
        "optionalDetails": {
          "configured": "Setup's dere in dis bit.",
          "notConfigured": "No setup found yet; only look if ya need dis.",
          "available": "Ready fer settin' up later.",
          "disabled": "Bit's shut off or ain't about."
        },
        "tabs": {
          "overview": {
            "title": "Boss Lookout",
            "description": "Health board, readiness tally, lookin'-at fings, latest goin's-on, an' shortcuts."
          },
          "users": {
            "title": "Da Mob",
            "description": "Folks, admin PINs, keys, PIN lockout, an' account gettin'-in."
          },
          "modes": {
            "title": "Guard Plans",
            "description": "Guard, Mob In, Guard, Mob Out, Night, Holiday, delays, an' turf joinin'."
          },
          "zones": {
            "title": "Our Turf",
            "description": "Named alarm spots like front gate, edges, inside, garage, or outside."
          },
          "sensors": {
            "title": "Da Snitches",
            "description": "Looked-after alarm snitch list. HA entities get added here; RF, MQTT, ESPHome, an' Cameras each feed it."
          },
          "sensor_alerts": {
            "title": "Snitch Yells",
            "description": "Yell-only rules dat shout wivout changin' da main alarm state."
          },
          "sos": {
            "title": "SOS / Duress, Oi!",
            "description": "Silent duress, panic ways, emergency PINs, sources, troubles, an' tests."
          },
          "notifications": {
            "title": "Da Shoutin'",
            "description": "Shout gubbinz, mobs, rules, gettin'-louder, nags, an' message moulds."
          },
          "recipes": {
            "title": "Cunnin' Plans",
            "description": "Alarm reactions, timed doin's, holiday schedules, an' alarm scheduler shortcuts."
          },
          "devices": {
            "title": "Gubbinz",
            "description": "Notification Devices (RUBISE App phones), Cameras, Alarm Sensors, Alarm Actions, Event Sources, an' life tools."
          },
          "mqtt_manager": {
            "title": "MQTT War Drums",
            "description": "Extra MQTT shoutin', orders, findin', an' MQTT-run snitches."
          },
          "rf_bridge": {
            "title": "RF Bridge Gubbinz",
            "description": "Built-in RF pairin', snitch knowin', check lines, checks, an' haul in/ship out."
          },
          "esphome_manager": {
            "title": "ESPHome Tinkerin'",
            "description": "Built ESPHome alarm panels, keypad wants, panels, an' gubbin status."
          },
          "alarm_card": {
            "title": "Da Big Alarm Slab",
            "description": "Smart Alarm Card setup, resources, dashboard ways, an' card looks."
          },
          "system": {
            "title": "Boss Tent",
            "description": "Big-boss setup, backup/restore, audit log, guided setup, an' upkeep tools."
          }
        }
      },
      "sensorSources": {
        "custom": "By-hand/own snitch",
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
        "custom_event": "Own event"
      },
      "testActions": {
        "turnOn": "Switch on",
        "turnOff": "Turn off",
        "toggle": "Flip"
      },
      "empty": {
        "noNotificationTargets": "No switched-on shout targets",
        "noneYet": "None yet",
        "noSensors": "No looked-after snitches yet",
        "noZones": "No normal turf yet",
        "noActionTargets": "No doin' targets yet"
      },
      "errors": {
        "loadFailed": "Bah! Couldn't haul in guided setup status.",
        "saveFailed": "Couldn't save guided setup progress.",
        "testFailed": "Couldn't send da setup test.",
        "nameRequired": "Name needed.",
        "pinRequired": "PIN needed.",
        "pinMismatch": "PINs don't match.",
        "adminPinRequired": "Admin PIN needed.",
        "userRequired": "Pick a mob member first.",
        "zoneNameRequired": "Turf name needed.",
        "sensorIdRequired": "Snitch ID needed.",
        "sensorIdFormat": "Snitch ID can use letters, numbers, underscores, an' hyphens.",
        "sensorNameRequired": "Snitch name needed.",
        "entityRequired": "Entity ID needed.",
        "topicRequired": "MQTT topic needed.",
        "notifyServiceRequired": "Notify service needed.",
        "groupNameRequired": "Mob name needed.",
        "eventTypeRequired": "Event kind needed.",
        "jsonRequired": "Event data gotta be good JSON. Use {} if no data's needed.",
        "actionTargetRequired": "Pick a doin' target first."
      },
      "metrics": {
        "users": "Da Mob",
        "admins": "Bosses",
        "admin_credentials": "Admin keys",
        "normal_zones": "Normal turf",
        "managed": "Looked after",
        "enabled": "Switched on",
        "enabled_modes": "Switched-on plans",
        "assigned_enabled": "Given an' on",
        "unassigned_enabled": "Homeless an' on",
        "rf_bridge_paired": "RF paired",
        "armed_home_zones": "Guard, Mob In turf",
        "armed_away_zones": "Guard, Mob Out turf",
        "armed_home_sensors": "Guard, Mob In snitches",
        "armed_away_sensors": "Guard, Mob Out snitches",
        "notifications_enabled": "Shouts switched on",
        "enabled_devices": "Switched-on gubbinz",
        "companion_devices": "Companion phones",
        "pending_registrations": "Sign-ups waitin'",
        "active_registrations": "Live sign-ups",
        "managed_cameras": "Looked-after cameras",
        "groups": "Mobs",
        "unavailable": "Ain't About",
        "ok": "How it went",
        "target_type": "Target kind",
        "target_id": "Target",
        "sent_devices": "Gubbinz sent to",
        "tested_at": "Tested at",
        "alarm_reactions": "Alarm reactions",
        "action_targets": "Doin' targets",
        "last_test": "Last test",
        "history_enabled": "Old Scraps switched on",
        "smart_card_ready": "Smart card ready",
        "sos_enabled": "SOS switched on",
        "duress_pin_enabled": "Duress PIN",
        "sos_pin_enabled": "SOS PIN",
        "skipped": "Skipped",
        "execution": "Runnin'",
        "message": "Message",
        "cameras": "Cameras",
        "devices_reviewed": "Gubbinz eyeballed",
        "enabled_managed": "Switched-on snitches"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "Taken",
        "armingHome": "Settin' guard, mob in",
        "armingAway": "Settin' guard, mob out",
        "armingNight": "Settin' night guard",
        "armingVacation": "Settin' guard, gone raidin'",
        "armingCustom": "Settin' own-way guard",
        "disarmed": "Stood down",
        "sosAcknowledged": "SOS heard",
        "sosCleared": "SOS cleared",
        "sending": "Sendin'...",
        "confirming": "Confirmin'...",
        "triggering": "Triggerin'...",
        "codeRequired": "Code needed",
        "invalidCode": "Duff code",
        "lockedOut": "Locked out - {{time}}",
        "commandNotAllowed": "Order not allowed",
        "cannotArmOpenSensors": "Can't set guard - snitches open",
        "alarmUnavailable": "Alarm ain't about",
        "commandRejected": "Order refused"
      },
      "unavailable": {
        "stateUnavailable": "State ain't about",
        "reconnecting": "Hookin' back...",
        "lastKnown": "Last known",
        "reconnectingLastKnown": "Hookin' back... showin' last known state.",
        "commandNotSent": "Order couldn't be sent. Home Assistant's hookin' back."
      },
      "pin": {
        "sosControlGeneric": "Doin' ready - punch in control PIN",
        "sosControlAcknowledge": "SOS goin' - punch in SOS control PIN to mark heard",
        "sosControlClear": "SOS goin' - punch in SOS control PIN to clear",
        "sosControlAcknowledgeThenClear": "SOS goin' - punch in SOS control PIN to mark heard. Punch again to clear."
      },
      "settings": {
        "title": "Boss Lookout card",
        "description": "Set up da little alarm card shown on da Boss Lookout tab.",
        "theme": {
          "label": "Card theme",
          "description": "Pick da colour style fer da Boss Lookout alarm card.",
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
          "description": "Slap da picked theme colour on doin' buttons, keypad trims, goin's-on panels, edges, an' glow. Real Bad alarm states still use warnin' colours."
        },
        "themeGlow": {
          "label": "Theme glow",
          "description": "Add a soft glow an' a splash o' theme colour to da card. Shut off fer a plain card.",
          "options": {
            "off": "Off",
            "soft": "Soft",
            "full": "Full"
          }
        },
        "showHeaderIcon": {
          "label": "Show top icon",
          "description": "Show da RUBISE badge, or yer own picture, next to da card title."
        },
        "activeSensorLimit": {
          "label": "Squealin' snitches shown",
          "description": "Set 0 to hide Squealin' Snitches. Use bigger numbers fer monitor or wall panel layouts."
        },
        "recentActivityLimit": {
          "label": "Goin's-on shown",
          "description": "Set 0 to hide Latest Goin's-on."
        },
        "keypadMode": {
          "label": "Keypad behaviour",
          "description": "Always show is handy fer wall panels.",
          "options": {
            "auto": "Show when needed",
            "always": "Always show keypad",
            "hidden": "Hide keypad"
          }
        },
        "pinPromptArm": {
          "label": "PIN ask fer settin' guard",
          "description": "Runs when da card asks fer a PIN before settin' guard. Engine PIN checks still go."
        },
        "pinPromptDisarm": {
          "label": "PIN ask fer stand down",
          "description": "Runs when da card asks fer a PIN before stand down. Engine PIN checks still go."
        },
        "pinPrompt": {
          "options": {
            "system": "Use alarm knobs",
            "always": "Always ask first",
            "onReject": "Ask only if needed"
          }
        },
        "fastFeedback": {
          "label": "Quick picture answer",
          "description": "Update da card right away while waitin' fer Home Assistant to confirm da alarm state."
        },
        "unavailableGrace": {
          "label": "Gone grace time",
          "description": "Keep da last known card state up fer dis many seconds while Home Assistant hooks back. Set 0 to show gone right away."
        },
        "showSensorSource": {
          "label": "Show snitch source"
        },
        "showSensorDuration": {
          "label": "Show snitch length"
        },
        "layout": {
          "label": "Card layout",
          "description": "Pick how much da Boss Lookout alarm card shows.",
          "options": {
            "auto": "Auto",
            "compact": "Squished",
            "standard": "Standard",
            "monitor": "Watch",
            "wallPanel": "Wall panel"
          }
        },
        "pinTakeoverEnabled": {
          "label": "PIN confirm screen",
          "description": "Show a sharp PIN confirm screen before guarded alarm orders go."
        },
        "pinTakeoverTimeout": {
          "label": "PIN confirm timeout",
          "description": "How long da confirm screen stays open before it calls off by itself."
        },
        "keypadButtonSize": {
          "label": "Keypad button size",
          "description": "Pick da keypad button size fer da Boss Lookout alarm card."
        },
        "keypadDensity": {
          "label": "Keypad gaps",
          "description": "Pick how tight da keypad's packed."
        },
        "sos": {
          "title": "SOS / Duress display",
          "description": "Pick how da Smart Alarm Card shows live emergency trouble. Silent duress stays hid unless ya switch it on.",
          "showSosIncidents": {
            "label": "Show SOS trouble",
            "description": "Show seen SOS or loud panic trouble on da card."
          },
          "showDuressIncidents": {
            "label": "Show duress trouble",
            "description": "Show silent duress trouble on dis card. Leave off fer shared or public dashboards."
          },
          "showButton": {
            "label": "Show SOS button",
            "description": "Adds a hold-to-confirm SOS button. It's off to start, so no daft panic pokes."
          },
          "holdSeconds": {
            "label": "SOS button hold time",
            "description": "How long da SOS button gets held before it asks ya."
          },
          "showAcknowledge": {
            "label": "Show 'heard ya' button",
            "description": "Let da card mark trouble as heard when da boss rules allow it."
          },
          "showClear": {
            "label": "Show clear button",
            "description": "Let da card clear trouble when da boss rules allow it."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "PIN confirm screen",
        "pinTakeoverTimeout": "PIN confirm timeout",
        "keypadButtonSize": "Keypad button size",
        "keypadDensity": "Keypad gaps",
        "advancedKeypad": "Keypad picks",
        "keypadMode": "Keypad behaviour",
        "activeSensorLimit": "Squealin' snitches shown",
        "recentActivityLimit": "Goin's-on shown"
      },
      "keypad": {
        "size": {
          "auto": "Auto",
          "small": "Puny",
          "medium": "Middlin'",
          "large": "Big",
          "xl": "Huge",
          "custom": "Own"
        },
        "density": {
          "compact": "Squished",
          "balanced": "Even",
          "comfortable": "Roomy"
        }
      },
      "takeover": {
        "title": "Confirm order",
        "prompt": "Punch in a good PIN to confirm {{action}}, mate.",
        "cancel": "Nah",
        "ok": "OK",
        "timeout": "Calls off in {{seconds}}s",
        "accepted": "Order taken",
        "cancelled": "PIN punchin' called off",
        "expired": "PIN punchin' ran out o' time",
        "invalidPin": "Duff PIN",
        "lockedOut": "Locked out",
        "commandRejected": "Order refused"
      },
      "layouts": {
        "monitorLabel": "Snitch watch",
        "recentCount": "{{count}} lately"
      },
      "sos": {
        "title": "SOS trouble goin' on",
        "duressTitle": "Emergency trouble goin' on",
        "active": "Awake",
        "acknowledged": "Heard",
        "activeFor": "goin' fer {{time}}",
        "source": "From: {{source}}",
        "acknowledge": "Heard Ya",
        "acknowledgeWithPin": "Heard Ya wiv PIN",
        "clear": "Wipe",
        "clearWithPin": "Clear wiv PIN",
        "acknowledgeCommand": "Mark SOS trouble heard",
        "clearCommand": "Clear SOS trouble",
        "noActiveIncident": "No SOS trouble goin' on",
        "button": "SOS",
        "buttonAria": "Hold to start SOS emergency",
        "buttonHold": "Hold {{seconds}}s",
        "behaviors": {
          "silent_duress": "Silent duress",
          "silent_disarm": "Silent duress",
          "loud_panic": "Loud panic",
          "incident_only": "Just note trouble",
          "trigger_alarm": "Trigger alarm",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "Still open",
        "consequenceBypass": "If still open when da guard goes on, dey get skipped till dey shut.",
        "consequenceViolation": "If still open when da guard goes on, dey'll set off da alarm.",
        "armAnyway": "Set guard anyway",
        "cancel": "Nah",
        "cancelled": "Guard-settin' called off.",
        "armingWithOpen": "Settin' guard. Still open: {{sensors}}",
        "bypassed": "Skipped till shut: {{sensors}}",
        "verificationFailed": "Couldn’t check doors an' windas.",
        "unavailableSensor": "{{name}} (ain't about)"
      }
    },
    "users": {
      "title": "Da Mob",
      "addUser": "Bung in mob member",
      "editUser": "Tinker mob member",
      "name": "Name",
      "role": "Job",
      "pin": "PIN",
      "adminPin": "Admin PIN",
      "adminPinAddHelp": "Needed to okay addin' a mob member",
      "accountEnabled": "Account switched on",
      "profileAuth": {
        "heading": "Profile login - {{name}}",
        "open": "Profile login",
        "password": "Password",
        "setupRequired": "Setup needed",
        "configured": "Set up",
        "pinLogin": "PIN login",
        "passwordRequired": "Needs an app password. Bosses can't sign in to da app wiv dere alarm PIN; reset da password to give 'em a one-time setup code.",
        "personalActivation": "Own phone wake-up",
        "allowed": "Allowed",
        "adminApprovalRequired": "Boss okay needed",
        "personalRegistration": "Allow own phone sign-up",
        "personalRegistrationHelp": "Da mob member can wake new own phones. Old phones don't get yanked when dis is shut off.",
        "setupCodeTitle": "One-time password setup code",
        "setupCodeHelp": "Dis code shows once an' runs out in 15 minutes.",
        "haUser": "Home Assistant user",
        "haLinkWarning": "Anyone who can sign in to a shared Home Assistant account gets straight into dis RUBISE profile from an okayed own gubbin.",
        "linkHaUser": "Hook HA user",
        "resetPassword": "Reset password",
        "unlink": "Unhook",
        "noLinks": "No Home Assistant users hooked."
      },
      "noUsers": "No mob set up",
      "credentials": "Keys",
      "credentialEnrollment": "Key Sign-up",
      "pinLockout": "PIN Lockout",
      "sosDuressMode": "SOS / Duress Mode",
      "sosSources": "SOS Sources",
      "rfidTags": "RFID tags",
      "fingerprints": "Thumbprints",
      "roles": {
        "admin": "Admin",
        "user": "Mob member",
        "guest": "Guest"
      },
      "modern": {
        "subtitle": "Run mob okays, PINs, short-stay entry, an' keys like tags, RFID, an' thumbprints.",
        "summaryLabel": "Who-gets-in tally",
        "summary": {
          "total": "Da Mob",
          "active": "Awake",
          "scheduled": "Timed",
          "expired": "Ran out",
          "disabled": "Shut off",
          "temporary": "Short-stay"
        },
        "filterLabel": "Sift mob",
        "search": "Sniff out mob",
        "noMatches": "No mob members match dese sifts or dat sniff.",
        "temporary": "Short-stay",
        "status": {
          "active": "Awake",
          "scheduled": "Timed",
          "expired": "Ran out",
          "disabled": "Shut off"
        },
        "credentialSummary": "{{count}} keys",
        "pinConfigured": "PIN set",
        "noPin": "No PIN",
        "managePin": "Run PIN",
        "expandUser": "Show {{name}}",
        "collapseUser": "Hide {{name}}",
        "accessPermissions": "Gettin' in an' okays",
        "currentAccess": "Gettin' in now",
        "accessWindow": "Gettin'-in window",
        "userEnabled": "Mob member switched on",
        "roleDescriptions": {
          "admin": "Full setup an' alarm-control entry, if da PIN an' Config Lock say so. Boss profiles can change every knob an' open da setup from da app. Fer everyday, give a User profile.",
          "user": "Plain alarm-control entry by da set job okays.",
          "guest": "Small alarm entry by da set job an' gettin'-in window."
        },
        "editUser": "Tinker mob member",
        "authentication": "Provin' who ya are",
        "configured": "Set up",
        "notConfigured": "Not set up",
        "lockoutPolicy": "Lockout rule",
        "sharedLockoutPolicy": "Uses da system PIN lockout rule",
        "credentialAccess": "Key entry",
        "pinSecurityHelp": "PINs okay supported alarm doin's but still face PIN lockout an' dis mob member's entry status.",
        "pinInactiveHelp": "Dis PIN stays stored but can't okay doin's while da mob member's snoozin'.",
        "changePin": "Swap PIN",
        "setPin": "Set PIN",
        "securityStatus": "Safety status",
        "securitySummary": "Gettin' in now is {{status}}. {{count}} gubbin keys copy dis mob member's job an' window.",
        "userId": "Mob member ID: {{id}}",
        "noCredentials": "No keys given",
        "noCredentialsHelp": "Add a tag, RFID key, or thumbprint so fittin' trusted sniffers know dis mob member.",
        "roleChangeWarning": "Swappin' da job from {{from}} to {{to}} changes what dis mob member can okay.",
        "disableWarning": "Shuttin' off dis mob member stops dere PIN an' keys okayin' alarm doin's right away.",
        "removalImpact": "Keys hit by chuckin' dis mob member",
        "adminManagementNote": "Boss profiles can change every knob an' open da setup from da app. Fer everyday, give a User profile.",
        "credentialSummary_one": "{{count}} key"
      },
      "temporaryAccess": {
        "title": "Short-stay entry",
        "addGuest": "Bung in short-stay guest",
        "enable": "Switch on short-stay entry",
        "help": "Keep dis mob member an' all dere keys to a time window. Runnin' out turns 'em away but don't shut off or krump 'em.",
        "starts": "Starts",
        "ends": "Ends",
        "timezone": "Timezone",
        "quickDuration": "Quick length",
        "sharedGuestWarning": "Shared guest accounts muddle da audit cuz a few folks might use da same PIN or tag.",
        "quick2h": "2 hours",
        "quick4h": "4 hours",
        "quick1d": "1 day",
        "quickWeekend": "Weekend",
        "quick1w": "1 week",
        "credentialsFollow": "Keys fer dis mob member follow da same short-stay window.",
        "unlimited": "No-end entry",
        "activeUntil": "Good till {{time}}",
        "startsAt": "Starts {{time}}",
        "expiredAt": "Ran out {{time}}",
        "status": {
          "unlimited": "No end",
          "active": "Short-stay live",
          "scheduled": "Timed",
          "expired": "Ran out",
          "disabled": "Shut off"
        },
        "filters": {
          "all": "Da lot",
          "active": "Awake",
          "scheduled": "Timed",
          "expired": "Ran out",
          "disabled": "Shut off",
          "temporary": "Short-stay only"
        },
        "noFilterMatches": "No mob members match dis sift",
        "errors": {
          "endRequired": "Pick an end time fer short-stay entry",
          "invalidRange": "Short-stay end gotta be after da start"
        }
      },
      "errors": {
        "adminPinRequiredAdd": "Admin PIN needed to add mob",
        "nameRequired": "Name needed",
        "pinRequired": "PIN needed",
        "pinMin4": "PIN gotta be at least 4 digits",
        "addFailed": "Couldn't add mob member",
        "saveFailed": "Couldn't save mob member",
        "currentAdminPinRequired": "Admin PIN needed, da one now",
        "newPinRequired": "New PIN needed",
        "pinsDoNotMatch": "PINs don't match",
        "changePinFailed": "Couldn't swap PIN",
        "adminPinRequiredRemove": "Admin PIN needed to chuck mob members",
        "removeFailed": "Couldn't chuck mob member",
        "lockoutMaxFailures": "Max goes gotta be between 1 an' 50",
        "lockoutInitial": "First lockout gotta be between 1 an' 86400 seconds",
        "lockoutMultiplier": "Multiplier gotta be between 1 an' 100",
        "confirmDefaultSosPin": "Confirm da usual SOS PIN before switchin' SOS on",
        "adminPinRequired": "Admin PIN needed",
        "sosPinMin6": "SOS PIN gotta be at least 6 digits",
        "pickManagedSensor": "Pick a looked-after snitch first",
        "managedSensorNotFound": "Looked-after snitch not found",
        "selectManagedPanel": "Pick a looked-after alarm panel",
        "credentialStartFailed": "Couldn't start sign-up",
        "credentialUpdateFailed": "Couldn't update key",
        "credentialRemoveFailed": "Couldn't chuck key",
        "credentialCancelFailed": "Couldn't call off sign-up",
        "fingerprint_slot_in_use": "Anuvver print uses dis slot now. Krump dis one an' sign up da finger again.",
        "enrollment_active": "Anuvver sign-up still goin'. Call it off first, or wait till it's done."
      },
      "lockout": {
        "enable": "Switch on lockout",
        "enableHelp": "Lock out after too many duff PINs",
        "logFailedAttempts": "Log duff goes",
        "logFailedAttemptsHelp": "Note each duff PIN in da goin's-on Old Scraps",
        "maxFailures": "Max duff goes before lockout",
        "maxFailuresHelp": "Duff PINs in a row dat set off da first lockout",
        "initialDuration": "First lockout length",
        "initialDurationHelp": "How long da first lockout lasts",
        "escalationMultiplier": "Gettin'-worse multiplier",
        "escalationMultiplierHelp": "Each later lockout lasts dis many times longer",
        "units": {
          "failures": "duff goes",
          "seconds": "seconds",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "SOS sources oughta be emergency-only inputs. When a looked-after snitch gets used here, it moves to a hidden SOS turf an' stays out o' all normal alarm plans.",
        "activeIncident": "Trouble goin' on: {{type}} at {{time}}",
        "noActiveIncident": "No SOS trouble goin' on",
        "enable": "Switch on SOS / Duress mode",
        "enableHelp": "Lets duress PIN an' set sources make SOS trouble",
        "confirmDefaultPin": "Confirm usual SOS PIN",
        "confirmDefaultPinHelp": "Needed before switchin' on while an emergency PIN's still da usual one.",
        "enablePin": "Switch on SOS PIN",
        "enablePinHelp": "Know da own SOS PIN fer arm an' disarm doin's",
        "allowDuringLockout": "Allow during lockout",
        "allowDuringLockoutHelp": "Let da SOS an' duress PINs work in a PIN lockout. After 3 duff PINs, every PIN is blocked till da lockout ends.",
        "pinBehavior": "PIN ways",
        "pinBehaviorHelp": "Silent disarm is fer forced-disarm fixes",
        "sourceBehavior": "Source ways",
        "sourceBehaviorHelp": "SOS by itself leaves da alarm state be",
        "silentDisarm": "Quiet stand down",
        "standaloneSos": "SOS by itself",
        "logIncidents": "Log SOS trouble",
        "logIncidentsHelp": "Keep notes in da boss-only SOS audit log",
        "requireAdminClear": "Need admin PIN to clear",
        "requireAdminClearHelp": "When on, clearin' trouble needs an admin PIN",
        "notifyGroupsHelp": "Targets fer da sos_triggered shout rule",
        "notifyDevices": "Shout gubbinz",
        "notifyDevicesHelp": "Straight gubbin targets fer da sos_triggered shout rule",
        "noEnabledDevices": "No switched-on gubbinz",
        "noSources": "No SOS sources set up",
        "sourceMetaManaged": "Looked-after snitch {{id}} - {{summary}}",
        "sourceMetaLegacy": "old source",
        "sourceStatus": "{{summary}} - {{state}}",
        "changePin": "Swap SOS PIN",
        "addSource": "Bung in source",
        "changePinTitle": "Swap SOS PIN",
        "newPin": "New SOS PIN",
        "confirmPin": "Confirm SOS PIN",
        "pinMinHelp": "At least 6 digits",
        "clearIncidentTitle": "Clear SOS Trouble",
        "clearWarning": "Clearin' SOS also marks da live trouble heard.",
        "clearAdminDisabled": "Admin PIN need is shut off fer clear jobs.",
        "clearPolicyTitle": "Clear Rule",
        "clearPolicyWarning": "Swappin' dis knob needs an admin PIN.",
        "addSourceTitle": "Bung in SOS Source",
        "editSourceTitle": "Tinker SOS Source",
        "sourceDialogWarning": "SOS sources gotta be added as looked-after snitches first in Da Snitches or Gubbinz tabs. Pick an emergency-only snitch here; it leaves normal turf an' goes in da hidden SOS turf.",
        "sourceDialogHelp": "Da picked snitch can trigger SOS from RF Bridge events, HA entity hook-ups, outside event sources, or by-hand/own snitch shoves, long as dey point at dis looked-after snitch.",
        "pickManagedSensor": "Pick looked-after snitch source...",
        "noManagedSensors": "No looked-after snitches ready. Add da emergency input in Da Snitches or Gubbinz first, den come back.",
        "supportedThrough": "Supported through: {{summary}}",
        "movedToTab": "SOS an' Duress ways are now set in da SOS / Duress tab. Mob keys stay here; emergency ways, sources, an' trouble tools live in dere own spot.",
        "openSosTab": "Open SOS / Duress"
      },
      "dialogs": {
        "changePinTitle": "Swap PIN - {{name}}",
        "currentAdminPin": "Admin PIN now",
        "newPin": "New PIN",
        "confirmNewPin": "Confirm new PIN",
        "removeUserTitle": "Chuck Mob Member - {{name}}",
        "removeUserWarning": "Dis chucks {{name}} out o' da system fer good. Dere name will not show in new goin's-on log notes. To keep Old Scraps whole but block entry, use Tinker -> shut off da account instead.",
        "removalAuthHelp": "Needed to okay chuckin'",
        "removeUser": "Chuck mob member"
      },
      "credentialsManager": {
        "navigationLabel": "Mob an' keys",
        "usersTab": "Da Mob",
        "credentialsTab": "Keys",
        "title": "Da Key Hoard",
        "subtitle": "Run non-PIN names, nicknames, sniffer hook-ups, entry, sign-up, an' latest key goin's-on in one spot.",
        "manageUser": "Run keys",
        "userSummaryHelp": "PINs stay apart. Tags, RFID keys, an' thumbprints are run in one spot.",
        "userSummary": "{{total}} total · {{tag}} tags · {{rfid}} RFID · {{fingerprint}} thumbprints",
        "addCredential": "Bung in key",
        "summaryLabel": "Key tally",
        "summary": {
          "total": "Da lot",
          "enabled": "Awake",
          "disabled": "Shut off",
          "tag": "Tags",
          "rfid": "RFID",
          "fingerprint": "Thumbprints",
          "action_tag": "Doin' tags"
        },
        "search": "Sniff out keys",
        "filterByUser": "Sift by mob member",
        "allUsers": "Whole mob",
        "filterByTypeStatus": "Sift by kind or status",
        "filterByReader": "Sift by sniffer",
        "allReaders": "All sniffers",
        "filterBySource": "Sift by source",
        "allSources": "All sources",
        "attentionOnly": "Only needs a lookin' at",
        "filters": {
          "all": "All keys",
          "tag": "Tags",
          "rfid": "RFID",
          "fingerprint": "Thumbprints",
          "active": "Awake",
          "signed_out": "Signed out",
          "disabled": "Shut off",
          "expired": "Ran out",
          "needs_attention": "Needs a lookin' at",
          "action_tag": "Runs doin's"
        },
        "types": {
          "tag": "Tag",
          "rfid": "RFID",
          "fingerprint": "Thumbprint",
          "action_tag": "Runs doin's"
        },
        "status": {
          "active": "Awake",
          "signed_out": "Signed out",
          "disabled": "Shut off",
          "revoked": "Yanked",
          "expired": "Ran out",
          "scheduled": "Timed",
          "needs_attention": "Needs a lookin' at",
          "pending_cleanup": "Cleanup waitin'",
          "offline": "Sniffer offline",
          "confirmed": "Confirmed"
        },
        "chooseUser": "Pick a mob member",
        "chooseUserError": "Pick who owns dis key.",
        "credentialType": "Key kind",
        "continue": "Onward",
        "collapseCredential": "Hide key bits",
        "expandCredential": "Show key bits",
        "aliasBindingSummary": "Nicknames: {{aliases}} · Sniffer hook-ups: {{bindings}}",
        "identityDetails": "Name an' entry",
        "owner": "Owner",
        "allowedActions": "Allowed doin's",
        "inheritRole": "Copies da mob member's job okays",
        "created": "Made",
        "lastUsed": "Last used",
        "lastReader": "Last sniffer",
        "neverUsed": "Not used yet",
        "aliases": "Nicknames",
        "anyReader": "Any fittin' sniffer",
        "noAliases": "No nicknames hooked to dis name.",
        "readerBindings": "Sniffer hook-ups",
        "fingerprintBinding": "{{reader}} · print {{slot}}",
        "readerBinding": "Sniffer hook-up",
        "noBindings": "No gubbin sniffer hook-ups.",
        "activity": "Latest goin's-on an' test",
        "noActivity": "No latest key goin's-on.",
        "testCredential": "Test readiness",
        "testing": "Checkin' key readiness...",
        "testReady": "Ready. Dis test did not guard, disarm, or prove no doin'.",
        "testNeedsAttention": "Not ready: {{status}}. No alarm doin' was done.",
        "testFailed": "Key readiness test failed.",
        "security": "Safety an' gubbin power",
        "effectiveStatus": "Real status",
        "userAccess": "Mob member's gettin'-in window",
        "hardwareAuthority": "Who owns da gubbin",
        "hardwareAuthorityHelp": "RUBISE owns da paper key an' entry rule. Da sniffer or ESPHome gubbin still owns its real thumbprint/RFID print.",
        "empty": "No keys match dese sifts.",
        "emptyHelp": "Wipe sifts or add a non-PIN key.",
        "actionTitles": {
          "policy": "Tinker okay rule",
          "enable": "Switch key on",
          "disable": "Shut key off",
          "delete": "Krump key",
          "binding_enable": "Switch sniffer hook-up on",
          "binding_disable": "Shut sniffer hook-up off"
        },
        "actionHelp": {
          "policy": "Pick how {{name}} acts after a good sniff. Dis override beats da system usual unless a sniffer-own hook-up beats it.",
          "enable": "Switch {{name}} on an' let it follow da owner's entry rule.",
          "disable": "Shut {{name}} off wivout krumpin' its nicknames or gubbin hook-ups.",
          "delete": "Krump {{name}} fer good. Gubbin hook-ups gotta be chucked first.",
          "binding_enable": "Switch dis gubbin hook-up on fer {{name}}.",
          "binding_disable": "Shut dis gubbin hook-up off wivout krumpin' da gubbin print."
        },
        "confirmAction": "Aye, Do It",
        "enrollmentHelp": "Start a guided sign-up, show da key to da picked sniffer, an' follow da live countdown an' confirm steps.",
        "authorization": {
          "behavior": "Ways",
          "window": "Okay window (seconds)",
          "scope": "Okay reach",
          "controlSurfaces": "Allowed control spots",
          "systemDefaults": "System safe usuals",
          "systemDefaultsHelp": "Only used when no key or sniffer hook-up picks a way.",
          "readerTrust": "Sniffer trust",
          "authenticationPolicy": "Proof rule",
          "directActionType": "Straight doin' kind",
          "directAction": "Straight doin'",
          "disarmedAction": "Doin' while disarmed",
          "readerOverrides": "Key an' sniffer overrides",
          "chooseCredential": "Pick key",
          "chooseReader": "Pick sniffer",
          "addBinding": "Bung in hook-up",
          "noOverrides": "No key-own sniffer overrides.",
          "editPolicy": "Okay rule"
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
        "userGroupSummary": "{{count}} keys · {{active}} live",
        "userGroupSummary_one": "{{count}} key · {{active}} live",
        "userGroupAttention": "{{count}} need a lookin' at",
        "userGroupAttention_one": "{{count}} needs a lookin' at"
      },
      "credentialsPanel": {
        "help": "Gubbin keys follow dis mob member's old job okays.",
        "addTag": "Bung in tag",
        "addRfid": "Bung in RFID",
        "addFingerprint": "Bung in thumbprint",
        "rfidTags": "RFID tags",
        "fingerprints": "Thumbprints",
        "tagIdentities": "Tag names",
        "noRfid": "No RFID keys given.",
        "noFingerprints": "No thumbprint keys given.",
        "noTagIdentities": "No joined tag names given.",
        "rfidTag": "RFID tag",
        "fingerprint": "Thumbprint",
        "tagIdentity": "Tag name",
        "noTagAliases": "No nicknames",
        "linkAlias": "Hook nickname",
        "revokeAlias": "Yank nickname",
        "deleteAlias": "Krump nickname",
        "revoked": "Yanked",
        "unverified": "Not proved",
        "finger": "Finger {{id}}",
        "maskedUidUnavailable": "Hidden UID ain't about",
        "panel": "Panel {{id}}",
        "confidence": "Sureness {{value}}",
        "created": "Made {{value}}",
        "lastUsed": "Last used {{value}}",
        "noActiveEnrollment": "No key sign-up goin'.",
        "fingerprintEnrollmentActive": "Thumbprint sign-up goin'",
        "fingerprintReady": "Stick da same finger on da sniffer {{total}} times. Lift an' stick again after each taken press.",
        "fingerprintProgress": "Thumbprint press {{current}} o' {{total}} taken.",
        "fingerprintFinalizing": "Both sniffs taken. Checkin' da saved print an' lockin' in its hook-up...",
        "fingerprintReposition": "Lift yer finger, stick it again, an' sniff again.",
        "fingerprintSuccess": "Thumbprint signed up. Nice one!",
        "fingerprintSavedAs": "Saved as {{label}}.",
        "fingerprintFailed": "Thumbprint sign-up over: {{reason}}",
        "rfidEnrollmentActive": "RFID sign-up goin'",
        "tagEnrollmentActive": "Tag sign-up goin'",
        "enrollmentUser": "Mob member: {{user}}",
        "enrollmentPanel": "Panel: {{panel}}",
        "enrollmentReader": "Sniffer: {{reader}}",
        "enrollmentStarted": "Started: {{time}}",
        "enrollmentExpires": "Runs out: {{time}}",
        "fingerSlot": "Finger slot: {{id}}",
        "tagScanProgress": "Tag sniffs caught: {{count}} o' 2. Sniff da same tag again to check it.",
        "tagVerified": "Tag checked - 2 o' 2 matchin' sniffs caught.",
        "waitingForConfirmation": "Waitin' fer boss confirm.",
        "confirmationExpiresIn": "Confirm runs out in: {{time}}",
        "enrollmentExpiresIn": "Sign-up runs out in: {{time}}",
        "capturedAlias": "Caught nickname: {{value}}",
        "cancelEnrollment": "Call off sign-up",
        "addCredentialTitle": "Bung in {{type}} - {{user}}",
        "addTagTitle": "Bung in tag - {{user}}",
        "linkAliasTitle": "Hook nickname - {{name}}",
        "enrollHelp": "Starts a 3-minute sign-up window on da picked looked-after alarm panel. Da next {{event}} sticks to dis mob member.",
        "tagEnrollHelp": "Starts a guided tag sign-up window. Sniffs durin' sign-up are only grabbed fer setup an' will not arm or disarm da alarm. Sniff da same tag twice, den confirm.",
        "linkAliasHelp": "Dis hooks a new sniffer-own nickname to da picked tag name. Da old name an' okays stay da same.",
        "fingerprintCompletion": "thumbprint sign-up finish",
        "rfidScan": "RFID tag sniff",
        "selectPanel": "Pick looked-after alarm panel...",
        "defaultHaTagReader": "Usual Home Assistant tag sniffer",
        "labelOptional": "Tag (if ya like)",
        "fingerprintLabelHelp": "Friendly name fer dis stored thumbprint",
        "rfidLabelHelp": "Friendly name fer dis stored tag",
        "tagIdentityLabelHelp": "Friendly name fer dis joined tag name",
        "startEnrollment": "Start sign-up",
        "startTagEnrollment": "Start tag sign-up",
        "starting": "Startin'...",
        "confirmTagTitle": "Confirm tag sign-up",
        "confirmTagHelp": "Confirm da checked tag nickname {{value}}. Raw tag IDs never show or get kept in dis panel.",
        "confirmTag": "Confirm tag",
        "confirming": "Confirmin'...",
        "tagProtection": "Tag guard",
        "compositeProtected": "UID + NDEF guarded",
        "compositeProtectedHelp": "Strict combo check needs da same gubbin UID an' da whole NDEF stuff in order on a PN532 sniffer.",
        "uidOnlyLegacy": "UID only · weaker",
        "uidOnlyLegacyHelp": "Dis old key only checks da gubbin UID an' might get copied. Sniff it twice on a PN532 sniffer to beef it up.",
        "compositeEnrollmentHelp": "Dis PN532 sniffer saves a strict UID + whole NDEF print after two matchin' sniffs.",
        "uidOnlyEnrollmentWarning": "Dis sniffer can't check NDEF. Sign-up will be UID-only, so weaker guard against copies.",
        "tagDetails": "Safe tag bits",
        "haUuidPresent": "Home Assistant tag UUID dere",
        "haUuidAbsent": "No Home Assistant tag UUID",
        "uidStage": "Gubbin UID",
        "ndefStage": "NDEF stuff",
        "haUuidStage": "Home Assistant UUID",
        "notRequired": "Not needed",
        "confirmTagFailed": "Couldn't confirm tag sign-up.",
        "confirmErrors": {
          "invalid_admin_pin": "Admin PIN not taken. Da checked tag's still waitin' fer a confirm.",
          "config_lock_required": "Config Lock okay needed.",
          "enrollment_not_found": "Dis sign-up go ain't dere no more. Start sign-up again.",
          "enrollment_not_verified": "Sniff da same tag twice before confirmin'.",
          "enrollment_expired": "Tag sniff window ran out. Start sign-up again.",
          "confirmation_expired": "Confirm window ran out. Start sign-up again.",
          "credential_missing": "Da checked key ain't about no more. Start sign-up again.",
          "credential_already_assigned_same_user": "Dis tag's already given to dis mob member.",
          "credential_already_assigned_other_user": "Dis tag's already given to anuvver RUBISE mob member. Chuck or move it before signin' up again.",
          "user_not_found": "Da picked mob member ain't dere no more.",
          "reader_not_found": "Da picked tag sniffer ain't dere no more.",
          "reader_disabled": "Da picked tag sniffer is shut off.",
          "storage_failed": "Da key couldn't be saved. Da checked tag's still ready; have anuvver go.",
          "instance_reloaded": "Sign-up got called off cuz RUBISE Home Alarm reloaded. Start sign-up again."
        },
        "revokeAliasTitle": "Yank tag nickname",
        "revokeAliasHelp": "Yankin' {{value}} shuts off dis nickname but keeps da audit trail an' tag note.",
        "deleteAliasTitle": "Krump tag nickname",
        "deleteAliasHelp": "Krumpin' {{value}} chucks dis nickname from da name. Use revoke if ya want a seen shut-off note.",
        "removeRfidTitle": "Chuck RFID Tag",
        "removeFingerprintTitle": "Chuck Thumbprint",
        "removeHelp": "Dis chucks {{name}}. Chuckin' a thumbprint also krumps da slot on da real sniffer before da engine map goes.",
        "removing": "Chuckin'...",
        "cancelTitle": "Call Off Key Sign-up",
        "cancelHelp": "Callin' off from da same session usually needs no admin PIN. If da engine asks, punch it here an' try again.",
        "adminPinOptional": "Admin PIN (if ya like)",
        "cancelling": "Callin' off...",
        "enrollmentErrors": {
          "wrong_reader": "Sniff from da picked sniffer.",
          "wrong_source": "Sniff from da picked source kind.",
          "reader_enrollment_disabled": "Sign-up is shut off fer dis sniffer.",
          "credential_value_missing": "Da sniff had no usable tag value.",
          "enrollment_mismatch": "Second sniff didn't match da first. Sniff da same tag again.",
          "ndef_unavailable": "Da sniffer couldn't read da NDEF note dis key needs.",
          "ndef_malformed": "Da tag gave back garbled NDEF stuff.",
          "ndef_too_large": "Da NDEF note's over da 2 KiB safety limit.",
          "reader_cannot_verify_composite": "Da picked sniffer can't check a combo tag key. Use a PN532 sniffer wiv new RUBISE firmware.",
          "ha_tag_uuid_invalid": "Da NDEF note holds a duff Home Assistant tag UUID.",
          "scans_do_not_match": "Da two thumbprint sniffs didn't match. Nuffin' got signed up; try da same finger an' shift it between sniffs.",
          "image_too_messy": "Thumbprint picture too muddy. Wipe da sniffer, shift yer finger, an' have anuvver go.",
          "features_not_found": "Da sniffer couldn't pull enough print bits. Shift yer finger an' have anuvver go.",
          "invalid_slot": "Da module turned away da picked print slot. Freshen da saved-slot count an' try again.",
          "storage_write_failed": "Da module couldn't save da thumbprint. Check da module an' have anuvver go.",
          "sensor_error": "Da thumbprint sniffer refused da sign-up. Check its hook-up an' try again.",
          "device_failed": "Da thumbprint module couldn't finish sign-up.",
          "fingerprint_slot_owned": "Dis thumbprint already belongs to a RUBISE mob member. Nuffin' changed.",
          "wrong_reader_named": "Dat sniff came from {{reader}}. Sniff on da picked sniffer, or call it off an' pick {{reader}}.",
          "wrong_reader_disabled": "Dat sniff came from {{reader}}, an' dat one's shut off. Call it off, switch on {{reader}} under Sniffer hook-ups, den sign up again an' pick it.",
          "credential_used_by_action_tag": "Dis tag already runs doin's, so it can't be a personal tag."
        },
        "tagReaderChoiceHelp": "Pick da sniffer ya sniff da tag on. After startin' sign-up, sniff da tag twice.",
        "tagScanFirst": "Sniff da tag on da picked sniffer.",
        "tagReviewHelp": "Check da bits, den start sign-up an' sniff da tag twice on dis sniffer.",
        "tagEnrolled": "Tag signed up",
        "rfidEnrolled": "RFID key signed up",
        "fingerprintEnrolled": "Thumbprint signed up",
        "enrollmentFailed": "Sign-up didn't finish",
        "enrollmentEnded": "Sign-up over: {{reason}}",
        "panelScannerGroup": "Alarm panel sniffer",
        "panelScannerBusy": "{{panel}} (busy)",
        "panelScannerHelp": "Da panel shows da folk's name an' signs up da next QR code, barcode or NFC tag it reads. One sniff's enough.",
        "copyNote": "Printed QR codes an' barcodes can be copied. Use 'em where a copy's a risk ya can live wiv.",
        "panelScanTitle": "Sniff on an alarm panel",
        "panelScanWaiting": "Waitin' fer a sniff on {{panel}}.",
        "panelScanRegistered": "Signed up: {{value}}",
        "panelScanSameUser": "Dis folk already got dis code or tag.",
        "panelScanOtherUser": "Dis code or tag already belongs to sumone else. Nuffin' got changed.",
        "panelScanExpired": "Nuffin' got sniffed in time.",
        "panelScanCancelled": "Da sniff ask got called off.",
        "panelScanAction": "Sniff on alarm panel",
        "panelScannerChoose": "Or sniff wiv an alarm panel tablet:",
        "panelScanHold": "{{panel}} now asks to sniff fer {{user}}. Hold da QR code, barcode or NFC tag to its camera or NFC sniffer.",
        "panelScanHelp": "Sign up a QR code, barcode or NFC tag wiv da camera or NFC sniffer of a tablet runnin' da RUBISE app as an Alarm Panel. One sniff's enough. Bosses can also do it in da RUBISE app, under Tools → Tags.",
        "panelScanNoPanels": "No Alarm Panel hooked yet. Give a tablet da Alarm Panel job in da RUBISE app to sniff wiv it here."
      },
      "absence": {
        "open": "Away…",
        "manage": "Time off…",
        "badge": "Away",
        "badgeUntil": "Away till {until}",
        "dialogTitle": "{name} is away",
        "explain": "Mark sumone Away while dey're off, say on a trip. Everyfing comes back by itself when da time away ends.",
        "effectAlerts": "Dere phones get no alarm shouts.",
        "effectDeparture": "Phone leavin' ignores 'em: dere own leavin' rules pause, an' dey never block or hold up guard fer da uvvers.",
        "effectSos": "SOS an' duress yells still reach 'em if dey're on da SOS list.",
        "effectApp": "Dey can still open da app, see da alarm an' use dere PIN.",
        "untilDate": "Till a date an' time",
        "until": "Away till",
        "untilTurnedOff": "Till sumone ends it",
        "pinHelp": "A boss PIN is needed to start, change or end time away.",
        "pinRequired": "Punch in a boss PIN.",
        "untilInvalid": "Pick a proper date an' time.",
        "untilPast": "Da end gotta be later dan now.",
        "noAdminWarning": "Every boss would be away, so nobody gets safety yells like duff PIN goes.",
        "start": "Mark away",
        "update": "Save changes",
        "end": "End time away",
        "saveFailed": "Da time away couldn't be saved.",
        "badgeOnHold": "Away · on hold",
        "householdOnHold": "Everyone in da house would be marked Away, so Away goes on hold: alarm yells keep reachin' everyone, dem too, till one folk's time away ends. Fer a trip where everyone leaves, set Guard, Mob Out or Holiday instead.",
        "householdUncovered": "Everyone in da house would be marked Away an' da house safeguard is off, so nobody gets told if da alarm goes off. Fer a trip where everyone leaves, set Guard, Mob Out or Holiday instead.",
        "onHoldNow": "Everyone in da house is marked Away, so Away is on hold: alarm yells reach everyone till one folk's time away ends.",
        "householdUncoveredNow": "Everyone in da house is marked Away an' da house safeguard is off: nobody gets told if da alarm goes off.",
        "safeguardTitle": "Away house mob",
        "safeguardExplain": "Away only gets set by hand. House safeguard: if everyone wiv a phone or shout target in RUBISE is marked Away, Away goes on hold an' alarm yells keep reachin' everyone. Swappin' dis needs a boss PIN.",
        "safeguardOn": "House safeguard on",
        "safeguardOff": "House safeguard off",
        "safeguardTurnOn": "Switch on da house safeguard",
        "safeguardTurnOff": "Shut off da house safeguard",
        "safeguardOffWarning": "Wiv da safeguard off, markin' everyone Away means nobody gets told if da alarm goes off."
      },
      "pinRule": "A PIN got 4 to 10 numbers.",
      "guestCannotDisarm": "A guest can turn it on but not off. Pick Mob member if dey gotta come in while da alarm is on."
    },
    "sos": {
      "title": "SOS / Duress, Oi!",
      "description": "Set up silent duress, panic doin's, emergency-only sources, trouble shouts, an' outside SOS auto events.",
      "status": {
        "disabled": "Shut off",
        "ready": "Ready",
        "active": "Live trouble",
        "acknowledged": "Heard"
      },
      "profiles": {
        "duress": "Duress",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "Silent duress",
        "loudPanic": "Loud panic",
        "incidentOnly": "Just note trouble",
        "triggerAlarm": "Trigger alarm",
        "silentDuressDescription": "Keeps da normal alarm screens calm while makin' a hidden emergency trouble an' shoutin' trusted targets.",
        "loudPanicDescription": "Makes a seen emergency trouble an' sends emergency shouts. Can pair wiv sirens or emergency doin's.",
        "incidentOnlyDescription": "Makes an' shouts an SOS/Duress trouble wivout changin' da alarm state.",
        "triggerAlarmDescription": "Makes an SOS/Duress trouble an' triggers da alarm through da normal alarm pipe.",
        "silent_duress": {
          "label": "Silent duress",
          "description": "Keeps da normal alarm screens calm while makin' a hidden emergency trouble an' shoutin' trusted targets."
        },
        "loud_panic": {
          "label": "Loud panic",
          "description": "Makes a seen emergency trouble an' sends emergency shouts. Can pair wiv sirens or emergency doin's."
        },
        "incident_only": {
          "label": "Just note trouble",
          "description": "Makes an' shouts an SOS/Duress trouble wivout changin' da alarm state."
        },
        "trigger_alarm": {
          "label": "Trigger alarm",
          "description": "Makes an SOS/Duress trouble an' triggers da alarm through da normal alarm pipe."
        }
      },
      "behavior": {
        "title": "Ways",
        "guideTitle": "Ways guide"
      },
      "fields": {
        "clearAtPanelHelp": "A duress or SOS PIN starts trouble, an' a normal PIN at a real panel ends it, whatever dis knob says.",
        "enabled": "Switch on SOS / Duress",
        "enabledHelp": "Lets emergency PINs, set sources, card wiggles, an' gubbin panels make SOS / Duress trouble.",
        "defaultDuressBehavior": "Usual Duress ways",
        "defaultDuressBehaviorHelp": "Silent duress keeps normal alarm screens calm while shoutin' trusted targets.",
        "defaultSosBehavior": "Usual SOS ways",
        "defaultSosBehaviorHelp": "Loud panic is fer clear emergency signals an' can be set to trigger da alarm.",
        "blockAudibleDuringDuress": "Keep auto-doin's hushed durin' duress",
        "blockAudibleDuringDuressHelp": "While a duress trouble's goin', auto-doin's skip noisy steps, like sirens, speakers, an' talkin' messages. Lights, webhooks, an' shouts still run. Shut dis off an' an auto-doin' might blare a siren an' give away dat sumone asked fer help.",
        "unknownSoundTitle": "RUBISE can't tell if dese steps make noise",
        "unknownSoundBody": "Dese auto steps keep runnin' durin' duress. If one drives a siren or speaker, it might give away dat sumone asked fer help. Check each one an' chuck any step dat makes noise.",
        "unknownSoundMore": "An' {{count}} more.",
        "includeDuressDetailsInEvents": "Put duress bits in events",
        "includeDuressDetailsInEventsHelp": "Off by usual, so Home Assistant events, MQTT, an' ESPHome nodes show duress trouble as a plain silent SOS. Only switch on fer private watchin': anyfing listenin' to Home Assistant events or MQTT could den see duress got used. “SOS cleared” reactions never run fer a duress trouble, even wiv dis on."
      },
      "incident": {
        "title": "Trouble status now",
        "none": "No SOS trouble goin' on.",
        "activeTitle": "Emergency trouble goin' on",
        "acknowledgedTitle": "Emergency trouble heard",
        "started": "Started {{time}}",
        "acknowledgedBy": "Heard by {{actor}} at {{time}}",
        "acknowledgeHelp": "Markin' heard notes a boss saw da trouble. It stays live till cleared.",
        "acknowledgeDialogHelp": "Punch in an admin PIN or switched-on SOS trouble control PIN to mark dis heard.",
        "acknowledgeAdminPinHelp": "Punch in an admin PIN or a good SOS trouble control PIN allowed to mark trouble heard.",
        "source": "From: {{source}}",
        "clearHelp": "Clearin' stops repeat shouts an' notes who sorted da emergency.",
        "clearAdminPinHelp": "Punch in an admin PIN or a good SOS trouble control PIN allowed to clear trouble."
      },
      "pins": {
        "title": "PIN knobs",
        "duressTitle": "Duress PIN",
        "duressDescription": "Use dis when sumone gets forced to stand down. Da system can look like it disarms normal while trusted mates get a quiet shout an' a Duress trouble gets noted.",
        "duressDefaultPin": "Usual Duress PIN: {{pin}}",
        "sosTitle": "SOS PIN",
        "sosDescription": "Use dis fer clear panic or emergency. It can make a loud panic, trigger da alarm, or make a note-only emergency by da picked ways.",
        "sosDefaultPin": "Usual SOS PIN: {{pin}}",
        "incidentControlSection": "Trouble control",
        "incidentControlTitle": "SOS trouble control PIN",
        "incidentControlDescription": "Extra PIN to mark heard or clear a live SOS/Duress trouble from da normal alarm keypad. Dis PIN does not trigger SOS. It only works while an SOS/Duress trouble is goin'.",
        "incidentControlDefaultPin": "Usual SOS trouble control PIN: {{pin}}",
        "incidentControlMode": "When dis PIN gets punched in",
        "incidentControlModeHelp": "Pick what dis PIN does while an SOS/Duress trouble's goin'.",
        "incidentControlModeHelpAcknowledgeThenClear": "First good punch marks da trouble heard an' pauses nags. A second one clears it.",
        "incidentControlModes": {
          "disabled": "Do nuffin' / Shut off",
          "acknowledge": "Mark trouble heard",
          "clear": "Clear trouble",
          "acknowledgeThenClear": "Heard first, clear on second go"
        },
        "defaultPinHelp": "Swap dis PIN before leanin' on emergency mode. Usual emergency PINs gotta be swapped or clearly confirmed before switchin' on.",
        "defaultWarning": "Usual emergency PINs are easy to guess. Swap Duress PIN, SOS PIN, an' SOS trouble control PIN before trustin' SOS / Duress mode, or tick \"I understand\" to allow usual PINs fer testin'.",
        "confirmDefaultPin": "I understand an' allow usual emergency PINs",
        "adminPinDialogHelp": "Punch in an old admin PIN to okay dis emergency PIN swap.",
        "newDuressPin": "New Duress PIN",
        "newSosPin": "New SOS PIN",
        "newIncidentControlPin": "New SOS trouble control PIN",
        "defaultPinChanged": "Usual PIN been swapped.",
        "offWarning": "SOS / Duress is shut off, so dese PINs do nuffin' yet."
      },
      "notifications": {
        "title": "Shouts an' gettin' louder",
        "severity": "Nastiness",
        "severityHelp": "Runs how SOS/Duress shouts get delivered by da old shout engine, wiv per-gubbin noise, shake, an' loudness override rules.",
        "volumeOverrideTitle": "Loudness override",
        "volumeOverrideHint": "Loudness override is set per gubbin in Da Shoutin' > Devices.",
        "openDevices": "Open shout gubbinz",
        "repeatUntil": "Repeat shouts",
        "repeatUntilHelp": "Runs when emergency nags stop.",
        "repeatInterval": "Repeat gap (seconds)",
        "repeatIntervalHelp": "At least 30 seconds. Usual is 300 seconds.",
        "groupsHelp": "Shout mobs dat get SOS / Duress trouble.",
        "devicesHelp": "Straight shout gubbinz dat get SOS / Duress trouble.",
        "peopleLabel": "Folks to shout",
        "peopleHelp": "Each folk gets told on every phone given to 'em. A phone wiv both apps gets told once, through da RUBISE app.",
        "personNoPhone": "No phone given. Give one in Da Mob.",
        "noPeople": "No switched-on mob yet. Add folks in Da Mob.",
        "moreTargets": "More targets",
        "moreTargetsCount": "More targets ({{count}} picked)",
        "moreTargetsHelp": "Shout mobs an' single phones, fer setups dat don't go by folk.",
        "volumeOverrideCompanionHint": "Only fer Companion app phones, set per gubbin in Da Shoutin' > Devices. RUBISE app phones use da alarm racket set in da app."
      },
      "acknowledgement": {
        "title": "Heard ways",
        "description": "Markin' heard says da trouble's been seen. It does not clear da emergency by itself.",
        "stopReminders": "Heard stops repeat nags",
        "stopRemindersHelp": "On by usual. Trouble stays live, but nag shouts stop after it's heard.",
        "stopEscalation": "Heard stops gettin' louder",
        "stopEscalationHelp": "Off by usual. Leave gettin'-louder on unless yer way counts heard as enough to stop it.",
        "sendConfirmation": "Send heard confirm",
        "sendConfirmationHelp": "Send a result confirm back to da gubbin dat marked it heard when button confirms are on.",
        "requirePin": "Need PIN to mark heard",
        "requirePinHelp": "When on, markin' heard from dis panel needs an admin PIN or switched-on SOS trouble control PIN."
      },
      "repeat": {
        "never": "Do not repeat",
        "acknowledged": "Till heard",
        "cleared": "Till cleared"
      },
      "readiness": {
        "title": "Emergency readiness",
        "description": "Use dis list before trustin' SOS / Duress in a real emergency. It's only a guide; da engine still keeps all safety rules.",
        "readyBadge": "Ready",
        "warningBadgeOne": "1 bit",
        "warningBadgeMany": "{{count}} bits",
        "summaryReady": "Main SOS / Duress knobs look ready.",
        "summaryWarningOne": "1 bit might need a look before ya trust it.",
        "summaryWarnings": "{{count}} bits might need a look before ya trust it.",
        "privacyTitle": "Silent duress secrets",
        "privacyDesc": "Silent duress keeps normal alarm screens calm. Admin/config screens can still show trouble fer safety an' audit checks.",
        "systemEnabledTitle": "SOS / Duress switched on",
        "systemEnabledDesc": "Emergency PINs, sources, wiggles, an' panel wants can make trouble notes.",
        "systemDisabledTitle": "SOS / Duress shut off",
        "systemDisabledDesc": "Emergency signals will not make SOS / Duress trouble till dis gets switched on.",
        "duressReadyTitle": "Duress PIN ready",
        "duressReadyDesc": "Da Duress PIN is on an' not usin' da usual emergency PIN.",
        "duressDefaultTitle": "Duress PIN is still da usual",
        "duressDefaultDesc": "Swap da Duress PIN or clearly confirm da usual before usin' dis fer real.",
        "duressDisabledTitle": "Duress PIN shut off",
        "duressDisabledDesc": "Forced stand-down duress by PIN is off. Uvver emergency sources still work if switched on.",
        "sosReadyTitle": "SOS PIN ready",
        "sosReadyDesc": "Da SOS PIN is on an' not usin' da usual emergency PIN.",
        "sosDefaultTitle": "SOS PIN is still da usual",
        "sosDefaultDesc": "Swap da SOS PIN or clearly confirm da usual before usin' dis fer real.",
        "sosDisabledTitle": "SOS PIN shut off",
        "sosDisabledDesc": "Clear emergency yell by SOS PIN is off. Uvver emergency sources still work if switched on.",
        "notificationsReadyTitle": "Shouts ready",
        "notificationsReadyDesc": "SOS / Duress can use da old shout engine an' gubbin delivery rules.",
        "notificationsDisabledTitle": "Shouts shut off",
        "notificationsDisabledDesc": "Emergency trouble can still get noted, but shouts might not reach nobody.",
        "targetsReadyTitle": "Shout targets picked",
        "targetsReadyDesc": "Set-up mobs or gubbinz get SOS / Duress shouts.",
        "targetsMissingTitle": "No SOS / Duress targets picked",
        "targetsMissingDesc": "Pick at least one shout mob or gubbin so trusted mates get yelled.",
        "testReadyTitle": "Test sent lately",
        "testReadyDesc": "A config-panel SOS / Duress test sits in da audit log.",
        "testMissingTitle": "No new test found",
        "testMissingDesc": "Send a test trouble after settin' targets an' gubbin delivery ways.",
        "repeatReadyTitle": "Repeat nags on",
        "repeatReadyDesc": "Live trouble keeps repeatin' till da set stop.",
        "repeatOffTitle": "Repeat nags off",
        "repeatOffDesc": "Emergency shouts go once unless anuvver trouble doin' happens.",
        "clearProtectedTitle": "Clear needs admin PIN",
        "clearProtectedDesc": "Clearin' a live trouble needs a boss confirm.",
        "clearUnprotectedTitle": "Clear does not need admin PIN",
        "clearUnprotectedDesc": "Trouble can be cleared from dis panel wivout an admin PIN.",
        "sourcesReadyTitle": "Emergency sources set up",
        "sourcesReadyDesc": "At least one own snitch or gubbin source can make trouble.",
        "sourcesMissingTitle": "No emergency sources set up",
        "sourcesMissingDesc": "Dat's fine if ya only use emergency PINs or card wiggles.",
        "warningBadgeMany_one": "{{count}} bit",
        "summaryWarnings_one": "{{count}} bit might need a look before ya trust it."
      },
      "testing": {
        "title": "Testin' an' delivery peek",
        "summary": "Peek who gets told an' send test trouble on purpose.",
        "description": "Use dis before trustin' SOS / Duress. Tests make audit notes but get marked as config-panel tests.",
        "severity": "Nastiness",
        "targets": "Will shout",
        "repeat": "Repeat rule",
        "lastTest": "Last test",
        "noLastTest": "No test trouble sent yet",
        "lastTestBadge": "Tested",
        "noTestBadge": "Not tested",
        "noTargets": "No targets picked",
        "moreTargets": "+ {{count}} more",
        "deliveryTitle": "Gubbin delivery ways",
        "deliveryDesc": "SOS / Duress uses da old shout engine, wiv each gubbin's racket, shake, tongue, an' loudness override knobs.",
        "confirm": "Dis sends real shouts to everyone who gets SOS / Duress trouble an' makes a test trouble. Clear it when yer done.",
        "send": "Send test"
      },
      "escalation": {
        "summary": "SOS / Duress gettin'-louder is set in Da Shoutin'. It only runs if a trouble stays live after da delay.",
        "openSettings": "Open gettin'-louder knobs"
      },
      "sources": {
        "title": "Emergency sources",
        "description": "Own snitches an' gubbin inputs can make SOS / Duress trouble wivout bein' normal alarm controls.",
        "addTitle": "Bung in emergency source",
        "editTitle": "Tinker emergency source",
        "profile": "Profile",
        "behavior": "Ways",
        "participation": "Alarm joinin'",
        "emergencyOnly": "Emergency-only source",
        "alsoAlarmSensor": "Also alarm snitch",
        "emergencyOnlyHelp": "Emergency-only sources move to a hidden non-triggerin' SOS turf. Use also-alarm-sensor only if dis input should join normal alarm plans too."
      },
      "haEvents": {
        "title": "Home Assistant events",
        "description": "SOS/Duress trouble also fires Home Assistant events so big brains can build auto-doin's outside RUBISE Home Alarm.",
        "expand": "Show event names"
      },
      "actions": {
        "acknowledge": "Heard Ya",
        "clearIncident": "Clear trouble",
        "setDuressPin": "Set Duress PIN",
        "setSosPin": "Set SOS PIN",
        "setIncidentControlPin": "Set SOS control PIN",
        "addSource": "Bung in source",
        "testDuress": "Test Duress trouble",
        "testSos": "Test SOS trouble"
      },
      "recent": {
        "title": "Latest trouble",
        "description": "Latest SOS/Duress goin's-on fer a quick look. Audit notes stay even when dis list gets wiped.",
        "displayWindow": "Latest trouble show window",
        "displayWindowHelp": "Runs how long cleared trouble stays in dis list. It don't krump audit notes.",
        "displayWindow7": "7 days",
        "displayWindow14": "14 days",
        "displayWindow30": "30 days",
        "displayWindowAll": "Da lot",
        "clear": "Wipe latest trouble",
        "clearConfirmTitle": "Wipe latest trouble?",
        "clearConfirmBody": "Dis only hides cleared trouble from da SOS / Duress latest list. Audit notes an' alarm Old Scraps stay.",
        "empty": "No latest trouble to show.",
        "emptyAfterClear": "Cleared trouble still sits in audit Old Scraps."
      },
      "incidents": {
        "duressCreated": "Duress trouble made",
        "sosCreated": "SOS trouble made",
        "cleared": "SOS trouble cleared",
        "acknowledged": "SOS trouble heard",
        "event": "SOS / Duress event",
        "testIncident": "Test trouble",
        "sourceLine": "From: {{source}}",
        "actorLine": "From: {{source}} · By: {{actor}}",
        "acknowledgeAdminPinHelp": "Punch in an admin PIN or a good SOS trouble control PIN allowed to mark trouble heard.",
        "clearAdminPinHelp": "Punch in an admin PIN or a good SOS trouble control PIN allowed to clear trouble.",
        "statusCreated": "Awake",
        "statusAcknowledged": "Heard",
        "statusCleared": "Cleared",
        "statusHeldBack": "Kept hushed"
      },
      "audit": {
        "sos_triggered": "Trouble made",
        "sos_cleared": "Trouble cleared",
        "sos_acknowledged": "Trouble heard",
        "sos_pin_changed": "SOS PIN swapped",
        "duress_pin_changed": "Duress PIN swapped",
        "ack_clear_pin_changed": "SOS trouble control PIN swapped",
        "sos_acknowledged_by_incident_control_pin": "Trouble heard wiv SOS trouble control PIN",
        "sos_cleared_by_incident_control_pin": "Trouble cleared wiv SOS trouble control PIN",
        "sos_incident_control_pin_rejected": "SOS trouble control PIN turned away",
        "sos_notification_action_rejected": "SOS shout button turned away",
        "sos_clear_policy_changed": "Clear rule swapped",
        "sos_audible_action_blocked": "Auto step kept hushed durin' duress"
      },
      "errors": {
        "pinMin6": "Emergency PIN gotta be at least 6 digits",
        "pickSource": "Pick a looked-after emergency source first",
        "confirmDefaultDuressPin": "Swap da Duress PIN or tick \"I understand\" before switchin' on Duress PIN.",
        "confirmDefaultSosPin": "Swap da SOS PIN or tick \"I understand\" before switchin' on SOS PIN.",
        "confirmDefaultIncidentControlPin": "Swap da SOS trouble control PIN or tick \"I understand\" before switchin' it on."
      },
      "recipients": {
        "title": "Who gets told",
        "noOneElse": "No one else would get told. Add anuvver phone or folk.",
        "noOneElseHelp": "Ya can still save. A one-folk home can lean on sirens or auto-doin's.",
        "affected": "Hits: {{ways}}",
        "checking": "Checkin' who'd get told...",
        "unavailable": "Couldn't check who'd get told.",
        "unavailableHelp": "Dis don't confirm anyone'd get told.",
        "nobodyElse": "No one else",
        "viaEscalation": "{{name}} (later, if not cleared)",
        "noWays": "No way to start SOS is on yet.",
        "phoneWay": "SOS button on {{name}}",
        "pill": "Check who gets told",
        "personNoPhone": "{{name}} has no phone dat can get yells.",
        "personDisabled": "{{name}} is shut off or ain't dere no more."
      },
      "guide": {
        "howItEnds": "To end trouble, punch in a normal PIN at a wall panel or keypad, even if da alarm already shows Disarmed.",
        "open": "Guided setup",
        "stepOf": "Step {{step}} o' {{total}}: {{title}}",
        "stepStart": "How it starts",
        "stepAction": "What it does",
        "stepWho": "Who gets told",
        "stepTest": "Safe test",
        "testHelp": "Dis sends a test note to dese phones. No siren, no alarm, an' no trouble.",
        "testSend": "Send test",
        "checkReceipts": "Check receipts",
        "sent": "Sent",
        "received": "Got it",
        "unknown": "Not confirmed",
        "failed": "Not got",
        "cooldown": "Wait a few seconds, den have anuvver go.",
        "testFailed": "Da test couldn't be sent."
      }
    },
    "escalation": {
      "title": "Gettin' louder",
      "description": "Set up extra shouts if an alarm or SOS trouble stays unsorted. Usual targets get shouted right away like before; louder targets only after da delay.",
      "enabled": "Switch on gettin' louder",
      "delayValue": "{{seconds}}s delay",
      "delay": {
        "label": "Get louder after",
        "default": "Usual is 600 seconds (10 minutes). Least is 60 seconds."
      },
      "targets": "Louder targets",
      "targetsHelp": "Pick extra shout mobs or single gubbinz to shout only when gettin' louder.",
      "targetCount": "{{count}} targets",
      "groups": "Shout mobs",
      "devices": "Single gubbinz",
      "severity": "Nastiness",
      "fireEvent": "Fire Home Assistant event",
      "eventName": "Event name",
      "eventHelp": "Big-brain auto-doin's can listen fer dis Home Assistant event.",
      "stopWhenAcknowledged": "Stop when heard",
      "alarm": {
        "title": "Alarm gettin' louder",
        "description": "Get louder when da alarm stays triggered after da delay.",
        "flowHelp": "Normal alarm targets get shouted right away. Louder targets only if da alarm's still live after da delay."
      },
      "sos": {
        "title": "SOS / Duress gettin' louder",
        "description": "Get louder when an SOS or duress trouble stays live after da delay.",
        "flowHelp": "Normal SOS targets get shouted right away. Louder targets only if da trouble's still live after da delay."
      },
      "repeat": {
        "enabled": "Repeat gettin' louder",
        "interval": "Repeat every",
        "maxRepeats": "Most repeats",
        "maxRepeatsHelp": "0 means keep repeatin' till da alarm or trouble gets sorted."
      },
      "warning": {
        "title": "Go easy wiv gettin' louder",
        "body": "Gettin' louder can shout more folks or set off outside auto-doin's if alarm or SOS trouble stays unsorted. Test it an' make sure folks know what da message means.",
        "silentDuress": "Gettin' louder on silent duress might give away da emergency to more folks or auto-doin's. Only send to trusted targets.",
        "autoReset": "Dese modes reset da alarm before da wait is done, so it never gets louder: {modes}. Use a shorter wait, or turn off “Reset itself after timeout” for dese modes."
      },
      "test": {
        "alarmNotification": "Test alarm gettin'-louder shout",
        "sosNotification": "Test SOS gettin'-louder shout",
        "event": "Fire test louder event",
        "success": "Louder test sent.",
        "failed": "Louder test failed."
      },
      "history": {
        "alarmScheduled": "Alarm gettin'-louder lined up",
        "alarmCancelled": "Alarm gettin'-louder called off",
        "alarmSent": "Alarm gettin'-louder sent",
        "sosScheduled": "SOS gettin'-louder lined up",
        "sosCancelled": "SOS gettin'-louder called off",
        "sosSent": "SOS gettin'-louder sent"
      },
      "events": {
        "alarmEscalated": "Alarm got louder",
        "sosEscalated": "SOS got louder"
      },
      "errors": {
        "noTargets": "Pick louder targets or switch on da Home Assistant event.",
        "invalidDelay": "Gettin'-louder delay gotta be at least 60 seconds.",
        "targetMissing": "One or more louder targets ain't dere no more."
      },
      "targetCount_one": "{{count}} target",
      "people": "Folks"
    },
    "modes": {
      "title": "Guard Plans",
      "subtitle": "Size up an' set how each guard plan watches turf, handles timin', an' leaves out odd snitches.",
      "sharedZones": "Shared across turf",
      "expand": "Show plan bits",
      "collapse": "Hide plan bits",
      "summary": {
        "label": "Guard plan setup tally",
        "modes": "Guard Plans",
        "enabled": "Switched-on plans",
        "zonesUsed": "Turf used",
        "customDelays": "Own delays",
        "exceptions": "Snitch let-offs"
      },
      "sections": {
        "identity": "Plan's name",
        "identityHelp": "Set da shown tag an' pick if guarded snitch stirrin' goes off right away or starts an entry delay.",
        "protection": "Guardin'",
        "timing": "Timin'",
        "notifications": "Alarm shouts",
        "notificationsHelp": "Pick da nastiness used when dis plan triggers an' fer later still-triggered nags. Entry Delay an' uvver shouts keep dere own rule.",
        "zoneDelays": "Turf delays",
        "exceptions": "Snitch let-offs",
        "impact": "What da setup hits",
        "impactHelp": "Dese numbers show maybe-guarded snitches from da setup now. Live bein'-about an' alarm rules get sized up when da plan's used."
      },
      "card": {
        "zoneCount": "{{count}} live turf",
        "sensorCount": "{{count}} snitches",
        "customDelayCount": "{{count}} own delays",
        "exceptionCount": "{{count}} let-offs",
        "noProtectedZones": "No guarded turf",
        "noProtectedZonesHelp": "Dis plan got no live guard turf right now. It can set guard, but normal turf snitches won't trigger it.",
        "includesUnassigned": "Takes in homeless snitches",
        "unassignedWarning": "Homeless snitches are in. New or messy snitches might mess wiv dis plan till dey get given to proper turf.",
        "emptyZone": "Empty turf",
        "noZonesConfigured": "No guard turf set up yet. Make turf before ya trust dis plan.",
        "activateZoneForDelay": "Wake a turf in Guardin' before settin' a turf-own delay.",
        "noSensorsConfigured": "No snitches ready fer plan-own let-offs.",
        "redundantException": "Not in a live turf right now; kept fer later setup",
        "alwaysOnSensor": "In an Always on turf; always awake",
        "potentiallyProtected": "Maybe-guarded snitches",
        "activeExceptions": "Let-offs in live turf",
        "sensorCount_one": "{{count}} snitch",
        "exceptionCount_one": "{{count}} let-off",
        "zoneCount_one": "{{count}} live turf"
      },
      "labels": {
        "disarmed": "Stood down",
        "armed_home": "Guardin', mob in",
        "armed_away": "Guardin', mob out",
        "armed_night": "Night guard on",
        "armed_vacation": "Guardin', gone raidin'",
        "armed_custom_bypass": "Own-way skip",
        "triggered": "TRIGGERED",
        "pending": "Hangin' on",
        "arming": "Settin' guard",
        "arming_home": "Settin' guard, mob in",
        "arming_away": "Settin' guard, mob out",
        "sos_triggered": "SOS / Duress TRIGGERED",
        "sos_cleared": "SOS / Duress cleared"
      },
      "exitDelay": "Exit delay",
      "entryDelay": "Entry delay",
      "triggerDelay": "Trigger delay",
      "enabled": "Plan switched on",
      "fields": {
        "modeLabel": "Plan's tag",
        "modeLabelDescription": "Own name if ya like, shown in da panel an' Smart Alarm Card. Leave empty fer da translated usual name in da picked tongue.",
        "useTranslatedDefault": "Use da translated usual",
        "triggerType": "Trigger kind",
        "triggerTypeDescription": "Right away goes off at once. Entry delay gives ya time to stand down before da alarm goes off.",
        "exitDelaySeconds": "Exit delay (seconds)",
        "exitDelayDescription": "Time to leg it before dis plan goes on guard.",
        "entryDelaySeconds": "Time to stand down after an entry-delay turf gets triggered.",
        "triggerTimeoutSeconds": "Trigger timeout (seconds)",
        "triggerTimeoutDescription": "How long da alarm can stay triggered before it resets itself.",
        "autoResetAfterTimeout": "Reset itself after timeout",
        "autoResetDescription": "When off, da alarm stays triggered till disarmed.",
        "activeZonesAndDelays": "Live turf",
        "excludedSensors": "Snitch let-offs",
        "excludedSensorsDescription": "Only leave snitches out o' dis plan when pickin' turf ain't enough.",
        "delay": "Delay",
        "delayMinusOne": "Use plan delay",
        "zoneDelayDescription": "Pick which turf gets guarded in dis plan."
      },
      "delays": {
        "title": "Timin'",
        "edit": "Set exit time, entry time, an' alarm length.",
        "exitDelay": "Exit delay",
        "entryDelay": "Entry delay",
        "triggerTimeout": "Trigger timeout",
        "autoReset": "Reset itself after timeout",
        "summary": "Exit: {exit}s · Entry: {entry}s · Trigger timeout: {timeout}",
        "stayTriggeredUntilDisarmed": "Alarm stays triggered till disarmed.",
        "untilDisarmed": "Till disarmed"
      },
      "zoneDelays": {
        "title": "Turf delays",
        "description": "Set diff'rent entry delays fer diff'rent turf.",
        "sharedSensorHelp": "When a snitch sits on lots o' live turf, every turf gotta give it da same delay. Line up dem turf delays before savin' da plan.",
        "edit": "Tinker turf delays",
        "useModeDefault": "Use plan delay",
        "instant": "Right away",
        "custom": "Own delay",
        "customSeconds": "Own delay seconds",
        "inactive": "Not awake",
        "summary": {
          "default": "Uses plan delay",
          "instant": "Right away",
          "custom": "Own delay: {seconds}s"
        },
        "validation": {
          "invalid": "Punch in yer own delay in seconds."
        }
      },
      "triggerTypes": {
        "instant": "Right away",
        "entry": "Entry delay"
      },
      "notificationSeverity": {
        "label": "Alarm shout nastiness",
        "description": "Goes fer Alarm Triggered an' Still-Triggered nags on trouble started in dis plan. Clear Message Editor delivery ways come first.",
        "cardSummary": "Shouts: {{severity}}",
        "options": {
          "device_default": "Use da shout gubbin's usual",
          "info": "Da Gossip",
          "warning": "Watch It",
          "critical": "Real Bad",
          "emergency": "Emergency"
        },
        "help": {
          "device_default": "Each destination uses its own usual shout way unless Message Editor clearly overrides.",
          "info": "Uses each destination's set Info ways.",
          "warning": "Uses each destination's set Warning ways.",
          "critical": "Uses each destination's set Critical ways. Eyeball noise an' loudness override knobs before leanin' on it.",
          "emergency": "Uses each destination's set Emergency ways. Might be da strongest delivery treatment set."
        }
      },
      "openSensors": {
        "title": "Open doors an' windas",
        "description": "What RUBISE does when a door, winda, or uvver contact is open while settin' guard. Motion snitches ain't checked.",
        "promptLabel": "When ya set guard from da Smart Alarm Card",
        "prompt": {
          "confirm": "Ask to confirm",
          "confirmHelp": "List da open snitches an' only set guard after ya pick Arm anyway.",
          "warn": "Set guard, den warn",
          "warnHelp": "Set guard right off an' show which snitches are open."
        },
        "armedLabel": "If a snitch is still open when da guard goes on",
        "armed": {
          "bypass": "Skip it till it shuts",
          "bypassHelp": "Da alarm sets guard, sends an Armed with open sensors shout, an' ignores dat snitch till it shuts. Den it guards normal.",
          "violation": "Count it as an openin'",
          "violationHelp": "An open entry snitch starts da entry delay an' an open instant snitch triggers da alarm, like it just opened."
        },
        "unattendedNote": "Schedules, phone leavin', MQTT, NFC tags, an' HomeKit or Google can't ask, so dey set guard an' warn. App widgets an' shout buttons do too.",
        "allowedTitle": "Let stay open",
        "allowedDescription": "Contacts dat can stay open in dis plan, like a bedroom door at night. Dey're never reported, an' while open dey stay skipped till dey shut.",
        "notProtectedInMode": "not guarded in dis plan",
        "noContacts": "No door, winda, or contact snitches set up."
      }
    },
    "zones": {
      "title": "Our Turf",
      "subtitle": "Sort alarm snitches into clear guard spots an' eyeball how each turf joins da guard plans.",
      "addZone": "Bung in turf",
      "editZone": "Tinker turf",
      "noZones": "No turf set up",
      "zoneName": "Turf name",
      "zoneNameRequired": "Turf name needed",
      "options": {
        "title": "Turf ways"
      },
      "alwaysOn": {
        "label": "Always on (24-hour)",
        "help": "Snitches on dis turf trigger da alarm at once in every state, even Disarmed an' durin' exit or entry delays. No plan can shut 'em off. Use fer gas, water or tamper snitches dat must blare da siren.",
        "warning": "Da alarm, sirens an' Alarm Reactions go off day an' night, even while yer home an' disarmed. Only add snitches dat must always raise da alarm.",
        "badge": "Always on",
        "impact": "Right away in every state, even Disarmed"
      },
      "confirmation": {
        "label": "Needs a second snitch",
        "help": "One snitch alone does not trigger da alarm. A diff'rent snitch on dis turf gotta trip in da window too. Cuts false alarms from one duff or jumpy snitch.",
        "notWithAlwaysOn": "Not fer an Always on turf, which goes off at once.",
        "window": "Confirm window",
        "note": "One trip on its own just gets noted in Old Scraps. One door contact in dis turf will not trigger da alarm by itself.",
        "needsTwo": "Two-snitch confirm needs at least two snitches in da turf.",
        "windowRange": "Da confirm window gotta be 10 to 600 seconds.",
        "badge": "Second snitch within {seconds}s"
      },
      "deleteZone": "Krump turf",
      "sensorsInZone": "Snitches on dis turf",
      "noSensorsDiscovered": "No snitches found yet",
      "assignedSensors": "Given snitches",
      "sensorCount": "{{count}} snitches",
      "unassignedDescription": "{{count}} snitches not on any turf",
      "noSensors": "No snitches given",
      "emptyZoneHelp": "Give snitches now or keep dis turf ready fer later gubbinz.",
      "modeCount": "{{count}} live plans",
      "entryDelayCount": "{{count}} wiv entry delay",
      "notUsedByModes": "Dis turf ain't used by no switched-on guard plan.",
      "notUsedByModesShort": "Not used by plans",
      "modeImpact": "What plans feel it",
      "modeImpactHelp": "Changin' who's on turf hits every switched-on plan guardin' it.",
      "entryDelay": "Entry delay",
      "instant": "Right away",
      "customDelay": "{{seconds}} s own",
      "manageSensors": "Look after snitches",
      "assignSensors": "Give out snitches",
      "reviewModes": "Eyeball plans",
      "unassignedWarning": "Dese snitches got no turf, so dey count in every guard plan. Pick a turf for each one.",
      "unassignedEmpty": "All found snitches got turf",
      "unassignedHelp": "New snitches not yet given turf turn up here.",
      "sensorPickerHelp": "Pick snitches guarded by dis turf. A snitch can sit on more dan one normal turf.",
      "alsoBelongsTo": "Also on {{zones}}",
      "zoneIdentity": "Turf's name",
      "membershipWarning": "Changin' who's in hits {{count}} switched-on plans usin' dis turf. Eyeball dere guardin' after savin'.",
      "overlapReview": {
        "title": "Confirm sharin' snitches",
        "body": "Dese snitches already belong to anuvver proper turf. Eyeball da shared guardin' before savin'.",
        "warning": "Wakin' any turf wiv a shared snitch guards dat real snitch. One goin'-on gets counted only once.",
        "memberships": "Turf: {{zones}}",
        "modes": "Plans maybe hit: {{modes}}",
        "delayConflictTitle": "Line up turf delays before savin'",
        "delayConflict": "{{sensor}} got squabblin' delays in {{mode}}: {{zones}}.",
        "confirm": "Confirm sharin'",
        "back": "Back"
      },
      "expand": "Show turf bits",
      "collapse": "Hide turf bits",
      "summary": {
        "label": "Turf setup tally",
        "zones": "Our Turf",
        "assigned": "Given snitches",
        "unassigned": "Homeless snitches",
        "empty": "Empty turf"
      },
      "emptyState": {
        "title": "Make yer first guard turf",
        "body": "Turf lumps snitches into spots dat guard plans can watch. Bung in turf now, den give it found snitches."
      },
      "deleteDialog": {
        "title": "Krump turf",
        "question": "Krump {{zone}}? Eyeball what it hits before ya go on.",
        "sensors": "Snitches wiv no uvver turf become homeless",
        "modes": "Switched-on plans use dis turf",
        "delays": "Own delay pointers",
        "result": "Da snitches demselves stay. A snitch only goes homeless if it got no uvver proper turf. Guard plans an' timin' stay as dey are.",
        "confirm": "Krump turf"
      },
      "builtin": {
        "entrance": "Front Gate",
        "perimeter": "Edges",
        "interior": "Inside",
        "unassigned": "Homeless"
      },
      "sensorCount_one": "{{count}} snitch",
      "unassignedDescription_one": "{{count}} snitch not on any turf",
      "modeCount_one": "{{count}} live plan",
      "chooseZone": "Pick a turf",
      "elsewhere": {
        "updated": "Dis turf just got changed somewhere else. Dem changes show 'ere too.",
        "conflict": "Dis got changed somewhere else too: {{changes}}. Nailin' it down keeps yer version.",
        "deleted": "Dis turf got smashed somewhere else. Shut dis window to go on."
      },
      "alertOnlyMember": "Yell-only now: it tells ya but don't start da alarm. Tick it to move it to dis turf.",
      "zoneNameTaken": "Already got a turf called \"{{name}}\". Pick anuvver name."
    },
    "sensorTypes": {
      "door": "Door",
      "contact": "Contact",
      "window": "Winda",
      "pir": "Motion (PIR)",
      "motion": "Motion",
      "rf": "RF Signal",
      "remote": "Remote / Button",
      "vibration": "Shakin'",
      "smoke": "Smoke",
      "co": "Carbon monoxide",
      "water": "Water",
      "unknown": "Dunno",
      "camera": "Camera",
      "garage_door": "Cart shed door",
      "garage": "Cart shed door",
      "opening": "Openin'",
      "laser": "Laser beam",
      "glass_break": "Glass smash",
      "tamper": "Tamper",
      "gas": "Gas",
      "moisture": "Water leak",
      "leak": "Water leak",
      "occupancy": "Sumone inside",
      "presence": "Sumone about",
      "heat": "Heat",
      "sound": "Racket",
      "safety": "Safety"
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge built-in",
      "externalRfBridge": "RF Bridge outside",
      "mqtt": "MQTT",
      "haEntity": "HA Entity",
      "camera": "Camera",
      "custom": "Own",
      "unknown": "Dunno",
      "unmanaged": "Not looked after"
    },
    "sensors": {
      "title": "Da Snitches",
      "guidedTest": {
        "title": "Guided alarm test",
        "subtitle": "Check snitches, keys, delays, shouts, an' outputs in a safe shadow go.",
        "notReady": "Da test can't start till da readiness checks pass.",
        "waiting": "Waitin' fer a real snitch to stir...",
        "events": "Spotted goin's-on",
        "shadow": {
          "title": "Shadow test: da real alarm stays disarmed",
          "body": "Picked real snitch an' key goin's-on get watched wivout startin' entry delay, triggerin' da alarm, runnin' plans, or workin' gubbinz."
        },
        "errors": {
          "acknowledge": "Own up to da shadow-test safety limit before startin'.",
          "popupBlocked": "Da browser blocked da print window. Let pop-ups through fer Home Assistant an' have anuvver go."
        },
        "readiness": {
          "warningTitle": "Readiness warnin'",
          "alarm_not_disarmed": "Stand down da alarm before startin' a guided test.",
          "alarm_transition_or_incident_active": "Wait fer da live alarm switch-over or trouble to finish.",
          "sos_incident_active": "Sort da live SOS or duress trouble before testin'.",
          "system_restore_active": "Wait fer da system restore to finish.",
          "session_already_active": "A guided test is already goin'.",
          "credential_enrollment_active": "Key sign-up is goin' an' might mess wiv key spottin's.",
          "rf_pairing_active": "RF pairin' is goin' an' might mess wiv snitch spottin's."
        },
        "setup": {
          "session": "Test setup",
          "presets": "Quick test picks",
          "sessionType": "Test kind",
          "name": "Test name",
          "namePlaceholder": "Fort check",
          "duration": "Test length",
          "mode": "Guard plan to copy",
          "noMode": "No plan to copy",
          "phases": "Test bits",
          "zones": "Our Turf",
          "sensors": "Da Snitches",
          "credentials": "Keys an' sniffers",
          "credentialsHelp": "Pick da real keys an' sniffers dat can be shown durin' da shadow go.",
          "readers": "Key sniffers",
          "outputs": "Shouts an' outputs",
          "outputsHelp": "Pick extra shout an' output targets. Shouts use da normal delivery pipe. A picked output only runs after a clear confirm an' admin PIN okay.",
          "notificationTarget": "Shout target",
          "actionTargets": "Doin' an' siren targets",
          "acknowledge": "I get it: dis is a shadow test an' da real alarm stays disarmed."
        },
        "presets": {
          "full_installation": "Whole fort",
          "sensors": "All alarm snitches",
          "credentials": "Keys an' sniffers",
          "notifications": "Shouts only",
          "actions": "Sirens an' doin's only"
        },
        "sessionTypes": {
          "full_installation": "Whole fort",
          "selected_zones": "Picked turf",
          "selected_sensors": "Picked snitches",
          "post_maintenance": "After-tinker check",
          "failed_items_retest": "Test failed bits again"
        },
        "actions": {
          "run": "Run guided test",
          "sessions": "Test goes",
          "start": "Start test",
          "resume": "Carry on",
          "pause": "Hold up",
          "finish": "Finish test",
          "needsReview": "Needs a look",
          "inaccessible": "Mark can't-reach",
          "skip": "Skip",
          "retest": "Test again",
          "rehearseDelays": "Run shadow delay practice",
          "sendNotification": "Send test shout",
          "confirmOutput": "Run a sharp live test o' {target}? Da picked gubbin might switch, make noise, or move. Da alarm state will not change.",
          "liveTitle": "Sharp live output test",
          "liveWarning": "Dis extra test can wake da picked gubbin. It needs a clear aye an' an admin PIN. It never arms or disarms RUBISE.",
          "adminPin": "Admin PIN",
          "testOutput": "Run sharp test",
          "none": "No doin' or siren target picked fer dis go."
        },
        "confirm": {
          "finish": "Finish dis guided test an' make its report?",
          "finishIncomplete": "{{count}} picked snitches still ain't done. Finish da test an' note 'em as needin' a lookin' at?",
          "cancel": "Call off dis guided test? What got spotted already stays in its report."
        },
        "tabs": {
          "session": "Test go",
          "reports": "Reports"
        },
        "phases": {
          "walk_test": "Snitch walk test",
          "delays": "Delay check",
          "credentials": "Key test",
          "notifications": "Shout check",
          "actions": "Doin' an' output check",
          "review": "Last check"
        },
        "phaseHelp": {
          "walk_test": "Set off each picked real snitch. Contacts gotta be opened an' shut; motion snitches need one wake.",
          "delays": "Eyeball da picked plan's entry an' exit timin' wivout startin' a live countdown.",
          "credentials": "Show okayed keys at dere usual sniffers. Da sniff gets seen but no alarm doin' runs.",
          "notifications": "Eyeball routin' an' use da old careful shout test when ya need delivery proof.",
          "actions": "Eyeball siren, relay, MQTT, ESPHome, an' recipe outputs. Dis shadow go don't wake 'em.",
          "review": "Confirm results, limits, an' follow-up jobs before finishin' da report."
        },
        "phaseResult": {
          "reviewed": "Checked in shadow mode; a careful live confirm might still be needed.",
          "inaccessible": "Couldn't be safely reached dis go."
        },
        "credentials": {
          "waiting": "Show a real key at a set-up sniffer. Da sniff gets noted, but no alarm doin' will run."
        },
        "delays": {
          "mode": "Copied plan",
          "exit": "Exit delay",
          "entry": "Entry delay",
          "trigger": "Trigger delay",
          "noMode": "Pick a plan to copy when makin' da test to practise its timin'."
        },
        "notifications": {
          "none": "No shout target picked fer dis go."
        },
        "unknownReader": "Mystery sniffer",
        "session": {
          "expires": "Test runs out {{value}}"
        },
        "metrics": {
          "total": "Picked",
          "passed": "Passed",
          "progress": "How far",
          "attention": "Needs a lookin' at",
          "credentials": "Keys spotted"
        },
        "status": {
          "waiting": "Waitin'",
          "in_progress": "Underway",
          "passed": "Passed",
          "needs_review": "Needs a look",
          "skipped": "Skipped",
          "inaccessible": "Can't reach",
          "recognized": "Known",
          "denied": "Turned away",
          "starting": "Startin'",
          "active": "Awake",
          "paused": "Held up",
          "completed": "Done",
          "cancelled": "Called off",
          "expired": "Ran out",
          "failed": "Failed",
          "unavailable": "Ain't About",
          "idle": "Not runnin'"
        },
        "event": {
          "start": "Test started",
          "pause": "Test held up",
          "resume": "Test carryin' on",
          "finish": "Test done",
          "cancel": "Test called off",
          "sensor_observed": "Real snitch spotted",
          "credential_observed": "Key spotted",
          "observation_ignored": "Unsafe spottin' ignored",
          "out_of_scope_sensor_observed": "Outside snitch spotted safe",
          "phase_result": "Bit result noted",
          "needs_review": "Snitch marked fer a look",
          "skip": "Snitch skipped",
          "inaccessible": "Snitch marked can't-reach",
          "retest_sensor": "Snitch test started again"
        },
        "reports": {
          "empty": "No guided test reports yet.",
          "json": "Download JSON",
          "csv": "Download CSV"
        }
      },
      "modern": {
        "title": "Da Snitches",
        "subtitle": "Look after snitch names, source hook-ups, alarm joinin', turf, stirrin', an' checks.",
        "addSensor": "Bung in snitch",
        "addFromHa": "Bung in from Home Assistant",
        "addMqtt": "Bung in MQTT snitch",
        "addCustom": "Bung in own snitch",
        "pairRf": "Pair RF snitch",
        "search": "Sniff out snitches",
        "lastActivity": "Last stirrin': {{value}}",
        "summary": {
          "label": "Snitch tally",
          "total": "Looked-after snitches",
          "enabled": "Switched on",
          "disabled": "Shut off",
          "unassigned": "Homeless",
          "alertOnly": "Yell-only",
          "attention": "Need a lookin' at"
        },
        "filters": {
          "source": "Sift by source",
          "status": "Sift by status",
          "all": "Da lot",
          "integrated_rf_bridge": "RF Bridge Gubbinz",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "camera": "Camera",
          "custom": "Own",
          "unmanaged": "Not looked after",
          "event_mappings": "Event maps"
        },
        "status": {
          "all": "All statuses",
          "enabled": "Switched on",
          "disabled": "Shut off",
          "alert_only": "Yell-only",
          "unassigned": "Homeless",
          "needs_attention": "Needs a lookin' at"
        },
        "groups": {
          "count": "{{count}} bits",
          "attention": "{{count}} need a lookin' at",
          "integrated_rf_bridge": {
            "title": "Built-in RF Bridge Snitches",
            "description": "Paired snitches owned by da built-in RF Bridge."
          },
          "mqtt": {
            "title": "MQTT Snitches",
            "description": "Snitches driven by plain MQTT goin's-on or state-topic hook-ups."
          },
          "ha_entity": {
            "title": "Home Assistant Entity Snitches",
            "description": "Home Assistant entities hooked up as alarm inputs."
          },
          "camera": {
            "title": "Camera Snitches",
            "description": "Camera spottin's looked after through da main snitch pipe."
          },
          "custom": {
            "title": "Own Snitches",
            "description": "By-hand an' outside snitches looked after straight by RUBISE."
          },
          "unmanaged": {
            "title": "Stray Snitches",
            "description": "Stirrin' notes wiv no looked-after snitch yet."
          },
          "event_mappings": {
            "title": "Outside Event Tidyin'",
            "description": "Maps dat turn own Home Assistant goin's-on into proper snitch stirrin'."
          },
          "count_one": "{{count}} bit"
        },
        "badges": {
          "alertOnly": "Yell-only",
          "unassigned": "Homeless"
        },
        "health": {
          "healthy": "Hook-up healthy",
          "available": "Entity ready",
          "manual": "No auto hook-up",
          "missingBinding": "Needed hook-up's missin'",
          "sourceUnavailable": "Source ain't about",
          "deviceIssue": "Gubbin needs a look"
        },
        "details": {
          "identity": "Name an' joinin'",
          "sourceBinding": "Source an' hook-up",
          "zoneModes": "What turf an' plans feel it",
          "participation": "Alarm joinin'",
          "origin": "Came from",
          "bindings": "Hook-ups",
          "bindingHealth": "Hook-up health",
          "currentState": "How fings stand",
          "zone": "Turf",
          "activeModes": "Awake in plans",
          "policy": "Rules",
          "normalPolicy": "Normal alarm joinin'"
        },
        "actions": {
          "configure": "Set Up",
          "more": "More snitch doin's",
          "expand": "Show snitch bits",
          "collapse": "Hide snitch bits",
          "openRf": "Open RF Bridge",
          "openMqtt": "Open MQTT War Drums",
          "openZones": "Open Our Turf",
          "openModes": "Open Guard Plans",
          "openAlerts": "Open Snitch Yells",
          "splitCameraChannel": "Separate snitch",
          "channelSplit": "Spottin' moved to its own snitch. Give it turf in Our Turf.",
          "addMapping": "Bung in map"
        },
        "empty": {
          "noMatchesTitle": "No matchin' snitches",
          "noMatches": "Swap da sniff or sifts, or add a snitch fer dis source.",
          "noUnmanaged": "No stray stirrin' notes match da sifts.",
          "noMappings": "No outside event maps match da sifts."
        }
      },
      "help": {
        "panelDescription": "Run snitch names, source hook-ups, alarm joinin', an' checks across RF, MQTT, Home Assistant, an' own integrations.",
        "openAria": "Open Snitches help",
        "links": {
          "rf": "How RF snitch ownin' works",
          "mqtt": "How MQTT snitch hook-ups work",
          "ha": "How Home Assistant entity snitches work",
          "custom": "How own snitches work",
          "unmanaged": "Eyeball stray stirrin' sources",
          "externalEvents": "How outside event tidyin' works"
        }
      },
      "managed": "Looked-after snitches",
      "unmanaged": "Stray snitches",
      "integratedRfBridge": "Built-in RF Bridge snitches",
      "externalRfBridge": "Outside RF Bridge compat snitches",
      "external": "Outside snitches",
      "custom": "Own snitches",
      "externalEventNormalization": "Outside Event Tidyin'",
      "addSensor": "Bung in snitch",
      "promoteToManaged": "Make it looked-after",
      "resetStats": "Reset tallies",
      "clearHistory": "Wipe Old Scraps",
      "inject": "Shove In",
      "reportStatistics": "Report tallies",
      "noCustomSensors": "No own snitches yet - bung one in below, or dey turn up here when made looked-after.",
      "unmanagedDescription": "{{count}} got stirrin' Old Scraps but no looked-after note",
      "unmanagedHelp": "got stirrin' Old Scraps but no looked-after note",
      "unmanagedBadge": "Not looked after",
      "lastSeen": "Last seen",
      "sections": {
        "integratedRfBridge": "Built-in RF Bridge Snitches",
        "integratedRfBridgeDesc": "Snitches owned by da built-in RF Bridge pairin' an' haul-in flow.",
        "mqtt": "MQTT Snitches",
        "mqttDesc": "Snitches driven by MQTT generic sensor_event payloads or each snitch's MQTT state-topic hook-up.",
        "haEntity": "HA Entity Snitches",
        "haEntityDesc": "Home Assistant binary_sensor entities hooked up as alarm inputs.",
        "custom": "Own Snitches",
        "customDesc": "By-hand, stand-in, test, or outside snitches wiv no source boss o' dere own.",
        "unmanaged": "Stray Snitches",
        "unmanagedDesc": "Snitches wiv stirrin' Old Scraps but no looked-after note.",
        "externalNormalization": "Outside Event Tidyin'",
        "externalNormalizationDesc": "Map own Home Assistant event kinds into da alarm pipe by sayin' which fields mean snitch ID, name, type, state, an' event."
      },
      "empty": {
        "noRfBridgeSensors": "No built-in RF Bridge snitches. Pair or haul in snitches from da RF Bridge tab.",
        "noMqttSensors": "No MQTT snitches yet.",
        "noHaEntitySensors": "No HA entity snitches. Bung one in from Gubbinz -> Alarm Inputs.",
        "noCustomSensors": "No own snitches yet."
      },
      "warnings": {
        "rfBridgeDisabled": "Built-in RF Bridge is shut off. Old RF snitches stay fer Old Scraps, turf, an' knobs, but live RF listenin' is shut off.",
        "mqttDisabled": "MQTT Bridge is shut off. Old MQTT snitches stay stored but will not get MQTT updates."
      },
      "details": {
        "genericMqttSensorEvent": "Plain MQTT sensor_event source",
        "entity": "Entity",
        "format": "Format",
        "rfBridgeBinding": "RF Bridge hook-up",
        "sourceHint": "Source"
      },
      "origins": {
        "integratedRfBridge": "RF Bridge built-in",
        "externalRfBridge": "RF Bridge outside compat",
        "external": "Outside"
      },
      "fields": {
        "sensorId": "Snitch ID",
        "sensorType": "Snitch kind",
        "sensorIdHelp": "Small letters, digits, underscores only",
        "sensorName": "Snitch name",
        "displayName": "Shown name",
        "stateOverride": "State override (if ya like)",
        "stateOverrideHelp": "like \"open\" - leave blank to spot by itself",
        "alarmStateOverride": "Alarm state override (if ya like)",
        "alarmStateOverrideHelp": "Leave blank to use da alarm state now",
        "removeFromZones": "Chuck off turf",
        "removeFromZonesHelp": "Chuck dis snitch off any set alarm turf.",
        "removeFromHeatmap": "Chuck off heatmap",
        "removeFromHeatmapHelp": "Hide dis snitch from Heatmap but keep plain goin's-on Old Scraps.",
        "clearHistoryHelp": "Krump dis snitch's goin's-on Old Scraps an' heatmap numbers fer good.",
        "eventType": "Event kind",
        "maps": "Maps",
        "label": "Tag",
        "haEventType": "HA Event type",
        "mqttPerSensorTopic": "Own state topic per snitch",
        "mqttGenericSensorEvent": "Plain MQTT sensor_event topic",
        "mqttGenericSensorEventHelp": "Dis snitch listens on da shared MQTT sensor_event topic. Da payload gotta carry dis snitch ID.",
        "activeOpenPayloads": "Live/open payloads",
        "inactiveClosedPayloads": "Snoozin'/shut payloads",
        "binarySensorEntityHelp": "Only binary_sensor entities work as alarm inputs in dis version."
      },
      "bindings": {
        "entityBindings": "Entity hook-ups",
        "noBindings": "No hook-ups - snitch only gets RF goin's-on",
        "addBinding": "Bung in hook-up",
        "editBinding": "Tinker hook-up",
        "addEntityBinding": "Bung in entity hook-up",
        "entityBinding": "Entity hook-up",
        "mqttStateTopic": "MQTT state topic",
        "rfBridgeEvent": "RF Bridge event",
        "manualOnly": "By hand only",
        "enableBinding": "Switch hook-up on",
        "entityId": "Entity ID",
        "activeStates": "Live states (comma-split)",
        "activeStatesHelp": "Usual: \"on\"",
        "mqttHelp": "MQTT hook-ups turn old MQTT gubbin messages into Home Alarm snitch events.",
        "topic": "Topic",
        "topicHelp": "Wildcards ain't supported in v1.1.",
        "payloadFormatText": "Text payload",
        "payloadFormatJson": "JSON payload",
        "qos": "QoS",
        "ignoreRetained": "Ignore kept messages",
        "ignoreRetainedHelp": "Boss pick. Kept MQTT messages usually shouldn't trigger alarms.",
        "retainedCanTriggerAlarm": "Kept messages can trigger alarm",
        "retainedCanTriggerAlarmHelp": "Only switch on if ya get da risk o' replayed kept states.",
        "openPayloads": "Open payloads",
        "closedPayloads": "Shut payloads",
        "activePayloads": "Live payloads",
        "inactivePayloads": "Snoozin' payloads",
        "wetPayloads": "Wet payloads",
        "dryPayloads": "Dry payloads",
        "detectedPayloads": "Spotted payloads",
        "clearPayloads": "Clear payloads",
        "jsonSensorIdPath": "JSON snitch ID path",
        "jsonSensorIdPathHelp": "Dot path used fer shared topics, like payload.id",
        "burstAndHealth": "Repeats an' watchin'",
        "retriggerSeconds": "Repeat window (seconds)",
        "retriggerSecondsHelp": "Repeats o' da same live message in dis window count as one event. Handy fer RF snitches dat send dere code a few times.",
        "autoClearSeconds": "Clear after (seconds)",
        "autoClearSecondsHelp": "Fer snitches dat only report when set off: go back to clear after dis time. Ignored when da snitch sends its own clear value.",
        "supervisionHours": "Report missin' after (hours)",
        "supervisionHoursHelp": "Mark da snitch quiet an' shout when nuffin' turns up fer dis long. 0 or empty shuts it off.",
        "presetHealth": "Also set up by da guided setup: {{fields}}.",
        "jsonStatePath": "JSON state path",
        "jsonStatePathHelp": "Needed in JSON mode, like state or payload.state",
        "jsonEventPath": "JSON event path",
        "jsonEventPathHelp": "Extra. Overrides da guessed event when dere.",
        "jsonNamePath": "JSON name path",
        "jsonNamePathHelp": "Extra shown-name override, fer Old Scraps/loggin' only.",
        "matchSensorId": "Match snitch ID",
        "matchSensorIdHelp": "Boss pick fer shared JSON topics so one topic can feed lots o' looked-after snitches.",
        "retainedWarning": "Don't let kept messages trigger alarms unless ya really want old kept state chucked back into da alarm pipe.",
        "normalization": "Payload tidyin'",
        "trimWhitespace": "Trim spaces at da ends",
        "trimWhitespaceHelp": "Chucks spaces, tabs, an' line ends before matchin'.",
        "normalizeLineEndings": "Even out line endin's",
        "normalizeLineEndingsHelp": "Treats Windows an' Unix line ends da same.",
        "caseSensitive": "Big an' small letters matter",
        "caseSensitiveHelp": "When on, ON an' on are diff'rent payloads.",
        "stripSurroundingQuotes": "Strip matchin' quotes round it",
        "stripSurroundingQuotesHelp": "Big-brain compat knob fer gubbinz dat stick real quote marks in.",
        "unknownPayloadPolicy": "Mystery payload ways",
        "rejectKeepState": "Turn it away an' keep da snitch's state",
        "removeKeepsSensor": "Chuckin' a hook-up keeps da looked-after snitch an' saves its ID. Use Delete sensor to krump da snitch an' free its ID.",
        "kinds": {
          "ha_entity_state": "Entity hook-up",
          "rf_bridge_event": "RF Bridge event",
          "manual": "By hand only",
          "mqtt_state": "MQTT state topic",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "validation": {
          "entityIdRequired": "Entity ID needed",
          "topicRequired": "Topic needed",
          "wildcardsNotSupported": "MQTT wildcards ain't supported here yet",
          "invalidQos": "QoS gotta be 0, 1, or 2",
          "payloadMappingRequired": "Add at least one payload map fer text mode",
          "jsonStatePathRequired": "JSON state path needed",
          "payloadMappingOverlap": "Same tidied value can't mean both live an' snoozin': {{values}}",
          "invalidNumber": "Punch in a whole number from 0 to {{max}}."
        },
        "entityMissing": "Home Assistant got no entity called {{entity}}. Check yer spellin'. Till it's there, dis snitch guards nuffin'."
      },
      "mqttHealth": {
        "inputOff": "MQTT snitch input is off. MQTT snitches get ignored till it's on.",
        "turnOn": "Switch on",
        "importZigbee2mqtt": "Haul in from Zigbee2MQTT",
        "online": "Online",
        "offline": "Offline",
        "silent": "Quiet",
        "battery": "Battery {{value}}%",
        "batteryLow": "Low battery {{value}}%",
        "tamper": "Tamper",
        "state": "State: {{value}}",
        "title": "MQTT gubbin",
        "lastMessage": "Last message",
        "connection": "Link",
        "unknown": "Dunno",
        "notReported": "Gubbin don't say",
        "batteryLabel": "Battery",
        "signal": "Signal",
        "subscribed": "Listenin' to topic",
        "recent": "Latest messages",
        "noRecent": "No latest messages. Hit Listen, den set off da snitch.",
        "listen": "Listen fer da next message",
        "refresh": "Freshen",
        "listening": "Listenin' fer 2 minutes. Set off da snitch now.",
        "listenFailed": "Couldn't start listenin'."
      },
      "dialogs": {
        "injectEvent": "Shove in event",
        "injectHelp": "Shoves a snitch event into da alarm pipe by hand, like da snitch got set off.",
        "resetStatsHelp": "Dis zeroes da numbers fer {{name}}. Goin's-on Old Scraps stay whole an' readable.",
        "clearHistoryWarning": "Dis krumps all stirrin' log notes fer dis snitch across all dates, fer good. It can't be undone. Tallies go to zero too.",
        "clearHistoryCannotUndo": "Dis krumps all stirrin' log notes fer dis snitch across all dates, fer good. It can't be undone.",
        "typeSensorNameToConfirm": "Type da snitch name to confirm",
        "deleteSensor": "Krump snitch",
        "deleteWarning": "Krumps da looked-after note fer {{name}}. Stirrin' Old Scraps stay unless ya clearly wipe 'em below."
      },
      "delete": {
        "title": "Krump snitch",
        "description": "Krump {{name}} ({{id}}) an' all its live hook-ups fer good.",
        "dependencies": "Live setup dat feels it",
        "bindingsRemoved": "{{count}} hook-up(s) get chucked.",
        "membershipsRemoved": "{{count}} turf or plan joinin'(s) get chucked.",
        "rulesDisabled": "{{count}} Snitch Yell or recipe rule(s) get shut off.",
        "historyPreserved": "Old stirrin' an' numbers stay readable.",
        "releaseId": "Snitch ID {{id}} goes free to use again right away.",
        "confirm": "Krump snitch",
        "success": "{{name}} krumped. ID {{id}} is free now.",
        "failed": "Da snitch couldn't be krumped.",
        "instanceMismatch": "Dis snitch changed after da box opened. Refresh before ya krump it.",
        "idNowAvailable": "ID {{id}} is free now."
      },
      "actions": {
        "injecting": "Shovin' in...",
        "injectAccepted": "Snitch goin'-on taken in.",
        "clearAllHistory": "Wipe all Old Scraps",
        "addMqttSensor": "Bung in MQTT Snitch",
        "addCustomSensor": "Bung in Own Snitch",
        "addHaEntitySensor": "Bung in HA Entity Snitch",
        "addFromDevices": "Bung in from Gubbinz",
        "openRfBridge": "Open RF Bridge",
        "promoteToMqtt": "Make it MQTT",
        "promoteToCustom": "Make it Own",
        "promoteToHaEntity": "Make it HA Entity",
        "configureMqttBinding": "Set up MQTT hook-up",
        "configureEntityBinding": "Set up entity hook-up"
      },
      "validation": {
        "sensorIdRequired": "Snitch ID needed",
        "sensorIdFormat": "ID gotta be small letters, digits, or underscores",
        "sensorNameRequired": "Snitch name needed",
        "sensorIdExists": "A snitch wiv dat ID's already dere",
        "binarySensorRequired": "Use a binary_sensor entity fer alarm inputs",
        "injectFailed": "Shove didn't work",
        "nameDoesNotMatch": "Name don't match - type da snitch name spot on to confirm",
        "nameDoesNotMatchClearHistory": "Name don't match - type da snitch name spot on to wipe Old Scraps",
        "labelRequired": "Tag needed",
        "eventTypeRequired": "Event kind needed",
        "sensorIdMappingRequired": "sensor_id field map needed - da system gotta know which snitch"
      },
      "externalEventHelp": "Map own HA event kinds into da alarm pipe by sayin' which fields mean sensor_id, name, type, an' state. Unmapped fields use safe backups.",
      "noExternalEventSources": "No outside event sources set up.",
      "externalSources": {
        "notes": {
          "sensorId": "Says which sensor it is",
          "sensorName": "Blank uses da sensor ID",
          "state": "Like motion or open; can be blank",
          "time": "Blank uses da time right now",
          "unused": "Kept wiv da event but da alarm don't use it"
        },
        "add": "Bung in outside event source",
        "edit": "Tinker outside event source"
      },
      "badges": {
        "haEntityExposed": "HA entity shown",
        "internalOnly": "Inside only"
      }
    },
    "sensorAlerts": {
      "title": "Snitch Yells",
      "cameraChannels": "Spottin' lines fer dis yell",
      "rules": "Rules",
      "addRule": "Bung in rule",
      "enable": "Switch on Snitch Yells",
      "enableDescription": "Send shouts when single snitches trigger outside an alarm",
      "noRules": "No rules set up. Bung one in to get yells from single snitches.",
      "addRuleDialog": "Bung in Snitch Yell Rule",
      "editRuleDialog": "Tinker Snitch Yell Rule",
      "deleteRule": "Krump rule",
      "monitoring": {
        "title": "Home Assistant binary sensor yells",
        "description": "Home Assistant binary sensor yells tell ya when picked snitches spot stirrin', even while da alarm's disarmed. Dey don't trigger da alarm or change its state.",
        "notAlarm": "Home Assistant binary sensor yells don't care if da alarm's on guard. Dey send shouts an' events, but don't trigger da alarm."
      },
      "tabs": {
        "rules": "Rules",
        "active": "Latest yells",
        "settings": "Knobs"
      },
      "actions": {
        "addRule": "Bung in yell rule",
        "addMonitoringAlert": "Bung in Home Assistant binary sensor yell",
        "addRuleShort": "Bung in Rule",
        "test": "Test",
        "edit": "Tinker",
        "delete": "Krump",
        "acknowledge": "Heard Ya",
        "mute": "Hush 1 hour",
        "muteUntilCleared": "Hush till cleared",
        "save": "Nail It Down",
        "cancel": "Nah",
        "createAlert": "Make yell",
        "selectSensors": "Pick snitches",
        "selectZones": "Pick turf",
        "selectTargets": "Pick targets",
        "advancedSettings": "Big-brain knobs",
        "saveSelection": "Save pickin'",
        "saveTargets": "Save targets",
        "saveAdvanced": "Save big-brain knobs",
        "addSensorAlert": "Bung in yell rule",
        "refreshHelp": "Reload Snitch Yell rules an' latest yell status"
      },
      "dialog": {
        "addTitle": "Bung in Snitch Yell",
        "editTitle": "Tinker Snitch Yell",
        "subtitle": "Send a shout when picked snitches or turf wake up. Dis will not trigger da alarm.",
        "selectSensorsTitle": "Pick Snitches",
        "selectTargetsTitle": "Pick Shout Targets",
        "advancedTitle": "Big-brain Knobs",
        "selectMonitoringSensorsTitle": "Pick watch snitches"
      },
      "alertTypes": {
        "default": {
          "title": "Usual - any snitch stirrin'",
          "description": "Shout when picked snitches change or wake up."
        },
        "activity": {
          "title": "Stirrin' spotted",
          "description": "Fer motion, someone-inside, shakin', someone-about, an' racket snitches."
        },
        "opened": {
          "title": "Door/winda opened",
          "description": "Fer doors, windas, gates, cart shed doors, an' mailbox snitches."
        },
        "leftOpen": {
          "title": "Left open",
          "description": "Shout if a door, winda, gate, or cart shed door stays open too long."
        },
        "safety": {
          "title": "Danger spotted",
          "description": "Fer water leak, smoke, CO, gas, heat, an' safety snitches."
        },
        "deviceHealth": {
          "title": "Gubbin needs a look",
          "description": "Fer low battery, tamper, trouble, not-about, or stale snitches."
        },
        "unavailable": {
          "title": "Snitch ain't about",
          "description": "Shout if picked snitches stay gone."
        },
        "silent": {
          "title": "Snitch quiet too long",
          "description": "Shout if picked snitches ain't reported fer too long."
        },
        "custom": {
          "title": "Own binary yell",
          "description": "Pick da trigger ways by hand."
        }
      },
      "steps": {
        "template": "Pick a mould"
      },
      "fields": {
        "ruleName": "Rule name",
        "sensors": "Da Snitches",
        "targets": "Targets",
        "zones": "Our Turf",
        "eventTypes": "Event kinds",
        "onlySpecificModes": "Only in picked plans",
        "notifyGroups": "Shout mobs",
        "notifySpecificDevices": "Shout picked gubbinz",
        "cooldown": "Cool-off",
        "cooldownSeconds": "Cool-off (seconds)",
        "ruleEnabled": "Rule switched on",
        "sensor": "Snitch",
        "trigger": "Trigger",
        "duration": "Length (seconds)",
        "noActivityDuration": "No-stirrin' time (seconds)",
        "notificationGroups": "Shout mobs",
        "repeat": "Repeat shouts",
        "repeatInterval": "Repeat gap",
        "notifyOnClear": "Shout when cleared",
        "title": "Yell name",
        "message": "Own words",
        "messagePreview": "Message peek",
        "fireEvents": "Fire Home Assistant events",
        "defaultGroup": "Usual shout mob",
        "showAcknowledged": "Show heard yells",
        "severity": "Nastiness",
        "category": "Kind",
        "alertType": "Yell kind",
        "searchSensors": "Sniff out snitches...",
        "notify": "Shout",
        "summary": "Tally",
        "advancedOptions": "More picks",
        "notifyWhen": "Shout when",
        "waitBeforeNotifying": "Wait before shoutin'",
        "activeStates": "Live states",
        "clearStates": "Clear states",
        "alarmStateCondition": "Only when alarm is",
        "groups": "Mobs",
        "mobileDevices": "Phones an' gubbinz",
        "customEventTargets": "Own event targets",
        "sendTo": "Send to",
        "off": "Off",
        "source": "Source",
        "schedule": "Schedule",
        "searchZones": "Sniff out turf",
        "devices": "Gubbinz",
        "modeFilter": "Plan sift",
        "searchMonitoringSensors": "Sniff out watch snitches",
        "unknownBinaryClass": "Mystery binary kind"
      },
      "types": {
        "specificSensors": "Picked snitches",
        "zone": "Turf"
      },
      "eventTypes": {
        "any": "Any event",
        "motion": "Motion",
        "contact": "Contact (open/shut)",
        "signal": "Signal lost",
        "vibration": "Shakin'",
        "smoke": "Smoke",
        "co": "CO",
        "water": "Water",
        "activity": "Goin's-on"
      },
      "categories": {
        "activity": "Goin's-on",
        "safety": "Safety",
        "maintenance": "Upkeep",
        "perimeter": "Edges",
        "deviceHealth": "Gubbin health",
        "custom": "Own"
      },
      "severity": {
        "info": "Da Gossip",
        "warning": "Watch It",
        "critical": "Real Bad",
        "emergency": "Emergency"
      },
      "templates": {
        "activityDetected": {
          "title": "Stirrin' spotted",
          "description": "Fer motion, someone-inside, shakin', racket, or someone-about stirrin'."
        },
        "opened": {
          "title": "Door/winda opened",
          "description": "Fer doors, windas, openin's, an' cart shed doors."
        },
        "leftOpen": {
          "title": "Left open",
          "description": "Shout if a door, winda, or openin' stays live fer a bit."
        },
        "waterLeak": {
          "title": "Water leak",
          "description": "Real Bad yell fer leak or damp snitches."
        },
        "smokeFire": {
          "title": "Smoke / fire",
          "description": "Emergency yell fer smoke or heat snitches."
        },
        "coGas": {
          "title": "CO / gas",
          "description": "Emergency yell fer carbon monoxide or gas snitches."
        },
        "tamperDetected": {
          "title": "Tamper spotted",
          "description": "Real Bad yell fer tamper or trouble snitches."
        },
        "batteryLow": {
          "title": "Battery low",
          "description": "Upkeep yell fer battery or trouble snitches."
        },
        "sensorUnavailable": {
          "title": "Snitch ain't about",
          "description": "Warn if a Home Assistant binary sensor stays gone."
        },
        "sensorSilent": {
          "title": "Snitch quiet too long",
          "description": "Warn if a looked-after snitch or binary sensor ain't reported fer too long."
        },
        "customBinary": {
          "title": "Own Home Assistant binary sensor yell",
          "description": "Make yer own yell fer looked-after snitches or binary_sensor entities."
        }
      },
      "triggers": {
        "becomesActive": "Snitch wakes up",
        "staysActive": "Snitch stays awake a while",
        "becomesInactive": "Snitch dozes off",
        "anyChange": "Snitch changes state",
        "unavailableFor": "Snitch ain't about",
        "noActivityFor": "Snitch ain't reported fer a while"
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
        "custom": "Own"
      },
      "summary": {
        "selectedSensor": "Picked snitch",
        "selectedSensors": "Picked snitches",
        "noSensorsSelected": "0 picked",
        "noTargetsSelected": "No targets picked",
        "oneSensor": "1 snitch",
        "sensorCount": "{{count}} snitches",
        "targetCount": "{{count}} targets",
        "zoneCount": "{{count}} turf",
        "default": "{{sensor}} will shout at {{targets}} when stirrin' gets spotted.",
        "activity": "{{sensor}} will shout at {{targets}} when stirrin' gets spotted.",
        "opened": "{{sensor}} will shout at {{targets}} when it opens.",
        "leftOpen": "{{sensor}} will shout at {{targets}} if it stays open fer {{duration}}.",
        "safety": "{{sensor}} will shout at {{targets}} when danger gets spotted.",
        "deviceHealth": "{{sensor}} will shout at {{targets}} when da gubbin needs a look.",
        "unavailable": "{{sensor}} will shout at {{targets}} if it stays gone.",
        "silent": "{{sensor}} will shout at {{targets}} if it ain't reported fer {{duration}}.",
        "custom": "{{sensor}} will shout at {{targets}} wiv da picked trigger.",
        "binarySensorWithSeverity": "{{sensors}} binary sensor(s) -> {{targets}} target(s) · {{severity}}",
        "managedSensorWithSeverity": "{{sensors}} looked-after snitch(es) -> {{targets}} target(s) · {{severity}}",
        "zoneWithSeverity": "{{sensors}} turf lot(s) -> {{targets}} target(s) · {{severity}}",
        "sensorCount_one": "{{count}} snitch",
        "targetCount_one": "{{count}} target",
        "zoneCount_one": "{{count}} turf"
      },
      "conditions": {
        "always": "Always",
        "disarmedOnly": "Only when disarmed",
        "armedOnly": "Only when on guard",
        "selectedStates": "Picked alarm states"
      },
      "discovery": {
        "recommended": "Boss-picked Home Assistant snitches",
        "rubiseManaged": "RUBISE looked-after snitches",
        "sourceManaged": "RF Bridge / MQTT snitches",
        "otherBinary": "Uvver Home Assistant binary sensors",
        "usesDevicesDiscovery": "Snitch findin' reuses da Gubbinz page's data.",
        "custom": "Own",
        "recommendedManaged": "Boss-picked looked-after snitches",
        "recommendedBinary": "Boss-picked binary sensors",
        "securityBinary": "Guard binary sensors",
        "deviceHealthBinary": "Gubbin health binary sensors",
        "rfBridge": "RF Bridge Gubbinz",
        "mqtt": "MQTT",
        "haEntity": "HA entity"
      },
      "help": {
        "numericThresholds": "Fer temperature, damp air, CO2, or uvver number limits, make a Home Assistant threshold or template binary_sensor first, den add it here.",
        "binaryOnly": "Home Assistant entity targets stick to binary_sensor fer now, but Home Assistant binary sensor yells can watch looked-after RUBISE snitches straight too.",
        "canAlsoTriggerAlarm": "Dis just adds shouts. If a looked-after snitch also sits on turf, it can still trigger da alarm when on guard.",
        "numericSensorsUnsupported": "Number sensors ain't supported fer Home Assistant binary sensor yells yet.",
        "safetyBinarySensor": "Safety snitches oughta use Real Bad or emergency nastiness.",
        "severityBehavior": "Nastiness runs da shout ways used by da picked targets.",
        "notificationOnly": "Snitch Yells only send shouts an' events. Dey do not trigger da alarm.",
        "rulesIntro": "Snitch Yells shout picked targets when snitches or turf wake. Dey work even when da alarm's disarmed an' never trigger da alarm.",
        "recentAlerts": "Latest Snitch Yells turn up here. Ya don't add yells by hand from dis tab."
      },
      "settings": {
        "description": "Dese usuals go fer new Snitch Yell rules wiv no targets, nastiness, or cool-off o' dere own. Schedules use Home Assistant time. Dey don't touch da main alarm.",
        "defaultGroupHelp": "Used when a new Snitch Yell rule picks no shout target o' its own.",
        "defaultSeverity": "Usual nastiness",
        "defaultSeverityHelp": "Used by new or blank Snitch Yell rules. Nastiness runs how da old shout engine delivers da yell.",
        "defaultCooldown": "Usual cool-off",
        "defaultCooldownHelp": "How long da same rule an' snitch wait before shoutin' again.",
        "scheduleTimezoneHelp": "Used fer timed Snitch Yell windows, even overnight like 22:00 to 06:00.",
        "fireEventsHelp": "Also fire da rubise_home_alarm_sensor_alert event when a Snitch Yell goes. Fer Home Assistant auto-doin's an' loggin' only; it does not trigger da alarm. Alarm Reactions hooked to a rule run either way."
      },
      "recent": {
        "clear": "Wipe latest yells",
        "clearConfirmTitle": "Wipe latest yells?",
        "clearConfirmBody": "Wipe da Latest yells feed? Dis only clears da Snitch Yells feed. It does not krump alarm Old Scraps or yell rules.",
        "clearSuccess": "Latest yells wiped.",
        "retentionTitle": "Latest yells feed",
        "retentionDescription": "Latest yells is a light feed o' Snitch Yells goin' off. Helps ya check which rule fired.",
        "retentionDays": "Keep latest yells fer",
        "retentionDaysHelp": "Days to keep Snitch Yell feed notes. Allowed range: 1 to 365.",
        "maxEntries": "Most latest yells",
        "maxEntriesHelp": "Most Snitch Yell feed notes to keep. Allowed range: 10 to 1000.",
        "notAlarmHistory": "Dis feed ain't da alarm Old Scraps or da audit log.",
        "invalidSettings": "Punch in latest-yell keepin' numbers inside da allowed range.",
        "timeToday": "Today, {{time}}",
        "timeYesterday": "Yesterday, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "sourceTypes": {
        "sensorRule": "Snitch rule",
        "zoneRule": "Turf rule",
        "binaryRule": "Binary sensor rule",
        "managedSensors": "Looked-after snitches",
        "zones": "Our Turf",
        "homeAssistantBinarySensors": "Home Assistant binary sensors"
      },
      "badges": {
        "info": "Da Gossip",
        "warning": "Watch It",
        "critical": "Real Bad",
        "emergency": "Emergency"
      },
      "sourceDescriptions": {
        "managed": "RUBISE snitches run by da alarm. Best fer doors, motion, RF Bridge, an' uvver set-up alarm snitches.",
        "zone": "Watch every looked-after snitch on picked turf. Snitches added to da turf later get counted too.",
        "binary": "Danger or someone-about snitches from Home Assistant, like smoke, gas, leak, door, motion, shakin', or someone-inside ones."
      },
      "selection": {
        "managedHelp": "Pick one or more RUBISE looked-after snitches to watch.",
        "zoneHelp": "Pick one or more turf. Da rule watches snitches on dat turf now.",
        "zonesHelp": "Pick one or more turf. Da rule watches snitches on dat turf now.",
        "binaryHelp": "Pick one or more Home Assistant binary sensors to watch.",
        "missingSaved": "Saved snitches needin' a lookin' at",
        "missingSavedHelp": "Dis saved snitch ain't in da list now. Untick it to chuck da pointer."
      },
      "schedule": {
        "always": "Always awake",
        "scheduled": "Timed",
        "disabled": "Shut off",
        "from": "Awake from",
        "to": "Awake till",
        "timezone": "Schedule time",
        "scheduledRange": "Timed {{start}}-{{end}}",
        "overnightHelp": "Overnight ranges work. Like 22:00 to 06:00 starts on da picked day an' runs into next mornin'."
      },
      "scheduleDescriptions": {
        "always": "Dis rule can shout any time.",
        "scheduled": "Dis rule only shouts in picked time windows.",
        "disabled": "Da rule's saved but will not shout till switched back on."
      },
      "zonePicker": {
        "title": "Pick turf",
        "subtitle": "Turf rules take in whatever snitches sit on each picked turf now.",
        "sensorCount": "{{count}} snitches",
        "emptyWarning": "Dis turf got no snitches.",
        "emptyBadge": "Empty turf",
        "sensorCount_one": "{{count}} snitch"
      },
      "preview": {
        "willNotify": "Will shout:"
      },
      "empty": {
        "noSensors": "No snitches found",
        "noRulesTitle": "No Snitch Yell rules yet",
        "noRulesBody": "Make yells fer motion, doors, leaks, smoke, battery, tamper, or gone snitches. Snitch Yells shout even while da alarm's disarmed.",
        "noRules": "No Home Assistant binary sensor yell rules set up. Bung one in to get shouts from picked snitches even while da alarm's disarmed.",
        "noActiveAlerts": "No latest Snitch Yells.",
        "noRecentAlertsTitle": "No latest Snitch Yells.",
        "noRecentAlertsBody": "When a Snitch Yell rule fires, it turns up here wiv da rule, snitch, nastiness, target, an' time."
      },
      "status": {
        "active": "awake",
        "critical": "real bad",
        "acknowledged": "heard"
      },
      "validation": {
        "ruleNameRequired": "Rule name needed",
        "selectSensor": "Pick at least one snitch",
        "selectZone": "Pick at least one turf",
        "selectEventType": "Pick at least one event kind",
        "selectTarget": "Pick at least one shout target",
        "invalidSchedule": "Fix da schedule time range.",
        "invalidCooldown": "Punch in a cool-off from 0 to 86400 seconds."
      },
      "errors": {
        "invalid_source": "Pick what dis rule watches.",
        "notification_target_required": "Pick a shout target.",
        "unknown_notification_groups": "One o' da picked shout mobs ain't dere no more.",
        "unknown_notification_devices": "One o' da picked shout gubbinz ain't dere no more.",
        "invalid_severity": "Pick a proper nastiness.",
        "invalid_sensor_alert_severity": "Pick a proper usual nastiness.",
        "invalid_schedule_mode": "Pick a proper schedule mode.",
        "invalid_schedule_window": "Fix da schedule time range.",
        "scheduled_windows_required": "Add a schedule window or pick Always awake.",
        "invalid_schedule_time": "Use proper HH:MM schedule times.",
        "invalid_schedule_day": "Pick proper schedule days.",
        "invalid_cooldown": "Punch in a cool-off from 0 to 86400 seconds.",
        "zones_required": "Pick at least one turf.",
        "sensors_required": "Pick at least one snitch.",
        "entities_required": "Pick at least one Home Assistant binary sensor.",
        "only_binary_sensor_supported": "Only Home Assistant binary_sensor entities go here.",
        "unknown_managed_sensors": "One o' da picked looked-after snitches ain't dere no more.",
        "rule_not_found": "Dis Snitch Yell rule wasn't found.",
        "duplicate_rule_id": "A Snitch Yell rule wiv dat ID's already dere.",
        "no_enabled_notification_targets": "No picked shout target is switched on an' ready.",
        "notification_delivery_failed": "Da test couldn't get to no picked shout target.",
        "unknown_notification_users": "One o' da picked folks ain't dere no more."
      },
      "description": "Send shouts from picked snitches even while da alarm's disarmed.",
      "saved": "Snitch yell saved.",
      "alertSent": "Test yell sent.",
      "alertSentCount": "Test yell taken by {{count}} target(s).",
      "testPartial": "Test yell taken by {{accepted}} target(s); {{failed}} target(s) failed.",
      "testOutcomeUnknown": "Da shout ran out o' time after sendin', but might still have got dere.",
      "testNotSent": "Test not sent. Dis rule can't deliver yells right now. Check da rule an' Snitch Yells are on.",
      "testWouldNotFireNow": "Test sent. A real yell wouldn't fire right now cuz o' dis rule's schedule or plan sift.",
      "confirmDelete": "Krump dis snitch yell rule?",
      "sections": {
        "managed": "Looked-after snitches",
        "binary": "Home Assistant binary sensors"
      },
      "sources": {
        "managed": "Looked-after snitches",
        "managedShort": "Looked after",
        "binary": "Home Assistant binary sensors",
        "binaryShort": "HA binary",
        "zone": "Our Turf",
        "zoneShort": "Turf"
      },
      "cooldowns": {
        "none": "No cool-off"
      },
      "alertOnly": {
        "label": "Yell-only mode",
        "badge": "Yell-only",
        "help": "Move picked looked-after snitches to a non-triggerin' yell-only turf. Dey can send Snitch Yell shouts but will not trigger da main alarm from dat turf.",
        "secondaryHelp": "Use dis fer snitches ya want watched wivout makin' 'em alarm triggers.",
        "zoneName": "Yell-only snitches",
        "unassignWhenUnchecked": "When unticked, RUBISE can take da picked looked-after snitches off da yell-only turf an' leave 'em homeless.",
        "confirmTitle": "Move snitches to yell-only?",
        "confirmMessage": "Some picked snitches sit on alarm turf. Movin' 'em to yell-only chucks 'em off dat turf.",
        "confirmMove": "Move to yell-only"
      },
      "reactions": {
        "runs": "Runs: {{reactions}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Switched-on rules",
          "temporarily_suspended": "On hold fer now",
          "user_disabled": "Shut off by a user",
          "needs_attention": "Needs a lookin' at / hand fix"
        },
        "descriptions": {
          "enabled": "Dese rules are meant to run an' got no chucked-gubbin blocker.",
          "temporarily_suspended": "Dese rules is on, but can't yell nuffin' right now. Each one says wot it's waitin' fer.",
          "user_disabled": "Dese rules got shut off by a boss an' never switch on by demselves.",
          "needs_attention": "Rescue ain't safe or possible now. Check an' save a proper new target before switchin' da rule on."
        },
        "badges": {
          "suspended": "On hold",
          "needsAttention": "Needs a lookin' at"
        },
        "blockedBy": "Blocked by shout gubbin hook-up: {{devices}}",
        "unknownDevice": "chucked or shut-off target",
        "openDevices": "Open Gubbinz",
        "noPhone": "Nobody'd hear it. Switch on a phone in Gubbinz, or fix da rule an' pick who gets told."
      },
      "deviceRules": {
        "help": "Rules made by looked-after gubbinz, like an ESPHome alarm panel. Tinker 'em here or on da gubbin.",
        "status": "How it stands",
        "empty": "No gubbin rules yet. Looked-after gubbinz dat make dere own yell rules list 'em here."
      }
    },
    "devices": {
      "title": "Gubbinz",
      "intro": {
        "title": "Hook up gubbinz",
        "body": "Hook Home Assistant entities to RUBISE Home Alarm. Gubbinz helps ya find an' add entities; long-term lookin' after happens in Da Snitches, Cunnin' Plans, an' Da Shoutin'."
      },
      "tabs": {
        "alarmSensors": "Alarm Snitches",
        "alarmActions": "Alarm Doin's",
        "eventSources": "Event Sources",
        "notificationDevices": "Shout Gubbinz",
        "lifecycle": "Life tools"
      },
      "lifecycle": {
        "sosUse": "SOS trigger sources usin' dis sensor: {{count}}. Dey can't start SOS while it's gone, an' purgin' smashes 'em.",
        "recoveryUnavailable": "Saved settin's fer dis fing iz gone, so no restorin'. Pick “{{purge}}”, den “{{forget}}” under “{{suppressed}}”, an' add it again.",
        "title": "Life Centre",
        "description": "Run plain RUBISE resources in one spot. ESPHome Tinkerin' an' RF Bridge resources stay in dere own panels.",
        "viewsLabel": "Life views",
        "views": {
          "active": "Awake",
          "excluded": "Left out",
          "suppressed": "Hushed",
          "needs_attention": "Needs a lookin' at"
        },
        "types": {
          "alarm_sensor": "Alarm snitch",
          "action_target": "Alarm doin'",
          "event_source": "Event source",
          "notification_target": "Shout target",
          "credential_reader": "Key sniffer"
        },
        "actions": {
          "enable": "Switch On",
          "disable": "Shut Off",
          "exclude": "Leave Out",
          "restore": "Bring Back",
          "purge": "Krump Clean",
          "forget": "Forget"
        },
        "selected": "{{count}} picked",
        "selectResource": "Pick {{name}}",
        "empty": "No resources match dis life view.",
        "previewTitle": "Eyeball life changes",
        "previewDescription": "Eyeball {{action}} fer {{count}} resource(s). Da whole lot works or no change gets saved.",
        "confirm": {
          "enable": "Live use carries on. Unchanged hook-ups only carry on when every needed resource is awake an' on.",
          "disable": "Live use pauses, but saved hook-ups stay stuck on.",
          "exclude": "Da resource gets shut off, unhooked from live use, an' hushed from findin'. Safe ties stay fer a squabble-checked bring-back.",
          "restore": "Da resource comes back shut off. Rules leanin' on it stay on hold till ya hit Enable. Unchanged safe ties come back now; safety power still needs a hand okay.",
          "purge": "Setup an' rescue data get krumped fer good. A tiny marker stays so findin' can't remake da resource.",
          "forget": "Da hush marker gets krumped fer good. Findin' might offer dis resource again."
        },
        "providers": {
          "manual": "By hand",
          "home_assistant": "Home Assistant",
          "companion_app": "Companion app",
          "mobile_app": "Mobile app",
          "ha_entity": "Home Assistant entity",
          "mqtt": "MQTT",
          "home_assistant_tag": "Home Assistant tag",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge Gubbinz",
          "camera": "Camera"
        },
        "availability": {
          "unknown": "Status a mystery",
          "runtime": "Engine",
          "available": "Ready",
          "unavailable": "Ain't About"
        }
      },
      "mobileDevices": "Phones an' Gubbinz",
      "manualAddedDevices": "Gubbinz Added By Hand",
      "customEventTargets": "Own Event Targets",
      "alarmInputs": "Alarm Inputs - Binary Sensors",
      "alarmInputsTab": "Alarm Inputs",
      "actionTargets": {
        "title": "Alarm Doin's",
        "description": "Hook up lights, switches, buttons, scripts, scenes, sirens, an' uvver workable entities so Cunnin' Plans can react when da alarm changes state.",
        "sections": {
          "connected": "Hooked doin' gubbinz",
          "available": "Ready doin' gubbinz",
          "manual": "By-hand doin' gubbin"
        },
        "actions": {
          "addAsActionDevice": "Add as doin' gubbin",
          "useInRecipes": "Use in Cunnin' Plans",
          "addManualActionDevice": "Bung in by-hand doin' gubbin"
        }
      },
      "rfBridgeBinarySensors": "RF-Bridge Binary Sensors",
      "manualInput": "By-hand Input",
      "registeredTargets": "Signed-up Targets",
      "discoveredOutputEntities": "Found Output Entities",
      "eventEntities": "Event Entities",
      "managedDevices": "Looked-after gubbinz",
      "notes": {
        "mobileDevices": "Android an' iPhone targets get found from Home Assistant mobile_app notify services. Openin' Gubbinz or Da Shoutin' freshens dis list. Bein' about is just fer info.",
        "manualNotify": "Add notify services dat weren't found by demselves. Use da service name as HA shows it, like notify.mobile_app_phone or mobile_app_phone.",
        "customEventTargets": "Own event targets can be picked anywhere a phone target can, but delivery fires a Home Assistant event instead of a push shout.",
        "rfBridgeBinarySensors": "Dese snitches are run by da RF Bridge an' tracked by demselves. Use Bind as Input to add an entity hook-up fer live state changes.",
        "manualInput": "Add any HA entity as an alarm input - handy fer ones not found, pretend snitches, or own integrations.",
        "registeredTargets": "Dese targets are ready in Alarm Actions an' Schedules. Add own targets fer entities not found.",
        "discoveredOutputs": "Lights, switches an' uvver workable entities found by demselves.",
        "eventEntities": "Event entities fire on real doin's like button pokes an' doorbell rings. Dere state is always a timestamp; any change means summat happened. Add 'em as a Sensor Source below to route events into da alarm pipe."
      },
      "alarmSensors": {
        "title": "Alarm Snitches",
        "description": "Hook up Home Assistant binary sensors, like doors, windas, motion, smoke, an' leak snitches, so dey can trigger da alarm.",
        "recommendedDescription": "Boss-picked outside Home Assistant binary sensors are usually best to add as alarm snitches.",
        "rubiseEntitiesDescription": "Dese binary sensors are made by RUBISE Home Alarm so ya can see 'em in Home Assistant. Dey're usually hooked through dere source already an' don't need addin' back as alarm snitches.",
        "sourceManagedDescription": "Dese entities come from MQTT or RF Bridge sources RUBISE Home Alarm already runs through Da Snitches, MQTT War Drums, or RF Bridge tabs. Hid here by usual so ya don't get double hook-ups.",
        "otherDescription": "Uvver binary sensors might still work, but dere device class ain't a usual alarm snitch kind. Check da entity state before addin'.",
        "manualDescription": "Add any Home Assistant binary_sensor as an alarm input if it wasn't found. Use da entity ID just as Home Assistant shows it.",
        "sections": {
          "connected": "Hooked alarm snitches",
          "recommended": "Boss-picked Home Assistant snitches",
          "rubiseEntities": "RUBISE Home Alarm entities",
          "sourceManaged": "Source-run binary sensors",
          "mqttBinary": "MQTT binary sensors",
          "rfBridgeBinary": "RF Bridge binary sensors",
          "other": "Uvver binary sensors",
          "manual": "By-hand alarm snitch"
        },
        "empty": {
          "noConnected": "No hooked Home Assistant alarm snitches yet.",
          "noRecommended": "No boss-picked outside binary sensors found.",
          "noOther": "No uvver binary sensors found."
        },
        "actions": {
          "addAsAlarmSensor": "Add as alarm snitch",
          "manageInSensors": "Run in Da Snitches",
          "viewInSensors": "Peek in Da Snitches",
          "alreadyRepresented": "Already dere",
          "addManualAlarmSensor": "Bung in by-hand alarm snitch",
          "manageInMqttManager": "Run in MQTT War Drums",
          "manageInRfBridge": "Run in RF Bridge"
        },
        "typesHelp": "Wot do dese kinds mean?"
      },
      "eventSources": {
        "title": "Event Sources",
        "description": "Hook up Home Assistant event entities, like buttons, doorbells, remotes, or one-off doin's, so dere events turn into alarm snitch stirrin'.",
        "help": "Event sources don't act like normal open/shut snitches. Dey fire when summat happens, den wait fer da next.",
        "sections": {
          "connected": "Hooked event sources",
          "available": "Ready event sources",
          "manual": "By-hand event source"
        },
        "actions": {
          "addEventSource": "Bung in event source",
          "manageNormalization": "Run tidyin'",
          "addManualEventSource": "Bung in by-hand event source"
        },
        "typesLabel": "kinds",
        "lastLabel": "last"
      },
      "dialogs": {
        "notifyService": "Notify service",
        "notifyEntityHelp": "Pick or punch in a Home Assistant notify entity. Browser Push targets use HTML5 callbacks when ready.",
        "notifyServiceHelp": "Use da Home Assistant notify service name. Da notify. prefix is extra.",
        "payloadProfiles": {
          "basicMessage": "Plain message",
          "titleMessage": "Title + message",
          "mobileApp": "Mobile App compat",
          "customData": "Own data"
        },
        "targetExists": "Dis target's already dere. Savin' updates its name an' on state.",
        "displayNameOptional": "Shown name (if ya like)",
        "displayNameHelp": "Usual is a readable copy o' da service name",
        "displayNamePickerHelp": "Shown in shout target pickers",
        "enableTargetNow": "Switch on as shout target now",
        "eventType": "Event kind",
        "eventTypeHelp": "Da Home Assistant event kind to fire when dis target gets a shout",
        "outputModes": {
          "routedTarget": "Routed target",
          "notificationMirror": "Copy every matchin' shout"
        },
        "payloadPresets": {
          "compact": "Squished",
          "standard": "Standard",
          "full_safe": "Full safe",
          "custom_fields": "Own fields",
          "custom_payload": "Own payload"
        },
        "staticEventData": "Fixed event data JSON",
        "staticEventDataHelp": "Extra object mixed into da fired Home Assistant event. Like: {\"route\":\"security\"}",
        "bindHeading": "Hook — {{name}}",
        "addAlarmInput": "Bung in alarm input",
        "entityLabel": "Entity",
        "entityId": "Entity ID",
        "entityIdHelp": "Full Home Assistant entity ID to use as an alarm input trigger",
        "entityFound": "Found: {{name}} — state: {{state}}",
        "entityFoundName": "Found: {{name}}",
        "entityNotFound": "Not found in Home Assistant — still gets saved.",
        "createNewSensor": "Make new snitch",
        "linkExistingSensor": "Hook to old snitch",
        "sensorIdExtHelp": "Gotta end wiv _ext fer entity-tied snitches",
        "sensorIdPatternHelp": "Gotta match [a-z0-9_]+; endin' wiv _ext is a good idea",
        "selectSensor": "Pick snitch",
        "activeStates": "Live states (comma-split)",
        "activeStatesHelp": "Usual: on",
        "bind": "Hook",
        "addCustomTarget": "Bung in own target",
        "customTargetEntityHelp": "Da full Home Assistant entity ID o' da gubbin",
        "customTargetNameHelp": "Usual is da entity friendly name or entity ID",
        "addTarget": "Bung in target",
        "addCustomEvent": "Bung in own event",
        "customEventTypeHelp": "Da Home Assistant event kind words to fire",
        "customEventNameHelp": "Folk-readable tag shown in da Cunnin' Plans doin' picker",
        "customEventIntro": "Own events turn up in da Cunnin' Plans doin' builder an' fire on da Home Assistant event bus. Use 'em to set off yer own auto-doin's instead o' workin' gubbinz straight.",
        "addEvent": "Bung in event",
        "addSensorSource": "Add as snitch source",
        "label": "Tag",
        "eventTypesFilter": "Event kinds sift (extra — if none picked, all events trigger)",
        "customEventTypes": "Own kinds (comma-split, extra)",
        "targetSensor": "Target snitch",
        "missingEventType": "event kind missin'"
      },
      "errors": {
        "eventTypeFormat": "Event type only gets letters, numbers an' underscores",
        "alreadyRegistered": "Dis target already registered",
        "notifyEntityRequired": "Notify entity needed",
        "notifyServiceRequired": "Notify service needed",
        "eventTypeRequired": "Event kind needed",
        "entityIdRequired": "Entity ID needed",
        "sensorIdRequired": "Snitch ID needed",
        "sensorNameRequired": "Snitch name needed",
        "selectExistingSensor": "Pick an old snitch",
        "sensorNotFound": "Snitch not found",
        "sensorIdFormat": "Snitch ID gotta match [a-z0-9_]+",
        "sensorIdExists": "Snitch ID's already dere",
        "bindingFailed": "Snitch hook-up failed",
        "lifecycleFailed": "Shout gubbin life change failed"
      },
      "notificationDevices": {
        "title": "Shout Gubbinz",
        "description": "Run Companion App, HTML5 browser push, notify entity, old service, an' event-output targets.",
        "help": "Find shout targets from Home Assistant, den eyeball an' switch 'em on in RUBISE. By-hand services an' event outputs stay ready fer stuff dat can't be found.",
        "appLabel": "RUBISE App",
        "status": {
          "ready": "Ready",
          "setupRequired": "Setup needed",
          "needsAttention": "Needs a lookin' at"
        },
        "summary": {
          "user": "Mob member: {{user}}",
          "profile": "Profile: {{profile}}",
          "delivery": "Delivery: {{status}}",
          "secureActions": "Safe doin's: {{status}}"
        },
        "registrations": {
          "title": "App sign-ups",
          "description": "Run da RUBISE App installs dat hooked to dis Home Assistant. Sign-up power is apart from shout-target delivery.",
          "status": {
            "pending": "Waitin' on setup",
            "active": "Awake",
            "signed_out": "Signed out",
            "disabled": "Shut off",
            "revoked": "Yanked"
          },
          "select": "Pick {{name}}",
          "reportedName": "Reported gubbin name: {{name}}",
          "platformVersion": "{{platform}} · app {{version}}",
          "lastSeen": "Last seen: {{time}}",
          "stableId": "Sign-up ID: {{id}}",
          "assignedUser": "Given mob member: {{user}}",
          "effectiveRole": "Okayed job: {{role}}",
          "linkedTarget": "Shout target: {{target}}",
          "notLinked": "Not hooked",
          "revokedAt": "Yanked: {{time}}",
          "manageTarget": "Run target",
          "manageRegistration": "Run sign-up",
          "rename": "Rename",
          "enable": "Switch back on",
          "disable": "Shut Off",
          "revoke": "Yank",
          "selected": "{{count}} waitin' sign-ups picked",
          "revokeSelected": "Yank picked",
          "empty": "No RUBISE App sign-ups hooked yet.",
          "revokedTitle": "Big-brain · Sign-up Old Scraps",
          "revokedDescription": "Yanked notes hide from da main gubbin list an' get krumped by demselves after da set keepin' time.",
          "noRevoked": "No sign-ups yanked.",
          "historyPage": "Page {{page}} o' {{pages}}",
          "ready": "Ready",
          "setupRequired": "Setup needed",
          "signedOut": "Signed out",
          "offline": "Offline",
          "disabled": "Shut off",
          "needsAttention": "Needs a lookin' at",
          "takeoverPending": "A hook-back from a diff'rent Home Assistant user got checked by dis gubbin on {{time}}. No power got moved. Eyeball da account an' yank dis sign-up if ya didn't expect it.",
          "roleRequestPending": "Asked job: {{role}}. Alarm buttons are paused till dis ask gets sorted in gubbin setup.",
          "denyRoleRequest": "Refuse job ask",
          "approveWithoutNotifications": "Okay wivout shouts",
          "denyRoleConfirm": "Refuse da ask fer {{role}}? Da okayed job an' gubbin sign-up stay as dey are.",
          "approveTakeover": "Okay account change",
          "rejectTakeover": "Refuse ask",
          "approveTakeoverTitle": "Okay dis account change?",
          "rejectTakeoverTitle": "Refuse dis account change?",
          "approveTakeoverWarning": "Da old givin' an' every live gubbin key get chucked. Da new Home Assistant account gotta finish setup before it gets any RUBISE power.",
          "rejectTakeoverWarning": "Da askin' account gets no power. Da sign-up an' givin' stay da same.",
          "orphanedTransport": "Da old Home Assistant mobile-app link couldn't be krumped by itself. It got no RUBISE power; chuck da old Home Assistant gubbin entry durin' upkeep.",
          "advancedDiagnostics": "Big-brain checks",
          "registrationHistory": "Sign-up Old Scraps",
          "inactiveExpiry": "Snoozin' sign-up run-out (days)",
          "revokedRetention": "Yanked note keepin' (days)",
          "retentionHelp": "Waitin', live, an' signed-out gubbinz get yanked after 1–365 snoozin' days. Shut-off gubbinz are let off. Yanked bits are kept 7–365 days.",
          "saveRetention": "Save keepin' knobs",
          "haCleanup": "Tidy up Home Assistant app gubbinz",
          "haCleanupHelp": "Chucks gubbinz an' snitches dat old or swapped RUBISE app logins left in Home Assistant. Home Assistant Companion gubbinz never get touched.",
          "haCleanupConfirm": "Chuck {count} stale RUBISE app gubbinz from Home Assistant? {names}",
          "haCleanupNone": "No stale RUBISE app gubbinz in Home Assistant.",
          "haCleanupDone": "Chucked {count} stale RUBISE app gubbinz from Home Assistant.",
          "retentionConfirm": "{{count}} sign-up(s) already slept over {{days}} days an' get yanked right away. Use dis shorter run-out?",
          "lastTrustedActivity": "Last trusted goin'-on: {{time}}",
          "notificationReady": "RUBISE yells ready",
          "notificationPaused": "RUBISE yells paused",
          "revocationReason": "Why: {{reason}}",
          "feedback": {
            "set_alias": "Sign-up name saved.",
            "disable": "{{count}} sign-ups shut off.",
            "enable": "{{count}} sign-ups switched back on.",
            "revoke": "{{count}} sign-ups yanked an' unhooked from RUBISE.",
            "approve_takeover": "Account change okayed. Da gubbin gotta finish setup again.",
            "reject_takeover": "Account change ask refused.",
            "deny_role_request": "Job ask refused. Da old okayed job stays.",
            "approve_targetless_panel": "Alarm Panel okayed. Shout delivery stays unhooked.",
            "disable_one": "{{count}} sign-up shut off.",
            "enable_one": "{{count}} sign-up switched back on.",
            "revoke_one": "{{count}} sign-up yanked an' unhooked from RUBISE.",
            "sos_button_on": "SOS button switched on fer dis phone.",
            "sos_button_off": "SOS button shut off fer dis phone."
          },
          "manageFailed": "Da app sign-up change couldn't be saved.",
          "noTarget": "RUBISE couldn't make a setup target fer dis app sign-up yet. Keep da app hooked, den try Complete setup again.",
          "renameTitle": "Rename app sign-up",
          "selectTargetTitle": "Pick shout target",
          "revokeTitle": "Yank {{count}} app sign-ups?",
          "alias": "Boss nickname",
          "aliasHelp": "Dis name's only kept in RUBISE an' don't get written over when da app hooks back. Leave empty to use da reported gubbin name.",
          "selectTargetHelp": "Pick da Home Assistant shout target fer {{name}}.",
          "notificationTarget": "Shout target",
          "revokeWarning": "Yankin' is fer good. RUBISE entry, signed keys, givin's, an' waitin' safe okays fer da picked sign-ups get chucked.",
          "haRegistrationRemains": "RUBISE also chucks dis phone's gubbin an' its sensors from Home Assistant. Home Assistant Companion gubbinz ain't touched.",
          "confirmRevoke": "Yank sign-up",
          "sosButton": {
            "title": "SOS button",
            "confirm": "Dis phone will show an SOS button. Press an' hold raises an emergency. No PIN needed.",
            "limit": "Own phones only in dis release.",
            "hiddenUntilOn": "Till SOS is on, da button stays hid."
          },
          "notifyNameConflict": "Dis RUBISE sign-up an' anuvver app on da same phone, usually da Home Assistant Companion, share da Home Assistant notify name {{service}}. Auto-doin's usin' it might reach da wrong app. Yank dis sign-up if da RUBISE app ain't installed no more, or open da RUBISE app so it signs up under its own name.",
          "replacedTargetOff": "Dis phone took over shouts from {{name}}, which still ain't gettin' no yells.",
          "bringBackReplaced": "Bring back {{name}}"
        },
        "readinessChecks": {
          "target_active": {
            "label": "Gubbin is awake",
            "help": "Bring dis gubbin back if it got chucked from RUBISE."
          },
          "target_enabled": {
            "label": "RUBISE yells are on",
            "help": "Switch on Receive RUBISE alerts on this device, den save again."
          },
          "target_available": {
            "label": "Home Assistant can reach da app",
            "help": "Open da app an' check its Home Assistant shout sign-up an' okays."
          },
          "user_assigned": {
            "label": "A RUBISE mob member is given",
            "help": "Pick da folk who owns or uses dis gubbin."
          },
          "user_access": {
            "label": "Da given mob member gets in right now",
            "help": "Eyeball da mob member's entry schedule an' okays."
          },
          "personal_profile": {
            "label": "Own profile is picked",
            "help": "Safe gubbin okayin' needs da Personal profile."
          },
          "secure_action_enabled": {
            "label": "Safe gubbin okayin' is on",
            "help": "Switch on safe gubbin okayin' fer guarded alarm doin's."
          },
          "capability_supported": {
            "label": "Proved doin's supported",
            "help": "Update or sign up da RUBISE app again so Home Assistant reports proved-doin' support."
          },
          "restore_reconciled": {
            "label": "Brought-back safety state matches up",
            "help": "Eyeball an' save da gubbin givin' after restorin' a backup."
          }
        },
        "setup": {
          "title": "Set up shout target",
          "appTitle": "Set up RUBISE App",
          "essentials": "Must-haves",
          "appRegistration": "App sign-up",
          "appRegistrationHelp": "Pick da waitin' RUBISE App sign-up shown on da phone yer settin' up.",
          "selectAppRegistration": "Pick an app sign-up",
          "appRegistrationRequired": "Pick da waitin' RUBISE App sign-up fer dis shout target.",
          "advanced": "Big-brain shout an' safety knobs",
          "advancedSecurity": "Guarded doin' rule",
          "total": "Total targets",
          "companionDevices": "Companion App gubbinz",
          "browserPush": "Browser push",
          "noBrowserPush": "No browser push targets set up.",
          "otherServices": "Uvver notify services",
          "progressLabel": "Gubbin setup how-far",
          "identityStep": "Name",
          "alertsStep": "Yells an' safety",
          "reviewStep": "Eyeball",
          "previous": "Back",
          "next": "Next",
          "delivery": "Get RUBISE yells on dis gubbin",
          "deliveryHelp": "When on, RUBISE sends alarm an' system messages to dis gubbin. Shuttin' it off pauses yells wivout krumpin' its setup.",
          "companionSecurity": "Own Companion safety",
          "securityHelp": "Guarded doin' okayin' is safety-touchy an' gets saved right away through Da Key Hoard wiv boss an' Config Lock checks.",
          "assignedUser": "Given RUBISE mob member",
          "unassigned": "Not given",
          "usageProfile": "What da gubbin's fer",
          "secureApproval": "Allow safe gubbin okayin'",
          "pinFallback": "Allow RUBISE PIN as backup",
          "readiness": "Setup readiness",
          "readinessHelp": "Every check gotta pass before dis own gubbin can safely okay guarded alarm doin's.",
          "deliveryReadinessHelp": "Checkin' proves delivery an' what da picked use profile needs.",
          "readinessNotChecked": "Save an' check to size up dis gubbin.",
          "userRequired": "Pick a given RUBISE mob member fer Own or Shared alarm screen profiles.",
          "saveAndVerify": "Save an' check",
          "savingAndVerifying": "Savin' an' checkin'…",
          "verifiedReady": "Setup saved an' dis gubbin is ready.",
          "verifiedAttention": "Setup saved, but one or more readiness checks need a look.",
          "savedVerificationFailed": "Setup saved, but readiness couldn't be checked. Check da link an' have anuvver go at checkin'.",
          "partialSave": "Companion safety saved, but shout knobs did not. Da saved safety state got freshened; eyeball da cock-up an' save again.",
          "saveFailed": "Companion App setup couldn't be saved.",
          "staleConflict": "Dis setup changed elsewhere while ya tinkered. Yer draft stays. Eyeball dese fields before savin' again: {{fields}}",
          "useDeviceDefault": "Use gubbin usual",
          "testTitle": "Test shout target",
          "testKind": "Test kind",
          "testPlain": "Plain shout",
          "testPlainHelp": "Tests plain delivery wivout buttons.",
          "testActionable": "Buttons",
          "testActionableHelp": "Sends a harmless Open RUBISE button. It does not arm, disarm, acknowledge, or clear nuffin'.",
          "testSeverity": "Test nastiness",
          "sendTest": "Send test",
          "testConfirmed": "Da target confirmed it got da test shout.",
          "testAccepted": "Home Assistant took da test. Check da destination to confirm it showed.",
          "testUnconfirmed": "Home Assistant done da send ask, but RUBISE didn't get no gubbin confirm. Check da Companion App shout sign-up, okays, an' push checks.",
          "transport": "Link",
          "receipt": "Receipt status",
          "effectiveMode": "Live way",
          "overrideApplied": "Loudness override used",
          "addTarget": "Bung in target"
        },
        "companionSecurity": {
          "summary": "{{profile}} · safe doin's: {{status}}",
          "configured": "set up",
          "notConfigured": "not set up",
          "configure": "Set up in Da Key Hoard",
          "profiles": {
            "personal": "Own",
            "shared_alarm_interface": "Alarm Panel",
            "notification_only": "Shouts Only"
          }
        },
        "sections": {
          "mobile": "Found shout targets",
          "manual": "By-hand notify services",
          "customEvents": "Own event shout targets"
        },
        "actions": {
          "completeSetup": "Finish setup",
          "manage": "Run",
          "configureInNotifications": "Set up in Da Shoutin'",
          "addManualNotifyService": "Bung in by-hand notify service",
          "addCustomEventTarget": "Bung in own event target",
          "editEventTarget": "Tinker event",
          "removeFromRubise": "Chuck from RUBISE",
          "restore": "Bring Back",
          "deletePermanently": "Krump fer good"
        },
        "lifecycle": {
          "removedTitle": "Chucked gubbinz",
          "removedDescription": "Left-out targets stay saved so findin' can't add 'em back. Dey're shut off an' unhooked from every RUBISE route.",
          "empty": "No chucked shout gubbinz.",
          "removedAt": "Chucked: {{time}}",
          "stableId": "Fixed ID: {{id}}",
          "notAvailable": "Ain't about",
          "feedback": {
            "removed": "Gubbin chucked from RUBISE an' {{count}} live pointers got unhooked. Safe routes saved fer rescue.",
            "restored": "Gubbin brought back shut off. {{restored}} safe routes came back; {{conflicts}} squabbles an' {{manual}} by-hand hook-ups still need a look.",
            "purged": "Gubbin setup krumped fer good. Delivery Old Scraps stay. Rules on hold dat leaned on it now need fixin' by hand.",
            "restoredStillOff": "Da gubbin's back but still off, so it gets nuffin' yet. Switch it on when yer ready.",
            "turnOn": "Switch on"
          },
          "dialog": {
            "title": "Chuck shout gubbin from RUBISE?",
            "detach": "Da target gets shut off an' unhooked from all RUBISE shout routes.",
            "discovery": "Findin' remembers da leave-out an' will not add or switch on dis target again.",
            "homeAssistant": "Da Home Assistant entity, gubbin, service, or HTML5 browser sign-up underneath will not get krumped.",
            "restore": "Ya can bring it back later, but it comes back shut off an' unrouted."
          },
          "purgeDialog": {
            "title": "Krump dis chucked gubbin fer good?",
            "warning": "Dis krumps da RUBISE gubbin setup, saved picks, an' gubbin-own message mould overrides fer good. It can't be brought back.",
            "history": "Old shout delivery Old Scraps stay.",
            "homeAssistant": "Da Home Assistant entity, gubbin, service, or HTML5 browser sign-up underneath is not krumped.",
            "suppression": "Fer Home Assistant-found targets, RUBISE only keeps a hidden hush marker so findin' can't remake da gubbin."
          },
          "preview": {
            "automatic": "Hook-safe route changes",
            "routeCount": "{{count}} safe route hook-ups can be unhooked or brought back by demselves.",
            "sensorAlerts": "{{count}} Snitch Yell rules might pause or carry on, by usable switched-on targets.",
            "manual": "Hand re-okay or yanked-fer-good state",
            "conflicts": "{{count}} routes can't come back by demselves cuz dere owner got tinkered or krumped.",
            "conflicts_one": "{{count}} route can't come back by itself cuz its owner got tinkered or krumped."
          },
          "restoreDialog": {
            "title": "Bring dis shout gubbin back to RUBISE?",
            "disabled": "Da gubbin comes back shut off. Routes might come back, but delivery won't carry on till a boss switches da gubbin on.",
            "manual": "Trusted no-PIN power, Quick Arm power, an' yanked live doin's never come back by demselves."
          }
        },
        "html5": {
          "manualPath": "Settings > Devices & services > HTML5 Push Notifications",
          "lastFailure": "Last send cock-up: {{time}}",
          "status": {
            "available": "Ready",
            "temporarilyUnavailable": "Gone fer a bit",
            "subscriptionExpired": "Sign-up ran out",
            "registrationRemoved": "Sign-up chucked",
            "entityMissing": "Entity missin'",
            "disabled": "Shut off",
            "pendingReload": "Reload underway",
            "replacementAvailable": "Swap ready",
            "unknown": "Status a mystery"
          },
          "reason": {
            "available": "Home Assistant shows dis browser push target right now.",
            "temporarilyUnavailable": "Da saved target ain't about fer now. Its setup an' pointers stay.",
            "subscriptionExpired": "Da browser sign-up turned away a send as ran out. Sign up browser push again, den swap dis target fer da new endpoint.",
            "registrationRemoved": "Da old browser sign-up ain't in Home Assistant no more.",
            "entityMissing": "Da saved Home Assistant notify entity ain't loaded right now.",
            "disabled": "Dis notify entity is shut off in Home Assistant's entity list.",
            "pendingReload": "RUBISE asked Home Assistant to reload HTML5 Push Notifications an' is waitin' to match up.",
            "replacementAvailable": "A new not-set-up browser sign-up is ready. Eyeball it before swappin' da saved endpoint.",
            "unknown": "RUBISE couldn't tell dis target's live health."
          },
          "feedback": {
            "replaced": "Swap saved. Old mobs, rules, an' moulds still point at da same RUBISE target.",
            "registrationReady": "Browser sign-up noted. Reload HTML5 Push Notifications, den check again fer da new endpoint.",
            "reloaded": "HTML5 Push Notifications reloaded an' live status checked again.",
            "reloadUnavailable": "Auto reload weren't ready. Open {{path}}, reload it, den check again.",
            "rechecked": "Live status checked again.",
            "testAccepted": "Home Assistant took da test ask. Dis does not prove da browser showed it.",
            "testConfirmed": "Browser confirmed it got da test shout.",
            "testUnconfirmed": "Home Assistant's push pusher took da test, but RUBISE didn't get no browser confirm in 3 seconds. Check browser an' OS shout okays, site data an' da service worker, an' reverse-proxy HTTPS an' WebSocket handlin'."
          },
          "repair": {
            "title": "Patch browser push target",
            "stepsTitle": "Rescue steps",
            "stepOpen": "Open Home Assistant in da browser dat should get shouts.",
            "stepRegister": "Allow shouts an' sign up HTML5 browser push again.",
            "stepRecheck": "Come back here an' hit Recheck. If a new endpoint turns up, swap da saved one below.",
            "manualPath": "By-hand path: {{path}}.",
            "endpoint": "New found HTML5 endpoint",
            "chooseReplacement": "Pick a swap",
            "preserveReferences": "Swap only changes da Home Assistant endpoint. Da fixed RUBISE target ID an' all old pointers stay."
          },
          "actions": {
            "repair": "Patch",
            "registrationReady": "I signed up dis browser",
            "recheck": "Recheck",
            "reload": "Reload integration",
            "sendTest": "Send test",
            "useReplacement": "Use swap",
            "addTarget": "Bung in target"
          },
          "candidates": {
            "title": "New browser sign-ups",
            "description": "Dese HTML5 endpoints show in Home Assistant but ain't set up in RUBISE. Eyeball da browser name before addin' one; RUBISE never guesses whose by name.",
            "available": "Ready to add"
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Door / gate",
          "description": "Says if a door, gate, or like contact snitch is open or shut. Usually triggers da alarm when it goes open."
        },
        "window": {
          "label": "Winda",
          "description": "Says if a winda contact snitch is open or shut. Usually triggers da alarm when it goes open."
        },
        "opening": {
          "label": "Openin'",
          "description": "Says if a door, winda, hatch, or like openin' is open or shut."
        },
        "motion": {
          "label": "Motion",
          "description": "Says movin'. Usually triggers da alarm when motion wakes up."
        },
        "occupancy": {
          "label": "Sumone inside",
          "description": "Says someone about or inside. Usually triggers da alarm when dat wakes up."
        },
        "vibration": {
          "label": "Shakin'",
          "description": "Says shakin', tamperin', thumps, or movin' on a guarded fing."
        },
        "smoke": {
          "label": "Smoke",
          "description": "Says smoke spotted. Usually fer safety yells an' urgent shouts."
        },
        "moisture": {
          "label": "Damp / water leak",
          "description": "Says water or damp spotted. Usually fer safety yells or auto reactions."
        },
        "gas": {
          "label": "Gas",
          "description": "Says nasty gas spotted. Usually fer safety yells an' urgent shouts."
        },
        "carbonMonoxide": {
          "label": "Carbon monoxide",
          "description": "Says carbon monoxide spotted. Usually fer safety yells an' urgent shouts."
        },
        "tamper": {
          "label": "Tamper",
          "description": "Says a snitch or gubbin might got opened, moved, or messed wiv."
        },
        "battery": {
          "label": "Battery",
          "description": "Says battery low. Good fer upkeep shouts, not as a sneak alarm trigger."
        },
        "unknown": {
          "label": "Dunno",
          "description": "Da entity shows no known device class. Ya can still add it by hand, but check which state counts as awake."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Light",
          "description": "Can be flicked on/off an' might do brightness, colour, or effects."
        },
        "switch": {
          "label": "Switch",
          "description": "Simple on/off gubbin like a siren relay, plug, or power switch."
        },
        "button": {
          "label": "Button",
          "description": "A quick poke like reboot, pulse, test, or trigger. Buttons don't stay on or off."
        },
        "script": {
          "label": "Script",
          "description": "Runs a Home Assistant script. Handy fer tricky alarm reactions."
        },
        "scene": {
          "label": "Scene",
          "description": "Wakes a saved Home Assistant scene."
        },
        "siren": {
          "label": "Siren",
          "description": "Runs a siren entity if dere is one. Handy fer alarm-triggered reactions."
        },
        "select": {
          "label": "Select",
          "description": "Big-brain workable entity wiv picks. Only use if ya get how da gubbin behaves."
        },
        "number": {
          "label": "Number",
          "description": "Big-brain workable entity wiv numbers. Only use if ya get how da gubbin behaves."
        }
      },
      "badges": {
        "connected": "Hooked",
        "autoDiscovered": "Auto",
        "available": "Ready",
        "unavailable": "Ain't About",
        "unknown": "Dunno",
        "rubiseEntity": "RUBISE entity",
        "sourceManaged": "Source run",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge Gubbinz",
        "integratedRfBridge": "Built-in RF Bridge",
        "externalRfBridge": "Outside RF Bridge"
      },
      "empty": {
        "noMobileDevices": "No mobile app shout gubbinz found yet.",
        "noManualDevices": "No by-hand shout gubbinz added.",
        "noCustomEventTargets": "No own event shout targets added.",
        "noBinarySensors": "No fittin' binary sensors found.",
        "noRegisteredTargets": "No signed-up targets yet. Sign up entities below or add own ones.",
        "noOutputEntities": "No output entities found.",
        "noEventEntities": "No event entities found by searchin'.",
        "noConnectedEventSources": "No event sources hooked yet. Add one from da list below."
      },
      "actions": {
        "bindAsInput": "Hook as input",
        "scanning": "Sniffin' about...",
        "refreshMobileDevices": "Find shout targets",
        "manualNotifyDevice": "By-hand notify gubbin",
        "customEventTarget": "Own event target",
        "addAlarmInput": "Bung in alarm input",
        "customTarget": "Own target",
        "customEvent": "Own event",
        "registerAsTarget": "Sign up as target",
        "addAsSensorSource": "Add as snitch source",
        "addCustomEventEntity": "Bung in own event entity"
      },
      "labels": {
        "customEvent": "Own event",
        "registered": "Signed up",
        "sensorSourceActive": "Snitch source awake"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "RF Bridge binary sensors"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Binary sensors shown by da built-in RF Bridge. Only shown when RF Bridge binary sensor showin' is on."
      },
      "sourceManaged": {
        "title": "Source-run binary sensors",
        "description": "Dese entities are made or run by RUBISE Home Alarm sources like MQTT or RF Bridge. Hid here by usual so ya don't get double hook-ups.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge Gubbinz",
          "externalRfBridge": "Outside RF Bridge",
          "haEntity": "HA entity",
          "rubiseInternal": "RUBISE",
          "unknown": "Dunno"
        },
        "actions": {
          "manageMqtt": "Run in MQTT War Drums",
          "manageRfBridge": "Run in RF Bridge",
          "manageSensors": "Run in Da Snitches",
          "internalSource": "Inside source",
          "unknownSource": "Mystery source"
        }
      },
      "entityLifecycle": {
        "excludeWarning": "Chuck dis entity from RUBISE? Its live RUBISE links get unhooked, an' it stays in Removed devices fer bringin' back.",
        "purgeTitle": "Krump dis chucked entity from RUBISE fer good?",
        "purgeWarning": "Dis krumps da saved leave-out an' can't be undone. If da entity's still in Home Assistant, findin' might offer it again as new.",
        "homeAssistantUnchanged": "Da Home Assistant entity or gubbin underneath is not krumped.",
        "excludedFeedback": "Da entity got chucked from RUBISE. {{count}} live links unhooked.",
        "restoredFeedback": "Da entity's back in findin'. Eyeball an' switch it on before it can trigger alarm routes.",
        "purgedFeedback": "Da chucked entity got krumped fer good from RUBISE storage. It might get found again if it's still in Home Assistant."
      }
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Stood down",
        "arming": "Settin' guard",
        "arming_home": "Settin' Guard, Mob In",
        "arming_away": "Settin' Guard, Mob Out",
        "armed_home": "Guardin', Mob In",
        "armed_away": "Guardin', Mob Out",
        "armed_night": "Night Guard On",
        "armed_vacation": "Guardin', Gone Raidin'",
        "armed_custom_bypass": "Own-Way Guard On",
        "pending": "Entry delay",
        "triggered": "TRIGGERED",
        "lockedOut": "Locked out",
        "unavailable": "Ain't About",
        "unknown": "Dunno"
      },
      "actions": {
        "armHome": "Guard, Mob In",
        "armAway": "Guard, Mob's Out",
        "armNight": "Night Guard",
        "armVacation": "Guard, Gone Raidin'",
        "armCustomBypass": "Guard, Own Way",
        "disarm": "Stand Down",
        "clear": "Wipe",
        "enter": "Enter",
        "backspace": "Rub Out",
        "history": "Old Scraps",
        "guidedTest": "Run guided alarm test"
      },
      "pin": {
        "code": "Code",
        "enterCode": "Punch in code",
        "enterCodeForAction": "Punch in code to {{action}}"
      },
      "status": {
        "ready": "Ready",
        "readyToArm": "Ready to set guard",
        "protected": "Guarded",
        "stateUnavailable": "State ain't about",
        "alarmTriggered": "ALARM TRIGGERED!",
        "triggeredBy": "Set off by {{sensor}}",
        "entryDelay": "Entry delay · {{time}}",
        "exitDelay": "Exit delay · {{time}}",
        "lockedOutRemaining": "Locked out · {{time}}",
        "activeSensors": "{{count}} snitches squealin'",
        "lastSensor": "Last snitch: {{sensor}}",
        "lastActivity": "Last stirrin': {{sensor}}",
        "activeSensors_one": "{{count}} snitch squealin'"
      },
      "sections": {
        "activeSensors": "Squealin' snitches",
        "recentActivity": "Latest goin's-on"
      },
      "sensors": {
        "more": "+ {{count}} more",
        "noneActive": "No snitches squealin'",
        "noRecentActivity": "No goin's-on lately"
      },
      "timers": {
        "exit_delay": "Exit delay",
        "entry_delay": "Entry delay",
        "trigger_timeout": "Trigger timeout",
        "lockout": "PIN lockout"
      },
      "messages": {
        "ready": "Ready",
        "readyToArm": "Ready to set guard",
        "sensorsActive": "{{count}} snitches squealin'",
        "noModesEnabled": "No guard plans switched on. Sort guard plans in RUBISE Home Alarm.",
        "enterPin": "Punch in PIN",
        "pinRequired": "PIN needed",
        "wrongPin": "Wrong PIN",
        "pinLocked": "PIN locked",
        "commandAccepted": "Order taken",
        "commandUnavailable": "Order ain't about",
        "commandNotAllowed": "Order not allowed",
        "missingCode": "PIN needed",
        "invalidPayload": "Order got garbled",
        "triggeredBy": "Set off by {{sensor}}",
        "recentActivity": "Latest goin's-on",
        "activeSensors": "Squealin' snitches",
        "lastAction": "Last doin'",
        "sourceHealth": "Source health",
        "configError": "Set up an alarm_control_panel entity fer dis card.",
        "eventsUnavailable": "Live updates ain't about; might need pollin' as backup.",
        "safetyGestureEnabled": "Safety wiggle on",
        "sensorsActive_one": "{{count}} snitch squealin'"
      },
      "editor": {
        "layout": "Layout",
        "autoProfile": "Auto fit",
        "updateMode": "Update mode",
        "pinEntryMode": "PIN punchin' mode",
        "showRecentSensors": "Show latest snitches",
        "showActiveSensors": "Show squealin' snitches",
        "showZones": "Show turf",
        "showSourceHealth": "Show source health",
        "sosEnabled": "Safety wiggle",
        "sosGesture": "Wiggle",
        "sosHoldSeconds": "Hold seconds",
        "activityTimeFormat": {
          "label": "Goin's-on time",
          "elapsed": "How long ago",
          "clock": "Clock time",
          "both": "Both"
        },
        "moreViewMode": {
          "label": "More bits view",
          "takeover": "Card screen",
          "dialog": "Popup"
        },
        "language": {
          "label": "Yappin' tongue",
          "auto": "Auto",
          "description": "Auto copies da RUBISE panel tongue if it's about, den da Home Assistant tongue, wiv English as backup."
        },
        "iconUrl": {
          "label": "Own icon URL",
          "description": "Picture URL if ya like. If it ain't about, da RUBISE badge gets used."
        },
        "hiddenAction": {
          "title": "Sneaky doin'",
          "enabled": "Switch on sneaky doin'",
          "description": "Sneaky wiggle if ya want, fer emergency/SOS doin's wivout showin' an SOS button.",
          "gesture": "Wiggle",
          "gestures": {
            "disabled": "Shut off",
            "cornerTopLeft": "Hold top-left corner",
            "cornerTopRight": "Hold top-right corner",
            "cornerBottomLeft": "Hold bottom-left corner",
            "cornerBottomRight": "Hold bottom-right corner",
            "holdDisarm": "Hold Stand Down",
            "holdPinButton": "Hold keypad button"
          },
          "holdSeconds": "Hold time",
          "pinButton": "Keypad button",
          "confirm": "Ask ya to confirm",
          "disarmWarning": "If Stand Down pops up PIN confirm, set a keypad-button wiggle as backup."
        }
      },
      "more": {
        "showAll": "Show da lot",
        "back": "Back",
        "close": "Shut It",
        "recentActivityTitle": "Latest goin's-on",
        "activeSensorsTitle": "Squealin' snitches",
        "count": "{{count}} bits",
        "count_one": "{{count}} bit"
      },
      "hiddenAction": {
        "ready": "Doin' ready",
        "confirm": "Aye, Do It",
        "cancel": "Nah",
        "sent": "Doin' sent",
        "failed": "Dat didn't work",
        "prompt": "Confirm dis doin' or call it off."
      },
      "sensorStates": {
        "open": "Open",
        "closed": "Shut",
        "detected": "Spotted",
        "clear": "Wipe",
        "active": "Awake",
        "inactive": "Snoozin'",
        "wet": "Wet",
        "dry": "Dry",
        "on": "On",
        "off": "Off",
        "cleared": "Cleared",
        "alarm": "Alarm",
        "triggered": "TRIGGERED",
        "motion": "Motion",
        "no_motion": "No motion",
        "normal": "Normal",
        "idle": "Loafin'",
        "activity": "Goin's-on"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge Gubbinz",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "Own-made snitch"
      }
    },
    "recipes": {
      "repeat": {
        "label": "Repeat",
        "weekly": "Every week",
        "once": "Once",
        "date": "Date",
        "onceHelp": "Runs once on dis date, den shuts itself off. Ya can switch it on again after.",
        "onceOn": "Once on {{date}}",
        "dateRequired": "Pick da date to run on."
      },
      "skip": {
        "skipNext": "Skip next run",
        "undo": "Take back skip",
        "skipping": "Skippin' {{date}}"
      },
      "runOnce": {
        "label": "Run once, den shut off",
        "help": "Shuts itself off after its next good run. Switch it on again to use it.",
        "badge": "Runs once",
        "rearm": "Switch on again"
      },
      "nobodyHome": {
        "label": "Only when nobody's home",
        "help": "Uses da house from Phone Departure, or every Home Assistant person if dere's none. If anyone's home, or whereabouts can't be checked, nuffin' gets set.",
        "badge": "Nobody home"
      },
      "dateRange": {
        "label": "Keep to dates",
        "help": "Only runs between dese dates, den shuts itself off.",
        "from": "From",
        "to": "To",
        "badge": "{{start}} – {{end}}"
      },
      "randomOffset": {
        "label": "Random wobble (minutes)",
        "help": "Shifts each start an' end by up to dis many minutes, diff'rent each day, so da house don't look robot-run. 0 shuts it off.",
        "badge": "Random ±{{minutes}} min"
      },
      "reactionLimits": {
        "title": "When to react",
        "delay": "Delay (seconds)",
        "delayHelp": "Wiv a delay, da doin's only run if da alarm's still in da same state when da delay ends.",
        "cooldown": "Cool-off (minutes)",
        "window": "Only between dese times",
        "windowHelp": "Da range can cross midnight.",
        "mode": "Only when on guard as",
        "modeHelp": "Checks da plan da alarm got set in.",
        "sensorAlertNote": "Fer a Snitch Yell, da plan is da alarm's plan right now, an' Only when disarmed matches while da alarm's disarmed. After a delay, da doin's run if da reaction's still on an' still hooked to da rule.",
        "delayBadge": "After {{seconds}} s",
        "cooldownBadge": "Cool-off {{minutes}} min"
      },
      "results": {
        "skipped_by_user": "Skipped",
        "household_home": "Sumone was home",
        "householdHomeNamed": "{{name}} was home",
        "household_unknown": "A house folk's spot was a mystery",
        "household_unavailable": "House whereabouts weren't about",
        "missed_while_offline": "Missed while Home Assistant was offline",
        "cooldown_active": "Cool-off",
        "outside_schedule": "Outside its days or times",
        "mode_filter_inactive": "Da guard plan didn't match",
        "state_changed_during_delay": "Da alarm state changed durin' da delay",
        "action_target_not_registered": "Da gubbin ain't added under Devices → Alarm Actions",
        "action_target_unavailable": "Da gubbin ain't about",
        "action_capability_changed": "Da gubbin don't support dis doin' no more",
        "action_confirmation_required": "Da doin' gotta be confirmed in da recipe",
        "action_target_excluded": "Da gubbin got chucked from Alarm Actions",
        "action_validation_failed": "Da doin' knobs don't suit da gubbin",
        "incomplete_action": "A doin's half-done",
        "service_call_timeout": "Home Assistant didn't confirm da doin' in time"
      },
      "errors": {
        "once_date_in_past": "Dat date an' time already went by.",
        "date_range_in_past": "Dat date range already ended.",
        "no_next_run": "No comin' run to skip.",
        "smart_arm_rule_revision_conflict": "Dis rule got changed somewhere else, say in da RUBISE app. Reload an' have anuvver go.",
        "invalid_recurrence": "Pick a proper repeat.",
        "nobody_home_requires_arm": "\"Only when nobody's home\" is fer settin' guard only.",
        "invalid_date_range": "Pick a start date on or before da end date.",
        "invalid_random_offset": "Da random wobble gotta be 0 to 60 minutes.",
        "invalid_cooldown_seconds": "Da cool-off gotta be 0 to 1440 minutes.",
        "invalid_delay_seconds": "Da delay gotta be 0 to 3600 seconds.",
        "invalid_time_window": "Pick diff'rent start an' end times.",
        "scheduler_unavailable": "Da scheduler ain't runnin' yet. Try again in a tick.",
        "tag_is_personal": "Dis is somebody's personal tag, so it can't run doin's.",
        "tag_already_used": "Anuvver tag on dis list already uses it.",
        "tag_not_in_home_assistant": "Home Assistant ain't got dis tag no more.",
        "alarm_step_not_allowed": "Pick wot da alarm does under Alarm, not as a doin'."
      },
      "title": "Cunnin' Plans",
      "description": "Cunnin' Plans run simple doin's when da alarm changes state or a schedule hits. Dey can work lights, switches, scenes, scripts, or send compat events. Dey do not take over Home Assistant auto-doin's; dey give quick alarm shortcuts.",
      "time": {
        "automaticTimezone": "Uses Home Assistant time by itself ({{timezone}}). Timezone an' 12/24-hour changes apply wivout tinkerin' dis schedule."
      },
      "tabs": {
        "alarmReactions": "Alarm Reactions",
        "actionSchedules": "Doin' Schedules",
        "vacationSchedules": "Holiday Schedules",
        "alarmScheduler": "Alarm Scheduler",
        "smartArmTriggers": "Smart Guard Triggers",
        "tags": "Tags"
      },
      "help": {
        "alarmReactions": "Run doin's when da alarm goes into a picked state, like triggered, armed away, or disarmed, or when a hooked Snitch Yell rule fires.",
        "actionSchedules": "Run doin's at a set time. Ya can keep da schedule to one guard plan.",
        "vacationSchedules": "Run sumone's-home doin's while yer away or Holiday plan's on.",
        "alarmScheduler": "Set da alarm by itself at set times. Timed stand down is extra; go careful wiv it.",
        "smartArmTriggers": "Let picked snitches ask fer guard through da normal alarm pipe. Smart Arm can only set guard; it never disarms da alarm."
      },
      "alarmReactions": "Alarm reactions",
      "inputAdapters": "Input hook-ups",
      "vacationSchedules": "Holiday schedules",
      "addAlarmAction": "Bung in Alarm Doin'",
      "editAlarmAction": "Tinker Alarm Doin'",
      "addSchedule": "Bung in Schedule",
      "editSchedule": "Tinker Schedule",
      "noAlarmActions": "No alarm doin's set up.",
      "noSchedules": "No schedules set up.",
      "noActions": "No doin's",
      "test": "Test",
      "testing": "Testin'...",
      "fired": "Fired!",
      "confirmDelete": "Krump {{name}}? Its live state gets chucked too.",
      "testLiveConfirm": "Dis is a live test o' {{name}} an' will run {{count}} real doin'(s). It might work hooked-up gubbinz or change da alarm state. Crack on?",
      "testUnnamedRecipe": "dis recipe",
      "operationalStates": {
        "active": "Ready",
        "suspended": "On hold",
        "needs_attention": "Needs a lookin' at",
        "invalid": "Duff"
      },
      "issues": {
        "invalid_recurrence": "Duff repeat knob",
        "invalid_date_range": "Duff date range",
        "invalid_random_offset": "Duff random wobble",
        "nobody_home_requires_arm": "Nobody-home check is fer settin' guard only",
        "invalid_cooldown_seconds": "Duff cool-off",
        "invalid_delay_seconds": "Duff delay",
        "invalid_time_window": "Duff time window",
        "invalid_days": "Duff days",
        "action_target_removed": "A doin' target got chucked",
        "action_target_disabled": "A doin' target is shut off",
        "action_target_purged": "A doin' target got krumped fer good",
        "recipe_changed_while_suspended": "Da recipe changed while on hold",
        "approval_required": "Boss okay needed",
        "approval_revoked": "Boss okay got yanked",
        "approval_schedule_changed": "Schedule changes yanked da okay",
        "legacy_pin_migration_review_required": "Needs a look after chuckin' old stored PIN power",
        "invalid_name": "Da name's duff",
        "invalid_alarm_action": "Da alarm doin's duff",
        "days_required": "Pick at least one weekday",
        "invalid_time": "Da set time's duff",
        "invalid_timezone": "Da timezone ain't a proper IANA one",
        "scheduled_disarm_not_allowed": "Timed stand down ain't been clearly allowed",
        "id_required": "Da recipe tag's missin'",
        "trigger_states_required": "Pick at least one alarm state or Snitch Yell rule",
        "invalid_trigger_state": "A trigger state ain't supported",
        "invalid_sensor_alert_rule_ids": "A hooked Snitch Yell rule's duff",
        "too_many_sensor_alert_rules": "Hook up to 16 Snitch Yell rules",
        "invalid_start_time": "Da start time's duff",
        "action_required": "Add at least one doin'",
        "invalid_event_action": "Da own event doin's duff",
        "invalid_service_action": "Da Home Assistant service doin's duff",
        "invalid_mode_filter": "Da guard plan limit's duff",
        "no_end_action": "An end time needs a clear end doin'",
        "too_many_actions": "Da recipe got too many doin's",
        "invalid_action": "Da doin' write-up's duff",
        "invalid_json_payload": "Da doin' data ain't good JSON",
        "json_payload_must_be_object": "Doin' data gotta be a JSON object",
        "manual_action_acknowledgement_required": "A compat doin' needs a boss okay",
        "missing_event_type": "Da own event name's missin' or duff",
        "action_payload_too_large": "Da doin' data's too big"
      },
      "actions": {
        "title": "Doin's",
        "add": "Bung in doin'",
        "addReaction": "Bung in reaction",
        "deviceAction": "Gubbin doin'",
        "deviceActionHelp": "Work a known Home Assistant entity RUBISE can handle straight, like a light, switch, scene, script, or helper.",
        "customEvent": "Own event",
        "customEventHelp": "Custom Event fires a Home Assistant event fer auto-doin's or integrations RUBISE don't run straight.",
        "editorHelp": "Pick a signed-up target when dere is one. Use by-hand entity ID only when da target ain't listed.",
        "eventType": "Event kind",
        "eventData": "Event data JSON",
        "eventDataHelp": "Use good JSON. Use {} if no data's needed.",
        "customEvents": "Own events",
        "devicesGroup": "Gubbinz",
        "eventOptionPrefix": "[Event] {{name}}",
        "noTargets": "No signed-up targets yet. Open Gubbinz an' sign one up, or punch in an entity ID by hand.",
        "compatibilityWarning": "Big-brain by-hand service calls skip da signed-up doin' tinkerer. RUBISE still checks dere domain, service, entity, an' data when dey run.",
        "compatibilityAcknowledge": "I get it: dis compat doin' might work da picked Home Assistant entity.",
        "entityId": "Entity ID",
        "state": "State",
        "entityNotFound": "Entity not found in Home Assistant",
        "selectAction": "Pick doin'...",
        "service": "Service, like turn_on",
        "types": {
          "device": "Gubbin doin'",
          "homeAssistantService": "Home Assistant service",
          "sceneScript": "Scene or script",
          "customEvent": "Own event"
        },
        "helpers": {
          "device": "Work a known Home Assistant entity RUBISE can handle straight, like a light, switch, scene, script, or helper.",
          "homeAssistantService": "Call a Home Assistant service like light.turn_on, switch.turn_off, or script.turn_on.",
          "sceneScript": "Wake a scene or run a script.",
          "customEvent": "Fire a Home Assistant event fer uvver auto-doin's or integrations.",
          "eventData": "Event data gotta be good JSON. Use {} if no data's needed.",
          "serviceData": "Extra Home Assistant service data as JSON. Use {} if no data's needed."
        },
        "editor": {
          "type": "Doin' kind",
          "target": "Target",
          "chooseRegisteredTarget": "Pick signed-up target",
          "manualEntityId": "By-hand entity ID",
          "manualEntityHelp": "Only use dis when da target ain't listed.",
          "noTargets": "No signed-up targets found. Punch in a Home Assistant entity ID by hand.",
          "remove": "Chuck doin'",
          "serviceName": "Service name",
          "serviceData": "Service data JSON",
          "addSuccessAction": "Bung in success doin'",
          "addReactionAction": "Bung in reaction doin'",
          "addScheduledAction": "Bung in timed doin'",
          "addStartAction": "Bung in start doin'",
          "addEndAction": "Bung in end doin'"
        },
        "validation": {
          "invalidJson": "Event data gotta be good JSON. Use {} if no data's needed."
        }
      },
      "dialogs": {
        "addReaction": "Bung in alarm reaction",
        "editReaction": "Tinker alarm reaction",
        "reactionSubtitle": "Send a Home Assistant doin' when picked alarm states happen or a hooked Snitch Yell fires.",
        "triggerHelp": "Pick which alarm states run dis reaction. Like: Triggered flicks lights on when da alarm fires.",
        "sensorAlertTriggerHelp": "Pick Snitch Yell rules dat run dis reaction when dey fire, even if no phone gets da yell. Use alarm states, Snitch Yell rules, or both.",
        "noSensorAlertRules": "No Snitch Yell rules yet. Add one on da Snitch Yells tab.",
        "actionScheduleSubtitle": "Run doin's at a set time. Ya can keep da schedule to one guard plan.",
        "vacationSubtitle": "Run sumone's-home doin's while yer away or Holiday plan's on.",
        "alarmScheduleSubtitle": "Ask fer settin' guard, or stand down if ya allow, through da old alarm pipe.",
        "overnightHelp": "Overnight ranges work. Like 22:00 to 06:00 starts on da picked day an' runs into next mornin'."
      },
      "validation": {
        "nameRequired": "Name needed",
        "daysRequired": "Pick at least one day",
        "invalidTime": "Punch in a proper time",
        "invalidJson": "Event data gotta be good JSON. Use {} if no data's needed.",
        "triggerRequired": "Pick at least one alarm state or Snitch Yell rule"
      },
      "modeFilters": {
        "always": "Always",
        "disarmed": "Only when disarmed",
        "armedHome": "Only when guardin', mob in",
        "armedAway": "Only when guardin', mob out",
        "armedNight": "Only when night guard on",
        "armedVacation": "Only when guardin', gone raidin'",
        "armedCustomBypass": "Only when own-way guard on"
      },
      "actionSchedules": {
        "add": "Bung in doin' schedule",
        "edit": "Tinker doin' schedule",
        "modeFilter": "Guard plan limit",
        "startActions": "Start doin's",
        "endActions": "End doin's",
        "endActionsHelp": "End doin's run at da end time in da shown order. Dey're kept apart from da start bit.",
        "regenerateEndActions": "Make end doin's again",
        "regenerateConfirm": "Swap da end doin's fer safe opposites made from da start doin's?",
        "empty": {
          "title": "No doin' schedules yet.",
          "description": "Add a schedule to run simple Home Assistant doin's at a set time."
        }
      },
      "reactions": {
        "add": "Bung in reaction",
        "edit": "Tinker reaction",
        "sensorAlertBadge": "Snitch Yell: {{name}}",
        "ruleRemoved": "Rule chucked"
      },
      "schedules": {
        "addActionSchedule": "Bung in doin' schedule",
        "addVacationSchedule": "Bung in holiday schedule"
      },
      "scheduler": {
        "add": "Bung in alarm schedule",
        "edit": "Tinker alarm schedule",
        "alarmAction": "Alarm doin'",
        "time": "Time",
        "timezone": "Timezone",
        "scopedApprovalHelp": "Savin' changes yanks any old okay. A boss gotta eyeball an' okay dis exact doin', timin', repeats, an' success doin' before it can be switched on. Schedule time follows Home Assistant by itself.",
        "approved": "Okayed",
        "approvalRequired": "Okay needed",
        "reviewApprove": "Eyeball an' okay",
        "approvalConfirm": "Okay dis exact schedule? Later changes to its doin', timin', repeats, or success doin's yank da okay. Time follows Home Assistant by itself.",
        "allowDisarm": "Let dis schedule stand down da alarm",
        "allowDisarmHelp": "Timed stand down can weaken safety. Only switch on fer trusted routines.",
        "disarmWarning": "Timed stand down can weaken safety. Only use it fer trusted routines.",
        "disarmBadge": "Timed stand down",
        "successActions": "Doin's after success",
        "successActionsHelp": "Extra doin's to run only after da timed alarm doin' works.",
        "empty": {
          "title": "No alarm schedules yet.",
          "description": "Add a schedule to set da alarm by itself."
        },
        "actions": {
          "armHome": "Guard, mob in",
          "armAway": "Guard, mob out",
          "armNight": "Night guard",
          "armVacation": "Guard, gone raidin'",
          "armCustomBypass": "Guard own-way skip",
          "disarm": "Stand Down"
        },
        "pinPolicies": {
          "backend": "Use alarm knobs",
          "always": "Always need PIN",
          "never": "No PIN, only if da engine allows"
        },
        "validation": {
          "disarmRequiresConfirmation": "Switch on da timed stand down confirm before savin' a stand down schedule."
        }
      },
      "smartArm": {
        "add": "Bung in Smart Guard trigger",
        "enableFeature": "Switch on Smart Guard Triggers",
        "globalStatus": "Smart Guard",
        "enabled": "Switched on",
        "disabled": "Shut off",
        "invalid": "Duff",
        "rulesConfigured": "rules set up",
        "conditions": "If dese",
        "cooldown": "{{seconds}}s cool-off",
        "oncePerWindow": "Once per schedule window",
        "delay": "waitin' delay",
        "lastResult": "Last result",
        "lastOk": "Ready to set guard",
        "test": "Test",
        "testWouldRun": "Test would ask to set guard",
        "testWouldNotRun": "Test would not run",
        "sourceUnknown": "Mystery source",
        "safetyNote": "Smart Guard Triggers only ask to set guard through da old alarm pipe. Dey can't stand down, skip PIN rules, or change alarm state straight.",
        "armOnlyWarning": "Smart Guard only sets guard. Use Alarm Scheduler fer clock stand down, an' keep stand down opt-in dere.",
        "empty": {
          "title": "No Smart Guard triggers yet.",
          "description": "Add a trigger so a trusted snitch can ask fer guard when da time's right."
        },
        "pending": {
          "title": "Smart Guard waitin'",
          "runsAt": "runs at",
          "cancel": "Call off waitin' guard"
        },
        "dialog": {
          "add": "Bung in Smart Guard trigger",
          "edit": "Tinker Smart Guard trigger",
          "subtitle": "Pick a snitch, trigger, guard doin', schedule, an' safety. Dis bit only asks to set guard."
        },
        "templates": {
          "title": "Starter moulds",
          "leave_house": {
            "title": "Leave da house",
            "description": "Use a last exit, gate, or outside door to ask fer Guard, Mob Out."
          },
          "bedtime": {
            "title": "Kip time",
            "description": "Use a hallway or bunkroom snitch to ask fer Night Guard of an evenin'."
          },
          "manual_sensor": {
            "title": "Own-made snitch",
            "description": "Start from a simple snitch-based guard ask."
          },
          "area_protection": {
            "title": "Spot guardin'",
            "description": "Use a spot snitch to ask fer a picked guard plan after a waitin' delay."
          }
        },
        "sections": {
          "source": "Source",
          "trigger": "Trigger",
          "action": "Guard ask",
          "schedule": "Schedule",
          "conditions": "Safety"
        },
        "fields": {
          "name": "Trigger name",
          "enabledHelp": "Shut-off Smart Guard triggers stay saved but don't ask fer guard.",
          "manualEntity": "By-hand Home Assistant entity ID",
          "durationSeconds": "Length seconds",
          "windowSeconds": "Shut window seconds",
          "delaySeconds": "Waitin' delay seconds",
          "pinPolicy": "PIN rule",
          "allowCancel": "Let folks call off durin' da waitin' delay",
          "allowCancelHelp": "If da sensor flips back while waitin', da waitin' guard is called off. Not fer “Wakes up” an' “Opens”, 'cos buttons an' move-spotters settle on dere own.",
          "from": "From",
          "to": "To",
          "timezone": "Timezone",
          "blockTriggered": "Block while alarm is triggered",
          "blockTriggeredHelp": "Stops startin' a new guard ask durin' a live alarm.",
          "blockPending": "Block while alarm is hangin' on",
          "blockPendingHelp": "Stops pilin' Smart Guard asks on top o' entry or exit delay.",
          "blockSos": "Block durin' SOS / Duress",
          "blockSosHelp": "Emergency trouble stops auto guard asks.",
          "cooldownSeconds": "Cool-off seconds",
          "disarmBlockSeconds": "Wait after stand down (seconds)",
          "disarmBlockHelp": "Da sensor can't set da alarm so soon after a stand down, so comin' home don't set it again. 0 turns dis off.",
          "oncePerWindow": "Once per schedule window",
          "oncePerWindowHelp": "Stops da same trigger settin' guard over an' over in one schedule window."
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
        "sourceHelp": "Use trusted snitches dat show real someone-about or leavin'. Smart Guard sources shouldn't be snitches dat flap or trip by accident.",
        "triggers": {
          "becomesActive": "Wakes up",
          "becomesInactive": "Dozes off",
          "opens": "Opens",
          "closes": "Shuts",
          "activeFor": "Awake fer",
          "inactiveFor": "Snoozin' fer",
          "opensThenCloses": "Opens den shuts"
        },
        "triggerHelp": "Pick da snitch switch dat asks fer guard. Length triggers wait before sizin' up rules.",
        "pinPolicies": {
          "useAlarmSettings": "Use alarm knobs",
          "neverRequirePin": "No PIN, only if da engine allows",
          "requireConfirmation": "Ask ya to confirm"
        },
        "schedule": {
          "always": "Always awake",
          "scheduled": "Timed",
          "disabled": "Shut off"
        },
        "scheduleHelp": {
          "always": "Dis trigger can ask fer guard any time.",
          "scheduled": "Dis trigger only asks fer guard in da picked time window. Overnight ranges work.",
          "disabled": "Da trigger's saved but won't ask fer guard till switched on again."
        },
        "validation": {
          "sourceRequired": "Pick a source snitch or punch in a Home Assistant binary sensor entity."
        },
        "blockReasons": {
          "household_home": "Sumone's home",
          "household_unknown": "A house folk's spot is a mystery",
          "household_unavailable": "House whereabouts ain't about",
          "none": "Nuffin' blockin'",
          "allowed": "Allowed",
          "disabled": "Shut off",
          "feature_disabled": "Smart Guard shut off",
          "rule_disabled": "Rule shut off",
          "global_disabled": "Smart Guard shut off",
          "validation_failed": "Check failed",
          "schedule_disabled": "Schedule shut off",
          "schedule_inactive": "Outside schedule",
          "outside_schedule": "Outside schedule",
          "alarm_state_not_allowed": "Alarm state not allowed",
          "alarm_triggered": "Alarm is triggered",
          "alarm_pending": "Alarm is hangin' on",
          "sos_active": "SOS / Duress goin' on",
          "pending_rule_exists": "Anuvver Smart Guard ask is waitin'",
          "pending_exists": "Anuvver Smart Guard ask is waitin'",
          "cooldown_active": "Cool-off goin'",
          "already_fired_this_window": "Already ran dis schedule window",
          "already_ran_this_window": "Already ran dis schedule window",
          "zone_not_clear": "A turf dat must be clear is stirrin'",
          "clear_zone_active": "A turf dat must be clear is stirrin'",
          "sensor_not_clear": "A snitch dat must be clear is squealin'",
          "clear_sensor_active": "A snitch dat must be clear is squealin'",
          "entity_condition_failed": "Entity rule not met",
          "required_entity_inactive": "A needed entity is snoozin'",
          "required_entity_active": "An entity dat must snooze is awake",
          "motion_recently_detected": "Latest motion rule not met",
          "no_motion_window": "No-motion rule not met",
          "manual_disarm_block": "Blocked after by-hand stand down",
          "presence_home": "Whereabouts rule says sumone's home",
          "presence_away": "Whereabouts rule says everyone's away",
          "requires_confirmation": "Confirm needed",
          "pending_expired": "Da wait ended while Home Assistant was out cold",
          "confirmation_not_sent": "No phone could be asked",
          "dependency_suspended": "Paused: a sensor it uses was switched off or ripped out",
          "no_matching_rule": "No matchin' rule",
          "unknown_source": "Mystery source",
          "source_inactive": "Source is snoozin'",
          "trigger_not_matched": "Trigger rule not matched",
          "waiting_for_close": "Waitin' fer da shut",
          "rule_not_found": "Rule not found",
          "disarm_not_supported": "Smart Guard can't stand down",
          "invalid_alarm_action": "Duff guard doin'",
          "source_required": "Source needed",
          "invalid_schedule": "Duff schedule",
          "days_required": "Pick at least one day",
          "location_profile_disabled": "Phone leavin' profile shut off",
          "location_safety_ack_required": "Safety own-up needed",
          "location_entity_required": "Whereabouts entity needed",
          "location_invalid_entity": "Duff whereabouts entity",
          "location_state_unsafe": "Whereabouts state is a mystery or ain't about",
          "location_not_home_before_departure": "Entity weren't Home before leavin'",
          "location_not_away": "Entity ain't away from Home",
          "location_not_everyone_away": "Not everyone picked is away",
          "location_stale": "Whereabouts news is too old",
          "location_condition_failed": "A don't-set-guard rule is on",
          "location_episode_active": "A leavin' go is already waitin'",
          "location_episode_completed": "Dis leavin' go already ran",
          "location_alarm_not_disarmed": "Alarm is not disarmed",
          "user_absent": "Folk is marked Away"
        }
      },
      "locationAware": {
        "departureSystem": {
          "peerRefresh": "Ask uvver phones fer a fresh spot when sumone leaves",
          "peerRefreshHelp": "Guard-settin' waits up to 60 seconds after da grace time fer dere answers. Phones wiv spot updates off never get asked.",
          "createdOn": "Made on {name}",
          "unknownPhone": "a phone",
          "reportingOff": "Spot updates off",
          "reportingZones": "Zone updates only",
          "reportingInterval": "Updates every {minutes} min",
          "homeNetworks": "{count} home Wi-Fi nets",
          "departureGrace": "Leavin' range: {meters} m",
          "wifiArming": "Home Wi-Fi guardin'",
          "wifiArmingHelp": "{name} reports when it leaves yer home Wi-Fi. RUBISE still decides an' does every house check.",
          "wifiModes": {
            "wifi_and_location": "Wi-Fi an' spot (safest)",
            "wifi_or_location": "Wi-Fi or spot",
            "wifi_only": "Wi-Fi only"
          },
          "wifiGrace": "Minutes away from home Wi-Fi",
          "wifiOnlyWarning": "Wi-Fi drops fer all sorts, like a router restart or weak signal. Wiv Wi-Fi only, da grace time is yer only guard.",
          "wifiOnlyAck": "I get da risk o' settin' guard from Wi-Fi alone",
          "wifiOnlyAckRequired": "Confirm da Wi-Fi only warnin' before savin'.",
          "exempt": "Skips house check",
          "exemptLabel": "Set guard even if uvvers are home",
          "exemptHelp": "Skips da house check fer dis rule. Only use it fer Home or Night plans.",
          "exemptAck": "I get it: dis rule can set da alarm wiv folks inside",
          "exemptAckRequired": "Confirm da house check warnin' before savin'.",
          "householdTitle": "House check",
          "householdHelp": "Leavin' rules don't set guard while anyone else RUBISE tracks is home. Everyone watched by a rule counts, plus folks ya tick here.",
          "householdOffWarning": "Da house check is off: each rule sets guard on its own, even if sumone else is still home.",
          "unknownAsHome": "Count mystery-spot folks as home",
          "unknownAsHomeWarning": "If dis is on, a phone dat's off or offline blocks every leavin' rule.",
          "extraPeople": "Also count dese folks:",
          "state": {
            "home": "Home",
            "away": "Away",
            "unknown": "Dunno",
            "absent": "Away"
          }
        },
        "title": "Phone leavin' guard",
        "description": "Set da alarm, if ya like, when picked Home Assistant whereabouts entities leave Home. Dis uses Home Assistant's Home zone only.",
        "globalEnabled": "Switch on phone leavin' guard",
        "add": "Bung in phone guard profile",
        "minutes": "min grace",
        "graceRadiusSummary": "+ {distance} {unit} map margin",
        "episode": "Go",
        "resetEpisode": "Reset go",
        "testWouldArm": "Test would ask to set guard",
        "testWouldNotArm": "Test would not set guard",
        "testArmAccepted": "Test guard taken",
        "testArmFailed": "Test guard failed",
        "safetyNote": "Phone leavin' guard is extra an' careful. It never disarms, only stores GPS spots if ya turn dat on, an' checks da alarm is still disarmed before askin'.",
        "armOnlyWarning": "Dis bit only sets guard. It never disarms da alarm an' never skips da normal alarm pipe.",
        "policyHelp": "Specific person watches one picked folk. Any selected watches da first picked entity dat leaves Home. Everyone selected waits till all picked entities are away.",
        "behavior": {
          "autoArm": "Set guard by itself",
          "quickArmPrompt": "Send quick-guard shout",
          "monitorOnly": "Just watch",
          "help": "Pick what happens after da leavin' grace time ends an' all safety checks pass."
        },
        "noPresenceEntities": "No person or device_tracker entities found. Make a Home Assistant person or device tracker first.",
        "noNotificationDestination": "No shout gubbinz set up yet.",
        "safetyAckText": "Eyeball dis careful before switchin' on. Mystery or gone spot states fail shut, an' phones already away after restart do not set guard till dey come Home an' leave again.",
        "setupAndTest": "Set up & test",
        "setupPrimary": "Set up phone leavin' guard",
        "onboardingAction": "Bung in profile",
        "viewSetupSteps": "Peek setup steps",
        "warning": {
          "title": "Phone spot can lag",
          "body": "Phone Leavin' Guard leans on Home Assistant whereabouts news. Phones can lag background GPS news cuz o' battery, mobile data, operatin' system, or Companion App limits. Test wiv yer own phone before ya trust it.",
          "learnMore": "Open setup an' testin' guide",
          "dismissForever": "Wave off fer good",
          "dismissConfirmBody": "Hide dis Phone Leavin' Guard lag warnin'? Ya can show it again from Boss Tent > UI Settings."
        },
        "liveMap": {
          "action": "Live spot test",
          "actionShort": "Live test",
          "openForProfile": "Open live spot test fer dis profile",
          "title": "Live Home Zone Test",
          "description": "Check da Home Assistant Home zone an' live gubbin spots used by Phone Leavin' Guard.",
          "safetyNote": "Dis is a live peek only. It never changes da alarm state an' RUBISE does not store spot Old Scraps.",
          "trackedOnly": "Tracked gubbinz only",
          "allLocationDevices": "All HA gubbinz wiv a spot",
          "deviceScope": "Spot gubbin reach",
          "homeZone": "Home zone",
          "devices": "Gubbinz an' trackin' status",
          "available": "Ready",
          "unavailable": "Ain't About",
          "needsAttention": "Needs a lookin' at",
          "takeoverPending": "A hook-back from a diff'rent Home Assistant user got checked by dis gubbin on {{time}}. No power got moved. Eyeball da account an' yank dis sign-up if ya didn't expect it.",
          "roleRequestPending": "Asked job: {{role}}. Alarm buttons are paused till dis ask gets sorted in gubbin setup.",
          "denyRoleRequest": "Refuse job ask",
          "denyRoleConfirm": "Refuse da ask fer {{role}}? Da okayed job an' gubbin sign-up stay as dey are.",
          "orphanedTransport": "Da old Home Assistant mobile-app link couldn't be krumped by itself. It got no RUBISE power; chuck da old Home Assistant gubbin entry durin' upkeep.",
          "radius": "Radius",
          "sourceHomeAssistant": "From: Home Assistant",
          "centerConfigured": "Middle set",
          "coordinatesHidden": "Coordinates stay hid in RUBISE checks.",
          "homeZoneNeedsAttention": "Home Assistant ain't given a usable Home zone spot an' radius.",
          "liveDiagnosticOnly": "Live peek only",
          "diagnosticOnly": "Picture peek only. Home Assistant entity state still rules fer leavin' guard.",
          "coordinatesAvailable": "Coordinates ready",
          "coordinatesUnavailable": "Coordinates ain't about",
          "mapPreviewLimited": "Map peek limited",
          "nativeRendererUnavailable": "Built-in map drawer ain't about",
          "fallbackDiagram": "Home Zone Spot Sketch",
          "retryRenderer": "Try map drawer again",
          "copySafeDiagnostics": "Copy safe check notes",
          "copied": "Copied",
          "refreshState": "Freshen live state",
          "profileSelector": "Testin' profile",
          "allProfiles": "All profiles",
          "trackedByRubise": "Tracked by RUBISE",
          "trackedByProfile": "Tracked by {profile}",
          "diagnosticsOnly": "Checks only",
          "historicalSnapshot": "Old snapshot",
          "historicalDiagnosticSnapshot": "Old check snapshot. Home Assistant live state still rules.",
          "lastUpdated": "Last updated",
          "updatedSeconds": "Updated {seconds}s ago",
          "updatedMinutes": "Updated {minutes} min ago",
          "updatedHours": "Updated {hours} h ago",
          "updatedDays": "Updated {days} days ago",
          "unknownAge": "Last update a mystery",
          "accuracy": "Spot-on +/- {meters} m",
          "notStored": "Live spots only show in dis setup peek an' RUBISE does not store 'em.",
          "noProfiles": "No switched-on phone leavin' profiles set up yet.",
          "noEntities": "No spot-capable entities seen fer dis pick.",
          "noMarkerExplanation": "Leavin' guard can still use Home/Away, but no live marker's about.",
          "visualOnly": "Check sketch",
          "insideVisual": "Looks inside Home zone",
          "outsideVisual": "Looks outside Home zone",
          "mapUnavailable": "Map peek ain't about. Phone Leavin' Guard still works.",
          "diagnosticListAvailable": "Da live check list is still dere, an' no alarm doin' will run.",
          "readinessResult": "Readiness result",
          "simulationResult": "Leavin' pretend",
          "unnamedProfile": "No-name profile",
          "stale": "Stale",
          "states": {
            "home": "Home",
            "not_home": "Away",
            "away": "Away",
            "unknown": "Dunno",
            "unavailable": "Ain't About",
            "namedZone": "{state}"
          }
        },
        "status": {
          "noProfiles": "Off - no profiles",
          "paused": "Held up",
          "monitoring": "Watchin' {count} profiles"
        },
        "master": {
          "title": "Phone leavin' auto-doin'",
          "description": "When off, all phone leavin' profiles pause. By-hand alarm buttons an' saved profile knobs stay da same."
        },
        "readiness": {
          "ready": "Ready",
          "paused": "Held up",
          "needs_home_zone": "Needs a lookin' at",
          "needs_presence_entity": "Needs a lookin' at",
          "entity_unavailable": "Needs a lookin' at",
          "presence_stale": "Needs a lookin' at",
          "needs_notification_target": "Needs shout target",
          "coordinates_unavailable": "Map marker ain't about",
          "invalid_profile": "Needs a lookin' at",
          "condition_error": "Blocked",
          "blocked": "Blocked",
          "waiting_for_departure": "Waitin' on leavin'",
          "grace_active": "Grace time",
          "already_armed": "Skipped",
          "suppressed": "Hushed"
        },
        "readinessDescriptions": {
          "ready": "Da profile got what it needs fer a safe leavin' go.",
          "feature_disabled": "Phone leavin' auto-doin' or Smart Guard is paused.",
          "location_profile_disabled": "Dis profile is saved but shut off.",
          "needs_home_zone": "Home Assistant Home zone spot or radius ain't about.",
          "needs_presence_entity": "Pick a proper person or device_tracker entity.",
          "entity_unavailable": "Da picked whereabouts entity is a mystery or ain't about.",
          "presence_stale": "Da picked phone or folk ain't sent news lately.",
          "notification_target_required": "Pick at least one shout gubbin or mob before switchin' dis profile on.",
          "notification_target_unavailable": "Da set leavin' shout target got no switched-on gubbinz.",
          "coordinates_unavailable": "Dis tracker only shares zone state. Leavin' guard might still work, but no marker.",
          "invalid_profile": "Da profile's got missin' or duff knobs.",
          "condition_error": "A Do Not Arm rule couldn't be sized up.",
          "location_condition_failed": "A Do Not Arm rule is on.",
          "already_armed": "Da alarm is not disarmed, so no guard ask by itself.",
          "waiting_for_departure": "Da profile's waitin' fer a real Home to Away switch.",
          "already_away_no_episode": "Da picked entity's already away. Come Home, den leave again to start a new go.",
          "grace_active": "Leavin' got spotted an' da grace time's tickin'.",
          "suppressed": "By-hand stand down guard is hushin' anuvver guard ask fer dis leavin'.",
          "allowed": "Checks now passed.",
          "location_not_away": "Da picked entity ain't away from Home.",
          "location_not_everyone_away": "Not everyone picked is away yet.",
          "location_grace_radius_unavailable": "Da map margin peek needs live coordinates fer da picked tracker.",
          "location_within_grace_radius": "Da picked tracker looks inside da Home zone plus da check margin.",
          "location_stale": "Whereabouts news is too old.",
          "location_alarm_not_disarmed": "Da alarm is not disarmed.",
          "paused_alarm_not_disarmed": "Spot freshen is paused cuz da alarm is not disarmed. Checks carry on when it's disarmed.",
          "diagnostic_map_margin_only": "Da show margin is just fer looks. Home Assistant Home/Away still rules.",
          "stale_home_verification_disabled": "Stale-Home check is shut off fer dis profile.",
          "fresh_home": "Da picked phone or folk is Home an' dere news is fresh.",
          "stale_home": "Da picked phone or folk is still Home but ain't sent news lately.",
          "no_companion_refresh_target": "No fittin' Companion App shout gubbin set fer dis profile.",
          "multiple_companion_refresh_targets": "More dan one fittin' Companion App target found. Pick one shout target.",
          "stale_home_no_refresh_target": "Da Home news is stale, but RUBISE got no fittin' Companion App gubbin to ask fer fresh news.",
          "location_refresh_pending": "A spot freshen ask is already waitin' on an answer.",
          "location_refresh_cooldown": "A spot freshen got asked lately. RUBISE is waitin' before askin' again.",
          "location_refresh_no_timely_response": "Home Assistant took da freshen order, but no tracker news came in da quick window.",
          "location_refresh_command_received_no_tracker_yet": "Da phone seems to have got da freshen order, but Home Assistant ain't got fresh tracker news yet.",
          "location_refresh_phone_ack_no_tracker_update": "Da phone seems to have got da freshen order, but Home Assistant didn't get fresh tracker news before da late window shut.",
          "location_refresh_no_phone_ack": "RUBISE couldn't confirm da phone got da spot freshen order, an' no fresh tracker news came.",
          "location_refresh_no_response": "No fresh Home Assistant spot news came before da late window shut.",
          "location_refresh_no_response_final": "No tracker news came before da late window shut.",
          "location_refresh_request_failed": "Home Assistant turned away da Companion spot freshen ask.",
          "last_update_trigger_push_notification": "Da Companion App said a push-shout spot update trigger happened.",
          "last_update_trigger_observed": "Da Companion App last-update-trigger sensor changed after da freshen ask.",
          "tracker_updated_after_refresh": "Home Assistant updated dis tracker after da freshen ask.",
          "tracker_updated_still_home": "Da tracker updated after da ask an' is still Home.",
          "tracker_updated_away": "Da tracker updated after da ask an' is Away. A normal Home to Away switch is still needed to set guard.",
          "tracker_updated_unavailable": "Da tracker updated after da ask but is a mystery or ain't about.",
          "home_update_not_stale": "Da picked Home news ain't old enough to ask fer a stale-Home check.",
          "not_home": "Da picked phone or folk ain't Home right now.",
          "companion_location_refresh_unavailable": "Da Companion spot freshen adapter ain't about.",
          "quick_arm_device_required": "Pick da shout gubbin dat gets da Quick Arm ask.",
          "quick_arm_user_required": "Pick da RUBISE mob member okayed by dis no-PIN Quick Arm profile.",
          "quick_arm_no_pin_ack_required": "Own up to da no-PIN Quick Arm warnin' before switchin' dis profile on.",
          "quick_arm_prompt_failed": "RUBISE couldn't send da Quick Arm ask.",
          "monitor_only": "Dis profile notes da leavin' but sets no guard an' sends no button.",
          "stale_departure_episode": "Dis Quick Arm button don't match da leavin' go no more.",
          "user_absent": "Paused while dis folk's marked Away. It carries on by itself when da time away ends."
        },
        "map": {
          "title": "Home zone peek",
          "currentHomeZone": "Home zone now",
          "radius": "Radius: {radius} m",
          "homeZoneNeedsAttention": "Home zone needs a look. RUBISE can't safely use phone leavin' guard till Home Assistant has a good Home spot an' radius.",
          "liveLocationNote": "Live spots only show in dis setup peek an' RUBISE does not store 'em.",
          "coordinatesUnavailable": "Coordinates ain't about. Dis tracker only gives zone state.",
          "coordinatesUnavailableShort": "Map marker ain't about: dis tracker only gives zone state.",
          "lastUpdated": "Last updated",
          "updatedSeconds": "Updated {seconds}s ago",
          "accuracy": "Spot-on +/- {meters} m",
          "diagnosticOnly": "Da map's just a peek; Home Assistant entity state still rules fer auto-doin's.",
          "markerAvailable": "Map peek ready",
          "noSelectedTrackers": "No trackers picked yet."
        },
        "history": {
          "title": "Phone leavin' Old Scraps",
          "description": "Latest Phone Leavin' Guard picks, tracker news, freshen asks, grace times, an' guard results. Dis log is just checks an' never runs guard.",
          "unavailable": "Phone leavin' Old Scraps ain't about fer now.",
          "disabledNotice": "Phone Leavin' Old Scraps is paused. Phone Leavin' Guard works as normal, but new check goin's-on ain't noted.",
          "capacityWarning": "Old phone leavin' notes got tidied cuz da safety cap was hit.",
          "enabled": "Note Phone Leavin' Old Scraps",
          "enabledHelp": "Keeps a short check Old Scraps fer whereabouts changes, freshen asks, grace times, an' leavin' guard results.",
          "retention": "Keepin'",
          "retentionHelp": "Notes get tidied by demselves after da picked keepin' time.",
          "longRetentionConfirm": "Long keepin' can give away house habits an' grow storage fast. Crack on wiv dis keepin' time?",
          "days": "{count} day(s)",
          "coordinatePolicy": "Coordinate snapshots",
          "coordinatePolicyHelp": "Usual is none. Rough an' exact snapshots are extra trouble-chasin' data an' never show in bulk Old Scraps, shouts, or logs.",
          "exactCoordinatesConfirm": "Exact spot snapshots can give away house travel habits an' stay local till cleanup. Switch on exact coordinate keepin'?",
          "detailedUpdates": "Note full tracker updates",
          "detailedUpdatesHelp": "When on, useful tracker news gets kept on top o' da tally goin's-on.",
          "coordinateScope": "Coordinate grab reach",
          "profileSection": "Goin's-on Old Scraps",
          "profileSectionHelp": "Pick if dis profile notes extra tracker updates or overrides da boss coordinate snapshot rule.",
          "profileDetailedUpdates": "Note full updates fer dis profile",
          "profileDetailedUpdatesHelp": "Use dis to chase one phone or folk wivout full grabbin' fer every profile.",
          "profileCoordinatePolicy": "Profile coordinate snapshot rule",
          "profileCoordinatePolicyHelp": "Global uses da system-wide Phone Departure Activity History knob.",
          "clearConfirm": "Wipe Phone Leavin' Old Scraps? Alarm Old Scraps, shout Old Scraps, an' profile knobs ain't touched.",
          "retry": "Have Anuvver Go",
          "downloadSnapshot": "Download Old Scraps snapshot",
          "downloadSnapshotFailed": "Couldn't download da Phone Leavin' Old Scraps snapshot.",
          "downloadSnapshotPrivacy": "Dis check snapshot only holds da safe bulk view. Exact coordinates, PINs, tags, keys, shout tokens, an' raw tracker payloads ain't in it.",
          "clear": "Wipe Old Scraps",
          "open": "Open Old Scraps",
          "modalTitle": "Phone Leavin' Old Scraps",
          "modalDescription": "Eyeball latest tracker news, freshen asks, grace times, an' leavin' guard results wivout haulin' da full log on da main page.",
          "settings": "Old Scraps knobs",
          "advancedFilters": "Sifts",
          "calendarView": "Calendar view",
          "monthPrevious": "Last month",
          "monthNext": "Next month",
          "calendarUnavailable": "Calendar view ain't about fer now.",
          "coordinateMarker": "{count} spot",
          "selectedDay": "Picked day: {day}",
          "noActivityForDay": "No phone leavin' goin's-on noted fer dis day.",
          "lastActivity": "Last goin'-on",
          "noRecentActivity": "No goin's-on lately",
          "viewActivity": "Peek goin's-on",
          "closeDetail": "Shut da bits",
          "viewOnMap": "Peek on Home zone test map",
          "loadMore": "Haul in more",
          "noRecords": "No phone leavin' notes match dis view.",
          "unknownProfile": "Mystery profile",
          "noReason": "No extra why noted.",
          "coordinatesStored": "Coordinate snapshot kept",
          "coordinatesHidden": "No coordinate snapshot",
          "coordinatesHiddenHelp": "Coordinates are shut off fer dis note, not given by Home Assistant, or hid by rule.",
          "coordinateSnapshotVisible": "Coordinate snapshot only shows in dis bit view cuz it was clearly switched on.",
          "ranges": {
            "1": "Last 24 hours",
            "7": "Last 7 days",
            "30": "Last 30 days",
            "90": "Last 90 days"
          },
          "filters": {
            "timeRange": "Time range",
            "profile": "Profile",
            "entity": "Folk or tracker",
            "category": "Kind",
            "outcome": "How it ended",
            "detailLevel": "Bits",
            "coordinates": "Coordinates",
            "allProfiles": "All profiles",
            "allEntities": "All folks an' trackers",
            "allCategories": "All kinds",
            "allOutcomes": "All endings",
            "allDetails": "Short an' full",
            "allCoordinates": "All coordinate states",
            "withCoordinates": "Wiv coordinate snapshot",
            "withoutCoordinates": "Wivout coordinate snapshot",
            "clear": "Wipe sifts"
          },
          "summary": {
            "total": "{count} total",
            "success": "{count} success",
            "failure": "{count} failed",
            "blocked": "{count} blocked",
            "cancelled": "{count} called off",
            "with_coordinates": "{count} wiv coordinates"
          },
          "categories": {
            "tracker": "Tracker",
            "refresh": "Spot freshen",
            "episode": "Leavin' go",
            "grace": "Grace time",
            "arm": "Guard ask",
            "quick_arm": "Quick Arm",
            "profile": "Profile",
            "system": "Boss Tent"
          },
          "outcomes": {
            "success": "Nailed it",
            "failure": "Failed",
            "blocked": "Blocked",
            "skipped": "Skipped",
            "cancelled": "Called off",
            "info": "Da Gossip",
            "pending": "Hangin' on",
            "no_timely_response": "No quick answer",
            "no_response": "No answer"
          },
          "detailLevels": {
            "summary": "Tally",
            "detailed": "Full"
          },
          "coordinatePolicies": {
            "global": "Use da boss knob",
            "none": "Do not keep coordinates",
            "approximate": "Keep rough snapshots",
            "exact": "Keep exact snapshots"
          },
          "coordinateScopes": {
            "significant": "Big goin's-on only",
            "detailed": "Short an' full updates"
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
            "tracker_update_observed": "Tracker news spotted",
            "tracker_stale_detected": "Tracker went stale",
            "tracker_recovered": "Tracker came back",
            "wifi_hint_detected": "Wi-Fi leavin' whiff caught",
            "wifi_hint_ignored": "Wi-Fi leavin' whiff ignored",
            "location_refresh_planned": "Spot freshen planned",
            "location_refresh_preflight_blocked": "Spot freshen pre-check blocked",
            "location_refresh_requested": "Spot freshen asked",
            "location_refresh_accepted": "Spot freshen taken",
            "location_refresh_failed": "Spot freshen failed",
            "location_refresh_receipt_confirmed": "Spot freshen receipt confirmed",
            "location_refresh_command_accepted": "Spot freshen order taken",
            "location_refresh_command_failed": "Spot freshen order failed",
            "location_refresh_update_trigger_observed": "Spot update trigger spotted",
            "location_refresh_tracker_response_timely": "Quick tracker answer spotted",
            "location_refresh_tracker_response_late": "Late tracker answer spotted",
            "location_refresh_no_timely_response": "No quick answer",
            "location_refresh_no_response_final": "No answer before da late window shut",
            "location_refresh_command_received_no_tracker_yet": "Order got, waitin' on tracker",
            "location_refresh_phone_ack_no_tracker_update": "Phone said aye but tracker didn't update",
            "location_refresh_no_phone_ack": "No aye from da phone",
            "location_refresh_paused_alarm_not_disarmed": "Spot freshen paused cuz alarm is not disarmed",
            "location_refresh_response_fresh": "Fresh spot news spotted",
            "location_refresh_response_late": "Late spot news spotted",
            "location_refresh_no_response": "No spot freshen answer",
            "departure_episode_started": "Leavin' go started",
            "departure_grace_started": "Leavin' grace time started",
            "departure_grace_cancelled": "Leavin' grace time called off",
            "departure_grace_completed": "Leavin' grace time done",
            "quick_arm_prompt_sent": "Quick Arm ask sent",
            "quick_arm_action_used": "Quick Arm button used",
            "auto_arm_requested": "Guard asked by itself",
            "arm_request_accepted": "Guard ask taken",
            "arm_request_blocked": "Guard ask blocked",
            "arm_request_failed": "Guard ask failed",
            "arm_request_skipped_already_armed": "Guard ask skipped cuz alarm was already on guard",
            "profile_paused": "Profile paused",
            "profile_resumed": "Profile carryin' on",
            "profile_needs_attention": "Profile needs a look",
            "history_capacity_cleanup": "Old Scraps room cleanup"
          },
          "detailTitle": "Phone leavin' goin's-on bits",
          "detail": {
            "event": "Event",
            "time": "Time",
            "outcome": "How it ended",
            "profile": "Profile",
            "entity": "Folk or tracker",
            "state": "State change",
            "category": "Kind",
            "detailLevel": "How much bits",
            "reason": "Why",
            "coordinates": "Coordinate snapshot",
            "safeSummaryParams": "Safe tally data",
            "safeDiagnostics": "Safe checks",
            "privacyNote": "Dis view never keeps PINs, tags, keys, shout tokens, or raw tracker payloads. Coordinate snapshots only show when clearly switched on."
          }
        },
        "test": {
          "safeReadiness": "Run safe readiness test",
          "simulateDeparture": "Pretend leavin'",
          "noAlarmActionPerformed": "No alarm doin' was done.",
          "wouldRequest": "Test would ask to set guard",
          "wouldNotRequest": "Test would not set guard",
          "simulationComplete": "Pretend done",
          "simulationWouldArm": "RUBISE would ask fer {action}"
        },
        "setup": {
          "title": "Set up phone leavin' guard",
          "subtitle": "RUBISE uses Home Assistant's Home zone an' whereabouts entities. No outside map maker, an' it never disarms by itself.",
          "homeBoundary": "1. Yer Home edge",
          "homeBoundaryIntro": "RUBISE does not make its own map edge. It uses Home Assistant's Home zone middle an' radius, den watches da set folk or phone go Home to Away.",
          "openZoneSettings": "Open Home Assistant zone knobs",
          "zoneSteps": {
            "openSettings": "Open Home Assistant Settings.",
            "openZones": "Open Areas, labels & zones.",
            "selectHome": "Pick da Home zone.",
            "adjust": "Tinker da map spot, GPS coordinates, or radius if ya need.",
            "save": "Save, den come back to RUBISE an' freshen dis list."
          },
          "phoneTracking": "2. Set up phone spot trackin'",
          "phoneTrackingIntro": "To spot leavin' proper, Home Assistant gotta get background spot news from da phone.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Install an' sign in to da Home Assistant Companion App.",
          "iphoneAlways": "In iOS Settings, allow Location Access: Always.",
          "iphonePrecise": "Keep Precise Location on.",
          "androidTitle": "Android",
          "androidInstall": "Install an' sign in to da Home Assistant Companion App.",
          "androidAlways": "Allow spot all da time an' keep spot services on.",
          "androidBackground": "Switch on Background Location an' Zone Based Tracking in da Companion App.",
          "androidPrecise": "Keep precise spot on.",
          "androidSingleAccurate": "Switch on da Single Accurate Location sensor an' don't ask fer too spot-on.",
          "androidNotifications": "Let shouts through so da quiet spot-freshen order reaches da app.",
          "androidBattery": "Shut off battery savin' fer da Home Assistant app or set it unrestricted.",
          "androidBackgroundData": "Let da Home Assistant app use background mobile data.",
          "androidChecklist": "Android list",
          "iosChecklist": "iPhone / iPad list",
          "iosBackgroundRefresh": "Keep Background App Refresh on where ya can.",
          "iosNotifications": "Let da Home Assistant app shout ya.",
          "remoteAccess": "Check remote Home Assistant works away from Wi-Fi.",
          "remoteAccessWarning": "If news works on Wi-Fi but not away from it, check da Companion App external URL, Home Assistant Cloud or remote entry, mobile data okay, an' TLS/SSL links.",
          "confirmTracker": "Check da phone turns up in Home Assistant.",
          "mapPrivacy": "Leavin' guard can use Home/Away zone state. Exact coordinates only needed fer da live setup map marker.",
          "reliabilityRefresh": "Extra stale-Home check can ask a fittin' Companion App phone fer one fresh update when it seems stuck at Home. A freshen answer never sets da alarm by itself.",
          "refreshTroubleshooting": "Why freshen might not work",
          "refreshTroubleshootingIntro": "RUBISE can ask da Companion App fer a spot update. Da phone, its system, network, an' app okays might still refuse, lag, or skip it. RUBISE only acts after Home Assistant gets a fresh tracker state.",
          "refreshTarget": "Freshen order target",
          "refreshTargetUnavailable": "No fittin' Companion App notify target found fer dis profile.",
          "refreshWatchedEntities": "Tracker answer watched",
          "refreshWatchedUnavailable": "No freshen-able tracker found yet.",
          "directServiceIntro": "To check if Home Assistant Companion itself answers, run dis from Home Assistant Developer Tools -> Services:",
          "directServiceAfter": "After runnin' it, check if da device tracker updates, da Companion last update trigger goes to Push Notification, an' da phone reaches Home Assistant away from Wi-Fi.",
          "directServiceNeedsProfile": "Make or pick a profile to get an exact Home Assistant service call fer its phone target.",
          "personSetup": "3. Make or check a Home Assistant Person",
          "personIntro": "A Home Assistant Person is best when one house folk got more dan one tracker. Fer straight phone leavin', ya can also pick one device_tracker.",
          "openPeopleSettings": "Open Home Assistant People knobs",
          "personCaution": "Heads up: if a Person holds a sit-still tracker like Wi-Fi or router, Home Assistant might keep 'em Home longer dan da phone GPS would.",
          "createProfile": "4. Pick when RUBISE asks fer guard",
          "createProfileIntro": "Pick da trigger style dat fits yer house habits.",
          "specificExample": "Da picked folk leaves Home, grace time ends, den RUBISE asks fer Guard, Mob Out. Uvver house folks don't block dis unless added as Do Not Arm rules.",
          "anyExample": "Da first picked folk or phone to leave Home can start da profile.",
          "everyoneExample": "RUBISE waits till everyone picked is away before startin' da grace time.",
          "anyWarning": "Any picked folk can set guard while sumone else is still home. Go careful.",
          "safetyBehavior": "5. What happens after a phone leaves",
          "lifecycle": "Phone's Home -> phone leaves Home Assistant Home zone -> grace time starts -> RUBISE checks safety -> RUBISE asks fer normal guard once.",
          "graceExplanation": "Grace time: waits before settin' so a short hop out or quick trip back don't set da alarm. Extra stale-Home check can ask a fittin' Companion App phone fer one fresh update, but only a real Home to Away switch can start guard.",
          "alreadyArmedProtection": "Already-on-guard rule: RUBISE only asks fer guard by itself while da alarm is Disarmed.",
          "manualDisarmProtection": "By-hand stand down rule: after leavin' guard, a by-hand stand down stops anuvver go till da folk comes Home an' leaves again.",
          "safeTest": "6. Test before real guardin'",
          "realWorldTest": "Careful real-world test",
          "realSteps": {
            "enableAfterSafe": "Only switch dis on after safe tests pass.",
            "shortGrace": "Set a short grace time fer now, like 1 minute.",
            "disarmed": "Make sure da alarm is disarmed an' ya can stand down normal.",
            "leave": "Leave da Home zone wiv da picked phone.",
            "confirm": "Wait outside da Home zone till grace time ends an' check RUBISE asks fer da picked guard plan.",
            "disarm": "Come back or use an okayed by-hand key to stand down.",
            "noSecondArm": "Check no second guard ask happens while da phone stays away."
          },
          "realCaution": "Don't run a real leavin' test while sumone might get a fright from da alarm.",
          "troubleshooting": "7. Usual troubles"
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "Phone never leaves Home",
            "body": "Check background spot okay, Companion App spot trackin', Android Zone Based Tracking, iPhone Always an' Precise Location, da picked entity, an' if Home Assistant gets news while da phone's away."
          },
          "markerMissing": {
            "title": "Phone marker don't show on map",
            "body": "Da tracker might send zone names only, not exact coordinates. Leavin' guard can still use Home/Away."
          },
          "personStaysHome": {
            "title": "Folk stays Home after phone leaves",
            "body": "Da Person might use a sit-still tracker like Wi-Fi, Bluetooth, or router. Pick da phone device_tracker straight fer phone-own leavin'."
          },
          "needsAttention": {
            "title": "Profile shows Needs a look",
            "body": "Open da profile status bits. RUBISE shows da exact trouble, like missin' or gone entity, stale news, no Home zone, duff rule, or alarm state not fit."
          },
          "didNotArm": {
            "title": "It didn't set guard",
            "body": "Check a real Home to Away switch happened after RUBISE started, grace time ended, da alarm was Disarmed, no Do Not Arm rule matched, spot news was fresh, an' da picked plan passed normal checks."
          }
        },
        "empty": {
          "title": "No phone leavin' profiles yet.",
          "description": "Add a profile to ask fer guard after a picked phone or folk leaves Home."
        },
        "dialog": {
          "add": "Bung in phone leavin' guard",
          "edit": "Tinker phone leavin' guard",
          "subtitle": "Use Home Assistant person or device_tracker entities to ask fer guard after leavin'. RUBISE does not store spot values."
        },
        "sections": {
          "departure": "Leavin' trigger",
          "armRequest": "Guard ask",
          "notificationRouting": "Shout routin'",
          "conditions": "Don't set guard when"
        },
        "fields": {
          "name": "Profile name",
          "enabledHelp": "Shut-off profiles stay saved but don't ask fer guard.",
          "triggerPolicy": "Trigger rule",
          "entities": "Whereabouts entities",
          "primaryEntity": "One folk",
          "behavior": "After leavin' grace time",
          "targetArmMode": "Wanted guard plan",
          "quickArmDevice": "Quick Arm shout gubbin",
          "chooseNotificationDevice": "Pick shout gubbin",
          "quickArmDeviceHelp": "Da leavin' ask only goes to dis set shout gubbin.",
          "primaryNotificationTarget": "Main shout target",
          "notificationGroups": "Shout mobs",
          "quickArmAuthentication": "Quick Arm proof",
          "assignedUser": "Given RUBISE mob member",
          "chooseUser": "Pick mob member",
          "assignedUserHelp": "Needed fer no-PIN Quick Arm so okays can be checked wivout guessin'.",
          "blockedResultRoute": "Shout when guard ask gets blocked",
          "graceMinutes": "Grace time minutes",
          "graceRadiusEnabled": "Show check map margin",
          "graceRadiusDistance": "Map show margin",
          "graceRadiusUnit": "Unit",
          "graceRadiusHelp": "Just fer lookin'. Home Assistant state still says Home or Away; dis margin never okays guard.",
          "recentUpdateHours": "Latest news window hours",
          "requireRecentUpdate": "Need fresh whereabouts news",
          "requireRecentUpdateHelp": "Blocks guard if picked whereabouts entities ain't updated lately.",
          "requireConfirmedLocation": "Wait fer a confirmed spot before settin' guard",
          "requireConfirmedLocationHelp": "When off, RUBISE sets guard when da countdown ends, even if dis phone can't send a fresh spot. A home report still calls it off.",
          "manualDisarmSuppression": "Hush after by-hand stand down",
          "manualDisarmSuppressionHelp": "After dis profile sets guard, it won't again till da leavin' entity comes Home an' leaves again.",
          "safetyAcknowledged": "I get it: dis can set da alarm when picked phones leave Home."
        },
        "reliability": {
          "title": "Spot trustiness",
          "description": "Extra checks fer phones dat seem stuck at Home cuz Home Assistant ain't had fresh news. Dese checks never set guard by demselves.",
          "summary": "stale check {minutes} min",
          "staleHomeVerification": "Check stale Home news",
          "staleHomeHelp": "When da picked phone's still Home but ain't updated lately, RUBISE can ask one fittin' Companion App gubbin fer a fresh spot.",
          "maxHomeAgeMinutes": "Most Home news age (minutes)",
          "minRefreshIntervalMinutes": "Least freshen gap (minutes)",
          "responseWindowSeconds": "Answer window (seconds)",
          "lateWindowMinutes": "Late answer window (minutes)",
          "wifiHint": "Use Wi-Fi drop as a freshen whiff",
          "wifiHintHelp": "Extra hint only. A Wi-Fi state change might ask fer a fresh phone update, but it never counts as leavin'.",
          "wifiStatusEntity": "Wi-Fi status entity",
          "wifiHintNotice": "Use a binary sensor or helper showin' Wi-Fi link state. Dis never triggers guard.",
          "notifyOnStale": "Shout when Home news goes stale",
          "notifyOnRefreshFailure": "Shout when a freshen ask fails",
          "notifyOnRecovery": "Shout when a stale tracker comes back",
          "requestLocationUpdate": "Ask fer phone spot update",
          "fullTestAction": "Run full Companion spot freshen test",
          "fullTestRunning": "Runnin' full freshen test. Can wait up to {seconds}s fer a quick tracker answer.",
          "target": "Target: {target}",
          "commandLabel": "Order: {command}",
          "stagePreflight": "Pre-check",
          "stageNotify": "Notify service call",
          "stageReceipt": "Companion receipt",
          "stageUpdateTrigger": "Last update trigger",
          "stageTracker": "Tracker update",
          "stageResult": "How it went",
          "stagePassed": "Passed",
          "notifyAccepted": "Taken by Home Assistant through {service}.",
          "receiptRequested": "Receipt asked. Shout Old Scraps will show if a Companion receipt event matched dis order.",
          "receiptNotRequested": "No receipt asked fer dis target.",
          "triggerEntitiesWatched": "{count} maybe last-update-trigger sensor(s) watched.",
          "triggerUnavailable": "No Companion last-update-trigger sensor safely hooked to dis profile.",
          "trackerTimely": "Tracker updated in da quick window after {seconds}s.",
          "trackerLate": "Tracker updated late after {seconds}s.",
          "noTimelyResponse": "No tracker news in {seconds}s. Late answers still watched.",
          "noResponse": "No tracker news came before da {minutes} minute late window shut.",
          "waitingForTracker": "Waitin' up to {seconds}s fer quick tracker news.",
          "watchedTrackers": "Watched tracker answer entities: {entities}",
          "testAction": "Test trustiness",
          "testResult": "Trustiness test",
          "refreshResult": "Spot freshen ask",
          "refreshRequested": "Companion spot update asked. Waitin' up to {seconds}s fer quick tracker news; late answers still get matched after.",
          "diagnosticOnly": "A freshen result is just a check. Settin' guard still needs a normal Home to Away switch."
        },
        "quickArm": {
          "title": "Quick Arm shout",
          "description": "Send da leavin' folk a shout button instead o' settin' guard by itself.",
          "requirePin": "Need PIN",
          "noPin": "No PIN needed",
          "noPinWarning": "No-PIN Quick Arm lets dis gubbin ask fer da picked guard plan wivout a PIN. Only use on a trusted own gubbin.",
          "noPinAck": "I get it: dis trusted gubbin can ask fer dis guard plan wivout a PIN durin' da leavin' go."
        },
        "notificationRouting": {
          "title": "Shout routin'",
          "description": "Pick where RUBISE sends Quick Arm asks an' leavin' guard results fer dis profile.",
          "required": "Dis profile needs a shout target before it can be switched on.",
          "help": "Automatic Arm an' Quick Arm profiles always shout da hit leavin' gubbin or picked route. Monitor-only profiles can stay quiet.",
          "enabledDevices": "switched-on gubbinz"
        },
        "confirmation": {
          "title": "Guard confirm",
          "description": "Pick who hears da result after a leavin' guard ask works or gets blocked.",
          "phoneArmingDevices": "All phones wiv phone guard",
          "initiatorOnly": "Leavin' or startin' gubbin only",
          "initiatorPlusSelected": "Leavin' or startin' gubbin plus picked folks",
          "selectedRecipients": "Picked folks only",
          "allEnabledDevices": "All switched-on shout gubbinz"
        },
        "blockedRoute": {
          "off": "Off",
          "initiatorOnly": "Leavin' or startin' gubbin only",
          "fallback": "Picked backup folks"
        },
        "units": {
          "meters": "Metres",
          "feet": "Feet",
          "metersShort": "m",
          "feetShort": "ft"
        },
        "policies": {
          "specificPerson": "One folk leaves",
          "anySelected": "Any picked folk leaves",
          "everyoneSelected": "Everyone picked is away"
        },
        "conditions": {
          "help": "Dese extra safety knobs are apart from da leavin' trigger. If a rule can't be sized up, da profile don't set guard.",
          "add": "Bung in rule",
          "entity": "Entity ID",
          "operator": "Operator",
          "value": "Value",
          "operators": {
            "stateEquals": "State is same as",
            "stateNotEquals": "State is not same as",
            "stateIn": "State is one of",
            "numericAbove": "Number state above",
            "numericBelow": "Number state below",
            "isUnknown": "Is a mystery",
            "isUnavailable": "Ain't about"
          }
        },
        "validation": {
          "entityRequired": "Pick at least one person or device tracker.",
          "primaryRequired": "Pick da one folk to watch.",
          "safetyAckRequired": "Own up to da safety note before switchin' dis profile on.",
          "notificationTargetRequired": "Pick at least one shout gubbin or mob fer dis leavin' profile.",
          "quickArmDeviceRequired": "Pick da shout gubbin dat gets da Quick Arm ask.",
          "quickArmUserRequired": "Pick da RUBISE mob member fer no-PIN Quick Arm.",
          "quickArmNoPinAckRequired": "Own up to da no-PIN Quick Arm warnin' before savin'."
        },
        "pausedAbsent": "Paused: away"
      },
      "vacation": {
        "title": "Holiday schedules",
        "haTime": "HA time",
        "browserTime": "Browser time",
        "timezoneMismatch": "Time zones differ — schedule times get read in Home Assistant time.",
        "schedulerStatus": "Scheduler",
        "schedulerActive": "awake",
        "schedulerDisabled": "shut off",
        "registeredSchedules": "signed-up schedules",
        "invalidSchedulesWarning": "{{count}} duff schedule(s) ain't signed up.",
        "addSchedule": "Bung in holiday schedule",
        "editSchedule": "Tinker schedule",
        "empty": {
          "title": "No holiday schedules yet.",
          "description": "Make a simple schedule to flick lights or switches on while yer away."
        },
        "name": "Schedule name",
        "enabled": "Switched on",
        "enabledHelp": "Lets dis holiday schedule run at its set time.",
        "enabledBadge": "Switched on",
        "disabledBadge": "Shut off",
        "controls": "Buttons",
        "scheduleControls": "Schedule buttons",
        "scopeAndControl": "Reach an' control",
        "manualOn": "By-hand on",
        "manualOnHelp": "By-hand holiday mode fer dis schedule. It does not shut off timed runs.",
        "requireVacationMode": "Need Holiday plan",
        "requireVacationModeHelp": "When on, dis schedule only runs while da alarm's guardin' gone raidin'.",
        "scope": "Reach",
        "manualSimulation": {
          "label": "By-hand holiday pretend",
          "description": "Switches dis schedule on right now fer by-hand sumone's-home pretendin' or testin'. Set start an' end times still work.",
          "help": "Runs dis holiday schedule like it's live now. Handy fer sumone's-home pretendin' or testin'. Set start an' end times still work.",
          "badge": "By-hand pretend",
          "on": "By-hand pretend on",
          "off": "By-hand pretend off"
        },
        "onlyVacationMode": {
          "label": "Only run in Holiday plan",
          "description": "When on, dis schedule only runs while da alarm is guardin' gone raidin'. Shut off if ya want da same sumone's-home routine even when Holiday plan ain't on.",
          "badge": "Holiday plan only"
        },
        "days": "Days",
        "everyDay": "Every day",
        "startTime": "Start time",
        "endTime": "End time",
        "startAction": "Start doin'",
        "startActions": "Start doin's",
        "endActions": "End doin's",
        "actionsHelp": "Start doin's run at da start time. End doin's run only when an end time's set.",
        "endActionsHelp": "End doin's run at da end time. Leave empty to let RUBISE work out safe opposites where it can.",
        "endActionHelp": "End doin's only run when da schedule got a clear end doin'.",
        "test": "Test",
        "nextRun": "Next",
        "nextRunNone": "No next run",
        "lastRun": "Last",
        "neverRun": "Never ran",
        "lastResult": "Last result",
        "errors": {
          "scheduleFailed": "Schedule failed."
        },
        "status": {
          "completed": "Done",
          "disabled": "Shut off",
          "invalid": "Duff",
          "no_action": "No doin'",
          "scheduled": "Timed"
        },
        "validation": {
          "nameRequired": "Schedule name needed",
          "daysRequired": "Pick at least one day",
          "invalidTime": "Punch in a proper time",
          "actionRequired": "Pick a doin' target an' service"
        }
      },
      "manualOn": "By-hand ON",
      "fields": {
        "label": "Tag",
        "triggerWhenAlarmStateIs": "Trigger when alarm state is:",
        "triggerWhenSensorAlertFires": "When a Snitch Yell fires:",
        "offTime": "Off time",
        "activeDays": "Live days",
        "onlyVacationMode": "Only live in Holiday plan",
        "manualOverrideActive": "By-hand override goin'",
        "manualOverrideHelp": "Makes on-doin's fire right away whatever da alarm state. Handy fer testin'.",
        "onTimeActions": "On-time doin's (off-time flips turn_on -> turn_off by itself):"
      },
      "tags": {
        "help": "Scan a tag wiv a phone or an Alarm Panel ta use it. A tag never proves who scanned it, so standin' down gets checked same as da Stand Down button.",
        "empty": "No tags yet. Bung one in for da front gate, da bunk or da garage.",
        "add": "New tag",
        "neverUsed": "Never used",
        "lastUsed": "Last used: {{details}}",
        "alarmNone": "Leave it be",
        "alarmSwitch": "Arm when off, stand down when on",
        "alarmMode": "Arm in dis guard plan",
        "actionsAfterAlarm": "Extra doin's dat run after da alarm says yes.",
        "homeAssistant": "Kick off Home Assistant automations too",
        "homeAssistantHelp": "Home Assistant gets a tag wiv dis name for yer automations.",
        "who": "Who can use it",
        "onPanel": "On an Alarm Panel",
        "ask": "Ask who it is",
        "anyone": "Any git",
        "onPanelHelp": "Armin' an' standin' down always need a PIN or a personal tag.",
        "anyoneWarning": "Any git at da panel can run dese doin's, an' one of 'em opens summat or runs a script.",
        "people": "Only dese mob members",
        "devices": "Only on dis gear",
        "noneIsAll": "Pick none ta let 'em all in.",
        "when": "When it works",
        "onlyBetween": "Only between dese times",
        "ends": "Stop after a date",
        "lastDay": "Last day",
        "pause": "Wait between scans (seconds)",
        "link": "Da tag",
        "linkRubise": "RUBISE sticker or label",
        "linkScanned": "A sticker or code ya already had",
        "linkHomeAssistant": "Home Assistant tag “{{name}}”",
        "replace": "Swap a lost tag",
        "replaceBody": "Da old sticker or label stops workin' when ya save. Write or print a new one after dat.",
        "label": "Sticker an' label",
        "nothing": "Bung in a doin', or pick wot da alarm does.",
        "start": {
          "title": "Start wiv",
          "good_night": "Night night",
          "leaving": "Leavin' da camp",
          "home": "I'z home",
          "lights": "Lights",
          "garage": "Garage"
        },
        "nextScan": "On da next scan",
        "nextScanHelp": "Bung doin's in 'ere an' da tag takes turns: one scan runs da doin's above, da next scan runs dese.",
        "whenDisarming": "When it stands down",
        "whenDisarmingHelp": "Leave it empty ta run da same doin's as when it arms.",
        "notify": "Tell da bosses when it's used",
        "notifyHelp": "Dere phones get a yell wiv da tag's name, who used it an' where.",
        "readers": "At dese key sniffers too",
        "readersHelp": "If da tag arms, stands down, opens summat or asks who it is, dat git scans dere own tag or finger at da sniffer right after.",
        "labelHelp": "Print dis code an' stick it where ya'll use it. Want an NFC sticker instead? Open da tag in da app under Tools > Tags.",
        "personalNote": "Tags dat show who sumwun is are in Da Key Hoard.",
        "openCredentialManager": "Open Da Key Hoard"
      }
    },
    "configLock": {
      "saving": "Nailin' it down...",
      "lockNow": "Lock now",
      "editHistory": "Latest changes",
      "setupCodeUnavailable": "Da reset's already done. Its setup code can't be shown again; start a new reset if ya need.",
      "runtimeDegraded": "Saved; puttin' it live failed.",
      "useCurrent": "Use da one now",
      "applyMine": "Use mine",
      "auditPending": "Change done; goin's-on notin' is waitin' on rescue. Do not do it again.",
      "editingUntil": "Tinkerin' unlocked till {{time}}",
      "status": {
        "enabled": "Switched on",
        "disabled": "Shut off",
        "passwordSet": "Admin PIN or setup password",
        "adminPinOnly": "Admin PIN only"
      },
      "dialog": {
        "title": "Okay setup change",
        "description": "Setup Lock is on. Punch in an admin PIN or da Config Lock password to do dis one change.",
        "placeholder": "Admin PIN or Config Lock password",
        "authorize": "Okay change",
        "invalidSecret": "Dat admin PIN or Config Lock password wasn't taken.",
        "lockedOut": "Setup changes locked fer {{seconds}} seconds after duff goes."
      },
      "system": {
        "title": "Setup Lock",
        "heading": "Need okay fer every setup change",
        "description": "When on, da panel stays seen, but each save, krump, pairin' okay, haul in, reset, or setup change needs an admin PIN or Config Lock password. Dis does not unlock a session.",
        "passwordStatus": "Okayin' way",
        "lastAuthorized": "Last okayed change",
        "lockoutUntil": "Setup changes are locked till {{time}} after failed okay goes.",
        "noAuthorizer": "Make a switched-on admin PIN or set a Config Lock password before switchin' on.",
        "enable": "Switch on Config Lock",
        "disable": "Shut off Config Lock",
        "setPassword": "Set setup password",
        "changePassword": "Swap setup password",
        "adminPin": "Admin PIN",
        "password": "Setup password",
        "confirmPassword": "Confirm password",
        "editor": {
          "enable": "Punch in an admin PIN. Ya can also set a Config Lock password fer later changes.",
          "disable": "Punch in an admin PIN to shut off Config Lock. Da extra setup password alone can't shut it off.",
          "change_password": "Punch in an admin PIN, den set a new Config Lock password. Leave da password blank to use admin PIN only."
        },
        "errors": {
          "adminPinRequired": "Punch in an admin PIN.",
          "passwordMismatch": "Da password confirm don't match."
        }
      }
    },
    "backup": {
      "title": "Backup / Restore",
      "heading": "Backup / Restore Helper",
      "description": "Ship out a safe RUBISE Home Alarm backup, check a hauled-in one, size it up 'gainst dis system, an' bring back picked bits on purpose.",
      "safety": {
        "title": "Safety",
        "summary": "Secrets left out by usual. Restore needs Config Lock okay when Config Lock is on.",
        "ready": "Ready: alarm an' safety jobs are loafin'.",
        "blocked": "Blocked: {{blockers}}."
      },
      "actions": {
        "createBackup": "Make backup",
        "importBackup": "Haul in / size up backup",
        "download": "Download backup",
        "validate": "Check backup",
        "compare": "Size up 'gainst setup now",
        "previewRestore": "Peek restore",
        "applyRestore": "Apply restore"
      },
      "export": {
        "scope": "Backup reach",
        "name": "Backup name",
        "namePlaceholder": "Before big setup change",
        "note": "Note if ya like",
        "notePlaceholder": "Say why dis backup got made",
        "customSectionsHelp": "Pick exactly which setup bits to take."
      },
      "exportScope": {
        "full": "Whole backup",
        "core": "Main alarm setup",
        "rfBridge": "RF Bridge only",
        "notifications": "Da Shoutin'",
        "recipes": "Cunnin' Plans",
        "sosDuress": "SOS / Duress, Oi!",
        "esphomeManager": "ESPHome Tinkerin'",
        "mqtt": "MQTT",
        "ui": "Panel an' card looks",
        "auditLog": "Setup Audit Log",
        "custom": "Own bits"
      },
      "exportScopeDescriptions": {
        "full": "Takes all supported setup bits wiv touchy secrets chucked.",
        "core": "Mob, key hook-back notes, turf, plans, an' looked-after snitches.",
        "rfBridge": "Paired RF snitches, pairin' notes, an' RF Bridge knobs.",
        "notifications": "Shout gubbinz, mobs, rules, Snitch Yells, an' message moulds.",
        "recipes": "Alarm reactions, schedules, doin' targets, an' smart-guard triggers.",
        "sosDuress": "SOS / Duress knobs an' sources.",
        "esphomeManager": "ESPHome Tinkerin' an' builder setup.",
        "mqtt": "MQTT bridge setup wivout secrets.",
        "ui": "Alarm Card, history panel, tongue, clock, an' compat look knobs.",
        "auditLog": "Stashed setup audit notes. Not in normal backups unless picked.",
        "custom": "Only da bits picked below."
      },
      "sections": {
        "users": "Da Mob",
        "credentials": "Key hook-back notes",
        "zones": "Our Turf",
        "modes": "Guard Plans",
        "sensors": "Da Snitches",
        "sensorAlerts": "Snitch Yells",
        "notifications": "Da Shoutin'",
        "notificationTemplates": "Shout moulds",
        "recipes": "Cunnin' Plans",
        "smartArmTriggers": "Smart-guard triggers",
        "sosDuress": "SOS / Duress, Oi!",
        "rfBridge": "RF Bridge Gubbinz",
        "esphomeManager": "ESPHome Tinkerin'",
        "mqtt": "MQTT",
        "alarmCard": "Da Big Alarm Slab",
        "history": "Old Scraps",
        "guidedTest": "Run guided alarm test",
        "auditLog": "Setup Audit Log",
        "deviceCapabilities": "Gubbin smarts",
        "mobileApp": "Mobile app notes (sign up again needed)",
        "system": "Boss Tent",
        "escalation": "Gettin' louder",
        "resourceLifecycle": "Resource life (chucked an' brought-back bits)"
      },
      "options": {
        "includeHistory": "Take goin's-on/Old Scraps notes",
        "includeSosIncidents": "Take SOS trouble screen notes",
        "includeRfEvidence": "Take RF Bridge proof an' pairin' checks",
        "includeAuditLog": "Take Setup Audit Log",
        "includeHistoryDetail": "Adds kept goin's-on, alarm trouble, shout delivery, an' coordinate-free leavin' Old Scraps.",
        "includeAuditDetail": "Adds da blacked-out boss setup audit bit.",
        "includeSosDetail": "Adds kept trouble notes after carry-safe secret siftin'.",
        "includeRfDetail": "Adds kept pairin' checks an' RF bursts.",
        "includeHashedCredentials": "Take safe hashed mob PIN keys",
        "hashedCredentialsWarning": "Only take hashed mob PINs when movin' between systems ya trust. Plain PINs, Config Lock passwords, tokens, an' raw keys never ship out.",
        "secretSafety": "Carry-about backups leave out PIN hashes, Config Lock secrets, key hashes, tokens, live state, trouble, an' spot data. Key notes come back shut off an' gotta be hooked again."
      },
      "import": {
        "file": "Carry-about backup file",
        "fileHelp": "Pick a RUBISE .rubisebackup stash. Its list, bits, checksums, an' safety limits get checked before sizin' up.",
        "pasteJson": "Paste backup JSON",
        "placeholder": "Paste backup JSON here..."
      },
      "summary": {
        "valid": "Backup stash is good",
        "invalid": "Backup stash needs a look",
        "created": "Made: {{time}}",
        "warnings": "Warnin's",
        "errors": "Cock-ups",
        "counts": {
          "users": "Da Mob",
          "zones": "Our Turf",
          "managedSensors": "Looked-after snitches",
          "rfBridgeSensors": "RF Bridge snitches",
          "notificationDevices": "Shout gubbinz",
          "notificationRules": "Shout rules",
          "notificationTemplates": "Shout moulds",
          "recipes": "Cunnin' Plans",
          "sosSources": "SOS sources",
          "esphomeDevices": "ESPHome gubbinz",
          "auditEntries": "Audit notes",
          "registeredActionTargets": "Signed-up doin' targets"
        }
      },
      "compare": {
        "ready": "Restore peek ready",
        "blocked": "Restore peek found blockin' squabbles",
        "description": "Eyeball changed bits before applyin' a restore.",
        "revisionBound": "Dis restore plan is tied to da setup now an' runs out after 15 minutes.",
        "diff": "{{added}} added · {{changed}} changed · {{removed}} chucked",
        "status": {
          "missing": "Missin'",
          "unchanged": "Same as before",
          "changed": "Swapped",
          "added": "Added"
        }
      },
      "restore": {
        "title": "Restore backup",
        "description": "Pick bits, peek changes, an' type RESTORE before applyin'. Da restore only updates setup after dis clear confirm.",
        "sectionsHelp": "Pick bits to restore. Leave risky ones unticked if ya only need part o' da backup.",
        "confirmationRequired": "Type RESTORE before applyin' dis backup.",
        "mode": {
          "label": "Restore way",
          "selective": "Picky swap",
          "mergeSafe": "Merge safe",
          "fullReplace": "Full swap"
        },
        "modeDescriptions": {
          "selective": "Swap only da picked bits from da backup.",
          "mergeSafe": "Add missin' fittin' things an' block known squabbles.",
          "fullReplace": "Swap da picked bits just as kept in da backup."
        },
        "confirm": {
          "label": "Confirm",
          "placeholder": "Type RESTORE",
          "description": "Dis stops oopsie restores. Live alarm ways ain't changed straight by da backup helper."
        }
      },
      "results": {
        "exportReady": "Backup download's ready.",
        "fileLoaded": "Hauled in {{name}}.",
        "restoreComplete": "Restore done fer {{count}} bit(s).",
        "restoreCleanupWarning": "Restore done. Some follow-up storage work needs a look."
      },
      "errors": {
        "requestFailed": "Backup ask failed.",
        "exportMissingBackup": "Da ship-out answer had no backup.",
        "fileReadFailed": "Couldn't read da picked backup file.",
        "archiveRequired": "Pick a .rubisebackup file first.",
        "archiveTooLarge": "Da picked backup is over da 10 MB limit.",
        "previewRequired": "Peek da restore again before applyin' it.",
        "backupJsonRequired": "Pick or paste a backup JSON file.",
        "invalidJson": "Backup JSON is duff.",
        "noRestoreSections": "Pick at least one bit to restore."
      },
      "recovery": {
        "title": "Local rescue snapshots",
        "description": "Secret, exact same-install snapshots. Dey never leave Home Assistant an' can't be downloaded.",
        "empty": "No local rescue snapshots ready.",
        "confirmation": "Type CREATE fer a new snapshot, or RESTORE fer da picked one",
        "create": "Make local snapshot",
        "restore": "Restore picked snapshot",
        "createConfirmation": "Type CREATE to make a local rescue snapshot.",
        "restoreConfirmation": "Pick a snapshot an' type RESTORE to rescue it.",
        "created": "Local rescue snapshot made.",
        "restored": "Local rescue snapshot restored."
      }
    },
    "fingerprintVault": {
      "title": "Thumbprint vault rescue",
      "description": "Rescue reusable Grow module okay stuff apart from plain carry-about backups.",
      "warning": "Dis stuff can okay guarded thumbprint modules. Keep shipped packs offline an' never stick 'em in checks or plain backups.",
      "acknowledgement": "I get it: dis job handles reusable module okay stuff.",
      "preview": "Matched {{matched}}, squabbles {{conflicts}}, ignored {{ignored}}.",
      "exported": "Locked thumbprint rescue pack downloaded.",
      "restored": "Missin' matchin' vault bits brought back. Every hit sniffer now needs a fresh live check.",
      "actions": {
        "raw": "Bring back raw vault an' key",
        "package": "Haul in locked pack",
        "export": "Ship out locked pack",
        "preview": "Peek rescue",
        "apply": "Bring back matchin' bits",
        "download": "Download locked pack"
      },
      "raw": {
        "key": "Raw thumbprint vault key file",
        "vault": "Raw thumbprint vault file"
      },
      "package": {
        "file": "Locked rescue pack",
        "passphrase": "Rescue pack secret words",
        "newPassphrase": "New rescue pack secret words"
      },
      "errors": {
        "fileRequired": "Pick every needed rescue file.",
        "fileTooLarge": "Thumbprint rescue files gotta be 4 MB or smaller."
      }
    },
    "auditLog": {
      "title": "Setup Audit Log",
      "heading": "Track setup changes",
      "description": "Eyeball who changed RUBISE Home Alarm knobs, when, an' which fields. Secrets always get blacked out.",
      "open": "Open audit log",
      "close": "Shut audit log",
      "empty": "No setup audit notes match da sifts now.",
      "loaded": "Hauled in {{count}} audit notes.",
      "exported": "Audit log ship-out's ready.",
      "confirmPurge": "Krump audit notes older dan da picked keepin' time? Dis doin' makes a new audit note.",
      "purged": "Krumped {{count}} audit notes.",
      "filters": {
        "category": "Kind",
        "actor": "Who done it",
        "dateRange": "Date range",
        "search": "Sniff Out"
      },
      "actions": {
        "refresh": "Freshen",
        "export": "Ship Out",
        "exportJson": "Ship out JSON",
        "exportCsv": "Ship out CSV",
        "purge": "Krump old notes",
        "viewDetails": "Peek bits",
        "hideDetails": "Hide bits"
      },
      "settings": {
        "title": "Audit knobs",
        "enabled": "Audit log switched on",
        "retentionDays": "Keepin' time",
        "maxEntries": "Most notes",
        "saved": "Audit knobs saved."
      },
      "retention": {
        "days": "{{days}} days",
        "forever": "Fer good"
      },
      "categories": {
        "users": "Da Mob",
        "modes": "Guard Plans",
        "zones": "Our Turf",
        "sensors": "Da Snitches",
        "sensorAlerts": "Snitch Yells",
        "notifications": "Da Shoutin'",
        "notificationTemplates": "Shout Moulds",
        "recipes": "Cunnin' Plans",
        "smartArmTriggers": "Smart Guard Triggers",
        "sosDuress": "SOS / Duress, Oi!",
        "rfBridge": "RF Bridge Gubbinz",
        "esphome": "ESPHome Tinkerin'",
        "mqtt": "MQTT",
        "alarmCard": "Da Big Alarm Slab",
        "system": "Boss Tent",
        "configLock": "Config Lock",
        "backupRestore": "Backup / Restore",
        "guidedSetup": "Guided Setup",
        "history": "Old Scraps",
        "guidedTest": "Run guided alarm test",
        "auditLog": "Setup Audit Log",
        "deviceCapabilityRegistry": "Gubbin Smarts List"
      },
      "actor": {
        "system": "Boss Tent"
      },
      "details": {
        "action": "Doin'",
        "method": "Way",
        "noFieldChanges": "No field changes noted fer dis one."
      },
      "sensitive": {
        "changed": "Swapped",
        "set": "Set",
        "notSet": "Not set"
      },
      "summary": {
        "updated": "Setup updated",
        "created": "Setup made",
        "deleted": "Setup krumped",
        "enabled": "Setup switched on",
        "disabled": "Setup shut off",
        "restored": "Setup restored",
        "exported": "Setup shipped out"
      },
      "errors": {
        "loadFailed": "Couldn't haul in audit log.",
        "exportFailed": "Couldn't ship out audit log.",
        "purgeFailed": "Couldn't krump audit log.",
        "settingsFailed": "Couldn't save audit knobs."
      },
      "loaded_one": "Hauled in {{count}} audit note.",
      "purged_one": "Krumped {{count}} audit note."
    },
    "deviceCapabilities": {
      "title": "Gubbin Smarts List",
      "description": "Eyeball workable Home Assistant entities, sign up trusted doin' targets, an' test doin's used by alarm recipes.",
      "open": "Open list",
      "refresh": "Freshen smarts",
      "system": {
        "heading": "Eyeball doin' targets",
        "summary": "{{registered}} signed up · {{available}} ready · {{untested}} not tested · {{unavailable}} ain't about"
      },
      "summary": {
        "availableEntities": "Ready entities",
        "registeredTargets": "Signed-up targets",
        "untestedTargets": "Targets not tested",
        "unavailableTargets": "Targets not about"
      },
      "sections": {
        "registered": "Signed-up doin' targets",
        "registeredDescription": "Trusted targets RUBISE can offer in Cunnin' Plans, schedules, an' alarm reaction tinkerers.",
        "available": "Ready workable entities",
        "availableDescription": "Home Assistant entities wiv known safe doin's. Mystery domains still work through by-hand service calls.",
        "manual": "By-hand backups",
        "manualDescription": "Sign up a Home Assistant entity by hand or keep usin' own events an' big-brain service calls."
      },
      "filters": {
        "search": "Sniff Out",
        "domain": "Domain",
        "area": "Spot",
        "availableOnly": "Ready only",
        "registeredOnly": "Signed-up only"
      },
      "actions": {
        "registerTarget": "Sign up target",
        "editTarget": "Tinker target",
        "deleteTarget": "Krump target",
        "test": "Test",
        "refresh": "Freshen"
      },
      "fields": {
        "entity": "Entity",
        "friendlyName": "Friendly name",
        "category": "Kind",
        "preferredAction": "Best doin'",
        "defaultParameters": "Usual bits",
        "notes": "Notes",
        "lastTested": "Last tested"
      },
      "capabilities": {
        "turnOn": "Switch on",
        "turnOff": "Turn off",
        "toggle": "Flip",
        "activate": "Wake",
        "run": "Run",
        "lock": "Lock",
        "unlock": "Unlock",
        "openCover": "Open",
        "closeCover": "Shut It",
        "stopCover": "Stop",
        "press": "Press",
        "volumeSet": "Set loudness",
        "manualService": "By-hand service call"
      },
      "capabilityDescriptions": {
        "turn_on": "Turn da entity on.",
        "turn_off": "Turn da entity off.",
        "toggle": "Flip da entity state.",
        "activate_scene": "Wake a scene.",
        "run_script": "Run a script.",
        "lock": "Lock a lock entity.",
        "unlock": "Unlock a lock entity.",
        "open_cover": "Open a cover.",
        "close_cover": "Shut a cover.",
        "stop_cover": "Stop da cover movin'.",
        "press_button": "Press a button entity.",
        "volume_set": "Set media player loudness.",
        "manual_service": "Use a big-brain Home Assistant service call."
      },
      "parameters": {
        "brightness": "Brightness",
        "brightnessPct": "Brightness",
        "transition": "Switch-over",
        "duration": "Length",
        "tone": "Tone",
        "volume": "Loudness"
      },
      "status": {
        "available": "Ready",
        "unavailable": "Ain't About",
        "unknown": "Dunno"
      },
      "warnings": {
        "entityUnavailable": "Entity ain't about",
        "entityMissing": "Entity missin'",
        "unsupportedAction": "Doin' not supported",
        "unknownCapability": "Mystery smarts",
        "untestedTarget": "Target not tested",
        "securitySensitiveAction": "Safety-touchy doin'",
        "loudActionRequiresConfirmation": "Loud doin'",
        "manualServiceUsed": "By-hand service"
      },
      "test": {
        "title": "Test doin' target",
        "warningSiren": "Dis might set off a siren or loud gubbin. Crack on?",
        "warningUnlock": "Unlockin' is safety-touchy an' not a good idea fer alarm auto-doin's.",
        "confirmRisky": "Dis doin' might be loud or safety-touchy. Crack on?",
        "testing": "Testin'...",
        "success": "Test worked",
        "failed": "Test failed"
      }
    },
    "system": {
      "statistics": "Numbers",
      "subtitle": "Sort screen picks, goin's-on an' savin', safety an' rescue, an' check tools.",
      "navigation": {
        "label": "System bits",
        "interface": "Screen",
        "activitySaving": "Goin's-on & Savin'",
        "securityRecovery": "Safety & Rescue",
        "systemDiagnostics": "System & Checks"
      },
      "help": {
        "title": "System settings guide",
        "description": "Interface controls change presentation only. Saving and platform controls affect background behavior. Security and recovery contains protected administration, backups, storage validation, and audit records. Diagnostics contains setup and runtime information. RF Bridge settings now live in the RF Bridge tab."
      },
      "guidedSetup": {
        "title": "Guided setup",
        "heading": "Run guided alarm setup",
        "description": "Eyeball da main alarm setup list any time: mob, turf, snitches, guard plans, shouts, doin' targets, Old Scraps, an' da Smart Alarm Card.",
        "run": "Run guided setup",
        "lastCompleted": "Last done: {{time}}",
        "never": "never"
      },
      "storageHealth": {
        "title": "Storage health",
        "description": "Read-only check o' RUBISE live storage. Checkin' never rewrites, resets, or moves data.",
        "status": "How it stands",
        "valid": "Good",
        "needsAttention": "Needs a lookin' at",
        "schema": "Schema",
        "classification": "Sortin'",
        "issues": "Troubles",
        "lastMigration": "Last old bridge",
        "committed": "Done an' checked",
        "notCommitted": "Not done",
        "loadFailed": "Storage health ain't about fer now.",
        "recoverAlarmState": "Rescue alarm state",
        "recoverAlarmStateHelp": "Da alarm's mid guard-settin'. Dis carries on its timer or finishes a run-out switch; it never sets guard before da deadline.",
        "validate": "Check now",
        "downloadDiagnostics": "Download safe checks",
        "openRecovery": "Open backup an' rescue",
        "layout": "Storage layout",
        "migrationRecovery": "Pre-move rescue",
        "retained": "Kept",
        "notPresent": "Not dere",
        "removeMigrationRecovery": "Chuck move rescue",
        "removeRecoveryPrompt": "Type REMOVE MIGRATION RECOVERY to chuck da kept pre-move rescue copy fer good.",
        "removeRecoveryFailed": "Da move rescue copy couldn't be chucked.",
        "recommended": "Boss picks",
        "unknownIssue": "RUBISE found a storage fing dat needs a look.",
        "categories": {
          "schema": "Schema or move",
          "integrity": "Storage wholeness",
          "orphaned": "Orphaned or old data",
          "access": "Storage entry",
          "general": "Storage check"
        },
        "guidance": {
          "schema": "Make a backup, den eyeball move checks before changin' or retirin' storage.",
          "integrity": "Download safe checks an' restore a known-good backup if checkin' keeps failin'.",
          "orphaned": "Eyeball da fing before retirin'. Don't chuck live storage on its name alone.",
          "access": "Check Home Assistant storage okays an' free disk room, den check again.",
          "general": "Download safe checks an' eyeball da check bits before changin' storage."
        },
        "transitionRecoveryFailed": "Da alarm state couldn't be rescued."
      },
      "sensors": "Da Snitches",
      "zones": "Our Turf",
      "alertRules": "Yell rules",
      "users": "Da Mob",
      "uiSettings": "Look Knobs",
      "panelLanguage": "Panel tongue",
      "panelLanguageHelp": "Goes fer da RUBISE Home Alarm an' Alarm History panels. Shout gubbinz keep dere own tongue.",
      "ui": {
        "clockFormat": {
          "label": "Clock style",
          "description": "Runs how times show in RUBISE Home Alarm panels. Schedules still use Home Assistant local time.",
          "options": {
            "auto": "Auto",
            "24h": "24-hour",
            "12h": "12-hour"
          }
        }
      },
      "warnings": {
        "title": "Warnin's",
        "phoneDepartureReliability": "Phone Leavin' Guard lag warnin'",
        "phoneDepartureReliabilityHelp": "Show da yellow setup warnin' again if it got waved off on da Phone Departure Arming page.",
        "showPhoneDepartureReliabilityAgain": "Show warnin' again"
      },
      "sync": {
        "title": "Panel syncin'",
        "description": "Keeps setup an' live alarm state up to date wivout reloadin' da panel or binnin' local tinkers.",
        "status": "How it stands",
        "connection": "Link",
        "online": "Online",
        "offline": "Offline",
        "revision": "Setup revision",
        "lastChecked": "Last revision check",
        "lastReconciled": "Last make-up",
        "notAvailable": "Ain't about",
        "reconcileNow": "Sync now",
        "copyDiagnostics": "Copy safe check notes",
        "copied": "Copied",
        "copyFailed": "Couldn't copy sync checks.",
        "conflictTitle": "Outside changes spotted",
        "conflictDescription": "Dis panel got tinkers not saved. Keep local tinkers puts 'em on top o' da newer server setup; bin chucks 'em.",
        "keepLocal": "Keep local tinkers",
        "discardLocal": "Bin local tinkers an' sync",
        "states": {
          "synchronized": "Synced",
          "reconciling": "Syncin'",
          "offline": "Offline",
          "stale": "Revision check needed",
          "conflict": "Look needed",
          "error": "Sync cock-up"
        }
      },
      "historyAppearance": {
        "title": "Alarm Old Scraps looks",
        "description": "Pick da colour theme fer da built-in Alarm History panel. Light an' dark mode still flip live inside Alarm History.",
        "theme": {
          "label": "Alarm Old Scraps theme",
          "description": "Only runs da built-in Alarm History panel colours an' looks.",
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
            "blue": "Usual RUBISE blue theme wiv a blue/indigo dark set an' cyan light set.",
            "noir": "Black an' grey sets wiv hardly no colour.",
            "red": "Wine red dark set an' scarlet light set.",
            "gold": "Honey gold dark set an' golden yellow light set.",
            "green": "Emerald forest dark set an' lime light set.",
            "pink": "Raspberry pink dark set an' strawberry pink light set.",
            "barebones": "Quick mode wiv full light/dark sets an' less shadow, glow, blur, gradients, an' wobbles fer slow browsers or wall panels."
          }
        },
        "themeUiElements": {
          "label": "Theme event colours",
          "description": "Pick if event-kind buttons keep old colours or match da picked Old Scraps theme.",
          "options": {
            "semantic": "Keep event colours",
            "themed": "Match picked theme"
          },
          "optionDescriptions": {
            "semantic": "Alarm trigger, triggered snitch, snitch event, an' arm/disarm buttons keep dere old kind colours.",
            "themed": "Event buttons copy da picked theme fer one look."
          }
        },
        "note": "Dis only changes da Alarm History panel. It does not change da main config panel or Home Assistant theme."
      },
      "hideDisabledArmModes": "Hide shut-off guard plans",
      "hideDisabledArmModesHelp": "Only show switched-on plans on da overview panel",
      "sidebarPanels": "Sidebar Panels",
      "configurationPanel": "RUBISE Home Alarm setup panel",
      "configurationPanelHelp": "Flip via Settings > Devices & Services > RUBISE Home Alarm > Configure",
      "alarmHistoryPanel": "Alarm Old Scraps panel",
      "reloadIntegrationHelp": "Reload integration to apply changes",
      "reloadIntegration": "Reload Integration",
      "reloadPanelVisibility": "Apply panel show changes (freshens da page)",
      "panelTabs": {
        "title": "Panel tabs",
        "description": "Pick which setup tabs sit in da top bar. Hidin' a tab does not shut off dat bit or krump its knobs.",
        "alwaysVisible": "Always seen",
        "showAll": "Show da lot",
        "hideIntegrationManagers": "Hide integration bosses",
        "errorCannotHideAll": "At least one tab ya can set gotta stay seen.",
        "errorInvalidTabs": "One or more tab IDs ain't good."
      },
      "integratedRfBridge": "Built-in RF Bridge",
      "integratedRfBridgeEnabled": "Built-in RF Bridge switched on",
      "integratedRfBridgeEnabledHelp": "Switches on da built-in pairin', haul-in, an' RF list engine.",
      "consumeExternalRfBridgeEvents": "Outside RF event way in retired",
      "consumeExternalRfBridgeEventsHelp": "RUBISE don't eat outside-fired rf_bridge_* events no more.",
      "emitCompatRfBridgeEvents": "Send External Compatibility Events",
      "emitCompatRfBridgeEventsHelp": "Send checked built-in RF stirrin' as noted rf_bridge_* events fer auto-doin's an' uvver integrations.",
      "createRfBinarySensors": "Make RF binary sensor entities",
      "createRfBinarySensorsHelp": "Show built-in RF snitches as Home Assistant binary_sensor entities.",
      "pairingWindowSeconds": "Pairin' window seconds",
      "pairingWindowSecondsHelp": "How long da learn window stays open before da grace time.",
      "pairingSafetyEnabled": "Pairin' safety window on",
      "pairingSafetyEnabledHelp": "Take a short late-burst grace time after da main pairin' window shuts.",
      "pairingSafetySeconds": "Pairin' safety window seconds",
      "pairingSafetySecondsHelp": "Late-burst grace length after da main learn window.",
      "maxStoredBursts": "Most stored bursts",
      "maxStoredBurstsHelp": "Cap da kept burst pile used fer checks an' haul-in notes.",
      "integratedRuntime": "Built-in engine",
      "standaloneCompatRuntime": "Retired outside way-in engine",
      "pairedRfSensors": "Paired RF snitches",
      "storedBursts": "Stored bursts",
      "externalPlatforms": {
        "title": "Outside Platforms",
        "alarmEntity": "Alarm entity",
        "pinPolicy": "Outside platform PIN rule",
        "pinPolicyHelp": "Runs how Home Assistant alarm_control_panel service calls act fer HomeKit, Google Home, an' uvver outside platforms.",
        "codeRequiredForArming": "Code needed to set guard",
        "enabledModes": "Switched-on plans",
        "configureInHomeAssistant": "Set up HomeKit an' Google Home in Home Assistant, not here.",
        "noPinWarning": "Stand down wivout PIN is on fer outside platforms. Only use dis if yer Home Assistant, voice helpers, an' network are fully trusted.",
        "policies": {
          "armWithoutPin": "Guard wivout PIN, stand down wiv PIN",
          "alwaysRequirePin": "Always need PIN",
          "noPinRequired": "Allow guard an' stand down wivout PIN"
        }
      },
      "systemInfo": "System Info",
      "haVersion": "Home Assistant version",
      "alarmState": "Alarm state",
      "integration": "Integration",
      "alwaysOn": "ON",
      "officialLanguages": "Official tongues",
      "funStyles": "Fun styles",
      "selectedLanguage": "Picked tongue: {{language}}",
      "description": "What it is: {{description}}",
      "smartCardSetup": {
        "title": "Smart RUBISE Home Alarm Card",
        "description": "Set up da new RUBISE alarm card on yer Home Assistant dashboard. Da usual Home Assistant alarm entity keeps workin' behind da scenes.",
        "profile": {
          "expert": {
            "title": "Big brain",
            "description": "Sign up da card only. Best if ya like tinkerin' dashboards yerself.",
            "action": "Apply big-brain setup"
          },
          "recommended": {
            "title": "Boss picks",
            "description": "Add da RUBISE card to Overview an' hide da usual Home Assistant alarm card where ya can.",
            "action": "Apply boss-picked setup"
          },
          "compatibility": {
            "title": "Gettin' along",
            "description": "Add da RUBISE card but keep da usual Home Assistant alarm card showin' too.",
            "action": "Apply compat setup"
          }
        },
        "resource": {
          "title": "Card resource",
          "register": "Sign up Smart Card resource",
          "installed": "Installed",
          "missing": "Missin'",
          "needsReload": "Reload needed",
          "manualRequired": "Set it up by hand",
          "unknown": "Dunno"
        },
        "dashboard": {
          "title": "Dashboard card",
          "add": "Add RUBISE Smart Card to Overview",
          "remove": "Chuck RUBISE-made card",
          "added": "Added",
          "notAdded": "Not added",
          "alreadyExists": "Already dere",
          "manualRequired": "Set it up by hand",
          "target": "Target dashboard",
          "unknown": "Dunno"
        },
        "defaultCard": {
          "title": "Usual Home Assistant alarm card",
          "hide": "Hide usual Home Assistant alarm card",
          "show": "Show usual Home Assistant alarm card",
          "visible": "Showin'",
          "hidden": "Hid",
          "notSupported": "Not supported",
          "manualRequired": "Set it up by hand",
          "unknown": "Dunno",
          "description": "Keeps da alarm entity, auto-doin's, services, an' Old Scraps workin', but hides da usual card from auto Overview dashboards where ya can."
        },
        "actions": {
          "check": "Check setup",
          "copyYaml": "Copy by-hand card YAML",
          "copyResource": "Copy resource URL",
          "copied": "Copied",
          "openHelp": "Open setup help"
        },
        "manual": {
          "title": "By-hand setup",
          "description": "Use dese bits if Home Assistant can't safely update da dashboard by itself."
        },
        "result": {
          "applied": "Smart card setup applied.",
          "expertApplied": "Big-brain smart card setup applied.",
          "recommendedApplied": "Boss-picked smart card setup applied.",
          "compatibilityApplied": "Compat smart card setup applied.",
          "resourceRegistered": "Smart card resource signed up.",
          "cardAdded": "RUBISE card added to Overview.",
          "cardRemoved": "RUBISE-made card chucked.",
          "defaultHidden": "Usual Home Assistant alarm card hid.",
          "defaultShown": "Usual Home Assistant alarm card shown.",
          "noDuplicate": "A RUBISE Home Alarm card's already on dis dashboard.",
          "notManaged": "Dis card weren't made by RUBISE an' won't get chucked by itself.",
          "manualFallback": "Auto setup weren't possible. Ya can still add da card by hand.",
          "notSafe": "Dis dashboard couldn't be changed safe, so no auto changes got made.",
          "reloadRequired": "Signed up",
          "copied": "Copied",
          "copyFailed": "Copy failed.",
          "statusFailed": "Setup status couldn't be checked.",
          "actionFailed": "Smart card setup doin' failed.",
          "ok": "Done.",
          "registered": "Smart card resource signed up.",
          "updated": "Smart card resource updated.",
          "removed": "RUBISE-made card chucked.",
          "hidden": "Usual Home Assistant alarm card hid.",
          "visible": "Usual Home Assistant alarm card shown.",
          "notFound": "No RUBISE-made card found.",
          "addFailed": "Da RUBISE card couldn't be added by itself.",
          "manualRequired": "By-hand setup needed.",
          "targetViewMissing": "Da target dashboard view weren't found.",
          "entityNotFound": "Da alarm entity weren't found in da entity list.",
          "notManagedOrEdited": "Da RUBISE-made card got tinkered or couldn't be checked, so it weren't chucked by itself.",
          "defaultNotHiddenCardMissing": "Da usual card weren't hid cuz da RUBISE card couldn't be checked first.",
          "invalidProfile": "Mystery smart card setup profile."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Da Big Alarm Slab",
          "description": "Make da RUBISE alarm card an' dashboard setup yer own from da Alarm Card tab.",
          "open": "Open Alarm Card"
        }
      },
      "appAccess": {
        "label": "Gettin' in from da RUBISE app",
        "help": "Only RUBISE boss profiles on live own phones can open Configuration an' Alarm history.",
        "allowUsers": "Let User profiles open Configuration",
        "usersHelp": "Bosses can open both panels. Users on live own phones can open Configuration. Guests never get in.",
        "configLockRecommendation": "Dis gives full setup entry. Config Lock is a good idea to guard changes. Guests never get in.",
        "allowUsersHistory": "Let User profiles open Alarm history",
        "historyUsersHelp": "Needs Alarm history on. Configuration entry is apart. Guests can't get in.",
        "options": {
          "all": "Straight entry",
          "elevation": "Confirm needed",
          "disabled": "Not allowed"
        },
        "optionDescriptions": {
          "all": "Allowed profiles can open straight.",
          "elevation": "Confirm wiv phone unlock or admin PIN.",
          "disabled": "Not allowed"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Before restore",
          "manual": "By-hand snapshot",
          "recovery": "Rescue snapshot",
          "pre_import": "Before haul-in",
          "scheduled": "Timed snapshot"
        }
      },
      "pushServices": {
        "title": "Push services",
        "description": "How cloud yells reach phones when RUBISE ain't hooked to Home Assistant. Each phone picks under Settings > Advanced > Delivery readiness > Push service. Yells are locked end-to-end whichever service carries 'em.",
        "saved": "Saved. Phones can now pick dis home's Firebase project.",
        "removed": "Chucked. Phones usin' it fall back to Local only till dey pick anuvver service.",
        "updated": "Updated.",
        "service": {
          "rubiseCloud": "RUBISE cloud",
          "homeFirebase": "Dis home's Firebase project",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Local only"
        },
        "homeFirebase": {
          "title": "Dis home's Firebase project",
          "description": "Home Assistant sends yells through yer own Firebase project, wiv no RUBISE gateway between. Google still carries 'em.",
          "project": "Project",
          "sender": "Sends as",
          "remove": "Chuck Out",
          "keyWarning": "Da service-account key can send shouts as yer project. Home Assistant keeps it secret an' never shows it again or puts it in backups.",
          "keyFile": "Service-account key (JSON)",
          "clientFile": "google-services.json",
          "save": "Use dis project"
        },
        "unifiedpush": {
          "title": "Allow UnifiedPush",
          "description": "Phones can use a UnifiedPush pusher like ntfy, so no Google service carries yells. Its address gotta use https."
        },
        "phones": {
          "title": "Phones",
          "unavailable": "not ready in dis home"
        },
        "errors": {
          "projectMismatch": "Da two files belong to diff'rent Firebase projects.",
          "keyInvalid": "Dat ain't a Firebase service-account key file.",
          "clientInvalid": "Dat google-services.json got no Android app fer eu.rubise.homealarm.",
          "keyRefused": "Google said no to dis key. Check it's still active an' may send wiv Firebase Cloud Messaging.",
          "googleUnreachable": "Google couldn't check dis key, so nuffin' was changed. Check Home Assistant's internet an' have anuvver go.",
          "failed": "Push services couldn't be changed. Have anuvver go.",
          "filesRequired": "Pick both files.",
          "fileTooLarge": "Dese files are never bigger dan 64 KB.",
          "notJson": "One o' da files ain't good JSON."
        }
      },
      "safetyDisclaimer": "Safety note",
      "disclaimerAccepted": "Taken on {{date}} (version {{version}})",
      "disclaimerNotAccepted": "Not taken yet — eyeball it in Settings › Repairs"
    },
    "rfBridge": {
      "title": "RF Bridge Gubbinz",
      "subtitle": "Built-in RF snitches, pairin', an' checks",
      "disabledNotice": "Built-in RF Bridge is shut off. Ya can still eyeball da list an' checks here, but pairin' an' live haul-in stay blocked till ya switch it on in RF Bridge Settings.",
      "refreshed": "Freshened RF Bridge data.",
      "views": {
        "overview": "Boss Lookout",
        "pairing": "Pairin'",
        "sensors": "Da Snitches",
        "importExport": "Haul In / Ship Out",
        "diagnostics": "Pokin' About",
        "settings": "Knobs",
        "help": "Help"
      },
      "navSections": "RF Bridge bits",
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
      "downloadDiagnostics": "Download Checks",
      "openLiveView": "Open live view",
      "notices": {
        "liveOpened": "Live snitch stirrin' opened.",
        "liveEnabled": "Live snitch stirrin' on.",
        "livePaused": "Live snitch stirrin' paused.",
        "liveClosed": "Live snitch stirrin' shut.",
        "liveRefreshed": "Live snitch stirrin' freshened.",
        "pairingStarted": "Pairin' window started{{suffix}}.",
        "guidedPairingSaved": "Guided pairin' saved {{sensorId}}.",
        "manualCreated": "By-hand snitch made as {{sensorId}}.",
        "metadataUpdated": "Snitch notes updated.",
        "resetDone": "{{name}} got reset in mode {{mode}}.",
        "codesUpdated": "Codes updated.",
        "codesUpdatedResetRecommended": "Codes updated. A learnin' reset is a good idea fer big signature changes.",
        "importFileLoaded": "Loaded haul-in file {{name}}. Check it before applyin'.",
        "invalidJson": "Da picked file ain't good JSON.",
        "chooseImportFile": "Pick a haul-in file first.",
        "importPreviewUpdated": "Haul-in peek updated.",
        "importComplete": "Haul-in done. Added: {{added}}, swapped: {{replaced}}, skipped: {{skipped}}.",
        "noExistingSignatureMatch": "No old signature match",
        "exactSignatureMatch": "Exact signature already dere{{suffix}}",
        "overlappingSignatureMatch": "Overlappin' signature dere{{suffix}}",
        "onSensor": " on {{name}}",
        "anomalyUpdated": "Oddness updated.",
        "anomaliesDismissed": "Oddnesses waved off."
      },
      "confirm": {
        "deletedNotice": "{{name}} got chucked outta RF Bridge. Ya can bring it back later.",
        "resetLearningTitle": "Reset learnin'",
        "resetLearningAndOverrideTitle": "Reset learnin' an' clear override",
        "resetLearningMessage": "Dis keeps who owns it an' da user kind, but wipes learned live state.",
        "resetLearningAndOverrideMessage": "Dis keeps who owns it but wipes learned live state an' da user kind override.",
        "deleteSensorTitle": "Krump snitch",
        "deleteSensorMessage": "Krump {{name}}? Dis chucks da paired snitch an' what it learned.",
        "editCodesTitle": "Tinker paired codes",
        "editCodesMessage": "Swappin' paired codes can break spottin', wreck learned ways, an' might need a learnin' reset.",
        "editCodesAcknowledge": "I get it: dis might break spottin'",
        "fullReplaceTitle": "Full swap haul-in",
        "fullReplaceMessage": "Dis swaps da whole snitch lot fer da hauled-in ones.",
        "replaceAll": "Swap da lot",
        "replaceAllTyped": "REPLACE ALL",
        "currentSensors": "Snitches now: {{count}}",
        "incomingSensors": "Comin' snitches: {{count}}",
        "replaceConflictsTitle": "Swap squabblin' snitches",
        "replaceConflictsMessage": "Dis might overwrite old snitches dat share signatures wiv da haul-in.",
        "applyImport": "Apply haul-in",
        "sensorId": "Snitch ID: {{id}}",
        "type": "Kind: {{type}}",
        "signature": "Signature: {{signature}}",
        "currentSignature": "Signature now: {{signature}}",
        "typeToContinue": "Type {{value}} to carry on",
        "lifecycleRestore": "Bring back shut off",
        "lifecyclePurge": "Krump setup fer good",
        "lifecycleForget": "Forget hush",
        "lifecycleTitle": "{{action}}: {{name}}",
        "lifecycleRestoreMessage": "Copied RUBISE notes get remade wivout trigger power.",
        "lifecycleIrreversibleMessage": "Dis doin' can't bring back da old RF setup by itself.",
        "lifecycleDone": "RF snitch life doin' done: {{action}}.",
        "lifecyclePreviewFailed": "RF Bridge life peek didn't work"
      },
      "overview": {
        "systemSummary": "System tally",
        "systemSummaryDescription": "RF Bridge list an' spottin' coverage now.",
        "pairedSensors": "Paired snitches",
        "manualOverrides": "By-hand overrides",
        "sensorsWithWarnings": "Snitches wiv warnin's",
        "pairingStatus": "Pairin' status",
        "pairingStatusDescription": "Pairin' state now an' last result.",
        "pairingIdle": "Pairin' snoozin'",
        "recentActivitySnapshot": "Latest goin's-on snapshot",
        "recentActivityDescription": "Snitches seen most lately at da last freshen.",
        "noRecentActivity": "No latest goin's-on snapshot",
        "liveViewHint": "Use Sensors > Live view to watch snitch stirrin' live.",
        "sensorHealth": "Snitch health / warnin's",
        "sensorHealthDescription": "Open warnin' lots an' snitches dat need a look.",
        "diagnosticsHint": "Big-brain oddness an' learnin' bits are in Diagnostics.",
        "quickActions": {
          "title": "Quick doin's",
          "description": "Usual RF Bridge upkeep doin's.",
          "pair": {
            "title": "Pair a snitch",
            "description": "Open da pairin' window an' learn a new RF snitch."
          },
          "sensors": {
            "title": "Eyeball snitches",
            "description": "Sniff out, poke at, an' run paired RF snitches."
          },
          "importExport": {
            "title": "Backup or bring back",
            "description": "Ship out paired RF snitches or check a haul-in file."
          },
          "diagnostics": {
            "title": "Pokin' About",
            "description": "Eyeball warnin's an' download RF Bridge checks."
          }
        },
        "quickActionsDescription": "Usual RF Bridge upkeep doin's.",
        "remaining": "{{seconds}}s left",
        "status": {
          "title": "RF Bridge status",
          "description": "RF Bridge list an' spottin' coverage now."
        },
        "runtime": "Engine",
        "recentActivityCount": "Latest goin's-on",
        "warnings": {
          "title": "Warnin's"
        },
        "recentActivity": {
          "title": "Latest goin's-on snapshot",
          "description": "Snitches seen most lately at da last freshen.",
          "emptyTitle": "No latest goin's-on snapshot",
          "emptyDescription": "Use Sensors > Live view to watch snitch stirrin' live."
        },
        "noWarnings": "No RF Bridge snitch warnin's.",
        "warningGroups": {
          "mappingPending": "Open/shut not known yet",
          "modeBlocked": "Plan blocked",
          "suppressed": "Hushed",
          "needsReview": "Needs a look",
          "noTriggerAnchor": "No trigger anchor",
          "anomaly": "Oddness",
          "override": "Override",
          "sliceEmpty": "Slice-empty",
          "codeEvidence": "Code proof"
        }
      },
      "live": {
        "title": "Live snitch stirrin'",
        "description": "Live snitch hits while dis drawer's open.",
        "emptyTitle": "No live snitch stirrin' yet",
        "emptyDescription": "Set off a snitch while dis drawer's open to see it here."
      },
      "importExport": {
        "exportTitle": "Ship Out",
        "exportDescription": "Download da paired snitches or a check snapshot.",
        "exportSensors": "Ship Out Snitches",
        "downloadDiagnostics": "Download Checks",
        "importTitle": "Haul In",
        "importDescription": "Pick a snitch JSON file an' check it before applyin'.",
        "chooseJson": "Pick snitch JSON",
        "validateImport": "Check haul-in",
        "previewTitle": "Peek / apply",
        "previewDescription": "Eyeball comin' changes an' pick how to apply 'em.",
        "safe": "Safe",
        "duplicates": "Twins",
        "conflicts": "Squabbles",
        "addSafe": "Add safe",
        "replaceConflicts": "Swap squabbles",
        "fullReplace": "Full swap",
        "fullReplaceWarning": "Full swap chucks an' swaps old snitches.",
        "applyImport": "Apply haul-in",
        "noPreviewTitle": "No haul-in peek yet",
        "noPreviewDescription": "Pick a file an' check it to peek da changes.",
        "table": {
          "nameId": "Name / ID",
          "type": "Kind",
          "action": "Doin'",
          "reason": "Why"
        },
        "backup": {
          "title": "Backup",
          "description": "Ship out paired RF snitches or download a check snapshot."
        },
        "restore": {
          "title": "Bring Back",
          "description": "Pick a snitch JSON file an' check it before applyin' changes."
        },
        "noPreview": "No haul-in peek yet."
      },
      "diagnostics": {
        "emptyTitle": "No checks loaded",
        "emptyDescription": "Use freshen or download to haul da latest check snapshot.",
        "snapshotSummary": "Snapshot tally",
        "snapshotDescription": "Home Assistant setup an' RF Bridge snapshot totals.",
        "generated": "Made",
        "haVersion": "HA version",
        "python": "Python",
        "timeZone": "Time zone",
        "totalSensors": "Total snitches",
        "uniqueCodes": "Diff'rent RF codes",
        "dominantCodes": {
          "title": "Top RF codes"
        },
        "sensorSummary": "Snitch check tally",
        "sensorSummaryDescription": "Paired snitches wiv warnin' lots now.",
        "anomalies": "Oddnesses",
        "codeEvidence": "Code proof",
        "sliceEmpty": "Slice-empty",
        "downloadTitle": "Download / raw checks",
        "downloadDescription": "Download da snapshot or eyeball da raw check payload.",
        "downloadJson": "Download checks JSON",
        "rawJson": "Raw checks JSON",
        "snapshot": {
          "title": "Snapshot tally"
        },
        "warnings": {
          "title": "Snitch warnin's"
        },
        "dominantCodesDescription": "RF codes seen most in dis check snapshot.",
        "noDominantCodes": "No top RF codes in dis snapshot.",
        "showingTopCodes": "Showin' top RF codes.",
        "anomalyReview": {
          "title": "Oddness check",
          "description": "Eyeball RF codes dat look tied to paired snitches but ain't trusted trigger codes.",
          "empty": "No unsorted RF oddness.",
          "unresolved": "Unsorted",
          "associated": "Tied",
          "dismissed": "Waved off",
          "doesNotTrigger": "Does not trigger alarm",
          "autoEvidenceNote": "Auto proof only marks maybe-matey or status codes. A tamper or status kind gotta be confirmed by hand or clear gubbin proof. RF Bridge can't spot low battery.",
          "seenInLastActivations": "Seen in {{count}} o' last {{total}} taken wake-ups",
          "associateNonTriggering": "Tie as non-triggerin'",
          "dismiss": "Wave Off",
          "restore": "Bring Back",
          "unassociate": "Untie",
          "markAsBattery": "Mark as battery",
          "markAsTamper": "Mark as tamper"
        }
      },
      "detail": {
        "selectTitle": "Pick a snitch",
        "selectDescription": "Pick a snitch from da list to poke at it here.",
        "summary": "Tally",
        "summaryDescription": "Run da snitch name an' override notes.",
        "name": "Name",
        "nameHelp": "Shown name in da panel",
        "userTypeOverride": "User kind override",
        "userTypeOverrideHelp": "Extra by-hand override. Leave unset to keep da guessed ways.",
        "useInferredType": "Use guessed kind",
        "sensorId": "Snitch ID",
        "effectiveType": "Live kind",
        "userType": "User kind",
        "inherited": "Copied",
        "inferredType": "Guessed kind",
        "managedZone": "Looked-after zone",
        "managedOrigin": "Looked-after origin",
        "confidence": "Sureness",
        "created": "Made",
        "saveChanges": "Save changes",
        "resetChanges": "Reset changes",
        "alarmRouting": "Alarm routin'",
        "alarmRoutingDescription": "How da alarm pipe sizes dis snitch up right now.",
        "alarmState": "Alarm state",
        "currentArmMode": "Guard plan now",
        "triggerPathNow": "Trigger path now",
        "blockReason": "Why blocked",
        "noTriggerContext": "No live trigger goin'-on",
        "blocked": "Blocked",
        "notBlocked": "Not blocked",
        "recognition": "Spottin'",
        "recognitionDescription": "Trigger power an' spottin' health now.",
        "recognitionMode": "Spottin' way",
        "triggerGate": "Trigger gate",
        "totalAttempts": "Total goes",
        "recognizedBursts": "Spotted bursts",
        "suppressionRatio": "Hush share",
        "lastSuppressedReason": "Last hushed why",
        "triggerCapableCodes": "Trigger-able codes",
        "triggerCapableHelp": "Codes allowed to trigger dis snitch",
        "associatedOnlyCodes": "Tied-only codes",
        "associatedOnlyHelp": "Owned codes dat ain't first trigger anchors",
        "stateLearning": "State learnin'",
        "stateLearningDescription": "Door state buckets, meanin's, an' switch proof.",
        "stateKind": "State kind",
        "learningStatus": "Learnin' status",
        "semanticMapping": "Meanin' map",
        "mappingReady": "Map ready",
        "mappingSource": "Map source",
        "transitions": "Switches",
        "longIdleResolutions": "Long-snooze sortin's",
        "bucketA": "Signal A",
        "bucketAHelp": "State bucket A now",
        "bucketB": "Signal B",
        "bucketBHelp": "State bucket B now",
        "seedBucketA": "Seed bucket A",
        "seedBucketAHelp": "First A-side pairin' seeds",
        "seedBucketB": "Seed bucket B",
        "seedBucketBHelp": "First B-side pairin' seeds",
        "noStateTitle": "No lastin' state model",
        "noStateDescription": "Dis snitch shows no lastin' state model right now.",
        "diagnosticsSummary": "Check tally",
        "diagnosticsSummaryDescription": "A simple tally o' deeper live signs. Full break-downs live in Diagnostics.",
        "anomaliesDetected": "Oddnesses spotted",
        "recognitionSuppressions": "Spottin' hushes",
        "sliceEmptyCount": "Slice-empty count",
        "advancedDiagnostics": "Big-brain checks",
        "availableInDiagnostics": "Ready in Diagnostics",
        "viewDiagnostics": "Peek checks",
        "codes": "Codes",
        "codesDescription": "Read-only owner an' trigger code lots.",
        "primarySignatureCodes": "Main / signature codes",
        "primarySignatureHelp": "Main ownin' anchors",
        "baseline": "Baseline",
        "baselineHelp": "Owned baseline codes",
        "triggerCapable": "Trigger-able",
        "triggerCapableInitialHelp": "First trigger anchors",
        "secondaryAssociated": "Second / tied",
        "secondaryAssociatedHelp": "Owned non-trigger codes",
        "editPairedCodes": "Tinker Paired Codes",
        "actionsDescription": "Safe, touchy, an' dangerous upkeep jobs.",
        "safe": "Safe",
        "sensitive": "Touchy",
        "acceptedValues": "Taken values",
        "dangerous": "Dangerous",
        "saveNameType": "Save name/kind",
        "resetLearning": "Reset learnin'",
        "resetLearningAndOverride": "Reset learnin' an' clear override",
        "deleteSensor": "Krump snitch",
        "openClosedOverride": "Open / shut override",
        "needsBothSides": "Needs both A an' B door sides first",
        "mappingConfidence": "Sureness {{confidence}} - {{reason}}",
        "unmapped": "not mapped",
        "swap": "Swap",
        "automatic": "By itself",
        "lastSeen": "Last seen",
        "primaryCodes": "Main codes",
        "secondaryCodes": "Second codes"
      },
      "codeList": {
        "none": "Nuffin'",
        "codes": "Codes",
        "copied": "{{title}} copied"
      },
      "codeKinds": {
        "batteryLow": "Battery low",
        "tamper": "Tamper",
        "supervision": "Watchin'",
        "status": "Status code",
        "unknownSecondary": "Mystery second code",
        "unknownCompanion": "Mystery matey code",
        "possibleCompanion": "Maybe matey code",
        "possibleStatusCompanion": "Maybe status / matey code",
        "possibleBatteryStatusCompanion": "Maybe battery/status matey",
        "possibleTamperStatusCompanion": "Maybe tamper/status matey",
        "other": "Uvver code",
        "associated": "Tied code",
        "trigger": "Trigger code"
      },
      "signature": {
        "title": "Tinker Paired Codes",
        "warning": "Signature changes can break spottin', wreck learned ways, an' might need a learnin' reset after.",
        "currentSignature": "Signature now",
        "currentBaseline": "Baseline now",
        "currentTriggerCodes": "Trigger-able codes now",
        "proposedSignature": "Wanted signature",
        "added": "Added",
        "removed": "Chucked",
        "validation": "Checkin'",
        "valid": "Signature looks good",
        "invalid": "Signature can't be empty",
        "likelyConflicts": "Likely squabbles",
        "exact": "exact",
        "overlap": "overlap",
        "acknowledge": "I get it: dis might break spottin'",
        "typeUpdate": "Type UPDATE to carry on",
        "saveCodes": "Save codes",
        "discardConfirm": "Bin signature changes not saved?"
      },
      "time": {
        "never": "Never",
        "none": "Nuffin'",
        "noRecentActivity": "No goin's-on lately",
        "justNow": "Just now",
        "secondsAgo": "{{count}}s ago",
        "minutesAgo": "{{count}}m ago",
        "hoursAgo": "{{count}}h ago"
      },
      "warnings": {
        "mappingPending": {
          "label": "Open/shut not known yet",
          "description": "Dis snitch still needs a look before RUBISE can fully sort its RF stirrin'.",
          "effect": "Da snitch might get spotted, but some ways might not be trusted yet.",
          "recommendedAction": "Open Da Snitches an' eyeball da snitch mappin'."
        },
        "modeBlocked": {
          "label": "Plan blocked",
          "description": "Dis snitch got stirrin' blocked fer one or more alarm plans.",
          "effect": "Stirrin' might get ignored in plans where da snitch ain't allowed to trigger.",
          "recommendedAction": "Eyeball da snitch plan knobs an' turf givin's."
        },
        "suppressed": {
          "label": "Hushed",
          "description": "Dis snitch got stirrin' dat RF Bridge safety rules are hushin' right now.",
          "effect": "Hushed stirrin' won't get bumped up to a trusted trigger.",
          "recommendedAction": "Open Diagnostics an' eyeball latest RF stirrin' before changin' ways."
        },
        "needsReview": {
          "label": "Needs a look",
          "description": "Dis snitch got learned ways or notes dat need checkin'.",
          "effect": "RUBISE might keep workin', but da snitch might not be sorted best.",
          "recommendedAction": "Open Da Snitches an' confirm da snitch kind, room, an' trigger ways."
        },
        "noTriggerAnchor": {
          "label": "No trigger anchor",
          "description": "RUBISE ain't found a trusted trigger-able RF code fer dis snitch.",
          "effect": "Da snitch might not trigger da alarm till a solid code gets learned.",
          "recommendedAction": "Set off da snitch normal or pair it again so RUBISE can learn da right code."
        },
        "common": {
          "whatItMeans": "What it means:",
          "effect": "What it does:",
          "recommendedAction": "What to do:"
        },
        "anomaly": {
          "label": "Oddness",
          "description": "Dis snitch spits RF codes dat don't match its usual learned ways.",
          "effect": "Some codes might be tamper, restore, status, or gubbin-own signals.",
          "recommendedAction": "Eyeball Diagnostics an' pick if extra codes stay tied-only or get bumped up after more proof."
        },
        "override": {
          "label": "Override",
          "description": "Dis snitch got by-hand knobs dat beat learned RF Bridge ways.",
          "effect": "By-hand picks beat auto learnin'.",
          "recommendedAction": "Eyeball da snitch if da override ain't needed no more."
        },
        "sliceEmpty": {
          "label": "Slice empty",
          "description": "RUBISE couldn't pull a useful wake-up slice from latest RF stirrin'.",
          "effect": "Learnin' an' checks might got less proof fer dis snitch.",
          "recommendedAction": "Set off da snitch again an' eyeball Diagnostics if da warnin' stays."
        },
        "codeEvidence": {
          "label": "Code proof",
          "description": "Dis snitch got RF code proof not strong enough yet fer bumpin' up by itself.",
          "effect": "RUBISE keeps da code careful till more stirrin' proves its job.",
          "recommendedAction": "Use da snitch normal an' check if da code should stay tied-only."
        }
      },
      "status": {
        "idle": "Loafin'",
        "success": "Nailed it",
        "confirm": "Aye, Do It",
        "warning": "Watch It",
        "review": "Needs a look",
        "failed": "Failed",
        "duplicate": "Make Twin",
        "latestOutcome": "Latest pairin' result"
      },
      "warningFilters": {
        "override": "Override",
        "mapping_pending": "Open/shut not known yet",
        "suppressed": "Hushed",
        "mode_blocked": "Plan blocked",
        "unresolved": "Unsorted",
        "needs_review": "Needs a look",
        "no_trigger_anchor": "No trigger anchor",
        "anomaly": "Oddness",
        "slice_empty": "Slice empty",
        "code_evidence": "Code proof"
      },
      "sort": {
        "name": "Name",
        "activity": "Goin's-on",
        "type": "Kind",
        "created": "Made"
      },
      "sensors": {
        "description": "Sniff, sift, an' poke at paired snitches.",
        "searchPlaceholder": "Sniff name, id, or codes",
        "type": "Kind",
        "warning": "Watch It",
        "sort": "Sort",
        "liveViewOpen": "Live view open",
        "resetFilters": "Reset sifts",
        "filtersActive": "Sifts on",
        "clearFilters": "Wipe sifts",
        "activeSearch": "Sniff: {{value}}",
        "activeType": "Kind: {{value}}",
        "activeWarning": "Warnin': {{value}}",
        "noMatch": "No snitches match da sifts now",
        "noMatchDescription": "Try wipin' da sniff or warnin' sifts.",
        "backToSensors": "Back to snitches",
        "empty": {
          "title": "No paired RF snitches yet",
          "description": "Start pairin' to learn a new RF door, PIR, remote, or mystery snitch."
        },
        "details": {
          "triggerCapableCodes": "Trigger-able codes",
          "triggerCapableDescription": "Codes trusted to wake dis RF snitch.",
          "associatedCodes": "Tied non-triggerin' codes",
          "associatedDescription": "Codes tied to dis snitch, like tamper, watchin', status, or mystery second signals. Dese do not trigger da alarm.",
          "unresolvedAnomalies": "Unsorted oddnesses",
          "noAssociatedCodes": "No tied non-triggerin' codes.",
          "noUnresolvedAnomalies": "No unsorted oddnesses."
        },
        "lifecycleRemovedTitle": "Chucked RF snitches",
        "lifecycleRemovedBody": "RF Bridge keeps dese notes so dey can come back safe. Brought-back snitches stay shut off.",
        "lifecycleSuppressedTitle": "Hushed RF signatures",
        "lifecycleSuppressedBody": "Forget a hushed signature to let da same RF gubbin pair again."
      },
      "pairing": {
        "control": "Pairin' control",
        "controlDescription": "Start a pairin' window an' watch how it goes.",
        "profile": {
          "title": "What ya pairin'?",
          "auto": {
            "label": "Auto / Smart spottin'",
            "description": "RUBISE sizes up da RF stirrin' an' picks da best snitch model by itself. Dat's da usual an' works fine fer most."
          },
          "doorContact": {
            "label": "Door / Contact snitch",
            "description": "Fer open/shut snitches like doors, windas, gates, drawers, or contacts. RUBISE wants proof o' both states before savin' it as a trusted door snitch."
          },
          "pirMotion": {
            "label": "PIR / Motion snitch",
            "description": "Fer motion snitches. RUBISE expects repeat motion-style wake-ups wivout lastin' open/shut states."
          },
          "remoteOther": {
            "label": "Remote / Button / Uvver",
            "description": "Fer remotes, panic buttons, doorbells, one-shot snitches, or mystery RF gubbinz. RUBISE won't treat it as a door/contact snitch unless ya say later."
          }
        },
        "instructions": {
          "auto": "Use da old auto pairin' smarts. Best when yer unsure or da snitch does odd RF stuff.",
          "doorContact": "Fer door/contact snitches, do 3 full open/shut goes durin' pairin'. Wait 2 to 3 seconds between each move so RUBISE can tell da states apart.\n\nLike dis:\nOpen -> wait 2-3s -> Close -> wait 2-3s -> Open -> wait 2-3s -> Close -> wait 2-3s -> Open -> wait 2-3s -> Close\n\nDo not pair a door snitch wiv just one move. RUBISE needs both states to use it safe as a door/contact snitch.",
          "pirMotion": "Set off da motion snitch a few times durin' pairin'. Wait a few seconds between if da snitch has a cool-off.",
          "remoteOther": "Use dis fer remotes, buttons, doorbells, panic buttons, or RF gubbinz wivout a lastin' open/shut state."
        },
        "window": "Pairin' window",
        "windowHelp": "Usual is {{defaultSeconds}}s. Ya can pick a per-go window between {{minSeconds}}s an' {{maxSeconds}}s.",
        "finalizing": "Finishin' - takin' late bursts fer {{seconds}}s",
        "active": "Pairin' goin' - {{remaining}}s left o' a {{window}}s window",
        "notRunYet": "No pairin' run yet.",
        "manualAdd": "Add snitch by hand",
        "manualAddDescription": "Big-brain only backup fer addin' a snitch straight from known codes.",
        "optionalDisplayName": "Shown name if ya like",
        "typeOverride": "Kind override",
        "unknownUnset": "Mystery / not set",
        "signatureCodes": "Signature codes",
        "signaturePlaceholder": "One code per line, or comma-split",
        "signatureHelp": "Add only da owned signature codes. Da snitch ID gets made by itself.",
        "result": "Pairin' result",
        "resultDescription": "Latest pairin' result an' owned code lots.",
        "diagnostics": "Pairin' checks",
        "diagnosticsDescription": "Winner pickin' an' pairin'-profile tally.",
        "summaryMode": "Mode",
        "summaryWinnerReject": "Winner / reject",
        "summaryCoverage": "Coverage",
        "summaryMargin": "Margin",
        "stateAnchorPrimaryCodes": "State anchor main codes",
        "familyAuxiliaryCodes": "Family helper codes",
        "companionOnlyCodes": "Matey-only codes",
        "rawPairingProfile": "Raw pairin' profile",
        "lastCreated": "Last pairin' made {{sensor}}",
        "lastPendingConfirmation": "Last pairin' ready to confirm: {{reason}}",
        "lastNeedsReview": "Last pairin' needs a look: {{reason}}",
        "lastDuplicate": "Last pairin' matched an old snitch.",
        "lastFailed": "Last pairin' failed: {{reason}}",
        "pairedWithAuxiliary": "Paired wiv helper codes",
        "pairedAsDoorFamilySensor": "Paired as door-family snitch",
        "pairedAsSimpleSensor": "Paired as simple snitch",
        "matchedExistingSensor": "Matched old snitch {{sensor}}",
        "failedGeneric": "Pairin' failed.",
        "openSensor": "Open snitch",
        "openExistingSensor": "Open old snitch",
        "pairAnother": "Pair anuvver",
        "openDiagnostics": "Open checks",
        "confirm": {
          "title": "New RF snitch found",
          "detectedType": "Spotted kind",
          "expectedProfile": "Expected profile",
          "triggerCapableCodes": "Trigger-able codes",
          "nonTriggeringCodes": "Tied-only / non-triggerin' codes",
          "stateMapping": "Open/shut state map",
          "warnings": "Warnin's"
        },
        "review": {
          "title": "Pairin' needs a look"
        },
        "validation": {
          "autoMode": "Auto mode kept da old pairin' ways.",
          "guidedConfirmRequired": "Eyeball da spotted RF snitch before savin' it.",
          "doorTwoStateConfirmed": "Door/contact pairin' found trusted proof fer both states.",
          "pirStatelessTriggerConfirmed": "Motion-style pairin' found solid trigger proof.",
          "remoteStatelessTriggerConfirmed": "Remote/button pairin' found solid trigger proof.",
          "doorMissingSecondState": "Door pairin' half-done. RUBISE only spotted one solid door state, so it weren't saved as a trusted door/contact snitch.",
          "doorSemanticMappingAmbiguous": "Door state map's muddled. Confirm da open/shut sides before trustin' it as a door/contact snitch.",
          "doorSecondSideOnlyAnomaly": "Da second door side only showed as odd or non-triggerin' proof.",
          "doorNoTriggerAnchor": "Door pairin' didn't find a trigger-able anchor code.",
          "pirLooksTwoState": "Dis looks more like a door/contact snitch dan a PIR motion one.",
          "pirNoReliableTrigger": "PIR pairin' didn't find a solid trigger code.",
          "remoteLooksTwoState": "Dis looks more like a door/contact snitch dan a remote/button gubbin.",
          "ownerConflict": "Pairin' found codes dat look owned by anuvver snitch.",
          "duplicateSensor": "Pairin' matched an old snitch.",
          "notEnoughEvidence": "Pairin' didn't grab enough solid RF proof."
        },
        "actions": {
          "tryAgain": "Have anuvver go at pairin'",
          "saveAsUnknown": "Save as mystery / stateless snitch",
          "saveForReview": "Save fer checkin' only",
          "confirmSave": "Confirm save",
          "saveAsPirAnyway": "Save as PIR anyway",
          "saveAsRemoteAnyway": "Save as remote/button anyway"
        },
        "title": "Pair RF snitch",
        "description": "Open a short learn window an' set off one RF snitch.",
        "disabled": "Pairin' ain't about while RF Bridge is shut off.",
        "status": {
          "idle": "Loafin'",
          "listening": "Listenin'",
          "success": "Nailed it",
          "failed": "Failed",
          "duplicate": "Make Twin"
        },
        "sharedCodesWarning": "Also used by anuvver snitch: {{codes}}. Dese codes never trigger dis snitch.",
        "openSettings": "Open RF settings",
        "signalsHeard": "Signals heard: {{count}}",
        "failure": {
          "noSignal": "RUBISE heard no signal. Check da RF module is online, bring da snitch closer and try again.",
          "tooFew": "RUBISE didn't hear enough clear signals. Set off da snitch 3 or 4 times, a few seconds apart, and try again."
        },
        "doorNow": {
          "question": "Is da door open or shut right now?",
          "help": "Dis tells RUBISE which signal means open, so shuttin' da door never looks like openin' it.",
          "notSure": "Dunno",
          "savedOpen": "Saved: da door is open.",
          "savedClosed": "Saved: da door is shut."
        }
      },
      "actions": {
        "startPairing": "Start pairin'",
        "openSensors": "Open snitches",
        "openImportExport": "Open haul in / ship out",
        "openDiagnostics": "Open checks",
        "openLiveView": "Open live view",
        "openSystemSettings": "Open RF Bridge settings",
        "openSettings": "Open knobs",
        "openDiagnosticsFiltered": "Open Checks",
        "openSensorsFiltered": "Open Da Snitches",
        "openSensor": "Open snitch",
        "dismissAllAnomalies": "Wave off all oddnesses"
      },
      "settings": {
        "title": "RF Bridge settings",
        "description": "Set up built-in RF way in, External Compatibility Event sendin', pairin' windows, an' kept check room.",
        "runtime": {
          "title": "Live an' outside hook-ups",
          "description": "Run da built-in way in, External Compatibility Event sendin', an' extra Home Assistant entities."
        },
        "pairing": {
          "title": "Pairin' an' keepin'",
          "description": "Tune da learn window, late-burst safety time, an' check burst room."
        },
        "status": {
          "title": "Live status",
          "description": "Read-only status fer da built-in engine, External Compatibility Event sendin', paired snitches, an' kept bursts."
        },
        "exposeBinarySensors": {
          "label": "Show RF Bridge binary sensors",
          "description": "Make Home Assistant binary_sensor entities fer built-in RF Bridge snitches. Shut off if ya only want RUBISE runnin' RF snitches inside.",
          "warningDuplicateAvoidance": "RF Bridge snitches stay run in da RF Bridge tab either way. Shut off showin' to dodge double Home Assistant binary_sensor rows."
        }
      },
      "disabled": {
        "title": "RF Bridge is shut off",
        "description": "Saved RF snitches an' checks stay ready. Pairin' an' live haul-in need da built-in RF Bridge engine on."
      },
      "errors": {
        "codeOwnedByOtherSensor": "One o' dese RF codes already belongs to anuvver snitch, so it weren't saved. Open dat snitch, or pair again."
      }
    },
    "esphome": {
      "title": "ESPHome Tinkerin'",
      "yamlBuilder": "YAML Builder",
      "builder": {
        "cancel": "Nah",
        "edit": "Tinker",
        "duplicate": "Make Twin",
        "validate": "Check It",
        "generate": "Build",
        "delete": "Krump",
        "deleteConfirm": "Krump {{name}}?",
        "moduleDeleted": "Module krumped.",
        "configureRc522": "Set up RC522",
        "save": "Nail It Down",
        "saving": "Savin'…",
        "addModule": "Bung in module/gubbin",
        "editModule": "Tinker ESPHome Module",
        "addModuleHeading": "Bung in ESPHome Module",
        "moduleType": "Module kind",
        "moduleTypeHelp": "Pick da gubbin job. Relay, State Checker, Alarm Panel, an' Credential Reader share da builder flow but show only matchin' buttons.",
        "moduleLabel": "Module tag",
        "moduleLabelHelp": "Saved builder name shown in dis panel; it also seeds da friendly name, slug, an' secret-name usuals.",
        "scaffoldOnly": "YAML buildin' is just a frame fer dis kind in v1.",
        "intro": "Build Home Alarm gubbin YAML from saved module plans. Relay, State Checker, Alarm Panel, an' Credential Reader buildin' share dis flow.",
        "toolbarHint": "Dis builder checks da setup an' made shape, but it does not compile ESPHome inside Home Assistant.",
        "empty": "No gubbin modules yet. Add a Relay, State Checker, Alarm Panel, or Credential Reader module to build da first ESPHome YAML.",
        "currentGenerator": "Builder now",
        "scaffold": "Frame",
        "notValidated": "Not checked",
        "definitionValid": "Plan's good",
        "definitionValidWarnings": "Plan's good wiv warnin's",
        "needsConfiguration": "Needs settin' up",
        "validationPassed": "Plan check passed. ESPHome CLI check an' compile are separate.",
        "validationBlocked": "Plan check blocked da build.",
        "validationWarnings": "Plan check passed wiv warnin's. ESPHome CLI check an' compile are separate.",
        "noYamlUntilValid": "No YAML shows till da check passes. ESPHome compile still happens outside Home Assistant.",
        "generatedSecrets": "Built secrets.yaml",
        "generatedSecretsHelp": "Dis file holds da plain values fer da secret names in da main YAML. Put dese in ESPHome's secrets.yaml, or mix 'em into an old file.",
        "copySecrets": "Copy secrets.yaml",
        "downloadSecrets": "Download secrets.yaml",
        "copied": "Copied!",
        "wiringPreview": "Wirin' peek",
        "close": "Shut It",
        "expandedHint": "Big view o' da wirin' peek now.",
        "zoomTip": "Tip: browser zoom or pinch zoom works well fer pokin' at tight wirin' here.",
        "guidelineTitle": "Built YAML is just a start",
        "guidelineNotice": "It works as built, but treat it as a rough guide an' fit it to yer own gubbinz. Da real goods is ESPHome Tinkerin's rules: it finds any ESPHome gubbin dat keeps da node prefix an' its job's service names an' fields, keeps it synced wiv da alarm, checks its link, an' passes its orders through RUBISE's normal safety checks. Help lists every service."
      },
      "fingerprintSecurity": {
        "title": "Thumbprint module safety",
        "default": "Boss-picked usual",
        "consider": "Size up:",
        "meta": {
          "oneFlash": "1 firmware flash",
          "twoFlashes": "2 firmware flashes",
          "firstCompileInternet": "Internet fer first compile",
          "offlineCompile": "Offline after local copy",
          "noManualFiles": "No by-hand files",
          "manualCopy": "By-hand part copy",
          "stockEsphome": "Plain ESPHome part",
          "enhanced": "Password an' address tie",
          "passwordBinding": "Password tie",
          "noModuleIdentity": "No module name check"
        },
        "methods": {
          "github": {
            "title": "Beefed-up guard from pinned GitHub release",
            "body": "Paste one YAML an' flash once. ESPHome downloads RUBISE's own thumbprint part from a fixed release. After hookin' up, RUBISE sets an' checks a random module password an' address.",
            "risk": "First compile needs to reach GitHub. Da release is pinned an' only changes when ya pick a newer one on purpose."
          },
          "native": {
            "title": "Built-in ESPHome two-flash guard",
            "body": "Uses plain ESPHome. Stage 1 swaps da module password; Stage 2 hooks back wiv dat same password an' drops da password-swap order.",
            "risk": "Both flashes needed. Lose da built password or skip Stage 2 an' da module might lock ya out."
          },
          "local": {
            "title": "Beefed-up guard from a local part copy",
            "body": "Uses da same beefed-up part wivout an online compile lean after ya hand-copy da five part files into ESPHome's components folder.",
            "risk": "Ya gotta keep da local copy whole an' update it by hand when pickin' a newer part protocol."
          },
          "unprotected": {
            "title": "Unguarded built-in compat mode",
            "body": "Uses plain slot-based thumbprint workin' wiv one flash an' no outside part.",
            "risk": "Talkin' fine don't prove it's da first real module. A fittin' swap wiv matchin' signed slots might get taken."
          }
        },
        "localIntro": "Copy da part-only release, or copy",
        "localTo": "to",
        "localFiles": "Da destination gotta hold exactly:",
        "nativeWarning": "Finish Stage 1 before Stage 2. Both built files share one password. Stash it safe; RUBISE never prints it in checks.",
        "output": {
          "title": "Built YAML",
          "stageOneTitle": "Stage 1: swap da module password",
          "stageOneHelp": "Flash dis file first. It hooks wiv da current or factory password an' writes da new built one.",
          "copyStageOne": "Copy Stage 1 YAML",
          "downloadStageOne": "Download Stage 1",
          "stageOneAck": "I flashed Stage 1 good an' kept da built password handy.",
          "stageTwoTitle": "Stage 2: hook back wiv da new password",
          "stageTwoHelp": "Flash dis file second. It uses da same built password an' don't try anuvver swap.",
          "copyStageTwo": "Copy Stage 2 YAML",
          "downloadStageTwo": "Download Stage 2",
          "stageTwoLocked": "Confirm Stage 1 done to show an' switch on Stage 2.",
          "copied": "Copied",
          "savedApiKey": "Saved API lock key fer dis YAML",
          "savedApiKeyHelp": "Dis key's kept wiv dis builder module an' reused when dis YAML gets rebuilt.",
          "copyKey": "Copy key",
          "copyYaml": "Copy YAML",
          "download": "Download"
        }
      },
      "gpioPlanner": {
        "resolve": "Sort squabbles / Use boss picks again",
        "planning": "Plannin'…",
        "applied": "A squabble-free GPIO plan got used.",
        "insufficient": "Da picked modules need more GPIOs; eyeball da reported givin's.",
        "capacity": "No safe GPIO left fer {roles}. Shut off a module, shrink da keypad, or set up a bigger board below.",
        "risky": "Dodgy pins: {details}.",
        "unverified": "Unchecked board pins: {details}.",
        "extendedTitle": "I'm usin' a board wiv extra GPIOs",
        "extendedHelp": "Lets ya punch GPIO0–GPIO99 by hand outside da picked classic ESP32 profile. It won't allow double non-bus wirin' or known duff givin's.",
        "auto": "Picked by itself",
        "custom": "Own givin'",
        "shared": "{source}; shared {bus} bus line.",
        "displayEnable": "Switch on display",
        "displayHelp": "Shut off fer button-only, key-only, or headless panels.",
        "ledEnable": "Switch on status LEDs",
        "ledHelp": "Shut off when da panel got no single or RGB status light.",
        "addButton": "Bung in real button",
        "buttonLimit": "Up to eight buttons. Each done hold runs just one length doin' when let go.",
        "press": "Press (under 3 seconds)",
        "hold3": "Hold 3–5 seconds",
        "hold5": "Hold 5–10 seconds",
        "hold10": "Hold 10 seconds or longer",
        "moveUp": "Shift button up",
        "moveDown": "Shift button down",
        "removeButton": "Chuck button"
      },
      "rc522": {
        "enable": "Switch on RC522 RFID/NFC sniffer",
        "description": "Da RC522 needs a whole SPI bus. Clock, MOSI, an' MISO come from da picked board profile by usual.",
        "spi": {
          "title": "RC522 SPI bus",
          "useBoardDefaults": "Use boss-picked SPI pins fer dis board",
          "resolved": "Sorted from da picked board: Clock {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "Dis own board got no known SPI usuals. Shut off board usuals an' pick all three SPI pins.",
          "custom": "Own SPI mode: Clock, MOSI, an' MISO all gotta be picked."
        },
        "pins": {
          "clock": "Clock / SCK",
          "clockHelp": "Needed RC522 SPI clock.",
          "mosi": "MOSI",
          "mosiHelp": "Controller output to da sniffer.",
          "miso": "MISO",
          "misoHelp": "Sniffer output to da controller.",
          "cs": "Chip select / SDA",
          "csHelp": "Da RC522 pin marked SDA is SPI chip select, not I²C SDA.",
          "reset": "Reset / RST",
          "resetHelp": "Extra. IRQ usually stays unhooked."
        },
        "powerWarning": "Feed da RC522 from 3.3 V only. Hookin' it to 5 V might fry da sniffer."
      },
      "devices": "Looked-after gubbinz",
      "managedDevices": "Looked-after ESPHome Gubbinz",
      "discoveryResults": "Findin' Results",
      "relay": "Relay",
      "stateChecker": "State Checker",
      "alarmPanel": "Alarm Panel",
      "manager": {
        "intro": "Add ESPHome gubbinz already hooked to Home Assistant, give 'em a RUBISE Home Alarm job, an' eyeball da job-own services made fer 'em.",
        "discoveryHint": "Findin' is opt-in. Spotted gubbinz are never looked after till ya add 'em.",
        "discovering": "Huntin'...",
        "discover": "Find ESPHome",
        "reloadBridge": "Reload bridge",
        "addManually": "Add by hand",
        "noManagedDevices": "No looked-after ESPHome gubbinz yet. Use findin' or add one by hand.",
        "discoveryIntro": "ESPHome gubbinz get spotted from Home Assistant's gubbin/entity lists. Job guessin' is careful; check or override da job before savin'.",
        "noDiscoveryResults": "No ESPHome gubbinz found. Ya can still add one by hand wiv its ESPHome node/service prefix.",
        "availableEntities": "Ready entities",
        "alreadyManaged": "Already looked after",
        "addDevice": "Bung in Looked-after ESPHome Gubbin",
        "editDevice": "Tinker Looked-after ESPHome Gubbin",
        "modern": {
          "navigation": "ESPHome Tinkerin' views",
          "subtitle": "{{count}} looked-after gubbinz",
          "deviceCount": "{{count}} gubbinz",
          "deviceCountOne": "1 gubbin",
          "unknownNode": "Mystery node",
          "notLinked": "Not hooked",
          "notObserved": "Not spotted since restart",
          "manual": "By hand",
          "copied": "Copied to clipboard.",
          "copyFailed": "Couldn't copy to da clipboard.",
          "serviceCount": "{{incoming}} comin' in · {{outgoing}} goin' out",
          "entitySummary": "{{count}} hooked Home Assistant entities",
          "noEntities": "No Home Assistant entities hooked.",
          "outgoingServices": "Home Assistant to ESPHome",
          "incomingServices": "ESPHome to Home Alarm",
          "noOutgoingServices": "No outgoin' services fer dis job.",
          "noIncomingServices": "No incomin' services fer dis job.",
          "noFingerprint": "Dis sniffer don't claim thumbprint smarts.",
          "noReaderDiagnostics": "No sniffer-own checks fer dis gubbin job.",
          "relayTransport": {
            "healthy": "Healthy",
            "application_error": "Home Alarm route ain't about",
            "transport_unconfirmed": "Link not confirmed",
            "disconnected": "Unhooked",
            "unknown": "No poke spotted"
          },
          "bootAnnouncement": {
            "pending": "Hangin' on",
            "received": "Got it"
          },
          "synchronization": {
            "pending": "Hangin' on",
            "ready": "Ready",
            "unavailable": "Ain't About",
            "unknown": "Not spotted"
          },
          "transportHealthySyncUnavailable": "Link healthy, state sync ain't about.",
          "groups": {
            "credential_reader": "Key sniffers",
            "alarm_panel": "Alarm panels",
            "relay": "Relays",
            "state_checker": "State checkers",
            "other": "Uvver gubbinz"
          },
          "availability": {
            "online": "Online",
            "unavailable": "Ain't About",
            "waiting": "Waitin'"
          },
          "health": {
            "fingerprintAction": "Thumbprint safety needs a look.",
            "firmwareAction": "Thumbprint firmware needs a look.",
            "fingerprintReady": "Thumbprint sniffer's ready.",
            "unavailable": "No hooked entity about right now.",
            "disabled": "Gubbin's shut off in RUBISE.",
            "online": "Hooked to Home Assistant.",
            "waiting": "Waitin' fer a hooked entity state."
          },
          "actions": {
            "details": "Bits",
            "more": "More doin's",
            "copy": "Copy",
            "testReader": "Test sniffer",
            "toggle": "Switch {{name}} on or off"
          },
          "feedback": {
            "saved": "Looked-after ESPHome gubbin saved an' bridge reloaded.",
            "enabled": "Gubbin switched on an' bridge reloaded.",
            "disabled": "Gubbin shut off an' bridge reloaded.",
            "excluded": "Looked-after ESPHome gubbin left out an' bridge reloaded.",
            "restored": "Looked-after ESPHome gubbin brought back shut off.",
            "rediscoveryAllowed": "Auto findin' again is allowed.",
            "purged": "Looked-after ESPHome gubbin krumped clean.",
            "reloaded": "ESPHome bridge reloaded.",
            "discoveryFound": "Findin' spotted {{count}} maybe ESPHome gubbinz.",
            "partialFailure": "Setup saved, but a follow-up job's still waitin' or failed. Eyeball gubbin status an' try again.",
            "operationFailed": "Da ESPHome Tinkerin' job didn't finish. Freshen gubbin status before tryin' again."
          },
          "form": {
            "roleRequired": "Pick a looked-after gubbin job before savin'.",
            "suggestedRole": "Boss-picked job: {{role}}.",
            "deviceLabel": "Gubbin tag",
            "deviceLabelHelp": "Friendly name shown in Home Alarm only.",
            "role": "Job",
            "chooseRole": "Pick job",
            "credentialReader": "Key Sniffer",
            "roleHelp": "Runs da built incomin' an' outgoin' service profile.",
            "node": "ESPHome node / service prefix",
            "nodeHelp": "Used to build service names like node_alarm_state_update.",
            "haDeviceId": "HA gubbin id",
            "haDeviceIdHelp": "Extra list gubbin id. Findin' fills it by itself when it can.",
            "builderModule": "Hooked YAML builder module",
            "noBuilderLink": "No builder link",
            "builderModuleHelp": "Extra tie only. Builder YAML an' live gubbin runnin' stay apart.",
            "entityIds": "Hooked entity ids",
            "entityIdsHelp": "Extra comma-split entities fer background an' later smarts guessin'.",
            "bridgeBehavior": "Bridge ways",
            "bridgeBehaviorHelp": "Incomin' ESPHome arm an' disarm services use da normal Home Assistant alarm path wiv da given code or PIN. Dey never skip PIN or lockout checks."
          },
          "confirm": {
            "remove": "Chuck {{name}} from ESPHome Tinkerin'? Its RUBISE services an' copied key power get yanked, but Old Scraps stay an' da gubbin can come back shut off.",
            "restore": "Bring back {{name}}?",
            "rediscovery": "Allow findin' {{name}} again?"
          },
          "purge": {
            "title": "Krump Clean {{name}}",
            "warning": "Krumps dis ESPHome setup fer good. Thumbprint keys fer dis copy get yanked right away. Gubbin cleanup runs now if it can an' waits fer dat exact retired gubbin when it's offline.",
            "deleteAll": "Krump all thumbprint prints",
            "resetSecurity": "Reset module safety",
            "keepSecurityHelp": "Wivout dis reset da module stays locked. RUBISE keeps its password, so ya can add da module again.",
            "deleteSlot": "Krump one print slot"
          },
          "sections": {
            "removed": "Chucked gubbinz",
            "suppressed": "Hushed findin's"
          },
          "sectionHelp": {
            "discovered": "Maybes found in Home Assistant.",
            "removed": "Left out o' findin'.",
            "suppressed": "Auto findin' again is blocked."
          },
          "discovery": {
            "reachable": "Reachable",
            "noLiveEntities": "No live entities",
            "unknownRole": "Job a mystery",
            "prefixConflict": "Prefix squabble",
            "addressConflict": "HA address squabble",
            "identityChanged": "Node name changed",
            "cleanupCandidate": "HA cleanup maybe",
            "resolveFirst": "Sort in HA first",
            "conflictHelp": "RUBISE will not hook it back by itself. Sort da squabblin' ESPHome entry in Home Assistant first."
          },
          "drawer": {
            "navigation": "Gubbin bits",
            "overview": "Boss Lookout",
            "entities": "Entities",
            "services": "Services",
            "diagnostics": "Pokin' About"
          },
          "labels": {
            "role": "Job",
            "node": "ESPHome node",
            "state": "State",
            "origin": "Came from",
            "haDevice": "Home Assistant gubbin",
            "capabilities": "Smarts",
            "entities": "Entities",
            "services": "Services",
            "lastActivity": "Last safe goin'-on",
            "profile": "Job profile",
            "availability": "Bein' about",
            "inputs": "Key inputs",
            "lastEvent": "Last event",
            "readerChannel": "Sniffer line",
            "credentialClass": "Key class",
            "relayTransport": "Relay link",
            "transport": "Native API link",
            "probeResult": "Poke result",
            "lastProbe": "Last poke",
            "lastProbeSuccess": "Last good poke",
            "bootAnnouncement": "Boot shout",
            "synchronization": "State sync",
            "recoveryLevel": "Rescue back-off level",
            "pendingReboot": "Why a reboot's waitin'"
          },
          "deviceCount_one": "{{count}} gubbin",
          "subtitle_one": "{{count}} looked-after gubbin"
        },
        "fingerprint": {
          "title": "Thumbprint safety an' readiness",
          "help": "ESPHome Tinkerin' owns firmware an' real module safety. Da Key Hoard owns mob hook-ups an' sign-up.",
          "labels": {
            "haPermission": "HA doin' okay",
            "actionRegistration": "Needed doin's",
            "lastManifest": "Last firmware list",
            "readinessReason": "Readiness"
          },
          "actions": {
            "refresh": "Freshen status",
            "openBuilder": "Open firmware builder",
            "openStage2": "Open stage 2 firmware",
            "reviewUnprotected": "Eyeball unguarded mode",
            "diagnostics": "Pokin' About"
          },
          "refreshing": "Freshenin' thumbprint status…",
          "statusRefreshed": "Thumbprint readiness freshened.",
          "statusRefreshFailed": "Couldn't freshen thumbprint readiness.",
          "openingBuilder": "Openin' da hooked firmware plan…",
          "builderUnavailable": "No exact YAML Builder plan hooked to dis sniffer.",
          "permission": {
            "enabled": "Switched on",
            "disabled": "Shut off",
            "unknown": "Not checked"
          },
          "registration": {
            "ready": "Signed up",
            "pending": "Sign-up waitin'",
            "unknown": "Not checked"
          },
          "grow": {
            "ready": "Started up",
            "failed": "Start-up failed",
            "unknown": "Not checked"
          },
          "readiness": {
            "unknown": "Readiness a mystery"
          },
          "methods": {
            "enhanced_github": "Beefed-up GitHub",
            "enhanced_local_copy": "Beefed-up local copy",
            "native_two_flash": "Built-in two-flash",
            "unprotected_native": "Unguarded built-in",
            "unknown": "Not reported"
          },
          "stage": "stage {{stage}}",
          "notObserved": "Not spotted"
        },
        "relay": {
          "health": {
            "firmwareUpdateRequired": "Da firmware on dis gubbin is too old fer dis RUBISE, so nuffin' it sends gets 'ere.",
            "applicationError": "Da Native API round trip works, but da built-in RF route ain't about."
          },
          "actions": {
            "openBuilder": "Open relay firmware builder",
            "regenerateV3": "Build new firmware"
          },
          "labels": {
            "connection": "Sorted link",
            "connectionEvidence": "Link proof",
            "actionPermission": "HA doin' okay",
            "actionRegistered": "RF doin' signed up",
            "expectedFirmware": "Wanted firmware",
            "observedFirmware": "Spotted firmware",
            "lastIngress": "Last taken RF way in",
            "ingressCounts": "Way in got / taken / turned away",
            "lastIngressResult": "Last way-in result"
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
        "actionButtons": "Buttons",
        "activeBuzzer": "Active buzzer",
        "activeBuzzerSounder": "Active buzzer / noise-maker",
        "advanced": "Big-brain",
        "advancedPathBoardsNotListed": "Big-brain path fer boards not listed. Punch in da exact ESPHome board id.",
        "alarmPanelWiringGuide": "Alarm Panel wirin' guide",
        "alarmPanelWiringPreview": "Alarm Panel wirin' peek",
        "allListedLevelsEmittedExactly": "All listed levels go out just as picked. NONE shuts off firmware logs; DEBUG, VERBOSE, an' VERY_VERBOSE also switch on serial UART loggin' at 115200 baud.",
        "allowedControlledBenchSetupBut": "Allowed fer a careful bench setup, but don't: anyone near can join da fallback AP while it's up.",
        "allowedControlledBenchSetupBut2": "Allowed fer a careful bench setup, but don't.",
        "alwaysRequirePinLocally": "Always need PIN here",
        "anyInputCapableGpioChoose": "Any input-able GPIO ya pick. Hook dis ESP32 pin to da thumbprint module TX pad.",
        "anyOutputCapableGpioChoose": "Any output-able GPIO ya pick. Hook dis ESP32 pin to da thumbprint module RX pad.",
        "apiEncryptionKeyCopied": "API lock key copied.",
        "apiEncryptionKeyGeneratedSave": "API lock key made. Save da module to keep it fer dis YAML.",
        "apiEncryptionKeyValue": "API lock key value",
        "apiSecretName": "API secret name",
        "arduinoDefaultAlarmPanelCredential": "Arduino is da usual fer Alarm Panel, Credential Reader, an' State Checker builds, but swap if ya need to test anuvver framework.",
        "armingRepeatInterval": "Guard-settin' repeat gap",
        "assignManagedSensor": "give a looked-after snitch",
        "backendStillValidatesEveryCommand": "Da engine still checks every order; dis only runs when da gubbin panel asks on da spot.",
        "backlightGpio": "Backlight GPIO",
        "base64Hint": "ESPHome wants a base64 value made from 32 random bytes.",
        "beepDuringArmingCountdown": "Beep durin' guard countdown",
        "beepDuringTrigger": "Beep durin' trigger",
        "beepSensorEvents": "Beep on snitch goin's-on",
        "beepStateChanges": "Beep on state changes",
        "bindEachLed": "Tie each LED output to a looked-after snitch from RUBISE. Dis swaps out da old fixed {{first}}, {{second}}, an' like namin'.",
        "blueLed": "Blue LED",
        "boardIdHint": "Pick da ESPHome board id apart from da framework. Relay uses ESP-IDF by usual; Alarm Panel, Credential Reader, an' State Checker use Arduino.",
        "boardPreset": "Board preset",
        "boardSpiDefaults": "Use board SPI usuals",
        "builderGeneratesEsphomeMatrixKeypad": "Da builder makes ESPHome matrix_keypad plus key_collector. If pressin' 2 reads as 4, or A reads as *, yer row an' column wires are swapped.",
        "buzzerBeepDuration": "Buzzer beep length",
        "buzzerSignalGpio": "Buzzer signal GPIO",
        "buzzerVoltage": "Buzzer volts",
        "chooseHomeAlarmManagedSensor": "Pick da RUBISE looked-after snitch dat lights dis LED.",
        "clearGpios": "Clear GPIOs",
        "clockFormat": "Clock style",
        "colorTag": "Colour tag",
        "columnsFirst": "columns first",
        "columnsFirst2": "Columns first",
        "commandFeedbackWakeDuration": "Order answer wake time",
        "commonAnodeShownFourthLed": "Common anode shows as da fourth LED pin only. Power/common wirin' ain't drawn, on purpose.",
        "commonCathodeShownFourthLed": "Common cathode shows as da fourth LED pin only. Ground/common wirin' ain't drawn, on purpose.",
        "compactDashboardLayoutEnabledLarger": "Squished dashboard layout is on fer bigger snitch lots.",
        "connectPn532Sck": "Hook to PN532 SCK.",
        "connectorOrder": "Plug order",
        "connectorOrderCurrently": "Plug order is now {{order}}.",
        "connectorOrderPreviewNote": "Plug order: {{order}} · Peek uses da GPIO picks from da builder now.",
        "connectorShort": "Plug: {{order}}",
        "controlsSmallClockShownGenerated": "Runs da little clock on built alarm-panel displays.",
        "copied": "Copied!",
        "copy": "Copy",
        "copyFailedSelectTextCopy": "Copy failed. Pick da text an' copy it by hand.",
        "credentialOutput": "Key output",
        "credentials": "Keys",
        "currentlyDisabled": "shut off right now",
        "customBoardHasNoKnown": "Dis own board got no known SPI usuals. Pick all three bus pins.",
        "customSpiStored": "Own SPI bus pins are kept in dis panel plan.",
        "dedicatedPn532ChipSelectPin": "Own PN532 chip-select pin.",
        "defaultBackendBehaviorRequiresPin": "Usual engine ways need a PIN to stand down unless RUBISE is set uvverwise.",
        "defaultOneBeepPerSecond": "Usual is one beep a second while da panel's in hangin'-on/settin'-guard mode.",
        "defaultPathLowCurrentActive": "Usual path fer low-juice active buzzers dat can switch straight from a 3.3V GPIO.",
        "definitionValidationFoundIssues": "Plan check found troubles.",
        "definitionValidationPassed": "Plan check passed.",
        "deviceSlug": "Gubbin slug",
        "disabled": "shut off",
        "disabledBecauseSetupApOpen": "Shut off cuz da setup AP is open.",
        "discreteLedCount": "Single LED count",
        "display": "Display",
        "displayBacklight": "Display backlight",
        "displayDisabled": "Display shut off",
        "displayI2cAddress": "Display I2C address",
        "displayPreset": "Display preset",
        "displayReset": "Display reset",
        "displayUpdateInterval": "Display update gap",
        "displayedHomeAssistantUsedFallback": "Shown in Home Assistant an' used fer da fallback setup access point name.",
        "displayedHomeAssistantUsedSetup": "Shown in Home Assistant an' used fer da setup AP tag.",
        "eachLedSlotBindsOne": "Each LED slot ties to one looked-after snitch. Lots o' LEDs can stay lit at once.",
        "editMs": "Tinker in ms",
        "editSeconds": "Tinker in seconds",
        "effectiveMatrixMapping": "Live matrix map",
        "enableActiveBuzzerSounder": "Switch on active buzzer / noise-maker",
        "enableAs608GrowFingerprintReader": "Switch on AS608 / Grow thumbprint sniffer",
        "enableMatrixKeypad": "Switch on matrix keypad",
        "enablePhysicalActionButtons": "Switch on real doin' buttons",
        "enablePn532NfcReaderSpi": "Switch on PN532 NFC sniffer (SPI)",
        "enabledDefaultPanelSoundsAlive": "On by usual so da panel sounds alive durin' a triggered alarm.",
        "enabledLedChannels": "Live LED lines",
        "enablesDetailedFingerprintComponentMessages": "Switches on full thumbprint part messages when Logger level is DEBUG or louder. Da picked Logger level still rules, an' GPIO1/GPIO3 stay saved when da sniffer uses 'em.",
        "encryptedApiKeyEsphome2026": "Locked wiv da API key (ESPHome 2026.9 or newer)",
        "esp32ControllerOutputPn532Mosi": "ESP32 controller output to PN532 MOSI.",
        "espIdfDefaultRelayBuilds": "ESP-IDF is da usual fer Relay builds.",
        "espIdfDefaultsCanVery": "ESP-IDF usuals can be real short fer dodgy OLED wirin'. Use 10ms or 13ms when da display NACKs or cuts out now an' den.",
        "esphomeApiEncryptionExpectsBase64": "ESPHome API lockin' wants base64 made from exactly 32 random bytes.",
        "esphomeDefault50khz": "ESPHome usual (50kHz)",
        "esphomeDeviceBuilderOlderThan": "Only use when yer ESPHome Device Builder is older dan 2026.9, which don't know OTA lockin'. Da password proves updates but da firmware goes unlocked, an' ESPHome 2026.9+ warns it wastes flash an' RAM. A gubbin already runnin' locked firmware needs one install from a 2026.9+ builder in dis mode (or a USB flash) before an older builder can update it.",
        "esphomeFrameworkDefault": "ESPHome/framework usual",
        "esphomeManagerCompatibility": "ESPHome Tinkerin' compat",
        "esphomeNodeNameHaService": "ESPHome node name. HA service prefix will use underscores fer dashes.",
        "esphomeNodeNameKeepLowercase": "ESPHome node name. Keep it small letters wiv dashes.",
        "esphomeNodeNameLowercaseLetters": "ESPHome node name. Use small letters, numbers, an' dashes.",
        "esphomeReportsDisplayCommunicationFailed": "If ESPHome says display talk failed, start wiv usual or 50kHz, confirm da address in da I2C scan log, den check SDA/SCL wirin' an' pullups.",
        "esphomeSecretsYamlReferences": "Use ESPHome secrets.yaml pointers",
        "expandPreview": "Big peek",
        "expandTimingLedBehaviorControls": "Open fer timin' an' LED ways. Dese stay hid by usual so da common wirin' path stays clean.",
        "expandedViewDisplayBusPer": "Big view fer da display bus an' per-snitch LED outputs.",
        "expandedViewEsp32RelayBoard": "Big view fer da ESP32 relay board an' RF catcher wirin' path.",
        "expandedViewKeypadDisplayLeds": "Big view fer keypad, display, LEDs, buzzer, an' extra module routin'.",
        "fingerprintReader": "Thumbprint Sniffer",
        "fingerprintSensing": "Thumbprint sniffin'",
        "fingerprintStartupDiagnostics": "Thumbprint start-up checks",
        "fingerprintUartBaudRate": "Thumbprint UART baud rate",
        "fingerprintWorkflow": "Thumbprint {{action}} job opened. Eyeball da built firmware before flashin'.",
        "fingerprintWorkflowStage": "Thumbprint {{action}} job opened fer stage {{stage}}. Eyeball, download, an' flash da lit firmware stage.",
        "firmwareUpdatesApiEncryptionKey": "Firmware updates use da API lock key, so da upload is locked an' no own OTA password's needed. Needs ESPHome Device Builder 2026.9 or newer. If da gubbin still runs firmware built wiv ESPHome older dan 2026.9, da builder will not send it a locked update: install once in old mode from a 2026.9+ builder, den swap back.",
        "firstKeypadWiresInterpretedColumns": "Da first keypad wires count as columns, den da rest as rows.",
        "firstKeypadWiresInterpretedRows": "Da first keypad wires count as rows, den da rest as columns.",
        "followRubiseBackendPolicy": "Follow RUBISE engine rule",
        "framework": "Framework",
        "friendlyDeviceName": "Friendly gubbin name",
        "future": "later",
        "generatedPanelServicesMatchAlarm": "Built panel services match da alarm_panel job: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update, an' outgoin' arm/disarm/keypad_intent calls. Alarm panels use Home Assistant ESPHome API services, not MQTT.",
        "generatedServicesMatchCredentialReader": "Built services match da credential_reader job: proper credential_scan way in plus matched sniffer answer, sign-up, spottin', an' status services. Dis gubbin never shows arm/disarm buttons an' never okays keys on its own.",
        "generationBlockedValidation": "Buildin' blocked by da check.",
        "genericSensorType": "plain",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 is da boss-picked usual fer common ESP32 relay builds. Pins above GPIO39 show fer plannin' but da check blocks 'em fer ESP32.",
        "gpioAssignments": "GPIO givin's",
        "gpioNumber": "GPIO number",
        "greenLed": "Green LED",
        "ground3v3OtherCommonReturn": "Ground, 3V3, an' uvver common return wires are left out on purpose to keep routin' readable.",
        "groundReturnShownPinoutRouted": "Ground/return shows as pinout only. Da routed peek just draws da signal path.",
        "howLongDisplayStaysAwake": "How long da display stays awake after a state change or hook-back.",
        "howLongEachSensorLed": "How long each snitch LED stays lit after stirrin'.",
        "howLongPairingSuccessDuplicate": "How long pairin' success/twin/failure messages stay up.",
        "howLongSensorActivityStays": "How long snitch stirrin' stays on da display.",
        "howLongStartupScreenStays": "How long da start-up screen stays up after boot.",
        "howLongStartupStatusLed": "How long da start-up status an' LED self-test stay on after boot.",
        "howManyPerSensorLeds": "How many per-snitch LEDs dis dashboard should drive.",
        "i2cAddress": "I2C address",
        "i2cBusSpeed": "I2C bus speed",
        "i2cDisplayHeader": "I2C display header",
        "i2cTimeout": "I2C timeout",
        "inputFeedbackWakeDuration": "Punch answer wake time",
        "integratedHomeAlarmRfBridge": "Built-in RUBISE RF Bridge",
        "keep0DoNotWant": "Keep at 0 if ya don't want heartbeat traffic wakin' da panel display.",
        "keypad": "Keypad",
        "keypadConnectorStatus": "Keypad plug order set to {{order}}. Live rows: {{rows}}. Live columns: {{columns}}.",
        "keypadDisabled": "Keypad shut off",
        "keypadRecommendedDefaults": "Boss-picked usuals: A = Arm Home, B = Arm Away, C = Clear Input, D = Disarm. Key # can confirm Disarm, an' key * can wipe da punched PIN.",
        "keypadSize": "Keypad size",
        "keypadTransposedHint": "If keypad pokes look flipped, swap da plug order switch above instead o' rewritin' every pin by hand.",
        "keypadWithSize": "Keypad {{size}}",
        "label": "Tag",
        "ledCommandDuration": "LED order time",
        "ledCommandFeedback": "LED on order answer",
        "ledDuringPairing": "LED durin' pairin'",
        "ledHeartbeatDuration": "LED heartbeat time",
        "ledHoldDuration": "LED hold time",
        "ledPairingResult": "LED on pairin' result",
        "ledSelfTestDuration": "LED self-test time",
        "ledSensorEventDuration": "LED snitch event time",
        "ledSensorEvents": "LED on snitch goin's-on",
        "ledSlotCount": "LED slot count",
        "ledStartupSelfTest": "LED start-up self-test",
        "ledStateHeartbeat": "LED on state heartbeat",
        "ledStateUpdates": "LED on state updates",
        "ledTriggeredAlarm": "LED on triggered alarm",
        "ledType": "LED kind",
        "leds": "LEDs",
        "legacyOtaPasswordEsphomeDevice": "Old OTA password (ESPHome Device Builder older dan 2026.9)",
        "lengthEachOffBeepPulse": "Length o' each on/off beep blip.",
        "loggerLevel": "Logger level",
        "lowCurrent33vActive": "Low-juice 3.3V active buzzers can often run straight from an ESP32 GPIO, but still check da current draw first.",
        "lowerValuesMakeKeypadPresses": "Lower numbers make keypad pokes show faster, at da cost o' more redraws.",
        "lowerValuesRedrawOledMore": "Lower numbers redraw da OLED more often an' show changes faster.",
        "managedSensor": "Looked-after snitch",
        "managedSensorLabelsComeHome": "Looked-after snitch tags come from RUBISE. Power an' ground left out so da signal routin' stays readable.",
        "managedSensorLedMap": "Looked-after snitch LED map",
        "manualBoardId": "By-hand board id",
        "mapsOneGpioOutputOne": "Maps one GPIO output to one looked-after snitch stirrin' light.",
        "matrixColumns": "Columns: {{pins}}",
        "matrixRows": "Rows: {{pins}}",
        "milliseconds": "Milliseconds",
        "moduleDuplicated": "Module copied twice.",
        "moduleSaved": "Module saved.",
        "mostGrowCompatibleReaders57600": "Most Grow-fittin' sniffers use 57600. Only change it when da sniffer docs say anuvver rate.",
        "mostSmallOleds0x3cTry": "Most small OLEDs use 0x3C; try 0x3D if da panel don't answer.",
        "mustLeast8CharactersUsed": "Gotta be at least 8 characters if used.",
        "n100khzStandardMode": "100kHz - standard mode",
        "n10khzConservativeOledDefault": "10kHz - careful OLED usual",
        "n10khzTroubleshootingLongWires": "10kHz - trouble-chasin' / long wires",
        "n10msRecommendedEspIdfOled": "10ms - boss pick fer ESP-IDF OLED trouble-chasin'",
        "n13msEspIdfMaximum": "13ms - ESP-IDF most",
        "n1Led": "1 LED",
        "n2Leds": "2 LEDs",
        "n33vActiveBuzzer": "3.3V active buzzer",
        "n33vActiveBuzzerDirect": "3.3V active buzzer · straight GPIO works if current is low",
        "n3Leds": "3 LEDs",
        "n3x3KeypadsCanCollectDigits": "3x3 keypads can only catch digits 1-9. Add doin' buttons fer arm/disarm orders.",
        "n433MhzRfReceiver": "433 MHz RF catcher",
        "n50khzConservative": "50kHz - careful",
        "n50khzModerate": "50kHz - middlin'",
        "n50msArduinoStyleForgivingTimeout": "50ms - Arduino-style easy timeout",
        "n5vActiveBuzzer": "5V active buzzer",
        "n5vActiveBuzzerDriverTransistor": "5V active buzzer · driver/transistor needed",
        "n5vActiveBuzzersShouldDriven": "5V active buzzers oughta go through a transistor or driver stage, not straight from da ESP32 pin.",
        "noBoardSelected": "No board picked",
        "noManagedSensorsAvailableYet": "No looked-after snitches ready yet. Add 'em first in da Snitches/Gubbinz spot, den come back an' give 'em LED slots here.",
        "noOutgoingServices": "no outgoin' services",
        "noTagGeneric": "No tag / plain",
        "none": "none",
        "normalizedEsphome": "tidied in ESPHome",
        "notUsed": "Not used",
        "offDefaultBecauseStateChanges": "Off by usual cuz state changes usually show on screen already.",
        "offDefaultKeepNormalActivity": "Off by usual to keep normal goin's-on quiet.",
        "oledDisplay": "OLED display",
        "oneTwoThreeChannelsDepending": "Use one, two, or three lines by how many LED colours ya really wired.",
        "openSectionTuneDisplayWording": "Open dis bit to tune display words fer start-up, snitch goin's-on, alarm pop-ups, an' pairin'.",
        "openSectionTuneTextPrinted": "Open dis bit to tune da words printed on da panel screen. Each lot below runs a diff'rent panel moment.",
        "openSetupApWithoutPassword": "Open setup AP wivout password",
        "optionalBacklightControlTftPresets": "Extra backlight control fer TFT presets.",
        "optionalConnectReaderPinExplicitly": "Extra. Only hook to a sniffer pin clearly tagged WAKEUP, TOUCH, or finger-detect; uvverwise leave empty.",
        "optionalModules": "Extra modules",
        "optionalOledsRequiredSomeTft": "Extra fer OLEDs; needed by some TFT presets.",
        "optionalResetLineDisplaysExpose": "Extra reset line fer displays dat show it.",
        "optionalTftBacklightControl": "Extra TFT backlight control.",
        "otaPasswordValue": "OTA password value",
        "otaSecretName": "OTA secret name",
        "otaUpdateSecurity": "OTA update safety",
        "outputStaysConfiguredHoldTime": "Dis output stays on fer da set hold time when da tied snitch says stirrin'.",
        "pairingResultWakeDuration": "Pairin' result wake time",
        "pathDesignedActiveBuzzersBuilt": "Dis path is fer active buzzers wiv a built-in squealer. Da ESP32 just flicks da buzzer on an' off to make alarm beeps.",
        "pinMaxLength": "PIN most length",
        "pinPolicyArming": "PIN rule fer settin' guard",
        "pinPolicyDisarming": "PIN rule fer stand down",
        "pinoutPreview13Discrete": "Pinout peek fer 1-3 single LEDs",
        "pinsColumnsThenRows": "Pins 1-{{count}} count as columns, den pins {{start}}-{{end}} as rows.",
        "pinsRowsThenColumns": "Pins 1-{{count}} count as rows, den pins {{start}}-{{end}} as columns.",
        "pn532Cs": "PN532 CS",
        "pn532GndGround": "PN532 GND -> Ground",
        "pn532OutputEsp32ControllerInput": "PN532 output to ESP32 controller input.",
        "pn532SpiClock": "PN532 SPI clock",
        "pn532SpiWiring": "PN532 SPI wirin'",
        "pn532Vcc3v3VerifyBoard": "PN532 VCC -> 3V3 (check yer board)",
        "presetsLimitedVerifiedEsphomeDriver": "Presets stick to checked ESPHome driver/bus combos, not fancy shop names.",
        "previewShowsCurrentDisplayBus": "Da peek shows da display bus wirin' now plus da LED slot map tied to looked-after snitches from RUBISE.",
        "previewShowsPhysicalReceiverWiring": "Peek shows da real catcher wirin' only.",
        "quickVisualCheckBeforeSaving": "A quick eyeball before savin' or flashin'. Shows da pin plan, plug order, an' extra modules.",
        "rc522GndGround": "RC522 GND -> Ground",
        "rc522ResetNotConnected": "RC522 RESET -> Not connected",
        "rc522Vcc3v3": "RC522 VCC -> 3V3 only",
        "readsIso14443NfcTags": "Reads ISO 14443-A NFC tags an' sends every UID to da RUBISE Credential Manager.",
        "recommendedAlternativeRc522Rc522Pn532": "Boss-picked swap fer RC522. RC522 an' PN532 can't both sit in one panel plan.",
        "recommendedDefaultGpio4DataCommon": "Boss-picked usual: use GPIO4 fer DATA on common ESP32 relay builds. Peek follows da builder pick.",
        "recommendedGpios": "Use boss-picked GPIOs",
        "recommendedGpiosMirrorKnownGood": "Boss-picked GPIOs copy da old trusty controller layout. Change 'em if yer wirin' differs.",
        "recommendedGpiosPreselectedWorkingBaseline": "Boss-picked GPIOs are set up to work from da start. Change any to match yer wirin'.",
        "recommendedHomeAssistantAllowsAction": "Boss pick. When Home Assistant allows a doin' wivout PIN, need one press o' # before sendin' to dodge oopsies.",
        "redLed": "Red LED",
        "relayConnectionCaption": "Da peek shows da real catcher hook-up only: DATA -> {{pin}}, plus 3V3 an' GND.",
        "relayManagerCompat": "Built relay bursts go through {{burst}}, da node shouts itself wiv {{ping}}, an' da relay shows {{outgoing}} fer manager-run sync. Relay job profile now: comin' in {{incoming}}.",
        "relayV3SendsRawRf": "Relay sends raw RF bursts through da looked-after built-in RF Bridge route.",
        "relayV3WorkflowOpenedRegenerate": "Da gubbin's file is open. Rebuild it, eyeball it an' flash da gubbin yerself.",
        "relayWiringGuide": "Relay wirin' guide",
        "relayWiringPreview": "Relay wirin' peek",
        "requireConfirmationPinFreeActions": "Need confirm fer PIN-free doin's",
        "resolvedSpiBus": "Sorted SPI bus: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "RF burst got",
        "rfBurstTarget": "RF burst target",
        "rfReceiverGpio": "RF catcher GPIO",
        "routingLegend": "Wire key",
        "rowsFirst": "rows first",
        "rowsFirst2": "Rows first",
        "rubisePanelSetting": "Use RUBISE panel knob",
        "saveBeforeGenerating": "Save da module before buildin' YAML so da swapped map is what ships out.",
        "savedModuleUsedOptionalSecrets": "Saved wiv dis module an' used in da extra secrets.yaml peek.",
        "savedModuleWrittenDirectlyMain": "Saved wiv dis module an' written straight into da main YAML.",
        "screenText": "On-screen words",
        "seconds": "Seconds",
        "secretsModeExplainer": "secrets.yaml mode keeps da main gubbin YAML clean an' points at names kept in ESPHome's secrets.yaml. Plain mode writes da real key/password values straight into da built YAML.",
        "secretsModeKeepsMainYaml": "Secrets mode keeps da main YAML clean an' can build a matchin' secrets.yaml peek. Plain mode writes touchy values straight into da gubbin YAML.",
        "secretsYamlKeyFallbackProvisioning": "Da secrets.yaml key fer da fallback setup access point password. ESPHome/WPA passwords gotta be at least 8 characters.",
        "secretsYamlKeyUsedEsphome": "Da secrets.yaml key ESPHome uses fer API lockin'.",
        "secretsYamlKeyUsedLegacy": "Da secrets.yaml key fer da old ESPHome OTA password.",
        "selectGpio": "Pick GPIO",
        "selectManagedSensor": "Pick looked-after snitch",
        "sendWithoutPin": "Send wivout PIN",
        "sensorEventRepeatInterval": "Snitch event repeat gap",
        "sensorEventWakeDuration": "Snitch event wake time",
        "sensorLeds": "Snitch LEDs",
        "sensorOfType": "{{type}} snitch",
        "sensorWakeDuration": "Snitch wake time",
        "sentUpstreamHomeAlarm": "sent up to RUBISE",
        "setHardwareSwitchesJumpersSpi": "Set gubbin switches/jumpers to SPI mode before power",
        "setPn532BoardSwitchesJumpers": "Set da PN532 board switches or jumpers to SPI mode before powerin' it. Follow da volts printed on yer exact module.",
        "setupApPasswordValue": "Setup AP password value",
        "setupApSecretName": "Setup AP secret name",
        "setupApSecurity": "Setup AP safety",
        "shownHomeAssistantUsedSetup": "Shown in Home Assistant an' used fer da setup AP name.",
        "showsTimeAlarmStateMost": "Shows time, alarm state, an' latest looked-after snitch stirrin'.",
        "signalFlow": "Signal flow",
        "singleColumnLayoutShownSmaller": "One-column layout shows fer smaller snitch lots.",
        "singleLedsShownStandardTwo": "Single LEDs show as plain two-pin bits. Power/common returns show as pinout only an' ain't routed.",
        "spiDisplayHeader": "SPI display header",
        "startupMessageDuration": "Start-up message time",
        "startupScreenDuration": "Start-up screen time",
        "stateChangeRepeatInterval": "State change repeat gap",
        "stateCheckerCaption": "Da State Checker maps each LED slot to a looked-after snitch from RUBISE, so da on-gubbin dashboard shows yer real snitch IDs, not fixed names.",
        "stateCheckerReusesVerifiedDisplay": "State Checker reuses da checked display preset list from Alarm Panel, but only da display/output bits get built here.",
        "stateCheckerUsesManagedSensor": "Da State Checker uses looked-after snitch IDs from RUBISE. Give snitches in dis builder instead o' fixin' sensor_1, sensor_2, an' so on.",
        "stateCheckerWiringGuide": "State Checker wirin' guide",
        "stateCheckerWiringPreview": "State Checker wirin' peek",
        "stateHeartbeatWakeDuration": "State heartbeat wake time",
        "stateUpdateWakeDuration": "State update wake time",
        "stateWakeDuration": "State wake time",
        "switchBetweenSecondsMillisecondsEditing": "Swap between seconds an' milliseconds while tinkerin' display an' LED timin'.",
        "taggedBlue": "Tagged blue",
        "taggedGreen": "Tagged green",
        "taggedRed": "Tagged red",
        "theseLabelsFeedStraightGenerated": "Dese tags feed straight into da built display lambda, so ya can change panel words wivout hand-tinkerin' YAML after ship out.",
        "theseLabelsFeedStraightGenerated2": "Dese tags feed straight into da built State Checker display lambda, so ya can make dashboard words yer own wivout hand-tinkerin' YAML after ship out.",
        "timingEditorUnits": "Timin' tinkerer units",
        "timingValuesStoredMillisecondsCan": "Timin's are kept in milliseconds. Tinker 'em in seconds or raw milliseconds here.",
        "timingsOptionalDisplayWordingState": "Timin's an' extra display words fer da State Checker dashboard.",
        "transistorDriverStage5vActive": "Use a transistor or driver stage fer 5V active buzzers. Da builder keeps da same GPIO smarts, but da gubbin path gotta be buffered.",
        "triggerRepeatInterval": "Trigger repeat gap",
        "triggeredWakeDuration": "Triggered wake time",
        "uartLinesCrossEsp32Tx": "UART lines cross: ESP32 TX → sniffer RX, an' sniffer TX → ESP32 RX. Use shared ground an' da volts yer exact sniffer wants.",
        "unassigned": "Homeless",
        "upThreeSeparateSingleColor": "Use up to three single-colour LEDs. Tag 'em red, green, an' blue so dey act like a split RGB light.",
        "usedGenerateOptionalSecretsYaml": "Used to build da extra secrets.yaml peek. Gotta be at least 8 characters if punched in.",
        "usedGenerateOptionalSecretsYaml2": "Used to build da extra secrets.yaml peek.",
        "usedOledDisplayBus": "Used fer da OLED/display bus.",
        "useful3x3KeypadsPanelsDedicated": "Handy fer 3x3 keypads or panels wiv own Home/Away/Disarm buttons.",
        "usesEsphomeFingerprintGrowOver": "Uses ESPHome fingerprint_grow over UART. Sign-up an' proof are run in one spot by da Credential Manager.",
        "vcc3v3GndGroundIrq": "VCC: 3V3 only · GND: Ground · IRQ: Not connected",
        "visualGuideDisplayBusSensor": "Picture guide fer da display bus an' da snitch LED outputs set in da builder now.",
        "visualGuideEsp32RelayBoard": "Picture guide fer da ESP32 relay board an' da RF catcher wirin' path.",
        "wakeDisplayShowState": "Wake display / show state",
        "wiringBoardPins": "Pins on yer board",
        "wiringBoardPinsHelp": "Count da pins on both edges of yer board an' pick da same number here.",
        "wiringBuiltInScreen": "Built inta da board, nuffin' ta join.",
        "wiringChoiceCaution": "{{net}}, da ESP32 uses it too",
        "wiringChoiceSwap": "{{net}}, swap wiv {{pin}}",
        "wiringChoosePin": "Pick a pin",
        "wiringClear": "Scrape off ticks",
        "wiringFit": "Fit da window",
        "wiringFixAll": "Fix all",
        "wiringFixMove": "Move ta {{pins}}",
        "wiringFixScreen": "Use dese pins",
        "wiringFixUse": "Use {{pins}}",
        "wiringGenericBoard": "RUBISE don't know where da pins are on dis board, so it only lists da used ones. Go by da names printed on it.",
        "wiringIntro": "Point at a wire, a pin or a part ta follow it. Tick each one off when it's joined.",
        "wiringIssueBoot": "Da ESP32 checks dese pins too when it starts: {{pins}}. If da board won't start wiv all joined, move one of 'em ta anuvver pin.",
        "wiringIssueBuiltIn": "Da screen on dis board is wired ta fixed pins, so da settings gotta match: {{pins}}.",
        "wiringIssueConflict": "{{pin}} is used more dan once: {{parts}}.",
        "wiringIssueConsole": "Da USB line uses dese pins too: {{pins}}. USB upload can fail while somefin' is joined ta dem.",
        "wiringIssueFlash": "{{pin}} belongs ta da ESP32's own memory an' can't be used.",
        "wiringIssueInputOnly": "{{pin}} can only read signals, so it can't drive {{parts}}.",
        "wiringIssueMissing": "{{pin}} got no pin yet.",
        "wiringIssueNoPull": "{{pin}} got no pull resistor inside da ESP32, so {{parts}} would need one added by hand.",
        "wiringIssueNotOnBoard": "{{pin}} ain't one of da pins on dis board.",
        "wiringIssueOctal": "Boards wiv extra memory (da module name ends in R8 or R16) use dese pins fer it: {{pins}}. Check yers before ya join anyfin' dere.",
        "wiringMove": "{{pin}} is on {{net}}. Pick a lit pin ta move it. Green pins are free. Orange ones are grabbed by anuvver wire, which den swaps, or got a second job on da ESP32.",
        "wiringMoveMissing": "{{pin}} got no pin yet. Pick one of da lit pins.",
        "wiringMoveNone": "No uvver pin on dis board fits {{pin}}.",
        "wiringMoveTo": "Move ta",
        "wiringNeedBaseResistor": "1 kΩ resistor, fer da transistor",
        "wiringNeedBreadboard": "Breadboard, or a circuit board ta solder on",
        "wiringNeedButton": "Push button",
        "wiringNeedBuzzer3": "Active buzzer, 3.3 V",
        "wiringNeedBuzzer5": "Active buzzer, 5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "220–330 Ω resistor, fer da LEDs",
        "wiringNeedPullResistor": "10 kΩ resistor, fer pins wivout one inside",
        "wiringNeedRgbAnode": "RGB LED, common anode",
        "wiringNeedRgbCathode": "RGB LED, common cathode",
        "wiringNeedTransistor": "NPN transistor, like a BC547 or 2N2222",
        "wiringNeedUsb": "USB cable dat carries data too, not just power",
        "wiringNeedWires": "Jumper wires, or a few more",
        "wiringNeeds": "Wot ya need",
        "wiringNoFreePin": "No free pin left fer dis. Turn off a part, or use a board wiv more pins.",
        "wiringNotConnected": "Not joined",
        "wiringPinCount": "{{count}} pins",
        "wiringPlaceLeft": "Left edge of da board, pin {{hole}} from da antenna end",
        "wiringPlaceLeftInner": "Left side, inner row, pin {{hole}} from da antenna end",
        "wiringPlaceRight": "Right edge of da board, pin {{hole}} from da antenna end",
        "wiringPlaceRightInner": "Right side, inner row, pin {{hole}} from da antenna end",
        "wiringPreview": "Wirin' peek",
        "wiringPrint": "Print",
        "wiringPrintCheck": "Check before ya join anyfin'",
        "wiringPrintPart": "Part",
        "wiringPrintPin": "Pin on da part",
        "wiringPrintPlace": "Where ta find it",
        "wiringPrintProblems": "Fix dese troubles before ya join anyfin'",
        "wiringPrintTarget": "Joins ta",
        "wiringPrintWires": "Joins",
        "wiringProgress": "{{done}} of {{total}} joined",
        "wiringRail": "{{net}} rail",
        "wiringRailHint": "A rail is one long line of a breadboard, or a small join block. One wire from da board feeds it, an' every part dat needs {{net}} joins it.",
        "wiringRails": "Power rails",
        "wiringResistor": "A 220–330 Ω resistor in line wiv each color",
        "wiringSave": "Keep picture",
        "wiringStepBack": "Back",
        "wiringStepCount": "Wire {{step}} of {{total}}",
        "wiringStepDone": "Done, next",
        "wiringStepPower": "Keep da board unplugged while ya join da wires.",
        "wiringStepSkip": "Skip",
        "wiringSteps": "Wire it step by step",
        "wiringStepsFinished": "All joined",
        "wiringStepsFinishedHelp": "Before ya plug da board in, check again dat no 3V3 or 5V wire touches GND.",
        "wiringStepsLeave": "Show all",
        "wiringTick": "{{part}}: {{pin}} ta {{target}}",
        "wiringTransistor": "Use an NPN transistor like a BC547 or 2N2222. Da order of its legs (C, B, E) ain't da same on all, so check yers.",
        "wiringUartCross": "TX an' RX cross over between module an' board",
        "wiringVoltageChoice": "Check yer module: some need 3.3 V, others 5 V.",
        "wiringWhichBoard": "Yer board",
        "wiringWhichBoardHelp": "Boards wiv dis id come in more dan one shape. Pick da one dat looks like yers.",
        "wiringZoomIn": "Look closer",
        "wiringZoomOut": "Look farther",
        "writePlainValuesYaml": "Write plain values into da YAML",
        "writtenDirectlyMainYaml": "Written straight into da main YAML.",
        "writtenDirectlyMainYamlMust": "Written straight into da main YAML. Gotta be at least 8 characters.",
        "yamlCopied": "YAML copied.",
        "yamlGenerated": "YAML built.",
        "messages": {
          "state_checker_startup": {
            "title": "Start-up an' loafin'",
            "description": "Opens da words shown while da display boots, waits fer time, or is cut off from Home Assistant.",
            "fields": {
              "startup_title": {
                "label": "Start-up title",
                "help": "Top headin' shown durin' boot."
              },
              "startup_line1": {
                "label": "Start-up line 1",
                "help": "Main start-up line while da checker comes online."
              },
              "startup_line2": {
                "label": "Start-up line 2",
                "help": "Second start-up line under da headin'."
              },
              "no_time": {
                "label": "No-time tag",
                "help": "Shown when da checker got no good clock yet."
              },
              "ha_off": {
                "label": "HA offline tag",
                "help": "Shown when Wi-Fi's up but da HA API's offline."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Snitch an' alarm pop-ups",
            "description": "Opens da tags used fer snitch stirrin' now, backup snitch namin', an' guard/countdown messages.",
            "fields": {
              "sensor_title": {
                "label": "Snitch event title",
                "help": "Shown while a snitch LED/event pop-up's on."
              },
              "sensor_fallback": {
                "label": "Snitch backup name",
                "help": "Used when Home Assistant gives no snitch name."
              },
              "alarm_fallback": {
                "label": "Alarm backup tag",
                "help": "Backup words if a triggered alarm got no snitch tag."
              },
              "pending_title": {
                "label": "Guard-settin' title",
                "help": "Shown while da system counts down to an armed state."
              },
              "entry_title": {
                "label": "Entry delay title",
                "help": "Shown while da entry delay counts down an' da alarm can still stand down."
              },
              "pending_default_mode": {
                "label": "Guard-settin' backup plan",
                "help": "Used when da armed mode words are missin'."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Pairin' messages",
            "description": "Opens da tags used while pairin' is on an' fer pairin' success, twin, or failure.",
            "fields": {
              "pairing_title": {
                "label": "Pairin' title",
                "help": "Headin' shown while pairin' mode's on."
              },
              "pairing_result_title": {
                "label": "Pairin' result title",
                "help": "Headin' shown when pairin' finishes."
              },
              "pairing_success": {
                "label": "Pairin' success words",
                "help": "Main words shown fer good pairin'."
              },
              "pairing_duplicate": {
                "label": "Pairin' twin words",
                "help": "Main words shown when da snitch is already known."
              },
              "pairing_fail": {
                "label": "Pairin' failure words",
                "help": "Main words shown when pairin' fails."
              }
            }
          },
          "startup_idle": {
            "title": "Start-up an' loafin'",
            "description": "Opens da words shown while da panel boots, waits fer time, or is loafin' but not fully hooked yet.",
            "fields": {
              "startup_title": {
                "label": "Start-up title",
                "help": "Top headin' shown durin' da start-up screen."
              },
              "startup_line1": {
                "label": "Start-up line 1",
                "help": "Main first line shown while da panel comes online."
              },
              "startup_line2": {
                "label": "Start-up line 2",
                "help": "Second line shown under da start-up message."
              },
              "no_time": {
                "label": "No-time tag",
                "help": "Shown when da panel got no good clock yet."
              },
              "ha_off": {
                "label": "HA offline tag",
                "help": "Shown when da panel got juice but Home Assistant ain't hooked."
              }
            }
          },
          "arming_pin": {
            "title": "Guard an' PIN nudges",
            "description": "Opens da words used fer countdown, PIN punch readiness, an' da keypad flow.",
            "fields": {
              "pending_title": {
                "label": "Guard-settin' title",
                "help": "Headin' shown while da system counts down to an armed mode."
              },
              "entry_title": {
                "label": "Entry delay title",
                "help": "Shown while da entry delay counts down an' da alarm can still stand down."
              },
              "pending_default_mode": {
                "label": "Guard-settin' backup plan",
                "help": "Backup mode words shown when da exact armed mode ain't about."
              },
              "pin_ready_title": {
                "label": "PIN-ready title",
                "help": "Headin' shown after digits get punched an' da panel waits fer a doin'."
              },
              "pin_ready_detail": {
                "label": "PIN-ready bits",
                "help": "Littler helper line under da PIN-ready headin'."
              },
              "action_selected_title": {
                "label": "Doin' picked title",
                "help": "Little headin' shown after arm/disarm gets picked an' da panel waits fer proof."
              },
              "pin_confirm_detail": {
                "label": "Confirm bits",
                "help": "Littler helper line after a doin's picked, usually tellin' ya to punch PIN an' confirm wiv #."
              },
              "pinless_confirm_detail": {
                "label": "Pinless confirm bits",
                "help": "Helper line shown when a PIN-free doin's lined up fer confirm."
              },
              "cmd_pin_entry": {
                "label": "PIN punch tag",
                "help": "Order pop-up words shown while digits get punched."
              },
              "cmd_pin_ready": {
                "label": "PIN ready tag",
                "help": "Order pop-up words used when da keypad flow says PIN ready."
              }
            }
          },
          "sensor_alarm": {
            "title": "Snitch an' alarm pop-ups",
            "description": "Opens da tags used when snitch stirrin', alarm backup state, or plain order pop-ups show on screen.",
            "fields": {
              "sensor_title": {
                "label": "Snitch event title",
                "help": "Headin' shown over da current snitch/event pop-up."
              },
              "sensor_fallback": {
                "label": "Snitch backup name",
                "help": "Used when no snitch name's ready from Home Assistant."
              },
              "alarm_fallback": {
                "label": "Alarm backup tag",
                "help": "Backup tag used when da panel needs a plain alarm name."
              },
              "command_title": {
                "label": "Order title",
                "help": "Headin' shown over short order/doin' messages."
              }
            }
          },
          "pairing": {
            "title": "Pairin' messages",
            "description": "Opens da words used durin' pairin' mode an' fer pairin' success, twin, or failure.",
            "fields": {
              "pairing_title": {
                "label": "Pairin' title",
                "help": "Headin' shown while pairin' mode's on."
              },
              "pairing_result_title": {
                "label": "Pairin' result title",
                "help": "Headin' shown when a pairin' result's up."
              },
              "pairing_success": {
                "label": "Pairin' success words",
                "help": "Main result words fer a good pair."
              },
              "pairing_duplicate": {
                "label": "Pairin' twin words",
                "help": "Main result words when da snitch is already known."
              },
              "pairing_fail": {
                "label": "Pairin' failure words",
                "help": "Main result words when pairin' fails."
              }
            }
          },
          "commands": {
            "title": "Order an' doin' tags",
            "description": "Opens da short tags used fer answers when da panel wakes, hooks up, loses Wi-Fi, runs doin's, or reads RFID/thumbprint events.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Panel ready",
                "help": "Shown when da panel's booted an' ready."
              },
              "cmd_waiting_for_ha": {
                "label": "Waitin' on HA",
                "help": "Shown while an order waits on Home Assistant or da API link ain't about."
              },
              "cmd_ha_connected": {
                "label": "HA hooked",
                "help": "Shown when da HA API link comes back."
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi lost",
                "help": "Shown when da panel loses Wi-Fi."
              },
              "cmd_cleared": {
                "label": "Punch wiped",
                "help": "Shown after da clear-input doin' wipes da punched PIN."
              },
              "cmd_disarm_first": {
                "label": "Stand-down-first warnin'",
                "help": "Shown when guard's tried while da alarm's triggered."
              },
              "cmd_arm_home": {
                "label": "Guard, Mob In",
                "help": "Doin' tag shown when da panel asks Arm Home."
              },
              "cmd_arm_away": {
                "label": "Guard, Mob's Out",
                "help": "Doin' tag shown when da panel asks Arm Away."
              },
              "cmd_arm_night": {
                "label": "Night Guard",
                "help": "Doin' tag shown when da panel asks Arm Night."
              },
              "cmd_arm_vacation": {
                "label": "Guard, Gone Raidin'",
                "help": "Doin' tag shown when da panel asks Arm Vacation."
              },
              "cmd_arm_custom_bypass": {
                "label": "Own-way skip",
                "help": "Doin' tag shown when da panel asks Custom Bypass."
              },
              "cmd_disarm": {
                "label": "Stand Down",
                "help": "Doin' tag shown when da panel asks Disarm."
              },
              "cmd_pairing": {
                "label": "Pairin' doin'",
                "help": "Doin' tag shown when da panel starts pairin'."
              },
              "cmd_no_action": {
                "label": "No doin'",
                "help": "Shown when a key/button is mapped to do nuffin' on purpose."
              },
              "cmd_rfid_tag": {
                "label": "RFID tag",
                "help": "Shown when an RFID/NFC tag gets sniffed."
              },
              "cmd_finger": {
                "label": "Finger sniff",
                "help": "Shown while da thumbprint sniffer waits fer a finger."
              },
              "cmd_finger_ok": {
                "label": "Finger match",
                "help": "Shown when da thumbprint sniffer says match."
              },
              "cmd_finger_fail": {
                "label": "Finger fail",
                "help": "Shown when da thumbprint sniffer says no match."
              }
            }
          }
        },
        "types": {
          "relay": "ESP32 RF catcher bridge dat sends stored 433 MHz bursts to Home Assistant.",
          "state_checker": "ESP32 alarm goin's-on dashboard wiv per-snitch LEDs an' a shared status display.",
          "alarm_panel": "ESP32 keypad/display alarm panel wiv extra buttons, RC522, an' thumbprint sniffer.",
          "credential_reader": "Own ESP32 NFC/thumbprint sniffer wiv extra status lights."
        }
      }
    },
    "validation": {
      "required": "Needed",
      "invalid": "Duff"
    },
    "dialogs": {
      "confirmDelete": "Aye, krump it",
      "confirm": "Aye, Do It"
    },
    "notifications": {
      "title": "Da Shoutin'",
      "general": {
        "label": "General",
        "shortcuts": {
          "title": "Shortcuts",
          "devices": {
            "title": "Gubbinz",
            "description": "Eyeball shout gubbinz an' loudness override ways.",
            "action": "Open gubbinz"
          },
          "groups": {
            "title": "Mobs",
            "description": "Make an' run shout mobs.",
            "action": "Open mobs"
          },
          "rules": {
            "title": "Rules",
            "description": "Pick who hears each alarm goin'-on.",
            "action": "Open rules"
          },
          "escalation": {
            "title": "Gettin' louder",
            "description": "Shout extra targets if an alarm or SOS trouble stays unsorted.",
            "action": "Open gettin'-louder"
          },
          "reminder": {
            "title": "Nag",
            "description": "Set up still-triggered nag shouts.",
            "action": "Open nag"
          },
          "messageEditor": {
            "title": "Message Editor",
            "description": "Make shout words yer own per tongue an' goin'-on.",
            "action": "Open message editor"
          },
          "actionable": {
            "title": "Shouts wiv buttons",
            "description": "Let trusted phone shouts offer safe alarm an' SOS doin's.",
            "action": "Open button shouts"
          }
        }
      },
      "devices": {
        "label": "Gubbinz",
        "setupMoved": {
          "title": "Shout gubbin setup moved",
          "description": "Gubbin findin', delivery picks, testin', patchin', Companion safety, an' chuckin' are all run in Gubbinz now.",
          "total": "{{count}} live targets",
          "enabled": "{{count}} switched on",
          "removed": "{{count}} chucked",
          "help": "Mobs, event rules, gettin'-louder rules, Message Editor moulds, an' shout Old Scraps stay in Da Shoutin'.",
          "open": "Open Notification Devices",
          "total_one": "{{count}} live target"
        },
        "defaultMode": "Usual shout way",
        "defaultModeHelp": "Used fer every shout kind wivout its own way on dis gubbin, even Alarm Triggered an' Still-Triggered Reminder. A nastiness way ya never changed follows dis an' is never louder.",
        "defaultModeClarification": "A way picked fer a shout kind always wins. Uvverwise alarm, entry delay, settin' guard, an' nag shouts use dis usual, whatever nastiness da guard plan or Message Editor sets. SOS an' Snitch Yell rules use da nastiness ways below.",
        "severity": {
          "info": "Da Gossip",
          "warning": "Watch It",
          "critical": "Real Bad",
          "emergency": "Emergency"
        },
        "severityBehavior": {
          "title": "Nastiness ways",
          "description": "Pick if each nastiness sends quiet, shake, or noise shouts.",
          "osWarning": "Phone systems may still use dere own noise an' focus rules unless loudness override is on.",
          "resetDefaults": "Reset usuals"
        },
        "volumeOverride": {
          "title": "Loudness override",
          "description": "Use Real Bad shout payloads fer picked nastiness when da live way is Sound.",
          "allow": "Allow loudness/gubbin override",
          "severities": "Override nastiness",
          "profile": "Override profile",
          "profileCritical": "Real Bad shout",
          "profileAndroidAlarmStream": "Android alarm stream",
          "profileIosCritical": "iOS critical alert",
          "warning": "Only switch dis on fer alarm nastiness dat should smash through normal loudness.",
          "test": "Send test Real Bad shout",
          "testSent": "Test shout sent.",
          "testFailed": "Test shout didn't work.",
          "lastTest": "Last test bits",
          "effectiveMode": "Live way",
          "overrideActive": "Override goin'",
          "service": "Service",
          "payloadPreview": "Payload peek",
          "platformUnknownChooseProfile": "Platform not spotted. Pick Android alarm stream or iOS critical alert by hand fer override ya can trust."
        },
        "receipts": {
          "title": "Companion receipt trackin'",
          "description": "Where it's supported, ask da Home Assistant Companion App to confirm da phone got dis shout. Dis does not prove anyone read it.",
          "automatic": "By itself",
          "request": "Always ask",
          "disabled": "Shut off"
        },
        "alarmPresentation": {
          "title": "Triggered alarm yell",
          "description": "How dis gubbin shows a triggered alarm or SOS. Duress yells always stay sneaky.",
          "defaultsPanel": "Alarm panels start wiv a full-screen yell an' da alarm siren.",
          "defaultsPersonal": "Own phones start wiv a normal shout.",
          "style": "Yell style",
          "styles": {
            "notification": "Shout",
            "full_screen": "Full screen, over da lock screen"
          },
          "sound": "Racket",
          "sounds": {
            "default": "Same as shout knobs",
            "alarm": "Alarm siren",
            "notification": "Shout noise",
            "vibrate": "Shake only",
            "silent": "Quiet"
          },
          "persistent": "Keep till handled",
          "repeatSound": "Repeat da noise till opened",
          "reset": "Use usuals"
        },
        "lockScreenPrivacy": {
          "title": "Lock-screen secrets",
          "description": "Pick what da RUBISE app can show before da phone's unlocked. Da real shout inbox don't change.",
          "duress": "Duress shouts always use a sneaky plain yell an' never show doin's or pictures.",
          "companionNote": "On da Companion app dis text swaps out da whole yell, not just da lock-screen view, an' hid yells got no buttons or pictures. A Companion copy of a phone dat moved to RUBISE follows da stricter RUBISE knob too.",
          "full": "Show da lot",
          "hide_sensitive": "Hide touchy bits",
          "generic": "Show a plain alarm yell",
          "hide_names": "Hide mob an' snitch names"
        },
        "platform": {
          "title": "Platform",
          "detected": "Spotted platform",
          "effective": "Live platform",
          "source": "Source",
          "confidence": {
            "label": "Sureness",
            "high": "High",
            "medium": "Middlin'",
            "low": "Low",
            "unknown": "Dunno"
          },
          "sources": {
            "mobile_app_device_info": "Mobile app gubbin info",
            "mobile_app_entities": "Mobile app entities",
            "service_name": "Notify service name",
            "device_id": "Gubbin ID",
            "manual": "By-hand override",
            "auto": "Spot by itself",
            "unknown": "Dunno"
          },
          "override": "Platform override",
          "auto": "Spot by itself",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Mystery / careful",
          "help": "Auto-detect uses Home Assistant mobile app notes when ready. If it guesses wrong, pick Android or iOS by hand.",
          "detectedAndroidRecommendation": "Boss-picked override profile: Android alarm stream.",
          "detectedIosRecommendation": "Boss-picked override profile: iOS critical alert.",
          "unknownWarning": "Platform not spotted. Pick Android alarm stream or iOS critical alert by hand fer override ya can trust.",
          "profileMismatchWarning": "Picked profile don't match da spotted platform. RUBISE still goes wiv yer pick."
        },
        "actionInput": {
          "title": "Alarm buttons",
          "description": "How dis phone confirms Disarm, Silence siren an' False alarm from a shout. Da alarm PIN is enough, even from da lock screen.",
          "noScreenLock": "Dis phone got no screen lock, so da PIN keypad gets used till ya set one.",
          "methods": {
            "device_unlock": "Unlock dis phone (no PIN)",
            "pin_keypad": "PIN keypad pop-up",
            "pin_reply": "Type da PIN in da shout"
          }
        },
        "receives": {
          "title": "What dis gubbin gets",
          "description": "Each phone's owner can swap dese in da RUBISE app. Safety yells an' always-on yells can't be shut off.",
          "loadFailed": "Couldn't haul in dis list. Have anuvver go.",
          "skipOwnActions": "Skip me own doin's",
          "skipOwnActionsHelp": "Don't shout dis gubbin when it set or disarmed da alarm itself. Alarms, SOS, an' failures always come through.",
          "reasons": {
            "groups": "From {groups}",
            "direct": "Named in da rule",
            "sensorRules": "From da rules {rules}",
            "safety": "Always on fer safety",
            "admin": "Always on (yer pick)",
            "opt_in": "Not sent to its mobs; da owner can switch it on",
            "rule_off": "Shut off in da rules",
            "admins_only": "Only bosses can switch dis on",
            "not_offered": "Not offered to dis gubbin"
          },
          "viaPerson": "as {{name}}"
        },
        "phoneSettings": {
          "title": "Dis phone uses its own shout knobs",
          "upToDate": "Up to date wiv Home Assistant",
          "waiting": "Waitin' fer da phone to catch up on changes"
        }
      },
      "groupTab": "Mobs",
      "rules": "Rules",
      "reminder": "Nag",
      "rulesPanel": {
        "title": "Shout Rules",
        "description": "Pick who hears alarm, SOS, snitch, an' system goin's-on. Set repeat nags fer unsorted trouble.",
        "eventRouting": "Event routin'",
        "repeatPolicies": "Repeat / nag rules",
        "reminderPolicy": "Still-triggered nag rule",
        "reminderPolicyDescription": "Send follow-up shouts when an alarm or SOS state is still unsorted.",
        "remindersAreFollowUps": "Nags ain't new alarm goin's-on. Dey're follow-up shouts fer unsorted alarm or SOS.",
        "diagnostics": "Rule checks",
        "diagnosticsDescription": "Quick tallies fer da routin' now.",
        "routingCount": "{count} event routes",
        "enabledDevicesCount": "{count} switched-on gubbinz",
        "followsRule": "Follows “{rule}” till ya change it.",
        "phoneChoices": "On folks' phones",
        "safetyLocked": "Safety yell: always on. A phone can only stop all yells.",
        "alwaysOn": "Always on (folks can't shut it off)",
        "whoCanTurnOn": "Who else can switch it on",
        "optIn": {
          "anyone": "Anyone",
          "admins": "Bosses only",
          "none": "Nobody"
        },
        "ringThrough": "Yell through Silent an' Do Not Disturb",
        "ringThroughHelp": "Gets past da phone's Silent an' Do Not Disturb. Each RUBISE phone still follows its own knob: vibrate stays vibrate."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Still-triggered goin's-on nag",
          "description": "After da cool-off, send a nag while da alarm stays triggered."
        },
        "activityGateDescription": "Stirrin'-gated mode waits fer new snitch stirrin' after da cool-off. Timer mode sends when da cool-off ends while da alarm stays triggered. Use Escalation to shout extra targets or fire auto-doin's.",
        "requireNewSensorEvent": "Need new snitch stirrin'",
        "requireNewSensorEventDescription": "When on, nags only go after new snitch stirrin' past da cool-off. Shut off to send timer nags while da alarm stays triggered.",
        "useWatchdogDelay": "Use trigger timeout as cool-off",
        "useWatchdogDelayDescription": "Use da guard plan's trigger timeout as da nag cool-off.",
        "customDelay": "Goin's-on nag cool-off",
        "customDelayDescription": "New snitch stirrin' gotta happen after dis much time since da alarm triggered, or since da last nag.",
        "actionableReminder": "Nags wiv buttons",
        "actionableReminderDescription": "When button shouts are on, nags can carry doin's. Da nag itself still gets run from dis tab.",
        "actionableReminderActive": "Nag shouts carry fresh buttons when sent to supported phones."
      },
      "messageEditor": {
        "title": "Message Editor",
        "description": "Make shout titles an' words yer own. Moulds can be swapped per tongue or per gubbin. If an own mould's duff, RUBISE falls back to safe usuals so shouts never get blocked.",
        "enableCustomTemplates": "Switch on own message moulds",
        "enableCustomTemplatesHelp": "When off, RUBISE uses da built-in tongue usuals fer every shout.",
        "scope": {
          "label": "Tinker reach",
          "language": "Yappin' tongue",
          "device": "Gubbin"
        },
        "mode": {
          "languageTemplates": "Tongue moulds",
          "deviceTemplates": "Gubbin moulds"
        },
        "language": {
          "label": "Yappin' tongue",
          "devicesUsing": "{count} gubbin(s) use dis shout tongue.",
          "impact": "Changes here hit {count} gubbin(s) unless dey got dere own override."
        },
        "languageList": {
          "title": "Tongue moulds",
          "deviceCount": "{count} gubbin(s)",
          "customCount": "{count} own mould(s)",
          "usingDefaults": "Usin' usuals"
        },
        "device": {
          "label": "Gubbin",
          "fallback": "Gubbin tongue: {language}. Backup: gubbin override, den tongue override, den tongue usual, den English usual.",
          "inheritsLanguage": "Dis gubbin copies da own {language} mould till ya save a gubbin override."
        },
        "deviceList": {
          "title": "Gubbin moulds",
          "customCount": "{count} gubbin override(s)",
          "usingInherited": "Usin' tongue/usual moulds"
        },
        "eventType": {
          "label": "Event kind",
          "defaultDescription": "Mould fer dis shout goin'-on."
        },
        "editor": "Mould",
        "delivery": {
          "title": "Delivery ways",
          "description": "Pick how dis goin'-on gets delivered. Runs quiet, shake, noise, an' loudness override, not da words.",
          "useEventDefaultWithValue": "Use event usual · {behavior}",
          "useInheritedWithValue": "Copy inherited ways · {behavior} from {source}",
          "fromSource": "{behavior} from {source}",
          "selected": "Picked: {behavior}",
          "effective": "Live: {behavior}",
          "sourceLabel": "From: {source}",
          "resolved": "Sorted delivery: {behavior} from {source}.",
          "preview": "Delivery: {behavior} from {source}.",
          "testResult": "Last test used {behavior} from {source}. Live way: {mode}. Loudness override: {override}.",
          "guideTitle": "Delivery ways guide",
          "guide": "Event usual keeps RUBISE's boss-picked ways fer da shout kind. Gubbin usual uses each gubbin's own Silent, Vibrate, or Sound way. Nastiness picks use dat gubbin's nastiness table an' may use loudness override if da gubbin lets it.",
          "modeSeverityInheritance": "Fer Alarm Triggered an' Still-Triggered Reminder, Inherit uses da guard plan nastiness grabbed when trouble starts. A clear Message Editor pick comes first; clearly pickin' Device default skips da plan nastiness.",
          "ruleSeverityUnavailable": "Rule nastiness only shows fer shout kinds dat carry a rule or event nastiness, like Snitch Yells.",
          "recommendations": {
            "general": "Use event usual unless dis goin'-on needs its own delivery override.",
            "alarm": "Boss pick fer alarm life goin's-on: Use device default mode, so alarm shouts follow each gubbin's usual shout way.",
            "sos": "Boss pick fer SOS / Duress goin's-on: Emergency nastiness, unless a silent-duress rule keeps it hushed on purpose.",
            "sensorAlert": "Boss pick fer Snitch Yells: Use rule nastiness, so each yell rule says info, warning, Real Bad, or emergency."
          },
          "options": {
            "inherit": "Use event usual",
            "device_default": "Use gubbin usual way",
            "info": "Da Gossip",
            "warning": "Watch It",
            "critical": "Real Bad",
            "emergency": "Emergency",
            "rule_severity": "Use rule nastiness"
          },
          "behavior": {
            "inherit": "Copied ways",
            "device_default": "Gubbin usual way",
            "info": "Da Gossip",
            "warning": "Watch It",
            "critical": "Real Bad",
            "emergency": "Emergency",
            "rule_severity": "Rule nastiness"
          },
          "optionDescriptions": {
            "inherit": "Use RUBISE's usual delivery ways fer dis goin'-on kind.",
            "device_default": "Use each gubbin's usual shout way. Dat's da normal alarm path.",
            "info": "Deliver as Info wiv each gubbin's Info ways.",
            "warning": "Deliver as Warning wiv each gubbin's Warning ways.",
            "critical": "Deliver as Critical wiv each gubbin's Critical ways.",
            "emergency": "Deliver as Emergency wiv each gubbin's Emergency ways.",
            "rule_severity": "Use da nastiness from da Snitch Yell rule or goin'-on."
          },
          "receipts": {
            "title": "Companion receipt confirm",
            "description": "Ask da Home Assistant Companion App to confirm dis shout got to da phone. Targets wivout support still just show taken by Home Assistant.",
            "inherit": "Use gubbin an' Old Scraps knobs",
            "request": "Ask fer receipt confirm",
            "disabled": "Do not ask fer receipts"
          },
          "sources": {
            "runtime_override": "peek override",
            "device_override": "gubbin override",
            "language_override": "tongue override",
            "event_default": "event usual",
            "safe_fallback": "safe backup"
          },
          "source": {
            "runtime_override": "Peek override",
            "device_override": "Gubbin override",
            "language_override": "Tongue override",
            "event_default": "Event usual",
            "rule_severity": "Snitch Yell rule",
            "safe_fallback": "Safe backup",
            "invalid_fallback": "Duff backup",
            "languageOverrideNamed": "{language} tongue override",
            "deviceOverrideNamed": "{device} gubbin override"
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
        "subtitleField": "Under-title",
        "imageField": "Shout picture",
        "imageHelp": "Extra Home Assistant path startin' wiv /api/ or /local/. RUBISE downloads one picture straight wiv da signed-in account; redirects, odd kinds, an' files over 2 MB get turned away.",
        "imagePreview": "Picture: {path}",
        "advancedActions": "Extra button tags",
        "primaryAction": "Main button tag",
        "secondaryAction": "Second button tag",
        "actionLabels": {
          "acknowledge": "Heard Ya",
          "arm": "Set Guard",
          "arm_now": "Set Guard now",
          "clear": "Wipe",
          "clear_with_pin": "Clear wiv PIN",
          "disarm": "Stand Down",
          "disarm_with_pin": "Stand down wiv PIN",
          "false_alarm": "False alarm",
          "false_alarm_with_pin": "False alarm (PIN)",
          "open": "Open doin'",
          "open_rubise": "Open RUBISE",
          "silence": "Hush doin'",
          "silence_siren": "Hush siren",
          "silence_siren_with_pin": "Hush siren (PIN)"
        },
        "actionLabelsHelp": "Button tags get saved fer supported shout platforms. Leave blank to copy usuals.",
        "placeholders": {
          "title": "Ready placeholders",
          "description": "Click a placeholder to copy it. Only listed ones are allowed; mystery or unsafe ones get turned away at check. Use translated tag placeholders like {mode_label}, {alarm_state_label}, an' {severity_label} fer folk-friendly words.",
          "translatedLabels": "Translated tags",
          "translatedLabelsHelp": "Use dese fer alarm states, plans, nastiness, snitch kinds, sources, doin's, results, an' whys in da picked shout tongue.",
          "namesAndIds": "Names an' IDs",
          "namesAndIdsHelp": "Names an' tags from da event, like snitch, turf, mob member, trouble, rule, or schedule bits.",
          "timing": "Timin'",
          "timingHelp": "Readable time placeholders like {duration_text} an' {remaining_text} come in da picked shout tongue.",
          "rawAdvanced": "Raw big-brain values",
          "rawAdvancedHelp": "Raw placeholders are handy fer checks or outside auto-doin's, but might show stored ids like armed_home.",
          "other": "Uvver placeholders",
          "otherHelp": "Extra safe values dis shout event supports."
        },
        "preview": {
          "title": "Peek",
          "action": "Peek message",
          "ok": "Peek good",
          "invalid": "Duff mould"
        },
        "defaultPreview": "Tongue usual",
        "customPreview": "Own peek",
        "inheritedPreview": "Copied backup",
        "devicePreview": "Gubbin own peek",
        "resetEvent": "Reset event",
        "resetLanguage": "Reset tongue",
        "resetDevice": "Reset gubbin",
        "resetAll": "Reset all moulds",
        "sendTest": "Send test",
        "testTarget": "Test target",
        "selectTarget": "Pick a gubbin or mob",
        "testHelp": "Sends a test shout wiv sample event data. Routin' an' nastiness ways stay da same.",
        "testSent": "Test shout sent.",
        "saved": "Shout mould saved.",
        "importExport": "Haul In / Ship Out",
        "importExportHelp": "Ship out only own overrides. Haul-ins get checked before swappin' current ones.",
        "exportTemplates": "Ship out moulds",
        "importTemplates": "Haul in moulds",
        "importJson": "Mould JSON",
        "importInvalidJson": "Mould haul-in gotta be good JSON.",
        "loadFailed": "Couldn't haul in shout moulds.",
        "updateFailed": "Couldn't update shout moulds.",
        "resetFailed": "Couldn't reset shout moulds.",
        "exportFailed": "Mould ship-out didn't work.",
        "importFailed": "Mould haul-in didn't work.",
        "importSucceeded": "Mould haul-in done.",
        "futureReady": "Dis event kind is ready fer moulds but da pipe might not send it yet.",
        "emergencyWarning": "SOS, Duress, an' alarm-triggered words are emergency words. Keep 'em clear an' easy to spot.",
        "fallbackChain": "Gubbin override -> tongue override -> tongue usual -> English usual -> emergency backup",
        "statusHelp": "Da picked mould follows da backup chain by itself. Duff own words get ignored at delivery.",
        "resetOptions": "Reset picks",
        "resetOptionsHelp": "Reset doin's only chuck own overrides. Built-in usuals an' safe backups stay ready.",
        "actions": {
          "save": "Save override",
          "reset": "Reset to usual",
          "test": "Send test shout",
          "import": "Haul in moulds",
          "export": "Ship out moulds",
          "saveLanguageOverride": "Save tongue override",
          "saveDeviceOverride": "Save gubbin override",
          "resetThisEvent": "Reset dis goin'-on",
          "resetSelectedLanguage": "Reset picked tongue",
          "resetSelectedDevice": "Reset picked gubbin",
          "resetAllCustomTemplates": "Reset all own moulds"
        },
        "status": {
          "usingDefault": "Usin' usual",
          "unsavedChanges": "Changes not saved",
          "languageOverride": "Own tongue override goin'",
          "deviceOverride": "Own gubbin override goin'",
          "deviceAndLanguageOverride": "Gubbin override goin'; tongue override dere too",
          "inheritsLanguageOverride": "Copyin' tongue override",
          "invalidIgnored": "Duff override ignored",
          "languageOverrideActive": "Own tongue override goin'",
          "deviceOverrideActive": "Own gubbin override goin'",
          "languageOverrideAvailable": "Tongue override ready"
        },
        "errors": {
          "unknownPlaceholder": "Mystery placeholder",
          "noDevices": "No shout gubbinz set up yet. Add one before makin' gubbin-own message overrides.",
          "saveFailed": "Save didn't stick",
          "previewFailed": "Peek didn't work"
        },
        "confirmReset": {
          "title": "Reset shout mould?",
          "body": "Reset dis override to da copied usual? Delivery keeps goin' wiv da backup chain.",
          "allBody": "Reset all own shout moulds? Built-in tongue usuals stay."
        },
        "fallbackOrder": {
          "title": "Backup order",
          "view": "Peek backup order",
          "deviceOverride": "Gubbin override",
          "languageOverride": "Tongue override",
          "languageDefault": "Tongue usual",
          "englishDefault": "English usual",
          "emergencyFallback": "Emergency backup"
        },
        "fallback": {
          "custom": "Usin' own mould",
          "languageDefault": "Usin' tongue usual",
          "englishDefault": "Usin' English usual",
          "hardcoded": "Usin' emergency backup"
        },
        "warnings": {
          "title": "Mould warnin'",
          "saveAnyway": "Save anyway",
          "ignoreForTemplate": "Ignore fer dis mould",
          "insertPlaceholder": "Bung in {placeholder}",
          "missingPlaceholder": {
            "title": "Boss-picked placeholder missin': {placeholder}",
            "description": "Dis placeholder puts in RUBISE's translated alarm state or event value, like Triggered, Guardin' Mob In, or Disarmed. It helps folks see why da shout came, but leave it out if yer words are clearer."
          },
          "emergencyClarity": {
            "title": "Emergency clearness warnin'",
            "description": "Dis shout is fer SOS, duress, panic, or emergency. Make da emergency kind clear to da folk. Use {incident_type}, {source}, {time}, or yer own clear words in dis tongue."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} shows da stored value, not translated words",
            "description": "Dis puts in da inside value, like armed_home. Use {replacement} when folks should see words in dere shout tongue."
          }
        },
        "stateLabels": {
          "title": "State tags",
          "description": "{alarm_state_label}, {mode_label}, an' {severity_label} use RUBISE's translated tags fer da picked shout tongue. Raw placeholders like {mode} stay ready fer big-brain or check moulds.",
          "triggered": "TRIGGERED",
          "armedHome": "Guardin', mob in",
          "armedAway": "Guardin', mob out",
          "disarmed": "Stood down",
          "pending": "Hangin' on",
          "sosTriggered": "SOS / Duress TRIGGERED",
          "sosCleared": "SOS / Duress cleared"
        },
        "unsaved": {
          "title": "Mould changes not saved",
          "body": "Ya got mould changes not saved. Save 'em, bin 'em, or call off to keep tinkerin'.",
          "save": "Nail It Down",
          "discard": "Bin It",
          "cancel": "Nah"
        },
        "validation": {
          "errorTitle": "Mould cock-up",
          "empty_required": "Dis field's needed fer dis emergency goin'-on",
          "unsupported_syntax": "Only simple {name} placeholders work. Brackets, | an' ; ain't allowed.",
          "invalid_media_path": "Use a safe Home Assistant /api/ or /local/ picture path",
          "media_placeholders_not_supported": "Picture paths can't hold placeholders",
          "unknown_placeholder": "Mystery placeholder",
          "sensitive_placeholder": "Touchy placeholders ain't allowed",
          "too_long": "Words too long",
          "missing_recommended_placeholder": "Boss-picked placeholder missin'",
          "critical_terms_missing": "Emergency moulds gotta clearly name da emergency kind",
          "target_required": "Pick a test target",
          "save_failed": "Save didn't stick",
          "preview_failed": "Peek didn't work",
          "test_failed": "Test failed",
          "invalid": "Duff mould",
          "raw_duration_seconds": "Dis uses raw seconds. Use {duration_text} or {remaining_text} fer a more natural shout.",
          "raw_enum_placeholder": "Dis placeholder puts in an inside value. Use da matchin' *_label placeholder fer translated words."
        },
        "testFailed": "Da test shout couldn't be sent.",
        "rubise": {
          "deviceDeliveryNote": "Dis phone uses da RUBISE app. Yer title, words an' button tags show as written. Nastiness only picks Real Bad or emergency; noise, shake an' loudness override are only fer Companion app phones.",
          "companionBehavior": "Follows da picked ways: noise, shake, shout channel, an' loudness override where da gubbin lets it.",
          "appBehavior": "Shows yer title, words an' buttons. Alarm, SOS an' duress yells always use da alarm channel, nastiness picks Real Bad or emergency, an' duress stays quiet. Da phone's own shout knobs can make yells quieter.",
          "lengthHint": "Over cloud delivery, RUBISE app phones show up to 128 bytes of title an' 512 bytes of text.",
          "actionLengthHint": "Over cloud delivery, RUBISE app phones show up to 40 characters per button tag.",
          "titleCut": "Dis title is over 128 bytes an' gets chopped on cloud delivery.",
          "bodyCut": "Dis text is over 512 bytes an' gets chopped on cloud delivery.",
          "speechNote": "Spoken yells dat must not say names only use yer words when dey got no person, sensor or zone placeholders. Uvverwise dey use da usual words.",
          "lockScreenNote": "If a phone hides yell bits on da lock screen, da RUBISE app shows its plain words dere instead o' dis message.",
          "previewTitle": "RUBISE app peek: {{device}}",
          "previewSeverity": "Shown as: {{severity}}",
          "severity": {
            "emergency": "Emergency (alarm channel)",
            "critical": "Critical (alarm channel)",
            "high": "High priority",
            "app_default": "App usual"
          }
        },
        "textFallback": "If dis event got no words of its own, it nicks yer words for \"{{event}}\"."
      },
      "history": {
        "title": "Old Scraps",
        "heading": "Shout Old Scraps",
        "description": "Latest shout delivery goes from RUBISE Home Alarm. Notes kept up to 7 days an' tidied by demselves.",
        "retention": "Keepin'",
        "retentionDays": "{days} day(s)",
        "retentionHelp": "Shout Old Scraps is short-term trouble-chasin' notes, not forever trouble keepin'.",
        "storeMessagePreview": "Keep shout message peek in Old Scraps",
        "storeMessagePreviewWarning": "Message peeks may hold alarm an' house bits. Keep shut off unless ya need to chase delivery trouble.",
        "receiptThreshold": "Receipt timeout (minutes)",
        "receiptThresholdHelp": "After dis time, a taken phone shout wiv no Companion receipt shows as no receipt seen. Allowed range: 5–60 minutes.",
        "retry": "Have Anuvver Go",
        "clearHistory": "Wipe shout Old Scraps",
        "clearHistoryConfirm": "Wipe shout Old Scraps? Alarm Old Scraps, SOS Old Scraps, trouble, an' shout knobs ain't touched.",
        "clearHistoryDone": "Shout Old Scraps wiped.",
        "clearHistoryFailed": "Couldn't wipe shout Old Scraps.",
        "settingsSaved": "Shout Old Scraps knobs saved.",
        "settingsFailed": "Couldn't save shout Old Scraps knobs.",
        "last24Hours": "Last 24 hours",
        "last2Days": "Last 2 days",
        "last3Days": "Last 3 days",
        "last7Days": "Last 7 days",
        "customRange": "Own range",
        "timeRange": "Time range",
        "destinationDevice": "Gettin' gubbin",
        "destinationGroup": "Gettin' mob",
        "result": "How it went",
        "categoryFilter": "Kind",
        "allDevices": "All gubbinz",
        "allGroups": "All mobs",
        "allResults": "All results",
        "allCategories": "All kinds",
        "clearFilters": "Wipe sifts",
        "loadMore": "Haul in more",
        "noRecords": "No shout goes in dis time range. Send a test shout or wait fer da next RUBISE goin'-on.",
        "noMatches": "No shouts match dese sifts.",
        "historyUnavailable": "Shout Old Scraps ain't about fer now. RUBISE can still shout as normal.",
        "unknownDestination": "Mystery destination",
        "viaGroup": "via {group}",
        "sentAt": "Sent to Home Assistant at {time}",
        "acceptedAt": "Home Assistant took it at {time}",
        "notSent": "Not sent",
        "notAccepted": "Not taken yet",
        "receiptUntil": "waitin' till {time}",
        "viewDetails": "Peek",
        "directDevice": "Straight gubbin",
        "defaultSeverity": "Gubbin usual",
        "detailTitle": "Shout {status}",
        "messagePreview": "Message peek",
        "column": {
          "time": "Time",
          "result": "How it went",
          "destination": "Destination",
          "reason": "Why",
          "category": "Kind",
          "delivery": "Delivery",
          "details": "Bits"
        },
        "status": {
          "accepted": "Taken",
          "failed": "Failed",
          "skipped": "Skipped",
          "pending": "Hangin' on",
          "interrupted": "Cut off"
        },
        "resultHelp": {
          "accepted": "Home Assistant took da notify service ask.",
          "failed": "RUBISE couldn't send da shout ask.",
          "skipped": "RUBISE didn't send dis shout on purpose.",
          "pending": "Da shout ask ain't reached a final result yet.",
          "interrupted": "RUBISE restarted or reloaded before da final result was known."
        },
        "category": {
          "alarm_lifecycle": "Alarm life",
          "actionable_alarm": "Alarm wiv buttons",
          "sos_duress": "SOS / Duress, Oi!",
          "sensor_alerts": "Snitch Yells",
          "temporary_access": "Short-stay entry",
          "phone_departure": "Phone leavin' guard",
          "system": "Boss Tent",
          "test": "Test"
        },
        "detail": {
          "result": "How it went",
          "time": "Time",
          "sendAttemptedAt": "Send go",
          "haAcceptedAt": "Home Assistant took it",
          "deviceDelivery": "Gubbin delivery confirm",
          "receipt": "Companion receipt",
          "interaction": "Pokin'",
          "destination": "Destination",
          "originalRoute": "First route",
          "category": "Kind",
          "reason": "Why",
          "severity": "Nastiness",
          "deliveryBehavior": "Delivery ways",
          "alarmMode": "Guard plan snapshot",
          "modeNotificationSeverity": "Plan shout nastiness",
          "requestedDeliveryBehavior": "Asked delivery ways",
          "effectiveDeliveryBehavior": "Live delivery ways",
          "effectiveNotificationMode": "Live gubbin way",
          "deliveryResolutionSource": "Sorted from",
          "messageEditorScope": "Message Editor reach",
          "language": "Yappin' tongue",
          "actionable": "Has buttons",
          "availableActions": "Ready doin's",
          "authorizationMethod": "Okayin' way",
          "authorizationResult": "Okayin' result",
          "authorizationReason": "Okayin' why",
          "assignedUser": "Given mob member",
          "sourceEvent": "Source event",
          "failureReason": "Why it failed",
          "messagePreview": "Message peek"
        },
        "authorizationMethods": {
          "secure_device": "Safe gubbin okayin'",
          "rubise_pin": "RUBISE PIN",
          "trusted_device": "Clearly trusted gubbin"
        },
        "authorizationResults": {
          "accepted": "Taken",
          "rejected": "Turned away"
        },
        "deviceDelivery": {
          "not_available": "No gubbin delivery receipt fer dis target. Home Assistant took da ask, but RUBISE can't prove da phone showed it.",
          "not_confirmed": "Not confirmed by da gubbin.",
          "confirmed": "Confirmed by da gubbin.",
          "failed": "Gubbin delivery failed."
        },
        "receiptState": {
          "not_requested": "No receipt asked.",
          "awaiting_receipt": "Waitin' on Companion receipt.",
          "receipt_confirmed": "Companion receipt confirmed.",
          "receipt_confirmed_late": "Companion receipt confirmed after da timeout.",
          "receipt_event_unmatched": "Companion receipt event seen but not matched.",
          "no_receipt_observed": "No Companion receipt spotted.",
          "unsupported": "Receipt trackin' ain't supported fer dis target."
        },
        "receiptMatch": {
          "device_alias": "matched gubbin",
          "no_device_id": "matched wivout gubbin id",
          "token_only": "matched by receipt token",
          "fallback_correlation": "matched by shout notes",
          "fallback_content": "matched by shout stuff",
          "fallback_message": "matched by shout message"
        },
        "receiptDiagnosticsTitle": "Latest Companion receipt event couldn't be matched.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "Da phone sent a receipt event, but RUBISE couldn't match it to one shout note.",
          "unmatched_cleared_event": "Da phone sent a cleared event, but RUBISE couldn't match it to one shout note.",
          "ambiguous_tokenless_receipt": "Da receipt event had no delivery token an' matched more dan one waitin' shout.",
          "receipt_not_requested": "Da event matched a shout dat wasn't askin' fer a Companion receipt."
        },
        "interactionState": {
          "none": "No shout button used.",
          "action_used": "Shout button used.",
          "notification_cleared": "Shout cleared."
        },
        "deliveryBehavior": {
          "device_default": "Gubbin usual",
          "info": "Da Gossip",
          "warning": "Watch It",
          "critical": "Real Bad",
          "emergency": "Emergency",
          "rule_severity": "Rule nastiness"
        },
        "notificationMode": {
          "silent": "Quiet",
          "vibrate": "Shake",
          "sound": "Racket"
        },
        "resolutionSource": {
          "message_editor_device": "Message Editor gubbin override",
          "message_editor_language": "Message Editor tongue override",
          "message_editor_event": "Message Editor event override",
          "message_editor_device_default": "Clear Message Editor gubbin usual",
          "message_editor_rule_severity": "Message Editor rule nastiness",
          "arm_mode": "Guard plan trouble snapshot",
          "arm_mode_device_default": "Guard plan gubbin-usual rule",
          "device_default": "Shout gubbin usual",
          "fallback_device_default": "Safe gubbin-usual backup"
        },
        "messageEditorScope": {
          "device": "Gubbin",
          "language": "Yappin' tongue",
          "event": "Event"
        },
        "reason": {
          "alarmTriggered": "Alarm triggered by {sensor_name}",
          "entryDelay": "Entry delay started fer {sensor_name}",
          "stillTriggeredActivity": "Alarm been triggered fer {minutes} minute(s)",
          "alarmEscalation": "Alarm gettin' louder fer unsorted triggered alarm",
          "sos": "SOS / Duress trouble shout",
          "sensorAlert": "Snitch Yell rule {rule_name}",
          "temporaryAccess": "Short-stay entry shout fer {user_name}",
          "locationAutoArm": "Phone leavin' guard shout fer {profile_name}",
          "test": "Test shout",
          "system": "System shout"
        }
      },
      "enableNotifications": "Switch on shouts",
      "enableNotificationsHelp": "Lets RUBISE Home Alarm send shouts to set targets.",
      "noTargets": "No shout targets set up.",
      "targets": {
        "rubiseApp": "RUBISE App",
        "assignedUser": "Given to {{user}}",
        "status": {
          "ready": "Ready",
          "disabled": "Shut off",
          "needs_attention": "Needs a lookin' at"
        },
        "companionApp": "Companion App"
      },
      "silent": "Quiet",
      "vibrate": "Shake",
      "sound": "Racket",
      "sameAsNotificationMode": "Same as shout way",
      "customEventMeta": "Own event: {{event}}",
      "compatibility": {
        "addTarget": "Bung in shout target",
        "addEventOutput": "Bung in Event Output",
        "targetType": "Target kind",
        "targetTypes": {
          "mobileApp": "Mobile App",
          "html5Push": "Browser Push (HTML5)",
          "notifyEntity": "Notify entity",
          "legacyNotifyService": "Old notify service",
          "eventOutput": "Event Output",
          "generic": "Shout target"
        },
        "payloadProfile": "Payload profile",
        "outputMode": "Output way",
        "payloadPreset": "Payload preset",
        "capabilityCount": "{{count}} smarts",
        "capabilitiesTitle": "Link smarts",
        "capabilitiesHelp": "Knobs stick to what dis target can do. Unsupported phone noise, Real Bad loudness, an' button knobs ain't used.",
        "eventOutputSummary": "Fires a secrets-safe Home Assistant event in {{mode}} mode wiv da {{preset}} payload preset.",
        "eventOutputPrivacy": "Event Outputs show a small, secrets-safe wrapper. Dey never hold PINs, doin' tokens, keys, or raw shout service setup.",
        "capabilityCount_one": "{{count}} smart"
      },
      "notificationLanguage": "Shout tongue",
      "delivery": "Delivery",
      "deliveryHelp": "Dis target sends own events instead o' phone shouts.",
      "notificationMode": "Shout way",
      "notificationModeHelp": "Runs how dis gubbin gets shouts.",
      "escalation": "Gettin' louder",
      "escalationHelp": "Repeat shouts while da alarm stays live.",
      "repeatInterval": "Repeat gap (seconds)",
      "maxRepeats": "Most repeats",
      "maxRepeatsHelp": "0 = repeat till da alarm ain't live no more.",
      "escalationOverride": "Gettin'-louder way",
      "virtualAllHelp": "Pretend mob holdin' every switched-on shout gubbin.",
      "builtInGroupHelp": "Built-in mob run by RUBISE Home Alarm.",
      "customGroupHelp": "Own shout target mob.",
      "noDevices": "No gubbinz.",
      "noEnabledDevices": "No switched-on gubbinz.",
      "customGroups": "Own mobs",
      "customGroupsHelp": "Make reusable shout mobs fer rules.",
      "addGroup": "Bung in mob",
      "editGroup": "Tinker mob",
      "addNotificationGroup": "Bung in shout mob",
      "groupName": "Mob name",
      "groupNameRequired": "Mob name needed.",
      "internalKey": "Inside key",
      "builtInFixedKey": "Dis built-in mob uses a fixed key.",
      "members": "Members",
      "noTargetsConfigured": "No targets set up.",
      "nobody": "Nobody",
      "ruleHelp": "Pick which mobs or gubbinz get each event kind.",
      "disabled": "shut off",
      "enabled": "switched on",
      "notifyGroups": "Shout mobs",
      "individualDevices": "Single gubbinz",
      "stillTriggeredReminder": "Still-triggered goin's-on nag",
      "stillTriggeredReminderHelp": "After da cool-off, send a nag while da alarm stays triggered. Keep new-snitch stirrin' needed fer stirrin'-gated nags, or shut it off fer timer nags.",
      "requireNewSensorEvent": "Need new snitch stirrin'",
      "requireNewSensorEventHelp": "When on, nags only go after new snitch stirrin' past da cool-off. Shut off to send timer nags while da alarm stays triggered.",
      "useWatchdogDelay": "Use trigger timeout as cool-off",
      "useWatchdogDelayHelp": "Use da guard plan's trigger timeout as da nag cool-off.",
      "customDelay": "Goin's-on nag cool-off (seconds)",
      "eventTypes": {
        "alarm_triggered": "ALARM TRIGGERED!",
        "entry_delay_started": "Door's open! Count's on!",
        "alarm_armed": "Alarm on guard",
        "alarm_disarmed": "Alarm disarmed",
        "failed_pin": "Wrong PIN",
        "locked_out": "Account locked out",
        "sensor_anomaly": "Snitch oddness",
        "sos_triggered": "SOS / duress",
        "alarm_still_triggered_reminder": "Alarm still triggered (nag)",
        "sensor_offline": "Snitch offline",
        "sensor_battery_low": "Snitch battery low",
        "sensor_tamper": "Snitch tampered",
        "sensor_alert": "Snitch yells",
        "armed_with_open_sensors": "Guardin' wiv open snitches"
      },
      "messageEvents": {
        "alarmTriggered": "ALARM TRIGGERED!",
        "alarmTriggeredActionable": "Alarm triggered wiv buttons",
        "alarmDisarmed": "Alarm disarmed",
        "alarmArmed": "Alarm on guard",
        "alarmArmedHome": "Guard, mob in",
        "alarmArmedAway": "Guard, mob out",
        "alarmArmedNight": "Night guard",
        "alarmArmedVacation": "Guard, gone raidin'",
        "alarmArmedCustomBypass": "Guard own-way skip",
        "alarmPending": "Alarm hangin' on",
        "entryDelay": "Entry delay",
        "entryDelayStarted": "Door's open! Count's on!",
        "entryDelayStartedActionable": "Entry delay started wiv buttons",
        "exitDelay": "Exit delay",
        "invalidPin": "Duff PIN",
        "failedPin": "Wrong PIN",
        "pinLockout": "PIN lockout",
        "lockedOut": "System lockout",
        "sensorAlert": "Snitch yell",
        "zoneAlert": "Turf yell",
        "sosIncidentCreated": "SOS trouble made",
        "sosIncidentCreatedActionable": "SOS trouble made wiv buttons",
        "sosIncidentCleared": "SOS trouble cleared",
        "duressIncidentCreated": "Duress trouble made",
        "duressIncidentCreatedActionable": "Duress trouble made wiv buttons",
        "duressIncidentCleared": "Duress trouble cleared",
        "sosTriggered": "SOS / Duress TRIGGERED",
        "reminderAlarmActive": "Alarm still goin' nag",
        "alarmStillTriggeredReminder": "Alarm still triggered nag",
        "alarmStillTriggeredReminderActionable": "Alarm still triggered nag wiv buttons",
        "alarmStillActive": "Alarm still goin'",
        "alarmEscalation": "Alarm gettin' louder",
        "sosStillActiveReminder": "SOS still goin' nag",
        "sosStillActiveReminderActionable": "SOS still goin' nag wiv buttons",
        "duressStillActiveReminder": "Duress still goin' nag",
        "duressStillActiveReminderActionable": "Duress still goin' nag wiv buttons",
        "sosEscalation": "SOS gettin' louder",
        "duressEscalation": "Duress gettin' louder",
        "reminderSensorOpen": "Snitch still open nag",
        "sensorAnomaly": "Snitch oddness",
        "sensorOffline": "Snitch offline",
        "sensorBatteryLow": "Snitch battery low",
        "sensorTamper": "Snitch tamper",
        "rfBridgeSensorEvent": "RF Bridge snitch event",
        "rfBridgeWarning": "RF Bridge warnin'",
        "esphomePanelCommandResult": "ESPHome panel order result",
        "vacationScheduleRun": "Holiday schedule run",
        "alarmSchedulerRun": "Alarm scheduler run",
        "actionScheduleRun": "Doin' schedule run",
        "phoneDepartureQuickArmPrompt": "Phone leavin' Quick Arm ask",
        "smartArmConfirmation": "Smart Guard askin'",
        "phoneDepartureArmSuccess": "Phone leavin' guard success",
        "phoneDepartureArmBlocked": "Phone leavin' guard blocked",
        "phoneDepartureArmFailed": "Phone leavin' guard failed",
        "phoneDepartureArmSkipped": "Phone leavin' guard skipped",
        "armRequestAlreadyArmed": "Guard ask already on guard",
        "notificationActionResult": "Shout button result",
        "alarmActionDisarmAccepted": "Alarm stand down taken",
        "alarmActionDisarmRejected": "Alarm stand down refused",
        "entryDelayActionDisarmAccepted": "Entry delay stand down taken",
        "entryDelayActionDisarmRejected": "Entry delay stand down refused",
        "sosActionClearAccepted": "SOS clear taken",
        "sosActionClearRejected": "SOS clear refused",
        "sosActionAcknowledgeAccepted": "SOS 'heard ya' taken",
        "sosActionAcknowledgeRejected": "SOS 'heard ya' refused",
        "notificationActionExpired": "Shout button gone stale",
        "notificationActionNoLongerApplies": "Shout button don't fit no more",
        "alarmActionSilenceAccepted": "Siren hush taken",
        "alarmActionSilenceRejected": "Siren hush refused",
        "armedWithOpenSensors": "Guardin' wiv open snitches",
        "userAbsenceStarted": "Time away started",
        "userAbsenceEnded": "Time away ended",
        "tagUsed": "Tag used"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Sent when da alarm goes triggered.",
        "alarm_triggered_actionable": "Sent when da alarm goes triggered an' buttons are on.",
        "alarm_disarmed": "Sent when da alarm is disarmed.",
        "alarm_armed": "Sent when da alarm goes on guard.",
        "alarm_armed_home": "Sent when Home plan goes on guard.",
        "alarm_armed_away": "Sent when Away plan goes on guard.",
        "alarm_armed_night": "Sent when Night plan goes on guard.",
        "alarm_armed_vacation": "Sent when Vacation plan goes on guard.",
        "alarm_armed_custom_bypass": "Sent when Custom Bypass plan goes on guard.",
        "alarm_pending": "Sent durin' entry or exit delay.",
        "entry_delay": "Sent when entry delay starts.",
        "entry_delay_started": "Sent when a guarded snitch starts entry delay before da alarm goes off fully.",
        "entry_delay_started_actionable": "Sent when entry delay starts an' buttons are on.",
        "exit_delay": "Sent when exit delay starts.",
        "invalid_pin": "Sent when a duff PIN gets punched in.",
        "failed_pin": "Sent when a PIN go fails.",
        "pin_lockout": "Sent when PIN lockout is on.",
        "locked_out": "Sent when da system is locked out.",
        "sensor_alert": "Sent when a Snitch Yell rule fires.",
        "zone_alert": "Sent when a Zone Alert rule fires.",
        "sos_incident_created": "Sent when an SOS emergency trouble is made.",
        "sos_incident_created_actionable": "Sent when an SOS emergency trouble is made an' buttons are on.",
        "sos_incident_cleared": "Sent when an SOS trouble is cleared.",
        "duress_incident_created": "Sent when a duress PIN or duress source is used.",
        "duress_incident_created_actionable": "Sent when a duress trouble is made an' buttons are on.",
        "duress_incident_cleared": "Sent when a duress trouble is cleared.",
        "sos_triggered": "Sent when SOS or duress is triggered.",
        "reminder_alarm_active": "Sent when da alarm is still goin' an' nags are on.",
        "alarm_still_triggered_reminder": "Sent when da alarm stays triggered an' nag shouts are on.",
        "alarm_still_triggered_reminder_actionable": "Sent when da alarm stays triggered an' nag shouts carry buttons.",
        "alarm_still_active": "Sent while da alarm stays goin'.",
        "alarm_escalation": "Sent when alarm gettin'-louder fires after da alarm stays triggered.",
        "sos_still_active_reminder": "Sent when an SOS trouble stays goin' an' nag shouts are on.",
        "sos_still_active_reminder_actionable": "Sent when an SOS trouble stays goin' an' nag shouts carry buttons.",
        "duress_still_active_reminder": "Sent when a duress trouble stays goin' an' nag shouts are on.",
        "duress_still_active_reminder_actionable": "Sent when a duress trouble stays goin' an' nag shouts carry buttons.",
        "sos_escalation": "Sent when SOS gettin'-louder fires after a trouble stays goin'.",
        "duress_escalation": "Sent when duress gettin'-louder fires after a duress trouble stays goin'.",
        "reminder_sensor_open": "Sent when a watched snitch stays open.",
        "sensor_anomaly": "Sent when RUBISE reports snitch oddness.",
        "sensor_offline": "Sent when an MQTT snitch reports offline or goes quiet longer dan its watch time.",
        "sensor_battery_low": "Sent when an MQTT snitch reports low battery.",
        "sensor_tamper": "Sent when an MQTT snitch reports tamperin'.",
        "rf_bridge_sensor_event": "Sent fer RF Bridge snitch goin's-on shouts.",
        "rf_bridge_warning": "Sent fer RF Bridge warnin' shouts.",
        "esphome_panel_command_result": "Sent when an ESPHome panel order reports a result.",
        "vacation_schedule_run": "Sent when a holiday schedule runs.",
        "alarm_scheduler_run": "Sent when an alarm schedule runs.",
        "action_schedule_run": "Sent when a doin' schedule runs.",
        "phone_departure_quick_arm_prompt": "Sent to da set leavin' gubbin when a profile asks fer Quick Arm okay.",
        "smart_arm_confirmation": "Sent to phones dat can set da alarm when a Smart Guard trigger needs a yes.",
        "phone_departure_arm_success": "Sent when a phone leavin' guard ask works.",
        "phone_departure_arm_blocked": "Sent when a phone leavin' guard ask gets blocked, like when da alarm's already on guard.",
        "phone_departure_arm_failed": "Sent when a phone leavin' guard ask fails da normal check.",
        "phone_departure_arm_skipped": "Sent when a phone leavin' profile skips guard or askin' on purpose.",
        "arm_request_already_armed": "Sent when a guard ask gets turned away cuz da alarm's already on guard.",
        "notification_action_result": "Sent after a shout button is taken or turned away.",
        "alarm_action_disarm_accepted": "Sent to da doin' gubbin when shout stand down works.",
        "alarm_action_disarm_rejected": "Sent to da doin' gubbin when shout stand down gets turned away.",
        "entry_delay_action_disarm_accepted": "Sent to da doin' gubbin when entry-delay stand down works.",
        "entry_delay_action_disarm_rejected": "Sent to da doin' gubbin when entry-delay stand down gets turned away.",
        "sos_action_clear_accepted": "Sent to da doin' gubbin when SOS clear works.",
        "sos_action_clear_rejected": "Sent to da doin' gubbin when SOS clear gets turned away.",
        "sos_action_acknowledge_accepted": "Sent to da doin' gubbin when SOS 'heard ya' works.",
        "sos_action_acknowledge_rejected": "Sent to da doin' gubbin when SOS 'heard ya' gets turned away.",
        "notification_action_expired": "Sent when a no-PIN shout button ran out.",
        "notification_action_no_longer_applies": "Sent when a shout button don't match da alarm or trouble no more.",
        "alarm_action_silence_accepted": "Sent to da doin' gubbin when hushin' da siren from a shout works.",
        "alarm_action_silence_rejected": "Sent to da doin' gubbin when hushin' da siren from a shout fails.",
        "armed_with_open_sensors": "Sent when da alarm goes on guard while a door, winda, or contact is still open.",
        "user_absence_started": "Sent to da away folk's own phones when dere time away starts or its end time changes. Da until-text placeholder reads \"until\" plus da end time, or \"until someone ends your absence\".",
        "user_absence_ended": "Sent to da folk's own phones when dere time away ends or runs out.",
        "tag_used": "Sent to da bosses when some git uses a tag wot's set ta tell 'em."
      },
      "actionable": {
        "title": "Has buttons",
        "description": "Add extra phone shout buttons fer alarm an' SOS/Duress goin's-on. Old shouts stay da same while dis is shut off.",
        "defaultOff": "Shut off to start. Only switch on fer trusted mobile app gubbinz. PIN-guarded doin's stay good an' get checked against da alarm or SOS state when poked.",
        "enable": "Switch on button shouts",
        "enableHelp": "Lets RUBISE stick safe buttons on picked phone shouts.",
        "secureDevice": {
          "title": "Guarded doin' okayin'",
          "description": "Pick da system-wide usual fer alarm doin's. Gubbin givin', use profile, smarts, an' per-doin' overrides are run in Da Key Hoard.",
          "globalPolicy": "Boss guarded-doin' rule",
          "policies": {
            "rubise_pin": "RUBISE PIN",
            "secure_device": "Safe gubbin okayin'",
            "secure_device_with_pin_fallback": "Safe gubbin, PIN as backup"
          },
          "policyHelp": {
            "rubise_pin": "Keep da old inline RUBISE PIN way.",
            "secure_device": "Only offer a one-go safe okay button to ready given own gubbinz.",
            "secure_device_with_pin_fallback": "Go fer safe gubbin okayin' first; make da old PIN way when smarts or readiness ain't about."
          },
          "profiles": {
            "personal": "Own",
            "shared_alarm_interface": "Alarm Panel",
            "notification_only": "Shouts Only"
          },
          "unassigned": "Homeless",
          "configured": "Safe okayin' set up",
          "notConfigured": "PIN or shout only",
          "openCredentialManager": "Run gubbin givin'",
          "sosUnchanged": "SOS 'heard ya' an' clear keep dere old PIN or clearly-trusted-gubbin rule."
        },
        "openUri": "Open RUBISE URI",
        "openUriHelp": "URI used by da Open RUBISE button, like /lovelace or a dashboard path.",
        "openRubise": "Show Open RUBISE button",
        "requireUnlock": "Need gubbin unlock when supported",
        "expiration": "Most button age (seconds)",
        "expirationHelp": "Use 0 fer no time limit, or 60 to 604800 seconds. Da button stays one-go an' only works while da same trouble, alarm state, gubbin givin', an' mob okay still hold.",
        "display": {
          "title": "Button shout looks",
          "description": "Runs how alarm an' SOS button shouts show on phones. Swap ways only change da seen shout; dey don't yank older PIN-guarded doin's.",
          "mode": "Button shout look way",
          "compatibility": "Compat way",
          "compatibilityDescription": "Keep da old shout ways. Best fit an' da usual fer old setups.",
          "replace_per_incident": "Swap per trouble",
          "replace_per_incidentDescription": "Use one seen button shout per alarm or SOS trouble. Entry delay, triggered, nag, an' louder updates swap out da last trouble shout on supported apps.",
          "clear_then_replace": "Clear den swap",
          "clear_then_replaceDescription": "Clear da last seen trouble shout before sendin' da new one. Only if Swap per trouble don't work right on yer Android gubbin.",
          "warning": "Dis only changes how shouts look. PIN-guarded doin's from older shouts still need a good PIN an' get sized up against da alarm or SOS state now."
        },
        "alarm": {
          "title": "Alarm triggered buttons",
          "description": "Adds safe buttons to alarm triggered shouts. Stand down always asks fer a PIN an' goes through da normal alarm pipe.",
          "enable": "Switch on alarm buttons",
          "enableHelp": "Stick buttons on alarm triggered shouts.",
          "disarmWithPin": "Show Stand down wiv PIN",
          "silenceSiren": "Hush siren (da alarm stays triggered; every RUBISE panel goes quiet an' auto-doin's get an event)",
          "falseAlarm": "Mark false alarm (disarms an' notes da trouble as a false alarm)",
          "reminderActions": "Show buttons on alarm nags",
          "pinSafety": "Stand down from a shout never skips PIN check or lockout. PIN-guarded doin's still work from older shouts, but always run against da alarm state now."
        },
        "entryDelay": {
          "title": "Entry delay buttons",
          "description": "Adds safe buttons to pre-alarm entry-delay warnin's. Dese go before da alarm goes off fully.",
          "enable": "Switch on entry delay buttons",
          "enableHelp": "Stick buttons on entry-delay warnin' shouts.",
          "disarmWithPin": "Show Stand down wiv PIN",
          "pinSafety": "Entry-delay stand down always asks fer a PIN an' uses da normal alarm pipe. Older PIN doin's only count when da state an' PIN check allow."
        },
        "sos": {
          "title": "SOS / Duress buttons",
          "description": "Adds 'heard ya', clear, an' open buttons to SOS/Duress shouts. Clear stays guarded by da set rule.",
          "enable": "Switch on SOS / Duress buttons",
          "enableHelp": "Stick buttons on SOS/Duress trouble shouts.",
          "acknowledge": "Show 'heard ya' button",
          "acknowledgePolicy": "'Heard ya' rule",
          "acknowledgePolicyHelp": "Pick if markin' heard from a shout needs an admin PIN.",
          "clear": "Show Clear button",
          "clearPolicy": "Clear rule",
          "clearPolicyHelp": "Pick how a shout's allowed to clear live trouble.",
          "trustedDevices": "Trusted clear gubbinz",
          "trustedDevicesHelp": "Only picked phones can clear wivout an admin PIN. Go easy.",
          "noMobileDevices": "No mobile app shout gubbinz set up.",
          "reminderActions": "Show buttons on SOS / Duress nags",
          "safety": "Silent duress stays calm on normal screens. Admin-PIN SOS doin's stay good fer da trouble goin' on; trusted no-PIN doin's stick to dere first trouble."
        },
        "confirmations": {
          "title": "Doin' result confirms",
          "description": "After a shout button gets done, RUBISE can send a best-go confirm back to da gubbin dat poked it.",
          "enable": "Switch on result confirms",
          "enableHelp": "Confirms only go to da doin' gubbin an' never carry punched PIN words.",
          "accepted": "Send taken confirms",
          "rejected": "Send turned-away confirms",
          "expired": "Send ran-out or don't-fit confirms",
          "silentDuressStyle": "Silent duress confirm style",
          "silentDuressStyleHelp": "Pick how much to send when a silent duress doin' works.",
          "bestEffort": "Confirm delivery is best-go. It never undoes a done doin' if da confirm shout fails.",
          "styles": {
            "none": "No confirm",
            "generic": "Plain confirm",
            "full": "Full emergency bits"
          }
        },
        "policies": {
          "no_pin": "No PIN",
          "admin_pin": "Admin PIN needed",
          "trusted_device_no_pin": "Trusted gubbin, no PIN",
          "disabled": "Shut off"
        }
      },
      "groups": {
        "builtin": {
          "all": "All gubbinz",
          "securityAdmin": "Safety Boss"
        }
      },
      "notifyGroupsLabel": "Shout mobs",
      "modes": {
        "silent": "Quiet",
        "vibrate": "Shake",
        "sound": "Racket"
      },
      "enumLabels": {
        "results": {
          "ok": "OK",
          "success": "Nailed it",
          "failure": "Failure",
          "failed": "Failed",
          "error": "Cock-up",
          "accepted": "Taken",
          "rejected": "Turned away",
          "expired": "Ran out",
          "cancelled": "Called off",
          "canceled": "Called off",
          "no_longer_applies": "Don't fit no more"
        },
        "reasons": {
          "invalid_pin": "Duff PIN",
          "pin_required": "PIN needed",
          "code_required": "Code needed",
          "locked_out": "Locked out",
          "lockout": "Locked out",
          "permission_denied": "No okay",
          "not_allowed": "Not allowed",
          "already_disarmed": "Already disarmed",
          "already_armed": "Already on guard",
          "backend_error": "Engine cock-up",
          "ha_unavailable": "Home Assistant ain't about",
          "open_sensors": "Open snitches",
          "location_fix_unconfirmed": "Spot couldn't be confirmed"
        },
        "sources": {
          "rf_bridge": "RF Bridge Gubbinz",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant entity",
          "manual": "By hand",
          "keypad": "Keypad",
          "smart_card": "Smart Alarm Card",
          "card_gesture": "Card wiggle",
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
          "sos_incident": "SOS trouble",
          "duress_incident": "Duress trouble",
          "alarm_notification": "Alarm shout"
        }
      }
    },
    "mqtt": {
      "title": "MQTT Bridge",
      "description": "Bridge RUBISE Home Alarm state, events, orders, an' extra snitch events through Home Assistant MQTT.",
      "general": {
        "enable": "Switch on MQTT bridge",
        "status": "MQTT status",
        "baseTopic": "Base topic",
        "baseTopicHelp": "Used as da usual topic prefix. Old own topics don't get written over.",
        "qos": "QoS",
        "qosHelp": "MQTT quality o' service: 0, 1, or 2."
      },
      "publishing": {
        "title": "Shoutin' out",
        "availability": "Shout bein' about",
        "availabilityTopic": "About topic",
        "state": "Shout state",
        "stateTopic": "State topic",
        "status": "Shout full status",
        "statusTopic": "Status topic",
        "events": "Shout events",
        "eventTopic": "Event topic",
        "sensorActivity": "Shout snitch stirrin'",
        "sensorActivityHelp": "Sends tidied snitch stirrin' only when on.",
        "retainState": "Keep state",
        "retainStateHelp": "Keeps da latest simple alarm state fer new listeners.",
        "retainStatus": "Keep status",
        "retainStatusHelp": "Keeps da latest full status JSON fer new listeners.",
        "retainEvents": "Keep events"
      },
      "commands": {
        "title": "Orders",
        "enable": "Switch on order topic",
        "enableHelp": "Lets MQTT payloads ask fer arm/disarm/status doin's through da old PIN check.",
        "commandTopic": "Order topic",
        "requireCode": "Need PIN fer orders",
        "requireCodeHelp": "Boss pick. PINs never get logged or shouted.",
        "allowArmWithoutCode": "Allow guard wivout PIN",
        "allowArmWithoutCodeHelp": "Only goes when PIN need is shut off.",
        "allowDisarmWithoutCode": "Allow stand down wivout PIN",
        "allowDisarmWithoutCodeHelp": "Real bad idea unless yer broker an' network are fully trusted.",
        "publishResults": "Shout order results",
        "publishResultsHelp": "Sends taken/refused results wivout showin' PINs.",
        "commandResultTopic": "Order result topic",
        "allowedSources": "Allowed sources",
        "allowedSourcesHelp": "Comma-split source names. Leave empty to let any source."
      },
      "sensors": {
        "title": "MQTT Snitches",
        "enableGeneric": "Switch on plain snitch event topic",
        "enableGenericHelp": "Takes tidied JSON snitch events on da set topic.",
        "sensorEventTopic": "Snitch event topic",
        "allowUnknown": "Allow mystery snitches",
        "allowUnknownHelp": "Mystery MQTT snitches can only log goin's-on when dis or auto bump-up is on.",
        "autoPromote": "Bump up mystery snitches by itself",
        "autoPromoteHelp": "Makes Sensor Manager notes fer new MQTT snitch IDs.",
        "ignoreRetained": "Ignore kept snitch events",
        "ignoreRetainedHelp": "Boss pick. Kept MQTT snitch messages usually shouldn't trigger alarms.",
        "enableBindings": "Switch on MQTT snitch hook-ups",
        "enableBindingsHelp": "Listen to Sensor Manager MQTT state-topic hook-ups fer looked-after snitches."
      },
      "tagReaders": {
        "help": "MQTT Tag Readers take sniffs from set MQTT topics. A sniffer says who first; any alarm doin' still goes through da normal RUBISE alarm pipe.",
        "safety": "Mystery sniffers an' mystery keys get ignored. Kept MQTT sniff messages get turned away an' don't count as duff PIN goes.",
        "saved": "MQTT tag sniffer saved.",
        "deleted": "MQTT tag sniffer krumped.",
        "saveFailed": "Couldn't save MQTT tag sniffer.",
        "deleteFailed": "Couldn't krump MQTT tag sniffer.",
        "noTopic": "No topic set up",
        "lastScan": "Last sniff: {{time}}",
        "defaultName": "MQTT tag sniffer",
        "readerIdentity": "Sniffer name bits",
        "scanFormat": "Comin' sniff style",
        "authenticationBehavior": "Proof ways",
        "safetyTiming": "Safety an' timin'",
        "name": "Sniffer name",
        "nameHelp": "Friendly name shown in RUBISE Home Alarm.",
        "topic": "MQTT topic",
        "topicHelp": "Exact topic dis sniffer sends tag sniffs to.",
        "payloadFormat": "Payload style",
        "payloadFormatHelp": "Pick if da sniffer sends da key as plain text or in a JSON payload. Plain text uses da whole payload as da key value.",
        "payloadFormats": {
          "plain": "Plain text",
          "json": "JSON"
        },
        "jsonPath": "JSON path",
        "jsonPathHelp": "Da JSON field holdin' da sniffed tag or UID.",
        "format": "Key style",
        "formatHelp": "How RUBISE should read da key value from dis sniffer.",
        "formats": {
          "mqttUid": "MQTT UID",
          "nfcUid": "NFC UID",
          "rfidUid": "RFID UID",
          "externalUid": "Outside UID"
        },
        "normalization": {
          "label": "UID tidyin'",
          "raw": "Raw",
          "upperHex": "Big-letter hex",
          "lower": "Small-letter text",
          "stripSeparators": "Strip splitters",
          "help": "Tidy sniffed key values before matchin' known nicknames."
        },
        "operationMode": "Sniffer mode",
        "modes": {
          "authenticatePending": "Prove waitin' doin'",
          "identityOnly": "Just say who",
          "directAction": "Straight doin'"
        },
        "pendingActionHelp": "A good sniff okays one allowed Smart Alarm Card doin' fer 30 seconds. Looked-after panels can also show a doin' first an' den ask fer da sniff.",
        "identityOnlyHelp": "Sniffs spot a known key but don't change alarm state.",
        "directActionHelp": "Sniffs can ask fer da picked doin' through da normal alarm pipe.",
        "authenticationPolicy": "Proof rule",
        "authenticationPolicyHelp": "Pick if a tag alone is enough or if dis sniffer wants a PIN too.",
        "authPolicies": {
          "tagOnly": "Tag only",
          "tagThenPin": "Tag den PIN"
        },
        "directAction": "Straight doin'",
        "modeReview": "Dis sniffer woz set ta “{{chosen}}” 'ere before, but it still works as “{{current}}”. Which one ya want?",
        "useMode": "Use: {{mode}}",
        "trustLimit": "Sniffer trust iz too low fer dis mode. Sniffs get refused or just say who it iz.",
        "directActionSelectHelp": "Doin' to ask fer when dis sniffer's in Direct action mode.",
        "directActions": {
          "none": "No straight doin'",
          "armHome": "Guard, mob in",
          "armAway": "Guard, mob out",
          "armNight": "Night guard",
          "disarm": "Stand Down"
        },
        "cooldown": "Sniff cool-off seconds",
        "cooldownHelp": "Ignore repeat sniffs o' da same key from dis sniffer fer dis long.",
        "trust": {
          "trusted": "Trusted",
          "untrusted": "Not trusted",
          "enrollmentOnly": "Sign-up only"
        },
        "deleteReader": "Krump sniffer",
        "empty": "No MQTT tag sniffers set up yet.",
        "add": "Bung in MQTT tag sniffer",
        "subscriptionCount": "{{count}} tag sniffer sign-up(s)"
      },
      "diagnostics": {
        "title": "MQTT Checks",
        "description": "Poke at bridge health, sign-ups, got payload bytes, hook-up picks, an' da snitch pipe wivout changin' alarm state.",
        "bridgeHealth": "Bridge health",
        "bridge": "MQTT bridge",
        "bridgeEnabled": "Bridge switched on",
        "haMqtt": "Home Assistant MQTT",
        "subscriptions": "All sign-ups",
        "bindingSubscriptions": "Snitch hook-up topics",
        "tagSubscriptions": "Tag Sniffer topics",
        "commandSubscription": "Order sign-up",
        "lastMessage": "Last MQTT message",
        "activeBindings": "MQTT snitch hook-ups",
        "topic": "Topic",
        "expectedActive": "Wanted live/open",
        "expectedInactive": "Wanted snoozin'/shut",
        "lastResult": "Last result",
        "inspect": "Poke",
        "listenNext": "Listen nearby",
        "testPayload": "Test payload",
        "openSensor": "Open Da Snitches",
        "noBindings": "No MQTT state hook-ups set up.",
        "liveInspector": "Live message poker",
        "listening": "Listenin'",
        "notListening": "Not listenin'",
        "scope": "Listen reach",
        "scopeConfigured": "Set-up hook-up traffic",
        "scopeBinding": "Picked hook-up an' nearby topics",
        "scopeAllRubise": "All RUBISE base-topic traffic",
        "scopeTopic": "One topic",
        "binding": "Snitch hook-up",
        "duration": "Length",
        "startListening": "Start listenin'",
        "stopListening": "Stop listenin'",
        "clear": "Wipe checks",
        "listeningUntil": "Short listener stops at {{time}}.",
        "noEvents": "No MQTT messages spotted in dis check pile.",
        "dryRun": "Dry go",
        "simulateRetained": "Size up as a kept message",
        "evaluate": "Size up",
        "wouldAccept": "Dis payload would be taken.",
        "wouldReject": "Dis payload would be turned away.",
        "noPublishNoAlarm": "Dis test does not send MQTT, update da snitch, or touch da alarm.",
        "rawPayload": "Raw payload",
        "escapedPayload": "Escaped payload",
        "hexPreview": "Hex bytes",
        "payloadLength": "Payload length",
        "normalizedPayload": "Tidied payload",
        "expectedValues": "Wanted values",
        "mappingResult": "Map result",
        "pipelineResult": "Snitch pipe",
        "submittedToPipeline": "Sent into da normal alarm snitch pipe",
        "notSubmittedToPipeline": "Not sent in",
        "overviewHelp": "Poke at snitch hook-up sign-ups, latest map results, an' safe payload checks.",
        "openDiagnostics": "Open Checks",
        "generatedCommands": "Copy-ready test orders",
        "windowsCmd": "Windows Command Prompt",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Windows Command Prompt does not strip single quotes. Use -m OPEN, not -m 'OPEN', or da quote marks end up in da MQTT payload.",
        "retained": "kept",
        "notRetained": "not kept",
        "qos": "QoS",
        "durationMinutes": "{{count}} min",
        "bindingMatched": "Matched hook-up {{id}}",
        "noBindingMatched": "No hook-up matched dis topic",
        "closestTopic": "Closest set topic: {{topic}}",
        "sensitivePayloadHidden": "Touchy payload hidden",
        "identicalRepeated": "{{count}} same turned-away messages spotted; shown as one capped check note.",
        "loadFailed": "Couldn't haul in MQTT checks.",
        "listenFailed": "Couldn't start da MQTT check listener.",
        "stopFailed": "Couldn't stop da MQTT check listener.",
        "evaluateFailed": "Couldn't size up dis MQTT payload.",
        "clearFailed": "Couldn't wipe MQTT checks.",
        "health": {
          "healthy": "Healthy",
          "never_received": "Waitin' fer first message",
          "repeated_unmapped_payloads": "Payloads not mapped",
          "subscription_missing": "Not signed up",
          "binding_conflict": "Topic squabble",
          "sensor_disabled": "Snitch shut off",
          "binding_disabled": "Hook-up shut off"
        },
        "results": {
          "observed": "Spotted",
          "accepted": "Taken",
          "rejected": "Turned away",
          "passed": "Passed",
          "failed": "Failed",
          "changed": "Swapped",
          "unchanged": "Same as before",
          "submitted": "Sent in",
          "presentation_only": "Show only",
          "not_reached": "Not reached",
          "not_run_dry_test": "Not run in dry test",
          "ignored": "Ignored",
          "absent": "Away"
        },
        "reasons": {
          "invalid_payload": "Da payload couldn't be decoded or read.",
          "payload_not_mapped": "Da tidied value matches none o' dis hook-up's set values.",
          "sensor_id_mismatch": "Da shared-topic snitch ID belongs to anuvver hook-up.",
          "retained_message_ignored": "Da kept-message safety rule turned dis message away.",
          "topic_not_matched": "Da topic don't exactly match a set hook-up.",
          "internal_error": "Da snitch processin' pipe failed safe.",
          "state_field_absent": "Da message got no state field (say a battery-only update), so da snitch state stays da same.",
          "duplicate_state": "Da snitch said da same state again.",
          "retrigger_suppressed": "A repeat o' da same event inside da repeat window.",
          "auto_clear": "Da snitch went back to clear after its clear delay.",
          "retained_state_only": "A kept message set da state wivout triggerin'."
        },
        "stages": {
          "message_received": "Message got",
          "binding_match": "Topic matched hook-up",
          "binding_enabled": "Hook-up switched on",
          "payload_decode": "UTF-8 decode",
          "retained_policy": "Kept-message rule",
          "payload_parse": "Payload read",
          "sensor_id_match": "Shared-topic snitch ID",
          "normalization": "Tidyin'",
          "payload_mapping": "Payload map",
          "activity_coalescing": "Old Scraps lumpin'",
          "sensor_pipeline": "Main snitch pipe",
          "payload_size": "Payload size",
          "state_field": "State field"
        }
      },
      "discovery": {
        "title": "Findin' / Big-brain",
        "enable": "Switch on MQTT findin'",
        "enableHelp": "Send extra MQTT findin' setups fer outside listeners or second Home Assistant setups.",
        "prefix": "Findin' prefix",
        "publishAlarmPanel": "Shout alarm control panel findin'",
        "publishBinarySensors": "Shout known snitch binary findin'",
        "managedSensorSources": "Looked-after snitch sources",
        "managedSensorSourcesHelp": "MQTT Discovery shows RUBISE Home Alarm looked-after snitches, includin' RF Bridge, MQTT, ESPHome, HA entity-tied, an' by-hand ones.",
        "sourceMqtt": "MQTT snitches",
        "sourceRfBridge": "RF Bridge snitches",
        "sourceEsphome": "ESPHome snitches",
        "sourceHaEntity": "HA entity-tied snitches",
        "sourceManual": "Own / by-hand snitches",
        "publishSensorActivity": "Shout per-snitch state topics",
        "publishSensorActivityHelp": "Needed so MQTT findin' binary sensors get ON/OFF state news.",
        "retainDiscovery": "Keep findin' setups",
        "retainDiscoveryHelp": "Good idea so outside listeners keep dere findin' setup across hook-backs.",
        "warning": "MQTT Discovery is fer outside MQTT listeners or second Home Assistant setups. It might make twin entities if on in da same Home Assistant.",
        "alarmPanelUnavailable": "Alarm findin' ain't about while order handlin' still needs safe PIN smarts. It's only safe when MQTT orders are on an' both arm/disarm are clearly allowed wivout PINs.",
        "statusWarning": "Findin' warnin': {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "Alarm panel findin' got skipped ({{value}}).",
          "binary_sensor_state_topics_disabled": "Snitch findin' is on but per-snitch state topics are off, so found snitches won't update.",
          "skipped_rf_bridge_duplicates": "RF Bridge snitches skipped to dodge twin entities: {{value}}.",
          "stale_discovery_clear_failed": "Old findin' setups couldn't be wiped.",
          "discovery_publish_failed": "Findin' setups dat failed to shout out: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Test shout",
        "reload": "Reload MQTT bridge",
        "publishDiscovery": "Shout findin' now",
        "clearDiscovery": "Wipe findin' setups"
      },
      "warnings": {
        "security": "MQTT orders can run da alarm. Only switch order topics on fer a trusted broker an' network.",
        "commands": "Disarm orders oughta need a PIN. Never send kept order messages.",
        "retainedEvents": "Kept events can muddle listeners. Leave off unless ya know ya need it."
      },
      "status": {
        "available": "ready",
        "unavailable": "MQTT ain't about",
        "disabled": "shut off",
        "subscriptions": "{{count}} live sign-ups",
        "lastError": "Last cock-up: {{error}}"
      },
      "errors": {
        "reloadFailed": "MQTT bridge reload failed.",
        "testPublishFailed": "MQTT test shout failed.",
        "discoveryPublishFailed": "MQTT findin' shout failed.",
        "discoveryClearFailed": "MQTT findin' wipe failed."
      }
    },
    "zonePolicy": {
      "off": "Off",
      "instant": "Right away",
      "delay": "{{seconds}} s to stand down",
      "unassignedWarning": "No turf: awake in every guard plan, wiv each plan's own delay. Pick a turf in Our Turf.",
      "autoZone": "RUBISE stuck {{sensor}} in da {{zone}} turf when it first shouted.",
      "changeZone": "Change turf"
    },
    "mqttWizard": {
      "title": "Bung in MQTT snitch",
      "steps": {
        "ecosystem": "Gubbin kind",
        "listen": "Listen",
        "confirm": "Aye, Do It",
        "details": "Name",
        "import": "Pick gubbinz",
        "done": "Done",
        "protect": "Guard",
        "test": "Test"
      },
      "ecosystemIntro": "Where does da snitch send its MQTT messages from? RUBISE fills in da topic an' values fer ya.",
      "inputOff": "MQTT snitch input is off, so MQTT snitches can't reach da alarm yet.",
      "presets": {
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Zigbee snitches through Zigbee2MQTT. Ya can haul 'em all in at once too."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Tasmota switches an' inputs wired to a door, winda or motion contact."
        },
        "tasmota_rf": {
          "name": "Tasmota RF bridge",
          "description": "433 MHz snitches caught by a Sonoff RF Bridge runnin' Tasmota."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "ESPHome binary sensors shoutin' to MQTT."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Shelly door, winda an' motion snitches an' Shelly inputs."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "433 MHz snitches caught by an OpenMQTTGateway."
        },
        "rtl_433": {
          "name": "rtl_433",
          "description": "Snitches caught by an rtl_433 radio catcher."
        },
        "generic": {
          "name": "Uvver gubbin",
          "description": "Any uvver gubbin: punch in da topic to listen to."
        }
      },
      "fields": {
        "baseTopic": "Zigbee2MQTT base topic",
        "baseTopicHelp": "Usually zigbee2mqtt.",
        "learnTopic": "Topic to listen to",
        "learnTopicHelp": "Like home/garage/#. A whole-broker wildcard ain't allowed.",
        "device": "Gubbin",
        "topic": "Topic",
        "stateField": "State field",
        "code": "Code",
        "sensorType": "Snitch kind",
        "name": "Name",
        "sensorId": "Snitch ID",
        "sensorIdHelp": "Small letters, numbers an' underscores.",
        "protection": "Guardin'",
        "advanced": "Big-brain",
        "health": "Health reportin'"
      },
      "actions": {
        "turnOnInput": "Switch on MQTT snitch input",
        "advanced": "Set it up by hand instead",
        "importDevices": "Haul in gubbinz",
        "listen": "Start listenin'",
        "listenAgain": "Listen again",
        "stop": "Stop",
        "back": "Back",
        "next": "Next",
        "swap": "Swap da two values",
        "useSecondCode": "Use it",
        "add": "Bung in snitch",
        "saving": "Savin'…",
        "refresh": "Freshen",
        "importSelected": "Haul in {{count}}",
        "addAnother": "Add anuvver",
        "walkTest": "Run a full walk test",
        "finish": "Finish"
      },
      "listening": "Listenin'… {{seconds}} s left",
      "listenEnded": "Listenin' stopped",
      "triggerNow": {
        "zigbee2mqtt": "Now set off da snitch: open da door or winda, walk past da motion snitch, or press da button.",
        "tasmota": "Now set off da snitch: open da door or winda, or press da button.",
        "tasmota_rf": "Now set off da snitch: open da door or press da remote button. RF snitches repeat dere code a few times; dat's normal.",
        "esphome": "Now set off da snitch: open da door or winda or walk past da motion snitch.",
        "shelly": "Now set off da snitch: open da door or winda or walk past da motion snitch.",
        "openmqttgateway": "Now set off da snitch: open da door or press da remote button.",
        "rtl_433": "Now set off da snitch: open da door or press da remote button.",
        "generic": "Now set off da snitch. Gubbinz dat send a message show up below."
      },
      "waiting": "Waitin' fer da snitch…",
      "nothingHeard": "Nuffin' got heard. Check da gubbin kind an' listen again.",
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
        "closed": "Shut",
        "wet": "Wet",
        "dry": "Dry",
        "detected": "Spotted",
        "clear": "Wipe",
        "active": "Awake",
        "inactive": "Snoozin'"
      },
      "autoClears": "Clears by itself after {{seconds}} s",
      "secondCode": "Anuvver code ({{code}}) came right after dis one. If dis is a door snitch wiv own open an' shut codes, use it as da shut code.",
      "doOpposite": "Now do da opposite (shut da door or winda) so RUBISE can confirm both states.",
      "confirmed": "Both states confirmed.",
      "unconfirmedNote": "Only one state got seen. Ya can carry on, but check da values first.",
      "willTurnOnInput": "MQTT snitch input gets switched on when ya save.",
      "readiness": {
        "title": "Before ya start",
        "allReady": "MQTT is hooked an' snitch input is on.",
        "blocked": {
          "haMqtt": "Home Assistant's MQTT integration ain't set up yet, so RUBISE can't hear no MQTT gubbin.",
          "broker": "Home Assistant can't reach yer MQTT broker right now.",
          "input": "MQTT snitch input is off, so MQTT snitches can't reach da alarm yet."
        },
        "haMqtt": {
          "label": "Home Assistant MQTT integration",
          "help": "Add da MQTT integration (say wiv da Mosquitto broker add-on) in Settings → Devices & services.",
          "fix": "Set up MQTT"
        },
        "broker": {
          "label": "Hooked to da MQTT broker",
          "help": "Check da broker's runnin' an' da MQTT integration's address, username an' password are right.",
          "fix": "Open MQTT settings"
        },
        "input": {
          "label": "RUBISE MQTT snitch input",
          "help": "Switches on da MQTT bridge an' per-snitch hook-ups."
        }
      },
      "protect": {
        "intro": "How should dis snitch guard yer home? Da line under each pick shows what it does in each guard plan.",
        "introHazard": "Smoke, leak an' CO snitches usually shout ya any time instead o' soundin' da burglar alarm.",
        "notify": "Shout me any time",
        "notifyHelp": "Never sounds da alarm. Shouts {{group}} whenever it triggers, on guard or not.",
        "none": "No turf",
        "noneHelp": "Not a good idea: da snitch counts in every guard plan, wiv dat plan's own entry delay.",
        "noneWarning": "Wivout turf dis snitch is awake in every guard plan: {{summary}}.",
        "suggested": "Boss pick",
        "noTargets": "Nobody's in {{group}} yet, so shouts would go nowhere. Add a phone in Da Shoutin'.",
        "noAlarmType": "Buttons an' remotes never sound da alarm; use 'em in Cunnin' Plans."
      },
      "test": {
        "sensorAlertsOn": "Snitch Yells were off an' are now on, so danger shouts can go.",
        "trigger": {
          "stateful": "Now open an' shut it once. RUBISE shows here when it hears it.",
          "moment": "Now set it off once. RUBISE shows here when it hears it."
        },
        "triggerMany": "Set off each snitch once. Each gets a tick when RUBISE hears it.",
        "received": "Got: {{state}}",
        "message": "a message",
        "waiting": "Waitin' fer da snitch…",
        "policyNotify": "It shouts {{group}} any time an' never sounds da alarm.",
        "policyDelay": "{{mode}}: ya got {{seconds}} s to stand down before da alarm sounds.",
        "policyInstant": "{{mode}}: da alarm sounds at once.",
        "policyOff": "Ignored when on guard: {{modes}}."
      },
      "healthParts": {
        "availability": "online/offline",
        "battery": "battery",
        "tamper": "tamper",
        "signal": "signal",
        "none": "none"
      },
      "loadingDevices": "Readin' da Zigbee2MQTT gubbin list…",
      "noDevices": "No supported Zigbee2MQTT snitches found.",
      "importIntro": "Pick da snitches to add. Each gets its state field, open/shut values, bein'-about an' battery set up fer ya.",
      "done": "{{count}} snitch(es) added.",
      "errors": {
        "generic": "Da MQTT snitch couldn't be set up.",
        "nameRequired": "Punch in a name.",
        "idFormat": "Use small letters, numbers an' underscores fer da snitch ID.",
        "noActiveValue": "No value got grabbed fer da triggered state.",
        "nothingSelected": "Pick at least one gubbin.",
        "mqtt_unavailable": "Da MQTT bridge ain't runnin'. Switch on da MQTT bridge in MQTT War Drums first.",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT didn't answer. Check da base topic an' dat Zigbee2MQTT is runnin'.",
        "invalid_base_topic": "Da base topic ain't good.",
        "topic_required": "Punch in a topic to listen to.",
        "topic_too_broad": "Dat topic would listen to da whole broker. Use a tighter one.",
        "invalid_topic": "Da topic ain't good.",
        "binding_overlap": "Anuvver snitch already uses dis topic an' value.",
        "sensor_id_exists": "A snitch wiv dis ID's already dere.",
        "unknown_preset": "Mystery gubbin kind.",
        "ha_mqtt_not_set_up": "Home Assistant's MQTT integration ain't set up. Add it in Settings → Devices & services first.",
        "broker_disconnected": "Home Assistant ain't hooked to da MQTT broker. Check da broker an' da MQTT integration.",
        "mqtt_bridge_off": "MQTT snitch input is off. Switch it on first.",
        "unknown_zone": "Dat turf ain't dere no more. Pick anuvver.",
        "invalid_protection": "Pick how da snitch should guard yer home."
      }
    },
    "mqttManager": {
      "title": "MQTT War Drums",
      "subtitle": "Set up da extra MQTT Bridge fer state shoutin', safe orders, snitch event intake, per-snitch hook-ups, an' Discovery.",
      "getStarted": {
        "title": "Get started wiv MQTT snitches",
        "description": "A few steps from no MQTT to snitches dat guard yer home.",
        "status": {
          "haMqtt": "Home Assistant's MQTT integration ain't set up",
          "broker": "Broker unhooked"
        },
        "steps": {
          "haMqtt": "Home Assistant MQTT integration",
          "broker": "Hooked to da MQTT broker",
          "input": "MQTT snitch input on",
          "sensors": "MQTT snitches added: {{count}}",
          "zones": "Snitches on turf: {{count}} o' {{total}}"
        },
        "help": {
          "haMqtt": "Add da MQTT integration in Settings → Devices & services.",
          "broker": "Check da broker's runnin' an' da MQTT integration can log in.",
          "input": "Switches on da MQTT bridge an' per-snitch hook-ups.",
          "sensors": "Da guided setup listens while ya set off each snitch.",
          "zones": "A snitch wivout turf counts in every guard plan."
        },
        "fix": {
          "haMqtt": "Set up MQTT",
          "broker": "Open MQTT settings",
          "zones": "Open Our Turf"
        }
      },
      "sensorsTab": {
        "description": "Snitches dat report through MQTT, wiv dere health. Add snitches here or in Da Snitches.",
        "add": "Bung in MQTT snitch",
        "importZigbee2mqtt": "Haul in from Zigbee2MQTT",
        "inputOff": "MQTT snitch input is off, so MQTT snitches get ignored.",
        "turnOn": "Switch on",
        "listTitle": "MQTT snitches",
        "summary": "Snitches: {{sensors}} · Online: {{online}} · Offline: {{offline}} · Need a lookin' at: {{attention}}",
        "empty": "No MQTT snitches yet. Use Add MQTT sensor.",
        "online": "Online",
        "offline": "Offline",
        "silent": "Quiet",
        "tamper": "Tamper",
        "battery": "Battery {{value}}%",
        "batteryLow": "Low battery {{value}}%",
        "state": "State: {{value}}",
        "lastMessage": "Last message: {{value}}",
        "listen": "Listen",
        "edit": "Tinker in Da Snitches",
        "genericTitle": "Big-brain: shared snitch event topic",
        "healthTitle": "Snitch health",
        "healthHelp": "Online state, battery an' hush o' MQTT snitches.",
        "healthSensors": "MQTT snitches",
        "lowBatteryCount": "Low battery",
        "open": "Open MQTT snitches"
      },
      "commandsProtocol": {
        "title": "Order style",
        "help": "Pick what da order topic takes.",
        "strict": "Strict (RUBISE)",
        "compatible": "Compat",
        "strictHelp": "Every arm or disarm gotta carry a request ID an' run-out time. Repeat or late messages get refused. Use dis fer yer own auto-doin's an' RUBISE gubbinz.",
        "compatibleHelp": "Takes what plain MQTT alarm keypads send: plain ARM_AWAY or DISARM, or JSON wiv command an' code. Use dis fer Home Assistant's MQTT alarm panel, Alarmo-style keypads an' wall tablets.",
        "compatibleRisk": "Anyone who can send to dis topic can try orders. Stand down always needs a code in dis mode, an' duff codes count toward da PIN lockout. Guard yer broker wiv a username an' password.",
        "payloadNames": "Order names (leave empty fer da usual ones)",
        "actions": {
          "arm_away": "Guard, mob out",
          "arm_home": "Guard, mob in",
          "arm_night": "Night guard",
          "arm_vacation": "Guard, gone raidin'",
          "arm_custom_bypass": "Guard own-way skip",
          "disarm": "Stand Down"
        },
        "haExample": "Home Assistant MQTT alarm panel",
        "shellExample": "Command line test",
        "stateNames": "State names on da state topic",
        "stateNamesHelp": "Leave empty to send Home Assistant's state names (armed_away, disarmed…). Only set one if yer keypad wants anuvver.",
        "disarmNeedsCode": "In compat mode, disarmin' always needs a code."
      },
      "modern": {
        "summary": "MQTT runnin' tally",
        "section": "MQTT War Drums bit",
        "subscriptions": "Sign-ups",
        "attention": "Needs a lookin' at",
        "overviewDescription": "Eyeball bridge health, shoutin' out, orders comin' in, an' safety knobs in one go.",
        "bridgeHealth": "Bridge health",
        "bridgeHealthHelp": "Home Assistant MQTT bein'-about an' da RUBISE link tally now.",
        "outbound": "Shoutin' out",
        "outboundHelp": "State an' event lines RUBISE sends.",
        "inbound": "Stuff comin' in",
        "inboundHelp": "Orders, snitch events, hook-ups, an' key sniffers RUBISE takes.",
        "security": "Safety stance",
        "securityHelp": "Big-hittin' guards an' extra findin' ways.",
        "attentionHelp": "Knobs or live fings worth eyeballin'.",
        "noAttention": "No MQTT setup warnin's need a look.",
        "publishingDescription": "Pick which RUBISE state an' event streams get shouted an' how kept state's handled.",
        "commandsDescription": "Run da alarm through a trusted MQTT order topic wiv da old okayin' pipe.",
        "sensorsDescription": "Get tidied snitch events an' run per-snitch MQTT state hook-ups.",
        "tagReadersDescription": "Run trusted MQTT key sniffers wivout showin' key values.",
        "discoveryDescription": "Shout extra Home Assistant MQTT Discovery entities an' pick fittin' looked-after snitch sources.",
        "advancedDescription": "Poke at da live schema, topic list, an' safe payload samples.",
        "schemaHelp": "RUBISE MQTT schema now an' set topic list.",
        "editReader": "Tinker sniffer",
        "collapseReader": "Hide sniffer knobs"
      },
      "sections": {
        "overview": "Boss Lookout",
        "publishing": "Shoutin' out",
        "commands": "Orders",
        "sensors": "Da Snitches",
        "tagReaders": "Tag Sniffers",
        "diagnostics": "Pokin' About",
        "discovery": "Findin'",
        "advanced": "Big-brain",
        "help": "Help"
      },
      "fields": {
        "securityEvents": "Shout safety events",
        "integrationEvents": "Shout integration events",
        "schema": "MQTT schema",
        "topicSummary": "Topic tally",
        "commandExample": "Order sample",
        "sensorEventExample": "Snitch event sample"
      },
      "warnings": {
        "mqttUnavailable": "To get MQTT ready, set up Home Assistant's MQTT integration wiv a broker, den use Reload MQTT bridge here.",
        "commandTopicEnabled": "MQTT orders can run da alarm. Only use dis wiv a trusted broker an' network.",
        "commandsWithoutPin": "Orders wivout PIN ain't as safe. Need PIN unless da source is fully trusted.",
        "disarmWithoutPin": "Disarm wivout PIN is unsafe unless yer broker an' network are trusted tight.",
        "genericSensorEvents": "Plain MQTT snitch events go into da normal alarm snitch pipe.",
        "unknownSensors": "Mystery MQTT snitches are allowed. Eyeball source names an' IDs careful.",
        "autoPromoteSensors": "Auto bump-up can make looked-after snitches from new MQTT IDs.",
        "retainEvents": "Kept event messages can muddle listeners an' oughta stay shut off.",
        "discoveryEnabled": "MQTT Discovery is big-brain stuff an' might make twin entities in dis Home Assistant."
      },
      "actions": {
        "openMqttManager": "Open MQTT War Drums",
        "openSensors": "Set up snitch hook-ups in Da Snitches"
      },
      "status": {
        "bridge": "MQTT Bridge",
        "baseTopic": "Base topic",
        "stateTopic": "State topic",
        "commandTopic": "Order topic",
        "genericSensorTopic": "Plain snitch topic",
        "sensorBindings": "Snitch hook-ups",
        "discovery": "Findin'",
        "reloaded": "MQTT bridge reload asked.",
        "testPublished": "MQTT test shout asked.",
        "discoveryPublished": "MQTT findin' shout asked.",
        "discoveryCleared": "MQTT findin' wipe asked."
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
        "actionFailed": "MQTT doin' failed."
      }
    },
    "alarmCard": {
      "title": "Da Big Alarm Slab",
      "description": "Sign up da RUBISE card resource, copy dashboard moulds, an' run backup usuals fer barely set-up cards.",
      "sections": {
        "appearance": {
          "title": "Backup card looks",
          "description": "Run how da RUBISE own alarm card shows on dashboards."
        },
        "content": {
          "title": "Backup dashboard stuff",
          "description": "Pick how much snitch gossip shows in da card."
        },
        "keypad": {
          "title": "Backup keypad an' PIN",
          "description": "Set how da card asks fer an' shows PIN punchin'."
        },
        "setup": {
          "title": "Smart card setup",
          "description": "Sign up da own card resource an' eyeball by-hand setup tips."
        },
        "manual": {
          "title": "By-hand setup",
          "description": "Copy da resource URL or card YAML if ya like settin' up da card yerself."
        }
      },
      "setupGuidance": {
        "title": "Setup tips",
        "description": "Sign up da resource, restart or reload Home Assistant, den bung in an' set up each RUBISE card from da dashboard card tinkerer.",
        "perCard": "Each dashboard card gets its own layout, size, theme, keypad ways, an' snitch display.",
        "globalFallback": "Boss knobs are only backup usuals. Card knobs come first."
      },
      "templates": {
        "title": "Card moulds",
        "description": "Copy a startin' YAML setup fer diff'rent dashboard kinds.",
        "standard": "Plain dashboard card",
        "mobile": "Squished phone card",
        "wall": "Tablet / wall panel card",
        "monitor": "Snitch watch card",
        "compatibility": "Compat card",
        "copy": "Copy YAML",
        "copied": "Copied"
      },
      "everyday": {
        "description": "Usuals fer every RUBISE card. A card can swap 'em in its dashboard tinkerer."
      },
      "globalFallback": {
        "title": "Boss backup usuals",
        "description": "Only used when a single RUBISE card got no knobs of its own. Set each card from da dashboard tinkerer fer per-gubbin layouts.",
        "advanced": "Big-brain backup usuals"
      },
      "smartSetup": {
        "title": "Smart RUBISE Home Alarm Card",
        "description": "Sign up da RUBISE own card resource, den restart or reload Home Assistant before addin' da card to yer dashboard.",
        "resource": {
          "title": "Card resource",
          "register": "Sign up Smart Card resource",
          "check": "Check resource",
          "installed": "Installed",
          "missing": "Missin'",
          "reloadRequired": "Signed up",
          "manualRequired": "Set it up by hand",
          "unknown": "Dunno",
          "registered": "Signed up",
          "refreshNotice": "Resource signed up. Restart or reload Home Assistant before addin' da RUBISE card in da dashboard tinkerer.",
          "reloadNotice": "Restart or reload Home Assistant before addin' da RUBISE card in da dashboard tinkerer.",
          "refreshHelp": "If da card don't show in da card picker, restart or reload Home Assistant den reopen da dashboard tinkerer.",
          "refreshButton": "Reload Home Assistant",
          "refreshConfirm": "Reload Home Assistant now? Dashboard tinkerin' not saved might get lost."
        },
        "suggestions": {
          "title": "Setup tips",
          "expert": {
            "title": "Big brain",
            "description": "Sign up da card resource, den bung da card on any dashboard by hand."
          },
          "recommended": {
            "title": "Boss picks",
            "description": "Make da RUBISE smart card yer main alarm card. Bung it on Overview by hand after signin' up da resource. Chuck out or hide da plain Home Assistant alarm card yerself if ya only want one showin'."
          },
          "compatibility": {
            "title": "Gettin' along",
            "description": "Use both cards. Keep da plain Home Assistant alarm card showin' an' stick da RUBISE smart card next to it."
          }
        },
        "manual": {
          "title": "Card setup by hand",
          "subtitle": "Resource URL an' sample YAML fer big-brain or by-hand setup.",
          "resourceUrl": "Resource URL",
          "resourceType": "Resource kind",
          "module": "JavaScript module",
          "cardYaml": "Card YAML",
          "copyResource": "Copy resource URL",
          "copyYaml": "Copy card YAML",
          "copied": "Copied"
        }
      },
      "header": {
        "title": "Da Big Alarm Slab",
        "description": "Sign up da RUBISE card resource, restart or reload Home Assistant, den bung in an' set up each RUBISE card from da dashboard card tinkerer.",
        "guidance": "Each dashboard card gets its own layout, size, theme, keypad ways, an' snitch display. Card knobs come first."
      }
    },
    "notificationDependencyHealth": {
      "notifications": "{{count}} shout routes hit by chucked gubbinz. Eyeball bringin' 'em back or swap da routes.",
      "sos": "{{count}} SOS delivery or trusted-gubbin hook-ups hit by chucked gubbinz. Safety power needs a hand re-okay.",
      "recipes": "{{count}} Smart Arm shout or Quick Arm hook-ups hit by chucked gubbinz.",
      "action": "Eyeball chucked gubbinz",
      "sos_one": "{{count}} SOS delivery or trusted-gubbin hook-up hit by chucked gubbinz. Safety power needs a hand re-okay."
    }
  },
  "history": {
    "title": "Alarm Old Scraps",
    "subtitle": "Event log · snitch stirrin' · replay",
    "panelFailed": "Alarm History panel didn't load",
    "loading": "Haulin'...",
    "failedToLoad": "Couldn't haul in",
    "failedToLoadData": "Couldn't haul in data",
    "retry": "Have Anuvver Go",
    "refresh": "Freshen",
    "csvLabel": "CSV",
    "exportCsv": "Ship out CSV",
    "print": "Print",
    "choosePrint": "Pick what to print",
    "theme": "Theme",
    "appearance": "Looks",
    "navigation": "Old Scraps view",
    "search": "Sniff Old Scraps",
    "searchPlaceholder": "Sniff names, doin's, snitches, plans, an' results",
    "colorMode": "Light an' dark mode",
    "themeFamily": "Colour theme",
    "eventColors": "Event colours",
    "appearancePreview": {
      "title": "Looks peek",
      "alarm": "Alarm trigger",
      "sensor": "Snitch stirrin'",
      "user": "Mob doin'"
    },
    "appearanceDescriptions": {
      "family": "Changes panel faces, edges, trims, charts, an' picked buttons wivout changin' what events mean.",
      "semantic": "Keeps diff'rent alarm, snitch, an' mob colours so event kinds stay easy to spot.",
      "themed": "Uses da picked colour theme fer event trims but keeps tags, icons, an' readable words."
    },
    "eventColorModes": {
      "semantic": "Keep kind colours",
      "themed": "Match picked theme"
    },
    "noDataTitle": "No data yet",
    "noDataDetail": "Events turn up here as yer alarm gets used.",
    "newActivity": "New alarm goin's-on spotted",
    "dismiss": "Wave Off",
    "tabs": {
      "timeline": "Timeline",
      "timelineShort": "Time",
      "alarms": "Alarms",
      "alarmsShort": "Alrm",
      "sensors": "Da Snitches",
      "sensorsShort": "Snit",
      "users": "Da Mob",
      "usersShort": "Mob member",
      "heatmap": "Heatmap",
      "heatmapShort": "Heat",
      "maintenance": "Upkeep",
      "maintenanceShort": "Upkeep"
    },
    "date": {
      "today": "Today"
    },
    "common": {
      "unknown": "Dunno",
      "unknownMode": "Mystery plan",
      "unknownSensor": "Mystery snitch",
      "unknownAction": "mystery doin'",
      "eventSingular": "{{count}} event",
      "eventPlural": "{{count}} events",
      "triggerSingular": "{{count}} trigger",
      "triggerPlural": "{{count}} triggers",
      "itemSingular": "{{count}} matchin' bit",
      "itemPlural": "{{count}} matchin' bits",
      "itemForDaySingular": "{{count}} matchin' bit fer dis day",
      "itemForDayPlural": "{{count}} matchin' bits fer dis day",
      "noEvents": "No events"
    },
    "themes": {
      "light": "Light",
      "dark": "Dark",
      "system": "Boss Tent"
    },
    "themeFamilies": {
      "current": "Theme now",
      "blue": "Blue / Default",
      "noir": "Noir",
      "red": "Red",
      "gold": "Gold",
      "green": "Green",
      "pink": "Pink",
      "barebones": "Barebones"
    },
    "modes": {
      "disarmed": "Stood down",
      "armed_home": "Home",
      "armed_away": "Away",
      "armed_night": "Night",
      "armed_vacation": "Holiday",
      "armed_custom_bypass": "Own-way skip",
      "triggered": "TRIGGERED",
      "pending": "Hangin' on",
      "arming": "Settin' guard"
    },
    "contexts": {
      "instant": "Right away",
      "triggered": "TRIGGERED"
    },
    "results": {
      "success": "success",
      "failure": "failure",
      "blocked": "blocked",
      "warn": "warnin'",
      "cancelled": "called off"
    },
    "actions": {
      "arm_home": "Guard, Mob In",
      "arm_away": "Guard, Mob's Out",
      "arm_night": "Night Guard",
      "arm_vacation": "Guard, Gone Raidin'",
      "arm_custom_bypass": "Guard Own-Way Skip",
      "disarm": "Stand Down",
      "set_pin": "Set PIN",
      "set_delays": "Set Delays",
      "failed_pin": "Wrong PIN",
      "locked_out": "System Lockout",
      "locked": "Turned away (system locked)",
      "command_pin_cancelled": "PIN punchin' called off",
      "history_purge_recoverable": "Old Scraps krumped",
      "history_cleanup": "Old Scraps cleanup",
      "history_restore": "Old Scraps restored",
      "history_recovery_deleted": "Rescue snapshot krumped",
      "history_settings_update": "Old Scraps knobs updated",
      "armed_with_open_sensors": "Guardin' wiv open snitches",
      "entry_delay_started": "Door's open! Count's on!",
      "configuration_updated": "Setup updated",
      "configuration_auto_configured": "Snitch set up by itself",
      "configuration_created": "Setup bit made",
      "configuration_deleted": "Setup bit krumped",
      "tag_run": "Tag used"
    },
    "timeline": {
      "filters": {
        "trigger": "Alarm trigger",
        "trigger_event": "Triggered snitch",
        "sensor": "Snitch event",
        "user": "Guard / Stand Down",
        "system": "Boss Tent"
      },
      "types": {
        "trigger": "Alarm Trigger",
        "trigger_event": "Triggered Snitch",
        "sensor": "Snitch Event",
        "user": "Mob Doin'",
        "system": "System Event"
      },
      "openCalendar": "Open calendar",
      "calendar": "Calendar",
      "noMatchingEvents": "No events match da sifts now.",
      "replay": "Replay",
      "session": "Go",
      "details": {
        "mode": "Mode",
        "sensor": "Snitch",
        "events": "Events",
        "closed": "Shut",
        "zone": "Turf",
        "context": "What went on",
        "id": "ID",
        "type": "Kind",
        "event": "Event",
        "state": "State",
        "time": "Time",
        "user": "Mob member",
        "action": "Doin'",
        "result": "How it went",
        "details": "Bits"
      }
    },
    "alarms": {
      "noTriggers": "No alarm triggers noted yet.",
      "noSubEvents": "No sub-events noted."
    },
    "sensors": {
      "noActivity": "No snitch stirrin' noted yet."
    },
    "users": {
      "noActivity": "No mob goin's-on noted yet.",
      "correctPinLockout": "Good PIN - lockout held",
      "failedAttemptBefore": "{{count}} duff go before da good code",
      "failedAttemptsBefore": "{{count}} duff goes before da good code",
      "timestamp": "Time stamp",
      "userId": "User ID",
      "details": "Bits",
      "pinEntered": "PIN punched",
      "digits": "{{count}} digits",
      "note": "Note",
      "validPinRejected": "Good PIN turned away - system lockout on",
      "unknown": "Dunno",
      "pinFailures": "PIN cock-ups",
      "episode": "go {{number}}",
      "attemptSingular": "{{count}} try",
      "attemptPlural": "{{count}} tries",
      "lockedDuration": "locked {{duration}}",
      "noLockout": "no lockout",
      "failedAttempts": "Duff goes",
      "systemLocked": "System locked",
      "duringLockout": "Durin' lockout",
      "correctPin": "Good PIN",
      "accessRejected": "Entry turned away",
      "correctPinBadge": "GOOD PIN"
    },
    "heatmap": {
      "noData": "No snitch data fer heatmap.",
      "activeSensors": "Squealin' snitches",
      "activeInRange": "Stirrin' in range",
      "events": "Events",
      "anomalies": "Oddnesses",
      "trackedAnalytics": "Tracked numbers",
      "hiddenRows": "Hid rows",
      "days": "{{count}} days",
      "sensor": "Snitch",
      "showAllAnalytics": "Show all number rows",
      "showAllAnalyticsHelp": "Take tracked number rows even when da snitch had no stirrin' in da picked range.",
      "hide": "Hide",
      "hideFromHeatmap": "Hide from heatmap",
      "noActivityInRange": "No snitches stirred in da picked {{days}} day range. Use Show all analytics rows to eyeball older tracked snitches.",
      "eventSingular": "{{count}} event",
      "eventPlural": "{{count}} events",
      "noEvents": "no events",
      "anomaly": "Oddness",
      "status": {
        "current": "Now",
        "inactive": "Snoozin'",
        "removed": "Chucked",
        "history_only": "Old Scraps only",
        "analytics_only": "Numbers only",
        "hidden": "Hid"
      },
      "lastSeen": "Last seen",
      "avgInterval": "Avg gap",
      "samples": "Samples",
      "pattern": "Pattern",
      "activeDays": "Live days",
      "totalEvents": "Total events",
      "stateBreakdown": "State break-down",
      "lessThanOneDay": "< 1 day",
      "avgDays": "{{count}} days",
      "inRange": "{{count}} in range"
    },
    "maintenance": {
      "title": "Old Scraps upkeep",
      "description": "Tidy old goin's-on, run keepin' time, an' rescue latest upkeep changes. Timeline stays da main Old Scraps view.",
      "adminPin": "Admin PIN",
      "adminPinAction": "Admin PIN fer guarded doin's",
      "adminPinActionHelp": "Needed to save knobs, run cleanup, krump seen Old Scraps, or restore snapshots. Peeks need no PIN.",
      "pinRequired": "Punch in an admin PIN to run dis guarded doin'.",
      "retention": {
        "title": "Keepin' rule",
        "description": "Pick how long RUBISE keeps seen Old Scraps an' rescue snapshots. Keepin' is locked to 30 days or more, but safety events can be kept fer good wiv -1.",
        "security": "Safety events keepin' days",
        "foreverHint": "Use -1 to keep safety events fer good. Any uvver number's kept at 30 days or more.",
        "minimumHelp": "At least 30 days.",
        "sensorActivity": "Snitch stirrin' keepin' days",
        "heatmap": "Heatmap number keepin' days",
        "recovery": "Rescuable krump days",
        "recoveryHelp": "At least 30 days. Rescue snapshots run out by dis keepin' rule an' ain't krumped by hand here.",
        "flushInterval": "Save Old Scraps every (seconds)",
        "flushIntervalHelp": "2-60 seconds; usual 10. A power cut might lose info Old Scraps not saved. Safety counters an' receipts save right away.",
        "mergeInterval": "Merge Old Scraps every (minutes)",
        "mergeIntervalHelp": "1-1440 minutes; usual 15. Journal saves keep goin' durin' merges.",
        "rfLearningHelp": "Dese gaps go fer RF learnin' too. Old Scraps keepin' don't krump RF trainin' data."
      },
      "heatmapDisplay": {
        "title": "Heatmap show",
        "description": "Run which number rows turn up in da Heatmap wivout krumpin' Old Scraps or snitch numbers.",
        "explanation": "Da Heatmap now shows snitches wiv stirrin' in da picked range by usual. Hid rows are only hid from show; alarm Old Scraps an' heatmap numbers stay till keepin' cleanup chucks 'em.",
        "analyticsRetentionHelp": "Heatmap number keepin' is run by da keepin' rule above an' is apart from da 7/14/30 day Heatmap view range.",
        "hiddenTitle": "Hid heatmap rows",
        "hiddenEmpty": "No heatmap rows hid.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Unhide"
      },
      "counts": {
        "visibleEvents": "Seen events",
        "alarmTriggers": "Alarm triggers",
        "sensorActivity": "Snitch stirrin'",
        "sensorProfiles": "Snitch profiles",
        "internalDiagnostics": "Inside checks",
        "visible_events": "Seen events",
        "activity_days": "Stirrin' days",
        "activity_events": "Stirrin' events",
        "user_activity_days": "Mob goin's-on days",
        "user_events": "Mob events",
        "alarm_triggers": "Alarm triggers",
        "alarm_trigger_events": "Trigger events",
        "sensor_stats": "Snitch profiles",
        "activity_sessions": "Stirrin' goes",
        "heatmap_analytics": "Heatmap numbers",
        "security_events": "Safety events"
      },
      "scopes": {
        "sensorActivity": "Snitch stirrin'",
        "sensorActivityHelp": "Chucks old snitch stirrin' rows from Timeline an' Da Snitches.",
        "heatmapAnalytics": "Heatmap numbers",
        "heatmapAnalyticsHelp": "Chucks old snitch profile numbers from Heatmap.",
        "securityEvents": "Safety events",
        "securityEventsHelp": "Takes alarm triggers an' mob/admin audit rows. Only fer upkeep done on purpose."
      },
      "cleanup": {
        "title": "Cleanup helper",
        "description": "Peek old notes before cleanup. A rescue snapshot gets made before anyfing's chucked.",
        "olderThan": "Chuck notes older dan days",
        "olderThanHelp": "At least 14 days. Peek first to confirm just what gets chucked.",
        "securityWarning": "Safety Old Scraps is audit-touchy. Only take it when ya mean to tidy old alarm an' mob notes.",
        "confirmSecurity": "I get it: dis cleanup takes safety events.",
        "fullWarning": "Dis cleanup would chuck all seen History. Only use dis when ya want a krump-like cleanup on purpose.",
        "confirmFull": "I get it: dis cleanup will chuck all seen History."
      },
      "purge": {
        "title": "Rescuable krump",
        "description": "Wipe seen History right away but keep a rescue snapshot fer da set rescue window.",
        "warning": "Dis hides History panel data right off. A rescue snapshot's kept fer a bit so ya can restore it from dis tab.",
        "confirm": "I get it: dis wipes seen History now.",
        "confirmHelp": "Da rescue snapshot stays till da keepin' rule runs it out.",
        "quotaTitle": "Monthly krump limit",
        "quotaHelp": "{{remaining}} o' {{limit}} rescuable krumps left fer {{month}}.",
        "quotaBlocked": "Da monthly rescuable krump limit's been hit. New krump snapshots are blocked till next month."
      },
      "preview": {
        "title": "Peek",
        "cutoff": "{{total}} bit(s) would be hit fer notes older dan {{days}} days.",
        "total": "{{total}} bit(s) would be hit."
      },
      "recovery": {
        "title": "Rescue snapshots",
        "description": "Snapshots get made before rescuable krump or cleanup an' run out by demselves.",
        "snapshotTitle": "Snapshot {{id}}",
        "created": "Made {{time}}",
        "expires": "Runs out {{time}}",
        "additiveHelp": "Restore only adds: it mixes rescued rows back into History wivout swappin' newer ones.",
        "retentionManagedHelp": "Snapshots only get chucked by da keepin' rule, not from dis upkeep screen.",
        "empty": "No rescue snapshots ready."
      },
      "actions": {
        "saveSettings": "Save keepin' knobs",
        "previewCleanup": "Peek cleanup",
        "runCleanup": "Run cleanup",
        "previewPurge": "Peek krump",
        "purgeVisible": "Krump seen Old Scraps",
        "restoreSnapshot": "Restore snapshot",
        "restoreMerge": "Restore merge",
        "restoreReplace": "Restore swap",
        "deleteSnapshot": "Krump snapshot"
      },
      "messages": {
        "settingsSaved": "Old Scraps knobs saved.",
        "purgeComplete": "Seen Old Scraps got krumped an' rescue's ready.",
        "cleanupComplete": "Old Scraps cleanup done.",
        "restoreComplete": "Rescue snapshot restored.",
        "snapshotDeleted": "Rescue snapshot krumped.",
        "heatmapSensorUnhidden": "Heatmap row brought back."
      },
      "errors": {
        "noHass": "Home Assistant API ain't ready.",
        "loadFailed": "Couldn't haul in Old Scraps upkeep data.",
        "saveFailed": "Couldn't save Old Scraps knobs.",
        "previewFailed": "Couldn't peek da upkeep doin'.",
        "purgeFailed": "Couldn't krump seen Old Scraps.",
        "cleanupFailed": "Couldn't run cleanup.",
        "restoreFailed": "Couldn't restore rescue snapshot.",
        "deleteFailed": "Couldn't krump rescue snapshot.",
        "heatmapDisplayFailed": "Couldn't update heatmap show knobs."
      }
    },
    "calendar": {
      "previousMonth": "Last month",
      "nextMonth": "Next month",
      "close": "Shut It",
      "latest": "Latest",
      "activeDaySingular": "{{count}} busy day dis month",
      "activeDayPlural": "{{count}} busy days dis month",
      "noActivityThisMonth": "No goin's-on dis month",
      "jumpHere": "{{date}} - hop here",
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
      "description": "Pick da days an' kinds to take before da print peek gets built.",
      "allDays": "All days",
      "latest7": "Latest 7 days",
      "latest30": "Latest 30 days",
      "clearDays": "Wipe days",
      "allTypes": "All {{type}}",
      "clearTypes": "Wipe {{type}}",
      "daysHelp": "Trim da stash to just da dates ya want on paper.",
      "typesHelp": "Only keep row kinds dat matter fer dis report.",
      "noFilters": "Dis tab shows no extra print sifts, so da whole view gets printed.",
      "cancel": "Nah",
      "print": "Print",
      "defaultRecentNote": "Startin' wiv da latest 7 days so da print peek stays light. Swap to all days when ya need da full stash.",
      "allRowsSummary": "All rows from dis tab",
      "allDaysSummary": "all days",
      "allTypesSummary": "all kinds",
      "unableToPrepare": "Can't ready print sifts",
      "printFailed": "Print failed",
      "noDataForView": "No data fer dis view.",
      "documentTitle": "Alarm History - {{title}}",
      "eventLog": "RUBISE Home Alarm event log",
      "printed": "Printed {{time}}",
      "rows": "Rows: {{count}}",
      "footer": "Made by da RUBISE Home Alarm History panel."
    },
    "printDatasets": {
      "timeline": "Timeline",
      "alarms": "Alarms",
      "sensors": "Da Snitches",
      "users": "Da Mob",
      "heatmap": "Heatmap ({{days}} days)",
      "days": "Days",
      "itemTypes": "Bit kinds",
      "timelineItemTypes": "Timeline bit kinds",
      "alarmItemTypes": "Alarm bit kinds",
      "sensorEventTypes": "Snitch event kinds",
      "userActionTypes": "Mob doin' kinds",
      "daysColumns": "Days / columns",
      "sensorStatus": "Snitch status",
      "triggerSummary": "Trigger tally",
      "anomalySensors": "Odd snitches",
      "activeSensors": "Squealin' snitches",
      "idleSensors": "Snoozin' snitches",
      "statusAnomaly": "Oddness",
      "statusActive": "Awake",
      "statusIdle": "Loafin'"
    },
    "csv": {
      "ts": "Time stamp",
      "type": "Kind",
      "title": "Title",
      "start": "Start",
      "mode": "Mode",
      "initialSensor": "First snitch",
      "eventTs": "Event time stamp",
      "eventSensor": "Event snitch",
      "zone": "Turf",
      "context": "What went on",
      "day": "Day",
      "sensorId": "Snitch ID",
      "sensorName": "Snitch name",
      "sensorType": "Snitch kind",
      "event": "Event",
      "state": "State",
      "userId": "User ID",
      "userName": "Mob name",
      "action": "Doin'",
      "result": "How it went",
      "details": "Bits",
      "time": "Time",
      "sensor": "Snitch",
      "id": "ID",
      "total": "Da lot",
      "lastSeen": "Last seen",
      "status": "How it stands"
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
      "title": "Door's open! Count's on!",
      "message": "{{sensor_name}} opened while {{alarm_state_label}}. Stand down within {{remaining_text}} or da alarm goes off."
    },
    "entry_delay_started_actionable": {
      "title": "Door's open! Count's on!",
      "message": "{{sensor_name}} opened while {{alarm_state_label}}. Stand down within {{remaining_text}} or da alarm goes off."
    },
    "alarm_armed": {
      "title": "🔒 Alarm On Guard",
      "message": "Guard plan: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm On Guard",
      "message": "{{user_name}} set da alarm · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm Disarmed",
      "message": "Alarm disarmed now"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm Disarmed",
      "message": "{{user_name}} disarmed da alarm"
    },
    "failed_pin": {
      "title": "⚠️ Wrong PIN. Who goes dere?",
      "message": "Maybe sum sneak pokin' about"
    },
    "locked_out": {
      "title": "🔒 System Locked",
      "message": "Too many goes. Locked fer {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "SOS / Duress Alert!",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS emergency goin' on",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS emergency goin' on",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Stand down done",
      "message": "Da alarm got disarmed from da shout's button."
    },
    "alarm_action_disarm_rejected": {
      "title": "Stand down refused",
      "message": "Da alarm couldn't be disarmed from da shout's button."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Entry delay stood down",
      "message": "Da entry-delay warnin' got disarmed."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Entry delay stand down refused",
      "message": "Da entry-delay warnin' couldn't be disarmed from da shout's button."
    },
    "sos_action_clear_accepted": {
      "title": "SOS cleared",
      "message": "Da SOS trouble got cleared."
    },
    "sos_action_clear_rejected": {
      "title": "SOS clear refused",
      "message": "Da SOS trouble couldn't be cleared."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS heard",
      "message": "Da SOS trouble got heard. Clear it when da emergency's sorted."
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS 'heard ya' refused",
      "message": "Da SOS trouble couldn't be marked as heard."
    },
    "notification_action_expired": {
      "title": "Button gone stale",
      "message": "Dis no-PIN shout button's gone stale. Open RUBISE Home Alarm fer how fings stand now."
    },
    "notification_action_no_longer_applies": {
      "title": "Button don't fit no more",
      "message": "Dis shout button don't match da alarm or trouble no more."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Quick guard ready",
      "message": "{{departure_entity_name}} left Home. Tap to set da alarm to {{mode_label}}."
    },
    "smart_arm_confirmation": {
      "title": "Set da alarm?",
      "message": "{{rule_name}} wants to set da alarm to {{mode_label}}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm on guard: {{mode_label}}",
      "message": "Alarm set cuz a phone left at {{time}}, after {{departure_subjects}} cleared off."
    },
    "phone_departure_arm_blocked": {
      "title": "Guard order not done",
      "message": "Alarm's already on guard in {{current_mode}}. Stand down an' set again to swap plan."
    },
    "phone_departure_arm_failed": {
      "title": "Guard on leavin' didn't work",
      "message": "{{mode_label}} couldn't be asked fer after leavin'. Why: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "Guard on leavin' skipped",
      "message": "{{profile_name}} didn't ask fer guard. Why: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Guard order not done",
      "message": "Alarm's already on guard in {{current_mode}}. Stand down an' set again to swap plan."
    },
    "sensor_anomaly": {
      "title": "⚠️ Snitch Gone Mute",
      "message": "{{sensor}} quiet fer {{days}} days"
    },
    "sensor_offline": {
      "title": "📴 Snitch Offline",
      "message": "{{sensor}} gone quiet"
    },
    "sensor_battery_low": {
      "title": "🪫 Low Battery",
      "message": "{{sensor}} battery's runnin' low"
    },
    "sensor_tamper": {
      "title": "⚠️ Snitch Tamper",
      "message": "{{sensor}} says sum git's tamperin'"
    },
    "sensor_alert": {
      "title": "⚠️ Snitch Yell",
      "message": "{{sensor}} spotted summat movin'"
    },
    "sensor_alert_open": {
      "title": "⚠️ Snitch Yell",
      "message": "{{sensor_name}} got opened"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Snitch Yell",
      "message": "{{sensor_name}} spotted motion"
    },
    "sensor_alert_water": {
      "title": "⚠️ Snitch Yell",
      "message": "{{sensor_name}} found water"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Snitch Yell",
      "message": "{{sensor_name}} smells smoke"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Snitch Yell",
      "message": "{{sensor_name}} sniffs gas"
    },
    "sensor_alert_test": {
      "title": "🧪 Test shout",
      "message": "Test o' {{rule_name}}. Da alarm was not triggered."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm Still Goin'",
      "message": "Da alarm's been goin' fer {{duration_text}}."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm still triggered",
      "message": "Da alarm's been triggered fer {{duration_text}}. Latest snitch: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm still triggered",
      "message": "Da alarm's been triggered fer {{duration_text}}. Latest snitch: {{sensor}}."
    },
    "alarm_escalation": {
      "title": "Alarm gettin' louder",
      "message": "Da alarm's still goin' after {{duration_text}}."
    },
    "sos_still_active_reminder": {
      "title": "SOS trouble still goin'",
      "message": "Trouble {{incident_id}} been goin' fer {{duration_text}}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS trouble still goin'",
      "message": "Trouble {{incident_id}} been goin' fer {{duration_text}}."
    },
    "duress_still_active_reminder": {
      "title": "SOS trouble still goin'",
      "message": "Trouble {{incident_id}} been goin' fer {{duration_text}}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS trouble still goin'",
      "message": "Trouble {{incident_id}} been goin' fer {{duration_text}}."
    },
    "sos_escalation": {
      "title": "SOS gettin' louder",
      "message": "An SOS / Duress trouble's still goin' after {{duration_text}}."
    },
    "duress_escalation": {
      "title": "SOS gettin' louder",
      "message": "An SOS / Duress trouble's still goin' after {{duration_text}}."
    },
    "alarm_action_silence_accepted": {
      "title": "Siren shut up",
      "message": "Da siren got shut up. Da alarm's still triggered."
    },
    "alarm_action_silence_rejected": {
      "title": "Siren not shut up",
      "message": "Da siren couldn't be shut up from da shout's button."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Guardin' wiv snitches open",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Card size",
        "description": "Size da Overview alarm card fer dashboards, tablets, or wall panels.",
        "custom": "Own size",
        "percent": "{{value}}%"
      },
      "sos": {
        "title": "SOS / Duress display",
        "description": "Pick how da Smart Alarm Card shows live emergency trouble. Silent duress stays hid unless ya switch it on.",
        "showSosIncidents": {
          "label": "Show SOS trouble",
          "description": "Show seen SOS or loud panic trouble on da card."
        },
        "showDuressIncidents": {
          "label": "Show duress trouble",
          "description": "Show silent duress trouble on dis card. Leave off fer shared or public dashboards."
        },
        "showButton": {
          "label": "Show SOS button",
          "description": "Adds a hold-to-confirm SOS button. It's off to start, so no daft panic pokes."
        },
        "holdSeconds": {
          "label": "SOS button hold time",
          "description": "How long da SOS button gets held before it asks ya."
        },
        "showAcknowledge": {
          "label": "Show 'heard ya' button",
          "description": "Let da card mark trouble as heard when da boss rules allow it."
        },
        "showClear": {
          "label": "Show clear button",
          "description": "Let da card clear trouble when da boss rules allow it."
        }
      }
    },
    "editor": {
      "size": "Card size",
      "custom": "Own",
      "customSize": "Own size",
      "theme": "Theme",
      "matchThemeElements": "Match buttons to theme",
      "themeGlow": "Theme glow",
      "everyday": "Every day",
      "appearance": "Looks",
      "changed": "Swapped",
      "showHeaderIcon": "Show top icon",
      "pinTakeoverEnabled": "PIN confirm screen",
      "pinTakeoverTimeout": "PIN confirm timeout",
      "keypadButtonSize": "Keypad button size",
      "keypadDensity": "Keypad gaps",
      "advancedKeypad": "Keypad picks",
      "keypadMode": "Keypad behaviour",
      "activeSensorLimit": "Squealin' snitches shown",
      "recentActivityLimit": "Goin's-on shown",
      "general": "General",
      "entity": "Entity",
      "name": "Name",
      "content": "Stuff inside",
      "keypadPin": "Keypad an' PIN",
      "feedback": "Feedback"
    },
    "keypad": {
      "size": {
        "auto": "Auto",
        "small": "Puny",
        "medium": "Middlin'",
        "large": "Big",
        "xl": "Huge",
        "custom": "Own"
      },
      "density": {
        "compact": "Squished",
        "balanced": "Even",
        "comfortable": "Roomy"
      }
    },
    "takeover": {
      "title": "Confirm order",
      "prompt": "Punch in a good PIN to confirm {{action}}, mate.",
      "cancel": "Nah",
      "ok": "OK",
      "timeout": "Calls off in {{seconds}}s",
      "accepted": "Order taken",
      "cancelled": "PIN punchin' called off",
      "expired": "PIN punchin' ran out o' time",
      "invalidPin": "Duff PIN",
      "lockedOut": "Locked out",
      "commandRejected": "Order refused"
    },
    "layouts": {
      "monitorLabel": "Snitch watch",
      "recentCount": "{{count}} lately"
    },
    "sos": {
      "title": "SOS trouble goin' on",
      "duressTitle": "Emergency trouble goin' on",
      "active": "Awake",
      "acknowledged": "Heard",
      "activeFor": "goin' fer {{time}}",
      "source": "From: {{source}}",
      "acknowledge": "Heard Ya",
      "acknowledgeWithPin": "Heard Ya wiv PIN",
      "clear": "Wipe",
      "clearWithPin": "Clear wiv PIN",
      "acknowledgeCommand": "Mark SOS trouble heard",
      "clearCommand": "Clear SOS trouble",
      "noActiveIncident": "No SOS trouble goin' on",
      "button": "SOS",
      "buttonAria": "Hold to start SOS emergency",
      "buttonHold": "Hold {{seconds}}s",
      "behaviors": {
        "silent_duress": "Silent duress",
        "silent_disarm": "Silent duress",
        "loud_panic": "Loud panic",
        "incident_only": "Just note trouble",
        "trigger_alarm": "Trigger alarm",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "credentialAuth": {
      "ready": "{{user}} proved who dey are",
      "nextAction": "Da next allowed guard or stand down order uses dis key."
    },
    "status": {
      "lastActivityLabel": "Last stirrin':",
      "lastActivityShortLabel": "Last:"
    },
    "more": {
      "showAll": "Show da lot",
      "back": "Back",
      "close": "Shut It",
      "recentActivityTitle": "Latest goin's-on",
      "activeSensorsTitle": "Squealin' snitches",
      "count": "{{count}} bits"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "Goin's-on time",
        "elapsed": "How long ago",
        "clock": "Clock time",
        "both": "Both"
      },
      "moreViewMode": {
        "label": "More bits view",
        "takeover": "Card screen",
        "dialog": "Popup"
      },
      "iconUrl": {
        "label": "Own icon URL",
        "description": "Picture URL if ya like. If it ain't about, da RUBISE badge gets used."
      },
      "hiddenAction": {
        "title": "Sneaky doin'",
        "enabled": "Switch on sneaky doin'",
        "description": "Sneaky wiggle if ya want, fer emergency/SOS doin's wivout showin' an SOS button.",
        "gesture": "Wiggle",
        "gestures": {
          "disabled": "Shut off",
          "cornerTopLeft": "Hold top-left corner",
          "cornerTopRight": "Hold top-right corner",
          "cornerBottomLeft": "Hold bottom-left corner",
          "cornerBottomRight": "Hold bottom-right corner",
          "holdDisarm": "Hold Stand Down",
          "holdPinButton": "Hold keypad button"
        },
        "holdSeconds": "Hold time",
        "pinButton": "Keypad button",
        "confirm": "Ask ya to confirm",
        "disarmWarning": "If Stand Down pops up PIN confirm, set a keypad-button wiggle as backup."
      }
    },
    "hiddenAction": {
      "ready": "Doin' ready",
      "confirm": "Aye, Do It",
      "cancel": "Nah",
      "sent": "Doin' sent",
      "failed": "Dat didn't work",
      "prompt": "Confirm dis doin' or call it off."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Smart RUBISE Home Alarm Card",
      "description": "Sign up da RUBISE own card resource, den restart or reload Home Assistant before addin' da card to yer dashboard.",
      "resource": {
        "title": "Card resource",
        "register": "Sign up Smart Card resource",
        "check": "Check resource",
        "installed": "Installed",
        "missing": "Missin'",
        "reloadRequired": "Signed up",
        "manualRequired": "Set it up by hand",
        "unknown": "Dunno",
        "registered": "Signed up",
        "refreshNotice": "Resource signed up. Restart or reload Home Assistant before addin' da RUBISE card in da dashboard tinkerer.",
        "reloadNotice": "Restart or reload Home Assistant before addin' da RUBISE card in da dashboard tinkerer.",
        "refreshHelp": "If da card don't show in da card picker, restart or reload Home Assistant den reopen da dashboard tinkerer.",
        "refreshButton": "Reload Home Assistant",
        "refreshConfirm": "Reload Home Assistant now? Dashboard tinkerin' not saved might get lost."
      },
      "suggestions": {
        "title": "Setup tips",
        "expert": {
          "title": "Big brain",
          "description": "Sign up da card resource, den bung da card on any dashboard by hand."
        },
        "recommended": {
          "title": "Boss picks",
          "description": "Make da RUBISE smart card yer main alarm card. Bung it on Overview by hand after signin' up da resource. Chuck out or hide da plain Home Assistant alarm card yerself if ya only want one showin'."
        },
        "compatibility": {
          "title": "Gettin' along",
          "description": "Use both cards. Keep da plain Home Assistant alarm card showin' an' stick da RUBISE smart card next to it."
        }
      },
      "manual": {
        "title": "Card setup by hand",
        "subtitle": "Resource URL an' sample YAML fer big-brain or by-hand setup.",
        "resourceUrl": "Resource URL",
        "resourceType": "Resource kind",
        "module": "JavaScript module",
        "cardYaml": "Card YAML",
        "copyResource": "Copy resource URL",
        "copyYaml": "Copy card YAML",
        "copied": "Copied"
      }
    },
    "header": {
      "title": "Da Big Alarm Slab",
      "description": "Sign up da RUBISE card resource, restart or reload Home Assistant, den bung in an' set up each RUBISE card from da dashboard card tinkerer.",
      "guidance": "Each dashboard card gets its own layout, size, theme, keypad ways, an' snitch display. Card knobs come first."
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
      "capacityForecast": "Journal growth {daily}/day; reserve runway {days} days (no reclaimin')",
      "capacityWarning": "Storage might hit its journal reserve in 7 days.",
      "pendingMutations": "Waitin' {count}; guessed size {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "Ship-out fits da haul-in limits.",
      "importWarning": "Ship-out is near or over da haul-in limits, or compat's a mystery.",
      "importNearLimit": "Ship-out fits but it's near a haul-in size limit.",
      "importIncompatible": "Ship-out don't meet da haul-in limits or schema now.",
      "importUnknown": "Ship-out compat's a mystery cuz da HTTP limit ain't about."
    }
  }
};
