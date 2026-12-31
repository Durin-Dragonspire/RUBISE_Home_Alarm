export default {
  "meta": {
    "id": "sv",
    "label": "Swedish",
    "nativeLabel": "Svenska",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "RUBISE Home Alarm-panelen kunde inte läsas in."
    },
    "tabs": {
      "overview": "Översikt",
      "users": "Användare",
      "modes": "Lägen",
      "zones": "Zoner",
      "sensors": "Sensorer",
      "rfBridge": "RF Bridge",
      "devices": "Enheter",
      "recipes": "Recept",
      "esphomeManager": "ESPHome-hanterare",
      "notifications": "Aviseringar",
      "sensorAlerts": "Sensoraviseringar",
      "system": "System",
      "mqttManager": "MQTT-hanterare",
      "help": {
        "overview": "Aktuell larmstatus och konfigurationssammanfattning.",
        "users": "PIN-koder, roller och behörigheter.",
        "modes": "Larmlägenas beteende.",
        "zones": "Sensorgrupper och områden.",
        "sensors": "Hanterade larmsensorer.",
        "sensorAlerts": "Aviseringsregler per sensor.",
        "notifications": "Aviseringsenheter, grupper och regler.",
        "recipes": "Larmutlösta åtgärder och scheman.",
        "devices": "Hitta Home Assistant-entiteter.",
        "mqttManager": "MQTT-brygga och upptäckt.",
        "rfBridge": "Ihopparning och diagnostik för integrerade RF-sensorer.",
        "esphomeManager": "ESPHome-enheter och YAML-byggare.",
        "system": "Globala inställningar.",
        "alarmCard": "Anpassa larmkortet på kontrollpanelen och konfigurationshjälpen.",
        "sos": "Tyst tvång, panikkällor och nödincidenter."
      },
      "alarmCard": "Larmkort",
      "sos": "SOS / Tvång"
    },
    "common": {
      "actions": "Åtgärder",
      "add": "Lägg till",
      "adding": "Lägger till...",
      "advancedMode": "Avancerat läge",
      "alarm": "Larm",
      "all": "Alla",
      "apply": "Verkställ",
      "available": "tillgänglig",
      "bindings": "koppling(ar)",
      "cancel": "Avbryt",
      "close": "Stäng",
      "change": "Ändra",
      "clear": "Rensa",
      "confirm": "Bekräfta",
      "conflict": "Inställningarna har ändrats på annat håll. Uppdatera och granska innan du sparar.",
      "continue": "Fortsätt",
      "copy": "Kopiera",
      "copied": "kopierad",
      "delete": "Ta bort",
      "disable": "Inaktivera",
      "diagnostics": "Diagnostik",
      "disabled": "inaktiverad",
      "duplicate": "Duplicera",
      "edit": "Redigera",
      "enable": "Aktivera",
      "enabled": "aktiverad",
      "error": "Fel",
      "export": "Exportera",
      "import": "Importera",
      "inactive": "Inaktiv",
      "active": "Aktiv",
      "id": "ID",
      "language": "Språk",
      "loading": "Läser in",
      "managed": "Hanterad",
      "no": "Nej",
      "never": "aldrig",
      "none": "Ingen",
      "refresh": "Uppdatera",
      "reload": "Läs in igen",
      "remove": "Ta bort",
      "replace": "Ersätt",
      "retry": "Försök igen",
      "reset": "Återställ",
      "resetStats": "Nollställ statistik",
      "save": "Spara",
      "saved": "Sparad",
      "saving": "Sparar...",
      "search": "Sök",
      "settings": "Inställningar",
      "showAll": "Visa alla ({{count}})",
      "showAll_one": "Visa alla ({{count}})",
      "showLess": "Visa färre",
      "unavailable": "otillgänglig",
      "unknown": "Okänd",
      "unsaved": "Osparad",
      "validate": "Validera",
      "yes": "Ja",
      "states": {
        "disarmed": "Avlarmat",
        "armed_home": "Larmat hemma",
        "armed_away": "Larmat borta",
        "armed_night": "Larmat natt",
        "armed_vacation": "Larmat semester",
        "armed_custom_bypass": "Larmat med anpassad förbikoppling",
        "arming_home": "Larmar hemma",
        "arming_away": "Larmar borta",
        "arming": "Larmar",
        "pending": "Väntar",
        "triggered": "Utlöst",
        "sos_triggered": "SOS / Tvång utlöst",
        "sos_cleared": "SOS / Tvång avslutat"
      },
      "print": "Skriv ut",
      "deleteConfirm": "Ta bort {{name}}?",
      "help": "Hjälp",
      "enabledLabel": "Aktiverad",
      "disabledLabel": "Inaktiverad",
      "typeToConfirm": "Skriv frasen för att bekräfta",
      "ok": "OK",
      "hide": "Dölj"
    },
    "errors": {
      "unexpected": "Ett oväntat fel inträffade",
      "loadConfig": "Det gick inte att läsa in konfigurationen",
      "panelSectionFailed": "Panelavsnittet kunde inte läsas in",
      "saveFailed": "Det gick inte att spara",
      "adminPinRequired": "Administratörs-PIN krävs för den här ändringen",
      "reloadFailed": "Omläsningen misslyckades",
      "actionFailed": "Åtgärden misslyckades",
      "sectionFailedToLoad": "Panelavsnittet kunde inte läsas in",
      "sectionFailedToRender": "Panelavsnittet kunde inte renderas",
      "configReloadFailed": "Omläsning av konfigurationen misslyckades",
      "retry": "Försök igen",
      "reloadPanel": "Läs in panelen igen",
      "resumeRecovered": "Panelen återhämtades efter att webbläsaren återupptogs",
      "activeTabUnavailable": "Det aktiva avsnittet är inte längre tillgängligt",
      "adminPinTitle": "Bekräfta med administratörs-PIN",
      "admin_pin_required": "Administratörs-PIN krävs för den här ändringen",
      "transitionRecovered": {
        "title": "Larmövergången återställdes",
        "message": "Den föregående påslagsåtgärden slutfördes inte och larmet återfördes till Avlarmat."
      },
      "adminPinNotEntered": "Inte sparat. Den här ändringen kräver en administratörs-PIN.",
      "adminPinWrong": "Inte sparat. Administratörs-PIN-koden är fel.",
      "door_side_unknown": "RUBISE hörde inte dörren tydligt. Öppna eller stäng den en gång och svara igen.",
      "integrated_rf_bridge_disabled": "RF Bridge är avstängd. Slå på den i RF Bridge-inställningarna.",
      "notifications_disabled": "Aviseringar är avstängda. Slå på dem under Aviseringar.",
      "notification_device_disabled": "Den här enheten tar inte emot RUBISE-larm ännu. Aktivera den först.",
      "no_enabled_notification_targets": "Ingen enhet är aktiverad för aviseringar ännu.",
      "pin_already_in_use": "Den här PIN-koden används redan. Välj en annan.",
      "invalid_pin_format": "En PIN-kod har 4 till 10 siffror."
    },
    "overview": {
      "currentState": "Aktuellt tillstånd",
      "armDisarm": "Larma på / av",
      "dashboards": "Kontrollpanel",
      "enterPin": "Ange PIN",
      "pinRequired": "PIN krävs",
      "submit": "Skicka",
      "cancelAction": "Avbryt",
      "noActiveZones": "Inga aktiva zoner",
      "sensorsOnline": "Sensorer online",
      "zonesCovered": "Täckta zoner",
      "recentActivity": "Senaste aktivitet",
      "cards": {
        "notificationTargets": "Aviseringsmål",
        "sensorSummary": "Sensorsammanfattning",
        "systemSetup": "Systemkonfiguration",
        "automationSummary": "Automationssammanfattning",
        "companionTargets": "Aviseringsmål för Companion",
        "cameras": "Hanterade kameror"
      },
      "metrics": {
        "enabled": "Aktiverad",
        "available": "Tillgänglig",
        "unavailable": "Otillgänglig",
        "total": "Totalt",
        "managed": "Hanterade",
        "known": "Kända",
        "alerts": "Aviseringar",
        "armModes": "Larmlägen",
        "visibleZones": "Synliga zoner",
        "admins": "Administratörer",
        "otherUsers": "Övriga användare",
        "alarmActions": "Larmåtgärder",
        "inputAdapters": "Ingångsadaptrar",
        "schedules": "Scheman",
        "targets": "Mål",
        "alertRules": "Aviseringsregler",
        "users": "Användare",
        "reactions": "Reaktioner",
        "actionSchedules": "Åtgärdsscheman",
        "vacationSchedules": "Semesterscheman",
        "alarmSchedules": "Larmscheman",
        "paired": "Ihopparade",
        "warnings": "Varningar",
        "bursts": "Skurar",
        "runtime": "Körning",
        "devices": "Enheter",
        "panels": "Paneler"
      },
      "status": {
        "allTargetsReachable": "Alla aktiverade mål kan nås",
        "noEnabledTargets": "Inga aktiverade aviseringsmål",
        "noActiveSensorAlerts": "Inga aktiva sensoraviseringar",
        "historyPanelEnabled": "Historikpanelen aktiverad",
        "historyPanelDisabled": "Historikpanelen inaktiverad",
        "noAutomationRecipes": "Inga konfigurerade automationsrecept",
        "moreUnavailable": "{{count}} fler otillgängliga",
        "moreUnavailable_one": "{{count}} till otillgänglig",
        "armModesEnabled": "{{count}} larmlägen aktiverade",
        "armModesEnabled_one": "{{count}} larmläge aktiverat",
        "usersGuests": "{{users}} användare, {{guests}} gäster",
        "reactionsSchedules": "{{reactions}} reaktioner, {{schedules}} scheman",
        "targetsCount": "{{count}} mål",
        "targetsCount_one": "{{count}} mål",
        "knownSensorsCount": "{{count}} kända sensorer",
        "knownSensorsCount_one": "{{count}} känd sensor",
        "sensorAlertsCount": "{{count}} sensoraviseringar",
        "sensorAlertsCount_one": "{{count}} sensoravisering",
        "actionTargetsCount": "{{count}} åtgärdsmål",
        "actionTargetsCount_one": "{{count}} åtgärdsmål"
      },
      "hero": {
        "title": "Aktuell larmstatus",
        "description": "Översikten är en hälso- och navigeringspanel. Använd det smarta larmkortet för att larma på och av.",
        "ready": "Redo",
        "protected": "Skyddat",
        "pending": "Larmar eller väntar",
        "triggered": "Larmet utlöst",
        "triggeredBy": "Utlöst av {{sensor}}",
        "exitDelay": "Utgångsfördröjning: {{seconds}} s",
        "entryDelay": "Ingångsfördröjning: {{seconds}} s",
        "waiting": "Väntar på uppdatering",
        "lastActivity": "Senaste aktivitet: {{sensor}} · {{time}}",
        "noActivity": "Ingen sensoraktivitet nyligen"
      },
      "actions": {
        "openAlarmCard": "Öppna larmkort",
        "openHistory": "Öppna Historik",
        "enableHistory": "Aktivera Historik",
        "openNotifications": "Öppna Aviseringar",
        "openSensors": "Öppna Sensorer",
        "openSensorAlerts": "Öppna Sensoraviseringar",
        "openSystem": "Öppna System",
        "openUsers": "Öppna Användare",
        "openRecipes": "Öppna Recept",
        "openRfBridge": "Öppna RF Bridge",
        "openEspHome": "Öppna ESPHome-hanteraren"
      },
      "tones": {
        "ok": "OK",
        "info": "Info",
        "warn": "Kräver åtgärd",
        "critical": "Kritisk",
        "neutral": "Status"
      },
      "health": {
        "title": "Systemhälsa",
        "description": "Kompakta statuskort för RUBISE Home Alarms viktigaste delsystem.",
        "notifications": {
          "title": "Aviseringsmål",
          "ok": "Alla aktiverade mål kan nås",
          "unavailable": "{{count}} mål otillgängliga",
          "unavailable_one": "{{count}} mål otillgängligt",
          "disabled": "Aviseringar inaktiverade"
        },
        "sensors": {
          "title": "Sensorsammanfattning",
          "ok": "Inga aktiva sensorer rapporterade",
          "active": "{{count}} aktiva sensorer",
          "active_one": "{{count}} aktiv sensor"
        },
        "system": {
          "title": "Systemkonfiguration",
          "ok": "Grundkonfigurationen ser redo ut",
          "historyOff": "Historikpanelen inaktiverad"
        },
        "automation": {
          "title": "Automationssammanfattning",
          "summary": "{{reactions}} reaktioner · {{schedules}} scheman",
          "invalid": "{{count}} ogiltiga scheman",
          "invalid_one": "{{count}} ogiltigt schema"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "Körning aktiv",
          "enabled": "Aktiverad, väntar på aktivitet",
          "disabled": "Den integrerade RF Bridge är inaktiverad"
        },
        "esphome": {
          "title": "ESPHome-hanterare",
          "summary": "{{count}} hanterade enheter",
          "summary_one": "{{count}} hanterad enhet",
          "empty": "Inga hanterade enheter"
        }
      },
      "attention": {
        "title": "Kräver åtgärd",
        "description": "Åtgärdbara punkter med tydlig orsak och påverkan.",
        "notificationsDisabled": {
          "title": "Aviseringar är inaktiverade",
          "description": "RUBISE är konfigurerat att inte skicka aviseringar.",
          "reason": "Den globala Aviseringsbrytaren är av.",
          "impact": "Larm-, SOS- och sensoraviseringshändelser kan fortfarande registreras, men ingen får avisering via konfigurerade mål."
        },
        "noNotificationTargets": {
          "title": "Inga aviseringsmål har konfigurerats",
          "description": "Det finns ingen mottagare för aviseringsleverans.",
          "reason": "Ingen mobilapp, notify-tjänst eller anpassat händelsemål är konfigurerat.",
          "impact": "Även om aviseringar är aktiverade har RUBISE ingenstans att skicka larm- eller sensoraviseringsmeddelanden."
        },
        "notificationUnavailable": {
          "title": "{{count}} aviseringsmål otillgängliga",
          "title_one": "{{count}} aviseringsmål otillgängligt",
          "description": "Ett eller flera aktiverade aviseringsmål kan just nu inte nås.",
          "reason": "{{count}} aktiverade mål rapporterar otillgänglighet eller saknad tillgänglighetsinformation.",
          "reason_one": "{{count}} aktiverat mål rapporterar otillgänglighet eller saknad tillgänglighetsinformation.",
          "impact": "Viktiga larm- eller sensoraviseringar kanske inte når alla avsedda enheter eller tjänster."
        },
        "noManagedSensors": {
          "title": "Inga hanterade larmsensorer",
          "description": "Larmet har ingen hanterad sensorförteckning att utvärdera.",
          "reason": "Inga RUBISE-hanterade sensorer har konfigurerats.",
          "impact": "Zoner och larmlägen kan inte skydda hemmet förrän sensorer har lagts till och tilldelats."
        },
        "activeSensors": {
          "title": "{{count}} aktiva sensorer",
          "title_one": "{{count}} aktiv sensor",
          "description": "Sensorer är aktiva medan larmets tillstånd gör dem relevanta.",
          "reason": "Larmet är påslaget, larmar på, väntar eller är utlöst och {{count}} sensorer är aktiva.",
          "reason_one": "Larmet är påslaget, larmar på, väntar eller är utlöst och {{count}} sensor är aktiv.",
          "impact": "Öppna eller aktiva sensorer kan påverka beredskapen, ingångs-/utgångsfördröjningen eller den aktuella utlösarkontexten."
        },
        "sensorAlertsDisabled": {
          "title": "Sensoraviseringar är konfigurerade men inaktiverade",
          "description": "Tysta närvaroaviseringar är konfigurerade men kommer inte att utlösas.",
          "reason": "{{count}} sensoraviseringsregler finns medan funktionen Sensoraviseringar är inaktiverad.",
          "reason_one": "{{count}} sensoraviseringsregel finns medan funktionen Sensoraviseringar är inaktiverad.",
          "impact": "Huvudlarmet är oförändrat, men de här regler som bara aviserar skickar ingen avisering när matchande sensorer eller zoner blir aktiva."
        },
        "historyDisabled": {
          "title": "Historikpanelen inaktiverad",
          "description": "Den detaljerade inbyggda Historikpanelen är inte registrerad.",
          "reason": "Inställningen för larmhistorikpanelen är av.",
          "impact": "Översikten kan fortfarande visa en kort sammanfattning av senaste aktivitet, men detaljerade tidslinjer, uppspelning, värmekartor och exporter är inte tillgängliga från sidofältet."
        },
        "noAdmins": {
          "title": "Inga administratörsanvändare konfigurerade",
          "description": "Ingen RUBISE-användare har just nu administratörsrollen.",
          "reason": "Användarlistan har noll användare med administratörsrollen.",
          "impact": "Hanterings- och återställningsflöden kan bli oklara eftersom åtgärder som kräver administratör behöver ett administratörskonto."
        },
        "invalidSchedules": {
          "title": "{{count}} ogiltiga scheman",
          "title_one": "{{count}} ogiltigt schema",
          "description": "Vissa scheman i Recept kunde inte registreras av schemaläggaren.",
          "reason": "{{count}} scheman har ogiltig tid, dag, åtgärd eller säkerhetskonfiguration.",
          "reason_one": "{{count}} schema har ogiltig tid, dag, åtgärd eller säkerhetskonfiguration.",
          "impact": "Dessa scheman körs inte förrän konfigurationen har rättats."
        },
        "noNextRun": {
          "title": "{{count}} scheman har ingen nästa körning",
          "title_one": "{{count}} schema har ingen nästa körning",
          "description": "Vissa aktiverade scheman är för närvarande inte beräknade att köras igen.",
          "reason": "{{count}} scheman är aktiverade men saknar framtida körtid.",
          "reason_one": "{{count}} schema är aktiverat men saknar framtida körtid.",
          "impact": "Schemat kan med flit vara utanför omfånget, eller så kan dess dagar, tid, åtgärder eller lägesbegränsningar behöva justeras."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge inaktiverad med ihopparade sensorer",
          "description": "Ihopparade RF-sensorer finns, men den integrerade RF Bridge-körningen är av.",
          "reason": "RF Bridge har ihopparade sensorer lagrade medan integrerad RF-inmatning är inaktiverad.",
          "impact": "Lagrade RF-sensordefinitioner finns kvar, men levande RF-aktivitet bearbetas inte via den integrerade bryggan."
        },
        "rfWarnings": {
          "title": "{{count}} RF Bridge-varningar",
          "title_one": "{{count}} RF Bridge-varning",
          "description": "RF Bridge-diagnostiken hittade varningsgrupper som kan behöva granskas.",
          "reason": "{{count}} RF Bridge-varningsgrupper rapporteras just nu.",
          "reason_one": "{{count}} RF Bridge-varningsgrupp rapporteras just nu.",
          "impact": "Vissa RF-sensorer kan ha problem med mappning, igenkänning, undertryckning eller utlösbarhet."
        },
        "esphomeWarnings": {
          "title": "{{count}} ESPHome-varningar",
          "title_one": "{{count}} ESPHome-varning",
          "description": "ESPHome-hanteraren har genererade varningar eller varningar på enhetsnivå.",
          "reason": "{{count}} ESPHome-varningar rapporteras just nu.",
          "reason_one": "{{count}} ESPHome-varning rapporteras just nu.",
          "impact": "Genererade paneler eller hanterade moduler kan fortfarande fungera, men deras konfiguration bör granskas innan du förlitar dig på dem."
        },
        "labels": {
          "reason": "Orsak:",
          "impact": "Varför det spelar roll:"
        },
        "dismiss": "Avfärda",
        "dismissAria": "Avfärda {{title}}",
        "showDismissed": "Visa avfärdade ({{count}})",
        "showDismissed_one": "Visa avfärdade ({{count}})",
        "dismissedDescription": "Aktuella meddelanden är avfärdade. De kommer tillbaka om det relaterade hälsotillståndet ändras.",
        "notificationRuleNoRecipients": {
          "title": "”{{rule}}” aviserar ingen",
          "description": "Den här aviseringen är på, men ingen av dess grupper har en aktiverad telefon eller ett aktiverat mål.",
          "reason": "Alla grupper i den här regeln är tomma, eller så är deras enheter inaktiverade eller inte tilldelade en administratör.",
          "impact": "När det här inträffar registrerar RUBISE det, men ingen får någon avisering. Lägg till en enhet i gruppen eller välj en annan grupp."
        }
      },
      "registry": {
        "description": "Aktuell driftshälsa från delade backend-kontroller. Friska valfria system hålls kompakta.",
        "openConfiguration": "Granska konfigurationen",
        "healthySystems": "Friska system ({{count}})",
        "healthySystems_one": "Friska system ({{count}})",
        "loading": "Systemhälsan läses in.",
        "states": {
          "healthy": "OK",
          "informational": "Information",
          "degraded": "Kräver åtgärd",
          "critical": "Kritisk",
          "unknown": "Okänd",
          "disabled": "Inaktiverad",
          "not_configured": "Inte konfigurerad"
        },
        "categories": {
          "core_protection": "Grundskydd",
          "communications": "Kommunikation",
          "automation": "Automation",
          "integrity": "Integritet och underhåll"
        },
        "providers": {
          "alarm_runtime": "Larmkörning",
          "protection_coverage": "Skyddstäckning",
          "sensors": "Sensorer",
          "credentials_access": "Behörigheter och åtkomst",
          "notifications": "Aviseringsleverans",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "Recept och scheman",
          "sensor_alerts": "Sensoraviseringar",
          "storage": "Lagringshälsa",
          "backup_recovery": "Säkerhetskopiering och återställning",
          "sos_duress": "SOS / Tvång",
          "capability_registry": "Larmåtgärder",
          "guided_test": "Guidat larmtest",
          "phone_departure": "Telefonavresa",
          "history_retention": "Historiklagring",
          "configuration_sync": "Konfigurationssynkronisering",
          "cameras": "Kameror"
        },
        "summary": {
          "sos": "SOS-incident aktiv: {{active}}",
          "phoneDeparture": "{{rules}} smarta påslagsregler; {{profiles}} platsprofiler",
          "capabilities": "{{targets}} registrerade mål; {{unavailable}} otillgängliga",
          "sync": "Konfigurationsrevision {{revision}} är synkroniserad",
          "history": "Historiklagring: {{days}} dagar",
          "guidedTest": "Status för guidat test: {{status}}",
          "alarmRuntime": "Aktuellt tillstånd: {{state}}",
          "protection": "{{modes}} aktiverade lägen skyddar {{sensors}} sensorer",
          "sensors": "{{enabled}} aktiverade; {{unavailable}} otillgängliga",
          "notifications": "{{available}} av {{eligible}} aktiverade mål kan nås",
          "mqtt": "{{subscriptions}} aktiva prenumerationer",
          "rfBridge": "{{paired}} ihopparade sensorer; körning aktiv: {{runtime}}",
          "esphome": "{{enabled}} aktiverade enheter; {{unavailable}} otillgängliga; {{unknown}} väntar på liveläge",
          "recipes": "{{active}} aktiva automationer; {{invalid}} ogiltiga",
          "sensorAlerts": "{{rules}} regler; {{suspended}} pausade",
          "storage": "Skrivningar till den kanoniska lagringen övervakas",
          "backup": "{{snapshots}} återställningsögonblicksbilder tillgängliga",
          "checkFailed": "Den här hälsokontrollen kunde inte slutföras",
          "unknown": "Hälsan är för närvarande okänd",
          "access": "{{users}} användare; {{admins}} administratörer",
          "cameras": "{{enabled}} kameradetekteringar används; {{unavailable}} otillgängliga",
          "sosClear": "Ingen aktiv SOS-incident · leveransmål: {{targets}}",
          "sosActive": "SOS-incident aktiv · leveransmål: {{targets}}",
          "rfBridgeRunning": "Mottagaren körs · ihopparade sensorer: {{paired}}",
          "rfBridgeStopped": "Mottagaren är stoppad · ihopparade sensorer: {{paired}}"
        },
        "metrics": {
          "needs_review": "Behöver granskas",
          "active_incident": "Aktiv incident",
          "delivery_targets": "Leveransmål",
          "profiles": "Profiler",
          "targets": "Mål",
          "revision": "Revision",
          "retention_days": "Lagringsdagar",
          "active_session": "Aktiv session",
          "state": "Tillstånd",
          "transition": "Övergång",
          "enabled_modes": "Aktiverade lägen",
          "protected_sensors": "Skyddade sensorer",
          "zones": "Zoner",
          "enabled": "Aktiverad",
          "unavailable": "Otillgänglig",
          "active": "Aktiv",
          "users": "Användare",
          "admins": "Administratörer",
          "reachable": "Nåbara",
          "needs_attention": "Kräver åtgärd",
          "unknown": "Okänd",
          "subscriptions": "Prenumerationer",
          "available": "Tillgänglig",
          "paired": "Ihopparade",
          "runtime": "Körning",
          "warnings": "Varningar",
          "invalid": "Ogiltiga",
          "rules": "Regler",
          "suspended": "Pausade",
          "write_failures": "Skrivfel",
          "blocked": "Blockerade skrivningar",
          "recovery_snapshots": "Återställningsögonblicksbilder",
          "history_pending": "Historik som väntar på att sparas",
          "oldest_unsaved_seconds": "Äldsta osparade ändring",
          "unmerged_bytes": "Historik som ännu inte slagits samman",
          "merge_failures": "Sammanslagningsfel",
          "cleanup_backlog": "Rensningsbacklog",
          "rf_pending": "RF-inlärning som väntar på att sparas",
          "rf_unmerged_bytes": "RF-inlärning som ännu inte slagits samman",
          "rf_commit_ms": "Senaste RF-sparningstid",
          "rf_cleanup_backlog": "RF-rensningsbacklog",
          "pending_mutation_estimated_bytes": "Storlek på osparade ändringar",
          "pending_mutation_count": "Osparade ändringar",
          "capacity_warning": "Lite diskutrymme",
          "capacity_available": "Diskkontrollen fungerar",
          "recovery_archive_bytes": "Storlek på återställningsarkiv"
        },
        "issues": {
          "guidedTest": {
            "title": "Det senaste guidade testet behöver granskas",
            "description": "{{count}} testpunkter misslyckades eller behöver granskas av en administratör.",
            "description_one": "{{count}} testpunkt misslyckades eller behöver granskas av en administratör.",
            "impact": "Skyddet bör inte anses fullt verifierat förrän de testpunkterna har åtgärdats."
          },
          "alarmUnavailable": {
            "title": "Larmkörningen är otillgänglig",
            "description": "Den primära larmentiteten är inte inläst just nu.",
            "impact": "Larmtillståndet och säkerhetsåtgärderna går inte att lita på förrän körningen har återhämtat sig."
          },
          "transition": {
            "title": "Larmövergången behöver granskas",
            "description": "Övergångsdiagnostiken rapporterar ett inkonsekvent eller misslyckat övervakningstillstånd.",
            "impact": "En ingångs- eller utgångsfördröjning kanske inte slutförs som förväntat."
          },
          "noModes": {
            "title": "Inga larmlägen är aktiverade",
            "description": "Skyddet kan inte slås på eftersom alla larmlägen är inaktiverade.",
            "impact": "Hemmet har inget användbart påslaget skyddsläge."
          },
          "sensorsUnavailable": {
            "title": "{{count}} aktiverade sensorer är otillgängliga",
            "title_one": "{{count}} aktiverad sensor är otillgänglig",
            "description": "Konfigurerade skyddssensorer saknas eller är otillgängliga i Home Assistant.",
            "impact": "Berörda områden rapporterar kanske inte intrångsaktivitet."
          },
          "notificationTarget": {
            "title": "Ett aviseringsmål behöver åtgärdas",
            "description": "Det aktiverade målet är just nu otillgängligt ({{reason}}).",
            "impact": "Larm- eller SOS-meddelanden som dirigeras till det här målet kanske inte kommer fram."
          },
          "mqtt": {
            "title": "MQTT är aktiverat men otillgängligt",
            "description": "MQTT-bryggan kan just nu inte använda Home Assistants MQTT-integration.",
            "impact": "Konfigurerade MQTT-ingångar och -utgångar kan sluta uppdateras."
          },
          "rfRuntime": {
            "title": "RF Bridge-körningen är inaktiv",
            "description": "Den integrerade RF Bridge är aktiverad men ingen körning är aktiv.",
            "impact": "Aktivitet från ihopparade RF-sensorer når kanske inte larmet."
          },
          "esphome": {
            "title": "{{name}} är otillgänglig",
            "description": "RUBISE kan inte bekräfta att den här enheten fungerar. En fungerande enhet hör av sig minst en gång i minuten, och inget har kommit på sistone. Home Assistant kan ändå visa den som tillgänglig.",
            "impact": "Den här panelen eller modulen kanske inte tar emot eller skickar larmuppdateringar."
          },
          "sensorAlerts": {
            "title": "Sensoraviseringsregler behöver åtgärdas manuellt",
            "description": "{{count}} regler har förlorat aviseringsberoenden som inte kan återställas automatiskt.",
            "description_one": "{{count}} regel har förlorat aviseringsberoenden som inte kan återställas automatiskt.",
            "impact": "Dessa regler levererar inga aviseringar förrän deras mål har granskats."
          },
          "sensorAlertsSuspended": {
            "title": "Sensoraviseringsregler är tillfälligt pausade",
            "description": "{{count}} regler väntar på borttagna aviseringsenheter.",
            "description_one": "{{count}} regel väntar på borttagna aviseringsenheter.",
            "impact": "Dessa regler förblir säkra men kan inte leverera förrän en lämplig väg finns igen."
          },
          "storage": {
            "title": "Skrivningar till den kanoniska lagringen misslyckas",
            "description": "RUBISE upptäckte {{count}} lagringsskrivfel i följd.",
            "description_one": "RUBISE upptäckte {{count}} lagringsskrivfel i följd.",
            "impact": "Konfigurationsändringar kanske inte överlever en omstart; granska lagringshälsan omedelbart."
          },
          "backup": {
            "title": "Säkerhetskopieringsåterställningen misslyckades",
            "description": "Den senaste återställningsjournalen rapporterar en misslyckad återställning eller återgång.",
            "impact": "Konfigurationens integritet måste granskas före nästa återställning."
          },
          "checkFailed": {
            "title": "En systemhälsokontroll misslyckades",
            "description": "Ett delsystem kunde inte beräkna sin aktuella hälsa.",
            "impact": "Övriga hälsoresultat är fortfarande giltiga, men det här delsystemets tillstånd är okänt."
          },
          "history": {
            "title": "Historiklagringen är ogiltig",
            "description": "Larmhistoriken är aktiverad, men dess lagringsperiod är inte giltig.",
            "impact": "Historikrensning eller lagring kan inte fungera förutsägbart förrän inställningen har rättats."
          },
          "sos": {
            "title": "SOS har ingen aviseringsväg",
            "impact": "Nödmeddelanden kan inte levereras förrän en aviseringsväg har återställts.",
            "description": "En SOS- eller tvångsincident är aktiv, men inget aktiverat aviseringsmål är behörigt."
          },
          "capabilities": {
            "title": "Larmåtgärdsmål behöver granskas",
            "description": "{{count}} aktiverade åtgärdsmål är uttryckligen otillgängliga.",
            "description_one": "{{count}} aktiverat åtgärdsmål är uttryckligen otillgängligt.",
            "impact": "Recept eller kontroller som använder de målen kanske inte slutförs."
          },
          "phoneDeparture": {
            "title": "Profiler för Telefonavresa behöver granskas",
            "description": "{{count}} profiler för smart påslag eller plats har ogiltiga beroenden.",
            "description_one": "{{count}} profil för smart påslag eller plats har ogiltiga beroenden.",
            "impact": "Påslag baserat på avresa kanske inte körs förrän dessa profiler har reparerats."
          },
          "cameraDetection": {
            "title": "{{count}} kameradetekteringsingångar är otillgängliga",
            "title_one": "{{count}} kameradetekteringsingång är otillgänglig",
            "impact": "Berörda kameralarm- eller aviseringskanaler kan inte rapportera nya detekteringar.",
            "description": "En konfigurerad kameradetekteringsentitet saknas eller är otillgänglig i Home Assistant."
          },
          "noProtectingSensors": {
            "title": "Ingen sensor skyddar ditt hem",
            "description": "Du har sensorer, men inget aktiverat påslagsläge använder dem.",
            "impact": "Larmet upptäcker ingenting förrän ett läge bevakar en zon med sensorer."
          },
          "sensorAlertsNoPhone": {
            "description": "Aviseringsregler utan mottagare: {{count}}."
          },
          "esphomeFirmware": {
            "title": "{{name}} behöver ny firmware",
            "description": "Firmwaren på den här enheten är för gammal för den här versionen av RUBISE, så inget den skickar kommer fram. Öppna ESPHome-hanterare i RUBISE-panelen, generera enhetens fil igen och flasha den.",
            "impact": "Till dess kan en knappsats eller läsare inte larma på eller av, och ett relä skickar inte vidare sina 433 MHz-sensorer."
          },
          "esphomeRfSensors": {
            "title": "433 MHz-sensorer kan visa ett gammalt läge",
            "description": "Inget relä är bekräftat som fungerande, så RUBISE hör inget från dina 433 MHz-sensorer ({{count}}). Varje sensor fortsätter att visa sitt senaste läge.",
            "impact": "En öppen dörr kan visas som stängd, och de här sensorerna kan inte utlösa larmet."
          }
        },
        "details": "Detaljer ({{count}})",
        "details_one": "Detaljer ({{count}})",
        "noConfigured": "Inga konfigurerade system"
      },
      "activity": {
        "title": "Senaste aktivitet",
        "description": "En lättviktsvy över senaste sensoraktivitet. Öppna Historik för hela händelseloggen.",
        "empty": "Ingen senaste aktivitet är tillgänglig ännu.",
        "unknownTime": "Okänd tid",
        "justNow": "nyss",
        "minutesAgo": "{{count}} min sedan",
        "minutesAgo_one": "{{count}} min sedan",
        "hoursAgo": "{{count}} h sedan",
        "hoursAgo_one": "{{count}} h sedan"
      },
      "quickActions": {
        "title": "Snabbåtgärder",
        "description": "Hoppa till rätt konfigurations- eller hanteringsområde.",
        "sensors": "Sensorer",
        "sensorAlerts": "Sensoraviseringar",
        "notifications": "Aviseringar",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome-hanterare",
        "recipes": "Recept",
        "alarmCard": "Larmkort",
        "history": "Historik",
        "guidedTest": "Kör guidat larmtest"
      }
    },
    "users": {
      "title": "Användare",
      "addUser": "Lägg till användare",
      "editUser": "Redigera användare",
      "name": "Namn",
      "role": "Roll",
      "pin": "PIN",
      "adminPin": "Administratörs-PIN",
      "adminPinAddHelp": "Krävs för att godkänna tillägg av en användare",
      "accountEnabled": "Kontot aktiverat",
      "noUsers": "Inga användare konfigurerade",
      "credentials": "Behörigheter",
      "credentialEnrollment": "Registrering av behörighet",
      "pinLockout": "PIN-spärr",
      "sosDuressMode": "SOS- / Tvångsläge",
      "sosSources": "SOS-källor",
      "rfidTags": "RFID-taggar",
      "fingerprints": "Fingeravtryck",
      "roles": {
        "admin": "Administratör",
        "user": "Användare",
        "guest": "Gäst"
      },
      "errors": {
        "adminPinRequiredAdd": "Administratörs-PIN krävs för att lägga till användare",
        "nameRequired": "Namn krävs",
        "pinRequired": "PIN krävs",
        "pinMin4": "PIN måste vara minst 4 siffror",
        "addFailed": "Det gick inte att lägga till användaren",
        "saveFailed": "Det gick inte att spara användaren",
        "currentAdminPinRequired": "Aktuell administratörs-PIN krävs",
        "newPinRequired": "Ny PIN krävs",
        "pinsDoNotMatch": "PIN-koderna stämmer inte överens",
        "changePinFailed": "Det gick inte att ändra PIN",
        "adminPinRequiredRemove": "Administratörs-PIN krävs för att ta bort användare",
        "removeFailed": "Det gick inte att ta bort användaren",
        "lockoutMaxFailures": "Max antal fel måste vara mellan 1 och 50",
        "lockoutInitial": "Den första spärrtiden måste vara mellan 1 och 86400 sekunder",
        "lockoutMultiplier": "Multiplikatorn måste vara mellan 1 och 100",
        "confirmDefaultSosPin": "Bekräfta standard-SOS-PIN innan du aktiverar SOS",
        "adminPinRequired": "Administratörs-PIN krävs",
        "sosPinMin6": "SOS-PIN måste vara minst 6 siffror",
        "pickManagedSensor": "Välj först en hanterad sensor",
        "managedSensorNotFound": "Hanterad sensor hittades inte",
        "selectManagedPanel": "Välj en hanterad larmpanel",
        "credentialStartFailed": "Det gick inte att starta registreringen",
        "credentialUpdateFailed": "Det gick inte att uppdatera behörigheten",
        "credentialRemoveFailed": "Det gick inte att ta bort behörigheten",
        "credentialCancelFailed": "Det gick inte att avbryta registreringen",
        "fingerprint_slot_in_use": "Ett annat fingeravtryck använder nu den här platsen. Ta bort det här och registrera fingret igen.",
        "enrollment_active": "En annan registrering pågår fortfarande. Avbryt den först eller vänta tills den är klar."
      },
      "lockout": {
        "enable": "Aktivera spärr",
        "enableHelp": "Spärra åtkomst efter upprepade PIN-fel",
        "logFailedAttempts": "Logga misslyckade försök",
        "logFailedAttemptsHelp": "Registrera varje felaktig PIN i aktivitetshistoriken",
        "maxFailures": "Max antal fel före spärr",
        "maxFailuresHelp": "Antal felaktiga PIN-koder i följd som utlöser den första spärren",
        "initialDuration": "Första spärrtid",
        "initialDurationHelp": "Hur länge den första spärren varar",
        "escalationMultiplier": "Upptrappningsmultiplikator",
        "escalationMultiplierHelp": "Varje senare spärr varar så här många gånger längre",
        "units": {
          "failures": "fel",
          "seconds": "sekunder",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "SOS-källor bör vara dedikerade ingångar endast för nödsituationer. När en hanterad sensor används här flyttas den till en dold SOS-zon och undantas från alla vanliga larmlägen.",
        "activeIncident": "Aktiv incident: {{type}} kl. {{time}}",
        "noActiveIncident": "Ingen aktiv SOS-incident",
        "enable": "Aktivera SOS- / Tvångsläge",
        "enableHelp": "Låter tvångs-PIN och konfigurerade källor skapa SOS-incidenter",
        "confirmDefaultPin": "Bekräfta standard-SOS-PIN",
        "confirmDefaultPinHelp": "Krävs innan aktivering medan en nöd-PIN fortfarande har sitt standardvärde.",
        "enablePin": "Aktivera SOS-PIN",
        "enablePinHelp": "Känn igen den dedikerade SOS-PIN för åtgärderna larma på och av",
        "allowDuringLockout": "Tillåt under spärr",
        "allowDuringLockoutHelp": "Låt SOS-PIN och tvångs-PIN fungera under PIN-spärren. Efter 3 felaktiga PIN-koder blockeras alla PIN-koder tills spärren upphör.",
        "pinBehavior": "PIN-beteende",
        "pinBehaviorHelp": "Tyst avlarmning är avsedd för situationer med tvångsavlarmning",
        "sourceBehavior": "Källbeteende",
        "sourceBehaviorHelp": "Fristående SOS lämnar larmets tillstånd oförändrat",
        "silentDisarm": "Tyst avlarmning",
        "standaloneSos": "Fristående SOS",
        "logIncidents": "Logga SOS-incidenter",
        "logIncidentsHelp": "Lagra poster i SOS-granskningsloggen som bara administratörer kan se",
        "requireAdminClear": "Kräv administratörs-PIN för att avsluta",
        "requireAdminClearHelp": "När detta är aktiverat kräver avslutning av en incident en administratörs-PIN",
        "notifyGroupsHelp": "Mål för aviseringsregeln sos_triggered",
        "notifyDevices": "Avisera enheter",
        "notifyDevicesHelp": "Direkta enhetsmål för aviseringsregeln sos_triggered",
        "noEnabledDevices": "Inga aktiverade enheter",
        "noSources": "Inga SOS-källor konfigurerade",
        "sourceMetaManaged": "Hanterad sensor {{id}} - {{summary}}",
        "sourceMetaLegacy": "äldre källa",
        "sourceStatus": "{{summary}} - {{state}}",
        "changePin": "Ändra SOS-PIN",
        "addSource": "Lägg till källa",
        "changePinTitle": "Ändra SOS-PIN",
        "newPin": "Ny SOS-PIN",
        "confirmPin": "Bekräfta SOS-PIN",
        "pinMinHelp": "Minst 6 siffror",
        "clearIncidentTitle": "Avsluta SOS-incident",
        "clearWarning": "Att avsluta SOS kvitterar den aktiva incidenten.",
        "clearAdminDisabled": "Kravet på administratörs-PIN är inaktiverat för avslutande åtgärder.",
        "clearPolicyTitle": "Avslutspolicy",
        "clearPolicyWarning": "Att ändra den här inställningen kräver en administratörs-PIN.",
        "addSourceTitle": "Lägg till SOS-källa",
        "editSourceTitle": "Redigera SOS-källa",
        "sourceDialogWarning": "SOS-källor måste först läggas till som hanterade sensorer under flikarna Sensorer eller Enheter. Välj här en dedikerad sensor endast för nödsituationer; den tas bort från vanliga zoner och placeras i den dolda SOS-zonen.",
        "sourceDialogHelp": "Den valda sensorn kan utlösa SOS från RF Bridge-händelser, HA-entitetskopplingar, externa händelsekällor eller manuella/egna sensorinjektioner så länge dessa ingångar leder till den här hanterade sensorn.",
        "pickManagedSensor": "Välj hanterad sensorkälla...",
        "noManagedSensors": "Inga hanterade sensorer är tillgängliga. Lägg först till nödingången under Sensorer eller Enheter och återvänd sedan hit.",
        "supportedThrough": "Stöds via: {{summary}}",
        "movedToTab": "SOS- och tvångsbeteende konfigureras nu på fliken SOS / Tvång. Användarbehörigheter finns kvar här; nödbeteende, källor och incidentverktyg finns i det dedikerade flödet.",
        "openSosTab": "Öppna SOS / Tvång"
      },
      "dialogs": {
        "changePinTitle": "Ändra PIN - {{name}}",
        "currentAdminPin": "Aktuell administratörs-PIN",
        "newPin": "Ny PIN",
        "confirmNewPin": "Bekräfta ny PIN",
        "removeUserTitle": "Ta bort användare - {{name}}",
        "removeUserWarning": "Detta tar bort {{name}} permanent från systemet. Namnet visas inte längre i framtida poster i aktivitetsloggen. Om du vill behålla historiken men hindra åtkomst, välj i stället Redigera -> inaktivera kontot.",
        "removalAuthHelp": "Krävs för att godkänna borttagningen",
        "removeUser": "Ta bort användare"
      },
      "credentialsPanel": {
        "help": "Maskinvarubehörigheter följer den här användarens befintliga rollrättigheter.",
        "addTag": "Lägg till tagg",
        "addRfid": "Lägg till RFID",
        "addFingerprint": "Lägg till fingeravtryck",
        "rfidTags": "RFID-taggar",
        "fingerprints": "Fingeravtryck",
        "tagIdentities": "Taggidentiteter",
        "noRfid": "Inga RFID-behörigheter tilldelade.",
        "noFingerprints": "Inga fingeravtrycksbehörigheter tilldelade.",
        "noTagIdentities": "Inga enhetliga taggidentiteter tilldelade.",
        "rfidTag": "RFID-tagg",
        "fingerprint": "Fingeravtryck",
        "tagIdentity": "Taggidentitet",
        "noTagAliases": "Inga alias",
        "linkAlias": "Koppla alias",
        "revokeAlias": "Återkalla alias",
        "deleteAlias": "Ta bort alias",
        "revoked": "Återkallad",
        "unverified": "Overifierad",
        "finger": "Finger {{id}}",
        "maskedUidUnavailable": "Maskerat UID är otillgängligt",
        "panel": "Panel {{id}}",
        "confidence": "Säkerhet {{value}}",
        "created": "Skapad {{value}}",
        "lastUsed": "Senast använd {{value}}",
        "noActiveEnrollment": "Ingen aktiv behörighetsregistrering.",
        "fingerprintEnrollmentActive": "Fingeravtrycksregistrering aktiv",
        "rfidEnrollmentActive": "RFID-registrering aktiv",
        "tagEnrollmentActive": "Taggregistrering aktiv",
        "enrollmentUser": "Användare: {{user}}",
        "enrollmentPanel": "Panel: {{panel}}",
        "enrollmentReader": "Läsare: {{reader}}",
        "enrollmentStarted": "Startad: {{time}}",
        "enrollmentExpires": "Går ut: {{time}}",
        "fingerSlot": "Fingerplats: {{id}}",
        "tagScanProgress": "Taggskanningar inlästa: {{count}} av 2. Skanna samma tagg en andra gång för att verifiera den.",
        "tagScanProgress_one": "Taggskanningar inlästa: {{count}} av 2. Skanna samma tagg en andra gång för att verifiera den.",
        "capturedAlias": "Inläst alias: {{value}}",
        "cancelEnrollment": "Avbryt registreringen",
        "addCredentialTitle": "Lägg till {{type}} - {{user}}",
        "addTagTitle": "Lägg till tagg - {{user}}",
        "linkAliasTitle": "Koppla alias - {{name}}",
        "enrollHelp": "Startar ett registreringsfönster på 3 minuter på den valda hanterade larmpanelen. Nästa {{event}} kopplas till den här användaren.",
        "tagEnrollHelp": "Startar ett guidat registreringsfönster för taggar. Skanningar under registreringen läses bara in för konfigurationen och larmar varken på eller av. Skanna samma tagg två gånger och bekräfta sedan.",
        "linkAliasHelp": "Detta kopplar ett nytt läsarspecifikt alias till den valda taggidentiteten. Den befintliga identiteten och behörigheterna förblir oförändrade.",
        "fingerprintCompletion": "slutförd fingeravtrycksregistrering",
        "rfidScan": "RFID-taggskanning",
        "selectPanel": "Välj hanterad larmpanel...",
        "defaultHaTagReader": "Standardtagläsare i Home Assistant",
        "labelOptional": "Etikett (valfritt)",
        "fingerprintLabelHelp": "Vänligt namn för det här sparade fingeravtrycket",
        "rfidLabelHelp": "Vänligt namn för den här sparade taggen",
        "tagIdentityLabelHelp": "Vänligt namn för den här enhetliga taggidentiteten",
        "startEnrollment": "Starta registrering",
        "startTagEnrollment": "Starta taggregistrering",
        "starting": "Startar...",
        "confirmTagTitle": "Bekräfta taggregistrering",
        "confirmTagHelp": "Bekräfta det verifierade taggaliaset {{value}}. Råa tagg-ID:n visas eller lagras aldrig i den här panelen.",
        "confirmTag": "Bekräfta tagg",
        "confirming": "Bekräftar...",
        "confirmTagFailed": "Det gick inte att bekräfta taggregistreringen.",
        "tagProtection": "Taggskydd",
        "compositeProtected": "UID + NDEF skyddad",
        "compositeProtectedHelp": "Strikt sammansatt verifiering kräver samma maskinvaru-UID och fullständigt ordnat NDEF-innehåll på en PN532-läsare.",
        "uidOnlyLegacy": "Endast UID · svagare",
        "uidOnlyLegacyHelp": "Den här äldre behörigheten verifierar bara maskinvaru-UID:t och kan klonas. Skanna den två gånger igen med en PN532-läsare för att uppgradera den.",
        "compositeEnrollmentHelp": "Den här PN532-läsaren sparar ett strikt UID + fullständigt NDEF-fingeravtryck efter två matchande skanningar.",
        "uidOnlyEnrollmentWarning": "Den här läsaren kan inte verifiera NDEF. Registreringen blir endast UID och ger svagare skydd mot kloning.",
        "tagDetails": "Säkra taggdetaljer",
        "haUuidPresent": "Home Assistant-tagg-UUID finns",
        "haUuidAbsent": "Ingen Home Assistant-tagg-UUID",
        "uidStage": "Maskinvaru-UID",
        "ndefStage": "NDEF-innehåll",
        "haUuidStage": "Home Assistant-UUID",
        "notRequired": "Krävs inte",
        "revokeAliasTitle": "Återkalla taggalias",
        "revokeAliasHelp": "Om {{value}} återkallas inaktiveras aliaset, men granskningsspåret och taggidentitetsposten behålls.",
        "deleteAliasTitle": "Ta bort taggalias",
        "deleteAliasHelp": "Om {{value}} tas bort försvinner aliaset från identiteten. Använd återkalla om du vill ha en synlig inaktiverad post.",
        "removeRfidTitle": "Ta bort RFID-tagg",
        "removeFingerprintTitle": "Ta bort fingeravtryck",
        "removeHelp": "Detta tar bort {{name}}. När ett fingeravtryck tas bort raderas även platsen på den fysiska läsaren innan backend-mappningen tas bort.",
        "removing": "Tar bort...",
        "cancelTitle": "Avbryt behörighetsregistrering",
        "cancelHelp": "Att avbryta från samma session kräver vanligtvis ingen administratörs-PIN. Om backend begär en, ange den här och försök igen.",
        "adminPinOptional": "Administratörs-PIN (valfritt)",
        "cancelling": "Avbryter...",
        "enrollmentErrors": {
          "wrong_reader": "Skanna från den valda läsaren.",
          "wrong_source": "Skanna från den valda källtypen.",
          "reader_enrollment_disabled": "Registrering är inaktiverad för den här läsaren.",
          "credential_value_missing": "Skanningen innehöll inget användbart taggvärde.",
          "enrollment_mismatch": "Den andra skanningen matchade inte den första. Skanna samma tagg igen.",
          "ndef_unavailable": "Läsaren kunde inte läsa NDEF-meddelandet som den här behörigheten kräver.",
          "ndef_malformed": "Taggen returnerade felformat NDEF-innehåll.",
          "ndef_too_large": "NDEF-meddelandet överskrider säkerhetsgränsen på 2 KiB.",
          "reader_cannot_verify_composite": "Den valda läsaren kan inte verifiera en sammansatt taggbehörighet. Använd en PN532-läsare med aktuell RUBISE-firmware.",
          "ha_tag_uuid_invalid": "NDEF-meddelandet innehåller en ogiltig Home Assistant-tagg-UUID.",
          "device_failed": "Fingeravtrycksmodulen kunde inte slutföra registreringen.",
          "fingerprint_slot_owned": "Det här fingeravtrycket är redan registrerat för en RUBISE-användare. Inget ändrades.",
          "storage_write_failed": "Modulen kunde inte spara fingeravtrycksmallen. Kontrollera modulen och försök igen.",
          "features_not_found": "Sensorn kunde inte utvinna tillräckligt med fingeravtrycksdetaljer. Flytta fingret och försök igen.",
          "sensor_error": "Fingeravtryckssensorn avvisade registreringsåtgärden. Kontrollera anslutningen och försök igen.",
          "image_too_messy": "Fingeravtrycksbilden var för otydlig. Rengör sensorn, flytta fingret och försök igen.",
          "invalid_slot": "Modulen avvisade den valda fingeravtrycksplatsen. Uppdatera inventeringen av sparade platser och försök igen.",
          "scans_do_not_match": "De två fingeravtrycksskanningarna matchade inte. Inget registrerades; försök igen med samma finger och flytta det mellan skanningarna.",
          "wrong_reader_named": "Skanningen kom från {{reader}}. Skanna på den valda läsaren, eller avbryt och välj {{reader}} i stället.",
          "wrong_reader_disabled": "Skanningen kom från {{reader}}, som är avstängd. Avbryt, aktivera {{reader}} under Läsarkopplingar och välj den när du registrerar igen.",
          "credential_used_by_action_tag": "Den här taggen kör redan åtgärder, så den kan inte vara en personlig tagg."
        },
        "tagVerified": "Taggen verifierad - 2 av 2 matchande skanningar lästes in.",
        "waitingForConfirmation": "Väntar på administratörens bekräftelse.",
        "confirmationExpiresIn": "Bekräftelsen går ut om: {{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "Administratörs-PIN godkändes inte. Den verifierade taggen väntar fortfarande på bekräftelse.",
          "config_lock_required": "Auktorisering för Konfigurationslås krävs.",
          "enrollment_not_found": "Den här registreringssessionen finns inte längre. Starta registreringen igen.",
          "enrollment_not_verified": "Skanna samma tagg två gånger före bekräftelsen.",
          "enrollment_expired": "Tidsfönstret för taggskanning har gått ut. Starta registreringen igen.",
          "confirmation_expired": "Bekräftelsefönstret har gått ut. Starta registreringen igen.",
          "credential_missing": "Den verifierade behörigheten är inte längre tillgänglig. Starta registreringen igen.",
          "credential_already_assigned_same_user": "Den här taggen är redan tilldelad den här användaren.",
          "credential_already_assigned_other_user": "Den här taggen är redan tilldelad en annan RUBISE-användare. Ta bort eller överför den innan du registrerar igen.",
          "user_not_found": "Den valda användaren finns inte längre.",
          "reader_not_found": "Den valda tagläsaren finns inte längre.",
          "reader_disabled": "Den valda tagläsaren är inaktiverad.",
          "storage_failed": "Behörigheten kunde inte sparas. Den verifierade taggen finns kvar; försök igen.",
          "instance_reloaded": "Registreringen avbröts eftersom RUBISE Home Alarm lästes in igen. Starta registreringen igen."
        },
        "fingerprintSavedAs": "Sparat som {{label}}.",
        "enrollmentExpiresIn": "Registreringen går ut om: {{time}}",
        "fingerprintSuccess": "Fingeravtrycket har registrerats.",
        "fingerprintFailed": "Fingeravtrycksregistreringen avslutades: {{reason}}",
        "fingerprintProgress": "Fingeravtrycksinläsning {{current}} av {{total}} godkänd.",
        "fingerprintReposition": "Lyft fingret, flytta det och skanna igen.",
        "fingerprintReady": "Placera samma finger på sensorn {{total}} gånger. Lyft och flytta fingret efter varje godkänd inläsning.",
        "fingerprintFinalizing": "Båda skanningarna godkändes. Verifierar den sparade mallen och genomför dess skyddade koppling...",
        "tagReaderChoiceHelp": "Välj läsaren du ska skanna taggen på. När du har startat registreringen skannar du taggen två gånger.",
        "tagScanFirst": "Skanna taggen på den valda läsaren.",
        "tagReviewHelp": "Kontrollera uppgifterna, starta sedan registreringen och skanna taggen två gånger på den här läsaren.",
        "tagEnrolled": "Taggen registrerad",
        "rfidEnrolled": "RFID-behörigheten registrerad",
        "fingerprintEnrolled": "Fingeravtrycket registrerat",
        "enrollmentFailed": "Registreringen slutfördes inte",
        "enrollmentEnded": "Registreringen avslutades: {{reason}}",
        "panelScannerGroup": "Larmpanelens skanner",
        "panelScannerBusy": "{{panel}} (upptagen)",
        "panelScannerHelp": "Panelen visar personens namn och registrerar nästa QR-kod, streckkod eller NFC-tagg den läser. En skanning räcker.",
        "copyNote": "Utskrivna QR-koder och streckkoder kan kopieras. Använd dem där en kopia är en godtagbar risk.",
        "panelScanTitle": "Skanna på en larmpanel",
        "panelScanWaiting": "Väntar på en skanning på {{panel}}.",
        "panelScanRegistered": "Registrerad: {{value}}",
        "panelScanSameUser": "Den här personen har redan den här koden eller taggen.",
        "panelScanOtherUser": "Den här koden eller taggen tillhör redan någon annan. Inget ändrades.",
        "panelScanExpired": "Inget skannades i tid.",
        "panelScanCancelled": "Skanningsbegäran avbröts.",
        "panelScanAction": "Skanna på larmpanel",
        "panelScannerChoose": "Eller skanna med en larmpanelsplatta:",
        "panelScanHold": "{{panel}} ber nu om en skanning för {{user}}. Håll QR-koden, streckkoden eller NFC-taggen mot dess kamera eller NFC-läsare.",
        "panelScanHelp": "Registrera en QR-kod, streckkod eller NFC-tagg med kameran eller NFC-läsaren på en surfplatta som kör RUBISE-appen som larmpanel. En skanning räcker. Administratörer kan också göra det i RUBISE-appen, under Verktyg → Taggar.",
        "panelScanNoPanels": "Ingen larmpanel är ansluten ännu. Ge en surfplatta rollen Larmpanel i RUBISE-appen för att skanna med den här."
      },
      "temporaryAccess": {
        "title": "Tillfällig åtkomst",
        "addGuest": "Lägg till tillfällig gäst",
        "enable": "Aktivera tillfällig åtkomst",
        "help": "Begränsa den här användaren och alla användarens behörigheter till ett tidsfönster. När tiden går ut nekas åtkomst, men användaren inaktiveras eller tas inte bort.",
        "starts": "Börjar",
        "ends": "Slutar",
        "timezone": "Tidszon",
        "quickDuration": "Snabb varaktighet",
        "sharedGuestWarning": "Delade gästkonton minskar granskningens noggrannhet eftersom flera personer kan använda samma PIN eller tagg.",
        "quick2h": "2 timmar",
        "quick4h": "4 timmar",
        "quick1d": "1 dag",
        "quickWeekend": "Helg",
        "quick1w": "1 vecka",
        "credentialsFollow": "Behörigheter för den här användaren följer samma tidsfönster för tillfällig åtkomst.",
        "unlimited": "Obegränsad åtkomst",
        "activeUntil": "Aktiv till {{time}}",
        "startsAt": "Börjar {{time}}",
        "expiredAt": "Gick ut {{time}}",
        "status": {
          "unlimited": "Obegränsad",
          "active": "Tillfällig aktiv",
          "scheduled": "Schemalagd",
          "expired": "Utgången",
          "disabled": "Inaktiverad"
        },
        "errors": {
          "endRequired": "Välj en sluttid för tillfällig åtkomst",
          "invalidRange": "Sluttiden för tillfällig åtkomst måste vara efter starttiden"
        },
        "filters": {
          "all": "Alla",
          "active": "Aktiva",
          "scheduled": "Schemalagda",
          "expired": "Utgångna",
          "disabled": "Inaktiverade",
          "temporary": "Endast tillfälliga"
        },
        "noFilterMatches": "Inga användare matchar det här filtret"
      },
      "modern": {
        "summary": {
          "total": "Användare",
          "active": "Aktiva",
          "expired": "Utgångna",
          "disabled": "Inaktiverade",
          "scheduled": "Schemalagda",
          "temporary": "Tillfälliga"
        },
        "status": {
          "active": "Aktiv",
          "expired": "Utgången",
          "disabled": "Inaktiverad",
          "scheduled": "Schemalagd"
        },
        "noPin": "Ingen PIN",
        "setPin": "Ange PIN",
        "temporary": "Tillfällig",
        "editUser": "Redigera användare",
        "configured": "Konfigurerad",
        "changePin": "Ändra PIN",
        "filterLabel": "Filtrera användare",
        "search": "Sök användare",
        "userEnabled": "Användaren aktiverad",
        "collapseUser": "Dölj {{name}}",
        "accessWindow": "Åtkomstfönster",
        "userId": "Användar-ID: {{id}}",
        "currentAccess": "Aktuell åtkomst",
        "notConfigured": "Inte konfigurerad",
        "lockoutPolicy": "Spärrpolicy",
        "pinConfigured": "PIN konfigurerad",
        "securityStatus": "Säkerhetsstatus",
        "credentialSummary": "{{count}} behörigheter",
        "credentialSummary_one": "{{count}} behörighet",
        "summaryLabel": "Sammanfattning av användaråtkomst",
        "accessPermissions": "Åtkomst och rättigheter",
        "noCredentials": "Inga behörigheter tilldelade",
        "sharedLockoutPolicy": "Använder systemets PIN-spärrpolicy",
        "removalImpact": "Behörigheter som påverkas av att användaren tas bort",
        "noMatches": "Inga användare matchar dessa filter eller sökningen.",
        "roleDescriptions": {
          "guest": "Begränsad larmåtkomst enligt den konfigurerade rollen och åtkomstfönstret.",
          "user": "Standardåtkomst för larmstyrning enligt de konfigurerade rollrättigheterna.",
          "admin": "Full konfigurations- och larmstyrningsåtkomst, med förbehåll för PIN- och Konfigurationslåskrav. Administratörsprofiler kan ändra alla inställningar och öppna konfigurationen från appen. Tilldela en Användarprofil för vardagligt bruk."
        },
        "roleChangeWarning": "Om rollen ändras från {{from}} till {{to}} ändras vad den här användaren kan auktorisera.",
        "pinInactiveHelp": "Den här PIN-koden finns kvar men kan inte auktorisera åtgärder medan användaren är inaktiv.",
        "securitySummary": "Aktuell åtkomst är {{status}}. {{count}} hårdvarubehörigheter ärver den här användarens roll och åtkomstfönster.",
        "securitySummary_one": "Aktuell åtkomst är {{status}}. {{count}} hårdvarubehörighet ärver den här användarens roll och åtkomstfönster.",
        "noCredentialsHelp": "Lägg till en tagg, RFID-behörighet eller ett fingeravtryck så att kompatibla betrodda läsare kan identifiera den här användaren.",
        "disableWarning": "Om användaren inaktiveras kan deras PIN och behörigheter omedelbart inte längre auktorisera larmåtgärder.",
        "subtitle": "Hantera användarbehörigheter, PIN-koder, tillfällig åtkomst och behörigheter som taggar, RFID och fingeravtryck.",
        "pinSecurityHelp": "PIN-koder auktoriserar åtgärder som stöds och omfattas fortfarande av PIN-spärren och användarens åtkomststatus.",
        "managePin": "Hantera PIN",
        "expandUser": "Visa {{name}}",
        "authentication": "Autentisering",
        "credentialAccess": "Behörighetsåtkomst",
        "adminManagementNote": "Administratörsprofiler kan ändra alla inställningar och öppna konfigurationen från appen. Tilldela en Användarprofil för vardagligt bruk."
      },
      "credentialsManager": {
        "usersTab": "Användare",
        "credentialsTab": "Behörigheter",
        "summary": {
          "total": "Totalt",
          "enabled": "Aktiva",
          "disabled": "Inaktiverade",
          "fingerprint": "Fingeravtryck",
          "tag": "Taggar",
          "rfid": "RFID",
          "action_tag": "Åtgärdstaggar"
        },
        "filterBySource": "Filtrera efter källa",
        "filters": {
          "fingerprint": "Fingeravtryck",
          "active": "Aktiva",
          "signed_out": "Utloggade",
          "disabled": "Inaktiverade",
          "expired": "Utgångna",
          "needs_attention": "Kräver åtgärd",
          "all": "Alla behörigheter",
          "tag": "Taggar",
          "rfid": "RFID",
          "action_tag": "Kör åtgärder"
        },
        "types": {
          "fingerprint": "Fingeravtryck",
          "tag": "Tagg",
          "rfid": "RFID",
          "action_tag": "Kör åtgärder"
        },
        "status": {
          "active": "Aktiv",
          "signed_out": "Utloggad",
          "disabled": "Inaktiverad",
          "revoked": "Återkallad",
          "expired": "Utgången",
          "scheduled": "Schemalagd",
          "needs_attention": "Kräver åtgärd",
          "confirmed": "Bekräftad",
          "offline": "Läsaren offline",
          "pending_cleanup": "Rensning väntar"
        },
        "continue": "Fortsätt",
        "created": "Skapad",
        "confirmAction": "Bekräfta",
        "owner": "Ägare",
        "aliases": "Alias",
        "allUsers": "Alla användare",
        "lastUsed": "Senast använd",
        "allReaders": "Alla läsare",
        "allSources": "Alla källor",
        "lastReader": "Senaste läsare",
        "neverUsed": "Inte använd ännu",
        "chooseUser": "Välj en användare",
        "addCredential": "Lägg till behörighet",
        "filterByUser": "Filtrera efter användare",
        "readerBinding": "Läsarkoppling",
        "testCredential": "Testa beredskap",
        "credentialType": "Behörighetstyp",
        "allowedActions": "Tillåtna åtgärder",
        "readerBindings": "Läsarkopplingar",
        "filterByReader": "Filtrera efter läsare",
        "effectiveStatus": "Gällande status",
        "actionTitles": {
          "delete": "Ta bort behörighet",
          "binding_disable": "Inaktivera läsarkoppling",
          "enable": "Aktivera behörighet",
          "disable": "Inaktivera behörighet",
          "binding_enable": "Aktivera läsarkoppling",
          "policy": "Redigera auktoriseringspolicy"
        },
        "manageUser": "Hantera behörigheter",
        "search": "Sök behörigheter",
        "userAccess": "Användarens åtkomstfönster",
        "hardwareAuthority": "Maskinvaruägande",
        "identityDetails": "Identitet och åtkomst",
        "attentionOnly": "Endast sådana som kräver åtgärd",
        "fingerprintBinding": "{{reader}} · mall {{slot}}",
        "navigationLabel": "Användare och behörigheter",
        "anyReader": "Valfri kompatibel läsare",
        "filterByTypeStatus": "Filtrera efter typ eller status",
        "activity": "Senaste aktivitet och test",
        "expandCredential": "Visa behörighetsdetaljer",
        "collapseCredential": "Dölj behörighetsdetaljer",
        "inheritRole": "Ärver användarens rollrättigheter",
        "noActivity": "Ingen senaste behörighetsaktivitet.",
        "security": "Säkerhet och maskinvarans behörighet",
        "testing": "Kontrollerar behörighetens beredskap...",
        "testFailed": "Beredskapstestet för behörigheten misslyckades.",
        "empty": "Inga behörigheter matchar dessa filter.",
        "noAliases": "Inga alias är kopplade till den här identiteten.",
        "noBindings": "Inga kopplingar till maskinvaruläsare finns.",
        "chooseUserError": "Välj användaren som äger den här behörigheten.",
        "emptyHelp": "Rensa filtren eller lägg till en behörighet som inte är en PIN.",
        "testNeedsAttention": "Inte redo: {{status}}. Ingen larmåtgärd utfördes.",
        "userSummary": "{{total}} totalt · {{tag}} taggar · {{rfid}} RFID · {{fingerprint}} fingeravtryck",
        "actionHelp": {
          "disable": "Inaktivera {{name}} utan att ta bort dess alias eller maskinvarukopplingar.",
          "delete": "Ta bort {{name}} permanent. Maskinvarukopplingar måste tas bort först.",
          "binding_disable": "Inaktivera den här maskinvarukopplingen utan att ta bort enhetens mall.",
          "enable": "Aktivera {{name}} och låt den följa ägarens aktuella åtkomstpolicy.",
          "binding_enable": "Aktivera den här maskinvarukopplingen för {{name}}.",
          "policy": "Välj hur {{name}} beter sig efter en lyckad skanning. Den här åsidosättningen har företräde framför systemstandarden om inte en läsarspecifik koppling åsidosätter den."
        },
        "testReady": "Redo. Det här testet larmade inte på eller av och autentiserade ingen åtgärd.",
        "userSummaryHelp": "PIN-koder hanteras separat. Taggar, RFID-behörigheter och fingeravtryck hanteras centralt.",
        "subtitle": "Hantera identiteter utan PIN, alias, läsarkopplingar, åtkomst, registrering och senaste behörighetsaktivitet på ett ställe.",
        "hardwareAuthorityHelp": "RUBISE äger den logiska behörigheten och åtkomstpolicyn. Läsaren eller ESPHome-enheten äger fortfarande sin fysiska fingeravtrycks-/RFID-mall.",
        "summaryLabel": "Sammanfattning av behörigheter",
        "aliasBindingSummary": "Alias: {{aliases}} · Läsarkopplingar: {{bindings}}",
        "title": "Behörighetshanterare",
        "authorization": {
          "behavior": "Beteende",
          "authenticationPolicy": "Autentiseringspolicy",
          "directAction": "Direktåtgärd",
          "addBinding": "Lägg till koppling",
          "scope": "Omfattning av behörighet",
          "readerTrust": "Läsarens förtroende",
          "chooseReader": "Välj läsare",
          "chooseCredential": "Välj behörighet",
          "directActionType": "Typ av direktåtgärd",
          "systemDefaults": "Säkra systemstandarder",
          "editPolicy": "Auktoriseringspolicy",
          "disarmedAction": "Åtgärd när avlarmat",
          "controlSurfaces": "Tillåtna kontrollytor",
          "window": "Auktoriseringsfönster (sekunder)",
          "readerOverrides": "Åsidosättningar för behörighet och läsare",
          "noOverrides": "Inga behörighetsspecifika läsaråsidosättningar.",
          "systemDefaultsHelp": "Används bara när varken en behörighet eller en läsarkoppling väljer ett beteende."
        },
        "help": {
          "title": "Guide till behörighetsauktorisering",
          "precedenceTitle": "Policyprioritet",
          "privacyTitle": "Integritet och säkerhet",
          "trustTitle": "Läsarens förtroende är ett tak",
          "directActionTitle": "Direkta och tillståndsmedvetna åtgärder",
          "ownershipTitle": "Identitet och maskinvaruägande",
          "nextActionTitle": "Engångsauktorisering av nästa åtgärd",
          "intro": "Behörighetshanteraren är den enda platsen där RUBISE tilldelar behörigheter utan PIN och avgör vad en lyckad presentation får göra.",
          "trustBody": "Förtroendet begränsar den högsta auktoritet en läsare kan utöva. Det väljer aldrig själv Endast identifiera, Auktorisera nästa åtgärd eller Direktåtgärd.",
          "precedenceBody": "En aktiverad åsidosättning för behörighet och läsare gäller först, därefter behörighetens standard och sist systemstandarden. Ärvda fält går vidare till nästa nivå.",
          "ownershipBody": "RUBISE äger logisk identitet, alias, åtkomst och auktorisering. Sidorna för MQTT, ESPHome och Home Assistant äger bara läsartransporten eller den fysiska maskinvarukonfigurationen.",
          "directActionBody": "Direktåtgärd använder omedelbart den vanliga larmkedjan. Tillståndsmedvetet läge larmar bara på när larmet är avlarmat och begär avlarmning medan det väntar, är utlöst eller påslaget. Okänt larmtillstånd utför ingen åtgärd.",
          "nextActionBody": "Auktorisera nästa åtgärd skapar ett godkännande i minnet för de konfigurerade kontrollytorna och tidsfönstret. Det första matchande tillåtna försöket förbrukar det. Det rensas vid omläsning och lagras aldrig i säkerhetskopior.",
          "privacyBody": "Offentliga data innehåller bara maskerade alias och säker aktivitet. PIN-koder, råa UID:n, fingeravtrycksmallar, hemligheter och godkännanden i körning exponeras aldrig här. Alla åtgärder tillämpar fortfarande användaråtkomst, behörigheter, larmtillstånd och sensorkontroller."
        },
        "enrollmentHelp": "Starta en guidad registrering, visa behörigheten för den valda läsaren och följ den levande nedräkningen och bekräftelsestegen.",
        "userGroupSummary": "{{count}} behörigheter · {{active}} aktiva",
        "userGroupSummary_one": "{{count}} behörighet · {{active}} aktiv",
        "userGroupAttention": "{{count}} kräver åtgärd",
        "userGroupAttention_one": "{{count}} kräver åtgärd"
      },
      "profileAuth": {
        "setupRequired": "Konfiguration krävs",
        "configured": "Konfigurerad",
        "allowed": "Tillåten",
        "unlink": "Koppla bort",
        "password": "Lösenord",
        "haUser": "Home Assistant-användare",
        "linkHaUser": "Koppla HA-användare",
        "pinLogin": "PIN-inloggning",
        "resetPassword": "Nollställ lösenord",
        "heading": "Profilinloggning - {{name}}",
        "personalActivation": "Aktivering av personlig telefon",
        "setupCodeTitle": "Engångskod för lösenordskonfiguration",
        "noLinks": "Inga Home Assistant-användare är kopplade.",
        "adminApprovalRequired": "Administratörsgodkännande krävs",
        "personalRegistration": "Tillåt registrering av personlig telefon",
        "setupCodeHelp": "Koden visas en gång och går ut om 15 minuter.",
        "personalRegistrationHelp": "Användaren får aktivera nya personliga telefoner. Befintliga telefoner återkallas inte när detta inaktiveras.",
        "haLinkWarning": "Alla som kan logga in på ett delat Home Assistant-konto kan automatiskt komma åt den här RUBISE-profilen från en godkänd personlig enhet.",
        "passwordRequired": "Behöver ett applösenord. Administratörer kan inte logga in i appen med sin larm-PIN; nollställ lösenordet för att ge dem en engångskod för konfiguration.",
        "open": "Profilinloggning"
      },
      "absence": {
        "open": "Frånvarande…",
        "manage": "Frånvaro…",
        "badge": "Frånvarande",
        "badgeUntil": "Frånvarande till {until}",
        "dialogTitle": "{name} är borta",
        "explain": "Markera någon som Frånvarande medan de är borta, till exempel på en resa. Allt kommer tillbaka av sig självt när frånvaron tar slut.",
        "effectAlerts": "Deras telefoner får inga larmaviseringar.",
        "effectDeparture": "Telefonavresan ignorerar dem: deras egna avresaregler pausas, och de blockerar eller fördröjer aldrig påslag för de andra.",
        "effectSos": "SOS- och tvångsaviseringar når dem fortfarande om de är SOS-mottagare.",
        "effectApp": "De kan fortfarande öppna appen, se larmet och använda sin PIN.",
        "untilDate": "Till ett datum och en tid",
        "until": "Frånvarande till",
        "untilTurnedOff": "Tills någon avslutar det",
        "pinHelp": "En administratörs-PIN behövs för att starta, ändra eller avsluta en frånvaro.",
        "pinRequired": "Ange en administratörs-PIN.",
        "untilInvalid": "Välj ett giltigt datum och en giltig tid.",
        "untilPast": "Slutet måste ligga i framtiden.",
        "noAdminWarning": "Alla administratörer skulle vara frånvarande, så ingen skulle få säkerhetsaviseringar som misslyckade PIN-försök.",
        "start": "Markera som frånvarande",
        "update": "Spara ändringar",
        "end": "Avsluta frånvaro",
        "saveFailed": "Frånvaron kunde inte sparas.",
        "badgeOnHold": "Frånvarande · pausad",
        "householdOnHold": "Alla i hushållet skulle då markeras som Frånvarande, så Frånvarande pausas: larmaviseringar når alla, även dem, tills en persons frånvaro tar slut. För en resa där alla lämnar hemmet, larma på Borta eller Semester i stället.",
        "householdUncovered": "Alla i hushållet skulle då markeras som Frånvarande och hushållsskyddet är av, så ingen skulle få veta om larmet går. För en resa där alla lämnar hemmet, larma på Borta eller Semester i stället.",
        "onHoldNow": "Alla i hushållet är markerade som Frånvarande, så Frånvarande är pausad: larmaviseringar når alla tills en persons frånvaro tar slut.",
        "householdUncoveredNow": "Alla i hushållet är markerade som Frånvarande och hushållsskyddet är av: ingen får veta om larmet går.",
        "safeguardTitle": "Frånvarande hushållsmedlemmar",
        "safeguardExplain": "Frånvarande sätts alltid bara för hand. Hushållsskydd: om alla med en telefon eller ett aviseringsmål i RUBISE markeras som Frånvarande pausas Frånvarande och larmaviseringar fortsätter att nå alla. Att ändra detta kräver en administratörs-PIN.",
        "safeguardOn": "Hushållsskydd på",
        "safeguardOff": "Hushållsskydd av",
        "safeguardTurnOn": "Slå på hushållsskyddet",
        "safeguardTurnOff": "Slå av hushållsskyddet",
        "safeguardOffWarning": "När skyddet är av innebär det att ingen får veta om larmet går om alla markeras som Frånvarande."
      },
      "pinRule": "En PIN-kod har 4 till 10 siffror.",
      "guestCannotDisarm": "En gäst kan larma på men inte larma av. Välj Användare om personen behöver komma in när larmet är på."
    },
    "modes": {
      "title": "Lägen",
      "labels": {
        "disarmed": "Avlarmat",
        "armed_home": "Larmat hemma",
        "armed_away": "Larmat borta",
        "armed_night": "Larmat natt",
        "armed_vacation": "Larmat semester",
        "armed_custom_bypass": "Anpassad förbikoppling",
        "triggered": "Utlöst",
        "pending": "Väntar",
        "arming": "Larmar",
        "arming_home": "Larmar hemma",
        "arming_away": "Larmar borta",
        "sos_triggered": "SOS / Tvång utlöst",
        "sos_cleared": "SOS / Tvång avslutat"
      },
      "exitDelay": "Utgångsfördröjning",
      "entryDelay": "Ingångsfördröjning",
      "triggerDelay": "Utlösningsfördröjning",
      "enabled": "Läget aktiverat",
      "fields": {
        "modeLabel": "Lägesnamn",
        "modeLabelDescription": "Valfritt eget namn som visas i panelen och i det smarta larmkortet. Lämna tomt för att använda den översatta standarden för det valda språket.",
        "triggerType": "Utlösningstyp",
        "triggerTypeDescription": "Direkt utlöser larmet omedelbart. Ingångsfördröjning ger dig tid att larma av innan larmet går.",
        "exitDelaySeconds": "Utgångsfördröjning (sekunder)",
        "exitDelayDescription": "Tid att lämna lokalen innan det här läget blir påslaget.",
        "entryDelaySeconds": "Tid att larma av efter att en zon med ingångsfördröjning har utlösts.",
        "triggerTimeoutSeconds": "Larmtid (sekunder)",
        "triggerTimeoutDescription": "Hur länge larmet kan förbli utlöst innan det återställs automatiskt.",
        "autoResetAfterTimeout": "Återställ automatiskt efter larmtiden",
        "autoResetDescription": "När detta är av förblir larmet utlöst tills det larmas av.",
        "activeZonesAndDelays": "Aktiva zoner",
        "excludedSensors": "Sensorundantag",
        "excludedSensorsDescription": "Undanta enskilda sensorer från det här läget bara när zonvalet inte räcker.",
        "delay": "Fördröjning",
        "delayMinusOne": "Använd lägets fördröjning",
        "zoneDelayDescription": "Välj vilka zoner som skyddas i det här läget.",
        "useTranslatedDefault": "Använd översatt standard"
      },
      "triggerTypes": {
        "instant": "Direkt",
        "entry": "Ingångsfördröjning"
      },
      "delays": {
        "title": "Tider",
        "edit": "Ange utgångstid, ingångstid och larmtid.",
        "exitDelay": "Utgångsfördröjning",
        "entryDelay": "Ingångsfördröjning",
        "triggerTimeout": "Larmtid",
        "autoReset": "Återställ automatiskt efter larmtiden",
        "summary": "Utgång: {exit} s · Ingång: {entry} s · Larmtid: {timeout}",
        "stayTriggeredUntilDisarmed": "Larmet förblir utlöst tills det larmas av.",
        "untilDisarmed": "Tills det larmas av"
      },
      "zoneDelays": {
        "title": "Zonfördröjningar",
        "description": "Ange olika ingångsfördröjningar för enskilda zoner.",
        "edit": "Redigera zonfördröjningar",
        "useModeDefault": "Använd lägets fördröjning",
        "instant": "Direkt",
        "custom": "Anpassad fördröjning",
        "customSeconds": "Anpassad fördröjning i sekunder",
        "inactive": "Inte aktiv",
        "summary": {
          "default": "Använder lägets fördröjning",
          "instant": "Direkt",
          "custom": "Anpassad fördröjning: {seconds} s"
        },
        "validation": {
          "invalid": "Ange en anpassad fördröjning i sekunder."
        },
        "sharedSensorHelp": "När en sensor tillhör flera aktiva zoner måste varje zon som innehåller den ge samma effektiva fördröjning. Justera dessa zonfördröjningar innan du sparar läget."
      },
      "sections": {
        "timing": "Tider",
        "protection": "Skydd",
        "zoneDelays": "Zonfördröjningar",
        "identity": "Lägets identitet",
        "exceptions": "Sensorundantag",
        "impact": "Konfigurationens påverkan",
        "identityHelp": "Ange visningsnamnet och välj om skyddad sensoraktivitet utlöser larmet direkt eller startar en ingångsfördröjning.",
        "impactHelp": "Siffrorna beskriver potentiellt skyddade sensorer utifrån den aktuella konfigurationen. Verklig tillgänglighet och larmvillkor utvärderas när läget används.",
        "notifications": "Larmaviseringar",
        "notificationsHelp": "Välj vilken allvarlighetsgrad som används när det här läget utlöses och för senare påminnelser om att larmet fortfarande är utlöst. Ingångsfördröjning och orelaterade aviseringar behåller sin egen policy."
      },
      "summary": {
        "modes": "Lägen",
        "zonesUsed": "Använda zoner",
        "enabled": "Aktiverade lägen",
        "customDelays": "Anpassade fördröjningar",
        "exceptions": "Sensorundantag",
        "label": "Sammanfattning av lägeskonfigurationen"
      },
      "card": {
        "emptyZone": "Tom zon",
        "sensorCount": "{{count}} sensorer",
        "sensorCount_one": "{{count}} sensor",
        "exceptionCount": "{{count}} undantag",
        "exceptionCount_one": "{{count}} undantag",
        "zoneCount": "{{count}} aktiva zoner",
        "zoneCount_one": "{{count}} aktiv zon",
        "customDelayCount": "{{count}} anpassade fördröjningar",
        "customDelayCount_one": "{{count}} anpassad fördröjning",
        "noProtectedZones": "Inga skyddade zoner",
        "activeExceptions": "Undantag i aktiva zoner",
        "includesUnassigned": "Inkluderar sensorer utan zon",
        "potentiallyProtected": "Potentiellt skyddade sensorer",
        "noSensorsConfigured": "Inga sensorer är tillgängliga för lägesspecifika undantag.",
        "redundantException": "Finns inte i någon aktiv zon just nu; behålls för framtida konfiguration",
        "alwaysOnSensor": "Finns i en zon som alltid är på; alltid aktiv",
        "activateZoneForDelay": "Aktivera en zon under Skydd innan du anger en zonspecifik fördröjning.",
        "noZonesConfigured": "Inga skyddszoner har konfigurerats ännu. Skapa zoner innan du förlitar dig på det här läget.",
        "noProtectedZonesHelp": "Det här läget har just nu inga aktiva skyddszoner. Det kan larmas på, men vanliga zonsensorer utlöser inte larmet.",
        "unassignedWarning": "Sensorer utan zon ingår. Nya eller oorganiserade sensorer kan påverka det här läget tills de tilldelas en vanlig zon."
      },
      "expand": "Visa lägesdetaljer",
      "collapse": "Dölj lägesdetaljer",
      "subtitle": "Jämför och konfigurera hur varje larmläge skyddar zoner, hanterar tider och undantar enskilda sensorer.",
      "notificationSeverity": {
        "options": {
          "info": "Information",
          "warning": "Varning",
          "critical": "Kritisk",
          "emergency": "Nödläge",
          "device_default": "Använd aviseringsenhetens standard"
        },
        "cardSummary": "Aviseringar: {{severity}}",
        "help": {
          "info": "Använder varje måls konfigurerade beteende för Information.",
          "warning": "Använder varje måls konfigurerade beteende för Varning.",
          "device_default": "Varje mål använder sitt eget standardläge för aviseringar om inte Meddelanderedigeraren uttryckligen åsidosätter det.",
          "emergency": "Använder varje måls konfigurerade beteende för Nödläge. Det kan innebära den kraftigaste konfigurerade leveransen.",
          "critical": "Använder varje måls konfigurerade beteende för Kritisk. Granska inställningarna för ljud och volymåsidosättning innan du förlitar dig på det."
        },
        "description": "Gäller aviseringarna Larmet utlöstes och Påminnelse om utlöst larm för incidenter som startat i det här läget. Uttryckligt leveranssätt i Meddelanderedigeraren har företräde.",
        "label": "Aviseringens allvarlighetsgrad för larm"
      },
      "sharedZones": "Delas mellan zoner",
      "openSensors": {
        "title": "Öppna dörrar och fönster",
        "description": "Vad RUBISE gör när en dörr, ett fönster eller en annan kontakt är öppen vid påslag. Rörelsesensorer kontrolleras inte.",
        "promptLabel": "När du larmar på från det smarta larmkortet",
        "prompt": {
          "confirm": "Be om bekräftelse",
          "confirmHelp": "Lista de öppna sensorerna och larma på först när du väljer Larma på ändå.",
          "warn": "Larma på, varna sedan",
          "warnHelp": "Larma på direkt och visa vilka sensorer som är öppna."
        },
        "armedLabel": "Om en sensor fortfarande är öppen när larmet slås på",
        "armed": {
          "bypass": "Förbikoppla den tills den stängs",
          "bypassHelp": "Larmet slås på, skickar en avisering om Larmat med öppna sensorer och ignorerar sensorn tills den stängs. Därefter skyddar det som vanligt.",
          "violation": "Behandla den som en öppning",
          "violationHelp": "En öppen ingångssensor startar ingångsfördröjningen och en öppen direktsensor utlöser larmet, som om den just hade öppnats."
        },
        "unattendedNote": "Scheman, telefonavresa, MQTT, NFC-taggar samt HomeKit eller Google kan inte fråga, så de larmar på och varnar. Appens widgetar och aviseringsknappar larmar också på och varnar.",
        "allowedTitle": "Tillåtet öppna",
        "allowedDescription": "Kontakter som får vara öppna i det här läget, till exempel en sovrumsdörr på natten. De rapporteras aldrig och förblir förbikopplade medan de är öppna tills de stängs.",
        "notProtectedInMode": "inte skyddad i det här läget",
        "noContacts": "Inga dörr-, fönster- eller kontaktsensorer har konfigurerats."
      }
    },
    "zones": {
      "title": "Zoner",
      "addZone": "Lägg till zon",
      "editZone": "Redigera zon",
      "noZones": "Inga zoner konfigurerade",
      "zoneName": "Zonnamn",
      "zoneNameRequired": "Zonnamn krävs",
      "options": {
        "title": "Zonbeteende"
      },
      "alwaysOn": {
        "label": "Alltid på (dygnet runt)",
        "help": "Sensorer i den här zonen utlöser larmet direkt i alla tillstånd, även Avlarmat och under ut- eller ingångsfördröjningar. Inget läge kan stänga av dem. Använd det för gas-, vatten- eller sabotagesensorer som måste få sirenen att ljuda.",
        "warning": "Larmet, sirenerna och larmreaktionerna går igång dag och natt, även när du är hemma och larmet är avlarmat. Lägg bara till sensorer som alltid måste utlösa larm.",
        "badge": "Alltid på",
        "impact": "Direkt i alla tillstånd, även Avlarmat"
      },
      "confirmation": {
        "label": "Kräver en andra sensor",
        "help": "En enskild sensor utlöser inte larmet. En annan sensor i den här zonen måste också utlösas inom tidsfönstret. Minskar falsklarm från en felaktig eller överkänslig sensor.",
        "notWithAlwaysOn": "Inte tillgängligt för en zon som alltid är på, som utlöser direkt.",
        "window": "Bekräftelsefönster",
        "note": "En enskild utlösning registreras bara i historiken. En enda dörrkontakt i den här zonen utlöser inte larmet själv.",
        "needsTwo": "Bekräftelse med två sensorer kräver minst två sensorer i zonen.",
        "windowRange": "Bekräftelsefönstret måste vara 10 till 600 sekunder.",
        "badge": "Andra sensorn inom {seconds} s"
      },
      "deleteZone": "Ta bort zon",
      "sensorsInZone": "Sensorer i den här zonen",
      "noSensorsDiscovered": "Inga sensorer har upptäckts ännu",
      "assignedSensors": "Tilldelade sensorer",
      "sensorCount": "{{count}} sensorer",
      "sensorCount_one": "{{count}} sensor",
      "unassignedDescription": "{{count}} sensorer i ingen zon",
      "unassignedDescription_one": "{{count}} sensor i ingen zon",
      "builtin": {
        "entrance": "Entré",
        "perimeter": "Omkrets",
        "interior": "Inomhus",
        "unassigned": "Otilldelade"
      },
      "summary": {
        "zones": "Zoner",
        "empty": "Tomma zoner",
        "assigned": "Tilldelade sensorer",
        "unassigned": "Otilldelade sensorer",
        "label": "Sammanfattning av zonkonfigurationen"
      },
      "instant": "Direkt",
      "modeImpact": "Påverkan på lägen",
      "entryDelay": "Ingångsfördröjning",
      "deleteDialog": {
        "title": "Ta bort zon",
        "confirm": "Ta bort zon",
        "delays": "Referenser till anpassade fördröjningar",
        "sensors": "Sensorer utan annan zon blir otilldelade",
        "modes": "Aktiverade lägen använder den här zonen",
        "question": "Ta bort {{zone}}? Granska påverkan innan du fortsätter.",
        "result": "Själva sensorerna behålls. En sensor blir otilldelad bara när den inte har något annat vanligt zonmedlemskap. Larmlägen och tidsinställningar ändras inte i övrigt."
      },
      "reviewModes": "Granska lägen",
      "customDelay": "{{seconds}} s anpassad",
      "zoneIdentity": "Zonens identitet",
      "manageSensors": "Hantera sensorer",
      "assignSensors": "Tilldela sensorer",
      "modeCount": "{{count}} aktiva lägen",
      "modeCount_one": "{{count}} aktivt läge",
      "notUsedByModesShort": "Används inte av lägen",
      "noSensors": "Inga sensorer tilldelade",
      "expand": "Visa zondetaljer",
      "entryDelayCount": "{{count}} med ingångsfördröjning",
      "entryDelayCount_one": "{{count}} med ingångsfördröjning",
      "collapse": "Dölj zondetaljer",
      "emptyState": {
        "title": "Skapa din första skyddszon",
        "body": "Zoner grupperar sensorer i områden som påslagna lägen kan skydda. Lägg till en zon nu och tilldela sedan upptäckta sensorer."
      },
      "unassignedEmpty": "Alla upptäckta sensorer är tilldelade",
      "notUsedByModes": "Den här zonen används inte av något aktiverat larmläge.",
      "unassignedHelp": "Nya sensorer som ännu inte är tilldelade visas här.",
      "emptyZoneHelp": "Tilldela sensorer nu eller låt zonen vänta på framtida enheter.",
      "modeImpactHelp": "En ändring av zonmedlemskap påverkar varje aktiverat läge som skyddar den här zonen.",
      "sensorPickerHelp": "Välj sensorerna som skyddas av den här zonen. En sensor kan tillhöra mer än en vanlig zon.",
      "subtitle": "Organisera larmsensorer i tydliga skyddsområden och granska hur varje zon deltar i de påslagna lägena.",
      "membershipWarning": "Ändrat medlemskap påverkar {{count}} aktiverade lägen som använder den här zonen. Granska deras skydd efter att du har sparat.",
      "membershipWarning_one": "Ändrat medlemskap påverkar {{count}} aktiverat läge som använder den här zonen. Granska dess skydd efter att du har sparat.",
      "unassignedWarning": "De här sensorerna har ingen zon och räknas därför i varje påslagsläge. Välj en zon för var och en.",
      "overlapReview": {
        "back": "Tillbaka",
        "memberships": "Zoner: {{zones}}",
        "confirm": "Bekräfta delat medlemskap",
        "delayConflictTitle": "Justera zonfördröjningarna innan du sparar",
        "title": "Bekräfta delat sensormedlemskap",
        "modes": "Potentiellt påverkade lägen: {{modes}}",
        "delayConflict": "{{sensor}} har motstridiga effektiva fördröjningar i {{mode}}: {{zones}}.",
        "body": "Dessa sensorer tillhör redan en annan vanlig zon. Granska det delade skyddet innan du sparar.",
        "warning": "Att aktivera en zon som innehåller en delad sensor skyddar den fysiska sensorn. En händelse utvärderas bara en gång."
      },
      "alsoBelongsTo": "Tillhör även {{zones}}",
      "chooseZone": "Välj en zon",
      "elsewhere": {
        "updated": "Den här zonen ändrades just på annat håll. Ändringarna visas nu även här.",
        "conflict": "Detta ändrades också på annat håll: {{changes}}. När du sparar behålls din version.",
        "deleted": "Den här zonen togs bort på annat håll. Stäng fönstret för att fortsätta."
      },
      "alertOnlyMember": "Endast avisering just nu: den meddelar dig men utlöser inte larmet. Markera den för att flytta den till den här zonen.",
      "zoneNameTaken": "Det finns redan en zon som heter ”{{name}}”. Välj ett annat namn."
    },
    "sensorTypes": {
      "door": "Dörr",
      "contact": "Kontakt",
      "window": "Fönster",
      "pir": "Rörelse (PIR)",
      "motion": "Rörelse",
      "rf": "RF-signal",
      "remote": "Fjärrkontroll / Knapp",
      "vibration": "Vibration",
      "smoke": "Rök",
      "co": "Kolmonoxid",
      "water": "Vatten",
      "unknown": "Okänd",
      "camera": "Kamera",
      "garage_door": "Garageport",
      "garage": "Garageport",
      "opening": "Öppning",
      "laser": "Laserstråle",
      "glass_break": "Glaskross",
      "tamper": "Sabotage",
      "gas": "Gas",
      "moisture": "Vattenläcka",
      "leak": "Vattenläcka",
      "occupancy": "Närvaro",
      "presence": "Närvaro",
      "heat": "Värme",
      "sound": "Ljud",
      "safety": "Säkerhet"
    },
    "sensors": {
      "title": "Sensorer",
      "managed": "Hanterade sensorer",
      "unmanaged": "Ohanterade sensorer",
      "integratedRfBridge": "Sensorer i den integrerade RF Bridge",
      "externalRfBridge": "Kompatibilitetssensorer för extern RF Bridge",
      "external": "Externa sensorer",
      "custom": "Egna sensorer",
      "externalEventNormalization": "Normalisering av externa händelser",
      "addSensor": "Lägg till sensor",
      "promoteToManaged": "Gör hanterad",
      "resetStats": "Nollställ statistik",
      "clearHistory": "Rensa historik",
      "inject": "Injicera",
      "reportStatistics": "Rapportera statistik",
      "noCustomSensors": "Inga egna sensorer ännu - lägg till en nedan eller så visas de här när de görs hanterade.",
      "unmanagedDescription": "{{count}} har aktivitetshistorik men ingen hanterad post",
      "unmanagedDescription_one": "{{count}} har aktivitetshistorik men ingen hanterad post",
      "unmanagedHelp": "har aktivitetshistorik men ingen hanterad post",
      "unmanagedBadge": "Ohanterad",
      "lastSeen": "Senast sedd",
      "origins": {
        "integratedRfBridge": "RF Bridge intern",
        "externalRfBridge": "RF Bridge extern kompatibilitet",
        "external": "Extern"
      },
      "fields": {
        "sensorId": "Sensor-ID",
        "sensorIdHelp": "Endast gemener, siffror och understreck",
        "sensorName": "Sensornamn",
        "displayName": "Visningsnamn",
        "stateOverride": "Tillståndsåsidosättning (valfritt)",
        "stateOverrideHelp": "t.ex. ”open” - lämna tomt för automatisk identifiering",
        "alarmStateOverride": "Åsidosättning av larmtillstånd (valfritt)",
        "alarmStateOverrideHelp": "Lämna tomt för att använda aktuellt larmtillstånd",
        "removeFromZones": "Ta bort från zoner",
        "removeFromZonesHelp": "Ta bort den här sensorn från alla konfigurerade larmzoner.",
        "removeFromHeatmap": "Ta bort från värmekartan",
        "removeFromHeatmapHelp": "Dölj den här sensorn från värmekartan men behåll den vanliga aktivitetshistoriken.",
        "clearHistoryHelp": "Ta bort den här sensorns aktivitetshistorik och värmekarte-/statistikdata permanent.",
        "eventType": "Händelsetyp",
        "maps": "Mappar",
        "label": "Etikett",
        "haEventType": "HA-händelsetyp",
        "mqttPerSensorTopic": "Tillståndsämne per sensor",
        "mqttGenericSensorEvent": "Generiskt MQTT sensor_event-ämne",
        "mqttGenericSensorEventHelp": "Den här sensorn lyssnar via det delade MQTT sensor_event-ämnet. Payloaden måste innehålla den här sensorns ID.",
        "activeOpenPayloads": "Aktiva/öppna payloads",
        "inactiveClosedPayloads": "Inaktiva/stängda payloads",
        "binarySensorEntityHelp": "Endast binary_sensor-entiteter stöds som larmingångar i den här versionen.",
        "sensorType": "Sensortyp"
      },
      "bindings": {
        "entityBindings": "Entitetskopplingar",
        "noBindings": "Inga kopplingar - sensorn tar bara emot RF-händelser",
        "addBinding": "Lägg till koppling",
        "addEntityBinding": "Lägg till entitetskoppling",
        "entityBinding": "Entitetskoppling",
        "rfBridgeEvent": "RF Bridge-händelse",
        "manualOnly": "Endast manuell",
        "entityId": "Entitets-ID",
        "activeStates": "Aktiva tillstånd (kommaseparerade)",
        "activeStatesHelp": "Standard: ”on”",
        "kinds": {
          "ha_entity_state": "Entitetskoppling",
          "rf_bridge_event": "RF Bridge-händelse",
          "manual": "Endast manuell",
          "mqtt_state": "MQTT-tillståndsämne",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "mqttStateTopic": "MQTT-tillståndsämne",
        "enableBinding": "Aktivera koppling",
        "mqttHelp": "MQTT-kopplingar omvandlar befintliga MQTT-enhetsmeddelanden till sensorhändelser i Home Alarm.",
        "topic": "Ämne",
        "topicHelp": "Jokertecken stöds inte i v1.1.",
        "payloadFormatText": "Textpayload",
        "payloadFormatJson": "JSON-payload",
        "qos": "QoS",
        "ignoreRetained": "Ignorera retained-meddelanden",
        "ignoreRetainedHelp": "Rekommenderas. Retained MQTT-meddelanden bör vanligtvis inte utlösa larm.",
        "retainedCanTriggerAlarm": "Retained-meddelanden kan utlösa larm",
        "retainedCanTriggerAlarmHelp": "Aktivera bara detta om du förstår risken med återspelade retained-tillstånd.",
        "openPayloads": "Payloads för öppen",
        "closedPayloads": "Payloads för stängd",
        "activePayloads": "Payloads för aktiv",
        "inactivePayloads": "Payloads för inaktiv",
        "wetPayloads": "Payloads för våt",
        "dryPayloads": "Payloads för torr",
        "detectedPayloads": "Payloads för detekterad",
        "clearPayloads": "Payloads för vilande",
        "jsonSensorIdPath": "JSON-sökväg för sensor-ID",
        "jsonSensorIdPathHelp": "Punktsökväg som används för delade ämnen, till exempel payload.id",
        "jsonStatePath": "JSON-sökväg för tillstånd",
        "jsonStatePathHelp": "Krävs i JSON-läge, till exempel state eller payload.state",
        "jsonEventPath": "JSON-sökväg för händelse",
        "jsonEventPathHelp": "Valfritt. Åsidosätter den härledda händelsen när den finns.",
        "jsonNamePath": "JSON-sökväg för namn",
        "jsonNamePathHelp": "Valfri åsidosättning av visningsnamn, endast för historik/loggning.",
        "matchSensorId": "Matcha sensor-ID",
        "matchSensorIdHelp": "Rekommenderas för delade JSON-ämnen så att ett ämne kan mata flera hanterade sensorer.",
        "retainedWarning": "Tillåt inte att retained-meddelanden utlöser larm om du inte uttryckligen vill att återspelade retained-tillstånd ska gå in i larmkedjan.",
        "validation": {
          "entityIdRequired": "Entitets-ID krävs",
          "topicRequired": "Ämne krävs",
          "wildcardsNotSupported": "MQTT-jokertecken stöds inte här ännu",
          "invalidQos": "QoS måste vara 0, 1 eller 2",
          "payloadMappingRequired": "Lägg till minst en payloadmappning för textläge",
          "jsonStatePathRequired": "JSON-sökväg för tillstånd krävs",
          "payloadMappingOverlap": "Samma normaliserade värde kan inte betyda både aktiv och inaktiv: {{values}}",
          "invalidNumber": "Ange ett heltal från 0 till {{max}}."
        },
        "editBinding": "Redigera koppling",
        "normalization": "Payloadnormalisering",
        "trimWhitespace": "Trimma omgivande blanksteg",
        "trimWhitespaceHelp": "Tar bort mellanslag, tabbar och radslut före matchning.",
        "normalizeLineEndings": "Normalisera radslut",
        "normalizeLineEndingsHelp": "Behandlar Windows- och Unix-radslut på samma sätt.",
        "caseSensitive": "Skiftlägeskänslig matchning",
        "caseSensitiveHelp": "När detta är aktiverat är ON och on olika payloads.",
        "stripSurroundingQuotes": "Ta bort matchande omgivande citattecken",
        "stripSurroundingQuotesHelp": "Avancerat kompatibilitetsalternativ för enheter som inkluderar bokstavliga citattecken.",
        "unknownPayloadPolicy": "Beteende vid okänd payload",
        "rejectKeepState": "Avvisa och behåll aktuellt sensortillstånd",
        "removeKeepsSensor": "Om du tar bort en koppling behålls den hanterade sensorn och dess sensor-ID reserveras. Använd Ta bort sensor för att ta bort sensorn och frigöra dess ID.",
        "autoClearSeconds": "Vilande efter (sekunder)",
        "burstAndHealth": "Upprepningar och övervakning",
        "retriggerSeconds": "Upprepningsfönster (sekunder)",
        "supervisionHours": "Rapportera saknad efter (timmar)",
        "presetHealth": "Ställs även in av den guidade konfigurationen: {{fields}}.",
        "supervisionHoursHelp": "Markera sensorn som tyst och avisera när inget kommit in på så här länge. 0 eller tomt stänger av det.",
        "autoClearSecondsHelp": "För sensorer som bara rapporterar när de utlöses: återgå till vilande efter den här tiden. Ignoreras när sensorn rapporterar sitt eget vilovärde.",
        "retriggerSecondsHelp": "Upprepningar av samma aktiva meddelande inom det här fönstret räknas som en händelse. Användbart för RF-sensorer som skickar sin kod flera gånger.",
        "entityMissing": "Home Assistant har ingen entitet som heter {{entity}}. Kontrollera stavningen. Tills den finns skyddar den här sensorn ingenting."
      },
      "dialogs": {
        "injectEvent": "Injicera händelse",
        "injectHelp": "Skickar manuellt in en sensorhändelse i larmkedjan som om sensorn hade utlösts.",
        "resetStatsHelp": "Detta nollställer analysdata för {{name}}. Aktivitetshistoriken finns kvar och går att bläddra i.",
        "clearHistoryWarning": "Detta tar bort alla aktivitetsloggposter för den här sensorn permanent, för alla datum. Det går inte att ångra. Statistiken nollställs också.",
        "clearHistoryCannotUndo": "Detta tar bort alla aktivitetsloggposter för den här sensorn permanent, för alla datum. Det går inte att ångra.",
        "typeSensorNameToConfirm": "Skriv sensorns namn för att bekräfta",
        "deleteSensor": "Ta bort sensor",
        "deleteWarning": "Tar bort den hanterade posten för {{name}}. Aktivitetshistoriken bevaras om du inte uttryckligen rensar den nedan."
      },
      "actions": {
        "injecting": "Injicerar...",
        "clearAllHistory": "Rensa all historik",
        "addMqttSensor": "Lägg till MQTT-sensor",
        "addCustomSensor": "Lägg till egen sensor",
        "addHaEntitySensor": "Lägg till HA-entitetssensor",
        "addFromDevices": "Lägg till från Enheter",
        "openRfBridge": "Öppna RF Bridge",
        "promoteToMqtt": "Gör om till MQTT",
        "promoteToCustom": "Gör om till egen",
        "promoteToHaEntity": "Gör om till HA-entitet",
        "configureMqttBinding": "Konfigurera MQTT-koppling",
        "configureEntityBinding": "Konfigurera entitetskoppling",
        "injectAccepted": "Sensorhändelsen godkändes för bearbetning."
      },
      "validation": {
        "sensorIdRequired": "Sensor-ID krävs",
        "sensorIdFormat": "ID måste bestå av gemener, siffror eller understreck",
        "sensorNameRequired": "Sensornamn krävs",
        "sensorIdExists": "Det finns redan en sensor med det här ID:t",
        "injectFailed": "Injektionen misslyckades",
        "nameDoesNotMatch": "Namnet stämmer inte - skriv sensorns namn exakt för att bekräfta",
        "nameDoesNotMatchClearHistory": "Namnet stämmer inte - skriv sensorns namn exakt för att rensa historiken",
        "labelRequired": "Etikett krävs",
        "eventTypeRequired": "Händelsetyp krävs",
        "sensorIdMappingRequired": "Fältmappning för sensor_id krävs - systemet måste kunna identifiera sensorn",
        "binarySensorRequired": "Använd en binary_sensor-entitet för larmingångar"
      },
      "externalEventHelp": "Mappa egna HA-händelsetyper till larmkedjan genom att definiera vilka inkommande händelsefält som motsvarar sensor_id, namn, typ och tillstånd. Omappade fält använder säkra reservvärden.",
      "noExternalEventSources": "Inga externa händelsekällor konfigurerade.",
      "externalSources": {
        "notes": {
          "sensorId": "Identifierar sensorn",
          "sensorName": "Tomt fält använder sensorns ID",
          "state": "Till exempel motion eller open; kan lämnas tomt",
          "time": "Tomt fält använder aktuell tid",
          "unused": "Sparas med händelsen men används inte av larmet"
        },
        "add": "Lägg till extern händelsekälla",
        "edit": "Redigera extern händelsekälla"
      },
      "sections": {
        "integratedRfBridge": "Sensorer i den integrerade RF Bridge",
        "integratedRfBridgeDesc": "Sensorer som ägs av den integrerade RF Bridges ihopparnings- och importflöde.",
        "mqtt": "MQTT-sensorer",
        "mqttDesc": "Sensorer som styrs av generiska MQTT sensor_event-payloads eller MQTT-tillståndsämneskopplingar per sensor.",
        "haEntity": "HA-entitetssensorer",
        "haEntityDesc": "Home Assistant binary_sensor-entiteter kopplade som larmingångar.",
        "custom": "Egna sensorer",
        "customDesc": "Manuella sensorer, platshållare, testsensorer eller sensorer från externa integrationer som inte tillhör någon särskild källhanterare.",
        "unmanaged": "Ohanterade sensorer",
        "unmanagedDesc": "Sensorer med aktivitetshistorik men ingen hanterad post.",
        "externalNormalization": "Normalisering av externa händelser",
        "externalNormalizationDesc": "Mappa egna Home Assistant-händelsetyper till larmkedjan genom att definiera vilka inkommande händelsefält som motsvarar sensor-ID, namn, typ, tillstånd och händelse."
      },
      "empty": {
        "noRfBridgeSensors": "Inga sensorer i den integrerade RF Bridge. Para ihop eller importera sensorer från fliken RF Bridge.",
        "noMqttSensors": "Inga MQTT-sensorer ännu.",
        "noHaEntitySensors": "Inga HA-entitetssensorer. Lägg till en från Enheter -> Larmingångar.",
        "noCustomSensors": "Inga egna sensorer ännu."
      },
      "warnings": {
        "rfBridgeDisabled": "Den integrerade RF Bridge är inaktiverad. Befintliga RF-sensorer finns kvar för historik, zoner och inställningar, men live-RF-inmatning är inaktiverad.",
        "mqttDisabled": "MQTT-bryggan är inaktiverad. Befintliga MQTT-sensorer lagras men tar inte emot MQTT-uppdateringar."
      },
      "details": {
        "genericMqttSensorEvent": "Generisk MQTT sensor_event-källa",
        "entity": "Entitet",
        "rfBridgeBinding": "RF Bridge-koppling",
        "sourceHint": "Källa",
        "format": "Format"
      },
      "badges": {
        "haEntityExposed": "HA-entitet exponerad",
        "internalOnly": "Endast internt"
      },
      "delete": {
        "title": "Ta bort sensor",
        "description": "Ta bort {{name}} ({{id}}) och alla dess aktiva kopplingar permanent.",
        "dependencies": "Berörd aktiv konfiguration",
        "bindingsRemoved": "{{count}} kopplingar tas bort.",
        "bindingsRemoved_one": "{{count}} koppling tas bort.",
        "membershipsRemoved": "{{count}} zon- eller lägesmedlemskap tas bort.",
        "membershipsRemoved_one": "{{count}} zon- eller lägesmedlemskap tas bort.",
        "rulesDisabled": "{{count}} sensoraviserings- eller receptregler inaktiveras.",
        "rulesDisabled_one": "{{count}} sensoraviserings- eller receptregel inaktiveras.",
        "historyPreserved": "Historisk aktivitet och analysdata förblir läsbara.",
        "releaseId": "Sensor-ID {{id}} blir tillgängligt för omedelbar återanvändning.",
        "confirm": "Ta bort sensor",
        "success": "{{name}} togs bort. ID {{id}} är nu tillgängligt.",
        "failed": "Sensorn kunde inte tas bort.",
        "instanceMismatch": "Den här sensorn ändrades efter att dialogrutan öppnades. Uppdatera innan du tar bort den.",
        "idNowAvailable": "ID {{id}} är nu tillgängligt."
      },
      "help": {
        "openAria": "Öppna hjälp för Sensorer",
        "links": {
          "custom": "Så fungerar egna sensorer",
          "ha": "Så fungerar sensorer från Home Assistant-entiteter",
          "rf": "Så fungerar ägandet av RF-sensorer",
          "mqtt": "Så fungerar MQTT-sensorkopplingar",
          "unmanaged": "Granska ohanterade aktivitetskällor",
          "externalEvents": "Så fungerar normalisering av externa händelser"
        },
        "panelDescription": "Hantera sensoridentitet, källkopplingar, larmdeltagande och diagnostik för RF, MQTT, Home Assistant och egna integrationer."
      },
      "modern": {
        "filters": {
          "custom": "Egen",
          "all": "Alla",
          "unmanaged": "Ohanterade",
          "event_mappings": "Händelsemappningar",
          "source": "Filtrera efter källa",
          "status": "Filtrera efter status",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "camera": "Kamera"
        },
        "details": {
          "zone": "Zon",
          "origin": "Ursprung",
          "bindings": "Kopplingar",
          "currentState": "Aktuellt tillstånd",
          "activeModes": "Aktiv i lägen",
          "sourceBinding": "Källa och koppling",
          "participation": "Larmdeltagande",
          "zoneModes": "Påverkan på zoner och lägen",
          "identity": "Identitet och deltagande",
          "normalPolicy": "Normalt larmdeltagande",
          "policy": "Policy",
          "bindingHealth": "Kopplingens hälsa"
        },
        "title": "Sensorer",
        "summary": {
          "disabled": "Inaktiverade",
          "attention": "Kräver åtgärd",
          "label": "Sensorsammanfattning",
          "total": "Hanterade sensorer",
          "enabled": "Aktiverade",
          "unassigned": "Otilldelade",
          "alertOnly": "Endast avisering"
        },
        "status": {
          "disabled": "Inaktiverade",
          "all": "Alla statusar",
          "needs_attention": "Kräver åtgärd",
          "enabled": "Aktiverade",
          "alert_only": "Endast avisering",
          "unassigned": "Otilldelade"
        },
        "actions": {
          "configure": "Konfigurera",
          "openRf": "Öppna RF Bridge",
          "openMqtt": "Öppna MQTT-hanteraren",
          "openZones": "Öppna Zoner",
          "openModes": "Öppna Lägen",
          "addMapping": "Lägg till mappning",
          "openAlerts": "Öppna Sensoraviseringar",
          "more": "Fler sensoråtgärder",
          "expand": "Visa sensordetaljer",
          "collapse": "Dölj sensordetaljer",
          "splitCameraChannel": "Separera sensor",
          "channelSplit": "Detekteringen flyttades till en egen sensor. Tilldela dess zon under Zoner."
        },
        "addSensor": "Lägg till sensor",
        "groups": {
          "mqtt": {
            "title": "MQTT-sensorer",
            "description": "Sensorer som styrs av generiska MQTT-händelser eller tillståndsämneskopplingar."
          },
          "custom": {
            "title": "Egna sensorer",
            "description": "Manuella sensorer och sensorer från externa integrationer som hanteras direkt av RUBISE."
          },
          "unmanaged": {
            "title": "Ohanterade sensorer",
            "description": "Aktivitetsposter som ännu inte har någon hanterad sensoridentitet."
          },
          "attention": "{{count}} kräver åtgärd",
          "attention_one": "{{count}} kräver åtgärd",
          "integrated_rf_bridge": {
            "title": "Sensorer i den integrerade RF Bridge",
            "description": "Ihopparade sensorer som ägs av den integrerade RF Bridge."
          },
          "event_mappings": {
            "title": "Normalisering av externa händelser",
            "description": "Mappningar som översätter egna Home Assistant-händelser till normaliserad sensoraktivitet."
          },
          "ha_entity": {
            "description": "Home Assistant-entiteter kopplade som larmingångar.",
            "title": "Sensorer från Home Assistant-entiteter"
          },
          "count": "{{count}} objekt",
          "count_one": "{{count}} objekt",
          "camera": {
            "title": "Kamerasensorer",
            "description": "Kameradetekteringar som hanteras via den centrala sensorkedjan."
          }
        },
        "addFromHa": "Lägg till från Home Assistant",
        "pairRf": "Para ihop RF-sensor",
        "search": "Sök sensorer",
        "addMqtt": "Lägg till MQTT-sensor",
        "health": {
          "healthy": "Kopplingen fungerar",
          "available": "Entiteten är tillgänglig",
          "sourceUnavailable": "Källan är otillgänglig",
          "manual": "Ingen automatisk koppling",
          "missingBinding": "Obligatorisk koppling saknas",
          "deviceIssue": "Enheten kräver åtgärd"
        },
        "addCustom": "Lägg till egen sensor",
        "lastActivity": "Senaste aktivitet: {{value}}",
        "empty": {
          "noMatchesTitle": "Inga matchande sensorer",
          "noMappings": "Inga externa händelsemappningar matchar de aktuella filtren.",
          "noUnmanaged": "Inga ohanterade aktivitetsposter matchar de aktuella filtren.",
          "noMatches": "Ändra sökningen eller filtren, eller lägg till en sensor för den här källan."
        },
        "subtitle": "Hantera sensoridentitet, källkopplingar, larmdeltagande, zoner, aktivitet och diagnostik.",
        "badges": {
          "alertOnly": "Endast avisering",
          "unassigned": "Otilldelade"
        }
      },
      "guidedTest": {
        "setup": {
          "zones": "Zoner",
          "sensors": "Sensorer",
          "phases": "Testfaser",
          "name": "Sessionsnamn",
          "duration": "Sessionens varaktighet",
          "namePlaceholder": "Installationstest",
          "noMode": "Inget referensläge",
          "session": "Konfiguration av testsession",
          "mode": "Referenslarmläge",
          "acknowledge": "Jag förstår att det här är ett skuggtest och att det riktiga larmet förblir avlarmat.",
          "notificationTarget": "Aviseringsmål",
          "credentials": "Behörigheter och läsare",
          "actionTargets": "Åtgärds- och sirenmål",
          "outputs": "Aviseringar och utgångar",
          "credentialsHelp": "Välj de verkliga behörigheter och läsare som får användas under skuggsessionen.",
          "outputsHelp": "Välj valfria aviserings- och utgångsmål. Aviseringar använder den vanliga leveranskedjan. En vald utgång körs först efter uttrycklig bekräftelse och auktorisering med administratörs-PIN.",
          "readers": "Behörighetsläsare",
          "sessionType": "Sessionstyp",
          "presets": "Snabba testförinställningar"
        },
        "metrics": {
          "passed": "Godkända",
          "attention": "Kräver åtgärd",
          "total": "Valda",
          "progress": "Förlopp",
          "credentials": "Observerade behörigheter"
        },
        "actions": {
          "resume": "Återuppta",
          "start": "Starta test",
          "finish": "Avsluta testet",
          "sessions": "Testsessioner",
          "run": "Kör guidat test",
          "needsReview": "Behöver granskas",
          "retest": "Testa igen",
          "pause": "Pausa",
          "inaccessible": "Markera som oåtkomlig",
          "skip": "Hoppa över",
          "sendNotification": "Skicka testavisering",
          "testOutput": "Kör fokuserat test",
          "adminPin": "Administratörs-PIN",
          "liveTitle": "Fokuserat livetest av utgång",
          "rehearseDelays": "Kör skuggrepetition av fördröjningar",
          "none": "Inget åtgärds- eller sirenmål valdes för den här sessionen.",
          "confirmOutput": "Köra ett fokuserat livetest av {target}? Den valda enheten kan slå om, låta eller röra sig. Larmets tillstånd ändras inte.",
          "liveWarning": "Det här valfria testet kan aktivera den valda enheten. Det kräver uttrycklig bekräftelse och en administratörs-PIN. Det larmar aldrig på eller av RUBISE."
        },
        "tabs": {
          "reports": "Rapporter",
          "session": "Testsession"
        },
        "phases": {
          "review": "Slutgranskning",
          "walk_test": "Sensorgångtest",
          "notifications": "Granskning av aviseringar",
          "actions": "Granskning av åtgärder och utgångar",
          "delays": "Granskning av fördröjningar",
          "credentials": "Behörighetstest"
        },
        "events": "Observerade händelser",
        "session": {
          "expires": "Sessionen går ut {{value}}"
        },
        "phaseResult": {
          "inaccessible": "Kunde inte nås på ett säkert sätt under den här sessionen.",
          "reviewed": "Granskad i skuggläge; kontrollerad liveverifiering kan fortfarande krävas."
        },
        "waiting": "Väntar på fysisk sensoraktivitet...",
        "reports": {
          "empty": "Inga rapporter från guidade tester finns ännu.",
          "json": "Ladda ned JSON",
          "csv": "Ladda ned CSV"
        },
        "shadow": {
          "title": "Skuggtest: det riktiga larmet förblir avlarmat",
          "body": "Valda fysiska sensor- och behörighetshändelser observeras utan att starta ingångsfördröjning, utlösa larmet, köra recept eller styra hårdvara."
        },
        "notReady": "Testet kan inte startas förrän beredskapskontrollerna är godkända.",
        "errors": {
          "acknowledge": "Bekräfta säkerhetsbegränsningen för skuggtestet innan du startar.",
          "popupBlocked": "Webbläsaren blockerade utskriftsfönstret. Tillåt popup-fönster för Home Assistant och försök igen."
        },
        "phaseHelp": {
          "review": "Bekräfta resultat, begränsningar och uppföljningsarbete innan du slutför rapporten.",
          "delays": "Granska det valda lägets ingångs- och utgångstider utan att starta en livenedräkning.",
          "actions": "Granska sirener, reläer, MQTT, ESPHome och receptutgångar. Den här skuggsessionen aktiverar dem inte.",
          "notifications": "Granska routningen och använd det befintliga kontrollerade aviseringstestet när leveransverifiering krävs.",
          "credentials": "Visa godkända behörigheter vid deras vanliga läsare. Skanningen observeras men ingen larmåtgärd körs.",
          "walk_test": "Aktivera varje vald fysisk sensor. Kontakter måste öppnas och stängas; rörelsesensorer behöver en aktivering."
        },
        "subtitle": "Verifiera sensorer, behörigheter, fördröjningar, aviseringar och utgångar i en kontrollerad skuggsession.",
        "status": {
          "passed": "Godkänd",
          "needs_review": "Behöver granskas",
          "skipped": "Överhoppad",
          "active": "Aktiv",
          "paused": "Pausad",
          "cancelled": "Avbruten",
          "expired": "Utgången",
          "failed": "Misslyckad",
          "unavailable": "Otillgänglig",
          "denied": "Nekad",
          "waiting": "Väntar",
          "starting": "Startar",
          "completed": "Slutförd",
          "recognized": "Igenkänd",
          "in_progress": "Pågår",
          "inaccessible": "Oåtkomlig",
          "idle": "Körs inte"
        },
        "event": {
          "pause": "Testet pausades",
          "start": "Testet startade",
          "resume": "Testet återupptogs",
          "finish": "Testet avslutades",
          "cancel": "Testet avbröts",
          "skip": "Sensor överhoppad",
          "phase_result": "Fasresultat registrerat",
          "retest_sensor": "Omtest av sensor startade",
          "sensor_observed": "Fysisk sensor observerad",
          "needs_review": "Sensor markerad för granskning",
          "observation_ignored": "Osäker observation ignorerades",
          "inaccessible": "Sensor markerad som oåtkomlig",
          "out_of_scope_sensor_observed": "Sensor utanför omfånget observerades på ett säkert sätt",
          "credential_observed": "Behörighet observerad"
        },
        "unknownReader": "Okänd läsare",
        "confirm": {
          "finish": "Avsluta det här guidade testet och skapa dess rapport?",
          "cancel": "Avbryta det här guidade testet? Redan insamlade observationer finns kvar i rapporten.",
          "finishIncomplete": "{{count}} valda sensorer är fortfarande ofullständiga. Avsluta testet och registrera dem som behöver åtgärdas?",
          "finishIncomplete_one": "{{count}} vald sensor är fortfarande ofullständig. Avsluta testet och registrera den som behöver åtgärdas?"
        },
        "credentials": {
          "waiting": "Visa en riktig behörighet vid en konfigurerad läsare. Igenkänningen registreras, men ingen larmåtgärd körs."
        },
        "title": "Guidat larmtest",
        "presets": {
          "full_installation": "Hela installationen",
          "credentials": "Behörigheter och läsare",
          "sensors": "Alla larmsensorer",
          "notifications": "Endast aviseringar",
          "actions": "Endast sirener och åtgärder"
        },
        "sessionTypes": {
          "full_installation": "Hela installationen",
          "failed_items_retest": "Testa misslyckade punkter igen",
          "selected_sensors": "Valda sensorer",
          "selected_zones": "Valda zoner",
          "post_maintenance": "Kontroll efter underhåll"
        },
        "delays": {
          "exit": "Utgångsfördröjning",
          "entry": "Ingångsfördröjning",
          "trigger": "Utlösningsfördröjning",
          "mode": "Referensläge",
          "noMode": "Välj ett referensläge när du skapar sessionen för att repetera dess tidskonfiguration."
        },
        "readiness": {
          "warningTitle": "Beredskapsvarning",
          "session_already_active": "En guidad testsession är redan aktiv.",
          "alarm_not_disarmed": "Larma av innan du startar ett guidat test.",
          "system_restore_active": "Vänta tills systemåterställningen är klar.",
          "rf_pairing_active": "RF-ihopparning pågår och kan påverka sensorobservationerna.",
          "sos_incident_active": "Åtgärda den aktiva SOS- eller tvångsincidenten före testet.",
          "alarm_transition_or_incident_active": "Vänta tills den pågående larmövergången eller incidenten är klar.",
          "credential_enrollment_active": "Registrering av behörighet pågår och kan påverka observationerna av behörigheter."
        },
        "notifications": {
          "none": "Inget aviseringsmål valdes för den här sessionen."
        }
      },
      "mqttHealth": {
        "turnOn": "Slå på",
        "online": "Online",
        "offline": "Offline",
        "silent": "Tyst",
        "tamper": "Sabotage",
        "connection": "Anslutning",
        "unknown": "Okänd",
        "batteryLabel": "Batteri",
        "refresh": "Uppdatera",
        "signal": "Signal",
        "lastMessage": "Senaste meddelande",
        "state": "Tillstånd: {{value}}",
        "title": "MQTT-enhet",
        "recent": "Senaste meddelanden",
        "battery": "Batteri {{value}} %",
        "subscribed": "Lyssnar på ämne",
        "batteryLow": "Lågt batteri {{value}} %",
        "importZigbee2mqtt": "Importera från Zigbee2MQTT",
        "notReported": "Rapporteras inte av enheten",
        "listenFailed": "Det gick inte att börja lyssna.",
        "listen": "Lyssna efter nästa meddelande",
        "listening": "Lyssnar i 2 minuter. Utlös sensorn nu.",
        "noRecent": "Inga senaste meddelanden. Använd Lyssna och utlös sedan sensorn.",
        "inputOff": "MQTT-sensoringången är av. MQTT-sensorer ignoreras tills den är på."
      }
    },
    "sensorAlerts": {
      "title": "Sensoraviseringar",
      "rules": "Regler",
      "addRule": "Lägg till regel",
      "enable": "Aktivera sensoraviseringar",
      "enableDescription": "Skicka aviseringar när enskilda sensorer utlöses utanför ett larm",
      "noRules": "Inga regler konfigurerade. Lägg till en regel för att få aviseringar från enskilda sensorer.",
      "addRuleDialog": "Lägg till regel för sensoravisering",
      "editRuleDialog": "Redigera regel för sensoravisering",
      "deleteRule": "Ta bort regel",
      "monitoring": {
        "title": "Aviseringar från binära sensorer i Home Assistant",
        "description": "Aviseringar från binära sensorer i Home Assistant meddelar dig när valda sensorer upptäcker aktivitet, även när larmet är avlarmat. De utlöser inte larmet och ändrar inte larmets tillstånd.",
        "notAlarm": "Aviseringar från binära sensorer i Home Assistant är oberoende av larmpåslag. De skickar aviseringar och händelser men utlöser inte larmet."
      },
      "tabs": {
        "rules": "Regler",
        "active": "Senaste aviseringar",
        "settings": "Inställningar"
      },
      "actions": {
        "addRule": "Lägg till aviseringsregel",
        "addMonitoringAlert": "Lägg till avisering från binär sensor i Home Assistant",
        "addRuleShort": "Lägg till regel",
        "test": "Test",
        "edit": "Redigera",
        "delete": "Ta bort",
        "acknowledge": "Kvittera",
        "mute": "Tysta i 1 timme",
        "muteUntilCleared": "Tysta tills vilande",
        "save": "Spara",
        "cancel": "Avbryt",
        "createAlert": "Skapa avisering",
        "selectSensors": "Välj sensorer",
        "selectZones": "Välj zoner",
        "selectTargets": "Välj mål",
        "advancedSettings": "Avancerade inställningar",
        "saveSelection": "Spara urval",
        "saveTargets": "Spara mål",
        "saveAdvanced": "Spara avancerade inställningar",
        "addSensorAlert": "Lägg till aviseringsregel",
        "refreshHelp": "Läs in regler för sensoraviseringar och status för senaste aviseringar igen"
      },
      "dialog": {
        "addTitle": "Lägg till sensoravisering",
        "editTitle": "Redigera sensoravisering",
        "subtitle": "Skicka en avisering när valda sensorer eller zoner blir aktiva. Detta utlöser inte larmet.",
        "selectSensorsTitle": "Välj sensorer",
        "selectTargetsTitle": "Välj aviseringsmål",
        "advancedTitle": "Avancerade inställningar",
        "selectMonitoringSensorsTitle": "Välj övervakningssensorer"
      },
      "alertTypes": {
        "default": {
          "title": "Standard - all sensoraktivitet",
          "description": "Avisera när valda sensorer ändras eller blir aktiva."
        },
        "activity": {
          "title": "Aktivitet upptäckt",
          "description": "För rörelse-, närvaro-, vibrations- och ljudsensorer."
        },
        "opened": {
          "title": "Dörr/fönster öppnat",
          "description": "För dörrar, fönster, grindar, garageportar och brevlådesensorer."
        },
        "leftOpen": {
          "title": "Lämnad öppen",
          "description": "Avisera om en dörr, ett fönster, en grind eller en garageport förblir öppen för länge."
        },
        "safety": {
          "title": "Säkerhetsfara upptäckt",
          "description": "För sensorer för vattenläcka, rök, CO, gas, värme och säkerhet."
        },
        "deviceHealth": {
          "title": "Enheten kräver åtgärd",
          "description": "För sensorer med lågt batteri, sabotage, problem, otillgänglighet eller inaktuell status."
        },
        "unavailable": {
          "title": "Sensor otillgänglig",
          "description": "Avisera om valda sensorer förblir otillgängliga."
        },
        "silent": {
          "title": "Sensor tyst för länge",
          "description": "Avisera om valda sensorer inte har rapporterat på för länge."
        },
        "custom": {
          "title": "Egen binär avisering",
          "description": "Välj utlösarens beteende manuellt."
        }
      },
      "steps": {
        "template": "Välj mall"
      },
      "fields": {
        "ruleName": "Regelnamn",
        "sensors": "Sensorer",
        "targets": "Mål",
        "zones": "Zoner",
        "eventTypes": "Händelsetyper",
        "onlySpecificModes": "Endast i specifika lägen",
        "notifyGroups": "Avisera grupper",
        "notifySpecificDevices": "Avisera specifika enheter",
        "cooldown": "Väntetid",
        "cooldownSeconds": "Väntetid (sekunder)",
        "ruleEnabled": "Regeln aktiverad",
        "sensor": "Sensor",
        "trigger": "Utlösare",
        "duration": "Varaktighet (sekunder)",
        "noActivityDuration": "Varaktighet utan aktivitet (sekunder)",
        "notificationGroups": "Aviseringsgrupper",
        "repeat": "Upprepa aviseringar",
        "repeatInterval": "Upprepningsintervall",
        "notifyOnClear": "Avisera när vilande",
        "title": "Aviseringsnamn",
        "message": "Eget meddelande",
        "messagePreview": "Förhandsvisning av meddelande",
        "fireEvents": "Skicka Home Assistant-händelser",
        "defaultGroup": "Standardaviseringsgrupp",
        "showAcknowledged": "Visa kvitterade aviseringar",
        "severity": "Allvarlighetsgrad",
        "category": "Kategori",
        "alertType": "Aviseringstyp",
        "searchSensors": "Sök sensorer...",
        "notify": "Avisera",
        "summary": "Sammanfattning",
        "advancedOptions": "Avancerade alternativ",
        "notifyWhen": "Avisera när",
        "waitBeforeNotifying": "Vänta innan avisering",
        "activeStates": "Aktiva tillstånd",
        "clearStates": "Vilande tillstånd",
        "alarmStateCondition": "Endast när larmet är",
        "groups": "Grupper",
        "mobileDevices": "Mobila enheter",
        "customEventTargets": "Egna händelsemål",
        "sendTo": "Skicka till",
        "off": "Av",
        "source": "Källa",
        "schedule": "Schema",
        "searchZones": "Sök zoner",
        "devices": "Enheter",
        "modeFilter": "Lägesfilter",
        "searchMonitoringSensors": "Sök övervakningssensorer",
        "unknownBinaryClass": "Okänd binär klass"
      },
      "types": {
        "specificSensors": "Specifika sensorer",
        "zone": "Zon"
      },
      "eventTypes": {
        "any": "Valfri händelse",
        "motion": "Rörelse",
        "contact": "Kontakt (öppen/stängd)",
        "signal": "Signal förlorad",
        "vibration": "Vibration",
        "smoke": "Rök",
        "co": "CO",
        "water": "Vatten",
        "activity": "Aktivitet"
      },
      "categories": {
        "activity": "Aktivitet",
        "safety": "Säkerhet",
        "maintenance": "Underhåll",
        "perimeter": "Omkrets",
        "deviceHealth": "Enhetens hälsa",
        "custom": "Egen"
      },
      "severity": {
        "info": "Information",
        "warning": "Varning",
        "critical": "Kritisk",
        "emergency": "Nödläge"
      },
      "templates": {
        "activityDetected": {
          "title": "Aktivitet upptäckt",
          "description": "Använd för rörelse-, närvaro-, vibrations-, ljud- eller närvaroaktivitet."
        },
        "opened": {
          "title": "Dörr/fönster öppnat",
          "description": "Använd för dörrar, fönster, öppningar och garageportar."
        },
        "leftOpen": {
          "title": "Lämnad öppen",
          "description": "Avisera om en dörr, ett fönster eller en öppning förblir aktiv ett tag."
        },
        "waterLeak": {
          "title": "Vattenläcka",
          "description": "Kritisk avisering för läckage- eller fuktsensorer."
        },
        "smokeFire": {
          "title": "Rök / brand",
          "description": "Nödavisering för rök- eller värmesensorer."
        },
        "coGas": {
          "title": "CO / gas",
          "description": "Nödavisering för kolmonoxid- eller gassensorer."
        },
        "tamperDetected": {
          "title": "Sabotage upptäckt",
          "description": "Kritisk avisering för sabotage- eller problemsensorer."
        },
        "batteryLow": {
          "title": "Lågt batteri",
          "description": "Underhållsavisering för batteri- eller problemsensorer."
        },
        "sensorUnavailable": {
          "title": "Sensor otillgänglig",
          "description": "Varna om en binär sensor i Home Assistant förblir otillgänglig."
        },
        "sensorSilent": {
          "title": "Sensor tyst för länge",
          "description": "Varna om en hanterad sensor eller binär sensor inte har rapporterat på för länge."
        },
        "customBinary": {
          "title": "Egen avisering från binär sensor i Home Assistant",
          "description": "Skapa en egen avisering för hanterade sensorer eller binary_sensor-entiteter."
        }
      },
      "triggers": {
        "becomesActive": "Sensorn blir aktiv",
        "staysActive": "Sensorn förblir aktiv ett tag",
        "becomesInactive": "Sensorn blir inaktiv",
        "anyChange": "Sensorn ändrar tillstånd",
        "unavailableFor": "Sensorn är otillgänglig",
        "noActivityFor": "Sensorn har inte rapporterat på ett tag"
      },
      "durations": {
        "immediately": "Direkt",
        "seconds30": "30 sekunder",
        "minute1": "1 minut",
        "minutes5": "5 minuter",
        "minutes10": "10 minuter",
        "minutes30": "30 minuter",
        "hour1": "1 timme",
        "hours24": "24 timmar",
        "custom": "Anpassad"
      },
      "summary": {
        "selectedSensor": "Vald sensor",
        "selectedSensors": "Valda sensorer",
        "noSensorsSelected": "0 valda",
        "noTargetsSelected": "Inga mål valda",
        "oneSensor": "1 sensor",
        "sensorCount": "{{count}} sensorer",
        "sensorCount_one": "{{count}} sensor",
        "targetCount": "{{count}} mål",
        "targetCount_one": "{{count}} mål",
        "zoneCount": "{{count}} zoner",
        "zoneCount_one": "{{count}} zon",
        "default": "{{sensor}} aviserar {{targets}} när aktivitet upptäcks.",
        "activity": "{{sensor}} aviserar {{targets}} när aktivitet upptäcks.",
        "opened": "{{sensor}} aviserar {{targets}} när den öppnas.",
        "leftOpen": "{{sensor}} aviserar {{targets}} om den förblir öppen i {{duration}}.",
        "safety": "{{sensor}} aviserar {{targets}} när ett säkerhetstillstånd upptäcks.",
        "deviceHealth": "{{sensor}} aviserar {{targets}} när enheten kräver åtgärd.",
        "unavailable": "{{sensor}} aviserar {{targets}} om den förblir otillgänglig.",
        "silent": "{{sensor}} aviserar {{targets}} om den inte har rapporterat på {{duration}}.",
        "custom": "{{sensor}} aviserar {{targets}} med den valda utlösaren.",
        "binarySensorWithSeverity": "{{sensors}} binära sensorer -> {{targets}} mål · {{severity}}",
        "managedSensorWithSeverity": "{{sensors}} hanterade sensorer -> {{targets}} mål · {{severity}}",
        "zoneWithSeverity": "{{sensors}} zoner -> {{targets}} mål · {{severity}}"
      },
      "conditions": {
        "always": "Alltid",
        "disarmedOnly": "Endast när avlarmat",
        "armedOnly": "Endast när påslaget",
        "selectedStates": "Valda larmtillstånd"
      },
      "discovery": {
        "recommended": "Rekommenderade Home Assistant-sensorer",
        "rubiseManaged": "RUBISE-hanterade sensorer",
        "sourceManaged": "RF Bridge- / MQTT-sensorer",
        "otherBinary": "Övriga binära sensorer i Home Assistant",
        "usesDevicesDiscovery": "Kandidatupptäckten återanvänder datamodellen från vyn Enheter.",
        "custom": "Egen",
        "recommendedManaged": "Rekommenderade hanterade sensorer",
        "recommendedBinary": "Rekommenderade binära sensorer",
        "securityBinary": "Binära säkerhetssensorer",
        "deviceHealthBinary": "Binära sensorer för enhetens hälsa",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "HA-entitet"
      },
      "help": {
        "numericThresholds": "För temperatur, luftfuktighet, CO2 eller andra numeriska tröskelvärden, skapa först en tröskel- eller mall-binary_sensor i Home Assistant och lägg sedan till den här.",
        "binaryOnly": "Home Assistant-entitetsmål är begränsade till binary_sensor i den här versionen, men aviseringar från binära sensorer i Home Assistant kan också bevaka hanterade RUBISE-sensorer direkt.",
        "canAlsoTriggerAlarm": "Detta lägger bara till aviseringar. Om en hanterad sensor också används i Zoner kan den fortfarande utlösa larmet när det är påslaget.",
        "numericSensorsUnsupported": "Numeriska sensorer stöds ännu inte för aviseringar från binära sensorer i Home Assistant.",
        "safetyBinarySensor": "Säkerhetssensorer bör vanligtvis använda allvarlighetsgraden Kritisk eller Nödläge.",
        "severityBehavior": "Allvarlighetsgraden styr aviseringsbeteendet som de valda målen använder.",
        "notificationOnly": "Sensoraviseringar skickar bara aviseringar och händelser. De utlöser inte larmet.",
        "rulesIntro": "Sensoraviseringar aviserar valda mål när sensorer eller zoner blir aktiva. De fungerar även när larmet är avlarmat och utlöser aldrig larmet.",
        "recentAlerts": "Senaste utlösningar av sensoraviseringar visas här. Du lägger inte till aviseringar manuellt från den här fliken."
      },
      "sourceTypes": {
        "sensorRule": "Sensorregel",
        "zoneRule": "Zonregel",
        "binaryRule": "Regel för binär sensor",
        "managedSensors": "Hanterade sensorer",
        "zones": "Zoner",
        "homeAssistantBinarySensors": "Binära sensorer i Home Assistant"
      },
      "schedule": {
        "always": "Alltid aktiv",
        "scheduled": "Schemalagd",
        "disabled": "Inaktiverad",
        "from": "Aktiv från",
        "to": "Aktiv till",
        "timezone": "Schematid",
        "scheduledRange": "Schemalagd {{start}}-{{end}}",
        "overnightHelp": "Nattintervall stöds. Till exempel börjar 22:00 till 06:00 på den valda dagen och fortsätter in på nästa morgon."
      },
      "zonePicker": {
        "title": "Välj zoner",
        "subtitle": "Zonregler täcker automatiskt sensorerna som just nu är tilldelade varje vald zon.",
        "sensorCount": "{{count}} sensorer",
        "sensorCount_one": "{{count}} sensor",
        "emptyWarning": "Den här zonen har inga sensorer tilldelade.",
        "emptyBadge": "Tom zon"
      },
      "preview": {
        "willNotify": "Kommer att avisera:"
      },
      "empty": {
        "noSensors": "Inga sensorer upptäckta",
        "noRulesTitle": "Inga regler för sensoraviseringar ännu",
        "noRulesBody": "Skapa aviseringar för rörelse, dörrar, läckor, rök, batteri, sabotage eller otillgängliga sensorer. Sensoraviseringar skickar aviseringar även när larmet är avlarmat.",
        "noRules": "Inga regler för aviseringar från binära sensorer i Home Assistant är konfigurerade. Lägg till en regel för att få aviseringar från valda sensorer även när larmet är avlarmat.",
        "noActiveAlerts": "Inga senaste sensoraviseringar.",
        "noRecentAlertsTitle": "Inga senaste sensoraviseringar.",
        "noRecentAlertsBody": "När en regel för sensoravisering utlöses visas den här med regel, sensor, allvarlighetsgrad, mål och tid."
      },
      "status": {
        "active": "aktiv",
        "critical": "kritisk",
        "acknowledged": "kvitterad"
      },
      "validation": {
        "ruleNameRequired": "Regelnamn krävs",
        "selectSensor": "Välj minst en sensor",
        "selectZone": "Välj minst en zon",
        "selectEventType": "Välj minst en händelsetyp",
        "selectTarget": "Välj minst ett aviseringsmål",
        "invalidSchedule": "Rätta schematidsintervallet.",
        "invalidCooldown": "Ange en väntetid från 0 till 86400 sekunder."
      },
      "description": "Skicka aviseringar från valda sensorer även när larmet är avlarmat.",
      "saved": "Sensoraviseringen sparades.",
      "alertSent": "Testavisering skickad.",
      "confirmDelete": "Ta bort den här regeln för sensoravisering?",
      "sections": {
        "managed": "Hanterade sensorer",
        "binary": "Binära sensorer i Home Assistant"
      },
      "sources": {
        "managed": "Hanterade sensorer",
        "managedShort": "Hanterade",
        "binary": "Binära sensorer i Home Assistant",
        "binaryShort": "HA binär",
        "zone": "Zoner",
        "zoneShort": "Zon"
      },
      "cooldowns": {
        "none": "Ingen väntetid"
      },
      "alertOnly": {
        "label": "Läge endast för avisering",
        "badge": "Endast avisering",
        "help": "Flytta valda hanterade sensorer till en icke-utlösande zon endast för avisering. De kan skicka sensoraviseringar men utlöser inte huvudlarmet från den zonen.",
        "zoneName": "Sensorer endast för avisering",
        "unassignWhenUnchecked": "När den är avmarkerad kan RUBISE ta bort de valda hanterade sensorerna från zonen endast för avisering och lämna dem otilldelade.",
        "confirmTitle": "Flytta sensorer till endast avisering?",
        "confirmMessage": "Vissa valda sensorer är tilldelade larmzoner. Om de flyttas till endast avisering tas de bort från dessa zoner.",
        "confirmMove": "Flytta till endast avisering",
        "secondaryHelp": "Använd detta för sensorer du vill övervaka utan att göra dem till larmutlösare."
      },
      "settings": {
        "description": "Dessa standardvärden används när nya regler för sensoraviseringar inte anger egna mål, allvarlighetsgrad eller väntetid. Scheman använder automatiskt Home Assistants tid. De påverkar inte huvudlarmet.",
        "defaultGroupHelp": "Används när en ny regel för sensoravisering inte väljer något eget aviseringsmål.",
        "defaultSeverity": "Standardallvarlighetsgrad",
        "defaultSeverityHelp": "Används av nya eller ospecificerade regler för sensoraviseringar. Allvarlighetsgraden styr hur den befintliga aviseringsmotorn levererar aviseringen.",
        "defaultCooldown": "Standardväntetid",
        "defaultCooldownHelp": "Hur länge samma regel och sensor måste vänta innan den kan avisera igen.",
        "scheduleTimezoneHelp": "Används för schemalagda fönster för sensoraviseringar, inklusive nattintervall som 22:00 till 06:00.",
        "fireEventsHelp": "Skicka även händelsen rubise_home_alarm_sensor_alert när en sensoravisering utlöses. Detta är bara för Home Assistant-automationer och loggning; det utlöser inte larmet. Larmreaktioner kopplade till en regel körs oavsett om detta är på."
      },
      "sourceDescriptions": {
        "managed": "RUBISE-sensorer som hanteras av larmsystemet. Bäst för dörrar, rörelsesensorer, RF Bridge-sensorer och andra konfigurerade larmsensorer.",
        "zone": "Bevaka varje hanterad sensor som är tilldelad de valda zonerna. Sensorer som läggs till i zonen senare inkluderas automatiskt.",
        "binary": "Säkerhets- eller närvarosensorer från Home Assistant, till exempel rök-, gas-, läckage-, dörr-, rörelse-, vibrations- eller närvarosensorer."
      },
      "selection": {
        "managedHelp": "Välj en eller flera RUBISE-hanterade sensorer att bevaka.",
        "zoneHelp": "Välj en eller flera zoner. Regeln bevakar sensorerna som just nu är tilldelade de zonerna.",
        "zonesHelp": "Välj en eller flera zoner. Regeln bevakar sensorerna som just nu är tilldelade de zonerna.",
        "binaryHelp": "Välj en eller flera binära sensorer i Home Assistant att bevaka.",
        "missingSaved": "Sparade sensorer som kräver åtgärd",
        "missingSavedHelp": "Den här sparade sensorn finns inte längre i den aktuella kandidatkatalogen. Avmarkera den för att ta bort referensen."
      },
      "scheduleDescriptions": {
        "always": "Den här regeln kan avisera när som helst.",
        "scheduled": "Den här regeln aviserar bara under valda tidsfönster.",
        "disabled": "Regeln är sparad men aviserar inte förrän den aktiveras igen."
      },
      "errors": {
        "invalid_source": "Välj vad den här regeln ska bevaka.",
        "notification_target_required": "Välj ett aviseringsmål.",
        "unknown_notification_groups": "En av de valda aviseringsgrupperna finns inte längre.",
        "unknown_notification_devices": "En av de valda aviseringsenheterna finns inte längre.",
        "invalid_severity": "Välj en giltig allvarlighetsgrad.",
        "invalid_sensor_alert_severity": "Välj en giltig standardallvarlighetsgrad.",
        "invalid_schedule_mode": "Välj ett giltigt schemaläge.",
        "invalid_schedule_window": "Rätta schematidsintervallet.",
        "scheduled_windows_required": "Lägg till ett schemafönster eller välj Alltid aktiv.",
        "invalid_schedule_time": "Använd giltiga schematider i formatet HH:MM.",
        "invalid_schedule_day": "Välj giltiga schemadagar.",
        "invalid_cooldown": "Ange en väntetid från 0 till 86400 sekunder.",
        "zones_required": "Välj minst en zon.",
        "sensors_required": "Välj minst en sensor.",
        "entities_required": "Välj minst en binär sensor i Home Assistant.",
        "only_binary_sensor_supported": "Endast binary_sensor-entiteter i Home Assistant kan användas här.",
        "unknown_managed_sensors": "En av de valda hanterade sensorerna finns inte längre.",
        "rule_not_found": "Den här regeln för sensoravisering hittades inte.",
        "duplicate_rule_id": "Det finns redan en regel för sensoravisering med det här ID:t.",
        "no_enabled_notification_targets": "Inget valt aviseringsmål är just nu aktiverat och redo.",
        "notification_delivery_failed": "Testet kunde inte levereras till något valt aviseringsmål.",
        "unknown_notification_users": "En av de valda personerna finns inte längre."
      },
      "badges": {
        "info": "Info",
        "warning": "Varning",
        "critical": "Kritisk",
        "emergency": "Nödläge"
      },
      "recent": {
        "clear": "Rensa senaste aviseringar",
        "clearConfirmTitle": "Rensa senaste aviseringar?",
        "clearConfirmBody": "Rensa flödet Senaste aviseringar? Detta rensar bara flödet för Sensoraviseringar. Det tar inte bort larmhistorik eller aviseringsregler.",
        "clearSuccess": "Senaste aviseringar rensade.",
        "retentionTitle": "Flödet Senaste aviseringar",
        "retentionDescription": "Senaste aviseringar är ett lättviktsflöde över utlösta sensoraviseringar. Det hjälper dig att verifiera vilken regel som utlöstes nyligen.",
        "retentionDays": "Behåll senaste aviseringar i",
        "retentionDaysHelp": "Antal dagar som poster i flödet för sensoraviseringar behålls. Tillåtet intervall: 1 till 365.",
        "maxEntries": "Max antal senaste aviseringar",
        "maxEntriesHelp": "Max antal poster att behålla i flödet för sensoraviseringar. Tillåtet intervall: 10 till 1000.",
        "notAlarmHistory": "Det här flödet är inte larmhistoriken eller granskningsloggen.",
        "invalidSettings": "Ange värden för lagring av senaste aviseringar inom det tillåtna intervallet.",
        "timeToday": "Idag, {{time}}",
        "timeYesterday": "Igår, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Aktiverade regler",
          "user_disabled": "Inaktiverade av användaren",
          "needs_attention": "Kräver åtgärd / manuell reparation",
          "temporarily_suspended": "Tillfälligt pausade"
        },
        "badges": {
          "needsAttention": "Kräver åtgärd",
          "suspended": "Pausad"
        },
        "openDevices": "Öppna Enheter",
        "unknownDevice": "borttaget eller inaktiverat mål",
        "blockedBy": "Blockerad av beroende av aviseringsenhet: {{devices}}",
        "descriptions": {
          "enabled": "Dessa regler är avsedda att köras och har inget hinder i form av borttagna enheter.",
          "user_disabled": "Dessa regler inaktiverades av en administratör och aktiveras aldrig automatiskt.",
          "needs_attention": "Återställning är inte längre säker eller möjlig. Granska och spara ett giltigt ersättningsmål innan du aktiverar regeln.",
          "temporarily_suspended": "De här reglerna är på men kan inte skicka något just nu. Vid varje regel står vad den väntar på."
        },
        "noPhone": "Ingen skulle få veta något. Slå på en telefon under Enheter, eller redigera regeln och välj vem som ska få veta."
      },
      "alertSentCount": "Testaviseringen godkändes av {{count}} mål.",
      "alertSentCount_one": "Testaviseringen godkändes av {{count}} mål.",
      "testPartial": "Testaviseringen godkändes av {{accepted}} mål; {{failed}} mål misslyckades.",
      "testOutcomeUnknown": "Aviseringsbegäran gick ut efter utskick och kan ändå ha levererats.",
      "testNotSent": "Testet skickades inte. Den här regeln kan inte leverera aviseringar just nu. Kontrollera att regeln och Sensoraviseringar är på.",
      "testWouldNotFireNow": "Testet skickades. En riktig avisering skulle inte utlösas just nu på grund av den här regelns schema eller lägesfilter.",
      "cameraChannels": "Detekteringskanaler för den här aviseringen",
      "deviceRules": {
        "help": "Regler som skapas av hanterade enheter, till exempel en ESPHome-larmpanel. Redigera dem här eller på enheten.",
        "status": "Status",
        "empty": "Inga enhetsregler ännu. Hanterade enheter som skapar egna aviseringsregler listar dem här."
      },
      "reactions": {
        "runs": "Kör: {{reactions}}"
      }
    },
    "devices": {
      "title": "Enheter",
      "mobileDevices": "Mobila enheter",
      "manualAddedDevices": "Manuellt tillagda enheter",
      "customEventTargets": "Egna händelsemål",
      "alarmInputs": "Larmingångar - binära sensorer",
      "alarmInputsTab": "Larmingångar",
      "actionTargets": {
        "title": "Larmåtgärder",
        "description": "Anslut lampor, brytare, knappar, skript, scener, sirener och andra styrbara entiteter så att Recept kan reagera när larmets tillstånd ändras.",
        "sections": {
          "connected": "Anslutna åtgärdsenheter",
          "available": "Tillgängliga åtgärdsenheter",
          "manual": "Manuell åtgärdsenhet"
        },
        "actions": {
          "addAsActionDevice": "Lägg till som åtgärdsenhet",
          "useInRecipes": "Använd i Recept",
          "addManualActionDevice": "Lägg till manuell åtgärdsenhet"
        }
      },
      "rfBridgeBinarySensors": "Binära sensorer från RF-Bridge",
      "manualInput": "Manuell inmatning",
      "registeredTargets": "Registrerade mål",
      "discoveredOutputEntities": "Upptäckta utgångsentiteter",
      "eventEntities": "Händelseentiteter",
      "managedDevices": "Hanterade enheter",
      "notes": {
        "mobileDevices": "Android- och iPhone-mål upptäcks från Home Assistants mobile_app notify-tjänster. När du öppnar Enheter eller Aviseringar uppdateras den här listan. Tillgänglighet är endast informativ.",
        "manualNotify": "Lägg till notify-tjänster som inte upptäcks automatiskt. Använd tjänstenamnet som det visas i HA, till exempel notify.mobile_app_phone eller mobile_app_phone.",
        "customEventTargets": "Egna händelsemål kan väljas överallt där ett telefonmål kan väljas, men leveransen skickar en Home Assistant-händelse i stället för en pushavisering.",
        "rfBridgeBinarySensors": "Dessa sensorer hanteras av RF Bridge och spåras automatiskt. Använd Koppla som ingång för att lägga till en entitetskoppling för tillståndsändringar i realtid.",
        "manualInput": "Lägg till valfri HA-entitet som larmingång - användbart för entiteter som inte upptäcks automatiskt, virtuella sensorer eller egna integrationer.",
        "registeredTargets": "Dessa mål är tillgängliga i Larmåtgärder och Scheman. Lägg till egna mål för entiteter som inte upptäcks automatiskt.",
        "discoveredOutputs": "Automatiskt upptäckta lampor, brytare och andra styrbara entiteter.",
        "eventEntities": "Händelseentiteter utlöses av fysiska handlingar som knapptryckningar och dörrklockor. Deras tillstånd är alltid en tidsstämpel; varje tillståndsändring betyder att en händelse inträffade. Lägg till dem som en sensorkälla nedan för att dirigera händelserna in i larmkedjan."
      },
      "empty": {
        "noMobileDevices": "Inga aviseringsenheter för mobilappen har upptäckts ännu.",
        "noManualDevices": "Inga manuella aviseringsenheter har lagts till.",
        "noCustomEventTargets": "Inga aviseringsmål för egna händelser har lagts till.",
        "noBinarySensors": "Inga kompatibla binära sensorer hittades.",
        "noRegisteredTargets": "Inga registrerade mål ännu. Registrera entiteter nedan eller lägg till egna.",
        "noOutputEntities": "Inga utgångsentiteter hittades.",
        "noEventEntities": "Inga händelseentiteter hittades via upptäckt.",
        "noConnectedEventSources": "Inga händelsekällor är anslutna ännu. Lägg till en från listan nedan."
      },
      "actions": {
        "bindAsInput": "Koppla som ingång",
        "scanning": "Söker...",
        "refreshMobileDevices": "Upptäck aviseringsmål",
        "manualNotifyDevice": "Manuell notify-enhet",
        "customEventTarget": "Eget händelsemål",
        "addAlarmInput": "Lägg till larmingång",
        "customTarget": "Eget mål",
        "customEvent": "Egen händelse",
        "registerAsTarget": "Registrera som mål",
        "addAsSensorSource": "Lägg till som sensorkälla",
        "addCustomEventEntity": "Lägg till egen händelseentitet"
      },
      "labels": {
        "customEvent": "Egen händelse",
        "registered": "Registrerad",
        "sensorSourceActive": "Sensorkälla aktiv"
      },
      "intro": {
        "title": "Anslut enheter",
        "body": "Anslut Home Assistant-entiteter till RUBISE Home Alarm. Enheter hjälper dig att upptäcka och lägga till entiteter; långsiktig hantering sker i Sensorer, Recept och Aviseringar."
      },
      "tabs": {
        "alarmSensors": "Larmsensorer",
        "alarmActions": "Larmåtgärder",
        "eventSources": "Händelsekällor",
        "notificationDevices": "Aviseringsenheter",
        "lifecycle": "Livscykel"
      },
      "alarmSensors": {
        "title": "Larmsensorer",
        "description": "Anslut binära sensorer i Home Assistant, till exempel dörr-, fönster-, rörelse-, rök- och läckagesensorer, så att de kan utlösa larmet.",
        "recommendedDescription": "Rekommenderade externa binära sensorer i Home Assistant är vanligtvis de bästa kandidaterna att lägga till som larmsensorer.",
        "rubiseEntitiesDescription": "Dessa binära sensorer skapas av RUBISE Home Alarm för synlighet i Home Assistant. De är vanligtvis redan anslutna via sitt källsystem och behöver inte läggas till igen som larmsensorer.",
        "sourceManagedDescription": "Dessa entiteter kommer från MQTT- eller RF Bridge-källor som RUBISE Home Alarm redan kan hantera via flikarna Sensorer, MQTT-hanterare eller RF Bridge. De är dolda här som standard för att undvika dubbla kopplingar.",
        "otherDescription": "Andra binära sensorer kan fortfarande vara användbara, men deras enhetsklass är inte en av de vanliga larmsensortyperna. Kontrollera entitetens tillstånd innan du lägger till den.",
        "manualDescription": "Lägg till valfri binary_sensor i Home Assistant som larmingång om den inte upptäcktes automatiskt. Använd entitets-ID:t exakt som det visas i Home Assistant.",
        "sections": {
          "connected": "Anslutna larmsensorer",
          "recommended": "Rekommenderade Home Assistant-sensorer",
          "rubiseEntities": "RUBISE Home Alarm-entiteter",
          "sourceManaged": "Binära sensorer som hanteras av källan",
          "mqttBinary": "Binära MQTT-sensorer",
          "rfBridgeBinary": "Binära RF Bridge-sensorer",
          "other": "Övriga binära sensorer",
          "manual": "Manuell larmsensor"
        },
        "empty": {
          "noConnected": "Inga anslutna larmsensorer från Home Assistant ännu.",
          "noRecommended": "Inga rekommenderade externa binära sensorer hittades.",
          "noOther": "Inga andra binära sensorer hittades."
        },
        "actions": {
          "addAsAlarmSensor": "Lägg till som larmsensor",
          "manageInSensors": "Hantera i Sensorer",
          "viewInSensors": "Visa i Sensorer",
          "alreadyRepresented": "Redan representerad",
          "addManualAlarmSensor": "Lägg till manuell larmsensor",
          "manageInMqttManager": "Hantera i MQTT-hanteraren",
          "manageInRfBridge": "Hantera i RF Bridge"
        },
        "typesHelp": "Vad betyder de här typerna?"
      },
      "eventSources": {
        "title": "Händelsekällor",
        "description": "Anslut Home Assistant-händelseentiteter, till exempel knappar, dörrklockor, fjärrkontroller eller engångsåtgärder, så att deras händelser kan omvandlas till larmsensoraktivitet.",
        "help": "Händelsekällor beter sig inte som vanliga öppna/stängda sensorer. De utlöses när en händelse inträffar och återgår sedan till att vänta på nästa händelse.",
        "sections": {
          "connected": "Anslutna händelsekällor",
          "available": "Tillgängliga händelsekällor",
          "manual": "Manuell händelsekälla"
        },
        "actions": {
          "addEventSource": "Lägg till händelsekälla",
          "manageNormalization": "Hantera normalisering",
          "addManualEventSource": "Lägg till manuell händelsekälla"
        },
        "lastLabel": "senast",
        "typesLabel": "typer"
      },
      "notificationDevices": {
        "title": "Aviseringsenheter",
        "description": "Hantera mål för Companion-appen, HTML5-webbläsarpush, notify-entiteter, äldre tjänster och händelseutgångar.",
        "help": "Upptäck aviseringsmål från Home Assistant och granska och aktivera dem sedan i RUBISE. Manuella tjänster och händelseutgångar finns kvar för integrationer som inte kan upptäckas.",
        "sections": {
          "mobile": "Upptäckta aviseringsmål",
          "manual": "Manuella aviseringstjänster",
          "customEvents": "Aviseringsmål för egna händelser"
        },
        "actions": {
          "configureInNotifications": "Konfigurera i Aviseringar",
          "addManualNotifyService": "Lägg till manuell notify-tjänst",
          "addCustomEventTarget": "Lägg till eget händelsemål",
          "removeFromRubise": "Ta bort från RUBISE",
          "restore": "Återställ",
          "deletePermanently": "Ta bort permanent",
          "completeSetup": "Slutför konfigurationen",
          "manage": "Hantera",
          "editEventTarget": "Redigera händelse"
        },
        "lifecycle": {
          "removedTitle": "Borttagna enheter",
          "removedDescription": "Uteslutna mål förblir sparade så att upptäckt inte kan lägga till dem igen. De är inaktiverade och bortkopplade från varje RUBISE-väg.",
          "empty": "Inga borttagna aviseringsenheter.",
          "removedAt": "Borttagen: {{time}}",
          "stableId": "Stabilt ID: {{id}}",
          "notAvailable": "Inte tillgänglig",
          "feedback": {
            "removed": "Enheten togs bort från RUBISE och {{count}} aktiva referenser kopplades bort. Säkra vägar sparades för återställning.",
            "removed_one": "Enheten togs bort från RUBISE och {{count}} aktiv referens kopplades bort. Säkra vägar sparades för återställning.",
            "restored": "Enheten återställdes som inaktiverad. {{restored}} säkra vägar återställdes; {{conflicts}} konflikter och {{manual}} manuella beroenden behöver fortfarande granskas.",
            "purged": "Enhetens konfiguration togs bort permanent. Leveranshistoriken finns kvar. Pausade regler som berodde på den kräver nu manuell reparation.",
            "restoredStillOff": "Enheten är återställd men fortfarande av, så den tar inte emot något ännu. Slå på den när du är redo.",
            "turnOn": "Slå på"
          },
          "dialog": {
            "title": "Ta bort aviseringsenheten från RUBISE?",
            "detach": "Målet inaktiveras och kopplas bort från alla RUBISE-aviseringsvägar.",
            "discovery": "Upptäckt kommer ihåg uteslutningen och lägger inte till eller aktiverar det här målet igen.",
            "homeAssistant": "Den underliggande Home Assistant-entiteten, enheten, tjänsten eller HTML5-webbläsarregistreringen tas inte bort.",
            "restore": "Du kan återställa det senare, men det kommer tillbaka inaktiverat och utan vägar."
          },
          "purgeDialog": {
            "title": "Ta bort den här borttagna enheten permanent?",
            "warning": "Detta tar bort RUBISE-enhetens konfiguration, sparade inställningar och enhetsspecifika åsidosättningar av meddelandemallar permanent. Det går inte att återställa.",
            "history": "Befintlig aviseringsleveranshistorik bevaras.",
            "homeAssistant": "Den underliggande Home Assistant-entiteten, enheten, tjänsten eller HTML5-webbläsarregistreringen tas inte bort.",
            "suppression": "För mål som upptäckts av Home Assistant behåller RUBISE bara en dold undertryckningsmarkör så att upptäckt inte kan återskapa enheten."
          },
          "restoreDialog": {
            "title": "Återställa den här aviseringsenheten till RUBISE?",
            "manual": "Betrodd behörighet utan PIN, behörighet för Snabbpåslag och återkallade åtgärder i körning återställs aldrig automatiskt.",
            "disabled": "Enheten kommer tillbaka inaktiverad. Vägar kan återställas, men leveransen återupptas inte förrän en administratör aktiverar enheten."
          },
          "preview": {
            "manual": "Manuellt återgodkännande eller permanent återkallat tillstånd",
            "routeCount": "{{count}} säkra vägkopplingar kan kopplas bort eller återställas automatiskt.",
            "routeCount_one": "{{count}} säker vägkoppling kan kopplas bort eller återställas automatiskt.",
            "sensorAlerts": "{{count}} regler för sensoraviseringar kan pausas eller återupptas beroende på användbara aktiverade mål.",
            "sensorAlerts_one": "{{count}} regel för sensoravisering kan pausas eller återupptas beroende på användbara aktiverade mål.",
            "conflicts": "{{count}} vägar kan inte återställas automatiskt eftersom deras ägare redigerades eller togs bort.",
            "conflicts_one": "{{count}} väg kan inte återställas automatiskt eftersom dess ägare redigerades eller togs bort.",
            "automatic": "Beroendesäkra vägändringar"
          }
        },
        "html5": {
          "status": {
            "available": "Tillgänglig",
            "entityMissing": "Entitet saknas",
            "disabled": "Inaktiverad",
            "unknown": "Status okänd",
            "subscriptionExpired": "Prenumerationen har gått ut",
            "registrationRemoved": "Registreringen borttagen",
            "replacementAvailable": "Ersättning tillgänglig",
            "temporarilyUnavailable": "Tillfälligt otillgänglig",
            "pendingReload": "Omläsning pågår"
          },
          "actions": {
            "sendTest": "Skicka test",
            "recheck": "Kontrollera igen",
            "addTarget": "Lägg till mål",
            "useReplacement": "Använd ersättning",
            "registrationReady": "Jag har registrerat den här webbläsaren",
            "repair": "Reparera",
            "reload": "Läs in integrationen igen"
          },
          "repair": {
            "stepsTitle": "Återställningssteg",
            "manualPath": "Manuell sökväg: {{path}}.",
            "chooseReplacement": "Välj en ersättning",
            "endpoint": "Nyupptäckt HTML5-slutpunkt",
            "stepRegister": "Tillåt aviseringar och registrera HTML5-webbläsarpush igen.",
            "stepOpen": "Öppna Home Assistant i webbläsaren som ska ta emot aviseringar.",
            "stepRecheck": "Återvänd hit och välj Kontrollera igen. Om en ny slutpunkt visas, ersätt den sparade slutpunkten nedan.",
            "preserveReferences": "Ersättningen ändrar bara Home Assistant-slutpunkten. Det stabila RUBISE-mål-ID:t och alla befintliga referenser bevaras.",
            "title": "Reparera mål för webbläsarpush"
          },
          "candidates": {
            "available": "Tillgängliga att lägga till",
            "title": "Nya webbläsarregistreringar",
            "description": "Dessa HTML5-slutpunkter är synliga i Home Assistant men inte konfigurerade i RUBISE. Granska webbläsarens namn innan du lägger till en; RUBISE gissar aldrig ägande utifrån namn."
          },
          "lastFailure": "Senaste sändningsfel: {{time}}",
          "feedback": {
            "rechecked": "Körningsstatusen kontrollerades på nytt.",
            "reloaded": "HTML5 Push Notifications lästes in igen och körningsstatusen kontrollerades på nytt.",
            "reloadUnavailable": "Automatisk omläsning var inte tillgänglig. Öppna {{path}}, läs in igen och kontrollera sedan på nytt.",
            "testAccepted": "Home Assistant godkände testbegäran. Det bevisar inte att webbläsaren visade den.",
            "testConfirmed": "Webbläsaren bekräftade mottagandet av testaviseringen.",
            "testUnconfirmed": "Home Assistants pushleverantör godkände testet, men RUBISE fick ingen webbläsarbekräftelse inom 3 sekunder. Kontrollera webbläsarens och operativsystemets aviseringsbehörigheter, webbplatsdata och service worker samt omvänd proxys hantering av HTTPS och WebSocket.",
            "registrationReady": "Webbläsarregistreringen noterades. Läs in HTML5 Push Notifications igen och kontrollera sedan på nytt efter den nya slutpunkten.",
            "replaced": "Ersättningen sparades. Befintliga grupper, regler och mallar refererar fortfarande till samma RUBISE-mål."
          },
          "reason": {
            "available": "Home Assistant exponerar just nu det här målet för webbläsarpush.",
            "entityMissing": "Den sparade Home Assistant-aviseringsentiteten är inte inläst just nu.",
            "registrationRemoved": "Den tidigare webbläsarregistreringen finns inte längre i Home Assistant.",
            "disabled": "Den här aviseringsentiteten är inaktiverad i Home Assistants entitetsregister.",
            "unknown": "RUBISE kunde inte avgöra det här målets aktuella driftshälsa.",
            "pendingReload": "RUBISE bad Home Assistant att läsa in HTML5 Push Notifications igen och väntar på avstämning.",
            "temporarilyUnavailable": "Det sparade målet är tillfälligt otillgängligt. Dess konfiguration och referenser bevaras.",
            "replacementAvailable": "En ny okonfigurerad webbläsarregistrering finns tillgänglig. Granska den innan du ersätter den sparade slutpunkten.",
            "subscriptionExpired": "Webbläsarprenumerationen avvisade en sändning som utgången. Registrera webbläsarpush igen och ersätt sedan det här målet med den nya slutpunkten."
          },
          "manualPath": "Inställningar > Enheter och tjänster > HTML5 Push Notifications"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "Personlig",
            "notification_only": "Endast aviseringar",
            "shared_alarm_interface": "Larmpanel"
          },
          "configured": "konfigurerad",
          "notConfigured": "inte konfigurerad",
          "summary": "{{profile}} · säkra åtgärder: {{status}}",
          "configure": "Konfigurera i Behörighetshanteraren"
        },
        "setup": {
          "assignedUser": "Tilldelad RUBISE-användare",
          "usageProfile": "Enhetens användningsprofil",
          "pinFallback": "Tillåt RUBISE PIN som reserv",
          "testSeverity": "Testa allvarlighetsgrad",
          "sendTest": "Skicka test",
          "browserPush": "Webbläsarpush",
          "unassigned": "Inte tilldelad",
          "total": "Totalt antal mål",
          "delivery": "Ta emot RUBISE-aviseringar på den här enheten",
          "companionDevices": "Companion-appenheter",
          "testTitle": "Testa aviseringsmål",
          "otherServices": "Övriga aviseringstjänster",
          "companionSecurity": "Personlig säkerhet för Companion",
          "secureApproval": "Tillåt säkert enhetsgodkännande",
          "title": "Konfigurera aviseringsmål",
          "noBrowserPush": "Inga mål för webbläsarpush är konfigurerade.",
          "deliveryHelp": "När detta är aktiverat skickar RUBISE larm- och systemmeddelanden till den här enheten. Om du stänger av det pausas aviseringarna utan att konfigurationen tas bort.",
          "securityHelp": "Godkännande av skyddade åtgärder är säkerhetskänsligt och sparas omedelbart via Behörighetshanteraren med kontroller av administratör och Konfigurationslås.",
          "effectiveMode": "Gällande läge",
          "addTarget": "Lägg till mål",
          "transport": "Transport",
          "useDeviceDefault": "Använd enhetens standard",
          "readiness": "Beredskap för konfiguration",
          "overrideApplied": "Volymåsidosättning tillämpad",
          "receipt": "Kvittostatus",
          "testConfirmed": "Målet bekräftade mottagandet av testaviseringen.",
          "testAccepted": "Home Assistant godkände testet. Kontrollera mottagaren för att bekräfta att den visades.",
          "testKind": "Testtyp",
          "testActionable": "Åtgärdsknappar",
          "testPlain": "Vanlig avisering",
          "testPlainHelp": "Testar grundläggande leverans utan åtgärdsknappar.",
          "testActionableHelp": "Skickar en ofarlig knapp Öppna RUBISE. Den larmar inte på eller av, kvitterar eller avslutar ingenting.",
          "testUnconfirmed": "Home Assistant slutförde sändningsbegäran, men RUBISE fick ingen bekräftelse från enheten. Kontrollera Companion-appens aviseringsregistrering, behörigheter och pushdiagnostik.",
          "essentials": "Grunder",
          "appRegistration": "Appregistrering",
          "appRegistrationHelp": "Välj den väntande RUBISE-appregistreringen som visas på telefonen du konfigurerar.",
          "selectAppRegistration": "Välj en appregistrering",
          "appRegistrationRequired": "Välj den väntande RUBISE-appregistreringen för det här aviseringsmålet.",
          "saveAndVerify": "Spara och verifiera",
          "appTitle": "Konfigurera RUBISE-appen",
          "savingAndVerifying": "Sparar och verifierar…",
          "advancedSecurity": "Policy för skyddade åtgärder",
          "readinessNotChecked": "Spara och verifiera för att kontrollera den här enheten.",
          "saveFailed": "Konfigurationen av Companion-appen kunde inte sparas.",
          "verifiedReady": "Konfigurationen sparades och enheten är redo.",
          "advanced": "Avancerade avisering- och säkerhetsinställningar",
          "verifiedAttention": "Konfigurationen sparades, men en eller flera beredskapskontroller kräver åtgärd.",
          "userRequired": "Välj en tilldelad RUBISE-användare för profilerna Personlig eller Delat larmgränssnitt.",
          "deliveryReadinessHelp": "Verifieringen kontrollerar leveransen och kraven för den valda användningsprofilen.",
          "readinessHelp": "Varje kontroll måste godkännas innan den här personliga enheten på ett säkert sätt kan godkänna skyddade larmåtgärder.",
          "savedVerificationFailed": "Konfigurationen sparades, men beredskapen kunde inte kontrolleras. Kontrollera anslutningen och försök verifiera igen.",
          "partialSave": "Companion-säkerheten sparades, men aviseringsinställningarna sparades inte. Det sparade säkerhetstillståndet uppdaterades; granska felet och spara igen.",
          "reviewStep": "Granska",
          "previous": "Tillbaka",
          "next": "Nästa",
          "identityStep": "Identitet",
          "alertsStep": "Aviseringar och säkerhet",
          "progressLabel": "Förlopp för enhetskonfiguration",
          "staleConflict": "Den här konfigurationen ändrades på annat håll medan du redigerade. Ditt utkast bevaras. Granska dessa fält innan du sparar igen: {{fields}}"
        },
        "status": {
          "ready": "Redo",
          "setupRequired": "Konfiguration krävs",
          "needsAttention": "Kräver åtgärd"
        },
        "summary": {
          "user": "Användare: {{user}}",
          "profile": "Profil: {{profile}}",
          "delivery": "Leverans: {{status}}",
          "secureActions": "Säkra åtgärder: {{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "Appregistreringar",
          "description": "Hantera de RUBISE-appinstallationer som har anslutit till den här Home Assistant-instansen. Registreringsbehörighet är skild från leverans till aviseringsmål.",
          "status": {
            "pending": "Väntar på konfiguration",
            "active": "Aktiv",
            "signed_out": "Utloggad",
            "disabled": "Inaktiverad",
            "revoked": "Återkallad"
          },
          "select": "Välj {{name}}",
          "reportedName": "Rapporterat enhetsnamn: {{name}}",
          "platformVersion": "{{platform}} · app {{version}}",
          "lastSeen": "Senast sedd: {{time}}",
          "stableId": "Registrerings-ID: {{id}}",
          "assignedUser": "Tilldelad användare: {{user}}",
          "linkedTarget": "Aviseringsmål: {{target}}",
          "notLinked": "Inte kopplad",
          "revokedAt": "Återkallad: {{time}}",
          "manageTarget": "Hantera mål",
          "rename": "Byt namn",
          "enable": "Aktivera igen",
          "disable": "Inaktivera",
          "revoke": "Återkalla",
          "selected": "{{count}} väntande registreringar valda",
          "selected_one": "{{count}} väntande registrering vald",
          "revokeSelected": "Återkalla valda",
          "empty": "Inga RUBISE-appregistreringar har anslutit ännu.",
          "revokedTitle": "Avancerat · Registreringshistorik",
          "revokedDescription": "Återkallade poster döljs från den primära enhetslistan och rensas automatiskt efter den konfigurerade lagringsperioden.",
          "noRevoked": "Inga registreringar har återkallats.",
          "feedback": {
            "set_alias": "Registreringsnamnet sparades.",
            "disable": "{{count}} registreringar inaktiverade.",
            "disable_one": "{{count}} registrering inaktiverad.",
            "enable": "{{count}} registreringar aktiverade igen.",
            "enable_one": "{{count}} registrering aktiverad igen.",
            "revoke": "{{count}} registreringar återkallade och bortkopplade från RUBISE.",
            "revoke_one": "{{count}} registrering återkallad och bortkopplad från RUBISE.",
            "reject_takeover": "Begäran om kontoändring avvisades.",
            "approve_takeover": "Kontoändringen godkändes. Enheten måste slutföra konfigurationen igen.",
            "deny_role_request": "Rollbegäran nekades. Den befintliga godkända rollen är oförändrad.",
            "approve_targetless_panel": "Larmpanelen godkändes. Aviseringsleveransen förblir okopplad.",
            "sos_button_on": "SOS-knappen slogs på för den här telefonen.",
            "sos_button_off": "SOS-knappen slogs av för den här telefonen."
          },
          "manageFailed": "Ändringen av appregistreringen kunde inte sparas.",
          "noTarget": "RUBISE kunde ännu inte skapa ett konfigurationsmål för den här appregistreringen. Låt appen vara ansluten och försök sedan Slutför konfigurationen igen.",
          "renameTitle": "Byt namn på appregistrering",
          "selectTargetTitle": "Välj aviseringsmål",
          "revokeTitle": "Återkalla {{count}} appregistreringar?",
          "revokeTitle_one": "Återkalla {{count}} appregistrering?",
          "alias": "Administratörsalias",
          "aliasHelp": "Det här namnet lagras bara i RUBISE och skrivs inte över när appen återansluter. Lämna det tomt för att använda det rapporterade enhetsnamnet.",
          "selectTargetHelp": "Välj Home Assistant-aviseringsmålet för {{name}}.",
          "notificationTarget": "Aviseringsmål",
          "revokeWarning": "Återkallelse är slutgiltig. RUBISE-åtkomst, registrerade nycklar, tilldelningar och väntande säkra godkännanden för de valda registreringarna tas bort.",
          "haRegistrationRemains": "RUBISE tar också bort den här telefonens enhet och dess sensorer från Home Assistant. Home Assistant Companion-enheter påverkas inte.",
          "confirmRevoke": "Återkalla registrering",
          "ready": "Redo",
          "setupRequired": "Konfiguration krävs",
          "offline": "Offline",
          "needsAttention": "Kräver åtgärd",
          "advancedDiagnostics": "Avancerad diagnostik",
          "saveRetention": "Spara lagringsinställningar",
          "haCleanup": "Rensa Home Assistant-appenheter",
          "haCleanupHelp": "Tar bort enheterna och sensorerna som gamla eller ersatta RUBISE-appinloggningar har lämnat kvar i Home Assistant. Home Assistant Companion-enheter berörs aldrig.",
          "haCleanupConfirm": "Ta bort {count} inaktuella RUBISE-appenheter från Home Assistant? {names}",
          "haCleanupNone": "Inga inaktuella RUBISE-appenheter i Home Assistant.",
          "haCleanupDone": "Tog bort {count} inaktuella RUBISE-appenheter från Home Assistant.",
          "signedOut": "Utloggad",
          "revocationReason": "Orsak: {{reason}}",
          "rejectTakeover": "Avvisa begäran",
          "historyPage": "Sida {{page}} av {{pages}}",
          "notificationReady": "RUBISE-aviseringar redo",
          "registrationHistory": "Registreringshistorik",
          "notificationPaused": "RUBISE-aviseringar pausade",
          "approveTakeover": "Godkänn kontoändring",
          "rejectTakeoverTitle": "Avvisa den här kontoändringen?",
          "lastTrustedActivity": "Senaste betrodda aktivitet: {{time}}",
          "approveTakeoverTitle": "Godkänna den här kontoändringen?",
          "revokedRetention": "Lagring av återkallade poster (dagar)",
          "inactiveExpiry": "Utgång för inaktiv registrering (dagar)",
          "rejectTakeoverWarning": "Det begärande kontot får ingen behörighet. Den nuvarande registreringen och tilldelningen förblir oförändrade.",
          "retentionConfirm": "{{count}} registreringar har redan överskridit {{days}} dagars inaktivitet och återkallas omedelbart. Tillämpa den här kortare utgången?",
          "retentionConfirm_one": "{{count}} registrering har redan överskridit {{days}} dagars inaktivitet och återkallas omedelbart. Tillämpa den här kortare utgången?",
          "retentionHelp": "Väntande, aktiva och utloggade enheter återkallas efter 1–365 inaktiva dagar. Inaktiverade enheter är undantagna. Återkallade uppgifter behålls i 7–365 dagar.",
          "approveTakeoverWarning": "Den tidigare tilldelningen och varje operativ enhetsnyckel tas bort. Det nya Home Assistant-kontot måste slutföra konfigurationen innan det får någon RUBISE-behörighet.",
          "orphanedTransport": "Den ersatta transporten för Home Assistants mobilapp kunde inte tas bort automatiskt. Den har ingen RUBISE-behörighet; ta bort den gamla Home Assistant-enhetsposten under underhåll.",
          "takeoverPending": "En återanslutning från en annan Home Assistant-användare verifierades av den här enheten {{time}}. Ingen behörighet överfördes. Granska kontot och återkalla den här registreringen om ändringen är väntad.",
          "denyRoleRequest": "Neka rollbegäran",
          "effectiveRole": "Godkänd roll: {{role}}",
          "approveWithoutNotifications": "Godkänn utan aviseringar",
          "roleRequestPending": "Begärd roll: {{role}}. Larmkontroller är pausade tills begäran har lösts i enhetskonfigurationen.",
          "denyRoleConfirm": "Neka begäran om {{role}}? Den nuvarande godkända rollen och enhetsregistreringen bevaras.",
          "disabled": "Inaktiverad",
          "manageRegistration": "Hantera registrering",
          "sosButton": {
            "title": "SOS-knapp",
            "confirm": "Den här telefonen visar en SOS-knapp. Tryck och håll nere utlöser en nödsituation. Ingen PIN behövs.",
            "limit": "Endast personliga telefoner i den här versionen.",
            "hiddenUntilOn": "Tills SOS är på förblir knappen dold."
          },
          "notifyNameConflict": "Den här RUBISE-registreringen och en annan app på samma telefon, vanligtvis Home Assistant Companion, delar Home Assistant-notify-namnet {{service}}. Automationer som använder det kan nå fel app. Återkalla den här registreringen om RUBISE-appen inte längre är installerad, eller öppna RUBISE-appen så att den registreras under sitt eget namn.",
          "replacedTargetOff": "Den här telefonen hade tagit över aviseringar från {{name}}, som fortfarande inte tar emot några aviseringar.",
          "bringBackReplaced": "Återinför {{name}}"
        },
        "readinessChecks": {
          "target_active": {
            "label": "Enheten är aktiv",
            "help": "Återställ den här enheten om den togs bort från RUBISE."
          },
          "target_available": {
            "label": "Home Assistant kan nå appen",
            "help": "Öppna appen och kontrollera dess Home Assistant-aviseringsregistrering och behörigheter."
          },
          "user_assigned": {
            "label": "En RUBISE-användare är tilldelad",
            "help": "Välj personen som äger eller använder den här enheten."
          },
          "personal_profile": {
            "label": "Personlig profil är vald",
            "help": "Säkert enhetsgodkännande kräver profilen Personlig."
          },
          "target_enabled": {
            "label": "RUBISE-aviseringar är aktiverade",
            "help": "Slå på Ta emot RUBISE-aviseringar på den här enheten och spara igen."
          },
          "secure_action_enabled": {
            "label": "Säkert enhetsgodkännande är aktiverat",
            "help": "Aktivera säkert enhetsgodkännande för skyddade larmåtgärder."
          },
          "capability_supported": {
            "label": "Autentiserade åtgärder stöds",
            "help": "Uppdatera eller registrera om RUBISE-appen så att Home Assistant rapporterar stöd för autentiserade åtgärder."
          },
          "restore_reconciled": {
            "label": "Återställt säkerhetstillstånd är avstämt",
            "help": "Granska och spara enhetstilldelningen efter att du har återställt en säkerhetskopia."
          },
          "user_access": {
            "label": "Den tilldelade användaren har just nu åtkomst",
            "help": "Granska användarens åtkomstschema och behörigheter."
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Dörr / grind",
          "description": "Rapporterar om en dörr, grind eller liknande kontaktsensor är öppen eller stängd. Utlöser vanligtvis larmet när den öppnas."
        },
        "window": {
          "label": "Fönster",
          "description": "Rapporterar om en fönsterkontaktsensor är öppen eller stängd. Utlöser vanligtvis larmet när den öppnas."
        },
        "opening": {
          "label": "Öppning",
          "description": "Rapporterar om en dörr, ett fönster, en lucka eller en liknande öppning är öppen eller stängd."
        },
        "motion": {
          "label": "Rörelse",
          "description": "Rapporterar rörelse. Utlöser vanligtvis larmet när rörelse blir aktiv."
        },
        "occupancy": {
          "label": "Närvaro",
          "description": "Rapporterar närvaro. Utlöser vanligtvis larmet när närvaro blir aktiv."
        },
        "vibration": {
          "label": "Vibration",
          "description": "Rapporterar skakning, sabotage, stöt eller rörelse på ett skyddat föremål."
        },
        "smoke": {
          "label": "Rök",
          "description": "Rapporterar röktdetektering. Används vanligtvis för säkerhetsaviseringar och brådskande aviseringar."
        },
        "moisture": {
          "label": "Fukt / vattenläcka",
          "description": "Rapporterar detektering av vatten eller fukt. Används vanligtvis för säkerhetsaviseringar eller automationsreaktioner."
        },
        "gas": {
          "label": "Gas",
          "description": "Rapporterar detektering av farlig gas. Används vanligtvis för säkerhetsaviseringar och brådskande aviseringar."
        },
        "carbonMonoxide": {
          "label": "Kolmonoxid",
          "description": "Rapporterar detektering av kolmonoxid. Används vanligtvis för säkerhetsaviseringar och brådskande aviseringar."
        },
        "tamper": {
          "label": "Sabotage",
          "description": "Rapporterar att en sensor eller enhet kan ha öppnats, flyttats eller manipulerats."
        },
        "battery": {
          "label": "Batteri",
          "description": "Rapporterar lågt batteri. Oftast användbart för underhållsaviseringar, inte som larmutlösare vid intrång."
        },
        "unknown": {
          "label": "Okänd",
          "description": "Entiteten exponerar ingen igenkänd enhetsklass. Du kan fortfarande lägga till den manuellt, men verifiera vilket tillstånd som ska räknas som aktivt."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Lampa",
          "description": "Kan slås på/av och kan stödja ljusstyrka, färg eller effekter."
        },
        "switch": {
          "label": "Brytare",
          "description": "Enkel på/av-enhet som ett sirenrelä, ett uttag eller en strömbrytare."
        },
        "button": {
          "label": "Knapp",
          "description": "Momentan åtgärd som omstart, puls, test eller utlösning. Knappar förblir inte på eller av."
        },
        "script": {
          "label": "Skript",
          "description": "Kör ett Home Assistant-skript. Användbart för komplexa larmreaktioner."
        },
        "scene": {
          "label": "Scen",
          "description": "Aktiverar en sparad Home Assistant-scen."
        },
        "siren": {
          "label": "Siren",
          "description": "Styr en sirenentitet om sådan finns. Användbart för larmutlösta reaktioner."
        },
        "select": {
          "label": "Val",
          "description": "Avancerad styrbar entitet med valbara alternativ. Använd bara om du förstår enhetens beteende."
        },
        "number": {
          "label": "Nummer",
          "description": "Avancerad styrbar entitet med numeriska värden. Använd bara om du förstår enhetens beteende."
        }
      },
      "badges": {
        "connected": "Ansluten",
        "available": "Tillgänglig",
        "unavailable": "Otillgänglig",
        "unknown": "Okänd",
        "rubiseEntity": "RUBISE-entitet",
        "sourceManaged": "Hanteras av källan",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "Integrerad RF Bridge",
        "externalRfBridge": "Extern RF Bridge",
        "autoDiscovered": "Auto"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "Binära RF Bridge-sensorer"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Binära sensorer som exponeras av den integrerade RF Bridge. De visas bara när exponering av binära RF Bridge-sensorer är aktiverad."
      },
      "sourceManaged": {
        "title": "Binära sensorer som hanteras av källan",
        "description": "Dessa entiteter genereras eller hanteras av RUBISE Home Alarm-källor som MQTT eller RF Bridge. De är dolda här som standard för att undvika dubbla kopplingar.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "Extern RF Bridge",
          "haEntity": "HA-entitet",
          "rubiseInternal": "RUBISE",
          "unknown": "Okänd"
        },
        "actions": {
          "manageMqtt": "Hantera i MQTT-hanteraren",
          "manageRfBridge": "Hantera i RF Bridge",
          "manageSensors": "Hantera i Sensorer",
          "internalSource": "Intern källa",
          "unknownSource": "Okänd källa"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "Ta bort den här borttagna entiteten permanent från RUBISE?",
        "homeAssistantUnchanged": "Den underliggande Home Assistant-entiteten eller enheten tas inte bort.",
        "purgedFeedback": "Den borttagna entiteten togs bort permanent från RUBISE-lagringen. Den kan upptäckas igen om den fortfarande finns i Home Assistant.",
        "excludeWarning": "Ta bort den här entiteten från RUBISE? Dess aktiva RUBISE-länkar kopplas bort och den förblir tillgänglig i Borttagna enheter för återställning.",
        "purgeWarning": "Detta tar bort den sparade uteslutningen och kan inte ångras. Om entiteten fortfarande finns i Home Assistant kan upptäckt erbjuda den igen som en ny kandidat.",
        "excludedFeedback": "Entiteten togs bort från RUBISE. {{count}} aktiva länkar kopplades bort.",
        "excludedFeedback_one": "Entiteten togs bort från RUBISE. {{count}} aktiv länk kopplades bort.",
        "restoredFeedback": "Entiteten återställdes till upptäckt. Granska och aktivera den igen innan den kan utlösa larmvägar."
      },
      "lifecycle": {
        "sosUse": "SOS-utlösarkällor som använder den här sensorn: {{count}}. De kan inte starta ett SOS medan den är borttagen, och permanent rensning raderar dem.",
        "recoveryUnavailable": "De sparade inställningarna för det här objektet saknas, så det kan inte återställas. Välj ”{{purge}}”, sedan ”{{forget}}” under ”{{suppressed}}”, och lägg till det igen.",
        "views": {
          "active": "Aktiv",
          "suppressed": "Undertryckt",
          "needs_attention": "Kräver åtgärd",
          "excluded": "Utesluten"
        },
        "types": {
          "action_target": "Larmåtgärd",
          "notification_target": "Aviseringsmål",
          "alarm_sensor": "Larmsensor",
          "event_source": "Händelsekälla",
          "credential_reader": "Behörighetsläsare"
        },
        "actions": {
          "enable": "Aktivera",
          "disable": "Inaktivera",
          "restore": "Återställ",
          "forget": "Glöm",
          "exclude": "Uteslut",
          "purge": "Rensa permanent"
        },
        "selectResource": "Välj {{name}}",
        "selected": "{{count}} valda",
        "selected_one": "{{count}} vald",
        "viewsLabel": "Livscykelvyer",
        "previewTitle": "Granska livscykelförändringar",
        "empty": "Inga resurser matchar den här livscykelvyn.",
        "confirm": {
          "enable": "Användningen i körning återupptas. Oförändrade beroenden återupptas först när varje nödvändig resurs är aktiv och aktiverad.",
          "disable": "Användningen i körning pausas, men sparade beroenden förblir kopplade.",
          "forget": "Gravstenen för undertryckning tas bort permanent. Upptäckt kan erbjuda den här resursen igen.",
          "restore": "Resursen återställs som inaktiverad. Regler som beror på den förblir pausade tills du trycker på Aktivera. Oförändrade säkra relationer återställs nu; säkerhetsbehörighet kräver fortfarande manuellt godkännande.",
          "purge": "Konfigurations- och återställningsdata tas bort permanent. En minimal gravsten finns kvar så att upptäckt inte kan återskapa resursen.",
          "exclude": "Resursen inaktiveras, kopplas bort från live-användning och undertrycks från upptäckt. Säkra relationer behålls för återställning med konfliktkontroll."
        },
        "previewDescription": "Granska {{action}} för {{count}} resurser. Hela satsen lyckas eller så sparas ingen ändring.",
        "previewDescription_one": "Granska {{action}} för {{count}} resurs. Hela satsen lyckas eller så sparas ingen ändring.",
        "description": "Hantera allmänna RUBISE-resurser på ett ställe. ESPHome-hanteraren och RF Bridge-resurser finns kvar i sina egna paneler.",
        "title": "Livscykelcenter",
        "providers": {
          "manual": "Manuell",
          "home_assistant": "Home Assistant",
          "companion_app": "Companion-appen",
          "mobile_app": "Mobilappen",
          "ha_entity": "Home Assistant-entitet",
          "mqtt": "MQTT",
          "home_assistant_tag": "Home Assistant-tagg",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "Kamera"
        },
        "availability": {
          "unknown": "Status okänd",
          "runtime": "Körning",
          "available": "Tillgänglig",
          "unavailable": "Otillgänglig"
        }
      },
      "dialogs": {
        "activeStates": "Aktiva tillstånd (kommaseparerade)",
        "activeStatesHelp": "Standard: on",
        "addAlarmInput": "Lägg till larmingång",
        "addCustomEvent": "Lägg till egen händelse",
        "addCustomTarget": "Lägg till eget mål",
        "addEvent": "Lägg till händelse",
        "addSensorSource": "Lägg till som sensorkälla",
        "addTarget": "Lägg till mål",
        "bind": "Koppla",
        "bindHeading": "Koppla — {{name}}",
        "createNewSensor": "Skapa ny sensor",
        "customEventIntro": "Egna händelser visas i åtgärdsbyggaren i Recept och skickas via Home Assistants händelsebuss. Använd dessa när du vill utlösa dina egna automationer i stället för att styra enheter direkt.",
        "customEventNameHelp": "Läsbar etikett som visas i åtgärdsväljaren i Recept",
        "customEventTypeHelp": "Home Assistant-händelsetypen som ska skickas",
        "customEventTypes": "Egna typer (kommaseparerade, valfritt)",
        "customTargetEntityHelp": "Enhetens fullständiga Home Assistant-entitets-ID",
        "customTargetNameHelp": "Standard är entitetens visningsnamn eller entitets-ID",
        "displayNameHelp": "Standard är en läsbar version av tjänstenamnet",
        "displayNameOptional": "Visningsnamn (valfritt)",
        "displayNamePickerHelp": "Visas i väljare för aviseringsmål",
        "enableTargetNow": "Aktivera som aviseringsmål nu",
        "entityFound": "Hittades: {{name}} — tillstånd: {{state}}",
        "entityFoundName": "Hittades: {{name}}",
        "entityId": "Entitets-ID",
        "entityIdHelp": "Fullständigt Home Assistant-entitets-ID att använda som larmingångsutlösare",
        "entityLabel": "Entitet",
        "entityNotFound": "Hittades inte i Home Assistant — sparas ändå.",
        "eventType": "Händelsetyp",
        "eventTypeHelp": "Home Assistant-händelsetypen som skickas när det här målet tar emot en avisering",
        "eventTypesFilter": "Filter för händelsetyper (valfritt — om inget väljs utlöser alla händelser)",
        "label": "Etikett",
        "linkExistingSensor": "Koppla till befintlig sensor",
        "missingEventType": "händelsetyp saknas",
        "notifyEntityHelp": "Välj eller ange en notify-entitet i Home Assistant. Mål för webbläsarpush använder HTML5-återanrop när det är tillgängligt.",
        "notifyService": "Notify-tjänst",
        "notifyServiceHelp": "Använd notify-tjänstens namn i Home Assistant. Prefixet notify. är valfritt.",
        "outputModes": {
          "notificationMirror": "Spegla varje matchande avisering",
          "routedTarget": "Dirigerat mål"
        },
        "payloadPresets": {
          "compact": "Kompakt",
          "custom_fields": "Egna fält",
          "custom_payload": "Egen payload",
          "full_safe": "Full säker",
          "standard": "Standard"
        },
        "payloadProfiles": {
          "basicMessage": "Enkelt meddelande",
          "customData": "Egna data",
          "mobileApp": "Kompatibilitet med mobilappen",
          "titleMessage": "Rubrik + meddelande"
        },
        "selectSensor": "Välj sensor",
        "sensorIdExtHelp": "Måste sluta på _ext för entitetskopplade sensorer",
        "sensorIdPatternHelp": "Måste matcha [a-z0-9_]+; att sluta på _ext rekommenderas",
        "staticEventData": "Statisk händelsedata JSON",
        "staticEventDataHelp": "Valfritt objekt som slås samman med den skickade Home Assistant-händelsen. Exempel: {\"route\":\"security\"}",
        "targetExists": "Det här målet finns redan. Om du sparar uppdateras dess namn och aktiverade tillstånd.",
        "targetSensor": "Målsensor"
      },
      "errors": {
        "eventTypeFormat": "Händelsetypen får bara innehålla bokstäver, siffror och understreck",
        "alreadyRegistered": "Det här målet är redan registrerat",
        "bindingFailed": "Sensorkopplingen misslyckades",
        "entityIdRequired": "Entitets-ID krävs",
        "eventTypeRequired": "Händelsetyp krävs",
        "lifecycleFailed": "Livscykelförändringen för aviseringsenheten misslyckades",
        "notifyEntityRequired": "Notify-entitet krävs",
        "notifyServiceRequired": "Notify-tjänst krävs",
        "selectExistingSensor": "Välj en befintlig sensor",
        "sensorIdExists": "Sensor-ID finns redan",
        "sensorIdFormat": "Sensor-ID måste matcha [a-z0-9_]+",
        "sensorIdRequired": "Sensor-ID krävs",
        "sensorNameRequired": "Sensornamn krävs",
        "sensorNotFound": "Sensorn hittades inte"
      }
    },
    "recipes": {
      "title": "Recept",
      "alarmReactions": "Larmreaktioner",
      "inputAdapters": "Ingångsadaptrar",
      "vacationSchedules": "Semesterscheman",
      "addAlarmAction": "Lägg till larmåtgärd",
      "editAlarmAction": "Redigera larmåtgärd",
      "addSchedule": "Lägg till schema",
      "editSchedule": "Redigera schema",
      "noAlarmActions": "Inga larmåtgärder konfigurerade.",
      "noSchedules": "Inga scheman konfigurerade.",
      "noActions": "Inga åtgärder",
      "test": "Test",
      "testing": "Testar...",
      "fired": "Utlöst!",
      "vacation": {
        "title": "Semesterscheman",
        "haTime": "HA-tid",
        "schedulerStatus": "Schemaläggare",
        "schedulerActive": "aktiv",
        "schedulerDisabled": "inaktiverad",
        "registeredSchedules": "registrerade scheman",
        "invalidSchedulesWarning": "{{count}} ogiltiga scheman registreras inte.",
        "invalidSchedulesWarning_one": "{{count}} ogiltigt schema registreras inte.",
        "addSchedule": "Lägg till semesterschema",
        "editSchedule": "Redigera schema",
        "empty": {
          "title": "Inga semesterscheman ännu.",
          "description": "Skapa ett enkelt schema för att slå på lampor eller brytare medan du är borta."
        },
        "name": "Schemanamn",
        "enabled": "Aktiverat",
        "manualOn": "Manuellt på",
        "manualOnHelp": "Manuellt semesterläge för det här schemat. Det inaktiverar inte schemalagd körning.",
        "days": "Dagar",
        "everyDay": "Varje dag",
        "startTime": "Starttid",
        "endTime": "Sluttid",
        "startAction": "Startåtgärd",
        "endActionHelp": "Slutåtgärder körs bara när schemat har en uttrycklig slutåtgärd.",
        "test": "Test",
        "nextRun": "Nästa",
        "nextRunNone": "Ingen nästa körning",
        "lastRun": "Senaste",
        "neverRun": "Aldrig körd",
        "lastResult": "Senaste resultat",
        "errors": {
          "scheduleFailed": "Schemat misslyckades."
        },
        "validation": {
          "nameRequired": "Schemanamn krävs",
          "daysRequired": "Välj minst en dag",
          "invalidTime": "Ange en giltig tid",
          "actionRequired": "Välj ett åtgärdsmål och en tjänst"
        },
        "requireVacationMode": "Kräv Semesterläge",
        "requireVacationModeHelp": "När detta är aktiverat körs det här schemat bara medan larmet är larmat semester.",
        "status": {
          "disabled": "Inaktiverat",
          "invalid": "Ogiltigt",
          "no_action": "Ingen åtgärd",
          "scheduled": "Schemalagt",
          "completed": "Slutfört"
        },
        "scope": "Omfattning",
        "manualSimulation": {
          "label": "Manuell semestersimulering",
          "description": "Slår på det här schemat direkt för manuell närvarosimulering eller testning. Schemalagda start- och sluttider fungerar fortfarande normalt.",
          "badge": "Manuell simulering",
          "help": "Kör det här semesterschemat som om det är aktivt just nu. Användbart för närvarosimulering eller testning. Schemalagda start- och sluttider fungerar fortfarande normalt.",
          "on": "Manuell simulering på",
          "off": "Manuell simulering av"
        },
        "onlyVacationMode": {
          "label": "Kör bara i Semesterläge",
          "description": "När detta är aktiverat körs det här schemat bara medan larmet är larmat semester. Stäng av det om du vill att samma närvarorutin ska köras även när Semesterläget inte är aktivt.",
          "badge": "Endast Semesterläge"
        },
        "startActions": "Startåtgärder",
        "endActions": "Slutåtgärder",
        "actionsHelp": "Startåtgärder körs vid starttiden. Slutåtgärder körs bara när en sluttid är konfigurerad.",
        "endActionsHelp": "Slutåtgärder körs vid sluttiden. Lämna tomt för att låta RUBISE härleda säkra omvända åtgärder när det är möjligt.",
        "enabledHelp": "Låter det här semesterschemat köras vid sin schemalagda tid.",
        "enabledBadge": "Aktiverat",
        "disabledBadge": "Inaktiverat",
        "controls": "Kontroller",
        "scheduleControls": "Schemakontroller",
        "scopeAndControl": "Omfattning och kontroll",
        "browserTime": "Webbläsartid",
        "timezoneMismatch": "Tidszonerna skiljer sig — schematider tolkas i Home Assistants tid."
      },
      "manualOn": "Manuellt PÅ",
      "fields": {
        "label": "Etikett",
        "triggerWhenAlarmStateIs": "Utlös när larmets tillstånd är:",
        "offTime": "Avtid",
        "activeDays": "Aktiva dagar",
        "onlyVacationMode": "Endast aktiv i Semesterläge",
        "manualOverrideActive": "Manuell åsidosättning aktiv",
        "manualOverrideHelp": "Tvingar påslagsåtgärder att köras direkt oavsett larmets tillstånd. Användbart för testning.",
        "onTimeActions": "Åtgärder vid påtid (avtiden vänder turn_on -> turn_off automatiskt):",
        "triggerWhenSensorAlertFires": "När en sensoravisering utlöses:"
      },
      "description": "Recept kör enkla åtgärder när larmets tillstånd ändras eller när ett schema nås. De kan styra lampor, brytare, scener, skript eller skicka kompatibilitetshändelser. Recept ersätter inte Home Assistant-automationer; de erbjuder vanliga larmfokuserade genvägar.",
      "tabs": {
        "alarmReactions": "Larmreaktioner",
        "actionSchedules": "Åtgärdsscheman",
        "vacationSchedules": "Semesterscheman",
        "alarmScheduler": "Larmschemaläggare",
        "smartArmTriggers": "Smarta påslagsutlösare",
        "tags": "Taggar"
      },
      "help": {
        "alarmReactions": "Kör åtgärder när larmet går in i ett valt tillstånd, till exempel utlöst, larmat borta eller avlarmat, eller när en kopplad regel för sensoravisering utlöses.",
        "actionSchedules": "Kör åtgärder vid en fast tid. Du kan valfritt begränsa schemat till ett larmläge.",
        "vacationSchedules": "Kör närvaroliknande åtgärder medan du är borta eller medan Semesterläget är aktivt.",
        "alarmScheduler": "Larma automatiskt på vid fasta tider. Schemalagd avlarmning är valfri och bör användas med försiktighet.",
        "smartArmTriggers": "Låt valda sensorer begära påslag via den vanliga larmkedjan. Smart påslag kan bara larma på; det larmar aldrig av."
      },
      "actions": {
        "title": "Åtgärder",
        "add": "Lägg till åtgärd",
        "addReaction": "Lägg till reaktion",
        "deviceAction": "Enhetsåtgärd",
        "deviceActionHelp": "Styr en känd Home Assistant-entitet som RUBISE kan hantera direkt, till exempel en lampa, brytare, scen, skript eller hjälpare.",
        "customEvent": "Egen händelse",
        "customEventHelp": "Egen händelse skickar en Home Assistant-händelse för kompatibilitet med automationer eller integrationer som inte styrs direkt av RUBISE.",
        "editorHelp": "Välj ett registrerat mål när det finns. Använd manuellt entitets-ID bara när målet inte finns i listan.",
        "eventType": "Händelsetyp",
        "eventData": "Händelsedata JSON",
        "eventDataHelp": "Använd giltig JSON. Använd {} om inga data behövs.",
        "customEvents": "Egna händelser",
        "noTargets": "Inga registrerade mål ännu. Öppna Enheter och registrera ett mål, eller ange ett entitets-ID manuellt.",
        "entityId": "Entitets-ID",
        "state": "Tillstånd",
        "entityNotFound": "Entiteten hittades inte i Home Assistant",
        "selectAction": "Välj åtgärd...",
        "service": "Tjänst, till exempel turn_on",
        "types": {
          "device": "Enhetsåtgärd",
          "homeAssistantService": "Home Assistant-tjänst",
          "sceneScript": "Scen eller skript",
          "customEvent": "Egen händelse"
        },
        "helpers": {
          "device": "Styr en känd Home Assistant-entitet som RUBISE kan hantera direkt, till exempel en lampa, brytare, scen, skript eller hjälpare.",
          "homeAssistantService": "Anropa en Home Assistant-tjänst som light.turn_on, switch.turn_off eller script.turn_on.",
          "sceneScript": "Aktivera en scen eller kör ett skript.",
          "customEvent": "Skicka en Home Assistant-händelse för kompatibilitet med andra automationer eller integrationer.",
          "eventData": "Händelsedata måste vara giltig JSON. Använd {} om inga data behövs.",
          "serviceData": "Valfria Home Assistant-tjänstedata som JSON. Använd {} om inga data behövs."
        },
        "editor": {
          "type": "Åtgärdstyp",
          "chooseRegisteredTarget": "Välj registrerat mål",
          "manualEntityHelp": "Använd detta bara när målet inte finns i listan.",
          "noTargets": "Inga registrerade mål hittades. Ange ett Home Assistant-entitets-ID manuellt.",
          "serviceName": "Tjänstenamn",
          "serviceData": "Tjänstedata JSON",
          "addSuccessAction": "Lägg till åtgärd efter lyckat resultat",
          "addReactionAction": "Lägg till reaktionsåtgärd",
          "addScheduledAction": "Lägg till schemalagd åtgärd",
          "addStartAction": "Lägg till startåtgärd",
          "addEndAction": "Lägg till slutåtgärd",
          "target": "Mål",
          "manualEntityId": "Manuellt entitets-ID",
          "remove": "Ta bort åtgärd"
        },
        "validation": {
          "invalidJson": "Händelsedata måste vara giltig JSON. Använd {} om inga data behövs."
        },
        "compatibilityAcknowledge": "Jag förstår att den här kompatibilitetsåtgärden kan styra den valda Home Assistant-entiteten.",
        "compatibilityWarning": "Avancerade manuella tjänsteanrop går förbi den registrerade åtgärdsredigeraren. RUBISE validerar fortfarande deras domän, tjänst, entitet och data vid körning.",
        "devicesGroup": "Enheter",
        "eventOptionPrefix": "[Händelse] {{name}}"
      },
      "dialogs": {
        "addReaction": "Lägg till larmreaktion",
        "editReaction": "Redigera larmreaktion",
        "reactionSubtitle": "Skicka en Home Assistant-åtgärd när valda larmtillstånd inträffar eller en kopplad sensoravisering utlöses.",
        "triggerHelp": "Välj vilka larmtillstånd som ska köra den här reaktionen. Exempel: Utlöst tänder lamporna när larmet går.",
        "actionScheduleSubtitle": "Kör åtgärder vid en fast tid. Du kan valfritt begränsa schemat till ett larmläge.",
        "vacationSubtitle": "Kör närvaroliknande åtgärder medan du är borta eller medan Semesterläget är aktivt.",
        "alarmScheduleSubtitle": "Begär larmpåslag eller valfri avlarmning via den befintliga larmkedjan.",
        "overnightHelp": "Nattintervall stöds. Till exempel börjar 22:00 till 06:00 på den valda dagen och fortsätter in på nästa morgon.",
        "sensorAlertTriggerHelp": "Välj regler för sensoraviseringar som kör den här reaktionen när de utlöses, även om ingen telefon tar emot aviseringen. Använd larmtillstånd, regler för sensoraviseringar eller båda.",
        "noSensorAlertRules": "Inga regler för sensoraviseringar ännu. Lägg till en på fliken Sensoraviseringar."
      },
      "validation": {
        "nameRequired": "Namn krävs",
        "daysRequired": "Välj minst en dag",
        "invalidTime": "Ange en giltig tid",
        "invalidJson": "Händelsedata måste vara giltig JSON. Använd {} om inga data behövs.",
        "triggerRequired": "Välj minst ett larmtillstånd eller en regel för sensoravisering"
      },
      "modeFilters": {
        "always": "Alltid",
        "disarmed": "Endast när avlarmat",
        "armedHome": "Endast när larmat hemma",
        "armedAway": "Endast när larmat borta",
        "armedNight": "Endast när larmat natt",
        "armedVacation": "Endast när larmat semester",
        "armedCustomBypass": "Endast när larmat med anpassad förbikoppling"
      },
      "actionSchedules": {
        "add": "Lägg till åtgärdsschema",
        "edit": "Redigera åtgärdsschema",
        "modeFilter": "Begränsning av larmläge",
        "empty": {
          "title": "Inga åtgärdsscheman ännu.",
          "description": "Lägg till ett schema för att köra enkla Home Assistant-åtgärder vid en fast tid."
        },
        "startActions": "Startåtgärder",
        "endActions": "Slutåtgärder",
        "regenerateEndActions": "Generera slutåtgärder på nytt",
        "regenerateConfirm": "Ersätta de nuvarande slutåtgärderna med säkra motsatser som härleds från startåtgärderna?",
        "endActionsHelp": "Slutåtgärder körs vid sluttiden i den visade ordningen. De lagras oberoende av startfasen."
      },
      "scheduler": {
        "add": "Lägg till larmschema",
        "edit": "Redigera larmschema",
        "alarmAction": "Larmåtgärd",
        "time": "Tid",
        "timezone": "Tidszon",
        "allowDisarm": "Låt det här schemat larma av",
        "allowDisarmHelp": "Schemalagd avlarmning kan minska säkerheten. Aktivera den bara för betrodda rutiner.",
        "disarmWarning": "Schemalagd avlarmning kan minska säkerheten. Använd bara för betrodda rutiner.",
        "disarmBadge": "Schemalagd avlarmning",
        "successActions": "Åtgärder efter lyckat resultat",
        "successActionsHelp": "Valfria åtgärder som bara körs efter att den schemalagda larmåtgärden har lyckats.",
        "empty": {
          "title": "Inga larmscheman ännu.",
          "description": "Lägg till ett schema för att larma på automatiskt."
        },
        "actions": {
          "armHome": "Larma hemma",
          "armAway": "Larma borta",
          "armNight": "Larma natt",
          "armVacation": "Larma semester",
          "armCustomBypass": "Larma med anpassad förbikoppling",
          "disarm": "Larma av"
        },
        "pinPolicies": {
          "backend": "Använd larminställningarna",
          "always": "Kräv alltid PIN",
          "never": "Ingen PIN, bara om backend tillåter det"
        },
        "validation": {
          "disarmRequiresConfirmation": "Aktivera bekräftelsen för schemalagd avlarmning innan du sparar ett avlarmningsschema."
        },
        "approved": "Godkänd",
        "approvalRequired": "Godkännande krävs",
        "reviewApprove": "Granska och godkänn",
        "approvalConfirm": "Godkänna exakt det här schemat? Senare ändringar av dess åtgärd, tidsinställning, upprepning eller åtgärder efter lyckat resultat återkallar godkännandet. Tiden följer Home Assistant automatiskt.",
        "scopedApprovalHelp": "Att spara ändringar återkallar tidigare godkännande. En administratör måste granska och godkänna exakt den här åtgärden, tidsinställningen, upprepningen och definitionen av åtgärder efter lyckat resultat innan den kan aktiveras. Schematiden följer Home Assistant automatiskt."
      },
      "reactions": {
        "add": "Lägg till reaktion",
        "edit": "Redigera reaktion",
        "sensorAlertBadge": "Sensoravisering: {{name}}",
        "ruleRemoved": "Regeln borttagen"
      },
      "schedules": {
        "addActionSchedule": "Lägg till åtgärdsschema",
        "addVacationSchedule": "Lägg till semesterschema"
      },
      "smartArm": {
        "add": "Lägg till utlösare för smart påslag",
        "enableFeature": "Aktivera smarta påslagsutlösare",
        "globalStatus": "Smart påslag",
        "enabled": "Aktiverad",
        "disabled": "Inaktiverad",
        "invalid": "Ogiltig",
        "rulesConfigured": "regler konfigurerade",
        "conditions": "Villkor",
        "cooldown": "{{seconds}} s väntetid",
        "oncePerWindow": "En gång per schemafönster",
        "delay": "väntande fördröjning",
        "lastResult": "Senaste resultat",
        "lastOk": "Redo att larma på",
        "test": "Test",
        "testWouldRun": "Testet skulle begära påslag",
        "testWouldNotRun": "Testet skulle inte köras",
        "sourceUnknown": "Okänd källa",
        "safetyNote": "Smarta påslagsutlösare begär bara påslag via den befintliga larmkedjan. De kan inte larma av, gå förbi PIN-regler eller direkt ändra larmets tillstånd.",
        "armOnlyWarning": "Smart påslag kan bara larma på. Använd Larmschemaläggaren för klockbaserad avlarmning och låt avlarmning vara ett aktivt val där.",
        "empty": {
          "title": "Inga smarta påslagsutlösare ännu.",
          "description": "Lägg till en utlösare så att en betrodd sensor kan begära påslag när rätt villkor är uppfyllda."
        },
        "pending": {
          "title": "Smart påslag väntar",
          "runsAt": "körs kl.",
          "cancel": "Avbryt väntande påslag"
        },
        "dialog": {
          "add": "Lägg till utlösare för smart påslag",
          "edit": "Redigera utlösare för smart påslag",
          "subtitle": "Välj en sensor, utlösare, påslagsåtgärd, schema och skydd. Den här funktionen begär bara påslag."
        },
        "templates": {
          "title": "Startmallar",
          "leave_house": {
            "title": "Lämna huset",
            "description": "Använd en sista utgång, grind eller ytterdörr för att begära Larma borta."
          },
          "bedtime": {
            "title": "Läggdags",
            "description": "Använd en korridors- eller sovrumssensor för att begära Larma natt på kvällen."
          },
          "manual_sensor": {
            "title": "Egen sensor",
            "description": "Börja från en enkel sensorbaserad påslagsbegäran."
          },
          "area_protection": {
            "title": "Områdesskydd",
            "description": "Använd en områdessensor för att begära påslag av ett valt läge efter en väntande fördröjning."
          }
        },
        "sections": {
          "source": "Källa",
          "trigger": "Utlösare",
          "action": "Påslagsbegäran",
          "schedule": "Schema",
          "conditions": "Skydd"
        },
        "fields": {
          "name": "Utlösarens namn",
          "enabledHelp": "Inaktiverade smarta påslagsutlösare förblir sparade men begär inte påslag.",
          "manualEntity": "Manuellt Home Assistant-entitets-ID",
          "durationSeconds": "Varaktighet i sekunder",
          "windowSeconds": "Stängningsfönster i sekunder",
          "delaySeconds": "Väntande fördröjning i sekunder",
          "pinPolicy": "PIN-policy",
          "allowCancel": "Tillåt avbrytande under väntande fördröjning",
          "allowCancelHelp": "Om sensorn växlar tillbaka under fördröjningen avbryts det väntande påslaget. Det gäller inte ”Blir aktiv” och ”Öppnas”, eftersom knappar och rörelsesensorer återgår av sig själva.",
          "from": "Från",
          "to": "Till",
          "timezone": "Tidszon",
          "blockTriggered": "Blockera medan larmet är utlöst",
          "blockTriggeredHelp": "Undviker att starta en ny påslagsbegäran under ett aktivt larm.",
          "blockPending": "Blockera medan larmet väntar",
          "blockPendingHelp": "Undviker att stapla smarta påslagsbegäranden ovanpå ingångs- eller utgångsfördröjning.",
          "blockSos": "Blockera under SOS / Tvång",
          "blockSosHelp": "Nödincidenter förhindrar automatiska påslagsbegäranden.",
          "cooldownSeconds": "Väntetid i sekunder",
          "disarmBlockSeconds": "Vänta efter avlarmning (sekunder)",
          "disarmBlockHelp": "Sensorn kan inte slå på larmet så snart efter en avlarmning, så att larmet inte slås på igen när någon kommer hem. 0 stänger av detta.",
          "oncePerWindow": "En gång per schemafönster",
          "oncePerWindowHelp": "Hindrar samma utlösare från att larma på upprepade gånger under ett schemalagt fönster."
        },
        "sources": {
          "choose": "Välj sensorkälla",
          "managed": "Hanterade sensorer",
          "rfBridge": "RF Bridge-sensorer",
          "binarySensors": "Binära sensorer i Home Assistant",
          "sensor": "Hanterad sensor",
          "rf_bridge_sensor": "RF Bridge-sensor",
          "ha_binary_sensor": "Binär sensor i Home Assistant",
          "service": "Tjänstekälla"
        },
        "sourceHelp": "Använd betrodda sensorer som representerar avsiktlig närvaro eller utgångsbeteende. Källor för Smart påslag bör inte vara sensorer som ofta fladdrar eller utlöses av misstag.",
        "triggers": {
          "becomesActive": "Blir aktiv",
          "becomesInactive": "Blir inaktiv",
          "opens": "Öppnas",
          "closes": "Stängs",
          "activeFor": "Aktiv i",
          "inactiveFor": "Inaktiv i",
          "opensThenCloses": "Öppnas och stängs sedan"
        },
        "triggerHelp": "Välj sensorövergången som ska begära påslag. Utlösare med varaktighet väntar innan villkoren utvärderas.",
        "pinPolicies": {
          "useAlarmSettings": "Använd larminställningarna",
          "neverRequirePin": "Ingen PIN, bara om backend tillåter det",
          "requireConfirmation": "Kräv bekräftelse"
        },
        "schedule": {
          "always": "Alltid aktiv",
          "scheduled": "Schemalagd",
          "disabled": "Inaktiverad"
        },
        "scheduleHelp": {
          "always": "Den här utlösaren kan begära påslag när som helst.",
          "scheduled": "Den här utlösaren begär bara påslag under det valda tidsfönstret. Nattintervall stöds.",
          "disabled": "Utlösaren är sparad men begär inte påslag förrän den aktiveras igen."
        },
        "validation": {
          "sourceRequired": "Välj en källsensor eller ange en binär sensorentitet i Home Assistant."
        },
        "blockReasons": {
          "none": "Ingen blockerande orsak",
          "disabled": "Inaktiverad",
          "global_disabled": "Smart påslag inaktiverat",
          "validation_failed": "Valideringen misslyckades",
          "schedule_disabled": "Schemat inaktiverat",
          "outside_schedule": "Utanför schemat",
          "alarm_state_not_allowed": "Larmtillståndet är inte tillåtet",
          "alarm_triggered": "Larmet är utlöst",
          "alarm_pending": "Larmet väntar",
          "sos_active": "SOS / Tvång aktivt",
          "pending_exists": "En annan begäran om smart påslag väntar",
          "cooldown_active": "Väntetid aktiv",
          "already_ran_this_window": "Har redan körts under det här schemafönstret",
          "clear_zone_active": "En obligatorisk vilande zon är aktiv",
          "clear_sensor_active": "En obligatorisk vilande sensor är aktiv",
          "required_entity_inactive": "En obligatorisk entitet är inaktiv",
          "required_entity_active": "En entitet som måste vara inaktiv är aktiv",
          "no_motion_window": "Villkoret för ingen rörelse är inte uppfyllt",
          "presence_home": "Närvarovillkoret säger att någon är hemma",
          "presence_away": "Närvarovillkoret säger att alla är borta",
          "requires_confirmation": "Bekräftelse krävs",
          "pending_expired": "Fördröjningen gick ut medan Home Assistant var avstängt",
          "confirmation_not_sent": "Ingen telefon kunde tillfrågas om bekräftelse",
          "dependency_suspended": "Pausad: en sensor som används har inaktiverats eller tagits bort",
          "no_matching_rule": "Ingen matchande regel",
          "source_inactive": "Källan är inaktiv",
          "rule_not_found": "Regeln hittades inte",
          "disarm_not_supported": "Smart påslag kan inte larma av",
          "invalid_alarm_action": "Ogiltig påslagsåtgärd",
          "source_required": "Källa krävs",
          "invalid_schedule": "Ogiltigt schema",
          "days_required": "Välj minst en dag",
          "allowed": "Tillåten",
          "feature_disabled": "Smart påslag inaktiverat",
          "rule_disabled": "Regeln inaktiverad",
          "schedule_inactive": "Utanför schemat",
          "pending_rule_exists": "En annan begäran om smart påslag väntar",
          "already_fired_this_window": "Har redan körts under det här schemafönstret",
          "zone_not_clear": "En obligatorisk vilande zon är aktiv",
          "sensor_not_clear": "En obligatorisk vilande sensor är aktiv",
          "entity_condition_failed": "Entitetsvillkoret är inte uppfyllt",
          "motion_recently_detected": "Villkoret för senaste rörelse är inte uppfyllt",
          "manual_disarm_block": "Blockerat efter manuell avlarmning",
          "unknown_source": "Okänd källa",
          "trigger_not_matched": "Utlösarvillkoret matchade inte",
          "waiting_for_close": "Väntar på stängningshändelse",
          "location_profile_disabled": "Profilen för Telefonavresa är inaktiverad",
          "location_safety_ack_required": "Säkerhetskvittering krävs",
          "location_entity_required": "Närvaroentitet krävs",
          "location_invalid_entity": "Ogiltig närvaroentitet",
          "location_state_unsafe": "Närvarotillståndet är okänt eller otillgängligt",
          "location_not_home_before_departure": "Entiteten var inte Hemma före avresan",
          "location_not_away": "Entiteten är inte borta från Hemma",
          "location_not_everyone_away": "Inte alla valda är borta",
          "location_stale": "Närvarouppdateringen är för gammal",
          "location_condition_failed": "Ett villkor för att inte larma på är aktivt",
          "location_episode_active": "En avresaepisod väntar redan",
          "location_episode_completed": "Den här avresaepisoden har redan körts",
          "location_alarm_not_disarmed": "Larmet är inte avlarmat",
          "household_home": "Någon är hemma",
          "household_unavailable": "Hushållets närvaro är otillgänglig",
          "household_unknown": "En hushållsmedlems plats är okänd",
          "user_absent": "Personen är markerad som Frånvarande"
        }
      },
      "locationAware": {
        "title": "Påslag vid telefonavresa",
        "description": "Larma valfritt på när valda Home Assistant-närvaroentiteter lämnar Hemma. Detta använder bara Home Assistants zon Hemma.",
        "globalEnabled": "Aktivera påslag vid telefonavresa",
        "add": "Lägg till profil för telefonpåslag",
        "minutes": "min respit",
        "episode": "Episod",
        "resetEpisode": "Återställ episod",
        "testWouldArm": "Testet skulle begära påslag",
        "testWouldNotArm": "Testet skulle inte larma på",
        "testArmAccepted": "Testpåslaget godkändes",
        "testArmFailed": "Testpåslaget misslyckades",
        "safetyNote": "Påslag vid telefonavresa är valfritt och försiktigt. Det larmar aldrig av, lagrar bara GPS-platser om det är aktiverat och kontrollerar att larmet fortfarande är avlarmat innan det begär påslag.",
        "armOnlyWarning": "Den här funktionen kan bara larma på. Den larmar aldrig av och går aldrig förbi den vanliga larmkedjan.",
        "policyHelp": "Specifik person bevakar en vald person. Valfri vald bevakar den första valda entiteten som lämnar Hemma. Alla valda väntar tills alla valda entiteter är borta.",
        "noPresenceEntities": "Inga person- eller device_tracker-entiteter hittades. Skapa först en person eller spårare i Home Assistant.",
        "safetyAckText": "Granska detta noggrant innan du aktiverar det. Okända eller otillgängliga platstillstånd misslyckas på säkert sätt, och telefoner som redan är borta efter en omstart larmar inte på förrän de återvänder Hem och lämnar igen.",
        "empty": {
          "title": "Inga profiler för telefonavresa ännu.",
          "description": "Lägg till en profil för att begära påslag efter att en vald telefon eller person lämnar Hemma."
        },
        "dialog": {
          "add": "Lägg till påslag vid telefonavresa",
          "edit": "Redigera påslag vid telefonavresa",
          "subtitle": "Använd Home Assistant-entiteter av typen person eller device_tracker för att begära påslag efter avresa. Platsvärden lagras inte av RUBISE."
        },
        "sections": {
          "departure": "Avresautlösare",
          "armRequest": "Påslagsbegäran",
          "conditions": "Larma inte på när",
          "notificationRouting": "Aviseringsroutning"
        },
        "fields": {
          "name": "Profilnamn",
          "enabledHelp": "Inaktiverade profiler förblir sparade men begär inte påslag.",
          "triggerPolicy": "Utlösarpolicy",
          "entities": "Närvaroentiteter",
          "primaryEntity": "Specifik person",
          "graceMinutes": "Respitperiod i minuter",
          "recentUpdateHours": "Fönster för senaste uppdatering i timmar",
          "requireRecentUpdate": "Kräv senaste närvarouppdatering",
          "requireRecentUpdateHelp": "Blockerar påslag om valda närvaroentiteter inte har uppdaterats nyligen.",
          "requireConfirmedLocation": "Vänta på en bekräftad plats före påslag",
          "requireConfirmedLocationHelp": "När detta är av larmar RUBISE på när nedräkningen tar slut, även om den här telefonen inte kan skicka en ny plats. En rapport om att den är hemma avbryter det fortfarande.",
          "manualDisarmSuppression": "Undertryck efter manuell avlarmning",
          "manualDisarmSuppressionHelp": "Efter att den här profilen har larmat på larmar den inte på igen förrän avreseentiteten återvänder Hem och lämnar igen.",
          "safetyAcknowledged": "Jag förstår att detta kan larma på när valda telefoner lämnar Hemma.",
          "graceRadiusEnabled": "Visa diagnostikens kartmarginal",
          "graceRadiusDistance": "Kartans visningsmarginal",
          "graceRadiusUnit": "Enhet",
          "graceRadiusHelp": "Endast visuellt hjälpmedel. Home Assistants tillstånd avgör fortfarande Hemma eller Borta; den här marginalen auktoriserar aldrig påslag.",
          "behavior": "Efter respitperioden för avresa",
          "targetArmMode": "Målläge för påslag",
          "quickArmDevice": "Aviseringsenhet för Snabbpåslag",
          "chooseNotificationDevice": "Välj aviseringsenhet",
          "quickArmDeviceHelp": "Avresafrågan skickas bara till den här konfigurerade aviseringsenheten.",
          "quickArmAuthentication": "Autentisering för Snabbpåslag",
          "assignedUser": "Tilldelad RUBISE-användare",
          "chooseUser": "Välj användare",
          "assignedUserHelp": "Krävs för Snabbpåslag utan PIN så att behörigheter kan kontrolleras utan att gissa.",
          "blockedResultRoute": "Avisera när påslagsbegäran blockeras",
          "primaryNotificationTarget": "Primärt aviseringsmål",
          "notificationGroups": "Aviseringsgrupper"
        },
        "policies": {
          "specificPerson": "Specifik person lämnar",
          "anySelected": "Valfri vald person lämnar",
          "everyoneSelected": "Alla valda är borta"
        },
        "conditions": {
          "help": "Dessa valfria skydd är skilda från avresautlösaren. Om ett villkor inte kan utvärderas larmar profilen inte på.",
          "add": "Lägg till villkor",
          "entity": "Entitets-ID",
          "operator": "Operator",
          "value": "Värde",
          "operators": {
            "stateEquals": "Tillståndet är lika med",
            "stateNotEquals": "Tillståndet är inte lika med",
            "stateIn": "Tillståndet är ett av",
            "numericAbove": "Numeriskt tillstånd över",
            "numericBelow": "Numeriskt tillstånd under",
            "isUnknown": "Är okänt",
            "isUnavailable": "Är otillgängligt"
          }
        },
        "validation": {
          "entityRequired": "Välj minst en person eller enhetsspårare.",
          "primaryRequired": "Välj den specifika personen att bevaka.",
          "safetyAckRequired": "Bekräfta säkerhetsnotisen innan du aktiverar den här profilen.",
          "quickArmDeviceRequired": "Välj aviseringsenheten som ska ta emot frågan om Snabbpåslag.",
          "quickArmUserRequired": "Välj RUBISE-användaren för Snabbpåslag utan PIN.",
          "quickArmNoPinAckRequired": "Bekräfta varningen om Snabbpåslag utan PIN innan du sparar.",
          "notificationTargetRequired": "Välj minst en aviseringsenhet eller grupp för den här avresaprofilen."
        },
        "setupAndTest": "Konfigurera och testa",
        "setupPrimary": "Konfigurera påslag vid telefonavresa",
        "onboardingAction": "Lägg till profil",
        "viewSetupSteps": "Visa konfigurationssteg",
        "status": {
          "noProfiles": "Av - inga profiler",
          "paused": "Pausad",
          "monitoring": "Övervakar {count} profiler"
        },
        "master": {
          "title": "Automation för telefonavresa",
          "description": "När den är av är alla profiler för telefonavresa pausade. Manuella larmkontroller och sparade profilinställningar är oförändrade."
        },
        "readiness": {
          "ready": "Redo",
          "paused": "Pausad",
          "needs_home_zone": "Kräver åtgärd",
          "needs_presence_entity": "Kräver åtgärd",
          "entity_unavailable": "Kräver åtgärd",
          "presence_stale": "Kräver åtgärd",
          "coordinates_unavailable": "Kartmarkör otillgänglig",
          "invalid_profile": "Kräver åtgärd",
          "condition_error": "Blockerad",
          "blocked": "Blockerad",
          "waiting_for_departure": "Väntar på avresa",
          "grace_active": "Respitperiod",
          "already_armed": "Överhoppad",
          "suppressed": "Undertryckt",
          "needs_notification_target": "Kräver aviseringsmål"
        },
        "readinessDescriptions": {
          "ready": "Profilen har den information som behövs för en säker avresaepisod.",
          "feature_disabled": "Automationen för telefonavresa eller Smart påslag är pausad.",
          "location_profile_disabled": "Den här profilen är sparad men inaktiverad.",
          "needs_home_zone": "Platsen eller radien för zonen Hemma i Home Assistant är otillgänglig.",
          "needs_presence_entity": "Välj en giltig person- eller device_tracker-entitet.",
          "entity_unavailable": "Den valda närvaroentiteten är okänd eller otillgänglig.",
          "presence_stale": "Den valda telefonen eller personen har inte lämnat någon aktuell uppdatering.",
          "coordinates_unavailable": "Den här spåraren delar bara zontillstånd. Påslag vid avresa kan fortfarande fungera, men markören kan inte visas.",
          "invalid_profile": "Profilen har saknade eller ogiltiga inställningar.",
          "condition_error": "Ett villkor för Larma inte på kunde inte utvärderas.",
          "location_condition_failed": "Ett villkor för Larma inte på är aktivt.",
          "already_armed": "Larmet är inte avlarmat, så ingen automatisk påslagsbegäran görs.",
          "waiting_for_departure": "Profilen väntar på en verklig övergång från Hemma till Borta.",
          "already_away_no_episode": "Den valda entiteten är redan borta. Återvänd Hem och lämna sedan igen för att starta en ny avresaepisod.",
          "grace_active": "En avresa upptäcktes och respitperioden pågår.",
          "suppressed": "Skydd mot manuell avlarmning undertrycker en ny automatisk påslagsbegäran för den här avresan.",
          "allowed": "Aktuella kontroller godkändes.",
          "location_not_away": "Den valda entiteten är inte borta från Hemma.",
          "location_not_everyone_away": "Inte alla valda är borta ännu.",
          "location_stale": "Närvarodata är för gamla.",
          "location_alarm_not_disarmed": "Larmet är inte avlarmat.",
          "paused_alarm_not_disarmed": "Platsuppdateringen är pausad eftersom larmet inte är avlarmat. Kontrollerna återupptas när larmet avlarmas.",
          "location_grace_radius_unavailable": "Förhandsvisningen av kartmarginalen behöver live-koordinater för den valda spåraren.",
          "location_within_grace_radius": "Den valda spåraren är visuellt inom zonen Hemma plus diagnostikens kartmarginal.",
          "quick_arm_device_required": "Välj aviseringsenheten som ska ta emot frågan om Snabbpåslag.",
          "quick_arm_user_required": "Välj RUBISE-användaren som auktoriseras av den här profilen för Snabbpåslag utan PIN.",
          "quick_arm_no_pin_ack_required": "Bekräfta varningen om Snabbpåslag utan PIN innan du aktiverar den här profilen.",
          "quick_arm_prompt_failed": "RUBISE kunde inte skicka frågan om Snabbpåslag.",
          "monitor_only": "Den här profilen registrerar avresans resultat men larmar inte på och skickar ingen åtgärdsfråga.",
          "stale_departure_episode": "Den här åtgärden för Snabbpåslag matchar inte längre den aktuella avresaepisoden.",
          "notification_target_required": "Välj minst en aviseringsenhet eller grupp innan du aktiverar den här profilen.",
          "notification_target_unavailable": "Det konfigurerade aviseringsmålet för avresa har inga aktiverade enheter.",
          "diagnostic_map_margin_only": "Visningsmarginalen är bara visuell. Home Assistants tillstånd Hemma/Borta är fortfarande avgörande.",
          "stale_home_verification_disabled": "Verifiering av inaktuellt Hemma är inaktiverad för den här profilen.",
          "fresh_home": "Den valda telefonen eller personen är Hemma och dess uppdatering är fortfarande färsk.",
          "stale_home": "Den valda telefonen eller personen är fortfarande Hemma men har inte uppdaterats nyligen.",
          "no_companion_refresh_target": "Ingen kompatibel aviseringsenhet för Companion-appen är konfigurerad för den här profilen.",
          "multiple_companion_refresh_targets": "Fler än ett kompatibelt mål för Companion-appen hittades. Välj ett aviseringsmål.",
          "stale_home_no_refresh_target": "Hemma-uppdateringen är inaktuell, men RUBISE har ingen kompatibel Companion-appenhet att be om en ny uppdatering.",
          "location_refresh_pending": "En begäran om platsuppdatering väntar redan på svar.",
          "location_refresh_cooldown": "En nylig begäran om platsuppdatering har redan gjorts. RUBISE väntar innan den frågar igen.",
          "location_refresh_no_timely_response": "Home Assistant godkände uppdateringskommandot, men ingen spåraruppdatering observerades under det snabba svarsfönstret.",
          "location_refresh_command_received_no_tracker_yet": "Telefonen verkar ha tagit emot uppdateringskommandot, men Home Assistant har ännu inte fått någon ny spåraruppdatering.",
          "location_refresh_phone_ack_no_tracker_update": "Telefonen verkar ha tagit emot uppdateringskommandot, men Home Assistant fick ingen ny spåraruppdatering innan det sena svarsfönstret gick ut.",
          "location_refresh_no_phone_ack": "RUBISE kunde inte bekräfta att telefonen tog emot kommandot för platsuppdatering, och ingen ny spåraruppdatering observerades.",
          "location_refresh_no_response": "Ingen ny platsuppdatering från Home Assistant observerades innan det sena svarsfönstret gick ut.",
          "location_refresh_no_response_final": "Ingen spåraruppdatering observerades innan det sena svarsfönstret gick ut.",
          "location_refresh_request_failed": "Home Assistant avvisade begäran om platsuppdatering från Companion.",
          "tracker_updated_after_refresh": "Home Assistant uppdaterade den här spåraren efter uppdateringsbegäran.",
          "tracker_updated_still_home": "Spåraren uppdaterades efter uppdateringsbegäran och är fortfarande Hemma.",
          "tracker_updated_away": "Spåraren uppdaterades efter uppdateringsbegäran och är Borta. En normal tillståndsändring från Hemma till Borta krävs fortfarande för påslag.",
          "tracker_updated_unavailable": "Spåraren uppdaterades efter uppdateringsbegäran men är okänd eller otillgänglig.",
          "home_update_not_stale": "Den valda Hemma-uppdateringen är inte gammal nog för att begära verifiering av inaktuellt Hemma.",
          "not_home": "Den valda telefonen eller personen är för närvarande inte Hemma.",
          "companion_location_refresh_unavailable": "Adaptern för platsuppdatering via Companion är otillgänglig.",
          "last_update_trigger_push_notification": "Companion-appen rapporterade en utlösare för platsuppdatering via pushavisering.",
          "last_update_trigger_observed": "Companion-appens sensor för senaste uppdateringsutlösare ändrades efter uppdateringsbegäran.",
          "user_absent": "Pausad medan den här personen är markerad som Frånvarande. Återupptas av sig själv när frånvaron tar slut."
        },
        "map": {
          "title": "Förhandsvisning av zonen Hemma",
          "currentHomeZone": "Aktuell zon Hemma",
          "radius": "Radie: {radius} m",
          "homeZoneNeedsAttention": "Zonen Hemma kräver åtgärd. RUBISE kan inte på ett säkert sätt använda påslag vid telefonavresa förrän Home Assistant har en giltig plats och radie för Hemma.",
          "liveLocationNote": "Live-platser visas bara i den här förhandsvisningen av konfigurationen och lagras inte av RUBISE.",
          "coordinatesUnavailable": "Koordinater otillgängliga. Den här spåraren ger för närvarande bara zontillstånd.",
          "coordinatesUnavailableShort": "Kartmarkör otillgänglig: den här spåraren ger bara zontillstånd.",
          "lastUpdated": "Senast uppdaterad",
          "updatedSeconds": "Uppdaterad för {seconds} s sedan",
          "accuracy": "Noggrannhet +/- {meters} m",
          "diagnosticOnly": "Kartan är endast diagnostik; Home Assistant-entitetens tillstånd är fortfarande avgörande för automation.",
          "markerAvailable": "Kartförhandsvisning tillgänglig",
          "noSelectedTrackers": "Inga valda spårare ännu."
        },
        "test": {
          "safeReadiness": "Kör säkert beredskapstest",
          "simulateDeparture": "Simulera avresa",
          "noAlarmActionPerformed": "Ingen larmåtgärd utfördes.",
          "wouldRequest": "Testet skulle begära påslag",
          "wouldNotRequest": "Testet skulle inte larma på",
          "simulationComplete": "Simuleringen slutförd",
          "simulationWouldArm": "RUBISE skulle begära {action}"
        },
        "setup": {
          "title": "Konfigurera påslag vid telefonavresa",
          "subtitle": "RUBISE använder Home Assistants zon Hemma och närvaroentiteter. Det använder ingen extern kartleverantör och larmar aldrig av automatiskt.",
          "homeBoundary": "1. Din gräns för Hemma",
          "homeBoundaryIntro": "RUBISE skapar ingen egen kartgräns. Det använder centrum och radie för Home Assistants zon Hemma och bevakar sedan den konfigurerade personen eller telefonen efter en ändring från Hemma till Borta.",
          "openZoneSettings": "Öppna zoninställningarna i Home Assistant",
          "zoneSteps": {
            "openSettings": "Öppna Home Assistants Inställningar.",
            "openZones": "Öppna Områden, etiketter och zoner.",
            "selectHome": "Välj zonen Hemma.",
            "adjust": "Redigera kartpositionen, GPS-koordinaterna eller radien vid behov.",
            "save": "Spara, återvänd sedan till RUBISE och uppdatera den här checklistan."
          },
          "phoneTracking": "2. Konfigurera platsspårning för telefonen",
          "phoneTrackingIntro": "För tillförlitlig avresedetektering måste Home Assistant ta emot platsuppdateringar i bakgrunden från telefonen.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Installera Home Assistant Companion-appen och logga in.",
          "iphoneAlways": "Tillåt platsåtkomst i iOS-inställningarna: Alltid.",
          "iphonePrecise": "Låt Exakt plats vara aktiverad.",
          "androidTitle": "Android",
          "androidInstall": "Installera Home Assistant Companion-appen och logga in.",
          "androidAlways": "Tillåt plats hela tiden och låt platstjänster vara aktiverade.",
          "androidBackground": "Aktivera Bakgrundsplats och Zonbaserad spårning i Companion-appen.",
          "confirmTracker": "Bekräfta att telefonen visas i Home Assistant.",
          "mapPrivacy": "Påslag vid avresa kan använda zontillståndet Hemma/Borta. Exakta koordinater behövs bara för live-markören på konfigurationskartan.",
          "personSetup": "3. Skapa eller kontrollera en Person i Home Assistant",
          "personIntro": "En Person i Home Assistant rekommenderas när en hushållsmedlem har fler än en spårare. För direkt beteende vid telefonavresa kan du också välja en specifik device_tracker.",
          "openPeopleSettings": "Öppna personinställningarna i Home Assistant",
          "personCaution": "Observera: om en Person innehåller en stillastående spårare som Wi-Fi eller routernärvaro kan Home Assistant hålla den Personen Hemma längre än telefonens GPS-spårare skulle göra.",
          "createProfile": "4. Välj när RUBISE ska begära påslag",
          "createProfileIntro": "Välj den utlösarstil som passar ditt hushålls rutin.",
          "specificExample": "Den valda personen lämnar Hemma, respitperioden slutförs och RUBISE begär sedan Larma borta. Andra hushållsmedlemmar blockerar inte detta om de inte läggs till som villkor för Larma inte på.",
          "anyExample": "Den första valda personen eller telefonen som lämnar Hemma kan starta profilen.",
          "everyoneExample": "RUBISE väntar tills alla valda är borta innan respitperioden startar.",
          "anyWarning": "Valfri vald person kan larma på medan någon annan fortfarande är hemma. Använd med försiktighet.",
          "safetyBehavior": "5. Vad som händer efter att en telefon lämnat",
          "lifecycle": "Telefonen är Hemma -> telefonen lämnar Home Assistants zon Hemma -> respitperioden startar -> RUBISE kontrollerar säkerhetsvillkor -> RUBISE begär normalt påslag en gång.",
          "graceExplanation": "Respitperiod: väntar innan påslag så att en kort tur utanför zonen eller en snabb återkomst Hem inte larmar på. Valfri verifiering av inaktuellt Hemma kan be en kompatibel telefon med Companion-appen om en ny uppdatering, men bara en verklig tillståndsändring från Hemma till Borta kan starta påslag.",
          "alreadyArmedProtection": "Redan påslaget skydd: RUBISE begär automatiskt påslag bara medan larmet är Avlarmat.",
          "manualDisarmProtection": "Skydd mot manuell avlarmning: efter automatiskt påslag vid avresa förhindrar en manuell avlarmning ett nytt försök tills personen återvänder Hem och lämnar igen.",
          "safeTest": "6. Testa innan du aktiverar verkligt påslag",
          "realWorldTest": "Kontrollerat test i verkligheten",
          "realSteps": {
            "enableAfterSafe": "Aktivera funktionen först efter att de säkra testerna är godkända.",
            "shortGrace": "Ange en kort tillfällig respitperiod, till exempel 1 minut.",
            "disarmed": "Se till att larmet är avlarmat och att du kan larma av normalt.",
            "leave": "Lämna zonen Hemma med den valda telefonen.",
            "confirm": "Vänta utanför zonen Hemma tills respitperioden är slut och bekräfta att RUBISE begär det valda larmläget.",
            "disarm": "Återvänd eller använd en godkänd manuell behörighet för att larma av.",
            "noSecondArm": "Bekräfta att ingen andra automatisk påslagsbegäran inträffar medan telefonen förblir borta."
          },
          "realCaution": "Kör inte ett verkligt avresetest om någon kan bli överraskad av att larmet slås på.",
          "troubleshooting": "7. Vanliga problem",
          "reliabilityRefresh": "Valfri verifiering av inaktuellt Hemma kan be en kompatibel telefon med Companion-appen om en ny uppdatering när den verkar fastna på Hemma. Ett uppdateringssvar larmar aldrig på av sig självt.",
          "androidPrecise": "Låt exakt plats vara aktiverad.",
          "androidSingleAccurate": "Aktivera sensorn Enstaka exakt plats och undvik ett noggrannhetskrav som är för strikt.",
          "androidNotifications": "Tillåt aviseringar så att det tysta kommandot för platsuppdatering kan nå appen.",
          "androidBattery": "Inaktivera batterioptimering för Home Assistant-appen eller ställ in den på obegränsad.",
          "androidBackgroundData": "Tillåt mobildata i bakgrunden för Home Assistant-appen.",
          "androidChecklist": "Checklista för Android",
          "iosChecklist": "Checklista för iPhone / iPad",
          "iosBackgroundRefresh": "Låt Uppdatera i bakgrunden vara aktiverat där det finns.",
          "iosNotifications": "Tillåt aviseringar från Home Assistant-appen.",
          "remoteAccess": "Bekräfta att fjärråtkomst till Home Assistant fungerar utanför Wi-Fi.",
          "remoteAccessWarning": "Om uppdateringar fungerar på Wi-Fi men inte utanför Wi-Fi, kontrollera Companion-appens externa URL, Home Assistant Cloud eller fjärråtkomst, behörigheten för mobildata och TLS/SSL-anslutningen.",
          "refreshTroubleshooting": "Varför uppdatering kanske inte fungerar",
          "refreshTroubleshootingIntro": "RUBISE kan be Companion-appen begära en platsuppdatering. Telefonen, operativsystemet, nätverket och appbehörigheterna kan ändå vägra, fördröja eller hoppa över uppdateringen. RUBISE agerar först när Home Assistant tar emot ett nytt spårartillstånd.",
          "refreshTarget": "Mål för uppdateringskommando",
          "refreshTargetUnavailable": "Inget kompatibelt notify-mål för Companion-appen har för närvarande kunnat fastställas för den här profilen.",
          "refreshWatchedEntities": "Bevakat spårarsvar",
          "refreshWatchedUnavailable": "Ingen spårare som kan uppdateras har fastställts ännu.",
          "directServiceIntro": "För att verifiera om Home Assistant Companion själv svarar, kör detta från Home Assistants Utvecklarverktyg -> Tjänster:",
          "directServiceAfter": "Kontrollera efteråt om enhetsspåraren uppdateras, om Companions senaste uppdateringsutlösare ändras till Pushavisering och om telefonen kan nå Home Assistant utanför Wi-Fi.",
          "directServiceNeedsProfile": "Skapa eller välj en profil för att generera ett exakt Home Assistant-tjänsteanrop för dess mobilmål."
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "Telefonen lämnar aldrig Hemma",
            "body": "Kontrollera behörigheten för plats i bakgrunden, platsspårningen i Companion-appen, Zonbaserad spårning på Android, Alltid och Exakt plats på iPhone, den valda entiteten och om Home Assistant tar emot uppdateringar medan telefonen är borta."
          },
          "markerMissing": {
            "title": "Telefonens markör visas inte på kartan",
            "body": "Spåraren kanske bara skickar zonnamn i stället för exakta koordinater. Påslag vid avresa kan fortfarande använda tillståndet Hemma/Borta."
          },
          "personStaysHome": {
            "title": "Personen förblir Hemma efter att telefonen lämnat",
            "body": "Personen kan använda en stillastående spårare som Wi-Fi, Bluetooth eller routernärvaro. Välj telefonens device_tracker direkt för telefonspecifikt avresebeteende."
          },
          "needsAttention": {
            "title": "Profilen visar Kräver åtgärd",
            "body": "Öppna profilens statusdetaljer. RUBISE bör visa det exakta problemet, till exempel saknad entitet, otillgänglig entitet, inaktuell uppdatering, saknad zon Hemma, ogiltigt villkor eller larmtillstånd som inte är lämpligt."
          },
          "didNotArm": {
            "title": "Det larmade inte på",
            "body": "Kontrollera att en verklig övergång från Hemma till Borta skedde efter att RUBISE startade, att respitperioden slutfördes, att larmet var Avlarmat, att inget villkor för Larma inte på matchade, att platsdata var färska och att det valda läget klarade de normala påslagskontrollerna."
          }
        },
        "liveMap": {
          "action": "Live-platstest",
          "actionShort": "Livetest",
          "openForProfile": "Öppna live-platstestet för den här profilen",
          "title": "Live-test av zonen Hemma",
          "description": "Verifiera Home Assistants zon Hemma och enheternas live-platser som används av Påslag vid telefonavresa.",
          "safetyNote": "Detta är bara en live-diagnostikvy. Den ändrar aldrig larmets tillstånd och RUBISE lagrar ingen platshistorik.",
          "trackedOnly": "Endast spårade enheter",
          "allLocationDevices": "Alla HA-enheter som kan ange plats",
          "deviceScope": "Omfattning av platsenheter",
          "homeZone": "Zonen Hemma",
          "devices": "Enheter och spårningsstatus",
          "available": "Tillgänglig",
          "unavailable": "Otillgänglig",
          "needsAttention": "Kräver åtgärd",
          "radius": "Radie",
          "sourceHomeAssistant": "Källa: Home Assistant",
          "centerConfigured": "Centrum konfigurerat",
          "coordinatesHidden": "Koordinater är dolda i RUBISE-diagnostiken.",
          "homeZoneNeedsAttention": "Home Assistant har inte tillhandahållit någon användbar plats och radie för zonen Hemma.",
          "liveDiagnosticOnly": "Endast live-diagnostik",
          "diagnosticOnly": "Endast visuell diagnostik. Home Assistant-entitetens tillstånd är fortfarande avgörande för påslag vid avresa.",
          "coordinatesAvailable": "Koordinater tillgängliga",
          "coordinatesUnavailable": "Koordinater otillgängliga",
          "mapPreviewLimited": "Kartförhandsvisning begränsad",
          "nativeRendererUnavailable": "Den inbyggda kartrenderaren är otillgänglig",
          "fallbackDiagram": "Positionsdiagram för zonen Hemma",
          "retryRenderer": "Försök kartrenderaren igen",
          "copySafeDiagnostics": "Kopiera säker diagnostik",
          "copied": "Kopierad",
          "refreshState": "Uppdatera live-tillstånd",
          "profileSelector": "Testprofil",
          "allProfiles": "Alla profiler",
          "trackedByRubise": "Spåras av RUBISE",
          "trackedByProfile": "Spåras av {profile}",
          "diagnosticsOnly": "Endast diagnostik",
          "lastUpdated": "Senast uppdaterad",
          "updatedSeconds": "Uppdaterad för {seconds} s sedan",
          "updatedMinutes": "Uppdaterad för {minutes} min sedan",
          "updatedHours": "Uppdaterad för {hours} h sedan",
          "updatedDays": "Uppdaterad för {days} dagar sedan",
          "unknownAge": "Senaste uppdatering okänd",
          "accuracy": "Noggrannhet +/- {meters} m",
          "notStored": "Live-platser visas bara i den här förhandsvisningen av konfigurationen och lagras inte av RUBISE.",
          "noProfiles": "Inga aktiverade profiler för telefonavresa har konfigurerats ännu.",
          "noEntities": "Inga platskapabla entiteter är synliga för det här urvalet.",
          "noMarkerExplanation": "Påslag vid avresa kan fortfarande använda tillståndet Hemma/Borta, men ingen live-markör finns.",
          "visualOnly": "Diagnostikdiagram",
          "insideVisual": "Visuellt inom zonen Hemma",
          "outsideVisual": "Visuellt utanför zonen Hemma",
          "mapUnavailable": "Kartförhandsvisningen är otillgänglig. Påslag vid telefonavresa påverkas inte.",
          "diagnosticListAvailable": "Den levande diagnostiklistan finns fortfarande kvar och ingen larmåtgärd utförs.",
          "readinessResult": "Beredskapsresultat",
          "simulationResult": "Avresesimulering",
          "unnamedProfile": "Namnlös profil",
          "stale": "Inaktuell",
          "states": {
            "home": "Hemma",
            "not_home": "Borta",
            "away": "Borta",
            "unknown": "Okänd",
            "unavailable": "Otillgänglig",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "Historisk ögonblicksbild",
          "historicalDiagnosticSnapshot": "Historisk diagnostisk ögonblicksbild. Home Assistants live-tillstånd är fortfarande avgörande.",
          "takeoverPending": "En återanslutning från en annan Home Assistant-användare verifierades av den här enheten {{time}}. Ingen behörighet överfördes. Granska kontot och återkalla den här registreringen om ändringen är väntad.",
          "orphanedTransport": "Den ersatta transporten för Home Assistants mobilapp kunde inte tas bort automatiskt. Den har ingen RUBISE-behörighet; ta bort den gamla Home Assistant-enhetsposten under underhåll.",
          "denyRoleRequest": "Neka rollbegäran",
          "roleRequestPending": "Begärd roll: {{role}}. Larmkontroller är pausade tills begäran har lösts i enhetskonfigurationen.",
          "denyRoleConfirm": "Neka begäran om {{role}}? Den nuvarande godkända rollen och enhetsregistreringen bevaras."
        },
        "graceRadiusSummary": "+ {distance} {unit} kartmarginal",
        "units": {
          "meters": "Meter",
          "feet": "Fot",
          "metersShort": "m",
          "feetShort": "ft"
        },
        "behavior": {
          "autoArm": "Larma på automatiskt",
          "quickArmPrompt": "Skicka avisering om snabbpåslag",
          "monitorOnly": "Endast övervakning",
          "help": "Välj vad som händer när avreseresperioden är slut och alla säkerhetskontroller är godkända."
        },
        "noNotificationDestination": "Inga aviseringsenheter har konfigurerats ännu.",
        "quickArm": {
          "title": "Avisering om Snabbpåslag",
          "description": "Skicka den avresande personen en aviseringsknapp i stället för att larma på automatiskt.",
          "requirePin": "Kräv PIN",
          "noPin": "Kräv inte PIN",
          "noPinWarning": "Snabbpåslag utan PIN låter den här enheten begära det valda larmläget utan att ange en PIN. Använd bara på en betrodd personlig enhet.",
          "noPinAck": "Jag förstår att den här betrodda enheten kan begära det här larmläget utan PIN under den aktuella avresaepisoden."
        },
        "confirmation": {
          "title": "Påslagsbekräftelse",
          "description": "Välj vem som får resultatet efter att en påslagsbegäran vid avresa lyckas eller blockeras.",
          "phoneArmingDevices": "Alla telefoner med telefonpåslag",
          "initiatorOnly": "Endast avresande eller initierande enhet",
          "initiatorPlusSelected": "Avresande eller initierande enhet plus valda mottagare",
          "selectedRecipients": "Endast valda mottagare",
          "allEnabledDevices": "Alla aktiverade aviseringsenheter"
        },
        "blockedRoute": {
          "off": "Av",
          "initiatorOnly": "Endast avresande eller initierande enhet",
          "fallback": "Valda reservmottagare"
        },
        "notificationRouting": {
          "title": "Aviseringsroutning",
          "description": "Välj vart RUBISE skickar frågor om Snabbpåslag och resultat av påslag vid avresa för den här profilen.",
          "required": "Den här profilen behöver ett aviseringsmål innan den kan aktiveras.",
          "help": "Profiler för Automatiskt påslag och Snabbpåslag aviserar alltid den berörda avresenheten eller vald väg. Profiler med enbart övervakning kan vara tysta.",
          "enabledDevices": "aktiverade enheter"
        },
        "reliability": {
          "title": "Platsens tillförlitlighet",
          "description": "Valfria kontroller för telefoner som verkar fastna på Hemma eftersom Home Assistant inte har fått någon ny uppdatering. Dessa kontroller larmar aldrig på av sig själva.",
          "summary": "kontroll av inaktuellt {minutes} min",
          "staleHomeVerification": "Verifiera inaktuella Hemma-uppdateringar",
          "staleHomeHelp": "När den valda telefonen fortfarande är Hemma men inte har uppdaterats nyligen kan RUBISE be en kompatibel Companion-appenhet om en ny platsuppdatering.",
          "maxHomeAgeMinutes": "Max ålder på Hemma-uppdatering (minuter)",
          "minRefreshIntervalMinutes": "Minsta uppdateringsintervall (minuter)",
          "responseWindowSeconds": "Svarsfönster (sekunder)",
          "lateWindowMinutes": "Sent svarsfönster (minuter)",
          "wifiHint": "Använd Wi-Fi-frånkoppling som uppdateringstips",
          "wifiHintHelp": "Endast valfritt tips. En ändring av Wi-Fi-tillståndet kan begära en ny telefonuppdatering, men räknas aldrig som avresa.",
          "wifiStatusEntity": "Wi-Fi-statusentitet",
          "wifiHintNotice": "Använd en binär sensor eller hjälpare som representerar Wi-Fi-anslutningens tillstånd. Detta är aldrig en påslagsutlösare.",
          "notifyOnStale": "Avisera när Hemma-uppdateringen blir inaktuell",
          "notifyOnRefreshFailure": "Avisera när en uppdateringsbegäran misslyckas",
          "notifyOnRecovery": "Avisera när en inaktuell spårare återhämtar sig",
          "requestLocationUpdate": "Begär platsuppdatering från telefonen",
          "testAction": "Testa tillförlitlighet",
          "testResult": "Tillförlitlighetstest",
          "refreshResult": "Begäran om platsuppdatering",
          "refreshRequested": "Platsuppdatering via Companion begärd. Väntar upp till {seconds} s på en snabb spåraruppdatering; sena svar korreleras fortfarande efteråt.",
          "diagnosticOnly": "Ett uppdateringsresultat är endast diagnostik. Påslag kräver fortfarande en normal tillståndsändring från Hemma till Borta.",
          "fullTestAction": "Kör fullständigt test av platsuppdatering via Companion",
          "fullTestRunning": "Kör fullständigt uppdateringstest. Detta kan vänta upp till {seconds} s på ett snabbt spårarsvar.",
          "target": "Mål: {target}",
          "commandLabel": "Kommando: {command}",
          "stagePreflight": "Förkontroll",
          "stageNotify": "Notify-tjänstanrop",
          "stageReceipt": "Companion-kvitto",
          "stageUpdateTrigger": "Senaste uppdateringsutlösare",
          "stageTracker": "Spåraruppdatering",
          "stageResult": "Resultat",
          "stagePassed": "Godkänd",
          "notifyAccepted": "Godkänd av Home Assistant via {service}.",
          "receiptRequested": "Kvitto begärt. Aviseringshistoriken visar om en Companion-kvittohändelse matchade det här kommandot.",
          "receiptNotRequested": "Kvitto begärdes inte för det här målet.",
          "triggerEntitiesWatched": "{count} möjliga sensorer för senaste uppdateringsutlösare bevakas.",
          "triggerUnavailable": "Ingen Companion-sensor för senaste uppdateringsutlösare är säkert kopplad till den här profilen.",
          "trackerTimely": "Spåraren uppdaterades inom det snabba fönstret efter {seconds} s.",
          "trackerLate": "Spåraren uppdaterades sent efter {seconds} s.",
          "noTimelyResponse": "Ingen spåraruppdatering observerades inom {seconds} s. Sena svar bevakas fortfarande.",
          "noResponse": "Ingen spåraruppdatering observerades innan det sena svarsfönstret på {minutes} minuter gick ut.",
          "waitingForTracker": "Väntar upp till {seconds} s på en snabb spåraruppdatering.",
          "watchedTrackers": "Bevakade entiteter för spårarsvar: {entities}"
        },
        "history": {
          "title": "Aktivitetshistorik för telefonavresa",
          "description": "Senaste beslut om påslag vid telefonavresa, spåraruppdateringar, uppdateringsbegäranden, respitperioder och påslagsresultat. Den här loggen är endast diagnostik och styr aldrig påslag.",
          "unavailable": "Aktivitetshistoriken för telefonavresa är tillfälligt otillgänglig.",
          "capacityWarning": "Äldre aktivitetsposter för telefonavresa rensades eftersom säkerhetsgränsen nåddes.",
          "retention": "Lagring",
          "retentionHelp": "Poster rensas automatiskt efter den valda lagringsperioden.",
          "days": "{count} dag(ar)",
          "coordinatePolicy": "Koordinatögonblicksbilder",
          "coordinatePolicyHelp": "Standard är ingen. Ungefärliga och exakta ögonblicksbilder är valfria felsökningsdata och visas aldrig i bulkhistorik, aviseringar eller loggar.",
          "detailedUpdates": "Registrera detaljerade spåraruppdateringar",
          "detailedUpdatesHelp": "När detta är aktiverat behålls meningsfulla observationer av spåraruppdateringar utöver sammanfattad aktivitet.",
          "coordinateScope": "Omfattning av koordinatinsamling",
          "profileSection": "Aktivitetshistorik",
          "profileSectionHelp": "Välj om den här profilen registrerar extra spåraruppdateringar eller åsidosätter den globala policyn för koordinatögonblicksbilder.",
          "profileDetailedUpdates": "Registrera detaljerade uppdateringar för den här profilen",
          "profileDetailedUpdatesHelp": "Använd detta när du felsöker en telefon eller person utan att aktivera detaljerad insamling för varje profil.",
          "profileCoordinatePolicy": "Profilens policy för koordinatögonblicksbilder",
          "profileCoordinatePolicyHelp": "Global använder den systemomfattande inställningen för aktivitetshistorik för telefonavresa.",
          "clearConfirm": "Rensa aktivitetshistoriken för telefonavresa? Larmhistorik, aviseringshistorik och profilinställningar påverkas inte.",
          "retry": "Försök igen",
          "downloadSnapshot": "Ladda ned historikögonblicksbild",
          "downloadSnapshotFailed": "Det gick inte att ladda ned ögonblicksbilden av aktivitetshistoriken för telefonavresa.",
          "downloadSnapshotPrivacy": "Den här diagnostiska ögonblicksbilden innehåller bara den säkra bulkhistorikvyn. Exakta koordinater, PIN-koder, taggar, behörigheter, aviseringstoken och råa spårarpayloads ingår inte.",
          "clear": "Rensa aktivitetshistorik",
          "loadMore": "Läs in fler",
          "noRecords": "Inga aktivitetsposter för telefonavresa matchar den här vyn.",
          "unknownProfile": "Okänd profil",
          "noReason": "Ingen extra orsak registrerades.",
          "coordinatesStored": "Koordinatögonblicksbild lagrad",
          "coordinatesHidden": "Ingen koordinatögonblicksbild",
          "coordinatesHiddenHelp": "Koordinater är inaktiverade för den här posten, otillgängliga från Home Assistant eller dolda av policy.",
          "coordinateSnapshotVisible": "Koordinatögonblicksbilden är bara synlig i den här detaljvyn eftersom den uttryckligen aktiverades.",
          "ranges": {
            "1": "Senaste 24 timmarna",
            "7": "Senaste 7 dagarna",
            "30": "Senaste 30 dagarna",
            "90": "Senaste 90 dagarna"
          },
          "filters": {
            "timeRange": "Tidsintervall",
            "profile": "Profil",
            "entity": "Person eller spårare",
            "category": "Kategori",
            "outcome": "Utfall",
            "detailLevel": "Detalj",
            "coordinates": "Koordinater",
            "allProfiles": "Alla profiler",
            "allEntities": "Alla personer och spårare",
            "allCategories": "Alla kategorier",
            "allOutcomes": "Alla utfall",
            "allDetails": "Sammanfattning och detaljer",
            "allCoordinates": "Alla koordinattillstånd",
            "withCoordinates": "Med koordinatögonblicksbild",
            "withoutCoordinates": "Utan koordinatögonblicksbild",
            "clear": "Rensa filter"
          },
          "summary": {
            "total": "{count} totalt",
            "success": "{count} lyckades",
            "failure": "{count} misslyckades",
            "blocked": "{count} blockerade",
            "cancelled": "{count} avbrutna",
            "with_coordinates": "{count} med koordinater"
          },
          "categories": {
            "tracker": "Spårare",
            "refresh": "Platsuppdatering",
            "episode": "Avresaepisod",
            "grace": "Respitperiod",
            "arm": "Påslagsbegäran",
            "quick_arm": "Snabbpåslag",
            "profile": "Profil",
            "system": "System"
          },
          "outcomes": {
            "success": "Lyckades",
            "failure": "Misslyckades",
            "blocked": "Blockerad",
            "skipped": "Överhoppad",
            "cancelled": "Avbruten",
            "info": "Info",
            "pending": "Väntar",
            "no_timely_response": "Inget svar i tid",
            "no_response": "Inget svar"
          },
          "detailLevels": {
            "summary": "Sammanfattning",
            "detailed": "Detaljerad"
          },
          "coordinatePolicies": {
            "global": "Använd global inställning",
            "none": "Lagra inte koordinater",
            "approximate": "Lagra ungefärliga ögonblicksbilder",
            "exact": "Lagra exakta ögonblicksbilder"
          },
          "coordinateScopes": {
            "significant": "Endast betydande händelser",
            "detailed": "Sammanfattade och detaljerade uppdateringar"
          },
          "events": {
            "tracker_state_changed": "Spårarens tillstånd ändrades",
            "tracker_update_observed": "Spåraruppdatering observerad",
            "tracker_stale_detected": "Spåraren blev inaktuell",
            "tracker_recovered": "Spåraren återhämtade sig",
            "wifi_hint_detected": "Tips om avresa via Wi-Fi upptäcktes",
            "wifi_hint_ignored": "Tips om avresa via Wi-Fi ignorerades",
            "location_refresh_planned": "Platsuppdatering planerad",
            "location_refresh_preflight_blocked": "Förkontroll av platsuppdatering blockerad",
            "location_refresh_requested": "Platsuppdatering begärd",
            "location_refresh_accepted": "Platsuppdatering godkänd",
            "location_refresh_failed": "Platsuppdatering misslyckades",
            "location_refresh_receipt_confirmed": "Mottagande av platsuppdatering bekräftat",
            "location_refresh_command_accepted": "Kommandot för platsuppdatering godkänt",
            "location_refresh_command_failed": "Kommandot för platsuppdatering misslyckades",
            "location_refresh_update_trigger_observed": "Utlösare för platsuppdatering observerad",
            "location_refresh_tracker_response_timely": "Snabbt spårarsvar observerat",
            "location_refresh_tracker_response_late": "Sent spårarsvar observerat",
            "location_refresh_no_timely_response": "Inget svar i tid",
            "location_refresh_command_received_no_tracker_yet": "Kommandot mottaget, väntar på spåraren",
            "location_refresh_phone_ack_no_tracker_update": "Telefonen kvitterade men spåraren uppdaterades inte",
            "location_refresh_no_phone_ack": "Ingen kvittering från telefonen",
            "location_refresh_no_response_final": "Inget svar innan det sena fönstret gick ut",
            "location_refresh_paused_alarm_not_disarmed": "Platsuppdatering pausad eftersom larmet inte är avlarmat",
            "location_refresh_response_fresh": "Ny platsuppdatering observerad",
            "location_refresh_response_late": "Sen platsuppdatering observerad",
            "location_refresh_no_response": "Inget svar på platsuppdatering",
            "departure_episode_started": "Avresaepisod startad",
            "departure_grace_started": "Respitperiod för avresa startad",
            "departure_grace_cancelled": "Respitperiod för avresa avbruten",
            "departure_grace_completed": "Respitperiod för avresa slutförd",
            "quick_arm_prompt_sent": "Fråga om Snabbpåslag skickad",
            "quick_arm_action_used": "Åtgärd för Snabbpåslag använd",
            "auto_arm_requested": "Automatiskt påslag begärt",
            "arm_request_accepted": "Påslagsbegäran godkänd",
            "arm_request_blocked": "Påslagsbegäran blockerad",
            "arm_request_failed": "Påslagsbegäran misslyckades",
            "arm_request_skipped_already_armed": "Påslagsbegäran hoppades över eftersom larmet redan var påslaget",
            "profile_paused": "Profilen pausad",
            "profile_resumed": "Profilen återupptagen",
            "profile_needs_attention": "Profilen kräver åtgärd",
            "history_capacity_cleanup": "Rensning av historikkapacitet"
          },
          "detailTitle": "Detaljer om aktivitet vid telefonavresa",
          "detail": {
            "event": "Händelse",
            "time": "Tid",
            "outcome": "Utfall",
            "profile": "Profil",
            "entity": "Person eller spårare",
            "state": "Tillståndsändring",
            "category": "Kategori",
            "detailLevel": "Detaljnivå",
            "reason": "Orsak",
            "coordinates": "Koordinatögonblicksbild",
            "safeSummaryParams": "Säkra sammanfattningsdata",
            "safeDiagnostics": "Säker diagnostik",
            "privacyNote": "Den här detaljvyn lagrar aldrig PIN-koder, taggar, behörigheter, aviseringstoken eller råa spårarpayloads. Koordinatögonblicksbilder visas bara när de uttryckligen har aktiverats."
          },
          "disabledNotice": "Aktivitetshistoriken för telefonavresa är pausad. Påslag vid telefonavresa fungerar fortfarande normalt, men ny diagnostisk aktivitet registreras inte.",
          "enabled": "Registrera aktivitetshistorik för telefonavresa",
          "enabledHelp": "Behåller en kort diagnostisk historik över närvaroändringar, uppdateringsbegäranden, respitperioder och resultat av påslag vid avresa.",
          "longRetentionConfirm": "Lång lagring kan avslöja hushållets rutiner och snabbt öka lagringsbehovet. Fortsätta med den här lagringsperioden?",
          "exactCoordinatesConfirm": "Exakta platsögonblicksbilder kan avslöja hushållets rörelsemönster och lagras lokalt tills rensning. Aktivera lagring av exakta koordinater?",
          "viewOnMap": "Visa på testkartan för zonen Hemma",
          "open": "Öppna aktivitetshistorik",
          "modalTitle": "Aktivitetshistorik för telefonavresa",
          "modalDescription": "Granska senaste spåraruppdateringar, uppdateringsbegäranden, respitperioder och resultat av påslag vid avresa utan att läsa in hela loggen på huvudsidan.",
          "settings": "Historikinställningar",
          "advancedFilters": "Filter",
          "calendarView": "Kalendervy",
          "monthPrevious": "Föregående månad",
          "monthNext": "Nästa månad",
          "calendarUnavailable": "Kalendervyn är tillfälligt otillgänglig.",
          "coordinateMarker": "{count} plats",
          "selectedDay": "Vald dag: {day}",
          "noActivityForDay": "Ingen aktivitet för telefonavresa registrerades den här dagen.",
          "lastActivity": "Senaste aktivitet",
          "noRecentActivity": "Ingen senaste aktivitet",
          "viewActivity": "Visa aktivitet",
          "closeDetail": "Stäng detaljer",
          "weekdays": {
            "sun": "Sön",
            "mon": "Mån",
            "tue": "Tis",
            "wed": "Ons",
            "thu": "Tors",
            "fri": "Fre",
            "sat": "Lör"
          }
        },
        "warning": {
          "title": "Telefonens plats kan vara fördröjd",
          "body": "Påslag vid telefonavresa beror på Home Assistants närvarouppdateringar. Telefoner kan fördröja GPS-uppdateringar i bakgrunden på grund av batteri, mobildata, operativsystem eller begränsningar i Companion-appen. Testa den här funktionen med din egen telefon innan du förlitar dig på den.",
          "learnMore": "Öppna guiden för konfiguration och test",
          "dismissForever": "Avfärda för alltid",
          "dismissConfirmBody": "Dölja den här tillförlitlighetsvarningen för Påslag vid telefonavresa? Du kan visa den igen från System > Gränssnittsinställningar."
        },
        "departureSystem": {
          "peerRefresh": "Be andra telefoner om en ny plats när någon lämnar hemmet",
          "peerRefreshHelp": "Påslaget väntar upp till 60 sekunder efter respitperioden på deras svar. Telefoner där platsuppdateringar är avstängda tillfrågas aldrig.",
          "state": {
            "home": "Hemma",
            "away": "Borta",
            "unknown": "Okänd",
            "absent": "Frånvarande"
          },
          "unknownPhone": "en telefon",
          "wifiModes": {
            "wifi_only": "Endast Wi-Fi",
            "wifi_or_location": "Wi-Fi eller plats",
            "wifi_and_location": "Wi-Fi och plats (säkrast)"
          },
          "householdTitle": "Hushållskontroll",
          "reportingZones": "Endast zonuppdateringar",
          "createdOn": "Skapad på {name}",
          "reportingOff": "Platsuppdateringar av",
          "exempt": "Ignorerar hushållskontroll",
          "extraPeople": "Räkna även dessa personer:",
          "reportingInterval": "Uppdateringar var {minutes}:e min",
          "homeNetworks": "{count} Wi-Fi-nätverk hemma",
          "departureGrace": "Avresezon: {meters} m",
          "wifiArming": "Påslag via Wi-Fi hemma",
          "exemptLabel": "Larma på även om andra är hemma",
          "wifiGrace": "Minuter borta från Wi-Fi hemma",
          "unknownAsHome": "Räkna medlemmar med okänd plats som hemma",
          "wifiOnlyAckRequired": "Bekräfta varningen om enbart Wi-Fi innan du sparar.",
          "exemptAckRequired": "Bekräfta varningen om hushållskontroll innan du sparar.",
          "wifiOnlyAck": "Jag förstår risken med att larma på enbart via Wi-Fi",
          "exemptAck": "Jag förstår att den här regeln kan larma på med personer inomhus",
          "unknownAsHomeWarning": "Om detta är på blockerar en telefon som är avstängd eller offline varje avresaregel.",
          "exemptHelp": "Hoppar över hushållskontrollen för den här regeln. Använd den bara för lägena Hemma eller Natt.",
          "householdOffWarning": "Hushållskontrollen är av: varje regel larmar på för sig, även om någon annan fortfarande är hemma.",
          "wifiArmingHelp": "{name} rapporterar när den lämnar ditt Wi-Fi hemma. RUBISE avgör och tillämpar fortfarande varje hushållskontroll.",
          "wifiOnlyWarning": "Wi-Fi kan falla bort av många skäl, till exempel en omstart av routern eller svag signal. Med enbart Wi-Fi är respitperioden det enda skyddet.",
          "householdHelp": "Avresaregler larmar inte på medan någon annan som RUBISE spårar är hemma. Alla som bevakas av en regel räknas, plus de personer du markerar här."
        },
        "pausedAbsent": "Pausad: frånvarande"
      },
      "operationalStates": {
        "active": "Redo",
        "suspended": "Pausad",
        "needs_attention": "Kräver åtgärd",
        "invalid": "Ogiltig"
      },
      "issues": {
        "invalid_name": "Namnet är ogiltigt",
        "invalid_alarm_action": "Larmåtgärden är ogiltig",
        "days_required": "Välj minst en veckodag",
        "action_target_removed": "Ett åtgärdsmål togs bort",
        "invalid_time": "Den schemalagda tiden är ogiltig",
        "approval_schedule_changed": "Schemaändringar återkallade godkännandet",
        "recipe_changed_while_suspended": "Receptet ändrades medan det var pausat",
        "approval_required": "Administratörsgodkännande krävs",
        "approval_revoked": "Administratörsgodkännandet återkallades",
        "action_target_purged": "Ett åtgärdsmål togs bort permanent",
        "invalid_timezone": "Tidszonen är inte en giltig IANA-tidszon",
        "scheduled_disarm_not_allowed": "Schemalagd avlarmning har inte uttryckligen tillåtits",
        "legacy_pin_migration_review_required": "Granskning krävs efter att äldre lagrad PIN-behörighet tagits bort",
        "action_required": "Lägg till minst en åtgärd",
        "invalid_start_time": "Starttiden är ogiltig",
        "action_target_disabled": "Ett åtgärdsmål är inaktiverat",
        "invalid_mode_filter": "Larmlägesbegränsningen är ogiltig",
        "id_required": "Receptets identifierare saknas",
        "invalid_trigger_state": "Ett utlösartillstånd stöds inte",
        "invalid_action": "Åtgärdsdefinitionen är ogiltig",
        "trigger_states_required": "Välj minst ett larmtillstånd eller en regel för sensoravisering",
        "invalid_json_payload": "Åtgärdsdata är inte giltig JSON",
        "json_payload_must_be_object": "Åtgärdsdata måste vara ett JSON-objekt",
        "invalid_event_action": "Åtgärden för egen händelse är ogiltig",
        "invalid_service_action": "Åtgärden för Home Assistant-tjänsten är ogiltig",
        "too_many_actions": "Receptet innehåller för många åtgärder",
        "action_payload_too_large": "Åtgärdsdata överskrider storleksgränsen",
        "no_end_action": "En sluttid kräver en uttrycklig slutåtgärd",
        "missing_event_type": "Namnet på den egna händelsen saknas eller är ogiltigt",
        "manual_action_acknowledgement_required": "En kompatibilitetsåtgärd kräver administratörens bekräftelse",
        "invalid_days": "Ogiltiga dagar",
        "invalid_delay_seconds": "Ogiltig fördröjning",
        "invalid_cooldown_seconds": "Ogiltig väntetid",
        "invalid_date_range": "Ogiltigt datumintervall",
        "invalid_time_window": "Ogiltigt tidsfönster",
        "invalid_random_offset": "Ogiltig slumpmässig förskjutning",
        "invalid_recurrence": "Ogiltig upprepningsinställning",
        "nobody_home_requires_arm": "Kontrollen Ingen hemma gäller bara påslag",
        "invalid_sensor_alert_rule_ids": "En kopplad regel för sensoravisering är ogiltig",
        "too_many_sensor_alert_rules": "Koppla upp till 16 regler för sensoraviseringar"
      },
      "confirmDelete": "Ta bort {{name}}? Dess körningstillstånd tas också bort.",
      "testUnnamedRecipe": "det här receptet",
      "testLiveConfirm": "Detta är ett livetest av {{name}} och utför {{count}} riktiga åtgärder. Det kan styra ansluten utrustning eller ändra larmets tillstånd. Fortsätta?",
      "testLiveConfirm_one": "Detta är ett livetest av {{name}} och utför {{count}} riktig åtgärd. Det kan styra ansluten utrustning eller ändra larmets tillstånd. Fortsätta?",
      "time": {
        "automaticTimezone": "Använder Home Assistants tid automatiskt ({{timezone}}). Ändringar av tidszon och 12/24-timmarsvisning gäller utan att det här schemat redigeras."
      },
      "dateRange": {
        "from": "Från",
        "to": "Till",
        "label": "Begränsa till datum",
        "badge": "{{start}} – {{end}}",
        "help": "Körs bara mellan dessa datum och stänger sedan av sig själv."
      },
      "results": {
        "skipped_by_user": "Överhoppad",
        "cooldown_active": "Väntetid",
        "household_home": "Någon var hemma",
        "householdHomeNamed": "{{name}} var hemma",
        "outside_schedule": "Utanför dess dagar eller tider",
        "mode_filter_inactive": "Larmläget matchade inte",
        "missed_while_offline": "Missades medan Home Assistant var offline",
        "household_unavailable": "Hushållets närvaro var otillgänglig",
        "state_changed_during_delay": "Larmets tillstånd ändrades under fördröjningen",
        "household_unknown": "En hushållsmedlems plats var okänd",
        "action_target_not_registered": "Enheten är inte tillagd under Enheter → Larmåtgärder",
        "action_target_unavailable": "Enheten är otillgänglig",
        "action_capability_changed": "Enheten stöder inte längre den här åtgärden",
        "action_confirmation_required": "Åtgärden måste bekräftas i receptet",
        "action_target_excluded": "Enheten togs bort från Larmåtgärder",
        "action_validation_failed": "Åtgärdsinställningarna passar inte enheten",
        "incomplete_action": "En åtgärd är ofullständig",
        "service_call_timeout": "Home Assistant bekräftade inte åtgärden i tid"
      },
      "repeat": {
        "once": "En gång",
        "date": "Datum",
        "label": "Upprepa",
        "weekly": "Varje vecka",
        "onceOn": "En gång den {{date}}",
        "dateRequired": "Välj datumet att köra på.",
        "onceHelp": "Körs en gång på det här datumet och stänger sedan av sig själv. Du kan slå på den igen efteråt."
      },
      "runOnce": {
        "rearm": "Slå på igen",
        "badge": "Körs en gång",
        "label": "Kör en gång och stäng sedan av",
        "help": "Stänger av sig själv efter nästa lyckade körning. Slå på den igen för att använda den på nytt."
      },
      "skip": {
        "undo": "Ångra överhoppning",
        "skipNext": "Hoppa över nästa körning",
        "skipping": "Hoppar över {{date}}"
      },
      "nobodyHome": {
        "badge": "Ingen hemma",
        "label": "Endast när ingen är hemma",
        "help": "Använder hushållet från Telefonavresa, eller alla Home Assistant-personer om det saknas. Om någon är hemma, eller närvaron inte kan kontrolleras, larmas ingenting på."
      },
      "randomOffset": {
        "badge": "Slumpmässigt ±{{minutes}} min",
        "label": "Slumpmässig förskjutning (minuter)",
        "help": "Flyttar varje start och slut med upp till så här många minuter, olika varje dag, så att huset inte ser automatiserat ut. 0 stänger av det."
      },
      "reactionLimits": {
        "title": "När den ska reagera",
        "delay": "Fördröjning (sekunder)",
        "delayBadge": "Efter {{seconds}} s",
        "cooldown": "Väntetid (minuter)",
        "mode": "Endast när påslaget som",
        "cooldownBadge": "Väntetid {{minutes}} min",
        "window": "Endast mellan dessa tider",
        "windowHelp": "Intervallet kan passera midnatt.",
        "modeHelp": "Kontrollerar i vilket läge larmet slogs på.",
        "delayHelp": "Med en fördröjning körs åtgärderna bara om larmet fortfarande är i samma tillstånd när fördröjningen tar slut.",
        "sensorAlertNote": "För en sensoravisering är läget larmets aktuella läge, och Endast när avlarmat matchar medan larmet är avlarmat. Efter en fördröjning körs åtgärderna om reaktionen fortfarande är på och fortfarande kopplad till regeln."
      },
      "errors": {
        "invalid_recurrence": "Välj en giltig upprepningsinställning.",
        "no_next_run": "Det finns ingen kommande körning att hoppa över.",
        "date_range_in_past": "Det datumintervallet har redan slutat.",
        "invalid_delay_seconds": "Fördröjningen måste vara 0 till 3600 sekunder.",
        "invalid_time_window": "Välj olika start- och sluttider.",
        "once_date_in_past": "Det datumet och den tiden har redan passerat.",
        "invalid_cooldown_seconds": "Väntetiden måste vara 0 till 1440 minuter.",
        "invalid_random_offset": "Den slumpmässiga förskjutningen måste vara 0 till 60 minuter.",
        "invalid_date_range": "Välj ett startdatum som är samma som eller före slutdatumet.",
        "scheduler_unavailable": "Schemaläggaren körs inte ännu. Försök igen om en stund.",
        "nobody_home_requires_arm": "”Endast när ingen är hemma” gäller bara påslag.",
        "smart_arm_rule_revision_conflict": "Den här regeln ändrades på annat håll, till exempel i RUBISE-appen. Läs in igen och försök på nytt.",
        "tag_is_personal": "Det här är någons personliga tagg, så den kan inte köra åtgärder.",
        "tag_already_used": "En annan tagg i listan använder den redan.",
        "tag_not_in_home_assistant": "Home Assistant har inte kvar den här taggen.",
        "alarm_step_not_allowed": "Välj vad larmet gör under Larm, inte som en åtgärd."
      },
      "tags": {
        "help": "Skanna en tagg med en telefon eller en larmpanel för att använda den. En tagg bevisar aldrig vem som skannade den, så avlarmning kontrolleras på samma sätt som med knappen Larma av.",
        "empty": "Inga taggar än. Lägg till en för ytterdörren, nattduksbordet eller garaget.",
        "add": "Ny tagg",
        "neverUsed": "Aldrig använd",
        "lastUsed": "Senast använd: {{details}}",
        "alarmNone": "Låt det vara som det är",
        "alarmSwitch": "Larma när det är av, larma av när det är på",
        "alarmMode": "Larma i det här läget",
        "actionsAfterAlarm": "Valfria åtgärder som körs efter att larmet har godkänt begäran.",
        "homeAssistant": "Starta även automationer i Home Assistant",
        "homeAssistantHelp": "Home Assistant får en tagg med det här namnet till dina automationer.",
        "who": "Vem som får använda den",
        "onPanel": "På en larmpanel",
        "ask": "Fråga vem det är",
        "anyone": "Alla",
        "onPanelHelp": "Att larma och larma av kräver alltid en PIN-kod eller en personlig tagg.",
        "anyoneWarning": "Alla som står vid panelen kan köra de här åtgärderna, och en av dem öppnar något eller kör ett skript.",
        "people": "Bara de här personerna",
        "devices": "Bara på de här enheterna",
        "noneIsAll": "Välj ingen för att tillåta alla.",
        "when": "När den fungerar",
        "onlyBetween": "Bara mellan dessa tider",
        "ends": "Sluta efter ett datum",
        "lastDay": "Sista dagen",
        "pause": "Paus mellan skanningar (sekunder)",
        "link": "Taggen",
        "linkRubise": "RUBISE-klistermärke eller -etikett",
        "linkScanned": "Ett klistermärke eller en kod du redan hade",
        "linkHomeAssistant": "Home Assistant-taggen ”{{name}}”",
        "replace": "Ersätt en borttappad tagg",
        "replaceBody": "Det gamla klistermärket eller den gamla etiketten slutar fungera när du sparar. Skriv eller skriv ut en ny efteråt.",
        "label": "Klistermärke och etikett",
        "nothing": "Lägg till en åtgärd eller välj vad larmet gör.",
        "start": {
          "title": "Börja med",
          "good_night": "God natt",
          "leaving": "Går hemifrån",
          "home": "Jag är hemma",
          "lights": "Lampor",
          "garage": "Garage"
        },
        "nextScan": "Vid nästa skanning",
        "nextScanHelp": "Lägg till åtgärder här så turas taggen om: en skanning kör åtgärderna ovan, nästa kör de här.",
        "whenDisarming": "När den larmar av",
        "whenDisarmingHelp": "Lämna tomt för att köra samma åtgärder som när den larmar på.",
        "notify": "Meddela administratörer när den används",
        "notifyHelp": "De får en avisering i telefonen med taggens namn, vem som använde den och var.",
        "readers": "Även vid de här läsarna",
        "readersHelp": "Om taggen larmar på eller av, öppnar något eller frågar vem det är skannar personen sin egen tagg eller sitt finger vid läsaren direkt efteråt.",
        "labelHelp": "Skriv ut koden och sätt den där du vill använda den. Vill du hellre skriva ett NFC-klistermärke öppnar du taggen i appen under Verktyg > Taggar.",
        "personalNote": "Taggar som visar vem någon är finns i Behörighetshanteraren.",
        "openCredentialManager": "Öppna Behörighetshanteraren"
      }
    },
    "system": {
      "statistics": "Statistik",
      "sensors": "Sensorer",
      "zones": "Zoner",
      "alertRules": "Aviseringsregler",
      "users": "Användare",
      "uiSettings": "Gränssnittsinställningar",
      "panelLanguage": "Panelspråk",
      "panelLanguageHelp": "Gäller panelerna RUBISE Home Alarm och Larmhistorik. Aviseringsenheter behåller sitt eget språk.",
      "ui": {
        "clockFormat": {
          "label": "Klockformat",
          "description": "Styr hur tider visas i panelerna för RUBISE Home Alarm. Schemakörning använder fortfarande Home Assistants lokala tid.",
          "options": {
            "auto": "Auto",
            "24h": "24-timmars",
            "12h": "12-timmars"
          }
        }
      },
      "historyAppearance": {
        "title": "Utseende för Larmhistorik",
        "description": "Välj färgtemat som används av den inbyggda panelen Larmhistorik. Ljust och mörkt läge växlar fortfarande dynamiskt i Larmhistorik.",
        "theme": {
          "label": "Tema för Larmhistorik",
          "description": "Styr endast färger och visuella effekter i den inbyggda panelen Larmhistorik.",
          "options": {
            "blue": "Blå / Standard",
            "noir": "Noir",
            "red": "Röd",
            "gold": "Guld",
            "green": "Grön",
            "pink": "Rosa",
            "barebones": "Minimalistisk"
          },
          "optionDescriptions": {
            "blue": "Standardtemat RUBISE-blå med en blå/indigo mörk palett och en cyan ljus palett.",
            "noir": "Svarta och gråskaliga paletter med minimal färgton.",
            "red": "Vinröd mörk palett och scharlakansröd ljus palett.",
            "gold": "Honungsguld mörk palett och gyllengul ljus palett.",
            "green": "Smaragdgrön skogsmörk palett och limegrön ljus palett.",
            "pink": "Hallonrosa mörk palett och jordgubbsrosa ljus palett.",
            "barebones": "Snabbt läge med fullständiga ljusa/mörka paletter och minskade skuggor, sken, oskärpa, toningar och animationer för långsamma webbläsare eller väggpaneler."
          }
        },
        "themeUiElements": {
          "label": "Temats händelsefärger",
          "description": "Välj om kontroller för händelsekategorier behåller välbekanta färger eller matchar det valda Historik-temat.",
          "options": {
            "semantic": "Behåll händelsefärger",
            "themed": "Matcha valt tema"
          },
          "optionDescriptions": {
            "semantic": "Larmutlösning, utlöst sensor, sensorhändelse och kontroller för larma på/av behåller sina välbekanta kategorifärger.",
            "themed": "Händelsekontroller anpassas efter det valda temat för ett mer enhetligt utseende."
          }
        },
        "note": "Detta ändrar bara panelen Larmhistorik. Det ändrar inte huvudkonfigurationspanelen eller Home Assistants tema."
      },
      "hideDisabledArmModes": "Dölj inaktiverade larmlägen",
      "hideDisabledArmModesHelp": "Visa bara aktiverade lägen i översiktspanelen",
      "sidebarPanels": "Sidofältspaneler",
      "configurationPanel": "Konfigurationspanelen för RUBISE Home Alarm",
      "configurationPanelHelp": "Växla via Inställningar > Enheter och tjänster > RUBISE Home Alarm > Konfigurera",
      "alarmHistoryPanel": "Panelen Larmhistorik",
      "reloadIntegrationHelp": "Läs in integrationen igen för att tillämpa ändringarna",
      "reloadIntegration": "Läs in integrationen igen",
      "reloadPanelVisibility": "Tillämpa ändringar av panelens synlighet (uppdaterar sidan)",
      "integratedRfBridge": "Integrerad RF Bridge",
      "integratedRfBridgeEnabled": "Integrerad RF Bridge aktiverad",
      "integratedRfBridgeEnabledHelp": "Slår på den interna körningen för ihopparning, inmatning och RF-register.",
      "consumeExternalRfBridgeEvents": "Extern RF-händelseinmatning avvecklad",
      "consumeExternalRfBridgeEventsHelp": "RUBISE använder inte längre externt utlösta rf_bridge_*-händelser.",
      "emitCompatRfBridgeEvents": "Skicka externa kompatibilitetshändelser",
      "emitCompatRfBridgeEventsHelp": "Publicera validerad integrerad RF-aktivitet som dokumenterade rf_bridge_*-händelser för automationer och andra integrationer.",
      "createRfBinarySensors": "Skapa RF-entiteter för binära sensorer",
      "createRfBinarySensorsHelp": "Exponera integrerade RF-sensorer som binary_sensor-entiteter i Home Assistant.",
      "pairingWindowSeconds": "Sekunder för ihopparningsfönster",
      "pairingWindowSecondsHelp": "Hur länge inlärningsfönstret är öppet före respitperioden.",
      "pairingSafetyEnabled": "Säkerhetsfönster för ihopparning aktiverat",
      "pairingSafetyEnabledHelp": "Acceptera en kort respitperiod för sena skurar efter att det huvudsakliga ihopparningsfönstret stängts.",
      "pairingSafetySeconds": "Sekunder för säkerhetsfönster vid ihopparning",
      "pairingSafetySecondsHelp": "Längd på respitperioden för sena skurar efter det huvudsakliga inlärningsfönstret.",
      "maxStoredBursts": "Max antal lagrade skurar",
      "maxStoredBurstsHelp": "Begränsa den sparade skurbufferten som används för diagnostik och importkontext.",
      "integratedRuntime": "Integrerad körning",
      "standaloneCompatRuntime": "Avvecklad extern inmatningskörning",
      "pairedRfSensors": "Ihopparade RF-sensorer",
      "storedBursts": "Lagrade skurar",
      "externalPlatforms": {
        "title": "Externa plattformar",
        "alarmEntity": "Larmentitet",
        "pinPolicy": "PIN-policy för externa plattformar",
        "pinPolicyHelp": "Styr hur Home Assistants tjänsteanrop för alarm_control_panel beter sig för HomeKit, Google Home och andra externa plattformar.",
        "codeRequiredForArming": "Kod krävs för påslag",
        "enabledModes": "Aktiverade lägen",
        "configureInHomeAssistant": "Konfigurera HomeKit och Google Home i Home Assistant, inte här.",
        "noPinWarning": "Avlarmning utan PIN är aktiverad för externa plattformar. Använd det bara om din Home Assistant-instans, dina röstassistenter och ditt nätverk är fullt betrodda.",
        "policies": {
          "armWithoutPin": "Larma på utan PIN, larma av med PIN",
          "alwaysRequirePin": "Kräv alltid PIN",
          "noPinRequired": "Tillåt påslag och avlarmning utan PIN"
        }
      },
      "systemInfo": "Systeminformation",
      "haVersion": "Home Assistant-version",
      "alarmState": "Larmtillstånd",
      "integration": "Integration",
      "alwaysOn": "PÅ",
      "officialLanguages": "Officiella språk",
      "funStyles": "Skojstilar",
      "selectedLanguage": "Valt språk: {{language}}",
      "description": "Beskrivning: {{description}}",
      "panelTabs": {
        "title": "Panelflikar",
        "description": "Välj vilka konfigurationsflikar som visas i den övre navigeringen. Att dölja en flik inaktiverar inte funktionen och tar inte bort dess inställningar.",
        "alwaysVisible": "Alltid synlig",
        "showAll": "Visa alla",
        "hideIntegrationManagers": "Dölj integrationshanterare",
        "errorCannotHideAll": "Minst en konfigurerbar flik måste förbli synlig.",
        "errorInvalidTabs": "Ett eller flera flik-ID:n är ogiltiga."
      },
      "smartCardSetup": {
        "title": "Smart RUBISE Home Alarm-kort",
        "description": "Konfigurera det moderna RUBISE-larmkortet på din Home Assistant-kontrollpanel. Home Assistants standardlarmentitet fortsätter att fungera i bakgrunden.",
        "profile": {
          "expert": {
            "title": "Expert",
            "description": "Registrera bara kortet. Bäst om du hellre redigerar kontrollpaneler själv.",
            "action": "Tillämpa expertkonfiguration"
          },
          "recommended": {
            "title": "Rekommenderas",
            "description": "Lägg till RUBISE-kortet i Översikt och dölj Home Assistants standardlarmkort där det stöds.",
            "action": "Tillämpa rekommenderad konfiguration"
          },
          "compatibility": {
            "title": "Kompatibilitet",
            "description": "Lägg till RUBISE-kortet men låt även Home Assistants standardlarmkort vara synligt.",
            "action": "Tillämpa kompatibilitetskonfiguration"
          }
        },
        "resource": {
          "title": "Kortresurs",
          "register": "Registrera resursen för det smarta kortet",
          "installed": "Installerad",
          "missing": "Saknas",
          "needsReload": "Omläsning krävs",
          "manualRequired": "Manuell konfiguration krävs",
          "unknown": "Okänd"
        },
        "dashboard": {
          "title": "Kontrollpanelskort",
          "add": "Lägg till smart RUBISE-kort i Översikt",
          "remove": "Ta bort RUBISE-skapat kort",
          "added": "Tillagt",
          "notAdded": "Inte tillagt",
          "alreadyExists": "Finns redan",
          "manualRequired": "Manuell konfiguration krävs",
          "target": "Målkontrollpanel",
          "unknown": "Okänd"
        },
        "defaultCard": {
          "title": "Home Assistants standardlarmkort",
          "hide": "Dölj Home Assistants standardlarmkort",
          "show": "Visa Home Assistants standardlarmkort",
          "visible": "Synligt",
          "hidden": "Dolt",
          "notSupported": "Stöds inte",
          "manualRequired": "Manuell konfiguration krävs",
          "unknown": "Okänd",
          "description": "Låter larmentiteten, automationerna, tjänsterna och historiken fortsätta fungera, men döljer standardkortet från automatiska Översikt-kontrollpaneler där det stöds."
        },
        "actions": {
          "check": "Kontrollera konfigurationen",
          "copyYaml": "Kopiera manuell kort-YAML",
          "copyResource": "Kopiera resurs-URL",
          "copied": "Kopierad",
          "openHelp": "Öppna konfigurationshjälp"
        },
        "manual": {
          "title": "Manuell konfiguration",
          "description": "Använd dessa uppgifter om Home Assistant inte kan uppdatera kontrollpanelen automatiskt på ett säkert sätt."
        },
        "result": {
          "applied": "Konfigurationen av det smarta kortet tillämpades.",
          "expertApplied": "Expertkonfigurationen av det smarta kortet tillämpades.",
          "recommendedApplied": "Den rekommenderade konfigurationen av det smarta kortet tillämpades.",
          "compatibilityApplied": "Kompatibilitetskonfigurationen av det smarta kortet tillämpades.",
          "resourceRegistered": "Resursen för det smarta kortet registrerades.",
          "cardAdded": "RUBISE-kortet lades till i Översikt.",
          "cardRemoved": "Det RUBISE-skapade kortet togs bort.",
          "defaultHidden": "Home Assistants standardlarmkort dolt.",
          "defaultShown": "Home Assistants standardlarmkort visat.",
          "noDuplicate": "Ett RUBISE Home Alarm-kort finns redan på den här kontrollpanelen.",
          "notManaged": "Det här kortet skapades inte av RUBISE och tas inte bort automatiskt.",
          "manualFallback": "Automatisk konfiguration var inte möjlig. Du kan fortfarande lägga till kortet manuellt.",
          "notSafe": "Den här kontrollpanelen kunde inte ändras på ett säkert sätt, så inga automatiska ändringar gjordes.",
          "reloadRequired": "Registrerad",
          "copied": "Kopierad",
          "copyFailed": "Kopieringen misslyckades.",
          "statusFailed": "Konfigurationsstatusen kunde inte kontrolleras.",
          "actionFailed": "Åtgärden för konfiguration av det smarta kortet misslyckades.",
          "ok": "Klart.",
          "registered": "Resursen för det smarta kortet registrerades.",
          "updated": "Resursen för det smarta kortet uppdaterades.",
          "removed": "Det RUBISE-skapade kortet togs bort.",
          "hidden": "Home Assistants standardlarmkort dolt.",
          "visible": "Home Assistants standardlarmkort visat.",
          "notFound": "Inget RUBISE-skapat kort hittades.",
          "addFailed": "RUBISE-kortet kunde inte läggas till automatiskt.",
          "manualRequired": "Manuell konfiguration krävs.",
          "targetViewMissing": "Målkontrollpanelens vy hittades inte.",
          "entityNotFound": "Larmentiteten hittades inte i entitetsregistret.",
          "notManagedOrEdited": "Det RUBISE-skapade kortet har redigerats eller kunde inte verifieras, så det togs inte bort automatiskt.",
          "defaultNotHiddenCardMissing": "Standardkortet dolde inte eftersom RUBISE-kortet inte kunde verifieras först.",
          "invalidProfile": "Okänd profil för konfiguration av smart kort."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Larmkort",
          "description": "Anpassa RUBISE-larmkortet och kontrollpanelens konfiguration från den dedikerade fliken Larmkort.",
          "open": "Öppna larmkort"
        }
      },
      "guidedSetup": {
        "title": "Guidad konfiguration",
        "heading": "Kör guidad larmkonfiguration",
        "description": "Granska checklistan för grundläggande larmkonfiguration när som helst: användare, zoner, sensorer, larmlägen, aviseringar, åtgärdsmål, historik och det smarta larmkortet.",
        "run": "Kör guidad konfiguration",
        "lastCompleted": "Senast slutförd: {{time}}",
        "never": "aldrig"
      },
      "warnings": {
        "title": "Varningar",
        "phoneDepartureReliability": "Tillförlitlighetsvarning för Påslag vid telefonavresa",
        "phoneDepartureReliabilityHelp": "Visa den gula konfigurationsvarningen igen om den avfärdades från sidan Påslag vid telefonavresa.",
        "showPhoneDepartureReliabilityAgain": "Visa varningen igen"
      },
      "storageHealth": {
        "needsAttention": "Kräver åtgärd",
        "schema": "Schema",
        "issues": "Problem",
        "validate": "Validera nu",
        "notCommitted": "Inte genomförd",
        "classification": "Klassificering",
        "lastMigration": "Senaste äldre brygga",
        "committed": "Genomförd och verifierad",
        "openRecovery": "Öppna säkerhetskopiering och återställning",
        "downloadDiagnostics": "Ladda ned säker diagnostik",
        "loadFailed": "Lagringshälsan är tillfälligt otillgänglig.",
        "description": "Skrivskyddad validering av RUBISE:s aktiva lagring. Valideringen skriver aldrig om, återställer eller migrerar data.",
        "title": "Lagringshälsa",
        "status": "Status",
        "valid": "Giltig",
        "recommended": "Rekommenderas",
        "categories": {
          "access": "Lagringsåtkomst",
          "integrity": "Lagringsintegritet",
          "general": "Lagringsvalidering",
          "schema": "Schema eller migrering",
          "orphaned": "Föräldralösa eller äldre data"
        },
        "unknownIssue": "RUBISE hittade ett lagringstillstånd som behöver granskas.",
        "guidance": {
          "access": "Kontrollera Home Assistants lagringsbehörigheter och ledigt diskutrymme och validera sedan igen.",
          "orphaned": "Granska posten före avveckling. Ta inte bort aktiv lagring enbart utifrån dess namn.",
          "schema": "Skapa en säkerhetskopia och granska sedan migreringsdiagnostiken innan du ändrar eller avvecklar lagring.",
          "integrity": "Ladda ned säker diagnostik och återställ en känt god säkerhetskopia om valideringen fortsätter att misslyckas.",
          "general": "Ladda ned säker diagnostik och granska valideringsdetaljerna innan du ändrar lagring."
        },
        "retained": "Behållen",
        "notPresent": "Finns inte",
        "layout": "Lagringslayout",
        "migrationRecovery": "Återställning före migrering",
        "removeMigrationRecovery": "Ta bort migreringsåterställning",
        "removeRecoveryFailed": "Migreringsåterställningskopian kunde inte tas bort.",
        "removeRecoveryPrompt": "Skriv REMOVE MIGRATION RECOVERY för att permanent ta bort den behållna återställningskopian från före migreringen.",
        "recoverAlarmState": "Återställ larmtillstånd",
        "recoverAlarmStateHelp": "Larmet är i en påslagsövergång. Detta återupptar dess timer eller slutför en utgången övergång; det larmar aldrig på före tidsgränsen.",
        "transitionRecoveryFailed": "Larmtillståndet kunde inte återställas."
      },
      "navigation": {
        "label": "Systemavsnitt",
        "activitySaving": "Aktivitet och sparande",
        "interface": "Gränssnitt",
        "securityRecovery": "Säkerhet och återställning",
        "systemDiagnostics": "System och diagnostik"
      },
      "help": {
        "title": "Guide till systeminställningar",
        "description": "Gränssnittskontroller ändrar bara presentationen. Kontroller för sparande och plattform påverkar beteendet i bakgrunden. Säkerhet och återställning innehåller skyddad administration, säkerhetskopior, lagringsvalidering och granskningsposter. Diagnostik innehåller konfigurations- och körningsinformation. Inställningarna för RF Bridge finns nu på fliken RF Bridge."
      },
      "subtitle": "Organisera gränssnittsinställningar, aktivitet och sparande, säkerhet och återställning samt diagnostikverktyg.",
      "sync": {
        "status": "Status",
        "copyDiagnostics": "Kopiera säker diagnostik",
        "copied": "Kopierad",
        "connection": "Anslutning",
        "states": {
          "synchronized": "Synkroniserad",
          "reconciling": "Synkroniserar",
          "conflict": "Granskning krävs",
          "stale": "Revisionskontroll behövs",
          "error": "Synkroniseringsfel",
          "offline": "Offline"
        },
        "notAvailable": "Inte tillgänglig",
        "reconcileNow": "Synkronisera nu",
        "keepLocal": "Behåll lokala ändringar",
        "lastChecked": "Senaste revisionskontroll",
        "lastReconciled": "Senaste avstämning",
        "title": "Panelsynkronisering",
        "revision": "Konfigurationsrevision",
        "conflictTitle": "Externa ändringar upptäcktes",
        "discardLocal": "Kassera lokala ändringar och synkronisera",
        "copyFailed": "Det gick inte att kopiera synkroniseringsdiagnostiken.",
        "conflictDescription": "Den här panelen har osparade ändringar. Behåll lokala ändringar flyttar dem över på den nyare serverkonfigurationen; kassera tar bort dem.",
        "description": "Håller konfigurationen och det levande larmtillståndet aktuella utan att läsa in panelen igen eller kassera lokala ändringar.",
        "online": "Online",
        "offline": "Offline"
      },
      "appAccess": {
        "label": "Åtkomst från RUBISE-appen",
        "help": "Endast RUBISE-administratörsprofiler på aktiva personliga telefoner kan öppna Konfiguration och Larmhistorik.",
        "allowUsers": "Låt Användarprofiler öppna Konfiguration",
        "usersHelp": "Administratörer kan öppna båda panelerna. Användare på aktiva personliga telefoner kan öppna Konfiguration. Gäster får aldrig åtkomst.",
        "configLockRecommendation": "Detta ger full konfigurationsåtkomst. Konfigurationslås rekommenderas för att skydda ändringar. Gäster får aldrig åtkomst.",
        "allowUsersHistory": "Låt Användarprofiler öppna Larmhistorik",
        "historyUsersHelp": "Kräver att Larmhistorik är aktiverad. Konfigurationsåtkomst är separat. Gäster har inte åtkomst.",
        "options": {
          "all": "Direktåtkomst",
          "elevation": "Bekräftelse krävs",
          "disabled": "Inte tillåtet"
        },
        "optionDescriptions": {
          "all": "Tillåtna profiler kan öppna direkt.",
          "elevation": "Bekräfta med upplåsning av telefonen eller administratörs-PIN.",
          "disabled": "Inte tillåtet"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Före återställning",
          "manual": "Manuell ögonblicksbild",
          "recovery": "Återställningsögonblicksbild",
          "pre_import": "Före import",
          "scheduled": "Schemalagd ögonblicksbild"
        }
      },
      "pushServices": {
        "title": "Pushtjänster",
        "description": "Hur molnaviseringar når telefoner när RUBISE inte är anslutet till Home Assistant. Varje telefon väljer under Inställningar > Avancerat > Leveransberedskap > Pushtjänst. Aviseringar är end-to-end-krypterade oavsett vilken tjänst som bär dem.",
        "saved": "Sparat. Telefoner kan nu välja det här hemmets Firebase-projekt.",
        "removed": "Borttaget. Telefoner som använder det faller tillbaka till Endast lokalt tills de väljer en annan tjänst.",
        "updated": "Uppdaterat.",
        "service": {
          "rubiseCloud": "RUBISE-molnet",
          "homeFirebase": "Det här hemmets Firebase-projekt",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Endast lokalt"
        },
        "homeFirebase": {
          "title": "Det här hemmets Firebase-projekt",
          "description": "Home Assistant skickar aviseringar via ditt eget Firebase-projekt, utan någon RUBISE-gateway däremellan. Google bär dem fortfarande.",
          "project": "Projekt",
          "sender": "Skickar som",
          "remove": "Ta bort",
          "keyWarning": "Tjänstkontonyckeln kan skicka aviseringar som ditt projekt. Home Assistant håller den privat och visar den aldrig igen eller tar med den i säkerhetskopior.",
          "keyFile": "Tjänstkontonyckel (JSON)",
          "clientFile": "google-services.json",
          "save": "Använd det här projektet"
        },
        "unifiedpush": {
          "title": "Tillåt UnifiedPush",
          "description": "Telefoner kan använda en UnifiedPush-distributör som ntfy, så att ingen Google-tjänst bär aviseringar. Dess adress måste använda https."
        },
        "phones": {
          "title": "Telefoner",
          "unavailable": "inte tillgängligt i det här hemmet"
        },
        "errors": {
          "projectMismatch": "De två filerna tillhör olika Firebase-projekt.",
          "keyInvalid": "Det är inte en nyckelfil för ett Firebase-tjänstkonto.",
          "clientInvalid": "Den google-services.json har ingen Android-app för eu.rubise.homealarm.",
          "keyRefused": "Google avvisade den här nyckeln. Kontrollera att den fortfarande är aktiv och får skicka med Firebase Cloud Messaging.",
          "googleUnreachable": "Google kunde inte kontrollera den här nyckeln, så inget ändrades. Kontrollera Home Assistants internetanslutning och försök igen.",
          "failed": "Pushtjänsterna kunde inte ändras. Försök igen.",
          "filesRequired": "Välj båda filerna.",
          "fileTooLarge": "Dessa filer är aldrig större än 64 KB.",
          "notJson": "En av filerna är inte giltig JSON."
        }
      },
      "safetyDisclaimer": "Säkerhetsmeddelande",
      "disclaimerAccepted": "Godkänt den {{date}} (version {{version}})",
      "disclaimerNotAccepted": "Inte godkänt ännu — granska det under Inställningar › Reparationer"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "Integrerade RF-sensorer, ihopparning och diagnostik",
      "disabledNotice": "Den integrerade RF Bridge är inaktiverad. Du kan fortfarande granska registerdata och diagnostik här, men ihopparning och live-inmatning förblir blockerade tills du aktiverar den i inställningarna för RF Bridge.",
      "refreshed": "RF Bridge-data uppdaterades.",
      "views": {
        "overview": "Översikt",
        "pairing": "Ihopparning",
        "sensors": "Sensorer",
        "importExport": "Import / Export",
        "diagnostics": "Diagnostik",
        "help": "Hjälp",
        "settings": "Inställningar"
      },
      "navSections": "Avsnitt i RF Bridge",
      "startPairing": "Starta ihopparning",
      "refreshSensors": "Uppdatera sensorer",
      "exportSensors": "Exportera sensorer",
      "downloadDiagnostics": "Ladda ned diagnostik",
      "openLiveView": "Öppna live-vy",
      "notices": {
        "liveOpened": "Live-sensoraktivitet öppnad.",
        "liveEnabled": "Live-sensoraktivitet aktiverad.",
        "livePaused": "Live-sensoraktivitet pausad.",
        "liveClosed": "Live-sensoraktivitet stängd.",
        "liveRefreshed": "Live-sensoraktivitet uppdaterad.",
        "pairingStarted": "Ihopparningsfönster startat{{suffix}}.",
        "manualCreated": "Manuell sensor skapad som {{sensorId}}.",
        "metadataUpdated": "Sensormetadata uppdaterad.",
        "resetDone": "{{name}} återställdes i läget {{mode}}.",
        "codesUpdated": "Koderna uppdaterade.",
        "codesUpdatedResetRecommended": "Koderna uppdaterade. En återställning av inlärningen rekommenderas vid större signaturändringar.",
        "importFileLoaded": "Importfilen {{name}} lästes in. Validera den innan du tillämpar den.",
        "invalidJson": "Den valda filen är inte giltig JSON.",
        "chooseImportFile": "Välj först en importfil.",
        "importPreviewUpdated": "Importförhandsgranskningen uppdaterad.",
        "importComplete": "Importen klar. Tillagda: {{added}}, ersatta: {{replaced}}, hoppade över: {{skipped}}.",
        "noExistingSignatureMatch": "Ingen befintlig signatur matchar",
        "exactSignatureMatch": "Exakt signatur finns redan{{suffix}}",
        "overlappingSignatureMatch": "Överlappande signatur finns{{suffix}}",
        "onSensor": " på {{name}}",
        "anomalyUpdated": "Avvikelsen uppdaterad.",
        "anomaliesDismissed": "Avvikelserna avfärdade.",
        "guidedPairingSaved": "Guidad ihopparning sparade {{sensorId}}."
      },
      "confirm": {
        "deletedNotice": "{{name}} togs bort från RF Bridge. Du kan återställa det senare.",
        "resetLearningTitle": "Återställ inlärning",
        "resetLearningAndOverrideTitle": "Återställ inlärning och rensa åsidosättning",
        "resetLearningMessage": "Detta behåller ägandet och användartypen, men rensar inlärt körningstillstånd.",
        "resetLearningAndOverrideMessage": "Detta behåller ägandet men rensar inlärt körningstillstånd och åsidosättningen av användartyp.",
        "deleteSensorTitle": "Ta bort sensor",
        "deleteSensorMessage": "Ta bort {{name}}? Detta tar bort den ihopparade sensorn och dess inlärda modell.",
        "editCodesTitle": "Redigera ihopparade koder",
        "editCodesMessage": "Att ändra ihopparade koder kan störa igenkänningen, ogiltigförklara inlärt beteende och kan kräva en återställning av inlärningen.",
        "editCodesAcknowledge": "Jag förstår att detta kan störa igenkänningen",
        "fullReplaceTitle": "Import med full ersättning",
        "fullReplaceMessage": "Detta ersätter den aktuella uppsättningen sensorer med de importerade sensorerna.",
        "replaceAll": "Ersätt alla",
        "replaceAllTyped": "REPLACE ALL",
        "currentSensors": "Aktuella sensorer: {{count}}",
        "currentSensors_one": "Aktuella sensorer: {{count}}",
        "incomingSensors": "Inkommande sensorer: {{count}}",
        "incomingSensors_one": "Inkommande sensorer: {{count}}",
        "replaceConflictsTitle": "Ersätt motstridiga sensorer",
        "replaceConflictsMessage": "Detta kan skriva över befintliga sensorer vars signaturer överlappar med importen.",
        "applyImport": "Tillämpa import",
        "sensorId": "Sensor-ID: {{id}}",
        "type": "Typ: {{type}}",
        "signature": "Signatur: {{signature}}",
        "currentSignature": "Aktuell signatur: {{signature}}",
        "typeToContinue": "Skriv {{value}} för att fortsätta",
        "lifecycleDone": "Livscykelåtgärden för RF-sensorn slutfördes: {{action}}.",
        "lifecycleForget": "Glöm undertryckning",
        "lifecycleIrreversibleMessage": "Den här åtgärden kan inte återställa den tidigare RF-konfigurationen automatiskt.",
        "lifecyclePreviewFailed": "Förhandsgranskningen av RF Bridge-livscykeln misslyckades",
        "lifecyclePurge": "Ta bort konfigurationen permanent",
        "lifecycleRestore": "Återställ inaktiverad",
        "lifecycleRestoreMessage": "Härledda RUBISE-poster skapas om utan utlösarbehörighet.",
        "lifecycleTitle": "{{action}}: {{name}}"
      },
      "overview": {
        "systemSummary": "Systemsammanfattning",
        "systemSummaryDescription": "Aktuellt RF Bridge-inventarium och igenkänningstäckning.",
        "pairedSensors": "Ihopparade sensorer",
        "manualOverrides": "Manuella åsidosättningar",
        "sensorsWithWarnings": "Sensorer med varningar",
        "pairingStatus": "Ihopparningsstatus",
        "pairingStatusDescription": "Aktuellt ihopparningstillstånd och senaste resultat.",
        "pairingIdle": "Ihopparning vilar",
        "recentActivitySnapshot": "Ögonblicksbild av senaste aktivitet",
        "recentActivityDescription": "Senast sedda sensorer från den senaste uppdateringen.",
        "noRecentActivity": "Ingen ögonblicksbild av senaste aktivitet",
        "liveViewHint": "Använd Sensorer > Live-vy för att övervaka sensoraktivitet i realtid.",
        "sensorHealth": "Sensorhälsa / varningar",
        "sensorHealthDescription": "Öppna varningsgrupper och sensorer som behöver granskas.",
        "diagnosticsHint": "Avancerade detaljer om avvikelser och inlärning finns i Diagnostik.",
        "quickActions": {
          "title": "Snabbåtgärder",
          "description": "Vanliga underhållsåtgärder för RF Bridge.",
          "pair": {
            "title": "Para ihop en sensor",
            "description": "Öppna ihopparningsfönstret och lär in en ny RF-sensor."
          },
          "sensors": {
            "title": "Granska sensorer",
            "description": "Sök, inspektera och hantera ihopparade RF-sensorer."
          },
          "importExport": {
            "title": "Säkerhetskopiera eller återställ",
            "description": "Exportera ihopparade RF-sensorer eller validera en importfil."
          },
          "diagnostics": {
            "title": "Diagnostik",
            "description": "Granska varningar och ladda ned diagnostik för RF Bridge."
          }
        },
        "quickActionsDescription": "Vanliga underhållsåtgärder för RF Bridge.",
        "remaining": "{{seconds}} s kvar",
        "status": {
          "title": "Status för RF Bridge",
          "description": "Aktuellt RF Bridge-inventarium och igenkänningstäckning."
        },
        "runtime": "Körning",
        "recentActivityCount": "Senaste aktivitet",
        "warnings": {
          "title": "Varningar"
        },
        "recentActivity": {
          "title": "Ögonblicksbild av senaste aktivitet",
          "description": "Senast sedda sensorer från den senaste uppdateringen.",
          "emptyTitle": "Ingen ögonblicksbild av senaste aktivitet",
          "emptyDescription": "Använd Sensorer > Live-vy för att övervaka sensoraktivitet i realtid."
        },
        "noWarnings": "Inga sensorvarningar för RF Bridge.",
        "warningGroups": {
          "mappingPending": "Öppen/stängd är inte känt ännu",
          "modeBlocked": "Blockerat av läge",
          "suppressed": "Undertryckt",
          "needsReview": "Behöver granskas",
          "noTriggerAnchor": "Inget utlösarankare",
          "anomaly": "Avvikelse",
          "override": "Åsidosättning",
          "sliceEmpty": "Tom del",
          "codeEvidence": "Kodunderlag"
        }
      },
      "live": {
        "title": "Live-sensoraktivitet",
        "description": "Sensoranrop i realtid medan den här lådan är öppen.",
        "emptyTitle": "Ingen live-sensoraktivitet än",
        "emptyDescription": "Utlös en sensor medan den här lådan är öppen så visas aktiviteten här."
      },
      "importExport": {
        "exportTitle": "Export",
        "exportDescription": "Ladda ned de aktuella ihopparade sensorerna eller en ögonblicksbild av diagnostiken.",
        "exportSensors": "Exportera sensorer",
        "downloadDiagnostics": "Ladda ned diagnostik",
        "importTitle": "Import",
        "importDescription": "Välj en JSON-fil med sensorer och validera den innan du tillämpar den.",
        "chooseJson": "Välj JSON med sensorer",
        "validateImport": "Validera import",
        "previewTitle": "Förhandsgranska / tillämpa",
        "previewDescription": "Granska inkommande ändringar och välj hur de ska tillämpas.",
        "safe": "Säkra",
        "duplicates": "Dubbletter",
        "conflicts": "Konflikter",
        "addSafe": "Lägg till säkra",
        "replaceConflicts": "Ersätt konflikter",
        "fullReplace": "Full ersättning",
        "fullReplaceWarning": "Full ersättning tar bort och ersätter befintliga sensorer.",
        "applyImport": "Tillämpa import",
        "noPreviewTitle": "Ingen importförhandsgranskning än",
        "noPreviewDescription": "Välj en fil och validera den för att förhandsgranska ändringarna.",
        "table": {
          "nameId": "Namn / ID",
          "type": "Typ",
          "action": "Åtgärd",
          "reason": "Orsak"
        },
        "backup": {
          "title": "Säkerhetskopia",
          "description": "Exportera ihopparade RF-sensorer eller ladda ned en ögonblicksbild av diagnostiken."
        },
        "restore": {
          "title": "Återställ",
          "description": "Välj en JSON-fil med sensorer och validera den innan du tillämpar ändringar."
        },
        "noPreview": "Ingen importförhandsgranskning än."
      },
      "diagnostics": {
        "emptyTitle": "Ingen diagnostik inläst",
        "emptyDescription": "Använd uppdatera eller ladda ned för att läsa in den senaste ögonblicksbilden av diagnostiken.",
        "snapshotSummary": "Sammanfattning av ögonblicksbild",
        "snapshotDescription": "Home Assistant-miljö och totaler för RF Bridge-ögonblicksbilden.",
        "generated": "Genererad",
        "haVersion": "HA-version",
        "python": "Python",
        "timeZone": "Tidszon",
        "totalSensors": "Totalt antal sensorer",
        "uniqueCodes": "Unika RF-koder",
        "dominantCodes": {
          "title": "Dominerande RF-koder"
        },
        "sensorSummary": "Sammanfattning av sensordiagnostik",
        "sensorSummaryDescription": "Ihopparade sensorer med aktuella varningsgrupper.",
        "anomalies": "Avvikelser",
        "codeEvidence": "Kodunderlag",
        "sliceEmpty": "Tom del",
        "downloadTitle": "Ladda ned / rå diagnostik",
        "downloadDescription": "Ladda ned ögonblicksbilden eller granska den råa diagnostikpayloaden.",
        "downloadJson": "Ladda ned diagnostik-JSON",
        "rawJson": "Rå diagnostik-JSON",
        "snapshot": {
          "title": "Sammanfattning av ögonblicksbild"
        },
        "warnings": {
          "title": "Sensorvarningar"
        },
        "dominantCodesDescription": "De mest frekvent observerade RF-koderna i den aktuella diagnostikögonblicksbilden.",
        "noDominantCodes": "Inga dominerande RF-koder i den här ögonblicksbilden.",
        "showingTopCodes": "Visar de vanligaste RF-koderna.",
        "anomalyReview": {
          "title": "Granskning av avvikelser",
          "description": "Granska RF-koder som verkar höra till ihopparade sensorer men inte är betrodda utlösarkoder.",
          "empty": "Inga olösta RF-avvikelser.",
          "unresolved": "Olöst",
          "associated": "Associerad",
          "dismissed": "Avfärdad",
          "doesNotTrigger": "Utlöser inte larm",
          "associateNonTriggering": "Associera som icke-utlösande",
          "dismiss": "Avfärda",
          "restore": "Återställ",
          "unassociate": "Ta bort association",
          "markAsBattery": "Markera som batteri",
          "markAsTamper": "Markera som sabotage",
          "autoEvidenceNote": "Automatiskt underlag markerar bara möjliga följe- eller statuskoder. En sabotage- eller statustyp måste bekräftas manuellt eller med uttryckligt enhetsunderlag. RF Bridge kan inte upptäcka lågt batteri.",
          "seenInLastActivations": "Sedd i {{count}} av de senaste {{total}} godkända aktiveringarna",
          "seenInLastActivations_one": "Sedd i {{count}} av de senaste {{total}} godkända aktiveringarna"
        }
      },
      "detail": {
        "selectTitle": "Välj en sensor",
        "selectDescription": "Välj en sensor i listan för att granska den här.",
        "summary": "Sammanfattning",
        "summaryDescription": "Hantera sensorns identitet och metadata för åsidosättning.",
        "name": "Namn",
        "nameHelp": "Visningsnamn som visas i panelen",
        "userTypeOverride": "Åsidosättning av användartyp",
        "userTypeOverrideHelp": "Valfri manuell åsidosättning. Lämna oinställd för att behålla det härledda beteendet.",
        "useInferredType": "Använd härledd typ",
        "sensorId": "Sensor-ID",
        "effectiveType": "Gällande typ",
        "userType": "Användartyp",
        "inherited": "Ärvd",
        "inferredType": "Härledd typ",
        "managedZone": "Hanterad zon",
        "managedOrigin": "Hanterat ursprung",
        "confidence": "Säkerhet",
        "created": "Skapad",
        "saveChanges": "Spara ändringar",
        "resetChanges": "Återställ ändringar",
        "alarmRouting": "Larmdirigering",
        "alarmRoutingDescription": "Hur den här sensorn för närvarande utvärderas av larmkedjan.",
        "alarmState": "Larmtillstånd",
        "currentArmMode": "Aktuellt påslagsläge",
        "triggerPathNow": "Utlösarväg just nu",
        "blockReason": "Blockeringsorsak",
        "noTriggerContext": "Inget aktivt utlösarsammanhang",
        "blocked": "Blockerad",
        "notBlocked": "Inte blockerad",
        "recognition": "Igenkänning",
        "recognitionDescription": "Aktuell utlösarbehörighet och igenkänningshälsa.",
        "recognitionMode": "Igenkänningsläge",
        "triggerGate": "Utlösarspärr",
        "totalAttempts": "Totalt antal försök",
        "recognizedBursts": "Igenkända skurar",
        "suppressionRatio": "Undertryckningsandel",
        "lastSuppressedReason": "Senaste undertryckningsorsak",
        "triggerCapableCodes": "Utlösarkapabla koder",
        "triggerCapableHelp": "Koder som får utlösa den här sensorn",
        "associatedOnlyCodes": "Endast associerade koder",
        "associatedOnlyHelp": "Ägda koder som inte är första utlösarankare",
        "stateLearning": "Tillståndsinlärning",
        "stateLearningDescription": "Dörrtillståndsgrupper, semantik och övergångsunderlag.",
        "stateKind": "Tillståndstyp",
        "learningStatus": "Inlärningsstatus",
        "semanticMapping": "Semantisk mappning",
        "mappingReady": "Mappning klar",
        "mappingSource": "Mappningskälla",
        "transitions": "Övergångar",
        "longIdleResolutions": "Lösningar vid lång vila",
        "bucketA": "Signal A",
        "bucketAHelp": "Aktuellt tillstånd grupp A",
        "bucketB": "Signal B",
        "bucketBHelp": "Aktuellt tillstånd grupp B",
        "seedBucketA": "Startvärden grupp A",
        "seedBucketAHelp": "Första startvärden för A-sidan vid ihopparning",
        "seedBucketB": "Startvärden grupp B",
        "seedBucketBHelp": "Första startvärden för B-sidan vid ihopparning",
        "noStateTitle": "Ingen beständig tillståndsmodell",
        "noStateDescription": "Den här sensorn exponerar för närvarande ingen beständig tillståndsmodell.",
        "diagnosticsSummary": "Diagnostiksammanfattning",
        "diagnosticsSummaryDescription": "En enkel sammanfattning av djupare körningssignaler. Fullständiga uppdelningar finns i Diagnostik.",
        "anomaliesDetected": "Upptäckta avvikelser",
        "recognitionSuppressions": "Igenkänningsundertryckningar",
        "sliceEmptyCount": "Antal tomma delar",
        "advancedDiagnostics": "Avancerad diagnostik",
        "availableInDiagnostics": "Finns i Diagnostik",
        "viewDiagnostics": "Visa diagnostik",
        "codes": "Koder",
        "codesDescription": "Skrivskyddade grupper av ägande- och utlösarkoder.",
        "primarySignatureCodes": "Primära / signaturkoder",
        "primarySignatureHelp": "Primära ägandeankare",
        "baseline": "Baslinje",
        "baselineHelp": "Ägda baslinjekoder",
        "triggerCapable": "Utlösarkapabel",
        "triggerCapableInitialHelp": "Första utlösarankare",
        "secondaryAssociated": "Sekundära / associerade",
        "secondaryAssociatedHelp": "Ägda koder som inte utlöser",
        "editPairedCodes": "Redigera ihopparade koder",
        "actionsDescription": "Säkra, känsliga och farliga underhållsåtgärder.",
        "safe": "Säkra",
        "sensitive": "Känsliga",
        "dangerous": "Farliga",
        "saveNameType": "Spara namn/typ",
        "resetLearning": "Återställ inlärning",
        "resetLearningAndOverride": "Återställ inlärning och rensa åsidosättning",
        "deleteSensor": "Ta bort sensor",
        "openClosedOverride": "Åsidosättning av öppen / stängd",
        "needsBothSides": "Kräver både A- och B-sidan av dörren först",
        "mappingConfidence": "Säkerhet {{confidence}} - {{reason}}",
        "unmapped": "ej mappad",
        "swap": "Byt",
        "automatic": "Automatisk",
        "lastSeen": "Senast sedd",
        "primaryCodes": "Primära koder",
        "secondaryCodes": "Sekundära koder",
        "acceptedValues": "Godtagna värden"
      },
      "codeList": {
        "none": "Inga",
        "codes": "Koder",
        "copied": "{{title}} kopierad"
      },
      "signature": {
        "title": "Redigera ihopparade koder",
        "warning": "Signaturändringar kan störa igenkänningen, ogiltigförklara inlärt beteende och kan efteråt kräva en återställning av inlärningen.",
        "currentSignature": "Aktuell signatur",
        "currentBaseline": "Aktuell baslinje",
        "currentTriggerCodes": "Aktuella utlösarkapabla koder",
        "proposedSignature": "Föreslagen signatur",
        "added": "Tillagda",
        "removed": "Borttagna",
        "validation": "Validering",
        "valid": "Signaturen ser giltig ut",
        "invalid": "Signaturen får inte vara tom",
        "likelyConflicts": "Sannolika konflikter",
        "exact": "exakt",
        "overlap": "överlappning",
        "acknowledge": "Jag förstår att detta kan störa igenkänningen",
        "typeUpdate": "Skriv UPDATE för att fortsätta",
        "saveCodes": "Spara koder",
        "discardConfirm": "Kassera osparade signaturändringar?"
      },
      "time": {
        "never": "Aldrig",
        "none": "Inga",
        "noRecentActivity": "Ingen senaste aktivitet",
        "justNow": "Just nu",
        "secondsAgo": "{{count}} s sedan",
        "secondsAgo_one": "{{count}} s sedan",
        "minutesAgo": "{{count}} min sedan",
        "minutesAgo_one": "{{count}} min sedan",
        "hoursAgo": "{{count}} tim sedan",
        "hoursAgo_one": "{{count}} tim sedan"
      },
      "warnings": {
        "mappingPending": {
          "label": "Öppen/stängd är inte känt ännu",
          "description": "Den här sensorn behöver fortfarande granskas innan RUBISE helt kan klassificera dess RF-aktivitet.",
          "effect": "Sensorn kanske känns igen, men visst beteende är kanske inte betrott än.",
          "recommendedAction": "Öppna Sensorer och granska sensormappningen."
        },
        "modeBlocked": {
          "label": "Blockerat av läge",
          "description": "Den här sensorn har aktivitet som blockeras för ett eller flera larmlägen.",
          "effect": "Aktivitet kan ignoreras i lägen där sensorn inte får utlösa.",
          "recommendedAction": "Granska sensorns lägesinställningar och zontilldelningar."
        },
        "suppressed": {
          "label": "Undertryckt",
          "description": "Den här sensorn har aktivitet som för närvarande undertrycks av säkerhetsreglerna i RF Bridge.",
          "effect": "Undertryckt aktivitet främjas inte som betrodd utlösare.",
          "recommendedAction": "Öppna Diagnostik och granska den senaste RF-aktiviteten innan du ändrar beteende."
        },
        "needsReview": {
          "label": "Behöver granskas",
          "description": "Den här sensorn har inlärt beteende eller metadata som bör kontrolleras.",
          "effect": "RUBISE kan fortsätta fungera, men sensorn kanske inte är optimalt klassificerad.",
          "recommendedAction": "Öppna Sensorer och bekräfta sensorns typ, rum och utlösarbeteende."
        },
        "noTriggerAnchor": {
          "label": "Inget utlösarankare",
          "description": "RUBISE har inte identifierat någon betrodd utlösarkapabel RF-kod för den här sensorn.",
          "effect": "Sensorn kanske inte kan utlösa larmet förrän en tillförlitlig kod har lärts in.",
          "recommendedAction": "Utlös sensorn som vanligt eller para ihop den igen så att RUBISE kan lära sig rätt kod."
        },
        "common": {
          "whatItMeans": "Vad det betyder:",
          "effect": "Effekt:",
          "recommendedAction": "Vad du bör göra:"
        },
        "anomaly": {
          "label": "Avvikelse",
          "description": "Den här sensorn sänder RF-koder som inte stämmer med dess normala inlärda beteende.",
          "effect": "Vissa koder kan representera sabotage, återställning, status eller enhetsspecifika signaler.",
          "recommendedAction": "Granska Diagnostik och avgör om de extra koderna ska förbli endast associerade eller främjas efter upprepat underlag."
        },
        "override": {
          "label": "Åsidosättning",
          "description": "Den här sensorn har manuella inställningar som åsidosätter inlärt beteende i RF Bridge.",
          "effect": "Manuella val går före automatisk inlärning.",
          "recommendedAction": "Granska sensorn om åsidosättningen inte längre behövs."
        },
        "sliceEmpty": {
          "label": "Tom del",
          "description": "RUBISE kunde inte härleda en användbar aktiveringsdel från den senaste RF-aktiviteten.",
          "effect": "Inlärning och diagnostik kan ha mindre underlag för den här sensorn.",
          "recommendedAction": "Utlös sensorn igen och granska Diagnostik om varningen kvarstår."
        },
        "codeEvidence": {
          "label": "Kodunderlag",
          "description": "Den här sensorn har RF-kodunderlag som ännu inte är starkt nog för automatisk befordran.",
          "effect": "RUBISE behandlar koden försiktigt tills upprepad aktivitet bekräftar dess roll.",
          "recommendedAction": "Använd sensorn som vanligt och bedöm om koden ska förbli endast associerad."
        }
      },
      "status": {
        "idle": "Vilande",
        "success": "Lyckades",
        "failed": "Misslyckades",
        "duplicate": "Dubblett",
        "latestOutcome": "Senaste ihopparningsresultat",
        "warning": "Varning",
        "review": "Behöver granskas",
        "confirm": "Bekräfta"
      },
      "warningFilters": {
        "override": "Åsidosättning",
        "mapping_pending": "Öppen/stängd är inte känt ännu",
        "suppressed": "Undertryckt",
        "mode_blocked": "Blockerat av läge",
        "unresolved": "Olöst",
        "no_trigger_anchor": "Inget utlösarankare",
        "anomaly": "Avvikelse",
        "needs_review": "Behöver granskas",
        "slice_empty": "Tom del",
        "code_evidence": "Kodunderlag"
      },
      "sort": {
        "name": "Namn",
        "activity": "Aktivitet",
        "type": "Typ",
        "created": "Skapad"
      },
      "sensors": {
        "description": "Sök, filtrera och granska ihopparade sensorer.",
        "searchPlaceholder": "Sök namn, ID eller koder",
        "type": "Typ",
        "warning": "Varning",
        "sort": "Sortera",
        "liveViewOpen": "Live-vy öppen",
        "resetFilters": "Återställ filter",
        "filtersActive": "Filter aktiva",
        "clearFilters": "Rensa filter",
        "activeSearch": "Sökning: {{value}}",
        "activeType": "Typ: {{value}}",
        "activeWarning": "Varning: {{value}}",
        "noMatch": "Inga sensorer matchar de aktuella filtren",
        "noMatchDescription": "Försök rensa sök- eller varningsfiltren.",
        "backToSensors": "Tillbaka till sensorer",
        "empty": {
          "title": "Inga ihopparade RF-sensorer än",
          "description": "Starta ihopparning för att lära in en ny RF-dörr-, PIR-, fjärrkontroll- eller okänd sensor."
        },
        "details": {
          "triggerCapableCodes": "Utlösarkapabla koder",
          "triggerCapableDescription": "Koder som är betrodda att aktivera den här RF-sensorn.",
          "associatedCodes": "Associerade icke-utlösande koder",
          "associatedDescription": "Koder som hör till den här sensorn, till exempel sabotage-, övervaknings-, status- eller okända sekundära signaler. Dessa utlöser inte larmet.",
          "unresolvedAnomalies": "Olösta avvikelser",
          "noAssociatedCodes": "Inga associerade icke-utlösande koder.",
          "noUnresolvedAnomalies": "Inga olösta avvikelser."
        },
        "lifecycleRemovedTitle": "Borttagna RF-sensorer",
        "lifecycleRemovedBody": "RF Bridge sparar dessa poster så att de kan återställas på ett säkert sätt. Återställda sensorer förblir inaktiverade.",
        "lifecycleSuppressedTitle": "Undertryckta RF-signaturer",
        "lifecycleSuppressedBody": "Glöm en undertryckt signatur så att samma RF-enhet kan paras ihop igen."
      },
      "pairing": {
        "control": "Ihopparningskontroll",
        "controlDescription": "Starta ett ihopparningsfönster och följ dess aktuella tillstånd.",
        "window": "Ihopparningsfönster",
        "windowHelp": "Standard är {{defaultSeconds}} s. Du kan välja ett fönster per session mellan {{minSeconds}} s och {{maxSeconds}} s.",
        "finalizing": "Avslutar - tar emot sena skurar i {{seconds}} s",
        "active": "Ihopparning aktiv - {{remaining}} s kvar av ett fönster på {{window}} s",
        "notRunYet": "Ingen ihopparning har körts än.",
        "manualAdd": "Lägg till sensor manuellt",
        "manualAddDescription": "Reserv endast för avancerat läge för att lägga till en sensor direkt från kända koder.",
        "optionalDisplayName": "Valfritt visningsnamn",
        "typeOverride": "Typåsidosättning",
        "unknownUnset": "Okänd / ej angiven",
        "signatureCodes": "Signaturkoder",
        "signaturePlaceholder": "En kod per rad, eller kommaseparerade",
        "signatureHelp": "Lägg bara till de ägda signaturkoderna. Sensor-ID genereras automatiskt.",
        "result": "Ihopparningsresultat",
        "resultDescription": "Senaste ihopparningsresultat och ägda kodgrupper.",
        "diagnostics": "Ihopparningsdiagnostik",
        "diagnosticsDescription": "Sammanfattning av vinnarval och ihopparningsprofil.",
        "summaryMode": "Läge",
        "summaryWinnerReject": "Vinnare / avvisad",
        "summaryCoverage": "Täckning",
        "summaryMargin": "Marginal",
        "stateAnchorPrimaryCodes": "Primära koder för tillståndsankare",
        "familyAuxiliaryCodes": "Hjälpkoder för familjen",
        "companionOnlyCodes": "Endast följekoder",
        "rawPairingProfile": "Rå ihopparningsprofil",
        "lastCreated": "Senaste ihopparning skapade {{sensor}}",
        "lastDuplicate": "Senaste ihopparning matchade en befintlig sensor.",
        "lastFailed": "Senaste ihopparning misslyckades: {{reason}}",
        "pairedWithAuxiliary": "Ihopparad med hjälpkoder",
        "pairedAsDoorFamilySensor": "Ihopparad som sensor i dörrfamiljen",
        "pairedAsSimpleSensor": "Ihopparad som enkel sensor",
        "matchedExistingSensor": "Matchade befintlig sensor {{sensor}}",
        "failedGeneric": "Ihopparningen misslyckades.",
        "openSensor": "Öppna sensor",
        "openExistingSensor": "Öppna befintlig sensor",
        "pairAnother": "Para ihop en till",
        "openDiagnostics": "Öppna diagnostik",
        "title": "Para ihop RF-sensor",
        "description": "Öppna ett tillfälligt inlärningsfönster och utlös en RF-sensor.",
        "disabled": "Ihopparning är otillgänglig medan RF Bridge är inaktiverad.",
        "status": {
          "idle": "Vilande",
          "listening": "Lyssnar",
          "success": "Lyckades",
          "failed": "Misslyckades",
          "duplicate": "Dubblett"
        },
        "profile": {
          "title": "Vad parar du ihop?",
          "auto": {
            "label": "Auto / Smart identifiering",
            "description": "RUBISE analyserar RF-aktiviteten och väljer automatiskt den bästa sensormodellen. Det är standardvalet och fungerar bra för de flesta sensorer."
          },
          "doorContact": {
            "label": "Dörr- / Kontaktsensor",
            "description": "Används för öppen/stängd-sensorer som dörrar, fönster, grindar, lådor eller kontaktsensorer. RUBISE kräver underlag för båda tillstånden innan den sparas som betrodd dörrsensor."
          },
          "pirMotion": {
            "label": "PIR- / Rörelsesensor",
            "description": "Används för rörelsesensorer. RUBISE förväntar sig upprepad rörelseliknande aktivering utan beständiga öppen/stängd-tillstånd."
          },
          "remoteOther": {
            "label": "Fjärrkontroll / Knapp / Övrigt",
            "description": "Används för fjärrkontroller, panikknappar, dörrklockor, engångssensorer eller okända RF-enheter. RUBISE undviker att behandla den som dörr-/kontaktsensor om du inte granskar den senare."
          }
        },
        "instructions": {
          "auto": "Använd den befintliga automatiska ihopparningslogiken. Bäst när du är osäker eller när sensorn har ovanligt RF-beteende.",
          "doorContact": "För dörr-/kontaktsensorer: genomför 3 fullständiga öppna/stänga-cykler under ihopparningen. Vänta 2 till 3 sekunder mellan varje rörelse så att RUBISE tydligt kan skilja tillstånden åt.\n\nExempel:\nÖppna -> vänta 2–3 s -> Stäng -> vänta 2–3 s -> Öppna -> vänta 2–3 s -> Stäng -> vänta 2–3 s -> Öppna -> vänta 2–3 s -> Stäng\n\nPara inte ihop en dörrsensor med bara en rörelse. RUBISE behöver båda tillstånden för att säkert kunna använda den som dörr-/kontaktsensor.",
          "pirMotion": "Utlös rörelsesensorn flera gånger under ihopparningen. Vänta några sekunder mellan utlösningarna om sensorn har en väntetid.",
          "remoteOther": "Använd detta för fjärrkontroller, knappar, dörrklockor, panikknappar eller RF-enheter som inte representerar ett beständigt öppen/stängd-tillstånd."
        },
        "lastNeedsReview": "Senaste ihopparning behöver granskas: {{reason}}",
        "confirm": {
          "title": "Ny RF-sensor hittad",
          "detectedType": "Identifierad typ",
          "expectedProfile": "Förväntad profil",
          "triggerCapableCodes": "Utlösarkapabla koder",
          "nonTriggeringCodes": "Endast associerade / icke-utlösande koder",
          "stateMapping": "Mappning av öppen/stängd",
          "warnings": "Varningar"
        },
        "review": {
          "title": "Ihopparningen behöver granskas"
        },
        "validation": {
          "autoMode": "Auto-läget behöll det befintliga ihopparningsbeteendet.",
          "guidedConfirmRequired": "Granska den identifierade RF-sensorn innan du sparar den.",
          "doorTwoStateConfirmed": "Dörr-/kontaktihopparningen hittade betrott underlag för båda tillstånden.",
          "pirStatelessTriggerConfirmed": "Rörelseliknande ihopparning hittade tillförlitligt utlösarunderlag.",
          "remoteStatelessTriggerConfirmed": "Ihopparning av fjärrkontroll/knapp hittade tillförlitligt utlösarunderlag.",
          "doorMissingSecondState": "Dörrihopparningen ofullständig. RUBISE upptäckte bara ett tillförlitligt dörrtillstånd, så den sparades inte som betrodd dörr-/kontaktsensor.",
          "doorSemanticMappingAmbiguous": "Mappningen av dörrtillstånd är tvetydig. Bekräfta öppen/stängd-sidorna innan du litar på den som dörr-/kontaktsensor.",
          "doorSecondSideOnlyAnomaly": "Den andra dörrsidan visade sig bara som avvikelse eller icke-utlösande underlag.",
          "doorNoTriggerAnchor": "Dörrihopparningen hittade ingen utlösarkapabel ankarkod.",
          "pirLooksTwoState": "Det här liknar mer en dörr-/kontaktsensor än en PIR-rörelsesensor.",
          "pirNoReliableTrigger": "PIR-ihopparningen hittade ingen tillförlitlig utlösarkod.",
          "remoteLooksTwoState": "Det här liknar mer en dörr-/kontaktsensor än en fjärrkontroll/knapp.",
          "ownerConflict": "Ihopparningen hittade koder som verkar ägas av en annan sensor.",
          "duplicateSensor": "Ihopparningen matchade en befintlig sensor.",
          "notEnoughEvidence": "Ihopparningen samlade inte in tillräckligt tillförlitligt RF-underlag."
        },
        "actions": {
          "tryAgain": "Försök para ihop igen",
          "saveAsUnknown": "Spara som okänd / tillståndslös sensor",
          "saveForReview": "Spara endast för granskning",
          "confirmSave": "Bekräfta sparande",
          "saveAsPirAnyway": "Spara som PIR ändå",
          "saveAsRemoteAnyway": "Spara som fjärrkontroll/knapp ändå"
        },
        "lastPendingConfirmation": "Senaste ihopparning är redo att bekräftas: {{reason}}",
        "sharedCodesWarning": "Används också av en annan sensor: {{codes}}. Dessa koder utlöser aldrig den här sensorn.",
        "openSettings": "Öppna RF-inställningar",
        "signalsHeard": "Hörda signaler: {{count}}",
        "failure": {
          "noSignal": "RUBISE hörde ingen signal. Kontrollera att RF-modulen är online, flytta sensorn närmare och försök igen.",
          "tooFew": "RUBISE hörde inte tillräckligt många tydliga signaler. Utlös sensorn 3 eller 4 gånger med några sekunders mellanrum och försök igen."
        },
        "doorNow": {
          "question": "Är dörren öppen eller stängd just nu?",
          "help": "Då vet RUBISE vilken signal som betyder öppen, så att det aldrig ser ut som en öppning när dörren stängs.",
          "notSure": "Osäker",
          "savedOpen": "Sparat: dörren är öppen.",
          "savedClosed": "Sparat: dörren är stängd."
        }
      },
      "actions": {
        "startPairing": "Starta ihopparning",
        "openSensors": "Öppna sensorer",
        "openImportExport": "Öppna import / export",
        "openDiagnostics": "Öppna diagnostik",
        "openLiveView": "Öppna live-vy",
        "openSystemSettings": "Öppna inställningar för RF Bridge",
        "openDiagnosticsFiltered": "Öppna Diagnostik",
        "openSensorsFiltered": "Öppna Sensorer",
        "openSensor": "Öppna sensor",
        "dismissAllAnomalies": "Avfärda alla avvikelser",
        "openSettings": "Öppna inställningar"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "Exponera binära sensorer för RF Bridge",
          "description": "Skapa binary_sensor-entiteter i Home Assistant för integrerade RF Bridge-sensorer. Stäng av detta om du bara vill att RUBISE ska hantera RF-sensorer internt.",
          "warningDuplicateAvoidance": "RF Bridge-sensorer hanteras ändå i fliken RF Bridge. Inaktivera exponeringen för att undvika dubbla binary_sensor-rader i Home Assistant."
        },
        "title": "Inställningar för RF Bridge",
        "status": {
          "title": "Körningsstatus",
          "description": "Skrivskyddad status för integrerad körning, utskick av externa kompatibilitetshändelser, ihopparade sensorer och lagrade skurar."
        },
        "runtime": {
          "title": "Körning och externa integrationer",
          "description": "Styr integrerad inmatning, utskick av externa kompatibilitetshändelser och valfria Home Assistant-entiteter."
        },
        "pairing": {
          "description": "Justera inlärningsfönstret, säkerhetsperioden för sena skurar och diagnostikkapaciteten för skurar.",
          "title": "Ihopparning och lagring"
        },
        "description": "Konfigurera integrerad RF-inmatning, utskick av externa kompatibilitetshändelser, ihopparningsfönster och lagrad diagnostikkapacitet."
      },
      "disabled": {
        "title": "RF Bridge är inaktiverad",
        "description": "Sparade RF-sensorer och diagnostik finns kvar. Ihopparning och live-inmatning kräver att den integrerade RF Bridge-körningen aktiveras."
      },
      "codeKinds": {
        "batteryLow": "Lågt batteri",
        "tamper": "Sabotage",
        "supervision": "Övervakning",
        "status": "Statuskod",
        "unknownSecondary": "Okänd sekundär kod",
        "other": "Annan kod",
        "associated": "Associerad kod",
        "trigger": "Utlösarkod",
        "unknownCompanion": "Okänd följekod",
        "possibleCompanion": "Möjlig följekod",
        "possibleStatusCompanion": "Möjlig status- / följekod",
        "possibleBatteryStatusCompanion": "Möjlig batteri-/statusföljare",
        "possibleTamperStatusCompanion": "Möjlig sabotage-/statusföljare"
      },
      "help": {
        "actions": {
          "openPairing": "Öppna Ihopparning",
          "openSensors": "Öppna Sensorer",
          "openDiagnostics": "Öppna Diagnostik",
          "openSystem": "Öppna systeminställningar",
          "openImportExport": "Öppna Import / Export"
        },
        "registry": {
          "services": "RF Bridge-tjänster",
          "sensorTypes": "Hanterade RF-sensortyper",
          "compatibilityEvents": "Valfria kompatibilitetshändelser",
          "anomalyActions": "Tillgängliga åtgärder för granskning av avvikelser",
          "pairingProfiles": "Ihopparningsprofiler som stöds av den här versionen",
          "warningCategories": "Kategorier för diagnostikvarningar"
        },
        "sections": {
          "setup": {
            "title": "Första konfigurationen",
            "points": {
              "1": "Anslut och validera mottagaren eller ESPHome-bryggan i Home Assistant.",
              "2": "Aktivera Integrerad RF Bridge i systeminställningarna.",
              "3": "Välj om fristående kompatibilitetshändelser ska användas under migreringen.",
              "4": "Undvik att köra dubbla auktoritativa kedjor som tar in samma ram två gånger.",
              "5": "Öppna Diagnostik och bekräfta att observationer kommer in innan du börjar para ihop."
            },
            "summary": "Aktivera en auktoritativ körning och verifiera ren RF-mottagning.",
            "intro": "Börja med maskinvarumottagning, aktivera sedan den integrerade hanteraren och para först därefter ihop larmsensorer."
          },
          "anomalies": {
            "title": "Granskning av avvikelser",
            "points": {
              "1": "Associera bara väl förstått sabotage-, övervaknings- eller statusunderlag.",
              "2": "Avfärdande döljer en granskad avvikelse; det gör inte koden utlösarkapabel.",
              "3": "Ta bort associationen för en kod när senare underlag visar att den inte tillhör sensorn.",
              "4": "Upprepa kontrollerad testning efter varje modelländring."
            },
            "intro": "Avvikelser är observationer som ännu inte passar den inlärda modellen med säkerhet.",
            "summary": "Klassificera eller avfärda underlag utan att av misstag främja det till en larmutlösare."
          },
          "troubleshooting": {
            "title": "Felsökning",
            "summary": "Hitta fel genom att kontrollera transport, ägande, inlärning och policy i ordning.",
            "points": {
              "1": "Ingen aktivitet: kontrollera mottagarens ström, loggar, frekvens, protokollstöd, antenn och inmatningskonfiguration.",
              "2": "Ihopparningen hittar inget: gå närmare, öka antalet avsiktliga upprepningar och minska RF-trafiken i närheten.",
              "3": "Dubblett avvisad: hitta den befintliga ägaren i stället för att skapa en andra post.",
              "4": "Igenkänd men inget larm: kontrollera utlösarbehörighet, sensorns aktiverade tillstånd, zon, läge och aktuellt larmtillstånd.",
              "5": "Fel öppen/stängd-tillstånd: upprepa rena riktningstester och granska mappningsunderlaget.",
              "6": "För många avvikelser: kontrollera mottagarbrus och maskinvarans placering innan du klassificerar koder manuellt."
            },
            "intro": "Börja vid mottagaren och gå framåt genom kedjan i stället för att ändra flera inställningar samtidigt."
          },
          "esphome": {
            "title": "Relation till ESPHome",
            "points": {
              "1": "Använd den dokumenterade RUBISE RF-inmatningstjänsten eller den stödda händelsebryggan.",
              "2": "Förvara hemligheter i ESPHome-/Home Assistant-konfigurationen, aldrig i RF-diagnostik eller exporter.",
              "3": "Validera genererad ESPHome-YAML före flashning och testa mottagningen innan du aktiverar larmzoner."
            },
            "summary": "ESPHome kan transportera RF-observationer; RUBISE förblir igenkänningsmyndigheten.",
            "intro": "En ESPHome-mottagare kan exponera inläst data för Home Assistant och RUBISE utan att äga larmbesluten."
          },
          "what": {
            "title": "Vad RF Bridge gör",
            "summary": "Anslut vanliga 433 MHz-sensorer till RUBISE:s hanterade larmkedja.",
            "points": {
              "1": "Använd den för kompatibla dörrkontakter, PIR-rörelsesensorer, fjärrkontroller och liknande enkelriktade RF-enheter.",
              "2": "RF är ofta oautentiserat och enkelriktat. Behandla det som en larmingång, inte som bevis på identitet.",
              "3": "RF Bridge ersätter inte användare, zoner, lägen, Sensorhanteraren eller larmets tillståndsmaskin."
            },
            "intro": "Den integrerade RF Bridge tar emot radioobservationer, grupperar skurar, känner igen ihopparade enheter och skickar normaliserad sensoraktivitet."
          },
          "sensorManagement": {
            "title": "Hantera RF-sensorer",
            "points": {
              "1": "En ihopparad RF-sensorpost lagrar igenkännings- och inlärningsmetadata.",
              "2": "En post i Sensorhanteraren styr namn, typ, aktiverat tillstånd, zon och larmbeteende.",
              "3": "En valfri binary_sensor i Home Assistant är en bekvämlighetsprojektion, inte RF-sanningskällan.",
              "4": "Att ta bort eller inaktivera ett lager innebär inte att alla andra lager togs bort."
            },
            "summary": "Känn skillnaden mellan ihopparade RF-poster, hanterade sensorer och HA-entiteter.",
            "intro": "RF Bridge-registret äger radioidentiteten; Sensorhanteraren äger larmkonfigurationen."
          },
          "edgeCases": {
            "title": "Viktiga gränsfall",
            "points": {
              "1": "En fysisk handling skapar ofta många dubbla ramar; skurundertryckning är förväntad.",
              "2": "Batteri- eller övervakningsramar kan komma utan någon användarhandling.",
              "3": "En förlorad stängningsram kan lämna ett projicerat kontakttillstånd inaktuellt till nästa observation.",
              "4": "Två enheter med överlappande identifierare får inte tilldelas motstridigt ägande.",
              "5": "Störsändning, återuppspelning, störningar eller ett urladdat batteri kan hindra tillförlitlig mottagning."
            },
            "intro": "Enkla RF-enheter har verkliga begränsningar som konfiguration inte helt kan ta bort.",
            "summary": "Planera för dubbla ramar, batterimeddelanden, störningar och osäkerhet om tillstånd i enkelriktade system."
          },
          "security": {
            "title": "Säkerhet och integritet",
            "points": {
              "1": "Använd inte en RF-fjärrkontroll eller sensor som enda identitetsfaktor för känslig avlarmningsauktorisering.",
              "2": "Använd PIN, tagg eller annan hanterad behörighet via RUBISE:s vanliga auktoriseringskedja.",
              "3": "Publicera aldrig råa RF-koder, behörigheter, PIN-koder eller hushållssignaturer i skärmbilder eller offentliga loggar.",
              "4": "Begränsa exponeringen av kompatibilitetshändelser och skydda åtkomsten till Home Assistant, MQTT, ESPHome och nätverket.",
              "5": "Ha en testad säkerhetskopia och granska ovanlig RF-aktivitet innan du litar på nya mappningar."
            },
            "intro": "De flesta billiga 433 MHz-sensorer ger inte stark autentisering eller sekretess.",
            "summary": "Behandla RF som observerbar, återspelbar indata och håll känsligt underlag borta från det dagliga gränssnittet."
          },
          "frequency": {
            "title": "Kompatibilitet för 433 MHz",
            "summary": "Enbart frekvensen garanterar inte protokollkompatibilitet.",
            "points": {
              "1": "Bekräfta enhetens frekvens och lokala radiobestämmelser innan du köper maskinvara.",
              "2": "Krypterade, rullande kod-, dubbelriktade eller proprietära produkter kanske inte går att lära in.",
              "3": "Räckvidden beror på antenner, väggar, störningar, batterier och mottagarens placering."
            },
            "intro": "En mottagare måste stödja moduleringen och protokollet som den fysiska sensorn använder."
          },
          "zonesModes": {
            "title": "Zoner och påslagna lägen",
            "points": {
              "1": "Tilldela den hanterade sensorn till avsedd zon efter ihopparning.",
              "2": "Inkludera eller uteslut den zonen i varje påslaget läge med avsikt.",
              "3": "Använd live-aktivitet och ett kontrollerat påslagstest för att verifiera hela vägen."
            },
            "summary": "Igenkänning sker först; aktuell larmpolicy avgör konsekvensen.",
            "intro": "En giltig RF-aktivering kan avsiktligt blockeras av zon- och lägeskonfiguration."
          },
          "architecture": {
            "title": "Hur data når RUBISE",
            "intro": "RUBISE skiljer radiotransport från igenkänning och larmauktorisering.",
            "points": {
              "1": "En mottagare fångar en ram och en betrodd integration vidarebefordrar en normaliserad observation.",
              "2": "RF Bridge grupperar upprepade ramar i skurar och matchar dem mot en ägd ihopparad sensor.",
              "3": "En igenkänd händelse går in i Sensorhanteraren, där zon- och lägespolicy tillämpas.",
              "4": "Råa RF-ramar får inte anropa larmövergångar direkt eller gå förbi den hanterade sensorkedjan."
            },
            "summary": "Mottagare till ESPHome eller integration, sedan igenkänning, Sensorhanteraren och larmlogik."
          },
          "testing": {
            "title": "Checklista för säker testning",
            "points": {
              "1": "Håll larmet avlarmat och bekräfta att mottagaren ser den fysiska enheten.",
              "2": "Para ihop en enhet och verifiera dess namn, typ och signaturägande.",
              "3": "Använd live-aktivitet för att testa varje avsett tillstånd eller varje rörelseaktivering.",
              "4": "Bekräfta att följe-/statustrafik inte markeras som utlösarkapabel.",
              "5": "Tilldela rätt zon och verifiera att den ingår i det avsedda påslagna läget.",
              "6": "Kör ett kontrollerat påslagstest med en behörig avlarmningsmetod redo."
            },
            "intro": "En lyckad radioinläsning är i sig inte ett end-to-end-larmtest.",
            "summary": "Verifiera mottagning, igenkänning, policy och larmbeteende ett lager i taget."
          },
          "diagnostics": {
            "title": "Diagnostik och varningar",
            "points": {
              "1": "”Öppen/stängd är inte känt ännu” och inget utlösarankare tyder på ofullständig inlärning.",
              "2": "Blockerat av läge betyder att igenkänningen lyckades men att larmpolicyn förhindrade en utlösning.",
              "3": "Undertryckt tyder vanligtvis på en dubblettskur eller följetrafik som inte utlöser.",
              "4": "Behöver granskas, avvikelse och kodunderlag kräver avsiktlig mänsklig tolkning.",
              "5": "Ladda ned diagnostik för support, men behandla filen som känslig hushållsmetadata."
            },
            "summary": "Läs underlag, undertryckning och policyhinder utan att exponera råa hushållssignaler.",
            "intro": "Diagnostiken förklarar igenkänningskvalitet och varför en observation blev eller inte blev en aktivering."
          },
          "sensorBehavior": {
            "title": "Sensorbeteende och inlärning",
            "points": {
              "1": "Primära koder identifierar aktiveringsunderlag som lärts in under avsiktlig ihopparning.",
              "2": "Sekundära koder kan representera batteri, sabotage, övervakning, status eller okänd följetrafik.",
              "3": "Inlärningen förbättras med rena, upprepade observationer i verkligheten.",
              "4": "Återställ inlärningen först när underlaget är inaktuellt eller en avsiktlig maskinvaruändring kräver det."
            },
            "summary": "Upprepade observationer skiljer utlösarunderlag från batteri-, sabotage- och övervakningstrafik.",
            "intro": "Många RF-sensorer sänder flera relaterade koder; inte varje ägd kod ska aktivera larmet."
          },
          "doorMapping": {
            "title": "Mappning av öppen och stängd dörr",
            "summary": "Dörrtillståndet kräver pålitligt riktningsunderlag.",
            "points": {
              "1": "Använd avsiktliga öppna- och stäng-cykler under ihopparning och undvik att flytta andra RF-enheter.",
              "2": "”Öppen/stängd är inte känt ännu” betyder att RUBISE känner igen sensorn men inte vet vilken signal som betyder öppen.",
              "3": "Tvinga inte manuellt fram en tillståndsmappning utifrån en enda observation.",
              "4": "Testa båda övergångarna i live-aktivitet innan du förlitar dig på öppen/stängd-historik."
            },
            "intro": "En ihopparad kontakt kan kännas igen innan RUBISE med säkerhet vet vilken observation som betyder öppen eller stängd."
          },
          "importExport": {
            "title": "Import, export och återställning",
            "summary": "Validera registerändringar innan du tillämpar dem.",
            "points": {
              "1": "Exportera före omfattande underhåll av RF-registret.",
              "2": "Validera en import och granska säkra, duplicerade och motstridiga signaturer.",
              "3": "Lägg till säkert är det försiktiga standardvalet; ersätt konflikter och full ersättning kräver avsiktlig granskning.",
              "4": "Importer ersätter inte ett kontrollerat fysiskt test efter återställning."
            },
            "intro": "Exporter bevarar konfigurationen av ihopparade sensorer för migrering och återställning; importer kan komma i konflikt med aktuellt ägande."
          },
          "binarySensors": {
            "title": "Valfria binära sensorer i Home Assistant",
            "points": {
              "1": "Dessa entiteter speglar hanterat RF-tillstånd och är valfria.",
              "2": "Att stänga av dem inaktiverar inte RUBISE:s interna RF-igenkänning.",
              "3": "Mata inte tillbaka den projicerade entiteten till RUBISE som en dubblerad larmkälla."
            },
            "intro": "RUBISE kan skapa binary_sensor-entiteter i HA för integrerade RF-sensorer.",
            "summary": "Exponera igenkända tillstånd för kontrollpaneler och automationer utan att skapa en andra larmväg."
          },
          "triggerAuthority": {
            "title": "Ägande kontra utlösarbehörighet",
            "points": {
              "1": "Ihopparning bevisar att koder tillhör en RF-sensorpost.",
              "2": "Utlösarkapabla koder är en snävare delmängd som stöds av aktiveringsunderlag.",
              "3": "Koder som inte utlöser kan uppdatera diagnostiken utan att skicka en aktivering.",
              "4": "Sensorns aktiverade tillstånd, zoninkludering, larmläge, förbikopplingar och larmtillstånd gäller fortfarande."
            },
            "summary": "En igenkänd kod får inte automatiskt utlösa.",
            "intro": "Association ger ingen utlösarbehörighet. RUBISE kräver uttryckligt inlärt utlösarunderlag och den vanliga larmpolicyn."
          },
          "compatibility": {
            "title": "Externa kompatibilitetshändelser",
            "summary": "Publicera validerad integrerad RF-aktivitet för automationer och andra integrationer.",
            "points": {
              "1": "Aktivera utskick bara när en betrodd automation eller integration behöver det publika händelsekontraktet.",
              "2": "Händelsenamnen förblir stabila: rf_bridge_burst, rf_bridge_frame, sensor, battery och ihopparningsresultat.",
              "3": "Varje utskickad händelse bär markörer för integrerat ursprung och normaliserade fält.",
              "4": "Behandla RF-värden och sensoridentifierare som privat hushållstelemetri."
            },
            "intro": "Externa kompatibilitetshändelser är valfria händelser som bara skickas ut. RUBISE behandlar aldrig externt utlösta rf_bridge_*-händelser som RF-inmatning."
          },
          "advanced": {
            "title": "Avancerat läge och tjänstreferens",
            "points": {
              "1": "Använd tjänster för kontrollerad inmatning, ihopparning, export/import, startmeddelande och återställning av inlärning.",
              "2": "Tjänsteanrop validerar fortfarande payloads och går genom RF Bridge-hanteraren.",
              "3": "Undvik att redigera signaturer manuellt om du inte har fångat in och verifierat det fysiska beteendet."
            },
            "summary": "Använd lågnivåverktyg bara när det vanliga guidade arbetsflödet inte räcker.",
            "intro": "Avancerat läge visar underlag och underhållskontroller; det lättar inte på larmets säkerhetsregler."
          },
          "pairing": {
            "points": {
              "1": "Dörrkontakt: börja stängd, starta ihopparning av Dörrkontakt och öppna och stäng den sedan flera gånger.",
              "2": "PIR: låt den stabilisera sig, starta ihopparning av PIR-rörelse och skapa sedan flera separata rörelseaktiveringar.",
              "3": "Fjärrkontroll: starta ihopparning av Fjärrkontroll / Övrigt och tryck bara på den avsedda knappen upprepade gånger.",
              "4": "Granska primära utlösarkoder och sekundärt/statusunderlag innan du bekräftar.",
              "5": "En dubblettsignatur avvisas eftersom en RF-identitet inte säkert kan tillhöra två poster.",
              "6": "Om inläsningen är brusig eller tvetydig, avbryt och upprepa i stället för att tvinga fram en mappning."
            },
            "summary": "Läs in avsiktliga, upprepade fysiska handlingar inom ett begränsat ihopparningsfönster.",
            "intro": "Para ihop en enhet i taget i en lugn RF-miljö och använd den matchande profilen.",
            "title": "Ihopparningsguide"
          }
        },
        "backToOverview": "Tillbaka till översikten",
        "context": {
          "what": {
            "title": "Ny på RF Bridge?",
            "description": "Granska arkitekturen, den första konfigurationen och säkerhetsgränserna före ihopparning."
          },
          "openGuide": "Öppna relaterad guide",
          "diagnostics": {
            "title": "Gör varningar till säkra åtgärder",
            "description": "Använd underlag och granskning av avvikelser utan att främja osäkra RF-koder."
          },
          "pairing": {
            "title": "Para ihop med en avsiktlig testsekvens",
            "description": "Se sensorspecifika ihopparningssteg, förväntade inläsningar och hantering av dubbletter."
          },
          "sensorManagement": {
            "title": "Förstå ägande och utlösarbehörighet",
            "description": "Lär dig hur ihopparade poster, hanterade sensorer, zoner, lägen och valfria HA-entiteter skiljer sig åt."
          },
          "importExport": {
            "title": "Säkerhetskopiera utan att importera osäkra konflikter",
            "description": "Granska validering, sammanslagningsstrategier och vad en RF-export innehåller."
          },
          "settings": {
            "title": "Konfigurera den integrerade körningen",
            "description": "Aktivera RF-bearbetning, kompatibilitetshändelser, Home Assistant-entiteter och lagring av ihopparning från den här dedikerade inställningsvyn."
          }
        },
        "safetyTitle": "Säkerhetsgräns",
        "snapshot": {
          "paired": "Ihopparade RF-sensorer",
          "binarySensors": "Binära HA-sensorer",
          "runtime": "Integrerad körning",
          "bursts": "Lagrade diagnostikskurar",
          "externalEvents": "Kompatibilitet för fristående händelser",
          "compatEvents": "Utskick av äldre händelser"
        },
        "jumpLabel": "Hoppa till hjälpavsnitt för RF Bridge",
        "title": "Guide till konfiguration och säkerhet för RF Bridge",
        "snapshotTitle": "Ögonblicksbild av aktuell installation",
        "loadFailed": "Hjälpvyn kunde inte läsas in.",
        "snapshotUnavailableHelp": "Guiden finns kvar. Körningsmetadata kunde inte läsas in och inget RF-beteende ändrades.",
        "snapshotDescription": "Integritetssäkra antal och brytare från det aktuella RF Bridge-registret. Råa RF-koder visas aldrig här.",
        "failureIsolation": "Ihopparning, igenkänning och larmdrift för RF Bridge påverkas inte. Försök med guiden igen eller fortsätt använda de andra flikarna.",
        "description": "Lär dig hur 433 MHz-enheter når RUBISE, hur du parar ihop sensorer säkert, tolkar diagnostik och testar utan att försvaga larmskyddet.",
        "safetySummary": "Råa RF-ramar får inte gå förbi ihopparnings- och igenkänningshanteraren i RF Bridge. Ihopparning identifierar ägande; vanliga kontroller i Sensorhanteraren, zoner, lägen och larm avgör fortfarande om en händelse kan utlösa.",
        "loading": "Läser in guiden för RF Bridge...",
        "snapshotUnavailable": "Live-ögonblicksbild av RF Bridge otillgänglig",
        "eventsOutputOnly": "Dessa händelser är enbart utgående. RUBISE reagerar inte på rf_bridge_*-händelser som skickas av andra system.",
        "eventField": "Fält",
        "eventFieldType": "Typ",
        "eventFieldRequired": "Obligatoriskt"
      },
      "errors": {
        "codeOwnedByOtherSensor": "En av dessa RF-koder tillhör redan en annan sensor, så den sparades inte. Öppna den sensorn eller para ihop igen."
      }
    },
    "esphome": {
      "title": "ESPHome-hanterare",
      "yamlBuilder": "YAML-byggare",
      "devices": "Hanterade enheter",
      "managedDevices": "Hanterade ESPHome-enheter",
      "discoveryResults": "Upptäcktsresultat",
      "relay": "Relä",
      "stateChecker": "Tillståndskontroll",
      "alarmPanel": "Larmpanel",
      "manager": {
        "intro": "Lägg till ESPHome-enheter som redan är anslutna till Home Assistant, tilldela deras roll i RUBISE Home Alarm och granska de rollspecifika tjänster som genereras för dem.",
        "discoveryHint": "Upptäckt är frivillig. Upptäckta enheter hanteras aldrig förrän du lägger till dem.",
        "discovering": "Söker...",
        "discover": "Upptäck ESPHome",
        "reloadBridge": "Läs in bryggan igen",
        "addManually": "Lägg till manuellt",
        "noManagedDevices": "Inga hanterade ESPHome-enheter än. Använd upptäckt eller lägg till en enhet manuellt.",
        "discoveryIntro": "ESPHome-enheter upptäcks från Home Assistants enhets-/entitetsregister. Rollavläsningen är försiktig; granska eller åsidosätt rollen innan du sparar.",
        "noDiscoveryResults": "Inga ESPHome-enheter hittades. Du kan fortfarande lägga till en enhet manuellt med dess ESPHome-nod-/tjänsteprefix.",
        "availableEntities": "Tillgängliga entiteter",
        "alreadyManaged": "Redan hanterad",
        "addDevice": "Lägg till hanterad ESPHome-enhet",
        "editDevice": "Redigera hanterad ESPHome-enhet",
        "fingerprint": {
          "actions": {
            "diagnostics": "Diagnostik",
            "refresh": "Uppdatera status",
            "openBuilder": "Öppna firmwarebyggaren",
            "openStage2": "Öppna firmware för Steg 2",
            "reviewUnprotected": "Granska oskyddat läge"
          },
          "permission": {
            "enabled": "Aktiverad",
            "disabled": "Inaktiverad",
            "unknown": "Inte verifierad"
          },
          "registration": {
            "ready": "Registrerad",
            "unknown": "Inte verifierad",
            "pending": "Registrering väntar"
          },
          "labels": {
            "readinessReason": "Beredskap",
            "actionRegistration": "Nödvändiga åtgärder",
            "haPermission": "Behörighet för HA-åtgärder",
            "lastManifest": "Senaste firmwaremanifest"
          },
          "stage": "steg {{stage}}",
          "grow": {
            "ready": "Initierad",
            "unknown": "Inte verifierad",
            "failed": "Initieringen misslyckades"
          },
          "methods": {
            "unknown": "Inte rapporterat",
            "enhanced_github": "Förbättrat via GitHub",
            "native_two_flash": "Inbyggt med två flashningar",
            "unprotected_native": "Oskyddat inbyggt",
            "enhanced_local_copy": "Förbättrat via lokal kopia"
          },
          "notObserved": "Inte observerad",
          "readiness": {
            "unknown": "Beredskap okänd"
          },
          "refreshing": "Uppdaterar fingeravtrycksstatus…",
          "statusRefreshed": "Fingeravtrycksberedskapen uppdaterad.",
          "title": "Fingeravtrycksskydd och beredskap",
          "openingBuilder": "Öppnar den kopplade firmwaredefinitionen…",
          "statusRefreshFailed": "Fingeravtrycksberedskapen kunde inte uppdateras.",
          "builderUnavailable": "Ingen exakt YAML-byggardefinition är kopplad till den här läsaren.",
          "help": "ESPHome-hanteraren äger firmware och modulens fysiska säkerhet. Behörighetshanteraren äger användarkopplingar och inläsning."
        },
        "modern": {
          "notLinked": "Inte kopplad",
          "relayTransport": {
            "healthy": "Frisk",
            "disconnected": "Frånkopplad",
            "unknown": "Ingen sond observerad",
            "transport_unconfirmed": "Transporten obekräftad",
            "application_error": "Home Alarm-vägen otillgänglig"
          },
          "groups": {
            "credential_reader": "Behörighetsläsare",
            "relay": "Reläer",
            "alarm_panel": "Larmpaneler",
            "other": "Övriga enheter",
            "state_checker": "Tillståndskontroller"
          },
          "availability": {
            "online": "Online",
            "unavailable": "Otillgänglig",
            "waiting": "Väntar"
          },
          "actions": {
            "details": "Detaljer",
            "copy": "Kopiera",
            "testReader": "Testa läsare",
            "more": "Fler åtgärder",
            "toggle": "Aktivera eller inaktivera {{name}}"
          },
          "sections": {
            "removed": "Borttagna enheter",
            "suppressed": "Undertryckta upptäckter"
          },
          "discovery": {
            "reachable": "Nåbar",
            "unknownRole": "Okänd roll",
            "prefixConflict": "Prefixkonflikt",
            "noLiveEntities": "Inga live-entiteter",
            "addressConflict": "HA-adresskonflikt",
            "resolveFirst": "Lös i HA först",
            "cleanupCandidate": "Kandidat för HA-rensning",
            "identityChanged": "Nodidentiteten ändrades",
            "conflictHelp": "RUBISE kopplar inte om den automatiskt. Lös den motstridiga ESPHome-posten i Home Assistant först."
          },
          "drawer": {
            "overview": "Översikt",
            "diagnostics": "Diagnostik",
            "entities": "Entiteter",
            "services": "Tjänster",
            "navigation": "Enhetsdetaljer"
          },
          "labels": {
            "role": "Roll",
            "state": "Tillstånd",
            "origin": "Ursprung",
            "availability": "Tillgänglighet",
            "entities": "Entiteter",
            "services": "Tjänster",
            "node": "ESPHome-nod",
            "lastEvent": "Senaste händelse",
            "lastProbe": "Senaste sond",
            "haDevice": "Home Assistant-enhet",
            "capabilities": "Funktioner",
            "profile": "Rollprofil",
            "probeResult": "Sondresultat",
            "readerChannel": "Läsarkanal",
            "relayTransport": "Reläets transport",
            "credentialClass": "Behörighetsklass",
            "inputs": "Behörighetsingångar",
            "lastActivity": "Senaste säkra aktivitet",
            "lastProbeSuccess": "Senaste lyckade sond",
            "bootAnnouncement": "Startmeddelande",
            "transport": "Transport via inbyggd API",
            "synchronization": "Tillståndssynkronisering",
            "pendingReboot": "Orsak till väntande omstart",
            "recoveryLevel": "Återhämtningsnivå för backoff"
          },
          "manual": "Manuell",
          "deviceCountOne": "1 enhet",
          "deviceCount": "{{count}} enheter",
          "deviceCount_one": "{{count}} enhet",
          "unknownNode": "Okänd nod",
          "outgoingServices": "Home Assistant till ESPHome",
          "navigation": "Vyer för ESPHome-hanteraren",
          "incomingServices": "ESPHome till Home Alarm",
          "health": {
            "online": "Ansluten till Home Assistant.",
            "fingerprintReady": "Fingeravtrycksläsaren är redo.",
            "disabled": "Enheten är inaktiverad i RUBISE.",
            "waiting": "Väntar på tillstånd från en kopplad entitet.",
            "fingerprintAction": "Fingeravtrycksskyddet behöver uppmärksamhet.",
            "firmwareAction": "Fingeravtrycksfirmwaren behöver uppmärksamhet.",
            "unavailable": "Ingen kopplad entitet är för närvarande tillgänglig."
          },
          "subtitle": "{{count}} hanterade enheter",
          "subtitle_one": "{{count}} hanterad enhet",
          "copied": "Kopierad till urklipp.",
          "sectionHelp": {
            "removed": "Utesluten från upptäckt.",
            "discovered": "Kandidater som hittats i Home Assistant.",
            "suppressed": "Automatisk ny upptäckt är blockerad."
          },
          "entitySummary": "{{count}} kopplade Home Assistant-entiteter",
          "entitySummary_one": "{{count}} kopplad Home Assistant-entitet",
          "notObserved": "Inte observerad sedan omstart",
          "noEntities": "Inga Home Assistant-entiteter är kopplade.",
          "serviceCount": "{{incoming}} inkommande · {{outgoing}} utgående",
          "copyFailed": "Det gick inte att kopiera till urklipp.",
          "noOutgoingServices": "Inga utgående tjänster för den här rollen.",
          "noIncomingServices": "Inga inkommande tjänster för den här rollen.",
          "noFingerprint": "Den här läsaren annonserar inte fingeravtrycksfunktion.",
          "noReaderDiagnostics": "Ingen läsarspecifik diagnostik finns för den här enhetsrollen.",
          "bootAnnouncement": {
            "pending": "Väntar",
            "received": "Mottagen"
          },
          "synchronization": {
            "pending": "Väntar",
            "ready": "Redo",
            "unavailable": "Otillgänglig",
            "unknown": "Inte observerad"
          },
          "transportHealthySyncUnavailable": "Transporten fungerar, men tillståndssynkronisering är otillgänglig.",
          "form": {
            "role": "Roll",
            "chooseRole": "Välj roll",
            "deviceLabel": "Enhetsetikett",
            "haDeviceId": "HA-enhets-ID",
            "noBuilderLink": "Ingen byggarkoppling",
            "bridgeBehavior": "Brygg-beteende",
            "credentialReader": "Behörighetsläsare",
            "entityIds": "Kopplade entitets-ID:n",
            "suggestedRole": "Föreslagen roll: {{role}}.",
            "node": "ESPHome-nod / tjänsteprefix",
            "builderModule": "Kopplad YAML-byggarmodul",
            "deviceLabelHelp": "Vänligt namn som bara visas i Home Alarm.",
            "roleRequired": "Välj en roll för den hanterade enheten innan du sparar.",
            "nodeHelp": "Används för att bygga tjänstenamn som node_alarm_state_update.",
            "roleHelp": "Styr den genererade profilen för inkommande och utgående tjänster.",
            "haDeviceIdHelp": "Valfritt enhets-ID i registret. Upptäckten fyller i det automatiskt när det är tillgängligt.",
            "entityIdsHelp": "Valfria kommaseparerade entiteter som används för sammanhang och framtida funktionsavläsning.",
            "builderModuleHelp": "Endast en valfri relation. Byggar-YAML och live-hantering av enheten förblir oberoende.",
            "bridgeBehaviorHelp": "Inkommande ESPHome-tjänster för påslag och avlarmning använder Home Assistants vanliga larmväg med den angivna koden eller PIN-koden. De går aldrig förbi PIN- eller utelåsningskontroller."
          },
          "purge": {
            "title": "Rensa {{name}}",
            "resetSecurity": "Återställ modulens säkerhet",
            "keepSecurityHelp": "Utan den här återställningen förblir modulen låst. RUBISE behåller lösenordet så att modulen kan läggas till igen.",
            "deleteSlot": "Ta bort en mallplats",
            "deleteAll": "Ta bort alla fingeravtrycksmallar",
            "warning": "Ta bort den här ESPHome-konfigurationen permanent. Fingeravtrycksbehörigheter för den här inkarnationen återkallas omedelbart. Maskinvarurensning körs nu när det är möjligt och förblir väntande för exakt den pensionerade enheten när den är offline."
          },
          "confirm": {
            "restore": "Återställa {{name}}?",
            "rediscovery": "Tillåta ny upptäckt av {{name}}?",
            "remove": "Ta bort {{name}} från ESPHome-hanteraren? Dess RUBISE-tjänster och härledda behörighetsmandat återkallas, men historiken bevaras och enheten kan återställas som inaktiverad."
          },
          "feedback": {
            "reloaded": "ESPHome-bryggan inläst igen.",
            "purged": "Hanterad ESPHome-enhet rensad permanent.",
            "enabled": "Enheten aktiverad och bryggan inläst igen.",
            "disabled": "Enheten inaktiverad och bryggan inläst igen.",
            "rediscoveryAllowed": "Automatisk ny upptäckt är tillåten igen.",
            "saved": "Hanterad ESPHome-enhet sparad och bryggan inläst igen.",
            "discoveryFound": "Upptäckten hittade {{count}} ESPHome-enhetskandidater.",
            "discoveryFound_one": "Upptäckten hittade {{count}} ESPHome-enhetskandidat.",
            "excluded": "Hanterad ESPHome-enhet utesluten och bryggan inläst igen.",
            "restored": "Hanterad ESPHome-enhet återställd i inaktiverat tillstånd.",
            "operationFailed": "ESPHome-hanterarens åtgärd slutfördes inte. Uppdatera enhetens status innan du försöker igen.",
            "partialFailure": "Konfigurationen sparades, men en uppföljande åtgärd väntar fortfarande eller misslyckades. Granska enhetens status och försök igen."
          }
        },
        "relay": {
          "labels": {
            "actionPermission": "Behörighet för HA-åtgärder",
            "expectedFirmware": "Förväntad firmware",
            "observedFirmware": "Observerad firmware",
            "connection": "Fastställd anslutning",
            "connectionEvidence": "Anslutningsunderlag",
            "lastIngressResult": "Senaste inmatningsresultat",
            "actionRegistered": "RF-åtgärd registrerad",
            "lastIngress": "Senast godkända RF-inmatning",
            "ingressCounts": "Inmatning mottagen / godkänd / avvisad"
          },
          "actions": {
            "regenerateV3": "Generera ny firmware",
            "openBuilder": "Öppna relä-firmwarebyggaren"
          },
          "health": {
            "applicationError": "Rundturen via den inbyggda API:n fungerar, men den integrerade RF-vägen är otillgänglig.",
            "firmwareUpdateRequired": "Firmwaren på den här enheten är för gammal för den här versionen av RUBISE, så inget den skickar kommer fram."
          }
        }
      },
      "help": {
        "title": "Hjälp",
        "optional": "Valfri",
        "sensitive": "Känslig",
        "roles": {
          "alarm_panel": {
            "title": "Larmpanel",
            "description": "En knappsats-/displayenhet som tar emot live-uppdateringar om tillstånd och policy och begär avsikter för påslag, avlarmning, behörighet, ihopparning och nödläge via RUBISE:s vanliga säkerhetskedja."
          },
          "state_checker": {
            "title": "Tillståndskontroll",
            "description": "En display- eller LED-statusenhet som tar emot uppdateringar om larmtillstånd, utlösning, sensorer, ihopparning och SOS. Home Assistant förblir auktoritativ."
          },
          "relay": {
            "title": "RF-mottagarbrygga",
            "description": "Tar emot rå eller normaliserad RF-sensoraktivitet och vidarebefordrar den till RUBISE. Den här rollen är inte en generell fysisk siren-, blixt- eller utgångsrelästyrning."
          },
          "title": "Hanterade roller"
        },
        "copyExample": "Kopiera exempel",
        "builder": {
          "title": "YAML-byggare",
          "description": "YAML-byggaren skapar en stödd startkonfiguration och ett tjänstekontrakt för ett valt kort, en display och en RUBISE-roll.",
          "limit": "Det är inte ESPHome Dashboard, kompilatorn eller flashverktyget. Validera den genererade YAML:en i din ESPHome-installation, håll hemligheter i ESPHome secrets, kompilera den och testa den riktiga maskinvaran innan du förlitar dig på den.",
          "supportedRoles": "Roller som stöds",
          "supportedBoards": "Kortförinställningar som stöds",
          "generatorVersion": "Generatorkontraktets version",
          "guideline": "Se genererad YAML som ett fungerande exempel, inte den enda stödda designen. ESPHome-hanterarens värde ligger i dess protokoll: rollbaserade tjänster över den inbyggda API:n, upptäckt via tjänstsignatur, synkronisering av tillstånd och policy, anslutningskontroller och RUBISE:s kommandosäkerhet. Anpassad eller handskriven YAML som implementerar samma tjänster stöds på samma sätt."
        },
        "copySuccess": "Exemplet kopierat.",
        "direction": {
          "deviceToRubise": "Enhet till RUBISE",
          "rubiseToDevice": "RUBISE till enhet"
        },
        "troubleshooting": {
          "title": "Felsökning",
          "item2": "Inga tillståndsuppdateringar: skicka status_ping, bekräfta att enheten är aktiverad och online och granska sedan loggarna för ESPHome och Home Assistant.",
          "item3": "Kommando avvisat: läs command_result; kontrollera larmtillstånd, lägestillgänglighet, PIN-policy, behörigheter och utelåsning.",
          "item1": "Saknade tjänster: verifiera nodprefixet, rollen, de genererade API-tjänsterna, omläsning av bryggan och Home Assistants åtgärdsbehörighet.",
          "item4": "RF-aktivitet ignoreras: bekräfta RF-mottagarens roll och skicka antingen giltiga råa ramar eller en fullständig normaliserad sensorhändelse.",
          "item7": "Ett hjälpexempel är föråldrat: använd den exakta körningstjänstlistan som visas här och rapportera schemaversionen med säker diagnostik.",
          "item6": "Genererad YAML validerar inte längre: jämför ändringar i ESPHome-utgåvan och generera om, kör sedan ESPHome-validering och kompilering igen.",
          "item5": "Display eller knappsats beter sig fel: jämför genererat kort, display, rotation, mått, pinnar och inställningar för touch/tangentmatris med den riktiga maskinvaran."
        },
        "openBuilder": "Öppna YAML-byggaren",
        "availableRoles": "Tillgänglig för roller",
        "limitations": {
          "title": "Nuvarande begränsningar",
          "item1": "ESPHome-hanteraren kompilerar, flashar, uppdaterar eller återställer inte ESPHome-firmware.",
          "item3": "RF-mottagarrollen ger inget generellt kontrakt för ett fysiskt larmutgångsrelä.",
          "item2": "Rolluppslag och maskinvaruavläsning är förslag, inte bevis på kopplingar eller funktioner.",
          "item4": "Anpassad YAML och tredjepartskomponenter är administratörens ansvar och kan ändras mellan ESPHome-utgåvor.",
          "item5": "Att en tjänst accepteras bekräftar att RUBISE bearbetade en förfrågan; det bevisar inte att en fysisk display, summer, läsare eller ett relä agerade rätt.",
          "item6": "fingerprint_delete_all kan deklareras av genererad YAML för Larmpanel som en lokal kompatibilitetskrok, men RUBISE anropar den för närvarande inte via det hanterade körningskontraktet."
        },
        "testing": {
          "title": "Säkert testflöde",
          "step1": "Behåll en fungerande återställningsväg och säkerhetskopiera den distribuerade YAML:en.",
          "step4": "Använd status_ping och granska det returnerade tillståndet innan du testar kontroller.",
          "step2": "Validera och kompilera före flashning; varningar är inget bevis för att maskinvaran fungerar.",
          "step3": "Bekräfta Wi-Fi, inbyggd API, kryptering, OTA och tidssynkronisering.",
          "step5": "Testa en behörig åtgärd i taget medan larmet är avlarmat och ingen incident pågår.",
          "step6": "Verifiera command_result, Historik, PIN-utelåsningens beteende, återanslutningens beteende och fysiska ingångar på den faktiska enheten."
        },
        "filterRole": "Filtrera tjänster efter roll",
        "setup": {
          "title": "Fullständig konfigurationsguide",
          "step1": "Installera ESPHome och lägg till ESPHome-integrationen i Home Assistant.",
          "step4": "Validera och kompilera YAML:en i din ESPHome-installation innan du flashar enheten.",
          "step2": "Skapa en YAML-byggarmodul, välj roll och maskinvara som stöds och generera sedan YAML:en.",
          "step3": "Granska substitutioner, pinnar, displayanslutning, API-kryptering, OTA-autentisering och Wi-Fi-hemligheter.",
          "step7": "Läs in ESPHome-bryggan igen och bekräfta att de förväntade nodspecifika tjänsterna finns i Home Assistants utvecklarverktyg.",
          "step5": "Lägg till enheten i Home Assistant och aktivera Tillåt enheten att utföra Home Assistant-åtgärder när den anropar RUBISE-tjänster.",
          "step6": "Öppna Hanterade enheter, upptäck eller lägg till noden, verifiera dess tjänsteprefix och tilldela matchande roll.",
          "step8": "Testa statussynkroniseringen först och testa sedan kommandon med larmet avlarmat och en vanlig behörig inloggning."
        },
        "serviceReference": {
          "title": "Fullständig tjänstreferens",
          "description": "Tjänster är avgränsade till ESPHome-noden. Ersätt <NODE> med det konfigurerade tjänsteprefixet. Tjänster från enhet till RUBISE registreras av RUBISE; tjänster från RUBISE till enhet måste deklareras i enhetens YAML."
        },
        "filterDirection": "Filtrera tjänster efter riktning",
        "pinPolicies": "PIN-policyer för externa plattformar",
        "copyError": "Exemplet kunde inte kopieras.",
        "custom": {
          "title": "Ändra genererad eller anpassad YAML",
          "warning": "Generera om till en separat fil och jämför ändringarna innan du ersätter distribuerad YAML. Validera och kompilera igen efter varje ändring av ESPHome-version, kort, ramverk, pinne, komponent eller tjänstschema.",
          "description": "Du uppmuntras att anpassa genererad YAML, eller skriva din egen, för andra kort, displayer, knappsatser, layouter eller extra sensorer. Håll nodprefixet, tjänstenycklarna, fältnamnen och fälttyperna i linje med den här körningsreferensen: det är vad RUBISE förlitar sig på. Behåll eller implementera om den genererade återhämtnings- och fingeravtrycksskyddslogiken när du skriver om den."
        },
        "noFields": "Den här tjänsten har inga payloadfält.",
        "sync": {
          "title": "Synkronisering av tillstånd, policy och resultat",
          "authority": "Förfrågningar om påslag och avlarmning går in i RUBISE:s vanliga kommandoväg. PIN-behörigheter, utelåsning, lägestillgänglighet, regler för utlöst tillstånd och den globala påslagsspärren tillämpas innan enheten får ett kommandoresultat.",
          "description": "Ett statusanrop från enheten ber RUBISE returnera aktuellt larmtillstånd och, för larmpaneler, den aktuella kommando-/PIN-policyn. Uppdateringar för Tillståndskontroll och Larmpanel bär backend-ögonblicksbilder i stället för att skapa en andra larmtillståndsmaskin."
        },
        "contract": {
          "device_policy_sync": "Skickar aktuella PIN-krav och policy för externa plattformar till en Larmpanel.",
          "state_sync": "Begär en live-ögonblicksbild av backend-tillståndet; Larmpaneler får även synkronisering av kommandopolicy.",
          "intent_pipeline": "Dirigerar avsikter från knappsats, behörighet, ihopparning, SOS eller tvång in i motsvarande RUBISE-flöde.",
          "sensor_pipeline": "Dirigerar giltiga råa RF-ramar eller normaliserad sensoraktivitet genom lämplig RUBISE-sensorkedja.",
          "device_feedback": "Returnerar backend-kommandoresultatet så att enheten kan visa återkoppling om godkänt, avvisat, utelåst eller fel.",
          "event_or_state_update": "Skickar en backend-auktoritativ händelse eller tillståndsögonblicksbild till enheten. Misslyckad leverans ändrar inte larmtillståndet.",
          "pairing_event": "Publicerar en ihopparningssignal för det konfigurerade ihopparningsflödet i RUBISE; den skapar inte direkt någon larmsensor.",
          "command_result": "Kör RUBISE:s vanliga larmkommandokedja och returnerar ett strukturerat kommandoresultat till den ursprungliga hanterade enheten när det stöds."
        },
        "unavailable": "ESPHome-hjälpen är tillfälligt otillgänglig. Hanterade enheter och YAML-byggaren finns kvar.",
        "nativeApiNotice": "RUBISE ESPHome-moduler använder Home Assistants inbyggda ESPHome-API. MQTT krävs inte för dessa hanterade tjänstekontrakt.",
        "description": "Konfigurera ESPHome-enheter för RUBISE, förstå varje hanterad roll och använd den fullständiga referensen för den inbyggda API-tjänsten.",
        "manager": {
          "description": "Hanterade enheter kopplar en ESPHome-nod som redan är registrerad i Home Assistant till en roll i RUBISE. Rollen styr vilka nodspecifika tjänster RUBISE registrerar och anropar.",
          "discovery": "Upptäckten föreslår bara kandidater. Granska nodprefixet och rollen innan du lägger till en enhet; rollavläsningen är medvetet försiktig. Läs in bryggan igen efter att du ändrat anpassade YAML-tjänster.",
          "title": "Hanterade enheter"
        },
        "acceptedValues": "Godtagna värden",
        "required": "Obligatorisk"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clock": "Klocka / SCK",
          "reset": "Återställning / RST",
          "clockHelp": "Obligatorisk SPI-klocka för RC522.",
          "mosiHelp": "Styrenhetens utgång till läsaren.",
          "misoHelp": "Läsarens utgång till styrenheten.",
          "resetHelp": "Valfritt. IRQ lämnas normalt oansluten.",
          "csHelp": "RC522-pinnen märkt SDA är SPI chip select, inte I²C SDA.",
          "cs": "Chip select / SDA"
        },
        "spi": {
          "title": "RC522 SPI-buss",
          "useBoardDefaults": "Använd rekommenderade SPI-pinnar för det här kortet",
          "custom": "Anpassat SPI-läge: Klocka, MOSI och MISO måste alla väljas.",
          "resolved": "Fastställt från det valda kortet: Klocka {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "Det här anpassade kortet har inga kända SPI-standardvärden. Stäng av kortets standardvärden och välj alla tre SPI-pinnar."
        },
        "enable": "Aktivera RC522 RFID/NFC-läsare",
        "powerWarning": "Strömförsörj RC522 med endast 3,3 V. Att ansluta den till 5 V kan skada läsaren.",
        "description": "RC522 kräver en komplett SPI-buss. Klocka, MOSI och MISO kommer som standard från det valda kortprofilen."
      },
      "gpioPlanner": {
        "displayEnable": "Aktivera display",
        "planning": "Planerar…",
        "auto": "Automatiskt vald",
        "removeButton": "Ta bort knappen",
        "moveUp": "Flytta knappen uppåt",
        "hold3": "Håll 3–5 sekunder",
        "moveDown": "Flytta knappen nedåt",
        "risky": "Riskabla pinnar: {details}.",
        "custom": "Anpassad tilldelning",
        "hold5": "Håll 5–10 sekunder",
        "ledEnable": "Aktivera status-LED",
        "addButton": "Lägg till fysisk knapp",
        "press": "Tryck (under 3 sekunder)",
        "hold10": "Håll 10 sekunder eller längre",
        "shared": "{source}; delad {bus}-busslinje.",
        "unverified": "Overifierade kortpinnar: {details}.",
        "applied": "En konfliktfri GPIO-plan tillämpades.",
        "extendedTitle": "Jag använder ett kort med ytterligare GPIO:er",
        "resolve": "Lös konflikter / Tillämpa rekommendationer igen",
        "displayHelp": "Inaktivera detta för paneler med bara knappar, bara behörighet eller utan display.",
        "ledHelp": "Inaktivera detta när panelen saknar separat eller RGB-statusindikator.",
        "insufficient": "De valda modulerna behöver fler GPIO:er; granska de rapporterade tilldelningarna.",
        "buttonLimit": "Upp till åtta knappar. Varje slutförd intryckning kör exakt en längdåtgärd när den släpps.",
        "capacity": "Ingen säker GPIO återstår för {roles}. Inaktivera en modul, minska knappsatsens storlek eller konfigurera ett större kort nedan.",
        "extendedHelp": "Tillåter manuell inmatning av GPIO0–GPIO99 utanför den valda klassiska ESP32-profilen. Det tillåter inte dubbel koppling utanför bussar eller kända elektriskt ogiltiga tilldelningar."
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "Kopierad",
          "copyYaml": "Kopiera YAML",
          "copyKey": "Kopiera nyckel",
          "download": "Ladda ned",
          "title": "Genererad YAML",
          "downloadStageOne": "Ladda ned Steg 1",
          "downloadStageTwo": "Ladda ned Steg 2",
          "copyStageOne": "Kopiera YAML för Steg 1",
          "copyStageTwo": "Kopiera YAML för Steg 2",
          "stageOneTitle": "Steg 1: byt modulens lösenord",
          "savedApiKey": "Sparad API-krypteringsnyckel för den här YAML:en",
          "stageTwoTitle": "Steg 2: anslut igen med det nya lösenordet",
          "stageTwoLocked": "Bekräfta att Steg 1 är klart för att visa och aktivera Steg 2.",
          "stageOneAck": "Jag flashade Steg 1 och har det genererade lösenordet tillgängligt.",
          "savedApiKeyHelp": "Nyckeln lagras med den här byggarmodulen och återanvänds när YAML:en genereras om.",
          "stageTwoHelp": "Flasha den här filen därefter. Den använder samma genererade lösenord och försöker inte byta igen.",
          "stageOneHelp": "Flasha den här filen först. Den ansluter med det aktuella eller fabrikslösenordet och skriver det nya genererade lösenordet."
        },
        "localTo": "till",
        "consider": "Överväg:",
        "meta": {
          "noManualFiles": "Inga manuella filer",
          "oneFlash": "1 firmwareflashning",
          "passwordBinding": "Lösenordskoppling",
          "twoFlashes": "2 firmwareflashningar",
          "stockEsphome": "Standardkomponent i ESPHome",
          "manualCopy": "Manuell komponentkopia",
          "offlineCompile": "Offline efter lokal kopia",
          "noModuleIdentity": "Ingen kontroll av modulidentitet",
          "firstCompileInternet": "Internet för första kompileringen",
          "enhanced": "Koppling till lösenord och adress"
        },
        "default": "Rekommenderat standardval",
        "title": "Säkerhet för fingeravtrycksmodul",
        "methods": {
          "native": {
            "title": "Inbyggt ESPHome-skydd med två flashningar",
            "risk": "Båda flashningarna krävs. Om du förlorar det genererade lösenordet eller hoppar över Steg 2 kan modulen bli oåtkomlig.",
            "body": "Använder standard-ESPHome. Steg 1 ändrar modulens lösenord; Steg 2 ansluter igen med samma lösenord och tar bort instruktionen om lösenordsbyte."
          },
          "unprotected": {
            "title": "Oskyddat inbyggt kompatibilitetsläge",
            "body": "Använder standardmässig platsbaserad fingeravtrycksdrift med en flashning och utan extern komponent.",
            "risk": "Lyckad kommunikation identifierar inte den ursprungliga fysiska modulen. En kompatibel ersättare med matchande inlästa platser kan accepteras."
          },
          "github": {
            "title": "Förbättrat skydd från fäst GitHub-utgåva",
            "risk": "Den första kompileringen behöver åtkomst till GitHub. Utgåvan är fäst och ändras bara när du medvetet väljer en nyare version.",
            "body": "Klistra in en YAML och flasha en gång. ESPHome laddar ned RUBISE:s fristående fingeravtryckskomponent från en oföränderlig utgåva. Efter anslutning provisionerar och verifierar RUBISE ett slumpmässigt modullösenord och en adress."
          },
          "local": {
            "title": "Förbättrat skydd från en lokal komponentkopia",
            "risk": "Du måste hålla den lokala kopian fullständig och uppdatera den manuellt när du väljer ett nyare komponentprotokoll.",
            "body": "Använder samma förbättrade komponent utan beroende av online-kompilering efter att du manuellt kopierat de fem komponentfilerna till ESPHomes komponentmapp."
          }
        },
        "localFiles": "Målet måste innehålla exakt:",
        "localIntro": "Kopiera utgåvan med endast komponenten, eller kopiera",
        "nativeWarning": "Slutför Steg 1 före Steg 2. Båda genererade filerna delar ett lösenord. Förvara det säkert; RUBISE skriver aldrig ut det i diagnostik."
      },
      "builder": {
        "addModule": "Lägg till modul/enhet",
        "addModuleHeading": "Lägg till ESPHome-modul",
        "cancel": "Avbryt",
        "close": "Stäng",
        "configureRc522": "Konfigurera RC522",
        "copied": "Kopierad!",
        "copySecrets": "Kopiera secrets.yaml",
        "currentGenerator": "Aktuell generator",
        "definitionValid": "Definitionen giltig",
        "definitionValidWarnings": "Definitionen giltig med varningar",
        "delete": "Ta bort",
        "deleteConfirm": "Ta bort {{name}}?",
        "downloadSecrets": "Ladda ned secrets.yaml",
        "duplicate": "Duplicera",
        "edit": "Redigera",
        "editModule": "Redigera ESPHome-modul",
        "empty": "Inga maskinvarumoduler än. Lägg till en Relä-, Tillståndskontroll-, Larmpanel- eller Behörighetsläsare-modul för att generera den första ESPHome-YAML:en.",
        "expandedHint": "Utvidgad vy av den aktuella kopplingsförhandsvisningen.",
        "generate": "Generera",
        "generatedSecrets": "Genererad secrets.yaml",
        "generatedSecretsHelp": "Den här filen innehåller klartextvärdena för de hemlighetsnamn som huvud-YAML:en refererar till. Lägg in dessa poster i ESPHomes secrets.yaml eller slå ihop dem med en befintlig fil.",
        "intro": "Bygg YAML för Home Alarm-maskinvara från sparade moduldefinitioner. Generering av Relä, Tillståndskontroll, Larmpanel och Behörighetsläsare delar det här byggarflödet.",
        "moduleDeleted": "Modulen borttagen.",
        "moduleLabel": "Modeletikett",
        "moduleLabelHelp": "Sparat byggarnamn som visas i den här panelen; det styr också standardvärdena för det vänliga namnet, sluggen och hemlighetsnamnen.",
        "moduleType": "Modultyp",
        "moduleTypeHelp": "Välj maskinvarans roll. Relä, Tillståndskontroll, Larmpanel och Behörighetsläsare använder samma byggarflöde, men visar bara matchande kontroller.",
        "needsConfiguration": "Behöver konfigureras",
        "noYamlUntilValid": "Ingen YAML visas förrän valideringen lyckas. ESPHome-kompilering sker fortfarande utanför Home Assistant.",
        "notValidated": "Inte validerad",
        "save": "Spara",
        "saving": "Sparar…",
        "scaffold": "Skelett",
        "scaffoldOnly": "YAML-generering är endast ett skelett för den här typen i v1.",
        "toolbarHint": "Den här byggaren validerar konfigurationen och den genererade strukturen, men kompilerar inte ESPHome i Home Assistant.",
        "validate": "Validera",
        "validationBlocked": "Definitionsvalideringen blockerade genereringen.",
        "validationPassed": "Definitionsvalideringen lyckades. Validering och kompilering med ESPHome CLI är separata kontroller.",
        "validationWarnings": "Definitionsvalideringen lyckades med varningar. Validering och kompilering med ESPHome CLI är separata kontroller.",
        "wiringPreview": "Kopplingsförhandsvisning",
        "zoomTip": "Tips: webbläsarens zoom eller nypzoom fungerar bra här för att granska täta ledningsdragningar.",
        "guidelineTitle": "Genererad YAML är en utgångspunkt",
        "guidelineNotice": "Den fungerar som den genereras, men se den som en riktlinje och anpassa den till din egen maskinvara och dina behov. Det verkliga värdet ligger i ESPHome-hanterarens protokoll: den hittar varje ESPHome-enhet som behåller nodprefixet och sin rolls tjänstenamn och fält, håller den synkad med larmet, kontrollerar dess anslutning och för dess kommandon genom RUBISE:s vanliga säkerhetskontroller. Hjälpen listar varje tjänst."
      },
      "ui": {
        "actionButtons": "Åtgärdsknappar",
        "activeBuzzer": "Aktiv summer",
        "activeBuzzerSounder": "Aktiv summer / piezo-signalgivare",
        "advanced": "Avancerat",
        "advancedPathBoardsNotListed": "Avancerad väg för kort som inte finns i listan ovan. Ange det exakta ESPHome-kort-ID:t.",
        "alarmPanelWiringGuide": "Kopplingsguide för larmpanelen",
        "alarmPanelWiringPreview": "Förhandsvisning av larmpanelens koppling",
        "allListedLevelsEmittedExactly": "Alla listade nivåer skickas ut exakt som de är valda. NONE stänger av firmware-loggarna; DEBUG, VERBOSE och VERY_VERBOSE aktiverar även seriell UART-loggning på 115200 baud.",
        "allowedControlledBenchSetupBut": "Tillåtet för en kontrollerad testinstallation, men starkt avrått, eftersom vem som helst i närheten kan ansluta till reservåtkomstpunkten så länge den är aktiv.",
        "allowedControlledBenchSetupBut2": "Tillåtet för en kontrollerad testinstallation, men starkt avrått.",
        "alwaysRequirePinLocally": "Kräv alltid PIN lokalt",
        "anyInputCapableGpioChoose": "Valfri GPIO som klarar inmatning. Anslut den här ESP32-stiften till TX-kontakten på fingeravtrycksmodulen.",
        "anyOutputCapableGpioChoose": "Valfri GPIO som klarar utmatning. Anslut den här ESP32-stiften till RX-kontakten på fingeravtrycksmodulen.",
        "apiEncryptionKeyCopied": "API-krypteringsnyckeln kopierades.",
        "apiEncryptionKeyGeneratedSave": "API-krypteringsnyckeln skapades. Spara modulen så att den finns kvar i den här YAML-filen.",
        "apiEncryptionKeyValue": "Värde för API-krypteringsnyckel",
        "apiSecretName": "Namn på API-hemligheten",
        "arduinoDefaultAlarmPanelCredential": "Arduino är standard för byggen av larmpanel, behörighetsläsare och statuskontroll, men du kan ändra det om du behöver prova ett annat ramverk.",
        "armingRepeatInterval": "Upprepningsintervall vid påslagning",
        "assignManagedSensor": "tilldela en hanterad sensor",
        "backendStillValidatesEveryCommand": "Backend validerar fortfarande varje kommando; det här alternativet styr bara när den fysiska panelen ber om bekräftelse lokalt.",
        "backlightGpio": "GPIO för bakgrundsbelysning",
        "base64Hint": "ESPHome förväntar sig ett base64-värde som skapats från 32 slumpmässiga byte.",
        "beepDuringArmingCountdown": "Pip under nedräkningen vid påslagning",
        "beepDuringTrigger": "Pip vid utlösning",
        "beepSensorEvents": "Pip vid sensorhändelser",
        "beepStateChanges": "Pip vid statusändringar",
        "bindEachLed": "Tilldela varje LED-utgång till en hanterad RUBISE-sensor. Det ersätter den äldre fasta namngivningen {{first}}, {{second}} osv.",
        "blueLed": "Blå LED",
        "boardIdHint": "Välj ESPHome-kort-ID separat från ramverket. Reläet använder ESP-IDF som standard; larmpanel, behörighetsläsare och statuskontroll använder Arduino.",
        "boardPreset": "Kortförval",
        "boardSpiDefaults": "Använd kortets standardvärden för SPI",
        "builderGeneratesEsphomeMatrixKeypad": "Generatorn skapar ESPHomes matrix_keypad plus key_collector. Om en tryckning på 2 ger 4, eller A ger *, är rad- och kolumnkopplingen omvänd.",
        "buzzerBeepDuration": "Längd på summerpip",
        "buzzerSignalGpio": "GPIO för summersignal",
        "buzzerVoltage": "Summerspänning",
        "chooseHomeAlarmManagedSensor": "Välj den hanterade RUBISE-sensor som ska tända den här LED:n.",
        "clearGpios": "Rensa GPIO",
        "clockFormat": "Klockformat",
        "colorTag": "Färgetikett",
        "columnsFirst": "kolumner först",
        "columnsFirst2": "Kolumner först",
        "commandFeedbackWakeDuration": "Vaktid efter ett kommando",
        "commonAnodeShownFourthLed": "Gemensam anod visas bara som den fjärde LED-stiften. Matnings- och gemensam koppling dras avsiktligt inte.",
        "commonCathodeShownFourthLed": "Gemensam katod visas bara som den fjärde LED-stiften. Jord- och gemensam koppling dras avsiktligt inte.",
        "compactDashboardLayoutEnabledLarger": "Den kompakta panellayouten är aktiv för större sensorgrupper.",
        "connectPn532Sck": "Anslut till SCK på PN532.",
        "connectorOrder": "Kontaktordning",
        "connectorOrderCurrently": "Nuvarande kontaktordning är {{order}}.",
        "connectorOrderPreviewNote": "Kontaktordning: {{order}} · Förhandsvisningen använder generatorns aktuella GPIO-val.",
        "connectorShort": "Kontakt: {{order}}",
        "controlsSmallClockShownGenerated": "Styr den lilla klockan som visas på de genererade larmpanelernas skärmar.",
        "copied": "Kopierat!",
        "copy": "Kopiera",
        "copyFailedSelectTextCopy": "Kopieringen misslyckades. Markera texten och kopiera den manuellt.",
        "credentialOutput": "Utgång för behörigheter",
        "credentials": "Behörigheter",
        "currentlyDisabled": "för närvarande inaktiverad",
        "customBoardHasNoKnown": "Det här anpassade kortet har inga kända SPI-standardvärden. Välj alla tre busstiftena.",
        "customSpiStored": "De anpassade SPI-busstiften sparas i den här panelens definition.",
        "dedicatedPn532ChipSelectPin": "Dedikerad chip select-stift för PN532.",
        "defaultBackendBehaviorRequiresPin": "Som standard kräver backend en PIN för att larma av, om inte RUBISE är konfigurerat annorlunda.",
        "defaultOneBeepPerSecond": "Som standard hörs ett pip per sekund medan panelen väntar eller larmar på.",
        "defaultPathLowCurrentActive": "Standardväg för aktiva summrar med låg strömförbrukning som kan drivas direkt från en 3,3 V GPIO.",
        "definitionValidationFoundIssues": "Valideringen av definitionen hittade problem.",
        "definitionValidationPassed": "Valideringen av definitionen lyckades.",
        "deviceSlug": "Enhetens slug",
        "disabled": "inaktiverad",
        "disabledBecauseSetupApOpen": "Inaktiverad eftersom installationsåtkomstpunkten är öppen.",
        "discreteLedCount": "Antal enskilda LED",
        "display": "Skärm",
        "displayBacklight": "Skärmens bakgrundsbelysning",
        "displayDisabled": "Skärmen är inaktiverad",
        "displayI2cAddress": "Skärmens I2C-adress",
        "displayPreset": "Skärmförval",
        "displayReset": "Skärmåterställning",
        "displayUpdateInterval": "Uppdateringsintervall för skärmen",
        "displayedHomeAssistantUsedFallback": "Visas i Home Assistant och används för namnet på reservåtkomstpunkten för installation.",
        "displayedHomeAssistantUsedSetup": "Visas i Home Assistant och används för etiketten på installationsåtkomstpunkten.",
        "eachLedSlotBindsOne": "Varje LED-plats kopplas till en hanterad sensor. Flera LED kan vara tända samtidigt.",
        "editMs": "Redigera i ms",
        "editSeconds": "Redigera i sekunder",
        "effectiveMatrixMapping": "Faktisk matriskoppling",
        "enableActiveBuzzerSounder": "Aktivera aktiv summer / piezo-signalgivare",
        "enableAs608GrowFingerprintReader": "Aktivera fingeravtrycksläsare AS608 / Grow",
        "enableMatrixKeypad": "Aktivera matrisknappsats",
        "enablePhysicalActionButtons": "Aktivera fysiska åtgärdsknappar",
        "enablePn532NfcReaderSpi": "Aktivera NFC-läsare PN532 (SPI)",
        "enabledDefaultPanelSoundsAlive": "Aktiverad som standard så att panelen hörs när ett larm utlöses.",
        "enabledLedChannels": "Aktiverade LED-kanaler",
        "enablesDetailedFingerprintComponentMessages": "Aktiverar utförliga meddelanden från fingeravtryckskomponenten när loggnivån är DEBUG eller mer utförlig. Den valda loggnivån gäller fortfarande, och GPIO1/GPIO3 förblir reserverade när läsaren använder dem.",
        "encryptedApiKeyEsphome2026": "Krypterad med API-nyckeln (ESPHome 2026.9 eller senare)",
        "esp32ControllerOutputPn532Mosi": "Utgång från ESP32-styrenheten till MOSI på PN532.",
        "espIdfDefaultRelayBuilds": "ESP-IDF är standard för relä-byggen.",
        "espIdfDefaultsCanVery": "Standardvärdena i ESP-IDF kan vara för korta för en OLED-koppling på gränsen. Använd 10 ms eller 13 ms när skärmen svarar med NACK eller ger tillfälliga fel.",
        "esphomeApiEncryptionExpectsBase64": "ESPHomes API-kryptering kräver base64 som skapats från exakt 32 slumpmässiga byte.",
        "esphomeDefault50khz": "ESPHome-standard (50 kHz)",
        "esphomeDeviceBuilderOlderThan": "Använd detta bara om din ESPHome Device Builder är äldre än 2026.9 och inte känner till OTA-kryptering. Lösenordet autentiserar uppdateringar, men firmware skickas okrypterad, och ESPHome 2026.9+ varnar för att det slösar flash och RAM. En enhet som redan kör krypterad firmware behöver en installation från en builder 2026.9+ i det här läget (eller flashning via USB) innan en äldre builder kan uppdatera den.",
        "esphomeFrameworkDefault": "ESPHome-/ramverksstandard",
        "esphomeManagerCompatibility": "Kompatibilitet med ESPHome Manager",
        "esphomeNodeNameHaService": "ESPHome-nodens namn. HA-tjänstens prefix använder understreck i stället för bindestreck.",
        "esphomeNodeNameKeepLowercase": "ESPHome-nodens namn. Skriv det med gemener och bindestreck.",
        "esphomeNodeNameLowercaseLetters": "ESPHome-nodens namn. Använd gemener, siffror och bindestreck.",
        "esphomeReportsDisplayCommunicationFailed": "Om ESPHome rapporterar att kommunikationen med skärmen misslyckades, börja med standardvärdet eller 50 kHz, bekräfta adressen i loggen från I2C-skanningen och kontrollera sedan SDA/SCL-kopplingen och pull-up-motstånden.",
        "esphomeSecretsYamlReferences": "Använd ESPHomes secrets.yaml-referenser",
        "expandPreview": "Expandera förhandsvisningen",
        "expandTimingLedBehaviorControls": "Expandera för att se kontrollerna för LED-timing och beteende. De är dolda som standard för att hålla den vanligaste kopplingen överskådlig.",
        "expandedViewDisplayBusPer": "Expanderad vy för skärmbussen och LED-utgångarna per sensor.",
        "expandedViewEsp32RelayBoard": "Expanderad vy för ESP32-relékortet och kopplingen av RF-mottagaren.",
        "expandedViewKeypadDisplayLeds": "Expanderad vy för knappsats, skärm, LED, summer och dragning av valfria moduler.",
        "fingerprintReader": "Fingeravtrycksläsare",
        "fingerprintSensing": "Fingeravtrycksavkänning",
        "fingerprintStartupDiagnostics": "Startdiagnostik för fingeravtryck",
        "fingerprintUartBaudRate": "UART-baudhastighet för fingeravtrycksläsaren",
        "fingerprintWorkflow": "Fingeravtrycksflödet ”{{action}}” öppnades. Granska den genererade firmware innan du installerar den.",
        "fingerprintWorkflowStage": "Fingeravtrycksflödet ”{{action}}” öppnades för steg {{stage}}. Granska, ladda ner och installera det markerade firmware-steget.",
        "firmwareUpdatesApiEncryptionKey": "Firmware-uppdateringar använder API-krypteringsnyckeln, så överföringen är krypterad och inget separat OTA-lösenord behövs. Kräver ESPHome Device Builder 2026.9 eller senare. Om enheten fortfarande kör firmware byggd med en ESPHome äldre än 2026.9 skickar buildern ingen krypterad uppdatering till den: installera en gång i äldre läge från en builder 2026.9+ och växla sedan tillbaka till normalt läge.",
        "firstKeypadWiresInterpretedColumns": "De första knappsatstrådarna läses som kolumner, resten som rader.",
        "firstKeypadWiresInterpretedRows": "De första knappsatstrådarna läses som rader, resten som kolumner.",
        "followRubiseBackendPolicy": "Följ RUBISE backend-policy",
        "framework": "Ramverk",
        "friendlyDeviceName": "Enhetens visningsnamn",
        "future": "framtida",
        "generatedPanelServicesMatchAlarm": "De genererade paneltjänsterna motsvarar rollen alarm_panel: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update och de utgående anropen arm/disarm/keypad_intent. Larmpaneler använder Home Assistants ESPHome API-tjänster, inte MQTT.",
        "generatedServicesMatchCredentialReader": "De genererade tjänsterna motsvarar rollen credential_reader: den kanoniska ingången credential_scan plus relaterade tjänster för läsarens återkoppling, registrering, identifiering och status. Den här enheten exponerar aldrig kommandon för att larma på eller av och godkänner aldrig behörigheter lokalt.",
        "generationBlockedValidation": "Genereringen blockerades av valideringen.",
        "genericSensorType": "allmän",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 är den rekommenderade standarden för de vanliga ESP32-relä-byggena. Stift över GPIO39 visas för planering men blockeras av valideringen för ESP32.",
        "gpioAssignments": "GPIO-tilldelningar",
        "gpioNumber": "GPIO-nummer",
        "greenLed": "Grön LED",
        "ground3v3OtherCommonReturn": "Jord, 3V3 och andra gemensamma returer utelämnas avsiktligt för att hålla dragningen läsbar.",
        "groundReturnShownPinoutRouted": "Jord/retur visas bara i stiftlayouten. Den dragna förhandsvisningen ritar bara signalvägen.",
        "howLongDisplayStaysAwake": "Hur länge skärmen förblir aktiv efter en statusändring eller en återanslutning.",
        "howLongEachSensorLed": "Hur länge varje sensor-LED förblir tänd efter aktivitet.",
        "howLongPairingSuccessDuplicate": "Hur länge meddelandena om lyckad, dubblerad eller misslyckad ihopparning förblir synliga.",
        "howLongSensorActivityStays": "Hur länge sensoraktivitet förblir synlig på skärmen.",
        "howLongStartupScreenStays": "Hur länge startskärmen förblir synlig efter att strömmen slagits på.",
        "howLongStartupStatusLed": "Hur länge startstatus och LED-självtest förblir aktiva efter att strömmen slagits på.",
        "howManyPerSensorLeds": "Hur många LED per sensor den här panelen ska driva.",
        "i2cAddress": "I2C-adress",
        "i2cBusSpeed": "I2C-busshastighet",
        "i2cDisplayHeader": "I2C-skärmens rubrik",
        "i2cTimeout": "I2C-tidsgräns",
        "inputFeedbackWakeDuration": "Vaktid efter en inmatning",
        "integratedHomeAlarmRfBridge": "Inbyggd RUBISE RF Bridge",
        "keep0DoNotWant": "Lämna 0 om heartbeat-trafik inte ska väcka panelens skärm.",
        "keypad": "Knappsats",
        "keypadConnectorStatus": "Knappsatsens kontaktordning är inställd på {{order}}. Faktiska rader: {{rows}}. Faktiska kolumner: {{columns}}.",
        "keypadDisabled": "Knappsatsen är inaktiverad",
        "keypadRecommendedDefaults": "Rekommenderade standardvärden: A = Larma på hemma, B = Larma på borta, C = Rensa inmatning, D = Larma av. Tangenten # kan bekräfta avlarmning och tangenten * kan rensa den inskrivna PIN-koden.",
        "keypadSize": "Knappsatsens storlek",
        "keypadTransposedHint": "Om tangenterna verkar omkastade, ändra omkopplaren för kontaktordning ovan i stället för att skriva om varje stift för hand.",
        "keypadWithSize": "{{size}}-knappsats",
        "label": "Etikett",
        "ledCommandDuration": "Längd på LED vid kommando",
        "ledCommandFeedback": "LED vid kommandokvittens",
        "ledDuringPairing": "LED vid ihopparning",
        "ledHeartbeatDuration": "Längd på LED-heartbeat",
        "ledHoldDuration": "LED-hålltid",
        "ledPairingResult": "LED vid ihopparningsresultat",
        "ledSelfTestDuration": "Längd på LED-självtest",
        "ledSensorEventDuration": "Längd på LED vid sensorhändelse",
        "ledSensorEvents": "LED vid sensorhändelser",
        "ledSlotCount": "Antal LED-platser",
        "ledStartupSelfTest": "LED-självtest vid start",
        "ledStateHeartbeat": "LED vid status-heartbeat",
        "ledStateUpdates": "LED vid statusuppdateringar",
        "ledTriggeredAlarm": "LED vid utlöst larm",
        "ledType": "LED-typ",
        "leds": "LED",
        "legacyOtaPasswordEsphomeDevice": "Gammalt OTA-lösenord (ESPHome Device Builder äldre än 2026.9)",
        "lengthEachOffBeepPulse": "Längd på varje pip.",
        "loggerLevel": "Loggnivå",
        "lowCurrent33vActive": "Aktiva 3,3 V-summrar med låg strömförbrukning kan ofta drivas direkt från en ESP32-GPIO, men kontrollera strömförbrukningen först.",
        "lowerValuesMakeKeypadPresses": "Lägre värden gör att knapptryckningar syns snabbare på skärmen, till priset av fler omritningar.",
        "lowerValuesRedrawOledMore": "Lägre värden ritar om OLED oftare och visar ändringar tidigare.",
        "managedSensor": "Hanterad sensor",
        "managedSensorLabelsComeHome": "Etiketterna på hanterade sensorer kommer från RUBISE. Matning och jord utelämnas för att hålla signalvägen läsbar.",
        "managedSensorLedMap": "LED-karta för hanterade sensorer",
        "manualBoardId": "Manuellt kort-ID",
        "mapsOneGpioOutputOne": "Koppla en GPIO-utgång till en aktivitetsindikator för en hanterad sensor.",
        "matrixColumns": "Kolumner: {{pins}}",
        "matrixRows": "Rader: {{pins}}",
        "milliseconds": "Millisekunder",
        "moduleDuplicated": "Modulen duplicerades.",
        "moduleSaved": "Modulen sparades.",
        "mostGrowCompatibleReaders57600": "De flesta Grow-kompatibla läsare använder 57600. Ändra det bara om läsarens dokumentation anger en annan hastighet.",
        "mostSmallOleds0x3cTry": "De flesta små OLED använder 0x3C; prova 0x3D om panelen inte svarar.",
        "mustLeast8CharactersUsed": "Måste vara minst 8 tecken om det används.",
        "n100khzStandardMode": "100 kHz – standardläge",
        "n10khzConservativeOledDefault": "10 kHz – försiktigt värde för OLED",
        "n10khzTroubleshootingLongWires": "10 kHz – felsökning / långa ledningar",
        "n10msRecommendedEspIdfOled": "10 ms – rekommenderas för felsökning av OLED med ESP-IDF",
        "n13msEspIdfMaximum": "13 ms – ESP-IDF-maximum",
        "n1Led": "1 LED",
        "n2Leds": "2 LED",
        "n33vActiveBuzzer": "Aktiv 3,3 V-summer",
        "n33vActiveBuzzerDirect": "Aktiv 3,3 V-summer · direkt GPIO möjlig vid låg ström",
        "n3Leds": "3 LED",
        "n3x3KeypadsCanCollectDigits": "3x3-knappsatser kan bara samla in siffrorna 1–9. Lägg till åtgärdsknappar för kommandona att larma på och av.",
        "n433MhzRfReceiver": "433 MHz RF-mottagare",
        "n50khzConservative": "50 kHz – försiktig",
        "n50khzModerate": "50 kHz – måttlig",
        "n50msArduinoStyleForgivingTimeout": "50 ms – generös tidsgräns i Arduino-stil",
        "n5vActiveBuzzer": "Aktiv 5 V-summer",
        "n5vActiveBuzzerDriverTransistor": "Aktiv 5 V-summer · drivsteg eller transistor krävs",
        "n5vActiveBuzzersShouldDriven": "Aktiva 5 V-summrar bör drivas via en transistor eller ett drivsteg, inte direkt från ESP32-stiftet.",
        "noBoardSelected": "Inget kort valt",
        "noManagedSensorsAvailableYet": "Det finns inga hanterade sensorer ännu. Lägg först till dem i området Sensorer/Enheter och kom sedan tillbaka hit för att tilldela dem till LED-platser.",
        "noOutgoingServices": "inga utgående tjänster",
        "noTagGeneric": "Ingen tagg / allmän",
        "none": "ingen",
        "normalizedEsphome": "normaliserat i ESPHome",
        "notUsed": "Används inte",
        "offDefaultBecauseStateChanges": "Av som standard, eftersom statusändringar oftast redan syns på skärmen.",
        "offDefaultKeepNormalActivity": "Av som standard så att normal aktivitet förblir tyst.",
        "oledDisplay": "OLED-skärm",
        "oneTwoThreeChannelsDepending": "Använd en, två eller tre kanaler beroende på hur många LED-färger du faktiskt har kopplat in.",
        "openSectionTuneDisplayWording": "Öppna det här avsnittet för att justera skärmtexterna vid start, vid sensorhändelser, i larmöverlägg och vid ihopparning.",
        "openSectionTuneTextPrinted": "Öppna det här avsnittet för att justera texten som visas på panelens skärm. Varje grupp nedan styr ett olika ögonblick i panelens upplevelse.",
        "openSetupApWithoutPassword": "Öppna installationsåtkomstpunkten utan lösenord",
        "optionalBacklightControlTftPresets": "Valfri styrning av bakgrundsbelysningen för TFT-förvalen.",
        "optionalConnectReaderPinExplicitly": "Valfritt. Anslut bara till ett stift på läsaren som uttryckligen är märkt WAKEUP, TOUCH eller fingerdetektering; lämna annars tomt.",
        "optionalModules": "Valfria moduler",
        "optionalOledsRequiredSomeTft": "Valfritt för OLED; krävs av vissa TFT-förval.",
        "optionalResetLineDisplaysExpose": "Valfri återställningslinje för skärmar som har en.",
        "optionalTftBacklightControl": "Valfri styrning av TFT-bakgrundsbelysningen.",
        "otaPasswordValue": "Värde för OTA-lösenord",
        "otaSecretName": "Namn på OTA-hemligheten",
        "otaUpdateSecurity": "Säkerhet för OTA-uppdateringar",
        "outputStaysConfiguredHoldTime": "Den här utgången förblir aktiv under den inställda hålltiden när den tillhörande sensorn rapporterar aktivitet.",
        "pairingResultWakeDuration": "Vaktid efter ihopparningsresultatet",
        "pathDesignedActiveBuzzersBuilt": "Den här vägen är avsedd för aktiva summrar med inbyggd oscillator. ESP32 slår bara på och av summern för att skapa larmpippen.",
        "pinMaxLength": "Maximal PIN-längd",
        "pinPolicyArming": "PIN-policy för påslagning",
        "pinPolicyDisarming": "PIN-policy för avlarmning",
        "pinoutPreview13Discrete": "Förhandsvisning av stiftlayout för 1–3 enskilda LED",
        "pinsColumnsThenRows": "Stift 1–{{count}} behandlas som kolumner, därefter stift {{start}}–{{end}} som rader.",
        "pinsColumnsThenRows_one": "Stift 1–{{count}} behandlas som kolumner, därefter stift {{start}}–{{end}} som rader.",
        "pinsRowsThenColumns": "Stift 1–{{count}} behandlas som rader, därefter stift {{start}}–{{end}} som kolumner.",
        "pinsRowsThenColumns_one": "Stift 1–{{count}} behandlas som rader, därefter stift {{start}}–{{end}} som kolumner.",
        "pn532Cs": "PN532 CS",
        "pn532GndGround": "PN532 GND -> Jord",
        "pn532OutputEsp32ControllerInput": "PN532-utgång till ESP32-styrenhetens ingång.",
        "pn532SpiClock": "PN532 SPI-klocka",
        "pn532SpiWiring": "PN532 SPI-koppling",
        "pn532Vcc3v3VerifyBoard": "PN532 VCC -> 3V3 (kontrollera ditt kort)",
        "presetsLimitedVerifiedEsphomeDriver": "Förvalen begränsas till verifierade drivrutins-/busskombinationer i ESPHome, inte till allmänna handelsnamn.",
        "previewShowsCurrentDisplayBus": "Förhandsvisningen visar den aktuella kopplingen av skärmbussen och kartan över LED-platser som kopplats till hanterade RUBISE-sensorer.",
        "previewShowsPhysicalReceiverWiring": "Förhandsvisningen visar bara mottagarens fysiska koppling.",
        "quickVisualCheckBeforeSaving": "En snabb visuell kontroll innan du sparar eller flashar. Visar den aktuella stiftplanen, kontaktordningen och valfria moduler.",
        "rc522GndGround": "RC522 GND -> Jord",
        "rc522ResetNotConnected": "RC522 RESET -> Ej ansluten",
        "rc522Vcc3v3": "RC522 VCC -> endast 3V3",
        "readsIso14443NfcTags": "Läser NFC-taggar enligt ISO 14443-A och skickar varje UID till RUBISE behörighetshanterare.",
        "recommendedAlternativeRc522Rc522Pn532": "Rekommenderat alternativ till RC522. RC522 och PN532 utesluter varandra i samma paneldefinition.",
        "recommendedDefaultGpio4DataCommon": "Rekommenderad standard: använd GPIO4 för DATA på de vanliga ESP32-relä-byggena. Förhandsvisningen följer generatorns aktuella val.",
        "recommendedGpios": "Använd rekommenderade GPIO",
        "recommendedGpiosMirrorKnownGood": "De rekommenderade GPIO speglar det beprövade upplägget från den tidigare styrenheten. Justera dem om din koppling skiljer sig.",
        "recommendedGpiosPreselectedWorkingBaseline": "De rekommenderade GPIO är förvalda för en fungerande utgångspunkt. Ändra vilken som helst för att passa din koppling.",
        "recommendedHomeAssistantAllowsAction": "Rekommenderas. När Home Assistant tillåter en åtgärd utan PIN, kräv ett tryck på # innan den skickas för att undvika oavsiktlig aktivering.",
        "redLed": "Röd LED",
        "relayConnectionCaption": "Förhandsvisningen visar bara mottagarens fysiska anslutning: DATA -> {{pin}}, plus 3V3 och GND.",
        "relayManagerCompat": "Genererade relä-skurar skickas via {{burst}}, noden anmäler sig med {{ping}} och reläet exponerar {{outgoing}} för den hanterardrivna synkroniseringen. Aktuell rollprofil för reläet: inkommande {{incoming}}.",
        "relayV3SendsRawRf": "Reläet skickar råa RF-skurar via den hanterade vägen i den inbyggda RF Bridge.",
        "relayV3WorkflowOpenedRegenerate": "Enhetens fil är öppen. Generera den igen, granska den och flasha enheten själv.",
        "relayWiringGuide": "Kopplingsguide för reläet",
        "relayWiringPreview": "Förhandsvisning av reläets koppling",
        "requireConfirmationPinFreeActions": "Kräv bekräftelse för åtgärder utan PIN",
        "resolvedSpiBus": "SPI-bussen löstes: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "RF-skur mottagen",
        "rfBurstTarget": "Mål för RF-skuren",
        "rfReceiverGpio": "GPIO för RF-mottagare",
        "routingLegend": "Teckenförklaring för dragningen",
        "rowsFirst": "rader först",
        "rowsFirst2": "Rader först",
        "rubisePanelSetting": "Använd RUBISE-panelens inställning",
        "saveBeforeGenerating": "Spara modulen innan du genererar YAML så att den ombytta kopplingen exporteras.",
        "savedModuleUsedOptionalSecrets": "Sparas med den här modulen och används i den valfria förhandsvisningen av secrets.yaml.",
        "savedModuleWrittenDirectlyMain": "Sparas med den här modulen och skrivs direkt i huvud-YAML.",
        "screenText": "Text på skärmen",
        "seconds": "Sekunder",
        "secretsModeExplainer": "Läget secrets.yaml håller enhetens huvud-YAML ren och refererar till namn som lagras i ESPHomes secrets.yaml. Det vanliga läget skriver de verkliga värdena för nycklar och lösenord direkt i den genererade YAML-filen.",
        "secretsModeKeepsMainYaml": "Hemlighetsläget håller huvud-YAML ren och kan generera en motsvarande förhandsvisning av secrets.yaml. Det vanliga läget skriver de känsliga värdena direkt i enhetens YAML.",
        "secretsYamlKeyFallbackProvisioning": "Nyckeln i secrets.yaml för lösenordet till reservåtkomstpunkten för installation. ESPHome-/WPA-lösenord måste vara minst 8 tecken.",
        "secretsYamlKeyUsedEsphome": "Nyckeln i secrets.yaml som ESPHome använder för API-kryptering.",
        "secretsYamlKeyUsedLegacy": "Nyckeln i secrets.yaml som används för det gamla OTA-lösenordet i ESPHome.",
        "selectGpio": "Välj GPIO",
        "selectManagedSensor": "Välj hanterad sensor",
        "sendWithoutPin": "Skicka utan PIN",
        "sensorEventRepeatInterval": "Upprepningsintervall för sensorhändelser",
        "sensorEventWakeDuration": "Vaktid per sensorhändelse",
        "sensorLeds": "Sensor-LED",
        "sensorOfType": "Sensor av typen {{type}}",
        "sensorWakeDuration": "Vaktid per sensor",
        "sentUpstreamHomeAlarm": "skickat till RUBISE",
        "setHardwareSwitchesJumpersSpi": "Ställ hårdvarubrytare/jumprar i SPI-läge innan du slår på strömmen",
        "setPn532BoardSwitchesJumpers": "Ställ brytarna eller jumprarna på PN532-kortet i SPI-läge innan du slår på strömmen. Följ spänningskraven som är tryckta på just din modul.",
        "setupApPasswordValue": "Värde för installationsåtkomstpunktens lösenord",
        "setupApSecretName": "Namn på installationsåtkomstpunktens hemlighet",
        "setupApSecurity": "Säkerhet för installationsåtkomstpunkten",
        "shownHomeAssistantUsedSetup": "Visas i Home Assistant och används för namnet på installationsåtkomstpunkten.",
        "showsTimeAlarmStateMost": "Visar klockslag, larmstatus och senaste aktivitet för en hanterad sensor.",
        "signalFlow": "Signalflöde",
        "singleColumnLayoutShownSmaller": "Layouten med en kolumn visas för mindre sensorgrupper.",
        "singleLedsShownStandardTwo": "Enskilda LED visas som standardkomponenter med två stift. Matnings- och gemensamma returer visas bara i stiftlayouten och dras inte.",
        "spiDisplayHeader": "Rubrik för SPI-skärm",
        "startupMessageDuration": "Längd på startmeddelandet",
        "startupScreenDuration": "Längd på startskärmen",
        "stateChangeRepeatInterval": "Upprepningsintervall för statusändringar",
        "stateCheckerCaption": "Statuskontrollen kopplar varje LED-plats till en hanterad RUBISE-sensor, så att panelen på enheten speglar sensorhanterarens verkliga ID:n i stället för fasta namn.",
        "stateCheckerReusesVerifiedDisplay": "Statuskontrollen återanvänder larmpanelens lista över verifierade skärmförval, men här genereras bara skärm- och utgångsfunktionerna.",
        "stateCheckerUsesManagedSensor": "Statuskontrollen använder ID:n för hanterade RUBISE-sensorer. Tilldela sensorerna i den här generatorn i stället för att fastlåsa sensor_1, sensor_2 osv.",
        "stateCheckerWiringGuide": "Kopplingsguide för statuskontrollen",
        "stateCheckerWiringPreview": "Förhandsvisning av statuskontrollens koppling",
        "stateHeartbeatWakeDuration": "Vaktid per status-heartbeat",
        "stateUpdateWakeDuration": "Vaktid per statusuppdatering",
        "stateWakeDuration": "Vaktid per status",
        "switchBetweenSecondsMillisecondsEditing": "Växla mellan sekunder och millisekunder när du redigerar tider för skärm och LED.",
        "taggedBlue": "Märkt blå",
        "taggedGreen": "Märkt grön",
        "taggedRed": "Märkt röd",
        "theseLabelsFeedStraightGenerated": "De här etiketterna matar direkt den genererade skärm-lambdan, så du kan ändra paneltexterna utan att redigera YAML för hand efter exporten.",
        "theseLabelsFeedStraightGenerated2": "De här etiketterna matar direkt den genererade skärm-lambdan för statuskontrollen, så du kan anpassa paneltexterna utan att redigera YAML för hand efter exporten.",
        "timingEditorUnits": "Enheter i tidsredigeraren",
        "timingValuesStoredMillisecondsCan": "Tider lagras i millisekunder. Här kan du redigera dem i sekunder eller i råa millisekunder.",
        "timingsOptionalDisplayWordingState": "Valfria tider och skärmtexter för statuskontrollens panel.",
        "transistorDriverStage5vActive": "Använd en transistor eller ett drivsteg för aktiva 5 V-summrar. Generatorn behåller samma GPIO-logik, men hårdvaruvägen måste vara buffrad.",
        "triggerRepeatInterval": "Upprepningsintervall vid utlösning",
        "triggeredWakeDuration": "Vaktid per utlösning",
        "uartLinesCrossEsp32Tx": "UART-linjerna korsas: ESP32 TX → läsarens RX och läsarens TX → ESP32 RX. Använd gemensam jord och den spänning som den exakta läsarmodellen kräver.",
        "unassigned": "Ej tilldelad",
        "upThreeSeparateSingleColor": "Använd upp till tre oberoende enfärgade LED. Om du märker dem röd, grön och blå beter de sig som en diskret RGB-indikator.",
        "usedGenerateOptionalSecretsYaml": "Används för att generera den valfria förhandsvisningen av secrets.yaml. Måste vara minst 8 tecken om det anges.",
        "usedGenerateOptionalSecretsYaml2": "Används för att generera den valfria förhandsvisningen av secrets.yaml.",
        "usedOledDisplayBus": "Används för OLED-skärmens buss.",
        "useful3x3KeypadsPanelsDedicated": "Användbart för 3x3-knappsatser eller paneler med egna knappar för Hemma/Borta/Larma av.",
        "usesEsphomeFingerprintGrowOver": "Använder ESPHomes fingerprint_grow över UART. Registrering och autentisering hanteras centralt av behörighetshanteraren.",
        "vcc3v3GndGroundIrq": "VCC: endast 3V3 · GND: Jord · IRQ: Ej ansluten",
        "visualGuideDisplayBusSensor": "Visuell guide till skärmbussen och de sensor-LED-utgångar som för närvarande är tilldelade i generatorn.",
        "visualGuideEsp32RelayBoard": "Visuell guide till ESP32-relékortet och kopplingen av RF-mottagaren.",
        "wakeDisplayShowState": "Väck skärmen / visa status",
        "wiringBoardPins": "Stift på ditt kort",
        "wiringBoardPinsHelp": "Räkna stiften längs kortets båda kanter och välj samma antal här.",
        "wiringBuiltInScreen": "Inbyggd i kortet, inget att ansluta.",
        "wiringChoiceCaution": "{{net}}, används även av ESP32 självt",
        "wiringChoiceSwap": "{{net}}, byt med {{pin}}",
        "wiringChoosePin": "Välj ett stift",
        "wiringClear": "Ta bort bockar",
        "wiringFit": "Anpassa till fönstret",
        "wiringFixAll": "Åtgärda alla",
        "wiringFixMove": "Flytta till {{pins}}",
        "wiringFixScreen": "Använd dessa stift",
        "wiringFixUse": "Använd {{pins}}",
        "wiringGenericBoard": "RUBISE vet inte var stiften sitter på det här kortet och visar därför bara de som används. Gå efter namnen som är tryckta på kortet.",
        "wiringIntro": "Peka på en ledning, ett stift eller en del för att följa kopplingen. Bocka av varje koppling när den är gjord.",
        "wiringIssueBoot": "ESP32 kontrollerar också dessa stift vid start: {{pins}}. Om kortet inte startar när allt är anslutet, flytta en av dem till ett annat stift.",
        "wiringIssueBuiltIn": "Skärmen på det här kortet är kopplad till fasta stift, så inställningarna måste stämma: {{pins}}.",
        "wiringIssueConflict": "{{pin}} används mer än en gång: {{parts}}.",
        "wiringIssueConsole": "USB-anslutningen använder också dessa stift: {{pins}}. Uppladdning via USB kan misslyckas medan något är anslutet till dem.",
        "wiringIssueFlash": "{{pin}} hör till ESP32:s eget minne och kan inte användas.",
        "wiringIssueInputOnly": "{{pin}} kan bara läsa signaler och kan därför inte styra {{parts}}.",
        "wiringIssueMissing": "{{pin}} har inget stift ännu.",
        "wiringIssueNoPull": "{{pin}} har inget pull-motstånd inuti ESP32, så {{parts}} skulle kräva att du lägger till ett själv.",
        "wiringIssueNotOnBoard": "{{pin}} finns inte bland stiften på det här kortet.",
        "wiringIssueOctal": "Kort med extra minne (modulnamnet slutar på R8 eller R16) använder dessa stift till det: {{pins}}. Kontrollera ditt innan du ansluter något där.",
        "wiringMove": "{{pin}} sitter på {{net}}. Välj ett upplyst stift för att flytta den. Gröna stift är lediga. Orange stift är upptagna av en annan ledning, som då byter plats, eller har en andra uppgift på ESP32.",
        "wiringMoveMissing": "{{pin}} har inget stift ännu. Välj ett av de upplysta stiften.",
        "wiringMoveNone": "Inget annat stift på det här kortet passar {{pin}}.",
        "wiringMoveTo": "Flytta till",
        "wiringNeedBaseResistor": "Motstånd på 1 kΩ, för transistorn",
        "wiringNeedBreadboard": "Kopplingsdäck, eller ett kretskort att löda på",
        "wiringNeedButton": "Tryckknapp",
        "wiringNeedBuzzer3": "Aktiv summer, 3,3 V",
        "wiringNeedBuzzer5": "Aktiv summer, 5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "Motstånd på 220–330 Ω, för LED:erna",
        "wiringNeedPullResistor": "Motstånd på 10 kΩ, för stift utan inbyggt motstånd",
        "wiringNeedRgbAnode": "RGB-LED, gemensam anod",
        "wiringNeedRgbCathode": "RGB-LED, gemensam katod",
        "wiringNeedTransistor": "NPN-transistor, till exempel BC547 eller 2N2222",
        "wiringNeedUsb": "USB-kabel som även överför data, inte bara ström",
        "wiringNeedWires": "Kopplingstrådar, gärna några extra",
        "wiringNeeds": "Det här behövs",
        "wiringNoFreePin": "Det finns inget ledigt stift kvar för detta. Stäng av en del eller använd ett kort med fler stift.",
        "wiringNotConnected": "Ej ansluten",
        "wiringPinCount": "{{count}} stift",
        "wiringPlaceLeft": "Kortets vänstra kant, stift {{hole}} från antennänden",
        "wiringPlaceLeftInner": "Vänster sida, inre raden, stift {{hole}} från antennänden",
        "wiringPlaceRight": "Kortets högra kant, stift {{hole}} från antennänden",
        "wiringPlaceRightInner": "Höger sida, inre raden, stift {{hole}} från antennänden",
        "wiringPreview": "Förhandsvisning av kopplingen",
        "wiringPrint": "Skriv ut",
        "wiringPrintCheck": "Kontrollera detta innan du ansluter något",
        "wiringPrintPart": "Del",
        "wiringPrintPin": "Stift på delen",
        "wiringPrintPlace": "Var det sitter",
        "wiringPrintProblems": "Lös dessa problem innan du ansluter något",
        "wiringPrintTarget": "Ansluts till",
        "wiringPrintWires": "Anslutningar",
        "wiringProgress": "{{done}} av {{total}} anslutna",
        "wiringRail": "{{net}}-skena",
        "wiringRailHint": "En skena är en lång rad på ett kopplingsdäck, eller en liten kopplingsplint. En enda ledning från kortet matar den, och alla delar som behöver {{net}} ansluts dit.",
        "wiringRails": "Matningsskenor",
        "wiringResistor": "Motstånd på 220–330 Ω i serie med varje färg",
        "wiringSave": "Spara bild",
        "wiringStepBack": "Tillbaka",
        "wiringStepCount": "Ledning {{step}} av {{total}}",
        "wiringStepDone": "Klart, nästa",
        "wiringStepPower": "Håll kortet strömlöst medan du ansluter ledningarna.",
        "wiringStepSkip": "Hoppa över",
        "wiringSteps": "Koppla steg för steg",
        "wiringStepsFinished": "Allt är anslutet",
        "wiringStepsFinishedHelp": "Kontrollera en gång till att ingen 3V3- eller 5V-ledning vidrör GND innan du strömsätter kortet.",
        "wiringStepsLeave": "Visa allt",
        "wiringTick": "{{part}}: {{pin}} till {{target}}",
        "wiringTransistor": "Använd en NPN-transistor som BC547 eller 2N2222. Benens ordning (C, B, E) skiljer sig mellan typer, så kontrollera din.",
        "wiringUartCross": "TX och RX korsas mellan modul och kort",
        "wiringVoltageChoice": "Kontrollera din modul: vissa behöver 3,3 V, andra 5 V.",
        "wiringWhichBoard": "Ditt kort",
        "wiringWhichBoardHelp": "Kort med detta id finns i fler än ett utförande. Välj det som liknar ditt.",
        "wiringZoomIn": "Zooma in",
        "wiringZoomOut": "Zooma ut",
        "writePlainValuesYaml": "Skriv vanliga värden i YAML",
        "writtenDirectlyMainYaml": "Skrivs direkt i huvud-YAML.",
        "writtenDirectlyMainYamlMust": "Skrivs direkt i huvud-YAML. Måste vara minst 8 tecken.",
        "yamlCopied": "YAML kopierad.",
        "yamlGenerated": "YAML genererad.",
        "messages": {
          "state_checker_startup": {
            "title": "Start och vila",
            "description": "Öppnar texten som visas medan skärmen startar, väntar på klockslaget eller är frånkopplad från Home Assistant.",
            "fields": {
              "startup_title": {
                "label": "Starttitel",
                "help": "Övre rubrik som visas under start."
              },
              "startup_line1": {
                "label": "Startrad 1",
                "help": "Huvudrad vid start medan kontrollen kommer online."
              },
              "startup_line2": {
                "label": "Startrad 2",
                "help": "Sekundär startrad under rubriken."
              },
              "no_time": {
                "label": "Etikett utan tid",
                "help": "Visas när kontrollen ännu inte har en giltig klocka."
              },
              "ha_off": {
                "label": "Etikett för HA offline",
                "help": "Visas när Wi-Fi fungerar men HA:s API är offline."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Överlägg för sensorer och larm",
            "description": "Öppnar etiketterna för aktuell sensoraktivitet, reservnamnet på sensorn samt meddelandena vid påslagning och nedräkning.",
            "fields": {
              "sensor_title": {
                "label": "Titel för sensorhändelse",
                "help": "Visas så länge ett LED- eller sensorhändelseöverlägg är aktivt."
              },
              "sensor_fallback": {
                "label": "Reservnamn för sensor",
                "help": "Används när Home Assistant inte anger något sensornamn."
              },
              "alarm_fallback": {
                "label": "Reservetikett för larm",
                "help": "Reservtext om ett utlöst larm saknar sensoretikett."
              },
              "pending_title": {
                "label": "Titel vid påslagning",
                "help": "Visas medan systemet räknar ner till larmat läge."
              },
              "entry_title": {
                "label": "Titel vid ingångsfördröjning",
                "help": "Visas medan ingångsfördröjningen räknar ner och det fortfarande går att larma av."
              },
              "pending_default_mode": {
                "label": "Reservläge vid påslagning",
                "help": "Används när texten för det larmade läget saknas."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Meddelanden vid ihopparning",
            "description": "Öppnar etiketterna som används under ihopparning och för resultaten lyckad, dubblett eller misslyckad.",
            "fields": {
              "pairing_title": {
                "label": "Titel för ihopparning",
                "help": "Rubrik som visas så länge ihopparningsläget är aktivt."
              },
              "pairing_result_title": {
                "label": "Titel för ihopparningsresultat",
                "help": "Rubrik som visas när ihopparningen är klar."
              },
              "pairing_success": {
                "label": "Text vid lyckad ihopparning",
                "help": "Huvudtext som visas när ihopparningen lyckas."
              },
              "pairing_duplicate": {
                "label": "Text vid dubblerad ihopparning",
                "help": "Huvudtext som visas när sensorn redan är känd."
              },
              "pairing_fail": {
                "label": "Text vid misslyckad ihopparning",
                "help": "Huvudtext som visas när ihopparningen misslyckas."
              }
            }
          },
          "startup_idle": {
            "title": "Start och vila",
            "description": "Öppnar texten som visas medan panelen startar, väntar på klockslaget eller är overksam utan att ännu vara helt ansluten.",
            "fields": {
              "startup_title": {
                "label": "Starttitel",
                "help": "Övre rubrik som visas under startskärmen."
              },
              "startup_line1": {
                "label": "Startrad 1",
                "help": "Första huvudraden medan panelen kommer online."
              },
              "startup_line2": {
                "label": "Startrad 2",
                "help": "Sekundär rad som visas under startmeddelandet."
              },
              "no_time": {
                "label": "Etikett utan tid",
                "help": "Visas när panelen ännu inte har en giltig klocka."
              },
              "ha_off": {
                "label": "Etikett för HA offline",
                "help": "Visas när panelen har ström men Home Assistant inte är ansluten."
              }
            }
          },
          "arming_pin": {
            "title": "Påslagning och PIN-frågor",
            "description": "Öppnar texten som används för nedräkningen, beredskapen för PIN-inmatning och det lokala knappsatsflödet.",
            "fields": {
              "pending_title": {
                "label": "Titel vid påslagning",
                "help": "Rubrik som visas medan systemet räknar ner till ett larmat läge."
              },
              "entry_title": {
                "label": "Titel vid ingångsfördröjning",
                "help": "Visas medan ingångsfördröjningen räknar ner och det fortfarande går att larma av."
              },
              "pending_default_mode": {
                "label": "Reservläge vid påslagning",
                "help": "Reservtext för läget som visas när det specifika larmade läget inte är tillgängligt."
              },
              "pin_ready_title": {
                "label": "Titel för PIN klar",
                "help": "Rubrik som visas efter att siffror har matats in, när panelen väntar på en åtgärd."
              },
              "pin_ready_detail": {
                "label": "Detalj för PIN klar",
                "help": "Mindre hjälprad som visas under rubriken för PIN klar."
              },
              "action_selected_title": {
                "label": "Titel för vald åtgärd",
                "help": "Liten rubrik som visas efter att en åtgärd för att larma på eller av har valts, när panelen väntar på autentisering."
              },
              "pin_confirm_detail": {
                "label": "Bekräftelsedetalj",
                "help": "Mindre hjälprad som visas efter att en åtgärd har valts, vanligtvis med uppmaningen att skriva PIN och bekräfta med #."
              },
              "pinless_confirm_detail": {
                "label": "Bekräftelsedetalj utan PIN",
                "help": "Hjälprad som visas när en åtgärd utan PIN väntar på bekräftelse."
              },
              "cmd_pin_entry": {
                "label": "Etikett för PIN-inmatning",
                "help": "Text i kommandoöverlägget som visas medan siffror matas in."
              },
              "cmd_pin_ready": {
                "label": "Etikett för PIN klar",
                "help": "Text i kommandoöverlägget som används när knappsatsflödet rapporterar att PIN är klar."
              }
            }
          },
          "sensor_alarm": {
            "title": "Överlägg för sensorer och larm",
            "description": "Öppnar etiketterna som används när sensoraktivitet, reservlarmstatus eller allmänna kommandoöverlägg visas på skärmen.",
            "fields": {
              "sensor_title": {
                "label": "Titel för sensorhändelse",
                "help": "Rubrik som visas ovanför det aktuella sensor- eller händelseöverlägget."
              },
              "sensor_fallback": {
                "label": "Reservnamn för sensor",
                "help": "Används när inget sensornamn finns tillgängligt från Home Assistant."
              },
              "alarm_fallback": {
                "label": "Reservetikett för larm",
                "help": "Reservetikett som används när panelen behöver ett allmänt larmnamn."
              },
              "command_title": {
                "label": "Kommandotitel",
                "help": "Rubrik som visas ovanför tillfälliga kommando- eller åtgärdsmeddelanden."
              }
            }
          },
          "pairing": {
            "title": "Meddelanden vid ihopparning",
            "description": "Öppnar texten som används under ihopparningsläget och för resultaten lyckad, dubblett eller misslyckad.",
            "fields": {
              "pairing_title": {
                "label": "Titel för ihopparning",
                "help": "Rubrik som visas så länge ihopparningsläget är aktivt."
              },
              "pairing_result_title": {
                "label": "Titel för ihopparningsresultat",
                "help": "Rubrik som visas när ett ihopparningsresultat presenteras."
              },
              "pairing_success": {
                "label": "Text vid lyckad ihopparning",
                "help": "Huvudresultattext som visas vid en lyckad ihopparning."
              },
              "pairing_duplicate": {
                "label": "Text vid dubblerad ihopparning",
                "help": "Huvudresultattext som visas när sensorn redan är känd."
              },
              "pairing_fail": {
                "label": "Text vid misslyckad ihopparning",
                "help": "Huvudresultattext som visas när ihopparningen misslyckas."
              }
            }
          },
          "commands": {
            "title": "Etiketter för kommandon och åtgärder",
            "description": "Öppnar de korta etiketterna för lokal återkoppling när panelen vaknar, ansluter, tappar Wi-Fi, utför åtgärder eller läser RFID-/fingeravtryckshändelser.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Panelen är klar",
                "help": "Visas när panelen har startat och är redo."
              },
              "cmd_waiting_for_ha": {
                "label": "Väntar på HA",
                "help": "Visas medan ett kommando väntar på Home Assistant eller när API-anslutningen inte är tillgänglig."
              },
              "cmd_ha_connected": {
                "label": "HA anslutet",
                "help": "Visas när anslutningen till HA:s API har återupprättats."
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi förlorat",
                "help": "Visas när panelen förlorar Wi-Fi-anslutningen."
              },
              "cmd_cleared": {
                "label": "Inmatning rensad",
                "help": "Visas efter att åtgärden Rensa inmatning har raderat den inskrivna PIN-koden."
              },
              "cmd_disarm_first": {
                "label": "Varning: larma av först",
                "help": "Visas när man försöker larma på medan larmet är utlöst."
              },
              "cmd_arm_home": {
                "label": "Larma på hemma",
                "help": "Åtgärdsetikett som visas när panelen begär Larma på hemma."
              },
              "cmd_arm_away": {
                "label": "Larma på borta",
                "help": "Åtgärdsetikett som visas när panelen begär Larma på borta."
              },
              "cmd_arm_night": {
                "label": "Larma på natt",
                "help": "Åtgärdsetikett som visas när panelen begär Larma på natt."
              },
              "cmd_arm_vacation": {
                "label": "Larma på semester",
                "help": "Åtgärdsetikett som visas när panelen begär Larma på semester."
              },
              "cmd_arm_custom_bypass": {
                "label": "Anpassad förbikoppling",
                "help": "Åtgärdsetikett som visas när panelen begär anpassad förbikoppling."
              },
              "cmd_disarm": {
                "label": "Larma av",
                "help": "Åtgärdsetikett som visas när panelen begär Larma av."
              },
              "cmd_pairing": {
                "label": "Ihopparningsåtgärd",
                "help": "Åtgärdsetikett som visas när panelen startar ihopparning."
              },
              "cmd_no_action": {
                "label": "Ingen åtgärd",
                "help": "Visas när en tangent eller knapp avsiktligt är kopplad till att inte göra något."
              },
              "cmd_rfid_tag": {
                "label": "RFID-tagg",
                "help": "Visas när en RFID-/NFC-tagg läses."
              },
              "cmd_finger": {
                "label": "Finger skannas",
                "help": "Visas medan fingeravtrycksläsaren väntar på ett finger."
              },
              "cmd_finger_ok": {
                "label": "Fingret känns igen",
                "help": "Visas när fingeravtrycksläsaren rapporterar en lyckad matchning."
              },
              "cmd_finger_fail": {
                "label": "Fingret känns inte igen",
                "help": "Visas när fingeravtrycksläsaren rapporterar att ingen matchning finns."
              }
            }
          }
        },
        "types": {
          "relay": "ESP32 RF-mottagarbrygga som vidarebefordrar buffrade 433 MHz-skurar till Home Assistant.",
          "state_checker": "ESP32-larmaktivitetspanel med en LED per sensor och en gemensam statusskärm.",
          "alarm_panel": "ESP32-larmpanel med knappsats och skärm, med valfria knappar, RC522 och fingeravtrycksläsare.",
          "credential_reader": "Fristående ESP32 NFC-/fingeravtrycksläsare med valfri lokal statusåterkoppling."
        }
      }
    },
    "validation": {
      "required": "Obligatorisk",
      "invalid": "Ogiltig"
    },
    "dialogs": {
      "confirmDelete": "Bekräfta borttagning",
      "confirm": "Bekräfta"
    },
    "notifications": {
      "title": "Aviseringar",
      "general": {
        "label": "Allmänt",
        "shortcuts": {
          "title": "Genvägar",
          "devices": {
            "title": "Enheter",
            "description": "Granska aviseringsenheter och hur volymåsidosättning beter sig.",
            "action": "Öppna enheter"
          },
          "groups": {
            "title": "Grupper",
            "description": "Skapa och underhåll aviseringsgrupper.",
            "action": "Öppna grupper"
          },
          "rules": {
            "title": "Regler",
            "description": "Välj vem som får varje larmhändelse.",
            "action": "Öppna regler"
          },
          "escalation": {
            "title": "Eskalering",
            "description": "Kontakta extra mål om en larm- eller SOS-incident förblir olöst.",
            "action": "Öppna eskalering"
          },
          "reminder": {
            "title": "Påminnelse",
            "description": "Konfigurera påminnelseaviseringar för fortsatt utlöst larm.",
            "action": "Öppna påminnelse"
          },
          "messageEditor": {
            "title": "Meddelanderedigerare",
            "description": "Anpassa aviseringstext per språk och händelse.",
            "action": "Öppna meddelanderedigeraren"
          },
          "actionable": {
            "title": "Aviseringar med åtgärder",
            "description": "Låt betrodda mobilaviseringar erbjuda säkra larm- och SOS-åtgärder.",
            "action": "Öppna aviseringar med åtgärder"
          }
        }
      },
      "devices": {
        "label": "Enheter",
        "defaultMode": "Standardläge för aviseringar",
        "defaultModeHelp": "Används för varje aviseringstyp utan eget läge på den här enheten, inklusive Larm utlöst och Påminnelse om fortsatt utlöst larm. Ett allvarlighetsbeteende som du aldrig ändrat följer detta läge och är aldrig högljuddare.",
        "severity": {
          "warning": "Varning",
          "info": "Information",
          "critical": "Kritisk",
          "emergency": "Nödläge"
        },
        "severityBehavior": {
          "title": "Allvarlighetsbeteende",
          "description": "Välj om varje allvarlighetsgrad skickar tysta aviseringar, vibration eller ljud.",
          "osWarning": "Telefonens operativsystem kan fortfarande tillämpa sina egna ljud- och fokusregler om inte volymåsidosättning är aktiverad.",
          "resetDefaults": "Återställ standardvärden"
        },
        "volumeOverride": {
          "title": "Volymåsidosättning",
          "description": "Använd kritiska aviseringspayloads för valda allvarlighetsgrader när det gällande läget är Ljud.",
          "allow": "Tillåt åsidosättning av volym/enhet",
          "severities": "Åsidosätt allvarlighetsgrader",
          "profile": "Åsidosättningsprofil",
          "profileCritical": "Kritisk avisering",
          "profileAndroidAlarmStream": "Androids larmström",
          "profileIosCritical": "Kritiskt larm i iOS",
          "warning": "Aktivera detta bara för larmgrader som ska bryta igenom enhetens normala volymbeteende.",
          "test": "Skicka kritisk testavisering",
          "testSent": "Testavisering skickad.",
          "testFailed": "Testaviseringen misslyckades.",
          "lastTest": "Detaljer om senaste test",
          "effectiveMode": "Gällande läge",
          "overrideActive": "Åsidosättning aktiv",
          "service": "Tjänst",
          "payloadPreview": "Förhandsgranskning av payload",
          "platformUnknownChooseProfile": "Plattformen upptäcktes inte. Välj Androids larmström eller Kritiskt larm i iOS manuellt för tillförlitligt åsidosättningsbeteende."
        },
        "platform": {
          "title": "Plattform",
          "detected": "Upptäckt plattform",
          "effective": "Gällande plattform",
          "source": "Källa",
          "confidence": {
            "label": "Säkerhet",
            "high": "Hög",
            "medium": "Medel",
            "low": "Låg",
            "unknown": "Okänd"
          },
          "override": "Plattformsåsidosättning",
          "auto": "Upptäck automatiskt",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Okänd / försiktig",
          "help": "Automatisk upptäckt använder metadata från Home Assistants mobilapp när den finns. Om upptäckten är fel, välj Android eller iOS manuellt.",
          "detectedAndroidRecommendation": "Rekommenderad åsidosättningsprofil: Androids larmström.",
          "detectedIosRecommendation": "Rekommenderad åsidosättningsprofil: Kritiskt larm i iOS.",
          "unknownWarning": "Plattformen upptäcktes inte. Välj Androids larmström eller Kritiskt larm i iOS manuellt för tillförlitligt åsidosättningsbeteende.",
          "profileMismatchWarning": "Vald profil matchar inte den upptäckta plattformen. RUBISE respekterar ändå din uttryckliga profil.",
          "sources": {
            "mobile_app_device_info": "Enhetsinfo för mobilappen",
            "mobile_app_entities": "Mobilappens entiteter",
            "service_name": "Namn på aviseringstjänsten",
            "device_id": "Enhets-ID",
            "manual": "Manuell åsidosättning",
            "auto": "Upptäck automatiskt",
            "unknown": "Okänd"
          }
        },
        "defaultModeClarification": "Ett läge som valts för en aviseringstyp gäller alltid. I övrigt använder larm-, ingångsfördröjnings-, påslags- och påminnelseaviseringar detta standardläge, oavsett vilken allvarlighetsgrad det påslagna läget eller Meddelanderedigeraren anger. SOS- och Sensoraviseringsregler använder allvarlighetsbeteendet nedan.",
        "receipts": {
          "title": "Mottagningsspårning i Companion",
          "description": "När det stöds, be Home Assistant Companion-appen bekräfta att telefonen tog emot den här aviseringen. Det bevisar inte att användaren läste den.",
          "automatic": "Automatisk",
          "request": "Begär alltid",
          "disabled": "Inaktiverad"
        },
        "setupMoved": {
          "open": "Öppna aviseringsenheter",
          "enabled": "{{count}} aktiverade",
          "enabled_one": "{{count}} aktiverad",
          "removed": "{{count}} borttagna",
          "removed_one": "{{count}} borttagen",
          "total": "{{count}} aktiva mål",
          "total_one": "{{count}} aktivt mål",
          "title": "Konfigurationen av aviseringsenheter har flyttats",
          "help": "Grupper, händelseregler, eskaleringspolicyer, mallar i Meddelanderedigeraren och aviseringshistorik finns kvar under Aviseringar.",
          "description": "Enhetsupptäckt, leveransinställningar, testning, reparation, Companion-säkerhet och borttagning hanteras nu tillsammans under Enheter."
        },
        "lockScreenPrivacy": {
          "full": "Visa hela innehållet",
          "title": "Sekretess på låsskärmen",
          "hide_sensitive": "Dölj känsliga detaljer",
          "generic": "Visa ett generellt larm",
          "hide_names": "Dölj användar- och sensornamn",
          "duress": "Tvångsaviseringar använder alltid ett diskret generellt larm och visar aldrig åtgärder eller media.",
          "companionNote": "I Companion-appen ersätter denna text hela larmet, inte bara låsskärmsvyn, och dolda larm har inga knappar eller bilder. En Companion-kopia av en telefon som flyttat till RUBISE följer också den strängare RUBISE-inställningen.",
          "description": "Välj vad RUBISE-appen får visa innan telefonen låses upp. Den auktoritativa aviseringsinkorgen är oförändrad."
        },
        "alarmPresentation": {
          "title": "Larm vid utlöst larm",
          "description": "Hur den här enheten visar ett utlöst larm eller SOS. Tvångslarm förblir alltid diskreta.",
          "defaultsPanel": "Larmpaneler startar med ett helskärmslarm och larmsirenen.",
          "defaultsPersonal": "Personliga telefoner startar med en vanlig avisering.",
          "style": "Larmstil",
          "styles": {
            "notification": "Avisering",
            "full_screen": "Helskärm, över låsskärmen"
          },
          "sound": "Ljud",
          "sounds": {
            "default": "Samma som aviseringsinställningarna",
            "alarm": "Larmsiren",
            "notification": "Aviseringsljud",
            "vibrate": "Endast vibration",
            "silent": "Tyst"
          },
          "persistent": "Behåll tills hanterad",
          "repeatSound": "Upprepa ljudet tills den öppnas",
          "reset": "Använd standardvärden"
        },
        "actionInput": {
          "title": "Larmknappar",
          "description": "Hur den här telefonen bekräftar Larma av, Tysta sirenen och Falsklarm från en avisering. Larm-PIN räcker, även från låsskärmen.",
          "noScreenLock": "Den här telefonen har inget skärmlås, så PIN-knappsatsen används tills du ställer in ett.",
          "methods": {
            "device_unlock": "Lås upp telefonen (ingen PIN)",
            "pin_keypad": "PIN-knappsats i popup-ruta",
            "pin_reply": "Skriv PIN-koden i aviseringen"
          }
        },
        "receives": {
          "title": "Vad den här enheten får",
          "description": "Varje telefons ägare kan ändra dessa i RUBISE-appen. Säkerhetslarm och larm som du markerar som alltid på kan inte stängas av.",
          "loadFailed": "Det gick inte att läsa in den här listan. Försök igen.",
          "skipOwnActions": "Hoppa över mina egna åtgärder",
          "skipOwnActionsHelp": "Avisera inte den här enheten när den själv larmade på eller av. Larm, SOS och fel kommer alltid fram.",
          "reasons": {
            "groups": "Från {groups}",
            "direct": "Namngiven i regeln",
            "sensorRules": "Från reglerna {rules}",
            "safety": "Alltid på av säkerhetsskäl",
            "admin": "Alltid på (inställt av dig)",
            "opt_in": "Skickas inte till dess grupper; ägaren kan slå på det",
            "rule_off": "Avstängt i reglerna",
            "admins_only": "Bara administratörer kan slå på detta",
            "not_offered": "Erbjuds inte till den här enheten"
          },
          "viaPerson": "som {{name}}"
        },
        "phoneSettings": {
          "title": "Den här telefonen tillämpar sina egna aviseringsinställningar",
          "upToDate": "Aktuell med Home Assistant",
          "waiting": "Väntar på att telefonen ska synkronisera de senaste ändringarna"
        }
      },
      "groupTab": "Grupper",
      "rules": "Regler",
      "reminder": "Påminnelse",
      "enableNotifications": "Aktivera aviseringar",
      "enableNotificationsHelp": "Låter RUBISE Home Alarm skicka aviseringar till konfigurerade mål.",
      "noTargets": "Inga aviseringsmål är konfigurerade.",
      "silent": "Tyst",
      "vibrate": "Vibration",
      "sound": "Ljud",
      "sameAsNotificationMode": "Samma som aviseringsläget",
      "customEventMeta": "Egen händelse: {{event}}",
      "notificationLanguage": "Aviseringsspråk",
      "delivery": "Leverans",
      "deliveryHelp": "Det här målet skickar egna händelser i stället för mobilaviseringar.",
      "notificationMode": "Aviseringsläge",
      "notificationModeHelp": "Styr hur den här enheten tar emot aviseringar.",
      "escalation": "Eskalering",
      "escalationHelp": "Upprepa aviseringar medan larmet förblir aktivt.",
      "repeatInterval": "Upprepningsintervall (sekunder)",
      "maxRepeats": "Max antal upprepningar",
      "maxRepeatsHelp": "0 = upprepa tills larmet inte längre är aktivt.",
      "escalationOverride": "Eskaleringsläge",
      "virtualAllHelp": "Virtuell grupp som innehåller varje aktiverad aviseringsenhet.",
      "builtInGroupHelp": "Inbyggd grupp som hanteras av RUBISE Home Alarm.",
      "customGroupHelp": "Anpassad aviseringsmålgrupp.",
      "noDevices": "Inga enheter.",
      "noEnabledDevices": "Inga aktiverade enheter.",
      "customGroups": "Anpassade grupper",
      "customGroupsHelp": "Skapa återanvändbara aviseringsgrupper för regler.",
      "addGroup": "Lägg till grupp",
      "editGroup": "Redigera grupp",
      "addNotificationGroup": "Lägg till aviseringsgrupp",
      "groupName": "Gruppnamn",
      "groupNameRequired": "Gruppnamn krävs.",
      "internalKey": "Intern nyckel",
      "builtInFixedKey": "Den här inbyggda gruppen använder en fast nyckel.",
      "members": "Medlemmar",
      "noTargetsConfigured": "Inga mål konfigurerade.",
      "nobody": "Ingen",
      "ruleHelp": "Välj vilka grupper eller enheter som får varje händelsetyp.",
      "disabled": "inaktiverad",
      "enabled": "aktiverad",
      "notifyGroups": "Avisera grupper",
      "stillTriggeredReminder": "Aktivitetspåminnelse vid fortsatt utlöst larm",
      "stillTriggeredReminderHelp": "Efter väntetiden, skicka en påminnelse så länge larmet förblir utlöst. Behåll kravet på ny sensoraktivitet för aktivitetsstyrda påminnelser, eller stäng av det för timerpåminnelser.",
      "requireNewSensorEvent": "Kräv ny sensoraktivitet",
      "requireNewSensorEventHelp": "När det är aktiverat skickas påminnelser bara efter att ny sensoraktivitet inträffat efter väntetiden. Stäng av detta för att skicka timerbaserade påminnelser medan larmet förblir utlöst.",
      "useWatchdogDelay": "Använd utlösningstidsgränsen som väntetid",
      "useWatchdogDelayHelp": "Använd det påslagna lägets utlösningstidsgräns som väntetid för aktivitetspåminnelsen.",
      "customDelay": "Väntetid för aktivitetspåminnelse (sekunder)",
      "eventTypes": {
        "alarm_triggered": "Larm utlöst",
        "alarm_armed": "Larm på",
        "alarm_disarmed": "Larm av",
        "failed_pin": "Felaktig PIN",
        "locked_out": "Konto utelåst",
        "sensor_anomaly": "Sensoravvikelse",
        "sos_triggered": "SOS / tvång",
        "entry_delay_started": "Ingångsfördröjning startad",
        "alarm_still_triggered_reminder": "Larmet fortfarande utlöst (påminnelse)",
        "sensor_offline": "Sensor offline",
        "sensor_battery_low": "Lågt sensorbatteri",
        "sensor_tamper": "Sensor sabotagelarmad",
        "sensor_alert": "Sensoraviseringar",
        "armed_with_open_sensors": "Påslaget med öppna sensorer"
      },
      "groups": {
        "builtin": {
          "all": "Alla enheter",
          "securityAdmin": "Säkerhetsadministratör"
        }
      },
      "notifyGroupsLabel": "Avisera grupper",
      "modes": {
        "silent": "Tyst",
        "vibrate": "Vibration",
        "sound": "Ljud"
      },
      "messageEditor": {
        "title": "Meddelanderedigerare",
        "description": "Anpassa aviseringsrubriker och meddelanden. Mallar kan åsidosättas globalt per språk eller för en specifik aviseringsenhet. Om en anpassad mall är ogiltig faller RUBISE tillbaka på säkra standardvärden så att aviseringar aldrig blockeras.",
        "enableCustomTemplates": "Aktivera anpassade meddelandemallar",
        "enableCustomTemplatesHelp": "När det är inaktiverat använder RUBISE de inbyggda språkstandardvärdena för varje avisering.",
        "language": {
          "label": "Språk",
          "devicesUsing": "{count} enhet(er) använder det här aviseringsspråket.",
          "impact": "Ändringar här påverkar {count} enhet(er) om de inte har en egen enhetsåsidosättning."
        },
        "eventType": {
          "label": "Händelsetyp",
          "defaultDescription": "Mall för den här aviseringshändelsen."
        },
        "editor": "Mall",
        "titleField": "Rubrik",
        "messageField": "Meddelande",
        "subtitleField": "Underrubrik",
        "imageField": "Aviseringsbild",
        "imageHelp": "Valfri Home Assistant-sökväg som börjar med /api/ eller /local/. RUBISE laddar ned en bild direkt med det inloggade kontot; omdirigeringar, typer som inte stöds och filer över 2 MB avvisas.",
        "imagePreview": "Bild: {path}",
        "advancedActions": "Valfria åtgärdsetiketter",
        "primaryAction": "Etikett för primär åtgärd",
        "secondaryAction": "Etikett för sekundär åtgärd",
        "actionLabelsHelp": "Åtgärdsetiketter sparas för aviseringsplattformar som stöds. Lämna tomt för att ärva standardvärden.",
        "placeholders": {
          "title": "Tillgängliga platshållare",
          "description": "Klicka på en platshållare för att kopiera den. Bara listade platshållare är tillåtna; okända eller osäkra platshållare avvisas vid validering. Använd översatta etikettplatshållare som {mode_label}, {alarm_state_label} och {severity_label} för mottagarvänlig text.",
          "translatedLabels": "Översatta etiketter",
          "translatedLabelsHelp": "Använd dessa för larmtillstånd, lägen, allvarlighetsgrad, sensortyper, källor, åtgärder, resultat och orsaker på det valda aviseringsspråket.",
          "namesAndIds": "Namn och ID:n",
          "namesAndIdsHelp": "Namn och identifierare från händelsen, till exempel uppgifter om sensor, zon, användare, incident, regel eller schema.",
          "timing": "Tidpunkt",
          "timingHelp": "Läsbara tidsplatshållare som {duration_text} och {remaining_text} lokaliseras för det valda aviseringsspråket.",
          "rawAdvanced": "Råa avancerade värden",
          "rawAdvancedHelp": "Råa platshållare kan vara användbara för diagnostik eller externa automationer, men kan visa lagrade ID:n som armed_home.",
          "other": "Övriga platshållare",
          "otherHelp": "Ytterligare säkra värden som stöds av den här aviseringshändelsen."
        },
        "preview": {
          "title": "Förhandsgranskning",
          "action": "Förhandsgranska meddelande",
          "ok": "Förhandsgranskningen OK",
          "invalid": "Ogiltig mall"
        },
        "defaultPreview": "Språkstandard",
        "customPreview": "Anpassad förhandsgranskning",
        "resetEvent": "Återställ händelse",
        "resetLanguage": "Återställ språk",
        "resetAll": "Återställ alla mallar",
        "sendTest": "Skicka test",
        "testTarget": "Testmål",
        "selectTarget": "Välj en enhet eller grupp",
        "testHelp": "Skickar en testavisering med exempeldata för händelsen. Dirigering och allvarlighetsbeteende förblir oförändrade.",
        "testSent": "Testavisering skickad.",
        "saved": "Aviseringsmallen sparad.",
        "futureReady": "Den här händelsetypen finns för mallar men skickas kanske inte av den nuvarande kedjan än.",
        "emergencyWarning": "SOS-, Tvångs- och larmutlösningsmeddelanden är nödmeddelanden. Håll dem tydliga och igenkännbara.",
        "fallback": {
          "custom": "Använder anpassad mall",
          "languageDefault": "Använder språkstandard",
          "englishDefault": "Använder engelsk standard",
          "hardcoded": "Använder nödreserv"
        },
        "validation": {
          "empty_required": "Det här fältet krävs för den här nödhändelsen",
          "unsupported_syntax": "Bara enkla platshållare av typen {name} stöds. Parenteser, hakar, | och ; är inte tillåtna.",
          "invalid_media_path": "Använd en säker Home Assistant-bildsökväg under /api/ eller /local/",
          "media_placeholders_not_supported": "Bildsökvägar får inte innehålla platshållare",
          "unknown_placeholder": "Okänd platshållare",
          "sensitive_placeholder": "Känsliga platshållare är inte tillåtna",
          "too_long": "Texten är för lång",
          "missing_recommended_placeholder": "Rekommenderad platshållare saknas",
          "critical_terms_missing": "Nödmallar måste tydligt nämna nödtypen",
          "target_required": "Välj ett testmål",
          "save_failed": "Sparandet misslyckades",
          "preview_failed": "Förhandsgranskningen misslyckades",
          "test_failed": "Testet misslyckades",
          "invalid": "Ogiltig mall",
          "errorTitle": "Mallfel",
          "raw_duration_seconds": "Detta använder råa sekunder. Använd {duration_text} eller {remaining_text} för en mer naturlig avisering.",
          "raw_enum_placeholder": "Den här platshållaren infogar ett internt värde. Använd motsvarande *_label-platshållare för översatt aviseringstext."
        },
        "importExport": "Import / Export",
        "importExportHelp": "Exportera bara anpassade åsidosättningar. Importer valideras innan de ersätter nuvarande åsidosättningar.",
        "exportTemplates": "Exportera mallar",
        "importTemplates": "Importera mallar",
        "importJson": "Mall-JSON",
        "importInvalidJson": "Mallimporten måste vara giltig JSON.",
        "importFailed": "Mallimporten misslyckades.",
        "importSucceeded": "Mallimporten slutförd.",
        "loadFailed": "Det gick inte att läsa in aviseringsmallarna.",
        "updateFailed": "Det gick inte att uppdatera aviseringsmallarna.",
        "resetFailed": "Det gick inte att återställa aviseringsmallarna.",
        "exportFailed": "Mallexporten misslyckades.",
        "scope": {
          "label": "Redigeringsomfång",
          "language": "Språk",
          "device": "Enhet"
        },
        "device": {
          "label": "Enhet",
          "fallback": "Enhetens språk: {language}. Reserv: enhetsåsidosättning, sedan språkåsidosättning, sedan språkstandard, sedan engelsk standard.",
          "inheritsLanguage": "Den här enheten ärver för närvarande den anpassade {language}-mallen tills du sparar en enhetsåsidosättning."
        },
        "titleTemplate": {
          "label": "Rubrikmall"
        },
        "bodyTemplate": {
          "label": "Meddelandemall"
        },
        "resetDevice": "Återställ enhet",
        "fallbackChain": "Enhetsåsidosättning -> språkåsidosättning -> språkstandard -> engelsk standard -> nödreserv",
        "statusHelp": "Den valda mallen följer reservkedjan automatiskt. Ogiltig anpassad text ignoreras vid leverans.",
        "actions": {
          "save": "Spara åsidosättning",
          "reset": "Återställ till standard",
          "test": "Skicka testavisering",
          "import": "Importera mallar",
          "export": "Exportera mallar",
          "saveLanguageOverride": "Spara språkåsidosättning",
          "saveDeviceOverride": "Spara enhetsåsidosättning",
          "resetThisEvent": "Återställ den här händelsen",
          "resetSelectedLanguage": "Återställ valt språk",
          "resetSelectedDevice": "Återställ vald enhet",
          "resetAllCustomTemplates": "Återställ alla anpassade mallar"
        },
        "status": {
          "usingDefault": "Använder standard",
          "languageOverride": "Anpassad språkåsidosättning aktiv",
          "deviceOverride": "Anpassad enhetsåsidosättning aktiv",
          "deviceAndLanguageOverride": "Enhetsåsidosättning aktiv; språkåsidosättning finns också",
          "inheritsLanguageOverride": "Ärver språkåsidosättning",
          "invalidIgnored": "Ogiltig åsidosättning ignorerad",
          "unsavedChanges": "Osparade ändringar",
          "languageOverrideActive": "Anpassad språkåsidosättning aktiv",
          "deviceOverrideActive": "Anpassad enhetsåsidosättning aktiv",
          "languageOverrideAvailable": "Språkåsidosättning tillgänglig"
        },
        "errors": {
          "unknownPlaceholder": "Okänd platshållare",
          "noDevices": "Inga aviseringsenheter har konfigurerats än. Lägg till en aviseringsenhet innan du skapar enhetsspecifika meddelandeåsidosättningar.",
          "saveFailed": "Sparandet misslyckades",
          "previewFailed": "Förhandsgranskningen misslyckades"
        },
        "confirmReset": {
          "title": "Återställa aviseringsmallen?",
          "body": "Återställa den här åsidosättningen till det ärvda standardvärdet? Leveransen fortsätter använda reservkedjan.",
          "allBody": "Återställa alla anpassade aviseringsmallar? Inbyggda språkstandardvärden behålls."
        },
        "mode": {
          "languageTemplates": "Språkmallar",
          "deviceTemplates": "Enhetsmallar"
        },
        "languageList": {
          "title": "Språkmallar",
          "deviceCount": "{count} enhet(er)",
          "customCount": "{count} anpassad(e) mall(ar)",
          "usingDefaults": "Använder standardvärden"
        },
        "deviceList": {
          "title": "Enhetsmallar",
          "customCount": "{count} enhetsåsidosättning(ar)",
          "usingInherited": "Använder språk-/standardmallar"
        },
        "inheritedPreview": "Ärvd reserv",
        "devicePreview": "Anpassad enhetsförhandsgranskning",
        "resetOptions": "Återställningsalternativ",
        "resetOptionsHelp": "Återställningsåtgärder tar bara bort anpassade åsidosättningar. Inbyggda standardvärden och revisionssäkert reservbeteende finns kvar.",
        "fallbackOrder": {
          "title": "Reservordning",
          "view": "Visa reservordning",
          "deviceOverride": "Enhetsåsidosättning",
          "languageOverride": "Språkåsidosättning",
          "languageDefault": "Språkstandard",
          "englishDefault": "Engelsk standard",
          "emergencyFallback": "Nödreserv"
        },
        "warnings": {
          "title": "Mallvarning",
          "saveAnyway": "Spara ändå",
          "ignoreForTemplate": "Ignorera för den här mallen",
          "insertPlaceholder": "Infoga {placeholder}",
          "missingPlaceholder": {
            "title": "Rekommenderad platshållare saknas: {placeholder}",
            "description": "Den här platshållaren infogar RUBISE:s översatta larmtillstånd eller händelsevärde, till exempel Utlöst, Larmat hemma eller Avlarmat. Den kan hjälpa mottagare att förstå vad som orsakade aviseringen, men du kan utelämna den om din egen formulering är tydligare."
          },
          "emergencyClarity": {
            "title": "Varning om nödtydlighet",
            "description": "Den här aviseringen används för SOS, tvång, panik eller nödsituationer. Gör nödtypen tydlig för mottagaren. Du kan använda {incident_type}, {source}, {time} eller din egen tydliga formulering på det här språket."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} visar det lagrade värdet, inte översatt text",
            "description": "Detta infogar det interna värdet, till exempel armed_home. Använd {replacement} när mottagare ska se texten på sitt aviseringsspråk."
          }
        },
        "stateLabels": {
          "title": "Tillståndsetiketter",
          "description": "{alarm_state_label}, {mode_label} och {severity_label} använder RUBISE:s översatta etiketter för det valda aviseringsspråket. Råa platshållare som {mode} finns kvar för avancerade eller diagnostiska mallar.",
          "triggered": "Utlöst",
          "armedHome": "Larmat hemma",
          "armedAway": "Larmat borta",
          "disarmed": "Avlarmat",
          "pending": "Väntar",
          "sosTriggered": "SOS / Tvång utlöst",
          "sosCleared": "SOS / Tvång avslutat"
        },
        "unsaved": {
          "title": "Osparade malländringar",
          "body": "Du har osparade malländringar. Spara dem, kassera dem eller avbryt för att fortsätta redigera.",
          "save": "Spara",
          "discard": "Kassera",
          "cancel": "Avbryt"
        },
        "actionLabels": {
          "acknowledge": "Kvittera",
          "arm": "Larma på",
          "arm_now": "Larma på nu",
          "clear": "Avsluta",
          "clear_with_pin": "Avsluta med PIN",
          "disarm": "Larma av",
          "disarm_with_pin": "Larma av med PIN",
          "false_alarm": "Falsklarm",
          "false_alarm_with_pin": "Falsklarm (PIN)",
          "open": "Öppna-åtgärd",
          "open_rubise": "Öppna RUBISE",
          "silence": "Tysta-åtgärd",
          "silence_siren": "Tysta sirenen",
          "silence_siren_with_pin": "Tysta sirenen (PIN)"
        },
        "delivery": {
          "title": "Leveransbeteende",
          "description": "Välj hur den här händelsen levereras. Detta styr tyst, vibration, ljud och volymåsidosättning, inte meddelandetexten.",
          "resolved": "Fastställd leverans: {behavior} från {source}.",
          "preview": "Leverans: {behavior} från {source}.",
          "guideTitle": "Guide till leveransbeteende",
          "guide": "Händelsestandard behåller RUBISE:s rekommenderade beteende för den valda aviseringstypen. Enhetsstandard använder varje målenhets standardläge Tyst, Vibration eller Ljud. Allvarlighetsalternativen använder den enhetens tabell för allvarlighetsbeteende och kan använda volymåsidosättning om enheten tillåter det.",
          "options": {
            "inherit": "Använd händelsestandard",
            "device_default": "Använd enhetens standardläge",
            "info": "Information",
            "warning": "Varning",
            "critical": "Kritisk",
            "emergency": "Nödläge",
            "rule_severity": "Använd regelns allvarlighetsgrad"
          },
          "optionDescriptions": {
            "inherit": "Använd RUBISE:s standardleveransbeteende för den här händelsetypen.",
            "device_default": "Använd varje målenhets standardläge för aviseringar. Detta är den normala vägen för larmlivscykeln.",
            "info": "Leverera som Information med varje enhets allvarlighetsbeteende för Information.",
            "warning": "Leverera som Varning med varje enhets allvarlighetsbeteende för Varning.",
            "critical": "Leverera som Kritisk med varje enhets allvarlighetsbeteende för Kritisk.",
            "emergency": "Leverera som Nödläge med varje enhets allvarlighetsbeteende för Nödläge.",
            "rule_severity": "Använd den allvarlighetsgrad som Sensoraviseringsregeln eller händelsesammanhanget bär."
          },
          "sources": {
            "runtime_override": "förhandsgranskningsåsidosättning",
            "device_override": "enhetsåsidosättning",
            "language_override": "språkåsidosättning",
            "event_default": "händelsestandard",
            "safe_fallback": "säker reserv"
          },
          "testResult": "Senaste test använde {behavior} från {source}. Gällande läge: {mode}. Volymåsidosättning: {override}.",
          "ruleSeverityUnavailable": "Regelns allvarlighetsgrad visas bara för aviseringstyper som har en regel- eller händelseallvarlighetsgrad, till exempel Sensoraviseringar.",
          "recommendations": {
            "general": "Använd händelsestandard om inte den här händelsen behöver en avsiktlig leveransåsidosättning.",
            "alarm": "Rekommenderas för larmlivscykelhändelser: Använd enhetens standardläge, så att larmrelaterade aviseringar följer varje enhets standardläge för aviseringar.",
            "sos": "Rekommenderas för SOS- / Tvångshändelser: allvarlighetsgrad Nödläge, om inte en tyst tvångspolicy avsiktligt håller leveransen tyst.",
            "sensorAlert": "Rekommenderas för Sensoraviseringar: Använd regelns allvarlighetsgrad, så att varje aviseringsregel avgör om aviseringen är information, varning, kritisk eller nödläge."
          },
          "selected": "Vald: {behavior}",
          "useEventDefaultWithValue": "Använd händelsestandard · {behavior}",
          "useInheritedWithValue": "Använd ärvt beteende · {behavior} från {source}",
          "fromSource": "{behavior} från {source}",
          "effective": "Gällande: {behavior}",
          "sourceLabel": "Källa: {source}",
          "behavior": {
            "inherit": "Ärvt beteende",
            "device_default": "Enhetens standardläge",
            "info": "Information",
            "warning": "Varning",
            "critical": "Kritisk",
            "emergency": "Nödläge",
            "rule_severity": "Regelns allvarlighetsgrad"
          },
          "source": {
            "runtime_override": "Förhandsgranskningsåsidosättning",
            "device_override": "Enhetsåsidosättning",
            "language_override": "Språkåsidosättning",
            "event_default": "Händelsestandard",
            "rule_severity": "Sensoraviseringsregel",
            "safe_fallback": "Säker reserv",
            "invalid_fallback": "Ogiltig reserv",
            "languageOverrideNamed": "Språkåsidosättning för {language}",
            "deviceOverrideNamed": "Enhetsåsidosättning för {device}"
          },
          "receipts": {
            "title": "Mottagningsbekräftelse från Companion",
            "description": "Be Home Assistant Companion-appen bekräfta att den här aviseringen nådde mobilenheten. Mål som inte stöds visas fortfarande bara som godkända av Home Assistant.",
            "inherit": "Använd enhets- och historikinställningar",
            "request": "Begär mottagningsbekräftelse",
            "disabled": "Begär inte mottagningsbekräftelse"
          },
          "modeSeverityInheritance": "För Larm utlöst och Påminnelse om fortsatt utlöst larm använder Ärv det påslagna lägets allvarlighetsgrad som fångades när incidenten startade. Ett uttryckligt val i Meddelanderedigeraren går före; att uttryckligen välja Enhetsstandard går förbi lägets allvarlighetsgrad."
        },
        "testFailed": "Testaviseringen kunde inte skickas.",
        "rubise": {
          "deviceDeliveryNote": "Den här mobilen använder RUBISE-appen. Titel, text och knappetiketter visas precis som du skriver dem. Allvarlighetsgraden väljer bara mellan kritisk och nödläge; ljud, vibration och åsidosättning av volym gäller bara mobiler med Companion-appen.",
          "companionBehavior": "Följer det valda beteendet: ljud, vibration, aviseringskanal och åsidosättning av volym, där enheten tillåter det.",
          "appBehavior": "Visar din titel, text och dina knappar. Larm-, SOS- och tvångsaviseringar använder alltid larmkanalen, allvarlighetsgraden väljer mellan kritisk och nödläge, och tvång förblir tyst. Mobilens egna aviseringsinställningar kan göra aviseringar mer diskreta.",
          "lengthHint": "Vid skickning via molnet visar mobiler med RUBISE-appen upp till 128 byte titel och 512 byte text.",
          "actionLengthHint": "Vid skickning via molnet visar mobiler med RUBISE-appen upp till 40 tecken per knappetikett.",
          "titleCut": "Den här titeln är längre än 128 byte och kortas ned vid skickning via molnet.",
          "bodyCut": "Den här texten är längre än 512 byte och kortas ned vid skickning via molnet.",
          "speechNote": "Talade aviseringar som inte ska säga namn använder din text bara om den inte innehåller platshållare för person, sensor eller zon. Annars använder de standardformuleringen.",
          "lockScreenNote": "Om en mobil döljer aviseringsdetaljer på låsskärmen visar RUBISE-appen där sin allmänna text i stället för det här meddelandet.",
          "previewTitle": "Förhandsvisning av RUBISE-appen: {{device}}",
          "previewSeverity": "Visas som: {{severity}}",
          "severity": {
            "emergency": "Nödläge (larmkanal)",
            "critical": "Kritisk (larmkanal)",
            "high": "Hög prioritet",
            "app_default": "Appens standard"
          }
        },
        "textFallback": "Utan egen text använder den här händelsen din text för ”{{event}}”."
      },
      "messageEvents": {
        "alarmTriggered": "Larm utlöst",
        "alarmDisarmed": "Larm avlarmat",
        "alarmArmed": "Larm påslaget",
        "alarmArmedHome": "Larma hemma",
        "alarmArmedAway": "Larma borta",
        "alarmArmedNight": "Larma natt",
        "alarmArmedVacation": "Larma semester",
        "alarmArmedCustomBypass": "Larma anpassad förbikoppling",
        "alarmPending": "Larm väntar",
        "entryDelay": "Ingångsfördröjning",
        "exitDelay": "Utgångsfördröjning",
        "invalidPin": "Ogiltig PIN",
        "failedPin": "Felaktig PIN",
        "pinLockout": "PIN-utelåsning",
        "lockedOut": "Systemutelåsning",
        "sensorAlert": "Sensoralarm",
        "zoneAlert": "Zonlarm",
        "sosIncidentCreated": "SOS-incident skapad",
        "sosIncidentCleared": "SOS-incident avslutad",
        "duressIncidentCreated": "Tvångsincident skapad",
        "duressIncidentCleared": "Tvångsincident avslutad",
        "sosTriggered": "SOS / Tvång utlöst",
        "reminderAlarmActive": "Påminnelse: larmet fortfarande aktivt",
        "alarmStillActive": "Larmet fortfarande aktivt",
        "reminderSensorOpen": "Påminnelse: sensor fortfarande öppen",
        "sensorAnomaly": "Sensoravvikelse",
        "rfBridgeSensorEvent": "Sensorhändelse från RF Bridge",
        "rfBridgeWarning": "Varning från RF Bridge",
        "esphomePanelCommandResult": "Kommandoresultat från ESPHome-panel",
        "vacationScheduleRun": "Semesterschema körs",
        "alarmSchedulerRun": "Larmschemaläggare körs",
        "actionScheduleRun": "Åtgärdsschema körs",
        "alarmEscalation": "Larmeskalering",
        "sosEscalation": "SOS-eskalering",
        "duressEscalation": "Tvångseskalering",
        "alarmTriggeredActionable": "Larm utlöst med åtgärder",
        "sosIncidentCreatedActionable": "SOS-incident skapad med åtgärder",
        "duressIncidentCreatedActionable": "Tvångsincident skapad med åtgärder",
        "notificationActionResult": "Resultat av aviseringsåtgärd",
        "alarmActionDisarmAccepted": "Avlarmning godkänd",
        "alarmActionDisarmRejected": "Avlarmning avvisad",
        "sosActionClearAccepted": "SOS-avslut godkänt",
        "sosActionClearRejected": "SOS-avslut avvisat",
        "sosActionAcknowledgeAccepted": "SOS-kvittering godkänd",
        "sosActionAcknowledgeRejected": "SOS-kvittering avvisad",
        "notificationActionExpired": "Aviseringsåtgärden har gått ut",
        "notificationActionNoLongerApplies": "Aviseringsåtgärden gäller inte längre",
        "alarmStillTriggeredReminder": "Påminnelse: larmet fortfarande utlöst",
        "alarmStillTriggeredReminderActionable": "Påminnelse: larmet fortfarande utlöst, med åtgärder",
        "sosStillActiveReminder": "Påminnelse: SOS fortfarande aktivt",
        "sosStillActiveReminderActionable": "Påminnelse: SOS fortfarande aktivt, med åtgärder",
        "duressStillActiveReminder": "Påminnelse: tvång fortfarande aktivt",
        "duressStillActiveReminderActionable": "Påminnelse: tvång fortfarande aktivt, med åtgärder",
        "entryDelayStarted": "Ingångsfördröjning startad",
        "entryDelayStartedActionable": "Ingångsfördröjning startad med åtgärder",
        "entryDelayActionDisarmAccepted": "Avlarmning under ingångsfördröjning godkänd",
        "entryDelayActionDisarmRejected": "Avlarmning under ingångsfördröjning avvisad",
        "phoneDepartureQuickArmPrompt": "Fråga om Snabbpåslag vid telefonavresa",
        "smartArmConfirmation": "Bekräftelse av smart påslag",
        "phoneDepartureArmSuccess": "Påslag vid telefonavresa lyckades",
        "phoneDepartureArmBlocked": "Påslag vid telefonavresa blockerat",
        "phoneDepartureArmFailed": "Påslag vid telefonavresa misslyckades",
        "phoneDepartureArmSkipped": "Påslag vid telefonavresa hoppades över",
        "armRequestAlreadyArmed": "Påslagsbegäran: redan påslaget",
        "sensorTamper": "Sensorsabotage",
        "sensorOffline": "Sensor offline",
        "sensorBatteryLow": "Lågt sensorbatteri",
        "alarmActionSilenceAccepted": "Tystning av siren godkänd",
        "alarmActionSilenceRejected": "Tystning av siren avvisad",
        "armedWithOpenSensors": "Påslaget med öppna sensorer",
        "userAbsenceStarted": "Frånvaro startad",
        "userAbsenceEnded": "Frånvaro avslutad",
        "tagUsed": "Taggen användes"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Skickas när larmet går in i utlöst tillstånd.",
        "alarm_disarmed": "Skickas när larmet avlarmas.",
        "alarm_armed": "Skickas när larmet slås på.",
        "alarm_armed_home": "Skickas när läget Hemma slås på.",
        "alarm_armed_away": "Skickas när läget Borta slås på.",
        "alarm_armed_night": "Skickas när läget Natt slås på.",
        "alarm_armed_vacation": "Skickas när läget Semester slås på.",
        "alarm_armed_custom_bypass": "Skickas när läget Anpassad förbikoppling slås på.",
        "alarm_pending": "Skickas under ingångs- eller utgångsfördröjning.",
        "entry_delay": "Skickas när ingångsfördröjningen startar.",
        "exit_delay": "Skickas när utgångsfördröjningen startar.",
        "invalid_pin": "Skickas när en ogiltig PIN anges.",
        "failed_pin": "Skickas när ett PIN-försök misslyckas.",
        "pin_lockout": "Skickas när PIN-utelåsning är aktiv.",
        "locked_out": "Skickas när systemet är utelåst.",
        "sensor_alert": "Skickas när en Sensoraviseringsregel utlöses.",
        "zone_alert": "Skickas när en Zonaviseringsregel utlöses.",
        "sos_incident_created": "Skickas när en SOS-nödincident skapas.",
        "sos_incident_cleared": "Skickas när en SOS-incident avslutas.",
        "duress_incident_created": "Skickas när en tvångs-PIN eller tvångskälla används.",
        "duress_incident_cleared": "Skickas när en tvångsincident avslutas.",
        "sos_triggered": "Skickas när SOS eller tvång utlöses.",
        "reminder_alarm_active": "Skickas när larmet fortfarande är aktivt och påminnelser är aktiverade.",
        "alarm_still_active": "Skickas medan larmet förblir aktivt.",
        "reminder_sensor_open": "Skickas när en bevakad sensor förblir öppen.",
        "sensor_anomaly": "Skickas när RUBISE rapporterar en sensoravvikelse.",
        "rf_bridge_sensor_event": "Skickas för aviseringar om sensoraktivitet i RF Bridge.",
        "rf_bridge_warning": "Skickas för varningsaviseringar från RF Bridge.",
        "esphome_panel_command_result": "Skickas när ett kommando från en ESPHome-panel rapporterar ett resultat.",
        "vacation_schedule_run": "Skickas när ett semesterschema körs.",
        "alarm_scheduler_run": "Skickas när ett larmschema körs.",
        "action_schedule_run": "Skickas när ett åtgärdsschema körs.",
        "alarm_escalation": "Skickas när larmeskaleringen utlöses efter att larmet förblivit utlöst.",
        "sos_escalation": "Skickas när SOS-eskaleringen utlöses efter att en incident förblivit aktiv.",
        "duress_escalation": "Skickas när tvångseskaleringen utlöses efter att en tvångsincident förblivit aktiv.",
        "alarm_triggered_actionable": "Skickas när larmet går in i utlöst tillstånd och åtgärdsknappar är aktiverade.",
        "sos_incident_created_actionable": "Skickas när en SOS-nödincident skapas och åtgärdsknappar är aktiverade.",
        "duress_incident_created_actionable": "Skickas när en tvångsincident skapas och åtgärdsknappar är aktiverade.",
        "notification_action_result": "Skickas efter att en aviseringsåtgärd godkänts eller avvisats.",
        "alarm_action_disarm_accepted": "Skickas till den agerande enheten när avlarmning från en avisering lyckas.",
        "alarm_action_disarm_rejected": "Skickas till den agerande enheten när avlarmning från en avisering avvisas.",
        "sos_action_clear_accepted": "Skickas till den agerande enheten när SOS-avslut lyckas.",
        "sos_action_clear_rejected": "Skickas till den agerande enheten när SOS-avslut avvisas.",
        "sos_action_acknowledge_accepted": "Skickas till den agerande enheten när SOS-kvittering lyckas.",
        "sos_action_acknowledge_rejected": "Skickas till den agerande enheten när SOS-kvittering avvisas.",
        "notification_action_expired": "Skickas när en aviseringsåtgärd utan PIN har gått ut.",
        "notification_action_no_longer_applies": "Skickas när en aviseringsåtgärd inte längre stämmer med aktuellt larm- eller incidenttillstånd.",
        "alarm_still_triggered_reminder": "Skickas när larmet förblir utlöst och påminnelseaviseringar är aktiverade.",
        "alarm_still_triggered_reminder_actionable": "Skickas när larmet förblir utlöst och påminnelseaviseringar innehåller åtgärdsknappar.",
        "sos_still_active_reminder": "Skickas när en SOS-incident förblir aktiv och påminnelseaviseringar är aktiverade.",
        "sos_still_active_reminder_actionable": "Skickas när en SOS-incident förblir aktiv och påminnelseaviseringar innehåller åtgärdsknappar.",
        "duress_still_active_reminder": "Skickas när en tvångsincident förblir aktiv och påminnelseaviseringar är aktiverade.",
        "duress_still_active_reminder_actionable": "Skickas när en tvångsincident förblir aktiv och påminnelseaviseringar innehåller åtgärdsknappar.",
        "entry_delay_started": "Skickas när en skyddad sensor startar ingångsfördröjning innan larmet utlöses fullt ut.",
        "entry_delay_started_actionable": "Skickas när ingångsfördröjningen startar och åtgärdsknappar är aktiverade.",
        "entry_delay_action_disarm_accepted": "Skickas till den agerande enheten när avlarmning under ingångsfördröjning lyckas.",
        "entry_delay_action_disarm_rejected": "Skickas till den agerande enheten när avlarmning under ingångsfördröjning avvisas.",
        "phone_departure_quick_arm_prompt": "Skickas till den konfigurerade avresenheten när en profil ber om godkännande för Snabbpåslag.",
        "smart_arm_confirmation": "Skickas till telefoner som kan slå på larmet när en smart påslagsutlösare kräver bekräftelse.",
        "phone_departure_arm_success": "Skickas när en påslagsbegäran vid telefonavresa lyckas.",
        "phone_departure_arm_blocked": "Skickas när en påslagsbegäran vid telefonavresa blockeras, till exempel när larmet redan är påslaget.",
        "phone_departure_arm_failed": "Skickas när en påslagsbegäran vid telefonavresa misslyckas i den vanliga valideringen.",
        "phone_departure_arm_skipped": "Skickas när en profil för telefonavresa avsiktligt hoppar över påslag eller fråga.",
        "arm_request_already_armed": "Skickas när en påslagsbegäran avvisas eftersom larmet redan är påslaget.",
        "sensor_tamper": "Skickas när en MQTT-sensor rapporterar sabotage.",
        "sensor_battery_low": "Skickas när en MQTT-sensor rapporterar lågt batteri.",
        "sensor_offline": "Skickas när en MQTT-sensor rapporterar offline eller slutar skicka meddelanden längre än sin övervakningstid.",
        "alarm_action_silence_accepted": "Skickas till den agerande enheten när tystning av sirenen från en avisering lyckas.",
        "alarm_action_silence_rejected": "Skickas till den agerande enheten när tystning av sirenen från en avisering misslyckas.",
        "armed_with_open_sensors": "Skickas när larmet slås på medan en dörr, ett fönster eller en kontakt fortfarande är öppen.",
        "user_absence_started": "Skickas till den frånvarande personens egna telefoner när frånvaron startar eller dess sluttid ändras. Platshållaren för till-texten läser ”till” plus sluttiden, eller ”tills någon avslutar din frånvaro”.",
        "user_absence_ended": "Skickas till personens egna telefoner när frånvaron avslutas eller löper ut.",
        "tag_used": "Skickas till administratörer när någon använder en tagg som är inställd på att meddela dem."
      },
      "actionable": {
        "title": "Med åtgärder",
        "description": "Lägg till valfria knappar i mobilaviseringar för larm- och SOS-/Tvångshändelser. Befintliga aviseringar förblir oförändrade medan detta är inaktiverat.",
        "defaultOff": "Inaktiverat som standard. Aktivera detta bara för betrodda mobilappsenheter. PIN-skyddade åtgärder förblir giltiga och kontrolleras mot aktuellt larm- eller SOS-tillstånd när de trycks.",
        "enable": "Aktivera aviseringar med åtgärder",
        "enableHelp": "Låter RUBISE koppla säkra åtgärdsknappar till valda mobilaviseringar.",
        "openUri": "Öppna RUBISE-URI",
        "openUriHelp": "URI som används av åtgärden Öppna RUBISE, till exempel /lovelace eller en kontrollpanelssökväg.",
        "openRubise": "Visa åtgärden Öppna RUBISE",
        "requireUnlock": "Kräv upplåsning av enheten när det stöds",
        "expiration": "Max ålder för åtgärd (sekunder)",
        "expirationHelp": "Använd 0 för ingen tidsgräns, eller 60 till 604800 sekunder. Knappen förblir en engångsknapp och fungerar bara så länge samma incident, larmtillstånd, enhetstilldelning och användarbehörighet fortfarande gäller.",
        "display": {
          "title": "Visning av aviseringar med åtgärder",
          "description": "Styr hur larm- och SOS-aviseringar med åtgärder visas på mobila enheter. Ersättningslägena påverkar bara den synliga aviseringen; de återkallar inte äldre PIN-skyddade åtgärder.",
          "mode": "Visningsläge för aviseringar med åtgärder",
          "compatibility": "Kompatibilitetsläge",
          "compatibilityDescription": "Behåll nuvarande aviseringsbeteende. Bäst kompatibilitet och standard för befintliga system.",
          "replace_per_incident": "Ersätt per incident",
          "replace_per_incidentDescription": "Använd en synlig avisering med åtgärder per larm- eller SOS-incident. Uppdateringar för ingångsfördröjning, utlösning, påminnelse och eskalering ersätter den föregående incidentaviseringen i mobilappar som stöds.",
          "clear_then_replace": "Rensa och ersätt",
          "clear_then_replaceDescription": "Rensa den föregående synliga incidentaviseringen innan den uppdaterade skickas. Använd bara om Ersätt per incident inte är tillförlitligt på din Android-enhet.",
          "warning": "Detta påverkar bara hur aviseringen presenteras. PIN-skyddade åtgärder från äldre aviseringar kräver fortfarande en giltig PIN och utvärderas mot aktuellt larm- eller SOS-tillstånd."
        },
        "alarm": {
          "title": "Åtgärder vid utlöst larm",
          "description": "Lägger till säkra åtgärder i aviseringar om utlöst larm. Larma av frågar alltid efter en PIN och går via den vanliga larmkedjan.",
          "enable": "Aktivera larmåtgärder",
          "enableHelp": "Koppla åtgärder till aviseringar om utlöst larm.",
          "disarmWithPin": "Visa Larma av med PIN",
          "pinSafety": "Avlarmning från en avisering går aldrig förbi PIN-validering eller utelåsning. PIN-skyddade åtgärder kan fortfarande användas från äldre aviseringar, men de körs alltid mot aktuellt larmtillstånd.",
          "reminderActions": "Visa åtgärder på larmpåminnelser",
          "silenceSiren": "Tysta sirenen (larmet förblir utlöst; varje RUBISE-panel tystnar och automationer får en händelse)",
          "falseAlarm": "Markera falsklarm (larmar av och registrerar incidenten som falsklarm)"
        },
        "sos": {
          "title": "SOS- / Tvångsåtgärder",
          "description": "Lägger till åtgärderna kvittera, avsluta och öppna i SOS-/Tvångsaviseringar. Avsluta förblir skyddat av den konfigurerade policyn.",
          "enable": "Aktivera SOS- / Tvångsåtgärder",
          "enableHelp": "Koppla åtgärder till incidentaviseringar för SOS/Tvång.",
          "acknowledge": "Visa åtgärden Kvittera",
          "acknowledgePolicy": "Kvitteringspolicy",
          "acknowledgePolicyHelp": "Välj om kvittering från en avisering kräver en administratörs-PIN.",
          "clear": "Visa åtgärden Avsluta",
          "clearPolicy": "Avslutspolicy",
          "clearPolicyHelp": "Välj hur en avisering får avsluta en aktiv incident.",
          "trustedDevices": "Betrodda enheter för avslut",
          "trustedDevicesHelp": "Bara valda mobila enheter kan avsluta utan administratörs-PIN. Använd detta sparsamt.",
          "noMobileDevices": "Inga aviseringsenheter med mobilapp är konfigurerade.",
          "safety": "Tyst tvång förblir lugnt på vanliga ytor. SOS-åtgärder med administratörs-PIN är bestående och gäller den aktuella incidenten; betrodda åtgärder utan PIN förblir begränsade till sin ursprungliga incident.",
          "reminderActions": "Visa åtgärder på SOS- / Tvångspåminnelser"
        },
        "policies": {
          "no_pin": "Ingen PIN",
          "admin_pin": "Administratörs-PIN krävs",
          "trusted_device_no_pin": "Betrodd enhet, ingen PIN",
          "disabled": "Inaktiverad"
        },
        "confirmations": {
          "title": "Bekräftelser av åtgärdsresultat",
          "description": "Efter att en aviseringsåtgärd bearbetats kan RUBISE skicka en bekräftelse så gott det går tillbaka till enheten som tryckte på den.",
          "enable": "Aktivera bekräftelser av åtgärdsresultat",
          "enableHelp": "Bekräftelser skickas bara till den agerande enheten och innehåller aldrig den inskickade PIN-texten.",
          "accepted": "Skicka bekräftelser om godkända",
          "rejected": "Skicka bekräftelser om avvisade",
          "expired": "Skicka bekräftelser om utgångna eller inte längre gällande",
          "silentDuressStyle": "Bekräftelsestil för tyst tvång",
          "silentDuressStyleHelp": "Välj hur mycket detaljer som ska skickas när en tyst tvångsåtgärd lyckas.",
          "bestEffort": "Leverans av bekräftelser sker efter bästa förmåga. Den ångrar aldrig en slutförd åtgärd om bekräftelseaviseringen misslyckas.",
          "styles": {
            "none": "Ingen bekräftelse",
            "generic": "Generell bekräftelse",
            "full": "Fullständiga nöddetaljer"
          }
        },
        "entryDelay": {
          "title": "Åtgärder under ingångsfördröjning",
          "description": "Lägger till säkra åtgärder i varningar om ingångsfördröjning före larm. Dessa skickas innan larmet utlöses fullt ut.",
          "enable": "Aktivera åtgärder under ingångsfördröjning",
          "enableHelp": "Koppla åtgärder till varningsaviseringar om ingångsfördröjning.",
          "disarmWithPin": "Visa Larma av med PIN",
          "pinSafety": "Avlarmning under ingångsfördröjning frågar alltid efter en PIN och använder den vanliga larmkedjan. Äldre PIN-åtgärder accepteras bara när aktuellt tillstånd och PIN-validering tillåter dem."
        },
        "secureDevice": {
          "unassigned": "Ej tilldelad",
          "profiles": {
            "personal": "Personlig",
            "notification_only": "Endast avisering",
            "shared_alarm_interface": "Larmpanel"
          },
          "policies": {
            "secure_device": "Godkännande av säker enhet",
            "secure_device_with_pin_fallback": "Säker enhet, med PIN som reserv",
            "rubise_pin": "RUBISE-PIN"
          },
          "notConfigured": "PIN eller endast avisering",
          "openCredentialManager": "Hantera enhetstilldelningar",
          "configured": "Säkert godkännande konfigurerat",
          "title": "Auktorisering av skyddade åtgärder",
          "globalPolicy": "Global policy för skyddade åtgärder",
          "policyHelp": {
            "rubise_pin": "Behåll det befintliga flödet med RUBISE-PIN i aviseringen.",
            "secure_device": "Erbjud bara en engångsknapp för säkert godkännande till redo tilldelade personliga enheter.",
            "secure_device_with_pin_fallback": "Föredra godkännande av säker enhet; skapa det befintliga PIN-flödet när funktion eller beredskap saknas."
          },
          "sosUnchanged": "SOS-kvittering och avslut fortsätter använda sin befintliga PIN- eller uttryckligen betrodda enhetspolicy.",
          "description": "Välj systemomfattande standard för larmåtgärder. Enhetstilldelning, användningsprofil, funktion och åsidosättningar per åtgärd hanteras i Behörighetshanteraren."
        }
      },
      "rulesPanel": {
        "title": "Aviseringsregler",
        "description": "Välj vem som får larm-, SOS-, sensor- och systemaviseringshändelser. Konfigurera upprepade påminnelser för olösta händelser.",
        "eventRouting": "Händelsedirigering",
        "repeatPolicies": "Upprepnings- / påminnelsepolicyer",
        "reminderPolicy": "Påminnelsepolicy för fortsatt utlöst larm",
        "reminderPolicyDescription": "Skicka uppföljningsaviseringar när ett larm- eller SOS-tillstånd fortfarande är olöst.",
        "remindersAreFollowUps": "Påminnelser är inte nya larmhändelser. De är uppföljningsaviseringar för olösta larm- eller SOS-tillstånd.",
        "diagnostics": "Regeldiagnostik",
        "diagnosticsDescription": "Snabba antal för den aktuella dirigeringskonfigurationen.",
        "routingCount": "{count} händelsevägar",
        "enabledDevicesCount": "{count} aktiverade enheter",
        "followsRule": "Följer ”{rule}” tills du ändrar den.",
        "phoneChoices": "På människors telefoner",
        "safetyLocked": "Säkerhetslarm: alltid på. En telefon kan bara stoppa alla larm.",
        "alwaysOn": "Alltid på (kan inte stängas av av användare)",
        "whoCanTurnOn": "Vem mer kan slå på det",
        "optIn": {
          "anyone": "Vem som helst",
          "admins": "Endast administratörer",
          "none": "Ingen"
        },
        "ringThrough": "Larma trots Tyst och Stör ej",
        "ringThroughHelp": "Tar sig förbi telefonens Tyst och Stör ej. Varje RUBISE-telefon följer ändå sin egen inställning: vibration förblir vibration."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Aktivitetspåminnelse vid fortsatt utlöst larm",
          "description": "Efter väntetiden, skicka en påminnelse så länge larmet förblir utlöst."
        },
        "activityGateDescription": "Aktivitetsstyrt läge väntar på ny sensoraktivitet efter väntetiden. Timerläge skickar när väntetiden löper ut medan larmet förblir utlöst. Använd Eskalering för att avisera extra mål eller köra automationer.",
        "requireNewSensorEvent": "Kräv ny sensoraktivitet",
        "requireNewSensorEventDescription": "När det är aktiverat skickas påminnelser bara efter att ny sensoraktivitet inträffat efter väntetiden. Stäng av detta för att skicka timerbaserade påminnelser medan larmet förblir utlöst.",
        "useWatchdogDelay": "Använd utlösningstidsgränsen som väntetid",
        "useWatchdogDelayDescription": "Använd det påslagna lägets utlösningstidsgräns som väntetid för aktivitetspåminnelsen.",
        "customDelay": "Väntetid för aktivitetspåminnelse",
        "customDelayDescription": "Ny sensoraktivitet måste inträffa efter att den här tiden gått sedan larmet utlöstes, eller sedan den föregående aktivitetspåminnelsen.",
        "actionableReminder": "Påminnelser med åtgärder",
        "actionableReminderDescription": "När aviseringar med åtgärder är aktiverade kan påminnelser innehålla åtgärder som stöds. Själva påminnelsen styrs fortfarande av den här fliken.",
        "actionableReminderActive": "Påminnelseaviseringar innehåller nya åtgärdsknappar när de skickas till mobila enheter som stöds."
      },
      "individualDevices": "Enskilda enheter",
      "history": {
        "title": "Historik",
        "heading": "Aviseringshistorik",
        "description": "Senaste leveransförsök för aviseringar från RUBISE Home Alarm. Poster sparas i upp till 7 dagar och rensas automatiskt.",
        "retention": "Lagring",
        "retentionDays": "{days} dag(ar)",
        "retentionHelp": "Aviseringshistoriken är kortvarig historik för felsökning av leverans, inte permanent incidentlagring.",
        "storeMessagePreview": "Spara förhandsgranskning av aviseringsmeddelanden i historiken",
        "storeMessagePreviewWarning": "Meddelandeförhandsgranskningar kan innehålla larm- och hushållsinformation. Låt det vara inaktiverat om du inte behöver felsöka leverans.",
        "retry": "Försök igen",
        "clearHistory": "Rensa aviseringshistoriken",
        "clearHistoryConfirm": "Rensa aviseringshistoriken? Larmhistorik, SOS-historik, incidenter och aviseringsinställningar påverkas inte.",
        "clearHistoryDone": "Aviseringshistoriken rensad.",
        "clearHistoryFailed": "Det gick inte att rensa aviseringshistoriken.",
        "settingsSaved": "Inställningarna för aviseringshistorik sparade.",
        "settingsFailed": "Det gick inte att spara inställningarna för aviseringshistorik.",
        "last24Hours": "Senaste 24 timmarna",
        "last2Days": "Senaste 2 dagarna",
        "last3Days": "Senaste 3 dagarna",
        "last7Days": "Senaste 7 dagarna",
        "customRange": "Anpassat intervall",
        "timeRange": "Tidsintervall",
        "destinationDevice": "Målenhet",
        "destinationGroup": "Målgrupp",
        "result": "Resultat",
        "categoryFilter": "Kategori",
        "allDevices": "Alla enheter",
        "allGroups": "Alla grupper",
        "allResults": "Alla resultat",
        "allCategories": "Alla kategorier",
        "clearFilters": "Rensa filter",
        "loadMore": "Visa fler",
        "noRecords": "Inga aviseringsförsök i det här tidsintervallet. Skicka en testavisering eller vänta på nästa RUBISE-händelse.",
        "noMatches": "Inga aviseringar matchar de här filtren.",
        "historyUnavailable": "Aviseringshistoriken är tillfälligt otillgänglig. RUBISE kan fortfarande skicka aviseringar som vanligt.",
        "unknownDestination": "Okänt mål",
        "viaGroup": "via {group}",
        "viewDetails": "Visa",
        "directDevice": "Direkt enhet",
        "defaultSeverity": "Enhetsstandard",
        "detailTitle": "Avisering {status}",
        "messagePreview": "Meddelandeförhandsgranskning",
        "column": {
          "time": "Tid",
          "result": "Resultat",
          "destination": "Mål",
          "reason": "Orsak",
          "category": "Kategori",
          "delivery": "Leverans",
          "details": "Detaljer"
        },
        "status": {
          "accepted": "Godkänd",
          "failed": "Misslyckades",
          "skipped": "Hoppades över",
          "pending": "Väntar",
          "interrupted": "Avbruten"
        },
        "resultHelp": {
          "accepted": "Home Assistant godkände aviseringstjänstens förfrågan.",
          "failed": "RUBISE kunde inte skicka aviseringsförfrågan.",
          "skipped": "RUBISE skickade avsiktligt inte den här aviseringen.",
          "pending": "Aviseringsförfrågan har ännu inte nått ett slutresultat.",
          "interrupted": "RUBISE startades om eller lästes in igen innan slutresultatet var känt."
        },
        "category": {
          "alarm_lifecycle": "Larmlivscykel",
          "actionable_alarm": "Larm med åtgärder",
          "sos_duress": "SOS / Tvång",
          "sensor_alerts": "Sensoraviseringar",
          "temporary_access": "Tillfällig åtkomst",
          "phone_departure": "Påslag vid telefonavresa",
          "system": "System",
          "test": "Test"
        },
        "detail": {
          "result": "Resultat",
          "time": "Tid",
          "destination": "Mål",
          "originalRoute": "Ursprunglig väg",
          "category": "Kategori",
          "reason": "Orsak",
          "severity": "Allvarlighetsgrad",
          "deliveryBehavior": "Leveransbeteende",
          "language": "Språk",
          "actionable": "Med åtgärder",
          "availableActions": "Tillgängliga åtgärder",
          "sourceEvent": "Källhändelse",
          "failureReason": "Felorsak",
          "messagePreview": "Meddelandeförhandsgranskning",
          "sendAttemptedAt": "Sändningsförsök",
          "haAcceptedAt": "Home Assistant godkände",
          "deviceDelivery": "Bekräftelse av enhetsleverans",
          "receipt": "Companion-kvittens",
          "interaction": "Interaktion",
          "deliveryResolutionSource": "Fastställt från",
          "messageEditorScope": "Omfång i Meddelanderedigeraren",
          "effectiveNotificationMode": "Gällande enhetsläge",
          "alarmMode": "Ögonblicksbild av påslaget läge",
          "modeNotificationSeverity": "Lägets aviseringsallvarlighet",
          "effectiveDeliveryBehavior": "Gällande leveransbeteende",
          "requestedDeliveryBehavior": "Begärt leveransbeteende",
          "authorizationMethod": "Auktoriseringsmetod",
          "assignedUser": "Tilldelad användare",
          "authorizationResult": "Auktoriseringsresultat",
          "authorizationReason": "Auktoriseringsorsak"
        },
        "reason": {
          "alarmTriggered": "Larm utlöst av {sensor_name}",
          "entryDelay": "Ingångsfördröjning startad för {sensor_name}",
          "stillTriggeredActivity": "Larmet har varit utlöst i {minutes} minut(er)",
          "alarmEscalation": "Larmeskalering för olöst utlöst larm",
          "sos": "Incidentavisering för SOS / Tvång",
          "sensorAlert": "Sensoraviseringsregel {rule_name}",
          "temporaryAccess": "Avisering om tillfällig åtkomst för {user_name}",
          "locationAutoArm": "Avisering om påslag vid telefonavresa för {profile_name}",
          "test": "Testavisering",
          "system": "Systemavisering"
        },
        "sentAt": "Skickad till Home Assistant {time}",
        "acceptedAt": "Home Assistant godkände {time}",
        "notSent": "Inte skickad",
        "notAccepted": "Inte godkänd än",
        "deviceDelivery": {
          "not_available": "Ingen enhetsleveranskvittens finns för det här målet. Home Assistant godkände förfrågan, men RUBISE kan inte bevisa att telefonen visade den.",
          "not_confirmed": "Inte bekräftad av enheten.",
          "confirmed": "Bekräftad av enheten.",
          "failed": "Enhetsleveransen misslyckades."
        },
        "receiptThreshold": "Tidsgräns för mottagning (minuter)",
        "receiptThresholdHelp": "Efter denna tid visas en godkänd mobilavisering utan Companion-kvittens som ingen kvittens observerad. Tillåtet intervall: 5–60 minuter.",
        "receiptUntil": "väntar till {time}",
        "receiptState": {
          "not_requested": "Kvittens inte begärd.",
          "awaiting_receipt": "Väntar på Companion-kvittens.",
          "receipt_confirmed": "Companion-kvittens bekräftad.",
          "receipt_confirmed_late": "Companion-kvittens bekräftad efter tidsgränsen.",
          "receipt_event_unmatched": "Companion-kvittenshändelse sedd men inte matchad.",
          "no_receipt_observed": "Ingen Companion-kvittens observerad.",
          "unsupported": "Kvittensspårning stöds inte för det här målet."
        },
        "receiptMatch": {
          "device_alias": "matchad enhet",
          "no_device_id": "matchad utan enhets-ID",
          "token_only": "matchad via kvittenstoken",
          "fallback_correlation": "matchad via aviseringsmetadata",
          "fallback_content": "matchad via aviseringsinnehåll",
          "fallback_message": "matchad via aviseringsmeddelande"
        },
        "receiptDiagnosticsTitle": "Den senaste Companion-kvittenshändelsen kunde inte matchas.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "Telefonen skickade en kvittenshändelse, men RUBISE kunde inte matcha den med en enda aviseringspost.",
          "unmatched_cleared_event": "Telefonen skickade en rensningshändelse, men RUBISE kunde inte matcha den med en enda aviseringspost.",
          "ambiguous_tokenless_receipt": "Kvittenshändelsen innehöll ingen leveranstoken och matchade mer än en väntande avisering.",
          "receipt_not_requested": "Händelsen matchade en avisering som inte begärde Companion-kvittens."
        },
        "interactionState": {
          "none": "Ingen aviseringsåtgärd användes.",
          "action_used": "Aviseringsåtgärd användes.",
          "notification_cleared": "Aviseringen rensades."
        },
        "deliveryBehavior": {
          "device_default": "Enhetsstandard",
          "info": "Information",
          "warning": "Varning",
          "critical": "Kritisk",
          "emergency": "Nödläge",
          "rule_severity": "Regelns allvarlighetsgrad"
        },
        "notificationMode": {
          "silent": "Tyst",
          "vibrate": "Vibration",
          "sound": "Ljud"
        },
        "messageEditorScope": {
          "device": "Enhet",
          "language": "Språk",
          "event": "Händelse"
        },
        "resolutionSource": {
          "device_default": "Aviseringsenhetens standard",
          "message_editor_rule_severity": "Regelns allvarlighetsgrad i Meddelanderedigeraren",
          "fallback_device_default": "Säker reserv till enhetsstandard",
          "message_editor_event": "Händelseåsidosättning i Meddelanderedigeraren",
          "message_editor_device": "Enhetsåsidosättning i Meddelanderedigeraren",
          "message_editor_language": "Språkåsidosättning i Meddelanderedigeraren",
          "arm_mode": "Incidentögonblicksbild av påslaget läge",
          "message_editor_device_default": "Uttrycklig enhetsstandard i Meddelanderedigeraren",
          "arm_mode_device_default": "Enhetsstandardpolicy för påslaget läge"
        },
        "authorizationResults": {
          "accepted": "Godkänd",
          "rejected": "Avvisad"
        },
        "authorizationMethods": {
          "secure_device": "Godkännande av säker enhet",
          "trusted_device": "Uttryckligen betrodd enhet",
          "rubise_pin": "RUBISE-PIN"
        }
      },
      "compatibility": {
        "targetType": "Måltyp",
        "targetTypes": {
          "generic": "Aviseringsmål",
          "mobileApp": "Mobilapp",
          "notifyEntity": "Notify-entitet",
          "html5Push": "Webbläsarpush (HTML5)",
          "legacyNotifyService": "Äldre notify-tjänst",
          "eventOutput": "Händelseutgång"
        },
        "outputMode": "Utgångsläge",
        "payloadProfile": "Payloadprofil",
        "addEventOutput": "Lägg till händelseutgång",
        "capabilityCount": "{{count}} funktioner",
        "capabilityCount_one": "{{count}} funktion",
        "capabilitiesTitle": "Transportfunktioner",
        "addTarget": "Lägg till aviseringsmål",
        "eventOutputSummary": "Skickar en integritetssäker Home Assistant-händelse i läget {{mode}} med payloadförinställningen {{preset}}.",
        "capabilitiesHelp": "Inställningarna är begränsade till funktioner som det här målet kan representera. Mobilljud, kritisk volym och åtgärdskontroller som inte stöds tillämpas inte.",
        "eventOutputPrivacy": "Händelseutgångar exponerar ett begränsat, integritetssäkert kuvert. De innehåller aldrig PIN-koder, åtgärdstoken, behörigheter eller rå konfiguration av aviseringstjänsten.",
        "payloadPreset": "Payloadförinställning"
      },
      "targets": {
        "status": {
          "ready": "Redo",
          "disabled": "Inaktiverad",
          "needs_attention": "Behöver uppmärksamhet"
        },
        "rubiseApp": "RUBISE App",
        "assignedUser": "Tilldelad {{user}}",
        "companionApp": "Companion-appen"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Home Assistant-entitet",
          "manual": "Manuell",
          "keypad": "Knappsats",
          "card_gesture": "Kortgest",
          "esphome_panel": "ESPHome-panel",
          "pin": "PIN",
          "service": "Tjänst",
          "test": "Test",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "Smart larmkort",
          "esphome": "ESPHome",
          "manual_test": "Test från konfigurationspanelen"
        },
        "results": {
          "success": "Lyckades",
          "failure": "Misslyckande",
          "failed": "Misslyckades",
          "error": "Fel",
          "accepted": "Godkänd",
          "rejected": "Avvisad",
          "expired": "Utgången",
          "cancelled": "Avbruten",
          "canceled": "Avbruten",
          "no_longer_applies": "Gäller inte längre",
          "ok": "OK"
        },
        "reasons": {
          "invalid_pin": "Ogiltig PIN",
          "pin_required": "PIN krävs",
          "code_required": "Kod krävs",
          "locked_out": "Utelåst",
          "lockout": "Utelåst",
          "permission_denied": "Behörighet nekad",
          "not_allowed": "Inte tillåtet",
          "already_disarmed": "Redan avlarmat",
          "already_armed": "Redan påslaget",
          "backend_error": "Backend-fel",
          "ha_unavailable": "Home Assistant otillgängligt",
          "open_sensors": "Öppna sensorer",
          "location_fix_unconfirmed": "Platsen kunde inte bekräftas"
        },
        "incident_types": {
          "duress": "Tvång",
          "emergency": "Nödläge",
          "sos_incident": "SOS-incident",
          "duress_incident": "Tvångsincident",
          "alarm_notification": "Larmavisering",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "MQTT-brygga",
      "description": "Överbrygga tillstånd, händelser, kommandon och valfria sensorhändelser i RUBISE Home Alarm via Home Assistant MQTT.",
      "general": {
        "enable": "Aktivera MQTT-brygga",
        "status": "MQTT-status",
        "baseTopic": "Bastopic",
        "baseTopicHelp": "Används som standardprefix för topics. Befintliga anpassade topics skrivs inte över.",
        "qos": "QoS",
        "qosHelp": "MQTT-tjänstekvalitet: 0, 1 eller 2."
      },
      "publishing": {
        "title": "Publicering",
        "availability": "Publicera tillgänglighet",
        "availabilityTopic": "Tillgänglighetstopic",
        "state": "Publicera tillstånd",
        "stateTopic": "Tillståndstopic",
        "status": "Publicera utökad status",
        "statusTopic": "Statustopic",
        "events": "Publicera händelser",
        "eventTopic": "Händelsetopic",
        "sensorActivity": "Publicera sensoraktivitet",
        "sensorActivityHelp": "Publicerar normaliserad sensoraktivitet bara när det är aktiverat.",
        "retainState": "Behåll tillstånd (retain)",
        "retainStateHelp": "Behåller det senaste enkla larmtillståndet för nya prenumeranter.",
        "retainStatus": "Behåll status (retain)",
        "retainStatusHelp": "Behåller den senaste utökade status-JSON:en för nya prenumeranter.",
        "retainEvents": "Behåll händelser (retain)"
      },
      "commands": {
        "title": "Kommandon",
        "enable": "Aktivera kommandotopic",
        "enableHelp": "Låter MQTT-payloads begära åtgärder för påslag/avlarmning/status via befintlig PIN-validering.",
        "commandTopic": "Kommandotopic",
        "requireCode": "Kräv PIN för kommandon",
        "requireCodeHelp": "Rekommenderas. PIN-koder loggas eller publiceras aldrig.",
        "allowArmWithoutCode": "Tillåt påslag utan PIN",
        "allowArmWithoutCodeHelp": "Gäller bara när PIN-kravet är inaktiverat.",
        "allowDisarmWithoutCode": "Tillåt avlarmning utan PIN",
        "allowDisarmWithoutCodeHelp": "Rekommenderas starkt emot om inte din broker och ditt nätverk är fullt betrodda.",
        "publishResults": "Publicera kommandoresultat",
        "publishResultsHelp": "Publicerar godkända/nekade resultat utan att visa PIN-värden.",
        "commandResultTopic": "Topic för kommandoresultat",
        "allowedSources": "Tillåtna källor",
        "allowedSourcesHelp": "Kommaseparerade källnamn. Lämna tomt för att tillåta alla källor."
      },
      "sensors": {
        "title": "MQTT-sensorer",
        "enableGeneric": "Aktivera generiskt topic för sensorhändelser",
        "enableGenericHelp": "Tar emot normaliserade JSON-sensorhändelser på det konfigurerade topicet.",
        "sensorEventTopic": "Topic för sensorhändelser",
        "allowUnknown": "Tillåt okända sensorer",
        "allowUnknownHelp": "Okända MQTT-sensorer kan bara logga aktivitet när detta är aktiverat eller automatisk befordran är aktiverad.",
        "autoPromote": "Befordra okända sensorer automatiskt",
        "autoPromoteHelp": "Skapar poster i Sensorhanteraren för nya MQTT-sensor-ID:n.",
        "ignoreRetained": "Ignorera retained sensorhändelser",
        "ignoreRetainedHelp": "Rekommenderas. Retained MQTT-sensormeddelanden ska vanligtvis inte utlösa larm.",
        "enableBindings": "Aktivera MQTT-sensorkopplingar",
        "enableBindingsHelp": "Prenumerera på MQTT-tillståndstopics för kopplingar i Sensorhanteraren för hanterade sensorer."
      },
      "discovery": {
        "title": "Upptäckt / Avancerat",
        "enable": "Aktivera MQTT-upptäckt",
        "enableHelp": "Publicera valfria MQTT-upptäcktskonfigurationer för externa konsumenter eller sekundära Home Assistant-instanser.",
        "prefix": "Upptäcktsprefix",
        "publishAlarmPanel": "Publicera upptäckt av larmkontrollpanel",
        "publishBinarySensors": "Publicera upptäckt av kända binära sensorer",
        "managedSensorSources": "Hanterade sensorkällor",
        "managedSensorSourcesHelp": "MQTT-upptäckt exponerar hanterade sensorer i RUBISE Home Alarm, inklusive sensorer från RF Bridge, MQTT, ESPHome, bundna till HA-entiteter och manuellt tillagda.",
        "sourceMqtt": "MQTT-sensorer",
        "sourceRfBridge": "RF Bridge-sensorer",
        "sourceEsphome": "ESPHome-sensorer",
        "sourceHaEntity": "Sensorer bundna till HA-entiteter",
        "sourceManual": "Anpassade / manuella sensorer",
        "warning": "MQTT-upptäckt är avsedd för externa MQTT-konsumenter eller sekundära Home Assistant-instanser. Den kan skapa dubbla entiteter om den aktiveras i samma Home Assistant-instans.",
        "publishSensorActivity": "Publicera tillståndstopics per sensor",
        "publishSensorActivityHelp": "Behövs för att binära sensorer från MQTT-upptäckt ska få PÅ/AV-tillståndsuppdateringar.",
        "retainDiscovery": "Behåll upptäcktskonfigurationer (retain)",
        "retainDiscoveryHelp": "Rekommenderas så att externa konsumenter behåller sin upptäcktskonfiguration vid återanslutning.",
        "alarmPanelUnavailable": "Larmupptäckt är otillgänglig så länge kommandohanteringen fortfarande kräver säkert PIN-medvetet beteende. Den blir bara säker när MQTT-kommandon är aktiverade och både påslag och avlarmning uttryckligen tillåts utan PIN.",
        "statusWarning": "Upptäcktsvarning: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "Upptäckt av larmpanel hoppades över ({{value}}).",
          "binary_sensor_state_topics_disabled": "Sensorupptäckt är på men tillståndstopics per sensor är av, så upptäckta sensorer uppdateras inte.",
          "skipped_rf_bridge_duplicates": "RF Bridge-sensorer hoppades över för att undvika dubbla entiteter: {{value}}.",
          "stale_discovery_clear_failed": "Gamla upptäcktskonfigurationer kunde inte rensas.",
          "discovery_publish_failed": "Upptäcktskonfigurationer som inte kunde publiceras: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Testpublicering",
        "reload": "Läs in MQTT-bryggan igen",
        "publishDiscovery": "Publicera upptäckt nu",
        "clearDiscovery": "Rensa upptäcktskonfigurationer"
      },
      "warnings": {
        "security": "MQTT-kommandon kan styra larmet. Aktivera kommandotopics bara på en betrodd broker och ett betrott nätverk.",
        "commands": "Avlarmningskommandon bör kräva en PIN. Publicera aldrig retained kommandomeddelanden.",
        "retainedEvents": "Retained händelser kan förvirra prenumeranter. Låt detta vara av om du inte vet att du behöver det."
      },
      "status": {
        "available": "tillgänglig",
        "unavailable": "MQTT otillgängligt",
        "disabled": "inaktiverad",
        "subscriptions": "{{count}} aktiva prenumerationer",
        "subscriptions_one": "{{count}} aktiv prenumeration",
        "lastError": "Senaste fel: {{error}}"
      },
      "errors": {
        "reloadFailed": "Omläsningen av MQTT-bryggan misslyckades.",
        "testPublishFailed": "MQTT-testpubliceringen misslyckades.",
        "discoveryPublishFailed": "Publiceringen av MQTT-upptäckt misslyckades.",
        "discoveryClearFailed": "Rensningen av MQTT-upptäckt misslyckades."
      },
      "tagReaders": {
        "help": "MQTT-taggläsare tar emot skanningar från konfigurerade MQTT-topics. En läsare identifierar först en användare; varje larmåtgärd använder fortfarande RUBISE:s vanliga larmkedja.",
        "safety": "Okända läsare och okända behörigheter ignoreras. Retained MQTT-skanningsmeddelanden avvisas och räknas inte som misslyckade PIN-försök.",
        "saved": "MQTT-taggläsaren sparad.",
        "deleted": "MQTT-taggläsaren borttagen.",
        "saveFailed": "Det gick inte att spara MQTT-taggläsaren.",
        "deleteFailed": "Det gick inte att ta bort MQTT-taggläsaren.",
        "noTopic": "Inget topic konfigurerat",
        "lastScan": "Senaste skanning: {{time}}",
        "name": "Läsarnamn",
        "topic": "MQTT-topic",
        "payloadFormat": "Payloadformat",
        "payloadFormats": {
          "plain": "Ren text",
          "json": "JSON"
        },
        "jsonPath": "JSON-sökväg",
        "format": "Behörighetsformat",
        "formats": {
          "mqttUid": "MQTT-UID",
          "nfcUid": "NFC-UID",
          "rfidUid": "RFID-UID",
          "externalUid": "Externt UID"
        },
        "normalization": {
          "label": "UID-normalisering",
          "raw": "Rå",
          "upperHex": "Hex med versaler",
          "lower": "Text med gemener",
          "stripSeparators": "Ta bort avgränsare",
          "help": "Normalisera skannade behörighetsvärden innan de matchas mot kända alias."
        },
        "operationMode": "Läsarläge",
        "modes": {
          "authenticatePending": "Autentisera väntande åtgärd",
          "identityOnly": "Endast identifiering",
          "directAction": "Direkt åtgärd"
        },
        "authenticationPolicy": "Autentiseringspolicy",
        "authPolicies": {
          "tagOnly": "Endast tagg",
          "tagThenPin": "Tagg och sedan PIN"
        },
        "directAction": "Direkt åtgärd",
        "directActions": {
          "none": "Ingen direkt åtgärd",
          "armHome": "Larma hemma",
          "armAway": "Larma borta",
          "armNight": "Larma natt",
          "disarm": "Larma av"
        },
        "cooldown": "Väntetid för skanning (sekunder)",
        "empty": "Inga MQTT-taggläsare konfigurerade än.",
        "add": "Lägg till MQTT-taggläsare",
        "subscriptionCount": "{{count}} prenumerationer på taggläsare",
        "subscriptionCount_one": "{{count}} prenumeration på taggläsare",
        "defaultName": "MQTT-taggläsare",
        "readerIdentity": "Läsarens identitet",
        "scanFormat": "Format för inkommande skanning",
        "authenticationBehavior": "Autentiseringsbeteende",
        "safetyTiming": "Säkerhet och tidpunkt",
        "nameHelp": "Vänligt namn som visas i RUBISE Home Alarm.",
        "topicHelp": "Exakt topic som den här läsaren publicerar taggskanningar till.",
        "payloadFormatHelp": "Välj om läsaren skickar behörigheten som ren text eller i en JSON-payload. Ren text använder hela payloaden som behörighetsvärde.",
        "jsonPathHelp": "JSON-fältet som innehåller den skannade taggen eller UID:t.",
        "formatHelp": "Hur RUBISE ska tolka behörighetsvärdet från den här läsaren.",
        "pendingActionHelp": "En lyckad skanning auktoriserar en tillåten åtgärd i Smart larmkort i 30 sekunder. Hanterade paneler kan också visa en åtgärd först och sedan begära skanningen.",
        "identityOnlyHelp": "Skanningar identifierar en känd behörighet men ändrar inte larmtillståndet.",
        "directActionHelp": "Skanningar kan begära den valda åtgärden via den vanliga larmkedjan.",
        "authenticationPolicyHelp": "Välj om en tagg ensam räcker eller om den här läsaren också kräver en PIN.",
        "modeReview": "Den här läsaren ställdes tidigare in på ”{{chosen}}” här, men fungerar fortfarande som ”{{current}}”. Vilket vill du använda?",
        "useMode": "Använd: {{mode}}",
        "trustLimit": "Läsarens förtroende är för lågt för det här läget. Skanningar nekas eller identifierar bara personen.",
        "directActionSelectHelp": "Åtgärd att begära när den här läsaren är i läget Direkt åtgärd.",
        "cooldownHelp": "Ignorera upprepade skanningar av samma behörighet från den här läsaren under denna tid.",
        "trust": {
          "trusted": "Betrodd",
          "untrusted": "Obetrodd",
          "enrollmentOnly": "Endast inläsning"
        },
        "deleteReader": "Ta bort läsare"
      },
      "diagnostics": {
        "title": "MQTT-diagnostik",
        "description": "Granska bryggans hälsa, prenumerationer, mottagna payloadbyte, kopplingsbeslut och sensorkedjan utan att ändra larmtillståndet.",
        "bridgeHealth": "Bryggans hälsa",
        "bridge": "MQTT-brygga",
        "bridgeEnabled": "Brygga aktiverad",
        "haMqtt": "Home Assistant MQTT",
        "subscriptions": "Alla prenumerationer",
        "bindingSubscriptions": "Topics för sensorkopplingar",
        "tagSubscriptions": "Topics för taggläsare",
        "commandSubscription": "Kommandoprenumeration",
        "lastMessage": "Senaste MQTT-meddelande",
        "activeBindings": "MQTT-sensorkopplingar",
        "topic": "Topic",
        "expectedActive": "Förväntat aktivt/öppet",
        "expectedInactive": "Förväntat inaktivt/stängt",
        "lastResult": "Senaste resultat",
        "inspect": "Granska",
        "listenNext": "Lyssna i närheten",
        "testPayload": "Testpayload",
        "openSensor": "Öppna Sensorer",
        "noBindings": "Inga MQTT-tillståndskopplingar är konfigurerade.",
        "liveInspector": "Live-meddelandeinspektör",
        "listening": "Lyssnar",
        "notListening": "Lyssnar inte",
        "scope": "Lyssningsomfång",
        "scopeConfigured": "Konfigurerad kopplingstrafik",
        "scopeBinding": "Vald koppling och topics i närheten",
        "scopeAllRubise": "All trafik på RUBISE:s bastopic",
        "binding": "Sensorkoppling",
        "duration": "Varaktighet",
        "startListening": "Börja lyssna",
        "stopListening": "Sluta lyssna",
        "clear": "Rensa diagnostik",
        "listeningUntil": "Den tillfälliga lyssnaren stoppas {{time}}.",
        "noEvents": "Inga MQTT-meddelanden har observerats i den här diagnostikbufferten.",
        "dryRun": "Torrkörning",
        "simulateRetained": "Utvärdera som ett retained meddelande",
        "evaluate": "Utvärdera",
        "wouldAccept": "Den här payloaden skulle accepteras.",
        "wouldReject": "Den här payloaden skulle avvisas.",
        "noPublishNoAlarm": "Det här testet publicerar inte MQTT, uppdaterar inte sensorn och påverkar inte larmet.",
        "rawPayload": "Rå payload",
        "escapedPayload": "Payload med escape-tecken",
        "hexPreview": "Hex-byte",
        "payloadLength": "Payloadlängd",
        "normalizedPayload": "Normaliserad payload",
        "expectedValues": "Förväntade värden",
        "mappingResult": "Mappningsresultat",
        "generatedCommands": "Testkommandon redo att kopiera",
        "windowsCmd": "Windows Kommandotolken",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Windows Kommandotolken tar inte bort enkla citattecken. Använd -m OPEN, inte -m 'OPEN', annars blir apostroferna en del av MQTT-payloaden.",
        "retained": "retained",
        "notRetained": "inte retained",
        "bindingMatched": "Matchade kopplingen {{id}}",
        "noBindingMatched": "Ingen koppling matchade det här topicet",
        "closestTopic": "Närmaste konfigurerade topic: {{topic}}",
        "sensitivePayloadHidden": "Känslig payload dold",
        "loadFailed": "Det gick inte att läsa in MQTT-diagnostiken.",
        "listenFailed": "Det gick inte att starta MQTT-diagnostiklyssnaren.",
        "stopFailed": "Det gick inte att stoppa MQTT-diagnostiklyssnaren.",
        "evaluateFailed": "Det gick inte att utvärdera den här MQTT-payloaden.",
        "clearFailed": "Det gick inte att rensa MQTT-diagnostiken.",
        "health": {
          "healthy": "Frisk",
          "never_received": "Väntar på första meddelandet",
          "repeated_unmapped_payloads": "Payloads inte mappade",
          "subscription_missing": "Inte prenumererad",
          "binding_conflict": "Topickonflikt",
          "sensor_disabled": "Sensor inaktiverad",
          "binding_disabled": "Koppling inaktiverad"
        },
        "results": {
          "observed": "Observerad",
          "accepted": "Godkänd",
          "rejected": "Avvisad",
          "passed": "Godkänd",
          "failed": "Misslyckades",
          "changed": "Ändrad",
          "unchanged": "Oförändrad",
          "submitted": "Skickad",
          "presentation_only": "Endast presentation",
          "not_reached": "Inte nådd",
          "not_run_dry_test": "Kördes inte i torrtest",
          "absent": "Frånvarande",
          "ignored": "Ignorerad"
        },
        "reasons": {
          "invalid_payload": "Payloaden kunde inte avkodas eller tolkas.",
          "payload_not_mapped": "Det normaliserade värdet matchar inget av den här kopplingens konfigurerade värden.",
          "sensor_id_mismatch": "Sensor-ID:t för det delade topicet tillhör en annan koppling.",
          "retained_message_ignored": "Säkerhetspolicyn för retained meddelanden avvisade det här meddelandet.",
          "topic_not_matched": "Topicet matchar inte exakt någon konfigurerad koppling.",
          "internal_error": "Sensorbehandlingskedjan misslyckades säkert.",
          "duplicate_state": "Sensorn upprepade tillståndet som den redan rapporterat.",
          "auto_clear": "Sensorn återgick till vilande efter sin vilofördröjning.",
          "retrigger_suppressed": "En upprepning av samma händelse inom upprepningsfönstret.",
          "retained_state_only": "Ett retained meddelande satte det aktuella tillståndet utan att utlösa.",
          "state_field_absent": "Meddelandet har inget tillståndsfält (till exempel en uppdatering med bara batteri), så sensorns tillstånd är oförändrat."
        },
        "stages": {
          "message_received": "Meddelande mottaget",
          "binding_match": "Topicet matchade en koppling",
          "binding_enabled": "Koppling aktiverad",
          "payload_decode": "UTF-8-avkodning",
          "retained_policy": "Policy för retained meddelanden",
          "payload_parse": "Payloadtolkning",
          "sensor_id_match": "Sensor-ID för delat topic",
          "normalization": "Normalisering",
          "payload_mapping": "Payloadmappning",
          "activity_coalescing": "Sammanslagning av aktivitetshistorik",
          "sensor_pipeline": "Kanonisk sensorkedja",
          "state_field": "Tillståndsfält",
          "payload_size": "Payloadstorlek"
        },
        "pipelineResult": "Sensorkedja",
        "submittedToPipeline": "Skickad till den vanliga larmsensorkedjan",
        "notSubmittedToPipeline": "Inte skickad",
        "overviewHelp": "Granska sensorkopplingarnas prenumerationer, senaste mappningsresultat och säker payloaddiagnostik.",
        "openDiagnostics": "Öppna Diagnostik",
        "identicalRepeated": "{{count}} identiska avvisade meddelanden observerades; visas som en avgränsad diagnostikpost.",
        "identicalRepeated_one": "{{count}} identiskt avvisat meddelande observerades; visas som en avgränsad diagnostikpost.",
        "qos": "QoS",
        "scopeTopic": "Ett topic",
        "durationMinutes": "{{count}} min",
        "durationMinutes_one": "{{count}} min"
      }
    },
    "mqttManager": {
      "title": "MQTT-hanterare",
      "subtitle": "Konfigurera den valfria MQTT-bryggan för tillståndspublicering, säkra kommandon, inmatning av sensorhändelser, kopplingar per sensor och Upptäckt.",
      "sections": {
        "overview": "Översikt",
        "publishing": "Publicering",
        "commands": "Kommandon",
        "sensors": "Sensorer",
        "discovery": "Upptäckt",
        "advanced": "Avancerat",
        "tagReaders": "Taggläsare",
        "help": "Hjälp",
        "diagnostics": "Diagnostik"
      },
      "fields": {
        "securityEvents": "Publicera säkerhetshändelser",
        "integrationEvents": "Publicera integrationshändelser",
        "schema": "MQTT-schema",
        "topicSummary": "Topicsammanfattning",
        "commandExample": "Kommandoexempel",
        "sensorEventExample": "Exempel på sensorhändelse"
      },
      "warnings": {
        "mqttUnavailable": "För att göra MQTT tillgängligt, konfigurera Home Assistants MQTT-integration med en broker och använd sedan Läs in MQTT-bryggan igen här.",
        "commandTopicEnabled": "MQTT-kommandon kan styra larmet. Använd detta bara med en betrodd broker och ett betrott nätverk.",
        "commandsWithoutPin": "Kommandon utan PIN är mindre säkra. Kräv PIN om inte källan är fullt betrodd.",
        "disarmWithoutPin": "Avlarmning utan PIN är osäkert om inte din broker och ditt nätverk är strikt betrodda.",
        "genericSensorEvents": "Generiska MQTT-sensorhändelser går in i den vanliga larmsensorkedjan.",
        "unknownSensors": "Okända MQTT-sensorer är tillåtna. Granska källnamn och ID:n noga.",
        "autoPromoteSensors": "Automatisk befordran kan skapa hanterade sensorer från nya MQTT-ID:n.",
        "retainEvents": "Retained händelsemeddelanden kan förvirra prenumeranter och bör normalt förbli inaktiverade.",
        "discoveryEnabled": "MQTT-upptäckt är avancerad och kan skapa dubbla entiteter i den här Home Assistant-instansen."
      },
      "actions": {
        "openMqttManager": "Öppna MQTT-hanteraren",
        "openSensors": "Konfigurera sensorkopplingar under Sensorer"
      },
      "status": {
        "bridge": "MQTT-brygga",
        "baseTopic": "Bastopic",
        "stateTopic": "Tillståndstopic",
        "commandTopic": "Kommandotopic",
        "genericSensorTopic": "Generiskt sensortopic",
        "sensorBindings": "Sensorkopplingar",
        "discovery": "Upptäckt",
        "reloaded": "Omläsning av MQTT-bryggan begärd.",
        "testPublished": "MQTT-testpublicering begärd.",
        "discoveryPublished": "Publicering av MQTT-upptäckt begärd.",
        "discoveryCleared": "Rensning av MQTT-upptäckt begärd."
      },
      "help": {
        "commands": {
          "summary": "PIN-värden publiceras aldrig tillbaka av RUBISE Home Alarm. Kommandopayloads valideras av den befintliga larmlogiken.",
          "title": "Kommandon och kommandoresultat",
          "description": "Prenumerera först på resultattopicet och publicera sedan en begäran. Kommandon som stöds är PING, STATUS, ARM_HOME, ARM_AWAY, ARM_NIGHT, ARM_VACATION, ARM_CUSTOM_BYPASS och DISARM.",
          "choose": "Kommandoexempel",
          "code": "RUBISE-användarens PIN hålls som en citerad sträng så att inledande nollor bevaras. PING och STATUS behöver den inte.",
          "requestId": "Klientgenererat korrelationsvärde som kopieras till kommandoresultatet.",
          "source": "Stabilt klientnamn som används i granskningssammanhang och det valfria filtret Tillåtna källor.",
          "resultsTitle": "Hantering av resultat",
          "results": "accepted anger om RUBISE tillämpade begäran. Ett avvisat resultat innehåller en säker orsak och aktuell utelåsningsstatus.",
          "enabled": "Kommandoprenumerationen är för närvarande aktiverad.",
          "disabled": "Kommandoprenumerationen är för närvarande inaktiverad. Aktivera den under Kommandon innan du testar.",
          "denials": "Vanliga nekanden är invalid_payload, unknown_command, missing_code, invalid_code, lockout_active, mode_disabled, not_allowed, source_not_allowed och retained_message_ignored."
        },
        "sensors": "Generisk sensor_event accepterar normaliserad JSON. MQTT-kopplingar per sensor konfigureras på varje hanterad sensor i fliken Sensorer.",
        "advanced": "Dessa värden visas för MQTT-klienter och diagnostik. Datavärden, lägesnycklar, händelsenamn och topicnamn förblir tekniska.",
        "securityEvents": "Publicera livscykelhändelser för larm/säkerhet som utelåsning, SOS och kommandonekande när det är tillgängligt.",
        "integrationEvents": "Publicera valda bryggs-/integrationshändelser som aktivitet från RF Bridge eller ESPHome när det är aktiverat.",
        "intro": "Lär dig hur du ansluter MQTT-klienter till brokern som Home Assistant använder, förstår RUBISE-topics och bygger säkra kommandon, sensorhändelser, kopplingar och taggskanningar.",
        "platform": "Exempelformat",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Linux / macOS-skal",
          "raw": "Rå payload eller topic"
        },
        "bridgeAvailable": "MQTT tillgängligt · {{count}} aktiva prenumerationer",
        "bridgeAvailable_one": "MQTT tillgängligt · {{count}} aktiv prenumeration",
        "bridgeUnavailable": "MQTT är otillgängligt eller frånkopplat",
        "copy": "Kopiera",
        "copied": "Kopierad",
        "copyLabel": "Kopiera {{label}}",
        "copySuccess": "MQTT-exemplet kopierat.",
        "copyFailed": "Webbläsaren kunde inte kopiera det här MQTT-exemplet.",
        "broker": {
          "title": "Konfiguration av broker och anslutning",
          "description": "En MQTT-broker är meddelandeservern som delas av Home Assistant, RUBISE och MQTT-klienter. RUBISE använder Home Assistants MQTT-integration; den ansluter inte direkt till brokern och lagrar inga broker-behörigheter.",
          "whereTitle": "Var brokern körs",
          "whereBody": "Använd tillägget Mosquitto Broker på Home Assistant OS, en annan betrodd dator i det lokala nätverket eller en annan broker som redan är konfigurerad för Home Assistant.",
          "addressTitle": "Vilken adress som ska användas",
          "addressBody": "127.0.0.1 betyder datorn som kör mosquitto_pub. Från en annan dator, använd brokerdatorns LAN-värdnamn eller IP-adress.",
          "integrationTitle": "Anslutning till Home Assistant",
          "integrationBody": "Konfigurera Inställningar → Enheter och tjänster → MQTT med brokerns värd, port, autentisering och TLS-inställningar. MQTT-hanteraren blir tillgänglig efter att Home Assistant har anslutit.",
          "securityTitle": "Portar och säkerhet",
          "securityBody": "Port 1883 betyder vanligtvis okrypterad MQTT och 8883 betyder vanligtvis MQTT över TLS, men använd de värden som är konfigurerade på din broker. Håll kommandotopics på ett betrott nätverk.",
          "stepInstall": "Installera eller identifiera MQTT-brokern och skapa inloggningsuppgifter enligt brokerns dokumentation.",
          "stepIntegration": "Anslut Home Assistants MQTT-integration till den brokern och bekräfta att den är tillgänglig.",
          "stepEnable": "Aktivera RUBISE MQTT-bryggan och aktivera sedan bara de inkommande funktioner som du tänker använda.",
          "stepSubscribe": "Prenumerera på ett status- eller resultattopic innan du publicerar en testbegäran.",
          "authNote": "Autentiserade klienter kan behöva -u <USERNAME> och sin klients alternativ för säkert lösenord. Lägg till TLS-alternativ som --cafile bara när brokern kräver det. RUBISE lagrar aldrig dessa klientargument."
        },
        "topics": {
          "title": "Topics och meddelandeflöde",
          "description": "Ett topic är den namngivna kanal som publicerare och prenumeranter använder. Dessa värden följer den aktuella RUBISE-konfigurationen.",
          "purpose": "Syfte",
          "topic": "Aktuellt topic",
          "direction": "Riktning",
          "behavior": "Beteende",
          "availability": "Tillgänglighet",
          "availabilityDescription": "Retained online/offline-tillstånd för bryggan.",
          "state": "Enkelt tillstånd",
          "stateDescription": "Retained maskinläsbart larmtillstånd.",
          "status": "Utökad status",
          "statusDescription": "Retained JSON-status för kontrollpaneler och paneler.",
          "events": "Händelseström",
          "eventsDescription": "Icke-retained larm-, säkerhets-, integrations- och valfria sensorhändelser.",
          "commands": "Kommandon",
          "commandsDescription": "Icke-retained förfrågningar som tas emot och valideras av RUBISE.",
          "commandResults": "Kommandoresultat",
          "commandResultsDescription": "Icke-retained godkänt eller nekat resultat kopplat via request_id.",
          "sensorEvents": "Generiska sensorhändelser",
          "sensorEventsDescription": "Icke-retained normaliserad sensor-JSON som tas emot av RUBISE.",
          "retainWarning": "Använd retain för tillgänglighet, tillstånd och status när en aktuell ögonblicksbild är användbar. Använd aldrig retain för kommandon, generiska sensorhändelser eller taggskanningar."
        },
        "direction": {
          "inbound": "Klient → RUBISE",
          "outbound": "RUBISE → broker"
        },
        "genericSensors": {
          "title": "Generiska sensorhändelser",
          "description": "Använd sensor_event när publiceraren kan skicka ett fullständigt normaliserat sensorobjekt som innehåller ID, typ, händelse och tillstånd.",
          "enabled": "Generisk inmatning av sensorhändelser är för närvarande aktiverad.",
          "disabled": "Generisk inmatning av sensorhändelser är för närvarande inaktiverad. Aktivera den under Sensorer innan du testar.",
          "distinction": "Generiska sensorhändelser beskriver redan en normaliserad RUBISE-händelse. Kopplingar per sensor översätter i stället en enhets befintliga enkla tillstånds-payload till den normaliserade formen."
        },
        "bindings": {
          "title": "MQTT-kopplingar per sensor",
          "description": "MQTT-tillståndskopplingar konfigureras på hanterade sensorer i fliken Sensorer. De prenumererar på ett befintligt enhetstopic och översätter dess text- eller JSON-tillstånd till en RUBISE-sensorhändelse.",
          "openSensors": "Öppna Sensorer",
          "stepNew": "För en ny MQTT-sensor, öppna Sensorer → MQTT-sensorer → Lägg till MQTT-sensor.",
          "stepExisting": "För en befintlig hanterad sensor, redigera den och lägg till en MQTT-koppling för tillståndstopic.",
          "stepConfigure": "Ange exakt topic, payloadformat, QoS, godtagna värden, JSON-sökvägar och policy för retained meddelanden.",
          "stepReload": "Spara sensorn och läs in MQTT-bryggan igen när en ändrad prenumeration inte är aktiv än.",
          "choose": "Konfigurerad koppling",
          "topic": "Exakt topic",
          "format": "Format och QoS",
          "acceptedActive": "Öppen / aktiva värden",
          "acceptedInactive": "Stängd / inaktiva värden",
          "paths": "JSON-sökvägar: state={{state}}, sensor-ID={{id}}, obligatoriskt ID={{match}}. Dessa är enkla punktsökvägar, inte fullständig JSONPath.",
          "mapping": "Listor med textpayloads är exakta och skiljer på versaler och gemener. Kontaktsensorer mappar öppen/stängd-värden till kontakttillstånd; rörelse- och andra sensorer mappar konfigurerade aktiva/inaktiva värden utifrån den hanterade sensortypen.",
          "observability": "Avvisade kopplingspayloads utlöser aldrig larmet. Säkra orsaker loggas och MQTT_SENSOR_EVENT_REJECTED skickas på händelseströmmen när händelsepublicering är tillgänglig; PIN-koder och behörighetshemligheter ingår inte.",
          "noBindings": "Inga MQTT-tillståndskopplingar är konfigurerade. Använd Öppna Sensorer för att skapa en och återvänd sedan hit för skräddarsydda exempel.",
          "bridgeDisabled": "MQTT-bryggan är inaktiverad.",
          "globalDisabled": "Globala MQTT-sensorkopplingar är inaktiverade.",
          "sensorDisabled": "Den hanterade sensorn är inaktiverad.",
          "bindingDisabled": "Den här kopplingen är inaktiverad.",
          "topicMissing": "Den här kopplingen har inget topic.",
          "wildcardTopic": "Jokertecken i topics är inte tillåtna för sensorkopplingar.",
          "reservedTopic": "Det här topicet krockar med ett reserverat RUBISE-topic.",
          "ready": "Den här kopplingen är kvalificerad för prenumeration.",
          "qos": "QoS"
        },
        "readers": {
          "title": "MQTT-taggläsare",
          "description": "En taggläsare prenumererar på ett exakt topic och presenterar en behörighet för det enhetliga identitetssystemet. Den är inte detsamma som larmets kommandotopic.",
          "choose": "Konfigurerad läsare",
          "topic": "Exakt skanningstopic",
          "payload": "Payloadformat och JSON-sökväg",
          "mode": "Läsarläge",
          "policy": "Autentisering och normalisering",
          "noReaders": "Inga MQTT-taggläsare är konfigurerade. Lägg till en under Taggläsare för att generera ett skräddarsytt exempel.",
          "safety": "Okända behörigheter gör ingenting som standard. Retained skanningar avvisas, upprepade händelse-ID:n och väntetider förhindrar dubbletter, och varje larmåtgärd använder fortfarande den vanliga auktoriseringskedjan."
        },
        "examples": {
          "subscribeStatus": "Prenumerera på utökad status",
          "subscribeResults": "Prenumerera på kommandoresultat",
          "publishCommand": "Publicera valt kommando",
          "publishSensorEvent": "Publicera generisk sensorhändelse",
          "publishBindingActive": "Publicera tillstånd för öppen eller aktiv koppling",
          "publishBindingInactive": "Publicera tillstånd för stängd eller inaktiv koppling",
          "publishTagScan": "Publicera skanning från taggläsare"
        },
        "rejections": {
          "reason": "Orsak",
          "meaning": "Betydelse",
          "action": "Vad du bör kontrollera",
          "effect": "Effekt på larmet",
          "invalidPayload": "Tolkning av JSON eller payload misslyckades.",
          "notMapped": "Det observerade tillståndet matchade ingen av de konfigurerade payloadlistorna.",
          "idMismatch": "Ett JSON-meddelande på ett delat topic tillhör ett annat sensor-ID.",
          "retained": "Brokern markerade meddelandet som retained och säkerhetspolicyn avvisade det.",
          "internal": "Den normaliserade sensorkedjan var otillgänglig eller bearbetningen misslyckades.",
          "noSubscription": "Ingen prenumeration",
          "noSubscriptionMeaning": "RUBISE tog aldrig emot meddelandet eftersom bryggan, den globala kopplingen, sensorn, kopplingen eller topicet är inaktivt.",
          "checkJson": "Validera JSON och de konfigurerade punktsökvägarna.",
          "checkLists": "Matcha stavning och versaler/gemener exakt mot godtagna värden.",
          "checkId": "Kontrollera json_sensor_id_path och match_sensor_id.",
          "publishWithoutRetain": "Publicera utan retain-flaggan.",
          "checkLogs": "Granska säkra loggar i Home Assistant och bryggans tillgänglighet.",
          "reload": "Aktivera alla spärrar, använd ett exakt icke-reserverat topic och läs in bryggan igen.",
          "noTrigger": "Avvisad; ingen larmutlösning.",
          "intentionalIgnore": "Ignorerad för den här kopplingen.",
          "notReceived": "Ingen händelse når sensorkedjan."
        },
        "troubleshooting": {
          "title": "Felsökning och säkerhet",
          "unavailable": "MQTT otillgängligt betyder att Home Assistant inte är ansluten till en broker eller att MQTT-integrationen inte är inläst.",
          "noResult": "Om kommandon inte ger något resultat: prenumerera först, verifiera de exakta aktuella topics, aktivera kommandoresultat och bekräfta att källan är tillåten.",
          "invalidPayload": "Använd riktig JSON i produktion. PowerShell-användare bör föredra ConvertTo-Json för att undvika att citattecken tas bort.",
          "retained": "Ta bort retained kommando-, sensor- eller skanningsmeddelanden från brokern innan du ansluter klienter igen.",
          "reload": "Läs in MQTT-bryggan igen efter att du ändrat topics, kopplingar, läsare eller Upptäckt-inställningar när prenumerationer inte uppdateras.",
          "privacy": "RUBISE inkluderar inte PIN-värden, råa behörigheter eller brokerlösenord i publicerade resultat eller normal diagnostik."
        }
      },
      "errors": {
        "actionFailed": "MQTT-åtgärden misslyckades."
      },
      "modern": {
        "attention": "Behöver uppmärksamhet",
        "bridgeHealth": "Bryggans hälsa",
        "editReader": "Redigera läsare",
        "section": "Avsnitt i MQTT-hanteraren",
        "subscriptions": "Prenumerationer",
        "inbound": "Inkommande funktioner",
        "security": "Säkerhetsläge",
        "outbound": "Utgående publicering",
        "summary": "Operativ sammanfattning för MQTT",
        "collapseReader": "Dölj läsarinställningar",
        "outboundHelp": "Tillstånds- och händelsekanaler som publiceras av RUBISE.",
        "noAttention": "Inga varningar för MQTT-konfigurationen behöver uppmärksamhet.",
        "attentionHelp": "Inställningar eller körningsförhållanden som är värda att granska.",
        "securityHelp": "Skydd med stor effekt och valfritt upptäcktsbeteende.",
        "schemaHelp": "Aktuellt RUBISE MQTT-schema och konfigurerat topicregister.",
        "bridgeHealthHelp": "Tillgänglighet för Home Assistant MQTT och den aktuella sammanfattningen av RUBISE-anslutningen.",
        "advancedDescription": "Granska det aktiva schemat, topicregistret och säkra payloadexempel.",
        "tagReadersDescription": "Hantera betrodda MQTT-behörighetsläsare utan att visa behörighetsvärden.",
        "sensorsDescription": "Ta emot normaliserade sensorhändelser och hantera MQTT-tillståndskopplingar per sensor.",
        "inboundHelp": "Kommandon, sensorhändelser, kopplingar och behörighetsläsare som RUBISE accepterar.",
        "discoveryDescription": "Publicera valfria Home Assistant MQTT Discovery-entiteter och välj lämpliga hanterade sensorkällor.",
        "publishingDescription": "Välj vilka tillstånds- och händelseströmmar från RUBISE som publiceras och hur retained tillstånd hanteras.",
        "overviewDescription": "Granska bryggans hälsa, utgående publicering, inkommande kontroller och säkerhetsinställningar på ett ögonkast.",
        "commandsDescription": "Styr larmet via ett betrott MQTT-kommandotopic med den befintliga auktoriseringskedjan."
      },
      "sensorsTab": {
        "add": "Lägg till MQTT-sensor",
        "turnOn": "Slå på",
        "listTitle": "MQTT-sensorer",
        "online": "Online",
        "offline": "Offline",
        "silent": "Tyst",
        "tamper": "Sabotage",
        "healthSensors": "MQTT-sensorer",
        "listen": "Lyssna",
        "lowBatteryCount": "Lågt batteri",
        "healthTitle": "Sensorhälsa",
        "state": "Tillstånd: {{value}}",
        "edit": "Redigera under Sensorer",
        "battery": "Batteri {{value}}%",
        "batteryLow": "Lågt batteri {{value}}%",
        "open": "Öppna MQTT-sensorer",
        "lastMessage": "Senaste meddelande: {{value}}",
        "importZigbee2mqtt": "Importera från Zigbee2MQTT",
        "genericTitle": "Avancerat: delat topic för sensorhändelser",
        "empty": "Inga MQTT-sensorer än. Använd Lägg till MQTT-sensor.",
        "healthHelp": "Onlinetillstånd, batteri och tystnad hos MQTT-sensorer.",
        "inputOff": "MQTT-sensorinmatning är av, så MQTT-sensorer ignoreras.",
        "summary": "Sensorer: {{sensors}} · Online: {{online}} · Offline: {{offline}} · Behöver uppmärksamhet: {{attention}}",
        "description": "Sensorer som rapporterar via MQTT, med deras hälsa. Lägg till sensorer här eller under Sensorer."
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "Larma borta",
          "arm_home": "Larma hemma",
          "arm_night": "Larma natt",
          "arm_vacation": "Larma semester",
          "arm_custom_bypass": "Larma anpassad förbikoppling",
          "disarm": "Larma av"
        },
        "compatible": "Kompatibelt",
        "title": "Kommandoformat",
        "strict": "Strikt (RUBISE)",
        "shellExample": "Test på kommandoraden",
        "haExample": "Home Assistants MQTT-larmpanel",
        "stateNames": "Tillståndsnamn på tillståndstopicet",
        "help": "Välj vad kommandotopicet accepterar.",
        "payloadNames": "Kommandonamn (lämna tomt för standardnamnen)",
        "disarmNeedsCode": "I kompatibelt läge kräver avlarmning alltid en kod.",
        "stateNamesHelp": "Lämna tomt för att publicera Home Assistants tillståndsnamn (armed_away, disarmed…). Ange ett namn bara om din knappsats förväntar sig ett annat.",
        "strictHelp": "Varje påslag eller avlarmning måste innehålla ett begärande-ID och en utgångstid. Upprepade eller sena meddelanden vägras. Använd detta för dina egna automationer och RUBISE-enheter.",
        "compatibleHelp": "Accepterar det som vanliga MQTT-larmknappsatser skickar: ren ARM_AWAY eller DISARM, eller JSON med command och code. Använd detta för Home Assistants MQTT-larmpanel, knappsatser i Alarmo-stil och väggplattor.",
        "compatibleRisk": "Alla som kan publicera till det här topicet kan försöka ge kommandon. Avlarmning kräver alltid en kod i det här läget, och felaktiga koder räknas mot PIN-utelåsningen. Skydda din broker med användarnamn och lösenord."
      },
      "getStarted": {
        "fix": {
          "zones": "Öppna Zoner",
          "haMqtt": "Konfigurera MQTT",
          "broker": "Öppna MQTT-inställningar"
        },
        "status": {
          "broker": "Brokern frånkopplad",
          "haMqtt": "Home Assistants MQTT-integration är inte konfigurerad"
        },
        "steps": {
          "input": "MQTT-sensorinmatning på",
          "haMqtt": "Home Assistants MQTT-integration",
          "sensors": "MQTT-sensorer tillagda: {{count}}",
          "sensors_one": "MQTT-sensorer tillagda: {{count}}",
          "broker": "Ansluten till MQTT-brokern",
          "zones": "Sensorer i en zon: {{count}} av {{total}}",
          "zones_one": "Sensorer i en zon: {{count}} av {{total}}"
        },
        "title": "Kom igång med MQTT-sensorer",
        "help": {
          "input": "Slår på MQTT-bryggan och kopplingar per sensor.",
          "sensors": "Den guidade konfigurationen lyssnar medan du utlöser varje sensor.",
          "haMqtt": "Lägg till MQTT-integrationen under Inställningar → Enheter och tjänster.",
          "broker": "Kontrollera att brokern körs och att MQTT-integrationen kan logga in.",
          "zones": "En sensor utan zon räknas i varje påslagsläge."
        },
        "description": "Några steg från ingen MQTT till sensorer som skyddar ditt hem."
      }
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge intern",
      "externalRfBridge": "RF Bridge extern",
      "mqtt": "MQTT",
      "haEntity": "HA-entitet",
      "custom": "Egen",
      "unknown": "Okänd",
      "unmanaged": "Ohanterad",
      "camera": "Kamera"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Avlarmat",
        "arming": "Larmar",
        "arming_home": "Larmar hemma",
        "arming_away": "Larmar borta",
        "armed_home": "Larmat hemma",
        "armed_away": "Larmat borta",
        "armed_night": "Larmat natt",
        "armed_vacation": "Larmat semester",
        "armed_custom_bypass": "Larmat med anpassad förbikoppling",
        "pending": "Ingångsfördröjning",
        "triggered": "Utlöst",
        "unavailable": "Otillgänglig",
        "unknown": "Okänd",
        "lockedOut": "Utelåst"
      },
      "actions": {
        "armHome": "Larma hemma",
        "armAway": "Larma borta",
        "armNight": "Larma natt",
        "armVacation": "Larma semester",
        "armCustomBypass": "Larma anpassat",
        "disarm": "Larma av",
        "clear": "Rensa",
        "enter": "Enter",
        "backspace": "Backsteg",
        "history": "Historik",
        "guidedTest": "Kör guidat larmtest"
      },
      "timers": {
        "exit_delay": "Utgångsfördröjning",
        "entry_delay": "Ingångsfördröjning",
        "trigger_timeout": "Larmtid",
        "lockout": "PIN-spärr"
      },
      "messages": {
        "ready": "Redo",
        "readyToArm": "Redo att larma på",
        "sensorsActive": "{{count}} sensorer aktiva",
        "sensorsActive_one": "{{count}} sensor aktiv",
        "noModesEnabled": "Inga larmlägen är aktiverade. Konfigurera lägen i RUBISE Home Alarm.",
        "enterPin": "Ange PIN",
        "pinRequired": "PIN krävs",
        "wrongPin": "Fel PIN",
        "pinLocked": "PIN spärrad",
        "commandAccepted": "Kommandot godkändes",
        "commandUnavailable": "Kommandot är otillgängligt",
        "commandNotAllowed": "Kommandot är inte tillåtet",
        "missingCode": "PIN krävs",
        "invalidPayload": "Ogiltig kommandopayload",
        "triggeredBy": "Utlöst av {{sensor}}",
        "recentActivity": "Senaste aktivitet",
        "activeSensors": "Aktiva sensorer",
        "lastAction": "Senaste åtgärd",
        "sourceHealth": "Källornas hälsa",
        "configError": "Konfigurera en alarm_control_panel-entitet för det här kortet.",
        "eventsUnavailable": "Liveuppdateringar är otillgängliga; en reserv med avfrågning kan behövas.",
        "safetyGestureEnabled": "Säkerhetsgest aktiverad"
      },
      "editor": {
        "layout": "Layout",
        "autoProfile": "Automatisk profil",
        "updateMode": "Uppdateringsläge",
        "pinEntryMode": "Läge för PIN-inmatning",
        "showRecentSensors": "Visa senaste sensorer",
        "showActiveSensors": "Visa aktiva sensorer",
        "showZones": "Visa zoner",
        "showSourceHealth": "Visa källornas hälsa",
        "sosEnabled": "Säkerhetsgest",
        "sosGesture": "Gest",
        "sosHoldSeconds": "Hålltid i sekunder",
        "activityTimeFormat": {
          "label": "Aktivitetstid",
          "elapsed": "Hur länge sedan",
          "clock": "Klockslag",
          "both": "Båda"
        },
        "moreViewMode": {
          "label": "Vy för fler detaljer",
          "takeover": "Kortskärm",
          "dialog": "Popup"
        },
        "iconUrl": {
          "label": "Egen ikon-URL",
          "description": "Valfri bild-URL. Om den inte är tillgänglig används RUBISE-emblemet."
        },
        "hiddenAction": {
          "title": "Dold åtgärd",
          "enabled": "Aktivera dold åtgärd",
          "description": "Valfri dold gest för nöd-/SOS-åtgärder utan att visa en synlig SOS-knapp.",
          "gesture": "Gest",
          "gestures": {
            "disabled": "Inaktiverad",
            "cornerTopLeft": "Håll nere övre vänstra hörnet",
            "cornerTopRight": "Håll nere övre högra hörnet",
            "cornerBottomLeft": "Håll nere nedre vänstra hörnet",
            "cornerBottomRight": "Håll nere nedre högra hörnet",
            "holdDisarm": "Håll nere Larma av",
            "holdPinButton": "Håll nere en knapp på knappsatsen"
          },
          "holdSeconds": "Hålltid",
          "pinButton": "Knapp på knappsatsen",
          "confirm": "Kräv bekräftelse",
          "disarmWarning": "Om Larma av öppnar PIN-bekräftelse, konfigurera en gest med en knapp på knappsatsen som reserv."
        },
        "language": {
          "label": "Språk",
          "auto": "Auto",
          "description": "Auto följer RUBISE-panelens språk när det är tillgängligt, därefter Home Assistants språk, med engelska som reserv."
        }
      },
      "pin": {
        "code": "Kod",
        "enterCode": "Ange kod",
        "enterCodeForAction": "Ange kod för att {{action}}"
      },
      "status": {
        "ready": "Redo",
        "readyToArm": "Redo att larma på",
        "protected": "Skyddat",
        "stateUnavailable": "Tillståndet är otillgängligt",
        "alarmTriggered": "Larmet utlöst",
        "triggeredBy": "Utlöst av {{sensor}}",
        "entryDelay": "Ingångsfördröjning · {{time}}",
        "exitDelay": "Utgångsfördröjning · {{time}}",
        "lockedOutRemaining": "Utelåst · {{time}}",
        "activeSensors": "{{count}} aktiva sensorer",
        "activeSensors_one": "{{count}} aktiv sensor",
        "lastSensor": "Senaste sensor: {{sensor}}",
        "lastActivity": "Senaste aktivitet: {{sensor}}"
      },
      "sections": {
        "activeSensors": "Aktiva sensorer",
        "recentActivity": "Senaste aktivitet"
      },
      "sensors": {
        "more": "+ {{count}} till",
        "more_one": "+ {{count}} till",
        "noneActive": "Inga aktiva sensorer",
        "noRecentActivity": "Ingen senaste aktivitet"
      },
      "more": {
        "showAll": "Visa alla",
        "back": "Tillbaka",
        "close": "Stäng",
        "recentActivityTitle": "Senaste aktivitet",
        "activeSensorsTitle": "Aktiva sensorer",
        "count": "{{count}} objekt",
        "count_one": "{{count}} objekt"
      },
      "hiddenAction": {
        "ready": "Åtgärden är klar",
        "confirm": "Bekräfta",
        "cancel": "Avbryt",
        "sent": "Åtgärden skickades",
        "failed": "Åtgärden misslyckades",
        "prompt": "Bekräfta eller avbryt den här åtgärden."
      },
      "sensorStates": {
        "open": "Öppen",
        "closed": "Stängd",
        "detected": "Detekterad",
        "clear": "Vilande",
        "active": "Aktiv",
        "inactive": "Inaktiv",
        "wet": "Våt",
        "dry": "Torr",
        "on": "På",
        "off": "Av",
        "cleared": "Vilande",
        "alarm": "Larm",
        "triggered": "Utlöst",
        "motion": "Rörelse",
        "no_motion": "Ingen rörelse",
        "normal": "Normal",
        "idle": "Overksam",
        "activity": "Aktivitet"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "Egen sensor"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "Godkänd",
        "armingHome": "Larmar hemma",
        "armingAway": "Larmar borta",
        "armingNight": "Larmar natt",
        "armingVacation": "Larmar semester",
        "armingCustom": "Larmar anpassat",
        "disarmed": "Avlarmat",
        "sending": "Skickar...",
        "confirming": "Bekräftar...",
        "triggering": "Utlöser...",
        "codeRequired": "Kod krävs",
        "invalidCode": "Ogiltig kod",
        "lockedOut": "Utelåst - {{time}}",
        "commandNotAllowed": "Kommandot är inte tillåtet",
        "cannotArmOpenSensors": "Kan inte larma på - sensorer är öppna",
        "alarmUnavailable": "Larmet är otillgängligt",
        "commandRejected": "Kommandot avvisades",
        "sosAcknowledged": "SOS kvitterat",
        "sosCleared": "SOS avslutat"
      },
      "settings": {
        "title": "Översiktskort",
        "description": "Konfigurera det kompakta larmkortet som visas på fliken Översikt.",
        "theme": {
          "label": "Korttema",
          "description": "Välj färgstilen som används av larmkortet i Översikt.",
          "options": {
            "merlot": "Merlot",
            "rubise": "RUBISE",
            "blue": "Blå",
            "noir": "Noir",
            "red": "Röd",
            "gold": "Guld",
            "green": "Grön",
            "pink": "Rosa",
            "auto": "Auto"
          }
        },
        "matchThemeElements": {
          "label": "Anpassa kortets kontroller efter temat",
          "description": "Använd den valda temafärgen på åtgärdsknappar, knappsatsens accenter, aktivitetspaneler, kanter och glöd. Kritiska larmlägen använder fortfarande varningsfärger."
        },
        "themeGlow": {
          "label": "Temaglöd",
          "description": "Lägg till en mjuk glöd och en ton av temafärgen på kortet. Stäng av för ett enkelt kort.",
          "options": {
            "off": "Av",
            "soft": "Mjuk",
            "full": "Full"
          }
        },
        "showHeaderIcon": {
          "label": "Visa rubrikikon",
          "description": "Visa RUBISE-emblemet, eller din egen bild, bredvid kortets rubrik."
        },
        "activeSensorLimit": {
          "label": "Antal visade aktiva sensorer",
          "description": "Ange 0 för att dölja Aktiva sensorer. Använd högre värden för övervaknings- eller väggpanelslayouter."
        },
        "recentActivityLimit": {
          "label": "Antal visade senaste aktiviteter",
          "description": "Ange 0 för att dölja Senaste aktivitet."
        },
        "keypadMode": {
          "label": "Knappsatsens beteende",
          "description": "Visa alltid är användbart för väggpaneler.",
          "options": {
            "auto": "Visa vid behov",
            "always": "Visa alltid knappsatsen",
            "hidden": "Dölj knappsatsen"
          }
        },
        "pinPromptArm": {
          "label": "PIN-fråga vid påslag",
          "description": "Styr när kortet frågar efter en PIN innan larmet slås på. PIN-kontrollerna i backend gäller fortfarande."
        },
        "pinPromptDisarm": {
          "label": "PIN-fråga vid avlarmning",
          "description": "Styr när kortet frågar efter en PIN innan larmet slås av. PIN-kontrollerna i backend gäller fortfarande."
        },
        "pinPrompt": {
          "options": {
            "system": "Använd larminställningarna",
            "always": "Fråga alltid först",
            "onReject": "Fråga bara om det krävs"
          }
        },
        "fastFeedback": {
          "label": "Snabb visuell återkoppling",
          "description": "Uppdatera kortet direkt medan du väntar på att Home Assistant ska bekräfta larmtillståndet."
        },
        "showSensorSource": {
          "label": "Visa sensorkälla"
        },
        "showSensorDuration": {
          "label": "Visa sensorns varaktighet"
        },
        "layout": {
          "label": "Kortlayout",
          "description": "Välj hur mycket information larmkortet i Översikt visar.",
          "options": {
            "auto": "Auto",
            "compact": "Kompakt",
            "standard": "Standard",
            "monitor": "Övervakning",
            "wallPanel": "Väggpanel"
          }
        },
        "pinTakeoverEnabled": {
          "label": "Skärm för PIN-bekräftelse",
          "description": "Visa en fokuserad skärm för PIN-bekräftelse innan skyddade larmkommandon skickas."
        },
        "pinTakeoverTimeout": {
          "label": "Tidsgräns för PIN-bekräftelse",
          "description": "Hur länge bekräftelseskärmen förblir öppen innan den avbryts automatiskt."
        },
        "keypadButtonSize": {
          "label": "Knappstorlek på knappsatsen",
          "description": "Välj knappstorleken som används av larmkortet i Översikt."
        },
        "keypadDensity": {
          "label": "Avstånd på knappsatsen",
          "description": "Välj hur tätt knapparna på knappsatsen sitter."
        },
        "unavailableGrace": {
          "label": "Respitperiod för otillgänglighet",
          "description": "Låt det senast kända kortläget vara synligt så här många sekunder medan Home Assistant återansluter. Ange 0 för att visa otillgänglig direkt."
        },
        "sos": {
          "title": "Visning av SOS / Tvång",
          "description": "Styr hur det smarta larmkortet visar aktiva nödincidenter. Tyst tvång förblir dolt om det inte uttryckligen aktiveras.",
          "showSosIncidents": {
            "label": "Visa SOS-incidenter",
            "description": "Visa synliga SOS- eller högljudda panikincidenter på kortet."
          },
          "showDuressIncidents": {
            "label": "Visa tvångsincidenter",
            "description": "Visa incidenter med tyst tvång på det här kortet. Låt det vara av för delade eller offentliga kontrollpaneler."
          },
          "showButton": {
            "label": "Visa synlig SOS-knapp",
            "description": "Lägger till en SOS-knapp som måste hållas nere för att bekräfta. Den är avstängd som standard för att undvika oavsiktliga panikåtgärder."
          },
          "holdSeconds": {
            "label": "Hålltid för SOS-knappen",
            "description": "Hur länge den synliga SOS-knappen måste hållas nere innan bekräftelsen visas."
          },
          "showAcknowledge": {
            "label": "Visa åtgärden Kvittera",
            "description": "Låt kortet kvittera aktiva incidenter när backend-policyn tillåter det."
          },
          "showClear": {
            "label": "Visa åtgärden Avsluta",
            "description": "Låt kortet avsluta aktiva incidenter när backend-policyn tillåter det."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "Skärm för PIN-bekräftelse",
        "pinTakeoverTimeout": "Tidsgräns för PIN-bekräftelse",
        "keypadButtonSize": "Knappstorlek på knappsatsen",
        "keypadDensity": "Avstånd på knappsatsen",
        "advancedKeypad": "Knappsatsalternativ",
        "keypadMode": "Knappsatsens beteende",
        "activeSensorLimit": "Antal visade aktiva sensorer",
        "recentActivityLimit": "Antal visade senaste aktiviteter"
      },
      "keypad": {
        "size": {
          "auto": "Auto",
          "small": "Liten",
          "medium": "Medel",
          "large": "Stor",
          "xl": "Extra stor",
          "custom": "Anpassad"
        },
        "density": {
          "compact": "Kompakt",
          "balanced": "Balanserad",
          "comfortable": "Bekväm"
        }
      },
      "takeover": {
        "title": "Bekräfta kommando",
        "prompt": "Ange en giltig PIN för att bekräfta {{action}}.",
        "cancel": "Avbryt",
        "ok": "OK",
        "timeout": "Avbryts om {{seconds}} s",
        "accepted": "Kommandot godkändes",
        "cancelled": "PIN-inmatningen avbröts",
        "expired": "PIN-inmatningen tog för lång tid",
        "invalidPin": "Ogiltig PIN",
        "lockedOut": "Utelåst",
        "commandRejected": "Kommandot avvisades"
      },
      "layouts": {
        "monitorLabel": "Sensorövervakning",
        "recentCount": "{{count}} senaste",
        "recentCount_one": "{{count}} senaste"
      },
      "pin": {
        "sosControlGeneric": "Åtgärd tillgänglig - ange kontroll-PIN",
        "sosControlAcknowledge": "SOS aktivt - ange SOS-kontroll-PIN för att kvittera",
        "sosControlClear": "SOS aktivt - ange SOS-kontroll-PIN för att avsluta",
        "sosControlAcknowledgeThenClear": "SOS aktivt - ange SOS-kontroll-PIN för att kvittera. Ange igen för att avsluta."
      },
      "unavailable": {
        "stateUnavailable": "Tillståndet är otillgängligt",
        "reconnecting": "Återansluter...",
        "lastKnown": "Senast kända",
        "reconnectingLastKnown": "Återansluter... visar senast kända tillstånd.",
        "commandNotSent": "Kommandot kunde inte skickas. Home Assistant återansluter."
      },
      "sos": {
        "title": "SOS-incident aktiv",
        "duressTitle": "Nödincident aktiv",
        "active": "Aktiv",
        "acknowledged": "Kvitterad",
        "activeFor": "aktiv i {{time}}",
        "source": "Källa: {{source}}",
        "acknowledge": "Kvittera",
        "acknowledgeWithPin": "Kvittera med PIN",
        "clear": "Avsluta",
        "clearWithPin": "Avsluta med PIN",
        "acknowledgeCommand": "Kvittera SOS-incident",
        "clearCommand": "Avsluta SOS-incident",
        "noActiveIncident": "Ingen aktiv SOS-incident",
        "button": "SOS",
        "buttonAria": "Håll nere för att starta SOS-nödläge",
        "buttonHold": "Håll {{seconds}} s",
        "behaviors": {
          "silent_duress": "Tyst tvång",
          "silent_disarm": "Tyst tvång",
          "loud_panic": "Högljudd panik",
          "incident_only": "Endast incident",
          "trigger_alarm": "Utlös larm",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "Fortfarande öppna",
        "consequenceBypass": "Om de fortfarande är öppna när larmet slås på förbikopplas de tills de stängs.",
        "consequenceViolation": "Om de fortfarande är öppna när larmet slås på utlöser de larmet.",
        "armAnyway": "Larma på ändå",
        "cancel": "Avbryt",
        "cancelled": "Påslaget avbröts.",
        "armingWithOpen": "Larmar på. Fortfarande öppna: {{sensors}}",
        "bypassed": "Förbikopplade tills de stängs: {{sensors}}",
        "verificationFailed": "Det gick inte att verifiera dörrar och fönster.",
        "unavailableSensor": "{{name}} (otillgänglig)"
      }
    },
    "alarmCard": {
      "title": "Larmkort",
      "description": "Registrera RUBISE-kortresursen, kopiera mallar för kontrollpaneler och hantera reservstandarder för kort som är minimalt konfigurerade.",
      "sections": {
        "appearance": {
          "title": "Reservutseende för kort",
          "description": "Styr hur det anpassade RUBISE-larmkortet ser ut på kontrollpaneler."
        },
        "content": {
          "title": "Reservinnehåll för kontrollpanel",
          "description": "Välj hur mycket sensorinformation som visas i kortet."
        },
        "keypad": {
          "title": "Reservknappsats och PIN",
          "description": "Konfigurera hur kortet ber om och visar PIN-inmatning."
        },
        "setup": {
          "title": "Konfiguration av smart kort",
          "description": "Registrera det anpassade kortets resurs och granska anvisningar för manuell konfiguration."
        },
        "manual": {
          "title": "Manuell konfiguration",
          "description": "Kopiera resurs-URL:en eller kort-YAML om du hellre konfigurerar kortet själv."
        }
      },
      "setupGuidance": {
        "title": "Konfigurationsvägledning",
        "description": "Registrera resursen, starta om eller läs in Home Assistant igen och lägg sedan till och konfigurera varje RUBISE-kort från kontrollpanelens kortredigerare.",
        "perCard": "Varje kontrollpanelskort kan ha egen layout, storlek, tema, knappsatsbeteende och sensorvisning.",
        "globalFallback": "Globala inställningar är endast reservstandarder. Inställningar per kort har företräde."
      },
      "templates": {
        "title": "Kortmallar",
        "description": "Kopiera en YAML-startkonfiguration för olika typer av kontrollpaneler.",
        "standard": "Standardkort för kontrollpanel",
        "mobile": "Kompakt mobilkort",
        "wall": "Kort för surfplatta / väggpanel",
        "monitor": "Sensorövervakningskort",
        "compatibility": "Kompatibilitetskort",
        "copy": "Kopiera YAML",
        "copied": "Kopierad"
      },
      "everyday": {
        "description": "Standarder för alla RUBISE-kort. Ett kort kan åsidosätta dem i sin kontrollpanelsredigerare."
      },
      "globalFallback": {
        "title": "Globala reservstandarder",
        "description": "Används bara när ett enskilt RUBISE-kort inte har egna inställningar. Konfigurera varje kort från kontrollpanelsredigeraren för layouter per enhet.",
        "advanced": "Avancerade reservstandarder"
      },
      "smartSetup": {
        "title": "Smart RUBISE Home Alarm-kort",
        "description": "Registrera RUBISE-kortresursen och starta sedan om eller läs in Home Assistant igen innan du lägger till kortet på din kontrollpanel.",
        "resource": {
          "title": "Kortresurs",
          "register": "Registrera resursen för det smarta kortet",
          "check": "Kontrollera resursen",
          "installed": "Installerad",
          "missing": "Saknas",
          "reloadRequired": "Registrerad",
          "manualRequired": "Manuell konfiguration krävs",
          "unknown": "Okänd",
          "registered": "Registrerad",
          "refreshNotice": "Resursen är registrerad. Starta om eller läs in Home Assistant igen innan du lägger till RUBISE-kortet i kontrollpanelsredigeraren.",
          "reloadNotice": "Starta om eller läs in Home Assistant igen innan du lägger till RUBISE-kortet i kontrollpanelsredigeraren.",
          "refreshHelp": "Om kortet inte visas i kortväljaren, starta om eller läs in Home Assistant igen och öppna sedan kontrollpanelsredigeraren på nytt.",
          "refreshButton": "Läs in Home Assistant igen",
          "refreshConfirm": "Läsa in Home Assistant igen nu? Osparade ändringar i kontrollpanelen kan gå förlorade."
        },
        "suggestions": {
          "title": "Konfigurationsförslag",
          "expert": {
            "title": "Expert",
            "description": "Registrera kortresursen och lägg sedan till kortet manuellt på valfri kontrollpanel."
          },
          "recommended": {
            "title": "Rekommenderas",
            "description": "Använd det smarta RUBISE-kortet som ditt huvudsakliga larmkort. Lägg till det manuellt i Översikt efter att du har registrerat resursen. Du kan själv ta bort eller dölja Home Assistants standardlarmkort om du bara vill ha ett synligt kort."
          },
          "compatibility": {
            "title": "Kompatibilitet",
            "description": "Använd båda korten. Låt Home Assistants standardlarmkort vara synligt och lägg till det smarta RUBISE-kortet bredvid."
          }
        },
        "manual": {
          "title": "Manuell kortkonfiguration",
          "subtitle": "Resurs-URL och exempel-YAML för avancerad/manuell konfiguration.",
          "resourceUrl": "Resurs-URL",
          "resourceType": "Resurstyp",
          "module": "JavaScript-modul",
          "cardYaml": "Kort-YAML",
          "copyResource": "Kopiera resurs-URL",
          "copyYaml": "Kopiera kort-YAML",
          "copied": "Kopierad"
        }
      },
      "header": {
        "title": "Larmkort",
        "description": "Registrera RUBISE-kortresursen, starta om eller läs in Home Assistant igen och lägg sedan till och konfigurera varje RUBISE-kort från kontrollpanelens kortredigerare.",
        "guidance": "Varje kontrollpanelskort kan ha egen layout, storlek, tema, knappsatsbeteende och sensorvisning. Inställningar per kort har företräde."
      }
    },
    "severity": {
      "info": "Info",
      "warning": "Varning",
      "critical": "Kritisk",
      "emergency": "Nödläge"
    },
    "sos": {
      "title": "SOS / Tvång",
      "description": "Konfigurera tyst tvång, panikåtgärder, källor endast för nödsituationer, incidentaviseringar och externa SOS-automationshändelser.",
      "status": {
        "disabled": "Inaktiverad",
        "ready": "Redo",
        "active": "Aktiv incident",
        "acknowledged": "Kvitterad"
      },
      "profiles": {
        "duress": "Tvång",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "Tyst tvång",
        "loudPanic": "Högljudd panik",
        "incidentOnly": "Endast incident",
        "triggerAlarm": "Utlös larm",
        "silentDuressDescription": "Håller de vanliga larmytorna lugna medan en dold nödincident skapas och betrodda mål aviseras.",
        "loudPanicDescription": "Skapar en synlig nödincident och skickar nödaviseringar. Kan kombineras med sirener eller nödåtgärder.",
        "incidentOnlyDescription": "Skapar och aviserar en SOS-/Tvångsincident utan att ändra larmets tillstånd.",
        "triggerAlarmDescription": "Skapar en SOS-/Tvångsincident och utlöser larmet via den vanliga larmkedjan.",
        "silent_duress": {
          "label": "Tyst tvång",
          "description": "Håller de vanliga larmytorna lugna medan en dold nödincident skapas och betrodda mål aviseras."
        },
        "loud_panic": {
          "label": "Högljudd panik",
          "description": "Skapar en synlig nödincident och skickar nödaviseringar. Kan kombineras med sirener eller nödåtgärder."
        },
        "incident_only": {
          "label": "Endast incident",
          "description": "Skapar och aviserar en SOS-/Tvångsincident utan att ändra larmets tillstånd."
        },
        "trigger_alarm": {
          "label": "Utlös larm",
          "description": "Skapar en SOS-/Tvångsincident och utlöser larmet via den vanliga larmkedjan."
        }
      },
      "behavior": {
        "title": "Beteende",
        "guideTitle": "Beteendeguide"
      },
      "fields": {
        "clearAtPanelHelp": "En tvångs- eller SOS-PIN startar en incident, och en vanlig PIN som anges på en fysisk panel avslutar den, oavsett vad den här inställningen säger.",
        "enabled": "Aktivera SOS / Tvång",
        "enabledHelp": "Låter nöd-PIN-koder, konfigurerade källor, kortgester och maskinvarupaneler skapa SOS- / Tvångsincidenter.",
        "defaultDuressBehavior": "Standardbeteende för Tvång",
        "defaultDuressBehaviorHelp": "Tyst tvång håller de vanliga larmytorna lugna medan betrodda mål aviseras.",
        "defaultSosBehavior": "Standardbeteende för SOS",
        "defaultSosBehaviorHelp": "Högljudd panik är till för uttryckliga nödsignaler och kan konfigureras att utlösa larmet.",
        "blockAudibleDuringDuress": "Håll automationer tysta under tvång",
        "blockAudibleDuringDuressHelp": "Medan en tvångsincident är aktiv hoppar automationer över steg som ger ljud, till exempel sirener, högtalare och talade meddelanden. Lampor, webhooks och aviseringar körs fortfarande. Om du stänger av detta kan en automation låta en siren ljuda och avslöja att någon bett om hjälp.",
        "unknownSoundTitle": "RUBISE kan inte avgöra om de här stegen ger ljud",
        "unknownSoundBody": "De här automationsstegen fortsätter att köras under tvång. Om något av dem styr en siren eller högtalare kan det avslöja att någon bett om hjälp. Kontrollera varje steg och ta bort alla steg som ger ljud.",
        "unknownSoundMore": "Och {{count}} till.",
        "unknownSoundMore_one": "Och {{count}} till.",
        "includeDuressDetailsInEvents": "Ta med tvångsdetaljer i händelser",
        "includeDuressDetailsInEventsHelp": "Av som standard, så att Home Assistant-händelser, MQTT och ESPHome-noder visar en tvångsincident som en vanlig tyst SOS. Slå bara på detta för privat övervakning: allt som prenumererar på Home Assistant-händelser eller MQTT kan då se att tvång användes. Reaktioner på ”SOS avslutat” körs aldrig för en tvångsincident, inte ens när detta är på."
      },
      "incident": {
        "title": "Aktuell incidentstatus",
        "none": "Ingen aktiv SOS-incident.",
        "activeTitle": "Nödincident aktiv",
        "acknowledgedTitle": "Nödincident kvitterad",
        "started": "Startad {{time}}",
        "source": "Källa: {{source}}",
        "clearHelp": "Att avsluta stoppar upprepade aviseringar och registrerar vem som löste nödsituationen.",
        "acknowledgedBy": "Kvitterad av {{actor}} kl. {{time}}",
        "acknowledgeHelp": "Kvittering registrerar att en administratör har sett incidenten. Incidenten förblir aktiv tills den avslutas.",
        "acknowledgeDialogHelp": "Ange en administratörs-PIN eller en aktiverad SOS-incidentkontroll-PIN för att kvittera den här incidenten.",
        "acknowledgeAdminPinHelp": "Ange en administratörs-PIN eller en giltig SOS-incidentkontroll-PIN som får kvittera incidenter.",
        "clearAdminPinHelp": "Ange en administratörs-PIN eller en giltig SOS-incidentkontroll-PIN som får avsluta incidenter."
      },
      "pins": {
        "title": "PIN-inställningar",
        "duressTitle": "Tvångs-PIN",
        "duressDescription": "Använd detta när någon tvingas larma av. Systemet kan se ut att larma av som vanligt medan betrodda kontakter aviseras tyst och en Tvångsincident registreras.",
        "sosTitle": "SOS-PIN",
        "sosDescription": "Använd detta för uttrycklig panik- eller nödaktivering. Beroende på valt beteende kan den skapa en högljudd panik, utlösa larmet eller skapa en nödsituation med enbart incident.",
        "defaultWarning": "Standard-PIN-koder för nödsituationer är lätta att gissa. Ändra Tvångs-PIN, SOS-PIN och PIN för SOS-incidentkontroll innan du förlitar dig på läget SOS / Tvång, eller markera ”Jag förstår” för att tillåta standard-PIN-koder för testning.",
        "newDuressPin": "Ny Tvångs-PIN",
        "newSosPin": "Ny SOS-PIN",
        "duressDefaultPin": "Standard-PIN för Tvång: {{pin}}",
        "sosDefaultPin": "Standard-PIN för SOS: {{pin}}",
        "defaultPinHelp": "Ändra den här PIN-koden innan du förlitar dig på nödläget. Standard-PIN-koder för nödsituationer måste ändras eller uttryckligen bekräftas före aktivering.",
        "confirmDefaultPin": "Jag förstår och tillåter standard-PIN-koder för nödsituationer",
        "incidentControlSection": "Incidentkontroll",
        "incidentControlTitle": "PIN för SOS-incidentkontroll",
        "incidentControlDescription": "Valfri PIN som används för att kvittera eller avsluta en aktiv SOS-/Tvångsincident från den vanliga larmknappsatsen. Den här PIN-koden utlöser inte SOS. Den fungerar bara medan en SOS-/Tvångsincident är aktiv.",
        "incidentControlDefaultPin": "Standard-PIN för SOS-incidentkontroll: {{pin}}",
        "incidentControlMode": "När den här PIN-koden anges",
        "incidentControlModeHelp": "Välj vad den här PIN-koden gör medan en SOS-/Tvångsincident är aktiv.",
        "incidentControlModeHelpAcknowledgeThenClear": "Den första giltiga inmatningen kvitterar den aktiva incidenten och pausar påminnelser. En andra giltig inmatning avslutar den.",
        "incidentControlModes": {
          "disabled": "Gör ingenting / Inaktiverad",
          "acknowledge": "Kvittera incident",
          "clear": "Avsluta incident",
          "acknowledgeThenClear": "Kvittera först, avsluta vid andra inmatningen"
        },
        "newIncidentControlPin": "Ny PIN för SOS-incidentkontroll",
        "adminPinDialogHelp": "Ange en befintlig administratörs-PIN för att godkänna den här ändringen av nöd-PIN.",
        "defaultPinChanged": "Standard-PIN-koden har ändrats.",
        "offWarning": "SOS / Tvång är avstängt, så de här PIN-koderna gör ingenting ännu."
      },
      "notifications": {
        "title": "Aviseringar och eskalering",
        "severity": "Allvarlighetsgrad",
        "severityHelp": "Styr hur SOS-/Tvångsaviseringar levereras av den befintliga aviseringsmotorn, inklusive regler per enhet för ljud, vibration och volymåsidosättning.",
        "repeatUntil": "Upprepa aviseringar",
        "repeatUntilHelp": "Styr när nödpåminnelser upphör.",
        "repeatInterval": "Upprepningsintervall (sekunder)",
        "repeatIntervalHelp": "Minst 30 sekunder. Standard är 300 sekunder.",
        "groupsHelp": "Aviseringsgrupper som tar emot SOS- / Tvångsincidenter.",
        "devicesHelp": "Direkta aviseringsenheter som tar emot SOS- / Tvångsincidenter.",
        "volumeOverrideTitle": "Volymåsidosättning",
        "volumeOverrideHint": "Volymåsidosättning styrs per enhet i Aviseringar > Enheter.",
        "openDevices": "Öppna aviseringsenheter",
        "peopleLabel": "Personer som ska underrättas",
        "peopleHelp": "Varje person underrättas på alla mobiler som är tilldelade hen. En mobil med båda apparna underrättas bara en gång, via RUBISE-appen.",
        "personNoPhone": "Ingen mobil tilldelad. Tilldela en under Användare.",
        "noPeople": "Inga användare är aktiverade ännu. Lägg till personer under Användare.",
        "moreTargets": "Andra mottagare",
        "moreTargetsCount": "Andra mottagare ({{count}} valda)",
        "moreTargetsCount_one": "Andra mottagare ({{count}} vald)",
        "moreTargetsHelp": "Aviseringsgrupper och enskilda mobiler, för installationer som inte bygger på personer.",
        "volumeOverrideCompanionHint": "Gäller bara mobiler med Companion-appen och ställs in per enhet under Aviseringar > Enheter. Mobiler med RUBISE-appen använder larmljudet som är inställt i appen."
      },
      "repeat": {
        "never": "Upprepa inte",
        "acknowledged": "Tills kvitterad",
        "cleared": "Tills avslutad"
      },
      "sources": {
        "title": "Nödkällor",
        "description": "Dedikerade sensorer och maskinvaruingångar kan skapa SOS- / Tvångsincidenter utan att bli vanliga larmkontroller.",
        "addTitle": "Lägg till nödkälla",
        "editTitle": "Redigera nödkälla",
        "profile": "Profil",
        "behavior": "Beteende",
        "participation": "Larmdeltagande",
        "emergencyOnly": "Källa endast för nödsituationer",
        "alsoAlarmSensor": "Även larmsensor",
        "emergencyOnlyHelp": "Källor endast för nödsituationer flyttas till en dold SOS-zon som inte utlöser. Använd Även larmsensor bara om den här ingången också ska delta i vanliga larmlägen."
      },
      "actions": {
        "acknowledge": "Kvittera",
        "clearIncident": "Avsluta incident",
        "setDuressPin": "Ange Tvångs-PIN",
        "setSosPin": "Ange SOS-PIN",
        "addSource": "Lägg till källa",
        "testDuress": "Testa Tvångsincident",
        "testSos": "Testa SOS-incident",
        "setIncidentControlPin": "Ange SOS-kontroll-PIN"
      },
      "recent": {
        "title": "Senaste incidenter",
        "empty": "Inga senaste incidenter att visa.",
        "description": "Senaste SOS-/Tvångsaktivitet som visas för snabb granskning. Granskningsposter behålls även när den här listan rensas.",
        "displayWindow": "Visningsfönster för senaste incidenter",
        "displayWindowHelp": "Styr hur länge avslutade incidenter förblir synliga i den här listan. Det tar inte bort granskningsposter.",
        "displayWindow7": "7 dagar",
        "displayWindow14": "14 dagar",
        "displayWindow30": "30 dagar",
        "displayWindowAll": "Alla",
        "clear": "Rensa senaste incidenter",
        "clearConfirmTitle": "Rensa senaste incidenter?",
        "clearConfirmBody": "Detta döljer bara avslutade incidenter från listan över senaste i SOS / Tvång. Granskningsposter och larmhistorik behålls.",
        "emptyAfterClear": "Avslutade incidenter finns kvar i granskningshistoriken."
      },
      "audit": {
        "sos_triggered": "Incident skapad",
        "sos_cleared": "Incident avslutad",
        "sos_acknowledged": "Incident kvitterad",
        "sos_pin_changed": "SOS-PIN ändrad",
        "duress_pin_changed": "Tvångs-PIN ändrad",
        "sos_clear_policy_changed": "Avslutspolicy ändrad",
        "ack_clear_pin_changed": "PIN för SOS-incidentkontroll ändrad",
        "sos_acknowledged_by_incident_control_pin": "Incident kvitterad med PIN för SOS-incidentkontroll",
        "sos_cleared_by_incident_control_pin": "Incident avslutad med PIN för SOS-incidentkontroll",
        "sos_incident_control_pin_rejected": "PIN för SOS-incidentkontroll avvisades",
        "sos_notification_action_rejected": "SOS-aviseringsåtgärd avvisades",
        "sos_audible_action_blocked": "Automationssteg hölls tyst under tvång"
      },
      "errors": {
        "pinMin6": "Nöd-PIN måste vara minst 6 siffror",
        "pickSource": "Välj först en hanterad nödkälla",
        "confirmDefaultDuressPin": "Ändra Tvångs-PIN eller markera ”Jag förstår” innan du aktiverar Tvångs-PIN.",
        "confirmDefaultSosPin": "Ändra SOS-PIN eller markera ”Jag förstår” innan du aktiverar SOS-PIN.",
        "confirmDefaultIncidentControlPin": "Ändra PIN för SOS-incidentkontroll eller markera ”Jag förstår” innan du aktiverar den."
      },
      "haEvents": {
        "title": "Home Assistant-händelser",
        "description": "SOS-/Tvångsincidenter skickar också Home Assistant-händelser så att avancerade användare kan bygga automationer utanför RUBISE Home Alarm.",
        "expand": "Visa händelsenamn"
      },
      "incidents": {
        "duressCreated": "Tvångsincident skapad",
        "sosCreated": "SOS-incident skapad",
        "cleared": "SOS-incident avslutad",
        "acknowledged": "SOS-incident kvitterad",
        "event": "SOS- / Tvångshändelse",
        "testIncident": "Testincident",
        "sourceLine": "Källa: {{source}}",
        "actorLine": "Källa: {{source}} · Av: {{actor}}",
        "statusCreated": "Aktiv",
        "statusAcknowledged": "Kvitterad",
        "statusCleared": "Avslutad",
        "acknowledgeAdminPinHelp": "Ange en administratörs-PIN eller en giltig SOS-incidentkontroll-PIN som får kvittera incidenter.",
        "clearAdminPinHelp": "Ange en administratörs-PIN eller en giltig SOS-incidentkontroll-PIN som får avsluta incidenter.",
        "statusHeldBack": "Hölls tyst"
      },
      "readiness": {
        "title": "Nödberedskap",
        "description": "Använd den här checklistan innan du förlitar dig på SOS / Tvång i en verklig nödsituation. Det är bara en guide; backend tillämpar fortfarande alla säkerhetsregler.",
        "readyBadge": "Redo",
        "summaryReady": "Grundinställningarna för SOS / Tvång ser redo ut.",
        "summaryWarnings": "{{count}} punkter kan behöva granskas innan man förlitar sig på detta.",
        "summaryWarnings_one": "{{count}} punkt kan behöva granskas innan man förlitar sig på detta.",
        "privacyTitle": "Integritet för tyst tvång",
        "privacyDesc": "Tyst tvång håller de vanliga larmytorna lugna. Gränssnittet för administratör/konfiguration kan fortfarande visa incidenter för säkerhets- och granskningsändamål.",
        "systemEnabledTitle": "SOS / Tvång aktiverat",
        "systemEnabledDesc": "Nöd-PIN-koder, källor, gester och panelavsikter kan skapa incidenter.",
        "systemDisabledTitle": "SOS / Tvång inaktiverat",
        "systemDisabledDesc": "Nödsignaler skapar inga SOS- / Tvångsincidenter förrän funktionen har aktiverats.",
        "duressReadyTitle": "Tvångs-PIN redo",
        "duressReadyDesc": "Tvångs-PIN är aktiverad och använder inte standardnöd-PIN.",
        "duressDefaultTitle": "Tvångs-PIN är fortfarande standard",
        "duressDefaultDesc": "Ändra Tvångs-PIN eller bekräfta uttryckligen standardvärdet innan du aktiverar detta för verklig användning.",
        "duressDisabledTitle": "Tvångs-PIN inaktiverad",
        "duressDisabledDesc": "Tvångsavlarmning med PIN är av. Andra nödkällor kan fortfarande användas om de är aktiverade.",
        "sosReadyTitle": "SOS-PIN redo",
        "sosReadyDesc": "SOS-PIN är aktiverad och använder inte standardnöd-PIN.",
        "sosDefaultTitle": "SOS-PIN är fortfarande standard",
        "sosDefaultDesc": "Ändra SOS-PIN eller bekräfta uttryckligen standardvärdet innan du aktiverar detta för verklig användning.",
        "sosDisabledTitle": "SOS-PIN inaktiverad",
        "sosDisabledDesc": "Uttrycklig nödaktivering med SOS-PIN är av. Andra nödkällor kan fortfarande användas om de är aktiverade.",
        "notificationsReadyTitle": "Aviseringar tillgängliga",
        "notificationsReadyDesc": "SOS / Tvång kan använda den befintliga aviseringsmotorn och enhetsleveransreglerna.",
        "notificationsDisabledTitle": "Aviseringar inaktiverade",
        "notificationsDisabledDesc": "Nödincidenter kan fortfarande registreras, men aviseringar når kanske ingen.",
        "targetsReadyTitle": "Aviseringsmål valda",
        "targetsReadyDesc": "Konfigurerade grupper eller enheter får SOS- / Tvångsaviseringar.",
        "targetsMissingTitle": "Inga SOS- / Tvångsmål valda",
        "targetsMissingDesc": "Välj minst en aviseringsgrupp eller enhet så att betrodda kontakter blir varnade.",
        "testReadyTitle": "Test skickat nyligen",
        "testReadyDesc": "Ett SOS- / Tvångstest från konfigurationspanelen finns i granskningsloggen.",
        "testMissingTitle": "Inget nyligt test hittades",
        "testMissingDesc": "Skicka en testincident efter att du har konfigurerat mål och enheternas leveransbeteende.",
        "repeatReadyTitle": "Upprepade påminnelser aktiverade",
        "repeatReadyDesc": "Aktiva incidenter upprepas tills det konfigurerade stoppvillkoret.",
        "repeatOffTitle": "Upprepade påminnelser av",
        "repeatOffDesc": "Nödaviseringar skickas en gång om inte en annan incidentåtgärd inträffar.",
        "clearProtectedTitle": "Avslut kräver administratörs-PIN",
        "clearProtectedDesc": "Att avsluta en aktiv incident kräver administratörsbekräftelse.",
        "clearUnprotectedTitle": "Avslut kräver ingen administratörs-PIN",
        "clearUnprotectedDesc": "Incidenter kan avslutas från den här panelen utan att ange en administratörs-PIN.",
        "sourcesReadyTitle": "Nödkällor konfigurerade",
        "sourcesReadyDesc": "Minst en dedikerad sensor eller maskinvarukälla kan skapa incidenter.",
        "sourcesMissingTitle": "Inga nödkällor konfigurerade",
        "sourcesMissingDesc": "Det är lugnt om du bara använder nöd-PIN-koder eller kortgester.",
        "warningBadgeOne": "1 punkt",
        "warningBadgeMany": "{{count}} punkter",
        "warningBadgeMany_one": "{{count}} punkt",
        "summaryWarningOne": "1 punkt kan behöva granskas innan man förlitar sig på detta."
      },
      "testing": {
        "title": "Test och leveransförhandsvisning",
        "summary": "Förhandsgranska vem som aviseras och skicka avsiktliga testincidenter.",
        "description": "Använd detta innan du förlitar dig på SOS / Tvång. Tester skapar granskningsposter men markeras som tester från konfigurationspanelen.",
        "severity": "Allvarlighetsgrad",
        "targets": "Kommer att avisera",
        "repeat": "Upprepningspolicy",
        "lastTest": "Senaste test",
        "noLastTest": "Ingen testincident skickad ännu",
        "lastTestBadge": "Testad",
        "noTestBadge": "Inte testad",
        "noTargets": "Inga mål valda",
        "moreTargets": "+ {{count}} till",
        "moreTargets_one": "+ {{count}} till",
        "deliveryTitle": "Enheternas leveransbeteende",
        "deliveryDesc": "SOS / Tvång använder den befintliga aviseringsmotorn, inklusive inställningar per enhet för ljud, vibration, språk och volymåsidosättning.",
        "confirm": "Detta skickar riktiga aviseringar till alla som tar emot SOS- / Tvångsincidenter och skapar en testincident. Avsluta den när du är klar.",
        "send": "Skicka test"
      },
      "escalation": {
        "summary": "Eskalering för SOS / Tvång konfigureras i Aviseringar. Den körs bara om en incident förblir aktiv efter eskaleringsfördröjningen.",
        "openSettings": "Öppna eskaleringsinställningar"
      },
      "acknowledgement": {
        "title": "Kvitteringsbeteende",
        "description": "Kvittering bekräftar att incidenten har setts. Den avslutar inte nödsituationen i sig.",
        "stopReminders": "Kvittering stoppar upprepade påminnelser",
        "stopRemindersHelp": "På som standard. Incidenten förblir aktiv, men påminnelseaviseringar upphör efter kvittering.",
        "stopEscalation": "Kvittering stoppar eskalering",
        "stopEscalationHelp": "Av som standard. Låt eskaleringen vara aktiv om inte ditt arbetsflöde anser att kvittering räcker för att stoppa eskalering.",
        "sendConfirmation": "Skicka kvitteringsbekräftelse",
        "sendConfirmationHelp": "Skicka en resultatbekräftelse tillbaka till enheten som kvitterade incidenten när åtgärdsbara bekräftelser är aktiverade.",
        "requirePin": "Kräv PIN för att kvittera",
        "requirePinHelp": "När detta är aktiverat kräver kvittering från den här panelen en administratörs-PIN eller en aktiverad SOS-incidentkontroll-PIN."
      },
      "recipients": {
        "title": "Vem som får veta",
        "noOneElse": "Ingen annan skulle få veta. Lägg till en annan telefon eller person.",
        "noOneElseHelp": "Du kan ändå spara. Ett enpersonshem kan förlita sig på sirener eller automationer.",
        "affected": "Påverkar: {{ways}}",
        "checking": "Kontrollerar vem som skulle få veta...",
        "unavailable": "Det gick inte att kontrollera vem som skulle få veta.",
        "unavailableHelp": "Detta bekräftar inte att någon skulle få veta.",
        "nobodyElse": "Ingen annan",
        "viaEscalation": "{{name}} (senare, om inte avslutad)",
        "noWays": "Inget sätt att starta SOS är på ännu.",
        "phoneWay": "SOS-knapp på {{name}}",
        "pill": "Kontrollera vem som får veta",
        "personNoPhone": "{{name}} har ingen mobil som kan ta emot larmaviseringar.",
        "personDisabled": "{{name}} är inaktiverad eller finns inte längre."
      },
      "guide": {
        "howItEnds": "För att avsluta en incident, ange en vanlig PIN på en väggpanel eller knappsats, även om larmet redan visar Avlarmat.",
        "open": "Guidad konfiguration",
        "stepOf": "Steg {{step}} av {{total}}: {{title}}",
        "stepStart": "Hur det startar",
        "stepAction": "Vad det gör",
        "stepWho": "Vem som får veta",
        "stepTest": "Säkert test",
        "testHelp": "Detta skickar en testavisering till de här telefonerna. Ingen siren, inget larm och ingen incident.",
        "testSend": "Skicka test",
        "checkReceipts": "Kontrollera kvitton",
        "sent": "Skickad",
        "received": "Mottagen",
        "unknown": "Inte bekräftad",
        "failed": "Inte mottagen",
        "cooldown": "Vänta några sekunder och försök sedan igen.",
        "testFailed": "Testet kunde inte skickas."
      }
    },
    "setupWizard": {
      "title": "Guidad larmkonfiguration",
      "description": "Konfigurera användare, zoner, lägen, aviseringsmål, telefoner med RUBISE-appen, SOS, Enheter/kameror och en sensorkarta — med de fullständiga flikarna ett klick bort.",
      "loading": "Läser in konfigurationsstatus...",
      "exit": "Stäng",
      "back": "Tillbaka",
      "next": "Nästa",
      "skip": "Hoppa över för tillfället",
      "finish": "Slutför konfigurationsgranskningen",
      "notCompleted": "Installationsguiden har inte slutförts ännu.",
      "lastCompleted": "Senast slutförd: {{time}}",
      "stepProgress": "Steg {{current}} av {{total}}",
      "testResult": "{{status}} kl. {{time}}",
      "overviewPrompt": {
        "title": "Slutför den guidade larmkonfigurationen",
        "description": "En kort guide kontrollerar användare, zoner, larmlägen, aviseringar, telefoner med RUBISE-appen, SOS / Tvång, historik, Enheter/kameror och hur sensorer läggs till.",
        "start": "Starta guidad konfiguration",
        "dismiss": "Avfärda"
      },
      "status": {
        "ready": "Redo",
        "warning": "Behöver granskas",
        "missing": "Saknas",
        "optional": "Valfritt",
        "skipped": "Överhoppad"
      },
      "overall": {
        "ready": {
          "title": "Konfigurationen ser redo ut",
          "description": "De obligatoriska kontrollerna för larmkonfigurationen är godkända. Valfria punkter kan finslipas senare."
        },
        "warning": {
          "title": "Konfigurationen är användbar med punkter att granska",
          "description": "Ingen obligatorisk konfigurationspunkt saknas, men ett eller flera områden bör testas eller granskas innan du förlitar dig på systemet."
        },
        "missing": {
          "title": "Konfigurationen behöver fortfarande obligatoriska punkter",
          "description": "Slutför de saknade punkterna innan du förlitar dig på RUBISE Home Alarm för skydd."
        }
      },
      "steps": {
        "users": {
          "short": "Användare",
          "title": "Användare och PIN-koder",
          "description": "Se till att minst en aktiverad administratör kan hantera och återställa larmet.",
          "helper": "Skapa en administratörsanvändare med en PIN eller en behörighet som stöds. PIN-värden skrivs via samma säkra användar-API:er som fliken Användare."
        },
        "zones": {
          "short": "Zoner",
          "title": "Larmzoner",
          "description": "Skapa de vanliga larmområden som sensorerna tillhör.",
          "helper": "Använd zoner för verklig larmtäckning. Områden med enbart avisering och enbart SOS hålls åtskilda från vanlig larmutlösning."
        },
        "sensors": {
          "short": "Sensorer",
          "title": "Sensorer",
          "description": "Granska hanterade sensorer och tilldela aktiverade sensorer till vanliga larmzoner.",
          "helper": "Sensorer konfigureras i den fullständiga fliken Sensorer så att ihopparning, kopplingar och granskningsköer förblir synliga."
        },
        "modes": {
          "short": "Lägen",
          "title": "Larmlägen",
          "description": "Bekräfta att Larma hemma eller Larma borta skyddar minst en vanlig zon.",
          "helper": "Granska vilka zoner som ingår i varje larmläge. Guiden kontrollerar bara beredskap; den larmar inte på."
        },
        "notifications": {
          "short": "Mål",
          "title": "Aviseringsmål",
          "description": "Konfigurera minst en aktiverad aviseringsenhet eller grupp (Home Assistant notify-tjänster, HTML5 eller andra mål).",
          "helper": "Använd det här steget för generiska notify-tjänster och grupper. Telefoner med RUBISE-appen konfigureras i nästa steg under Enheter."
        },
        "notification_test": {
          "short": "Testavisering",
          "title": "Test av aviseringsleverans",
          "description": "Skicka en säker testavisering för att bekräfta att leveransen fungerar.",
          "helper": "Detta skickar bara ett testmeddelande. Det utlöser inte larmet, SOS / Tvång, Sensoraviseringar eller recept."
        },
        "history_card": {
          "short": "Historik/kort",
          "title": "Historik och smart larmkort",
          "description": "Bekräfta att du har en tydlig kontrollyta för vardagen och ett sätt att granska historiken.",
          "helper": "Översikten är en hälsopanel. Det smarta larmkortet är kontrollytan och Historik är den detaljerade händelseloggen."
        },
        "review": {
          "short": "Granska",
          "title": "Beredskapsgranskning",
          "description": "Granska konfigurationssammanfattningen och slutför guiden.",
          "helper": "När guiden slutförs lagras en beredskapsögonblicksbild för gränssnittet. Den ändrar inte larmets tillstånd eller beteende."
        },
        "welcome": {
          "short": "Välkommen",
          "title": "Välkommen",
          "description": "Börja med grunderna och ha den avancerade konfigurationen ett klick bort.",
          "helper": "Använd den här guiden för den första konfigurationen. Öppna de fullständiga flikarna när du behöver detaljerad justering."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Tvång",
          "description": "Granska nöd-PIN-koder, tyst tvång, panikbeteende och aviseringsmål.",
          "helper": "SOS / Tvång är valfritt, men nödbeteendet bör vara genomtänkt innan någon förlitar sig på det."
        },
        "mobile": {
          "short": "Telefoner",
          "title": "RUBISE-appen / mobiltelefoner",
          "description": "Registrera Companion-telefoner så att de blir aviseringsmål och senare kan låsa upp säkra telefonåtgärder.",
          "helper": "Telefoner registreras under Enheter → Aviseringsenheter. Det här steget konfigurerar inte molnbaserad App Check."
        },
        "devices": {
          "short": "Enheter",
          "title": "Enheter och kameror",
          "description": "Använd navet Enheter för telefoner, kameror, larmåtgärder, händelsekällor och livscykelverktyg.",
          "helper": "Kameror som registreras här skapar hanterade kamerasensorer som du senare tilldelar i Sensorer eller Zoner."
        },
        "sensors_guide": {
          "short": "Sensorkarta",
          "title": "Hur sensorer kommer in i RUBISE",
          "description": "Sensorer finns på fliken Sensorer. RF Bridge, MQTT-hanteraren, ESPHome-hanteraren och Kameror matar var och en det registret på olika sätt.",
          "helper": "Det här steget förklarar kartan. Det parar inte ihop maskinvara och redigerar inga sensorposter."
        }
      },
      "actions": {
        "openUsers": "Öppna Användare",
        "openZones": "Öppna Zoner",
        "openSensors": "Öppna Sensorer",
        "openRfBridge": "Öppna RF Bridge",
        "openModes": "Öppna Lägen",
        "openNotifications": "Öppna Aviseringar",
        "sendTestNotification": "Skicka testavisering",
        "openRecipes": "Öppna Recept",
        "openAlarmCard": "Öppna larmkort",
        "openHistory": "Öppna Historik",
        "openOverview": "Öppna Översikt",
        "openDevices": "Öppna Enheter",
        "saveUser": "Spara användare",
        "updateUser": "Uppdatera användare",
        "saveZone": "Spara zon",
        "saveMode": "Spara läge",
        "saveNotifyTarget": "Spara mål",
        "saveNotificationGroup": "Spara grupp",
        "saveHistoryCard": "Spara historik- och kortinställningar",
        "openSos": "Öppna SOS / Tvång",
        "saveSos": "Spara grunderna för SOS / Tvång",
        "openTab": "Öppna flik",
        "markReviewed": "Markera som granskad",
        "openMqttManager": "Öppna MQTT-hanteraren",
        "openEsphomeManager": "Öppna ESPHome-hanteraren",
        "openMobileDevices": "Öppna Enheter (telefoner)",
        "openCameras": "Öppna Kameror",
        "openAlarmActions": "Öppna Larmåtgärder"
      },
      "fields": {
        "testTarget": "Testa mål",
        "severity": "Testa allvarlighetsgrad",
        "userToEdit": "Användare att redigera",
        "createNewUser": "Skapa ny användare",
        "userName": "Användarnamn",
        "role": "Roll",
        "userEnabled": "Användaren aktiverad",
        "pin": "PIN",
        "confirmPin": "Bekräfta PIN",
        "adminPin": "Administratörs-PIN",
        "zoneToEdit": "Zon att redigera",
        "createNewZone": "Skapa ny zon",
        "zoneName": "Zonnamn",
        "zoneSensors": "Sensorer i den här zonen",
        "sensorToEdit": "Sensor att redigera",
        "createNewSensor": "Skapa ny sensor",
        "sensorSource": "Sensorkälla",
        "sensorId": "Sensor-ID",
        "sensorIdHelper": "Använd ett stabilt ID med gemener, till exempel entry_door.",
        "sensorName": "Sensornamn",
        "sensorType": "Sensortyp",
        "zone": "Zon",
        "noZone": "Ingen zon ännu",
        "recommendedHaSensor": "Rekommenderad Home Assistant-sensor",
        "chooseHaSensor": "Välj Home Assistant-sensor",
        "entityId": "Entitets-ID",
        "mqttTopic": "MQTT-ämne",
        "mqttTopicHelper": "Använd ämnet per sensor som publicerar den här sensorns tillstånd.",
        "sensorEnabled": "Sensorn aktiverad",
        "armMode": "Larmläge",
        "modeLabel": "Lägesetikett",
        "triggerType": "Utlösningstyp",
        "exitDelay": "Utgångsfördröjning",
        "entryDelay": "Ingångsfördröjning",
        "modeEnabled": "Läget aktiverat",
        "activeZones": "Aktiva zoner",
        "notificationsEnabled": "Aviseringar aktiverade",
        "notifyService": "Notify-tjänst",
        "notifyServiceHelper": "Exempel: notify.mobile_app_pixel_9",
        "notifyName": "Målnamn",
        "notificationLanguage": "Aviseringsspråk",
        "targetEnabled": "Målet aktiverat",
        "groupName": "Gruppnamn",
        "actionType": "Åtgärdstyp",
        "actionName": "Åtgärdsmålets namn",
        "actionEntityId": "Åtgärdens entitets-ID",
        "eventType": "Händelsetyp",
        "eventDataJson": "Händelsedata JSON",
        "actionTarget": "Åtgärdsmål",
        "testAction": "Testa åtgärd",
        "historyPanel": "Aktivera Historikpanelen",
        "cardResourceUrl": "Resurs-URL för smart larmkort",
        "sosEnabled": "Aktivera SOS / Tvång",
        "defaultDuressBehavior": "Standardbeteende för Tvång",
        "defaultSosBehavior": "Standardbeteende för SOS"
      },
      "empty": {
        "noNotificationTargets": "Inga aktiverade aviseringsmål",
        "noneYet": "Inga ännu",
        "noSensors": "Inga hanterade sensorer ännu",
        "noZones": "Inga vanliga zoner ännu",
        "noActionTargets": "Inga åtgärdsmål ännu"
      },
      "errors": {
        "loadFailed": "Det gick inte att läsa in status för guidad konfiguration.",
        "saveFailed": "Det gick inte att spara förloppet för guidad konfiguration.",
        "testFailed": "Det gick inte att skicka konfigurationstestet.",
        "nameRequired": "Namn krävs.",
        "pinRequired": "PIN krävs.",
        "pinMismatch": "PIN-värdena stämmer inte överens.",
        "adminPinRequired": "Administratörs-PIN krävs.",
        "userRequired": "Välj först en användare.",
        "zoneNameRequired": "Zonnamn krävs.",
        "sensorIdRequired": "Sensor-ID krävs.",
        "sensorIdFormat": "Sensor-ID kan använda bokstäver, siffror, understreck och bindestreck.",
        "sensorNameRequired": "Sensornamn krävs.",
        "entityRequired": "Entitets-ID krävs.",
        "topicRequired": "MQTT-ämne krävs.",
        "notifyServiceRequired": "Notify-tjänst krävs.",
        "groupNameRequired": "Gruppnamn krävs.",
        "eventTypeRequired": "Händelsetyp krävs.",
        "jsonRequired": "Händelsedata måste vara giltig JSON. Använd {} om inga data behövs.",
        "actionTargetRequired": "Välj först ett åtgärdsmål."
      },
      "metrics": {
        "users": "Användare",
        "admins": "Administratörer",
        "admin_credentials": "Administratörsbehörigheter",
        "normal_zones": "Vanliga zoner",
        "managed": "Hanterade",
        "enabled": "Aktiverade",
        "assigned_enabled": "Tilldelade aktiverade",
        "unassigned_enabled": "Otilldelade aktiverade",
        "rf_bridge_paired": "RF ihopparade",
        "armed_home_sensors": "Sensorer för Larma hemma",
        "armed_away_sensors": "Sensorer för Larma borta",
        "notifications_enabled": "Aviseringar aktiverade",
        "enabled_devices": "Aktiverade enheter",
        "groups": "Grupper",
        "unavailable": "Otillgänglig",
        "ok": "Resultat",
        "target_type": "Måltyp",
        "target_id": "Mål",
        "sent_devices": "Skickade enheter",
        "tested_at": "Testad",
        "alarm_reactions": "Larmreaktioner",
        "action_targets": "Åtgärdsmål",
        "last_test": "Senaste test",
        "history_enabled": "Historik aktiverad",
        "smart_card_ready": "Smart kort redo",
        "skipped": "Överhoppad",
        "execution": "Körning",
        "message": "Meddelande",
        "enabled_modes": "Aktiverade lägen",
        "armed_home_zones": "Zoner för Larma hemma",
        "armed_away_zones": "Zoner för Larma borta",
        "sos_enabled": "SOS aktiverat",
        "duress_pin_enabled": "Tvångs-PIN",
        "sos_pin_enabled": "SOS-PIN",
        "companion_devices": "Companion-telefoner",
        "pending_registrations": "Väntande registreringar",
        "active_registrations": "Aktiva registreringar",
        "managed_cameras": "Hanterade kameror",
        "cameras": "Kameror",
        "devices_reviewed": "Granskade enheter",
        "enabled_managed": "Aktiverade sensorer"
      },
      "readiness": {
        "ready": "Aktuell konfiguration klarar den här kontrollen.",
        "warning": "Det här området är användbart, men bör granskas eller testas.",
        "missing": "Det här obligatoriska området behöver fortfarande konfigureras innan du förlitar dig på larmet.",
        "optional": "Det här steget är valfritt för konfigurationer med bara aviseringar eller manuell konfiguration.",
        "skipped": "Du valde att hoppa över det här steget för tillfället."
      },
      "saved": "Sparat. Guidad konfiguration uppdaterade beredskapskontrollerna.",
      "welcome": {
        "title": "Konfigurera RUBISE Home Alarm utan att lämna guiden",
        "description": "Den här assistenten skapar de nödvändiga användarna, zonerna, lägena, aviseringsmålen, vägen för telefoner med RUBISE-appen, granskningen av SOS / Tvång, historikinställningarna, vägledningen för Enheter/kameror och en sensororientering som resten av panelen använder.",
        "principle": "Guiden skriver till samma konfiguration som de vanliga flikarna. Den lagrar bara konfigurationsförloppet separat."
      },
      "lists": {
        "users": "Användare",
        "zones": "Zoner",
        "sensors": "Sensorer",
        "notificationTargets": "Aviseringsmål",
        "actionTargets": "Åtgärdsmål",
        "credentials": "Metadata för ihopkoppling av behörigheter",
        "companionTargets": "Companion-mål för RUBISE-appen",
        "cameras": "Hanterade kameror"
      },
      "direct": {
        "users": {
          "title": "Skapa eller redigera en användare",
          "enabledHelp": "Inaktiverade användare förblir sparade men kan inte styra larmet.",
          "adminPinHelp": "Krävs när befintliga skyddade inställningar kräver administratörsbekräftelse.",
          "firstAdminHelp": "Ingen RUBISE-administratör finns ännu, så du kan skapa den första administratören utan en befintlig administratörs-PIN. Administratörsprofiler kan ändra alla inställningar och öppna konfigurationen från appen. Tilldela en Användarprofil för vardagligt bruk."
        },
        "zones": {
          "title": "Skapa eller redigera en vanlig larmzon",
          "templates": {
            "entrance": "Entré",
            "garage": "Garage",
            "interior": "Inomhus",
            "outdoor": "Utomhus",
            "perimeter": "Omkrets"
          }
        },
        "sensors": {
          "title": "Skapa eller redigera en hanterad sensor",
          "enabledHelp": "Inaktiverade sensorer förblir sparade men deltar inte i larmlägen.",
          "rfHelp": "RF-ihopparning hanteras på fliken RF Bridge så att ihopparningsdetaljer inte går förlorade under granskningen."
        },
        "modes": {
          "title": "Konfigurera ett vanligt larmläge",
          "enabledHelp": "Inaktiverade lägen förblir sparade men är inte tillgängliga som vanliga påslagsåtgärder.",
          "advancedTitle": "Lägestäckning",
          "advancedHelp": "Välj vilka zoner det här läget skyddar. Ingångs- och utgångsfördröjningar anges i sekunder."
        },
        "notifications": {
          "explanation": "Skapa ett aktiverat aviseringsmål eller en aktiverad grupp så att larmhändelser kan nå människor.",
          "enabledHelp": "Om aviseringar stängs av förblir mål sparade men den normala leveransen upphör.",
          "targetTitle": "Lägg till en notify-tjänst eller ett generiskt mål",
          "targetEnabledHelp": "Inaktiverade mål förblir sparade men används inte för leverans.",
          "groupTitle": "Lägg till en aviseringsgrupp",
          "groupsExisting": "Befintliga grupper visas i Aviseringar > Grupper.",
          "groupsEmpty": "Inga aviseringsgrupper har konfigurerats ännu."
        },
        "actions": {
          "title": "Lägg till ett säkert åtgärdsmål",
          "entityHelp": "Använd en styrbar Home Assistant-entitet som light.hall, switch.siren, scene.night eller script.alert."
        },
        "history": {
          "explanation": "Aktivera Historik och se till att resursen för det smarta larmkortet är tillgänglig för kontrollpaneler.",
          "historyHelp": "Historiken lagrar den detaljerade händelseloggen som används för granskning och felsökning.",
          "cardHelp": "Använd URL:en till den installerade resursen för det smarta larmkortet om du inte hostar kortet någon annanstans."
        },
        "mobile": {
          "explanation": "RUBISE-appen registreras under Enheter → Aviseringsenheter. När telefonen är kopplad blir den ett aviseringsmål och kan senare låsa upp säkra telefonåtgärder efter konfigurationens beredskapskontroller.",
          "statusTitle": "Status för telefonregistrering",
          "empty": "Inga aviseringsmål för Companion i RUBISE-appen är kopplade ännu.",
          "pendingHelp": "{{count}} väntande registreringar väntar på administratörskonfiguration i Enheter.",
          "pendingHelp_one": "{{count}} väntande registrering väntar på administratörskonfiguration i Enheter.",
          "helper": "Tillåt registrering av personlig telefon för användaren vid behov och slutför sedan den väntande registreringen i Enheter → Aviseringsenheter."
        },
        "devices": {
          "explanation": "Enheter är navet för telefoner, kameror, larmåtgärder, händelsekällor och livscykelverktyg. Tung registrering sker kvar på den fliken.",
          "hubTitle": "Navet Enheter",
          "hubBody": "Använd Aviseringsenheter för telefoner med RUBISE-appen, Kameror för detekteringskällor, Larmåtgärder för sirener/lampor/skript och Händelsekällor för egen inkommande trafik.",
          "camerasTitle": "Kameror",
          "camerasBody": "Registrera Home Assistant- eller ONVIF-kameror, aktivera detekteringskanaler (till exempel Person) och tilldela sedan de resulterande kamerasensorerna i Sensorer eller Zoner.",
          "camerasEmpty": "Inga hanterade kameror ännu."
        },
        "sensorsGuide": {
          "title": "Lägg till dina sensorer",
          "description": "Larmet reagerar bara på sensorer du lägger till. Välj var dina kommer ifrån.",
          "pathsTitle": "Var sensorer kommer från",
          "assignReminder": "När sensorerna finns, tilldela dem till zoner och bekräfta att Larma hemma / Larma borta täcker de zonerna.",
          "paths": {
            "sensors": {
              "title": "Fliken Sensorer",
              "body": "Lägg till binära sensorer från Home Assistant och andra entiteter, granska ohanterade kandidater och redigera detaljer för hanterade sensorer."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "Para ihop RF-sensorer här. Ihopparade enheter visas som hanterade RF-sensorer på fliken Sensorer."
            },
            "mqtt_manager": {
              "title": "MQTT-hanterare",
              "body": "Aktivera MQTT-kopplingar och upptäckt. Kopplade ämnen blir hanterade MQTT-sensorer."
            },
            "esphome_manager": {
              "title": "ESPHome-hanterare",
              "body": "Bygg och hantera knappsatser, paneler och behörighetsläsare. Den här vägen gäller mer maskinvara/styrning än dörr-/fönstersensorer."
            },
            "cameras": {
              "title": "Enheter → Kameror",
              "body": "Kameradetekteringskanaler skapar hanterade kamerasensorer som kan utlösa larm eller avisering när de tilldelas."
            }
          }
        }
      },
      "sensorSources": {
        "custom": "Manuell/egen sensor",
        "mqtt": "MQTT-tillståndsämne",
        "ha_entity": "Binär sensor i Home Assistant"
      },
      "actionTypes": {
        "light": "Lampa",
        "switch": "Brytare",
        "siren": "Siren",
        "scene": "Scen",
        "script": "Skript",
        "helper": "Hjälpare",
        "custom_event": "Egen händelse"
      },
      "testActions": {
        "turnOn": "Slå på",
        "turnOff": "Slå av",
        "toggle": "Växla"
      },
      "sos": {
        "explanation": "SOS / Tvång hanterar signaler endast för nödsituationer. Tvång är för hemliga situationer med påtvingad avlarmning; SOS är för uttryckliga panik- eller hjälp-nu-flöden.",
        "enabledHelp": "Låter nöd-PIN-koder, konfigurerade källor, kortgester och maskinvarupaneler skapa SOS- / Tvångsincidenter.",
        "duressPinHelp": "Standard-PIN för Tvång: {{pin}}. Använd när någon tvingar dig att larma av; betrodda kontakter kan aviseras tyst.",
        "sosPinHelp": "Standard-PIN för SOS: {{pin}}. Använd för uttrycklig nödaktivering, högljudd panik, loggning av enbart incident eller utlösning av larmet beroende på beteende.",
        "defaultPinWarning": "Standard-PIN-koder för nödsituationer är lätta att gissa. Ändra båda PIN-koderna innan du förlitar dig på läget SOS / Tvång, eller tillåt uttryckligen standardvärden för testning.",
        "adminPinHelp": "Krävs eftersom inställningarna för SOS / Tvång är säkerhetskänsliga.",
        "behaviorGuide": "Beteendeguide",
        "targetsConfigured": "SOS / Tvång har {{groups}} aviseringsgrupper och {{devices}} direkta enheter valda.",
        "inheritsNotificationTargets": "Inga dedikerade mål för SOS / Tvång är valda ännu. Det kan fortfarande använda befintliga leveransinställningar för aviseringar; {{count}} aktiverade aviseringsmål är tillgängliga.",
        "inheritsNotificationTargets_one": "Inga dedikerade mål för SOS / Tvång är valda ännu. Det kan fortfarande använda befintliga leveransinställningar för aviseringar; {{count}} aktiverat aviseringsmål är tillgängligt.",
        "noNotificationTargets": "Inga aktiverade aviseringsmål har konfigurerats ännu. Lägg till ett aviseringsmål innan du förlitar dig på aviseringar från SOS / Tvång."
      },
      "review": {
        "coreTitle": "Sammanfattning av grundkonfigurationen",
        "optionalTitle": "Valfria avancerade områden",
        "optionalDescription": "De här flikarna är användbara men krävs inte för att slutföra den första konfigurationen. Öppna dem när din konfiguration behöver djupare justering.",
        "tabGuideTitle": "Vad varje flik gör",
        "tabGuideDescription": "Använd den här snabbkartan när du behöver veta var en inställning hör hemma.",
        "status": {
          "configured": "Konfigurerad",
          "reviewed": "Granskad",
          "notReviewed": "Inte granskad",
          "available": "Tillgänglig",
          "disabled": "Inaktiverad"
        },
        "optionalDetails": {
          "configured": "Konfiguration finns i det här området.",
          "notConfigured": "Ingen konfiguration hittades ännu; granska bara om du behöver den här funktionen.",
          "available": "Tillgänglig för senare konfiguration.",
          "disabled": "Funktionen är inaktiverad eller otillgänglig."
        },
        "tabs": {
          "overview": {
            "title": "Översikt",
            "description": "Hälsopanel, beredskapssammanfattning, punkter som kräver uppmärksamhet, senaste aktivitet och genvägar."
          },
          "users": {
            "title": "Användare",
            "description": "Personer, administratörs-PIN-koder, behörigheter, PIN-spärr och kontoåtkomst."
          },
          "modes": {
            "title": "Lägen",
            "description": "Larma hemma, Larma borta, Natt, Semester, fördröjningar och zondeltagande."
          },
          "zones": {
            "title": "Zoner",
            "description": "Namngivna larmområden som entré, omkrets, inomhus, garage eller utomhus."
          },
          "sensors": {
            "title": "Sensorer",
            "description": "Register över hanterade larmsensorer. HA-entiteter kan läggas till här; RF, MQTT, ESPHome och Kameror matar var och en den här listan."
          },
          "sensor_alerts": {
            "title": "Sensoraviseringar",
            "description": "Regler med enbart avisering som aviserar utan att ändra huvudlarmets tillstånd."
          },
          "sos": {
            "title": "SOS / Tvång",
            "description": "Tyst tvång, panikbeteende, nöd-PIN-koder, källor, incidenter och tester."
          },
          "notifications": {
            "title": "Aviseringar",
            "description": "Aviseringsenheter, grupper, regler, eskalering, påminnelser och meddelandemallar."
          },
          "recipes": {
            "title": "Recept",
            "description": "Larmreaktioner, schemalagda åtgärder, semesterscheman och genvägar till larmschemaläggaren."
          },
          "devices": {
            "title": "Enheter",
            "description": "Aviseringsenheter (telefoner med RUBISE-appen), Kameror, Larmsensorer, Larmåtgärder, Händelsekällor och livscykelverktyg."
          },
          "mqtt_manager": {
            "title": "MQTT-hanterare",
            "description": "Valfri MQTT-publicering, kommandon, upptäckt och MQTT-drivna sensorer."
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "Integrerad RF-ihopparning, sensorigenkänning, granskningsköer, diagnostik samt import/export."
          },
          "esphome_manager": {
            "title": "ESPHome-hanterare",
            "description": "Genererade ESPHome-larmpaneler, knappsatsavsikter, paneler och enhetsstatus."
          },
          "alarm_card": {
            "title": "Larmkort",
            "description": "Konfiguration av smart larmkort, resurser, kontrollpanelsbeteende och visuella kortalternativ."
          },
          "system": {
            "title": "System",
            "description": "Global konfiguration, säkerhetskopiering/återställning, granskningslogg, guidad konfiguration och underhållsverktyg."
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "Aktiverat",
        "disabled": "Inaktiverat",
        "passwordSet": "Administratörs-PIN eller konfigurationslösenord",
        "adminPinOnly": "Endast administratörs-PIN"
      },
      "dialog": {
        "title": "Auktorisera konfigurationsändring",
        "description": "Konfigurationslås är aktiverat. Ange en administratörs-PIN eller lösenordet för Konfigurationslås för att tillämpa den här enskilda ändringen.",
        "placeholder": "Administratörs-PIN eller lösenord för Konfigurationslås",
        "authorize": "Auktorisera ändring",
        "invalidSecret": "Den administratörs-PIN eller det lösenord för Konfigurationslås godkändes inte.",
        "lockedOut": "Konfigurationsändringar är låsta i {{seconds}} sekunder efter misslyckade försök."
      },
      "system": {
        "title": "Konfigurationslås",
        "heading": "Kräv auktorisering för varje konfigurationsändring",
        "description": "När detta är aktiverat förblir panelen synlig, men varje sparande, borttagning, ihopparningsgodkännande, import, återställning eller konfigurationsändring kräver en administratörs-PIN eller lösenord för Konfigurationslås. Detta låser inte upp en session.",
        "passwordStatus": "Auktoriseringsmetod",
        "lastAuthorized": "Senast auktoriserad ändring",
        "lockoutUntil": "Konfigurationsändringar är låsta till {{time}} efter misslyckade auktoriseringsförsök.",
        "noAuthorizer": "Skapa en aktiverad administratörs-PIN eller ange ett lösenord för Konfigurationslås innan du aktiverar.",
        "enable": "Aktivera Konfigurationslås",
        "disable": "Inaktivera Konfigurationslås",
        "setPassword": "Ange konfigurationslösenord",
        "changePassword": "Ändra konfigurationslösenord",
        "adminPin": "Administratörs-PIN",
        "password": "Konfigurationslösenord",
        "confirmPassword": "Bekräfta lösenord",
        "editor": {
          "enable": "Ange en administratörs-PIN. Du kan också ange ett lösenord för Konfigurationslås för framtida ändringar.",
          "disable": "Ange en administratörs-PIN för att inaktivera Konfigurationslås. Det valfria konfigurationslösenordet ensamt kan inte inaktivera det.",
          "change_password": "Ange en administratörs-PIN och ange sedan ett nytt lösenord för Konfigurationslås. Lämna lösenordet tomt för att använda endast administratörs-PIN."
        },
        "errors": {
          "adminPinRequired": "Ange en administratörs-PIN.",
          "passwordMismatch": "Lösenordsbekräftelsen stämmer inte överens."
        }
      },
      "lockNow": "Lås nu",
      "applyMine": "Tillämpa min",
      "useCurrent": "Använd aktuell",
      "editHistory": "Senaste ändringar",
      "editingUntil": "Redigering upplåst till {{time}}",
      "runtimeDegraded": "Sparat; tillämpningen i körning misslyckades.",
      "auditPending": "Ändringen är genomförd; aktivitetsregistreringen väntar på återställning. Upprepa inte åtgärden.",
      "setupCodeUnavailable": "Återställningen är redan genomförd. Dess konfigurationskod kan inte visas igen; starta en ny återställning vid behov.",
      "saving": "Sparar..."
    },
    "backup": {
      "title": "Säkerhetskopiering / återställning",
      "heading": "Assistent för säkerhetskopiering / återställning",
      "description": "Exportera en säker RUBISE Home Alarm-säkerhetskopia, validera en importerad säkerhetskopia, jämför den med det här systemet och återställ valda avsnitt med avsikt.",
      "safety": {
        "title": "Säkerhet",
        "summary": "Hemligheter undantas som standard. Återställning kräver auktorisering via Konfigurationslås när Konfigurationslås är aktiverat.",
        "blocked": "Blockerad: {{blockers}}.",
        "ready": "Redo: larm- och säkerhetsflöden är lediga."
      },
      "actions": {
        "createBackup": "Skapa säkerhetskopia",
        "importBackup": "Importera / jämför säkerhetskopia",
        "download": "Ladda ned säkerhetskopia",
        "validate": "Validera säkerhetskopia",
        "compare": "Jämför med aktuell konfiguration",
        "previewRestore": "Förhandsgranska återställning",
        "applyRestore": "Tillämpa återställning"
      },
      "export": {
        "scope": "Omfattning av säkerhetskopia",
        "customSectionsHelp": "Välj exakt vilka konfigurationsavsnitt som ska ingå.",
        "name": "Namn på säkerhetskopia",
        "note": "Valfri anteckning",
        "namePlaceholder": "Före större konfigurationsändring",
        "notePlaceholder": "Beskriv varför säkerhetskopian skapades"
      },
      "exportScope": {
        "full": "Fullständig säkerhetskopia",
        "core": "Grundläggande larmkonfiguration",
        "rfBridge": "Endast RF Bridge",
        "notifications": "Aviseringar",
        "recipes": "Recept",
        "sosDuress": "SOS / Tvång",
        "esphomeManager": "ESPHome-hanterare",
        "mqtt": "MQTT",
        "ui": "Panel- och kortgränssnitt",
        "custom": "Egna avsnitt",
        "auditLog": "Granskningslogg för konfiguration"
      },
      "exportScopeDescriptions": {
        "full": "Inkluderar alla konfigurationsavsnitt som stöds, med känsliga hemligheter borttagna.",
        "core": "Användare, metadata för ihopkoppling av behörigheter, zoner, lägen och hanterade sensorer.",
        "rfBridge": "Ihopparade RF-sensorer, ihopparningsmetadata och RF Bridge-inställningar.",
        "notifications": "Aviseringsenheter, grupper, regler, Sensoraviseringar och meddelandemallar.",
        "recipes": "Larmreaktioner, scheman, åtgärdsmål och smarta påslagsutlösare.",
        "sosDuress": "SOS- / Tvångsinställningar och källor.",
        "esphomeManager": "Konfiguration av ESPHome-hanteraren och byggaren.",
        "mqtt": "MQTT-brygga utan hemligheter.",
        "ui": "Larmkort, historikpanel, språk, klocka och kompatibilitetsinställningar för gränssnittet.",
        "custom": "Endast de avsnitt som väljs nedan.",
        "auditLog": "Arkiverade poster i konfigurationens granskningslogg. Detta ingår inte i vanliga säkerhetskopior om det inte väljs."
      },
      "sections": {
        "users": "Användare",
        "zones": "Zoner",
        "modes": "Lägen",
        "sensors": "Sensorer",
        "sensorAlerts": "Sensoraviseringar",
        "notifications": "Aviseringar",
        "notificationTemplates": "Aviseringsmallar",
        "recipes": "Recept",
        "smartArmTriggers": "Smarta påslagsutlösare",
        "sosDuress": "SOS / Tvång",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome-hanterare",
        "mqtt": "MQTT",
        "alarmCard": "Larmkort",
        "history": "Historik",
        "system": "System",
        "auditLog": "Granskningslogg för konfiguration",
        "deviceCapabilities": "Enhetsfunktioner",
        "mobileApp": "Metadata för mobilappen (ny registrering krävs)",
        "credentials": "Metadata för ihopkoppling av behörigheter",
        "guidedTest": "Kör guidat larmtest",
        "escalation": "Eskalering",
        "resourceLifecycle": "Resursens livscykel (borttagna och återställda objekt)"
      },
      "options": {
        "includeHistory": "Inkludera aktivitets-/historikposter",
        "includeSosIncidents": "Inkludera gränssnittsposter för SOS-incidenter",
        "includeRfEvidence": "Inkludera RF Bridge-underlag och ihopparningsgranskningar",
        "includeHashedCredentials": "Inkludera säkra hashade PIN-behörigheter för användare",
        "hashedCredentialsWarning": "Inkludera hashade användar-PIN endast när du flyttar mellan system du litar på. Vanliga PIN-koder, lösenord för Konfigurationslås, token och råa behörigheter exporteras aldrig.",
        "secretSafety": "Portabla säkerhetskopior undantar PIN-hashar, hemligheter för Konfigurationslås, behörighetshashar, token, körningstillstånd, incidenter och platsdata. Behörighetsmetadata återställs inaktiverad och måste kopplas ihop igen.",
        "includeAuditLog": "Inkludera granskningslogg för konfiguration",
        "includeRfDetail": "Lägger till sparade ihopparningsgranskningar och RF-skurar.",
        "includeAuditDetail": "Lägger till det maskerade granskningsavsnittet för administratörskonfiguration.",
        "includeSosDetail": "Lägger till sparade incidentposter efter portabel hemlighetsfiltrering.",
        "includeHistoryDetail": "Lägger till sparad aktivitet, larmincidenter, aviseringsleverans och koordinatfri avresahistorik."
      },
      "import": {
        "file": "Portabel säkerhetskopieringsfil",
        "fileHelp": "Välj ett RUBISE .rubisebackup-arkiv. Dess manifest, avsnitt, kontrollsummor och säkerhetsgränser valideras före jämförelsen.",
        "pasteJson": "Klistra in säkerhetskopians JSON",
        "placeholder": "Klistra in säkerhetskopians JSON här..."
      },
      "summary": {
        "valid": "Säkerhetskopieringsarkivet är giltigt",
        "invalid": "Säkerhetskopieringsarkivet kräver åtgärd",
        "created": "Skapad: {{time}}",
        "warnings": "Varningar",
        "errors": "Fel",
        "counts": {
          "users": "Användare",
          "zones": "Zoner",
          "managedSensors": "Hanterade sensorer",
          "rfBridgeSensors": "RF Bridge-sensorer",
          "notificationDevices": "Aviseringsenheter",
          "notificationRules": "Aviseringsregler",
          "notificationTemplates": "Aviseringsmallar",
          "recipes": "Recept",
          "sosSources": "SOS-källor",
          "esphomeDevices": "ESPHome-enheter",
          "auditEntries": "Granskningsposter",
          "registeredActionTargets": "Registrerade åtgärdsmål"
        }
      },
      "compare": {
        "ready": "Återställningsförhandsvisningen är klar",
        "blocked": "Återställningsförhandsvisningen hittade blockerande konflikter",
        "description": "Granska ändrade avsnitt innan du tillämpar en återställning.",
        "diff": "{{added}} tillagda · {{changed}} ändrade · {{removed}} borttagna",
        "status": {
          "missing": "Saknas",
          "unchanged": "Oförändrad",
          "changed": "Ändrad",
          "added": "Tillagd"
        },
        "revisionBound": "Den här återställningsplanen är bunden till den aktuella konfigurationen och går ut efter 15 minuter."
      },
      "restore": {
        "title": "Återställ säkerhetskopia",
        "description": "Välj avsnitt, förhandsgranska ändringar och skriv RESTORE innan du tillämpar. Återställningen uppdaterar konfigurationen först efter den här uttryckliga bekräftelsen.",
        "sectionsHelp": "Välj avsnitten som ska återställas. Lämna riskfyllda avsnitt omarkerade om du bara behöver en del av säkerhetskopian.",
        "confirmationRequired": "Skriv RESTORE innan du tillämpar den här säkerhetskopian.",
        "mode": {
          "label": "Återställningsläge",
          "selective": "Selektiv ersättning",
          "mergeSafe": "Säker sammanslagning",
          "fullReplace": "Full ersättning"
        },
        "modeDescriptions": {
          "selective": "Ersätt bara de valda avsnitten från säkerhetskopian.",
          "mergeSafe": "Lägg till saknade kompatibla objekt och blockera kända konflikter.",
          "fullReplace": "Ersätt de valda avsnitten exakt som de är lagrade i säkerhetskopian."
        },
        "confirm": {
          "label": "Bekräftelse",
          "placeholder": "Skriv RESTORE",
          "description": "Detta förhindrar oavsiktliga återställningar. Aktivt larmbeteende ändras inte direkt av säkerhetskopieringsassistenten."
        }
      },
      "results": {
        "exportReady": "Nedladdningen av säkerhetskopian är klar.",
        "fileLoaded": "{{name}} lästes in.",
        "restoreComplete": "Återställningen slutfördes för {{count}} avsnitt.",
        "restoreComplete_one": "Återställningen slutfördes för {{count}} avsnitt.",
        "restoreCleanupWarning": "Återställningen slutfördes. Visst uppföljande lagringsarbete kräver åtgärd."
      },
      "errors": {
        "requestFailed": "Begäran om säkerhetskopia misslyckades.",
        "exportMissingBackup": "Exportsvaret innehöll ingen säkerhetskopia.",
        "fileReadFailed": "Det gick inte att läsa den valda säkerhetskopieringsfilen.",
        "backupJsonRequired": "Välj eller klistra in en JSON-fil för säkerhetskopian.",
        "invalidJson": "Säkerhetskopians JSON är ogiltig.",
        "noRestoreSections": "Välj minst ett avsnitt att återställa.",
        "archiveRequired": "Välj först en .rubisebackup-fil.",
        "archiveTooLarge": "Den valda säkerhetskopian överskrider gränsen på 10 MB.",
        "previewRequired": "Förhandsgranska återställningen igen innan du tillämpar den."
      },
      "recovery": {
        "create": "Skapa lokal ögonblicksbild",
        "title": "Lokala återställningsögonblicksbilder",
        "restore": "Återställ vald ögonblicksbild",
        "created": "Den lokala återställningsögonblicksbilden skapades.",
        "restored": "Den lokala återställningsögonblicksbilden återställdes.",
        "empty": "Inga lokala återställningsögonblicksbilder är tillgängliga.",
        "createConfirmation": "Skriv CREATE för att skapa en lokal återställningsögonblicksbild.",
        "restoreConfirmation": "Välj en ögonblicksbild och skriv RESTORE för att återställa den.",
        "confirmation": "Skriv CREATE för en ny ögonblicksbild, eller RESTORE för den valda ögonblicksbilden",
        "description": "Privata, exakta ögonblicksbilder för samma installation. De lämnar aldrig Home Assistant och går inte att ladda ned."
      }
    },
    "auditLog": {
      "title": "Granskningslogg för konfiguration",
      "heading": "Spåra konfigurationsändringar",
      "description": "Granska vem som ändrade RUBISE Home Alarm-inställningar, när det hände och vilka fält som ändrades. Hemligheter maskeras alltid.",
      "open": "Öppna granskningsloggen",
      "close": "Stäng granskningsloggen",
      "empty": "Inga poster i konfigurationens granskningslogg matchar de aktuella filtren.",
      "loaded": "{{count}} granskningsposter lästes in.",
      "loaded_one": "{{count}} granskningspost lästes in.",
      "exported": "Exporten av granskningsloggen är klar.",
      "confirmPurge": "Rensa granskningsposter som är äldre än den valda lagringsperioden? Den här åtgärden skapar en ny granskningspost.",
      "purged": "{{count}} granskningsposter rensades.",
      "purged_one": "{{count}} granskningspost rensades.",
      "filters": {
        "category": "Kategori",
        "actor": "Aktör",
        "dateRange": "Datumintervall",
        "search": "Sök"
      },
      "actions": {
        "refresh": "Uppdatera",
        "export": "Exportera",
        "exportJson": "Exportera JSON",
        "exportCsv": "Exportera CSV",
        "purge": "Rensa gamla poster",
        "viewDetails": "Visa detaljer",
        "hideDetails": "Dölj detaljer"
      },
      "settings": {
        "title": "Granskningsinställningar",
        "enabled": "Granskningsloggen aktiverad",
        "retentionDays": "Lagringsperiod",
        "maxEntries": "Max antal poster",
        "saved": "Granskningsinställningarna sparades."
      },
      "retention": {
        "days": "{{days}} dagar",
        "forever": "För alltid"
      },
      "categories": {
        "users": "Användare",
        "modes": "Lägen",
        "zones": "Zoner",
        "sensors": "Sensorer",
        "sensorAlerts": "Sensoraviseringar",
        "notifications": "Aviseringar",
        "notificationTemplates": "Aviseringsmallar",
        "recipes": "Recept",
        "smartArmTriggers": "Smarta påslagsutlösare",
        "sosDuress": "SOS / Tvång",
        "rfBridge": "RF Bridge",
        "esphome": "ESPHome-hanterare",
        "mqtt": "MQTT",
        "alarmCard": "Larmkort",
        "system": "System",
        "configLock": "Konfigurationslås",
        "backupRestore": "Säkerhetskopiering / återställning",
        "guidedSetup": "Guidad konfiguration",
        "history": "Historik",
        "auditLog": "Granskningslogg för konfiguration",
        "deviceCapabilityRegistry": "Enhetsfunktionsregister",
        "guidedTest": "Kör guidat larmtest"
      },
      "actor": {
        "system": "System"
      },
      "details": {
        "action": "Åtgärd",
        "method": "Metod",
        "noFieldChanges": "Inga ändringar på fältnivå registrerades för den här posten."
      },
      "sensitive": {
        "changed": "Ändrad",
        "set": "Angiven",
        "notSet": "Inte angiven"
      },
      "summary": {
        "updated": "Konfigurationen uppdaterad",
        "created": "Konfigurationen skapad",
        "deleted": "Konfigurationen borttagen",
        "enabled": "Konfigurationen aktiverad",
        "disabled": "Konfigurationen inaktiverad",
        "restored": "Konfigurationen återställd",
        "exported": "Konfigurationen exporterad"
      },
      "errors": {
        "loadFailed": "Det gick inte att läsa in granskningsloggen.",
        "exportFailed": "Det gick inte att exportera granskningsloggen.",
        "purgeFailed": "Det gick inte att rensa granskningsloggen.",
        "settingsFailed": "Det gick inte att spara granskningsinställningarna."
      }
    },
    "deviceCapabilities": {
      "title": "Enhetsfunktionsregister",
      "description": "Granska styrbara Home Assistant-entiteter, registrera betrodda åtgärdsmål och testa åtgärder som används av larmrecept.",
      "open": "Öppna registret",
      "refresh": "Uppdatera funktioner",
      "system": {
        "heading": "Granska åtgärdsmål",
        "summary": "{{registered}} registrerade · {{available}} tillgängliga · {{untested}} otestade · {{unavailable}} otillgängliga"
      },
      "summary": {
        "availableEntities": "Tillgängliga entiteter",
        "registeredTargets": "Registrerade mål",
        "untestedTargets": "Otestade mål",
        "unavailableTargets": "Otillgängliga mål"
      },
      "sections": {
        "registered": "Registrerade åtgärdsmål",
        "registeredDescription": "Betrodda mål som RUBISE kan erbjuda i redigerarna för Recept, scheman och larmreaktioner.",
        "available": "Tillgängliga styrbara entiteter",
        "availableDescription": "Home Assistant-entiteter med kända säkra åtgärder. Okända domäner kan fortfarande användas via manuella tjänsteanrop.",
        "manual": "Manuella reserver",
        "manualDescription": "Registrera en Home Assistant-entitet manuellt eller fortsätt använda egna händelser och avancerade tjänsteanrop."
      },
      "filters": {
        "search": "Sök",
        "domain": "Domän",
        "area": "Område",
        "availableOnly": "Endast tillgängliga",
        "registeredOnly": "Endast registrerade"
      },
      "actions": {
        "registerTarget": "Registrera mål",
        "editTarget": "Redigera mål",
        "deleteTarget": "Ta bort mål",
        "test": "Test",
        "refresh": "Uppdatera"
      },
      "fields": {
        "entity": "Entitet",
        "friendlyName": "Visningsnamn",
        "category": "Kategori",
        "preferredAction": "Önskad åtgärd",
        "defaultParameters": "Standardparametrar",
        "notes": "Anteckningar",
        "lastTested": "Senast testad"
      },
      "capabilities": {
        "turnOn": "Slå på",
        "turnOff": "Slå av",
        "toggle": "Växla",
        "activate": "Aktivera",
        "run": "Kör",
        "lock": "Lås",
        "unlock": "Lås upp",
        "openCover": "Öppna",
        "closeCover": "Stäng",
        "stopCover": "Stoppa",
        "press": "Tryck",
        "volumeSet": "Ställ in volym",
        "manualService": "Manuellt tjänsteanrop"
      },
      "capabilityDescriptions": {
        "turn_on": "Slå på entiteten.",
        "turn_off": "Slå av entiteten.",
        "toggle": "Växla entitetens tillstånd.",
        "activate_scene": "Aktivera en scen.",
        "run_script": "Kör ett skript.",
        "lock": "Lås en låsentitet.",
        "unlock": "Lås upp en låsentitet.",
        "open_cover": "Öppna ett skydd.",
        "close_cover": "Stäng ett skydd.",
        "stop_cover": "Stoppa skyddets rörelse.",
        "press_button": "Tryck på en knappentitet.",
        "volume_set": "Ställ in mediaspelarens volym.",
        "manual_service": "Använd ett avancerat Home Assistant-tjänsteanrop."
      },
      "parameters": {
        "brightness": "Ljusstyrka",
        "brightnessPct": "Ljusstyrka",
        "transition": "Övergång",
        "duration": "Varaktighet",
        "tone": "Ton",
        "volume": "Volym"
      },
      "status": {
        "available": "Tillgänglig",
        "unavailable": "Otillgänglig",
        "unknown": "Okänd"
      },
      "warnings": {
        "entityUnavailable": "Entiteten otillgänglig",
        "entityMissing": "Entiteten saknas",
        "unsupportedAction": "Åtgärd som inte stöds",
        "unknownCapability": "Okänd funktion",
        "untestedTarget": "Otestat mål",
        "securitySensitiveAction": "Säkerhetskänslig åtgärd",
        "loudActionRequiresConfirmation": "Högljudd åtgärd",
        "manualServiceUsed": "Manuell tjänst"
      },
      "test": {
        "title": "Testa åtgärdsmål",
        "warningSiren": "Detta kan aktivera en siren eller en högljudd enhet. Fortsätta?",
        "warningUnlock": "Upplåsning är säkerhetskänslig och rekommenderas inte för larmautomationer.",
        "confirmRisky": "Den här åtgärden kan vara högljudd eller säkerhetskänslig. Fortsätta?",
        "testing": "Testar...",
        "success": "Testet lyckades",
        "failed": "Testet misslyckades"
      }
    },
    "escalation": {
      "title": "Eskalering",
      "description": "Konfigurera ytterligare aviseringar om ett larm eller en SOS-incident förblir olöst. Standardmålen aviseras direkt som tidigare; eskaleringsmål kontaktas först efter fördröjningen.",
      "enabled": "Aktivera eskalering",
      "delayValue": "{{seconds}} s fördröjning",
      "delay": {
        "label": "Eskalera efter",
        "default": "Standard är 600 sekunder (10 minuter). Minimum är 60 sekunder."
      },
      "targets": "Eskaleringsmål",
      "targetsHelp": "Välj extra aviseringsgrupper eller enskilda enheter som bara ska kontaktas vid eskalering.",
      "targetCount": "{{count}} mål",
      "targetCount_one": "{{count}} mål",
      "groups": "Aviseringsgrupper",
      "devices": "Enskilda enheter",
      "severity": "Allvarlighetsgrad",
      "fireEvent": "Skicka Home Assistant-händelse",
      "eventName": "Händelsenamn",
      "eventHelp": "Avancerade automationer kan lyssna efter den här Home Assistant-händelsen.",
      "stopWhenAcknowledged": "Stoppa när kvitterad",
      "alarm": {
        "title": "Larmeskalering",
        "description": "Eskalera när larmet förblir utlöst efter fördröjningen.",
        "flowHelp": "Vanliga larmmål aviseras direkt. Eskaleringsmål aviseras bara om larmet förblir aktivt efter fördröjningen."
      },
      "sos": {
        "title": "Eskalering av SOS / Tvång",
        "description": "Eskalera när en SOS- eller tvångsincident förblir aktiv efter fördröjningen.",
        "flowHelp": "Vanliga SOS-mål aviseras direkt. Eskaleringsmål aviseras bara om incidenten fortfarande är aktiv efter fördröjningen."
      },
      "repeat": {
        "enabled": "Upprepa eskalering",
        "interval": "Upprepa var",
        "maxRepeats": "Max antal upprepningar",
        "maxRepeatsHelp": "0 betyder att den fortsätter upprepa tills larmet eller incidenten är löst."
      },
      "warning": {
        "title": "Använd eskalering försiktigt",
        "body": "Eskalering kan avisera ytterligare personer eller utlösa externa automationer om ett larm eller en SOS-incident förblir olöst. Testa arbetsflödet och se till att mottagarna förstår vad meddelandet betyder.",
        "silentDuress": "Eskalering av tyst tvång kan avslöja nödstatus för fler mottagare eller automationer. Eskalera bara till betrodda mål.",
        "autoReset": "De här lägena återställer larmet innan fördröjningen är slut, så det eskaleras aldrig: {modes}. Använd en kortare fördröjning eller stäng av ”Återställ automatiskt efter larmtiden” för de här lägena."
      },
      "test": {
        "alarmNotification": "Testa aviseringen för larmeskalering",
        "sosNotification": "Testa aviseringen för SOS-eskalering",
        "event": "Skicka testhändelse för eskalering",
        "success": "Eskaleringstestet skickades.",
        "failed": "Eskaleringstestet misslyckades."
      },
      "history": {
        "alarmScheduled": "Larmeskalering schemalagd",
        "alarmCancelled": "Larmeskalering avbruten",
        "alarmSent": "Larmeskalering skickad",
        "sosScheduled": "SOS-eskalering schemalagd",
        "sosCancelled": "SOS-eskalering avbruten",
        "sosSent": "SOS-eskalering skickad"
      },
      "events": {
        "alarmEscalated": "Larmet eskalerades",
        "sosEscalated": "SOS eskalerades"
      },
      "errors": {
        "noTargets": "Välj eskaleringsmål eller aktivera Home Assistant-händelsen.",
        "invalidDelay": "Eskaleringsfördröjningen måste vara minst 60 sekunder.",
        "targetMissing": "Ett eller flera eskaleringsmål finns inte längre."
      },
      "people": "Personer"
    },
    "settingsSave": {
      "saved": "Sparad",
      "unsaved": "{{count}} osparade ändringar",
      "unsaved_one": "{{count}} osparad ändring",
      "saving": "Sparar...",
      "discard": "Kassera",
      "retry": "Försök igen",
      "failed": "Det gick inte att spara",
      "failedWithReason": "Det gick inte att spara: {{reason}}",
      "configLockRequired": "Upplåsning krävs",
      "conflict": "Inställningarna har ändrats på annat håll. Uppdatera och granska innan du sparar.",
      "partialFailure": "Vissa inställningar kunde inte sparas.",
      "reloaded": "Inställningarna sparades och uppdaterades.",
      "noPendingChanges": "Inga väntande ändringar",
      "discardConfirm": "Kassera {{count}} osparade ändringar?",
      "discardConfirm_one": "Kassera {{count}} osparad ändring?",
      "leaveConfirm": "Vissa ändringar är ännu inte bekräftade som sparade. Lämna ändå?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Aktivitet och Historik",
        "description": "Komprimera upprepade PIR- eller rörelseskurar till en läsbar aktivitetssession i Översikt, Historik och det smarta larmkortet. Rå RF Bridge-diagnostik och utvärdering av larmutlösning påverkas inte.",
        "enabled": {
          "label": "Komprimera upprepad rörelseaktivitet",
          "description": "När detta är aktiverat visas upprepade rörelsehändelser från samma sensor som en kort session i stället för många dubblettrader."
        },
        "viewMode": {
          "label": "Standardvy för aktivitet",
          "description": "Grupperad vy håller den vanliga historiken läsbar. Råvyn finns fortfarande via aktivitets-API:et med view=raw."
        }
      },
      "viewModes": {
        "grouped": "Grupperade sessioner",
        "raw": "Råa händelser"
      },
      "types": {
        "pir": "PIR-rörelse",
        "motion": "Rörelse",
        "door": "Dörr",
        "contact": "Kontakt",
        "window": "Fönster",
        "generic": "Allmän aktivitet"
      },
      "typeHelp": {
        "pir": "Aktiverad som standard för vanliga PIR-skurar.",
        "motion": "Aktiverad som standard för händelser av rörelsetyp.",
        "door": "Inaktiverad som standard så att historiken för öppning/stängning förblir exakt.",
        "contact": "Inaktiverad som standard så att kontaktövergångar förblir exakta.",
        "window": "Inaktiverad som standard så att historiken för fönsteröppning/-stängning förblir exakt.",
        "generic": "Inaktiverad som standard för okänd eller blandad aktivitet."
      },
      "fields": {
        "gapSeconds": "Starta ny session efter",
        "gapSecondsHelp": "Om samma sensor rapporterar igen efter så här många sekunder visas det som en ny aktivitetsrad.",
        "maxSessionSeconds": "Maximal grupperad session",
        "maxSessionSecondsHelp": "Längsta tid en komprimerad session kan täcka innan senare händelser startar en ny session."
      },
      "sensor": {
        "title": "Aktivitetsgruppering",
        "description": "Åsidosätt aktivitetsgruppering endast för den här sensorn. Larmutlösning använder fortfarande den första händelsen direkt.",
        "modes": {
          "default": "Använd systemstandard",
          "enabled": "Gruppera alltid den här sensorn",
          "disabled": "Gruppera aldrig den här sensorn"
        }
      },
      "card": {
        "repeatCount": "{{count}} händelser",
        "repeatCount_one": "{{count}} händelse"
      },
      "history": {
        "session": "Aktivitetssession",
        "sessionSummary": "{{count}} råa händelser under {{seconds}} s",
        "sessionSummary_one": "{{count}} rå händelse under {{seconds}} s",
        "started": "Startad",
        "ended": "Avslutad"
      },
      "defaults": {
        "title": "Standardpolicy för gruppering",
        "description": "Dessa tider används av varje aktivitetstyp som är inställd på standardpolicyn."
      },
      "overrides": {
        "title": "Policyer per sensortyp",
        "description": "Välj vilka aktivitetstyper som grupperas. Öppna en rad bara när den typen behöver anpassad tid.",
        "effectiveTiming": "{{gap}} s mellanrum · {{max}} s max"
      },
      "status": {
        "enabled": "Aktiverad",
        "disabled": "Inaktiverad",
        "default": "Använder standard",
        "custom": "Anpassad tid"
      },
      "override": {
        "edit": "Redigera",
        "close": "Stäng",
        "done": "Klar",
        "reset": "Återställ till standard",
        "policy": "Policy",
        "defaultDescription": "Den här typen använder den globala standarden: {{gap}} s före en ny session och {{max}} s maximal sessionslängd.",
        "disabledDescription": "Den här aktivitetstypen förblir exakt och grupperas inte.",
        "modes": {
          "default": "Använd standard",
          "custom": "Anpassad",
          "disabled": "Inaktiverad"
        }
      }
    },
    "help": {
      "shared": {
        "on": "På",
        "off": "Av",
        "action": "? Hjälp",
        "open": {
          "sos": "Öppna SOS / Tvång",
          "mqtt_manager": "Öppna MQTT-hanteraren",
          "zones": "Öppna Zoner",
          "modes": "Öppna Lägen",
          "system": "Öppna System",
          "devices": "Öppna Enheter",
          "sensors": "Öppna Sensorer",
          "alarm_card": "Öppna Larmkort",
          "esphome_manager": "Öppna ESPHome-hanteraren",
          "notifications": "Öppna Aviseringar"
        },
        "close": "Stäng hjälpen",
        "contents": "Hjälpinnehåll",
        "related": "Relaterade inställningar",
        "currentSnapshot": "Sammanfattning av aktuell konfiguration",
        "readOnly": "Den här guiden är skrivskyddad. Att öppna den skickar eller fördröjer inga konfigurationsändringar."
      },
      "users": {
        "snapshot": {
          "total": "Användare",
          "lockout": "PIN-utelåsning",
          "enabled": "Aktiverade användare",
          "temporary": "Scheman för tillfällig åtkomst"
        },
        "title": "Hjälp för Användare",
        "sections": {
          "troubleshooting": {
            "title": "Felsökning",
            "bullet1": "PIN avvisad: bekräfta användarens korrekta PIN, det tillfälliga fönstret och aktuell utelåsningsstatus.",
            "bullet3": "Fingeravtryck eller RFID saknas: bekräfta att den hanterade ESPHome-enheten och inläsningstjänsten är tillgängliga.",
            "body": "När åtkomst nekas, kontrollera konto, schema, roll, behörighet, läsare och utelåsningstillstånd i den ordningen.",
            "bullet5": "Oväntad åtkomst: inaktivera användaren först och granska sedan varje behörighet och senaste aktivitet innan du återaktiverar något.",
            "bullet2": "Tagg ignorerad: bekräfta att inläsningen slutfördes, att aliaset är aktiverat och att den konfigurerade läsaren tog emot en icke-retained skanning.",
            "bullet4": "Åtgärd nekad efter identifiering: behörigheten fungerade, men användarens roll eller policy för tillåtna åtgärder tillät inte den begärda åtgärden."
          },
          "testing": {
            "title": "Testa åtkomst säkert",
            "bullet1": "Bekräfta att användaren är aktiverad och att statusen för tillfällig åtkomst är Aktiv eller Obegränsad.",
            "bullet4": "Återkalla testbehörigheten efter validering när den inte är avsedd för fortsatt användning.",
            "bullet2": "Slå på ett lågriskläge för test och verifiera sedan att den förväntade användaren kan larma av när rollen tillåter det.",
            "bullet3": "Testa en behörighet i taget och granska användaraktivitet eller diagnostik för den fastställda identiteten.",
            "warning": "Testa inte utelåsning, tvång eller SOS-beteende utan att varna andra personer som kan få nödaviseringar.",
            "body": "Testa nya användare och behörigheter medan larmet är avlarmat och en annan administratörskontrollerad avlarmningsmetod är tillgänglig."
          },
          "roles": {
            "title": "Roller och behörigheter",
            "bullet2": "Användare: larma på och av via godkända RUBISE-kontrollvägar.",
            "body": "Rollerna Administratör, Användare och Gäst har avsiktligt olika befogenheter. Administratörsprofiler kan ändra varje inställning och öppna konfigurationen från appen. Tilldela en Användarprofil för vardagligt bruk.",
            "warning": "Välj den minst kraftfulla roll som fortfarande stöder personens normala rutin.",
            "bullet1": "Administratör: larma på, larma av, ändra PIN-koder och konfigurera skyddade tidsinställningar.",
            "bullet3": "Gäst: kan bara larma på. En Gäst kan inte larma av om inte rollen eller implementeringen ändras av en framtida uttrycklig policy.",
            "example": "Exempel: en hushållsmedlem som sköter larmet normalt använder Användare. En kortvarig besökare som bara ska säkra fastigheten kan använda Gäst."
          },
          "examples": {
            "title": "Vanliga konfigurationsmönster",
            "bullet3": "Kort besök: rollen Gäst med ett begränsat fönster för tillfällig åtkomst.",
            "body": "Bygg åtkomst kring personer och ansvar, inte kring enheter.",
            "bullet1": "Primär boende: rollen Användare, unik PIN och valfri personlig tagg eller fingeravtryck.",
            "bullet2": "Systemansvarig: rollen Administratör med en stark PIN som bara används för skyddad konfiguration.",
            "bullet4": "Borttappad tagg: återkalla eller ta bort det aliaset och registrera sedan en ersättare utan att ändra användarens PIN.",
            "example": "När en behörighet är borttappad, ta bara bort den behörigheten om inte all åtkomst för personen ska upphöra."
          },
          "temporary": {
            "title": "Tillfällig och tidsbegränsad åtkomst",
            "bullet2": "En sluttid krävs när tillfällig åtkomst är aktiverad.",
            "bullet3": "Valfria aviseringar vid start, före utgång och vid utgång använder normal aviseringsdirigering.",
            "bullet1": "Tider lagras säkert och visas med den konfigurerade Home Assistant-tidszonen och RUBISE:s klockformat.",
            "example": "Exempel: skapa en Gäst vars åtkomst börjar före ett planerat besök och löper ut strax efter det. Testa behörigheten medan fönstret är aktivt.",
            "body": "Tillfällig åtkomst lägger till ett start- och slutfönster för en användare utan att skapa en separat larmmotor. Före fönstret är åtkomsten schemalagd; under det fungerar behörigheter normalt; efter det nekas auktorisering."
          },
          "overview": {
            "title": "Hur användare och auktorisering fungerar",
            "bullet1": "Använd en användare per person så att aktivitet och åtkomstbeslut förblir begripliga.",
            "bullet3": "Ändringar av skyddade användarinställningar följer den befintliga policyn för Konfigurationslås.",
            "bullet2": "Använd beskrivande namn, men lägg aldrig en PIN eller ett rått behörighetsvärde i ett namn eller en etikett.",
            "body2": "Att inaktivera en användare nekar varje behörighet som hör till användaren. En behörighet ger aldrig mer rättigheter än dess ägare har.",
            "body": "En RUBISE-användare representerar en person eller en åtkomstidentitet. Rollen definierar vilka larmåtgärder som är tillåtna, medan varje PIN, tagg, RFID-behörighet eller fingeravtryck bevisar vilken användare som begär åtgärden."
          },
          "lockout": {
            "title": "PIN-utelåsning och misslyckade försök",
            "bullet3": "Avvisning från behörighetsläsare hålls separat från redovisningen av PIN-fel.",
            "bullet1": "En lyckad PIN-autentisering återställer det ackumulerade eskaleringstillståndet för utelåsning.",
            "bullet2": "Tomma eller ogiltiga numeriska inställningar avvisas i stället för att i tysthet ersätta sparade värden.",
            "warning": "Inaktivera inte utelåsning bara för att göra testning enklare. Använd i stället en dedikerad testanvändare och bekräfta den sparade PIN-koden.",
            "body": "PIN-utelåsning bromsar upprepade felaktiga PIN-försök. Efter den konfigurerade felgränsen blockerar RUBISE PIN-autentisering under den inledande tiden; senare utelåsningar blir längre med eskaleringsmultiplikatorn."
          },
          "credentials": {
            "title": "PIN-koder, taggar, RFID och fingeravtryck",
            "bullet2": "RFID- och fingeravtrycksregistrering använder den valda hanterade ESPHome-panelen när det stöds.",
            "warning": "Bekräfta läsaren och användaren som visas i inläsningspanelen innan du godkänner en ny behörighet.",
            "bullet1": "Taggregistrering kräver den förväntade läsaren och matchande verifieringsskanningar före bekräftelse.",
            "bullet3": "Att inaktivera eller återkalla en behörighet inaktiverar inte automatiskt användaren eller dennes andra behörigheter.",
            "bullet4": "Okända läsare, okända behörigheter och avvisade retained MQTT-skanningar räknas inte som misslyckade PIN-försök.",
            "example": "Exempel: en användare kan ha en PIN för knappsatsen och ett taggalias för en väggläsare. Båda ger samma behörigheter och samma identitet i användaraktiviteten.",
            "body": "En PIN verifieras av RUBISE och visas aldrig efter att den sparats. Taggar och maskinvarubehörigheter lagras som skyddade identiteter eller maskerade alias i stället för som exponerade råa värden."
          }
        },
        "intro": "Förstå roller, PIN-koder, tillfällig åtkomst och de behörigheter som identifierar personer för RUBISE Home Alarm.",
        "safetyNote": "Behörigheter auktoriserar larmåtgärder. Inaktivera ett konto eller en behörighet omedelbart när åtkomsten ska upphöra; dela inte administratörs-PIN-koder."
      },
      "modes": {
        "title": "Hjälp för Lägen",
        "snapshot": {
          "zones": "Namngivna zoner",
          "enabled": "Aktiverade lägen",
          "sensors": "Kända sensorer",
          "total": "Lägen som stöds"
        },
        "sections": {
          "troubleshooting": {
            "title": "Felsökning",
            "bullet3": "Fel fördröjning: granska åsidosättningen per zon före den lägesomfattande ingångsfördröjningen.",
            "bullet5": "Ny zon oväntat aktiv: spara en uttrycklig zoninställning i varje berört läge.",
            "body": "När ett läge beter sig oväntat, jämför lagren sensor, zon, undantag och tidpunkt.",
            "bullet4": "Larmet återställdes oväntat: kontrollera om automatisk återställning efter utlösning är aktiverad och dess tidsgräns.",
            "bullet1": "Läge saknas: bekräfta att det är aktiverat; dolda inaktiverade lägen kan också uteslutas av gränssnittsinställningar.",
            "bullet2": "Sensorn utlöste inte: bekräfta att sensorn är aktiverad, inte endast för avisering, inte undantagen och i en aktiv zon."
          },
          "testing": {
            "title": "Testa ett läge säkert",
            "bullet4": "Larma av under en ingångsfördröjning och bekräfta att ingen Utlöst-händelse följer.",
            "bullet1": "Bekräfta att läget är aktiverat och notera dess utgångs-, ingångs- och zonfördröjningar.",
            "warning": "Varna hushållsmedlemmar och inaktivera sirenåtgärder när ett tyst test krävs.",
            "body": "Använd en kontrollerad genomgång med aviseringar och en känd avlarmningsbehörighet tillgänglig.",
            "bullet2": "Slå på läget och verifiera att nedräkningen för Slår på avslutas innan det skyddade tillståndet visas.",
            "bullet3": "Aktivera en sensor från varje aktiv zon och bekräfta det förväntade beteendet Väntar eller Utlöst.",
            "bullet5": "Granska Larmhistorik och Aviseringshistorik för separata livscykelhändelser för ingångsfördröjning och utlösning."
          },
          "overview": {
            "title": "Vad ett påslagsläge styr",
            "bullet1": "Inaktiverade lägen förblir konfigurerade men kan inte starta en ny påslagsövergång.",
            "bullet3": "Ett larm som redan är påslaget måste avlarmas innan ett annat läge kan väljas.",
            "bullet2": "En utgångsfördröjning på noll slår på direkt; en positiv fördröjning går först in i tillståndet Slår på.",
            "body2": "Den stabila tekniska lägesnyckeln ändras inte när du anpassar visningsetiketten, så automationer och lagrade referenser förblir kompatibla.",
            "body": "Ett påslagsläge är en sparad skyddspolicy. Den styr om läget är tillgängligt, dess visningsetikett, vilka zoner som deltar, vilka sensorer som utesluts och hur tidpunkter för utgång, ingång och utlösning beter sig."
          },
          "zones": {
            "title": "Zoner och sensorundantag",
            "bullet4": "Att undanta en sensor går före dess aktiva zon för det läget.",
            "bullet3": "Att inaktivera en zon hindrar dess medlemssensorer från att utlösa det läget.",
            "bullet2": "Ej tilldelad är en riktig policygrupp för sensorer som inte finns i en namngiven zon.",
            "bullet1": "En zon som ännu inte lagrats i en äldre lägeskonfiguration behandlas som aktiv som standard.",
            "warning": "Efter att du lagt till, flyttat, bytt namn på eller tagit bort zoner, öppna varje aktiverat läge och verifiera zonmedlemskap och fördröjningar.",
            "body": "Zoner är breda skyddsgrupper. Sensorundantag är snäva undantag inom ett läge. Använd zoner för normal struktur och undantag bara för avsiktliga skillnader per sensor."
          },
          "examples": {
            "title": "Lägesexempel och gränsfall",
            "bullet3": "Natt: utvalda rörelsesensorer på nedre plan undantagna medan yttre öppningar förblir aktiva.",
            "bullet1": "Hemma: ingång och perimeter aktiva, inomhusrörelse inaktiv, ingångsdörr fördröjd.",
            "bullet2": "Borta: ingång, perimeter och inomhus aktiva, med tillräcklig utgångstid för att lämna huset säkert.",
            "body": "Behandla varje läge som en oberoende checklista i stället för att anta att ett läge ärver ett annat.",
            "bullet4": "Öppen sensor vid påslag: normal påslagsvalidering kan blockera eller rapportera tillståndet enligt aktuell policy.",
            "example": "En sensor som flyttats till en ny zon kan bli aktiv i lägen där den zonen ännu inte har någon sparad inställning. Granska läget i stället för att förlita dig på den gamla zontilldelningen."
          },
          "evaluation": {
            "title": "Hur sensorhändelser utvärderas",
            "bullet2": "En sensor som finns i lägets undantag ignoreras för det läget.",
            "bullet1": "Den hanterade sensorn måste vara aktiverad och berättigad till larmutlösning.",
            "bullet5": "En dubblett eller senare händelse kan inte gå förbi de kanoniska reglerna för larmtillstånd.",
            "bullet3": "Sensorns namngivna zon, eller Ej tilldelad när den saknar en, måste vara aktiv i läget.",
            "bullet4": "Zonens tidsåsidosättning tillämpas; annars används lägets utlösningstyp och ingångsfördröjning.",
            "body": "RUBISE utvärderar en hanterad sensorhändelse i en fast ordning innan en ingångsfördröjning eller utlösning startas.",
            "example": "Exempel: en aktiverad dörrsensor i en aktiv zon Ingång med en egen zonfördröjning på 30 sekunder startar Väntar i 30 sekunder, även om lägets standard är direkt."
          },
          "settings": {
            "title": "Etiketter, fördröjningar och utlösningsbeteende",
            "bullet1": "Direktutlösning använder ingen ingångsvarning för den berörda zonen.",
            "bullet3": "Med automatisk återställning avstängd förblir Utlöst aktivt tills en behörig avlarmning sker.",
            "bullet4": "Tidpunkt per zon kan använda lägets standard, tvinga direktbeteende eller definiera en egen fördröjning.",
            "bullet2": "Beteende med ingångsfördröjning startar Väntar och utlöser sedan bara om larmet inte avlarmas i tid.",
            "warning": "En kort ingångsfördröjning minskar svarstiden. En lång fördröjning ger mer tid innan larmet utlöses fullt ut.",
            "body": "Utgångsfördröjningen styr hur länge påslaget väntar. Ingångsfördröjningen styr varningsperioden innan en skyddad händelse blir en utlösning. Utlösningens tidsgräns gäller bara när automatisk återställning efter utlösning är aktiverad."
          },
          "types": {
            "title": "Hemma, Borta, Natt, Semester och Anpassad förbikoppling",
            "bullet3": "Larma natt kan anpassas för sovutrymmen och ingångsbeteende under natten.",
            "warning": "Lägesnamn är bara vägledning. Granska de aktiva zonerna som visas på varje lägeskort.",
            "bullet4": "Larma semester kan använda strängare eller längre skydd för en tom fastighet.",
            "bullet1": "Larma hemma skyddar vanligtvis ingångar och perimetersensorer medan människor är kvar inomhus.",
            "bullet5": "Larma anpassad förbikoppling är en ytterligare uttrycklig policy, inte ett automatiskt tillfälligt undantag.",
            "bullet2": "Larma borta omfattar vanligtvis inomhusrörelsesensorer såväl som ingångar och perimetersensorer.",
            "body": "RUBISE stöder fem stabila lägen: Larma hemma, Larma borta, Larma natt, Larma semester och Larma anpassad förbikoppling. Deras namn beskriver avsedd användning, men det faktiska skyddet kommer från din sparade zon- och tidskonfiguration."
          }
        },
        "intro": "Lär dig hur varje påslagsläge väljer zoner, fördröjningar och sensorundantag innan larmet kan utlösas.",
        "safetyNote": "Lägesändringar påverkar framtida påslag och utlösningsbeslut. Testa ändringar medan systemet är avlarmat och verifiera varje skyddad ingång innan du förlitar dig på dem."
      },
      "zones": {
        "title": "Hjälp för Zoner",
        "snapshot": {
          "named": "Namngivna zoner",
          "empty": "Tomma zoner",
          "assigned": "Tilldelade sensorer",
          "unassigned": "Ej tilldelade sensorer"
        },
        "sections": {
          "overview": {
            "title": "Vad zoner gör",
            "bullet2": "En zon kan vara tom medan enheter planeras eller byts ut.",
            "bullet3": "Sensoraviseringar och källor endast för avisering är separata från normal utvärdering av zonutlösning.",
            "body2": "Zonnamn är till för människor; RUBISE behåller en stabil intern zonnyckel när du byter namn på en befintlig zon.",
            "bullet1": "Använd zoner som matchar skyddsbeteende, till exempel Ingång, Perimeter, Inomhus eller en våning eller ett område.",
            "body": "En zon grupperar hanterade larmsensorer så att varje läge kan aktivera gruppen och tillämpa en tidspolicy. En sensor kan tillhöra mer än en namngiven zon."
          },
          "troubleshooting": {
            "title": "Felsökning",
            "bullet1": "Sensor saknas: bekräfta att den finns och är aktiverad under Sensorer innan du tilldelar den.",
            "bullet3": "Borttagen zon påverkar fortfarande en lägessammanfattning: öppna och spara läget för att ta bort eller ersätta inaktuella tidsreferenser.",
            "bullet4": "Sensor utlöser trots att den ansågs oskyddad: granska målzonens eller Ej tilldelads policy och lägesundantag.",
            "bullet2": "Sensor visas under flera policyer: granska alla dess medlemskap i vanliga zoner och de aktiva zonerna i det aktuella läget.",
            "body": "När en sensor visas under fel policy, börja med dess hanterade sensor-ID, granska varje vanlig zon som innehåller den och kontrollera sedan vilka av de zonerna som är aktiva i läget.",
            "bullet5": "Namn som ser likadana ut: jämför hanterade sensor-ID:n under Sensorer innan du ändrar medlemskap."
          },
          "unassigned": {
            "title": "Ej tilldelade sensorer",
            "bullet1": "Varje läge kan skydda eller ignorera Ej tilldelad oberoende.",
            "bullet2": "När en namngiven zon tas bort flyttas dess sensorer utan annan zon automatiskt till Ej tilldelad.",
            "bullet3": "Nya sensorer förblir Ej tilldelade tills du medvetet placerar dem i en namngiven zon.",
            "warning": "Anta inte att en ej tilldelad sensor ignoreras. Standardpolicyn för läget kan skydda Ej tilldelad.",
            "body": "Ej tilldelad är den beräknade gruppen av hanterade sensorer som inte tillhör någon namngiven zon. Det är inte en lagrad zon som kan byta namn eller tas bort."
          },
          "testing": {
            "title": "Testa zonändringar säkert",
            "bullet1": "Expandera varje zon och bekräfta att den innehåller de sensorer du förväntar dig.",
            "bullet3": "Öppna varje aktiverat läge och bekräfta aktiva zoner och fördröjningar per zon.",
            "bullet2": "Kontrollera listan Ej tilldelade efter sensorer som flyttats av en borttagning eller en ofullständig redigering.",
            "bullet4": "Slå på ett kontrollerat testläge och aktivera en representativ sensor per ändrad zon.",
            "bullet5": "Bekräfta den förväntade ingångsfördröjningen eller direktutlösningen och larma sedan av med en behörig inloggning.",
            "body": "Efter att du redigerat zoner, verifiera den resulterande policyn från både sidan Zoner och sidan Lägen innan du larmar på som vanligt."
          },
          "membership": {
            "title": "Lägg till, byt namn, flytta och ta bort",
            "bullet3": "Borttagning tar bort den namngivna zonen. Sensorer utan annan zon blir Ej tilldelade.",
            "bullet1": "Att byta namn behåller den befintliga interna zonnyckeln och sensormedlemskapet.",
            "bullet4": "Att ta bort en zon tar inte bort dess sensorer eller deras aktivitetshistorik.",
            "bullet2": "Att flytta en sensor ändrar vilken zonpolicy och zonfördröjning som gäller för framtida händelser.",
            "warning": "Nuvarande borttagning skriver inte automatiskt om varje sparad referens till lägesfördröjning. Granska och spara berörda lägen efter borttagning.",
            "body": "När du lägger till eller redigerar en zon bestämmer du vilka sensorer den innehåller. Valda sensorer är också kvar i andra namngivna zoner som de tillhör."
          },
          "modeImpact": {
            "title": "Hur zonändringar påverkar lägen",
            "bullet3": "En zon med nytt namn behåller sin policy eftersom den interna nyckeln är oförändrad.",
            "bullet2": "En nyskapad zon utan en uttrycklig äldre lägesinställning behandlas som aktiv.",
            "bullet4": "En borttagen zon försvinner från Zoner-gränssnittet; dess sensorer utan annan zon följer policyn för Ej tilldelad.",
            "bullet1": "En sensor som flyttas till en annan zon följer omedelbart målzonens lägespolicy.",
            "example": "Exempel: att flytta en rörelsesensor inomhus till Ingång kan ge den en ingångsfördröjning i läget Borta om Ingång har en fördröjd åsidosättning.",
            "body": "Lägen lagrar val av aktiva zoner och valfria fördröjningar via stabil zonnyckel. Att ändra medlemskap kan därför ändra skyddet utan att själva lägeskortet ändras."
          },
          "behavior": {
            "title": "Alltid på och bekräftelse med två sensorer",
            "body": "Varje zon har två valfria beteenden under Zonbeteende i zondialogen.",
            "bullet1": "Alltid på (24 timmar): zonens sensorer utlöser larmet direkt i alla tillstånd, även Avlarmat och under utgångs- eller ingångsfördröjningar. Inget läge, undantag eller förbikoppling av öppen sensor kan tysta dem.",
            "bullet2": "Använd Alltid på för gas-, vatten- eller sabotagesensorer som måste ljuda sirenen. Utan det skickar dessa sensorer bara sin Sensoravisering medan larmet är avlarmat.",
            "bullet3": "Kräver en andra sensor: en enda utlösning utlöser inte larmet. En annan sensor i samma zon måste också utlösas inom fönstret (10 till 600 sekunder). En obekräftad utlösning registreras bara i historiken.",
            "bullet4": "Bekräftelse kräver minst två sensorer och kan inte kombineras med Alltid på. En sensor som också finns i en zon utan bekräftelse utlöser fortfarande på egen hand.",
            "warning": "En zon med Alltid på larmar dag och natt, även medan du är hemma och avlarmad. En enskild dörrkontakt i en bekräftelsezon utlöser aldrig larmet på egen hand."
          },
          "examples": {
            "title": "Praktiska upplägg och gränsfall",
            "bullet1": "Ingång: dörrar som används vid normal ankomst, ofta med en ingångsfördröjning.",
            "bullet2": "Perimeter: fönster och yttre öppningar som kan utlösa direkt.",
            "bullet3": "Inomhus: rörelsesensorer som vanligtvis är aktiva när du är Borta och inaktiva när du är Hemma.",
            "bullet4": "Ej tilldelad: tillfälligt förvaringsområde som ändå måste granskas i varje läge.",
            "body": "Föredra ett litet antal beteendeinriktade zoner framför många rum med identiska policyer.",
            "example": "Om ett fönster behöver annat beteende än resten av Perimeter, använd ett sensorundantag i läget eller en separat zon bara när skillnaden är avsiktlig och underhålls."
          }
        },
        "intro": "Organisera hanterade sensorer i namngivna skyddsgrupper och förstå hur zonändringar påverkar påslagslägen.",
        "safetyNote": "Zoner organiserar larmbeslut; de ersätter inte sensoraktivering, lägesundantag eller tidpunkt per läge.",
        "modeReviewWarning": "Viktigt: efter varje ändring av zonmedlemskap, namn eller borttagning, granska varje aktiverat läge. Policy för nya eller ej tilldelade zoner kan vara aktiv som standard, och tidsreferenser till borttagna zoner kan finnas kvar i sparade lägesdata tills läget uppdateras."
      },
      "sensorAlerts": {
        "severity": {
          "info": "Information",
          "warning": "Varning",
          "critical": "Kritisk",
          "emergency": "Nödläge"
        },
        "snapshot": {
          "total": "Regler",
          "enabled": "Aktiverade regler",
          "recent": "Senaste aviseringar",
          "scheduled": "Schemalagda regler",
          "severity": "Standardallvarlighetsgrad",
          "disabled": "Inaktiverade regler"
        },
        "related": {
          "rules": "Öppna Regler",
          "zones": "Öppna Zoner",
          "sensors": "Öppna Sensorer",
          "recent": "Öppna Senaste aviseringar",
          "notifications": "Öppna Aviseringar",
          "messageEditor": "Öppna Meddelanderedigeraren",
          "history": "Öppna Aviseringshistorik",
          "settings": "Öppna inställningar för Sensoraviseringar"
        },
        "sections": {
          "events": {
            "title": "11. Home Assistant-händelser",
            "warning": "Undvik automationsloopar som upprepade gånger ändrar samma källa. Lägg till villkor och en lämplig väntetid.",
            "bullet2": "Den är avsedd för avancerade Home Assistant-automationer. För att köra åtgärder från RUBISE själv, länka regeln till en Larmreaktion; Sensoraviseringar kör inga andra åtgärder.",
            "bullet1": "Händelsen innehåller sanerad metadata om regel, källa, sensor, zon, allvarlighetsgrad, schema och mål där det finns.",
            "body": "När global händelsepublicering och regelns händelsealternativ är aktiverade skickar RUBISE rubise_home_alarm_sensor_alert efter att den berättigade aviseringen registrerats."
          },
          "uses": {
            "title": "13. Vanliga användningar",
            "bullet4": "Grind: kontakt, Alltid, 30 sekunders väntetid.",
            "bullet3": "Medicinskåp: kontakt, Alltid, vårdgivarens enhet, Varning.",
            "bullet1": "Bakre skjul: rörelse, Alltid, ägarens enhet, Varning, 5 minuters väntetid.",
            "bullet2": "Fristående garage: zon, 22:00–07:00, säkerhetsgrupp, Varning, 2 minuters väntetid.",
            "bullet5": "Frysdörr: mallbaserad binär sensor som bara aktiveras efter önskad öppettid.",
            "body": "Välj en allvarlighetsgrad och väntetid som matchar kostnaden för upprepad aktivitet snarare än rummets namns vikt."
          },
          "recent": {
            "title": "9. Senaste aviseringar",
            "bullet1": "Det är inte Larmhistorik, Aviseringshistorik eller permanent granskningslagring.",
            "bullet2": "Lagringsdagar och maximalt antal poster styrs i Inställningar och rensas automatiskt.",
            "bullet3": "Rensa Senaste aviseringar tar bara bort det här flödet, inte regler, sensorer, tidsstämplar för väntetid, Larmhistorik eller Aviseringshistorik.",
            "body": "Senaste aviseringar är ett kort körningsflöde med riktiga Sensoraviseringar som passerade källmatchning, schema, väntetid och måluppslag. Det kan visa regel, källa, zon, allvarlighetsgrad, målsammanfattning och tid."
          },
          "testing": {
            "title": "15. Säker testning",
            "bullet1": "Använd en testenhet och allvarlighetsgrad Information eller Varning.",
            "bullet4": "Testa ett schema över natten nära dess start, midnatt och slut.",
            "bullet3": "Upprepa inom och efter väntetiden för att verifiera gränserna för undertryckning.",
            "bullet2": "Aktivera källan medan larmet är avlarmat och bekräfta att huvudlarmet förblir Avlarmat.",
            "bullet5": "Testa samspel med ett påslaget larm först efter att du granskat sirener, eskaleringar, reaktioner och en pålitlig avlarmningsmetod.",
            "warning": "Varna personer som kan få säkerhetsaviseringar innan du testar beteende för Kritisk, Nödläge eller påslaget larm.",
            "body": "Testa först dirigering, sedan riktig aktivering, väntetid, schema och slutligen samspel med larmet i en kontrollerad miljö."
          },
          "creating": {
            "title": "4. Skapa en regel",
            "bullet2": "Välj allvarlighetsgrad Information, Varning, Kritisk eller Nödläge.",
            "bullet1": "Välj en eller flera aktiverade aviseringsenheter eller grupper.",
            "bullet3": "Välj Alltid, Schemalagd eller Inaktiverad och konfigurera en väntetid.",
            "bullet4": "Valfria kontroller omfattar en Home Assistant-händelse och placering endast för avisering där källtypen stöder det.",
            "bullet5": "Spara och använd sedan Test för att verifiera dirigering och meddelandeåtergivning utan att simulera en ändring av sensorns tillstånd.",
            "example": "Ett tydligt namn som Aktivitet i bakre skjulet är lättare att felsöka än en enhetsmodell eller ett internt entitets-ID.",
            "body": "Öppna Regler, välj Lägg till aviseringsregel, ge den ett namn utifrån syftet och välj sedan Hanterad sensor, Binär sensor i Home Assistant eller Zon och välj de exakta källorna."
          },
          "troubleshooting": {
            "title": "16. Felsökning",
            "bullet4": "Fel tid: verifiera Home Assistants tidszon, dess inställning för 12/24 timmar och startdagen för natten.",
            "bullet5": "Zonregel slutade fungera: bekräfta att zonen fortfarande finns och innehåller aktiverade sensorer.",
            "bullet2": "Ingen post under Senaste: händelsen föll bort vid matchning, schema, väntetid eller måluppslag.",
            "bullet6": "HA-händelse saknas: aktivera både globala händelser för Sensoraviseringar och regelns händelsealternativ.",
            "bullet1": "Post under Senaste men ingen telefonavisering: granska Aviseringshistorik och enhetens leveransbeteende.",
            "bullet3": "För många aviseringar: förläng väntetiden, snäva in schemat eller använd en varaktighetsmedveten mallbaserad binär sensor.",
            "body": "Om Test fungerar men verklig aktivitet inte gör det, kontrollera global aktivering, regeln, källans tillståndsövergång, schema, väntetid, källans aktivering, aktuellt zonmedlemskap och målens tillgänglighet i den ordningen."
          },
          "alertOnly": {
            "title": "8. Sensorer endast för avisering",
            "bullet3": "Att flytta en sensor ändrar dess normala läges- och zonbeteende.",
            "bullet1": "Endast avisering är ett val för sensororganisation, inte en aviseringsbrytare.",
            "warning": "Granska Lägen och zonmedlemskap innan du bekräftar en flytt till endast avisering.",
            "bullet2": "Det gäller inte regler för binära sensorer i Home Assistant eller direkt för zonregler.",
            "body": "Regler för hanterade sensorer som stöds kan flytta sensorer till det dedikerade området endast för avisering. Sensorn förblir aktiverad för Sensoraviseringar men utlöser inte huvudlarmet genom den zontilldelningen."
          },
          "targets": {
            "title": "5. Mål och allvarlighetsgrad",
            "bullet1": "Information passar för rutinaktivitet.",
            "bullet2": "Varning är för aktivitet som kräver uppmärksamhet.",
            "bullet3": "Kritisk och Nödläge kan välja kraftigare enhetsbeteende och bör användas med avsikt.",
            "bullet4": "Aviseringshistorik registrerar faktiska leveransförsök per enhet; Senaste aviseringar är bara flödet med utlösta Sensoraviseringar.",
            "warning": "Rutinmässig rörelse med allvarlighetsgrad Kritisk eller Nödläge kan ge ljud- eller volymåsidosättning som är konfigurerad för den enheten.",
            "body": "En regel fastställer sina valda grupper och enheter till för närvarande aktiverade aviseringsenheter. Grupper använder sitt aktuella medlemskap. Om inget aktiverat mål kan fastställas skickar RUBISE inte och skapar ingen lyckad post under Senaste aviseringar."
          },
          "overview": {
            "title": "1. Vad Sensoraviseringar gör",
            "bullet1": "De slår inte på eller av larmet.",
            "bullet2": "De går inte in i Ingångsfördröjning eller Utlöst.",
            "bullet3": "De aktiverar inte sirener, larmreaktioner eller Recept.",
            "bullet4": "Leveransinställningar för aviseringsenheter och beteendet i Meddelanderedigeraren gäller fortfarande.",
            "body2": "Efter att ett riktigt utskick försökts lagrar RUBISE en sanerad post under Senaste aviseringar och kan skicka en valfri Home Assistant-händelse.",
            "example": "Använd Sensoraviseringar för ett skjul, en grind, en brevlåda, ett skåp, en frysdörr, en verkstad, ett förråd eller annan aktivitet som är värd att känna till utan att behandla den som ett intrång.",
            "body": "Sensoraviseringar meddelar dig när valda binära aktivitetskällor blir aktiva, även medan RUBISE Home Alarm är avlarmat. En matchande regel kontrollerar sitt schema, väntetid per källa och aktiverade aviseringsmål innan den skickar."
          },
          "sources": {
            "title": "3. Källor och regeltyper",
            "bullet2": "Zonregler lagrar zon-ID:n och fastställer aktuellt medlemskap vid körning.",
            "bullet3": "Att flytta en sensor in i eller ut ur en vald zon ändrar vad dess zonregel bevakar.",
            "bullet4": "En tom, borttagen eller ogiltig zon kan inte ge en avisering och kräver granskning av konfigurationen.",
            "bullet1": "Numeriska entiteter bevakas inte direkt; skapa först en Threshold- eller mallbaserad binär sensor i Home Assistant.",
            "example": "Frystemperatur över en gräns: numerisk sensor -> binär Threshold-sensor i Home Assistant -> regel för Sensoravisering.",
            "body": "Regler för hanterade sensorer bevakar RUBISE-hanterade källor, inklusive sensorer från RF Bridge, MQTT, ESPHome, Home Assistant och anpassade sensorer som stöds. Regler för binära sensorer i Home Assistant bevakar valda binary_sensor-entiteter. Zonregler bevakar de aktuella medlemmarna i valda RUBISE-zoner."
          },
          "settings": {
            "title": "10. Inställningar för Sensoraviseringar",
            "bullet2": "Standardvärden fyller i nya eller ofullständiga regelvärden; de ändrar inte huvudlarmets lägen.",
            "bullet3": "Dessa inställningar ändrar inte ingångsfördröjning, utlösningspåminnelser, sirener eller larmaviseringsregler.",
            "bullet1": "Regelspecifika mål, allvarlighetsgrad, väntetid, schema och händelseinställningar går före där de är lagrade.",
            "body": "Inställningar innehåller standardvärden för Sensoraviseringar och gränser för körningsflödet: standardgrupp, allvarlighetsgrad, väntetid, automatisk Home Assistant-tid, policy för Home Assistant-händelser samt lagring och maximalt antal poster för Senaste aviseringar."
          },
          "schedules": {
            "title": "6. Scheman och tidsfönster",
            "example": "Fristående garage: vardagar 22:00–06:00 och helger 23:00–08:00.",
            "bullet1": "Flera fönster kan täcka olika perioder på vardagar och helger.",
            "bullet3": "Ändringar mellan sommar- och vintertid följer de tidszonsdata som Home Assistant tillhandahåller.",
            "bullet2": "Home Assistants aktuella tidszon används automatiskt; en ogiltig plattformstidszon faller säkert tillbaka på UTC vid körning.",
            "body2": "Ett fönster över natten, till exempel måndag 22:00 till 06:00, startar måndag natt och fortsätter in på tisdag morgon. Den valda dagen är startdagen.",
            "body": "Alltid tillåter aktivitet när som helst. Schemalagd tillåter aktivitet bara inom ett av de sparade fönstren. Inaktiverad behåller regeln men låter den aldrig utlösas."
          },
          "limits": {
            "title": "17. Gränser och Home Assistant-automationer",
            "bullet2": "Använd Home Assistant-automationer för godtyckliga tjänster, skript, nya försök, förgreningar eller enhetsstyrning.",
            "bullet3": "Använd huvudlarmet för intrångstillstånd, ingångsfördröjning, sirener, reaktioner, påminnelser och eskalering.",
            "bullet1": "Använd en Threshold- eller mallbaserad binär sensor i Home Assistant för numeriska värden, varaktigheter eller sammansatta villkor.",
            "bullet4": "Använd Sensoraviseringar för koncis aktivitetskännedom med förutsägbara scheman, väntetider, mål och allvarlighetsgrad.",
            "body": "Sensoraviseringar bevakar avsiktligt binär aktivitet och ger dirigering endast för avisering. De är inte en allmän automationsmotor."
          },
          "cooldown": {
            "title": "7. Väntetid och upprepad aktivitet",
            "bullet4": "Att rensa Senaste aviseringar återställer inte regelns tidsstämplar för väntetid.",
            "bullet1": "Aktivitet inom väntetiden kasseras och köas inte för senare leverans.",
            "bullet2": "En aktivering är berättigad när förfluten tid är lika med eller större än väntetiden.",
            "bullet3": "Tidsstämplar för väntetid uppdateras efter att mål har fastställts och aviseringsförsök slutförts.",
            "example": "Med en väntetid på 60 sekunder undertrycks aktivitet kl. 12:00:20 efter en avisering kl. 12:00:00; aktivitet kl. 12:01:00 kan vara berättigad.",
            "body": "Väntetiden kontrolleras per regel och per utlösande källa. I en zonregel undertrycker inte en sensors väntetid automatiskt en annan sensor i samma zon."
          },
          "comparison": {
            "title": "2. Sensoraviseringar kontra huvudlarmet",
            "bullet1": "Samma fysiska sensor kan delta i båda systemen.",
            "bullet2": "En Sensorlarmsavisering undertrycker aldrig en normal larmutlösning när den sensorn är berättigad i det påslagna läget.",
            "bullet3": "Att lägga till en sensor i varje läge gör den till intrångsdetektering; att lägga till en aviseringsregel rapporterar bara berättigad aktivitet.",
            "warning": "När du testar en sensor som också tillhör en aktiv larmzon, räkna med båda utfallen och planera för sirener, eskaleringar och larmaviseringar.",
            "body": "Huvudlarmet skyddar aktiva zoner enligt det aktuella påslagna läget och kan gå in i Ingångsfördröjning eller Utlöst. Sensoraviseringar är oberoende regler endast för avisering med egna källor, schema, mål, allvarlighetsgrad och väntetid."
          },
          "tutorials": {
            "title": "12. Handledningar",
            "bullet1": "Bekräfta att Test visas i Aviseringshistorik.",
            "bullet3": "Upprepa inom väntetiden och verifiera att ingen andra avisering skickas.",
            "bullet4": "Använd ett kort tillfälligt schemafönster för att verifiera beteendet inom och utanför.",
            "bullet2": "Bekräfta att en riktig aktivering visas i både Aviseringshistorik och Senaste aviseringar.",
            "example": "För en brevlådekontakt, välj kontaktkällan, allvarlighetsgrad Information, Alltid, en personlig enhet och rensa avisering av.",
            "body": "Börja med en lågriskkälla och en känd enhet. Spara en Alltid-aktiv regel med Information och kort väntetid, använd Test och utför sedan en riktig aktivering medan larmet är avlarmat."
          },
          "edgeCases": {
            "bullet1": "Inaktiverade eller otillgängliga källor ger ingen avisering och ändrar inte larmtillståndet.",
            "bullet2": "Ändringar av zonmedlemskap börjar gälla vid körning; tomma eller borttagna zoner kan inte utlösa.",
            "bullet3": "Ett borttaget mål eller en tom grupp kan lämna inget aktiverat mål, så inget utskick görs gällande.",
            "warning": "Ett påslaget larm kan oberoende bearbeta samma källa enligt sin normala lägespolicy.",
            "bullet4": "Ett aviseringsfel ändrar aldrig larmtillståndet och övriga fastställda enheter försöks fortfarande i tur och ordning.",
            "bullet5": "Regler, inställningar, Senaste aviseringar och tidsstämplar för väntetid sparas i lagringen för Sensoraviseringar; lagringsstädning gäller fortfarande.",
            "body": "Hanterade händelser utvärderas som aktivitet; uttryckliga inaktiva händelser och inaktiva tillstånd ignoreras. Binära sensorer i Home Assistant utlöser bara vid en riktig övergång från ett inaktivt värde till det konfigurerade aktiva värdet, inte kontinuerligt medan de är aktiva.",
            "title": "14. Gränsfall"
          }
        },
        "openAria": "Öppna hjälp för Sensoraviseringar",
        "intro": "Lär dig hur sensor- och zonövervakning endast för avisering fungerar utan att ändra huvudlarmets tillstånd.",
        "safetyNote": "Sensoraviseringar kan avisera medan larmet är avlarmat, men de slår aldrig på eller av larmet, startar Ingångsfördröjning, utlöser sirener eller kör larmreaktioner.",
        "title": "Hjälp för Sensoraviseringar"
      },
      "sosDuress": {
        "title": "Hjälp för SOS / Tvång",
        "intro": "Förstå nödprofiler, PIN-koder, incidenter, aviseringar, kontroller i Smart larmkort, maskinvarukällor och säker testning.",
        "openAria": "Öppna hjälp för SOS och Tvång",
        "safetyNote": "SOS och Tvång kan kontakta betrodda personer, skapa bestående nödincidenter eller utlösa det vanliga larmet. Granska varje beteende och leveransmål innan någon förlitar sig på det.",
        "snapshot": {
          "enabled": "Nödflöde",
          "incident": "Aktuell incident",
          "targets": "Direkta vägar",
          "sources": "Aktiverade källor",
          "repeat": "Upprepningspolicy",
          "escalation": "Eskalering"
        },
        "related": {
          "devices": "Öppna Aviseringsenheter",
          "messageEditor": "Öppna Meddelanderedigeraren",
          "history": "Öppna Aviseringshistorik",
          "alarmCard": "Öppna inställningar för Larmkort",
          "esphome": "Öppna ESPHome-hanteraren",
          "users": "Öppna Användare och behörigheter",
          "system": "Öppna Systeminställningar",
          "alarmHistory": "Öppna Larmhistorik"
        },
        "sections": {
          "overview": {
            "title": "1. Vad SOS / Tvång är",
            "body": "SOS / Tvång är RUBISE:s flöde endast för nödlägen. Det skapar en separat, bestående incident med nödprofil, beteende, källa, aviseringsväg och incidentlivscykel.",
            "body2": "Det kan förbli oberoende av det vanliga larmet eller avsiktligt gå in i den vanliga Utlöst-vägen. Det valda beteendet avgör vilken effekt som inträffar.",
            "bullet1": "Tvång är avsett för dolda situationer med påtvingad avlarmning.",
            "bullet2": "SOS är avsett för uttryckliga panik- eller hjälp-nu-situationer.",
            "bullet3": "En aktiv incident förblir separat granskningsbar även när det vanliga larmet verkar lugnt eller senare ändrar tillstånd.",
            "example": "En dedikerad panikknapp kan skapa en synlig SOS-incident, medan en Tvångs-PIN kan skapa en dold incident under en till synes normal avlarmning."
          },
          "separation": {
            "title": "2. Varför det är separat från larmet",
            "body": "Det vanliga larmtillståndet svarar på om fastigheten är Avlarmad, Slår på, Väntar, Påslagen eller Utlöst. En nödincident svarar på om någon rapporterade SOS eller Tvång och om hjälpare har kvitterat eller avslutat den.",
            "bullet1": "Endast incident kan avisera och granska utan att ändra larmtillståndet.",
            "bullet2": "Tyst tvång kan tillämpa sin dolda effekt medan incidenten förblir aktiv.",
            "bullet3": "Utlös larm skapar avsiktligt både en nödincident och en vanlig larmutlösning.",
            "warning": "Se inte en lugn eller Avlarmad larmyta som bevis på att ingen Tvångsincident finns."
          },
          "comparison": {
            "title": "3. Tvång kontra SOS",
            "body": "Profilen uttrycker aktiveringens betydelse. Tvång prioriterar diskretion; SOS prioriterar synlig nödrespons. Båda profilerna kan paras med ett kompatibelt beteende, men kombinationen bör matcha det verkliga användningsfallet.",
            "bullet1": "Tvångsprofil: påtvingad interaktion, dold rapportering, betrodda mottagare, diskret gränssnitt som standard.",
            "bullet2": "SOS-profil: uttrycklig panik, synlig incident, nödaviseringar, valfri larmutlösning.",
            "bullet3": "Använd olika PIN-koder och tydligt märkta maskinvarukällor för de två profilerna.",
            "warning": "Konfigurera inte ett dolt Tvångsflöde så att det sänder synliga indikatorer som kan utsätta någon för större risk."
          },
          "behaviors": {
            "title": "4. Beteendelägen",
            "body": "Varje aktivering använder ett av fyra beteendelägen som ägs av backend.",
            "bullet1": "Tyst tvång: skapar en dold incident, skickar betrodda aviseringar och tillämpar den konfigurerade lugnt-utseende effekten.",
            "bullet2": "Högljudd panik: skapar en synlig nödincident och kan paras med sirener eller nödåtgärder.",
            "bullet3": "Endast incident: skapar och aviserar en incident utan att ändra det vanliga larmtillståndet.",
            "bullet4": "Utlös larm: skapar en incident och går in i den vanliga larmutlösningskedjan, inklusive dess reaktioner och larmaviseringar.",
            "warning": "Utlös larm kan ge både SOS- / Tvångsaviseringar och vanliga aviseringar om Larm utlöst. Testa båda vägarna."
          },
          "pins": {
            "title": "5. PIN-koder, standardvärden och utelåsning",
            "body": "Tvångsaktivering, SOS-aktivering och incidentkontroll använder separata PIN-inställningar. Råa PIN-värden visas aldrig av den här guiden, returneras aldrig av konfigurations-API:er och ingår aldrig i aviseringar och händelser.",
            "bullet1": "Den levererade Tvångs-PIN:en är 000000. Ändra den före verklig användning; stöd för Tvångs-PIN är aktiverat i standardkonfigurationen.",
            "bullet2": "Den levererade SOS-PIN:en är 111111. Stöd för SOS-PIN är inaktiverat från början.",
            "bullet3": "Den levererade PIN:en för incidentkontroll är 222222. Incidentkontroll är inaktiverad från början och kan inte aktivera SOS.",
            "bullet4": "Nöd-PIN-koder med standardvärde kräver ett uttryckligt testkvitterande när de behålls.",
            "bullet5": "Nödaktivering kan tillåtas under normal PIN-utelåsning enligt policy. Åtkomst till incidentkontroll under utelåsning är en separat inställning och är av som standard.",
            "bullet6": "Konfigurationsändringar och administratörsskyddad avslutning följer fortfarande Konfigurationslås och backend-auktorisering.",
            "warning": "Återanvänd aldrig en vanlig användar-PIN, Tvångs-PIN, SOS-PIN eller PIN för incidentkontroll."
          },
          "lifecycle": {
            "title": "6. Incidentens livscykel",
            "body": "En incident går genom tillstånden Aktiv, Kvitterad och Avslutad. Dessa tillstånd är oberoende av det vanliga larmtillståndet.",
            "bullet1": "Aktiv: nödsituationen är olöst och upprepning eller eskalering kan fortsätta.",
            "bullet2": "Kvitterad: en behörig person registrerar att incidenten har setts; incidenten är inte löst.",
            "bullet3": "Avslutad: incidenten är löst, upprepade aviseringar upphör och den som löste den registreras säkert.",
            "bullet4": "Upprepad aktivering medan en incident är aktiv uppdaterar den aktiva incidenten i stället för att skapa ett orelaterat vanligt larmtillstånd.",
            "bullet5": "Listan över senaste incidenter är en granskningsyta; granskning och larmhistorik förblir de bestående bevisytorna.",
            "warning": "Kvitterad betyder inte säker och betyder inte automatiskt Avslutad."
          },
          "notifications": {
            "title": "7. Aviseringar, upprepningar och eskalering",
            "body": "SOS / Tvång använder den vanliga aviseringsmotorn, inklusive språk per enhet, allvarlighetsbeteende, leveransbeteende, direkta enheter, grupper, mallar i Meddelanderedigeraren och Aviseringshistorik.",
            "bullet1": "Upprepning kan vara inaktiverad, fortsätta tills kvittering eller fortsätta tills avslut.",
            "bullet2": "Standardintervallet för upprepning är fem minuter; körningsvalideringen kräver minst 30 sekunder.",
            "bullet3": "Kvittering stoppar påminnelser när den policyn är aktiverad. Avslut stoppar alltid den aktiva incidentens upprepningar.",
            "bullet4": "Eskalering är valfri och inaktiverad som standard. Den körs bara medan incidenten förblir olöst efter den konfigurerade fördröjningen.",
            "bullet5": "Kvittering stoppar eskalering bara när eskaleringspolicyn uttryckligen säger det; avslut stoppar den.",
            "bullet6": "Aviseringshistorik registrerar försök per enhet som Godkänd, Misslyckades, Hoppades över, Väntar eller Avbruten utan att påstå att en människa tagit emot den.",
            "warning": "Välj bara betrodda mottagare. Nödmeddelanden kan avslöja att en incident eller en dold Tvångshändelse inträffat."
          },
          "incidentControl": {
            "title": "8. Kvittera och avsluta",
            "body": "Kontroller i panelen och Smart larmkort använder backend-auktoriseringsflaggor. Beroende på policy kan en åtgärd vara tillgänglig direkt, kräva en PIN för incidentkontroll eller kräva en administratörs-PIN.",
            "bullet1": "Kvittera registrerar att någon såg incidenten och kan stoppa påminnelser när det är konfigurerat.",
            "bullet2": "Avsluta löser incidenten, stoppar upprepade aviseringar och registrerar vem som löste den.",
            "bullet3": "Kräv administratör för att avsluta är aktiverat som standard.",
            "bullet4": "Den valfria PIN:en för incidentkontroll kan konfigureras för kvittera, avsluta eller kvittera-sedan-avsluta.",
            "bullet5": "Inmatning av PIN för incidentkontroll fungerar bara medan en SOS- / Tvångsincident är aktiv och utlöser inte SOS själv.",
            "warning": "Avsluta inte en incident bara för att tysta aviseringar. Bekräfta först att nödsituationen är löst."
          },
          "sources": {
            "title": "9. Nödkällor",
            "body": "Dedikerade källposter kan identifiera en hanterad sensor eller maskinvarusignal som Tvång eller SOS och välja dess beteende. Källor kan matas av vägar via RF Bridge, MQTT, Home Assistant, ESPHome eller hanterade sensorer som stöds.",
            "bullet1": "Endast nödläge utesluter källan från normalt larmdeltagande.",
            "bullet2": "Även larmsensor låter källan förbli berättigad för normal lägesutvärdering såväl som nödaktivering.",
            "bullet3": "Inaktiverade, saknade, okända eller ogiltiga källor får ingen nödbehörighet.",
            "bullet4": "En retained MQTT-skanning eller okänd behörighet avvisas av sin egen säkerhetsväg och blir inte ett nöd-PIN-försök.",
            "warning": "Använd Endast nödläge för dedikerade panik- eller dolda ingångar om inte normalt intrångsbeteende uttryckligen krävs."
          },
          "smartCard": {
            "title": "10. Konfiguration av Smart larmkort",
            "body": "Inställningarna för Larmkort styr incidentsynlighet, valfria åtgärder, en synlig SOS-knapp med håll nedtryckt och dolda gester. Det är presentations- och inmatningskontroller; backend validerar fortfarande varje förfrågan.",
            "bullet1": "Synliga SOS-incidenter är på som standard; diskreta Tvångsincidenter är dolda som standard.",
            "bullet2": "Kontrollerna Kvittera och Avsluta är på som standard men visas bara när incidenten och backend-policyn tillåter dem.",
            "bullet3": "Den synliga SOS-knappen är av som standard. När den är aktiverad använder den ett bekräftat hållande med tre sekunder som standard.",
            "bullet4": "Dolda nödåtgärder är av som standard och kan använda ett hållande i övre vänstra, övre högra, nedre vänstra eller nedre högra hörnet, hålla Larma av eller hålla en vald PIN-knapp.",
            "bullet5": "Dolda hållanden är som standard tre sekunder och kan kräva ett bekräftelsesteg.",
            "bullet6": "PIN-skyddade kontroller med åtgärder förblir underkastade aktuellt incidenttillstånd och auktorisering när de används senare.",
            "warning": "Dolda gester är inte säkerhet genom obskuritet. Testa risken för oavsiktlig aktivering på varje telefon- och surfplattelayout."
          },
          "hardware": {
            "title": "11. ESPHome och maskinvarupaneler",
            "body": "Hanterade ESPHome-paneler och andra konfigurerade integrationer kan skicka en SOS- / Tvångsavsikt via RUBISE:s vanliga nödkedja. Panelen levererar en avsikt; RUBISE äger identitet, auktorisering, beteende, incidentskapande och aviseringsdirigering.",
            "bullet1": "Lägg inte riktiga PIN-koder, taggar eller behörighetshemligheter i genererad YAML, MQTT-topics, loggar eller knappetiketter.",
            "bullet2": "Använd distinkta kontroller och avsiktligt hållbeteende för SOS-, Tvångs-, kvitterings- och avslutsåtgärder.",
            "bullet3": "Bekräfta beteende vid offline, återanslutning, dubbla tryck och otillgänglig tjänst innan du förlitar dig på maskinvaran.",
            "bullet4": "En lyckad indikator på maskinvaran måste spegla backend-resultatet, inte bara ett lokalt knapptryck.",
            "example": "En panikknapp på väggen skickar en SOS-avsikt. RUBISE skapar incidenten och returnerar det godkända eller avvisade resultatet via den hanterade panelvägen."
          },
          "events": {
            "title": "12. Home Assistant-händelser",
            "body": "Avancerade automationer kan lyssna på sanerade livscykelhändelser utan att ta emot PIN-koder eller behörighetshemligheter.",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "Automationer får inte anta att en händelse har granskats av en människa. Lägg till uttryckliga villkor, undvik loopar och bevara skillnaden mellan Kvitterad och Avslutad."
          },
          "uses": {
            "title": "13. Rekommenderade användningar",
            "body": "Använd nödprofiler bara i situationer där en bestående incident och en avsiktlig responsväg är värdefulla.",
            "bullet1": "Dold rapportering av påtvingad avlarmning med en unik Tvångs-PIN och betrodda privata mottagare.",
            "bullet2": "En avsiktlig panikknapp som skapar en synlig SOS-incident.",
            "bullet3": "En medicinsk eller hjälpknapp som använder Endast incident när normal larmutlösning är olämplig.",
            "bullet4": "En nödingång som avsiktligt utlöser sirener och det vanliga larmet via Utlös larm.",
            "bullet5": "En hanterad väggpanel med uttryckliga kontroller för kvittera och avsluta för behöriga hjälpare."
          },
          "unsafeUses": {
            "title": "14. Osäkra användningar att undvika",
            "body": "Nödbeteende bör inte kopplas till rutinmässiga, bullriga eller tvetydiga kontroller.",
            "bullet1": "Använd inte en lättgissad standard-PIN utanför kontrollerad testning.",
            "bullet2": "Skicka inte dolda Tvångsaviseringar till obetrodda, delade eller framträdande visade enheter.",
            "bullet3": "Använd inte vanliga rörelsesensorer som panikingångar utan stark filtrering och ett tydligt skäl.",
            "bullet4": "Låt inte ett enda oavsiktligt tryck skapa en nödsituation; använd avsiktliga hållanden eller skyddad maskinvara.",
            "bullet5": "Anta inte att kvittering löser faran eller att godkännande av en avisering bevisar att en person såg den.",
            "bullet6": "Skapa inte Home Assistant-automationer som avslutar incidenter automatiskt utan en verifierad säkerhetsprocess."
          },
          "setup": {
            "title": "15. Fullständig konfigurationsguide",
            "body": "Bygg nödflödet inifrån och ut med aviseringsleverans först och testa sedan varje lager medan alla berörda vet att det är ett test.",
            "bullet1": "Lägg till och testa betrodda Aviseringsenheter, grupper, språk och leveransbeteende.",
            "bullet2": "Aktivera SOS / Tvång och välj separata standardbeteenden för Tvång och SOS.",
            "bullet3": "Ändra varje nöd-PIN du planerar att använda; låt oanvända PIN-typer vara inaktiverade.",
            "bullet4": "Välj stoppolicyer för upprepning och eskalering och verifiera deras mål.",
            "bullet5": "Konfigurera policy för incidentkontroll och administratörsavslut avsiktligt.",
            "bullet6": "Lägg till dedikerade nödkällor och avgör mellan Endast nödläge och Även larmsensor.",
            "bullet7": "Konfigurera synlighet, kontroller, hållanden och dolda gester för Smart larmkort vid behov.",
            "bullet8": "Konfigurera och validera ESPHome- eller maskinvaruavsikter utan att bädda in hemligheter.",
            "bullet9": "Skicka leveranstester och skapa, kvittera och avsluta sedan en markerad testincident.",
            "bullet10": "Granska Aviseringshistorik, Larmhistorik och Granskningsloggen för konfiguration innan du förklarar flödet redo.",
            "warning": "Berätta för varje mottagare före tester. Högljudd panik och Utlös larm kan aktivera riktiga hushållsreaktioner."
          },
          "testing": {
            "title": "16. Handledning för säker testning",
            "body": "Börja med aviseringar och Endast incident innan du testar synlig panik eller en vanlig larmutlösning.",
            "bullet1": "Bekräfta att larmet är Avlarmat och att en pålitlig administratörsbehörighet finns tillgänglig.",
            "bullet2": "Använd panelens leveranstest och verifiera varje avsedd enhet i Aviseringshistorik.",
            "bullet3": "Skapa ett test med Endast incident, verifiera Aktiv, kvittera den, verifiera Kvitterad och avsluta den sedan.",
            "bullet4": "Testa upprepa-tills-kvitterad och upprepa-tills-avslutad med ett kort säkert intervall och återställ sedan det avsedda intervallet.",
            "bullet5": "Testa en maskinvaru- eller kortkälla i taget och verifiera dess profil, beteende, källetikett och incidentsynlighet.",
            "bullet6": "Testa först därefter Tyst tvång, Högljudd panik eller Utlös larm med kontrollerade sirener och reaktioner.",
            "warning": "Genomför aldrig ett oannonserat Tvångs- eller paniktest. Nödmottagare kan agera som om incidenten vore verklig."
          },
          "edgeCases": {
            "title": "17. Gränsfall",
            "body": "Nödhantering förblir försiktig när konfiguration, identitet, tillstånd eller leverans är ofullständig.",
            "bullet1": "Kvittering kan stoppa påminnelser men lämnar incidenten olöst.",
            "bullet2": "Eskalering kan fortsätta efter kvittering om inte dess alternativ stoppa-vid-kvittering är aktiverat.",
            "bullet3": "Ett fel i aviseringstjänsten raderar eller avslutar inte incidenten.",
            "bullet4": "Utlös larm kan generera både nödaviseringar och vanliga aviseringar om Larm utlöst.",
            "bullet5": "Diskreta Tvångsincidenter döljs av kortet om de inte uttryckligen aktiveras, men förblir aktiva i backend.",
            "bullet6": "En inaktiverad PIN för incidentkontroll kan inte kvittera eller avsluta från den vanliga knappsatsen.",
            "bullet7": "Åtkomst till incidentkontroll under normal utelåsning nekas om den inte aktiverats separat.",
            "bullet8": "Att rensa senaste poster i gränssnittet raderar inte granskning eller larmhistorik som bevis.",
            "bullet9": "Dubbel eller upprepad aktivering uppdaterar det aktiva nödsammanhanget i stället för att auktorisera orelaterade åtgärder.",
            "bullet10": "Konfigurationslås skyddar inställningsändringar men ersätter inte nödauktorisering vid körning."
          },
          "troubleshooting": {
            "title": "18. Felsökning",
            "body": "Spåra flödet i ordning: global aktivering, källa eller PIN, valt beteende, aktiv incident, måluppslag, leverans per enhet och auktorisering av incidentkontroll.",
            "bullet1": "Ingen incident: bekräfta att SOS / Tvång, PIN-koden eller källan och dess profil är aktiverade.",
            "bullet2": "Incident men inget telefonmeddelande: granska konfigurerade mål, Aviseringsenheter och Aviseringshistorik.",
            "bullet3": "Tvång syns inte på kortet: diskreta incidenter är dolda som standard; granska kortets visningsinställning på ett säkert sätt.",
            "bullet4": "Kvittera eller Avsluta saknas: granska kortets synlighet samt backend-policyn can_acknowledge och can_clear.",
            "bullet5": "Admin-PIN efterfrågas: avslut är administratörsskyddat som standard.",
            "bullet6": "Upprepning fortsätter efter kvittering: upprepning kan vara konfigurerad tills avslut, eller så kan stoppa-vid-kvittering vara av.",
            "bullet7": "Eskaleringshändelse saknas: verifiera att eskalering är aktiverad, att fördröjningen löpt ut, att incidenten förblev olöst och att händelseutskick är aktiverat.",
            "bullet8": "Maskinvarutryck avvisat: granska den hanterade panelens resultat och backend-loggar; lita inte enbart på en lokal LED."
          },
          "security": {
            "title": "19. Säkerhets- och integritetsgränser",
            "body": "RUBISE håller nödauktorisering och incidenttillstånd i backend. Den här guiden och dess live-sammanfattning är skrivskyddade och visar aldrig konfigurerade PIN-koder, råa taggar, behörighetsalias, åtgärdstoken eller aviseringsbehörigheter.",
            "bullet1": "PIN-koder verifieras via skyddade backend-vägar och returneras inte till panelen.",
            "bullet2": "Aviseringar och händelser innehåller sanerat sammanhang, inte råa behörigheter.",
            "bullet3": "Incident- och granskningsposter identifierar säkra aktörer och källor där det är möjligt utan att exponera hemligheter.",
            "bullet4": "Bara behöriga konfigurationsanvändare bör ha åtkomst till nödinställningar, live-incidentdetaljer och leveransmål.",
            "bullet5": "Granska säkerhetskopior, diagnostik, MQTT-, ESPHome- och automationsutdata innan du delar dem utanför hushållet.",
            "warning": "SOS / Tvång är ett lokalt säkerhetshjälpmedel, inte en övervakad nödtjänst. Bekräfta hur riktig hjälp kontaktas där du befinner dig."
          }
        }
      },
      "recipes": {
        "related": {
          "modes": "Öppna Lägen",
          "sensors": "Öppna Sensorer",
          "alarmHistory": "Öppna Larmhistorik",
          "alarmScheduler": "Öppna Larmschemaläggaren",
          "alarmReactions": "Öppna Larmreaktioner",
          "actionSchedules": "Öppna Åtgärdsscheman",
          "smartArm": "Öppna Smarta påslagsutlösare",
          "vacationSchedules": "Öppna Semesterscheman",
          "notificationHistory": "Öppna Aviseringshistorik",
          "phoneDeparture": "Öppna konfiguration av Telefonavresa",
          "tags": "Öppna Taggar"
        },
        "title": "Hjälp för Recept",
        "snapshot": {
          "current": "Aktuell vy",
          "reactions": "Aktiverade reaktioner",
          "alarmSchedules": "Aktiverade larmscheman",
          "smartArm": "Aktiverade regler för Smart påslag",
          "actionSchedules": "Aktiverade åtgärdsscheman",
          "vacationSchedules": "Aktiverade semesterscheman"
        },
        "snapshotTabs": {
          "action_schedules": "Åtgärdsscheman",
          "vacation_schedules": "Semesterscheman",
          "alarm_scheduler": "Larmschemaläggare",
          "reactions": "Larmreaktioner",
          "smart_arm": "Smarta påslagsutlösare",
          "tags": "Taggar"
        },
        "openAria": "Öppna hjälp för Recept",
        "sections": {
          "overview": {
            "title": "1. Vad Recept gör",
            "bullet3": "Larmreaktioner kör åtgärder när valda larmlivscykeltillstånd inträffar.",
            "bullet1": "Larmschemaläggaren begär en påslags- eller valfri avlarmningsåtgärd vid en konfigurerad tid.",
            "bullet4": "Åtgärds- och Semesterscheman kör registrerade Home Assistant-åtgärder eller säkra kompatibilitetshändelser.",
            "bullet2": "Smarta påslagsutlösare begär påslag efter att en sensor- eller närvaroregel passerat sina skydd.",
            "body": "Recept ger vanlig larminriktad orkestrering utan att kräva en separat Home Assistant-automation för varje rutin."
          },
          "actionSchedules": {
            "title": "9. Åtgärdsscheman",
            "bullet2": "Slutåtgärder över natten körs följande dag.",
            "warning": "Test kör de konfigurerade åtgärderna mot riktiga Home Assistant-mål.",
            "bullet3": "Bara konfigurerade slutåtgärder körs; RUBISE drar inte slutsatser om hur varje tjänsteanrop ska vändas.",
            "bullet1": "Namn, aktiverat tillstånd, veckodagar, start- och sluttid och valfri larmlägesgräns styr berättigandet.",
            "body": "Åtgärdsscheman kör en startåtgärdslista vid en fast tid och kan köra slutåtgärder i slutet av ett tidsintervall."
          },
          "troubleshooting": {
            "title": "17. Felsökning",
            "bullet5": "Dubbel åtgärd: leta efter överlappande Recept och Home Assistant-automationer.",
            "bullet1": "Ingen nästa körning: kontrollera aktiverat tillstånd, veckodagar, tid och schemaläggarens status.",
            "bullet4": "Fel lokal tid: kontrollera Home Assistants tidszon och panelens inställning för klockvisning.",
            "bullet3": "Åtgärden misslyckades: bekräfta att målet fortfarande finns och att tjänste- eller händelsedata är giltiga.",
            "bullet2": "Blockerat påslag: kontrollera aktuellt larmtillstånd, lägestillgänglighet, PIN-policy, sensorer och villkor.",
            "body": "När ett recept inte körs, spåra dess sparade aktivering, schema eller utlösare, körningsskydd, måluppslag och senaste resultat i den ordningen."
          },
          "scheduleConcepts": {
            "title": "4. Schemakoncept",
            "bullet3": "Lägesgränser kontrolleras vid körningstillfället.",
            "bullet1": "Inställningarna aktiverad och veckodagar måste båda tillåta en körning.",
            "warning": "Kontrollera Home Assistants tidszon innan du förlitar dig på oövervakade scheman.",
            "bullet4": "Missade körningar under en omstart eller ett avbrott spelas inte upp automatiskt.",
            "bullet2": "Ett intervall över natten startar på den valda dagen och slutar följande morgon.",
            "body": "Scheman använder Home Assistants lokala tid. Lagrade tider förblir i 24-timmarsform även när panelen visar en 12-timmarsklocka."
          },
          "vacationSchedules": {
            "title": "10. Semesterscheman",
            "bullet3": "Start- och slutåtgärder förblir uttryckliga, även över nattfönster.",
            "warning": "Inaktivera eller rensa Manuellt på när en tillfällig åsidosättning inte längre behövs.",
            "bullet2": "Bara läget Semester kan krävas när rutinen inte får köras i andra larmlägen.",
            "bullet1": "Manuellt på är en avsiktlig åsidosättning och är skild från det beräknade schemafönstret.",
            "body": "Semesterscheman ger datumliknande återkommande fönster för rutiner som bara ska köras under valda dagar och tider."
          },
          "examples": {
            "title": "13. Praktiska exempel",
            "bullet1": "Larma borta varje vardagskväll med en post i Larmschemaläggaren.",
            "bullet2": "Begär Larma borta efter att en stabil sensor för sista utgång stängts med Smart påslag.",
            "bullet4": "Kör en belysningsscen vid fasta tider som liknar solnedgång med ett Åtgärdsschema.",
            "bullet3": "Slå på valda lampor när larmet blir Utlöst med en Larmreaktion.",
            "bullet5": "Använd ett Semesterschema för rutiner som får huset att se bebott ut medan läget Semester är aktivt.",
            "body": "Börja med en snäv rutin, verifiera den och lägg först därefter till fler villkor eller mottagare."
          },
          "statusResults": {
            "title": "12. Status och resultat",
            "bullet1": "Inaktiverad betyder att den sparade regeln finns kvar men inte kan köras.",
            "bullet2": "Blockerad eller överhoppad förklarar varför ingen begärd åtgärd tillämpades.",
            "bullet4": "Använd Larm- och Aviseringshistorik för relaterade bevis om livscykel och leverans.",
            "bullet3": "Ett lyckat åtgärdsresultat betyder att den konfigurerade kedjan godkände begäran; granska målets Home Assistant-tillstånd för dess slutliga läge.",
            "body": "Receptrader visar sparad aktivering och körningsfakta som nästa körning, senaste körning, senaste resultat, väntande fördröjning, redo, blockerad, överhoppad eller inaktiverad."
          },
          "safeTesting": {
            "title": "16. Säkert testflöde",
            "bullet2": "Använd torrkörningstester där de finns och läs varje hinder.",
            "bullet1": "Håll receptet inaktiverat medan du kontrollerar fält och mål.",
            "bullet4": "Verifiera tid över natten, tidszon, lägesgränser och beteende vid omstart.",
            "bullet5": "Aktivera det slutliga receptet först när dess resultat och historik är begripliga.",
            "bullet3": "För tester med riktiga åtgärder, välj ett ofarligt mål och följ Home Assistants tillstånd och loggar.",
            "body": "Testa nya rutiner i ett kontrollerat fönster med ett observerbart mål innan du aktiverar oövervakad körning."
          },
          "actions": {
            "title": "3. Åtgärdstyper och säkerhet",
            "bullet1": "Föredra registrerade mål eftersom RUBISE kan validera och beskriva dem tydligt.",
            "bullet2": "Manuella entitets-ID:n är för mål som inte finns i listan och måste matcha Home Assistant exakt.",
            "warning": "Ett manuellt åtgärdstest kan växla en riktig enhet, köra ett skript eller skicka en riktig händelse.",
            "bullet3": "Egna händelsedata måste vara giltig JSON och bör inte innehålla PIN-koder, token eller behörigheter.",
            "body": "Receptåtgärder kan styra ett registrerat Home Assistant-mål, anropa en tjänst som stöds, aktivera en scen eller ett skript eller skicka en egen händelse."
          },
          "phoneDeparture": {
            "title": "7. Påslag vid telefonavresa",
            "bullet3": "Live-kartan är endast diagnostik och avgör aldrig om larmet får slås på.",
            "bullet2": "Aviseringsdirigering, aktualitet, beredskap för hemmazonen och villkor för Larma inte på måste passera.",
            "warning": "Uppdatering av Companion-plats sker efter bästa förmåga. Inaktuella eller otillgängliga närvarodata blockerar säkert.",
            "body": "Profiler för Telefonavresa använder tillståndet för en Home Assistant-person eller enhetsspårare som auktoritet för övergångar mellan Hemma och Borta.",
            "bullet1": "Profiler kan övervaka, skicka en fråga om Snabbpåslag eller begära automatiskt påslag efter en respitperiod.",
            "bullet4": "Telefonavresa larmar aldrig av och kan inte ändra ett larm som redan är påslaget, väntar, slår på, är utlöst, okänt eller otillgängligt."
          },
          "haAutomations": {
            "title": "2. Recept och Home Assistant-automationer",
            "bullet1": "Använd Recept när de synliga fälten beskriver hela rutinen.",
            "warning": "Undvik att köra samma rutin i båda systemen om inte dubbel körning är avsiktlig.",
            "body": "Recept är underhållna genvägar för vanliga larmrutiner. De ersätter inte Home Assistant-automationer.",
            "bullet2": "Använd Home Assistant-automationer för komplex förgrening, mallar, numeriska tröskelvärden, nya försök, långa åtgärdskedjor eller integrationer som inte finns här."
          },
          "tests": {
            "title": "11. Test och beteende vid manuell körning",
            "body": "Test betyder inte samma sak i varje del av Recept.",
            "bullet2": "Test av Larmschemaläggaren följer den vanliga larmkedjan och kan ändra larmtillståndet.",
            "bullet3": "Test av Larmreaktion, Åtgärdsschema och Semesterschema kör riktiga konfigurerade åtgärder.",
            "bullet1": "Test av Smart påslag-regler och beredskap eller simulering för Telefonavresa är torrkörningar och slår inte på larmet.",
            "warning": "Identifiera varje mål före testning och se till att sirener, lås, dörrar, belysning och hushållsmedlemmar är förberedda."
          },
          "limits": {
            "title": "18. Gränser och avancerad vägledning",
            "bullet2": "De spelar inte upp missade scheman efter driftstopp.",
            "bullet4": "Flytta avancerad logik till Home Assistant-automationer och behåll en tydlig ägare för varje rutin.",
            "body": "Recept föredrar synliga, förutsägbara rutiner framför ett allmänt automationsspråk.",
            "bullet1": "De ger inga godtyckliga mallar, loopar, förgreningsdiagram eller garanterade nya försök.",
            "bullet3": "De drar inga slutsatser om ägande, vänder inte åtgärder och går inte förbi larmets auktorisering och säkerhetskontroller."
          },
          "connections": {
            "title": "14. Kopplingar till resten av RUBISE",
            "bullet1": "Lägesetiketter och tillgänglighet kommer från Lägen.",
            "bullet2": "Källor för Smart påslag kommer från hanterade Sensorer och deras aktuella tillstånd.",
            "bullet3": "Utfall och frågor för Telefonavresa använder konfigurerade aviseringsenheter och grupper.",
            "bullet4": "Larmhistorik förklarar tillståndsövergångar; Aviseringshistorik förklarar sändningsförsök och kvittenser.",
            "body": "Recept återanvänder befintliga Lägen, Sensorer, Användare, Aviseringar, åtgärdsmål, historik och den kanoniska larmkedjan."
          },
          "smartArm": {
            "bullet2": "Smart påslag är endast för påslag och larmar aldrig av.",
            "bullet1": "Mallar är startpunkter; granska varje genererat fält.",
            "bullet3": "En väntande fördröjning avbryts när regeln inte längre uppfylls.",
            "warning": "Använd stabila avsiktliga källor, inte sensorer som ofta fladdrar eller aktiveras av misstag.",
            "bullet4": "Testutvärderaren är en torrkörning och rapporterar om regeln skulle begära påslag.",
            "body": "Smart påslag observerar en konfigurerad hanterad sensor och kan begära ett påslagsläge efter att dess utlösare, fördröjning, schema, PIN-policy, villkor och väntetid passerat.",
            "title": "6. Smarta påslagsutlösare"
          },
          "edgeCases": {
            "bullet3": "Omstarter spelar inte upp missade tidsanrop.",
            "bullet1": "Borttagna eller otillgängliga entiteter blockerar eller misslyckas med sin åtgärd i stället för att gissas.",
            "bullet2": "Överlappande scheman kan båda köras om inte deras lägesgränser eller tider förhindrar det.",
            "bullet5": "Dubbla anrop skyddas där det är möjligt, men oberoende recept förblir oberoende.",
            "body": "Körningskontroller är avsiktligt försiktiga när konfiguration eller Home Assistant-tillstånd ändras oväntat.",
            "bullet4": "Den globala påslagsspärren avvisar varje påslagsbegäran om inte aktuellt larmtillstånd är Avlarmat.",
            "title": "15. Gränsfall"
          },
          "alarmReactions": {
            "bullet2": "Åtgärder körs i ordning via den gemensamma åtgärdsexekveraren.",
            "bullet1": "Etiketten förklarar rutinen; valda tillståndsbrickor definierar när den körs.",
            "warning": "Förhindra loopar när en reaktionsåtgärd kan ge en annan vald livscykelhändelse.",
            "bullet3": "En reaktion ändrar inte direkt larmtillståndet om inte dess konfigurerade åtgärd uttryckligen anropar en larmtjänst.",
            "body": "Larmreaktioner kör sin åtgärdslista när larmet går in i ett av de valda livscykeltillstånden, inklusive påslaget, avlarmat, utlöst, väntar eller konfigurerade SOS-tillstånd.",
            "title": "8. Larmreaktioner"
          },
          "alarmScheduler": {
            "warning": "Att testa en post i Larmschemaläggaren kan slå på eller av det riktiga larmet.",
            "bullet2": "Schemalagd avlarmning är avsiktligt frivillig eftersom den minskar säkerheten.",
            "bullet3": "Normal lägestillgänglighet, sensorkontroller, auktorisering och skydd för aktuellt tillstånd gäller fortfarande.",
            "bullet1": "Namn, aktiverat tillstånd, åtgärd, tid, veckodagar, PIN-policy, väntetid och valfria åtgärder vid lyckat resultat definierar varje post.",
            "body": "Larmschemaläggaren skickar begäran Larma hemma, Borta, Natt, Semester, Anpassad förbikoppling eller en uttryckligen tillåten Larma av via den vanliga larmkedjan.",
            "title": "5. Larmschemaläggaren"
          },
          "tags": {
            "title": "19. Taggar",
            "body": "En tagg är ett klistermärke eller en utskriven kod som larmar, larmar av eller kör åtgärder när någon skannar den med en telefon eller en larmpanel.",
            "bullet1": "En tagg bevisar aldrig vem som skannade den. Att larma och larma av kräver fortfarande en PIN-kod, en personlig tagg eller personens egen telefon.",
            "bullet2": "Välj för varje tagg om vem som helst får köra dess åtgärder på en larmpanel eller om panelen först ska fråga vem det är.",
            "bullet3": "Om larmet nekar begäran körs inte heller taggens andra åtgärder.",
            "bullet4": "Ersätt en borttappad tagg här. Det gamla klistermärket eller den gamla etiketten slutar fungera när du sparar.",
            "warning": "Den som ser en utskriven kod kan kopiera den. Låt panelen fråga vem det är för lås, garageportar och grindar."
          }
        },
        "intro": "Förstå RUBISE:s larminriktade scheman och åtgärder, välj rätt verktyg och testa ändringar utan överraskningar.",
        "safetyNote": "Vissa receptester utför riktiga åtgärder och tester av Larmschemaläggaren kan ändra larmtillståndet. Läs testavsnittet innan du använder Test."
      },
      "devices": {
        "related": {
          "mqtt": "Öppna MQTT-hanteraren",
          "rfBridge": "Öppna RF Bridge",
          "sensors": "Öppna Sensorer",
          "recipes": "Öppna Recept",
          "esphome": "Öppna ESPHome-hanteraren",
          "alarmSensors": "Öppna Larmsensorer",
          "alarmActions": "Öppna Larmåtgärder",
          "eventSources": "Öppna Händelsekällor",
          "sensorAlerts": "Öppna Sensoraviseringar",
          "notifications": "Öppna Aviseringar",
          "notificationDevices": "Öppna Aviseringsenheter"
        },
        "title": "Hjälp för Enheter",
        "snapshotTabs": {
          "inputs": "Larmsensorer",
          "outputs": "Larmåtgärder",
          "events": "Händelsekällor",
          "mobile": "Aviseringsenheter"
        },
        "sections": {
          "alarmSensors": {
            "title": "4. Larmsensorer",
            "bullet1": "Skapa ny sensor ger entiteten ett nytt hanterat sensor-ID och visningsnamn.",
            "bullet3": "Välj sensortyp utifrån fysiskt beteende, inte bara utifrån entitetens namn.",
            "bullet5": "Verifiera aktiverat tillstånd, kopplingar och källägande under Sensorer efter anslutningen.",
            "bullet4": "Använd endast avisering när aktivitet ska stödja Sensoraviseringar utan att utlösa det påslagna larmet.",
            "example": "För binary_sensor.front_door: skapa en Dörrsensor, tilldela den till Ingång och testa övergångar från stängd till öppen medan larmet är avlarmat.",
            "bullet2": "Länka till befintlig sensor kopplar entiteten till en hanterad post som redan representerar samma fysiska källa.",
            "warning": "Anslut inte samma fysiska kontakt via flera live-källor om inte dubbla händelser hanteras avsiktligt.",
            "body": "Att ansluta en extern binary_sensor skapar eller länkar en hanterad RUBISE-sensor med en ha_entity_state-koppling. Kopplingen omvandlar tillståndsändringar i Home Assistant till normaliserad aktivitet för zoner, lägen, historik och Sensoraviseringar."
          },
          "alarmActions": {
            "title": "5. Larmåtgärder",
            "bullet1": "Lampor och brytare stöder vanligtvis slå på, slå av och växla.",
            "bullet4": "Åtgärder för upplåsning och siren markeras som riskfyllda och kan kräva bekräftelse.",
            "bullet3": "Sirener kan exponera ton, varaktighet och volym; att aktivera en är ett riktigt test med stor effekt.",
            "example": "Registrera en hallampa och använd sedan en Larmreaktion i Recept för att slå på den bara när Utlöst inträffar.",
            "warning": "Teståtgärden kan anropa den riktiga Home Assistant-tjänsten. Varna de boende och välj ett ofarligt tillstånd före testet.",
            "bullet5": "En manuell tjänsteåterfallsväg är avancerad, kanske inte går att testa och måste använda en exakt domän, tjänst och entitets-ID.",
            "bullet2": "Skript körs, scener aktiveras, knappar trycks, lås låses eller låses upp, och skydd öppnas, stängs eller stoppas när det stöds.",
            "body": "Larmåtgärder registrerar mål som Recept kan styra efter larmhändelser eller scheman. Funktionsupptäckten begränsar varje mål till åtgärder som stöds av dess Home Assistant-domän och funktionsflaggor."
          },
          "eventSources": {
            "title": "6. Händelsekällor",
            "example": "Mappa event.doorbell till en hanterad Dörrklockssensor och godkänn bara händelsetypen tryck.",
            "bullet1": "Länka varje källa till en befintlig hanterad sensor eller skapa en tydligt namngiven målsensor.",
            "bullet4": "Inaktiva mappningar kan skapa en separat normaliserad inaktiv händelse när källan levererar en.",
            "bullet3": "För bushändelser krävs det mappade sensor-ID:t; saknade eller okända mål kasseras säkert.",
            "bullet2": "För händelseentiteter, välj de godkända händelsetyperna när bara vissa tryck eller gester ska räknas.",
            "warning": "Layouten på händelsepayloads tillhör källintegrationen och kan ändras. Testa efter att du uppdaterat den integrationen.",
            "body2": "En manuell extern händelsekälla lyssnar på exakt ett Home Assistant-bushändelsenamn och mappar valda payloadfält till sensor-ID, namn, typ, tillstånd och tidsstämpel.",
            "body": "En händelseentitet i Home Assistant representerar en engångshändelse, till exempel ett knapptryck eller en dörrklockshändelse. RUBISE upptäcker ändringen av dess tidsstämpel och kan valfritt filtrera attributet event_type innan normaliserad sensoraktivitet skapas."
          },
          "troubleshooting": {
            "title": "15. Felsökning",
            "bullet3": "Ingång inaktiv: bekräfta att entiteten ändrar tillstånd och att den hanterade sensorn och kopplingen är aktiverade.",
            "bullet2": "Fel källgrupp: granska den hanterade sensorns ursprung och koppling under Sensorer eller i dess källhanterare.",
            "bullet5": "Händelse ignorerad: bekräfta det exakta händelsenamnet, händelsetypsfiltret, mappningen av sensor-ID och payloadfälten.",
            "bullet4": "Åtgärd otillgänglig: granska funktionsregistret, funktionsflaggor, entitetens tillgänglighet och den exakta tjänsten.",
            "body": "Följ kedjan från den ägande integrationen till Home Assistants tillstånd, RUBISE:s upptäckt, sparad koppling, policy och slutlig åtgärd.",
            "bullet1": "Entitet saknas: uppdatera, bekräfta att den finns i Home Assistant och kontrollera att dess domän stöds av den aktuella upptäcktsvyn.",
            "bullet6": "Avisering saknas: testa den slutliga enheten under Aviseringar och granska Aviseringshistorik efter Godkänd, Misslyckades eller Hoppades över.",
            "bullet7": "Inaktuell vy: granska synkroniseringsstatus och lös eventuell synlig osparad ändring eller konflikt."
          },
          "overview": {
            "title": "1. Vad Enheter gör",
            "bullet2": "Larmåtgärder registrerar styrbara Home Assistant-entiteter för Recept.",
            "bullet1": "Larmsensorer kopplar aktivitetsingångar till den hanterade sensorkedjan.",
            "bullet3": "Händelsekällor översätter engångshändelser i Home Assistant till hanterad sensoraktivitet.",
            "bullet4": "Aviseringsenheter registrerar mobila notify-tjänster, manuella notify-tjänster eller egna Home Assistant-händelsemål.",
            "example": "En dörrkontakt kan upptäckas här, anslutas som Larmsensor, tilldelas en zon och sedan utvärderas av aktiverade påslagslägen.",
            "body": "Enheter upptäcker kompatibla entiteter som redan finns i Home Assistant och hjälper till att ansluta dem till RUBISE. Det ersätter inte integrationen som äger den fysiska enheten.",
            "body2": "Efter introduktionen hanterar du larmsensorposter under Sensorer, åtgärder under Recept, aviseringsdirigering under Aviseringar och källspecifik maskinvara i MQTT-hanteraren, RF Bridge eller ESPHome-hanteraren."
          },
          "notificationDevices": {
            "title": "7. Aviseringsenheter",
            "bullet3": "Mål för notify-entiteter anropar en upptäckt notify.*-entitet via den stödda notify-åtgärdsvägen. De är användbara för integrationer som exponerar entiteter i stället för enskilda tjänster.",
            "bullet5": "Händelseutgångar skickar en konfigurerad Home Assistant-händelse med ett avgränsat, versionerat kuvert för automationer och externa bryggor; de är inte pushenheter.",
            "warning": "Att Home Assistant godkänner ett notify-tjänsteanrop bevisar inte att en telefon visade eller att en person läste meddelandet. För andra måltyper bekräftar godkännande likaså bara att Home Assistant godkände tjänste-, åtgärds- eller händelseförfrågan.",
            "bullet1": "Mål för Mobilapp använder notify.mobile_app_*-tjänster och kan stödja åtgärder, plattformens leveransbeteende och Companion-kvittenshändelser.",
            "bullet4": "Mål för äldre notify-tjänster bevarar kompatibiliteten med installerade notify-tjänster som inte kan representeras som en notify-entitet.",
            "bullet2": "Mål för HTML5-webbläsarpush använder Home Assistants HTML5 notify-tjänst. Webbläsarens och behörighetens tillstånd påverkar leveransen; kvittenser enbart för Companion och mobila åtgärder är otillgängliga.",
            "example": "Upptäck en Companion-telefon, ett HTML5-webbläsarmål eller en notify-entitet här; konfigurera och testa målet och öppna sedan Aviseringar bara när du behöver grupper, händelsevägar, mallar eller Historik.",
            "body": "Aviseringsenheter registrerar leveransmål med en gemensam RUBISE-modell. Mål som stöds är Mobilapp-tjänster i Companion-appen, HTML5-webbläsarpush, notify-entiteter, äldre notify-tjänster och Home Assistant Händelseutgångar. Registrering lägger inte automatiskt till ett mål i varje aviseringsregel.",
            "bullet8": "Använd målets testflöde och granska dess transport, gällande policy och kvittensresultat innan du förlitar dig på larm-, SOS- eller Sensoraviseringsdirigering.",
            "bullet7": "Konfigurera varje mål här: aktivering, språk, standard- och allvarlighetsbeteende, volymåsidosättning, kvittenser, eskalering och plattformsdiagnostik använder alla den kanoniska konfigurationen i Aviseringar.",
            "bullet6": "Automatisk upptäckt registrerar Home Assistants ägarmetadata och undviker att i tysthet slå ihop mål som bara råkar ha liknande namn.",
            "body2": "Varje mål deklarerar funktioner. RUBISE håller dirigering, språk, mallar, grupper och Historik konsekventa medan bara funktioner som den valda transporten säkert kan stödja aktiveras.",
            "bullet12": "Grupper, händelsedirigering, mallar, ägande av eskaleringspolicy och leveranshistorik finns kvar under Aviseringar. Den här sidan redigerar målposten utan att duplicera dessa lagringar.",
            "bullet10": "Mål för HTML5-webbläsare innehåller reparation, ny kontroll, omläsning av integrationen, test och uttrycklig vägledning för ersättning. Att tjänsten godkänns är inte bevis på att webbläsaren visade aviseringen.",
            "bullet9": "För en personlig Companion-enhet, tilldela en RUBISE-användare och granska säkert godkännande, PIN som reserv, standardpolicy för skyddade åtgärder, åsidosättningar per åtgärd och beredskap. Delade enheter eller enheter endast för avisering kan inte utge sig för att vara en användare.",
            "bullet11": "Ta bort från RUBISE kan ångras och undertrycker ny upptäckt. Återställ ger tillbaka målet inaktiverat; aktivera det medvetet efter att du granskat återvunna vägar. Permanent borttagning behåller de livscykelundertryckande regler som RUBISE dokumenterar."
          },
          "examples": {
            "title": "12. Vanliga konfigurationsexempel",
            "bullet4": "Larmlampa: registrera en lampa och lägg till en Utlöst-reaktion i Recept.",
            "bullet1": "Dörrkontakt: anslut binary_sensor.entry_door, välj Dörr, tilldela Ingång och konfigurera en ingångsfördröjning.",
            "bullet5": "Dörrklockshändelse: mappa en händelseentitet till en hanterad källa och använd ett flöde endast för avisering.",
            "body": "Börja med en ingång och en ofarlig utgång, verifiera hela vägen och lägg sedan till fler enheter.",
            "bullet2": "Rörelse: anslut en binär rörelsesensor, tilldela Inomhus och aktivera den zonen bara i lämpliga lägen.",
            "example": "Testa källan i Home Assistant, anslut den under Enheter, verifiera den under Sensorer, tilldela dess policy och kör slutligen ett kontrollerat end-to-end-test.",
            "bullet3": "Läckagevarning: anslut en binär fuktsensor och använd Sensoraviseringar eller beteende endast för avisering när den aldrig ska utlösa inbrottslarmet."
          },
          "discovery": {
            "title": "2. Upptäckt och ägande",
            "bullet1": "MQTT-ägda sensorer hanteras i MQTT-hanteraren.",
            "bullet2": "Integrerade eller externa RF Bridge-sensorer hanteras i RF Bridge.",
            "bullet3": "Kopplingar till Home Assistant-entiteter och anpassade hanterade poster hanteras under Sensorer.",
            "bullet4": "RUBISE-skapade speglar grupperas separat så att de inte ansluts en andra gång.",
            "bullet5": "Upptäckt tar inte ägandet från Home Assistant-integrationen som skapade en entitet.",
            "warning": "Koppla inte en RUBISE-spegel tillbaka in i RUBISE. Använd källhanteringsåtgärden som visas bredvid raden.",
            "example": "En integrerad binär sensor från RF Bridge är endast informativ under Enheter eftersom dess ihopparade hanterade sensor redan finns i RF Bridge och Sensorer.",
            "body": "Uppdatera läser live-tillstånd och registermetadata i Home Assistant. RUBISE klassificerar hanterade källor utifrån sparat ursprung och kopplingsdata innan metadata för entiteter med lägre säkerhet används."
          },
          "safeTesting": {
            "title": "14. Checklista för säker testning",
            "bullet1": "Verifiera källentitetens tillstånd eller händelse i Home Assistant först.",
            "bullet4": "För aviseringar, skicka till en testenhet innan du testar grupper.",
            "bullet2": "Anslut en enhet och bekräfta dess hanterade post och källägande.",
            "bullet6": "Granska Larmhistorik, Aviseringshistorik och källdiagnostik efteråt.",
            "bullet3": "För åtgärder, välj ett ofarligt måltillstånd och undvik upplåsning, siren eller destruktiva skript.",
            "body": "Testa medan larmet är avlarmat, personer är informerade och en känd avlarmningsmetod är tillgänglig.",
            "warning": "Hjälpdialogen för Enheter är skrivskyddad, men testkontroller på andra ställen kan utföra riktiga tjänsteanrop.",
            "bullet5": "För larmingångar, slå på ett kontrollerat läge, prova den avsedda fördröjningen och larma av innan du eskalerar."
          },
          "compatibility": {
            "title": "3. Kompatibla Home Assistant-entiteter",
            "bullet2": "Händelsekällor använder event.*-entiteter; externa händelsekällor kan också lyssna på en namngiven Home Assistant-bushändelse.",
            "bullet1": "Enhetsklassen i Home Assistant ändrar betydelse och visning, men bevisar inte att en sensor är säker att använda för larm.",
            "bullet3": "Otillgängliga och okända entiteter förblir synliga för diagnos men bör inte förlitas på förrän deras ägande integration är frisk.",
            "example": "En numerisk temperatursensor är inte direkt en larmingång. Skapa en Threshold-hjälpare eller en mallbaserad binär sensor i Home Assistant och anslut sedan den binära sensorn.",
            "body2": "Automatisk åtgärdsupptäckt listar entiteter för ljus, brytare, knapp, val, nummer, skript, scen och siren. Funktionsregistret kan dessutom modellera mål för lås, skydd, fläkt, input_boolean och media_player när de registreras via stödda eller manuella flöden.",
            "body": "Upptäckt av larmingångar accepterar binary_sensor-entiteter. Den känner igen enhetsklasserna dörr, öppning, rörelse, fönster, garageport, närvaro, rök, fukt, vibration, gas, kolmonoxid, sabotage, lås, ljud, problem, säkerhet och batteri, medan andra binära sensorer förblir tillgängliga för avsiktlig manuell granskning."
          },
          "manualFallbacks": {
            "title": "8. Manuella tillägg och reservvägar",
            "bullet1": "Lägg till manuell larmsensor accepterar ett exakt binary_sensor-entitets-ID.",
            "bullet4": "Manuella händelsekällor kräver ett exakt händelsenamn och uttryckliga fältmappningar.",
            "bullet2": "Manuella åtgärdsmål kräver en exakt entitets- eller tjänstsökväg och bör testas försiktigt.",
            "bullet3": "Manuella notify-tjänster utelämnar prefixet notify. när formuläret beskriver tjänst-ID:t så.",
            "warning": "Klistra aldrig in åtkomsttoken, lösenord, PIN-koder, taggvärden, webhook-hemligheter eller brokerbehörigheter i namn eller händelsedata.",
            "bullet5": "En manuell post förblir beroende av den ägande Home Assistant-integrationen och kan bli otillgänglig om entiteten eller tjänsten byter namn.",
            "example": "Om en notify-tjänst som stöds är installerad men inte upptäckts, lägg till dess exakta notify-tjänst och skicka ett lågriskstest under Aviseringar.",
            "body": "Manuella tillägg finns för entiteter eller tjänster som säker upptäckt inte kan klassificera. De kräver exakta identifierare och går inte förbi normal validering."
          },
          "statesTesting": {
            "title": "11. Tillstånd, tillgänglighet och testning",
            "bullet2": "Bekräfta att händelseentiteter uppdateras för varje avsett tryck eller gest.",
            "bullet4": "Bekräfta att aviseringstjänster är aktiverade och testa varje slutligt fastställd enhet.",
            "bullet5": "Upprepa tester efter entitetsbyten av namn, omläsning av integrationer, firmwareuppdateringar eller registerändringar.",
            "bullet1": "Bekräfta att binära sensorer växlar mellan av och på i Home Assistants utvecklarverktyg innan du ansluter dem.",
            "bullet3": "Bekräfta att åtgärdsmål exponerar den förväntade åtgärden som stöds och granska varningar innan du testar.",
            "example": "En dörr som visas som otillgänglig bör repareras i sin ägande integration före test av larmlägen.",
            "body": "Tillståndet för en Home Assistant-entitet är live-driftdata. RUBISE gör inte en otillgänglig entitet pålitlig genom att registrera den."
          },
          "limits": {
            "title": "16. Gränser och avancerad vägledning för Home Assistant",
            "bullet1": "Bara binary_sensor-entiteter är direkta larmingångar i det här flödet under Enheter.",
            "bullet3": "Egna händelser och manuella tjänsteåterfallsvägar kräver avancerad kunskap om Home Assistant.",
            "bullet4": "Använd Home Assistants Threshold- eller Template-hjälpare för att normalisera data som inte stöds före RUBISE.",
            "bullet5": "Använd MQTT-hanteraren, RF Bridge eller ESPHome-hanteraren för källspecifik konfiguration och diagnostik.",
            "bullet2": "Upptäckten är domänbaserad och garanterar inte att en fysisk enhet är lämplig för säkerhetsbruk.",
            "bullet6": "RUBISE reparerar inte radiotäckning, mobil pushleverans, enhetsfirmware eller otillgängliga Home Assistant-integrationer.",
            "example": "Håll komplexa omvandlingar i Home Assistant-hjälpare eller automationer och exponera sedan en liten, stabil binär sensor, händelse eller ett tjänstekontrakt för RUBISE.",
            "body": "Enheter ger avsiktligt säker introduktion, inte en universell entitetsredigerare eller automationsbyggare. Home Assistant förblir ansvarigt för integrationer, hjälpare, mallar, ändringar i entitetsregistret och tjänsternas tillgänglighet."
          },
          "unsupportedData": {
            "title": "10. Göra data som inte stöds kompatibla",
            "bullet3": "Tilldela en lämplig enhetsklass för binära sensorer så att Home Assistant presenterar på och av på ett meningsfullt sätt.",
            "bullet1": "Använd en Threshold-hjälpare när en numerisk sensor ska bli aktiv över eller under en gräns.",
            "bullet2": "Använd en mallbaserad binär sensor för villkor som omfattar flera entiteter eller ickestandardtillstånd.",
            "bullet4": "Använd delay_on eller delay_off i en mallbaserad binär sensor när källbrus kräver avsiktlig stabilisering.",
            "warning": "RUBISE använder det binärsensortillstånd som den får. Ett dåligt tröskelvärde eller en dålig mall kan skapa falsklarm eller dölja ett verkligt tillstånd.",
            "body": "RUBISE:s larmingångar är binära aktivitetskällor. Omvandla numeriska, text- eller sammansatta data till en meningsfull Home Assistant-binärsensor innan du ansluter den.",
            "example": "Aktuellt YAML-mönster i Home Assistant: template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem. Föredra Threshold-hjälparen när ett enda numeriskt tröskelvärde räcker."
          },
          "customEvents": {
            "title": "9. Händelseutgångar och kompatibilitetsautomationer",
            "bullet1": "Använd ett stabilt händelsenamn med gemener som matchar projektets valideringsregler och dokumentera lyssnaren som äger det.",
            "bullet3": "Minimal utdata utelämnar valfria detaljer för integrationer som bara behöver dirigerings- och resultatsammanhang; standardutdata ger de vanliga säkra felsökningsfälten.",
            "bullet4": "Händelsekonsumenter måste validera schemaversionen och fälten innan de agerar och bör ignorera fält de inte förstår.",
            "example": "Skapa ett Händelseutgångsmål, lyssna efter dess händelse i en Home Assistant-automation, validera kuvertets version och vidarebefordra bara de fält som målet behöver.",
            "warning": "Vidarebefordra inte hela händelsekuvertet till ett obetrott system. Även redigerat aviseringssammanhang kan avslöja uppgifter om hushåll, larm, incident eller mottagare.",
            "bullet2": "Det kanoniska kuvertet är versionerat och avgränsat. Det identifierar händelsen, kategorin, målets ögonblicksbild, återgivet innehåll, policy, säkert sammanhang och tidsstämpel utan att exponera körbara åtgärdshemligheter.",
            "body": "Händelseutgångar låter RUBISE skicka en Home Assistant-bushändelse för en automation eller kompatibilitetsbrygga. De använder samma aviseringsdirigeringsmodell men anropar inte någon telefon, webbläsare eller notify-tjänst.",
            "bullet5": "Håll konsumenter idempotenta eftersom omstarter, nya försök eller dubbla uppströmshändelser kan påverka externa arbetsflöden.",
            "body2": "Välj direkt läge för det konfigurerade händelsenamnet eller delat läge för en gemensam RUBISE-utgångshändelse. Standard- och minimala förinställningar styr hur mycket säkert sammanhang som ingår."
          },
          "edgeCases": {
            "bullet3": "Dubblettkälla: två kopplingar för en fysisk sensor kan ge upprepad aktivitet.",
            "bullet5": "Ändrat schema för egen händelse: uppdatera fältmappningar och testa igen innan du aktiverar larmkonsekvenser.",
            "warning": "Att ta bort en Home Assistant-entitet tar inte automatiskt bort varje RUBISE-referens till dess hanterade sensor eller åtgärdsmål.",
            "bullet4": "Återställd entitet: verifiera källägandet innan du kopplar om så att en intern spegel inte förväxlas med en extern källa.",
            "bullet2": "Borttagen enhet: inaktivera eller ta bort dess hanterade RUBISE-post efter att du bekräftat att inga Recept, zoner eller regler fortfarande refererar till den.",
            "bullet1": "Entitet med nytt namn: uppdatera eller skapa om kopplingen; det gamla entitets-ID:t blir inte automatiskt det nya i varje sparad post.",
            "body": "Entitetsregister och fysiska integrationer ändras över tid. RUBISE bevarar sparad konfiguration, så inaktuella referenser kräver avsiktlig granskning.",
            "title": "13. Gränsfall"
          }
        },
        "openAria": "Öppna hjälp för Enheter",
        "snapshot": {
          "notifications": "Aviseringsmål",
          "current": "Aktuell vy i Enheter",
          "inputs": "Upptäckta binära sensorer",
          "events": "Upptäckta händelseentiteter",
          "outputs": "Upptäckta åtgärdsentiteter"
        },
        "intro": "Lär dig hur RUBISE upptäcker Home Assistant-entiteter och ansluter larmsensorer, åtgärdsmål, händelsekällor och aviseringsmål.",
        "safetyNote": "Enheter är ett introduktionscenter. Att ansluta en entitet ändrar RUBISE-konfigurationen, men den här skrivskyddade guiden sparar, testar eller styr aldrig en enhet."
      },
      "sensors": {
        "related": {
          "rfBridge": "Öppna RF Bridge",
          "sos": "Öppna SOS / Tvång",
          "zones": "Öppna Zoner",
          "modes": "Öppna Lägen",
          "sensorAlerts": "Öppna Sensoraviseringar",
          "history": "Öppna Larmhistorik",
          "mqttDiagnostics": "Öppna MQTT-diagnostik",
          "recipes": "Öppna Smarta påslagsutlösare",
          "mqtt": "Öppna MQTT-sensorinställningar",
          "devices": "Öppna larmsensorer under Enheter"
        },
        "title": "Hjälp för Sensorer",
        "sections": {
          "bestPractices": {
            "title": "Bästa praxis",
            "body": "Föredra uttrycklig identitet, en enda sanningskälla och försiktiga standardvärden.",
            "bullet2": "Undvik att mata kompatibilitetsspeglar tillbaka in i sin ursprungliga kedja.",
            "bullet4": "Håll okända eller otillgängliga källor utanför skyddade lägen tills de är verifierade.",
            "bullet5": "Dokumentera beroenden för zon, läge, avisering, SOS och recept innan du tar bort en sensor.",
            "bullet1": "Använd stabila ID:n och beskrivande namn som identifierar den fysiska platsen och syftet.",
            "bullet3": "Avvisa retained larmingångar och validera MQTT- eller händelsekällor på ett betrott nätverk."
          },
          "troubleshooting": {
            "title": "Felsökning",
            "body": "Spåra fel från källtransport till identitet, mappning, policy och slutligt larmutfall.",
            "bullet6": "Oväntade dubbletter: kontrollera flera kopplingar, vidarebefordran av kompatibilitetshändelser och speglade entiteter.",
            "bullet5": "RF-avvikelse: granska det ihopparade protokollet/koden och eventuell kollision mellan integrerad och extern kompatibilitet.",
            "bullet4": "HA-entitet ignoreras: bekräfta att entiteten fortfarande finns, är tillgänglig och gick in i ett konfigurerat aktivt tillstånd.",
            "bullet2": "Rad visas men inget larm: kontrollera aktiverat tillstånd, placering endast för avisering, zon, aktuellt läge, händelsemappning och larmtillstånd.",
            "bullet3": "MQTT ignoreras: granska prenumerationens beredskap, retain-flaggan, exakt textmappning, JSON-sökväg, delat sensor-ID och diagnostikorsak.",
            "bullet1": "Ingen rad visas: bekräfta att källhanteraren är aktiverad, prenumererar eller lyssnar och använder förväntat topic, entitet, kod eller händelsetyp."
          },
          "sources": {
            "title": "Källägande",
            "bullet3": "HA-entitet: Home Assistant äger källentiteten; RUBISE observerar dess tillstånd via en koppling.",
            "bullet4": "Anpassad: RUBISE eller en extern integration äger händelseleveransen för en manuellt skapad identitet.",
            "bullet5": "Ohanterad: aktivitet finns utan en kanonisk hanterad post och är inte automatiskt betrodd.",
            "bullet1": "Integrerad RF Bridge: RF Bridge äger ihopparning och radiometadata; Sensorhanteraren speglar den hanterade identiteten.",
            "bullet6": "Normalisering av externa händelser: en mappning översätter en vald Home Assistant-händelse till en hanterad sensorhändelse.",
            "bullet2": "MQTT: MQTT-hanteraren äger prenumerationer och payloadtransport; kopplingen i Sensorer mappar payloads till normaliserade händelser.",
            "body": "Källetiketten visar vilket delsystem som äger upptäckt och transport. Sensorhanteraren äger den delade identiteten och larmpolicyn."
          },
          "ha": {
            "title": "Sensorer från Home Assistant-entiteter",
            "bullet3": "Välj aktiva tillstånd som matchar entitetens verkliga domän och enhetsklass.",
            "bullet1": "Använd Enheter -> Larmsensorer för att upptäcka och ansluta binary_sensor-entiteter som stöds.",
            "bullet4": "Koppla inte en RUBISE-skapad kompatibilitetsspegel tillbaka in i samma sensorkedja.",
            "body": "Kopplingar till Home Assistant-entiteter observerar en befintlig entitet och översätter konfigurerade aktiva tillstånd till RUBISE-händelser.",
            "bullet2": "Källentiteten ägs fortfarande av Home Assistant; att ta bort den där lämnar RUBISE-kopplingen otillgänglig tills den repareras eller tas bort."
          },
          "zonesModes": {
            "title": "Zoner och påslagslägen",
            "bullet2": "Att flytta en sensor ändrar vilka lägesregler på zonnivå som gäller för den.",
            "bullet3": "Lägesspecifika sensorundantag kan åsidosätta bredare zonbeteende.",
            "bullet1": "Nya sensorer kan börja som Ej tilldelade tills du medvetet placerar dem.",
            "body": "Zoner grupperar sensorer efter område eller syfte. Påslagslägen avgör vilka zoner och sensorundantag som skyddas.",
            "bullet4": "Granska policyn för ingångsfördröjning och direktutlösning efter att du ändrat zonen för en dörr-, perimeter- eller inomhussensor."
          },
          "edgeCases": {
            "title": "Viktiga gränsfall",
            "bullet2": "En otillgänglig Home Assistant-entitet kan inte ge en ny övergång.",
            "bullet3": "Ett retained MQTT-meddelande kan tas emot men ändå avsiktligt avvisas.",
            "bullet1": "En inaktiverad sensor kan fortfarande ha gammal historik men deltar inte normalt.",
            "bullet5": "Att ta bort och återskapa ett ID representerar en ny sensorinstans även när det synliga ID:t återanvänds.",
            "body": "En källa kan vara frisk medan dess koppling eller policy förhindrar ett larmutfall, och det omvända kan också inträffa.",
            "bullet4": "Två kopplingar för en identitet kan ge dubbel aktivitet om inte källan tillhandahåller stabila händelse-ID:n eller väntetidsbeteende."
          },
          "security": {
            "title": "Säkerhet och integritet",
            "bullet1": "Använd autentiserad MQTT, avgränsad nätverksåtkomst, exakta topics och icke-retained säkerhetsmeddelanden.",
            "bullet4": "Använd minsta möjliga behörighet för externa integrationer och inaktivera en komprometterad källa innan du undersöker den.",
            "bullet2": "Skydda sensorredigeringar, borttagning, externa händelsemappningar och källinställningar med den befintliga policyn för Konfigurationslås.",
            "bullet3": "Normal diagnostik bör inte exponera råa payloads, behörigheter, PIN-koder, taggar, webhook-hemligheter eller koordinater.",
            "body": "Sensoringångar kan initiera säkerhetsåtgärder, så transporter och konfigurationsåtkomst måste behandlas som betrodda kontrollytor.",
            "warning": "En betrodd transport gör inte varje inkommande sensor-ID pålitligt. Identitet och policy måste fortfarande konfigureras avsiktligt."
          },
          "useCases": {
            "title": "Vanliga konfigurationsmönster",
            "body": "Välj en tydlig ägandeväg för varje fysisk källa.",
            "bullet5": "Händelseintegration från tredje part: extern händelsemappning till ett stabilt hanterat ID.",
            "bullet2": "Inomhus-PIR: rörelsemappning aktiv/inaktiv med aktivitetsgruppering för läsbar historik.",
            "bullet4": "Befintlig MQTT-enhet: koppling med exakt topic per sensor med retained meddelanden inaktiverade.",
            "bullet1": "Dörrkontakt: tillståndsbaserad mappning öppen/stängd, ingångs- eller perimeterzon, valfri ingångsfördröjning.",
            "bullet3": "Rök- eller vattensensor: uttrycklig mappning upptäckt/vilande, säkerhetsinriktade aviseringar och noga vald larmdeltagande."
          },
          "custom": {
            "title": "Anpassade hanterade sensorer",
            "bullet3": "Den externa integrationen förblir ansvarig för tillförlitlig leverans och borttagning av dubbletter.",
            "bullet1": "En anpassad sensor utan koppling är overksam tills en injektion eller integration skickar in aktivitet.",
            "warning": "Manuell injektion är ett operativt test och kan utlösa larmet när aktuell policy tillåter det.",
            "bullet2": "Behåll samma sensor-ID under en fysisk källas hela livstid så att zoner, historik och regler förblir sammanhängande.",
            "body": "En anpassad sensor är en stabil hanterad identitet för manuell testning eller en extern integration som inte använder en inbyggd källhanterare."
          },
          "overview": {
            "title": "Vad Sensorhanteraren gör",
            "bullet3": "Enbart aktivitetshistorik gör inte automatiskt en okänd källa betrodd eller larmkapabel.",
            "bullet2": "RF Bridge, MQTT, Home Assistant-entiteter, anpassade integrationer och externa händelser går alla in i en normaliserad sensorkedja.",
            "bullet1": "En hanterad sensor har ett stabilt sensor-ID, visningsnamn, typ, aktiverat tillstånd, källmetadata, kopplingar och policysammanhang.",
            "body": "Sensorhanteraren är det kanoniska registret för sensoridentitet och larmpolicy. Källavsnitten är vyer över samma hanterade poster, inte separata sensordatabaser."
          },
          "controls": {
            "title": "Vad kontrollerna ändrar",
            "warning": "Injicera aktivitet använder den riktiga sensorkedjan. Använd det bara för ett avsiktligt test.",
            "bullet2": "Återställ statistik rensar härledda räknare, inte den hanterade sensorn eller dess konfiguration.",
            "bullet4": "Ta bort är källmedvetet och tar bort den hanterade posten plus ägda referenser efter bekräftelse.",
            "body": "Redigera ändrar identitets- och policyfält. Kopplingskontroller ändrar hur en källa når den identiteten.",
            "bullet3": "Rensa historik tar bort registrerad aktivitet enligt underhållsskydd, inte sensordefinitionen.",
            "bullet1": "Aktivera eller inaktivera styr om sensorn deltar i normal bearbetning; det raderar inte historik."
          },
          "mqtt": {
            "title": "MQTT-sensorer och kopplingar",
            "bullet4": "Retained säkerhetsmeddelanden avvisas som standard för att förhindra återuppspelning efter omstart.",
            "bullet3": "Delade topics kan kräva ett matchande sensor-ID så att ett meddelande bara når sin avsedda koppling.",
            "warning": "Publicera aldrig kommandon, behörigheter, taggskanningar eller aktiva larmsensorhändelser med MQTT:s retain-flagga.",
            "bullet1": "En koppling per sensor prenumererar på ett exakt, icke-reserverat topic och mappar konfigurerade text- eller JSON-värden.",
            "bullet2": "Textmappningar är exakta och skiljer som standard på versaler och gemener. JSON-sökvägar är enkla punktavgränsade egenskapssökvägar, inte fullständiga JSONPath-uttryck.",
            "bullet5": "Felformade, ommappade, felmatchade, retained eller icke-prenumererade payloads utlöser inte larmet; granska MQTT-diagnostik för den säkra orsaken.",
            "body": "MQTT kan leverera normaliserade generiska sensorhändelser eller enkla tillståndspayloads per sensor. Båda vägarna går in i den vanliga hanterade sensorkedjan."
          },
          "unmanaged": {
            "title": "Ohanterade aktivitetskällor",
            "bullet2": "Befordra en källa först efter att du identifierat dess ursprung, typ och avsedda zon.",
            "bullet1": "De är synliga för granskning och diagnostik men betros inte automatiskt som vanliga larmsensorer.",
            "bullet3": "Policyer för automatisk befordran bör begränsas till betrodda transporter och välformade normaliserade händelser.",
            "body": "Ohanterade rader har dykt upp i aktivitet eller statistik men saknar ännu en kanonisk hanterad sensorpost.",
            "warning": "Ett obekant ID kan vara brus, en inaktuell integration eller en obetrodd händelsekälla. Undersök det före befordran."
          },
          "externalEvents": {
            "title": "Normalisering av externa händelser",
            "bullet3": "Förhandsgranskningen validerar mappningen utan att skicka någon larmhändelse.",
            "bullet4": "Hanteringen av okända sensorer avgör om en ny identitet ignoreras, granskas eller befordras.",
            "warning": "Normalisera bara händelser från betrodda integrationer. Annars kan en Home Assistant-händelse bli en larmingång.",
            "bullet2": "Använd ett statiskt sensor-ID för en dedikerad källa eller en dynamisk sökväg för en betrodd händelseström med flera sensorer.",
            "body": "En extern händelsemappning lyssnar på en Home Assistant-händelsetyp och omvandlar dess fält till en normaliserad RUBISE-sensorhändelse.",
            "bullet1": "Konfigurera händelsetypen plus egenskapssökvägarna för sensor-ID och händelse; namn, typ, tillstånd och tidsstämpel är valfria."
          },
          "testing": {
            "title": "Lägg till och testa en sensor på ett säkert sätt",
            "bullet4": "Ha en behörig avlarmningsmetod tillgänglig under varje live-larmtest.",
            "warning": "Förhandsgranskningsverktyg ändrar inget; Injicera aktivitet och riktiga källhändelser gör det.",
            "bullet1": "Använd först RF-ihopparning, MQTT-diagnostik, Home Assistant-entitetens tillstånd eller källintegrationens eget test.",
            "bullet2": "Bekräfta det hanterade ID:t, typen, aktiverat tillstånd, zon, deltagande i lägen och förväntad mappning aktiv/vilande.",
            "bullet3": "Utför det första fysiska aktivitetstestet medan larmet är avlarmat och verifiera historiken innan du testar ett kontrollerat påslaget läge.",
            "body": "Börja med källans ägare, skapa eller upptäck identiteten, verifiera dess koppling och bekräfta sedan policyn före ett påslaget test."
          },
          "pipeline": {
            "title": "Den normaliserade händelsekedjan",
            "bullet4": "En normaliserad händelse kan uppdatera tillstånd och historik utan att utlösa larmet.",
            "bullet1": "Källtransporten tar emot en händelse och fastställer sedan vilken hanterad sensoridentitet den hör till.",
            "bullet2": "Sensorns typ och mappade händelse avgör beteendet aktiv, inaktiv, öppen, stängd, upptäckt eller vilande.",
            "bullet3": "Aktiverat tillstånd, placering endast för aviseringar, zonmedlemskap, lägespolicy, ingångsfördröjning och andra skydd avgör utfallet.",
            "body": "RUBISE översätter varje källa som stöds till en normaliserad sensorhändelse innan sensor-, zon-, läges- och larmregler tillämpas."
          },
          "identity": {
            "title": "Sensoridentitet och stabila ID:n",
            "bullet1": "Att ändra ett visningsnamn ändrar inte sensor-ID:t.",
            "bullet3": "En äkta hanterad borttagning tar bort ägda referenser och frigör ID:t för avsiktlig återanvändning.",
            "warning": "Koda inte in PIN-koder, taggar, behörigheter, koordinater eller andra hemligheter i sensor-ID:n eller namn.",
            "bullet2": "Flera kopplingar kan mata samma hanterade identitet när de representerar samma fysiska sensor.",
            "body": "Sensor-ID:t är RUBISE:s interna kontrakt mellan kopplingar, zoner, lägen, historik, aviseringar, recept och integrationer."
          },
          "states": {
            "title": "Sensortyper, tillstånd och händelser",
            "bullet1": "Dörr-, kontakt- och fönsterkällor mappas normalt till öppen och stängd.",
            "bullet4": "Okända typer hanteras försiktigt tills deras betydelse är konfigurerad.",
            "bullet3": "Rök, kolmonoxid, vatten och vibration bör använda uttryckliga mappningar upptäckt/vilande eller våt/torr.",
            "bullet5": "Fjärr- och knapphändelser kräver en uttrycklig policy innan de får begära larm-, SOS- eller receptåtgärder.",
            "bullet2": "Rörelse- och PIR-källor mappas normalt till aktiv och inaktiv; upprepad aktivitet kan grupperas för visning utan att fördröja den första larmhändelsen.",
            "body": "Sensortypen ger händelserna deras betydelse. Dörrar och kontakter har tillstånd; rörelse, vibration, rök, vatten och fjärringångar kan använda olika aktiva och vilande betydelser."
          },
          "sosRecipes": {
            "title": "SOS, Recept och fjärringångar",
            "bullet3": "Fjärr- och knappsensorer bör få ett tydligt syfte vardera för att undvika dubbla åtgärder.",
            "body": "Nödkällor och automationsutlösare använder uttryckliga policyer ovanpå den hanterade sensoridentiteten.",
            "bullet1": "SOS- / Tvångskällor konfigureras separat och kan vara endast för nödläge eller också delta i larmet.",
            "warning": "Testa nöd- och automationsingångar först efter att du varnat alla som kan få aviseringar eller maskinvaruåtgärder.",
            "bullet2": "Smarta påslagsutlösare kan begära påslag via den vanliga larmkedjan; de går aldrig förbi dess tillstånds- och auktoriseringsregler."
          },
          "history": {
            "title": "Historik, statistik och värmekarta",
            "bullet4": "Larmhistorik registrerar larmutfall, inte varje meddelande på transportnivå.",
            "bullet3": "RF-diagnostik och källloggar kan behålla transportsammanhang separat från normal sensorhistorik.",
            "bullet2": "Återställ statistik, rensa aktivitetshistorik, värmekartsstädning och hanterad borttagning är separata åtgärder.",
            "bullet1": "Aktivitetsgruppering ändrar bara presentationen; den första normaliserade händelsen når fortfarande larmutvärderingen omedelbart.",
            "body": "Sensoraktivitet stöder senaste aktivitet, sensorhistorik, statistik, värmekartans analys och sammanhang för larmincidenter."
          },
          "rf": {
            "title": "Integrerade och externa RF-sensorer",
            "warning": "Bekräfta protokoll, kod, sensortyp och zon innan du testar en RF-källa medan larmet är påslaget.",
            "bullet3": "Externa kompatibilitetshändelser skickas bara ut och accepteras aldrig tillbaka i RUBISE som RF-observationer.",
            "bullet4": "Att ta bort en integrerad RF-sensor tar bort dess ihopparade RF Bridge-post via den ägande hanteraren.",
            "bullet1": "Redigera det hanterade namnet eller typen här; integrerad RF-metadata synkroniseras tillbaka till den ihopparade posten.",
            "bullet2": "Valfria binära RF-sensorer i Home Assistant är kompatibilitetsspeglar, inte en andra källa som ska matas tillbaka till RUBISE.",
            "body": "Para ihop och diagnostisera integrerade 433 MHz-sensorer i RF Bridge. Den ihopparade posten speglas i Sensorhanteraren med samma stabila sensor-ID."
          },
          "alerts": {
            "title": "Sensoraviseringar och sensorer endast för avisering",
            "bullet2": "Aktivitet endast för avisering kan fortfarande synas i sensorhistorik och diagnostik.",
            "bullet3": "Scheman, väntetider, mål och leveransbeteende hör till regeln för Sensoraviseringar.",
            "warning": "Att flytta en skyddad sensor till endast avisering tar bort den från larmutlösning i alla lägen.",
            "body": "Sensoraviseringar kan avisera om sensoraktivitet oberoende av huvudlarmets livscykel.",
            "bullet1": "Den dolda zonen endast för avisering håller en sensor tillgänglig för Sensoraviseringar samtidigt som den utesluts från normal larmutlösning."
          }
        },
        "snapshot": {
          "managed": "Hanterade sensorer",
          "enabled": "Aktiverade sensorer",
          "alertOnly": "Sensorer endast för avisering",
          "unassigned": "Ej tilldelade sensorer",
          "externalMappings": "Externa händelsemappningar",
          "unmanaged": "Ohanterade aktivitetskällor"
        },
        "intro": "Förstå sensoridentitet, källägande, kopplingar, larmdeltagande, testning och säker borttagning i RUBISE Home Alarm.",
        "safetyNote": "Sensorändringar kan ändra vad som utlöser larmet. Granska sensorns zon, aktiverade tillstånd, kopplingar och deltagande i lägen innan du förlitar dig på den."
      },
      "cameras": {
        "snapshot": {
          "managed": "Hanterade kameror",
          "alerts": "Kanaler med aviseringar aktiverade",
          "alarm": "Kanaler med larm aktiverat"
        },
        "related": {
          "sensors": "Öppna Sensorer",
          "zones": "Öppna Zoner",
          "modes": "Öppna Lägen",
          "alerts": "Öppna Sensoraviseringar",
          "cameras": "Öppna Kameror"
        },
        "sections": {
          "testing": {
            "title": "Testning",
            "bullet1": "Testet undertrycker inte produktionsbearbetningen av larm. Testa försiktigt medan larmet är påslaget.",
            "bullet2": "Granska senaste detektering, källans tillgänglighet, könivå och status för ONVIF-återanslutning.",
            "body": "Kör det passiva kameradetekteringstestet, utlös Person och generell Rörelse separat och bekräfta att bara den konfigurerade Person-sensorn går in i larmvägen."
          },
          "privacy": {
            "title": "Integritet",
            "warning": "Lägg inte strömmande URL:er med lösenord i kameranamn, topics eller manuella källetiketter.",
            "body": "RUBISE lagrar kameraidentitet, detekteringstyp, tidsstämpel och larmsammanhang. Den spelar inte in video, ljud, ansikten eller ögonblicksbilder från konfigurationen."
          },
          "onvif": {
            "title": "Direkt ONVIF",
            "bullet1": "Upptäck en lokal enhet eller ange dess privata IP-adress och port, testa inloggningsuppgifter och granska sedan profiler och topics.",
            "bullet3": "Inloggningsuppgifter hålls av HA-konfigurationsposten, inte av RUBISE:s kameraregister eller den portabla Sensorer-säkerhetskopian.",
            "bullet2": "Direkta topics startar bara som diagnostik. Observera det riktiga topicet och det exakta booleska objektet innan du befordrar en Person-kanal.",
            "warning": "En misslyckad ONVIF-anslutning påverkar bara den direkta kameran; koppla om inloggningsuppgifter efter återställning till en annan HA-installation.",
            "body": "Använd HA ONVIF-entiteter när kameran redan är konfigurerad i Home Assistant. Direkt ONVIF är för lokala kameror som behöver en separat händelseväg."
          },
          "sources": {
            "title": "Kamerakällor",
            "bullet2": "RTSP, MJPEG, HLS, WebRTC och ögonblicksbilder är mediavägar, inte detekteringskällor.",
            "bullet1": "Använd manuell koppling för NVR:er, mallentiteter och analys utanför kameraenheten. Separera en kanal i Sensorhanteraren när den behöver en annan zon.",
            "body": "Kameraenheter i Home Assistant exponerar automatiskt sina binära sensorer och händelseentiteter på samma enhet, inklusive enheter med flera ONVIF-videoprofiler."
          },
          "overview": {
            "title": "Kameraägande",
            "body": "En kamera är en enhet med oberoende media- och detekteringsfunktioner. RUBISE förbrukar detekteringsmetadata; Home Assistant och kameraintegrationen äger video, codecs, strömmar och tillverkarkontroller."
          },
          "alerts": {
            "title": "Aviseringar och hälsa",
            "bullet1": "Systemhälsa varnar när en aktiverad, aktivt använd kameradetekteringskälla saknas eller är otillgänglig.",
            "body": "Avisering och Larmutlösning är oberoende kanalkontroller. Sensoraviseringsregler kan rikta in sig på exakta kanaler på en Kamerasensor. Offline-media ensamt återkallar inte en frisk detekteringsentitet."
          },
          "media": {
            "title": "Media och kontroller",
            "bullet2": "Använd den ägande HA-integrationen för tillverkarkontroller och strömningsinställningar.",
            "bullet1": "En källa med endast video kan inte utlösa ett larm utan en detekteringsentitet.",
            "body": "Öppna kamera använder Home Assistants kameravy. Ta ögonblicksbild begär en engångsbild via HA-proxy för konfiguration och sparar den inte i RUBISE."
          },
          "recovery": {
            "title": "Reparation och återställning",
            "bullet2": "Portabla Sensorer-säkerhetskopior innehåller kamerametadata och kanaler men inte direkta ONVIF-lösenord.",
            "bullet1": "Inaktiverade kameror behåller sina poster men bearbetar inga händelser. Uteslutna kameror hålls utanför aktiv upptäckt.",
            "body": "Uppdatera funktioner för att lägga till nya HA-detekteringsentiteter utan att ersätta befintliga mappningar. Koppla om en befintlig kanal för att bevara dess Sensorhanterarens ID."
          },
          "personOnly": {
            "title": "Larmkonfiguration endast för Person",
            "warning": "Nya kanaler observeras passivt; avisering- och larmvägar startar avstängda.",
            "bullet1": "Låt generell Rörelse bara observeras, eller aktivera Sensoraviseringar utan att aktivera larmutlösning.",
            "bullet2": "Ett kanalnamn kan antyda Persondetektering men bevisar inte att händelser levereras. Verifiera en live-övergång först.",
            "body": "Registrera kameran, aktivera Larmutlösning på dess observerade Person-kanal och tilldela sedan dess hanterade Kamerasensor till en ingångszon under Sensorer eller Zoner. Välj deltagande i påslagna lägen där."
          }
        },
        "title": "Hjälp för Kameror",
        "intro": "Koppla kameradetekteringar till RUBISE utan att flytta videotransport eller analys in i larmintegrationen.",
        "safetyNote": "Ändringar av kameradetektering kan påverka larmtäckningen. Verifiera den exakta Person-källan och dess zon innan du förlitar dig på den."
      }
    },
    "notificationDependencyHealth": {
      "action": "Granska borttagna enheter",
      "notifications": "{{count}} aviseringsvägar påverkas av borttagna enheter. Granska återställning eller ersätt vägarna.",
      "notifications_one": "{{count}} aviseringsväg påverkas av borttagna enheter. Granska återställning eller ersätt vägen.",
      "recipes": "{{count}} aviseringar eller beroenden för Smart påslag eller Snabbpåslag påverkas av borttagna enheter.",
      "recipes_one": "{{count}} avisering eller beroende för Smart påslag eller Snabbpåslag påverkas av borttagna enheter.",
      "sos": "{{count}} SOS-leveranser eller beroenden på betrodda enheter påverkas av borttagna enheter. Säkerhetsbehörigheten kräver manuellt omgodkännande.",
      "sos_one": "{{count}} SOS-leverans eller beroende av betrodd enhet påverkas av borttagna enheter. Säkerhetsbehörigheten kräver manuellt omgodkännande."
    },
    "fingerprintVault": {
      "actions": {
        "preview": "Förhandsgranska återställning",
        "package": "Importera krypterat paket",
        "export": "Exportera krypterat paket",
        "apply": "Återställ matchande poster",
        "raw": "Återställ rått valv och nyckel",
        "download": "Ladda ned krypterat paket"
      },
      "title": "Återställning av fingeravtrycksvalv",
      "raw": {
        "vault": "Rå fil för fingeravtrycksvalv",
        "key": "Rå nyckelfil för fingeravtrycksvalv"
      },
      "package": {
        "file": "Krypterat återställningspaket",
        "passphrase": "Lösenfras för återställningspaket",
        "newPassphrase": "Ny lösenfras för återställningspaket"
      },
      "errors": {
        "fileRequired": "Välj varje nödvändig återställningsfil.",
        "fileTooLarge": "Återställningsfiler för fingeravtryck får vara högst 4 MB."
      },
      "preview": "Matchade {{matched}}, konflikter {{conflicts}}, ignorerade {{ignored}}.",
      "exported": "Krypterat återställningspaket för fingeravtryck nedladdat.",
      "acknowledgement": "Jag förstår att den här åtgärden hanterar återanvändbart auktoriseringsmaterial för moduler.",
      "description": "Återställ återanvändbart auktoriseringsmaterial för Grow-moduler separat från vanliga portabla säkerhetskopior.",
      "restored": "Saknade matchande valvposter återställdes. Varje berörd läsare kräver nu ny live-verifiering.",
      "warning": "Det här materialet kan auktorisera skyddade fingeravtrycksmoduler. Förvara exporterade paket offline och ta aldrig med dem i diagnostik eller vanliga säkerhetskopior."
    },
    "mqttWizard": {
      "title": "Lägg till MQTT-sensor",
      "steps": {
        "confirm": "Bekräfta",
        "details": "Namn",
        "done": "Klart",
        "listen": "Lyssna",
        "ecosystem": "Enhetstyp",
        "import": "Välj enheter",
        "test": "Test",
        "protect": "Skydda"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "Sensorer som tas emot av en rtl_433-radiomottagare."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Shellys dörr-, fönster- och rörelsesensorer samt Shellys ingångar."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Tasmota-brytare och ingångar kopplade till en dörr-, fönster- eller rörelsekontakt."
        },
        "generic": {
          "name": "Annan enhet",
          "description": "Vilken annan enhet som helst: ange topicet att lyssna på."
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Zigbee-sensorer via Zigbee2MQTT. Du kan också importera dem alla på en gång."
        },
        "tasmota_rf": {
          "name": "Tasmota RF-brygga",
          "description": "433 MHz-sensorer som tas emot av en Sonoff RF Bridge med Tasmota."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "Binära ESPHome-sensorer som publicerar till MQTT."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "433 MHz-sensorer som tas emot av en OpenMQTTGateway."
        }
      },
      "fields": {
        "device": "Enhet",
        "topic": "Topic",
        "code": "Kod",
        "sensorType": "Sensortyp",
        "name": "Namn",
        "sensorId": "Sensor-ID",
        "stateField": "Tillståndsfält",
        "health": "Hälsorapportering",
        "learnTopic": "Topic att lyssna på",
        "baseTopicHelp": "Vanligtvis zigbee2mqtt.",
        "baseTopic": "Bastopic för Zigbee2MQTT",
        "sensorIdHelp": "Gemener, siffror och understreck.",
        "learnTopicHelp": "Till exempel home/garage/#. Ett jokertecken för hela brokern är inte tillåtet.",
        "protection": "Skydd",
        "advanced": "Avancerat"
      },
      "actions": {
        "listen": "Börja lyssna",
        "stop": "Stopp",
        "back": "Tillbaka",
        "next": "Nästa",
        "add": "Lägg till sensor",
        "refresh": "Uppdatera",
        "useSecondCode": "Använd den",
        "finish": "Slutför",
        "saving": "Sparar…",
        "addAnother": "Lägg till en till",
        "listenAgain": "Lyssna igen",
        "importDevices": "Importera enheter",
        "importSelected": "Importera {{count}}",
        "importSelected_one": "Importera {{count}}",
        "swap": "Byt de två värdena",
        "advanced": "Konfigurera manuellt i stället",
        "turnOnInput": "Slå på MQTT-sensorinmatning",
        "walkTest": "Kör ett fullständigt gångtest"
      },
      "values": {
        "open": "Öppen",
        "closed": "Stängd",
        "detected": "Upptäckt",
        "clear": "Vilande",
        "active": "Aktiv",
        "inactive": "Inaktiv",
        "wet": "Våt",
        "dry": "Torr"
      },
      "healthParts": {
        "availability": "online/offline",
        "none": "ingen",
        "tamper": "sabotage",
        "signal": "signal",
        "battery": "batteri"
      },
      "badges": {
        "likely": "Mest sannolik",
        "alreadyAdded": "Redan tillagd",
        "bothStates": "Båda tillstånden sedda",
        "messages": "{{count}} meddelanden",
        "messages_one": "{{count}} meddelande"
      },
      "codeLabel": "Kod {{code}}",
      "errors": {
        "nameRequired": "Ange ett namn.",
        "unknown_preset": "Okänd enhetstyp.",
        "invalid_topic": "Topicet är inte giltigt.",
        "nothingSelected": "Välj minst en enhet.",
        "topic_required": "Ange ett topic att lyssna på.",
        "invalid_base_topic": "Bastopicet är inte giltigt.",
        "sensor_id_exists": "En sensor med det här ID:t finns redan.",
        "generic": "MQTT-sensorn kunde inte konfigureras.",
        "noActiveValue": "Inget värde fångades in för det utlösta tillståndet.",
        "binding_overlap": "En annan sensor använder redan det här topicet och värdet.",
        "idFormat": "Använd gemener, siffror och understreck för sensor-ID:t.",
        "topic_too_broad": "Det topicet skulle lyssna på hela brokern. Använd ett snävare topic.",
        "mqtt_unavailable": "MQTT-bryggan körs inte. Slå först på MQTT-bryggan i MQTT-hanteraren.",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT svarade inte. Kontrollera bastopicet och att Zigbee2MQTT körs.",
        "mqtt_bridge_off": "MQTT-sensorinmatning är av. Slå på den först.",
        "unknown_zone": "Den zonen finns inte längre. Välj en annan.",
        "invalid_protection": "Välj hur sensorn ska skydda ditt hem.",
        "ha_mqtt_not_set_up": "Home Assistants MQTT-integration är inte konfigurerad. Lägg först till den under Inställningar → Enheter och tjänster.",
        "broker_disconnected": "Home Assistant är inte ansluten till MQTT-brokern. Kontrollera brokern och MQTT-integrationen."
      },
      "listenEnded": "Lyssnandet stoppat",
      "confirmed": "Båda tillstånden bekräftade.",
      "waiting": "Väntar på sensorn…",
      "done": "{{count}} sensorer tillagda.",
      "done_one": "{{count}} sensor tillagd.",
      "listening": "Lyssnar… {{seconds}} s kvar",
      "autoClears": "Återgår av sig själv efter {{seconds}} s",
      "loadingDevices": "Läser enhetslistan från Zigbee2MQTT…",
      "noDevices": "Inga Zigbee2MQTT-sensorer som stöds hittades.",
      "willTurnOnInput": "MQTT-sensorinmatning slås på när du sparar.",
      "nothingHeard": "Ingenting hördes. Kontrollera enhetstypen och lyssna igen.",
      "triggerNow": {
        "openmqttgateway": "Utlös nu sensorn: öppna dörren eller tryck på fjärrkontrollens knapp.",
        "rtl_433": "Utlös nu sensorn: öppna dörren eller tryck på fjärrkontrollens knapp.",
        "generic": "Utlös nu sensorn. Enheter som skickar ett meddelande visas nedan.",
        "tasmota": "Utlös nu sensorn: öppna dörren eller fönstret, eller tryck på knappen.",
        "esphome": "Utlös nu sensorn: öppna dörren eller fönstret eller gå förbi rörelsesensorn.",
        "shelly": "Utlös nu sensorn: öppna dörren eller fönstret eller gå förbi rörelsesensorn.",
        "zigbee2mqtt": "Utlös nu sensorn: öppna dörren eller fönstret, gå framför rörelsesensorn eller tryck på knappen.",
        "tasmota_rf": "Utlös nu sensorn: öppna dörren eller tryck på fjärrkontrollens knapp. RF-sensorer upprepar sin kod flera gånger; det är normalt."
      },
      "unconfirmedNote": "Bara ett tillstånd sågs. Du kan fortsätta, men kontrollera värdena först.",
      "inputOff": "MQTT-sensorinmatning är av, så MQTT-sensorer kan ännu inte nå larmet.",
      "doOpposite": "Gör nu det motsatta (stäng dörren eller fönstret) så att RUBISE kan bekräfta båda tillstånden.",
      "ecosystemIntro": "Varifrån skickar sensorn sina MQTT-meddelanden? RUBISE fyller i topic och värden åt dig.",
      "importIntro": "Välj sensorerna som ska läggas till. Varje sensor får sitt tillståndsfält, öppen/stängd-värden, tillgänglighet och batteri konfigurerade åt dig.",
      "secondCode": "En annan kod ({{code}}) kom precis efter den här. Om detta är en dörrsensor med separata koder för öppen och stängd, använd den som stängd-kod.",
      "readiness": {
        "blocked": {
          "input": "MQTT-sensorinmatning är av, så MQTT-sensorer kan ännu inte nå larmet.",
          "broker": "Home Assistant kan inte nå din MQTT-broker just nu.",
          "haMqtt": "Home Assistants MQTT-integration är inte konfigurerad än, så RUBISE kan inte höra någon MQTT-enhet."
        },
        "haMqtt": {
          "fix": "Konfigurera MQTT",
          "label": "Home Assistants MQTT-integration",
          "help": "Lägg till MQTT-integrationen (till exempel med tillägget Mosquitto broker) under Inställningar → Enheter och tjänster."
        },
        "title": "Innan du börjar",
        "broker": {
          "fix": "Öppna MQTT-inställningar",
          "label": "Ansluten till MQTT-brokern",
          "help": "Kontrollera att brokern körs och att MQTT-integrationens adress, användarnamn och lösenord stämmer."
        },
        "input": {
          "label": "RUBISE MQTT-sensorinmatning",
          "help": "Slår på MQTT-bryggan och kopplingar per sensor."
        },
        "allReady": "MQTT är anslutet och sensorinmatningen är på."
      },
      "test": {
        "waiting": "Väntar på sensorn…",
        "message": "ett meddelande",
        "received": "Mottaget: {{state}}",
        "policyOff": "Ignoreras när påslaget: {{modes}}.",
        "policyInstant": "{{mode}}: larmet ljuder direkt.",
        "trigger": {
          "moment": "Utlös den nu en gång. RUBISE visar här när den hör den.",
          "stateful": "Öppna och stäng den nu en gång. RUBISE visar här när den hör den."
        },
        "policyNotify": "Den aviserar {{group}} när som helst och ljuder aldrig larmet.",
        "policyDelay": "{{mode}}: du har {{seconds}} s på dig att larma av innan larmet ljuder.",
        "triggerMany": "Utlös varje sensor en gång. Varje sensor får en bock när RUBISE hör den.",
        "sensorAlertsOn": "Sensoraviseringar var av och är nu på, så farovarningar kan skickas."
      },
      "protect": {
        "none": "Ingen zon",
        "suggested": "Föreslagen",
        "notify": "Avisera mig när som helst",
        "noAlarmType": "Knappar och fjärrkontroller ljuder aldrig larmet; använd dem i Recept.",
        "noneHelp": "Rekommenderas inte: sensorn räknas i varje påslagsläge, med lägets egen ingångsfördröjning.",
        "noneWarning": "Utan en zon är den här sensorn aktiv i varje påslagsläge: {{summary}}.",
        "noTargets": "Ingen finns i {{group}} än, så aviseringar skulle inte gå någonstans. Lägg till en telefon under Aviseringar.",
        "notifyHelp": "Ljuder aldrig larmet. Skickar en avisering till {{group}} varje gång den utlöser, påslaget eller inte.",
        "introHazard": "Rök-, läckage- och CO-sensorer aviserar vanligtvis dig när som helst i stället för att ljuda inbrottslarmet.",
        "intro": "Hur ska den här sensorn skydda ditt hem? Raden under varje val visar vad den gör i varje påslagsläge."
      }
    },
    "zonePolicy": {
      "off": "Av",
      "instant": "Direkt",
      "delay": "{{seconds}} s för avlarmning",
      "unassignedWarning": "Ingen zon: aktiv i varje påslagsläge, med lägets egen fördröjning. Välj en zon under Zoner.",
      "autoZone": "RUBISE lade {{sensor}} i zonen {{zone}} när den rapporterade första gången.",
      "changeZone": "Byt zon"
    }
  },
  "history": {
    "title": "Larmhistorik",
    "subtitle": "Händelselogg · sensoraktivitet · uppspelning",
    "panelFailed": "Panelen Larmhistorik kunde inte läsas in",
    "loading": "Läser in...",
    "failedToLoad": "Det gick inte att läsa in",
    "failedToLoadData": "Det gick inte att läsa in data",
    "retry": "Försök igen",
    "refresh": "Uppdatera",
    "csvLabel": "CSV",
    "exportCsv": "Exportera CSV",
    "print": "Skriv ut",
    "choosePrint": "Välj vad som ska skrivas ut",
    "theme": "Tema",
    "noDataTitle": "Inga data än",
    "noDataDetail": "Händelser visas här när ditt larmsystem används.",
    "newActivity": "Ny larmaktivitet upptäckt",
    "dismiss": "Avfärda",
    "tabs": {
      "timeline": "Tidslinje",
      "timelineShort": "Tid",
      "alarms": "Larm",
      "alarmsShort": "Larm",
      "sensors": "Sensorer",
      "sensorsShort": "Sens",
      "users": "Användare",
      "usersShort": "Anv.",
      "heatmap": "Värmekarta",
      "heatmapShort": "Värme",
      "maintenance": "Underhåll",
      "maintenanceShort": "Underh."
    },
    "date": {
      "today": "Idag"
    },
    "common": {
      "unknown": "Okänd",
      "unknownMode": "Okänt läge",
      "unknownSensor": "Okänd sensor",
      "unknownAction": "okänd åtgärd",
      "eventSingular": "{{count}} händelse",
      "eventSingular_one": "{{count}} händelse",
      "eventPlural": "{{count}} händelser",
      "eventPlural_one": "{{count}} händelse",
      "triggerSingular": "{{count}} utlösning",
      "triggerSingular_one": "{{count}} utlösning",
      "triggerPlural": "{{count}} utlösningar",
      "triggerPlural_one": "{{count}} utlösning",
      "itemSingular": "{{count}} matchande post",
      "itemSingular_one": "{{count}} matchande post",
      "itemPlural": "{{count}} matchande poster",
      "itemPlural_one": "{{count}} matchande post",
      "itemForDaySingular": "{{count}} matchande post för den här dagen",
      "itemForDaySingular_one": "{{count}} matchande post för den här dagen",
      "itemForDayPlural": "{{count}} matchande poster för den här dagen",
      "itemForDayPlural_one": "{{count}} matchande post för den här dagen",
      "noEvents": "Inga händelser"
    },
    "themes": {
      "light": "Ljust",
      "dark": "Mörkt",
      "system": "System"
    },
    "themeFamilies": {
      "current": "Aktuellt tema",
      "blue": "Blå / Standard",
      "noir": "Noir",
      "red": "Röd",
      "gold": "Guld",
      "green": "Grön",
      "pink": "Rosa",
      "barebones": "Minimalistisk"
    },
    "modes": {
      "disarmed": "Avlarmat",
      "armed_home": "Hemma",
      "armed_away": "Borta",
      "armed_night": "Natt",
      "armed_vacation": "Semester",
      "armed_custom_bypass": "Anpassad förbikoppling",
      "triggered": "Utlöst",
      "pending": "Väntar",
      "arming": "Slår på"
    },
    "contexts": {
      "instant": "Direkt",
      "triggered": "Utlöst"
    },
    "results": {
      "success": "lyckades",
      "failure": "misslyckades",
      "blocked": "blockerad",
      "warn": "varning",
      "cancelled": "avbruten"
    },
    "actions": {
      "arm_home": "Larma hemma",
      "arm_away": "Larma borta",
      "arm_night": "Larma natt",
      "arm_vacation": "Larma semester",
      "arm_custom_bypass": "Larma anpassad förbikoppling",
      "disarm": "Larma av",
      "set_pin": "Ange PIN",
      "set_delays": "Ange fördröjningar",
      "failed_pin": "Felaktig PIN",
      "locked_out": "Systemutelåsning",
      "locked": "Avvisad (systemet låst)",
      "command_pin_cancelled": "PIN-inmatning avbruten",
      "history_purge_recoverable": "Historik tömd",
      "history_cleanup": "Städning av historik",
      "history_restore": "Historik återställd",
      "history_recovery_deleted": "Återställningsögonblicksbild borttagen",
      "history_settings_update": "Historikinställningar uppdaterade",
      "armed_with_open_sensors": "Påslaget med öppna sensorer",
      "entry_delay_started": "Ingångsfördröjning startad",
      "configuration_updated": "Konfiguration uppdaterad",
      "configuration_auto_configured": "Sensor konfigurerad automatiskt",
      "configuration_created": "Konfigurationspost skapad",
      "configuration_deleted": "Konfigurationspost borttagen",
      "tag_run": "Tagg använd"
    },
    "timeline": {
      "filters": {
        "trigger": "Larmutlösning",
        "trigger_event": "Utlöst sensor",
        "sensor": "Sensorhändelse",
        "user": "Larma på / av",
        "system": "System"
      },
      "types": {
        "trigger": "Larmutlösning",
        "trigger_event": "Utlöst sensor",
        "sensor": "Sensorhändelse",
        "user": "Användaråtgärd",
        "system": "Systemhändelse"
      },
      "openCalendar": "Öppna kalendern",
      "calendar": "Kalender",
      "noMatchingEvents": "Inga händelser matchar de aktuella filtren.",
      "replay": "Uppspelning",
      "session": "Session",
      "details": {
        "mode": "Läge",
        "sensor": "Sensor",
        "events": "Händelser",
        "closed": "Stängd",
        "zone": "Zon",
        "context": "Sammanhang",
        "id": "ID",
        "type": "Typ",
        "event": "Händelse",
        "state": "Tillstånd",
        "time": "Tid",
        "user": "Användare",
        "action": "Åtgärd",
        "result": "Resultat",
        "details": "Detaljer"
      }
    },
    "alarms": {
      "noTriggers": "Inga larmutlösningar registrerade än.",
      "noSubEvents": "Inga underhändelser registrerade."
    },
    "sensors": {
      "noActivity": "Ingen sensoraktivitet registrerad än."
    },
    "users": {
      "noActivity": "Ingen användaraktivitet registrerad än.",
      "correctPinLockout": "Rätt PIN - utelåsning tillämpades",
      "failedAttemptBefore": "{{count}} misslyckat försök före rätt kod",
      "failedAttemptBefore_one": "{{count}} misslyckat försök före rätt kod",
      "failedAttemptsBefore": "{{count}} misslyckade försök före rätt kod",
      "failedAttemptsBefore_one": "{{count}} misslyckat försök före rätt kod",
      "timestamp": "Tidsstämpel",
      "userId": "Användar-ID",
      "details": "Detaljer",
      "pinEntered": "PIN angiven",
      "digits": "{{count}} siffror",
      "digits_one": "{{count}} siffra",
      "note": "Anteckning",
      "validPinRejected": "Giltig PIN avvisad - systemutelåsning aktiv",
      "unknown": "Okänd",
      "pinFailures": "PIN-misslyckanden",
      "episode": "episod {{number}}",
      "attemptSingular": "{{count}} försök",
      "attemptSingular_one": "{{count}} försök",
      "attemptPlural": "{{count}} försök",
      "attemptPlural_one": "{{count}} försök",
      "lockedDuration": "utelåst {{duration}}",
      "noLockout": "ingen utelåsning",
      "failedAttempts": "Misslyckade försök",
      "systemLocked": "Systemet låst",
      "duringLockout": "Under utelåsning",
      "correctPin": "Rätt PIN",
      "accessRejected": "Åtkomst avvisad",
      "correctPinBadge": "RÄTT PIN"
    },
    "heatmap": {
      "noData": "Inga sensordata tillgängliga för värmekartan.",
      "activeSensors": "Aktiva sensorer",
      "events": "Händelser",
      "anomalies": "Avvikelser",
      "days": "{{count}} dagar",
      "days_one": "{{count}} dag",
      "sensor": "Sensor",
      "eventSingular": "{{count}} händelse",
      "eventSingular_one": "{{count}} händelse",
      "eventPlural": "{{count}} händelser",
      "eventPlural_one": "{{count}} händelse",
      "noEvents": "inga händelser",
      "anomaly": "Avvikelse",
      "lastSeen": "Senast sedd",
      "avgInterval": "Medelintervall",
      "samples": "Prover",
      "pattern": "Mönster",
      "activeDays": "Aktiva dagar",
      "totalEvents": "Totalt antal händelser",
      "stateBreakdown": "Tillståndsfördelning",
      "lessThanOneDay": "< 1 dag",
      "avgDays": "{{count}} dagar",
      "avgDays_one": "{{count}} dag",
      "inRange": "{{count}} i intervallet",
      "inRange_one": "{{count}} i intervallet",
      "activeInRange": "Aktiva i intervallet",
      "trackedAnalytics": "Spårad analys",
      "hiddenRows": "Dolda rader",
      "showAllAnalytics": "Visa alla analysrader",
      "showAllAnalyticsHelp": "Ta med spårade analysrader även när sensorn inte hade någon aktivitet i det valda intervallet.",
      "hide": "Dölj",
      "hideFromHeatmap": "Dölj från värmekartan",
      "noActivityInRange": "Inga sensorer hade aktivitet under det valda intervallet på {{days}} dagar. Använd Visa alla analysrader för att granska äldre spårade sensorer.",
      "status": {
        "current": "Aktuell",
        "inactive": "Inaktiv",
        "removed": "Borttagen",
        "history_only": "Endast historik",
        "analytics_only": "Endast analys",
        "hidden": "Dold"
      }
    },
    "calendar": {
      "previousMonth": "Föregående månad",
      "nextMonth": "Nästa månad",
      "close": "Stäng",
      "latest": "Senaste",
      "activeDaySingular": "{{count}} aktiv dag den här månaden",
      "activeDaySingular_one": "{{count}} aktiv dag den här månaden",
      "activeDayPlural": "{{count}} aktiva dagar den här månaden",
      "activeDayPlural_one": "{{count}} aktiv dag den här månaden",
      "noActivityThisMonth": "Ingen aktivitet den här månaden",
      "jumpHere": "{{date}} - hoppa hit",
      "weekdays": {
        "su": "Sö",
        "mo": "Må",
        "tu": "Ti",
        "we": "On",
        "th": "To",
        "fr": "Fr",
        "sa": "Lö",
        "mon": "Mån",
        "tue": "Tis",
        "wed": "Ons",
        "thu": "Tors",
        "fri": "Fre",
        "sat": "Lör",
        "sun": "Sön"
      }
    },
    "replay": {
      "title": "Uppspelningsläge",
      "stop": "Stopp",
      "noEvents": "Inga händelser att spela upp."
    },
    "printDialog": {
      "title": "Skriv ut {{title}}",
      "description": "Välj dagar och objekttyper att ta med innan utskriftsförhandsgranskningen skapas.",
      "allDays": "Alla dagar",
      "latest7": "Senaste 7 dagarna",
      "latest30": "Senaste 30 dagarna",
      "clearDays": "Rensa dagar",
      "allTypes": "Alla {{type}}",
      "clearTypes": "Rensa {{type}}",
      "daysHelp": "Beskär arkivet till just de datum du vill ha på papper.",
      "typesHelp": "Behåll bara de radkategorier som är viktiga för den här rapporten.",
      "noFilters": "Den här fliken har för närvarande inga extra utskriftsfilter, så hela vyn skrivs ut.",
      "cancel": "Avbryt",
      "print": "Skriv ut",
      "defaultRecentNote": "Standardvalet är de senaste 7 dagarna så att utskriftsförhandsgranskningen förblir lätt. Byt till alla dagar när du behöver hela arkivet.",
      "allRowsSummary": "Alla rader från den aktuella fliken",
      "allDaysSummary": "alla dagar",
      "allTypesSummary": "alla objekttyper",
      "unableToPrepare": "Det gick inte att förbereda utskriftsfiltren",
      "printFailed": "Utskriften misslyckades",
      "noDataForView": "Inga data för den här vyn.",
      "documentTitle": "Larmhistorik - {{title}}",
      "eventLog": "Händelselogg för RUBISE Home Alarm",
      "printed": "Utskrivet {{time}}",
      "rows": "Rader: {{count}}",
      "rows_one": "Rader: {{count}}",
      "footer": "Skapad av panelen Historik i RUBISE Home Alarm."
    },
    "printDatasets": {
      "timeline": "Tidslinje",
      "alarms": "Larm",
      "sensors": "Sensorer",
      "users": "Användare",
      "heatmap": "Värmekarta ({{days}} dagar)",
      "days": "Dagar",
      "itemTypes": "Objekttyper",
      "timelineItemTypes": "Objekttyper i tidslinjen",
      "alarmItemTypes": "Larmobjekttyper",
      "sensorEventTypes": "Sensorhändelsetyper",
      "userActionTypes": "Användaråtgärdstyper",
      "daysColumns": "Dagar / kolumner",
      "sensorStatus": "Sensorstatus",
      "triggerSummary": "Utlösningssammanfattning",
      "anomalySensors": "Sensorer med avvikelse",
      "activeSensors": "Aktiva sensorer",
      "idleSensors": "Overksamma sensorer",
      "statusAnomaly": "Avvikelse",
      "statusActive": "Aktiv",
      "statusIdle": "Overksam"
    },
    "csv": {
      "ts": "Tidsstämpel",
      "type": "Typ",
      "title": "Rubrik",
      "start": "Start",
      "mode": "Läge",
      "initialSensor": "Första sensor",
      "eventTs": "Händelsens tidsstämpel",
      "eventSensor": "Händelsens sensor",
      "zone": "Zon",
      "context": "Sammanhang",
      "day": "Dag",
      "sensorId": "Sensor-ID",
      "sensorName": "Sensornamn",
      "sensorType": "Sensortyp",
      "event": "Händelse",
      "state": "Tillstånd",
      "userId": "Användar-ID",
      "userName": "Användarnamn",
      "action": "Åtgärd",
      "result": "Resultat",
      "details": "Detaljer",
      "time": "Tid",
      "sensor": "Sensor",
      "id": "ID",
      "total": "Totalt",
      "lastSeen": "Senast sedd",
      "status": "Status"
    },
    "maintenance": {
      "title": "Historikunderhåll",
      "description": "Städa upp gammal aktivitet, hantera lagring och återställ senaste underhållsändringar. Tidslinjen förblir den huvudsakliga historikvyn.",
      "adminPin": "Administratörs-PIN",
      "retention": {
        "title": "Lagringspolicy",
        "description": "Välj hur länge RUBISE behåller synlig historik och återställningsögonblicksbilder. Lagringen är låst till 30 dagar eller mer, utom att säkerhetshändelser kan behållas för alltid med -1.",
        "security": "Lagringsdagar för säkerhetshändelser",
        "foreverHint": "Använd -1 för att behålla säkerhetshändelser för alltid. Alla andra värden hålls vid 30 dagar eller mer.",
        "sensorActivity": "Lagringsdagar för sensoraktivitet",
        "heatmap": "Lagringsdagar för värmekartans analys",
        "recovery": "Dagar för återställbar tömning",
        "minimumHelp": "Minst 30 dagar.",
        "recoveryHelp": "Minst 30 dagar. Återställningsögonblicksbilder löper ut enligt den här lagringspolicyn och tas inte bort manuellt här.",
        "flushInterval": "Spara historik var (sekunder)",
        "flushIntervalHelp": "2–60 sekunder; standard 10. Ett strömavbrott kan förlora osparad informativ historik. Säkerhetsräknare och kvitton sparas omedelbart.",
        "mergeInterval": "Slå ihop historik var (minuter)",
        "mergeIntervalHelp": "1–1440 minuter; standard 15. Journalsparning fortsätter under sammanslagningar.",
        "rfLearningHelp": "Dessa intervall gäller även RF-inlärning. Historiklagring raderar inte RF-träningsdata."
      },
      "counts": {
        "visibleEvents": "Synliga händelser",
        "alarmTriggers": "Larmutlösningar",
        "sensorActivity": "Sensoraktivitet",
        "sensorProfiles": "Sensorprofiler",
        "visible_events": "Synliga händelser",
        "activity_days": "Aktivitetsdagar",
        "activity_events": "Aktivitetshändelser",
        "user_activity_days": "Användaraktivitetsdagar",
        "user_events": "Användarhändelser",
        "alarm_triggers": "Larmutlösningar",
        "alarm_trigger_events": "Utlösningshändelser",
        "sensor_stats": "Sensorprofiler",
        "activity_sessions": "Aktivitetssessioner",
        "heatmap_analytics": "Värmekartans analys",
        "security_events": "Säkerhetshändelser",
        "internalDiagnostics": "Intern diagnostik"
      },
      "scopes": {
        "sensorActivity": "Sensoraktivitet",
        "sensorActivityHelp": "Tar bort gamla rader med sensoraktivitet från Tidslinje och Sensorer.",
        "heatmapAnalytics": "Värmekartans analys",
        "heatmapAnalyticsHelp": "Tar bort gammal sensorprofilanalys från värmekartan.",
        "securityEvents": "Säkerhetshändelser",
        "securityEventsHelp": "Omfattar larmutlösningar och granskningsrader för användare/administratörer. Använd bara för avsiktligt underhåll."
      },
      "cleanup": {
        "title": "Städassistent",
        "description": "Förhandsgranska gamla poster före städning. En återställningsögonblicksbild skapas innan något tas bort.",
        "olderThan": "Ta bort poster äldre än (dagar)",
        "securityWarning": "Säkerhetshistoriken är känslig för granskning. Ta med den bara när du medvetet vill städa gamla larm- och användarposter.",
        "confirmSecurity": "Jag förstår att den här städningen omfattar säkerhetshändelser.",
        "olderThanHelp": "Minst 14 dagar. Förhandsgranska först för att bekräfta exakt vad som tas bort.",
        "fullWarning": "Den här städningen skulle ta bort all synlig Historik. Använd detta bara när du medvetet vill ha en städning som liknar en tömning.",
        "confirmFull": "Jag förstår att den här städningen tar bort all synlig Historik."
      },
      "purge": {
        "title": "Återställbar tömning",
        "description": "Töm synlig Historik direkt och behåll en återställningsögonblicksbild under det konfigurerade återställningsfönstret.",
        "warning": "Detta döljer aktuella data i panelen Historik direkt. En återställningsögonblicksbild behålls tillfälligt så att du kan återställa den från den här fliken.",
        "confirm": "Jag förstår att detta tömmer synlig Historik nu.",
        "confirmHelp": "Återställningsögonblicksbilden finns kvar tills lagringspolicyn låter den gå ut.",
        "quotaTitle": "Månatlig gräns för tömning",
        "quotaHelp": "{{remaining}} av {{limit}} återställbara tömningar återstår för {{month}}.",
        "quotaBlocked": "Den månatliga gränsen för återställbara tömningar är nådd. Nya tömningsögonblicksbilder blockeras till nästa månad."
      },
      "preview": {
        "title": "Förhandsgranskning",
        "cutoff": "{{total}} objekt skulle påverkas för poster äldre än {{days}} dagar.",
        "total": "{{total}} objekt skulle påverkas."
      },
      "recovery": {
        "title": "Återställningsögonblicksbilder",
        "description": "Ögonblicksbilder skapas före återställbar tömning eller städning och löper ut automatiskt.",
        "snapshotTitle": "Ögonblicksbild {{id}}",
        "created": "Skapad {{time}}",
        "expires": "Går ut {{time}}",
        "empty": "Inga återställningsögonblicksbilder finns tillgängliga.",
        "additiveHelp": "Återställning är additiv: den slår ihop återställda rader med aktuell Historik utan att ersätta nyare poster.",
        "retentionManagedHelp": "Ögonblicksbilder tas bara bort av lagringspolicyn, inte från det här underhållsgränssnittet."
      },
      "actions": {
        "saveSettings": "Spara lagringsinställningar",
        "previewCleanup": "Förhandsgranska städning",
        "runCleanup": "Kör städning",
        "previewPurge": "Förhandsgranska tömning",
        "purgeVisible": "Töm synlig historik",
        "restoreMerge": "Återställ med sammanslagning",
        "restoreReplace": "Återställ med ersättning",
        "deleteSnapshot": "Ta bort ögonblicksbild",
        "restoreSnapshot": "Återställ ögonblicksbild"
      },
      "messages": {
        "settingsSaved": "Historikinställningar sparade.",
        "purgeComplete": "Synlig historik tömdes och återställning är tillgänglig.",
        "cleanupComplete": "Historikstädningen slutförd.",
        "restoreComplete": "Återställningsögonblicksbilden återställd.",
        "snapshotDeleted": "Återställningsögonblicksbilden borttagen.",
        "heatmapSensorUnhidden": "Värmekartsraden återställd."
      },
      "errors": {
        "noHass": "Home Assistant-API:t är inte redo.",
        "loadFailed": "Det gick inte att läsa in historikunderhållsdata.",
        "saveFailed": "Det gick inte att spara historikinställningarna.",
        "previewFailed": "Det gick inte att förhandsgranska underhållsåtgärden.",
        "purgeFailed": "Det gick inte att tömma synlig historik.",
        "cleanupFailed": "Det gick inte att köra städningen.",
        "restoreFailed": "Det gick inte att återställa återställningsögonblicksbilden.",
        "deleteFailed": "Det gick inte att ta bort återställningsögonblicksbilden.",
        "heatmapDisplayFailed": "Det gick inte att uppdatera inställningarna för värmekartans visning."
      },
      "adminPinAction": "Administratörs-PIN för skyddade åtgärder",
      "adminPinActionHelp": "Krävs för att spara inställningar, köra städning, tömma synlig historik eller återställa ögonblicksbilder. Förhandsgranskningar behöver ingen PIN.",
      "pinRequired": "Ange en administratörs-PIN för att köra den här skyddade åtgärden.",
      "heatmapDisplay": {
        "title": "Visning av värmekarta",
        "description": "Hantera vilka analysrader som visas i värmekartan utan att ta bort historik eller sensoranalys.",
        "explanation": "Värmekartan visar nu som standard sensorer med aktivitet i det valda intervallet. Dolda rader döljs bara från visningen; larmhistorik och värmekartans analys finns kvar tills lagringsstädningen tar bort dem.",
        "analyticsRetentionHelp": "Lagringen av värmekartans analys styrs av lagringspolicyn ovan och är oberoende av värmekartans visningsintervall på 7/14/30 dagar.",
        "hiddenTitle": "Dolda värmekartsrader",
        "hiddenEmpty": "Inga värmekartsrader är dolda.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Visa igen"
      }
    },
    "appearancePreview": {
      "alarm": "Larmutlösning",
      "sensor": "Sensoraktivitet",
      "user": "Användaråtgärd",
      "title": "Förhandsgranskning av utseende"
    },
    "eventColorModes": {
      "themed": "Matcha valt tema",
      "semantic": "Behåll kategorifärger"
    },
    "appearance": "Utseende",
    "themeFamily": "Färgtema",
    "navigation": "Historikvy",
    "eventColors": "Händelsefärger",
    "search": "Sök i historiken",
    "colorMode": "Ljust och mörkt läge",
    "appearanceDescriptions": {
      "semantic": "Behåller distinkta larm-, sensor- och användarfärger så att händelsekategorier är direkt igenkännbara.",
      "themed": "Använder det valda färgtemat för händelseaccenter samtidigt som etiketter, ikoner och tillgänglig text bevaras.",
      "family": "Ändrar panelytor, ramar, accenter, diagram och valda kontroller utan att ändra händelsernas betydelse."
    },
    "searchPlaceholder": "Sök namn, åtgärder, sensorer, lägen och resultat"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 Larm utlöst",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 Larm påslaget",
      "message": "Läge: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 Larm påslaget",
      "message": "{{user_name}} slog på larmet · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 Larm avlarmat",
      "message": "Systemet avlarmat"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Larm avlarmat",
      "message": "{{user_name}} larmade av"
    },
    "failed_pin": {
      "title": "⚠️ Felaktigt PIN-försök",
      "message": "Möjlig obehörig åtkomst"
    },
    "locked_out": {
      "title": "🔒 Systemet låst",
      "message": "För många försök. Låst i {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "SOS- / Tvångslarm",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensor tyst",
      "message": "{{sensor}} inaktiv i {{days}} dagar"
    },
    "sensor_alert": {
      "title": "⚠️ Sensorlarm",
      "message": "{{sensor}} upptäckte aktivitet"
    },
    "sensor_alert_open": {
      "title": "⚠️ Sensorlarm",
      "message": "{{sensor_name}} öppnades"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Sensorlarm",
      "message": "{{sensor_name}} upptäckte rörelse"
    },
    "sensor_alert_water": {
      "title": "⚠️ Sensorlarm",
      "message": "{{sensor_name}} upptäckte vatten"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Sensorlarm",
      "message": "{{sensor_name}} upptäckte rök"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Sensorlarm",
      "message": "{{sensor_name}} upptäckte gas"
    },
    "sensor_alert_test": {
      "title": "🧪 Testlarm",
      "message": "Test av {{rule_name}}. Larmet utlöstes inte."
    },
    "alarm_still_active": {
      "title": "🚨 Larmet fortfarande aktivt",
      "message": "Larmet har varit aktivt i {{duration_text}}."
    },
    "alarm_escalation": {
      "title": "Larmeskalering",
      "message": "Larmet är fortfarande aktivt efter {{duration_text}}."
    },
    "sos_escalation": {
      "title": "SOS-eskalering",
      "message": "En SOS- / Tvångsincident är fortfarande aktiv efter {{duration_text}}."
    },
    "duress_escalation": {
      "title": "SOS-eskalering",
      "message": "En SOS- / Tvångsincident är fortfarande aktiv efter {{duration_text}}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Larm utlöst",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS-nödläge aktivt",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS-nödläge aktivt",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Avlarmning godkänd",
      "message": "Larmet avlarmades från aviseringsåtgärden."
    },
    "alarm_action_disarm_rejected": {
      "title": "Avlarmning avvisad",
      "message": "Larmet kunde inte avlarmas från aviseringsåtgärden."
    },
    "sos_action_clear_accepted": {
      "title": "SOS avslutat",
      "message": "SOS-incidenten avslutades."
    },
    "sos_action_clear_rejected": {
      "title": "SOS-avslut avvisat",
      "message": "SOS-incidenten kunde inte avslutas."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS kvitterat",
      "message": "SOS-incidenten kvitterades. Avsluta den när nödsituationen är löst."
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS-kvittering avvisad",
      "message": "SOS-incidenten kunde inte kvitteras."
    },
    "notification_action_expired": {
      "title": "Åtgärden har gått ut",
      "message": "Den här aviseringsåtgärden utan PIN har gått ut. Öppna RUBISE Home Alarm för aktuell status."
    },
    "notification_action_no_longer_applies": {
      "title": "Åtgärden gäller inte längre",
      "message": "Den här aviseringsåtgärden stämmer inte längre med aktuellt larm- eller incidenttillstånd."
    },
    "alarm_still_triggered_reminder": {
      "title": "Larmet fortfarande utlöst",
      "message": "Larmet har varit utlöst i {{duration_text}}. Senaste sensor: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Larmet fortfarande utlöst",
      "message": "Larmet har varit utlöst i {{duration_text}}. Senaste sensor: {{sensor}}."
    },
    "sos_still_active_reminder": {
      "title": "SOS-incident fortfarande aktiv",
      "message": "Incident {{incident_id}} har varit aktiv i {{duration_text}}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS-incident fortfarande aktiv",
      "message": "Incident {{incident_id}} har varit aktiv i {{duration_text}}."
    },
    "duress_still_active_reminder": {
      "title": "SOS-incident fortfarande aktiv",
      "message": "Incident {{incident_id}} har varit aktiv i {{duration_text}}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS-incident fortfarande aktiv",
      "message": "Incident {{incident_id}} har varit aktiv i {{duration_text}}."
    },
    "entry_delay_started": {
      "title": "Ingångsfördröjning startad",
      "message": "{{sensor_name}} öppnades medan {{alarm_state_label}}. Larma av inom {{remaining_text}} för att förhindra larmet."
    },
    "entry_delay_started_actionable": {
      "title": "Ingångsfördröjning startad",
      "message": "{{sensor_name}} öppnades medan {{alarm_state_label}}. Larma av inom {{remaining_text}} för att förhindra larmet."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Ingångsfördröjning avlarmad",
      "message": "Varningen om ingångsfördröjning avlarmades."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Avlarmning under ingångsfördröjning avvisad",
      "message": "Varningen om ingångsfördröjning kunde inte avlarmas från aviseringsåtgärden."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Snabbpåslag tillgängligt",
      "message": "{{departure_entity_name}} lämnade hemmet. Tryck för att slå på larmet i läget {{mode_label}}."
    },
    "smart_arm_confirmation": {
      "title": "Slå på larmet?",
      "message": "{{rule_name}} vill slå på larmet i läget {{mode_label}}."
    },
    "phone_departure_arm_success": {
      "title": "Larm påslaget {{mode_label}}",
      "message": "Larmet slogs på vid telefonavresa kl. {{time}} efter att {{departure_subjects}} lämnat."
    },
    "phone_departure_arm_blocked": {
      "title": "Påslagsbegäran ej tillämpad",
      "message": "Larmet är redan påslaget i läget {{current_mode}}. Larma av och slå på igen för att byta läge."
    },
    "phone_departure_arm_failed": {
      "title": "Påslag vid avresa misslyckades",
      "message": "{{mode_label}} kunde inte begäras efter avresan. Orsak: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "Påslag vid avresa hoppades över",
      "message": "{{profile_name}} begärde inte påslag. Orsak: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Påslagsbegäran ej tillämpad",
      "message": "Larmet är redan påslaget i läget {{current_mode}}. Larma av och slå på igen för att byta läge."
    },
    "sensor_battery_low": {
      "title": "🪫 Lågt batteri",
      "message": "Batteriet i {{sensor}} är lågt"
    },
    "sensor_offline": {
      "title": "📴 Sensor offline",
      "message": "{{sensor}} slutade rapportera"
    },
    "sensor_tamper": {
      "title": "⚠️ Sensorsabotage",
      "message": "{{sensor}} rapporterar sabotage"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirenen tystad",
      "message": "Sirenen tystades. Larmet är fortfarande utlöst."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirenen inte tystad",
      "message": "Sirenen kunde inte tystas från aviseringsåtgärden."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Påslaget med öppna sensorer",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Kortstorlek",
        "description": "Skala larmkortet i Översikt för kontrollpaneler, surfplattor eller väggpaneler.",
        "custom": "Anpassad storlek",
        "percent": "{{value}} %"
      },
      "sos": {
        "title": "Visning av SOS / Tvång",
        "description": "Styr hur det smarta larmkortet visar aktiva nödincidenter. Tyst tvång förblir dolt om det inte uttryckligen aktiveras.",
        "showSosIncidents": {
          "label": "Visa SOS-incidenter",
          "description": "Visa synliga SOS- eller högljudda panikincidenter på kortet."
        },
        "showDuressIncidents": {
          "label": "Visa tvångsincidenter",
          "description": "Visa incidenter med tyst tvång på det här kortet. Låt det vara av för delade eller offentliga kontrollpaneler."
        },
        "showButton": {
          "label": "Visa synlig SOS-knapp",
          "description": "Lägger till en SOS-knapp som måste hållas nere för att bekräfta. Den är avstängd som standard för att undvika oavsiktliga panikåtgärder."
        },
        "holdSeconds": {
          "label": "Hålltid för SOS-knappen",
          "description": "Hur länge den synliga SOS-knappen måste hållas nere innan bekräftelsen visas."
        },
        "showAcknowledge": {
          "label": "Visa åtgärden Kvittera",
          "description": "Låt kortet kvittera aktiva incidenter när backend-policyn tillåter det."
        },
        "showClear": {
          "label": "Visa åtgärden Avsluta",
          "description": "Låt kortet avsluta aktiva incidenter när backend-policyn tillåter det."
        }
      }
    },
    "editor": {
      "size": "Kortstorlek",
      "custom": "Anpassad",
      "customSize": "Anpassad storlek",
      "theme": "Tema",
      "matchThemeElements": "Anpassa kontroller efter temat",
      "themeGlow": "Temaglöd",
      "everyday": "Vardag",
      "appearance": "Utseende",
      "changed": "Ändrad",
      "showHeaderIcon": "Visa rubrikikon",
      "pinTakeoverEnabled": "Skärm för PIN-bekräftelse",
      "pinTakeoverTimeout": "Tidsgräns för PIN-bekräftelse",
      "keypadButtonSize": "Knappstorlek på knappsatsen",
      "keypadDensity": "Avstånd på knappsatsen",
      "advancedKeypad": "Knappsatsalternativ",
      "keypadMode": "Knappsatsens beteende",
      "activeSensorLimit": "Antal visade aktiva sensorer",
      "recentActivityLimit": "Antal visade senaste aktiviteter",
      "general": "Allmänt",
      "entity": "Entitet",
      "name": "Namn",
      "content": "Innehåll",
      "keypadPin": "Knappsats och PIN",
      "feedback": "Återkoppling"
    },
    "keypad": {
      "size": {
        "auto": "Auto",
        "small": "Liten",
        "medium": "Medel",
        "large": "Stor",
        "xl": "Extra stor",
        "custom": "Anpassad"
      },
      "density": {
        "compact": "Kompakt",
        "balanced": "Balanserad",
        "comfortable": "Bekväm"
      }
    },
    "takeover": {
      "title": "Bekräfta kommando",
      "prompt": "Ange en giltig PIN för att bekräfta {{action}}.",
      "cancel": "Avbryt",
      "ok": "OK",
      "timeout": "Avbryts om {{seconds}} s",
      "accepted": "Kommandot godkändes",
      "cancelled": "PIN-inmatningen avbröts",
      "expired": "PIN-inmatningen tog för lång tid",
      "invalidPin": "Ogiltig PIN",
      "lockedOut": "Utelåst",
      "commandRejected": "Kommandot avvisades"
    },
    "layouts": {
      "monitorLabel": "Sensorövervakning",
      "recentCount": "{{count}} senaste",
      "recentCount_one": "{{count}} senaste"
    },
    "sos": {
      "title": "SOS-incident aktiv",
      "duressTitle": "Nödincident aktiv",
      "active": "Aktiv",
      "acknowledged": "Kvitterad",
      "activeFor": "aktiv i {{time}}",
      "source": "Källa: {{source}}",
      "acknowledge": "Kvittera",
      "acknowledgeWithPin": "Kvittera med PIN",
      "clear": "Avsluta",
      "clearWithPin": "Avsluta med PIN",
      "acknowledgeCommand": "Kvittera SOS-incident",
      "clearCommand": "Avsluta SOS-incident",
      "noActiveIncident": "Ingen aktiv SOS-incident",
      "button": "SOS",
      "buttonAria": "Håll nere för att starta SOS-nödläge",
      "buttonHold": "Håll {{seconds}} s",
      "behaviors": {
        "silent_duress": "Tyst tvång",
        "silent_disarm": "Tyst tvång",
        "loud_panic": "Högljudd panik",
        "incident_only": "Endast incident",
        "trigger_alarm": "Utlös larm",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "Senaste aktivitet:",
      "lastActivityShortLabel": "Senast:"
    },
    "more": {
      "showAll": "Visa alla",
      "back": "Tillbaka",
      "close": "Stäng",
      "recentActivityTitle": "Senaste aktivitet",
      "activeSensorsTitle": "Aktiva sensorer",
      "count": "{{count}} objekt",
      "count_one": "{{count}} objekt"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "Aktivitetstid",
        "elapsed": "Hur länge sedan",
        "clock": "Klockslag",
        "both": "Båda"
      },
      "moreViewMode": {
        "label": "Vy för fler detaljer",
        "takeover": "Kortskärm",
        "dialog": "Popup"
      },
      "iconUrl": {
        "label": "Egen ikon-URL",
        "description": "Valfri bild-URL. Om den inte är tillgänglig används RUBISE-emblemet."
      },
      "hiddenAction": {
        "title": "Dold åtgärd",
        "enabled": "Aktivera dold åtgärd",
        "description": "Valfri dold gest för nöd-/SOS-åtgärder utan att visa en synlig SOS-knapp.",
        "gesture": "Gest",
        "gestures": {
          "disabled": "Inaktiverad",
          "cornerTopLeft": "Håll nere övre vänstra hörnet",
          "cornerTopRight": "Håll nere övre högra hörnet",
          "cornerBottomLeft": "Håll nere nedre vänstra hörnet",
          "cornerBottomRight": "Håll nere nedre högra hörnet",
          "holdDisarm": "Håll nere Larma av",
          "holdPinButton": "Håll nere en knapp på knappsatsen"
        },
        "holdSeconds": "Hålltid",
        "pinButton": "Knapp på knappsatsen",
        "confirm": "Kräv bekräftelse",
        "disarmWarning": "Om Larma av öppnar PIN-bekräftelse, konfigurera en gest med en knapp på knappsatsen som reserv."
      }
    },
    "hiddenAction": {
      "ready": "Åtgärden är klar",
      "confirm": "Bekräfta",
      "cancel": "Avbryt",
      "sent": "Åtgärden skickades",
      "failed": "Åtgärden misslyckades",
      "prompt": "Bekräfta eller avbryt den här åtgärden."
    },
    "credentialAuth": {
      "ready": "{{user}} har autentiserats",
      "nextAction": "Nästa tillåtna åtgärd för att larma på eller av använder den här behörigheten."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Smart RUBISE Home Alarm-kort",
      "description": "Registrera RUBISE-kortresursen och starta sedan om eller läs in Home Assistant igen innan du lägger till kortet på din kontrollpanel.",
      "resource": {
        "title": "Kortresurs",
        "register": "Registrera resursen för det smarta kortet",
        "check": "Kontrollera resursen",
        "installed": "Installerad",
        "missing": "Saknas",
        "reloadRequired": "Registrerad",
        "manualRequired": "Manuell konfiguration krävs",
        "unknown": "Okänd",
        "registered": "Registrerad",
        "refreshNotice": "Resursen är registrerad. Starta om eller läs in Home Assistant igen innan du lägger till RUBISE-kortet i kontrollpanelsredigeraren.",
        "reloadNotice": "Starta om eller läs in Home Assistant igen innan du lägger till RUBISE-kortet i kontrollpanelsredigeraren.",
        "refreshHelp": "Om kortet inte visas i kortväljaren, starta om eller läs in Home Assistant igen och öppna sedan kontrollpanelsredigeraren på nytt.",
        "refreshButton": "Läs in Home Assistant igen",
        "refreshConfirm": "Läsa in Home Assistant igen nu? Osparade ändringar i kontrollpanelen kan gå förlorade."
      },
      "suggestions": {
        "title": "Konfigurationsförslag",
        "expert": {
          "title": "Expert",
          "description": "Registrera kortresursen och lägg sedan till kortet manuellt på valfri kontrollpanel."
        },
        "recommended": {
          "title": "Rekommenderas",
          "description": "Använd det smarta RUBISE-kortet som ditt huvudsakliga larmkort. Lägg till det manuellt i Översikt efter att du har registrerat resursen. Du kan själv ta bort eller dölja Home Assistants standardlarmkort om du bara vill ha ett synligt kort."
        },
        "compatibility": {
          "title": "Kompatibilitet",
          "description": "Använd båda korten. Låt Home Assistants standardlarmkort vara synligt och lägg till det smarta RUBISE-kortet bredvid."
        }
      },
      "manual": {
        "title": "Manuell kortkonfiguration",
        "subtitle": "Resurs-URL och exempel-YAML för avancerad/manuell konfiguration.",
        "resourceUrl": "Resurs-URL",
        "resourceType": "Resurstyp",
        "module": "JavaScript-modul",
        "cardYaml": "Kort-YAML",
        "copyResource": "Kopiera resurs-URL",
        "copyYaml": "Kopiera kort-YAML",
        "copied": "Kopierad"
      }
    },
    "header": {
      "title": "Larmkort",
      "description": "Registrera RUBISE-kortresursen, starta om eller läs in Home Assistant igen och lägg sedan till och konfigurera varje RUBISE-kort från kontrollpanelens kortredigerare.",
      "guidance": "Varje kontrollpanelskort kan ha egen layout, storlek, tema, knappsatsbeteende och sensorvisning. Inställningar per kort har företräde."
    }
  },
  "notificationsHelp": {
    "tab": "Hjälp",
    "copy": "Kopiera",
    "sections": {
      "rules": "Regler",
      "groups": "Grupper",
      "general": "Allmänt",
      "devices": "Enheter",
      "escalation": "Eskalering",
      "quickSetup": "Fullständig konfiguration",
      "editor": "Meddelanderedigerare",
      "testing": "Testchecklista",
      "troubleshooting": "Felsökning",
      "history": "Aviseringshistorik",
      "security": "Integritet och säkerhet",
      "overview": "Så fungerar aviseringar",
      "actionable": "Aviseringar med åtgärder",
      "reminders": "Påminnelser vid fortsatt utlöst larm",
      "transports": "Måltyper och kompatibilitet"
    },
    "copied": "Kopierad",
    "historyResults": {
      "failed": {
        "title": "Misslyckades",
        "description": "RUBISE försökte genomföra förfrågan, men den misslyckades eller fick tidsgränsfel. Förklaringen är sanerad."
      },
      "skipped": {
        "title": "Hoppades över",
        "description": "RUBISE skickade avsiktligt inte till det här målet eftersom det var inaktiverat, tomt, filtrerat, avdubblerat eller ersatt."
      },
      "interrupted": {
        "title": "Avbruten",
        "description": "RUBISE startades om eller lästes in igen innan resultatet var känt."
      },
      "pending": {
        "description": "Förfrågan startade men har ännu inget slutligt tjänsteresultat.",
        "title": "Väntar"
      },
      "accepted": {
        "description": "Home Assistant slutförde notify-tjänsteanropet. Detta bevisar inte att telefonen visade det eller att en människa läste.",
        "title": "Godkänd"
      }
    },
    "content": {
      "escalationEventTitle": "Home Assistant-händelse",
      "placeholderTitle": "Platshållare",
      "groupsPurposeTitle": "Varför använda grupper",
      "ruleSeverityTitle": "Händelsens allvarlighetsgrad",
      "timerModeTitle": "Timerpåminnelse",
      "alarmEscalationTitle": "Larmeskalering",
      "severityTitle": "Allvarlighetsbeteende",
      "escalationTargetsTitle": "Ytterligare mål",
      "actionableOptionalTitle": "Valfritt av design",
      "compatibilityTitle": "Kompatibilitetsläge",
      "languageTemplatesTitle": "Språkmallar",
      "rulesPurposeTitle": "Händelsedirigeringsregler",
      "generalEnableTitle": "Aktivera aviseringar",
      "groupResolutionTitle": "Utvidgning per enhet",
      "activityGatedTitle": "Kräv ny aktivitet",
      "replaceIncidentTitle": "Ersätt per incident",
      "deviceLanguageTitle": "Aviseringsspråk",
      "platformTitle": "Plattformsfunktioner",
      "sosActionsTitle": "SOS-incidentåtgärder",
      "currentRegistryTitle": "Aktuellt händelseregister",
      "noPinActionsTitle": "Åtgärder utan PIN",
      "validationTitle": "Förhandsgranskning och validering",
      "historyRetentionTitle": "Lagring och rensning",
      "generalShortcutsTitle": "Genvägar till konfiguration",
      "writingTitle": "Att skriva användbara meddelanden",
      "emptyGroupTitle": "Tomma eller inaktiverade grupper",
      "reminderRepeatTitle": "Upprepning och maximalt antal",
      "defaultModeTitle": "Standardläge för aviseringar",
      "deviceTemplatesTitle": "Enhetsspecifika mallar",
      "sharedEngineTitle": "En gemensam leveransmotor",
      "volumeOverrideTitle": "Åsidosättning av volym och enhet",
      "reminderEscalationTitle": "Påminnelse kontra eskalering",
      "sosEscalationTitle": "SOS- och Tvångseskalering",
      "editorDeliveryTitle": "Åsidosättning av leveransbeteende",
      "historyGroupsTitle": "Grupper och fastställda enheter",
      "historyDismissedTitle": "Händelser för mottagen och rensad",
      "historyPrivacyTitle": "Meddelandeförhandsgranskning och integritet",
      "earlyActivityTitle": "Aktivitet före intervallet",
      "disarmActionTitle": "Avlarmning och PIN-verifiering",
      "receiptTitle": "Kvittenspolicy för Companion",
      "ruleTemplateDifferenceTitle": "Dirigeringsregler kontra mallar",
      "durableActionsTitle": "Bestående PIN-skyddade åtgärder",
      "deliveryKeysTitle": "Tillgängliga nycklar för leveransbeteende",
      "ruleTargetsTitle": "Mål och skydd mot dubbletter",
      "deviceIdentityTitle": "Målets identitet och transport",
      "editorReceiptTitle": "Åsidosättning av kvittenspolicy",
      "groupHistoryTitle": "Historik efter konfigurationsändringar",
      "receiptKeysTitle": "Tillgängliga nycklar för kvittenspolicy",
      "historyReceiptsTitle": "Tjänstegodkännande kontra kvittens",
      "deviceLanguageBody": "Varje enhet kan få sitt eget språk oberoende av panelspråket.",
      "compatibilityBody": "Skicka livscykelmeddelanden separat för enheter med begränsat stöd för ersättning.",
      "groupsPurposeBody": "Grupper ger återanvändbara mottagaruppsättningar, till exempel administratörer eller nödkontakter.",
      "historyGroupsBody": "Ett grupputskick skapar en post per fastställd enhet och bevarar den ursprungliga vägen.",
      "escalationTargetsBody": "Eskaleringsmål kontaktas efter fördröjningen och ersätter inte de omedelbara händelsemålen.",
      "openRubiseBody": "Öppna RUBISE navigerar till rätt panel. Den ändrar inte själv larm- eller incidenttillstånd.",
      "activityGatedBody": "En påminnelse skickas först efter kvalificerande ny sensoraktivitet medan larmet förblir utlöst.",
      "ruleSeverityBody": "Allvarlighetsgraden påverkar enhetens beteende om det inte finns en mer specifik händelse- eller Meddelanderedigerar-åsidosättning.",
      "actionableOptionalBody": "En avisering kan förbli enbart informativ. Aktivera åtgärder bara där fjärrstyrning är lämplig.",
      "templateFallbackDiagram": "enhetsåsidosättning\n  -> språkets händelseåsidosättning\n  -> grundmall för händelsen\n  -> säker inbyggd reserv",
      "escalationEventBody": "En valfri händelse låter avancerade automationer reagera. Använd ett stabilt namn och undvik hemligheter i payloads.",
      "sosActionsBody": "SOS-åtgärder för kvittering eller avslut använder incidentkontrollens policy och konfigurerad auktoriseringsväg.",
      "clearReplaceBody": "Rensa den tidigare visningen innan det nyare steget skickas, utan att göra bestående åtgärder eller historik ogiltiga.",
      "deviceTemplatesBody": "En enhetsåsidosättning kan specialisera en slutpunkt. Håll åsidosättningar sällsynta så att gemensam formulering förblir hanterbar.",
      "ruleTemplateDifferenceBody": "Regler svarar på vem som får en händelse. Meddelanderedigeraren svarar på vad de ser och kan åsidosätta leveransbeteendet.",
      "rulesPurposeBody": "Regler avgör vilka enheter eller grupper som får varje strukturerad händelse. De matchar inte återgivna meddelanderubriker.",
      "disarmActionBody": "PIN-skyddad Larma av öppnar det säkra RUBISE-flödet. PIN-koder lagras aldrig i mallar eller Aviseringshistorik.",
      "validationBody": "Förhandsgranska varje språk och testa den avsedda enheten, långa namn, åtgärdsetiketter, allvarlighetsgrad, beteende och kvittenser.",
      "historyRetentionBody": "Rensning tar bara bort leveransposter för aviseringar, inte Larmhistorik, SOS-historik, konfiguration eller incidenter.",
      "noPinActionsBody": "Åtgärder utan PIN kräver uttrycklig konfiguration och begränsat omfång; de får inte bli återanvändbara permanenta kontroller.",
      "replaceIncidentBody": "Ett högre livscykelsteg kan visuellt ersätta ett tidigare steg. Larm utlöst måste förbli nyare än Ingångsfördröjning.",
      "escalationSafety": "Eskalering kan avisera ytterligare personer eller avslöja SOS-tillstånd. Testa fördröjningar, upprepningsgränser, mottagare och lyssnare.",
      "historyDismissedBody": "Tidsstämplar för mottagen och rensad som stöds är bevis på enhetsinteraktion. Rensad kan betyda avfärdad eller ersatt.",
      "groupHistoryBody": "Historiken behåller säkra ögonblicksbilder av mål- och gruppnamn under sin lagringsperiod utan att behålla tjänstbehörigheter.",
      "placeholderBody": "Använd bara platshållare som anges för händelsen. Testa saknat valfritt sammanhang i stället för att i tysthet infoga orelaterade data.",
      "quickSetupIntro": "Slutför dessa steg i ordning för en förutsägbar första konfiguration. Testa varje lager innan du lägger till eskalering eller enhetsåsidosättningar.",
      "alarmEscalationBody": "Konfigurera fördröjning, allvarlighetsgrad, ytterligare mål, valfri händelse, upprepningsintervall och max antal upprepningar för olösta larm.",
      "sosEscalationBody": "SOS-eskalering är oberoende. Tyst tvång kan avslöja nödstatus, så välj betrodda mål och testa flödet.",
      "editorDeliveryBody": "Ärv behåller normalt beteende. Uttryckligt Tyst, Vibration eller Ljud åsidosätter händelsemallen och registreras i historiken.",
      "escalationIntro": "Eskalering körs bara när ett larm eller en SOS-incident förblir olöst efter sin fördröjning. Omedelbara mål aviseras först.",
      "testingIntro": "Testa från enkel leverans till livscykelbeteende. Ett grundläggande test bevisar inte larmdirigering, åsidosättning, åtgärder eller kvittenser.",
      "emptyGroupBody": "En grupp utan aktiverade mål kan inte leverera. RUBISE registrerar ett säkert överhoppat resultat och hittar inte på en reservmottagare.",
      "historyIntro": "Aviseringshistorik är en operativ post med kort lagring som förklarar varför RUBISE valde ett mål och vad den kunde verifiera.",
      "deviceIdentityBody": "Välj det exakta upptäckta målet eller identifieraren för slutpunkten. Ett vänligt RUBISE-namn är bara en etikett; leveransen använder den sparade måltypen och transportidentifieraren.",
      "severityBody": "Information, Varning, Kritisk och Nödläge kan resultera i tyst, vibration eller ljud. Uttryckliga åsidosättningar i Meddelanderedigeraren går före.",
      "generalShortcutsBody": "Använd genvägarna under Allmänt för att gå direkt till relaterade inställningar. Att byta flik bevarar utkastvärden som redan finns i Aviseringar.",
      "reminderRepeatBody": "Upprepningstiden styr senare påminnelser. Ett maximum begränsar utskicken; noll kan fortsätta tills det är löst där gränssnittet anger det beteendet.",
      "actionableIntro": "Aviseringar med åtgärder lägger till kommandon som Larma av eller Öppna RUBISE. Förfrågningar går fortfarande genom RUBISE:s auktorisering och tillståndskontroller.",
      "timerModeBody": "När ny aktivitet inte krävs påminns det enligt det konfigurerade intervallet. Meddelandets fokus är fortfarande hur länge larmet har varit utlöst.",
      "actionSecurityWarning": "Behandla aviseringar med åtgärder som fjärrkontroller. Föredra PIN-skydd, betrodda enheter och den minst kraftfulla åtgärdsuppsättning som krävs.",
      "languageTemplatesBody": "Redigera en händelse och ett språk i taget. Enhetens språk väljer den återgivna katalogen och saknad anpassad text följer reservkedjan.",
      "reminderEscalationBody": "Påminnelser håller nuvarande mottagare informerade. Eskalering kan kontakta ytterligare mottagare eller skicka en automationshändelse efter en ny fördröjning.",
      "writingBody": "Inled med livscykelfakta, sedan källa och tidpunkt. För påminnelser är larmets varaktighet det primära och sensoraktivitet stödjande sammanhang.",
      "historyReceiptsBody": "Godkänd betyder att Home Assistant slutförde tjänsteanropet. Bekräftad av Companion betyder att en korrelerad appshändelse kom. Ingen av dem bevisar att en människa läste.",
      "platformBody": "Android och iOS skiljer sig i kanaler, ersättning, kvittenser och åtgärder. RUBISE tillämpar de säkra fält som stöds och håller dirigeringen konsekvent.",
      "editorIntro": "Meddelanderedigeraren anpassar registrerade händelserubriker, texter, beteende, kvittenspolicy och åtgärder utan att ändra dirigeringsreglerna.",
      "earlyActivityBody": "Aktivitet kan observeras innan en påminnelse är aktuell. Motorn väntar på den konfigurerade tidsspärren i stället för att skicka okontrollerade dubbletter.",
      "editorReceiptBody": "Ärv använder enhetens policy. Begär kvittens ber Companion-appar som stöds om korrelationshändelser. Inte begärd undviker väntan.",
      "globalDisableWarning": "Att inaktivera aviseringar kan ta bort fjärrvarnings- och styrvägar. Verifiera lokala sirener och paneler oberoende innan du förlitar dig på den här konfigurationen.",
      "overrideWarning": "Åsidosättning av ljud eller volym kan gå förbi en telefons vanliga volym- eller fokusförväntningar. Reservera den för avsiktliga brådskande vägar och testa varje enhet.",
      "durableActionsBody": "En nyare avisering eller visuell ersättning gör inte en äldre PIN-skyddad åtgärd ogiltig. En giltig PIN och aktuellt tillstånd avgör resultatet.",
      "volumeOverrideBody": "Plattformsåsidosättningar i payloaden kan gå förbi telefonens vanliga ljudbeteende för valda allvarlighetsgrader. Stödet skiljer sig mellan operativsystem och appversioner.",
      "securityIntro": "Aviseringar kan avslöja hushållets tillstånd och ge fjärrstyrning. Tillämpa minsta möjliga behörighet på mottagare, åtgärder, förhandsgranskningar och brådskande åsidosättningar.",
      "historyPrivacyBody": "Lagring av förhandsgranskning är avstängd som standard. PIN-koder, åtgärdstoken, behörigheter, tagg-ID:n, koordinater, tjänstehemligheter och råa payloads får aldrig lagras.",
      "deliveryOrderBody": "RUBISE fastställer först en uttrycklig åsidosättning i Meddelanderedigeraren, sedan händelse- och larmströmspolicy, sedan allvarlighetsbeteende och slutligen enhetens standard.",
      "remindersIntro": "Påminnelser vid fortsatt utlöst larm rapporterar att ett larm förblir Utlöst. De är separata från den första aviseringen Larm utlöst och från aviseringar som bara gäller sensorer.",
      "ruleTargetsBody": "Välj bara mottagare som behöver händelsen. Direkta enheter och grupper kan lösas till samma slutpunkt; dirigeringen tillämpar dubblettskydd per händelse och mål.",
      "groupResolutionBody": "Vid sändning utvidgas en grupp till aktiverade enheter. Varje mål får sitt eget språk, beteende, tjänsteanrop och sin egen Historikpost samtidigt som gruppvägen bevaras.",
      "defaultModeBody": "Larmutlösningshändelser och händelser utan ett mer specifikt beteende använder enhetens standard. Allvarlighetsetiketter klassificerar andra händelser och ersätter inte standarden för larmströmmen.",
      "currentRegistryBody": "Det körande systemet rapporterar {{count}} registrerade definitioner av aviseringshändelser. Tekniska ID:n visas för automation och felsökning; vanliga meddelanden använder översatta etiketter.",
      "currentRegistryBody_one": "Det körande systemet rapporterar {{count}} registrerad definition av aviseringshändelser. Tekniska ID:n visas för automation och felsökning; vanliga meddelanden använder översatta etiketter.",
      "receiptBody": "Att Home Assistant godkänner bevisar bara att notify-anropet slutfördes. Companion-appar som stöds kan senare skicka händelser om mottagen eller rensad avisering. Det är appsignaler, inte bevis på att en person läste meddelandet.",
      "devicesIntro": "En aviseringsenhet är ett RUBISE-mål som backas av en typad Home Assistant-transport. Den lagrar språk, standardbeteende, allvarlighetsbeteende, kvittenspolicy, plattformsmetadata och funktioner oberoende av sin vänliga etikett.",
      "entryTriggeredBoundary": "Ingångsfördröjning är bara en varning före utlösning. Om larmet övergår till Utlöst skapar och dirigerar RUBISE Larm utlöst självständigt. Ingångsfördröjning får aldrig undertrycka eller ersätta den.",
      "generalEnableBody": "Den globala brytaren styr RUBISE:s aviseringsutskick. Att stänga av den pausar normala utskick men ändrar inte larmtillstånd, incidenter, regler, enhetsposter eller Home Assistant-aviseringar som skapats på annat håll.",
      "overviewIntro": "RUBISE skapar en strukturerad händelse, fastställer regler och mål, återger rätt språk och mall, tillämpar leveransbeteende, ber Home Assistant anropa varje notify-tjänst och registrerar ett leveransresultat per fastställd enhet.",
      "pipelineDiagram": "RUBISE-händelse\n  -> händelsekonfiguration och dirigeringsregler\n  -> grupp- och enhetsupplösning\n  -> språk och meddelandemall\n  -> allvarlighetsgrad och leveransbeteende\n  -> Home Assistant notify-tjänst\n  -> valfri Companion-kvittens\n  -> Aviseringshistorik",
      "sharedEngineBody": "Larmlivscykel, SOS, Sensoraviseringar, påminnelser, eskalering, tillfällig åtkomst, telefonavresa, systemmeddelanden och testutskick använder samma modell för enheter, grupper, beteende, språk och historik. Ett misslyckat historikskrivande får aldrig blockera en larm- eller SOS-avisering.",
      "deliveryOrderTitle": "Ordning för fastställande av beteende",
      "openRubiseTitle": "Öppna RUBISE",
      "clearReplaceTitle": "Rensa och ersätt",
      "mobileAppTransportTitle": "Mobilapp",
      "html5TransportTitle": "Webbläsarpush (HTML5)",
      "notifyEntityTransportTitle": "Notify-entitet",
      "legacyTransportTitle": "Äldre notify-tjänst",
      "eventOutputTransportTitle": "Händelseutgång",
      "transportDiscoveryTitle": "Upptäckt och ägande",
      "transportReceiptTitle": "Gränser för godkännande och kvittens",
      "legacyTransportBody": "Anropar en uttryckligen konfigurerad notify-tjänst för integrationer som inte exponerar en notify-entitet. Detta bevarar kompatibiliteten, men tjänstspecifika alternativ behandlas inte som portabla funktioner.",
      "transportsIntro": "RUBISE normaliserar flera Home Assistant-aviseringstransporter till en dirigeringsmodell. Måltypen avgör vilka leveransfunktioner som finns; funktioner som inte stöds utelämnas i stället för att gissas.",
      "capabilityNegotiationTitle": "Funktionsmedveten leverans",
      "mobileAppTransportBody": "Anropar en notify.mobile_app_*-tjänst som ägs av en registrering i Companion-appen. Det är den rikaste måltypen och kan stödja åtgärdsknappar, leveransalternativ för Android eller iOS, ersättningsbeteende och Companion-kvittenshändelser.",
      "transportDiscoveryBody": "Upptäckt använder Home Assistants register- och tjänstmetadata där det finns. Granska tvetydiga kandidater manuellt; RUBISE får inte tilldela ägande genom luddig namnmatchning eller i tysthet omdirigera ett mål till en annan hushållsenhet.",
      "notifyEntityTransportBody": "Anropar en upptäckt notify.*-entitet via Home Assistants notify-åtgärd som stöds. Funktionerna beror på integrationen som äger entiteten, så RUBISE skickar det portabla kuvertet med rubrik och meddelande om inte rikare stöd deklareras.",
      "html5TransportBody": "Använder Home Assistants HTML5-push för registrerade webbläsare. Webbläsarbehörigheter, bakgrundsbegränsningar och prenumerationens hälsa påverkar leveransen. Om en registrering löper ut, registrera webbläsaren igen, läs in HTML5 Push Notifications igen, kontrollera igen och ersätt den sparade slutpunkten när en ny visas. RUBISE bevarar det stabila målet och dess vägar. Åtgärder enbart för mobil, plattformskanaler och Companion-kvittensbekräftelse antas inte.",
      "capabilityNegotiationBody": "Åtgärder, kvittensförfrågningar, ljudåsidosättningar, plattformspayloads och ersättningsmetadata tillämpas bara när målet deklarerar stöd. Språk, mallar, grupper, regler och Historik är gemensamma för varje måltyp.",
      "eventOutputTransportBody": "Skickar en Home Assistant-händelse med ett avgränsat, versionerat aviseringskuvert. Den är avsedd för automationer och kompatibilitetsbryggor, inte som bevis på enhetsleverans. Lägena direkt och delad händelse samt standard- eller minimala förinställningar styr dirigering och detaljnivå.",
      "eventOutputPrivacyHelp": "Händelseutgångar kan exponera återgivet aviserings- och larmsammanhang för automationer. Använd minimal utdata där det är möjligt, validera schemaversionen och vidarebefordra bara nödvändiga fält. RUBISE inkluderar aldrig PIN-koder, åtgärdstoken, behörighetshemligheter eller råa platskoordinater i det kanoniska kuvertet.",
      "transportReceiptBody": "Godkänd betyder att Home Assistant slutförde tjänste- eller åtgärdsanropet. Companion-mål som stöds kan senare bekräfta en appkvittens, och HTML5-webbläsare som stöds kan skicka återanrop om mottagen, klickad eller stängd. Andra notify-entiteter, äldre tjänster och Händelseutgångar kan sakna jämförbar kvittens från enheten, så Historik får inte kalla dem levererade eller lästa."
    },
    "context": {
      "open": "Öppna hjälp för {{section}}",
      "description": "Behöver du vägledning för det här avsnittet? Öppna motsvarande ämne utan att lämna Aviseringar."
    },
    "tests": {
      "group": {
        "title": "Gruppexpansion",
        "description": "Bekräfta ett historikresultat för varje fastställd enhet."
      },
      "severity": {
        "title": "Allvarlighetsbeteende",
        "description": "Testa mappningarna för Information, Varning, Kritisk och Nödläge."
      },
      "actionable": {
        "title": "Åtgärdsauktorisering",
        "description": "Testa giltiga och ogiltiga PIN-koder, tillståndsavvisning, bestående äldre åtgärder och incidentkontroll."
      },
      "basic": {
        "title": "Grundläggande enhetsleverans",
        "description": "Skicka ett vanligt test till varje konfigurerad enhet."
      },
      "reminder": {
        "title": "Påminnelse vid fortsatt utlöst larm",
        "description": "Verifiera tidpunkt, aktivitetsstyrning, larmfokuserad formulering och stoppbeteende."
      },
      "override": {
        "title": "Åsidosättning av ljud och volym",
        "description": "Verifiera brådskande händelser på den riktiga telefonen med dess fokus- och volyminställningar."
      },
      "escalation": {
        "title": "Eskaleringsfördröjning och upprepningar",
        "description": "Verifiera ytterligare mål, händelseutskick, intervall och maximalt antal."
      },
      "lifecycle": {
        "title": "Ingångsfördröjning till Larm utlöst",
        "description": "Låt ingångsfördröjningen löpa ut och verifiera en separat avisering om Larm utlöst och en separat historikpost."
      },
      "receipt": {
        "title": "Kvittenskorrelation",
        "description": "Verifiera att mottagna eller rensade händelser som stöds matchar rätt rad; saknade kvittenser förblir okända."
      },
      "editor": {
        "description": "Testa språk, långa etiketter, saknat sammanhang och beteendeåsidosättningar.",
        "title": "Mallreserv"
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "Ingenting skickades",
        "description": "Kontrollera den globala brytaren, händelseregeln, enheten, notify-tjänsten, gruppmedlemskapet och överhoppad historik."
      },
      "actionRejected": {
        "title": "En åtgärd avvisades",
        "description": "Kontrollera PIN-auktorisering, utelåsning, aktuellt tillstånd, behörigheter och omfånget för åtgärder utan PIN."
      },
      "noSound": {
        "title": "Telefonen förblev tyst",
        "description": "Kontrollera fastställt beteende, allvarlighetsmappning, kanal, fokusläge, volym och plattformsbegränsningar."
      },
      "olderAction": {
        "title": "En äldre åtgärd fungerar fortfarande",
        "description": "Detta är väntat för bestående PIN-skyddade åtgärder; giltig PIN och aktuellt tillstånd avgör resultatet."
      },
      "overrideMissing": {
        "title": "Volymåsidosättningen tillämpades inte",
        "description": "Verifiera vald allvarlighetsgrad, gällande beteende Ljud, plattformsstöd och historikdetaljer."
      },
      "editorOverride": {
        "title": "Beteendet i Meddelanderedigeraren skiljer sig",
        "description": "En uttrycklig händelseåsidosättning går före enhetsstandardvärden. Välj Ärv för att återställa normal fastställning."
      },
      "partialGroup": {
        "title": "Bara en del av en grupp fick det",
        "description": "Filtrera efter grupp och jämför varje enhet för inaktiverade, överhoppade, misslyckade eller ej stödda resultat."
      },
      "actionsMissing": {
        "title": "Aviseringsåtgärder saknas",
        "description": "Bekräfta att händelsen och enheten stöder åtgärder och att utskicket använde en väg med åtgärder."
      },
      "receiptMissing": {
        "title": "Ingen Companion-kvittens dök upp",
        "description": "Stödet varierar. Bekräfta att kvittens begärdes och granska omatchad diagnostik. Frånvaro är okänt, inte bevis på misslyckande."
      },
      "triggerMissing": {
        "title": "Ingångsfördröjning kom men Larm utlöst kom inte",
        "description": "Bekräfta att larmet nådde Utlöst och att Larm utlöst är aktiverat och dirigerat. Ingångsfördröjning är aldrig en ersättning."
      },
      "acceptedNotReceived": {
        "title": "Historiken säger Godkänd men telefonen visade det inte",
        "description": "Godkänd betyder bara att Home Assistant godkände anropet. Kontrollera nätverk, appregistrering, OS-begränsningar, kanaler och behörigheter."
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "Skicka ett grundläggande test",
        "description": "Bekräfta att Home Assistant godkänner tjänsteanropet och att den avsedda slutpunkten tar emot det."
      },
      "rules": {
        "title": "Tilldela händelseregler",
        "description": "Välj mottagare och allvarlighetsgrad för registrerade händelser."
      },
      "editor": {
        "title": "Anpassa meddelanden",
        "description": "Förhandsgranska översättningar, platshållare, beteende, kvittenspolicy och åtgärder."
      },
      "reminders": {
        "title": "Konfigurera påminnelser",
        "description": "Välj endast timer eller aktivitetsstyrning, upprepningstid och gränser."
      },
      "configureDevice": {
        "title": "Konfigurera varje enhet",
        "description": "Ange språk, standardläge, allvarlighetsbeteende, kvittenspolicy och nödvändiga plattformsåsidosättningar."
      },
      "groups": {
        "title": "Skapa mottagargrupper",
        "description": "Skapa återanvändbara grupper och verifiera att varje medlem är aktiverad."
      },
      "discover": {
        "title": "Upptäck eller lägg till enheter",
        "description": "Registrera varje avsedd notify-tjänst och ge den ett tydligt namn."
      },
      "actionable": {
        "title": "Aktivera nödvändiga åtgärder",
        "description": "Föredra PIN-skyddade åtgärder och testa avvisning såväl som lyckat resultat."
      },
      "escalation": {
        "title": "Lägg till eskalering med omsorg",
        "description": "Välj fördröjda ytterligare mål, valfria händelser och begränsade upprepningar."
      },
      "history": {
        "title": "Verifiera Aviseringshistorik",
        "description": "Kontrollera försök per enhet, vägar, godkännande, kvittenser, fel och överhoppade."
      },
      "enable": {
        "title": "Aktivera aviseringsleverans",
        "description": "Slå på Aviseringar och bekräfta att Home Assistants notify-tjänster är tillgängliga."
      }
    },
    "title": "Hjälp för aviseringar",
    "tableOfContents": "Hjälpämnen för aviseringar",
    "copyAria": "Kopiera exemplet till urklipp",
    "unavailable": "Hjälpen för aviseringar är tillfälligt otillgänglig.",
    "deliveryUnaffected": "Konfiguration och leverans av aviseringar finns kvar.",
    "security": {
      "coordinates": "Aviseringar och deras historik får inte lagra GPS-koordinater eller spårarpayloads.",
      "receipts": "Companion-kvittenser bekräftar en korrelerad appshändelse, inte att en person läste eller förstod ett meddelande.",
      "tokens": "Åtgärdssignaturer, webhook-URL:er, tjänstbehörigheter och råa payloads utesluts från användarvänlig historik och hjälpmetadata.",
      "sharedDevices": "Granska delade surfplattor, grupper, eskaleringsmål och förhandsgranskningar eftersom meddelanden kan avslöja hushålls- och säkerhetsinformation.",
      "pin": "PIN-koder valideras bara genom säkra larm- eller incidentflöden och hör aldrig hemma i mallar, förhandsgranskningar, historik eller diagnostik."
    },
    "readOnly": "Den här guiden är skrivskyddad. Att öppna den sparar inga inställningar, kastar inga utkast och skickar inga aviseringar.",
    "metadataUnavailable": "Det live-aviseringsregistret kunde inte läsas in. Konfigurationsguiden finns kvar, men tekniska listor kan vara ofullständiga.",
    "introduction": "Konfigurera, testa och felsök RUBISE-aviseringar från dirigering till enhetens mottagning. Den här guiden följer den nuvarande aviseringsmotorn."
  },
  "credentialManager": {
    "title": "Behörighetshanterare",
    "tabs": {
      "credentials": "Behörigheter",
      "help": "Hjälp",
      "readers": "Läsare"
    },
    "actions": {
      "activity": "Aktivitet",
      "test": "Test",
      "add": "Lägg till behörighet",
      "close": "Stäng",
      "next": "Nästa",
      "previous": "Föregående",
      "addOverride": "Lägg till åsidosättning",
      "removeSource": "Ta bort källa",
      "applyFilters": "Verkställ filter",
      "runSafeTest": "Kör säkert test",
      "removeOverride": "Ta bort åsidosättning",
      "enroll": "Registrera behörighet",
      "forgetReader": "Glöm inaktuell läsare",
      "configureBehavior": "Konfigurera läsarens beteende",
      "configureSource": "Konfigurera eller ta bort källa",
      "cleanupNow": "Rensa nu",
      "deleteFiltered": "Ta bort filtrerade",
      "clearAll": "Rensa alla",
      "disableReader": "Inaktivera läsare",
      "restoreReader": "Återställ läsare",
      "enableReader": "Aktivera läsare",
      "configureDefault": "Konfigurera standard",
      "addTag": "Lägg till tagg eller fingeravtryck"
    },
    "labels": {
      "active": "Aktiv",
      "signed_out": "Utloggad",
      "disabled": "Inaktiverad",
      "removed": "Borttagen",
      "unavailable": "Otillgänglig",
      "event": "Händelse",
      "result": "Resultat",
      "allUsers": "Alla användare",
      "allCredentials": "Alla behörigheter",
      "allReaders": "Alla läsare",
      "chooseCredential": "Välj behörighet",
      "chooseReader": "Välj läsare",
      "unknownReader": "Okänd läsare",
      "reader": "Läsare",
      "replaced": "Ersatt",
      "unknownUser": "Okänd användare",
      "securityCapability": "Säkerhetsförmåga",
      "additionalVerification": "Ytterligare verifiering",
      "orphaned": "Föräldralös",
      "credential": "Behörighet",
      "review": "Granska",
      "user": "Användare",
      "label": "Etikett"
    },
    "behavior": {
      "identifyOnly": "Endast identifiera",
      "directAction": "Direktåtgärd",
      "singleAction": "Enstaka åtgärd",
      "inheritReader": "Ärv läsarens",
      "credentialOnly": "Endast behörighet",
      "credentialThenPin": "Behörighet, sedan PIN",
      "stateAware": "Tillståndsmedveten larma på / av",
      "authorizeNextAction": "Autentisering"
    },
    "readers": {
      "overrides": "Åsidosättningar för behörighet och läsare",
      "sources": {
        "homeAssistant": "Home Assistant-taggar",
        "esphome": "ESPHome-läsare",
        "mqtt": "MQTT-läsare",
        "rfBridge": "RF Bridge-läsare",
        "external": "Externa läsare",
        "companion": "Home Assistant- / Companion-läsare"
      },
      "safeFallback": "Säker systemreserv",
      "inactiveGroup": "Otillgängliga, borttagna och föräldralösa",
      "safeFallbackHelp": "Används bara när varken en åsidosättning för behörighet och läsare eller läsarens standard väljer ett beteende.",
      "overridesHelp": "Använd dessa bara när en behörighet ska bete sig annorlunda på en läsare. Parade åsidosättningar gäller före behörighetens standard; föräldralösa åsidosättningar förblir synliga men kan inte ge behörighet.",
      "retiredHelp": "Den här läsaren behålls för granskning och synlighet för föräldralösa policyer. Den kan inte identifiera, auktorisera, registrera eller köra åtgärder.",
      "pairHelp": "Det här undantaget gäller bara behörigheten och läsaren som anges ovan. Ta bort det för att återgå till behörighetens standard.",
      "openEsphomeManager": "Öppna ESPHome-hanteraren",
      "labels": {
        "growStatus": "Grow-modul",
        "desiredMethod": "Önskad metod",
        "expectedFirmware": "Förväntad firmware",
        "observedFirmware": "Observerad firmware"
      },
      "readiness": {
        "ready": "Redo för registrering",
        "notReady": "Inte redo för registrering"
      },
      "chooseExactBinding": "Välj en exakt läsarkoppling",
      "availableUnlinked": "Tillgängliga / okopplade ESPHome-läsare",
      "physicalManagedByEsphome": "Fysisk läsare som hanteras av ESPHome-hanteraren",
      "exactBindingRequired": "Välj en aktuell läsarkoppling med verifierad läsaridentitet innan du startar fingeravtrycksregistrering.",
      "availableUnlinkedHelp": "Granska hanterade ESPHome-läsare som inte är kopplade till en aktuell läsarkoppling, behöver livscykelreparation eller är offline.",
      "physicalManagedByEsphomeHelp": "Firmware, modulsäkerhet, återställning, utbyte och maskinvarudiagnostik styrs i ESPHome-hanteraren. Behörighetshanteraren hanterar bara logiska kopplingar och registrering.",
      "templatePolicy": "Befintliga mallar",
      "chooseAdoptUser": "Välj användaren som äger det här fingeravtrycket",
      "templatePolicyAdoptConfirm": "Ta över matchad mall",
      "templatePolicyFresh": "Registrera på nästa tomma plats",
      "templatePolicyErase": "Radera mallar och registrera på nytt",
      "templatePolicyAdopt": "Behåll och ta över befintliga mallar (livematchning)",
      "templatePolicyAdoptMatched": "Matchad plats {{slot}}. Välj användare och etikett. Enbart platsnumret tilldelar inte ägande.",
      "templatePolicyHelp": "Ta över en livematchning först när den matchade platsen visas; platsnummer tilldelar aldrig ägande. Radering tar bort alla mallar på modulen, även fingeravtryck som redan har tilldelats användare.",
      "templateInventory": "Fysisk modulinventering: {{occupied}} upptagna av {{capacity}} platser.",
      "policySummary": "Beteende: {{behavior}} · Verifiering: {{verification}} · Högsta behörighet: {{capability}}"
    },
    "test": {
      "ready": "Redo",
      "needsAttention": "Kräver åtgärd",
      "testing": "Testar…",
      "title": "Testa taggar och fingeravtryck",
      "help": "Det här testet avgör igenkänningsberedskap och gällande policy. Det registrerar aldrig en behörighet och styr aldrig larmet.",
      "scanHelp": "Skanna en tagg eller ett finger för att se om det känns igen. Under testet visar skanningar på den här läsaren bara ett resultat här. De styr inte larmet. Andra läsare fungerar som vanligt.",
      "start": "Starta test",
      "stop": "Stoppa test",
      "waiting": "Väntar på en skanning. Tid kvar: {{time}}",
      "ended": "Testet är avslutat.",
      "endedArmed": "Testet avslutades eftersom larmet inte längre är avlarmat. Skanningar fungerar som vanligt igen.",
      "withoutScan": "Kontrollera utan skanning",
      "recognized": "Igenkänd",
      "notRecognized": "Inte igenkänd",
      "refused": "Igenkänd, men nekad",
      "outcome": "Vid normal användning: {{result}}",
      "failed": "Skanningstestet kunde inte startas eller uppdateras.",
      "reasons": {
        "credentialDisabled": "Den här behörigheten är inaktiverad.",
        "userDisabled": "Den här personens konto är inaktiverat.",
        "access": "Den här personens åtkomst gäller inte just nu.",
        "credentialKind": "Den här läsaren godtar inte den här typen av behörighet.",
        "role": "Den här personens roll är inte tillåten på den här läsaren.",
        "credentialReader": "Den här behörigheten är inte tillåten på den här läsaren.",
        "reader": "Den här läsaren är inaktiverad eller inte tillräckligt betrodd.",
        "action": "Den här åtgärden är inte tillåten eller inte inställd.",
        "tagContent": "Taggens innehåll har ändrats eller kan inte kontrolleras.",
        "fingerprintModule": "Fingeravtrycksmodulen kunde inte verifiera skanningen.",
        "tagReader": "Den här taggen är inte konfigurerad för den här läsaren.",
        "tagLimits": "Taggen kan inte användas just nu. Kontrollera dess dagar, tider och sista dag under Recept."
      }
    },
    "help": {
      "policy": "Policy",
      "troubleshooting": "Felsökning",
      "present": "Visa",
      "security": "Säkerhet",
      "ownership": "Ägande",
      "flow": "Så fungerar det",
      "applyPolicy": "Tillämpa policy",
      "flowTitle": "Behörighetsflöde",
      "topics": "Hjälpämnen för Behörighetshanteraren",
      "presentHelp": "En läsare rapporterar ett behörighetsalias.",
      "verifyHelp": "RUBISE avgör vilken användare det gäller och kontrollerar åtkomsten.",
      "applyPolicyHelp": "Åsidosättning, läsarens standard och sist säker reserv.",
      "troubleshootingHelp": "Använd Test för att bekräfta igenkänning och gällande policy utan att larma på eller av. Konfigurera ESPHome- och MQTT-transport från deras egna paneler. Borttagna läsare förblir synliga för granskning tills de uttryckligen glöms.",
      "verify": "Verifiera"
    },
    "activity": {
      "loading": "Läser in…",
      "title": "Behörighetsaktivitet",
      "records": "{{count}} poster · sida {{page}} av {{pages}}",
      "records_one": "{{count}} post · sida {{page}} av {{pages}}",
      "cleanupHelp": "Rensningsåtgärder kräver en administratörs-PIN och auktorisering via Konfigurationslås. Ta bort filtrerade kräver minst ett aktivt filter.",
      "entry": "Behörighetsaktivitet",
      "actions": {
        "credential_authenticated": "Behörighet godkänd",
        "credential_denied": "Behörighet nekad",
        "credential_identity_denied": "Behörighet nekad",
        "credential_identity_seen": "Behörighet igenkänd",
        "credential_identity_missing": "Okänd behörighet",
        "credential_identity_unknown_reader": "Skanning från okänd läsare",
        "credential_identity_created": "Behörighet skapad",
        "credential_identity_deleted": "Behörighet borttagen",
        "credential_alias_added": "Alias tillagt",
        "credential_alias_deleted": "Alias borttaget",
        "credential_alias_revoked": "Alias återkallat",
        "credential_removed": "Behörighet borttagen",
        "credential_authorization_defaults_changed": "Standardinställningar för auktorisering ändrade",
        "credential_enrollment_started": "Registrering startad",
        "credential_enrollment_scan_captured": "Registreringsskanning inläst",
        "credential_enrollment_verified": "Registrering verifierad",
        "credential_enrollment_completed": "Registrering slutförd",
        "credential_enrollment_cancelled": "Registrering avbruten",
        "credential_enrollment_failed": "Registrering misslyckades",
        "credential_enrollment_confirmation_failed": "Registreringsbekräftelsen misslyckades",
        "credential_enrollment_duplicate": "Behörigheten är redan registrerad",
        "credential_enrollment_mismatch": "Registreringsskanningarna matchade inte",
        "credential_enrollment_wrong_device": "Skanning från fel läsare",
        "credential_enrollment_inventory_rejected": "Läsarinventeringen avvisades",
        "credential_enrollment_event_ignored": "Registreringshändelse ignorerad",
        "credential_enrollment_changed": "Registrering ändrad",
        "credential_enrollment_update": "Registrering uppdaterad",
        "credential_session_started": "Auktorisering startad",
        "credential_session_consumed": "Auktorisering använd",
        "credential_session_denied": "Auktorisering nekad",
        "credential_session_expired": "Auktorisering utgången",
        "credential_session_invalidated": "Auktorisering avbruten",
        "credential_session_absent": "Ingen aktiv auktorisering",
        "credential_issuance_prepared": "Behörighetsutfärdande förberett",
        "credential_issuance_cancelled": "Behörighetsutfärdande avbrutet",
        "credential_issued": "Behörighet utfärdad",
        "fingerprint_backend_mapping_removed": "Fingeravtrycksmappning borttagen",
        "fingerprint_delete_requested": "Borttagning av fingeravtryck begärd",
        "credential_scan_test_started": "Skanningstest startat",
        "credential_scan_test_ended": "Skanningstest avslutat",
        "tag_run": "Tagg använd"
      },
      "results": {
        "success": "Lyckades",
        "failure": "Misslyckades",
        "denied": "Nekad",
        "accepted": "Godkänd",
        "failed": "Misslyckad",
        "info": "Info",
        "pending": "Väntar",
        "cancelled": "Avbruten"
      }
    },
    "add": {
      "failed": "Behörigheten kunde inte skapas.",
      "help": "Skapa först den logiska behörigheten. Den förblir inaktiv tills du registrerar eller kopplar ett läsaralias."
    },
    "discovery": {
      "notAdded": "Inte tillagd",
      "added": "Tillagd",
      "add": "Lägg till inaktiverad",
      "deviceId": "Home Assistant-enhets-ID",
      "title": "Hitta läsare",
      "scanning": "Hittar läsare…",
      "scan": "Hitta troliga läsare",
      "showAll": "Visa alla HA-enheter",
      "unknownIntegration": "Okänd integration",
      "manual": "Avancerat: lägg till via Home Assistant-enhets-ID",
      "help": "Hitta Home Assistant-enheter som skickar tag_scanned-händelser och hanterade ESPHome-läsare. Nya läsare börjar inaktiverade och som Endast identifiera. En Home Assistant-läsare kan också läras in på ett säkert sätt när dess första skanning kommer in.",
      "working": "Arbetar…",
      "actions": {
        "enable": "Aktivera läsare",
        "restore": "Återställ läsare",
        "open": "Öppna läsare",
        "diagnose": "Diagnostisera läsare",
        "add_to_reader_bindings": "Lägg till i Läsarkopplingar",
        "forget_and_add": "Glöm undertryckning och lägg till",
        "retire_and_add": "Pensionera inaktuell koppling och lägg till"
      },
      "states": {
        "not_registered": "Inte registrerad",
        "active_current": "Aktuell koppling",
        "offline": "Läsaren är offline",
        "stale_incarnation": "Inaktuell läsarinkarnation",
        "suppressed": "Ny upptäckt är undertryckt",
        "disabled_current": "Aktuell koppling är inaktiverad",
        "excluded_current": "Aktuell koppling är utesluten"
      },
      "actionFailed": "Åtgärden i läsarens livscykel kunde inte slutföras.",
      "noEsphomeReaders": "Inga tillgängliga eller okopplade ESPHome-behörighetsläsare hittades."
    },
    "scope": {
      "manualCompatibility": "Avancerat: äldre eller externa kontroll-ID:n",
      "selectedHelp": "Endast de markerade RUBISE- eller Home Assistant-kontrollerna får förbruka auktoriseringen.",
      "anyHelp": "Valfri interaktiv RUBISE- eller Home Assistant-larmkontroll som stöds får förbruka den. Bakgrundsautomationer och administrativa åtgärder är fortfarande uteslutna.",
      "linkedHelp": "Endast kontroller som är fysiskt eller logiskt kopplade till den här läsaren får förbruka auktoriseringen. En dedikerad hanterad läsare kopplas till RUBISE:s inbyggda interaktiva larmkontroller; en hanterad larmpanel kopplas till sig själv. För andra okopplade läsare, använd Valda kontroller."
    },
    "policy": {
      "inheritHelp": "Använd nästa konfigurerade policy i prioritetskedjan.",
      "identifyHelp": "Registrera vem som visade behörigheten, men auktorisera eller styr inte larmet.",
      "authenticateHelp": "Skapa en kort engångsauktorisering för nästa lämpliga interaktiva larmåtgärd.",
      "directHelp": "Begär omedelbart den konfigurerade larmåtgärden när alla åtkomst- och läsarkontroller är godkända."
    },
    "defaults": {
      "title": "Standardinställningar för behörigheter",
      "help": "Välj vad varje behörighet normalt gör på varje kompatibel läsare. En specifik åsidosättning för behörighet och läsare gäller fortfarande först."
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "Den här firmwaren använder ett skyddat omflashningsflöde. Öppna den länkade ESPHome Builder-definitionen, slutför det angivna flashsteget och återvänd hit när läsaren har återanslutit.",
      "shortStates": {
        "offline": "Offline",
        "action_registration_pending": "Åtgärder väntar",
        "component_failed": "Komponenten misslyckades",
        "firmware_manifest_unavailable": "Manifest saknas",
        "firmware_mismatch": "Firmwareavvikelse",
        "native_stage2_required": "Steg 2 krävs",
        "native_stage2_ready": "Inbyggt skyddad",
        "protected_verified": "Skyddad",
        "unprotected": "Oskyddad",
        "provisioning": "Konfigureras",
        "provisioning_required": "Konfiguration krävs",
        "recovery_required": "Återställning krävs",
        "inventory_mismatch": "Inventeringsavvikelse",
        "replacement_suspected": "Misstänkt utbyte",
        "verification_unavailable": "Verifiering otillgänglig",
        "disabling": "Inaktiverar",
        "revision_stale": "Försök Återställ igen",
        "preview_required": "Öppna Återställ igen",
        "service_rejected": "Åtgärden avvisades"
      },
      "working": "Arbetar…",
      "actions": {
        "verify": "Verifiera nu",
        "provision": "Konfigurera läsare",
        "replace": "Byt modul",
        "recover": "Återställ",
        "disable": "Inaktivera skydd",
        "refreshStatus": "Uppdatera firmwarestatus",
        "setup_new": "Konfigurera den här modulen",
        "verifyCredentials": "Verifiera uppgifter",
        "restore_credentials": "Återställ uppgifter",
        "enterCredentials": "Ange modulens auktoriseringsuppgifter",
        "useFactoryProfile": "Använd standardprofilen för Grow från fabrik",
        "recoverExisting": "Återställ befintlig modul",
        "reconnectExisting": "Återanslut befintlig modul",
        "delete_slot": "Ta bort plats",
        "manageSlots": "Hantera sparade platser",
        "reviewSlots": "Granska sparade fingeravtryck",
        "setup_with_templates": "Konfigurera och granska mallar",
        "reconnect_existing": "Återanslut registrerad modul"
      },
      "dialogTitles": {
        "provision": "Säkra fingeravtrycksmodulen",
        "replace": "Byt fingeravtrycksmodul",
        "recover": "Konfigurera eller reparera fingeravtrycksläsaren",
        "disable": "Inaktivera fingeravtrycksskydd",
        "verify": "Verifiera fingeravtrycksmodulen",
        "setup_new": "Skydda och konfigurera modulen",
        "restore_credentials": "Återställ verifierade moduluppgifter",
        "restore_credentials_input": "Ange modulens auktoriseringsuppgifter",
        "slots": "Sparade fingeravtrycksplatser",
        "delete_slot": "Ta bort sparad fingeravtrycksplats",
        "setup_with_templates": "Konfigurera och granska sparade fingeravtryck",
        "reconnect_existing": "Återanslut registrerad fingeravtrycksmodul"
      },
      "title": "Skydd av fingeravtrycksmodul",
      "failure": "Skyddskontrollen misslyckades: {{reason}}",
      "states": {
        "offline": "Fingeravtrycksläsaren är offline.",
        "action_registration_pending": "Läsaren är online, men nödvändiga Home Assistant-åtgärder registreras fortfarande. Vänta en kort stund och uppdatera sedan firmwarestatusen.",
        "component_failed": "Fingeravtrycksmodulen svarade inte över UART. Anslut ESP32 TX till modulens RX och ESP32 RX till modulens TX, med gemensam jord och 57 600 baud. UART-signalerna använder 3,3 V-logik, men det är inte nödvändigtvis modulens matningsspänning: anslut modulens V+ till spänningen som dess datablad kräver (ofta 5 V för optiska Grow-moduler med 300 platser). Anslut inte TX till TX.",
        "firmware_manifest_unavailable": "Läsaren har inte publicerat något kompatibelt firmwaremanifest.",
        "firmware_mismatch": "Den aktiva firmwaren matchar inte den konfigurerade säkerhetsmetoden för fingeravtryck.",
        "native_stage2_required": "Inbyggt skyddssteg 1 är installerat. Flasha steg 2 före registrering eller autentisering.",
        "native_stage2_ready": "Inbyggt tvåflashsskydd steg 2 är aktivt.",
        "protected_verified": "Den här läsaren är bunden till sin verifierade fysiska fingeravtrycksmodul.",
        "provisioning": "Modulsäkerheten konfigureras. Fingeravtrycksauktorisering förblir blockerad.",
        "unprotected": "Modulkopplingen är inaktiverad. En annan modul med matchande upptagna platser kan accepteras.",
        "replacement_suspected": "Den anslutna modulen bevisade inte den förväntade identiteten. Fingeravtrycksauktoriseringen är i karantän.",
        "recovery_required": "Den lokala skyddshemligheten är otillgänglig eller en avbruten åtgärd behöver administratörsåterställning. Grow-moduler kan inte återställas via programvara utan ett giltigt aktuellt lösenord; använd dokumenterad återställning hos tillverkaren eller byt modulen om ingen valvad kandidat autentiserar.",
        "inventory_mismatch": "Modulens platsinventering ändrades oväntat. Granska modulen innan du återställer fingeravtrycksåtkomst.",
        "provisioning_required": "Skyddet är aktiverat men den fysiska modulen måste säkras innan fingeravtryck kan auktorisera åtgärder.",
        "verification_unavailable": "Den senaste modulverifieringen kunde inte slutföras. Använd Återställ innan du använder fingeravtryck.",
        "disabling": "Modulen återställs till fabrikens säkerhetsvärden. Fingeravtrycksauktorisering förblir blockerad tills ändringen har sparats varaktigt.",
        "esphome_entry_unavailable": "Läsarens ESPHome-integrationspost är inte inläst. Läs in den igen och bekräfta att noden återansluter.",
        "firmware_update_required": "Den installerade firmwaren kan inte svara på en begäran om fingeravtrycksstatus vid behov. Flasha om den med en aktuell RUBISE-definition.",
        "firmware_response_timeout": "RUBISE begärde ett nytt firmwaremanifest, men läsaren svarade inte i tid. Kontrollera behörigheten för HA-åtgärder, anslutningen och den genererade statusåtgärden.",
        "ha_actions_disabled": "Home Assistant blockerar åtgärder som skickas av den här ESPHome-enheten. Öppna Inställningar > Enheter och tjänster > ESPHome, öppna den här enhetens konfiguration och aktivera ’Tillåt enheten att utföra Home Assistant-åtgärder’.",
        "ha_actions_unknown": "RUBISE kunde inte verifiera behörigheten för Home Assistant-åtgärder för den här ESPHome-enheten. Bekräfta att dess ESPHome-integrationspost fortfarande äger den hanterade enheten, är inläst och tillåter Home Assistant-åtgärder.",
        "unknown": "Fingeravtrycksberedskapen har inte bekräftats. Uppdatera eller diagnostisera läsaren i ESPHome-hanteraren.",
        "preview_required": "Den här bekräftelsen har gått ut eller matchar inte längre läsaren. Starta åtgärden igen från den aktuella läsarkortet.",
        "service_rejected": "Home Assistant avvisade payloaden för fingeravtrycksåtgärden. Läs in RUBISE igen och försök med Återställ på nytt. Om det kvarstår, flasha om läsarens YAML.",
        "revision_stale": "Läsarens konfiguration ändrades efter att den här bekräftelsen öppnades. Granska den aktuella statusen och starta åtgärden igen.",
        "verification_required": "Firmwaren är ansluten, men modulens valvade behörighet har inte autentiserats under den här startsessionen. Använd Återställ."
      },
      "freshEnrollmentRequired": "Varje fingeravtryck måste registreras på nytt på ersättningsmodulen. Befintliga platsnummer är inte betrodda.",
      "previews": {
        "replace": "RUBISE skapar en ny generation av modulkoppling. Alla tidigare fingeravtrycksbehörigheter pausas och kräver ny registrering.",
        "verify": "RUBISE autentiserar den aktuella modulen och jämför dess kapacitet, säkerhetsnivå och fullständiga platsinventering med den skyddade posten.",
        "recover": "RUBISE provar först den aktuella hemligheten, sparade delstegspar och lokala återställningsposter som inte är i karantän och som lämnats kvar av avbrutna åtgärder. Dessa kontroller är skrivskyddade; modulens NVM ändras först när en av dem autentiserar. Fingeravtryck förblir blockerade tills den slutliga verifieringen lyckas.",
        "provision": "RUBISE bevarar befintliga mallar som finns fysiskt, ställer in ett privat modullösenord och en privat adress, verifierar platsinventeringen och kopplar behörigheterna till den här modulen.",
        "disable": "RUBISE autentiserar den aktuella modulen, återställer dess lösenord och adress till fabriksvärden och tillåter sedan äldre matchning enbart på plats. Detta minskar skyddet mot utbyte.",
        "restore_credentials_input": "Ange ett känt aktuellt lösenord och en känd adress. RUBISE utför skrivskyddad autentisering och inventeringsverifiering innan något erbjuds att sparas.",
        "setup_new": "Den här tomma modulen autentiserades med en känd fabriksprofil. Bekräfta innan RUBISE skapar en ny kopplingsgeneration och installerar slumpmässiga skyddsuppgifter.",
        "restore_credentials": "Den inskickade auktoriseringstupeln autentiserades under den aktuella startsessionen. Bekräfta det maskerade resultatet innan du återställer den krypterade valvposten eller skyddar en tom modul.",
        "delete_slot": "Granska den här okopplade fysiska mallen innan du tar bort den. Kopplade behörigheter måste tas bort i Behörighetshanteraren.",
        "slots": "RUBISE autentiserar den skyddade modulen och läser dess fullständiga platsinventering. Detta ändrar inte modulen.",
        "setup_with_templates": "Den här modulen, som ses för första gången, autentiserades med en känd fabriksprofil och innehåller sparade fingeravtryck. RUBISE skyddar den utan att radera mallar och öppnar sedan granskningen av sparade fingeravtryck.",
        "reconnect_existing": "Inventeringen av den fabriksautentiserade modulen matchar exakt den här registrerade läsaren. RUBISE återställer den befintliga skyddade tupeln och bevarar dess koppling, generation och behörighetstilldelningar."
      },
      "refreshingStatus": "Uppdaterar firmwarestatus…",
      "statusReady": "Fingeravtrycksläsarens firmware och Grow-modul är redo för registrering.",
      "credentials": {
        "address": "Modulens aktuella adress",
        "password": "Modulens aktuella lösenord",
        "addressHelp": "Exakt åtta hexadecimala siffror. Standardadress från fabrik: FFFFFFFF.",
        "passwordHelp": "Exakt åtta hexadecimala siffror. Det verifieras en gång och skickas aldrig tillbaka till webbläsaren."
      },
      "appearsFactoryDefault": "Verkar vara fabriksinställd",
      "inventoryCount": "Antal verifierade mallar: {{count}}",
      "inventoryCount_one": "Antal verifierade mallar: {{count}}",
      "detection": {
        "unsupported": "Den här firmwaren kan inte utföra skyddad modulkonfiguration.",
        "factory_empty": "Verkar vara fabriksinställd och tom. Redo för skyddad konfiguration.",
        "unreachable": "Modulen svarade inte på de begränsade skrivskyddade detekteringsproberna.",
        "known_protected": "Den befintliga valvade auktoriseringstupeln autentiserar den här modulen.",
        "ambiguous": "Modulen svarade inkonsekvent. Granska diagnostiken innan du ändrar säkerheten.",
        "credentials_required": "Modulen kommunicerar, men ingen av RUBISE:s kända auktoriseringstuplar autentiserar den.",
        "factory_with_templates": "Fabriksuppgifterna autentiserar, men mallar finns. Konfigurationen blockeras i väntan på granskning av utbyte eller övertagande.",
        "known_recoverable": "En sparad auktoriseringstupel för just den här modulkopplingen autentiserar den. Återställning bevarar dess mallar, platser, generation och behörighetskopplingar."
      },
      "credentialResults": {
        "restore_known_binding": "Uppgifterna matchar den här läsarens betrodda modulkoppling.",
        "setup_empty": "Uppgifterna autentiserar en tom modul. RUBISE ersätter dem med nya skyddade uppgifter.",
        "inventory_review_required": "Uppgifterna autentiserar, men inventeringen kan inte ärva den här kopplingen. Använd utbyte eller granskning av övertagande."
      },
      "credentialsAcknowledgement": "Spara de här uppgifterna först när liveautentisering och inventeringsverifiering lyckas.",
      "credentialsRestored": "Modulens auktoriseringsuppgifter verifierades och återställdes. Uppdatera beredskapen före registrering.",
      "setupAcknowledgement": "Jag förstår att modulen låses till den här RUBISE-installationen tills skyddet inaktiveras online.",
      "freshEnrollmentAcknowledgement": "Jag förstår att tidigare fingeravtryckskopplingar pausas och att varje fingeravtryck måste registreras på nytt.",
      "setupWarnings": "Grow-maskinvaran kan inte bevisa att den verkligen är ny. RUBISE ändrar den här modulens lösenord och adress permanent, och de nya uppgifterna finns bara i det krypterade lokala valvet. Standard- eller fabriksinställda konfigurationer kan inte använda den medan skyddet är aktiverat. Inaktivera skyddet medan modulen är online innan du flyttar den till en annan styrenhet. Om både valvet och modulens uppgifter förloras kan det krävas återställning via tillverkaren eller byte av modul. Konfigurationen registrerar eller raderar inga fingeravtrycksmallar.",
      "slots": {
        "delete": "Ta bort",
        "slot": "Plats {{slot}}",
        "empty": "{{count}} tomma platser",
        "empty_one": "{{count}} tom plats",
        "identifyAssign": "Identifiera och tilldela",
        "bindingSummary": "{{bound}} kopplade · {{unbound}} okopplade",
        "unbound": "Okopplad fysisk mall",
        "summary": "{{occupied}} av {{capacity}} platser upptagna",
        "none": "Modulen har inga sparade fingeravtrycksmallar.",
        "bound": "Kopplad till {{name}}. Ta bort den i Behörighetshanteraren.",
        "deleted": "Den sparade fingeravtrycksplatsen togs bort och den verifierade inventeringen uppdaterades.",
        "deleteWarning": "Ta bort fingeravtrycksmallen som är lagrad på den fysiska platsen {{slot}}? Det går inte att ångra."
      },
      "uiStates": {
        "ready": "Redo",
        "checking": "Kontrollerar modulen",
        "reviewTemplates": "Granska sparade fingeravtryck",
        "reconnecting": "Återansluter automatiskt",
        "replacementRequired": "Granskning av utbyte krävs",
        "reconnectRequired": "Bekräftelse av återanslutning krävs"
      },
      "reconciliation": {
        "ready": "Modulen verifierades automatiskt.",
        "recovered": "Avbrutet modulskydd återställdes automatiskt.",
        "factory_empty": "Den här modulen verkar vara fabriksinställd och är redo för konfiguration.",
        "unreachable": "Modulen svarade inte på de begränsade auktoriseringskontrollerna.",
        "ambiguous": "Modulen svarade, men dess tillstånd kunde inte klassificeras på ett säkert sätt.",
        "disable_completed": "Den avbrutna åtgärden för att inaktivera skyddet slutfördes automatiskt.",
        "inventory_mismatch": "Inventeringen av sparade fingeravtryck matchar inte den här registrerade modulen.",
        "credentials_required": "Modulen kommunicerar, men ingen känd auktoriseringstupel autentiserar.",
        "factory_with_templates": "Den här modulen verkar vara fabriksinställd och innehåller sparade fingeravtryck som kräver granskning.",
        "factory_reconnect_required": "Den registrerade modulen använder fabriksauktorisering och kräver bekräftelse av återanslutning.",
        "known_protected": "Den registrerade RUBISE-auktoriseringstupeln autentiserades.",
        "unsupported": "Den installerade firmwaren stöder inte det här avstämningsflödet.",
        "known_recoverable": "En sparad återställningsuppgift autentiserades. Bekräfta återställningen innan du använder den här läsaren."
      }
    },
    "companion": {
      "unassigned": "Otilldelad",
      "assignedUser": "Tilldelad RUBISE-användare",
      "chooseUser": "Välj en användare",
      "status": {
        "ready": "Redo",
        "notReady": "Inte redo"
      },
      "actions": {
        "disarm": "Larma av",
        "arm_home": "Larma hemma",
        "arm_away": "Larma borta",
        "arm_night": "Larma natt",
        "arm_vacation": "Larma semester",
        "arm_custom_bypass": "Larma med anpassad förbikoppling"
      },
      "profiles": {
        "personal": "Personlig",
        "notification_only": "Endast aviseringar",
        "shared_alarm_interface": "Larmpanel"
      },
      "capabilities": {
        "supported": "Stöds",
        "unsupported": "Stöds inte",
        "unknown": "Förmåga okänd"
      },
      "check": "Kontrollera beredskap",
      "reason": "Beredskap: {{reason}}",
      "configure": "Konfigurera säkerhet",
      "usageProfile": "Enhetens användningsprofil",
      "actionOverrides": "Åsidosättningar per åtgärd",
      "dialogTitle": "Säkra åtgärder — {{name}}",
      "policies": {
        "inherit": "Ärv global policy",
        "secure_device": "Säkert enhetsgodkännande",
        "secure_device_with_pin_fallback": "Säker enhet, med PIN som reserv",
        "rubise_pin": "RUBISE PIN"
      },
      "secureApproval": "Säkert enhetsgodkännande",
      "title": "Personliga Companion-enheter",
      "pinFallback": "Tillåt RUBISE PIN som reserv",
      "defaultPolicy": "Standardpolicy för skyddade åtgärder",
      "ready": "Säkert enhetsgodkännande är redo.",
      "userSummary": "{{count}} tilldelade Companion-enheter",
      "userSummary_one": "{{count}} tilldelad Companion-enhet",
      "saved": "Säkerheten för Companion-enheten sparades.",
      "notReady": "Säkert enhetsgodkännande är inte redo: {{reason}}.",
      "profileHelp": {
        "notification_only": "Tar bara emot aviseringar och kan inte godkänna skyddade åtgärder.",
        "personal": "En enhet som styrs av en tilldelad användare. Kan användas för säkert enhetsgodkännande.",
        "shared_alarm_interface": "En delad larmkontroll. Den kan ta emot aviseringar men kan inte föreställa en enskild användare för säkert godkännande."
      },
      "empty": "Inga aviseringsmål i Companion-appen är registrerade. Hitta ett från Enheter först.",
      "sosUnchanged": "Kvittering och avslut av SOS behåller sina befintliga policyer för RUBISE PIN och betrodda enheter; den här inställningen utökar inte SOS-behörigheten.",
      "securityWarning": "Tilldela bara en personlig enhet som styrs av den här användaren. Delade larmplattor och enheter som bara tar emot aviseringar kan inte godkänna skyddade åtgärder.",
      "pinFallbackHelp": "Skapa den befintliga PIN-åtgärden när säkert godkännande inte på ett säkert sätt kan erbjudas. En säkerhetsavvikelse eller återuppspelning går aldrig över till reserv efter att knappen har tryckts.",
      "secureApprovalHelp": "Låt den här personliga enheten godkänna en lämplig aviseringsåtgärd efter enhetsautentisering. Godkännandet gäller en gång, är kortlivat och är bundet till den här enheten, användaren, åtgärden och incidenten.",
      "description": "Tilldela betrodda aviseringsmål i Companion-appen till RUBISE-användare och välj hur skyddade larmåtgärder godkänns. Behörighetshanteraren är sanningskällan för den här säkerhetsrelationen.",
      "unassign": "Ta bort enhetens tilldelning"
    },
    "errors": {
      "haReaderAddFailed": "Home Assistant-läsaren kunde inte läggas till.",
      "defaultsSaveFailed": "Standardinställningarna för behörigheter kunde inte sparas.",
      "activityLoadFailed": "Behörighetsaktiviteten kunde inte läsas in.",
      "readerPolicySaveFailed": "Läsarpolicyn för behörigheter kunde inte sparas.",
      "readerRestoreFailed": "Behörighetsläsaren kunde inte återställas.",
      "enrollmentFailed": "Behörighetsregistreringen kunde inte slutföras.",
      "bindingSaveFailed": "Läsarkopplingen för behörigheten kunde inte sparas.",
      "haDiscoveryFailed": "Upptäckten av Home Assistant-läsare kunde inte slutföras.",
      "esphomeDiscoveryFailed": "Upptäckten av ESPHome-läsare kunde inte slutföras.",
      "policyTestFailed": "Testet av behörighetspolicyn kunde inte slutföras.",
      "bindingRemoveFailed": "Läsarkopplingen för behörigheten kunde inte tas bort.",
      "activityCleanupFailed": "Rensningen av behörighetsaktivitet kunde inte slutföras.",
      "fingerprintPreviewFailed": "Förhandsvisningen av fingeravtrycksskyddet kunde inte läsas in.",
      "enrollmentStatusFailed": "Statusen för behörighetsregistreringen kunde inte uppdateras.",
      "fingerprintOperationFailed": "Åtgärden för fingeravtrycksskydd kunde inte slutföras.",
      "readerLifecycleFailed": "Livscykelförändringen för behörighetsläsaren kunde inte slutföras.",
      "alarm_not_disarmed": "Larma av innan du startar ett test.",
      "test_busy": "Ett annat test eller en registrering pågår. Försök igen när det är klart."
    },
    "capability": {
      "untrusted": "Obetrodd",
      "identity_only": "Endast identifiera",
      "authentication": "Autentisering",
      "direct_action": "Direktåtgärd"
    },
    "actionTags": {
      "title": "Taggar som kör åtgärder",
      "count_one": "{{count}} tagg",
      "count": "{{count}} taggar",
      "edit": "Redigera i Recept",
      "purpose": "Vad ska den användas till?",
      "person": "Visa vem någon är",
      "personHelp": "En tagg, ett kort eller ett finger som larmar på och av som den personen.",
      "actions": "Köra åtgärder",
      "actionsHelp": "En klisterlapp eller kod som släcker lampor, larmar för natten med mera. Du ställer in den under Recept.",
      "homeAssistantTitle": "Taggar i Home Assistant",
      "homeAssistantHelp": "RUBISE har inga inställningar för dessa. Home Assistant kanske redan använder dem i en automation.",
      "giveActions": "Ge den åtgärder",
      "makePersonal": "Gör den personlig",
      "open": "Visa den här taggen",
      "loadFailed": "Taggarna i Home Assistant kunde inte läsas in.",
      "labelFailed": "Etiketten kunde inte öppnas."
    }
  },
  "mqttReliability": {
    "queueDepth": "Köade meddelanden",
    "overflow": "Tappade meddelanden",
    "expired": "Utgångna kommandon",
    "duplicates": "Dubblettkommandon",
    "retainedState": "Sparat broker-tillstånd",
    "retainedPolicy": "Sparade broker-värden",
    "ignore": "Ignorera sparade värden",
    "cleanup": "Väntande ämnesrensning",
    "state_only": "Visa endast sparat tillstånd",
    "trigger": "Låt sparade värden utlösa åtgärder"
  },
  "cameras": {
    "previewOff": "Automatisk förhandsvisning av",
    "genericMediaOnly": "Generic Camera publicerar video, inte detekteringshändelser. Kameratillståndet ”idle” betyder inte rörelse eller en person. Lägg till en tillverkar- eller ONVIF-detekteringskälla, eller välj en befintlig HA-entitet nedan.",
    "availableDetectionSources": "Detekteringskällor i Home Assistant",
    "chooseDetectionSource": "Välj en detekteringskälla",
    "sameDevice": "Samma enhet",
    "sameDeviceSources": "omappade källor på den här HA-enheten",
    "noPublishedSources": "Home Assistant har inte publicerat några detekteringsentiteter. Enbart en kameraström kan inte ge persondetektering.",
    "catalogSafety": "Nya källor börjar som endast diagnostik. Välj en exakt personkälla och larmzon innan du aktiverar larmanvändning.",
    "refreshPartial": "Ändringen kan ha sparats, men kamerastatusen kunde inte uppdateras. Uppdatera sidan innan du försöker igen.",
    "snapshotSourceFailed": "Home Assistant kunde inte hämta en stillbild. Kontrollera kamerans URL för stillbild eller strömkälla i Home Assistant.",
    "snapshotNotSupported": "Den här kameran har ingen fungerande bildkälla. Konfigurera en stillbildsleverantör i Home Assistant eller använd ONVIF-bilder.",
    "attention": "Kräver åtgärd",
    "available": "Tillgänglig",
    "unavailable": "Otillgänglig",
    "configure": "Konfigurera",
    "save": "Spara",
    "close": "Stäng",
    "onvif": {
      "password": "Lösenord",
      "up": "Luta upp",
      "zoom_in": "Zooma in",
      "username": "Användarnamn",
      "left": "Panorera vänster",
      "zoom_out": "Zooma ut",
      "right": "Panorera höger",
      "down": "Luta ned",
      "port": "ONVIF-port",
      "add": "Lägg till kamera",
      "topics": "händelseämnen",
      "ptzAvailable": "PTZ tillgängligt",
      "profiles": "mediaprofiler",
      "test": "Testa anslutningen",
      "select": "Använd den här kameran",
      "ptzUnavailable": "Ingen PTZ-funktion",
      "probeReady": "Anslutningen verifierad",
      "relink": "Koppla om ONVIF-kamera",
      "discover": "Sök efter lokala kameror",
      "title": "Lägg till direkt ONVIF-kamera",
      "host": "Kamerans lokala IP-adress",
      "name": "Visningsnamn (valfritt)",
      "ptzControls": "Kamerans panorering, lutning och zoom",
      "safeDefaults": "Händelseämnen börjar som endast diagnostik. Välj uttryckligen en larmingång efter registreringen.",
      "clockProblem": "Kamerans klocka går fel eller kan inte läsas, så RUBISE ignorerar dess detekteringar. Ställ in kamerans datum och tid och kontrollera sedan en livedetektering.",
      "haTransportGuidance": "Öppna Inställningar > Enheter och tjänster > ONVIF > Konfigurera i Home Assistant. För Tapo C200, prova först RTSP-transport UDP; UDP-multicast levererade också Person-händelser i ett test, medan TCP/HTTP inte gjorde det. RTSP-transporten styr videon, så verifiera en riktig Person-händelse för varje kamera före larmanvändning."
    },
    "enable": "Aktivera",
    "disable": "Inaktivera",
    "exclude": "Utesluta",
    "restore": "Återställ",
    "forget": "Glöm",
    "reconcile": "Uppdatera funktioner",
    "lifecycle": {
      "managed": "Hanterad",
      "disabled": "Inaktiverad",
      "excluded": "Utesluten"
    },
    "zone": "Zon",
    "destination": {
      "diagnostics": "Endast diagnostik",
      "ignore": "Ignorera",
      "alert_only": "Endast avisering",
      "alarm_sensor": "Larmsensor"
    },
    "type": {
      "motion": "Rörelse",
      "occupancy": "Närvaro",
      "sound": "Ljud",
      "tamper": "Sabotage",
      "custom": "Anpassad",
      "pet": "Husdjur",
      "person": "Person",
      "vehicle": "Fordon",
      "package": "Paket",
      "doorbell": "Ringklocka",
      "intrusion": "Intrång",
      "crying": "Bebisgråt",
      "glass_break": "Glaskross",
      "scene_change": "Scenändring",
      "line_crossing": "Linjekorsning",
      "health_problem": "Kameraproblem"
    },
    "title": "Kameror",
    "stopTest": "Stoppa test",
    "alertOnly": "Endast avisering",
    "working": "Arbetar...",
    "openCamera": "Öppna kamera",
    "name": "Kameranamn",
    "destinationLabel": "RUBISE-användning",
    "add": "Hantera kamera",
    "takeSnapshot": "Ta bild",
    "alarmSensors": "Kamerasensorer",
    "lastDetection": "Senaste detektering",
    "detectionType": "Detekteringstyp",
    "managed": "Hanterade kameror",
    "candidates": "Home Assistant-kameror",
    "test": "Testa detekteringar",
    "group": {
      "home_assistant": "Home Assistant-kameror",
      "onvif": "Direkta ONVIF-kameror",
      "manual": "Generiska / manuella kameror",
      "unavailable": "Otillgängliga / kräver reparation"
    },
    "discover": "Sök efter kameror",
    "noMedia": "Ingen kameraentitet",
    "detectionSource": "Detekteringsentitet",
    "snapshotLoading": "Läser in bild",
    "addManual": "Lägg till kamerakälla",
    "sourceEventType": "Källans händelsetyp",
    "onvifTopic": "ONVIF-händelseämne",
    "keepZone": "Behåll nuvarande zon",
    "detections": "Detekteringskanaler",
    "mapTopic": "Lägg till som diagnostik",
    "testObserved": "Observerade detekteringar",
    "addDetection": "Lägg till detekteringskälla",
    "unknownTopics": "Omappade ONVIF-ämnen",
    "snapshotAlt": "Ögonblicksbild från kamerakonfigurationen",
    "saved": "Kamerainställningarna sparades.",
    "identity": "Stabil källidentitet",
    "empty": "Inga kameror hanteras ännu.",
    "cameraEntity": "Home Assistant-kameraentitet (valfritt)",
    "errors": {
      "onvif_ptz_busy": "En annan PTZ-rörelse pågår.",
      "onvif_credentials_invalid": "Ange kamerans användarnamn och lösenord.",
      "onvif_endpoint_invalid": "Ange en giltig lokal ONVIF-värd och port.",
      "onvif_connect_timeout": "ONVIF-kameran svarade inte i tid.",
      "onvif_ptz_failed": "PTZ-kommandot misslyckades. Detekteringen påverkas inte.",
      "onvif_endpoint_already_managed": "Den här ONVIF-slutpunkten hanteras redan av RUBISE.",
      "sensor_binding_conflict": "Den här entiteten är redan kopplad till en annan hanterad sensor.",
      "camera_zone_required": "Välj en zon innan du använder den här detekteringen för larmet.",
      "camera_test_already_active": "Ett kameradetekteringstest pågår redan. Stoppa det först.",
      "onvif_discovery_failed": "ONVIF-upptäckten misslyckades; ange kamerans adress manuellt.",
      "camera_detection_entity_missing": "Detekteringsentiteten är just nu inte tillgänglig i Home Assistant.",
      "onvif_probe_busy": "För många kameraanslutningstester pågår. Försök igen om en stund.",
      "onvif_ptz_unsupported": "Den här kameraprofilen stöder inte säker kontinuerlig PTZ-rörelse.",
      "camera_detection_source_conflict": "Den här detekteringskällan är redan tilldelad en annan kamerakanal.",
      "camera_save_failed": "Kamerakonfigurationen kunde inte sparas. Inga ändringar tillämpades.",
      "onvif_discovery_unavailable": "Lokal ONVIF-upptäckt är otillgänglig; ange kamerans adress manuellt.",
      "onvif_connect_failed": "Det gick inte att ansluta till ONVIF-kameran. Kontrollera dess adress och inloggningsuppgifter.",
      "camera_event_type_required": "Ange källans exakta händelsetyp innan du använder den här händelsen för aviseringar eller larm.",
      "onvif_already_in_home_assistant": "Den här ONVIF-kameran är redan konfigurerad i Home Assistant. Använd dess HA-entiteter i stället.",
      "onvif_dependency_unavailable": "Det valfria ONVIF-biblioteket kunde inte installeras. Home Assistants kameradetekteringar påverkas inte.",
      "onvif_ptz_stop_failed": "PTZ-stoppkommandot misslyckades. Kontrollera kamerans position; tidsgränsen i enheten bör stoppa rörelsen."
    },
    "onvifItem": "ONVIF-händelsepost (exakt inmatning, t.ex. ishuman)",
    "snapshotPrivacy": "Den här förhandsvisningen av konfigurationen lagras inte av RUBISE.",
    "error": "Kameraåtgärden kunde inte slutföras.",
    "snapshotUnavailable": "Home Assistant tillhandahåller ingen bildproxy för den här kameran.",
    "forgetConfirm": "Glömma den här kameran och alla lagrade direkta ONVIF-uppgifter?",
    "snapshotFailed": "Bildbegäran misslyckades; kameradetekteringen påverkas inte.",
    "noDetections": "Inga detekteringskällor är konfigurerade. Lägg till en Home Assistant-entitet som stöds.",
    "discoveryUnavailable": "Kameraupptäckt är otillgänglig. Hanterade kameradetekteringar förblir aktiva.",
    "intro": "Använd kameradetekteringar som larmsensorer och aviseringar. Home Assistant hanterar livevideo.",
    "manualMediaNote": "Källor med enbart video ger inga detekteringar. Koppla en binär sensor eller händelseentitet för larmanvändning.",
    "monitor": "Övervaka",
    "manage": "Hantera",
    "previous": "Föregående",
    "next": "Nästa",
    "seconds": "sekunder",
    "off": "Av",
    "detectedAt": "Detekterad",
    "capturedAt": "Tagen",
    "refreshPreview": "Uppdatera stillbild",
    "noPreview": "Ingen förhandsvisning ännu",
    "captureFailed": "Stillbildstagningen misslyckades",
    "eventStills": "Stillbilder från detekteringar",
    "captureInterval": "Automatisk förhandsvisning",
    "noEventStills": "Inga stillbilder från detekteringar",
    "captureQueued": "Stillbildstagning köad.",
    "eventStillAlt": "Stillbild från kameradetektering",
    "captureOnDetection": "Ta en stillbild vid den här detekteringen",
    "actionsMore": "Fler åtgärder",
    "overview": "Översikt",
    "diagnostics": "Diagnostik",
    "useForAlerts": "Sensoraviseringar",
    "useForAlarm": "Larmutlösare",
    "observedLive": "Liveaktivitet observerad",
    "inferredType": "Typ härledd från namnet",
    "advertisedOnly": "Tillgänglig, ännu inte observerad",
    "addOrRepairSource": "Lägg till eller reparera en detekteringskälla",
    "advancedSource": "Källdetaljer och manuell mappning",
    "neverObserved": "Ingen detekteringsaktivitet registrerad ännu",
    "motionWarning": "Allmän rörelse kan utlösas av insekter, husdjur eller kamerans känslighet. Verifiera verkliga händelser innan du använder den för larmet.",
    "access": "Mobilåtkomst",
    "mobileControls": "Mobila kamerakontroller",
    "mobileAccess": "Vem som kan se den här kameran",
    "mobileAccessModes": {
      "admin_only": "Endast administratörer",
      "all": "Alla mobilprofiler",
      "restricted": "Endast valda användare"
    },
    "mobileAccessAllow": "Tillåtna användare",
    "mobileAccessMode": "Visningspolicy",
    "mobileAccessDeny": "Uteslutna användare",
    "addCatalogDetection": "Lägg till från katalog",
    "addManualDetection": "Lägg till manuellt"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "Lagring {used}; återställning {recovery}; ledigt {free}",
      "capacityForecast": "Journaltillväxt {daily}/dag; reservutrymme för {days} dagar (ingen frigöring)",
      "capacityWarning": "Lagringen kan nå sin journalreserv inom 7 dagar.",
      "pendingMutations": "Väntande {count}; uppskattad storlek {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "Exporten ryms inom importgränserna.",
      "importWarning": "Exporten ligger nära eller utanför importgränserna, eller så är kompatibiliteten okänd.",
      "importNearLimit": "Exporten ryms men ligger nära en importstorleksgräns.",
      "importIncompatible": "Exporten uppfyller inte de aktuella importgränserna eller schemat.",
      "importUnknown": "Exportens kompatibilitet är okänd eftersom HTTP-gränsen inte är tillgänglig."
    }
  }
};
