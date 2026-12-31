export default {
  "cameras": {
    "title": "cameras, say cheese",
    "intro": "let ur cameras help da alarm! what they notice can work like a sensor or just ping u. Home Assistant does da live video",
    "monitor": "watch",
    "manage": "look after",
    "noPreview": "no peek yet",
    "refreshPreview": "take a new peek",
    "eventStills": "pics from detections",
    "eventStillAlt": "pic from a camera detection",
    "captureQueued": "gonna take a pic",
    "captureFailed": "couldnt take da pic T_T",
    "captureInterval": "auto peek",
    "captureOnDetection": "take a pic when it notices this",
    "previewOff": "auto peek is off",
    "genericMediaOnly": "generic camera only sends video, not detections. if it says 'idle' that doesnt mean theres no motion or person. add a brand or ONVIF detection source, or pick an HA entity below",
    "availableDetectionSources": "Home Assistant detection sources",
    "chooseDetectionSource": "pick a detection source",
    "sameDevice": "same gadget",
    "sameDeviceSources": "sources on this HA device i dont use yet",
    "noPublishedSources": "Home Assistant has no detection entities yet. just video cant tell if theres a person",
    "catalogSafety": "new sources start as just diagnostics. pick da right person source n an alarm zone b4 da alarm uses it",
    "refreshPartial": "maybe it saved, but i couldnt refresh da camera. refresh da page b4 trying again pls",
    "snapshotSourceFailed": "Home Assistant couldnt get a pic. check da cameras Still Image URL or stream source in Home Assistant",
    "snapshotNotSupported": "this camera cant take pics. set up a still image provider in Home Assistant or use ONVIF snapshots",
    "detectedAt": "detected owo",
    "capturedAt": "taken",
    "noEventStills": "no pics from detections",
    "previous": "back",
    "next": "next :3",
    "seconds": "secs",
    "off": "off",
    "actionsMore": "more stuff",
    "overview": "home sweet home",
    "diagnostics": "nerdy bits owo",
    "access": "phone access",
    "mobileAccess": "who can peek at this camera",
    "mobileAccessMode": "peeking rules",
    "mobileAccessAllow": "besties who can",
    "mobileAccessDeny": "besties who cant",
    "mobileControls": "move da camera from ur phone",
    "mobileAccessModes": {
      "all": "every phone profile",
      "restricted": "only besties i pick",
      "admin_only": "only admins"
    },
    "discover": "look for cameras",
    "addManual": "add a camera source",
    "add": "look after da camera",
    "managed": "cameras im looking after",
    "candidates": "Home Assistant cameras",
    "detections": "what it can notice",
    "alarmSensors": "camera sensors",
    "alertOnly": "just tell me",
    "attention": "needs a hug",
    "available": "here :3",
    "unavailable": "not here rn T_T",
    "configure": "set it up",
    "openCamera": "open da camera",
    "test": "test what it notices",
    "stopTest": "stop da test",
    "testObserved": "stuff it noticed",
    "save": "save it pls",
    "saved": "camera settings saved yay",
    "close": "bye bye",
    "working": "working on it...",
    "empty": "not looking after any cameras yet",
    "noDetections": "nothing to notice stuff w yet. add a Home Assistant entity that works",
    "noMedia": "no camera entity",
    "cameraEntity": "Home Assistant camera entity (if u want)",
    "detectionSource": "detection entity",
    "sourceEventType": "source event type",
    "addDetection": "add a detection source",
    "addCatalogDetection": "add from da catalog",
    "addManualDetection": "add by hand",
    "onvifTopic": "ONVIF event topic",
    "onvifItem": "ONVIF event item (exactly, like ishuman)",
    "unknownTopics": "ONVIF topics i dont use yet",
    "mapTopic": "add as just diagnostics",
    "onvif": {
      "title": "add an ONVIF camera directly",
      "host": "local camera IP address",
      "port": "ONVIF port",
      "username": "username",
      "password": "password",
      "name": "name everyone sees (if u want)",
      "test": "test da connection",
      "add": "add da camera",
      "relink": "link da ONVIF camera again",
      "discover": "look for cameras at home",
      "select": "use this camera",
      "probeReady": "it connects yay",
      "profiles": "media profiles",
      "topics": "event topics",
      "ptzAvailable": "can move (PTZ)",
      "ptzUnavailable": "cant move, no PTZ",
      "ptzControls": "camera left, right, up, down n zoom",
      "left": "look left",
      "right": "look right",
      "up": "look up",
      "down": "look down",
      "zoom_in": "zoom in",
      "zoom_out": "zoom out",
      "safeDefaults": "event topics start as just diagnostics. pick da alarm input urself after u add it",
      "clockProblem": "the cameras clock is wrong or i cant read it, so RUBISE ignores what it sees T_T set the cameras date and time, then check a live detection",
      "haTransportGuidance": "in Home Assistant open Settings > Devices & services > ONVIF > Configure. for Tapo C200 try RTSP transport UDP first. UDP multicast also sent person events in one test, but TCP/HTTP didnt. RTSP transport is about video, so check a real live person event on each camera b4 da alarm uses it"
    },
    "enable": "wakey wakey",
    "disable": "nap time",
    "discoveryUnavailable": "cant look for new cameras rn. da ones u have still work",
    "exclude": "leave out",
    "restore": "bring back",
    "forget": "forget",
    "forgetConfirm": "forget this camera n any ONVIF login i saved?",
    "reconcile": "check what it can do",
    "lastDetection": "last thing it noticed",
    "takeSnapshot": "take a pic",
    "snapshotLoading": "loading da pic",
    "observedLive": "saw it live yay",
    "advertisedOnly": "its there but havent seen it yet",
    "neverObserved": "didnt notice anything yet",
    "inferredType": "guessed da type from da name",
    "useForAlerts": "sensor boops",
    "useForAlarm": "triggers da alarm",
    "motionWarning": "generic motion can go off bc of bugs, pets or da camera being too sensitive! check real events b4 da alarm uses it",
    "advancedSource": "source details n mapping by hand",
    "addOrRepairSource": "add or fix a detection source",
    "snapshotAlt": "camera setup pic",
    "snapshotUnavailable": "Home Assistant has no snapshot proxy for this camera",
    "snapshotFailed": "couldnt get da pic, but noticing stuff still works",
    "snapshotPrivacy": "RUBISE doesnt save this lil peek",
    "group": {
      "home_assistant": "Home Assistant cameras",
      "onvif": "direct ONVIF cameras",
      "manual": "generic / by hand cameras",
      "unavailable": "cant reach / needs fixing"
    },
    "lifecycle": {
      "managed": "taken care of",
      "disabled": "napping",
      "excluded": "left out"
    },
    "name": "camera name",
    "identity": "forever source ID",
    "detectionType": "what it notices",
    "destinationLabel": "what RUBISE does w it",
    "zone": "zone",
    "keepZone": "keep da zone it has",
    "manualMediaNote": "just video cant notice stuff. add a binary sensor or event entity if da alarm should use it",
    "error": "couldnt do that w da camera T_T",
    "errors": {
      "camera_zone_required": "pick a zone b4 da alarm uses this pls",
      "camera_event_type_required": "type da exact source event type b4 using it for alerts or alarms pls",
      "camera_detection_entity_missing": "cant find da detection entity in Home Assistant rn",
      "camera_detection_source_conflict": "another camera channel already uses this source",
      "sensor_binding_conflict": "another managed sensor already uses this entity",
      "camera_save_failed": "couldnt save da camera T_T nothing changed",
      "camera_test_already_active": "a camera test is already running. stop that one first pls",
      "onvif_endpoint_invalid": "type a local ONVIF host n port that work pls",
      "onvif_credentials_invalid": "type da camera username n password pls",
      "onvif_dependency_unavailable": "couldnt install da ONVIF library. Home Assistant camera detections still work tho",
      "onvif_connect_timeout": "da ONVIF camera took too long to answer",
      "onvif_connect_failed": "couldnt connect to da ONVIF camera. check da address n login pls",
      "onvif_probe_busy": "too many camera tests at once! try again in a lil bit",
      "onvif_discovery_unavailable": "cant look for ONVIF cameras rn, type da address by hand pls",
      "onvif_discovery_failed": "couldnt find ONVIF cameras, type da address by hand pls",
      "onvif_already_in_home_assistant": "this ONVIF camera is already in Home Assistant. use its HA entities instead",
      "onvif_endpoint_already_managed": "RUBISE already looks after this ONVIF camera",
      "onvif_ptz_unsupported": "this camera profile cant do safe nonstop PTZ moves",
      "onvif_ptz_busy": "its already moving (PTZ)",
      "onvif_ptz_failed": "da PTZ move failed. noticing stuff still works",
      "onvif_ptz_stop_failed": "PTZ stop failed! look where da camera points. its own timeout should stop it"
    },
    "destination": {
      "ignore": "ignore",
      "diagnostics": "just diagnostics",
      "alarm_sensor": "alarm sensor",
      "alert_only": "just tell me"
    },
    "type": {
      "motion": "wiggles",
      "person": "person",
      "occupancy": "someones in here owo",
      "vehicle": "car n stuff",
      "pet": "pet, aww",
      "package": "package yay",
      "sound": "noises",
      "crying": "baby crying aww",
      "glass_break": "glass break",
      "doorbell": "ding dong",
      "line_crossing": "crossed a line",
      "intrusion": "someone broke in",
      "tamper": "tamper, rude!",
      "scene_change": "da view changed",
      "health_problem": "camera has a problem",
      "custom": "ur way"
    }
  },
  "mqttReliability": {
    "retainedPolicy": "what to do w old saved broker readings",
    "ignore": "ignore saved ones",
    "state_only": "just show da saved state",
    "trigger": "let saved ones start actions",
    "queueDepth": "msgs waiting in line",
    "overflow": "msgs i dropped",
    "duplicates": "commands i got twice",
    "expired": "commands that were too late",
    "cleanup": "topics to tidy up",
    "retainedState": "state da broker saved"
  },
  "meta": {
    "id": "x-uwu",
    "label": "Uwu Speak",
    "nativeLabel": "Uwu Speak",
    "category": "fun",
    "description": "super cute n silly texting: haii, pls, smol, lil, hihi, owo, uwu :3",
    "styleGuide": "everything is smol n cute, like texting ur bestie hihi. Help stays in normal English, n alarm, SOS n duress msgs always say clearly whats going on",
    "examples": [
      {
        "source": "System ready",
        "output": "ready uwu"
      },
      {
        "source": "Alarm triggered",
        "output": "nuuu alarm triggered!!"
      },
      {
        "source": "Save settings",
        "output": "save it pls"
      },
      {
        "source": "View alarm history",
        "output": "peek at da old alarm stories"
      }
    ]
  },
  "credentialManager": {
    "title": "keys n secrets",
    "errors": {
      "enrollmentFailed": "couldnt finish adding da lil key T_T",
      "enrollmentStatusFailed": "couldnt check how adding da lil key is going",
      "activityLoadFailed": "couldnt load what ur lil keys did",
      "activityCleanupFailed": "couldnt clean up da lil key activity",
      "policyTestFailed": "da policy test didnt finish T_T",
      "readerPolicySaveFailed": "couldnt save da reader policy",
      "defaultsSaveFailed": "couldnt save da usual lil key settings",
      "bindingSaveFailed": "couldnt save da reader binding",
      "bindingRemoveFailed": "couldnt take da reader binding off",
      "haDiscoveryFailed": "couldnt finish looking for Home Assistant readers",
      "esphomeDiscoveryFailed": "couldnt finish looking for ESPHome readers",
      "haReaderAddFailed": "couldnt add da Home Assistant reader T_T",
      "readerRestoreFailed": "couldnt bring da reader back",
      "readerLifecycleFailed": "couldnt change da reader, it stayed da same",
      "fingerprintPreviewFailed": "couldnt load da fingerprint protection preview",
      "fingerprintOperationFailed": "da fingerprint protection thingy didnt finish T_T",
      "alarm_not_disarmed": "disarm da alarm before u start a test pls",
      "test_busy": "another test or enrollment is busy. try again when its done"
    },
    "tabs": {
      "credentials": "lil keys",
      "readers": "boop readers",
      "help": "help :3"
    },
    "actions": {
      "enroll": "add a lil key",
      "activity": "wiggly",
      "test": "test it",
      "add": "new lil key",
      "configureSource": "set up or yeet da source",
      "removeSource": "yeet da source",
      "forgetReader": "forget da old reader",
      "configureBehavior": "set how da reader acts",
      "addOverride": "add an override",
      "removeOverride": "yeet da override",
      "close": "bye bye",
      "previous": "back",
      "next": "next :3",
      "applyFilters": "use da filters",
      "runSafeTest": "try it, its safe",
      "cleanupNow": "clean up now",
      "deleteFiltered": "delete da filtered ones",
      "clearAll": "poof everything",
      "enableReader": "turn da reader on",
      "disableReader": "let da reader nap",
      "restoreReader": "bring da reader back",
      "configureDefault": "set da usual",
      "addTag": "add a tag or fingerprint"
    },
    "labels": {
      "active": "awake n happy",
      "signed_out": "signed out, bye bye",
      "disabled": "napping",
      "removed": "removed",
      "orphaned": "orphaned, so lonely",
      "replaced": "replaced",
      "unavailable": "not here rn T_T",
      "securityCapability": "how strong is da security",
      "additionalVerification": "extra check",
      "credential": "lil key",
      "reader": "reader",
      "event": "what happened",
      "result": "how it went",
      "allUsers": "all besties",
      "allCredentials": "all lil keys",
      "allReaders": "all readers",
      "chooseCredential": "pick a lil key",
      "chooseReader": "pick a reader",
      "unknownUser": "idk who this is owo",
      "unknownReader": "idk this reader 0.o",
      "review": "take a peek",
      "user": "bestie",
      "label": "label"
    },
    "behavior": {
      "inheritReader": "same as da reader",
      "identifyOnly": "just see who it is",
      "authorizeNextAction": "authentication",
      "directAction": "do it right away",
      "credentialOnly": "just da lil key",
      "credentialThenPin": "lil key, then PIN",
      "singleAction": "just one thing",
      "stateAware": "arm / disarm, whichever makes sense"
    },
    "policy": {
      "inheritHelp": "use da next policy thats set up",
      "identifyHelp": "write down who scanned, but dont let them in or touch da alarm",
      "authenticateHelp": "gives a short, one time ok for da next alarm action u pick by hand",
      "directHelp": "does da alarm action right away once all da access n reader checks r good"
    },
    "companion": {
      "title": "personal companion gadgets",
      "description": "say which trusted Companion App belongs to which RUBISE bestie n how protected alarm actions get a yes. this page is da boss of that",
      "empty": "no Companion App notif targets yet. find one in cute gadgets first pls",
      "configure": "set up security",
      "check": "check if its ready",
      "saved": "companion gadget security saved yay",
      "ready": "secure gadget approval is ready!",
      "notReady": "secure gadget approval isnt ready: {{reason}}",
      "reason": "is it ready: {{reason}}",
      "unassigned": "no home yet",
      "assignedUser": "whose is it (RUBISE bestie)",
      "chooseUser": "pick a bestie",
      "usageProfile": "what its used for",
      "secureApproval": "secure gadget approval",
      "secureApprovalHelp": "let this personal gadget ok a notif action after u unlock it. it works one time, only for a bit, n only for this gadget, user, action n incident",
      "defaultPolicy": "usual rule for protected actions",
      "pinFallback": "let em use da RUBISE PIN if that fails",
      "pinFallbackHelp": "use da normal PIN action when secure approval isnt safe to offer. if smth doesnt match or gets replayed after u tap, it never falls back",
      "actionOverrides": "special rules per action",
      "securityWarning": "only pick a gadget that really belongs to this bestie! shared alarm tablets n notif only gadgets cant approve protected actions",
      "sosUnchanged": "SOS acknowledge n clear keep their own RUBISE PIN n trusted gadget rules. this doesnt give anyone more SOS power",
      "unassign": "take da gadget off them",
      "dialogTitle": "secure actions — {{name}}",
      "userSummary": "{{count}} companion gadget(s) of their own",
      "profiles": {
        "personal": "just mine",
        "shared_alarm_interface": "alarm panel",
        "notification_only": "just notifs"
      },
      "profileHelp": {
        "personal": "a gadget that belongs to one user. can do secure approval :3",
        "shared_alarm_interface": "an alarm control everyone shares. it can get notifs but cant pretend to be one user for secure approval",
        "notification_only": "just gets notifs, cant ok protected stuff"
      },
      "status": {
        "ready": "ready uwu",
        "notReady": "not ready yet"
      },
      "capabilities": {
        "supported": "works yay",
        "unsupported": "doesnt work w this",
        "unknown": "idk if it can do that"
      },
      "policies": {
        "inherit": "same as da global rule",
        "rubise_pin": "RUBISE PIN pls",
        "secure_device": "secure gadget approval",
        "secure_device_with_pin_fallback": "secure gadget, or PIN if that fails"
      },
      "actions": {
        "disarm": "disarm pls",
        "arm_home": "arm home :3",
        "arm_away": "arm away, byee",
        "arm_night": "arm night, zzz",
        "arm_vacation": "arm vacation, yay",
        "arm_custom_bypass": "arm custom bypass"
      }
    },
    "scope": {
      "linkedHelp": "only controls linked to this reader can use da ok. a managed reader links to RUBISE's own alarm controls, a managed alarm panel links to itself. for other unlinked readers pick ur own controls",
      "selectedHelp": "only da RUBISE or Home Assistant controls u checked can use da ok",
      "anyHelp": "any RUBISE or Home Assistant alarm control u use by hand can take it. background automations n admin stuff still cant",
      "manualCompatibility": "big brain: old or outside control IDs"
    },
    "defaults": {
      "title": "usual lil key settings",
      "help": "pick what each key normally does on every reader that fits. a rule for one key on one reader still wins"
    },
    "discovery": {
      "title": "find readers",
      "help": "finds Home Assistant gadgets that send tag_scanned events n managed ESPHome readers. new readers start disabled n only identify. a Home Assistant reader can also be learned safely when its first scan comes in",
      "scan": "look for likely readers",
      "scanning": "looking for readers...",
      "showAll": "show all HA gadgets",
      "unknownIntegration": "idk this integration",
      "notAdded": "not added",
      "added": "added yay",
      "add": "add it napping",
      "manual": "big brain: add by Home Assistant device ID",
      "deviceId": "Home Assistant device ID",
      "working": "working on it...",
      "actionFailed": "couldnt do that to da reader T_T",
      "noEsphomeReaders": "no free or unlinked ESPHome readers around",
      "actions": {
        "add_to_reader_bindings": "put in reader bindings",
        "open": "open da reader",
        "enable": "turn da reader on",
        "restore": "bring da reader back",
        "forget_and_add": "stop hiding it n add it",
        "retire_and_add": "retire da old binding n add",
        "diagnose": "see whats wrong w da reader"
      },
      "states": {
        "not_registered": "not registered",
        "active_current": "binding is current",
        "disabled_current": "current binding is napping",
        "excluded_current": "current binding is left out",
        "suppressed": "hiding from new searches",
        "stale_incarnation": "old version of da reader",
        "offline": "reader is offline T_T"
      }
    },
    "readers": {
      "safeFallback": "safe system fallback",
      "safeFallbackHelp": "only used when no key + reader rule n no reader default picks smth",
      "overrides": "special rules for lil keys n readers",
      "overridesHelp": "only for when one key should act different on one reader. these rules beat da key default. leftover ones still show but cant let anyone do anything",
      "pairHelp": "this exception is only for da key n reader up there. remove it to go back to da key default",
      "inactiveGroup": "missing, removed n orphaned",
      "retiredHelp": "we keep this reader for da records n to show leftover rules. it cant identify, ok, enroll or do anything",
      "exactBindingRequired": "pick a current reader binding w a verified reader identity b4 u start adding fingerprints",
      "physicalManagedByEsphome": "ESPHome babies looks after da physical reader",
      "physicalManagedByEsphomeHelp": "firmware, module security, recovery, swaps n hardware checks live in ESPHome babies. keys n secrets only does da links n enrolling",
      "openEsphomeManager": "see ESPHome babies",
      "availableUnlinked": "free / unlinked ESPHome readers",
      "availableUnlinkedHelp": "peek at managed ESPHome readers that arent linked rn, need fixing, or r offline",
      "chooseExactBinding": "pick da exact reader binding",
      "templatePolicy": "fingerprints already in there",
      "templatePolicyErase": "erase them all n start fresh",
      "templatePolicyAdopt": "keep n adopt da old ones (live match)",
      "templatePolicyFresh": "put it in da next empty slot",
      "templateInventory": "inside da module: {{occupied}} of {{capacity}} slots full",
      "templatePolicyHelp": "only adopt a live match after u see da matched slot, slot numbers never say who owns it. careful!! erase deletes every template on da module, even fingerprints ur users already have",
      "templatePolicyAdoptMatched": "matched slot {{slot}}! now pick da bestie n a label. da slot number alone doesnt say whose it is",
      "templatePolicyAdoptConfirm": "adopt da matched one",
      "chooseAdoptUser": "pick whose fingerprint this is",
      "labels": {
        "desiredMethod": "method u want",
        "expectedFirmware": "firmware i want to see",
        "observedFirmware": "firmware i see",
        "growStatus": "Grow module"
      },
      "readiness": {
        "ready": "ready for fingerprints!",
        "notReady": "not ready for fingerprints"
      },
      "sources": {
        "esphome": "ESPHome readers",
        "mqtt": "MQTT readers",
        "homeAssistant": "Home Assistant tags",
        "companion": "Home Assistant / companion readers",
        "rfBridge": "RF Bridge readers",
        "external": "outside readers"
      },
      "policySummary": "acts like: {{behavior}} · check: {{verification}} · most it can do: {{capability}}"
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "this firmware has a protected reflash. open da linked ESPHome Builder definition, do da flash stage it says, n come back once da reader reconnects",
      "title": "fingerprint module protection",
      "failure": "protection check failed: {{reason}}",
      "working": "working on it...",
      "refreshingStatus": "checking da firmware again...",
      "statusReady": "fingerprint reader firmware n Grow module r ready for u yay",
      "credentialsRestored": "checked da module authorization n put it back. refresh da ready check b4 adding fingerprints",
      "freshEnrollmentRequired": "u gotta add every fingerprint again on da new module! i dont trust da old slot numbers",
      "appearsFactoryDefault": "looks factory default",
      "inventoryCount": "fingerprints i checked: {{count}}",
      "setupWarnings": "Grow hardware cant prove its really new. RUBISE will permanently change this modules password n address, n da new ones will only exist in da encrypted local vault! stock or factory default setups cant use it while protection is on. turn protection off while da module is online b4 u move it to another controller. if u lose both da vault n da module credentials u might need vendor recovery or a new module. setup doesnt add or erase fingerprints",
      "setupAcknowledgement": "i get it, da module is locked to this RUBISE til protection is turned off online",
      "freshEnrollmentAcknowledgement": "i get it, old fingerprints get paused n every single one has to be added again",
      "credentialsAcknowledgement": "only save these after da live check n inventory check work",
      "detection": {
        "factory_empty": "looks factory default n empty. ready for protected setup yay",
        "factory_with_templates": "factory credentials work, but there r fingerprints inside. setup is blocked til u review replacing or adopting",
        "known_protected": "da authorization in da vault works on this module",
        "known_recoverable": "saved authorization for this same module binding works! recovery keeps its fingerprints, slots, generation n lil keys",
        "credentials_required": "da module talks to me, but none of da authorizations RUBISE knows work on it",
        "unreachable": "da module didnt answer my read only pokes T_T",
        "unsupported": "this firmware cant do protected module setup, sowwy",
        "ambiguous": "da module gave mixed up answers 0.o look at diagnostics b4 u change security"
      },
      "credentialResults": {
        "restore_known_binding": "these match da trusted module binding for this reader",
        "setup_empty": "these open an empty module. RUBISE will swap them for new protected ones",
        "inventory_review_required": "these work, but da inventory cant take over this binding. use da replace or adopt review"
      },
      "credentials": {
        "password": "module password rn",
        "passwordHelp": "exactly eight hex digits. we check it once n never send it back to da browser",
        "address": "module address rn",
        "addressHelp": "exactly eight hex digits. da normal factory address is FFFFFFFF"
      },
      "states": {
        "unknown": "idk if fingerprints r ready yet. refresh or check da reader in ESPHome babies",
        "offline": "da fingerprint reader is offline T_T",
        "ha_actions_disabled": "Home Assistant is blocking actions from this ESPHome gadget. go to Settings > Devices & services > ESPHome, open its configuration n turn on ‘Allow the device to perform Home Assistant actions’",
        "ha_actions_unknown": "RUBISE couldnt check da Home Assistant action permission for this ESPHome gadget. make sure its ESPHome integration entry still owns it, is loaded n allows Home Assistant actions",
        "esphome_entry_unavailable": "da readers ESPHome integration entry isnt loaded. reload it n check da node comes back",
        "action_registration_pending": "da reader is online but its Home Assistant actions r still registering. wait a lil, then refresh da firmware status",
        "firmware_update_required": "this firmware cant tell me its fingerprint status when i ask. reflash it w a new RUBISE definition pls",
        "firmware_response_timeout": "RUBISE asked for a fresh firmware manifest but da reader took too long. check da HA action permission, da connection n da generated status action",
        "component_failed": "da fingerprint module didnt answer over UART. connect ESP32 TX to module RX n ESP32 RX to module TX, w a common ground n 57,600 baud. UART signals use 3.3 V logic, but thats not always da module supply voltage: connect module V+ to da voltage in its datasheet (usually 5 V for optical 300-slot Grow modules). do not connect TX to TX!",
        "revision_stale": "da reader setup changed after this opened. look at da status again n start over pls",
        "preview_required": "this confirm expired or doesnt match da reader anymore. start again from da reader card pls",
        "service_rejected": "Home Assistant said no to da fingerprint action payload. reload RUBISE n try recover again. if it keeps happening, reflash da reader YAML",
        "firmware_manifest_unavailable": "da reader hasnt shared a firmware manifest i can use",
        "firmware_mismatch": "da live firmware doesnt match da fingerprint security method u set",
        "native_stage2_required": "native protection stage 1 is in. flash stage 2 b4 adding or using fingerprints!",
        "native_stage2_ready": "native two flash protection stage 2 is active yay",
        "protected_verified": "this reader is tied to its own checked fingerprint module, so safe",
        "provisioning_required": "protection is on, but da module must be secured b4 fingerprints can do anything",
        "provisioning": "securing da module rn. fingerprints r still blocked",
        "disabling": "putting da module back to factory security. fingerprints stay blocked til its saved for good",
        "verification_unavailable": "couldnt finish da last module check. use recover b4 using fingerprints",
        "verification_required": "firmware is connected, but da module credential in da vault hasnt been checked since boot. use recover pls",
        "replacement_suspected": "this module didnt prove its da right one! fingerprints r in quarantine",
        "inventory_mismatch": "da slots in da module changed n i didnt expect it! check da module b4 u bring fingerprints back",
        "recovery_required": "da local protection secret is missing, or smth got interrupted n needs an administrator. Grow modules cant be reset by software w/o da right password. use da documented vendor recovery, or replace da module if nothing in da vault works",
        "unprotected": "module binding is off! another module w da same slots filled might be accepted"
      },
      "shortStates": {
        "offline": "offline T_T",
        "action_registration_pending": "actions still coming",
        "component_failed": "component failed",
        "revision_stale": "try recover again",
        "preview_required": "open recover again",
        "service_rejected": "action got rejected",
        "firmware_manifest_unavailable": "manifest is missing",
        "firmware_mismatch": "firmware doesnt match",
        "native_stage2_required": "needs stage 2",
        "native_stage2_ready": "native, protected",
        "protected_verified": "ur safe w me :3",
        "provisioning_required": "needs setup",
        "provisioning": "securing it...",
        "disabling": "turning it off...",
        "verification_unavailable": "cant check rn",
        "replacement_suspected": "maybe its been swapped",
        "inventory_mismatch": "inventory doesnt match",
        "recovery_required": "needs recovery",
        "unprotected": "not protected!"
      },
      "actions": {
        "provision": "set up da reader",
        "verify": "check it now",
        "recover": "recover",
        "refreshStatus": "refresh da firmware status",
        "replace": "swap da module",
        "disable": "turn protection off",
        "setup_new": "set up this module",
        "setup_with_templates": "set up n check fingerprints",
        "reconnect_existing": "reconnect da registered module",
        "reconnectExisting": "reconnect da old module",
        "recoverExisting": "recover da old module",
        "enterCredentials": "type da module authorization",
        "verifyCredentials": "check them",
        "restore_credentials": "put them back",
        "useFactoryProfile": "use da standard Grow factory profile",
        "manageSlots": "look after saved slots",
        "reviewSlots": "look at saved fingerprints",
        "delete_slot": "delete da slot"
      },
      "dialogTitles": {
        "provision": "secure da fingerprint module",
        "verify": "check da fingerprint module",
        "recover": "set up or fix da fingerprint reader",
        "replace": "swap da fingerprint module",
        "disable": "turn off fingerprint protection",
        "setup_new": "protect n set up da module",
        "setup_with_templates": "set up n look at saved fingerprints",
        "reconnect_existing": "reconnect da registered fingerprint module",
        "restore_credentials_input": "type da module authorization",
        "restore_credentials": "put da checked module credentials back",
        "slots": "saved fingerprint slots",
        "delete_slot": "delete da saved fingerprint slot"
      },
      "previews": {
        "provision": "RUBISE keeps da fingerprints already in there, sets a private module password n address, checks da slots n ties da lil keys to this module",
        "verify": "RUBISE checks its da right module, then compares its size, security level n all da slots w da protected record",
        "recover": "RUBISE first tries da current secret, saved half done pairs n local recovery entries that arent in quarantine. that part only reads! module NVM only changes after one works. fingerprints stay blocked til da last check passes",
        "replace": "RUBISE makes a new module binding generation. all da old fingerprints get paused n u gotta add them again!",
        "disable": "RUBISE checks da module, puts its password n address back to factory defaults, then allows old slot only matching. this makes swap protection weaker!",
        "setup_new": "this empty module opened w a known factory profile. say yes b4 RUBISE makes a new binding generation n installs random protection credentials",
        "setup_with_templates": "first time i see this module! it opened w a known factory profile n has saved fingerprints. RUBISE will protect it w/o erasing them, then show them to u",
        "reconnect_existing": "da factory module has exactly da same slots as this registered reader. RUBISE will put da old protection back n keep its binding, generation n lil keys",
        "restore_credentials_input": "type a password n address u know works. RUBISE only reads n checks da inventory b4 it offers to save anything",
        "restore_credentials": "what u typed works since da last boot! check da hidden result b4 i put da encrypted vault entry back or protect an empty module",
        "slots": "RUBISE opens da protected module n reads all its slots. nothing changes, promise",
        "delete_slot": "look at this loose fingerprint b4 u delete it. da ones tied to someone have to be removed in keys n secrets"
      },
      "slots": {
        "summary": "{{occupied}} of {{capacity}} slots full",
        "empty": "{{count}} empty slots",
        "bindingSummary": "{{bound}} tied · {{unbound}} loose",
        "slot": "slot {{slot}}",
        "bound": "belongs to {{name}}. remove it in keys n secrets",
        "unbound": "loose fingerprint, nobodys",
        "delete": "yeet",
        "deleteWarning": "delete da fingerprint in physical slot {{slot}}? u cant undo it!",
        "none": "no fingerprints in da module yet",
        "deleted": "deleted da slot n updated da checked inventory",
        "identifyAssign": "find out whose n assign it"
      },
      "reconciliation": {
        "ready": "i checked da module all by myself hihi",
        "recovered": "module protection got interrupted but i fixed it myself yay",
        "factory_reconnect_required": "da registered module is back on factory authorization n needs u to confirm da reconnect",
        "factory_empty": "this module looks factory default n is ready to set up",
        "factory_with_templates": "this module looks factory default but has saved fingerprints u need to look at",
        "inventory_mismatch": "da saved fingerprints dont match this registered module!",
        "credentials_required": "da module talks to me but no authorization i know works",
        "unreachable": "da module didnt answer my authorization checks T_T",
        "ambiguous": "da module answered but i cant safely tell how it is",
        "known_protected": "da registered RUBISE authorization works yay",
        "known_recoverable": "a saved recovery credential works! confirm da recovery b4 u use this reader",
        "unsupported": "this firmware cant do that check, sowwy",
        "disable_completed": "turning off protection got interrupted, but i finished it myself"
      },
      "uiStates": {
        "checking": "checking da module...",
        "reconnecting": "reconnecting by myself...",
        "ready": "ready uwu",
        "reconnectRequired": "need u to confirm da reconnect",
        "reviewTemplates": "look at saved fingerprints",
        "replacementRequired": "need u to look at da swap"
      }
    },
    "test": {
      "title": "test ur tags n fingerprints",
      "help": "this just checks if we know da key n what it would do. it never enrolls a key or touches da alarm",
      "ready": "ready uwu",
      "needsAttention": "needs a hug",
      "testing": "testing...",
      "scanHelp": "boop a tag or finger to see if we know it. while testing, boops at dis reader only show a result here. they dont touch da alarm. da other readers work like always",
      "start": "start da test",
      "stop": "stop da test",
      "waiting": "waiting for a lil boop. time left: {{time}}",
      "ended": "da test is all done",
      "endedArmed": "da test ended cuz da alarm isnt disarmed anymore. scans work like normal again",
      "withoutScan": "check without a boop",
      "recognized": "i know this one!",
      "notRecognized": "idk this one 0.o",
      "refused": "i know them, but nope",
      "outcome": "on a normal day: {{result}}",
      "failed": "da scan test didnt start or update T_T",
      "reasons": {
        "credentialDisabled": "this lil key is napping",
        "userDisabled": "this persons account is napping",
        "access": "this persons access isnt ok right now",
        "credentialKind": "dis reader doesnt take this kind of lil key",
        "role": "this persons role isnt allowed at dis reader",
        "credentialReader": "this lil key isnt allowed at dis reader",
        "reader": "dis reader is napping or not trusted enough",
        "action": "this action isnt allowed or isnt set up",
        "tagContent": "da tags insides changed or cant be checked",
        "fingerprintModule": "da fingerprint module couldnt check this boop",
        "tagReader": "this tag isnt set up for dis reader",
        "tagLimits": "da tag cant be used rn. check its days, times n last day in lil routines pls"
      }
    },
    "add": {
      "help": "make da key here first. it naps til u enroll or link it on a reader",
      "failed": "couldnt make da lil key T_T"
    },
    "activity": {
      "title": "what ur lil keys did",
      "loading": "loading...",
      "records": "{{count}} records · page {{page}} of {{pages}}",
      "cleanupHelp": "cleaning up needs an admin PIN n da config lock ok. delete filtered needs at least one filter on",
      "entry": "what ur lil keys did",
      "actions": {
        "credential_authenticated": "lil key accepted yay",
        "credential_denied": "lil key denied, nuh uh",
        "credential_identity_denied": "lil key denied, nuh uh",
        "credential_identity_seen": "i know this lil key!",
        "credential_identity_missing": "idk this lil key 0.o",
        "credential_identity_unknown_reader": "scan from a reader idk",
        "credential_identity_created": "new lil key made",
        "credential_identity_deleted": "lil key deleted",
        "credential_alias_added": "alias added",
        "credential_alias_deleted": "alias deleted",
        "credential_alias_revoked": "alias revoked",
        "credential_removed": "lil key removed",
        "credential_authorization_defaults_changed": "da usual authorization changed",
        "credential_enrollment_started": "started adding a lil key",
        "credential_enrollment_scan_captured": "got da scan",
        "credential_enrollment_verified": "checked da new lil key",
        "credential_enrollment_completed": "new lil key is all done yay",
        "credential_enrollment_cancelled": "stopped adding da lil key",
        "credential_enrollment_failed": "adding da lil key failed T_T",
        "credential_enrollment_confirmation_failed": "confirming da new lil key failed",
        "credential_enrollment_duplicate": "that lil key is already here silly",
        "credential_enrollment_mismatch": "da scans didnt match",
        "credential_enrollment_wrong_device": "scanned on da wrong reader, oopsie",
        "credential_enrollment_inventory_rejected": "reader inventory got rejected",
        "credential_enrollment_event_ignored": "ignored an enrollment event",
        "credential_enrollment_changed": "enrollment changed",
        "credential_enrollment_update": "enrollment updated",
        "credential_session_started": "authorization started",
        "credential_session_consumed": "authorization used",
        "credential_session_denied": "authorization denied",
        "credential_session_expired": "authorization ran out",
        "credential_session_invalidated": "authorization cancelled",
        "credential_session_absent": "no authorization active rn",
        "credential_issuance_prepared": "getting a lil key ready to hand out",
        "credential_issuance_cancelled": "not handing out da lil key anymore",
        "credential_issued": "handed out a lil key",
        "fingerprint_backend_mapping_removed": "fingerprint mapping removed",
        "fingerprint_delete_requested": "asked to delete a fingerprint",
        "credential_scan_test_started": "scan test started",
        "credential_scan_test_ended": "scan test all done",
        "tag_run": "tag used"
      },
      "results": {
        "success": "yay it worked",
        "failure": "failed T_T",
        "denied": "denied, nuh uh",
        "accepted": "accepted",
        "failed": "failed T_T",
        "info": "psst",
        "pending": "waiting owo",
        "cancelled": "cancelled"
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
      "untrusted": "dont trust it",
      "identity_only": "just see who it is",
      "authentication": "authentication",
      "direct_action": "do it right away"
    },
    "actionTags": {
      "title": "tags that run actions",
      "count_one": "{{count}} tag",
      "count": "{{count}} tags",
      "edit": "edit in lil routines",
      "purpose": "whats it for?",
      "person": "show who someone is",
      "personHelp": "a tag, card or lil finger that arms n disarms as that person",
      "actions": "run actions",
      "actionsHelp": "a sticker or code that turns off da lights, arms night n more. u set it up in lil routines",
      "homeAssistantTitle": "Home Assistant tags",
      "homeAssistantHelp": "RUBISE has no settings for these. Home Assistant might already use them in an automation",
      "giveActions": "give it actions",
      "makePersonal": "make it personal",
      "open": "show this tag",
      "loadFailed": "couldnt load Home Assistant's tags, sowwy",
      "labelFailed": "couldnt open da label, sowwy"
    }
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "nuuu the RUBISE Home Alarm panel didnt load T_T"
    },
    "tabs": {
      "overview": "home sweet home",
      "users": "besties",
      "modes": "alarm moods",
      "zones": "comfy zones",
      "sensors": "lil sensors",
      "mqttManager": "MQTT magic",
      "rfBridge": "RF Bridge pals",
      "devices": "cute gadgets",
      "recipes": "lil routines",
      "esphomeManager": "ESPHome babies",
      "notifications": "lil notifs",
      "sensorAlerts": "sensor boops",
      "sos": "SOS / Duress help",
      "system": "brainy stuff",
      "help": {
        "overview": "how ur alarm is doing rn :3",
        "users": "PINs, roles n keys for ur besties",
        "modes": "what each alarm mood does",
        "zones": "sensor groups n areas",
        "sensors": "all ur lil alarm sensors",
        "sensorAlerts": "alert rules for each sensor",
        "sos": "silent duress, panic sources n emergency incidents",
        "notifications": "gadgets, groups n rules for ur lil notifs",
        "recipes": "stuff that happens with da alarm or on a schedule",
        "devices": "find ur Home Assistant stuff",
        "mqttManager": "MQTT bridge n discovery",
        "rfBridge": "pair n check ur built in RF sensors",
        "esphomeManager": "ESPHome gadgets n da YAML builder",
        "system": "settings for everything",
        "alarmCard": "make da dashboard alarm card urs, plus a setup helper"
      },
      "alarmCard": "alarm card :3"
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
      "info": "psst",
      "warning": "uh ohh",
      "critical": "critical!! >_<",
      "emergency": "EMERGENCY!!"
    },
    "common": {
      "actions": "do thingies",
      "add": "add one hihi",
      "adding": "adding it hehe...",
      "advancedMode": "big brain mode",
      "alarm": "alarmy",
      "all": "all of em",
      "apply": "yes pls",
      "available": "here :3",
      "bindings": "lil link(s)",
      "cancel": "nvm hehe",
      "close": "bye bye",
      "help": "help :3",
      "change": "change it",
      "clear": "poof",
      "confirm": "yis do it!",
      "conflict": "uh ohh smth else changed ur settings! refresh n peek b4 saving pls",
      "continue": "onwards hihi",
      "copy": "copy it",
      "copied": "copied hihi",
      "delete": "yeet",
      "deleteConfirm": "yeet {{name}}?? fr fr?",
      "disable": "nap time",
      "diagnostics": "nerdy bits owo",
      "disabled": "napping",
      "duplicate": "make a twin hehe",
      "edit": "fix it up",
      "enable": "wakey wakey",
      "enabled": "awake :3",
      "error": "oopsie",
      "export": "send it out",
      "import": "bring it in",
      "inactive": "zzz",
      "active": "awake n happy",
      "id": "ID",
      "language": "how i talk",
      "loading": "loading, one sec uwu",
      "managed": "taken care of",
      "no": "nuu",
      "never": "neverr",
      "none": "nothin",
      "refresh": "freshen up",
      "print": "print it",
      "reload": "again again",
      "remove": "bye bye forever",
      "replace": "swapsies",
      "retry": "try again pls",
      "reset": "start over",
      "resetStats": "reset da stats",
      "save": "save it pls",
      "saved": "saved yayyy",
      "saving": "saving, dont move...",
      "search": "find smth",
      "settings": "lil settings",
      "showAll": "gimme all ({{count}})",
      "showLess": "tuck it away",
      "unavailable": "not here rn T_T",
      "unknown": "idk owo",
      "unsaved": "not saved yet >_<",
      "validate": "check it pls",
      "yes": "yis!",
      "states": {
        "disarmed": "disarmed, so chill",
        "armed_home": "armed home, comfy",
        "armed_away": "armed away, byee",
        "armed_night": "armed night, zzz",
        "armed_vacation": "armed vacation, yay",
        "armed_custom_bypass": "armed custom bypass",
        "arming_home": "arming home, tee hee",
        "arming_away": "arming away, hurry!",
        "arming": "arming, hold on...",
        "pending": "waiting owo",
        "triggered": "TRIGGERED!! >_<",
        "sos_triggered": "SOS / Duress triggered!!",
        "sos_cleared": "SOS / Duress cleared, phew"
      },
      "enabledLabel": "awake",
      "disabledLabel": "napping",
      "typeToConfirm": "type da phrase so ik ur super sure",
      "ok": "okie",
      "hide": "hide"
    },
    "settingsSave": {
      "saved": "saved yayyy",
      "unsaved": "{{count}} smol unsaved change(s)",
      "saving": "saving, dont move...",
      "discard": "toss it bye",
      "retry": "try again pls",
      "failed": "didnt save T_T",
      "failedWithReason": "didnt save T_T bc {{reason}}",
      "configLockRequired": "unlock me first pls",
      "conflict": "uh ohh smth else changed ur settings! refresh n peek b4 saving pls",
      "partialFailure": "some lil settings didnt save, soo sorry T_T",
      "reloaded": "saved n all fresh, yayyy",
      "noPendingChanges": "nothin to save hehe",
      "discardConfirm": "toss {{count}} poor lil unsaved change(s)??",
      "leaveConfirm": "waitt some stuff might not be saved yet! leave me anyway?? T_T"
    },
    "activityCoalescing": {
      "system": {
        "title": "activity n history",
        "description": "squish lots of PIR or motion bursts into one lil session in home sweet home, old stories n da Smart Alarm Card. raw RF Bridge diagnostics n how da alarm triggers stay da same",
        "enabled": {
          "label": "squish motion that repeats",
          "description": "if its on, a sensor that keeps moving shows as one lil session n not a million rows"
        },
        "viewMode": {
          "label": "how to show activity",
          "description": "grouped is nice n easy to read. da activity API still has raw w view=raw"
        }
      },
      "viewModes": {
        "grouped": "squished",
        "raw": "raw events"
      },
      "defaults": {
        "title": "usual squish rules",
        "description": "every activity type on \"usual\" uses these times"
      },
      "overrides": {
        "title": "rules per sensor type",
        "description": "pick what gets squished. only open a row if that type needs its own times",
        "effectiveTiming": "{{gap}}s gap · {{max}}s max"
      },
      "status": {
        "enabled": "awake",
        "disabled": "napping",
        "default": "usual",
        "custom": "ur own times"
      },
      "override": {
        "edit": "fix it up",
        "close": "bye bye",
        "done": "all done",
        "reset": "back to da usual",
        "policy": "policy",
        "defaultDescription": "this one uses da usual: {{gap}}s til a new session n {{max}}s at most",
        "disabledDescription": "this one stays exact, no squishing",
        "modes": {
          "default": "use da usual",
          "custom": "ur way",
          "disabled": "napping"
        }
      },
      "types": {
        "pir": "PIR motion",
        "motion": "wiggles",
        "door": "door",
        "contact": "contact",
        "window": "window",
        "generic": "generic stuff"
      },
      "typeHelp": {
        "pir": "on by default for da usual PIR bursts",
        "motion": "on by default for motion stuff",
        "door": "off by default so open/close history stays exact",
        "contact": "off by default so contact changes stay exact",
        "window": "off by default so window open/close history stays exact",
        "generic": "off by default for unknown or mixed stuff"
      },
      "fields": {
        "gapSeconds": "new session after",
        "gapSecondsHelp": "if da same sensor talks again after this many secs, show it as a new activity row",
        "maxSessionSeconds": "longest session",
        "maxSessionSecondsHelp": "da longest one squished session can be b4 later events start a new one"
      },
      "sensor": {
        "title": "squish activity",
        "description": "only for this sensor. da alarm still triggers on da first event right away",
        "modes": {
          "default": "same as system",
          "enabled": "always squish this one",
          "disabled": "never squish this one"
        }
      },
      "card": {
        "repeatCount": "{{count}} events",
        "repeatCount_one": "{{count}} event"
      },
      "history": {
        "session": "activity session",
        "sessionSummary": "{{count}} raw event(s) in {{seconds}}s",
        "started": "started",
        "ended": "ended"
      }
    },
    "errors": {
      "unexpected": "uh ohh smth super weird happened 0.o",
      "loadConfig": "couldnt find ur config T_T",
      "panelSectionFailed": "this lil part didnt load, sowwy",
      "sectionFailedToLoad": "this lil part didnt load, sowwy",
      "sectionFailedToRender": "this lil part came out all wonky",
      "configReloadFailed": "config reload went splat",
      "retry": "try again pls",
      "reloadPanel": "wake da panel again",
      "resumeRecovered": "haii im back!! ur browser took a lil nap hihi",
      "activeTabUnavailable": "this lil section ran away",
      "saveFailed": "didnt save T_T",
      "adminPinRequired": "i need da admin PIN for this one pls",
      "reloadFailed": "reload went splat T_T",
      "actionFailed": "nuu that didnt work",
      "adminPinTitle": "boop in da admin PIN pls",
      "admin_pin_required": "i need da admin PIN for this one pls",
      "transitionRecovered": {
        "title": "alarm got unstuck, phew",
        "message": "da last arming got sleepy n didnt finish, so ur alarm is back to disarmed"
      },
      "adminPinNotEntered": "not saved! this change needs an admin PIN",
      "adminPinWrong": "not saved! that admin PIN is wrong",
      "door_side_unknown": "RUBISE didnt hear da door clearly. open or close it once, then answer again pls",
      "integrated_rf_bridge_disabled": "RF Bridge is off. turn it on in RF Bridge settings pls",
      "notifications_disabled": "lil notifs r turned off. turn them on in lil notifs pls",
      "notification_device_disabled": "this device doesnt get RUBISE alerts yet. enable it first pls",
      "no_enabled_notification_targets": "no device is enabled for lil notifs yet",
      "pin_already_in_use": "dis PIN is already taken. pick another one pls",
      "invalid_pin_format": "a PIN has 4 to 10 digits"
    },
    "overview": {
      "currentState": "how things r rn",
      "armDisarm": "arm / disarm",
      "dashboards": "dashboard",
      "enterPin": "gimme ur PIN pls :3",
      "pinRequired": "PIN first pls",
      "submit": "send it",
      "cancelAction": "nvm hehe",
      "noActiveZones": "no active zones, comfy",
      "sensorsOnline": "sensors awake",
      "zonesCovered": "zones im watching",
      "recentActivity": "whats been going on",
      "hero": {
        "title": "how ur alarm feels",
        "description": "just a lil peek at everything hihi. use da Smart Alarm Card to arm n disarm",
        "ready": "ready uwu",
        "protected": "ur safe w me :3",
        "pending": "arming or waiting owo",
        "triggered": "alarm triggered!! >_<",
        "triggeredBy": "it was {{sensor}}!! triggered it",
        "exitDelay": "exit delay, shoo shoo: {{seconds}}s",
        "entryDelay": "entry delay, hurry!!: {{seconds}}s",
        "waiting": "waiting for news owo",
        "lastActivity": "last wiggle: {{sensor}} · {{time}}",
        "noActivity": "no lil sensors did anything, so sleepy"
      },
      "actions": {
        "openAlarmCard": "see da alarm card",
        "openHistory": "see old stories",
        "enableHistory": "turn on history",
        "openNotifications": "see lil notifs",
        "openSensors": "see lil sensors",
        "openSensorAlerts": "see sensor boops",
        "openSystem": "see brainy stuff",
        "openUsers": "see ur besties",
        "openRecipes": "see lil routines",
        "openRfBridge": "see RF Bridge pals",
        "openEspHome": "see ESPHome babies"
      },
      "tones": {
        "ok": "okii",
        "info": "psst",
        "warn": "needs a hug",
        "critical": "critical!! >_<",
        "neutral": "how it feels"
      },
      "health": {
        "title": "am i healthy?",
        "description": "lil cards to see how every part of RUBISE Home Alarm is feeling",
        "notifications": {
          "title": "who gets notifs",
          "ok": "i can reach everyone yay",
          "unavailable": "cant reach {{count}} target(s) T_T",
          "disabled": "notifs r napping"
        },
        "sensors": {
          "title": "how da sensors r doing",
          "ok": "no active sensors, shh",
          "active": "{{count}} active sensor(s) owo"
        },
        "system": {
          "title": "brainy setup",
          "ok": "da important stuff looks ready uwu",
          "historyOff": "history panel is napping"
        },
        "automation": {
          "title": "routines at a peek",
          "summary": "{{reactions}} reactions · {{schedules}} schedules",
          "invalid": "{{count}} wonky schedule(s)"
        },
        "rfBridge": {
          "title": "RF Bridge pals",
          "active": "awake n running",
          "enabled": "awake, waiting for smth to happen",
          "disabled": "built in RF Bridge is napping"
        },
        "esphome": {
          "title": "ESPHome babies",
          "summary": "{{count}} lil gadget(s) im looking after",
          "empty": "no gadgets to look after yet T_T"
        }
      },
      "metrics": {
        "enabled": "awake",
        "available": "here :3",
        "unavailable": "not here rn T_T",
        "total": "all together",
        "managed": "taken care of",
        "known": "ones i know",
        "alerts": "alerts",
        "alertRules": "alert rules",
        "armModes": "arm modes",
        "visibleZones": "zones u can see",
        "admins": "bosses",
        "users": "besties",
        "otherUsers": "other besties",
        "alarmActions": "alarm actions",
        "inputAdapters": "input adapters",
        "schedules": "schedules",
        "targets": "targets",
        "reactions": "reactions",
        "actionSchedules": "action schedules",
        "vacationSchedules": "vacation schedules",
        "alarmSchedules": "alarm schedules",
        "paired": "paired up",
        "warnings": "uh ohhs",
        "bursts": "bursts",
        "runtime": "runtime",
        "devices": "cute gadgets",
        "panels": "panels"
      },
      "attention": {
        "title": "pls look at these",
        "description": "stuff that needs u, n why it matters",
        "dismiss": "shoo",
        "dismissAria": "shoo {{title}}",
        "showDismissed": "show da shooed ones ({{count}})",
        "dismissedDescription": "u shooed these away hehe. theyll come back if smth changes",
        "labels": {
          "reason": "bc:",
          "impact": "why u should care:"
        },
        "notificationsDisabled": {
          "title": "ur notifs r turned off!",
          "description": "RUBISE isnt allowed to send any notifs rn",
          "reason": "da big notifs switch is off",
          "impact": "alarm, SOS n sensor alerts might still get written down, but nobody gets told T_T"
        },
        "noNotificationTargets": {
          "title": "nobody to send notifs to T_T",
          "description": "alerts have nowhere to go, so lonely",
          "reason": "theres no mobile app, notify service or custom event target yet",
          "impact": "even w notifs on, RUBISE has nowhere to send alarm or sensor alert msgs"
        },
        "notificationRuleNoRecipients": {
          "title": "\"{{rule}}\" tells nobody T_T",
          "description": "this notif is on, but none of its groups has a phone or target thats awake",
          "reason": "all da groups on this rule r empty, or their gadgets r off or dont belong to an admin",
          "impact": "when it happens RUBISE writes it down but nobody gets a notif! add a gadget to da group or pick another one pls"
        },
        "notificationUnavailable": {
          "title": "cant reach {{count}} notif target(s) T_T",
          "description": "one or more notif targets wont answer me rn",
          "reason": "{{count}} target(s) that should be awake say theyre unavailable, or say nothing",
          "impact": "important alarm or sensor notifs might not get to everyone!"
        },
        "noManagedSensors": {
          "title": "im not watching any sensors T_T",
          "description": "da alarm has no lil sensors to look at",
          "reason": "no RUBISE sensors r set up yet",
          "impact": "i cant protect ur home til u add sensors n put them in zones pls"
        },
        "activeSensors": {
          "title": "{{count}} active sensor(s) owo",
          "description": "some sensors r active while da alarm cares about it",
          "reason": "da alarm is armed, arming, pending or triggered n {{count}} sensor(s) r active",
          "impact": "open or active sensors can mess w being ready, w entry/exit delay, or w whats triggered rn"
        },
        "sensorAlertsDisabled": {
          "title": "sensor alerts r set up but napping",
          "description": "ur silent presence alerts r set up but wont go off",
          "reason": "{{count}} sensor alert rule(s) exist but da whole sensor alerts thing is off",
          "impact": "da main alarm is fine! but those notif rules wont tell u when their sensors or zones get active"
        },
        "historyDisabled": {
          "title": "history panel is napping",
          "description": "da big history panel isnt there",
          "reason": "da alarm history panel setting is off",
          "impact": "u still get lil recent stuff here, but no timelines, replay, heatmaps or exports in da sidebar"
        },
        "noAdmins": {
          "title": "no admins, whos da boss??",
          "description": "no RUBISE bestie has da admin role rn",
          "reason": "there r zero admins in da besties list",
          "impact": "some stuff only an admin can do, so managing or fixing things gets confusing w/o one"
        },
        "invalidSchedules": {
          "title": "{{count}} wonky schedule(s)",
          "description": "da scheduler couldnt add some routine schedules",
          "reason": "{{count}} schedule(s) have a bad time, day, action or safety setting",
          "impact": "those schedules wont run til u fix them pls"
        },
        "noNextRun": {
          "title": "{{count}} schedule(s) dont know when to run next",
          "description": "some schedules r on but have no plans to run again",
          "reason": "{{count}} schedule(s) r awake but have no next time",
          "impact": "maybe thats what u wanted hehe, or maybe da days, time, actions or modes need a lil fix"
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge is napping but has paired sensors",
          "description": "u have paired RF sensors, but da built in RF Bridge is off",
          "reason": "RF Bridge remembers ur paired sensors, but built in RF listening is off",
          "impact": "i still remember da RF sensors, but i cant hear them live thru da built in bridge"
        },
        "rfWarnings": {
          "title": "{{count}} RF Bridge uh ohh(s)",
          "description": "RF Bridge checks found some stuff u might wanna look at",
          "reason": "{{count}} RF Bridge warning group(s) rn",
          "impact": "some RF sensors might not be mapped, heard or able to trigger da alarm right"
        },
        "esphomeWarnings": {
          "title": "{{count}} ESPHome uh ohh(s)",
          "description": "da ESPHome babies have warnings from generated stuff or gadgets",
          "reason": "{{count}} ESPHome warning(s) rn",
          "impact": "panels n modules might still work, but check their config b4 u trust them pls"
        }
      },
      "registry": {
        "description": "how everything feels rn. da healthy optional ones stay smol",
        "openConfiguration": "peek at da config",
        "healthySystems": "happy n healthy ({{count}})",
        "details": "nerdy details ({{count}})",
        "noConfigured": "nothing set up yet",
        "loading": "checking how i feel, one sec",
        "states": {
          "healthy": "okii",
          "informational": "psst",
          "degraded": "needs a hug",
          "critical": "critical!! >_<",
          "unknown": "idk owo",
          "disabled": "napping",
          "not_configured": "not set up yet"
        },
        "categories": {
          "core_protection": "keeping u safe",
          "communications": "talking to ppl",
          "automation": "does it by itself",
          "integrity": "keeping me tidy"
        },
        "providers": {
          "alarm_runtime": "da alarm itself",
          "protection_coverage": "how much im guarding",
          "sensors": "lil sensors",
          "cameras": "cameras, say cheese",
          "credentials_access": "keys n who gets in",
          "notifications": "sending notifs",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge pals",
          "esphome": "ESPHome",
          "recipes": "routines n schedules",
          "sensor_alerts": "sensor boops",
          "storage": "how storage feels",
          "backup_recovery": "backup n recovery",
          "sos_duress": "SOS / Duress help",
          "phone_departure": "phone departure, byee",
          "capability_registry": "alarm actions",
          "configuration_sync": "config sync",
          "history_retention": "how long i remember",
          "guided_test": "guided alarm test"
        },
        "summary": {
          "access": "{{users}} besties; {{admins}} bosses",
          "sos": "SOS incident active: {{active}}",
          "phoneDeparture": "{{rules}} smart arm rules; {{profiles}} place profiles",
          "capabilities": "{{targets}} targets signed up; {{unavailable}} unavailable",
          "sync": "config revision {{revision}} is all synced yay",
          "history": "i remember {{days}} days of history",
          "guidedTest": "guided test: {{status}}",
          "alarmRuntime": "rn its {{state}}",
          "protection": "{{modes}} modes r protecting {{sensors}} lil sensors",
          "sensors": "{{enabled}} awake; {{unavailable}} unavailable",
          "cameras": "{{enabled}} camera detections helping; {{unavailable}} unavailable",
          "notifications": "i can reach {{available}} of {{eligible}} targets",
          "mqtt": "{{subscriptions}} active subscriptions",
          "rfBridge": "{{paired}} paired sensors; runtime awake: {{runtime}}",
          "esphome": "{{enabled}} gadgets awake; {{unavailable}} unavailable; {{unknown}} didnt say hi yet",
          "recipes": "{{active}} routines running; {{invalid}} wonky",
          "sensorAlerts": "{{rules}} rules; {{suspended}} on pause",
          "storage": "im watching da main storage writes",
          "backup": "{{snapshots}} recovery snapshots, just in case",
          "checkFailed": "this checkup didnt finish T_T",
          "unknown": "idk how it feels rn",
          "sosClear": "no SOS rn, phew · delivery targets: {{targets}}",
          "sosActive": "SOS incident active!! · delivery targets: {{targets}}",
          "rfBridgeRunning": "receiver is listening · paired sensors: {{paired}}",
          "rfBridgeStopped": "receiver stopped T_T · paired sensors: {{paired}}"
        },
        "metrics": {
          "needs_review": "needs a peek",
          "active_incident": "active incident",
          "delivery_targets": "who gets told",
          "profiles": "profiles",
          "targets": "targets",
          "revision": "revision",
          "retention_days": "days i remember",
          "active_session": "session rn",
          "state": "state",
          "transition": "transition",
          "enabled_modes": "modes that r on",
          "protected_sensors": "guarded sensors",
          "zones": "comfy zones",
          "enabled": "awake",
          "unavailable": "not here rn T_T",
          "active": "awake n happy",
          "users": "besties",
          "admins": "bosses",
          "reachable": "i can reach",
          "needs_attention": "needs a hug",
          "unknown": "idk owo",
          "subscriptions": "subscriptions",
          "available": "here :3",
          "paired": "paired up",
          "runtime": "runtime",
          "warnings": "uh ohhs",
          "invalid": "hmm thats not right",
          "rules": "rules",
          "suspended": "on pause",
          "write_failures": "failed writes T_T",
          "blocked": "writes blocked",
          "recovery_snapshots": "recovery snapshots",
          "history_pending": "history waiting to save",
          "oldest_unsaved_seconds": "oldest unsaved change",
          "unmerged_bytes": "history not merged yet",
          "merge_failures": "failed merges T_T",
          "cleanup_backlog": "stuff to clean up",
          "rf_pending": "RF learning waiting to save",
          "rf_unmerged_bytes": "RF learning not merged yet",
          "rf_commit_ms": "last RF save took",
          "rf_cleanup_backlog": "RF stuff to clean up",
          "pending_mutation_estimated_bytes": "size of unsaved changes",
          "pending_mutation_count": "unsaved changes",
          "capacity_warning": "almost no disk space, uh ohh",
          "capacity_available": "disk check works",
          "recovery_archive_bytes": "recovery archive size"
        },
        "issues": {
          "guidedTest": {
            "title": "da last guided test needs a peek",
            "description": "{{count}} test things failed or need an admin to look",
            "impact": "dont count on being fully protected til those test things r fixed pls!",
            "description_one": "{{count}} test thing failed or needs an admin to look"
          },
          "alarmUnavailable": {
            "title": "nuuu da alarm isnt running!!",
            "description": "da main alarm entity isnt loaded rn",
            "impact": "dont trust da alarm state or safety buttons til its back!!"
          },
          "transition": {
            "title": "da alarm changed state all weird",
            "description": "da watchdog says a transition failed or doesnt match",
            "impact": "an entry or exit delay might not finish like it should!"
          },
          "noModes": {
            "title": "no alarm modes r on!!",
            "description": "i cant arm bc every alarm mode is off T_T",
            "impact": "ur home has no working armed mode, so i cant protect it!"
          },
          "sensorsUnavailable": {
            "title": "cant reach {{count}} sensors that should be awake!",
            "description": "some guard sensors r missing or unavailable in Home Assistant",
            "impact": "if someone sneaks in there, i might not notice!!",
            "title_one": "cant reach {{count}} sensor that should be awake!"
          },
          "cameraDetection": {
            "title": "cant reach {{count}} camera detection inputs",
            "description": "a camera detection entity is missing or unavailable in Home Assistant",
            "impact": "those cameras cant tell me when they see smth new T_T"
          },
          "notificationTarget": {
            "title": "a notif target needs a hug",
            "description": "its on but unavailable rn ({{reason}})",
            "impact": "alarm or SOS msgs to this one might not arrive!"
          },
          "mqtt": {
            "title": "MQTT is on but not there T_T",
            "description": "da MQTT bridge cant use Home Assistant's MQTT integration rn",
            "impact": "ur MQTT inputs n outputs might stop updating"
          },
          "rfRuntime": {
            "title": "RF Bridge fell asleep",
            "description": "da built in RF Bridge is on but nothing is running",
            "impact": "paired RF sensors might not reach da alarm!"
          },
          "esphome": {
            "title": "{{name}} isnt answering T_T",
            "description": "RUBISE cant tell if this gadget works rn. a working one says hi at least once a minute n nothing came lately. Home Assistant might still say its fine",
            "impact": "this panel or module might not get or send alarm updates!"
          },
          "sensorAlerts": {
            "title": "sensor alert rules need u to fix them",
            "description": "{{count}} rules lost notif stuff i cant bring back by myself T_T",
            "impact": "those rules wont send alerts til u check their targets pls",
            "description_one": "{{count}} rule lost notif stuff i cant bring back by myself T_T"
          },
          "sensorAlertsSuspended": {
            "title": "sensor alert rules r on pause for now",
            "description": "{{count}} rules r waiting for notif gadgets that got removed",
            "impact": "those rules r safe, but cant send anything til a good route comes back",
            "description_one": "{{count}} rule is waiting for notif gadgets that got removed"
          },
          "storage": {
            "title": "nuuu i cant save to main storage!!",
            "description": "RUBISE failed to write storage {{count}} times in a row",
            "impact": "ur config changes might be gone after a restart! check storage health right now pls!!"
          },
          "backup": {
            "title": "backup recovery failed T_T",
            "description": "da last restore log says a recovery or rollback failed",
            "impact": "check that ur config is ok b4 restoring anything again pls!"
          },
          "sos": {
            "title": "uh ohh SOS has nobody to tell!!",
            "description": "an SOS or duress incident is active, but no notif target thats awake can get it!!",
            "impact": "emergency msgs cant go out til u fix a notif route!!"
          },
          "phoneDeparture": {
            "title": "phone departure profiles need a peek",
            "description": "{{count}} smart arm or place profile(s) need stuff thats broken",
            "impact": "arming when u leave might not work til u fix those profiles!"
          },
          "capabilities": {
            "title": "alarm action targets need a peek",
            "description": "{{count}} action target(s) thats on say theyre unavailable",
            "impact": "routines or buttons that use them might not finish"
          },
          "history": {
            "title": "how long i remember is set wrong",
            "description": "alarm history is on, but da number of days to keep isnt valid",
            "impact": "i dont know when to clean up or keep history til u fix da setting hehe"
          },
          "checkFailed": {
            "title": "a health checkup failed",
            "description": "one part couldnt tell me how it feels",
            "impact": "da other results r still good, but idk about this one"
          },
          "noProtectingSensors": {
            "title": "no sensor protects ur home",
            "description": "u hav sensors, but no enabled arm mode uses any of them",
            "impact": "arming wont notice anything til a mode watches a zone w sensors in it"
          },
          "sensorAlertsNoPhone": {
            "description": "alert rules with nobody to tell: {{count}}"
          },
          "esphomeFirmware": {
            "title": "{{name}} needs new firmware >_<",
            "description": "da firmware on this gadget is too old for this RUBISE, so nothing it sends gets here open ESPHome babies in da RUBISE panel, make da gadgets file again n flash it",
            "impact": "till then a keypad or reader cant arm or disarm, n a relay wont pass on its 433 MHz sensors"
          },
          "esphomeRfSensors": {
            "title": "433 MHz sensors might show an old state",
            "description": "no relay is known to work rn, so RUBISE cant hear ur 433 MHz sensors ({{count}}). they all keep showing their last state",
            "impact": "an open door can look closed, n these sensors cant set off da alarm!"
          }
        }
      },
      "activity": {
        "title": "what just happened",
        "description": "a smol peek at da latest sensor stuff. see da old stories for everything",
        "empty": "nothing happened yet, so peaceful",
        "unknownTime": "idk when",
        "justNow": "just now!",
        "minutesAgo": "{{count}} min ago",
        "hoursAgo": "{{count}} h ago"
      },
      "quickActions": {
        "title": "zoomies",
        "description": "zoom to da right place",
        "sensors": "lil sensors",
        "sensorAlerts": "sensor boops",
        "notifications": "lil notifs",
        "rfBridge": "RF Bridge pals",
        "esphomeManager": "ESPHome babies",
        "recipes": "lil routines",
        "alarmCard": "alarm card :3",
        "history": "old stories",
        "guidedTest": "lets do a lil guided alarm test"
      },
      "cards": {
        "companionTargets": "Companion notif targets",
        "cameras": "cameras im looking after",
        "notificationTargets": "who gets notifs",
        "sensorSummary": "how da sensors r doing",
        "systemSetup": "brainy setup",
        "automationSummary": "routines at a peek"
      },
      "status": {
        "allTargetsReachable": "i can reach everyone yay",
        "noEnabledTargets": "nobody awake to get notifs T_T",
        "noActiveSensorAlerts": "no sensor boops rn",
        "historyPanelEnabled": "history panel is awake",
        "historyPanelDisabled": "history panel is napping",
        "noAutomationRecipes": "no lil routines yet",
        "moreUnavailable": "{{count}} more unavailable",
        "armModesEnabled": "{{count}} arm modes on",
        "usersGuests": "{{users}} besties, {{guests}} guests",
        "reactionsSchedules": "{{reactions}} reactions, {{schedules}} schedules",
        "targetsCount": "{{count}} target(s)",
        "knownSensorsCount": "{{count}} sensor(s) i know",
        "sensorAlertsCount": "{{count}} sensor boop(s)",
        "actionTargetsCount": "{{count}} action target(s)",
        "armModesEnabled_one": "{{count}} arm mode on"
      }
    },
    "setupWizard": {
      "title": "lets set up ur alarm :3",
      "description": "besties, zones, modes, notif targets, RUBISE App phones, SOS, gadgets/cameras n a lil sensor map. da full tabs r one tap away",
      "loading": "loading how far u r...",
      "exit": "bye bye",
      "back": "go back",
      "next": "next :3",
      "skip": "skip for now",
      "finish": "done looking",
      "saved": "saved yay! i checked if everything is ready again",
      "notCompleted": "u didnt finish da setup wizard yet",
      "lastCompleted": "last finished: {{time}}",
      "stepProgress": "step {{current}} of {{total}}",
      "testResult": "{{status}} at {{time}}",
      "welcome": {
        "title": "set up RUBISE Home Alarm right here, no running around",
        "description": "i help u make ur besties, zones, modes, notif targets, da RUBISE App phone thingy, SOS / Duress check, history settings, gadgets/cameras n show u how sensors work in da rest of da panel",
        "principle": "da wizard writes to da same settings as da normal tabs. only how far u got is saved on its own"
      },
      "overviewPrompt": {
        "title": "finish setting up ur alarm",
        "description": "a smol wizard that checks besties, zones, arm modes, notifs, RUBISE App phones, SOS / Duress, history, gadgets/cameras n how sensors get added",
        "start": "lets goo",
        "dismiss": "shoo"
      },
      "status": {
        "ready": "ready uwu",
        "warning": "needs a peek",
        "missing": "lost it T_T",
        "optional": "if u want",
        "skipped": "skipped"
      },
      "readiness": {
        "ready": "this looks good rn yay",
        "warning": "this works, but look at it or test it pls",
        "missing": "this one is needed! set it up b4 u count on da alarm",
        "optional": "u dont need this if u only want notifs or do it by hand",
        "skipped": "u skipped this one for now"
      },
      "overall": {
        "ready": {
          "title": "setup looks ready yayyy",
          "description": "all da needed checks passed! u can make da extra stuff prettier later"
        },
        "warning": {
          "title": "it works, but peek at a few things",
          "description": "nothing needed is missing, but test or look at a few things b4 u count on it"
        },
        "missing": {
          "title": "some needed stuff is still missing T_T",
          "description": "finish da missing stuff b4 u count on RUBISE Home Alarm to protect u pls"
        }
      },
      "steps": {
        "welcome": {
          "short": "haii welcome",
          "title": "haii welcome",
          "description": "start w da important stuff. da big brain settings r one tap away",
          "helper": "haii!! this wizard is for ur first setup. need lil details? da full tabs r always there"
        },
        "users": {
          "short": "besties",
          "title": "besties n PINs",
          "description": "make sure at least one awake admin can run da alarm n save it if smth breaks",
          "helper": "make an admin with a PIN or another key that works. PINs get saved thru da same secure user APIs as da users tab"
        },
        "zones": {
          "short": "comfy zones",
          "title": "alarm zones",
          "description": "make da normal alarm zones ur sensors will live in",
          "helper": "zones r for real alarm coverage. alert only n SOS only areas stay away from normal alarm triggering"
        },
        "sensors": {
          "short": "lil sensors",
          "title": "lil sensors",
          "description": "look at ur managed sensors n put da awake ones in normal alarm zones",
          "helper": "u set up sensors in da full sensors tab, so pairing, links n review lists stay where u can see them"
        },
        "modes": {
          "short": "alarm moods",
          "title": "arm modes",
          "description": "check that arm home or arm away guards at least one normal zone",
          "helper": "peek which zones each arm mode uses. da wizard just checks if its ready, it doesnt arm da alarm"
        },
        "notifications": {
          "short": "targets",
          "title": "who gets notifs",
          "description": "set up at least one notif gadget or group thats on (Home Assistant notify services, HTML5 or other targets)",
          "helper": "this one is for normal notify services n groups. RUBISE App phones come next, in gadgets"
        },
        "mobile": {
          "short": "phones",
          "title": "RUBISE App / phones",
          "description": "add ur companion phones so they get notifs n can do secure phone actions later",
          "helper": "phones sign up in gadgets → notification gadgets. this step doesnt set up cloud App Check"
        },
        "notification_test": {
          "short": "try a notif",
          "title": "does da notif arrive?",
          "description": "send a safe lil test notif to see if it gets there",
          "helper": "this just sends a test msg. it doesnt trigger da alarm, SOS / Duress, sensor alerts or routines"
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Duress help",
          "description": "look at da emergency PINs, silent duress, panic n who gets da notifs",
          "helper": "SOS / Duress is optional, but pls think it thru b4 anyone counts on it"
        },
        "history_card": {
          "short": "history/card",
          "title": "history n Smart Alarm Card",
          "description": "make sure u have smth nice to use every day n a way to look at history",
          "helper": "overview shows how everything is doing. da Smart Alarm Card is where u control stuff, n history is da long event log"
        },
        "devices": {
          "short": "cute gadgets",
          "title": "gadgets n cameras",
          "description": "cute gadgets has ur phones, cameras, alarm actions, event sources n stuff to add or retire them",
          "helper": "cameras u add here make camera sensors, u can put them in sensors or zones later"
        },
        "sensors_guide": {
          "short": "sensor map",
          "title": "how sensors get into RUBISE",
          "description": "sensors live in da lil sensors tab. RF Bridge, MQTT Manager, ESPHome Manager n cameras all bring them in their own way",
          "helper": "this step just explains da map. it doesnt pair stuff or change sensors"
        },
        "review": {
          "short": "take a peek",
          "title": "r we ready?",
          "description": "look at da summary n finish da wizard",
          "helper": "finishing da wizard saves a lil \"im ready\" note for da panel. it doesnt change da alarm at all"
        }
      },
      "actions": {
        "openUsers": "see ur besties",
        "openZones": "see comfy zones",
        "openSensors": "see lil sensors",
        "openRfBridge": "see RF Bridge pals",
        "openMqttManager": "see MQTT magic",
        "openEsphomeManager": "see ESPHome babies",
        "openDevices": "see cute gadgets",
        "openMobileDevices": "see cute gadgets (phones)",
        "openCameras": "see cameras",
        "openAlarmActions": "see alarm actions",
        "openModes": "see alarm moods",
        "openNotifications": "see lil notifs",
        "openSos": "see SOS / Duress",
        "sendTestNotification": "send a test notif",
        "saveUser": "save da bestie",
        "updateUser": "update da bestie",
        "saveZone": "save da zone",
        "saveMode": "save da mode",
        "saveNotifyTarget": "save da target",
        "saveNotificationGroup": "save da group",
        "saveSos": "save da SOS / Duress basics",
        "saveHistoryCard": "save history n card settings",
        "openRecipes": "see lil routines",
        "openAlarmCard": "see da alarm card",
        "openHistory": "see old stories",
        "openOverview": "go to home sweet home",
        "openTab": "open da tab",
        "markReviewed": "looked at it"
      },
      "fields": {
        "testTarget": "test da target",
        "severity": "test severity",
        "userToEdit": "which bestie",
        "createNewUser": "new bestie",
        "userName": "bestie name",
        "role": "role",
        "userEnabled": "bestie is awake",
        "pin": "PIN",
        "confirmPin": "PIN again",
        "adminPin": "admin PIN",
        "zoneToEdit": "which zone",
        "createNewZone": "new zone",
        "zoneName": "zone name",
        "zoneSensors": "sensors living here",
        "sensorToEdit": "which sensor",
        "createNewSensor": "new sensor",
        "sensorSource": "where da sensor is from",
        "sensorId": "sensor ID",
        "sensorIdHelper": "use a lowercase ID that wont change, like entry_door",
        "sensorName": "sensor name",
        "sensorType": "sensor type",
        "zone": "zone",
        "noZone": "no zone yet",
        "recommendedHaSensor": "Home Assistant sensor i like for u",
        "chooseHaSensor": "pick a Home Assistant sensor",
        "entityId": "entity ID",
        "mqttTopic": "MQTT topic",
        "mqttTopicHelper": "use da topic where this sensor says how its doing",
        "sensorEnabled": "sensor is awake",
        "armMode": "arm mode",
        "modeLabel": "mode name",
        "triggerType": "how it triggers",
        "exitDelay": "exit delay, shoo shoo",
        "entryDelay": "entry delay, hurry!!",
        "modeEnabled": "mode is awake",
        "activeZones": "active zones",
        "notificationsEnabled": "notifs r awake",
        "notifyService": "notify service",
        "notifyServiceHelper": "like notify.mobile_app_pixel_9",
        "notifyName": "target name",
        "notificationLanguage": "notif language",
        "targetEnabled": "target is awake",
        "groupName": "group name",
        "sosEnabled": "turn on SOS / Duress",
        "defaultDuressBehavior": "what duress does normally",
        "defaultSosBehavior": "what SOS does normally",
        "actionType": "what kinda action",
        "actionName": "action target name",
        "actionEntityId": "action entity ID",
        "eventType": "event type",
        "eventDataJson": "event data JSON",
        "actionTarget": "action target",
        "testAction": "test da action",
        "historyPanel": "turn on da history panel",
        "cardResourceUrl": "Smart Alarm Card resource URL"
      },
      "lists": {
        "users": "besties",
        "credentials": "lil key relink info",
        "zones": "comfy zones",
        "sensors": "lil sensors",
        "notificationTargets": "who gets notifs",
        "actionTargets": "action targets",
        "companionTargets": "RUBISE App companion targets",
        "cameras": "cameras im looking after"
      },
      "direct": {
        "users": {
          "title": "make or fix up a bestie",
          "enabledHelp": "disabled users stay saved but cant use da alarm",
          "adminPinHelp": "needed when ur protected settings want an admin to say ok",
          "firstAdminHelp": "theres no RUBISE admin yet, so u can make da first one without an admin PIN yay. admins can change every setting n open da config from da app. for everyday use pick a user profile pls"
        },
        "zones": {
          "title": "make or fix up a normal alarm zone",
          "templates": {
            "entrance": "front door",
            "perimeter": "all around",
            "interior": "inside",
            "garage": "garage",
            "outdoor": "outside"
          }
        },
        "sensors": {
          "title": "make or fix up a managed sensor",
          "enabledHelp": "disabled sensors stay saved but dont count in any arm mode",
          "rfHelp": "RF pairing lives in da RF Bridge tab so no pairing details get lost"
        },
        "modes": {
          "title": "set up a normal arm mode",
          "enabledHelp": "disabled modes stay saved but u cant arm with them",
          "advancedTitle": "what da mode covers",
          "advancedHelp": "pick which zones this mode protects. entry n exit delays r in secs"
        },
        "notifications": {
          "explanation": "make a notif target or group n turn it on so ppl hear about da alarm",
          "enabledHelp": "turning notifs off keeps ur targets saved but nothing gets sent normally",
          "targetTitle": "add a notify service or generic target",
          "targetEnabledHelp": "disabled targets stay saved but dont get anything",
          "groupTitle": "add a notif group",
          "groupsExisting": "groups u already have r in lil notifs > groups",
          "groupsEmpty": "no notif groups yet"
        },
        "actions": {
          "title": "add a safe action target",
          "entityHelp": "use a Home Assistant entity u can control, like light.hall, switch.siren, scene.night or script.alert"
        },
        "history": {
          "explanation": "turn on history n check da Smart Alarm Card resource is there for ur dashboards",
          "historyHelp": "history keeps da long event log so u can look back n fix stuff",
          "cardHelp": "use da installed Smart Alarm Card resource URL unless u host da card somewhere else"
        },
        "mobile": {
          "explanation": "da RUBISE App shows up in cute gadgets → notif gadgets. once linked ur phone gets notifs, n later it can do secure phone actions after da ready checks",
          "statusTitle": "is ur phone in yet",
          "empty": "no RUBISE App companion targets linked yet",
          "pendingHelp": "{{count}} new phone(s) waiting for an admin in gadgets",
          "helper": "let da user add personal phones if they need it, then finish da waiting one in gadgets → notification gadgets"
        },
        "devices": {
          "explanation": "cute gadgets is where phones, cameras, alarm actions, event sources n adding or retiring stuff live. da long adding part stays there",
          "hubTitle": "cute gadgets hub",
          "hubBody": "notif gadgets for RUBISE App phones, cameras for detections, alarm actions for sirens/lights/scripts n event sources for ur own events",
          "camerasTitle": "cameras, say cheese",
          "camerasBody": "add Home Assistant or ONVIF cameras, turn on detections (like person), then give da new camera sensors a home in sensors or zones",
          "camerasEmpty": "no managed cameras yet"
        },
        "sensorsGuide": {
          "title": "add ur lil sensors",
          "description": "da alarm only reacts to sensors u add. pick where urs come from",
          "pathsTitle": "where sensors come from",
          "assignReminder": "once u have sensors, put them in zones n check arm home / arm away covers those zones",
          "paths": {
            "sensors": {
              "title": "lil sensors tab",
              "body": "add Home Assistant binary sensors n other entities, look at da wild ones n fix up managed sensors"
            },
            "rf_bridge": {
              "title": "RF Bridge pals",
              "body": "pair RF sensors here. paired ones show up as managed RF sensors in da lil sensors tab"
            },
            "mqtt_manager": {
              "title": "MQTT magic",
              "body": "turn on MQTT bindings n discovery. topics w a binding turn into managed MQTT sensors"
            },
            "esphome_manager": {
              "title": "ESPHome babies",
              "body": "make n look after keypads, panels n credential readers. its more for controls than for door/window sensors"
            },
            "cameras": {
              "title": "cute gadgets → cameras",
              "body": "camera detections make managed camera sensors that can trigger da alarm or tell u once they have a zone"
            }
          }
        }
      },
      "sos": {
        "explanation": "SOS / Duress is only for emergencies. duress is when someone forces u to disarm n u need secret help. SOS is when u need help now!",
        "enabledHelp": "lets emergency PINs, sources u set up, card gestures n hardware panels start SOS / Duress incidents",
        "duressPinHelp": "default duress PIN: {{pin}}. use it when someone is forcing u to disarm, ur trusted ppl can get told silently",
        "sosPinHelp": "default SOS PIN: {{pin}}. use it to call for help urself. it can be a loud panic, just log it, or trigger da alarm, depends on what u picked",
        "defaultPinWarning": "everyone can guess da default emergency PINs! change both b4 u count on SOS / Duress, or say its ok to use them for testing",
        "adminPinHelp": "needed cuz SOS / Duress settings r super important for safety",
        "behaviorGuide": "how it acts",
        "targetsConfigured": "SOS / Duress has {{groups}} notif group(s) n {{devices}} direct gadget(s) picked",
        "inheritsNotificationTargets": "no SOS / Duress targets of its own yet. it can still use ur normal notif settings, {{count}} awake notif target(s) r there",
        "noNotificationTargets": "no awake notif targets yet! add one b4 u count on SOS / Duress alerts"
      },
      "review": {
        "coreTitle": "da important stuff",
        "optionalTitle": "extra stuff for later",
        "optionalDescription": "these tabs r nice but u dont need them for first setup. open them when u wanna play w more settings",
        "tabGuideTitle": "what every tab does",
        "tabGuideDescription": "a lil map for when u dont know where a setting lives",
        "status": {
          "configured": "set up yay",
          "reviewed": "looked at",
          "notReviewed": "not looked at yet",
          "available": "here :3",
          "disabled": "napping"
        },
        "optionalDetails": {
          "configured": "theres smth set up here",
          "notConfigured": "nothing here yet. only look if u need it",
          "available": "here for later",
          "disabled": "its off or not here"
        },
        "tabs": {
          "overview": {
            "title": "home sweet home",
            "description": "how everything feels, what needs a hug, latest stuff n shortcuts"
          },
          "users": {
            "title": "besties",
            "description": "besties, admin PINs, lil keys, PIN lockout n who gets in"
          },
          "modes": {
            "title": "alarm moods",
            "description": "arm home, arm away, night, vacation, delays n which zones join"
          },
          "zones": {
            "title": "comfy zones",
            "description": "named lil zones like da front door, all around, inside, garage or outside"
          },
          "sensors": {
            "title": "lil sensors",
            "description": "da list of all managed alarm sensors. add HA entities here. RF, MQTT, ESPHome n cameras bring theirs too"
          },
          "sensor_alerts": {
            "title": "sensor boops",
            "description": "rules that only tell u smth n never change da main alarm"
          },
          "sos": {
            "title": "SOS / Duress help",
            "description": "silent duress, panic, emergency PINs, sources, incidents n tests"
          },
          "notifications": {
            "title": "lil notifs",
            "description": "notif gadgets, groups, rules, escalation, reminders n msg templates"
          },
          "recipes": {
            "title": "lil routines",
            "description": "alarm reactions, scheduled stuff, vacation schedules n alarm scheduler shortcuts"
          },
          "devices": {
            "title": "cute gadgets",
            "description": "notif gadgets (RUBISE App phones), cameras, alarm sensors, alarm actions, event sources n adding or retiring stuff"
          },
          "mqtt_manager": {
            "title": "MQTT magic",
            "description": "MQTT publishing, commands, discovery n MQTT sensors, if u want"
          },
          "rf_bridge": {
            "title": "RF Bridge pals",
            "description": "RF pairing, knowing ur sensors, review lists, diagnostics n import/export"
          },
          "esphome_manager": {
            "title": "ESPHome babies",
            "description": "generated ESPHome alarm panels, keypad intents, panels n how they feel"
          },
          "alarm_card": {
            "title": "alarm card :3",
            "description": "Smart Alarm Card setup, resources, how it acts on dashboards n pretty options"
          },
          "system": {
            "title": "brainy stuff",
            "description": "settings for everything, backup/restore, audit log, guided setup n care tools"
          }
        }
      },
      "sensorSources": {
        "custom": "sensor by hand / ur own",
        "mqtt": "MQTT state topic",
        "ha_entity": "Home Assistant binary sensor"
      },
      "actionTypes": {
        "light": "light",
        "switch": "switch",
        "siren": "siren",
        "scene": "scene",
        "script": "script",
        "helper": "lil helper",
        "custom_event": "ur own event"
      },
      "testActions": {
        "turnOn": "wakey wakey",
        "turnOff": "turn it off",
        "toggle": "flip it"
      },
      "empty": {
        "noNotificationTargets": "nobody awake to get notifs T_T",
        "noneYet": "none yet",
        "noSensors": "no managed sensors yet",
        "noZones": "no normal zones yet",
        "noActionTargets": "no action targets yet"
      },
      "errors": {
        "loadFailed": "couldnt load how da setup is going T_T",
        "saveFailed": "couldnt save how far u got T_T",
        "testFailed": "couldnt send da test T_T",
        "nameRequired": "need a name pls",
        "pinRequired": "need a PIN pls",
        "pinMismatch": "da PINs dont match, silly",
        "adminPinRequired": "need da admin PIN pls",
        "userRequired": "pick a bestie first pls",
        "zoneNameRequired": "da zone needs a name pls",
        "sensorIdRequired": "need a sensor ID pls",
        "sensorIdFormat": "sensor IDs can have letters, numbers, underscores n hyphens",
        "sensorNameRequired": "da sensor needs a name pls",
        "entityRequired": "need an entity ID pls",
        "topicRequired": "need an MQTT topic pls",
        "notifyServiceRequired": "need a notify service pls",
        "groupNameRequired": "da group needs a name pls",
        "eventTypeRequired": "need an event type pls",
        "jsonRequired": "event data has to be real JSON. use {} if u dont need any",
        "actionTargetRequired": "pick an action target first pls"
      },
      "metrics": {
        "users": "besties",
        "admins": "bosses",
        "admin_credentials": "admin lil keys",
        "normal_zones": "normal zones",
        "managed": "taken care of",
        "enabled": "awake",
        "enabled_modes": "modes that r on",
        "assigned_enabled": "awake w a home",
        "unassigned_enabled": "awake but no home",
        "rf_bridge_paired": "RF paired",
        "armed_home_zones": "arm home zones",
        "armed_away_zones": "arm away zones",
        "armed_home_sensors": "arm home sensors",
        "armed_away_sensors": "arm away sensors",
        "notifications_enabled": "notifs r awake",
        "enabled_devices": "awake gadgets",
        "companion_devices": "companion phones",
        "pending_registrations": "waiting to join",
        "active_registrations": "already joined",
        "managed_cameras": "cameras im looking after",
        "groups": "groups",
        "unavailable": "not here rn T_T",
        "ok": "how it went",
        "target_type": "what kinda target",
        "target_id": "target",
        "sent_devices": "sent to",
        "tested_at": "tested at",
        "alarm_reactions": "alarm reactions",
        "action_targets": "action targets",
        "last_test": "last test",
        "history_enabled": "history is on",
        "smart_card_ready": "smart card is ready",
        "sos_enabled": "SOS is on",
        "duress_pin_enabled": "duress PIN",
        "sos_pin_enabled": "SOS PIN",
        "skipped": "skipped",
        "execution": "how it runs",
        "message": "msg",
        "cameras": "cameras, say cheese",
        "devices_reviewed": "gadgets looked at",
        "enabled_managed": "awake sensors"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "accepted",
        "armingHome": "arming home, tee hee",
        "armingAway": "arming away, hurry!",
        "armingNight": "arming night...",
        "armingVacation": "arming vacation...",
        "armingCustom": "arming custom...",
        "disarmed": "disarmed, so chill",
        "sosAcknowledged": "someone saw da SOS :3",
        "sosCleared": "SOS cleared, phew",
        "sending": "sending...",
        "confirming": "confirming...",
        "triggering": "triggering...",
        "codeRequired": "need a code",
        "invalidCode": "wrong code",
        "lockedOut": "locked out - {{time}}",
        "commandNotAllowed": "nuh uh not allowed",
        "cannotArmOpenSensors": "cant arm, sensors r open",
        "alarmUnavailable": "cant reach da alarm T_T",
        "commandRejected": "nuh uh, command rejected"
      },
      "unavailable": {
        "stateUnavailable": "idk whats going on 0.o",
        "reconnecting": "reconnecting...",
        "lastKnown": "last i knew",
        "reconnectingLastKnown": "reconnecting... showing da last thing i knew",
        "commandNotSent": "couldnt send that! Home Assistant is reconnecting"
      },
      "pin": {
        "sosControlGeneric": "u can do smth - type da control PIN",
        "sosControlAcknowledge": "SOS active - type da SOS control PIN to acknowledge",
        "sosControlClear": "SOS active - type da SOS control PIN to clear",
        "sosControlAcknowledgeThenClear": "SOS active - type da SOS control PIN to acknowledge. type it again to clear"
      },
      "settings": {
        "title": "home sweet home card",
        "description": "da lil alarm card on ur home sweet home page",
        "theme": {
          "label": "card colors",
          "description": "pick a pretty color for da lil alarm card",
          "options": {
            "merlot": "Merlot",
            "rubise": "RUBISE",
            "auto": "u pick",
            "blue": "blue",
            "noir": "noir",
            "red": "red",
            "gold": "gold",
            "green": "green",
            "pink": "pink hihi"
          }
        },
        "matchThemeElements": {
          "label": "buttons match da colors",
          "description": "puts da color on buttons, keypad, activity, borders n glow. critical alarm states still use warning colors"
        },
        "themeGlow": {
          "label": "sparkly glow",
          "description": "makes da card glow softly in ur color. turn it off for a plain one",
          "options": {
            "off": "off",
            "soft": "soft",
            "full": "full"
          }
        },
        "showHeaderIcon": {
          "label": "show da lil icon on top",
          "description": "show da RUBISE emblem or ur own pic next to da title"
        },
        "activeSensorLimit": {
          "label": "how many active sensors",
          "description": "0 hides active sensors. go higher for monitors or wall panels"
        },
        "recentActivityLimit": {
          "label": "how many recent things",
          "description": "0 hides recent activity"
        },
        "keypadMode": {
          "label": "how da keypad acts",
          "description": "always show is good for wall panels",
          "options": {
            "auto": "show when i need it",
            "always": "always show da keypad",
            "hidden": "hide da keypad"
          }
        },
        "pinPromptArm": {
          "label": "ask PIN for arming",
          "description": "when da card asks for a PIN b4 arming. da backend still checks PINs too"
        },
        "pinPromptDisarm": {
          "label": "ask PIN for disarming",
          "description": "when da card asks for a PIN b4 disarming. da backend still checks PINs too"
        },
        "pinPrompt": {
          "options": {
            "system": "same as alarm settings",
            "always": "always ask first",
            "onReject": "only if i need it"
          }
        },
        "fastFeedback": {
          "label": "super fast looks",
          "description": "da card changes right away while Home Assistant confirms da alarm state"
        },
        "unavailableGrace": {
          "label": "wait b4 saying unavailable",
          "description": "keep showing da last state for this many secs while Home Assistant reconnects. 0 shows unavailable right away"
        },
        "showSensorSource": {
          "label": "show where sensors r from"
        },
        "showSensorDuration": {
          "label": "show how long sensors were open"
        },
        "layout": {
          "label": "card layout",
          "description": "pick how much da lil alarm card shows",
          "options": {
            "auto": "u pick",
            "compact": "super squished",
            "standard": "normal",
            "monitor": "watch",
            "wallPanel": "wall panel"
          }
        },
        "pinTakeoverEnabled": {
          "label": "PIN confirm screen",
          "description": "show a big PIN screen b4 protected alarm commands go out"
        },
        "pinTakeoverTimeout": {
          "label": "PIN confirm timeout",
          "description": "how long da confirm screen stays b4 it cancels itself"
        },
        "keypadButtonSize": {
          "label": "how big r da buttons",
          "description": "how big da keypad buttons r"
        },
        "keypadDensity": {
          "label": "how squished r da buttons",
          "description": "how close da keypad buttons r"
        },
        "sos": {
          "title": "SOS / Duress on da card",
          "description": "how da Smart Alarm Card shows emergencies. silent duress stays super secret unless u turn it on",
          "showSosIncidents": {
            "label": "show SOS incidents",
            "description": "show SOS n loud panic on da card so ppl can help"
          },
          "showDuressIncidents": {
            "label": "show duress incidents",
            "description": "show silent duress on this card. keep it off if other ppl can peek at ur dashboard!"
          },
          "showButton": {
            "label": "show da SOS button",
            "description": "adds an SOS button u hold to confirm. its napping at first so u dont panic by accident hehe"
          },
          "holdSeconds": {
            "label": "how long to hold SOS",
            "description": "how long u gotta hold da SOS button b4 i ask if ur sure"
          },
          "showAcknowledge": {
            "label": "show da \"i saw it\" button",
            "description": "lets da card say \"i saw it\" on incidents, if da backend says ok"
          },
          "showClear": {
            "label": "show da clear button",
            "description": "lets da card clear incidents, if da backend says ok"
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "PIN confirm screen",
        "pinTakeoverTimeout": "PIN confirm timeout",
        "keypadButtonSize": "how big r da buttons",
        "keypadDensity": "how squished r da buttons",
        "advancedKeypad": "keypad thingies",
        "keypadMode": "how da keypad acts",
        "activeSensorLimit": "how many active sensors",
        "recentActivityLimit": "how many recent things"
      },
      "keypad": {
        "size": {
          "auto": "u pick",
          "small": "smol",
          "medium": "medium",
          "large": "big boi",
          "xl": "absolute unit",
          "custom": "ur way"
        },
        "density": {
          "compact": "super squished",
          "balanced": "just right",
          "comfortable": "so comfy"
        }
      },
      "takeover": {
        "title": "r u sure? :3",
        "prompt": "gimme a good PIN pls to {{action}} :3",
        "cancel": "nvm hehe",
        "ok": "okii",
        "timeout": "poof in {{seconds}}s",
        "accepted": "okii did it hihi",
        "cancelled": "PIN cancelled, nvm",
        "expired": "too slow hehe, PIN timed out",
        "invalidPin": "nuu wrong PIN",
        "lockedOut": "locked out, oopsie",
        "commandRejected": "nuh uh, command rejected"
      },
      "layouts": {
        "monitorLabel": "lil sensor watch",
        "recentCount": "{{count}} recent"
      },
      "sos": {
        "title": "SOS incident active!! help",
        "duressTitle": "emergency incident active!! help",
        "active": "awake n happy",
        "acknowledged": "i saw it",
        "activeFor": "active for {{time}} T_T",
        "source": "from {{source}}",
        "acknowledge": "i saw it",
        "acknowledgeWithPin": "i saw it, w PIN",
        "clear": "poof",
        "clearWithPin": "clear w PIN",
        "acknowledgeCommand": "say i saw da SOS incident",
        "clearCommand": "clear da SOS incident",
        "noActiveIncident": "no SOS rn, everyones safe uwu",
        "button": "SOS",
        "buttonAria": "hold to start an SOS emergency",
        "buttonHold": "hold {{seconds}}s pls",
        "behaviors": {
          "silent_duress": "silent duress shh",
          "silent_disarm": "silent duress shh",
          "loud_panic": "loud panic, AAA",
          "incident_only": "just an incident",
          "trigger_alarm": "trigger da alarm",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "still open",
        "consequenceBypass": "if theyre still open when da alarm arms i bypass them til they close",
        "consequenceViolation": "if theyre still open when da alarm arms theyll set off da alarm!",
        "armAnyway": "arm anyway",
        "cancel": "nvm hehe",
        "cancelled": "didnt arm, cancelled",
        "armingWithOpen": "arming. still open: {{sensors}}",
        "bypassed": "bypassed til closed: {{sensors}}",
        "verificationFailed": "couldnt check da doors n windows!",
        "unavailableSensor": "{{name}} (cant reach it)"
      }
    },
    "users": {
      "title": "besties",
      "addUser": "new bestie",
      "editUser": "fix up da bestie",
      "name": "name me :3",
      "role": "role",
      "pin": "PIN",
      "adminPin": "admin PIN",
      "adminPinAddHelp": "needed to say ok to a new user",
      "accountEnabled": "account is awake",
      "profileAuth": {
        "heading": "profile login - {{name}}",
        "open": "profile login",
        "password": "password",
        "setupRequired": "needs setup",
        "configured": "set up yay",
        "pinLogin": "PIN login",
        "passwordRequired": "needs an app password! administrators cant sign in to da app w their alarm PIN. reset da password to give them a one time setup code",
        "personalActivation": "personal phone activation",
        "allowed": "its ok",
        "adminApprovalRequired": "needs a yes from an administrator",
        "personalRegistration": "let them add their own phone",
        "personalRegistrationHelp": "this user can add new personal phones. phones they already have stay when u turn this off",
        "setupCodeTitle": "one time password setup code",
        "setupCodeHelp": "u only see this code once n its gone in 15 minutes",
        "haUser": "Home Assistant user",
        "haLinkWarning": "careful! anyone who can sign in to a shared Home Assistant account gets into this RUBISE profile by itself from an approved personal gadget",
        "linkHaUser": "link HA user",
        "resetPassword": "reset da password",
        "unlink": "unlink",
        "noLinks": "no Home Assistant users linked yet"
      },
      "noUsers": "no besties yet, so lonely",
      "credentials": "lil keys",
      "credentialEnrollment": "adding lil keys",
      "pinLockout": "PIN lockout",
      "sosDuressMode": "SOS / Duress mode",
      "sosSources": "SOS sources",
      "rfidTags": "RFID tags",
      "fingerprints": "fingerprints",
      "roles": {
        "admin": "admin",
        "user": "bestie",
        "guest": "guest"
      },
      "modern": {
        "subtitle": "what ur besties can do, their PINs, short visits n lil keys like tags, RFID n fingerprints",
        "summaryLabel": "besties in a nutshell",
        "summary": {
          "total": "besties",
          "active": "awake n happy",
          "scheduled": "on a schedule",
          "expired": "expired",
          "disabled": "napping",
          "temporary": "short visit"
        },
        "filterLabel": "filter besties",
        "search": "find a bestie",
        "noMatches": "no bestie like that T_T",
        "temporary": "short visit",
        "status": {
          "active": "awake n happy",
          "scheduled": "on a schedule",
          "expired": "expired",
          "disabled": "napping"
        },
        "credentialSummary": "{{count}} lil keys",
        "pinConfigured": "PIN is set",
        "noPin": "no PIN",
        "managePin": "change PIN stuff",
        "expandUser": "open up {{name}}",
        "collapseUser": "tuck {{name}} away",
        "accessPermissions": "what they can do",
        "currentAccess": "what they can do rn",
        "accessWindow": "when they can come in",
        "userEnabled": "bestie is awake",
        "roleDescriptions": {
          "admin": "can set up everything n control da alarm, but PIN n config lock rules still count. admins can change every setting n open them from da app. for everyday use, make a normal user profile",
          "user": "normal alarm control, as much as da role lets them",
          "guest": "only a lil alarm access, by role n da times u set"
        },
        "editUser": "fix up da bestie",
        "authentication": "authentication",
        "configured": "set up yay",
        "notConfigured": "not set up yet",
        "lockoutPolicy": "lockout rules",
        "sharedLockoutPolicy": "uses da system PIN lockout rules",
        "credentialAccess": "lil key access",
        "pinSecurityHelp": "PINs can say ok to alarm actions, but still follow da PIN lockout n if this user has access",
        "pinInactiveHelp": "this PIN stays saved but cant do anything while da user is inactive",
        "changePin": "change da PIN",
        "setPin": "set a PIN",
        "securityStatus": "how safe it is",
        "securitySummary": "access rn is {{status}}. {{count}} hardware lil keys follow this besties role n times",
        "userId": "bestie ID: {{id}}",
        "noCredentials": "no lil keys yet",
        "noCredentialsHelp": "add a tag, RFID key or fingerprint so readers u trust know who this is",
        "roleChangeWarning": "careful! going from {{from}} to {{to}} changes what this bestie can do",
        "disableWarning": "if u turn this bestie off, their PIN n lil keys stop working on da alarm right away!",
        "removalImpact": "lil keys that go too if u remove them",
        "adminManagementNote": "admins can change every setting n open them from da app. for everyday use, make a normal user profile",
        "credentialSummary_one": "{{count}} lil key"
      },
      "temporaryAccess": {
        "title": "short visit",
        "addGuest": "add a guest for a lil while",
        "enable": "turn on short visit",
        "help": "only let this user n all their keys in for a while. when time is up they cant get in, but da user isnt disabled or deleted",
        "starts": "starts",
        "ends": "ends",
        "timezone": "timezone",
        "quickDuration": "quick pick",
        "sharedGuestWarning": "if lots of ppl share one guest account w da same PIN or tag, da audit log cant tell who it was!",
        "quick2h": "2 hours",
        "quick4h": "4 hours",
        "quick1d": "1 day",
        "quickWeekend": "weekend yay",
        "quick1w": "1 week",
        "credentialsFollow": "this besties lil keys only work in da same visit times",
        "unlimited": "can come in any time",
        "activeUntil": "awake til {{time}}",
        "startsAt": "starts {{time}}",
        "expiredAt": "ended {{time}}",
        "status": {
          "unlimited": "no limit",
          "active": "visiting rn",
          "scheduled": "on a schedule",
          "expired": "expired",
          "disabled": "napping"
        },
        "filters": {
          "all": "all of em",
          "active": "awake n happy",
          "scheduled": "on a schedule",
          "expired": "expired",
          "disabled": "napping",
          "temporary": "only visiting"
        },
        "noFilterMatches": "no besties match this filter",
        "errors": {
          "endRequired": "pick when da visit ends pls",
          "invalidRange": "da visit has to end after it starts, silly"
        }
      },
      "errors": {
        "adminPinRequiredAdd": "need da admin PIN to add besties",
        "nameRequired": "need a name pls",
        "pinRequired": "need a PIN pls",
        "pinMin4": "PIN needs at least 4 digits",
        "addFailed": "couldnt add da bestie T_T",
        "saveFailed": "couldnt save da bestie T_T",
        "currentAdminPinRequired": "need da current admin PIN pls",
        "newPinRequired": "need a new PIN pls",
        "pinsDoNotMatch": "da PINs dont match, silly",
        "changePinFailed": "couldnt change da PIN T_T",
        "adminPinRequiredRemove": "need da admin PIN to remove besties",
        "removeFailed": "couldnt remove da bestie T_T",
        "lockoutMaxFailures": "max oopsies has to be between 1 n 50",
        "lockoutInitial": "first lockout has to be between 1 n 86400 secs",
        "lockoutMultiplier": "multiplier has to be between 1 n 100",
        "confirmDefaultSosPin": "say da default SOS PIN is ok b4 u turn on SOS",
        "adminPinRequired": "need da admin PIN pls",
        "sosPinMin6": "SOS PIN needs at least 6 digits",
        "pickManagedSensor": "pick a managed sensor first pls",
        "managedSensorNotFound": "couldnt find that managed sensor",
        "selectManagedPanel": "pick a managed alarm panel",
        "credentialStartFailed": "couldnt start adding da lil key T_T",
        "credentialUpdateFailed": "couldnt update da lil key T_T",
        "credentialRemoveFailed": "couldnt remove da lil key T_T",
        "credentialCancelFailed": "couldnt stop adding da lil key T_T",
        "fingerprint_slot_in_use": "another fingerprint uses dis slot now. delete this one n enroll da finger again",
        "enrollment_active": "another enrollment is still going. cancel it first or wait till its done"
      },
      "lockout": {
        "enable": "turn on lockout",
        "enableHelp": "lock ppl out after too many wrong PINs",
        "logFailedAttempts": "write down wrong tries",
        "logFailedAttemptsHelp": "write every wrong PIN in da activity history",
        "maxFailures": "how many oopsies b4 lockout",
        "maxFailuresHelp": "how many wrong PINs in a row til da first lockout",
        "initialDuration": "how long da first lockout is",
        "initialDurationHelp": "how long da first lockout takes",
        "escalationMultiplier": "makes it longer each time by",
        "escalationMultiplierHelp": "every next lockout takes this many times longer",
        "units": {
          "failures": "oopsies",
          "seconds": "secs",
          "multiplier": "times"
        }
      },
      "sos": {
        "warning": "SOS sources should only be for emergencies! if u use a managed sensor here, it moves to a hidden SOS zone n leaves every normal alarm mode",
        "activeIncident": "active incident: {{type}} at {{time}}",
        "noActiveIncident": "no SOS rn, everyones safe uwu",
        "enable": "turn on SOS / Duress mode",
        "enableHelp": "lets da duress PIN n sources u set up start SOS incidents",
        "confirmDefaultPin": "da default SOS PIN is ok",
        "confirmDefaultPinHelp": "needed b4 u turn it on while an emergency PIN is still da default one",
        "enablePin": "turn on da SOS PIN",
        "enablePinHelp": "listen for da special SOS PIN when arming n disarming",
        "allowDuringLockout": "works in lockout too",
        "allowDuringLockoutHelp": "da SOS and duress PINs still work in a PIN lockout. after 3 wrong PINs, evewy PIN is blocked til da lockout ends",
        "pinBehavior": "what da PIN does",
        "pinBehaviorHelp": "silent disarm is for when someone forces u to disarm",
        "sourceBehavior": "what da source does",
        "sourceBehaviorHelp": "standalone SOS leaves da alarm how it is",
        "silentDisarm": "silent disarm",
        "standaloneSos": "SOS all by itself",
        "logIncidents": "write down SOS incidents",
        "logIncidentsHelp": "save it in da SOS log only admins can see",
        "requireAdminClear": "need admin PIN to clear",
        "requireAdminClearHelp": "when its on, u need an admin PIN to clear an incident",
        "notifyGroupsHelp": "who gets told by da sos_triggered notif rule",
        "notifyDevices": "gadgets to tell",
        "notifyDevicesHelp": "gadgets that get told directly by da sos_triggered notif rule",
        "noEnabledDevices": "no awake gadgets",
        "noSources": "no SOS sources yet",
        "sourceMetaManaged": "managed sensor {{id}} - {{summary}}",
        "sourceMetaLegacy": "old kinda source",
        "sourceStatus": "{{summary}} - {{state}}",
        "changePin": "change da SOS PIN",
        "addSource": "add a source",
        "changePinTitle": "change da SOS PIN",
        "newPin": "new SOS PIN",
        "confirmPin": "SOS PIN again",
        "pinMinHelp": "at least 6 digits pls",
        "clearIncidentTitle": "clear da SOS incident",
        "clearWarning": "if u clear SOS it also acknowledges da active incident",
        "clearAdminDisabled": "u dont need da admin PIN to clear rn",
        "clearPolicyTitle": "clear rules",
        "clearPolicyWarning": "u need an admin PIN to change this",
        "addSourceTitle": "add SOS source",
        "editSourceTitle": "edit SOS source",
        "sourceDialogWarning": "SOS sources have to be managed sensors first, so add them in lil sensors or cute gadgets. pick one thats only for emergencies! it leaves normal zones n goes to da hidden SOS zone",
        "sourceDialogHelp": "this sensor can trigger SOS from RF Bridge events, HA entities, outside event sources or sensor events u send by hand, as long as they end up at this managed sensor",
        "pickManagedSensor": "pick a managed sensor...",
        "noManagedSensors": "no managed sensors yet. add da emergency input in lil sensors or cute gadgets first, then come back",
        "supportedThrough": "works thru: {{summary}}",
        "movedToTab": "SOS n duress moved to da SOS / Duress tab! lil keys stay here, n all da emergency stuff, sources n incident tools live over there",
        "openSosTab": "see SOS / Duress"
      },
      "dialogs": {
        "changePinTitle": "change PIN - {{name}}",
        "currentAdminPin": "admin PIN rn",
        "newPin": "new PIN",
        "confirmNewPin": "new PIN again",
        "removeUserTitle": "remove bestie - {{name}}",
        "removeUserWarning": "{{name}} will be gone forever! new activity log entries wont show their name. if u wanna keep history but stop them getting in, use edit -> turn da account off instead",
        "removalAuthHelp": "needed to say ok to removing it",
        "removeUser": "remove da bestie"
      },
      "credentialsManager": {
        "navigationLabel": "besties n lil keys",
        "usersTab": "besties",
        "credentialsTab": "lil keys",
        "title": "keys n secrets",
        "subtitle": "everything thats not a PIN: tags, fingerprints, aliases, reader bindings, who gets in, adding new ones n what they did, all in one comfy place",
        "manageUser": "look after lil keys",
        "userSummaryHelp": "PINs stay separate. tags, RFID keys n fingerprints r all together in one place",
        "userSummary": "{{total}} total · {{tag}} tags · {{rfid}} RFID · {{fingerprint}} fingerprints",
        "addCredential": "new lil key",
        "summaryLabel": "lil keys in a nutshell",
        "summary": {
          "total": "all together",
          "enabled": "awake n happy",
          "disabled": "napping",
          "tag": "tags",
          "rfid": "RFID",
          "fingerprint": "fingerprints",
          "action_tag": "action tags"
        },
        "search": "find lil keys",
        "filterByUser": "pick by bestie",
        "allUsers": "all besties",
        "filterByTypeStatus": "pick by type or status",
        "filterByReader": "pick by reader",
        "allReaders": "all readers",
        "filterBySource": "pick by where its from",
        "allSources": "from anywhere",
        "attentionOnly": "only da ones that need a hug",
        "filters": {
          "all": "all lil keys",
          "tag": "tags",
          "rfid": "RFID",
          "fingerprint": "fingerprints",
          "active": "awake n happy",
          "signed_out": "signed out, bye bye",
          "disabled": "napping",
          "expired": "expired",
          "needs_attention": "needs a hug",
          "action_tag": "runs actions"
        },
        "types": {
          "tag": "tag",
          "rfid": "RFID",
          "fingerprint": "fingerprint",
          "action_tag": "runs actions"
        },
        "status": {
          "active": "awake n happy",
          "signed_out": "signed out, bye bye",
          "disabled": "napping",
          "revoked": "revoked",
          "expired": "expired",
          "scheduled": "on a schedule",
          "needs_attention": "needs a hug",
          "pending_cleanup": "waiting to be cleaned",
          "offline": "reader is offline",
          "confirmed": "confirmed"
        },
        "chooseUser": "pick a bestie",
        "chooseUserError": "pick whose lil key this is pls",
        "credentialType": "what kinda lil key",
        "continue": "onwards hihi",
        "collapseCredential": "tuck da lil key away",
        "expandCredential": "open up da lil key",
        "aliasBindingSummary": "aliases: {{aliases}} · reader bindings: {{bindings}}",
        "identityDetails": "who it is n what it can do",
        "owner": "belongs to",
        "allowedActions": "what it can do",
        "inheritRole": "same as da besties role",
        "created": "made on",
        "lastUsed": "last used",
        "lastReader": "last reader",
        "neverUsed": "not used yet",
        "aliases": "aliases",
        "anyReader": "any reader that works",
        "noAliases": "no aliases yet",
        "readerBindings": "reader bindings",
        "fingerprintBinding": "{{reader}} · template {{slot}}",
        "readerBinding": "reader binding",
        "noBindings": "no hardware reader bindings yet",
        "activity": "latest stuff n testing",
        "noActivity": "no lil key did anything lately",
        "testCredential": "test if its ready",
        "testing": "checking if da lil key is ready...",
        "testReady": "ready yay! i didnt arm, disarm or authenticate anything, just tested",
        "testNeedsAttention": "not ready: {{status}}. i didnt touch da alarm",
        "testFailed": "da ready test failed T_T",
        "security": "security n what da hardware can do",
        "effectiveStatus": "how it really is",
        "userAccess": "when da bestie can come in",
        "hardwareAuthority": "who owns da hardware",
        "hardwareAuthorityHelp": "RUBISE looks after da key n what it can do. da reader or ESPHome gadget still keeps da real fingerprint/RFID template",
        "empty": "no lil keys match these filters",
        "emptyHelp": "clear ur filters or add a key that isnt a PIN",
        "actionTitles": {
          "policy": "change what its allowed to do",
          "enable": "wake up da lil key",
          "disable": "let da lil key nap",
          "delete": "delete da lil key",
          "binding_enable": "wake up da reader binding",
          "binding_disable": "let da reader binding nap"
        },
        "actionHelp": {
          "policy": "pick what {{name}} does after a good scan. this beats da system default unless a reader has its own rule",
          "enable": "wake up {{name}} n let it follow what its owner can do rn",
          "disable": "put {{name}} to nap without deleting its aliases or hardware links",
          "delete": "yeet {{name}} forever. remove its hardware links first pls",
          "binding_enable": "wake up this hardware link for {{name}}",
          "binding_disable": "put this hardware link to nap, da template on da gadget stays"
        },
        "confirmAction": "yis do it!",
        "enrollmentHelp": "start enrolling, show da key to da reader u picked, then follow da countdown n da lil steps",
        "authorization": {
          "behavior": "how it acts",
          "window": "how long authorization lasts (secs)",
          "scope": "what it allows",
          "controlSurfaces": "where it can be used",
          "systemDefaults": "da safe usual",
          "systemDefaultsHelp": "only used when no key n no reader link picks smth",
          "readerTrust": "how much i trust da reader",
          "authenticationPolicy": "authentication rules",
          "directActionType": "what it does right away",
          "directAction": "do it right away",
          "disarmedAction": "what it does when disarmed",
          "readerOverrides": "special rules for lil keys n readers",
          "chooseCredential": "pick a lil key",
          "chooseReader": "pick a reader",
          "addBinding": "add a binding",
          "noOverrides": "no special reader rules for this lil key",
          "editPolicy": "what its allowed to do"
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
        "userGroupSummary": "{{count}} lil keys · {{active}} active",
        "userGroupSummary_one": "{{count}} lil key · {{active}} active",
        "userGroupAttention": "{{count}} need a hug",
        "userGroupAttention_one": "{{count}} needs a hug"
      },
      "credentialsPanel": {
        "help": "hardware keys can do what this users role lets them do",
        "addTag": "new tag",
        "addRfid": "new RFID",
        "addFingerprint": "new fingerprint",
        "rfidTags": "RFID tags",
        "fingerprints": "fingerprints",
        "tagIdentities": "tag identities",
        "noRfid": "no RFID lil keys yet",
        "noFingerprints": "no fingerprints yet",
        "noTagIdentities": "no unified tag identities yet",
        "rfidTag": "RFID tag",
        "fingerprint": "fingerprint",
        "tagIdentity": "tag identity",
        "noTagAliases": "no aliases",
        "linkAlias": "link an alias",
        "revokeAlias": "revoke da alias",
        "deleteAlias": "delete da alias",
        "revoked": "revoked",
        "unverified": "not checked",
        "finger": "finger {{id}}",
        "maskedUidUnavailable": "cant show da masked UID",
        "panel": "panel {{id}}",
        "confidence": "how sure i am {{value}}",
        "created": "made {{value}}",
        "lastUsed": "last used {{value}}",
        "noActiveEnrollment": "not adding any lil key rn",
        "fingerprintEnrollmentActive": "adding a fingerprint rn",
        "fingerprintReady": "put da same finger on da sensor {{total}} times. lift it n move it a lil after each good one :3",
        "fingerprintProgress": "got fingerprint {{current}} of {{total}} yay",
        "fingerprintFinalizing": "both scans r good! checking da saved one n locking in its protected binding...",
        "fingerprintReposition": "lift ur finger, move it a lil n scan again pls",
        "fingerprintSuccess": "got ur fingerprint yayyy",
        "fingerprintSavedAs": "saved as {{label}}",
        "fingerprintFailed": "stopped adding da fingerprint: {{reason}}",
        "rfidEnrollmentActive": "adding an RFID rn",
        "tagEnrollmentActive": "adding a tag rn",
        "enrollmentUser": "bestie: {{user}}",
        "enrollmentPanel": "panel: {{panel}}",
        "enrollmentReader": "reader: {{reader}}",
        "enrollmentStarted": "started: {{time}}",
        "enrollmentExpires": "ends: {{time}}",
        "fingerSlot": "finger slot: {{id}}",
        "tagScanProgress": "tag scans i got: {{count}} of 2. scan da same tag one more time so i can check it",
        "tagVerified": "tag checked yay - 2 of 2 scans match",
        "waitingForConfirmation": "waiting for an admin to say yes",
        "confirmationExpiresIn": "u have this long to confirm: {{time}}",
        "enrollmentExpiresIn": "u have this long to scan: {{time}}",
        "capturedAlias": "alias i got: {{value}}",
        "cancelEnrollment": "stop adding it",
        "addCredentialTitle": "add {{type}} - {{user}}",
        "addTagTitle": "add tag - {{user}}",
        "linkAliasTitle": "link alias - {{name}}",
        "enrollHelp": "opens 3 minutes of enrolling on da managed alarm panel u picked. da next {{event}} gets linked to this user",
        "tagEnrollHelp": "starts tag enrolling step by step. scans rn r just for setup, they wont arm or disarm da alarm. scan da same tag twice, then confirm pls",
        "linkAliasHelp": "this links a new reader alias to da tag u picked. who it is n what it can do stay da same",
        "fingerprintCompletion": "finishing da fingerprint",
        "rfidScan": "RFID tag scan",
        "selectPanel": "pick a managed alarm panel...",
        "defaultHaTagReader": "da usual Home Assistant tag reader",
        "labelOptional": "label (if u want)",
        "fingerprintLabelHelp": "a cute name for this saved fingerprint",
        "rfidLabelHelp": "a cute name for this saved tag",
        "tagIdentityLabelHelp": "a cute name for this tag, same on every reader",
        "startEnrollment": "start adding",
        "startTagEnrollment": "start adding a tag",
        "starting": "starting...",
        "confirmTagTitle": "confirm da new tag",
        "confirmTagHelp": "confirm da checked tag alias {{value}} pls. real tag IDs r never shown or saved in this panel",
        "confirmTag": "confirm tag",
        "confirming": "confirming...",
        "tagProtection": "tag protection",
        "compositeProtected": "UID + NDEF, so safe",
        "compositeProtectedHelp": "da strict check needs da same hardware UID n all da NDEF content in order, on a PN532 reader",
        "uidOnlyLegacy": "just UID · weaker",
        "uidOnlyLegacyHelp": "this old key only checks da hardware UID, so someone could copy it 0.o scan it twice with a PN532 reader to upgrade it",
        "compositeEnrollmentHelp": "this PN532 reader will save a strict UID + full NDEF fingerprint after two scans that match",
        "uidOnlyEnrollmentWarning": "this reader cant check NDEF! da tag will be UID only, so its easier to copy",
        "tagDetails": "safe tag details",
        "haUuidPresent": "has a Home Assistant tag UUID",
        "haUuidAbsent": "no Home Assistant tag UUID",
        "uidStage": "hardware UID",
        "ndefStage": "NDEF stuff",
        "haUuidStage": "Home Assistant UUID",
        "notRequired": "dont need it",
        "confirmTagFailed": "couldnt confirm da new tag T_T",
        "confirmErrors": {
          "invalid_admin_pin": "that admin PIN didnt work. da checked tag is still waiting for u",
          "config_lock_required": "need config lock authorization pls",
          "enrollment_not_found": "this session is gone T_T start adding again pls",
          "enrollment_not_verified": "scan da same tag twice b4 confirming pls",
          "enrollment_expired": "too slow, tag scan time ran out. start again pls",
          "confirmation_expired": "too slow, confirm time ran out. start again pls",
          "credential_missing": "da checked lil key isnt here anymore. start again pls",
          "credential_already_assigned_same_user": "this bestie already has this tag silly",
          "credential_already_assigned_other_user": "another RUBISE bestie already has this tag. remove or move it b4 adding it again",
          "user_not_found": "that bestie is gone T_T",
          "reader_not_found": "that tag reader is gone T_T",
          "reader_disabled": "that tag reader is napping",
          "storage_failed": "couldnt save da lil key. da checked tag is still here, try again pls",
          "instance_reloaded": "RUBISE Home Alarm reloaded so i stopped adding it. start again pls"
        },
        "revokeAliasTitle": "revoke da tag alias",
        "revokeAliasHelp": "revoking {{value}} turns this alias off but keeps da records n who da tag is",
        "deleteAliasTitle": "delete da tag alias",
        "deleteAliasHelp": "deleting {{value}} takes this alias away from da tag. pick revoke if u still wanna see it as disabled",
        "removeRfidTitle": "remove da RFID tag",
        "removeFingerprintTitle": "remove da fingerprint",
        "removeHelp": "this removes {{name}}. for a fingerprint, it also gets deleted from da real reader first, then from here",
        "removing": "removing...",
        "cancelTitle": "stop adding da lil key",
        "cancelHelp": "cancelling from da same session usually doesnt need an admin PIN. if it asks for one, put it here n try again",
        "adminPinOptional": "admin PIN (if u want)",
        "cancelling": "cancelling...",
        "enrollmentErrors": {
          "wrong_reader": "scan it on da reader u picked, silly",
          "wrong_source": "scan it from da kind of source u picked",
          "reader_enrollment_disabled": "this reader isnt allowed to add lil keys",
          "credential_value_missing": "that scan had no tag value i can use",
          "enrollment_mismatch": "da second scan didnt match da first. scan da same tag again pls",
          "ndef_unavailable": "da reader couldnt read da NDEF msg this lil key needs",
          "ndef_malformed": "da NDEF on this tag is all broken 0.o",
          "ndef_too_large": "da NDEF msg is bigger than da 2 KiB safety limit, too chonky",
          "reader_cannot_verify_composite": "this reader cant check a composite tag. use a PN532 reader w new RUBISE firmware pls",
          "ha_tag_uuid_invalid": "da NDEF msg has a Home Assistant tag UUID that isnt valid",
          "scans_do_not_match": "da two fingerprint scans didnt match, so i saved nothing. try da same finger again n move it a lil between scans",
          "image_too_messy": "too blurry! clean da sensor, move ur finger n try again pls",
          "features_not_found": "couldnt see enough of ur fingerprint. move ur finger n try again pls",
          "invalid_slot": "da module said no to that fingerprint slot. refresh da saved slots n try again",
          "storage_write_failed": "da module couldnt save da fingerprint. check da module n try again",
          "sensor_error": "da fingerprint sensor said no. check its connection n try again",
          "device_failed": "da fingerprint module couldnt finish T_T",
          "fingerprint_slot_owned": "dis fingerprint already belongs to a RUBISE bestie. nothing changed",
          "wrong_reader_named": "dat scan came from {{reader}}. scan on da reader u picked, or cancel n pick {{reader}} instead",
          "wrong_reader_disabled": "dat scan came from {{reader}} but its napping. cancel, enable {{reader}} in reader bindings, den add it again n pick it",
          "credential_used_by_action_tag": "this tag already runs actions, so it cant be a personal tag"
        },
        "tagReaderChoiceHelp": "pick da reader ur gonna scan on. start enrolling, then scan da tag twice",
        "tagScanFirst": "scan da tag on da reader u picked",
        "tagReviewHelp": "check if its all right, then start enrolling n scan da tag twice on this reader",
        "tagEnrolled": "tag added yay",
        "rfidEnrolled": "RFID lil key added yay",
        "fingerprintEnrolled": "fingerprint added yay",
        "enrollmentFailed": "didnt finish adding it",
        "enrollmentEnded": "stopped adding: {{reason}}",
        "panelScannerGroup": "alarm panel scanner",
        "panelScannerBusy": "{{panel}} (busy)",
        "panelScannerHelp": "da panel shows da persons name n saves da next QR code, barcode or NFC tag it sees. just one scan :3",
        "copyNote": "ppl can copy printed QR codes n barcodes! only use them where thats ok",
        "panelScanTitle": "scan on an alarm panel",
        "panelScanWaiting": "waiting for a scan on {{panel}}...",
        "panelScanRegistered": "got it: {{value}}",
        "panelScanSameUser": "this bestie already has this code or tag",
        "panelScanOtherUser": "this code or tag already belongs to someone else. i changed nothing",
        "panelScanExpired": "nobody scanned anything in time",
        "panelScanCancelled": "stopped asking for a scan",
        "panelScanAction": "scan on alarm panel",
        "panelScannerChoose": "or scan w an alarm panel tablet:",
        "panelScanHold": "{{panel}} is asking to scan for {{user}} now. hold da QR code, barcode or NFC tag to its camera or NFC reader",
        "panelScanHelp": "save a QR code, barcode or NFC tag with da camera or NFC reader of a tablet that runs da RUBISE app as an alarm panel. just one scan! admins can also do it in da RUBISE app, under Tools → Tags",
        "panelScanNoPanels": "no alarm panel connected yet. give a tablet da alarm panel role in da RUBISE app n u can scan w it here"
      },
      "absence": {
        "open": "away...",
        "manage": "away stuff...",
        "badge": "away",
        "badgeUntil": "away til {until}",
        "dialogTitle": "{name} is away",
        "explain": "mark someone as away when theyre not home, like on a trip. everything comes back by itself when its over",
        "effectAlerts": "their phones get no alarm notifs!",
        "effectDeparture": "phone departure ignores them. their own departure rules pause, n they never block or slow down arming for da others",
        "effectSos": "SOS n duress alerts still reach them if theyre an SOS recipient",
        "effectApp": "they can still open da app, see da alarm n use their PIN",
        "untilDate": "til a date n time",
        "until": "away til",
        "untilTurnedOff": "til someone ends it",
        "pinHelp": "u need an admin PIN to start, change or end an absence",
        "pinRequired": "type an administrator PIN pls",
        "untilInvalid": "pick a real date n time pls",
        "untilPast": "da end has to be in da future, silly",
        "noAdminWarning": "every administrator would be away! nobody would get security alerts like wrong PIN tries",
        "start": "mark as away",
        "update": "save changes",
        "end": "theyre back yay",
        "saveFailed": "couldnt save that theyre away T_T",
        "badgeOnHold": "away · on hold",
        "householdOnHold": "then da whole house would be away, so away goes on hold. everyone keeps getting alarm alerts, them too, til one person is back. if ur all going on a trip, arm away or vacation instead",
        "householdUncovered": "then da whole house would be away n da household safeguard is off, so nobody gets told if da alarm goes off! if ur all going on a trip, arm away or vacation instead",
        "onHoldNow": "da whole house is marked away, so away is on hold. everyone gets alarm alerts til one person is back",
        "householdUncoveredNow": "da whole house is marked away n da household safeguard is off! nobody gets told if da alarm goes off",
        "safeguardTitle": "besties who r away",
        "safeguardExplain": "only ppl can mark someone away, i never do it. household safeguard: if everyone w a phone or notif target in RUBISE is away, away goes on hold n everyone keeps getting alarm alerts. u need an administrator PIN to change this",
        "safeguardOn": "household safeguard is on",
        "safeguardOff": "household safeguard is off",
        "safeguardTurnOn": "turn da household safeguard on",
        "safeguardTurnOff": "turn da household safeguard off",
        "safeguardOffWarning": "if this is off n u mark everyone away, nobody gets told when da alarm goes off!"
      },
      "pinRule": "a PIN has 4 to 10 digits",
      "guestCannotDisarm": "a guest can arm but not disarm. pick bestie if they need to come in while da alarm is on"
    },
    "sos": {
      "title": "SOS / Duress help",
      "description": "silent duress, panic stuff, emergency only sources, incident notifs n SOS events for other automations",
      "status": {
        "disabled": "napping",
        "ready": "ready uwu",
        "active": "active incident",
        "acknowledged": "i saw it"
      },
      "profiles": {
        "duress": "duress",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "silent duress shh",
        "loudPanic": "loud panic, AAA",
        "incidentOnly": "just an incident",
        "triggerAlarm": "trigger da alarm",
        "silentDuressDescription": "da normal alarm looks calm, but i secretly make an emergency incident n tell da ppl u trust",
        "loudPanicDescription": "makes an emergency incident everyone can see n sends emergency notifs. u can add sirens or emergency actions",
        "incidentOnlyDescription": "makes an SOS/Duress incident n tells ppl, but da alarm state stays da same",
        "triggerAlarmDescription": "makes an SOS/Duress incident n triggers da alarm da normal way",
        "silent_duress": {
          "label": "silent duress shh",
          "description": "da normal alarm looks calm, but i secretly make an emergency incident n tell da ppl u trust"
        },
        "loud_panic": {
          "label": "loud panic, AAA",
          "description": "makes an emergency incident everyone can see n sends emergency notifs. u can add sirens or emergency actions"
        },
        "incident_only": {
          "label": "just an incident",
          "description": "makes an SOS/Duress incident n tells ppl, but da alarm state stays da same"
        },
        "trigger_alarm": {
          "label": "trigger da alarm",
          "description": "makes an SOS/Duress incident n triggers da alarm da normal way"
        }
      },
      "behavior": {
        "title": "how it acts",
        "guideTitle": "how it acts"
      },
      "fields": {
        "clearAtPanelHelp": "a duress or SOS PIN starts an incident, n a normal PIN on a real panel ends it, no matter what u pick here",
        "enabled": "turn on SOS / Duress",
        "enabledHelp": "lets emergency PINs, sources u set up, card gestures n hardware panels start SOS / Duress incidents",
        "defaultDuressBehavior": "what duress does normally",
        "defaultDuressBehaviorHelp": "silent duress keeps da alarm looking calm while ur trusted ppl get told",
        "defaultSosBehavior": "what SOS does normally",
        "defaultSosBehaviorHelp": "loud panic is for when u really wanna call for help. it can trigger da alarm too if u set it",
        "blockAudibleDuringDuress": "keep automations quiet during duress",
        "blockAudibleDuringDuressHelp": "while a duress incident is active, automations skip loud stuff like sirens, speakers n spoken msgs. lights, webhooks n notifs still run. if u turn this off, an automation could sound a siren n show that someone asked for help",
        "unknownSoundTitle": "RUBISE cant tell if these steps make noise",
        "unknownSoundBody": "these automation steps keep running during duress. if one uses a siren or speaker, it could give away that someone asked for help! check each one n remove any step that makes noise",
        "unknownSoundMore": "n {{count}} more",
        "includeDuressDetailsInEvents": "put duress details in events",
        "includeDuressDetailsInEventsHelp": "off by default, so Home Assistant events, MQTT n ESPHome nodes just see a normal silent SOS. only turn it on for private monitoring pls: anything listening to Home Assistant events or MQTT could then see that duress was used. “SOS cleared” reactions never run for a duress incident, even with this on"
      },
      "incident": {
        "title": "incident status rn",
        "none": "no active SOS incident",
        "activeTitle": "emergency incident active!! help",
        "acknowledgedTitle": "someone acknowledged da emergency incident",
        "started": "started {{time}}",
        "acknowledgedBy": "acknowledged by {{actor}} at {{time}}",
        "acknowledgeHelp": "this says an admin saw da incident. it stays active til someone clears it",
        "acknowledgeDialogHelp": "put an admin PIN or an SOS incident control PIN thats on to acknowledge this incident",
        "acknowledgeAdminPinHelp": "put an admin PIN or an SOS incident control PIN thats allowed to acknowledge incidents",
        "source": "from {{source}}",
        "clearHelp": "clearing stops da repeat notifs n saves who fixed da emergency",
        "clearAdminPinHelp": "put an admin PIN or an SOS incident control PIN thats allowed to clear incidents"
      },
      "pins": {
        "title": "PIN settings",
        "duressTitle": "duress PIN",
        "duressDescription": "for when someone forces u to disarm da alarm. it can look like a normal disarm while ppl u trust get told silently n a duress incident is saved",
        "duressDefaultPin": "default duress PIN: {{pin}}",
        "sosTitle": "SOS PIN",
        "sosDescription": "for when u need help now! it can make a loud panic, trigger da alarm or just make an emergency incident, depends what u pick",
        "sosDefaultPin": "default SOS PIN: {{pin}}",
        "incidentControlSection": "incident control",
        "incidentControlTitle": "SOS incident control PIN",
        "incidentControlDescription": "an extra PIN to acknowledge or clear an active SOS/Duress incident from da normal alarm keypad. it does not trigger SOS! it only works while an SOS/Duress incident is active",
        "incidentControlDefaultPin": "default SOS incident control PIN: {{pin}}",
        "incidentControlMode": "when someone types this PIN",
        "incidentControlModeHelp": "pick what this PIN does while an SOS/Duress incident is active",
        "incidentControlModeHelpAcknowledgeThenClear": "da first time acknowledges da active incident n pauses reminders. da second time clears it",
        "incidentControlModes": {
          "disabled": "do nothing / off",
          "acknowledge": "acknowledge da incident",
          "clear": "clear da incident",
          "acknowledgeThenClear": "acknowledge first, clear da second time"
        },
        "defaultPinHelp": "pls change this PIN b4 u count on emergency mode. default emergency PINs have to be changed or confirmed b4 u turn it on",
        "defaultWarning": "default emergency PINs r easy to guess! change da duress PIN, SOS PIN n SOS incident control PIN b4 u count on SOS / Duress, or tick \"i get it\" to use da default PINs for testing",
        "confirmDefaultPin": "i get it, default emergency PINs r ok",
        "adminPinDialogHelp": "put ur admin PIN to say ok to this emergency PIN change",
        "newDuressPin": "new duress PIN",
        "newSosPin": "new SOS PIN",
        "newIncidentControlPin": "new SOS incident control PIN",
        "defaultPinChanged": "default PIN is changed, yay",
        "offWarning": "SOS / Duress is off so these PINs don't do anything yet"
      },
      "notifications": {
        "title": "notifs n escalation",
        "severity": "how bad is it",
        "severityHelp": "how SOS/Duress notifs get sent, with da sound, vibration n volume rules of each gadget",
        "volumeOverrideTitle": "be loud no matter what",
        "volumeOverrideHint": "u set this for each gadget in lil notifs > gadgets",
        "openDevices": "see notif gadgets",
        "repeatUntil": "keep telling me",
        "repeatUntilHelp": "when da emergency reminders stop",
        "repeatInterval": "repeat every (secs)",
        "repeatIntervalHelp": "at least 30 seconds. default is 300 seconds",
        "groupsHelp": "notif groups that get told about SOS / Duress incidents",
        "devicesHelp": "gadgets that get told directly about SOS / Duress incidents",
        "peopleLabel": "who to tell",
        "peopleHelp": "everyone gets told on every phone thats theirs. a phone with both apps gets told once, thru da RUBISE app",
        "personNoPhone": "no phone yet. give them one in besties",
        "noPeople": "no awake besties yet. add some in besties",
        "moreTargets": "more targets",
        "moreTargetsCount": "more targets ({{count}} picked)",
        "moreTargetsHelp": "notif groups n single phones, if u dont wanna go by person",
        "volumeOverrideCompanionHint": "only for Companion app phones, u set it per gadget in lil notifs > gadgets. RUBISE app phones use da alarm sound from da app"
      },
      "acknowledgement": {
        "title": "what acknowledge does",
        "description": "acknowledge means someone saw da incident. it doesnt clear da emergency by itself!",
        "stopReminders": "acknowledge stops da reminders",
        "stopRemindersHelp": "on by default. da incident stays active, but reminders stop after someone acknowledges it",
        "stopEscalation": "acknowledge stops escalation",
        "stopEscalationHelp": "off by default. leave escalation on unless acknowledging is really enough to stop it for u",
        "sendConfirmation": "tell ppl when its acknowledged",
        "sendConfirmationHelp": "tell da gadget that acknowledged da incident how it went, when actionable confirmations r on",
        "requirePin": "need a PIN to acknowledge",
        "requirePinHelp": "when its on, acknowledging from this panel needs an admin PIN or an SOS incident control PIN thats on"
      },
      "repeat": {
        "never": "dont repeat",
        "acknowledged": "til someone acknowledges",
        "cleared": "til its cleared"
      },
      "readiness": {
        "title": "ready for an emergency?",
        "description": "go thru this b4 u count on SOS / Duress in a real emergency. its just a guide, da backend still checks all da security rules",
        "readyBadge": "ready uwu",
        "warningBadgeOne": "1 thing",
        "warningBadgeMany": "{{count}} lil things",
        "summaryReady": "da main SOS / Duress settings look ready",
        "summaryWarningOne": "look at 1 thing b4 u count on this",
        "summaryWarnings": "look at {{count}} things b4 u count on this",
        "privacyTitle": "silent duress stays secret",
        "privacyDesc": "silent duress keeps da normal alarm looking calm. admin/config pages can still show incidents for safety n da audit",
        "systemEnabledTitle": "SOS / Duress is on",
        "systemEnabledDesc": "emergency PINs, sources, gestures n panel intents can make incidents",
        "systemDisabledTitle": "SOS / Duress is off",
        "systemDisabledDesc": "emergency signals wont make SOS / Duress incidents til u turn this on!",
        "duressReadyTitle": "duress PIN is ready",
        "duressReadyDesc": "da duress PIN is on n isnt da default emergency PIN",
        "duressDefaultTitle": "duress PIN is still da default",
        "duressDefaultDesc": "change da duress PIN, or say da default is ok, b4 u use this for real",
        "duressDisabledTitle": "duress PIN is off",
        "duressDisabledDesc": "u cant signal duress w a PIN rn. other emergency sources still work if theyre on",
        "sosReadyTitle": "SOS PIN is ready",
        "sosReadyDesc": "da SOS PIN is on n isnt da default emergency PIN",
        "sosDefaultTitle": "SOS PIN is still da default",
        "sosDefaultDesc": "change da SOS PIN, or say da default is ok, b4 u use this for real",
        "sosDisabledTitle": "SOS PIN is off",
        "sosDisabledDesc": "u cant call for help w da SOS PIN rn. other emergency sources still work if theyre on",
        "notificationsReadyTitle": "notifs r here",
        "notificationsReadyDesc": "SOS / Duress can use ur normal notifs n gadget rules",
        "notificationsDisabledTitle": "notifs r napping",
        "notificationsDisabledDesc": "i can still save emergency incidents, but da notifs might not reach anyone!",
        "targetsReadyTitle": "picked who gets told",
        "targetsReadyDesc": "da groups or gadgets u picked will get SOS / Duress notifs",
        "targetsMissingTitle": "SOS / Duress has nobody to tell",
        "targetsMissingDesc": "pick at least one notif group or gadget so ppl u trust get told",
        "testReadyTitle": "tested lately",
        "testReadyDesc": "theres an SOS / Duress test from da config panel in da audit log",
        "testMissingTitle": "no test lately",
        "testMissingDesc": "send a test incident after u set targets n how gadgets get it",
        "repeatReadyTitle": "reminders r on",
        "repeatReadyDesc": "i keep reminding while an incident is active, til da stop rule u picked",
        "repeatOffTitle": "reminders r off",
        "repeatOffDesc": "emergency notifs only go out once, unless smth else happens to da incident",
        "clearProtectedTitle": "need admin PIN to clear",
        "clearProtectedDesc": "an admin has to confirm b4 an active incident is cleared",
        "clearUnprotectedTitle": "no admin PIN to clear",
        "clearUnprotectedDesc": "anyone on this panel can clear incidents w/o an admin PIN!",
        "sourcesReadyTitle": "emergency sources r set up",
        "sourcesReadyDesc": "at least one special sensor or hardware source can make incidents",
        "sourcesMissingTitle": "no emergency sources yet",
        "sourcesMissingDesc": "thats ok if u only use emergency PINs or card gestures",
        "warningBadgeMany_one": "{{count}} lil thing",
        "summaryWarnings_one": "look at {{count}} thing b4 u count on this"
      },
      "testing": {
        "title": "test it n see who gets it",
        "summary": "see who gets told n send a test incident on purpose",
        "description": "do this b4 u count on SOS / Duress. tests go in da audit log but r marked as config panel tests",
        "severity": "how bad is it",
        "targets": "gets told",
        "repeat": "how it repeats",
        "lastTest": "last test",
        "noLastTest": "no test incident yet",
        "lastTestBadge": "tested",
        "noTestBadge": "not tested",
        "noTargets": "nobody picked yet",
        "moreTargets": "+ {{count}} more hehe",
        "deliveryTitle": "how gadgets get it",
        "deliveryDesc": "SOS / Duress uses ur normal notifs, w each gadgets own sound, vibration, language n volume override",
        "confirm": "this sends real notifs to everyone who gets SOS / Duress incidents n makes a test incident! clear it when ur done pls",
        "send": "send da test"
      },
      "escalation": {
        "summary": "SOS / Duress escalation is set in lil notifs. it only runs if da incident is still active after da escalation delay",
        "openSettings": "see escalation settings"
      },
      "sources": {
        "title": "emergency sources",
        "description": "special sensors n hardware that can make SOS / Duress incidents w/o being normal alarm controls",
        "addTitle": "add emergency source",
        "editTitle": "edit emergency source",
        "profile": "profile",
        "behavior": "how it acts",
        "participation": "does it help da alarm",
        "emergencyOnly": "only for emergencies",
        "alsoAlarmSensor": "also an alarm sensor",
        "emergencyOnlyHelp": "emergency only sources go to a hidden SOS zone that doesnt trigger da normal alarm. only pick also-alarm-sensor if it should count in normal alarm modes too"
      },
      "haEvents": {
        "title": "Home Assistant events",
        "description": "SOS/Duress incidents send Home Assistant events too, so u can make automations outside RUBISE Home Alarm",
        "expand": "show event names"
      },
      "actions": {
        "acknowledge": "i saw it",
        "clearIncident": "clear da incident",
        "setDuressPin": "set da duress PIN",
        "setSosPin": "set da SOS PIN",
        "setIncidentControlPin": "set da SOS control PIN",
        "addSource": "add a source",
        "testDuress": "test a duress incident",
        "testSos": "test an SOS incident"
      },
      "recent": {
        "title": "latest incidents",
        "description": "latest SOS/Duress stuff for a quick look. audit records stay even if u clear this list",
        "displayWindow": "how far back to show",
        "displayWindowHelp": "how long cleared incidents stay in this list. it doesnt delete da records",
        "displayWindow7": "7 days",
        "displayWindow14": "14 days",
        "displayWindow30": "30 days",
        "displayWindowAll": "all of em",
        "clear": "clear latest incidents",
        "clearConfirmTitle": "clear latest incidents?",
        "clearConfirmBody": "this only hides cleared incidents from da SOS / Duress list. audit records n alarm history stay",
        "empty": "no incidents lately, phew",
        "emptyAfterClear": "cleared incidents r still in da audit history"
      },
      "incidents": {
        "duressCreated": "duress incident created",
        "sosCreated": "SOS incident created",
        "cleared": "SOS incident cleared",
        "acknowledged": "SOS incident acknowledged",
        "event": "SOS / Duress event",
        "testIncident": "test incident",
        "sourceLine": "from {{source}}",
        "actorLine": "from: {{source}} · by: {{actor}}",
        "acknowledgeAdminPinHelp": "put an admin PIN or an SOS incident control PIN thats allowed to acknowledge incidents",
        "clearAdminPinHelp": "put an admin PIN or an SOS incident control PIN thats allowed to clear incidents",
        "statusCreated": "awake n happy",
        "statusAcknowledged": "i saw it",
        "statusCleared": "all clear yay",
        "statusHeldBack": "kept quiet, shh"
      },
      "audit": {
        "sos_triggered": "incident created",
        "sos_cleared": "incident cleared",
        "sos_acknowledged": "incident acknowledged",
        "sos_pin_changed": "SOS PIN changed",
        "duress_pin_changed": "duress PIN changed",
        "ack_clear_pin_changed": "SOS incident control PIN changed",
        "sos_acknowledged_by_incident_control_pin": "incident acknowledged w da SOS incident control PIN",
        "sos_cleared_by_incident_control_pin": "incident cleared w da SOS incident control PIN",
        "sos_incident_control_pin_rejected": "SOS incident control PIN rejected",
        "sos_notification_action_rejected": "SOS notif action rejected",
        "sos_clear_policy_changed": "clear rules changed",
        "sos_audible_action_blocked": "kept an automation step quiet during duress"
      },
      "errors": {
        "pinMin6": "emergency PIN needs at least 6 digits",
        "pickSource": "pick a managed emergency source first pls",
        "confirmDefaultDuressPin": "change da duress PIN or tick \"i get it\" b4 u turn it on",
        "confirmDefaultSosPin": "change da SOS PIN or tick \"i get it\" b4 u turn it on",
        "confirmDefaultIncidentControlPin": "change da SOS incident control PIN or tick \"i get it\" b4 u turn it on"
      },
      "recipients": {
        "title": "who gets told",
        "noOneElse": "nobody else would get told! add another phone or person pls",
        "noOneElseHelp": "u can still save! if u live alone, sirens or automations can do it",
        "affected": "affects: {{ways}}",
        "checking": "checking who gets told...",
        "unavailable": "couldnt check who gets told T_T",
        "unavailableHelp": "this doesnt promise that anyone would get told",
        "nobodyElse": "nobody else",
        "viaEscalation": "{{name}} (later, if its not cleared)",
        "noWays": "theres no way to start SOS yet!",
        "phoneWay": "SOS button on {{name}}",
        "pill": "see who gets told",
        "personNoPhone": "{{name}} has no phone that can get alerts!",
        "personDisabled": "{{name}} is napping or gone"
      },
      "guide": {
        "howItEnds": "to end an incident, type a normal PIN on a wall panel or keypad, even if da alarm already says disarmed",
        "open": "guided setup",
        "stepOf": "step {{step}} of {{total}}: {{title}}",
        "stepStart": "how it starts",
        "stepAction": "what it does",
        "stepWho": "who gets told",
        "stepTest": "safe test",
        "testHelp": "this sends a test notif to these phones. no siren, no alarm, no incident",
        "testSend": "send da test",
        "checkReceipts": "check who got it",
        "sent": "sent",
        "received": "got it yay",
        "unknown": "not sure yet",
        "failed": "didnt get it T_T",
        "cooldown": "wait a few secs n try again pls",
        "testFailed": "couldnt send da test T_T"
      }
    },
    "escalation": {
      "title": "escalation",
      "description": "tell more ppl if an alarm or SOS incident isnt sorted out. da usual targets get told right away like b4, escalation targets only after da delay",
      "enabled": "turn on escalation",
      "delayValue": "{{seconds}}s delay",
      "delay": {
        "label": "escalate after",
        "default": "usually 600 secs (10 mins). no less than 60 secs"
      },
      "targets": "escalation targets",
      "targetsHelp": "pick extra notif groups or gadgets that only get told when it escalates",
      "targetCount": "{{count}} targets",
      "groups": "notif groups",
      "devices": "single gadgets",
      "severity": "how bad is it",
      "fireEvent": "send a Home Assistant event",
      "eventName": "event name",
      "eventHelp": "big brain automations can listen for this Home Assistant event",
      "stopWhenAcknowledged": "stop when acknowledged",
      "alarm": {
        "title": "alarm escalation!! >_<",
        "description": "escalate if da alarm is still triggered after da delay",
        "flowHelp": "ur normal alarm targets get told right away. escalation targets only get told if da alarm is still active after da delay"
      },
      "sos": {
        "title": "SOS / Duress escalation",
        "description": "escalate if an SOS or duress incident is still active after da delay",
        "flowHelp": "ur normal SOS targets get told right away. escalation targets only get told if da incident is still active after da delay"
      },
      "repeat": {
        "enabled": "repeat escalation",
        "interval": "repeat every",
        "maxRepeats": "repeat at most",
        "maxRepeatsHelp": "0 means keep going til da alarm or incident is over"
      },
      "warning": {
        "title": "careful w escalation pls",
        "body": "escalation can tell more ppl or start other automations if an alarm or SOS incident isnt sorted out. test it n make sure everyone knows what da msg means",
        "silentDuress": "escalating silent duress can show more ppl or automations that theres an emergency! only escalate to targets u trust",
        "autoReset": "these modes reset da alarm before da delay ends, so it never escalates: {modes}. use a shorter delay, or turn off “reset itself after da timeout” for these modes!"
      },
      "test": {
        "alarmNotification": "test da alarm escalation notif",
        "sosNotification": "test da SOS escalation notif",
        "event": "send a test escalation event",
        "success": "escalation test sent yay",
        "failed": "escalation test failed T_T"
      },
      "history": {
        "alarmScheduled": "alarm escalation is coming up",
        "alarmCancelled": "alarm escalation cancelled",
        "alarmSent": "alarm escalation sent",
        "sosScheduled": "SOS escalation is coming up",
        "sosCancelled": "SOS escalation cancelled",
        "sosSent": "SOS escalation sent"
      },
      "events": {
        "alarmEscalated": "alarm escalated!!",
        "sosEscalated": "SOS escalated!!"
      },
      "errors": {
        "noTargets": "pick escalation targets or turn on da Home Assistant event pls",
        "invalidDelay": "escalation delay has to be at least 60 secs",
        "targetMissing": "one or more escalation targets r gone T_T"
      },
      "targetCount_one": "{{count}} target",
      "people": "ppl"
    },
    "modes": {
      "title": "alarm moods",
      "subtitle": "see what every armed mode guards, how long it waits n which lil sensors it leaves alone",
      "sharedZones": "shared w all da zones",
      "expand": "open up da mode",
      "collapse": "tuck da mode away",
      "summary": {
        "label": "modes in a nutshell",
        "modes": "alarm moods",
        "enabled": "modes that r on",
        "zonesUsed": "zones used",
        "customDelays": "ur own delays",
        "exceptions": "sensor exceptions"
      },
      "sections": {
        "identity": "who is dis mode",
        "identityHelp": "give it a name n pick if protected sensors trigger da alarm right away or start an entry delay",
        "protection": "what it guards",
        "timing": "tick tock stuff",
        "notifications": "alarm notifs",
        "notificationsHelp": "pick how serious it is when this mode triggers, n for da still triggered reminders later. entry delay n other notifs keep their own rules",
        "zoneDelays": "zone delays",
        "exceptions": "sensor exceptions",
        "impact": "what this changes",
        "impactHelp": "this counts sensors that could be protected with ur setup rn. if they r awake n ok gets checked when u use da mode"
      },
      "card": {
        "zoneCount": "{{count}} active zones",
        "sensorCount": "{{count}} lil sensors",
        "customDelayCount": "{{count}} of ur own delays",
        "exceptionCount": "{{count}} exceptions",
        "noProtectedZones": "not guarding any zones T_T",
        "noProtectedZonesHelp": "this mode has no zones to protect rn. it can arm, but normal zone sensors wont trigger it",
        "includesUnassigned": "includes sensors w no home",
        "unassignedWarning": "sensors w no zone r in here too! new or messy ones might affect this mode til u give them a normal zone",
        "emptyZone": "empty zone, so lonely",
        "noZonesConfigured": "no zones yet T_T make some b4 u count on this mode pls",
        "activateZoneForDelay": "turn on a zone in \"what it guards\" first, then u can give it its own delay",
        "noSensorsConfigured": "no sensors here to make exceptions for",
        "redundantException": "not in an active zone rn, but ill remember it for later",
        "alwaysOnSensor": "its in an always on zone, so it never sleeps",
        "potentiallyProtected": "sensors i might be guarding",
        "activeExceptions": "exceptions in active zones",
        "sensorCount_one": "{{count}} lil sensor",
        "exceptionCount_one": "{{count}} exception",
        "zoneCount_one": "{{count}} active zone"
      },
      "labels": {
        "disarmed": "disarmed, so chill",
        "armed_home": "armed home, comfy",
        "armed_away": "armed away, byee",
        "armed_night": "armed night, zzz",
        "armed_vacation": "armed vacation, yay",
        "armed_custom_bypass": "custom bypass",
        "triggered": "TRIGGERED!! >_<",
        "pending": "waiting owo",
        "arming": "arming, hold on...",
        "arming_home": "arming home, tee hee",
        "arming_away": "arming away, hurry!",
        "sos_triggered": "SOS / Duress triggered!!",
        "sos_cleared": "SOS / Duress cleared, phew"
      },
      "exitDelay": "exit delay, shoo shoo",
      "entryDelay": "entry delay, hurry!!",
      "triggerDelay": "trigger delay",
      "enabled": "mode is awake",
      "fields": {
        "modeLabel": "mode name",
        "modeLabelDescription": "give it a cute name for da panel n Smart Alarm Card. leave it empty n i use da normal one in ur language",
        "useTranslatedDefault": "use da normal name",
        "triggerType": "how it triggers",
        "triggerTypeDescription": "instant goes off right away! entry delay gives u time to disarm b4 da alarm goes off",
        "exitDelaySeconds": "exit delay (secs)",
        "exitDelayDescription": "how long u get to leave b4 this mode is armed, shoo shoo",
        "entryDelaySeconds": "how long u get to disarm after an entry delay zone goes off",
        "triggerTimeoutSeconds": "trigger timeout (secs)",
        "triggerTimeoutDescription": "how long da alarm can stay triggered b4 it resets itself",
        "autoResetAfterTimeout": "reset itself after da timeout",
        "autoResetDescription": "if this is off da alarm stays triggered til someone disarms it",
        "activeZonesAndDelays": "active zones",
        "excludedSensors": "sensor exceptions",
        "excludedSensorsDescription": "leave out single sensors only if picking zones isnt enough",
        "delay": "delay",
        "delayMinusOne": "same delay as da mode",
        "zoneDelayDescription": "pick which zones this mode guards :3"
      },
      "delays": {
        "title": "tick tock stuff",
        "edit": "set exit time, entry time n how long da alarm goes for",
        "exitDelay": "exit delay, shoo shoo",
        "entryDelay": "entry delay, hurry!!",
        "triggerTimeout": "trigger timeout",
        "autoReset": "reset itself after da timeout",
        "summary": "exit: {exit}s · entry: {entry}s · trigger timeout: {timeout}",
        "stayTriggeredUntilDisarmed": "alarm stays triggered til u disarm it",
        "untilDisarmed": "til u disarm"
      },
      "zoneDelays": {
        "title": "zone delays",
        "description": "give each zone its own lil entry delay",
        "sharedSensorHelp": "if a sensor is in more than one active zone, they all need da same delay. fix those zone delays b4 u save da mode pls",
        "edit": "edit zone delays",
        "useModeDefault": "same delay as da mode",
        "instant": "instant, zoom",
        "custom": "ur own delay",
        "customSeconds": "ur own delay in secs",
        "inactive": "not active, zzz",
        "summary": {
          "default": "same as da mode",
          "instant": "instant, zoom",
          "custom": "ur own delay: {seconds}s"
        },
        "validation": {
          "invalid": "gimme a delay in secs pls"
        }
      },
      "triggerTypes": {
        "instant": "instant, zoom",
        "entry": "entry delay, hurry!!"
      },
      "notificationSeverity": {
        "label": "how loud da alarm notifs r",
        "description": "this is for alarm triggered n still triggered reminder notifs when da incident starts in this mode. if u set delivery in da message editor, that one wins",
        "cardSummary": "notifs: {{severity}}",
        "options": {
          "device_default": "whatever da gadget likes",
          "info": "psst",
          "warning": "uh ohh",
          "critical": "critical!! >_<",
          "emergency": "EMERGENCY!!"
        },
        "help": {
          "device_default": "everyone gets it da way their own default notif mode says, unless msg editor says different",
          "info": "uses da info setting of each target",
          "warning": "uses da warning setting of each target",
          "critical": "uses da critical setting of each target. peek at da sound n volume overrides b4 u count on it",
          "emergency": "uses da emergency setting of each target. this can be da loudest one u set up"
        }
      },
      "openSensors": {
        "title": "open doors n windows",
        "description": "what RUBISE does if a door, window or other contact is open when u arm. it doesnt check motion sensors",
        "promptLabel": "when u arm from da Smart Alarm Card",
        "prompt": {
          "confirm": "ask me first",
          "confirmHelp": "shows u da open sensors n only arms after u pick arm anyway",
          "warn": "arm, then tell me",
          "warnHelp": "arms right away n shows u which sensors r open"
        },
        "armedLabel": "if smth is still open when da alarm arms",
        "armed": {
          "bypass": "bypass it til it closes",
          "bypassHelp": "da alarm arms, tells u its armed with open sensors, n ignores that sensor til it closes. then it protects like normal",
          "violation": "act like someone opened it!",
          "violationHelp": "an open entry sensor starts da entry delay n an open instant sensor triggers da alarm, like it just opened"
        },
        "unattendedNote": "schedules, phone departure, MQTT, NFC tags, HomeKit n Google cant ask u, so they arm n then tell u. app widgets n notif buttons do that too",
        "allowedTitle": "its ok if these r open",
        "allowedDescription": "contacts that can stay open in this mode, like ur bedroom door at night. i never tell on them, n theyre bypassed til they close",
        "notProtectedInMode": "not guarded in this mode",
        "noContacts": "no door, window or contact sensors set up yet"
      }
    },
    "zones": {
      "title": "comfy zones",
      "subtitle": "put ur sensors in comfy lil zones n see how each zone helps when ur armed",
      "addZone": "new comfy zone",
      "editZone": "fix up da zone",
      "noZones": "no zones yet T_T",
      "zoneName": "zone name",
      "zoneNameRequired": "da zone needs a name pls",
      "options": {
        "title": "how da zone acts"
      },
      "alwaysOn": {
        "label": "always on, never sleeps (24-hour)",
        "help": "sensors in this zone trigger da alarm right away, always, even when disarmed or in exit or entry delays. no mode can turn them off. use it for gas, water or tamper sensors that have to sound da siren",
        "warning": "careful!! da alarm, sirens n alarm reactions will go off day n night, even when ur home n disarmed. only add sensors that must always raise da alarm",
        "badge": "always on",
        "impact": "instant all da time, even when disarmed!"
      },
      "confirmation": {
        "label": "needs a second opinion",
        "help": "one sensor alone doesnt trigger da alarm. another one in this zone has to go off in time too. less false alarms from one silly sensor",
        "notWithAlwaysOn": "always on zones cant use this, they trigger right away",
        "window": "time to confirm",
        "note": "if just one sensor goes off its only written in history. a single door contact in this zone wont trigger da alarm by itself!",
        "needsTwo": "a second opinion needs at least two sensors in da zone, silly",
        "windowRange": "da confirm time has to be 10 to 600 secs",
        "badge": "second sensor within {seconds}s"
      },
      "deleteZone": "yeet da zone",
      "sensorsInZone": "sensors living here",
      "noSensorsDiscovered": "havent found any sensors yet",
      "assignedSensors": "sensors in here",
      "sensorCount": "{{count}} lil sensors",
      "unassignedDescription": "{{count}} sensors have no zone T_T",
      "noSensors": "no sensors in here, so empty",
      "emptyZoneHelp": "add sensors now or keep this zone ready for later",
      "modeCount": "{{count}} active modes",
      "entryDelayCount": "{{count}} w an entry delay",
      "notUsedByModes": "no arm mode thats on uses this zone T_T",
      "notUsedByModesShort": "no mode uses it",
      "modeImpact": "what it does to modes",
      "modeImpactHelp": "changing whats in this zone changes every enabled mode that protects it",
      "entryDelay": "entry delay, hurry!!",
      "instant": "instant, zoom",
      "customDelay": "{{seconds}} s, ur pick",
      "manageSensors": "move sensors around",
      "assignSensors": "gimme sensors",
      "reviewModes": "check da modes",
      "unassignedWarning": "these sensors hav no zone so they count in every arm mode. pick a comfy zone for each one pls",
      "unassignedEmpty": "every sensor i found has a home, yayyy",
      "unassignedHelp": "new sensors without a zone show up here",
      "sensorPickerHelp": "pick da sensors this zone protects. a sensor can be in more than one normal zone",
      "alsoBelongsTo": "also lives in {{zones}}",
      "zoneIdentity": "who is dis zone",
      "membershipWarning": "changing who lives here affects {{count}} modes that r on. check what they guard after u save pls",
      "overlapReview": {
        "title": "sharing sensors, u sure?",
        "body": "these sensors already live in another normal zone. check whats guarded b4 u save pls",
        "warning": "if any zone w a shared sensor is active, that sensor is guarded. one event only counts once, promise",
        "memberships": "zones: {{zones}}",
        "modes": "modes this might touch: {{modes}}",
        "delayConflictTitle": "make da zone delays match b4 saving",
        "delayConflict": "{{sensor}} has delays that fight each other in {{mode}}: {{zones}}",
        "confirm": "yea theyre sharing",
        "back": "go back"
      },
      "expand": "open up da zone",
      "collapse": "tuck da zone away",
      "summary": {
        "label": "zones in a nutshell",
        "zones": "comfy zones",
        "assigned": "sensors in here",
        "unassigned": "sensors w no home",
        "empty": "empty zones"
      },
      "emptyState": {
        "title": "make ur first comfy zone hihi",
        "body": "zones r lil groups of sensors that armed modes can guard. make one now, then put ur sensors in it"
      },
      "deleteDialog": {
        "title": "yeet da zone",
        "question": "yeet {{zone}}?? look what happens first pls",
        "sensors": "sensors that live nowhere else will have no zone",
        "modes": "modes that r on use this zone",
        "delays": "ur own delays that use it",
        "result": "da sensors r safe, i keep them! one only loses its home if it has no other normal zone. modes n timing stay da same",
        "confirm": "yeet da zone"
      },
      "builtin": {
        "entrance": "front door",
        "perimeter": "all around",
        "interior": "inside",
        "unassigned": "no home yet"
      },
      "sensorCount_one": "{{count}} lil sensor",
      "unassignedDescription_one": "{{count}} sensor has no zone T_T",
      "modeCount_one": "{{count}} active mode",
      "chooseZone": "pick a zone",
      "elsewhere": {
        "updated": "someone just changed dis zone somewhere else. da changes show here now too",
        "conflict": "dis got changed somewhere else too: {{changes}}. saving keeps ur version",
        "deleted": "dis zone got deleted somewhere else. close dis window to go on pls"
      },
      "alertOnlyMember": "just tells u for now: it pings u but doesn't set off da alarm. tick it to move it into this zone",
      "zoneNameTaken": "there is already a zone called \"{{name}}\". pick another name pls"
    },
    "sensorTypes": {
      "door": "door",
      "contact": "contact",
      "window": "window",
      "pir": "wiggles (PIR)",
      "motion": "wiggles",
      "rf": "RF signal",
      "remote": "remote / button",
      "vibration": "shaky shaky",
      "smoke": "smoke",
      "co": "carbon monoxide",
      "water": "water",
      "unknown": "idk owo",
      "camera": "camera, say cheese",
      "garage_door": "big garage door",
      "garage": "big garage door",
      "opening": "opening",
      "laser": "pew pew laser",
      "glass_break": "glass break",
      "tamper": "tamper, rude!",
      "gas": "gas",
      "moisture": "water leak",
      "leak": "water leak",
      "occupancy": "someones in here owo",
      "presence": "presence owo",
      "heat": "hot hot",
      "sound": "noises",
      "safety": "safety"
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge inside me",
      "externalRfBridge": "RF Bridge outside",
      "mqtt": "MQTT",
      "haEntity": "HA entity",
      "camera": "camera, say cheese",
      "custom": "ur way",
      "unknown": "idk owo",
      "unmanaged": "runs wild hehe"
    },
    "sensors": {
      "title": "lil sensors",
      "guidedTest": {
        "title": "guided alarm test",
        "subtitle": "check ur sensors, credentials, delays, notifs n outputs in a safe lil pretend session",
        "notReady": "cant start da test til da ready checks r ok",
        "waiting": "go wiggle a real sensor, im watching...",
        "events": "what i saw",
        "shadow": {
          "title": "just pretend! da real alarm stays disarmed",
          "body": "i only watch da sensors n credentials u picked. no entry delay, no alarm, no routines, no gadgets moving"
        },
        "errors": {
          "acknowledge": "say u get that its just pretend b4 u start pls",
          "popupBlocked": "ur browser blocked da print window. let Home Assistant open popups n try again pls"
        },
        "readiness": {
          "warningTitle": "psst, not quite ready",
          "alarm_not_disarmed": "disarm da alarm b4 da guided test pls",
          "alarm_transition_or_incident_active": "wait til da alarm is done changing or da incident is over",
          "sos_incident_active": "theres an active SOS or duress incident! take care of that b4 testing",
          "system_restore_active": "wait til da system restore is done pls",
          "session_already_active": "a guided test is already running silly",
          "credential_enrollment_active": "someones adding a credential rn, so credential results might get mixed up",
          "rf_pairing_active": "RF pairing is on rn, so sensor results might get mixed up"
        },
        "setup": {
          "session": "set up da test",
          "presets": "quick picks",
          "sessionType": "what kinda test",
          "name": "test name",
          "namePlaceholder": "my lil installation test",
          "duration": "how long",
          "mode": "pretend its this arm mode",
          "noMode": "no mode",
          "phases": "test steps",
          "zones": "comfy zones",
          "sensors": "lil sensors",
          "credentials": "credentials n readers",
          "credentialsHelp": "pick da real keys n readers u can use in da shadow session",
          "readers": "credential readers",
          "outputs": "notifs n outputs",
          "outputsHelp": "pick notifs n outputs to test if u want. notifs get sent for real. an output only runs after u confirm it n give an admin PIN",
          "notificationTarget": "who gets da test notif",
          "actionTargets": "action n siren targets",
          "acknowledge": "i get it, its a pretend test n da real alarm stays disarmed"
        },
        "presets": {
          "full_installation": "da whole house",
          "sensors": "every alarm sensor",
          "credentials": "credentials n readers",
          "notifications": "just notifs",
          "actions": "just sirens n actions"
        },
        "sessionTypes": {
          "full_installation": "da whole house",
          "selected_zones": "zones i pick",
          "selected_sensors": "sensors i pick",
          "post_maintenance": "checkup after fixing stuff",
          "failed_items_retest": "try da failed ones again"
        },
        "actions": {
          "run": "start a guided test",
          "sessions": "test sessions",
          "start": "start da test yay",
          "resume": "keep going",
          "pause": "lil break",
          "finish": "all done",
          "needsReview": "needs a peek",
          "inaccessible": "cant get to it",
          "skip": "skip",
          "retest": "test again",
          "rehearseDelays": "practice da delays, just pretend",
          "sendNotification": "send a test notif",
          "confirmOutput": "test {target} for real?? da gadget might switch, make noise or move. da alarm state wont change",
          "liveTitle": "real test of one thing",
          "liveWarning": "this one really turns on da gadget u picked! i need a yes n an administrator PIN. it never arms or disarms RUBISE",
          "adminPin": "administrator PIN",
          "testOutput": "test it for real",
          "none": "u didnt pick an action or siren for this session"
        },
        "confirm": {
          "finish": "all done w da guided test? ill make u a lil report",
          "finishIncomplete": "{{count}} sensors u picked r still not done. finish anyway n mark them as needing a look?",
          "cancel": "cancel da guided test? what i saw so far stays in da report"
        },
        "tabs": {
          "session": "test session",
          "reports": "reports"
        },
        "phases": {
          "walk_test": "sensor walkies",
          "delays": "check da delays",
          "credentials": "try da credentials",
          "notifications": "check da notifs",
          "actions": "check actions n outputs",
          "review": "last look"
        },
        "phaseHelp": {
          "walk_test": "set off each real sensor u picked. open n close da contacts, motion sensors just need one wave :3",
          "delays": "peek at da entry n exit times of this mode, no real countdown starts",
          "credentials": "show ur approved keys to their normal readers. we see da scan but no alarm action runs",
          "notifications": "peek at who gets told, n use da notif test if u wanna be sure it gets there",
          "actions": "peek at sirens, relays, MQTT, ESPHome n routine outputs. this shadow session doesnt turn them on",
          "review": "check da results, limits n what u still need to do b4 u finish da report"
        },
        "phaseResult": {
          "reviewed": "checked in pretend mode. u might still wanna try it for real",
          "inaccessible": "couldnt get to it safely this time"
        },
        "credentials": {
          "waiting": "boop a real credential on a reader. i write it down but nothing happens to da alarm"
        },
        "delays": {
          "mode": "pretend mode",
          "exit": "exit delay, shoo shoo",
          "entry": "entry delay, hurry!!",
          "trigger": "trigger delay",
          "noMode": "pick an arm mode when u make da session so u can practice its timing"
        },
        "notifications": {
          "none": "u didnt pick who gets notifs for this session"
        },
        "unknownReader": "idk this reader 0.o",
        "session": {
          "expires": "session ends {{value}}"
        },
        "metrics": {
          "total": "picked",
          "passed": "passed yay",
          "progress": "how far u r",
          "attention": "needs a hug",
          "credentials": "credentials i saw"
        },
        "status": {
          "waiting": "waiting owo",
          "in_progress": "doing it rn",
          "passed": "passed yay",
          "needs_review": "needs a peek",
          "skipped": "skipped",
          "inaccessible": "cant get to it",
          "recognized": "i know this one!",
          "denied": "denied, nuh uh",
          "starting": "starting...",
          "active": "awake n happy",
          "paused": "on a break",
          "completed": "all done yay",
          "cancelled": "cancelled",
          "expired": "expired",
          "failed": "failed T_T",
          "unavailable": "not here rn T_T",
          "idle": "not running, zzz"
        },
        "event": {
          "start": "test started",
          "pause": "test on a break",
          "resume": "test going again",
          "finish": "test finished yay",
          "cancel": "test cancelled",
          "sensor_observed": "saw a real sensor move",
          "credential_observed": "saw a credential",
          "observation_ignored": "ignored smth that wasnt safe",
          "out_of_scope_sensor_observed": "saw a sensor u didnt pick, no harm done",
          "phase_result": "wrote down how da step went",
          "needs_review": "marked da sensor for a look",
          "skip": "skipped da sensor",
          "inaccessible": "marked da sensor as cant get to it",
          "retest_sensor": "testing da sensor again"
        },
        "reports": {
          "empty": "no guided test reports yet",
          "json": "download JSON",
          "csv": "download CSV"
        }
      },
      "modern": {
        "title": "lil sensors",
        "subtitle": "everything about ur lil sensors: who they r, where they come from, zones, what they did n how they feel",
        "addSensor": "new lil sensor",
        "addFromHa": "add from Home Assistant",
        "addMqtt": "add an MQTT sensor",
        "addCustom": "add ur own sensor",
        "pairRf": "pair an RF sensor",
        "search": "find a sensor",
        "lastActivity": "last wiggle: {{value}}",
        "summary": {
          "label": "how da sensors r doing",
          "total": "sensors i look after",
          "enabled": "awake",
          "disabled": "napping",
          "unassigned": "no home yet",
          "alertOnly": "just tells u",
          "attention": "needs a hug"
        },
        "filters": {
          "source": "pick by where its from",
          "status": "pick by how it feels",
          "all": "all of em",
          "integrated_rf_bridge": "RF Bridge pals",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "camera": "camera, say cheese",
          "custom": "ur way",
          "unmanaged": "runs wild hehe",
          "event_mappings": "event mappings"
        },
        "status": {
          "all": "all moods",
          "enabled": "awake",
          "disabled": "napping",
          "alert_only": "just tells u",
          "unassigned": "no home yet",
          "needs_attention": "needs a hug"
        },
        "groups": {
          "count": "{{count}} lil things",
          "attention": "{{count}} need a hug",
          "integrated_rf_bridge": {
            "title": "RF Bridge sensors, da built in ones",
            "description": "paired sensors that belong to da built in RF Bridge"
          },
          "mqtt": {
            "title": "MQTT sensors",
            "description": "sensors that talk thru MQTT events or state topics"
          },
          "ha_entity": {
            "title": "Home Assistant entity sensors",
            "description": "Home Assistant entities da alarm listens to"
          },
          "camera": {
            "title": "camera sensors",
            "description": "stuff ur cameras notice, all in one place"
          },
          "custom": {
            "title": "ur own sensors",
            "description": "sensors u added by hand or from other integrations, RUBISE looks after them itself"
          },
          "unmanaged": {
            "title": "wild sensors",
            "description": "i saw these do stuff, but theyre not managed sensors yet"
          },
          "event_mappings": {
            "title": "outside event translator",
            "description": "turns ur own Home Assistant events into sensor activity i understand"
          },
          "count_one": "{{count}} lil thing"
        },
        "badges": {
          "alertOnly": "just tells u",
          "unassigned": "no home yet"
        },
        "health": {
          "healthy": "binding feels good",
          "available": "entity is here :3",
          "manual": "no auto binding",
          "missingBinding": "it needs a binding n its missing!",
          "sourceUnavailable": "cant find where it comes from T_T",
          "deviceIssue": "gadget needs a hug"
        },
        "details": {
          "identity": "who it is n what it does",
          "sourceBinding": "where it comes from",
          "zoneModes": "what it does to zones n modes",
          "participation": "does it help da alarm",
          "origin": "came from",
          "bindings": "bindings",
          "bindingHealth": "how da binding feels",
          "currentState": "how things r rn",
          "zone": "zone",
          "activeModes": "active in modes",
          "policy": "policy",
          "normalPolicy": "helps da alarm like normal"
        },
        "actions": {
          "configure": "set it up",
          "more": "more sensor thingies",
          "expand": "open up da sensor",
          "collapse": "tuck da sensor away",
          "openRf": "see RF Bridge pals",
          "openMqtt": "see MQTT magic",
          "openZones": "see comfy zones",
          "openModes": "see alarm moods",
          "openAlerts": "see sensor boops",
          "splitCameraChannel": "split it off",
          "channelSplit": "da detection has its own sensor now! give it a zone in zones pls",
          "addMapping": "add a mapping"
        },
        "empty": {
          "noMatchesTitle": "no sensors like that",
          "noMatches": "try another search or filter, or add a sensor for this source",
          "noUnmanaged": "no wild sensors match ur filters",
          "noMappings": "no outside event mappings match ur filters"
        }
      },
      "help": {
        "panelDescription": "look after ur sensors: who they r, where they come from, what they do for da alarm n if they r ok. works for RF, MQTT, Home Assistant n ur own integrations",
        "openAria": "open sensors help",
        "links": {
          "rf": "how RF sensors get owned",
          "mqtt": "how MQTT sensor links work",
          "ha": "how Home Assistant entity sensors work",
          "custom": "how ur own sensors work",
          "unmanaged": "peek at wild activity sources",
          "externalEvents": "how outside events get cleaned up"
        }
      },
      "managed": "sensors i look after",
      "unmanaged": "wild sensors",
      "integratedRfBridge": "built in RF Bridge sensors",
      "externalRfBridge": "outside RF Bridge sensors, for compat",
      "external": "outside sensors",
      "custom": "ur own sensors",
      "externalEventNormalization": "outside event translator",
      "addSensor": "new lil sensor",
      "promoteToManaged": "adopt it!",
      "resetStats": "reset da stats",
      "clearHistory": "poof da history",
      "inject": "pretend event",
      "reportStatistics": "report stats",
      "noCustomSensors": "none of ur own sensors yet. add one below, or adopt one n it shows up here",
      "unmanagedDescription": "{{count}} did stuff b4 but arent managed yet",
      "unmanagedHelp": "did stuff b4 but arent managed yet",
      "unmanagedBadge": "runs wild hehe",
      "lastSeen": "last seen",
      "sections": {
        "integratedRfBridge": "RF Bridge sensors, da built in ones",
        "integratedRfBridgeDesc": "sensors that came from pairing or importing in da built in RF Bridge",
        "mqtt": "MQTT sensors",
        "mqttDesc": "sensors that talk thru MQTT sensor_event payloads or their own MQTT state topic",
        "haEntity": "HA entity sensors",
        "haEntityDesc": "Home Assistant binary_sensor entities da alarm listens to",
        "custom": "ur own sensors",
        "customDesc": "sensors made by hand, for testing, as placeholders or from other integrations w no manager of their own",
        "unmanaged": "wild sensors",
        "unmanagedDesc": "sensors that did stuff b4 but arent managed",
        "externalNormalization": "outside event translator",
        "externalNormalizationDesc": "teach me ur own Home Assistant events! tell me which fields r da sensor ID, name, type, state n event"
      },
      "empty": {
        "noRfBridgeSensors": "no built in RF Bridge sensors yet. pair or import some in da RF Bridge tab",
        "noMqttSensors": "no MQTT sensors yet",
        "noHaEntitySensors": "no HA entity sensors yet. add one from cute gadgets -> alarm inputs",
        "noCustomSensors": "none of ur own sensors yet"
      },
      "warnings": {
        "rfBridgeDisabled": "da built in RF Bridge is off. ur RF sensors r still here for history, zones n settings, but i cant hear them live!",
        "mqttDisabled": "MQTT bridge is off. ur MQTT sensors r saved but wont get any MQTT updates!"
      },
      "details": {
        "genericMqttSensorEvent": "generic MQTT sensor_event source",
        "entity": "entity",
        "format": "format",
        "rfBridgeBinding": "RF Bridge binding",
        "sourceHint": "where from"
      },
      "origins": {
        "integratedRfBridge": "RF Bridge inside me",
        "externalRfBridge": "RF Bridge outside, compat",
        "external": "outside"
      },
      "fields": {
        "sensorId": "sensor ID",
        "sensorType": "sensor type",
        "sensorIdHelp": "only lowercase letters, digits n underscores",
        "sensorName": "sensor name",
        "displayName": "name everyone sees",
        "stateOverride": "force da state (if u want)",
        "stateOverrideHelp": "like \"open\", or leave it empty n i figure it out",
        "alarmStateOverride": "force da alarm state (if u want)",
        "alarmStateOverrideHelp": "leave it empty to use how da alarm is rn",
        "removeFromZones": "take it out of zones",
        "removeFromZonesHelp": "take this sensor out of every alarm zone its in",
        "removeFromHeatmap": "take it off da heatmap",
        "removeFromHeatmapHelp": "hide this sensor from da heatmap, normal activity history stays",
        "clearHistoryHelp": "deletes this sensors activity history n heatmap/stats forever!!",
        "eventType": "event type",
        "maps": "maps",
        "label": "label",
        "haEventType": "HA event type",
        "mqttPerSensorTopic": "state topic just for this sensor",
        "mqttGenericSensorEvent": "generic MQTT sensor_event topic",
        "mqttGenericSensorEventHelp": "this sensor listens on da shared MQTT sensor_event topic. da payload has to have this sensor ID",
        "activeOpenPayloads": "payloads for active/open",
        "inactiveClosedPayloads": "payloads for inactive/closed",
        "binarySensorEntityHelp": "only binary_sensor entities can be alarm inputs in this version"
      },
      "bindings": {
        "entityBindings": "entity bindings",
        "noBindings": "no bindings, it only hears RF events",
        "addBinding": "add a binding",
        "editBinding": "edit da binding",
        "addEntityBinding": "add an entity binding",
        "entityBinding": "entity binding",
        "mqttStateTopic": "MQTT state topic",
        "rfBridgeEvent": "RF Bridge event",
        "manualOnly": "only by hand",
        "enableBinding": "turn da binding on",
        "entityId": "entity ID",
        "activeStates": "active states (w commas in between)",
        "activeStatesHelp": "default: \"on\"",
        "mqttHelp": "MQTT links turn msgs from ur MQTT gadgets into home alarm sensor events",
        "topic": "topic",
        "topicHelp": "wildcards dont work in v1.1",
        "payloadFormatText": "text payload",
        "payloadFormatJson": "JSON payload",
        "qos": "QoS",
        "ignoreRetained": "ignore retained msgs",
        "ignoreRetainedHelp": "good idea! retained MQTT msgs usually shouldnt trigger alarms",
        "retainedCanTriggerAlarm": "let retained msgs trigger da alarm",
        "retainedCanTriggerAlarmHelp": "only turn this on if u know that old retained states can get played again",
        "openPayloads": "open payloads",
        "closedPayloads": "closed payloads",
        "activePayloads": "active payloads",
        "inactivePayloads": "inactive payloads",
        "wetPayloads": "wet payloads",
        "dryPayloads": "dry payloads",
        "detectedPayloads": "detected payloads",
        "clearPayloads": "clear payloads",
        "jsonSensorIdPath": "JSON path to da sensor ID",
        "jsonSensorIdPathHelp": "dot path for shared topics, like payload.id",
        "burstAndHealth": "repeats n check ins",
        "retriggerSeconds": "repeat window (secs)",
        "retriggerSecondsHelp": "da same active msg again in this time counts as one event. nice for RF sensors that send their code a few times",
        "autoClearSeconds": "clear itself after (secs)",
        "autoClearSecondsHelp": "for sensors that only talk when triggered: go back to clear after this time. skipped when da sensor says clear itself",
        "supervisionHours": "say its missing after (hours)",
        "supervisionHoursHelp": "if nothing comes in for this long, da sensor counts as silent n u get a notif. 0 or empty turns it off",
        "presetHealth": "da guided setup also did: {{fields}}",
        "jsonStatePath": "JSON path to da state",
        "jsonStatePathHelp": "needed in JSON mode, like state or payload.state",
        "jsonEventPath": "JSON path to da event",
        "jsonEventPathHelp": "optional. if its there, it wins over da event we guessed",
        "jsonNamePath": "JSON path to da name",
        "jsonNamePathHelp": "optional other name, just for history n logs",
        "matchSensorId": "match da sensor ID",
        "matchSensorIdHelp": "good for shared JSON topics, so one topic can feed lots of managed sensors",
        "retainedWarning": "dont let retained msgs trigger da alarm, unless u really want old replayed states to count!",
        "normalization": "tidy up payloads",
        "trimWhitespace": "trim spaces at da ends",
        "trimWhitespaceHelp": "takes away spaces, tabs n line endings b4 matching",
        "normalizeLineEndings": "tidy up line endings",
        "normalizeLineEndingsHelp": "treats Windows n Unix line endings da same",
        "caseSensitive": "BIG n smol letters matter",
        "caseSensitiveHelp": "when its on, ON n on r different payloads",
        "stripSurroundingQuotes": "take off da quotes around it",
        "stripSurroundingQuotesHelp": "big brain option for gadgets that send real quote marks",
        "unknownPayloadPolicy": "if i dont know da payload",
        "rejectKeepState": "ignore it n keep da sensor how it is",
        "removeKeepsSensor": "if u remove a binding i keep da sensor n save its ID. use \"yeet da sensor\" if u want it gone n da ID free again",
        "kinds": {
          "ha_entity_state": "entity binding",
          "rf_bridge_event": "RF Bridge event",
          "manual": "only by hand",
          "mqtt_state": "MQTT state topic",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "validation": {
          "entityIdRequired": "need an entity ID pls",
          "topicRequired": "need a topic pls",
          "wildcardsNotSupported": "MQTT wildcards dont work here yet, sowwy",
          "invalidQos": "QoS has to be 0, 1 or 2",
          "payloadMappingRequired": "text mode needs at least one payload mapping",
          "jsonStatePathRequired": "need da JSON state path pls",
          "payloadMappingOverlap": "da same value cant mean active n inactive, silly: {{values}}",
          "invalidNumber": "gimme a whole number from 0 to {{max}}"
        },
        "entityMissing": "uh ohh, Home Assistant has no entity called {{entity}}. check the spelling pls. until it exists this sensor protects nothing"
      },
      "mqttHealth": {
        "inputOff": "MQTT sensor input is off, so i ignore MQTT sensors til u turn it on!",
        "turnOn": "wakey wakey",
        "importZigbee2mqtt": "bring em in from Zigbee2MQTT",
        "online": "online :3",
        "offline": "offline T_T",
        "silent": "so quiet",
        "battery": "battery {{value}}%",
        "batteryLow": "low battery {{value}}% T_T",
        "tamper": "tamper, rude!",
        "state": "state: {{value}}",
        "title": "MQTT gadget",
        "lastMessage": "last msg",
        "connection": "connection",
        "unknown": "idk owo",
        "notReported": "da gadget didnt say",
        "batteryLabel": "battery",
        "signal": "signal",
        "subscribed": "listening to",
        "recent": "latest msgs",
        "noRecent": "no msgs lately. press listen, then go wiggle da sensor",
        "listen": "listen for da next msg",
        "refresh": "freshen up",
        "listening": "im listening for 2 mins! go wiggle da sensor",
        "listenFailed": "couldnt start listening T_T"
      },
      "dialogs": {
        "injectEvent": "send a pretend event",
        "injectHelp": "sends a sensor event into da alarm by hand, like da sensor really triggered. so careful pls",
        "resetStatsHelp": "this sets da stats for {{name}} back to zero. activity history stays n u can still look at it",
        "clearHistoryWarning": "this deletes every activity log for this sensor, from every day, forever! u cant undo it. stats go back to zero too",
        "clearHistoryCannotUndo": "this deletes every activity log for this sensor, from every day, forever! u cant undo it",
        "typeSensorNameToConfirm": "type da sensor name so ik ur sure",
        "deleteSensor": "yeet da sensor",
        "deleteWarning": "{{name}} wont be managed anymore. i keep its activity history unless u clear it below"
      },
      "delete": {
        "title": "yeet da sensor",
        "description": "delete {{name}} ({{id}}) n all its active bindings forever?",
        "dependencies": "stuff this touches",
        "bindingsRemoved": "{{count}} binding(s) go bye bye",
        "membershipsRemoved": "{{count}} zone or mode spot(s) go bye bye",
        "rulesDisabled": "{{count}} sensor alert or routine rule(s) get turned off",
        "historyPreserved": "u can still read da old activity n stats",
        "releaseId": "sensor ID {{id}} is free to use again right away",
        "confirm": "yeet da sensor",
        "success": "{{name}} is gone, bye bye. ID {{id}} is free now",
        "failed": "couldnt delete da sensor T_T",
        "instanceMismatch": "da sensor changed after u opened this. refresh b4 u delete it pls",
        "idNowAvailable": "ID {{id}} is free now"
      },
      "actions": {
        "injecting": "sending it...",
        "injectAccepted": "got da sensor event, working on it hihi",
        "clearAllHistory": "poof all da history",
        "addMqttSensor": "add an MQTT sensor",
        "addCustomSensor": "add ur own sensor",
        "addHaEntitySensor": "add an HA entity sensor",
        "addFromDevices": "add from cute gadgets",
        "openRfBridge": "see RF Bridge pals",
        "promoteToMqtt": "adopt into MQTT",
        "promoteToCustom": "adopt as ur own",
        "promoteToHaEntity": "adopt into HA entity",
        "configureMqttBinding": "set up da MQTT binding",
        "configureEntityBinding": "set up da entity binding"
      },
      "validation": {
        "sensorIdRequired": "need a sensor ID pls",
        "sensorIdFormat": "IDs can only have smol letters, digits or underscores",
        "sensorNameRequired": "da sensor needs a name pls",
        "sensorIdExists": "another sensor already has this ID",
        "binarySensorRequired": "alarm inputs need a binary_sensor entity pls",
        "injectFailed": "pretend event didnt work T_T",
        "nameDoesNotMatch": "da name doesnt match. type it exactly da same to confirm pls",
        "nameDoesNotMatchClearHistory": "da name doesnt match. type it exactly da same to clear history pls",
        "labelRequired": "need a label pls",
        "eventTypeRequired": "need an event type pls",
        "sensorIdMappingRequired": "i need da sensor_id field mapping, or i wont know which sensor it is!"
      },
      "externalEventHelp": "turn ur own HA events into sensor events: say which fields r sensor_id, name, type n state. fields u dont map get safe fallbacks",
      "noExternalEventSources": "no outside event sources yet",
      "externalSources": {
        "notes": {
          "sensorId": "says which sensor it is",
          "sensorName": "blank uses da sensor ID",
          "state": "like motion or open; can be blank",
          "time": "blank uses da time right now",
          "unused": "saved with da event but da alarm doesnt use it"
        },
        "add": "add an outside event source",
        "edit": "edit da outside event source"
      },
      "badges": {
        "haEntityExposed": "HA can see it",
        "internalOnly": "just for me"
      }
    },
    "sensorAlerts": {
      "title": "sensor boops",
      "cameraChannels": "which detections ping u",
      "rules": "rules",
      "addRule": "new rule",
      "enable": "turn on sensor boops",
      "enableDescription": "get a notif when a sensor notices smth, even w/o an alarm",
      "noRules": "no rules yet. add one n ill ping u about single sensors",
      "addRuleDialog": "new sensor alert rule",
      "editRuleDialog": "edit sensor alert rule",
      "deleteRule": "yeet da rule",
      "monitoring": {
        "title": "Home Assistant binary sensor alerts",
        "description": "these tell u when a Home Assistant binary sensor notices smth, even when da alarm is disarmed. they dont trigger da alarm or change its state!",
        "notAlarm": "Home Assistant binary sensor alerts dont care if ur armed. they send notifs n events but dont trigger da alarm!"
      },
      "tabs": {
        "rules": "rules",
        "active": "latest boops",
        "settings": "lil settings"
      },
      "actions": {
        "addRule": "new alert rule",
        "addMonitoringAlert": "new Home Assistant binary sensor alert",
        "addRuleShort": "new rule",
        "test": "test it",
        "edit": "fix it up",
        "delete": "yeet",
        "acknowledge": "i saw it",
        "mute": "shush for 1 hour",
        "muteUntilCleared": "shush til its clear",
        "save": "save it pls",
        "cancel": "nvm hehe",
        "createAlert": "make da alert",
        "selectSensors": "pick sensors",
        "selectZones": "pick zones",
        "selectTargets": "pick who to tell",
        "advancedSettings": "big brain settings",
        "saveSelection": "save my picks",
        "saveTargets": "save who to tell",
        "saveAdvanced": "save big brain settings",
        "addSensorAlert": "new alert rule",
        "refreshHelp": "get da sensor alert rules n latest alerts again"
      },
      "dialog": {
        "addTitle": "new sensor boop",
        "editTitle": "edit sensor boop",
        "subtitle": "get a notif when da sensors or zones u pick get active. this wont trigger da alarm!",
        "selectSensorsTitle": "pick lil sensors",
        "selectTargetsTitle": "pick who gets da notif",
        "advancedTitle": "big brain settings",
        "selectMonitoringSensorsTitle": "pick sensors to watch"
      },
      "alertTypes": {
        "default": {
          "title": "da usual, any lil wiggle",
          "description": "tell me when these sensors change or get active"
        },
        "activity": {
          "title": "smth moved owo",
          "description": "for motion, someone in da room, vibration, presence n sound sensors"
        },
        "opened": {
          "title": "a door/window opened",
          "description": "for doors, windows, gates, garage doors n da mailbox hihi"
        },
        "leftOpen": {
          "title": "someone left it open",
          "description": "tell me if a door, window, gate or garage door stays open too long"
        },
        "safety": {
          "title": "danger!!",
          "description": "for water leak, smoke, CO, gas, heat n safety sensors"
        },
        "deviceHealth": {
          "title": "gadget needs a hug",
          "description": "for low battery, tamper, problem, unavailable or stale sensors"
        },
        "unavailable": {
          "title": "cant reach a sensor",
          "description": "tell me if these sensors stay unavailable"
        },
        "silent": {
          "title": "sensor is too quiet",
          "description": "tell me if these sensors havent said anything in ages"
        },
        "custom": {
          "title": "ur own binary alert",
          "description": "pick what sets it off urself"
        }
      },
      "steps": {
        "template": "pick a template"
      },
      "fields": {
        "ruleName": "rule name",
        "sensors": "lil sensors",
        "targets": "targets",
        "zones": "comfy zones",
        "eventTypes": "event types",
        "onlySpecificModes": "only in some modes",
        "notifyGroups": "groups to tell",
        "notifySpecificDevices": "gadgets to tell",
        "cooldown": "chill time",
        "cooldownSeconds": "chill time (secs)",
        "ruleEnabled": "rule is awake",
        "sensor": "sensor",
        "trigger": "trigger",
        "duration": "how long (secs)",
        "noActivityDuration": "quiet for how long (secs)",
        "notificationGroups": "notif groups",
        "repeat": "keep telling me",
        "repeatInterval": "how often to repeat",
        "notifyOnClear": "tell me when its clear",
        "title": "alert name",
        "message": "ur own msg",
        "messagePreview": "how da msg looks",
        "fireEvents": "send Home Assistant events",
        "defaultGroup": "usual notif group",
        "showAcknowledged": "show ones i already saw",
        "severity": "how bad is it",
        "category": "category",
        "alertType": "alert type",
        "searchSensors": "find lil sensors...",
        "notify": "tell",
        "summary": "in a nutshell",
        "advancedOptions": "big brain options",
        "notifyWhen": "tell me when",
        "waitBeforeNotifying": "wait b4 telling me",
        "activeStates": "active states",
        "clearStates": "clear states",
        "alarmStateCondition": "only when da alarm is",
        "groups": "groups",
        "mobileDevices": "phones n stuff",
        "customEventTargets": "ur own event targets",
        "sendTo": "send to",
        "off": "off",
        "source": "where from",
        "schedule": "schedule",
        "searchZones": "find zones",
        "devices": "cute gadgets",
        "modeFilter": "only these modes",
        "searchMonitoringSensors": "find sensors to watch",
        "unknownBinaryClass": "idk this binary class owo"
      },
      "types": {
        "specificSensors": "just these sensors",
        "zone": "zone"
      },
      "eventTypes": {
        "any": "any event at all",
        "motion": "wiggles",
        "contact": "contact (open/close)",
        "signal": "lost da signal",
        "vibration": "shaky shaky",
        "smoke": "smoke",
        "co": "CO",
        "water": "water",
        "activity": "wiggly"
      },
      "categories": {
        "activity": "wiggly",
        "safety": "safety",
        "maintenance": "needs some care",
        "perimeter": "all around",
        "deviceHealth": "how da gadget feels",
        "custom": "ur way"
      },
      "severity": {
        "info": "psst",
        "warning": "uh ohh",
        "critical": "critical!! >_<",
        "emergency": "EMERGENCY!!"
      },
      "templates": {
        "activityDetected": {
          "title": "smth moved owo",
          "description": "for motion, someone in da room, vibration, sound or presence"
        },
        "opened": {
          "title": "a door/window opened",
          "description": "for doors, windows, openings n garage doors"
        },
        "leftOpen": {
          "title": "someone left it open",
          "description": "tell me if a door, window or opening stays active for a while"
        },
        "waterLeak": {
          "title": "water leak",
          "description": "critical alert for leak or moisture sensors!"
        },
        "smokeFire": {
          "title": "smoke / fire!!",
          "description": "emergency alert for smoke or heat sensors!!"
        },
        "coGas": {
          "title": "CO / gas!!",
          "description": "emergency alert for carbon monoxide or gas sensors!!"
        },
        "tamperDetected": {
          "title": "someones messing w it!",
          "description": "critical alert for tamper or problem sensors!"
        },
        "batteryLow": {
          "title": "low battery T_T",
          "description": "a lil reminder for battery or problem sensors"
        },
        "sensorUnavailable": {
          "title": "cant reach a sensor",
          "description": "tell me if a Home Assistant binary sensor stays unavailable"
        },
        "sensorSilent": {
          "title": "sensor is too quiet",
          "description": "tell me if a managed sensor or binary sensor hasnt said anything in ages"
        },
        "customBinary": {
          "title": "ur own Home Assistant binary sensor alert",
          "description": "make ur own alert for managed sensors or binary_sensor entities"
        }
      },
      "triggers": {
        "becomesActive": "sensor gets active",
        "staysActive": "sensor stays active for a while",
        "becomesInactive": "sensor calms down",
        "anyChange": "sensor changes at all",
        "unavailableFor": "cant reach da sensor",
        "noActivityFor": "sensor hasnt said anything in a while"
      },
      "durations": {
        "immediately": "right away!",
        "seconds30": "30 secs",
        "minute1": "1 min",
        "minutes5": "5 mins",
        "minutes10": "10 mins",
        "minutes30": "30 mins",
        "hour1": "1 hour",
        "hours24": "24 hours",
        "custom": "ur way"
      },
      "summary": {
        "selectedSensor": "da sensor u picked",
        "selectedSensors": "sensors i pick",
        "noSensorsSelected": "0 picked",
        "noTargetsSelected": "nobody picked yet",
        "oneSensor": "1 lil sensor",
        "sensorCount": "{{count}} lil sensors",
        "targetCount": "{{count}} targets",
        "zoneCount": "{{count}} zones",
        "default": "{{sensor}} tells {{targets}} when it notices smth",
        "activity": "{{sensor}} tells {{targets}} when it notices smth",
        "opened": "{{sensor}} tells {{targets}} when it opens",
        "leftOpen": "{{sensor}} tells {{targets}} if it stays open for {{duration}}",
        "safety": "{{sensor}} tells {{targets}} when smth dangerous is detected!",
        "deviceHealth": "{{sensor}} tells {{targets}} when da gadget needs a hug",
        "unavailable": "{{sensor}} tells {{targets}} if it stays unavailable",
        "silent": "{{sensor}} tells {{targets}} if its been quiet for {{duration}}",
        "custom": "{{sensor}} tells {{targets}} when ur trigger happens",
        "binarySensorWithSeverity": "{{sensors}} binary sensor(s) -> {{targets}} target(s) · {{severity}}",
        "managedSensorWithSeverity": "{{sensors}} managed sensor(s) -> {{targets}} target(s) · {{severity}}",
        "zoneWithSeverity": "{{sensors}} zone(s) -> {{targets}} target(s) · {{severity}}",
        "sensorCount_one": "{{count}} lil sensor",
        "targetCount_one": "{{count}} target",
        "zoneCount_one": "{{count}} zone"
      },
      "conditions": {
        "always": "always",
        "disarmedOnly": "only when disarmed",
        "armedOnly": "only when armed",
        "selectedStates": "alarm states i pick"
      },
      "discovery": {
        "recommended": "Home Assistant sensors i like for u",
        "rubiseManaged": "sensors RUBISE looks after",
        "sourceManaged": "RF Bridge / MQTT sensors",
        "otherBinary": "other Home Assistant binary sensors",
        "usesDevicesDiscovery": "finds sensors da same way da cute gadgets page does",
        "custom": "ur way",
        "recommendedManaged": "managed sensors i like for u",
        "recommendedBinary": "binary sensors i like for u",
        "securityBinary": "safety binary sensors",
        "deviceHealthBinary": "binary sensors for how gadgets feel",
        "rfBridge": "RF Bridge pals",
        "mqtt": "MQTT",
        "haEntity": "HA entity"
      },
      "help": {
        "numericThresholds": "for temperature, humidity, CO2 or other numbers, make a Home Assistant threshold or template binary_sensor first, then add it here",
        "binaryOnly": "Home Assistant targets can only be binary_sensor for now, but these alerts can also watch managed RUBISE sensors directly",
        "canAlsoTriggerAlarm": "this only adds notifs. if a managed sensor is in a zone too, it can still trigger da alarm when armed",
        "numericSensorsUnsupported": "number sensors dont work for Home Assistant binary sensor alerts yet, soz",
        "safetyBinarySensor": "safety sensors should usually be critical or emergency",
        "severityBehavior": "how serious it is decides how da targets u picked get notified",
        "notificationOnly": "sensor alerts only send notifs n events. they dont trigger da alarm",
        "rulesIntro": "sensor alerts tell ur targets when sensors or zones get active. they work even when da alarm is disarmed n never trigger da alarm",
        "recentAlerts": "da latest sensor alerts show up here by themselves. u dont add them by hand"
      },
      "settings": {
        "description": "new sensor alert rules use these if u dont pick targets, severity or chill time. schedules follow Home Assistant time. da main alarm doesnt change",
        "defaultGroupHelp": "used when a new sensor alert rule doesnt pick who gets told",
        "defaultSeverity": "usual severity",
        "defaultSeverityHelp": "used by sensor alert rules that r new or didnt pick one. how serious it is decides how da alert gets sent",
        "defaultCooldown": "usual chill time",
        "defaultCooldownHelp": "how long da same rule n sensor wait b4 they can notify again",
        "scheduleTimezoneHelp": "for sensor alerts on a schedule, overnight ones too like 22:00 to 06:00",
        "fireEventsHelp": "also send da rubise_home_alarm_sensor_alert event when a sensor alert fires. its just for Home Assistant automations n logs, it doesnt trigger da alarm. alarm reactions linked to a rule run with this on or off"
      },
      "recent": {
        "clear": "poof da latest boops",
        "clearConfirmTitle": "poof da latest boops??",
        "clearConfirmBody": "clear da latest boops list? only da list goes away, ur alarm history n rules r safe",
        "clearSuccess": "latest boops all gone, so clean",
        "retentionTitle": "latest boops list",
        "retentionDescription": "a smol list of sensor alerts that went off, so u can see which rule did it",
        "retentionDays": "keep latest boops for",
        "retentionDaysHelp": "how many days we keep sensor alerts in da feed. from 1 to 365",
        "maxEntries": "most boops to keep",
        "maxEntriesHelp": "how many sensor alerts we keep in da feed. from 10 to 1000",
        "notAlarmHistory": "this isnt da alarm history or da audit log",
        "invalidSettings": "those numbers r outta range, try again pls",
        "timeToday": "today, {{time}}",
        "timeYesterday": "yesterday, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "sourceTypes": {
        "sensorRule": "sensor rule",
        "zoneRule": "zone rule",
        "binaryRule": "binary sensor rule",
        "managedSensors": "sensors i look after",
        "zones": "comfy zones",
        "homeAssistantBinarySensors": "Home Assistant binary sensors"
      },
      "badges": {
        "info": "psst",
        "warning": "uh ohh",
        "critical": "critical!! >_<",
        "emergency": "EMERGENCY!!"
      },
      "sourceDescriptions": {
        "managed": "sensors RUBISE looks after for da alarm. best for doors, motion, RF Bridge n other alarm sensors",
        "zone": "watch every managed sensor in da zones u pick. if u add more later they join by themselves",
        "binary": "safety or presence sensors from Home Assistant, like smoke, gas, leak, door, motion, vibration or someone in da room"
      },
      "selection": {
        "managedHelp": "pick one or more managed RUBISE sensors to watch",
        "zoneHelp": "pick one or more zones. da rule watches da sensors that r in them rn",
        "zonesHelp": "pick one or more zones. da rule watches da sensors that r in them rn",
        "binaryHelp": "pick one or more Home Assistant binary sensors to watch",
        "missingSaved": "saved sensors that need a hug",
        "missingSavedHelp": "this saved sensor isnt in da list anymore. uncheck it to let it go"
      },
      "schedule": {
        "always": "always awake",
        "scheduled": "on a schedule",
        "disabled": "napping",
        "from": "starts at",
        "to": "ends at",
        "timezone": "schedule time",
        "scheduledRange": "awake {{start}}-{{end}}",
        "overnightHelp": "overnight works too! 22:00 to 06:00 starts on da day u picked n keeps going til da next morning"
      },
      "scheduleDescriptions": {
        "always": "this rule can ping u any time",
        "scheduled": "this rule only pings u in da times u pick",
        "disabled": "da rule is saved but wont tell u anything til u turn it back on!"
      },
      "zonePicker": {
        "title": "pick zones",
        "subtitle": "zone rules cover every sensor thats in da zone rn, all by themselves",
        "sensorCount": "{{count}} lil sensors",
        "emptyWarning": "this zone has no sensors T_T",
        "emptyBadge": "empty zone, so lonely",
        "sensorCount_one": "{{count}} lil sensor"
      },
      "preview": {
        "willNotify": "im gonna tell:"
      },
      "empty": {
        "noSensors": "didnt find any sensors",
        "noRulesTitle": "no sensor alert rules yet",
        "noRulesBody": "make alerts for motion, doors, leaks, smoke, battery, tamper or missing sensors. u get da notif even when da alarm is disarmed",
        "noRules": "no Home Assistant binary sensor rules yet. add one n get notifs from ur sensors even when da alarm is disarmed",
        "noActiveAlerts": "no sensor boops lately",
        "noRecentAlertsTitle": "no sensor boops lately",
        "noRecentAlertsBody": "when a rule goes off it shows up here w da rule, sensor, severity, target n time"
      },
      "status": {
        "active": "active",
        "critical": "critical!!",
        "acknowledged": "seen"
      },
      "validation": {
        "ruleNameRequired": "da rule needs a name pls",
        "selectSensor": "pick at least one sensor pls",
        "selectZone": "pick at least one zone pls",
        "selectEventType": "pick at least one event type pls",
        "selectTarget": "pick at least one notif target pls",
        "invalidSchedule": "da schedule times r wonky, fix them pls",
        "invalidCooldown": "chill time has to be 0 to 86400 secs"
      },
      "errors": {
        "invalid_source": "pick what this rule should watch pls",
        "notification_target_required": "pick a notif target pls",
        "unknown_notification_groups": "one of da notif groups u picked is gone T_T",
        "unknown_notification_devices": "one of da notif gadgets u picked is gone T_T",
        "invalid_severity": "pick a severity that works pls",
        "invalid_sensor_alert_severity": "pick a usual severity that works pls",
        "invalid_schedule_mode": "pick a schedule mode that works pls",
        "invalid_schedule_window": "da schedule times r wonky, fix them pls",
        "scheduled_windows_required": "add a time window or pick always awake",
        "invalid_schedule_time": "use HH:MM for da times pls",
        "invalid_schedule_day": "pick days that work pls",
        "invalid_cooldown": "chill time has to be 0 to 86400 secs",
        "zones_required": "pick at least one zone pls",
        "sensors_required": "pick at least one sensor pls",
        "entities_required": "pick at least one Home Assistant binary sensor pls",
        "only_binary_sensor_supported": "only Home Assistant binary_sensor entities work here",
        "unknown_managed_sensors": "one of da managed sensors u picked is gone T_T",
        "rule_not_found": "couldnt find this sensor alert rule",
        "duplicate_rule_id": "a sensor alert rule already has this ID",
        "no_enabled_notification_targets": "none of da notif targets u picked r awake n ready!",
        "notification_delivery_failed": "da test didnt reach any notif target T_T",
        "unknown_notification_users": "one of da besties u picked is gone T_T"
      },
      "description": "get notifs from ur fav sensors even when da alarm is disarmed",
      "saved": "sensor boop saved yay",
      "alertSent": "test boop sent hihi",
      "alertSentCount": "{{count}} target(s) got da test boop yay",
      "testPartial": "{{accepted}} target(s) got da test boop, but {{failed}} target(s) failed T_T",
      "testOutcomeUnknown": "da notif took too long after i sent it, so maybe it got there, idk",
      "testNotSent": "didnt send da test! this rule cant send alerts rn. check that da rule n sensor alerts r on",
      "testWouldNotFireNow": "test sent! but a real one wouldnt go off rn bc of da schedule or mode filter",
      "confirmDelete": "yeet this sensor alert rule??",
      "sections": {
        "managed": "sensors i look after",
        "binary": "Home Assistant binary sensors"
      },
      "sources": {
        "managed": "sensors i look after",
        "managedShort": "taken care of",
        "binary": "Home Assistant binary sensors",
        "binaryShort": "HA binary",
        "zone": "comfy zones",
        "zoneShort": "zone"
      },
      "cooldowns": {
        "none": "no chill time"
      },
      "alertOnly": {
        "label": "just tell me mode",
        "badge": "just tells u",
        "help": "move da managed sensors u picked to an alert only zone. they can send sensor alerts but wont trigger da main alarm from there",
        "secondaryHelp": "for sensors u just wanna watch, without triggering da alarm",
        "zoneName": "sensors that just tell u",
        "unassignWhenUnchecked": "if u untick this, RUBISE can take these sensors out of da \"just tell me\" zone n leave them w no zone",
        "confirmTitle": "make these just tell u?",
        "confirmMessage": "some of these r in alarm zones! if they just tell u, they leave those zones n stop guarding them",
        "confirmMove": "yea just tell me"
      },
      "reactions": {
        "runs": "runs: {{reactions}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "rules that r awake",
          "temporarily_suspended": "on pause for now",
          "user_disabled": "a bestie turned it off",
          "needs_attention": "needs u to fix it"
        },
        "descriptions": {
          "enabled": "these rules r meant to run n no missing gadget is blocking them",
          "temporarily_suspended": "these rules r on but can't send anything rn. each one says what it's waiting for",
          "user_disabled": "an administrator turned these off, they never turn on by themselves",
          "needs_attention": "i cant fix this one safely anymore. pick a new target thats ok n save b4 u turn da rule on"
        },
        "badges": {
          "suspended": "on pause",
          "needsAttention": "needs a hug"
        },
        "blockedBy": "stuck bc of these notif gadgets: {{devices}}",
        "unknownDevice": "gone or napping target",
        "openDevices": "see cute gadgets",
        "noPhone": "nobody would get told. turn on a phone in cute gadgets, or edit the rule n pick who to tell"
      },
      "deviceRules": {
        "help": "rules made by managed gadgets, like an ESPHome alarm panel. change them here or on da gadget",
        "status": "how it feels",
        "empty": "no gadget rules yet. gadgets that make their own alert rules show them here"
      }
    },
    "devices": {
      "title": "cute gadgets",
      "intro": {
        "title": "connect ur gadgets",
        "body": "connect ur Home Assistant stuff to RUBISE Home Alarm. here u find n add things, later u look after them in lil sensors, lil routines n lil notifs"
      },
      "tabs": {
        "alarmSensors": "alarm sensors",
        "alarmActions": "alarm actions",
        "eventSources": "event sources",
        "notificationDevices": "notif gadgets",
        "lifecycle": "gadget life"
      },
      "lifecycle": {
        "sosUse": "SOS twigger souwces using dis sensow: {{count}}. They can't stawt an SOS while it's wemoved, and puwging dewetes them.",
        "recoveryUnavailable": "The saved settings of dis item are missing, so it can't be westowed. Choose “{{purge}}”, then “{{forget}}” undew “{{suppressed}}”, and add it again.",
        "title": "gadget life center",
        "description": "look after ur RUBISE stuff in one comfy place. ESPHome babies n RF Bridge pals have their own pages",
        "viewsLabel": "gadget life views",
        "views": {
          "active": "awake n happy",
          "excluded": "left out",
          "suppressed": "held back",
          "needs_attention": "needs a hug"
        },
        "types": {
          "alarm_sensor": "alarm sensor",
          "action_target": "alarm action",
          "event_source": "event source",
          "notification_target": "who gets da test notif",
          "credential_reader": "credential reader"
        },
        "actions": {
          "enable": "wakey wakey",
          "disable": "nap time",
          "exclude": "leave out",
          "restore": "bring back",
          "purge": "delete forever",
          "forget": "forget"
        },
        "selected": "{{count}} picked",
        "selectResource": "pick {{name}}",
        "empty": "nothing here rn",
        "previewTitle": "look b4 u change stuff",
        "previewDescription": "check {{action}} for {{count}} thing(s). all of it works or nothing gets saved",
        "confirm": {
          "enable": "its awake again. stuff that depends on it only wakes up when everything it needs is active n awake",
          "disable": "its napping, but everything thats linked stays linked",
          "exclude": "it gets turned off, unlinked n hidden from discovery. i keep da safe links so i can check n bring them back later",
          "restore": "it comes back napping. rules that need it stay on pause til u press enable. safe links come back now, but security power still needs a yes from u",
          "purge": "its settings n recovery data r gone forever! i keep a tiny lil marker so discovery doesnt bring it back",
          "forget": "deletes da lil marker forever. discovery might show it again"
        },
        "providers": {
          "manual": "by hand",
          "home_assistant": "Home Assistant",
          "companion_app": "companion app",
          "mobile_app": "mobile app",
          "ha_entity": "Home Assistant entity",
          "mqtt": "MQTT",
          "home_assistant_tag": "Home Assistant tag",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge pals",
          "camera": "camera, say cheese"
        },
        "availability": {
          "unknown": "idk how it is",
          "runtime": "runtime",
          "available": "here :3",
          "unavailable": "not here rn T_T"
        }
      },
      "mobileDevices": "phones n stuff",
      "manualAddedDevices": "gadgets u added by hand",
      "customEventTargets": "ur own event targets",
      "alarmInputs": "alarm inputs - binary sensors",
      "alarmInputsTab": "alarm inputs",
      "actionTargets": {
        "title": "alarm actions",
        "description": "add lights, switches, buttons, scripts, scenes, sirens n more so ur lil routines can play w them when da alarm changes",
        "sections": {
          "connected": "action gadgets u have",
          "available": "action gadgets u can add",
          "manual": "action gadget by hand"
        },
        "actions": {
          "addAsActionDevice": "add as action gadget",
          "useInRecipes": "use in lil routines",
          "addManualActionDevice": "add an action gadget by hand"
        }
      },
      "rfBridgeBinarySensors": "RF-Bridge binary sensors",
      "manualInput": "input by hand",
      "registeredTargets": "targets u added",
      "discoveredOutputEntities": "output entities i found",
      "eventEntities": "event entities",
      "managedDevices": "gadgets i look after",
      "notes": {
        "mobileDevices": "Android n iPhone targets come from Home Assistant mobile_app notify services. i refresh this when u open cute gadgets or lil notifs. if they show as available thats just info",
        "manualNotify": "add notify services i didnt find myself. use da name from HA, like notify.mobile_app_phone or mobile_app_phone",
        "customEventTargets": "u can pick ur own event targets anywhere u can pick a phone, but they send a Home Assistant event instead of a push notif",
        "rfBridgeBinarySensors": "da RF Bridge looks after these n tracks them by itself. use \"use as input\" to add an entity binding for live changes",
        "manualInput": "add any HA entity as an alarm input, good for things i didnt find, virtual sensors or ur own integrations",
        "registeredTargets": "u can use these in alarm actions n schedules. add ur own for things i didnt find",
        "discoveredOutputs": "lights, switches n other stuff i found all by myself hihi",
        "eventEntities": "event entities go off when smth really happens, like a button press or doorbell. their state is always a time, so any change means smth happened. add one as a sensor source below n da alarm hears it"
      },
      "alarmSensors": {
        "title": "alarm sensors",
        "description": "add Home Assistant binary sensors, like doors, windows, motion, smoke n leak sensors, so they can trigger da alarm",
        "recommendedDescription": "these outside Home Assistant binary sensors r usually da best ones to add",
        "rubiseEntitiesDescription": "RUBISE Home Alarm made these so u can see them in Home Assistant. theyre usually already connected, so dont add them again",
        "sourceManagedDescription": "these come from MQTT or RF Bridge, n RUBISE Home Alarm can already look after them in lil sensors, MQTT Manager or RF Bridge. i hide them so u dont add them twice",
        "otherDescription": "other binary sensors might work too, but theyre not a normal alarm type. check da state b4 adding",
        "manualDescription": "add any Home Assistant binary_sensor i didnt find by myself. type da entity ID exactly like in Home Assistant",
        "sections": {
          "connected": "alarm sensors u have",
          "recommended": "Home Assistant sensors i like for u",
          "rubiseEntities": "RUBISE Home Alarm entities",
          "sourceManaged": "binary sensors their source looks after",
          "mqttBinary": "MQTT binary sensors",
          "rfBridgeBinary": "RF Bridge binary sensors",
          "other": "other binary sensors",
          "manual": "alarm sensor by hand"
        },
        "empty": {
          "noConnected": "no Home Assistant alarm sensors yet",
          "noRecommended": "no outside binary sensors i like for u",
          "noOther": "no other binary sensors"
        },
        "actions": {
          "addAsAlarmSensor": "add as alarm sensor",
          "manageInSensors": "look after it in lil sensors",
          "viewInSensors": "see in lil sensors",
          "alreadyRepresented": "already here",
          "addManualAlarmSensor": "add an alarm sensor by hand",
          "manageInMqttManager": "look after it in MQTT Manager",
          "manageInRfBridge": "look after it in RF Bridge"
        },
        "typesHelp": "wut do these types mean?"
      },
      "eventSources": {
        "title": "event sources",
        "description": "add Home Assistant event entities, like buttons, doorbells n remotes, so da alarm hears them like a sensor",
        "help": "event sources arent like normal open/closed sensors. they go off when smth happens, then wait for da next one",
        "sections": {
          "connected": "event sources u have",
          "available": "event sources u can add",
          "manual": "event source by hand"
        },
        "actions": {
          "addEventSource": "add event source",
          "manageNormalization": "look after da translator",
          "addManualEventSource": "add an event source by hand"
        },
        "typesLabel": "types",
        "lastLabel": "last"
      },
      "dialogs": {
        "notifyService": "notify service",
        "notifyEntityHelp": "pick or type a Home Assistant notify entity. browser push targets use HTML5 callbacks when they can",
        "notifyServiceHelp": "use da Home Assistant notify service name. u can skip da notify. part",
        "payloadProfiles": {
          "basicMessage": "just a msg",
          "titleMessage": "title + msg",
          "mobileApp": "mobile app compat",
          "customData": "ur own data"
        },
        "targetExists": "this target is already here. if u save i update its name n if its awake",
        "displayNameOptional": "name everyone sees (if u want)",
        "displayNameHelp": "if empty, its da service name but readable",
        "displayNamePickerHelp": "this name shows when u pick who gets notifs",
        "enableTargetNow": "wake it up as a notif target now",
        "eventType": "event type",
        "eventTypeHelp": "da Home Assistant event type to fire when this target gets a notif",
        "outputModes": {
          "routedTarget": "only what da rules send it",
          "notificationMirror": "copy every notif that matches"
        },
        "payloadPresets": {
          "compact": "super squished",
          "standard": "normal",
          "full_safe": "everything thats safe",
          "custom_fields": "ur own fields",
          "custom_payload": "ur own payload"
        },
        "staticEventData": "event data JSON that never changes",
        "staticEventDataHelp": "optional object that gets added to da Home Assistant event. like {\"route\":\"security\"}",
        "bindHeading": "link — {{name}}",
        "addAlarmInput": "add alarm input",
        "entityLabel": "entity",
        "entityId": "entity ID",
        "entityIdHelp": "da full Home Assistant entity ID that should trigger da alarm",
        "entityFound": "found it: {{name}} — state: {{state}}",
        "entityFoundName": "found it: {{name}}",
        "entityNotFound": "couldnt find it in Home Assistant, but i save it anyway",
        "createNewSensor": "new sensor",
        "linkExistingSensor": "link to a sensor u have",
        "sensorIdExtHelp": "has to end with _ext for sensors linked to an entity",
        "sensorIdPatternHelp": "has to match [a-z0-9_]+, n ending with _ext is a good idea",
        "selectSensor": "pick a sensor",
        "activeStates": "active states (w commas in between)",
        "activeStatesHelp": "default: on",
        "bind": "link it",
        "addCustomTarget": "add ur own target",
        "customTargetEntityHelp": "da full Home Assistant entity ID of da gadget",
        "customTargetNameHelp": "if empty, its da entity name or entity ID",
        "addTarget": "add target",
        "addCustomEvent": "add ur own event",
        "customEventTypeHelp": "da Home Assistant event type to fire",
        "customEventNameHelp": "da name u see when picking actions in routines",
        "customEventIntro": "ur own events show up when u make a routine n go out on da Home Assistant event bus. use them to start ur own automations instead of moving gadgets directly",
        "addEvent": "add event",
        "addSensorSource": "add as sensor source",
        "label": "label",
        "eventTypesFilter": "only these event types (if u want, pick none n they all count)",
        "customEventTypes": "ur own types (w commas in between, if u want)",
        "targetSensor": "sensor it goes to",
        "missingEventType": "no event type"
      },
      "errors": {
        "eventTypeFormat": "event type can only have letters, numbers n underscores",
        "alreadyRegistered": "dis target is already registered",
        "notifyEntityRequired": "need a notify entity pls",
        "notifyServiceRequired": "need a notify service pls",
        "eventTypeRequired": "need an event type pls",
        "entityIdRequired": "need an entity ID pls",
        "sensorIdRequired": "need a sensor ID pls",
        "sensorNameRequired": "da sensor needs a name pls",
        "selectExistingSensor": "pick a sensor u already have",
        "sensorNotFound": "couldnt find da sensor",
        "sensorIdFormat": "sensor ID can only have [a-z0-9_]+",
        "sensorIdExists": "that sensor ID is already taken",
        "bindingFailed": "couldnt link da sensor T_T",
        "lifecycleFailed": "couldnt change da notif gadget T_T"
      },
      "notificationDevices": {
        "title": "notif gadgets",
        "description": "Companion App, HTML5 browser push, notify entity, old service n event output targets, all here",
        "help": "find notif targets in Home Assistant, then check them n wake them up in RUBISE. u can still add services n event outputs by hand if we cant find them",
        "appLabel": "RUBISE App",
        "status": {
          "ready": "ready uwu",
          "setupRequired": "needs setup",
          "needsAttention": "needs a hug"
        },
        "summary": {
          "user": "bestie: {{user}}",
          "profile": "profile: {{profile}}",
          "delivery": "delivery: {{status}}",
          "secureActions": "secure actions: {{status}}"
        },
        "registrations": {
          "title": "app registrations",
          "description": "every RUBISE App that said haii to this Home Assistant. what an app is allowed to do n whether it gets notifs r two different things",
          "status": {
            "pending": "waiting for setup",
            "active": "awake n happy",
            "signed_out": "signed out, bye bye",
            "disabled": "napping",
            "revoked": "revoked"
          },
          "select": "pick {{name}}",
          "reportedName": "da gadget says its name is: {{name}}",
          "platformVersion": "{{platform}} · app {{version}}",
          "lastSeen": "last seen: {{time}}",
          "stableId": "registration ID: {{id}}",
          "assignedUser": "whose it is: {{user}}",
          "effectiveRole": "role it has: {{role}}",
          "linkedTarget": "notif target: {{target}}",
          "notLinked": "not linked",
          "revokedAt": "revoked: {{time}}",
          "manageTarget": "look after da target",
          "manageRegistration": "look after da registration",
          "rename": "give it a new name",
          "enable": "wake it up again",
          "disable": "nap time",
          "revoke": "revoke",
          "selected": "{{count}} waiting registrations picked",
          "revokeSelected": "revoke da picked ones",
          "empty": "no RUBISE App said haii yet",
          "revokedTitle": "big brain · old registrations",
          "revokedDescription": "revoked ones r hidden from da main list n deleted by themselves after da time u set",
          "noRevoked": "nothing got revoked yet",
          "historyPage": "page {{page}} of {{pages}}",
          "ready": "ready uwu",
          "setupRequired": "needs setup",
          "signedOut": "signed out, bye bye",
          "offline": "offline T_T",
          "disabled": "napping",
          "needsAttention": "needs a hug",
          "takeoverPending": "this gadget saw another Home Assistant user reconnect at {{time}}. i didnt give them any power. check da account n revoke this registration if u expected it",
          "roleRequestPending": "wants to be: {{role}}. alarm controls r on pause til u sort it out in gadget setup",
          "denyRoleRequest": "say no to da role",
          "approveWithoutNotifications": "say yes, no notifs",
          "denyRoleConfirm": "say no to {{role}}? da role it has now n its registration stay",
          "approveTakeover": "say yes to da account change",
          "rejectTakeover": "say no",
          "approveTakeoverTitle": "say yes to this account change?",
          "rejectTakeoverTitle": "say no to this account change?",
          "approveTakeoverWarning": "da old owner n every gadget key get removed! da new Home Assistant account has to finish setup b4 it can do anything in RUBISE",
          "rejectTakeoverWarning": "da account that asked gets nothing. da registration n owner stay da same",
          "orphanedTransport": "couldnt delete da old Home Assistant mobile app transport by myself. it has no RUBISE power, so remove da old Home Assistant device entry when u tidy up",
          "advancedDiagnostics": "big brain diagnostics",
          "registrationHistory": "old registrations",
          "inactiveExpiry": "registrations that r quiet expire after (days)",
          "revokedRetention": "keep revoked records for (days)",
          "retentionHelp": "waiting, active n signed out gadgets get revoked after 1–365 quiet days. disabled ones dont. we keep da revoked details for 7–365 days",
          "saveRetention": "save how long to keep",
          "haCleanup": "tidy up Home Assistant app devices",
          "haCleanupHelp": "cleans up da gadgets n sensors that old RUBISE app logins left in Home Assistant. Home Assistant companion gadgets r never touched",
          "haCleanupConfirm": "remove {count} old RUBISE app devices from Home Assistant? {names}",
          "haCleanupNone": "no old RUBISE app devices in Home Assistant, so tidy",
          "haCleanupDone": "removed {count} old RUBISE app devices from Home Assistant",
          "retentionConfirm": "{{count}} registration(s) were quiet for over {{days}} days n will be revoked right away! use this shorter time?",
          "lastTrustedActivity": "last trusted activity: {{time}}",
          "notificationReady": "RUBISE alerts r ready",
          "notificationPaused": "RUBISE alerts r on pause",
          "revocationReason": "why: {{reason}}",
          "feedback": {
            "set_alias": "registration name saved yay",
            "disable": "{{count}} registrations r napping",
            "enable": "{{count}} registrations r awake again",
            "revoke": "{{count}} registrations revoked n unlinked from RUBISE",
            "approve_takeover": "said yes to da account change. da gadget has to do setup again",
            "reject_takeover": "said no to da account change",
            "deny_role_request": "said no to da role. it keeps da role it has",
            "approve_targetless_panel": "alarm panel is ok now. it still doesnt get notifs",
            "disable_one": "{{count}} registration is napping",
            "enable_one": "{{count}} registration is awake again",
            "revoke_one": "{{count}} registration revoked n unlinked from RUBISE",
            "sos_button_on": "SOS button is on for this phone",
            "sos_button_off": "SOS button is off for this phone"
          },
          "manageFailed": "couldnt save da app registration T_T",
          "noTarget": "RUBISE couldnt make a setup target for this app yet. keep da app connected n try finish setup again",
          "renameTitle": "give da app a new name",
          "selectTargetTitle": "pick a notif target",
          "revokeTitle": "revoke {{count}} app registrations?",
          "alias": "name da administrator gave it",
          "aliasHelp": "this name is only in RUBISE n stays when da app comes back. leave it empty to use da name da gadget says",
          "selectTargetHelp": "pick da Home Assistant notif target for {{name}} pls",
          "notificationTarget": "who gets da test notif",
          "revokeWarning": "u cant undo revoke! RUBISE access, keys, whose it is n waiting secure approvals r gone for da ones u picked",
          "haRegistrationRemains": "RUBISE also takes this phone n its sensors out of Home Assistant. Home Assistant Companion devices stay",
          "confirmRevoke": "revoke it",
          "sosButton": {
            "title": "SOS button",
            "confirm": "this phone will show an SOS button. press n hold calls an emergency! no PIN needed",
            "limit": "only personal phones for now",
            "hiddenUntilOn": "da button hides til SOS is on"
          },
          "notifyNameConflict": "this RUBISE registration n another app on da same phone, usually da Home Assistant Companion, both use da Home Assistant notify name {{service}}. automations might reach da wrong app! revoke this one if da RUBISE app isnt there anymore, or open da RUBISE app so it gets its own name",
          "replacedTargetOff": "this phone took over notifs from {{name}}, n that one still isnt getting any alerts!",
          "bringBackReplaced": "bring back {{name}}"
        },
        "readinessChecks": {
          "target_active": {
            "label": "gadget is active",
            "help": "bring this gadget back if it got removed from RUBISE"
          },
          "target_enabled": {
            "label": "RUBISE alerts r on",
            "help": "turn on get RUBISE alerts on this gadget, then save again"
          },
          "target_available": {
            "label": "Home Assistant can reach da app",
            "help": "open da app n check its Home Assistant notif registration n permissions"
          },
          "user_assigned": {
            "label": "it belongs to a RUBISE bestie",
            "help": "pick who owns or uses this gadget"
          },
          "user_access": {
            "label": "da bestie is allowed in rn",
            "help": "peek at when this user has access n what they can do"
          },
          "personal_profile": {
            "label": "personal profile is picked",
            "help": "secure approval needs da \"just mine\" profile"
          },
          "secure_action_enabled": {
            "label": "secure gadget approval is on",
            "help": "turn on secure approval for protected alarm actions"
          },
          "capability_supported": {
            "label": "it can do authenticated actions",
            "help": "update da RUBISE app or register it again, so Home Assistant knows it can do secure actions"
          },
          "restore_reconciled": {
            "label": "security is sorted after da restore",
            "help": "check who owns this gadget n save it after restoring a backup"
          }
        },
        "setup": {
          "title": "set up da notif target",
          "appTitle": "set up da RUBISE App",
          "essentials": "da important stuff",
          "appRegistration": "app registration",
          "appRegistrationHelp": "pick da waiting RUBISE App registration u see on da phone ur setting up",
          "selectAppRegistration": "pick an app registration",
          "appRegistrationRequired": "pick da waiting RUBISE App registration for this notif target pls",
          "advanced": "big brain notif n security settings",
          "advancedSecurity": "rule for protected actions",
          "total": "all targets",
          "companionDevices": "Companion App gadgets",
          "browserPush": "browser push",
          "noBrowserPush": "no browser push targets yet",
          "otherServices": "other notif services",
          "progressLabel": "how far da setup is",
          "identityStep": "who is it",
          "alertsStep": "alerts n security",
          "reviewStep": "take a peek",
          "previous": "go back",
          "next": "next :3",
          "delivery": "get RUBISE alerts on this gadget",
          "deliveryHelp": "when its on, RUBISE sends alarm n system msgs to this gadget. turning it off pauses alerts, da setup stays",
          "companionSecurity": "personal companion security",
          "securityHelp": "okaying protected actions is a big safety thing, so it saves right away thru keys n secrets, with da admin n config lock checks",
          "assignedUser": "whose is it (RUBISE bestie)",
          "unassigned": "nobodys yet",
          "usageProfile": "what its used for",
          "secureApproval": "allow secure gadget approval",
          "pinFallback": "let em use da RUBISE PIN if that fails",
          "readiness": "is setup ready",
          "readinessHelp": "every check has to be good b4 this personal gadget can securely ok protected alarm actions",
          "deliveryReadinessHelp": "this checks if notifs get there n if everything is ready for da profile u picked",
          "readinessNotChecked": "save n check to see if its ready",
          "userRequired": "pick a RUBISE bestie for personal or shared alarm interface profiles pls",
          "saveAndVerify": "save n check",
          "savingAndVerifying": "saving n checking…",
          "verifiedReady": "saved, n this gadget is ready yayyy",
          "verifiedAttention": "saved, but a few ready checks need a hug",
          "savedVerificationFailed": "saved, but i couldnt check if its ready. look at da connection n check again",
          "partialSave": "companion security is saved but notif settings r not! i refreshed da security part, so read da oopsie n save again",
          "saveFailed": "couldnt save da Companion App setup T_T",
          "staleConflict": "someone changed this while u were writing. ur draft is safe. look at these b4 saving again: {{fields}}",
          "useDeviceDefault": "use gadget default",
          "testTitle": "test da notif target",
          "testKind": "what kinda test",
          "testPlain": "simple notif",
          "testPlainHelp": "tests a plain notif, no buttons",
          "testActionable": "w buttons",
          "testActionableHelp": "sends a harmless open RUBISE button. it doesnt arm, disarm, acknowledge or clear anything",
          "testSeverity": "test severity",
          "sendTest": "send da test",
          "testConfirmed": "da test notif arrived, it told me yay",
          "testAccepted": "Home Assistant said ok to da test. look at da phone to see if it really showed up",
          "testUnconfirmed": "Home Assistant sent it, but RUBISE didnt hear back from da gadget. check da Companion App notif registration, permissions n push diagnostics",
          "transport": "how it travels",
          "receipt": "receipt",
          "effectiveMode": "mode it used",
          "overrideApplied": "volume override used",
          "addTarget": "add target"
        },
        "companionSecurity": {
          "summary": "{{profile}} · secure actions: {{status}}",
          "configured": "set up",
          "notConfigured": "not set up",
          "configure": "set up in keys n secrets",
          "profiles": {
            "personal": "just mine",
            "shared_alarm_interface": "alarm panel",
            "notification_only": "just notifs"
          }
        },
        "sections": {
          "mobile": "notif targets i found",
          "manual": "notif services by hand",
          "customEvents": "ur own event notif targets"
        },
        "actions": {
          "completeSetup": "finish setup",
          "manage": "look after",
          "configureInNotifications": "set up in lil notifs",
          "addManualNotifyService": "add a notify service by hand",
          "addCustomEventTarget": "add ur own event target",
          "editEventTarget": "fix up da event",
          "removeFromRubise": "take it out of RUBISE",
          "restore": "bring back",
          "deletePermanently": "delete forever"
        },
        "lifecycle": {
          "removedTitle": "gadgets that left",
          "removedDescription": "i keep da left out ones saved so discovery doesnt add them again. theyre off n not in any RUBISE route",
          "empty": "no notif gadgets left us yet",
          "removedAt": "left: {{time}}",
          "stableId": "forever ID: {{id}}",
          "notAvailable": "not here",
          "feedback": {
            "removed": "gadget left RUBISE n {{count}} live links got unlinked. i saved da safe routes so we can bring them back",
            "restored": "its back but napping. got {{restored}} safe routes back, but {{conflicts}} conflicts n {{manual}} by hand ones still need a look",
            "purged": "gadget settings r gone forever. delivery history is still here. rules on pause bc of it need fixing by hand now",
            "restoredStillOff": "da gadget is back but still off, so it gets nothing yet! turn it on when ur ready",
            "turnOn": "wakey wakey"
          },
          "dialog": {
            "title": "take this notif gadget out of RUBISE?",
            "detach": "da target gets turned off n leaves every RUBISE notif route!",
            "discovery": "discovery remembers u left it out, n wont add or wake it up",
            "homeAssistant": "da real Home Assistant entity, device, service or HTML5 browser registration wont be deleted",
            "restore": "u can bring it back later, but it comes back napping w no routes"
          },
          "purgeDialog": {
            "title": "delete this gadget forever??",
            "warning": "deletes da RUBISE gadget settings, what u saved n its own msg templates forever! u cant bring it back",
            "history": "old notif delivery history stays",
            "homeAssistant": "da real Home Assistant entity, device, service or HTML5 browser registration isnt deleted",
            "suppression": "if Home Assistant found it, RUBISE only keeps a tiny hidden marker so discovery doesnt make it again"
          },
          "preview": {
            "automatic": "route changes that r safe",
            "routeCount": "{{count}} safe route bindings can leave or come back by themselves",
            "sensorAlerts": "{{count}} sensor alert rules might pause or wake up, depends if they have awake targets",
            "manual": "needs a new yes by hand, or gone forever",
            "conflicts": "{{count}} routes cant come back by themselves bc what they belonged to changed or is gone",
            "conflicts_one": "{{count}} route cant come back by itself bc what it belonged to changed or is gone"
          },
          "restoreDialog": {
            "title": "bring this notif gadget back to RUBISE?",
            "disabled": "it comes back napping. routes might come back too, but no notifs til an administrator wakes it up",
            "manual": "trusted no-PIN power, quick arm power n revoked actions never come back by themselves"
          }
        },
        "html5": {
          "manualPath": "Settings > Devices & services > HTML5 Push Notifications",
          "lastFailure": "last time sending failed: {{time}}",
          "status": {
            "available": "here :3",
            "temporarilyUnavailable": "cant reach it rn",
            "subscriptionExpired": "subscription ran out",
            "registrationRemoved": "registration is gone",
            "entityMissing": "entity is missing",
            "disabled": "napping",
            "pendingReload": "reloading...",
            "replacementAvailable": "theres a new one to swap in",
            "unknown": "idk how it is"
          },
          "reason": {
            "available": "Home Assistant can see this browser push target rn",
            "temporarilyUnavailable": "cant reach da saved target rn. its settings n links r safe",
            "subscriptionExpired": "da browser said its subscription ran out. register browser push again, then swap this target for da new endpoint",
            "registrationRemoved": "da old browser registration isnt in Home Assistant anymore",
            "entityMissing": "da saved Home Assistant notif entity isnt loaded rn",
            "disabled": "this notif entity is turned off in Home Assistants entity registry",
            "pendingReload": "RUBISE asked Home Assistant to reload HTML5 Push Notifications n is waiting for it to settle",
            "replacementAvailable": "theres a new browser registration nobody set up yet. look at it b4 u swap da saved endpoint",
            "unknown": "RUBISE couldnt tell how this target feels rn"
          },
          "feedback": {
            "replaced": "swapped yay. ur groups, rules n templates still use da same RUBISE target",
            "registrationReady": "noted da browser registration. reload HTML5 Push Notifications, then check again for da new endpoint",
            "reloaded": "HTML5 Push Notifications reloaded n i checked again",
            "reloadUnavailable": "couldnt reload by myself. open {{path}}, reload it, then check again pls",
            "rechecked": "checked again",
            "testAccepted": "Home Assistant said ok to da test. that doesnt prove da browser showed it",
            "testConfirmed": "da browser got da test notif yay",
            "testUnconfirmed": "Home Assistants push provider said ok, but RUBISE didnt hear from da browser within 3 seconds. check browser n OS notif permissions, site data n da service worker, n reverse proxy HTTPS n WebSocket stuff"
          },
          "repair": {
            "title": "fix da browser push target",
            "stepsTitle": "how to get it back",
            "stepOpen": "open Home Assistant in da browser that should get notifs",
            "stepRegister": "allow notifs n register HTML5 browser push again",
            "stepRecheck": "come back here n press check again. if a new endpoint shows up, swap da saved one below",
            "manualPath": "by hand: {{path}}",
            "endpoint": "new HTML5 endpoint i found",
            "chooseReplacement": "pick da new one",
            "preserveReferences": "swapping only changes da Home Assistant endpoint. da RUBISE target ID n everything linked to it stay"
          },
          "actions": {
            "repair": "fix it",
            "registrationReady": "i registered this browser",
            "recheck": "check again",
            "reload": "reload da integration",
            "sendTest": "send da test",
            "useReplacement": "use da new one",
            "addTarget": "add target"
          },
          "candidates": {
            "title": "new browser registrations",
            "description": "Home Assistant sees these HTML5 endpoints but theyre not set up in RUBISE. look at da browser name b4 adding, RUBISE never guesses whose it is",
            "available": "can be added"
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "door / gate",
          "description": "says if a door, gate or smth like that is open or closed. usually triggers da alarm when it opens"
        },
        "window": {
          "label": "window",
          "description": "says if a window is open or closed. usually triggers da alarm when it opens"
        },
        "opening": {
          "label": "opening",
          "description": "says if a door, window, hatch or other opening is open or closed"
        },
        "motion": {
          "label": "wiggles",
          "description": "sees things move. usually triggers da alarm when motion gets active"
        },
        "occupancy": {
          "label": "someones in here owo",
          "description": "knows if someones there. usually triggers da alarm when presence gets active"
        },
        "vibration": {
          "label": "shaky shaky",
          "description": "feels shaking, tampering, bumps or smth moving on a guarded thing"
        },
        "smoke": {
          "label": "smoke",
          "description": "smells smoke! usually for safety alerts n urgent notifs"
        },
        "moisture": {
          "label": "wet / water leak",
          "description": "feels water or wetness. usually for safety alerts or automations"
        },
        "gas": {
          "label": "gas",
          "description": "smells dangerous gas! usually for safety alerts n urgent notifs"
        },
        "carbonMonoxide": {
          "label": "carbon monoxide",
          "description": "finds carbon monoxide! usually for safety alerts n urgent notifs"
        },
        "tamper": {
          "label": "tamper, rude!",
          "description": "says a sensor or gadget might have been opened, moved or messed with"
        },
        "battery": {
          "label": "battery",
          "description": "says da battery is low. good for lil care reminders, not for break in alarms"
        },
        "unknown": {
          "label": "idk owo",
          "description": "this entity doesnt say what kind it is. u can still add it, but check which state means active pls"
        }
      },
      "actionDomains": {
        "light": {
          "label": "light",
          "description": "turns on/off n maybe does brightness, color or cute effects"
        },
        "switch": {
          "label": "switch",
          "description": "simple on/off thing like a siren relay, plug or power switch"
        },
        "button": {
          "label": "button",
          "description": "does one thing when pressed, like reboot, pulse, test or trigger. it doesnt stay on"
        },
        "script": {
          "label": "script",
          "description": "runs a Home Assistant script. good for big fancy alarm reactions"
        },
        "scene": {
          "label": "scene",
          "description": "turns on a saved Home Assistant scene"
        },
        "siren": {
          "label": "siren",
          "description": "controls a siren if theres one. good for when da alarm triggers"
        },
        "select": {
          "label": "select",
          "description": "big brain gadget w options to pick. only use it if u know what it does"
        },
        "number": {
          "label": "number",
          "description": "big brain gadget w numbers. only use it if u know what it does"
        }
      },
      "badges": {
        "connected": "connected",
        "autoDiscovered": "u pick",
        "available": "here :3",
        "unavailable": "not here rn T_T",
        "unknown": "idk owo",
        "rubiseEntity": "RUBISE entity",
        "sourceManaged": "its source looks after it",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge pals",
        "integratedRfBridge": "built in RF Bridge",
        "externalRfBridge": "outside RF Bridge"
      },
      "empty": {
        "noMobileDevices": "havent found any phone app notif gadgets yet",
        "noManualDevices": "no notif gadgets added by hand",
        "noCustomEventTargets": "none of ur own event notif targets yet",
        "noBinarySensors": "no binary sensors that work here",
        "noRegisteredTargets": "no targets yet. add entities below or ur own ones",
        "noOutputEntities": "no output entities",
        "noEventEntities": "discovery found no event entities",
        "noConnectedEventSources": "no event sources yet. add one from da list below"
      },
      "actions": {
        "bindAsInput": "use as input",
        "scanning": "looking...",
        "refreshMobileDevices": "look for notif targets",
        "manualNotifyDevice": "notify gadget by hand",
        "customEventTarget": "ur own event target",
        "addAlarmInput": "add alarm input",
        "customTarget": "ur own target",
        "customEvent": "ur own event",
        "registerAsTarget": "add as target",
        "addAsSensorSource": "add as sensor source",
        "addCustomEventEntity": "add ur own event entity"
      },
      "labels": {
        "customEvent": "ur own event",
        "registered": "added yay",
        "sensorSourceActive": "sensor source is active"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "RF Bridge binary sensors"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "binary sensors from da built in RF Bridge. they only show when RF Bridge binary sensors r turned on"
      },
      "sourceManaged": {
        "title": "binary sensors their source looks after",
        "description": "RUBISE Home Alarm sources like MQTT or RF Bridge make or look after these. i hide them so u dont add them twice",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge pals",
          "externalRfBridge": "outside RF Bridge",
          "haEntity": "HA entity",
          "rubiseInternal": "RUBISE",
          "unknown": "idk owo"
        },
        "actions": {
          "manageMqtt": "look after it in MQTT Manager",
          "manageRfBridge": "look after it in RF Bridge",
          "manageSensors": "look after it in lil sensors",
          "internalSource": "inside source",
          "unknownSource": "idk this source"
        }
      },
      "entityLifecycle": {
        "excludeWarning": "take this out of RUBISE? its live RUBISE links get unlinked, n it waits in gadgets that left in case u want it back",
        "purgeTitle": "delete this entity from RUBISE forever??",
        "purgeWarning": "deletes da saved left out note n u cant undo it. if da entity is still in Home Assistant, discovery might show it again like new",
        "homeAssistantUnchanged": "da real Home Assistant entity or device isnt deleted",
        "excludedFeedback": "its out of RUBISE. {{count}} live links got unlinked",
        "restoredFeedback": "its back in discovery. look at it n wake it up b4 it can trigger da alarm",
        "purgedFeedback": "its gone from RUBISE forever. if its still in Home Assistant i might find it again"
      }
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "disarmed, so chill",
        "arming": "arming, hold on...",
        "arming_home": "arming home, tee hee",
        "arming_away": "arming away, hurry!",
        "armed_home": "armed home, comfy :3",
        "armed_away": "armed away, byee :3",
        "armed_night": "armed night, sleep tight",
        "armed_vacation": "armed vacation, have fun!",
        "armed_custom_bypass": "armed custom bypass",
        "pending": "entry delay, hurry!!",
        "triggered": "TRIGGERED!! >_<",
        "lockedOut": "locked out, oopsie",
        "unavailable": "not here rn T_T",
        "unknown": "idk owo"
      },
      "actions": {
        "armHome": "arm home :3",
        "armAway": "arm away, byee",
        "armNight": "arm night, zzz",
        "armVacation": "arm vacation, yay",
        "armCustomBypass": "arm it my way",
        "disarm": "disarm pls",
        "clear": "poof",
        "enter": "boop",
        "backspace": "oops, back",
        "history": "old stories",
        "guidedTest": "lets do a lil guided alarm test"
      },
      "pin": {
        "code": "secret code",
        "enterCode": "type ur secret code pls",
        "enterCodeForAction": "type ur secret code to {{action}} :3"
      },
      "status": {
        "ready": "ready uwu",
        "readyToArm": "ready to arm uwu",
        "protected": "ur safe w me :3",
        "stateUnavailable": "idk whats going on 0.o",
        "alarmTriggered": "alarm triggered!! >_<",
        "triggeredBy": "it was {{sensor}}!! triggered it",
        "entryDelay": "entry delay, hurry!! · {{time}}",
        "exitDelay": "exit delay, shoo shoo · {{time}}",
        "lockedOutRemaining": "locked out, shh · {{time}}",
        "activeSensors": "{{count}} sensors active owo",
        "lastSensor": "last lil sensor: {{sensor}}",
        "lastActivity": "last lil thing: {{sensor}}",
        "activeSensors_one": "{{count}} sensor active owo"
      },
      "sections": {
        "activeSensors": "active lil sensors",
        "recentActivity": "whats been going on"
      },
      "sensors": {
        "more": "+ {{count}} more hehe",
        "noneActive": "no active sensors, so peaceful",
        "noRecentActivity": "nothin happened, so sleepy zzz"
      },
      "timers": {
        "exit_delay": "exit delay, shoo shoo",
        "entry_delay": "entry delay, hurry!!",
        "trigger_timeout": "trigger timeout",
        "lockout": "PIN lockout, oopsie"
      },
      "messages": {
        "ready": "ready uwu",
        "readyToArm": "ready to arm uwu",
        "sensorsActive": "{{count}} sensors active owo",
        "noModesEnabled": "no arm modes yet T_T go pick some in RUBISE Home Alarm pls",
        "enterPin": "gimme ur PIN pls :3",
        "pinRequired": "PIN first pls",
        "wrongPin": "nuu wrong PIN",
        "pinLocked": "PIN locked, naughty",
        "commandAccepted": "okii did it hihi",
        "commandUnavailable": "cant do that rn, sowwy",
        "commandNotAllowed": "nuh uh not allowed",
        "missingCode": "PIN first pls",
        "invalidPayload": "that command is all scrambled 0.o",
        "triggeredBy": "it was {{sensor}}!! triggered it",
        "recentActivity": "whats been going on",
        "activeSensors": "active lil sensors",
        "lastAction": "last lil thing u did",
        "sourceHealth": "r da sources feeling ok",
        "configError": "pick an alarm_control_panel entity for me pls :3",
        "eventsUnavailable": "no live updates T_T i might have to go ask over n over",
        "safetyGestureEnabled": "safety gesture is awake",
        "sensorsActive_one": "{{count}} sensor active owo"
      },
      "editor": {
        "layout": "where stuff goes",
        "autoProfile": "pick my look for me",
        "updateMode": "how i update",
        "pinEntryMode": "how u type ur PIN",
        "showRecentSensors": "show da latest lil sensors",
        "showActiveSensors": "show da active lil sensors",
        "showZones": "show comfy zones",
        "showSourceHealth": "show if sources feel ok",
        "sosEnabled": "safety gesture",
        "sosGesture": "gesture",
        "sosHoldSeconds": "hold for how many secs",
        "activityTimeFormat": {
          "label": "when stuff happened",
          "elapsed": "how long ago",
          "clock": "tick tock time",
          "both": "both pls"
        },
        "moreViewMode": {
          "label": "where da extra stuff opens",
          "takeover": "on da card",
          "dialog": "lil popup"
        },
        "language": {
          "label": "how i talk",
          "auto": "u pick",
          "description": "i talk like ur RUBISE panel, or ur Home Assistant if theres none, n english if im lost hihi"
        },
        "iconUrl": {
          "label": "ur own cute icon URL",
          "description": "gimme a link to a cute pic! if it wont load u get da RUBISE logo"
        },
        "hiddenAction": {
          "title": "super secret move",
          "enabled": "turn on da secret move",
          "description": "a sneaky lil hidden gesture for emergency/SOS, so nobody sees an SOS button shhh",
          "gesture": "gesture",
          "gestures": {
            "disabled": "napping",
            "cornerTopLeft": "hold da top left corner",
            "cornerTopRight": "hold da top right corner",
            "cornerBottomLeft": "hold da bottom left corner",
            "cornerBottomRight": "hold da bottom right corner",
            "holdDisarm": "hold da disarm button",
            "holdPinButton": "hold a keypad button"
          },
          "holdSeconds": "how long to hold it",
          "pinButton": "which keypad button",
          "confirm": "ask me first pls",
          "disarmWarning": "psst if disarm opens da PIN screen, pick a keypad button gesture too, just in case!"
        }
      },
      "more": {
        "showAll": "gimme all",
        "back": "go back",
        "close": "bye bye",
        "recentActivityTitle": "whats been going on",
        "activeSensorsTitle": "active lil sensors",
        "count": "{{count}} lil things",
        "count_one": "{{count}} lil thing"
      },
      "hiddenAction": {
        "ready": "ready when u r :3",
        "confirm": "yis do it!",
        "cancel": "nvm hehe",
        "sent": "sent it, whoosh",
        "failed": "nuu that didnt work",
        "prompt": "r u sure? confirm or cancel pls"
      },
      "sensorStates": {
        "open": "open owo",
        "closed": "closed, comfy",
        "detected": "detected owo",
        "clear": "poof",
        "active": "awake n happy",
        "inactive": "zzz",
        "wet": "all wet, splish splash",
        "dry": "nice n dry",
        "on": "on",
        "off": "off",
        "cleared": "all clear yay",
        "alarm": "alarmy",
        "triggered": "TRIGGERED!! >_<",
        "motion": "wiggles",
        "no_motion": "no wiggles",
        "normal": "normal :3",
        "idle": "chillin",
        "activity": "wiggly"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge pals",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "ur own lil sensor"
      }
    },
    "recipes": {
      "repeat": {
        "label": "repeat",
        "weekly": "every week",
        "once": "just once",
        "date": "date",
        "onceHelp": "runs once on this date, then goes nap. u can wake it up again after",
        "onceOn": "just once on {{date}}",
        "dateRequired": "pick da day it runs on pls"
      },
      "skip": {
        "skipNext": "skip da next one",
        "undo": "nvm dont skip",
        "skipping": "skipping {{date}}"
      },
      "runOnce": {
        "label": "run once, then go nap",
        "help": "goes nap after its next good run. wake it up to use it again",
        "badge": "just once",
        "rearm": "wake it up again"
      },
      "nobodyHome": {
        "label": "only when nobodys home",
        "help": "uses da household from phone departure, or every Home Assistant person if theres none. if anyone is home, or we cant check, nothing gets armed",
        "badge": "nobodys home"
      },
      "dateRange": {
        "label": "only on some dates",
        "help": "only runs between these dates, then goes nap",
        "from": "from",
        "to": "to",
        "badge": "{{start}} – {{end}}"
      },
      "randomOffset": {
        "label": "random wiggle (mins)",
        "help": "moves each start n end by up to this many mins, different every day, so da house doesnt look automated. 0 turns it off",
        "badge": "random ±{{minutes}} min"
      },
      "reactionLimits": {
        "title": "when should it react",
        "delay": "wait first (secs)",
        "delayHelp": "with a delay, da actions only run if da alarm is still da same when da wait is over",
        "cooldown": "chill time (mins)",
        "window": "only between these times",
        "windowHelp": "it can go past midnight :3",
        "mode": "only when armed as",
        "modeHelp": "checks which mode da alarm was armed in",
        "sensorAlertNote": "for a sensor alert, da mode is how da alarm is rn, n \"only when disarmed\" works while its disarmed. after a delay da actions only run if da reaction is still on n still linked to da rule",
        "delayBadge": "after {{seconds}} s",
        "cooldownBadge": "chill {{minutes}} min"
      },
      "results": {
        "skipped_by_user": "skipped",
        "household_home": "someone was home",
        "householdHomeNamed": "{{name}} was home",
        "household_unknown": "idk where a housemate was",
        "household_unavailable": "couldnt see whos home",
        "missed_while_offline": "missed it, Home Assistant was offline",
        "cooldown_active": "chill time",
        "outside_schedule": "not its days or times",
        "mode_filter_inactive": "da alarm mode didnt match",
        "state_changed_during_delay": "da alarm state changed while i was waiting",
        "action_target_not_registered": "da gadget isnt added in cute gadgets → alarm actions",
        "action_target_unavailable": "cant reach da gadget T_T",
        "action_capability_changed": "da gadget cant do this anymore",
        "action_confirmation_required": "u gotta confirm da action in da routine",
        "action_target_excluded": "da gadget got removed from alarm actions",
        "action_validation_failed": "da action settings dont fit da gadget",
        "incomplete_action": "an action isnt finished",
        "service_call_timeout": "Home Assistant took too long to say yes"
      },
      "errors": {
        "once_date_in_past": "that date n time already passed, silly",
        "date_range_in_past": "those dates r already over",
        "no_next_run": "theres no next run to skip",
        "smart_arm_rule_revision_conflict": "someone changed this rule somewhere else, like in da RUBISE app. reload n try again pls",
        "invalid_recurrence": "pick a repeat setting that works pls",
        "nobody_home_requires_arm": "\"only when nobodys home\" is just for arming",
        "invalid_date_range": "da start date has to be on or b4 da end date",
        "invalid_random_offset": "da random wiggle has to be 0 to 60 mins",
        "invalid_cooldown_seconds": "chill time has to be 0 to 1440 mins",
        "invalid_delay_seconds": "da wait has to be 0 to 3600 secs",
        "invalid_time_window": "start n end cant be da same, silly",
        "scheduler_unavailable": "da scheduler isnt awake yet. try again in a sec",
        "tag_is_personal": "this is someones personal tag, so it cant run actions",
        "tag_already_used": "another tag in this list already uses it",
        "tag_not_in_home_assistant": "Home Assistant doesnt have this tag anymore T_T",
        "alarm_step_not_allowed": "pick what da alarm does under alarm, not as an action"
      },
      "title": "lil routines",
      "description": "lil routines do simple stuff when da alarm changes or when its time. they can play w lights, switches, scenes, scripts or send compat events. they dont replace Home Assistant automations, theyre just cute alarm shortcuts",
      "time": {
        "automaticTimezone": "uses Home Assistant time by itself ({{timezone}}). if u change timezone or 12/24-hour style, da schedule follows along"
      },
      "tabs": {
        "alarmReactions": "alarm reactions",
        "actionSchedules": "lil action schedules",
        "vacationSchedules": "vacation schedules",
        "alarmScheduler": "alarm bedtime planner",
        "smartArmTriggers": "smart arm triggers",
        "tags": "tags"
      },
      "help": {
        "alarmReactions": "do stuff when da alarm changes, like triggered, armed away or disarmed, or when a linked sensor alert rule fires",
        "actionSchedules": "do stuff at a set time. u can also make it only for one alarm mode",
        "vacationSchedules": "makes it look like ur home while ur away or vacation mode is on",
        "alarmScheduler": "arms da alarm by itself at set times. it can disarm too if u want, but be careful with that pls",
        "smartArmTriggers": "let sensors u pick ask to arm da alarm da normal way. smart arm can only arm, it never disarms da alarm"
      },
      "alarmReactions": "alarm reactions",
      "inputAdapters": "input adapters",
      "vacationSchedules": "vacation schedules",
      "addAlarmAction": "new alarm action",
      "editAlarmAction": "fix up alarm action",
      "addSchedule": "new schedule",
      "editSchedule": "fix up schedule",
      "noAlarmActions": "no alarm actions yet",
      "noSchedules": "no schedules yet",
      "noActions": "no actions",
      "test": "test it",
      "testing": "testing...",
      "fired": "did it yay!",
      "confirmDelete": "yeet {{name}}?? everything it remembers goes too",
      "testLiveConfirm": "this is a real test of {{name}} n does {{count}} real action(s)! it might move real gadgets or change da alarm state. go on?",
      "testUnnamedRecipe": "this routine",
      "operationalStates": {
        "active": "ready uwu",
        "suspended": "on pause",
        "needs_attention": "needs a hug",
        "invalid": "hmm thats not right"
      },
      "issues": {
        "invalid_recurrence": "repeat setting is wonky",
        "invalid_date_range": "da dates r wonky",
        "invalid_random_offset": "random wiggle is wonky",
        "nobody_home_requires_arm": "nobodys home check is only for arming",
        "invalid_cooldown_seconds": "chill time is wonky",
        "invalid_delay_seconds": "da wait is wonky",
        "invalid_time_window": "da time window is wonky",
        "invalid_days": "da days r wonky",
        "action_target_removed": "an action target got removed",
        "action_target_disabled": "an action target is napping",
        "action_target_purged": "an action target is gone forever",
        "recipe_changed_while_suspended": "da routine changed while it was on pause",
        "approval_required": "needs a yes from an administrator",
        "approval_revoked": "da administrator took da yes back",
        "approval_schedule_changed": "schedule changed, so da yes doesnt count anymore",
        "legacy_pin_migration_review_required": "needs a look after i took out da old saved PIN power",
        "invalid_name": "that name doesnt work",
        "invalid_alarm_action": "that alarm action doesnt work",
        "days_required": "pick at least one day pls",
        "invalid_time": "that time doesnt work",
        "invalid_timezone": "thats not a real IANA timezone",
        "scheduled_disarm_not_allowed": "nobody said scheduled disarm is ok",
        "id_required": "da routine lost its identifier 0.o",
        "trigger_states_required": "pick at least one alarm state or sensor alert rule",
        "invalid_trigger_state": "i dont know one of these trigger states",
        "invalid_sensor_alert_rule_ids": "a linked sensor alert rule doesnt work",
        "too_many_sensor_alert_rules": "no more than 16 sensor alert rules pls",
        "invalid_start_time": "that start time doesnt work",
        "action_required": "add at least one action pls",
        "invalid_event_action": "ur own event action doesnt work",
        "invalid_service_action": "that Home Assistant service action doesnt work",
        "invalid_mode_filter": "that alarm mode limit doesnt work",
        "no_end_action": "if theres an end time i need an end action too",
        "too_many_actions": "too many actions, im dizzy",
        "invalid_action": "that action doesnt work",
        "invalid_json_payload": "da action data isnt real JSON",
        "json_payload_must_be_object": "action data has to be a JSON object",
        "manual_action_acknowledgement_required": "an administrator has to say ok to a compat action",
        "missing_event_type": "ur event name is missing or doesnt work",
        "action_payload_too_large": "da action data is too chonky"
      },
      "actions": {
        "title": "do thingies",
        "add": "new action",
        "addReaction": "new reaction",
        "deviceAction": "gadget action",
        "deviceActionHelp": "control a Home Assistant thingy RUBISE knows, like a light, switch, scene, script or helper",
        "customEvent": "ur own event",
        "customEventHelp": "a custom event fires a Home Assistant event, for automations or integrations RUBISE doesnt control itself",
        "editorHelp": "pick a target from da list if its there. only type da entity ID when it isnt",
        "eventType": "event type",
        "eventData": "event data JSON",
        "eventDataHelp": "has to be real JSON. just use {} if u dont need data",
        "customEvents": "ur own events",
        "devicesGroup": "cute gadgets",
        "eventOptionPrefix": "[event] {{name}}",
        "noTargets": "no targets yet. add one in cute gadgets or type an entity ID",
        "compatibilityWarning": "big brain service calls skip da normal action editor. RUBISE still checks domain, service, entity n data when it runs",
        "compatibilityAcknowledge": "i get it, this compat action might move da Home Assistant entity i picked",
        "entityId": "entity ID",
        "state": "state",
        "entityNotFound": "couldnt find that entity in Home Assistant",
        "selectAction": "pick an action...",
        "service": "service, like turn_on",
        "types": {
          "device": "gadget action",
          "homeAssistantService": "Home Assistant service",
          "sceneScript": "scene or script",
          "customEvent": "ur own event"
        },
        "helpers": {
          "device": "control a Home Assistant thingy RUBISE knows, like a light, switch, scene, script or helper",
          "homeAssistantService": "call a Home Assistant service like light.turn_on, switch.turn_off or script.turn_on",
          "sceneScript": "turn on a scene or run a script",
          "customEvent": "fire a Home Assistant event for other automations or integrations",
          "eventData": "event data has to be real JSON. just use {} if u dont need any",
          "serviceData": "optional Home Assistant service data as JSON. just use {} if u dont need any"
        },
        "editor": {
          "type": "what kinda action",
          "target": "target",
          "chooseRegisteredTarget": "pick a target u already added",
          "manualEntityId": "type da entity ID",
          "manualEntityHelp": "only for when da target isnt in da list",
          "noTargets": "no targets added yet. type a Home Assistant entity ID pls",
          "remove": "yeet da action",
          "serviceName": "service name",
          "serviceData": "service data JSON",
          "addSuccessAction": "add a yay it worked action",
          "addReactionAction": "add a reaction action",
          "addScheduledAction": "add a scheduled action",
          "addStartAction": "add a start action",
          "addEndAction": "add an end action"
        },
        "validation": {
          "invalidJson": "event data has to be real JSON. use {} if u dont need any"
        }
      },
      "dialogs": {
        "addReaction": "new alarm reaction",
        "editReaction": "fix up alarm reaction",
        "reactionSubtitle": "do a Home Assistant action when da alarm gets into these states or a linked sensor alert goes off",
        "triggerHelp": "pick which alarm states run this. like triggered turns on da lights when da alarm goes off",
        "sensorAlertTriggerHelp": "pick sensor alert rules that run this when they fire, even if no phone gets da alert. use alarm states, sensor alert rules or both",
        "noSensorAlertRules": "no sensor alert rules yet. add one in sensor boops",
        "actionScheduleSubtitle": "do stuff at da same time every day. u can keep it to one alarm mode if u want",
        "vacationSubtitle": "look like someones home while ur away or while vacation mode is active",
        "alarmScheduleSubtitle": "ask da alarm to arm, or disarm if u allow it, da normal safe way",
        "overnightHelp": "overnight works too! 22:00 to 06:00 starts on da day u picked n keeps going til da next morning"
      },
      "validation": {
        "nameRequired": "need a name pls",
        "daysRequired": "pick at least one day pls",
        "invalidTime": "type a real time pls",
        "invalidJson": "event data has to be real JSON. use {} if u dont need any",
        "triggerRequired": "pick at least one alarm state or sensor alert rule"
      },
      "modeFilters": {
        "always": "always",
        "disarmed": "only when disarmed",
        "armedHome": "only when armed home",
        "armedAway": "only when armed away",
        "armedNight": "only when armed night",
        "armedVacation": "only when armed vacation",
        "armedCustomBypass": "only when armed custom bypass"
      },
      "actionSchedules": {
        "add": "new action schedule",
        "edit": "fix up action schedule",
        "modeFilter": "only in this alarm mode",
        "startActions": "start actions",
        "endActions": "end actions",
        "endActionsHelp": "end actions run at da end time, in da order u see. they r saved apart from da start ones",
        "regenerateEndActions": "make da end actions again",
        "regenerateConfirm": "swap da end actions for safe opposites of da start actions?",
        "empty": {
          "title": "no action schedules yet",
          "description": "add one n do simple Home Assistant stuff at da same time"
        }
      },
      "reactions": {
        "add": "new reaction",
        "edit": "fix up reaction",
        "sensorAlertBadge": "sensor alert: {{name}}",
        "ruleRemoved": "da rule is gone"
      },
      "schedules": {
        "addActionSchedule": "new action schedule",
        "addVacationSchedule": "new vacation schedule"
      },
      "scheduler": {
        "add": "new alarm schedule",
        "edit": "fix up alarm schedule",
        "alarmAction": "alarm action",
        "time": "time",
        "timezone": "timezone",
        "scopedApprovalHelp": "saving changes takes away da old ok. an admin has to check n ok exactly this action, time, repeat n what happens after b4 u can turn it on. times follow Home Assistant by themselves",
        "approved": "got a yes",
        "approvalRequired": "needs a yes",
        "reviewApprove": "look n say yes",
        "approvalConfirm": "say yes to exactly this schedule? if da action, times, repeat or yay actions change later, da yes is gone. da time follows Home Assistant by itself",
        "allowDisarm": "let this schedule disarm da alarm",
        "allowDisarmHelp": "disarming on a schedule can make home less safe. only for routines u really trust pls",
        "disarmWarning": "careful! scheduled disarm makes u less safe. only for routines u really trust",
        "disarmBadge": "scheduled disarm",
        "successActions": "stuff to do after it works",
        "successActionsHelp": "optional stuff that only runs after da scheduled alarm action worked",
        "empty": {
          "title": "no alarm schedules yet",
          "description": "add one n da alarm arms all by itself"
        },
        "actions": {
          "armHome": "arm home",
          "armAway": "arm away",
          "armNight": "arm night",
          "armVacation": "arm vacation",
          "armCustomBypass": "arm custom bypass",
          "disarm": "disarm pls"
        },
        "pinPolicies": {
          "backend": "same as alarm settings",
          "always": "always ask for a PIN",
          "never": "no PIN, but only if da backend says ok"
        },
        "validation": {
          "disarmRequiresConfirmation": "tick da scheduled disarm confirm b4 u save a disarm schedule pls"
        }
      },
      "smartArm": {
        "add": "new smart arm trigger",
        "enableFeature": "wake up smart arm triggers",
        "globalStatus": "smart arm",
        "enabled": "awake",
        "disabled": "napping",
        "invalid": "hmm thats not right",
        "rulesConfigured": "rules set up",
        "conditions": "conditions",
        "cooldown": "{{seconds}}s chill time",
        "oncePerWindow": "once per schedule window",
        "delay": "wait b4 arming",
        "lastResult": "how it went last",
        "lastOk": "ready to arm uwu",
        "test": "test it",
        "testWouldRun": "da test would ask to arm",
        "testWouldNotRun": "da test wouldnt run",
        "sourceUnknown": "idk this source",
        "safetyNote": "smart arm triggers only ask da normal alarm to arm. they cant disarm, skip PIN rules or change da alarm state themselves, promise",
        "armOnlyWarning": "smart arm can only arm. use da alarm scheduler to disarm by clock, n only if u allow it there",
        "empty": {
          "title": "no smart arm triggers yet",
          "description": "add one so a sensor u trust can ask to arm when everythings right"
        },
        "pending": {
          "title": "smart arm is about to arm",
          "runsAt": "runs at",
          "cancel": "stop da arming"
        },
        "dialog": {
          "add": "new smart arm trigger",
          "edit": "fix up smart arm trigger",
          "subtitle": "pick a sensor, a trigger, how to arm, a schedule n safety stuff. it only ever asks to arm"
        },
        "templates": {
          "title": "cute starter templates",
          "leave_house": {
            "title": "bye bye house",
            "description": "use da last door, gate or outside door to ask for arm away"
          },
          "bedtime": {
            "title": "sleepy time zzz",
            "description": "use a hallway or bedroom sensor to ask for arm night in da evening"
          },
          "manual_sensor": {
            "title": "ur own lil sensor",
            "description": "start w a simple sensor that asks to arm"
          },
          "area_protection": {
            "title": "guard a lil area",
            "description": "use a sensor in one area to ask for a mode after a lil wait"
          }
        },
        "sections": {
          "source": "where from",
          "trigger": "trigger",
          "action": "what to ask for",
          "schedule": "schedule",
          "conditions": "safety stuff"
        },
        "fields": {
          "name": "trigger name",
          "enabledHelp": "napping smart arm triggers stay saved but dont ask to arm",
          "manualEntity": "type da Home Assistant entity ID",
          "durationSeconds": "how long in secs",
          "windowSeconds": "close window in secs",
          "delaySeconds": "wait b4 arming in secs",
          "pinPolicy": "PIN rules",
          "allowCancel": "u can cancel while its waiting",
          "allowCancelHelp": "if da sensor flips back during da wait, da arming is cancelled. not for “gets active” and “opens” tho, cuz buttons and motion sensors calm down by themselves",
          "from": "from",
          "to": "to",
          "timezone": "timezone",
          "blockTriggered": "dont arm while da alarm is triggered",
          "blockTriggeredHelp": "dont ask to arm while da alarm is going off",
          "blockPending": "dont arm while da alarm is pending",
          "blockPendingHelp": "dont pile up smart arm asks during entry or exit delay",
          "blockSos": "dont arm during SOS / Duress",
          "blockSosHelp": "emergency incidents stop da automatic arming",
          "cooldownSeconds": "chill time in secs",
          "disarmBlockSeconds": "wait after a disarm (secs)",
          "disarmBlockHelp": "da sensor cant arm dis soon after u disarm, so coming home doesnt arm it again. 0 turns it off",
          "oncePerWindow": "once per schedule window",
          "oncePerWindowHelp": "da same trigger only arms once in one time window"
        },
        "sources": {
          "choose": "pick da sensor",
          "managed": "sensors i look after",
          "rfBridge": "RF Bridge sensors",
          "binarySensors": "Home Assistant binary sensors",
          "sensor": "managed sensor",
          "rf_bridge_sensor": "RF Bridge sensor",
          "ha_binary_sensor": "Home Assistant binary sensor",
          "service": "service source"
        },
        "sourceHelp": "use sensors u trust that really show ur here or leaving. not ones that flip flop or go off by accident a lot pls",
        "triggers": {
          "becomesActive": "gets active",
          "becomesInactive": "calms down",
          "opens": "opens",
          "closes": "closes",
          "activeFor": "active for",
          "inactiveFor": "quiet for",
          "opensThenCloses": "opens then closes"
        },
        "triggerHelp": "pick what da sensor has to do to ask for arming. ones with a wait time wait first, then check da conditions",
        "pinPolicies": {
          "useAlarmSettings": "same as alarm settings",
          "neverRequirePin": "no PIN, but only if da backend says ok",
          "requireConfirmation": "ask me first pls"
        },
        "schedule": {
          "always": "always awake",
          "scheduled": "on a schedule",
          "disabled": "napping"
        },
        "scheduleHelp": {
          "always": "this trigger can ask to arm anytime",
          "scheduled": "this trigger only asks to arm in da time u picked. overnight works too",
          "disabled": "its saved but wont ask to arm til u wake it up again"
        },
        "validation": {
          "sourceRequired": "pick a sensor or type a Home Assistant binary sensor entity pls"
        },
        "blockReasons": {
          "household_home": "someones home",
          "household_unknown": "idk where a housemate is",
          "household_unavailable": "cant see whos home",
          "none": "nothing stopping it",
          "allowed": "its ok",
          "disabled": "napping",
          "feature_disabled": "smart arm is napping",
          "rule_disabled": "da rule is napping",
          "global_disabled": "smart arm is napping",
          "validation_failed": "didnt pass da check",
          "schedule_disabled": "da schedule is napping",
          "schedule_inactive": "not da schedules time",
          "outside_schedule": "not da schedules time",
          "alarm_state_not_allowed": "not in this alarm state",
          "alarm_triggered": "alarm is triggered",
          "alarm_pending": "alarm is pending",
          "sos_active": "SOS / Duress is active",
          "pending_rule_exists": "another smart arm is already waiting",
          "pending_exists": "another smart arm is already waiting",
          "cooldown_active": "still chilling",
          "already_fired_this_window": "already ran in this window",
          "already_ran_this_window": "already ran in this window",
          "zone_not_clear": "a zone that must be clear is active",
          "clear_zone_active": "a zone that must be clear is active",
          "sensor_not_clear": "a sensor that must be clear is active",
          "clear_sensor_active": "a sensor that must be clear is active",
          "entity_condition_failed": "entity isnt how it should be",
          "required_entity_inactive": "an entity i need isnt active",
          "required_entity_active": "an entity that should be quiet is active",
          "motion_recently_detected": "didnt see motion lately",
          "no_motion_window": "there was motion n there shouldnt be",
          "manual_disarm_block": "u disarmed it by hand, so im not arming",
          "presence_home": "presence says someones home",
          "presence_away": "presence says everyones away",
          "requires_confirmation": "needs a yes first",
          "pending_expired": "da wait ended while Home Assistant was sleepin",
          "confirmation_not_sent": "no phone to ask :c",
          "dependency_suspended": "paused: a sensor it uses got turned off or removed",
          "no_matching_rule": "no rule matches",
          "unknown_source": "idk this source",
          "source_inactive": "source is quiet",
          "trigger_not_matched": "da trigger didnt match",
          "waiting_for_close": "waiting for it to close",
          "rule_not_found": "couldnt find da rule",
          "disarm_not_supported": "smart arm cant disarm",
          "invalid_alarm_action": "that arm action doesnt work",
          "source_required": "need a source pls",
          "invalid_schedule": "da schedule is wonky",
          "days_required": "pick at least one day pls",
          "location_profile_disabled": "this phone departure profile is napping",
          "location_safety_ack_required": "say ok to da safety note first",
          "location_entity_required": "need a presence entity pls",
          "location_invalid_entity": "that presence entity doesnt work",
          "location_state_unsafe": "idk where they r or cant reach it",
          "location_not_home_before_departure": "it wasnt home b4 leaving",
          "location_not_away": "its not away from home",
          "location_not_everyone_away": "not everyone u picked is away",
          "location_stale": "last presence update is too old",
          "location_condition_failed": "a dont arm condition is active",
          "location_episode_active": "already counting down from a departure",
          "location_episode_completed": "already ran for this departure",
          "location_alarm_not_disarmed": "da alarm isnt disarmed",
          "user_absent": "theyre marked away"
        }
      },
      "locationAware": {
        "departureSystem": {
          "peerRefresh": "ask da other phones where they r when someone leaves",
          "peerRefreshHelp": "arming waits up to 60 seconds after da grace period for them to answer. phones with location updates off never get asked",
          "createdOn": "made on {name}",
          "unknownPhone": "some phone",
          "reportingOff": "location updates r off",
          "reportingZones": "only tells me zones",
          "reportingInterval": "tells me every {minutes} min",
          "homeNetworks": "{count} home Wi-Fi networks",
          "departureGrace": "departure range: {meters} m",
          "wifiArming": "home Wi-Fi arming",
          "wifiArmingHelp": "{name} says when it leaves ur home Wi-Fi. RUBISE still decides n does every household check",
          "wifiModes": {
            "wifi_and_location": "Wi-Fi n location (safest)",
            "wifi_or_location": "Wi-Fi or location",
            "wifi_only": "just Wi-Fi"
          },
          "wifiGrace": "mins away from home Wi-Fi",
          "wifiOnlyWarning": "Wi-Fi can drop for lots of reasons, like da router restarting or bad signal. w just Wi-Fi da grace period is ur only protection!",
          "wifiOnlyAck": "i get it, arming from just Wi-Fi is risky",
          "wifiOnlyAckRequired": "tick da Wi-Fi only warning b4 saving pls",
          "exempt": "ignores whos home",
          "exemptLabel": "arm even if others r home",
          "exemptHelp": "skips da household check for this rule. only for home or night modes pls",
          "exemptAck": "i get it, this rule can arm da alarm w ppl inside",
          "exemptAckRequired": "tick da household check warning b4 saving pls",
          "householdTitle": "household check",
          "householdHelp": "departure rules dont arm while anyone else RUBISE tracks is home. everyone a rule watches counts, plus da ppl u tick here",
          "householdOffWarning": "da household check is off! each rule arms by itself, even if someone else is still home",
          "unknownAsHome": "if idk where they r, say theyre home",
          "unknownAsHomeWarning": "if this is on, one phone thats off or offline stops every departure rule",
          "extraPeople": "count these ppl too:",
          "state": {
            "home": "home",
            "away": "away",
            "unknown": "idk owo",
            "absent": "away"
          }
        },
        "title": "arm when phones leave",
        "description": "arms da alarm when da ppl or phones u pick leave home, if u want. it only uses Home Assistants home zone",
        "globalEnabled": "turn on arming when phones leave",
        "add": "new phone arming profile",
        "minutes": "min grace",
        "graceRadiusSummary": "+ {distance} {unit} map margin",
        "episode": "episode",
        "resetEpisode": "start da episode over",
        "testWouldArm": "da test would ask to arm",
        "testWouldNotArm": "da test wouldnt arm",
        "testArmAccepted": "test arm got a yes",
        "testArmFailed": "test arm failed T_T",
        "safetyNote": "this is optional n super careful. it never disarms, only saves GPS locations if u turn that on, n checks da alarm is still disarmed b4 it asks to arm",
        "armOnlyWarning": "this can only arm. it never disarms n never skips da normal alarm rules",
        "policyHelp": "specific person watches just one person. any selected goes with da first one who leaves home. everyone selected waits til they r all away",
        "behavior": {
          "autoArm": "arm by itself",
          "quickArmPrompt": "send a quick arm notif",
          "monitorOnly": "just watch",
          "help": "pick what happens after da grace period is over n all da safety checks r good"
        },
        "noPresenceEntities": "no person or device_tracker entities. make a Home Assistant person or device tracker first pls",
        "noNotificationDestination": "no notif gadgets yet",
        "safetyAckText": "read this b4 turning it on pls! if idk where a phone is i dont arm, n after a restart phones that r already away have to come home n leave again first",
        "setupAndTest": "set up n test",
        "setupPrimary": "set up arming when phones leave",
        "onboardingAction": "new profile",
        "viewSetupSteps": "show me how",
        "warning": {
          "title": "ur phone might be slow to tell me",
          "body": "this needs Home Assistant presence updates. phones can be late w GPS bc of battery, mobile data, da system or Companion App limits. try it w ur own phone b4 u count on it pls",
          "learnMore": "open da setup n test guide",
          "dismissForever": "never show again",
          "dismissConfirmBody": "hide this warning about slow phones? u can bring it back in System > UI Settings"
        },
        "liveMap": {
          "action": "live location test",
          "actionShort": "live test",
          "openForProfile": "live location test for this profile",
          "title": "live home zone test",
          "description": "check da Home Assistant home zone n where da phones r rn",
          "safetyNote": "just for looking! it never changes da alarm state n RUBISE doesnt save where uve been",
          "trackedOnly": "only tracked phones",
          "allLocationDevices": "every HA gadget w a location",
          "deviceScope": "which gadgets to show",
          "homeZone": "home zone",
          "devices": "gadgets n how tracking goes",
          "available": "here :3",
          "unavailable": "not here rn T_T",
          "needsAttention": "needs a hug",
          "takeoverPending": "this gadget saw another Home Assistant user reconnect at {{time}}. i didnt give them any power. check da account n revoke this registration if u expected it",
          "roleRequestPending": "wants to be: {{role}}. alarm controls r on pause til u sort it out in gadget setup",
          "denyRoleRequest": "say no to da role",
          "denyRoleConfirm": "say no to {{role}}? da role it has now n its registration stay",
          "orphanedTransport": "couldnt delete da old Home Assistant mobile app transport by myself. it has no RUBISE power, so remove da old Home Assistant device entry when u tidy up",
          "radius": "radius",
          "sourceHomeAssistant": "from: Home Assistant",
          "centerConfigured": "center is set",
          "coordinatesHidden": "RUBISE diagnostics never show coordinates, shhh",
          "homeZoneNeedsAttention": "Home Assistant didnt give me a home zone location n radius i can use",
          "liveDiagnosticOnly": "just live diagnostics",
          "diagnosticOnly": "just to look at. da Home Assistant state is still da boss for departure arming",
          "coordinatesAvailable": "have coordinates",
          "coordinatesUnavailable": "no coordinates",
          "mapPreviewLimited": "map preview is limited",
          "nativeRendererUnavailable": "cant use da normal map",
          "fallbackDiagram": "home zone drawing",
          "retryRenderer": "try da map again",
          "copySafeDiagnostics": "copy safe diagnostics",
          "copied": "copied hihi",
          "refreshState": "refresh live state",
          "profileSelector": "testing profile",
          "allProfiles": "all profiles",
          "trackedByRubise": "RUBISE is watching it",
          "trackedByProfile": "{profile} is watching it",
          "diagnosticsOnly": "just diagnostics",
          "historicalSnapshot": "old snapshot",
          "historicalDiagnosticSnapshot": "old diagnostic snapshot. da live Home Assistant state is still da boss",
          "lastUpdated": "last updated",
          "updatedSeconds": "updated {seconds}s ago",
          "updatedMinutes": "updated {minutes} min ago",
          "updatedHours": "updated {hours} h ago",
          "updatedDays": "updated {days} days ago",
          "unknownAge": "idk when it last updated",
          "accuracy": "accurate to +/- {meters} m",
          "notStored": "live locations only show in this preview, RUBISE doesnt save them",
          "noProfiles": "no awake phone departure profiles yet",
          "noEntities": "nothing w a location to show here",
          "noMarkerExplanation": "departure arming can still use home/away, theres just no live marker",
          "visualOnly": "diagnostic drawing",
          "insideVisual": "looks inside da home zone",
          "outsideVisual": "looks outside da home zone",
          "mapUnavailable": "no map preview. arming when phones leave still works fine",
          "diagnosticListAvailable": "da live list is still here n nothing will happen to da alarm",
          "readinessResult": "how ready it is",
          "simulationResult": "pretend departure",
          "unnamedProfile": "profile w no name",
          "stale": "old news",
          "states": {
            "home": "home",
            "not_home": "away",
            "away": "away",
            "unknown": "idk owo",
            "unavailable": "not here rn T_T",
            "namedZone": "{state}"
          }
        },
        "status": {
          "noProfiles": "off - no profiles",
          "paused": "on a break",
          "monitoring": "watching {count} profiles"
        },
        "master": {
          "title": "phone departure automation",
          "description": "if its off, all phone departure profiles r on pause. alarm buttons n saved profiles stay da same"
        },
        "readiness": {
          "ready": "ready uwu",
          "paused": "on a break",
          "needs_home_zone": "needs a hug",
          "needs_presence_entity": "needs a hug",
          "entity_unavailable": "needs a hug",
          "presence_stale": "needs a hug",
          "needs_notification_target": "needs someone to notif",
          "coordinates_unavailable": "no map marker",
          "invalid_profile": "needs a hug",
          "condition_error": "blocked",
          "blocked": "blocked",
          "waiting_for_departure": "waiting for someone to leave",
          "grace_active": "grace period",
          "already_armed": "skipped",
          "suppressed": "held back"
        },
        "readinessDescriptions": {
          "ready": "da profile has everything it needs for a safe departure yay",
          "feature_disabled": "phone departure or smart arm is on pause",
          "location_profile_disabled": "da profile is saved but napping",
          "needs_home_zone": "cant get da Home Assistant home zone location or radius",
          "needs_presence_entity": "pick a person or device_tracker entity that works pls",
          "entity_unavailable": "idk where da presence entity is or cant reach it",
          "presence_stale": "da phone or person hasnt told me anything lately",
          "notification_target_required": "pick at least one notif gadget or group b4 u wake up this profile pls",
          "notification_target_unavailable": "da departure notif target has no awake gadgets",
          "coordinates_unavailable": "this tracker only tells me da zone. departure arming might still work but i cant show da marker",
          "invalid_profile": "da profile has missing or wonky settings",
          "condition_error": "couldnt check a dont arm condition",
          "location_condition_failed": "a dont arm condition is active",
          "already_armed": "da alarm isnt disarmed, so i wont ask to arm",
          "waiting_for_departure": "waiting for someone to really go from home to away",
          "already_away_no_episode": "its already away. come home n leave again to start a new departure",
          "grace_active": "someone left n da grace period is running",
          "suppressed": "u disarmed by hand, so i wont ask to arm again for this departure",
          "allowed": "all checks passed yay",
          "location_not_away": "da entity isnt away from home",
          "location_not_everyone_away": "not everyone u picked is away yet",
          "location_grace_radius_unavailable": "da map margin needs live coordinates for da tracker u picked",
          "location_within_grace_radius": "da tracker looks inside da home zone plus da diagnostic map margin",
          "location_stale": "presence info is too old",
          "location_alarm_not_disarmed": "da alarm isnt disarmed",
          "paused_alarm_not_disarmed": "location refresh is on pause bc da alarm isnt disarmed. i start checking again when it is",
          "diagnostic_map_margin_only": "da margin is just to look at. da Home Assistant home/away state is still da boss",
          "stale_home_verification_disabled": "this profile doesnt check old home updates",
          "fresh_home": "theyre home n i heard from them lately",
          "stale_home": "theyre still home but havent said anything lately",
          "no_companion_refresh_target": "this profile has no Companion App notif gadget that works",
          "multiple_companion_refresh_targets": "found more than one Companion App target. pick one pls",
          "stale_home_no_refresh_target": "da home update is old, but RUBISE has no Companion App gadget to ask",
          "location_refresh_pending": "already asked for a location n waiting",
          "location_refresh_cooldown": "i just asked for a location! RUBISE is waiting a bit b4 asking again",
          "location_refresh_no_timely_response": "Home Assistant said ok to da refresh, but da tracker didnt update in time",
          "location_refresh_command_received_no_tracker_yet": "da phone seems to have got it, but Home Assistant hasnt got a new tracker update yet",
          "location_refresh_phone_ack_no_tracker_update": "da phone seems to have got it, but Home Assistant got no new tracker update b4 da late window ran out",
          "location_refresh_no_phone_ack": "RUBISE couldnt tell if da phone got da refresh, n da tracker didnt update",
          "location_refresh_no_response": "no new Home Assistant location b4 da late window ran out",
          "location_refresh_no_response_final": "da tracker didnt update b4 da late window ran out",
          "location_refresh_request_failed": "Home Assistant said no to da companion location refresh",
          "last_update_trigger_push_notification": "da Companion App said a push notif made it update da location",
          "last_update_trigger_observed": "da Companion App last-update-trigger sensor changed after i asked",
          "tracker_updated_after_refresh": "Home Assistant updated this tracker after i asked",
          "tracker_updated_still_home": "da tracker updated after i asked n its still home",
          "tracker_updated_away": "da tracker updated after i asked n its away. i still need a normal home to away change to arm",
          "tracker_updated_unavailable": "da tracker updated after i asked but its unknown or unavailable",
          "home_update_not_stale": "da home update isnt old enough to ask again",
          "not_home": "da phone or person isnt home rn",
          "companion_location_refresh_unavailable": "cant use da companion location refresh rn",
          "quick_arm_device_required": "pick who gets da quick arm notif pls",
          "quick_arm_user_required": "pick da RUBISE bestie allowed to use this no-PIN quick arm",
          "quick_arm_no_pin_ack_required": "say ok to da no-PIN quick arm warning b4 u wake up this profile",
          "quick_arm_prompt_failed": "RUBISE couldnt send da quick arm notif T_T",
          "monitor_only": "this profile only writes down what happened. it doesnt arm or ask u anything",
          "stale_departure_episode": "this quick arm button is from an old departure",
          "user_absent": "on pause while theyre marked away. it wakes up by itself when theyre back"
        },
        "map": {
          "title": "home zone preview",
          "currentHomeZone": "home zone rn",
          "radius": "radius: {radius} m",
          "homeZoneNeedsAttention": "da home zone needs a hug! RUBISE cant safely arm when phones leave til Home Assistant has a real home location n radius",
          "liveLocationNote": "live locations only show in this preview, RUBISE doesnt save them",
          "coordinatesUnavailable": "no coordinates, this tracker only tells me da zone",
          "coordinatesUnavailableShort": "no map marker, this tracker only tells me da zone",
          "lastUpdated": "last updated",
          "updatedSeconds": "updated {seconds}s ago",
          "accuracy": "accurate to +/- {meters} m",
          "diagnosticOnly": "da map is just to look at, da Home Assistant state is still da boss for automations",
          "markerAvailable": "map preview is ready",
          "noSelectedTrackers": "no trackers picked yet"
        },
        "history": {
          "title": "what phones did when leaving",
          "description": "da latest arming choices, tracker updates, refreshes, grace periods n how it went. just for looking, it never controls arming",
          "unavailable": "cant show what phones did rn",
          "disabledNotice": "phone departure history is on pause. arming when phones leave still works, i just dont write anything down",
          "capacityWarning": "cleaned up some old phone departure records bc da list got too full",
          "enabled": "write down what phones do when leaving",
          "enabledHelp": "keeps a short history of who came n left, refresh asks, grace periods n how da arming went",
          "retention": "keep for",
          "retentionHelp": "old records get cleaned up by themselves after this time",
          "longRetentionConfirm": "keeping it long can show da houses routines n takes more space. keep it this long?",
          "days": "{count} day(s)",
          "coordinatePolicy": "save coordinates",
          "coordinatePolicyHelp": "default is none. approximate n exact snapshots r just for fixing stuff n never show in bulk history, notifs or logs",
          "exactCoordinatesConfirm": "exact locations can show where ppl in da house go, n they stay here til cleanup. save exact coordinates?",
          "detailedUpdates": "write down every lil tracker update",
          "detailedUpdatesHelp": "when its on, we also keep tracker updates that matter, not just da summary",
          "coordinateScope": "which coordinates to save",
          "profileSection": "what happened",
          "profileSectionHelp": "pick if this profile saves extra tracker updates or has its own rule for location snapshots",
          "profileDetailedUpdates": "write down every lil update for this profile",
          "profileDetailedUpdatesHelp": "for checking one phone or person, without saving extra details for everyone",
          "profileCoordinatePolicy": "save coordinates for this profile",
          "profileCoordinatePolicyHelp": "global uses da phone departure activity history setting for everyone",
          "clearConfirm": "poof phone departure history?? alarm history, notif history n profile settings r safe",
          "retry": "try again pls",
          "downloadSnapshot": "download da history snapshot",
          "downloadSnapshotFailed": "couldnt download da phone departure history T_T",
          "downloadSnapshotPrivacy": "only has da safe list view. no exact coordinates, PINs, tags, credentials, notif tokens or raw tracker data inside",
          "clear": "poof da history",
          "open": "see what happened",
          "modalTitle": "what phones did when leaving",
          "modalDescription": "latest tracker updates, refreshes, grace periods n arming, so da main page doesnt have to load it all",
          "settings": "history settings",
          "advancedFilters": "filters",
          "calendarView": "calendar",
          "monthPrevious": "month b4",
          "monthNext": "month after",
          "calendarUnavailable": "cant show da calendar rn",
          "coordinateMarker": "{count} location",
          "selectedDay": "day u picked: {day}",
          "noActivityForDay": "no phones did anything that day",
          "lastActivity": "last thing that happened",
          "noRecentActivity": "nothin happened, so sleepy zzz",
          "viewActivity": "see what happened",
          "closeDetail": "close it",
          "viewOnMap": "show on da home zone test map",
          "loadMore": "show more",
          "noRecords": "nothing matches this",
          "unknownProfile": "idk this profile",
          "noReason": "no extra reason written down",
          "coordinatesStored": "coordinates saved",
          "coordinatesHidden": "no coordinates saved",
          "coordinatesHiddenHelp": "da location is off for this record, not in Home Assistant, or hidden by ur rules",
          "coordinateSnapshotVisible": "u only see da coordinates here bc someone turned that on",
          "ranges": {
            "1": "last 24 hours",
            "7": "last 7 days",
            "30": "last 30 days",
            "90": "last 90 days"
          },
          "filters": {
            "timeRange": "when",
            "profile": "profile",
            "entity": "person or tracker",
            "category": "category",
            "outcome": "how it went",
            "detailLevel": "details",
            "coordinates": "coordinates",
            "allProfiles": "all profiles",
            "allEntities": "all ppl n trackers",
            "allCategories": "all categories",
            "allOutcomes": "however it went",
            "allDetails": "short n detailed",
            "allCoordinates": "w or w/o coordinates",
            "withCoordinates": "w coordinates",
            "withoutCoordinates": "w/o coordinates",
            "clear": "poof da filters"
          },
          "summary": {
            "total": "{count} total",
            "success": "{count} worked yay",
            "failure": "{count} failed",
            "blocked": "{count} blocked",
            "cancelled": "{count} cancelled",
            "with_coordinates": "{count} w coordinates"
          },
          "categories": {
            "tracker": "tracker",
            "refresh": "location refresh",
            "episode": "departure episode",
            "grace": "grace period",
            "arm": "what to ask for",
            "quick_arm": "quick arm",
            "profile": "profile",
            "system": "brainy stuff"
          },
          "outcomes": {
            "success": "yay it worked",
            "failure": "failed T_T",
            "blocked": "blocked",
            "skipped": "skipped",
            "cancelled": "cancelled",
            "info": "psst",
            "pending": "waiting owo",
            "no_timely_response": "didnt answer in time",
            "no_response": "no answer T_T"
          },
          "detailLevels": {
            "summary": "in a nutshell",
            "detailed": "detailed"
          },
          "coordinatePolicies": {
            "global": "same as da global setting",
            "none": "dont save coordinates",
            "approximate": "save about where",
            "exact": "save exactly where"
          },
          "coordinateScopes": {
            "significant": "only da big stuff",
            "detailed": "short n detailed updates"
          },
          "weekdays": {
            "sun": "sun",
            "mon": "mon",
            "tue": "tue",
            "wed": "wed",
            "thu": "thu",
            "fri": "fri",
            "sat": "sat"
          },
          "events": {
            "tracker_state_changed": "tracker changed",
            "tracker_update_observed": "tracker updated",
            "tracker_stale_detected": "tracker went quiet",
            "tracker_recovered": "tracker is back yay",
            "wifi_hint_detected": "Wi-Fi hint that someone left",
            "wifi_hint_ignored": "ignored a Wi-Fi hint",
            "location_refresh_planned": "gonna ask for a location",
            "location_refresh_preflight_blocked": "check stopped da location refresh",
            "location_refresh_requested": "asked for a location",
            "location_refresh_accepted": "location refresh got a yes",
            "location_refresh_failed": "location refresh failed",
            "location_refresh_receipt_confirmed": "phone said it got da location refresh",
            "location_refresh_command_accepted": "location refresh command got a yes",
            "location_refresh_command_failed": "location refresh command failed",
            "location_refresh_update_trigger_observed": "saw what made da location update",
            "location_refresh_tracker_response_timely": "tracker answered in time yay",
            "location_refresh_tracker_response_late": "tracker answered late",
            "location_refresh_no_timely_response": "didnt answer in time",
            "location_refresh_no_response_final": "no answer b4 da late window ran out",
            "location_refresh_command_received_no_tracker_yet": "command got there, waiting for da tracker",
            "location_refresh_phone_ack_no_tracker_update": "da phone got it but da tracker didnt update",
            "location_refresh_no_phone_ack": "da phone didnt say it got it",
            "location_refresh_paused_alarm_not_disarmed": "location refresh on pause, da alarm isnt disarmed",
            "location_refresh_response_fresh": "got a fresh location yay",
            "location_refresh_response_late": "got a location, but late",
            "location_refresh_no_response": "no answer to da location refresh",
            "departure_episode_started": "someones leaving, episode started",
            "departure_grace_started": "departure grace period started",
            "departure_grace_cancelled": "departure grace period cancelled",
            "departure_grace_completed": "departure grace period is over",
            "quick_arm_prompt_sent": "quick arm notif sent",
            "quick_arm_action_used": "someone used quick arm",
            "auto_arm_requested": "asked to arm by itself",
            "arm_request_accepted": "arming got a yes",
            "arm_request_blocked": "arming was blocked",
            "arm_request_failed": "arming failed",
            "arm_request_skipped_already_armed": "didnt ask to arm, da alarm was already armed",
            "profile_paused": "profile on pause",
            "profile_resumed": "profile is back",
            "profile_needs_attention": "profile needs a hug",
            "history_capacity_cleanup": "cleaned up bc history was full"
          },
          "detailTitle": "phone departure details",
          "detail": {
            "event": "what happened",
            "time": "time",
            "outcome": "how it went",
            "profile": "profile",
            "entity": "person or tracker",
            "state": "what changed",
            "category": "category",
            "detailLevel": "how detailed",
            "reason": "why",
            "coordinates": "coordinates",
            "safeSummaryParams": "safe summary data",
            "safeDiagnostics": "safe diagnostics",
            "privacyNote": "this never keeps PINs, tags, credentials, notif tokens or raw tracker data. coordinates only show if someone turned that on"
          }
        },
        "test": {
          "safeReadiness": "run a safe ready test",
          "simulateDeparture": "pretend someone leaves",
          "noAlarmActionPerformed": "nothing happened to da alarm",
          "wouldRequest": "da test would ask to arm",
          "wouldNotRequest": "da test wouldnt arm",
          "simulationComplete": "pretend is over yay",
          "simulationWouldArm": "RUBISE would ask to {action}"
        },
        "setup": {
          "title": "set up arming when phones leave",
          "subtitle": "RUBISE uses Home Assistants home zone n presence entities. no outside map provider, n it never disarms by itself",
          "homeBoundary": "1. da edge of home",
          "homeBoundaryIntro": "RUBISE doesnt make its own map edge. it uses da center n radius of Home Assistants home zone, then waits for da person or phone to go from home to away",
          "openZoneSettings": "open Home Assistant zone settings",
          "zoneSteps": {
            "openSettings": "open Home Assistant settings",
            "openZones": "open Areas, labels & zones",
            "selectHome": "pick da home zone",
            "adjust": "move da map, GPS coordinates or radius if u need to",
            "save": "save, then come back to RUBISE n refresh this list"
          },
          "phoneTracking": "2. let da phone share its location",
          "phoneTrackingIntro": "Home Assistant needs background location updates from da phone, or i wont know when u leave",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "get da Home Assistant Companion App n sign in",
          "iphoneAlways": "in iOS settings, set location access to always",
          "iphonePrecise": "keep precise location on",
          "androidTitle": "Android",
          "androidInstall": "get da Home Assistant Companion App n sign in",
          "androidAlways": "allow location all da time n keep location services on",
          "androidBackground": "turn on Background Location n Zone Based Tracking in da Companion App",
          "androidPrecise": "keep precise location on pls",
          "androidSingleAccurate": "turn on da Single Accurate Location sensor n dont make da accuracy too strict",
          "androidNotifications": "allow notifs so da silent location refresh can reach da app",
          "androidBattery": "turn off battery optimization for da Home Assistant app or set it to unrestricted",
          "androidBackgroundData": "let da Home Assistant app use mobile data in da background",
          "androidChecklist": "Android to-do list",
          "iosChecklist": "iPhone / iPad to-do list",
          "iosBackgroundRefresh": "keep Background App Refresh on if u have it",
          "iosNotifications": "allow notifs from da Home Assistant app",
          "remoteAccess": "check u can reach Home Assistant when ur not on Wi-Fi",
          "remoteAccessWarning": "if it works on Wi-Fi but not away from it, check da Companion App external URL, Home Assistant Cloud or remote access, mobile data permission n TLS/SSL",
          "confirmTracker": "check da phone shows up in Home Assistant",
          "mapPrivacy": "departure arming can just use home/away. exact coordinates r only for da live map marker",
          "reliabilityRefresh": "i can also ask a Companion App phone for one fresh update if it looks stuck at home. da answer never arms da alarm by itself",
          "refreshTroubleshooting": "why asking might not work",
          "refreshTroubleshootingIntro": "RUBISE can ask da Companion App for its location, but da phone, system, network or permissions might say no, be late or skip it. RUBISE only does smth once Home Assistant has a fresh tracker state",
          "refreshTarget": "who gets asked",
          "refreshTargetUnavailable": "no Companion App notify target works for this profile rn",
          "refreshWatchedEntities": "trackers im watching for da answer",
          "refreshWatchedUnavailable": "no tracker i can refresh yet",
          "directServiceIntro": "to see if Home Assistant Companion itself answers, run this in Home Assistant Developer Tools -> Services:",
          "directServiceAfter": "then check if da device tracker updates, da companion last update trigger turns into Push Notification, n da phone reaches Home Assistant away from Wi-Fi",
          "directServiceNeedsProfile": "make or pick a profile n ill give u da exact Home Assistant service call for its phone",
          "personSetup": "3. make or check a Home Assistant person",
          "personIntro": "a Home Assistant person is best if someone has more than one tracker. if u only care about da phone, u can pick one device_tracker too",
          "openPeopleSettings": "open Home Assistant people settings",
          "personCaution": "psst: if a person has a tracker that never moves, like Wi-Fi or da router, Home Assistant might say theyre home longer than da phone GPS would",
          "createProfile": "4. pick when RUBISE asks to arm",
          "createProfileIntro": "pick what fits ur house",
          "specificExample": "this person leaves home, da grace period ends, then RUBISE asks to arm away. da others dont stop it unless u add them as dont arm conditions",
          "anyExample": "da first person or phone u picked that leaves home starts da profile",
          "everyoneExample": "RUBISE waits til everyone u picked is away, then starts da grace period",
          "anyWarning": "anyone u picked can arm while someones still home! careful pls",
          "safetyBehavior": "5. what happens after a phone leaves",
          "lifecycle": "phone is home -> phone leaves da Home Assistant home zone -> grace period starts -> RUBISE does safety checks -> RUBISE asks to arm da normal way, once",
          "graceExplanation": "grace period: waits b4 arming so a lil trip outside or coming right back doesnt arm da alarm. i can also ask a Companion App phone for one fresh update, but only a real home to away change can start arming",
          "alreadyArmedProtection": "if its already armed: RUBISE only asks to arm while da alarm is disarmed",
          "manualDisarmProtection": "if u disarm by hand: after it armed by itself, it wont try again til da person comes home n leaves again",
          "safeTest": "6. test it b4 u use it for real",
          "realWorldTest": "careful real life test",
          "realSteps": {
            "enableAfterSafe": "only turn it on once da safe tests pass",
            "shortGrace": "set a short grace period for now, like 1 min",
            "disarmed": "make sure da alarm is disarmed n u can disarm normally",
            "leave": "leave da home zone w da phone u picked",
            "confirm": "wait outside da home zone til da grace period ends n check RUBISE asks for da right arm mode",
            "disarm": "come back or use a manual credential thats allowed to disarm",
            "noSecondArm": "check it doesnt ask to arm a second time while da phone is still away"
          },
          "realCaution": "dont do a real test when da alarm arming could scare someone pls!",
          "troubleshooting": "7. common oopsies"
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "phone never leaves home",
            "body": "check background location permission, Companion App tracking, Android Zone Based Tracking, iPhone always n precise location, da entity u picked n if Home Assistant gets updates while da phone is away"
          },
          "markerMissing": {
            "title": "cant see da phone on da map",
            "body": "da tracker might only send zone names, not exact coordinates. departure arming can still use home/away"
          },
          "personStaysHome": {
            "title": "person stays home after da phone leaves",
            "body": "da person might use a tracker that never moves, like Wi-Fi, Bluetooth or da router. pick da phones own device_tracker instead"
          },
          "needsAttention": {
            "title": "profile says needs a hug",
            "body": "open da profile details. RUBISE should say whats wrong, like a missing entity, one i cant reach, an old update, no home zone, a wonky condition or da wrong alarm state"
          },
          "didNotArm": {
            "title": "it didnt arm T_T",
            "body": "check that someone really went from home to away after RUBISE started, da grace period ended, da alarm was disarmed, no dont arm condition matched, da location was fresh n da mode passed da normal arm checks"
          }
        },
        "empty": {
          "title": "no phone departure profiles yet",
          "description": "add one to ask for arming after a phone or person leaves home"
        },
        "dialog": {
          "add": "new phone departure arming",
          "edit": "fix up phone departure arming",
          "subtitle": "use Home Assistant person or device_tracker entities to ask for arming after they leave. RUBISE doesnt save locations"
        },
        "sections": {
          "departure": "what counts as leaving",
          "armRequest": "what to ask for",
          "notificationRouting": "who gets notifs",
          "conditions": "dont arm when"
        },
        "fields": {
          "name": "profile name",
          "enabledHelp": "napping profiles stay saved but dont ask to arm",
          "triggerPolicy": "who has to leave",
          "entities": "presence entities",
          "primaryEntity": "this person",
          "behavior": "what to do after da departure grace period",
          "targetArmMode": "arm in this mode",
          "quickArmDevice": "quick arm notif gadget",
          "chooseNotificationDevice": "pick a notif gadget",
          "quickArmDeviceHelp": "da departure ask only goes to da notif gadget set here",
          "primaryNotificationTarget": "main notif target",
          "notificationGroups": "notif groups",
          "quickArmAuthentication": "quick arm authentication",
          "assignedUser": "whose is it (RUBISE bestie)",
          "chooseUser": "pick a bestie",
          "assignedUserHelp": "quick arm without a PIN needs this, so we know for sure who can do what",
          "blockedResultRoute": "tell me when arming is blocked",
          "graceMinutes": "grace period in mins",
          "graceRadiusEnabled": "show da diagnostic map margin",
          "graceRadiusDistance": "map margin",
          "graceRadiusUnit": "unit",
          "graceRadiusHelp": "just to look at. Home Assistant still decides home or away, this never lets anything arm",
          "recentUpdateHours": "how many hours count as recent",
          "requireRecentUpdate": "need a recent presence update",
          "requireRecentUpdateHelp": "no arming if da ppl or phones u picked didnt update lately",
          "requireConfirmedLocation": "wait til im sure where they r b4 arming",
          "requireConfirmedLocationHelp": "when its off, RUBISE arms when da countdown ends, even if this phone cant send a fresh location. saying its home still cancels it",
          "manualDisarmSuppression": "dont arm again after a manual disarm",
          "manualDisarmSuppressionHelp": "after this profile arms, it wont arm again til they come home n leave again",
          "safetyAcknowledged": "i get it, this can arm da alarm when da phones i picked leave home"
        },
        "reliability": {
          "title": "can i trust da location",
          "description": "extra checks for phones that look stuck at home bc Home Assistant hasnt heard from them. they never arm by themselves",
          "summary": "old check {minutes} min",
          "staleHomeVerification": "check old home updates",
          "staleHomeHelp": "if da phone still says home but didnt update lately, RUBISE can ask one Companion App gadget for a fresh location",
          "maxHomeAgeMinutes": "oldest home update thats ok (mins)",
          "minRefreshIntervalMinutes": "wait at least this long b4 asking again (mins)",
          "responseWindowSeconds": "answer time (secs)",
          "lateWindowMinutes": "late answer time (mins)",
          "wifiHint": "use losing Wi-Fi as a hint to refresh",
          "wifiHintHelp": "just an optional hint. a Wi-Fi change can ask da phone for an update, but it never counts as leaving",
          "wifiStatusEntity": "Wi-Fi status entity",
          "wifiHintNotice": "use a binary sensor or helper that knows if Wi-Fi is connected. it never arms da alarm",
          "notifyOnStale": "tell me when da home update gets old",
          "notifyOnRefreshFailure": "tell me when asking fails",
          "notifyOnRecovery": "tell me when a quiet tracker comes back",
          "requestLocationUpdate": "ask da phone where it is",
          "fullTestAction": "run da whole companion location test",
          "fullTestRunning": "running da whole test. i might wait up to {seconds}s for da tracker to answer in time",
          "target": "target: {target}",
          "commandLabel": "command: {command}",
          "stagePreflight": "check first",
          "stageNotify": "notify service call",
          "stageReceipt": "companion receipt",
          "stageUpdateTrigger": "last update trigger",
          "stageTracker": "tracker update",
          "stageResult": "how it went",
          "stagePassed": "passed yay",
          "notifyAccepted": "Home Assistant said ok thru {service}",
          "receiptRequested": "asked for a receipt. notif history will show if a companion receipt matched this command",
          "receiptNotRequested": "didnt ask this target for a receipt",
          "triggerEntitiesWatched": "watching {count} possible last-update-trigger sensor(s)",
          "triggerUnavailable": "no companion last-update-trigger sensor that surely belongs to this profile",
          "trackerTimely": "tracker updated in time yay, after {seconds}s",
          "trackerLate": "tracker updated late, after {seconds}s",
          "noTimelyResponse": "tracker didnt update in {seconds}s. im still watching for late ones",
          "noResponse": "tracker didnt update b4 da {minutes} min late window ran out",
          "waitingForTracker": "waiting up to {seconds}s for da tracker...",
          "watchedTrackers": "trackers im watching for an answer: {entities}",
          "testAction": "test if i can trust it",
          "testResult": "trust test",
          "refreshResult": "location refresh request",
          "refreshRequested": "asked da companion for a location. waiting up to {seconds}s for da tracker, n i still match late answers after",
          "diagnosticOnly": "da refresh is just for diagnostics. arming still needs a normal home to away change"
        },
        "quickArm": {
          "title": "quick arm notif",
          "description": "send a button to whoever left instead of arming by itself",
          "requirePin": "need a PIN",
          "noPin": "no PIN needed",
          "noPinWarning": "no-PIN quick arm lets this gadget ask for da arm mode w/o typing a PIN! only for a personal gadget u trust",
          "noPinAck": "i get it, this trusted gadget can ask for this arm mode w/o a PIN during da departure thats happening"
        },
        "notificationRouting": {
          "title": "who gets notifs",
          "description": "pick where RUBISE sends quick arm notifs n how arming went for this profile",
          "required": "this profile needs a notif target b4 u can wake it up",
          "help": "automatic arm n quick arm always notify da phone thats leaving or who u picked. watch only profiles can stay quiet",
          "enabledDevices": "awake gadgets"
        },
        "confirmation": {
          "title": "did it arm?",
          "description": "pick who hears if arming after leaving worked or got blocked",
          "phoneArmingDevices": "all phones w phone arming",
          "initiatorOnly": "just da one that left or started it",
          "initiatorPlusSelected": "da one that left or started it, plus who i pick",
          "selectedRecipients": "just who i pick",
          "allEnabledDevices": "every awake notif gadget"
        },
        "blockedRoute": {
          "off": "off",
          "initiatorOnly": "just da one that left or started it",
          "fallback": "backup ppl i picked"
        },
        "units": {
          "meters": "meters",
          "feet": "feet",
          "metersShort": "m",
          "feetShort": "ft"
        },
        "policies": {
          "specificPerson": "this person leaves",
          "anySelected": "anyone i picked leaves",
          "everyoneSelected": "everyone i picked is away"
        },
        "conditions": {
          "help": "extra safety checks if u want them, apart from da leaving trigger. if one cant be checked, da profile doesnt arm",
          "add": "new condition",
          "entity": "entity ID",
          "operator": "how to compare",
          "value": "value",
          "operators": {
            "stateEquals": "state is",
            "stateNotEquals": "state isnt",
            "stateIn": "state is one of",
            "numericAbove": "number is above",
            "numericBelow": "number is below",
            "isUnknown": "is unknown",
            "isUnavailable": "is unavailable"
          }
        },
        "validation": {
          "entityRequired": "pick at least one person or device tracker pls",
          "primaryRequired": "pick who to watch pls",
          "safetyAckRequired": "say ok to da safety note b4 u wake up this profile",
          "notificationTargetRequired": "pick at least one notif gadget or group for this profile pls",
          "quickArmDeviceRequired": "pick who gets da quick arm notif pls",
          "quickArmUserRequired": "pick da RUBISE bestie for no-PIN quick arm pls",
          "quickArmNoPinAckRequired": "say ok to da no-PIN quick arm warning b4 saving pls"
        },
        "pausedAbsent": "on pause: away"
      },
      "vacation": {
        "title": "vacation schedules",
        "haTime": "HA time",
        "browserTime": "browser time",
        "timezoneMismatch": "da time zones r different, so schedules follow Home Assistant time",
        "schedulerStatus": "scheduler",
        "schedulerActive": "active",
        "schedulerDisabled": "napping",
        "registeredSchedules": "schedules that r in",
        "invalidSchedulesWarning": "{{count}} wonky schedule(s) wont run",
        "addSchedule": "new vacation schedule",
        "editSchedule": "fix up schedule",
        "empty": {
          "title": "no vacation schedules yet",
          "description": "make a simple one to turn on lights or switches while ur away hihi"
        },
        "name": "schedule name",
        "enabled": "awake",
        "enabledHelp": "lets this vacation schedule run at its time",
        "enabledBadge": "awake",
        "disabledBadge": "napping",
        "controls": "controls",
        "scheduleControls": "schedule controls",
        "scopeAndControl": "when n how",
        "manualOn": "on by hand",
        "manualOnHelp": "turns vacation on by hand for this schedule. da normal times still work",
        "requireVacationMode": "only in vacation mode",
        "requireVacationModeHelp": "when its on, this schedule only runs while da alarm is armed vacation",
        "scope": "when",
        "manualSimulation": {
          "label": "pretend someones home, by hand",
          "description": "turns this schedule on right now, to look like someones home or just to test. da normal start n end times still work",
          "help": "runs this vacation schedule like its on rn. good for pretending ur home or testing. da normal start n end times still work",
          "badge": "pretending by hand",
          "on": "pretending is on",
          "off": "pretending is off"
        },
        "onlyVacationMode": {
          "label": "only run in vacation mode",
          "description": "if this is on, da schedule only runs while da alarm is armed vacation. turn it off if u want it even w/o vacation mode",
          "badge": "only vacation mode"
        },
        "days": "days",
        "everyDay": "every day",
        "startTime": "starts at",
        "endTime": "ends at",
        "startAction": "start action",
        "startActions": "start actions",
        "endActions": "end actions",
        "actionsHelp": "start actions run at da start time. end actions only run when theres an end time",
        "endActionsHelp": "end actions run at da end time. leave it empty n RUBISE picks safe opposite actions if it can",
        "endActionHelp": "end actions only run when da schedule has its own end action",
        "test": "test it",
        "nextRun": "next :3",
        "nextRunNone": "no next run",
        "lastRun": "last",
        "neverRun": "never ran yet",
        "lastResult": "how it went last",
        "errors": {
          "scheduleFailed": "da schedule failed T_T"
        },
        "status": {
          "completed": "all done yay",
          "disabled": "napping",
          "invalid": "hmm thats not right",
          "no_action": "no action",
          "scheduled": "on a schedule"
        },
        "validation": {
          "nameRequired": "da schedule needs a name pls",
          "daysRequired": "pick at least one day pls",
          "invalidTime": "type a real time pls",
          "actionRequired": "pick an action target n service pls"
        }
      },
      "manualOn": "ON by hand",
      "fields": {
        "label": "label",
        "triggerWhenAlarmStateIs": "do it when da alarm is:",
        "triggerWhenSensorAlertFires": "when a sensor alert goes off:",
        "offTime": "off time",
        "activeDays": "active days",
        "onlyVacationMode": "only active in vacation mode",
        "manualOverrideActive": "u took over by hand",
        "manualOverrideHelp": "makes da on actions go right now, no matter how da alarm is. good for testing",
        "onTimeActions": "stuff to do when it turns on (at off time it turns turn_on -> turn_off by itself):"
      },
      "tags": {
        "help": "scan a tag w a phone or an alarm panel to use it! a tag never proves who scanned it, so disarming gets checked just like da disarm button",
        "empty": "no tags yet :3 add one for da front door, ur bedside table or da garage",
        "add": "new tag",
        "neverUsed": "never used",
        "lastUsed": "last used: {{details}}",
        "alarmNone": "leave it as it is",
        "alarmSwitch": "arm when its off, disarm when its on",
        "alarmMode": "arm in this mode",
        "actionsAfterAlarm": "optional stuff that runs after da alarm says yes",
        "homeAssistant": "start Home Assistant automations too",
        "homeAssistantHelp": "Home Assistant gets a tag w this name for ur automations",
        "who": "who can use it",
        "onPanel": "on an alarm panel",
        "ask": "ask who it is",
        "anyone": "anyone",
        "onPanelHelp": "arming n disarming always need a PIN or a personal tag",
        "anyoneWarning": "anyone at da panel can run these, n one of them opens something or runs a script!",
        "people": "only these ppl",
        "devices": "only on these devices",
        "noneIsAll": "pick none to allow all",
        "when": "when it works",
        "onlyBetween": "only between these times",
        "ends": "stop after a date",
        "lastDay": "last day",
        "pause": "pause between scans (seconds)",
        "link": "da tag",
        "linkRubise": "RUBISE sticker or label",
        "linkScanned": "a sticker or code u already had",
        "linkHomeAssistant": "Home Assistant tag “{{name}}”",
        "replace": "replace a lost tag",
        "replaceBody": "da old sticker or label stops working when u save. write or print a new one after that pls",
        "label": "sticker n label",
        "nothing": "add an action or pick what da alarm does pls",
        "start": {
          "title": "start with",
          "good_night": "nini",
          "leaving": "heading out",
          "home": "im home!!",
          "lights": "lights",
          "garage": "garage"
        },
        "nextScan": "on da next scan",
        "nextScanHelp": "add actions here n da tag takes turns! one scan does da stuff above, da next one does these",
        "whenDisarming": "when it disarms",
        "whenDisarmingHelp": "leave it empty to do da same stuff as when it arms",
        "notify": "tell admins when its used",
        "notifyHelp": "they get a lil alert on their phone w da tag name, who used it n where",
        "readers": "also at these readers",
        "readersHelp": "if da tag arms, disarms, opens something or asks who it is, that person scans their own tag or finger at da reader right after",
        "labelHelp": "print this code n put it where ull use it! wanna write an NFC sticker instead? open da tag in da app under Tools > Tags",
        "personalNote": "tags that show who someone is live in keys n secrets",
        "openCredentialManager": "open keys n secrets"
      }
    },
    "configLock": {
      "saving": "saving, dont move...",
      "lockNow": "lock it now",
      "editHistory": "latest changes",
      "setupCodeUnavailable": "da reset already happened n i cant show its setup code again. do a new reset if u need one",
      "runtimeDegraded": "saved, but i couldnt start using it T_T",
      "useCurrent": "use da one thats there",
      "applyMine": "use mine",
      "auditPending": "it changed! da activity log is still catching up, so dont do it again pls",
      "editingUntil": "u can edit til {{time}}",
      "status": {
        "enabled": "awake",
        "disabled": "napping",
        "passwordSet": "admin PIN or config password",
        "adminPinOnly": "only admin PIN"
      },
      "dialog": {
        "title": "can u change this?",
        "description": "configuration lock is on. type an admin PIN or da Config Lock password for this one change",
        "placeholder": "admin PIN or Config Lock password",
        "authorize": "ok let me change it",
        "invalidSecret": "that admin PIN or Config Lock password didnt work",
        "lockedOut": "no changing settings for {{seconds}} secs bc of wrong tries"
      },
      "system": {
        "title": "configuration lock",
        "heading": "ask every time someone changes settings",
        "description": "if its on u can still look at everything, but each save, delete, pairing yes, import, reset or setup change needs an admin PIN or Config Lock password. it never unlocks for a whole session",
        "passwordStatus": "how they proved its them",
        "lastAuthorized": "last change that was ok",
        "lockoutUntil": "no changing settings til {{time}} bc of wrong tries",
        "noAuthorizer": "make an awake admin PIN or set a Config Lock password b4 turning it on pls",
        "enable": "turn on Config Lock",
        "disable": "turn off Config Lock",
        "setPassword": "set config password",
        "changePassword": "change config password",
        "adminPin": "admin PIN",
        "password": "config password",
        "confirmPassword": "password again",
        "editor": {
          "enable": "type an admin PIN. u can also set a Config Lock password for later",
          "disable": "type an admin PIN to turn off Config Lock. just da config password isnt enough",
          "change_password": "type an admin PIN, then a new Config Lock password. leave da password empty to only use admin PIN"
        },
        "errors": {
          "adminPinRequired": "type an admin PIN pls",
          "passwordMismatch": "da passwords dont match, silly"
        }
      }
    },
    "backup": {
      "title": "backup / restore",
      "heading": "backup / restore helper",
      "description": "save a safe RUBISE Home Alarm backup, check one u got, compare it w whats here n put back only da parts u want",
      "safety": {
        "title": "safety",
        "summary": "secrets stay out unless u say so. if Config Lock is on u need its ok to restore",
        "ready": "ready: da alarm n security stuff is chilling",
        "blocked": "cant rn: {{blockers}}"
      },
      "actions": {
        "createBackup": "make a backup",
        "importBackup": "import / compare a backup",
        "download": "download da backup",
        "validate": "check da backup",
        "compare": "compare w what i have",
        "previewRestore": "peek at da restore",
        "applyRestore": "put it back"
      },
      "export": {
        "scope": "whats in da backup",
        "name": "backup name",
        "namePlaceholder": "b4 i change lots of stuff",
        "note": "a lil note if u want",
        "notePlaceholder": "why u made this backup",
        "customSectionsHelp": "pick exactly which settings go in"
      },
      "exportScope": {
        "full": "everything",
        "core": "main alarm stuff",
        "rfBridge": "just RF Bridge",
        "notifications": "lil notifs",
        "recipes": "lil routines",
        "sosDuress": "SOS / Duress help",
        "esphomeManager": "ESPHome babies",
        "mqtt": "MQTT",
        "ui": "panel n card looks",
        "auditLog": "settings audit log",
        "custom": "just what i pick"
      },
      "exportScopeDescriptions": {
        "full": "every settings part i can save, w/o da secrets",
        "core": "besties, lil key relink info, zones, modes n managed sensors",
        "rfBridge": "paired RF sensors, pairing info n RF Bridge settings",
        "notifications": "notif gadgets, groups, rules, sensor alerts n msg templates",
        "recipes": "alarm reactions, schedules, action targets n smart arm triggers",
        "sosDuress": "SOS / Duress settings n sources",
        "esphomeManager": "ESPHome Manager n builder settings",
        "mqtt": "MQTT bridge settings w/o secrets",
        "ui": "alarm card, history panel, language, clock n compat looks",
        "auditLog": "old settings audit entries. not in normal backups unless u pick it",
        "custom": "only da parts u pick below"
      },
      "sections": {
        "users": "besties",
        "credentials": "lil key relink info",
        "zones": "comfy zones",
        "modes": "alarm moods",
        "sensors": "lil sensors",
        "sensorAlerts": "sensor boops",
        "notifications": "lil notifs",
        "notificationTemplates": "notif templates",
        "recipes": "lil routines",
        "smartArmTriggers": "smart arm triggers",
        "sosDuress": "SOS / Duress help",
        "rfBridge": "RF Bridge pals",
        "esphomeManager": "ESPHome babies",
        "mqtt": "MQTT",
        "alarmCard": "alarm card :3",
        "history": "old stories",
        "guidedTest": "lets do a lil guided alarm test",
        "auditLog": "settings audit log",
        "deviceCapabilities": "what gadgets can do",
        "mobileApp": "mobile app info (phones have to join again)",
        "system": "brainy stuff",
        "escalation": "escalation",
        "resourceLifecycle": "gadget life (left n came back)"
      },
      "options": {
        "includeHistory": "add activity/history",
        "includeSosIncidents": "add SOS incident records",
        "includeRfEvidence": "add RF Bridge evidence n pairing reviews",
        "includeAuditLog": "add settings audit log",
        "includeHistoryDetail": "adds saved activity, alarm incidents, notif delivery n departure history w/o coordinates",
        "includeAuditDetail": "adds da admin settings audit, w secrets hidden",
        "includeSosDetail": "adds saved incidents after i take da secrets out",
        "includeRfDetail": "adds saved pairing reviews n RF bursts",
        "includeHashedCredentials": "add safe hashed bestie PIN credentials",
        "hashedCredentialsWarning": "only add hashed bestie PINs if u trust both systems! plain PINs, Config Lock passwords, tokens n raw credentials never go in",
        "secretSafety": "these backups leave out PIN hashes, Config Lock secrets, credential hashes, tokens, whats running, incidents n locations. lil keys come back napping n u have to link them again"
      },
      "import": {
        "file": "portable backup file",
        "fileHelp": "pick a RUBISE .rubisebackup file. we check its manifest, sections, checksums n safety limits b4 comparing",
        "pasteJson": "paste da backup JSON",
        "placeholder": "paste da backup JSON here..."
      },
      "summary": {
        "valid": "da backup looks good yay",
        "invalid": "da backup needs a hug",
        "created": "made: {{time}}",
        "warnings": "uh ohhs",
        "errors": "oopsies",
        "counts": {
          "users": "besties",
          "zones": "comfy zones",
          "managedSensors": "sensors i look after",
          "rfBridgeSensors": "RF Bridge sensors",
          "notificationDevices": "notif gadgets",
          "notificationRules": "notif rules",
          "notificationTemplates": "notif templates",
          "recipes": "lil routines",
          "sosSources": "SOS sources",
          "esphomeDevices": "ESPHome babies",
          "auditEntries": "audit entries",
          "registeredActionTargets": "action targets u added"
        }
      },
      "compare": {
        "ready": "restore preview is ready",
        "blocked": "da restore preview found clashes that block it",
        "description": "look at what changes b4 u put it back pls",
        "revisionBound": "this plan only fits da settings u have rn n runs out after 15 mins",
        "diff": "{{added}} new · {{changed}} changed · {{removed}} gone",
        "status": {
          "missing": "lost it T_T",
          "unchanged": "same as b4",
          "changed": "changed hehe",
          "added": "added yay"
        }
      },
      "restore": {
        "title": "put a backup back",
        "description": "pick parts, peek at da changes, n type RESTORE b4 doing it. nothing changes til u say so",
        "sectionsHelp": "pick what to restore. leave da risky ones off if u only need some of it",
        "confirmationRequired": "type RESTORE b4 putting this backup back pls",
        "mode": {
          "label": "how to restore",
          "selective": "only what i pick",
          "mergeSafe": "safe mix",
          "fullReplace": "replace everything"
        },
        "modeDescriptions": {
          "selective": "only replace da parts u picked",
          "mergeSafe": "add missing stuff that fits n stop if smth clashes",
          "fullReplace": "make da parts u picked exactly like in da backup!"
        },
        "confirm": {
          "label": "r u sure",
          "placeholder": "type RESTORE",
          "description": "so nobody restores by accident. da backup helper never touches how da alarm is rn"
        }
      },
      "results": {
        "exportReady": "ur backup is ready to download yay",
        "fileLoaded": "loaded {{name}}",
        "restoreComplete": "put back {{count}} part(s) yay",
        "restoreCleanupWarning": "its back! but some storage stuff after that needs a hug"
      },
      "errors": {
        "requestFailed": "da backup thingy failed T_T",
        "exportMissingBackup": "da export had no backup in it 0.o",
        "fileReadFailed": "couldnt read that backup file T_T",
        "archiveRequired": "pick a .rubisebackup file first pls",
        "archiveTooLarge": "that backup is over 10 MB, too chonky",
        "previewRequired": "peek at da restore again b4 u do it pls",
        "backupJsonRequired": "pick or paste a backup JSON file pls",
        "invalidJson": "da backup JSON is broken",
        "noRestoreSections": "pick at least one part to put back pls"
      },
      "recovery": {
        "title": "lil recovery snapshots at home",
        "description": "private, exact snapshots of this install. they never leave Home Assistant n u cant download them",
        "empty": "no recovery snapshots yet",
        "confirmation": "type CREATE for a new one, or RESTORE for da one u picked",
        "create": "make a local snapshot",
        "restore": "put back da one i picked",
        "createConfirmation": "type CREATE to make a local recovery snapshot",
        "restoreConfirmation": "pick a snapshot n type RESTORE to get it back",
        "created": "made a recovery snapshot yay",
        "restored": "recovery snapshot is back yay"
      }
    },
    "fingerprintVault": {
      "title": "fingerprint vault recovery",
      "description": "get back reusable Grow module authorization, separate from ur normal portable backups",
      "warning": "this stuff can open protected fingerprint modules! keep exported packages offline n never put them in diagnostics or normal backups",
      "acknowledgement": "i get it, this handles reusable module authorization",
      "preview": "matched {{matched}}, conflicts {{conflicts}}, ignored {{ignored}}",
      "exported": "encrypted fingerprint recovery package downloaded",
      "restored": "put back da missing vault entries that match. every reader this touched needs a fresh live check now",
      "actions": {
        "raw": "put back da raw vault n key",
        "package": "import encrypted package",
        "export": "export encrypted package",
        "preview": "peek at da recovery",
        "apply": "put matching ones back",
        "download": "download encrypted package"
      },
      "raw": {
        "key": "raw fingerprint vault key file",
        "vault": "raw fingerprint vault file"
      },
      "package": {
        "file": "encrypted recovery package",
        "passphrase": "recovery package passphrase",
        "newPassphrase": "new recovery package passphrase"
      },
      "errors": {
        "fileRequired": "pick every recovery file i need pls",
        "fileTooLarge": "fingerprint recovery files have to be 4 MB or smaller"
      }
    },
    "auditLog": {
      "title": "settings audit log",
      "heading": "see who changed what",
      "description": "see who changed RUBISE Home Alarm settings, when n what. secrets r always hidden, shhh",
      "open": "open da audit log",
      "close": "close da audit log",
      "empty": "nothing in da audit log matches da filters",
      "loaded": "loaded {{count}} audit entries",
      "exported": "audit log export is ready yay",
      "confirmPurge": "delete audit entries older than da time u picked? doing this makes a new audit entry",
      "purged": "deleted {{count}} audit entries",
      "filters": {
        "category": "category",
        "actor": "who did it",
        "dateRange": "which dates",
        "search": "find smth"
      },
      "actions": {
        "refresh": "freshen up",
        "export": "send it out",
        "exportJson": "export JSON",
        "exportCsv": "export CSV",
        "purge": "delete da old ones",
        "viewDetails": "show details",
        "hideDetails": "hide details"
      },
      "settings": {
        "title": "audit settings",
        "enabled": "audit log is on",
        "retentionDays": "keep for",
        "maxEntries": "most entries to keep",
        "saved": "audit settings saved yay"
      },
      "retention": {
        "days": "{{days}} days",
        "forever": "forever n ever"
      },
      "categories": {
        "users": "besties",
        "modes": "alarm moods",
        "zones": "comfy zones",
        "sensors": "lil sensors",
        "sensorAlerts": "sensor boops",
        "notifications": "lil notifs",
        "notificationTemplates": "notif templates",
        "recipes": "lil routines",
        "smartArmTriggers": "smart arm triggers",
        "sosDuress": "SOS / Duress help",
        "rfBridge": "RF Bridge pals",
        "esphome": "ESPHome babies",
        "mqtt": "MQTT",
        "alarmCard": "alarm card :3",
        "system": "brainy stuff",
        "configLock": "Config Lock",
        "backupRestore": "backup / restore",
        "guidedSetup": "guided setup",
        "history": "old stories",
        "guidedTest": "lets do a lil guided alarm test",
        "auditLog": "settings audit log",
        "deviceCapabilityRegistry": "list of what gadgets can do"
      },
      "actor": {
        "system": "brainy stuff"
      },
      "details": {
        "action": "action",
        "method": "how",
        "noFieldChanges": "didnt write down what fields changed"
      },
      "sensitive": {
        "changed": "changed hehe",
        "set": "set",
        "notSet": "not set"
      },
      "summary": {
        "updated": "settings changed",
        "created": "settings made",
        "deleted": "settings deleted",
        "enabled": "settings turned on",
        "disabled": "settings turned off",
        "restored": "settings brought back",
        "exported": "settings exported"
      },
      "errors": {
        "loadFailed": "couldnt load da audit log T_T",
        "exportFailed": "couldnt export da audit log T_T",
        "purgeFailed": "couldnt delete da old audit entries T_T",
        "settingsFailed": "couldnt save audit settings T_T"
      },
      "loaded_one": "loaded {{count}} audit entry",
      "purged_one": "deleted {{count}} audit entry"
    },
    "deviceCapabilities": {
      "title": "list of what gadgets can do",
      "description": "see which Home Assistant entities u can control, add da ones u trust n test what lil routines do w them",
      "open": "open da list",
      "refresh": "check what it can do",
      "system": {
        "heading": "look at action targets",
        "summary": "{{registered}} added · {{available}} here · {{untested}} not tested · {{unavailable}} cant reach"
      },
      "summary": {
        "availableEntities": "entities it has",
        "registeredTargets": "targets u added",
        "untestedTargets": "not tested yet",
        "unavailableTargets": "cant reach these"
      },
      "sections": {
        "registered": "action targets u added",
        "registeredDescription": "targets u trust that RUBISE shows in lil routines, schedules n alarm reactions",
        "available": "entities u can control",
        "availableDescription": "Home Assistant entities w safe actions i know. others still work w service calls by hand",
        "manual": "by hand stuff",
        "manualDescription": "add a Home Assistant entity by hand, or keep using ur own events n big brain service calls"
      },
      "filters": {
        "search": "find smth",
        "domain": "domain",
        "area": "area",
        "availableOnly": "only da ones here",
        "registeredOnly": "only da ones u added"
      },
      "actions": {
        "registerTarget": "add target",
        "editTarget": "fix up target",
        "deleteTarget": "yeet target",
        "test": "test it",
        "refresh": "freshen up"
      },
      "fields": {
        "entity": "entity",
        "friendlyName": "cute name",
        "category": "category",
        "preferredAction": "fav action",
        "defaultParameters": "usual parameters",
        "notes": "lil notes",
        "lastTested": "last tested"
      },
      "capabilities": {
        "turnOn": "wakey wakey",
        "turnOff": "turn it off",
        "toggle": "flip it",
        "activate": "turn on scene",
        "run": "run",
        "lock": "lock",
        "unlock": "unlock",
        "openCover": "open owo",
        "closeCover": "bye bye",
        "stopCover": "stop",
        "press": "press",
        "volumeSet": "set volume",
        "manualService": "service call by hand"
      },
      "capabilityDescriptions": {
        "turn_on": "turns da entity on",
        "turn_off": "turns da entity off",
        "toggle": "flips da entity",
        "activate_scene": "turns on a scene",
        "run_script": "runs a script",
        "lock": "locks a lock",
        "unlock": "unlocks a lock",
        "open_cover": "opens a cover",
        "close_cover": "closes a cover",
        "stop_cover": "stops da cover",
        "press_button": "presses a button",
        "volume_set": "sets how loud da media player is",
        "manual_service": "big brain Home Assistant service call"
      },
      "parameters": {
        "brightness": "brightness",
        "brightnessPct": "brightness",
        "transition": "transition",
        "duration": "how long",
        "tone": "tone",
        "volume": "volume"
      },
      "status": {
        "available": "here :3",
        "unavailable": "not here rn T_T",
        "unknown": "idk owo"
      },
      "warnings": {
        "entityUnavailable": "cant reach da entity",
        "entityMissing": "entity is missing",
        "unsupportedAction": "cant do this action",
        "unknownCapability": "idk if it can do that",
        "untestedTarget": "not tested yet",
        "securitySensitiveAction": "careful, this is about security!",
        "loudActionRequiresConfirmation": "loud!!",
        "manualServiceUsed": "service by hand"
      },
      "test": {
        "title": "test da action target",
        "warningSiren": "this might turn on a siren or smth really loud! go on?",
        "warningUnlock": "unlocking is risky n i dont like it for alarm automations",
        "confirmRisky": "this might be loud or risky for security! go on?",
        "testing": "testing...",
        "success": "da test worked yay",
        "failed": "test failed T_T"
      }
    },
    "system": {
      "statistics": "stats n stuff",
      "subtitle": "how da panel looks, activity n saving, security n recovery, n lil diagnostic tools",
      "navigation": {
        "label": "system pages",
        "interface": "looks",
        "activitySaving": "activity n saving",
        "securityRecovery": "security n recovery",
        "systemDiagnostics": "system n diagnostics"
      },
      "help": {
        "title": "System settings guide",
        "description": "Interface controls change presentation only. Saving and platform controls affect background behavior. Security and recovery contains protected administration, backups, storage validation, and audit records. Diagnostics contains setup and runtime information. RF Bridge settings now live in the RF Bridge tab."
      },
      "guidedSetup": {
        "title": "guided setup",
        "heading": "run da guided alarm setup",
        "description": "go thru da alarm to-do list any time: besties, zones, sensors, arm modes, notifs, action targets, history n da Smart Alarm Card",
        "run": "run guided setup",
        "lastCompleted": "last finished: {{time}}",
        "never": "neverr"
      },
      "storageHealth": {
        "title": "how storage feels",
        "description": "only looks at RUBISEs live storage. never changes, resets or moves anything",
        "status": "how it feels",
        "valid": "looks good yay",
        "needsAttention": "needs a hug",
        "schema": "schema",
        "classification": "kind",
        "issues": "problems",
        "lastMigration": "last old bridge",
        "committed": "saved n checked yay",
        "notCommitted": "not saved",
        "loadFailed": "cant check storage rn",
        "recoverAlarmState": "get da alarm state back",
        "recoverAlarmStateHelp": "da alarm is in da middle of arming. this picks up its timer or finishes an old one, it never arms b4 its time",
        "validate": "check now",
        "downloadDiagnostics": "download safe diagnostics",
        "openRecovery": "see backup n recovery",
        "layout": "storage layout",
        "migrationRecovery": "copy from b4 da migration",
        "retained": "still here",
        "notPresent": "not here",
        "removeMigrationRecovery": "remove migration recovery",
        "removeRecoveryPrompt": "type REMOVE MIGRATION RECOVERY to delete da copy from b4 da migration forever",
        "removeRecoveryFailed": "couldnt remove da migration recovery copy T_T",
        "recommended": "my fav :3",
        "unknownIssue": "RUBISE found smth in storage that needs a look",
        "categories": {
          "schema": "schema or migration",
          "integrity": "is storage ok",
          "orphaned": "lost or old data",
          "access": "can i reach storage",
          "general": "storage check"
        },
        "guidance": {
          "schema": "make a backup, then look at da migration diagnostics b4 changing or removing storage",
          "integrity": "download safe diagnostics n put back a backup that works if da check keeps failing",
          "orphaned": "look at it b4 u remove it. dont delete live storage just bc of its name!",
          "access": "check da Home Assistant storage permissions n free disk space, then check again",
          "general": "download safe diagnostics n read da details b4 changing storage"
        },
        "transitionRecoveryFailed": "couldnt get da alarm state back T_T"
      },
      "sensors": "lil sensors",
      "zones": "comfy zones",
      "alertRules": "alert rules",
      "users": "besties",
      "uiSettings": "how it looks",
      "panelLanguage": "panel language",
      "panelLanguageHelp": "for da RUBISE Home Alarm n alarm history panels. notif gadgets keep their own language",
      "ui": {
        "clockFormat": {
          "label": "clock style",
          "description": "how times look in RUBISE Home Alarm. schedules still use Home Assistant local time",
          "options": {
            "auto": "u pick",
            "24h": "24-hour",
            "12h": "12-hour"
          }
        }
      },
      "warnings": {
        "title": "uh ohhs",
        "phoneDepartureReliability": "warning that phones can be slow for departure arming",
        "phoneDepartureReliabilityHelp": "show da yellow setup warning again if someone closed it on da phone departure page",
        "showPhoneDepartureReliabilityAgain": "show da warning again"
      },
      "sync": {
        "title": "panel sync",
        "description": "keeps settings n da live alarm state fresh w/o reloading da panel or losing what u typed",
        "status": "how it feels",
        "connection": "connection",
        "online": "online :3",
        "offline": "offline T_T",
        "revision": "settings revision",
        "lastChecked": "last time i checked da revision",
        "lastReconciled": "last time i synced",
        "notAvailable": "not here",
        "reconcileNow": "sync now",
        "copyDiagnostics": "copy safe diagnostics",
        "copied": "copied hihi",
        "copyFailed": "couldnt copy da sync diagnostics T_T",
        "conflictTitle": "smth changed somewhere else",
        "conflictDescription": "u have stuff here u didnt save! keep mine puts it on top of da newer settings, discard throws it away",
        "keepLocal": "keep mine",
        "discardLocal": "throw mine away n sync",
        "states": {
          "synchronized": "all synced yay",
          "reconciling": "syncing...",
          "offline": "offline T_T",
          "stale": "gotta check da revision",
          "conflict": "needs a look",
          "error": "sync oopsie"
        }
      },
      "historyAppearance": {
        "title": "how alarm history looks",
        "description": "pick pretty colors for da alarm history panel. light n dark mode still switch inside alarm history",
        "theme": {
          "label": "alarm history colors",
          "description": "only changes da colors n effects of da alarm history panel",
          "options": {
            "blue": "blue / usual",
            "noir": "noir",
            "red": "red",
            "gold": "gold",
            "green": "green",
            "pink": "pink hihi",
            "barebones": "barebones"
          },
          "optionDescriptions": {
            "blue": "da usual RUBISE blue, w dark blue/indigo n light cyan",
            "noir": "black n gray w barely any color",
            "red": "dark wine red n light scarlet red",
            "gold": "dark honey gold n light golden yellow, yum",
            "green": "dark emerald forest n light lime green",
            "pink": "dark raspberry n light strawberry pink, so cute hihi",
            "barebones": "fast mode w all da light/dark colors but less shadows, glow, blur, gradients n animations, for slow browsers or wall panels"
          }
        },
        "themeUiElements": {
          "label": "event colors",
          "description": "keep da colors u know for event types or match ur history colors",
          "options": {
            "semantic": "keep event colors",
            "themed": "match my colors"
          },
          "optionDescriptions": {
            "semantic": "alarm trigger, triggered sensor, sensor event n arm/disarm keep da colors u know",
            "themed": "event colors match ur theme so everything looks cute together"
          }
        },
        "note": "only changes da alarm history panel, not da main panel or ur Home Assistant theme"
      },
      "hideDisabledArmModes": "hide arm modes that r napping",
      "hideDisabledArmModesHelp": "only show enabled modes on da overview",
      "sidebarPanels": "side bar panels",
      "configurationPanel": "RUBISE Home Alarm settings panel",
      "configurationPanelHelp": "change it in Settings > Devices & Services > RUBISE Home Alarm > Configure",
      "alarmHistoryPanel": "alarm history panel",
      "reloadIntegrationHelp": "reload da integration so ur changes work",
      "reloadIntegration": "reload da integration",
      "reloadPanelVisibility": "show or hide da panels (refreshes da page)",
      "panelTabs": {
        "title": "panel tabs",
        "description": "pick which tabs show up on top. hiding one doesnt turn it off or delete its settings",
        "alwaysVisible": "always here",
        "showAll": "gimme all",
        "hideIntegrationManagers": "hide integration managers",
        "errorCannotHideAll": "at least one tab u can pick has to stay",
        "errorInvalidTabs": "one or more tab IDs dont work"
      },
      "integratedRfBridge": "built in RF Bridge",
      "integratedRfBridgeEnabled": "built in RF Bridge is on",
      "integratedRfBridgeEnabledHelp": "turns on da built in pairing, listening n RF list",
      "consumeExternalRfBridgeEvents": "outside RF events r retired, bye bye",
      "consumeExternalRfBridgeEventsHelp": "RUBISE doesnt listen to rf_bridge_* events from outside anymore",
      "emitCompatRfBridgeEvents": "send external compat events",
      "emitCompatRfBridgeEventsHelp": "share checked RF activity as rf_bridge_* events, for automations n other integrations",
      "createRfBinarySensors": "make RF binary sensor entities",
      "createRfBinarySensorsHelp": "show ur built in RF sensors as Home Assistant binary_sensor entities",
      "pairingWindowSeconds": "pairing window (secs)",
      "pairingWindowSecondsHelp": "how long it listens for new sensors b4 da grace period",
      "pairingSafetyEnabled": "pairing safety window is on",
      "pairingSafetyEnabledHelp": "still take late signals for a lil bit after da main pairing time closes",
      "pairingSafetySeconds": "pairing safety window (secs)",
      "pairingSafetySecondsHelp": "how long we wait for late signals after da main pairing time",
      "maxStoredBursts": "most bursts to keep",
      "maxStoredBurstsHelp": "how many bursts we keep for checking stuff n imports",
      "integratedRuntime": "built in, running",
      "standaloneCompatRuntime": "retired outside RF runtime",
      "pairedRfSensors": "paired RF sensors",
      "storedBursts": "bursts i kept",
      "externalPlatforms": {
        "title": "other platforms",
        "alarmEntity": "alarm entity",
        "pinPolicy": "PIN rules for other platforms",
        "pinPolicyHelp": "what happens when Home Assistant alarm_control_panel calls come from HomeKit, Google Home n other outside platforms",
        "codeRequiredForArming": "need a code to arm",
        "enabledModes": "modes that r on",
        "configureInHomeAssistant": "set up HomeKit n Google Home in Home Assistant, not here",
        "noPinWarning": "other platforms can disarm w/o a PIN! only do this if u really trust ur Home Assistant, voice assistants n network",
        "policies": {
          "armWithoutPin": "arm w/o PIN, disarm w PIN",
          "alwaysRequirePin": "always ask for a PIN",
          "noPinRequired": "arm n disarm w/o PIN"
        }
      },
      "systemInfo": "about da system",
      "haVersion": "Home Assistant version",
      "alarmState": "alarm state",
      "integration": "integration",
      "alwaysOn": "ON",
      "officialLanguages": "official languages",
      "funStyles": "fun styles :3",
      "selectedLanguage": "language u picked: {{language}}",
      "description": "about it: {{description}}",
      "smartCardSetup": {
        "title": "Smart RUBISE Home Alarm Card",
        "description": "put da new RUBISE alarm card on ur Home Assistant dashboard. da normal Home Assistant alarm entity keeps working in da back",
        "profile": {
          "expert": {
            "title": "big brain",
            "description": "only add da card. best if u like doing dashboards urself",
            "action": "do da expert setup"
          },
          "recommended": {
            "title": "my fav :3",
            "description": "put da RUBISE card on ur Overview n hide da normal Home Assistant alarm card if i can",
            "action": "do da setup i like"
          },
          "compatibility": {
            "title": "both, theyre friends",
            "description": "add da RUBISE card but keep da normal Home Assistant alarm card too",
            "action": "do da compat setup"
          }
        },
        "resource": {
          "title": "card resource",
          "register": "add da Smart Card resource",
          "installed": "its here yay",
          "missing": "lost it T_T",
          "needsReload": "needs a reload",
          "manualRequired": "u gotta do it by hand, sowwy",
          "unknown": "idk owo"
        },
        "dashboard": {
          "title": "dashboard card",
          "add": "put da RUBISE Smart Card on Overview",
          "remove": "take off da card RUBISE made",
          "added": "added yay",
          "notAdded": "not added",
          "alreadyExists": "already there",
          "manualRequired": "u gotta do it by hand, sowwy",
          "target": "which dashboard",
          "unknown": "idk owo"
        },
        "defaultCard": {
          "title": "normal Home Assistant alarm card",
          "hide": "hide da normal Home Assistant alarm card",
          "show": "show da normal Home Assistant alarm card",
          "visible": "showing",
          "hidden": "hiding",
          "notSupported": "cant do that",
          "manualRequired": "u gotta do it by hand, sowwy",
          "unknown": "idk owo",
          "description": "da alarm entity, automations, services n history keep working, i just hide da normal card from auto Overview dashboards if i can"
        },
        "actions": {
          "check": "check da setup",
          "copyYaml": "copy da card YAML",
          "copyResource": "copy da resource URL",
          "copied": "copied hihi",
          "openHelp": "open setup help"
        },
        "manual": {
          "title": "do it by hand",
          "description": "use these if Home Assistant cant safely change da dashboard by itself"
        },
        "result": {
          "applied": "smart card setup is done yay",
          "expertApplied": "expert smart card setup is done yay",
          "recommendedApplied": "did da setup i like yay",
          "compatibilityApplied": "compat smart card setup is done yay",
          "resourceRegistered": "smart card resource is added yay",
          "cardAdded": "RUBISE card is on Overview now yay",
          "cardRemoved": "took off da card RUBISE made",
          "defaultHidden": "normal Home Assistant alarm card is hiding",
          "defaultShown": "normal Home Assistant alarm card is back",
          "noDuplicate": "this dashboard already has a RUBISE Home Alarm card silly",
          "notManaged": "RUBISE didnt make this card, so i wont remove it by myself",
          "manualFallback": "couldnt do it by myself. u can still add da card by hand",
          "notSafe": "couldnt change this dashboard safely, so i left it alone",
          "reloadRequired": "added yay",
          "copied": "copied hihi",
          "copyFailed": "couldnt copy T_T",
          "statusFailed": "couldnt check da setup T_T",
          "actionFailed": "da smart card thingy failed T_T",
          "ok": "all done yay",
          "registered": "smart card resource is added yay",
          "updated": "smart card resource is updated",
          "removed": "took off da card RUBISE made",
          "hidden": "normal Home Assistant alarm card is hiding",
          "visible": "normal Home Assistant alarm card is back",
          "notFound": "didnt find any card RUBISE made",
          "addFailed": "couldnt add da RUBISE card by myself T_T",
          "manualRequired": "gotta do it by hand",
          "targetViewMissing": "couldnt find that dashboard view",
          "entityNotFound": "couldnt find da alarm entity in da entity registry",
          "notManagedOrEdited": "someone changed da card RUBISE made or i couldnt check it, so i didnt remove it by myself",
          "defaultNotHiddenCardMissing": "didnt hide da normal card bc i couldnt check da RUBISE card first",
          "invalidProfile": "idk this smart card setup"
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "alarm card :3",
          "description": "make ur RUBISE alarm card n dashboard pretty in da alarm card tab",
          "open": "see da alarm card"
        }
      },
      "appAccess": {
        "label": "get in from da RUBISE app",
        "help": "only RUBISE admins on active personal phones can open da config n alarm history",
        "allowUsers": "let user profiles open da settings",
        "usersHelp": "admins can open both panels. users on active personal phones can open da config. guests never can",
        "configLockRecommendation": "this lets them change everything! turn on Config Lock to keep it safe. guests never get in",
        "allowUsersHistory": "let user profiles open alarm history",
        "historyUsersHelp": "alarm history has to be on. config access is its own thing. guests cant get in",
        "options": {
          "all": "go right in",
          "elevation": "needs a yes first",
          "disabled": "not allowed, nuh uh"
        },
        "optionDescriptions": {
          "all": "profiles that r ok can just open it",
          "elevation": "unlock ur phone or type da admin PIN",
          "disabled": "not allowed, nuh uh"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "b4 a restore",
          "manual": "snapshot by hand",
          "recovery": "recovery snapshot",
          "pre_import": "b4 an import",
          "scheduled": "snapshot on a schedule"
        }
      },
      "pushServices": {
        "title": "push services",
        "description": "how cloud alerts get to phones when RUBISE isnt connected to Home Assistant. each phone picks in Settings > Advanced > Delivery readiness > Push service. alerts r end-to-end encrypted no matter who carries them",
        "saved": "saved yay. phones can pick this homes Firebase project now",
        "removed": "removed. phones that used it go back to Local only til they pick another one",
        "updated": "updated yay",
        "service": {
          "rubiseCloud": "RUBISE cloud",
          "homeFirebase": "this homes Firebase project",
          "unifiedpush": "UnifiedPush",
          "localOnly": "only local"
        },
        "homeFirebase": {
          "title": "this homes Firebase project",
          "description": "Home Assistant sends alerts thru ur own Firebase project, w no RUBISE gateway in between. Google still carries them",
          "project": "project",
          "sender": "sends as",
          "remove": "bye bye forever",
          "keyWarning": "da service account key can send notifs as ur project! Home Assistant keeps it private, never shows it again n never puts it in backups",
          "keyFile": "service account key (JSON)",
          "clientFile": "google-services.json",
          "save": "use this project"
        },
        "unifiedpush": {
          "title": "allow UnifiedPush",
          "description": "phones can use a UnifiedPush app like ntfy, so no Google service carries da alerts. its address must use https"
        },
        "phones": {
          "title": "phones",
          "unavailable": "not in this home"
        },
        "errors": {
          "projectMismatch": "da two files r from different Firebase projects",
          "keyInvalid": "thats not a Firebase service account key file",
          "clientInvalid": "that google-services.json has no Android app for eu.rubise.homealarm",
          "keyRefused": "Google said no to this key >_< check its still active and may send with Firebase Cloud Messaging",
          "googleUnreachable": "Google couldnt check this key so nothing changed. check Home Assistants internet and try again pls",
          "failed": "couldnt change push services T_T try again pls",
          "filesRequired": "pick both files pls",
          "fileTooLarge": "these files r never over 64 KB",
          "notJson": "one of da files isnt real JSON"
        }
      },
      "safetyDisclaimer": "safety note",
      "disclaimerAccepted": "said ok on {{date}} (version {{version}})",
      "disclaimerNotAccepted": "nobody said ok yet — read it in Settings › Repairs"
    },
    "rfBridge": {
      "title": "RF Bridge pals",
      "subtitle": "ur RF sensors, pairing n diagnostics",
      "disabledNotice": "da built in RF Bridge is off! u can still look at da list n diagnostics, but no pairing or live stuff til u turn it on in RF Bridge settings",
      "refreshed": "refreshed da RF Bridge stuff",
      "views": {
        "overview": "home sweet home",
        "pairing": "pairing",
        "sensors": "lil sensors",
        "importExport": "import / export",
        "diagnostics": "nerdy bits owo",
        "settings": "lil settings",
        "help": "help :3"
      },
      "navSections": "RF Bridge pages",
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
      "startPairing": "start pairing",
      "refreshSensors": "refresh sensors",
      "exportSensors": "export sensors",
      "downloadDiagnostics": "download diagnostics",
      "openLiveView": "watch live",
      "notices": {
        "liveOpened": "live view is open",
        "liveEnabled": "live view is on",
        "livePaused": "live view is on pause",
        "liveClosed": "live view is closed",
        "liveRefreshed": "live view refreshed",
        "pairingStarted": "pairing window started{{suffix}}",
        "guidedPairingSaved": "guided pairing saved {{sensorId}} yay",
        "manualCreated": "made ur sensor by hand as {{sensorId}}",
        "metadataUpdated": "sensor info updated",
        "resetDone": "reset {{name}} in mode {{mode}}",
        "codesUpdated": "codes updated",
        "codesUpdatedResetRecommended": "codes updated. da signature changed a lot, so a learning reset is a good idea",
        "importFileLoaded": "loaded {{name}}. check it b4 u use it",
        "invalidJson": "that file isnt real JSON",
        "chooseImportFile": "pick an import file first pls",
        "importPreviewUpdated": "import preview updated",
        "importComplete": "import is done yay. added: {{added}}, replaced: {{replaced}}, skipped: {{skipped}}",
        "noExistingSignatureMatch": "no signature like that yet",
        "exactSignatureMatch": "exactly this signature is already here{{suffix}}",
        "overlappingSignatureMatch": "a signature that overlaps is already here{{suffix}}",
        "onSensor": " on {{name}}",
        "anomalyUpdated": "anomaly updated",
        "anomaliesDismissed": "anomalies dismissed, bye bye"
      },
      "confirm": {
        "deletedNotice": "{{name}} was removed from RF Bridge. u can bring it back later",
        "resetLearningTitle": "reset da learning",
        "resetLearningAndOverrideTitle": "reset learning n clear da override",
        "resetLearningMessage": "i keep who it is n da user type, but forget what i learned",
        "resetLearningAndOverrideMessage": "i keep who it is, but forget what i learned n da user type override",
        "deleteSensorTitle": "yeet da sensor",
        "deleteSensorMessage": "yeet {{name}}?? da paired sensor n what i learned about it go away",
        "editCodesTitle": "change paired codes",
        "editCodesMessage": "careful! changing paired codes can stop me from knowing da sensor, make what i learned useless n might need a learning reset",
        "editCodesAcknowledge": "i get it, this might break recognition",
        "fullReplaceTitle": "replace everything w da import",
        "fullReplaceMessage": "this replaces all ur sensors w da ones from da import!",
        "replaceAll": "replace all",
        "replaceAllTyped": "REPLACE ALL",
        "currentSensors": "sensors rn: {{count}}",
        "incomingSensors": "sensors coming in: {{count}}",
        "replaceConflictsTitle": "replace da ones that clash",
        "replaceConflictsMessage": "might overwrite ur sensors that share signatures w da import!",
        "applyImport": "use da import",
        "sensorId": "sensor ID: {{id}}",
        "type": "type: {{type}}",
        "signature": "signature: {{signature}}",
        "currentSignature": "signature rn: {{signature}}",
        "typeToContinue": "type {{value}} to go on",
        "lifecycleRestore": "bring back napping",
        "lifecyclePurge": "delete settings forever",
        "lifecycleForget": "forget it was hidden",
        "lifecycleTitle": "{{action}}: {{name}}",
        "lifecycleRestoreMessage": "i make da RUBISE records again, but they cant trigger da alarm",
        "lifecycleIrreversibleMessage": "i cant bring da old RF settings back by myself after this!",
        "lifecycleDone": "did it for da RF sensor: {{action}}",
        "lifecyclePreviewFailed": "da RF Bridge preview failed T_T"
      },
      "overview": {
        "systemSummary": "system in a nutshell",
        "systemSummaryDescription": "what RF Bridge has n how well it knows them",
        "pairedSensors": "paired sensors",
        "manualOverrides": "overrides by hand",
        "sensorsWithWarnings": "sensors w warnings",
        "pairingStatus": "how pairing is going",
        "pairingStatusDescription": "pairing rn n how da last one went",
        "pairingIdle": "not pairing rn",
        "recentActivitySnapshot": "what moved lately",
        "recentActivityDescription": "sensors i saw last time i refreshed",
        "noRecentActivity": "nothing moved lately",
        "liveViewHint": "go to sensors > live view to watch them wiggle live",
        "sensorHealth": "how sensors feel / warnings",
        "sensorHealthDescription": "warning groups n sensors that need a look",
        "diagnosticsHint": "big brain anomaly n learning stuff is in diagnostics",
        "quickActions": {
          "title": "quick actions",
          "description": "lil RF Bridge jobs u might need",
          "pair": {
            "title": "pair a sensor",
            "description": "open da pairing window n teach me a new RF sensor"
          },
          "sensors": {
            "title": "look at sensors",
            "description": "find, peek at n look after paired RF sensors"
          },
          "importExport": {
            "title": "backup or restore",
            "description": "export paired RF sensors or check an import file"
          },
          "diagnostics": {
            "title": "nerdy bits owo",
            "description": "look at warnings n download RF Bridge diagnostics"
          }
        },
        "quickActionsDescription": "lil RF Bridge jobs u might need",
        "remaining": "{{seconds}}s left",
        "status": {
          "title": "how RF Bridge feels",
          "description": "what RF Bridge has n how well it knows them"
        },
        "runtime": "runtime",
        "recentActivityCount": "whats been going on",
        "warnings": {
          "title": "uh ohhs"
        },
        "recentActivity": {
          "title": "what moved lately",
          "description": "sensors i saw last time i refreshed",
          "emptyTitle": "nothing moved lately",
          "emptyDescription": "go to sensors > live view to watch them wiggle live"
        },
        "noWarnings": "no RF Bridge sensor warnings, so good",
        "warningGroups": {
          "mappingPending": "open/closed not known yet",
          "modeBlocked": "mode is blocked",
          "suppressed": "held back",
          "needsReview": "needs a peek",
          "noTriggerAnchor": "no trigger anchor",
          "anomaly": "anomaly",
          "override": "override",
          "sliceEmpty": "slice empty",
          "codeEvidence": "code evidence"
        }
      },
      "live": {
        "title": "live sensor view",
        "description": "every wiggle, live, while this is open",
        "emptyTitle": "nothing wiggled yet",
        "emptyDescription": "trigger a sensor while this is open n watch it show up :3"
      },
      "importExport": {
        "exportTitle": "send it out",
        "exportDescription": "download ur paired sensors or a diagnostics snapshot",
        "exportSensors": "export sensors",
        "downloadDiagnostics": "download diagnostics",
        "importTitle": "bring it in",
        "importDescription": "pick a sensors JSON file n check it b4 u use it",
        "chooseJson": "pick sensors JSON",
        "validateImport": "check da import",
        "previewTitle": "peek / use it",
        "previewDescription": "look at whats coming n pick how to use it",
        "safe": "safe",
        "duplicates": "duplicates",
        "conflicts": "conflicts",
        "addSafe": "add da safe ones",
        "replaceConflicts": "replace da clashing ones",
        "fullReplace": "replace everything",
        "fullReplaceWarning": "replace everything removes ur sensors n puts new ones in!",
        "applyImport": "use da import",
        "noPreviewTitle": "no import preview yet",
        "noPreviewDescription": "pick a file n check it to see da changes",
        "table": {
          "nameId": "name / ID",
          "type": "type",
          "action": "action",
          "reason": "why"
        },
        "backup": {
          "title": "backup",
          "description": "export paired RF sensors or download a diagnostics snapshot"
        },
        "restore": {
          "title": "bring back",
          "description": "pick a sensor JSON file n check it b4 changing stuff"
        },
        "noPreview": "no import preview yet"
      },
      "diagnostics": {
        "emptyTitle": "no diagnostics yet",
        "emptyDescription": "press refresh or download to get da newest diagnostics",
        "snapshotSummary": "snapshot in a nutshell",
        "snapshotDescription": "Home Assistant stuff n RF Bridge totals",
        "generated": "made on",
        "haVersion": "HA version",
        "python": "Python",
        "timeZone": "time zone",
        "totalSensors": "all sensors",
        "uniqueCodes": "different RF codes",
        "dominantCodes": {
          "title": "most common RF codes"
        },
        "sensorSummary": "sensor diagnostics in a nutshell",
        "sensorSummaryDescription": "paired sensors n their warning groups",
        "anomalies": "anomalies",
        "codeEvidence": "code evidence",
        "sliceEmpty": "slice empty",
        "downloadTitle": "download / raw diagnostics",
        "downloadDescription": "download da snapshot or look at da raw diagnostics",
        "downloadJson": "download diagnostics JSON",
        "rawJson": "raw diagnostics JSON",
        "snapshot": {
          "title": "snapshot in a nutshell"
        },
        "warnings": {
          "title": "sensor warnings"
        },
        "dominantCodesDescription": "RF codes i saw most in this snapshot",
        "noDominantCodes": "no common RF codes in this snapshot",
        "showingTopCodes": "showing da top RF codes",
        "anomalyReview": {
          "title": "look at anomalies",
          "description": "RF codes that look like they belong to ur sensors but i dont trust them to trigger",
          "empty": "no open RF anomalies, phew",
          "unresolved": "open",
          "associated": "linked",
          "dismissed": "dismissed",
          "doesNotTrigger": "doesnt trigger da alarm",
          "autoEvidenceNote": "by myself i only mark maybe companion or status codes. for tamper or status u have to say yes, or da gadget has to prove it. RF Bridge cant tell if a battery is low",
          "seenInLastActivations": "saw it in {{count}} of da last {{total}} accepted activations",
          "associateNonTriggering": "link it, no triggering",
          "dismiss": "shoo",
          "restore": "bring back",
          "unassociate": "unlink it",
          "markAsBattery": "its da battery",
          "markAsTamper": "its tamper"
        }
      },
      "detail": {
        "selectTitle": "pick a sensor",
        "selectDescription": "pick one from da list to look at it here",
        "summary": "in a nutshell",
        "summaryDescription": "who da sensor is n what u changed by hand",
        "name": "name me :3",
        "nameHelp": "da name u see in da panel",
        "userTypeOverride": "type u picked",
        "userTypeOverrideHelp": "pick it urself if u want. leave it empty n our guess stays",
        "useInferredType": "use da type i guessed",
        "sensorId": "sensor ID",
        "effectiveType": "type it really uses",
        "userType": "user type",
        "inherited": "passed down",
        "inferredType": "type i guessed",
        "managedZone": "its zone",
        "managedOrigin": "where its from",
        "confidence": "how sure i am",
        "created": "made on",
        "saveChanges": "save changes",
        "resetChanges": "undo changes",
        "alarmRouting": "how da alarm sees it",
        "alarmRoutingDescription": "what da alarm does w this sensor rn",
        "alarmState": "alarm state",
        "currentArmMode": "arm mode rn",
        "triggerPathNow": "how it triggers rn",
        "blockReason": "why its blocked",
        "noTriggerContext": "nothing that could trigger rn",
        "blocked": "blocked",
        "notBlocked": "not blocked",
        "recognition": "recognition",
        "recognitionDescription": "can it trigger n how well do i know it",
        "recognitionMode": "recognition mode",
        "triggerGate": "trigger gate",
        "totalAttempts": "all tries",
        "recognizedBursts": "bursts i knew",
        "suppressionRatio": "how many i ignored",
        "lastSuppressedReason": "why i ignored da last one",
        "triggerCapableCodes": "codes that can trigger",
        "triggerCapableHelp": "codes that can trigger this sensor",
        "associatedOnlyCodes": "codes that r only linked",
        "associatedOnlyHelp": "codes it owns that didnt start as triggers",
        "stateLearning": "learning open n closed",
        "stateLearningDescription": "door state buckets, what they mean n how it changes",
        "stateKind": "kinda state",
        "learningStatus": "how learning goes",
        "semanticMapping": "what it means",
        "mappingReady": "mapping is ready",
        "mappingSource": "mapping comes from",
        "transitions": "changes",
        "longIdleResolutions": "sorted out after a long nap",
        "bucketA": "signal A",
        "bucketAHelp": "codes in bucket A rn",
        "bucketB": "signal B",
        "bucketBHelp": "codes in bucket B rn",
        "seedBucketA": "seed bucket A",
        "seedBucketAHelp": "A side codes from da first pairing",
        "seedBucketB": "seed bucket B",
        "seedBucketBHelp": "B side codes from da first pairing",
        "noStateTitle": "no state model that stays",
        "noStateDescription": "this sensor doesnt have a state that stays rn",
        "diagnosticsSummary": "diagnostics in a nutshell",
        "diagnosticsSummaryDescription": "da short version. all da big brain stuff is in diagnostics",
        "anomaliesDetected": "anomalies i found",
        "recognitionSuppressions": "times i ignored it",
        "sliceEmptyCount": "slice empty count",
        "advancedDiagnostics": "big brain diagnostics",
        "availableInDiagnostics": "its in diagnostics",
        "viewDiagnostics": "see diagnostics",
        "codes": "codes",
        "codesDescription": "codes it owns n codes that trigger, just to look",
        "primarySignatureCodes": "main / signature codes",
        "primarySignatureHelp": "da main codes that show whose it is",
        "baseline": "baseline",
        "baselineHelp": "baseline codes it owns",
        "triggerCapable": "can trigger",
        "triggerCapableInitialHelp": "da first trigger codes",
        "secondaryAssociated": "second / linked",
        "secondaryAssociatedHelp": "codes it owns that dont trigger",
        "editPairedCodes": "change paired codes",
        "actionsDescription": "safe, careful n dangerous jobs",
        "safe": "safe",
        "sensitive": "careful",
        "acceptedValues": "values that work",
        "dangerous": "dangerous!",
        "saveNameType": "save name/type",
        "resetLearning": "reset da learning",
        "resetLearningAndOverride": "reset learning n clear da override",
        "deleteSensor": "yeet da sensor",
        "openClosedOverride": "open / closed override",
        "needsBothSides": "needs both door sides A n B first",
        "mappingConfidence": "how sure i am {{confidence}} - {{reason}}",
        "unmapped": "not mapped",
        "swap": "swap",
        "automatic": "by itself",
        "lastSeen": "last seen",
        "primaryCodes": "main codes",
        "secondaryCodes": "second codes"
      },
      "codeList": {
        "none": "nothin",
        "codes": "codes",
        "copied": "copied {{title}}"
      },
      "codeKinds": {
        "batteryLow": "low battery T_T",
        "tamper": "tamper, rude!",
        "supervision": "supervision",
        "status": "status code",
        "unknownSecondary": "idk this second code",
        "unknownCompanion": "idk this companion code",
        "possibleCompanion": "maybe a companion code",
        "possibleStatusCompanion": "maybe a status / companion code",
        "possibleBatteryStatusCompanion": "maybe a battery/status companion",
        "possibleTamperStatusCompanion": "maybe a tamper/status companion",
        "other": "other code",
        "associated": "linked code",
        "trigger": "trigger code"
      },
      "signature": {
        "title": "change paired codes",
        "warning": "careful! changing da signature can stop me from knowing da sensor, make what i learned useless n might need a learning reset after",
        "currentSignature": "signature rn",
        "currentBaseline": "baseline rn",
        "currentTriggerCodes": "codes that can trigger rn",
        "proposedSignature": "new signature",
        "added": "added yay",
        "removed": "removed",
        "validation": "check",
        "valid": "signature looks good yay",
        "invalid": "signature cant be empty",
        "likelyConflicts": "might clash",
        "exact": "exact",
        "overlap": "overlap",
        "acknowledge": "i get it, this might break recognition",
        "typeUpdate": "type UPDATE to go on",
        "saveCodes": "save codes",
        "discardConfirm": "throw away da signature changes u didnt save?"
      },
      "time": {
        "never": "never",
        "none": "nothin",
        "noRecentActivity": "nothin happened, so sleepy zzz",
        "justNow": "just now",
        "secondsAgo": "{{count}}s ago",
        "minutesAgo": "{{count}}m ago",
        "hoursAgo": "{{count}}h ago"
      },
      "warnings": {
        "mappingPending": {
          "label": "open/closed not known yet",
          "description": "this sensor needs a look b4 RUBISE can fully understand its RF stuff",
          "effect": "i might know da sensor, but dont trust everything it does yet",
          "recommendedAction": "open sensors n look at da mapping"
        },
        "modeBlocked": {
          "label": "mode is blocked",
          "description": "some of what this sensor does is blocked in one or more alarm modes",
          "effect": "i might ignore it in modes where its not allowed to trigger",
          "recommendedAction": "look at da sensors modes n zones"
        },
        "suppressed": {
          "label": "held back",
          "description": "RF Bridge safety rules r ignoring some of what this sensor does rn",
          "effect": "ignored stuff wont turn into a trusted trigger",
          "recommendedAction": "open diagnostics n look at da latest RF stuff b4 changing anything"
        },
        "needsReview": {
          "label": "needs a peek",
          "description": "check what i learned about this sensor pls",
          "effect": "RUBISE might still work, but maybe i dont have da sensor quite right",
          "recommendedAction": "open sensors n check da type, room n how it triggers"
        },
        "noTriggerAnchor": {
          "label": "no trigger anchor",
          "description": "RUBISE has no trusted RF code that can trigger for this sensor yet!",
          "effect": "this sensor might not trigger da alarm til i learn a good code!",
          "recommendedAction": "trigger da sensor normally or pair it again so RUBISE learns da right code"
        },
        "common": {
          "whatItMeans": "what it means:",
          "effect": "what happens:",
          "recommendedAction": "what to do:"
        },
        "anomaly": {
          "label": "anomaly",
          "description": "this sensor sends RF codes that dont match what it usually does",
          "effect": "some codes might be tamper, restore, status or smth only this gadget does",
          "recommendedAction": "look in diagnostics n decide if da extra codes stay just linked or get to trigger after i see them more"
        },
        "override": {
          "label": "override",
          "description": "u changed settings by hand n they win over what RF Bridge learned",
          "effect": "what u pick by hand always beats what i learn",
          "recommendedAction": "look at da sensor if u dont need da override anymore"
        },
        "sliceEmpty": {
          "label": "slice empty",
          "description": "RUBISE couldnt get smth useful out of da latest RF stuff",
          "effect": "might be harder to learn or diagnose this sensor",
          "recommendedAction": "trigger it again n look in diagnostics if da warning stays"
        },
        "codeEvidence": {
          "label": "code evidence",
          "description": "this sensor has some RF code evidence, but not enough for me to trust it by myself",
          "effect": "RUBISE stays careful w da code til it sees it more",
          "recommendedAction": "just use da sensor like normal n check if da code should stay only linked"
        }
      },
      "status": {
        "idle": "chillin",
        "success": "yay it worked",
        "confirm": "yis do it!",
        "warning": "uh ohh",
        "review": "needs a peek",
        "failed": "failed T_T",
        "duplicate": "make a twin hehe",
        "latestOutcome": "how da last pairing went"
      },
      "warningFilters": {
        "override": "override",
        "mapping_pending": "open/closed not known yet",
        "suppressed": "held back",
        "mode_blocked": "mode is blocked",
        "unresolved": "open",
        "needs_review": "needs a peek",
        "no_trigger_anchor": "no trigger anchor",
        "anomaly": "anomaly",
        "slice_empty": "slice empty",
        "code_evidence": "code evidence"
      },
      "sort": {
        "name": "name me :3",
        "activity": "wiggly",
        "type": "type",
        "created": "made on"
      },
      "sensors": {
        "description": "find, filter n peek at paired sensors",
        "searchPlaceholder": "find by name, id or codes",
        "type": "type",
        "warning": "uh ohh",
        "sort": "sort",
        "liveViewOpen": "live view is open",
        "resetFilters": "reset filters",
        "filtersActive": "filters r on",
        "clearFilters": "poof da filters",
        "activeSearch": "looking for: {{value}}",
        "activeType": "type: {{value}}",
        "activeWarning": "warning: {{value}}",
        "noMatch": "no sensors match da filters",
        "noMatchDescription": "try clearing da search or warning filters",
        "backToSensors": "back to sensors",
        "empty": {
          "title": "no paired RF sensors yet",
          "description": "start pairing n teach me a new RF door, PIR, remote or mystery sensor"
        },
        "details": {
          "triggerCapableCodes": "codes that can trigger",
          "triggerCapableDescription": "codes i trust to set off this RF sensor",
          "associatedCodes": "linked codes that dont trigger",
          "associatedDescription": "codes that belong to this sensor, like tamper, supervision, status or ones idk. they dont trigger da alarm",
          "unresolvedAnomalies": "open anomalies",
          "noAssociatedCodes": "no linked codes that dont trigger",
          "noUnresolvedAnomalies": "no open anomalies, phew"
        },
        "lifecycleRemovedTitle": "RF sensors that left",
        "lifecycleRemovedBody": "RF Bridge keeps these so they can come back safely. they come back napping",
        "lifecycleSuppressedTitle": "hidden RF signatures",
        "lifecycleSuppressedBody": "forget a hidden signature if u wanna pair da same RF gadget again"
      },
      "pairing": {
        "control": "pairing controls",
        "controlDescription": "start a pairing window n watch how it goes",
        "profile": {
          "title": "what r u pairing?",
          "auto": {
            "label": "auto / big brain guess",
            "description": "RUBISE looks at da RF stuff n picks da best kind by itself. its da usual n works for most sensors"
          },
          "doorContact": {
            "label": "door / contact sensor",
            "description": "for open/closed sensors like doors, windows, gates, drawers or contacts. RUBISE wants to see both b4 it trusts it as a door sensor"
          },
          "pirMotion": {
            "label": "PIR / motion sensor",
            "description": "for motion sensors. RUBISE expects it to go off again n again w no open/closed that stays"
          },
          "remoteOther": {
            "label": "remote / button / other",
            "description": "for remotes, panic buttons, doorbells, one time sensors or RF gadgets idk. RUBISE wont treat it like a door sensor unless u look at it later"
          }
        },
        "instructions": {
          "auto": "use da normal auto pairing. best if ur not sure or da sensor does weird RF stuff",
          "doorContact": "for door/contact sensors, open n close it 3 full times while pairing. wait 2 to 3 secs between each move so RUBISE can tell them apart.\n\nlike this:\nopen -> wait 2-3s -> close -> wait 2-3s -> open -> wait 2-3s -> close -> wait 2-3s -> open -> wait 2-3s -> close\n\ndont pair a door sensor w just one move! RUBISE needs both open n closed to use it safely",
          "pirMotion": "trigger da motion sensor a few times while pairing. wait a few secs in between if it needs to chill",
          "remoteOther": "for remotes, buttons, doorbells, panic buttons or RF gadgets that dont stay open or closed"
        },
        "window": "pairing window",
        "windowHelp": "default is {{defaultSeconds}}s. u can pick a time between {{minSeconds}}s n {{maxSeconds}}s for each session",
        "finalizing": "almost done, still catching late bursts for {{seconds}}s",
        "active": "pairing rn, {{remaining}}s left of {{window}}s",
        "notRunYet": "havent paired anything yet",
        "manualAdd": "add a sensor by hand",
        "manualAddDescription": "big brain only, add a sensor from codes u already know",
        "optionalDisplayName": "name everyone sees, if u want",
        "typeOverride": "pick da type",
        "unknownUnset": "idk / not set",
        "signatureCodes": "signature codes",
        "signaturePlaceholder": "one code per line, or w commas",
        "signatureHelp": "just add its own signature codes. da sensor ID gets made by itself",
        "result": "pairing result",
        "resultDescription": "how da last pairing went n which codes it owns",
        "diagnostics": "pairing diagnostics",
        "diagnosticsDescription": "how i picked da winner n da pairing profile",
        "summaryMode": "mode",
        "summaryWinnerReject": "winner / reject",
        "summaryCoverage": "coverage",
        "summaryMargin": "margin",
        "stateAnchorPrimaryCodes": "state anchor main codes",
        "familyAuxiliaryCodes": "family helper codes",
        "companionOnlyCodes": "companion only codes",
        "rawPairingProfile": "raw pairing profile",
        "lastCreated": "last pairing made {{sensor}} yay",
        "lastPendingConfirmation": "last pairing is ready for ur yes: {{reason}}",
        "lastNeedsReview": "last pairing needs a look: {{reason}}",
        "lastDuplicate": "last pairing was a sensor u already have",
        "lastFailed": "last pairing failed: {{reason}}",
        "pairedWithAuxiliary": "paired w helper codes",
        "pairedAsDoorFamilySensor": "paired as a door kinda sensor",
        "pairedAsSimpleSensor": "paired as a simple sensor",
        "matchedExistingSensor": "its {{sensor}}, u already have it",
        "failedGeneric": "pairing failed T_T",
        "openSensor": "see da sensor",
        "openExistingSensor": "see da one u have",
        "pairAnother": "pair another one",
        "openDiagnostics": "see diagnostics",
        "confirm": {
          "title": "found a new RF sensor yayyy",
          "detectedType": "type i found",
          "expectedProfile": "type i expected",
          "triggerCapableCodes": "codes that can trigger",
          "nonTriggeringCodes": "only linked / dont trigger",
          "stateMapping": "open/closed mapping",
          "warnings": "uh ohhs"
        },
        "review": {
          "title": "look at da pairing pls"
        },
        "validation": {
          "autoMode": "auto mode did it da normal way",
          "guidedConfirmRequired": "look at da RF sensor i found b4 saving it",
          "doorTwoStateConfirmed": "saw good proof for both open n closed yay",
          "pirStatelessTriggerConfirmed": "saw good proof that motion triggers it yay",
          "remoteStatelessTriggerConfirmed": "saw good proof that da remote/button triggers it yay",
          "doorMissingSecondState": "door pairing isnt done! RUBISE only saw one good state, so i didnt save it as a trusted door sensor",
          "doorSemanticMappingAmbiguous": "not sure which side is open n which is closed. say which b4 trusting it as a door sensor pls",
          "doorSecondSideOnlyAnomaly": "da second door side only showed up as an anomaly or smth that doesnt trigger",
          "doorNoTriggerAnchor": "didnt find a door code that can trigger",
          "pirLooksTwoState": "this looks more like a door/contact sensor than a PIR motion sensor",
          "pirNoReliableTrigger": "didnt find a good PIR code that triggers",
          "remoteLooksTwoState": "this looks more like a door/contact sensor than a remote/button",
          "ownerConflict": "found codes that look like they belong to another sensor",
          "duplicateSensor": "u already have this sensor silly",
          "notEnoughEvidence": "didnt hear enough good RF stuff T_T"
        },
        "actions": {
          "tryAgain": "try pairing again",
          "saveAsUnknown": "save as mystery sensor w no states",
          "saveForReview": "save it just to look at",
          "confirmSave": "yes, save it",
          "saveAsPirAnyway": "save as PIR anyway",
          "saveAsRemoteAnyway": "save as remote/button anyway"
        },
        "title": "pair an RF sensor",
        "description": "open a lil learning window n trigger one RF sensor",
        "disabled": "cant pair while RF Bridge is off",
        "status": {
          "idle": "chillin",
          "listening": "im listening owo",
          "success": "yay it worked",
          "failed": "failed T_T",
          "duplicate": "make a twin hehe"
        },
        "sharedCodesWarning": "another sensor uses these too: {{codes}}. these codes never trigger this one",
        "openSettings": "open RF settings",
        "signalsHeard": "signals heard: {{count}}",
        "failure": {
          "noSignal": "RUBISE heard no signal. check da RF module is online, scoot da sensor closer n try again",
          "tooFew": "RUBISE didnt hear enough clear signals. boop da sensor 3 or 4 times, a few seconds apart, n try again"
        },
        "doorNow": {
          "question": "is da door open or closed rn?",
          "help": "this tells RUBISE which signal means open, so closing da door never looks like opening it",
          "notSure": "not sure",
          "savedOpen": "saved: da door is open",
          "savedClosed": "saved: da door is closed"
        }
      },
      "actions": {
        "startPairing": "start pairing",
        "openSensors": "open sensors",
        "openImportExport": "see import / export",
        "openDiagnostics": "see diagnostics",
        "openLiveView": "watch live",
        "openSystemSettings": "see RF Bridge settings",
        "openSettings": "see settings",
        "openDiagnosticsFiltered": "see diagnostics",
        "openSensorsFiltered": "see lil sensors",
        "openSensor": "see da sensor",
        "dismissAllAnomalies": "dismiss all anomalies"
      },
      "settings": {
        "title": "RF Bridge settings",
        "description": "RF coming in, external compat events, pairing window n how much diagnostics i keep",
        "runtime": {
          "title": "running it n outside integrations",
          "description": "RF coming in, external compat events n extra Home Assistant entities if u want"
        },
        "pairing": {
          "title": "pairing n keeping stuff",
          "description": "how long i learn, how long i wait for late bursts n how many i keep"
        },
        "status": {
          "title": "how its running",
          "description": "just to look: how its running, external compat events, paired sensors n bursts i kept"
        },
        "exposeBinarySensors": {
          "label": "show RF Bridge binary sensors",
          "description": "make Home Assistant binary_sensor entities for ur RF Bridge sensors. turn it off if u only want RUBISE to look after them",
          "warningDuplicateAvoidance": "da RF Bridge page looks after them either way. turn it off so Home Assistant doesnt show binary_sensor twice"
        }
      },
      "disabled": {
        "title": "RF Bridge is off",
        "description": "saved RF sensors n diagnostics r still here. for pairing n live stuff turn on da built in RF Bridge"
      },
      "errors": {
        "codeOwnedByOtherSensor": "one of these RF codes belongs to another sensor, so i didnt save it. open that sensor or pair again"
      }
    },
    "esphome": {
      "title": "ESPHome babies",
      "yamlBuilder": "YAML Builder",
      "builder": {
        "cancel": "nvm hehe",
        "edit": "fix it up",
        "duplicate": "make a twin hehe",
        "validate": "check it pls",
        "generate": "make it",
        "delete": "yeet",
        "deleteConfirm": "yeet {{name}}?? fr fr?",
        "moduleDeleted": "module gone, bye bye",
        "configureRc522": "set up da RC522",
        "save": "save it pls",
        "saving": "saving…",
        "addModule": "add module/gadget",
        "editModule": "fix up ESPHome module",
        "addModuleHeading": "add ESPHome module",
        "moduleType": "what kinda module",
        "moduleTypeHelp": "pick what da hardware does. relay, state checker, alarm panel n credential reader all use da same builder, but only show da options that fit",
        "moduleLabel": "module name",
        "moduleLabelHelp": "da name u see in this panel. it also starts da friendly name, slug n secret names for u",
        "scaffoldOnly": "for this kind i can only make starter YAML in v1",
        "intro": "make YAML for ur alarm hardware from saved modules. relay, state checker, alarm panel n credential reader all use this",
        "toolbarHint": "i check da settings n how da file looks, but i dont compile ESPHome inside Home Assistant",
        "empty": "no hardware modules yet. add a relay, state checker, alarm panel or credential reader to make ur first ESPHome YAML",
        "currentGenerator": "generator rn",
        "scaffold": "starter",
        "notValidated": "not checked",
        "definitionValid": "looks good yay",
        "definitionValidWarnings": "its ok, w warnings",
        "needsConfiguration": "needs setup",
        "validationPassed": "passed my check yay. checking n compiling w da ESPHome CLI is separate",
        "validationBlocked": "my check stopped it",
        "validationWarnings": "passed my check, w warnings. checking n compiling w da ESPHome CLI is separate",
        "noYamlUntilValid": "no YAML til da check passes. ESPHome compiling still happens outside Home Assistant",
        "generatedSecrets": "made secrets.yaml",
        "generatedSecretsHelp": "this file has da real values for da secret names in da main YAML. put them in ESPHome's secrets.yaml, or add them to da one u have",
        "copySecrets": "copy secrets.yaml",
        "downloadSecrets": "download secrets.yaml",
        "copied": "copied yay!",
        "wiringPreview": "wiring preview",
        "close": "bye bye",
        "expandedHint": "big view of da wiring",
        "zoomTip": "psst: browser zoom or pinch works great to see da tiny lil wires",
        "guidelineTitle": "da YAML is just a start",
        "guidelineNotice": "it works like this, but its more like a guide, so change it for ur own hardware. da real magic is ESPHome Managers protocols: it finds any ESPHome device that keeps da node prefix n its roles service names n fields, syncs it w da alarm, checks its connection n puts its commands thru RUBISEs normal security checks. help lists every service"
      },
      "fingerprintSecurity": {
        "title": "fingerprint module security",
        "default": "i like this one",
        "consider": "think about:",
        "meta": {
          "oneFlash": "1 firmware flash",
          "twoFlashes": "2 firmware flashes",
          "firstCompileInternet": "internet for da first compile",
          "offlineCompile": "offline after da local copy",
          "noManualFiles": "no files by hand",
          "manualCopy": "copy da component by hand",
          "stockEsphome": "normal ESPHome component",
          "enhanced": "tied to password n address",
          "passwordBinding": "tied to password",
          "noModuleIdentity": "cant check if its da same module"
        },
        "methods": {
          "github": {
            "title": "enhanced protection from a pinned GitHub release",
            "body": "paste one YAML n flash once. ESPHome gets RUBISEs fingerprint component from a release that never changes. once its connected RUBISE sets n checks a random module password n address",
            "risk": "da first compile needs GitHub. da release is pinned n only changes if u pick a newer one"
          },
          "native": {
            "title": "native ESPHome two flash protection",
            "body": "uses normal ESPHome. stage 1 changes da module password, stage 2 connects w it n takes da change password part out",
            "risk": "u need both flashes! if u lose da password or skip stage 2 u might never get into da module again"
          },
          "local": {
            "title": "enhanced protection from a local copy",
            "body": "same enhanced component, but it doesnt need internet to compile once u copy da five files into ESPHomes components folder",
            "risk": "keep da local copy complete n update it by hand when u pick a newer component protocol"
          },
          "unprotected": {
            "title": "not protected, native compat mode",
            "body": "normal slot fingerprints w one flash n no extra component",
            "risk": "if it talks to me that doesnt prove its ur real module! someone could swap in another one w da same slots n it might work"
          }
        },
        "localIntro": "copy da component only release, or copy",
        "localTo": "to",
        "localFiles": "da folder must have exactly:",
        "nativeWarning": "do stage 1 b4 stage 2! both files share one password. keep it safe, RUBISE never shows it in diagnostics",
        "output": {
          "title": "made YAML",
          "stageOneTitle": "stage 1: change da module password",
          "stageOneHelp": "flash this one first. it connects with da current or factory password n writes da new one",
          "copyStageOne": "copy stage 1 YAML",
          "downloadStageOne": "download stage 1",
          "stageOneAck": "i flashed stage 1 n it worked, n i kept da password",
          "stageTwoTitle": "stage 2: connect w da new password",
          "stageTwoHelp": "flash this one second. it uses da same new password n doesnt change it again",
          "copyStageTwo": "copy stage 2 YAML",
          "downloadStageTwo": "download stage 2",
          "stageTwoLocked": "say stage 1 is done n ill show u stage 2",
          "copied": "copied hihi",
          "savedApiKey": "saved API encryption key for this YAML",
          "savedApiKeyHelp": "this key is saved with da module n gets used again when u remake this YAML",
          "copyKey": "copy key",
          "copyYaml": "copy YAML",
          "download": "download"
        }
      },
      "gpioPlanner": {
        "resolve": "fix conflicts / use what i like again",
        "planning": "planning…",
        "applied": "made a GPIO plan w no conflicts yay",
        "insufficient": "these modules need more GPIOs, look at da list pls",
        "capacity": "no safe GPIO left for {roles}. turn off a module, use a smaller keypad or set up a bigger board below",
        "risky": "risky pins: {details}",
        "unverified": "board pins i didnt check: {details}",
        "extendedTitle": "my board has extra GPIOs",
        "extendedHelp": "lets u type GPIO0–GPIO99 outside da classic ESP32 profile. it still says no to double wiring that isnt a bus, or pins that really cant work",
        "auto": "i picked it",
        "custom": "u picked it",
        "shared": "{source}; shares da {bus} bus line",
        "displayEnable": "turn on da display",
        "displayHelp": "turn this off for panels with only buttons, only keys or no screen",
        "ledEnable": "turn on status LEDs",
        "ledHelp": "turn this off if da panel has no single or RGB status light",
        "addButton": "add a real button",
        "buttonLimit": "up to eight buttons. each hold does exactly one thing when u let go",
        "press": "press (under 3 secs)",
        "hold3": "hold 3–5 secs",
        "hold5": "hold 5–10 secs",
        "hold10": "hold 10 secs or longer",
        "moveUp": "button up",
        "moveDown": "button down",
        "removeButton": "yeet da button"
      },
      "rc522": {
        "enable": "turn on da RC522 RFID/NFC reader",
        "description": "da RC522 needs a whole SPI bus. clock, MOSI n MISO come from da board u picked",
        "spi": {
          "title": "RC522 SPI bus",
          "useBoardDefaults": "use da SPI pins i like for this board",
          "resolved": "from ur board: clock {clk}, MOSI {mosi}, MISO {miso}",
          "unknownBoard": "idk da SPI pins for this custom board. turn off board defaults n pick all three",
          "custom": "ur own SPI: pick clock, MOSI n MISO, all of them"
        },
        "pins": {
          "clock": "clock / SCK",
          "clockHelp": "da SPI clock da RC522 needs",
          "mosi": "MOSI",
          "mosiHelp": "from da controller to da reader",
          "miso": "MISO",
          "misoHelp": "from da reader to da controller",
          "cs": "chip select / SDA",
          "csHelp": "da RC522 pin that says SDA is SPI chip select, not I²C SDA. confusing ikr",
          "reset": "reset / RST",
          "resetHelp": "optional. IRQ usually stays unplugged"
        },
        "powerWarning": "careful! only give da RC522 3.3 V. 5 V might break da reader"
      },
      "devices": "gadgets i look after",
      "managedDevices": "ESPHome devices i look after",
      "discoveryResults": "what i found",
      "relay": "relay",
      "stateChecker": "state checker",
      "alarmPanel": "alarm panel",
      "manager": {
        "intro": "add ESPHome devices that r already in Home Assistant, give them a RUBISE Home Alarm role n see da services made for them",
        "discoveryHint": "i only look if u ask me. i never look after a device til u add it",
        "discovering": "looking...",
        "discover": "look for ESPHome",
        "reloadBridge": "reload da bridge",
        "addManually": "add by hand",
        "noManagedDevices": "no ESPHome babies yet. look for them or add one by hand",
        "discoveryIntro": "i find ESPHome devices in Home Assistants device/entity registries. im careful w guessing roles, so check it b4 saving pls",
        "noDiscoveryResults": "didnt find any ESPHome devices. u can still add one by hand w its ESPHome node/service prefix",
        "availableEntities": "entities it has",
        "alreadyManaged": "already looking after it",
        "addDevice": "add ESPHome baby",
        "editDevice": "fix up ESPHome baby",
        "modern": {
          "navigation": "ESPHome Manager pages",
          "subtitle": "{{count}} lil babies",
          "deviceCount": "{{count}} gadgets",
          "deviceCountOne": "1 gadget",
          "unknownNode": "idk da node",
          "notLinked": "not linked",
          "notObserved": "havent seen it since restart",
          "manual": "by hand",
          "copied": "copied yay",
          "copyFailed": "couldnt copy it T_T",
          "serviceCount": "{{incoming}} coming in · {{outgoing}} going out",
          "entitySummary": "{{count}} linked Home Assistant entities",
          "noEntities": "no Home Assistant entities linked",
          "outgoingServices": "Home Assistant to ESPHome",
          "incomingServices": "ESPHome to ur alarm",
          "noOutgoingServices": "nothing goes out for this role",
          "noIncomingServices": "nothing comes in for this role",
          "noFingerprint": "this reader doesnt say it can do fingerprints",
          "noReaderDiagnostics": "no reader diagnostics for this role",
          "relayTransport": {
            "healthy": "feels great :3",
            "application_error": "cant reach da alarm route",
            "transport_unconfirmed": "not sure it can talk to me",
            "disconnected": "disconnected T_T",
            "unknown": "no probe yet"
          },
          "bootAnnouncement": {
            "pending": "waiting owo",
            "received": "got it yay"
          },
          "synchronization": {
            "pending": "waiting owo",
            "ready": "ready uwu",
            "unavailable": "not here rn T_T",
            "unknown": "havent seen it"
          },
          "transportHealthySyncUnavailable": "it talks to me fine, but i cant sync da state",
          "groups": {
            "credential_reader": "credential readers",
            "alarm_panel": "alarm panels",
            "relay": "relays",
            "state_checker": "state checkers",
            "other": "other gadgets"
          },
          "availability": {
            "online": "online :3",
            "unavailable": "not here rn T_T",
            "waiting": "waiting owo"
          },
          "health": {
            "fingerprintAction": "fingerprint security needs a hug",
            "firmwareAction": "fingerprint firmware needs a hug",
            "fingerprintReady": "fingerprint reader is ready yay",
            "unavailable": "cant reach any linked entity rn",
            "disabled": "its napping in RUBISE",
            "online": "connected to Home Assistant :3",
            "waiting": "waiting for a linked entity to say smth"
          },
          "actions": {
            "details": "details",
            "more": "more stuff",
            "copy": "copy it",
            "testReader": "test da reader",
            "toggle": "wake up or nap {{name}}"
          },
          "feedback": {
            "saved": "saved ur ESPHome baby n reloaded da bridge",
            "enabled": "its awake n i reloaded da bridge",
            "disabled": "its napping n i reloaded da bridge",
            "excluded": "left out da ESPHome baby n reloaded da bridge",
            "restored": "da ESPHome baby is back, still napping",
            "rediscoveryAllowed": "i can find it by myself again",
            "purged": "ESPHome baby is gone forever",
            "reloaded": "ESPHome bridge reloaded",
            "discoveryFound": "found {{count}} ESPHome devices u could add",
            "partialFailure": "saved, but smth after that is still waiting or failed. look at da gadget n try again",
            "operationFailed": "ESPHome Manager couldnt finish. refresh da gadget b4 trying again"
          },
          "form": {
            "roleRequired": "pick a role b4 saving pls",
            "suggestedRole": "i think its a: {{role}}",
            "deviceLabel": "gadget name",
            "deviceLabelHelp": "cute name, only shows in home alarm",
            "role": "role",
            "chooseRole": "pick a role",
            "credentialReader": "credential reader",
            "roleHelp": "decides which services go in n out",
            "node": "ESPHome node / service prefix",
            "nodeHelp": "makes da service names, like node_alarm_state_update",
            "haDeviceId": "HA device id",
            "haDeviceIdHelp": "optional gadget id from da registry. discovery fills it in when it can",
            "builderModule": "linked YAML builder module",
            "noBuilderLink": "no builder link",
            "builderModuleHelp": "just an optional link. da builder YAML n da live gadget stay separate",
            "entityIds": "linked entity ids",
            "entityIdsHelp": "optional entities with commas between, for context n guessing what it can do later",
            "bridgeBehavior": "what da bridge does",
            "bridgeBehaviorHelp": "ESPHome arm n disarm calls go da normal Home Assistant way with da code or PIN they got. they never skip PIN or lockout checks"
          },
          "confirm": {
            "remove": "take {{name}} out of ESPHome Manager? its RUBISE services n credential power get revoked, but history stays n u can bring it back napping",
            "restore": "bring {{name}} back?",
            "rediscovery": "let me find {{name}} again?"
          },
          "purge": {
            "title": "delete {{name}} forever",
            "warning": "deletes this ESPHome setup forever! its fingerprints get revoked right away. i clean da hardware now if i can, or wait for that exact gadget if its offline",
            "deleteAll": "delete all fingerprints",
            "resetSecurity": "reset module security",
            "keepSecurityHelp": "without this reset da module stays locked. RUBISE keeps its password so u can add it again",
            "deleteSlot": "delete one slot"
          },
          "sections": {
            "removed": "gadgets that left",
            "suppressed": "hidden from searches"
          },
          "sectionHelp": {
            "discovered": "maybe gadgets we found in Home Assistant",
            "removed": "discovery skips these",
            "suppressed": "we wont find it again by ourselves"
          },
          "discovery": {
            "reachable": "i can reach",
            "noLiveEntities": "no live entities",
            "unknownRole": "idk its role",
            "prefixConflict": "da prefix clashes",
            "addressConflict": "HA address clashes",
            "identityChanged": "da node looks different now",
            "cleanupCandidate": "could tidy this up in HA",
            "resolveFirst": "sort it out in HA first",
            "conflictHelp": "RUBISE wont link it again by itself. fix da ESPHome entry thats in da way in Home Assistant first pls"
          },
          "drawer": {
            "navigation": "gadget details",
            "overview": "home sweet home",
            "entities": "entities",
            "services": "services",
            "diagnostics": "nerdy bits owo"
          },
          "labels": {
            "role": "role",
            "node": "ESPHome node",
            "state": "state",
            "origin": "came from",
            "haDevice": "Home Assistant device",
            "capabilities": "what it can do",
            "entities": "entities",
            "services": "services",
            "lastActivity": "last safe thing it did",
            "profile": "role profile",
            "availability": "can i reach it",
            "inputs": "credential inputs",
            "lastEvent": "last event",
            "readerChannel": "reader channel",
            "credentialClass": "credential class",
            "relayTransport": "relay transport",
            "transport": "native API transport",
            "probeResult": "probe result",
            "lastProbe": "last probe",
            "lastProbeSuccess": "last good probe",
            "bootAnnouncement": "said haii when it booted",
            "synchronization": "state sync",
            "recoveryLevel": "recovery backoff level",
            "pendingReboot": "why it wants to reboot"
          },
          "deviceCount_one": "{{count}} gadget",
          "subtitle_one": "{{count}} lil baby"
        },
        "fingerprint": {
          "title": "fingerprint security n is it ready",
          "help": "ESPHome babies looks after da firmware n module security. keys n secrets looks after whose finger it is n enrolling",
          "labels": {
            "haPermission": "HA action permission",
            "actionRegistration": "actions it needs",
            "lastManifest": "last firmware manifest",
            "readinessReason": "is it ready"
          },
          "actions": {
            "refresh": "refresh status",
            "openBuilder": "see firmware builder",
            "openStage2": "see stage 2 firmware",
            "reviewUnprotected": "look at not protected mode",
            "diagnostics": "nerdy bits owo"
          },
          "refreshing": "checking fingerprints again…",
          "statusRefreshed": "checked if fingerprints r ready",
          "statusRefreshFailed": "couldnt check if fingerprints r ready T_T",
          "openingBuilder": "opening da linked firmware…",
          "builderUnavailable": "no YAML Builder definition is linked to exactly this reader",
          "permission": {
            "enabled": "awake",
            "disabled": "napping",
            "unknown": "not checked"
          },
          "registration": {
            "ready": "added yay",
            "pending": "still registering",
            "unknown": "not checked"
          },
          "grow": {
            "ready": "started up yay",
            "failed": "startup failed T_T",
            "unknown": "not checked"
          },
          "readiness": {
            "unknown": "idk if its ready"
          },
          "methods": {
            "enhanced_github": "enhanced GitHub",
            "enhanced_local_copy": "enhanced local copy",
            "native_two_flash": "native two flash",
            "unprotected_native": "not protected, native",
            "unknown": "didnt say"
          },
          "stage": "stage {{stage}}",
          "notObserved": "havent seen it"
        },
        "relay": {
          "health": {
            "firmwareUpdateRequired": "da firmware on this gadget is too old for this RUBISE, so nothing it sends gets here",
            "applicationError": "native API works both ways, but i cant reach da built in RF route"
          },
          "actions": {
            "openBuilder": "see relay firmware builder",
            "regenerateV3": "make new firmware"
          },
          "labels": {
            "connection": "connection i use",
            "connectionEvidence": "how i know its connected",
            "actionPermission": "HA action permission",
            "actionRegistered": "RF action is registered",
            "expectedFirmware": "firmware i want to see",
            "observedFirmware": "firmware i see",
            "lastIngress": "last RF i accepted",
            "ingressCounts": "RF got / accepted / rejected",
            "lastIngressResult": "how da last RF went"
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
        "actionButtons": "w buttons",
        "activeBuzzer": "active buzzer",
        "activeBuzzerSounder": "active buzzer / beeper",
        "advanced": "big brain",
        "advancedPathBoardsNotListed": "big brain way for boards not in da list. type da exact ESPHome board id",
        "alarmPanelWiringGuide": "how to wire da alarm panel",
        "alarmPanelWiringPreview": "alarm panel wiring preview",
        "allListedLevelsEmittedExactly": "i write da level exactly like u pick it. NONE turns firmware logs off. DEBUG, VERBOSE n VERY_VERBOSE also turn on serial UART logs at 115200 baud",
        "allowedControlledBenchSetupBut": "ok for testing on ur desk, but pls dont! anyone nearby can join da fallback AP while its on",
        "allowedControlledBenchSetupBut2": "ok for testing on ur desk, but pls dont otherwise!",
        "alwaysRequirePinLocally": "always ask for da PIN on da panel",
        "anyInputCapableGpioChoose": "any input GPIO u like. wire this ESP32 pin to da fingerprint module TX pad",
        "anyOutputCapableGpioChoose": "any output GPIO u like. wire this ESP32 pin to da fingerprint module RX pad",
        "apiEncryptionKeyCopied": "API encryption key copied",
        "apiEncryptionKeyGeneratedSave": "made an API encryption key. save da module to keep it for this YAML",
        "apiEncryptionKeyValue": "API encryption key",
        "apiSecretName": "API secret name",
        "arduinoDefaultAlarmPanelCredential": "Arduino is da usual for alarm panel, credential reader n state checker, but u can switch to test another framework",
        "armingRepeatInterval": "arming beep every",
        "assignManagedSensor": "give it a managed sensor",
        "backendStillValidatesEveryCommand": "da backend still checks every command. this only changes when da panel itself asks",
        "backlightGpio": "backlight GPIO",
        "base64Hint": "ESPHome wants base64 made from 32 random bytes",
        "beepDuringArmingCountdown": "beep while arming counts down",
        "beepDuringTrigger": "beep when triggered",
        "beepSensorEvents": "beep when sensors move",
        "beepStateChanges": "beep when da state changes",
        "bindEachLed": "give each LED one of ur RUBISE sensors. no more old names like {{first}}, {{second}} n so on",
        "blueLed": "blue LED",
        "boardIdHint": "pick da ESPHome board id apart from da framework. relay starts w ESP-IDF. alarm panel, credential reader n state checker start w Arduino",
        "boardPreset": "board preset",
        "boardSpiDefaults": "use da boards SPI pins",
        "builderGeneratesEsphomeMatrixKeypad": "da builder makes ESPHome matrix_keypad n key_collector. if pressing 2 gives 4, or A gives *, ur rows n columns r swapped",
        "buzzerBeepDuration": "how long a beep is",
        "buzzerSignalGpio": "buzzer signal GPIO",
        "buzzerVoltage": "buzzer voltage",
        "chooseHomeAlarmManagedSensor": "pick da RUBISE sensor that lights this LED",
        "clearGpios": "clear GPIOs",
        "clockFormat": "clock style",
        "colorTag": "color tag",
        "columnsFirst": "columns first",
        "columnsFirst2": "columns first",
        "commandFeedbackWakeDuration": "awake after a command for",
        "commonAnodeShownFourthLed": "common anode is just da fourth LED pin here. i dont draw power/common wires on purpose",
        "commonCathodeShownFourthLed": "common cathode is just da fourth LED pin here. i dont draw ground/common wires on purpose",
        "compactDashboardLayoutEnabledLarger": "using da compact dashboard bc u have lots of sensors",
        "connectPn532Sck": "goes to PN532 SCK",
        "connectorOrder": "connector order",
        "connectorOrderCurrently": "connector order rn: {{order}}",
        "connectorOrderPreviewNote": "connector order: {{order}} · da preview uses da GPIOs u picked in da builder",
        "connectorShort": "connector: {{order}}",
        "controlsSmallClockShownGenerated": "da smol clock on alarm panel displays",
        "copied": "copied yay!",
        "copy": "copy it",
        "copyFailedSelectTextCopy": "couldnt copy. mark da text n copy it by hand pls",
        "credentialOutput": "credential output",
        "credentials": "lil keys",
        "currentlyDisabled": "off rn",
        "customBoardHasNoKnown": "idk da SPI pins for this custom board. pick all three bus pins pls",
        "customSpiStored": "ur own SPI pins r saved in this panel",
        "dedicatedPn532ChipSelectPin": "own PN532 chip select pin",
        "defaultBackendBehaviorRequiresPin": "usually da backend wants a PIN to disarm, unless RUBISE is set up another way",
        "defaultOneBeepPerSecond": "usually one beep per second while its pending/arming",
        "defaultPathLowCurrentActive": "da usual way for low current active buzzers u can switch right from a 3.3V GPIO",
        "definitionValidationFoundIssues": "found some oopsies in da check",
        "definitionValidationPassed": "passed da check yay",
        "deviceSlug": "gadget slug",
        "disabled": "napping",
        "disabledBecauseSetupApOpen": "off bc da setup AP is open",
        "discreteLedCount": "how many single LEDs",
        "display": "display",
        "displayBacklight": "display backlight",
        "displayDisabled": "display is off",
        "displayI2cAddress": "display I2C address",
        "displayPreset": "display preset",
        "displayReset": "display reset",
        "displayUpdateInterval": "display updates every",
        "displayedHomeAssistantUsedFallback": "shows in Home Assistant n names da fallback setup access point",
        "displayedHomeAssistantUsedSetup": "shows in Home Assistant n names da setup AP",
        "eachLedSlotBindsOne": "each LED goes w one managed sensor. more than one can be lit at da same time",
        "editMs": "edit in ms",
        "editSeconds": "edit in secs",
        "effectiveMatrixMapping": "how da matrix really maps",
        "enableActiveBuzzerSounder": "turn on active buzzer / beeper",
        "enableAs608GrowFingerprintReader": "turn on AS608 / Grow fingerprint reader",
        "enableMatrixKeypad": "turn on matrix keypad",
        "enablePhysicalActionButtons": "turn on real action buttons",
        "enablePn532NfcReaderSpi": "turn on PN532 NFC reader (SPI)",
        "enabledDefaultPanelSoundsAlive": "on by default so da panel really beeps when da alarm is triggered",
        "enabledLedChannels": "LED channels that r on",
        "enablesDetailedFingerprintComponentMessages": "shows detailed fingerprint msgs when da logger level is DEBUG or more chatty. da logger level u picked still decides, n GPIO1/GPIO3 stay reserved if da reader uses them",
        "encryptedApiKeyEsphome2026": "encrypted w da API key (ESPHome 2026.9 or newer)",
        "esp32ControllerOutputPn532Mosi": "ESP32 output to PN532 MOSI",
        "espIdfDefaultRelayBuilds": "ESP-IDF is da usual for relay",
        "espIdfDefaultsCanVery": "ESP-IDF can be super short w wobbly OLED wires. use 10ms or 13ms if da display NACKs or fails sometimes",
        "esphomeApiEncryptionExpectsBase64": "ESPHome API encryption wants base64 made from exactly 32 random bytes",
        "esphomeDefault50khz": "ESPHome default (50kHz)",
        "esphomeDeviceBuilderOlderThan": "only if ur ESPHome Device Builder is older than 2026.9 n doesnt know OTA encryption. da password checks updates but da firmware is sent unencrypted, n ESPHome 2026.9+ warns it wastes flash n RAM. if da device already runs encrypted firmware, install once from a 2026.9+ builder in this mode (or USB flash) b4 an older builder can update it",
        "esphomeFrameworkDefault": "ESPHome/framework default",
        "esphomeManagerCompatibility": "works w ESPHome Manager",
        "esphomeNodeNameHaService": "ESPHome node name. da HA service prefix turns dashes into underscores",
        "esphomeNodeNameKeepLowercase": "ESPHome node name. all lowercase w dashes pls",
        "esphomeNodeNameLowercaseLetters": "ESPHome node name. only lowercase letters, numbers n dashes pls",
        "esphomeReportsDisplayCommunicationFailed": "if ESPHome says display communication failed, start w default or 50kHz, check da address in da I2C scan log, then check SDA/SCL wires n pullups",
        "esphomeSecretsYamlReferences": "use ESPHome secrets.yaml references",
        "expandPreview": "make da preview bigger",
        "expandTimingLedBehaviorControls": "open for timing n LED stuff. i hide it so da normal wiring looks tidy",
        "expandedViewDisplayBusPer": "big view of da display bus n da LED for each sensor",
        "expandedViewEsp32RelayBoard": "big view of da ESP32 relay board n RF receiver wires",
        "expandedViewKeypadDisplayLeds": "big view of keypad, display, LEDs, buzzer n extra modules",
        "fingerprintReader": "fingerprint reader",
        "fingerprintSensing": "finger sensing",
        "fingerprintStartupDiagnostics": "fingerprint startup diagnostics",
        "fingerprintUartBaudRate": "fingerprint UART baud rate",
        "fingerprintWorkflow": "opened fingerprint {{action}}. look at da firmware b4 flashing",
        "fingerprintWorkflowStage": "opened fingerprint {{action}} for stage {{stage}}. look at, download n flash da firmware stage i marked",
        "firmwareUpdatesApiEncryptionKey": "firmware updates use da API encryption key, so da upload is encrypted n u dont need an OTA password. needs ESPHome Device Builder 2026.9 or newer. if da device still runs firmware from ESPHome older than 2026.9, da builder wont send it an encrypted update: install once in old mode from a 2026.9+ builder, then switch back",
        "firstKeypadWiresInterpretedColumns": "da first keypad wires r columns, da rest r rows",
        "firstKeypadWiresInterpretedRows": "da first keypad wires r rows, da rest r columns",
        "followRubiseBackendPolicy": "do what da RUBISE backend says",
        "framework": "framework",
        "friendlyDeviceName": "cute gadget name",
        "future": "later",
        "generatedPanelServicesMatchAlarm": "da services match da alarm_panel role: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update, n outgoing arm/disarm/keypad_intent calls. alarm panels use Home Assistant ESPHome API services, not MQTT",
        "generatedServicesMatchCredentialReader": "da services match da credential_reader role: credential_scan coming in, plus reader feedback, adding, identifying n status. this gadget never has arm/disarm buttons n never decides about credentials itself",
        "generationBlockedValidation": "check stopped it",
        "genericSensorType": "generic",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 is best for normal ESP32 relays. pins above GPIO39 r shown for planning, but da check blocks them for ESP32",
        "gpioAssignments": "which GPIO does what",
        "gpioNumber": "GPIO number",
        "greenLed": "green LED",
        "ground3v3OtherCommonReturn": "i leave out ground, 3V3 n other common returns so da wires r easy to read",
        "groundReturnShownPinoutRouted": "ground/return is only shown as a pin. da preview just draws da signal",
        "howLongDisplayStaysAwake": "how long da display stays awake after a state change or reconnect",
        "howLongEachSensorLed": "how long each LED stays lit after its sensor moves",
        "howLongPairingSuccessDuplicate": "how long pairing yay/duplicate/failed msgs stay",
        "howLongSensorActivityStays": "how long sensor stuff stays on da display",
        "howLongStartupScreenStays": "how long da startup screen stays after boot",
        "howLongStartupStatusLed": "how long da startup status n LED self test run after boot",
        "howManyPerSensorLeds": "how many sensor LEDs this dashboard has",
        "i2cAddress": "I2C address",
        "i2cBusSpeed": "I2C bus speed",
        "i2cDisplayHeader": "I2C display header",
        "i2cTimeout": "I2C timeout",
        "inputFeedbackWakeDuration": "awake after a key press for",
        "integratedHomeAlarmRfBridge": "built in RUBISE RF Bridge",
        "keep0DoNotWant": "keep it at 0 if heartbeats shouldnt wake da display",
        "keypad": "keypad",
        "keypadConnectorStatus": "keypad connector order is now {{order}}. rows: {{rows}}. columns: {{columns}}",
        "keypadDisabled": "keypad is off",
        "keypadRecommendedDefaults": "what i like: A = arm home, B = arm away, C = clear, D = disarm. # can confirm disarm n * can clear da PIN u typed",
        "keypadSize": "keypad size",
        "keypadTransposedHint": "if da keys come out swapped, switch da connector order above instead of fixing every pin by hand",
        "keypadWithSize": "keypad {{size}}",
        "label": "label",
        "ledCommandDuration": "LED on for commands",
        "ledCommandFeedback": "LED when a command answers",
        "ledDuringPairing": "LED while pairing",
        "ledHeartbeatDuration": "LED heartbeat time",
        "ledHoldDuration": "LED stays on for",
        "ledPairingResult": "LED for pairing result",
        "ledSelfTestDuration": "LED self test time",
        "ledSensorEventDuration": "LED on for sensor stuff",
        "ledSensorEvents": "LED when sensors move",
        "ledSlotCount": "how many LEDs",
        "ledStartupSelfTest": "LED self test at startup",
        "ledStateHeartbeat": "LED on heartbeat",
        "ledStateUpdates": "LED on state updates",
        "ledTriggeredAlarm": "LED when alarm is triggered",
        "ledType": "LED type",
        "leds": "LEDs",
        "legacyOtaPasswordEsphomeDevice": "old OTA password (ESPHome Device Builder older than 2026.9)",
        "lengthEachOffBeepPulse": "how long each on/off beep is",
        "loggerLevel": "logger level",
        "lowCurrent33vActive": "low current 3.3V active buzzers can usually go right on an ESP32 GPIO, but check how much current they pull first pls",
        "lowerValuesMakeKeypadPresses": "lower makes keys show faster, but redraws more",
        "lowerValuesRedrawOledMore": "lower redraws da OLED more n shows changes faster",
        "managedSensor": "managed sensor",
        "managedSensorLabelsComeHome": "sensor names come from RUBISE. i leave out power n ground so da wires r easy to read",
        "managedSensorLedMap": "which LED is which sensor",
        "manualBoardId": "type da board id",
        "mapsOneGpioOutputOne": "one GPIO shows when one managed sensor moves",
        "matrixColumns": "columns: {{pins}}",
        "matrixRows": "rows: {{pins}}",
        "milliseconds": "millisecs",
        "moduleDuplicated": "made a twin of da module",
        "moduleSaved": "module saved yay",
        "mostGrowCompatibleReaders57600": "most Grow kinda readers use 57600. only change it if da readers docs say so",
        "mostSmallOleds0x3cTry": "most smol OLEDs use 0x3C. try 0x3D if da panel doesnt answer",
        "mustLeast8CharactersUsed": "at least 8 characters if u use it",
        "n100khzStandardMode": "100kHz - normal",
        "n10khzConservativeOledDefault": "10kHz - da careful OLED default",
        "n10khzTroubleshootingLongWires": "10kHz - for problems / long wires",
        "n10msRecommendedEspIdfOled": "10ms - i like this for ESP-IDF OLED problems",
        "n13msEspIdfMaximum": "13ms - ESP-IDF maximum",
        "n1Led": "1 LED",
        "n2Leds": "2 LEDs",
        "n33vActiveBuzzer": "3.3V active buzzer",
        "n33vActiveBuzzerDirect": "3.3V active buzzer · right on da GPIO if da current is low",
        "n3Leds": "3 LEDs",
        "n3x3KeypadsCanCollectDigits": "3x3 keypads only have digits 1-9. add action buttons for arm/disarm",
        "n433MhzRfReceiver": "433 MHz RF receiver",
        "n50khzConservative": "50kHz - careful",
        "n50khzModerate": "50kHz - medium",
        "n50msArduinoStyleForgivingTimeout": "50ms - nice n patient like Arduino",
        "n5vActiveBuzzer": "5V active buzzer",
        "n5vActiveBuzzerDriverTransistor": "5V active buzzer · needs a driver/transistor",
        "n5vActiveBuzzersShouldDriven": "5V active buzzers need a transistor or driver! dont put them right on da ESP32 pin",
        "noBoardSelected": "no board picked",
        "noManagedSensorsAvailableYet": "no managed sensors yet. add some in lil sensors/gadgets, then come back n give them LEDs",
        "noOutgoingServices": "nothing goes out",
        "noTagGeneric": "no tag / generic",
        "none": "none",
        "normalizedEsphome": "cleaned up in ESPHome",
        "notUsed": "not used",
        "offDefaultBecauseStateChanges": "off by default bc u usually see da state change on da screen",
        "offDefaultKeepNormalActivity": "off by default so normal stuff stays quiet",
        "oledDisplay": "OLED display",
        "oneTwoThreeChannelsDepending": "use one, two or three channels, depends how many LED colors u really wired",
        "openSectionTuneDisplayWording": "change da words for startup, sensors, alarm n pairing here",
        "openSectionTuneTextPrinted": "change da words on da panel screen here. each group is for a different moment",
        "openSetupApWithoutPassword": "open setup AP w no password",
        "optionalBacklightControlTftPresets": "extra backlight control for TFT presets",
        "optionalConnectReaderPinExplicitly": "if u want. only connect it to a pin that says WAKEUP, TOUCH or finger-detect, if not leave it empty",
        "optionalModules": "extra modules",
        "optionalOledsRequiredSomeTft": "if u want for OLEDs, but some TFT presets need it",
        "optionalResetLineDisplaysExpose": "extra reset line for displays that have one",
        "optionalTftBacklightControl": "extra TFT backlight control",
        "otaPasswordValue": "OTA password",
        "otaSecretName": "OTA secret name",
        "otaUpdateSecurity": "OTA update security",
        "outputStaysConfiguredHoldTime": "this output stays on for da hold time when its sensor moves",
        "pairingResultWakeDuration": "awake after pairing for",
        "pathDesignedActiveBuzzersBuilt": "for active buzzers that make their own sound. da ESP32 just turns it on n off to go beep beep",
        "pinMaxLength": "longest PIN",
        "pinPolicyArming": "PIN rules for arming",
        "pinPolicyDisarming": "PIN rules for disarming",
        "pinoutPreview13Discrete": "pin preview for 1-3 single LEDs",
        "pinsColumnsThenRows": "pins 1-{{count}} r columns, then pins {{start}}-{{end}} r rows",
        "pinsRowsThenColumns": "pins 1-{{count}} r rows, then pins {{start}}-{{end}} r columns",
        "pn532Cs": "PN532 CS",
        "pn532GndGround": "PN532 GND -> ground",
        "pn532OutputEsp32ControllerInput": "PN532 output to ESP32 input",
        "pn532SpiClock": "PN532 SPI clock",
        "pn532SpiWiring": "PN532 SPI wires",
        "pn532Vcc3v3VerifyBoard": "PN532 VCC -> 3V3 (check ur board)",
        "presetsLimitedVerifiedEsphomeDriver": "only presets w an ESPHome driver/bus combo i checked, not big marketing names",
        "previewShowsCurrentDisplayBus": "shows da display bus wires n which LED goes w which RUBISE sensor",
        "previewShowsPhysicalReceiverWiring": "only shows da real receiver wires",
        "quickVisualCheckBeforeSaving": "a quick look b4 saving or flashing. shows da pins, connector order n extra modules",
        "rc522GndGround": "RC522 GND -> ground",
        "rc522ResetNotConnected": "RC522 RESET -> not connected",
        "rc522Vcc3v3": "RC522 VCC -> only 3V3",
        "readsIso14443NfcTags": "reads ISO 14443-A NFC tags n sends every UID to da RUBISE keys n secrets page",
        "recommendedAlternativeRc522Rc522Pn532": "i like this more than da RC522. one panel can only have RC522 or PN532, not both",
        "recommendedDefaultGpio4DataCommon": "best: GPIO4 for DATA on normal ESP32 relays. da preview follows what u picked",
        "recommendedGpios": "use GPIOs i like",
        "recommendedGpiosMirrorKnownGood": "these GPIOs r da same as da old controller that worked well. change them if ur wires r different",
        "recommendedGpiosPreselectedWorkingBaseline": "i picked GPIOs that should work. change any of them to match ur wires",
        "recommendedHomeAssistantAllowsAction": "i like this one. if Home Assistant allows smth w/o a PIN, press # once b4 it goes so nobody does it by accident",
        "redLed": "red LED",
        "relayConnectionCaption": "only shows da real receiver wires: DATA -> {{pin}}, plus 3V3 n GND",
        "relayManagerCompat": "relay bursts go out thru {{burst}}, da node says haii w {{ping}}, n da relay has {{outgoing}} so da manager can sync. role profile rn: coming in {{incoming}}",
        "relayV3SendsRawRf": "relay sends raw RF bursts thru da built in RF Bridge",
        "relayV3WorkflowOpenedRegenerate": "da gadgets file is open. make it again, look at it n flash da gadget urself",
        "relayWiringGuide": "how to wire da relay",
        "relayWiringPreview": "relay wiring preview",
        "requireConfirmationPinFreeActions": "ask first for stuff w/o a PIN",
        "resolvedSpiBus": "SPI bus i use: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}",
        "rfBurstReceived": "got an RF burst",
        "rfBurstTarget": "where RF bursts go",
        "rfReceiverGpio": "RF receiver GPIO",
        "routingLegend": "what da lines mean",
        "rowsFirst": "rows first",
        "rowsFirst2": "rows first",
        "rubisePanelSetting": "use da RUBISE panel setting",
        "saveBeforeGenerating": "save da module b4 making YAML, so da swapped keys go in it",
        "savedModuleUsedOptionalSecrets": "saved w this module n used in da extra secrets.yaml preview",
        "savedModuleWrittenDirectlyMain": "saved w this module n written right into da main YAML",
        "screenText": "words on da screen",
        "seconds": "secs",
        "secretsModeExplainer": "secrets.yaml mode keeps da main YAML clean n just points to names in ESPHomes secrets.yaml. plain mode writes da real keys/passwords right into da YAML!",
        "secretsModeKeepsMainYaml": "secrets mode keeps da main YAML clean n can make a matching secrets.yaml preview. plain mode writes secret stuff right into da device YAML!",
        "secretsYamlKeyFallbackProvisioning": "da secrets.yaml name for da fallback access point password. ESPHome/WPA passwords need at least 8 characters",
        "secretsYamlKeyUsedEsphome": "da secrets.yaml name ESPHome uses for API encryption",
        "secretsYamlKeyUsedLegacy": "da secrets.yaml name for da old ESPHome OTA password",
        "selectGpio": "pick a GPIO",
        "selectManagedSensor": "pick a managed sensor",
        "sendWithoutPin": "send w/o PIN",
        "sensorEventRepeatInterval": "sensor stuff repeats every",
        "sensorEventWakeDuration": "awake after sensor stuff for",
        "sensorLeds": "sensor LEDs",
        "sensorOfType": "{{type}} sensor",
        "sensorWakeDuration": "awake after a sensor for",
        "sentUpstreamHomeAlarm": "goes up to RUBISE",
        "setHardwareSwitchesJumpersSpi": "set da switches/jumpers to SPI b4 power",
        "setPn532BoardSwitchesJumpers": "set da PN532 switches or jumpers to SPI mode b4 giving it power. follow da voltage printed on ur module",
        "setupApPasswordValue": "setup AP password",
        "setupApSecretName": "setup AP secret name",
        "setupApSecurity": "setup AP security",
        "shownHomeAssistantUsedSetup": "shows in Home Assistant n names da setup AP",
        "showsTimeAlarmStateMost": "shows da time, alarm state n da last managed sensor that moved",
        "signalFlow": "where da signal goes",
        "singleColumnLayoutShownSmaller": "using one column bc u dont have many sensors",
        "singleLedsShownStandardTwo": "single LEDs r da normal two pin ones. power/common r only shown as pins, no wires drawn",
        "spiDisplayHeader": "SPI display header",
        "startupMessageDuration": "startup msg time",
        "startupScreenDuration": "startup screen time",
        "stateChangeRepeatInterval": "state change repeats every",
        "stateCheckerCaption": "da state checker gives each LED a RUBISE sensor, so da dashboard shows ur real sensor IDs n not made up names",
        "stateCheckerReusesVerifiedDisplay": "da state checker uses da same checked displays as da alarm panel, but only makes da display/output part here",
        "stateCheckerUsesManagedSensor": "da state checker uses managed sensor IDs from RUBISE. pick sensors here instead of writing sensor_1, sensor_2 n so on",
        "stateCheckerWiringGuide": "how to wire da state checker",
        "stateCheckerWiringPreview": "state checker wiring preview",
        "stateHeartbeatWakeDuration": "awake after a heartbeat for",
        "stateUpdateWakeDuration": "awake after an update for",
        "stateWakeDuration": "awake after a state for",
        "switchBetweenSecondsMillisecondsEditing": "switch between secs n millisecs for display n LED times",
        "taggedBlue": "tagged blue",
        "taggedGreen": "tagged green",
        "taggedRed": "tagged red",
        "theseLabelsFeedStraightGenerated": "these words go right into da display code, so u dont have to edit YAML after",
        "theseLabelsFeedStraightGenerated2": "these words go right into da state checker display code, so u dont have to edit YAML after",
        "timingEditorUnits": "time units",
        "timingValuesStoredMillisecondsCan": "i save times in millisecs. u can type secs or raw millisecs here",
        "timingsOptionalDisplayWordingState": "times n words for da state checker dashboard",
        "transistorDriverStage5vActive": "5V active buzzers need a transistor or driver. da GPIO works da same, but da hardware must be buffered",
        "triggerRepeatInterval": "trigger repeats every",
        "triggeredWakeDuration": "awake when triggered for",
        "uartLinesCrossEsp32Tx": "UART wires cross over: ESP32 TX → reader RX, n reader TX → ESP32 RX. use a common ground n da voltage ur exact reader needs",
        "unassigned": "no home yet",
        "upThreeSeparateSingleColor": "up to three single color LEDs. tag them red, green n blue n they act like one RGB light",
        "usedGenerateOptionalSecretsYaml": "for da extra secrets.yaml preview. at least 8 characters if u type one",
        "usedGenerateOptionalSecretsYaml2": "for da extra secrets.yaml preview",
        "usedOledDisplayBus": "for da OLED/display bus",
        "useful3x3KeypadsPanelsDedicated": "good for 3x3 keypads or panels w their own home/away/disarm buttons",
        "usesEsphomeFingerprintGrowOver": "uses ESPHome fingerprint_grow over UART. adding n checking fingers happens in keys n secrets",
        "vcc3v3GndGroundIrq": "VCC: 3V3 only · GND: ground · IRQ: not connected",
        "visualGuideDisplayBusSensor": "a lil picture of da display bus n da sensor LEDs u set up",
        "visualGuideEsp32RelayBoard": "a lil picture of da ESP32 relay board n da RF receiver wires",
        "wakeDisplayShowState": "wake da display / show state",
        "wiringBoardPins": "pins on ur board",
        "wiringBoardPinsHelp": "count da pins on both edges of ur board n pick da same number here",
        "wiringBuiltInScreen": "built into da board, nothing to connect",
        "wiringChoiceCaution": "{{net}}, da ESP32 uses it too",
        "wiringChoiceSwap": "{{net}}, swap wif {{pin}}",
        "wiringChoosePin": "pick a pin",
        "wiringClear": "clear da ticks",
        "wiringFit": "fit to window",
        "wiringFixAll": "fix all",
        "wiringFixMove": "move to {{pins}}",
        "wiringFixScreen": "use these pins",
        "wiringFixUse": "use {{pins}}",
        "wiringGenericBoard": "RUBISE doesnt know where da pins are on dis board, so it only lists da used ones. go by da names printed on it pls",
        "wiringIntro": "point at a wire, a pin or a part to follow it. tick each one when its done yay",
        "wiringIssueBoot": "da ESP32 also checks these pins when it wakes up: {{pins}}. if da board wont start wif everything connected, move one of them to another pin",
        "wiringIssueBuiltIn": "da screen on dis board is wired to fixed pins, so da settings must match: {{pins}}",
        "wiringIssueConflict": "{{pin}} is used more than once: {{parts}}",
        "wiringIssueConsole": "da USB connection uses these pins too: {{pins}}. uploading by USB can fail while something is connected to them",
        "wiringIssueFlash": "{{pin}} belongs to da ESP32's own memory n cant be used",
        "wiringIssueInputOnly": "{{pin}} can only read signals, so it cant drive {{parts}}",
        "wiringIssueMissing": "{{pin}} has no pin yet",
        "wiringIssueNoPull": "{{pin}} has no pull resistor inside da ESP32, so {{parts}} would need one added by hand",
        "wiringIssueNotOnBoard": "{{pin}} isnt one of da pins on dis board",
        "wiringIssueOctal": "boards wif extra memory (their module name ends in R8 or R16) use these pins for it: {{pins}}. check urs before u connect anything there",
        "wiringMove": "{{pin}} is on {{net}}. pick a glowy pin to move it. green pins r free. orange ones r taken by another wire, which then swaps places, or have a second job on da ESP32",
        "wiringMoveMissing": "{{pin}} has no pin yet. pick one of da glowy pins",
        "wiringMoveNone": "no other pin on dis board fits {{pin}}",
        "wiringMoveTo": "move to",
        "wiringNeedBaseResistor": "1 kΩ resistor, for da transistor",
        "wiringNeedBreadboard": "breadboard, or a circuit board to solder on",
        "wiringNeedButton": "push button",
        "wiringNeedBuzzer3": "active buzzer, 3.3 V",
        "wiringNeedBuzzer5": "active buzzer, 5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "220–330 Ω resistor, for da LEDs",
        "wiringNeedPullResistor": "10 kΩ resistor, for pins wifout one inside",
        "wiringNeedRgbAnode": "RGB LED, common anode",
        "wiringNeedRgbCathode": "RGB LED, common cathode",
        "wiringNeedTransistor": "NPN transistor, like a BC547 or 2N2222",
        "wiringNeedUsb": "USB cable dat carries data too, not only power",
        "wiringNeedWires": "jumper wires, or a few more",
        "wiringNeeds": "what u need",
        "wiringNoFreePin": "no free pin left for dis. turn off a part, or use a board wif more pins",
        "wiringNotConnected": "not connected",
        "wiringPinCount": "{{count}} pins",
        "wiringPlaceLeft": "left edge of da board, pin {{hole}} from da antenna end",
        "wiringPlaceLeftInner": "left side, inner row, pin {{hole}} from da antenna end",
        "wiringPlaceRight": "right edge of da board, pin {{hole}} from da antenna end",
        "wiringPlaceRightInner": "right side, inner row, pin {{hole}} from da antenna end",
        "wiringPreview": "wiring preview",
        "wiringPrint": "print",
        "wiringPrintCheck": "check before u connect anything",
        "wiringPrintPart": "part",
        "wiringPrintPin": "pin on da part",
        "wiringPrintPlace": "where to find it",
        "wiringPrintProblems": "fix these problems before u connect anything",
        "wiringPrintTarget": "connects to",
        "wiringPrintWires": "connections",
        "wiringProgress": "{{done}} of {{total}} connected",
        "wiringRail": "{{net}} rail",
        "wiringRailHint": "a rail is one long line of a breadboard, or a smol connector block. one wire from da board feeds it, n every part dat needs {{net}} connects to it",
        "wiringRails": "power rails",
        "wiringResistor": "a 220–330 Ω resistor in series wif each color",
        "wiringSave": "save picture",
        "wiringStepBack": "back",
        "wiringStepCount": "wire {{step}} of {{total}}",
        "wiringStepDone": "done, next",
        "wiringStepPower": "keep da board unplugged while u connect da wires pls",
        "wiringStepSkip": "skip",
        "wiringSteps": "wire it step by step",
        "wiringStepsFinished": "everything is connected yay",
        "wiringStepsFinishedHelp": "before u plug da board in, check once more dat no 3V3 or 5V wire touches GND",
        "wiringStepsLeave": "show everything",
        "wiringTick": "{{part}}: {{pin}} to {{target}}",
        "wiringTransistor": "use an NPN transistor like a BC547 or 2N2222. da order of its lil legs (C, B, E) is different between types, so check urs",
        "wiringUartCross": "TX n RX cross over between module n board",
        "wiringVoltageChoice": "check ur module: some need 3.3 V, others 5 V",
        "wiringWhichBoard": "ur board",
        "wiringWhichBoardHelp": "boards wif dis id come in more than one shape. pick da one dat looks like urs",
        "wiringZoomIn": "zoom in",
        "wiringZoomOut": "zoom out",
        "writePlainValuesYaml": "write da real values into da YAML",
        "writtenDirectlyMainYaml": "goes right into da main YAML",
        "writtenDirectlyMainYamlMust": "goes right into da main YAML. at least 8 characters pls",
        "yamlCopied": "YAML copied yay",
        "yamlGenerated": "YAML is ready yay",
        "messages": {
          "state_checker_startup": {
            "title": "startup n doing nothing",
            "description": "what it says while booting, waiting for da time or not connected to Home Assistant",
            "fields": {
              "startup_title": {
                "label": "startup title",
                "help": "da top title while its booting"
              },
              "startup_line1": {
                "label": "startup line 1",
                "help": "da main line while da checker is waking up"
              },
              "startup_line2": {
                "label": "startup line 2",
                "help": "da second line under da title"
              },
              "no_time": {
                "label": "when theres no time",
                "help": "shows when da checker doesnt know da time yet"
              },
              "ha_off": {
                "label": "when HA is offline",
                "help": "shows when Wi-Fi works but da HA API is offline"
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "sensor n alarm msgs",
            "description": "what it says for sensors, sensors w no name n da arming countdown",
            "fields": {
              "sensor_title": {
                "label": "sensor event title",
                "help": "shows while a sensor light/event is on da screen"
              },
              "sensor_fallback": {
                "label": "sensor w no name",
                "help": "used when Home Assistant doesnt give a sensor name"
              },
              "alarm_fallback": {
                "label": "alarm backup word",
                "help": "used if a triggered alarm has no sensor name"
              },
              "pending_title": {
                "label": "arming title",
                "help": "shows while its counting down to armed"
              },
              "entry_title": {
                "label": "entry delay title",
                "help": "shows while da entry delay counts down n u can still disarm"
              },
              "pending_default_mode": {
                "label": "arming backup mode",
                "help": "used when da armed mode has no text"
              }
            }
          },
          "state_checker_pairing": {
            "title": "pairing msgs",
            "description": "what it says while pairing n when it works, is a twin or fails",
            "fields": {
              "pairing_title": {
                "label": "pairing title",
                "help": "da title while pairing"
              },
              "pairing_result_title": {
                "label": "pairing result title",
                "help": "da title when pairing is done"
              },
              "pairing_success": {
                "label": "pairing worked text",
                "help": "da main text when pairing worked yay"
              },
              "pairing_duplicate": {
                "label": "pairing twin text",
                "help": "da main text when we already know da sensor"
              },
              "pairing_fail": {
                "label": "pairing failed text",
                "help": "da main text when pairing didnt work"
              }
            }
          },
          "startup_idle": {
            "title": "startup n doing nothing",
            "description": "what it says while booting, waiting for da time or just sitting there not fully connected",
            "fields": {
              "startup_title": {
                "label": "startup title",
                "help": "da top title on da startup screen"
              },
              "startup_line1": {
                "label": "startup line 1",
                "help": "da main first line while da panel is waking up"
              },
              "startup_line2": {
                "label": "startup line 2",
                "help": "da second line under da startup msg"
              },
              "no_time": {
                "label": "when theres no time",
                "help": "shows when da panel doesnt know da time yet"
              },
              "ha_off": {
                "label": "when HA is offline",
                "help": "shows when da panel has power but Home Assistant isnt connected"
              }
            }
          },
          "arming_pin": {
            "title": "arming n PIN questions",
            "description": "what it says for da countdown, typing da PIN n da keypad",
            "fields": {
              "pending_title": {
                "label": "arming title",
                "help": "da title while its counting down to an armed mode"
              },
              "entry_title": {
                "label": "entry delay title",
                "help": "shows while da entry delay counts down n u can still disarm"
              },
              "pending_default_mode": {
                "label": "arming backup mode",
                "help": "used when we dont know da exact armed mode"
              },
              "pin_ready_title": {
                "label": "PIN ready title",
                "help": "da title after u typed digits n da panel waits for an action"
              },
              "pin_ready_detail": {
                "label": "PIN ready details",
                "help": "da lil line under da PIN ready title"
              },
              "action_selected_title": {
                "label": "picked an action title",
                "help": "da lil title after u picked arm/disarm n da panel waits for u to prove its u"
              },
              "pin_confirm_detail": {
                "label": "confirm details",
                "help": "da lil line after u pick an action, usually it says to type ur PIN n press #"
              },
              "pinless_confirm_detail": {
                "label": "confirm w no pin details",
                "help": "da lil line when an action without a PIN waits for ur ok"
              },
              "cmd_pin_entry": {
                "label": "typing PIN label",
                "help": "shows on top while ur typing digits"
              },
              "cmd_pin_ready": {
                "label": "PIN is ready label",
                "help": "shows on top when da keypad says da PIN is ready"
              }
            }
          },
          "sensor_alarm": {
            "title": "sensor n alarm msgs",
            "description": "what it says when a sensor moves, for da alarm backup word or a command msg",
            "fields": {
              "sensor_title": {
                "label": "sensor event title",
                "help": "da title over da sensor/event on screen rn"
              },
              "sensor_fallback": {
                "label": "sensor w no name",
                "help": "used when Home Assistant has no sensor name"
              },
              "alarm_fallback": {
                "label": "alarm backup word",
                "help": "used when da panel needs a normal name for an alarm"
              },
              "command_title": {
                "label": "command title",
                "help": "da title over short command/action msgs"
              }
            }
          },
          "pairing": {
            "title": "pairing msgs",
            "description": "what it says in pairing mode n when it works, is a twin or fails",
            "fields": {
              "pairing_title": {
                "label": "pairing title",
                "help": "da title while pairing"
              },
              "pairing_result_title": {
                "label": "pairing result title",
                "help": "da title when it shows how pairing went"
              },
              "pairing_success": {
                "label": "pairing worked text",
                "help": "da main text when pairing worked yay"
              },
              "pairing_duplicate": {
                "label": "pairing twin text",
                "help": "da main text when we already know da sensor"
              },
              "pairing_fail": {
                "label": "pairing failed text",
                "help": "da main text when pairing didnt work"
              }
            }
          },
          "commands": {
            "title": "command n action words",
            "description": "short words for when da panel wakes up, connects, loses Wi-Fi, does smth or reads RFID/fingerprints",
            "fields": {
              "cmd_panel_ready": {
                "label": "panel is ready",
                "help": "shows when da panel is awake n ready"
              },
              "cmd_waiting_for_ha": {
                "label": "waiting for HA",
                "help": "shows while a command waits for Home Assistant or da API isnt connected"
              },
              "cmd_ha_connected": {
                "label": "HA is here",
                "help": "shows when da HA API is back yay"
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi is gone",
                "help": "shows when da panel loses Wi-Fi"
              },
              "cmd_cleared": {
                "label": "cleared what u typed",
                "help": "shows after u clear da PIN u typed"
              },
              "cmd_disarm_first": {
                "label": "disarm first warning",
                "help": "shows when u try to arm while da alarm is triggered"
              },
              "cmd_arm_home": {
                "label": "arm home :3",
                "help": "da text when da panel asks for arm home"
              },
              "cmd_arm_away": {
                "label": "arm away, byee",
                "help": "da text when da panel asks for arm away"
              },
              "cmd_arm_night": {
                "label": "arm night, zzz",
                "help": "da text when da panel asks for arm night"
              },
              "cmd_arm_vacation": {
                "label": "arm vacation, yay",
                "help": "da text when da panel asks for arm vacation"
              },
              "cmd_arm_custom_bypass": {
                "label": "custom bypass",
                "help": "da text when da panel asks for custom bypass"
              },
              "cmd_disarm": {
                "label": "disarm pls",
                "help": "da text when da panel asks to disarm"
              },
              "cmd_pairing": {
                "label": "pairing action",
                "help": "da text when da panel starts pairing"
              },
              "cmd_no_action": {
                "label": "no action",
                "help": "shows when a key/button does nothing on purpose"
              },
              "cmd_rfid_tag": {
                "label": "RFID tag",
                "help": "shows when u scan an RFID/NFC tag"
              },
              "cmd_finger": {
                "label": "finger scan",
                "help": "shows while da reader waits for ur finger"
              },
              "cmd_finger_ok": {
                "label": "finger matched",
                "help": "shows when da reader knows ur fingerprint"
              },
              "cmd_finger_fail": {
                "label": "finger didnt match",
                "help": "shows when da reader doesnt know da fingerprint"
              }
            }
          }
        },
        "types": {
          "relay": "ESP32 RF receiver that sends buffered 433 MHz bursts to Home Assistant",
          "state_checker": "ESP32 alarm dashboard w an LED for each sensor n a lil display",
          "alarm_panel": "ESP32 alarm panel w keypad/display, n buttons, RC522 n fingerprint reader if u want",
          "credential_reader": "ESP32 just for NFC/fingerprints, can show a lil status too"
        }
      }
    },
    "validation": {
      "required": "i need this pls",
      "invalid": "hmm thats not right"
    },
    "dialogs": {
      "confirmDelete": "yeet it for real??",
      "confirm": "yis do it!"
    },
    "notifications": {
      "title": "lil notifs",
      "general": {
        "label": "general stuff",
        "shortcuts": {
          "title": "shortcuts",
          "devices": {
            "title": "cute gadgets",
            "description": "see notif gadgets n if they can be loud no matter what",
            "action": "see gadgets"
          },
          "groups": {
            "title": "groups",
            "description": "make n look after notif groups",
            "action": "see groups"
          },
          "rules": {
            "title": "rules",
            "description": "pick who hears about every alarm event",
            "action": "see rules"
          },
          "escalation": {
            "title": "escalation",
            "description": "tell more ppl if an alarm or SOS incident isnt sorted out",
            "action": "see escalation"
          },
          "reminder": {
            "title": "reminder",
            "description": "set up da notifs that say its still triggered",
            "action": "see da reminder"
          },
          "messageEditor": {
            "title": "msg editor",
            "description": "write da notifs urself, per language n event",
            "action": "see msg editor"
          },
          "actionable": {
            "title": "notifs w buttons",
            "description": "let trusted phones do safe alarm n SOS stuff right from da notif",
            "action": "see notifs w buttons"
          }
        }
      },
      "devices": {
        "label": "cute gadgets",
        "setupMoved": {
          "title": "notif gadget setup moved!",
          "description": "finding gadgets, how they get notifs, testing, fixing, companion security n removing r all in cute gadgets now",
          "total": "{{count}} active targets",
          "enabled": "{{count}} awake",
          "removed": "{{count}} removed",
          "help": "groups, event rules, escalation, msg editor templates n notif history r still in lil notifs",
          "open": "see notif gadgets",
          "total_one": "{{count}} active target"
        },
        "defaultMode": "usual notif mode",
        "defaultModeHelp": "used for every notif type without its own mode on this gadget, alarm triggered n still triggered reminders too. if u never changed how serious ones act, they follow this n r never louder",
        "defaultModeClarification": "if u pick a mode for a notif type, that one always wins. if not, alarm, entry delay, arming n reminder notifs use this mode, no matter da severity from da armed mode or msg editor. SOS n sensor alert rules use da severity table below",
        "severity": {
          "info": "psst",
          "warning": "uh ohh",
          "critical": "critical!! >_<",
          "emergency": "EMERGENCY!!"
        },
        "severityBehavior": {
          "title": "what each severity does",
          "description": "pick if each severity is silent, buzzes or makes a sound",
          "osWarning": "ur phone might still use its own sound n focus rules unless volume override is on",
          "resetDefaults": "back to da usual"
        },
        "volumeOverride": {
          "title": "be loud no matter what",
          "description": "send critical notifs for da severities u pick when da mode is sound",
          "allow": "allow being loud no matter what",
          "severities": "severities that can be loud",
          "profile": "override profile",
          "profileCritical": "critical notif",
          "profileAndroidAlarmStream": "Android alarm stream",
          "profileIosCritical": "iOS critical alert",
          "warning": "only turn this on for severities that should really be loud even when da phone is quiet",
          "test": "send a critical test notif",
          "testSent": "test notif sent yay",
          "testFailed": "test notif failed T_T",
          "lastTest": "last test details",
          "effectiveMode": "mode it used",
          "overrideActive": "override is on",
          "service": "service",
          "payloadPreview": "payload preview",
          "platformUnknownChooseProfile": "idk what phone this is. pick Android alarm stream or iOS critical alert urself so da override works"
        },
        "receipts": {
          "title": "companion receipts",
          "description": "if it can, ask da Home Assistant Companion App to say da phone got it. that doesnt mean someone read it!",
          "automatic": "by itself",
          "request": "always ask",
          "disabled": "napping"
        },
        "alarmPresentation": {
          "title": "when da alarm triggers",
          "description": "how this gadget shows a triggered alarm or SOS. duress alerts always stay discreet",
          "defaultsPanel": "alarm panels start w a full screen alert n da alarm siren",
          "defaultsPersonal": "personal phones start w a normal notif",
          "style": "alert style",
          "styles": {
            "notification": "notif",
            "full_screen": "full screen, over da lock screen"
          },
          "sound": "noises",
          "sounds": {
            "default": "same as notif settings",
            "alarm": "alarm siren",
            "notification": "notif sound",
            "vibrate": "just buzz",
            "silent": "so quiet"
          },
          "persistent": "keep it til someone handles it",
          "repeatSound": "repeat da sound til someone opens it",
          "reset": "use da usual"
        },
        "lockScreenPrivacy": {
          "title": "lock screen privacy",
          "description": "pick what da RUBISE app can show b4 da phone is unlocked. da real notif inbox stays da same",
          "duress": "duress notifs always look discreet n generic, n never show actions or pictures",
          "companionNote": "on da Companion app this text replaces da whole alert, not just on da lock screen, n hidden alerts have no buttons or pictures. a Companion copy of a phone that moved to RUBISE follows da stricter RUBISE setting too",
          "full": "show everything",
          "hide_sensitive": "hide private stuff",
          "generic": "just say its an alarm alert",
          "hide_names": "hide bestie n sensor names"
        },
        "platform": {
          "title": "platform",
          "detected": "platform i found",
          "effective": "platform i use",
          "source": "where from",
          "confidence": {
            "label": "how sure i am",
            "high": "super sure",
            "medium": "medium",
            "low": "not so sure",
            "unknown": "idk owo"
          },
          "sources": {
            "mobile_app_device_info": "mobile app gadget info",
            "mobile_app_entities": "mobile app entities",
            "service_name": "notify service name",
            "device_id": "device ID",
            "manual": "picked by hand",
            "auto": "figure it out for me",
            "unknown": "idk owo"
          },
          "override": "pick da platform",
          "auto": "figure it out for me",
          "android": "Android",
          "ios": "iOS",
          "unknown": "idk / play it safe",
          "help": "auto uses what da Home Assistant mobile app says. if its wrong, pick Android or iOS urself",
          "detectedAndroidRecommendation": "use this override profile: Android alarm stream",
          "detectedIosRecommendation": "use this override profile: iOS critical alert",
          "unknownWarning": "idk what phone this is. pick Android alarm stream or iOS critical alert urself so da override works",
          "profileMismatchWarning": "da profile u picked doesnt match da platform i found. RUBISE will still do what u picked"
        },
        "actionInput": {
          "title": "alarm buttons",
          "description": "how this phone confirms disarm, silence siren n false alarm from a notif. da alarm PIN is enough, even on da lock screen",
          "noScreenLock": "this phone has no screen lock, so i use da PIN keypad til u set one",
          "methods": {
            "device_unlock": "unlock this phone (no PIN)",
            "pin_keypad": "PIN keypad pop up",
            "pin_reply": "type da PIN in da notif"
          }
        },
        "receives": {
          "title": "what this gadget gets",
          "description": "everyone can change these for their own phone in da RUBISE app. safety alerts n da ones u set as always on cant be turned off",
          "loadFailed": "couldnt load da list T_T try again pls",
          "skipOwnActions": "dont tell me what i did myself",
          "skipOwnActionsHelp": "dont tell this gadget when it armed or disarmed da alarm itself. alarms, SOS n fails always come thru",
          "reasons": {
            "groups": "from {groups}",
            "direct": "named in da rule",
            "sensorRules": "from da rules {rules}",
            "safety": "always on, for safety",
            "admin": "always on (u said so)",
            "opt_in": "not sent to its groups, but they can turn it on",
            "rule_off": "off in da rules",
            "admins_only": "only administrators can turn this on",
            "not_offered": "not for this gadget"
          },
          "viaPerson": "as {{name}}"
        },
        "phoneSettings": {
          "title": "this phone has its own notif settings",
          "upToDate": "all synced w Home Assistant yay",
          "waiting": "waiting for da phone to get da latest changes"
        }
      },
      "groupTab": "groups",
      "rules": "rules",
      "reminder": "reminder",
      "rulesPanel": {
        "title": "notif rules",
        "description": "pick who hears about alarm, SOS, sensor n system stuff, n set reminders for things nobody sorted out",
        "eventRouting": "who hears about what",
        "repeatPolicies": "repeat / reminder rules",
        "reminderPolicy": "still triggered reminder rule",
        "reminderPolicyDescription": "send another notif when an alarm or SOS still isnt sorted out",
        "remindersAreFollowUps": "reminders arent new alarms! theyre just follow up notifs bc an alarm or SOS isnt sorted out",
        "diagnostics": "rule diagnostics",
        "diagnosticsDescription": "quick numbers for how its set up rn",
        "routingCount": "{count} event routes",
        "enabledDevicesCount": "{count} awake gadgets",
        "followsRule": "same as “{rule}” til u change it",
        "phoneChoices": "on ppls phones",
        "safetyLocked": "safety alert, always on. a phone can only stop all alerts",
        "alwaysOn": "always on (ppl cant turn it off)",
        "whoCanTurnOn": "who else can turn it on",
        "optIn": {
          "anyone": "anyone",
          "admins": "just administrators",
          "none": "nobody"
        },
        "ringThrough": "ring even in Silent n Do Not Disturb",
        "ringThroughHelp": "gets past silent n do not disturb on da phone. each RUBISE phone still does its own setting, so vibrate stays vibrate"
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "still triggered reminder",
          "description": "after da chill time, remind me while da alarm is still triggered"
        },
        "activityGateDescription": "activity mode waits for a sensor to move again after da chill time. timer mode sends it when da chill time is over n da alarm is still triggered. to tell more ppl or start automations use escalation",
        "requireNewSensorEvent": "wait for new sensor activity",
        "requireNewSensorEventDescription": "if its on, reminders only go out when a sensor moves again after da chill time. turn it off to get them by timer while da alarm is still triggered",
        "useWatchdogDelay": "use trigger timeout as chill time",
        "useWatchdogDelayDescription": "da reminder chill time is da same as da armed modes trigger timeout",
        "customDelay": "reminder chill time",
        "customDelayDescription": "a sensor has to move again after this much time since da alarm triggered or since da last reminder",
        "actionableReminder": "reminders w buttons",
        "actionableReminderDescription": "if notifs w buttons r on, reminders can have buttons too. da reminder itself is still set up here",
        "actionableReminderActive": "reminders will have fresh buttons on phones that can show them"
      },
      "messageEditor": {
        "title": "msg editor",
        "description": "write ur own notif titles n msgs, for a whole language or just one gadget. if ur template is wonky RUBISE uses safe ones, so notifs always get out",
        "enableCustomTemplates": "use my own msg templates",
        "enableCustomTemplatesHelp": "when its off, RUBISE uses da built in texts for every notif",
        "scope": {
          "label": "change it for",
          "language": "how i talk",
          "device": "gadget"
        },
        "mode": {
          "languageTemplates": "language templates",
          "deviceTemplates": "gadget templates"
        },
        "language": {
          "label": "how i talk",
          "devicesUsing": "{count} gadget(s) use this notif language",
          "impact": "this changes {count} gadget(s), unless they have their own"
        },
        "languageList": {
          "title": "language templates",
          "deviceCount": "{count} gadget(s)",
          "customCount": "{count} of ur own template(s)",
          "usingDefaults": "using da usual"
        },
        "device": {
          "label": "gadget",
          "fallback": "gadget language: {language}. if its wonky: gadget version, then language version, then da usual for da language, then da usual English",
          "inheritsLanguage": "this gadget uses ur {language} template til u save its own"
        },
        "deviceList": {
          "title": "gadget templates",
          "customCount": "{count} gadget version(s)",
          "usingInherited": "using language/usual templates"
        },
        "eventType": {
          "label": "event type",
          "defaultDescription": "template for this kind of notif"
        },
        "editor": "template",
        "delivery": {
          "title": "how it arrives",
          "description": "pick if its silent, buzzes, makes a sound or is loud no matter what. it doesnt change da text",
          "useEventDefaultWithValue": "use da usual for this event · {behavior}",
          "useInheritedWithValue": "use whats passed down · {behavior} from {source}",
          "fromSource": "{behavior} from {source}",
          "selected": "picked: {behavior}",
          "effective": "really uses: {behavior}",
          "sourceLabel": "from: {source}",
          "resolved": "will arrive as: {behavior} from {source}",
          "preview": "arrives as: {behavior} from {source}",
          "testResult": "last test used {behavior} from {source}. mode: {mode}. volume override: {override}",
          "guideTitle": "how arriving works",
          "guide": "event default is what RUBISE likes for this kind of notif. device default uses each gadgets own silent, vibrate or sound. severity ones use da gadgets severity table n can be loud no matter what if da gadget allows it",
          "modeSeverityInheritance": "for alarm triggered n still triggered reminders, inherit uses da armed modes severity from when da incident started. if u pick smth in da msg editor that wins, n picking device default skips da modes severity",
          "ruleSeverityUnavailable": "rule severity only shows for notifs that have one, like sensor alerts",
          "recommendations": {
            "general": "use event default unless this one really needs its own way",
            "alarm": "for alarm stuff i like: use device default mode, so each gadget does its own usual thing",
            "sos": "for SOS / Duress i like: emergency severity, unless a silent duress rule keeps it quiet on purpose",
            "sensorAlert": "for sensor alerts i like: use rule severity, so each rule picks info, warning, critical or emergency"
          },
          "options": {
            "inherit": "use event default",
            "device_default": "use device default mode",
            "info": "psst",
            "warning": "uh ohh",
            "critical": "critical!! >_<",
            "emergency": "EMERGENCY!!",
            "rule_severity": "use rule severity"
          },
          "behavior": {
            "inherit": "passed down",
            "device_default": "device default mode",
            "info": "psst",
            "warning": "uh ohh",
            "critical": "critical!! >_<",
            "emergency": "EMERGENCY!!",
            "rule_severity": "rule severity"
          },
          "optionDescriptions": {
            "inherit": "do what RUBISE usually does for this kind of event",
            "device_default": "use each gadgets own usual notif mode. thats da normal way for alarm stuff",
            "info": "send as info, da way each gadget does info",
            "warning": "send as warning, da way each gadget does warning",
            "critical": "send as critical, da way each gadget does critical",
            "emergency": "send as emergency, da way each gadget does emergency",
            "rule_severity": "use da severity from da sensor alert rule or event"
          },
          "receipts": {
            "title": "companion receipts",
            "description": "ask da Home Assistant Companion App to say da phone got this notif. gadgets that cant do that only show that Home Assistant accepted it",
            "inherit": "same as gadget n history settings",
            "request": "ask for a receipt",
            "disabled": "dont ask for receipts"
          },
          "sources": {
            "runtime_override": "preview version",
            "device_override": "gadget version",
            "language_override": "language version",
            "event_default": "event default",
            "safe_fallback": "safe backup"
          },
          "source": {
            "runtime_override": "preview version",
            "device_override": "gadget version",
            "language_override": "language version",
            "event_default": "event default",
            "rule_severity": "sensor alert rule",
            "safe_fallback": "safe backup",
            "invalid_fallback": "backup is wonky",
            "languageOverrideNamed": "{language} language version",
            "deviceOverrideNamed": "{device} gadget version"
          }
        },
        "titleField": "title",
        "messageField": "msg",
        "titleTemplate": {
          "label": "title template"
        },
        "bodyTemplate": {
          "label": "msg template"
        },
        "subtitleField": "subtitle",
        "imageField": "notif picture",
        "imageHelp": "optional Home Assistant path that starts with /api/ or /local/. RUBISE gets one image directly with da signed in account. redirects, weird file types n files over 2 MB r a no",
        "imagePreview": "picture: {path}",
        "advancedActions": "button names, if u want",
        "primaryAction": "main button name",
        "secondaryAction": "second button name",
        "actionLabels": {
          "acknowledge": "i saw it",
          "arm": "arm",
          "arm_now": "arm now",
          "clear": "poof",
          "clear_with_pin": "clear w PIN",
          "disarm": "disarm pls",
          "disarm_with_pin": "disarm w PIN",
          "false_alarm": "false alarm",
          "false_alarm_with_pin": "false alarm (PIN)",
          "open": "open button",
          "open_rubise": "open RUBISE",
          "silence": "silence button",
          "silence_siren": "shush siren",
          "silence_siren_with_pin": "shush siren (PIN)"
        },
        "actionLabelsHelp": "button names get saved for da platforms that can use them. leave it empty to use da defaults",
        "placeholders": {
          "title": "placeholders u can use",
          "description": "tap one to copy it. only these work, i say no to unknown or unsafe ones when i check. use translated ones like {mode_label}, {alarm_state_label} n {severity_label} so ppl can read it easily",
          "translatedLabels": "translated labels",
          "translatedLabelsHelp": "for alarm states, modes, severity, sensor types, sources, actions, results n reasons in da notif language u picked",
          "namesAndIds": "names n IDs",
          "namesAndIdsHelp": "names n ids from da event, like sensor, zone, user, incident, rule or schedule",
          "timing": "tick tock stuff",
          "timingHelp": "times ppl can read, like {duration_text} n {remaining_text}, in da notif language u picked",
          "rawAdvanced": "raw big brain values",
          "rawAdvancedHelp": "raw ones r good for checking stuff or outside automations, but can show saved ids like armed_home",
          "other": "other placeholders",
          "otherHelp": "more safe values this notif can use"
        },
        "preview": {
          "title": "preview",
          "action": "show me da msg",
          "ok": "looks good yay",
          "invalid": "template is wonky"
        },
        "defaultPreview": "usual for da language",
        "customPreview": "ur own preview",
        "inheritedPreview": "passed down backup",
        "devicePreview": "ur own gadget preview",
        "resetEvent": "reset da event",
        "resetLanguage": "reset da language",
        "resetDevice": "reset da gadget",
        "resetAll": "reset every template",
        "sendTest": "send da test",
        "testTarget": "test da target",
        "selectTarget": "pick a gadget or group",
        "testHelp": "sends a test notif with pretend event data. who gets it n how serious it is stay da same",
        "testSent": "test notif sent yay",
        "saved": "notif template saved yay",
        "importExport": "import / export",
        "importExportHelp": "only saves da texts u changed. imports get checked b4 they replace urs",
        "exportTemplates": "export templates",
        "importTemplates": "import templates",
        "importJson": "template JSON",
        "importInvalidJson": "da template import has to be real JSON",
        "loadFailed": "couldnt load da notif templates T_T",
        "updateFailed": "couldnt update da notif templates T_T",
        "resetFailed": "couldnt reset da notif templates T_T",
        "exportFailed": "template export failed T_T",
        "importFailed": "template import failed T_T",
        "importSucceeded": "templates imported yay",
        "futureReady": "u can make a template for this, but maybe nothing sends it yet",
        "emergencyWarning": "SOS, duress n alarm triggered msgs r for emergencies! keep them clear n easy to spot pls",
        "fallbackChain": "gadget version -> language version -> usual for da language -> usual English -> emergency backup",
        "statusHelp": "da template picks da right fallback by itself. broken custom text gets skipped when sending",
        "resetOptions": "reset options",
        "resetOptionsHelp": "reset only takes away ur own texts. da built in ones n safe fallbacks stay",
        "actions": {
          "save": "save my version",
          "reset": "back to da usual",
          "test": "send a test notif",
          "import": "import templates",
          "export": "export templates",
          "saveLanguageOverride": "save language version",
          "saveDeviceOverride": "save gadget version",
          "resetThisEvent": "reset this event",
          "resetSelectedLanguage": "reset this language",
          "resetSelectedDevice": "reset this gadget",
          "resetAllCustomTemplates": "reset all my templates"
        },
        "status": {
          "usingDefault": "using da usual",
          "unsavedChanges": "unsaved changes",
          "languageOverride": "ur own language version is on",
          "deviceOverride": "ur own gadget version is on",
          "deviceAndLanguageOverride": "gadget version is on, n theres a language version too",
          "inheritsLanguageOverride": "using da language version",
          "invalidIgnored": "ignored a wonky version",
          "languageOverrideActive": "ur own language version is on",
          "deviceOverrideActive": "ur own gadget version is on",
          "languageOverrideAvailable": "theres a language version"
        },
        "errors": {
          "unknownPlaceholder": "idk this placeholder",
          "noDevices": "no notif gadgets yet. add one b4 u write msgs just for a gadget",
          "saveFailed": "didnt save T_T",
          "previewFailed": "preview failed T_T"
        },
        "confirmReset": {
          "title": "reset da notif template?",
          "body": "put this back to da passed down usual? notifs still go out w da backups",
          "allBody": "reset all ur own notif templates? da built in ones stay"
        },
        "fallbackOrder": {
          "title": "backup order",
          "view": "see da backup order",
          "deviceOverride": "gadget version",
          "languageOverride": "language version",
          "languageDefault": "usual for da language",
          "englishDefault": "usual English",
          "emergencyFallback": "emergency backup"
        },
        "fallback": {
          "custom": "using ur own template",
          "languageDefault": "using da usual for da language",
          "englishDefault": "using da usual English",
          "hardcoded": "using da emergency backup"
        },
        "warnings": {
          "title": "template warning",
          "saveAnyway": "save anyway",
          "ignoreForTemplate": "ignore for this template",
          "insertPlaceholder": "put in {placeholder}",
          "missingPlaceholder": {
            "title": "a placeholder i like is missing: {placeholder}",
            "description": "this puts in RUBISEs translated alarm state or event, like triggered, armed home or disarmed. it helps ppl know why they got da notif, but u can leave it out if ur own words r clearer"
          },
          "emergencyClarity": {
            "title": "make da emergency clear pls",
            "description": "this one is for SOS, duress, panic or emergencies! make it clear what kind of emergency it is. u can use {incident_type}, {source}, {time} or ur own clear words in this language"
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} shows da saved value, not nice words",
            "description": "this puts in da inside value, like armed_home. use {replacement} if ppl should read it in their own notif language"
          }
        },
        "stateLabels": {
          "title": "state labels",
          "description": "{alarm_state_label}, {mode_label} n {severity_label} use RUBISEs translated words for da notif language. raw ones like {mode} r still there for big brain or diagnostic templates",
          "triggered": "TRIGGERED!! >_<",
          "armedHome": "armed home, comfy",
          "armedAway": "armed away, byee",
          "disarmed": "disarmed, so chill",
          "pending": "waiting owo",
          "sosTriggered": "SOS / Duress triggered!!",
          "sosCleared": "SOS / Duress cleared, phew"
        },
        "unsaved": {
          "title": "u didnt save ur templates!",
          "body": "u changed templates n didnt save. save, throw away, or cancel n keep writing",
          "save": "save it pls",
          "discard": "toss it bye",
          "cancel": "nvm hehe"
        },
        "validation": {
          "errorTitle": "template oopsie",
          "empty_required": "this emergency event needs this field",
          "unsupported_syntax": "only simple {name} placeholders work. no parentheses, brackets, | or ; pls",
          "invalid_media_path": "use a safe Home Assistant /api/ or /local/ picture path pls",
          "media_placeholders_not_supported": "picture paths cant have placeholders",
          "unknown_placeholder": "idk this placeholder",
          "sensitive_placeholder": "private placeholders arent allowed",
          "too_long": "text is too long",
          "missing_recommended_placeholder": "a placeholder i like is missing",
          "critical_terms_missing": "emergency templates have to clearly say what kind of emergency",
          "target_required": "pick who gets da test pls",
          "save_failed": "didnt save T_T",
          "preview_failed": "preview failed T_T",
          "test_failed": "test failed T_T",
          "invalid": "template is wonky",
          "raw_duration_seconds": "this shows raw secs. {duration_text} or {remaining_text} sound way nicer",
          "raw_enum_placeholder": "this puts in an inside value. use da matching *_label placeholder for translated words"
        },
        "testFailed": "couldnt send da test notif T_T",
        "rubise": {
          "deviceDeliveryNote": "this phone uses da RUBISE app. ur title, text n button names show just like u wrote them. severity only picks critical or emergency. sound, vibration n volume override r only for Companion app phones",
          "companionBehavior": "does what u picked: sound, vibration, notif channel n volume override if da gadget allows it",
          "appBehavior": "shows ur title, text n buttons. alarm, SOS n duress alerts always use da alarm channel, severity picks critical or emergency, n duress stays silent. da phones own notif settings can make alerts quieter",
          "lengthHint": "over da cloud, RUBISE app phones show up to 128 bytes of title n 512 bytes of text",
          "actionLengthHint": "over da cloud, RUBISE app phones show up to 40 characters per button",
          "titleCut": "this title is over 128 bytes, so da cloud will cut it short",
          "bodyCut": "this text is over 512 bytes, so da cloud will cut it short",
          "speechNote": "spoken alerts that cant say names only use ur text if it has no person, sensor or zone placeholders. if it does they use da normal words",
          "lockScreenNote": "if a phone hides alert details on da lock screen, da RUBISE app shows its generic text there instead of this",
          "previewTitle": "RUBISE app preview: {{device}}",
          "previewSeverity": "shows as: {{severity}}",
          "severity": {
            "emergency": "emergency (alarm channel)",
            "critical": "critical (alarm channel)",
            "high": "high priority",
            "app_default": "da app decides"
          }
        },
        "textFallback": "if this event has no text of its own, it uses ur text for \"{{event}}\""
      },
      "history": {
        "title": "old stories",
        "heading": "notif history",
        "description": "da latest notifs RUBISE Home Alarm tried to send. i keep them up to 7 days then clean up by myself",
        "retention": "keep for",
        "retentionDays": "{days} day(s)",
        "retentionHelp": "notif history is just for a short while to fix sending problems, not a forever incident record",
        "storeMessagePreview": "keep a lil preview of da msgs in history",
        "storeMessagePreviewWarning": "previews can have alarm n household info in them. keep it off unless ur trying to find out why notifs dont arrive",
        "receiptThreshold": "receipt timeout (mins)",
        "receiptThresholdHelp": "if da phone took da notif but da companion says nothing after this time, we show no receipt seen. from 5–60 minutes",
        "retry": "try again pls",
        "clearHistory": "poof da notif history",
        "clearHistoryConfirm": "poof da notif history?? alarm history, SOS history, incidents n notif settings r safe",
        "clearHistoryDone": "notif history all gone, so clean",
        "clearHistoryFailed": "couldnt clear da notif history T_T",
        "settingsSaved": "notif history settings saved yay",
        "settingsFailed": "couldnt save notif history settings T_T",
        "last24Hours": "last 24 hours",
        "last2Days": "last 2 days",
        "last3Days": "last 3 days",
        "last7Days": "last 7 days",
        "customRange": "pick da days",
        "timeRange": "when",
        "destinationDevice": "sent to gadget",
        "destinationGroup": "sent to group",
        "result": "how it went",
        "categoryFilter": "category",
        "allDevices": "all gadgets",
        "allGroups": "all groups",
        "allResults": "however it went",
        "allCategories": "all categories",
        "clearFilters": "poof da filters",
        "loadMore": "show more",
        "noRecords": "no notifs in this time. send a test one or wait til RUBISE has smth to say",
        "noMatches": "no notifs match these filters",
        "historyUnavailable": "cant show notif history rn. RUBISE can still send notifs like normal",
        "unknownDestination": "idk who got it",
        "viaGroup": "thru {group}",
        "sentAt": "sent to Home Assistant at {time}",
        "acceptedAt": "Home Assistant said ok at {time}",
        "notSent": "not sent",
        "notAccepted": "no yes yet",
        "receiptUntil": "waiting til {time}",
        "viewDetails": "see",
        "directDevice": "straight to gadget",
        "defaultSeverity": "gadget default",
        "detailTitle": "notif {status}",
        "messagePreview": "how da msg looks",
        "column": {
          "time": "time",
          "result": "how it went",
          "destination": "sent to",
          "reason": "why",
          "category": "category",
          "delivery": "did it arrive",
          "details": "details"
        },
        "status": {
          "accepted": "accepted",
          "failed": "failed T_T",
          "skipped": "skipped",
          "pending": "waiting owo",
          "interrupted": "interrupted"
        },
        "resultHelp": {
          "accepted": "Home Assistant said ok to da notif",
          "failed": "RUBISE couldnt send da notif T_T",
          "skipped": "RUBISE didnt send this notif on purpose",
          "pending": "we dont know yet how da notif went",
          "interrupted": "RUBISE restarted or reloaded b4 we knew how it went"
        },
        "category": {
          "alarm_lifecycle": "alarm stuff",
          "actionable_alarm": "alarm w buttons",
          "sos_duress": "SOS / Duress help",
          "sensor_alerts": "sensor boops",
          "temporary_access": "short visit",
          "phone_departure": "arm when phones leave",
          "system": "brainy stuff",
          "test": "test it"
        },
        "detail": {
          "result": "how it went",
          "time": "time",
          "sendAttemptedAt": "tried to send",
          "haAcceptedAt": "Home Assistant said ok",
          "deviceDelivery": "did da gadget get it",
          "receipt": "companion receipt",
          "interaction": "what they did",
          "destination": "sent to",
          "originalRoute": "first route",
          "category": "category",
          "reason": "why",
          "severity": "how bad is it",
          "deliveryBehavior": "how it arrives",
          "alarmMode": "arm mode back then",
          "modeNotificationSeverity": "severity from da mode",
          "requestedDeliveryBehavior": "how it should arrive",
          "effectiveDeliveryBehavior": "how it really arrived",
          "effectiveNotificationMode": "mode da gadget used",
          "deliveryResolutionSource": "where that came from",
          "messageEditorScope": "msg editor scope",
          "language": "how i talk",
          "actionable": "has buttons",
          "availableActions": "buttons it had",
          "authorizationMethod": "how they proved its them",
          "authorizationResult": "did it work",
          "authorizationReason": "why or why not",
          "assignedUser": "whose it is",
          "sourceEvent": "what started it",
          "failureReason": "why it failed",
          "messagePreview": "how da msg looks"
        },
        "authorizationMethods": {
          "secure_device": "secure gadget approval",
          "rubise_pin": "RUBISE PIN pls",
          "trusted_device": "a gadget u said u trust"
        },
        "authorizationResults": {
          "accepted": "accepted",
          "rejected": "rejected"
        },
        "deviceDelivery": {
          "not_available": "this one cant give receipts. Home Assistant said ok, but RUBISE cant prove da phone showed it",
          "not_confirmed": "da gadget didnt confirm it",
          "confirmed": "da gadget confirmed it yay",
          "failed": "it didnt reach da gadget T_T"
        },
        "receiptState": {
          "not_requested": "didnt ask for a receipt",
          "awaiting_receipt": "waiting for da companion receipt",
          "receipt_confirmed": "got da companion receipt yay",
          "receipt_confirmed_late": "got da companion receipt, but late",
          "receipt_event_unmatched": "saw a companion receipt but idk which notif its from",
          "no_receipt_observed": "never saw a companion receipt",
          "unsupported": "this one cant do receipts"
        },
        "receiptMatch": {
          "device_alias": "gadget matched",
          "no_device_id": "matched w/o device id",
          "token_only": "matched by receipt token",
          "fallback_correlation": "matched by notif metadata",
          "fallback_content": "matched by whats in da notif",
          "fallback_message": "matched by da notif msg"
        },
        "receiptDiagnosticsTitle": "couldnt match a recent companion receipt",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "da phone sent a receipt, but RUBISE couldnt match it to one notif",
          "unmatched_cleared_event": "da phone said a notif was cleared, but RUBISE couldnt match it to one notif",
          "ambiguous_tokenless_receipt": "da receipt had no delivery token n matched more than one waiting notif",
          "receipt_not_requested": "it matched a notif that didnt ask for a companion receipt"
        },
        "interactionState": {
          "none": "nobody pressed a button",
          "action_used": "someone pressed a button",
          "notification_cleared": "notif cleared"
        },
        "deliveryBehavior": {
          "device_default": "gadget default",
          "info": "psst",
          "warning": "uh ohh",
          "critical": "critical!! >_<",
          "emergency": "EMERGENCY!!",
          "rule_severity": "rule severity"
        },
        "notificationMode": {
          "silent": "so quiet",
          "vibrate": "buzz",
          "sound": "noises"
        },
        "resolutionSource": {
          "message_editor_device": "msg editor, gadget version",
          "message_editor_language": "msg editor, language version",
          "message_editor_event": "msg editor, event version",
          "message_editor_device_default": "device default picked in da msg editor",
          "message_editor_rule_severity": "rule severity from da msg editor",
          "arm_mode": "arm mode when da incident started",
          "arm_mode_device_default": "arm mode said use device default",
          "device_default": "notif gadget default",
          "fallback_device_default": "safe device default backup"
        },
        "messageEditorScope": {
          "device": "gadget",
          "language": "how i talk",
          "event": "what happened"
        },
        "reason": {
          "alarmTriggered": "alarm triggered by {sensor_name}",
          "entryDelay": "entry delay started for {sensor_name}",
          "stillTriggeredActivity": "alarm has been triggered for {minutes} min(s)",
          "alarmEscalation": "alarm escalation, da alarm is still triggered",
          "sos": "SOS / Duress incident notif",
          "sensorAlert": "sensor alert rule {rule_name}",
          "temporaryAccess": "short visit notif for {user_name}",
          "locationAutoArm": "phone departure arming notif for {profile_name}",
          "test": "test notif",
          "system": "system notif"
        }
      },
      "enableNotifications": "turn on notifs",
      "enableNotificationsHelp": "lets RUBISE Home Alarm send notifs to da targets u set up",
      "noTargets": "no notif targets yet",
      "targets": {
        "rubiseApp": "RUBISE App",
        "assignedUser": "belongs to {{user}}",
        "status": {
          "ready": "ready uwu",
          "disabled": "napping",
          "needs_attention": "needs a hug"
        },
        "companionApp": "Companion App"
      },
      "silent": "so quiet",
      "vibrate": "buzz",
      "sound": "noises",
      "sameAsNotificationMode": "same as notif mode",
      "customEventMeta": "ur own event: {{event}}",
      "compatibility": {
        "addTarget": "new notif target",
        "addEventOutput": "new event output",
        "targetType": "what kinda target",
        "targetTypes": {
          "mobileApp": "mobile app",
          "html5Push": "browser push (HTML5)",
          "notifyEntity": "notify entity",
          "legacyNotifyService": "old notify service",
          "eventOutput": "event output",
          "generic": "who gets da test notif"
        },
        "payloadProfile": "payload profile",
        "outputMode": "output mode",
        "payloadPreset": "payload preset",
        "capabilityCount": "can do {{count}} things",
        "capabilitiesTitle": "what it can do",
        "capabilitiesHelp": "u only see what this target can do. mobile sounds, critical volume n buttons it doesnt know r skipped",
        "eventOutputSummary": "sends a privacy safe Home Assistant event in {{mode}} mode w da {{preset}} payload preset",
        "eventOutputPrivacy": "event outputs only share a lil bit n its privacy safe. never PINs, action tokens, credentials or raw notify service setup",
        "capabilityCount_one": "can do {{count}} thing"
      },
      "notificationLanguage": "notif language",
      "delivery": "did it arrive",
      "deliveryHelp": "this target sends custom events, not phone notifs",
      "notificationMode": "notif mode",
      "notificationModeHelp": "how this gadget gets notifs",
      "escalation": "escalation",
      "escalationHelp": "keep notifying while da alarm is still active",
      "repeatInterval": "repeat every (secs)",
      "maxRepeats": "repeat at most",
      "maxRepeatsHelp": "0 = keep going til da alarm isnt active anymore",
      "escalationOverride": "escalation mode",
      "virtualAllHelp": "a group with every enabled notif gadget in it",
      "builtInGroupHelp": "a built in group RUBISE Home Alarm looks after",
      "customGroupHelp": "ur own notif group",
      "noDevices": "no gadgets",
      "noEnabledDevices": "no awake gadgets",
      "customGroups": "ur own groups",
      "customGroupsHelp": "make notif groups u can use again in rules",
      "addGroup": "new group",
      "editGroup": "fix up group",
      "addNotificationGroup": "new notif group",
      "groupName": "group name",
      "groupNameRequired": "da group needs a name pls",
      "internalKey": "inside key",
      "builtInFixedKey": "this built in group has a key that cant change",
      "members": "whos in it",
      "noTargetsConfigured": "no targets yet",
      "nobody": "nobody",
      "ruleHelp": "pick which groups or gadgets get told about each thing",
      "disabled": "napping",
      "enabled": "awake :3",
      "notifyGroups": "groups to tell",
      "individualDevices": "single gadgets",
      "stillTriggeredReminder": "still triggered reminder",
      "stillTriggeredReminderHelp": "after da cooldown, remind u while da alarm is still triggered. keep \"needs new sensor activity\" on for reminders only when smth moves, or turn it off for reminders on a timer",
      "requireNewSensorEvent": "wait for new sensor activity",
      "requireNewSensorEventHelp": "when its on, u only get reminders if sensors did smth new after da cooldown. turn it off for reminders on a timer while da alarm is still triggered",
      "useWatchdogDelay": "use trigger timeout as chill time",
      "useWatchdogDelayHelp": "use da trigger timeout of da armed mode as da reminder cooldown",
      "customDelay": "reminder chill time (secs)",
      "eventTypes": {
        "alarm_triggered": "alarm triggered!! >_<",
        "entry_delay_started": "entry delay started, hurry!!",
        "alarm_armed": "alarm armed",
        "alarm_disarmed": "alarm disarmed yay",
        "failed_pin": "wrong PIN",
        "locked_out": "account locked out",
        "sensor_anomaly": "sensor acting weird",
        "sos_triggered": "SOS / duress",
        "alarm_still_triggered_reminder": "alarm still triggered (reminder)",
        "sensor_offline": "sensor offline T_T",
        "sensor_battery_low": "sensor battery low",
        "sensor_tamper": "someone messed w a sensor",
        "sensor_alert": "sensor boops",
        "armed_with_open_sensors": "armed w open sensors"
      },
      "messageEvents": {
        "alarmTriggered": "alarm triggered!! >_<",
        "alarmTriggeredActionable": "alarm triggered, w buttons",
        "alarmDisarmed": "alarm disarmed yay",
        "alarmArmed": "alarm armed",
        "alarmArmedHome": "arm home",
        "alarmArmedAway": "arm away",
        "alarmArmedNight": "arm night",
        "alarmArmedVacation": "arm vacation",
        "alarmArmedCustomBypass": "arm custom bypass",
        "alarmPending": "alarm pending",
        "entryDelay": "entry delay, hurry!!",
        "entryDelayStarted": "entry delay started, hurry!!",
        "entryDelayStartedActionable": "entry delay started, w buttons",
        "exitDelay": "exit delay, shoo shoo",
        "invalidPin": "nuu wrong PIN",
        "failedPin": "wrong PIN",
        "pinLockout": "PIN lockout, oopsie",
        "lockedOut": "system locked out",
        "sensorAlert": "sensor boop",
        "zoneAlert": "zone boop",
        "sosIncidentCreated": "SOS incident created",
        "sosIncidentCreatedActionable": "SOS incident created, w buttons",
        "sosIncidentCleared": "SOS incident cleared",
        "duressIncidentCreated": "duress incident created",
        "duressIncidentCreatedActionable": "duress incident created, w buttons",
        "duressIncidentCleared": "duress incident cleared",
        "sosTriggered": "SOS / Duress triggered!!",
        "reminderAlarmActive": "alarm still active reminder",
        "alarmStillTriggeredReminder": "alarm still triggered reminder",
        "alarmStillTriggeredReminderActionable": "alarm still triggered reminder, w buttons",
        "alarmStillActive": "alarm still active!!",
        "alarmEscalation": "alarm escalation!! >_<",
        "sosStillActiveReminder": "SOS still active reminder",
        "sosStillActiveReminderActionable": "SOS still active reminder, w buttons",
        "duressStillActiveReminder": "duress still active reminder",
        "duressStillActiveReminderActionable": "duress still active reminder, w buttons",
        "sosEscalation": "SOS escalation!! help pls",
        "duressEscalation": "duress escalation!! help pls",
        "reminderSensorOpen": "sensor still open reminder",
        "sensorAnomaly": "sensor acting weird",
        "sensorOffline": "sensor offline T_T",
        "sensorBatteryLow": "sensor battery low",
        "sensorTamper": "sensor tamper",
        "rfBridgeSensorEvent": "RF Bridge sensor event",
        "rfBridgeWarning": "RF Bridge warning",
        "esphomePanelCommandResult": "how da ESPHome panel command went",
        "vacationScheduleRun": "vacation schedule ran",
        "alarmSchedulerRun": "alarm scheduler ran",
        "actionScheduleRun": "action schedule ran",
        "phoneDepartureQuickArmPrompt": "quick arm notif when a phone leaves",
        "smartArmConfirmation": "smart arm yes pls",
        "phoneDepartureArmSuccess": "armed after a phone left yay",
        "phoneDepartureArmBlocked": "arming after a phone left was blocked",
        "phoneDepartureArmFailed": "arming after a phone left failed",
        "phoneDepartureArmSkipped": "skipped arming after a phone left",
        "armRequestAlreadyArmed": "asked to arm but its already armed",
        "notificationActionResult": "how da notif button went",
        "alarmActionDisarmAccepted": "alarm disarm accepted",
        "alarmActionDisarmRejected": "alarm disarm rejected",
        "entryDelayActionDisarmAccepted": "entry delay disarm accepted",
        "entryDelayActionDisarmRejected": "nuu entry delay didnt disarm!!",
        "sosActionClearAccepted": "SOS clear accepted",
        "sosActionClearRejected": "nuu SOS didnt clear!!",
        "sosActionAcknowledgeAccepted": "SOS acknowledge accepted",
        "sosActionAcknowledgeRejected": "nuu couldnt mark da SOS as seen!!",
        "notificationActionExpired": "notif button expired",
        "notificationActionNoLongerApplies": "notif button is old news",
        "alarmActionSilenceAccepted": "siren silence accepted",
        "alarmActionSilenceRejected": "siren silence rejected",
        "armedWithOpenSensors": "armed w open sensors",
        "userAbsenceStarted": "someone went away",
        "userAbsenceEnded": "someones back yay",
        "tagUsed": "tag booped"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "when da alarm gets triggered",
        "alarm_triggered_actionable": "when da alarm gets triggered n notif buttons r on",
        "alarm_disarmed": "when da alarm is disarmed",
        "alarm_armed": "when da alarm is armed",
        "alarm_armed_home": "when its armed in home mode",
        "alarm_armed_away": "when its armed in away mode",
        "alarm_armed_night": "when its armed in night mode",
        "alarm_armed_vacation": "when its armed in vacation mode",
        "alarm_armed_custom_bypass": "when its armed in custom bypass mode",
        "alarm_pending": "during entry or exit delay",
        "entry_delay": "when entry delay starts",
        "entry_delay_started": "when a guarded sensor starts entry delay, b4 da alarm fully triggers",
        "entry_delay_started_actionable": "when entry delay starts n notif buttons r on",
        "exit_delay": "when exit delay starts",
        "invalid_pin": "when someone types an invalid PIN",
        "failed_pin": "when a PIN try fails",
        "pin_lockout": "when PIN lockout is active",
        "locked_out": "when da system is locked out",
        "sensor_alert": "when a sensor alert rule goes off",
        "zone_alert": "when a zone alert rule goes off",
        "sos_incident_created": "when an SOS emergency incident is created",
        "sos_incident_created_actionable": "when an SOS emergency incident is created n notif buttons r on",
        "sos_incident_cleared": "when an SOS incident is cleared",
        "duress_incident_created": "when someone uses a duress PIN or duress source",
        "duress_incident_created_actionable": "when a duress incident is created n notif buttons r on",
        "duress_incident_cleared": "when a duress incident is cleared",
        "sos_triggered": "when SOS or duress is triggered",
        "reminder_alarm_active": "when da alarm is still active n reminders r on",
        "alarm_still_triggered_reminder": "when da alarm is still triggered n reminders r on",
        "alarm_still_triggered_reminder_actionable": "when da alarm is still triggered n reminders have buttons",
        "alarm_still_active": "while da alarm is still active",
        "alarm_escalation": "when escalation starts bc da alarm is still triggered",
        "sos_still_active_reminder": "when an SOS incident is still active n reminders r on",
        "sos_still_active_reminder_actionable": "when an SOS incident is still active n reminders have buttons",
        "duress_still_active_reminder": "when a duress incident is still active n reminders r on",
        "duress_still_active_reminder_actionable": "when a duress incident is still active n reminders have buttons",
        "sos_escalation": "when SOS escalation starts bc da incident is still active",
        "duress_escalation": "when duress escalation starts bc da duress incident is still active",
        "reminder_sensor_open": "when a sensor im watching stays open",
        "sensor_anomaly": "when RUBISE sees a sensor acting weird",
        "sensor_offline": "when an MQTT sensor says its offline or is quiet for longer than its supervision time",
        "sensor_battery_low": "when an MQTT sensor says its battery is low",
        "sensor_tamper": "when an MQTT sensor says someones messing w it",
        "rf_bridge_sensor_event": "for RF Bridge sensor activity",
        "rf_bridge_warning": "for RF Bridge warnings",
        "esphome_panel_command_result": "when an ESPHome panel says how a command went",
        "vacation_schedule_run": "when a vacation schedule runs",
        "alarm_scheduler_run": "when an alarm schedule runs",
        "action_schedule_run": "when an action schedule runs",
        "phone_departure_quick_arm_prompt": "goes to da departure gadget when a profile wants a quick arm yes",
        "smart_arm_confirmation": "goes to phones dat can arm when a smart arm trigger wants a yes",
        "phone_departure_arm_success": "when arming after a phone left worked",
        "phone_departure_arm_blocked": "when arming after a phone left was blocked, like if da alarm is already armed",
        "phone_departure_arm_failed": "when arming after a phone left didnt pass da normal checks",
        "phone_departure_arm_skipped": "when a phone departure profile skips arming or asking on purpose",
        "arm_request_already_armed": "when arming is rejected bc da alarm is already armed",
        "notification_action_result": "after a notif button is accepted or rejected",
        "alarm_action_disarm_accepted": "goes to da gadget that pressed it when disarm from a notif works",
        "alarm_action_disarm_rejected": "goes to da gadget that pressed it when disarm from a notif is rejected",
        "entry_delay_action_disarm_accepted": "goes to da gadget that pressed it when entry delay disarm works",
        "entry_delay_action_disarm_rejected": "goes to da gadget that pressed it when entry delay disarm is rejected",
        "sos_action_clear_accepted": "goes to da gadget that pressed it when SOS clear works",
        "sos_action_clear_rejected": "goes to da gadget that pressed it when SOS clear is rejected",
        "sos_action_acknowledge_accepted": "goes to da gadget that pressed it when SOS acknowledge works",
        "sos_action_acknowledge_rejected": "goes to da gadget that pressed it when SOS acknowledge is rejected",
        "notification_action_expired": "when a no-PIN notif button expired",
        "notification_action_no_longer_applies": "when a notif button doesnt match da alarm or incident anymore",
        "alarm_action_silence_accepted": "goes to da gadget that pressed it when silencing da siren from a notif works",
        "alarm_action_silence_rejected": "goes to da gadget that pressed it when silencing da siren from a notif fails",
        "armed_with_open_sensors": "when da alarm gets armed while a door, window or contact is still open",
        "user_absence_started": "goes to da away persons own phones when they go away or da end time changes. da until-text placeholder says \"until\" plus da end time, or \"until someone ends your absence\"",
        "user_absence_ended": "goes to da persons own phones when theyre back or da time is up",
        "tag_used": "goes to admins when someone uses a tag thats set to tell them"
      },
      "actionable": {
        "title": "has buttons",
        "description": "add buttons to phone notifs for alarm n SOS/Duress stuff. normal notifs stay da same while this is off",
        "defaultOff": "off til u turn it on. only for phones u trust! PIN protected buttons keep working n i check them against da alarm or SOS state when someone taps",
        "enable": "turn on notif buttons",
        "enableHelp": "lets RUBISE put secure buttons on da phone notifs u pick",
        "secureDevice": {
          "title": "who can do protected actions",
          "description": "da usual rule for alarm actions everywhere. whose gadget it is, what its for, what it can do n special rules live in keys n secrets",
          "globalPolicy": "da usual rule for protected actions",
          "policies": {
            "rubise_pin": "RUBISE PIN pls",
            "secure_device": "secure gadget approval",
            "secure_device_with_pin_fallback": "secure gadget, or PIN if that fails"
          },
          "policyHelp": {
            "rubise_pin": "keep typing ur RUBISE PIN in da notif like b4",
            "secure_device": "only show a one time secure approval button to personal gadgets that r ready n have an owner",
            "secure_device_with_pin_fallback": "use secure approval first, n da normal PIN way when da gadget cant or isnt ready"
          },
          "profiles": {
            "personal": "just mine",
            "shared_alarm_interface": "alarm panel",
            "notification_only": "just notifs"
          },
          "unassigned": "no home yet",
          "configured": "secure approval is set up yay",
          "notConfigured": "just PIN or notifs",
          "openCredentialManager": "see whose gadget is whose",
          "sosUnchanged": "SOS acknowledge n clear still use their own PIN or trusted gadget rule"
        },
        "openUri": "open RUBISE URI",
        "openUriHelp": "where da open RUBISE button goes, like /lovelace or a dashboard path",
        "openRubise": "show da open RUBISE button",
        "requireUnlock": "need da phone unlocked, if it can",
        "expiration": "oldest a button can be (secs)",
        "expirationHelp": "use 0 for no time limit, or 60 to 604800 seconds. da button still works just once, n only while da incident, alarm state, gadget owner n user permission r still da same",
        "display": {
          "title": "how notifs w buttons look",
          "description": "how alarm n SOS notifs w buttons show up on phones. replacing only changes what u see, older PIN protected buttons still work",
          "mode": "how to show notifs w buttons",
          "compatibility": "compat mode",
          "compatibilityDescription": "keep it how it is now. works best everywhere n is da usual",
          "replace_per_incident": "swap per incident",
          "replace_per_incidentDescription": "just one notif w buttons per alarm or SOS incident. entry delay, triggered, reminder n escalation updates replace da old one on phones that can do it",
          "clear_then_replace": "clear, then swap",
          "clear_then_replaceDescription": "clear da old incident notif b4 sending da new one. only if swap per incident doesnt work well on ur Android phone",
          "warning": "this only changes how notifs look. PIN protected buttons on old notifs still need da right PIN n get checked against da alarm or SOS state rn"
        },
        "alarm": {
          "title": "buttons when da alarm triggers",
          "description": "puts safe buttons on alarm triggered notifs. disarm always asks for a PIN n goes da normal alarm way",
          "enable": "turn on alarm buttons",
          "enableHelp": "put buttons on alarm triggered notifs",
          "disarmWithPin": "show disarm w PIN",
          "silenceSiren": "silence siren (da alarm stays triggered! every RUBISE panel goes quiet n automations get an event)",
          "falseAlarm": "mark false alarm (disarms n writes it down as a false alarm)",
          "reminderActions": "show buttons on alarm reminders",
          "pinSafety": "disarm from a notif never skips da PIN check or lockout. PIN protected buttons on old notifs still work, but always on how da alarm is rn"
        },
        "entryDelay": {
          "title": "entry delay buttons",
          "description": "puts safe buttons on da entry delay warning, b4 da alarm fully triggers",
          "enable": "turn on entry delay buttons",
          "enableHelp": "put buttons on entry delay warning notifs",
          "disarmWithPin": "show disarm w PIN",
          "pinSafety": "entry delay disarm always asks for a PIN n goes da normal alarm way. older PIN buttons only work if da state n da PIN check say ok"
        },
        "sos": {
          "title": "SOS / Duress buttons",
          "description": "puts acknowledge, clear n open buttons on SOS/Duress notifs. clear is still protected by ur clear rules",
          "enable": "turn on SOS / Duress buttons",
          "enableHelp": "put buttons on SOS/Duress incident notifs",
          "acknowledge": "show da acknowledge button",
          "acknowledgePolicy": "who can acknowledge",
          "acknowledgePolicyHelp": "pick if acknowledging from a notif needs an admin PIN",
          "clear": "show da clear button",
          "clearPolicy": "who can clear",
          "clearPolicyHelp": "pick how a notif can clear an active incident",
          "trustedDevices": "gadgets i trust to clear",
          "trustedDevicesHelp": "only da phones u pick can clear without an admin PIN. dont pick too many pls",
          "noMobileDevices": "no phone app notif gadgets yet",
          "reminderActions": "show buttons on SOS / Duress reminders",
          "safety": "silent duress stays calm on normal screens. admin PIN SOS buttons keep working for da incident thats on now, trusted no-PIN ones only work for da incident they came from"
        },
        "confirmations": {
          "title": "tell me if da button worked",
          "description": "after someone taps a notif button, RUBISE can try to tell that gadget how it went",
          "enable": "turn on telling me if it worked",
          "enableHelp": "only da gadget that did it gets told, n we never put da PIN in there",
          "accepted": "tell me when it worked",
          "rejected": "tell me when its rejected",
          "expired": "tell me when its expired or old news",
          "silentDuressStyle": "how silent duress tells u",
          "silentDuressStyleHelp": "pick how much we say when a silent duress action worked",
          "bestEffort": "i try my best to tell u. if that notif fails, whats already done stays done",
          "styles": {
            "none": "dont tell me",
            "generic": "smth generic",
            "full": "all da emergency details"
          }
        },
        "policies": {
          "no_pin": "no PIN",
          "admin_pin": "need admin PIN",
          "trusted_device_no_pin": "trusted gadget, no PIN",
          "disabled": "napping"
        }
      },
      "groups": {
        "builtin": {
          "all": "all gadgets",
          "securityAdmin": "security admin"
        }
      },
      "notifyGroupsLabel": "groups to tell",
      "modes": {
        "silent": "so quiet",
        "vibrate": "buzz",
        "sound": "noises"
      },
      "enumLabels": {
        "results": {
          "ok": "okii",
          "success": "yay it worked",
          "failure": "failed T_T",
          "failed": "failed T_T",
          "error": "oopsie",
          "accepted": "accepted",
          "rejected": "rejected",
          "expired": "expired",
          "cancelled": "cancelled",
          "canceled": "canceled",
          "no_longer_applies": "old news"
        },
        "reasons": {
          "invalid_pin": "nuu wrong PIN",
          "pin_required": "PIN first pls",
          "code_required": "need a code",
          "locked_out": "locked out, oopsie",
          "lockout": "locked out, oopsie",
          "permission_denied": "no permission, sowwy",
          "not_allowed": "not allowed, nuh uh",
          "already_disarmed": "already disarmed",
          "already_armed": "already armed",
          "backend_error": "backend oopsie",
          "ha_unavailable": "cant reach Home Assistant T_T",
          "open_sensors": "open sensors",
          "location_fix_unconfirmed": "not sure where they r"
        },
        "sources": {
          "rf_bridge": "RF Bridge pals",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant entity",
          "manual": "by hand",
          "keypad": "keypad",
          "smart_card": "Smart Alarm Card",
          "card_gesture": "card gesture",
          "esphome": "ESPHome",
          "esphome_panel": "ESPHome panel",
          "pin": "PIN",
          "service": "service",
          "test": "test it",
          "manual_test": "config panel test"
        },
        "incident_types": {
          "sos": "SOS",
          "duress": "duress",
          "emergency": "EMERGENCY!!",
          "sos_incident": "SOS incident",
          "duress_incident": "duress incident",
          "alarm_notification": "alarm notif"
        }
      }
    },
    "mqtt": {
      "title": "MQTT bridge",
      "description": "share da RUBISE Home Alarm state, events, commands n sensor stuff thru Home Assistant MQTT",
      "general": {
        "enable": "turn on da MQTT bridge",
        "status": "how MQTT feels",
        "baseTopic": "base topic",
        "baseTopicHelp": "da start of every topic by default. topics u changed urself stay",
        "qos": "QoS",
        "qosHelp": "MQTT quality of service: 0, 1 or 2"
      },
      "publishing": {
        "title": "what it shares",
        "availability": "share if im here",
        "availabilityTopic": "availability topic",
        "state": "share da state",
        "stateTopic": "state topic",
        "status": "share da long status",
        "statusTopic": "status topic",
        "events": "share events",
        "eventTopic": "event topic",
        "sensorActivity": "share sensor activity",
        "sensorActivityHelp": "only shares sensor activity when its on",
        "retainState": "retain da state",
        "retainStateHelp": "keeps da latest simple alarm state for new listeners",
        "retainStatus": "retain da status",
        "retainStatusHelp": "keeps da latest full status JSON for new listeners",
        "retainEvents": "retain events"
      },
      "commands": {
        "title": "commands",
        "enable": "turn on da command topic",
        "enableHelp": "lets MQTT msgs ask for arm/disarm/status, with da normal PIN checks",
        "commandTopic": "command topic",
        "requireCode": "commands need a PIN",
        "requireCodeHelp": "good idea! PINs never get logged or shared",
        "allowArmWithoutCode": "let it arm w/o a PIN",
        "allowArmWithoutCodeHelp": "only counts when da PIN isnt required",
        "allowDisarmWithoutCode": "let it disarm w/o a PIN",
        "allowDisarmWithoutCodeHelp": "pls dont, unless u totally trust ur broker n network",
        "publishResults": "share how commands went",
        "publishResultsHelp": "shares if it was accepted or denied, never da PIN",
        "commandResultTopic": "command result topic",
        "allowedSources": "who can send",
        "allowedSourcesHelp": "source names with commas between. leave it empty to let any source in"
      },
      "sensors": {
        "title": "MQTT sensors",
        "enableGeneric": "turn on da generic sensor event topic",
        "enableGenericHelp": "takes clean JSON sensor events on da topic u set",
        "sensorEventTopic": "sensor event topic",
        "allowUnknown": "allow sensors idk",
        "allowUnknownHelp": "unknown MQTT sensors can only log activity when this or auto adopting is on",
        "autoPromote": "adopt sensors idk by myself",
        "autoPromoteHelp": "makes a managed sensor for every new MQTT sensor ID",
        "ignoreRetained": "ignore retained sensor events",
        "ignoreRetainedHelp": "good idea! retained MQTT sensor msgs usually shouldnt trigger alarms",
        "enableBindings": "turn on MQTT sensor bindings",
        "enableBindingsHelp": "listen to da MQTT state topics linked to ur managed sensors"
      },
      "tagReaders": {
        "help": "MQTT tag readers take scans from da MQTT topics u set. a reader says who it is first, any alarm action still goes da normal RUBISE way",
        "safety": "i ignore readers n credentials idk. retained MQTT scans get rejected n dont count as wrong PIN tries",
        "saved": "MQTT tag reader saved yay",
        "deleted": "MQTT tag reader gone, bye bye",
        "saveFailed": "couldnt save da MQTT tag reader T_T",
        "deleteFailed": "couldnt delete da MQTT tag reader T_T",
        "noTopic": "no topic yet",
        "lastScan": "last scan: {{time}}",
        "defaultName": "MQTT tag reader",
        "readerIdentity": "who da reader is",
        "scanFormat": "how scans look",
        "authenticationBehavior": "how it checks",
        "safetyTiming": "safety n timing",
        "name": "reader name",
        "nameHelp": "cute name, shows in RUBISE Home Alarm",
        "topic": "MQTT topic",
        "topicHelp": "da exact topic where this reader sends its scans",
        "payloadFormat": "payload format",
        "payloadFormatHelp": "pick if da reader sends da key as plain text or inside JSON. with plain text, da whole payload is da key",
        "payloadFormats": {
          "plain": "plain text",
          "json": "JSON"
        },
        "jsonPath": "JSON path",
        "jsonPathHelp": "da JSON field with da scanned tag or UID",
        "format": "credential format",
        "formatHelp": "how RUBISE should read da key from this reader",
        "formats": {
          "mqttUid": "MQTT UID",
          "nfcUid": "NFC UID",
          "rfidUid": "RFID UID",
          "externalUid": "outside UID"
        },
        "normalization": {
          "label": "tidy up da UID",
          "raw": "raw",
          "upperHex": "BIG LETTER hex",
          "lower": "smol letter text",
          "stripSeparators": "take out separators",
          "help": "clean up scanned values b4 we look for a match"
        },
        "operationMode": "reader mode",
        "modes": {
          "authenticatePending": "say yes to da waiting action",
          "identityOnly": "just see who it is",
          "directAction": "do it right away"
        },
        "pendingActionHelp": "a good scan oks one allowed Smart Alarm Card action for 30 seconds. managed panels can also pick da action first n then ask for da scan",
        "identityOnlyHelp": "scans just say who it is, they dont change da alarm",
        "directActionHelp": "scans can ask for da action u picked, da normal alarm way",
        "authenticationPolicy": "authentication rules",
        "authenticationPolicyHelp": "pick if a tag alone is enough or if this reader wants a PIN too",
        "authPolicies": {
          "tagOnly": "just da tag",
          "tagThenPin": "tag then PIN"
        },
        "directAction": "do it right away",
        "modeReview": "dis reader was set to “{{chosen}}” here before, but it still works as “{{current}}”. which one do u want?",
        "useMode": "use: {{mode}}",
        "trustLimit": "reader trust is too low for dis mode. scans get refused or only see who it is",
        "directActionSelectHelp": "what to do when this reader is set to \"do it right away\"",
        "directActions": {
          "none": "nothing right away",
          "armHome": "arm home",
          "armAway": "arm away",
          "armNight": "arm night",
          "disarm": "disarm pls"
        },
        "cooldown": "chill between scans (secs)",
        "cooldownHelp": "ignore da same key on this reader again for this long",
        "trust": {
          "trusted": "trusted",
          "untrusted": "dont trust it",
          "enrollmentOnly": "only for adding"
        },
        "deleteReader": "yeet da reader",
        "empty": "no MQTT tag readers yet",
        "add": "add MQTT tag reader",
        "subscriptionCount": "{{count}} tag reader subscription(s)"
      },
      "diagnostics": {
        "title": "MQTT diagnostics",
        "description": "see how da bridge feels, subscriptions, payload bytes, binding choices n da sensor path. da alarm state never changes from this",
        "bridgeHealth": "how da bridge feels",
        "bridge": "MQTT bridge",
        "bridgeEnabled": "bridge is on",
        "haMqtt": "Home Assistant MQTT",
        "subscriptions": "all subscriptions",
        "bindingSubscriptions": "sensor binding topics",
        "tagSubscriptions": "tag reader topics",
        "commandSubscription": "command subscription",
        "lastMessage": "last MQTT msg",
        "activeBindings": "MQTT sensor bindings",
        "topic": "topic",
        "expectedActive": "means active/open",
        "expectedInactive": "means inactive/closed",
        "lastResult": "how it went last",
        "inspect": "look closer",
        "listenNext": "listen around it",
        "testPayload": "test a payload",
        "openSensor": "see lil sensors",
        "noBindings": "no MQTT state bindings yet",
        "liveInspector": "watch msgs live",
        "listening": "im listening owo",
        "notListening": "not listening",
        "scope": "what to listen to",
        "scopeConfigured": "bindings u set up",
        "scopeBinding": "da binding u picked n topics near it",
        "scopeAllRubise": "everything on da RUBISE base topic",
        "scopeTopic": "one topic",
        "binding": "sensor binding",
        "duration": "how long",
        "startListening": "start listening",
        "stopListening": "stop listening",
        "clear": "poof diagnostics",
        "listeningUntil": "i stop listening at {{time}}",
        "noEvents": "no MQTT msgs in here yet",
        "dryRun": "just pretend",
        "simulateRetained": "pretend its a retained msg",
        "evaluate": "check it",
        "wouldAccept": "this payload would work yay",
        "wouldReject": "this payload would be rejected",
        "noPublishNoAlarm": "this doesnt send MQTT, change da sensor or touch da alarm, promise",
        "rawPayload": "raw payload",
        "escapedPayload": "escaped payload",
        "hexPreview": "hex bytes",
        "payloadLength": "payload length",
        "normalizedPayload": "tidy payload",
        "expectedValues": "values i expect",
        "mappingResult": "mapping result",
        "pipelineResult": "sensor path",
        "submittedToPipeline": "went into da normal alarm sensor path",
        "notSubmittedToPipeline": "didnt go in",
        "overviewHelp": "peek at sensor links, how da latest msgs got matched n safe payload checks",
        "openDiagnostics": "see diagnostics",
        "generatedCommands": "test commands ready to copy",
        "windowsCmd": "Windows Command Prompt",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Windows Command Prompt doesnt take off single quotes. use -m OPEN, not -m 'OPEN', or da quotes end up in da MQTT payload",
        "retained": "retained",
        "notRetained": "not retained",
        "qos": "QoS",
        "durationMinutes": "{{count}} min",
        "bindingMatched": "matched binding {{id}}",
        "noBindingMatched": "no binding matches this topic",
        "closestTopic": "closest topic u have: {{topic}}",
        "sensitivePayloadHidden": "hid a private payload, shhh",
        "identicalRepeated": "saw {{count}} of da same rejected msg, so i show it just once",
        "loadFailed": "couldnt load MQTT diagnostics T_T",
        "listenFailed": "couldnt start listening to MQTT T_T",
        "stopFailed": "couldnt stop listening to MQTT T_T",
        "evaluateFailed": "couldnt check this MQTT payload T_T",
        "clearFailed": "couldnt clear MQTT diagnostics T_T",
        "health": {
          "healthy": "feels great :3",
          "never_received": "waiting for da first msg",
          "repeated_unmapped_payloads": "idk these payloads",
          "subscription_missing": "not subscribed",
          "binding_conflict": "topics clash",
          "sensor_disabled": "sensor is napping",
          "binding_disabled": "binding is napping"
        },
        "results": {
          "observed": "saw it",
          "accepted": "accepted",
          "rejected": "rejected",
          "passed": "passed yay",
          "failed": "failed T_T",
          "changed": "changed hehe",
          "unchanged": "same as b4",
          "submitted": "sent in",
          "presentation_only": "just for show",
          "not_reached": "didnt get there",
          "not_run_dry_test": "not done when pretending",
          "ignored": "ignored",
          "absent": "away"
        },
        "reasons": {
          "invalid_payload": "couldnt decode or read da payload",
          "payload_not_mapped": "da value doesnt match anything this binding knows",
          "sensor_id_mismatch": "da sensor ID on this shared topic belongs to another binding",
          "retained_message_ignored": "da retained msg safety rule said no",
          "topic_not_matched": "da topic doesnt exactly match any binding",
          "internal_error": "da sensor path failed, but safely",
          "state_field_absent": "da msg has no state field (like just a battery update), so da sensor stays da same",
          "duplicate_state": "da sensor said da same thing again",
          "retrigger_suppressed": "same event again inside da repeat window",
          "auto_clear": "da sensor went back to clear after its clear delay",
          "retained_state_only": "a retained msg set da state w/o triggering"
        },
        "stages": {
          "message_received": "got a msg",
          "binding_match": "topic matches a binding",
          "binding_enabled": "binding is on",
          "payload_decode": "UTF-8 decode",
          "retained_policy": "retained msg rule",
          "payload_parse": "read da payload",
          "sensor_id_match": "sensor ID on da shared topic",
          "normalization": "tidy up",
          "payload_mapping": "payload mapping",
          "activity_coalescing": "squish da activity history",
          "sensor_pipeline": "da normal sensor path",
          "payload_size": "payload size",
          "state_field": "state field"
        }
      },
      "discovery": {
        "title": "discovery / big brain",
        "enable": "turn on MQTT discovery",
        "enableHelp": "share MQTT discovery stuff for outside apps or a second Home Assistant, if u want",
        "prefix": "discovery prefix",
        "publishAlarmPanel": "share alarm panel discovery",
        "publishBinarySensors": "share known binary sensor discovery",
        "managedSensorSources": "which managed sensors",
        "managedSensorSourcesHelp": "MQTT discovery shares da managed RUBISE Home Alarm sensors: RF Bridge, MQTT, ESPHome, HA entity ones n da ones u added by hand",
        "sourceMqtt": "MQTT sensors",
        "sourceRfBridge": "RF Bridge sensors",
        "sourceEsphome": "ESPHome sensors",
        "sourceHaEntity": "HA entity sensors",
        "sourceManual": "ur own / by hand sensors",
        "publishSensorActivity": "share a state topic per sensor",
        "publishSensorActivityHelp": "MQTT discovery binary sensors need this to get ON/OFF updates",
        "retainDiscovery": "retain discovery configs",
        "retainDiscoveryHelp": "good idea, so outside apps still know ur stuff after they reconnect",
        "warning": "MQTT discovery is for other MQTT stuff or a second Home Assistant. if u turn it on in da same Home Assistant u might get everything twice!",
        "alarmPanelUnavailable": "cant share alarm discovery while commands still need a PIN. its only ok if MQTT commands r on n u said arm/disarm r both ok w/o PINs",
        "statusWarning": "discovery warning: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "skipped alarm panel discovery ({{value}})",
          "binary_sensor_state_topics_disabled": "sensor discovery is on but da state topic per sensor is off, so those sensors wont update!",
          "skipped_rf_bridge_duplicates": "skipped RF Bridge sensors so u dont get them twice: {{value}}",
          "stale_discovery_clear_failed": "couldnt clear old discovery configs",
          "discovery_publish_failed": "discovery configs i couldnt share: {{value}}"
        }
      },
      "actions": {
        "testPublish": "send a test",
        "reload": "reload da MQTT bridge",
        "publishDiscovery": "share discovery now",
        "clearDiscovery": "clear discovery configs"
      },
      "warnings": {
        "security": "careful! MQTT commands can control da alarm. only turn on command topics if u trust da broker n network",
        "commands": "disarm commands should need a PIN! never send retained commands pls",
        "retainedEvents": "retained events can confuse whoevers listening. leave it off unless u know u need it"
      },
      "status": {
        "available": "here :3",
        "unavailable": "cant reach MQTT",
        "disabled": "napping",
        "subscriptions": "{{count}} active subscriptions",
        "lastError": "last oopsie: {{error}}"
      },
      "errors": {
        "reloadFailed": "couldnt reload da MQTT bridge T_T",
        "testPublishFailed": "MQTT test didnt send T_T",
        "discoveryPublishFailed": "couldnt share MQTT discovery T_T",
        "discoveryClearFailed": "couldnt clear MQTT discovery T_T"
      }
    },
    "zonePolicy": {
      "off": "off",
      "instant": "instant, zoom",
      "delay": "{{seconds}} s to disarm, hurry!",
      "unassignedWarning": "uh ohh no zone! its awake in every arm mode, w each mode's own delay. pick a comfy zone in zones pls",
      "autoZone": "RUBISE tucked {{sensor}} into da {{zone}} zone when it first said hi",
      "changeZone": "change zone"
    },
    "mqttWizard": {
      "title": "add an MQTT sensor",
      "steps": {
        "ecosystem": "what kinda gadget",
        "listen": "listen",
        "confirm": "yis do it!",
        "details": "name me :3",
        "import": "pick gadgets",
        "done": "all done",
        "protect": "guard",
        "test": "test it"
      },
      "ecosystemIntro": "where do da sensors MQTT msgs come from? RUBISE fills in da topic n values for u",
      "inputOff": "MQTT sensor input is off, so MQTT sensors cant reach da alarm yet!",
      "presets": {
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Zigbee sensors thru Zigbee2MQTT. u can bring them all in at once too"
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Tasmota switches n inputs wired to a door, window or motion contact"
        },
        "tasmota_rf": {
          "name": "Tasmota RF bridge",
          "description": "433 MHz sensors a Sonoff RF Bridge w Tasmota can hear"
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "ESPHome binary sensors that talk MQTT"
        },
        "shelly": {
          "name": "Shelly",
          "description": "Shelly door, window n motion sensors n Shelly inputs"
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "433 MHz sensors an OpenMQTTGateway can hear"
        },
        "rtl_433": {
          "name": "rtl_433",
          "description": "sensors an rtl_433 radio can hear"
        },
        "generic": {
          "name": "smth else",
          "description": "any other gadget: type da topic to listen to"
        }
      },
      "fields": {
        "baseTopic": "Zigbee2MQTT base topic",
        "baseTopicHelp": "usually zigbee2mqtt",
        "learnTopic": "topic to listen to",
        "learnTopicHelp": "like home/garage/#. u cant listen to da whole broker tho",
        "device": "gadget",
        "topic": "topic",
        "stateField": "state field",
        "code": "secret code",
        "sensorType": "sensor type",
        "name": "name me :3",
        "sensorId": "sensor ID",
        "sensorIdHelp": "lowercase letters, numbers n underscores",
        "protection": "what it guards",
        "advanced": "big brain",
        "health": "how it says how it feels"
      },
      "actions": {
        "turnOnInput": "turn on MQTT sensor input",
        "advanced": "do it by hand instead",
        "importDevices": "bring in gadgets",
        "listen": "start listening",
        "listenAgain": "listen again",
        "stop": "stop",
        "back": "go back",
        "next": "next :3",
        "swap": "swap da two values",
        "useSecondCode": "use it",
        "add": "new lil sensor",
        "saving": "saving…",
        "refresh": "freshen up",
        "importSelected": "bring in {{count}}",
        "addAnother": "add another one",
        "walkTest": "do a whole walk test",
        "finish": "all done"
      },
      "listening": "im listening… {{seconds}} s left",
      "listenEnded": "stopped listening",
      "triggerNow": {
        "zigbee2mqtt": "now go wiggle da sensor: open da door or window, walk past da motion sensor or press da button",
        "tasmota": "now go wiggle da sensor: open da door or window, or press da button",
        "tasmota_rf": "now go wiggle da sensor: open da door or press da remote. RF sensors say their code a few times, thats normal",
        "esphome": "now go wiggle da sensor: open da door or window or walk past da motion sensor",
        "shelly": "now go wiggle da sensor: open da door or window or walk past da motion sensor",
        "openmqttgateway": "now go wiggle da sensor: open da door or press da remote",
        "rtl_433": "now go wiggle da sensor: open da door or press da remote",
        "generic": "now go wiggle da sensor. gadgets that say smth show up below"
      },
      "waiting": "waiting for da sensor…",
      "nothingHeard": "heard nothing T_T check what kinda gadget it is n listen again",
      "codeLabel": "code {{code}}",
      "badges": {
        "likely": "probably this one",
        "bothStates": "saw both states yay",
        "messages": "{{count}} msgs",
        "alreadyAdded": "already added",
        "messages_one": "{{count}} msg"
      },
      "values": {
        "open": "open owo",
        "closed": "closed, comfy",
        "wet": "all wet, splish splash",
        "dry": "nice n dry",
        "detected": "detected owo",
        "clear": "poof",
        "active": "awake n happy",
        "inactive": "zzz"
      },
      "autoClears": "clears itself after {{seconds}} s",
      "secondCode": "another code ({{code}}) came right after this one. if its a door sensor w one code for open n one for closed, use it for closed",
      "doOpposite": "now do da opposite (close da door or window) so RUBISE can see both states",
      "confirmed": "saw both states yayyy",
      "unconfirmedNote": "only saw one state. u can go on, but check da values first pls",
      "willTurnOnInput": "MQTT sensor input turns on when u save",
      "readiness": {
        "title": "b4 we start",
        "allReady": "MQTT is connected n sensor input is on yay",
        "blocked": {
          "haMqtt": "Home Assistants MQTT integration isnt set up yet, so RUBISE cant hear any MQTT gadget",
          "broker": "Home Assistant cant reach ur MQTT broker rn",
          "input": "MQTT sensor input is off, so MQTT sensors cant reach da alarm yet!"
        },
        "haMqtt": {
          "label": "Home Assistant MQTT integration",
          "help": "add da MQTT integration in Settings → Devices & services, like with da Mosquitto broker add-on",
          "fix": "set up MQTT"
        },
        "broker": {
          "label": "connected to da MQTT broker",
          "help": "check if da broker is running n da MQTT integration has da right address, username n password",
          "fix": "open MQTT settings"
        },
        "input": {
          "label": "RUBISE MQTT sensor input",
          "help": "turns on da MQTT bridge n da links for each sensor"
        }
      },
      "protect": {
        "intro": "how should this sensor guard ur home? da line under each one says what it does in every arm mode",
        "introHazard": "smoke, leak n CO sensors usually ping u any time instead of sounding da burglar alarm",
        "notify": "just tell me, any time",
        "notifyHelp": "never sounds da alarm. tells {{group}} every time it triggers, armed or not",
        "none": "no zone",
        "noneHelp": "not a good idea: da sensor counts in every arm mode, w that mode's own entry delay",
        "noneWarning": "w no zone this sensor is active in every arm mode: {{summary}}",
        "suggested": "i like this one",
        "noTargets": "nobodys in {{group}} yet, so da notifs go nowhere! add a phone in lil notifs pls",
        "noAlarmType": "buttons n remotes never sound da alarm. use them in lil routines"
      },
      "test": {
        "sensorAlertsOn": "sensor alerts were off, i turned them on so u get told about danger",
        "trigger": {
          "stateful": "now open n close it once. RUBISE shows it here when i hear it",
          "moment": "now trigger it once. RUBISE shows it here when i hear it"
        },
        "triggerMany": "trigger each sensor once. they get a lil tick when RUBISE hears them",
        "received": "got it: {{state}}",
        "message": "a msg",
        "waiting": "waiting for da sensor…",
        "policyNotify": "tells {{group}} any time n never sounds da alarm",
        "policyDelay": "{{mode}}: u have {{seconds}} s to disarm b4 da alarm sounds!",
        "policyInstant": "{{mode}}: da alarm sounds right away!",
        "policyOff": "ignored when armed: {{modes}}"
      },
      "healthParts": {
        "availability": "online/offline",
        "battery": "battery",
        "tamper": "tamper",
        "signal": "signal",
        "none": "none"
      },
      "loadingDevices": "reading da Zigbee2MQTT list…",
      "noDevices": "no Zigbee2MQTT sensors i can use",
      "importIntro": "pick da sensors to add. i set up da state field, open/closed values, if theyre online n battery for u",
      "done": "{{count}} sensor(s) added yay",
      "errors": {
        "generic": "couldnt set up da MQTT sensor T_T",
        "nameRequired": "need a name pls",
        "idFormat": "sensor ID can only have lowercase letters, numbers n underscores pls",
        "noActiveValue": "didnt catch what it says when its triggered",
        "nothingSelected": "pick at least one gadget pls",
        "mqtt_unavailable": "da MQTT bridge isnt running. turn it on in MQTT Manager first pls",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT didnt answer. check da base topic n if Zigbee2MQTT is running",
        "invalid_base_topic": "that base topic doesnt work",
        "topic_required": "type a topic to listen to pls",
        "topic_too_broad": "that topic would listen to da whole broker! use a smaller one pls",
        "invalid_topic": "that topic doesnt work",
        "binding_overlap": "another sensor already uses this topic n value",
        "sensor_id_exists": "a sensor w this ID is already here",
        "unknown_preset": "idk this kinda gadget",
        "ha_mqtt_not_set_up": "Home Assistants MQTT integration isnt set up. add it in Settings → Devices & services first pls",
        "broker_disconnected": "Home Assistant isnt connected to da MQTT broker. check da broker n da MQTT integration",
        "mqtt_bridge_off": "MQTT sensor input is off. turn it on first pls",
        "unknown_zone": "that zone is gone. pick another one pls",
        "invalid_protection": "pick how da sensor should guard ur home pls"
      }
    },
    "mqttManager": {
      "title": "MQTT magic",
      "subtitle": "share ur alarm state, safe commands, sensor events, bindings n discovery thru MQTT, if u want",
      "getStarted": {
        "title": "start w MQTT sensors hihi",
        "description": "a few lil steps from no MQTT to sensors that guard ur home",
        "status": {
          "haMqtt": "Home Assistants MQTT integration isnt set up",
          "broker": "broker is disconnected"
        },
        "steps": {
          "haMqtt": "Home Assistant MQTT integration",
          "broker": "connected to da MQTT broker",
          "input": "MQTT sensor input is on",
          "sensors": "MQTT sensors added: {{count}}",
          "zones": "sensors w a zone: {{count}} of {{total}}"
        },
        "help": {
          "haMqtt": "add da MQTT integration in Settings → Devices & services",
          "broker": "check if da broker is running n da MQTT integration can log in",
          "input": "turns on da MQTT bridge n da links for each sensor",
          "sensors": "da lil setup listens while u trigger each sensor",
          "zones": "a sensor without a zone counts in every arm mode"
        },
        "fix": {
          "haMqtt": "set up MQTT",
          "broker": "open MQTT settings",
          "zones": "see comfy zones"
        }
      },
      "sensorsTab": {
        "description": "sensors that talk MQTT n how they feel. add some here or in lil sensors",
        "add": "add an MQTT sensor",
        "importZigbee2mqtt": "bring em in from Zigbee2MQTT",
        "inputOff": "MQTT sensor input is off, so i ignore MQTT sensors!",
        "turnOn": "wakey wakey",
        "listTitle": "MQTT sensors",
        "summary": "sensors: {{sensors}} · online: {{online}} · offline: {{offline}} · need a hug: {{attention}}",
        "empty": "no MQTT sensors yet. press add an MQTT sensor",
        "online": "online :3",
        "offline": "offline T_T",
        "silent": "so quiet",
        "tamper": "tamper, rude!",
        "battery": "battery {{value}}%",
        "batteryLow": "low battery {{value}}% T_T",
        "state": "state: {{value}}",
        "lastMessage": "last msg: {{value}}",
        "listen": "listen",
        "edit": "fix up in lil sensors",
        "genericTitle": "big brain: sensor event topic they all share",
        "healthTitle": "how sensors feel",
        "healthHelp": "if MQTT sensors r online, their battery n who went quiet",
        "healthSensors": "MQTT sensors",
        "lowBatteryCount": "low battery",
        "open": "see MQTT sensors"
      },
      "commandsProtocol": {
        "title": "how commands look",
        "help": "pick what da command topic takes",
        "strict": "strict (RUBISE)",
        "compatible": "compat",
        "strictHelp": "every arm or disarm needs a request ID n a time it runs out. repeated or late msgs get a no. use this for ur own automations n RUBISE gadgets",
        "compatibleHelp": "takes what normal MQTT alarm keypads send: plain ARM_AWAY or DISARM, or JSON with command n code. use this for Home Assistant's MQTT alarm panel, Alarmo style keypads n wall tablets",
        "compatibleRisk": "anyone who can send to this topic can try commands! disarm always needs a code in this mode n wrong codes count for da PIN lockout. protect ur broker w a username n password pls",
        "payloadNames": "command names (leave empty for da normal ones)",
        "actions": {
          "arm_away": "arm away",
          "arm_home": "arm home",
          "arm_night": "arm night",
          "arm_vacation": "arm vacation",
          "arm_custom_bypass": "arm custom bypass",
          "disarm": "disarm pls"
        },
        "haExample": "Home Assistant MQTT alarm panel",
        "shellExample": "command line test",
        "stateNames": "state names on da state topic",
        "stateNamesHelp": "leave it empty to use Home Assistant's state names (armed_away, disarmed…). only set one if ur keypad wants another name",
        "disarmNeedsCode": "in compat mode u always need a code to disarm"
      },
      "modern": {
        "summary": "MQTT in a nutshell",
        "section": "MQTT Manager page",
        "subscriptions": "subscriptions",
        "attention": "needs a hug",
        "overviewDescription": "see how da bridge feels, what goes out, what comes in n if its safe",
        "bridgeHealth": "how da bridge feels",
        "bridgeHealthHelp": "if Home Assistant MQTT is there n how RUBISE is connected rn",
        "outbound": "what goes out",
        "outboundHelp": "da states n events RUBISE shares",
        "inbound": "what comes in",
        "inboundHelp": "commands, sensor events, links n key readers RUBISE listens to",
        "security": "how safe it is",
        "securityHelp": "da big safety stuff n optional discovery",
        "attentionHelp": "settings or other stuff that could need a hug",
        "noAttention": "no MQTT warnings, phew",
        "publishingDescription": "pick which RUBISE states n events go out n what happens w retained ones",
        "commandsDescription": "control da alarm w an MQTT command topic u trust. it still checks if its allowed",
        "sensorsDescription": "get sensor events n look after da MQTT state binding of each sensor",
        "tagReadersDescription": "look after MQTT credential readers u trust. i never show da credential values",
        "discoveryDescription": "share Home Assistant MQTT Discovery entities if u want n pick which managed sensors",
        "advancedDescription": "see da schema, topics n safe example payloads",
        "schemaHelp": "da RUBISE MQTT schema rn n all da topics u set",
        "editReader": "fix up reader",
        "collapseReader": "tuck reader settings away"
      },
      "sections": {
        "overview": "home sweet home",
        "publishing": "what it shares",
        "commands": "commands",
        "sensors": "lil sensors",
        "tagReaders": "tag readers",
        "diagnostics": "nerdy bits owo",
        "discovery": "discovery",
        "advanced": "big brain",
        "help": "help :3"
      },
      "fields": {
        "securityEvents": "share security events",
        "integrationEvents": "share integration events",
        "schema": "MQTT schema",
        "topicSummary": "topics in a nutshell",
        "commandExample": "command example",
        "sensorEventExample": "sensor event example"
      },
      "warnings": {
        "mqttUnavailable": "to use MQTT, set up Home Assistants MQTT integration w a broker, then press reload MQTT bridge here",
        "commandTopicEnabled": "MQTT commands can control da alarm! only use this w a broker n network u trust",
        "commandsWithoutPin": "commands w/o a PIN r less safe. ask for a PIN unless u really trust whos sending",
        "disarmWithoutPin": "disarm w/o a PIN isnt safe unless u totally trust ur broker n network!",
        "genericSensorEvents": "generic MQTT sensor events go into da normal alarm sensors",
        "unknownSensors": "MQTT sensors idk r allowed. check their names n IDs carefully pls",
        "autoPromoteSensors": "auto adopt can make managed sensors from new MQTT IDs",
        "retainEvents": "retained events can confuse whoevers listening, so usually keep it off",
        "discoveryEnabled": "MQTT discovery is big brain n might make twins in this Home Assistant"
      },
      "actions": {
        "openMqttManager": "see MQTT magic",
        "openSensors": "set up sensor bindings in lil sensors"
      },
      "status": {
        "bridge": "MQTT bridge",
        "baseTopic": "base topic",
        "stateTopic": "state topic",
        "commandTopic": "command topic",
        "genericSensorTopic": "generic sensor topic",
        "sensorBindings": "sensor bindings",
        "discovery": "discovery",
        "reloaded": "asked da MQTT bridge to reload",
        "testPublished": "asked MQTT to send a test",
        "discoveryPublished": "asked MQTT to share discovery",
        "discoveryCleared": "asked MQTT to clear discovery"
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
        "actionFailed": "da MQTT thingy failed T_T"
      }
    },
    "alarmCard": {
      "title": "alarm card :3",
      "description": "add da RUBISE card resource, copy dashboard templates n set backup looks for cards w barely any settings",
      "sections": {
        "appearance": {
          "title": "backup card looks",
          "description": "how da RUBISE alarm card looks on ur dashboards"
        },
        "content": {
          "title": "backup dashboard stuff",
          "description": "pick how much sensor stuff da card shows"
        },
        "keypad": {
          "title": "backup keypad n PIN",
          "description": "how da card asks for a PIN n shows it"
        },
        "setup": {
          "title": "smart card setup",
          "description": "add da card resource n see how to do it by hand"
        },
        "manual": {
          "title": "do it by hand",
          "description": "copy da resource URL or card YAML if u wanna set it up urself"
        }
      },
      "setupGuidance": {
        "title": "how to set it up",
        "description": "add da resource, restart or reload Home Assistant, then add n set up each RUBISE card in da dashboard card editor",
        "perCard": "every card can have its own layout, size, colors, keypad n sensor stuff",
        "globalFallback": "these global settings r only backups. what a card says itself wins"
      },
      "templates": {
        "title": "card templates",
        "description": "copy starter YAML for different dashboards",
        "standard": "normal dashboard card",
        "mobile": "smol phone card",
        "wall": "tablet / wall panel card",
        "monitor": "sensor watching card",
        "compatibility": "compat card",
        "copy": "copy YAML",
        "copied": "copied hihi"
      },
      "everyday": {
        "description": "da usual for every RUBISE card. a card can change it in its dashboard editor"
      },
      "globalFallback": {
        "title": "global backup settings",
        "description": "only used if a RUBISE card doesnt say its own. set up each card in da dashboard editor so every screen can be different",
        "advanced": "big brain backup settings"
      },
      "smartSetup": {
        "title": "Smart RUBISE Home Alarm Card",
        "description": "add da RUBISE card resource, then restart or reload Home Assistant b4 u put da card on ur dashboard hihi",
        "resource": {
          "title": "card resource",
          "register": "add da Smart Card resource",
          "check": "peek at da resource",
          "installed": "its here yay",
          "missing": "lost it T_T",
          "reloadRequired": "added yay",
          "manualRequired": "u gotta do it by hand, sowwy",
          "unknown": "idk owo",
          "registered": "added yay",
          "refreshNotice": "added yay! now restart or reload Home Assistant b4 adding da RUBISE card in da dashboard editor",
          "reloadNotice": "restart or reload Home Assistant b4 adding da RUBISE card in da dashboard editor pls",
          "refreshHelp": "if u dont see da card in da card picker, restart or reload Home Assistant n open da dashboard editor again",
          "refreshButton": "reload Home Assistant",
          "refreshConfirm": "reload Home Assistant now? unsaved dashboard edits might go poof T_T"
        },
        "suggestions": {
          "title": "lil ideas for u",
          "expert": {
            "title": "big brain",
            "description": "add da card resource, then stick da card on any dashboard urself, ur so smart"
          },
          "recommended": {
            "title": "my fav :3",
            "description": "make da RUBISE smart card ur main one, pls pls! add da resource, then put da card on Overview urself. if u only want one card u can hide or remove da default Home Assistant one hehe"
          },
          "compatibility": {
            "title": "both, theyre friends",
            "description": "keep da default Home Assistant alarm card n put da RUBISE smart card right next to it, holding hands"
          }
        },
        "manual": {
          "title": "do it by hand",
          "subtitle": "resource URL n example YAML for big brain ppl",
          "resourceUrl": "resource URL",
          "resourceType": "resource type",
          "module": "JavaScript module",
          "cardYaml": "card YAML",
          "copyResource": "copy da resource URL",
          "copyYaml": "copy da card YAML",
          "copied": "copied hihi"
        }
      },
      "header": {
        "title": "alarm card :3",
        "description": "add da RUBISE card resource, restart or reload Home Assistant, then add n dress up each RUBISE card in da dashboard card editor",
        "guidance": "every card can have its own lil layout, size, vibe, keypad n sensors. what u pick on da card wins hihi"
      }
    },
    "notificationDependencyHealth": {
      "notifications": "{{count}} notif routes r missing gadgets that left. bring them back or change da routes",
      "sos": "{{count}} SOS or trusted gadget links r missing gadgets that left! security power needs a new yes by hand",
      "recipes": "{{count}} smart arm notif or quick arm links r missing gadgets that left",
      "action": "see gadgets that left",
      "sos_one": "{{count}} SOS or trusted gadget link is missing a gadget that left! security power needs a new yes by hand"
    }
  },
  "history": {
    "title": "alarm history",
    "subtitle": "what happened · sensor wiggles · replay",
    "panelFailed": "da alarm history panel didnt load T_T",
    "loading": "loading...",
    "failedToLoad": "couldnt load T_T",
    "failedToLoadData": "couldnt load da data T_T",
    "retry": "try again pls",
    "refresh": "freshen up",
    "csvLabel": "CSV",
    "exportCsv": "export CSV",
    "print": "print it",
    "choosePrint": "pick what to print",
    "theme": "da vibe",
    "appearance": "make me cute",
    "navigation": "history pages",
    "search": "search history",
    "searchPlaceholder": "find names, actions, sensors, modes n how it went",
    "colorMode": "light n dark mode",
    "themeFamily": "pretty colors",
    "eventColors": "event colors",
    "appearancePreview": {
      "title": "how it would look",
      "alarm": "triggers da alarm",
      "sensor": "sensor wiggles",
      "user": "bestie did smth"
    },
    "appearanceDescriptions": {
      "family": "changes panels, borders, accents, charts n buttons, but events still mean da same",
      "semantic": "alarm, sensor n bestie each keep their own color so u know right away what it is",
      "themed": "uses ur colors for events, but labels, icons n text stay easy to read"
    },
    "eventColorModes": {
      "semantic": "keep category colors",
      "themed": "match my colors"
    },
    "noDataTitle": "nothing here yet",
    "noDataDetail": "stuff shows up here when u use ur alarm",
    "newActivity": "smth new happened owo",
    "dismiss": "shoo",
    "tabs": {
      "timeline": "timeline",
      "timelineShort": "time",
      "alarms": "alarms",
      "alarmsShort": "alrm",
      "sensors": "lil sensors",
      "sensorsShort": "sens",
      "users": "besties",
      "usersShort": "bestie",
      "heatmap": "heatmap",
      "heatmapShort": "hot hot",
      "maintenance": "needs some care",
      "maintenanceShort": "care"
    },
    "date": {
      "today": "today"
    },
    "common": {
      "unknown": "idk owo",
      "unknownMode": "idk da mode",
      "unknownSensor": "idk da sensor",
      "unknownAction": "idk da action",
      "eventSingular": "{{count}} event",
      "eventPlural": "{{count}} events",
      "triggerSingular": "{{count}} trigger",
      "triggerPlural": "{{count}} triggers",
      "itemSingular": "{{count}} match",
      "itemPlural": "{{count}} matches",
      "itemForDaySingular": "{{count}} match for this day",
      "itemForDayPlural": "{{count}} matches for this day",
      "noEvents": "nothing happened, zzz"
    },
    "themes": {
      "light": "light",
      "dark": "dark",
      "system": "brainy stuff"
    },
    "themeFamilies": {
      "current": "colors rn",
      "blue": "blue / usual",
      "noir": "noir",
      "red": "red",
      "gold": "gold",
      "green": "green",
      "pink": "pink hihi",
      "barebones": "barebones"
    },
    "modes": {
      "disarmed": "disarmed, so chill",
      "armed_home": "home",
      "armed_away": "away",
      "armed_night": "night",
      "armed_vacation": "vacation",
      "armed_custom_bypass": "custom bypass",
      "triggered": "TRIGGERED!! >_<",
      "pending": "waiting owo",
      "arming": "arming, hold on..."
    },
    "contexts": {
      "instant": "instant, zoom",
      "triggered": "TRIGGERED!! >_<"
    },
    "results": {
      "success": "yay it worked",
      "failure": "failed",
      "blocked": "blocked",
      "warn": "warning",
      "cancelled": "cancelled"
    },
    "actions": {
      "arm_home": "arm home :3",
      "arm_away": "arm away, byee",
      "arm_night": "arm night, zzz",
      "arm_vacation": "arm vacation, yay",
      "arm_custom_bypass": "arm custom bypass",
      "disarm": "disarm pls",
      "set_pin": "set a PIN",
      "set_delays": "set delays",
      "failed_pin": "wrong PIN",
      "locked_out": "system locked out",
      "locked": "rejected (system locked)",
      "command_pin_cancelled": "PIN cancelled, nvm",
      "history_purge_recoverable": "history deleted",
      "history_cleanup": "history tidied up",
      "history_restore": "history is back",
      "history_recovery_deleted": "recovery snapshot deleted",
      "history_settings_update": "history settings changed",
      "armed_with_open_sensors": "armed w open sensors",
      "entry_delay_started": "entry delay started, hurry!!",
      "configuration_updated": "settings changed",
      "configuration_auto_configured": "sensor set itself up",
      "configuration_created": "made a setting",
      "configuration_deleted": "deleted a setting",
      "tag_run": "tag booped"
    },
    "timeline": {
      "filters": {
        "trigger": "triggers da alarm",
        "trigger_event": "triggered sensor",
        "sensor": "sensor event",
        "user": "arm / disarm",
        "system": "brainy stuff"
      },
      "types": {
        "trigger": "alarm trigger",
        "trigger_event": "triggered sensor",
        "sensor": "sensor event",
        "user": "bestie did smth",
        "system": "system event"
      },
      "openCalendar": "open calendar",
      "calendar": "calendar",
      "noMatchingEvents": "nothing matches da filters",
      "replay": "replay",
      "session": "session",
      "details": {
        "mode": "mode",
        "sensor": "sensor",
        "events": "events",
        "closed": "closed, comfy",
        "zone": "zone",
        "context": "context",
        "id": "ID",
        "type": "type",
        "event": "what happened",
        "state": "state",
        "time": "time",
        "user": "bestie",
        "action": "action",
        "result": "how it went",
        "details": "details"
      }
    },
    "alarms": {
      "noTriggers": "no alarm triggers yet, phew",
      "noSubEvents": "nothing smaller happened"
    },
    "sensors": {
      "noActivity": "no sensors wiggled yet"
    },
    "users": {
      "noActivity": "besties havent done anything yet",
      "correctPinLockout": "right PIN - but still locked out",
      "failedAttemptBefore": "{{count}} wrong try b4 da right code",
      "failedAttemptsBefore": "{{count}} wrong tries b4 da right code",
      "timestamp": "when",
      "userId": "bestie ID",
      "details": "details",
      "pinEntered": "PIN they typed",
      "digits": "{{count}} digits",
      "note": "note",
      "validPinRejected": "da PIN was right but da system is locked out, so i said no",
      "unknown": "idk owo",
      "pinFailures": "wrong PINs",
      "episode": "episode {{number}}",
      "attemptSingular": "{{count}} try",
      "attemptPlural": "{{count}} tries",
      "lockedDuration": "locked {{duration}}",
      "noLockout": "no lockout",
      "failedAttempts": "wrong tries",
      "systemLocked": "system locked",
      "duringLockout": "during lockout",
      "correctPin": "right PIN",
      "accessRejected": "didnt let them in",
      "correctPinBadge": "RIGHT PIN"
    },
    "heatmap": {
      "noData": "no sensor data for da heatmap yet",
      "activeSensors": "active lil sensors",
      "activeInRange": "active in this time",
      "events": "events",
      "anomalies": "anomalies",
      "trackedAnalytics": "stats im keeping",
      "hiddenRows": "rows im hiding",
      "days": "{{count}} days",
      "sensor": "sensor",
      "showAllAnalytics": "show all da stats rows",
      "showAllAnalyticsHelp": "show tracked sensors too, even if they did nothing in this time",
      "hide": "hide",
      "hideFromHeatmap": "hide from da heatmap",
      "noActivityInRange": "no sensors wiggled in da last {{days}} days. use \"show all da stats rows\" to see older ones",
      "eventSingular": "{{count}} event",
      "eventPlural": "{{count}} events",
      "noEvents": "nothing happened",
      "anomaly": "anomaly",
      "status": {
        "current": "here now",
        "inactive": "zzz",
        "removed": "removed",
        "history_only": "just history",
        "analytics_only": "just stats",
        "hidden": "hiding"
      },
      "lastSeen": "last seen",
      "avgInterval": "usually every",
      "samples": "samples",
      "pattern": "pattern",
      "activeDays": "active days",
      "totalEvents": "all events",
      "stateBreakdown": "states",
      "lessThanOneDay": "< 1 day",
      "avgDays": "{{count}} days",
      "inRange": "{{count}} in this time"
    },
    "maintenance": {
      "title": "look after history",
      "description": "tidy up old stuff, pick how long to keep it n undo latest tidying. da timeline is still da main place for history",
      "adminPin": "admin PIN",
      "adminPinAction": "admin PIN for protected stuff",
      "adminPinActionHelp": "needed to save settings, clean up, purge history u can see or restore snapshots. just peeking doesnt need a PIN",
      "pinRequired": "type an admin PIN to do this pls",
      "retention": {
        "title": "how long to keep stuff",
        "description": "pick how long RUBISE keeps history n recovery snapshots. its always 30 days or more, but security events can stay forever w -1",
        "security": "keep security events for (days)",
        "foreverHint": "use -1 to keep security events forever. anything else is 30 days or more",
        "minimumHelp": "at least 30 days",
        "sensorActivity": "keep sensor activity for (days)",
        "heatmap": "keep heatmap stats for (days)",
        "recovery": "can undo deleting for (days)",
        "recoveryHelp": "at least 30 days. recovery snapshots go away with this rule, u cant delete them by hand here",
        "flushInterval": "save history every (secs)",
        "flushIntervalHelp": "2-60 seconds, default 10. if da power goes out u could lose info history that wasnt saved yet. security counters n receipts get saved right away",
        "mergeInterval": "merge history every (mins)",
        "mergeIntervalHelp": "1-1440 minutes, default 15. da journal still saves while merging",
        "rfLearningHelp": "these times r for RF learning too. cleaning old history doesnt delete RF training data"
      },
      "heatmapDisplay": {
        "title": "how da heatmap looks",
        "description": "pick which rows show in da heatmap. no history or sensor stats get deleted",
        "explanation": "da heatmap shows sensors that wiggled in da time u picked. hidden rows r only hidden, history n stats stay til theyre too old",
        "analyticsRetentionHelp": "how long we keep heatmap stats is up to da rule above, not da 7/14/30 day view",
        "hiddenTitle": "hidden heatmap rows",
        "hiddenEmpty": "not hiding any rows",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "show it again"
      },
      "counts": {
        "visibleEvents": "events u can see",
        "alarmTriggers": "alarm triggers",
        "sensorActivity": "sensor wiggles",
        "sensorProfiles": "sensor profiles",
        "internalDiagnostics": "inside diagnostics",
        "visible_events": "events u can see",
        "activity_days": "days w activity",
        "activity_events": "activity events",
        "user_activity_days": "days besties did smth",
        "user_events": "bestie events",
        "alarm_triggers": "alarm triggers",
        "alarm_trigger_events": "trigger events",
        "sensor_stats": "sensor profiles",
        "activity_sessions": "activity sessions",
        "heatmap_analytics": "heatmap stats",
        "security_events": "security events"
      },
      "scopes": {
        "sensorActivity": "sensor wiggles",
        "sensorActivityHelp": "takes old sensor activity out of da timeline n sensors",
        "heatmapAnalytics": "heatmap stats",
        "heatmapAnalyticsHelp": "takes old sensor stats out of da heatmap",
        "securityEvents": "security events",
        "securityEventsHelp": "has alarm triggers n user/admin records in it. only use it if u really mean to"
      },
      "cleanup": {
        "title": "tidy up helper",
        "description": "see old stuff b4 it goes. i make a recovery snapshot b4 deleting anything",
        "olderThan": "delete stuff older than (days)",
        "olderThanHelp": "at least 14 days. peek first to see exactly what goes away pls",
        "securityWarning": "security history matters for audits! only add it if u really wanna delete old alarm n bestie records",
        "confirmSecurity": "i get it, this deletes security events too",
        "fullWarning": "this would delete ALL da history u can see! only do it if u really mean it",
        "confirmFull": "i get it, this deletes all da history i can see"
      },
      "purge": {
        "title": "delete, but u can undo",
        "description": "clears da history u see right away n keeps a recovery snapshot for a while",
        "warning": "hides all da history right away! i keep a recovery snapshot for a bit so u can bring it back here",
        "confirm": "i get it, this clears da history now",
        "confirmHelp": "da recovery snapshot stays til da retention rule says bye",
        "quotaTitle": "how many times a month",
        "quotaHelp": "{{remaining}} of {{limit}} purges u can undo left for {{month}}",
        "quotaBlocked": "no more deleting this month, u hit da limit. try again next month"
      },
      "preview": {
        "title": "preview",
        "cutoff": "{{total}} thing(s) older than {{days}} days would go",
        "total": "{{total}} thing(s) would go"
      },
      "recovery": {
        "title": "recovery snapshots",
        "description": "i make a snapshot b4 deleting or tidying up n they go away by themselves",
        "snapshotTitle": "snapshot {{id}}",
        "created": "made {{time}}",
        "expires": "goes away {{time}}",
        "additiveHelp": "restoring only adds: it puts da old rows back in history n never replaces newer ones",
        "retentionManagedHelp": "snapshots only go away with da retention rule, not from here",
        "empty": "no recovery snapshots yet"
      },
      "actions": {
        "saveSettings": "save how long to keep",
        "previewCleanup": "peek at da tidy up",
        "runCleanup": "tidy up now",
        "previewPurge": "peek at what gets deleted",
        "purgeVisible": "delete da history i see",
        "restoreSnapshot": "put da snapshot back",
        "restoreMerge": "put back n mix",
        "restoreReplace": "put back n replace",
        "deleteSnapshot": "yeet da snapshot"
      },
      "messages": {
        "settingsSaved": "history settings saved yay",
        "purgeComplete": "history deleted, but u can still get it back",
        "cleanupComplete": "history is all tidy yay",
        "restoreComplete": "recovery snapshot is back yay",
        "snapshotDeleted": "recovery snapshot gone, bye bye",
        "heatmapSensorUnhidden": "heatmap row is back"
      },
      "errors": {
        "noHass": "da Home Assistant API isnt ready yet",
        "loadFailed": "couldnt load da history care stuff T_T",
        "saveFailed": "couldnt save history settings T_T",
        "previewFailed": "couldnt peek at that T_T",
        "purgeFailed": "couldnt delete da history T_T",
        "cleanupFailed": "couldnt tidy up T_T",
        "restoreFailed": "couldnt put da recovery snapshot back T_T",
        "deleteFailed": "couldnt delete da recovery snapshot T_T",
        "heatmapDisplayFailed": "couldnt change da heatmap looks T_T"
      }
    },
    "calendar": {
      "previousMonth": "month b4",
      "nextMonth": "month after",
      "close": "bye bye",
      "latest": "newest",
      "activeDaySingular": "smth happened on {{count}} day this month",
      "activeDayPlural": "smth happened on {{count}} days this month",
      "noActivityThisMonth": "nothing happened this month, zzz",
      "jumpHere": "{{date}} - go here",
      "weekdays": {
        "su": "su",
        "mo": "mo",
        "tu": "tu",
        "we": "we",
        "th": "th",
        "fr": "fr",
        "sa": "sa",
        "mon": "mon",
        "tue": "tue",
        "wed": "wed",
        "thu": "thu",
        "fri": "fri",
        "sat": "sat",
        "sun": "sun"
      }
    },
    "replay": {
      "title": "replay mode",
      "stop": "stop",
      "noEvents": "nothing to replay"
    },
    "printDialog": {
      "title": "print {{title}}",
      "description": "pick da days n kinds of stuff b4 i make da print preview",
      "allDays": "all days",
      "latest7": "last 7 days",
      "latest30": "last 30 days",
      "clearDays": "no days",
      "allTypes": "all {{type}}",
      "clearTypes": "no {{type}}",
      "daysHelp": "keep just da days u really want on paper",
      "typesHelp": "only keep da kinds of rows this report needs",
      "noFilters": "this page has no print filters, so i print all of it",
      "cancel": "nvm hehe",
      "print": "print it",
      "defaultRecentNote": "just da last 7 days so its quick. pick all days if u want everything",
      "allRowsSummary": "every row on this page",
      "allDaysSummary": "all days",
      "allTypesSummary": "all kinds",
      "unableToPrepare": "couldnt get da print filters ready T_T",
      "printFailed": "couldnt print T_T",
      "noDataForView": "nothing here to show",
      "documentTitle": "alarm history - {{title}}",
      "eventLog": "RUBISE Home Alarm, what happened",
      "printed": "printed {{time}}",
      "rows": "rows: {{count}}",
      "footer": "made by da RUBISE Home Alarm history panel"
    },
    "printDatasets": {
      "timeline": "timeline",
      "alarms": "alarms",
      "sensors": "lil sensors",
      "users": "besties",
      "heatmap": "heatmap ({{days}} days)",
      "days": "days",
      "itemTypes": "kinds of stuff",
      "timelineItemTypes": "timeline kinds",
      "alarmItemTypes": "alarm kinds",
      "sensorEventTypes": "sensor event kinds",
      "userActionTypes": "bestie action kinds",
      "daysColumns": "days / columns",
      "sensorStatus": "how sensors r",
      "triggerSummary": "triggers in a nutshell",
      "anomalySensors": "sensors acting weird",
      "activeSensors": "active lil sensors",
      "idleSensors": "sleepy sensors",
      "statusAnomaly": "anomaly",
      "statusActive": "awake n happy",
      "statusIdle": "chillin"
    },
    "csv": {
      "ts": "when",
      "type": "type",
      "title": "title",
      "start": "start",
      "mode": "mode",
      "initialSensor": "first sensor",
      "eventTs": "when it happened",
      "eventSensor": "which sensor",
      "zone": "zone",
      "context": "context",
      "day": "day",
      "sensorId": "sensor ID",
      "sensorName": "sensor name",
      "sensorType": "sensor type",
      "event": "what happened",
      "state": "state",
      "userId": "bestie ID",
      "userName": "bestie name",
      "action": "action",
      "result": "how it went",
      "details": "details",
      "time": "time",
      "sensor": "sensor",
      "id": "ID",
      "total": "all together",
      "lastSeen": "last seen",
      "status": "how it feels"
    }
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 nuuu alarm triggered!!",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_triggered_actionable": {
      "title": "🚨 nuuu alarm triggered!!",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "entry_delay_started": {
      "title": "entry delay started, hurry!!",
      "message": "psst {{sensor_name}} opened while {{alarm_state_label}}! disarm within {{remaining_text}} or im gonna scream!!"
    },
    "entry_delay_started_actionable": {
      "title": "entry delay started, hurry!!",
      "message": "psst {{sensor_name}} opened while {{alarm_state_label}}! disarm within {{remaining_text}} or im gonna scream!!"
    },
    "alarm_armed": {
      "title": "🔒 alarm armed, im on guard :3",
      "message": "mood: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 alarm armed, im on guard :3",
      "message": "{{user_name}} armed da alarm hihi · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 alarm disarmed, yay",
      "message": "system disarmed, nap time zzz"
    },
    "alarm_disarmed_by": {
      "title": "🔓 alarm disarmed, yay",
      "message": "{{user_name}} disarmed da alarm, haii"
    },
    "failed_pin": {
      "title": "⚠️ hey!! wrong PIN",
      "message": "someone sus might be trying to get in 0.o"
    },
    "locked_out": {
      "title": "🔒 system locked, hmph",
      "message": "too many tries!! im locked for {{lockout_text}} hmph"
    },
    "sos_triggered": {
      "title": "SOS / Duress alert!! help!!",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS emergency active!! help pls!!",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS emergency active!! help pls!!",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "okii disarmed hihi",
      "message": "u disarmed da alarm right from da notif, so smart"
    },
    "alarm_action_disarm_rejected": {
      "title": "nuu it didnt disarm!!",
      "message": "i couldnt disarm da alarm from da notif T_T"
    },
    "entry_delay_action_disarm_accepted": {
      "title": "entry delay disarmed, phew",
      "message": "phew, da entry delay is disarmed. welcome home :3"
    },
    "entry_delay_action_disarm_rejected": {
      "title": "nuu entry delay didnt disarm!!",
      "message": "i couldnt disarm da entry delay from da notif T_T hurry!!"
    },
    "sos_action_clear_accepted": {
      "title": "SOS cleared, phew",
      "message": "da SOS incident is cleared, big hugs"
    },
    "sos_action_clear_rejected": {
      "title": "nuu SOS didnt clear!!",
      "message": "i couldnt clear da SOS incident T_T"
    },
    "sos_action_acknowledge_accepted": {
      "title": "someone saw da SOS :3",
      "message": "someone saw da SOS! clear it when da emergency is over n everyones ok"
    },
    "sos_action_acknowledge_rejected": {
      "title": "nuu couldnt mark da SOS as seen!!",
      "message": "da SOS incident couldnt be acknowledged T_T"
    },
    "notification_action_expired": {
      "title": "too slow hehe, it expired",
      "message": "this lil no-PIN button got too old. open RUBISE Home Alarm n see whats up rn"
    },
    "notification_action_no_longer_applies": {
      "title": "this button doesnt work anymore",
      "message": "stuff changed since this notif, so da button doesnt match da alarm or incident anymore"
    },
    "phone_departure_quick_arm_prompt": {
      "title": "quick arm?? pretty pls",
      "message": "{{departure_entity_name}} left home, byee! tap to arm in {{mode_label}} :3"
    },
    "smart_arm_confirmation": {
      "title": "arm da alarm? :3",
      "message": "{{rule_name}} wants to arm in {{mode_label}} :3"
    },
    "phone_departure_arm_success": {
      "title": "yay alarm armed {{mode_label}}",
      "message": "armed by phone departure at {{time}} after {{departure_subjects}} left. miss u alr"
    },
    "phone_departure_arm_blocked": {
      "title": "uh ohh i didnt arm",
      "message": "im already armed in {{current_mode}} silly! disarm n arm me again to switch"
    },
    "phone_departure_arm_failed": {
      "title": "nuu departure arming failed!!",
      "message": "couldnt arm {{mode_label}} after u left T_T bc {{reason_label}}"
    },
    "phone_departure_arm_skipped": {
      "title": "skipped da departure arming",
      "message": "{{profile_name}} didnt ask me to arm, bc {{reason_label}}"
    },
    "arm_request_already_armed": {
      "title": "uh ohh i didnt arm",
      "message": "im already armed in {{current_mode}} silly! disarm n arm me again to switch"
    },
    "sensor_anomaly": {
      "title": "⚠️ a sensor is too quiet",
      "message": "{{sensor}} hasnt talked to me in {{days}} days T_T"
    },
    "sensor_offline": {
      "title": "📴 sensor ran away",
      "message": "{{sensor}} is offline n wont talk to me T_T"
    },
    "sensor_battery_low": {
      "title": "🪫 low battery, so sleepy",
      "message": "{{sensor}} battery is low n hungry, feed it pls T_T"
    },
    "sensor_tamper": {
      "title": "⚠️ sensor tamper, hey!!",
      "message": "someones messing w {{sensor}}!! so rude"
    },
    "sensor_alert": {
      "title": "⚠️ boop, sensor alert",
      "message": "{{sensor}} noticed smth owo"
    },
    "sensor_alert_open": {
      "title": "⚠️ boop, sensor alert",
      "message": "{{sensor_name}} was opened owo"
    },
    "sensor_alert_motion": {
      "title": "⚠️ boop, sensor alert",
      "message": "{{sensor_name}} saw smth moving owo"
    },
    "sensor_alert_water": {
      "title": "⚠️ boop, sensor alert",
      "message": "oh nuu {{sensor_name}} detected water!!"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ boop, sensor alert",
      "message": "hey hey!! {{sensor_name}} detected smoke!!"
    },
    "sensor_alert_gas": {
      "title": "⚠️ boop, sensor alert",
      "message": "hey hey!! {{sensor_name}} detected gas!!"
    },
    "sensor_alert_test": {
      "title": "🧪 just a lil test hihi",
      "message": "testing {{rule_name}} hihi. da alarm was not triggered, promise"
    },
    "alarm_still_active": {
      "title": "🚨 alarm still active!! >_<",
      "message": "da alarm has been active for {{duration_text}}!! come look pls"
    },
    "alarm_still_triggered_reminder": {
      "title": "alarm still triggered!! >_<",
      "message": "still triggered after {{duration_text}}!! last one was {{sensor}}, pls go look"
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "alarm still triggered!! >_<",
      "message": "still triggered after {{duration_text}}!! last one was {{sensor}}, pls go look"
    },
    "alarm_escalation": {
      "title": "alarm escalation!! >_<",
      "message": "da alarm is still active after {{duration_text}}!! someone help pls"
    },
    "sos_still_active_reminder": {
      "title": "SOS incident still active!!",
      "message": "incident {{incident_id}} has been active for {{duration_text}}!! pls check on them"
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS incident still active!!",
      "message": "incident {{incident_id}} has been active for {{duration_text}}!! pls check on them"
    },
    "duress_still_active_reminder": {
      "title": "SOS incident still active!!",
      "message": "incident {{incident_id}} has been active for {{duration_text}}!! pls check on them"
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS incident still active!!",
      "message": "incident {{incident_id}} has been active for {{duration_text}}!! pls check on them"
    },
    "sos_escalation": {
      "title": "SOS escalation!! help pls",
      "message": "an SOS / Duress incident is still active after {{duration_text}}!! pls help"
    },
    "duress_escalation": {
      "title": "SOS escalation!! help pls",
      "message": "an SOS / Duress incident is still active after {{duration_text}}!! pls help"
    },
    "alarm_action_silence_accepted": {
      "title": "shhh siren is quiet now",
      "message": "siren is silenced shh, but da alarm is still triggered!!"
    },
    "alarm_action_silence_rejected": {
      "title": "nuu siren is still loud!!",
      "message": "i couldnt silence da siren from da notif T_T my ears"
    },
    "armed_with_open_sensors": {
      "title": "⚠️ armed but smth is open, uh ohh",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "how big am i",
        "description": "make da home sweet home alarm card fit ur dashboard, tablet or wall panel",
        "custom": "my own size",
        "percent": "{{value}}%"
      },
      "sos": {
        "title": "SOS / Duress on da card",
        "description": "how da Smart Alarm Card shows emergencies. silent duress stays super secret unless u turn it on",
        "showSosIncidents": {
          "label": "show SOS incidents",
          "description": "show SOS n loud panic on da card so ppl can help"
        },
        "showDuressIncidents": {
          "label": "show duress incidents",
          "description": "show silent duress on this card. keep it off if other ppl can peek at ur dashboard!"
        },
        "showButton": {
          "label": "show da SOS button",
          "description": "adds an SOS button u hold to confirm. its napping at first so u dont panic by accident hehe"
        },
        "holdSeconds": {
          "label": "how long to hold SOS",
          "description": "how long u gotta hold da SOS button b4 i ask if ur sure"
        },
        "showAcknowledge": {
          "label": "show da \"i saw it\" button",
          "description": "lets da card say \"i saw it\" on incidents, if da backend says ok"
        },
        "showClear": {
          "label": "show da clear button",
          "description": "lets da card clear incidents, if da backend says ok"
        }
      }
    },
    "editor": {
      "size": "how big am i",
      "custom": "ur way",
      "customSize": "my own size",
      "theme": "da vibe",
      "matchThemeElements": "match buttons to da vibe",
      "themeGlow": "sparkly glow",
      "everyday": "everyday stuff",
      "appearance": "make me cute",
      "changed": "changed hehe",
      "showHeaderIcon": "show da lil icon on top",
      "pinTakeoverEnabled": "PIN confirm screen",
      "pinTakeoverTimeout": "PIN confirm timeout",
      "keypadButtonSize": "how big r da buttons",
      "keypadDensity": "how squished r da buttons",
      "advancedKeypad": "keypad thingies",
      "keypadMode": "how da keypad acts",
      "activeSensorLimit": "how many active sensors",
      "recentActivityLimit": "how many recent things",
      "general": "general stuff",
      "entity": "entity",
      "name": "name me :3",
      "content": "whats inside",
      "keypadPin": "keypad n PIN",
      "feedback": "lil reactions"
    },
    "keypad": {
      "size": {
        "auto": "u pick",
        "small": "smol",
        "medium": "medium",
        "large": "big boi",
        "xl": "absolute unit",
        "custom": "ur way"
      },
      "density": {
        "compact": "super squished",
        "balanced": "just right",
        "comfortable": "so comfy"
      }
    },
    "takeover": {
      "title": "r u sure? :3",
      "prompt": "gimme a good PIN pls to {{action}} :3",
      "cancel": "nvm hehe",
      "ok": "okii",
      "timeout": "poof in {{seconds}}s",
      "accepted": "okii did it hihi",
      "cancelled": "PIN cancelled, nvm",
      "expired": "too slow hehe, PIN timed out",
      "invalidPin": "nuu wrong PIN",
      "lockedOut": "locked out, oopsie",
      "commandRejected": "nuh uh, command rejected"
    },
    "layouts": {
      "monitorLabel": "lil sensor watch",
      "recentCount": "{{count}} recent"
    },
    "sos": {
      "title": "SOS incident active!! help",
      "duressTitle": "emergency incident active!! help",
      "active": "awake n happy",
      "acknowledged": "i saw it",
      "activeFor": "active for {{time}} T_T",
      "source": "from {{source}}",
      "acknowledge": "i saw it",
      "acknowledgeWithPin": "i saw it, w PIN",
      "clear": "poof",
      "clearWithPin": "clear w PIN",
      "acknowledgeCommand": "say i saw da SOS incident",
      "clearCommand": "clear da SOS incident",
      "noActiveIncident": "no SOS rn, everyones safe uwu",
      "button": "SOS",
      "buttonAria": "hold to start an SOS emergency",
      "buttonHold": "hold {{seconds}}s pls",
      "behaviors": {
        "silent_duress": "silent duress shh",
        "silent_disarm": "silent duress shh",
        "loud_panic": "loud panic, AAA",
        "incident_only": "just an incident",
        "trigger_alarm": "trigger da alarm",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "credentialAuth": {
      "ready": "haii {{user}}!! ur in :3",
      "nextAction": "ur next arm or disarm will use this lil credential"
    },
    "status": {
      "lastActivityLabel": "last lil thing:",
      "lastActivityShortLabel": "last:"
    },
    "more": {
      "showAll": "gimme all",
      "back": "go back",
      "close": "bye bye",
      "recentActivityTitle": "whats been going on",
      "activeSensorsTitle": "active lil sensors",
      "count": "{{count}} lil things"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "when stuff happened",
        "elapsed": "how long ago",
        "clock": "tick tock time",
        "both": "both pls"
      },
      "moreViewMode": {
        "label": "where da extra stuff opens",
        "takeover": "on da card",
        "dialog": "lil popup"
      },
      "iconUrl": {
        "label": "ur own cute icon URL",
        "description": "gimme a link to a cute pic! if it wont load u get da RUBISE logo"
      },
      "hiddenAction": {
        "title": "super secret move",
        "enabled": "turn on da secret move",
        "description": "a sneaky lil hidden gesture for emergency/SOS, so nobody sees an SOS button shhh",
        "gesture": "gesture",
        "gestures": {
          "disabled": "napping",
          "cornerTopLeft": "hold da top left corner",
          "cornerTopRight": "hold da top right corner",
          "cornerBottomLeft": "hold da bottom left corner",
          "cornerBottomRight": "hold da bottom right corner",
          "holdDisarm": "hold da disarm button",
          "holdPinButton": "hold a keypad button"
        },
        "holdSeconds": "how long to hold it",
        "pinButton": "which keypad button",
        "confirm": "ask me first pls",
        "disarmWarning": "psst if disarm opens da PIN screen, pick a keypad button gesture too, just in case!"
      }
    },
    "hiddenAction": {
      "ready": "ready when u r :3",
      "confirm": "yis do it!",
      "cancel": "nvm hehe",
      "sent": "sent it, whoosh",
      "failed": "nuu that didnt work",
      "prompt": "r u sure? confirm or cancel pls"
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Smart RUBISE Home Alarm Card",
      "description": "add da RUBISE card resource, then restart or reload Home Assistant b4 u put da card on ur dashboard hihi",
      "resource": {
        "title": "card resource",
        "register": "add da Smart Card resource",
        "check": "peek at da resource",
        "installed": "its here yay",
        "missing": "lost it T_T",
        "reloadRequired": "added yay",
        "manualRequired": "u gotta do it by hand, sowwy",
        "unknown": "idk owo",
        "registered": "added yay",
        "refreshNotice": "added yay! now restart or reload Home Assistant b4 adding da RUBISE card in da dashboard editor",
        "reloadNotice": "restart or reload Home Assistant b4 adding da RUBISE card in da dashboard editor pls",
        "refreshHelp": "if u dont see da card in da card picker, restart or reload Home Assistant n open da dashboard editor again",
        "refreshButton": "reload Home Assistant",
        "refreshConfirm": "reload Home Assistant now? unsaved dashboard edits might go poof T_T"
      },
      "suggestions": {
        "title": "lil ideas for u",
        "expert": {
          "title": "big brain",
          "description": "add da card resource, then stick da card on any dashboard urself, ur so smart"
        },
        "recommended": {
          "title": "my fav :3",
          "description": "make da RUBISE smart card ur main one, pls pls! add da resource, then put da card on Overview urself. if u only want one card u can hide or remove da default Home Assistant one hehe"
        },
        "compatibility": {
          "title": "both, theyre friends",
          "description": "keep da default Home Assistant alarm card n put da RUBISE smart card right next to it, holding hands"
        }
      },
      "manual": {
        "title": "do it by hand",
        "subtitle": "resource URL n example YAML for big brain ppl",
        "resourceUrl": "resource URL",
        "resourceType": "resource type",
        "module": "JavaScript module",
        "cardYaml": "card YAML",
        "copyResource": "copy da resource URL",
        "copyYaml": "copy da card YAML",
        "copied": "copied hihi"
      }
    },
    "header": {
      "title": "alarm card :3",
      "description": "add da RUBISE card resource, restart or reload Home Assistant, then add n dress up each RUBISE card in da dashboard card editor",
      "guidance": "every card can have its own lil layout, size, vibe, keypad n sensors. what u pick on da card wins hihi"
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
      "capacityUsage": "storage {used}; recovery {recovery}; free {free}",
      "capacityForecast": "journal grows {daily}/day; {days} days til da reserve (w/o tidying up)",
      "capacityWarning": "storage might hit its journal reserve within 7 days!",
      "pendingMutations": "waiting {count}; about {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "da export fits da import limits yay",
      "importWarning": "da export is close to or over da import limits, or idk if it fits",
      "importNearLimit": "da export fits but its almost too chonky to import",
      "importIncompatible": "da export doesnt fit da import limits or schema rn",
      "importUnknown": "idk if da export fits bc i dont know da HTTP limit"
    }
  }
};
