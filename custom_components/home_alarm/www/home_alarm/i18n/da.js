export default {
  "meta": {
    "id": "da",
    "label": "Danish",
    "nativeLabel": "Dansk",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "Panelet RUBISE Home Alarm kunne ikke indlæses."
    },
    "tabs": {
      "overview": "Oversigt",
      "users": "Brugere",
      "modes": "Tilstande",
      "zones": "Zoner",
      "sensors": "Sensorer",
      "rfBridge": "RF Bridge",
      "devices": "Enheder",
      "recipes": "Opskrifter",
      "esphomeManager": "ESPHome-styring",
      "notifications": "Underretninger",
      "sensorAlerts": "Sensoradvarsler",
      "system": "System",
      "mqttManager": "MQTT-styring",
      "help": {
        "overview": "Aktuel alarmstatus og opsætningsoversigt.",
        "users": "PIN-koder, roller og legitimationsoplysninger.",
        "modes": "Adfærd for tilkoblingstilstande.",
        "zones": "Sensorgrupper og områder.",
        "sensors": "Administrerede alarmsensorer.",
        "sensorAlerts": "Advarselsregler pr. sensor.",
        "notifications": "Underretningsenheder, grupper og regler.",
        "recipes": "Handlinger og tidsplaner udløst af alarmen.",
        "devices": "Find Home Assistant-entiteter.",
        "mqttManager": "MQTT-bro og opdagelse.",
        "rfBridge": "Parring og diagnostik af integrerede RF-sensorer.",
        "esphomeManager": "ESPHome-enheder og YAML-builder.",
        "system": "Globale indstillinger.",
        "alarmCard": "Tilpas dashboardets alarmkort og opsætningshjælperen.",
        "sos": "Stille tvang, panikkilder og nødhændelser."
      },
      "alarmCard": "Alarmkort",
      "sos": "SOS / Tvang"
    },
    "common": {
      "actions": "Handlinger",
      "add": "Tilføj",
      "adding": "Tilføjer...",
      "advancedMode": "Avanceret tilstand",
      "alarm": "Alarm",
      "all": "Alle",
      "apply": "Anvend",
      "available": "tilgængelig",
      "bindings": "binding(er)",
      "cancel": "Annuller",
      "close": "Luk",
      "change": "Skift",
      "clear": "Ryd",
      "confirm": "Bekræft",
      "conflict": "Indstillingerne er ændret andetsteds. Opdater og gennemgå, før du gemmer.",
      "continue": "Fortsæt",
      "copy": "Kopiér",
      "copied": "kopieret",
      "delete": "Slet",
      "disable": "Deaktiver",
      "diagnostics": "Diagnostik",
      "disabled": "deaktiveret",
      "duplicate": "Dupliker",
      "edit": "Rediger",
      "enable": "Aktiver",
      "enabled": "aktiveret",
      "error": "Fejl",
      "export": "Eksportér",
      "import": "Importér",
      "inactive": "Inaktiv",
      "active": "Aktiv",
      "id": "ID",
      "language": "Sprog",
      "loading": "Indlæser",
      "managed": "Administreret",
      "no": "Nej",
      "never": "aldrig",
      "none": "Ingen",
      "refresh": "Opdater",
      "reload": "Genindlæs",
      "remove": "Fjern",
      "replace": "Erstat",
      "retry": "Prøv igen",
      "reset": "Nulstil",
      "resetStats": "Nulstil statistik",
      "save": "Gem",
      "saved": "Gemt",
      "saving": "Gemmer...",
      "search": "Søg",
      "settings": "Indstillinger",
      "showAll": "Vis alle ({{count}})",
      "showAll_one": "Vis alle ({{count}})",
      "showLess": "Vis færre",
      "unavailable": "utilgængelig",
      "unknown": "Ukendt",
      "unsaved": "Ikke gemt",
      "validate": "Valider",
      "yes": "Ja",
      "states": {
        "disarmed": "Frakoblet",
        "armed_home": "Tilkoblet hjemme",
        "armed_away": "Tilkoblet ude",
        "armed_night": "Tilkoblet nat",
        "armed_vacation": "Tilkoblet ferie",
        "armed_custom_bypass": "Tilkoblet med tilpasset omgåelse",
        "arming_home": "Tilkobler hjemme",
        "arming_away": "Tilkobler ude",
        "arming": "Tilkobler",
        "pending": "Afventer",
        "triggered": "Udløst",
        "sos_triggered": "SOS / Tvang udløst",
        "sos_cleared": "SOS / Tvang afsluttet"
      },
      "print": "Udskriv",
      "deleteConfirm": "Slet {{name}}?",
      "help": "Hjælp",
      "enabledLabel": "Aktiveret",
      "disabledLabel": "Deaktiveret",
      "typeToConfirm": "Skriv frasen for at bekræfte",
      "ok": "OK",
      "hide": "Skjul"
    },
    "errors": {
      "unexpected": "Der opstod en uventet fejl",
      "loadConfig": "Konfigurationen kunne ikke indlæses",
      "panelSectionFailed": "Panelsektionen kunne ikke indlæses",
      "saveFailed": "Lagring mislykkedes",
      "adminPinRequired": "Administrator-PIN påkrævet for denne ændring",
      "reloadFailed": "Genindlæsning mislykkedes",
      "actionFailed": "Handlingen mislykkedes",
      "sectionFailedToLoad": "Panelsektionen kunne ikke indlæses",
      "sectionFailedToRender": "Panelsektionen kunne ikke gengives",
      "configReloadFailed": "Genindlæsning af konfigurationen mislykkedes",
      "retry": "Prøv igen",
      "reloadPanel": "Genindlæs panel",
      "resumeRecovered": "Panelet blev gendannet efter genoptagelse af browseren",
      "activeTabUnavailable": "Den aktive sektion er ikke længere tilgængelig",
      "adminPinTitle": "Bekræft med administrator-PIN",
      "admin_pin_required": "Administrator-PIN påkrævet for denne ændring",
      "transitionRecovered": {
        "title": "Alarmovergang gendannet",
        "message": "Den forrige tilkoblingshandling blev ikke gennemført, og alarmen blev sat tilbage til Frakoblet."
      },
      "adminPinNotEntered": "Ikke gemt. Denne ændring kræver en administrator-PIN.",
      "adminPinWrong": "Ikke gemt. Administrator-PIN-koden er forkert.",
      "door_side_unknown": "RUBISE hørte ikke døren tydeligt. Åbn eller luk den én gang, og svar igen.",
      "integrated_rf_bridge_disabled": "RF Bridge er slået fra. Slå den til i RF Bridge-indstillingerne.",
      "notifications_disabled": "Underretninger er slået fra. Slå dem til under Underretninger.",
      "notification_device_disabled": "Denne enhed modtager endnu ikke RUBISE-alarmer. Aktivér den først.",
      "no_enabled_notification_targets": "Ingen enhed er aktiveret til underretninger endnu.",
      "pin_already_in_use": "Denne PIN-kode er allerede i brug. Vælg en anden.",
      "invalid_pin_format": "En PIN-kode har 4 til 10 cifre."
    },
    "overview": {
      "currentState": "Aktuel tilstand",
      "armDisarm": "Tilkobl / Frakobl",
      "dashboards": "Dashboard",
      "enterPin": "Indtast PIN",
      "pinRequired": "PIN påkrævet",
      "submit": "Send",
      "cancelAction": "Annuller",
      "noActiveZones": "Ingen aktive zoner",
      "sensorsOnline": "Sensorer online",
      "zonesCovered": "Dækkede zoner",
      "recentActivity": "Seneste aktivitet",
      "cards": {
        "notificationTargets": "Underretningsmål",
        "sensorSummary": "Sensoroversigt",
        "systemSetup": "Systemopsætning",
        "automationSummary": "Automatiseringsoversigt",
        "companionTargets": "Companion-underretningsmål",
        "cameras": "Administrerede kameraer"
      },
      "metrics": {
        "enabled": "Aktiveret",
        "available": "Tilgængelig",
        "unavailable": "Utilgængelig",
        "total": "I alt",
        "managed": "Administreret",
        "known": "Kendt",
        "alerts": "Advarsler",
        "armModes": "Tilkoblingstilstande",
        "visibleZones": "Synlige zoner",
        "admins": "Administratorer",
        "otherUsers": "Andre brugere",
        "alarmActions": "Alarmhandlinger",
        "inputAdapters": "Inputadaptere",
        "schedules": "Tidsplaner",
        "targets": "Mål",
        "alertRules": "Advarselsregler",
        "users": "Brugere",
        "reactions": "Reaktioner",
        "actionSchedules": "Handlingsplaner",
        "vacationSchedules": "Ferieplaner",
        "alarmSchedules": "Alarmplaner",
        "paired": "Parret",
        "warnings": "Advarsler",
        "bursts": "Byger",
        "runtime": "Kørsel",
        "devices": "Enheder",
        "panels": "Paneler"
      },
      "status": {
        "allTargetsReachable": "Alle aktiverede mål kan nås",
        "noEnabledTargets": "Ingen aktiverede underretningsmål",
        "noActiveSensorAlerts": "Ingen aktive sensoradvarsler",
        "historyPanelEnabled": "Historikpanelet er aktiveret",
        "historyPanelDisabled": "Historikpanelet er deaktiveret",
        "noAutomationRecipes": "Ingen konfigurerede automatiseringsopskrifter",
        "moreUnavailable": "{{count}} flere utilgængelige",
        "moreUnavailable_one": "{{count}} mere utilgængelig",
        "armModesEnabled": "{{count}} tilkoblingstilstande aktiveret",
        "armModesEnabled_one": "{{count}} tilkoblingstilstand aktiveret",
        "usersGuests": "{{users}} brugere, {{guests}} gæster",
        "reactionsSchedules": "{{reactions}} reaktioner, {{schedules}} tidsplaner",
        "targetsCount": "{{count}} mål",
        "targetsCount_one": "{{count}} mål",
        "knownSensorsCount": "{{count}} kendte sensorer",
        "knownSensorsCount_one": "{{count}} kendt sensor",
        "sensorAlertsCount": "{{count}} sensoradvarsler",
        "sensorAlertsCount_one": "{{count}} sensoradvarsel",
        "actionTargetsCount": "{{count}} handlingsmål",
        "actionTargetsCount_one": "{{count}} handlingsmål"
      },
      "hero": {
        "title": "Aktuel alarmstatus",
        "description": "Oversigt er et dashboard til tilstand og navigation. Brug Smart alarmkort til at tilkoble og frakoble.",
        "ready": "Klar",
        "protected": "Beskyttet",
        "pending": "Tilkobler eller venter",
        "triggered": "Alarm udløst",
        "triggeredBy": "Udløst af {{sensor}}",
        "exitDelay": "Udgangsforsinkelse: {{seconds}} s",
        "entryDelay": "Indgangsforsinkelse: {{seconds}} s",
        "waiting": "Venter på opdatering",
        "lastActivity": "Seneste aktivitet: {{sensor}} · {{time}}",
        "noActivity": "Ingen seneste sensoraktivitet"
      },
      "actions": {
        "openAlarmCard": "Åbn alarmkort",
        "openHistory": "Åbn Historik",
        "enableHistory": "Aktivér Historik",
        "openNotifications": "Åbn Underretninger",
        "openSensors": "Åbn Sensorer",
        "openSensorAlerts": "Åbn Sensoradvarsler",
        "openSystem": "Åbn System",
        "openUsers": "Åbn Brugere",
        "openRecipes": "Åbn Opskrifter",
        "openRfBridge": "Åbn RF Bridge",
        "openEspHome": "Åbn ESPHome-styring"
      },
      "tones": {
        "ok": "OK",
        "info": "Info",
        "warn": "Kræver opmærksomhed",
        "critical": "Kritisk",
        "neutral": "Status"
      },
      "health": {
        "title": "Systemtilstand",
        "description": "Kompakte statuskort for RUBISE Home Alarms vigtigste delsystemer.",
        "notifications": {
          "title": "Underretningsmål",
          "ok": "Alle aktiverede mål kan nås",
          "unavailable": "{{count}} mål er utilgængelige",
          "unavailable_one": "{{count}} mål er utilgængeligt",
          "disabled": "Underretninger er deaktiveret"
        },
        "sensors": {
          "title": "Sensoroversigt",
          "ok": "Ingen aktive sensorer rapporteret",
          "active": "{{count}} aktive sensorer",
          "active_one": "{{count}} aktiv sensor"
        },
        "system": {
          "title": "Systemopsætning",
          "ok": "Grundopsætningen ser klar ud",
          "historyOff": "Historikpanelet er deaktiveret"
        },
        "automation": {
          "title": "Automatiseringsoversigt",
          "summary": "{{reactions}} reaktioner · {{schedules}} tidsplaner",
          "invalid": "{{count}} ugyldige tidsplaner",
          "invalid_one": "{{count}} ugyldig tidsplan"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "Kørsel aktiv",
          "enabled": "Aktiveret, venter på aktivitet",
          "disabled": "Integreret RF Bridge er deaktiveret"
        },
        "esphome": {
          "title": "ESPHome-styring",
          "summary": "{{count}} administrerede enheder",
          "summary_one": "{{count}} administreret enhed",
          "empty": "Ingen administrerede enheder"
        }
      },
      "attention": {
        "title": "Kræver opmærksomhed",
        "description": "Punkter, der kan handles på, med en tydelig årsag og konsekvens.",
        "notificationsDisabled": {
          "title": "Underretninger er deaktiveret",
          "description": "RUBISE er konfigureret til ikke at sende underretninger.",
          "reason": "Den globale kontakt for Underretninger er slået fra.",
          "impact": "Alarm-, SOS- og Sensoradvarselshændelser kan stadig blive registreret, men ingen får besked via de konfigurerede mål."
        },
        "noNotificationTargets": {
          "title": "Der er ikke konfigureret nogen underretningsmål",
          "description": "Der er ingen destination til levering af advarsler.",
          "reason": "Der er ikke konfigureret nogen mobilapp, notify-tjeneste eller brugerdefineret hændelsesmål.",
          "impact": "Selv hvis underretninger er aktiveret, har RUBISE ingen steder at sende alarm- eller sensoradvarselsmeddelelser hen."
        },
        "notificationUnavailable": {
          "title": "{{count}} underretningsmål er utilgængelige",
          "title_one": "{{count}} underretningsmål er utilgængeligt",
          "description": "Et eller flere aktiverede underretningsmål kan ikke nås i øjeblikket.",
          "reason": "{{count}} aktiverede mål rapporterer utilgængelig eller manglende tilgængelighed.",
          "reason_one": "{{count}} aktiveret mål rapporterer utilgængelig eller manglende tilgængelighed.",
          "impact": "Vigtige alarm- eller sensoradvarselsunderretninger når muligvis ikke frem til alle tilsigtede enheder eller tjenester."
        },
        "noManagedSensors": {
          "title": "Ingen administrerede alarmsensorer",
          "description": "Alarmen har ingen administreret sensorbeholdning at vurdere.",
          "reason": "Der er ikke konfigureret nogen RUBISE-administrerede sensorer.",
          "impact": "Zoner og alarmtilstande kan ikke beskytte hjemmet, før der er tilføjet og tildelt sensorer."
        },
        "activeSensors": {
          "title": "{{count}} aktive sensorer",
          "title_one": "{{count}} aktiv sensor",
          "description": "Sensorer er aktive, mens alarmtilstanden gør dem relevante.",
          "reason": "Alarmen er tilkoblet, tilkobler, afventer eller er udløst, og {{count}} sensorer er aktive.",
          "reason_one": "Alarmen er tilkoblet, tilkobler, afventer eller er udløst, og {{count}} sensor er aktiv.",
          "impact": "Åbne eller aktive sensorer kan påvirke beredskab, indgangs-/udgangsforsinkelse eller den aktuelle udløsningskontekst."
        },
        "sensorAlertsDisabled": {
          "title": "Sensoradvarsler er konfigureret, men deaktiveret",
          "description": "Advarsler om stille tilstedeværelse er konfigureret, men udløses ikke.",
          "reason": "{{count}} Sensoradvarselsregler findes, mens funktionen Sensoradvarsler er deaktiveret.",
          "reason_one": "{{count}} Sensoradvarselsregel findes, mens funktionen Sensoradvarsler er deaktiveret.",
          "impact": "Hovedalarmen er uændret, men disse regler, der kun underretter, giver ikke besked, når matchende sensorer eller zoner bliver aktive."
        },
        "historyDisabled": {
          "title": "Historikpanelet er deaktiveret",
          "description": "Det detaljerede, indbyggede Historikpanel er ikke registreret.",
          "reason": "Indstillingen for panelet Alarmhistorik er slået fra.",
          "impact": "Oversigt kan stadig vise et kort resumé af seneste aktivitet, men detaljerede tidslinjer, genafspilning, varmekort og eksporter er ikke tilgængelige fra sidepanelet."
        },
        "noAdmins": {
          "title": "Ingen administratorbrugere konfigureret",
          "description": "Ingen RUBISE-bruger har i øjeblikket administratorrollen.",
          "reason": "Brugerlisten har nul brugere med administratorrollen.",
          "impact": "Administrations- og gendannelsesforløb kan blive uklare, fordi handlinger, der kræver administrator, har brug for en administratorkonto."
        },
        "invalidSchedules": {
          "title": "{{count}} ugyldige tidsplaner",
          "title_one": "{{count}} ugyldig tidsplan",
          "description": "Nogle tidsplaner i Opskrifter kunne ikke registreres af planlæggeren.",
          "reason": "{{count}} tidsplaner har en ugyldig tid, dag, handling eller sikkerhedskonfiguration.",
          "reason_one": "{{count}} tidsplan har en ugyldig tid, dag, handling eller sikkerhedskonfiguration.",
          "impact": "Disse tidsplaner kører ikke, før deres konfiguration er rettet."
        },
        "noNextRun": {
          "title": "{{count}} tidsplaner har ingen næste kørsel",
          "title_one": "{{count}} tidsplan har ingen næste kørsel",
          "description": "Nogle aktiverede tidsplaner forventes ikke at køre igen.",
          "reason": "{{count}} tidsplaner er aktiveret, men har ingen fremtidig kørselstid.",
          "reason_one": "{{count}} tidsplan er aktiveret, men har ingen fremtidig kørselstid.",
          "impact": "Tidsplanen kan med vilje være uden for rækkevidde, eller dens dage, tid, handlinger eller tilstandsgrænser skal måske justeres."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge er deaktiveret, mens der er parrede sensorer",
          "description": "Der findes parrede RF-sensorer, men den integrerede RF Bridge-kørsel er slået fra.",
          "reason": "RF Bridge har gemte parrede sensorer, mens integreret RF-indtagelse er deaktiveret.",
          "impact": "Gemte RF-sensordefinitioner består, men live RF-aktivitet behandles ikke gennem den integrerede bridge."
        },
        "rfWarnings": {
          "title": "{{count}} RF Bridge-advarsler",
          "title_one": "{{count}} RF Bridge-advarsel",
          "description": "RF Bridge-diagnostikken fandt advarselsgrupper, der måske skal gennemgås.",
          "reason": "{{count}} RF Bridge-advarselsgrupper rapporteres i øjeblikket.",
          "reason_one": "{{count}} RF Bridge-advarselsgruppe rapporteres i øjeblikket.",
          "impact": "Nogle RF-sensorer kan have problemer med tilknytning, genkendelse, undertrykkelse eller mulighed for at udløse."
        },
        "esphomeWarnings": {
          "title": "{{count}} ESPHome-advarsler",
          "title_one": "{{count}} ESPHome-advarsel",
          "description": "ESPHome-styring har genererede advarsler eller advarsler på enhedsniveau.",
          "reason": "{{count}} ESPHome-advarsler rapporteres i øjeblikket.",
          "reason_one": "{{count}} ESPHome-advarsel rapporteres i øjeblikket.",
          "impact": "Genererede paneler eller administrerede moduler virker muligvis stadig, men deres konfiguration bør gennemgås, før du stoler på dem."
        },
        "labels": {
          "reason": "Årsag:",
          "impact": "Hvorfor det betyder noget:"
        },
        "dismiss": "Afvis",
        "dismissAria": "Afvis {{title}}",
        "showDismissed": "Vis afviste ({{count}})",
        "showDismissed_one": "Vis afviste ({{count}})",
        "dismissedDescription": "De aktuelle meddelelser er afvist. De vender tilbage, hvis den tilhørende tilstand ændres.",
        "notificationRuleNoRecipients": {
          "title": "»{{rule}}« giver ingen besked til nogen",
          "description": "Denne underretning er slået til, men ingen af dens grupper har en aktiveret telefon eller et aktiveret mål.",
          "reason": "Hver gruppe i denne regel er tom, eller dens enheder er deaktiveret eller ikke tildelt en administrator.",
          "impact": "Når det sker, registrerer RUBISE det, men ingen modtager en underretning. Føj en enhed til gruppen, eller vælg en anden gruppe."
        }
      },
      "registry": {
        "description": "Aktuel driftstilstand fra fælles backend-kontroller. Sunde valgfrie systemer vises kompakt.",
        "openConfiguration": "Gennemgå konfiguration",
        "healthySystems": "Sunde systemer ({{count}})",
        "healthySystems_one": "Sunde systemer ({{count}})",
        "loading": "Systemtilstanden indlæses.",
        "states": {
          "healthy": "OK",
          "informational": "Info",
          "degraded": "Kræver opmærksomhed",
          "critical": "Kritisk",
          "unknown": "Ukendt",
          "disabled": "Deaktiveret",
          "not_configured": "Ikke konfigureret"
        },
        "categories": {
          "core_protection": "Kernebeskyttelse",
          "communications": "Kommunikation",
          "automation": "Automatisering",
          "integrity": "Integritet og vedligeholdelse"
        },
        "providers": {
          "alarm_runtime": "Alarmkørsel",
          "protection_coverage": "Beskyttelsesdækning",
          "sensors": "Sensorer",
          "credentials_access": "Legitimationsoplysninger og adgang",
          "notifications": "Levering af underretninger",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "Opskrifter og tidsplaner",
          "sensor_alerts": "Sensoradvarsler",
          "storage": "Lagringstilstand",
          "backup_recovery": "Sikkerhedskopi og gendannelse",
          "sos_duress": "SOS / Tvang",
          "capability_registry": "Alarmhandlinger",
          "guided_test": "Guidet alarmtest",
          "phone_departure": "Telefonafgang",
          "history_retention": "Opbevaring af historik",
          "configuration_sync": "Konfigurationssynkronisering",
          "cameras": "Kameraer"
        },
        "summary": {
          "sos": "SOS-hændelse aktiv: {{active}}",
          "phoneDeparture": "{{rules}} regler for Smart tilkobling; {{profiles}} placeringsprofiler",
          "capabilities": "{{targets}} registrerede mål; {{unavailable}} utilgængelige",
          "sync": "Konfigurationsrevision {{revision}} er synkroniseret",
          "history": "Opbevaring af historik: {{days}} dage",
          "guidedTest": "Status for guidet test: {{status}}",
          "alarmRuntime": "Aktuel tilstand: {{state}}",
          "protection": "{{modes}} aktiverede tilstande beskytter {{sensors}} sensorer",
          "sensors": "{{enabled}} aktiveret; {{unavailable}} utilgængelige",
          "notifications": "{{available}} af {{eligible}} aktiverede mål kan nås",
          "mqtt": "{{subscriptions}} aktive abonnementer",
          "rfBridge": "{{paired}} parrede sensorer; kørsel aktiv: {{runtime}}",
          "esphome": "{{enabled}} aktiverede enheder; {{unavailable}} utilgængelige; {{unknown}} afventer live-status",
          "recipes": "{{active}} aktive automatiseringer; {{invalid}} ugyldige",
          "sensorAlerts": "{{rules}} regler; {{suspended}} suspenderede",
          "storage": "Skrivninger til den kanoniske lagring overvåges",
          "backup": "{{snapshots}} gendannelsesøjebliksbilleder er tilgængelige",
          "checkFailed": "Denne tilstandskontrol kunne ikke gennemføres",
          "unknown": "Tilstanden er i øjeblikket ukendt",
          "access": "{{users}} brugere; {{admins}} administratorer",
          "cameras": "{{enabled}} kameradetekteringer i brug; {{unavailable}} utilgængelige",
          "sosClear": "Ingen aktiv SOS-hændelse · leveringsmål: {{targets}}",
          "sosActive": "SOS-hændelse aktiv · leveringsmål: {{targets}}",
          "rfBridgeRunning": "Modtager kører · parrede sensorer: {{paired}}",
          "rfBridgeStopped": "Modtager stoppet · parrede sensorer: {{paired}}"
        },
        "metrics": {
          "needs_review": "Skal gennemgås",
          "active_incident": "Aktiv hændelse",
          "delivery_targets": "Leveringsmål",
          "profiles": "Profiler",
          "targets": "Mål",
          "revision": "Revision",
          "retention_days": "Opbevaringsdage",
          "active_session": "Aktiv session",
          "state": "Tilstand",
          "transition": "Overgang",
          "enabled_modes": "Aktiverede tilstande",
          "protected_sensors": "Beskyttede sensorer",
          "zones": "Zoner",
          "enabled": "Aktiveret",
          "unavailable": "Utilgængelig",
          "active": "Aktiv",
          "users": "Brugere",
          "admins": "Administratorer",
          "reachable": "Kan nås",
          "needs_attention": "Kræver opmærksomhed",
          "unknown": "Ukendt",
          "subscriptions": "Abonnementer",
          "available": "Tilgængelig",
          "paired": "Parret",
          "runtime": "Kørsel",
          "warnings": "Advarsler",
          "invalid": "Ugyldig",
          "rules": "Regler",
          "suspended": "Suspenderet",
          "write_failures": "Skrivefejl",
          "blocked": "Blokerede skrivninger",
          "recovery_snapshots": "Gendannelsesøjebliksbilleder",
          "history_pending": "Historik venter på at blive gemt",
          "oldest_unsaved_seconds": "Ældste ikke-gemte ændring",
          "unmerged_bytes": "Historik, der endnu ikke er flettet",
          "merge_failures": "Fletningsfejl",
          "cleanup_backlog": "Oprydningsefterslæb",
          "rf_pending": "RF-indlæring venter på at blive gemt",
          "rf_unmerged_bytes": "RF-indlæring, der endnu ikke er flettet",
          "rf_commit_ms": "Seneste RF-gemmetidspunkt",
          "rf_cleanup_backlog": "RF-oprydningsefterslæb",
          "pending_mutation_estimated_bytes": "Størrelse på ikke-gemte ændringer",
          "pending_mutation_count": "Ikke-gemte ændringer",
          "capacity_warning": "Lav diskplads",
          "capacity_available": "Diskkontrol virker",
          "recovery_archive_bytes": "Størrelse på gendannelsesarkiv"
        },
        "issues": {
          "guidedTest": {
            "title": "Den seneste guidede test skal gennemgås",
            "description": "{{count}} testpunkter mislykkedes eller kræver gennemgang af en administrator.",
            "description_one": "{{count}} testpunkt mislykkedes eller kræver gennemgang af en administrator.",
            "impact": "Beskyttelsen bør ikke betragtes som fuldt verificeret, før disse testpunkter er løst."
          },
          "alarmUnavailable": {
            "title": "Alarmkørslen er utilgængelig",
            "description": "Den primære alarmentitet er ikke indlæst i øjeblikket.",
            "impact": "Man kan ikke stole på alarmtilstanden og sikkerhedshandlingerne, før kørslen er genoprettet."
          },
          "transition": {
            "title": "Alarmovergangen skal gennemgås",
            "description": "Overgangsdiagnostikken rapporterer en inkonsistent eller mislykket watchdog-tilstand.",
            "impact": "En indgangs- eller udgangsforsinkelse bliver muligvis ikke gennemført som forventet."
          },
          "noModes": {
            "title": "Ingen alarmtilstande er aktiveret",
            "description": "Beskyttelsen kan ikke tilkobles, fordi alle alarmtilstande er deaktiveret.",
            "impact": "Hjemmet har ingen brugbar tilkoblet beskyttelsestilstand."
          },
          "sensorsUnavailable": {
            "title": "{{count}} aktiverede sensorer er utilgængelige",
            "title_one": "{{count}} aktiveret sensor er utilgængelig",
            "description": "Konfigurerede beskyttelsessensorer mangler eller er utilgængelige i Home Assistant.",
            "impact": "Berørte områder rapporterer muligvis ikke indbrudsaktivitet."
          },
          "notificationTarget": {
            "title": "Et underretningsmål kræver opmærksomhed",
            "description": "Det aktiverede mål er i øjeblikket utilgængeligt ({{reason}}).",
            "impact": "Alarm- eller SOS-meddelelser, der dirigeres til dette mål, når muligvis ikke frem."
          },
          "mqtt": {
            "title": "MQTT er aktiveret, men utilgængelig",
            "description": "MQTT-broen kan i øjeblikket ikke bruge Home Assistants MQTT-integration.",
            "impact": "Konfigurerede MQTT-input og -output holder muligvis op med at opdatere."
          },
          "rfRuntime": {
            "title": "RF Bridge-kørslen er inaktiv",
            "description": "Den integrerede RF Bridge er aktiveret, men ingen kørsel er aktiv.",
            "impact": "Aktivitet fra parrede RF-sensorer når muligvis ikke frem til alarmen."
          },
          "esphome": {
            "title": "{{name}} er utilgængelig",
            "description": "RUBISE kan ikke bekræfte, at denne enhed virker. En enhed, der virker, kontakter RUBISE mindst én gang i minuttet, og der er ikke kommet noget for nylig. Home Assistant viser den måske stadig som tilgængelig.",
            "impact": "Dette panel eller modul modtager eller sender muligvis ikke alarmopdateringer."
          },
          "sensorAlerts": {
            "title": "Sensoradvarselsregler skal repareres manuelt",
            "description": "{{count}} regler mistede underretningsafhængigheder, som ikke kan gendannes automatisk.",
            "description_one": "{{count}} regel mistede underretningsafhængigheder, som ikke kan gendannes automatisk.",
            "impact": "Disse regler leverer ikke advarsler, før deres mål er gennemgået."
          },
          "sensorAlertsSuspended": {
            "title": "Sensoradvarselsregler er midlertidigt suspenderet",
            "description": "{{count}} regler venter på fjernede underretningsenheder.",
            "description_one": "{{count}} regel venter på fjernede underretningsenheder.",
            "impact": "Disse regler er stadig sikre, men kan ikke levere, før en egnet rute vender tilbage."
          },
          "storage": {
            "title": "Skrivninger til den kanoniske lagring mislykkes",
            "description": "RUBISE registrerede {{count}} på hinanden følgende fejl ved skrivning til lagringen.",
            "description_one": "RUBISE registrerede {{count}} fejl ved skrivning til lagringen.",
            "impact": "Konfigurationsændringer overlever muligvis ikke en genstart; gennemgå lagringstilstanden med det samme."
          },
          "backup": {
            "title": "Gendannelse fra sikkerhedskopi mislykkedes",
            "description": "Den seneste gendannelsesjournal rapporterer en mislykket gendannelse eller tilbagerulning.",
            "impact": "Konfigurationens integritet skal gennemgås, før der foretages endnu en gendannelse."
          },
          "checkFailed": {
            "title": "En tilstandskontrol mislykkedes",
            "description": "Ét delsystem kunne ikke beregne sin aktuelle tilstand.",
            "impact": "Andre tilstandsresultater er stadig gyldige, men dette delsystems tilstand er ukendt."
          },
          "history": {
            "title": "Opbevaringen af historik er ugyldig",
            "description": "Alarmhistorik er aktiveret, men dens opbevaringsperiode er ikke gyldig.",
            "impact": "Oprydning og opbevaring af historik kan ikke fungere forudsigeligt, før indstillingen er rettet."
          },
          "sos": {
            "title": "SOS har ingen underretningsrute",
            "impact": "Nødmeddelelser kan ikke leveres, før en underretningsrute er genoprettet.",
            "description": "En SOS- eller tvangshændelse er aktiv, men intet aktiveret underretningsmål er egnet."
          },
          "capabilities": {
            "title": "Mål for alarmhandlinger skal gennemgås",
            "description": "{{count}} aktiverede handlingsmål er eksplicit utilgængelige.",
            "description_one": "{{count}} aktiveret handlingsmål er eksplicit utilgængeligt.",
            "impact": "Opskrifter eller kontroller, der bruger disse mål, bliver muligvis ikke gennemført."
          },
          "phoneDeparture": {
            "title": "Profiler til Telefonafgang skal gennemgås",
            "description": "{{count}} profiler til Smart tilkobling eller placering har ugyldige afhængigheder.",
            "description_one": "{{count}} profil til Smart tilkobling eller placering har ugyldige afhængigheder.",
            "impact": "Tilkobling baseret på afgang kører muligvis ikke, før disse profiler er repareret."
          },
          "cameraDetection": {
            "title": "{{count}} kameradetekteringsinput er utilgængelige",
            "title_one": "{{count}} kameradetekteringsinput er utilgængeligt",
            "impact": "Berørte kamera-alarm- eller advarselskanaler kan ikke rapportere nye detekteringer.",
            "description": "En konfigureret kameradetekteringsentitet mangler eller er utilgængelig i Home Assistant."
          },
          "noProtectingSensors": {
            "title": "Ingen sensor beskytter dit hjem",
            "description": "Du har sensorer, men ingen aktiveret tilkoblingstilstand bruger dem.",
            "impact": "Tilkobling opdager ingenting, før en tilstand overvåger en zone med sensorer i."
          },
          "sensorAlertsNoPhone": {
            "description": "Advarselsregler uden nogen at give besked: {{count}}."
          },
          "esphomeFirmware": {
            "title": "{{name}} har brug for ny firmware",
            "description": "Firmwaren på denne enhed er for gammel til denne version af RUBISE, så intet af det, den sender, når frem. Åbn ESPHome-styring i RUBISE-panelet, generér enhedens fil igen, og flash den.",
            "impact": "Indtil da kan et tastatur eller en læser hverken til- eller frakoble, og et relæ sender ikke sine 433 MHz-sensorer videre."
          },
          "esphomeRfSensors": {
            "title": "433 MHz-sensorer viser måske en gammel tilstand",
            "description": "Intet relæ er bekræftet som fungerende, så RUBISE hører ikke fra dine 433 MHz-sensorer ({{count}}). Hver sensor viser fortsat sin seneste tilstand.",
            "impact": "En åben dør kan blive vist som lukket, og disse sensorer kan ikke udløse alarmen."
          }
        },
        "details": "Detaljer ({{count}})",
        "details_one": "Detaljer ({{count}})",
        "noConfigured": "Ingen konfigurerede systemer"
      },
      "activity": {
        "title": "Seneste aktivitet",
        "description": "En let visning af seneste sensoraktivitet. Åbn Historik for den fulde hændelseslog.",
        "empty": "Der er endnu ingen seneste aktivitet.",
        "unknownTime": "Ukendt tidspunkt",
        "justNow": "lige nu",
        "minutesAgo": "{{count}} min siden",
        "minutesAgo_one": "{{count}} min siden",
        "hoursAgo": "{{count}} t siden",
        "hoursAgo_one": "{{count}} t siden"
      },
      "quickActions": {
        "title": "Hurtige handlinger",
        "description": "Spring til det rette område for opsætning eller administration.",
        "sensors": "Sensorer",
        "sensorAlerts": "Sensoradvarsler",
        "notifications": "Underretninger",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome-styring",
        "recipes": "Opskrifter",
        "alarmCard": "Alarmkort",
        "history": "Historik",
        "guidedTest": "Kør guidet alarmtest"
      }
    },
    "users": {
      "title": "Brugere",
      "addUser": "Tilføj bruger",
      "editUser": "Rediger bruger",
      "name": "Navn",
      "role": "Rolle",
      "pin": "PIN",
      "adminPin": "Administrator-PIN",
      "adminPinAddHelp": "Påkrævet for at godkende tilføjelse af en bruger",
      "accountEnabled": "Konto aktiveret",
      "noUsers": "Ingen brugere konfigureret",
      "credentials": "Legitimationsoplysninger",
      "credentialEnrollment": "Registrering af legitimationsoplysninger",
      "pinLockout": "PIN-udelukkelse",
      "sosDuressMode": "SOS / Tvang-tilstand",
      "sosSources": "SOS-kilder",
      "rfidTags": "RFID-brikker",
      "fingerprints": "Fingeraftryk",
      "roles": {
        "admin": "Admin",
        "user": "Bruger",
        "guest": "Gæst"
      },
      "errors": {
        "adminPinRequiredAdd": "Administrator-PIN er påkrævet for at tilføje brugere",
        "nameRequired": "Navn er påkrævet",
        "pinRequired": "PIN er påkrævet",
        "pinMin4": "PIN skal have mindst 4 cifre",
        "addFailed": "Brugeren kunne ikke tilføjes",
        "saveFailed": "Brugeren kunne ikke gemmes",
        "currentAdminPinRequired": "Den aktuelle administrator-PIN er påkrævet",
        "newPinRequired": "Ny PIN er påkrævet",
        "pinsDoNotMatch": "PIN-koderne er ikke ens",
        "changePinFailed": "PIN kunne ikke ændres",
        "adminPinRequiredRemove": "Administrator-PIN er påkrævet for at fjerne brugere",
        "removeFailed": "Brugeren kunne ikke fjernes",
        "lockoutMaxFailures": "Maks. fejl skal være mellem 1 og 50",
        "lockoutInitial": "Den indledende udelukkelsesvarighed skal være mellem 1 og 86400 sekunder",
        "lockoutMultiplier": "Multiplikatoren skal være mellem 1 og 100",
        "confirmDefaultSosPin": "Bekræft standard-SOS-PIN'en, før du aktiverer SOS",
        "adminPinRequired": "Administrator-PIN er påkrævet",
        "sosPinMin6": "SOS-PIN skal have mindst 6 cifre",
        "pickManagedSensor": "Vælg først en administreret sensor",
        "managedSensorNotFound": "Administreret sensor blev ikke fundet",
        "selectManagedPanel": "Vælg et administreret alarmpanel",
        "credentialStartFailed": "Registreringen kunne ikke startes",
        "credentialUpdateFailed": "Legitimationsoplysningen kunne ikke opdateres",
        "credentialRemoveFailed": "Legitimationsoplysningen kunne ikke fjernes",
        "credentialCancelFailed": "Registreringen kunne ikke annulleres",
        "fingerprint_slot_in_use": "Et andet fingeraftryk bruger nu denne plads. Slet dette, og registrér fingeren igen.",
        "enrollment_active": "En anden registrering er stadig i gang. Annuller den først, eller vent, til den slutter."
      },
      "lockout": {
        "enable": "Aktivér udelukkelse",
        "enableHelp": "Udeluk adgang efter gentagne forkerte PIN-forsøg",
        "logFailedAttempts": "Log mislykkede forsøg",
        "logFailedAttemptsHelp": "Registrér hver forkert PIN i aktivitetshistorikken",
        "maxFailures": "Maks. fejl før udelukkelse",
        "maxFailuresHelp": "Forkerte PIN-koder i træk, der udløser den første udelukkelse",
        "initialDuration": "Indledende udelukkelsesvarighed",
        "initialDurationHelp": "Hvor længe den første udelukkelse varer",
        "escalationMultiplier": "Eskaleringsmultiplikator",
        "escalationMultiplierHelp": "Hver senere udelukkelse varer så mange gange længere",
        "units": {
          "failures": "fejl",
          "seconds": "sekunder",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "SOS-kilder bør være dedikerede input, der kun bruges til nødsituationer. Når en administreret sensor bruges her, flyttes den til en skjult SOS-zone og udelukkes fra alle almindelige alarmtilstande.",
        "activeIncident": "Aktiv hændelse: {{type}} kl. {{time}}",
        "noActiveIncident": "Ingen aktiv SOS-hændelse",
        "enable": "Aktivér SOS / Tvang-tilstand",
        "enableHelp": "Lader tvangs-PIN og konfigurerede kilder oprette SOS-hændelser",
        "confirmDefaultPin": "Bekræft standard-SOS-PIN",
        "confirmDefaultPinHelp": "Påkrævet før aktivering, mens en nød-PIN stadig bruger sin standardværdi.",
        "enablePin": "Aktivér SOS-PIN",
        "enablePinHelp": "Genkend den dedikerede SOS-PIN til tilkobling og frakobling",
        "allowDuringLockout": "Tillad under udelukkelse",
        "allowDuringLockoutHelp": "Lad SOS-PIN og tvangs-PIN virke under PIN-udelukkelsen. Efter 3 forkerte PIN-koder blokeres alle PIN-koder, indtil udelukkelsen slutter.",
        "pinBehavior": "PIN-adfærd",
        "pinBehaviorHelp": "Stille frakobling er beregnet til situationer med tvungen frakobling",
        "sourceBehavior": "Kildeadfærd",
        "sourceBehaviorHelp": "Selvstændig SOS lader alarmtilstanden være uændret",
        "silentDisarm": "Stille frakobling",
        "standaloneSos": "Selvstændig SOS",
        "logIncidents": "Log SOS-hændelser",
        "logIncidentsHelp": "Gem poster i SOS-revisionsloggen, som kun administratorer kan se",
        "requireAdminClear": "Kræv administrator-PIN for at afslutte",
        "requireAdminClearHelp": "Når det er aktiveret, kræver afslutning af en hændelse en administrator-PIN",
        "notifyGroupsHelp": "Mål for underretningsreglen sos_triggered",
        "notifyDevices": "Giv besked til enheder",
        "notifyDevicesHelp": "Direkte enhedsmål for underretningsreglen sos_triggered",
        "noEnabledDevices": "Ingen aktiverede enheder",
        "noSources": "Ingen SOS-kilder konfigureret",
        "sourceMetaManaged": "Administreret sensor {{id}} - {{summary}}",
        "sourceMetaLegacy": "ældre kilde",
        "sourceStatus": "{{summary}} - {{state}}",
        "changePin": "Skift SOS-PIN",
        "addSource": "Tilføj kilde",
        "changePinTitle": "Skift SOS-PIN",
        "newPin": "Ny SOS-PIN",
        "confirmPin": "Bekræft SOS-PIN",
        "pinMinHelp": "Mindst 6 cifre",
        "clearIncidentTitle": "Afslut SOS-hændelse",
        "clearWarning": "Afslutning af SOS kvitterer den aktive hændelse.",
        "clearAdminDisabled": "Krav om administrator-PIN er deaktiveret for afslutning.",
        "clearPolicyTitle": "Afslutningspolitik",
        "clearPolicyWarning": "Ændring af denne indstilling kræver en administrator-PIN.",
        "addSourceTitle": "Tilføj SOS-kilde",
        "editSourceTitle": "Rediger SOS-kilde",
        "sourceDialogWarning": "SOS-kilder skal først tilføjes som administrerede sensorer under fanerne Sensorer eller Enheder. Vælg her en dedikeret sensor, der kun bruges til nødsituationer; den fjernes fra almindelige zoner og placeres i den skjulte SOS-zone.",
        "sourceDialogHelp": "Den valgte sensor kan udløse SOS fra RF Bridge-hændelser, HA-entitetsbindinger, eksterne hændelseskilder eller manuelle/brugerdefinerede sensorindsættelser, så længe disse input resulterer i denne administrerede sensor.",
        "pickManagedSensor": "Vælg administreret sensorkilde...",
        "noManagedSensors": "Ingen administrerede sensorer er tilgængelige. Tilføj nødinputtet under Sensorer eller Enheder først, og vend derefter tilbage hertil.",
        "supportedThrough": "Understøttet via: {{summary}}",
        "movedToTab": "SOS- og Tvang-adfærd konfigureres nu under fanen SOS / Tvang. Brugerlegitimationsoplysninger bliver her; nødadfærd, kilder og hændelsesværktøjer findes i det dedikerede forløb.",
        "openSosTab": "Åbn SOS / Tvang"
      },
      "dialogs": {
        "changePinTitle": "Skift PIN - {{name}}",
        "currentAdminPin": "Aktuel administrator-PIN",
        "newPin": "Ny PIN",
        "confirmNewPin": "Bekræft ny PIN",
        "removeUserTitle": "Fjern bruger - {{name}}",
        "removeUserWarning": "Dette fjerner {{name}} permanent fra systemet. Navnet vises ikke længere i fremtidige poster i aktivitetsloggen. Hvis du vil bevare historikken og samtidig forhindre adgang, så brug i stedet Rediger -> deaktivér kontoen.",
        "removalAuthHelp": "Påkrævet for at godkende fjernelse",
        "removeUser": "Fjern bruger"
      },
      "credentialsPanel": {
        "help": "Fysiske legitimationsoplysninger følger denne brugers eksisterende rolletilladelser.",
        "addTag": "Tilføj brik",
        "addRfid": "Tilføj RFID",
        "addFingerprint": "Tilføj fingeraftryk",
        "rfidTags": "RFID-brikker",
        "fingerprints": "Fingeraftryk",
        "tagIdentities": "Brikidentiteter",
        "noRfid": "Ingen RFID-legitimationsoplysninger tildelt.",
        "noFingerprints": "Ingen fingeraftryk tildelt.",
        "noTagIdentities": "Ingen samlede brikidentiteter tildelt.",
        "rfidTag": "RFID-brik",
        "fingerprint": "Fingeraftryk",
        "tagIdentity": "Brikidentitet",
        "noTagAliases": "Ingen aliasser",
        "linkAlias": "Knyt alias",
        "revokeAlias": "Tilbagekald alias",
        "deleteAlias": "Slet alias",
        "revoked": "Tilbagekaldt",
        "unverified": "Ikke verificeret",
        "finger": "Finger {{id}}",
        "maskedUidUnavailable": "Maskeret UID utilgængeligt",
        "panel": "Panel {{id}}",
        "confidence": "Sikkerhed {{value}}",
        "created": "Oprettet {{value}}",
        "lastUsed": "Sidst brugt {{value}}",
        "noActiveEnrollment": "Ingen aktiv registrering af legitimationsoplysninger.",
        "fingerprintEnrollmentActive": "Registrering af fingeraftryk er aktiv",
        "rfidEnrollmentActive": "RFID-registrering er aktiv",
        "tagEnrollmentActive": "Brikregistrering er aktiv",
        "enrollmentUser": "Bruger: {{user}}",
        "enrollmentPanel": "Panel: {{panel}}",
        "enrollmentReader": "Læser: {{reader}}",
        "enrollmentStarted": "Startet: {{time}}",
        "enrollmentExpires": "Udløber: {{time}}",
        "fingerSlot": "Fingerplads: {{id}}",
        "tagScanProgress": "Brikscanninger registreret: {{count}} af 2. Scan den samme brik en anden gang for at verificere den.",
        "tagScanProgress_one": "Brikscanninger registreret: {{count}} af 2. Scan den samme brik en anden gang for at verificere den.",
        "capturedAlias": "Registreret alias: {{value}}",
        "cancelEnrollment": "Annuller registrering",
        "addCredentialTitle": "Tilføj {{type}} - {{user}}",
        "addTagTitle": "Tilføj brik - {{user}}",
        "linkAliasTitle": "Knyt alias - {{name}}",
        "enrollHelp": "Starter et registreringsvindue på 3 minutter på det valgte administrerede alarmpanel. Den næste {{event}} bindes til denne bruger.",
        "tagEnrollHelp": "Starter et guidet registreringsvindue for en brik. Scanninger under registreringen registreres kun til opsætning og tilkobler eller frakobler ikke alarmen. Scan den samme brik to gange, og bekræft derefter.",
        "linkAliasHelp": "Dette knytter et nyt læserspecifikt alias til den valgte brikidentitet. Den eksisterende identitet og de eksisterende tilladelser forbliver uændrede.",
        "fingerprintCompletion": "gennemførelse af fingeraftryksregistrering",
        "rfidScan": "RFID-brikscanning",
        "selectPanel": "Vælg administreret alarmpanel...",
        "defaultHaTagReader": "Standardlæser til Home Assistant-brikker",
        "labelOptional": "Etiket (valgfrit)",
        "fingerprintLabelHelp": "Venligt navn til dette gemte fingeraftryk",
        "rfidLabelHelp": "Venligt navn til denne gemte brik",
        "tagIdentityLabelHelp": "Venligt navn til denne samlede brikidentitet",
        "startEnrollment": "Start registrering",
        "startTagEnrollment": "Start brikregistrering",
        "starting": "Starter...",
        "confirmTagTitle": "Bekræft brikregistrering",
        "confirmTagHelp": "Bekræft det verificerede brikalias {{value}}. Rå brik-ID'er vises eller gemmes aldrig i dette panel.",
        "confirmTag": "Bekræft brik",
        "confirming": "Bekræfter...",
        "confirmTagFailed": "Brikregistreringen kunne ikke bekræftes.",
        "tagProtection": "Brikbeskyttelse",
        "compositeProtected": "UID + NDEF-beskyttet",
        "compositeProtectedHelp": "Streng sammensat verifikation kræver det samme hardware-UID og fuldstændigt ordnet NDEF-indhold på en PN532-læser.",
        "uidOnlyLegacy": "Kun UID · svagere",
        "uidOnlyLegacyHelp": "Denne ældre legitimationsoplysning verificerer kun hardware-UID'et og kan klones. Scan den igen to gange med en PN532-læser for at opgradere den.",
        "compositeEnrollmentHelp": "Denne PN532-læser gemmer et strengt UID + fuldstændigt NDEF-fingeraftryk efter to matchende scanninger.",
        "uidOnlyEnrollmentWarning": "Denne læser kan ikke verificere NDEF. Registreringen bliver kun med UID og giver svagere beskyttelse mod kloning.",
        "tagDetails": "Sikre brikdetaljer",
        "haUuidPresent": "Home Assistant-brik-UUID er til stede",
        "haUuidAbsent": "Ingen Home Assistant-brik-UUID",
        "uidStage": "Hardware-UID",
        "ndefStage": "NDEF-indhold",
        "haUuidStage": "Home Assistant-UUID",
        "notRequired": "Ikke påkrævet",
        "revokeAliasTitle": "Tilbagekald brikalias",
        "revokeAliasHelp": "Tilbagekaldelse af {{value}} deaktiverer dette alias, men beholder revisionssporet og brikidentitetsposten.",
        "deleteAliasTitle": "Slet brikalias",
        "deleteAliasHelp": "Sletning af {{value}} fjerner dette alias fra identiteten. Brug tilbagekaldelse, hvis du vil have en synlig deaktiveret post.",
        "removeRfidTitle": "Fjern RFID-brik",
        "removeFingerprintTitle": "Fjern fingeraftryk",
        "removeHelp": "Dette fjerner {{name}}. Fjernelse af fingeraftryk sletter også pladsen på den fysiske læser, før backend-tilknytningen fjernes.",
        "removing": "Fjerner...",
        "cancelTitle": "Annuller registrering af legitimationsoplysning",
        "cancelHelp": "Annullering fra den samme session kræver normalt ikke en administrator-PIN. Hvis backend beder om en, så indtast den her, og prøv igen.",
        "adminPinOptional": "Administrator-PIN (valgfri)",
        "cancelling": "Annullerer...",
        "enrollmentErrors": {
          "wrong_reader": "Scan fra den valgte læser.",
          "wrong_source": "Scan fra den valgte kildetype.",
          "reader_enrollment_disabled": "Registrering er deaktiveret for denne læser.",
          "credential_value_missing": "Scanningen indeholdt ikke en brugbar brikværdi.",
          "enrollment_mismatch": "Den anden scanning matchede ikke den første. Scan den samme brik igen.",
          "ndef_unavailable": "Læseren kunne ikke læse den NDEF-besked, som denne legitimationsoplysning kræver.",
          "ndef_malformed": "Brikken returnerede misdannet NDEF-indhold.",
          "ndef_too_large": "NDEF-beskeden overskrider sikkerhedsgrænsen på 2 KiB.",
          "reader_cannot_verify_composite": "Den valgte læser kan ikke verificere en sammensat brik-legitimationsoplysning. Brug en PN532-læser med den aktuelle RUBISE-firmware.",
          "ha_tag_uuid_invalid": "NDEF-beskeden indeholder en ugyldig Home Assistant-brik-UUID.",
          "device_failed": "Fingeraftryksmodulet kunne ikke gennemføre registreringen.",
          "fingerprint_slot_owned": "Dette fingeraftryk er allerede registreret til en RUBISE-bruger. Intet blev ændret.",
          "storage_write_failed": "Modulet kunne ikke gemme fingeraftryksskabelonen. Kontrollér modulet, og prøv igen.",
          "features_not_found": "Sensoren kunne ikke udtrække nok detaljer fra fingeraftrykket. Placér fingeren igen, og prøv igen.",
          "sensor_error": "Fingeraftrykssensoren afviste registreringen. Kontrollér dens forbindelse, og prøv igen.",
          "image_too_messy": "Fingeraftryksbilledet var for utydeligt. Rengør sensoren, placér fingeren igen, og prøv igen.",
          "invalid_slot": "Modulet afviste den valgte fingeraftryksplads. Opdater oversigten over gemte pladser, og prøv igen.",
          "scans_do_not_match": "De to fingeraftryksscanninger matchede ikke. Intet blev registreret; prøv igen med den samme finger, og placér den igen mellem scanningerne.",
          "wrong_reader_named": "Scanningen kom fra {{reader}}. Scan på den valgte læser, eller annuller og vælg {{reader}} i stedet.",
          "wrong_reader_disabled": "Scanningen kom fra {{reader}}, som er slået fra. Annuller, aktivér {{reader}} under Læserbindinger, og vælg den, når du registrerer igen.",
          "credential_used_by_action_tag": "Dette tag kører allerede handlinger, så det kan ikke være et personligt tag."
        },
        "tagVerified": "Brik verificeret - 2 af 2 matchende scanninger registreret.",
        "waitingForConfirmation": "Venter på bekræftelse fra administrator.",
        "confirmationExpiresIn": "Bekræftelsen udløber om: {{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "Administrator-PIN blev ikke accepteret. Den verificerede brik venter stadig på bekræftelse.",
          "config_lock_required": "Godkendelse via Konfigurationslås er påkrævet.",
          "enrollment_not_found": "Denne registreringssession findes ikke længere. Start registreringen igen.",
          "enrollment_not_verified": "Scan den samme brik to gange, før du bekræfter.",
          "enrollment_expired": "Vinduet til brikscanning udløb. Start registreringen igen.",
          "confirmation_expired": "Bekræftelsesvinduet udløb. Start registreringen igen.",
          "credential_missing": "Den verificerede legitimationsoplysning er ikke længere tilgængelig. Start registreringen igen.",
          "credential_already_assigned_same_user": "Denne brik er allerede tildelt denne bruger.",
          "credential_already_assigned_other_user": "Denne brik er allerede tildelt en anden RUBISE-bruger. Fjern eller overfør den, før du registrerer igen.",
          "user_not_found": "Den valgte bruger findes ikke længere.",
          "reader_not_found": "Den valgte brikkelæser findes ikke længere.",
          "reader_disabled": "Den valgte brikkelæser er deaktiveret.",
          "storage_failed": "Legitimationsoplysningen kunne ikke gemmes. Den verificerede brik er stadig tilgængelig; prøv igen.",
          "instance_reloaded": "Registreringen blev annulleret, fordi RUBISE Home Alarm blev genindlæst. Start registreringen igen."
        },
        "fingerprintSavedAs": "Gemt som {{label}}.",
        "enrollmentExpiresIn": "Registreringen udløber om: {{time}}",
        "fingerprintSuccess": "Fingeraftrykket blev registreret.",
        "fingerprintFailed": "Registreringen af fingeraftryk sluttede: {{reason}}",
        "fingerprintProgress": "Fingeraftryksaflæsning {{current}} af {{total}} accepteret.",
        "fingerprintReposition": "Fjern fingeren, placér den igen, og scan igen.",
        "fingerprintReady": "Placér den samme finger på sensoren {{total}} gange. Fjern den, og placér den igen efter hver accepteret aflæsning.",
        "fingerprintFinalizing": "Begge scanninger blev accepteret. Verificerer den gemte skabelon og bekræfter dens beskyttede binding...",
        "tagReaderChoiceHelp": "Vælg den læser, du vil scanne brikken på. Når du har startet registreringen, skal du scanne brikken to gange.",
        "tagScanFirst": "Scan brikken på den valgte læser.",
        "tagReviewHelp": "Kontrollér detaljerne, start derefter registreringen, og scan brikken to gange på denne læser.",
        "tagEnrolled": "Brik registreret",
        "rfidEnrolled": "RFID-legitimationsoplysning registreret",
        "fingerprintEnrolled": "Fingeraftryk registreret",
        "enrollmentFailed": "Registreringen blev ikke gennemført",
        "enrollmentEnded": "Registreringen sluttede: {{reason}}",
        "panelScannerGroup": "Scanner på alarmpanel",
        "panelScannerBusy": "{{panel}} (optaget)",
        "panelScannerHelp": "Panelet viser personens navn og registrerer den næste QR-kode, stregkode eller NFC-brik, det læser. Én scanning er nok.",
        "copyNote": "Udskrevne QR-koder og stregkoder kan kopieres. Brug dem kun, hvor en kopi er en acceptabel risiko.",
        "panelScanTitle": "Scan på et alarmpanel",
        "panelScanWaiting": "Venter på en scanning på {{panel}}.",
        "panelScanRegistered": "Registreret: {{value}}",
        "panelScanSameUser": "Denne person har allerede denne kode eller brik.",
        "panelScanOtherUser": "Denne kode eller brik tilhører allerede en anden. Intet blev ændret.",
        "panelScanExpired": "Der blev ikke scannet noget i tide.",
        "panelScanCancelled": "Scanningsanmodningen blev annulleret.",
        "panelScanAction": "Scan på alarmpanel",
        "panelScannerChoose": "Eller scan med en alarmpanel-tablet:",
        "panelScanHold": "{{panel}} beder nu om en scanning for {{user}}. Hold QR-koden, stregkoden eller NFC-brikken hen til dens kamera eller NFC-læser.",
        "panelScanHelp": "Registrér en QR-kode, stregkode eller NFC-brik med kameraet eller NFC-læseren på en tablet, der kører RUBISE-appen som Alarmpanel. Én scanning er nok. Administratorer kan også gøre det i RUBISE-appen under Værktøjer → Tags.",
        "panelScanNoPanels": "Intet Alarmpanel er forbundet endnu. Giv en tablet rollen Alarmpanel i RUBISE-appen for at scanne med den her."
      },
      "temporaryAccess": {
        "title": "Midlertidig adgang",
        "addGuest": "Tilføj midlertidig gæst",
        "enable": "Aktivér midlertidig adgang",
        "help": "Begræns denne bruger og alle brugerens legitimationsoplysninger til et tidsvindue. Når adgangen udløber, afvises den, men brugeren deaktiveres eller slettes ikke.",
        "starts": "Starter",
        "ends": "Slutter",
        "timezone": "Tidszone",
        "quickDuration": "Hurtig varighed",
        "sharedGuestWarning": "Delte gæstekonti reducerer revisionens nøjagtighed, fordi flere personer kan bruge den samme PIN eller brik.",
        "quick2h": "2 timer",
        "quick4h": "4 timer",
        "quick1d": "1 dag",
        "quickWeekend": "Weekend",
        "quick1w": "1 uge",
        "credentialsFollow": "Legitimationsoplysninger for denne bruger følger det samme tidsvindue for midlertidig adgang.",
        "unlimited": "Ubegrænset adgang",
        "activeUntil": "Aktiv indtil {{time}}",
        "startsAt": "Starter {{time}}",
        "expiredAt": "Udløb {{time}}",
        "status": {
          "unlimited": "Ubegrænset",
          "active": "Midlertidig aktiv",
          "scheduled": "Planlagt",
          "expired": "Udløbet",
          "disabled": "Deaktiveret"
        },
        "errors": {
          "endRequired": "Vælg et sluttidspunkt for midlertidig adgang",
          "invalidRange": "Sluttidspunktet for midlertidig adgang skal være efter starttidspunktet"
        },
        "filters": {
          "all": "Alle",
          "active": "Aktiv",
          "scheduled": "Planlagt",
          "expired": "Udløbet",
          "disabled": "Deaktiveret",
          "temporary": "Kun midlertidige"
        },
        "noFilterMatches": "Ingen brugere matcher dette filter"
      },
      "modern": {
        "summary": {
          "total": "Brugere",
          "active": "Aktiv",
          "expired": "Udløbet",
          "disabled": "Deaktiveret",
          "scheduled": "Planlagt",
          "temporary": "Midlertidig"
        },
        "status": {
          "active": "Aktiv",
          "expired": "Udløbet",
          "disabled": "Deaktiveret",
          "scheduled": "Planlagt"
        },
        "noPin": "Ingen PIN",
        "setPin": "Angiv PIN",
        "configured": "Konfigureret",
        "expandUser": "Udvid {{name}}",
        "changePin": "Skift PIN",
        "filterLabel": "Filtrer brugere",
        "search": "Søg i brugere",
        "userEnabled": "Bruger aktiveret",
        "collapseUser": "Skjul {{name}}",
        "accessWindow": "Adgangsvindue",
        "userId": "Bruger-ID: {{id}}",
        "currentAccess": "Aktuel adgang",
        "notConfigured": "Ikke konfigureret",
        "lockoutPolicy": "Udelukkelsespolitik",
        "pinConfigured": "PIN konfigureret",
        "securityStatus": "Sikkerhedsstatus",
        "credentialSummary": "{{count}} legitimationsoplysninger",
        "credentialSummary_one": "{{count}} legitimationsoplysning",
        "summaryLabel": "Oversigt over brugeradgang",
        "accessPermissions": "Adgang og rettigheder",
        "noCredentials": "Ingen legitimationsoplysninger tildelt",
        "sharedLockoutPolicy": "Bruger systemets politik for PIN-udelukkelse",
        "removalImpact": "Legitimationsoplysninger, der påvirkes af fjernelse af brugeren",
        "noMatches": "Ingen brugere matcher disse filtre eller denne søgning.",
        "roleDescriptions": {
          "guest": "Begrænset alarmadgang i henhold til den konfigurerede rolle og det konfigurerede adgangsvindue.",
          "user": "Standardadgang til alarmstyring i henhold til de konfigurerede rolletilladelser.",
          "admin": "Fuld adgang til konfiguration og alarmstyring, med forbehold for krav om PIN og Konfigurationslås. Administratorprofiler kan ændre alle indstillinger og åbne konfigurationen fra appen. Tildel en Bruger-profil til daglig brug."
        },
        "roleChangeWarning": "Ændring af rollen fra {{from}} til {{to}} ændrer, hvad denne bruger kan godkende.",
        "pinInactiveHelp": "Denne PIN forbliver gemt, men kan ikke godkende handlinger, mens brugeren er inaktiv.",
        "securitySummary": "Den aktuelle adgang er {{status}}. {{count}} fysiske legitimationsoplysninger arver denne brugers rolle og adgangsvindue.",
        "securitySummary_one": "Den aktuelle adgang er {{status}}. {{count}} fysisk legitimationsoplysning arver denne brugers rolle og adgangsvindue.",
        "noCredentialsHelp": "Tilføj en brik, RFID-legitimationsoplysning eller et fingeraftryk, så kompatible betroede læsere kan identificere denne bruger.",
        "disableWarning": "Deaktivering af denne bruger forhindrer med det samme, at brugerens PIN og legitimationsoplysninger kan godkende alarmhandlinger.",
        "subtitle": "Administrer brugerrettigheder, PIN-koder, midlertidig adgang og legitimationsoplysninger som brikker, RFID og fingeraftryk.",
        "pinSecurityHelp": "PIN-koder godkender understøttede alarmhandlinger og er stadig underlagt PIN-udelukkelse og denne brugers adgangsstatus.",
        "temporary": "Midlertidig",
        "managePin": "Administrer PIN",
        "editUser": "Rediger bruger",
        "authentication": "Godkendelse",
        "credentialAccess": "Adgang via legitimationsoplysninger",
        "adminManagementNote": "Administratorprofiler kan ændre alle indstillinger og åbne konfigurationen fra appen. Tildel en Bruger-profil til daglig brug."
      },
      "credentialsManager": {
        "usersTab": "Brugere",
        "credentialsTab": "Legitimationsoplysninger",
        "summary": {
          "total": "I alt",
          "enabled": "Aktive",
          "disabled": "Deaktiveret",
          "fingerprint": "Fingeraftryk",
          "tag": "Brikker",
          "rfid": "RFID",
          "action_tag": "Handlingstags"
        },
        "filterBySource": "Filtrer efter kilde",
        "filters": {
          "fingerprint": "Fingeraftryk",
          "active": "Aktiv",
          "signed_out": "Logget ud",
          "disabled": "Deaktiveret",
          "expired": "Udløbet",
          "needs_attention": "Kræver opmærksomhed",
          "all": "Alle legitimationsoplysninger",
          "tag": "Brikker",
          "rfid": "RFID",
          "action_tag": "Kører handlinger"
        },
        "types": {
          "fingerprint": "Fingeraftryk",
          "tag": "Brik",
          "rfid": "RFID",
          "action_tag": "Kører handlinger"
        },
        "status": {
          "active": "Aktiv",
          "signed_out": "Logget ud",
          "disabled": "Deaktiveret",
          "revoked": "Tilbagekaldt",
          "expired": "Udløbet",
          "scheduled": "Planlagt",
          "needs_attention": "Kræver opmærksomhed",
          "confirmed": "Bekræftet",
          "pending_cleanup": "Oprydning afventer",
          "offline": "Læser offline"
        },
        "continue": "Fortsæt",
        "created": "Oprettet",
        "confirmAction": "Bekræft",
        "owner": "Ejer",
        "allUsers": "Alle brugere",
        "lastUsed": "Sidst brugt",
        "allReaders": "Alle læsere",
        "allSources": "Alle kilder",
        "lastReader": "Seneste læser",
        "neverUsed": "Endnu ikke brugt",
        "chooseUser": "Vælg en bruger",
        "addCredential": "Tilføj legitimationsoplysning",
        "filterByUser": "Filtrer efter bruger",
        "testCredential": "Test beredskab",
        "allowedActions": "Tilladte handlinger",
        "readerBindings": "Læserbindinger",
        "filterByReader": "Filtrer efter læser",
        "effectiveStatus": "Effektiv status",
        "actionTitles": {
          "enable": "Aktivér legitimationsoplysning",
          "delete": "Slet legitimationsoplysning",
          "binding_enable": "Aktivér læserbinding",
          "binding_disable": "Deaktivér læserbinding",
          "disable": "Deaktivér legitimationsoplysning",
          "policy": "Rediger godkendelsespolitik"
        },
        "manageUser": "Administrer legitimationsoplysninger",
        "search": "Søg i legitimationsoplysninger",
        "userAccess": "Brugerens adgangsvindue",
        "hardwareAuthority": "Hardwareejerskab",
        "identityDetails": "Identitet og adgang",
        "attentionOnly": "Kun dem, der kræver opmærksomhed",
        "fingerprintBinding": "{{reader}} · skabelon {{slot}}",
        "navigationLabel": "Brugere og legitimationsoplysninger",
        "anyReader": "Enhver kompatibel læser",
        "filterByTypeStatus": "Filtrer efter type eller status",
        "activity": "Seneste aktivitet og test",
        "expandCredential": "Udvid detaljer om legitimationsoplysning",
        "inheritRole": "Arver brugerens rolletilladelser",
        "noActivity": "Ingen seneste aktivitet med legitimationsoplysninger.",
        "security": "Sikkerhed og hardwaremyndighed",
        "testing": "Kontrollerer beredskabet for legitimationsoplysningen...",
        "testFailed": "Testen af beredskabet for legitimationsoplysningen mislykkedes.",
        "empty": "Ingen legitimationsoplysninger matcher disse filtre.",
        "actionHelp": {
          "binding_enable": "Aktivér denne hardwarebinding for {{name}}.",
          "disable": "Deaktivér {{name}} uden at slette dens aliasser eller hardwarebindinger.",
          "delete": "Slet {{name}} permanent. Hardwarebindinger skal fjernes først.",
          "binding_disable": "Deaktivér denne hardwarebinding uden at slette enhedsskabelonen.",
          "enable": "Aktivér {{name}}, og lad den følge ejerens aktuelle adgangspolitik.",
          "policy": "Vælg, hvordan {{name}} opfører sig efter en vellykket scanning. Denne tilsidesættelse har forrang over systemets standard, medmindre en læserspecifik binding tilsidesætter den."
        },
        "noAliases": "Ingen aliasser er knyttet til denne identitet.",
        "noBindings": "Ingen hardwarelæserbindinger er knyttet.",
        "chooseUserError": "Vælg den bruger, der ejer denne legitimationsoplysning.",
        "emptyHelp": "Ryd filtrene, eller tilføj en legitimationsoplysning uden PIN.",
        "testNeedsAttention": "Ikke klar: {{status}}. Der blev ikke udført nogen alarmhandling.",
        "userSummary": "{{total}} i alt · {{tag}} brikker · {{rfid}} RFID · {{fingerprint}} fingeraftryk",
        "testReady": "Klar. Denne test tilkoblede, frakoblede eller godkendte ikke nogen handling.",
        "userSummaryHelp": "PIN-koder er stadig adskilt. Brikker, RFID-legitimationsoplysninger og fingeraftryk administreres centralt.",
        "subtitle": "Administrer identiteter uden PIN, aliasser, læserbindinger, adgang, registrering og seneste aktivitet med legitimationsoplysninger ét sted.",
        "hardwareAuthorityHelp": "RUBISE ejer den logiske legitimationsoplysning og adgangspolitikken. Læseren eller ESPHome-enheden ejer stadig sin fysiske fingeraftryks-/RFID-skabelon.",
        "aliases": "Aliasser",
        "readerBinding": "Læserbinding",
        "summaryLabel": "Oversigt over legitimationsoplysninger",
        "collapseCredential": "Skjul detaljer om legitimationsoplysning",
        "aliasBindingSummary": "Aliasser: {{aliases}} · Læserbindinger: {{bindings}}",
        "title": "Legitimationsstyring",
        "credentialType": "Type af legitimationsoplysning",
        "authorization": {
          "behavior": "Adfærd",
          "authenticationPolicy": "Godkendelsespolitik",
          "directAction": "Direkte handling",
          "addBinding": "Tilføj binding",
          "scope": "Tildelingens omfang",
          "readerTrust": "Læserens tillid",
          "chooseReader": "Vælg læser",
          "chooseCredential": "Vælg legitimationsoplysning",
          "directActionType": "Type af direkte handling",
          "systemDefaults": "Systemets sikre standarder",
          "editPolicy": "Godkendelsespolitik",
          "disarmedAction": "Handling, mens alarmen er frakoblet",
          "controlSurfaces": "Tilladte betjeningsflader",
          "window": "Godkendelsesvindue (sekunder)",
          "readerOverrides": "Tilsidesættelser pr. legitimationsoplysning og læser",
          "noOverrides": "Ingen læsertilsidesættelser, der er specifikke for legitimationsoplysningen.",
          "systemDefaultsHelp": "Bruges kun, når hverken en legitimationsoplysning eller en læserbinding vælger en adfærd."
        },
        "help": {
          "title": "Vejledning til godkendelse med legitimationsoplysninger",
          "precedenceTitle": "Politikkens rangorden",
          "privacyTitle": "Privatliv og sikkerhed",
          "trustTitle": "Læserens tillid er et loft",
          "directActionTitle": "Direkte og tilstandsbevidste handlinger",
          "ownershipTitle": "Identitet og hardwareejerskab",
          "nextActionTitle": "Engangsgodkendelse af næste handling",
          "intro": "Legitimationsstyring er det eneste sted, hvor RUBISE tildeler legitimationsoplysninger uden PIN og afgør, hvad en vellykket præsentation må udløse.",
          "trustBody": "Tillid begrænser den maksimale myndighed, en læser kan udøve. Den vælger aldrig selv Kun identificér, Godkend næste handling eller Direkte handling.",
          "precedenceBody": "En aktiveret tilsidesættelse for legitimationsoplysning og læser vinder først, derefter standarden for legitimationsoplysningen, derefter systemets standard. Nedarvede felter fortsætter til næste niveau.",
          "ownershipBody": "RUBISE ejer den logiske identitet, aliasser, adgang og godkendelse. MQTT-, ESPHome- og Home Assistant-siderne ejer kun læsertransporten eller den fysiske hardwarekonfiguration.",
          "directActionBody": "Direkte handling bruger straks den normale alarmpipeline. Tilstandsbevidst tilstand tilkobler kun, mens alarmen er frakoblet, og anmoder om frakobling, mens den afventer, er udløst eller er tilkoblet. En ukendt alarmtilstand udfører ingen handling.",
          "nextActionBody": "Godkend næste handling opretter én godkendelse i hukommelsen for de konfigurerede betjeningsflader og tidsvinduet. Det første matchende tilladte forsøg bruger den. Den ryddes ved genindlæsning og gemmes aldrig i sikkerhedskopier.",
          "privacyBody": "Offentlige data indeholder kun maskerede aliasser og sikker aktivitet. PIN-koder, rå UID'er, fingeraftryksskabeloner, hemmeligheder og godkendelser under kørsel vises aldrig her. Alle handlinger håndhæver stadig brugeradgang, tilladelser, alarmtilstand og sensorkontroller."
        },
        "enrollmentHelp": "Start en guidet registrering, præsentér legitimationsoplysningen for den valgte læser, og følg den levende nedtælling og bekræftelsestrinnene.",
        "userGroupSummary": "{{count}} legitimationsoplysninger · {{active}} aktive",
        "userGroupSummary_one": "{{count}} legitimationsoplysning · {{active}} aktiv",
        "userGroupAttention": "{{count}} kræver opmærksomhed",
        "userGroupAttention_one": "{{count}} kræver opmærksomhed"
      },
      "profileAuth": {
        "setupRequired": "Opsætning påkrævet",
        "configured": "Konfigureret",
        "allowed": "Tilladt",
        "unlink": "Fjern forbindelse",
        "password": "Adgangskode",
        "haUser": "Home Assistant-bruger",
        "linkHaUser": "Forbind HA-bruger",
        "pinLogin": "PIN-login",
        "resetPassword": "Nulstil adgangskode",
        "heading": "Profillogin - {{name}}",
        "personalActivation": "Aktivering af personlig telefon",
        "setupCodeTitle": "Engangskode til opsætning af adgangskode",
        "noLinks": "Ingen Home Assistant-brugere er forbundet.",
        "adminApprovalRequired": "Administratorgodkendelse påkrævet",
        "personalRegistration": "Tillad registrering af personlig telefon",
        "setupCodeHelp": "Denne kode vises én gang og udløber efter 15 minutter.",
        "personalRegistrationHelp": "Brugeren kan aktivere nye personlige telefoner. Eksisterende telefoner tilbagekaldes ikke, når dette deaktiveres.",
        "haLinkWarning": "Alle, der kan logge ind på en delt Home Assistant-konto, kan automatisk få adgang til denne RUBISE-profil fra en godkendt personlig enhed.",
        "passwordRequired": "Kræver en app-adgangskode. Administratorer kan ikke logge ind i appen med deres alarm-PIN; nulstil adgangskoden for at give dem en engangskode til opsætning.",
        "open": "Profillogin"
      },
      "absence": {
        "open": "Fraværende…",
        "manage": "Fravær…",
        "badge": "Fraværende",
        "badgeUntil": "Fraværende indtil {until}",
        "dialogTitle": "{name} er væk",
        "explain": "Markér nogen som Fraværende, mens de er væk, f.eks. på en rejse. Alt vender tilbage af sig selv, når fraværet slutter.",
        "effectAlerts": "Deres telefoner får ingen alarmunderretninger.",
        "effectDeparture": "Telefonafgang ignorerer dem: deres egne afgangsregler holder pause, og de blokerer eller forsinker aldrig tilkobling for de andre.",
        "effectSos": "SOS- og tvangsadvarsler når dem stadig, hvis de er SOS-modtagere.",
        "effectApp": "De kan stadig åbne appen, se alarmen og bruge deres PIN.",
        "untilDate": "Indtil en dato og et tidspunkt",
        "until": "Fraværende indtil",
        "untilTurnedOff": "Indtil nogen afslutter det",
        "pinHelp": "Der kræves en administrator-PIN for at starte, ændre eller afslutte et fravær.",
        "pinRequired": "Indtast en administrator-PIN.",
        "untilInvalid": "Vælg en gyldig dato og et gyldigt tidspunkt.",
        "untilPast": "Slutningen skal ligge i fremtiden.",
        "noAdminWarning": "Alle administratorer ville være fraværende, så ingen ville modtage sikkerhedsadvarsler som mislykkede PIN-forsøg.",
        "start": "Markér som fraværende",
        "update": "Gem ændringer",
        "end": "Afslut fravær",
        "saveFailed": "Fraværet kunne ikke gemmes.",
        "badgeOnHold": "Fraværende · på hold",
        "householdOnHold": "Alle i husstanden ville så være markeret som Fraværende, så Fraværende sættes på hold: alarmadvarsler når fortsat alle, også dem, indtil én persons fravær slutter. Ved en rejse, hvor alle tager af sted, skal du tilkoble Ude eller Ferie i stedet.",
        "householdUncovered": "Alle i husstanden ville så være markeret som Fraværende, og husstandssikringen er slået fra, så ingen ville få besked, hvis alarmen går. Ved en rejse, hvor alle tager af sted, skal du tilkoble Ude eller Ferie i stedet.",
        "onHoldNow": "Alle i husstanden er markeret som Fraværende, så Fraværende er på hold: alarmadvarsler når alle, indtil én persons fravær slutter.",
        "householdUncoveredNow": "Alle i husstanden er markeret som Fraværende, og husstandssikringen er slået fra: ingen får besked, hvis alarmen går.",
        "safeguardTitle": "Fraværende husstandsmedlemmer",
        "safeguardExplain": "Fraværende sættes kun nogensinde manuelt. Husstandssikring: hvis alle med en telefon eller et underretningsmål i RUBISE er markeret som Fraværende, sættes Fraværende på hold, og alarmadvarsler når fortsat alle. Ændring af dette kræver en administrator-PIN.",
        "safeguardOn": "Husstandssikring slået til",
        "safeguardOff": "Husstandssikring slået fra",
        "safeguardTurnOn": "Slå husstandssikringen til",
        "safeguardTurnOff": "Slå husstandssikringen fra",
        "safeguardOffWarning": "Når sikringen er slået fra, betyder det, at ingen får besked, hvis alarmen går, når alle markeres som Fraværende."
      },
      "pinRule": "En PIN-kode har 4 til 10 cifre.",
      "guestCannotDisarm": "En gæst kan tilkoble, men ikke frakoble. Vælg Bruger, hvis personen skal kunne komme ind, mens alarmen er slået til."
    },
    "modes": {
      "title": "Tilstande",
      "labels": {
        "disarmed": "Frakoblet",
        "armed_home": "Tilkoblet hjemme",
        "armed_away": "Tilkoblet ude",
        "armed_night": "Tilkoblet nat",
        "armed_vacation": "Tilkoblet ferie",
        "armed_custom_bypass": "Tilpasset omgåelse",
        "triggered": "Udløst",
        "pending": "Afventer",
        "arming": "Tilkobler",
        "arming_home": "Tilkobler hjemme",
        "arming_away": "Tilkobler ude",
        "sos_triggered": "SOS / Tvang udløst",
        "sos_cleared": "SOS / Tvang afsluttet"
      },
      "exitDelay": "Udgangsforsinkelse",
      "entryDelay": "Indgangsforsinkelse",
      "triggerDelay": "Udløsningsforsinkelse",
      "enabled": "Tilstand aktiveret",
      "fields": {
        "modeLabel": "Tilstandsnavn",
        "modeLabelDescription": "Valgfrit brugerdefineret navn, der vises i panelet og på Smart alarmkort. Lad feltet stå tomt for at bruge den oversatte standard for det valgte sprog.",
        "triggerType": "Udløsertype",
        "triggerTypeDescription": "Øjeblikkelig udløser straks. Indgangsforsinkelse giver dig tid til at frakoble, før alarmen går i gang.",
        "exitDelaySeconds": "Udgangsforsinkelse (sekunder)",
        "exitDelayDescription": "Tid til at forlade huset, før denne tilstand bliver tilkoblet.",
        "entryDelaySeconds": "Tid til at frakoble, efter en zone med indgangsforsinkelse er udløst.",
        "triggerTimeoutSeconds": "Udløsningstimeout (sekunder)",
        "triggerTimeoutDescription": "Hvor længe alarmen kan forblive udløst før automatisk nulstilling.",
        "autoResetAfterTimeout": "Automatisk nulstilling efter timeout",
        "autoResetDescription": "Når den er slået fra, forbliver alarmen udløst, indtil den frakobles.",
        "activeZonesAndDelays": "Aktive zoner",
        "excludedSensors": "Sensorundtagelser",
        "excludedSensorsDescription": "Udeluk kun enkelte sensorer fra denne tilstand, når zonevalget ikke er nok.",
        "delay": "Forsinkelse",
        "delayMinusOne": "Brug tilstandens forsinkelse",
        "zoneDelayDescription": "Vælg, hvilke zoner der er beskyttet i denne tilstand.",
        "useTranslatedDefault": "Brug oversat standard"
      },
      "triggerTypes": {
        "instant": "Øjeblikkelig",
        "entry": "Indgangsforsinkelse"
      },
      "delays": {
        "title": "Timing",
        "edit": "Angiv udgangstid, indgangstid og alarmens varighed.",
        "exitDelay": "Udgangsforsinkelse",
        "entryDelay": "Indgangsforsinkelse",
        "triggerTimeout": "Udløsningstimeout",
        "autoReset": "Automatisk nulstilling efter timeout",
        "summary": "Udgang: {exit} s · Indgang: {entry} s · Udløsningstimeout: {timeout}",
        "stayTriggeredUntilDisarmed": "Alarmen forbliver udløst, indtil den frakobles.",
        "untilDisarmed": "Indtil frakobling"
      },
      "zoneDelays": {
        "title": "Zoneforsinkelser",
        "description": "Angiv forskellige indgangsforsinkelser for enkelte zoner.",
        "edit": "Rediger zoneforsinkelser",
        "useModeDefault": "Brug tilstandens forsinkelse",
        "instant": "Øjeblikkelig",
        "custom": "Brugerdefineret forsinkelse",
        "customSeconds": "Brugerdefineret forsinkelse i sekunder",
        "inactive": "Ikke aktiv",
        "summary": {
          "default": "Bruger tilstandens forsinkelse",
          "instant": "Øjeblikkelig",
          "custom": "Brugerdefineret forsinkelse: {seconds} s"
        },
        "validation": {
          "invalid": "Angiv en brugerdefineret forsinkelse i sekunder."
        },
        "sharedSensorHelp": "Når en sensor tilhører flere aktive zoner, skal hver zone, der indeholder den, give den den samme effektive forsinkelse. Afstem disse zoneforsinkelser, før du gemmer tilstanden."
      },
      "sections": {
        "timing": "Timing",
        "protection": "Beskyttelse",
        "zoneDelays": "Zoneforsinkelser",
        "identity": "Tilstandens identitet",
        "exceptions": "Sensorundtagelser",
        "impact": "Konfigurationens betydning",
        "identityHelp": "Angiv visningsnavnet, og vælg, om aktivitet i beskyttede sensorer udløser straks eller starter en indgangsforsinkelse.",
        "impactHelp": "Disse tal beskriver potentielt beskyttede sensorer ud fra den aktuelle konfiguration. Den aktuelle tilgængelighed og alarmtilstand vurderes, når tilstanden bruges.",
        "notifications": "Alarmunderretninger",
        "notificationsHelp": "Vælg den alvorlighed, der bruges, når denne tilstand udløses, og til senere påmindelser om stadig udløst alarm. Indgangsforsinkelse og urelaterede underretninger beholder deres egen politik."
      },
      "summary": {
        "modes": "Tilstande",
        "zonesUsed": "Anvendte zoner",
        "enabled": "Aktiverede tilstande",
        "customDelays": "Brugerdefinerede forsinkelser",
        "exceptions": "Sensorundtagelser",
        "label": "Oversigt over tilstandskonfiguration"
      },
      "card": {
        "emptyZone": "Tom zone",
        "sensorCount": "{{count}} sensorer",
        "sensorCount_one": "{{count}} sensor",
        "exceptionCount": "{{count}} undtagelser",
        "exceptionCount_one": "{{count}} undtagelse",
        "zoneCount": "{{count}} aktive zoner",
        "zoneCount_one": "{{count}} aktiv zone",
        "customDelayCount": "{{count}} brugerdefinerede forsinkelser",
        "customDelayCount_one": "{{count}} brugerdefineret forsinkelse",
        "noProtectedZones": "Ingen beskyttede zoner",
        "activeExceptions": "Undtagelser i aktive zoner",
        "includesUnassigned": "Omfatter ikke-tildelte sensorer",
        "potentiallyProtected": "Potentielt beskyttede sensorer",
        "noSensorsConfigured": "Der er ingen sensorer til rådighed til tilstandsspecifikke undtagelser.",
        "redundantException": "Er ikke i en aktiv zone i øjeblikket; gemmes til fremtidig konfiguration",
        "alwaysOnSensor": "Er i en zone, der altid er aktiv; altid aktiv",
        "activateZoneForDelay": "Aktivér en zone under Beskyttelse, før du angiver en zonespecifik forsinkelse.",
        "noZonesConfigured": "Der er endnu ikke konfigureret nogen beskyttelseszoner. Opret zoner, før du stoler på denne tilstand.",
        "noProtectedZonesHelp": "Denne tilstand har i øjeblikket ingen aktive beskyttelseszoner. Den kan tilkobles, men almindelige zonesensorer udløser den ikke.",
        "unassignedWarning": "Ikke-tildelte sensorer er med. Nye eller uorganiserede sensorer kan påvirke denne tilstand, indtil de er tildelt en almindelig zone."
      },
      "expand": "Udvid tilstandsdetaljer",
      "collapse": "Skjul tilstandsdetaljer",
      "subtitle": "Sammenlign og konfigurer, hvordan hver tilkoblede tilstand beskytter zoner, håndterer timing og udelukker enkelte sensorer.",
      "notificationSeverity": {
        "options": {
          "info": "Info",
          "warning": "Advarsel",
          "critical": "Kritisk",
          "emergency": "Nødsituation",
          "device_default": "Brug underretningsenhedens standard"
        },
        "cardSummary": "Underretninger: {{severity}}",
        "help": {
          "info": "Bruger hver destinations konfigurerede Info-adfærd.",
          "warning": "Bruger hver destinations konfigurerede Advarsel-adfærd.",
          "device_default": "Hver destination bruger sin egen standardunderretningstilstand, medmindre Meddelelseseditor udtrykkeligt tilsidesætter den.",
          "emergency": "Bruger hver destinations konfigurerede Nødsituation-adfærd. Det kan give den stærkeste konfigurerede leveringsmåde.",
          "critical": "Bruger hver destinations konfigurerede Kritisk-adfærd. Gennemgå indstillingerne for lyd og lydstyrketilsidesættelse, før du stoler på den."
        },
        "description": "Gælder underretningerne Alarm udløst og Påmindelse om stadig udløst alarm for hændelser, der er startet i denne tilstand. Eksplicit leveringsadfærd i Meddelelseseditor har forrang.",
        "label": "Alvorlighed for alarmunderretning"
      },
      "sharedZones": "Delt på tværs af zoner",
      "openSensors": {
        "title": "Åbne døre og vinduer",
        "description": "Hvad RUBISE gør, når en dør, et vindue eller en anden kontakt er åben under tilkobling. Bevægelsessensorer kontrolleres ikke.",
        "promptLabel": "Når du tilkobler fra Smart alarmkort",
        "prompt": {
          "confirm": "Bed om bekræftelse",
          "confirmHelp": "Vis de åbne sensorer, og tilkobl først, når du vælger Tilkobl alligevel.",
          "warn": "Tilkobl, og advar derefter",
          "warnHelp": "Tilkobl med det samme, og vis, hvilke sensorer der er åbne."
        },
        "armedLabel": "Hvis en sensor stadig er åben, når alarmen tilkobles",
        "armed": {
          "bypass": "Omgå den, indtil den lukkes",
          "bypassHelp": "Alarmen tilkobles, sender en underretning om Tilkoblet med åbne sensorer og ignorerer sensoren, indtil den lukkes. Derefter beskytter den som normalt.",
          "violation": "Behandl den som en åbning",
          "violationHelp": "En åben indgangssensor starter indgangsforsinkelsen, og en åben øjeblikkelig sensor udløser alarmen, som om den lige var blevet åbnet."
        },
        "unattendedNote": "Tidsplaner, telefonafgang, MQTT, NFC-brikker og HomeKit eller Google kan ikke spørge, så de tilkobler og advarer. App-widgets og underretningsknapper tilkobler og advarer også.",
        "allowedTitle": "Tilladt åben",
        "allowedDescription": "Kontakter, der må forblive åbne i denne tilstand, f.eks. en soveværelsesdør om natten. De rapporteres aldrig, og så længe de er åbne, forbliver de omgået, indtil de lukkes.",
        "notProtectedInMode": "ikke beskyttet i denne tilstand",
        "noContacts": "Der er ikke konfigureret nogen dør-, vindues- eller kontaktsensorer."
      }
    },
    "zones": {
      "title": "Zoner",
      "addZone": "Tilføj zone",
      "editZone": "Rediger zone",
      "noZones": "Ingen zoner konfigureret",
      "zoneName": "Zonenavn",
      "zoneNameRequired": "Zonenavn er påkrævet",
      "options": {
        "title": "Zoneadfærd"
      },
      "alwaysOn": {
        "label": "Altid aktiv (24 timer)",
        "help": "Sensorer i denne zone udløser alarmen med det samme i enhver tilstand, også Frakoblet og under udgangs- eller indgangsforsinkelse. Ingen tilstand kan slå dem fra. Brug den til gas-, vand- eller sabotagesensorer, der skal få sirenen til at lyde.",
        "warning": "Alarmen, sirenerne og Alarmreaktionerne går i gang dag og nat, også mens du er hjemme og alarmen er frakoblet. Tilføj kun sensorer, der altid skal give alarm.",
        "badge": "Altid aktiv",
        "impact": "Øjeblikkelig i enhver tilstand, også Frakoblet"
      },
      "confirmation": {
        "label": "Kræver en anden sensor",
        "help": "En enkelt sensor udløser ikke alarmen. En anden sensor i denne zone skal også udløses inden for tidsvinduet. Det nedbringer falske alarmer fra én defekt eller overfølsom sensor.",
        "notWithAlwaysOn": "Ikke tilgængelig for en zone, der altid er aktiv, og som udløser med det samme.",
        "window": "Bekræftelsesvindue",
        "note": "Én udløsning alene registreres kun i historikken. En enkelt dørkontakt i denne zone udløser ikke alarmen alene.",
        "needsTwo": "Bekræftelse fra to sensorer kræver mindst to sensorer i zonen.",
        "windowRange": "Bekræftelsesvinduet skal være på 10 til 600 sekunder.",
        "badge": "Anden sensor inden for {seconds} s"
      },
      "deleteZone": "Slet zone",
      "sensorsInZone": "Sensorer i denne zone",
      "noSensorsDiscovered": "Der er endnu ikke fundet nogen sensorer",
      "assignedSensors": "Tildelte sensorer",
      "sensorCount": "{{count}} sensorer",
      "sensorCount_one": "{{count}} sensor",
      "unassignedDescription": "{{count}} sensorer i ingen zone",
      "unassignedDescription_one": "{{count}} sensor i ingen zone",
      "builtin": {
        "entrance": "Indgang",
        "perimeter": "Yttergrænse",
        "interior": "Indendørs",
        "unassigned": "Ikke tildelt"
      },
      "summary": {
        "zones": "Zoner",
        "empty": "Tomme zoner",
        "assigned": "Tildelte sensorer",
        "unassigned": "Ikke-tildelte sensorer",
        "label": "Oversigt over zonekonfiguration"
      },
      "instant": "Øjeblikkelig",
      "modeImpact": "Tilstandens betydning",
      "entryDelay": "Indgangsforsinkelse",
      "deleteDialog": {
        "title": "Slet zone",
        "confirm": "Slet zone",
        "delays": "Referencer til brugerdefinerede forsinkelser",
        "sensors": "Sensorer uden anden zone bliver ikke-tildelte",
        "modes": "Aktiverede tilstande bruger denne zone",
        "question": "Slet {{zone}}? Gennemgå konsekvenserne, før du fortsætter.",
        "result": "Selve sensorerne beholdes. En sensor bliver kun ikke-tildelt, når den ikke har noget andet medlemskab af en almindelig zone. Alarmtilstande og timingindstillinger ændres ikke i øvrigt."
      },
      "reviewModes": "Gennemgå tilstande",
      "customDelay": "{{seconds}} s brugerdefineret",
      "zoneIdentity": "Zoneidentitet",
      "manageSensors": "Administrer sensorer",
      "assignSensors": "Tildel sensorer",
      "modeCount": "{{count}} aktive tilstande",
      "modeCount_one": "{{count}} aktiv tilstand",
      "notUsedByModesShort": "Bruges ikke af tilstande",
      "noSensors": "Ingen sensorer tildelt",
      "expand": "Udvid zonedetaljer",
      "entryDelayCount": "{{count}} med indgangsforsinkelse",
      "entryDelayCount_one": "{{count}} med indgangsforsinkelse",
      "collapse": "Skjul zonedetaljer",
      "emptyState": {
        "title": "Opret din første beskyttelseszone",
        "body": "Zoner grupperer sensorer i områder, som tilkoblede tilstande kan beskytte. Tilføj en zone nu, og tildel derefter fundne sensorer."
      },
      "unassignedEmpty": "Alle fundne sensorer er tildelt",
      "notUsedByModes": "Denne zone bruges ikke af nogen aktiveret tilkoblingstilstand.",
      "unassignedHelp": "Nye sensorer, der endnu ikke er tildelt, vises her.",
      "emptyZoneHelp": "Tildel sensorer nu, eller hold denne zone klar til fremtidige enheder.",
      "modeImpactHelp": "En ændring af zonemedlemskab påvirker alle aktiverede tilstande, der beskytter denne zone.",
      "sensorPickerHelp": "Vælg de sensorer, der beskyttes af denne zone. En sensor kan tilhøre mere end én almindelig zone.",
      "subtitle": "Organiser alarmsensorer i tydelige beskyttelsesområder, og gennemgå, hvordan hver zone indgår i de tilkoblede tilstande.",
      "membershipWarning": "En ændring af medlemskab påvirker {{count}} aktiverede tilstande, der bruger denne zone. Gennemgå deres beskyttelse efter lagring.",
      "membershipWarning_one": "En ændring af medlemskab påvirker {{count}} aktiveret tilstand, der bruger denne zone. Gennemgå dens beskyttelse efter lagring.",
      "unassignedWarning": "Disse sensorer har ingen zone, så de tæller i alle tilkoblingstilstande. Vælg en zone til hver af dem.",
      "overlapReview": {
        "back": "Tilbage",
        "memberships": "Zoner: {{zones}}",
        "confirm": "Bekræft delt medlemskab",
        "delayConflictTitle": "Afstem zoneforsinkelser, før du gemmer",
        "title": "Bekræft delt sensormedlemskab",
        "modes": "Potentielt berørte tilstande: {{modes}}",
        "delayConflict": "{{sensor}} har modstridende effektive forsinkelser i {{mode}}: {{zones}}.",
        "body": "Disse sensorer tilhører allerede en anden almindelig zone. Gennemgå den delte beskyttelse, før du gemmer.",
        "warning": "Aktivering af en zone, der indeholder en delt sensor, beskytter den fysiske sensor. En hændelse vurderes kun én gang."
      },
      "alsoBelongsTo": "Tilhører også {{zones}}",
      "chooseZone": "Vælg en zone",
      "elsewhere": {
        "updated": "Denne zone er lige blevet ændret et andet sted. Ændringerne vises nu også her.",
        "conflict": "Dette blev også ændret et andet sted: {{changes}}. Når du gemmer, beholdes din version.",
        "deleted": "Denne zone blev slettet et andet sted. Luk dette vindue for at fortsætte."
      },
      "alertOnlyMember": "Kun advarsel lige nu: den giver besked, men udløser ikke alarmen. Sæt flueben for at flytte den til denne zone.",
      "zoneNameTaken": "Der findes allerede en zone, der hedder \"{{name}}\". Vælg et andet navn."
    },
    "sensorTypes": {
      "door": "Dør",
      "contact": "Kontakt",
      "window": "Vindue",
      "pir": "Bevægelse (PIR)",
      "motion": "Bevægelse",
      "rf": "RF-signal",
      "remote": "Fjernbetjening / knap",
      "vibration": "Vibration",
      "smoke": "Røg",
      "co": "Kulilte",
      "water": "Vand",
      "unknown": "Ukendt",
      "camera": "Kamera",
      "garage_door": "Garageport",
      "garage": "Garageport",
      "opening": "Åbning",
      "laser": "Laserstråle",
      "glass_break": "Glasknusning",
      "tamper": "Sabotage",
      "gas": "Gas",
      "moisture": "Vandlækage",
      "leak": "Vandlækage",
      "occupancy": "Tilstedeværelse",
      "presence": "Nærvær",
      "heat": "Varme",
      "sound": "Lyd",
      "safety": "Sikkerhed"
    },
    "sensors": {
      "title": "Sensorer",
      "managed": "Administrerede sensorer",
      "unmanaged": "Uadministrerede sensorer",
      "integratedRfBridge": "Sensorer på den integrerede RF Bridge",
      "externalRfBridge": "Kompatibilitetssensorer fra ekstern RF Bridge",
      "external": "Eksterne sensorer",
      "custom": "Brugerdefinerede sensorer",
      "externalEventNormalization": "Normalisering af eksterne hændelser",
      "addSensor": "Tilføj sensor",
      "promoteToManaged": "Opgradér til administreret",
      "resetStats": "Nulstil statistik",
      "clearHistory": "Ryd historik",
      "inject": "Indsæt",
      "reportStatistics": "Rapportér statistik",
      "noCustomSensors": "Ingen brugerdefinerede sensorer endnu - tilføj en nedenfor, eller de vises her, når de opgraderes.",
      "unmanagedDescription": "{{count}} har aktivitetshistorik, men ingen administreret post",
      "unmanagedDescription_one": "{{count}} har aktivitetshistorik, men ingen administreret post",
      "unmanagedHelp": "har aktivitetshistorik, men ingen administreret post",
      "unmanagedBadge": "Uadministreret",
      "lastSeen": "Sidst set",
      "origins": {
        "integratedRfBridge": "RF Bridge intern",
        "externalRfBridge": "RF Bridge ekstern kompatibilitet",
        "external": "Ekstern"
      },
      "fields": {
        "sensorId": "Sensor-ID",
        "sensorIdHelp": "Kun små bogstaver, cifre og understregninger",
        "sensorName": "Sensornavn",
        "displayName": "Visningsnavn",
        "stateOverride": "Tilsidesæt tilstand (valgfrit)",
        "stateOverrideHelp": "f.eks. \"open\" - lad feltet stå tomt for automatisk registrering",
        "alarmStateOverride": "Tilsidesæt alarmtilstand (valgfrit)",
        "alarmStateOverrideHelp": "Lad feltet stå tomt for at bruge den aktuelle alarmtilstand",
        "removeFromZones": "Fjern fra zoner",
        "removeFromZonesHelp": "Fjern denne sensor fra alle konfigurerede alarmzoner.",
        "removeFromHeatmap": "Fjern fra varmekort",
        "removeFromHeatmapHelp": "Skjul denne sensor fra Varmekort, men behold den almindelige aktivitetshistorik.",
        "clearHistoryHelp": "Slet permanent denne sensors aktivitetshistorik og data til varmekort/statistik.",
        "eventType": "Hændelsestype",
        "maps": "Tilknytter",
        "label": "Etiket",
        "haEventType": "HA-hændelsestype",
        "mqttPerSensorTopic": "Tilstandsemne pr. sensor",
        "mqttGenericSensorEvent": "Generisk MQTT sensor_event-emne",
        "mqttGenericSensorEventHelp": "Denne sensor lytter via det delte MQTT sensor_event-emne. Payloaden skal indeholde dette sensor-ID.",
        "activeOpenPayloads": "Aktiv/åben-payloads",
        "inactiveClosedPayloads": "Inaktiv/lukket-payloads",
        "binarySensorEntityHelp": "Kun binary_sensor-entiteter understøttes som alarminput i denne version.",
        "sensorType": "Sensortype"
      },
      "bindings": {
        "entityBindings": "Entitetsbindinger",
        "noBindings": "Ingen bindinger - sensoren modtager kun RF-hændelser",
        "addBinding": "Tilføj binding",
        "addEntityBinding": "Tilføj entitetsbinding",
        "entityBinding": "Entitetsbinding",
        "rfBridgeEvent": "RF Bridge-hændelse",
        "manualOnly": "Kun manuel",
        "entityId": "Entitets-ID",
        "activeStates": "Aktive tilstande (kommasepareret)",
        "activeStatesHelp": "Standard: \"on\"",
        "kinds": {
          "ha_entity_state": "Entitetsbinding",
          "rf_bridge_event": "RF Bridge-hændelse",
          "manual": "Kun manuel",
          "mqtt_state": "MQTT-tilstandsemne",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "mqttStateTopic": "MQTT-tilstandsemne",
        "enableBinding": "Aktivér binding",
        "mqttHelp": "MQTT-bindinger omdanner eksisterende MQTT-enhedsbeskeder til sensorhændelser i Home Alarm.",
        "topic": "Emne",
        "topicHelp": "Jokertegn understøttes ikke i v1.1.",
        "payloadFormatText": "Tekst-payload",
        "payloadFormatJson": "JSON-payload",
        "qos": "QoS",
        "ignoreRetained": "Ignorer retained-beskeder",
        "ignoreRetainedHelp": "Anbefalet. Retained MQTT-beskeder bør normalt ikke udløse alarmer.",
        "retainedCanTriggerAlarm": "Retained-beskeder kan udløse alarm",
        "retainedCanTriggerAlarmHelp": "Aktivér kun dette, hvis du forstår risikoen ved genafspillede retained-tilstande.",
        "openPayloads": "Payloads for åben",
        "closedPayloads": "Payloads for lukket",
        "activePayloads": "Payloads for aktiv",
        "inactivePayloads": "Payloads for inaktiv",
        "wetPayloads": "Payloads for våd",
        "dryPayloads": "Payloads for tør",
        "detectedPayloads": "Payloads for registreret",
        "clearPayloads": "Payloads for i ro",
        "jsonSensorIdPath": "JSON-sti til sensor-ID",
        "jsonSensorIdPathHelp": "Punktumsti, der bruges til delte emner, f.eks. payload.id",
        "jsonStatePath": "JSON-sti til tilstand",
        "jsonStatePathHelp": "Påkrævet i JSON-tilstand, f.eks. state eller payload.state",
        "jsonEventPath": "JSON-sti til hændelse",
        "jsonEventPathHelp": "Valgfri. Tilsidesætter den afledte hændelse, når den er til stede.",
        "jsonNamePath": "JSON-sti til navn",
        "jsonNamePathHelp": "Valgfri tilsidesættelse af visningsnavnet, kun til historik/logning.",
        "matchSensorId": "Match sensor-ID",
        "matchSensorIdHelp": "Anbefales til delte JSON-emner, så ét emne kan føde flere administrerede sensorer.",
        "retainedWarning": "Tillad ikke, at retained-beskeder udløser alarmer, medmindre du udtrykkeligt vil have genafspillet retained-tilstand ind i alarmpipelinen.",
        "validation": {
          "entityIdRequired": "Entitets-ID er påkrævet",
          "topicRequired": "Emne er påkrævet",
          "wildcardsNotSupported": "MQTT-jokertegn understøttes endnu ikke her",
          "invalidQos": "QoS skal være 0, 1 eller 2",
          "payloadMappingRequired": "Tilføj mindst én payload-tilknytning til teksttilstand",
          "jsonStatePathRequired": "JSON-sti til tilstand er påkrævet",
          "payloadMappingOverlap": "Den samme normaliserede værdi kan ikke betyde både aktiv og inaktiv: {{values}}",
          "invalidNumber": "Indtast et helt tal fra 0 til {{max}}."
        },
        "editBinding": "Rediger binding",
        "normalization": "Normalisering af payload",
        "trimWhitespace": "Fjern omgivende blanktegn",
        "trimWhitespaceHelp": "Fjerner mellemrum, tabulatorer og linjeskift før matchning.",
        "normalizeLineEndings": "Normalisér linjeskift",
        "normalizeLineEndingsHelp": "Behandler Windows- og Unix-linjeskift ens.",
        "caseSensitive": "Forskel på store og små bogstaver",
        "caseSensitiveHelp": "Når det er slået til, er ON og on forskellige payloads.",
        "stripSurroundingQuotes": "Fjern omgivende anførselstegn, der matcher",
        "stripSurroundingQuotesHelp": "Avanceret kompatibilitetsindstilling til enheder, der medtager bogstavelige anførselstegn.",
        "unknownPayloadPolicy": "Adfærd ved ukendt payload",
        "rejectKeepState": "Afvis, og behold sensorens nuværende tilstand",
        "removeKeepsSensor": "Når en binding fjernes, beholdes den administrerede sensor, og dens sensor-ID forbliver reserveret. Brug Slet sensor for at fjerne sensoren og frigive dens ID.",
        "autoClearSeconds": "Ryd efter (sekunder)",
        "burstAndHealth": "Gentagelser og overvågning",
        "retriggerSeconds": "Gentagelsesvindue (sekunder)",
        "supervisionHours": "Rapportér som manglende efter (timer)",
        "presetHealth": "Indstilles også af den guidede opsætning: {{fields}}.",
        "supervisionHoursHelp": "Markér sensoren som stille, og giv besked, når der ikke kommer noget i så lang tid. 0 eller tomt slår det fra.",
        "autoClearSecondsHelp": "Til sensorer, der kun rapporterer, når de udløses: vend tilbage til i ro efter dette tidsrum. Ignoreres, når sensoren selv rapporterer en værdi for i ro.",
        "retriggerSecondsHelp": "Gentagelser af den samme aktive besked inden for dette vindue tæller som én hændelse. Nyttigt til RF-sensorer, der sender deres kode flere gange.",
        "entityMissing": "Home Assistant har ingen entitet med navnet {{entity}}. Kontrollér stavemåden. Indtil den findes, beskytter denne sensor ikke noget."
      },
      "dialogs": {
        "injectEvent": "Indsæt hændelse",
        "injectHelp": "Udløser manuelt en sensorhændelse i alarmpipelinen, som om sensoren var blevet udløst.",
        "resetStatsHelp": "Dette nulstiller analysedata for {{name}}. Aktivitetshistorikken er intakt og kan stadig gennemses.",
        "clearHistoryWarning": "Dette sletter permanent alle aktivitetslogposter for denne sensor på tværs af alle datoer. Det kan ikke fortrydes. Statistikken nulstilles også.",
        "clearHistoryCannotUndo": "Dette sletter permanent alle aktivitetslogposter for denne sensor på tværs af alle datoer. Det kan ikke fortrydes.",
        "typeSensorNameToConfirm": "Skriv sensornavnet for at bekræfte",
        "deleteSensor": "Slet sensor",
        "deleteWarning": "Fjerner den administrerede post for {{name}}. Aktivitetshistorikken bevares, medmindre du udtrykkeligt rydder den nedenfor."
      },
      "actions": {
        "injecting": "Indsætter...",
        "clearAllHistory": "Ryd al historik",
        "addMqttSensor": "Tilføj MQTT-sensor",
        "addCustomSensor": "Tilføj brugerdefineret sensor",
        "addHaEntitySensor": "Tilføj HA-entitetssensor",
        "addFromDevices": "Tilføj fra Enheder",
        "openRfBridge": "Åbn RF Bridge",
        "promoteToMqtt": "Opgradér til MQTT",
        "promoteToCustom": "Opgradér til brugerdefineret",
        "promoteToHaEntity": "Opgradér til HA-entitet",
        "configureMqttBinding": "Konfigurer MQTT-binding",
        "configureEntityBinding": "Konfigurer entitetsbinding",
        "injectAccepted": "Sensorhændelsen er accepteret til behandling."
      },
      "validation": {
        "sensorIdRequired": "Sensor-ID er påkrævet",
        "sensorIdFormat": "ID skal bestå af små bogstaver, cifre eller understregninger",
        "sensorNameRequired": "Sensornavn er påkrævet",
        "sensorIdExists": "Der findes allerede en sensor med dette ID",
        "injectFailed": "Indsættelsen mislykkedes",
        "nameDoesNotMatch": "Navnet matcher ikke - skriv sensornavnet nøjagtigt for at bekræfte",
        "nameDoesNotMatchClearHistory": "Navnet matcher ikke - skriv sensornavnet nøjagtigt for at rydde historikken",
        "labelRequired": "Etiket er påkrævet",
        "eventTypeRequired": "Hændelsestype er påkrævet",
        "sensorIdMappingRequired": "Feltet sensor_id skal tilknyttes - systemet skal kunne identificere sensoren",
        "binarySensorRequired": "Brug en binary_sensor-entitet til alarminput"
      },
      "externalEventHelp": "Knyt brugerdefinerede HA-hændelsestyper til alarmpipelinen ved at definere, hvilke indgående hændelsesfelter der svarer til sensor_id, navn, type og tilstand. Felter uden tilknytning bruger sikre reserveværdier.",
      "noExternalEventSources": "Ingen eksterne hændelseskilder konfigureret.",
      "externalSources": {
        "notes": {
          "sensorId": "Identificerer sensoren",
          "sensorName": "Tomt felt bruger sensor-id'et",
          "state": "For eksempel motion eller open; kan være tomt",
          "time": "Tomt felt bruger det aktuelle tidspunkt",
          "unused": "Gemmes med hændelsen, men bruges ikke af alarmen"
        },
        "add": "Tilføj ekstern hændelseskilde",
        "edit": "Rediger ekstern hændelseskilde"
      },
      "sections": {
        "integratedRfBridge": "Sensorer på den integrerede RF Bridge",
        "integratedRfBridgeDesc": "Sensorer, der ejes af den integrerede RF Bridges parrings- og importforløb.",
        "mqtt": "MQTT-sensorer",
        "mqttDesc": "Sensorer, der styres af generiske MQTT sensor_event-payloads eller MQTT-bindinger til tilstandsemner pr. sensor.",
        "haEntity": "Sensorer fra HA-entiteter",
        "haEntityDesc": "Home Assistant binary_sensor-entiteter, der er bundet som alarminput.",
        "custom": "Brugerdefinerede sensorer",
        "customDesc": "Manuelle sensorer, pladsholdere, testsensorer eller sensorer fra eksterne integrationer, der ikke hører til en dedikeret kildestyring.",
        "unmanaged": "Uadministrerede sensorer",
        "unmanagedDesc": "Sensorer med aktivitetshistorik, men uden administreret post.",
        "externalNormalization": "Normalisering af eksterne hændelser",
        "externalNormalizationDesc": "Knyt brugerdefinerede Home Assistant-hændelsestyper til alarmpipelinen ved at definere, hvilke indgående hændelsesfelter der svarer til sensor-ID, navn, type, tilstand og hændelse."
      },
      "empty": {
        "noRfBridgeSensors": "Ingen sensorer på den integrerede RF Bridge. Par eller importér sensorer fra fanen RF Bridge.",
        "noMqttSensors": "Ingen MQTT-sensorer endnu.",
        "noHaEntitySensors": "Ingen sensorer fra HA-entiteter. Tilføj en under Enheder -> Alarminput.",
        "noCustomSensors": "Ingen brugerdefinerede sensorer endnu."
      },
      "warnings": {
        "rfBridgeDisabled": "Den integrerede RF Bridge er deaktiveret. Eksisterende RF-sensorer er stadig tilgængelige til historik, zoner og indstillinger, men live RF-indtagelse er deaktiveret.",
        "mqttDisabled": "MQTT-broen er deaktiveret. Eksisterende MQTT-sensorer er gemt, men modtager ikke MQTT-opdateringer."
      },
      "details": {
        "genericMqttSensorEvent": "Generisk MQTT sensor_event-kilde",
        "entity": "Entitet",
        "rfBridgeBinding": "RF Bridge-binding",
        "sourceHint": "Kilde",
        "format": "Format"
      },
      "badges": {
        "haEntityExposed": "HA-entitet eksponeret",
        "internalOnly": "Kun intern"
      },
      "delete": {
        "title": "Slet sensor",
        "description": "Slet {{name}} ({{id}}) og alle dens aktive bindinger permanent.",
        "dependencies": "Berørt aktiv konfiguration",
        "bindingsRemoved": "{{count}} bindinger fjernes.",
        "bindingsRemoved_one": "{{count}} binding fjernes.",
        "membershipsRemoved": "{{count}} zone- eller tilstandsmedlemskaber fjernes.",
        "membershipsRemoved_one": "{{count}} zone- eller tilstandsmedlemskab fjernes.",
        "rulesDisabled": "{{count}} Sensoradvarsels- eller opskriftsregler deaktiveres.",
        "rulesDisabled_one": "{{count}} Sensoradvarsels- eller opskriftsregel deaktiveres.",
        "historyPreserved": "Historisk aktivitet og analyser forbliver læsbare.",
        "releaseId": "Sensor-ID {{id}} bliver tilgængeligt til genbrug med det samme.",
        "confirm": "Slet sensor",
        "success": "{{name}} slettet. ID {{id}} er nu tilgængeligt.",
        "failed": "Sensoren kunne ikke slettes.",
        "instanceMismatch": "Denne sensor blev ændret, efter dialogen blev åbnet. Opdater, før du sletter den.",
        "idNowAvailable": "ID {{id}} er nu tilgængeligt."
      },
      "help": {
        "openAria": "Åbn hjælp til Sensorer",
        "links": {
          "unmanaged": "Gennemgå uadministrerede aktivitetskilder",
          "custom": "Sådan fungerer brugerdefinerede sensorer",
          "ha": "Sådan fungerer sensorer fra Home Assistant-entiteter",
          "rf": "Sådan fungerer ejerskab af RF-sensorer",
          "mqtt": "Sådan fungerer bindinger til MQTT-sensorer",
          "externalEvents": "Sådan fungerer normalisering af eksterne hændelser"
        },
        "panelDescription": "Administrer sensoridentitet, kildebindinger, alarmdeltagelse og diagnostik på tværs af RF, MQTT, Home Assistant og brugerdefinerede integrationer."
      },
      "modern": {
        "filters": {
          "custom": "Brugerdefineret",
          "all": "Alle",
          "unmanaged": "Uadministreret",
          "source": "Filtrer efter kilde",
          "status": "Filtrer efter status",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "event_mappings": "Hændelsestilknytninger",
          "camera": "Kamera"
        },
        "details": {
          "zone": "Zone",
          "origin": "Oprindelse",
          "policy": "Politik",
          "bindings": "Bindinger",
          "currentState": "Aktuel tilstand",
          "activeModes": "Aktiv i tilstande",
          "sourceBinding": "Kilde og binding",
          "participation": "Alarmdeltagelse",
          "zoneModes": "Betydning for zoner og tilstande",
          "identity": "Identitet og deltagelse",
          "normalPolicy": "Normal alarmdeltagelse",
          "bindingHealth": "Bindingens tilstand"
        },
        "title": "Sensorer",
        "summary": {
          "enabled": "Aktiveret",
          "disabled": "Deaktiveret",
          "unassigned": "Ikke tildelt",
          "attention": "Kræver opmærksomhed",
          "total": "Administrerede sensorer",
          "label": "Sensoroversigt",
          "alertOnly": "Kun advarsel"
        },
        "status": {
          "enabled": "Aktiveret",
          "disabled": "Deaktiveret",
          "unassigned": "Ikke tildelt",
          "all": "Alle statusser",
          "needs_attention": "Kræver opmærksomhed",
          "alert_only": "Kun advarsel"
        },
        "actions": {
          "configure": "Konfigurer",
          "openRf": "Åbn RF Bridge",
          "openMqtt": "Åbn MQTT-styring",
          "openZones": "Åbn Zoner",
          "openModes": "Åbn Tilstande",
          "addMapping": "Tilføj tilknytning",
          "openAlerts": "Åbn Sensoradvarsler",
          "more": "Flere sensorhandlinger",
          "expand": "Udvid sensordetaljer",
          "collapse": "Skjul sensordetaljer",
          "splitCameraChannel": "Adskil sensor",
          "channelSplit": "Detekteringen er flyttet til sin egen sensor. Tildel dens zone under Zoner."
        },
        "addSensor": "Tilføj sensor",
        "badges": {
          "unassigned": "Ikke tildelt",
          "alertOnly": "Kun advarsel"
        },
        "groups": {
          "mqtt": {
            "title": "MQTT-sensorer",
            "description": "Sensorer, der styres af generiske MQTT-hændelser eller bindinger til tilstandsemner."
          },
          "custom": {
            "title": "Brugerdefinerede sensorer",
            "description": "Manuelle sensorer og sensorer fra eksterne integrationer, der administreres direkte af RUBISE."
          },
          "unmanaged": {
            "title": "Uadministrerede sensorer",
            "description": "Aktivitetsposter, der endnu ikke har en administreret sensoridentitet."
          },
          "attention": "{{count}} kræver opmærksomhed",
          "attention_one": "{{count}} kræver opmærksomhed",
          "ha_entity": {
            "title": "Sensorer fra Home Assistant-entiteter",
            "description": "Home Assistant-entiteter, der er bundet som alarminput."
          },
          "integrated_rf_bridge": {
            "title": "Sensorer på den integrerede RF Bridge",
            "description": "Parrede sensorer, der ejes af den integrerede RF Bridge."
          },
          "event_mappings": {
            "title": "Normalisering af eksterne hændelser",
            "description": "Tilknytninger, der oversætter brugerdefinerede Home Assistant-hændelser til normaliseret sensoraktivitet."
          },
          "count": "{{count}} elementer",
          "count_one": "{{count}} element",
          "camera": {
            "title": "Kamerasensorer",
            "description": "Kameradetekteringer, der administreres gennem den centrale sensorpipeline."
          }
        },
        "addFromHa": "Tilføj fra Home Assistant",
        "pairRf": "Par RF-sensor",
        "search": "Søg i sensorer",
        "addMqtt": "Tilføj MQTT-sensor",
        "health": {
          "healthy": "Binding i orden",
          "manual": "Ingen automatisk binding",
          "missingBinding": "Påkrævet binding mangler",
          "available": "Entitet tilgængelig",
          "sourceUnavailable": "Kilde utilgængelig",
          "deviceIssue": "Enheden kræver opmærksomhed"
        },
        "addCustom": "Tilføj brugerdefineret sensor",
        "lastActivity": "Seneste aktivitet: {{value}}",
        "empty": {
          "noMatchesTitle": "Ingen matchende sensorer",
          "noMappings": "Ingen eksterne hændelsestilknytninger matcher de aktuelle filtre.",
          "noUnmanaged": "Ingen uadministrerede aktivitetsposter matcher de aktuelle filtre.",
          "noMatches": "Ændr søgningen eller filtrene, eller tilføj en sensor til denne kilde."
        },
        "subtitle": "Administrer sensoridentitet, kildebindinger, alarmdeltagelse, zoner, aktivitet og diagnostik."
      },
      "guidedTest": {
        "setup": {
          "zones": "Zoner",
          "sensors": "Sensorer",
          "phases": "Testfaser",
          "name": "Sessionsnavn",
          "duration": "Sessionens varighed",
          "namePlaceholder": "Installationstest",
          "noMode": "Ingen referencetilstand",
          "session": "Opsætning af testsession",
          "mode": "Referencetilstand for tilkobling",
          "acknowledge": "Jeg forstår, at dette er en skyggetest, og at den rigtige alarm forbliver frakoblet.",
          "notificationTarget": "Underretningsmål",
          "credentials": "Legitimationsoplysninger og læsere",
          "actionTargets": "Mål for handlinger og sirener",
          "outputs": "Underretninger og udgange",
          "credentialsHelp": "Vælg de rigtige legitimationsoplysninger og læsere, der må bruges under skyggesessionen.",
          "outputsHelp": "Vælg valgfrie mål for underretninger og udgange. Underretninger bruger den normale leveringspipeline. En valgt udgang kører først efter udtrykkelig bekræftelse og godkendelse med administrator-PIN.",
          "readers": "Læsere af legitimationsoplysninger",
          "sessionType": "Sessionstype",
          "presets": "Hurtige testforvalg"
        },
        "metrics": {
          "passed": "Bestået",
          "attention": "Kræver opmærksomhed",
          "total": "Valgt",
          "progress": "Fremdrift",
          "credentials": "Observerede legitimationsoplysninger"
        },
        "actions": {
          "pause": "Pause",
          "resume": "Genoptag",
          "start": "Start test",
          "finish": "Afslut test",
          "sessions": "Testsessioner",
          "run": "Kør guidet test",
          "inaccessible": "Markér som uopnåelig",
          "needsReview": "Skal gennemgås",
          "skip": "Spring over",
          "retest": "Gentest",
          "sendNotification": "Send testunderretning",
          "testOutput": "Kør fokuseret test",
          "rehearseDelays": "Kør skyggeprøve af forsinkelser",
          "adminPin": "Administrator-PIN",
          "liveTitle": "Fokuseret livetest af udgang",
          "none": "Der blev ikke valgt noget handlings- eller sirenemål til denne session.",
          "confirmOutput": "Køre en fokuseret livetest af {target}? Den valgte enhed kan skifte, lyde eller bevæge sig. Alarmtilstanden ændres ikke.",
          "liveWarning": "Denne valgfri test kan aktivere den valgte enhed. Den kræver udtrykkelig bekræftelse og en administrator-PIN. Den tilkobler eller frakobler aldrig RUBISE."
        },
        "tabs": {
          "reports": "Rapporter",
          "session": "Testsession"
        },
        "phases": {
          "review": "Afsluttende gennemgang",
          "notifications": "Gennemgang af underretninger",
          "actions": "Gennemgang af handlinger og udgange",
          "walk_test": "Gangtest af sensorer",
          "delays": "Gennemgang af forsinkelser",
          "credentials": "Test af legitimationsoplysninger"
        },
        "events": "Observerede hændelser",
        "session": {
          "expires": "Sessionen udløber {{value}}"
        },
        "phaseResult": {
          "inaccessible": "Kunne ikke nås sikkert under denne session.",
          "reviewed": "Gennemgået i skyggetilstand; kontrolleret livebekræftelse kan stadig være påkrævet."
        },
        "waiting": "Venter på fysisk sensoraktivitet...",
        "reports": {
          "empty": "Der er endnu ingen rapporter fra guidede tests.",
          "json": "Download JSON",
          "csv": "Download CSV"
        },
        "shadow": {
          "title": "Skyggetest: den levende alarm forbliver frakoblet",
          "body": "Valgte fysiske sensor- og legitimationshændelser observeres uden at starte indgangsforsinkelse, udløse alarmen, køre opskrifter eller styre hardware."
        },
        "notReady": "Testen kan ikke starte, før kontrollerne af beredskab er bestået.",
        "errors": {
          "acknowledge": "Bekræft sikkerhedsbegrænsningen ved skyggetesten, før du starter.",
          "popupBlocked": "Browseren blokerede udskriftsvinduet. Tillad pop op-vinduer for Home Assistant, og prøv igen."
        },
        "phaseHelp": {
          "review": "Bekræft resultater, begrænsninger og opfølgende arbejde, før du fuldfører rapporten.",
          "delays": "Gennemgå den valgte tilstands indgangs- og udgangstiming uden at starte en levende nedtælling.",
          "actions": "Gennemgå sirener, relæer, MQTT, ESPHome og opskriftsudgange. Denne skyggesession aktiverer dem ikke.",
          "notifications": "Gennemgå ruting, og brug den eksisterende kontrollerede underretningstest, når levering skal verificeres.",
          "credentials": "Præsenter godkendte legitimationsoplysninger ved deres normale læsere. Aflæsningen observeres, men ingen alarmhandling køres.",
          "walk_test": "Aktivér hver valgt fysisk sensor. Kontakter skal åbnes og lukkes; bevægelsessensorer skal aktiveres én gang."
        },
        "subtitle": "Kontrollér sensorer, legitimationsoplysninger, forsinkelser, underretninger og udgange i en kontrolleret skyggesession.",
        "status": {
          "passed": "Bestået",
          "needs_review": "Skal gennemgås",
          "skipped": "Sprunget over",
          "active": "Aktiv",
          "paused": "På pause",
          "cancelled": "Annulleret",
          "expired": "Udløbet",
          "failed": "Mislykkedes",
          "unavailable": "Utilgængelig",
          "denied": "Afvist",
          "waiting": "Venter",
          "recognized": "Genkendt",
          "in_progress": "I gang",
          "inaccessible": "Uopnåelig",
          "starting": "Starter",
          "completed": "Fuldført",
          "idle": "Kører ikke"
        },
        "event": {
          "pause": "Test sat på pause",
          "start": "Test startet",
          "resume": "Test genoptaget",
          "finish": "Test afsluttet",
          "cancel": "Test annulleret",
          "skip": "Sensor sprunget over",
          "phase_result": "Faseresultat registreret",
          "retest_sensor": "Gentest af sensor startet",
          "sensor_observed": "Fysisk sensor observeret",
          "needs_review": "Sensor markeret til gennemgang",
          "observation_ignored": "Usikker observation ignoreret",
          "inaccessible": "Sensor markeret som uopnåelig",
          "out_of_scope_sensor_observed": "Sensor uden for omfanget observeret sikkert",
          "credential_observed": "Legitimationsoplysning observeret"
        },
        "unknownReader": "Ukendt læser",
        "confirm": {
          "finish": "Afslutte denne guidede test og oprette dens rapport?",
          "cancel": "Annullere denne guidede test? Observationer, der allerede er indsamlet, bliver i rapporten.",
          "finishIncomplete": "{{count}} valgte sensorer er stadig ufuldstændige. Afslut testen, og registrer dem som krævende opmærksomhed?",
          "finishIncomplete_one": "{{count}} valgt sensor er stadig ufuldstændig. Afslut testen, og registrer den som krævende opmærksomhed?"
        },
        "credentials": {
          "waiting": "Præsenter en rigtig legitimationsoplysning ved en konfigureret læser. Genkendelsen registreres, men ingen alarmhandling køres."
        },
        "title": "Guidet alarmtest",
        "presets": {
          "credentials": "Legitimationsoplysninger og læsere",
          "full_installation": "Fuld installation",
          "sensors": "Alle alarmsensorer",
          "notifications": "Kun underretninger",
          "actions": "Kun sirener og handlinger"
        },
        "sessionTypes": {
          "failed_items_retest": "Gentest mislykkede punkter",
          "selected_sensors": "Valgte sensorer",
          "selected_zones": "Valgte zoner",
          "full_installation": "Fuld installation",
          "post_maintenance": "Kontrol efter vedligeholdelse"
        },
        "delays": {
          "mode": "Referencetilstand",
          "exit": "Udgangsforsinkelse",
          "entry": "Indgangsforsinkelse",
          "trigger": "Udløsningsforsinkelse",
          "noMode": "Vælg en referencetilstand, når du opretter sessionen, for at prøvekøre dens timingkonfiguration."
        },
        "readiness": {
          "warningTitle": "Advarsel om beredskab",
          "session_already_active": "En guidet testsession er allerede aktiv.",
          "alarm_not_disarmed": "Frakobl alarmen, før du starter en guidet test.",
          "system_restore_active": "Vent, til systemgendannelsen er færdig.",
          "rf_pairing_active": "RF-parring er aktiv og kan påvirke sensorobservationerne.",
          "sos_incident_active": "Løs den aktive SOS- eller tvangshændelse, før du tester.",
          "alarm_transition_or_incident_active": "Vent, til den aktive alarmovergang eller hændelse er færdig.",
          "credential_enrollment_active": "Registrering af legitimationsoplysninger er aktiv og kan påvirke observationerne af dem."
        },
        "notifications": {
          "none": "Der blev ikke valgt noget underretningsmål til denne session."
        }
      },
      "mqttHealth": {
        "turnOn": "Slå til",
        "online": "Online",
        "offline": "Offline",
        "silent": "Stille",
        "tamper": "Sabotage",
        "connection": "Forbindelse",
        "unknown": "Ukendt",
        "batteryLabel": "Batteri",
        "refresh": "Opdater",
        "signal": "Signal",
        "lastMessage": "Seneste besked",
        "state": "Tilstand: {{value}}",
        "title": "MQTT-enhed",
        "recent": "Seneste beskeder",
        "battery": "Batteri {{value}} %",
        "subscribed": "Lytter til emne",
        "batteryLow": "Lavt batteri {{value}} %",
        "importZigbee2mqtt": "Importér fra Zigbee2MQTT",
        "notReported": "Rapporteres ikke af enheden",
        "listenFailed": "Kunne ikke starte lytningen.",
        "listen": "Lyt efter næste besked",
        "listening": "Lytter i 2 minutter. Udløs sensoren nu.",
        "noRecent": "Ingen seneste beskeder. Brug Lyt, og udløs derefter sensoren.",
        "inputOff": "MQTT-sensorinput er slået fra. MQTT-sensorer ignoreres, til det slås til."
      }
    },
    "sensorAlerts": {
      "title": "Sensoradvarsler",
      "rules": "Regler",
      "addRule": "Tilføj regel",
      "enable": "Aktivér sensoradvarsler",
      "enableDescription": "Send underretninger, når enkelte sensorer udløses uden for en alarm",
      "noRules": "Ingen regler konfigureret. Tilføj en regel for at få advarsler fra enkelte sensorer.",
      "addRuleDialog": "Tilføj regel for Sensoradvarsel",
      "editRuleDialog": "Rediger regel for Sensoradvarsel",
      "deleteRule": "Slet regel",
      "monitoring": {
        "title": "Advarsler fra Home Assistant binary sensors",
        "description": "Advarsler fra Home Assistant binary sensors giver dig besked, når valgte sensorer registrerer aktivitet, også når alarmen er frakoblet. De udløser ikke alarmen og ændrer ikke alarmtilstanden.",
        "notAlarm": "Advarsler fra Home Assistant binary sensors er uafhængige af tilkobling af alarmen. De sender underretninger og hændelser, men udløser ikke alarmen."
      },
      "tabs": {
        "rules": "Regler",
        "active": "Seneste advarsler",
        "settings": "Indstillinger"
      },
      "actions": {
        "addRule": "Tilføj advarselsregel",
        "addMonitoringAlert": "Tilføj advarsel fra Home Assistant binary sensor",
        "addRuleShort": "Tilføj regel",
        "test": "Test",
        "edit": "Rediger",
        "delete": "Slet",
        "acknowledge": "Kvittér",
        "mute": "Demp i 1 time",
        "muteUntilCleared": "Demp, indtil den er i ro",
        "save": "Gem",
        "cancel": "Annuller",
        "createAlert": "Opret advarsel",
        "selectSensors": "Vælg sensorer",
        "selectZones": "Vælg zoner",
        "selectTargets": "Vælg mål",
        "advancedSettings": "Avancerede indstillinger",
        "saveSelection": "Gem valg",
        "saveTargets": "Gem mål",
        "saveAdvanced": "Gem avancerede indstillinger",
        "addSensorAlert": "Tilføj advarselsregel",
        "refreshHelp": "Genindlæs regler for Sensoradvarsler og status for seneste advarsler"
      },
      "dialog": {
        "addTitle": "Tilføj Sensoradvarsel",
        "editTitle": "Rediger Sensoradvarsel",
        "subtitle": "Send en underretning, når valgte sensorer eller zoner bliver aktive. Dette udløser ikke alarmen.",
        "selectSensorsTitle": "Vælg sensorer",
        "selectTargetsTitle": "Vælg underretningsmål",
        "advancedTitle": "Avancerede indstillinger",
        "selectMonitoringSensorsTitle": "Vælg overvågningssensorer"
      },
      "alertTypes": {
        "default": {
          "title": "Standard - enhver sensoraktivitet",
          "description": "Giv besked, når valgte sensorer ændrer sig eller bliver aktive."
        },
        "activity": {
          "title": "Aktivitet registreret",
          "description": "Til bevægelses-, tilstedeværelses-, vibrations-, nærværs- og lydsensorer."
        },
        "opened": {
          "title": "Dør/vindue åbnet",
          "description": "Til døre, vinduer, låger, garageporte og postkassesensorer."
        },
        "leftOpen": {
          "title": "Efterladt åben",
          "description": "Giv besked, hvis en dør, et vindue, en låge eller en garageport forbliver åben for længe."
        },
        "safety": {
          "title": "Sikkerhed registreret",
          "description": "Til sensorer for vandlækage, røg, CO, gas, varme og sikkerhed."
        },
        "deviceHealth": {
          "title": "Enheden kræver opmærksomhed",
          "description": "Til sensorer med lavt batteri, sabotage, problem, utilgængelighed eller forældede data."
        },
        "unavailable": {
          "title": "Sensor utilgængelig",
          "description": "Giv besked, hvis valgte sensorer forbliver utilgængelige."
        },
        "silent": {
          "title": "Sensor tavs for længe",
          "description": "Giv besked, hvis valgte sensorer ikke har rapporteret i for lang tid."
        },
        "custom": {
          "title": "Brugerdefineret binær advarsel",
          "description": "Vælg udløserens adfærd manuelt."
        }
      },
      "steps": {
        "template": "Vælg skabelon"
      },
      "fields": {
        "ruleName": "Regelnavn",
        "sensors": "Sensorer",
        "targets": "Mål",
        "zones": "Zoner",
        "eventTypes": "Hændelsestyper",
        "onlySpecificModes": "Kun i bestemte tilstande",
        "notifyGroups": "Giv besked til grupper",
        "notifySpecificDevices": "Giv besked til bestemte enheder",
        "cooldown": "Ventetid",
        "cooldownSeconds": "Ventetid (sekunder)",
        "ruleEnabled": "Regel aktiveret",
        "sensor": "Sensor",
        "trigger": "Udløser",
        "duration": "Varighed (sekunder)",
        "noActivityDuration": "Varighed uden aktivitet (sekunder)",
        "notificationGroups": "Underretningsgrupper",
        "repeat": "Gentag underretninger",
        "repeatInterval": "Gentagelsesinterval",
        "notifyOnClear": "Giv besked, når den er i ro",
        "title": "Advarselsnavn",
        "message": "Brugerdefineret besked",
        "messagePreview": "Forhåndsvisning af besked",
        "fireEvents": "Udløs Home Assistant-hændelser",
        "defaultGroup": "Standardunderretningsgruppe",
        "showAcknowledged": "Vis kvitterede advarsler",
        "severity": "Alvorlighed",
        "category": "Kategori",
        "alertType": "Advarselstype",
        "searchSensors": "Søg i sensorer...",
        "notify": "Giv besked",
        "summary": "Oversigt",
        "advancedOptions": "Avancerede indstillinger",
        "notifyWhen": "Giv besked, når",
        "waitBeforeNotifying": "Vent, før der gives besked",
        "activeStates": "Aktive tilstande",
        "clearStates": "Tilstande for i ro",
        "alarmStateCondition": "Kun når alarmen er",
        "groups": "Grupper",
        "mobileDevices": "Mobile enheder",
        "customEventTargets": "Mål for brugerdefinerede hændelser",
        "sendTo": "Send til",
        "off": "Fra",
        "source": "Kilde",
        "schedule": "Tidsplan",
        "searchZones": "Søg i zoner",
        "devices": "Enheder",
        "modeFilter": "Tilstandsfilter",
        "searchMonitoringSensors": "Søg i overvågningssensorer",
        "unknownBinaryClass": "Ukendt binær klasse"
      },
      "types": {
        "specificSensors": "Bestemte sensorer",
        "zone": "Zone"
      },
      "eventTypes": {
        "any": "Enhver hændelse",
        "motion": "Bevægelse",
        "contact": "Kontakt (åben/lukket)",
        "signal": "Signal tabt",
        "vibration": "Vibration",
        "smoke": "Røg",
        "co": "CO",
        "water": "Vand",
        "activity": "Aktivitet"
      },
      "categories": {
        "activity": "Aktivitet",
        "safety": "Sikkerhed",
        "maintenance": "Vedligeholdelse",
        "perimeter": "Yttergrænse",
        "deviceHealth": "Enhedens tilstand",
        "custom": "Brugerdefineret"
      },
      "severity": {
        "info": "Info",
        "warning": "Advarsel",
        "critical": "Kritisk",
        "emergency": "Nødsituation"
      },
      "templates": {
        "activityDetected": {
          "title": "Aktivitet registreret",
          "description": "Bruges til bevægelses-, tilstedeværelses-, vibrations-, lyd- eller nærværsaktivitet."
        },
        "opened": {
          "title": "Dør/vindue åbnet",
          "description": "Bruges til døre, vinduer, åbninger og garageporte."
        },
        "leftOpen": {
          "title": "Efterladt åben",
          "description": "Giv besked, hvis en dør, et vindue eller en åbning forbliver aktiv et stykke tid."
        },
        "waterLeak": {
          "title": "Vandlækage",
          "description": "Kritisk advarsel for lækage- eller fugtsensorer."
        },
        "smokeFire": {
          "title": "Røg / brand",
          "description": "Nødadvarsel for røg- eller varmesensorer."
        },
        "coGas": {
          "title": "CO / gas",
          "description": "Nødadvarsel for kulilte- eller gassensorer."
        },
        "tamperDetected": {
          "title": "Sabotage registreret",
          "description": "Kritisk advarsel for sabotage- eller problemsensorer."
        },
        "batteryLow": {
          "title": "Lavt batteri",
          "description": "Vedligeholdelsesadvarsel for batteri- eller problemsensorer."
        },
        "sensorUnavailable": {
          "title": "Sensor utilgængelig",
          "description": "Advar, hvis en Home Assistant binary sensor forbliver utilgængelig."
        },
        "sensorSilent": {
          "title": "Sensor tavs for længe",
          "description": "Advar, hvis en administreret sensor eller binary sensor ikke har rapporteret i for lang tid."
        },
        "customBinary": {
          "title": "Brugerdefineret advarsel fra Home Assistant binary sensor",
          "description": "Opret en brugerdefineret advarsel til administrerede sensorer eller binary_sensor-entiteter."
        }
      },
      "triggers": {
        "becomesActive": "Sensoren bliver aktiv",
        "staysActive": "Sensoren forbliver aktiv et stykke tid",
        "becomesInactive": "Sensoren bliver inaktiv",
        "anyChange": "Sensoren skifter tilstand",
        "unavailableFor": "Sensoren er utilgængelig",
        "noActivityFor": "Sensoren har ikke rapporteret et stykke tid"
      },
      "durations": {
        "immediately": "Med det samme",
        "seconds30": "30 sekunder",
        "minute1": "1 minut",
        "minutes5": "5 minutter",
        "minutes10": "10 minutter",
        "minutes30": "30 minutter",
        "hour1": "1 time",
        "hours24": "24 timer",
        "custom": "Brugerdefineret"
      },
      "summary": {
        "selectedSensor": "Valgt sensor",
        "selectedSensors": "Valgte sensorer",
        "noSensorsSelected": "0 valgt",
        "noTargetsSelected": "Ingen mål valgt",
        "oneSensor": "1 sensor",
        "sensorCount": "{{count}} sensorer",
        "sensorCount_one": "{{count}} sensor",
        "targetCount": "{{count}} mål",
        "targetCount_one": "{{count}} mål",
        "zoneCount": "{{count}} zoner",
        "zoneCount_one": "{{count}} zone",
        "default": "{{sensor}} giver besked til {{targets}}, når der registreres aktivitet.",
        "activity": "{{sensor}} giver besked til {{targets}}, når der registreres aktivitet.",
        "opened": "{{sensor}} giver besked til {{targets}}, når den åbnes.",
        "leftOpen": "{{sensor}} giver besked til {{targets}}, hvis den forbliver åben i {{duration}}.",
        "safety": "{{sensor}} giver besked til {{targets}}, når en sikkerhedstilstand registreres.",
        "deviceHealth": "{{sensor}} giver besked til {{targets}}, når enheden kræver opmærksomhed.",
        "unavailable": "{{sensor}} giver besked til {{targets}}, hvis den forbliver utilgængelig.",
        "silent": "{{sensor}} giver besked til {{targets}}, hvis den ikke har rapporteret i {{duration}}.",
        "custom": "{{sensor}} giver besked til {{targets}} ved den valgte udløser.",
        "binarySensorWithSeverity": "{{sensors}} binary sensorer -> {{targets}} mål · {{severity}}",
        "managedSensorWithSeverity": "{{sensors}} administrerede sensorer -> {{targets}} mål · {{severity}}",
        "zoneWithSeverity": "{{sensors}} zoner -> {{targets}} mål · {{severity}}"
      },
      "conditions": {
        "always": "Altid",
        "disarmedOnly": "Kun når frakoblet",
        "armedOnly": "Kun når tilkoblet",
        "selectedStates": "Valgte alarmtilstande"
      },
      "discovery": {
        "recommended": "Anbefalede Home Assistant-sensorer",
        "rubiseManaged": "RUBISE-administrerede sensorer",
        "sourceManaged": "RF Bridge / MQTT-sensorer",
        "otherBinary": "Andre Home Assistant binary sensors",
        "usesDevicesDiscovery": "Kandidatopdagelsen genbruger datamodellen fra visningen Enheder.",
        "custom": "Brugerdefineret",
        "recommendedManaged": "Anbefalede administrerede sensorer",
        "recommendedBinary": "Anbefalede binary sensors",
        "securityBinary": "Sikkerheds-binary sensors",
        "deviceHealthBinary": "Enhedstilstands-binary sensors",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "HA-entitet"
      },
      "help": {
        "numericThresholds": "Til temperatur, fugtighed, CO2 eller andre numeriske tærskler skal du først oprette en Home Assistant-tærskel eller skabelon-binary_sensor og derefter tilføje den her.",
        "binaryOnly": "Home Assistant-entitetsmål er i denne omgang begrænset til binary_sensor, men advarsler fra Home Assistant binary sensors kan også overvåge administrerede RUBISE-sensorer direkte.",
        "canAlsoTriggerAlarm": "Dette tilføjer kun underretninger. Hvis en administreret sensor også bruges i Zoner, kan den stadig udløse alarmen, når den er tilkoblet.",
        "numericSensorsUnsupported": "Numeriske sensorer understøttes endnu ikke til advarsler fra Home Assistant binary sensors.",
        "safetyBinarySensor": "Sikkerhedssensorer bør normalt bruge alvorligheden kritisk eller nødsituation.",
        "severityBehavior": "Alvorligheden styrer den underretningsadfærd, som de valgte mål bruger.",
        "notificationOnly": "Sensoradvarsler sender kun underretninger og hændelser. De udløser ikke alarmen.",
        "rulesIntro": "Sensoradvarsler giver valgte mål besked, når sensorer eller zoner bliver aktive. De virker, også når alarmen er frakoblet, og udløser aldrig alarmen.",
        "recentAlerts": "Seneste udløsninger af Sensoradvarsler vises her. Du tilføjer ikke advarsler manuelt fra denne fane."
      },
      "sourceTypes": {
        "sensorRule": "Sensorregel",
        "zoneRule": "Zoneregel",
        "binaryRule": "Regel for binary sensor",
        "managedSensors": "Administrerede sensorer",
        "zones": "Zoner",
        "homeAssistantBinarySensors": "Home Assistant binære sensorer"
      },
      "schedule": {
        "always": "Altid aktiv",
        "scheduled": "Planlagt",
        "disabled": "Deaktiveret",
        "from": "Aktiv fra",
        "to": "Aktiv indtil",
        "timezone": "Tidsplanens tid",
        "scheduledRange": "Planlagt {{start}}-{{end}}",
        "overnightHelp": "Intervaller over natten understøttes. For eksempel starter 22:00 til 06:00 på den valgte dag og fortsætter ind i næste morgen."
      },
      "zonePicker": {
        "title": "Vælg zoner",
        "subtitle": "Zoneregler dækker automatisk de sensorer, der i øjeblikket er tildelt hver valgt zone.",
        "sensorCount": "{{count}} sensorer",
        "sensorCount_one": "{{count}} sensor",
        "emptyWarning": "Denne zone har ingen tildelte sensorer.",
        "emptyBadge": "Tom zone"
      },
      "preview": {
        "willNotify": "Giver besked til:"
      },
      "empty": {
        "noSensors": "Ingen sensorer fundet",
        "noRulesTitle": "Ingen regler for Sensoradvarsler endnu",
        "noRulesBody": "Opret advarsler for bevægelse, døre, lækager, røg, batteri, sabotage eller utilgængelige sensorer. Sensoradvarsler sender underretninger, selv når alarmen er frakoblet.",
        "noRules": "Ingen regler for advarsler fra Home Assistant binary sensors er konfigureret. Tilføj en regel for at få underretninger fra valgte sensorer, selv når alarmen er frakoblet.",
        "noActiveAlerts": "Ingen seneste Sensoradvarsler.",
        "noRecentAlertsTitle": "Ingen seneste Sensoradvarsler.",
        "noRecentAlertsBody": "Når en regel for Sensoradvarsler udløses, vises den her med regel, sensor, alvorlighed, mål og tidspunkt."
      },
      "status": {
        "active": "aktiv",
        "critical": "kritisk",
        "acknowledged": "kvitteret"
      },
      "validation": {
        "ruleNameRequired": "Regelnavn er påkrævet",
        "selectSensor": "Vælg mindst én sensor",
        "selectZone": "Vælg mindst én zone",
        "selectEventType": "Vælg mindst én hændelsestype",
        "selectTarget": "Vælg mindst ét underretningsmål",
        "invalidSchedule": "Ret tidsplanens tidsinterval.",
        "invalidCooldown": "Indtast en ventetid fra 0 til 86400 sekunder."
      },
      "description": "Send underretninger fra valgte sensorer, selv når alarmen er frakoblet.",
      "saved": "Sensoradvarsel gemt.",
      "alertSent": "Testadvarsel sendt.",
      "confirmDelete": "Slette denne regel for sensoradvarsler?",
      "sections": {
        "managed": "Administrerede sensorer",
        "binary": "Home Assistant binære sensorer"
      },
      "sources": {
        "managed": "Administrerede sensorer",
        "managedShort": "Administreret",
        "binary": "Home Assistant binære sensorer",
        "binaryShort": "HA binær",
        "zone": "Zoner",
        "zoneShort": "Zone"
      },
      "cooldowns": {
        "none": "Ingen ventetid"
      },
      "alertOnly": {
        "label": "Tilstand kun med advarsler",
        "badge": "Kun advarsel",
        "help": "Flyt valgte administrerede sensorer til en zone, der kun giver advarsler og ikke udløser. De kan sende underretninger fra Sensoradvarsler, men udløser ikke hovedalarmen fra den zone.",
        "zoneName": "Sensorer kun med advarsler",
        "unassignWhenUnchecked": "Når markeringen er fjernet, kan RUBISE fjerne de valgte administrerede sensorer fra zonen kun med advarsler og lade dem være ikke-tildelte.",
        "confirmTitle": "Flytte sensorer til kun advarsler?",
        "confirmMessage": "Nogle valgte sensorer er tildelt alarmzoner. Hvis de flyttes til kun advarsler, fjernes de fra disse zoner.",
        "confirmMove": "Flyt til kun advarsler",
        "secondaryHelp": "Brug dette til sensorer, du vil overvåge uden at gøre dem til alarmudløsere."
      },
      "settings": {
        "description": "Disse standarder bruges, når nye regler for Sensoradvarsler ikke angiver egne mål, alvorlighed eller ventetid. Tidsplaner bruger automatisk Home Assistant-tid. De påvirker ikke hovedalarmen.",
        "defaultGroupHelp": "Bruges, når en ny regel for Sensoradvarsler ikke vælger sit eget underretningsmål.",
        "defaultSeverity": "Standardalvorlighed",
        "defaultSeverityHelp": "Bruges af nye eller uspecificerede regler for Sensoradvarsler. Alvorligheden styrer, hvordan den eksisterende underretningsmotor leverer advarslen.",
        "defaultCooldown": "Standardventetid",
        "defaultCooldownHelp": "Hvor længe den samme regel og sensor skal vente, før den kan give besked igen.",
        "scheduleTimezoneHelp": "Bruges til planlagte vinduer for Sensoradvarsler, herunder intervaller over natten som 22:00 til 06:00.",
        "fireEventsHelp": "Udsend også hændelsen rubise_home_alarm_sensor_alert, når en Sensoradvarsel udløses. Dette er kun til Home Assistant-automatiseringer og logning; det udløser ikke alarmen. Alarmreaktioner, der er knyttet til en regel, kører, uanset om dette er slået til."
      },
      "sourceDescriptions": {
        "managed": "RUBISE-sensorer, der administreres af alarmsystemet. Bedst til døre, bevægelsessensorer, RF Bridge-sensorer og andre konfigurerede alarmsensorer.",
        "zone": "Overvåg alle administrerede sensorer, der er tildelt valgte zoner. Sensorer, der senere føjes til zonen, medtages automatisk.",
        "binary": "Sikkerheds- eller nærværssensorer fra Home Assistant, f.eks. røg-, gas-, lækage-, dør-, bevægelses-, vibrations- eller tilstedeværelsessensorer."
      },
      "selection": {
        "managedHelp": "Vælg en eller flere RUBISE-administrerede sensorer, der skal overvåges.",
        "zoneHelp": "Vælg en eller flere zoner. Reglen overvåger de sensorer, der i øjeblikket er tildelt disse zoner.",
        "zonesHelp": "Vælg en eller flere zoner. Reglen overvåger de sensorer, der i øjeblikket er tildelt disse zoner.",
        "binaryHelp": "Vælg en eller flere Home Assistant binary sensors, der skal overvåges.",
        "missingSaved": "Gemte sensorer, der kræver opmærksomhed",
        "missingSavedHelp": "Denne gemte sensor findes ikke længere i det aktuelle kandidatkatalog. Fjern markeringen for at fjerne referencen."
      },
      "scheduleDescriptions": {
        "always": "Denne regel kan give besked når som helst.",
        "scheduled": "Denne regel giver kun besked i de valgte tidsvinduer.",
        "disabled": "Reglen er gemt, men giver ikke besked, før den aktiveres igen."
      },
      "errors": {
        "invalid_source": "Vælg, hvad denne regel skal overvåge.",
        "notification_target_required": "Vælg et underretningsmål.",
        "unknown_notification_groups": "Én af de valgte underretningsgrupper findes ikke længere.",
        "unknown_notification_devices": "Én af de valgte underretningsenheder findes ikke længere.",
        "invalid_severity": "Vælg en gyldig alvorlighed.",
        "invalid_sensor_alert_severity": "Vælg en gyldig standardalvorlighed.",
        "invalid_schedule_mode": "Vælg en gyldig tidsplantilstand.",
        "invalid_schedule_window": "Ret tidsplanens tidsinterval.",
        "scheduled_windows_required": "Tilføj et tidsvindue, eller vælg Altid aktiv.",
        "invalid_schedule_time": "Brug gyldige tidspunkter i formatet TT:MM.",
        "invalid_schedule_day": "Vælg gyldige ugedage for tidsplanen.",
        "invalid_cooldown": "Indtast en ventetid fra 0 til 86400 sekunder.",
        "zones_required": "Vælg mindst én zone.",
        "sensors_required": "Vælg mindst én sensor.",
        "entities_required": "Vælg mindst én Home Assistant binary sensor.",
        "only_binary_sensor_supported": "Kun Home Assistant binary_sensor-entiteter kan bruges her.",
        "unknown_managed_sensors": "Én af de valgte administrerede sensorer findes ikke længere.",
        "rule_not_found": "Denne regel for Sensoradvarsler blev ikke fundet.",
        "duplicate_rule_id": "Der findes allerede en regel for Sensoradvarsler med dette ID.",
        "no_enabled_notification_targets": "Intet valgt underretningsmål er i øjeblikket aktiveret og klar.",
        "notification_delivery_failed": "Testen kunne ikke leveres til noget valgt underretningsmål.",
        "unknown_notification_users": "En af de valgte personer findes ikke længere."
      },
      "badges": {
        "info": "Info",
        "warning": "Advarsel",
        "critical": "Kritisk",
        "emergency": "Nødsituation"
      },
      "recent": {
        "clear": "Ryd seneste advarsler",
        "clearConfirmTitle": "Rydde seneste advarsler?",
        "clearConfirmBody": "Rydde feedet Seneste advarsler? Dette rydder kun feedet for Sensoradvarsler. Det sletter ikke alarmhistorik eller advarselsregler.",
        "clearSuccess": "Seneste advarsler ryddet.",
        "retentionTitle": "Feed med seneste advarsler",
        "retentionDescription": "Seneste advarsler er et let feed af udløsninger af Sensoradvarsler. Det hjælper med at verificere, hvilken regel der udløstes for nylig.",
        "retentionDays": "Behold seneste advarsler i",
        "retentionDaysHelp": "Antal dage, feedposter for Sensoradvarsler gemmes. Tilladt interval: 1 til 365.",
        "maxEntries": "Maksimalt antal seneste advarsler",
        "maxEntriesHelp": "Maksimalt antal poster i feedet for Sensoradvarsler, der skal beholdes. Tilladt interval: 10 til 1000.",
        "notAlarmHistory": "Dette feed er ikke alarmhistorikken eller revisionsloggen.",
        "invalidSettings": "Indtast værdier for opbevaring af seneste advarsler inden for det tilladte interval.",
        "timeToday": "I dag, {{time}}",
        "timeYesterday": "I går, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Aktiverede regler",
          "needs_attention": "Kræver opmærksomhed / manuel reparation",
          "temporarily_suspended": "Midlertidigt suspenderet",
          "user_disabled": "Deaktiveret af brugeren"
        },
        "badges": {
          "needsAttention": "Kræver opmærksomhed",
          "suspended": "Suspenderet"
        },
        "openDevices": "Åbn Enheder",
        "unknownDevice": "fjernet eller deaktiveret mål",
        "blockedBy": "Blokeret af afhængighed af underretningsenhed: {{devices}}",
        "descriptions": {
          "enabled": "Disse regler er beregnet til at køre og har ingen afhængighed af en fjernet enhed, der blokerer.",
          "user_disabled": "Disse regler blev deaktiveret af en administrator og aktiveres aldrig automatisk.",
          "needs_attention": "Gendannelse er ikke længere sikker eller mulig. Gennemgå og gem et gyldigt erstatningsmål, før du aktiverer reglen.",
          "temporarily_suspended": "Disse regler er slået til, men kan ikke sende noget lige nu. Hver regel viser, hvad den venter på."
        },
        "noPhone": "Ingen ville få besked. Slå en telefon til under Enheder, eller rediger reglen, og vælg, hvem der skal have besked."
      },
      "alertSentCount": "Testadvarslen blev accepteret af {{count}} mål.",
      "alertSentCount_one": "Testadvarslen blev accepteret af {{count}} mål.",
      "testPartial": "Testadvarslen blev accepteret af {{accepted}} mål; {{failed}} mål mislykkedes.",
      "testOutcomeUnknown": "Underretningsanmodningen fik timeout efter afsendelsen og er muligvis alligevel blevet leveret.",
      "testNotSent": "Testen blev ikke sendt. Denne regel kan ikke levere advarsler lige nu. Kontrollér, at reglen og Sensoradvarsler er slået til.",
      "testWouldNotFireNow": "Testen blev sendt. En rigtig advarsel ville ikke blive udløst lige nu på grund af denne regels tidsplan eller tilstandsfilter.",
      "cameraChannels": "Detekteringskanaler for denne advarsel",
      "deviceRules": {
        "help": "Regler oprettet af administrerede enheder, f.eks. et ESPHome-alarmpanel. Rediger dem her eller på enheden.",
        "status": "Status",
        "empty": "Ingen enhedsregler endnu. Administrerede enheder, der opretter deres egne advarselsregler, viser dem her."
      },
      "reactions": {
        "runs": "Kører: {{reactions}}"
      }
    },
    "devices": {
      "title": "Enheder",
      "mobileDevices": "Mobile enheder",
      "manualAddedDevices": "Manuelt tilføjede enheder",
      "customEventTargets": "Mål for brugerdefinerede hændelser",
      "alarmInputs": "Alarminput - binary sensors",
      "alarmInputsTab": "Alarminput",
      "actionTargets": {
        "title": "Alarmhandlinger",
        "description": "Tilslut lys, kontakter, knapper, scripts, scener, sirener og andre styrbare entiteter, så Opskrifter kan reagere, når alarmen skifter tilstand.",
        "sections": {
          "connected": "Tilsluttede handlingsenheder",
          "available": "Tilgængelige handlingsenheder",
          "manual": "Manuel handlingsenhed"
        },
        "actions": {
          "addAsActionDevice": "Tilføj som handlingsenhed",
          "useInRecipes": "Brug i Opskrifter",
          "addManualActionDevice": "Tilføj manuel handlingsenhed"
        }
      },
      "rfBridgeBinarySensors": "RF Bridge binary sensors",
      "manualInput": "Manuelt input",
      "registeredTargets": "Registrerede mål",
      "discoveredOutputEntities": "Fundne outputentiteter",
      "eventEntities": "Hændelsesentiteter",
      "managedDevices": "Administrerede enheder",
      "notes": {
        "mobileDevices": "Android- og iPhone-mål findes via Home Assistant mobile_app notify-tjenester. Hvis du åbner enten Enheder eller Underretninger, opdateres denne liste. Tilgængelighed er kun til information.",
        "manualNotify": "Tilføj notify-tjenester, der ikke opdages automatisk. Brug tjenestenavnet, som det vises i HA, f.eks. notify.mobile_app_phone eller mobile_app_phone.",
        "customEventTargets": "Mål for brugerdefinerede hændelser kan vælges overalt, hvor et telefonmål kan vælges, men leveringen udløser en Home Assistant-hændelse i stedet for en push-underretning.",
        "rfBridgeBinarySensors": "Disse sensorer administreres af RF Bridge og spores automatisk. Brug Bind som input for at tilføje en entitetsbinding til tilstandsændringer i realtid.",
        "manualInput": "Tilføj en vilkårlig HA-entitet som alarminput - nyttigt til entiteter, der ikke opdages automatisk, virtuelle sensorer eller brugerdefinerede integrationer.",
        "registeredTargets": "Disse mål er tilgængelige i Alarmhandlinger og Tidsplaner. Tilføj brugerdefinerede mål til entiteter, der ikke opdages automatisk.",
        "discoveredOutputs": "Automatisk fundne lys, kontakter og andre styrbare entiteter.",
        "eventEntities": "Hændelsesentiteter udløses ved fysiske handlinger som tryk på knapper og ringning på dørklokker. Deres tilstand er altid et tidsstempel; enhver tilstandsændring betyder, at der er sket en hændelse. Tilføj dem som en sensorkilde nedenfor for at føre hændelserne ind i alarmpipelinen."
      },
      "empty": {
        "noMobileDevices": "Ingen mobilapp-underretningsenheder fundet endnu.",
        "noManualDevices": "Ingen manuelle underretningsenheder tilføjet.",
        "noCustomEventTargets": "Ingen underretningsmål for brugerdefinerede hændelser tilføjet.",
        "noBinarySensors": "Ingen kompatible binary sensors fundet.",
        "noRegisteredTargets": "Ingen registrerede mål endnu. Registrer entiteter nedenfor, eller tilføj brugerdefinerede.",
        "noOutputEntities": "Ingen outputentiteter fundet.",
        "noEventEntities": "Ingen hændelsesentiteter fundet via opdagelse.",
        "noConnectedEventSources": "Ingen hændelseskilder tilsluttet endnu. Tilføj en fra listen nedenfor."
      },
      "actions": {
        "bindAsInput": "Bind som input",
        "scanning": "Scanner...",
        "refreshMobileDevices": "Find underretningsmål",
        "manualNotifyDevice": "Manuel notify-enhed",
        "customEventTarget": "Brugerdefineret hændelsesmål",
        "addAlarmInput": "Tilføj alarminput",
        "customTarget": "Brugerdefineret mål",
        "customEvent": "Brugerdefineret hændelse",
        "registerAsTarget": "Registrer som mål",
        "addAsSensorSource": "Tilføj som sensorkilde",
        "addCustomEventEntity": "Tilføj brugerdefineret hændelsesentitet"
      },
      "labels": {
        "customEvent": "Brugerdefineret hændelse",
        "registered": "Registreret",
        "sensorSourceActive": "Sensorkilde aktiv"
      },
      "intro": {
        "title": "Tilslut enheder",
        "body": "Tilslut Home Assistant-entiteter til RUBISE Home Alarm. Enheder hjælper dig med at finde og tilføje entiteter; langsigtet administration sker under Sensorer, Opskrifter og Underretninger."
      },
      "tabs": {
        "alarmSensors": "Alarmsensorer",
        "alarmActions": "Alarmhandlinger",
        "eventSources": "Hændelseskilder",
        "notificationDevices": "Underretningsenheder",
        "lifecycle": "Livscyklus"
      },
      "alarmSensors": {
        "title": "Alarmsensorer",
        "description": "Tilslut Home Assistant binary sensors, som døre, vinduer, bevægelsessensorer, røgsensorer og lækagesensorer, så de kan udløse alarmen.",
        "recommendedDescription": "Anbefalede eksterne Home Assistant binary sensors er normalt de bedste kandidater til at blive tilføjet som alarmsensorer.",
        "rubiseEntitiesDescription": "Disse binary sensors oprettes af RUBISE Home Alarm for at give synlighed i Home Assistant. De er normalt allerede forbundet via deres kildesystem og behøver ikke at blive føjet tilbage som alarmsensorer.",
        "sourceManagedDescription": "Disse entiteter kommer fra MQTT- eller RF Bridge-kilder, som RUBISE Home Alarm allerede kan administrere via fanerne Sensorer, MQTT-styring eller RF Bridge. De er skjult her som standard for at undgå dublerede bindinger.",
        "otherDescription": "Andre binary sensors kan stadig være brugbare, men deres enhedsklasse er ikke en af de almindelige typer alarmsensorer. Kontrollér entitetens tilstand, før du tilføjer.",
        "manualDescription": "Tilføj en vilkårlig Home Assistant binary_sensor som alarminput, hvis den ikke blev fundet automatisk. Brug entitets-ID'et nøjagtigt som vist i Home Assistant.",
        "sections": {
          "connected": "Tilsluttede alarmsensorer",
          "recommended": "Anbefalede Home Assistant-sensorer",
          "rubiseEntities": "RUBISE Home Alarm-entiteter",
          "sourceManaged": "Binary sensors administreret af kilden",
          "mqttBinary": "Binære MQTT-sensorer",
          "rfBridgeBinary": "Binære RF Bridge-sensorer",
          "other": "Andre binary sensors",
          "manual": "Manuel alarmsensor"
        },
        "empty": {
          "noConnected": "Ingen tilsluttede Home Assistant-alarmsensorer endnu.",
          "noRecommended": "Ingen anbefalede eksterne binary sensors fundet.",
          "noOther": "Ingen andre binary sensors fundet."
        },
        "actions": {
          "addAsAlarmSensor": "Tilføj som alarmsensor",
          "manageInSensors": "Administrer under Sensorer",
          "viewInSensors": "Vis under Sensorer",
          "alreadyRepresented": "Allerede repræsenteret",
          "addManualAlarmSensor": "Tilføj manuel alarmsensor",
          "manageInMqttManager": "Administrer i MQTT-styring",
          "manageInRfBridge": "Administrer i RF Bridge"
        },
        "typesHelp": "Hvad betyder disse typer?"
      },
      "eventSources": {
        "title": "Hændelseskilder",
        "description": "Tilslut Home Assistant-hændelsesentiteter, som knapper, dørklokker, fjernbetjeninger eller engangshandlinger, så deres hændelser kan omdannes til alarmsensoraktivitet.",
        "help": "Hændelseskilder opfører sig ikke som almindelige åben/lukket-sensorer. De udløses, når en hændelse indtræffer, og vender derefter tilbage til at vente på den næste hændelse.",
        "sections": {
          "connected": "Tilsluttede hændelseskilder",
          "available": "Tilgængelige hændelseskilder",
          "manual": "Manuel hændelseskilde"
        },
        "actions": {
          "addEventSource": "Tilføj hændelseskilde",
          "manageNormalization": "Administrer normalisering",
          "addManualEventSource": "Tilføj manuel hændelseskilde"
        },
        "lastLabel": "seneste",
        "typesLabel": "typer"
      },
      "notificationDevices": {
        "title": "Underretningsenheder",
        "description": "Administrer mål for Companion-appen, HTML5-browserpush, notify-entiteter, ældre tjenester og hændelsesudgange.",
        "help": "Find underretningsmål i Home Assistant, og gennemgå og aktivér dem derefter i RUBISE. Manuelle tjenester og hændelsesudgange er stadig tilgængelige til integrationer, der ikke kan opdages.",
        "sections": {
          "mobile": "Fundne underretningsmål",
          "manual": "Manuelle underretningstjenester",
          "customEvents": "Underretningsmål for brugerdefinerede hændelser"
        },
        "actions": {
          "configureInNotifications": "Konfigurer under Underretninger",
          "addManualNotifyService": "Tilføj manuel notify-tjeneste",
          "addCustomEventTarget": "Tilføj mål for brugerdefineret hændelse",
          "removeFromRubise": "Fjern fra RUBISE",
          "restore": "Gendan",
          "deletePermanently": "Slet permanent",
          "completeSetup": "Fuldfør opsætning",
          "manage": "Administrer",
          "editEventTarget": "Rediger hændelse"
        },
        "lifecycle": {
          "removedTitle": "Fjernede enheder",
          "removedDescription": "Udelukkede mål forbliver gemt, så opdagelse ikke kan tilføje dem igen. De er deaktiveret og frakoblet alle RUBISE-ruter.",
          "empty": "Ingen fjernede underretningsenheder.",
          "removedAt": "Fjernet: {{time}}",
          "stableId": "Stabilt ID: {{id}}",
          "notAvailable": "Ikke tilgængelig",
          "feedback": {
            "removed": "Enheden blev fjernet fra RUBISE, og {{count}} aktive referencer blev frakoblet. Sikre ruter blev gemt til gendannelse.",
            "removed_one": "Enheden blev fjernet fra RUBISE, og {{count}} aktiv reference blev frakoblet. Sikre ruter blev gemt til gendannelse.",
            "restored": "Enheden blev gendannet som deaktiveret. {{restored}} sikre ruter blev gendannet; {{conflicts}} konflikter og {{manual}} manuelle afhængigheder skal stadig gennemgås.",
            "purged": "Enhedens konfiguration blev slettet permanent. Leveringshistorikken er stadig tilgængelig. Suspenderede regler, der afhang af den, kræver nu manuel reparation.",
            "restoredStillOff": "Enheden er gendannet, men stadig slået fra, så den modtager ikke noget endnu. Slå den til, når du er klar.",
            "turnOn": "Slå til"
          },
          "dialog": {
            "title": "Fjerne underretningsenheden fra RUBISE?",
            "detach": "Målet deaktiveres og frakobles alle RUBISE-underretningsruter.",
            "discovery": "Opdagelse husker udelukkelsen og tilføjer eller aktiverer ikke dette mål igen.",
            "homeAssistant": "Den underliggende Home Assistant-entitet, -enhed, -tjeneste eller HTML5-browserregistrering slettes ikke.",
            "restore": "Du kan gendanne den senere, men den vender tilbage som deaktiveret og uden ruter."
          },
          "purgeDialog": {
            "title": "Slette denne fjernede enhed permanent?",
            "warning": "Dette sletter permanent RUBISE-enhedens konfiguration, gemte præferencer og enhedsspecifikke tilsidesættelser af beskedskabeloner. Det kan ikke gendannes.",
            "history": "Den eksisterende leveringshistorik for underretninger bevares.",
            "homeAssistant": "Den underliggende Home Assistant-entitet, -enhed, -tjeneste eller HTML5-browserregistrering slettes ikke.",
            "suppression": "For mål, der er fundet af Home Assistant, beholder RUBISE kun en skjult undertrykkelsesmarkør, så opdagelse ikke kan genskabe enheden."
          },
          "restoreDialog": {
            "title": "Gendanne denne underretningsenhed til RUBISE?",
            "manual": "Betroet myndighed uden PIN, myndighed til Hurtigtilkobling og tilbagekaldte runtime-handlinger gendannes aldrig automatisk.",
            "disabled": "Enheden vender tilbage som deaktiveret. Ruter kan blive gendannet, men leveringen genoptages ikke, før en administrator aktiverer enheden."
          },
          "preview": {
            "manual": "Manuel genbekræftelse eller permanent tilbagekaldt tilstand",
            "routeCount": "{{count}} sikre rutebindinger kan automatisk frakobles eller gendannes.",
            "routeCount_one": "{{count}} sikker rutebinding kan automatisk frakobles eller gendannes.",
            "sensorAlerts": "{{count}} regler for Sensoradvarsler kan blive suspenderet eller genoptaget afhængigt af brugbare aktiverede mål.",
            "sensorAlerts_one": "{{count}} regel for Sensoradvarsler kan blive suspenderet eller genoptaget afhængigt af brugbare aktiverede mål.",
            "conflicts": "{{count}} ruter kan ikke gendannes automatisk, fordi deres ejer blev redigeret eller slettet.",
            "conflicts_one": "{{count}} rute kan ikke gendannes automatisk, fordi dens ejer blev redigeret eller slettet.",
            "automatic": "Rutændringer, der er sikre for afhængigheder"
          }
        },
        "html5": {
          "status": {
            "available": "Tilgængelig",
            "entityMissing": "Entitet mangler",
            "disabled": "Deaktiveret",
            "unknown": "Status ukendt",
            "pendingReload": "Genindlæsning i gang",
            "subscriptionExpired": "Abonnement udløbet",
            "registrationRemoved": "Registrering fjernet",
            "replacementAvailable": "Erstatning tilgængelig",
            "temporarilyUnavailable": "Midlertidigt utilgængelig"
          },
          "actions": {
            "sendTest": "Send test",
            "addTarget": "Tilføj mål",
            "useReplacement": "Brug erstatning",
            "registrationReady": "Jeg har registreret denne browser",
            "repair": "Reparér",
            "recheck": "Kontrollér igen",
            "reload": "Genindlæs integration"
          },
          "candidates": {
            "available": "Tilgængelig til tilføjelse",
            "title": "Nye browserregistreringer",
            "description": "Disse HTML5-endepunkter er synlige i Home Assistant, men er ikke konfigureret i RUBISE. Gennemgå browsernavnet, før du tilføjer et; RUBISE gætter aldrig ejerskab ud fra navnet."
          },
          "repair": {
            "manualPath": "Manuel sti: {{path}}.",
            "chooseReplacement": "Vælg en erstatning",
            "title": "Reparér browserpush-mål",
            "endpoint": "Nyligt fundet HTML5-endepunkt",
            "stepRegister": "Tillad underretninger, og registrer HTML5-browserpush igen.",
            "stepOpen": "Åbn Home Assistant i den browser, der skal modtage underretninger.",
            "stepRecheck": "Vend tilbage hertil, og vælg Kontrollér igen. Hvis et nyt endepunkt vises, så erstat det gemte endepunkt nedenfor.",
            "preserveReferences": "Erstatningen ændrer kun Home Assistant-endepunktet. Det stabile RUBISE-mål-ID og alle eksisterende referencer bevares.",
            "stepsTitle": "Trin til gendannelse"
          },
          "lastFailure": "Seneste afsendelsesfejl: {{time}}",
          "feedback": {
            "rechecked": "Driftsstatus kontrolleret igen.",
            "reloaded": "HTML5 Push Notifications genindlæst, og driftsstatus kontrolleret igen.",
            "reloadUnavailable": "Automatisk genindlæsning var ikke tilgængelig. Åbn {{path}}, genindlæs den, og kontrollér derefter igen.",
            "testAccepted": "Home Assistant accepterede testanmodningen. Det beviser ikke, at browseren viste den.",
            "testConfirmed": "Browseren bekræftede modtagelsen af testunderretningen.",
            "testUnconfirmed": "Home Assistants push-udbyder accepterede testen, men RUBISE modtog ingen bekræftelse fra browseren inden for 3 sekunder. Kontrollér tilladelser til underretninger i browser og operativsystem, webstedsdata og service worker samt HTTPS- og WebSocket-håndtering i reverse proxy'en.",
            "registrationReady": "Browserregistrering noteret. Genindlæs HTML5 Push Notifications, og kontrollér derefter igen for det nye endepunkt.",
            "replaced": "Erstatning gemt. Eksisterende grupper, regler og skabeloner refererer stadig til det samme RUBISE-mål."
          },
          "reason": {
            "available": "Home Assistant eksponerer i øjeblikket dette browserpush-mål.",
            "entityMissing": "Den gemte Home Assistant-underretningsentitet er ikke indlæst i øjeblikket.",
            "registrationRemoved": "Den tidligere browserregistrering findes ikke længere i Home Assistant.",
            "disabled": "Denne underretningsentitet er deaktiveret i Home Assistants entitetsregister.",
            "unknown": "RUBISE kunne ikke afgøre dette måls aktuelle driftstilstand.",
            "pendingReload": "RUBISE bad Home Assistant om at genindlæse HTML5 Push Notifications og venter på afstemning.",
            "temporarilyUnavailable": "Det gemte mål er midlertidigt utilgængeligt. Dets konfiguration og referencer bevares.",
            "replacementAvailable": "En ny ukonfigureret browserregistrering er tilgængelig. Gennemgå den, før du erstatter det gemte endepunkt.",
            "subscriptionExpired": "Browserabonnementet afviste en afsendelse som udløbet. Registrer browserpush igen, og erstat derefter dette mål med det nye endepunkt."
          },
          "manualPath": "Indstillinger > Enheder og tjenester > HTML5 Push Notifications"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "Personlig",
            "notification_only": "Kun underretninger",
            "shared_alarm_interface": "Alarmpanel"
          },
          "configured": "konfigureret",
          "notConfigured": "ikke konfigureret",
          "summary": "{{profile}} · sikre handlinger: {{status}}",
          "configure": "Konfigurer i Legitimationsstyring"
        },
        "setup": {
          "assignedUser": "Tildelt RUBISE-bruger",
          "usageProfile": "Profil for enhedsbrug",
          "pinFallback": "Tillad RUBISE PIN som reserve",
          "testSeverity": "Testens alvorlighed",
          "sendTest": "Send test",
          "browserPush": "Browserpush",
          "unassigned": "Ikke tildelt",
          "total": "Mål i alt",
          "delivery": "Modtag RUBISE-advarsler på denne enhed",
          "companionDevices": "Companion-appenheder",
          "testTitle": "Test underretningsmål",
          "otherServices": "Andre underretningstjenester",
          "companionSecurity": "Sikkerhed for personlig Companion",
          "secureApproval": "Tillad sikker enhedsgodkendelse",
          "title": "Konfigurer underretningsmål",
          "noBrowserPush": "Ingen browserpush-mål er konfigureret.",
          "deliveryHelp": "Når det er aktiveret, sender RUBISE alarm- og systembeskeder til denne enhed. Hvis du slår det fra, sættes advarsler på pause uden at slette opsætningen.",
          "securityHelp": "Godkendelse af beskyttede handlinger er sikkerhedsfølsom og gemmes med det samme via Legitimationsstyring med kontrol af administrator og Konfigurationslås.",
          "effectiveMode": "Effektiv tilstand",
          "addTarget": "Tilføj mål",
          "transport": "Transport",
          "useDeviceDefault": "Brug enhedens standard",
          "readiness": "Opsætningens beredskab",
          "overrideApplied": "Lydstyrketilsidesættelse anvendt",
          "receipt": "Kvitteringsstatus",
          "testConfirmed": "Målet bekræftede modtagelsen af testunderretningen.",
          "testAccepted": "Home Assistant accepterede testen. Kontrollér destinationen for at bekræfte, at den blev vist.",
          "testKind": "Testtype",
          "testActionable": "Handlingsknapper",
          "testPlain": "Almindelig underretning",
          "testPlainHelp": "Tester grundlæggende levering uden handlingsknapper.",
          "testActionableHelp": "Sender en harmløs knap, Åbn RUBISE. Den tilkobler, frakobler, kvitterer eller afslutter ikke noget.",
          "testUnconfirmed": "Home Assistant fuldførte afsendelsen, men RUBISE modtog ingen bekræftelse fra enheden. Kontrollér Companion-appens registrering af underretninger, tilladelser og push-diagnostik.",
          "essentials": "Det væsentlige",
          "appRegistration": "App-registrering",
          "appRegistrationHelp": "Vælg den afventende RUBISE App-registrering, der vises på den telefon, du sætter op.",
          "selectAppRegistration": "Vælg en app-registrering",
          "appRegistrationRequired": "Vælg den afventende RUBISE App-registrering til dette underretningsmål.",
          "saveAndVerify": "Gem og verificér",
          "appTitle": "Sæt RUBISE App op",
          "savingAndVerifying": "Gemmer og verificerer…",
          "advancedSecurity": "Politik for beskyttede handlinger",
          "readinessNotChecked": "Gem og verificér for at kontrollere denne enhed.",
          "saveFailed": "Opsætningen af Companion-appen kunne ikke gemmes.",
          "verifiedReady": "Opsætningen blev gemt, og denne enhed er klar.",
          "advanced": "Avancerede underretnings- og sikkerhedsindstillinger",
          "verifiedAttention": "Opsætningen blev gemt, men en eller flere kontroller af beredskab kræver opmærksomhed.",
          "userRequired": "Vælg en tildelt RUBISE-bruger til profilerne Personlig eller Delt alarmflade.",
          "deliveryReadinessHelp": "Verifikationen kontrollerer leveringen og kravene til den valgte brugsprofil.",
          "readinessHelp": "Hver kontrol skal bestå, før denne personlige enhed sikkert kan godkende beskyttede alarmhandlinger.",
          "savedVerificationFailed": "Opsætningen blev gemt, men beredskabet kunne ikke kontrolleres. Kontrollér forbindelsen, og prøv verifikationen igen.",
          "partialSave": "Companion-sikkerheden blev gemt, men underretningsindstillingerne blev ikke. Den gemte sikkerhedstilstand blev opdateret; gennemgå fejlen, og gem igen.",
          "reviewStep": "Gennemgang",
          "previous": "Tilbage",
          "next": "Næste",
          "identityStep": "Identitet",
          "alertsStep": "Advarsler og sikkerhed",
          "progressLabel": "Fremdrift i enhedsopsætning",
          "staleConflict": "Denne opsætning blev ændret et andet sted, mens du redigerede. Dit udkast er bevaret. Gennemgå disse felter, før du gemmer igen: {{fields}}"
        },
        "status": {
          "ready": "Klar",
          "setupRequired": "Opsætning påkrævet",
          "needsAttention": "Kræver opmærksomhed"
        },
        "summary": {
          "user": "Bruger: {{user}}",
          "profile": "Profil: {{profile}}",
          "delivery": "Levering: {{status}}",
          "secureActions": "Sikre handlinger: {{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "App-registreringer",
          "description": "Administrer de RUBISE App-installationer, der har oprettet forbindelse til denne Home Assistant-instans. Registreringsmyndighed er adskilt fra levering til underretningsmål.",
          "status": {
            "pending": "Afventer opsætning",
            "active": "Aktiv",
            "signed_out": "Logget ud",
            "disabled": "Deaktiveret",
            "revoked": "Tilbagekaldt"
          },
          "select": "Vælg {{name}}",
          "reportedName": "Rapporteret enhedsnavn: {{name}}",
          "platformVersion": "{{platform}} · app {{version}}",
          "lastSeen": "Sidst set: {{time}}",
          "stableId": "Registrerings-ID: {{id}}",
          "assignedUser": "Tildelt bruger: {{user}}",
          "linkedTarget": "Underretningsmål: {{target}}",
          "notLinked": "Ikke forbundet",
          "revokedAt": "Tilbagekaldt: {{time}}",
          "manageTarget": "Administrer mål",
          "rename": "Omdøb",
          "enable": "Aktivér igen",
          "disable": "Deaktivér",
          "revoke": "Tilbagekald",
          "selected": "{{count}} afventende registreringer valgt",
          "selected_one": "{{count}} afventende registrering valgt",
          "revokeSelected": "Tilbagekald valgte",
          "empty": "Ingen RUBISE App-registreringer har oprettet forbindelse endnu.",
          "revokedTitle": "Avanceret · Registreringshistorik",
          "revokedDescription": "Tilbagekaldte poster skjules fra den primære enhedsliste og ryddes automatisk efter den konfigurerede opbevaringsperiode.",
          "noRevoked": "Ingen registreringer er blevet tilbagekaldt.",
          "feedback": {
            "set_alias": "Registreringsnavn gemt.",
            "disable": "{{count}} registreringer deaktiveret.",
            "disable_one": "{{count}} registrering deaktiveret.",
            "enable": "{{count}} registreringer aktiveret igen.",
            "enable_one": "{{count}} registrering aktiveret igen.",
            "revoke": "{{count}} registreringer tilbagekaldt og frakoblet fra RUBISE.",
            "revoke_one": "{{count}} registrering tilbagekaldt og frakoblet fra RUBISE.",
            "reject_takeover": "Anmodning om kontoændring afvist.",
            "approve_takeover": "Kontoændring godkendt. Enheden skal fuldføre opsætningen igen.",
            "deny_role_request": "Rolleanmodning afvist. Den eksisterende godkendte rolle er uændret.",
            "approve_targetless_panel": "Alarmpanel godkendt. Underretningslevering forbliver ikke forbundet.",
            "sos_button_on": "SOS-knappen er slået til for denne telefon.",
            "sos_button_off": "SOS-knappen er slået fra for denne telefon."
          },
          "manageFailed": "Ændringen af app-registreringen kunne ikke gemmes.",
          "noTarget": "RUBISE kunne endnu ikke oprette et opsætningsmål til denne app-registrering. Hold appen forbundet, og prøv Fuldfør opsætning igen.",
          "renameTitle": "Omdøb app-registrering",
          "selectTargetTitle": "Vælg underretningsmål",
          "revokeTitle": "Tilbagekalde {{count}} app-registreringer?",
          "revokeTitle_one": "Tilbagekalde {{count}} app-registrering?",
          "alias": "Administratoralias",
          "aliasHelp": "Dette navn gemmes kun i RUBISE og overskrives ikke, når appen opretter forbindelse igen. Lad feltet stå tomt for at bruge det rapporterede enhedsnavn.",
          "selectTargetHelp": "Vælg Home Assistant-underretningsmålet for {{name}}.",
          "notificationTarget": "Underretningsmål",
          "revokeWarning": "Tilbagekaldelse er endelig. RUBISE-adgang, registrerede nøgler, tildelinger og afventende sikre godkendelser for de valgte registreringer fjernes.",
          "haRegistrationRemains": "RUBISE fjerner også denne telefons enhed og dens sensorer fra Home Assistant. Home Assistant Companion-enheder påvirkes ikke.",
          "confirmRevoke": "Tilbagekald registrering",
          "ready": "Klar",
          "setupRequired": "Opsætning påkrævet",
          "offline": "Offline",
          "needsAttention": "Kræver opmærksomhed",
          "advancedDiagnostics": "Avanceret diagnostik",
          "saveRetention": "Gem indstillinger for opbevaring",
          "haCleanup": "Ryd op i Home Assistant-appenheder",
          "haCleanupHelp": "Fjerner de enheder og sensorer, som gamle eller erstattede RUBISE app-logins har efterladt i Home Assistant. Home Assistant Companion-enheder berøres aldrig.",
          "haCleanupConfirm": "Fjerne {count} forældede RUBISE-appenheder fra Home Assistant? {names}",
          "haCleanupNone": "Ingen forældede RUBISE-appenheder i Home Assistant.",
          "haCleanupDone": "{count} forældede RUBISE-appenheder blev fjernet fra Home Assistant.",
          "signedOut": "Logget ud",
          "revocationReason": "Årsag: {{reason}}",
          "rejectTakeover": "Afvis anmodning",
          "historyPage": "Side {{page}} af {{pages}}",
          "notificationReady": "RUBISE-advarsler klar",
          "registrationHistory": "Registreringshistorik",
          "notificationPaused": "RUBISE-advarsler sat på pause",
          "approveTakeover": "Godkend kontoændring",
          "rejectTakeoverTitle": "Afvise denne kontoændring?",
          "lastTrustedActivity": "Seneste betroede aktivitet: {{time}}",
          "approveTakeoverTitle": "Godkende denne kontoændring?",
          "revokedRetention": "Opbevaring af tilbagekaldte poster (dage)",
          "inactiveExpiry": "Udløb for inaktiv registrering (dage)",
          "rejectTakeoverWarning": "Den anmodende konto får ingen myndighed. Den nuværende registrering og tildeling forbliver uændrede.",
          "retentionConfirm": "{{count}} registreringer har allerede overskredet {{days}} dages inaktivitet og tilbagekaldes med det samme. Anvende dette kortere udløb?",
          "retentionConfirm_one": "{{count}} registrering har allerede overskredet {{days}} dages inaktivitet og tilbagekaldes med det samme. Anvende dette kortere udløb?",
          "retentionHelp": "Afventende, aktive og udloggede enheder tilbagekaldes efter 1–365 inaktive dage. Deaktiverede enheder er undtaget. Detaljer om tilbagekaldte poster opbevares i 7–365 dage.",
          "approveTakeoverWarning": "Den tidligere tildeling og hver operationel enhedsnøgle fjernes. Den nye Home Assistant-konto skal fuldføre opsætningen, før den får nogen RUBISE-myndighed.",
          "orphanedTransport": "Den erstattede Home Assistant mobile-app-transport kunne ikke slettes automatisk. Den har ingen RUBISE-myndighed; fjern den gamle Home Assistant-enhedspost under vedligeholdelse.",
          "takeoverPending": "En ny forbindelse fra en anden Home Assistant-bruger blev verificeret af denne enhed {{time}}. Ingen myndighed blev overført. Gennemgå kontoen, og tilbagekald denne registrering, hvis ændringen ikke var forventet.",
          "denyRoleRequest": "Afvis rolleanmodning",
          "effectiveRole": "Godkendt rolle: {{role}}",
          "approveWithoutNotifications": "Godkend uden underretninger",
          "roleRequestPending": "Anmodet rolle: {{role}}. Alarmkontroller er sat på pause, indtil denne anmodning er afklaret i enhedsopsætningen.",
          "denyRoleConfirm": "Afvise anmodningen om {{role}}? Den nuværende godkendte rolle og enhedsregistreringen bevares.",
          "disabled": "Deaktiveret",
          "manageRegistration": "Administrer registrering",
          "sosButton": {
            "title": "SOS-knap",
            "confirm": "Denne telefon viser en SOS-knap. Hold den nede for at udløse en nødsituation. Ingen PIN er nødvendig.",
            "limit": "Kun personlige telefoner i denne version.",
            "hiddenUntilOn": "Indtil SOS er slået til, forbliver knappen skjult."
          },
          "notifyNameConflict": "Denne RUBISE-registrering og en anden app på den samme telefon, normalt Home Assistant Companion, deler Home Assistant notify-navnet {{service}}. Automatiseringer, der bruger det, kan nå den forkerte app. Tilbagekald denne registrering, hvis RUBISE-appen ikke længere er installeret, eller åbn RUBISE-appen, så den registrerer sig under sit eget navn.",
          "replacedTargetOff": "Denne telefon havde overtaget underretninger fra {{name}}, som stadig ikke modtager nogen advarsler.",
          "bringBackReplaced": "Bring {{name}} tilbage"
        },
        "readinessChecks": {
          "target_active": {
            "label": "Enheden er aktiv",
            "help": "Gendan denne enhed, hvis den blev fjernet fra RUBISE."
          },
          "target_available": {
            "label": "Home Assistant kan nå appen",
            "help": "Åbn appen, og kontrollér dens registrering og tilladelser for Home Assistant-underretninger."
          },
          "user_assigned": {
            "label": "En RUBISE-bruger er tildelt",
            "help": "Vælg den person, der ejer eller bruger denne enhed."
          },
          "personal_profile": {
            "label": "Personlig profil er valgt",
            "help": "Sikker enhedsgodkendelse kræver den personlige profil."
          },
          "target_enabled": {
            "label": "RUBISE-advarsler er aktiveret",
            "help": "Slå Modtag RUBISE-advarsler til på denne enhed, og gem derefter igen."
          },
          "secure_action_enabled": {
            "label": "Sikker enhedsgodkendelse er aktiveret",
            "help": "Aktivér sikker enhedsgodkendelse til beskyttede alarmhandlinger."
          },
          "capability_supported": {
            "label": "Godkendte handlinger understøttes",
            "help": "Opdater eller registrer RUBISE-appen igen, så Home Assistant rapporterer understøttelse af godkendte handlinger."
          },
          "restore_reconciled": {
            "label": "Gendannet sikkerhedstilstand er afstemt",
            "help": "Gennemgå og gem enhedstildelingen efter gendannelse af en sikkerhedskopi."
          },
          "user_access": {
            "label": "Den tildelte bruger har i øjeblikket adgang",
            "help": "Gennemgå brugerens adgangstidsplan og tilladelser."
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Dør / låge",
          "description": "Rapporterer, om en dør, en låge eller en lignende kontaktsensor er åben eller lukket. Udløser normalt alarmen, når den bliver åben."
        },
        "window": {
          "label": "Vindue",
          "description": "Rapporterer, om en vinduekontaktsensor er åben eller lukket. Udløser normalt alarmen, når den bliver åben."
        },
        "opening": {
          "label": "Åbning",
          "description": "Rapporterer, om en dør, et vindue, en luge eller en lignende åbning er åben eller lukket."
        },
        "motion": {
          "label": "Bevægelse",
          "description": "Rapporterer bevægelse. Udløser normalt alarmen, når bevægelse bliver aktiv."
        },
        "occupancy": {
          "label": "Tilstedeværelse",
          "description": "Rapporterer nærvær eller tilstedeværelse. Udløser normalt alarmen, når nærvær bliver aktivt."
        },
        "vibration": {
          "label": "Vibration",
          "description": "Rapporterer rystelser, sabotage, stød eller bevægelse på en beskyttet genstand."
        },
        "smoke": {
          "label": "Røg",
          "description": "Rapporterer røgdetektering. Bruges normalt til sikkerhedsadvarsler og hasteunderretninger."
        },
        "moisture": {
          "label": "Fugt / vandlækage",
          "description": "Rapporterer detektering af vand eller fugt. Bruges normalt til sikkerhedsadvarsler eller automatiseringsreaktioner."
        },
        "gas": {
          "label": "Gas",
          "description": "Rapporterer detektering af farlig gas. Bruges normalt til sikkerhedsadvarsler og hasteunderretninger."
        },
        "carbonMonoxide": {
          "label": "Kulilte",
          "description": "Rapporterer detektering af kulilte. Bruges normalt til sikkerhedsadvarsler og hasteunderretninger."
        },
        "tamper": {
          "label": "Sabotage",
          "description": "Rapporterer, at en sensor eller enhed kan være blevet åbnet, flyttet eller saboteret."
        },
        "battery": {
          "label": "Batteri",
          "description": "Rapporterer lavt batteri. Normalt nyttigt til vedligeholdelsesunderretninger, ikke som alarmudløser ved indbrud."
        },
        "unknown": {
          "label": "Ukendt",
          "description": "Entiteten eksponerer ikke en genkendt enhedsklasse. Du kan stadig tilføje den manuelt, men verificér, hvilken tilstand der skal tælle som aktiv."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Lys",
          "description": "Kan tændes/slukkes og kan understøtte lysstyrke, farve eller effekter."
        },
        "switch": {
          "label": "Kontakt",
          "description": "Enkel til/fra-enhed som et sirenerelæ, et stik eller en strømafbryder."
        },
        "button": {
          "label": "Knap",
          "description": "Kortvarig handling som genstart, puls, test eller udløsning. Knapper forbliver hverken tændt eller slukket."
        },
        "script": {
          "label": "Script",
          "description": "Kører et Home Assistant-script. Nyttigt til komplekse alarmreaktioner."
        },
        "scene": {
          "label": "Scene",
          "description": "Aktiverer en gemt Home Assistant-scene."
        },
        "siren": {
          "label": "Sirene",
          "description": "Styrer en sirene-entitet, hvis den findes. Nyttigt til reaktioner, der udløses af alarmen."
        },
        "select": {
          "label": "Valg",
          "description": "Avanceret styrbar entitet med valgbare muligheder. Brug den kun, når du forstår enhedens adfærd."
        },
        "number": {
          "label": "Tal",
          "description": "Avanceret styrbar entitet med numeriske værdier. Brug den kun, når du forstår enhedens adfærd."
        }
      },
      "badges": {
        "connected": "Tilsluttet",
        "available": "Tilgængelig",
        "unavailable": "Utilgængelig",
        "unknown": "Ukendt",
        "rubiseEntity": "RUBISE-entitet",
        "sourceManaged": "Administreret af kilden",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "Integreret RF Bridge",
        "externalRfBridge": "Ekstern RF Bridge",
        "autoDiscovered": "Auto"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "Binære RF Bridge-sensorer"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Binary sensors, der eksponeres af den integrerede RF Bridge. De vises kun, når eksponering af RF Bridge binary sensors er aktiveret."
      },
      "sourceManaged": {
        "title": "Binary sensors administreret af kilden",
        "description": "Disse entiteter genereres eller administreres af RUBISE Home Alarm-kilder som MQTT eller RF Bridge. De er skjult her som standard for at undgå dublerede bindinger.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "Ekstern RF Bridge",
          "haEntity": "HA-entitet",
          "rubiseInternal": "RUBISE",
          "unknown": "Ukendt"
        },
        "actions": {
          "manageMqtt": "Administrer i MQTT-styring",
          "manageRfBridge": "Administrer i RF Bridge",
          "manageSensors": "Administrer under Sensorer",
          "internalSource": "Intern kilde",
          "unknownSource": "Ukendt kilde"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "Slette denne fjernede entitet permanent fra RUBISE?",
        "homeAssistantUnchanged": "Den underliggende Home Assistant-entitet eller -enhed slettes ikke.",
        "purgedFeedback": "Den fjernede entitet blev slettet permanent fra RUBISE-lageret. Den kan blive fundet igen, hvis den stadig findes i Home Assistant.",
        "excludeWarning": "Fjerne denne entitet fra RUBISE? Dens aktive RUBISE-forbindelser frakobles, og den forbliver tilgængelig under Fjernede enheder til gendannelse.",
        "purgeWarning": "Dette sletter den gemte udelukkelse og kan ikke fortrydes. Hvis entiteten stadig findes i Home Assistant, kan opdagelsen tilbyde den igen som en ny kandidat.",
        "excludedFeedback": "Entiteten blev fjernet fra RUBISE. {{count}} aktive forbindelser blev frakoblet.",
        "excludedFeedback_one": "Entiteten blev fjernet fra RUBISE. {{count}} aktiv forbindelse blev frakoblet.",
        "restoredFeedback": "Entiteten blev gendannet til opdagelse. Gennemgå og aktivér den igen, før den kan udløse alarmruter."
      },
      "lifecycle": {
        "sosUse": "SOS-udløserkilder, der bruger denne sensor: {{count}}. De kan ikke starte en SOS, mens den er fjernet, og permanent rydning sletter dem.",
        "recoveryUnavailable": "De gemte indstillinger for dette element mangler, så det kan ikke gendannes. Vælg “{{purge}}”, derefter “{{forget}}” under “{{suppressed}}”, og tilføj det igen.",
        "views": {
          "active": "Aktiv",
          "suppressed": "Undertrykt",
          "needs_attention": "Kræver opmærksomhed",
          "excluded": "Udelukket"
        },
        "types": {
          "action_target": "Alarmhandling",
          "notification_target": "Underretningsmål",
          "alarm_sensor": "Alarmsensor",
          "event_source": "Hændelseskilde",
          "credential_reader": "Læser af legitimationsoplysninger"
        },
        "actions": {
          "enable": "Aktivér",
          "disable": "Deaktivér",
          "restore": "Gendan",
          "forget": "Glem",
          "exclude": "Udeluk",
          "purge": "Ryd permanent"
        },
        "selectResource": "Vælg {{name}}",
        "selected": "{{count}} valgt",
        "selected_one": "{{count}} valgt",
        "viewsLabel": "Livscyklusvisninger",
        "title": "Livscykluscenter",
        "previewTitle": "Gennemgå livscyklusændringer",
        "empty": "Ingen ressourcer matcher denne livscyklusvisning.",
        "confirm": {
          "enable": "Brug under kørsel genoptages. Uændrede afhængigheder genoptages kun, når alle nødvendige ressourcer er aktive og aktiverede.",
          "disable": "Brug under kørsel sættes på pause, men gemte afhængigheder forbliver tilknyttet.",
          "forget": "Undertrykkelsens gravsten slettes permanent. Opdagelse kan tilbyde denne ressource igen.",
          "restore": "Ressourcen gendannes deaktiveret. Regler, der afhænger af den, forbliver suspenderet, indtil du trykker på Aktivér. Uændrede sikre relationer gendannes nu; sikkerhedsmyndighed kræver stadig manuel godkendelse.",
          "purge": "Konfigurations- og gendannelsesdata fjernes permanent. En minimal gravsten bliver tilbage, så opdagelse ikke kan genskabe ressourcen.",
          "exclude": "Ressourcen deaktiveres, frakobles fra live-brug og undertrykkes fra opdagelse. Sikre relationer bevares til gendannelse med kontrol af konflikter."
        },
        "previewDescription": "Gennemgå {{action}} for {{count}} ressourcer. Hele batchen lykkes, eller også gemmes ingen ændring.",
        "previewDescription_one": "Gennemgå {{action}} for {{count}} ressource. Hele batchen lykkes, eller også gemmes ingen ændring.",
        "description": "Administrer generelle RUBISE-ressourcer ét sted. ESPHome-styring og RF Bridge-ressourcer forbliver i deres egne paneler.",
        "providers": {
          "manual": "Manuel",
          "home_assistant": "Home Assistant",
          "companion_app": "Companion-appen",
          "mobile_app": "Mobilapp",
          "ha_entity": "Home Assistant-entitet",
          "mqtt": "MQTT",
          "home_assistant_tag": "Home Assistant-brik",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "Kamera"
        },
        "availability": {
          "unknown": "Status ukendt",
          "runtime": "Kørsel",
          "available": "Tilgængelig",
          "unavailable": "Utilgængelig"
        }
      },
      "dialogs": {
        "activeStates": "Aktive tilstande (kommasepareret)",
        "activeStatesHelp": "Standard: on",
        "addAlarmInput": "Tilføj alarminput",
        "addCustomEvent": "Tilføj brugerdefineret hændelse",
        "addCustomTarget": "Tilføj brugerdefineret mål",
        "addEvent": "Tilføj hændelse",
        "addSensorSource": "Tilføj som sensorkilde",
        "addTarget": "Tilføj mål",
        "bind": "Bind",
        "bindHeading": "Bind — {{name}}",
        "createNewSensor": "Opret ny sensor",
        "customEventIntro": "Brugerdefinerede hændelser vises i handlingsbyggeren i Opskrifter og udløses via Home Assistants hændelsesbus. Brug dem, når du vil udløse dine egne automatiseringer i stedet for at styre enheder direkte.",
        "customEventNameHelp": "Læsbar etiket, der vises i handlingsvælgeren i Opskrifter",
        "customEventTypeHelp": "Home Assistant-hændelsestypestrengen, der skal udløses",
        "customEventTypes": "Brugerdefinerede typer (kommasepareret, valgfrit)",
        "customTargetEntityHelp": "Enhedens fulde Home Assistant-entitets-ID",
        "customTargetNameHelp": "Er som standard entitetens venlige navn eller entitets-ID",
        "displayNameHelp": "Er som standard en læsbar version af tjenestenavnet",
        "displayNameOptional": "Visningsnavn (valgfrit)",
        "displayNamePickerHelp": "Vises i vælgere af underretningsmål",
        "enableTargetNow": "Aktivér som underretningsmål nu",
        "entityFound": "Fundet: {{name}} — tilstand: {{state}}",
        "entityFoundName": "Fundet: {{name}}",
        "entityId": "Entitets-ID",
        "entityIdHelp": "Fuldt Home Assistant-entitets-ID, der skal bruges som alarminputudløser",
        "entityLabel": "Entitet",
        "entityNotFound": "Ikke fundet i Home Assistant — gemmes alligevel.",
        "eventType": "Hændelsestype",
        "eventTypeHelp": "Home Assistant-hændelsestypen, der udløses, når dette mål modtager en underretning",
        "eventTypesFilter": "Filter for hændelsestyper (valgfrit — hvis ingen er valgt, udløser alle hændelser)",
        "label": "Etiket",
        "linkExistingSensor": "Knyt til eksisterende sensor",
        "missingEventType": "manglende hændelsestype",
        "notifyEntityHelp": "Vælg eller indtast en Home Assistant notify-entitet. Browser Push-mål bruger HTML5-callbacks, når de er tilgængelige.",
        "notifyService": "Notify-tjeneste",
        "notifyServiceHelp": "Brug navnet på Home Assistant notify-tjenesten. Præfikset notify. er valgfrit.",
        "outputModes": {
          "notificationMirror": "Spejl hver matchende underretning",
          "routedTarget": "Rutet mål"
        },
        "payloadPresets": {
          "compact": "Kompakt",
          "custom_fields": "Brugerdefinerede felter",
          "custom_payload": "Brugerdefineret payload",
          "full_safe": "Fuld sikker",
          "standard": "Standard"
        },
        "payloadProfiles": {
          "basicMessage": "Enkel besked",
          "customData": "Brugerdefinerede data",
          "mobileApp": "Kompatibilitet med mobilapp",
          "titleMessage": "Titel + besked"
        },
        "selectSensor": "Vælg sensor",
        "sensorIdExtHelp": "Skal slutte med _ext for sensorer bundet til en entitet",
        "sensorIdPatternHelp": "Skal matche [a-z0-9_]+; det anbefales at slutte med _ext",
        "staticEventData": "Statiske hændelsesdata som JSON",
        "staticEventDataHelp": "Valgfrit objekt, der flettes ind i den udløste Home Assistant-hændelse. Eksempel: {\"route\":\"security\"}",
        "targetExists": "Dette mål findes allerede. Når du gemmer, opdateres dets navn og aktiverede tilstand.",
        "targetSensor": "Målsensor"
      },
      "errors": {
        "eventTypeFormat": "Hændelsestypen må kun indeholde bogstaver, tal og understregninger",
        "alreadyRegistered": "Dette mål er allerede registreret",
        "bindingFailed": "Sensorbindingen mislykkedes",
        "entityIdRequired": "Entitets-ID er påkrævet",
        "eventTypeRequired": "Hændelsestype er påkrævet",
        "lifecycleFailed": "Ændringen af underretningsenhedens livscyklus mislykkedes",
        "notifyEntityRequired": "Notify-entitet er påkrævet",
        "notifyServiceRequired": "Notify-tjeneste er påkrævet",
        "selectExistingSensor": "Vælg en eksisterende sensor",
        "sensorIdExists": "Sensor-ID findes allerede",
        "sensorIdFormat": "Sensor-ID skal matche [a-z0-9_]+",
        "sensorIdRequired": "Sensor-ID er påkrævet",
        "sensorNameRequired": "Sensornavn er påkrævet",
        "sensorNotFound": "Sensor ikke fundet"
      }
    },
    "recipes": {
      "title": "Opskrifter",
      "alarmReactions": "Alarmreaktioner",
      "inputAdapters": "Inputadaptere",
      "vacationSchedules": "Ferieplaner",
      "addAlarmAction": "Tilføj alarmhandling",
      "editAlarmAction": "Rediger alarmhandling",
      "addSchedule": "Tilføj tidsplan",
      "editSchedule": "Rediger tidsplan",
      "noAlarmActions": "Ingen alarmhandlinger konfigureret.",
      "noSchedules": "Ingen tidsplaner konfigureret.",
      "noActions": "Ingen handlinger",
      "test": "Test",
      "testing": "Tester...",
      "fired": "Udløst!",
      "vacation": {
        "title": "Ferieplaner",
        "haTime": "HA-tid",
        "schedulerStatus": "Planlægger",
        "schedulerActive": "aktiv",
        "schedulerDisabled": "deaktiveret",
        "registeredSchedules": "registrerede tidsplaner",
        "invalidSchedulesWarning": "{{count}} ugyldige tidsplaner er ikke registreret.",
        "invalidSchedulesWarning_one": "{{count}} ugyldig tidsplan er ikke registreret.",
        "addSchedule": "Tilføj ferieplan",
        "editSchedule": "Rediger tidsplan",
        "empty": {
          "title": "Ingen ferieplaner endnu.",
          "description": "Opret en enkel tidsplan for at tænde lys eller kontakter, mens du er væk."
        },
        "name": "Navn på tidsplan",
        "enabled": "Aktiveret",
        "manualOn": "Manuelt til",
        "manualOnHelp": "Manuel ferietilstand for denne tidsplan. Den deaktiverer ikke planlagt udførelse.",
        "days": "Dage",
        "everyDay": "Hver dag",
        "startTime": "Starttidspunkt",
        "endTime": "Sluttidspunkt",
        "startAction": "Starthandling",
        "endActionHelp": "Sluthandlinger kører kun, når tidsplanen har en udtrykkelig sluthandling.",
        "test": "Test",
        "nextRun": "Næste",
        "nextRunNone": "Ingen næste kørsel",
        "lastRun": "Seneste",
        "neverRun": "Aldrig kørt",
        "lastResult": "Seneste resultat",
        "errors": {
          "scheduleFailed": "Tidsplanen mislykkedes."
        },
        "validation": {
          "nameRequired": "Navn på tidsplan er påkrævet",
          "daysRequired": "Vælg mindst én dag",
          "invalidTime": "Indtast et gyldigt tidspunkt",
          "actionRequired": "Vælg et handlingsmål og en tjeneste"
        },
        "requireVacationMode": "Kræv Ferie-tilstand",
        "requireVacationModeHelp": "Når det er aktiveret, kører denne tidsplan kun, mens alarmen er tilkoblet ferie.",
        "status": {
          "disabled": "Deaktiveret",
          "invalid": "Ugyldig",
          "no_action": "Ingen handling",
          "scheduled": "Planlagt",
          "completed": "Gennemført"
        },
        "scope": "Omfang",
        "manualSimulation": {
          "label": "Manuel ferie-simulering",
          "description": "Slår denne tidsplan til med det samme til manuel simulering af tilstedeværelse eller test. Planlagte start- og sluttidspunkter virker stadig normalt.",
          "badge": "Manuel simulering",
          "help": "Kører denne ferieplan, som om den er aktiv lige nu. Nyttigt til simulering af tilstedeværelse eller test. Planlagte start- og sluttidspunkter virker stadig normalt.",
          "on": "Manuel simulering til",
          "off": "Manuel simulering fra"
        },
        "onlyVacationMode": {
          "label": "Kør kun i Ferie-tilstand",
          "description": "Når det er aktiveret, kører denne tidsplan kun, mens alarmen er tilkoblet ferie. Slå det fra, hvis den samme tilstedeværelsesrutine skal køre, selv når Ferie-tilstanden ikke er aktiv.",
          "badge": "Kun Ferie-tilstand"
        },
        "startActions": "Starthandlinger",
        "endActions": "Sluthandlinger",
        "actionsHelp": "Starthandlinger kører på starttidspunktet. Sluthandlinger kører kun, når et sluttidspunkt er konfigureret.",
        "endActionsHelp": "Sluthandlinger kører på sluttidspunktet. Lad feltet stå tomt, hvis RUBISE skal udlede sikre modsatte handlinger, når det er muligt.",
        "enabledHelp": "Lader denne ferieplan køre på sit planlagte tidspunkt.",
        "enabledBadge": "Aktiveret",
        "disabledBadge": "Deaktiveret",
        "controls": "Kontroller",
        "scheduleControls": "Tidsplankontroller",
        "scopeAndControl": "Omfang og kontrol",
        "browserTime": "Browsertid",
        "timezoneMismatch": "Tidszonerne er forskellige — tidsplanens tider fortolkes i Home Assistant-tid."
      },
      "manualOn": "Manuelt TIL",
      "fields": {
        "label": "Etiket",
        "triggerWhenAlarmStateIs": "Udløs, når alarmtilstanden er:",
        "offTime": "Slukketidspunkt",
        "activeDays": "Aktive dage",
        "onlyVacationMode": "Kun aktiv i Ferie-tilstand",
        "manualOverrideActive": "Manuel tilsidesættelse aktiv",
        "manualOverrideHelp": "Tvinger tænd-handlinger til at køre med det samme uanset alarmtilstand. Nyttigt til test.",
        "onTimeActions": "Handlinger ved tændtidspunkt (slukketidspunktet vender turn_on -> turn_off automatisk):",
        "triggerWhenSensorAlertFires": "Når en Sensoradvarsel udløses:"
      },
      "description": "Opskrifter kører enkle handlinger, når alarmen skifter tilstand, eller når en tidsplan nås. De kan styre lys, kontakter, scener, scripts eller udsende kompatibilitetshændelser. Opskrifter erstatter ikke Home Assistant-automatiseringer; de giver almindelige genveje med fokus på alarmen.",
      "tabs": {
        "alarmReactions": "Alarmreaktioner",
        "actionSchedules": "Handlingsplaner",
        "vacationSchedules": "Ferieplaner",
        "alarmScheduler": "Alarmplanlægger",
        "smartArmTriggers": "Smarte tilkoblingsudløsere",
        "tags": "Tags"
      },
      "help": {
        "alarmReactions": "Kør handlinger, når alarmen går i en valgt tilstand, f.eks. udløst, tilkoblet ude eller frakoblet, eller når en tilknyttet regel for Sensoradvarsler udløses.",
        "actionSchedules": "Kør handlinger på et fast tidspunkt. Du kan valgfrit begrænse tidsplanen til én alarmtilstand.",
        "vacationSchedules": "Kør handlinger, der får det til at se bebot ud, mens du er væk, eller mens Ferie-tilstanden er aktiv.",
        "alarmScheduler": "Tilkobl automatisk alarmen på faste tidspunkter. Planlagt frakobling er valgfri og bør bruges med omtanke.",
        "smartArmTriggers": "Lad valgte sensorer anmode om tilkobling gennem den normale alarmpipeline. Smart tilkobling kan kun tilkoble; den frakobler aldrig alarmen."
      },
      "actions": {
        "title": "Handlinger",
        "add": "Tilføj handling",
        "addReaction": "Tilføj reaktion",
        "deviceAction": "Enhedshandling",
        "deviceActionHelp": "Styr en kendt Home Assistant-entitet, som RUBISE kan håndtere direkte, f.eks. et lys, en kontakt, en scene, et script eller en hjælper.",
        "customEvent": "Brugerdefineret hændelse",
        "customEventHelp": "Brugerdefineret hændelse udløser en Home Assistant-hændelse af hensyn til kompatibilitet med automatiseringer eller integrationer, som RUBISE ikke styrer direkte.",
        "editorHelp": "Vælg et registreret mål, når det er tilgængeligt. Brug manuelt entitets-ID kun, når målet ikke er på listen.",
        "eventType": "Hændelsestype",
        "eventData": "Hændelsesdata som JSON",
        "eventDataHelp": "Brug gyldig JSON. Brug {}, hvis der ikke er brug for data.",
        "customEvents": "Brugerdefinerede hændelser",
        "noTargets": "Ingen registrerede mål endnu. Åbn Enheder, og registrer et mål, eller indtast et entitets-ID manuelt.",
        "entityId": "Entitets-ID",
        "state": "Tilstand",
        "entityNotFound": "Entiteten blev ikke fundet i Home Assistant",
        "selectAction": "Vælg handling...",
        "service": "Tjeneste, f.eks. turn_on",
        "types": {
          "device": "Enhedshandling",
          "homeAssistantService": "Home Assistant-tjeneste",
          "sceneScript": "Scene eller script",
          "customEvent": "Brugerdefineret hændelse"
        },
        "helpers": {
          "device": "Styr en kendt Home Assistant-entitet, som RUBISE kan håndtere direkte, f.eks. et lys, en kontakt, en scene, et script eller en hjælper.",
          "homeAssistantService": "Kald en Home Assistant-tjeneste som light.turn_on, switch.turn_off eller script.turn_on.",
          "sceneScript": "Aktivér en scene, eller kør et script.",
          "customEvent": "Udløs en Home Assistant-hændelse af hensyn til kompatibilitet med andre automatiseringer eller integrationer.",
          "eventData": "Hændelsesdata skal være gyldig JSON. Brug {}, hvis der ikke er brug for data.",
          "serviceData": "Valgfri Home Assistant-tjenestedata som JSON. Brug {}, hvis der ikke er brug for data."
        },
        "editor": {
          "type": "Handlingstype",
          "chooseRegisteredTarget": "Vælg registreret mål",
          "manualEntityHelp": "Brug kun dette, når målet ikke er på listen.",
          "noTargets": "Ingen registrerede mål fundet. Indtast et Home Assistant-entitets-ID manuelt.",
          "serviceName": "Tjenestenavn",
          "serviceData": "Tjenestedata som JSON",
          "addSuccessAction": "Tilføj handling ved succes",
          "addReactionAction": "Tilføj reaktionshandling",
          "addScheduledAction": "Tilføj planlagt handling",
          "addStartAction": "Tilføj starthandling",
          "addEndAction": "Tilføj sluthandling",
          "target": "Mål",
          "manualEntityId": "Manuelt entitets-ID",
          "remove": "Fjern handling"
        },
        "validation": {
          "invalidJson": "Hændelsesdata skal være gyldig JSON. Brug {}, hvis der ikke er brug for data."
        },
        "compatibilityAcknowledge": "Jeg forstår, at denne kompatibilitetshandling kan betjene den valgte Home Assistant-entitet.",
        "compatibilityWarning": "Avancerede manuelle tjenestekald omgår den registrerede handlingseditor. RUBISE validerer stadig deres domæne, tjeneste, entitet og data ved udførelsen.",
        "devicesGroup": "Enheder",
        "eventOptionPrefix": "[Hændelse] {{name}}"
      },
      "dialogs": {
        "addReaction": "Tilføj alarmreaktion",
        "editReaction": "Rediger alarmreaktion",
        "reactionSubtitle": "Send en Home Assistant-handling, når valgte alarmtilstande indtræffer, eller en tilknyttet Sensoradvarsel udløses.",
        "triggerHelp": "Vælg, hvilke alarmtilstande der kører denne reaktion. Eksempel: Udløst tænder lys, når alarmen går.",
        "actionScheduleSubtitle": "Kør handlinger på et fast tidspunkt. Du kan valgfrit begrænse tidsplanen til én alarmtilstand.",
        "vacationSubtitle": "Kør handlinger, der får det til at se bebot ud, mens du er væk, eller mens Ferie-tilstanden er aktiv.",
        "alarmScheduleSubtitle": "Anmod om tilkobling af alarmen eller valgfri frakobling gennem den eksisterende alarmpipeline.",
        "overnightHelp": "Intervaller over natten understøttes. For eksempel starter 22:00 til 06:00 på den valgte dag og fortsætter ind i næste morgen.",
        "sensorAlertTriggerHelp": "Vælg regler for Sensoradvarsler, der kører denne reaktion, når de udløses, selv hvis ingen telefon modtager advarslen. Brug alarmtilstande, regler for Sensoradvarsler eller begge.",
        "noSensorAlertRules": "Ingen regler for Sensoradvarsler endnu. Tilføj en under fanen Sensoradvarsler."
      },
      "validation": {
        "nameRequired": "Navn er påkrævet",
        "daysRequired": "Vælg mindst én dag",
        "invalidTime": "Indtast et gyldigt tidspunkt",
        "invalidJson": "Hændelsesdata skal være gyldig JSON. Brug {}, hvis der ikke er brug for data.",
        "triggerRequired": "Vælg mindst én alarmtilstand eller regel for Sensoradvarsler"
      },
      "modeFilters": {
        "always": "Altid",
        "disarmed": "Kun når frakoblet",
        "armedHome": "Kun når tilkoblet hjemme",
        "armedAway": "Kun når tilkoblet ude",
        "armedNight": "Kun når tilkoblet nat",
        "armedVacation": "Kun når tilkoblet ferie",
        "armedCustomBypass": "Kun når tilkoblet med tilpasset omgåelse"
      },
      "actionSchedules": {
        "add": "Tilføj handlingsplan",
        "edit": "Rediger handlingsplan",
        "modeFilter": "Begrænsning til alarmtilstand",
        "empty": {
          "title": "Ingen handlingsplaner endnu.",
          "description": "Tilføj en tidsplan for at køre enkle Home Assistant-handlinger på et fast tidspunkt."
        },
        "startActions": "Starthandlinger",
        "endActions": "Sluthandlinger",
        "regenerateEndActions": "Generér sluthandlinger igen",
        "regenerateConfirm": "Erstatte de nuværende sluthandlinger med sikre modsatte handlinger afledt af starthandlingerne?",
        "endActionsHelp": "Sluthandlinger kører på sluttidspunktet i den viste rækkefølge. De gemmes uafhængigt af startfasen."
      },
      "scheduler": {
        "add": "Tilføj alarmplan",
        "edit": "Rediger alarmplan",
        "alarmAction": "Alarmhandling",
        "time": "Tid",
        "timezone": "Tidszone",
        "allowDisarm": "Lad denne tidsplan frakoble alarmen",
        "allowDisarmHelp": "Planlagt frakobling kan reducere sikkerheden. Aktivér den kun til betroede rutiner.",
        "disarmWarning": "Planlagt frakobling kan reducere sikkerheden. Brug den kun til betroede rutiner.",
        "disarmBadge": "Planlagt frakobling",
        "successActions": "Handlinger efter succes",
        "successActionsHelp": "Valgfrie handlinger, der kun kører, når den planlagte alarmhandling er lykkedes.",
        "empty": {
          "title": "Ingen alarmplaner endnu.",
          "description": "Tilføj en tidsplan for at tilkoble alarmen automatisk."
        },
        "actions": {
          "armHome": "Tilkobl hjemme",
          "armAway": "Tilkobl ude",
          "armNight": "Tilkobl nat",
          "armVacation": "Tilkobl ferie",
          "armCustomBypass": "Tilkobl med tilpasset omgåelse",
          "disarm": "Frakobl"
        },
        "pinPolicies": {
          "backend": "Brug alarmindstillinger",
          "always": "Kræv altid PIN",
          "never": "Ingen PIN, kun hvis backend tillader det"
        },
        "validation": {
          "disarmRequiresConfirmation": "Aktivér bekræftelsen af planlagt frakobling, før du gemmer en frakoblingstidsplan."
        },
        "approved": "Godkendt",
        "approvalRequired": "Godkendelse påkrævet",
        "reviewApprove": "Gennemgå og godkend",
        "approvalConfirm": "Godkende præcis denne tidsplan? Senere ændringer af dens handling, timing, gentagelse eller handlinger ved succes tilbagekalder godkendelsen. Tiden følger automatisk Home Assistant.",
        "scopedApprovalHelp": "Når ændringer gemmes, tilbagekaldes enhver tidligere godkendelse. En administrator skal gennemgå og godkende præcis denne handling, timing, gentagelse og definition af handlinger ved succes, før den kan aktiveres. Tidsplanens tid følger automatisk Home Assistant."
      },
      "reactions": {
        "add": "Tilføj reaktion",
        "edit": "Rediger reaktion",
        "sensorAlertBadge": "Sensoradvarsel: {{name}}",
        "ruleRemoved": "Regel fjernet"
      },
      "schedules": {
        "addActionSchedule": "Tilføj handlingsplan",
        "addVacationSchedule": "Tilføj ferieplan"
      },
      "smartArm": {
        "add": "Tilføj udløser for Smart tilkobling",
        "enableFeature": "Aktivér Smarte tilkoblingsudløsere",
        "globalStatus": "Smart tilkobling",
        "enabled": "Aktiveret",
        "disabled": "Deaktiveret",
        "invalid": "Ugyldig",
        "rulesConfigured": "regler konfigureret",
        "conditions": "Betingelser",
        "cooldown": "{{seconds}} s ventetid",
        "oncePerWindow": "Én gang pr. tidsplanvindue",
        "delay": "afventende forsinkelse",
        "lastResult": "Seneste resultat",
        "lastOk": "Klar til tilkobling",
        "test": "Test",
        "testWouldRun": "Testen ville anmode om tilkobling",
        "testWouldNotRun": "Testen ville ikke køre",
        "sourceUnknown": "Ukendt kilde",
        "safetyNote": "Smarte tilkoblingsudløsere anmoder kun om tilkobling gennem den eksisterende alarmpipeline. De kan ikke frakoble, omgå PIN-regler eller ændre alarmtilstanden direkte.",
        "armOnlyWarning": "Smart tilkobling kan kun tilkoble. Brug Alarmplanlægger til frakobling efter klokken, og hold frakobling til som tilvalg dér.",
        "empty": {
          "title": "Ingen udløsere for Smart tilkobling endnu.",
          "description": "Tilføj en udløser, så en betroet sensor kan anmode om tilkobling, når de rette betingelser er opfyldt."
        },
        "pending": {
          "title": "Smart tilkobling afventer",
          "runsAt": "kører kl.",
          "cancel": "Annuller afventende tilkobling"
        },
        "dialog": {
          "add": "Tilføj udløser for Smart tilkobling",
          "edit": "Rediger udløser for Smart tilkobling",
          "subtitle": "Vælg en sensor, udløser, tilkoblingshandling, tidsplan og sikkerhedsforanstaltninger. Denne funktion anmoder kun om tilkobling."
        },
        "templates": {
          "title": "Startskabeloner",
          "leave_house": {
            "title": "Forlad huset",
            "description": "Brug en sidste udgang, en låge eller en yderdør til at anmode om Tilkobl ude."
          },
          "bedtime": {
            "title": "Sengetid",
            "description": "Brug en gang- eller soveværelsessensor til at anmode om Tilkobl nat om aftenen."
          },
          "manual_sensor": {
            "title": "Brugerdefineret sensor",
            "description": "Start fra en enkel sensorbaseret tilkoblingsanmodning."
          },
          "area_protection": {
            "title": "Områdebeskyttelse",
            "description": "Brug en områdesensor til at anmode om tilkobling af en valgt tilstand efter en afventende forsinkelse."
          }
        },
        "sections": {
          "source": "Kilde",
          "trigger": "Udløser",
          "action": "Tilkoblingsanmodning",
          "schedule": "Tidsplan",
          "conditions": "Sikkerhedsforanstaltninger"
        },
        "fields": {
          "name": "Navn på udløser",
          "enabledHelp": "Deaktiverede udløsere for Smart tilkobling forbliver gemt, men anmoder ikke om tilkobling.",
          "manualEntity": "Manuelt Home Assistant-entitets-ID",
          "durationSeconds": "Varighed i sekunder",
          "windowSeconds": "Lukkevindue i sekunder",
          "delaySeconds": "Afventende forsinkelse i sekunder",
          "pinPolicy": "PIN-politik",
          "allowCancel": "Tillad annullering under afventende forsinkelse",
          "allowCancelHelp": "Hvis sensoren skifter tilbage under ventetiden, annulleres den afventende tilkobling. Det gælder ikke for “Bliver aktiv” og “Åbner”, fordi knapper og bevægelsessensorer selv går tilbage i ro.",
          "from": "Fra",
          "to": "Til",
          "timezone": "Tidszone",
          "blockTriggered": "Bloker, mens alarmen er udløst",
          "blockTriggeredHelp": "Undgår at starte en ny tilkoblingsanmodning under en aktiv alarm.",
          "blockPending": "Bloker, mens alarmen afventer",
          "blockPendingHelp": "Undgår at stable anmodninger om Smart tilkobling oven på indgangs- eller udgangsforsinkelse.",
          "blockSos": "Bloker under SOS / Tvang",
          "blockSosHelp": "Nødhændelser forhindrer automatiske tilkoblingsanmodninger.",
          "cooldownSeconds": "Ventetid i sekunder",
          "disarmBlockSeconds": "Vent efter en frakobling (sekunder)",
          "disarmBlockHelp": "Sensoren kan ikke tilkoble så kort efter en frakobling, så alarmen ikke tilkobles igen, når nogen kommer hjem. 0 slår det fra.",
          "oncePerWindow": "Én gang pr. tidsplanvindue",
          "oncePerWindowHelp": "Forhindrer, at den samme udløser tilkobler gentagne gange i ét planlagt vindue."
        },
        "sources": {
          "choose": "Vælg sensorkilde",
          "managed": "Administrerede sensorer",
          "rfBridge": "RF Bridge-sensorer",
          "binarySensors": "Home Assistant binære sensorer",
          "sensor": "Administreret sensor",
          "rf_bridge_sensor": "RF Bridge-sensor",
          "ha_binary_sensor": "Home Assistant binær sensor",
          "service": "Tjenestekilde"
        },
        "sourceHelp": "Brug betroede sensorer, der repræsenterer tilsigtet tilstedeværelse eller udgangsadfærd. Kilder til Smart tilkobling bør ikke være sensorer, der ofte flakker eller udløses ved et uheld.",
        "triggers": {
          "becomesActive": "Bliver aktiv",
          "becomesInactive": "Bliver inaktiv",
          "opens": "Åbner",
          "closes": "Lukker",
          "activeFor": "Aktiv i",
          "inactiveFor": "Inaktiv i",
          "opensThenCloses": "Åbner og lukker derefter"
        },
        "triggerHelp": "Vælg den sensorovergang, der skal anmode om tilkobling. Udløsere med varighed venter, før betingelserne vurderes.",
        "pinPolicies": {
          "useAlarmSettings": "Brug alarmindstillinger",
          "neverRequirePin": "Ingen PIN, kun hvis backend tillader det",
          "requireConfirmation": "Kræv bekræftelse"
        },
        "schedule": {
          "always": "Altid aktiv",
          "scheduled": "Planlagt",
          "disabled": "Deaktiveret"
        },
        "scheduleHelp": {
          "always": "Denne udløser kan anmode om tilkobling når som helst.",
          "scheduled": "Denne udløser anmoder kun om tilkobling i det valgte tidsvindue. Intervaller over natten understøttes.",
          "disabled": "Udløseren er gemt, men anmoder ikke om tilkobling, før den aktiveres igen."
        },
        "validation": {
          "sourceRequired": "Vælg en kildesensor, eller indtast en Home Assistant binary sensor-entitet."
        },
        "blockReasons": {
          "none": "Ingen blokerende årsag",
          "disabled": "Deaktiveret",
          "global_disabled": "Smart tilkobling deaktiveret",
          "validation_failed": "Validering mislykkedes",
          "schedule_disabled": "Tidsplan deaktiveret",
          "outside_schedule": "Uden for tidsplanen",
          "alarm_state_not_allowed": "Alarmtilstand ikke tilladt",
          "alarm_triggered": "Alarmen er udløst",
          "alarm_pending": "Alarmen afventer",
          "sos_active": "SOS / Tvang aktiv",
          "pending_exists": "En anden anmodning om Smart tilkobling afventer",
          "cooldown_active": "Ventetid aktiv",
          "already_ran_this_window": "Har allerede kørt i dette tidsplanvindue",
          "clear_zone_active": "En påkrævet zone i ro er aktiv",
          "clear_sensor_active": "En påkrævet sensor i ro er aktiv",
          "required_entity_inactive": "En påkrævet entitet er inaktiv",
          "required_entity_active": "En entitet, der skal være inaktiv, er aktiv",
          "no_motion_window": "Betingelse om ingen bevægelse ikke opfyldt",
          "presence_home": "Tilstedeværelsesbetingelsen siger, at nogen er hjemme",
          "presence_away": "Tilstedeværelsesbetingelsen siger, at alle er ude",
          "requires_confirmation": "Bekræftelse påkrævet",
          "pending_expired": "Ventetiden udløb, mens Home Assistant var slukket",
          "confirmation_not_sent": "Ingen telefon kunne spørges om bekræftelse",
          "dependency_suspended": "Sat på pause: en sensor, den bruger, er deaktiveret eller fjernet",
          "no_matching_rule": "Ingen matchende regel",
          "source_inactive": "Kilden er inaktiv",
          "rule_not_found": "Regel ikke fundet",
          "disarm_not_supported": "Smart tilkobling kan ikke frakoble",
          "invalid_alarm_action": "Ugyldig tilkoblingshandling",
          "source_required": "Kilde påkrævet",
          "invalid_schedule": "Ugyldig tidsplan",
          "days_required": "Vælg mindst én dag",
          "allowed": "Tilladt",
          "feature_disabled": "Smart tilkobling deaktiveret",
          "rule_disabled": "Regel deaktiveret",
          "schedule_inactive": "Uden for tidsplanen",
          "pending_rule_exists": "En anden anmodning om Smart tilkobling afventer",
          "already_fired_this_window": "Har allerede kørt i dette tidsplanvindue",
          "zone_not_clear": "En påkrævet zone i ro er aktiv",
          "sensor_not_clear": "En påkrævet sensor i ro er aktiv",
          "entity_condition_failed": "Entitetsbetingelse ikke opfyldt",
          "motion_recently_detected": "Betingelse om nylig bevægelse ikke opfyldt",
          "manual_disarm_block": "Blokeret efter manuel frakobling",
          "unknown_source": "Ukendt kilde",
          "trigger_not_matched": "Udløserbetingelsen er ikke matchet",
          "waiting_for_close": "Venter på lukkehændelse",
          "location_profile_disabled": "Profil for telefonafgang deaktiveret",
          "location_safety_ack_required": "Sikkerhedsbekræftelse påkrævet",
          "location_entity_required": "Tilstedeværelsesentitet påkrævet",
          "location_invalid_entity": "Ugyldig tilstedeværelsesentitet",
          "location_state_unsafe": "Tilstedeværelsestilstanden er ukendt eller utilgængelig",
          "location_not_home_before_departure": "Entiteten var ikke Hjemme før afgangen",
          "location_not_away": "Entiteten er ikke væk fra Hjemme",
          "location_not_everyone_away": "Ikke alle valgte er ude",
          "location_stale": "Tilstedeværelsesopdateringen er for gammel",
          "location_condition_failed": "En betingelse om ikke at tilkoble er aktiv",
          "location_episode_active": "En afgangsepisode afventer allerede",
          "location_episode_completed": "Denne afgangsepisode har allerede kørt",
          "location_alarm_not_disarmed": "Alarmen er ikke frakoblet",
          "household_home": "Nogen er hjemme",
          "household_unavailable": "Husstandens tilstedeværelse er utilgængelig",
          "household_unknown": "Et husstandsmedlems placering er ukendt",
          "user_absent": "Personen er markeret som Fraværende"
        }
      },
      "locationAware": {
        "title": "Tilkobling ved telefonafgang",
        "description": "Tilkobl valgfrit alarmen, når valgte Home Assistant-tilstedeværelsesentiteter forlader Hjemme. Dette bruger kun Home Assistants Hjemme-zone.",
        "globalEnabled": "Aktivér tilkobling ved telefonafgang",
        "add": "Tilføj profil for telefontilkobling",
        "minutes": "min henstand",
        "episode": "Episode",
        "resetEpisode": "Nulstil episode",
        "testWouldArm": "Testen ville anmode om tilkobling",
        "testWouldNotArm": "Testen ville ikke tilkoble",
        "testArmAccepted": "Testtilkoblingen blev accepteret",
        "testArmFailed": "Testtilkoblingen mislykkedes",
        "safetyNote": "Tilkobling ved telefonafgang er valgfri og forsigtig. Den frakobler aldrig, gemmer kun GPS-placeringer, hvis det er slået til, og kontrollerer, at alarmen stadig er frakoblet, før den anmoder om tilkobling.",
        "armOnlyWarning": "Denne funktion kan kun tilkoble. Den frakobler aldrig alarmen og omgår aldrig den normale alarmpipeline.",
        "policyHelp": "Bestemt person overvåger én valgt person. Enhver valgt overvåger den første valgte entitet, der forlader Hjemme. Alle valgte venter, indtil alle valgte entiteter er ude.",
        "noPresenceEntities": "Der blev ikke fundet nogen person- eller device_tracker-entiteter. Opret først en Home Assistant-person eller -enhedssporer.",
        "safetyAckText": "Gennemgå dette omhyggeligt, før du aktiverer det. Ukendte eller utilgængelige placeringstilstande fejler lukket, og telefoner, der allerede er ude efter en genstart, tilkobler ikke, før de vender tilbage Hjemme og forlader det igen.",
        "empty": {
          "title": "Ingen profiler for telefonafgang endnu.",
          "description": "Tilføj en profil for at anmode om tilkobling, efter en valgt telefon eller person forlader Hjemme."
        },
        "dialog": {
          "add": "Tilføj tilkobling ved telefonafgang",
          "edit": "Rediger tilkobling ved telefonafgang",
          "subtitle": "Brug Home Assistant person- eller device_tracker-entiteter til at anmode om tilkobling efter afgang. Placeringsværdier gemmes ikke af RUBISE."
        },
        "sections": {
          "departure": "Afgangsudløser",
          "armRequest": "Tilkoblingsanmodning",
          "conditions": "Tilkobl ikke, når",
          "notificationRouting": "Rutning af underretninger"
        },
        "fields": {
          "name": "Profilnavn",
          "enabledHelp": "Deaktiverede profiler forbliver gemt, men anmoder ikke om tilkobling.",
          "triggerPolicy": "Udløserpolitik",
          "entities": "Tilstedeværelsesentiteter",
          "primaryEntity": "Bestemt person",
          "graceMinutes": "Henstandsperiode i minutter",
          "recentUpdateHours": "Vindue for seneste opdatering i timer",
          "requireRecentUpdate": "Kræv nylig tilstedeværelsesopdatering",
          "requireRecentUpdateHelp": "Blokerer tilkobling, hvis de valgte tilstedeværelsesentiteter ikke har opdateret for nylig.",
          "requireConfirmedLocation": "Vent på en bekræftet placering før tilkobling",
          "requireConfirmedLocationHelp": "Når den er slået fra, tilkobler RUBISE, når nedtællingen slutter, selv hvis denne telefon ikke kan sende en frisk placering. En hjemmerapport annullerer den stadig.",
          "manualDisarmSuppression": "Undertryk efter manuel frakobling",
          "manualDisarmSuppressionHelp": "Efter denne profil har tilkoblet, tilkobler den ikke igen, før afgangsentiteten vender tilbage Hjemme og går igen.",
          "safetyAcknowledged": "Jeg forstår, at dette kan tilkoble alarmen, når valgte telefoner forlader Hjemme.",
          "graceRadiusEnabled": "Vis diagnostisk kortmargen",
          "graceRadiusDistance": "Kortets visningsmargen",
          "graceRadiusUnit": "Enhed",
          "graceRadiusHelp": "Kun visuel hjælp. Home Assistant-tilstanden afgør stadig Hjemme eller Ude; denne margen godkender aldrig tilkobling.",
          "behavior": "Efter afgangens henstandsperiode",
          "targetArmMode": "Mål for tilkoblingstilstand",
          "quickArmDevice": "Underretningsenhed til Hurtigtilkobling",
          "chooseNotificationDevice": "Vælg underretningsenhed",
          "quickArmDeviceHelp": "Afgangsprompten sendes kun til denne konfigurerede underretningsenhed.",
          "quickArmAuthentication": "Godkendelse til Hurtigtilkobling",
          "assignedUser": "Tildelt RUBISE-bruger",
          "chooseUser": "Vælg bruger",
          "assignedUserHelp": "Påkrævet til Hurtigtilkobling uden PIN, så tilladelser kan kontrolleres uden at gætte.",
          "blockedResultRoute": "Giv besked, når tilkoblingsanmodningen blokeres",
          "primaryNotificationTarget": "Primært underretningsmål",
          "notificationGroups": "Underretningsgrupper"
        },
        "policies": {
          "specificPerson": "En bestemt person går",
          "anySelected": "Enhver valgt person går",
          "everyoneSelected": "Alle valgte er ude"
        },
        "conditions": {
          "help": "Disse valgfrie sikkerhedsforanstaltninger er adskilt fra afgangsudløseren. Hvis en betingelse ikke kan vurderes, tilkobler profilen ikke.",
          "add": "Tilføj betingelse",
          "entity": "Entitets-ID",
          "operator": "Operator",
          "value": "Værdi",
          "operators": {
            "stateEquals": "Tilstand er lig med",
            "stateNotEquals": "Tilstand er ikke lig med",
            "stateIn": "Tilstand er en af",
            "numericAbove": "Numerisk tilstand over",
            "numericBelow": "Numerisk tilstand under",
            "isUnknown": "Er ukendt",
            "isUnavailable": "Er utilgængelig"
          }
        },
        "validation": {
          "entityRequired": "Vælg mindst én person eller enhedssporer.",
          "primaryRequired": "Vælg den bestemte person, der skal overvåges.",
          "safetyAckRequired": "Bekræft sikkerhedsnoten, før du aktiverer denne profil.",
          "quickArmDeviceRequired": "Vælg den underretningsenhed, der skal modtage prompten om Hurtigtilkobling.",
          "quickArmUserRequired": "Vælg RUBISE-brugeren til Hurtigtilkobling uden PIN.",
          "quickArmNoPinAckRequired": "Bekræft advarslen om Hurtigtilkobling uden PIN, før du gemmer.",
          "notificationTargetRequired": "Vælg mindst én underretningsenhed eller -gruppe til denne afgangsprofil."
        },
        "setupAndTest": "Sæt op og test",
        "setupPrimary": "Sæt tilkobling ved telefonafgang op",
        "onboardingAction": "Tilføj profil",
        "viewSetupSteps": "Se opsætningstrin",
        "status": {
          "noProfiles": "Slået fra - ingen profiler",
          "paused": "På pause",
          "monitoring": "Overvåger {count} profiler"
        },
        "master": {
          "title": "Automatisering ved telefonafgang",
          "description": "Når den er slået fra, er alle profiler for telefonafgang sat på pause. Manuelle alarmkontroller og gemte profilindstillinger er uændrede."
        },
        "readiness": {
          "ready": "Klar",
          "paused": "På pause",
          "needs_home_zone": "Kræver opmærksomhed",
          "needs_presence_entity": "Kræver opmærksomhed",
          "entity_unavailable": "Kræver opmærksomhed",
          "presence_stale": "Kræver opmærksomhed",
          "coordinates_unavailable": "Kortmarkør utilgængelig",
          "invalid_profile": "Kræver opmærksomhed",
          "condition_error": "Blokeret",
          "blocked": "Blokeret",
          "waiting_for_departure": "Venter på afgang",
          "grace_active": "Henstandsperiode",
          "already_armed": "Sprunget over",
          "suppressed": "Undertrykt",
          "needs_notification_target": "Kræver underretningsmål"
        },
        "readinessDescriptions": {
          "ready": "Profilen har de oplysninger, der skal til for en sikker afgangsepisode.",
          "feature_disabled": "Automatisering ved telefonafgang eller Smart tilkobling er sat på pause.",
          "location_profile_disabled": "Denne profil er gemt, men deaktiveret.",
          "needs_home_zone": "Placeringen eller radius for Home Assistants Hjemme-zone er utilgængelig.",
          "needs_presence_entity": "Vælg en gyldig person- eller device_tracker-entitet.",
          "entity_unavailable": "Den valgte tilstedeværelsesentitet er ukendt eller utilgængelig.",
          "presence_stale": "Den valgte telefon eller person har ikke leveret en nylig opdatering.",
          "coordinates_unavailable": "Denne sporer deler kun zonetilstand. Tilkobling ved afgang kan stadig virke, men markøren kan ikke vises.",
          "invalid_profile": "Profilen har manglende eller ugyldige indstillinger.",
          "condition_error": "En Tilkobl ikke-betingelse kunne ikke vurderes.",
          "location_condition_failed": "En Tilkobl ikke-betingelse er aktiv.",
          "already_armed": "Alarmen er ikke frakoblet, så der sendes ingen automatisk tilkoblingsanmodning.",
          "waiting_for_departure": "Profilen venter på en rigtig overgang fra Hjemme til Ude.",
          "already_away_no_episode": "Den valgte entitet er allerede ude. Vend tilbage Hjemme, og forlad det derefter igen for at starte en ny afgangsepisode.",
          "grace_active": "En afgang blev registreret, og henstandsperioden kører.",
          "suppressed": "Beskyttelse mod manuel frakobling undertrykker en anden automatisk tilkoblingsanmodning for denne afgang.",
          "allowed": "De aktuelle kontroller er bestået.",
          "location_not_away": "Den valgte entitet er ikke væk fra Hjemme.",
          "location_not_everyone_away": "Ikke alle valgte er ude endnu.",
          "location_stale": "Tilstedeværelsesdata er for gamle.",
          "location_alarm_not_disarmed": "Alarmen er ikke frakoblet.",
          "paused_alarm_not_disarmed": "Opdatering af placering er sat på pause, fordi alarmen ikke er frakoblet. Kontrollerne genoptages, når alarmen er frakoblet.",
          "location_grace_radius_unavailable": "Eksempelvisningen af kortmargenen kræver live-koordinater for den valgte sporer.",
          "location_within_grace_radius": "Den valgte sporer er visuelt inden for Hjemme-zonen plus den diagnostiske kortmargen.",
          "quick_arm_device_required": "Vælg den underretningsenhed, der skal modtage prompten om Hurtigtilkobling.",
          "quick_arm_user_required": "Vælg den RUBISE-bruger, der er godkendt af denne profil for Hurtigtilkobling uden PIN.",
          "quick_arm_no_pin_ack_required": "Bekræft advarslen om Hurtigtilkobling uden PIN, før du aktiverer denne profil.",
          "quick_arm_prompt_failed": "RUBISE kunne ikke sende prompten om Hurtigtilkobling.",
          "monitor_only": "Denne profil registrerer afgangsresultatet, men tilkobler ikke og sender ikke en handlingsprompt.",
          "stale_departure_episode": "Denne handling for Hurtigtilkobling matcher ikke længere den aktuelle afgangsepisode.",
          "notification_target_required": "Vælg mindst én underretningsenhed eller -gruppe, før du aktiverer denne profil.",
          "notification_target_unavailable": "Det konfigurerede underretningsmål for afgang har ingen aktiverede enheder.",
          "diagnostic_map_margin_only": "Visningsmargenen er kun visuel. Home Assistant-tilstanden Hjemme/Ude er fortsat den afgørende.",
          "stale_home_verification_disabled": "Verifikation af forældet Hjemme er deaktiveret for denne profil.",
          "fresh_home": "Den valgte telefon eller person er Hjemme, og dens opdatering er stadig frisk.",
          "stale_home": "Den valgte telefon eller person er stadig Hjemme, men har ikke opdateret for nylig.",
          "no_companion_refresh_target": "Ingen kompatibel underretningsenhed med Companion-appen er konfigureret til denne profil.",
          "multiple_companion_refresh_targets": "Der blev fundet mere end ét kompatibelt Companion-appmål. Vælg ét underretningsmål.",
          "stale_home_no_refresh_target": "Hjemme-opdateringen er forældet, men RUBISE har ingen kompatibel Companion-appenhed at bede om en frisk opdatering.",
          "location_refresh_pending": "En anmodning om opdatering af placering venter allerede på et svar.",
          "location_refresh_cooldown": "En anmodning om opdatering af placering blev for nylig sendt. RUBISE venter, før den spørger igen.",
          "location_refresh_no_timely_response": "Home Assistant accepterede opdateringskommandoen, men ingen sporeropdatering blev observeret inden for vinduet til rettidigt svar.",
          "location_refresh_command_received_no_tracker_yet": "Telefonen ser ud til at have modtaget opdateringskommandoen, men Home Assistant har endnu ikke modtaget en frisk sporeropdatering.",
          "location_refresh_phone_ack_no_tracker_update": "Telefonen ser ud til at have modtaget opdateringskommandoen, men Home Assistant modtog ikke en frisk sporeropdatering, før vinduet til sent svar udløb.",
          "location_refresh_no_phone_ack": "RUBISE kunne ikke bekræfte, at telefonen modtog kommandoen om opdatering af placering, og ingen frisk sporeropdatering blev observeret.",
          "location_refresh_no_response": "Ingen frisk placeringsopdatering fra Home Assistant blev observeret, før vinduet til sent svar udløb.",
          "location_refresh_no_response_final": "Ingen sporeropdatering blev observeret, før vinduet til sent svar udløb.",
          "location_refresh_request_failed": "Home Assistant afviste anmodningen om opdatering af Companion-placering.",
          "tracker_updated_after_refresh": "Home Assistant opdaterede denne sporer efter anmodningen om opdatering.",
          "tracker_updated_still_home": "Sporeren opdaterede efter anmodningen om opdatering og er stadig Hjemme.",
          "tracker_updated_away": "Sporeren opdaterede efter anmodningen om opdatering og er Ude. En normal tilstandsændring fra Hjemme til Ude er stadig påkrævet for tilkobling.",
          "tracker_updated_unavailable": "Sporeren opdaterede efter anmodningen om opdatering, men er ukendt eller utilgængelig.",
          "home_update_not_stale": "Den valgte Hjemme-opdatering er ikke gammel nok til at anmode om verifikation af forældet Hjemme.",
          "not_home": "Den valgte telefon eller person er ikke Hjemme i øjeblikket.",
          "companion_location_refresh_unavailable": "Adapteren til opdatering af Companion-placering er utilgængelig.",
          "last_update_trigger_push_notification": "Companion-appen rapporterede en udløser for placeringsopdatering via push-underretning.",
          "last_update_trigger_observed": "Sensoren for Companion-appens seneste opdateringsudløser ændrede sig efter anmodningen om opdatering.",
          "user_absent": "På pause, mens denne person er markeret som Fraværende. Genoptages af sig selv, når fraværet slutter."
        },
        "map": {
          "title": "Eksempelvisning af Hjemme-zonen",
          "currentHomeZone": "Aktuel Hjemme-zone",
          "radius": "Radius: {radius} m",
          "homeZoneNeedsAttention": "Hjemme-zonen kræver opmærksomhed. RUBISE kan ikke trygt bruge tilkobling ved telefonafgang, før Home Assistant har en gyldig Hjemme-placering og radius.",
          "liveLocationNote": "Live-placeringer vises kun i denne opsætningsvisning og gemmes ikke af RUBISE.",
          "coordinatesUnavailable": "Koordinater utilgængelige. Denne sporer leverer i øjeblikket kun zonetilstand.",
          "coordinatesUnavailableShort": "Kortmarkør utilgængelig: denne sporer leverer kun zonetilstand.",
          "lastUpdated": "Sidst opdateret",
          "updatedSeconds": "Opdateret for {seconds} s siden",
          "accuracy": "Nøjagtighed +/- {meters} m",
          "diagnosticOnly": "Kortet er kun til diagnostik; Home Assistant-entitetens tilstand er fortsat den afgørende for automatisering.",
          "markerAvailable": "Kortvisning tilgængelig",
          "noSelectedTrackers": "Ingen valgte sporere endnu."
        },
        "test": {
          "safeReadiness": "Kør sikker beredskabstest",
          "simulateDeparture": "Simulér afgang",
          "noAlarmActionPerformed": "Ingen alarmhandling blev udført.",
          "wouldRequest": "Testen ville anmode om tilkobling",
          "wouldNotRequest": "Testen ville ikke tilkoble",
          "simulationComplete": "Simulering gennemført",
          "simulationWouldArm": "RUBISE ville anmode om {action}"
        },
        "setup": {
          "title": "Sæt tilkobling ved telefonafgang op",
          "subtitle": "RUBISE bruger Home Assistants Hjemme-zone og tilstedeværelsesentiteter. Det bruger ingen ekstern kortudbyder og frakobler aldrig automatisk.",
          "homeBoundary": "1. Din Hjemme-grænse",
          "homeBoundaryIntro": "RUBISE opretter ikke sin egen kortgrænse. Det bruger centrum og radius for Home Assistants Hjemme-zone og overvåger derefter den konfigurerede person eller telefon for en ændring fra Hjemme til Ude.",
          "openZoneSettings": "Åbn zoneindstillinger i Home Assistant",
          "zoneSteps": {
            "openSettings": "Åbn Indstillinger i Home Assistant.",
            "openZones": "Åbn Områder, etiketter og zoner.",
            "selectHome": "Vælg Hjemme-zonen.",
            "adjust": "Rediger kortpositionen, GPS-koordinaterne eller radius efter behov.",
            "save": "Gem, og vend derefter tilbage til RUBISE, og opdater denne tjekliste."
          },
          "phoneTracking": "2. Sæt sporing af telefonens placering op",
          "phoneTrackingIntro": "For pålidelig registrering af afgang skal Home Assistant modtage placeringsopdateringer i baggrunden fra telefonen.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Installér Home Assistant Companion-appen, og log ind.",
          "iphoneAlways": "Tillad Placeringsadgang: Altid i iOS-indstillingerne.",
          "iphonePrecise": "Hold Præcis placering aktiveret.",
          "androidTitle": "Android",
          "androidInstall": "Installér Home Assistant Companion-appen, og log ind.",
          "androidAlways": "Tillad placering hele tiden, og hold placeringstjenester aktiveret.",
          "androidBackground": "Aktivér Baggrundsplacering og Zonebaseret sporing i Companion-appen.",
          "confirmTracker": "Bekræft, at telefonen vises i Home Assistant.",
          "mapPrivacy": "Tilkobling ved afgang kan bruge zonetilstanden Hjemme/Ude. Nøjagtige koordinater er kun nødvendige til live-markøren på opsætningskortet.",
          "personSetup": "3. Opret eller kontrollér en Home Assistant-person",
          "personIntro": "En Home Assistant-person anbefales, når ét husstandsmedlem har mere end én sporer. Til direkte adfærd ved telefonafgang kan du også vælge en bestemt device_tracker.",
          "openPeopleSettings": "Åbn personindstillinger i Home Assistant",
          "personCaution": "Obs: hvis en person har en stationær sporer som Wi-Fi eller routernærvær, kan Home Assistant holde den person Hjemme længere, end telefonens GPS-sporer ville.",
          "createProfile": "4. Vælg, hvornår RUBISE skal anmode om tilkobling",
          "createProfileIntro": "Vælg den udløserstil, der passer til din husstands rutine.",
          "specificExample": "Den valgte person forlader Hjemme, henstandsperioden gennemføres, og derefter anmoder RUBISE om Tilkobl ude. Andre husstandsmedlemmer blokerer ikke dette, medmindre de tilføjes som betingelser om ikke at tilkoble.",
          "anyExample": "Den første valgte person eller telefon, der forlader Hjemme, kan starte profilen.",
          "everyoneExample": "RUBISE venter, til alle valgte er ude, før henstandsperioden starter.",
          "anyWarning": "Enhver valgt person kan tilkoble, mens en anden stadig er hjemme. Brug med omtanke.",
          "safetyBehavior": "5. Hvad der sker, efter en telefon er gået",
          "lifecycle": "Telefonen er Hjemme -> telefonen forlader Home Assistants Hjemme-zone -> henstandsperioden starter -> RUBISE kontrollerer sikkerhedsbetingelser -> RUBISE anmoder om almindelig tilkobling én gang.",
          "graceExplanation": "Henstandsperiode: venter før tilkobling, så en kort tur uden for zonen eller en hurtig tilbagevenden Hjemme ikke tilkobler alarmen. Valgfri verifikation af forældet Hjemme kan bede en kompatibel telefon med Companion-appen om én frisk opdatering, men kun en rigtig tilstandsændring fra Hjemme til Ude kan starte tilkobling.",
          "alreadyArmedProtection": "Allerede tilkoblet beskyttelse: RUBISE anmoder kun om automatisk tilkobling, mens alarmen er Frakoblet.",
          "manualDisarmProtection": "Beskyttelse mod manuel frakobling: efter automatisk tilkobling ved afgang forhindrer en manuel frakobling endnu et forsøg, indtil personen vender tilbage Hjemme og går igen.",
          "safeTest": "6. Test, før du aktiverer rigtig tilkobling",
          "realWorldTest": "Kontrolleret test i den virkelige verden",
          "realSteps": {
            "enableAfterSafe": "Aktivér kun funktionen, når sikre tests er bestået.",
            "shortGrace": "Angiv en kort midlertidig henstandsperiode, f.eks. 1 minut.",
            "disarmed": "Sørg for, at alarmen er frakoblet, og at du kan frakoble som normalt.",
            "leave": "Forlad Hjemme-zonen med den valgte telefon.",
            "confirm": "Vent uden for Hjemme-zonen, til henstandsperioden er gennemført, og bekræft, at RUBISE anmoder om den valgte tilkoblingstilstand.",
            "disarm": "Vend tilbage, eller brug en godkendt manuel legitimationsoplysning til at frakoble.",
            "noSecondArm": "Bekræft, at der ikke kommer en anden automatisk tilkoblingsanmodning, mens telefonen forbliver ude."
          },
          "realCaution": "Kør ikke en rigtig afgangstest, hvis nogen kan blive overrasket over, at alarmen tilkobles.",
          "troubleshooting": "7. Almindelige problemer",
          "reliabilityRefresh": "Valgfri verifikation af forældet Hjemme kan bede en kompatibel telefon med Companion-appen om én frisk opdatering, når den ser ud til at sidde fast på Hjemme. Et svar på en opdatering tilkobler aldrig alarmen af sig selv.",
          "androidPrecise": "Hold præcis placering aktiveret.",
          "androidSingleAccurate": "Aktivér sensoren Single Accurate Location, og undgå et nøjagtighedskrav, der er for strengt.",
          "androidNotifications": "Tillad underretninger, så den lydløse kommando om opdatering af placering kan nå appen.",
          "androidBattery": "Deaktivér batterioptimering for Home Assistant-appen, eller sæt den til ubegrænset.",
          "androidBackgroundData": "Tillad mobildata i baggrunden for Home Assistant-appen.",
          "androidChecklist": "Android-tjekliste",
          "iosChecklist": "Tjekliste for iPhone / iPad",
          "iosBackgroundRefresh": "Hold Opdatering i baggrunden aktiveret, hvor det er tilgængeligt.",
          "iosNotifications": "Tillad underretninger fra Home Assistant-appen.",
          "remoteAccess": "Bekræft, at fjernadgang til Home Assistant virker uden for Wi-Fi.",
          "remoteAccessWarning": "Hvis opdateringer virker på Wi-Fi, men ikke uden for Wi-Fi, så kontrollér Companion-appens eksterne URL, Home Assistant Cloud eller fjernadgang, tilladelse til mobildata og TLS/SSL-forbindelse.",
          "refreshTroubleshooting": "Hvorfor opdatering måske ikke virker",
          "refreshTroubleshootingIntro": "RUBISE kan bede Companion-appen om at anmode om en placeringsopdatering. Telefonen, operativsystemet, netværket og apptilladelserne kan stadig afvise, forsinke eller springe opdateringen over. RUBISE handler først, når Home Assistant modtager en frisk sporertilstand.",
          "refreshTarget": "Mål for opdateringskommando",
          "refreshTargetUnavailable": "Intet kompatibelt notify-mål for Companion-appen er i øjeblikket fundet for denne profil.",
          "refreshWatchedEntities": "Overvåget sporersvar",
          "refreshWatchedUnavailable": "Ingen sporer med opdateringsfunktion er fundet endnu.",
          "directServiceIntro": "For at verificere, om Home Assistant Companion selv svarer, skal du køre dette fra Home Assistant Udviklerværktøjer -> Tjenester:",
          "directServiceAfter": "Når du har kørt det, så kontrollér, om enhedssporeren opdateres, Companion-appens seneste opdateringsudløser skifter til Push Notification, og telefonen kan nå Home Assistant uden for Wi-Fi.",
          "directServiceNeedsProfile": "Opret eller vælg en profil for at generere et nøjagtigt Home Assistant-tjenestekald til dens mobilmål."
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "Telefonen forlader aldrig Hjemme",
            "body": "Kontrollér tilladelsen til placering i baggrunden, placeringssporing i Companion-appen, Zonebaseret sporing på Android, Altid og Præcis placering på iPhone, den valgte entitet, og om Home Assistant modtager opdateringer, mens telefonen er væk."
          },
          "markerMissing": {
            "title": "Telefonmarkøren vises ikke på kortet",
            "body": "Sporeren sender muligvis kun zonenavne i stedet for nøjagtige koordinater. Tilkobling ved afgang kan stadig bruge tilstanden Hjemme/Ude."
          },
          "personStaysHome": {
            "title": "Personen forbliver Hjemme, efter telefonen er gået",
            "body": "Personen bruger muligvis en stationær sporer som Wi-Fi, Bluetooth eller routernærvær. Vælg telefonens device_tracker direkte for telefonspecifik adfærd ved afgang."
          },
          "needsAttention": {
            "title": "Profilen viser Kræver opmærksomhed",
            "body": "Åbn profilens statusdetaljer. RUBISE bør vise det præcise problem, f.eks. manglende entitet, utilgængelig entitet, forældet opdatering, manglende Hjemme-zone, ugyldig betingelse eller alarmtilstand, der ikke er egnet."
          },
          "didNotArm": {
            "title": "Den tilkoblede ikke",
            "body": "Kontrollér, at en rigtig overgang fra Hjemme til Ude fandt sted, efter RUBISE startede, at henstandsperioden blev gennemført, at alarmen var Frakoblet, at ingen betingelse om ikke at tilkoble matchede, at placeringsdata var friske, og at den valgte tilstand bestod de normale tilkoblingskontroller."
          }
        },
        "liveMap": {
          "action": "Live-placeringstest",
          "actionShort": "Live-test",
          "openForProfile": "Åbn live-placeringstesten for denne profil",
          "title": "Live-test af Hjemme-zonen",
          "description": "Verificér den Home Assistant Hjemme-zone og de live enhedsplaceringer, som tilkobling ved telefonafgang bruger.",
          "safetyNote": "Dette er kun en live-diagnostikvisning. Den ændrer aldrig alarmtilstanden, og RUBISE gemmer ingen placeringshistorik.",
          "trackedOnly": "Kun sporede enheder",
          "allLocationDevices": "Alle HA-enheder med placeringsfunktion",
          "deviceScope": "Omfang af placeringsenheder",
          "homeZone": "Hjemme-zone",
          "devices": "Enheder og sporingsstatus",
          "available": "Tilgængelig",
          "unavailable": "Utilgængelig",
          "needsAttention": "Kræver opmærksomhed",
          "radius": "Radius",
          "sourceHomeAssistant": "Kilde: Home Assistant",
          "centerConfigured": "Centrum konfigureret",
          "coordinatesHidden": "Koordinater er skjult i RUBISE-diagnostikken.",
          "homeZoneNeedsAttention": "Home Assistant har ikke leveret en brugbar placering og radius for Hjemme-zonen.",
          "liveDiagnosticOnly": "Kun live-diagnostik",
          "diagnosticOnly": "Kun visuel diagnostik. Home Assistant-entitetens tilstand er fortsat den afgørende for tilkobling ved afgang.",
          "coordinatesAvailable": "Koordinater tilgængelige",
          "coordinatesUnavailable": "Koordinater utilgængelige",
          "mapPreviewLimited": "Kortvisning begrænset",
          "nativeRendererUnavailable": "Den indbyggede kortgengivelse er utilgængelig",
          "fallbackDiagram": "Diagram over Hjemme-zonens placering",
          "retryRenderer": "Prøv kortgengivelsen igen",
          "copySafeDiagnostics": "Kopiér sikker diagnostik",
          "copied": "Kopieret",
          "refreshState": "Opdater live-tilstand",
          "profileSelector": "Profil, der testes",
          "allProfiles": "Alle profiler",
          "trackedByRubise": "Spores af RUBISE",
          "trackedByProfile": "Spores af {profile}",
          "diagnosticsOnly": "Kun diagnostik",
          "lastUpdated": "Sidst opdateret",
          "updatedSeconds": "Opdateret for {seconds} s siden",
          "updatedMinutes": "Opdateret for {minutes} min siden",
          "updatedHours": "Opdateret for {hours} t siden",
          "updatedDays": "Opdateret for {days} dage siden",
          "unknownAge": "Seneste opdatering ukendt",
          "accuracy": "Nøjagtighed +/- {meters} m",
          "notStored": "Live-placeringer vises kun i denne opsætningsvisning og gemmes ikke af RUBISE.",
          "noProfiles": "Der er endnu ikke konfigureret nogen aktiverede profiler for telefonafgang.",
          "noEntities": "Ingen enheder med placeringsfunktion er synlige for dette valg.",
          "noMarkerExplanation": "Tilkobling ved afgang kan stadig bruge tilstanden Hjemme/Ude, men der er ingen live-markør tilgængelig.",
          "visualOnly": "Diagnostisk diagram",
          "insideVisual": "Visuelt inden for Hjemme-zonen",
          "outsideVisual": "Visuelt uden for Hjemme-zonen",
          "mapUnavailable": "Kortvisning utilgængelig. Tilkobling ved telefonafgang påvirkes ikke.",
          "diagnosticListAvailable": "Den levende diagnostiske liste er stadig tilgængelig, og ingen alarmhandling udføres.",
          "readinessResult": "Beredskabsresultat",
          "simulationResult": "Afgangssimulering",
          "unnamedProfile": "Profil uden navn",
          "stale": "Forældet",
          "states": {
            "home": "Hjemme",
            "not_home": "Ude",
            "away": "Ude",
            "unknown": "Ukendt",
            "unavailable": "Utilgængelig",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "Historisk øjebliksbillede",
          "historicalDiagnosticSnapshot": "Historisk diagnostisk øjebliksbillede. Home Assistants live-tilstand er fortsat den afgørende.",
          "takeoverPending": "En ny forbindelse fra en anden Home Assistant-bruger blev verificeret af denne enhed {{time}}. Ingen myndighed blev overført. Gennemgå kontoen, og tilbagekald denne registrering, hvis ændringen ikke var forventet.",
          "orphanedTransport": "Den erstattede Home Assistant mobile-app-transport kunne ikke slettes automatisk. Den har ingen RUBISE-myndighed; fjern den gamle Home Assistant-enhedspost under vedligeholdelse.",
          "denyRoleRequest": "Afvis rolleanmodning",
          "roleRequestPending": "Anmodet rolle: {{role}}. Alarmkontroller er sat på pause, indtil denne anmodning er afklaret i enhedsopsætningen.",
          "denyRoleConfirm": "Afvise anmodningen om {{role}}? Den nuværende godkendte rolle og enhedsregistreringen bevares."
        },
        "graceRadiusSummary": "+ {distance} {unit} kortmargen",
        "units": {
          "meters": "Meter",
          "feet": "Fod",
          "metersShort": "m",
          "feetShort": "ft"
        },
        "behavior": {
          "autoArm": "Tilkobl automatisk",
          "quickArmPrompt": "Send underretning om hurtigtilkobling",
          "monitorOnly": "Kun overvågning",
          "help": "Vælg, hvad der sker, når afgangens henstandsperiode er gået, og alle sikkerhedskontroller er bestået."
        },
        "noNotificationDestination": "Der er endnu ikke konfigureret nogen underretningsenheder.",
        "quickArm": {
          "title": "Underretning om Hurtigtilkobling",
          "description": "Send den afrejsende person en underretningsknap i stedet for at tilkoble automatisk.",
          "requirePin": "Kræv PIN",
          "noPin": "Kræv ikke PIN",
          "noPinWarning": "Hurtigtilkobling uden PIN lader denne enhed anmode om den valgte tilkoblingstilstand uden at indtaste en PIN. Brug den kun på en betroet personlig enhed.",
          "noPinAck": "Jeg forstår, at denne betroede enhed kan anmode om denne tilkoblingstilstand uden PIN under den aktuelle afgangsepisode."
        },
        "confirmation": {
          "title": "Bekræftelse af tilkobling",
          "description": "Vælg, hvem der modtager resultatet, når en anmodning om tilkobling ved afgang lykkes eller blokeres.",
          "phoneArmingDevices": "Alle telefoner med telefontilkobling",
          "initiatorOnly": "Kun afgangs- eller initierende enhed",
          "initiatorPlusSelected": "Afgangs- eller initierende enhed plus valgte modtagere",
          "selectedRecipients": "Kun valgte modtagere",
          "allEnabledDevices": "Alle aktiverede underretningsenheder"
        },
        "blockedRoute": {
          "off": "Fra",
          "initiatorOnly": "Kun afgangs- eller initierende enhed",
          "fallback": "Valgte reservemodtagere"
        },
        "notificationRouting": {
          "title": "Rutning af underretninger",
          "description": "Vælg, hvor RUBISE sender prompter om Hurtigtilkobling og resultater af tilkobling ved afgang for denne profil.",
          "required": "Denne profil har brug for et underretningsmål, før den kan aktiveres.",
          "help": "Profiler for Automatisk tilkobling og Hurtigtilkobling giver altid besked til den berørte afgangsenhed eller den valgte rute. Profiler, der kun overvåger, kan forblive tavse.",
          "enabledDevices": "aktiverede enheder"
        },
        "reliability": {
          "title": "Placeringens pålidelighed",
          "description": "Valgfrie kontroller for telefoner, der ser ud til at sidde fast på Hjemme, fordi Home Assistant ikke har modtaget en nylig opdatering. Disse kontroller tilkobler aldrig af sig selv.",
          "summary": "kontrol af forældet hvert {minutes}. min",
          "staleHomeVerification": "Verificér forældede Hjemme-opdateringer",
          "staleHomeHelp": "Når den valgte telefon stadig er Hjemme, men ikke har opdateret for nylig, kan RUBISE bede én kompatibel enhed med Companion-appen om en frisk placeringsopdatering.",
          "maxHomeAgeMinutes": "Maksimal alder på Hjemme-opdatering (minutter)",
          "minRefreshIntervalMinutes": "Minimum interval for opdatering (minutter)",
          "responseWindowSeconds": "Svarvindue (sekunder)",
          "lateWindowMinutes": "Vindue til sent svar (minutter)",
          "wifiHint": "Brug Wi-Fi-afbrydelse som hint om opdatering",
          "wifiHintHelp": "Kun et valgfrit hint. En ændring af Wi-Fi-tilstand kan anmode om en frisk telefonopdatering, men tæller aldrig som afgang.",
          "wifiStatusEntity": "Entitet for Wi-Fi-status",
          "wifiHintNotice": "Brug en binary sensor eller hjælper, der repræsenterer Wi-Fi-forbindelsens tilstand. Dette er aldrig en tilkoblingsudløser.",
          "notifyOnStale": "Giv besked, når Hjemme-opdateringen bliver forældet",
          "notifyOnRefreshFailure": "Giv besked, når en anmodning om opdatering mislykkes",
          "notifyOnRecovery": "Giv besked, når en forældet sporer genoprettes",
          "requestLocationUpdate": "Anmod om opdatering af telefonens placering",
          "testAction": "Test pålidelighed",
          "testResult": "Test af pålidelighed",
          "refreshResult": "Anmodning om opdatering af placering",
          "refreshRequested": "Opdatering af Companion-placering anmodet. Venter op til {seconds} s på en rettidig sporeropdatering; sene svar korreleres stadig bagefter.",
          "diagnosticOnly": "Et opdateringsresultat er kun diagnostisk. Tilkobling kræver stadig en normal tilstandsændring fra Hjemme til Ude.",
          "fullTestAction": "Kør fuld test af opdatering af Companion-placering",
          "fullTestRunning": "Kører fuld test af opdatering. Det kan vente op til {seconds} s på et rettidigt sporersvar.",
          "target": "Mål: {target}",
          "commandLabel": "Kommando: {command}",
          "stagePreflight": "Forhåndskontrol",
          "stageNotify": "Kald af notify-tjeneste",
          "stageReceipt": "Companion-kvittering",
          "stageUpdateTrigger": "Seneste opdateringsudløser",
          "stageTracker": "Sporeropdatering",
          "stageResult": "Resultat",
          "stagePassed": "Bestået",
          "notifyAccepted": "Accepteret af Home Assistant via {service}.",
          "receiptRequested": "Kvittering anmodet. Underretningshistorikken viser, om en kvitteringshændelse fra Companion matchede denne kommando.",
          "receiptNotRequested": "Kvittering blev ikke anmodet for dette mål.",
          "triggerEntitiesWatched": "{count} mulige sensorer for seneste opdateringsudløser overvåges.",
          "triggerUnavailable": "Ingen sensor for Companion-appens seneste opdateringsudløser er sikkert knyttet til denne profil.",
          "trackerTimely": "Sporeren opdaterede inden for det rettidige vindue efter {seconds} s.",
          "trackerLate": "Sporeren opdaterede sent efter {seconds} s.",
          "noTimelyResponse": "Ingen sporeropdatering blev observeret inden for {seconds} s. Sene svar overvåges stadig.",
          "noResponse": "Ingen sporeropdatering blev observeret, før vinduet til sent svar på {minutes} minutter udløb.",
          "waitingForTracker": "Venter op til {seconds} s på en rettidig sporeropdatering.",
          "watchedTrackers": "Overvågede entiteter for sporersvar: {entities}"
        },
        "history": {
          "title": "Aktivitetshistorik for telefonafgang",
          "description": "Seneste beslutninger om tilkobling ved telefonafgang, sporeropdateringer, opdateringsanmodninger, henstandsperioder og tilkoblingsresultater. Denne log er kun til diagnostik og styrer aldrig tilkoblingen.",
          "unavailable": "Aktivitetshistorikken for telefonafgang er midlertidigt utilgængelig.",
          "capacityWarning": "Ældre poster om aktivitet ved telefonafgang blev ryddet, fordi sikkerhedsgrænsen blev nået.",
          "retention": "Opbevaring",
          "retentionHelp": "Poster ryddes automatisk efter den valgte opbevaringsperiode.",
          "days": "{count} dag(e)",
          "coordinatePolicy": "Koordinatøjebliksbilleder",
          "coordinatePolicyHelp": "Standarden er ingen. Omtrentlige og nøjagtige øjebliksbilleder er valgfri fejlfindingsdata og vises aldrig i samlet historik, underretninger eller logge.",
          "detailedUpdates": "Registrér detaljerede sporeropdateringer",
          "detailedUpdatesHelp": "Når det er aktiveret, gemmes meningsfulde observationer af sporeropdateringer ud over oversigtsaktiviteten.",
          "coordinateScope": "Omfang af koordinatregistrering",
          "profileSection": "Aktivitetshistorik",
          "profileSectionHelp": "Vælg, om denne profil registrerer ekstra sporeropdateringer eller tilsidesætter den globale politik for koordinatøjebliksbilleder.",
          "profileDetailedUpdates": "Registrér detaljerede opdateringer for denne profil",
          "profileDetailedUpdatesHelp": "Brug dette, når du fejlfinder én telefon eller person uden at aktivere detaljeret registrering for hver profil.",
          "profileCoordinatePolicy": "Politik for koordinatøjebliksbilleder for profilen",
          "profileCoordinatePolicyHelp": "Global bruger systemets indstilling for Aktivitetshistorik for telefonafgang.",
          "clearConfirm": "Rydde Aktivitetshistorik for telefonafgang? Alarmhistorik, underretningshistorik og profilindstillinger påvirkes ikke.",
          "retry": "Prøv igen",
          "downloadSnapshot": "Download øjebliksbillede af historik",
          "downloadSnapshotFailed": "Øjebliksbilledet af Aktivitetshistorik for telefonafgang kunne ikke downloades.",
          "downloadSnapshotPrivacy": "Dette diagnostiske øjebliksbillede indeholder kun den sikre samlede historikvisning. Nøjagtige koordinater, PIN-koder, brikker, legitimationsoplysninger, underretningstokens og rå sporerpayloads er ikke med.",
          "clear": "Ryd aktivitetshistorik",
          "loadMore": "Indlæs flere",
          "noRecords": "Ingen poster om aktivitet ved telefonafgang matcher denne visning.",
          "unknownProfile": "Ukendt profil",
          "noReason": "Ingen yderligere årsag blev registreret.",
          "coordinatesStored": "Koordinatøjebliksbillede gemt",
          "coordinatesHidden": "Intet koordinatøjebliksbillede",
          "coordinatesHiddenHelp": "Koordinater er deaktiveret for denne post, utilgængelige fra Home Assistant eller skjult af politikken.",
          "coordinateSnapshotVisible": "Koordinatøjebliksbilledet er kun synligt i denne detaljevisning, fordi det udtrykkeligt blev aktiveret.",
          "ranges": {
            "1": "Seneste 24 timer",
            "7": "Seneste 7 dage",
            "30": "Seneste 30 dage",
            "90": "Seneste 90 dage"
          },
          "filters": {
            "timeRange": "Tidsrum",
            "profile": "Profil",
            "entity": "Person eller sporer",
            "category": "Kategori",
            "outcome": "Resultat",
            "detailLevel": "Detaljeniveau",
            "coordinates": "Koordinater",
            "allProfiles": "Alle profiler",
            "allEntities": "Alle personer og sporere",
            "allCategories": "Alle kategorier",
            "allOutcomes": "Alle resultater",
            "allDetails": "Oversigt og detaljeret",
            "allCoordinates": "Alle koordinattilstande",
            "withCoordinates": "Med koordinatøjebliksbillede",
            "withoutCoordinates": "Uden koordinatøjebliksbillede",
            "clear": "Ryd filtre"
          },
          "summary": {
            "total": "{count} i alt",
            "success": "{count} lykkedes",
            "failure": "{count} mislykkedes",
            "blocked": "{count} blokeret",
            "cancelled": "{count} annulleret",
            "with_coordinates": "{count} med koordinater"
          },
          "categories": {
            "tracker": "Sporer",
            "refresh": "Opdatering af placering",
            "episode": "Afgangsepisode",
            "grace": "Henstandsperiode",
            "arm": "Tilkoblingsanmodning",
            "quick_arm": "Hurtigtilkobling",
            "profile": "Profil",
            "system": "System"
          },
          "outcomes": {
            "success": "Lykkedes",
            "failure": "Mislykkedes",
            "blocked": "Blokeret",
            "skipped": "Sprunget over",
            "cancelled": "Annulleret",
            "info": "Info",
            "pending": "Afventer",
            "no_timely_response": "Intet rettidigt svar",
            "no_response": "Intet svar"
          },
          "detailLevels": {
            "summary": "Oversigt",
            "detailed": "Detaljeret"
          },
          "coordinatePolicies": {
            "global": "Brug global indstilling",
            "none": "Gem ikke koordinater",
            "approximate": "Gem omtrentlige øjebliksbilleder",
            "exact": "Gem nøjagtige øjebliksbilleder"
          },
          "coordinateScopes": {
            "significant": "Kun væsentlige hændelser",
            "detailed": "Oversigts- og detaljerede opdateringer"
          },
          "events": {
            "tracker_state_changed": "Sporerens tilstand ændrede sig",
            "tracker_update_observed": "Sporeropdatering observeret",
            "tracker_stale_detected": "Sporeren blev forældet",
            "tracker_recovered": "Sporeren er genoprettet",
            "wifi_hint_detected": "Wi-Fi-hint om afgang registreret",
            "wifi_hint_ignored": "Wi-Fi-hint om afgang ignoreret",
            "location_refresh_planned": "Opdatering af placering planlagt",
            "location_refresh_preflight_blocked": "Forhåndskontrol af opdatering af placering blokeret",
            "location_refresh_requested": "Opdatering af placering anmodet",
            "location_refresh_accepted": "Opdatering af placering accepteret",
            "location_refresh_failed": "Opdatering af placering mislykkedes",
            "location_refresh_receipt_confirmed": "Kvittering for opdatering af placering bekræftet",
            "location_refresh_command_accepted": "Kommando om opdatering af placering accepteret",
            "location_refresh_command_failed": "Kommando om opdatering af placering mislykkedes",
            "location_refresh_update_trigger_observed": "Udløser for placeringsopdatering observeret",
            "location_refresh_tracker_response_timely": "Rettidigt sporersvar observeret",
            "location_refresh_tracker_response_late": "Sent sporersvar observeret",
            "location_refresh_no_timely_response": "Intet rettidigt svar",
            "location_refresh_command_received_no_tracker_yet": "Kommando modtaget, venter på sporer",
            "location_refresh_phone_ack_no_tracker_update": "Telefonen kvitterede, men sporeren opdaterede ikke",
            "location_refresh_no_phone_ack": "Ingen kvittering fra telefonen",
            "location_refresh_no_response_final": "Intet svar, før vinduet til sent svar udløb",
            "location_refresh_paused_alarm_not_disarmed": "Opdatering af placering sat på pause, fordi alarmen ikke er frakoblet",
            "location_refresh_response_fresh": "Frisk placeringsopdatering observeret",
            "location_refresh_response_late": "Sen placeringsopdatering observeret",
            "location_refresh_no_response": "Intet svar på opdatering af placering",
            "departure_episode_started": "Afgangsepisode startet",
            "departure_grace_started": "Afgangens henstandsperiode startet",
            "departure_grace_cancelled": "Afgangens henstandsperiode annulleret",
            "departure_grace_completed": "Afgangens henstandsperiode gennemført",
            "quick_arm_prompt_sent": "Prompt om Hurtigtilkobling sendt",
            "quick_arm_action_used": "Handling for Hurtigtilkobling brugt",
            "auto_arm_requested": "Automatisk tilkobling anmodet",
            "arm_request_accepted": "Tilkoblingsanmodning accepteret",
            "arm_request_blocked": "Tilkoblingsanmodning blokeret",
            "arm_request_failed": "Tilkoblingsanmodning mislykkedes",
            "arm_request_skipped_already_armed": "Tilkoblingsanmodning sprunget over, fordi alarmen allerede var tilkoblet",
            "profile_paused": "Profil sat på pause",
            "profile_resumed": "Profil genoptaget",
            "profile_needs_attention": "Profil kræver opmærksomhed",
            "history_capacity_cleanup": "Oprydning pga. historikkapacitet"
          },
          "detailTitle": "Detaljer om aktivitet ved telefonafgang",
          "detail": {
            "event": "Hændelse",
            "time": "Tid",
            "outcome": "Resultat",
            "profile": "Profil",
            "entity": "Person eller sporer",
            "state": "Tilstandsændring",
            "category": "Kategori",
            "detailLevel": "Detaljeniveau",
            "reason": "Årsag",
            "coordinates": "Koordinatøjebliksbillede",
            "safeSummaryParams": "Sikre oversigtsdata",
            "safeDiagnostics": "Sikker diagnostik",
            "privacyNote": "Denne detaljevisning gemmer aldrig PIN-koder, brikker, legitimationsoplysninger, underretningstokens eller rå sporerpayloads. Koordinatøjebliksbilleder vises kun, når de udtrykkeligt er aktiveret."
          },
          "disabledNotice": "Aktivitetshistorikken for telefonafgang er sat på pause. Tilkobling ved telefonafgang virker stadig normalt, men ny diagnostisk aktivitet registreres ikke.",
          "enabled": "Registrér aktivitetshistorik for telefonafgang",
          "enabledHelp": "Gemmer en kort diagnostisk historik over tilstedeværelsesændringer, opdateringsanmodninger, henstandsperioder og resultater af tilkobling ved afgang.",
          "longRetentionConfirm": "Lang opbevaring kan afsløre husstandens rutiner og fylde meget i lageret. Fortsæt med denne opbevaringsperiode?",
          "exactCoordinatesConfirm": "Nøjagtige placeringsøjebliksbilleder kan afsløre husstandens rejsemønstre og gemmes lokalt, indtil de ryddes. Aktivere lagring af nøjagtige koordinater?",
          "viewOnMap": "Vis på testkortet for Hjemme-zonen",
          "open": "Åbn aktivitetshistorik",
          "modalTitle": "Aktivitetshistorik for telefonafgang",
          "modalDescription": "Gennemgå seneste sporeropdateringer, opdateringsanmodninger, henstandsperioder og resultater af tilkobling ved afgang uden at indlæse hele loggen på hovedsiden.",
          "settings": "Historikindstillinger",
          "advancedFilters": "Filtre",
          "calendarView": "Kalendervisning",
          "monthPrevious": "Forrige måned",
          "monthNext": "Næste måned",
          "calendarUnavailable": "Kalendervisningen er midlertidigt utilgængelig.",
          "coordinateMarker": "{count} placering(er)",
          "selectedDay": "Valgt dag: {day}",
          "noActivityForDay": "Der blev ikke registreret nogen aktivitet ved telefonafgang for denne dag.",
          "lastActivity": "Seneste aktivitet",
          "noRecentActivity": "Ingen seneste aktivitet",
          "viewActivity": "Vis aktivitet",
          "closeDetail": "Luk detaljer",
          "weekdays": {
            "sun": "Søn",
            "mon": "Man",
            "tue": "Tir",
            "wed": "Ons",
            "thu": "Tor",
            "fri": "Fre",
            "sat": "Lør"
          }
        },
        "warning": {
          "title": "Telefonens placering kan være forsinket",
          "body": "Tilkobling ved telefonafgang afhænger af Home Assistants tilstedeværelsesopdateringer. Telefoner kan forsinke GPS-opdateringer i baggrunden på grund af batteri, mobildata, operativsystemet eller begrænsninger i Companion-appen. Test denne funktion med din egen telefon, før du stoler på den.",
          "learnMore": "Åbn guiden til opsætning og test",
          "dismissForever": "Afvis for altid",
          "dismissConfirmBody": "Skjule denne pålidelighedsadvarsel om tilkobling ved telefonafgang? Du kan vise den igen under System > Indstillinger for brugerflade."
        },
        "departureSystem": {
          "peerRefresh": "Bed andre telefoner om en frisk placering, når nogen går",
          "peerRefreshHelp": "Tilkoblingen venter op til 60 sekunder efter henstandsperioden på deres svar. Telefoner, hvor placeringsopdateringer er slået fra, bliver aldrig spurgt.",
          "state": {
            "home": "Hjemme",
            "away": "Ude",
            "unknown": "Ukendt",
            "absent": "Fraværende"
          },
          "unknownPhone": "en telefon",
          "wifiModes": {
            "wifi_only": "Kun Wi-Fi",
            "wifi_or_location": "Wi-Fi eller placering",
            "wifi_and_location": "Wi-Fi og placering (sikrest)"
          },
          "householdTitle": "Husstandskontrol",
          "reportingZones": "Kun zoneopdateringer",
          "createdOn": "Oprettet på {name}",
          "reportingOff": "Placeringsopdateringer slået fra",
          "exempt": "Ignorerer husstandskontrol",
          "extraPeople": "Tæl også disse personer med:",
          "reportingInterval": "Opdateringer hvert {minutes}. min",
          "homeNetworks": "{count} Wi-Fi-netværk i hjemmet",
          "departureGrace": "Afgangsafstand: {meters} m",
          "wifiArming": "Tilkobling via hjemme-Wi-Fi",
          "exemptLabel": "Tilkobl, selv hvis andre er hjemme",
          "wifiGrace": "Minutter væk fra hjemme-Wi-Fi",
          "unknownAsHome": "Tæl medlemmer med ukendt placering som hjemme",
          "wifiOnlyAckRequired": "Bekræft advarslen om kun Wi-Fi, før du gemmer.",
          "exemptAckRequired": "Bekræft advarslen om husstandskontrollen, før du gemmer.",
          "wifiOnlyAck": "Jeg forstår risikoen ved at tilkoble ud fra Wi-Fi alene",
          "exemptAck": "Jeg forstår, at denne regel kan tilkoble alarmen, mens der er folk indenfor",
          "unknownAsHomeWarning": "Hvis dette er slået til, blokerer en telefon, der er slukket eller offline, alle afgangsregler.",
          "exemptHelp": "Springer husstandskontrollen over for denne regel. Brug den kun til tilstandene Hjemme eller Nat.",
          "householdOffWarning": "Husstandskontrollen er slået fra: hver regel tilkobler for sig selv, selv hvis en anden stadig er hjemme.",
          "wifiArmingHelp": "{name} rapporterer, når den forlader dit hjemme-Wi-Fi. RUBISE afgør stadig og anvender hver husstandskontrol.",
          "wifiOnlyWarning": "Wi-Fi kan falde ud af mange årsager, f.eks. en genstart af routeren eller et svagt signal. Med kun Wi-Fi er henstandsperioden den eneste beskyttelse.",
          "householdHelp": "Afgangsregler tilkobler ikke, mens nogen anden, der spores af RUBISE, er hjemme. Alle, der overvåges af en regel, tæller med, plus de personer, du markerer her."
        },
        "pausedAbsent": "På pause: fraværende"
      },
      "operationalStates": {
        "active": "Klar",
        "suspended": "Suspenderet",
        "needs_attention": "Kræver opmærksomhed",
        "invalid": "Ugyldig"
      },
      "issues": {
        "invalid_name": "Navnet er ugyldigt",
        "invalid_alarm_action": "Alarmhandlingen er ugyldig",
        "days_required": "Vælg mindst én ugedag",
        "action_target_removed": "Et handlingsmål blev fjernet",
        "invalid_time": "Det planlagte tidspunkt er ugyldigt",
        "approval_schedule_changed": "Tidsplanændringer tilbagekaldte godkendelsen",
        "recipe_changed_while_suspended": "Opskriften blev ændret, mens den var suspenderet",
        "approval_required": "Godkendelse fra en administrator er påkrævet",
        "approval_revoked": "Godkendelse fra en administrator blev tilbagekaldt",
        "action_target_purged": "Et handlingsmål blev slettet permanent",
        "invalid_timezone": "Tidszonen er ikke en gyldig IANA-tidszone",
        "scheduled_disarm_not_allowed": "Planlagt frakobling er ikke udtrykkeligt tilladt",
        "legacy_pin_migration_review_required": "Gennemgang er påkrævet efter fjernelse af ældre gemt PIN-myndighed",
        "action_required": "Tilføj mindst én handling",
        "invalid_start_time": "Starttidspunktet er ugyldigt",
        "action_target_disabled": "Et handlingsmål er deaktiveret",
        "invalid_mode_filter": "Begrænsningen til alarmtilstand er ugyldig",
        "id_required": "Opskriftens identifikator mangler",
        "invalid_trigger_state": "En udløsertilstand understøttes ikke",
        "invalid_action": "Handlingsdefinitionen er ugyldig",
        "trigger_states_required": "Vælg mindst én alarmtilstand eller regel for Sensoradvarsler",
        "invalid_json_payload": "Handlingsdataene er ikke gyldig JSON",
        "json_payload_must_be_object": "Handlingsdata skal være et JSON-objekt",
        "invalid_event_action": "Handlingen med brugerdefineret hændelse er ugyldig",
        "invalid_service_action": "Home Assistant-tjenestehandlingen er ugyldig",
        "too_many_actions": "Opskriften indeholder for mange handlinger",
        "action_payload_too_large": "Handlingsdataene overskrider størrelsesgrænsen",
        "no_end_action": "Et sluttidspunkt kræver en udtrykkelig sluthandling",
        "missing_event_type": "Navnet på den brugerdefinerede hændelse mangler eller er ugyldigt",
        "manual_action_acknowledgement_required": "En kompatibilitetshandling kræver bekræftelse fra en administrator",
        "invalid_days": "Ugyldige dage",
        "invalid_delay_seconds": "Ugyldig forsinkelse",
        "invalid_cooldown_seconds": "Ugyldig ventetid",
        "invalid_date_range": "Ugyldigt datointerval",
        "invalid_time_window": "Ugyldigt tidsvindue",
        "invalid_random_offset": "Ugyldig tilfældig forskydning",
        "invalid_recurrence": "Ugyldig gentagelsesindstilling",
        "nobody_home_requires_arm": "Kontrollen af, om ingen er hjemme, gælder kun for tilkobling",
        "invalid_sensor_alert_rule_ids": "En tilknyttet regel for Sensoradvarsler er ugyldig",
        "too_many_sensor_alert_rules": "Knyt op til 16 regler for Sensoradvarsler"
      },
      "confirmDelete": "Slette {{name}}? Dens driftstilstand fjernes også.",
      "testUnnamedRecipe": "denne opskrift",
      "testLiveConfirm": "Dette er en live-test af {{name}}, og den udfører {{count}} rigtige handlinger. Den kan betjene tilsluttet udstyr eller ændre alarmtilstanden. Fortsæt?",
      "testLiveConfirm_one": "Dette er en live-test af {{name}}, og den udfører {{count}} rigtig handling. Den kan betjene tilsluttet udstyr eller ændre alarmtilstanden. Fortsæt?",
      "time": {
        "automaticTimezone": "Bruger automatisk Home Assistant-tid ({{timezone}}). Ændringer af tidszone og visning i 12/24 timer gælder uden at redigere denne tidsplan."
      },
      "dateRange": {
        "from": "Fra",
        "to": "Til",
        "label": "Begræns til datoer",
        "badge": "{{start}} – {{end}}",
        "help": "Kører kun mellem disse datoer og slår sig derefter selv fra."
      },
      "results": {
        "skipped_by_user": "Sprunget over",
        "cooldown_active": "Ventetid",
        "household_home": "Nogen var hjemme",
        "householdHomeNamed": "{{name}} var hjemme",
        "outside_schedule": "Uden for dens dage eller tidspunkter",
        "mode_filter_inactive": "Alarmtilstanden matchede ikke",
        "missed_while_offline": "Gik glip af, mens Home Assistant var offline",
        "household_unavailable": "Husstandens tilstedeværelse var utilgængelig",
        "state_changed_during_delay": "Alarmtilstanden ændrede sig under forsinkelsen",
        "household_unknown": "Et husstandsmedlems placering var ukendt",
        "action_target_not_registered": "Enheden er ikke tilføjet under Enheder → Alarmhandlinger",
        "action_target_unavailable": "Enheden er utilgængelig",
        "action_capability_changed": "Enheden understøtter ikke længere denne handling",
        "action_confirmation_required": "Handlingen skal bekræftes i opskriften",
        "action_target_excluded": "Enheden blev fjernet fra Alarmhandlinger",
        "action_validation_failed": "Handlingsindstillingerne passer ikke til enheden",
        "incomplete_action": "En handling er ufuldstændig",
        "service_call_timeout": "Home Assistant bekræftede ikke handlingen i tide"
      },
      "repeat": {
        "once": "Én gang",
        "date": "Dato",
        "label": "Gentag",
        "weekly": "Hver uge",
        "onceOn": "Én gang den {{date}}",
        "dateRequired": "Vælg den dato, den skal køre på.",
        "onceHelp": "Kører én gang på denne dato og slår sig derefter selv fra. Du kan aktivere den igen bagefter."
      },
      "runOnce": {
        "rearm": "Slå til igen",
        "badge": "Kører én gang",
        "label": "Kør én gang, og slå derefter fra",
        "help": "Slår sig selv fra efter næste vellykkede kørsel. Aktivér den igen for at bruge den igen."
      },
      "skip": {
        "undo": "Fortryd spring over",
        "skipNext": "Spring næste kørsel over",
        "skipping": "Springer {{date}} over"
      },
      "nobodyHome": {
        "badge": "Ingen hjemme",
        "label": "Kun når ingen er hjemme",
        "help": "Bruger husstanden fra Telefonafgang, eller alle Home Assistant-personer, hvis der ingen er. Hvis nogen er hjemme, eller tilstedeværelse ikke kan kontrolleres, tilkobles der intet."
      },
      "randomOffset": {
        "badge": "Tilfældig ±{{minutes}} min",
        "label": "Tilfældig forskydning (minutter)",
        "help": "Flytter hver start og slutning med op til så mange minutter, forskelligt hver dag, så huset ikke ser automatiseret ud. 0 slår det fra."
      },
      "reactionLimits": {
        "title": "Hvornår der skal reageres",
        "delay": "Forsinkelse (sekunder)",
        "delayBadge": "Efter {{seconds}} s",
        "cooldown": "Ventetid (minutter)",
        "mode": "Kun når tilkoblet som",
        "cooldownBadge": "Ventetid {{minutes}} min",
        "window": "Kun mellem disse tidspunkter",
        "windowHelp": "Intervallet kan krydse midnat.",
        "modeHelp": "Kontrollerer den tilstand, alarmen blev tilkoblet i.",
        "delayHelp": "Med en forsinkelse kører handlingerne kun, hvis alarmen stadig er i den samme tilstand, når forsinkelsen slutter.",
        "sensorAlertNote": "For en Sensoradvarsel er tilstanden alarmens aktuelle tilstand, og Kun når frakoblet matcher, mens alarmen er frakoblet. Efter en forsinkelse kører handlingerne, hvis reaktionen stadig er slået til og stadig er knyttet til reglen."
      },
      "errors": {
        "invalid_recurrence": "Vælg en gyldig gentagelsesindstilling.",
        "no_next_run": "Der er ingen kommende kørsel at springe over.",
        "date_range_in_past": "Det datointerval er allerede slut.",
        "invalid_delay_seconds": "Forsinkelsen skal være fra 0 til 3600 sekunder.",
        "invalid_time_window": "Vælg forskellige start- og sluttidspunkter.",
        "once_date_in_past": "Den dato og det tidspunkt er allerede passeret.",
        "invalid_cooldown_seconds": "Ventetiden skal være fra 0 til 1440 minutter.",
        "invalid_random_offset": "Den tilfældige forskydning skal være fra 0 til 60 minutter.",
        "invalid_date_range": "Vælg en startdato på eller før slutdatoen.",
        "scheduler_unavailable": "Planlæggeren kører ikke endnu. Prøv igen om et øjeblik.",
        "nobody_home_requires_arm": "»Kun når ingen er hjemme« gælder kun for tilkobling.",
        "smart_arm_rule_revision_conflict": "Denne regel blev ændret et andet sted, f.eks. i RUBISE-appen. Genindlæs, og prøv igen.",
        "tag_is_personal": "Dette er en persons personlige tag, så det kan ikke køre handlinger.",
        "tag_already_used": "Et andet tag på listen bruger det allerede.",
        "tag_not_in_home_assistant": "Home Assistant har ikke længere dette tag.",
        "alarm_step_not_allowed": "Vælg, hvad alarmen gør, under Alarm og ikke som en handling."
      },
      "tags": {
        "help": "Scan et tag med en telefon eller et alarmpanel for at bruge det. Et tag beviser aldrig, hvem der scannede det, så frakobling kontrolleres på samme måde som med knappen Frakobl.",
        "empty": "Ingen tags endnu. Tilføj et til hoveddøren, natbordet eller garagen.",
        "add": "Nyt tag",
        "neverUsed": "Aldrig brugt",
        "lastUsed": "Sidst brugt: {{details}}",
        "alarmNone": "Lad den være, som den er",
        "alarmSwitch": "Tilkobl, når den er fra, og frakobl, når den er til",
        "alarmMode": "Tilkobl i denne tilstand",
        "actionsAfterAlarm": "Valgfrie handlinger, der kører, når alarmen har accepteret anmodningen.",
        "homeAssistant": "Start også automatiseringer i Home Assistant",
        "homeAssistantHelp": "Home Assistant får et tag med dette navn til dine automatiseringer.",
        "who": "Hvem der kan bruge det",
        "onPanel": "På et alarmpanel",
        "ask": "Spørg, hvem det er",
        "anyone": "Alle",
        "onPanelHelp": "Til- og frakobling kræver altid en PIN-kode eller et personligt tag.",
        "anyoneWarning": "Alle, der står ved panelet, kan køre disse handlinger, og en af dem åbner noget eller kører et script.",
        "people": "Kun disse personer",
        "devices": "Kun på disse enheder",
        "noneIsAll": "Vælg ingen for at tillade alle.",
        "when": "Hvornår det virker",
        "onlyBetween": "Kun mellem disse tidspunkter",
        "ends": "Stop efter en dato",
        "lastDay": "Sidste dag",
        "pause": "Pause mellem scanninger (sekunder)",
        "link": "Tagget",
        "linkRubise": "RUBISE-klistermærke eller -etiket",
        "linkScanned": "Et klistermærke eller en kode, du allerede havde",
        "linkHomeAssistant": "Home Assistant-tagget “{{name}}”",
        "replace": "Erstat et mistet tag",
        "replaceBody": "Det gamle klistermærke eller den gamle etiket holder op med at virke, når du gemmer. Skriv eller udskriv et nyt bagefter.",
        "label": "Klistermærke og etiket",
        "nothing": "Tilføj en handling, eller vælg, hvad alarmen gør.",
        "start": {
          "title": "Start med",
          "good_night": "Godnat",
          "leaving": "Tager hjemmefra",
          "home": "Jeg er hjemme",
          "lights": "Lys",
          "garage": "Garage"
        },
        "nextScan": "Ved næste scanning",
        "nextScanHelp": "Tilføj handlinger her, så tagget skifter: Én scanning kører handlingerne ovenfor, den næste kører disse.",
        "whenDisarming": "Når det frakobler",
        "whenDisarmingHelp": "Lad feltet være tomt for at køre de samme handlinger, som når det tilkobler.",
        "notify": "Giv administratorer besked, når det bruges",
        "notifyHelp": "De får en besked på telefonen med taggets navn, hvem der brugte det, og hvor.",
        "readers": "Også ved disse læsere",
        "readersHelp": "Hvis tagget tilkobler, frakobler, åbner noget eller spørger, hvem det er, scanner personen sit eget tag eller sin finger ved læseren lige bagefter.",
        "labelHelp": "Udskriv denne kode, og sæt den, hvor du vil bruge den. Vil du hellere skrive et NFC-klistermærke, så åbn tagget i appen under Værktøjer > Tags.",
        "personalNote": "Tags, der viser, hvem nogen er, findes i Legitimationsstyring.",
        "openCredentialManager": "Åbn Legitimationsstyring"
      }
    },
    "system": {
      "statistics": "Statistik",
      "sensors": "Sensorer",
      "zones": "Zoner",
      "alertRules": "Advarselsregler",
      "users": "Brugere",
      "uiSettings": "Indstillinger for brugerfladen",
      "panelLanguage": "Panelsprog",
      "panelLanguageHelp": "Gælder panelerne RUBISE Home Alarm og Alarmhistorik. Underretningsenheder beholder deres eget sprog.",
      "ui": {
        "clockFormat": {
          "label": "Urformat",
          "description": "Styrer, hvordan tidspunkter vises i RUBISE Home Alarm-paneler. Udførelse af tidsplaner bruger stadig Home Assistants lokale tid.",
          "options": {
            "auto": "Auto",
            "24h": "24 timer",
            "12h": "12 timer"
          }
        }
      },
      "historyAppearance": {
        "title": "Udseende af Alarmhistorik",
        "description": "Vælg det farvetema, som det indbyggede panel Alarmhistorik bruger. Lys og mørk tilstand skifter stadig dynamisk i Alarmhistorik.",
        "theme": {
          "label": "Tema for Alarmhistorik",
          "description": "Styrer kun farverne og de visuelle effekter i det indbyggede panel Alarmhistorik.",
          "options": {
            "blue": "Blå / Standard",
            "noir": "Noir",
            "red": "Rød",
            "gold": "Guld",
            "green": "Grøn",
            "pink": "Pink",
            "barebones": "Barebones"
          },
          "optionDescriptions": {
            "blue": "Standard RUBISE-blåt tema med en blå/indigo mørk palet og en cyan lys palet.",
            "noir": "Sorte og gråtonede paletter med minimal farvetone.",
            "red": "Vinrød mørk palet og skarlagenrød lys palet.",
            "gold": "Honninggylden mørk palet og gyldengul lys palet.",
            "green": "Smaragdskov mørk palet og limegrøn lys palet.",
            "pink": "Hindbærpink mørk palet og jordbærpink lys palet.",
            "barebones": "Hurtig tilstand med fulde lyse/mørke paletter og reducerede skygger, glød, sløring, gradienter og animationer til langsomme browsere eller vægpaneler."
          }
        },
        "themeUiElements": {
          "label": "Temaets hændelsesfarver",
          "description": "Vælg, om kontrollerne for hændelseskategorier beholder de velkendte farver eller matcher det valgte historiktema.",
          "options": {
            "semantic": "Behold hændelsesfarver",
            "themed": "Match valgt tema"
          },
          "optionDescriptions": {
            "semantic": "Alarmudløsning, udløst sensor, sensorhændelse og kontroller til tilkobling/frakobling beholder deres velkendte kategorifarver.",
            "themed": "Hændelseskontroller tilpasser sig det valgte tema for et mere ensartet udtryk."
          }
        },
        "note": "Dette ændrer kun panelet Alarmhistorik. Det ændrer ikke hovedkonfigurationspanelet eller Home Assistant-temaet."
      },
      "hideDisabledArmModes": "Skjul deaktiverede tilkoblingstilstande",
      "hideDisabledArmModesHelp": "Vis kun aktiverede tilstande på oversigtspanelet",
      "sidebarPanels": "Sidebjælkepaneler",
      "configurationPanel": "Konfigurationspanel for RUBISE Home Alarm",
      "configurationPanelHelp": "Skift via Indstillinger > Enheder og tjenester > RUBISE Home Alarm > Konfigurer",
      "alarmHistoryPanel": "Panelet Alarmhistorik",
      "reloadIntegrationHelp": "Genindlæs integrationen for at anvende ændringer",
      "reloadIntegration": "Genindlæs integration",
      "reloadPanelVisibility": "Anvend ændringer af panelsynlighed (opdaterer siden)",
      "integratedRfBridge": "Integreret RF Bridge",
      "integratedRfBridgeEnabled": "Integreret RF Bridge aktiveret",
      "integratedRfBridgeEnabledHelp": "Slår den interne kørsel for parring, indtagelse og RF-register til.",
      "consumeExternalRfBridgeEvents": "Ekstern RF-hændelsesindgang udfaset",
      "consumeExternalRfBridgeEventsHelp": "RUBISE bruger ikke længere eksternt udløste rf_bridge_*-hændelser.",
      "emitCompatRfBridgeEvents": "Udsend eksterne kompatibilitetshændelser",
      "emitCompatRfBridgeEventsHelp": "Udgiv validerede integrerede RF-aktiviteter som dokumenterede rf_bridge_*-hændelser til automatiseringer og andre integrationer.",
      "createRfBinarySensors": "Opret RF binary sensor-entiteter",
      "createRfBinarySensorsHelp": "Eksponér integrerede RF-sensorer som Home Assistant binary_sensor-entiteter.",
      "pairingWindowSeconds": "Parringsvindue i sekunder",
      "pairingWindowSecondsHelp": "Hvor længe indlæringsvinduet er åbent før henstandsperioden.",
      "pairingSafetyEnabled": "Sikkerhedsvindue for parring aktiveret",
      "pairingSafetyEnabledHelp": "Accepter en kort henstandsperiode for sene udbrud, efter det primære parringsvindue lukker.",
      "pairingSafetySeconds": "Sikkerhedsvindue for parring i sekunder",
      "pairingSafetySecondsHelp": "Længden af henstandsperioden for sene udbrud efter det primære indlæringsvindue.",
      "maxStoredBursts": "Maks. gemte udbrud",
      "maxStoredBurstsHelp": "Begræns den bevarede udbrudsbuffer, der bruges til diagnostik og importkontekst.",
      "integratedRuntime": "Integreret kørsel",
      "standaloneCompatRuntime": "Udfaset kørsel med ekstern indgang",
      "pairedRfSensors": "Parrede RF-sensorer",
      "storedBursts": "Gemte udbrud",
      "externalPlatforms": {
        "title": "Eksterne platforme",
        "alarmEntity": "Alarmentitet",
        "pinPolicy": "PIN-politik for eksterne platforme",
        "pinPolicyHelp": "Styrer, hvordan Home Assistant alarm_control_panel-tjenestekald opfører sig for HomeKit, Google Home og andre eksterne platforme.",
        "codeRequiredForArming": "Kode påkrævet til tilkobling",
        "enabledModes": "Aktiverede tilstande",
        "configureInHomeAssistant": "Konfigurer HomeKit og Google Home i Home Assistant, ikke her.",
        "noPinWarning": "Frakobling uden PIN er aktiveret for eksterne platforme. Brug det kun, hvis din Home Assistant-instans, stemmeassistenter og netværk er fuldt betroede.",
        "policies": {
          "armWithoutPin": "Tilkobl uden PIN, frakobl med PIN",
          "alwaysRequirePin": "Kræv altid PIN",
          "noPinRequired": "Tillad tilkobling og frakobling uden PIN"
        }
      },
      "systemInfo": "Systemoplysninger",
      "haVersion": "Home Assistant-version",
      "alarmState": "Alarmtilstand",
      "integration": "Integration",
      "alwaysOn": "TIL",
      "officialLanguages": "Officielle sprog",
      "funStyles": "Sjove stilarter",
      "selectedLanguage": "Valgt sprog: {{language}}",
      "description": "Beskrivelse: {{description}}",
      "panelTabs": {
        "title": "Paneltabs",
        "description": "Vælg, hvilke konfigurationsfaner der vises i den øverste navigation. At skjule en fane deaktiverer ikke funktionen og sletter ikke dens indstillinger.",
        "alwaysVisible": "Altid synlig",
        "showAll": "Vis alle",
        "hideIntegrationManagers": "Skjul integrationsstyringer",
        "errorCannotHideAll": "Mindst én konfigurerbar fane skal forblive synlig.",
        "errorInvalidTabs": "Et eller flere fane-ID'er er ugyldige."
      },
      "smartCardSetup": {
        "title": "Smart RUBISE Home Alarm-kort",
        "description": "Sæt det moderne RUBISE-alarmkort op på dit Home Assistant-dashboard. Home Assistants standardalarmentitet fortsætter med at virke i baggrunden.",
        "profile": {
          "expert": {
            "title": "Ekspert",
            "description": "Registrer kun kortet. Bedst, hvis du hellere vil redigere dashboards selv.",
            "action": "Anvend ekspertopsætning"
          },
          "recommended": {
            "title": "Anbefalet",
            "description": "Føj RUBISE-kortet til Oversigt, og skjul Home Assistants standardalarmkort, hvor det understøttes.",
            "action": "Anvend anbefalet opsætning"
          },
          "compatibility": {
            "title": "Kompatibilitet",
            "description": "Føj RUBISE-kortet til, men behold også Home Assistants standardalarmkort synligt.",
            "action": "Anvend kompatibilitetsopsætning"
          }
        },
        "resource": {
          "title": "Kortressource",
          "register": "Registrer ressource til Smart kort",
          "installed": "Installeret",
          "missing": "Mangler",
          "needsReload": "Genindlæsning påkrævet",
          "manualRequired": "Manuel opsætning påkrævet",
          "unknown": "Ukendt"
        },
        "dashboard": {
          "title": "Dashboardkort",
          "add": "Føj RUBISE Smart kort til Oversigt",
          "remove": "Fjern kort oprettet af RUBISE",
          "added": "Tilføjet",
          "notAdded": "Ikke tilføjet",
          "alreadyExists": "Findes allerede",
          "manualRequired": "Manuel opsætning påkrævet",
          "target": "Mål-dashboard",
          "unknown": "Ukendt"
        },
        "defaultCard": {
          "title": "Home Assistants standardalarmkort",
          "hide": "Skjul Home Assistants standardalarmkort",
          "show": "Vis Home Assistants standardalarmkort",
          "visible": "Synligt",
          "hidden": "Skjult",
          "notSupported": "Understøttes ikke",
          "manualRequired": "Manuel opsætning påkrævet",
          "unknown": "Ukendt",
          "description": "Beholder alarmentiteten, automatiseringerne, tjenesterne og historikken i drift, men skjuler standardkortet fra automatiske Oversigt-dashboards, hvor det understøttes."
        },
        "actions": {
          "check": "Kontrollér opsætning",
          "copyYaml": "Kopiér manuel kort-YAML",
          "copyResource": "Kopiér ressource-URL",
          "copied": "Kopieret",
          "openHelp": "Åbn opsætningshjælp"
        },
        "manual": {
          "title": "Manuel opsætning",
          "description": "Brug disse oplysninger, hvis Home Assistant ikke sikkert kan opdatere dashboardet automatisk."
        },
        "result": {
          "applied": "Opsætning af smartkort anvendt.",
          "expertApplied": "Ekspertopsætning af smartkort anvendt.",
          "recommendedApplied": "Anbefalet opsætning af smartkort anvendt.",
          "compatibilityApplied": "Kompatibilitetsopsætning af smartkort anvendt.",
          "resourceRegistered": "Ressource til smartkort registreret.",
          "cardAdded": "RUBISE-kortet er føjet til Oversigt.",
          "cardRemoved": "Kort oprettet af RUBISE fjernet.",
          "defaultHidden": "Home Assistants standardalarmkort skjult.",
          "defaultShown": "Home Assistants standardalarmkort vist.",
          "noDuplicate": "Et RUBISE Home Alarm-kort findes allerede på dette dashboard.",
          "notManaged": "Dette kort blev ikke oprettet af RUBISE og fjernes ikke automatisk.",
          "manualFallback": "Automatisk opsætning var ikke mulig. Du kan stadig føje kortet til manuelt.",
          "notSafe": "Dette dashboard kunne ikke ændres sikkert, så der blev ikke foretaget nogen automatiske ændringer.",
          "reloadRequired": "Registreret",
          "copied": "Kopieret",
          "copyFailed": "Kopiering mislykkedes.",
          "statusFailed": "Opsætningsstatus kunne ikke kontrolleres.",
          "actionFailed": "Handlingen til opsætning af smartkort mislykkedes.",
          "ok": "Færdig.",
          "registered": "Ressource til smartkort registreret.",
          "updated": "Ressource til smartkort opdateret.",
          "removed": "Kort oprettet af RUBISE fjernet.",
          "hidden": "Home Assistants standardalarmkort skjult.",
          "visible": "Home Assistants standardalarmkort vist.",
          "notFound": "Der blev ikke fundet noget kort oprettet af RUBISE.",
          "addFailed": "RUBISE-kortet kunne ikke tilføjes automatisk.",
          "manualRequired": "Manuel opsætning påkrævet.",
          "targetViewMissing": "Mål-dashboardets visning blev ikke fundet.",
          "entityNotFound": "Alarmentiteten blev ikke fundet i entitetsregistret.",
          "notManagedOrEdited": "Kortet oprettet af RUBISE er blevet redigeret eller kunne ikke verificeres, så det blev ikke fjernet automatisk.",
          "defaultNotHiddenCardMissing": "Standardkortet blev ikke skjult, fordi RUBISE-kortet først ikke kunne verificeres.",
          "invalidProfile": "Ukendt profil for opsætning af smartkort."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Alarmkort",
          "description": "Tilpas RUBISE-alarmkortet og dashboardopsætningen fra den dedikerede fane Alarmkort.",
          "open": "Åbn Alarmkort"
        }
      },
      "guidedSetup": {
        "title": "Guidet opsætning",
        "heading": "Kør guidet alarmopsætning",
        "description": "Gennemgå tjeklisten for kernealarmopsætning når som helst: brugere, zoner, sensorer, tilkoblingstilstande, underretninger, handlingsmål, historik og Smart alarmkort.",
        "run": "Kør guidet opsætning",
        "lastCompleted": "Sidst gennemført: {{time}}",
        "never": "aldrig"
      },
      "warnings": {
        "title": "Advarsler",
        "phoneDepartureReliability": "Advarsel om pålidelighed ved tilkobling ved telefonafgang",
        "phoneDepartureReliabilityHelp": "Vis den gule opsætningsadvarsel igen, hvis den blev afvist fra siden Tilkobling ved telefonafgang.",
        "showPhoneDepartureReliabilityAgain": "Vis advarsel igen"
      },
      "storageHealth": {
        "needsAttention": "Kræver opmærksomhed",
        "issues": "Problemer",
        "validate": "Validér nu",
        "notCommitted": "Ikke gennemført",
        "classification": "Klassificering",
        "lastMigration": "Seneste ældre bro",
        "committed": "Gennemført og verificeret",
        "openRecovery": "Åbn sikkerhedskopi og gendannelse",
        "loadFailed": "Lagertilstanden er midlertidigt utilgængelig.",
        "description": "Skrivebeskyttet validering af RUBISEs live-lager. Valideringen omskriver, nulstiller eller migrerer aldrig data.",
        "title": "Lagertilstand",
        "status": "Status",
        "valid": "Gyldig",
        "schema": "Skema",
        "downloadDiagnostics": "Download sikker diagnostik",
        "recommended": "Anbefalet",
        "categories": {
          "access": "Adgang til lager",
          "integrity": "Lagerintegritet",
          "schema": "Skema eller migrering",
          "orphaned": "Forladte eller ældre data",
          "general": "Validering af lager"
        },
        "unknownIssue": "RUBISE fandt en lagertilstand, der skal gennemgås.",
        "guidance": {
          "access": "Kontrollér lagertilladelser og ledig diskplads i Home Assistant, og validér derefter igen.",
          "orphaned": "Gennemgå elementet, før det udfases. Fjern ikke live-lager alene ud fra dets navn.",
          "schema": "Opret en sikkerhedskopi, og gennemgå derefter migreringsdiagnostikken, før du ændrer eller udfaser lager.",
          "integrity": "Download sikker diagnostik, og gendan en kendt god sikkerhedskopi, hvis valideringen fortsat mislykkes.",
          "general": "Download sikker diagnostik, og gennemgå valideringsdetaljerne, før du foretager ændringer i lageret."
        },
        "retained": "Bevaret",
        "notPresent": "Ikke til stede",
        "layout": "Lagerlayout",
        "migrationRecovery": "Gendannelse før migrering",
        "removeMigrationRecovery": "Fjern gendannelse efter migrering",
        "removeRecoveryFailed": "Gendannelseskopien efter migrering kunne ikke fjernes.",
        "removeRecoveryPrompt": "Skriv REMOVE MIGRATION RECOVERY for permanent at fjerne den bevarede gendannelseskopi fra før migreringen.",
        "recoverAlarmState": "Gendan alarmtilstand",
        "recoverAlarmStateHelp": "Alarmen er i en tilkoblingsovergang. Dette genoptager dens timer eller fuldfører en udløbet overgang; den tilkobler aldrig før tidsfristen.",
        "transitionRecoveryFailed": "Alarmtilstanden kunne ikke gendannes."
      },
      "navigation": {
        "label": "Systemsektioner",
        "activitySaving": "Aktivitet og lagring",
        "securityRecovery": "Sikkerhed og gendannelse",
        "interface": "Brugerflade",
        "systemDiagnostics": "System og diagnostik"
      },
      "help": {
        "title": "Vejledning til systemindstillinger",
        "description": "Kontrollerne for brugerfladen ændrer kun præsentationen. Kontroller for lagring og platform påvirker adfærd i baggrunden. Sikkerhed og gendannelse indeholder beskyttet administration, sikkerhedskopier, validering af lager og revisionsposter. Diagnostik indeholder oplysninger om opsætning og drift. RF Bridge-indstillinger findes nu under fanen RF Bridge."
      },
      "subtitle": "Organiser præferencer for brugerfladen, aktivitet og lagring, sikkerhed og gendannelse samt diagnostikværktøjer.",
      "sync": {
        "status": "Status",
        "copyDiagnostics": "Kopiér sikker diagnostik",
        "copied": "Kopieret",
        "connection": "Forbindelse",
        "states": {
          "synchronized": "Synkroniseret",
          "reconciling": "Synkroniserer",
          "conflict": "Gennemgang påkrævet",
          "stale": "Kontrol af revision påkrævet",
          "error": "Synkroniseringsfejl",
          "offline": "Offline"
        },
        "notAvailable": "Ikke tilgængelig",
        "reconcileNow": "Synkronisér nu",
        "keepLocal": "Behold lokale redigeringer",
        "lastChecked": "Seneste kontrol af revision",
        "lastReconciled": "Seneste afstemning",
        "title": "Panelsynkronisering",
        "revision": "Konfigurationsrevision",
        "conflictTitle": "Eksterne ændringer registreret",
        "discardLocal": "Kassér lokale redigeringer, og synkronisér",
        "copyFailed": "Synkroniseringsdiagnostikken kunne ikke kopieres.",
        "conflictDescription": "Dette panel har ikke-gemte redigeringer. Behold lokale redigeringer flytter dem oven på den nyere serverkonfiguration; kassér fjerner dem.",
        "description": "Holder konfigurationen og den levende alarmtilstand opdateret uden at genindlæse panelet eller kassere lokale redigeringer.",
        "online": "Online",
        "offline": "Offline"
      },
      "appAccess": {
        "label": "Adgang fra RUBISE-appen",
        "help": "Kun RUBISE-administratorprofiler på aktive personlige telefoner kan åbne Konfiguration og Alarmhistorik.",
        "allowUsers": "Tillad brugerprofiler at åbne Konfiguration",
        "usersHelp": "Administratorer kan åbne begge paneler. Brugere på aktive personlige telefoner kan åbne Konfiguration. Gæster får aldrig adgang.",
        "configLockRecommendation": "Dette giver fuld adgang til konfigurationen. Konfigurationslås anbefales for at beskytte ændringer. Gæster får aldrig adgang.",
        "allowUsersHistory": "Tillad brugerprofiler at åbne Alarmhistorik",
        "historyUsersHelp": "Kræver, at Alarmhistorik er aktiveret. Adgang til Konfiguration er adskilt. Gæster har ikke adgang.",
        "options": {
          "all": "Direkte adgang",
          "elevation": "Bekræftelse påkrævet",
          "disabled": "Ikke tilladt"
        },
        "optionDescriptions": {
          "all": "Tilladte profiler kan åbne direkte.",
          "elevation": "Bekræft med oplåsning af telefonen eller administrator-PIN.",
          "disabled": "Ikke tilladt"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Før gendannelse",
          "manual": "Manuelt øjebliksbillede",
          "recovery": "Gendannelsesøjebliksbillede",
          "pre_import": "Før import",
          "scheduled": "Planlagt øjebliksbillede"
        }
      },
      "pushServices": {
        "title": "Push-tjenester",
        "description": "Hvordan skyadvarsler når telefonerne, når RUBISE ikke er forbundet til Home Assistant. Hver telefon vælger under Indstillinger > Avanceret > Leveringsberedskab > Pushtjeneste. Advarsler er end-to-end-krypterede, uanset hvilken tjeneste der bærer dem.",
        "saved": "Gemt. Telefoner kan nu vælge dette hjems Firebase-projekt.",
        "removed": "Fjernet. Telefoner, der bruger det, falder tilbage til Kun lokalt, indtil de vælger en anden tjeneste.",
        "updated": "Opdateret.",
        "service": {
          "rubiseCloud": "RUBISE-cloud",
          "homeFirebase": "Dette hjems Firebase-projekt",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Kun lokalt"
        },
        "homeFirebase": {
          "title": "Dette hjems Firebase-projekt",
          "description": "Home Assistant sender advarsler via dit eget Firebase-projekt uden en RUBISE-gateway imellem. Google bærer dem stadig.",
          "project": "Projekt",
          "sender": "Sender som",
          "remove": "Fjern",
          "keyWarning": "Nøglen til tjenestekontoen kan sende underretninger som dit projekt. Home Assistant holder den privat og viser den aldrig igen eller medtager den i sikkerhedskopier.",
          "keyFile": "Nøgle til tjenestekonto (JSON)",
          "clientFile": "google-services.json",
          "save": "Brug dette projekt"
        },
        "unifiedpush": {
          "title": "Tillad UnifiedPush",
          "description": "Telefoner kan bruge en UnifiedPush-distributør som ntfy, så ingen Google-tjeneste bærer advarsler. Dens adresse skal bruge https."
        },
        "phones": {
          "title": "Telefoner",
          "unavailable": "ikke tilgængelig i dette hjem"
        },
        "errors": {
          "projectMismatch": "De to filer hører til forskellige Firebase-projekter.",
          "keyInvalid": "Det er ikke en nøglefil til en Firebase-tjenestekonto.",
          "clientInvalid": "Den google-services.json har ingen Android-app til eu.rubise.homealarm.",
          "keyRefused": "Google afviste denne nøgle. Kontrollér, at den stadig er aktiv og må sende med Firebase Cloud Messaging.",
          "googleUnreachable": "Google kunne ikke kontrollere denne nøgle, så intet blev ændret. Kontrollér Home Assistants internetforbindelse, og prøv igen.",
          "failed": "Push-tjenester kunne ikke ændres. Prøv igen.",
          "filesRequired": "Vælg begge filer.",
          "fileTooLarge": "Disse filer er aldrig større end 64 KB.",
          "notJson": "En af filerne er ikke gyldig JSON."
        }
      },
      "safetyDisclaimer": "Sikkerhedsmeddelelse",
      "disclaimerAccepted": "Accepteret den {{date}} (version {{version}})",
      "disclaimerNotAccepted": "Endnu ikke accepteret — gennemgå den under Indstillinger › Reparationer"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "Integrerede RF-sensorer, parring og diagnostik",
      "disabledNotice": "Integreret RF Bridge er deaktiveret. Du kan stadig gennemgå registerdata og diagnostik her, men parring og handlinger med live-indtagelse forbliver blokeret, indtil du aktiverer den under RF Bridge-indstillinger.",
      "refreshed": "RF Bridge-data opdateret.",
      "views": {
        "overview": "Oversigt",
        "pairing": "Parring",
        "sensors": "Sensorer",
        "importExport": "Import / Eksport",
        "diagnostics": "Diagnostik",
        "help": "Hjælp",
        "settings": "Indstillinger"
      },
      "navSections": "RF Bridge-sektioner",
      "startPairing": "Start parring",
      "refreshSensors": "Opdater sensorer",
      "exportSensors": "Eksportér sensorer",
      "downloadDiagnostics": "Download diagnostik",
      "openLiveView": "Åbn live-visning",
      "notices": {
        "liveOpened": "Live-sensoraktivitet åbnet.",
        "liveEnabled": "Live-sensoraktivitet aktiveret.",
        "livePaused": "Live-sensoraktivitet sat på pause.",
        "liveClosed": "Live-sensoraktivitet lukket.",
        "liveRefreshed": "Live-sensoraktivitet opdateret.",
        "pairingStarted": "Parringsvindue startet{{suffix}}.",
        "manualCreated": "Manuel sensor oprettet som {{sensorId}}.",
        "metadataUpdated": "Sensormetadata opdateret.",
        "resetDone": "{{name}} blev nulstillet i tilstanden {{mode}}.",
        "codesUpdated": "Koder opdateret.",
        "codesUpdatedResetRecommended": "Koder opdateret. En nulstilling af indlæringen anbefales ved væsentlige signaturændringer.",
        "importFileLoaded": "Importfilen {{name}} er indlæst. Validér den, før du anvender den.",
        "invalidJson": "Den valgte fil er ikke gyldig JSON.",
        "chooseImportFile": "Vælg først en importfil.",
        "importPreviewUpdated": "Importforhåndsvisning opdateret.",
        "importComplete": "Importen er gennemført. Tilføjet: {{added}}, erstattet: {{replaced}}, sprunget over: {{skipped}}.",
        "noExistingSignatureMatch": "Intet match med en eksisterende signatur",
        "exactSignatureMatch": "Nøjagtig signatur findes allerede{{suffix}}",
        "overlappingSignatureMatch": "Overlappende signatur findes{{suffix}}",
        "onSensor": " på {{name}}",
        "anomalyUpdated": "Anomali opdateret.",
        "anomaliesDismissed": "Anomalier afvist.",
        "guidedPairingSaved": "Guidet parring gemte {{sensorId}}."
      },
      "confirm": {
        "deletedNotice": "{{name}} blev fjernet fra RF Bridge. Du kan gendanne det senere.",
        "resetLearningTitle": "Nulstil indlæring",
        "resetLearningAndOverrideTitle": "Nulstil indlæring, og ryd tilsidesættelse",
        "resetLearningMessage": "Dette bevarer ejerskab og brugertype, men rydder den indlærte kørselstilstand.",
        "resetLearningAndOverrideMessage": "Dette bevarer ejerskab, men rydder den indlærte kørselstilstand og tilsidesættelsen af brugertype.",
        "deleteSensorTitle": "Slet sensor",
        "deleteSensorMessage": "Slette {{name}}? Dette fjerner den parrede sensor og dens indlærte model.",
        "editCodesTitle": "Rediger parrede koder",
        "editCodesMessage": "Ændring af parrede koder kan ødelægge genkendelsen, ugyldiggøre indlært adfærd og kan kræve en nulstilling af indlæringen.",
        "editCodesAcknowledge": "Jeg forstår, at dette kan ødelægge genkendelsen",
        "fullReplaceTitle": "Import med fuld erstatning",
        "fullReplaceMessage": "Dette erstatter det nuværende sæt af sensorer med de importerede sensorer.",
        "replaceAll": "Erstat alle",
        "replaceAllTyped": "REPLACE ALL",
        "currentSensors": "Nuværende sensorer: {{count}}",
        "currentSensors_one": "Nuværende sensor: {{count}}",
        "incomingSensors": "Indkommende sensorer: {{count}}",
        "incomingSensors_one": "Indkommende sensor: {{count}}",
        "replaceConflictsTitle": "Erstat modstridende sensorer",
        "replaceConflictsMessage": "Dette kan overskrive eksisterende sensorer, der deler overlappende signaturer med importen.",
        "applyImport": "Anvend import",
        "sensorId": "Sensor-ID: {{id}}",
        "type": "Type: {{type}}",
        "signature": "Signatur: {{signature}}",
        "currentSignature": "Nuværende signatur: {{signature}}",
        "typeToContinue": "Skriv {{value}} for at fortsætte",
        "lifecycleDone": "Handlingen for RF-sensorens livscyklus er gennemført: {{action}}.",
        "lifecycleForget": "Glem undertrykkelse",
        "lifecycleIrreversibleMessage": "Denne handling kan ikke automatisk gendanne den tidligere RF-konfiguration.",
        "lifecyclePreviewFailed": "Forhåndsvisningen af RF Bridge-livscyklussen mislykkedes",
        "lifecyclePurge": "Slet konfigurationen permanent",
        "lifecycleRestore": "Gendan deaktiveret",
        "lifecycleRestoreMessage": "Afledte RUBISE-poster oprettes igen uden udløsermyndighed.",
        "lifecycleTitle": "{{action}}: {{name}}"
      },
      "overview": {
        "systemSummary": "Systemoversigt",
        "systemSummaryDescription": "Nuværende RF Bridge-beholdning og genkendelsesdækning.",
        "pairedSensors": "Parrede sensorer",
        "manualOverrides": "Manuelle tilsidesættelser",
        "sensorsWithWarnings": "Sensorer med advarsler",
        "pairingStatus": "Parringsstatus",
        "pairingStatusDescription": "Nuværende parringstilstand og seneste resultat.",
        "pairingIdle": "Parring inaktiv",
        "recentActivitySnapshot": "Øjebliksbillede af seneste aktivitet",
        "recentActivityDescription": "Senest sete sensorer fra den seneste opdatering.",
        "noRecentActivity": "Intet øjebliksbillede af seneste aktivitet",
        "liveViewHint": "Brug Sensorer > Live-visning til at overvåge sensoraktivitet i realtid.",
        "sensorHealth": "Sensorhelbred / advarsler",
        "sensorHealthDescription": "Åbn advarselsgrupper og sensorer, der skal gennemgås.",
        "diagnosticsHint": "Avancerede detaljer om anomalier og indlæring findes i Diagnostik.",
        "quickActions": {
          "title": "Hurtige handlinger",
          "description": "Almindelige vedligeholdelseshandlinger for RF Bridge.",
          "pair": {
            "title": "Parr en sensor",
            "description": "Åbn parringsvinduet, og indlær en ny RF-sensor."
          },
          "sensors": {
            "title": "Gennemgå sensorer",
            "description": "Søg i, undersøg og administrer parrede RF-sensorer."
          },
          "importExport": {
            "title": "Sikkerhedskopi eller gendannelse",
            "description": "Eksportér parrede RF-sensorer, eller validér en importfil."
          },
          "diagnostics": {
            "title": "Diagnostik",
            "description": "Gennemgå advarsler, og download diagnostik for RF Bridge."
          }
        },
        "quickActionsDescription": "Almindelige vedligeholdelseshandlinger for RF Bridge.",
        "remaining": "{{seconds}} s tilbage",
        "status": {
          "title": "Status for RF Bridge",
          "description": "Nuværende RF Bridge-beholdning og genkendelsesdækning."
        },
        "runtime": "Kørsel",
        "recentActivityCount": "Seneste aktivitet",
        "warnings": {
          "title": "Advarsler"
        },
        "recentActivity": {
          "title": "Øjebliksbillede af seneste aktivitet",
          "description": "Senest sete sensorer fra den seneste opdatering.",
          "emptyTitle": "Intet øjebliksbillede af seneste aktivitet",
          "emptyDescription": "Brug Sensorer > Live-visning til at overvåge sensoraktivitet i realtid."
        },
        "noWarnings": "Ingen sensoradvarsler for RF Bridge.",
        "warningGroups": {
          "mappingPending": "Åben/lukket kendes ikke endnu",
          "modeBlocked": "Tilstand blokeret",
          "suppressed": "Undertrykt",
          "needsReview": "Kræver gennemgang",
          "noTriggerAnchor": "Intet udløserankerpunkt",
          "anomaly": "Anomali",
          "override": "Tilsidesættelse",
          "sliceEmpty": "Slice-tom",
          "codeEvidence": "Kodebeviser"
        }
      },
      "live": {
        "title": "Live-sensoraktivitet",
        "description": "Sensortræf i realtid, mens denne skuffe er åben.",
        "emptyTitle": "Endnu ingen live-sensoraktivitet",
        "emptyDescription": "Udløs en sensor, mens denne skuffe er åben, for at se aktivitet dukke op her."
      },
      "importExport": {
        "exportTitle": "Eksportér",
        "exportDescription": "Download de nuværende parrede sensorer eller et øjebliksbillede af diagnostik.",
        "exportSensors": "Eksportér sensorer",
        "downloadDiagnostics": "Download diagnostik",
        "importTitle": "Importér",
        "importDescription": "Vælg en JSON-fil med sensorer, og validér den, før du anvender den.",
        "chooseJson": "Vælg JSON med sensorer",
        "validateImport": "Validér import",
        "previewTitle": "Forhåndsvis / anvend",
        "previewDescription": "Gennemgå indkommende ændringer, og vælg, hvordan de skal anvendes.",
        "safe": "Sikre",
        "duplicates": "Dubletter",
        "conflicts": "Konflikter",
        "addSafe": "Tilføj sikkert",
        "replaceConflicts": "Erstat konflikter",
        "fullReplace": "Fuld erstatning",
        "fullReplaceWarning": "Fuld erstatning fjerner og erstatter eksisterende sensorer.",
        "applyImport": "Anvend import",
        "noPreviewTitle": "Endnu ingen importforhåndsvisning",
        "noPreviewDescription": "Vælg en fil, og validér den for at forhåndsvise ændringerne.",
        "table": {
          "nameId": "Navn / ID",
          "type": "Type",
          "action": "Handling",
          "reason": "Årsag"
        },
        "backup": {
          "title": "Sikkerhedskopi",
          "description": "Eksportér parrede RF-sensorer, eller download et øjebliksbillede af diagnostik."
        },
        "restore": {
          "title": "Gendannelse",
          "description": "Vælg en JSON-fil med sensorer, og validér den, før du anvender ændringer."
        },
        "noPreview": "Endnu ingen importforhåndsvisning."
      },
      "diagnostics": {
        "emptyTitle": "Ingen diagnostik indlæst",
        "emptyDescription": "Brug opdater eller download for at indlæse det seneste øjebliksbillede af diagnostik.",
        "snapshotSummary": "Oversigt over øjebliksbillede",
        "snapshotDescription": "Totaler for Home Assistant-miljøet og RF Bridge-øjebliksbilledet.",
        "generated": "Genereret",
        "haVersion": "HA-version",
        "python": "Python",
        "timeZone": "Tidszone",
        "totalSensors": "Sensorer i alt",
        "uniqueCodes": "Unikke RF-koder",
        "dominantCodes": {
          "title": "Dominerende RF-koder"
        },
        "sensorSummary": "Oversigt over sensordiagnostik",
        "sensorSummaryDescription": "Parrede sensorer med aktuelle advarselsgrupper.",
        "anomalies": "Anomalier",
        "codeEvidence": "Kodebeviser",
        "sliceEmpty": "Slice-tom",
        "downloadTitle": "Download / rå diagnostik",
        "downloadDescription": "Download øjebliksbilledet, eller undersøg den rå diagnostiske payload.",
        "downloadJson": "Download diagnostik som JSON",
        "rawJson": "Rå diagnostik som JSON",
        "snapshot": {
          "title": "Oversigt over øjebliksbillede"
        },
        "warnings": {
          "title": "Sensoradvarsler"
        },
        "dominantCodesDescription": "De hyppigst observerede RF-koder i det nuværende diagnostiske øjebliksbillede.",
        "noDominantCodes": "Ingen dominerende RF-koder i dette øjebliksbillede.",
        "showingTopCodes": "Viser de øverste RF-koder.",
        "anomalyReview": {
          "title": "Gennemgang af anomalier",
          "description": "Gennemgå RF-koder, der ser ud til at høre til parrede sensorer, men ikke er betroede udløserkoder.",
          "empty": "Ingen uløste RF-anomalier.",
          "unresolved": "Uløst",
          "associated": "Tilknyttet",
          "dismissed": "Afvist",
          "doesNotTrigger": "Udløser ikke alarm",
          "associateNonTriggering": "Tilknyt som ikke-udløsende",
          "dismiss": "Afvis",
          "restore": "Gendan",
          "unassociate": "Fjern tilknytning",
          "markAsBattery": "Markér som batteri",
          "markAsTamper": "Markér som sabotage",
          "autoEvidenceNote": "Automatiske beviser markerer kun mulige ledsager- eller statuskoder. En type for sabotage eller status skal bekræftes manuelt eller med udtrykkelige enhedsbeviser. RF Bridge kan ikke registrere lavt batteri.",
          "seenInLastActivations": "Set i {{count}} af de seneste {{total}} accepterede aktiveringer",
          "seenInLastActivations_one": "Set i {{count}} af de seneste {{total}} accepterede aktiveringer"
        }
      },
      "detail": {
        "selectTitle": "Vælg en sensor",
        "selectDescription": "Vælg en sensor fra listen for at undersøge den her.",
        "summary": "Oversigt",
        "summaryDescription": "Administrer sensorens identitet og metadata for tilsidesættelse.",
        "name": "Navn",
        "nameHelp": "Visningsnavn vist i panelet",
        "userTypeOverride": "Tilsidesættelse af brugertype",
        "userTypeOverrideHelp": "Valgfri manuel tilsidesættelse. Lad den stå uden værdi for at beholde den udledte adfærd.",
        "useInferredType": "Brug udledt type",
        "sensorId": "Sensor-ID",
        "effectiveType": "Effektiv type",
        "userType": "Brugertype",
        "inherited": "Nedarvet",
        "inferredType": "Udledt type",
        "managedZone": "Administreret zone",
        "managedOrigin": "Administreret oprindelse",
        "confidence": "Sikkerhed",
        "created": "Oprettet",
        "saveChanges": "Gem ændringer",
        "resetChanges": "Nulstil ændringer",
        "alarmRouting": "Alarmrouting",
        "alarmRoutingDescription": "Hvordan denne sensor aktuelt vurderes af alarmforløbet.",
        "alarmState": "Alarmtilstand",
        "currentArmMode": "Nuværende tilkoblingstilstand",
        "triggerPathNow": "Udløsningsvej nu",
        "blockReason": "Årsag til blokering",
        "noTriggerContext": "Ingen aktiv udløsningskontekst",
        "blocked": "Blokeret",
        "notBlocked": "Ikke blokeret",
        "recognition": "Genkendelse",
        "recognitionDescription": "Nuværende udløsermyndighed og genkendelsens tilstand.",
        "recognitionMode": "Genkendelsestilstand",
        "triggerGate": "Udløsergate",
        "totalAttempts": "Forsøg i alt",
        "recognizedBursts": "Genkendte udbrud",
        "suppressionRatio": "Undertrykkelsesforhold",
        "lastSuppressedReason": "Seneste årsag til undertrykkelse",
        "triggerCapableCodes": "Udløsningsdygtige koder",
        "triggerCapableHelp": "Koder, der må udløse denne sensor",
        "associatedOnlyCodes": "Kun tilknyttede koder",
        "associatedOnlyHelp": "Ejede koder, der ikke er indledende udløserankre",
        "stateLearning": "Tilstandsindlæring",
        "stateLearningDescription": "Buckets for dørtilstand, semantik og beviser for overgange.",
        "stateKind": "Tilstandstype",
        "learningStatus": "Indlæringsstatus",
        "semanticMapping": "Semantisk kortlægning",
        "mappingReady": "Kortlægning klar",
        "mappingSource": "Kilde til kortlægning",
        "transitions": "Overgange",
        "longIdleResolutions": "Afklaringer ved lang inaktivitet",
        "bucketA": "Signal A",
        "bucketAHelp": "Nuværende tilstandsbucket A",
        "bucketB": "Signal B",
        "bucketBHelp": "Nuværende tilstandsbucket B",
        "seedBucketA": "Seed-bucket A",
        "seedBucketAHelp": "Indledende seeds fra A-siden ved parring",
        "seedBucketB": "Seed-bucket B",
        "seedBucketBHelp": "Indledende seeds fra B-siden ved parring",
        "noStateTitle": "Ingen vedvarende tilstandsmodel",
        "noStateDescription": "Denne sensor eksponerer i øjeblikket ikke en vedvarende tilstandsmodel.",
        "diagnosticsSummary": "Oversigt over diagnostik",
        "diagnosticsSummaryDescription": "En enkel oversigt over dybere kørselssignaler. Fulde opdelinger findes i Diagnostik.",
        "anomaliesDetected": "Registrerede anomalier",
        "recognitionSuppressions": "Undertrykkelser af genkendelse",
        "sliceEmptyCount": "Antal slice-tomme",
        "advancedDiagnostics": "Avanceret diagnostik",
        "availableInDiagnostics": "Tilgængelig i Diagnostik",
        "viewDiagnostics": "Vis diagnostik",
        "codes": "Koder",
        "codesDescription": "Skrivebeskyttede grupper af ejerskabs- og udløserkoder.",
        "primarySignatureCodes": "Primære / signaturkoder",
        "primarySignatureHelp": "Primære ejerskabsankre",
        "baseline": "Baseline",
        "baselineHelp": "Ejede baselinekoder",
        "triggerCapable": "Udløsningsdygtige",
        "triggerCapableInitialHelp": "Indledende udløserankre",
        "secondaryAssociated": "Sekundære / tilknyttede",
        "secondaryAssociatedHelp": "Ejede koder, der ikke udløser",
        "editPairedCodes": "Rediger parrede koder",
        "actionsDescription": "Sikre, følsomme og farlige vedligeholdelseshandlinger.",
        "safe": "Sikre",
        "sensitive": "Følsomme",
        "dangerous": "Farlige",
        "saveNameType": "Gem navn/type",
        "resetLearning": "Nulstil indlæring",
        "resetLearningAndOverride": "Nulstil indlæring, og ryd tilsidesættelse",
        "deleteSensor": "Slet sensor",
        "openClosedOverride": "Tilsidesættelse af åben / lukket",
        "needsBothSides": "Kræver først både A- og B-siden af døren",
        "mappingConfidence": "Sikkerhed {{confidence}} - {{reason}}",
        "unmapped": "ikke kortlagt",
        "swap": "Byt",
        "automatic": "Automatisk",
        "lastSeen": "Sidst set",
        "primaryCodes": "Primære koder",
        "secondaryCodes": "Sekundære koder",
        "acceptedValues": "Accepterede værdier"
      },
      "codeList": {
        "none": "Ingen",
        "codes": "Koder",
        "copied": "{{title}} kopieret"
      },
      "signature": {
        "title": "Rediger parrede koder",
        "warning": "Signaturændringer kan ødelægge genkendelsen, ugyldiggøre indlært adfærd og kan bagefter kræve en nulstilling af indlæringen.",
        "currentSignature": "Nuværende signatur",
        "currentBaseline": "Nuværende baseline",
        "currentTriggerCodes": "Nuværende udløsningsdygtige koder",
        "proposedSignature": "Foreslået signatur",
        "added": "Tilføjet",
        "removed": "Fjernet",
        "validation": "Validering",
        "valid": "Signaturen ser gyldig ud",
        "invalid": "Signaturen må ikke være tom",
        "likelyConflicts": "Sandsynlige konflikter",
        "exact": "nøjagtig",
        "overlap": "overlap",
        "acknowledge": "Jeg forstår, at dette kan ødelægge genkendelsen",
        "typeUpdate": "Skriv UPDATE for at fortsætte",
        "saveCodes": "Gem koder",
        "discardConfirm": "Kassere ikke-gemte signaturændringer?"
      },
      "time": {
        "never": "Aldrig",
        "none": "Ingen",
        "noRecentActivity": "Ingen seneste aktivitet",
        "justNow": "Lige nu",
        "secondsAgo": "{{count}} s siden",
        "secondsAgo_one": "{{count}} s siden",
        "minutesAgo": "{{count}} min siden",
        "minutesAgo_one": "{{count}} min siden",
        "hoursAgo": "{{count}} t siden",
        "hoursAgo_one": "{{count}} t siden"
      },
      "warnings": {
        "mappingPending": {
          "label": "Åben/lukket kendes ikke endnu",
          "description": "Denne sensor skal stadig gennemgås, før RUBISE fuldt ud kan klassificere dens RF-aktivitet.",
          "effect": "Sensoren kan være genkendt, men noget adfærd kan endnu ikke stoles på.",
          "recommendedAction": "Åbn Sensorer, og gennemgå sensorkortlægningen."
        },
        "modeBlocked": {
          "label": "Tilstand blokeret",
          "description": "Denne sensor har aktivitet, der er blokeret for en eller flere alarmtilstande.",
          "effect": "Aktivitet kan blive ignoreret i tilstande, hvor sensoren ikke må udløse.",
          "recommendedAction": "Gennemgå sensorens tilstandsindstillinger og zonetildelinger."
        },
        "suppressed": {
          "label": "Undertrykt",
          "description": "Denne sensor har aktivitet, der i øjeblikket undertrykkes af sikkerhedsregler i RF Bridge.",
          "effect": "Undertrykt aktivitet fremmes ikke som en betroet udløser.",
          "recommendedAction": "Åbn Diagnostik, og gennemgå nylig RF-aktivitet, før du ændrer adfærd."
        },
        "needsReview": {
          "label": "Kræver gennemgang",
          "description": "Denne sensor har indlært adfærd eller metadata, der bør kontrolleres.",
          "effect": "RUBISE kan fortsætte med at virke, men sensoren er muligvis ikke optimalt klassificeret.",
          "recommendedAction": "Åbn Sensorer, og bekræft sensorens type, rum og udløseradfærd."
        },
        "noTriggerAnchor": {
          "label": "Intet udløserankerpunkt",
          "description": "RUBISE har ikke identificeret en betroet, udløsningsdygtig RF-kode til denne sensor.",
          "effect": "Sensoren kan muligvis ikke udløse alarmen, før en pålidelig kode er indlært.",
          "recommendedAction": "Udløs sensoren normalt, eller parr den igen, så RUBISE kan lære den rigtige kode."
        },
        "common": {
          "whatItMeans": "Hvad det betyder:",
          "effect": "Effekt:",
          "recommendedAction": "Hvad du skal gøre:"
        },
        "anomaly": {
          "label": "Anomali",
          "description": "Denne sensor udsender RF-koder, der ikke svarer til dens normale indlærte adfærd.",
          "effect": "Nogle koder kan repræsentere sabotage, gendannelse, status eller enhedsspecifikke signaler.",
          "recommendedAction": "Gennemgå Diagnostik, og afgør, om de ekstra koder skal forblive kun tilknyttede eller fremmes efter gentagne beviser."
        },
        "override": {
          "label": "Tilsidesættelse",
          "description": "Denne sensor har manuelle indstillinger, der tilsidesætter indlært adfærd i RF Bridge.",
          "effect": "Manuelle valg har forrang over automatisk indlæring.",
          "recommendedAction": "Gennemgå sensoren, hvis tilsidesættelsen ikke længere er nødvendig."
        },
        "sliceEmpty": {
          "label": "Slice tom",
          "description": "RUBISE kunne ikke udlede et brugbart aktiveringsudsnit fra nylig RF-aktivitet.",
          "effect": "Indlæring og diagnostik har muligvis færre beviser for denne sensor.",
          "recommendedAction": "Udløs sensoren igen, og gennemgå Diagnostik, hvis advarslen vedvarer."
        },
        "codeEvidence": {
          "label": "Kodebeviser",
          "description": "Denne sensor har RF-kodebeviser, der endnu ikke er stærke nok til automatisk fremme.",
          "effect": "RUBISE holder koden forsigtig, indtil gentagen aktivitet bekræfter dens rolle.",
          "recommendedAction": "Brug sensoren normalt, og vurdér, om koden skal forblive kun tilknyttet."
        }
      },
      "status": {
        "idle": "Inaktiv",
        "success": "Lykkedes",
        "failed": "Mislykkedes",
        "duplicate": "Dublet",
        "latestOutcome": "Seneste parringsresultat",
        "warning": "Advarsel",
        "review": "Kræver gennemgang",
        "confirm": "Bekræft"
      },
      "warningFilters": {
        "override": "Tilsidesættelse",
        "mapping_pending": "Åben/lukket kendes ikke endnu",
        "suppressed": "Undertrykt",
        "mode_blocked": "Tilstand blokeret",
        "unresolved": "Uløst",
        "no_trigger_anchor": "Intet udløserankerpunkt",
        "anomaly": "Anomali",
        "needs_review": "Kræver gennemgang",
        "slice_empty": "Slice tom",
        "code_evidence": "Kodebeviser"
      },
      "sort": {
        "name": "Navn",
        "activity": "Aktivitet",
        "type": "Type",
        "created": "Oprettet"
      },
      "sensors": {
        "description": "Søg i, filtrér og undersøg parrede sensorer.",
        "searchPlaceholder": "Søg i navn, id eller koder",
        "type": "Type",
        "warning": "Advarsel",
        "sort": "Sortér",
        "liveViewOpen": "Live-visning åben",
        "resetFilters": "Nulstil filtre",
        "filtersActive": "Filtre aktive",
        "clearFilters": "Ryd filtre",
        "activeSearch": "Søgning: {{value}}",
        "activeType": "Type: {{value}}",
        "activeWarning": "Advarsel: {{value}}",
        "noMatch": "Ingen sensorer matcher de nuværende filtre",
        "noMatchDescription": "Prøv at rydde søge- eller advarselsfiltrene.",
        "backToSensors": "Tilbage til sensorer",
        "empty": {
          "title": "Ingen parrede RF-sensorer endnu",
          "description": "Start parring for at indlære en ny RF-dør-, PIR-, fjernbetjenings- eller ukendt sensor."
        },
        "details": {
          "triggerCapableCodes": "Udløsningsdygtige koder",
          "triggerCapableDescription": "Koder, der er betroet til at aktivere denne RF-sensor.",
          "associatedCodes": "Tilknyttede koder, der ikke udløser",
          "associatedDescription": "Koder relateret til denne sensor, såsom sabotage, overvågning, status eller ukendte sekundære signaler. Disse udløser ikke alarmen.",
          "unresolvedAnomalies": "Uløste anomalier",
          "noAssociatedCodes": "Ingen tilknyttede koder, der ikke udløser.",
          "noUnresolvedAnomalies": "Ingen uløste anomalier."
        },
        "lifecycleRemovedTitle": "Fjernede RF-sensorer",
        "lifecycleRemovedBody": "RF Bridge gemmer disse poster, så de kan gendannes sikkert. Gendannede sensorer forbliver deaktiverede.",
        "lifecycleSuppressedTitle": "Undertrykte RF-signaturer",
        "lifecycleSuppressedBody": "Glem en undertrykt signatur, så den samme RF-enhed kan parres igen."
      },
      "pairing": {
        "control": "Parringskontrol",
        "controlDescription": "Start et parringsvindue, og overvåg dets nuværende tilstand.",
        "window": "Parringsvindue",
        "windowHelp": "Standarden er {{defaultSeconds}} s. Du kan vælge et vindue pr. session mellem {{minSeconds}} s og {{maxSeconds}} s.",
        "finalizing": "Afslutter - accepterer sene udbrud i {{seconds}} s",
        "active": "Parring aktiv - {{remaining}} s tilbage af et vindue på {{window}} s",
        "notRunYet": "Der er endnu ikke kørt nogen parring.",
        "manualAdd": "Tilføj sensor manuelt",
        "manualAddDescription": "Reserve kun til avanceret brug til at tilføje en sensor direkte ud fra kendte koder.",
        "optionalDisplayName": "Valgfrit visningsnavn",
        "typeOverride": "Tilsidesættelse af type",
        "unknownUnset": "Ukendt / ikke angivet",
        "signatureCodes": "Signaturkoder",
        "signaturePlaceholder": "Én kode pr. linje eller kommasepareret",
        "signatureHelp": "Tilføj kun de ejede signaturkoder. Sensor-ID'et genereres automatisk.",
        "result": "Parringsresultat",
        "resultDescription": "Seneste parringsresultat og ejede kodegrupper.",
        "diagnostics": "Parringsdiagnostik",
        "diagnosticsDescription": "Valg af vinder og oversigt over parringsprofil.",
        "summaryMode": "Tilstand",
        "summaryWinnerReject": "Vinder / afvist",
        "summaryCoverage": "Dækning",
        "summaryMargin": "Margin",
        "stateAnchorPrimaryCodes": "Primære koder for tilstandsanker",
        "familyAuxiliaryCodes": "Hjælpekoder i familien",
        "companionOnlyCodes": "Kun ledsagerkoder",
        "rawPairingProfile": "Rå parringsprofil",
        "lastCreated": "Seneste parring oprettede {{sensor}}",
        "lastDuplicate": "Seneste parring matchede en eksisterende sensor.",
        "lastFailed": "Seneste parring mislykkedes: {{reason}}",
        "pairedWithAuxiliary": "Parret med hjælpekoder",
        "pairedAsDoorFamilySensor": "Parret som sensor i dørfamilien",
        "pairedAsSimpleSensor": "Parret som enkel sensor",
        "matchedExistingSensor": "Matchede den eksisterende sensor {{sensor}}",
        "failedGeneric": "Parringen mislykkedes.",
        "openSensor": "Åbn sensor",
        "openExistingSensor": "Åbn eksisterende sensor",
        "pairAnother": "Parr en anden",
        "openDiagnostics": "Åbn diagnostik",
        "title": "Parr RF-sensor",
        "description": "Åbn et midlertidigt indlæringsvindue, og udløs én RF-sensor.",
        "disabled": "Parring er utilgængelig, mens RF Bridge er deaktiveret.",
        "status": {
          "idle": "Inaktiv",
          "listening": "Lytter",
          "success": "Lykkedes",
          "failed": "Mislykkedes",
          "duplicate": "Dublet"
        },
        "profile": {
          "title": "Hvad parrer du?",
          "auto": {
            "label": "Auto / Smart registrering",
            "description": "RUBISE analyserer RF-aktiviteten og vælger automatisk den bedste sensormodel. Dette er standarden og virker godt til de fleste sensorer."
          },
          "doorContact": {
            "label": "Dør- / Kontaktsensor",
            "description": "Bruges til åben/lukket-sensorer såsom døre, vinduer, låger, skuffer eller kontaktsensorer. RUBISE kræver beviser for begge tilstande, før den gemmer den som en betroet dørsensor."
          },
          "pirMotion": {
            "label": "PIR- / Bevægelsessensor",
            "description": "Bruges til bevægelsessensorer. RUBISE forventer gentagne aktiveringer i bevægelsesstil uden vedvarende åben/lukket-tilstande."
          },
          "remoteOther": {
            "label": "Fjernbetjening / Knap / Andet",
            "description": "Bruges til fjernbetjeninger, panikknapper, dørklokker, engangssensorer eller ukendte RF-enheder. RUBISE undgår at behandle den som en dør-/kontaktsensor, medmindre du senere gennemgår den."
          }
        },
        "instructions": {
          "auto": "Brug den eksisterende automatiske parringslogik. Bedst, når du er usikker, eller når sensoren har usædvanlig RF-adfærd.",
          "doorContact": "For dør-/kontaktsensorer skal du gennemføre 3 fulde åbne/lukke-cyklusser under parring. Vent 2 til 3 sekunder mellem hver bevægelse, så RUBISE tydeligt kan adskille tilstandene.\n\nEksempel:\nÅbn -> vent 2-3 s -> Luk -> vent 2-3 s -> Åbn -> vent 2-3 s -> Luk -> vent 2-3 s -> Åbn -> vent 2-3 s -> Luk\n\nParr ikke en dørsensor med kun én bevægelse. RUBISE har brug for begge tilstande for sikkert at bruge den som dør-/kontaktsensor.",
          "pirMotion": "Udløs bevægelsessensoren flere gange under parring. Vent et par sekunder mellem udløsningerne, hvis sensoren har en ventetid.",
          "remoteOther": "Brug dette til fjernbetjeninger, knapper, dørklokker, panikknapper eller RF-enheder, der ikke repræsenterer en vedvarende åben/lukket-tilstand."
        },
        "lastNeedsReview": "Seneste parring kræver gennemgang: {{reason}}",
        "confirm": {
          "title": "Ny RF-sensor fundet",
          "detectedType": "Registreret type",
          "expectedProfile": "Forventet profil",
          "triggerCapableCodes": "Udløsningsdygtige koder",
          "nonTriggeringCodes": "Kun tilknyttede koder / koder, der ikke udløser",
          "stateMapping": "Kortlægning af åben/lukket-tilstand",
          "warnings": "Advarsler"
        },
        "review": {
          "title": "Parring kræver gennemgang"
        },
        "validation": {
          "autoMode": "Auto-tilstand bevarede den eksisterende parringsadfærd.",
          "guidedConfirmRequired": "Gennemgå den registrerede RF-sensor, før du gemmer den.",
          "doorTwoStateConfirmed": "Parring af dør/kontakt fandt betroede beviser for begge tilstande.",
          "pirStatelessTriggerConfirmed": "Parring i bevægelsesstil fandt pålidelige udløserbeviser.",
          "remoteStatelessTriggerConfirmed": "Parring af fjernbetjening/knap fandt pålidelige udløserbeviser.",
          "doorMissingSecondState": "Dørparring ufuldstændig. RUBISE registrerede kun én pålidelig dørtilstand, så den blev ikke gemt som en betroet dør-/kontaktsensor.",
          "doorSemanticMappingAmbiguous": "Kortlægningen af dørtilstand er tvetydig. Bekræft åben/lukket-siderne, før du stoler på den som dør-/kontaktsensor.",
          "doorSecondSideOnlyAnomaly": "Den anden dørside viste sig kun som anomali eller bevis, der ikke udløser.",
          "doorNoTriggerAnchor": "Dørparringen fandt ikke en udløsningsdygtig ankerkode.",
          "pirLooksTwoState": "Dette ligner mere en dør-/kontaktsensor end en PIR-bevægelsessensor.",
          "pirNoReliableTrigger": "PIR-parringen fandt ikke en pålidelig udløserkode.",
          "remoteLooksTwoState": "Dette ligner mere en dør-/kontaktsensor end en fjernbetjenings-/knapenhed.",
          "ownerConflict": "Parringen fandt koder, der ser ud til at tilhøre en anden sensor.",
          "duplicateSensor": "Parringen matchede en eksisterende sensor.",
          "notEnoughEvidence": "Parringen indsamlede ikke nok pålidelige RF-beviser."
        },
        "actions": {
          "tryAgain": "Prøv at parre igen",
          "saveAsUnknown": "Gem som ukendt sensor / sensor uden tilstand",
          "saveForReview": "Gem kun til gennemgang",
          "confirmSave": "Bekræft og gem",
          "saveAsPirAnyway": "Gem alligevel som PIR",
          "saveAsRemoteAnyway": "Gem alligevel som fjernbetjening/knap"
        },
        "lastPendingConfirmation": "Seneste parring er klar til bekræftelse: {{reason}}",
        "sharedCodesWarning": "Bruges også af en anden sensor: {{codes}}. Disse koder udløser aldrig denne sensor.",
        "openSettings": "Åbn RF-indstillinger",
        "signalsHeard": "Hørte signaler: {{count}}",
        "failure": {
          "noSignal": "RUBISE hørte intet signal. Kontrollér, at RF-modulet er online, flyt sensoren tættere på, og prøv igen.",
          "tooFew": "RUBISE hørte ikke nok tydelige signaler. Udløs sensoren 3 eller 4 gange med et par sekunders mellemrum, og prøv igen."
        },
        "doorNow": {
          "question": "Er døren åben eller lukket lige nu?",
          "help": "Det fortæller RUBISE, hvilket signal der betyder åben, så det aldrig ligner en åbning, når døren lukkes.",
          "notSure": "Ikke sikker",
          "savedOpen": "Gemt: døren er åben.",
          "savedClosed": "Gemt: døren er lukket."
        }
      },
      "actions": {
        "startPairing": "Start parring",
        "openSensors": "Åbn sensorer",
        "openImportExport": "Åbn import / eksport",
        "openDiagnostics": "Åbn diagnostik",
        "openLiveView": "Åbn live-visning",
        "openSystemSettings": "Åbn RF Bridge-indstillinger",
        "openDiagnosticsFiltered": "Åbn Diagnostik",
        "openSensorsFiltered": "Åbn Sensorer",
        "openSensor": "Åbn sensor",
        "dismissAllAnomalies": "Afvis alle anomalier",
        "openSettings": "Åbn indstillinger"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "Eksponér RF Bridge binary sensors",
          "description": "Opret Home Assistant binary_sensor-entiteter til integrerede RF Bridge-sensorer. Slå dette fra, hvis du kun vil have RUBISE til at administrere RF-sensorer internt.",
          "warningDuplicateAvoidance": "RF Bridge-sensorer administreres under fanen RF Bridge i begge tilfælde. Deaktivér eksponering for at undgå dublerede binary_sensor-rækker i Home Assistant."
        },
        "title": "RF Bridge-indstillinger",
        "pairing": {
          "title": "Parring og opbevaring",
          "description": "Tilpas indlæringsvinduet, sikkerhedsperioden for sene udbrud og kapaciteten for diagnostiske udbrud."
        },
        "runtime": {
          "title": "Kørsel og eksterne integrationer",
          "description": "Styr integreret indgang, udsendelse af eksterne kompatibilitetshændelser og valgfrie Home Assistant-entiteter."
        },
        "status": {
          "description": "Skrivebeskyttet status for integreret kørsel, udsendelse af eksterne kompatibilitetshændelser, parrede sensorer og bevarede udbrud.",
          "title": "Kørselsstatus"
        },
        "description": "Konfigurer integreret RF-indgang, udsendelse af eksterne kompatibilitetshændelser, parringsvinduer og bevaret diagnostisk kapacitet."
      },
      "disabled": {
        "title": "RF Bridge er deaktiveret",
        "description": "Gemte RF-sensorer og diagnostik forbliver tilgængelige. Parring og live-indtagelse kræver, at den integrerede RF Bridge-kørsel aktiveres."
      },
      "codeKinds": {
        "batteryLow": "Lavt batteri",
        "tamper": "Sabotage",
        "supervision": "Overvågning",
        "status": "Statuskode",
        "unknownSecondary": "Ukendt sekundær kode",
        "other": "Anden kode",
        "associated": "Tilknyttet kode",
        "trigger": "Udløserkode",
        "unknownCompanion": "Ukendt ledsagerkode",
        "possibleCompanion": "Mulig ledsagerkode",
        "possibleStatusCompanion": "Mulig status- / ledsagerkode",
        "possibleBatteryStatusCompanion": "Mulig batteri-/statusledsager",
        "possibleTamperStatusCompanion": "Mulig sabotage-/statusledsager"
      },
      "help": {
        "actions": {
          "openSensors": "Åbn Sensorer",
          "openDiagnostics": "Åbn Diagnostik",
          "openSystem": "Åbn Systemindstillinger",
          "openImportExport": "Åbn Import / Eksport",
          "openPairing": "Åbn Parring"
        },
        "sections": {
          "setup": {
            "title": "Indledende opsætning",
            "points": {
              "1": "Forbind og validér modtageren eller ESPHome-broen i Home Assistant.",
              "2": "Aktivér Integreret RF Bridge i Systemindstillinger.",
              "3": "Vælg, om selvstændige kompatibilitetshændelser skal forbruges under migreringen.",
              "4": "Undgå at køre dublerede autoritative forløb, der indtager den samme frame to gange.",
              "5": "Åbn Diagnostik, og bekræft, at observationer ankommer, før du begynder at parre."
            },
            "summary": "Aktivér én autoritativ kørsel, og verificér ren RF-modtagelse.",
            "intro": "Start med hardwaremodtagelsen, aktivér derefter den integrerede styring, og parr først derefter alarmsensorer."
          },
          "troubleshooting": {
            "title": "Fejlfinding",
            "summary": "Find fejl ved at kontrollere transport, ejerskab, indlæring og politik i rækkefølge.",
            "points": {
              "1": "Ingen aktivitet: verificér modtagerens strøm, logfiler, frekvens, understøttelse af protokol, antenne og konfiguration af indtagelse.",
              "2": "Parringen finder intet: kom tættere på, øg antallet af bevidste gentagelser, og reducer RF-trafik i nærheden.",
              "3": "Dublet afvist: find den eksisterende ejer i stedet for at oprette en anden post.",
              "4": "Genkendt, men ingen alarm: undersøg udløsermyndighed, sensorens aktiverede tilstand, zone, tilstand og nuværende alarmtilstand.",
              "5": "Forkert åben/lukket-tilstand: gentag ren retningstest, og gennemgå kortlægningsbeviserne.",
              "6": "For mange anomalier: kontrollér modtagerstøj og hardwareplacering, før du klassificerer koder manuelt."
            },
            "intro": "Start ved modtageren, og arbejd dig fremad gennem forløbet i stedet for at ændre flere indstillinger på én gang."
          },
          "esphome": {
            "title": "Forholdet til ESPHome",
            "points": {
              "1": "Brug den dokumenterede RUBISE-tjeneste til RF-indtagelse eller en understøttet hændelsesbro.",
              "2": "Opbevar hemmeligheder i ESPHome-/Home Assistant-konfigurationen, aldrig i RF-diagnostik eller eksporter.",
              "3": "Validér genereret ESPHome-YAML, før du flasher, og test modtagelsen, før du aktiverer alarmzoner."
            },
            "summary": "ESPHome kan transportere RF-observationer; RUBISE forbliver genkendelsesmyndigheden.",
            "intro": "En ESPHome-modtager kan eksponere opfangede data for Home Assistant og RUBISE uden selv at træffe alarmbeslutninger."
          },
          "what": {
            "title": "Hvad RF Bridge gør",
            "summary": "Forbind almindelige 433 MHz-sensorer med RUBISEs administrerede alarmforløb.",
            "points": {
              "1": "Brug den til kompatible dørkontakter, PIR-bevægelsessensorer, fjernbetjeninger og lignende envejs RF-enheder.",
              "2": "RF er ofte uden autentificering og envejs. Behandl det som et alarminput, ikke som bevis på identitet.",
              "3": "RF Bridge erstatter ikke brugere, zoner, tilstande, Sensorstyring eller alarmens tilstandsmaskine."
            },
            "intro": "Den integrerede RF Bridge modtager radioobservationer, grupperer udbrud, genkender parrede enheder og udsender normaliseret sensoraktivitet."
          },
          "sensorManagement": {
            "title": "Administration af RF-sensorer",
            "points": {
              "1": "En parret RF-sensorpost gemmer metadata om genkendelse og indlæring.",
              "2": "En post i Sensorstyring styrer navn, type, aktiveret tilstand, zone og alarmadfærd.",
              "3": "En valgfri Home Assistant binary_sensor er en bekvem projektion, ikke RF-kildens sandhed.",
              "4": "At slette eller deaktivere ét lag betyder ikke, at alle andre lag er fjernet."
            },
            "summary": "Kend forskellen på parrede RF-poster, administrerede sensorer og HA-entiteter.",
            "intro": "RF Bridge-registret ejer radioidentiteten; Sensorstyring ejer den alarmvendte konfiguration."
          },
          "edgeCases": {
            "title": "Vigtige grænsetilfælde",
            "points": {
              "1": "Én fysisk handling skaber almindeligvis mange dublerede frames; undertrykkelse af udbrud er forventet.",
              "2": "Batteri- eller overvågningsframes kan ankomme uden en brugerhandling.",
              "3": "En tabt lukkeframe kan lade en projiceret kontakttilstand være forældet indtil næste observation.",
              "4": "To enheder med overlappende identifikatorer må ikke tildeles modstridende ejerskab.",
              "5": "Jamming, genafspilning, interferens eller et fladt batteri kan forhindre pålidelig modtagelse."
            },
            "intro": "Simple RF-enheder har reelle begrænsninger, som konfiguration ikke helt kan fjerne.",
            "summary": "Planlæg for dublerede frames, batterimeddelelser, interferens og usikkerhed om tilstand ved envejskommunikation."
          },
          "security": {
            "title": "Sikkerhed og privatliv",
            "points": {
              "1": "Brug ikke en RF-fjernbetjening eller sensor som eneste identitetsfaktor til følsom godkendelse af frakobling.",
              "2": "Brug PIN, nøglebrik eller andre administrerede legitimationsoplysninger via RUBISEs normale godkendelsesforløb.",
              "3": "Offentliggør aldrig rå RF-koder, legitimationsoplysninger, PIN-koder eller husstandssignaturer i skærmbilleder eller offentlige logfiler.",
              "4": "Begræns eksponeringen af kompatibilitetshændelser, og beskyt Home Assistant, MQTT, ESPHome og netværksadgang.",
              "5": "Behold en testet sikkerhedskopi, og gennemgå usædvanlig RF-aktivitet, før du stoler på nye tilknytninger."
            },
            "intro": "De fleste billige 433 MHz-sensorer giver ikke stærk autentificering eller fortrolighed.",
            "summary": "Behandl RF som observerbart input, der kan afspilles igen, og hold følsomme beviser ude af den almindelige brugerflade."
          },
          "frequency": {
            "title": "433 MHz-kompatibilitet",
            "summary": "Frekvens alene garanterer ikke protokolkompatibilitet.",
            "points": {
              "1": "Bekræft enhedens frekvens og lokale radiobestemmelser, før du køber hardware.",
              "2": "Krypterede produkter, produkter med rullende koder, tovejsprodukter eller proprietære produkter kan muligvis ikke indlæres.",
              "3": "Rækkevidden afhænger af antenner, vægge, interferens, batterier og modtagerens placering."
            },
            "intro": "En modtager skal understøtte den modulation og protokol, som den fysiske sensor producerer."
          },
          "zonesModes": {
            "title": "Zoner og tilkoblede tilstande",
            "points": {
              "1": "Tildel den administrerede sensor til den tilsigtede zone efter parring.",
              "2": "Inkludér eller ekskludér den zone bevidst i hver tilkoblet tilstand.",
              "3": "Brug live-aktivitet og en kontrolleret tilkoblingstest til at verificere hele vejen."
            },
            "summary": "Genkendelse sker først; den nuværende alarmpolitik afgør konsekvensen.",
            "intro": "En gyldig RF-aktivering kan bevidst blokeres af zone- og tilstandskonfigurationen."
          },
          "architecture": {
            "title": "Hvordan data når RUBISE",
            "intro": "RUBISE adskiller radiotransport fra genkendelse og alarmgodkendelse.",
            "points": {
              "1": "En modtager opfanger en frame, og en betroet integration videresender en normaliseret observation.",
              "2": "RF Bridge grupperer gentagne frames i udbrud og matcher dem med en ejet parret sensor.",
              "3": "En genkendt hændelse går ind i Sensorstyring, hvor zone- og tilstandspolitik anvendes.",
              "4": "Rå RF-frames må ikke kalde alarmovergange direkte eller omgå det administrerede sensorforløb."
            },
            "summary": "Modtager til ESPHome eller integration, derefter genkendelse, Sensorstyring og alarmlogik."
          },
          "testing": {
            "title": "Tjekliste til sikker test",
            "points": {
              "1": "Hold alarmen frakoblet, og bekræft, at modtageren ser den fysiske enhed.",
              "2": "Parr én enhed, og verificér dens navn, type og ejerskab af signaturen.",
              "3": "Brug live-aktivitet til at teste hver tilsigtet tilstand eller bevægelsesaktivering.",
              "4": "Bekræft, at ledsager-/statustrafik ikke er markeret som udløsningsdygtig.",
              "5": "Tildel den rigtige zone, og verificér inkludering i den tilsigtede tilkoblede tilstand.",
              "6": "Kør en kontrolleret tilkoblingstest med en godkendt frakoblingsmetode klar."
            },
            "intro": "En vellykket radiooptagelse alene er ikke en alarmtest fra ende til anden.",
            "summary": "Verificér modtagelse, genkendelse, politik og alarmadfærd ét lag ad gangen."
          },
          "diagnostics": {
            "title": "Diagnostik og advarsler",
            "points": {
              "1": "\"Åben/lukket kendes ikke endnu\" og intet udløserankerpunkt tyder på ufuldstændig indlæring.",
              "2": "Tilstand blokeret betyder, at genkendelsen lykkedes, men alarmpolitikken forhindrede en udløsning.",
              "3": "Undertrykt tyder normalt på et dubletudbrud eller ledsagetrafik, der ikke udløser.",
              "4": "Kræver gennemgang, anomali og kodebeviser kræver bevidst menneskelig fortolkning.",
              "5": "Download diagnostik til support, men behandl filen som følsomme husstandsmetadata."
            },
            "summary": "Læs beviser, undertrykkelse og politikblokeringer uden at blotlægge rå husstandssignaler.",
            "intro": "Diagnostik forklarer genkendelseskvaliteten og hvorfor en observation blev eller ikke blev til en aktivering."
          },
          "sensorBehavior": {
            "title": "Sensoradfærd og indlæring",
            "points": {
              "1": "Primære koder identificerer aktiveringsbeviser, der er indlært under bevidst parring.",
              "2": "Sekundære koder kan repræsentere batteri, sabotage, overvågning, status eller ukendt ledsagetrafik.",
              "3": "Indlæringen forbedres med rene, gentagne observationer fra den virkelige verden.",
              "4": "Nulstil kun indlæringen, når beviserne er forældede, eller en bevidst hardwareændring kræver det."
            },
            "summary": "Gentagne observationer adskiller udløserbeviser fra trafik om batteri, sabotage og overvågning.",
            "intro": "Mange RF-sensorer sender flere beslægtede koder; ikke enhver ejet kode bør aktivere alarmen."
          },
          "doorMapping": {
            "title": "Kortlægning af dør åben og lukket",
            "summary": "Dørtilstand kræver pålidelige retningsbeviser.",
            "points": {
              "1": "Brug bevidste åbne- og lukkecyklusser under parring, og undgå at flytte andre RF-enheder.",
              "2": "\"Åben/lukket kendes ikke endnu\" betyder, at RUBISE genkender sensoren, men ikke ved, hvilket signal der betyder åben.",
              "3": "Gennemtving ikke manuelt en tilstandskortlægning ud fra en enkelt observation.",
              "4": "Test begge overgange i live-aktivitet, før du stoler på åben/lukket-historik."
            },
            "intro": "En parret kontakt kan genkendes, før RUBISE med sikkerhed ved, hvilken observation der betyder åben eller lukket."
          },
          "importExport": {
            "title": "Import, eksport og gendannelse",
            "summary": "Validér registerændringer, før du anvender dem.",
            "points": {
              "1": "Eksportér før større vedligeholdelse af RF-registret.",
              "2": "Validér en import, og gennemgå sikre, duplikerede og modstridende signaturer.",
              "3": "Tilføj sikkert er den forsigtige standard; erstat konflikter og fuld erstatning kræver bevidst gennemgang.",
              "4": "Importer erstatter ikke en kontrolleret fysisk test efter gendannelsen."
            },
            "intro": "Eksporter bevarer konfigurationen af parrede sensorer til migrering og gendannelse; importer kan komme i konflikt med det nuværende ejerskab."
          },
          "binarySensors": {
            "title": "Valgfrie Home Assistant binary sensors",
            "points": {
              "1": "Disse entiteter afspejler den administrerede RF-tilstand og er valgfrie.",
              "2": "At slå dem fra deaktiverer ikke RUBISEs interne RF-genkendelse.",
              "3": "Før ikke den projicerede entitet tilbage i RUBISE som en dubleret alarmkilde."
            },
            "intro": "RUBISE kan oprette HA binary_sensor-entiteter til integrerede RF-sensorer.",
            "summary": "Eksponér genkendte tilstande til dashboards og automatiseringer uden at skabe en ekstra alarmvej."
          },
          "triggerAuthority": {
            "title": "Ejerskab versus udløsermyndighed",
            "points": {
              "1": "Parring beviser, at koder tilhører én RF-sensorpost.",
              "2": "Udløsningsdygtige koder er en snævrere delmængde, understøttet af aktiveringsbeviser.",
              "3": "Koder, der ikke udløser, kan opdatere diagnostikken uden at udsende en aktivering.",
              "4": "Sensorens aktiverede tilstand, zoneinkludering, tilkoblingstilstand, omgåelser og alarmtilstand gælder stadig."
            },
            "summary": "En genkendt kode har ikke automatisk lov til at udløse.",
            "intro": "Tilknytning giver ikke udløsermyndighed. RUBISE kræver udtrykkelige indlærte udløserbeviser og den almindelige alarmpolitik."
          },
          "compatibility": {
            "title": "Eksterne kompatibilitetshændelser",
            "summary": "Udgiv valideret integreret RF-aktivitet til automatiseringer og andre integrationer.",
            "points": {
              "1": "Aktivér kun udsendelse, når en betroet automatisering eller integration har brug for den offentlige hændelseskontrakt.",
              "2": "Hændelsesnavnene forbliver stabile: rf_bridge_burst, rf_bridge_frame, sensor, battery og parringsresultater.",
              "3": "Hver udsendt hændelse bærer markører for integreret oprindelse og normaliserede felter.",
              "4": "Behandl RF-værdier og sensoridentifikatorer som private husstandstelemetridata."
            },
            "intro": "Eksterne kompatibilitetshændelser er valgfrie hændelser, der kun er til output. RUBISE behandler aldrig eksternt udløste rf_bridge_*-hændelser som RF-indgang."
          },
          "advanced": {
            "title": "Avanceret tilstand og tjenestereference",
            "points": {
              "1": "Brug tjenester til kontrolleret indtagelse, parring, eksport/import, opstartsmeddelelse og nulstilling af indlæring.",
              "2": "Tjenestekald validerer stadig payloads og går gennem RF Bridge-styringen.",
              "3": "Undgå at redigere signaturer manuelt, medmindre du har opfanget og verificeret den fysiske adfærd."
            },
            "summary": "Brug kun lavniveauværktøjer, når det normale guidede forløb ikke er tilstrækkeligt.",
            "intro": "Avanceret tilstand afslører beviser og vedligeholdelseskontroller; den lemper ikke alarmens sikkerhedsregler."
          },
          "anomalies": {
            "points": {
              "1": "Tilknyt kun velforståede beviser for sabotage, overvågning eller status.",
              "2": "Afvisning skjuler en gennemgået anomali; den gør ikke koden udløsningsdygtig.",
              "3": "Fjern tilknytningen af en kode, når senere beviser viser, at den ikke hører til sensoren.",
              "4": "Gentag kontrolleret test efter enhver ændring af modellen."
            },
            "intro": "Anomalier er observationer, der endnu ikke passer sikkert ind i den indlærte model.",
            "summary": "Klassificér eller afvis beviser uden ved et uheld at fremme dem til en alarmudløser.",
            "title": "Gennemgang af anomalier"
          },
          "pairing": {
            "points": {
              "1": "Dørkontakt: start lukket, start parring af Dørkontakt, og åbn og luk den derefter flere gange.",
              "2": "PIR: lad den falde til ro, start parring af PIR-bevægelse, og skab derefter flere adskilte bevægelsesaktiveringer.",
              "3": "Fjernbetjening: start parring af Fjernbetjening / Andet, og tryk kun på den ønskede knap gentagne gange.",
              "4": "Gennemgå primære udløserkoder og sekundære/statusbeviser, før du bekræfter.",
              "5": "En dubletsignatur afvises, fordi én RF-identitet ikke sikkert kan tilhøre to poster.",
              "6": "Hvis optagelsen er støjfyldt eller tvetydig, så annullér og gentag, i stedet for at gennemtvinge en tilknytning."
            },
            "summary": "Opfang bevidste, gentagne fysiske handlinger inden for et afgrænset parringsvindue.",
            "intro": "Parr én enhed ad gangen i et roligt RF-miljø, og brug den matchende profil.",
            "title": "Parringsguide"
          }
        },
        "backToOverview": "Tilbage til oversigten",
        "context": {
          "what": {
            "title": "Ny med RF Bridge?",
            "description": "Gennemgå arkitekturen, den indledende opsætning og sikkerhedsgrænserne, før du parrer."
          },
          "openGuide": "Åbn relateret guide",
          "diagnostics": {
            "title": "Gør advarsler til sikre handlinger",
            "description": "Brug beviser og gennemgang af anomalier uden at fremme usikre RF-koder."
          },
          "pairing": {
            "title": "Parr med en bevidst testsekvens",
            "description": "Se sensorspecifikke parringstrin, forventede optagelser og håndtering af dubletter."
          },
          "sensorManagement": {
            "title": "Forstå ejerskab og udløsermyndighed",
            "description": "Lær, hvordan parrede poster, administrerede sensorer, zoner, tilstande og valgfrie HA-entiteter adskiller sig."
          },
          "importExport": {
            "title": "Tag sikkerhedskopi uden at importere usikre konflikter",
            "description": "Gennemgå validering, sammenfletningsstrategier og hvad en RF-eksport indeholder."
          },
          "settings": {
            "title": "Konfigurer den integrerede kørsel",
            "description": "Aktivér RF-behandling, kompatibilitetshændelser, Home Assistant-entiteter og opbevaring af parring fra denne dedikerede indstillingsvisning."
          }
        },
        "safetyTitle": "Sikkerhedsgrænse",
        "snapshot": {
          "paired": "Parrede RF-sensorer",
          "binarySensors": "Binære HA-sensorer",
          "runtime": "Integreret kørsel",
          "bursts": "Gemte diagnostiske udbrud",
          "externalEvents": "Kompatibilitet med selvstændige hændelser",
          "compatEvents": "Udsendelse af ældre hændelser"
        },
        "registry": {
          "sensorTypes": "Administrerede RF-sensortyper",
          "compatibilityEvents": "Valgfrie kompatibilitetshændelser",
          "anomalyActions": "Tilgængelige handlinger til gennemgang af anomalier",
          "pairingProfiles": "Parringsprofiler, der understøttes af denne version",
          "warningCategories": "Diagnostiske advarselskategorier",
          "services": "RF Bridge-tjenester"
        },
        "jumpLabel": "Gå til hjælpesektionen om RF Bridge",
        "title": "Guide til opsætning og sikkerhed for RF Bridge",
        "snapshotTitle": "Øjebliksbillede af den nuværende installation",
        "loadFailed": "Hjælpevisningen kunne ikke indlæses.",
        "snapshotUnavailableHelp": "Guiden er stadig tilgængelig. Kørselsmetadata kunne ikke indlæses, og ingen RF-adfærd blev ændret.",
        "snapshotDescription": "Datasikre antal og kontakter fra det nuværende RF Bridge-register. Rå RF-koder vises aldrig her.",
        "failureIsolation": "Parring, genkendelse og alarmdrift i RF Bridge er upåvirkede. Prøv guiden igen, eller fortsæt med at bruge de andre faner.",
        "description": "Lær, hvordan 433 MHz-enheder når RUBISE, hvordan du parrer sensorer sikkert, fortolker diagnostik og tester uden at svække alarmbeskyttelsen.",
        "safetySummary": "Rå RF-frames må ikke omgå parrings- og genkendelsesstyringen i RF Bridge. Parring identificerer ejerskab; almindelige kontroller af Sensorstyring, zone, tilstand og alarm afgør stadig, om en hændelse kan udløse.",
        "loading": "Indlæser RF Bridge-guide...",
        "snapshotUnavailable": "Live-øjebliksbillede af RF Bridge utilgængeligt",
        "eventsOutputOnly": "Disse hændelser er kun udgående. RUBISE reagerer ikke på rf_bridge_*-hændelser, der udsendes af andre systemer.",
        "eventField": "Felt",
        "eventFieldType": "Type",
        "eventFieldRequired": "Påkrævet"
      },
      "errors": {
        "codeOwnedByOtherSensor": "Én af disse RF-koder tilhører allerede en anden sensor, så den blev ikke gemt. Åbn den sensor, eller parr igen."
      }
    },
    "esphome": {
      "title": "ESPHome-styring",
      "yamlBuilder": "YAML-builder",
      "devices": "Administrerede enheder",
      "managedDevices": "Administrerede ESPHome-enheder",
      "discoveryResults": "Resultater af registrering",
      "relay": "Relæ",
      "stateChecker": "Tilstandskontrol",
      "alarmPanel": "Alarmpanel",
      "manager": {
        "intro": "Tilføj ESPHome-enheder, der allerede er forbundet til Home Assistant, tildel dem deres RUBISE Home Alarm-rolle, og undersøg de rollespecifikke tjenester, der genereres til dem.",
        "discoveryHint": "Registrering er opt-in. Registrerede enheder administreres aldrig, før du tilføjer dem.",
        "discovering": "Registrerer...",
        "discover": "Registrér ESPHome",
        "reloadBridge": "Genindlæs bro",
        "addManually": "Tilføj manuelt",
        "noManagedDevices": "Ingen administrerede ESPHome-enheder endnu. Brug registrering, eller tilføj en enhed manuelt.",
        "discoveryIntro": "ESPHome-enheder registreres fra Home Assistants enheds-/entitetsregistre. Udledning af rolle er forsigtig; gennemgå eller tilsidesæt rollen, før du gemmer.",
        "noDiscoveryResults": "Der blev ikke fundet nogen ESPHome-enheder. Du kan stadig tilføje en enhed manuelt med dens ESPHome-node-/tjenestepræfiks.",
        "availableEntities": "Tilgængelige entiteter",
        "alreadyManaged": "Allerede administreret",
        "addDevice": "Tilføj administreret ESPHome-enhed",
        "editDevice": "Rediger administreret ESPHome-enhed",
        "fingerprint": {
          "actions": {
            "diagnostics": "Diagnostik",
            "refresh": "Opdater status",
            "openBuilder": "Åbn firmwarebuilder",
            "openStage2": "Åbn firmware til trin 2",
            "reviewUnprotected": "Gennemgå ubeskyttet tilstand"
          },
          "permission": {
            "enabled": "Aktiveret",
            "disabled": "Deaktiveret",
            "unknown": "Ikke verificeret"
          },
          "registration": {
            "ready": "Registreret",
            "unknown": "Ikke verificeret",
            "pending": "Registrering afventer"
          },
          "labels": {
            "readinessReason": "Parathed",
            "actionRegistration": "Påkrævede handlinger",
            "haPermission": "Tilladelse til HA-handlinger",
            "lastManifest": "Seneste firmwaremanifest"
          },
          "stage": "trin {{stage}}",
          "grow": {
            "ready": "Initialiseret",
            "unknown": "Ikke verificeret",
            "failed": "Initialisering mislykkedes"
          },
          "methods": {
            "unknown": "Ikke rapporteret",
            "enhanced_github": "Udvidet GitHub",
            "native_two_flash": "Indbygget to-flash",
            "unprotected_native": "Ubeskyttet indbygget",
            "enhanced_local_copy": "Udvidet lokal kopi"
          },
          "notObserved": "Ikke observeret",
          "readiness": {
            "unknown": "Parathed ukendt"
          },
          "refreshing": "Opdaterer fingeraftryksstatus…",
          "statusRefreshed": "Fingeraftryksparathed opdateret.",
          "title": "Fingeraftrykssikkerhed og parathed",
          "openingBuilder": "Åbner den tilknyttede firmwaredefinition…",
          "statusRefreshFailed": "Fingeraftryksparathed kunne ikke opdateres.",
          "builderUnavailable": "Ingen nøjagtig YAML-builderdefinition er tilknyttet denne læser.",
          "help": "ESPHome-styring ejer firmware og fysisk modulsikkerhed. Legitimationsstyring ejer brugerbindinger og tilmelding."
        },
        "modern": {
          "notLinked": "Ikke forbundet",
          "relayTransport": {
            "healthy": "Sund",
            "disconnected": "Afbrudt",
            "unknown": "Ingen probe observeret",
            "transport_unconfirmed": "Transport ubekræftet",
            "application_error": "Home Alarm-rute utilgængelig"
          },
          "groups": {
            "credential_reader": "Legitimationslæsere",
            "relay": "Relæer",
            "alarm_panel": "Alarmpaneler",
            "other": "Andre enheder",
            "state_checker": "Tilstandskontroller"
          },
          "availability": {
            "online": "Online",
            "unavailable": "Utilgængelig",
            "waiting": "Venter"
          },
          "actions": {
            "details": "Detaljer",
            "copy": "Kopiér",
            "testReader": "Test læser",
            "more": "Flere handlinger",
            "toggle": "Aktivér eller deaktivér {{name}}"
          },
          "sections": {
            "removed": "Fjernede enheder",
            "suppressed": "Undertrykte registreringer"
          },
          "discovery": {
            "reachable": "Kan nås",
            "unknownRole": "Rolle ukendt",
            "prefixConflict": "Præfikskonflikt",
            "noLiveEntities": "Ingen live-entiteter",
            "addressConflict": "Konflikt med HA-adresse",
            "resolveFirst": "Løs først i HA",
            "cleanupCandidate": "Kandidat til oprydning i HA",
            "identityChanged": "Nodens identitet ændret",
            "conflictHelp": "RUBISE knytter den ikke automatisk igen. Løs først den modstridende ESPHome-post i Home Assistant."
          },
          "drawer": {
            "overview": "Oversigt",
            "diagnostics": "Diagnostik",
            "entities": "Entiteter",
            "services": "Tjenester",
            "navigation": "Enhedsdetaljer"
          },
          "labels": {
            "role": "Rolle",
            "state": "Tilstand",
            "origin": "Oprindelse",
            "availability": "Tilgængelighed",
            "entities": "Entiteter",
            "services": "Tjenester",
            "node": "ESPHome-node",
            "lastEvent": "Seneste hændelse",
            "lastProbe": "Seneste probe",
            "haDevice": "Home Assistant-enhed",
            "capabilities": "Funktioner",
            "profile": "Rolleprofil",
            "probeResult": "Proberesultat",
            "readerChannel": "Læserkanal",
            "relayTransport": "Relætransport",
            "credentialClass": "Legitimationsklasse",
            "inputs": "Legitimationsinput",
            "lastActivity": "Seneste sikre aktivitet",
            "lastProbeSuccess": "Seneste vellykkede probe",
            "bootAnnouncement": "Opstartsmeddelelse",
            "transport": "Native API-transport",
            "synchronization": "Tilstandssynkronisering",
            "pendingReboot": "Årsag til afventende genstart",
            "recoveryLevel": "Gendannelsesniveau for backoff"
          },
          "manual": "Manuel",
          "deviceCountOne": "1 enhed",
          "deviceCount": "{{count}} enheder",
          "deviceCount_one": "{{count}} enhed",
          "unknownNode": "Ukendt node",
          "outgoingServices": "Home Assistant til ESPHome",
          "navigation": "Visninger af ESPHome-styring",
          "incomingServices": "ESPHome til Home Alarm",
          "health": {
            "online": "Forbundet til Home Assistant.",
            "fingerprintReady": "Fingeraftrykslæseren er klar.",
            "disabled": "Enheden er deaktiveret i RUBISE.",
            "waiting": "Venter på en tilknyttet entitets tilstand.",
            "fingerprintAction": "Fingeraftrykssikkerheden kræver opmærksomhed.",
            "firmwareAction": "Fingeraftryksfirmwaren kræver opmærksomhed.",
            "unavailable": "Ingen tilknyttet entitet er tilgængelig i øjeblikket."
          },
          "subtitle": "{{count}} administrerede enheder",
          "subtitle_one": "{{count}} administreret enhed",
          "copied": "Kopieret til udklipsholderen.",
          "sectionHelp": {
            "removed": "Udelukket fra registrering.",
            "discovered": "Kandidater fundet i Home Assistant.",
            "suppressed": "Automatisk ny registrering er blokeret."
          },
          "entitySummary": "{{count}} tilknyttede Home Assistant-entiteter",
          "entitySummary_one": "{{count}} tilknyttet Home Assistant-entitet",
          "notObserved": "Ikke observeret siden genstart",
          "noEntities": "Ingen Home Assistant-entiteter er tilknyttet.",
          "serviceCount": "{{incoming}} indgående · {{outgoing}} udgående",
          "copyFailed": "Kunne ikke kopieres til udklipsholderen.",
          "noOutgoingServices": "Ingen udgående tjenester til denne rolle.",
          "noIncomingServices": "Ingen indgående tjenester til denne rolle.",
          "noFingerprint": "Denne læser angiver ikke fingeraftryksfunktion.",
          "noReaderDiagnostics": "Ingen læserspecifik diagnostik er tilgængelig for denne enhedsrolle.",
          "bootAnnouncement": {
            "pending": "Afventer",
            "received": "Modtaget"
          },
          "synchronization": {
            "pending": "Afventer",
            "ready": "Klar",
            "unavailable": "Utilgængelig",
            "unknown": "Ikke observeret"
          },
          "transportHealthySyncUnavailable": "Transporten er sund, men tilstandssynkronisering er utilgængelig.",
          "form": {
            "role": "Rolle",
            "chooseRole": "Vælg rolle",
            "deviceLabel": "Enhedsetiket",
            "haDeviceId": "HA-enheds-ID",
            "noBuilderLink": "Ingen builder-tilknytning",
            "bridgeBehavior": "Broens adfærd",
            "credentialReader": "Legitimationslæser",
            "entityIds": "Tilknyttede entitets-ID'er",
            "suggestedRole": "Foreslået rolle: {{role}}.",
            "node": "ESPHome-node- / tjenestepræfiks",
            "builderModule": "Tilknyttet YAML-buildermodul",
            "deviceLabelHelp": "Venligt navn, der kun vises i Home Alarm.",
            "roleRequired": "Vælg en rolle for den administrerede enhed, før du gemmer.",
            "nodeHelp": "Bruges til at opbygge tjenestenavne som node_alarm_state_update.",
            "roleHelp": "Styrer den genererede profil for indgående og udgående tjenester.",
            "haDeviceIdHelp": "Valgfrit enheds-ID fra registret. Registreringen udfylder det automatisk, når det er tilgængeligt.",
            "entityIdsHelp": "Valgfri kommasepareret liste over entiteter, der bruges til kontekst og fremtidig udledning af funktioner.",
            "builderModuleHelp": "Kun en valgfri relation. Builder-YAML og live-administration af enheden forbliver uafhængige.",
            "bridgeBehaviorHelp": "Indgående ESPHome-tjenester til tilkobling og frakobling bruger den normale Home Assistant-alarmvej med den angivne kode eller PIN. De omgår aldrig PIN- eller udelukkelseskontroller."
          },
          "purge": {
            "title": "Ryd {{name}} permanent",
            "resetSecurity": "Nulstil modulsikkerhed",
            "keepSecurityHelp": "Uden denne nulstilling forbliver modulet låst. RUBISE beholder adgangskoden, så modulet kan tilføjes igen.",
            "deleteSlot": "Slet én skabelonplads",
            "deleteAll": "Slet alle fingeraftrykskabeloner",
            "warning": "Slet denne ESPHome-konfiguration permanent. Fingeraftryks-legitimationsoplysninger for denne inkarnation tilbagekaldes med det samme. Oprydning af hardwaren kører nu, når det er muligt, og forbliver afventende for den nøjagtige udfasede enhed, når den er offline."
          },
          "confirm": {
            "restore": "Gendanne {{name}}?",
            "rediscovery": "Tillade ny registrering af {{name}}?",
            "remove": "Fjerne {{name}} fra ESPHome-styring? Dens RUBISE-tjenester og afledte legitimationsmyndighed tilbagekaldes, men historikken bevares, og enheden kan gendannes som deaktiveret."
          },
          "feedback": {
            "reloaded": "ESPHome-broen er genindlæst.",
            "purged": "Administreret ESPHome-enhed ryddet permanent.",
            "enabled": "Enheden er aktiveret, og broen er genindlæst.",
            "disabled": "Enheden er deaktiveret, og broen er genindlæst.",
            "rediscoveryAllowed": "Automatisk ny registrering er tilladt igen.",
            "saved": "Administreret ESPHome-enhed gemt, og broen er genindlæst.",
            "discoveryFound": "Registreringen fandt {{count}} kandidater til ESPHome-enheder.",
            "discoveryFound_one": "Registreringen fandt {{count}} kandidat til ESPHome-enhed.",
            "excluded": "Administreret ESPHome-enhed udelukket, og broen er genindlæst.",
            "restored": "Administreret ESPHome-enhed gendannet i deaktiveret tilstand.",
            "operationFailed": "Handlingen i ESPHome-styringen blev ikke gennemført. Opdater enhedens status, før du prøver igen.",
            "partialFailure": "Konfigurationen blev gemt, men en opfølgende handling afventer stadig eller mislykkedes. Gennemgå enhedens status, og prøv igen."
          }
        },
        "relay": {
          "labels": {
            "actionPermission": "Tilladelse til HA-handlinger",
            "expectedFirmware": "Forventet firmware",
            "observedFirmware": "Observeret firmware",
            "connection": "Aflæst forbindelse",
            "connectionEvidence": "Bevis for forbindelsen",
            "lastIngressResult": "Seneste resultat af indgang",
            "actionRegistered": "RF-handling registreret",
            "lastIngress": "Seneste accepterede RF-indgang",
            "ingressCounts": "Indgang modtaget / accepteret / afvist"
          },
          "actions": {
            "regenerateV3": "Generér ny firmware",
            "openBuilder": "Åbn firmwarebuilder til relæ"
          },
          "health": {
            "applicationError": "Native API-rundturen virker, men den integrerede RF-rute er utilgængelig.",
            "firmwareUpdateRequired": "Firmwaren på denne enhed er for gammel til denne version af RUBISE, så intet af det, den sender, når frem."
          }
        }
      },
      "help": {
        "title": "Hjælp",
        "optional": "Valgfri",
        "sensitive": "Følsom",
        "roles": {
          "alarm_panel": {
            "title": "Alarmpanel",
            "description": "En tastatur-/displayenhed, der modtager live-opdateringer af tilstand og politik og anmoder om tilkobling, frakobling, legitimationsoplysninger, parring og nødhensigter via RUBISEs normale sikkerhedsforløb."
          },
          "title": "Administrerede roller",
          "state_checker": {
            "title": "Tilstandskontrol",
            "description": "En display- eller lysdiodeenhed til status, der modtager opdateringer om alarmtilstand, udløsning, sensorer, parring og SOS. Home Assistant forbliver autoritativ."
          },
          "relay": {
            "title": "RF-modtagerbro",
            "description": "Modtager rå eller normaliseret RF-sensoraktivitet og videresender den til RUBISE. Denne rolle er ikke en generisk fysisk sirene-, strobe- eller outputrelækontroller."
          }
        },
        "copyExample": "Kopiér eksempel",
        "builder": {
          "title": "YAML-builder",
          "description": "YAML-builder opretter en understøttet startkonfiguration og tjenestekontrakt til et valgt board, display og RUBISE-rolle.",
          "limit": "Den er ikke ESPHome Dashboard, compiler eller flasher. Validér den genererede YAML i din ESPHome-installation, opbevar hemmeligheder i ESPHome-secrets, kompilér den, og test den rigtige hardware, før du stoler på den.",
          "supportedRoles": "Understøttede roller",
          "supportedBoards": "Understøttede boardpresets",
          "generatorVersion": "Version af generatorkontrakten",
          "guideline": "Behandl genereret YAML som et fungerende eksempel, ikke som det eneste understøttede design. ESPHome-styringens værdi ligger i dens protokoller: rollebaserede tjenester over den native API, registrering via tjenestesignatur, synkronisering af tilstand og politik, forbindelseskontroller og RUBISEs kommandosikkerhed. Tilpasset eller håndskrevet YAML, der implementerer de samme tjenester, understøttes på samme måde."
        },
        "copySuccess": "Eksempel kopieret.",
        "direction": {
          "deviceToRubise": "Enhed til RUBISE",
          "rubiseToDevice": "RUBISE til enhed"
        },
        "troubleshooting": {
          "title": "Fejlfinding",
          "item2": "Ingen tilstandsopdateringer: send status_ping, bekræft, at enheden er aktiveret og online, og undersøg derefter logfilerne for ESPHome og Home Assistant.",
          "item3": "Kommando afvist: læs command_result; kontrollér alarmtilstand, tilgængelighed af tilstande, PIN-politik, tilladelser og udelukkelse.",
          "item1": "Manglende tjenester: verificér nodepræfikset, rollen, de genererede API-tjenester, genindlæsning af broen og Home Assistants handlingstilladelse.",
          "item4": "RF-aktivitet ignoreret: bekræft RF-modtagerrollen, og send enten gyldige rå frames eller en komplet normaliseret sensorhændelse.",
          "item7": "Et Hjælp-eksempel er forældet: brug den nøjagtige kørselsliste over tjenester, der vises her, og rapportér skemaversionen sammen med sikker diagnostik.",
          "item6": "Genereret YAML validerer ikke længere: sammenlign ændringer i ESPHome-udgivelser, generér igen, og kør derefter ESPHome-validering og kompilering igen.",
          "item5": "Display eller tastatur opfører sig forkert: sammenlign det genererede board, display, rotation, dimensioner, ben og indstillinger for touch/tastaturmatrix med den rigtige hardware."
        },
        "openBuilder": "Åbn YAML-builder",
        "availableRoles": "Tilgængelig for roller",
        "limitations": {
          "title": "Nuværende begrænsninger",
          "item1": "ESPHome-styring kompilerer, flasher, opdaterer eller gendanner ikke ESPHome-firmware.",
          "item3": "RF-modtagerrollen giver ikke en generisk kontrakt for et fysisk alarmudgangsrelæ.",
          "item2": "Registrering af roller og udledning af hardware er forslag, ikke bevis for ledningsføring eller funktion.",
          "item4": "Brugerdefineret YAML og tredjepartskomponenter er administratorens ansvar og kan ændre sig mellem ESPHome-udgivelser.",
          "item5": "Accept af en tjeneste bekræfter, at RUBISE behandlede en anmodning; det beviser ikke, at et fysisk display, en buzzer, en læser eller et relæ handlede korrekt.",
          "item6": "fingerprint_delete_all kan være erklæret af genereret Alarmpanel-YAML som en lokal kompatibilitetskrog, men RUBISE kalder den ikke i øjeblikket via den administrerede kørselskontrakt."
        },
        "testing": {
          "title": "Sikkert testforløb",
          "step1": "Bevar en fungerende gendannelsesvej, og tag sikkerhedskopi af den udrullede YAML.",
          "step4": "Brug status_ping, og undersøg den returnerede tilstand, før du tester kontroller.",
          "step2": "Validér og kompilér, før du flasher; advarsler er ikke bevis for hardwaren.",
          "step3": "Bekræft Wi-Fi, native API, kryptering, OTA og tidssynkronisering.",
          "step5": "Test én godkendt handling ad gangen, mens alarmen er frakoblet, og ingen hændelse er aktiv.",
          "step6": "Verificér command_result, Historik, adfærd ved PIN-udelukkelse, adfærd ved genforbindelse og fysiske input på den rigtige enhed."
        },
        "filterRole": "Filtrér tjenester efter rolle",
        "serviceReference": {
          "title": "Komplet tjenestereference",
          "description": "Tjenester er afgrænset til ESPHome-noden. Erstat <NODE> med det konfigurerede tjenestepræfiks. Tjenester fra enhed til RUBISE registreres af RUBISE; tjenester fra RUBISE til enhed skal erklæres i enhedens YAML."
        },
        "filterDirection": "Filtrér tjenester efter retning",
        "pinPolicies": "PIN-politikker for eksterne platforme",
        "copyError": "Eksemplet kunne ikke kopieres.",
        "custom": {
          "title": "Ændring af genereret eller brugerdefineret YAML",
          "warning": "Generér til en separat fil, og sammenlign ændringerne, før du erstatter udrullet YAML. Validér og kompilér igen efter hver ændring af ESPHome-version, board, framework, ben, komponent eller tjenesteskema.",
          "description": "Du opfordres til at tilpasse genereret YAML eller skrive din egen til andre boards, displays, tastaturer, layouts eller ekstra sensorer. Hold nodepræfikset, tjenestenøglerne, feltnavnene og felttyperne på linje med denne kørselsreference: det er det, RUBISE bygger på. Behold eller genimplementér den genererede logik til gendannelse og fingeraftryksbeskyttelse, når du omskriver den."
        },
        "noFields": "Denne tjeneste har ingen payload-felter.",
        "sync": {
          "title": "Synkronisering af tilstand, politik og resultat",
          "authority": "Anmodninger om tilkobling og frakobling går ind i RUBISEs normale kommandovej. PIN-tilladelser, udelukkelse, tilgængelighed af tilstande, regler for udløst tilstand og den globale vagt for tilkoblingstilstand håndhæves, før enheden modtager et kommandoresultat.",
          "description": "Et statusping fra enheden beder RUBISE returnere den nuværende alarmtilstand og, for Alarmpaneler, den nuværende kommando-/PIN-politik. Opdateringer til Tilstandskontrol og Alarmpanel bærer øjebliksbilleder fra backenden i stedet for at skabe en ekstra alarmtilstandsmaskine."
        },
        "setup": {
          "step1": "Installér ESPHome, og føj ESPHome-integrationen til Home Assistant.",
          "step4": "Validér og kompilér YAML i din ESPHome-installation, før du flasher enheden.",
          "step2": "Opret et YAML-buildermodul, vælg rollen og den understøttede hardware, og generér derefter YAML.",
          "step3": "Gennemgå substitutions, ben, ledningsføring til display, API-kryptering, OTA-godkendelse og Wi-Fi-hemmeligheder.",
          "step7": "Genindlæs ESPHome-broen, og bekræft, at de forventede nodespecifikke tjenester findes i Home Assistants Udviklerværktøjer.",
          "step5": "Føj enheden til Home Assistant, og aktivér Tillad, at enheden udfører Home Assistant-handlinger, når den kalder RUBISE-tjenester.",
          "step6": "Åbn Administrerede enheder, registrér eller tilføj noden, verificér dens tjenestepræfiks, og tildel den matchende rolle.",
          "step8": "Test først statussynkroniseringen, og test derefter kommandoer med alarmen frakoblet og en normal godkendt legitimationsoplysning.",
          "title": "Komplet opsætningsvejledning"
        },
        "contract": {
          "device_policy_sync": "Sender de nuværende PIN-krav og politikken for eksterne platforme til et Alarmpanel.",
          "state_sync": "Anmoder om et live-øjebliksbillede af backendens tilstand; Alarmpaneler modtager også synkronisering af kommandopolitik.",
          "intent_pipeline": "Router tastatur-, legitimations-, parrings-, SOS- eller tvangshensigt ind i det tilsvarende RUBISE-forløb.",
          "sensor_pipeline": "Router gyldige rå RF-frames eller normaliseret sensoraktivitet gennem det relevante RUBISE-sensorforløb.",
          "device_feedback": "Returnerer backendens kommandoresultat, så enheden kan vise accepteret, afvist, udelukket eller fejl som feedback.",
          "event_or_state_update": "Sender en hændelse eller et tilstands-øjebliksbillede, som backend er autoritativ for, til enheden. En leveringsfejl ændrer ikke alarmtilstanden.",
          "pairing_event": "Udgiver et parringssignal til det konfigurerede RUBISE-parringsforløb; den opretter ikke direkte en alarmsensor.",
          "command_result": "Kører RUBISEs normale alarmkommandoforløb og returnerer et struktureret kommandoresultat til den oprindelige administrerede enhed, når det understøttes."
        },
        "unavailable": "ESPHome-hjælp er midlertidigt utilgængelig. Administrerede enheder og YAML-builder er stadig tilgængelige.",
        "nativeApiNotice": "RUBISE ESPHome-moduler bruger Home Assistants native ESPHome API. MQTT er ikke påkrævet til disse administrerede tjenestekontrakter.",
        "description": "Sæt ESPHome-enheder op til RUBISE, forstå hver administreret rolle, og brug den komplette reference til native API-tjenester.",
        "manager": {
          "description": "Administrerede enheder forbinder en ESPHome-node, der allerede er registreret i Home Assistant, med en RUBISE-rolle. Rollen styrer, hvilke nodespecifikke tjenester RUBISE registrerer og kalder.",
          "discovery": "Registrering foreslår kun kandidater. Gennemgå nodepræfikset og rollen, før du tilføjer en enhed; udledning af rolle er bevidst forsigtig. Genindlæs broen, når du har ændret brugerdefinerede YAML-tjenester.",
          "title": "Administrerede enheder"
        },
        "acceptedValues": "Accepterede værdier",
        "required": "Påkrævet"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clockHelp": "Påkrævet RC522 SPI-clock.",
          "mosiHelp": "Controllerens output til læseren.",
          "misoHelp": "Læserens output til controlleren.",
          "resetHelp": "Valgfri. IRQ efterlades normalt uden forbindelse.",
          "csHelp": "Benet på RC522, der er mærket SDA, er SPI chip select, ikke I²C SDA.",
          "clock": "Clock / SCK",
          "cs": "Chip select / SDA",
          "reset": "Reset / RST"
        },
        "enable": "Aktivér RC522 RFID/NFC-læser",
        "spi": {
          "title": "RC522 SPI-bus",
          "useBoardDefaults": "Brug anbefalede SPI-ben til dette board",
          "custom": "Brugerdefineret SPI-tilstand: Clock, MOSI og MISO skal alle vælges.",
          "resolved": "Aflæst fra det valgte board: Clock {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "Dette brugerdefinerede board har ingen kendte SPI-standarder. Slå boardstandarderne fra, og vælg alle tre SPI-ben."
        },
        "powerWarning": "Forsyn RC522 med kun 3,3 V. Tilsluttes den 5 V, kan læseren tage skade.",
        "description": "RC522 kræver en komplet SPI-bus. Clock, MOSI og MISO kommer som standard fra den valgte boardprofil."
      },
      "gpioPlanner": {
        "planning": "Planlægger…",
        "auto": "Automatisk valgt",
        "removeButton": "Fjern knap",
        "displayEnable": "Aktivér display",
        "moveUp": "Flyt knap op",
        "hold3": "Hold 3–5 sekunder",
        "moveDown": "Flyt knap ned",
        "risky": "Risikable ben: {details}.",
        "custom": "Brugerdefineret tildeling",
        "hold5": "Hold 5–10 sekunder",
        "ledEnable": "Aktivér statuslysdioder",
        "addButton": "Tilføj fysisk knap",
        "press": "Tryk (under 3 sekunder)",
        "hold10": "Hold 10 sekunder eller længere",
        "shared": "{source}; delt {bus}-buslinje.",
        "unverified": "Ubekræftede boardben: {details}.",
        "applied": "En konfliktfri GPIO-plan blev anvendt.",
        "extendedTitle": "Jeg bruger et board med ekstra GPIO'er",
        "resolve": "Løs konflikter / Anvend anbefalinger igen",
        "displayHelp": "Deaktivér dette til paneler med kun knapper, kun legitimationsoplysninger eller uden skærm.",
        "ledHelp": "Deaktivér dette, når panelet ikke har en separat eller RGB-statusindikator.",
        "insufficient": "De valgte moduler har brug for flere GPIO'er; gennemgå de rapporterede tildelinger.",
        "buttonLimit": "Op til otte knapper. Hvert gennemført hold kører præcis én varighedshandling, når knappen slippes.",
        "capacity": "Ingen sikker GPIO er tilbage til {roles}. Deaktivér et modul, reducér tastaturets størrelse, eller konfigurer et større board nedenfor.",
        "extendedHelp": "Tillader manuel indtastning af GPIO0–GPIO99 uden for den valgte klassiske ESP32-profil. Det tillader ikke dubleret ledningsføring uden for bus eller kendte elektrisk ugyldige tildelinger."
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "Kopieret",
          "copyYaml": "Kopiér YAML",
          "copyKey": "Kopiér nøgle",
          "download": "Download",
          "title": "Genereret YAML",
          "downloadStageOne": "Download trin 1",
          "downloadStageTwo": "Download trin 2",
          "copyStageOne": "Kopiér YAML til trin 1",
          "copyStageTwo": "Kopiér YAML til trin 2",
          "stageOneTitle": "Trin 1: skift modulets adgangskode",
          "savedApiKey": "Gemt API-krypteringsnøgle til denne YAML",
          "stageTwoTitle": "Trin 2: forbind igen med den nye adgangskode",
          "stageTwoLocked": "Bekræft, at trin 1 er gennemført, for at vise og aktivere trin 2.",
          "stageOneAck": "Jeg har flashet trin 1 med succes og har den genererede adgangskode til rådighed.",
          "savedApiKeyHelp": "Denne nøgle gemmes sammen med dette buildermodul og genbruges, når denne YAML genereres igen.",
          "stageTwoHelp": "Flash denne fil som den anden. Den bruger den samme genererede adgangskode og forsøger ikke endnu et skift.",
          "stageOneHelp": "Flash denne fil først. Den forbinder med den nuværende eller fabriksadgangskoden og skriver den nye genererede adgangskode."
        },
        "localTo": "til",
        "consider": "Overvej:",
        "meta": {
          "noManualFiles": "Ingen manuelle filer",
          "oneFlash": "1 firmwareflash",
          "passwordBinding": "Binding af adgangskode",
          "twoFlashes": "2 firmwareflash",
          "stockEsphome": "Standard ESPHome-komponent",
          "manualCopy": "Manuel kopiering af komponent",
          "offlineCompile": "Offline efter lokal kopi",
          "noModuleIdentity": "Ingen kontrol af modulidentitet",
          "firstCompileInternet": "Internet til første kompilering",
          "enhanced": "Binding af adgangskode og adresse"
        },
        "default": "Anbefalet standard",
        "title": "Sikkerhed for fingeraftryksmodul",
        "methods": {
          "native": {
            "title": "Indbygget ESPHome-beskyttelse med to flash",
            "risk": "Begge flash er påkrævet. Hvis du mister den genererede adgangskode eller springer trin 2 over, kan modulet blive uopnåeligt.",
            "body": "Bruger standard ESPHome. Trin 1 ændrer modulets adgangskode; trin 2 forbinder igen med den samme adgangskode og fjerner instruktionen om ændring af adgangskode."
          },
          "unprotected": {
            "title": "Ubeskyttet indbygget kompatibilitetstilstand",
            "body": "Bruger standard pladsbaseret fingeraftryksdrift med ét flash og ingen ekstern komponent.",
            "risk": "Vellykket kommunikation identificerer ikke det oprindelige fysiske modul. En kompatibel erstatning med matchende indlærte pladser kan blive accepteret."
          },
          "github": {
            "title": "Udvidet beskyttelse fra fastgjort GitHub-udgivelse",
            "risk": "Den første kompilering kræver adgang til GitHub. Udgivelsen er fastgjort og ændres kun, når du bevidst vælger en nyere version.",
            "body": "Indsæt én YAML, og flash én gang. ESPHome downloader RUBISEs selvstændige fingeraftrykskomponent fra en uforanderlig udgivelse. Efter forbindelsen opretter og verificerer RUBISE en tilfældig adgangskode og adresse til modulet."
          },
          "local": {
            "title": "Udvidet beskyttelse fra en lokal kopi af komponenten",
            "risk": "Du skal holde den lokale kopi fuldstændig og opdatere den manuelt, når du vælger en nyere komponentprotokol.",
            "body": "Bruger den samme udvidede komponent uden afhængighed af en online kompilering, efter du manuelt har kopieret de fem komponentfiler til ESPHomes components-mappe."
          }
        },
        "localFiles": "Destinationen skal indeholde præcis:",
        "localIntro": "Kopiér udgivelsen med kun komponenten, eller kopiér",
        "nativeWarning": "Gennemfør trin 1 før trin 2. Begge genererede filer deler én adgangskode. Opbevar den sikkert; RUBISE udskriver den aldrig i diagnostik."
      },
      "builder": {
        "addModule": "Tilføj modul/enhed",
        "addModuleHeading": "Tilføj ESPHome-modul",
        "cancel": "Annullér",
        "close": "Luk",
        "configureRc522": "Konfigurer RC522",
        "copied": "Kopieret!",
        "copySecrets": "Kopiér secrets.yaml",
        "currentGenerator": "Nuværende generator",
        "definitionValid": "Definition gyldig",
        "definitionValidWarnings": "Definition gyldig med advarsler",
        "delete": "Slet",
        "deleteConfirm": "Slette {{name}}?",
        "downloadSecrets": "Download secrets.yaml",
        "duplicate": "Dupliker",
        "edit": "Rediger",
        "editModule": "Rediger ESPHome-modul",
        "empty": "Ingen hardwaremoduler endnu. Tilføj et Relæ-, Tilstandskontrol-, Alarmpanel- eller Legitimationslæser-modul for at generere den første ESPHome-YAML.",
        "expandedHint": "Udvidet visning af den nuværende forhåndsvisning af ledningsføring.",
        "generate": "Generér",
        "generatedSecrets": "Genereret secrets.yaml",
        "generatedSecretsHelp": "Denne fil indeholder de almindelige værdier for de hemmelige navne, som den primære YAML refererer til. Placér disse poster i ESPHomes secrets.yaml, eller flet dem ind i en eksisterende fil.",
        "intro": "Opbyg YAML til Home Alarm-hardware ud fra gemte moduldefinitioner. Generering af Relæ, Tilstandskontrol, Alarmpanel og Legitimationslæser deler dette builder-forløb.",
        "moduleDeleted": "Modul slettet.",
        "moduleLabel": "Moduletiket",
        "moduleLabelHelp": "Gemt buildernavn vist i dette panel; det danner også udgangspunkt for standarder for det venlige navn, slug og hemmelige navne.",
        "moduleType": "Modultype",
        "moduleTypeHelp": "Vælg hardwarerollen. Relæ, Tilstandskontrol, Alarmpanel og Legitimationslæser genbruger det samme builder-forløb, men viser kun de matchende kontroller.",
        "needsConfiguration": "Kræver konfiguration",
        "noYamlUntilValid": "Ingen YAML vises, før valideringen er bestået. ESPHome-kompilering sker stadig uden for Home Assistant.",
        "notValidated": "Ikke valideret",
        "save": "Gem",
        "saving": "Gemmer…",
        "scaffold": "Skelet",
        "scaffoldOnly": "YAML-generering er kun et skelet til denne type i v1.",
        "toolbarHint": "Denne builder validerer konfigurationen og den genererede struktur, men den kompilerer ikke ESPHome inde i Home Assistant.",
        "validate": "Validér",
        "validationBlocked": "Valideringen af definitionen blokerede genereringen.",
        "validationPassed": "Valideringen af definitionen er bestået. Validering og kompilering med ESPHome CLI er separate kontroller.",
        "validationWarnings": "Valideringen af definitionen er bestået med advarsler. Validering og kompilering med ESPHome CLI er separate kontroller.",
        "wiringPreview": "Forhåndsvisning af ledningsføring",
        "zoomTip": "Tip: browserzoom eller knibezoom fungerer godt her til at undersøge tætte detaljer i ruteføringen.",
        "guidelineTitle": "Genereret YAML er et udgangspunkt",
        "guidelineNotice": "Den virker, som den er genereret, men behandl den som en rettesnor, og tilpas den til din egen hardware og dine behov. Den egentlige værdi ligger i ESPHome-styringens protokoller: den finder enhver ESPHome-enhed, der bevarer nodepræfikset og sin rolles tjenestenavne og felter, holder den synkroniseret med alarmen, kontrollerer dens forbindelse og sender dens kommandoer gennem RUBISEs almindelige sikkerhedskontroller. Hjælp viser alle tjenester."
      },
      "ui": {
        "actionButtons": "Handlingsknapper",
        "activeBuzzer": "Aktiv summer",
        "activeBuzzerSounder": "Aktiv summer / piezo-signalgiver",
        "advanced": "Avanceret",
        "advancedPathBoardsNotListed": "Avanceret vej til kort, der ikke er nævnt ovenfor. Indtast det nøjagtige ESPHome-kort-id.",
        "alarmPanelWiringGuide": "Ledningsføringsguide til alarmpanelet",
        "alarmPanelWiringPreview": "Forhåndsvisning af alarmpanelets ledningsføring",
        "allListedLevelsEmittedExactly": "Alle viste niveauer udsendes nøjagtigt som valgt. NONE slår firmware-logfilerne fra; DEBUG, VERBOSE og VERY_VERBOSE slår også seriel UART-logning til ved 115200 baud.",
        "allowedControlledBenchSetupBut": "Tilladt til en kontrolleret testopsætning, men kraftigt frarådet, fordi alle i nærheden kan forbinde til reserveadgangspunktet, så længe det er aktivt.",
        "allowedControlledBenchSetupBut2": "Tilladt til en kontrolleret testopsætning, men kraftigt frarådet.",
        "alwaysRequirePinLocally": "Kræv altid PIN lokalt",
        "anyInputCapableGpioChoose": "Enhver GPIO, der kan modtage indgang, efter eget valg. Forbind denne ESP32-pin til TX-kontakten på fingeraftryksmodulet.",
        "anyOutputCapableGpioChoose": "Enhver GPIO, der kan sende udgang, efter eget valg. Forbind denne ESP32-pin til RX-kontakten på fingeraftryksmodulet.",
        "apiEncryptionKeyCopied": "API-krypteringsnøglen er kopieret.",
        "apiEncryptionKeyGeneratedSave": "API-krypteringsnøglen er genereret. Gem modulet for at beholde den i denne YAML.",
        "apiEncryptionKeyValue": "Værdi for API-krypteringsnøgle",
        "apiSecretName": "Navn på API-hemmeligheden",
        "arduinoDefaultAlarmPanelCredential": "Arduino er standard for byg af alarmpanel, legitimationslæser og statuskontrol, men du kan ændre det, hvis du vil prøve et andet framework.",
        "armingRepeatInterval": "Gentagelsesinterval ved tilkobling",
        "assignManagedSensor": "tildel en administreret sensor",
        "backendStillValidatesEveryCommand": "Backend validerer stadig hver kommando; denne indstilling styrer kun, hvornår det fysiske panel beder om bekræftelse lokalt.",
        "backlightGpio": "GPIO til baggrundsbelysning",
        "base64Hint": "ESPHome forventer en base64-værdi genereret ud fra 32 tilfældige bytes.",
        "beepDuringArmingCountdown": "Bip under nedtællingen ved tilkobling",
        "beepDuringTrigger": "Bip ved udløsning",
        "beepSensorEvents": "Bip ved sensorhændelser",
        "beepStateChanges": "Bip ved statusændringer",
        "bindEachLed": "Tildel hver LED-udgang til en administreret RUBISE-sensor. Det erstatter den ældre faste navngivning {{first}}, {{second}} osv.",
        "blueLed": "Blå LED",
        "boardIdHint": "Vælg ESPHome-kort-id adskilt fra frameworket. Relæet bruger som standard ESP-IDF; alarmpanel, legitimationslæser og statuskontrol bruger Arduino.",
        "boardPreset": "Kortforvalg",
        "boardSpiDefaults": "Brug kortets standardværdier for SPI",
        "builderGeneratesEsphomeMatrixKeypad": "Generatoren opretter ESPHomes matrix_keypad plus key_collector. Hvis et tryk på 2 giver 4, eller A giver *, er række- og kolonneledningerne byttet om.",
        "buzzerBeepDuration": "Varighed af summerbip",
        "buzzerSignalGpio": "GPIO til summersignal",
        "buzzerVoltage": "Summerspænding",
        "chooseHomeAlarmManagedSensor": "Vælg den administrerede RUBISE-sensor, der skal tænde denne LED.",
        "clearGpios": "Ryd GPIO",
        "clockFormat": "Ur-format",
        "colorTag": "Farveetiket",
        "columnsFirst": "kolonner først",
        "columnsFirst2": "Kolonner først",
        "commandFeedbackWakeDuration": "Vågentid efter en kommando",
        "commonAnodeShownFourthLed": "Fælles anode vises kun som den fjerde LED-pin. Forsynings- og fællesledningen føres bevidst ikke.",
        "commonCathodeShownFourthLed": "Fælles katode vises kun som den fjerde LED-pin. Jord- og fællesledningen føres bevidst ikke.",
        "compactDashboardLayoutEnabledLarger": "Det kompakte panellayout er aktivt for større sensorgrupper.",
        "connectPn532Sck": "Forbind til SCK på PN532.",
        "connectorOrder": "Rækkefølge af stik",
        "connectorOrderCurrently": "Den aktuelle stikrækkefølge er {{order}}.",
        "connectorOrderPreviewNote": "Stikrækkefølge: {{order}} · Forhåndsvisningen bruger generatorens aktuelle GPIO-valg.",
        "connectorShort": "Stik: {{order}}",
        "controlsSmallClockShownGenerated": "Styrer det lille ur på de genererede alarmpanelers skærme.",
        "copied": "Kopieret!",
        "copy": "Kopiér",
        "copyFailedSelectTextCopy": "Kopieringen mislykkedes. Markér teksten og kopiér den manuelt.",
        "credentialOutput": "Udgang for legitimationsoplysninger",
        "credentials": "Legitimationsoplysninger",
        "currentlyDisabled": "i øjeblikket deaktiveret",
        "customBoardHasNoKnown": "Dette brugerdefinerede kort har ingen kendte standardværdier for SPI. Vælg alle tre busben.",
        "customSpiStored": "De brugerdefinerede SPI-busben gemmes i dette paneles definition.",
        "dedicatedPn532ChipSelectPin": "Dedikeret chip select-pin til PN532.",
        "defaultBackendBehaviorRequiresPin": "Som standard kræver backend en PIN for at frakoble, medmindre RUBISE er konfigureret anderledes.",
        "defaultOneBeepPerSecond": "Som standard lyder der ét bip i sekundet, mens panelet venter eller tilkobler.",
        "defaultPathLowCurrentActive": "Standardvej til aktive summere med lavt strømforbrug, der kan drives direkte fra en 3,3 V GPIO.",
        "definitionValidationFoundIssues": "Valideringen af definitionen fandt problemer.",
        "definitionValidationPassed": "Valideringen af definitionen lykkedes.",
        "deviceSlug": "Enhedens slug",
        "disabled": "deaktiveret",
        "disabledBecauseSetupApOpen": "Deaktiveret, fordi opsætningsadgangspunktet er åbent.",
        "discreteLedCount": "Antal enkelte LED",
        "display": "Skærm",
        "displayBacklight": "Skærmens baggrundsbelysning",
        "displayDisabled": "Skærmen er deaktiveret",
        "displayI2cAddress": "Skærmens I2C-adresse",
        "displayPreset": "Skærmforvalg",
        "displayReset": "Nulstilling af skærm",
        "displayUpdateInterval": "Opdateringsinterval for skærmen",
        "displayedHomeAssistantUsedFallback": "Vises i Home Assistant og bruges til navnet på reserveadgangspunktet til opsætning.",
        "displayedHomeAssistantUsedSetup": "Vises i Home Assistant og bruges til etiketten på opsætningsadgangspunktet.",
        "eachLedSlotBindsOne": "Hver LED-plads knyttes til en administreret sensor. Flere LED kan lyse samtidig.",
        "editMs": "Redigér i ms",
        "editSeconds": "Redigér i sekunder",
        "effectiveMatrixMapping": "Faktisk matrixtilknytning",
        "enableActiveBuzzerSounder": "Aktivér aktiv summer / piezo-signalgiver",
        "enableAs608GrowFingerprintReader": "Aktivér fingeraftrykslæser AS608 / Grow",
        "enableMatrixKeypad": "Aktivér matrixtastatur",
        "enablePhysicalActionButtons": "Aktivér fysiske handlingsknapper",
        "enablePn532NfcReaderSpi": "Aktivér NFC-læser PN532 (SPI)",
        "enabledDefaultPanelSoundsAlive": "Aktiveret som standard, så panelet kan høres, når en alarm udløses.",
        "enabledLedChannels": "Aktiverede LED-kanaler",
        "enablesDetailedFingerprintComponentMessages": "Slår udførlige meddelelser fra fingeraftrykskomponenten til, når logniveauet er DEBUG eller mere detaljeret. Det valgte logniveau gælder stadig, og GPIO1/GPIO3 forbliver reserveret, når læseren bruger dem.",
        "encryptedApiKeyEsphome2026": "Krypteret med API-nøglen (ESPHome 2026.9 eller nyere)",
        "esp32ControllerOutputPn532Mosi": "Udgang fra ESP32-controlleren til MOSI på PN532.",
        "espIdfDefaultRelayBuilds": "ESP-IDF er standard for relæbyg.",
        "espIdfDefaultsCanVery": "ESP-IDF's standardværdier kan være for korte til en OLED-ledningsføring på grænsen. Brug 10 ms eller 13 ms, når skærmen svarer med NACK eller giver tilfældige fejl.",
        "esphomeApiEncryptionExpectsBase64": "ESPHomes API-kryptering kræver base64 genereret ud fra præcis 32 tilfældige bytes.",
        "esphomeDefault50khz": "ESPHome-standard (50 kHz)",
        "esphomeDeviceBuilderOlderThan": "Brug kun dette, hvis din ESPHome Device Builder er ældre end 2026.9 og ikke kender OTA-kryptering. Adgangskoden godkender opdateringer, men firmwaren sendes ukrypteret, og ESPHome 2026.9+ advarer om, at det spilder flash og RAM. En enhed, der allerede kører krypteret firmware, skal installeres fra en builder 2026.9+ i denne tilstand (eller flashes via USB), før en ældre builder kan opdatere den.",
        "esphomeFrameworkDefault": "ESPHome-/framework-standard",
        "esphomeManagerCompatibility": "Kompatibilitet med ESPHome Manager",
        "esphomeNodeNameHaService": "ESPHome-nodens navn. HA-tjenestens præfiks bruger understreger i stedet for bindestreger.",
        "esphomeNodeNameKeepLowercase": "ESPHome-nodens navn. Skriv det med små bogstaver og bindestreger.",
        "esphomeNodeNameLowercaseLetters": "ESPHome-nodens navn. Brug små bogstaver, tal og bindestreger.",
        "esphomeReportsDisplayCommunicationFailed": "Hvis ESPHome melder, at kommunikationen med skærmen mislykkedes, så start med standardværdien eller 50 kHz, bekræft adressen i loggen fra I2C-scanningen, og kontrollér derefter SDA/SCL-ledningerne og pull-up-modstandene.",
        "esphomeSecretsYamlReferences": "Brug ESPHomes secrets.yaml-referencer",
        "expandPreview": "Udvid forhåndsvisningen",
        "expandTimingLedBehaviorControls": "Udvid for at se kontrollerne for LED-timing og -adfærd. De er skjult som standard for at holde den mest almindelige ledningsføring overskuelig.",
        "expandedViewDisplayBusPer": "Udvidet visning af skærmbussen og LED-udgangene pr. sensor.",
        "expandedViewEsp32RelayBoard": "Udvidet visning af ESP32-relækortet og ledningsføringen til RF-modtageren.",
        "expandedViewKeypadDisplayLeds": "Udvidet visning af tastatur, skærm, LED, summer og føring af valgfrie moduler.",
        "fingerprintReader": "Fingeraftrykslæser",
        "fingerprintSensing": "Registrering af fingeraftryk",
        "fingerprintStartupDiagnostics": "Opstartsdiagnostik for fingeraftryk",
        "fingerprintUartBaudRate": "UART-baudrate for fingeraftrykslæseren",
        "fingerprintWorkflow": "Fingeraftryksflowet “{{action}}” er åbnet. Gennemgå den genererede firmware, før du installerer den.",
        "fingerprintWorkflowStage": "Fingeraftryksflowet “{{action}}” er åbnet for trin {{stage}}. Gennemgå, download og installér det fremhævede firmwaretrin.",
        "firmwareUpdatesApiEncryptionKey": "Firmwareopdateringer bruger API-krypteringsnøglen, så overførslen er krypteret, og en separat OTA-adgangskode er ikke nødvendig. Kræver ESPHome Device Builder 2026.9 eller nyere. Kører enheden stadig firmware bygget med en ESPHome ældre end 2026.9, sender buildern ikke en krypteret opdatering til den: installér én gang i ældre tilstand fra en builder 2026.9+, og skift derefter tilbage til normal tilstand.",
        "firstKeypadWiresInterpretedColumns": "De første ledninger på tastaturet læses som kolonner, resten som rækker.",
        "firstKeypadWiresInterpretedRows": "De første ledninger på tastaturet læses som rækker, resten som kolonner.",
        "followRubiseBackendPolicy": "Følg RUBISE's backend-politik",
        "framework": "Framework",
        "friendlyDeviceName": "Enhedens visningsnavn",
        "future": "fremtidig",
        "generatedPanelServicesMatchAlarm": "De genererede paneltjenester svarer til rollen alarm_panel: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update og de udgående kald arm/disarm/keypad_intent. Alarmpaneler bruger Home Assistants ESPHome API-tjenester, ikke MQTT.",
        "generatedServicesMatchCredentialReader": "De genererede tjenester svarer til rollen credential_reader: den kanoniske indgang credential_scan plus relaterede tjenester til læserens feedback, registrering, identifikation og status. Denne enhed udstiller aldrig kommandoer til at tilkoble eller frakoble og godkender aldrig legitimationsoplysninger lokalt.",
        "generationBlockedValidation": "Genereringen blev blokeret af valideringen.",
        "genericSensorType": "generel",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 er den anbefalede standard for de almindelige ESP32-relæbyg. Pins over GPIO39 vises til planlægning, men blokeres af valideringen for ESP32.",
        "gpioAssignments": "GPIO-tildelinger",
        "gpioNumber": "GPIO-nummer",
        "greenLed": "Grøn LED",
        "ground3v3OtherCommonReturn": "Jord, 3V3 og andre fælles returledninger udelades bevidst for at holde føringen læsbar.",
        "groundReturnShownPinoutRouted": "Jord/retur vises kun i pin-layoutet. Forhåndsvisningen med føring tegner kun signalvejen.",
        "howLongDisplayStaysAwake": "Hvor længe skærmen forbliver aktiv efter en statusændring eller en genforbindelse.",
        "howLongEachSensorLed": "Hvor længe hver sensor-LED forbliver tændt efter aktivitet.",
        "howLongPairingSuccessDuplicate": "Hvor længe meddelelserne om vellykket, duplikeret eller mislykket parring forbliver synlige.",
        "howLongSensorActivityStays": "Hvor længe sensoraktivitet forbliver synlig på skærmen.",
        "howLongStartupScreenStays": "Hvor længe opstartsskærmen forbliver synlig efter tænding.",
        "howLongStartupStatusLed": "Hvor længe opstartsstatus og LED-selvtest forbliver aktive efter tænding.",
        "howManyPerSensorLeds": "Hvor mange LED pr. sensor dette panel skal drive.",
        "i2cAddress": "I2C-adresse",
        "i2cBusSpeed": "I2C-busshastighed",
        "i2cDisplayHeader": "Overskrift for I2C-skærm",
        "i2cTimeout": "I2C-timeout",
        "inputFeedbackWakeDuration": "Vågentid efter et input",
        "integratedHomeAlarmRfBridge": "Indbygget RUBISE RF Bridge",
        "keep0DoNotWant": "Lad stå på 0, hvis heartbeat-trafik ikke skal vække panelets skærm.",
        "keypad": "Tastatur",
        "keypadConnectorStatus": "Tastaturets stikrækkefølge er sat til {{order}}. Faktiske rækker: {{rows}}. Faktiske kolonner: {{columns}}.",
        "keypadDisabled": "Tastaturet er deaktiveret",
        "keypadRecommendedDefaults": "Anbefalede standardværdier: A = Tilkobl hjemme, B = Tilkobl ude, C = Ryd input, D = Frakobl. Tasten # kan bekræfte frakobling, og tasten * kan rydde den indtastede PIN.",
        "keypadSize": "Tastaturets størrelse",
        "keypadTransposedHint": "Hvis tasterne virker byttet om, så skift kontakten for stikrækkefølge ovenfor i stedet for at omskrive hver pin i hånden.",
        "keypadWithSize": "{{size}}-tastatur",
        "label": "Etiket",
        "ledCommandDuration": "Varighed af LED ved kommando",
        "ledCommandFeedback": "LED ved kommandokvittering",
        "ledDuringPairing": "LED under parring",
        "ledHeartbeatDuration": "Varighed af LED-heartbeat",
        "ledHoldDuration": "LED-holdetid",
        "ledPairingResult": "LED ved parringsresultat",
        "ledSelfTestDuration": "Varighed af LED-selvtest",
        "ledSensorEventDuration": "Varighed af LED ved sensorhændelse",
        "ledSensorEvents": "LED ved sensorhændelser",
        "ledSlotCount": "Antal LED-pladser",
        "ledStartupSelfTest": "LED-selvtest ved opstart",
        "ledStateHeartbeat": "LED ved status-heartbeat",
        "ledStateUpdates": "LED ved statusopdateringer",
        "ledTriggeredAlarm": "LED ved udløst alarm",
        "ledType": "LED-type",
        "leds": "LED",
        "legacyOtaPasswordEsphomeDevice": "Gammel OTA-adgangskode (ESPHome Device Builder ældre end 2026.9)",
        "lengthEachOffBeepPulse": "Varighed af hvert bip.",
        "loggerLevel": "Logniveau",
        "lowCurrent33vActive": "Aktive 3,3 V-summere med lavt strømforbrug kan ofte drives direkte fra en ESP32-GPIO, men kontrollér først strømforbruget.",
        "lowerValuesMakeKeypadPresses": "Lavere værdier får tastetryk til at vises hurtigere på skærmen, til prisen af flere gentegninger.",
        "lowerValuesRedrawOledMore": "Lavere værdier gentegner OLED'en oftere og viser ændringer tidligere.",
        "managedSensor": "Administreret sensor",
        "managedSensorLabelsComeHome": "Etiketterne på administrerede sensorer kommer fra RUBISE. Forsyning og jord er udeladt for at holde signalvejen læsbar.",
        "managedSensorLedMap": "LED-kort for administrerede sensorer",
        "manualBoardId": "Manuelt kort-id",
        "mapsOneGpioOutputOne": "Knyt en GPIO-udgang til en aktivitetsindikator for en administreret sensor.",
        "matrixColumns": "Kolonner: {{pins}}",
        "matrixRows": "Rækker: {{pins}}",
        "milliseconds": "Millisekunder",
        "moduleDuplicated": "Modulet er duplikeret.",
        "moduleSaved": "Modulet er gemt.",
        "mostGrowCompatibleReaders57600": "De fleste Grow-kompatible læsere bruger 57600. Ændr det kun, hvis læserens dokumentation angiver en anden hastighed.",
        "mostSmallOleds0x3cTry": "De fleste små OLED bruger 0x3C; prøv 0x3D, hvis panelet ikke svarer.",
        "mustLeast8CharactersUsed": "Skal være mindst 8 tegn, hvis det bruges.",
        "n100khzStandardMode": "100 kHz – standardtilstand",
        "n10khzConservativeOledDefault": "10 kHz – forsigtig værdi til OLED",
        "n10khzTroubleshootingLongWires": "10 kHz – fejlfinding / lange ledninger",
        "n10msRecommendedEspIdfOled": "10 ms – anbefalet til fejlfinding af OLED med ESP-IDF",
        "n13msEspIdfMaximum": "13 ms – ESP-IDF-maksimum",
        "n1Led": "1 LED",
        "n2Leds": "2 LED",
        "n33vActiveBuzzer": "Aktiv 3,3 V-summer",
        "n33vActiveBuzzerDirect": "Aktiv 3,3 V-summer · direkte GPIO muligt ved lav strøm",
        "n3Leds": "3 LED",
        "n3x3KeypadsCanCollectDigits": "3x3-tastaturer kan kun indsamle cifrene 1–9. Tilføj handlingsknapper til kommandoerne for at tilkoble og frakoble.",
        "n433MhzRfReceiver": "433 MHz RF-modtager",
        "n50khzConservative": "50 kHz – forsigtig",
        "n50khzModerate": "50 kHz – moderat",
        "n50msArduinoStyleForgivingTimeout": "50 ms – rummelig timeout i Arduino-stil",
        "n5vActiveBuzzer": "Aktiv 5 V-summer",
        "n5vActiveBuzzerDriverTransistor": "Aktiv 5 V-summer · driver eller transistor påkrævet",
        "n5vActiveBuzzersShouldDriven": "Aktive 5 V-summere bør drives via en transistor eller et driverled, ikke direkte fra ESP32-pinnen.",
        "noBoardSelected": "Intet kort valgt",
        "noManagedSensorsAvailableYet": "Der er endnu ingen administrerede sensorer tilgængelige. Tilføj dem først i området Sensorer/Enheder, og kom derefter tilbage hertil for at tildele dem til LED-pladser.",
        "noOutgoingServices": "ingen udgående tjenester",
        "noTagGeneric": "Ingen nøglebrik / generel",
        "none": "ingen",
        "normalizedEsphome": "normaliseret i ESPHome",
        "notUsed": "Ikke i brug",
        "offDefaultBecauseStateChanges": "Slået fra som standard, fordi statusændringer som regel allerede er synlige på skærmen.",
        "offDefaultKeepNormalActivity": "Slået fra som standard, så normal aktivitet forbliver lydløs.",
        "oledDisplay": "OLED-skærm",
        "oneTwoThreeChannelsDepending": "Brug én, to eller tre kanaler, afhængigt af hvor mange LED-farver du faktisk har tilsluttet.",
        "openSectionTuneDisplayWording": "Åbn dette afsnit for at justere skærmteksterne ved opstart, ved sensorhændelser, i alarmoverlays og under parring.",
        "openSectionTuneTextPrinted": "Åbn dette afsnit for at justere teksten på panelets skærm. Hver gruppe nedenfor styrer et forskelligt øjeblik i panelets oplevelse.",
        "openSetupApWithoutPassword": "Åbn opsætningsadgangspunktet uden adgangskode",
        "optionalBacklightControlTftPresets": "Valgfri styring af baggrundsbelysningen til TFT-forvalgene.",
        "optionalConnectReaderPinExplicitly": "Valgfrit. Forbind kun til en pin på læseren, der udtrykkeligt er mærket WAKEUP, TOUCH eller fingerregistrering; ellers lad den stå tom.",
        "optionalModules": "Valgfrie moduler",
        "optionalOledsRequiredSomeTft": "Valgfrit for OLED; påkrævet af nogle TFT-forvalg.",
        "optionalResetLineDisplaysExpose": "Valgfri nulstillingslinje til skærme, der har en.",
        "optionalTftBacklightControl": "Valgfri styring af TFT-baggrundsbelysningen.",
        "otaPasswordValue": "Værdi for OTA-adgangskode",
        "otaSecretName": "Navn på OTA-hemmeligheden",
        "otaUpdateSecurity": "Sikkerhed for OTA-opdateringer",
        "outputStaysConfiguredHoldTime": "Denne udgang forbliver aktiv i den indstillede holdetid, når den tilknyttede sensor melder aktivitet.",
        "pairingResultWakeDuration": "Vågentid efter parringsresultatet",
        "pathDesignedActiveBuzzersBuilt": "Denne vej er tænkt til aktive summere med indbygget oscillator. ESP32 tænder og slukker kun summeren for at lave alarmbippene.",
        "pinMaxLength": "Maksimal PIN-længde",
        "pinPolicyArming": "PIN-politik for tilkobling",
        "pinPolicyDisarming": "PIN-politik for frakobling",
        "pinoutPreview13Discrete": "Forhåndsvisning af pin-layout til 1-3 enkelte LED",
        "pinsColumnsThenRows": "Pin 1-{{count}} behandles som kolonner, derefter pin {{start}}-{{end}} som rækker.",
        "pinsColumnsThenRows_one": "Pin 1-{{count}} behandles som kolonner, derefter pin {{start}}-{{end}} som rækker.",
        "pinsRowsThenColumns": "Pin 1-{{count}} behandles som rækker, derefter pin {{start}}-{{end}} som kolonner.",
        "pinsRowsThenColumns_one": "Pin 1-{{count}} behandles som rækker, derefter pin {{start}}-{{end}} som kolonner.",
        "pn532Cs": "PN532 CS",
        "pn532GndGround": "PN532 GND -> Jord",
        "pn532OutputEsp32ControllerInput": "PN532-udgang til ESP32-controllerens indgang.",
        "pn532SpiClock": "PN532 SPI-clock",
        "pn532SpiWiring": "PN532 SPI-ledningsføring",
        "pn532Vcc3v3VerifyBoard": "PN532 VCC -> 3V3 (tjek dit kort)",
        "presetsLimitedVerifiedEsphomeDriver": "Forvalgene er begrænset til verificerede driver-/busskombinationer i ESPHome, ikke til generelle handelsnavne.",
        "previewShowsCurrentDisplayBus": "Forhåndsvisningen viser den aktuelle ledningsføring af skærmbussen og kortet over LED-pladser, der er knyttet til administrerede RUBISE-sensorer.",
        "previewShowsPhysicalReceiverWiring": "Forhåndsvisningen viser kun modtagerens fysiske ledningsføring.",
        "quickVisualCheckBeforeSaving": "Et hurtigt visuelt tjek, før du gemmer eller flasher. Viser den aktuelle pin-plan, stikrækkefølgen og valgfrie moduler.",
        "rc522GndGround": "RC522 GND -> Jord",
        "rc522ResetNotConnected": "RC522 RESET -> Ikke tilsluttet",
        "rc522Vcc3v3": "RC522 VCC -> kun 3V3",
        "readsIso14443NfcTags": "Læser NFC-nøglebrikker efter ISO 14443-A og sender hver UID til RUBISEs legitimationsstyring.",
        "recommendedAlternativeRc522Rc522Pn532": "Anbefalet alternativ til RC522. RC522 og PN532 udelukker hinanden i samme paneldefinition.",
        "recommendedDefaultGpio4DataCommon": "Anbefalet standard: brug GPIO4 til DATA på de almindelige ESP32-relæbyg. Forhåndsvisningen følger generatorens aktuelle valg.",
        "recommendedGpios": "Brug anbefalede GPIO",
        "recommendedGpiosMirrorKnownGood": "De anbefalede GPIO afspejler det gennemprøvede layout fra den tidligere controller. Tilpas dem, hvis din ledningsføring er anderledes.",
        "recommendedGpiosPreselectedWorkingBaseline": "De anbefalede GPIO er forvalgt som et fungerende udgangspunkt. Ændr dem efter behov, så de passer til din ledningsføring.",
        "recommendedHomeAssistantAllowsAction": "Anbefalet. Når Home Assistant tillader en handling uden PIN, så kræv et tryk på # før afsendelse for at undgå utilsigtet aktivering.",
        "redLed": "Rød LED",
        "relayConnectionCaption": "Forhåndsvisningen viser kun modtagerens fysiske tilslutning: DATA -> {{pin}}, plus 3V3 og GND.",
        "relayManagerCompat": "Genererede relæ-bursts sendes via {{burst}}, noden melder sig med {{ping}}, og relæet udstiller {{outgoing}} til den manager-styrede synkronisering. Aktuel rolleprofil for relæet: indgående {{incoming}}.",
        "relayV3SendsRawRf": "Relæet sender rå RF-bursts via den administrerede vej i den indbyggede RF Bridge.",
        "relayV3WorkflowOpenedRegenerate": "Enhedens fil er åben. Generér den igen, gennemgå den, og flash selv enheden.",
        "relayWiringGuide": "Ledningsføringsguide til relæet",
        "relayWiringPreview": "Forhåndsvisning af relæets ledningsføring",
        "requireConfirmationPinFreeActions": "Kræv bekræftelse for handlinger uden PIN",
        "resolvedSpiBus": "SPI-bussen er løst: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "RF-burst modtaget",
        "rfBurstTarget": "Mål for RF-bursten",
        "rfReceiverGpio": "GPIO til RF-modtager",
        "routingLegend": "Forklaring til føringen",
        "rowsFirst": "rækker først",
        "rowsFirst2": "Rækker først",
        "rubisePanelSetting": "Brug RUBISE-panelets indstilling",
        "saveBeforeGenerating": "Gem modulet, før du genererer YAML, så den ombyttede tilknytning bliver eksporteret.",
        "savedModuleUsedOptionalSecrets": "Gemmes sammen med dette modul og bruges i den valgfrie forhåndsvisning af secrets.yaml.",
        "savedModuleWrittenDirectlyMain": "Gemmes sammen med dette modul og skrives direkte ind i hoved-YAML.",
        "screenText": "Tekst på skærmen",
        "seconds": "Sekunder",
        "secretsModeExplainer": "Tilstanden secrets.yaml holder enhedens hoved-YAML ren og henviser til navne, der er gemt i ESPHomes secrets.yaml. Almindelig tilstand skriver de faktiske værdier for nøgler og adgangskoder direkte ind i den genererede YAML.",
        "secretsModeKeepsMainYaml": "Hemmelighedstilstanden holder hoved-YAML ren og kan generere en tilsvarende forhåndsvisning af secrets.yaml. Almindelig tilstand skriver de følsomme værdier direkte ind i enhedens YAML.",
        "secretsYamlKeyFallbackProvisioning": "Nøglen i secrets.yaml til adgangskoden til reserveadgangspunktet til opsætning. ESPHome-/WPA-adgangskoder skal være mindst 8 tegn.",
        "secretsYamlKeyUsedEsphome": "Nøglen i secrets.yaml, som ESPHome bruger til API-kryptering.",
        "secretsYamlKeyUsedLegacy": "Nøglen i secrets.yaml, som bruges til den gamle OTA-adgangskode i ESPHome.",
        "selectGpio": "Vælg GPIO",
        "selectManagedSensor": "Vælg administreret sensor",
        "sendWithoutPin": "Send uden PIN",
        "sensorEventRepeatInterval": "Gentagelsesinterval for sensorhændelser",
        "sensorEventWakeDuration": "Vågentid pr. sensorhændelse",
        "sensorLeds": "Sensor-LED",
        "sensorOfType": "Sensor af typen {{type}}",
        "sensorWakeDuration": "Vågentid pr. sensor",
        "sentUpstreamHomeAlarm": "sendt til RUBISE",
        "setHardwareSwitchesJumpersSpi": "Sæt hardwarekontakter/jumpere i SPI-tilstand, før du tænder for strømmen",
        "setPn532BoardSwitchesJumpers": "Sæt kontakterne eller jumperne på PN532-kortet i SPI-tilstand, før du tænder for strømmen. Følg de spændingskrav, der er trykt på netop dit modul.",
        "setupApPasswordValue": "Værdi for adgangskoden til opsætningsadgangspunktet",
        "setupApSecretName": "Navn på hemmeligheden til opsætningsadgangspunktet",
        "setupApSecurity": "Sikkerhed for opsætningsadgangspunktet",
        "shownHomeAssistantUsedSetup": "Vises i Home Assistant og bruges til navnet på opsætningsadgangspunktet.",
        "showsTimeAlarmStateMost": "Viser klokkeslæt, alarmstatus og den seneste aktivitet for en administreret sensor.",
        "signalFlow": "Signalflow",
        "singleColumnLayoutShownSmaller": "Layoutet med én kolonne vises for mindre sensorgrupper.",
        "singleLedsShownStandardTwo": "Enkelte LED vises som standardkomponenter med to pins. Forsynings- og fælles returledninger vises kun i pin-layoutet og føres ikke.",
        "spiDisplayHeader": "Overskrift for SPI-skærm",
        "startupMessageDuration": "Varighed af opstartsmeddelelsen",
        "startupScreenDuration": "Varighed af opstartsskærmen",
        "stateChangeRepeatInterval": "Gentagelsesinterval for statusændringer",
        "stateCheckerCaption": "Statuskontrollen knytter hver LED-plads til en administreret RUBISE-sensor, så panelet på enheden afspejler sensorstyringens faktiske id'er i stedet for faste navne.",
        "stateCheckerReusesVerifiedDisplay": "Statuskontrollen genbruger alarmpanelets liste over verificerede skærmforvalg, men her genereres kun skærm- og udgangsfunktionerne.",
        "stateCheckerUsesManagedSensor": "Statuskontrollen bruger id'erne på administrerede RUBISE-sensorer. Tildel sensorerne i denne generator i stedet for at låse sensor_1, sensor_2 osv. fast.",
        "stateCheckerWiringGuide": "Ledningsføringsguide til statuskontrollen",
        "stateCheckerWiringPreview": "Forhåndsvisning af statuskontrollens ledningsføring",
        "stateHeartbeatWakeDuration": "Vågentid pr. status-heartbeat",
        "stateUpdateWakeDuration": "Vågentid pr. statusopdatering",
        "stateWakeDuration": "Vågentid pr. status",
        "switchBetweenSecondsMillisecondsEditing": "Skift mellem sekunder og millisekunder, mens du redigerer tiderne for skærm og LED.",
        "taggedBlue": "Mærket blå",
        "taggedGreen": "Mærket grøn",
        "taggedRed": "Mærket rød",
        "theseLabelsFeedStraightGenerated": "Disse etiketter fodrer direkte den genererede skærm-lambda, så du kan ændre panelteksterne uden at redigere YAML i hånden efter eksporten.",
        "theseLabelsFeedStraightGenerated2": "Disse etiketter fodrer direkte den genererede skærm-lambda for statuskontrollen, så du kan tilpasse panelteksterne uden at redigere YAML i hånden efter eksporten.",
        "timingEditorUnits": "Enheder i tidsredigeringen",
        "timingValuesStoredMillisecondsCan": "Tider gemmes i millisekunder. Her kan du redigere dem i sekunder eller i rå millisekunder.",
        "timingsOptionalDisplayWordingState": "Valgfrie tider og skærmtekster til statuskontrollens panel.",
        "transistorDriverStage5vActive": "Brug en transistor eller et driverled til aktive 5 V-summere. Generatoren beholder den samme GPIO-logik, men hardwarevejen skal være bufferet.",
        "triggerRepeatInterval": "Gentagelsesinterval ved udløsning",
        "triggeredWakeDuration": "Vågentid pr. udløsning",
        "uartLinesCrossEsp32Tx": "UART-linjerne krydses: ESP32 TX → læserens RX og læserens TX → ESP32 RX. Brug fælles jord og den spænding, den nøjagtige læsermodel kræver.",
        "unassigned": "Ikke tildelt",
        "upThreeSeparateSingleColor": "Brug op til tre uafhængige énfarvede LED. Hvis du mærker dem rød, grøn og blå, opfører de sig som en diskret RGB-indikator.",
        "usedGenerateOptionalSecretsYaml": "Bruges til at generere den valgfrie forhåndsvisning af secrets.yaml. Skal være mindst 8 tegn, hvis den angives.",
        "usedGenerateOptionalSecretsYaml2": "Bruges til at generere den valgfrie forhåndsvisning af secrets.yaml.",
        "usedOledDisplayBus": "Bruges til bussen til OLED-skærmen.",
        "useful3x3KeypadsPanelsDedicated": "Nyttigt til 3x3-tastaturer eller paneler med dedikerede knapper til Hjemme/Ude/Frakobl.",
        "usesEsphomeFingerprintGrowOver": "Bruger ESPHomes fingerprint_grow over UART. Registrering og godkendelse håndteres centralt af legitimationsstyringen.",
        "vcc3v3GndGroundIrq": "VCC: kun 3V3 · GND: Jord · IRQ: Ikke tilsluttet",
        "visualGuideDisplayBusSensor": "Visuel guide til skærmbussen og de sensor-LED-udgange, der aktuelt er tildelt i generatoren.",
        "visualGuideEsp32RelayBoard": "Visuel guide til ESP32-relækortet og ledningsføringen til RF-modtageren.",
        "wakeDisplayShowState": "Væk skærmen / vis status",
        "wiringBoardPins": "Ben på dit kort",
        "wiringBoardPinsHelp": "Tæl benene langs begge kanter af kortet, og vælg samme antal her.",
        "wiringBuiltInScreen": "Indbygget i kortet, intet at tilslutte.",
        "wiringChoiceCaution": "{{net}}, bruges også af ESP32 selv",
        "wiringChoiceSwap": "{{net}}, byt med {{pin}}",
        "wiringChoosePin": "Vælg et ben",
        "wiringClear": "Fjern flueben",
        "wiringFit": "Tilpas til vinduet",
        "wiringFixAll": "Ret alle",
        "wiringFixMove": "Flyt til {{pins}}",
        "wiringFixScreen": "Brug disse ben",
        "wiringFixUse": "Brug {{pins}}",
        "wiringGenericBoard": "RUBISE ved ikke, hvor benene sidder på dette kort, og viser derfor kun dem, der er i brug. Gå efter navnene, der er trykt på kortet.",
        "wiringIntro": "Peg på en ledning, et ben eller en del for at følge forbindelsen. Sæt flueben ved hver forbindelse, når den er lavet.",
        "wiringIssueBoot": "ESP32 tjekker også disse ben ved opstart: {{pins}}. Hvis kortet ikke starter, når alt er tilsluttet, så flyt en af dem til et andet ben.",
        "wiringIssueBuiltIn": "Skærmen på dette kort er forbundet til faste ben, så indstillingerne skal passe: {{pins}}.",
        "wiringIssueConflict": "{{pin}} bruges mere end én gang: {{parts}}.",
        "wiringIssueConsole": "USB-forbindelsen bruger også disse ben: {{pins}}. Overførsel via USB kan mislykkes, mens noget er tilsluttet dem.",
        "wiringIssueFlash": "{{pin}} hører til ESP32's egen hukommelse og kan ikke bruges.",
        "wiringIssueInputOnly": "{{pin}} kan kun læse signaler og kan derfor ikke styre {{parts}}.",
        "wiringIssueMissing": "{{pin}} har endnu ikke noget ben.",
        "wiringIssueNoPull": "{{pin}} har ingen pull-modstand inde i ESP32, så {{parts}} ville kræve, at du selv tilføjer en.",
        "wiringIssueNotOnBoard": "{{pin}} er ikke blandt benene på dette kort.",
        "wiringIssueOctal": "Kort med ekstra hukommelse (modulnavnet ender på R8 eller R16) bruger disse ben til den: {{pins}}. Tjek dit kort, før du tilslutter noget dér.",
        "wiringMove": "{{pin}} sidder på {{net}}. Vælg et oplyst ben for at flytte den. Grønne ben er ledige. Orange ben er optaget af en anden ledning, som så bytter plads, eller har en ekstra opgave på ESP32.",
        "wiringMoveMissing": "{{pin}} har endnu ikke noget ben. Vælg et af de oplyste ben.",
        "wiringMoveNone": "Intet andet ben på dette kort passer til {{pin}}.",
        "wiringMoveTo": "Flyt til",
        "wiringNeedBaseResistor": "Modstand på 1 kΩ, til transistoren",
        "wiringNeedBreadboard": "Breadboard eller et printkort at lodde på",
        "wiringNeedButton": "Trykknap",
        "wiringNeedBuzzer3": "Aktiv summer, 3,3 V",
        "wiringNeedBuzzer5": "Aktiv summer, 5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "Modstand på 220–330 Ω, til LED'erne",
        "wiringNeedPullResistor": "Modstand på 10 kΩ, til ben uden indbygget modstand",
        "wiringNeedRgbAnode": "RGB-LED, fælles anode",
        "wiringNeedRgbCathode": "RGB-LED, fælles katode",
        "wiringNeedTransistor": "NPN-transistor, for eksempel BC547 eller 2N2222",
        "wiringNeedUsb": "USB-kabel, der også overfører data, ikke kun strøm",
        "wiringNeedWires": "Jumperledninger, gerne et par ekstra",
        "wiringNeeds": "Det skal du bruge",
        "wiringNoFreePin": "Der er ikke flere ledige ben til dette. Slå en del fra, eller brug et kort med flere ben.",
        "wiringNotConnected": "Ikke tilsluttet",
        "wiringPinCount": "{{count}} ben",
        "wiringPlaceLeft": "Kortets venstre kant, ben {{hole}} fra antenneenden",
        "wiringPlaceLeftInner": "Venstre side, inderste række, ben {{hole}} fra antenneenden",
        "wiringPlaceRight": "Kortets højre kant, ben {{hole}} fra antenneenden",
        "wiringPlaceRightInner": "Højre side, inderste række, ben {{hole}} fra antenneenden",
        "wiringPreview": "Forhåndsvisning af ledningsføring",
        "wiringPrint": "Udskriv",
        "wiringPrintCheck": "Tjek dette, før du tilslutter noget",
        "wiringPrintPart": "Del",
        "wiringPrintPin": "Ben på delen",
        "wiringPrintPlace": "Hvor det sidder",
        "wiringPrintProblems": "Løs disse problemer, før du tilslutter noget",
        "wiringPrintTarget": "Forbindes til",
        "wiringPrintWires": "Forbindelser",
        "wiringProgress": "{{done}} af {{total}} forbundet",
        "wiringRail": "{{net}}-skinne",
        "wiringRailHint": "En skinne er en lang række på et breadboard eller en lille klemrække. Én ledning fra kortet forsyner den, og alle dele, der skal have {{net}}, tilsluttes der.",
        "wiringRails": "Forsyningsskinner",
        "wiringResistor": "En modstand på 220–330 Ω i serie med hver farve",
        "wiringSave": "Gem billede",
        "wiringStepBack": "Tilbage",
        "wiringStepCount": "Ledning {{step}} af {{total}}",
        "wiringStepDone": "Færdig, næste",
        "wiringStepPower": "Hold kortet uden strøm, mens du tilslutter ledningerne.",
        "wiringStepSkip": "Spring over",
        "wiringSteps": "Forbind trin for trin",
        "wiringStepsFinished": "Alt er forbundet",
        "wiringStepsFinishedHelp": "Tjek en ekstra gang, at ingen 3V3- eller 5V-ledning rører GND, før du sætter strøm til kortet.",
        "wiringStepsLeave": "Vis alt",
        "wiringTick": "{{part}}: {{pin}} til {{target}}",
        "wiringTransistor": "Brug en NPN-transistor som BC547 eller 2N2222. Rækkefølgen af benene (C, B, E) varierer fra type til type, så tjek din.",
        "wiringUartCross": "TX og RX krydses mellem modul og kort",
        "wiringVoltageChoice": "Tjek dit modul: Nogle skal have 3,3 V, andre 5 V.",
        "wiringWhichBoard": "Dit kort",
        "wiringWhichBoardHelp": "Kort med dette id findes i flere udformninger. Vælg det, der ligner dit.",
        "wiringZoomIn": "Zoom ind",
        "wiringZoomOut": "Zoom ud",
        "writePlainValuesYaml": "Skriv almindelige værdier ind i YAML",
        "writtenDirectlyMainYaml": "Skrives direkte ind i hoved-YAML.",
        "writtenDirectlyMainYamlMust": "Skrives direkte ind i hoved-YAML. Skal være mindst 8 tegn.",
        "yamlCopied": "YAML kopieret.",
        "yamlGenerated": "YAML genereret.",
        "messages": {
          "state_checker_startup": {
            "title": "Opstart og hvile",
            "description": "Åbner teksten, der vises, mens skærmen starter, venter på klokkeslættet eller er afbrudt fra Home Assistant.",
            "fields": {
              "startup_title": {
                "label": "Opstartstitel",
                "help": "Øverste overskrift, der vises under opstart."
              },
              "startup_line1": {
                "label": "Opstartslinje 1",
                "help": "Hovedlinje ved opstart, mens kontrollen kommer online."
              },
              "startup_line2": {
                "label": "Opstartslinje 2",
                "help": "Sekundær opstartslinje under overskriften."
              },
              "no_time": {
                "label": "Etiket uden tid",
                "help": "Vises, når kontrollen endnu ikke har et gyldigt ur."
              },
              "ha_off": {
                "label": "Etiket for HA offline",
                "help": "Vises, når Wi-Fi virker, men HA's API er offline."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Overlays for sensorer og alarm",
            "description": "Åbner etiketterne til den aktuelle sensoraktivitet, reservenavnet på sensoren og meddelelserne ved tilkobling og nedtælling.",
            "fields": {
              "sensor_title": {
                "label": "Titel for sensorhændelse",
                "help": "Vises, så længe et LED- eller sensorhændelsesoverlay er aktivt."
              },
              "sensor_fallback": {
                "label": "Reservenavn for sensor",
                "help": "Bruges, når Home Assistant ikke angiver et sensornavn."
              },
              "alarm_fallback": {
                "label": "Reserveetiket for alarm",
                "help": "Reservetekst, hvis en udløst alarm mangler en sensoretiket."
              },
              "pending_title": {
                "label": "Titel ved tilkobling",
                "help": "Vises, mens systemet tæller ned til tilkoblet tilstand."
              },
              "entry_title": {
                "label": "Titel ved indgangsforsinkelse",
                "help": "Vises, mens indgangsforsinkelsen tæller ned, og alarmen stadig kan frakobles."
              },
              "pending_default_mode": {
                "label": "Reservetilstand ved tilkobling",
                "help": "Bruges, når teksten for den tilkoblede tilstand mangler."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Parringsmeddelelser",
            "description": "Åbner etiketterne, der bruges under parring og til resultaterne vellykket, duplikat eller mislykket.",
            "fields": {
              "pairing_title": {
                "label": "Parringstitel",
                "help": "Overskrift, der vises, så længe parringstilstanden er aktiv."
              },
              "pairing_result_title": {
                "label": "Titel for parringsresultat",
                "help": "Overskrift, der vises, når parringen er færdig."
              },
              "pairing_success": {
                "label": "Tekst ved vellykket parring",
                "help": "Hovedtekst, der vises, når parringen lykkes."
              },
              "pairing_duplicate": {
                "label": "Tekst ved duplikeret parring",
                "help": "Hovedtekst, der vises, når sensoren allerede er kendt."
              },
              "pairing_fail": {
                "label": "Tekst ved mislykket parring",
                "help": "Hovedtekst, der vises, når parringen mislykkes."
              }
            }
          },
          "startup_idle": {
            "title": "Opstart og hvile",
            "description": "Åbner teksten, der vises, mens panelet starter, venter på klokkeslættet eller er inaktivt uden endnu at være helt tilsluttet.",
            "fields": {
              "startup_title": {
                "label": "Opstartstitel",
                "help": "Øverste overskrift, der vises under opstartsskærmen."
              },
              "startup_line1": {
                "label": "Opstartslinje 1",
                "help": "Første hovedlinje, mens panelet kommer online."
              },
              "startup_line2": {
                "label": "Opstartslinje 2",
                "help": "Sekundær linje, der vises under opstartsmeddelelsen."
              },
              "no_time": {
                "label": "Etiket uden tid",
                "help": "Vises, når panelet endnu ikke har et gyldigt ur."
              },
              "ha_off": {
                "label": "Etiket for HA offline",
                "help": "Vises, når panelet har strøm, men Home Assistant ikke er tilsluttet."
              }
            }
          },
          "arming_pin": {
            "title": "Tilkobling og PIN-forespørgsler",
            "description": "Åbner teksten, der bruges til nedtællingen, beredskabet til PIN-indtastning og det lokale tastaturflow.",
            "fields": {
              "pending_title": {
                "label": "Titel ved tilkobling",
                "help": "Overskrift, der vises, mens systemet tæller ned til en tilkoblet tilstand."
              },
              "entry_title": {
                "label": "Titel ved indgangsforsinkelse",
                "help": "Vises, mens indgangsforsinkelsen tæller ned, og alarmen stadig kan frakobles."
              },
              "pending_default_mode": {
                "label": "Reservetilstand ved tilkobling",
                "help": "Reservetekst for tilstand, der vises, når den specifikke tilkoblede tilstand ikke er tilgængelig."
              },
              "pin_ready_title": {
                "label": "Titel for PIN klar",
                "help": "Overskrift, der vises, efter at cifre er indtastet, når panelet venter på en handling."
              },
              "pin_ready_detail": {
                "label": "Detalje for PIN klar",
                "help": "Mindre hjælpelinje, der vises under overskriften for PIN klar."
              },
              "action_selected_title": {
                "label": "Titel for valgt handling",
                "help": "Lille overskrift, der vises, efter at en handling til at tilkoble eller frakoble er valgt, når panelet venter på godkendelse."
              },
              "pin_confirm_detail": {
                "label": "Bekræftelsesdetalje",
                "help": "Mindre hjælpelinje, der vises, efter at en handling er valgt, typisk med opfordringen til at indtaste PIN og bekræfte med #."
              },
              "pinless_confirm_detail": {
                "label": "Bekræftelsesdetalje uden PIN",
                "help": "Hjælpelinje, der vises, når en handling uden PIN venter på bekræftelse."
              },
              "cmd_pin_entry": {
                "label": "Etiket for PIN-indtastning",
                "help": "Tekst i kommandooverlayet, der vises, mens cifre indtastes."
              },
              "cmd_pin_ready": {
                "label": "Etiket for PIN klar",
                "help": "Tekst i kommandooverlayet, der bruges, når tastaturflowet melder, at PIN er klar."
              }
            }
          },
          "sensor_alarm": {
            "title": "Overlays for sensorer og alarm",
            "description": "Åbner etiketterne, der bruges, når sensoraktivitet, reservealarmstatus eller generelle kommandooverlays vises på skærmen.",
            "fields": {
              "sensor_title": {
                "label": "Titel for sensorhændelse",
                "help": "Overskrift, der vises over det aktuelle sensor- eller hændelsesoverlay."
              },
              "sensor_fallback": {
                "label": "Reservenavn for sensor",
                "help": "Bruges, når der ikke er noget sensornavn tilgængeligt fra Home Assistant."
              },
              "alarm_fallback": {
                "label": "Reserveetiket for alarm",
                "help": "Reserveetiket, der bruges, når panelet har brug for et generelt alarmnavn."
              },
              "command_title": {
                "label": "Kommandotitel",
                "help": "Overskrift, der vises over midlertidige kommando- eller handlingsmeddelelser."
              }
            }
          },
          "pairing": {
            "title": "Parringsmeddelelser",
            "description": "Åbner teksten, der bruges under parringstilstanden og til resultaterne vellykket, duplikat eller mislykket.",
            "fields": {
              "pairing_title": {
                "label": "Parringstitel",
                "help": "Overskrift, der vises, så længe parringstilstanden er aktiv."
              },
              "pairing_result_title": {
                "label": "Titel for parringsresultat",
                "help": "Overskrift, der vises, når et parringsresultat præsenteres."
              },
              "pairing_success": {
                "label": "Tekst ved vellykket parring",
                "help": "Hovedresultattekst, der vises ved en vellykket parring."
              },
              "pairing_duplicate": {
                "label": "Tekst ved duplikeret parring",
                "help": "Hovedresultattekst, der vises, når sensoren allerede er kendt."
              },
              "pairing_fail": {
                "label": "Tekst ved mislykket parring",
                "help": "Hovedresultattekst, der vises, når parringen mislykkes."
              }
            }
          },
          "commands": {
            "title": "Etiketter for kommandoer og handlinger",
            "description": "Åbner de korte etiketter for lokal feedback, når panelet vågner, tilslutter, mister Wi-Fi, udfører handlinger eller læser RFID-/fingeraftryksbegivenheder.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Panelet er klar",
                "help": "Vises, når panelet er startet og klar."
              },
              "cmd_waiting_for_ha": {
                "label": "Venter på HA",
                "help": "Vises, mens en kommando venter på Home Assistant, eller når API-forbindelsen ikke er tilgængelig."
              },
              "cmd_ha_connected": {
                "label": "HA tilsluttet",
                "help": "Vises, når forbindelsen til HA's API er genoprettet."
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi tabt",
                "help": "Vises, når panelet mister Wi-Fi-forbindelsen."
              },
              "cmd_cleared": {
                "label": "Input ryddet",
                "help": "Vises, efter at handlingen Ryd input har slettet den indtastede PIN."
              },
              "cmd_disarm_first": {
                "label": "Advarsel: frakobl først",
                "help": "Vises, når man forsøger at tilkoble, mens alarmen er udløst."
              },
              "cmd_arm_home": {
                "label": "Tilkobl hjemme",
                "help": "Handlingsetiket, der vises, når panelet beder om Tilkobl hjemme."
              },
              "cmd_arm_away": {
                "label": "Tilkobl ude",
                "help": "Handlingsetiket, der vises, når panelet beder om Tilkobl ude."
              },
              "cmd_arm_night": {
                "label": "Tilkobl nat",
                "help": "Handlingsetiket, der vises, når panelet beder om Tilkobl nat."
              },
              "cmd_arm_vacation": {
                "label": "Tilkobl ferie",
                "help": "Handlingsetiket, der vises, når panelet beder om Tilkobl ferie."
              },
              "cmd_arm_custom_bypass": {
                "label": "Brugerdefineret omgåelse",
                "help": "Handlingsetiket, der vises, når panelet beder om brugerdefineret omgåelse."
              },
              "cmd_disarm": {
                "label": "Frakobl",
                "help": "Handlingsetiket, der vises, når panelet beder om Frakobl."
              },
              "cmd_pairing": {
                "label": "Parringshandling",
                "help": "Handlingsetiket, der vises, når panelet starter parring."
              },
              "cmd_no_action": {
                "label": "Ingen handling",
                "help": "Vises, når en tast eller knap bevidst er tilknyttet til ikke at gøre noget."
              },
              "cmd_rfid_tag": {
                "label": "RFID-nøglebrik",
                "help": "Vises, når en RFID-/NFC-nøglebrik aflæses."
              },
              "cmd_finger": {
                "label": "Finger scannes",
                "help": "Vises, mens fingeraftrykslæseren venter på en finger."
              },
              "cmd_finger_ok": {
                "label": "Fingeren er genkendt",
                "help": "Vises, når fingeraftrykslæseren melder om et vellykket match."
              },
              "cmd_finger_fail": {
                "label": "Fingeren er ikke genkendt",
                "help": "Vises, når fingeraftrykslæseren melder, at der ikke er noget match."
              }
            }
          }
        },
        "types": {
          "relay": "ESP32 RF-modtagerbro, der videresender bufferede 433 MHz-bursts til Home Assistant.",
          "state_checker": "ESP32-alarmaktivitetspanel med én LED pr. sensor og en fælles statusskærm.",
          "alarm_panel": "ESP32-alarmpanel med tastatur og skærm, med valgfrie knapper, RC522 og fingeraftrykslæser.",
          "credential_reader": "Selvstændig ESP32 NFC-/fingeraftrykslæser med valgfri lokal statusfeedback."
        }
      }
    },
    "validation": {
      "required": "Påkrævet",
      "invalid": "Ugyldig"
    },
    "dialogs": {
      "confirmDelete": "Bekræft sletning",
      "confirm": "Bekræft"
    },
    "notifications": {
      "title": "Underretninger",
      "general": {
        "label": "Generelt",
        "shortcuts": {
          "title": "Genveje",
          "devices": {
            "title": "Enheder",
            "description": "Gennemgå underretningsenheder og adfærd ved tilsidesættelse af lydstyrke.",
            "action": "Åbn enheder"
          },
          "groups": {
            "title": "Grupper",
            "description": "Opret og vedligehold underretningsgrupper.",
            "action": "Åbn grupper"
          },
          "rules": {
            "title": "Regler",
            "description": "Vælg, hvem der modtager hver alarmhændelse.",
            "action": "Åbn regler"
          },
          "escalation": {
            "title": "Eskalering",
            "description": "Kontakt ekstra mål, hvis en alarm- eller SOS-hændelse forbliver uløst.",
            "action": "Åbn eskalering"
          },
          "reminder": {
            "title": "Påmindelse",
            "description": "Konfigurer påmindelser om fortsat udløsning.",
            "action": "Åbn påmindelse"
          },
          "messageEditor": {
            "title": "Meddelelseseditor",
            "description": "Tilpas underretningsteksten pr. sprog og hændelse.",
            "action": "Åbn meddelelseseditor"
          },
          "actionable": {
            "title": "Underretninger med handlinger",
            "description": "Lad betroede mobilunderretninger tilbyde sikre alarm- og SOS-handlinger.",
            "action": "Åbn underretninger med handlinger"
          }
        }
      },
      "devices": {
        "label": "Enheder",
        "defaultMode": "Standardtilstand for underretninger",
        "defaultModeHelp": "Bruges til hver underretningstype uden egen tilstand på denne enhed, herunder Alarm udløst og Påmindelse om fortsat udløst. En alvorlighedsadfærd, du aldrig har ændret, følger denne tilstand og er aldrig højere.",
        "severity": {
          "warning": "Advarsel",
          "info": "Info",
          "critical": "Kritisk",
          "emergency": "Nødsituation"
        },
        "severityBehavior": {
          "title": "Adfærd efter alvorlighed",
          "description": "Vælg, om hver alvorlighed sender lydløse underretninger, vibration eller lyd.",
          "osWarning": "Telefonernes operativsystemer kan stadig anvende deres egne regler for lyd og fokus, medmindre tilsidesættelse af lydstyrke er aktiveret.",
          "resetDefaults": "Nulstil standarder"
        },
        "volumeOverride": {
          "title": "Tilsidesættelse af lydstyrke",
          "description": "Brug kritiske underretningspayloads til valgte alvorligheder, når den effektive tilstand er Lyd.",
          "allow": "Tillad tilsidesættelse af lydstyrke/enhed",
          "severities": "Tilsidesæt alvorligheder",
          "profile": "Profil for tilsidesættelse",
          "profileCritical": "Kritisk underretning",
          "profileAndroidAlarmStream": "Androids alarmstrøm",
          "profileIosCritical": "Kritisk advarsel på iOS",
          "warning": "Aktivér dette kun for alarmalvorligheder, der skal bryde igennem enhedens normale lydstyrkeadfærd.",
          "test": "Send test af kritisk underretning",
          "testSent": "Testunderretning sendt.",
          "testFailed": "Testunderretningen mislykkedes.",
          "lastTest": "Detaljer om seneste test",
          "effectiveMode": "Effektiv tilstand",
          "overrideActive": "Tilsidesættelse aktiv",
          "service": "Tjeneste",
          "payloadPreview": "Forhåndsvisning af payload",
          "platformUnknownChooseProfile": "Platform ikke registreret. Vælg manuelt Androids alarmstrøm eller kritisk advarsel på iOS for pålidelig adfærd ved tilsidesættelse."
        },
        "platform": {
          "title": "Platform",
          "detected": "Registreret platform",
          "effective": "Effektiv platform",
          "source": "Kilde",
          "confidence": {
            "label": "Sikkerhed",
            "high": "Høj",
            "medium": "Middel",
            "low": "Lav",
            "unknown": "Ukendt"
          },
          "override": "Tilsidesættelse af platform",
          "auto": "Registrér automatisk",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Ukendt / forsigtig",
          "help": "Automatisk registrering bruger metadata fra Home Assistant-mobilappen, når de er tilgængelige. Hvis registreringen er forkert, så vælg Android eller iOS manuelt.",
          "detectedAndroidRecommendation": "Anbefalet profil for tilsidesættelse: Androids alarmstrøm.",
          "detectedIosRecommendation": "Anbefalet profil for tilsidesættelse: kritisk advarsel på iOS.",
          "unknownWarning": "Platform ikke registreret. Vælg manuelt Androids alarmstrøm eller kritisk advarsel på iOS for pålidelig adfærd ved tilsidesættelse.",
          "profileMismatchWarning": "Den valgte profil matcher ikke den registrerede platform. RUBISE respekterer stadig din udtrykkelige profil.",
          "sources": {
            "mobile_app_device_info": "Enhedsoplysninger fra mobilappen",
            "mobile_app_entities": "Entiteter fra mobilappen",
            "service_name": "Navn på notify-tjeneste",
            "device_id": "Enheds-ID",
            "manual": "Manuel tilsidesættelse",
            "auto": "Registrér automatisk",
            "unknown": "Ukendt"
          }
        },
        "defaultModeClarification": "En tilstand valgt til en underretningstype vinder altid. Ellers bruger alarm-, indgangsforsinkelses-, tilkoblings- og påmindelsesunderretninger denne standardtilstand, uanset hvilken alvorlighed den tilkoblede tilstand eller Meddelelseseditor angiver. SOS- og Sensoradvarselsregler bruger alvorlighedsadfærden nedenfor.",
        "receipts": {
          "title": "Sporing af modtagelse i Companion",
          "description": "Når det understøttes, bed Home Assistant Companion-appen om at bekræfte, at telefonen modtog denne underretning. Det beviser ikke, at brugeren læste den.",
          "automatic": "Automatisk",
          "request": "Anmod altid",
          "disabled": "Deaktiveret"
        },
        "setupMoved": {
          "open": "Åbn Underretningsenheder",
          "enabled": "{{count}} aktiverede",
          "enabled_one": "{{count}} aktiveret",
          "removed": "{{count}} fjernede",
          "removed_one": "{{count}} fjernet",
          "total": "{{count}} aktive mål",
          "total_one": "{{count}} aktivt mål",
          "title": "Opsætningen af underretningsenheder er flyttet",
          "help": "Grupper, hændelsesregler, eskaleringspolitikker, skabeloner i Meddelelseseditor og underretningshistorik forbliver under Underretninger.",
          "description": "Registrering af enheder, leveringspræferencer, test, reparation, Companion-sikkerhed og fjernelse administreres nu samlet under Enheder."
        },
        "lockScreenPrivacy": {
          "full": "Vis hele indholdet",
          "title": "Privatliv på låseskærmen",
          "hide_sensitive": "Skjul følsomme detaljer",
          "generic": "Vis en generisk alarmadvarsel",
          "hide_names": "Skjul bruger- og sensornavne",
          "duress": "Tvangsunderretninger bruger altid en diskret generisk advarsel og viser aldrig handlinger eller medier.",
          "companionNote": "I Companion-appen erstatter denne tekst hele advarslen, ikke kun visningen på låseskærmen, og skjulte advarsler har ingen knapper eller billeder. En Companion-kopi af en telefon, der er flyttet til RUBISE, følger også den strengere RUBISE-indstilling.",
          "description": "Vælg, hvad RUBISE-appen må afsløre, før telefonen er låst op. Den autoritative underretningsindbakke er uændret."
        },
        "alarmPresentation": {
          "title": "Advarsel om udløst alarm",
          "description": "Hvordan denne enhed viser en udløst alarm eller SOS. Tvangsadvarsler forbliver altid diskrete.",
          "defaultsPanel": "Alarmpaneler starter med en advarsel i fuld skærm og alarmsirenen.",
          "defaultsPersonal": "Personlige telefoner starter med en normal underretning.",
          "style": "Advarselsstil",
          "styles": {
            "notification": "Underretning",
            "full_screen": "Fuld skærm, over låseskærmen"
          },
          "sound": "Lyd",
          "sounds": {
            "default": "Samme som underretningsindstillingerne",
            "alarm": "Alarmsirene",
            "notification": "Underretningslyd",
            "vibrate": "Kun vibration",
            "silent": "Lydløs"
          },
          "persistent": "Behold, indtil den er håndteret",
          "repeatSound": "Gentag lyden, indtil den åbnes",
          "reset": "Brug standarder"
        },
        "actionInput": {
          "title": "Alarmknapper",
          "description": "Hvordan denne telefon bekræfter Frakobl, Dæmp sirene og Falsk alarm fra en underretning. Alarm-PIN'en er nok, også fra låseskærmen.",
          "noScreenLock": "Denne telefon har ingen skærmlås, så PIN-tastaturet bruges, indtil du indstiller en.",
          "methods": {
            "device_unlock": "Lås denne telefon op (ingen PIN)",
            "pin_keypad": "Pop-up med PIN-tastatur",
            "pin_reply": "Skriv PIN'en i underretningen"
          }
        },
        "receives": {
          "title": "Hvad denne enhed modtager",
          "description": "Hver telefons ejer kan ændre disse i RUBISE-appen. Sikkerhedsadvarsler og advarsler, du markerer som altid aktive, kan ikke slås fra.",
          "loadFailed": "Listen kunne ikke indlæses. Prøv igen.",
          "skipOwnActions": "Spring mine egne handlinger over",
          "skipOwnActionsHelp": "Giv ikke denne enhed besked, når den selv tilkoblede eller frakoblede alarmen. Alarmer, SOS og fejl kommer altid igennem.",
          "reasons": {
            "groups": "Fra {groups}",
            "direct": "Nævnt i reglen",
            "sensorRules": "Fra reglerne {rules}",
            "safety": "Altid aktiv af hensyn til sikkerheden",
            "admin": "Altid aktiv (angivet af dig)",
            "opt_in": "Sendes ikke til dens grupper; ejeren kan slå den til",
            "rule_off": "Slået fra i reglerne",
            "admins_only": "Kun administratorer kan slå dette til",
            "not_offered": "Tilbydes ikke til denne enhed"
          },
          "viaPerson": "som {{name}}"
        },
        "phoneSettings": {
          "title": "Denne telefon anvender sine egne underretningsindstillinger",
          "upToDate": "Opdateret med Home Assistant",
          "waiting": "Venter på, at telefonen synkroniserer de seneste ændringer"
        }
      },
      "groupTab": "Grupper",
      "rules": "Regler",
      "reminder": "Påmindelse",
      "enableNotifications": "Aktivér underretninger",
      "enableNotificationsHelp": "Lader RUBISE Home Alarm sende underretninger til konfigurerede mål.",
      "noTargets": "Ingen underretningsmål er konfigureret.",
      "silent": "Lydløs",
      "vibrate": "Vibration",
      "sound": "Lyd",
      "sameAsNotificationMode": "Samme som underretningstilstanden",
      "customEventMeta": "Brugerdefineret hændelse: {{event}}",
      "notificationLanguage": "Underretningssprog",
      "delivery": "Levering",
      "deliveryHelp": "Dette mål sender brugerdefinerede hændelser i stedet for mobilunderretninger.",
      "notificationMode": "Underretningstilstand",
      "notificationModeHelp": "Styrer, hvordan denne enhed modtager underretninger.",
      "escalation": "Eskalering",
      "escalationHelp": "Gentag underretninger, mens alarmen forbliver aktiv.",
      "repeatInterval": "Gentagelsesinterval (sekunder)",
      "maxRepeats": "Maksimalt antal gentagelser",
      "maxRepeatsHelp": "0 = gentag, indtil alarmen ikke længere er aktiv.",
      "escalationOverride": "Eskaleringstilstand",
      "virtualAllHelp": "Virtuel gruppe, der indeholder alle aktiverede underretningsenheder.",
      "builtInGroupHelp": "Indbygget gruppe administreret af RUBISE Home Alarm.",
      "customGroupHelp": "Brugerdefineret gruppe af underretningsmål.",
      "noDevices": "Ingen enheder.",
      "noEnabledDevices": "Ingen aktiverede enheder.",
      "customGroups": "Brugerdefinerede grupper",
      "customGroupsHelp": "Opret genbrugelige underretningsgrupper til regler.",
      "addGroup": "Tilføj gruppe",
      "editGroup": "Rediger gruppe",
      "addNotificationGroup": "Tilføj underretningsgruppe",
      "groupName": "Gruppenavn",
      "groupNameRequired": "Gruppenavn er påkrævet.",
      "internalKey": "Intern nøgle",
      "builtInFixedKey": "Denne indbyggede gruppe bruger en fast nøgle.",
      "members": "Medlemmer",
      "noTargetsConfigured": "Ingen mål konfigureret.",
      "nobody": "Ingen",
      "ruleHelp": "Vælg, hvilke grupper eller enheder der modtager hver hændelsestype.",
      "disabled": "deaktiveret",
      "enabled": "aktiveret",
      "notifyGroups": "Underret grupper",
      "stillTriggeredReminder": "Påmindelse om aktivitet ved fortsat udløsning",
      "stillTriggeredReminderHelp": "Send en påmindelse efter ventetiden, mens alarmen forbliver udløst. Behold kravet om ny sensoraktivitet for aktivitetsstyrede påmindelser, eller slå det fra for timerpåmindelser.",
      "requireNewSensorEvent": "Kræv ny sensoraktivitet",
      "requireNewSensorEventHelp": "Når det er aktiveret, sendes påmindelser kun efter ny sensoraktivitet efter ventetiden. Slå dette fra for at sende timerbaserede påmindelser, mens alarmen forbliver udløst.",
      "useWatchdogDelay": "Brug udløsningstimeout som ventetid",
      "useWatchdogDelayHelp": "Brug udløsningstimeouten for den tilkoblede tilstand som ventetid for aktivitetspåmindelsen.",
      "customDelay": "Ventetid for aktivitetspåmindelse (sekunder)",
      "eventTypes": {
        "alarm_triggered": "Alarm udløst",
        "alarm_armed": "Alarm tilkoblet",
        "alarm_disarmed": "Alarm frakoblet",
        "failed_pin": "Mislykket PIN",
        "locked_out": "Konto udelukket",
        "sensor_anomaly": "Sensoranomali",
        "sos_triggered": "SOS / tvang",
        "entry_delay_started": "Indgangsforsinkelse startet",
        "alarm_still_triggered_reminder": "Alarm stadig udløst (påmindelse)",
        "sensor_offline": "Sensor offline",
        "sensor_battery_low": "Sensorbatteri lavt",
        "sensor_tamper": "Sensor sabotageforsøgt",
        "sensor_alert": "Sensoradvarsler",
        "armed_with_open_sensors": "Tilkoblet med åbne sensorer"
      },
      "groups": {
        "builtin": {
          "all": "Alle enheder",
          "securityAdmin": "Sikkerhedsadministrator"
        }
      },
      "notifyGroupsLabel": "Underret grupper",
      "modes": {
        "silent": "Lydløs",
        "vibrate": "Vibration",
        "sound": "Lyd"
      },
      "messageEditor": {
        "title": "Meddelelseseditor",
        "description": "Tilpas titler og meddelelser i underretninger. Skabeloner kan tilsidesættes globalt efter sprog eller for en bestemt underretningsenhed. Hvis en brugerdefineret skabelon er ugyldig, falder RUBISE tilbage til sikre standarder, så underretninger aldrig blokeres.",
        "enableCustomTemplates": "Aktivér brugerdefinerede meddelelsesskabeloner",
        "enableCustomTemplatesHelp": "Når det er deaktiveret, bruger RUBISE de indbyggede sprogstandarder for hver underretning.",
        "language": {
          "label": "Sprog",
          "devicesUsing": "{count} enhed(er) bruger dette underretningssprog.",
          "impact": "Ændringer her påvirker {count} enhed(er), medmindre de har deres egen tilsidesættelse for enheden."
        },
        "eventType": {
          "label": "Hændelsestype",
          "defaultDescription": "Skabelon til denne underretningshændelse."
        },
        "editor": "Skabelon",
        "titleField": "Titel",
        "messageField": "Meddelelse",
        "subtitleField": "Undertitel",
        "imageField": "Underretningsbillede",
        "imageHelp": "Valgfri Home Assistant-sti, der begynder med /api/ eller /local/. RUBISE downloader ét billede direkte med den loggede konto; omdirigeringer, ikke-understøttede typer og filer over 2 MB afvises.",
        "imagePreview": "Billede: {path}",
        "advancedActions": "Valgfrie handlingsetiketter",
        "primaryAction": "Etiket for primær handling",
        "secondaryAction": "Etiket for sekundær handling",
        "actionLabelsHelp": "Handlingsetiketter gemmes for understøttede underretningsplatforme. Lad feltet stå tomt for at arve standarderne.",
        "placeholders": {
          "title": "Tilgængelige pladsholdere",
          "description": "Klik på en pladsholder for at kopiere den. Kun de viste pladsholdere er tilladt; ukendte eller usikre pladsholdere afvises under valideringen. Brug oversatte etiketpladsholdere som {mode_label}, {alarm_state_label} og {severity_label} til tekst, der er let at forstå for modtageren.",
          "translatedLabels": "Oversatte etiketter",
          "translatedLabelsHelp": "Brug disse til alarmtilstande, tilstande, alvorlighed, sensortyper, kilder, handlinger, resultater og årsager på det valgte underretningssprog.",
          "namesAndIds": "Navne og ID'er",
          "namesAndIdsHelp": "Navne og identifikatorer fra hændelsen, såsom oplysninger om sensor, zone, bruger, hændelse, regel eller tidsplan.",
          "timing": "Tidspunkter",
          "timingHelp": "Læsbare tidspladsholdere som {duration_text} og {remaining_text} lokaliseres til det valgte underretningssprog.",
          "rawAdvanced": "Rå avancerede værdier",
          "rawAdvancedHelp": "Rå pladsholdere kan være nyttige til diagnostik eller eksterne automatiseringer, men kan vise gemte id'er som armed_home.",
          "other": "Andre pladsholdere",
          "otherHelp": "Yderligere sikre værdier, der understøttes af denne underretningshændelse."
        },
        "preview": {
          "title": "Forhåndsvisning",
          "action": "Forhåndsvis meddelelse",
          "ok": "Forhåndsvisning OK",
          "invalid": "Ugyldig skabelon"
        },
        "defaultPreview": "Sprogets standard",
        "customPreview": "Brugerdefineret forhåndsvisning",
        "resetEvent": "Nulstil hændelse",
        "resetLanguage": "Nulstil sprog",
        "resetAll": "Nulstil alle skabeloner",
        "sendTest": "Send test",
        "testTarget": "Testmål",
        "selectTarget": "Vælg en enhed eller gruppe",
        "testHelp": "Sender en testunderretning med eksempeldata for hændelsen. Routing og alvorlighedsadfærd forbliver uændret.",
        "testSent": "Testunderretning sendt.",
        "saved": "Underretningsskabelon gemt.",
        "futureReady": "Denne hændelsestype er tilgængelig for skabeloner, men udsendes muligvis endnu ikke af det nuværende forløb.",
        "emergencyWarning": "SOS-, Tvangs- og alarmudløst-meddelelser er nødmeddelelser. Hold dem klare og genkendelige.",
        "fallback": {
          "custom": "Bruger brugerdefineret skabelon",
          "languageDefault": "Bruger sprogets standard",
          "englishDefault": "Bruger engelsk standard",
          "hardcoded": "Bruger nødreserve"
        },
        "validation": {
          "empty_required": "Dette felt er påkrævet for denne nødhændelse",
          "unsupported_syntax": "Kun simple {name}-pladsholdere understøttes. Parenteser, kantede parenteser, | og ; er ikke tilladt.",
          "invalid_media_path": "Brug en sikker Home Assistant-billedsti under /api/ eller /local/",
          "media_placeholders_not_supported": "Billedstier må ikke indeholde pladsholdere",
          "unknown_placeholder": "Ukendt pladsholder",
          "sensitive_placeholder": "Følsomme pladsholdere er ikke tilladt",
          "too_long": "Teksten er for lang",
          "missing_recommended_placeholder": "Anbefalet pladsholder mangler",
          "critical_terms_missing": "Nødskabeloner skal tydeligt nævne nødtypen",
          "target_required": "Vælg et testmål",
          "save_failed": "Lagring mislykkedes",
          "preview_failed": "Forhåndsvisning mislykkedes",
          "test_failed": "Testen mislykkedes",
          "invalid": "Ugyldig skabelon",
          "errorTitle": "Skabelonfejl",
          "raw_duration_seconds": "Denne bruger rå sekunder. Brug {duration_text} eller {remaining_text} for en mere naturlig underretning.",
          "raw_enum_placeholder": "Denne pladsholder indsætter en intern værdi. Brug den tilsvarende *_label-pladsholder til oversat underretningstekst."
        },
        "importExport": "Import / Eksport",
        "importExportHelp": "Eksportér kun brugerdefinerede tilsidesættelser. Importer valideres, før de erstatter de nuværende tilsidesættelser.",
        "exportTemplates": "Eksportér skabeloner",
        "importTemplates": "Importér skabeloner",
        "importJson": "Skabelon-JSON",
        "importInvalidJson": "Skabelonimport skal være gyldig JSON.",
        "importFailed": "Skabelonimport mislykkedes.",
        "importSucceeded": "Skabelonimport gennemført.",
        "loadFailed": "Underretningsskabeloner kunne ikke indlæses.",
        "updateFailed": "Underretningsskabeloner kunne ikke opdateres.",
        "resetFailed": "Underretningsskabeloner kunne ikke nulstilles.",
        "exportFailed": "Skabeloneksport mislykkedes.",
        "scope": {
          "label": "Redigeringsomfang",
          "language": "Sprog",
          "device": "Enhed"
        },
        "device": {
          "label": "Enhed",
          "fallback": "Enhedens sprog: {language}. Reserve: tilsidesættelse for enheden, derefter tilsidesættelse for sproget, derefter sprogstandard og til sidst engelsk standard.",
          "inheritsLanguage": "Denne enhed arver i øjeblikket den brugerdefinerede {language}-skabelon, indtil du gemmer en tilsidesættelse for enheden."
        },
        "titleTemplate": {
          "label": "Titelskabelon"
        },
        "bodyTemplate": {
          "label": "Meddelelsesskabelon"
        },
        "resetDevice": "Nulstil enhed",
        "fallbackChain": "Tilsidesættelse for enhed -> tilsidesættelse for sprog -> sprogets standard -> engelsk standard -> nødreserve",
        "statusHelp": "Den valgte skabelon følger reservekæden automatisk. Ugyldig brugerdefineret tekst ignoreres ved levering.",
        "actions": {
          "save": "Gem tilsidesættelse",
          "reset": "Nulstil til standard",
          "test": "Send testunderretning",
          "import": "Importér skabeloner",
          "export": "Eksportér skabeloner",
          "saveLanguageOverride": "Gem tilsidesættelse for sprog",
          "saveDeviceOverride": "Gem tilsidesættelse for enhed",
          "resetThisEvent": "Nulstil denne hændelse",
          "resetSelectedLanguage": "Nulstil valgt sprog",
          "resetSelectedDevice": "Nulstil valgt enhed",
          "resetAllCustomTemplates": "Nulstil alle brugerdefinerede skabeloner"
        },
        "status": {
          "usingDefault": "Bruger standard",
          "languageOverride": "Brugerdefineret tilsidesættelse for sprog aktiv",
          "deviceOverride": "Brugerdefineret tilsidesættelse for enhed aktiv",
          "deviceAndLanguageOverride": "Tilsidesættelse for enhed aktiv; der findes også en tilsidesættelse for sprog",
          "inheritsLanguageOverride": "Arver tilsidesættelse for sprog",
          "invalidIgnored": "Ugyldig tilsidesættelse ignoreret",
          "unsavedChanges": "Ikke-gemte ændringer",
          "languageOverrideActive": "Brugerdefineret tilsidesættelse for sprog aktiv",
          "deviceOverrideActive": "Brugerdefineret tilsidesættelse for enhed aktiv",
          "languageOverrideAvailable": "Tilsidesættelse for sprog tilgængelig"
        },
        "errors": {
          "unknownPlaceholder": "Ukendt pladsholder",
          "noDevices": "Ingen underretningsenheder er konfigureret endnu. Tilføj en underretningsenhed, før du opretter enhedsspecifikke tilsidesættelser af meddelelser.",
          "saveFailed": "Lagring mislykkedes",
          "previewFailed": "Forhåndsvisning mislykkedes"
        },
        "confirmReset": {
          "title": "Nulstille underretningsskabelon?",
          "body": "Nulstille denne tilsidesættelse til den nedarvede standard? Leveringen fortsætter med at bruge reservekæden.",
          "allBody": "Nulstille alle brugerdefinerede underretningsskabeloner? De indbyggede sprogstandarder bevares."
        },
        "mode": {
          "languageTemplates": "Sprogskabeloner",
          "deviceTemplates": "Enhedsskabeloner"
        },
        "languageList": {
          "title": "Sprogskabeloner",
          "deviceCount": "{count} enhed(er)",
          "customCount": "{count} brugerdefineret(e) skabelon(er)",
          "usingDefaults": "Bruger standarder"
        },
        "deviceList": {
          "title": "Enhedsskabeloner",
          "customCount": "{count} tilsidesættelse(r) for enheder",
          "usingInherited": "Bruger sprog-/standardskabeloner"
        },
        "inheritedPreview": "Nedarvet reserve",
        "devicePreview": "Brugerdefineret forhåndsvisning for enheden",
        "resetOptions": "Nulstillingsmuligheder",
        "resetOptionsHelp": "Nulstillingshandlinger fjerner kun brugerdefinerede tilsidesættelser. Indbyggede standarder og revisionssikker reserveadfærd forbliver tilgængelige.",
        "fallbackOrder": {
          "title": "Rækkefølge for reserver",
          "view": "Vis rækkefølgen for reserver",
          "deviceOverride": "Tilsidesættelse for enhed",
          "languageOverride": "Tilsidesættelse for sprog",
          "languageDefault": "Sprogets standard",
          "englishDefault": "Engelsk standard",
          "emergencyFallback": "Nødreserve"
        },
        "warnings": {
          "title": "Skabelonadvarsel",
          "saveAnyway": "Gem alligevel",
          "ignoreForTemplate": "Ignorér for denne skabelon",
          "insertPlaceholder": "Indsæt {placeholder}",
          "missingPlaceholder": {
            "title": "Anbefalet pladsholder mangler: {placeholder}",
            "description": "Denne pladsholder indsætter RUBISEs oversatte alarmtilstand eller hændelsesværdi, såsom Udløst, Tilkoblet hjemme eller Frakoblet. Den kan hjælpe modtagerne med at forstå, hvad der udløste underretningen, men du kan udelade den, hvis din egen formulering er tydeligere."
          },
          "emergencyClarity": {
            "title": "Advarsel om tydelighed ved nødsituation",
            "description": "Denne underretning bruges til SOS, tvang, panik eller nødsituationer. Gør nødtypen tydelig for modtageren. Du kan bruge {incident_type}, {source}, {time} eller din egen tydelige formulering på dette sprog."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} viser den gemte værdi, ikke oversat tekst",
            "description": "Dette indsætter den interne værdi, såsom armed_home. Brug {replacement}, når modtagerne skal se teksten på deres underretningssprog."
          }
        },
        "stateLabels": {
          "title": "Tilstandsetiketter",
          "description": "{alarm_state_label}, {mode_label} og {severity_label} bruger RUBISEs oversatte etiketter til det valgte underretningssprog. Rå pladsholdere som {mode} er stadig tilgængelige til avancerede skabeloner eller diagnostikskabeloner.",
          "triggered": "Udløst",
          "armedHome": "Tilkoblet hjemme",
          "armedAway": "Tilkoblet ude",
          "disarmed": "Frakoblet",
          "pending": "Afventer",
          "sosTriggered": "SOS / Tvang udløst",
          "sosCleared": "SOS / Tvang afsluttet"
        },
        "unsaved": {
          "title": "Ikke-gemte skabelonændringer",
          "body": "Du har ikke-gemte skabelonændringer. Gem dem, kassér dem, eller annullér for at fortsætte med at redigere.",
          "save": "Gem",
          "discard": "Kassér",
          "cancel": "Annullér"
        },
        "actionLabels": {
          "acknowledge": "Kvittér",
          "arm": "Tilkobl",
          "arm_now": "Tilkobl nu",
          "clear": "Afslut",
          "clear_with_pin": "Afslut med PIN",
          "disarm": "Frakobl",
          "disarm_with_pin": "Frakobl med PIN",
          "false_alarm": "Falsk alarm",
          "false_alarm_with_pin": "Falsk alarm (PIN)",
          "open": "Åbn-handling",
          "open_rubise": "Åbn RUBISE",
          "silence": "Dæmp-handling",
          "silence_siren": "Dæmp sirene",
          "silence_siren_with_pin": "Dæmp sirene (PIN)"
        },
        "delivery": {
          "title": "Leveringsadfærd",
          "description": "Vælg, hvordan denne hændelse leveres. Dette styrer lydløs, vibration, lyd og tilsidesættelse af lydstyrke, ikke meddelelsesteksten.",
          "resolved": "Afgjort levering: {behavior} fra {source}.",
          "preview": "Levering: {behavior} fra {source}.",
          "guideTitle": "Vejledning til leveringsadfærd",
          "guide": "Hændelsens standard beholder RUBISEs anbefalede adfærd for den valgte underretningstype. Enhedens standard bruger hver målenheds standardtilstand Lydløs, Vibration eller Lyd. Alvorlighedsindstillinger bruger enhedens tabel over alvorlighedsadfærd og kan bruge tilsidesættelse af lydstyrke, hvis enheden tillader det.",
          "options": {
            "inherit": "Brug hændelsens standard",
            "device_default": "Brug enhedens standardtilstand",
            "info": "Info",
            "warning": "Advarsel",
            "critical": "Kritisk",
            "emergency": "Nødsituation",
            "rule_severity": "Brug reglens alvorlighed"
          },
          "optionDescriptions": {
            "inherit": "Brug RUBISEs standardadfærd for levering til denne hændelsestype.",
            "device_default": "Brug hver målenheds standardtilstand for underretninger. Dette er den normale vej for alarmens livscyklus.",
            "info": "Lever som Info med hver enheds adfærd for Info-alvorlighed.",
            "warning": "Lever som Advarsel med hver enheds adfærd for Advarsel-alvorlighed.",
            "critical": "Lever som Kritisk med hver enheds adfærd for Kritisk-alvorlighed.",
            "emergency": "Lever som Nødsituation med hver enheds adfærd for Nødsituation-alvorlighed.",
            "rule_severity": "Brug den alvorlighed, der følger med Sensoradvarselsreglen eller hændelseskonteksten."
          },
          "sources": {
            "runtime_override": "tilsidesættelse af forhåndsvisning",
            "device_override": "tilsidesættelse for enhed",
            "language_override": "tilsidesættelse for sprog",
            "event_default": "hændelsens standard",
            "safe_fallback": "sikker reserve"
          },
          "testResult": "Seneste test brugte {behavior} fra {source}. Effektiv tilstand: {mode}. Tilsidesættelse af lydstyrke: {override}.",
          "ruleSeverityUnavailable": "Reglens alvorlighed vises kun for underretningstyper, der har en regel- eller hændelsesalvorlighed, såsom Sensoradvarsler.",
          "recommendations": {
            "general": "Brug hændelsens standard, medmindre denne hændelse har brug for en bevidst tilsidesættelse af leveringen.",
            "alarm": "Anbefalet til hændelser i alarmens livscyklus: Brug enhedens standardtilstand, så alarmrelaterede underretninger følger hver enheds standardtilstand for underretninger.",
            "sos": "Anbefalet til SOS- / Tvangshændelser: Alvorligheden Nødsituation, medmindre en politik for stille tvang bevidst holder leveringen lydløs.",
            "sensorAlert": "Anbefalet til Sensoradvarsler: Brug reglens alvorlighed, så hver advarselsregel afgør, om underretningen er info, advarsel, kritisk eller nødsituation."
          },
          "selected": "Valgt: {behavior}",
          "useEventDefaultWithValue": "Brug hændelsens standard · {behavior}",
          "useInheritedWithValue": "Brug nedarvet adfærd · {behavior} fra {source}",
          "fromSource": "{behavior} fra {source}",
          "effective": "Effektiv: {behavior}",
          "sourceLabel": "Kilde: {source}",
          "behavior": {
            "inherit": "Nedarvet adfærd",
            "device_default": "Enhedens standardtilstand",
            "info": "Info",
            "warning": "Advarsel",
            "critical": "Kritisk",
            "emergency": "Nødsituation",
            "rule_severity": "Reglens alvorlighed"
          },
          "source": {
            "runtime_override": "Tilsidesættelse af forhåndsvisning",
            "device_override": "Tilsidesættelse for enhed",
            "language_override": "Tilsidesættelse for sprog",
            "event_default": "Hændelsens standard",
            "rule_severity": "Sensoradvarselsregel",
            "safe_fallback": "Sikker reserve",
            "invalid_fallback": "Ugyldig reserve",
            "languageOverrideNamed": "Tilsidesættelse for sproget {language}",
            "deviceOverrideNamed": "Tilsidesættelse for enheden {device}"
          },
          "receipts": {
            "title": "Bekræftelse af modtagelse i Companion",
            "description": "Bed Home Assistant Companion-appen om at bekræfte, at denne underretning nåede mobilenheden. Ikke-understøttede mål vises stadig kun som accepteret af Home Assistant.",
            "inherit": "Brug indstillinger for enhed og historik",
            "request": "Anmod om bekræftelse af modtagelse",
            "disabled": "Anmod ikke om kvitteringer"
          },
          "modeSeverityInheritance": "For Alarm udløst og Påmindelse om fortsat udløst bruger Arv den alvorlighed for den tilkoblede tilstand, der blev registreret, da hændelsen startede. Et udtrykkeligt valg i Meddelelseseditor har forrang; at vælge Enhedens standard udtrykkeligt omgår alvorligheden for tilstanden."
        },
        "testFailed": "Testunderretningen kunne ikke sendes.",
        "rubise": {
          "deviceDeliveryNote": "Denne telefon bruger RUBISE-appen. Titel, tekst og knapetiketter vises præcis, som du skriver dem. Alvorlighedsgraden vælger kun mellem kritisk og nødsituation; lyd, vibration og tilsidesættelse af lydstyrke gælder kun for telefoner med Companion-appen.",
          "companionBehavior": "Følger den valgte adfærd: lyd, vibration, notifikationskanal og tilsidesættelse af lydstyrke, hvor enheden tillader det.",
          "appBehavior": "Viser din titel, tekst og dine knapper. Alarm-, SOS- og tvangsnotifikationer bruger altid alarmkanalen, alvorlighedsgraden vælger mellem kritisk og nødsituation, og tvang forbliver lydløs. Telefonens egne notifikationsindstillinger kan gøre notifikationer mere diskrete.",
          "lengthHint": "Ved afsendelse via skyen viser telefoner med RUBISE-appen op til 128 bytes titel og 512 bytes tekst.",
          "actionLengthHint": "Ved afsendelse via skyen viser telefoner med RUBISE-appen op til 40 tegn pr. knapetiket.",
          "titleCut": "Denne titel er længere end 128 bytes og bliver forkortet ved afsendelse via skyen.",
          "bodyCut": "Denne tekst er længere end 512 bytes og bliver forkortet ved afsendelse via skyen.",
          "speechNote": "Oplæste notifikationer, der ikke må sige navne, bruger kun din tekst, hvis den ikke indeholder pladsholdere for person, sensor eller zone. Ellers bruger de standardformuleringen.",
          "lockScreenNote": "Hvis en telefon skjuler notifikationsdetaljer på låseskærmen, viser RUBISE-appen sin generelle tekst dér i stedet for denne meddelelse.",
          "previewTitle": "Forhåndsvisning af RUBISE-appen: {{device}}",
          "previewSeverity": "Vises som: {{severity}}",
          "severity": {
            "emergency": "Nødsituation (alarmkanal)",
            "critical": "Kritisk (alarmkanal)",
            "high": "Høj prioritet",
            "app_default": "Appens standard"
          }
        },
        "textFallback": "Uden sin egen tekst bruger denne hændelse din tekst til \"{{event}}\"."
      },
      "messageEvents": {
        "alarmTriggered": "Alarm udløst",
        "alarmDisarmed": "Alarm frakoblet",
        "alarmArmed": "Alarm tilkoblet",
        "alarmArmedHome": "Tilkobl hjemme",
        "alarmArmedAway": "Tilkobl ude",
        "alarmArmedNight": "Tilkobl nat",
        "alarmArmedVacation": "Tilkobl ferie",
        "alarmArmedCustomBypass": "Tilkobl med brugerdefineret omgåelse",
        "alarmPending": "Alarm afventer",
        "entryDelay": "Indgangsforsinkelse",
        "exitDelay": "Udgangsforsinkelse",
        "invalidPin": "Ugyldig PIN",
        "failedPin": "Mislykket PIN",
        "pinLockout": "PIN-udelukkelse",
        "lockedOut": "Systemudelukkelse",
        "sensorAlert": "Sensoradvarsel",
        "zoneAlert": "Zoneadvarsel",
        "sosIncidentCreated": "SOS-hændelse oprettet",
        "sosIncidentCleared": "SOS-hændelse afsluttet",
        "duressIncidentCreated": "Tvangshændelse oprettet",
        "duressIncidentCleared": "Tvangshændelse afsluttet",
        "sosTriggered": "SOS / Tvang udløst",
        "reminderAlarmActive": "Påmindelse om fortsat aktiv alarm",
        "alarmStillActive": "Alarm stadig aktiv",
        "reminderSensorOpen": "Påmindelse om sensor stadig åben",
        "sensorAnomaly": "Sensoranomali",
        "rfBridgeSensorEvent": "Sensorhændelse fra RF Bridge",
        "rfBridgeWarning": "Advarsel fra RF Bridge",
        "esphomePanelCommandResult": "Kommandoresultat fra ESPHome-panel",
        "vacationScheduleRun": "Kørsel af ferieplan",
        "alarmSchedulerRun": "Kørsel af alarmplan",
        "actionScheduleRun": "Kørsel af handlingsplan",
        "alarmEscalation": "Alarmeskalering",
        "sosEscalation": "SOS-eskalering",
        "duressEscalation": "Tvangseskalering",
        "alarmTriggeredActionable": "Alarm udløst med handlinger",
        "sosIncidentCreatedActionable": "SOS-hændelse oprettet med handlinger",
        "duressIncidentCreatedActionable": "Tvangshændelse oprettet med handlinger",
        "notificationActionResult": "Resultat af underretningshandling",
        "alarmActionDisarmAccepted": "Frakobling af alarm accepteret",
        "alarmActionDisarmRejected": "Frakobling af alarm afvist",
        "sosActionClearAccepted": "Afslutning af SOS accepteret",
        "sosActionClearRejected": "Afslutning af SOS afvist",
        "sosActionAcknowledgeAccepted": "Kvittering af SOS accepteret",
        "sosActionAcknowledgeRejected": "Kvittering af SOS afvist",
        "notificationActionExpired": "Underretningshandling udløbet",
        "notificationActionNoLongerApplies": "Underretningshandling gælder ikke længere",
        "alarmStillTriggeredReminder": "Påmindelse om fortsat udløst alarm",
        "alarmStillTriggeredReminderActionable": "Påmindelse om fortsat udløst alarm med handlinger",
        "sosStillActiveReminder": "Påmindelse om fortsat aktiv SOS",
        "sosStillActiveReminderActionable": "Påmindelse om fortsat aktiv SOS med handlinger",
        "duressStillActiveReminder": "Påmindelse om fortsat aktiv tvang",
        "duressStillActiveReminderActionable": "Påmindelse om fortsat aktiv tvang med handlinger",
        "entryDelayStarted": "Indgangsforsinkelse startet",
        "entryDelayStartedActionable": "Indgangsforsinkelse startet med handlinger",
        "entryDelayActionDisarmAccepted": "Frakobling under indgangsforsinkelse accepteret",
        "entryDelayActionDisarmRejected": "Frakobling under indgangsforsinkelse afvist",
        "phoneDepartureQuickArmPrompt": "Prompt om Hurtigtilkobling ved telefonafgang",
        "smartArmConfirmation": "Bekræftelse af smart tilkobling",
        "phoneDepartureArmSuccess": "Tilkobling ved telefonafgang lykkedes",
        "phoneDepartureArmBlocked": "Tilkobling ved telefonafgang blokeret",
        "phoneDepartureArmFailed": "Tilkobling ved telefonafgang mislykkedes",
        "phoneDepartureArmSkipped": "Tilkobling ved telefonafgang sprunget over",
        "armRequestAlreadyArmed": "Anmodning om tilkobling, allerede tilkoblet",
        "sensorTamper": "Sensorsabotage",
        "sensorOffline": "Sensor offline",
        "sensorBatteryLow": "Sensorbatteri lavt",
        "alarmActionSilenceAccepted": "Dæmpning af sirene accepteret",
        "alarmActionSilenceRejected": "Dæmpning af sirene afvist",
        "armedWithOpenSensors": "Tilkoblet med åbne sensorer",
        "userAbsenceStarted": "Fravær startet",
        "userAbsenceEnded": "Fravær afsluttet",
        "tagUsed": "Tag brugt"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Sendes, når alarmen går i udløst tilstand.",
        "alarm_disarmed": "Sendes, når alarmen frakobles.",
        "alarm_armed": "Sendes, når alarmen tilkobles.",
        "alarm_armed_home": "Sendes, når tilstanden Hjemme tilkobles.",
        "alarm_armed_away": "Sendes, når tilstanden Ude tilkobles.",
        "alarm_armed_night": "Sendes, når tilstanden Nat tilkobles.",
        "alarm_armed_vacation": "Sendes, når tilstanden Ferie tilkobles.",
        "alarm_armed_custom_bypass": "Sendes, når tilstanden Brugerdefineret omgåelse tilkobles.",
        "alarm_pending": "Sendes under indgangs- eller udgangsforsinkelse.",
        "entry_delay": "Sendes, når indgangsforsinkelsen starter.",
        "exit_delay": "Sendes, når udgangsforsinkelsen starter.",
        "invalid_pin": "Sendes, når der indtastes en ugyldig PIN.",
        "failed_pin": "Sendes, når et PIN-forsøg mislykkes.",
        "pin_lockout": "Sendes, når PIN-udelukkelse er aktiv.",
        "locked_out": "Sendes, når systemet er udelukket.",
        "sensor_alert": "Sendes, når en Sensoradvarselsregel udløses.",
        "zone_alert": "Sendes, når en Zoneadvarselsregel udløses.",
        "sos_incident_created": "Sendes, når en SOS-nødhændelse oprettes.",
        "sos_incident_cleared": "Sendes, når en SOS-hændelse afsluttes.",
        "duress_incident_created": "Sendes, når en tvangs-PIN eller en tvangskilde bruges.",
        "duress_incident_cleared": "Sendes, når en tvangshændelse afsluttes.",
        "sos_triggered": "Sendes, når SOS eller tvang udløses.",
        "reminder_alarm_active": "Sendes, når alarmen stadig er aktiv, og påmindelser er aktiveret.",
        "alarm_still_active": "Sendes, mens alarmen forbliver aktiv.",
        "reminder_sensor_open": "Sendes, når en overvåget sensor forbliver åben.",
        "sensor_anomaly": "Sendes, når RUBISE rapporterer en sensoranomali.",
        "rf_bridge_sensor_event": "Sendes til underretninger om sensoraktivitet i RF Bridge.",
        "rf_bridge_warning": "Sendes til advarselsunderretninger fra RF Bridge.",
        "esphome_panel_command_result": "Sendes, når en kommando fra et ESPHome-panel rapporterer et resultat.",
        "vacation_schedule_run": "Sendes, når en ferieplan kører.",
        "alarm_scheduler_run": "Sendes, når en alarmplan kører.",
        "action_schedule_run": "Sendes, når en handlingsplan kører.",
        "alarm_escalation": "Sendes, når alarmeskaleringen udløses, efter at alarmen er forblevet udløst.",
        "sos_escalation": "Sendes, når SOS-eskaleringen udløses, efter at en hændelse er forblevet aktiv.",
        "duress_escalation": "Sendes, når tvangseskaleringen udløses, efter at en tvangshændelse er forblevet aktiv.",
        "alarm_triggered_actionable": "Sendes, når alarmen går i udløst tilstand, og handlingsknapper er aktiveret.",
        "sos_incident_created_actionable": "Sendes, når en SOS-nødhændelse oprettes, og handlingsknapper er aktiveret.",
        "duress_incident_created_actionable": "Sendes, når en tvangshændelse oprettes, og handlingsknapper er aktiveret.",
        "notification_action_result": "Sendes, efter en underretningshandling er accepteret eller afvist.",
        "alarm_action_disarm_accepted": "Sendes til den handlende enhed, når frakobling fra en underretning lykkes.",
        "alarm_action_disarm_rejected": "Sendes til den handlende enhed, når frakobling fra en underretning afvises.",
        "sos_action_clear_accepted": "Sendes til den handlende enhed, når afslutning af SOS lykkes.",
        "sos_action_clear_rejected": "Sendes til den handlende enhed, når afslutning af SOS afvises.",
        "sos_action_acknowledge_accepted": "Sendes til den handlende enhed, når kvittering af SOS lykkes.",
        "sos_action_acknowledge_rejected": "Sendes til den handlende enhed, når kvittering af SOS afvises.",
        "notification_action_expired": "Sendes, når en underretningshandling uden PIN er udløbet.",
        "notification_action_no_longer_applies": "Sendes, når en underretningshandling ikke længere passer til den nuværende alarm- eller hændelsestilstand.",
        "alarm_still_triggered_reminder": "Sendes, når alarmen forbliver udløst, og påmindelsesunderretninger er aktiveret.",
        "alarm_still_triggered_reminder_actionable": "Sendes, når alarmen forbliver udløst, og påmindelsesunderretninger indeholder handlingsknapper.",
        "sos_still_active_reminder": "Sendes, når en SOS-hændelse forbliver aktiv, og påmindelsesunderretninger er aktiveret.",
        "sos_still_active_reminder_actionable": "Sendes, når en SOS-hændelse forbliver aktiv, og påmindelsesunderretninger indeholder handlingsknapper.",
        "duress_still_active_reminder": "Sendes, når en tvangshændelse forbliver aktiv, og påmindelsesunderretninger er aktiveret.",
        "duress_still_active_reminder_actionable": "Sendes, når en tvangshændelse forbliver aktiv, og påmindelsesunderretninger indeholder handlingsknapper.",
        "entry_delay_started": "Sendes, når en beskyttet sensor starter indgangsforsinkelsen, før alarmen udløses fuldt ud.",
        "entry_delay_started_actionable": "Sendes, når indgangsforsinkelsen starter, og handlingsknapper er aktiveret.",
        "entry_delay_action_disarm_accepted": "Sendes til den handlende enhed, når frakobling under indgangsforsinkelse lykkes.",
        "entry_delay_action_disarm_rejected": "Sendes til den handlende enhed, når frakobling under indgangsforsinkelse afvises.",
        "phone_departure_quick_arm_prompt": "Sendes til den konfigurerede afgangsenhed, når en profil beder om godkendelse af Hurtigtilkobling.",
        "smart_arm_confirmation": "Sendes til telefoner, der kan tilkoble, når en smart tilkoblingsudløser kræver bekræftelse.",
        "phone_departure_arm_success": "Sendes, når en anmodning om tilkobling ved telefonafgang lykkes.",
        "phone_departure_arm_blocked": "Sendes, når en anmodning om tilkobling ved telefonafgang blokeres, for eksempel når alarmen allerede er tilkoblet.",
        "phone_departure_arm_failed": "Sendes, når en anmodning om tilkobling ved telefonafgang ikke består den normale validering.",
        "phone_departure_arm_skipped": "Sendes, når en profil for telefonafgang bevidst springer tilkobling eller prompt over.",
        "arm_request_already_armed": "Sendes, når en anmodning om tilkobling afvises, fordi alarmen allerede er tilkoblet.",
        "sensor_tamper": "Sendes, når en MQTT-sensor rapporterer sabotage.",
        "sensor_battery_low": "Sendes, når en MQTT-sensor rapporterer lavt batteri.",
        "sensor_offline": "Sendes, når en MQTT-sensor rapporterer offline eller holder op med at sende meddelelser i længere tid end sin overvågningstid.",
        "alarm_action_silence_accepted": "Sendes til den handlende enhed, når dæmpning af sirenen fra en underretning lykkes.",
        "alarm_action_silence_rejected": "Sendes til den handlende enhed, når dæmpning af sirenen fra en underretning mislykkes.",
        "armed_with_open_sensors": "Sendes, når alarmen tilkobles, mens en dør, et vindue eller en kontakt stadig er åben.",
        "user_absence_started": "Sendes til den fraværende persons egne telefoner, når vedkommendes fravær starter, eller sluttidspunktet ændres. Pladsholderen for »indtil«-teksten læses som »indtil« plus sluttidspunktet eller »indtil nogen afslutter dit fravær«.",
        "user_absence_ended": "Sendes til personens egne telefoner, når vedkommendes fravær slutter eller udløber.",
        "tag_used": "Sendes til administratorer, når nogen bruger et tag, der er indstillet til at give dem besked."
      },
      "actionable": {
        "title": "Med handlinger",
        "description": "Tilføj valgfrie knapper i mobilunderretninger til alarm- og SOS/Tvang-hændelser. Eksisterende underretninger forbliver uændrede, mens dette er deaktiveret.",
        "defaultOff": "Deaktiveret som standard. Aktivér kun dette for betroede mobilappenheder. PIN-beskyttede handlinger forbliver gyldige og kontrolleres mod den nuværende alarm- eller SOS-tilstand, når der trykkes på dem.",
        "enable": "Aktivér underretninger med handlinger",
        "enableHelp": "Lader RUBISE vedhæfte sikre handlingsknapper til udvalgte mobilunderretninger.",
        "openUri": "Åbn RUBISE-URI",
        "openUriHelp": "URI, der bruges af handlingen Åbn RUBISE, for eksempel /lovelace eller en dashboardsti.",
        "openRubise": "Vis handlingen Åbn RUBISE",
        "requireUnlock": "Kræv oplåsning af enheden, når det understøttes",
        "expiration": "Maksimal alder for handling (sekunder)",
        "expirationHelp": "Brug 0 for ingen tidsgrænse eller 60 til 604800 sekunder. Knappen forbliver til engangsbrug og virker kun, så længe den samme hændelse, alarmtilstand, enhedstildeling og brugertilladelse stadig gælder.",
        "display": {
          "title": "Visning af underretninger med handlinger",
          "description": "Styrer, hvordan alarm- og SOS-underretninger med handlinger vises på mobilenheder. Tilstande med erstatning påvirker kun den synlige underretning; de tilbagekalder ikke ældre PIN-beskyttede handlinger.",
          "mode": "Visningstilstand for underretninger med handlinger",
          "compatibility": "Kompatibilitetstilstand",
          "compatibilityDescription": "Behold den nuværende underretningsadfærd. Bedste kompatibilitet og standarden for eksisterende systemer.",
          "replace_per_incident": "Erstat pr. hændelse",
          "replace_per_incidentDescription": "Brug én synlig underretning med handlinger pr. alarm- eller SOS-hændelse. Opdateringer om indgangsforsinkelse, udløsning, påmindelse og eskalering erstatter den forrige hændelsesunderretning i understøttede mobilapps.",
          "clear_then_replace": "Ryd, og erstat derefter",
          "clear_then_replaceDescription": "Ryd den forrige synlige hændelsesunderretning, før den opdaterede sendes. Brug kun, hvis Erstat pr. hændelse ikke er pålidelig på din Android-enhed.",
          "warning": "Dette påvirker kun præsentationen af underretninger. PIN-beskyttede handlinger fra ældre underretninger kræver stadig en gyldig PIN og vurderes mod den nuværende alarm- eller SOS-tilstand."
        },
        "alarm": {
          "title": "Handlinger ved udløst alarm",
          "description": "Tilføjer sikre handlinger til underretninger om udløst alarm. Frakobling spørger altid om en PIN og går gennem det normale alarmforløb.",
          "enable": "Aktivér alarmhandlinger",
          "enableHelp": "Vedhæft handlinger til underretninger om udløst alarm.",
          "disarmWithPin": "Vis Frakobl med PIN",
          "pinSafety": "Frakobling fra en underretning omgår aldrig PIN-validering eller udelukkelse. PIN-beskyttede handlinger kan stadig bruges fra ældre underretninger, men de kører altid mod den nuværende alarmtilstand.",
          "reminderActions": "Vis handlinger i alarmpåmindelser",
          "silenceSiren": "Dæmp sirene (alarmen forbliver udløst; alle RUBISE-paneler bliver stille, og automatiseringer får en hændelse)",
          "falseAlarm": "Markér falsk alarm (frakobler og registrerer hændelsen som en falsk alarm)"
        },
        "sos": {
          "title": "SOS- / Tvangshandlinger",
          "description": "Tilføjer handlingerne Kvittér, Afslut og Åbn til SOS-/Tvangsunderretninger. Afslutning forbliver beskyttet af den konfigurerede politik.",
          "enable": "Aktivér SOS- / Tvangshandlinger",
          "enableHelp": "Vedhæft handlinger til underretninger om SOS-/Tvangshændelser.",
          "acknowledge": "Vis handlingen Kvittér",
          "acknowledgePolicy": "Politik for kvittering",
          "acknowledgePolicyHelp": "Vælg, om kvittering fra en underretning kræver en administrator-PIN.",
          "clear": "Vis handlingen Afslut",
          "clearPolicy": "Politik for afslutning",
          "clearPolicyHelp": "Vælg, hvordan en underretning må afslutte en aktiv hændelse.",
          "trustedDevices": "Betroede enheder til afslutning",
          "trustedDevicesHelp": "Kun udvalgte mobilenheder kan afslutte uden en administrator-PIN. Brug dette sparsomt.",
          "noMobileDevices": "Ingen underretningsenheder med mobilapp er konfigureret.",
          "safety": "Stille tvang forbliver rolig på almindelige flader. SOS-handlinger med administrator-PIN forbliver varige og gælder den nuværende hændelse; betroede handlinger uden PIN forbliver afgrænset til deres oprindelige hændelse.",
          "reminderActions": "Vis handlinger i SOS- / Tvangspåmindelser"
        },
        "policies": {
          "no_pin": "Ingen PIN",
          "admin_pin": "Administrator-PIN påkrævet",
          "trusted_device_no_pin": "Betroet enhed, ingen PIN",
          "disabled": "Deaktiveret"
        },
        "confirmations": {
          "title": "Bekræftelser af handlingsresultater",
          "description": "Når en underretningshandling er behandlet, kan RUBISE sende en bekræftelse efter bedste evne tilbage til den enhed, der trykkede på den.",
          "enable": "Aktivér bekræftelser af handlingsresultater",
          "enableHelp": "Bekræftelser sendes kun til den handlende enhed og indeholder aldrig den indsendte PIN-tekst.",
          "accepted": "Send bekræftelser af accepterede",
          "rejected": "Send bekræftelser af afviste",
          "expired": "Send bekræftelser af udløbne eller ikke længere gældende",
          "silentDuressStyle": "Stil for bekræftelse ved stille tvang",
          "silentDuressStyleHelp": "Vælg, hvor mange detaljer der skal sendes, når en handling ved stille tvang lykkes.",
          "bestEffort": "Levering af bekræftelser sker efter bedste evne. Den fortryder aldrig en gennemført handling, hvis bekræftelsesunderretningen mislykkes.",
          "styles": {
            "none": "Ingen bekræftelse",
            "generic": "Generisk bekræftelse",
            "full": "Fulde nødoplysninger"
          }
        },
        "entryDelay": {
          "title": "Handlinger ved indgangsforsinkelse",
          "description": "Tilføjer sikre handlinger til advarsler om indgangsforsinkelse før alarmen. De sendes, før alarmen udløses fuldt ud.",
          "enable": "Aktivér handlinger ved indgangsforsinkelse",
          "enableHelp": "Vedhæft handlinger til advarselsunderretninger om indgangsforsinkelse.",
          "disarmWithPin": "Vis Frakobl med PIN",
          "pinSafety": "Frakobling under indgangsforsinkelse spørger altid om en PIN og bruger det normale alarmforløb. Ældre PIN-handlinger accepteres kun, når den nuværende tilstand og PIN-valideringen tillader det."
        },
        "secureDevice": {
          "unassigned": "Ikke tildelt",
          "profiles": {
            "personal": "Personlig",
            "notification_only": "Kun underretninger",
            "shared_alarm_interface": "Alarmpanel"
          },
          "notConfigured": "PIN eller kun underretning",
          "openCredentialManager": "Administrer enhedstildelinger",
          "title": "Godkendelse af beskyttede handlinger",
          "globalPolicy": "Global politik for beskyttede handlinger",
          "policies": {
            "secure_device_with_pin_fallback": "Sikker enhed med PIN som reserve",
            "rubise_pin": "RUBISE-PIN",
            "secure_device": "Godkendelse på sikker enhed"
          },
          "policyHelp": {
            "rubise_pin": "Behold det eksisterende RUBISE-PIN-forløb i selve underretningen.",
            "secure_device": "Tilbyd kun en engangsknap til sikker godkendelse til klare, tildelte personlige enheder.",
            "secure_device_with_pin_fallback": "Foretræk godkendelse på sikker enhed; generér det eksisterende PIN-forløb, når funktion eller parathed ikke er tilgængelig."
          },
          "sosUnchanged": "Kvittering og afslutning af SOS fortsætter med at bruge deres eksisterende PIN- eller udtrykkelige politik for betroede enheder.",
          "description": "Vælg standarden for hele systemet for alarmhandlinger. Enhedstildeling, brugsprofil, funktion og tilsidesættelser pr. handling administreres i Legitimationsstyring.",
          "configured": "Sikker godkendelse konfigureret"
        }
      },
      "rulesPanel": {
        "title": "Underretningsregler",
        "description": "Vælg, hvem der modtager underretninger om alarm, SOS, sensorer og systemhændelser. Konfigurer gentagne påmindelser om uløste hændelser.",
        "eventRouting": "Hændelsesrouting",
        "repeatPolicies": "Politikker for gentagelse / påmindelse",
        "reminderPolicy": "Politik for påmindelse om fortsat udløsning",
        "reminderPolicyDescription": "Send opfølgende underretninger, når en alarm- eller SOS-tilstand stadig er uløst.",
        "remindersAreFollowUps": "Påmindelser er ikke nye alarmhændelser. De er opfølgende underretninger om uløste alarm- eller SOS-tilstande.",
        "diagnostics": "Regeldiagnostik",
        "diagnosticsDescription": "Hurtige optællinger for den nuværende routingkonfiguration.",
        "routingCount": "{count} hændelsesruter",
        "enabledDevicesCount": "{count} aktiverede enheder",
        "followsRule": "Følger »{rule}«, indtil du ændrer det.",
        "phoneChoices": "På folks telefoner",
        "safetyLocked": "Sikkerhedsadvarsel: altid aktiv. En telefon kan kun stoppe alle advarsler.",
        "alwaysOn": "Altid aktiv (folk kan ikke slå den fra)",
        "whoCanTurnOn": "Hvem der ellers kan slå den til",
        "optIn": {
          "anyone": "Alle",
          "admins": "Kun administratorer",
          "none": "Ingen"
        },
        "ringThrough": "Advar gennem Lydløs og Forstyr ikke",
        "ringThroughHelp": "Kommer igennem telefonens Lydløs og Forstyr ikke. Hver RUBISE-telefon følger stadig sin egen indstilling: vibration forbliver vibration."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Påmindelse om aktivitet ved fortsat udløsning",
          "description": "Send en påmindelse efter ventetiden, mens alarmen forbliver udløst."
        },
        "activityGateDescription": "Aktivitetsstyret tilstand venter på ny sensoraktivitet efter ventetiden. Timertilstand sender, når ventetiden udløber, mens alarmen forbliver udløst. Brug Eskalering til at underrette ekstra mål eller udløse automatiseringer.",
        "requireNewSensorEvent": "Kræv ny sensoraktivitet",
        "requireNewSensorEventDescription": "Når det er aktiveret, sendes påmindelser kun efter ny sensoraktivitet efter ventetiden. Slå dette fra for at sende timerbaserede påmindelser, mens alarmen forbliver udløst.",
        "useWatchdogDelay": "Brug udløsningstimeout som ventetid",
        "useWatchdogDelayDescription": "Brug udløsningstimeouten for den tilkoblede tilstand som ventetid for aktivitetspåmindelsen.",
        "customDelay": "Ventetid for aktivitetspåmindelse",
        "customDelayDescription": "Ny sensoraktivitet skal ske efter, at denne tid er gået siden alarmen udløstes eller siden den forrige aktivitetspåmindelse.",
        "actionableReminder": "Påmindelser med handlinger",
        "actionableReminderDescription": "Når underretninger med handlinger er aktiveret, kan påmindelser indeholde understøttede handlinger. Selve påmindelsen styres stadig af denne fane.",
        "actionableReminderActive": "Påmindelsesunderretninger indeholder friske handlingsknapper, når de sendes til understøttede mobilenheder."
      },
      "individualDevices": "Enkelte enheder",
      "history": {
        "title": "Historik",
        "heading": "Underretningshistorik",
        "description": "Seneste forsøg på levering af underretninger fra RUBISE Home Alarm. Poster opbevares i op til 7 dage og ryddes automatisk.",
        "retention": "Opbevaring",
        "retentionDays": "{days} dag(e)",
        "retentionHelp": "Underretningshistorikken er kortvarig historik til fejlfinding af levering, ikke permanent lagring af hændelser.",
        "storeMessagePreview": "Gem forhåndsvisning af underretningsmeddelelser i historikken",
        "storeMessagePreviewWarning": "Forhåndsvisninger af meddelelser kan indeholde oplysninger om alarm og husstand. Lad dette være deaktiveret, medmindre du har brug for fejlfinding af levering.",
        "retry": "Prøv igen",
        "clearHistory": "Ryd underretningshistorik",
        "clearHistoryConfirm": "Rydde underretningshistorikken? Alarmhistorik, SOS-historik, hændelser og underretningsindstillinger berøres ikke.",
        "clearHistoryDone": "Underretningshistorik ryddet.",
        "clearHistoryFailed": "Underretningshistorikken kunne ikke ryddes.",
        "settingsSaved": "Indstillinger for underretningshistorik gemt.",
        "settingsFailed": "Indstillingerne for underretningshistorik kunne ikke gemmes.",
        "last24Hours": "Seneste 24 timer",
        "last2Days": "Seneste 2 dage",
        "last3Days": "Seneste 3 dage",
        "last7Days": "Seneste 7 dage",
        "customRange": "Brugerdefineret interval",
        "timeRange": "Tidsinterval",
        "destinationDevice": "Destinationsenhed",
        "destinationGroup": "Destinationsgruppe",
        "result": "Resultat",
        "categoryFilter": "Kategori",
        "allDevices": "Alle enheder",
        "allGroups": "Alle grupper",
        "allResults": "Alle resultater",
        "allCategories": "Alle kategorier",
        "clearFilters": "Ryd filtre",
        "loadMore": "Indlæs flere",
        "noRecords": "Ingen forsøg på underretning i dette tidsinterval. Send en testunderretning, eller vent på den næste RUBISE-hændelse.",
        "noMatches": "Ingen underretninger matcher disse filtre.",
        "historyUnavailable": "Underretningshistorikken er midlertidigt utilgængelig. RUBISE kan stadig sende underretninger normalt.",
        "unknownDestination": "Ukendt destination",
        "viaGroup": "via {group}",
        "viewDetails": "Vis",
        "directDevice": "Direkte enhed",
        "defaultSeverity": "Enhedens standard",
        "detailTitle": "Underretning {status}",
        "messagePreview": "Forhåndsvisning af meddelelse",
        "column": {
          "time": "Tidspunkt",
          "result": "Resultat",
          "destination": "Destination",
          "reason": "Årsag",
          "category": "Kategori",
          "delivery": "Levering",
          "details": "Detaljer"
        },
        "status": {
          "accepted": "Accepteret",
          "failed": "Mislykkedes",
          "skipped": "Sprunget over",
          "pending": "Afventer",
          "interrupted": "Afbrudt"
        },
        "resultHelp": {
          "accepted": "Home Assistant accepterede anmodningen til underretningstjenesten.",
          "failed": "RUBISE kunne ikke indsende underretningsanmodningen med succes.",
          "skipped": "RUBISE indsendte bevidst ikke denne underretning.",
          "pending": "Underretningsanmodningen har endnu ikke nået et endeligt resultat.",
          "interrupted": "RUBISE blev genstartet eller genindlæst, før det endelige resultat var kendt."
        },
        "category": {
          "alarm_lifecycle": "Alarmens livscyklus",
          "actionable_alarm": "Alarm med handlinger",
          "sos_duress": "SOS / Tvang",
          "sensor_alerts": "Sensoradvarsler",
          "temporary_access": "Midlertidig adgang",
          "phone_departure": "Tilkobling ved telefonafgang",
          "system": "System",
          "test": "Test"
        },
        "detail": {
          "result": "Resultat",
          "time": "Tidspunkt",
          "destination": "Destination",
          "originalRoute": "Oprindelig rute",
          "category": "Kategori",
          "reason": "Årsag",
          "severity": "Alvorlighed",
          "deliveryBehavior": "Leveringsadfærd",
          "language": "Sprog",
          "actionable": "Med handlinger",
          "availableActions": "Tilgængelige handlinger",
          "sourceEvent": "Kildehændelse",
          "failureReason": "Årsag til fejl",
          "messagePreview": "Forhåndsvisning af meddelelse",
          "sendAttemptedAt": "Afsendelsesforsøg",
          "haAcceptedAt": "Home Assistant accepterede",
          "deviceDelivery": "Bekræftelse af levering til enheden",
          "receipt": "Companion-kvittering",
          "interaction": "Interaktion",
          "deliveryResolutionSource": "Afgjort ud fra",
          "effectiveNotificationMode": "Effektiv enhedstilstand",
          "alarmMode": "Øjebliksbillede af tilkoblet tilstand",
          "modeNotificationSeverity": "Underretningsalvorlighed for tilstand",
          "effectiveDeliveryBehavior": "Effektiv leveringsadfærd",
          "messageEditorScope": "Omfang i Meddelelseseditor",
          "requestedDeliveryBehavior": "Anmodet leveringsadfærd",
          "authorizationMethod": "Godkendelsesmetode",
          "assignedUser": "Tildelt bruger",
          "authorizationResult": "Godkendelsesresultat",
          "authorizationReason": "Årsag til godkendelse"
        },
        "reason": {
          "alarmTriggered": "Alarm udløst af {sensor_name}",
          "entryDelay": "Indgangsforsinkelse startet for {sensor_name}",
          "stillTriggeredActivity": "Alarmen har været udløst i {minutes} minut(ter)",
          "alarmEscalation": "Alarmeskalering for uløst udløst alarm",
          "sos": "Underretning om SOS- / Tvangshændelse",
          "sensorAlert": "Sensoradvarselsregel {rule_name}",
          "temporaryAccess": "Underretning om midlertidig adgang for {user_name}",
          "locationAutoArm": "Underretning om tilkobling ved telefonafgang for {profile_name}",
          "test": "Testunderretning",
          "system": "Systemunderretning"
        },
        "sentAt": "Sendt til Home Assistant kl. {time}",
        "acceptedAt": "Home Assistant accepterede kl. {time}",
        "notSent": "Ikke sendt",
        "notAccepted": "Endnu ikke accepteret",
        "deviceDelivery": {
          "not_available": "Ingen kvittering for levering til enheden er tilgængelig for dette mål. Home Assistant accepterede anmodningen, men RUBISE kan ikke bevise, at telefonen viste den.",
          "not_confirmed": "Ikke bekræftet af enheden.",
          "confirmed": "Bekræftet af enheden.",
          "failed": "Levering til enheden mislykkedes."
        },
        "receiptThreshold": "Timeout for modtagelse (minutter)",
        "receiptThresholdHelp": "Efter dette tidspunkt vises en accepteret mobilunderretning uden Companion-kvittering som ingen kvittering observeret. Tilladt interval: 5–60 minutter.",
        "receiptUntil": "venter indtil {time}",
        "receiptState": {
          "not_requested": "Kvittering ikke anmodet.",
          "awaiting_receipt": "Afventer Companion-kvittering.",
          "receipt_confirmed": "Companion-kvittering bekræftet.",
          "receipt_confirmed_late": "Companion-kvittering bekræftet efter timeouten.",
          "receipt_event_unmatched": "Companion-kvitteringshændelse set, men ikke matchet.",
          "no_receipt_observed": "Ingen Companion-kvittering observeret.",
          "unsupported": "Sporing af kvitteringer understøttes ikke for dette mål."
        },
        "receiptMatch": {
          "device_alias": "matchet enhed",
          "no_device_id": "matchet uden enheds-ID",
          "token_only": "matchet via kvitteringstoken",
          "fallback_correlation": "matchet via underretningens metadata",
          "fallback_content": "matchet via underretningens indhold",
          "fallback_message": "matchet via underretningens meddelelse"
        },
        "receiptDiagnosticsTitle": "Den seneste Companion-kvitteringshændelse kunne ikke matches.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "Telefonen udsendte en kvitteringshændelse, men RUBISE kunne ikke matche den med én underretningspost.",
          "unmatched_cleared_event": "Telefonen udsendte en hændelse om, at underretningen blev ryddet, men RUBISE kunne ikke matche den med én underretningspost.",
          "ambiguous_tokenless_receipt": "Kvitteringshændelsen indeholdt ikke et leveringstoken og matchede mere end én afventende underretning.",
          "receipt_not_requested": "Hændelsen matchede en underretning, der ikke anmodede om en Companion-kvittering."
        },
        "interactionState": {
          "none": "Ingen underretningshandling brugt.",
          "action_used": "Underretningshandling brugt.",
          "notification_cleared": "Underretning ryddet."
        },
        "deliveryBehavior": {
          "device_default": "Enhedens standard",
          "info": "Info",
          "warning": "Advarsel",
          "critical": "Kritisk",
          "emergency": "Nødsituation",
          "rule_severity": "Reglens alvorlighed"
        },
        "notificationMode": {
          "silent": "Lydløs",
          "vibrate": "Vibration",
          "sound": "Lyd"
        },
        "messageEditorScope": {
          "device": "Enhed",
          "language": "Sprog",
          "event": "Hændelse"
        },
        "resolutionSource": {
          "device_default": "Underretningsenhedens standard",
          "message_editor_rule_severity": "Reglens alvorlighed i Meddelelseseditor",
          "fallback_device_default": "Sikker reserve for enhedsstandard",
          "message_editor_language": "Tilsidesættelse for sprog i Meddelelseseditor",
          "arm_mode": "Øjebliksbillede af hændelse i tilkoblet tilstand",
          "message_editor_device_default": "Udtrykkelig enhedsstandard i Meddelelseseditor",
          "arm_mode_device_default": "Standardpolitik for enhed i tilkoblet tilstand",
          "message_editor_event": "Tilsidesættelse for hændelse i Meddelelseseditor",
          "message_editor_device": "Tilsidesættelse for enhed i Meddelelseseditor"
        },
        "authorizationResults": {
          "accepted": "Accepteret",
          "rejected": "Afvist"
        },
        "authorizationMethods": {
          "trusted_device": "Udtrykkeligt betroet enhed",
          "rubise_pin": "RUBISE-PIN",
          "secure_device": "Sikker godkendelse på enheden"
        }
      },
      "compatibility": {
        "targetType": "Måltype",
        "targetTypes": {
          "generic": "Underretningsmål",
          "mobileApp": "Mobilapp",
          "html5Push": "Browser-push (HTML5)",
          "notifyEntity": "Notify-entitet",
          "legacyNotifyService": "Ældre notify-tjeneste",
          "eventOutput": "Hændelsesoutput"
        },
        "outputMode": "Outputtilstand",
        "payloadPreset": "Payloadpreset",
        "payloadProfile": "Payloadprofil",
        "capabilityCount": "{{count}} funktioner",
        "capabilityCount_one": "{{count}} funktion",
        "capabilitiesTitle": "Transportfunktioner",
        "addTarget": "Tilføj underretningsmål",
        "eventOutputSummary": "Udløser en privatlivssikker Home Assistant-hændelse i tilstanden {{mode}} med payloadpresettet {{preset}}.",
        "capabilitiesHelp": "Indstillingerne er begrænset til de funktioner, dette mål kan repræsentere. Ikke-understøttede mobilkontroller til lyd, kritisk lydstyrke og handlinger anvendes ikke.",
        "eventOutputPrivacy": "Hændelsesoutput eksponerer en afgrænset, privatlivssikker indpakning. De indeholder aldrig PIN-koder, handlingstokens, legitimationsoplysninger eller rå konfiguration af underretningstjenesten.",
        "addEventOutput": "Tilføj hændelsesoutput"
      },
      "targets": {
        "status": {
          "ready": "Klar",
          "disabled": "Deaktiveret",
          "needs_attention": "Kræver opmærksomhed"
        },
        "rubiseApp": "RUBISE App",
        "assignedUser": "Tildelt {{user}}",
        "companionApp": "Companion-appen"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Home Assistant-entitet",
          "manual": "Manuel",
          "keypad": "Tastatur",
          "card_gesture": "Kortbevægelse",
          "esphome_panel": "ESPHome-panel",
          "pin": "PIN",
          "service": "Tjeneste",
          "test": "Test",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "Smart alarmkort",
          "esphome": "ESPHome",
          "manual_test": "Test fra konfigurationspanelet"
        },
        "results": {
          "success": "Lykkedes",
          "failure": "Fejl",
          "failed": "Mislykkedes",
          "error": "Fejl",
          "accepted": "Accepteret",
          "rejected": "Afvist",
          "expired": "Udløbet",
          "cancelled": "Annulleret",
          "canceled": "Annulleret",
          "no_longer_applies": "Gælder ikke længere",
          "ok": "OK"
        },
        "reasons": {
          "invalid_pin": "Ugyldig PIN",
          "pin_required": "PIN påkrævet",
          "code_required": "Kode påkrævet",
          "locked_out": "Udelukket",
          "lockout": "Udelukket",
          "permission_denied": "Tilladelse nægtet",
          "not_allowed": "Ikke tilladt",
          "already_disarmed": "Allerede frakoblet",
          "already_armed": "Allerede tilkoblet",
          "backend_error": "Backendfejl",
          "ha_unavailable": "Home Assistant utilgængelig",
          "open_sensors": "Åbne sensorer",
          "location_fix_unconfirmed": "Placeringen kunne ikke bekræftes"
        },
        "incident_types": {
          "duress": "Tvang",
          "emergency": "Nødsituation",
          "sos_incident": "SOS-hændelse",
          "duress_incident": "Tvangshændelse",
          "alarm_notification": "Alarmunderretning",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "MQTT-bro",
      "description": "Brug Home Assistant MQTT til at bygge bro for RUBISE Home Alarm-tilstand, hændelser, kommandoer og valgfrie sensorhændelser.",
      "general": {
        "enable": "Aktivér MQTT-bro",
        "status": "MQTT-status",
        "baseTopic": "Basistopic",
        "baseTopicHelp": "Bruges som standardpræfiks for topics. Eksisterende brugerdefinerede topics overskrives ikke.",
        "qos": "QoS",
        "qosHelp": "MQTT quality of service: 0, 1 eller 2."
      },
      "publishing": {
        "title": "Publicering",
        "availability": "Publicér tilgængelighed",
        "availabilityTopic": "Topic for tilgængelighed",
        "state": "Publicér tilstand",
        "stateTopic": "Topic for tilstand",
        "status": "Publicér udvidet status",
        "statusTopic": "Topic for status",
        "events": "Publicér hændelser",
        "eventTopic": "Topic for hændelser",
        "sensorActivity": "Publicér sensoraktivitet",
        "sensorActivityHelp": "Publicerer kun normaliseret sensoraktivitet, når det er aktiveret.",
        "retainState": "Behold tilstand (retain)",
        "retainStateHelp": "Beholder den seneste enkle alarmtilstand til nye abonnenter.",
        "retainStatus": "Behold status (retain)",
        "retainStatusHelp": "Beholder den seneste udvidede status-JSON til nye abonnenter.",
        "retainEvents": "Behold hændelser (retain)"
      },
      "commands": {
        "title": "Kommandoer",
        "enable": "Aktivér topic til kommandoer",
        "enableHelp": "Lader MQTT-payloads anmode om tilkobling/frakobling/statushandlinger gennem den eksisterende PIN-validering.",
        "commandTopic": "Topic til kommandoer",
        "requireCode": "Kræv PIN til kommandoer",
        "requireCodeHelp": "Anbefalet. PIN-koder logges eller publiceres aldrig.",
        "allowArmWithoutCode": "Tillad tilkobling uden PIN",
        "allowArmWithoutCodeHelp": "Gælder kun, når PIN-kravet er deaktiveret.",
        "allowDisarmWithoutCode": "Tillad frakobling uden PIN",
        "allowDisarmWithoutCodeHelp": "Kraftigt frarådet, medmindre din broker og dit netværk er fuldt betroede.",
        "publishResults": "Publicér kommandoresultater",
        "publishResultsHelp": "Publicerer accepterede/afviste resultater uden at afsløre PIN-værdier.",
        "commandResultTopic": "Topic til kommandoresultater",
        "allowedSources": "Tilladte kilder",
        "allowedSourcesHelp": "Kommaseparerede kildenavne. Lad feltet stå tomt for at tillade enhver kilde."
      },
      "sensors": {
        "title": "MQTT-sensorer",
        "enableGeneric": "Aktivér generisk topic til sensorhændelser",
        "enableGenericHelp": "Accepterer normaliserede JSON-sensorhændelser på det konfigurerede topic.",
        "sensorEventTopic": "Topic til sensorhændelser",
        "allowUnknown": "Tillad ukendte sensorer",
        "allowUnknownHelp": "Ukendte MQTT-sensorer kan kun logge aktivitet, når dette er aktiveret, eller automatisk fremme er aktiveret.",
        "autoPromote": "Fremme ukendte sensorer automatisk",
        "autoPromoteHelp": "Opretter poster i Sensorstyring for nye MQTT-sensor-ID'er.",
        "ignoreRetained": "Ignorér retained sensorhændelser",
        "ignoreRetainedHelp": "Anbefalet. Retained MQTT-sensormeddelelser bør normalt ikke udløse alarmer.",
        "enableBindings": "Aktivér MQTT-sensorbindinger",
        "enableBindingsHelp": "Abonnér på MQTT-bindinger af tilstandstopics fra Sensorstyring for administrerede sensorer."
      },
      "discovery": {
        "title": "Registrering / Avanceret",
        "enable": "Aktivér MQTT-registrering (discovery)",
        "enableHelp": "Publicér valgfrie MQTT-discovery-konfigurationer til eksterne forbrugere eller sekundære Home Assistant-instanser.",
        "prefix": "Discovery-præfiks",
        "publishAlarmPanel": "Publicér discovery for alarmkontrolpanel",
        "publishBinarySensors": "Publicér discovery af binære sensorer for kendte sensorer",
        "managedSensorSources": "Kilder til administrerede sensorer",
        "managedSensorSourcesHelp": "MQTT-discovery eksponerer administrerede RUBISE Home Alarm-sensorer, herunder RF Bridge-, MQTT-, ESPHome-, HA-entitetsbundne og manuelt tilføjede sensorer.",
        "sourceMqtt": "MQTT-sensorer",
        "sourceRfBridge": "RF Bridge-sensorer",
        "sourceEsphome": "ESPHome-sensorer",
        "sourceHaEntity": "HA-entitetsbundne sensorer",
        "sourceManual": "Brugerdefinerede / manuelle sensorer",
        "warning": "MQTT-discovery er beregnet til eksterne MQTT-forbrugere eller sekundære Home Assistant-instanser. Det kan oprette dublerede entiteter, hvis det er aktiveret i den samme Home Assistant-instans.",
        "publishSensorActivity": "Publicér tilstandstopics pr. sensor",
        "publishSensorActivityHelp": "Nødvendigt, for at binære discovery-sensorer i MQTT kan modtage ON/OFF-tilstandsopdateringer.",
        "retainDiscovery": "Behold discovery-konfigurationer (retain)",
        "retainDiscoveryHelp": "Anbefalet, så eksterne forbrugere beholder deres discovery-konfiguration på tværs af genforbindelser.",
        "alarmPanelUnavailable": "Alarm-discovery er utilgængelig, så længe kommandohåndteringen stadig kræver sikker PIN-bevidst adfærd. Det bliver først sikkert, når MQTT-kommandoer er aktiveret, og både tilkobling og frakobling udtrykkeligt er tilladt uden PIN.",
        "statusWarning": "Discovery-advarsel: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "Discovery af alarmpanel blev sprunget over ({{value}}).",
          "binary_sensor_state_topics_disabled": "Sensor-discovery er slået til, men tilstandstopics pr. sensor er slået fra, så registrerede sensorer opdateres ikke.",
          "skipped_rf_bridge_duplicates": "RF Bridge-sensorer sprunget over for at undgå dublerede entiteter: {{value}}.",
          "stale_discovery_clear_failed": "Gamle discovery-konfigurationer kunne ikke ryddes.",
          "discovery_publish_failed": "Discovery-konfigurationer, der ikke kunne publiceres: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Test publicering",
        "reload": "Genindlæs MQTT-bro",
        "publishDiscovery": "Publicér discovery nu",
        "clearDiscovery": "Ryd discovery-konfigurationer"
      },
      "warnings": {
        "security": "MQTT-kommandoer kan styre alarmen. Aktivér kun topics til kommandoer på en betroet broker og et betroet netværk.",
        "commands": "Frakoblingskommandoer bør kræve en PIN. Publicér aldrig retained kommandomeddelelser.",
        "retainedEvents": "Retained hændelser kan forvirre abonnenter. Lad dette være slået fra, medmindre du ved, at du har brug for det."
      },
      "status": {
        "available": "tilgængelig",
        "unavailable": "MQTT utilgængelig",
        "disabled": "deaktiveret",
        "subscriptions": "{{count}} aktive abonnementer",
        "subscriptions_one": "{{count}} aktivt abonnement",
        "lastError": "Seneste fejl: {{error}}"
      },
      "errors": {
        "reloadFailed": "Genindlæsning af MQTT-broen mislykkedes.",
        "testPublishFailed": "Test af MQTT-publicering mislykkedes.",
        "discoveryPublishFailed": "Publicering af MQTT-discovery mislykkedes.",
        "discoveryClearFailed": "Rydning af MQTT-discovery mislykkedes."
      },
      "tagReaders": {
        "help": "MQTT-taglæsere accepterer scanninger fra konfigurerede MQTT-topics. En læser identificerer først en bruger; enhver alarmhandling bruger stadig RUBISEs normale alarmforløb.",
        "safety": "Ukendte læsere og ukendte legitimationsoplysninger ignoreres. Retained MQTT-scanningsmeddelelser afvises og tæller ikke som mislykkede PIN-forsøg.",
        "saved": "MQTT-taglæser gemt.",
        "deleted": "MQTT-taglæser slettet.",
        "saveFailed": "MQTT-taglæseren kunne ikke gemmes.",
        "deleteFailed": "MQTT-taglæseren kunne ikke slettes.",
        "noTopic": "Intet topic konfigureret",
        "lastScan": "Seneste scanning: {{time}}",
        "name": "Læsernavn",
        "topic": "MQTT-topic",
        "payloadFormat": "Payloadformat",
        "payloadFormats": {
          "plain": "Almindelig tekst",
          "json": "JSON"
        },
        "jsonPath": "JSON-sti",
        "format": "Format for legitimationsoplysning",
        "formats": {
          "mqttUid": "MQTT UID",
          "nfcUid": "NFC UID",
          "rfidUid": "RFID UID",
          "externalUid": "Ekstern UID"
        },
        "normalization": {
          "label": "Normalisering af UID",
          "raw": "Rå",
          "upperHex": "Hex med store bogstaver",
          "lower": "Tekst med små bogstaver",
          "stripSeparators": "Fjern separatorer",
          "help": "Normalisér scannede værdier for legitimationsoplysninger, før de matches med kendte aliasser."
        },
        "operationMode": "Læsertilstand",
        "modes": {
          "authenticatePending": "Godkend afventende handling",
          "identityOnly": "Kun identificering",
          "directAction": "Direkte handling"
        },
        "authenticationPolicy": "Godkendelsespolitik",
        "authPolicies": {
          "tagOnly": "Kun tag",
          "tagThenPin": "Tag og derefter PIN"
        },
        "directAction": "Direkte handling",
        "directActions": {
          "none": "Ingen direkte handling",
          "armHome": "Tilkobl hjemme",
          "armAway": "Tilkobl ude",
          "armNight": "Tilkobl nat",
          "disarm": "Frakobl"
        },
        "cooldown": "Ventetid for scanning i sekunder",
        "empty": "Ingen MQTT-taglæsere er konfigureret endnu.",
        "add": "Tilføj MQTT-taglæser",
        "subscriptionCount": "{{count}} abonnementer for taglæsere",
        "subscriptionCount_one": "{{count}} abonnement for taglæsere",
        "defaultName": "MQTT-taglæser",
        "readerIdentity": "Læserens identitet",
        "scanFormat": "Format for indgående scanning",
        "authenticationBehavior": "Godkendelsesadfærd",
        "safetyTiming": "Sikkerhed og timing",
        "nameHelp": "Venligt navn vist i RUBISE Home Alarm.",
        "topicHelp": "Det nøjagtige topic, som denne læser publicerer tagscanninger til.",
        "payloadFormatHelp": "Vælg, om læseren sender legitimationsoplysningen som almindelig tekst eller i en JSON-payload. Almindelig tekst bruger hele payloaden som værdi for legitimationsoplysningen.",
        "jsonPathHelp": "JSON-feltet, der indeholder det scannede tag eller UID.",
        "formatHelp": "Hvordan RUBISE skal fortolke værdien af legitimationsoplysningen fra denne læser.",
        "pendingActionHelp": "En vellykket scanning godkender én tilladt handling på Smart alarmkort i 30 sekunder. Administrerede paneler kan også først præsentere en handling og derefter anmode om scanningen.",
        "identityOnlyHelp": "Scanninger identificerer en kendt legitimationsoplysning, men ændrer ikke alarmtilstanden.",
        "directActionHelp": "Scanninger kan anmode om den valgte handling gennem det normale alarmforløb.",
        "authenticationPolicyHelp": "Vælg, om et tag alene er nok, eller om denne læser også kræver en PIN.",
        "modeReview": "Denne læser blev tidligere sat til “{{chosen}}” her, men den fungerer stadig som “{{current}}”. Hvilken vil du bruge?",
        "useMode": "Brug: {{mode}}",
        "trustLimit": "Læserens tillid er for lav til denne tilstand. Scanninger afvises eller identificerer kun personen.",
        "directActionSelectHelp": "Handling, der skal anmodes om, når denne læser er i tilstanden Direkte handling.",
        "cooldownHelp": "Ignorér gentagne scanninger af den samme legitimationsoplysning fra denne læser i dette tidsrum.",
        "trust": {
          "trusted": "Betroet",
          "untrusted": "Ikke betroet",
          "enrollmentOnly": "Kun tilmelding"
        },
        "deleteReader": "Slet læser"
      },
      "diagnostics": {
        "title": "MQTT-diagnostik",
        "description": "Undersøg brosundhed, abonnementer, modtagne payload-bytes, bindingsbeslutninger og sensorforløbet uden at ændre alarmtilstanden.",
        "bridgeHealth": "Brosundhed",
        "bridge": "MQTT-bro",
        "bridgeEnabled": "Bro aktiveret",
        "haMqtt": "Home Assistant MQTT",
        "subscriptions": "Alle abonnementer",
        "bindingSubscriptions": "Topics for sensorbindinger",
        "tagSubscriptions": "Topics for taglæsere",
        "commandSubscription": "Kommandoabonnement",
        "lastMessage": "Seneste MQTT-meddelelse",
        "activeBindings": "MQTT-sensorbindinger",
        "topic": "Topic",
        "expectedActive": "Forventet aktiv/åben",
        "expectedInactive": "Forventet inaktiv/lukket",
        "lastResult": "Seneste resultat",
        "inspect": "Undersøg",
        "listenNext": "Lyt i nærheden",
        "testPayload": "Testdata",
        "openSensor": "Åbn Sensorer",
        "noBindings": "Ingen MQTT-tilstandsbindinger er konfigureret.",
        "liveInspector": "Live-inspektør for meddelelser",
        "listening": "Lytter",
        "notListening": "Lytter ikke",
        "scope": "Lytteområde",
        "scopeConfigured": "Konfigureret bindingstrafik",
        "scopeBinding": "Valgt binding og topics i nærheden",
        "scopeAllRubise": "Al RUBISE-trafik på basistopic",
        "binding": "Sensorbinding",
        "duration": "Varighed",
        "startListening": "Start lytning",
        "stopListening": "Stop lytning",
        "clear": "Ryd diagnostik",
        "listeningUntil": "Midlertidig lytter stopper kl. {{time}}.",
        "noEvents": "Ingen MQTT-meddelelser er observeret i denne diagnostikbuffer.",
        "dryRun": "Prøvekørsel",
        "simulateRetained": "Evaluér som en retained meddelelse",
        "evaluate": "Evaluér",
        "wouldAccept": "Denne payload ville blive accepteret.",
        "wouldReject": "Denne payload ville blive afvist.",
        "noPublishNoAlarm": "Denne test publicerer ikke MQTT, opdaterer ikke sensoren og påvirker ikke alarmen.",
        "rawPayload": "Rå payload",
        "escapedPayload": "Payload med escape-tegn",
        "hexPreview": "Hex-bytes",
        "payloadLength": "Payloadlængde",
        "normalizedPayload": "Normaliseret payload",
        "expectedValues": "Forventede værdier",
        "mappingResult": "Resultat af kortlægning",
        "generatedCommands": "Testkommandoer klar til kopiering",
        "windowsCmd": "Windows Kommandoprompt",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Windows Kommandoprompt fjerner ikke enkelte anførselstegn. Brug -m OPEN, ikke -m 'OPEN', ellers bliver apostrofferne en del af MQTT-payloaden.",
        "retained": "retained",
        "notRetained": "ikke retained",
        "bindingMatched": "Matchet binding {{id}}",
        "noBindingMatched": "Ingen binding matchede dette topic",
        "closestTopic": "Tættest på konfigureret topic: {{topic}}",
        "sensitivePayloadHidden": "Følsom payload skjult",
        "loadFailed": "MQTT-diagnostikken kunne ikke indlæses.",
        "listenFailed": "Lytteren til MQTT-diagnostik kunne ikke startes.",
        "stopFailed": "Lytteren til MQTT-diagnostik kunne ikke stoppes.",
        "evaluateFailed": "Denne MQTT-payload kunne ikke evalueres.",
        "clearFailed": "MQTT-diagnostikken kunne ikke ryddes.",
        "health": {
          "healthy": "Sund",
          "never_received": "Venter på første meddelelse",
          "repeated_unmapped_payloads": "Payloads ikke kortlagt",
          "subscription_missing": "Ikke abonneret",
          "binding_conflict": "Topickonflikt",
          "sensor_disabled": "Sensor deaktiveret",
          "binding_disabled": "Binding deaktiveret"
        },
        "results": {
          "observed": "Observeret",
          "accepted": "Accepteret",
          "rejected": "Afvist",
          "passed": "Bestået",
          "failed": "Mislykkedes",
          "changed": "Ændret",
          "unchanged": "Uændret",
          "submitted": "Sendt",
          "presentation_only": "Kun præsentation",
          "not_reached": "Ikke nået",
          "not_run_dry_test": "Ikke kørt i prøvetest",
          "absent": "Fraværende",
          "ignored": "Ignoreret"
        },
        "reasons": {
          "invalid_payload": "Payloaden kunne ikke afkodes eller fortolkes.",
          "payload_not_mapped": "Den normaliserede værdi matcher ingen af bindingens konfigurerede værdier.",
          "sensor_id_mismatch": "Sensor-ID'et for det delte topic tilhører en anden binding.",
          "retained_message_ignored": "Sikkerhedspolitikken for retained meddelelser afviste denne meddelelse.",
          "topic_not_matched": "Topicet matcher ikke nøjagtigt en konfigureret binding.",
          "internal_error": "Sensorforløbet mislykkedes sikkert.",
          "duplicate_state": "Sensoren gentog den tilstand, den allerede havde rapporteret.",
          "auto_clear": "Sensoren vendte tilbage til i ro efter sin ventetid.",
          "retrigger_suppressed": "En gentagelse af den samme hændelse inden for gentagelsesvinduet.",
          "retained_state_only": "En retained meddelelse satte den nuværende tilstand uden at udløse.",
          "state_field_absent": "Meddelelsen har intet tilstandsfelt (for eksempel en opdatering med kun batteri), så sensorens tilstand er uændret."
        },
        "stages": {
          "message_received": "Meddelelse modtaget",
          "binding_match": "Topic matchede binding",
          "binding_enabled": "Binding aktiveret",
          "payload_decode": "UTF-8-afkodning",
          "retained_policy": "Politik for retained meddelelser",
          "payload_parse": "Tolkning af payload",
          "sensor_id_match": "Sensor-ID for delt topic",
          "normalization": "Normalisering",
          "payload_mapping": "Kortlægning af payload",
          "activity_coalescing": "Sammenlægning af aktivitetshistorik",
          "sensor_pipeline": "Kanonisk sensorforløb",
          "state_field": "Tilstandsfelt",
          "payload_size": "Payloadstørrelse"
        },
        "pipelineResult": "Sensorforløb",
        "submittedToPipeline": "Sendt ind i det normale sensorforløb for alarmen",
        "notSubmittedToPipeline": "Ikke sendt",
        "overviewHelp": "Undersøg abonnementer på sensorbindinger, seneste kortlægningsresultater og sikker payloaddiagnostik.",
        "openDiagnostics": "Åbn Diagnostik",
        "identicalRepeated": "{{count}} identiske afviste meddelelser observeret; vist som én afgrænset diagnostikpost.",
        "identicalRepeated_one": "{{count}} identisk afvist meddelelse observeret; vist som én afgrænset diagnostikpost.",
        "qos": "QoS",
        "scopeTopic": "Ét topic",
        "durationMinutes": "{{count}} min.",
        "durationMinutes_one": "{{count}} min"
      }
    },
    "mqttManager": {
      "title": "MQTT-styring",
      "subtitle": "Konfigurer den valgfrie MQTT-bro til publicering af tilstand, sikre kommandoer, modtagelse af sensorhændelser, bindinger pr. sensor og Discovery.",
      "sections": {
        "overview": "Oversigt",
        "publishing": "Publicering",
        "commands": "Kommandoer",
        "sensors": "Sensorer",
        "discovery": "Discovery",
        "advanced": "Avanceret",
        "tagReaders": "Taglæsere",
        "help": "Hjælp",
        "diagnostics": "Diagnostik"
      },
      "fields": {
        "securityEvents": "Publicér sikkerhedshændelser",
        "integrationEvents": "Publicér integrationshændelser",
        "schema": "MQTT-skema",
        "topicSummary": "Topicoversigt",
        "commandExample": "Kommandoeksempel",
        "sensorEventExample": "Eksempel på sensorhændelse"
      },
      "warnings": {
        "mqttUnavailable": "For at gøre MQTT tilgængeligt skal du konfigurere Home Assistants MQTT-integration med en broker og derefter bruge Genindlæs MQTT-bro her.",
        "commandTopicEnabled": "MQTT-kommandoer kan styre alarmen. Brug kun dette med en betroet broker og et betroet netværk.",
        "commandsWithoutPin": "Kommandoer uden PIN er mindre sikre. Kræv PIN, medmindre kilden er fuldt betroet.",
        "disarmWithoutPin": "Frakobling uden PIN er usikkert, medmindre din broker og dit netværk er strengt betroede.",
        "genericSensorEvents": "Generiske MQTT-sensorhændelser går ind i det normale sensorforløb for alarmen.",
        "unknownSensors": "Ukendte MQTT-sensorer er tilladt. Gennemgå kildenavne og ID'er omhyggeligt.",
        "autoPromoteSensors": "Automatisk fremme kan oprette administrerede sensorer ud fra nye MQTT-ID'er.",
        "retainEvents": "Retained hændelsesmeddelelser kan forvirre abonnenter og bør normalt forblive deaktiveret.",
        "discoveryEnabled": "MQTT Discovery er avanceret og kan oprette dublerede entiteter i denne Home Assistant-instans."
      },
      "actions": {
        "openMqttManager": "Åbn MQTT-styring",
        "openSensors": "Konfigurer sensorbindinger under Sensorer"
      },
      "status": {
        "bridge": "MQTT-bro",
        "baseTopic": "Basistopic",
        "stateTopic": "Topic for tilstand",
        "commandTopic": "Topic for kommandoer",
        "genericSensorTopic": "Generisk sensortopic",
        "sensorBindings": "Sensorbindinger",
        "discovery": "Discovery",
        "reloaded": "Genindlæsning af MQTT-broen anmodet.",
        "testPublished": "Test af MQTT-publicering anmodet.",
        "discoveryPublished": "Publicering af MQTT-discovery anmodet.",
        "discoveryCleared": "Rydning af MQTT-discovery anmodet."
      },
      "help": {
        "commands": {
          "summary": "PIN-værdier publiceres aldrig tilbage af RUBISE Home Alarm. Kommandopayloads valideres af den eksisterende alarmlogik.",
          "title": "Kommandoer og kommandoresultater",
          "description": "Abonnér først på resultattopicet, og publicér derefter en anmodning. Understøttede kommandoer er PING, STATUS, ARM_HOME, ARM_AWAY, ARM_NIGHT, ARM_VACATION, ARM_CUSTOM_BYPASS og DISARM.",
          "choose": "Kommandoeksempel",
          "code": "RUBISE-brugerens PIN gemmes som en streng i anførselstegn, så foranstillede nuller bevares. PING og STATUS har ikke brug for den.",
          "requestId": "Korrelationsværdi genereret af klienten, som kopieres ind i kommandoresultatet.",
          "source": "Stabilt klientnavn, der bruges i revisionskontekst og valgfri filtrering af Tilladte kilder.",
          "resultsTitle": "Håndtering af resultater",
          "results": "accepted rapporterer, om RUBISE anvendte anmodningen. Et afvist resultat indeholder en sikker årsag og den nuværende udelukkelsesstatus.",
          "enabled": "Kommandoabonnementet er i øjeblikket aktiveret.",
          "disabled": "Kommandoabonnementet er i øjeblikket deaktiveret. Aktivér det under Kommandoer, før du tester.",
          "denials": "Almindelige årsager til afvisning er invalid_payload, unknown_command, missing_code, invalid_code, lockout_active, mode_disabled, not_allowed, source_not_allowed og retained_message_ignored."
        },
        "sensors": "Generisk sensor_event accepterer normaliseret JSON. MQTT-bindinger pr. sensor konfigureres på hver administreret sensor under fanen Sensorer.",
        "advanced": "Disse værdier vises til MQTT-klienter og diagnostik. Dataværdier, tilstandsnøgler, hændelsesnavne og topicnavne forbliver tekniske.",
        "securityEvents": "Publicér livscyklushændelser for alarm/sikkerhed såsom udelukkelse, SOS og afvisning af kommandoer, når de er tilgængelige.",
        "integrationEvents": "Publicér udvalgte bro-/integrationshændelser såsom RF Bridge- eller ESPHome-aktivitet, når det er aktiveret.",
        "intro": "Lær, hvordan du forbinder MQTT-klienter til den broker, som Home Assistant bruger, forstår RUBISE-topics og bygger sikre kommandoer, sensorhændelser, bindinger og tagscanninger.",
        "platform": "Eksempelformat",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Linux / macOS-shell",
          "raw": "Rå payload eller topic"
        },
        "bridgeAvailable": "MQTT tilgængelig · {{count}} aktive abonnementer",
        "bridgeAvailable_one": "MQTT tilgængelig · {{count}} aktivt abonnement",
        "bridgeUnavailable": "MQTT er utilgængelig eller frakoblet",
        "copy": "Kopiér",
        "copied": "Kopieret",
        "copyLabel": "Kopiér {{label}}",
        "copySuccess": "MQTT-eksempel kopieret.",
        "copyFailed": "Browseren kunne ikke kopiere dette MQTT-eksempel.",
        "broker": {
          "title": "Opsætning af broker og forbindelse",
          "description": "En MQTT-broker er den meddelelsesserver, som Home Assistant, RUBISE og MQTT-klienter deler. RUBISE bruger Home Assistants MQTT-integration; den forbinder ikke direkte til brokeren og gemmer ikke brokerens legitimationsoplysninger.",
          "whereTitle": "Hvor brokeren kører",
          "whereBody": "Brug tilføjelsen Mosquitto Broker på Home Assistant OS, en anden betroet maskine på det lokale netværk eller en anden broker, der allerede er konfigureret til Home Assistant.",
          "addressTitle": "Hvilken adresse der skal bruges",
          "addressBody": "127.0.0.1 betyder den maskine, der kører mosquitto_pub. Fra en anden computer skal du bruge brokermaskinens LAN-værtsnavn eller IP-adresse.",
          "integrationTitle": "Forbindelse til Home Assistant",
          "integrationBody": "Konfigurer Indstillinger → Enheder og tjenester → MQTT med brokerens vært, port, godkendelse og TLS-indstillinger. MQTT-styring bliver tilgængelig, når Home Assistant har forbindelse.",
          "securityTitle": "Porte og sikkerhed",
          "securityBody": "Port 1883 betyder almindeligvis ukrypteret MQTT og 8883 betyder almindeligvis MQTT over TLS, men brug de værdier, der er konfigureret på din broker. Hold kommandotopics på et betroet netværk.",
          "stepInstall": "Installér eller find MQTT-brokeren, og opret legitimationsoplysninger i henhold til brokerens dokumentation.",
          "stepIntegration": "Forbind Home Assistants MQTT-integration til den broker, og bekræft, at den er tilgængelig.",
          "stepEnable": "Aktivér RUBISE MQTT-broen, og aktivér derefter kun de indgående funktioner, du vil bruge.",
          "stepSubscribe": "Abonnér på et status- eller resultattopic, før du publicerer en testanmodning.",
          "authNote": "Godkendte klienter kan have brug for -u <USERNAME> og deres klients sikre adgangskodeindstilling. Tilføj kun TLS-indstillinger som --cafile, når brokeren kræver det. RUBISE gemmer aldrig disse klientargumenter."
        },
        "topics": {
          "title": "Topics og meddelelsesretning",
          "description": "Et topic er den navngivne kanal, som udgivere og abonnenter bruger. Disse værdier følger den nuværende RUBISE-konfiguration.",
          "purpose": "Formål",
          "topic": "Nuværende topic",
          "direction": "Retning",
          "behavior": "Adfærd",
          "availability": "Tilgængelighed",
          "availabilityDescription": "Retained online/offline-tilstand for broen.",
          "state": "Enkel tilstand",
          "stateDescription": "Retained maskinlæsbar alarmtilstand.",
          "status": "Udvidet status",
          "statusDescription": "Retained JSON-status til dashboards og paneler.",
          "events": "Hændelsesstrøm",
          "eventsDescription": "Ikke-retained alarm-, sikkerheds-, integrations- og valgfrie sensorhændelser.",
          "commands": "Kommandoer",
          "commandsDescription": "Ikke-retained anmodninger, der modtages og valideres af RUBISE.",
          "commandResults": "Kommandoresultater",
          "commandResultsDescription": "Ikke-retained accepteret eller afvist resultat, korreleret via request_id.",
          "sensorEvents": "Generiske sensorhændelser",
          "sensorEventsDescription": "Ikke-retained normaliseret sensor-JSON, der modtages af RUBISE.",
          "retainWarning": "Brug retain til tilgængelighed, tilstand og status, når et aktuelt øjebliksbillede er nyttigt. Brug aldrig retain til kommandoer, generiske sensorhændelser eller tagscanninger."
        },
        "direction": {
          "inbound": "Klient → RUBISE",
          "outbound": "RUBISE → broker"
        },
        "genericSensors": {
          "title": "Generiske sensorhændelser",
          "description": "Brug sensor_event, når udgiveren kan sende et komplet normaliseret sensorobjekt med et ID, en type, en hændelse og en tilstand.",
          "enabled": "Modtagelse af generiske sensorhændelser er i øjeblikket aktiveret.",
          "disabled": "Modtagelse af generiske sensorhændelser er i øjeblikket deaktiveret. Aktivér den under Sensorer, før du tester.",
          "distinction": "Generiske sensorhændelser beskriver allerede en normaliseret RUBISE-hændelse. Bindinger pr. sensor oversætter i stedet en enheds eksisterende enkle tilstandspayload til den normaliserede form."
        },
        "bindings": {
          "title": "MQTT-bindinger pr. sensor",
          "description": "MQTT-tilstandsbindinger konfigureres på administrerede sensorer under fanen Sensorer. De abonnerer på et eksisterende enhedstopic og oversætter dets tekst- eller JSON-tilstand til en RUBISE-sensorhændelse.",
          "openSensors": "Åbn Sensorer",
          "stepNew": "For en ny MQTT-sensor: åbn Sensorer → MQTT-sensorer → Tilføj MQTT-sensor.",
          "stepExisting": "For en eksisterende administreret sensor: rediger den, og tilføj en MQTT-binding til tilstandstopic.",
          "stepConfigure": "Angiv det nøjagtige topic, payloadformat, QoS, accepterede værdier, JSON-stier og politik for retained meddelelser.",
          "stepReload": "Gem sensoren, og genindlæs MQTT-broen, når et ændret abonnement endnu ikke er aktivt.",
          "choose": "Konfigureret binding",
          "topic": "Nøjagtigt topic",
          "format": "Format og QoS",
          "acceptedActive": "Værdier for åben / aktiv",
          "acceptedInactive": "Værdier for lukket / inaktiv",
          "paths": "JSON-stier: tilstand={{state}}, sensor-ID={{id}}, påkrævet ID={{match}}. Dette er simple punktum-stier, ikke fuld JSONPath.",
          "mapping": "Lister over tekstpayloads er nøjagtige og skelner mellem store og små bogstaver. Kontaktsensorer kortlægger værdier for åben/lukket til kontakttilstande; bevægelses- og andre sensorer kortlægger konfigurerede værdier for aktiv/inaktiv ud fra den administrerede sensortype.",
          "observability": "Afviste bindingspayloads udløser aldrig alarmen. Sikre årsager logges, og MQTT_SENSOR_EVENT_REJECTED udsendes på hændelsesstrømmen, når publicering af hændelser er tilgængelig; PIN-koder og hemmeligheder for legitimationsoplysninger indgår ikke.",
          "noBindings": "Ingen MQTT-tilstandsbindinger er konfigureret. Brug Åbn Sensorer til at oprette en, og vend derefter tilbage hertil for tilpassede eksempler.",
          "bridgeDisabled": "MQTT-broen er deaktiveret.",
          "globalDisabled": "Globale MQTT-sensorbindinger er deaktiveret.",
          "sensorDisabled": "Den administrerede sensor er deaktiveret.",
          "bindingDisabled": "Denne binding er deaktiveret.",
          "topicMissing": "Denne binding har intet topic.",
          "wildcardTopic": "Wildcard-topics er ikke tilladt for sensorbindinger.",
          "reservedTopic": "Dette topic er i konflikt med et reserveret RUBISE-topic.",
          "ready": "Denne binding kan abonneres på.",
          "qos": "QoS"
        },
        "readers": {
          "title": "MQTT-taglæsere",
          "description": "En taglæser abonnerer på ét nøjagtigt topic og præsenterer en legitimationsoplysning for det samlede identitetssystem. Det er ikke det samme som alarmens topic til kommandoer.",
          "choose": "Konfigureret læser",
          "topic": "Nøjagtigt scantopic",
          "payload": "Payloadformat og JSON-sti",
          "mode": "Læsertilstand",
          "policy": "Godkendelse og normalisering",
          "noReaders": "Ingen MQTT-taglæsere er konfigureret. Tilføj en under Taglæsere for at generere et tilpasset eksempel.",
          "safety": "Ukendte legitimationsoplysninger gør som standard intet. Retained scanninger afvises, gentagne hændelses-ID'er og ventetider forhindrer dubletter, og enhver alarmhandling bruger stadig det normale godkendelsesforløb."
        },
        "examples": {
          "subscribeStatus": "Abonnér på udvidet status",
          "subscribeResults": "Abonnér på kommandoresultater",
          "publishCommand": "Publicér valgt kommando",
          "publishSensorEvent": "Publicér generisk sensorhændelse",
          "publishBindingActive": "Publicér tilstand for åben eller aktiv binding",
          "publishBindingInactive": "Publicér tilstand for lukket eller inaktiv binding",
          "publishTagScan": "Publicér scanning fra taglæser"
        },
        "rejections": {
          "reason": "Årsag",
          "meaning": "Betydning",
          "action": "Hvad der skal kontrolleres",
          "effect": "Effekt på alarmen",
          "invalidPayload": "Parsing af JSON eller payload mislykkedes.",
          "notMapped": "Den observerede tilstand matchede ingen af de konfigurerede payloadlister.",
          "idMismatch": "En JSON-meddelelse på et delt topic tilhører et andet sensor-ID.",
          "retained": "Brokeren markerede meddelelsen som retained, og sikkerhedspolitikken afviste den.",
          "internal": "Det normaliserede sensorforløb var utilgængeligt, eller behandlingen mislykkedes.",
          "noSubscription": "Intet abonnement",
          "noSubscriptionMeaning": "RUBISE modtog aldrig meddelelsen, fordi broen, den globale binding, sensoren, bindingen eller topicet er inaktivt.",
          "checkJson": "Validér JSON og de konfigurerede punktum-stier.",
          "checkLists": "Match stavning og store/små bogstaver nøjagtigt mod de accepterede værdier.",
          "checkId": "Kontrollér json_sensor_id_path og match_sensor_id.",
          "publishWithoutRetain": "Publicér uden retain-flaget.",
          "checkLogs": "Gennemgå sikre Home Assistant-logfiler og brotilgængelighed.",
          "reload": "Aktivér alle led, brug et nøjagtigt, ikke-reserveret topic, og genindlæs broen.",
          "noTrigger": "Afvist; ingen alarmudløsning.",
          "intentionalIgnore": "Ignoreret for denne binding.",
          "notReceived": "Ingen hændelse når sensorforløbet."
        },
        "troubleshooting": {
          "title": "Fejlfinding og sikkerhed",
          "unavailable": "MQTT utilgængelig betyder, at Home Assistant ikke er forbundet til en broker, eller at MQTT-integrationen ikke er indlæst.",
          "noResult": "Hvis kommandoer ikke giver noget resultat, så abonnér først, verificér de nøjagtige nuværende topics, aktivér kommandoresultater, og bekræft, at kilden er tilladt.",
          "invalidPayload": "Brug rigtig JSON i produktion. PowerShell-brugere bør foretrække ConvertTo-Json for at undgå fjernelse af anførselstegn.",
          "retained": "Fjern retained kommando-, sensor- eller scanningsmeddelelser fra brokeren, før klienter forbindes igen.",
          "reload": "Genindlæs MQTT-broen efter ændring af topics, bindinger, læsere eller Discovery-indstillinger, når abonnementer ikke opdateres.",
          "privacy": "RUBISE medtager ikke PIN-værdier, rå legitimationsoplysninger eller brokeradgangskoder i publicerede resultater eller normal diagnostik."
        }
      },
      "errors": {
        "actionFailed": "MQTT-handlingen mislykkedes."
      },
      "modern": {
        "editReader": "Rediger læser",
        "attention": "Kræver opmærksomhed",
        "bridgeHealth": "Brosundhed",
        "section": "Sektion i MQTT-styring",
        "subscriptions": "Abonnementer",
        "inbound": "Indgående funktioner",
        "security": "Sikkerhedsniveau",
        "outbound": "Udgående publicering",
        "summary": "Driftsoversigt for MQTT",
        "collapseReader": "Skjul læserindstillinger",
        "outboundHelp": "Tilstands- og hændelseskanaler, som RUBISE publicerer.",
        "noAttention": "Ingen advarsler om MQTT-konfiguration kræver opmærksomhed.",
        "attentionHelp": "Indstillinger eller driftsforhold, der er værd at gennemgå.",
        "securityHelp": "Beskyttelser med stor effekt og valgfri discovery-adfærd.",
        "schemaHelp": "Nuværende RUBISE MQTT-skema og konfigureret topicregister.",
        "bridgeHealthHelp": "Home Assistant MQTT-tilgængelighed og den nuværende RUBISE-forbindelsesoversigt.",
        "advancedDescription": "Undersøg det aktive skema, topicregistret og sikre payloadeksempler.",
        "tagReadersDescription": "Administrér betroede MQTT-legitimationslæsere uden at afsløre værdier for legitimationsoplysninger.",
        "sensorsDescription": "Modtag normaliserede sensorhændelser, og administrér MQTT-tilstandsbindinger pr. sensor.",
        "inboundHelp": "Kommandoer, sensorhændelser, bindinger og legitimationslæsere, som RUBISE accepterer.",
        "discoveryDescription": "Publicér valgfrie Home Assistant MQTT Discovery-entiteter, og vælg egnede kilder til administrerede sensorer.",
        "publishingDescription": "Vælg, hvilke RUBISE-tilstands- og hændelsesstrømme der publiceres, og hvordan retained tilstand håndteres.",
        "overviewDescription": "Gennemgå brosundhed, udgående publicering, indgående kontroller og sikkerhedsindstillinger med ét blik.",
        "commandsDescription": "Styr alarmen via et betroet MQTT-topic til kommandoer med det eksisterende godkendelsesforløb."
      },
      "sensorsTab": {
        "add": "Tilføj MQTT-sensor",
        "turnOn": "Slå til",
        "listTitle": "MQTT-sensorer",
        "online": "Online",
        "offline": "Offline",
        "silent": "Tavs",
        "tamper": "Sabotage",
        "healthSensors": "MQTT-sensorer",
        "listen": "Lyt",
        "lowBatteryCount": "Lavt batteri",
        "healthTitle": "Sensorhelbred",
        "state": "Tilstand: {{value}}",
        "edit": "Rediger under Sensorer",
        "battery": "Batteri {{value}}%",
        "batteryLow": "Lavt batteri {{value}}%",
        "open": "Åbn MQTT-sensorer",
        "lastMessage": "Seneste meddelelse: {{value}}",
        "importZigbee2mqtt": "Importér fra Zigbee2MQTT",
        "genericTitle": "Avanceret: delt topic til sensorhændelser",
        "empty": "Ingen MQTT-sensorer endnu. Brug Tilføj MQTT-sensor.",
        "healthHelp": "Onlinetilstand, batteri og tavshed hos MQTT-sensorer.",
        "inputOff": "MQTT-sensorinput er slået fra, så MQTT-sensorer ignoreres.",
        "summary": "Sensorer: {{sensors}} · Online: {{online}} · Offline: {{offline}} · Kræver opmærksomhed: {{attention}}",
        "description": "Sensorer, der rapporterer via MQTT, med deres sundhed. Tilføj sensorer her eller under Sensorer."
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "Tilkobl ude",
          "arm_home": "Tilkobl hjemme",
          "arm_night": "Tilkobl nat",
          "arm_vacation": "Tilkobl ferie",
          "arm_custom_bypass": "Tilkobl med brugerdefineret omgåelse",
          "disarm": "Frakobl"
        },
        "compatible": "Kompatibel",
        "title": "Kommandoformat",
        "strict": "Streng (RUBISE)",
        "shellExample": "Test på kommandolinjen",
        "haExample": "Home Assistant MQTT-alarmpanel",
        "stateNames": "Tilstandsnavne på tilstandstopicet",
        "help": "Vælg, hvad topicet til kommandoer accepterer.",
        "payloadNames": "Kommandonavne (lad feltet stå tomt for standardnavnene)",
        "disarmNeedsCode": "I kompatibel tilstand kræver frakobling altid en kode.",
        "stateNamesHelp": "Lad feltet stå tomt for at publicere Home Assistants tilstandsnavne (armed_away, disarmed…). Angiv kun et navn, hvis dit tastatur forventer et andet.",
        "strictHelp": "Hver tilkobling eller frakobling skal indeholde et anmodnings-ID og et udløbstidspunkt. Gentagne eller sene meddelelser afvises. Brug dette til dine egne automatiseringer og RUBISE-enheder.",
        "compatibleHelp": "Accepterer det, som standard MQTT-alarmtastaturer sender: almindeligt ARM_AWAY eller DISARM, eller JSON med kommando og kode. Brug dette til Home Assistants MQTT-alarmpanel, tastaturer i Alarmo-stil og vægtablets.",
        "compatibleRisk": "Alle, der kan publicere til dette topic, kan prøve kommandoer. Frakobling kræver altid en kode i denne tilstand, og forkerte koder tæller med i PIN-udelukkelsen. Beskyt din broker med brugernavn og adgangskode."
      },
      "getStarted": {
        "fix": {
          "zones": "Åbn Zoner",
          "haMqtt": "Sæt MQTT op",
          "broker": "Åbn MQTT-indstillinger"
        },
        "status": {
          "broker": "Broker frakoblet",
          "haMqtt": "Home Assistants MQTT-integration er ikke sat op"
        },
        "steps": {
          "input": "MQTT-sensorinput slået til",
          "haMqtt": "Home Assistant MQTT-integration",
          "sensors": "MQTT-sensorer tilføjet: {{count}}",
          "sensors_one": "MQTT-sensor tilføjet: {{count}}",
          "broker": "Forbundet til MQTT-brokeren",
          "zones": "Sensorer i en zone: {{count}} af {{total}}",
          "zones_one": "Sensorer i en zone: {{count}} af {{total}}"
        },
        "title": "Kom i gang med MQTT-sensorer",
        "help": {
          "input": "Slår MQTT-broen og bindinger pr. sensor til.",
          "sensors": "Den guidede opsætning lytter, mens du udløser hver sensor.",
          "haMqtt": "Tilføj MQTT-integrationen under Indstillinger → Enheder og tjenester.",
          "broker": "Kontrollér, at brokeren kører, og at MQTT-integrationen kan logge ind.",
          "zones": "En sensor uden zone tæller i alle tilkoblingstilstande."
        },
        "description": "Nogle få trin fra ingen MQTT til sensorer, der beskytter dit hjem."
      }
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge intern",
      "externalRfBridge": "RF Bridge ekstern",
      "mqtt": "MQTT",
      "haEntity": "HA-entitet",
      "custom": "Brugerdefineret",
      "unknown": "Ukendt",
      "unmanaged": "Uadministreret",
      "camera": "Kamera"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Frakoblet",
        "arming": "Tilkobler",
        "arming_home": "Tilkobler hjemme",
        "arming_away": "Tilkobler ude",
        "armed_home": "Tilkoblet hjemme",
        "armed_away": "Tilkoblet ude",
        "armed_night": "Tilkoblet nat",
        "armed_vacation": "Tilkoblet ferie",
        "armed_custom_bypass": "Tilkoblet med tilpasset omgåelse",
        "pending": "Indgangsforsinkelse",
        "triggered": "Udløst",
        "unavailable": "Utilgængelig",
        "unknown": "Ukendt",
        "lockedOut": "Udelukket"
      },
      "actions": {
        "armHome": "Tilkobl hjemme",
        "armAway": "Tilkobl ude",
        "armNight": "Tilkobl nat",
        "armVacation": "Tilkobl ferie",
        "armCustomBypass": "Tilkobl tilpasset",
        "disarm": "Frakobl",
        "clear": "Ryd",
        "enter": "Enter",
        "backspace": "Slet",
        "history": "Historik",
        "guidedTest": "Kør guidet alarmtest"
      },
      "timers": {
        "exit_delay": "Udgangsforsinkelse",
        "entry_delay": "Indgangsforsinkelse",
        "trigger_timeout": "Udløsningstimeout",
        "lockout": "PIN-udelukkelse"
      },
      "messages": {
        "ready": "Klar",
        "readyToArm": "Klar til tilkobling",
        "sensorsActive": "{{count}} sensorer aktive",
        "sensorsActive_one": "{{count}} sensor aktiv",
        "noModesEnabled": "Ingen tilkoblingstilstande er aktiveret. Konfigurer tilstande i RUBISE Home Alarm.",
        "enterPin": "Indtast PIN",
        "pinRequired": "PIN påkrævet",
        "wrongPin": "Forkert PIN",
        "pinLocked": "PIN låst",
        "commandAccepted": "Kommando accepteret",
        "commandUnavailable": "Kommando utilgængelig",
        "commandNotAllowed": "Kommando ikke tilladt",
        "missingCode": "PIN påkrævet",
        "invalidPayload": "Ugyldig kommandonyttelast",
        "triggeredBy": "Udløst af {{sensor}}",
        "recentActivity": "Seneste aktivitet",
        "activeSensors": "Aktive sensorer",
        "lastAction": "Seneste handling",
        "sourceHealth": "Kildestatus",
        "configError": "Konfigurer en alarm_control_panel-entitet til dette kort.",
        "eventsUnavailable": "Live-opdateringer er utilgængelige; der kan være brug for polling som reserveløsning.",
        "safetyGestureEnabled": "Sikkerhedsbevægelse aktiveret"
      },
      "editor": {
        "layout": "Layout",
        "autoProfile": "Automatisk profil",
        "updateMode": "Opdateringstilstand",
        "pinEntryMode": "PIN-indtastningstilstand",
        "showRecentSensors": "Vis seneste sensorer",
        "showActiveSensors": "Vis aktive sensorer",
        "showZones": "Vis zoner",
        "showSourceHealth": "Vis kildestatus",
        "sosEnabled": "Sikkerhedsbevægelse",
        "sosGesture": "Bevægelse",
        "sosHoldSeconds": "Hold i sekunder",
        "activityTimeFormat": {
          "label": "Aktivitetstidspunkt",
          "elapsed": "Hvor længe siden",
          "clock": "Klokkeslæt",
          "both": "Begge"
        },
        "moreViewMode": {
          "label": "Visning af flere detaljer",
          "takeover": "Kortskærm",
          "dialog": "Popup"
        },
        "iconUrl": {
          "label": "Brugerdefineret ikon-URL",
          "description": "Valgfri billed-URL. Hvis den ikke er tilgængelig, bruges RUBISE-emblemet."
        },
        "hiddenAction": {
          "title": "Skjult handling",
          "enabled": "Aktivér skjult handling",
          "description": "Valgfri skjult bevægelse til nød-/SOS-handlinger uden at vise en synlig SOS-knap.",
          "gesture": "Bevægelse",
          "gestures": {
            "disabled": "Deaktiveret",
            "cornerTopLeft": "Hold øverste venstre hjørne",
            "cornerTopRight": "Hold øverste højre hjørne",
            "cornerBottomLeft": "Hold nederste venstre hjørne",
            "cornerBottomRight": "Hold nederste højre hjørne",
            "holdDisarm": "Hold Frakobl",
            "holdPinButton": "Hold tastaturknap"
          },
          "holdSeconds": "Holdetid",
          "pinButton": "Tastaturknap",
          "confirm": "Kræv bekræftelse",
          "disarmWarning": "Hvis Frakobl åbner PIN-bekræftelse, så konfigurer en tastaturknap-bevægelse som sikkerhedskopi."
        },
        "language": {
          "label": "Sprog",
          "auto": "Auto",
          "description": "Auto følger RUBISE-panelets sprog, når det er tilgængeligt, derefter Home Assistants sprog, med engelsk som reserve."
        }
      },
      "pin": {
        "code": "Kode",
        "enterCode": "Indtast kode",
        "enterCodeForAction": "Indtast kode for at {{action}}"
      },
      "status": {
        "ready": "Klar",
        "readyToArm": "Klar til tilkobling",
        "protected": "Beskyttet",
        "stateUnavailable": "Tilstand utilgængelig",
        "alarmTriggered": "Alarm udløst",
        "triggeredBy": "Udløst af {{sensor}}",
        "entryDelay": "Indgangsforsinkelse · {{time}}",
        "exitDelay": "Udgangsforsinkelse · {{time}}",
        "lockedOutRemaining": "Udelukket · {{time}}",
        "activeSensors": "{{count}} aktive sensorer",
        "activeSensors_one": "{{count}} aktiv sensor",
        "lastSensor": "Seneste sensor: {{sensor}}",
        "lastActivity": "Seneste aktivitet: {{sensor}}"
      },
      "sections": {
        "activeSensors": "Aktive sensorer",
        "recentActivity": "Seneste aktivitet"
      },
      "sensors": {
        "more": "+ {{count}} flere",
        "more_one": "+ {{count}} mere",
        "noneActive": "Ingen aktive sensorer",
        "noRecentActivity": "Ingen seneste aktivitet"
      },
      "more": {
        "showAll": "Vis alle",
        "back": "Tilbage",
        "close": "Luk",
        "recentActivityTitle": "Seneste aktivitet",
        "activeSensorsTitle": "Aktive sensorer",
        "count": "{{count}} elementer",
        "count_one": "{{count}} element"
      },
      "hiddenAction": {
        "ready": "Handling klar",
        "confirm": "Bekræft",
        "cancel": "Annuller",
        "sent": "Handling sendt",
        "failed": "Handlingen mislykkedes",
        "prompt": "Bekræft denne handling, eller annuller."
      },
      "sensorStates": {
        "open": "Åben",
        "closed": "Lukket",
        "detected": "Registreret",
        "clear": "I ro",
        "active": "Aktiv",
        "inactive": "Inaktiv",
        "wet": "Våd",
        "dry": "Tør",
        "on": "Til",
        "off": "Fra",
        "cleared": "Ryddet",
        "alarm": "Alarm",
        "triggered": "Udløst",
        "motion": "Bevægelse",
        "no_motion": "Ingen bevægelse",
        "normal": "Normal",
        "idle": "Inaktiv",
        "activity": "Aktivitet"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "Brugerdefineret sensor"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "Accepteret",
        "armingHome": "Tilkobler hjemme",
        "armingAway": "Tilkobler ude",
        "armingNight": "Tilkobler nat",
        "armingVacation": "Tilkobler ferie",
        "armingCustom": "Tilkobler tilpasset",
        "disarmed": "Frakoblet",
        "sending": "Sender...",
        "confirming": "Bekræfter...",
        "triggering": "Udløser...",
        "codeRequired": "Kode påkrævet",
        "invalidCode": "Ugyldig kode",
        "lockedOut": "Udelukket - {{time}}",
        "commandNotAllowed": "Kommando ikke tilladt",
        "cannotArmOpenSensors": "Kan ikke tilkoble - sensorer er åbne",
        "alarmUnavailable": "Alarm utilgængelig",
        "commandRejected": "Kommando afvist",
        "sosAcknowledged": "SOS kvitteret",
        "sosCleared": "SOS afsluttet"
      },
      "settings": {
        "title": "Oversigtskort",
        "description": "Konfigurer det kompakte alarmkort, der vises på fanen Oversigt.",
        "theme": {
          "label": "Korttema",
          "description": "Vælg den farvestil, som alarmkortet i Oversigt bruger.",
          "options": {
            "merlot": "Merlot",
            "rubise": "RUBISE",
            "blue": "Blå",
            "noir": "Noir",
            "red": "Rød",
            "gold": "Guld",
            "green": "Grøn",
            "pink": "Pink",
            "auto": "Auto"
          }
        },
        "matchThemeElements": {
          "label": "Tilpas kortets kontrolelementer til temaet",
          "description": "Anvend den valgte temafarve på handlingsknapper, tastaturaccenter, aktivitetspaneler, kanter og glød. Kritiske alarmtilstande bruger stadig advarselsfarver."
        },
        "themeGlow": {
          "label": "Temaglød",
          "description": "Giv kortet en blød glød og et strejf af temafarven. Slå fra for et almindeligt kort.",
          "options": {
            "off": "Fra",
            "soft": "Blød",
            "full": "Fuld"
          }
        },
        "showHeaderIcon": {
          "label": "Vis topikon",
          "description": "Vis RUBISE-emblemet eller dit eget billede ved siden af korttitlen."
        },
        "activeSensorLimit": {
          "label": "Viste aktive sensorer",
          "description": "Angiv 0 for at skjule Aktive sensorer. Brug højere værdier til monitor- eller vægpanellayout."
        },
        "recentActivityLimit": {
          "label": "Vist seneste aktivitet",
          "description": "Angiv 0 for at skjule Seneste aktivitet."
        },
        "keypadMode": {
          "label": "Tastaturadfærd",
          "description": "Vis altid er nyttigt til vægpaneler.",
          "options": {
            "auto": "Vis, når der er brug for det",
            "always": "Vis altid tastatur",
            "hidden": "Skjul tastatur"
          }
        },
        "pinPromptArm": {
          "label": "PIN-prompt ved tilkobling",
          "description": "Styrer, hvornår kortet beder om en PIN før tilkobling. PIN-kontrol i backend gælder stadig."
        },
        "pinPromptDisarm": {
          "label": "PIN-prompt ved frakobling",
          "description": "Styrer, hvornår kortet beder om en PIN før frakobling. PIN-kontrol i backend gælder stadig."
        },
        "pinPrompt": {
          "options": {
            "system": "Brug alarmindstillinger",
            "always": "Spørg altid først",
            "onReject": "Spørg kun, hvis det kræves"
          }
        },
        "fastFeedback": {
          "label": "Hurtig visuel feedback",
          "description": "Opdater kortet med det samme, mens du venter på, at Home Assistant bekræfter alarmtilstanden."
        },
        "showSensorSource": {
          "label": "Vis sensorkilde"
        },
        "showSensorDuration": {
          "label": "Vis sensorvarighed"
        },
        "layout": {
          "label": "Kortlayout",
          "description": "Vælg, hvor mange oplysninger alarmkortet i Oversigt viser.",
          "options": {
            "auto": "Auto",
            "compact": "Kompakt",
            "standard": "Standard",
            "monitor": "Monitor",
            "wallPanel": "Vægpanel"
          }
        },
        "pinTakeoverEnabled": {
          "label": "PIN-bekræftelsesskærm",
          "description": "Vis en fokuseret PIN-bekræftelsesskærm, før beskyttede alarmkommandoer sendes."
        },
        "pinTakeoverTimeout": {
          "label": "Timeout for PIN-bekræftelse",
          "description": "Hvor længe bekræftelsesskærmen forbliver åben, før den annulleres automatisk."
        },
        "keypadButtonSize": {
          "label": "Størrelse på tastaturknapper",
          "description": "Vælg den knapstørrelse, som alarmkortet i Oversigt bruger til tastaturet."
        },
        "keypadDensity": {
          "label": "Tastaturafstand",
          "description": "Vælg, hvor tæt tastaturknapperne sidder."
        },
        "unavailableGrace": {
          "label": "Henstandsperiode for utilgængelig",
          "description": "Behold kortets senest kendte tilstand synlig i så mange sekunder, mens Home Assistant genopretter forbindelsen. Angiv 0 for at vise utilgængelig med det samme."
        },
        "sos": {
          "title": "Visning af SOS / Tvang",
          "description": "Styr, hvordan Smart alarmkort viser aktive nødhændelser. Stille tvang forbliver skjult, medmindre det udtrykkeligt er aktiveret.",
          "showSosIncidents": {
            "label": "Vis SOS-hændelser",
            "description": "Vis synlige SOS- eller højlydte panikhændelser på kortet."
          },
          "showDuressIncidents": {
            "label": "Vis tvangshændelser",
            "description": "Vis stille tvangshændelser på dette kort. Lad den stå slået fra til delte eller offentlige dashboards."
          },
          "showButton": {
            "label": "Vis synlig SOS-knap",
            "description": "Tilføjer en SOS-knap, der skal holdes inde for at bekræfte. Den er slået fra som standard for at undgå utilsigtede panikhandlinger."
          },
          "holdSeconds": {
            "label": "Holdetid for SOS-knap",
            "description": "Hvor længe den synlige SOS-knap skal holdes inde, før bekræftelsen vises."
          },
          "showAcknowledge": {
            "label": "Vis handlingen Kvittér",
            "description": "Lad kortet kvittere aktive hændelser, når backend-politikken tillader det."
          },
          "showClear": {
            "label": "Vis handlingen Afslut",
            "description": "Lad kortet afslutte aktive hændelser, når backend-politikken tillader det."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "PIN-bekræftelsesskærm",
        "pinTakeoverTimeout": "Timeout for PIN-bekræftelse",
        "keypadButtonSize": "Størrelse på tastaturknapper",
        "keypadDensity": "Tastaturafstand",
        "advancedKeypad": "Tastaturindstillinger",
        "keypadMode": "Tastaturadfærd",
        "activeSensorLimit": "Viste aktive sensorer",
        "recentActivityLimit": "Vist seneste aktivitet"
      },
      "keypad": {
        "size": {
          "auto": "Auto",
          "small": "Lille",
          "medium": "Mellem",
          "large": "Stor",
          "xl": "Ekstra stor",
          "custom": "Brugerdefineret"
        },
        "density": {
          "compact": "Kompakt",
          "balanced": "Afbalanceret",
          "comfortable": "Komfortabel"
        }
      },
      "takeover": {
        "title": "Bekræft kommando",
        "prompt": "Indtast en gyldig PIN for at bekræfte {{action}}.",
        "cancel": "Annuller",
        "ok": "OK",
        "timeout": "Annulleres om {{seconds}} s",
        "accepted": "Kommando accepteret",
        "cancelled": "PIN-indtastning annulleret",
        "expired": "PIN-indtastningen fik timeout",
        "invalidPin": "Ugyldig PIN",
        "lockedOut": "Udelukket",
        "commandRejected": "Kommando afvist"
      },
      "layouts": {
        "monitorLabel": "Sensormonitor",
        "recentCount": "{{count}} seneste",
        "recentCount_one": "{{count}} seneste"
      },
      "pin": {
        "sosControlGeneric": "Handling tilgængelig - indtast kontrol-PIN",
        "sosControlAcknowledge": "SOS aktiv - indtast SOS-kontrol-PIN for at kvittere",
        "sosControlClear": "SOS aktiv - indtast SOS-kontrol-PIN for at afslutte",
        "sosControlAcknowledgeThenClear": "SOS aktiv - indtast SOS-kontrol-PIN for at kvittere. Indtast igen for at afslutte."
      },
      "unavailable": {
        "stateUnavailable": "Tilstand utilgængelig",
        "reconnecting": "Genopretter forbindelse...",
        "lastKnown": "Senest kendt",
        "reconnectingLastKnown": "Genopretter forbindelse... viser senest kendte tilstand.",
        "commandNotSent": "Kommandoen kunne ikke sendes. Home Assistant genopretter forbindelsen."
      },
      "sos": {
        "title": "SOS-hændelse aktiv",
        "duressTitle": "Nødhændelse aktiv",
        "active": "Aktiv",
        "acknowledged": "Kvitteret",
        "activeFor": "aktiv i {{time}}",
        "source": "Kilde: {{source}}",
        "acknowledge": "Kvittér",
        "acknowledgeWithPin": "Kvittér med PIN",
        "clear": "Afslut",
        "clearWithPin": "Afslut med PIN",
        "acknowledgeCommand": "Kvittér SOS-hændelse",
        "clearCommand": "Afslut SOS-hændelse",
        "noActiveIncident": "Ingen aktiv SOS-hændelse",
        "button": "SOS",
        "buttonAria": "Hold nede for at starte SOS-nødsituation",
        "buttonHold": "Hold i {{seconds}} s",
        "behaviors": {
          "silent_duress": "Stille tvang",
          "silent_disarm": "Stille tvang",
          "loud_panic": "Højlydt panik",
          "incident_only": "Kun hændelse",
          "trigger_alarm": "Udløs alarm",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "Stadig åbne",
        "consequenceBypass": "Hvis de stadig er åbne, når alarmen tilkobles, omgås de, indtil de lukkes.",
        "consequenceViolation": "Hvis de stadig er åbne, når alarmen tilkobles, udløser de alarmen.",
        "armAnyway": "Tilkobl alligevel",
        "cancel": "Annuller",
        "cancelled": "Tilkobling annulleret.",
        "armingWithOpen": "Tilkobler. Stadig åbne: {{sensors}}",
        "bypassed": "Omgået, indtil de lukkes: {{sensors}}",
        "verificationFailed": "Kunne ikke kontrollere døre og vinduer.",
        "unavailableSensor": "{{name}} (utilgængelig)"
      }
    },
    "alarmCard": {
      "title": "Alarmkort",
      "description": "Registrer RUBISE-kortressourcen, kopiér dashboardskabeloner, og administrer reservestandarder for minimalt konfigurerede kort.",
      "sections": {
        "appearance": {
          "title": "Kortets reserveudseende",
          "description": "Styr, hvordan RUBISE's brugerdefinerede alarmkort vises på dashboards."
        },
        "content": {
          "title": "Reserveindhold i dashboardet",
          "description": "Vælg, hvor mange sensoroplysninger der vises i kortet."
        },
        "keypad": {
          "title": "Reservetastatur og PIN",
          "description": "Konfigurer, hvordan kortet beder om og viser PIN-indtastning."
        },
        "setup": {
          "title": "Opsætning af smartkort",
          "description": "Registrer den brugerdefinerede kortressource, og gennemgå vejledningen til manuel opsætning."
        },
        "manual": {
          "title": "Manuel opsætning",
          "description": "Kopiér ressource-URL'en eller kort-YAML'en, hvis du hellere vil sætte kortet op selv."
        }
      },
      "setupGuidance": {
        "title": "Opsætningsvejledning",
        "description": "Registrer ressourcen, genstart eller genindlæs Home Assistant, og føj derefter hvert RUBISE-kort til og konfigurer det i dashboardets kortredigering.",
        "perCard": "Hvert dashboardkort kan have sit eget layout, sin egen størrelse, sit eget tema, sin egen tastaturadfærd og sin egen sensorvisning.",
        "globalFallback": "Globale indstillinger er kun reservestandarder. Indstillinger pr. kort har forrang."
      },
      "templates": {
        "title": "Kortskabeloner",
        "description": "Kopiér en YAML-startkonfiguration til forskellige typer dashboards.",
        "standard": "Standard dashboardkort",
        "mobile": "Kompakt mobilkort",
        "wall": "Kort til tablet / vægpanel",
        "monitor": "Sensormonitorkort",
        "compatibility": "Kompatibilitetskort",
        "copy": "Kopiér YAML",
        "copied": "Kopieret"
      },
      "everyday": {
        "description": "Standarder for alle RUBISE-kort. Et kort kan tilsidesætte dem i sin dashboardeditor."
      },
      "globalFallback": {
        "title": "Globale reservestandarder",
        "description": "Bruges kun, når et enkelt RUBISE-kort ikke definerer sine egne indstillinger. Konfigurer hvert kort fra dashboardeditoren for layout pr. enhed.",
        "advanced": "Avancerede reservestandarder"
      },
      "smartSetup": {
        "title": "Smart RUBISE Home Alarm-kort",
        "description": "Registrer RUBISE-kortressourcen, og genstart eller genindlæs derefter Home Assistant, før du føjer kortet til dit dashboard.",
        "resource": {
          "title": "Kortressource",
          "register": "Registrer ressource til Smart kort",
          "check": "Kontrollér ressource",
          "installed": "Installeret",
          "missing": "Mangler",
          "reloadRequired": "Registreret",
          "manualRequired": "Manuel opsætning påkrævet",
          "unknown": "Ukendt",
          "registered": "Registreret",
          "refreshNotice": "Ressourcen er registreret. Genstart eller genindlæs Home Assistant, før du føjer RUBISE-kortet til dashboardeditoren.",
          "reloadNotice": "Genstart eller genindlæs Home Assistant, før du føjer RUBISE-kortet til dashboardeditoren.",
          "refreshHelp": "Hvis kortet ikke vises i kortvælgeren, så genstart eller genindlæs Home Assistant, og åbn derefter dashboardeditoren igen.",
          "refreshButton": "Genindlæs Home Assistant",
          "refreshConfirm": "Genindlæse Home Assistant nu? Ikke-gemte ændringer i dashboardet kan gå tabt."
        },
        "suggestions": {
          "title": "Forslag til opsætning",
          "expert": {
            "title": "Ekspert",
            "description": "Registrer kortressourcen, og føj derefter kortet manuelt til et vilkårligt dashboard."
          },
          "recommended": {
            "title": "Anbefalet",
            "description": "Brug RUBISE-smartkortet som dit primære alarmkort. Føj det manuelt til Oversigt, efter du har registreret ressourcen. Du kan selv fjerne eller skjule Home Assistants standardalarmkort, hvis du kun vil have ét synligt kort."
          },
          "compatibility": {
            "title": "Kompatibilitet",
            "description": "Brug begge kort. Lad Home Assistants standardalarmkort være synligt, og føj RUBISE-smartkortet ved siden af."
          }
        },
        "manual": {
          "title": "Manuel kortopsætning",
          "subtitle": "Ressource-URL og eksempel på YAML til avanceret/manuel opsætning.",
          "resourceUrl": "Ressource-URL",
          "resourceType": "Ressourcetype",
          "module": "JavaScript-modul",
          "cardYaml": "Kort-YAML",
          "copyResource": "Kopiér ressource-URL",
          "copyYaml": "Kopiér kort-YAML",
          "copied": "Kopieret"
        }
      },
      "header": {
        "title": "Alarmkort",
        "description": "Registrer RUBISE-kortressourcen, genstart eller genindlæs Home Assistant, og føj derefter hvert RUBISE-kort til og konfigurer det i dashboardets kortredigering.",
        "guidance": "Hvert dashboardkort kan have sit eget layout, sin egen størrelse, sit eget tema, sin egen tastaturadfærd og sin egen sensorvisning. Indstillinger pr. kort har forrang."
      }
    },
    "severity": {
      "info": "Info",
      "warning": "Advarsel",
      "critical": "Kritisk",
      "emergency": "Nødsituation"
    },
    "sos": {
      "title": "SOS / Tvang",
      "description": "Konfigurer stille tvang, panikhandlinger, kilder kun til nødsituationer, hændelsesunderretninger og eksterne SOS-automatiseringshændelser.",
      "status": {
        "disabled": "Deaktiveret",
        "ready": "Klar",
        "active": "Aktiv hændelse",
        "acknowledged": "Kvitteret"
      },
      "profiles": {
        "duress": "Tvang",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "Stille tvang",
        "loudPanic": "Højlydt panik",
        "incidentOnly": "Kun hændelse",
        "triggerAlarm": "Udløs alarm",
        "silentDuressDescription": "Holder de almindelige alarmflader rolige, mens der oprettes en skjult nødhændelse, og betroede mål får besked.",
        "loudPanicDescription": "Opretter en synlig nødhændelse og sender nødunderretninger. Den kan kombineres med sirener eller nødhandlinger.",
        "incidentOnlyDescription": "Opretter og giver besked om en SOS/Tvang-hændelse uden at ændre alarmtilstanden.",
        "triggerAlarmDescription": "Opretter en SOS/Tvang-hændelse og udløser alarmen gennem den normale alarmpipeline.",
        "silent_duress": {
          "label": "Stille tvang",
          "description": "Holder de almindelige alarmflader rolige, mens der oprettes en skjult nødhændelse, og betroede mål får besked."
        },
        "loud_panic": {
          "label": "Højlydt panik",
          "description": "Opretter en synlig nødhændelse og sender nødunderretninger. Den kan kombineres med sirener eller nødhandlinger."
        },
        "incident_only": {
          "label": "Kun hændelse",
          "description": "Opretter og giver besked om en SOS/Tvang-hændelse uden at ændre alarmtilstanden."
        },
        "trigger_alarm": {
          "label": "Udløs alarm",
          "description": "Opretter en SOS/Tvang-hændelse og udløser alarmen gennem den normale alarmpipeline."
        }
      },
      "behavior": {
        "title": "Adfærd",
        "guideTitle": "Adfærdsvejledning"
      },
      "fields": {
        "clearAtPanelHelp": "En tvangs- eller SOS-PIN starter en hændelse, og en almindelig PIN, der indtastes på et fysisk panel, afslutter den, uanset hvad denne indstilling siger.",
        "enabled": "Aktivér SOS / Tvang",
        "enabledHelp": "Lader nød-PIN-koder, konfigurerede kilder, kortbevægelser og hardwarepaneler oprette SOS / Tvang-hændelser.",
        "defaultDuressBehavior": "Standardadfærd ved tvang",
        "defaultDuressBehaviorHelp": "Stille tvang holder de almindelige alarmflader rolige, mens betroede mål får besked.",
        "defaultSosBehavior": "Standardadfærd ved SOS",
        "defaultSosBehaviorHelp": "Højlydt panik er til udtrykkelige nødsignaler og kan konfigureres til at udløse alarmen.",
        "blockAudibleDuringDuress": "Hold automatiseringer stille under tvang",
        "blockAudibleDuringDuressHelp": "Mens en tvangshændelse er aktiv, springer automatiseringer trin over, der giver lyd, som sirener, højttalere og talte beskeder. Lys, webhooks og underretninger kører stadig. Hvis du slår dette fra, kan en automatisering få en sirene til at lyde og afsløre, at nogen har bedt om hjælp.",
        "unknownSoundTitle": "RUBISE kan ikke se, om disse trin giver lyd",
        "unknownSoundBody": "Disse automatiseringstrin kører videre under tvang. Hvis et af dem styrer en sirene eller højttaler, kan det afsløre, at nogen har bedt om hjælp. Kontrollér hvert enkelt, og fjern ethvert trin, der giver lyd.",
        "unknownSoundMore": "Og {{count}} flere.",
        "unknownSoundMore_one": "Og {{count}} mere.",
        "includeDuressDetailsInEvents": "Medtag tvangsdetaljer i hændelser",
        "includeDuressDetailsInEventsHelp": "Slået fra som standard, så Home Assistant-hændelser, MQTT og ESPHome-noder viser en tvangshændelse som en almindelig stille SOS. Slå kun dette til til privat overvågning: alt, der abonnerer på Home Assistant-hændelser eller MQTT, kan så se, at tvang blev brugt. Reaktioner på »SOS afsluttet« kører aldrig for en tvangshændelse, heller ikke med dette slået til."
      },
      "incident": {
        "title": "Aktuel hændelsesstatus",
        "none": "Ingen aktiv SOS-hændelse.",
        "activeTitle": "Nødhændelse aktiv",
        "acknowledgedTitle": "Nødhændelse kvitteret",
        "started": "Startet {{time}}",
        "source": "Kilde: {{source}}",
        "clearHelp": "Afslutning stopper gentagne underretninger og registrerer, hvem der løste nødsituationen.",
        "acknowledgedBy": "Kvitteret af {{actor}} kl. {{time}}",
        "acknowledgeHelp": "Kvittering registrerer, at en administrator har set hændelsen. Hændelsen forbliver aktiv, indtil den afsluttes.",
        "acknowledgeDialogHelp": "Indtast en administrator-PIN eller en aktiveret kontrol-PIN for SOS-hændelser for at kvittere for denne hændelse.",
        "acknowledgeAdminPinHelp": "Indtast en administrator-PIN eller en gyldig kontrol-PIN for SOS-hændelser, som må kvittere for hændelser.",
        "clearAdminPinHelp": "Indtast en administrator-PIN eller en gyldig kontrol-PIN for SOS-hændelser, som må afslutte hændelser."
      },
      "pins": {
        "title": "PIN-indstillinger",
        "duressTitle": "Tvangs-PIN",
        "duressDescription": "Brug denne, når nogen tvinges til at frakoble alarmen. Systemet kan se ud til at frakoble normalt, mens betroede kontakter får besked i stilhed, og en Tvang-hændelse registreres.",
        "sosTitle": "SOS-PIN",
        "sosDescription": "Brug denne til udtrykkelig panik- eller nødaktivering. Den kan oprette højlydt panik, udløse alarmen eller oprette en nødsituation kun som hændelse, afhængigt af den valgte adfærd.",
        "defaultWarning": "Standard nød-PIN-koder er lette at gætte. Skift tvangs-PIN, SOS-PIN og kontrol-PIN for SOS-hændelser, før du stoler på SOS / Tvang-tilstand, eller markér »Jeg forstår« for at tillade standard-PIN-koder til test.",
        "newDuressPin": "Ny tvangs-PIN",
        "newSosPin": "Ny SOS-PIN",
        "duressDefaultPin": "Standard tvangs-PIN: {{pin}}",
        "sosDefaultPin": "Standard SOS-PIN: {{pin}}",
        "defaultPinHelp": "Skift denne PIN, før du stoler på nødtilstanden. Standard nød-PIN-koder skal ændres eller udtrykkeligt bekræftes, før du aktiverer.",
        "confirmDefaultPin": "Jeg forstår og tillader standard nød-PIN-koder",
        "incidentControlSection": "Hændelseskontrol",
        "incidentControlTitle": "Kontrol-PIN for SOS-hændelser",
        "incidentControlDescription": "Valgfri PIN, der bruges til at kvittere eller afslutte en aktiv SOS/Tvang-hændelse fra det almindelige alarmtastatur. Denne PIN udløser ikke SOS. Den virker kun, mens en SOS/Tvang-hændelse er aktiv.",
        "incidentControlDefaultPin": "Standard kontrol-PIN for SOS-hændelser: {{pin}}",
        "incidentControlMode": "Når denne PIN indtastes",
        "incidentControlModeHelp": "Vælg, hvad denne PIN gør, mens en SOS/Tvang-hændelse er aktiv.",
        "incidentControlModeHelpAcknowledgeThenClear": "Den første gyldige indtastning kvitterer den aktive hændelse og sætter påmindelser på pause. En anden gyldig indtastning afslutter den.",
        "incidentControlModes": {
          "disabled": "Gør ingenting / Deaktiveret",
          "acknowledge": "Kvittér hændelse",
          "clear": "Afslut hændelse",
          "acknowledgeThenClear": "Kvittér først, afslut ved anden indtastning"
        },
        "newIncidentControlPin": "Ny kontrol-PIN for SOS-hændelser",
        "adminPinDialogHelp": "Indtast en eksisterende administrator-PIN for at godkende denne ændring af nød-PIN.",
        "defaultPinChanged": "Standard-PIN-koden er skiftet.",
        "offWarning": "SOS / Tvang er slået fra, så disse PIN-koder gør ikke noget endnu."
      },
      "notifications": {
        "title": "Underretninger og eskalering",
        "severity": "Alvorlighed",
        "severityHelp": "Styrer, hvordan SOS/Tvang-underretninger leveres af den eksisterende underretningsmotor, herunder regler for lyd, vibration og lydstyrketilsidesættelse pr. enhed.",
        "repeatUntil": "Gentag underretninger",
        "repeatUntilHelp": "Styrer, hvornår nødpåmindelser stopper.",
        "repeatInterval": "Gentagelsesinterval (sekunder)",
        "repeatIntervalHelp": "Mindst 30 sekunder. Standarden er 300 sekunder.",
        "groupsHelp": "Underretningsgrupper, der modtager SOS / Tvang-hændelser.",
        "devicesHelp": "Direkte underretningsenheder, der modtager SOS / Tvang-hændelser.",
        "volumeOverrideTitle": "Lydstyrketilsidesættelse",
        "volumeOverrideHint": "Lydstyrketilsidesættelse styres pr. enhed under Underretninger > Enheder.",
        "openDevices": "Åbn underretningsenheder",
        "peopleLabel": "Personer, der skal underrettes",
        "peopleHelp": "Hver person underrettes på alle de telefoner, der er tildelt vedkommende. En telefon med begge apps underrettes kun én gang, via RUBISE-appen.",
        "personNoPhone": "Ingen telefon tildelt. Tildel en under Brugere.",
        "noPeople": "Der er ingen aktiverede brugere endnu. Tilføj personer under Brugere.",
        "moreTargets": "Andre modtagere",
        "moreTargetsCount": "Andre modtagere ({{count}} valgt)",
        "moreTargetsCount_one": "Andre modtagere ({{count}} valgt)",
        "moreTargetsHelp": "Notifikationsgrupper og enkelte telefoner, til installationer der ikke bygger på personer.",
        "volumeOverrideCompanionHint": "Gælder kun for telefoner med Companion-appen og indstilles pr. enhed under Notifikationer > Enheder. Telefoner med RUBISE-appen bruger den alarmlyd, der er indstillet i appen."
      },
      "repeat": {
        "never": "Gentag ikke",
        "acknowledged": "Indtil kvitteret",
        "cleared": "Indtil afsluttet"
      },
      "sources": {
        "title": "Nødkilder",
        "description": "Dedikerede sensorer og hardwareinput kan oprette SOS / Tvang-hændelser uden at blive almindelige alarmkontroller.",
        "addTitle": "Tilføj nødkilde",
        "editTitle": "Rediger nødkilde",
        "profile": "Profil",
        "behavior": "Adfærd",
        "participation": "Alarmdeltagelse",
        "emergencyOnly": "Kilde kun til nødsituationer",
        "alsoAlarmSensor": "Også alarmsensor",
        "emergencyOnlyHelp": "Kilder kun til nødsituationer flyttes til en skjult SOS-zone, der ikke udløser. Brug »også alarmsensor« kun, hvis det samme input skal deltage i de almindelige alarmtilstande."
      },
      "actions": {
        "acknowledge": "Kvittér",
        "clearIncident": "Afslut hændelse",
        "setDuressPin": "Angiv tvangs-PIN",
        "setSosPin": "Angiv SOS-PIN",
        "addSource": "Tilføj kilde",
        "testDuress": "Test tvangshændelse",
        "testSos": "Test SOS-hændelse",
        "setIncidentControlPin": "Angiv SOS-kontrol-PIN"
      },
      "recent": {
        "title": "Seneste hændelser",
        "empty": "Ingen seneste hændelser at vise.",
        "description": "Seneste SOS/Tvang-aktivitet vises til hurtig gennemgang. Revisionsposter bevares, selv når denne liste ryddes.",
        "displayWindow": "Visningsvindue for seneste hændelser",
        "displayWindowHelp": "Styrer, hvor længe afsluttede hændelser forbliver synlige på denne liste. Det sletter ikke revisionsposter.",
        "displayWindow7": "7 dage",
        "displayWindow14": "14 dage",
        "displayWindow30": "30 dage",
        "displayWindowAll": "Alle",
        "clear": "Ryd seneste hændelser",
        "clearConfirmTitle": "Rydde seneste hændelser?",
        "clearConfirmBody": "Dette skjuler kun afsluttede hændelser fra listen over seneste SOS / Tvang. Revisionsposter og alarmhistorik bevares.",
        "emptyAfterClear": "Afsluttede hændelser bevares stadig i revisionshistorikken."
      },
      "audit": {
        "sos_triggered": "Hændelse oprettet",
        "sos_cleared": "Hændelse afsluttet",
        "sos_acknowledged": "Hændelse kvitteret",
        "sos_pin_changed": "SOS-PIN ændret",
        "duress_pin_changed": "Tvangs-PIN ændret",
        "sos_clear_policy_changed": "Afslutningspolitik ændret",
        "ack_clear_pin_changed": "Kontrol-PIN for SOS-hændelser ændret",
        "sos_acknowledged_by_incident_control_pin": "Hændelse kvitteret med kontrol-PIN for SOS-hændelser",
        "sos_cleared_by_incident_control_pin": "Hændelse afsluttet med kontrol-PIN for SOS-hændelser",
        "sos_incident_control_pin_rejected": "Kontrol-PIN for SOS-hændelser afvist",
        "sos_notification_action_rejected": "SOS-underretningshandling afvist",
        "sos_audible_action_blocked": "Automatiseringstrin holdt stille under tvang"
      },
      "errors": {
        "pinMin6": "Nød-PIN skal have mindst 6 cifre",
        "pickSource": "Vælg først en administreret nødkilde",
        "confirmDefaultDuressPin": "Skift tvangs-PIN'en, eller markér »Jeg forstår«, før du aktiverer tvangs-PIN.",
        "confirmDefaultSosPin": "Skift SOS-PIN'en, eller markér »Jeg forstår«, før du aktiverer SOS-PIN.",
        "confirmDefaultIncidentControlPin": "Skift kontrol-PIN'en for SOS-hændelser, eller markér »Jeg forstår«, før du aktiverer den."
      },
      "haEvents": {
        "title": "Home Assistant-hændelser",
        "description": "SOS/Tvang-hændelser udsender også Home Assistant-hændelser, så avancerede brugere kan bygge automatiseringer uden for RUBISE Home Alarm.",
        "expand": "Vis hændelsesnavne"
      },
      "incidents": {
        "duressCreated": "Tvangshændelse oprettet",
        "sosCreated": "SOS-hændelse oprettet",
        "cleared": "SOS-hændelse afsluttet",
        "acknowledged": "SOS-hændelse kvitteret",
        "event": "SOS / Tvang-hændelse",
        "testIncident": "Testhændelse",
        "sourceLine": "Kilde: {{source}}",
        "actorLine": "Kilde: {{source}} · Af: {{actor}}",
        "statusCreated": "Aktiv",
        "statusAcknowledged": "Kvitteret",
        "statusCleared": "Afsluttet",
        "acknowledgeAdminPinHelp": "Indtast en administrator-PIN eller en gyldig kontrol-PIN for SOS-hændelser, som må kvittere for hændelser.",
        "clearAdminPinHelp": "Indtast en administrator-PIN eller en gyldig kontrol-PIN for SOS-hændelser, som må afslutte hændelser.",
        "statusHeldBack": "Holdt stille"
      },
      "readiness": {
        "title": "Beredskab til nødsituationer",
        "description": "Brug denne tjekliste, før du stoler på SOS / Tvang i en rigtig nødsituation. Det er kun en vejledning; backend håndhæver stadig alle sikkerhedsregler.",
        "readyBadge": "Klar",
        "summaryReady": "De centrale indstillinger for SOS / Tvang ser klar ud.",
        "summaryWarnings": "{{count}} punkter skal måske gennemgås, før du stoler på dette.",
        "summaryWarnings_one": "{{count}} punkt skal måske gennemgås, før du stoler på dette.",
        "privacyTitle": "Privatliv ved stille tvang",
        "privacyDesc": "Stille tvang holder de almindelige alarmflader rolige. Administrator-/konfigurationsfladen kan stadig vise hændelser af hensyn til sikkerhed og revision.",
        "systemEnabledTitle": "SOS / Tvang aktiveret",
        "systemEnabledDesc": "Nød-PIN-koder, kilder, bevægelser og panelintentioner kan oprette hændelser.",
        "systemDisabledTitle": "SOS / Tvang deaktiveret",
        "systemDisabledDesc": "Nødsignaler opretter ikke SOS / Tvang-hændelser, før funktionen er aktiveret.",
        "duressReadyTitle": "Tvangs-PIN klar",
        "duressReadyDesc": "Tvangs-PIN'en er aktiveret og bruger ikke standard nød-PIN.",
        "duressDefaultTitle": "Tvangs-PIN er stadig standard",
        "duressDefaultDesc": "Skift tvangs-PIN'en, eller bekræft udtrykkeligt standarden, før du aktiverer dette til rigtig brug.",
        "duressDisabledTitle": "Tvangs-PIN deaktiveret",
        "duressDisabledDesc": "Tvungen frakobling via PIN er slået fra. Andre nødkilder kan stadig bruges, hvis de er aktiveret.",
        "sosReadyTitle": "SOS-PIN klar",
        "sosReadyDesc": "SOS-PIN'en er aktiveret og bruger ikke standard nød-PIN.",
        "sosDefaultTitle": "SOS-PIN er stadig standard",
        "sosDefaultDesc": "Skift SOS-PIN'en, eller bekræft udtrykkeligt standarden, før du aktiverer dette til rigtig brug.",
        "sosDisabledTitle": "SOS-PIN deaktiveret",
        "sosDisabledDesc": "Udtrykkelig nødaktivering via SOS-PIN er slået fra. Andre nødkilder kan stadig bruges, hvis de er aktiveret.",
        "notificationsReadyTitle": "Underretninger tilgængelige",
        "notificationsReadyDesc": "SOS / Tvang kan bruge den eksisterende underretningsmotor og enhedernes leveringsregler.",
        "notificationsDisabledTitle": "Underretninger deaktiveret",
        "notificationsDisabledDesc": "Nødhændelser kan stadig registreres, men underretninger når muligvis ikke nogen.",
        "targetsReadyTitle": "Underretningsmål valgt",
        "targetsReadyDesc": "Konfigurerede grupper eller enheder modtager SOS / Tvang-underretninger.",
        "targetsMissingTitle": "Ingen SOS / Tvang-mål valgt",
        "targetsMissingDesc": "Vælg mindst én underretningsgruppe eller enhed, så betroede kontakter bliver advaret.",
        "testReadyTitle": "Test sendt for nylig",
        "testReadyDesc": "En SOS / Tvang-test fra konfigurationspanelet findes i revisionsloggen.",
        "testMissingTitle": "Ingen nylig test fundet",
        "testMissingDesc": "Send en testhændelse, når du har konfigureret mål og enhedernes leveringsadfærd.",
        "repeatReadyTitle": "Gentagne påmindelser aktiveret",
        "repeatReadyDesc": "Aktive hændelser gentages, indtil den konfigurerede stopbetingelse.",
        "repeatOffTitle": "Gentagne påmindelser slået fra",
        "repeatOffDesc": "Nødunderretninger sendes én gang, medmindre en anden hændelseshandling sker.",
        "clearProtectedTitle": "Afslutning kræver administrator-PIN",
        "clearProtectedDesc": "Afslutning af en aktiv hændelse kræver administratorbekræftelse.",
        "clearUnprotectedTitle": "Afslutning kræver ikke administrator-PIN",
        "clearUnprotectedDesc": "Hændelser kan afsluttes fra dette panel uden at indtaste en administrator-PIN.",
        "sourcesReadyTitle": "Nødkilder konfigureret",
        "sourcesReadyDesc": "Mindst én dedikeret sensor eller hardwarekilde kan oprette hændelser.",
        "sourcesMissingTitle": "Ingen nødkilder konfigureret",
        "sourcesMissingDesc": "Det er i orden, hvis du kun bruger nød-PIN-koder eller kortbevægelser.",
        "warningBadgeOne": "1 punkt",
        "warningBadgeMany": "{{count}} punkter",
        "warningBadgeMany_one": "{{count}} punkt",
        "summaryWarningOne": "1 punkt skal måske gennemgås, før du stoler på dette."
      },
      "testing": {
        "title": "Test og forhåndsvisning af levering",
        "summary": "Se, hvem der får besked, og send bevidste testhændelser.",
        "description": "Brug dette, før du stoler på SOS / Tvang. Tests opretter revisionsposter, men er markeret som tests fra konfigurationspanelet.",
        "severity": "Alvorlighed",
        "targets": "Giver besked til",
        "repeat": "Gentagelsespolitik",
        "lastTest": "Seneste test",
        "noLastTest": "Ingen testhændelse sendt endnu",
        "lastTestBadge": "Testet",
        "noTestBadge": "Ikke testet",
        "noTargets": "Ingen mål valgt",
        "moreTargets": "+ {{count}} flere",
        "moreTargets_one": "+ {{count}} mere",
        "deliveryTitle": "Leveringsadfærd for enheder",
        "deliveryDesc": "SOS / Tvang bruger den eksisterende underretningsmotor, herunder indstillinger for lyd, vibration, sprog og lydstyrketilsidesættelse pr. enhed.",
        "confirm": "Dette sender rigtige underretninger til alle, der modtager SOS / Tvang-hændelser, og opretter en testhændelse. Afslut den, når du er færdig.",
        "send": "Send test"
      },
      "escalation": {
        "summary": "Eskalering af SOS / Tvang konfigureres under Underretninger. Den kører kun, hvis en hændelse forbliver aktiv efter eskaleringsforsinkelsen.",
        "openSettings": "Åbn eskaleringsindstillinger"
      },
      "acknowledgement": {
        "title": "Adfærd ved kvittering",
        "description": "Kvittering bekræfter, at hændelsen er set. Den afslutter ikke selv nødsituationen.",
        "stopReminders": "Kvittering stopper gentagne påmindelser",
        "stopRemindersHelp": "Slået til som standard. Hændelsen forbliver aktiv, men påmindelser stopper efter kvittering.",
        "stopEscalation": "Kvittering stopper eskalering",
        "stopEscalationHelp": "Slået fra som standard. Lad eskaleringen være aktiv, medmindre dit forløb betragter kvittering som nok til at stoppe eskalering.",
        "sendConfirmation": "Send bekræftelse af kvittering",
        "sendConfirmationHelp": "Send en bekræftelse af resultatet tilbage til den enhed, der kvitterede for hændelsen, når bekræftelser, der kan handles på, er aktiveret.",
        "requirePin": "Kræv PIN for at kvittere",
        "requirePinHelp": "Når det er aktiveret, kræver kvittering fra dette panel en administrator-PIN eller en aktiveret kontrol-PIN for SOS-hændelser."
      },
      "recipients": {
        "title": "Hvem får besked",
        "noOneElse": "Ingen andre ville få besked. Tilføj en anden telefon eller person.",
        "noOneElseHelp": "Du kan stadig gemme. Et hjem med én person kan stole på sirener eller automatiseringer.",
        "affected": "Påvirker: {{ways}}",
        "checking": "Tjekker, hvem der ville få besked...",
        "unavailable": "Kunne ikke tjekke, hvem der ville få besked.",
        "unavailableHelp": "Dette bekræfter ikke, at nogen ville få besked.",
        "nobodyElse": "Ingen andre",
        "viaEscalation": "{{name}} (senere, hvis ikke afsluttet)",
        "noWays": "Der er endnu ingen måde at starte SOS på.",
        "phoneWay": "SOS-knap på {{name}}",
        "pill": "Tjek, hvem der får besked",
        "personNoPhone": "{{name}} har ingen telefon, der kan modtage alarmnotifikationer.",
        "personDisabled": "{{name}} er deaktiveret eller findes ikke længere."
      },
      "guide": {
        "howItEnds": "For at afslutte en hændelse skal du indtaste en almindelig PIN på et vægpanel eller tastatur, også selvom alarmen allerede viser Frakoblet.",
        "open": "Guidet opsætning",
        "stepOf": "Trin {{step}} af {{total}}: {{title}}",
        "stepStart": "Hvordan den starter",
        "stepAction": "Hvad den gør",
        "stepWho": "Hvem får besked",
        "stepTest": "Sikker test",
        "testHelp": "Dette sender en testbesked til disse telefoner. Ingen sirene, ingen alarm og ingen hændelse.",
        "testSend": "Send test",
        "checkReceipts": "Kontrollér kvitteringer",
        "sent": "Sendt",
        "received": "Modtaget",
        "unknown": "Ikke bekræftet",
        "failed": "Ikke modtaget",
        "cooldown": "Vent et par sekunder, og prøv igen.",
        "testFailed": "Testen kunne ikke sendes."
      }
    },
    "setupWizard": {
      "title": "Guidet alarmopsætning",
      "description": "Konfigurer brugere, zoner, tilstande, underretningsmål, RUBISE App-telefoner, SOS, Enheder/kameraer og et sensorkort — med de fulde faner ét klik væk.",
      "loading": "Indlæser opsætningsstatus...",
      "exit": "Luk",
      "back": "Tilbage",
      "next": "Næste",
      "skip": "Spring over for nu",
      "finish": "Afslut gennemgang af opsætningen",
      "notCompleted": "Opsætningsguiden er endnu ikke gennemført.",
      "lastCompleted": "Sidst gennemført: {{time}}",
      "stepProgress": "Trin {{current}} af {{total}}",
      "testResult": "{{status}} kl. {{time}}",
      "overviewPrompt": {
        "title": "Afslut guidet alarmopsætning",
        "description": "En kort guide kontrollerer brugere, zoner, tilkoblingstilstande, underretninger, RUBISE App-telefoner, SOS / Tvang, historik, Enheder/kameraer, og hvordan sensorer tilføjes.",
        "start": "Start guidet opsætning",
        "dismiss": "Afvis"
      },
      "status": {
        "ready": "Klar",
        "warning": "Skal gennemgås",
        "missing": "Mangler",
        "optional": "Valgfrit",
        "skipped": "Sprunget over"
      },
      "overall": {
        "ready": {
          "title": "Opsætningen ser klar ud",
          "description": "De påkrævede kontroller af alarmopsætningen blev bestået. Valgfrie punkter kan stadig finpudses senere."
        },
        "warning": {
          "title": "Opsætningen kan bruges, men har punkter til gennemgang",
          "description": "Intet påkrævet opsætningspunkt mangler, men ét eller flere områder bør testes eller gennemgås, før du stoler på systemet."
        },
        "missing": {
          "title": "Opsætningen mangler stadig påkrævede punkter",
          "description": "Fuldfør de manglende punkter, før du stoler på RUBISE Home Alarm som beskyttelse."
        }
      },
      "steps": {
        "users": {
          "short": "Brugere",
          "title": "Brugere og PIN-koder",
          "description": "Sørg for, at mindst én aktiveret administrator kan administrere og gendanne alarmen.",
          "helper": "Opret en administratorbruger med en PIN eller en understøttet legitimationsoplysning. PIN-værdier skrives gennem de samme sikre bruger-API'er som fanen Brugere."
        },
        "zones": {
          "short": "Zoner",
          "title": "Alarmzoner",
          "description": "Opret de almindelige alarmområder, som sensorer tilhører.",
          "helper": "Brug zoner til rigtig alarmdækning. Områder, der kun giver advarsler eller kun er til SOS, holdes adskilt fra almindelig alarmudløsning."
        },
        "sensors": {
          "short": "Sensorer",
          "title": "Sensorer",
          "description": "Gennemgå administrerede sensorer, og tildel aktiverede sensorer til almindelige alarmzoner.",
          "helper": "Sensorer konfigureres i den fulde fane Sensorer, så parring, bindinger og gennemgangskøer forbliver synlige."
        },
        "modes": {
          "short": "Tilstande",
          "title": "Tilkoblingstilstande",
          "description": "Bekræft, at Tilkobl hjemme eller Tilkobl ude beskytter mindst én almindelig zone.",
          "helper": "Gennemgå, hvilke zoner der indgår i hver tilkoblingstilstand. Guiden kontrollerer kun beredskab; den tilkobler ikke alarmen."
        },
        "notifications": {
          "short": "Mål",
          "title": "Underretningsmål",
          "description": "Konfigurer mindst én aktiveret underretningsenhed eller -gruppe (Home Assistant notify-tjenester, HTML5 eller andre mål).",
          "helper": "Brug dette trin til generiske notify-tjenester og grupper. RUBISE App-telefoner sættes op i næste trin under Enheder."
        },
        "notification_test": {
          "short": "Test underretning",
          "title": "Test af underretningslevering",
          "description": "Send en sikker test-underretning for opsætningen for at bekræfte, at leveringen virker.",
          "helper": "Dette sender kun en testbesked. Det udløser ikke alarmen, SOS / Tvang, Sensoradvarsler eller opskrifter."
        },
        "history_card": {
          "short": "Historik/kort",
          "title": "Historik og Smart alarmkort",
          "description": "Bekræft, at du har en tydelig betjeningsflade til hverdagen og en måde at gennemgå historikken på.",
          "helper": "Oversigt er et tilstandsdashboard. Smart alarmkort er betjeningsfladen, og Historik er den detaljerede hændelseslog."
        },
        "review": {
          "short": "Gennemgang",
          "title": "Gennemgang af beredskab",
          "description": "Gennemgå opsætningsoversigten, og afslut guiden.",
          "helper": "Når guiden gennemføres, gemmes et øjebliksbillede af beredskabet til brugerfladen. Det ændrer ikke alarmtilstand eller adfærd."
        },
        "welcome": {
          "short": "Velkommen",
          "title": "Velkommen",
          "description": "Start med det væsentlige, og hold den avancerede konfiguration ét klik væk.",
          "helper": "Brug denne guide til førstegangsopsætning. Åbn de fulde faner, når du har brug for detaljeret tuning."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Tvang",
          "description": "Gennemgå nød-PIN-koder, stille tvang, panikadfærd og underretningsmål.",
          "helper": "SOS / Tvang er valgfrit, men nødadfærden bør være gennemtænkt, før nogen stoler på den."
        },
        "mobile": {
          "short": "Telefoner",
          "title": "RUBISE App / mobiltelefoner",
          "description": "Registrer Companion-telefoner, så de bliver underretningsmål og senere kan låse sikre telefonhandlinger op.",
          "helper": "Telefoner registreres under Enheder → Underretningsenheder. Dette trin konfigurerer ikke cloud App Check."
        },
        "devices": {
          "short": "Enheder",
          "title": "Enheder og kameraer",
          "description": "Brug hubben Enheder til telefoner, kameraer, alarmhandlinger, hændelseskilder og livscykelværktøjer.",
          "helper": "Kameraer, der registreres her, opretter administrerede Kamerasensorer, som du senere tildeler under Sensorer eller Zoner."
        },
        "sensors_guide": {
          "short": "Sensorkort",
          "title": "Sådan kommer sensorer ind i RUBISE",
          "description": "Sensorer findes under fanen Sensorer. RF Bridge, MQTT-styring, ESPHome-styring og Kameraer føder hver deres register på forskellige måder.",
          "helper": "Dette trin forklarer kortet. Det parrer ikke hardware og redigerer ikke sensorposter."
        }
      },
      "actions": {
        "openUsers": "Åbn Brugere",
        "openZones": "Åbn Zoner",
        "openSensors": "Åbn Sensorer",
        "openRfBridge": "Åbn RF Bridge",
        "openModes": "Åbn Tilstande",
        "openNotifications": "Åbn Underretninger",
        "sendTestNotification": "Send test-underretning",
        "openRecipes": "Åbn Opskrifter",
        "openAlarmCard": "Åbn Alarmkort",
        "openHistory": "Åbn Historik",
        "openOverview": "Åbn Oversigt",
        "openDevices": "Åbn Enheder",
        "saveUser": "Gem bruger",
        "updateUser": "Opdater bruger",
        "saveZone": "Gem zone",
        "saveMode": "Gem tilstand",
        "saveNotifyTarget": "Gem mål",
        "saveNotificationGroup": "Gem gruppe",
        "saveHistoryCard": "Gem indstillinger for historik og kort",
        "openSos": "Åbn SOS / Tvang",
        "saveSos": "Gem grundindstillinger for SOS / Tvang",
        "openTab": "Åbn fane",
        "markReviewed": "Markér som gennemgået",
        "openMqttManager": "Åbn MQTT-styring",
        "openEsphomeManager": "Åbn ESPHome-styring",
        "openMobileDevices": "Åbn Enheder (telefoner)",
        "openCameras": "Åbn Kameraer",
        "openAlarmActions": "Åbn Alarmhandlinger"
      },
      "fields": {
        "testTarget": "Test mål",
        "severity": "Test alvorlighed",
        "userToEdit": "Bruger, der skal redigeres",
        "createNewUser": "Opret ny bruger",
        "userName": "Brugernavn",
        "role": "Rolle",
        "userEnabled": "Bruger aktiveret",
        "pin": "PIN",
        "confirmPin": "Bekræft PIN",
        "adminPin": "Administrator-PIN",
        "zoneToEdit": "Zone, der skal redigeres",
        "createNewZone": "Opret ny zone",
        "zoneName": "Zonenavn",
        "zoneSensors": "Sensorer i denne zone",
        "sensorToEdit": "Sensor, der skal redigeres",
        "createNewSensor": "Opret ny sensor",
        "sensorSource": "Sensorkilde",
        "sensorId": "Sensor-ID",
        "sensorIdHelper": "Brug et stabilt ID med små bogstaver, f.eks. entry_door.",
        "sensorName": "Sensornavn",
        "sensorType": "Sensortype",
        "zone": "Zone",
        "noZone": "Ingen zone endnu",
        "recommendedHaSensor": "Anbefalet Home Assistant-sensor",
        "chooseHaSensor": "Vælg Home Assistant-sensor",
        "entityId": "Entitets-ID",
        "mqttTopic": "MQTT-emne",
        "mqttTopicHelper": "Brug det emne pr. sensor, der udgiver denne sensors tilstand.",
        "sensorEnabled": "Sensor aktiveret",
        "armMode": "Tilkoblingstilstand",
        "modeLabel": "Tilstandsnavn",
        "triggerType": "Udløsertype",
        "exitDelay": "Udgangsforsinkelse",
        "entryDelay": "Indgangsforsinkelse",
        "modeEnabled": "Tilstand aktiveret",
        "activeZones": "Aktive zoner",
        "notificationsEnabled": "Underretninger aktiveret",
        "notifyService": "Notify-tjeneste",
        "notifyServiceHelper": "Eksempel: notify.mobile_app_pixel_9",
        "notifyName": "Målnavn",
        "notificationLanguage": "Underretningssprog",
        "targetEnabled": "Mål aktiveret",
        "groupName": "Gruppenavn",
        "actionType": "Handlingstype",
        "actionName": "Navn på handlingsmål",
        "actionEntityId": "Handlingens entitets-ID",
        "eventType": "Hændelsestype",
        "eventDataJson": "Hændelsesdata som JSON",
        "actionTarget": "Handlingsmål",
        "testAction": "Test handling",
        "historyPanel": "Aktivér Historikpanelet",
        "cardResourceUrl": "Ressource-URL til Smart alarmkort",
        "sosEnabled": "Aktivér SOS / Tvang",
        "defaultDuressBehavior": "Standardadfærd ved tvang",
        "defaultSosBehavior": "Standardadfærd ved SOS"
      },
      "empty": {
        "noNotificationTargets": "Ingen aktiverede underretningsmål",
        "noneYet": "Ingen endnu",
        "noSensors": "Ingen administrerede sensorer endnu",
        "noZones": "Ingen almindelige zoner endnu",
        "noActionTargets": "Ingen handlingsmål endnu"
      },
      "errors": {
        "loadFailed": "Status for guidet opsætning kunne ikke indlæses.",
        "saveFailed": "Fremdriften i guidet opsætning kunne ikke gemmes.",
        "testFailed": "Opsætningstesten kunne ikke sendes.",
        "nameRequired": "Navn er påkrævet.",
        "pinRequired": "PIN er påkrævet.",
        "pinMismatch": "PIN-værdierne er ikke ens.",
        "adminPinRequired": "Administrator-PIN er påkrævet.",
        "userRequired": "Vælg først en bruger.",
        "zoneNameRequired": "Zonenavn er påkrævet.",
        "sensorIdRequired": "Sensor-ID er påkrævet.",
        "sensorIdFormat": "Sensor-ID kan bruge bogstaver, tal, understregninger og bindestreger.",
        "sensorNameRequired": "Sensornavn er påkrævet.",
        "entityRequired": "Entitets-ID er påkrævet.",
        "topicRequired": "MQTT-emne er påkrævet.",
        "notifyServiceRequired": "Notify-tjeneste er påkrævet.",
        "groupNameRequired": "Gruppenavn er påkrævet.",
        "eventTypeRequired": "Hændelsestype er påkrævet.",
        "jsonRequired": "Hændelsesdata skal være gyldig JSON. Brug {}, hvis der ikke er brug for data.",
        "actionTargetRequired": "Vælg først et handlingsmål."
      },
      "metrics": {
        "users": "Brugere",
        "admins": "Administratorer",
        "admin_credentials": "Administratorlegitimationsoplysninger",
        "normal_zones": "Almindelige zoner",
        "managed": "Administreret",
        "enabled": "Aktiveret",
        "assigned_enabled": "Tildelte aktiverede",
        "unassigned_enabled": "Ikke-tildelte aktiverede",
        "rf_bridge_paired": "RF-parret",
        "armed_home_sensors": "Sensorer for Tilkobl hjemme",
        "armed_away_sensors": "Sensorer for Tilkobl ude",
        "notifications_enabled": "Underretninger aktiveret",
        "enabled_devices": "Aktiverede enheder",
        "groups": "Grupper",
        "unavailable": "Utilgængelig",
        "ok": "Resultat",
        "target_type": "Måltype",
        "target_id": "Mål",
        "sent_devices": "Sendte enheder",
        "tested_at": "Testet kl.",
        "alarm_reactions": "Alarmreaktioner",
        "action_targets": "Handlingsmål",
        "last_test": "Seneste test",
        "history_enabled": "Historik aktiveret",
        "smart_card_ready": "Smart kort klar",
        "skipped": "Sprunget over",
        "execution": "Udførelse",
        "message": "Besked",
        "enabled_modes": "Aktiverede tilstande",
        "armed_home_zones": "Zoner for Tilkobl hjemme",
        "armed_away_zones": "Zoner for Tilkobl ude",
        "sos_enabled": "SOS aktiveret",
        "duress_pin_enabled": "Tvangs-PIN",
        "sos_pin_enabled": "SOS-PIN",
        "companion_devices": "Companion-telefoner",
        "pending_registrations": "Afventende registreringer",
        "active_registrations": "Aktive registreringer",
        "managed_cameras": "Administrerede kameraer",
        "cameras": "Kameraer",
        "devices_reviewed": "Gennemgåede enheder",
        "enabled_managed": "Aktiverede sensorer"
      },
      "readiness": {
        "ready": "Den aktuelle konfiguration består denne kontrol.",
        "warning": "Dette område kan bruges, men bør gennemgås eller testes.",
        "missing": "Dette påkrævede område skal stadig sættes op, før du stoler på alarmen.",
        "optional": "Dette trin er valgfrit ved opsætninger med kun underretninger eller manuelle opsætninger.",
        "skipped": "Du valgte at springe dette trin over for nu."
      },
      "saved": "Gemt. Guidet opsætning har opdateret kontrollerne af beredskab.",
      "welcome": {
        "title": "Sæt RUBISE Home Alarm op uden at forlade guiden",
        "description": "Denne assistent opretter de nødvendige brugere, zoner, tilstande, underretningsmål, RUBISE App-telefonforløbet, gennemgangen af SOS / Tvang, historikindstillinger, vejledning om Enheder/kameraer og en sensororientering, som resten af panelet bruger.",
        "principle": "Guiden skriver til den samme konfiguration som de almindelige faner. Den gemmer kun opsætningsfremdriften separat."
      },
      "lists": {
        "users": "Brugere",
        "zones": "Zoner",
        "sensors": "Sensorer",
        "notificationTargets": "Underretningsmål",
        "actionTargets": "Handlingsmål",
        "credentials": "Metadata til ny binding af legitimationsoplysninger",
        "companionTargets": "Companion-mål i RUBISE App",
        "cameras": "Administrerede kameraer"
      },
      "direct": {
        "users": {
          "title": "Opret eller rediger en bruger",
          "enabledHelp": "Deaktiverede brugere forbliver gemt, men kan ikke betjene alarmen.",
          "adminPinHelp": "Påkrævet, når eksisterende beskyttede indstillinger kræver administratorbekræftelse.",
          "firstAdminHelp": "Der findes endnu ingen RUBISE-administrator, så du kan oprette den første administrator uden en eksisterende administrator-PIN. Administratorprofiler kan ændre alle indstillinger og åbne konfigurationen fra appen. Tildel en Bruger-profil til daglig brug."
        },
        "zones": {
          "title": "Opret eller rediger en almindelig alarmzone",
          "templates": {
            "entrance": "Indgang",
            "garage": "Garage",
            "interior": "Indendørs",
            "outdoor": "Udendørs",
            "perimeter": "Yttergrænse"
          }
        },
        "sensors": {
          "title": "Opret eller rediger en administreret sensor",
          "enabledHelp": "Deaktiverede sensorer forbliver gemt, men deltager ikke i tilkoblingstilstande.",
          "rfHelp": "RF-parring håndteres under fanen RF Bridge, så parringsoplysninger ikke går tabt under gennemgangen."
        },
        "modes": {
          "title": "Konfigurer en almindelig tilkoblingstilstand",
          "enabledHelp": "Deaktiverede tilstande forbliver gemt, men er ikke tilgængelige som almindelige tilkoblingshandlinger.",
          "advancedTitle": "Tilstandens dækning",
          "advancedHelp": "Vælg, hvilke zoner denne tilstand beskytter. Indgangs- og udgangsforsinkelser angives i sekunder."
        },
        "notifications": {
          "explanation": "Opret et aktiveret underretningsmål eller en gruppe, så alarmhændelser kan nå frem til folk.",
          "enabledHelp": "Når underretninger slås fra, forbliver målene gemt, men den normale levering stoppes.",
          "targetTitle": "Tilføj en notify-tjeneste eller et generisk mål",
          "targetEnabledHelp": "Deaktiverede mål forbliver gemt, men bruges ikke til levering.",
          "groupTitle": "Tilføj en underretningsgruppe",
          "groupsExisting": "Eksisterende grupper vises under Underretninger > Grupper.",
          "groupsEmpty": "Der er endnu ikke konfigureret nogen underretningsgrupper."
        },
        "actions": {
          "title": "Tilføj et sikkert handlingsmål",
          "entityHelp": "Brug en styrbar Home Assistant-entitet som light.hall, switch.siren, scene.night eller script.alert."
        },
        "history": {
          "explanation": "Aktivér Historik, og sørg for, at ressourcen til Smart alarmkort er tilgængelig for dashboards.",
          "historyHelp": "Historik gemmer den detaljerede hændelseslog, der bruges til gennemgang og fejlfinding.",
          "cardHelp": "Brug den installerede ressource-URL til Smart alarmkort, medmindre du hoster kortet et andet sted."
        },
        "mobile": {
          "explanation": "RUBISE App registreres under Enheder → Underretningsenheder. Når den er forbundet, bliver telefonen et underretningsmål og kan senere låse sikre telefonhandlinger op efter kontrollerne af opsætningens beredskab.",
          "statusTitle": "Status for telefonregistrering",
          "empty": "Der er endnu ingen Companion-underretningsmål fra RUBISE App forbundet.",
          "pendingHelp": "{{count}} afventende registreringer venter på opsætning af en administrator under Enheder.",
          "pendingHelp_one": "{{count}} afventende registrering venter på opsætning af en administrator under Enheder.",
          "helper": "Tillad personlig telefonregistrering på brugeren, hvis det er nødvendigt, og fuldfør derefter den afventende registrering under Enheder → Underretningsenheder."
        },
        "devices": {
          "explanation": "Enheder er hubben for telefoner, kameraer, alarmhandlinger, hændelseskilder og livscykelværktøjer. Tung registrering foregår under den fane.",
          "hubTitle": "Hub for Enheder",
          "hubBody": "Brug Underretningsenheder til RUBISE App-telefoner, Kameraer til detekteringskilder, Alarmhandlinger til sirener/lys/scripts og Hændelseskilder til brugerdefineret indgang.",
          "camerasTitle": "Kameraer",
          "camerasBody": "Registrer Home Assistant- eller ONVIF-kameraer, aktivér detekteringskanaler (f.eks. Person), og tildel derefter de resulterende Kamerasensorer under Sensorer eller Zoner.",
          "camerasEmpty": "Ingen administrerede kameraer endnu."
        },
        "sensorsGuide": {
          "title": "Tilføj dine sensorer",
          "description": "Alarmen reagerer kun på sensorer, du tilføjer. Vælg, hvor dine kommer fra.",
          "pathsTitle": "Hvor sensorer kommer fra",
          "assignReminder": "Når sensorerne findes, skal du tildele dem til zoner og bekræfte, at Tilkobl hjemme / Tilkobl ude dækker disse zoner.",
          "paths": {
            "sensors": {
              "title": "Fanen Sensorer",
              "body": "Tilføj Home Assistant binary sensors og andre entiteter, gennemgå uadministrerede kandidater, og rediger detaljer for administrerede sensorer."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "Par RF-sensorer her. Parrede enheder vises som administrerede RF-sensorer under fanen Sensorer."
            },
            "mqtt_manager": {
              "title": "MQTT-styring",
              "body": "Aktivér MQTT-bindinger og opdagelse. Bundne emner bliver til administrerede MQTT-sensorer."
            },
            "esphome_manager": {
              "title": "ESPHome-styring",
              "body": "Byg og administrer tastaturer, paneler og læsere af legitimationsoplysninger. Denne vej handler mere om hardware/styring end om dør-/vinduessensorer."
            },
            "cameras": {
              "title": "Enheder → Kameraer",
              "body": "Kameradetekteringskanaler opretter administrerede Kamerasensorer, der kan udløse eller advare, når de er tildelt."
            }
          }
        }
      },
      "sensorSources": {
        "custom": "Manuel/brugerdefineret sensor",
        "mqtt": "MQTT-tilstandsemne",
        "ha_entity": "Home Assistant binær sensor"
      },
      "actionTypes": {
        "light": "Lys",
        "switch": "Kontakt",
        "siren": "Sirene",
        "scene": "Scene",
        "script": "Script",
        "helper": "Hjælper",
        "custom_event": "Brugerdefineret hændelse"
      },
      "testActions": {
        "turnOn": "Tænd",
        "turnOff": "Sluk",
        "toggle": "Skift"
      },
      "sos": {
        "explanation": "SOS / Tvang håndterer signaler, der kun gælder nødsituationer. Tvang er til skjulte situationer med tvungen frakobling; SOS er til udtrykkelig panik eller behov for hjælp med det samme.",
        "enabledHelp": "Lader nød-PIN-koder, konfigurerede kilder, kortbevægelser og hardwarepaneler oprette SOS / Tvang-hændelser.",
        "duressPinHelp": "Standard tvangs-PIN: {{pin}}. Brug den, når nogen tvinger dig til at frakoble; betroede kontakter kan få besked i stilhed.",
        "sosPinHelp": "Standard SOS-PIN: {{pin}}. Brug den til udtrykkelig nødaktivering, højlydt panik, logning kun af hændelsen eller udløsning af alarmen, afhængigt af adfærden.",
        "defaultPinWarning": "Standard nød-PIN-koder er lette at gætte. Skift begge PIN-koder, før du stoler på SOS / Tvang-tilstand, eller tillad udtrykkeligt standardværdier til test.",
        "adminPinHelp": "Påkrævet, fordi indstillinger for SOS / Tvang er sikkerhedsfølsomme.",
        "behaviorGuide": "Adfærdsvejledning",
        "targetsConfigured": "SOS / Tvang har {{groups}} underretningsgrupper og {{devices}} direkte enheder valgt.",
        "inheritsNotificationTargets": "Der er endnu ikke valgt nogen dedikerede SOS / Tvang-mål. Den kan stadig bruge eksisterende leveringsindstillinger for underretninger; {{count}} aktiverede underretningsmål er tilgængelige.",
        "inheritsNotificationTargets_one": "Der er endnu ikke valgt nogen dedikerede SOS / Tvang-mål. Den kan stadig bruge eksisterende leveringsindstillinger for underretninger; {{count}} aktiveret underretningsmål er tilgængeligt.",
        "noNotificationTargets": "Der er endnu ikke konfigureret nogen aktiverede underretningsmål. Tilføj et underretningsmål, før du stoler på SOS / Tvang-advarsler."
      },
      "review": {
        "coreTitle": "Oversigt over kerneopsætning",
        "optionalTitle": "Valgfri avancerede områder",
        "optionalDescription": "Disse faner er nyttige, men er ikke nødvendige for at fuldføre førstegangsopsætningen. Åbn dem, når din opsætning kræver dybere tuning.",
        "tabGuideTitle": "Hvad hver fane gør",
        "tabGuideDescription": "Brug dette hurtige kort, når du skal vide, hvor en indstilling hører hjemme.",
        "status": {
          "configured": "Konfigureret",
          "reviewed": "Gennemgået",
          "notReviewed": "Ikke gennemgået",
          "available": "Tilgængelig",
          "disabled": "Deaktiveret"
        },
        "optionalDetails": {
          "configured": "Der findes konfiguration i dette område.",
          "notConfigured": "Ingen opsætning fundet endnu; gennemgå kun, hvis du har brug for denne funktion.",
          "available": "Tilgængelig til senere konfiguration.",
          "disabled": "Funktionen er deaktiveret eller utilgængelig."
        },
        "tabs": {
          "overview": {
            "title": "Oversigt",
            "description": "Tilstandsdashboard, oversigt over beredskab, punkter der kræver opmærksomhed, seneste aktivitet og genveje."
          },
          "users": {
            "title": "Brugere",
            "description": "Personer, administrator-PIN-koder, legitimationsoplysninger, PIN-udelukkelse og kontoadgang."
          },
          "modes": {
            "title": "Tilstande",
            "description": "Tilkobl hjemme, Tilkobl ude, Nat, Ferie, forsinkelser og zonedeltagelse."
          },
          "zones": {
            "title": "Zoner",
            "description": "Navngivne alarmområder som indgang, yttergrænse, indendørs, garage eller udenfor."
          },
          "sensors": {
            "title": "Sensorer",
            "description": "Register over administrerede alarmsensorer. HA-entiteter kan tilføjes her; RF, MQTT, ESPHome og Kameraer føder hver denne liste."
          },
          "sensor_alerts": {
            "title": "Sensoradvarsler",
            "description": "Regler, der kun giver advarsler, og som giver besked uden at ændre hovedalarmens tilstand."
          },
          "sos": {
            "title": "SOS / Tvang",
            "description": "Stille tvang, panikadfærd, nød-PIN-koder, kilder, hændelser og tests."
          },
          "notifications": {
            "title": "Underretninger",
            "description": "Underretningsenheder, grupper, regler, eskalering, påmindelser og beskedskabeloner."
          },
          "recipes": {
            "title": "Opskrifter",
            "description": "Alarmreaktioner, planlagte handlinger, ferieplaner og genveje til alarmplanlæggeren."
          },
          "devices": {
            "title": "Enheder",
            "description": "Underretningsenheder (RUBISE App-telefoner), Kameraer, Alarmsensorer, Alarmhandlinger, Hændelseskilder og livscykelværktøjer."
          },
          "mqtt_manager": {
            "title": "MQTT-styring",
            "description": "Valgfri MQTT-publicering, kommandoer, opdagelse og MQTT-drevne sensorer."
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "Integreret RF-parring, sensorgenkendelse, gennemgangskøer, diagnostik og import/eksport."
          },
          "esphome_manager": {
            "title": "ESPHome-styring",
            "description": "Genererede ESPHome-alarmpaneler, tastaturintentioner, paneler og enhedsstatus."
          },
          "alarm_card": {
            "title": "Alarmkort",
            "description": "Opsætning af Smart alarmkort, ressourcer, dashboardadfærd og visuelle kortindstillinger."
          },
          "system": {
            "title": "System",
            "description": "Global konfiguration, sikkerhedskopi/gendannelse, revisionslog, guidet opsætning og vedligeholdelsesværktøjer."
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "Aktiveret",
        "disabled": "Deaktiveret",
        "passwordSet": "Administrator-PIN eller konfigurationsadgangskode",
        "adminPinOnly": "Kun administrator-PIN"
      },
      "dialog": {
        "title": "Godkend konfigurationsændring",
        "description": "Konfigurationslås er aktiveret. Indtast en administrator-PIN eller adgangskoden til Konfigurationslås for at anvende denne ene ændring.",
        "placeholder": "Administrator-PIN eller adgangskode til Konfigurationslås",
        "authorize": "Godkend ændring",
        "invalidSecret": "Den administrator-PIN eller adgangskode til Konfigurationslås blev ikke accepteret.",
        "lockedOut": "Konfigurationsændringer er låst i {{seconds}} sekunder efter mislykkede forsøg."
      },
      "system": {
        "title": "Konfigurationslås",
        "heading": "Kræv godkendelse for hver konfigurationsændring",
        "description": "Når det er aktiveret, forbliver panelet synligt, men hver lagring, sletning, godkendelse af parring, import, nulstilling eller opsætningsændring kræver en administrator-PIN eller adgangskode til Konfigurationslås. Dette låser ikke en session op.",
        "passwordStatus": "Godkendelsesmetode",
        "lastAuthorized": "Seneste godkendte ændring",
        "lockoutUntil": "Konfigurationsændringer er låst indtil {{time}} efter mislykkede godkendelsesforsøg.",
        "noAuthorizer": "Opret en aktiveret administrator-PIN, eller angiv en adgangskode til Konfigurationslås, før du aktiverer.",
        "enable": "Aktivér Konfigurationslås",
        "disable": "Deaktivér Konfigurationslås",
        "setPassword": "Angiv konfigurationsadgangskode",
        "changePassword": "Skift konfigurationsadgangskode",
        "adminPin": "Administrator-PIN",
        "password": "Konfigurationsadgangskode",
        "confirmPassword": "Bekræft adgangskode",
        "editor": {
          "enable": "Indtast en administrator-PIN. Du kan også angive en adgangskode til Konfigurationslås til fremtidige ændringer.",
          "disable": "Indtast en administrator-PIN for at deaktivere Konfigurationslås. Den valgfrie konfigurationsadgangskode alene kan ikke deaktivere den.",
          "change_password": "Indtast en administrator-PIN, og angiv derefter en ny adgangskode til Konfigurationslås. Lad adgangskoden stå tom for kun at bruge administrator-PIN."
        },
        "errors": {
          "adminPinRequired": "Indtast en administrator-PIN.",
          "passwordMismatch": "Bekræftelsen af adgangskoden matcher ikke."
        }
      },
      "lockNow": "Lås nu",
      "applyMine": "Anvend min",
      "useCurrent": "Brug nuværende",
      "editHistory": "Seneste ændringer",
      "editingUntil": "Redigering låst op indtil {{time}}",
      "runtimeDegraded": "Gemt; anvendelsen under kørsel mislykkedes.",
      "auditPending": "Ændringen er gennemført; registreringen af aktivitet afventer gendannelse. Gentag ikke handlingen.",
      "setupCodeUnavailable": "Nulstillingen er allerede gennemført. Dens opsætningskode kan ikke vises igen; start en ny nulstilling, hvis det er nødvendigt.",
      "saving": "Gemmer..."
    },
    "backup": {
      "title": "Sikkerhedskopi / Gendannelse",
      "heading": "Assistent til sikkerhedskopi / gendannelse",
      "description": "Eksportér en sikker RUBISE Home Alarm-sikkerhedskopi, validér en importeret sikkerhedskopi, sammenlign den med dette system, og gendan valgte sektioner bevidst.",
      "safety": {
        "title": "Sikkerhed",
        "summary": "Hemmeligheder er udelukket som standard. Gendannelse kræver godkendelse via Konfigurationslås, når Konfigurationslås er aktiveret.",
        "blocked": "Blokeret: {{blockers}}.",
        "ready": "Klar: alarm- og sikkerhedsforløb er i hvile."
      },
      "actions": {
        "createBackup": "Opret sikkerhedskopi",
        "importBackup": "Importér / sammenlign sikkerhedskopi",
        "download": "Download sikkerhedskopi",
        "validate": "Validér sikkerhedskopi",
        "compare": "Sammenlign med den nuværende opsætning",
        "previewRestore": "Forhåndsvis gendannelse",
        "applyRestore": "Anvend gendannelse"
      },
      "export": {
        "scope": "Omfang af sikkerhedskopi",
        "customSectionsHelp": "Vælg præcis, hvilke konfigurationssektioner der skal medtages.",
        "note": "Valgfri note",
        "namePlaceholder": "Før større konfigurationsændring",
        "notePlaceholder": "Beskriv, hvorfor denne sikkerhedskopi blev oprettet",
        "name": "Navn på sikkerhedskopi"
      },
      "exportScope": {
        "full": "Fuld sikkerhedskopi",
        "core": "Kernealarmopsætning",
        "rfBridge": "Kun RF Bridge",
        "notifications": "Underretninger",
        "recipes": "Opskrifter",
        "sosDuress": "SOS / Tvang",
        "esphomeManager": "ESPHome-styring",
        "mqtt": "MQTT",
        "ui": "Panel og kort i brugerfladen",
        "custom": "Brugerdefinerede sektioner",
        "auditLog": "Revisionslog for konfiguration"
      },
      "exportScopeDescriptions": {
        "full": "Omfatter alle understøttede konfigurationssektioner med følsomme hemmeligheder fjernet.",
        "core": "Brugere, metadata til ny binding af legitimationsoplysninger, zoner, tilstande og administrerede sensorer.",
        "rfBridge": "Parrede RF-sensorer, parringsmetadata og RF Bridge-indstillinger.",
        "notifications": "Underretningsenheder, grupper, regler, Sensoradvarsler og beskedskabeloner.",
        "recipes": "Alarmreaktioner, tidsplaner, handlingsmål og udløsere for smart tilkobling.",
        "sosDuress": "Indstillinger og kilder for SOS / Tvang.",
        "esphomeManager": "Konfiguration af ESPHome-styring og builder.",
        "mqtt": "MQTT-brokerkonfiguration uden hemmeligheder.",
        "ui": "Alarmkort, historikpanel, sprog, ur og kompatibilitetsindstillinger i brugerfladen.",
        "custom": "Kun de sektioner, der er valgt nedenfor.",
        "auditLog": "Arkiverede poster i konfigurationens revisionslog. Dette indgår ikke i normale sikkerhedskopier, medmindre det vælges."
      },
      "sections": {
        "users": "Brugere",
        "zones": "Zoner",
        "modes": "Tilstande",
        "sensors": "Sensorer",
        "sensorAlerts": "Sensoradvarsler",
        "notifications": "Underretninger",
        "notificationTemplates": "Underretningsskabeloner",
        "recipes": "Opskrifter",
        "smartArmTriggers": "Udløsere for smart tilkobling",
        "sosDuress": "SOS / Tvang",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome-styring",
        "mqtt": "MQTT",
        "alarmCard": "Alarmkort",
        "history": "Historik",
        "system": "System",
        "auditLog": "Revisionslog for konfiguration",
        "deviceCapabilities": "Enhedsfunktioner",
        "mobileApp": "Metadata for mobilappen (ny registrering påkrævet)",
        "credentials": "Metadata til ny binding af legitimationsoplysninger",
        "guidedTest": "Kør guidet alarmtest",
        "escalation": "Eskalering",
        "resourceLifecycle": "Ressourcens livscyklus (fjernede og gendannede elementer)"
      },
      "options": {
        "includeHistory": "Medtag aktivitets-/historikposter",
        "includeSosIncidents": "Medtag UI-poster for SOS-hændelser",
        "includeRfEvidence": "Medtag RF Bridge-beviser og parringsgennemgange",
        "includeHashedCredentials": "Medtag sikre hashede bruger-PIN-koder",
        "hashedCredentialsWarning": "Medtag kun hashede bruger-PIN-koder, når du flytter mellem systemer, du stoler på. Almindelige PIN-koder, adgangskoder til Konfigurationslås, tokens og rå legitimationsoplysninger eksporteres aldrig.",
        "secretSafety": "Portable sikkerhedskopier udelukker PIN-hashes, hemmeligheder fra Konfigurationslås, hashes af legitimationsoplysninger, tokens, driftstilstand, hændelser og placeringsdata. Metadata for legitimationsoplysninger gendannes som deaktiveret og skal bindes igen.",
        "includeAuditLog": "Medtag revisionslog for konfiguration",
        "includeRfDetail": "Tilføjer bevarede parringsgennemgange og RF-udbrud.",
        "includeAuditDetail": "Tilføjer den maskerede revisionssektion for administratorkonfiguration.",
        "includeSosDetail": "Tilføjer bevarede hændelsesposter efter filtrering af portable hemmeligheder.",
        "includeHistoryDetail": "Tilføjer bevaret aktivitet, alarmhændelser, underretningslevering og afgangshistorik uden koordinater."
      },
      "import": {
        "file": "Portabel sikkerhedskopifil",
        "fileHelp": "Vælg et RUBISE .rubisebackup-arkiv. Dets manifest, sektioner, kontrolsummer og sikkerhedsgrænser valideres før sammenligning.",
        "pasteJson": "Indsæt JSON for sikkerhedskopi",
        "placeholder": "Indsæt JSON for sikkerhedskopi her..."
      },
      "summary": {
        "valid": "Sikkerhedskopiarkivet er gyldigt",
        "invalid": "Sikkerhedskopiarkivet kræver opmærksomhed",
        "created": "Oprettet: {{time}}",
        "warnings": "Advarsler",
        "errors": "Fejl",
        "counts": {
          "users": "Brugere",
          "zones": "Zoner",
          "managedSensors": "Administrerede sensorer",
          "rfBridgeSensors": "RF Bridge-sensorer",
          "notificationDevices": "Underretningsenheder",
          "notificationRules": "Underretningsregler",
          "notificationTemplates": "Underretningsskabeloner",
          "recipes": "Opskrifter",
          "sosSources": "SOS-kilder",
          "esphomeDevices": "ESPHome-enheder",
          "auditEntries": "Revisionsposter",
          "registeredActionTargets": "Registrerede handlingsmål"
        }
      },
      "compare": {
        "ready": "Forhåndsvisning af gendannelse klar",
        "blocked": "Forhåndsvisningen af gendannelse fandt blokerende konflikter",
        "description": "Gennemgå ændrede sektioner, før du anvender en gendannelse.",
        "diff": "{{added}} tilføjet · {{changed}} ændret · {{removed}} fjernet",
        "status": {
          "missing": "Mangler",
          "unchanged": "Uændret",
          "changed": "Ændret",
          "added": "Tilføjet"
        },
        "revisionBound": "Denne gendannelsesplan er bundet til den nuværende konfiguration og udløber efter 15 minutter."
      },
      "restore": {
        "title": "Gendan sikkerhedskopi",
        "description": "Vælg sektioner, forhåndsvis ændringer, og skriv RESTORE, før du anvender. Gendannelsen opdaterer først konfigurationen efter denne udtrykkelige bekræftelse.",
        "sectionsHelp": "Vælg de sektioner, der skal gendannes. Lad risikable sektioner være umarkerede, hvis du kun har brug for en del af sikkerhedskopien.",
        "confirmationRequired": "Skriv RESTORE, før du anvender denne sikkerhedskopi.",
        "mode": {
          "label": "Gendannelsestilstand",
          "selective": "Selektiv erstatning",
          "mergeSafe": "Sikker sammenfletning",
          "fullReplace": "Fuld erstatning"
        },
        "modeDescriptions": {
          "selective": "Erstat kun de valgte sektioner fra sikkerhedskopien.",
          "mergeSafe": "Tilføj manglende kompatible elementer, og bloker kendte konflikter.",
          "fullReplace": "Erstat de valgte sektioner nøjagtigt, som de er gemt i sikkerhedskopien."
        },
        "confirm": {
          "label": "Bekræftelse",
          "placeholder": "Skriv RESTORE",
          "description": "Dette forhindrer utilsigtede gendannelser. Aktiv alarmadfærd ændres ikke direkte af sikkerhedskopiassistenten."
        }
      },
      "results": {
        "exportReady": "Download af sikkerhedskopi er klar.",
        "fileLoaded": "{{name}} indlæst.",
        "restoreComplete": "Gendannelsen blev gennemført for {{count}} sektioner.",
        "restoreComplete_one": "Gendannelsen blev gennemført for {{count}} sektion.",
        "restoreCleanupWarning": "Gendannelsen blev gennemført. Noget opfølgende lagringsarbejde kræver opmærksomhed."
      },
      "errors": {
        "requestFailed": "Anmodningen om sikkerhedskopi mislykkedes.",
        "exportMissingBackup": "Eksportsvaret indeholdt ikke en sikkerhedskopi.",
        "fileReadFailed": "Den valgte sikkerhedskopifil kunne ikke læses.",
        "backupJsonRequired": "Vælg eller indsæt en JSON-fil med en sikkerhedskopi.",
        "invalidJson": "JSON for sikkerhedskopi er ugyldig.",
        "noRestoreSections": "Vælg mindst én sektion, der skal gendannes.",
        "archiveRequired": "Vælg først en .rubisebackup-fil.",
        "archiveTooLarge": "Den valgte sikkerhedskopi overskrider grænsen på 10 MB.",
        "previewRequired": "Forhåndsvis gendannelsen igen, før du anvender den."
      },
      "recovery": {
        "create": "Opret lokalt øjebliksbillede",
        "title": "Lokale gendannelsesøjebliksbilleder",
        "restore": "Gendan valgt øjebliksbillede",
        "created": "Lokalt gendannelsesøjebliksbillede oprettet.",
        "restored": "Lokalt gendannelsesøjebliksbillede gendannet.",
        "empty": "Ingen lokale gendannelsesøjebliksbilleder er tilgængelige.",
        "createConfirmation": "Skriv CREATE for at oprette et lokalt gendannelsesøjebliksbillede.",
        "restoreConfirmation": "Vælg et øjebliksbillede, og skriv RESTORE for at gendanne det.",
        "confirmation": "Skriv CREATE for et nyt øjebliksbillede, eller RESTORE for det valgte øjebliksbillede",
        "description": "Private øjebliksbilleder af nøjagtig den samme installation. De forlader aldrig Home Assistant og kan ikke downloades."
      }
    },
    "auditLog": {
      "title": "Revisionslog for konfiguration",
      "heading": "Spor konfigurationsændringer",
      "description": "Se, hvem der har ændret RUBISE Home Alarm-indstillinger, hvornår det skete, og hvilke felter der blev ændret. Hemmeligheder maskeres altid.",
      "open": "Åbn revisionslog",
      "close": "Luk revisionslog",
      "empty": "Ingen poster i konfigurationens revisionslog matcher de nuværende filtre.",
      "loaded": "{{count}} revisionsposter indlæst.",
      "loaded_one": "{{count}} revisionspost indlæst.",
      "exported": "Eksport af revisionslog er klar.",
      "confirmPurge": "Rydde revisionsposter, der er ældre end den valgte opbevaringsperiode? Denne handling opretter en ny revisionspost.",
      "purged": "{{count}} revisionsposter ryddet.",
      "purged_one": "{{count}} revisionspost ryddet.",
      "filters": {
        "category": "Kategori",
        "actor": "Aktør",
        "dateRange": "Datointerval",
        "search": "Søg"
      },
      "actions": {
        "refresh": "Opdater",
        "export": "Eksportér",
        "exportJson": "Eksportér JSON",
        "exportCsv": "Eksportér CSV",
        "purge": "Ryd gamle poster",
        "viewDetails": "Vis detaljer",
        "hideDetails": "Skjul detaljer"
      },
      "settings": {
        "title": "Indstillinger for revision",
        "enabled": "Revisionslog aktiveret",
        "retentionDays": "Opbevaringsperiode",
        "maxEntries": "Maksimalt antal poster",
        "saved": "Indstillinger for revision gemt."
      },
      "retention": {
        "days": "{{days}} dage",
        "forever": "For evigt"
      },
      "categories": {
        "users": "Brugere",
        "modes": "Tilstande",
        "zones": "Zoner",
        "sensors": "Sensorer",
        "sensorAlerts": "Sensoradvarsler",
        "notifications": "Underretninger",
        "notificationTemplates": "Underretningsskabeloner",
        "recipes": "Opskrifter",
        "smartArmTriggers": "Smarte tilkoblingsudløsere",
        "sosDuress": "SOS / Tvang",
        "rfBridge": "RF Bridge",
        "esphome": "ESPHome-styring",
        "mqtt": "MQTT",
        "alarmCard": "Alarmkort",
        "system": "System",
        "configLock": "Konfigurationslås",
        "backupRestore": "Sikkerhedskopi / Gendannelse",
        "guidedSetup": "Guidet opsætning",
        "history": "Historik",
        "auditLog": "Revisionslog for konfiguration",
        "deviceCapabilityRegistry": "Register over enhedsfunktioner",
        "guidedTest": "Kør guidet alarmtest"
      },
      "actor": {
        "system": "System"
      },
      "details": {
        "action": "Handling",
        "method": "Metode",
        "noFieldChanges": "Der blev ikke registreret ændringer på feltniveau for denne post."
      },
      "sensitive": {
        "changed": "Ændret",
        "set": "Angivet",
        "notSet": "Ikke angivet"
      },
      "summary": {
        "updated": "Konfiguration opdateret",
        "created": "Konfiguration oprettet",
        "deleted": "Konfiguration slettet",
        "enabled": "Konfiguration aktiveret",
        "disabled": "Konfiguration deaktiveret",
        "restored": "Konfiguration gendannet",
        "exported": "Konfiguration eksporteret"
      },
      "errors": {
        "loadFailed": "Revisionsloggen kunne ikke indlæses.",
        "exportFailed": "Revisionsloggen kunne ikke eksporteres.",
        "purgeFailed": "Revisionsloggen kunne ikke ryddes.",
        "settingsFailed": "Indstillingerne for revision kunne ikke gemmes."
      }
    },
    "deviceCapabilities": {
      "title": "Register over enhedsfunktioner",
      "description": "Gennemgå styrbare Home Assistant-entiteter, registrer betroede handlingsmål, og test handlinger, der bruges af alarmopskrifter.",
      "open": "Åbn register",
      "refresh": "Opdater funktioner",
      "system": {
        "heading": "Gennemgå handlingsmål",
        "summary": "{{registered}} registreret · {{available}} tilgængelige · {{untested}} utestede · {{unavailable}} utilgængelige"
      },
      "summary": {
        "availableEntities": "Tilgængelige entiteter",
        "registeredTargets": "Registrerede mål",
        "untestedTargets": "Utestede mål",
        "unavailableTargets": "Utilgængelige mål"
      },
      "sections": {
        "registered": "Registrerede handlingsmål",
        "registeredDescription": "Betroede mål, som RUBISE kan tilbyde i Opskrifter, tidsplaner og redigeringer af alarmreaktioner.",
        "available": "Tilgængelige styrbare entiteter",
        "availableDescription": "Home Assistant-entiteter med kendte sikre handlinger. Ukendte domæner kan stadig bruges via manuelle tjenestekald.",
        "manual": "Manuelle reserver",
        "manualDescription": "Registrer en Home Assistant-entitet manuelt, eller fortsæt med at bruge brugerdefinerede hændelser og avancerede tjenestekald."
      },
      "filters": {
        "search": "Søg",
        "domain": "Domæne",
        "area": "Område",
        "availableOnly": "Kun tilgængelige",
        "registeredOnly": "Kun registrerede"
      },
      "actions": {
        "registerTarget": "Registrer mål",
        "editTarget": "Rediger mål",
        "deleteTarget": "Slet mål",
        "test": "Test",
        "refresh": "Opdater"
      },
      "fields": {
        "entity": "Entitet",
        "friendlyName": "Venligt navn",
        "category": "Kategori",
        "preferredAction": "Foretrukken handling",
        "defaultParameters": "Standardparametre",
        "notes": "Noter",
        "lastTested": "Sidst testet"
      },
      "capabilities": {
        "turnOn": "Tænd",
        "turnOff": "Sluk",
        "toggle": "Skift",
        "activate": "Aktivér",
        "run": "Kør",
        "lock": "Lås",
        "unlock": "Lås op",
        "openCover": "Åbn",
        "closeCover": "Luk",
        "stopCover": "Stop",
        "press": "Tryk",
        "volumeSet": "Angiv lydstyrke",
        "manualService": "Manuelt tjenestekald"
      },
      "capabilityDescriptions": {
        "turn_on": "Tænd entiteten.",
        "turn_off": "Sluk entiteten.",
        "toggle": "Skift entitetens tilstand.",
        "activate_scene": "Aktivér en scene.",
        "run_script": "Kør et script.",
        "lock": "Lås en lås-entitet.",
        "unlock": "Lås en lås-entitet op.",
        "open_cover": "Åbn en cover.",
        "close_cover": "Luk en cover.",
        "stop_cover": "Stop covers bevægelse.",
        "press_button": "Tryk på en knap-entitet.",
        "volume_set": "Angiv mediaafspillerens lydstyrke.",
        "manual_service": "Brug et avanceret Home Assistant-tjenestekald."
      },
      "parameters": {
        "brightness": "Lysstyrke",
        "brightnessPct": "Lysstyrke",
        "transition": "Overgang",
        "duration": "Varighed",
        "tone": "Tone",
        "volume": "Lydstyrke"
      },
      "status": {
        "available": "Tilgængelig",
        "unavailable": "Utilgængelig",
        "unknown": "Ukendt"
      },
      "warnings": {
        "entityUnavailable": "Entitet utilgængelig",
        "entityMissing": "Entitet mangler",
        "unsupportedAction": "Ikke-understøttet handling",
        "unknownCapability": "Ukendt funktion",
        "untestedTarget": "Utestet mål",
        "securitySensitiveAction": "Sikkerhedsfølsom handling",
        "loudActionRequiresConfirmation": "Højlydt handling",
        "manualServiceUsed": "Manuel tjeneste"
      },
      "test": {
        "title": "Test handlingsmål",
        "warningSiren": "Dette kan aktivere en sirene eller en højlydt enhed. Fortsæt?",
        "warningUnlock": "Oplåsning er sikkerhedsfølsom og anbefales ikke til alarmautomatiseringer.",
        "confirmRisky": "Denne handling kan være højlydt eller sikkerhedsfølsom. Fortsæt?",
        "testing": "Tester...",
        "success": "Testen lykkedes",
        "failed": "Testen mislykkedes"
      }
    },
    "escalation": {
      "title": "Eskalering",
      "description": "Konfigurer yderligere underretninger, hvis en alarm eller SOS-hændelse forbliver uløst. Standardmål får besked med det samme som hidtil; eskaleringsmål kontaktes først efter forsinkelsen.",
      "enabled": "Aktivér eskalering",
      "delayValue": "{{seconds}} s forsinkelse",
      "delay": {
        "label": "Eskalér efter",
        "default": "Standarden er 600 sekunder (10 minutter). Minimum er 60 sekunder."
      },
      "targets": "Eskaleringsmål",
      "targetsHelp": "Vælg ekstra underretningsgrupper eller enkeltenheder, der kun kontaktes under eskalering.",
      "targetCount": "{{count}} mål",
      "targetCount_one": "{{count}} mål",
      "groups": "Underretningsgrupper",
      "devices": "Enkeltenheder",
      "severity": "Alvorlighed",
      "fireEvent": "Udløs Home Assistant-hændelse",
      "eventName": "Hændelsesnavn",
      "eventHelp": "Avancerede automatiseringer kan lytte efter denne Home Assistant-hændelse.",
      "stopWhenAcknowledged": "Stop ved kvittering",
      "alarm": {
        "title": "Alarmeskalering",
        "description": "Eskalér, når alarmen forbliver udløst efter forsinkelsen.",
        "flowHelp": "Almindelige alarmmål får besked med det samme. Eskaleringsmål får kun besked, hvis alarmen forbliver aktiv efter forsinkelsen."
      },
      "sos": {
        "title": "Eskalering af SOS / Tvang",
        "description": "Eskalér, når en SOS- eller tvangshændelse forbliver aktiv efter forsinkelsen.",
        "flowHelp": "Almindelige SOS-mål får besked med det samme. Eskaleringsmål får kun besked, hvis hændelsen stadig er aktiv efter forsinkelsen."
      },
      "repeat": {
        "enabled": "Gentag eskalering",
        "interval": "Gentag hver",
        "maxRepeats": "Maksimalt antal gentagelser",
        "maxRepeatsHelp": "0 betyder, at den fortsætter med at gentage, indtil alarmen eller hændelsen er løst."
      },
      "warning": {
        "title": "Brug eskalering med omtanke",
        "body": "Eskalering kan give besked til yderligere personer eller udløse eksterne automatiseringer, hvis en alarm eller SOS-hændelse forbliver uløst. Test forløbet, og sørg for, at modtagerne forstår, hvad beskeden betyder.",
        "silentDuress": "Eskalering af stille tvang kan afsløre nødstatus for flere modtagere eller automatiseringer. Eskalér kun til betroede mål.",
        "autoReset": "Disse tilstande nulstiller alarmen, før forsinkelsen er gået, så den eskaleres aldrig: {modes}. Brug en kortere forsinkelse, eller slå “Automatisk nulstilling efter timeout” fra for disse tilstande."
      },
      "test": {
        "alarmNotification": "Test underretning om alarmeskalering",
        "sosNotification": "Test underretning om SOS-eskalering",
        "event": "Udløs testeskaleringshændelse",
        "success": "Eskaleringstest sendt.",
        "failed": "Eskaleringstest mislykkedes."
      },
      "history": {
        "alarmScheduled": "Alarmeskalering planlagt",
        "alarmCancelled": "Alarmeskalering annulleret",
        "alarmSent": "Alarmeskalering sendt",
        "sosScheduled": "SOS-eskalering planlagt",
        "sosCancelled": "SOS-eskalering annulleret",
        "sosSent": "SOS-eskalering sendt"
      },
      "events": {
        "alarmEscalated": "Alarm eskaleret",
        "sosEscalated": "SOS eskaleret"
      },
      "errors": {
        "noTargets": "Vælg eskaleringsmål, eller aktivér Home Assistant-hændelsen.",
        "invalidDelay": "Eskaleringsforsinkelsen skal være mindst 60 sekunder.",
        "targetMissing": "Et eller flere eskaleringsmål findes ikke længere."
      },
      "people": "Personer"
    },
    "settingsSave": {
      "saved": "Gemt",
      "unsaved": "{{count}} ikke-gemte ændringer",
      "unsaved_one": "{{count}} ikke-gemt ændring",
      "saving": "Gemmer...",
      "discard": "Kassér",
      "retry": "Prøv igen",
      "failed": "Lagring mislykkedes",
      "failedWithReason": "Lagring mislykkedes: {{reason}}",
      "configLockRequired": "Oplåsning påkrævet",
      "conflict": "Indstillingerne er ændret andetsteds. Opdater og gennemgå, før du gemmer.",
      "partialFailure": "Nogle indstillinger kunne ikke gemmes.",
      "reloaded": "Indstillingerne er gemt og opdateret.",
      "noPendingChanges": "Ingen ventende ændringer",
      "discardConfirm": "Kassér {{count}} ikke-gemte ændringer?",
      "discardConfirm_one": "Kassér {{count}} ikke-gemt ændring?",
      "leaveConfirm": "Nogle ændringer er endnu ikke bekræftet som gemt. Forlad alligevel?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Aktivitet og historik",
        "description": "Komprimér gentagne PIR- eller bevægelsesudbrud til én læsbar aktivitetssession i Oversigt, Historik og Smart alarmkort. Rå RF Bridge-diagnostik og vurdering af alarmudløsning er uændret.",
        "enabled": {
          "label": "Komprimér gentagen bevægelsesaktivitet",
          "description": "Når det er aktiveret, vises gentagne bevægelseshændelser fra den samme sensor som én kort session i stedet for mange dublerede rækker."
        },
        "viewMode": {
          "label": "Standardvisning af aktivitet",
          "description": "Grupperet visning holder den normale historik læsbar. Rå visning er stadig tilgængelig via aktivitets-API'et med view=raw."
        }
      },
      "viewModes": {
        "grouped": "Grupperede sessioner",
        "raw": "Rå hændelser"
      },
      "types": {
        "pir": "PIR-bevægelse",
        "motion": "Bevægelse",
        "door": "Dør",
        "contact": "Kontakt",
        "window": "Vindue",
        "generic": "Generisk aktivitet"
      },
      "typeHelp": {
        "pir": "Aktiveret som standard for almindelige PIR-udbrud.",
        "motion": "Aktiveret som standard for hændelser af bevægelsestypen.",
        "door": "Deaktiveret som standard, så historikken over åbning/lukning forbliver nøjagtig.",
        "contact": "Deaktiveret som standard, så kontaktovergange forbliver nøjagtige.",
        "window": "Deaktiveret som standard, så historikken over åbning/lukning af vinduer forbliver nøjagtig.",
        "generic": "Deaktiveret som standard for ukendt eller blandet aktivitet."
      },
      "fields": {
        "gapSeconds": "Start ny session efter",
        "gapSecondsHelp": "Hvis den samme sensor rapporterer igen efter så mange sekunder, vises det som en ny aktivitetsrække.",
        "maxSessionSeconds": "Maksimal grupperet session",
        "maxSessionSecondsHelp": "Den længste tid, én komprimeret session kan dække, før senere hændelser starter en ny session."
      },
      "sensor": {
        "title": "Sammenlægning af aktivitet",
        "description": "Tilsidesæt gruppering af aktivitet kun for denne sensor. Alarmudløsning bruger stadig den første hændelse med det samme.",
        "modes": {
          "default": "Brug systemstandard",
          "enabled": "Gruppér altid denne sensor",
          "disabled": "Gruppér aldrig denne sensor"
        }
      },
      "card": {
        "repeatCount": "{{count}} hændelser",
        "repeatCount_one": "{{count}} hændelse"
      },
      "history": {
        "session": "Aktivitetssession",
        "sessionSummary": "{{count}} rå hændelser over {{seconds}} s",
        "sessionSummary_one": "{{count}} rå hændelse over {{seconds}} s",
        "started": "Startet",
        "ended": "Afsluttet"
      },
      "defaults": {
        "title": "Standardpolitik for gruppering",
        "description": "Disse tidsindstillinger bruges af alle aktivitetstyper, der er sat til at bruge standardpolitikken."
      },
      "overrides": {
        "title": "Politikker for sensortyper",
        "description": "Vælg, hvilke aktivitetstyper der grupperes. Åbn kun en række, når typen har brug for brugerdefineret timing.",
        "effectiveTiming": "{{gap}} s pause · {{max}} s maks."
      },
      "status": {
        "enabled": "Aktiveret",
        "disabled": "Deaktiveret",
        "default": "Bruger standard",
        "custom": "Brugerdefineret timing"
      },
      "override": {
        "edit": "Rediger",
        "close": "Luk",
        "done": "Færdig",
        "reset": "Nulstil til standard",
        "policy": "Politik",
        "defaultDescription": "Denne type bruger den globale standard: {{gap}} s før en ny session og {{max}} s maksimal sessionsvarighed.",
        "disabledDescription": "Denne aktivitetstype forbliver nøjagtig og grupperes ikke.",
        "modes": {
          "default": "Brug standard",
          "custom": "Brugerdefineret",
          "disabled": "Deaktiveret"
        }
      }
    },
    "help": {
      "shared": {
        "on": "Til",
        "off": "Fra",
        "action": "? Hjælp",
        "open": {
          "sos": "Åbn SOS / Tvang",
          "mqtt_manager": "Åbn MQTT-styring",
          "zones": "Åbn Zoner",
          "modes": "Åbn Tilstande",
          "system": "Åbn System",
          "devices": "Åbn Enheder",
          "sensors": "Åbn Sensorer",
          "alarm_card": "Åbn Alarmkort",
          "esphome_manager": "Åbn ESPHome-styring",
          "notifications": "Åbn Underretninger"
        },
        "close": "Luk hjælp",
        "contents": "Hjælpeindhold",
        "related": "Relaterede indstillinger",
        "currentSnapshot": "Oversigt over nuværende konfiguration",
        "readOnly": "Denne vejledning er skrivebeskyttet. At åbne den indsender eller forsinker ikke konfigurationsredigeringer."
      },
      "users": {
        "snapshot": {
          "total": "Brugere",
          "lockout": "PIN-udelukkelse",
          "enabled": "Aktiverede brugere",
          "temporary": "Tidsplaner for midlertidig adgang"
        },
        "title": "Hjælp til brugere",
        "sections": {
          "troubleshooting": {
            "title": "Fejlfinding",
            "bullet1": "PIN afvist: bekræft den korrekte bruger-PIN, det midlertidige vindue og den nuværende udelukkelsesstatus.",
            "bullet3": "Fingeraftryk eller RFID mangler: bekræft, at den administrerede ESPHome-enhed og tilmeldingstjenesten er tilgængelige.",
            "body": "Når adgang nægtes, så kontrollér konto, tidsplan, rolle, legitimationsoplysning, læser og udelukkelsestilstand i den rækkefølge.",
            "bullet5": "Uventet adgang: deaktivér først brugeren, og gennemgå derefter hver legitimationsoplysning og seneste aktivitet, før du genaktiverer noget.",
            "bullet2": "Tag ignoreret: bekræft, at tilmeldingen er gennemført, at aliasset er aktiveret, og at den konfigurerede læser modtog en ikke-retained scanning.",
            "bullet4": "Handling nægtet efter identifikation: legitimationsoplysningen virkede, men brugerens rolle eller politik for tilladte handlinger tillod ikke den anmodede handling."
          },
          "testing": {
            "title": "Test adgang sikkert",
            "bullet1": "Bekræft, at brugeren er aktiveret, og at status for midlertidig adgang er Aktiv eller Ubegrænset.",
            "bullet4": "Tilbagekald testlegitimationsoplysningen efter validering, når den ikke er beregnet til løbende brug.",
            "bullet2": "Tilkobl en tilstand med lav risiko, og verificér derefter, at den forventede bruger kan frakoble, når rollen tillader det.",
            "bullet3": "Test én legitimationsoplysning ad gangen, og undersøg brugeraktivitet eller diagnostik for den afgjorte identitet.",
            "warning": "Test ikke udelukkelse, tvang eller SOS-adfærd uden at varsle andre, der kan modtage nødunderretninger.",
            "body": "Test nye brugere og legitimationsoplysninger, mens alarmen er frakoblet, og en anden frakoblingsmetode under administratorkontrol er tilgængelig."
          },
          "roles": {
            "title": "Roller og tilladelser",
            "bullet2": "Bruger: tilkoble og frakoble via godkendte RUBISE-kontrolveje.",
            "body": "Rollerne Administrator, Bruger og Gæst har bevidst forskellig myndighed. Administratorprofiler kan ændre alle indstillinger og åbne konfigurationen fra appen. Til daglig brug skal du tildele en brugerprofil.",
            "warning": "Vælg den mindst kraftfulde rolle, der stadig understøtter personens normale rutine.",
            "bullet1": "Administrator: tilkoble, frakoble, ændre PIN-koder og konfigurere beskyttede tidsindstillinger.",
            "bullet3": "Gæst: kun tilkoble. En Gæst kan ikke frakoble, medmindre rollen eller implementeringen ændres af en fremtidig udtrykkelig politik.",
            "example": "Eksempel: et husstandsmedlem, der almindeligvis betjener alarmen, bruger Bruger. En kortvarig gæst, der kun skal sikre ejendommen, kan bruge Gæst."
          },
          "examples": {
            "title": "Almindelige opsætningsmønstre",
            "bullet3": "Kort besøg: rollen Gæst med et afgrænset vindue for midlertidig adgang.",
            "body": "Byg adgang op omkring personer og ansvar, ikke omkring enheder.",
            "bullet1": "Primær beboer: rollen Bruger, unik PIN og valgfrit personligt tag eller fingeraftryk.",
            "bullet2": "Systemvedligeholder: rollen Administrator med en stærk PIN, der kun bruges til beskyttet konfiguration.",
            "bullet4": "Tabt tag: tilbagekald eller slet det alias, og tilmeld derefter en erstatning uden at ændre brugerens PIN.",
            "example": "Når én legitimationsoplysning er tabt, så fjern kun den, medmindre al adgang for personen skal stoppe."
          },
          "temporary": {
            "title": "Midlertidig og udløbende adgang",
            "bullet2": "Et sluttidspunkt er påkrævet, når midlertidig adgang er aktiveret.",
            "bullet3": "Valgfrie underretninger ved start, før udløb og ved udløb bruger normal underretningsrouting.",
            "bullet1": "Tidspunkter gemmes sikkert og vises i den konfigurerede Home Assistant-tidszone og RUBISEs urformat.",
            "example": "Eksempel: opret en Gæst, hvis adgang begynder før et planlagt besøg og udløber kort efter. Test legitimationsoplysningen, mens vinduet er aktivt.",
            "body": "Midlertidig adgang tilføjer et start- og slutvindue til en bruger uden at oprette en separat alarmmotor. Før vinduet er adgangen planlagt; under det virker legitimationsoplysninger normalt; efter det nægtes godkendelse."
          },
          "overview": {
            "title": "Sådan fungerer brugere og godkendelse",
            "bullet1": "Brug én bruger pr. person, så aktivitet og adgangsbeslutninger forbliver forståelige.",
            "bullet3": "Ændringer af beskyttede brugerindstillinger følger den eksisterende politik for Konfigurationslås.",
            "bullet2": "Brug beskrivende navne, men skriv aldrig en PIN eller rå værdi for legitimationsoplysninger i et navn eller en etiket.",
            "body2": "At deaktivere en bruger afviser alle legitimationsoplysninger, der hører til den bruger. En legitimationsoplysning giver aldrig flere rettigheder, end dens ejer har.",
            "body": "En RUBISE-bruger repræsenterer én person eller identitet med adgang. Rollen definerer, hvilke alarmhandlinger der er tilladt, mens hver PIN, hvert tag, hver RFID-legitimationsoplysning eller hvert fingeraftryk beviser, hvilken bruger der anmoder om handlingen."
          },
          "lockout": {
            "title": "PIN-udelukkelse og mislykkede forsøg",
            "bullet3": "Afvisning fra en legitimationslæser holdes adskilt fra regnskabet over PIN-fejl.",
            "bullet1": "En vellykket PIN-godkendelse nulstiller den akkumulerede eskaleringstilstand for udelukkelse.",
            "bullet2": "Tomme eller ugyldige numeriske indstillinger afvises i stedet for lydløst at erstatte gemte værdier.",
            "warning": "Deaktivér ikke udelukkelse blot for at gøre test lettere. Brug en dedikeret testbruger, og bekræft i stedet den gemte PIN.",
            "body": "PIN-udelukkelse bremser gentagne forkerte PIN-forsøg. Efter den konfigurerede fejlgrænse blokerer RUBISE PIN-godkendelse i den indledende varighed; senere udelukkelser bliver længere med eskaleringsmultiplikatoren."
          },
          "credentials": {
            "title": "PIN-koder, tags, RFID og fingeraftryk",
            "bullet2": "Tilmelding af RFID og fingeraftryk bruger det valgte administrerede ESPHome-panel, når det understøttes.",
            "warning": "Bekræft læseren og brugeren, der vises i tilmeldingspanelet, før du accepterer en ny legitimationsoplysning.",
            "bullet1": "Tilmelding af tag kræver den forventede læser og matchende verifikationsscanninger før bekræftelse.",
            "bullet3": "At deaktivere eller tilbagekalde én legitimationsoplysning deaktiverer ikke automatisk brugeren eller vedkommendes andre legitimationsoplysninger.",
            "bullet4": "Ukendte læsere, ukendte legitimationsoplysninger og afviste retained MQTT-scanninger tæller ikke som mislykkede PIN-forsøg.",
            "example": "Eksempel: én bruger kan have en PIN til tastaturet og et tagalias til en vægmonteret læser. Begge afgøres til de samme tilladelser og den samme brugeraktivitetsidentitet.",
            "body": "En PIN verificeres af RUBISE og vises aldrig efter, den er gemt. Tags og hardwarelegitimationsoplysninger gemmes som beskyttede identiteter eller maskerede aliasser i stedet for rå værdier."
          }
        },
        "intro": "Forstå roller, PIN-koder, midlertidig adgang og de legitimationsoplysninger, der identificerer personer over for RUBISE Home Alarm.",
        "safetyNote": "Legitimationsoplysninger godkender alarmhandlinger. Deaktivér en konto eller legitimationsoplysning med det samme, når adgangen skal stoppe; del ikke administrator-PIN-koder."
      },
      "modes": {
        "title": "Hjælp til tilstande",
        "snapshot": {
          "zones": "Navngivne zoner",
          "enabled": "Aktiverede tilstande",
          "sensors": "Kendte sensorer",
          "total": "Understøttede tilstande"
        },
        "sections": {
          "troubleshooting": {
            "title": "Fejlfinding",
            "bullet3": "Forkert forsinkelse: undersøg tilsidesættelsen pr. zone før den tilstandsdækkende indgangsforsinkelse.",
            "bullet5": "Ny zone uventet aktiv: gem en udtrykkelig zoneindstilling i hver berørt tilstand.",
            "body": "Når en tilstand opfører sig uventet, så sammenlign lagene for sensor, zone, udelukkelse og timing.",
            "bullet4": "Alarmen blev nulstillet uventet: kontrollér, om automatisk nulstilling af udløsning er aktiveret, og dens timeout.",
            "bullet1": "Tilstand mangler: bekræft, at den er aktiveret; skjulte deaktiverede tilstande kan også være udelukket af brugerfladens indstillinger.",
            "bullet2": "Sensoren udløste ikke: bekræft, at sensoren er aktiveret, ikke kun til advarsler, ikke udelukket og i en aktiv zone."
          },
          "testing": {
            "title": "Test en tilstand sikkert",
            "bullet4": "Frakobl under en indgangsforsinkelse, og bekræft, at ingen Udløst-hændelse følger.",
            "bullet1": "Bekræft, at tilstanden er aktiveret, og notér dens forsinkelser for udgang, indgang og pr. zone.",
            "warning": "Varsl husstandens medlemmer, og deaktivér sirenehandlinger, når en lydløs test er nødvendig.",
            "body": "Brug en kontrolleret gennemgang med underretninger og en kendt frakoblingslegitimation til rådighed.",
            "bullet2": "Tilkobl tilstanden, og verificér, at nedtællingen for Tilkobler slutter, før den beskyttede tilstand vises.",
            "bullet3": "Aktivér én sensor fra hver aktiv zone, og bekræft den forventede adfærd for Afventer eller Udløst.",
            "bullet5": "Gennemgå Alarmhistorik og Underretningshistorik for separate livscyklushændelser for indgangsforsinkelse og udløsning."
          },
          "overview": {
            "title": "Hvad en tilkoblet tilstand styrer",
            "bullet1": "Deaktiverede tilstande forbliver konfigureret, men kan ikke starte en ny tilkoblingsovergang.",
            "bullet3": "En alarm, der allerede er tilkoblet, skal frakobles, før en anden tilstand kan vælges.",
            "bullet2": "En udgangsforsinkelse på nul tilkobler med det samme; en positiv forsinkelse går først ind i tilstanden Tilkobler.",
            "body2": "Den stabile tekniske tilstandsnøgle ændres ikke, når du tilpasser dens visningsetiket, så automatiseringer og gemte referencer forbliver kompatible.",
            "body": "En tilkoblet tilstand er en gemt beskyttelsespolitik. Den styrer, om tilstanden er tilgængelig, dens visningsetiket, hvilke zoner der deltager, hvilke sensorer der er udelukket, og hvordan timing for udgang, indgang og udløsning opfører sig."
          },
          "zones": {
            "title": "Zoner og sensorudelukkelser",
            "bullet4": "At udelukke en sensor tilsidesætter dens aktive zone for den tilstand.",
            "bullet3": "At deaktivere en zone forhindrer dens medlemssensorer i at udløse den tilstand.",
            "bullet2": "Ikke tildelt er en reel politikgruppe for sensorer, der ikke er i en navngivet zone.",
            "bullet1": "En zone, der endnu ikke er gemt i en ældre tilstandskonfiguration, behandles som aktiv som standard.",
            "warning": "Efter at have tilføjet, flyttet, omdøbt eller slettet zoner skal du åbne hver aktiveret tilstand og verificere zonemedlemskab og forsinkelser.",
            "body": "Zoner er brede beskyttelsesgrupper. Sensorudelukkelser er snævre undtagelser inden for én tilstand. Brug zoner til den normale struktur og udelukkelser kun til bevidste forskelle pr. sensor."
          },
          "examples": {
            "title": "Tilstandseksempler og grænsetilfælde",
            "bullet3": "Nat: udvalgt bevægelse i stueetagen udelukket, mens ydre åbninger forbliver aktive.",
            "bullet1": "Hjemme: indgang og perimeter aktive, indendørs bevægelse inaktiv, indgangsdør med forsinkelse.",
            "bullet2": "Ude: indgang, perimeter og indendørs aktive, med nok udgangstid til at forlade stedet sikkert.",
            "body": "Behandl hver tilstand som en uafhængig tjekliste i stedet for at antage, at én tilstand arver en anden.",
            "bullet4": "Åben sensor ved tilkobling: normal tilkoblingsvalidering kan blokere eller rapportere tilstanden i henhold til den nuværende politik.",
            "example": "En sensor, der er flyttet til en ny zone, kan blive aktiv i tilstande, hvor zonen endnu ikke har nogen gemt indstilling. Gennemgå tilstanden i stedet for at stole på den gamle zonetildeling."
          },
          "evaluation": {
            "title": "Sådan vurderes sensorhændelser",
            "bullet2": "En sensor, der står på tilstandens udelukkelser, ignoreres for den tilstand.",
            "bullet1": "Den administrerede sensor skal være aktiveret og berettiget til alarmudløsning.",
            "bullet5": "En dubleret eller senere hændelse kan ikke omgå de kanoniske regler for alarmtilstand.",
            "bullet3": "Sensorens navngivne zone, eller Ikke tildelt, hvis den ingen har, skal være aktiv i tilstanden.",
            "bullet4": "Tilsidesættelsen af zonens timing anvendes; ellers bruges tilstandens udløsningstype og indgangsforsinkelse.",
            "body": "RUBISE vurderer en administreret sensorhændelse i en fast rækkefølge, før en indgangsforsinkelse eller udløsning startes.",
            "example": "Eksempel: en aktiveret dørsensor i en aktiv Indgangszone med en brugerdefineret zoneforsinkelse på 30 sekunder starter Afventer i 30 sekunder, selv om tilstandens standard er øjeblikkelig."
          },
          "settings": {
            "title": "Etiketter, forsinkelser og udløsningsadfærd",
            "bullet1": "Øjeblikkelig udløsning bruger ingen indgangsadvarsel for den berørte zone.",
            "bullet3": "Med automatisk nulstilling slået fra forbliver Udløst aktiv, indtil en godkendt frakobling sker.",
            "bullet4": "Timing pr. zone kan bruge tilstandens standard, gennemtvinge øjeblikkelig adfærd eller definere en brugerdefineret forsinkelse.",
            "bullet2": "Adfærd med indgangsforsinkelse starter Afventer og udløser kun, hvis alarmen ikke frakobles i tide.",
            "warning": "En kort indgangsforsinkelse reducerer reaktionstiden. En lang forsinkelse giver mere tid, før alarmen udløses fuldt ud.",
            "body": "Udgangsforsinkelse styrer, hvor længe tilkoblingen venter. Indgangsforsinkelse styrer advarselsperioden, før en beskyttet hændelse bliver en udløsning. Udløsningstimeout gælder kun, når automatisk nulstilling af udløsning er aktiveret."
          },
          "types": {
            "title": "Hjemme, Ude, Nat, Ferie og Brugerdefineret omgåelse",
            "bullet3": "Tilkobl nat kan tilpasses soveområder og indgangsadfærd om natten.",
            "warning": "Tilstandsnavne er kun vejledende. Gennemgå de aktive zoner, der vises på hvert tilstandskort.",
            "bullet4": "Tilkobl ferie kan bruge strengere eller længerevarende beskyttelse af en tom ejendom.",
            "bullet1": "Tilkobl hjemme beskytter almindeligvis indgange og perimetersensorer, mens folk er indenfor.",
            "bullet5": "Tilkobl med brugerdefineret omgåelse er en ekstra udtrykkelig politik, ikke en automatisk midlertidig undtagelse.",
            "bullet2": "Tilkobl ude omfatter almindeligvis indendørs bevægelsessensorer samt indgange og perimetersensorer.",
            "body": "RUBISE understøtter fem stabile tilstande: Tilkobl hjemme, Tilkobl ude, Tilkobl nat, Tilkobl ferie og Tilkobl med brugerdefineret omgåelse. Deres navne beskriver den tilsigtede brug, men den egentlige beskyttelse kommer fra din gemte zone- og timingkonfiguration."
          }
        },
        "intro": "Lær, hvordan hver tilkoblet tilstand vælger zoner, forsinkelser og sensorundtagelser, før alarmen kan udløses.",
        "safetyNote": "Ændringer af tilstande påvirker fremtidige tilkoblings- og udløsningsbeslutninger. Test ændringer, mens systemet er frakoblet, og verificér hver beskyttet indgang, før du stoler på dem."
      },
      "zones": {
        "title": "Hjælp til Zoner",
        "snapshot": {
          "named": "Navngivne zoner",
          "empty": "Tomme zoner",
          "assigned": "Tildelte sensorer",
          "unassigned": "Ikke-tildelte sensorer"
        },
        "sections": {
          "overview": {
            "title": "Hvad zoner gør",
            "bullet2": "En zone kan være tom, mens enheder planlægges eller udskiftes.",
            "bullet3": "Sensoradvarsler og kilder kun til advarsler er adskilt fra normal vurdering af zoneudløsning.",
            "body2": "Zonenavne er til mennesker; RUBISE beholder en stabil intern zonenøgle, når du omdøber en eksisterende zone.",
            "bullet1": "Brug zoner, der svarer til beskyttelsesadfærd, såsom Indgang, Perimeter, Indendørs eller en etage eller et område.",
            "body": "En zone grupperer administrerede alarmsensorer, så hver tilstand kan aktivere gruppen og anvende én timingpolitik. En sensor kan tilhøre mere end én navngivet zone."
          },
          "troubleshooting": {
            "title": "Fejlfinding",
            "bullet1": "Sensor mangler: bekræft, at den findes og er aktiveret under Sensorer, før du tildeler den.",
            "bullet5": "Navne, der ligner dubletter: sammenlign administrerede sensor-ID'er under Sensorer, før du ændrer medlemskab.",
            "bullet3": "Slettet zone påvirker stadig en tilstandsoversigt: åbn og gem tilstanden for at fjerne eller erstatte forældede timingreferencer.",
            "bullet4": "Sensor udløser, selv om den troedes ubeskyttet: undersøg destinationszonens eller Ikke tildelt-politikken og tilstandens udelukkelser.",
            "bullet2": "Sensor optræder i flere politikker: gennemgå alle dens medlemskaber af normale zoner og de aktive zoner i den nuværende tilstand.",
            "body": "Når en sensor optræder i den forkerte politik, så start med dens administrerede sensor-ID, gennemgå hver normal zone, der indeholder den, og kontrollér derefter, hvilke af disse zoner der er aktive i tilstanden."
          },
          "unassigned": {
            "title": "Ikke-tildelte sensorer",
            "bullet1": "Hver tilstand kan beskytte eller ignorere Ikke tildelt uafhængigt.",
            "bullet2": "Når en navngivet zone slettes, flyttes dens sensorer uden anden zone automatisk til Ikke tildelt.",
            "bullet3": "Nye sensorer forbliver Ikke tildelt, indtil du bevidst placerer dem i en navngivet zone.",
            "warning": "Antag ikke, at en ikke-tildelt sensor ignoreres. Standardpolitikken for tilstande kan beskytte Ikke tildelt.",
            "body": "Ikke tildelt er den beregnede gruppe af administrerede sensorer, der ikke hører til nogen navngivet zone. Det er ikke en gemt zone, der kan omdøbes eller slettes."
          },
          "testing": {
            "title": "Test zoneændringer sikkert",
            "bullet1": "Udvid hver zone, og bekræft, at den indeholder de sensorer, du forventer.",
            "bullet3": "Åbn hver aktiveret tilstand, og bekræft aktive zoner og forsinkelser pr. zone.",
            "bullet2": "Kontrollér listen Ikke tildelt for sensorer, der er flyttet ved en sletning eller en ufuldstændig redigering.",
            "bullet4": "Tilkobl en kontrolleret testtilstand, og aktivér én repræsentativ sensor pr. ændret zone.",
            "bullet5": "Bekræft den forventede indgangsforsinkelse eller øjeblikkelige udløsning, og frakobl derefter med en godkendt legitimationsoplysning.",
            "body": "Efter redigering af zoner skal du verificere den resulterende politik fra både siderne Zoner og Tilstande, før du tilkobler normalt."
          },
          "membership": {
            "title": "Tilføj, omdøb, flyt og slet",
            "bullet3": "Sletning fjerner den navngivne zone. Sensorer uden anden zone bliver Ikke tildelt.",
            "bullet1": "Omdøbning bevarer den eksisterende interne zonenøgle og sensormedlemskab.",
            "bullet4": "At slette en zone sletter ikke dens sensorer eller deres aktivitetshistorik.",
            "bullet2": "At flytte en sensor ændrer, hvilken zonepolitik og zoneforsinkelse der gælder for fremtidige hændelser.",
            "warning": "Nuværende sletning omskriver ikke automatisk alle gemte referencer til tilstandsforsinkelser. Gennemgå og gem de berørte tilstande efter sletning.",
            "body": "Når du tilføjer eller redigerer en zone, bestemmer du, hvilke sensorer den indeholder. Valgte sensorer bliver også i de andre navngivne zoner, de hører til."
          },
          "modeImpact": {
            "title": "Hvordan zoneændringer påvirker tilstande",
            "bullet3": "En omdøbt zone beholder sin politik, fordi den interne nøgle er uændret.",
            "bullet2": "En nyoprettet zone uden en udtrykkelig ældre tilstandsindstilling behandles som aktiv.",
            "bullet4": "En slettet zone forsvinder fra brugerfladen Zoner; dens sensorer uden anden zone følger politikken for Ikke tildelt.",
            "bullet1": "En sensor, der flyttes til en anden zone, følger straks destinationszonens tilstandspolitik.",
            "example": "Eksempel: at flytte en indendørs bevægelsessensor til Indgang kan give den en indgangsforsinkelse i tilstanden Ude, hvis Indgang har en forsinket tilsidesættelse.",
            "body": "Tilstande gemmer valg af aktive zoner og valgfrie forsinkelser efter stabil zonenøgle. Ændring af medlemskab kan derfor ændre beskyttelsen uden at ændre selve tilstandskortet."
          },
          "behavior": {
            "title": "Altid aktiv og bekræftelse fra to sensorer",
            "body": "Hver zone har to valgfrie adfærd under Zoneadfærd i zonedialogen.",
            "bullet1": "Altid aktiv (24 timer): zonens sensorer udløser alarmen med det samme i enhver tilstand, også Frakoblet og under udgangs- eller indgangsforsinkelse. Ingen tilstand, undtagelse eller omgåelse af åben sensor kan dæmpe dem.",
            "bullet2": "Brug Altid aktiv til gas-, vand- eller sabotagesensorer, der skal få sirenen til at lyde. Uden den sender disse sensorer kun deres Sensoradvarsel, mens alarmen er frakoblet.",
            "bullet3": "Kræver en anden sensor: en enkelt udløsning udløser ikke. En anden sensor i den samme zone skal også udløses inden for vinduet (10 til 600 sekunder). En ubekræftet udløsning registreres kun i historikken.",
            "bullet4": "Bekræftelse kræver mindst to sensorer og kan ikke kombineres med Altid aktiv. En sensor, der også er i en zone uden bekræftelse, udløser stadig på egen hånd.",
            "warning": "En zone med Altid aktiv går af dag og nat, også mens du er hjemme og alarmen er frakoblet. En enkelt dørkontakt i en bekræftelseszone udløser aldrig alarmen alene."
          },
          "examples": {
            "title": "Praktiske opsætninger og grænsetilfælde",
            "bullet1": "Indgang: døre, der bruges ved normal ankomst, ofte med en indgangsforsinkelse.",
            "bullet2": "Perimeter: vinduer og ydre åbninger, der kan udløse øjeblikkeligt.",
            "bullet3": "Indendørs: bevægelsessensorer, der almindeligvis er aktive, når du er Ude, og inaktive, når du er Hjemme.",
            "bullet4": "Ikke tildelt: midlertidigt opbevaringsområde, der stadig skal gennemgås i hver tilstand.",
            "body": "Foretræk et lille antal adfærdsfokuserede zoner frem for mange rum med identiske politikker.",
            "example": "Hvis ét vindue har brug for anden adfærd end resten af Perimeter, så brug en sensorudelukkelse i tilstanden eller en særskilt zone, kun når forskellen er tilsigtet og vedligeholdes."
          }
        },
        "intro": "Organisér administrerede sensorer i navngivne beskyttelsesgrupper, og forstå, hvordan zoneændringer påvirker tilkoblede tilstande.",
        "safetyNote": "Zoner organiserer alarmbeslutninger; de erstatter ikke aktivering af sensorer, tilstandsudelukkelser eller timing pr. tilstand.",
        "modeReviewWarning": "Vigtigt: efter enhver ændring af zonemedlemskab, omdøbning eller sletning skal du gennemgå hver aktiveret tilstand. Politik for nye eller ikke-tildelte zoner kan være aktiv som standard, og referencer til timing for slettede zoner kan blive i gemte tilstandsdata, indtil tilstanden opdateres."
      },
      "sensorAlerts": {
        "severity": {
          "info": "Info",
          "warning": "Advarsel",
          "critical": "Kritisk",
          "emergency": "Nødsituation"
        },
        "snapshot": {
          "total": "Regler",
          "enabled": "Aktiverede regler",
          "recent": "Seneste advarsler",
          "disabled": "Deaktiverede regler",
          "scheduled": "Planlagte regler",
          "severity": "Standardalvorlighed"
        },
        "related": {
          "rules": "Åbn Regler",
          "zones": "Åbn Zoner",
          "sensors": "Åbn Sensorer",
          "recent": "Åbn Seneste advarsler",
          "notifications": "Åbn Underretninger",
          "settings": "Åbn indstillinger for Sensoradvarsler",
          "messageEditor": "Åbn Meddelelseseditor",
          "history": "Åbn Underretningshistorik"
        },
        "sections": {
          "edgeCases": {
            "title": "14. Grænsetilfælde",
            "bullet1": "Deaktiverede eller utilgængelige kilder giver ingen advarsel og ændrer ikke alarmtilstanden.",
            "bullet2": "Ændringer i zonemedlemskab træder i kraft under kørsel; tomme eller slettede zoner kan ikke udløse.",
            "bullet3": "Et slettet mål eller en tom gruppe kan efterlade ingen aktiveret destination, så ingen afsendelse hævdes.",
            "warning": "En tilkoblet alarm kan uafhængigt behandle den samme kilde efter sin normale tilstandspolitik.",
            "bullet4": "En underretningsfejl ændrer aldrig alarmtilstanden, og andre afgjorte enheder forsøges stadig efter tur.",
            "bullet5": "Regler, indstillinger, Seneste advarsler og tidsstempler for ventetid gemmes i lageret for Sensoradvarsler; oprydning efter opbevaring gælder stadig.",
            "body": "Administrerede hændelser vurderes som aktivitet; udtrykkelige inaktive hændelser og inaktive tilstande ignoreres. Home Assistant binary sensors udløser kun ved en reel overgang fra en inaktiv værdi til den konfigurerede aktive værdi, ikke kontinuerligt, mens de er aktive."
          },
          "events": {
            "title": "11. Home Assistant-hændelser",
            "warning": "Undgå automatiseringsløkker, der gentagne gange ændrer den samme kilde. Tilføj betingelser og en passende ventetid.",
            "bullet2": "Den er beregnet til avancerede Home Assistant-automatiseringer. For at køre handlinger fra RUBISE selv skal du knytte reglen til en Alarmreaktion; Sensoradvarsler kører ingen andre handlinger.",
            "bullet1": "Hændelsen indeholder renset metadata om regel, kilde, sensor, zone, alvorlighed, tidsplan og mål, hvor det er tilgængeligt.",
            "body": "Når global publicering af hændelser og reglens hændelsesindstilling er aktiveret, udløser RUBISE rubise_home_alarm_sensor_alert, efter den berettigede advarsel er registreret."
          },
          "uses": {
            "title": "13. Almindelig brug",
            "bullet4": "Låge: kontakt, Altid, ventetid på 30 sekunder.",
            "bullet3": "Medicinskab: kontakt, Altid, plejerens enhed, Advarsel.",
            "bullet1": "Skur bagved: bevægelse, Altid, ejerens enhed, Advarsel, ventetid på 5 minutter.",
            "bullet2": "Fritliggende garage: zone, 22:00-07:00, sikkerhedsgruppe, Advarsel, ventetid på 2 minutter.",
            "bullet5": "Fryserdør: skabelon-binary sensor, der kun aktiveres efter den ønskede åbne varighed.",
            "body": "Vælg en alvorlighed og en ventetid, der svarer til omkostningen ved gentagen aktivitet, ikke til rummets betydning efter navn."
          },
          "recent": {
            "title": "9. Seneste advarsler",
            "bullet1": "Det er ikke Alarmhistorik, Underretningshistorik eller permanent revisionslager.",
            "bullet2": "Antal dage for opbevaring og maksimalt antal poster styres under Indstillinger og ryddes automatisk.",
            "bullet3": "Ryd Seneste advarsler fjerner kun dette feed, ikke regler, sensorer, tidsstempler for ventetid, Alarmhistorik eller Underretningshistorik.",
            "body": "Seneste advarsler er et kortvarigt kørselsfeed over rigtige udløsninger af Sensoradvarsler, der passerede kildematch, tidsplan, ventetid og målafgørelse. Det kan vise reglen, kilden, zonen, alvorligheden, en oversigt over destinationer og tidspunktet."
          },
          "testing": {
            "title": "15. Sikker test",
            "bullet1": "Brug én testenhed og alvorligheden Info eller Advarsel.",
            "bullet4": "Test en natlig tidsplan nær dens start, midnat og slutning.",
            "bullet3": "Gentag inden for og efter ventetiden for at verificere grænserne for undertrykkelse.",
            "bullet2": "Aktivér kilden, mens alarmen er frakoblet, og bekræft, at hovedalarmen forbliver Frakoblet.",
            "bullet5": "Test kun samspil med tilkoblet alarm, efter du har gennemgået sirener, eskaleringer, reaktioner og en pålidelig frakoblingsmetode.",
            "warning": "Varsl personer, der kan modtage sikkerhedsunderretninger, før du tester adfærd for Kritisk, Nødsituation eller tilkoblet alarm.",
            "body": "Test først routing, derefter rigtig aktivering, ventetid, tidsplan og til sidst samspil med alarmen i et kontrolleret miljø."
          },
          "creating": {
            "title": "4. Oprettelse af en regel",
            "bullet2": "Vælg alvorligheden Info, Advarsel, Kritisk eller Nødsituation.",
            "bullet1": "Vælg en eller flere aktiverede underretningsenheder eller grupper.",
            "bullet3": "Vælg Altid, Planlagt eller Deaktiveret, og konfigurer en ventetid.",
            "bullet4": "Valgfrie kontroller omfatter en Home Assistant-hændelse og placering kun til advarsler, hvor kildetypen understøtter det.",
            "bullet5": "Gem, og brug derefter Test til at verificere routing og gengivelse af meddelelsen uden at simulere en ændring af sensortilstand.",
            "example": "Et tydeligt navn som Aktivitet i skur bagved er lettere at fejlfinde end en enhedsmodel eller et internt entitets-ID.",
            "body": "Åbn Regler, vælg Tilføj advarselsregel, giv den et navn ud fra formålet, vælg derefter Administreret sensor, Home Assistant binary sensor eller Zone, og vælg de nøjagtige kilder."
          },
          "troubleshooting": {
            "title": "16. Fejlfinding",
            "bullet4": "Forkert tid: verificér Home Assistants tidszone, dens præference for 12/24 timer og den natlige startdag.",
            "bullet5": "Zoneregel stoppede: bekræft, at zonen stadig findes og indeholder aktiverede sensorer.",
            "bullet2": "Ingen post i Seneste: hændelsen mislykkedes ved matchning, tidsplan, ventetid eller målafgørelse.",
            "bullet6": "HA-hændelse mangler: aktivér både globale hændelser for Sensoradvarsler og reglens hændelsesindstilling.",
            "bullet1": "Post i Seneste, men ingen telefonunderretning: undersøg Underretningshistorik og enhedens leveringsadfærd.",
            "bullet3": "For mange advarsler: forlæng ventetiden, indsnævr tidsplanen, eller brug en varighedsbevidst skabelon-binary sensor.",
            "body": "Hvis Test virker, men rigtig aktivitet ikke gør, så kontrollér i denne rækkefølge global aktivering, reglen, kildens tilstandsovergang, tidsplan, ventetid, kildens aktivering, nuværende zonemedlemskab og målets tilgængelighed."
          },
          "alertOnly": {
            "title": "8. Sensorer kun til advarsler",
            "bullet3": "At flytte en sensor ændrer dens normale tilstands- og zoneadfærd.",
            "bullet1": "Kun advarsler er et valg i organiseringen af sensorer, ikke en underretningskontakt.",
            "warning": "Gennemgå Tilstande og zonemedlemskab, før du bekræfter en flytning til kun advarsler.",
            "bullet2": "Det gælder ikke regler for Home Assistant binary sensors eller direkte zoneregler.",
            "body": "Understøttede regler for administrerede sensorer kan flytte sensorer til det dedikerede område kun til advarsler. Sensoren forbliver aktiveret for Sensoradvarsler, men udløser ikke hovedalarmen via den zonetildeling."
          },
          "targets": {
            "title": "5. Mål og alvorlighed",
            "bullet1": "Info passer til rutineaktivitet.",
            "bullet2": "Advarsel er til aktivitet, der kræver opmærksomhed.",
            "bullet3": "Kritisk og Nødsituation kan vælge stærkere enhedsadfærd og bør bruges bevidst.",
            "bullet4": "Underretningshistorik registrerer faktiske leveringsforsøg pr. enhed; Seneste advarsler er kun feedet over udløsninger af Sensoradvarsler.",
            "warning": "Rutinebevægelse med alvorligheden Kritisk eller Nødsituation kan give lyd eller tilsidesættelse af lydstyrke, som er konfigureret for den enhed.",
            "body": "En regel afgør de valgte grupper og enheder til aktiverede underretningsenheder. Grupper bruger deres nuværende medlemskab. Hvis ingen aktiveret destination afgøres, sender RUBISE ikke og opretter ikke en vellykket udløsning under Seneste advarsler."
          },
          "overview": {
            "title": "1. Hvad Sensoradvarsler gør",
            "bullet1": "De tilkobler eller frakobler ikke alarmen.",
            "bullet2": "De går ikke ind i Indgangsforsinkelse eller Udløst.",
            "bullet3": "De aktiverer ikke sirener, alarmreaktioner eller Opskrifter.",
            "bullet4": "Leveringsindstillinger for underretningsenheder og adfærd i Meddelelseseditor gælder stadig.",
            "body2": "Efter et reelt forsøg på afsendelse gemmer RUBISE en renset post under Seneste advarsler og kan udløse en valgfri Home Assistant-hændelse.",
            "example": "Brug Sensoradvarsler til et skur, en låge, en postkasse, et skab, en fryserdør, et værksted, et lagerrum eller anden aktivitet, det er værd at vide om, uden at behandle den som et indbrud.",
            "body": "Sensoradvarsler giver dig besked, når udvalgte binære aktivitetskilder bliver aktive, også mens RUBISE Home Alarm er frakoblet. En matchende regel kontrollerer sin tidsplan, ventetid pr. kilde og aktiverede underretningsmål, før den sender."
          },
          "sources": {
            "title": "3. Kilder og regeltyper",
            "bullet2": "Zoneregler gemmer zone-ID'er og afgør det nuværende medlemskab under kørsel.",
            "bullet3": "At flytte en sensor ind i eller ud af en valgt zone ændrer, hvad dens zoneregel overvåger.",
            "bullet4": "En tom, slettet eller ugyldig zone kan ikke give en advarsel og kræver gennemgang af konfigurationen.",
            "bullet1": "Numeriske entiteter overvåges ikke direkte; opret først en Home Assistant-grænse eller en skabelon-binary sensor.",
            "example": "Fryserens temperatur over en grænse: numerisk sensor -> Home Assistant-grænse som binary sensor -> regel for Sensoradvarsel.",
            "body": "Regler for administrerede sensorer overvåger kilder, der administreres af RUBISE, herunder understøttede RF Bridge-, MQTT-, ESPHome-, Home Assistant- og brugerdefinerede sensorer. Regler for Home Assistant binary sensors overvåger valgte binary_sensor-entiteter. Zoneregler overvåger de nuværende medlemmer af valgte RUBISE-zoner."
          },
          "settings": {
            "title": "10. Indstillinger for Sensoradvarsler",
            "bullet2": "Standarder udfylder nye eller ufuldstændige regelværdier; de ændrer ikke hovedalarmens tilstande.",
            "bullet3": "Disse indstillinger ændrer ikke indgangsforsinkelse, påmindelser om udløsning, sirener eller regler for alarmunderretninger.",
            "bullet1": "Regelspecifikke mål, alvorlighed, ventetid, tidsplan og hændelsesindstillinger har forrang, hvor de er gemt.",
            "body": "Indstillinger indeholder standarder for Sensoradvarsler og grænser for kørselsfeedet: standardgruppe, alvorlighed, ventetid, automatisk Home Assistant-tid, politik for Home Assistant-hændelser samt opbevaring og maksimalt antal poster for Seneste advarsler."
          },
          "schedules": {
            "title": "6. Tidsplaner og tidsvinduer",
            "example": "Fritliggende garage: hverdage 22:00-06:00 og weekender 23:00-08:00.",
            "bullet1": "Flere vinduer kan dække forskellige perioder på hverdage og i weekender.",
            "bullet3": "Ændringer ved sommertid følger de tidszonedata, som Home Assistant leverer.",
            "bullet2": "Home Assistants nuværende tidszone bruges automatisk; en ugyldig platformstidszone falder sikkert tilbage til UTC under kørsel.",
            "body2": "Et natvindue som mandag 22:00 til 06:00 starter mandag aften og fortsætter ind i tirsdag morgen. Den valgte dag er startdagen.",
            "body": "Altid tillader aktivitet når som helst. Planlagt tillader kun aktivitet inden for et af de gemte vinduer. Deaktiveret beholder reglen, men lader den aldrig udløse."
          },
          "limits": {
            "title": "17. Grænser og Home Assistant-automatiseringer",
            "bullet2": "Brug Home Assistant-automatiseringer til vilkårlige tjenester, scripts, forsøg igen, forgreninger eller enhedsstyring.",
            "bullet3": "Brug hovedalarmen til indbrudstilstand, indgangsforsinkelse, sirener, reaktioner, påmindelser og eskalering.",
            "bullet1": "Brug en Home Assistant-grænse eller skabelon-binary sensor til numeriske værdier, varigheder eller sammensatte betingelser.",
            "bullet4": "Brug Sensoradvarsler til kortfattet aktivitetsbevidsthed med forudsigelige tidsplaner, ventetider, mål og alvorlighed.",
            "body": "Sensoradvarsler overvåger bevidst binær aktivitet og tilbyder routing kun med underretninger. De er ikke en generel automatiseringsmotor."
          },
          "cooldown": {
            "title": "7. Ventetid og gentagen aktivitet",
            "bullet4": "At rydde Seneste advarsler nulstiller ikke reglens tidsstempler for ventetid.",
            "bullet1": "Aktivitet inden for ventetiden kasseres og stilles ikke i kø til senere levering.",
            "bullet2": "En aktivering er berettiget, når den forløbne tid er lig med eller større end ventetiden.",
            "bullet3": "Tidsstempler for ventetid opdateres, efter destinationer er afgjort, og underretningsforsøg er gennemført.",
            "example": "Med en ventetid på 60 sekunder undertrykkes aktivitet kl. 12:00:20 efter en advarsel kl. 12:00:00; aktivitet kl. 12:01:00 kan være berettiget.",
            "body": "Ventetiden kontrolleres pr. regel og pr. udløsende kilde. I en zoneregel undertrykker ventetiden for én sensor ikke automatisk en anden sensor i den samme zone."
          },
          "comparison": {
            "title": "2. Sensoradvarsler versus hovedalarmen",
            "bullet1": "Den samme fysiske sensor kan deltage i begge systemer.",
            "bullet2": "En Sensoradvarsel undertrykker aldrig en normal alarmudløsning, når sensoren er berettiget i den tilkoblede tilstand.",
            "bullet3": "At tilføje en sensor til alle tilstande gør den til indbrudsdetektion; at tilføje en advarselsregel rapporterer kun berettiget aktivitet.",
            "warning": "Når du tester en sensor, der også hører til en aktiv alarmzone, så forvent begge udfald, og planlæg for sirener, eskaleringer og alarmunderretninger.",
            "body": "Hovedalarmen beskytter aktive zoner efter den nuværende tilkoblede tilstand og kan gå ind i Indgangsforsinkelse eller Udløst. Sensoradvarsler er uafhængige regler kun med underretninger, med egne kilder, tidsplan, mål, alvorlighed og ventetid."
          },
          "tutorials": {
            "bullet1": "Bekræft, at Test vises i Underretningshistorik.",
            "bullet3": "Gentag inden for ventetiden, og verificér, at ingen anden advarsel sendes.",
            "bullet4": "Brug et kort midlertidigt tidsplanvindue til at verificere adfærd inden for og uden for.",
            "bullet2": "Bekræft, at den rigtige aktivering vises i både Underretningshistorik og Seneste advarsler.",
            "example": "For en postkassekontakt: vælg kontaktkilden, alvorligheden Info, Altid, én personlig enhed, og slå ryd underretning fra.",
            "body": "Start med én kilde med lav risiko og én kendt enhed. Gem en altid aktiv Info-regel med en kort ventetid, brug Test, og udfør derefter én rigtig aktivering, mens alarmen er frakoblet.",
            "title": "12. Vejledninger"
          }
        },
        "openAria": "Åbn hjælp til Sensoradvarsler",
        "intro": "Lær, hvordan overvågning af sensorer og zoner kun med underretninger fungerer uden at ændre hovedalarmens tilstand.",
        "safetyNote": "Sensoradvarsler kan give besked, mens alarmen er frakoblet, men de tilkobler, frakobler, starter aldrig Indgangsforsinkelse, udløser aldrig sirener og kører aldrig alarmreaktioner.",
        "title": "Hjælp til Sensoradvarsler"
      },
      "sosDuress": {
        "title": "Hjælp til SOS / Tvang",
        "intro": "Forstå nødprofiler, PIN-koder, hændelser, underretninger, kontroller på Smart alarmkort, hardwarekilder og sikker test.",
        "openAria": "Åbn hjælp til SOS og Tvang",
        "safetyNote": "SOS og Tvang kan kontakte betroede personer, oprette vedvarende nødhændelser eller udløse den normale alarm. Gennemgå hver adfærd og hvert leveringsmål, før nogen stoler på det.",
        "snapshot": {
          "enabled": "Nødforløb",
          "incident": "Nuværende hændelse",
          "targets": "Direkte ruter",
          "sources": "Aktiverede kilder",
          "repeat": "Gentagelsespolitik",
          "escalation": "Eskalering"
        },
        "related": {
          "devices": "Åbn Underretningsenheder",
          "messageEditor": "Åbn Meddelelseseditor",
          "history": "Åbn Underretningshistorik",
          "alarmCard": "Åbn indstillinger for Alarmkort",
          "esphome": "Åbn ESPHome-styring",
          "users": "Åbn Brugere og legitimationsoplysninger",
          "system": "Åbn Systemindstillinger",
          "alarmHistory": "Åbn Alarmhistorik"
        },
        "sections": {
          "overview": {
            "title": "1. Hvad SOS / Tvang er",
            "body": "SOS / Tvang er RUBISEs forløb kun til nødsituationer. Det opretter en separat, vedvarende hændelse med en nødprofil, adfærd, kilde, underretningsrute og hændelsens livscyklus.",
            "body2": "Det kan forblive uafhængigt af den normale alarm eller bevidst gå ind i den normale Udløst-vej. Den valgte adfærd afgør, hvilken effekt der opstår.",
            "bullet1": "Tvang er beregnet til skjulte situationer med tvungen frakobling.",
            "bullet2": "SOS er beregnet til udtrykkelig panik eller situationer, hvor der er brug for hjælp nu.",
            "bullet3": "En aktiv hændelse forbliver separat at gennemgå, selv når den normale alarm virker rolig eller senere skifter tilstand.",
            "example": "En dedikeret panikknap kan oprette en synlig SOS-hændelse, mens en Tvangs-PIN kan oprette en skjult hændelse under en tilsyneladende normal frakobling."
          },
          "separation": {
            "title": "2. Hvorfor det er adskilt fra alarmen",
            "body": "Den normale alarmtilstand svarer på, om ejendommen er Frakoblet, Tilkobler, Afventer, Tilkoblet eller Udløst. En nødhændelse svarer på, om nogen har meldt SOS eller Tvang, og om hjælpere har kvitteret eller afsluttet den.",
            "bullet1": "Kun hændelse kan underrette og revidere uden at ændre alarmtilstanden.",
            "bullet2": "Stille tvang kan anvende sin skjulte effekt, mens hændelsen forbliver aktiv.",
            "bullet3": "Udløs alarm opretter bevidst både en nødhændelse og en normal alarmudløsning.",
            "warning": "Behandl ikke en rolig eller Frakoblet alarmflade som bevis for, at der ikke findes en Tvangshændelse."
          },
          "comparison": {
            "title": "3. Tvang versus SOS",
            "body": "Profilen udtrykker aktiveringens betydning. Tvang prioriterer diskretion; SOS prioriterer synlig nødrespons. Begge profiler kan kombineres med en kompatibel adfærd, men kombinationen bør svare til den virkelige brug.",
            "bullet1": "Tvangsprofil: tvungen interaktion, skjult rapportering, betroede modtagere, diskret brugerflade som standard.",
            "bullet2": "SOS-profil: udtrykkelig panik, synlig hændelse, nødunderretninger, valgfri alarmudløsning.",
            "bullet3": "Brug forskellige PIN-koder og tydeligt mærkede hardwarekilder til de to profiler.",
            "warning": "Konfigurer ikke et skjult Tvangsforløb, så det udsender synlige indikatorer, der kan bringe nogen i større fare."
          },
          "behaviors": {
            "title": "4. Adfærdstilstande",
            "body": "Hver aktivering bruger én af fire adfærdstilstande, som backend ejer.",
            "bullet1": "Stille tvang: opretter en skjult hændelse, sender betroede underretninger og anvender den konfigurerede, rolig-udseende effekt.",
            "bullet2": "Højlydt panik: opretter en synlig nødhændelse og kan kombineres med sirener eller nødhandlinger.",
            "bullet3": "Kun hændelse: opretter og underretter om en hændelse uden at ændre den normale alarmtilstand.",
            "bullet4": "Udløs alarm: opretter en hændelse og går ind i det normale alarmudløsningsforløb, herunder dets reaktioner og alarmunderretninger.",
            "warning": "Udløs alarm kan give både SOS- / Tvangsunderretninger og almindelige underretninger om Alarm udløst. Test begge ruter."
          },
          "pins": {
            "title": "5. PIN-koder, standarder og udelukkelse",
            "body": "Aktivering af Tvang, aktivering af SOS og hændelseskontrol bruger separate PIN-indstillinger. Rå PIN-værdier vises aldrig i denne vejledning, returneres aldrig af konfigurations-API'er og indgår aldrig i underretninger og hændelser.",
            "bullet1": "Den medfølgende Tvangs-PIN er 000000. Skift den før rigtig brug; understøttelse af Tvangs-PIN starter aktiveret i standardkonfigurationen.",
            "bullet2": "Den medfølgende SOS-PIN er 111111. Understøttelse af SOS-PIN starter deaktiveret.",
            "bullet3": "Den medfølgende PIN til hændelseskontrol er 222222. Hændelseskontrol starter deaktiveret og kan ikke aktivere SOS.",
            "bullet4": "Standard-nød-PIN-koder kræver en udtrykkelig bekræftelse af test, når de beholdes.",
            "bullet5": "Nødaktivering kan efter politik være tilladt under normal PIN-udelukkelse. Adgang til hændelseskontrol under udelukkelse er en separat indstilling og er som standard slået fra.",
            "bullet6": "Konfigurationsændringer og administratorbeskyttet afslutning følger stadig Konfigurationslås og backendens godkendelse.",
            "warning": "Genbrug aldrig en normal bruger-PIN, Tvangs-PIN, SOS-PIN eller PIN til hændelseskontrol."
          },
          "lifecycle": {
            "title": "6. Hændelsens livscyklus",
            "body": "En hændelse bevæger sig gennem tilstandene Aktiv, Kvitteret og Afsluttet. Disse tilstande er uafhængige af den normale alarmtilstand.",
            "bullet1": "Aktiv: nødsituationen er uløst, og gentagelser eller eskalering kan fortsætte.",
            "bullet2": "Kvitteret: en godkendt person registrerer, at hændelsen er set; hændelsen er ikke løst.",
            "bullet3": "Afsluttet: hændelsen er løst, gentagne underretninger stopper, og den, der løste den, registreres sikkert.",
            "bullet4": "Gentagen aktivering, mens en hændelse er aktiv, opdaterer den aktive hændelse i stedet for at oprette en urelateret normal alarmtilstand.",
            "bullet5": "Listen over seneste hændelser er en gennemgangsflade; revision og alarmhistorik er stadig de varige beviser.",
            "warning": "Kvitteret betyder ikke sikkert og betyder ikke automatisk Afsluttet."
          },
          "notifications": {
            "title": "7. Underretninger, gentagelser og eskalering",
            "body": "SOS / Tvang bruger den normale underretningsmotor, herunder sprog pr. enhed, alvorlighedsadfærd, leveringsadfærd, direkte enheder, grupper, skabeloner i Meddelelseseditor og Underretningshistorik.",
            "bullet1": "Gentagelse kan deaktiveres, fortsætte til kvittering eller fortsætte, til hændelsen er afsluttet.",
            "bullet2": "Standardintervallet for gentagelse er fem minutter; validering under kørsel håndhæver et minimum på 30 sekunder.",
            "bullet3": "Kvittering stopper påmindelser, når den politik er aktiveret. Afslutning stopper altid den aktive hændelses gentagelser.",
            "bullet4": "Eskalering er valgfri og deaktiveret som standard. Den kører kun, mens hændelsen forbliver uløst efter den konfigurerede forsinkelse.",
            "bullet5": "Kvittering stopper kun eskalering, når eskaleringspolitikken udtrykkeligt angiver det; afslutning stopper den.",
            "bullet6": "Underretningshistorik registrerer forsøg pr. enhed som Accepteret, Mislykkedes, Sprunget over, Afventer eller Afbrudt uden at hævde, at et menneske har modtaget den.",
            "warning": "Vælg kun betroede modtagere. Nødmeddelelser kan afsløre, at en hændelse eller en skjult Tvangshændelse har fundet sted."
          },
          "incidentControl": {
            "title": "8. Kvittér og afslut",
            "body": "Kontroller i panelet og på Smart alarmkort bruger flag for godkendelse i backend. Afhængigt af politikken kan en handling være tilgængelig direkte, kræve en PIN til hændelseskontrol eller kræve en administrator-PIN.",
            "bullet1": "Kvittér registrerer, at nogen har set hændelsen, og kan stoppe påmindelser, når det er konfigureret.",
            "bullet2": "Afslut løser hændelsen, stopper gentagne underretninger og registrerer, hvem der løste den.",
            "bullet3": "Kræv administrator for at afslutte er aktiveret som standard.",
            "bullet4": "Den valgfrie PIN til hændelseskontrol kan konfigureres til kvittering, afslutning eller kvittering og derefter afslutning.",
            "bullet5": "Indtastning af PIN til hændelseskontrol virker kun, mens en SOS- / Tvangshændelse er aktiv, og udløser ikke selv SOS.",
            "warning": "Afslut ikke en hændelse blot for at dæmpe underretninger. Bekræft først, at nødsituationen er løst."
          },
          "sources": {
            "title": "9. Nødkilder",
            "body": "Dedikerede kildeposter kan identificere en administreret sensor eller et hardwaresignal som Tvang eller SOS og vælge dets adfærd. Kilder kan føres af understøttede veje fra RF Bridge, MQTT, Home Assistant, ESPHome eller administrerede sensorer.",
            "bullet1": "Kun nødsituation udelukker kilden fra normal deltagelse i alarmen.",
            "bullet2": "Også alarmsensor lader kilden forblive berettiget til normal vurdering af tilstande samt nødaktivering.",
            "bullet3": "Deaktiverede, manglende, ukendte eller ugyldige kilder får ikke nødmyndighed.",
            "bullet4": "En retained MQTT-scanning eller en ukendt legitimationsoplysning afvises af sin egen sikkerhedsvej og bliver ikke et nød-PIN-forsøg.",
            "warning": "Brug Kun nødsituation til dedikerede panik- eller skjulte input, medmindre normal indbrudsadfærd bevidst er påkrævet."
          },
          "smartCard": {
            "title": "10. Opsætning af Smart alarmkort",
            "body": "Indstillinger for Alarmkort styrer synlighed af hændelser, valgfrie handlinger, en synlig SOS-holdeknap og skjulte bevægelser. Det er præsentations- og inputkontroller; backend validerer stadig hver anmodning.",
            "bullet1": "Synlige SOS-hændelser er slået til som standard; diskrete Tvangshændelser er skjult som standard.",
            "bullet2": "Kontrollerne Kvittér og Afslut er slået til som standard, men vises kun, når hændelsen og backendens politik tillader dem.",
            "bullet3": "Den synlige SOS-knap er slået fra som standard. Når den er aktiveret, bruger den et bekræftet hold med en standard på tre sekunder.",
            "bullet4": "Skjulte nødhandlinger er slået fra som standard og kan bruge et hold i øverste venstre, øverste højre, nederste venstre eller nederste højre hjørne, et hold på Frakobl eller et hold på en valgt PIN-knap.",
            "bullet5": "Skjulte hold er som standard tre sekunder og kan kræve et bekræftelsestrin.",
            "bullet6": "PIN-beskyttede kontroller med handlinger er stadig underlagt den nuværende hændelsestilstand og godkendelse, når de bruges senere.",
            "warning": "Skjulte bevægelser er ikke sikkerhed gennem obskuritet. Test risikoen for utilsigtet aktivering på hvert telefon- og tabletlayout."
          },
          "hardware": {
            "title": "11. ESPHome og hardwarepaneler",
            "body": "Administrerede ESPHome-paneler og andre konfigurerede integrationer kan indsende en SOS- / Tvangshensigt gennem RUBISEs normale nødforløb. Panelet leverer en hensigt; RUBISE ejer identitet, godkendelse, adfærd, oprettelse af hændelser og underretningsrouting.",
            "bullet1": "Placér ikke rigtige PIN-koder, tags eller hemmeligheder for legitimationsoplysninger i genereret YAML, MQTT-topics, logfiler eller knapetiketter.",
            "bullet2": "Brug adskilte kontroller og bevidst holdeadfærd til SOS, Tvang, kvittering og afslutning.",
            "bullet3": "Bekræft adfærd ved offline, genforbindelse, dobbelt tryk og utilgængelig tjeneste, før du stoler på hardware.",
            "bullet4": "En hardwareindikator for succes skal afspejle backendens resultat, ikke blot et lokalt knaptryk.",
            "example": "En panikknap på væggen indsender en SOS-hensigt. RUBISE opretter hændelsen og returnerer resultatet accepteret eller afvist gennem den administrerede panelvej."
          },
          "events": {
            "title": "12. Home Assistant-hændelser",
            "body": "Avancerede automatiseringer kan lytte efter rensede livscyklushændelser uden at modtage PIN-koder eller hemmeligheder for legitimationsoplysninger.",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "Automatiseringer må ikke antage, at en hændelse er gennemgået af et menneske. Tilføj udtrykkelige betingelser, undgå løkker, og bevar forskellen på Kvitteret og Afsluttet."
          },
          "uses": {
            "title": "13. Anbefalet brug",
            "body": "Brug nødprofiler kun til situationer, hvor en vedvarende hændelse og en bevidst responsvej er værdifulde.",
            "bullet1": "Skjult rapportering af tvungen frakobling med en unik Tvangs-PIN og betroede private modtagere.",
            "bullet2": "En bevidst panikknap, der opretter en synlig SOS-hændelse.",
            "bullet3": "En medicinsk knap eller hjælpeknap med Kun hændelse, når normal alarmudløsning er upassende.",
            "bullet4": "Et nødinput, der bevidst udløser sirener og den normale alarm gennem Udløs alarm.",
            "bullet5": "Et administreret vægpanel med udtrykkelige kontroller til kvittering og afslutning for godkendte hjælpere."
          },
          "unsafeUses": {
            "title": "14. Usikker brug, der skal undgås",
            "body": "Nødadfærd bør ikke knyttes til rutinemæssige, støjende eller tvetydige kontroller.",
            "bullet1": "Brug ikke en nem at gætte standard-PIN uden for kontrolleret test.",
            "bullet2": "Send ikke skjulte Tvangsunderretninger til ikke-betroede, delte eller tydeligt synlige enheder.",
            "bullet3": "Brug ikke almindelige bevægelsessensorer som panikinput uden stærk filtrering og en klar grund.",
            "bullet4": "Lad ikke et enkelt utilsigtet tryk oprette en nødsituation; brug bevidste hold eller beskyttet hardware.",
            "bullet5": "Antag ikke, at kvittering løser fare, eller at accept af en underretning beviser, at en person har set den.",
            "bullet6": "Opret ikke Home Assistant-automatiseringer, der afslutter hændelser automatisk uden en verificeret sikkerhedsproces."
          },
          "setup": {
            "title": "15. Komplet opsætningsvejledning",
            "body": "Byg nødforløbet op fra underretningsleveringen og indad, og test hvert lag, mens alle berørte ved, at det er en test.",
            "bullet1": "Tilføj og test betroede Underretningsenheder, grupper, sprog og leveringsadfærd.",
            "bullet2": "Aktivér SOS / Tvang, og vælg separate standardadfærd til Tvang og SOS.",
            "bullet3": "Skift hver nød-PIN, du planlægger at bruge; lad ubrugte PIN-typer være deaktiveret.",
            "bullet4": "Vælg politikker for stop af gentagelse og eskalering, og verificér deres mål.",
            "bullet5": "Konfigurer politikken for hændelseskontrol og administratorafslutning bevidst.",
            "bullet6": "Tilføj dedikerede nødkilder, og afgør Kun nødsituation versus Også alarmsensor.",
            "bullet7": "Konfigurer synlighed, kontroller, hold og skjulte bevægelser på Smart alarmkort, hvis det er nødvendigt.",
            "bullet8": "Konfigurer og validér hensigter fra ESPHome eller hardware uden at indlejre hemmeligheder.",
            "bullet9": "Send leveringstests, og opret, kvittér og afslut derefter én markeret testhændelse.",
            "bullet10": "Gennemgå Underretningshistorik, Alarmhistorik og Revisionslog for konfiguration, før du erklærer forløbet for klar.",
            "warning": "Fortæl det til hver modtager før tests. Højlydt panik og Udløs alarm kan aktivere rigtige reaktioner i husstanden."
          },
          "testing": {
            "title": "16. Vejledning i sikker test",
            "body": "Start med underretninger og Kun hændelse, før du tester synlig panik eller en normal alarmudløsning.",
            "bullet1": "Bekræft, at alarmen er Frakoblet, og at en pålidelig administratorlegitimation er tilgængelig.",
            "bullet2": "Brug panelets leveringstest, og verificér hver tilsigtet enhed i Underretningshistorik.",
            "bullet3": "Opret en test med Kun hændelse, verificér Aktiv, kvittér den, verificér Kvitteret, og afslut den derefter.",
            "bullet4": "Test gentag-til-kvitteret og gentag-til-afsluttet med et kort sikkert interval, og gendan derefter det tilsigtede interval.",
            "bullet5": "Test én hardware- eller kortkilde ad gangen, og verificér dens profil, adfærd, kildeetiket og hændelsens synlighed.",
            "bullet6": "Test først derefter Stille tvang, Højlydt panik eller Udløs alarm med kontrollerede sirener og reaktioner.",
            "warning": "Udfør aldrig en uvarslet test af Tvang eller panik. Nødmodtagere kan reagere, som om hændelsen er virkelig."
          },
          "edgeCases": {
            "title": "17. Grænsetilfælde",
            "body": "Nødhåndtering forbliver forsigtig, når konfiguration, identitet, tilstand eller levering er ufuldstændig.",
            "bullet1": "Kvittering kan stoppe påmindelser, men lader hændelsen være uløst.",
            "bullet2": "Eskalering kan fortsætte efter kvittering, medmindre dens indstilling om stop ved kvittering er aktiveret.",
            "bullet3": "En fejl i en underretningstjeneste sletter eller afslutter ikke hændelsen.",
            "bullet4": "Udløs alarm kan generere både nød- og normale underretningsstrømme om Alarm udløst.",
            "bullet5": "Diskrete Tvangshændelser skjules af kortet, medmindre det udtrykkeligt er aktiveret, men forbliver aktive i backend.",
            "bullet6": "En deaktiveret PIN til hændelseskontrol kan ikke kvittere eller afslutte fra det normale tastatur.",
            "bullet7": "Adgang til hændelseskontrol under normal udelukkelse nægtes, medmindre den er aktiveret separat.",
            "bullet8": "At rydde seneste poster i brugerfladen sletter ikke beviser i revision eller alarmhistorik.",
            "bullet9": "Dubleret eller gentagen aktivering opdaterer den aktive nødkontekst i stedet for at godkende urelaterede handlinger.",
            "bullet10": "Konfigurationslås beskytter ændringer af indstillinger, men erstatter ikke nødgodkendelse under kørsel."
          },
          "troubleshooting": {
            "title": "18. Fejlfinding",
            "body": "Følg forløbet i rækkefølge: global aktivering, kilde eller PIN, valgt adfærd, aktiv hændelse, målafgørelse, levering pr. enhed og godkendelse af hændelseskontrol.",
            "bullet1": "Ingen hændelse: bekræft, at SOS / Tvang, PIN-koden eller kilden og dens profil er aktiveret.",
            "bullet2": "Hændelse, men ingen telefonmeddelelse: undersøg konfigurerede mål, Underretningsenheder og Underretningshistorik.",
            "bullet3": "Tvang ikke synlig på kortet: diskrete hændelser er skjult som standard; gennemgå kortets visningsindstilling sikkert.",
            "bullet4": "Kvittér eller Afslut mangler: undersøg kortets synlighed samt backendens politik for can_acknowledge og can_clear.",
            "bullet5": "Administrator-PIN forespurgt: afslutning er som standard beskyttet af administrator.",
            "bullet6": "Gentagelse fortsætter efter kvittering: gentagelse kan være konfigureret til, at hændelsen afsluttes, eller stop ved kvittering kan være slået fra.",
            "bullet7": "Eskaleringshændelse mangler: verificér, at eskalering er aktiveret, forsinkelsen er gået, hændelsen forblev uløst, og udsendelse af hændelser er aktiveret.",
            "bullet8": "Hardwaretryk afvist: undersøg det administrerede panels resultat og backendlogfiler; stol ikke alene på en lokal lysdiode."
          },
          "security": {
            "title": "19. Grænser for sikkerhed og privatliv",
            "body": "RUBISE holder nødgodkendelse og hændelsestilstand i backend. Denne vejledning og dens live-oversigt er skrivebeskyttet og viser aldrig konfigurerede PIN-koder, rå tags, aliasser for legitimationsoplysninger, handlingstokens eller underretningslegitimationsoplysninger.",
            "bullet1": "PIN-koder verificeres gennem beskyttede backendveje og returneres ikke til panelet.",
            "bullet2": "Underretninger og hændelser indeholder renset kontekst, ikke rå legitimationsoplysninger.",
            "bullet3": "Hændelses- og revisionsposter identificerer sikre aktører og kilder, hvor det er tilgængeligt, uden at afsløre hemmeligheder.",
            "bullet4": "Kun godkendte konfigurationsbrugere bør have adgang til nødindstillinger, live-detaljer om hændelser og leveringsmål.",
            "bullet5": "Gennemgå sikkerhedskopier, diagnostik og output fra MQTT, ESPHome og automatiseringer, før du deler dem uden for husstanden.",
            "warning": "SOS / Tvang er en lokal sikkerhedshjælp, ikke en overvåget nødtjeneste. Bekræft, hvordan du kontakter rigtig hjælp, hvor du bor."
          }
        }
      },
      "recipes": {
        "related": {
          "notificationHistory": "Åbn Underretningshistorik",
          "modes": "Åbn Tilstande",
          "sensors": "Åbn Sensorer",
          "alarmHistory": "Åbn Alarmhistorik",
          "alarmScheduler": "Åbn Alarmplanlægger",
          "alarmReactions": "Åbn Alarmreaktioner",
          "actionSchedules": "Åbn Handlingsplaner",
          "smartArm": "Åbn Smarte tilkoblingsudløsere",
          "vacationSchedules": "Åbn Ferieplaner",
          "phoneDeparture": "Åbn opsætning af Telefonafgang",
          "tags": "Åbn Tags"
        },
        "snapshot": {
          "current": "Nuværende visning",
          "reactions": "Aktiverede reaktioner",
          "alarmSchedules": "Aktiverede alarmplaner",
          "smartArm": "Aktiverede Smart tilkoblings-regler",
          "actionSchedules": "Aktiverede handlingsplaner",
          "vacationSchedules": "Aktiverede ferieplaner"
        },
        "sections": {
          "edgeCases": {
            "title": "15. Grænsetilfælde",
            "bullet3": "Genstarter afspiller ikke missede tidsaktiverede kald.",
            "bullet1": "Slettede eller utilgængelige entiteter blokerer eller mislykkes i deres handling i stedet for at blive gættet.",
            "bullet2": "Overlappende tidsplaner kan begge udføres, medmindre deres tilstandsgrænser eller tidspunkter forhindrer det.",
            "bullet5": "Dublerede kald er beskyttet, hvor det er muligt, men uafhængige opskrifter forbliver uafhængige.",
            "body": "Kontroller under kørsel er bevidst forsigtige, når konfigurationen eller Home Assistant-tilstanden uventet ændrer sig.",
            "bullet4": "Den globale tilkoblingsvagt afviser hver anmodning om tilkobling, medmindre den nuværende alarmtilstand er Frakoblet."
          },
          "overview": {
            "title": "1. Hvad Opskrifter gør",
            "bullet3": "Alarmreaktioner kører handlinger, når udvalgte tilstande i alarmens livscyklus opstår.",
            "bullet1": "Alarmplanlægger anmoder om en tilkoblings- eller valgfri frakoblingshandling på et konfigureret tidspunkt.",
            "bullet4": "Handlings- og Ferieplaner kører registrerede Home Assistant-handlinger eller sikre kompatibilitetshændelser.",
            "bullet2": "Smarte tilkoblingsudløsere anmoder om tilkobling, efter en sensor- eller tilstedeværelsesregel har bestået sine sikringer.",
            "body": "Opskrifter giver almindelig alarmfokuseret orkestrering uden at kræve en separat Home Assistant-automatisering til hver rutine."
          },
          "actionSchedules": {
            "title": "9. Handlingsplaner",
            "bullet2": "Sluthandlinger for natlige intervaller køres næste dag.",
            "warning": "Test udfører de konfigurerede handlinger mod rigtige Home Assistant-mål.",
            "bullet3": "Kun konfigurerede sluthandlinger køres; RUBISE udleder ikke, hvordan hvert tjenestekald skal omvendes.",
            "bullet1": "Navn, aktiveret tilstand, ugedage, start- og sluttidspunkt og en valgfri grænse for alarmtilstand styrer berettigelsen.",
            "body": "Handlingsplaner kører en liste med starthandlinger på et fast tidspunkt og kan køre sluthandlinger ved slutningen af et tidsinterval."
          },
          "troubleshooting": {
            "title": "17. Fejlfinding",
            "bullet5": "Dubleret handling: se efter overlappende Opskrifter og Home Assistant-automatiseringer.",
            "bullet1": "Ingen næste kørsel: kontrollér aktiveret tilstand, ugedage, tidspunkt og status for planlæggeren.",
            "bullet4": "Forkert lokal tid: kontrollér Home Assistants tidszone og panelets indstilling for urvisning.",
            "bullet3": "Handling mislykkedes: bekræft, at målet stadig findes, og at tjeneste- eller hændelsesdata er gyldige.",
            "bullet2": "Blokeret tilkobling: kontrollér nuværende alarmtilstand, tilgængelighed af tilstande, PIN-politik, sensorer og betingelser.",
            "body": "Når en opskrift ikke kører, så følg dens gemte aktivering, tidsplan eller udløser, sikringer under kørsel, målafgørelse og seneste resultat i den rækkefølge."
          },
          "scheduleConcepts": {
            "title": "4. Begreber for tidsplaner",
            "bullet3": "Tilstandsgrænser kontrolleres på udførelsestidspunktet.",
            "bullet1": "Aktiveret og indstillinger for ugedage skal begge tillade en kørsel.",
            "warning": "Kontrollér Home Assistants tidszone, før du stoler på uovervågede tidsplaner.",
            "bullet4": "Kørsler, der blev misset under en genstart eller et nedbrud, afspilles ikke automatisk igen.",
            "bullet2": "Et natligt interval starter på den valgte dag og slutter næste morgen.",
            "body": "Tidsplaner bruger Home Assistants lokale tid. Gemte tidspunkter forbliver i 24-timersform, selv når panelet viser et 12-timers ur."
          },
          "vacationSchedules": {
            "title": "10. Ferieplaner",
            "bullet3": "Start- og sluthandlinger forbliver udtrykkelige, også på tværs af natlige vinduer.",
            "warning": "Deaktivér eller ryd Manuelt til, når en midlertidig tilsidesættelse ikke længere er nødvendig.",
            "bullet2": "Kun Ferie-tilstand kan kræves, når rutinen ikke må køre i andre alarmtilstande.",
            "bullet1": "Manuelt til er en bevidst tilsidesættelse og er adskilt fra det beregnede tidsplanvindue.",
            "body": "Ferieplaner giver datolignende tilbagevendende vinduer til rutiner, der kun skal køre på udvalgte dage og tidspunkter."
          },
          "examples": {
            "title": "13. Praktiske eksempler",
            "bullet1": "Tilkobl ude hver hverdag aften med en post i Alarmplanlægger.",
            "bullet2": "Anmod om Tilkobl ude, efter en stabil sensor for sidste udgang lukker, med Smart tilkobling.",
            "bullet4": "Kør en lysscene på faste tidspunkter svarende til solnedgang med en Handlingsplan.",
            "bullet3": "Tænd udvalgte lys, når alarmen bliver Udløst, med en Alarmreaktion.",
            "bullet5": "Brug en Ferieplan til rutiner, der får huset til at se beboet ud, mens Ferie-tilstand er aktiv.",
            "body": "Start med én snæver rutine, verificér den, og tilføj først derefter flere betingelser eller modtagere."
          },
          "statusResults": {
            "title": "12. Statusser og resultater",
            "bullet1": "Deaktiveret betyder, at den gemte regel forbliver tilgængelig, men ikke kan køre.",
            "bullet2": "Blokeret eller sprunget over forklarer, hvorfor ingen anmodet handling blev anvendt.",
            "bullet4": "Brug Alarm- og Underretningshistorik som relateret bevis for livscyklus og levering.",
            "bullet3": "Et vellykket handlingsresultat betyder, at det konfigurerede forløb accepterede anmodningen; undersøg målets Home Assistant-tilstand for dets endelige tilstand.",
            "body": "Opskriftsrækker viser gemt aktivering og kørselsfakta såsom næste kørsel, seneste kørsel, seneste resultat, afventende forsinkelse, klar, blokeret, sprunget over eller deaktiveret."
          },
          "safeTesting": {
            "title": "16. Sikkert testforløb",
            "bullet2": "Brug prøvekørselstests, hvor de er tilgængelige, og læs hver blokering.",
            "bullet1": "Hold opskriften deaktiveret, mens du kontrollerer felter og mål.",
            "bullet4": "Verificér natlig timing, tidszone, tilstandsgrænser og adfærd ved genstart.",
            "bullet5": "Aktivér den endelige opskrift først, når dens resultat og historik er forståelige.",
            "bullet3": "Til tests med rigtige handlinger skal du vælge et harmløst mål og følge Home Assistant-tilstand og logfiler.",
            "body": "Test nye rutiner i et kontrolleret vindue med ét observerbart mål, før du aktiverer uovervåget udførelse."
          },
          "actions": {
            "title": "3. Handlingstyper og sikkerhed",
            "bullet1": "Foretræk registrerede mål, fordi RUBISE kan validere og beskrive dem tydeligt.",
            "bullet2": "Manuelle entitets-ID'er er til mål, der ikke er opført, og skal matche Home Assistant nøjagtigt.",
            "warning": "En manuel handlingstest kan tænde eller slukke en rigtig enhed, køre et script eller udsende en rigtig hændelse.",
            "bullet3": "Data for brugerdefinerede hændelser skal være gyldig JSON og bør ikke indeholde PIN-koder, tokens eller legitimationsoplysninger.",
            "body": "Opskrifthandlinger kan styre et registreret Home Assistant-mål, kalde en understøttet tjeneste, aktivere en scene eller et script eller udsende en brugerdefineret hændelse."
          },
          "phoneDeparture": {
            "title": "7. Tilkobling ved telefonafgang",
            "bullet3": "Live-kortet er kun diagnostik og afgør aldrig, om alarmen må tilkobles.",
            "bullet2": "Underretningsrouting, friskhed, parathed for Hjemme-zonen og betingelser om Tilkobl ikke skal bestå.",
            "warning": "Opdatering af placering via Companion sker efter bedste evne. Forældede eller utilgængelige tilstedeværelsesdata blokerer sikkert.",
            "body": "Profiler for Telefonafgang bruger Home Assistants tilstand for person eller enhedssporing som autoritet for overgange mellem Hjemme og Ude.",
            "bullet1": "Profiler kan overvåge, sende en prompt om Hurtigtilkobling eller anmode om automatisk tilkobling efter en henstandsperiode.",
            "bullet4": "Telefonafgang frakobler aldrig og kan ikke ændre en alarm, der allerede er tilkoblet, afventer, tilkobler, udløst, ukendt eller utilgængelig."
          },
          "haAutomations": {
            "title": "2. Opskrifter og Home Assistant-automatiseringer",
            "bullet1": "Brug Opskrifter, når de synlige felter beskriver hele rutinen.",
            "warning": "Undgå at køre den samme rutine i begge systemer, medmindre dobbelt udførelse er tilsigtet.",
            "body": "Opskrifter er vedligeholdte genveje til almindelige alarmrutiner. De erstatter ikke Home Assistant-automatiseringer.",
            "bullet2": "Brug Home Assistant-automatiseringer til kompleks forgrening, skabeloner, numeriske grænser, forsøg igen, lange handlingskæder eller integrationer, der ikke er repræsenteret her."
          },
          "tests": {
            "title": "11. Adfærd ved test og manuel kørsel",
            "body": "Test betyder ikke det samme i alle områder af Opskrifter.",
            "bullet2": "Test af Alarmplanlægger følger det normale alarmforløb og kan ændre alarmtilstanden.",
            "bullet3": "Tests af Alarmreaktion, Handlingsplan og Ferieplan udfører rigtige konfigurerede handlinger.",
            "bullet1": "Test af Smart tilkoblings-regler og parathed eller simulering af Telefonafgang er prøvekørsler og tilkobler ikke.",
            "warning": "Før test skal du identificere hvert mål og sikre, at sirener, låse, døre, belysning og husstandens medlemmer er forberedt."
          },
          "limits": {
            "title": "18. Grænser og avanceret vejledning",
            "bullet2": "De afspiller ikke missede tidsplaner efter nedetid.",
            "bullet4": "Flyt avanceret logik til Home Assistant-automatiseringer, og hold én tydelig ejer for hver rutine.",
            "body": "Opskrifter foretrækker synlige, forudsigelige rutiner frem for et alment automatiseringssprog.",
            "bullet1": "De tilbyder ikke vilkårlige skabeloner, løkker, forgreningsgrafer eller garanterede forsøg igen.",
            "bullet3": "De udleder ikke ejerskab, omvender ikke handlinger og omgår ikke alarmens godkendelse og sikkerhedskontroller."
          },
          "connections": {
            "title": "14. Forbindelser til resten af RUBISE",
            "bullet1": "Tilstandsetiketter og tilgængelighed kommer fra Tilstande.",
            "bullet2": "Kilder til Smart tilkobling kommer fra administrerede Sensorer og deres nuværende tilstand.",
            "bullet3": "Resultater og prompts for Telefonafgang bruger konfigurerede underretningsenheder og grupper.",
            "bullet4": "Alarmhistorik forklarer tilstandsovergange; Underretningshistorik forklarer afsendelsesforsøg og kvitteringer.",
            "body": "Opskrifter genbruger eksisterende Tilstande, Sensorer, Brugere, Underretninger, handlingsmål, historik og det kanoniske alarmforløb."
          },
          "smartArm": {
            "bullet2": "Smart tilkobling kan kun tilkoble og frakobler aldrig.",
            "bullet1": "Skabeloner er udgangspunkter; gennemgå hvert genereret felt.",
            "bullet3": "En afventende forsinkelse annulleres, når reglen ikke længere er kvalificeret.",
            "warning": "Brug stabile, tilsigtede kilder, ikke sensorer, der ofte flakker eller aktiveres ved et uheld.",
            "bullet4": "Testevaluatoren er en prøvekørsel og rapporterer, om reglen ville anmode om tilkobling.",
            "body": "Smart tilkobling observerer en konfigureret administreret sensor og kan anmode om én tilkoblingstilstand, efter dens udløser, forsinkelse, tidsplan, PIN-politik, betingelser og ventetid er bestået.",
            "title": "6. Smarte tilkoblingsudløsere"
          },
          "alarmReactions": {
            "bullet2": "Handlinger køres i rækkefølge gennem den fælles handlingsudfører.",
            "bullet1": "Etiketten forklarer rutinen; de valgte tilstandschips definerer, hvornår den kører.",
            "warning": "Forhindr løkker, når en reaktionshandling kan frembringe endnu en valgt livscyklushændelse.",
            "bullet3": "En reaktion ændrer ikke direkte alarmtilstanden, medmindre dens konfigurerede handling udtrykkeligt kalder en alarmtjeneste.",
            "body": "Alarmreaktioner kører deres handlingsliste, når alarmen går ind i en af de valgte livscyklustilstande, herunder tilkoblet, frakoblet, udløst, afventer eller konfigurerede SOS-tilstande.",
            "title": "8. Alarmreaktioner"
          },
          "alarmScheduler": {
            "warning": "At teste en post i Alarmplanlægger kan tilkoble eller frakoble den rigtige alarm.",
            "bullet2": "Planlagt frakobling er bevidst opt-in, fordi det reducerer sikkerheden.",
            "bullet3": "Normal tilgængelighed af tilstande, sensorkontroller, godkendelse og vagter for den nuværende tilstand gælder stadig.",
            "bullet1": "Navn, aktiveret tilstand, handling, tidspunkt, ugedage, PIN-politik, ventetid og valgfrie handlinger ved succes definerer hver post.",
            "body": "Alarmplanlægger sender en anmodning om Tilkobl hjemme, ude, nat, ferie, brugerdefineret omgåelse eller en udtrykkeligt tilladt Frakobl gennem det normale alarmforløb.",
            "title": "5. Alarmplanlægger"
          },
          "tags": {
            "title": "19. Tags",
            "body": "Et tag er et klistermærke eller en udskrevet kode, der tilkobler, frakobler eller kører handlinger, når nogen scanner det med en telefon eller et alarmpanel.",
            "bullet1": "Et tag beviser aldrig, hvem der scannede det. Til- og frakobling kræver stadig en PIN-kode, et personligt tag eller personens egen telefon.",
            "bullet2": "Vælg for hvert tag, om alle må køre dets handlinger på et alarmpanel, eller om panelet først skal spørge, hvem det er.",
            "bullet3": "Hvis alarmen afviser anmodningen, køres taggets andre handlinger heller ikke.",
            "bullet4": "Hvis et tag bliver væk, kan du erstatte det her. Det gamle klistermærke eller den gamle etiket holder op med at virke, når du gemmer.",
            "warning": "Alle, der ser en udskrevet kode, kan kopiere den. Lad panelet spørge, hvem det er, når det gælder låse, garageporte og porte."
          }
        },
        "snapshotTabs": {
          "action_schedules": "Handlingsplaner",
          "vacation_schedules": "Ferieplaner",
          "alarm_scheduler": "Alarmplanlægger",
          "reactions": "Alarmreaktioner",
          "smart_arm": "Smarte tilkoblingsudløsere",
          "tags": "Tags"
        },
        "openAria": "Åbn hjælp til Opskrifter",
        "intro": "Forstå RUBISEs alarmfokuserede tidsplaner og handlinger, vælg det rigtige værktøj, og test ændringer uden overraskelser.",
        "safetyNote": "Nogle tests af Opskrifter udfører rigtige handlinger, og tests af Alarmplanlægger kan ændre alarmtilstanden. Læs testsektionen, før du bruger Test.",
        "title": "Hjælp til Opskrifter"
      },
      "devices": {
        "related": {
          "mqtt": "Åbn MQTT-styring",
          "rfBridge": "Åbn RF Bridge",
          "sensors": "Åbn Sensorer",
          "esphome": "Åbn ESPHome-styring",
          "alarmSensors": "Åbn alarmsensorer",
          "alarmActions": "Åbn alarmhandlinger",
          "eventSources": "Åbn hændelseskilder",
          "sensorAlerts": "Åbn Sensoradvarsler",
          "notifications": "Åbn Underretninger",
          "notificationDevices": "Åbn Underretningsenheder",
          "recipes": "Åbn Opskrifter"
        },
        "title": "Hjælp til enheder",
        "snapshotTabs": {
          "outputs": "Alarmhandlinger",
          "mobile": "Underretningsenheder",
          "inputs": "Alarmsensorer",
          "events": "Hændelseskilder"
        },
        "sections": {
          "edgeCases": {
            "title": "13. Grænsetilfælde",
            "bullet3": "Dubleret kilde: to bindinger til én fysisk sensor kan skabe gentagen aktivitet.",
            "bullet5": "Ændring af skema for brugerdefineret hændelse: opdater feltstilknytninger, og test igen, før du aktiverer alarmkonsekvenser.",
            "warning": "At slette en Home Assistant-entitet fjerner ikke automatisk alle RUBISE-referencer til dens administrerede sensor eller handlingsmål.",
            "bullet4": "Gendannet entitet: verificér kildeejerskab, før du forbinder igen, så et internt spejl ikke forveksles med en ekstern kilde.",
            "bullet2": "Fjernet enhed: deaktivér eller slet dens administrerede RUBISE-post, når du har bekræftet, at ingen Opskrifter, zoner eller regler stadig refererer til den.",
            "bullet1": "Omdøbt entitet: opdater eller genskab bindingen; det gamle entitets-ID bliver ikke automatisk det nye i hver gemt post.",
            "body": "Entitetsregistre og fysiske integrationer ændrer sig over tid. RUBISE bevarer gemt konfiguration, så forældede referencer kræver bevidst gennemgang."
          },
          "alarmActions": {
            "title": "5. Alarmhandlinger",
            "bullet1": "Lys og kontakter understøtter almindeligvis tænd, sluk og skift.",
            "bullet4": "Handlinger til oplåsning og sirene er markeret som risikable og kan kræve bekræftelse.",
            "bullet3": "Sirener kan eksponere tone, varighed og lydstyrke; at aktivere en er en reel test med stor effekt.",
            "example": "Registrér et gangslys, og brug derefter en Alarmreaktion i Opskrifter til at tænde det, kun når Udløst opstår.",
            "warning": "Handlingen Test kan kalde den rigtige Home Assistant-tjeneste. Varsl beboerne, og vælg en harmløs tilstand, før du tester.",
            "bullet5": "En manuel tjenestereserve er avanceret, kan måske ikke testes og skal bruge et nøjagtigt domæne, en nøjagtig tjeneste og et nøjagtigt entitets-ID.",
            "bullet2": "Scripts køres, scener aktiveres, knapper trykkes, låse låses eller låses op, og covers åbnes, lukkes eller stoppes, når det understøttes.",
            "body": "Alarmhandlinger registrerer mål, som Opskrifter kan styre efter alarmhændelser eller tidsplaner. Funktionsregistrering begrænser hvert mål til de handlinger, som dets Home Assistant-domæne og funktionsflag understøtter."
          },
          "troubleshooting": {
            "title": "15. Fejlfinding",
            "bullet7": "Forældet visning: undersøg synkroniseringsstatus, og løs enhver synlig ikke-gemt ændring eller konflikt.",
            "bullet3": "Input inaktivt: bekræft, at entiteten skifter tilstand, og at den administrerede sensor og bindingen er aktiveret.",
            "bullet2": "Forkert kildegruppe: undersøg den administrerede sensors oprindelse og binding under Sensorer eller dens kildestyring.",
            "bullet5": "Hændelse ignoreret: bekræft det nøjagtige hændelsesnavn, filteret for hændelsestype, tilknytningen af sensor-ID og payloadfelterne.",
            "bullet4": "Handling utilgængelig: undersøg funktionsregistret, funktionsflag, entitetens tilgængelighed og den nøjagtige tjeneste.",
            "body": "Følg kæden fra den ejende integration til Home Assistant-tilstand, RUBISE-registrering, gemt binding, politik og den endelige handling.",
            "bullet1": "Entitet mangler: opdater, bekræft, at den findes i Home Assistant, og kontrollér, at dens domæne understøttes af den relevante registreringsvisning.",
            "bullet6": "Underretning mangler: test den endelige enhed under Underretninger, og undersøg Underretningshistorik for Accepteret, Mislykkedes eller Sprunget over."
          },
          "overview": {
            "title": "1. Hvad Enheder gør",
            "bullet2": "Alarmhandlinger registrerer styrbare Home Assistant-entiteter til Opskrifter.",
            "bullet1": "Alarmsensorer forbinder aktivitetsinput med det administrerede sensorforløb.",
            "bullet3": "Hændelseskilder oversætter enkeltstående Home Assistant-hændelser til administreret sensoraktivitet.",
            "bullet4": "Underretningsenheder registrerer mobile notify-tjenester, manuelle notify-tjenester eller brugerdefinerede Home Assistant-hændelsesmål.",
            "example": "En dørkontakt kan registreres her, forbindes som en Alarmsensor, tildeles en zone og derefter vurderes af aktiverede tilkoblingstilstande.",
            "body": "Enheder registrerer kompatible entiteter, der allerede findes i Home Assistant, og hjælper med at forbinde dem til RUBISE. Det erstatter ikke den integration, der ejer den fysiske enhed.",
            "body2": "Efter onboarding administrerer du alarmsensorposter under Sensorer, handlinger under Opskrifter, underretningsrouting under Underretninger og kildespecifik hardware i MQTT-styring, RF Bridge eller ESPHome-styring."
          },
          "notificationDevices": {
            "title": "7. Underretningsenheder",
            "bullet3": "Mål af typen notify-entitet kalder en registreret notify.*-entitet gennem den understøttede notify-handlingsvej. De er nyttige til integrationer, der eksponerer entiteter i stedet for enkelte tjenester.",
            "bullet5": "Hændelsesoutput udløser en konfigureret Home Assistant-hændelse med en afgrænset, versioneret indpakning til automatiseringer og eksterne broer; de er ikke push-enheder.",
            "warning": "At Home Assistant accepterer et notify-tjenestekald beviser ikke, at en telefon viste eller en person læste meddelelsen. For andre måltyper bekræfter accept ligeledes kun, at Home Assistant accepterede tjenesten, handlingen eller hændelsesanmodningen.",
            "bullet1": "Mål af typen Mobilapp bruger notify.mobile_app_*-tjenester og kan understøtte handlinger, platformens leveringsadfærd og Companion-kvitteringshændelser.",
            "bullet4": "Mål med ældre notify-tjeneste bevarer kompatibiliteten med installerede notify-tjenester, der ikke kan repræsenteres som en notify-entitet.",
            "bullet2": "Mål til HTML5-browserpush bruger Home Assistant HTML5 notify-tjenesten. Browser- og tilladelsestilstand påvirker leveringen; kvitteringer kun til Companion og mobilhandlinger er utilgængelige.",
            "example": "Registrér en Companion-telefon, et HTML5-browsermål eller en notify-entitet her; konfigurer og test destinationen, og åbn først derefter Underretninger, når du har brug for grupper, hændelsesruter, skabeloner eller Historik.",
            "body": "Underretningsenheder registrerer leveringsmål med én fælles RUBISE-model. Understøttede mål omfatter tjenester til Mobilapp i Companion-appen, HTML5-browserpush, notify-entiteter, ældre notify-tjenester og Home Assistant Hændelsesoutput. Registrering føjer ikke automatisk et mål til hver underretningsregel.",
            "bullet8": "Brug målets Test-forløb, og undersøg dets transport, effektive politik og kvitteringsresultat, før du stoler på routing af alarm, SOS eller Sensoradvarsler.",
            "bullet7": "Konfigurer hvert mål her: aktivering, sprog, standard- og alvorlighedsadfærd, tilsidesættelse af lydstyrke, kvitteringer, eskalering og platformsdiagnostik bruger alle den kanoniske Underretninger-konfiguration.",
            "bullet6": "Automatisk registrering gemmer metadata om Home Assistant-ejerskab og undgår lydløst at slå mål sammen, der blot har lignende navne.",
            "body2": "Hvert mål erklærer funktioner. RUBISE holder routing, sprog, skabeloner, grupper og Historik ensartet, mens kun de funktioner aktiveres, som den valgte transport sikkert kan understøtte.",
            "bullet12": "Grupper, hændelsesrouting, skabeloner, ejerskab af eskaleringspolitik og leveringshistorik forbliver under Underretninger. Denne side redigerer målposten uden at duplikere de lagre.",
            "bullet10": "Mål med HTML5-browser omfatter reparation, ny kontrol, genindlæsning af integration, test og udtrykkelig vejledning til erstatning. Accept af tjenesten er ikke bevis for, at browseren viste underretningen.",
            "bullet9": "For en personlig Companion-enhed skal du tildele én RUBISE-bruger og gennemgå sikker godkendelse, PIN som reserve, standardpolitik for beskyttede handlinger, tilsidesættelser pr. handling og parathed. Delte enheder eller enheder kun til underretninger kan ikke udgive sig for at være en bruger.",
            "bullet11": "Fjern fra RUBISE kan fortrydes og undertrykker ny registrering. Gendan returnerer målet som deaktiveret; aktivér det bevidst, efter du har gennemgået de gendannede ruter. Permanent sletning bevarer de regler for undertrykkelse af livscyklus, som RUBISE dokumenterer."
          },
          "examples": {
            "title": "12. Almindelige opsætningseksempler",
            "bullet4": "Alarmlys: registrér et lys, og tilføj en Udløst-reaktion i Opskrifter.",
            "bullet1": "Dørkontakt: forbind binary_sensor.entry_door, vælg Dør, tildel Indgang, og konfigurer en indgangsforsinkelse.",
            "bullet5": "Dørklokkehændelse: knyt en hændelsesentitet til en administreret kilde, og brug et forløb kun med underretninger.",
            "body": "Start med ét input og ét harmløst output, verificér hele vejen, og tilføj derefter flere enheder.",
            "bullet2": "Bevægelse: forbind en binary sensor til bevægelse, tildel Indendørs, og aktivér kun den zone i egnede tilstande.",
            "example": "Test kilden i Home Assistant, forbind den under Enheder, verificér den under Sensorer, tildel dens politik, og kør til sidst en kontrolleret test fra ende til anden.",
            "bullet3": "Lækageadvarsel: forbind en fugtsensor, og brug Sensoradvarsler eller adfærd kun til advarsler, når den aldrig må udløse indbrudsalarmen."
          },
          "discovery": {
            "title": "2. Registrering og ejerskab",
            "bullet1": "Sensorer, der ejes af MQTT, administreres i MQTT-styring.",
            "bullet2": "Integrerede eller eksterne RF Bridge-sensorer administreres i RF Bridge.",
            "bullet3": "Bindinger til Home Assistant-entiteter og brugerdefinerede administrerede poster administreres under Sensorer.",
            "bullet4": "Spejle oprettet af RUBISE grupperes separat, så de ikke forbindes en anden gang.",
            "bullet5": "Registrering tager ikke ejerskabet fra den Home Assistant-integration, der oprettede en entitet.",
            "warning": "Bind ikke et RUBISE-spejl tilbage i RUBISE. Brug den kildestyringshandling, der vises ved siden af rækken.",
            "example": "En integreret RF Bridge binary sensor er kun til information under Enheder, fordi dens parrede administrerede sensor allerede findes i RF Bridge og Sensorer.",
            "body": "Opdater læser live Home Assistant-tilstande og registermetadata. RUBISE klassificerer administrerede kilder ud fra gemte oprindelses- og bindingsdata, før det bruger metadata om entiteter med lavere sikkerhed."
          },
          "safeTesting": {
            "title": "14. Tjekliste til sikker test",
            "bullet1": "Verificér først kildeentitetens tilstand eller hændelse i Home Assistant.",
            "bullet4": "Til underretninger skal du sende til én testenhed, før du tester grupper.",
            "bullet2": "Forbind én enhed, og bekræft dens administrerede post og kildeejerskab.",
            "bullet6": "Gennemgå bagefter Alarmhistorik, Underretningshistorik og kildediagnostik.",
            "bullet3": "Til handlinger skal du vælge en harmløs måltilstand og undgå oplåsning, sirene eller destruktive scripts.",
            "body": "Test, mens alarmen er frakoblet, folk er informeret, og en kendt frakoblingsmetode er tilgængelig.",
            "warning": "Hjælpedialogen for Enheder er skrivebeskyttet, men Test-kontroller andre steder kan udføre rigtige tjenestekald.",
            "bullet5": "Til alarminput skal du tilkoble en kontrolleret tilstand, afprøve den tilsigtede forsinkelse og frakoble, før du eskalerer."
          },
          "compatibility": {
            "title": "3. Kompatible Home Assistant-entiteter",
            "bullet2": "Hændelseskilder bruger event.*-entiteter; eksterne hændelseskilder kan også lytte efter en navngiven Home Assistant-busbegivenhed.",
            "bullet1": "Home Assistants enhedsklasse ændrer betydning og visning, men beviser ikke, at en sensor er sikker at bruge til alarm.",
            "bullet3": "Utilgængelige og ukendte entiteter forbliver synlige til diagnose, men bør ikke stoles på, før den ejende integration er sund.",
            "example": "En numerisk temperatursensor er ikke direkte et alarminput. Opret en Threshold-hjælper eller en skabelon-binary sensor i Home Assistant, og forbind derefter den binary sensor.",
            "body2": "Automatisk registrering af handlinger viser entiteterne light, switch, button, select, number, script, scene og siren. Funktionsregistret kan desuden modellere mål af typen lock, cover, fan, input_boolean og media_player, når de registreres via understøttede eller manuelle forløb.",
            "body": "Registrering af alarminput accepterer binary_sensor-entiteter. Den genkender enhedsklasserne dør, åbning, bevægelse, vindue, garageport, tilstedeværelse, røg, fugt, vibration, gas, kulilte, sabotage, lås, lyd, problem, sikkerhed og batteri, mens andre binary sensors stadig er tilgængelige til bevidst manuel gennemgang."
          },
          "manualFallbacks": {
            "title": "8. Manuelle tilføjelser og reserver",
            "bullet1": "Tilføj manuel alarmsensor accepterer et nøjagtigt binary_sensor-entitets-ID.",
            "bullet4": "Manuelle hændelseskilder kræver et nøjagtigt hændelsesnavn og udtrykkelige feltstilknytninger.",
            "bullet2": "Manuelle handlingsmål kræver en nøjagtig entitets- eller tjenestesti og bør testes forsigtigt.",
            "bullet3": "Manuelle notify-tjenester udelader præfikset notify., når det er sådan, formularen beskriver tjeneste-ID'et.",
            "warning": "Indsæt aldrig adgangstokens, adgangskoder, PIN-koder, tagværdier, webhook-hemmeligheder eller brokerens legitimationsoplysninger i navne eller hændelsesdata.",
            "bullet5": "En manuel post er stadig afhængig af den ejende Home Assistant-integration og kan blive utilgængelig, hvis entiteten eller tjenesten omdøbes.",
            "example": "Hvis en understøttet notify-tjeneste er installeret, men ikke registreret, så tilføj dens nøjagtige notify-tjeneste, og send en test med lav risiko under Underretninger.",
            "body": "Manuelle tilføjelser findes til entiteter eller tjenester, som sikker registrering ikke kan klassificere. De kræver nøjagtige identifikatorer og omgår ikke den normale validering."
          },
          "statesTesting": {
            "title": "11. Tilstande, tilgængelighed og test",
            "bullet2": "Bekræft, at hændelsesentiteter opdateres ved hvert tilsigtet tryk eller hver tilsigtet bevægelse.",
            "bullet4": "Bekræft, at underretningstjenester er aktiveret, og test hver endeligt afgjort enhed.",
            "bullet5": "Gentag test efter omdøbning af entiteter, genindlæsning af integrationer, firmwareopdateringer eller ændringer i registret.",
            "bullet1": "Bekræft, at binary sensors skifter mellem fra og til i Home Assistants Udviklerværktøjer, før du forbinder dem.",
            "bullet3": "Bekræft, at handlingsmål eksponerer den forventede understøttede handling, og undersøg advarsler før test.",
            "example": "En dør, der vises som utilgængelig, bør repareres i sin ejende integration, før du tester alarmtilstande.",
            "body": "Home Assistant-entitetens tilstand er levende driftsdata. RUBISE gør ikke en utilgængelig entitet pålidelig ved at registrere den."
          },
          "limits": {
            "title": "16. Grænser og avanceret Home Assistant-vejledning",
            "bullet1": "Kun binary_sensor-entiteter er direkte alarminput i dette Enheder-forløb.",
            "bullet3": "Brugerdefinerede hændelser og manuelle tjenestereserver kræver avanceret kendskab til Home Assistant.",
            "bullet4": "Brug Home Assistant Threshold- eller Template-hjælpere til at normalisere ikke-understøttede data, før de når RUBISE.",
            "bullet5": "Brug MQTT-styring, RF Bridge eller ESPHome-styring til kildespecifik konfiguration og diagnostik.",
            "bullet2": "Registrering er domænebaseret og garanterer ikke, at en fysisk enhed egner sig til sikkerhedsbrug.",
            "bullet6": "RUBISE reparerer ikke radiodækning, levering af mobilpush, enhedsfirmware eller utilgængelige Home Assistant-integrationer.",
            "example": "Hold komplekse transformationer i Home Assistant-hjælpere eller -automatiseringer, og eksponér derefter en lille, stabil binary sensor, hændelse eller tjenestekontrakt for RUBISE.",
            "body": "Enheder tilbyder bevidst sikker onboarding, ikke en universel entitetseditor eller automatiseringsbygger. Home Assistant er stadig ansvarlig for integrationer, hjælpere, skabeloner, ændringer i entitetsregistret og tjenesters tilgængelighed."
          },
          "unsupportedData": {
            "title": "10. Gør ikke-understøttede data kompatible",
            "bullet3": "Tildel en passende enhedsklasse for binary sensors, så Home Assistant viser til og fra meningsfuldt.",
            "bullet1": "Brug en Threshold-hjælper, når en numerisk sensor skal blive aktiv over eller under en grænse.",
            "bullet2": "Brug en skabelon-binary sensor til betingelser, der involverer flere entiteter eller ikke-standardtilstande.",
            "bullet4": "Brug delay_on eller delay_off i en skabelon-binary sensor, når kildestøj kræver bevidst stabilisering.",
            "warning": "RUBISE bruger den tilstand, binary sensoren leverer. En dårlig grænse eller skabelon kan skabe falske alarmer eller skjule en reel tilstand.",
            "body": "RUBISE-alarminput er binære aktivitetskilder. Omdan numeriske data, tekst eller sammensatte data til en meningsfuld Home Assistant binary sensor, før du forbinder dem.",
            "example": "Nuværende Home Assistant YAML-mønster: template: - binary_sensor: - name: Fryser for varm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem. Foretræk Threshold-hjælperen, når én numerisk grænse er tilstrækkelig."
          },
          "customEvents": {
            "title": "9. Hændelsesoutput og kompatibilitetsautomatiseringer",
            "bullet1": "Brug et stabilt hændelsesnavn med små bogstaver, der matcher projektets valideringsregler, og dokumentér den lytter, der ejer det.",
            "bullet3": "Minimalt output udelader valgfrie detaljer for integrationer, der kun har brug for routing og resultatkontekst; standardoutput giver de normale sikre felter til fejlfinding.",
            "bullet4": "Hændelsesforbrugere skal validere skemaversionen og felterne, før de handler, og bør ignorere felter, de ikke forstår.",
            "example": "Opret et mål af typen Hændelsesoutput, lyt efter dets hændelse i en Home Assistant-automatisering, valider indpakningens version, og videresend kun de felter, som destinationen kræver.",
            "warning": "Videresend ikke den komplette hændelsesindpakning til et ikke-betroet system. Selv redigeret underretningskontekst kan afsløre oplysninger om husstand, alarm, hændelse eller modtager.",
            "bullet2": "Den kanoniske indpakning er versioneret og afgrænset. Den identificerer hændelsen, kategorien, målets øjebliksbillede, gengivet indhold, politik, sikker kontekst og tidsstempel uden at afsløre eksekverbare handlingshemmeligheder.",
            "body": "Hændelsesoutput lader RUBISE udsende en Home Assistant-busbegivenhed til en automatisering eller kompatibilitetsbro. De bruger den samme underretningsroutingmodel, men kalder ikke en telefon, browser eller notify-tjeneste.",
            "bullet5": "Hold forbrugere idempotente, fordi genstarter, forsøg igen eller dublerede upstream-hændelser kan påvirke eksterne arbejdsgange.",
            "body2": "Vælg direkte tilstand for det konfigurerede hændelsesnavn eller delt tilstand for en fælles RUBISE-outputhændelse. Standard- og minimale presets styrer, hvor meget sikker kontekst der medtages."
          },
          "eventSources": {
            "example": "Knyt event.doorbell til en administreret Dørklokke-sensor, og accepter kun hændelsestypen tryk.",
            "bullet1": "Knyt hver kilde til en eksisterende administreret sensor, eller opret en tydeligt navngivet målsensor.",
            "bullet4": "Inaktive tilknytninger kan oprette en separat normaliseret inaktiv hændelse, når kilden leverer en.",
            "bullet3": "For busbegivenheder er det tilknyttede sensor-ID påkrævet; manglende eller ukendte mål droppes sikkert.",
            "bullet2": "For hændelsesentiteter skal du vælge de accepterede hændelsestyper, når kun nogle tryk eller bevægelser skal tælle.",
            "warning": "Layout af hændelsespayload tilhører kildeintegrationen og kan ændre sig. Test efter opdatering af den integration.",
            "body2": "En manuel ekstern hændelseskilde lytter efter ét nøjagtigt Home Assistant-busbegivenhedsnavn og tilknytter valgte payloadfelter til sensor-ID, navn, type, tilstand og tidsstempel.",
            "body": "En Home Assistant-hændelsesentitet repræsenterer en enkeltstående hændelse, såsom et knaptryk eller en dørklokkehændelse. RUBISE registrerer ændringen af dens tidsstempel og kan valgfrit filtrere attributten event_type, før der oprettes normaliseret sensoraktivitet.",
            "title": "6. Hændelseskilder"
          },
          "alarmSensors": {
            "bullet1": "Opret ny sensor giver entiteten et nyt administreret sensor-ID og visningsnavn.",
            "bullet3": "Vælg sensortype ud fra den fysiske adfærd, ikke kun ud fra entitetens navn.",
            "bullet5": "Efter forbindelsen skal du verificere aktiveret tilstand, bindinger og kildeejerskab under Sensorer.",
            "bullet4": "Brug kun advarsler, når aktivitet skal understøtte Sensoradvarsler uden at udløse den tilkoblede alarm.",
            "example": "For binary_sensor.front_door: opret en Dørsensor, tildel den til Indgang, og test overgange fra lukket til åben, mens alarmen er frakoblet.",
            "bullet2": "Knyt til eksisterende sensor forbinder entiteten med en administreret post, der allerede repræsenterer den samme fysiske kilde.",
            "warning": "Forbind ikke den samme fysiske kontakt gennem flere live-kilder, medmindre dublerede hændelser bevidst håndteres.",
            "body": "At forbinde en ekstern binary_sensor opretter eller knytter en administreret RUBISE-sensor med en ha_entity_state-binding. Bindingen omdanner ændringer i Home Assistant-tilstand til normaliseret aktivitet for zoner, tilstande, historik og Sensoradvarsler.",
            "title": "4. Alarmsensorer"
          }
        },
        "openAria": "Åbn hjælp til Enheder",
        "snapshot": {
          "notifications": "Underretningsmål",
          "current": "Nuværende visning af Enheder",
          "inputs": "Registrerede binary sensors",
          "events": "Registrerede hændelsesentiteter",
          "outputs": "Registrerede handlingsentiteter"
        },
        "intro": "Lær, hvordan RUBISE registrerer Home Assistant-entiteter og forbinder alarmsensorer, handlingsmål, hændelseskilder og underretningsdestinationer.",
        "safetyNote": "Enheder er et onboardingcenter. At forbinde en entitet ændrer RUBISE-konfigurationen, men denne skrivebeskyttede vejledning gemmer, tester eller styrer aldrig en enhed."
      },
      "sensors": {
        "related": {
          "rfBridge": "Åbn RF Bridge",
          "sos": "Åbn SOS / Tvang",
          "zones": "Åbn Zoner",
          "modes": "Åbn Tilstande",
          "sensorAlerts": "Åbn Sensoradvarsler",
          "history": "Åbn Alarmhistorik",
          "mqttDiagnostics": "Åbn MQTT-diagnostik",
          "recipes": "Åbn Smarte tilkoblingsudløsere",
          "mqtt": "Åbn MQTT-sensorindstillinger",
          "devices": "Åbn alarmsensorer under Enheder"
        },
        "title": "Hjælp til sensorer",
        "sections": {
          "bestPractices": {
            "title": "Bedste fremgangsmåder",
            "body": "Foretræk udtrykkelig identitet, én sandhedskilde og forsigtige standarder.",
            "bullet2": "Undgå at føre kompatibilitetsspejle tilbage i deres oprindelsesforløb.",
            "bullet4": "Hold ukendte eller utilgængelige kilder ude af beskyttede tilstande, indtil de er verificeret.",
            "bullet5": "Dokumentér afhængigheder af zoner, tilstande, advarsler, SOS og opskrifter, før du sletter en sensor.",
            "bullet1": "Brug stabile ID'er og beskrivende navne, der identificerer den fysiske placering og formålet.",
            "bullet3": "Afvis retained alarminput, og validér MQTT- eller hændelseskilder på et betroet netværk."
          },
          "troubleshooting": {
            "title": "Fejlfinding",
            "body": "Spor fejl fra kildetransport til identitet, tilknytning, politik og det endelige alarmresultat.",
            "bullet6": "Uventede dubletter: kontrollér flere bindinger, videresendelse af kompatibilitetshændelser og spejlede entiteter.",
            "bullet5": "RF-uoverensstemmelse: gennemgå den parrede protokol/kode og enhver kollision mellem integreret og ekstern kompatibilitet.",
            "bullet4": "HA-entitet ignoreret: bekræft, at entiteten stadig findes, er tilgængelig og gik ind i en konfigureret aktiv tilstand.",
            "bullet2": "Række vises, men ingen alarm: kontrollér aktiveret tilstand, placering kun til advarsler, zone, nuværende tilstand, hændelsestilknytning og alarmtilstand.",
            "bullet3": "MQTT ignoreret: undersøg abonnementets parathed, retain-flag, nøjagtig teksttilknytning, JSON-sti, delt sensor-ID og årsagen i diagnostikken.",
            "bullet1": "Ingen række vises: bekræft, at kildestyringen er aktiveret, abonnerer eller lytter, og bruger det forventede topic, entitet, kode eller hændelsestype."
          },
          "sources": {
            "title": "Kildeejerskab",
            "bullet3": "HA-entitet: Home Assistant ejer kildeentiteten; RUBISE observerer dens tilstand via en binding.",
            "bullet4": "Brugerdefineret: RUBISE eller en ekstern integration ejer leveringen af hændelser for en manuelt oprettet identitet.",
            "bullet5": "Uadministreret: aktivitet findes uden en kanonisk administreret post og er ikke automatisk betroet.",
            "bullet1": "Integreret RF Bridge: RF Bridge ejer parring og radiometadata; Sensorstyring spejler den administrerede identitet.",
            "bullet6": "Normalisering af eksterne hændelser: en tilknytning oversætter en valgt Home Assistant-hændelse til en administreret sensorhændelse.",
            "bullet2": "MQTT: MQTT-styring ejer abonnementer og payloadtransport; bindingen under Sensorer knytter payloads til normaliserede hændelser.",
            "body": "Kildeetiketten fortæller, hvilket delsystem der ejer registrering og transport. Sensorstyring ejer den fælles identitet og alarmpolitikken."
          },
          "ha": {
            "title": "Sensorer med Home Assistant-entiteter",
            "bullet3": "Vælg aktive tilstande, der matcher entitetens rigtige domæne og enhedsklasse.",
            "bullet1": "Brug Enheder -> Alarmsensorer til at registrere og forbinde understøttede binary_sensor-entiteter.",
            "bullet4": "Bind ikke et kompatibilitetsspejl oprettet af RUBISE tilbage i det samme sensorforløb.",
            "body": "Bindinger til Home Assistant-entiteter observerer en eksisterende entitet og oversætter konfigurerede aktive tilstande til RUBISE-hændelser.",
            "bullet2": "Kildeentiteten forbliver ejet af Home Assistant; hvis den slettes dér, forbliver RUBISE-bindingen utilgængelig, indtil den repareres eller fjernes."
          },
          "zonesModes": {
            "title": "Zoner og tilkoblingstilstande",
            "bullet2": "Når en sensor flyttes, ændres det, hvilke tilstandsregler på zoneniveau der gælder for den.",
            "bullet3": "Tilstandsspecifikke sensorundtagelser kan tilsidesætte bredere zoneadfærd.",
            "bullet1": "Nye sensorer kan starte som Ikke tildelt, indtil du bevidst placerer dem.",
            "body": "Zoner grupperer sensorer efter område eller formål. Tilkoblingstilstande afgør, hvilke zoner og sensorundtagelser der er beskyttet.",
            "bullet4": "Gennemgå politikken for indgangsforsinkelse og øjeblikkelig udløsning, efter du har ændret zonen for en dør-, perimeter- eller indendørssensor."
          },
          "edgeCases": {
            "title": "Vigtige grænsetilfælde",
            "bullet2": "En utilgængelig Home Assistant-entitet kan ikke give en frisk overgang.",
            "bullet3": "En retained MQTT-meddelelse kan modtages og alligevel bevidst afvises.",
            "bullet1": "En deaktiveret sensor kan stadig have gammel historik, men deltager ikke normalt.",
            "bullet5": "At slette og genskabe et ID repræsenterer en ny sensorinstans, selv når det synlige ID genbruges.",
            "body": "En kilde kan være sund, mens dens binding eller politik forhindrer et alarmresultat, og det modsatte kan også ske.",
            "bullet4": "To bindinger til én identitet kan give dubleret aktivitet, medmindre kilden leverer stabile hændelses-ID'er eller ventetidsadfærd."
          },
          "security": {
            "title": "Sikkerhed og privatliv",
            "bullet1": "Brug autentificeret MQTT, afgrænset netværksadgang, nøjagtige topics og ikke-retained sikkerhedsmeddelelser.",
            "bullet4": "Brug mindst mulige rettigheder til eksterne integrationer, og deaktivér en kompromitteret kilde, før du undersøger den.",
            "bullet2": "Beskyt redigering og sletning af sensorer, tilknytninger af eksterne hændelser og kildeindstillinger med den eksisterende politik for Konfigurationslås.",
            "bullet3": "Normal diagnostik bør ikke afsløre rå payloads, legitimationsoplysninger, PIN-koder, tags, webhook-hemmeligheder eller koordinater.",
            "body": "Sensorinput kan indlede sikkerhedshandlinger, så transporter og konfigurationsadgang skal behandles som betroede kontrolflader.",
            "warning": "En betroet transport gør ikke ethvert indkommende sensor-ID troværdigt. Identitet og politik skal stadig konfigureres bevidst."
          },
          "useCases": {
            "title": "Almindelige opsætningsmønstre",
            "body": "Vælg én tydelig ejerskabsvej for hver fysisk kilde.",
            "bullet5": "Tredjepartsintegration med hændelser: tilknytning af ekstern hændelse til et stabilt administreret ID.",
            "bullet2": "PIR indendørs: kortlægning af bevægelse som aktiv/inaktiv med gruppering af aktivitet for læsbar historik.",
            "bullet4": "Eksisterende MQTT-enhed: binding pr. sensor til et nøjagtigt topic med retained meddelelser deaktiveret.",
            "bullet1": "Dørkontakt: kortlægning af åben/lukket med tilstand, indgangs- eller perimeterzone, valgfri indgangsforsinkelse.",
            "bullet3": "Røg- eller vandsensor: udtrykkelig kortlægning af registreret/i ro, sikkerhedsfokuserede advarsler og omhyggeligt valgt deltagelse i alarmen."
          },
          "overview": {
            "title": "Hvad Sensorstyring gør",
            "bullet3": "Aktivitetshistorik alene gør ikke automatisk en ukendt kilde betroet eller alarmdygtig.",
            "bullet2": "RF Bridge, MQTT, Home Assistant-entiteter, brugerdefinerede integrationer og eksterne hændelser går alle ind i ét normaliseret sensorforløb.",
            "bullet1": "En administreret sensor har et stabilt sensor-ID, visningsnavn, type, aktiveret tilstand, kildemetadata, bindinger og politikkontekst.",
            "body": "Sensorstyring er det kanoniske register for sensoridentitet og alarmpolitik. Kildesektionerne er visninger over de samme administrerede poster, ikke separate sensordatabaser."
          },
          "controls": {
            "title": "Hvad kontrollerne ændrer",
            "warning": "Indsæt aktivitet bruger det rigtige sensorforløb. Brug det kun til en bevidst test.",
            "bullet2": "Nulstil statistik rydder afledte tællere, ikke den administrerede sensor eller dens konfiguration.",
            "bullet4": "Slet er kildebevidst og fjerner den administrerede post plus ejede referencer efter bekræftelse.",
            "body": "Rediger ændrer identitets- og politikfelter. Bindingskontroller ændrer, hvordan en kilde når den identitet.",
            "bullet3": "Ryd historik fjerner registreret aktivitet i henhold til vedligeholdelsessikringer, ikke sensordefinitionen.",
            "bullet1": "Aktivér eller deaktivér styrer, om sensoren deltager i normal behandling; det sletter ikke historik."
          },
          "mqtt": {
            "title": "MQTT-sensorer og bindinger",
            "bullet4": "Retained sikkerhedsmeddelelser afvises som standard for at forhindre genafspilning efter genstart.",
            "bullet3": "Delte topics kan kræve et matchende sensor-ID, så én meddelelse kun når sin tilsigtede binding.",
            "warning": "Publicér aldrig kommandoer, legitimationsoplysninger, tagscanninger eller aktive alarmsensorhændelser med MQTT retain-flaget.",
            "bullet1": "En binding pr. sensor abonnerer på ét nøjagtigt, ikke-reserveret topic og knytter konfigurerede tekst- eller JSON-værdier.",
            "bullet2": "Teksttilknytninger er nøjagtige og skelner som standard mellem store og små bogstaver. JSON-stier er simple egenskabsstier adskilt af punktummer, ikke fulde JSONPath-udtryk.",
            "bullet5": "Misdannede, ikke-tilknyttede, ikke-matchende, retained eller ikke-abonnerede payloads udløser ikke alarmen; undersøg MQTT-diagnostik for den sikre årsag.",
            "body": "MQTT kan levere normaliserede generiske sensorhændelser eller simple tilstandspayloads pr. sensor. Begge veje går ind i det normale forløb for administrerede sensorer."
          },
          "unmanaged": {
            "title": "Uadministrerede aktivitetskilder",
            "bullet2": "Fremme først en kilde, efter du har identificeret dens oprindelse, type og tilsigtede zone.",
            "bullet1": "De er synlige til gennemgang og diagnostik, men betros ikke automatisk som normale alarmsensorer.",
            "bullet3": "Politikker for automatisk fremme bør begrænses til betroede transporter og velformede normaliserede hændelser.",
            "body": "Uadministrerede rækker er dukket op i aktivitet eller statistik, men har endnu ikke en kanonisk administreret sensorpost.",
            "warning": "Et ukendt ID kan være støj, en forældet integration eller en ikke-betroet hændelseskilde. Undersøg det, før det fremmes."
          },
          "externalEvents": {
            "title": "Normalisering af eksterne hændelser",
            "bullet3": "Forhåndsvisning validerer tilknytningen uden at indsende en alarmhændelse.",
            "bullet4": "Håndtering af ukendte sensorer afgør, om en ny identitet ignoreres, gennemgås eller fremmes.",
            "warning": "Normalisér kun hændelser fra betroede integrationer. Ellers kan en Home Assistant-hændelse blive et alarminput.",
            "bullet2": "Brug et statisk sensor-ID til én dedikeret kilde eller en dynamisk sti til en betroet hændelsesstrøm med flere sensorer.",
            "body": "En tilknytning af en ekstern hændelse lytter efter én Home Assistant-hændelsestype og omsætter dens felter til en normaliseret RUBISE-sensorhændelse.",
            "bullet1": "Konfigurer hændelsestypen samt egenskabsstierne for sensor-ID og hændelse; navn, type, tilstand og tidsstempel er valgfrie."
          },
          "testing": {
            "title": "Tilføj og test en sensor sikkert",
            "bullet4": "Hav en godkendt frakoblingsmetode klar under hver live-alarmtest.",
            "warning": "Forhåndsvisningsværktøjer ændrer intet; Indsæt aktivitet og rigtige kildehændelser gør.",
            "bullet1": "Brug først RF-parring, MQTT-diagnostik, Home Assistant-entitetens tilstand eller kildeintegrationens egen test.",
            "bullet2": "Bekræft det administrerede ID, type, aktiveret tilstand, zone, deltagelse i tilstande og den forventede kortlægning af aktiv/i ro.",
            "bullet3": "Udfør den første fysiske aktivitetstest, mens alarmen er frakoblet, og verificér historikken, før du tester en kontrolleret tilkoblet tilstand.",
            "body": "Start med kildens ejer, opret eller registrér identiteten, verificér dens binding, og bekræft derefter politikken før en test med tilkoblet alarm."
          },
          "pipeline": {
            "title": "Det normaliserede hændelsesforløb",
            "bullet4": "En normaliseret hændelse kan opdatere tilstand og historik uden at udløse alarmen.",
            "bullet1": "Kildetransporten modtager en hændelse og afgør derefter, hvilken administreret sensoridentitet den hører til.",
            "bullet2": "Sensorens type og tilknyttede hændelse afgør adfærden for aktiv, inaktiv, åben, lukket, registreret eller i ro.",
            "bullet3": "Aktiveret tilstand, placering kun til advarsler, zonemedlemskab, tilstandspolitik, indgangsforsinkelse og andre sikringer afgør udfaldet.",
            "body": "RUBISE oversætter hver understøttet kilde til en normaliseret sensorhændelse, før sensor-, zone-, tilstands- og alarmregler anvendes."
          },
          "identity": {
            "title": "Sensoridentitet og stabile ID'er",
            "bullet1": "At ændre et visningsnavn ændrer ikke sensor-ID'et.",
            "bullet3": "Ægte administreret sletning fjerner ejede referencer og frigiver ID'et til bevidst genbrug.",
            "warning": "Kod ikke PIN-koder, tags, legitimationsoplysninger, koordinater eller andre hemmeligheder ind i sensor-ID'er eller navne.",
            "bullet2": "Flere bindinger kan føde den samme administrerede identitet, når de repræsenterer den samme fysiske sensor.",
            "body": "Sensor-ID'et er RUBISEs interne kontrakt på tværs af bindinger, zoner, tilstande, historik, advarsler, opskrifter og integrationer."
          },
          "states": {
            "title": "Sensortyper, tilstande og hændelser",
            "bullet1": "Dør-, kontakt- og vinduekilder kortlægges normalt til åben og lukket.",
            "bullet4": "Ukendte typer håndteres forsigtigt, indtil deres betydning er konfigureret.",
            "bullet3": "Røg, kulilte, vand og vibration bør bruge udtrykkelige kortlægninger til registreret/i ro eller våd/tør.",
            "bullet5": "Fjernbetjenings- og knaphændelser kræver en udtrykkelig politik, før de må anmode om alarm-, SOS- eller opskriftshandlinger.",
            "bullet2": "Bevægelses- og PIR-kilder kortlægges normalt til aktiv og inaktiv; gentagen aktivitet kan grupperes i visningen uden at forsinke den første alarmhændelse.",
            "body": "Sensortypen giver hændelserne deres betydning. Døre og kontakter har tilstand; bevægelse, vibration, røg, vand og fjernbetjeningsinput kan bruge andre semantikker for aktiv og i ro."
          },
          "sosRecipes": {
            "title": "SOS, Opskrifter og fjerninput",
            "bullet3": "Fjernbetjenings- og knapsensorer bør tildeles ét tydeligt formål for at undgå dublerede handlinger.",
            "body": "Nødkilder og automatiseringsudløsere bruger udtrykkelige politikker oven på den administrerede sensoridentitet.",
            "bullet1": "SOS- / Tvangskilder konfigureres separat og kan kun bruges til nødsituationer eller også deltage i alarmen.",
            "warning": "Test kun nød- og automatiseringsinput, efter du har varslet alle, der kan modtage underretninger eller hardwarehandlinger.",
            "bullet2": "Smarte tilkoblingsudløsere kan anmode om tilkobling gennem det normale alarmforløb; de omgår aldrig dets tilstands- og godkendelsesregler."
          },
          "history": {
            "title": "Historik, statistik og varmekort",
            "bullet4": "Alarmhistorik registrerer alarmresultater, ikke hver meddelelse på transportniveau.",
            "bullet3": "RF-diagnostik og kildelogfiler kan beholde transportkontekst adskilt fra normal sensorhistorik.",
            "bullet2": "Nulstilling af statistik, rydning af aktivitetshistorik, oprydning i varmekort og administreret sletning er adskilte handlinger.",
            "bullet1": "Gruppering af aktivitet ændrer kun præsentationen; den første normaliserede hændelse når stadig straks alarmvurderingen.",
            "body": "Sensoraktivitet understøtter seneste aktivitet, sensorhistorik, statistik, varmekortanalyse og kontekst for alarmhændelser."
          },
          "rf": {
            "title": "Integrerede og eksterne RF-sensorer",
            "warning": "Bekræft protokol, kode, sensortype og zone, før du tester en RF-kilde, mens alarmen er tilkoblet.",
            "bullet3": "Eksterne kompatibilitetshændelser er kun output og accepteres aldrig tilbage i RUBISE som RF-observationer.",
            "bullet4": "Sletning af en integreret RF-sensor fjerner dens parrede RF Bridge-post via den ejende styring.",
            "bullet1": "Rediger det administrerede navn eller den administrerede type her; integrerede RF-metadata synkroniseres tilbage til den parrede post.",
            "bullet2": "Valgfri Home Assistant RF binary sensors er kompatibilitetsspejle, ikke en anden kilde, der skal føres tilbage i RUBISE.",
            "body": "Parr og diagnosticér integrerede 433 MHz-sensorer i RF Bridge. Den parrede post spejles i Sensorstyring med det samme stabile sensor-ID."
          },
          "alerts": {
            "title": "Sensoradvarsler og sensorer kun til advarsler",
            "bullet2": "Aktivitet kun til advarsler kan stadig vises i sensorhistorik og diagnostik.",
            "bullet3": "Tidsplaner, ventetider, mål og leveringsadfærd hører til reglen for Sensoradvarsler.",
            "warning": "At flytte en beskyttet sensor til kun advarsler fjerner den fra alarmudløsning i alle tilstande.",
            "body": "Sensoradvarsler kan give besked om sensoraktivitet uafhængigt af alarmens hovedforløb.",
            "bullet1": "Den skjulte zone kun til advarsler holder en sensor tilgængelig for Sensoradvarsler, mens den udelukkes fra normal alarmudløsning."
          },
          "custom": {
            "title": "Brugerdefinerede administrerede sensorer",
            "bullet3": "Den eksterne integration er stadig ansvarlig for pålidelig levering og deduplikering.",
            "bullet1": "En brugerdefineret sensor uden binding er inaktiv, indtil en indsættelse eller integration indsender aktivitet.",
            "warning": "Manuel indsættelse er en driftstest og kan udløse alarmen, når den nuværende politik tillader det.",
            "bullet2": "Behold det samme sensor-ID i hele den fysiske kildes levetid, så zoner, historik og regler forbliver sammenhængende.",
            "body": "En brugerdefineret sensor er en stabil administreret identitet til manuel test eller en ekstern integration, der ikke bruger en indbygget kildestyring."
          }
        },
        "snapshot": {
          "managed": "Administrerede sensorer",
          "externalMappings": "Tilknytninger af eksterne hændelser",
          "enabled": "Aktiverede sensorer",
          "alertOnly": "Sensorer kun til advarsler",
          "unassigned": "Ikke-tildelte sensorer",
          "unmanaged": "Uadministrerede aktivitetskilder"
        },
        "intro": "Forstå sensoridentitet, kildeejerskab, bindinger, deltagelse i alarmen, test og sikker fjernelse i RUBISE Home Alarm.",
        "safetyNote": "Ændringer af sensorer kan ændre, hvad der udløser alarmen. Gennemgå sensorens zone, aktiverede tilstand, bindinger og deltagelse i tilstande, før du stoler på den."
      },
      "cameras": {
        "snapshot": {
          "managed": "Administrerede kameraer",
          "alerts": "Kanaler med advarsler aktiveret",
          "alarm": "Kanaler med alarm aktiveret"
        },
        "related": {
          "sensors": "Åbn Sensorer",
          "zones": "Åbn Zoner",
          "modes": "Åbn Tilstande",
          "alerts": "Åbn Sensoradvarsler",
          "cameras": "Åbn Kameraer"
        },
        "sections": {
          "testing": {
            "title": "Test",
            "bullet1": "Testen undertrykker ikke den almindelige alarmbehandling. Test forsigtigt, mens alarmen er tilkoblet.",
            "bullet2": "Undersøg seneste detektion, kildens tilgængelighed, kødybde og status for ONVIF-genforbindelse.",
            "body": "Kør den passive test af kameradetektion, udløs Person og generisk Bevægelse hver for sig, og bekræft, at kun den konfigurerede Person-sensor går ind i alarmvejen."
          },
          "privacy": {
            "title": "Privatliv",
            "warning": "Placér ikke stream-URL'er med adgangskoder i kameranavne, topics eller manuelle kildeetiketter.",
            "body": "RUBISE gemmer kameraets identitet, detektionstype, tidsstempel og alarmkontekst. Det optager ikke video, lyd, ansigter eller snapshots fra opsætningen."
          },
          "onvif": {
            "title": "Direkte ONVIF",
            "bullet1": "Registrér en lokal enhed, eller indtast dens private IP-adresse og port, test legitimationsoplysninger, og gennemgå derefter profiler og topics.",
            "bullet3": "Legitimationsoplysninger opbevares af HA-konfigurationsposten, ikke af RUBISEs kameraregister eller den portable sikkerhedskopi af Sensorer.",
            "bullet2": "Direkte topics starter kun som diagnostik. Observér det rigtige topic og det nøjagtige booleske element, før du fremmer en Person-kanal.",
            "warning": "En mislykket ONVIF-forbindelse påvirker kun det direkte kamera; knyt legitimationsoplysningerne igen efter gendannelse til en anden HA-installation.",
            "body": "Brug HA ONVIF-entiteter, når kameraet allerede er konfigureret i Home Assistant. Direkte ONVIF er til lokale kameraer, der har brug for en separat hændelsesvej."
          },
          "sources": {
            "title": "Kamerakilder",
            "bullet2": "RTSP, MJPEG, HLS, WebRTC og snapshots er medievej, ikke detektionskilder.",
            "bullet1": "Brug manuel binding til NVR'er, skabelonentiteter og analyse uden for kameraenheden. Adskil en kanal i Sensorstyring, når den skal have en anden zone.",
            "body": "Home Assistant-kameraenheder eksponerer automatisk deres binary sensors og hændelsesentiteter på samme enhed, også enheder med flere ONVIF-videoprofiler."
          },
          "overview": {
            "title": "Ejerskab af kamera",
            "body": "Et kamera er en enhed med uafhængige medie- og detektionsfunktioner. RUBISE bruger metadata om detektion; Home Assistant og kameraintegrationen ejer video, codecs, streams og producentens kontroller."
          },
          "alerts": {
            "title": "Advarsler og sundhed",
            "bullet1": "Systemhelbred advarer, når en aktiveret, aktivt brugt kameradetektionskilde mangler eller er utilgængelig.",
            "body": "Advarsel og Alarmudløsning er uafhængige kanalkontroller. Sensoradvarselsregler kan målrette nøjagtige kanaler på én Kamerasensor. Offline medier alene tilbagekalder ikke en sund detektionsentitet."
          },
          "media": {
            "title": "Medier og kontroller",
            "bullet2": "Brug den ejende HA-integration til producentens kontroller og streamindstillinger.",
            "bullet1": "En kilde med kun video kan ikke udløse en alarm uden en detektionsentitet.",
            "body": "Åbn kamera bruger Home Assistants kameravisning. Tag snapshot anmoder om et enkelt proxybillede fra HA til opsætning og gemmer det ikke i RUBISE."
          },
          "recovery": {
            "title": "Reparation og gendannelse",
            "bullet2": "Portable sikkerhedskopier af Sensorer indeholder kameraernes metadata og kanaler, men ikke direkte ONVIF-adgangskoder.",
            "bullet1": "Deaktiverede kameraer beholder deres poster, men behandler ikke hændelser. Udelukkede kameraer holdes ude af aktiv registrering.",
            "body": "Opdater funktioner for at tilføje nye HA-detektionsentiteter uden at erstatte eksisterende tilknytninger. Bind en eksisterende kanal igen for at bevare dens ID i Sensorstyring."
          },
          "personOnly": {
            "title": "Alarmopsætning kun for Person",
            "warning": "Nye kanaler observeres passivt; advarsels- og alarmruter starter slået fra.",
            "bullet1": "Lad generisk Bevægelse kun blive observeret, eller aktivér Sensoradvarsler uden at aktivere alarmudløsning.",
            "bullet2": "Et kanalnavn kan antyde Persondetektion, men beviser ikke, at hændelser leveres. Verificér først en live-overgang.",
            "body": "Tilmeld kameraet, aktivér Alarmudløsning på dets observerede Person-kanal, og tildel derefter dets administrerede Kamerasensor til en indgangszone under Sensorer eller Zoner. Vælg deltagelse i tilkoblede tilstande dér."
          }
        },
        "title": "Hjælp til kameraer",
        "intro": "Forbind kameradetektioner med RUBISE uden at flytte videotransport eller -analyse ind i alarmintegrationen.",
        "safetyNote": "Ændringer af kameradetektion kan påvirke alarmdækningen. Verificér den nøjagtige kilde til Person og dens zone, før du stoler på den."
      }
    },
    "notificationDependencyHealth": {
      "action": "Gennemgå fjernede enheder",
      "notifications": "{{count}} underretningsruter er påvirket af fjernede enheder. Gennemgå gendannelse, eller erstat rutene.",
      "notifications_one": "{{count}} underretningsrute er påvirket af fjernede enheder. Gennemgå gendannelse, eller erstat ruten.",
      "recipes": "{{count}} afhængigheder af Smart tilkoblings-underretning eller Hurtigtilkobling er påvirket af fjernede enheder.",
      "recipes_one": "{{count}} afhængighed af Smart tilkoblings-underretning eller Hurtigtilkobling er påvirket af fjernede enheder.",
      "sos": "{{count}} afhængigheder af SOS-levering eller betroede enheder er påvirket af fjernede enheder. Sikkerhedsmyndighed kræver manuel ny godkendelse.",
      "sos_one": "{{count}} afhængighed af SOS-levering eller betroet enhed er påvirket af fjernede enheder. Sikkerhedsmyndighed kræver manuel ny godkendelse."
    },
    "fingerprintVault": {
      "actions": {
        "preview": "Forhåndsvis gendannelse",
        "package": "Importér krypteret pakke",
        "export": "Eksportér krypteret pakke",
        "apply": "Gendan matchende poster",
        "raw": "Gendan rå vault og nøgle",
        "download": "Download krypteret pakke"
      },
      "title": "Gendannelse af fingeraftryksvault",
      "raw": {
        "vault": "Rå fil til fingeraftryksvault",
        "key": "Fil med rå nøgle til fingeraftryksvault"
      },
      "package": {
        "file": "Krypteret gendannelsespakke",
        "passphrase": "Adgangssætning til gendannelsespakke",
        "newPassphrase": "Ny adgangssætning til gendannelsespakke"
      },
      "errors": {
        "fileRequired": "Vælg alle påkrævede gendannelsesfiler.",
        "fileTooLarge": "Gendannelsesfiler til fingeraftryk må højst være på 4 MB."
      },
      "preview": "Matchet {{matched}}, konflikter {{conflicts}}, ignoreret {{ignored}}.",
      "exported": "Krypteret gendannelsespakke til fingeraftryk downloadet.",
      "acknowledgement": "Jeg forstår, at denne handling håndterer genbrugeligt godkendelsesmateriale til moduler.",
      "description": "Gendan genbrugeligt godkendelsesmateriale til Grow-moduler adskilt fra almindelige portable sikkerhedskopier.",
      "restored": "Manglende matchende vaultposter gendannet. Hver berørt læser kræver nu ny live-verifikation.",
      "warning": "Dette materiale kan godkende beskyttede fingeraftryksmoduler. Opbevar eksporterede pakker offline, og medtag dem aldrig i diagnostik eller almindelige sikkerhedskopier."
    },
    "mqttWizard": {
      "title": "Tilføj MQTT-sensor",
      "steps": {
        "confirm": "Bekræft",
        "details": "Navn",
        "done": "Færdig",
        "listen": "Lyt",
        "ecosystem": "Enhedstype",
        "import": "Vælg enheder",
        "test": "Test",
        "protect": "Beskyt"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "Sensorer modtaget af en rtl_433-radiomodtager."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Shelly-dør-, vindues- og bevægelsessensorer og Shelly-input."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Tasmota-kontakter og -input, der er tilsluttet en dør-, vindues- eller bevægelseskontakt."
        },
        "generic": {
          "name": "Anden enhed",
          "description": "Enhver anden enhed: indtast det topic, der skal lyttes til."
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Zigbee-sensorer via Zigbee2MQTT. Du kan også importere dem alle på én gang."
        },
        "tasmota_rf": {
          "name": "Tasmota RF-bridge",
          "description": "433 MHz-sensorer modtaget af en Sonoff RF Bridge med Tasmota."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "ESPHome binary sensors, der publicerer til MQTT."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "433 MHz-sensorer modtaget af en OpenMQTTGateway."
        }
      },
      "fields": {
        "device": "Enhed",
        "topic": "Topic",
        "code": "Kode",
        "sensorType": "Sensortype",
        "name": "Navn",
        "sensorId": "Sensor-ID",
        "stateField": "Tilstandsfelt",
        "health": "Rapportering af sundhed",
        "learnTopic": "Topic, der skal lyttes til",
        "baseTopicHelp": "Normalt zigbee2mqtt.",
        "baseTopic": "Basistopic for Zigbee2MQTT",
        "sensorIdHelp": "Små bogstaver, tal og understregninger.",
        "learnTopicHelp": "For eksempel home/garage/#. Et wildcard for hele brokeren er ikke tilladt.",
        "protection": "Beskyttelse",
        "advanced": "Avanceret"
      },
      "actions": {
        "listen": "Start lytning",
        "stop": "Stop",
        "back": "Tilbage",
        "next": "Næste",
        "add": "Tilføj sensor",
        "refresh": "Opdater",
        "useSecondCode": "Brug den",
        "finish": "Afslut",
        "saving": "Gemmer…",
        "addAnother": "Tilføj en til",
        "listenAgain": "Lyt igen",
        "importDevices": "Importér enheder",
        "importSelected": "Importér {{count}}",
        "importSelected_one": "Importér {{count}}",
        "swap": "Byt de to værdier",
        "advanced": "Sæt det op manuelt i stedet",
        "turnOnInput": "Slå MQTT-sensorinput til",
        "walkTest": "Kør en fuld gangtest"
      },
      "values": {
        "open": "Åben",
        "closed": "Lukket",
        "detected": "Registreret",
        "clear": "I ro",
        "active": "Aktiv",
        "inactive": "Inaktiv",
        "wet": "Våd",
        "dry": "Tør"
      },
      "healthParts": {
        "availability": "online/offline",
        "none": "ingen",
        "tamper": "sabotage",
        "signal": "signal",
        "battery": "batteri"
      },
      "badges": {
        "likely": "Mest sandsynlig",
        "alreadyAdded": "Allerede tilføjet",
        "bothStates": "Begge tilstande set",
        "messages": "{{count}} meddelelser",
        "messages_one": "{{count}} meddelelse"
      },
      "codeLabel": "Kode {{code}}",
      "errors": {
        "nameRequired": "Indtast et navn.",
        "unknown_preset": "Ukendt enhedstype.",
        "invalid_topic": "Topicet er ikke gyldigt.",
        "nothingSelected": "Vælg mindst én enhed.",
        "topic_required": "Indtast et topic, der skal lyttes til.",
        "invalid_base_topic": "Basistopicet er ikke gyldigt.",
        "sensor_id_exists": "Der findes allerede en sensor med dette ID.",
        "generic": "MQTT-sensoren kunne ikke sættes op.",
        "noActiveValue": "Der blev ikke registreret nogen værdi for den udløste tilstand.",
        "binding_overlap": "En anden sensor bruger allerede dette topic og denne værdi.",
        "idFormat": "Brug små bogstaver, tal og understregninger til sensor-ID'et.",
        "topic_too_broad": "Det topic ville lytte til hele brokeren. Brug et snævrere topic.",
        "mqtt_unavailable": "MQTT-broen kører ikke. Slå først MQTT-broen til i MQTT-styring.",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT svarede ikke. Kontrollér basistopicet, og at Zigbee2MQTT kører.",
        "mqtt_bridge_off": "MQTT-sensorinput er slået fra. Slå det til først.",
        "unknown_zone": "Den zone findes ikke længere. Vælg en anden.",
        "invalid_protection": "Vælg, hvordan sensoren skal beskytte dit hjem.",
        "ha_mqtt_not_set_up": "Home Assistants MQTT-integration er ikke sat op. Tilføj den først under Indstillinger → Enheder og tjenester.",
        "broker_disconnected": "Home Assistant er ikke forbundet til MQTT-brokeren. Kontrollér brokeren og MQTT-integrationen."
      },
      "listenEnded": "Lytning stoppet",
      "confirmed": "Begge tilstande bekræftet.",
      "waiting": "Venter på sensoren…",
      "done": "{{count}} sensorer tilføjet.",
      "done_one": "{{count}} sensor tilføjet.",
      "listening": "Lytter… {{seconds}} s tilbage",
      "autoClears": "Nulstiller sig selv efter {{seconds}} s",
      "loadingDevices": "Læser listen over Zigbee2MQTT-enheder…",
      "noDevices": "Der blev ikke fundet nogen understøttede Zigbee2MQTT-sensorer.",
      "willTurnOnInput": "MQTT-sensorinput slås til, når du gemmer.",
      "nothingHeard": "Der blev ikke hørt noget. Kontrollér enhedstypen, og lyt igen.",
      "triggerNow": {
        "openmqttgateway": "Udløs nu sensoren: åbn døren, eller tryk på knappen på fjernbetjeningen.",
        "rtl_433": "Udløs nu sensoren: åbn døren, eller tryk på knappen på fjernbetjeningen.",
        "generic": "Udløs nu sensoren. Enheder, der sender en meddelelse, vises nedenfor.",
        "tasmota": "Udløs nu sensoren: åbn døren eller vinduet, eller tryk på knappen.",
        "esphome": "Udløs nu sensoren: åbn døren eller vinduet, eller gå forbi bevægelsessensoren.",
        "shelly": "Udløs nu sensoren: åbn døren eller vinduet, eller gå forbi bevægelsessensoren.",
        "zigbee2mqtt": "Udløs nu sensoren: åbn døren eller vinduet, gå foran bevægelsessensoren, eller tryk på knappen.",
        "tasmota_rf": "Udløs nu sensoren: åbn døren, eller tryk på knappen på fjernbetjeningen. RF-sensorer gentager deres kode flere gange; det er normalt."
      },
      "unconfirmedNote": "Kun én tilstand blev set. Du kan fortsætte, men kontrollér først værdierne.",
      "inputOff": "MQTT-sensorinput er slået fra, så MQTT-sensorer kan endnu ikke nå alarmen.",
      "doOpposite": "Gør nu det modsatte (luk døren eller vinduet), så RUBISE kan bekræfte begge tilstande.",
      "ecosystemIntro": "Hvorfra sender sensoren sine MQTT-meddelelser? RUBISE udfylder topic og værdier for dig.",
      "importIntro": "Vælg de sensorer, der skal tilføjes. Hver sensor får sit tilstandsfelt, åben/lukket-værdier, tilgængelighed og batteri sat op for dig.",
      "secondCode": "En anden kode ({{code}}) kom lige efter denne. Hvis dette er en dørsensor med separate koder for åben og lukket, så brug den som kode for lukket.",
      "readiness": {
        "blocked": {
          "input": "MQTT-sensorinput er slået fra, så MQTT-sensorer kan endnu ikke nå alarmen.",
          "broker": "Home Assistant kan ikke nå din MQTT-broker lige nu.",
          "haMqtt": "Home Assistants MQTT-integration er ikke sat op endnu, så RUBISE kan ikke høre nogen MQTT-enhed."
        },
        "haMqtt": {
          "fix": "Sæt MQTT op",
          "label": "Home Assistant MQTT-integration",
          "help": "Tilføj MQTT-integrationen (for eksempel med tilføjelsen Mosquitto broker) under Indstillinger → Enheder og tjenester."
        },
        "title": "Før du starter",
        "broker": {
          "fix": "Åbn MQTT-indstillinger",
          "label": "Forbundet til MQTT-brokeren",
          "help": "Kontrollér, at brokeren kører, og at MQTT-integrationens adresse, brugernavn og adgangskode er rigtige."
        },
        "input": {
          "label": "RUBISE MQTT-sensorinput",
          "help": "Slår MQTT-broen og bindinger pr. sensor til."
        },
        "allReady": "MQTT er forbundet, og sensorinput er slået til."
      },
      "test": {
        "waiting": "Venter på sensoren…",
        "message": "en meddelelse",
        "received": "Modtaget: {{state}}",
        "policyOff": "Ignoreres, når tilkoblet: {{modes}}.",
        "policyInstant": "{{mode}}: alarmen lyder med det samme.",
        "trigger": {
          "moment": "Udløs den nu én gang. RUBISE viser her, når den hører det.",
          "stateful": "Åbn og luk den nu én gang. RUBISE viser her, når den hører det."
        },
        "policyNotify": "Den giver {{group}} besked når som helst og lader aldrig alarmen lyde.",
        "policyDelay": "{{mode}}: du har {{seconds}} s til at frakoble, før alarmen lyder.",
        "triggerMany": "Udløs hver sensor én gang. Hver sensor får et flueben, når RUBISE hører den.",
        "sensorAlertsOn": "Sensoradvarsler var slået fra og er nu slået til, så underretninger om farer kan sendes."
      },
      "protect": {
        "none": "Ingen zone",
        "suggested": "Foreslået",
        "notify": "Giv mig besked når som helst",
        "noAlarmType": "Knapper og fjernbetjeninger lader aldrig alarmen lyde; brug dem i Opskrifter.",
        "noneHelp": "Anbefales ikke: sensoren tæller i alle tilkoblingstilstande med den enkelte tilstands egen indgangsforsinkelse.",
        "noneWarning": "Uden en zone er denne sensor aktiv i alle tilkoblingstilstande: {{summary}}.",
        "noTargets": "Ingen er i {{group}} endnu, så underretninger ville ikke gå nogen steder. Tilføj en telefon under Underretninger.",
        "notifyHelp": "Lader aldrig alarmen lyde. Sender en underretning til {{group}}, hver gang den udløses, tilkoblet eller ej.",
        "introHazard": "Røg-, lækage- og CO-sensorer giver normalt besked når som helst i stedet for at lade indbrudsalarmen lyde.",
        "intro": "Hvordan skal denne sensor beskytte dit hjem? Linjen under hvert valg viser, hvad den gør i hver tilkoblingstilstand."
      }
    },
    "zonePolicy": {
      "off": "Fra",
      "instant": "Øjeblikkelig",
      "delay": "{{seconds}} s til at frakoble",
      "unassignedWarning": "Ingen zone: aktiv i alle tilkoblingstilstande med hver tilstands egen forsinkelse. Vælg en zone under Zoner.",
      "autoZone": "RUBISE placerede {{sensor}} i zonen {{zone}}, da den meldte sig første gang.",
      "changeZone": "Skift zone"
    }
  },
  "history": {
    "title": "Alarmhistorik",
    "subtitle": "Hændelseslog · sensoraktivitet · afspilning",
    "panelFailed": "Panelet Alarmhistorik kunne ikke indlæses",
    "loading": "Indlæser...",
    "failedToLoad": "Kunne ikke indlæses",
    "failedToLoadData": "Data kunne ikke indlæses",
    "retry": "Prøv igen",
    "refresh": "Opdater",
    "csvLabel": "CSV",
    "exportCsv": "Eksportér CSV",
    "print": "Udskriv",
    "choosePrint": "Vælg, hvad der skal udskrives",
    "theme": "Tema",
    "noDataTitle": "Ingen data endnu",
    "noDataDetail": "Hændelser vises her, efterhånden som dit alarmsystem bruges.",
    "newActivity": "Ny alarmaktivitet registreret",
    "dismiss": "Afvis",
    "tabs": {
      "timeline": "Tidslinje",
      "timelineShort": "Tid",
      "alarms": "Alarmer",
      "alarmsShort": "Alrm",
      "sensors": "Sensorer",
      "sensorsShort": "Sens",
      "users": "Brugere",
      "usersShort": "Brgr",
      "heatmap": "Varmekort",
      "heatmapShort": "Varme",
      "maintenance": "Vedligeholdelse",
      "maintenanceShort": "Vedl"
    },
    "date": {
      "today": "I dag"
    },
    "common": {
      "unknown": "Ukendt",
      "unknownMode": "Ukendt tilstand",
      "unknownSensor": "Ukendt sensor",
      "unknownAction": "ukendt handling",
      "eventSingular": "{{count}} hændelse",
      "eventSingular_one": "{{count}} hændelse",
      "eventPlural": "{{count}} hændelser",
      "eventPlural_one": "{{count}} hændelse",
      "triggerSingular": "{{count}} udløsning",
      "triggerSingular_one": "{{count}} udløsning",
      "triggerPlural": "{{count}} udløsninger",
      "triggerPlural_one": "{{count}} udløsning",
      "itemSingular": "{{count}} matchende element",
      "itemSingular_one": "{{count}} matchende element",
      "itemPlural": "{{count}} matchende elementer",
      "itemPlural_one": "{{count}} matchende element",
      "itemForDaySingular": "{{count}} matchende element for denne dag",
      "itemForDaySingular_one": "{{count}} matchende element for denne dag",
      "itemForDayPlural": "{{count}} matchende elementer for denne dag",
      "itemForDayPlural_one": "{{count}} matchende element for denne dag",
      "noEvents": "Ingen hændelser"
    },
    "themes": {
      "light": "Lys",
      "dark": "Mørk",
      "system": "System"
    },
    "themeFamilies": {
      "current": "Nuværende tema",
      "blue": "Blå / Standard",
      "noir": "Noir",
      "red": "Rød",
      "gold": "Guld",
      "green": "Grøn",
      "pink": "Pink",
      "barebones": "Barebones"
    },
    "modes": {
      "disarmed": "Frakoblet",
      "armed_home": "Hjemme",
      "armed_away": "Ude",
      "armed_night": "Nat",
      "armed_vacation": "Ferie",
      "armed_custom_bypass": "Brugerdefineret omgåelse",
      "triggered": "Udløst",
      "pending": "Afventer",
      "arming": "Tilkobler"
    },
    "contexts": {
      "instant": "Øjeblikkelig",
      "triggered": "Udløst"
    },
    "results": {
      "success": "lykkedes",
      "failure": "mislykkedes",
      "blocked": "blokeret",
      "warn": "advarsel",
      "cancelled": "annulleret"
    },
    "actions": {
      "arm_home": "Tilkobl hjemme",
      "arm_away": "Tilkobl ude",
      "arm_night": "Tilkobl nat",
      "arm_vacation": "Tilkobl ferie",
      "arm_custom_bypass": "Tilkobl med brugerdefineret omgåelse",
      "disarm": "Frakobl",
      "set_pin": "Angiv PIN",
      "set_delays": "Angiv forsinkelser",
      "failed_pin": "Mislykket PIN",
      "locked_out": "Systemudelukkelse",
      "locked": "Afvist (system låst)",
      "command_pin_cancelled": "PIN-indtastning annulleret",
      "history_purge_recoverable": "Historik ryddet",
      "history_cleanup": "Oprydning af historik",
      "history_restore": "Historik gendannet",
      "history_recovery_deleted": "Gendannelsesøjebliksbillede slettet",
      "history_settings_update": "Historikindstillinger opdateret",
      "armed_with_open_sensors": "Tilkoblet med åbne sensorer",
      "entry_delay_started": "Indgangsforsinkelse startet",
      "configuration_updated": "Konfiguration opdateret",
      "configuration_auto_configured": "Sensor sat op automatisk",
      "configuration_created": "Konfigurationselement oprettet",
      "configuration_deleted": "Konfigurationselement slettet",
      "tag_run": "Tag brugt"
    },
    "timeline": {
      "filters": {
        "trigger": "Alarmudløsning",
        "trigger_event": "Udløst sensor",
        "sensor": "Sensorhændelse",
        "user": "Tilkobling / Frakobling",
        "system": "System"
      },
      "types": {
        "trigger": "Alarmudløsning",
        "trigger_event": "Udløst sensor",
        "sensor": "Sensorhændelse",
        "user": "Brugerhandling",
        "system": "Systemhændelse"
      },
      "openCalendar": "Åbn kalender",
      "calendar": "Kalender",
      "noMatchingEvents": "Ingen hændelser matcher de nuværende filtre.",
      "replay": "Afspil",
      "session": "Session",
      "details": {
        "mode": "Tilstand",
        "sensor": "Sensor",
        "events": "Hændelser",
        "closed": "Lukket",
        "zone": "Zone",
        "context": "Kontekst",
        "id": "ID",
        "type": "Type",
        "event": "Hændelse",
        "state": "Tilstand",
        "time": "Tidspunkt",
        "user": "Bruger",
        "action": "Handling",
        "result": "Resultat",
        "details": "Detaljer"
      }
    },
    "alarms": {
      "noTriggers": "Ingen alarmudløsninger registreret endnu.",
      "noSubEvents": "Ingen underhændelser registreret."
    },
    "sensors": {
      "noActivity": "Ingen sensoraktivitet registreret endnu."
    },
    "users": {
      "noActivity": "Ingen brugeraktivitet registreret endnu.",
      "correctPinLockout": "Korrekt PIN - udelukkelse håndhævet",
      "failedAttemptBefore": "{{count}} mislykket forsøg før korrekt kode",
      "failedAttemptBefore_one": "{{count}} mislykket forsøg før korrekt kode",
      "failedAttemptsBefore": "{{count}} mislykkede forsøg før korrekt kode",
      "failedAttemptsBefore_one": "{{count}} mislykket forsøg før korrekt kode",
      "timestamp": "Tidsstempel",
      "userId": "Bruger-ID",
      "details": "Detaljer",
      "pinEntered": "PIN indtastet",
      "digits": "{{count}} cifre",
      "digits_one": "{{count}} ciffer",
      "note": "Note",
      "validPinRejected": "Gyldig PIN afvist - systemudelukkelse aktiv",
      "unknown": "Ukendt",
      "pinFailures": "PIN-fejl",
      "episode": "episode {{number}}",
      "attemptSingular": "{{count}} forsøg",
      "attemptSingular_one": "{{count}} forsøg",
      "attemptPlural": "{{count}} forsøg",
      "attemptPlural_one": "{{count}} forsøg",
      "lockedDuration": "udelukket {{duration}}",
      "noLockout": "ingen udelukkelse",
      "failedAttempts": "Mislykkede forsøg",
      "systemLocked": "System låst",
      "duringLockout": "Under udelukkelse",
      "correctPin": "Korrekt PIN",
      "accessRejected": "Adgang afvist",
      "correctPinBadge": "KORREKT PIN"
    },
    "heatmap": {
      "noData": "Ingen sensordata tilgængelige til varmekortet.",
      "activeSensors": "Aktive sensorer",
      "events": "Hændelser",
      "anomalies": "Anomalier",
      "days": "{{count}} dage",
      "days_one": "{{count}} dag",
      "sensor": "Sensor",
      "eventSingular": "{{count}} hændelse",
      "eventSingular_one": "{{count}} hændelse",
      "eventPlural": "{{count}} hændelser",
      "eventPlural_one": "{{count}} hændelse",
      "noEvents": "ingen hændelser",
      "anomaly": "Anomali",
      "lastSeen": "Sidst set",
      "avgInterval": "Gns. interval",
      "samples": "Stikprøver",
      "pattern": "Mønster",
      "activeDays": "Aktive dage",
      "totalEvents": "Hændelser i alt",
      "stateBreakdown": "Fordeling af tilstande",
      "lessThanOneDay": "< 1 dag",
      "avgDays": "{{count}} dage",
      "avgDays_one": "{{count}} dag",
      "inRange": "{{count}} i intervallet",
      "inRange_one": "{{count}} i intervallet",
      "activeInRange": "Aktive i intervallet",
      "trackedAnalytics": "Sporet analyse",
      "hiddenRows": "Skjulte rækker",
      "showAllAnalytics": "Vis alle analyserækker",
      "showAllAnalyticsHelp": "Medtag sporede analyserækker, selv når sensoren ikke havde aktivitet i det valgte interval.",
      "hide": "Skjul",
      "hideFromHeatmap": "Skjul fra varmekort",
      "noActivityInRange": "Ingen sensorer havde aktivitet i det valgte interval på {{days}} dage. Brug Vis alle analyserækker til at gennemgå ældre sporede sensorer.",
      "status": {
        "current": "Nuværende",
        "inactive": "Inaktiv",
        "removed": "Fjernet",
        "history_only": "Kun historik",
        "analytics_only": "Kun analyse",
        "hidden": "Skjult"
      }
    },
    "calendar": {
      "previousMonth": "Forrige måned",
      "nextMonth": "Næste måned",
      "close": "Luk",
      "latest": "Seneste",
      "activeDaySingular": "{{count}} aktiv dag denne måned",
      "activeDaySingular_one": "{{count}} aktiv dag denne måned",
      "activeDayPlural": "{{count}} aktive dage denne måned",
      "activeDayPlural_one": "{{count}} aktiv dag denne måned",
      "noActivityThisMonth": "Ingen aktivitet denne måned",
      "jumpHere": "{{date}} - hop hertil",
      "weekdays": {
        "su": "Sø",
        "mo": "Ma",
        "tu": "Ti",
        "we": "On",
        "th": "To",
        "fr": "Fr",
        "sa": "Lø",
        "mon": "Man",
        "tue": "Tir",
        "wed": "Ons",
        "thu": "Tor",
        "fri": "Fre",
        "sat": "Lør",
        "sun": "Søn"
      }
    },
    "replay": {
      "title": "Afspilningstilstand",
      "stop": "Stop",
      "noEvents": "Ingen hændelser at afspille."
    },
    "printDialog": {
      "title": "Udskriv {{title}}",
      "description": "Vælg de dage og elementtyper, der skal medtages, før udskriftsvisningen genereres.",
      "allDays": "Alle dage",
      "latest7": "Seneste 7 dage",
      "latest30": "Seneste 30 dage",
      "clearDays": "Ryd dage",
      "allTypes": "Alle {{type}}",
      "clearTypes": "Ryd {{type}}",
      "daysHelp": "Beskær arkivet til netop de datoer, du vil have på papir.",
      "typesHelp": "Behold kun de rækkekategorier, der er vigtige for denne rapport.",
      "noFilters": "Denne fane har ikke ekstra udskriftsfiltre, så hele visningen udskrives.",
      "cancel": "Annullér",
      "print": "Udskriv",
      "defaultRecentNote": "Som standard de seneste 7 dage, så udskriftsvisningen holdes let. Skift til alle dage, når du har brug for hele arkivet.",
      "allRowsSummary": "Alle rækker fra den nuværende fane",
      "allDaysSummary": "alle dage",
      "allTypesSummary": "alle elementtyper",
      "unableToPrepare": "Udskriftsfiltre kunne ikke forberedes",
      "printFailed": "Udskrivning mislykkedes",
      "noDataForView": "Ingen data i denne visning.",
      "documentTitle": "Alarmhistorik - {{title}}",
      "eventLog": "Hændelseslog for RUBISE Home Alarm",
      "printed": "Udskrevet {{time}}",
      "rows": "Rækker: {{count}}",
      "rows_one": "Rækker: {{count}}",
      "footer": "Genereret af panelet Alarmhistorik i RUBISE Home Alarm."
    },
    "printDatasets": {
      "timeline": "Tidslinje",
      "alarms": "Alarmer",
      "sensors": "Sensorer",
      "users": "Brugere",
      "heatmap": "Varmekort ({{days}} dage)",
      "days": "Dage",
      "itemTypes": "Elementtyper",
      "timelineItemTypes": "Elementtyper i tidslinjen",
      "alarmItemTypes": "Elementtyper for alarmer",
      "sensorEventTypes": "Hændelsestyper for sensorer",
      "userActionTypes": "Handlingstyper for brugere",
      "daysColumns": "Dage / kolonner",
      "sensorStatus": "Sensorstatus",
      "triggerSummary": "Oversigt over udløsninger",
      "anomalySensors": "Sensorer med anomali",
      "activeSensors": "Aktive sensorer",
      "idleSensors": "Ledige sensorer",
      "statusAnomaly": "Anomali",
      "statusActive": "Aktiv",
      "statusIdle": "Ledig"
    },
    "csv": {
      "ts": "Tidsstempel",
      "type": "Type",
      "title": "Titel",
      "start": "Start",
      "mode": "Tilstand",
      "initialSensor": "Første sensor",
      "eventTs": "Tidsstempel for hændelse",
      "eventSensor": "Sensor for hændelse",
      "zone": "Zone",
      "context": "Kontekst",
      "day": "Dag",
      "sensorId": "Sensor-ID",
      "sensorName": "Sensornavn",
      "sensorType": "Sensortype",
      "event": "Hændelse",
      "state": "Tilstand",
      "userId": "Bruger-ID",
      "userName": "Brugernavn",
      "action": "Handling",
      "result": "Resultat",
      "details": "Detaljer",
      "time": "Tidspunkt",
      "sensor": "Sensor",
      "id": "ID",
      "total": "I alt",
      "lastSeen": "Sidst set",
      "status": "Status"
    },
    "maintenance": {
      "title": "Vedligeholdelse af historik",
      "description": "Ryd op i gammel aktivitet, administrér opbevaring, og gendan nylige vedligeholdelsesændringer. Tidslinjen er stadig den primære historikvisning.",
      "adminPin": "Administrator-PIN",
      "retention": {
        "title": "Opbevaringspolitik",
        "description": "Vælg, hvor længe RUBISE beholder synlig historik og gendannelsesøjebliksbilleder. Opbevaringen er låst til 30 dage eller mere, bortset fra at sikkerhedshændelser kan beholdes for evigt med -1.",
        "security": "Dage for opbevaring af sikkerhedshændelser",
        "foreverHint": "Brug -1 for at beholde sikkerhedshændelser for evigt. Enhver anden værdi holdes på 30 dage eller mere.",
        "sensorActivity": "Dage for opbevaring af sensoraktivitet",
        "heatmap": "Dage for opbevaring af varmekortanalyse",
        "recovery": "Dage for genoprettelig rydning",
        "minimumHelp": "Mindst 30 dage.",
        "recoveryHelp": "Mindst 30 dage. Gendannelsesøjebliksbilleder udløber efter denne opbevaringspolitik og slettes ikke manuelt her.",
        "flushInterval": "Gem historik hvert (sekunder)",
        "flushIntervalHelp": "2-60 sekunder; standard 10. Et strømsvigt kan miste ikke-gemt informativ historik. Sikkerhedstællere og kvitteringer gemmes med det samme.",
        "mergeInterval": "Flet historik hvert (minutter)",
        "mergeIntervalHelp": "1-1440 minutter; standard 15. Journalgemning fortsætter under sammenfletning.",
        "rfLearningHelp": "Disse intervaller gælder også RF-indlæring. Opbevaring af historik sletter ikke RF-træningsdata."
      },
      "counts": {
        "visibleEvents": "Synlige hændelser",
        "alarmTriggers": "Alarmudløsninger",
        "sensorActivity": "Sensoraktivitet",
        "sensorProfiles": "Sensorprofiler",
        "visible_events": "Synlige hændelser",
        "activity_days": "Aktivitetsdage",
        "activity_events": "Aktivitetshændelser",
        "user_activity_days": "Brugeraktivitetsdage",
        "user_events": "Brugerhændelser",
        "alarm_triggers": "Alarmudløsninger",
        "alarm_trigger_events": "Udløserhændelser",
        "sensor_stats": "Sensorprofiler",
        "activity_sessions": "Aktivitetssessioner",
        "heatmap_analytics": "Varmekortanalyse",
        "security_events": "Sikkerhedshændelser",
        "internalDiagnostics": "Intern diagnostik"
      },
      "scopes": {
        "sensorActivity": "Sensoraktivitet",
        "sensorActivityHelp": "Fjerner gamle rækker med sensoraktivitet fra Tidslinje og Sensorer.",
        "heatmapAnalytics": "Varmekortanalyse",
        "heatmapAnalyticsHelp": "Fjerner gammel sensorprofilanalyse fra Varmekortet.",
        "securityEvents": "Sikkerhedshændelser",
        "securityEventsHelp": "Omfatter alarmudløsninger og revisionsrækker for bruger/administrator. Brug kun til bevidst vedligeholdelse."
      },
      "cleanup": {
        "title": "Oprydningsassistent",
        "description": "Forhåndsvis gamle poster før oprydning. Der oprettes et gendannelsesøjebliksbillede, før noget fjernes.",
        "olderThan": "Fjern poster ældre end dage",
        "securityWarning": "Sikkerhedshistorik er følsom over for revision. Medtag den kun, når du bevidst vil rydde op i gamle alarm- og brugerposter.",
        "confirmSecurity": "Jeg forstår, at denne oprydning omfatter sikkerhedshændelser.",
        "olderThanHelp": "Mindst 14 dage. Forhåndsvis først for at bekræfte præcis, hvad der fjernes.",
        "fullWarning": "Denne oprydning ville fjerne al nuværende synlig Historik. Brug kun dette, når du bevidst vil have en oprydning, der ligner en rydning.",
        "confirmFull": "Jeg forstår, at denne oprydning fjerner al nuværende synlig Historik."
      },
      "purge": {
        "title": "Genoprettelig rydning",
        "description": "Ryd synlig Historik med det samme, mens et gendannelsesøjebliksbillede bevares i det konfigurerede gendannelsesvindue.",
        "warning": "Dette skjuler straks de nuværende data i panelet Historik. Et gendannelsesøjebliksbillede opbevares midlertidigt, så du kan gendanne det fra denne fane.",
        "confirm": "Jeg forstår, at dette rydder synlig Historik nu.",
        "confirmHelp": "Gendannelsesøjebliksbilledet forbliver tilgængeligt, indtil opbevaringspolitikken lader det udløbe.",
        "quotaTitle": "Månedlig grænse for rydning",
        "quotaHelp": "{{remaining}} af {{limit}} genoprettelige rydninger er tilbage for {{month}}.",
        "quotaBlocked": "Den månedlige grænse for genoprettelige rydninger er nået. Nye rydningsøjebliksbilleder er blokeret indtil næste måned."
      },
      "preview": {
        "title": "Forhåndsvisning",
        "cutoff": "{{total}} element(er) ville blive berørt for poster ældre end {{days}} dage.",
        "total": "{{total}} element(er) ville blive berørt."
      },
      "recovery": {
        "title": "Gendannelsesøjebliksbilleder",
        "description": "Øjebliksbilleder oprettes før genoprettelig rydning eller oprydning og udløber automatisk.",
        "snapshotTitle": "Øjebliksbillede {{id}}",
        "created": "Oprettet {{time}}",
        "expires": "Udløber {{time}}",
        "empty": "Ingen gendannelsesøjebliksbilleder er tilgængelige.",
        "additiveHelp": "Gendannelse er additiv: den fletter gendannede rækker tilbage i den nuværende Historik uden at erstatte nyere poster.",
        "retentionManagedHelp": "Øjebliksbilleder fjernes kun af opbevaringspolitikken, ikke fra denne vedligeholdelsesbrugerflade."
      },
      "actions": {
        "saveSettings": "Gem opbevaringsindstillinger",
        "previewCleanup": "Forhåndsvis oprydning",
        "runCleanup": "Kør oprydning",
        "previewPurge": "Forhåndsvis rydning",
        "purgeVisible": "Ryd synlig historik",
        "restoreMerge": "Gendan med sammenfletning",
        "restoreReplace": "Gendan med erstatning",
        "deleteSnapshot": "Slet øjebliksbillede",
        "restoreSnapshot": "Gendan øjebliksbillede"
      },
      "messages": {
        "settingsSaved": "Historikindstillinger gemt.",
        "purgeComplete": "Synlig historik blev ryddet, og gendannelse er tilgængelig.",
        "cleanupComplete": "Oprydning af historik gennemført.",
        "restoreComplete": "Gendannelsesøjebliksbillede gendannet.",
        "snapshotDeleted": "Gendannelsesøjebliksbillede slettet.",
        "heatmapSensorUnhidden": "Varmekortrække gendannet."
      },
      "errors": {
        "noHass": "Home Assistant API er ikke klar.",
        "loadFailed": "Vedligeholdelsesdata for historik kunne ikke indlæses.",
        "saveFailed": "Historikindstillinger kunne ikke gemmes.",
        "previewFailed": "Vedligeholdelseshandlingen kunne ikke forhåndsvises.",
        "purgeFailed": "Synlig historik kunne ikke ryddes.",
        "cleanupFailed": "Oprydningen kunne ikke køres.",
        "restoreFailed": "Gendannelsesøjebliksbilledet kunne ikke gendannes.",
        "deleteFailed": "Gendannelsesøjebliksbilledet kunne ikke slettes.",
        "heatmapDisplayFailed": "Visningsindstillingerne for varmekortet kunne ikke opdateres."
      },
      "adminPinAction": "Administrator-PIN til beskyttede handlinger",
      "adminPinActionHelp": "Påkrævet for at gemme indstillinger, køre oprydning, rydde synlig historik eller gendanne øjebliksbilleder. Forhåndsvisninger kræver ikke en PIN.",
      "pinRequired": "Indtast en administrator-PIN for at køre denne beskyttede handling.",
      "heatmapDisplay": {
        "title": "Visning af varmekort",
        "description": "Administrér, hvilke analyserækker der vises i Varmekortet, uden at slette historik eller sensoranalyse.",
        "explanation": "Varmekortet viser nu som standard sensorer med aktivitet i det valgte interval. Skjulte rækker er kun skjult fra visningen; alarmhistorik og varmekortanalyse forbliver tilgængelig, indtil opbevaringsoprydningen fjerner dem.",
        "analyticsRetentionHelp": "Opbevaring af varmekortanalyse styres af opbevaringspolitikken ovenfor og er uafhængig af varmekortets visningsinterval på 7/14/30 dage.",
        "hiddenTitle": "Skjulte varmekortrækker",
        "hiddenEmpty": "Ingen varmekortrækker er skjult.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Vis igen"
      }
    },
    "appearancePreview": {
      "alarm": "Alarmudløsning",
      "sensor": "Sensoraktivitet",
      "user": "Brugerhandling",
      "title": "Forhåndsvisning af udseende"
    },
    "eventColorModes": {
      "themed": "Match valgt tema",
      "semantic": "Behold kategorifarver"
    },
    "appearance": "Udseende",
    "themeFamily": "Farvetema",
    "navigation": "Historikvisning",
    "eventColors": "Hændelsesfarver",
    "search": "Søg i historik",
    "colorMode": "Lys og mørk tilstand",
    "appearanceDescriptions": {
      "semantic": "Bevarer tydelige farver til alarm, sensor og bruger, så hændelseskategorier straks kan genkendes.",
      "themed": "Bruger det valgte farvetema til hændelsesaccenter og bevarer samtidig etiketter, ikon og tilgængelig tekst.",
      "family": "Ændrer panelets flader, kanter, accenter, diagrammer og valgte kontroller uden at ændre hændelsernes betydning."
    },
    "searchPlaceholder": "Søg i navne, handlinger, sensorer, tilstande og resultater"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 Alarm udløst",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm tilkoblet",
      "message": "Tilstand: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm tilkoblet",
      "message": "{{user_name}} tilkoblede alarmen · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm frakoblet",
      "message": "Systemet er frakoblet"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm frakoblet",
      "message": "{{user_name}} frakoblede alarmen"
    },
    "failed_pin": {
      "title": "⚠️ Mislykket PIN-forsøg",
      "message": "Mulig uautoriseret adgang"
    },
    "locked_out": {
      "title": "🔒 System låst",
      "message": "For mange forsøg. Låst i {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "SOS- / Tvangsadvarsel",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensor tavs",
      "message": "{{sensor}} inaktiv i {{days}} dage"
    },
    "sensor_alert": {
      "title": "⚠️ Sensoradvarsel",
      "message": "{{sensor}} registrerede aktivitet"
    },
    "sensor_alert_open": {
      "title": "⚠️ Sensoradvarsel",
      "message": "{{sensor_name}} blev åbnet"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Sensoradvarsel",
      "message": "{{sensor_name}} registrerede bevægelse"
    },
    "sensor_alert_water": {
      "title": "⚠️ Sensoradvarsel",
      "message": "{{sensor_name}} registrerede vand"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Sensoradvarsel",
      "message": "{{sensor_name}} registrerede røg"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Sensoradvarsel",
      "message": "{{sensor_name}} registrerede gas"
    },
    "sensor_alert_test": {
      "title": "🧪 Testadvarsel",
      "message": "Test af {{rule_name}}. Alarmen blev ikke udløst."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm stadig aktiv",
      "message": "Alarmen har været aktiv i {{duration_text}}."
    },
    "alarm_escalation": {
      "title": "Alarmeskalering",
      "message": "Alarmen er stadig aktiv efter {{duration_text}}."
    },
    "sos_escalation": {
      "title": "SOS-eskalering",
      "message": "En SOS- / Tvangshændelse er stadig aktiv efter {{duration_text}}."
    },
    "duress_escalation": {
      "title": "SOS-eskalering",
      "message": "En SOS- / Tvangshændelse er stadig aktiv efter {{duration_text}}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm udløst",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS-nødsituation aktiv",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS-nødsituation aktiv",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Frakobling accepteret",
      "message": "Alarmen blev frakoblet fra underretningshandlingen."
    },
    "alarm_action_disarm_rejected": {
      "title": "Frakobling afvist",
      "message": "Alarmen kunne ikke frakobles fra underretningshandlingen."
    },
    "sos_action_clear_accepted": {
      "title": "SOS afsluttet",
      "message": "SOS-hændelsen blev afsluttet."
    },
    "sos_action_clear_rejected": {
      "title": "Afslutning af SOS afvist",
      "message": "SOS-hændelsen kunne ikke afsluttes."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS kvitteret",
      "message": "SOS-hændelsen blev kvitteret. Afslut den, når nødsituationen er løst."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Kvittering af SOS afvist",
      "message": "SOS-hændelsen kunne ikke kvitteres."
    },
    "notification_action_expired": {
      "title": "Handling udløbet",
      "message": "Denne underretningshandling uden PIN er udløbet. Åbn RUBISE Home Alarm for den aktuelle status."
    },
    "notification_action_no_longer_applies": {
      "title": "Handlingen gælder ikke længere",
      "message": "Denne underretningshandling passer ikke længere til den nuværende alarm- eller hændelsestilstand."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm stadig udløst",
      "message": "Alarmen har været udløst i {{duration_text}}. Seneste sensor: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm stadig udløst",
      "message": "Alarmen har været udløst i {{duration_text}}. Seneste sensor: {{sensor}}."
    },
    "sos_still_active_reminder": {
      "title": "SOS-hændelse stadig aktiv",
      "message": "Hændelse {{incident_id}} har været aktiv i {{duration_text}}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS-hændelse stadig aktiv",
      "message": "Hændelse {{incident_id}} har været aktiv i {{duration_text}}."
    },
    "duress_still_active_reminder": {
      "title": "SOS-hændelse stadig aktiv",
      "message": "Hændelse {{incident_id}} har været aktiv i {{duration_text}}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS-hændelse stadig aktiv",
      "message": "Hændelse {{incident_id}} har været aktiv i {{duration_text}}."
    },
    "entry_delay_started": {
      "title": "Indgangsforsinkelse startet",
      "message": "{{sensor_name}} blev åbnet, mens {{alarm_state_label}}. Frakobl inden for {{remaining_text}} for at forhindre alarmen."
    },
    "entry_delay_started_actionable": {
      "title": "Indgangsforsinkelse startet",
      "message": "{{sensor_name}} blev åbnet, mens {{alarm_state_label}}. Frakobl inden for {{remaining_text}} for at forhindre alarmen."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Indgangsforsinkelse frakoblet",
      "message": "Advarslen om indgangsforsinkelse blev frakoblet."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Frakobling under indgangsforsinkelse afvist",
      "message": "Advarslen om indgangsforsinkelse kunne ikke frakobles fra underretningshandlingen."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Hurtigtilkobling tilgængelig",
      "message": "{{departure_entity_name}} forlod hjemmet. Tryk for at tilkoble alarmen i {{mode_label}}."
    },
    "smart_arm_confirmation": {
      "title": "Tilkoble alarmen?",
      "message": "{{rule_name}} beder om at tilkoble alarmen i {{mode_label}}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm tilkoblet {{mode_label}}",
      "message": "Alarm tilkoblet ved telefonafgang kl. {{time}}, efter at {{departure_subjects}} forlod hjemmet."
    },
    "phone_departure_arm_blocked": {
      "title": "Anmodning om tilkobling ikke anvendt",
      "message": "Alarmen er allerede tilkoblet i {{current_mode}}. Frakobl og tilkobl igen for at ændre tilstand."
    },
    "phone_departure_arm_failed": {
      "title": "Tilkobling ved afgang mislykkedes",
      "message": "{{mode_label}} kunne ikke anmodes efter afgang. Årsag: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "Tilkobling ved afgang sprunget over",
      "message": "{{profile_name}} anmodede ikke om tilkobling. Årsag: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Anmodning om tilkobling ikke anvendt",
      "message": "Alarmen er allerede tilkoblet i {{current_mode}}. Frakobl og tilkobl igen for at ændre tilstand."
    },
    "sensor_battery_low": {
      "title": "🪫 Lavt batteri",
      "message": "Batteriet i {{sensor}} er lavt"
    },
    "sensor_offline": {
      "title": "📴 Sensor offline",
      "message": "{{sensor}} holdt op med at rapportere"
    },
    "sensor_tamper": {
      "title": "⚠️ Sensorsabotage",
      "message": "{{sensor}} rapporterer sabotage"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirene dæmpet",
      "message": "Sirenen blev dæmpet. Alarmen er stadig udløst."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirenen blev ikke dæmpet",
      "message": "Sirenen kunne ikke dæmpes fra underretningshandlingen."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Tilkoblet med åbne sensorer",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Kortstørrelse",
        "description": "Skalér alarmkortet i Oversigt til dashboards, tablets eller vægpaneler.",
        "custom": "Brugerdefineret størrelse",
        "percent": "{{value}} %"
      },
      "sos": {
        "title": "Visning af SOS / Tvang",
        "description": "Styr, hvordan Smart alarmkort viser aktive nødhændelser. Stille tvang forbliver skjult, medmindre det udtrykkeligt er aktiveret.",
        "showSosIncidents": {
          "label": "Vis SOS-hændelser",
          "description": "Vis synlige SOS- eller højlydte panikhændelser på kortet."
        },
        "showDuressIncidents": {
          "label": "Vis tvangshændelser",
          "description": "Vis stille tvangshændelser på dette kort. Lad den stå slået fra til delte eller offentlige dashboards."
        },
        "showButton": {
          "label": "Vis synlig SOS-knap",
          "description": "Tilføjer en SOS-knap, der skal holdes inde for at bekræfte. Den er slået fra som standard for at undgå utilsigtede panikhandlinger."
        },
        "holdSeconds": {
          "label": "Holdetid for SOS-knap",
          "description": "Hvor længe den synlige SOS-knap skal holdes inde, før bekræftelsen vises."
        },
        "showAcknowledge": {
          "label": "Vis handlingen Kvittér",
          "description": "Lad kortet kvittere aktive hændelser, når backend-politikken tillader det."
        },
        "showClear": {
          "label": "Vis handlingen Afslut",
          "description": "Lad kortet afslutte aktive hændelser, når backend-politikken tillader det."
        }
      }
    },
    "editor": {
      "size": "Kortstørrelse",
      "custom": "Brugerdefineret",
      "customSize": "Brugerdefineret størrelse",
      "theme": "Tema",
      "matchThemeElements": "Tilpas kontrolelementer til temaet",
      "themeGlow": "Temaglød",
      "everyday": "Dagligt",
      "appearance": "Udseende",
      "changed": "Ændret",
      "showHeaderIcon": "Vis topikon",
      "pinTakeoverEnabled": "PIN-bekræftelsesskærm",
      "pinTakeoverTimeout": "Timeout for PIN-bekræftelse",
      "keypadButtonSize": "Størrelse på tastaturknapper",
      "keypadDensity": "Tastaturafstand",
      "advancedKeypad": "Tastaturindstillinger",
      "keypadMode": "Tastaturadfærd",
      "activeSensorLimit": "Viste aktive sensorer",
      "recentActivityLimit": "Vist seneste aktivitet",
      "general": "Generelt",
      "entity": "Entitet",
      "name": "Navn",
      "content": "Indhold",
      "keypadPin": "Tastatur og PIN",
      "feedback": "Feedback"
    },
    "keypad": {
      "size": {
        "auto": "Auto",
        "small": "Lille",
        "medium": "Mellem",
        "large": "Stor",
        "xl": "Ekstra stor",
        "custom": "Brugerdefineret"
      },
      "density": {
        "compact": "Kompakt",
        "balanced": "Afbalanceret",
        "comfortable": "Komfortabel"
      }
    },
    "takeover": {
      "title": "Bekræft kommando",
      "prompt": "Indtast en gyldig PIN for at bekræfte {{action}}.",
      "cancel": "Annuller",
      "ok": "OK",
      "timeout": "Annulleres om {{seconds}} s",
      "accepted": "Kommando accepteret",
      "cancelled": "PIN-indtastning annulleret",
      "expired": "PIN-indtastningen fik timeout",
      "invalidPin": "Ugyldig PIN",
      "lockedOut": "Udelukket",
      "commandRejected": "Kommando afvist"
    },
    "layouts": {
      "monitorLabel": "Sensormonitor",
      "recentCount": "{{count}} seneste",
      "recentCount_one": "{{count}} seneste"
    },
    "sos": {
      "title": "SOS-hændelse aktiv",
      "duressTitle": "Nødhændelse aktiv",
      "active": "Aktiv",
      "acknowledged": "Kvitteret",
      "activeFor": "aktiv i {{time}}",
      "source": "Kilde: {{source}}",
      "acknowledge": "Kvittér",
      "acknowledgeWithPin": "Kvittér med PIN",
      "clear": "Afslut",
      "clearWithPin": "Afslut med PIN",
      "acknowledgeCommand": "Kvittér SOS-hændelse",
      "clearCommand": "Afslut SOS-hændelse",
      "noActiveIncident": "Ingen aktiv SOS-hændelse",
      "button": "SOS",
      "buttonAria": "Hold nede for at starte SOS-nødsituation",
      "buttonHold": "Hold i {{seconds}} s",
      "behaviors": {
        "silent_duress": "Stille tvang",
        "silent_disarm": "Stille tvang",
        "loud_panic": "Højlydt panik",
        "incident_only": "Kun hændelse",
        "trigger_alarm": "Udløs alarm",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "Seneste aktivitet:",
      "lastActivityShortLabel": "Seneste:"
    },
    "more": {
      "showAll": "Vis alle",
      "back": "Tilbage",
      "close": "Luk",
      "recentActivityTitle": "Seneste aktivitet",
      "activeSensorsTitle": "Aktive sensorer",
      "count": "{{count}} elementer",
      "count_one": "{{count}} element"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "Aktivitetstidspunkt",
        "elapsed": "Hvor længe siden",
        "clock": "Klokkeslæt",
        "both": "Begge"
      },
      "moreViewMode": {
        "label": "Visning af flere detaljer",
        "takeover": "Kortskærm",
        "dialog": "Popup"
      },
      "iconUrl": {
        "label": "Brugerdefineret ikon-URL",
        "description": "Valgfri billed-URL. Hvis den ikke er tilgængelig, bruges RUBISE-emblemet."
      },
      "hiddenAction": {
        "title": "Skjult handling",
        "enabled": "Aktivér skjult handling",
        "description": "Valgfri skjult bevægelse til nød-/SOS-handlinger uden at vise en synlig SOS-knap.",
        "gesture": "Bevægelse",
        "gestures": {
          "disabled": "Deaktiveret",
          "cornerTopLeft": "Hold øverste venstre hjørne",
          "cornerTopRight": "Hold øverste højre hjørne",
          "cornerBottomLeft": "Hold nederste venstre hjørne",
          "cornerBottomRight": "Hold nederste højre hjørne",
          "holdDisarm": "Hold Frakobl",
          "holdPinButton": "Hold tastaturknap"
        },
        "holdSeconds": "Holdetid",
        "pinButton": "Tastaturknap",
        "confirm": "Kræv bekræftelse",
        "disarmWarning": "Hvis Frakobl åbner PIN-bekræftelse, så konfigurer en tastaturknap-bevægelse som sikkerhedskopi."
      }
    },
    "hiddenAction": {
      "ready": "Handling klar",
      "confirm": "Bekræft",
      "cancel": "Annuller",
      "sent": "Handling sendt",
      "failed": "Handlingen mislykkedes",
      "prompt": "Bekræft denne handling, eller annuller."
    },
    "credentialAuth": {
      "ready": "{{user}} er godkendt",
      "nextAction": "Den næste tilladte tilkobling eller frakobling bruger denne legitimationsoplysning."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Smart RUBISE Home Alarm-kort",
      "description": "Registrer RUBISE-kortressourcen, og genstart eller genindlæs derefter Home Assistant, før du føjer kortet til dit dashboard.",
      "resource": {
        "title": "Kortressource",
        "register": "Registrer ressource til Smart kort",
        "check": "Kontrollér ressource",
        "installed": "Installeret",
        "missing": "Mangler",
        "reloadRequired": "Registreret",
        "manualRequired": "Manuel opsætning påkrævet",
        "unknown": "Ukendt",
        "registered": "Registreret",
        "refreshNotice": "Ressourcen er registreret. Genstart eller genindlæs Home Assistant, før du føjer RUBISE-kortet til dashboardeditoren.",
        "reloadNotice": "Genstart eller genindlæs Home Assistant, før du føjer RUBISE-kortet til dashboardeditoren.",
        "refreshHelp": "Hvis kortet ikke vises i kortvælgeren, så genstart eller genindlæs Home Assistant, og åbn derefter dashboardeditoren igen.",
        "refreshButton": "Genindlæs Home Assistant",
        "refreshConfirm": "Genindlæse Home Assistant nu? Ikke-gemte ændringer i dashboardet kan gå tabt."
      },
      "suggestions": {
        "title": "Forslag til opsætning",
        "expert": {
          "title": "Ekspert",
          "description": "Registrer kortressourcen, og føj derefter kortet manuelt til et vilkårligt dashboard."
        },
        "recommended": {
          "title": "Anbefalet",
          "description": "Brug RUBISE-smartkortet som dit primære alarmkort. Føj det manuelt til Oversigt, efter du har registreret ressourcen. Du kan selv fjerne eller skjule Home Assistants standardalarmkort, hvis du kun vil have ét synligt kort."
        },
        "compatibility": {
          "title": "Kompatibilitet",
          "description": "Brug begge kort. Lad Home Assistants standardalarmkort være synligt, og føj RUBISE-smartkortet ved siden af."
        }
      },
      "manual": {
        "title": "Manuel kortopsætning",
        "subtitle": "Ressource-URL og eksempel på YAML til avanceret/manuel opsætning.",
        "resourceUrl": "Ressource-URL",
        "resourceType": "Ressourcetype",
        "module": "JavaScript-modul",
        "cardYaml": "Kort-YAML",
        "copyResource": "Kopiér ressource-URL",
        "copyYaml": "Kopiér kort-YAML",
        "copied": "Kopieret"
      }
    },
    "header": {
      "title": "Alarmkort",
      "description": "Registrer RUBISE-kortressourcen, genstart eller genindlæs Home Assistant, og føj derefter hvert RUBISE-kort til og konfigurer det i dashboardets kortredigering.",
      "guidance": "Hvert dashboardkort kan have sit eget layout, sin egen størrelse, sit eget tema, sin egen tastaturadfærd og sin egen sensorvisning. Indstillinger pr. kort har forrang."
    }
  },
  "notificationsHelp": {
    "tab": "Hjælp",
    "copy": "Kopiér",
    "sections": {
      "rules": "Regler",
      "groups": "Grupper",
      "general": "Generelt",
      "devices": "Enheder",
      "escalation": "Eskalering",
      "quickSetup": "Komplet opsætning",
      "testing": "Testtjekliste",
      "troubleshooting": "Fejlfinding",
      "history": "Underretningshistorik",
      "security": "Privatliv og sikkerhed",
      "overview": "Sådan fungerer underretninger",
      "actionable": "Underretninger med handlinger",
      "reminders": "Påmindelser ved fortsat udløsning",
      "editor": "Meddelelseseditor",
      "transports": "Måltyper og kompatibilitet"
    },
    "copied": "Kopieret",
    "historyResults": {
      "failed": {
        "title": "Mislykkedes",
        "description": "RUBISE forsøgte anmodningen, men den mislykkedes eller fik timeout. Forklaringen er renset."
      },
      "skipped": {
        "title": "Sprunget over",
        "description": "RUBISE indsendte bevidst ikke denne destination, fordi den var deaktiveret, tom, filtreret, dedupliceret eller erstattet."
      },
      "accepted": {
        "title": "Accepteret",
        "description": "Home Assistant gennemførte notify-tjenestekaldet. Dette beviser ikke visning på telefonen eller at et menneske har læst den."
      },
      "interrupted": {
        "title": "Afbrudt",
        "description": "RUBISE blev genstartet eller genindlæst, før resultatet var kendt."
      },
      "pending": {
        "description": "Anmodningen er startet, men har endnu intet endeligt tjenesteresultat.",
        "title": "Afventer"
      }
    },
    "content": {
      "escalationEventTitle": "Home Assistant-hændelse",
      "placeholderTitle": "Pladsholdere",
      "groupsPurposeTitle": "Hvorfor bruge grupper",
      "timerModeTitle": "Timerpåmindelse",
      "alarmEscalationTitle": "Alarmeskalering",
      "severityTitle": "Adfærd efter alvorlighed",
      "escalationTargetsTitle": "Yderligere mål",
      "actionableOptionalTitle": "Valgfrit af design",
      "compatibilityTitle": "Kompatibilitetstilstand",
      "languageTemplatesTitle": "Sprogskabeloner",
      "rulesPurposeTitle": "Regler for hændelsesrouting",
      "generalEnableTitle": "Aktivér underretninger",
      "groupResolutionTitle": "Udvidelse pr. enhed",
      "activityGatedTitle": "Kræv ny aktivitet",
      "replaceIncidentTitle": "Erstat pr. hændelse",
      "deviceLanguageTitle": "Underretningssprog",
      "platformTitle": "Platformfunktioner",
      "sosActionsTitle": "Handlinger for SOS-hændelser",
      "currentRegistryTitle": "Nuværende hændelsesregister",
      "noPinActionsTitle": "Handlinger uden PIN",
      "validationTitle": "Forhåndsvisning og validering",
      "historyRetentionTitle": "Opbevaring og rydning",
      "generalShortcutsTitle": "Konfigurationsgenveje",
      "writingTitle": "At skrive nyttige meddelelser",
      "emptyGroupTitle": "Tomme eller deaktiverede grupper",
      "reminderRepeatTitle": "Gentagelse og maksimalt antal",
      "defaultModeTitle": "Standardtilstand for underretninger",
      "deliveryOrderTitle": "Rækkefølge for afgørelse af adfærd",
      "deviceTemplatesTitle": "Enhedsspecifikke skabeloner",
      "sharedEngineTitle": "Én fælles leveringsmotor",
      "volumeOverrideTitle": "Lydstyrke og tilsidesættelse på enheden",
      "reminderEscalationTitle": "Påmindelse versus eskalering",
      "sosEscalationTitle": "SOS- og Tvangseskalering",
      "editorDeliveryTitle": "Tilsidesættelse af leveringsadfærd",
      "historyGroupsTitle": "Grupper og afgjorte enheder",
      "historyDismissedTitle": "Hændelser om modtaget og ryddet",
      "historyPrivacyTitle": "Forhåndsvisning af meddelelser og privatliv",
      "earlyActivityTitle": "Aktivitet før intervallet",
      "disarmActionTitle": "Frakobling og PIN-verifikation",
      "receiptTitle": "Politik for Companion-kvittering",
      "ruleTemplateDifferenceTitle": "Routingregler versus skabeloner",
      "durableActionsTitle": "Varige PIN-beskyttede handlinger",
      "deliveryKeysTitle": "Tilgængelige nøgler for leveringsadfærd",
      "ruleTargetsTitle": "Mål og beskyttelse mod dubletter",
      "deviceIdentityTitle": "Målidentitet og transport",
      "editorReceiptTitle": "Tilsidesættelse af kvitteringspolitik",
      "groupHistoryTitle": "Historik efter konfigurationsændringer",
      "receiptKeysTitle": "Tilgængelige nøgler for kvitteringspolitik",
      "historyReceiptsTitle": "Accept af tjeneste versus kvittering",
      "deviceLanguageBody": "Hver enhed kan modtage sit eget sprog uafhængigt af panelets sprog.",
      "compatibilityBody": "Send livscyklusmeddelelser hver for sig til enheder med begrænset understøttelse af erstatning.",
      "groupsPurposeBody": "Grupper giver genbrugelige modtagersæt såsom administratorer eller nødkontakter.",
      "historyGroupsBody": "En afsendelse til en gruppe opretter én post pr. afgjort enhed og bevarer den oprindelige rute.",
      "escalationTargetsBody": "Eskaleringsmål kontaktes efter forsinkelsen og erstatter ikke de umiddelbare hændelsesmål.",
      "openRubiseBody": "Åbn RUBISE navigerer til det relevante panel. Det ændrer ikke selv alarm- eller hændelsestilstand.",
      "activityGatedBody": "En påmindelse sendes kun efter kvalificerende ny sensoraktivitet, mens alarmen forbliver udløst.",
      "ruleSeverityBody": "Alvorlighed påvirker enhedens adfærd, medmindre der findes en mere specifik tilsidesættelse for hændelsen eller i Meddelelseseditor.",
      "actionableOptionalBody": "En underretning kan forblive informativ. Aktivér kun handlinger, hvor fjernstyring er hensigtsmæssig.",
      "templateFallbackDiagram": "tilsidesættelse for enhed\n  -> tilsidesættelse af hændelse for sprog\n  -> grundskabelon for hændelse\n  -> sikker indbygget reserve",
      "escalationEventBody": "En valgfri hændelse lader avancerede automatiseringer reagere. Brug et stabilt navn, og undgå hemmeligheder i payloads.",
      "sosActionsBody": "Handlinger til at kvittere eller afslutte SOS bruger politikken for hændelseskontrol og den konfigurerede godkendelsesvej.",
      "clearReplaceBody": "Ryd den tidligere visning, før det nyere trin sendes, uden at ugyldiggøre varige handlinger eller historik.",
      "deviceTemplatesBody": "En tilsidesættelse for enhed kan specialisere ét slutpunkt. Hold tilsidesættelser sjældne, så den fælles formulering forbliver vedligeholdelig.",
      "ruleTemplateDifferenceBody": "Regler afgør, hvem der modtager en hændelse. Meddelelseseditor afgør, hvad de ser, og kan tilsidesætte leveringsadfærd.",
      "rulesPurposeBody": "Regler afgør, hvilke enheder eller grupper der modtager hver struktureret hændelse. De matcher ikke gengivne meddelelsestitler.",
      "disarmActionBody": "PIN-beskyttet Frakobl åbner det sikre RUBISE-forløb. PIN-koder gemmes aldrig i skabeloner eller Underretningshistorik.",
      "validationBody": "Forhåndsvis hvert sprog, og test den tilsigtede enhed, lange navne, handlingsetiketter, alvorlighed, adfærd og kvitteringer.",
      "historyRetentionBody": "Rydning fjerner kun poster om levering af underretninger, ikke Alarmhistorik, SOS-historik, konfiguration eller hændelser.",
      "noPinActionsBody": "Handlinger uden PIN kræver udtrykkelig konfiguration og begrænset omfang; de må ikke blive genbrugelige permanente kontroller.",
      "replaceIncidentBody": "Et højere livscyklustrin kan visuelt erstatte et tidligere trin. Alarm udløst skal forblive nyere end Indgangsforsinkelse.",
      "escalationSafety": "Eskalering kan underrette yderligere personer eller afsløre SOS-tilstand. Test forsinkelser, grænser for gentagelser, modtagere og lyttere.",
      "historyDismissedBody": "Understøttede tidsstempler for modtaget og ryddet er bevis for interaktion på enheden. Ryddet kan betyde afvisning eller erstatning.",
      "groupHistoryBody": "Historik beholder sikre øjebliksbilleder af destinations- og gruppenavne i sit opbevaringsvindue uden at beholde tjenestelegitimationsoplysninger.",
      "placeholderBody": "Brug kun pladsholdere, der er opført for hændelsen. Test manglende valgfri kontekst i stedet for lydløst at indsætte urelaterede data.",
      "quickSetupIntro": "Gennemfør disse trin i rækkefølge for en forudsigelig førstegangsopsætning. Test hvert lag, før du tilføjer eskalering eller tilsidesættelser for enheder.",
      "alarmEscalationBody": "Konfigurer forsinkelse, alvorlighed, yderligere mål, valgfri hændelse, gentagelsesinterval og maksimalt antal gentagelser for uløste alarmer.",
      "sosEscalationBody": "SOS-eskalering er uafhængig. Stille tvang kan afsløre nødstatus, så vælg betroede mål, og test forløbet.",
      "editorDeliveryBody": "Arv bevarer normal adfærd. Udtrykkelig Lydløs, Vibration eller Lyd tilsidesætter hændelsesskabelonen og registreres i historikken.",
      "escalationIntro": "Eskalering kører kun, når en alarm- eller SOS-hændelse forbliver uløst efter sin forsinkelse. Umiddelbare mål får besked først.",
      "testingIntro": "Test fra simpel levering til livscyklusadfærd. En grundlæggende test beviser ikke alarmrouting, tilsidesættelser, handlinger eller kvitteringer.",
      "emptyGroupBody": "En gruppe uden aktiverede destinationer kan ikke levere. RUBISE registrerer et sikkert sprunget-over-resultat og opfinder ikke en reservemodtager.",
      "historyIntro": "Underretningshistorik er en driftsmæssig post med kort opbevaring, der forklarer, hvorfor RUBISE valgte en destination, og hvad den kunne verificere.",
      "deviceIdentityBody": "Vælg det nøjagtige registrerede mål eller den nøjagtige identifikator for slutpunktet. Et venligt RUBISE-navn er kun en etiket; leveringen bruger den gemte måltype og transportidentifikator.",
      "severityBody": "Info, Advarsel, Kritisk og Nødsituation kan afgøres til lydløs, vibration eller lyd. Udtrykkelige tilsidesættelser i Meddelelseseditor har forrang.",
      "generalShortcutsBody": "Brug genvejene under Generelt til at gå direkte til relaterede indstillinger. Når du skifter fane, bevares de kladdeværdier, som Underretninger allerede har.",
      "reminderRepeatBody": "Gentagelsestiming styrer senere påmindelser. Et maksimum begrænser afsendelser; nul kan fortsætte, indtil hændelsen er løst, hvor brugerfladen angiver den adfærd.",
      "actionableIntro": "Underretninger med handlinger tilføjer kommandoer som Frakobl eller Åbn RUBISE. Anmodninger går stadig gennem RUBISEs godkendelse og tilstandskontroller.",
      "timerModeBody": "Når ny aktivitet ikke er påkrævet, påmindes der med det konfigurerede interval. Meddelelsens fokus er stadig, hvor længe alarmen har været udløst.",
      "actionSecurityWarning": "Behandl underretninger med handlinger som fjernbetjeninger. Foretræk PIN-beskyttelse, betroede enheder og det mindst kraftfulde sæt af handlinger, der er nødvendigt.",
      "languageTemplatesBody": "Rediger én hændelse og ét sprog ad gangen. Enhedens sprog vælger det gengivne katalog, og manglende brugerdefineret tekst følger reservekæden.",
      "reminderEscalationBody": "Påmindelser holder de nuværende modtagere informeret. Eskalering kan kontakte yderligere modtagere eller udløse en automatiseringshændelse efter endnu en forsinkelse.",
      "writingBody": "Start med livscyklusfaktummet, derefter kilde og tidspunkt. For påmindelser er alarmens varighed det primære, og sensoraktivitet er understøttende kontekst.",
      "historyReceiptsBody": "Accepteret betyder, at Home Assistant gennemførte tjenestekaldet. Bekræftet af Companion betyder, at en korreleret appshændelse ankom. Ingen af delene beviser, at et menneske har læst den.",
      "platformBody": "Android og iOS adskiller sig i kanaler, erstatning, kvitteringer og handlinger. RUBISE anvender understøttede sikre felter og holder samtidig routingen ensartet.",
      "editorIntro": "Meddelelseseditor tilpasser titler, tekster, adfærd, kvitteringspolitik og handlinger for registrerede hændelser uden at ændre routingregler.",
      "earlyActivityBody": "Aktivitet kan observeres, før en påmindelse forfalder. Motoren venter på den konfigurerede tidsport i stedet for at sende ukontrollerede dubletter.",
      "editorReceiptBody": "Arv bruger enhedens politik. Anmod om kvittering beder understøttede Companion-apps om korrelationshændelser. Ikke anmodet undgår at vente.",
      "globalDisableWarning": "At deaktivere underretninger kan fjerne fjernadvarsler og kontrolveje. Verificér lokale sirener og paneler uafhængigt, før du stoler på denne opsætning.",
      "overrideWarning": "Tilsidesættelse af lyd eller lydstyrke kan omgå en telefons sædvanlige forventninger til lydstyrke eller fokus. Forbehold den til bevidste hastende veje, og test hver enhed.",
      "durableActionsBody": "En nyere underretning eller visuel erstatning ugyldiggør ikke en ældre PIN-beskyttet handling. En gyldig PIN og den nuværende tilstand afgør resultatet.",
      "volumeOverrideBody": "Payloads til tilsidesættelse af platform kan omgå telefonens almindelige lydadfærd for udvalgte alvorligheder. Understøttelsen er forskellig efter operativsystem og appversion.",
      "securityIntro": "Underretninger kan afsløre husstandens tilstand og give fjernstyring. Anvend mindst mulige rettigheder for modtagere, handlinger, forhåndsvisninger og hastende tilsidesættelser.",
      "historyPrivacyBody": "Lagring af forhåndsvisninger er slået fra som standard. PIN-koder, handlingstokens, legitimationsoplysninger, tag-ID'er, koordinater, tjenestehemmeligheder og rå payloads må aldrig gemmes.",
      "deliveryOrderBody": "RUBISE afgør først en udtrykkelig tilsidesættelse i Meddelelseseditor, derefter politik for hændelse og alarmstrøm, derefter alvorlighedsadfærd og til sidst enhedens standard.",
      "remindersIntro": "Påmindelser ved fortsat udløsning melder, at en alarm stadig er Udløst. De er adskilt fra den indledende underretning Alarm udløst og fra advarsler, der kun gælder sensorer.",
      "ruleTargetsBody": "Vælg kun modtagere, der har brug for hændelsen. Direkte enheder og grupper kan afgøres til det samme slutpunkt; routingen anvender beskyttelse mod dubletter pr. hændelse og destination.",
      "groupResolutionBody": "Ved afsendelse udvides en gruppe til aktiverede enheder. Hver destination modtager sit eget sprog, sin egen adfærd, sit eget tjenestekald og sin egen Historik-post, mens gruppens rute bevares.",
      "defaultModeBody": "Alarmudløsninger og hændelser uden en mere specifik adfærd bruger enhedens standard. Alvorlighedsetiketter klassificerer andre hændelser og erstatter ikke standarden for alarmstrømmen.",
      "currentRegistryBody": "Det kørende system rapporterer {{count}} registrerede definitioner af underretningshændelser. Tekniske ID'er vises til automatisering og fejlfinding; normale meddelelser bruger oversatte etiketter.",
      "currentRegistryBody_one": "Det kørende system rapporterer {{count}} registreret definition af en underretningshændelse. Tekniske ID'er vises til automatisering og fejlfinding; normale meddelelser bruger oversatte etiketter.",
      "receiptBody": "Home Assistants accept beviser kun, at notify-kaldet blev gennemført. Understøttede Companion-apps kan senere udsende hændelser om modtaget eller ryddet. Det er appsignaler, ikke bevis for, at en person har læst meddelelsen.",
      "devicesIntro": "En underretningsenhed er en RUBISE-destination, der bygger på en typet Home Assistant-transport. Den gemmer sprog, standardadfærd, alvorlighedsadfærd, kvitteringspolitik, platformmetadata og funktioner uafhængigt af sin venlige etiket.",
      "entryTriggeredBoundary": "Indgangsforsinkelse er kun en advarsel før udløsning. Hvis alarmen går over i Udløst, opretter og router RUBISE selvstændigt Alarm udløst. Indgangsforsinkelse må aldrig undertrykke eller erstatte den.",
      "generalEnableBody": "Den globale kontakt styrer afsendelsen af RUBISE-underretninger. At slå den fra sætter normale afsendelser på pause, men ændrer ikke alarmtilstand, hændelser, regler, enhedsposter eller Home Assistant-underretninger, der er oprettet andre steder.",
      "overviewIntro": "RUBISE opretter en struktureret hændelse, afgør regler og mål, gengiver det rigtige sprog og den rigtige skabelon, anvender leveringsadfærd, beder Home Assistant kalde hver notify-tjeneste og registrerer ét leveringsresultat pr. afgjort enhed.",
      "pipelineDiagram": "RUBISE-hændelse\n  -> hændelseskonfiguration og routingregler\n  -> opløsning af gruppe og enhed\n  -> sprog og meddelelsesskabelon\n  -> alvorlighed og leveringsadfærd\n  -> Home Assistant notify-tjeneste\n  -> valgfri Companion-kvittering\n  -> Underretningshistorik",
      "sharedEngineBody": "Alarmens livscyklus, SOS, Sensoradvarsler, påmindelser, eskalering, midlertidig adgang, telefonafgang, systemmeddelelser og testafsendelser bruger den samme model for enhed, gruppe, adfærd, sprog og historik. En fejl ved skrivning af historik må aldrig blokere en alarm- eller SOS-underretning.",
      "ruleSeverityTitle": "Hændelsens alvorlighed",
      "openRubiseTitle": "Åbn RUBISE",
      "clearReplaceTitle": "Ryd, og erstat derefter",
      "mobileAppTransportTitle": "Mobilapp",
      "html5TransportTitle": "Browser-push (HTML5)",
      "notifyEntityTransportTitle": "Notify-entitet",
      "legacyTransportTitle": "Ældre notify-tjeneste",
      "eventOutputTransportTitle": "Hændelsesoutput",
      "transportDiscoveryTitle": "Registrering og ejerskab",
      "capabilityNegotiationTitle": "Funktionsbevidst levering",
      "transportReceiptTitle": "Grænser for accept og kvittering",
      "legacyTransportBody": "Kalder en udtrykkeligt konfigureret notify-tjeneste til integrationer, der ikke eksponerer en notify-entitet. Det bevarer kompatibiliteten, men tjenestespecifikke indstillinger behandles ikke som portable funktioner.",
      "transportsIntro": "RUBISE normaliserer flere Home Assistant-underretningstransporter til én routingmodel. Måltypen afgør, hvilke leveringsfunktioner der er tilgængelige; ikke-understøttede funktioner udelades i stedet for at blive gættet.",
      "mobileAppTransportBody": "Kalder en notify.mobile_app_*-tjeneste, der ejes af en registrering af Companion-appen. Det er den mest funktionsrige måltype og kan understøtte handlingsknapper, leveringsindstillinger for Android eller iOS, erstatningsadfærd og Companion-kvitteringshændelser.",
      "transportDiscoveryBody": "Registrering bruger Home Assistants register og tjenestemetadata, hvor det er tilgængeligt. Gennemgå tvetydige kandidater manuelt; RUBISE må ikke tildele ejerskab ved uklar navnematchning eller i det skjulte omdirigere et mål til en anden enhed i husstanden.",
      "notifyEntityTransportBody": "Kalder en registreret notify.*-entitet gennem Home Assistants understøttede notify-handling. Funktionerne afhænger af den integration, der ejer entiteten, så RUBISE sender den portable indpakning med titel og meddelelse, medmindre rigere understøttelse er erklæret.",
      "html5TransportBody": "Bruger Home Assistant HTML5-push til registrerede browsere. Browsertilladelser, begrænsninger i baggrunden og abonnementets sundhed påvirker leveringen. Hvis en registrering udløber, så registrér den browser igen, genindlæs HTML5 Push Notifications, kontrollér igen, og erstat det gemte slutpunkt, når et nyt vises. RUBISE bevarer det stabile mål og dets ruter. Handlinger kun til mobil, platformkanaler og bekræftelse af Companion-kvittering antages ikke.",
      "capabilityNegotiationBody": "Handlinger, anmodninger om kvittering, tilsidesættelser af lyd, platformpayloads og erstatningsmetadata anvendes kun, når målet erklærer understøttelse. Sprog, skabeloner, grupper, regler og Historik er fælles for alle måltyper.",
      "eventOutputTransportBody": "Udløser en Home Assistant-hændelse med en afgrænset, versioneret underretningsindpakning. Den er beregnet til automatiseringer og kompatibilitetsbroer, ikke som bevis for levering til enheden. Direkte og delte hændelsestilstande samt standard- eller minimale presets styrer routing og detaljeniveau.",
      "eventOutputPrivacyHelp": "Hændelsesoutput kan eksponere gengivet underretnings- og alarmkontekst for automatiseringer. Brug minimalt output, hvor det er muligt, valider skemaversionen, og videresend kun de nødvendige felter. RUBISE medtager aldrig PIN-koder, handlingstokens, hemmeligheder for legitimationsoplysninger eller rå placeringskoordinater i den kanoniske indpakning.",
      "transportReceiptBody": "Accepteret betyder, at Home Assistant gennemførte tjeneste- eller handlingskaldet. Understøttede Companion-mål kan senere bekræfte en appkvittering, og understøttede HTML5-browsere kan udsende callbacks om modtaget, klikket eller lukket. Andre notify-entiteter, ældre tjenester og Hændelsesoutput har muligvis ingen tilsvarende kvittering fra enheden, så Historik må ikke kalde dem leveret eller læst."
    },
    "context": {
      "open": "Åbn hjælp til {{section}}",
      "description": "Har du brug for vejledning til denne sektion? Åbn det tilsvarende emne uden at forlade Underretninger."
    },
    "tests": {
      "group": {
        "title": "Udvidelse af gruppe",
        "description": "Bekræft ét historikresultat for hver afgjort enhed."
      },
      "severity": {
        "title": "Adfærd efter alvorlighed",
        "description": "Test tilknytningerne for Info, Advarsel, Kritisk og Nødsituation."
      },
      "editor": {
        "title": "Reserve for skabeloner",
        "description": "Test sprog, lange etiketter, manglende kontekst og tilsidesættelser af adfærd."
      },
      "actionable": {
        "title": "Godkendelse af handlinger",
        "description": "Test gyldige og ugyldige PIN-koder, afvisning på grund af tilstand, varige ældre handlinger og hændelseskontrol."
      },
      "basic": {
        "title": "Grundlæggende levering til enhed",
        "description": "Send én almindelig test til hver konfigureret enhed."
      },
      "reminder": {
        "title": "Påmindelse ved fortsat udløsning",
        "description": "Verificér timing, aktivitetsstyring, alarmfokuseret formulering og stopadfærd."
      },
      "override": {
        "title": "Tilsidesættelse af lyd og lydstyrke",
        "description": "Verificér hastende hændelser på den rigtige telefon med dens fokus- og lydstyrkeindstillinger."
      },
      "escalation": {
        "title": "Forsinkelse og gentagelser ved eskalering",
        "description": "Verificér yderligere mål, udløsning af hændelse, interval og maksimalt antal."
      },
      "lifecycle": {
        "title": "Indgangsforsinkelse til Alarm udløst",
        "description": "Lad indgangsforsinkelsen udløbe, og verificér en separat underretning om Alarm udløst og en separat historikpost."
      },
      "receipt": {
        "title": "Korrelation af kvitteringer",
        "description": "Verificér, at understøttede hændelser om modtaget eller ryddet matcher den rigtige række; manglende kvitteringer forbliver ukendte."
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "Intet blev sendt",
        "description": "Kontrollér den globale kontakt, hændelsesreglen, enheden, notify-tjenesten, gruppemedlemskab og oversprungne poster i historikken."
      },
      "actionRejected": {
        "title": "En handling blev afvist",
        "description": "Kontrollér PIN-godkendelse, udelukkelse, nuværende tilstand, tilladelser og omfang for handlinger uden PIN."
      },
      "noSound": {
        "title": "Telefonen forblev lydløs",
        "description": "Kontrollér afgjort adfærd, tilknytning af alvorlighed, kanal, fokustilstand, lydstyrke og platformbegrænsninger."
      },
      "olderAction": {
        "title": "En ældre handling virker stadig",
        "description": "Det er forventet for varige PIN-beskyttede handlinger; en gyldig PIN og den nuværende tilstand afgør resultatet."
      },
      "overrideMissing": {
        "title": "Tilsidesættelse af lydstyrke blev ikke anvendt",
        "description": "Verificér den valgte alvorlighed, effektiv Lyd-adfærd, platformsunderstøttelse og detaljer i historikken."
      },
      "editorOverride": {
        "title": "Adfærden i Meddelelseseditor er anderledes",
        "description": "En udtrykkelig tilsidesættelse for hændelsen går forud for enhedens standarder. Vælg Arv for at genoprette den normale afgørelse."
      },
      "partialGroup": {
        "title": "Kun en del af en gruppe modtog den",
        "description": "Filtrér efter gruppe, og sammenlign hver enhed for deaktiverede, oversprungne, mislykkede eller ikke-understøttede resultater."
      },
      "actionsMissing": {
        "title": "Underretningshandlinger mangler",
        "description": "Bekræft, at hændelsen og enheden understøtter handlinger, og at afsendelsen brugte en vej med handlinger."
      },
      "receiptMissing": {
        "title": "Ingen Companion-kvittering dukkede op",
        "description": "Understøttelsen varierer. Bekræft, at der blev anmodet om kvittering, og undersøg diagnostik for umatchede. Fravær er ukendt, ikke bevis for fejl."
      },
      "triggerMissing": {
        "title": "Indgangsforsinkelse kom, men Alarm udløst kom ikke",
        "description": "Bekræft, at alarmen nåede Udløst, og at Alarm udløst er aktiveret og routet. Indgangsforsinkelse er aldrig en erstatning."
      },
      "acceptedNotReceived": {
        "title": "Historikken siger Accepteret, men telefonen viste den ikke",
        "description": "Accepteret betyder kun, at Home Assistant accepterede kaldet. Kontrollér netværk, appregistrering, OS-begrænsninger, kanaler og tilladelser."
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "Send en grundlæggende test",
        "description": "Bekræft, at Home Assistant accepterer tjenestekaldet, og at det tilsigtede slutpunkt modtager det."
      },
      "rules": {
        "title": "Tildel hændelsesregler",
        "description": "Vælg modtagere og alvorlighed for registrerede hændelser."
      },
      "editor": {
        "title": "Tilpas meddelelser",
        "description": "Forhåndsvis oversættelser, pladsholdere, adfærd, kvitteringspolitik og handlinger."
      },
      "reminders": {
        "title": "Konfigurer påmindelser",
        "description": "Vælg kun timer eller aktivitetsstyring, gentagelsestiming og grænser."
      },
      "configureDevice": {
        "title": "Konfigurer hver enhed",
        "description": "Angiv sprog, standardtilstand, alvorlighedsadfærd, kvitteringspolitik og nødvendige tilsidesættelser af platform."
      },
      "groups": {
        "title": "Opret modtagergrupper",
        "description": "Opret genbrugelige grupper, og verificér, at alle medlemmer er aktiveret."
      },
      "actionable": {
        "title": "Aktivér nødvendige handlinger",
        "description": "Foretræk PIN-beskyttede handlinger, og test både afvisning og succes."
      },
      "escalation": {
        "title": "Tilføj eskalering med omtanke",
        "description": "Vælg forsinkede yderligere mål, valgfrie hændelser og afgrænsede gentagelser."
      },
      "history": {
        "title": "Verificér Underretningshistorik",
        "description": "Kontrollér forsøg pr. enhed, ruter, accept, kvitteringer, fejl og oversprungne."
      },
      "enable": {
        "title": "Aktivér levering af underretninger",
        "description": "Slå Underretninger til, og bekræft, at Home Assistants notify-tjenester er tilgængelige."
      },
      "discover": {
        "description": "Registrér hver tilsigtet notify-tjeneste, og giv den et tydeligt navn.",
        "title": "Registrér eller tilføj enheder"
      }
    },
    "title": "Hjælp til underretninger",
    "tableOfContents": "Hjælpeemner om underretninger",
    "copyAria": "Kopiér eksempel til udklipsholderen",
    "unavailable": "Hjælp til underretninger er midlertidigt utilgængelig.",
    "deliveryUnaffected": "Konfiguration og levering af underretninger er stadig tilgængelig.",
    "security": {
      "coordinates": "Underretninger og deres historik må ikke gemme GPS-koordinater eller trackerpayloads.",
      "receipts": "Companion-kvitteringer bekræfter en korreleret appshændelse, ikke at en person har læst eller forstået en meddelelse.",
      "tokens": "Handlingssignaturer, webhook-URL'er, tjenestelegitimationsoplysninger og rå payloads er udelukket fra historik og hjælpemetadata, der vises til brugere.",
      "sharedDevices": "Gennemgå delte tablets, grupper, eskaleringsmål og forhåndsvisninger, fordi meddelelser kan afsløre oplysninger om husstanden og sikkerheden.",
      "pin": "PIN-koder valideres kun gennem sikre alarm- eller hændelsesforløb og hører aldrig hjemme i skabeloner, forhåndsvisninger, historik eller diagnostik."
    },
    "readOnly": "Denne vejledning er skrivebeskyttet. At åbne den gemmer ikke indstillinger, kasserer ikke kladder og sender ikke underretninger.",
    "metadataUnavailable": "Det levende register over underretninger kunne ikke indlæses. Opsætningsvejledningen er stadig tilgængelig, men tekniske lister kan være ufuldstændige.",
    "introduction": "Sæt RUBISE-underretninger op, test dem, og fejlfind dem fra routing til modtagelse på enheden. Denne vejledning følger den nuværende underretningsmotor."
  },
  "credentialManager": {
    "title": "Legitimationsstyring",
    "tabs": {
      "credentials": "Legitimationsoplysninger",
      "help": "Hjælp",
      "readers": "Læsere"
    },
    "actions": {
      "activity": "Aktivitet",
      "test": "Test",
      "add": "Tilføj legitimationsoplysning",
      "close": "Luk",
      "next": "Næste",
      "previous": "Forrige",
      "removeSource": "Fjern kilde",
      "applyFilters": "Anvend filtre",
      "removeOverride": "Fjern tilsidesættelse",
      "enroll": "Registrer legitimationsoplysning",
      "forgetReader": "Glem forældet læser",
      "configureBehavior": "Konfigurer læserens adfærd",
      "configureSource": "Konfigurer eller fjern kilde",
      "addOverride": "Tilføj tilsidesættelse",
      "runSafeTest": "Kør sikker test",
      "cleanupNow": "Ryd op nu",
      "deleteFiltered": "Slet filtrerede",
      "clearAll": "Ryd alle",
      "enableReader": "Aktivér læser",
      "disableReader": "Deaktivér læser",
      "configureDefault": "Konfigurer standard",
      "restoreReader": "Gendan læser",
      "addTag": "Tilføj tag eller fingeraftryk"
    },
    "labels": {
      "active": "Aktiv",
      "signed_out": "Logget ud",
      "disabled": "Deaktiveret",
      "removed": "Fjernet",
      "unavailable": "Utilgængelig",
      "event": "Hændelse",
      "result": "Resultat",
      "allUsers": "Alle brugere",
      "allCredentials": "Alle legitimationsoplysninger",
      "allReaders": "Alle læsere",
      "chooseCredential": "Vælg legitimationsoplysning",
      "chooseReader": "Vælg læser",
      "unknownReader": "Ukendt læser",
      "reader": "Læser",
      "replaced": "Erstattet",
      "unknownUser": "Ukendt bruger",
      "securityCapability": "Sikkerhedsfunktion",
      "additionalVerification": "Yderligere verifikation",
      "orphaned": "Forladt",
      "credential": "Legitimationsoplysning",
      "review": "Gennemgå",
      "user": "Bruger",
      "label": "Etiket"
    },
    "behavior": {
      "identifyOnly": "Kun identificér",
      "directAction": "Direkte handling",
      "inheritReader": "Nedarv fra læser",
      "credentialOnly": "Kun legitimationsoplysning",
      "credentialThenPin": "Legitimationsoplysning, derefter PIN",
      "stateAware": "Tilstandsbevidst Tilkobl / Frakobl",
      "authorizeNextAction": "Godkendelse",
      "singleAction": "Enkelt handling"
    },
    "readers": {
      "overrides": "Tilsidesættelser pr. legitimationsoplysning og læser",
      "sources": {
        "homeAssistant": "Home Assistant-brikker",
        "esphome": "ESPHome-læsere",
        "mqtt": "MQTT-læsere",
        "rfBridge": "RF Bridge-læsere",
        "external": "Eksterne læsere",
        "companion": "Home Assistant / Companion-læsere"
      },
      "safeFallback": "Sikker systemreserve",
      "inactiveGroup": "Utilgængelige, fjernede og forladte",
      "safeFallbackHelp": "Bruges kun, når hverken en tilsidesættelse for legitimationsoplysning og læser eller læserens standard vælger en adfærd.",
      "overridesHelp": "Brug disse kun, når én legitimationsoplysning skal opføre sig anderledes på én læser. Tilsidesættelser for par vinder over standarden for legitimationsoplysningen; forladte tilsidesættelser forbliver synlige, men kan ikke give myndighed.",
      "retiredHelp": "Denne læser bevares af hensyn til revision og synlighed af forladte politikker. Den kan ikke identificere, godkende, registrere eller udføre handlinger.",
      "pairHelp": "Denne undtagelse gælder kun den legitimationsoplysning og læser, der er nævnt ovenfor. Fjern den for at vende tilbage til standarden for legitimationsoplysningen.",
      "openEsphomeManager": "Åbn ESPHome-styring",
      "labels": {
        "growStatus": "Grow-modul",
        "desiredMethod": "Ønsket metode",
        "expectedFirmware": "Forventet firmware",
        "observedFirmware": "Observeret firmware"
      },
      "readiness": {
        "ready": "Klar til registrering",
        "notReady": "Ikke klar til registrering"
      },
      "chooseExactBinding": "Vælg en nøjagtig læserbinding",
      "availableUnlinked": "Tilgængelige / ikke-forbundne ESPHome-læsere",
      "physicalManagedByEsphome": "Fysisk læser administreret af ESPHome-styring",
      "exactBindingRequired": "Vælg en aktuel læserbinding med en verificeret læseridentitet, før du starter registrering af fingeraftryk.",
      "availableUnlinkedHelp": "Gennemgå administrerede ESPHome-læsere, der ikke er knyttet til en aktuel læserbinding, har brug for livscyklusreparation eller er offline.",
      "physicalManagedByEsphomeHelp": "Firmware, modulsikkerhed, gendannelse, udskiftning og hardwarediagnostik styres i ESPHome-styring. Legitimationsstyring administrerer kun logiske bindinger og registrering.",
      "templatePolicy": "Eksisterende skabeloner",
      "chooseAdoptUser": "Vælg den bruger, der ejer dette fingeraftryk",
      "templatePolicyAdoptConfirm": "Overtag matchet skabelon",
      "templatePolicyFresh": "Registrer på den næste tomme plads",
      "templatePolicyErase": "Slet skabeloner, og registrer på ny",
      "templatePolicyAdopt": "Behold og overtag eksisterende skabeloner (live-match)",
      "templatePolicyAdoptMatched": "Matchet plads {{slot}}. Vælg brugeren og etiketten. Pladsnummeret alene tildeler ikke ejerskab.",
      "templatePolicyHelp": "Overtag kun et live-match, når den matchede plads vises; pladsnumre tildeler aldrig ejerskab. Sletning fjerner alle skabeloner på modulet, også fingeraftryk, der allerede er tildelt brugere.",
      "templateInventory": "Fysisk modulbeholdning: {{occupied}} optaget af {{capacity}} pladser.",
      "policySummary": "Adfærd: {{behavior}} · Verifikation: {{verification}} · Maks. myndighed: {{capability}}"
    },
    "test": {
      "ready": "Klar",
      "needsAttention": "Kræver opmærksomhed",
      "testing": "Tester…",
      "title": "Test nøglebrikker og fingeraftryk",
      "help": "Denne test afklarer beredskabet til genkendelse og den effektive politik. Den registrerer aldrig en legitimationsoplysning og betjener aldrig alarmen.",
      "scanHelp": "Scan en nøglebrik eller en finger for at se, om den bliver genkendt. Under testen viser scanninger på denne læser kun et resultat her. De styrer ikke alarmen. Andre læsere virker som sædvanligt.",
      "start": "Start testen",
      "stop": "Stop testen",
      "waiting": "Venter på en scanning. Tid tilbage: {{time}}",
      "ended": "Testen er afsluttet.",
      "endedArmed": "Testen blev afsluttet, fordi alarmen ikke længere er frakoblet. Scanninger virker igen som normalt.",
      "withoutScan": "Kontrollér uden scanning",
      "recognized": "Genkendt",
      "notRecognized": "Ikke genkendt",
      "refused": "Genkendt, men afvist",
      "outcome": "Ved normal brug: {{result}}",
      "failed": "Scanningstesten kunne ikke startes eller opdateres.",
      "reasons": {
        "credentialDisabled": "Denne legitimationsoplysning er deaktiveret.",
        "userDisabled": "Denne persons konto er deaktiveret.",
        "access": "Denne persons adgang gælder ikke lige nu.",
        "credentialKind": "Denne læser accepterer ikke denne type legitimationsoplysning.",
        "role": "Denne persons rolle er ikke tilladt på denne læser.",
        "credentialReader": "Denne legitimationsoplysning er ikke tilladt på denne læser.",
        "reader": "Denne læser er deaktiveret eller ikke betroet nok.",
        "action": "Denne handling er ikke tilladt eller ikke konfigureret.",
        "tagContent": "Nøglebrikkens indhold er ændret eller kan ikke kontrolleres.",
        "fingerprintModule": "Fingeraftryksmodulet kunne ikke bekræfte denne scanning.",
        "tagReader": "Dette tag er ikke sat op til denne læser.",
        "tagLimits": "Tagget kan ikke bruges nu. Tjek dets dage, tidspunkter og sidste dag under Opskrifter."
      }
    },
    "help": {
      "policy": "Politik",
      "troubleshooting": "Fejlfinding",
      "present": "Præsentér",
      "security": "Sikkerhed",
      "ownership": "Ejerskab",
      "flow": "Sådan fungerer det",
      "flowTitle": "Forløb for legitimationsoplysning",
      "topics": "Hjælpeemner i Legitimationsstyring",
      "presentHelp": "En læser rapporterer et alias for en legitimationsoplysning.",
      "verifyHelp": "RUBISE finder dens bruger og kontrollerer adgangen.",
      "applyPolicyHelp": "Tilsidesættelse, læserens standard, derefter sikker reserve.",
      "troubleshootingHelp": "Brug Test til at bekræfte genkendelse og effektiv politik uden at tilkoble eller frakoble. Konfigurer ESPHome- og MQTT-transport fra deres egne paneler. Fjernede læsere forbliver synlige af hensyn til revision, indtil de udtrykkeligt glemmes.",
      "verify": "Verificér",
      "applyPolicy": "Anvend politik"
    },
    "activity": {
      "loading": "Indlæser…",
      "title": "Aktivitet med legitimationsoplysninger",
      "records": "{{count}} poster · side {{page}} af {{pages}}",
      "records_one": "{{count}} post · side {{page}} af {{pages}}",
      "cleanupHelp": "Oprydningshandlinger kræver en administrator-PIN og godkendelse via Konfigurationslås. Slet filtrerede kræver mindst ét aktivt filter.",
      "entry": "Aktivitet med legitimationsoplysninger",
      "actions": {
        "credential_authenticated": "Legitimationsoplysning accepteret",
        "credential_denied": "Legitimationsoplysning afvist",
        "credential_identity_denied": "Legitimationsoplysning afvist",
        "credential_identity_seen": "Legitimationsoplysning genkendt",
        "credential_identity_missing": "Ukendt legitimationsoplysning",
        "credential_identity_unknown_reader": "Scanning fra en ukendt læser",
        "credential_identity_created": "Legitimationsoplysning oprettet",
        "credential_identity_deleted": "Legitimationsoplysning slettet",
        "credential_alias_added": "Alias tilføjet",
        "credential_alias_deleted": "Alias slettet",
        "credential_alias_revoked": "Alias tilbagekaldt",
        "credential_removed": "Legitimationsoplysning fjernet",
        "credential_authorization_defaults_changed": "Godkendelsesstandarder ændret",
        "credential_enrollment_started": "Registrering startet",
        "credential_enrollment_scan_captured": "Registreringsscanning optaget",
        "credential_enrollment_verified": "Registrering verificeret",
        "credential_enrollment_completed": "Registrering gennemført",
        "credential_enrollment_cancelled": "Registrering annulleret",
        "credential_enrollment_failed": "Registrering mislykkedes",
        "credential_enrollment_confirmation_failed": "Bekræftelse af registrering mislykkedes",
        "credential_enrollment_duplicate": "Legitimationsoplysning allerede registreret",
        "credential_enrollment_mismatch": "Registreringsscanningerne matchede ikke",
        "credential_enrollment_wrong_device": "Scanning fra den forkerte læser",
        "credential_enrollment_inventory_rejected": "Læserbeholdning afvist",
        "credential_enrollment_event_ignored": "Registreringshændelse ignoreret",
        "credential_enrollment_changed": "Registrering ændret",
        "credential_enrollment_update": "Registrering opdateret",
        "credential_session_started": "Godkendelse startet",
        "credential_session_consumed": "Godkendelse brugt",
        "credential_session_denied": "Godkendelse afvist",
        "credential_session_expired": "Godkendelse udløbet",
        "credential_session_invalidated": "Godkendelse annulleret",
        "credential_session_absent": "Ingen aktiv godkendelse",
        "credential_issuance_prepared": "Udstedelse af legitimationsoplysning forberedt",
        "credential_issuance_cancelled": "Udstedelse af legitimationsoplysning annulleret",
        "credential_issued": "Legitimationsoplysning udstedt",
        "fingerprint_backend_mapping_removed": "Fingeraftryksknytning fjernet",
        "fingerprint_delete_requested": "Sletning af fingeraftryk anmodet",
        "credential_scan_test_started": "Scanningstest startet",
        "credential_scan_test_ended": "Scanningstest afsluttet",
        "tag_run": "Tag brugt"
      },
      "results": {
        "success": "Lykkedes",
        "failure": "Mislykkedes",
        "denied": "Afvist",
        "accepted": "Accepteret",
        "failed": "Mislykkedes",
        "info": "Info",
        "pending": "Afventer",
        "cancelled": "Annulleret"
      }
    },
    "add": {
      "failed": "Legitimationsoplysningen kunne ikke oprettes.",
      "help": "Opret først den logiske legitimationsoplysning. Den forbliver inaktiv, indtil du registrerer eller knytter et læseralias."
    },
    "discovery": {
      "notAdded": "Ikke tilføjet",
      "added": "Tilføjet",
      "add": "Tilføj deaktiveret",
      "deviceId": "Home Assistant-enheds-ID",
      "title": "Find læsere",
      "scanning": "Finder læsere…",
      "scan": "Find sandsynlige læsere",
      "showAll": "Vis alle HA-enheder",
      "unknownIntegration": "Ukendt integration",
      "manual": "Avanceret: tilføj via Home Assistant-enheds-ID",
      "help": "Find Home Assistant-enheder, der udsender tag_scanned-hændelser, og administrerede ESPHome-læsere. Nye læsere starter deaktiveret og som Kun identificér. En Home Assistant-læser kan også læres sikkert, når dens første scanning kommer.",
      "working": "Arbejder…",
      "actions": {
        "enable": "Aktivér læser",
        "restore": "Gendan læser",
        "open": "Åbn læser",
        "diagnose": "Diagnosticér læser",
        "add_to_reader_bindings": "Føj til læserbindinger",
        "forget_and_add": "Glem undertrykkelse, og tilføj",
        "retire_and_add": "Pensionér forældet binding, og tilføj"
      },
      "states": {
        "not_registered": "Ikke registreret",
        "active_current": "Aktuel binding",
        "offline": "Læseren er offline",
        "stale_incarnation": "Forældet læserinkarnation",
        "suppressed": "Gen-opdagelse er undertrykt",
        "disabled_current": "Aktuel binding er deaktiveret",
        "excluded_current": "Aktuel binding er udelukket"
      },
      "actionFailed": "Læserens livscyklushandling kunne ikke gennemføres.",
      "noEsphomeReaders": "Der blev ikke fundet nogen tilgængelige eller ikke-forbundne ESPHome-læsere til legitimationsoplysninger."
    },
    "scope": {
      "manualCompatibility": "Avanceret: ældre eller eksterne kontrol-ID'er",
      "selectedHelp": "Kun de afkrydsede RUBISE- eller Home Assistant-kontroller kan bruge godkendelsen.",
      "anyHelp": "Enhver understøttet interaktiv RUBISE- eller Home Assistant-alarmkontrol kan bruge den. Baggrundsautomatiseringer og administrative handlinger er stadig udelukket.",
      "linkedHelp": "Kun betjeningselementer, der er fysisk eller logisk knyttet til denne læser, kan bruge godkendelsen. En dedikeret administreret læser er knyttet til RUBISEs indbyggede interaktive alarmkontroller; et administreret alarmpanel er knyttet til sig selv. Brug Valgte kontroller til andre læsere uden kobling."
    },
    "policy": {
      "inheritHelp": "Brug den næste konfigurerede politik i rangordenen.",
      "identifyHelp": "Registrér, hvem der præsenterede legitimationsoplysningen, men godkend eller betjen ikke alarmen.",
      "authenticateHelp": "Opret en kort godkendelse til engangsbrug til den næste egnede interaktive alarmhandling.",
      "directHelp": "Anmod straks om den konfigurerede alarmhandling, når alle adgangs- og læserkontroller er bestået."
    },
    "defaults": {
      "title": "Standarder for legitimationsoplysninger",
      "help": "Vælg, hvad hver legitimationsoplysning normalt gør på hver kompatibel læser. En specifik tilsidesættelse for legitimationsoplysning og læser vinder stadig."
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "Denne firmware bruger et beskyttet flash-forløb. Åbn den tilknyttede ESPHome Builder-definition, fuldfør det angivne flashtrin, og vend tilbage hertil, når læseren har oprettet forbindelse igen.",
      "shortStates": {
        "offline": "Offline",
        "action_registration_pending": "Handlinger afventer",
        "component_failed": "Komponent mislykkedes",
        "firmware_manifest_unavailable": "Manifest mangler",
        "firmware_mismatch": "Firmwaremismatch",
        "native_stage2_required": "Trin 2 påkrævet",
        "native_stage2_ready": "Native beskyttet",
        "protected_verified": "Beskyttet",
        "unprotected": "Ubeskyttet",
        "provisioning_required": "Opsætning påkrævet",
        "recovery_required": "Gendannelse påkrævet",
        "inventory_mismatch": "Beholdningsmismatch",
        "replacement_suspected": "Mistanke om udskiftning",
        "provisioning": "Klargør",
        "verification_unavailable": "Verifikation utilgængelig",
        "disabling": "Deaktiverer",
        "revision_stale": "Prøv Gendan igen",
        "preview_required": "Åbn Gendan igen",
        "service_rejected": "Handling afvist"
      },
      "working": "Arbejder…",
      "actions": {
        "verify": "Verificér nu",
        "replace": "Udskift modul",
        "disable": "Deaktivér beskyttelse",
        "provision": "Sæt læser op",
        "recover": "Gendan",
        "refreshStatus": "Opdater firmwarestatus",
        "setup_new": "Sæt dette modul op",
        "verifyCredentials": "Verificér legitimationsoplysninger",
        "restore_credentials": "Gendan legitimationsoplysninger",
        "enterCredentials": "Indtast modulets godkendelsesoplysninger",
        "useFactoryProfile": "Brug standardprofilen fra Grow-fabrikken",
        "recoverExisting": "Gendan eksisterende modul",
        "reconnectExisting": "Forbind eksisterende modul igen",
        "delete_slot": "Slet plads",
        "manageSlots": "Administrer gemte pladser",
        "reviewSlots": "Gennemgå gemte fingeraftryk",
        "setup_with_templates": "Sæt op, og gennemgå skabeloner",
        "reconnect_existing": "Forbind registreret modul igen"
      },
      "dialogTitles": {
        "replace": "Udskift fingeraftryksmodul",
        "recover": "Sæt fingeraftrykslæser op eller reparér den",
        "disable": "Deaktivér fingeraftryksbeskyttelse",
        "provision": "Beskyt fingeraftryksmodul",
        "verify": "Verificér fingeraftryksmodul",
        "setup_new": "Beskyt og sæt modul op",
        "restore_credentials": "Gendan verificerede modulegitimationsoplysninger",
        "restore_credentials_input": "Indtast modulets godkendelsesoplysninger",
        "slots": "Gemte fingeraftrykspladser",
        "delete_slot": "Slet gemt fingeraftryksplads",
        "setup_with_templates": "Sæt op, og gennemgå gemte fingeraftryk",
        "reconnect_existing": "Forbind registreret fingeraftryksmodul igen"
      },
      "title": "Beskyttelse af fingeraftryksmodul",
      "failure": "Beskyttelseskontrollen mislykkedes: {{reason}}",
      "states": {
        "offline": "Fingeraftrykslæseren er offline.",
        "action_registration_pending": "Læseren er online, men de nødvendige Home Assistant-handlinger er stadig ved at blive registreret. Vent et øjeblik, og opdater derefter firmwarestatus.",
        "component_failed": "Fingeraftryksmodulet svarede ikke over UART. Forbind ESP32 TX til modulets RX og ESP32 RX til modulets TX, med fælles jord og 57.600 baud. UART-signalerne bruger 3,3 V-logik, men det er ikke nødvendigvis modulets forsyningsspænding: forbind modulets V+ til den spænding, som databladet kræver (ofte 5 V til optiske Grow-moduler med 300 pladser). Forbind ikke TX til TX.",
        "firmware_manifest_unavailable": "Læseren har ikke udgivet et kompatibelt firmwaremanifest.",
        "firmware_mismatch": "Live-firmwaren matcher ikke den konfigurerede sikkerhedsmetode for fingeraftryk.",
        "native_stage2_required": "Native beskyttelsestrin 1 er installeret. Flash trin 2 før registrering eller godkendelse.",
        "native_stage2_ready": "Native to-flash-beskyttelse trin 2 er aktivt.",
        "protected_verified": "Denne læser er bundet til sit verificerede fysiske fingeraftryksmodul.",
        "provisioning": "Modulsikkerheden er ved at blive klargjort. Godkendelse med fingeraftryk forbliver blokeret.",
        "unprotected": "Modulbindingen er deaktiveret. Et andet modul med matchende optagne pladser kan blive accepteret.",
        "replacement_suspected": "Det tilsluttede modul beviste ikke den forventede identitet. Godkendelse med fingeraftryk er sat i karantæne.",
        "recovery_required": "Den lokale beskyttelseshemmelighed er utilgængelig, eller en afbrudt handling kræver gendannelse af en administrator. Grow-moduler kan ikke nulstilles via software uden en gyldig aktuel adgangskode; brug den dokumenterede gendannelse hos leverandøren, eller udskift modulet, hvis ingen vaultet kandidat godkender.",
        "inventory_mismatch": "Modulets pladsbeholdning blev uventet ændret. Gennemgå modulet, før du gendanner fingeraftryksadgang.",
        "provisioning_required": "Beskyttelsen er aktiveret, men det fysiske modul skal sikres, før fingeraftryk kan godkende handlinger.",
        "verification_unavailable": "Den seneste modulverifikation kunne ikke gennemføres. Brug Gendan, før du bruger fingeraftryk.",
        "disabling": "Modulet nulstilles til fabrikkens sikkerhedsværdier. Godkendelse med fingeraftryk forbliver blokeret, indtil ændringen er gemt varigt.",
        "esphome_entry_unavailable": "Læserens ESPHome-integrationspost er ikke indlæst. Genindlæs den, og bekræft, at noden opretter forbindelse igen.",
        "firmware_update_required": "Den installerede firmware kan ikke besvare en anmodning om fingeraftryksstatus efter behov. Flash den igen med en aktuel RUBISE-definition.",
        "firmware_response_timeout": "RUBISE anmodede om et nyt firmwaremanifest, men læseren svarede ikke i tide. Kontrollér HA-handlingstilladelsen, forbindelsen og den genererede statushandling.",
        "ha_actions_disabled": "Home Assistant blokerer handlinger, der sendes af denne ESPHome-enhed. Åbn Indstillinger > Enheder og tjenester > ESPHome, åbn denne enheds konfiguration, og aktivér ‘Allow the device to perform Home Assistant actions’.",
        "ha_actions_unknown": "RUBISE kunne ikke verificere tilladelsen til Home Assistant-handlinger for denne ESPHome-enhed. Bekræft, at dens ESPHome-integrationspost stadig ejer den administrerede enhed, er indlæst og tillader Home Assistant-handlinger.",
        "unknown": "Fingeraftrykkets beredskab er ikke bekræftet. Opdater eller diagnosticér læseren i ESPHome-styring.",
        "preview_required": "Denne bekræftelse er udløbet eller matcher ikke længere læseren. Start handlingen igen fra den aktuelle læserblok.",
        "service_rejected": "Home Assistant afviste payloaden til fingeraftryks-handlingen. Genindlæs RUBISE, og prøv Gendan igen. Hvis det fortsætter, skal du flashe læserens YAML igen.",
        "revision_stale": "Læserens konfiguration blev ændret, efter denne bekræftelse blev åbnet. Gennemgå den aktuelle status, og start handlingen igen.",
        "verification_required": "Firmwaren er forbundet, men modulets vaultede legitimationsoplysning er ikke blevet godkendt i denne opstartssession. Brug Gendan."
      },
      "freshEnrollmentRequired": "Hvert fingeraftryk skal registreres igen på erstatningsmodulet. Eksisterende pladsnumre er ikke til at stole på.",
      "previews": {
        "replace": "RUBISE opretter en ny modulbindingsgeneration. Alle tidligere fingeraftryksoplysninger suspenderes og kræver ny registrering.",
        "verify": "RUBISE godkender det aktuelle modul og sammenligner dets kapacitet, sikkerhedsniveau og komplette pladsbeholdning med den beskyttede post.",
        "recover": "RUBISE prøver først den aktuelle hemmelighed, gemte delvise trinpar og lokale gendannelsesposter, der ikke er sat i karantæne, og som er efterladt af afbrudte handlinger. Disse kontroller er skrivebeskyttede; modulets NVM ændres først, når én af dem er godkendt. Fingeraftryk forbliver blokeret, indtil den endelige verifikation lykkes.",
        "provision": "RUBISE bevarer eksisterende skabeloner, der fysisk er til stede, angiver en privat adgangskode og adresse til modulet, verificerer pladsbeholdningen og binder legitimationsoplysninger til dette modul.",
        "disable": "RUBISE godkender det aktuelle modul, nulstiller dets adgangskode og adresse til fabriksstandard og tillader derefter ældre matchning kun på pladser. Det reducerer beskyttelsen mod udskiftning.",
        "restore_credentials_input": "Indtast en kendt aktuel adgangskode og adresse. RUBISE udfører skrivebeskyttet godkendelse og verifikation af beholdningen, før det tilbyder at gemme noget.",
        "setup_new": "Dette tomme modul blev godkendt med en kendt fabriksprofil. Bekræft, før RUBISE opretter en ny bindingsgeneration og installerer tilfældige beskyttelsesoplysninger.",
        "restore_credentials": "Den indsendte godkendelsestupel blev godkendt i den aktuelle opstartssession. Bekræft det maskerede resultat, før du gendanner vaultposten med kryptering eller beskytter et tomt modul.",
        "delete_slot": "Gennemgå denne ubundne fysiske skabelon, før du sletter den. Bundne legitimationsoplysninger skal fjernes i Legitimationsstyring.",
        "slots": "RUBISE godkender det beskyttede modul og læser dets komplette pladsbeholdning. Det ændrer ikke modulet.",
        "setup_with_templates": "Dette modul, som ses for første gang, blev godkendt med en kendt fabriksprofil og indeholder gemte fingeraftryk. RUBISE beskytter det uden at slette skabeloner og åbner derefter gennemgangen af gemte fingeraftryk.",
        "reconnect_existing": "Beholdningen på det fabriksgodkendte modul matcher præcis denne registrerede læser. RUBISE gendanner den eksisterende beskyttede tupel og bevarer dens binding, generation og tildelinger af legitimationsoplysninger."
      },
      "refreshingStatus": "Opdaterer firmwarestatus…",
      "statusReady": "Fingeraftrykslæserens firmware og Grow-modul er klar til registrering.",
      "credentials": {
        "address": "Aktuel adresse på modulet",
        "password": "Aktuel adgangskode til modulet",
        "addressHelp": "Præcis otte hexadecimale cifre. Standardadresse fra fabrikken: FFFFFFFF.",
        "passwordHelp": "Præcis otte hexadecimale cifre. Den verificeres én gang og returneres aldrig til browseren."
      },
      "appearsFactoryDefault": "Ser ud til at være fabriksstandard",
      "inventoryCount": "Antal verificerede skabeloner: {{count}}",
      "inventoryCount_one": "Antal verificerede skabeloner: {{count}}",
      "detection": {
        "unsupported": "Denne firmware kan ikke udføre beskyttet modulopsætning.",
        "factory_empty": "Ser ud til at være fabriksstandard og tomt. Klar til beskyttet opsætning.",
        "unreachable": "Modulet besvarede ikke de afgrænsede, skrivebeskyttede detekteringsprober.",
        "known_protected": "Den eksisterende vaultede godkendelsestupel godkender dette modul.",
        "ambiguous": "Modulet svarede inkonsekvent. Undersøg diagnostikken, før du ændrer sikkerheden.",
        "credentials_required": "Modulet kommunikerer, men ingen af RUBISEs kendte godkendelsestupler godkender det.",
        "factory_with_templates": "Fabrikslegitimationsoplysningerne godkender, men der findes skabeloner. Opsætning er blokeret, indtil udskiftning eller overtagelse er gennemgået.",
        "known_recoverable": "En gemt godkendelsestupel for den samme modulbinding godkender det. Gendannelse bevarer dets skabeloner, pladser, generation og bindinger for legitimationsoplysninger."
      },
      "credentialResults": {
        "restore_known_binding": "Legitimationsoplysningerne matcher denne læsers betroede modulbinding.",
        "setup_empty": "Legitimationsoplysningerne godkender et tomt modul. RUBISE erstatter dem med nye beskyttede legitimationsoplysninger.",
        "inventory_review_required": "Legitimationsoplysningerne godkender, men beholdningen kan ikke arve denne binding. Brug udskiftning eller gennemgang af overtagelse."
      },
      "credentialsAcknowledgement": "Gem først disse legitimationsoplysninger, når live-godkendelse og verifikation af beholdningen er lykkedes.",
      "credentialsRestored": "Modulets godkendelsesoplysninger blev verificeret og gendannet. Opdater beredskabet før registrering.",
      "setupAcknowledgement": "Jeg forstår, at modulet bliver låst til denne RUBISE-installation, indtil beskyttelsen deaktiveres online.",
      "freshEnrollmentAcknowledgement": "Jeg forstår, at tidligere fingeraftryksbindinger suspenderes, og at hvert fingeraftryk skal registreres igen.",
      "setupWarnings": "Grow-hardware kan ikke bevise, at det er ægte nyt. RUBISE ændrer permanent dette moduls adgangskode og adresse, og de nye legitimationsoplysninger findes kun i det krypterede lokale vault. Standard- eller fabriksindstillede konfigurationer kan ikke bruge det, mens beskyttelsen er aktiveret. Deaktivér beskyttelsen, mens modulet er online, før du flytter det til en anden controller. Hvis både vaulten og modulets legitimationsoplysninger går tabt, kan det kræve gendannelse via leverandøren eller udskiftning af modulet. Opsætningen registrerer eller sletter ikke fingeraftryksskabeloner.",
      "slots": {
        "delete": "Slet",
        "slot": "Plads {{slot}}",
        "empty": "{{count}} tomme pladser",
        "empty_one": "{{count}} tom plads",
        "identifyAssign": "Identificér og tildel",
        "bindingSummary": "{{bound}} bundet · {{unbound}} ubundet",
        "unbound": "Ubunden fysisk skabelon",
        "summary": "{{occupied}} af {{capacity}} pladser er optaget",
        "none": "Modulet har ingen gemte fingeraftrykskabeloner.",
        "bound": "Bundet til {{name}}. Fjern den i Legitimationsstyring.",
        "deleted": "Den gemte fingeraftryksplads blev slettet, og den verificerede beholdning blev opdateret.",
        "deleteWarning": "Slette fingeraftrykskabelonen, der er gemt på fysisk plads {{slot}}? Det kan ikke fortrydes."
      },
      "uiStates": {
        "ready": "Klar",
        "checking": "Kontrollerer modul",
        "reviewTemplates": "Gennemgå gemte fingeraftryk",
        "reconnecting": "Forbinder automatisk igen",
        "replacementRequired": "Gennemgang af udskiftning påkrævet",
        "reconnectRequired": "Bekræftelse af ny forbindelse påkrævet"
      },
      "reconciliation": {
        "ready": "Modulet blev verificeret automatisk.",
        "recovered": "Afbrudt modulbeskyttelse blev gendannet automatisk.",
        "factory_empty": "Dette modul ser ud til at være fabriksstandard og er klar til opsætning.",
        "unreachable": "Modulet besvarede ikke de afgrænsede godkendelseskontroller.",
        "ambiguous": "Modulet svarede, men dets tilstand kunne ikke klassificeres sikkert.",
        "disable_completed": "Den afbrudte handling til deaktivering af beskyttelse blev gennemført automatisk.",
        "inventory_mismatch": "Beholdningen af gemte fingeraftryk matcher ikke dette registrerede modul.",
        "credentials_required": "Modulet kommunikerer, men ingen kendt godkendelsestupel godkender.",
        "factory_with_templates": "Dette modul ser ud til at være fabriksstandard og indeholder gemte fingeraftryk, der skal gennemgås.",
        "factory_reconnect_required": "Det registrerede modul bruger fabriksgodkendelse og kræver bekræftelse af ny forbindelse.",
        "known_protected": "Den registrerede RUBISE-godkendelsestupel blev godkendt.",
        "unsupported": "Den installerede firmware understøtter ikke dette afstemningsforløb.",
        "known_recoverable": "En gemt gendannelsesoplysning blev godkendt. Bekræft gendannelsen, før du bruger denne læser."
      }
    },
    "companion": {
      "unassigned": "Ikke tildelt",
      "assignedUser": "Tildelt RUBISE-bruger",
      "chooseUser": "Vælg en bruger",
      "status": {
        "ready": "Klar",
        "notReady": "Ikke klar"
      },
      "actions": {
        "disarm": "Frakobl",
        "arm_home": "Tilkobl hjemme",
        "arm_away": "Tilkobl ude",
        "arm_night": "Tilkobl nat",
        "arm_vacation": "Tilkobl ferie",
        "arm_custom_bypass": "Tilkobl med tilpasset omgåelse"
      },
      "profiles": {
        "personal": "Personlig",
        "notification_only": "Kun underretninger",
        "shared_alarm_interface": "Alarmpanel"
      },
      "capabilities": {
        "supported": "Understøttet",
        "unsupported": "Ikke understøttet",
        "unknown": "Funktion ukendt"
      },
      "check": "Kontrollér beredskab",
      "reason": "Beredskab: {{reason}}",
      "configure": "Konfigurer sikkerhed",
      "usageProfile": "Profil for enhedsbrug",
      "dialogTitle": "Sikre handlinger — {{name}}",
      "policies": {
        "inherit": "Nedarv global politik",
        "secure_device_with_pin_fallback": "Sikker enhed, med PIN som reserve",
        "rubise_pin": "RUBISE PIN",
        "secure_device": "Sikker enhedsgodkendelse"
      },
      "title": "Personlige Companion-enheder",
      "pinFallback": "Tillad RUBISE PIN som reserve",
      "defaultPolicy": "Standardpolitik for beskyttede handlinger",
      "userSummary": "{{count}} tildelte Companion-enheder",
      "userSummary_one": "{{count}} tildelt Companion-enhed",
      "saved": "Sikkerheden for Companion-enheden blev gemt.",
      "profileHelp": {
        "notification_only": "Modtager kun underretninger og kan ikke godkende beskyttede handlinger.",
        "personal": "En enhed, der styres af én tildelt bruger. Egnet til sikker enhedsgodkendelse.",
        "shared_alarm_interface": "En delt alarmkontrol. Den kan modtage underretninger, men kan ikke fremstå som én bruger ved sikker godkendelse."
      },
      "empty": "Der er ikke registreret nogen Companion-underretningsmål. Find først ét under Enheder.",
      "sosUnchanged": "Kvittering og afslutning af SOS beholder deres eksisterende RUBISE PIN- og betroede-enhedspolitikker; denne indstilling udvider ikke SOS-myndigheden.",
      "securityWarning": "Tildel kun en personlig enhed, som denne bruger styrer. Delte alarmtablets og enheder, der kun modtager underretninger, kan ikke godkende beskyttede handlinger.",
      "pinFallbackHelp": "Generér den eksisterende PIN-handling, når sikker godkendelse ikke trygt kan tilbydes. En sikkerhedsmismatch eller et replay falder aldrig tilbage, efter der er trykket på knappen.",
      "secureApprovalHelp": "Lad denne personlige enhed godkende en egnet underretningshandling efter enhedens godkendelse. Tilladelsen er til engangsbrug, kortvarig og bundet til denne enhed, bruger, handling og hændelse.",
      "description": "Tildel betroede Companion-underretningsmål til RUBISE-brugere, og vælg, hvordan beskyttede alarmhandlinger godkendes. Legitimationsstyring er den ansvarlige kilde for dette sikkerhedsforhold.",
      "unassign": "Fjern tildeling af enhed",
      "actionOverrides": "Tilsidesættelser pr. handling",
      "secureApproval": "Sikker enhedsgodkendelse",
      "ready": "Sikker enhedsgodkendelse er klar.",
      "notReady": "Sikker enhedsgodkendelse er ikke klar: {{reason}}."
    },
    "errors": {
      "haReaderAddFailed": "Home Assistant-læseren kunne ikke tilføjes.",
      "defaultsSaveFailed": "Standarderne for legitimationsoplysninger kunne ikke gemmes.",
      "activityLoadFailed": "Aktivitet med legitimationsoplysninger kunne ikke indlæses.",
      "readerPolicySaveFailed": "Læserpolitikken for legitimationsoplysninger kunne ikke gemmes.",
      "readerRestoreFailed": "Læseren af legitimationsoplysninger kunne ikke gendannes.",
      "enrollmentFailed": "Registreringen af legitimationsoplysninger kunne ikke gennemføres.",
      "bindingSaveFailed": "Læserbindingen for legitimationsoplysninger kunne ikke gemmes.",
      "haDiscoveryFailed": "Opdagelsen af Home Assistant-læsere kunne ikke gennemføres.",
      "esphomeDiscoveryFailed": "Opdagelsen af ESPHome-læsere kunne ikke gennemføres.",
      "policyTestFailed": "Testen af politikken for legitimationsoplysninger kunne ikke gennemføres.",
      "bindingRemoveFailed": "Læserbindingen for legitimationsoplysninger kunne ikke fjernes.",
      "activityCleanupFailed": "Oprydning af aktivitet med legitimationsoplysninger kunne ikke gennemføres.",
      "fingerprintPreviewFailed": "Eksempelvisningen af fingeraftryksbeskyttelse kunne ikke indlæses.",
      "enrollmentStatusFailed": "Status for registrering af legitimationsoplysninger kunne ikke opdateres.",
      "fingerprintOperationFailed": "Handlingen for fingeraftryksbeskyttelse kunne ikke gennemføres.",
      "readerLifecycleFailed": "Ændringen af livscyklussen for læseren af legitimationsoplysninger kunne ikke gennemføres.",
      "alarm_not_disarmed": "Frakobl alarmen, før du starter en test.",
      "test_busy": "En anden test eller registrering er i gang. Prøv igen, når den er færdig."
    },
    "capability": {
      "untrusted": "Ikke betroet",
      "identity_only": "Kun identificér",
      "authentication": "Godkendelse",
      "direct_action": "Direkte handling"
    },
    "actionTags": {
      "title": "Tags, der kører handlinger",
      "count_one": "{{count}} tag",
      "count": "{{count}} tags",
      "edit": "Rediger i Opskrifter",
      "purpose": "Hvad skal det bruges til?",
      "person": "Vise, hvem nogen er",
      "personHelp": "Et tag, et kort eller en finger, der slår alarmen til og fra som den person.",
      "actions": "Køre handlinger",
      "actionsHelp": "Et klistermærke eller en kode, der slukker lyset, tilkobler nattilstand og mere. Du sætter det op under Opskrifter.",
      "homeAssistantTitle": "Tags i Home Assistant",
      "homeAssistantHelp": "RUBISE har ingen indstillinger for disse. Home Assistant bruger dem måske allerede i en automatisering.",
      "giveActions": "Giv det handlinger",
      "makePersonal": "Gør det personligt",
      "open": "Vis dette tag",
      "loadFailed": "Tags i Home Assistant kunne ikke indlæses.",
      "labelFailed": "Etiketten kunne ikke åbnes."
    }
  },
  "mqttReliability": {
    "queueDepth": "Beskeder i kø",
    "overflow": "Droppede beskeder",
    "expired": "Udløbne kommandoer",
    "duplicates": "Dubletkommandoer",
    "retainedState": "Gemt broker-tilstand",
    "retainedPolicy": "Gemte broker-aflæsninger",
    "ignore": "Ignorer gemte aflæsninger",
    "cleanup": "Afventende emneoprydning",
    "state_only": "Vis kun gemt tilstand",
    "trigger": "Lad gemte aflæsninger udløse handlinger"
  },
  "cameras": {
    "previewOff": "Automatisk eksempelbillede slået fra",
    "genericMediaOnly": "Generisk kamera udgiver video, ikke detekteringshændelser. Kameratilstanden 'idle' angiver ikke bevægelse eller en person. Tilføj en leverandør- eller ONVIF-detekteringskilde, eller vælg en eksisterende HA-entitet nedenfor.",
    "availableDetectionSources": "Detekteringskilder i Home Assistant",
    "chooseDetectionSource": "Vælg en detekteringskilde",
    "sameDevice": "Samme enhed",
    "sameDeviceSources": "ikke-tilknyttede kilder på denne HA-enhed",
    "noPublishedSources": "Home Assistant har ikke udgivet nogen detekteringsentiteter. Et kamerabillede alene kan ikke levere persondetektering.",
    "catalogSafety": "Nye kilder starter kun som diagnostik. Vælg en nøjagtig personkilde og en alarmzone, før du aktiverer brug i alarmen.",
    "refreshPartial": "Ændringen er muligvis gemt, men kamerastatus kunne ikke opdateres. Opdater siden, før du prøver igen.",
    "snapshotSourceFailed": "Home Assistant kunne ikke hente et stillbillede. Kontrollér kameraets Still Image URL eller streamkilde i Home Assistant.",
    "snapshotNotSupported": "Dette kamera har ingen fungerende snapshotkilde. Konfigurer en udbyder af stillbilleder i Home Assistant, eller brug ONVIF-snapshots.",
    "attention": "Kræver opmærksomhed",
    "available": "Tilgængelig",
    "unavailable": "Utilgængelig",
    "configure": "Konfigurer",
    "save": "Gem",
    "close": "Luk",
    "enable": "Aktivér",
    "disable": "Deaktivér",
    "exclude": "Udeluk",
    "restore": "Gendan",
    "forget": "Glem",
    "reconcile": "Opdater funktioner",
    "lifecycle": {
      "managed": "Administreret",
      "disabled": "Deaktiveret",
      "excluded": "Udelukket"
    },
    "zone": "Zone",
    "destination": {
      "diagnostics": "Kun diagnostik",
      "ignore": "Ignorer",
      "alert_only": "Kun advarsel",
      "alarm_sensor": "Alarmsensor"
    },
    "type": {
      "motion": "Bevægelse",
      "occupancy": "Tilstedeværelse",
      "sound": "Lyd",
      "tamper": "Sabotage",
      "custom": "Brugerdefineret",
      "pet": "Kæledyr",
      "person": "Person",
      "vehicle": "Køretøj",
      "package": "Pakke",
      "doorbell": "Dørklokke",
      "intrusion": "Indtrængen",
      "crying": "Baby græder",
      "glass_break": "Glasknusning",
      "scene_change": "Scenændring",
      "line_crossing": "Overskridelse af linje",
      "health_problem": "Kameraproblem"
    },
    "title": "Kameraer",
    "onvif": {
      "up": "Vip op",
      "zoom_in": "Zoom ind",
      "username": "Brugernavn",
      "password": "Adgangskode",
      "left": "Panorér til venstre",
      "zoom_out": "Zoom ud",
      "right": "Panorér til højre",
      "down": "Vip ned",
      "port": "ONVIF-port",
      "add": "Tilføj kamera",
      "topics": "hændelsesemner",
      "ptzAvailable": "PTZ tilgængelig",
      "profiles": "medieprofiler",
      "test": "Test forbindelse",
      "select": "Brug dette kamera",
      "ptzUnavailable": "Ingen PTZ-funktion",
      "probeReady": "Forbindelsen er verificeret",
      "relink": "Forbind ONVIF-kamera igen",
      "discover": "Find lokale kameraer",
      "title": "Tilføj direkte ONVIF-kamera",
      "host": "Lokal IP-adresse for kameraet",
      "name": "Visningsnavn (valgfrit)",
      "ptzControls": "Kameraets panorering, hældning og zoom",
      "safeDefaults": "Hændelsesemner starter kun som diagnostik. Vælg udtrykkeligt et alarminput efter registreringen.",
      "clockProblem": "Kameraets ur går forkert eller kan ikke læses, så RUBISE ignorerer dets registreringer. Indstil kameraets dato og klokkeslæt, og kontrollér derefter en live registrering.",
      "haTransportGuidance": "Åbn Indstillinger > Enheder og tjenester > ONVIF > Konfigurer i Home Assistant. Til Tapo C200 skal du først prøve RTSP-transport UDP; UDP multicast leverede også Person-hændelser i én test, mens TCP/HTTP ikke gjorde. RTSP-transporten styrer videoen, så verificér en live Person-hændelse for hvert kamera, før du bruger det i alarmen."
    },
    "stopTest": "Stop test",
    "alertOnly": "Kun advarsel",
    "working": "Arbejder...",
    "openCamera": "Åbn kamera",
    "name": "Kameranavn",
    "destinationLabel": "Brug i RUBISE",
    "add": "Administrer kamera",
    "takeSnapshot": "Tag snapshot",
    "alarmSensors": "Kamerasensorer",
    "lastDetection": "Seneste detektering",
    "detectionType": "Detekteringstype",
    "managed": "Administrerede kameraer",
    "candidates": "Home Assistant-kameraer",
    "test": "Test detekteringer",
    "group": {
      "home_assistant": "Home Assistant-kameraer",
      "onvif": "Direkte ONVIF-kameraer",
      "manual": "Generiske / manuelle kameraer",
      "unavailable": "Utilgængelig / kræver reparation"
    },
    "discover": "Find kameraer",
    "noMedia": "Ingen kameraentitet",
    "detectionSource": "Detekteringsentitet",
    "snapshotLoading": "Indlæser snapshot",
    "addManual": "Tilføj kamerakilde",
    "sourceEventType": "Kildens hændelsestype",
    "onvifTopic": "ONVIF-hændelsesemne",
    "keepZone": "Behold nuværende zone",
    "detections": "Detekteringskanaler",
    "mapTopic": "Tilføj som diagnostik",
    "testObserved": "Observerede detekteringer",
    "addDetection": "Tilføj detekteringskilde",
    "unknownTopics": "Ikke-tilknyttede ONVIF-emner",
    "snapshotAlt": "Snapshot til kameraopsætning",
    "saved": "Kameraindstillinger gemt.",
    "identity": "Stabil kildeidentitet",
    "empty": "Ingen kameraer administreres endnu.",
    "cameraEntity": "Home Assistant-kameraentitet (valgfri)",
    "errors": {
      "onvif_ptz_busy": "En anden PTZ-bevægelse er i gang.",
      "onvif_credentials_invalid": "Indtast kameraets brugernavn og adgangskode.",
      "onvif_endpoint_invalid": "Indtast en gyldig lokal ONVIF-vært og -port.",
      "onvif_connect_timeout": "ONVIF-kameraet svarede ikke i tide.",
      "onvif_ptz_failed": "PTZ-kommandoen mislykkedes. Detekteringen påvirkes ikke.",
      "onvif_endpoint_already_managed": "Dette ONVIF-endepunkt administreres allerede af RUBISE.",
      "sensor_binding_conflict": "Denne entitet er allerede bundet til en anden administreret sensor.",
      "camera_zone_required": "Vælg en zone, før du bruger denne detektering til alarmen.",
      "camera_test_already_active": "En test af kameradetektering kører allerede. Stop den først.",
      "onvif_discovery_failed": "ONVIF-opdagelsen mislykkedes; indtast kameraets adresse manuelt.",
      "camera_detection_entity_missing": "Detekteringsentiteten er ikke tilgængelig i Home Assistant i øjeblikket.",
      "onvif_probe_busy": "For mange test af kameraforbindelse kører. Prøv igen om lidt.",
      "onvif_ptz_unsupported": "Denne kameraprofil understøtter ikke sikker kontinuerlig PTZ-bevægelse.",
      "camera_detection_source_conflict": "Denne detekteringskilde er allerede tildelt en anden kamerakanal.",
      "camera_save_failed": "Kamerakonfigurationen kunne ikke gemmes. Ingen ændringer blev anvendt.",
      "onvif_discovery_unavailable": "Lokal ONVIF-opdagelse er utilgængelig; indtast kameraets adresse manuelt.",
      "onvif_connect_failed": "Kunne ikke oprette forbindelse til ONVIF-kameraet. Kontrollér dets adresse og legitimationsoplysninger.",
      "camera_event_type_required": "Indtast den nøjagtige hændelsestype for kilden, før du bruger denne hændelse til advarsler eller alarmer.",
      "onvif_already_in_home_assistant": "Dette ONVIF-kamera er allerede konfigureret i Home Assistant. Brug i stedet dets HA-entiteter.",
      "onvif_dependency_unavailable": "Det valgfri ONVIF-bibliotek kunne ikke installeres. Home Assistant-kameradetekteringer påvirkes ikke.",
      "onvif_ptz_stop_failed": "PTZ-stopkommandoen mislykkedes. Kontrollér kameraets position; timeouten på enheden bør stoppe bevægelsen."
    },
    "onvifItem": "ONVIF-hændelseselement (nøjagtigt input, f.eks. ishuman)",
    "snapshotPrivacy": "Dette eksempelbillede til opsætning gemmes ikke af RUBISE.",
    "error": "Kameraoperationen kunne ikke gennemføres.",
    "snapshotUnavailable": "Home Assistant leverer ikke en snapshotproxy til dette kamera.",
    "forgetConfirm": "Glemme dette kamera og eventuelle gemte direkte ONVIF-legitimationsoplysninger?",
    "snapshotFailed": "Snapshotanmodningen mislykkedes; kameradetekteringen påvirkes ikke.",
    "noDetections": "Ingen detekteringskilder er konfigureret. Tilføj en understøttet Home Assistant-entitet.",
    "discoveryUnavailable": "Kameraopdagelse er utilgængelig. Administrerede kameradetekteringer forbliver aktive.",
    "intro": "Brug kameradetekteringer som alarmsensorer og advarsler. Home Assistant håndterer live video.",
    "manualMediaNote": "Kilder, der kun leverer video, giver ingen detekteringer. Bind en binary sensor- eller hændelsesentitet til brug i alarmen.",
    "monitor": "Overvåg",
    "manage": "Administrer",
    "previous": "Forrige",
    "next": "Næste",
    "seconds": "sekunder",
    "off": "Fra",
    "detectedAt": "Registreret",
    "capturedAt": "Optaget",
    "refreshPreview": "Opdater stillbillede",
    "noPreview": "Intet eksempelbillede endnu",
    "captureFailed": "Optagelsen mislykkedes",
    "eventStills": "Stillbilleder fra detekteringer",
    "captureInterval": "Automatisk eksempelbillede",
    "noEventStills": "Ingen stillbilleder fra detekteringer",
    "captureQueued": "Optagelse af stillbillede sat i kø.",
    "eventStillAlt": "Stillbillede fra kameradetektering",
    "captureOnDetection": "Tag et stillbillede ved denne detektering",
    "actionsMore": "Flere handlinger",
    "overview": "Oversigt",
    "diagnostics": "Diagnostik",
    "useForAlerts": "Sensoradvarsler",
    "useForAlarm": "Alarmudløser",
    "observedLive": "Live aktivitet observeret",
    "inferredType": "Type udledt af navnet",
    "advertisedOnly": "Tilgængelig, endnu ikke observeret",
    "addOrRepairSource": "Tilføj eller reparér en detekteringskilde",
    "advancedSource": "Kildedetaljer og manuel tilknytning",
    "neverObserved": "Ingen detekteringsaktivitet registreret endnu",
    "motionWarning": "Generisk bevægelse kan udløses af insekter, kæledyr eller kameraets følsomhed. Verificér rigtige hændelser, før du bruger den til alarmen.",
    "access": "Mobiladgang",
    "mobileControls": "Mobile kamerakontroller",
    "mobileAccess": "Hvem kan se dette kamera",
    "mobileAccessModes": {
      "admin_only": "Kun administratorer",
      "all": "Alle mobilprofiler",
      "restricted": "Kun valgte brugere"
    },
    "mobileAccessAllow": "Tilladte brugere",
    "mobileAccessMode": "Visningspolitik",
    "mobileAccessDeny": "Udelukkede brugere",
    "addCatalogDetection": "Tilføj fra katalog",
    "addManualDetection": "Tilføj manuelt"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "Lager {used}; gendannelse {recovery}; ledigt {free}",
      "capacityForecast": "Journalvækst {daily}/dag; reservens rækkevidde {days} dage (ingen genvinding)",
      "capacityWarning": "Lageret kan nå sin journalreserve inden for 7 dage.",
      "pendingMutations": "Afventer {count}; anslået størrelse {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "Eksporten overholder importørens grænser.",
      "importWarning": "Eksporten er tæt på eller uden for importørens grænser, eller kompatibiliteten er ukendt.",
      "importNearLimit": "Eksporten overholder grænserne, men er tæt på en størrelsesgrænse for importøren.",
      "importIncompatible": "Eksporten overholder ikke importørens nuværende grænser eller skema.",
      "importUnknown": "Eksportens kompatibilitet er ukendt, fordi HTTP-grænsen ikke er tilgængelig."
    }
  }
};
