export default {
  "meta": {
    "id": "nb",
    "label": "Norwegian Bokmål",
    "nativeLabel": "Norsk bokmål",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "RUBISE Home Alarm-panelet kunne ikke lastes."
    },
    "tabs": {
      "overview": "Oversikt",
      "users": "Brukere",
      "modes": "Moduser",
      "zones": "Soner",
      "sensors": "Sensorer",
      "rfBridge": "RF Bridge",
      "devices": "Enheter",
      "recipes": "Oppskrifter",
      "esphomeManager": "ESPHome-behandler",
      "notifications": "Varsler",
      "sensorAlerts": "Sensorvarsler",
      "system": "System",
      "mqttManager": "MQTT-behandler",
      "help": {
        "overview": "Gjeldende alarmstatus og oppsettssammendrag.",
        "users": "PIN-koder, roller og legitimasjon.",
        "modes": "Atferd for aktiveringsmoduser.",
        "zones": "Sensorgrupper og områder.",
        "sensors": "Administrerte alarmsensorer.",
        "sensorAlerts": "Varselregler per sensor.",
        "notifications": "Varslingsenheter, grupper og regler.",
        "recipes": "Handlinger som utløses av alarmen, og tidsplaner.",
        "devices": "Finn Home Assistant-entiteter.",
        "mqttManager": "MQTT-bro og oppdagelse.",
        "rfBridge": "Paring og diagnostikk av integrerte RF-sensorer.",
        "esphomeManager": "ESPHome-enheter og YAML-bygger.",
        "system": "Globale innstillinger.",
        "alarmCard": "Tilpass alarmkortet i dashbordet og oppsettshjelperen.",
        "sos": "Stille tvang, panikkilder og nødhendelser."
      },
      "alarmCard": "Alarmkort",
      "sos": "SOS / Tvang"
    },
    "common": {
      "actions": "Handlinger",
      "add": "Legg til",
      "adding": "Legger til...",
      "advancedMode": "Avansert modus",
      "alarm": "Alarm",
      "all": "Alle",
      "apply": "Bruk",
      "available": "tilgjengelig",
      "bindings": "kobling(er)",
      "cancel": "Avbryt",
      "close": "Lukk",
      "change": "Endre",
      "clear": "Tøm",
      "confirm": "Bekreft",
      "conflict": "Innstillingene ble endret et annet sted. Oppdater og se gjennom før du lagrer.",
      "continue": "Fortsett",
      "copy": "Kopier",
      "copied": "kopiert",
      "delete": "Slett",
      "disable": "Deaktiver",
      "diagnostics": "Diagnostikk",
      "disabled": "deaktivert",
      "duplicate": "Dupliser",
      "edit": "Rediger",
      "enable": "Aktiver",
      "enabled": "aktivert",
      "error": "Feil",
      "export": "Eksporter",
      "import": "Importer",
      "inactive": "Inaktiv",
      "active": "Aktiv",
      "id": "ID",
      "language": "Språk",
      "loading": "Laster",
      "managed": "Administrert",
      "no": "Nei",
      "never": "aldri",
      "none": "Ingen",
      "refresh": "Oppdater",
      "reload": "Last inn på nytt",
      "remove": "Fjern",
      "replace": "Erstatt",
      "retry": "Prøv igjen",
      "reset": "Tilbakestill",
      "resetStats": "Tilbakestill statistikk",
      "save": "Lagre",
      "saved": "Lagret",
      "saving": "Lagrer...",
      "search": "Søk",
      "settings": "Innstillinger",
      "showAll": "Vis alle ({{count}})",
      "showAll_one": "Vis alle ({{count}})",
      "showLess": "Vis færre",
      "unavailable": "utilgjengelig",
      "unknown": "Ukjent",
      "unsaved": "Ulagret",
      "validate": "Valider",
      "yes": "Ja",
      "states": {
        "disarmed": "Deaktivert",
        "armed_home": "Aktivert hjemme",
        "armed_away": "Aktivert borte",
        "armed_night": "Aktivert natt",
        "armed_vacation": "Aktivert ferie",
        "armed_custom_bypass": "Aktivert tilpasset omgåelse",
        "arming_home": "Aktiverer hjemme",
        "arming_away": "Aktiverer borte",
        "arming": "Aktiverer",
        "pending": "Venter",
        "triggered": "Utløst",
        "sos_triggered": "SOS / Tvang utløst",
        "sos_cleared": "SOS / Tvang avsluttet"
      },
      "print": "Skriv ut",
      "deleteConfirm": "Slette {{name}}?",
      "help": "Hjelp",
      "enabledLabel": "Aktivert",
      "disabledLabel": "Deaktivert",
      "typeToConfirm": "Skriv inn frasen for å bekrefte",
      "ok": "OK",
      "hide": "Skjul"
    },
    "errors": {
      "unexpected": "Det oppstod en uventet feil",
      "loadConfig": "Kunne ikke laste konfigurasjonen",
      "panelSectionFailed": "Panelseksjonen kunne ikke lastes",
      "saveFailed": "Lagring mislyktes",
      "adminPinRequired": "Administrator-PIN kreves for denne endringen",
      "reloadFailed": "Omlasting mislyktes",
      "actionFailed": "Handlingen mislyktes",
      "sectionFailedToLoad": "Panelseksjonen kunne ikke lastes",
      "sectionFailedToRender": "Panelseksjonen kunne ikke gjengis",
      "configReloadFailed": "Omlasting av konfigurasjonen mislyktes",
      "retry": "Prøv igjen",
      "reloadPanel": "Last panelet inn på nytt",
      "resumeRecovered": "Panelet ble gjenopprettet etter at nettleseren gjenopptok",
      "activeTabUnavailable": "Den aktive seksjonen er ikke lenger tilgjengelig",
      "adminPinTitle": "Bekreft med administrator-PIN",
      "admin_pin_required": "Administrator-PIN kreves for denne endringen",
      "transitionRecovered": {
        "title": "Alarmovergangen er gjenopprettet",
        "message": "Den forrige aktiveringen ble ikke fullført, og alarmen ble satt tilbake til Deaktivert."
      },
      "adminPinNotEntered": "Ikke lagret. Denne endringen krever en administrator-PIN.",
      "adminPinWrong": "Ikke lagret. Administrator-PIN-koden er feil.",
      "door_side_unknown": "RUBISE hørte ikke døren tydelig. Åpne eller lukk den én gang, og svar på nytt.",
      "integrated_rf_bridge_disabled": "RF Bridge er av. Slå den på i RF Bridge-innstillingene.",
      "notifications_disabled": "Varsler er slått av. Slå dem på under Varsler.",
      "notification_device_disabled": "Denne enheten mottar ikke RUBISE-varsler ennå. Aktiver den først.",
      "no_enabled_notification_targets": "Ingen enhet er aktivert for varsler ennå.",
      "pin_already_in_use": "Denne PIN-koden er allerede i bruk. Velg en annen.",
      "invalid_pin_format": "En PIN-kode har 4 til 10 sifre."
    },
    "overview": {
      "currentState": "Gjeldende tilstand",
      "armDisarm": "Aktiver / Deaktiver",
      "dashboards": "Dashbord",
      "enterPin": "Skriv inn PIN",
      "pinRequired": "PIN kreves",
      "submit": "Send",
      "cancelAction": "Avbryt",
      "noActiveZones": "Ingen aktive soner",
      "sensorsOnline": "Sensorer online",
      "zonesCovered": "Soner dekket",
      "recentActivity": "Nylig aktivitet",
      "cards": {
        "notificationTargets": "Varslingsmål",
        "sensorSummary": "Sensorsammendrag",
        "systemSetup": "Systemoppsett",
        "automationSummary": "Automatiseringssammendrag",
        "companionTargets": "Companion-varslingsmål",
        "cameras": "Administrerte kameraer"
      },
      "metrics": {
        "enabled": "Aktivert",
        "available": "Tilgjengelig",
        "unavailable": "Utilgjengelig",
        "total": "Totalt",
        "managed": "Administrert",
        "known": "Kjent",
        "alerts": "Varsler",
        "armModes": "Aktiveringsmoduser",
        "visibleZones": "Synlige soner",
        "admins": "Administratorer",
        "otherUsers": "Andre brukere",
        "alarmActions": "Alarmhandlinger",
        "inputAdapters": "Inndataadaptere",
        "schedules": "Tidsplaner",
        "targets": "Mål",
        "alertRules": "Varselregler",
        "users": "Brukere",
        "reactions": "Reaksjoner",
        "actionSchedules": "Handlingsplaner",
        "vacationSchedules": "Ferieplaner",
        "alarmSchedules": "Alarmplaner",
        "paired": "Paret",
        "warnings": "Advarsler",
        "bursts": "Utbrudd",
        "runtime": "Kjøretid",
        "devices": "Enheter",
        "panels": "Paneler"
      },
      "status": {
        "allTargetsReachable": "Alle aktiverte mål er tilgjengelige",
        "noEnabledTargets": "Ingen aktiverte varslingsmål",
        "noActiveSensorAlerts": "Ingen aktive sensorvarsler",
        "historyPanelEnabled": "Historikkpanelet er aktivert",
        "historyPanelDisabled": "Historikkpanelet er deaktivert",
        "noAutomationRecipes": "Ingen konfigurerte automatiseringsoppskrifter",
        "moreUnavailable": "{{count}} til utilgjengelige",
        "moreUnavailable_one": "{{count}} til utilgjengelig",
        "armModesEnabled": "{{count}} aktiveringsmoduser på",
        "armModesEnabled_one": "{{count}} aktiveringsmodus på",
        "usersGuests": "{{users}} brukere, {{guests}} gjester",
        "reactionsSchedules": "{{reactions}} reaksjoner, {{schedules}} tidsplaner",
        "targetsCount": "{{count}} mål",
        "targetsCount_one": "{{count}} mål",
        "knownSensorsCount": "{{count}} kjente sensorer",
        "knownSensorsCount_one": "{{count}} kjent sensor",
        "sensorAlertsCount": "{{count}} sensorvarsler",
        "sensorAlertsCount_one": "{{count}} sensorvarsel",
        "actionTargetsCount": "{{count}} handlingsmål",
        "actionTargetsCount_one": "{{count}} handlingsmål"
      },
      "hero": {
        "title": "Gjeldende alarmstatus",
        "description": "Oversikt er et dashbord for status og navigasjon. Bruk Smart alarmkort for å aktivere og deaktivere.",
        "ready": "Klar",
        "protected": "Beskyttet",
        "pending": "Aktiverer eller venter",
        "triggered": "Alarm utløst",
        "triggeredBy": "Utløst av {{sensor}}",
        "exitDelay": "Utgangsforsinkelse: {{seconds}} s",
        "entryDelay": "Inngangsforsinkelse: {{seconds}} s",
        "waiting": "Venter på oppdatering",
        "lastActivity": "Siste aktivitet: {{sensor}} · {{time}}",
        "noActivity": "Ingen nylig sensoraktivitet"
      },
      "actions": {
        "openAlarmCard": "Åpne alarmkort",
        "openHistory": "Åpne Historikk",
        "enableHistory": "Aktiver Historikk",
        "openNotifications": "Åpne Varsler",
        "openSensors": "Åpne Sensorer",
        "openSensorAlerts": "Åpne Sensorvarsler",
        "openSystem": "Åpne System",
        "openUsers": "Åpne Brukere",
        "openRecipes": "Åpne Oppskrifter",
        "openRfBridge": "Åpne RF Bridge",
        "openEspHome": "Åpne ESPHome-behandler"
      },
      "tones": {
        "ok": "OK",
        "info": "Info",
        "warn": "Krever oppmerksomhet",
        "critical": "Kritisk",
        "neutral": "Status"
      },
      "health": {
        "title": "Systemhelse",
        "description": "Kompakte statuskort for de viktigste delsystemene i RUBISE Home Alarm.",
        "notifications": {
          "title": "Varslingsmål",
          "ok": "Alle aktiverte mål er tilgjengelige",
          "unavailable": "{{count}} mål utilgjengelige",
          "unavailable_one": "{{count}} mål utilgjengelig",
          "disabled": "Varsler er deaktivert"
        },
        "sensors": {
          "title": "Sensorsammendrag",
          "ok": "Ingen aktive sensorer rapportert",
          "active": "{{count}} aktive sensorer",
          "active_one": "{{count}} aktiv sensor"
        },
        "system": {
          "title": "Systemoppsett",
          "ok": "Kjerneoppsettet ser klart ut",
          "historyOff": "Historikkpanelet er deaktivert"
        },
        "automation": {
          "title": "Automatiseringssammendrag",
          "summary": "{{reactions}} reaksjoner · {{schedules}} tidsplaner",
          "invalid": "{{count}} ugyldige tidsplaner",
          "invalid_one": "{{count}} ugyldig tidsplan"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "Kjøretid aktiv",
          "enabled": "Aktivert, venter på aktivitet",
          "disabled": "Integrert RF Bridge er deaktivert"
        },
        "esphome": {
          "title": "ESPHome-behandler",
          "summary": "{{count}} administrerte enheter",
          "summary_one": "{{count}} administrert enhet",
          "empty": "Ingen administrerte enheter"
        }
      },
      "attention": {
        "title": "Krever oppmerksomhet",
        "description": "Elementer det kan handles på, med tydelig årsak og konsekvens.",
        "notificationsDisabled": {
          "title": "Varsler er deaktivert",
          "description": "RUBISE er konfigurert til ikke å sende varsler.",
          "reason": "Den globale bryteren for Varsler er av.",
          "impact": "Alarm-, SOS- og sensorvarselhendelser kan fortsatt bli registrert, men ingen blir varslet via konfigurerte mål."
        },
        "noNotificationTargets": {
          "title": "Ingen varslingsmål er konfigurert",
          "description": "Det finnes ingen mottaker for levering av varsler.",
          "reason": "Ingen mobilapp, varslingstjeneste eller egendefinert hendelsesmål er konfigurert.",
          "impact": "Selv om varsler er aktivert, har RUBISE ingen steder å sende alarm- eller sensorvarselmeldinger."
        },
        "notificationUnavailable": {
          "title": "{{count}} varslingsmål utilgjengelige",
          "title_one": "{{count}} varslingsmål utilgjengelig",
          "description": "Ett eller flere aktiverte varslingsmål kan for øyeblikket ikke nås.",
          "reason": "{{count}} aktiverte mål rapporterer utilgjengelig eller manglende tilgjengelighet.",
          "reason_one": "{{count}} aktivert mål rapporterer utilgjengelig eller manglende tilgjengelighet.",
          "impact": "Viktige alarm- eller sensorvarsler når kanskje ikke fram til alle tiltenkte enheter eller tjenester."
        },
        "noManagedSensors": {
          "title": "Ingen administrerte alarmsensorer",
          "description": "Alarmen har ingen administrert sensorbeholdning å vurdere.",
          "reason": "Ingen sensorer administrert av RUBISE er konfigurert.",
          "impact": "Soner og alarmmoduser kan ikke beskytte hjemmet før sensorer er lagt til og tildelt."
        },
        "activeSensors": {
          "title": "{{count}} aktive sensorer",
          "title_one": "{{count}} aktiv sensor",
          "description": "Sensorer er aktive så lenge alarmtilstanden gjør dem relevante.",
          "reason": "Alarmen er aktivert, aktiverer, venter eller er utløst, og {{count}} sensorer er aktive.",
          "reason_one": "Alarmen er aktivert, aktiverer, venter eller er utløst, og {{count}} sensor er aktiv.",
          "impact": "Åpne eller aktive sensorer kan påvirke beredskap, inngangs-/utgangsforsinkelse eller gjeldende utløsningskontekst."
        },
        "sensorAlertsDisabled": {
          "title": "Sensorvarsler er konfigurert, men deaktivert",
          "description": "Varsler om stille tilstedeværelse er konfigurert, men vil ikke utløses.",
          "reason": "{{count}} sensorvarselregler finnes mens funksjonen Sensorvarsler er deaktivert.",
          "reason_one": "{{count}} sensorvarselregel finnes mens funksjonen Sensorvarsler er deaktivert.",
          "impact": "Hovedalarmen er uendret, men disse reglene, som bare varsler, sender ikke varsel når tilhørende sensorer eller soner blir aktive."
        },
        "historyDisabled": {
          "title": "Historikkpanelet er deaktivert",
          "description": "Det detaljerte innebygde Historikkpanelet er ikke registrert.",
          "reason": "Innstillingen for panelet Alarmhistorikk er av.",
          "impact": "Oversikt kan fortsatt vise et kort sammendrag av nylig aktivitet, men detaljerte tidslinjer, avspilling, varmekart og eksporter er ikke tilgjengelige fra sidefeltet."
        },
        "noAdmins": {
          "title": "Ingen administratorbrukere er konfigurert",
          "description": "Ingen RUBISE-bruker har for øyeblikket administratorrollen.",
          "reason": "Brukerlisten har null brukere med administratorrolle.",
          "impact": "Arbeidsflyter for administrasjon og gjenoppretting kan bli uklare fordi handlinger som krever administrator trenger en administratorkonto."
        },
        "invalidSchedules": {
          "title": "{{count}} ugyldige tidsplaner",
          "title_one": "{{count}} ugyldig tidsplan",
          "description": "Noen tidsplaner for Oppskrifter kunne ikke registreres av planleggeren.",
          "reason": "{{count}} tidsplaner har ugyldig tid, dag, handling eller sikkerhetskonfigurasjon.",
          "reason_one": "{{count}} tidsplan har ugyldig tid, dag, handling eller sikkerhetskonfigurasjon.",
          "impact": "Disse tidsplanene kjører ikke før konfigurasjonen er rettet."
        },
        "noNextRun": {
          "title": "{{count}} tidsplaner har ingen neste kjøring",
          "title_one": "{{count}} tidsplan har ingen neste kjøring",
          "description": "Noen aktiverte tidsplaner er for øyeblikket ikke planlagt å kjøre igjen.",
          "reason": "{{count}} tidsplaner er aktivert, men har ingen fremtidig kjøretid.",
          "reason_one": "{{count}} tidsplan er aktivert, men har ingen fremtidig kjøretid.",
          "impact": "Tidsplanen kan med vilje ligge utenfor omfanget, eller den kan trenge justering av dager, tidspunkt, handlinger eller modusgrenser."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge er deaktivert med paret sensorer",
          "description": "Parede RF-sensorer finnes, men den integrerte RF Bridge-kjøretiden er av.",
          "reason": "RF Bridge har lagrede parede sensorer mens integrert RF-mottak er deaktivert.",
          "impact": "Lagrede RF-sensordefinisjoner er der fortsatt, men direkte RF-aktivitet behandles ikke gjennom den integrerte brokoblingen."
        },
        "rfWarnings": {
          "title": "{{count}} RF Bridge-advarsler",
          "title_one": "{{count}} RF Bridge-advarsel",
          "description": "RF Bridge-diagnostikken fant advarselsgrupper som kanskje bør gjennomgås.",
          "reason": "{{count}} RF Bridge-advarselsgrupper rapporteres for øyeblikket.",
          "reason_one": "{{count}} RF Bridge-advarselsgruppe rapporteres for øyeblikket.",
          "impact": "Noen RF-sensorer kan ha problemer med tilordning, gjenkjenning, undertrykking eller mulighet for å utløse."
        },
        "esphomeWarnings": {
          "title": "{{count}} ESPHome-advarsler",
          "title_one": "{{count}} ESPHome-advarsel",
          "description": "ESPHome-behandler har genererte advarsler eller advarsler på enhetsnivå.",
          "reason": "{{count}} ESPHome-advarsler rapporteres for øyeblikket.",
          "reason_one": "{{count}} ESPHome-advarsel rapporteres for øyeblikket.",
          "impact": "Genererte paneler eller administrerte moduler kan fortsatt fungere, men konfigurasjonen bør gjennomgås før du stoler på dem."
        },
        "labels": {
          "reason": "Årsak:",
          "impact": "Hvorfor det er viktig:"
        },
        "dismiss": "Avvis",
        "dismissAria": "Avvis {{title}}",
        "showDismissed": "Vis avviste ({{count}})",
        "showDismissed_one": "Vis avviste ({{count}})",
        "dismissedDescription": "Gjeldende varsler er avvist. De kommer tilbake hvis den tilhørende helsetilstanden endres.",
        "notificationRuleNoRecipients": {
          "title": "«{{rule}}» varsler ingen",
          "description": "Dette varselet er på, men ingen av gruppene har en aktivert telefon eller et aktivert mål.",
          "reason": "Alle grupper i denne regelen er tomme, eller enhetene deres er deaktivert eller ikke tildelt en administrator.",
          "impact": "Når dette skjer, registrerer RUBISE det, men ingen mottar et varsel. Legg til en enhet i gruppen eller velg en annen gruppe."
        }
      },
      "registry": {
        "description": "Gjeldende driftshelse fra delte kontroller i backend. Valgfrie systemer som er i orden vises kompakt.",
        "openConfiguration": "Gjennomgå konfigurasjon",
        "healthySystems": "Systemer i orden ({{count}})",
        "healthySystems_one": "Systemer i orden ({{count}})",
        "loading": "Systemhelsen lastes.",
        "states": {
          "healthy": "OK",
          "informational": "Info",
          "degraded": "Krever oppmerksomhet",
          "critical": "Kritisk",
          "unknown": "Ukjent",
          "disabled": "Deaktivert",
          "not_configured": "Ikke konfigurert"
        },
        "categories": {
          "core_protection": "Kjernebeskyttelse",
          "communications": "Kommunikasjon",
          "automation": "Automatisering",
          "integrity": "Integritet og vedlikehold"
        },
        "providers": {
          "alarm_runtime": "Alarmkjøretid",
          "protection_coverage": "Beskyttelsesdekning",
          "sensors": "Sensorer",
          "credentials_access": "Legitimasjon og tilgang",
          "notifications": "Levering av varsler",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "Oppskrifter og tidsplaner",
          "sensor_alerts": "Sensorvarsler",
          "storage": "Lagringshelse",
          "backup_recovery": "Sikkerhetskopi og gjenoppretting",
          "sos_duress": "SOS / Tvang",
          "capability_registry": "Alarmhandlinger",
          "guided_test": "Guidet alarmtest",
          "phone_departure": "Telefonavreise",
          "history_retention": "Oppbevaring av historikk",
          "configuration_sync": "Konfigurasjonssynkronisering",
          "cameras": "Kameraer"
        },
        "summary": {
          "sos": "SOS-hendelse aktiv: {{active}}",
          "phoneDeparture": "{{rules}} Smart aktivering-regler; {{profiles}} stedsprofiler",
          "capabilities": "{{targets}} registrerte mål; {{unavailable}} utilgjengelige",
          "sync": "Konfigurasjonsrevisjon {{revision}} er synkronisert",
          "history": "Oppbevaring av historikk: {{days}} dager",
          "guidedTest": "Status for guidet test: {{status}}",
          "alarmRuntime": "Gjeldende tilstand: {{state}}",
          "protection": "{{modes}} aktiverte moduser beskytter {{sensors}} sensorer",
          "sensors": "{{enabled}} aktivert; {{unavailable}} utilgjengelige",
          "notifications": "{{available}} av {{eligible}} aktiverte mål er tilgjengelige",
          "mqtt": "{{subscriptions}} aktive abonnementer",
          "rfBridge": "{{paired}} parede sensorer; kjøretid aktiv: {{runtime}}",
          "esphome": "{{enabled}} aktiverte enheter; {{unavailable}} utilgjengelige; {{unknown}} venter på direkte status",
          "recipes": "{{active}} aktive automatiseringer; {{invalid}} ugyldige",
          "sensorAlerts": "{{rules}} regler; {{suspended}} satt på pause",
          "storage": "Skrivinger til den kanoniske lagringen overvåkes",
          "backup": "{{snapshots}} gjenopprettingsøyeblikksbilder tilgjengelige",
          "checkFailed": "Denne helsekontrollen kunne ikke fullføres",
          "unknown": "Helsen er for øyeblikket ukjent",
          "access": "{{users}} brukere; {{admins}} administratorer",
          "cameras": "{{enabled}} kameradeteksjoner i bruk; {{unavailable}} utilgjengelige",
          "sosClear": "Ingen aktiv SOS-hendelse · leveringsmål: {{targets}}",
          "sosActive": "SOS-hendelse aktiv · leveringsmål: {{targets}}",
          "rfBridgeRunning": "Mottaker kjører · parede sensorer: {{paired}}",
          "rfBridgeStopped": "Mottaker stoppet · parede sensorer: {{paired}}"
        },
        "metrics": {
          "needs_review": "Må gjennomgås",
          "active_incident": "Aktiv hendelse",
          "delivery_targets": "Leveringsmål",
          "profiles": "Profiler",
          "targets": "Mål",
          "revision": "Revisjon",
          "retention_days": "Oppbevaringsdager",
          "active_session": "Aktiv økt",
          "state": "Tilstand",
          "transition": "Overgang",
          "enabled_modes": "Aktiverte moduser",
          "protected_sensors": "Beskyttede sensorer",
          "zones": "Soner",
          "enabled": "Aktivert",
          "unavailable": "Utilgjengelig",
          "active": "Aktiv",
          "users": "Brukere",
          "admins": "Administratorer",
          "reachable": "Tilgjengelig",
          "needs_attention": "Krever oppmerksomhet",
          "unknown": "Ukjent",
          "subscriptions": "Abonnementer",
          "available": "Tilgjengelig",
          "paired": "Paret",
          "runtime": "Kjøretid",
          "warnings": "Advarsler",
          "invalid": "Ugyldig",
          "rules": "Regler",
          "suspended": "Satt på pause",
          "write_failures": "Skrivefeil",
          "blocked": "Skriving blokkert",
          "recovery_snapshots": "Gjenopprettingsøyeblikksbilder",
          "history_pending": "Historikk som venter på lagring",
          "oldest_unsaved_seconds": "Eldste ulagrede endring",
          "unmerged_bytes": "Historikk som ikke er slått sammen ennå",
          "merge_failures": "Sammenslåingsfeil",
          "cleanup_backlog": "Opprydningskø",
          "rf_pending": "RF-læring som venter på lagring",
          "rf_unmerged_bytes": "RF-læring som ikke er slått sammen ennå",
          "rf_commit_ms": "Siste RF-lagringstid",
          "rf_cleanup_backlog": "RF-opprydningskø",
          "pending_mutation_estimated_bytes": "Størrelse på ulagrede endringer",
          "pending_mutation_count": "Ulagrede endringer",
          "capacity_warning": "Lite diskplass",
          "capacity_available": "Diskkontrollen fungerer",
          "recovery_archive_bytes": "Størrelse på gjenopprettingsarkivet"
        },
        "issues": {
          "guidedTest": {
            "title": "Den siste guidede testen må gjennomgås",
            "description": "{{count}} testelementer mislyktes eller må gjennomgås av en administrator.",
            "description_one": "{{count}} testelement mislyktes eller må gjennomgås av en administrator.",
            "impact": "Beskyttelsen bør ikke anses som fullt verifisert før disse testelementene er løst."
          },
          "alarmUnavailable": {
            "title": "Alarmkjøretiden er utilgjengelig",
            "description": "Den primære alarmentiteten er ikke lastet for øyeblikket.",
            "impact": "Alarmtilstand og sikkerhetshandlinger kan ikke stoles på før kjøretiden er tilbake."
          },
          "transition": {
            "title": "Alarmovergangen må gjennomgås",
            "description": "Overgangsdiagnostikken rapporterer en inkonsistent eller mislykket watchdog-tilstand.",
            "impact": "En inngangs- eller utgangsforsinkelse fullføres kanskje ikke som forventet."
          },
          "noModes": {
            "title": "Ingen alarmmoduser er aktivert",
            "description": "Beskyttelsen kan ikke aktiveres fordi alle alarmmoduser er deaktivert.",
            "impact": "Hjemmet har ingen brukbar aktivert beskyttelsesmodus."
          },
          "sensorsUnavailable": {
            "title": "{{count}} aktiverte sensorer er utilgjengelige",
            "title_one": "{{count}} aktivert sensor er utilgjengelig",
            "description": "Konfigurerte beskyttelsessensorer mangler eller er utilgjengelige i Home Assistant.",
            "impact": "Berørte områder rapporterer kanskje ikke innbruddsaktivitet."
          },
          "notificationTarget": {
            "title": "Et varslingsmål krever oppmerksomhet",
            "description": "Det aktiverte målet er for øyeblikket utilgjengelig ({{reason}}).",
            "impact": "Alarm- eller SOS-meldinger som rutes til dette målet kommer kanskje ikke fram."
          },
          "mqtt": {
            "title": "MQTT er aktivert, men utilgjengelig",
            "description": "MQTT-broen kan for øyeblikket ikke bruke MQTT-integrasjonen i Home Assistant.",
            "impact": "Konfigurerte MQTT-innganger og -utganger kan slutte å oppdateres."
          },
          "rfRuntime": {
            "title": "RF Bridge-kjøretiden er inaktiv",
            "description": "Den integrerte RF Bridge er aktivert, men ingen kjøretid er aktiv.",
            "impact": "Aktivitet fra parede RF-sensorer når kanskje ikke fram til alarmen."
          },
          "esphome": {
            "title": "{{name}} er utilgjengelig",
            "description": "RUBISE kan ikke bekrefte at denne enheten virker. En enhet som virker, kontakter RUBISE minst én gang i minuttet, og det har ikke kommet noe i det siste. Home Assistant kan fortsatt vise den som tilgjengelig.",
            "impact": "Dette panelet eller denne modulen mottar eller sender kanskje ikke alarmoppdateringer."
          },
          "sensorAlerts": {
            "title": "Sensorvarselregler må repareres manuelt",
            "description": "{{count}} regler mistet varslingsavhengigheter som ikke kan gjenopprettes automatisk.",
            "description_one": "{{count}} regel mistet varslingsavhengigheter som ikke kan gjenopprettes automatisk.",
            "impact": "Disse reglene leverer ikke varsler før målene er gjennomgått."
          },
          "sensorAlertsSuspended": {
            "title": "Sensorvarselregler er midlertidig satt på pause",
            "description": "{{count}} regler venter på fjernede varslingsenheter.",
            "description_one": "{{count}} regel venter på fjernede varslingsenheter.",
            "impact": "Disse reglene er fortsatt trygge, men kan ikke levere før en egnet rute er tilbake."
          },
          "storage": {
            "title": "Skrivinger til den kanoniske lagringen mislykkes",
            "description": "RUBISE oppdaget {{count}} påfølgende skrivefeil i lagringen.",
            "description_one": "RUBISE oppdaget {{count}} påfølgende skrivefeil i lagringen.",
            "impact": "Konfigurasjonsendringer overlever kanskje ikke en omstart; gå gjennom lagringshelsen umiddelbart."
          },
          "backup": {
            "title": "Gjenoppretting fra sikkerhetskopi mislyktes",
            "description": "Den siste gjenopprettingsjournalen rapporterer en mislykket gjenoppretting eller tilbakerulling.",
            "impact": "Konfigurasjonens integritet må gjennomgås før en ny gjenoppretting."
          },
          "checkFailed": {
            "title": "En systemhelsekontroll mislyktes",
            "description": "Ett delsystem kunne ikke beregne sin gjeldende helse.",
            "impact": "Andre helseresultater er fortsatt gyldige, men tilstanden til dette delsystemet er ukjent."
          },
          "sos": {
            "title": "SOS har ingen varslingsrute",
            "impact": "Nødmeldinger kan ikke leveres før en varslingsrute er gjenopprettet.",
            "description": "En SOS- eller tvangshendelse er aktiv, men ingen aktivert varslingsmål er egnet."
          },
          "capabilities": {
            "title": "Mål for alarmhandlinger må gjennomgås",
            "description": "{{count}} aktiverte handlingsmål er eksplisitt utilgjengelige.",
            "description_one": "{{count}} aktivert handlingsmål er eksplisitt utilgjengelig.",
            "impact": "Oppskrifter eller kontroller som bruker disse målene fullføres kanskje ikke."
          },
          "phoneDeparture": {
            "title": "Profiler for Telefonavreise må gjennomgås",
            "description": "{{count}} Smart aktivering- eller stedsprofiler har ugyldige avhengigheter.",
            "description_one": "{{count}} Smart aktivering- eller stedsprofil har ugyldige avhengigheter.",
            "impact": "Aktivering basert på avreise kjører kanskje ikke før disse profilene er reparert."
          },
          "history": {
            "description": "Alarmhistorikk er aktivert, men oppbevaringsperioden er ikke gyldig.",
            "impact": "Opprydding og oppbevaring av historikk kan ikke fungere forutsigbart før innstillingen er rettet.",
            "title": "Oppbevaringen av historikk er ugyldig"
          },
          "cameraDetection": {
            "title": "{{count}} kameradeteksjonsinnganger er utilgjengelige",
            "title_one": "{{count}} kameradeteksjonsinngang er utilgjengelig",
            "impact": "Berørte kameraalarm- eller varselkanaler kan ikke rapportere nye deteksjoner.",
            "description": "En konfigurert kameradeteksjonsentitet mangler eller er utilgjengelig i Home Assistant."
          },
          "noProtectingSensors": {
            "title": "Ingen sensor beskytter hjemmet ditt",
            "description": "Du har sensorer, men ingen aktivert aktiveringsmodus bruker dem.",
            "impact": "Aktivering oppdager ingenting før en modus overvåker en sone med sensorer i."
          },
          "sensorAlertsNoPhone": {
            "description": "Varselregler uten noen å gi beskjed til: {{count}}."
          },
          "esphomeFirmware": {
            "title": "{{name}} trenger ny firmware",
            "description": "Firmwaren på denne enheten er for gammel for denne versjonen av RUBISE, så ingenting den sender, kommer fram. Åpne ESPHome-behandler i RUBISE-panelet, generer enhetens fil på nytt og flash den.",
            "impact": "Inntil da kan ikke et tastatur eller en leser slå alarmen på eller av, og et relé sender ikke 433 MHz-sensorene sine videre."
          },
          "esphomeRfSensors": {
            "title": "433 MHz-sensorer kan vise en gammel tilstand",
            "description": "Ingen relé er bekreftet som fungerende, så RUBISE hører ikke fra 433 MHz-sensorene dine ({{count}}). Hver sensor viser fortsatt sin siste tilstand.",
            "impact": "En åpen dør kan vises som lukket, og disse sensorene kan ikke utløse alarmen."
          }
        },
        "details": "Detaljer ({{count}})",
        "details_one": "Detaljer ({{count}})",
        "noConfigured": "Ingen konfigurerte systemer"
      },
      "activity": {
        "title": "Nylig aktivitet",
        "description": "En lettvekts visning av nylig sensoraktivitet. Åpne Historikk for hele hendelsesloggen.",
        "empty": "Ingen nylig aktivitet er tilgjengelig ennå.",
        "unknownTime": "Ukjent tid",
        "justNow": "akkurat nå",
        "minutesAgo": "{{count}} min siden",
        "minutesAgo_one": "{{count}} min siden",
        "hoursAgo": "{{count}} t siden",
        "hoursAgo_one": "{{count}} t siden"
      },
      "quickActions": {
        "title": "Hurtighandlinger",
        "description": "Gå til riktig område for oppsett eller administrasjon.",
        "sensors": "Sensorer",
        "sensorAlerts": "Sensorvarsler",
        "notifications": "Varsler",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome-behandler",
        "recipes": "Oppskrifter",
        "alarmCard": "Alarmkort",
        "history": "Historikk",
        "guidedTest": "Kjør guidet alarmtest"
      }
    },
    "users": {
      "title": "Brukere",
      "addUser": "Legg til bruker",
      "editUser": "Rediger bruker",
      "name": "Navn",
      "role": "Rolle",
      "pin": "PIN",
      "adminPin": "Administrator-PIN",
      "adminPinAddHelp": "Kreves for å godkjenne at en bruker legges til",
      "accountEnabled": "Konto aktivert",
      "noUsers": "Ingen brukere er konfigurert",
      "credentials": "Legitimasjon",
      "credentialEnrollment": "Registrering av legitimasjon",
      "pinLockout": "PIN-utestengelse",
      "sosDuressMode": "SOS- / tvangsmodus",
      "sosSources": "SOS-kilder",
      "rfidTags": "RFID-brikker",
      "fingerprints": "Fingeravtrykk",
      "roles": {
        "admin": "Admin",
        "user": "Bruker",
        "guest": "Gjest"
      },
      "errors": {
        "adminPinRequiredAdd": "Administrator-PIN kreves for å legge til brukere",
        "nameRequired": "Navn er påkrevd",
        "pinRequired": "PIN er påkrevd",
        "pinMin4": "PIN må ha minst 4 sifre",
        "addFailed": "Kunne ikke legge til bruker",
        "saveFailed": "Kunne ikke lagre bruker",
        "currentAdminPinRequired": "Gjeldende administrator-PIN kreves",
        "newPinRequired": "Ny PIN er påkrevd",
        "pinsDoNotMatch": "PIN-kodene samsvarer ikke",
        "changePinFailed": "Kunne ikke endre PIN",
        "adminPinRequiredRemove": "Administrator-PIN kreves for å fjerne brukere",
        "removeFailed": "Kunne ikke fjerne bruker",
        "lockoutMaxFailures": "Maks antall feil må være mellom 1 og 50",
        "lockoutInitial": "Første utestengelsesvarighet må være mellom 1 og 86400 sekunder",
        "lockoutMultiplier": "Multiplikatoren må være mellom 1 og 100",
        "confirmDefaultSosPin": "Bekreft standard SOS-PIN før du aktiverer SOS",
        "adminPinRequired": "Administrator-PIN kreves",
        "sosPinMin6": "SOS-PIN må ha minst 6 sifre",
        "pickManagedSensor": "Velg en administrert sensor først",
        "managedSensorNotFound": "Administrert sensor ble ikke funnet",
        "selectManagedPanel": "Velg et administrert alarmpanel",
        "credentialStartFailed": "Kunne ikke starte registreringen",
        "credentialUpdateFailed": "Kunne ikke oppdatere legitimasjonen",
        "credentialRemoveFailed": "Kunne ikke fjerne legitimasjonen",
        "credentialCancelFailed": "Kunne ikke avbryte registreringen",
        "fingerprint_slot_in_use": "Et annet fingeravtrykk bruker nå dette sporet. Slett dette og registrer fingeren på nytt.",
        "enrollment_active": "En annen registrering pågår fortsatt. Avbryt den først, eller vent til den er ferdig."
      },
      "lockout": {
        "enable": "Aktiver utestengelse",
        "enableHelp": "Steng ute tilgang etter gjentatte PIN-feil",
        "logFailedAttempts": "Logg mislykkede forsøk",
        "logFailedAttemptsHelp": "Registrer hver mislykkede PIN i aktivitetshistorikken",
        "maxFailures": "Maks antall feil før utestengelse",
        "maxFailuresHelp": "Påfølgende feil PIN-koder som utløser den første utestengelsen",
        "initialDuration": "Første utestengelsesvarighet",
        "initialDurationHelp": "Hvor lenge den første utestengelsen varer",
        "escalationMultiplier": "Eskaleringsmultiplikator",
        "escalationMultiplierHelp": "Hver senere utestengelse varer så mange ganger lenger",
        "units": {
          "failures": "feil",
          "seconds": "sekunder",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "SOS-kilder bør være dedikerte innganger bare for nødsituasjoner. Når en administrert sensor brukes her, flyttes den til en skjult SOS-sone og utelates fra alle vanlige alarmmoduser.",
        "activeIncident": "Aktiv hendelse: {{type}} kl. {{time}}",
        "noActiveIncident": "Ingen aktiv SOS-hendelse",
        "enable": "Aktiver SOS- / tvangsmodus",
        "enableHelp": "Lar tvangs-PIN og konfigurerte kilder opprette SOS-hendelser",
        "confirmDefaultPin": "Bekreft standard SOS-PIN",
        "confirmDefaultPinHelp": "Kreves før aktivering så lenge en nød-PIN fortsatt bruker standardverdien.",
        "enablePin": "Aktiver SOS-PIN",
        "enablePinHelp": "Gjenkjenn den dedikerte SOS-PIN-en for aktivering og deaktivering",
        "allowDuringLockout": "Tillat under utestengelse",
        "allowDuringLockoutHelp": "La SOS-PIN og tvangs-PIN virke under PIN-utestengelsen. Etter 3 feil PIN-koder blokkeres alle PIN-koder til utestengelsen er over.",
        "pinBehavior": "PIN-atferd",
        "pinBehaviorHelp": "Stille deaktivering er ment for situasjoner med tvungen deaktivering",
        "sourceBehavior": "Kildeatferd",
        "sourceBehaviorHelp": "Frittstående SOS lar alarmtilstanden være uendret",
        "silentDisarm": "Stille deaktivering",
        "standaloneSos": "Frittstående SOS",
        "logIncidents": "Logg SOS-hendelser",
        "logIncidentsHelp": "Lagre oppføringer i SOS-revisjonsloggen som bare administratorer kan se",
        "requireAdminClear": "Krev administrator-PIN for å avslutte",
        "requireAdminClearHelp": "Når dette er aktivert, krever det en administrator-PIN å avslutte en hendelse",
        "notifyGroupsHelp": "Mål for varslingsregelen sos_triggered",
        "notifyDevices": "Varsle enheter",
        "notifyDevicesHelp": "Direkte enhetsmål for varslingsregelen sos_triggered",
        "noEnabledDevices": "Ingen aktiverte enheter",
        "noSources": "Ingen SOS-kilder er konfigurert",
        "sourceMetaManaged": "Administrert sensor {{id}} – {{summary}}",
        "sourceMetaLegacy": "eldre kilde",
        "sourceStatus": "{{summary}} – {{state}}",
        "changePin": "Endre SOS-PIN",
        "addSource": "Legg til kilde",
        "changePinTitle": "Endre SOS-PIN",
        "newPin": "Ny SOS-PIN",
        "confirmPin": "Bekreft SOS-PIN",
        "pinMinHelp": "Minst 6 sifre",
        "clearIncidentTitle": "Avslutt SOS-hendelse",
        "clearWarning": "Når du avslutter SOS, kvitteres den aktive hendelsen.",
        "clearAdminDisabled": "Krav om administrator-PIN er deaktivert for avslutning.",
        "clearPolicyTitle": "Policy for avslutning",
        "clearPolicyWarning": "Endring av denne innstillingen krever en administrator-PIN.",
        "addSourceTitle": "Legg til SOS-kilde",
        "editSourceTitle": "Rediger SOS-kilde",
        "sourceDialogWarning": "SOS-kilder må først legges til som administrerte sensorer i fanene Sensorer eller Enheter. Velg en dedikert sensor bare for nødsituasjoner her; den fjernes fra vanlige soner og plasseres i den skjulte SOS-sonen.",
        "sourceDialogHelp": "Den valgte sensoren kan utløse SOS fra RF Bridge-hendelser, HA-entitetskoblinger, eksterne hendelseskilder eller manuelle/egendefinerte sensorinjeksjoner, så lenge disse inngangene peker til denne administrerte sensoren.",
        "pickManagedSensor": "Velg administrert sensorkilde...",
        "noManagedSensors": "Ingen administrerte sensorer er tilgjengelige. Legg til nødinngangen i Sensorer eller Enheter først, og kom deretter tilbake hit.",
        "supportedThrough": "Støttes via: {{summary}}",
        "movedToTab": "SOS- og tvangsatferd konfigureres nå i fanen SOS / Tvang. Brukerlegitimasjon blir værende her; nødatferd, kilder og hendelsesverktøy finnes i den dedikerte arbeidsflyten.",
        "openSosTab": "Åpne SOS / Tvang"
      },
      "dialogs": {
        "changePinTitle": "Endre PIN – {{name}}",
        "currentAdminPin": "Gjeldende administrator-PIN",
        "newPin": "Ny PIN",
        "confirmNewPin": "Bekreft ny PIN",
        "removeUserTitle": "Fjern bruker – {{name}}",
        "removeUserWarning": "Dette fjerner {{name}} permanent fra systemet. Navnet vises ikke lenger i fremtidige oppføringer i aktivitetsloggen. For å beholde historikken og likevel hindre tilgang kan du heller bruke Rediger -> deaktiver kontoen.",
        "removalAuthHelp": "Kreves for å godkjenne fjerningen",
        "removeUser": "Fjern bruker"
      },
      "credentialsPanel": {
        "help": "Fysisk legitimasjon følger denne brukerens eksisterende rolletillatelser.",
        "addTag": "Legg til brikke",
        "addRfid": "Legg til RFID",
        "addFingerprint": "Legg til fingeravtrykk",
        "rfidTags": "RFID-brikker",
        "fingerprints": "Fingeravtrykk",
        "tagIdentities": "Brikkeidentiteter",
        "noRfid": "Ingen RFID-legitimasjon er tildelt.",
        "noFingerprints": "Ingen fingeravtrykklegitimasjon er tildelt.",
        "noTagIdentities": "Ingen samlede brikkeidentiteter er tildelt.",
        "rfidTag": "RFID-brikke",
        "fingerprint": "Fingeravtrykk",
        "tagIdentity": "Brikkeidentitet",
        "noTagAliases": "Ingen aliaser",
        "linkAlias": "Koble alias",
        "revokeAlias": "Tilbakekall alias",
        "deleteAlias": "Slett alias",
        "revoked": "Tilbakekalt",
        "unverified": "Ikke verifisert",
        "finger": "Finger {{id}}",
        "maskedUidUnavailable": "Maskert UID er utilgjengelig",
        "panel": "Panel {{id}}",
        "confidence": "Sikkerhet {{value}}",
        "created": "Opprettet {{value}}",
        "lastUsed": "Sist brukt {{value}}",
        "noActiveEnrollment": "Ingen aktiv registrering av legitimasjon.",
        "fingerprintEnrollmentActive": "Registrering av fingeravtrykk er aktiv",
        "rfidEnrollmentActive": "Registrering av RFID er aktiv",
        "tagEnrollmentActive": "Registrering av brikke er aktiv",
        "enrollmentUser": "Bruker: {{user}}",
        "enrollmentPanel": "Panel: {{panel}}",
        "enrollmentReader": "Leser: {{reader}}",
        "enrollmentStarted": "Startet: {{time}}",
        "enrollmentExpires": "Utløper: {{time}}",
        "fingerSlot": "Fingerspor: {{id}}",
        "tagScanProgress": "Brikkeskanninger registrert: {{count}} av 2. Skann den samme brikken en gang til for å verifisere den.",
        "tagScanProgress_one": "Brikkeskanninger registrert: {{count}} av 2. Skann den samme brikken en gang til for å verifisere den.",
        "capturedAlias": "Registrert alias: {{value}}",
        "cancelEnrollment": "Avbryt registrering",
        "addCredentialTitle": "Legg til {{type}} – {{user}}",
        "addTagTitle": "Legg til brikke – {{user}}",
        "linkAliasTitle": "Koble alias – {{name}}",
        "enrollHelp": "Starter et registreringsvindu på 3 minutter på det valgte administrerte alarmpanelet. Neste {{event}} kobles til denne brukeren.",
        "tagEnrollHelp": "Starter et guidet registreringsvindu for brikke. Skanninger under registreringen fanges bare opp for oppsettet og aktiverer eller deaktiverer ikke alarmen. Skann den samme brikken to ganger, og bekreft deretter.",
        "linkAliasHelp": "Dette kobler et nytt leserspesifikt alias til den valgte brikkeidentiteten. Den eksisterende identiteten og tillatelsene forblir de samme.",
        "fingerprintCompletion": "fullføring av fingeravtrykkregistrering",
        "rfidScan": "RFID-brikkeskanning",
        "selectPanel": "Velg administrert alarmpanel...",
        "defaultHaTagReader": "Standard brikkeleser i Home Assistant",
        "labelOptional": "Etikett (valgfritt)",
        "fingerprintLabelHelp": "Vennlig navn for dette lagrede fingeravtrykket",
        "rfidLabelHelp": "Vennlig navn for denne lagrede brikken",
        "tagIdentityLabelHelp": "Vennlig navn for denne samlede brikkeidentiteten",
        "startEnrollment": "Start registrering",
        "startTagEnrollment": "Start brikkeregistrering",
        "starting": "Starter...",
        "confirmTagTitle": "Bekreft brikkeregistrering",
        "confirmTagHelp": "Bekreft det verifiserte brikkealiaset {{value}}. Rå brikke-ID-er vises eller lagres aldri i dette panelet.",
        "confirmTag": "Bekreft brikke",
        "confirming": "Bekrefter...",
        "confirmTagFailed": "Kunne ikke bekrefte brikkeregistreringen.",
        "tagProtection": "Brikkebeskyttelse",
        "compositeProtected": "UID + NDEF beskyttet",
        "compositeProtectedHelp": "Streng sammensatt verifisering krever samme maskinvare-UID og fullstendig NDEF-innhold i riktig rekkefølge på en PN532-leser.",
        "uidOnlyLegacy": "Bare UID · svakere",
        "uidOnlyLegacyHelp": "Denne eldre legitimasjonen verifiserer bare maskinvare-UID-en og kan klones. Skann den på nytt to ganger med en PN532-leser for å oppgradere den.",
        "compositeEnrollmentHelp": "Denne PN532-leseren lagrer et strengt avtrykk av UID + fullstendig NDEF etter to samsvarende skanninger.",
        "uidOnlyEnrollmentWarning": "Denne leseren kan ikke verifisere NDEF. Registreringen blir bare med UID og gir svakere beskyttelse mot kloning.",
        "tagDetails": "Trygge brikkedetaljer",
        "haUuidPresent": "Home Assistant-brikke-UUID finnes",
        "haUuidAbsent": "Ingen Home Assistant-brikke-UUID",
        "uidStage": "Maskinvare-UID",
        "ndefStage": "NDEF-innhold",
        "haUuidStage": "Home Assistant-UUID",
        "notRequired": "Ikke påkrevd",
        "revokeAliasTitle": "Tilbakekall brikkealias",
        "revokeAliasHelp": "Når {{value}} tilbakekalles, deaktiveres dette aliaset, men revisjonssporet og brikkeidentiteten beholdes.",
        "deleteAliasTitle": "Slett brikkealias",
        "deleteAliasHelp": "Når {{value}} slettes, fjernes dette aliaset fra identiteten. Bruk tilbakekall hvis du vil beholde en synlig deaktivert post.",
        "removeRfidTitle": "Fjern RFID-brikke",
        "removeFingerprintTitle": "Fjern fingeravtrykk",
        "removeHelp": "Dette fjerner {{name}}. Når et fingeravtrykk fjernes, slettes også sporet fra den fysiske leseren før tilordningen i backend fjernes.",
        "removing": "Fjerner...",
        "cancelTitle": "Avbryt registrering av legitimasjon",
        "cancelHelp": "Avbrytelse fra den samme økten krever vanligvis ikke administrator-PIN. Hvis backend ber om en, skriv den inn her og prøv igjen.",
        "adminPinOptional": "Administrator-PIN (valgfritt)",
        "cancelling": "Avbryter...",
        "enrollmentErrors": {
          "wrong_reader": "Skann fra den valgte leseren.",
          "wrong_source": "Skann fra den valgte kildetypen.",
          "reader_enrollment_disabled": "Registrering er deaktivert for denne leseren.",
          "credential_value_missing": "Skanningen inneholdt ingen brukbar brikkeverdi.",
          "enrollment_mismatch": "Den andre skanningen samsvarte ikke med den første. Skann den samme brikken igjen.",
          "ndef_unavailable": "Leseren kunne ikke lese NDEF-meldingen som kreves av denne legitimasjonen.",
          "ndef_malformed": "Brikken returnerte feilformatert NDEF-innhold.",
          "ndef_too_large": "NDEF-meldingen overskrider sikkerhetsgrensen på 2 KiB.",
          "reader_cannot_verify_composite": "Den valgte leseren kan ikke verifisere en sammensatt brikkelegitimasjon. Bruk en PN532-leser med gjeldende RUBISE-firmware.",
          "ha_tag_uuid_invalid": "NDEF-meldingen inneholder en ugyldig Home Assistant-brikke-UUID.",
          "device_failed": "Fingeravtrykkmodulen kunne ikke fullføre registreringen.",
          "fingerprint_slot_owned": "Dette fingeravtrykket er allerede registrert på en RUBISE-bruker. Ingenting ble endret.",
          "storage_write_failed": "Modulen kunne ikke lagre fingeravtrykkmalen. Kontroller modulen og prøv igjen.",
          "features_not_found": "Sensoren kunne ikke hente ut nok fingeravtrykkdetaljer. Plasser fingeren på nytt og prøv igjen.",
          "sensor_error": "Fingeravtrykksensoren avviste registreringen. Kontroller tilkoblingen og prøv igjen.",
          "image_too_messy": "Fingeravtrykkbildet var for uklart. Rengjør sensoren, plasser fingeren på nytt og prøv igjen.",
          "invalid_slot": "Modulen avviste det valgte fingeravtrykksporet. Oppdater oversikten over lagrede spor og prøv igjen.",
          "scans_do_not_match": "De to fingeravtrykkskanningene samsvarte ikke. Ingenting ble registrert; prøv igjen med samme finger og plasser den på nytt mellom skanningene.",
          "wrong_reader_named": "Skanningen kom fra {{reader}}. Skann på den valgte leseren, eller avbryt og velg {{reader}} i stedet.",
          "wrong_reader_disabled": "Skanningen kom fra {{reader}}, som er slått av. Avbryt, aktiver {{reader}} under Leserkoblinger, og velg den når du registrerer på nytt.",
          "credential_used_by_action_tag": "Denne brikken kjører allerede handlinger, så den kan ikke være en personlig brikke."
        },
        "tagVerified": "Brikken er verifisert – 2 av 2 samsvarende skanninger er registrert.",
        "waitingForConfirmation": "Venter på bekreftelse fra administrator.",
        "confirmationExpiresIn": "Bekreftelsen utløper om: {{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "Administrator-PIN-en ble ikke godtatt. Den verifiserte brikken venter fortsatt på bekreftelse.",
          "config_lock_required": "Autorisasjon for Konfigurasjonslås kreves.",
          "enrollment_not_found": "Denne registreringsøkten finnes ikke lenger. Start registreringen på nytt.",
          "enrollment_not_verified": "Skann den samme brikken to ganger før du bekrefter.",
          "enrollment_expired": "Vinduet for brikkeskanning har utløpt. Start registreringen på nytt.",
          "confirmation_expired": "Bekreftelsesvinduet har utløpt. Start registreringen på nytt.",
          "credential_missing": "Den verifiserte legitimasjonen er ikke lenger tilgjengelig. Start registreringen på nytt.",
          "credential_already_assigned_same_user": "Denne brikken er allerede tildelt denne brukeren.",
          "credential_already_assigned_other_user": "Denne brikken er allerede tildelt en annen RUBISE-bruker. Fjern eller overfør den før du registrerer på nytt.",
          "user_not_found": "Den valgte brukeren finnes ikke lenger.",
          "reader_not_found": "Den valgte brikkeleseren finnes ikke lenger.",
          "reader_disabled": "Den valgte brikkeleseren er deaktivert.",
          "storage_failed": "Legitimasjonen kunne ikke lagres. Den verifiserte brikken er fortsatt tilgjengelig; prøv igjen.",
          "instance_reloaded": "Registreringen ble avbrutt fordi RUBISE Home Alarm ble lastet inn på nytt. Start registreringen på nytt."
        },
        "fingerprintSavedAs": "Lagret som {{label}}.",
        "enrollmentExpiresIn": "Registreringen utløper om: {{time}}",
        "fingerprintSuccess": "Fingeravtrykket er registrert.",
        "fingerprintFailed": "Registreringen av fingeravtrykk ble avsluttet: {{reason}}",
        "fingerprintProgress": "Fingeravtrykkskanning {{current}} av {{total}} er godtatt.",
        "fingerprintReposition": "Fjern fingeren, plasser den på nytt og skann igjen.",
        "fingerprintReady": "Plasser samme finger på sensoren {{total}} ganger. Fjern den og plasser den på nytt etter hver godtatte skanning.",
        "fingerprintFinalizing": "Begge skanningene ble godtatt. Verifiserer den lagrede malen og bekrefter den beskyttede koblingen...",
        "tagReaderChoiceHelp": "Velg leseren du skal skanne brikken på. Etter at du har startet registreringen, skann brikken to ganger.",
        "tagScanFirst": "Skann brikken på den valgte leseren.",
        "tagReviewHelp": "Kontroller detaljene, start registreringen og skann brikken to ganger på denne leseren.",
        "tagEnrolled": "Brikken er registrert",
        "rfidEnrolled": "RFID-legitimasjon er registrert",
        "fingerprintEnrolled": "Fingeravtrykket er registrert",
        "enrollmentFailed": "Registreringen ble ikke fullført",
        "enrollmentEnded": "Registreringen ble avsluttet: {{reason}}",
        "panelScannerGroup": "Skanner på alarmpanel",
        "panelScannerBusy": "{{panel}} (opptatt)",
        "panelScannerHelp": "Panelet viser personens navn og registrerer den neste QR-koden, strekkoden eller NFC-brikken det leser. Én skanning er nok.",
        "copyNote": "Utskrevne QR-koder og strekkoder kan kopieres. Bruk dem der en kopi er en akseptabel risiko.",
        "panelScanTitle": "Skann på et alarmpanel",
        "panelScanWaiting": "Venter på en skanning på {{panel}}.",
        "panelScanRegistered": "Registrert: {{value}}",
        "panelScanSameUser": "Denne personen har allerede denne koden eller brikken.",
        "panelScanOtherUser": "Denne koden eller brikken tilhører allerede noen andre. Ingenting ble endret.",
        "panelScanExpired": "Ingenting ble skannet i tide.",
        "panelScanCancelled": "Skanneforespørselen ble avbrutt.",
        "panelScanAction": "Skann på alarmpanel",
        "panelScannerChoose": "Eller skann med et nettbrett som alarmpanel:",
        "panelScanHold": "{{panel}} ber nå om en skanning for {{user}}. Hold QR-koden, strekkoden eller NFC-brikken mot kameraet eller NFC-leseren.",
        "panelScanHelp": "Registrer en QR-kode, strekkode eller NFC-brikke med kameraet eller NFC-leseren på et nettbrett som kjører RUBISE-appen som Alarmpanel. Én skanning er nok. Administratorer kan også gjøre det i RUBISE-appen, under Verktøy → Brikker.",
        "panelScanNoPanels": "Ingen Alarmpanel er tilkoblet ennå. Gi et nettbrett Alarmpanel-rollen i RUBISE-appen for å skanne med det her."
      },
      "temporaryAccess": {
        "title": "Midlertidig tilgang",
        "addGuest": "Legg til midlertidig gjest",
        "enable": "Aktiver midlertidig tilgang",
        "help": "Begrens denne brukeren og all legitimasjonen deres til et tidsvindu. Utløp avviser tilgang, men deaktiverer eller sletter ikke brukeren.",
        "starts": "Starter",
        "ends": "Slutter",
        "timezone": "Tidssone",
        "quickDuration": "Hurtigvarighet",
        "sharedGuestWarning": "Delte gjestekontoer reduserer nøyaktigheten i revisjonssporet fordi flere personer kan bruke den samme PIN-en eller brikken.",
        "quick2h": "2 timer",
        "quick4h": "4 timer",
        "quick1d": "1 dag",
        "quickWeekend": "Helg",
        "quick1w": "1 uke",
        "credentialsFollow": "Legitimasjonen til denne brukeren følger det samme vinduet for midlertidig tilgang.",
        "unlimited": "Ubegrenset tilgang",
        "activeUntil": "Aktiv til {{time}}",
        "startsAt": "Starter {{time}}",
        "expiredAt": "Utløp {{time}}",
        "status": {
          "unlimited": "Ubegrenset",
          "active": "Midlertidig aktiv",
          "scheduled": "Planlagt",
          "expired": "Utløpt",
          "disabled": "Deaktivert"
        },
        "errors": {
          "endRequired": "Velg et sluttidspunkt for midlertidig tilgang",
          "invalidRange": "Sluttidspunktet for midlertidig tilgang må være etter starttidspunktet"
        },
        "filters": {
          "all": "Alle",
          "active": "Aktiv",
          "scheduled": "Planlagt",
          "expired": "Utløpt",
          "disabled": "Deaktivert",
          "temporary": "Bare midlertidige"
        },
        "noFilterMatches": "Ingen brukere samsvarer med dette filteret"
      },
      "modern": {
        "summary": {
          "total": "Brukere",
          "active": "Aktive",
          "expired": "Utløpte",
          "scheduled": "Planlagte",
          "temporary": "Midlertidige",
          "disabled": "Deaktiverte"
        },
        "status": {
          "active": "Aktiv",
          "expired": "Utløpt",
          "scheduled": "Planlagt",
          "disabled": "Deaktivert"
        },
        "noPin": "Ingen PIN",
        "setPin": "Angi PIN",
        "temporary": "Midlertidig",
        "configured": "Konfigurert",
        "expandUser": "Utvid {{name}}",
        "changePin": "Endre PIN",
        "filterLabel": "Filtrer brukere",
        "search": "Søk etter brukere",
        "userEnabled": "Bruker aktivert",
        "collapseUser": "Skjul {{name}}",
        "accessWindow": "Tilgangsvindu",
        "userId": "Bruker-ID: {{id}}",
        "currentAccess": "Gjeldende tilgang",
        "notConfigured": "Ikke konfigurert",
        "lockoutPolicy": "Policy for utestengelse",
        "pinConfigured": "PIN konfigurert",
        "securityStatus": "Sikkerhetsstatus",
        "credentialSummary": "{{count}} legitimasjoner",
        "credentialSummary_one": "{{count}} legitimasjon",
        "credentialAccess": "Legitimasjonstilgang",
        "summaryLabel": "Sammendrag av brukertilgang",
        "accessPermissions": "Tilgang og tillatelser",
        "noCredentials": "Ingen legitimasjon er tildelt",
        "sharedLockoutPolicy": "Bruker systemets policy for PIN-utestengelse",
        "removalImpact": "Legitimasjon som berøres av at brukeren fjernes",
        "noMatches": "Ingen brukere samsvarer med disse filtrene eller søket.",
        "roleDescriptions": {
          "guest": "Begrenset alarmtilgang i henhold til den konfigurerte rollen og tilgangsvinduet.",
          "user": "Standard tilgang til alarmkontroll i henhold til de konfigurerte rolletillatelsene.",
          "admin": "Full konfigurasjons- og alarmkontrolltilgang, med forbehold om krav til PIN og Konfigurasjonslås. Admin-profiler kan endre alle innstillinger og åpne konfigurasjonen fra appen. For daglig bruk bør du tildele en Bruker-profil."
        },
        "roleChangeWarning": "Når rollen endres fra {{from}} til {{to}}, endres det denne brukeren kan godkjenne.",
        "pinInactiveHelp": "Denne PIN-en forblir lagret, men kan ikke godkjenne handlinger mens brukeren er inaktiv.",
        "securitySummary": "Gjeldende tilgang er {{status}}. {{count}} fysiske legitimasjoner arver denne brukerens rolle og tilgangsvindu.",
        "securitySummary_one": "Gjeldende tilgang er {{status}}. {{count}} fysisk legitimasjon arver denne brukerens rolle og tilgangsvindu.",
        "noCredentialsHelp": "Legg til en brikke, RFID-legitimasjon eller et fingeravtrykk slik at kompatible, pålitelige lesere kan identifisere denne brukeren.",
        "disableWarning": "Når du deaktiverer denne brukeren, kan PIN-en og legitimasjonen deres umiddelbart ikke lenger godkjenne alarmhandlinger.",
        "subtitle": "Administrer brukertillatelser, PIN-koder, midlertidig tilgang og legitimasjon som brikker, RFID og fingeravtrykk.",
        "pinSecurityHelp": "PIN-koder godkjenner støttede alarmhandlinger og er fortsatt underlagt PIN-utestengelse og denne brukerens tilgangsstatus.",
        "managePin": "Administrer PIN",
        "editUser": "Rediger bruker",
        "authentication": "Autentisering",
        "adminManagementNote": "Admin-profiler kan endre alle innstillinger og åpne konfigurasjonen fra appen. For daglig bruk bør du tildele en Bruker-profil."
      },
      "credentialsManager": {
        "usersTab": "Brukere",
        "credentialsTab": "Legitimasjon",
        "summary": {
          "total": "Totalt",
          "enabled": "Aktive",
          "disabled": "Deaktiverte",
          "fingerprint": "Fingeravtrykk",
          "tag": "Brikker",
          "rfid": "RFID",
          "action_tag": "Handlingsbrikker"
        },
        "filterBySource": "Filtrer etter kilde",
        "filters": {
          "fingerprint": "Fingeravtrykk",
          "active": "Aktiv",
          "signed_out": "Avlogget",
          "disabled": "Deaktivert",
          "expired": "Utløpt",
          "needs_attention": "Krever oppmerksomhet",
          "all": "All legitimasjon",
          "tag": "Brikker",
          "rfid": "RFID",
          "action_tag": "Kjører handlinger"
        },
        "types": {
          "fingerprint": "Fingeravtrykk",
          "tag": "Brikke",
          "rfid": "RFID",
          "action_tag": "Kjører handlinger"
        },
        "status": {
          "active": "Aktiv",
          "signed_out": "Avlogget",
          "disabled": "Deaktivert",
          "revoked": "Tilbakekalt",
          "expired": "Utløpt",
          "scheduled": "Planlagt",
          "needs_attention": "Krever oppmerksomhet",
          "confirmed": "Bekreftet",
          "offline": "Leseren er offline",
          "pending_cleanup": "Opprydding venter"
        },
        "continue": "Fortsett",
        "created": "Opprettet",
        "confirmAction": "Bekreft",
        "owner": "Eier",
        "aliases": "Aliaser",
        "allUsers": "Alle brukere",
        "lastUsed": "Sist brukt",
        "allReaders": "Alle lesere",
        "allSources": "Alle kilder",
        "lastReader": "Siste leser",
        "neverUsed": "Ikke brukt ennå",
        "chooseUser": "Velg en bruker",
        "addCredential": "Legg til legitimasjon",
        "filterByUser": "Filtrer etter bruker",
        "readerBinding": "Leserkobling",
        "testCredential": "Test beredskap",
        "allowedActions": "Tillatte handlinger",
        "readerBindings": "Leserkoblinger",
        "filterByReader": "Filtrer etter leser",
        "effectiveStatus": "Gjeldende status",
        "actionTitles": {
          "enable": "Aktiver legitimasjon",
          "delete": "Slett legitimasjon",
          "binding_enable": "Aktiver leserkobling",
          "binding_disable": "Deaktiver leserkobling",
          "disable": "Deaktiver legitimasjon",
          "policy": "Rediger autorisasjonspolicy"
        },
        "manageUser": "Administrer legitimasjon",
        "search": "Søk etter legitimasjon",
        "userAccess": "Brukerens tilgangsvindu",
        "hardwareAuthority": "Maskinvareeierskap",
        "identityDetails": "Identitet og tilgang",
        "attentionOnly": "Bare de som krever oppmerksomhet",
        "fingerprintBinding": "{{reader}} · mal {{slot}}",
        "navigationLabel": "Brukere og legitimasjon",
        "anyReader": "Alle kompatible lesere",
        "filterByTypeStatus": "Filtrer etter type eller status",
        "activity": "Nylig aktivitet og test",
        "expandCredential": "Vis legitimasjonsdetaljer",
        "collapseCredential": "Skjul legitimasjonsdetaljer",
        "inheritRole": "Arver tillatelsene til brukerrollen",
        "noActivity": "Ingen nylig legitimasjonsaktivitet.",
        "security": "Sikkerhet og maskinvareautoritet",
        "testing": "Kontrollerer legitimasjonens beredskap...",
        "testFailed": "Beredskapstesten for legitimasjon mislyktes.",
        "empty": "Ingen legitimasjon samsvarer med disse filtrene.",
        "actionHelp": {
          "binding_enable": "Aktiver denne maskinvarekoblingen for {{name}}.",
          "disable": "Deaktiver {{name}} uten å slette aliasene eller maskinvarekoblingene.",
          "delete": "Slett {{name}} permanent. Maskinvarekoblinger må fjernes først.",
          "binding_disable": "Deaktiver denne maskinvarekoblingen uten å slette enhetsmalen.",
          "enable": "Aktiver {{name}} og la den følge eierens gjeldende tilgangspolicy.",
          "policy": "Velg hvordan {{name}} oppfører seg etter en vellykket skanning. Denne overstyringen har forrang over systemstandarden med mindre en leserspesifikk kobling overstyrer den."
        },
        "noAliases": "Ingen aliaser er koblet til denne identiteten.",
        "noBindings": "Ingen koblinger til maskinvarelesere.",
        "chooseUserError": "Velg brukeren som eier denne legitimasjonen.",
        "emptyHelp": "Fjern filtrene eller legg til legitimasjon som ikke er PIN.",
        "testNeedsAttention": "Ikke klar: {{status}}. Ingen alarmhandling ble utført.",
        "userSummary": "{{total}} totalt · {{tag}} brikker · {{rfid}} RFID · {{fingerprint}} fingeravtrykk",
        "testReady": "Klar. Denne testen aktiverte, deaktiverte eller autentiserte ingen handling.",
        "userSummaryHelp": "PIN-koder er separate. Brikker, RFID-legitimasjon og fingeravtrykk administreres sentralt.",
        "subtitle": "Administrer identiteter som ikke er PIN, aliaser, leserkoblinger, tilgang, registrering og nylig legitimasjonsaktivitet på ett sted.",
        "hardwareAuthorityHelp": "RUBISE eier den logiske legitimasjonen og tilgangspolicyen. Leseren eller ESPHome-enheten eier fortsatt sin fysiske fingeravtrykk-/RFID-mal.",
        "title": "Legitimasjonsbehandler",
        "summaryLabel": "Sammendrag av legitimasjon",
        "aliasBindingSummary": "Aliaser: {{aliases}} · Leserkoblinger: {{bindings}}",
        "credentialType": "Legitimasjonstype",
        "authorization": {
          "behavior": "Atferd",
          "authenticationPolicy": "Autentiseringspolicy",
          "directAction": "Direktehandling",
          "addBinding": "Legg til kobling",
          "scope": "Omfang for tildeling",
          "readerTrust": "Leserens tillit",
          "chooseReader": "Velg leser",
          "chooseCredential": "Velg legitimasjon",
          "directActionType": "Type direktehandling",
          "systemDefaults": "Trygge systemstandarder",
          "editPolicy": "Autorisasjonspolicy",
          "disarmedAction": "Handling mens deaktivert",
          "controlSurfaces": "Tillatte kontrollflater",
          "window": "Autorisasjonsvindu (sekunder)",
          "readerOverrides": "Overstyringer for legitimasjon og leser",
          "noOverrides": "Ingen legitimasjonsspesifikke leseroverstyringer.",
          "systemDefaultsHelp": "Brukes bare når verken en legitimasjon eller en leserkobling velger en atferd."
        },
        "help": {
          "title": "Veiledning for legitimasjonsautorisasjon",
          "precedenceTitle": "Policyrekkefølge",
          "privacyTitle": "Personvern og sikkerhet",
          "trustTitle": "Leserens tillit er et tak",
          "directActionTitle": "Direkte og tilstandsbevisste handlinger",
          "ownershipTitle": "Identitet og maskinvareeierskap",
          "nextActionTitle": "Engangsgodkjenning av neste handling",
          "intro": "Legitimasjonsbehandler er det eneste stedet der RUBISE tildeler legitimasjon som ikke er PIN, og bestemmer hva en vellykket fremvisning kan gjøre.",
          "trustBody": "Tillit begrenser den høyeste autoriteten en leser kan utøve. Den velger aldri Bare identifiser, Godkjenn neste handling eller Direktehandling av seg selv.",
          "precedenceBody": "En aktivert overstyring for legitimasjon og leser vinner først, deretter legitimasjonens standard, og så systemstandarden. Arvede felt går videre til neste nivå.",
          "ownershipBody": "RUBISE eier logisk identitet, aliaser, tilgang og autorisasjon. MQTT-, ESPHome- og Home Assistant-sidene eier bare lesertransport eller fysisk maskinvarekonfigurasjon.",
          "directActionBody": "Direktehandling bruker umiddelbart den vanlige alarmkjeden. Tilstandsbevisst modus aktiverer bare mens alarmen er deaktivert, og ber om deaktivering mens den venter, er utløst eller aktivert. Ukjent alarmtilstand utfører ingen handling.",
          "nextActionBody": "Godkjenn neste handling oppretter én godkjenning i minnet for de konfigurerte kontrollflatene og tidsvinduet. Det første samsvarende tillatte forsøket bruker den opp. Den slettes ved omlasting og lagres aldri i sikkerhetskopier.",
          "privacyBody": "Offentlige data inneholder bare maskerte aliaser og trygg aktivitet. PIN-koder, rå UID-er, fingeravtrykkmaler, hemmeligheter og godkjenninger under kjøring vises aldri her. Alle handlinger håndhever fortsatt brukertilgang, tillatelser, alarmtilstand og sensorkontroller."
        },
        "enrollmentHelp": "Start en guidet registrering, vis legitimasjonen til den valgte leseren, og følg nedtellingen og bekreftelsestrinnene direkte.",
        "userGroupSummary": "{{count}} legitimasjoner · {{active}} aktive",
        "userGroupSummary_one": "{{count}} legitimasjon · {{active}} aktiv",
        "userGroupAttention": "{{count}} krever oppmerksomhet",
        "userGroupAttention_one": "{{count}} krever oppmerksomhet"
      },
      "profileAuth": {
        "setupRequired": "Oppsett kreves",
        "configured": "Konfigurert",
        "allowed": "Tillatt",
        "unlink": "Fjern kobling",
        "password": "Passord",
        "haUser": "Home Assistant-bruker",
        "linkHaUser": "Koble HA-bruker",
        "pinLogin": "PIN-pålogging",
        "resetPassword": "Tilbakestill passord",
        "heading": "Profilpålogging – {{name}}",
        "personalActivation": "Aktivering av personlig telefon",
        "setupCodeTitle": "Engangskode for passordoppsett",
        "noLinks": "Ingen Home Assistant-brukere er koblet til.",
        "adminApprovalRequired": "Godkjenning fra administrator kreves",
        "personalRegistration": "Tillat registrering av personlig telefon",
        "setupCodeHelp": "Denne koden vises én gang og utløper om 15 minutter.",
        "personalRegistrationHelp": "Brukeren kan aktivere nye personlige telefoner. Eksisterende telefoner tilbakekalles ikke når dette er deaktivert.",
        "haLinkWarning": "Alle som kan logge på en delt Home Assistant-konto, får automatisk tilgang til denne RUBISE-profilen fra en godkjent personlig enhet.",
        "passwordRequired": "Trenger et appassord. Administratorer kan ikke logge på appen med alarm-PIN-en sin; tilbakestill passordet for å gi dem en engangskode for oppsett.",
        "open": "Profilpålogging"
      },
      "absence": {
        "open": "Fraværende…",
        "manage": "Fravær…",
        "badge": "Fraværende",
        "badgeUntil": "Fraværende til {until}",
        "dialogTitle": "{name} er borte",
        "explain": "Marker noen som Fraværende mens de er borte, for eksempel på reise. Alt kommer tilbake av seg selv når fraværet tar slutt.",
        "effectAlerts": "Telefonene deres får ingen alarmvarsler.",
        "effectDeparture": "Telefonavreise ignorerer dem: deres egne avreiseregler settes på pause, og de blokkerer eller forsinker aldri aktiveringen for de andre.",
        "effectSos": "SOS- og tvangsvarsler når dem fortsatt hvis de er SOS-mottaker.",
        "effectApp": "De kan fortsatt åpne appen, se alarmen og bruke PIN-en sin.",
        "untilDate": "Til en dato og et klokkeslett",
        "until": "Fraværende til",
        "untilTurnedOff": "Til noen avslutter det",
        "pinHelp": "En administrator-PIN kreves for å starte, endre eller avslutte et fravær.",
        "pinRequired": "Skriv inn en administrator-PIN.",
        "untilInvalid": "Velg en gyldig dato og et gyldig klokkeslett.",
        "untilPast": "Slutten må ligge i fremtiden.",
        "noAdminWarning": "Alle administratorer ville vært fraværende, så ingen ville fått sikkerhetsvarsler, for eksempel om mislykkede PIN-forsøk.",
        "start": "Marker som fraværende",
        "update": "Lagre endringer",
        "end": "Avslutt fravær",
        "saveFailed": "Fraværet kunne ikke lagres.",
        "badgeOnHold": "Fraværende · på vent",
        "householdOnHold": "Alle i husstanden ville da vært markert som Fraværende, så Fraværende settes på vent: alarmvarsler når fortsatt alle, også dem, til én persons fravær tar slutt. For en reise der alle drar, bruk Aktiver borte eller Aktiver ferie i stedet.",
        "householdUncovered": "Alle i husstanden ville da vært markert som Fraværende, og husstandssikringen er av, så ingen ville fått beskjed hvis alarmen går. For en reise der alle drar, bruk Aktiver borte eller Aktiver ferie i stedet.",
        "onHoldNow": "Alle i husstanden er markert som Fraværende, så Fraværende er på vent: alarmvarsler når alle til én persons fravær tar slutt.",
        "householdUncoveredNow": "Alle i husstanden er markert som Fraværende og husstandssikringen er av: ingen får beskjed hvis alarmen går.",
        "safeguardTitle": "Fraværende husstandsmedlemmer",
        "safeguardExplain": "Fraværende settes bare for hånd. Husstandssikring: hvis alle med en telefon eller et varslingsmål i RUBISE er markert som Fraværende, settes Fraværende på vent og alarmvarsler når fortsatt alle. For å endre dette kreves en administrator-PIN.",
        "safeguardOn": "Husstandssikring på",
        "safeguardOff": "Husstandssikring av",
        "safeguardTurnOn": "Slå på husstandssikringen",
        "safeguardTurnOff": "Slå av husstandssikringen",
        "safeguardOffWarning": "Når sikringen er av, betyr det at ingen får beskjed hvis alarmen går dersom alle markeres som Fraværende."
      },
      "pinRule": "En PIN-kode har 4 til 10 sifre.",
      "guestCannotDisarm": "En gjest kan aktivere, men ikke deaktivere. Velg Bruker hvis personen må kunne komme inn mens alarmen er på."
    },
    "modes": {
      "title": "Moduser",
      "labels": {
        "disarmed": "Deaktivert",
        "armed_home": "Aktivert hjemme",
        "armed_away": "Aktivert borte",
        "armed_night": "Aktivert natt",
        "armed_vacation": "Aktivert ferie",
        "armed_custom_bypass": "Tilpasset omgåelse",
        "triggered": "Utløst",
        "pending": "Venter",
        "arming": "Aktiverer",
        "arming_home": "Aktiverer hjemme",
        "arming_away": "Aktiverer borte",
        "sos_triggered": "SOS / Tvang utløst",
        "sos_cleared": "SOS / Tvang avsluttet"
      },
      "exitDelay": "Utgangsforsinkelse",
      "entryDelay": "Inngangsforsinkelse",
      "triggerDelay": "Utløserforsinkelse",
      "enabled": "Modus aktivert",
      "fields": {
        "modeLabel": "Modusetikett",
        "modeLabelDescription": "Valgfritt egendefinert navn som vises i panelet og Smart alarmkort. La stå tomt for å bruke den oversatte standarden for det valgte språket.",
        "triggerType": "Utløsertype",
        "triggerTypeDescription": "Umiddelbar utløser alarmen med en gang. Inngangsforsinkelse gir deg tid til å deaktivere før alarmen går.",
        "exitDelaySeconds": "Utgangsforsinkelse (sekunder)",
        "exitDelayDescription": "Tid til å forlate bygningen før denne modusen blir aktivert.",
        "entryDelaySeconds": "Tid til å deaktivere etter at en sone med inngangsforsinkelse er utløst.",
        "triggerTimeoutSeconds": "Tidsavbrudd for utløsing (sekunder)",
        "triggerTimeoutDescription": "Hvor lenge alarmen kan forbli utløst før den tilbakestilles automatisk.",
        "autoResetAfterTimeout": "Tilbakestill automatisk etter tidsavbrudd",
        "autoResetDescription": "Når dette er av, forblir alarmen utløst til den deaktiveres.",
        "activeZonesAndDelays": "Aktive soner",
        "excludedSensors": "Sensorunntak",
        "excludedSensorsDescription": "Utelat enkeltsensorer fra bare denne modusen når sonevalget ikke er nok.",
        "delay": "Forsinkelse",
        "delayMinusOne": "Bruk modusforsinkelse",
        "zoneDelayDescription": "Velg hvilke soner som er beskyttet i denne modusen.",
        "useTranslatedDefault": "Bruk oversatt standard"
      },
      "triggerTypes": {
        "instant": "Umiddelbar",
        "entry": "Inngangsforsinkelse"
      },
      "delays": {
        "title": "Tidsinnstilling",
        "edit": "Angi utgangstid, inngangstid og alarmvarighet.",
        "exitDelay": "Utgangsforsinkelse",
        "entryDelay": "Inngangsforsinkelse",
        "triggerTimeout": "Tidsavbrudd for utløsing",
        "autoReset": "Tilbakestill automatisk etter tidsavbrudd",
        "summary": "Utgang: {exit} s · Inngang: {entry} s · Tidsavbrudd for utløsing: {timeout}",
        "stayTriggeredUntilDisarmed": "Alarmen forblir utløst til den deaktiveres.",
        "untilDisarmed": "Til deaktivert"
      },
      "zoneDelays": {
        "title": "Soneforsinkelser",
        "description": "Angi ulike inngangsforsinkelser for enkeltsoner.",
        "edit": "Rediger soneforsinkelser",
        "useModeDefault": "Bruk modusforsinkelse",
        "instant": "Umiddelbar",
        "custom": "Egendefinert forsinkelse",
        "customSeconds": "Egendefinert forsinkelse i sekunder",
        "inactive": "Ikke aktiv",
        "summary": {
          "default": "Bruker modusforsinkelse",
          "instant": "Umiddelbar",
          "custom": "Egendefinert forsinkelse: {seconds} s"
        },
        "validation": {
          "invalid": "Angi en egendefinert forsinkelse i sekunder."
        },
        "sharedSensorHelp": "Når en sensor tilhører flere aktive soner, må alle sonene gi den samme effektive forsinkelse. Juster disse soneforsinkelsene før du lagrer modusen."
      },
      "sections": {
        "timing": "Tidsinnstilling",
        "protection": "Beskyttelse",
        "zoneDelays": "Soneforsinkelser",
        "identity": "Modusidentitet",
        "exceptions": "Sensorunntak",
        "impact": "Konfigurasjonens betydning",
        "identityHelp": "Angi visningsnavnet og velg om beskyttet sensoraktivitet utløser umiddelbart eller starter en inngangsforsinkelse.",
        "impactHelp": "Disse tallene beskriver potensielt beskyttede sensorer fra gjeldende konfigurasjon. Faktisk tilgjengelighet og alarmtilstander vurderes når modusen brukes.",
        "notifications": "Alarmvarsler",
        "notificationsHelp": "Velg alvorlighetsgraden som brukes når denne modusen utløses og for senere påminnelser om fortsatt utløst alarm. Inngangsforsinkelse og urelaterte varsler beholder sin egen policy."
      },
      "summary": {
        "modes": "Moduser",
        "zonesUsed": "Soner i bruk",
        "enabled": "Aktiverte moduser",
        "customDelays": "Egendefinerte forsinkelser",
        "exceptions": "Sensorunntak",
        "label": "Sammendrag av modus-konfigurasjon"
      },
      "card": {
        "emptyZone": "Tom sone",
        "sensorCount": "{{count}} sensorer",
        "sensorCount_one": "{{count}} sensor",
        "exceptionCount": "{{count}} unntak",
        "exceptionCount_one": "{{count}} unntak",
        "zoneCount": "{{count}} aktive soner",
        "zoneCount_one": "{{count}} aktiv sone",
        "customDelayCount": "{{count}} egendefinerte forsinkelser",
        "customDelayCount_one": "{{count}} egendefinert forsinkelse",
        "noProtectedZones": "Ingen beskyttede soner",
        "activeExceptions": "Unntak i aktive soner",
        "includesUnassigned": "Inkluderer ikke-tildelte sensorer",
        "potentiallyProtected": "Potensielt beskyttede sensorer",
        "noSensorsConfigured": "Ingen sensorer er tilgjengelige for modusspesifikke unntak.",
        "redundantException": "Ikke i en aktiv sone for øyeblikket; beholdt for fremtidig konfigurasjon",
        "alwaysOnSensor": "I en Alltid på-sone; alltid aktiv",
        "activateZoneForDelay": "Aktiver en sone under Beskyttelse før du angir en sonespesifikk forsinkelse.",
        "noZonesConfigured": "Ingen beskyttelsessoner er konfigurert ennå. Opprett soner før du stoler på denne modusen.",
        "noProtectedZonesHelp": "Denne modusen har for øyeblikket ingen aktive beskyttelsessoner. Den kan aktiveres, men vanlige sonesensorer vil ikke utløse den.",
        "unassignedWarning": "Ikke-tildelte sensorer er inkludert. Nye eller uorganiserte sensorer kan påvirke denne modusen helt til de er tildelt en vanlig sone."
      },
      "expand": "Utvid modusdetaljer",
      "collapse": "Skjul modusdetaljer",
      "subtitle": "Sammenlign og konfigurer hvordan hver aktivert modus beskytter soner, håndterer tidsinnstillinger og utelater enkeltsensorer.",
      "notificationSeverity": {
        "options": {
          "info": "Info",
          "warning": "Advarsel",
          "critical": "Kritisk",
          "emergency": "Nød",
          "device_default": "Bruk varslingsenhetens standard"
        },
        "cardSummary": "Varsler: {{severity}}",
        "label": "Alvorlighetsgrad for alarmvarsel",
        "help": {
          "info": "Bruker hvert måls konfigurerte atferd for Info.",
          "warning": "Bruker hvert måls konfigurerte atferd for Advarsel.",
          "device_default": "Hvert mål bruker sin egen standard varslingsmodus med mindre Meldingsredigering overstyrer den eksplisitt.",
          "emergency": "Bruker hvert måls konfigurerte atferd for Nød. Dette kan bruke den sterkeste konfigurerte leveringsmåten.",
          "critical": "Bruker hvert måls konfigurerte atferd for Kritisk. Se gjennom innstillingene for lyd og volumoverstyring før du stoler på det."
        },
        "description": "Gjelder varsler om Alarm utløst og Påminnelse om fortsatt utløst alarm for hendelser som startet i denne modusen. Eksplisitt leveringsatferd i Meldingsredigering har forrang."
      },
      "sharedZones": "Delt på tvers av soner",
      "openSensors": {
        "title": "Åpne dører og vinduer",
        "description": "Hva RUBISE gjør når en dør, et vindu eller en annen kontakt er åpen under aktivering. Bevegelsessensorer kontrolleres ikke.",
        "promptLabel": "Når du aktiverer fra Smart alarmkort",
        "prompt": {
          "confirm": "Be om bekreftelse",
          "confirmHelp": "List de åpne sensorene og aktiver først etter at du velger Aktiver likevel.",
          "warn": "Aktiver, og varsle deretter",
          "warnHelp": "Aktiver med en gang og vis hvilke sensorer som er åpne."
        },
        "armedLabel": "Hvis en sensor fortsatt er åpen når alarmen aktiveres",
        "armed": {
          "bypass": "Omgå den til den lukkes",
          "bypassHelp": "Alarmen aktiveres, sender et varsel om Aktivert med åpne sensorer og ignorerer den sensoren til den lukkes. Deretter beskytter den som vanlig.",
          "violation": "Behandle den som en åpning",
          "violationHelp": "En åpen inngangssensor starter inngangsforsinkelsen og en åpen umiddelbar sensor utløser alarmen, som om den nettopp hadde blitt åpnet."
        },
        "unattendedNote": "Tidsplaner, telefonavreise, MQTT, NFC-brikker og HomeKit eller Google kan ikke spørre, så de aktiverer og varsler. Appwidgeter og varslingsknapper aktiverer og varsler også.",
        "allowedTitle": "Tillatt åpen",
        "allowedDescription": "Kontakter som kan forbli åpne i denne modusen, for eksempel en soveromsdør om natten. De rapporteres aldri, og mens de er åpne forblir de omgått til de lukkes.",
        "notProtectedInMode": "ikke beskyttet i denne modusen",
        "noContacts": "Ingen dør-, vindus- eller kontaktsensorer er konfigurert."
      }
    },
    "zones": {
      "title": "Soner",
      "addZone": "Legg til sone",
      "editZone": "Rediger sone",
      "noZones": "Ingen soner er konfigurert",
      "zoneName": "Sonenavn",
      "zoneNameRequired": "Sonenavn er påkrevd",
      "options": {
        "title": "Sonens atferd"
      },
      "alwaysOn": {
        "label": "Alltid på (24 timer)",
        "help": "Sensorer i denne sonen utløser alarmen umiddelbart i alle tilstander, også Deaktivert og under utgangs- eller inngangsforsinkelser. Ingen modus kan slå dem av. Bruk det for gass-, vann- eller sabotasjesensorer som må få sirenen til å lyde.",
        "warning": "Alarmen, sirenene og Alarmreaksjoner går av dag og natt, også mens du er hjemme og alarmen er deaktivert. Legg bare til sensorer som alltid må utløse alarmen.",
        "badge": "Alltid på",
        "impact": "Umiddelbar i alle tilstander, også Deaktivert"
      },
      "confirmation": {
        "label": "Trenger en andre sensor",
        "help": "En enkelt sensor utløser ikke alarmen. En annen sensor i denne sonen må ogsåløse ut innenfor tidsvinduet. Reduserer falske alarmer fra én feilaktig eller overfølsom sensor.",
        "notWithAlwaysOn": "Ikke tilgjengelig for en Alltid på-sone, som utløser umiddelbart.",
        "window": "Bekreftelsesvindu",
        "note": "En enkelt utløsning alene registreres bare i historikken. En enkelt dørkontakt i denne sonen utløser ikke alarmen alene.",
        "needsTwo": "Bekreftelse med to sensorer krever minst to sensorer i sonen.",
        "windowRange": "Bekreftelsesvinduet må være mellom 10 og 600 sekunder.",
        "badge": "Andre sensor innen {seconds} s"
      },
      "deleteZone": "Slett sone",
      "sensorsInZone": "Sensorer i denne sonen",
      "noSensorsDiscovered": "Ingen sensorer er oppdaget ennå",
      "assignedSensors": "Tildelte sensorer",
      "sensorCount": "{{count}} sensorer",
      "sensorCount_one": "{{count}} sensor",
      "unassignedDescription": "{{count}} sensorer i ingen sone",
      "unassignedDescription_one": "{{count}} sensor i ingen sone",
      "builtin": {
        "entrance": "Inngang",
        "perimeter": "Omkrets",
        "interior": "Innendørs",
        "unassigned": "Ikke tildelt"
      },
      "summary": {
        "zones": "Soner",
        "empty": "Tomme soner",
        "assigned": "Tildelte sensorer",
        "unassigned": "Ikke-tildelte sensorer",
        "label": "Sammendrag av sonekonfigurasjon"
      },
      "instant": "Umiddelbar",
      "modeImpact": "Modusenes påvirkning",
      "entryDelay": "Inngangsforsinkelse",
      "deleteDialog": {
        "title": "Slett sone",
        "confirm": "Slett sone",
        "delays": "Referanser til egendefinerte forsinkelser",
        "sensors": "Sensorer uten noen annen sone blir ikke-tildelt",
        "modes": "Aktiverte moduser bruker denne sonen",
        "question": "Slette {{zone}}? Se gjennom konsekvensene før du fortsetter.",
        "result": "Selve sensorene beholdes. En sensor blir bare ikke-tildelt når den ikke har noe annet vanlig sonemedlemskap. Alarmmoduser og tidsinnstillinger endres ellers ikke."
      },
      "reviewModes": "Gå gjennom moduser",
      "customDelay": "{{seconds}} s egendefinert",
      "zoneIdentity": "Soneidentitet",
      "manageSensors": "Administrer sensorer",
      "assignSensors": "Tildel sensorer",
      "modeCount": "{{count}} aktive moduser",
      "modeCount_one": "{{count}} aktiv modus",
      "notUsedByModesShort": "Ikke brukt av moduser",
      "noSensors": "Ingen sensorer er tildelt",
      "expand": "Utvid sonedetaljer",
      "entryDelayCount": "{{count}} med inngangsforsinkelse",
      "entryDelayCount_one": "{{count}} med inngangsforsinkelse",
      "collapse": "Skjul sonedetaljer",
      "emptyState": {
        "title": "Opprett din første beskyttelsessone",
        "body": "Soner grupperer sensorer i områder som aktiverte moduser kan beskytte. Legg til en sone nå, og tildel deretter oppdagede sensorer."
      },
      "unassignedEmpty": "Alle oppdagede sensorer er tildelt",
      "notUsedByModes": "Denne sonen brukes ikke av noen aktiveringsmodus som er slått på.",
      "unassignedHelp": "Nye sensorer som ikke er tildelt ennå, vises her.",
      "emptyZoneHelp": "Tildel sensorer nå, eller la denne sonen stå klar for fremtidige enheter.",
      "modeImpactHelp": "En endring av sonemedlemskap påvirker alle aktiverte moduser som beskytter denne sonen.",
      "sensorPickerHelp": "Velg sensorene som beskyttes av denne sonen. En sensor kan tilhøre mer enn én vanlig sone.",
      "subtitle": "Organiser alarmsensorer i tydelige beskyttelsesområder og se hvordan hver sone deltar i aktiverte moduser.",
      "membershipWarning": "Endring av medlemskap påvirker {{count}} aktiverte moduser som bruker denne sonen. Se gjennom beskyttelsen deres etter at du har lagret.",
      "membershipWarning_one": "Endring av medlemskap påvirker {{count}} aktivert modus som bruker denne sonen. Se gjennom beskyttelsen etter at du har lagret.",
      "unassignedWarning": "Disse sensorene har ingen sone, så de teller i alle aktiveringsmoduser. Velg en sone for hver av dem.",
      "overlapReview": {
        "back": "Tilbake",
        "memberships": "Soner: {{zones}}",
        "confirm": "Bekreft delt medlemskap",
        "delayConflictTitle": "Juster soneforsinkelsene før du lagrer",
        "title": "Bekreft delt sensormedlemskap",
        "modes": "Moduser som potensielt påvirkes: {{modes}}",
        "delayConflict": "{{sensor}} har motstridende effektive forsinkelser i {{mode}}: {{zones}}.",
        "body": "Disse sensorene tilhører allerede en annen vanlig sone. Se gjennom den delte beskyttelsen før du lagrer.",
        "warning": "Når du aktiverer en sone som inneholder en delt sensor, beskyttes den fysiske sensoren. Én hendelse vurderes bare én gang."
      },
      "alsoBelongsTo": "Tilhører også {{zones}}",
      "chooseZone": "Velg en sone",
      "elsewhere": {
        "updated": "Denne sonen ble nettopp endret et annet sted. Endringene vises nå også her.",
        "conflict": "Dette ble også endret et annet sted: {{changes}}. Når du lagrer, beholdes din versjon.",
        "deleted": "Denne sonen ble slettet et annet sted. Lukk dette vinduet for å fortsette."
      },
      "alertOnlyMember": "Bare varsling nå: den varsler, men utløser ikke alarmen. Kryss av for å flytte den til denne sonen.",
      "zoneNameTaken": "Det finnes allerede en sone som heter «{{name}}». Velg et annet navn."
    },
    "sensorTypes": {
      "door": "Dør",
      "contact": "Kontakt",
      "window": "Vindu",
      "pir": "Bevegelse (PIR)",
      "motion": "Bevegelse",
      "rf": "RF-signal",
      "remote": "Fjernkontroll / knapp",
      "vibration": "Vibrasjon",
      "smoke": "Røyk",
      "co": "Karbonmonoksid",
      "water": "Vann",
      "unknown": "Ukjent",
      "camera": "Kamera",
      "garage_door": "Garasjeport",
      "garage": "Garasjeport",
      "opening": "Åpning",
      "laser": "Laserstråle",
      "glass_break": "Knust glass",
      "tamper": "Sabotasje",
      "gas": "Gass",
      "moisture": "Vannlekkasje",
      "leak": "Vannlekkasje",
      "occupancy": "Tilstedeværelse",
      "presence": "Nærvær",
      "heat": "Varme",
      "sound": "Lyd",
      "safety": "Sikkerhet"
    },
    "sensors": {
      "title": "Sensorer",
      "managed": "Administrerte sensorer",
      "unmanaged": "Uadministrerte sensorer",
      "integratedRfBridge": "Sensorer på den integrerte RF Bridge",
      "externalRfBridge": "Kompatibilitetssensorer for ekstern RF Bridge",
      "external": "Eksterne sensorer",
      "custom": "Egendefinerte sensorer",
      "externalEventNormalization": "Normalisering av eksterne hendelser",
      "addSensor": "Legg til sensor",
      "promoteToManaged": "Gjør administrert",
      "resetStats": "Tilbakestill statistikk",
      "clearHistory": "Tøm historikk",
      "inject": "Injiser",
      "reportStatistics": "Rapporter statistikk",
      "noCustomSensors": "Ingen egendefinerte sensorer ennå – legg til en nedenfor, eller de vises her når de gjøres administrerte.",
      "unmanagedDescription": "{{count}} har aktivitetshistorikk, men ingen administrert post",
      "unmanagedDescription_one": "{{count}} har aktivitetshistorikk, men ingen administrert post",
      "unmanagedHelp": "har aktivitetshistorikk, men ingen administrert post",
      "unmanagedBadge": "Uadministrert",
      "lastSeen": "Sist sett",
      "origins": {
        "integratedRfBridge": "RF Bridge intern",
        "externalRfBridge": "RF Bridge ekstern kompatibilitet",
        "external": "Ekstern"
      },
      "fields": {
        "sensorId": "Sensor-ID",
        "sensorIdHelp": "Bare små bokstaver, sifre og understreker",
        "sensorName": "Sensornavn",
        "displayName": "Visningsnavn",
        "stateOverride": "Overstyring av tilstand (valgfritt)",
        "stateOverrideHelp": "f.eks. «open» – la stå tomt for automatisk gjenkjenning",
        "alarmStateOverride": "Overstyring av alarmtilstand (valgfritt)",
        "alarmStateOverrideHelp": "La stå tomt for å bruke gjeldende alarmtilstand",
        "removeFromZones": "Fjern fra soner",
        "removeFromZonesHelp": "Fjern denne sensoren fra alle konfigurerte alarmsoner.",
        "removeFromHeatmap": "Fjern fra varmekart",
        "removeFromHeatmapHelp": "Skjul denne sensoren fra varmekartet, men behold den vanlige aktivitetshistorikken.",
        "clearHistoryHelp": "Slett denne sensorens aktivitetshistorikk og varmekart-/statistikkdata permanent.",
        "eventType": "Hendelsestype",
        "maps": "Tilordner",
        "label": "Etikett",
        "haEventType": "HA-hendelsestype",
        "mqttPerSensorTopic": "Tilstandstopic per sensor",
        "mqttGenericSensorEvent": "Generisk MQTT sensor_event-topic",
        "mqttGenericSensorEventHelp": "Denne sensoren lytter via den delte MQTT sensor_event-topicen. Payloaden må inneholde denne sensor-ID-en.",
        "activeOpenPayloads": "Aktive/åpne payloads",
        "inactiveClosedPayloads": "Inaktive/lukkede payloads",
        "binarySensorEntityHelp": "Bare binary_sensor-entiteter støttes som alarminnganger i denne versjonen.",
        "sensorType": "Sensortype"
      },
      "bindings": {
        "entityBindings": "Entitetskoblinger",
        "noBindings": "Ingen koblinger – sensoren mottar bare RF-hendelser",
        "addBinding": "Legg til kobling",
        "addEntityBinding": "Legg til entitetskobling",
        "entityBinding": "Entitetskobling",
        "rfBridgeEvent": "RF Bridge-hendelse",
        "manualOnly": "Bare manuell",
        "entityId": "Entitets-ID",
        "activeStates": "Aktive tilstander (kommaseparert)",
        "activeStatesHelp": "Standard: «on»",
        "kinds": {
          "ha_entity_state": "Entitetskobling",
          "rf_bridge_event": "RF Bridge-hendelse",
          "manual": "Bare manuell",
          "mqtt_state": "MQTT-tilstandstopic",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "mqttStateTopic": "MQTT-tilstandstopic",
        "enableBinding": "Aktiver kobling",
        "mqttHelp": "MQTT-koblinger gjør eksisterende MQTT-enhetsmeldinger om til sensorhendelser i Home Alarm.",
        "topic": "Topic",
        "topicHelp": "Jokertegn støttes ikke i v1.1.",
        "payloadFormatText": "Tekst-payload",
        "payloadFormatJson": "JSON-payload",
        "qos": "QoS",
        "ignoreRetained": "Ignorer retained-meldinger",
        "ignoreRetainedHelp": "Anbefalt. Retained MQTT-meldinger bør vanligvis ikke utløse alarmer.",
        "retainedCanTriggerAlarm": "Retained-meldinger kan utløse alarm",
        "retainedCanTriggerAlarmHelp": "Aktiver dette bare hvis du forstår risikoen ved gjentatte retained-tilstander.",
        "openPayloads": "Payloads for åpen",
        "closedPayloads": "Payloads for lukket",
        "activePayloads": "Payloads for aktiv",
        "inactivePayloads": "Payloads for inaktiv",
        "wetPayloads": "Payloads for våt",
        "dryPayloads": "Payloads for tørr",
        "detectedPayloads": "Payloads for oppdaget",
        "clearPayloads": "Payloads for i ro",
        "jsonSensorIdPath": "JSON-sti for sensor-ID",
        "jsonSensorIdPathHelp": "Punktum-sti som brukes for delte topics, for eksempel payload.id",
        "jsonStatePath": "JSON-sti for tilstand",
        "jsonStatePathHelp": "Påkrevd i JSON-modus, for eksempel state eller payload.state",
        "jsonEventPath": "JSON-sti for hendelse",
        "jsonEventPathHelp": "Valgfritt. Overstyrer den avledede hendelsen når den finnes.",
        "jsonNamePath": "JSON-sti for navn",
        "jsonNamePathHelp": "Valgfri overstyring av visningsnavn, bare for historikk/logging.",
        "matchSensorId": "Match sensor-ID",
        "matchSensorIdHelp": "Anbefalt for delte JSON-topics, slik at ett topic kan mate flere administrerte sensorer.",
        "retainedWarning": "Ikke la retained-meldinger utløse alarmer med mindre du uttrykkelig vil at gjentatt retained-tilstand skal gå inn i alarmkjeden.",
        "validation": {
          "entityIdRequired": "Entitets-ID er påkrevd",
          "topicRequired": "Topic er påkrevd",
          "wildcardsNotSupported": "MQTT-jokertegn støttes ikke her ennå",
          "invalidQos": "QoS må være 0, 1 eller 2",
          "payloadMappingRequired": "Legg til minst én payload-tilordning for tekstmodus",
          "jsonStatePathRequired": "JSON-sti for tilstand er påkrevd",
          "payloadMappingOverlap": "Den samme normaliserte verdien kan ikke bety både aktiv og inaktiv: {{values}}",
          "invalidNumber": "Skriv inn et heltall fra 0 til {{max}}."
        },
        "editBinding": "Rediger kobling",
        "normalization": "Normalisering av payload",
        "trimWhitespace": "Fjern omkringliggende blanktegn",
        "trimWhitespaceHelp": "Fjerner mellomrom, tabulatorer og linjeskift før sammenligning.",
        "normalizeLineEndings": "Normaliser linjeskift",
        "normalizeLineEndingsHelp": "Behandler Windows- og Unix-linjeskift likt.",
        "caseSensitive": "Skille mellom store og små bokstaver",
        "caseSensitiveHelp": "Når dette er aktivert, er ON og on forskjellige payloads.",
        "stripSurroundingQuotes": "Fjern omkringliggende anførselstegn som samsvarer",
        "stripSurroundingQuotesHelp": "Avansert kompatibilitetsvalg for enheter som sender med bokstavelige anførselstegn.",
        "unknownPayloadPolicy": "Atferd for ukjent payload",
        "rejectKeepState": "Avvis og behold gjeldende sensortilstand",
        "removeKeepsSensor": "Når du fjerner en kobling, beholdes den administrerte sensoren og sensor-ID-en forblir reservert. Bruk Slett sensor for å fjerne sensoren og frigi ID-en.",
        "autoClearSeconds": "Tilbake til i ro etter (sekunder)",
        "burstAndHealth": "Gjentakelser og overvåking",
        "retriggerSeconds": "Gjentakelsesvindu (sekunder)",
        "supervisionHours": "Meld som manglende etter (timer)",
        "presetHealth": "Settes også opp av den guidede konfigurasjonen: {{fields}}.",
        "supervisionHoursHelp": "Merk sensoren som stille og send varsel når ingenting kommer inn på så lang tid. 0 eller tomt slår det av.",
        "autoClearSecondsHelp": "For sensorer som bare rapporterer når de utløses: gå tilbake til i ro etter denne tiden. Ignoreres når sensoren rapporterer sin egen i ro-verdi.",
        "retriggerSecondsHelp": "Gjentakelser av den samme aktive meldingen innenfor dette vinduet teller som én hendelse. Nyttig for RF-sensorer som sender koden flere ganger.",
        "entityMissing": "Home Assistant har ingen entitet som heter {{entity}}. Kontroller skrivemåten. Inntil den finnes, beskytter ikke denne sensoren noe."
      },
      "dialogs": {
        "injectEvent": "Injiser hendelse",
        "injectHelp": "Sender manuelt en sensorhendelse inn i alarmkjeden, som om sensoren hadde utløst.",
        "resetStatsHelp": "Dette nullstiller analysedata for {{name}}. Aktivitetshistorikken forblir intakt og kan bla gjennom.",
        "clearHistoryWarning": "Dette sletter permanent alle aktivitetsloggoppføringer for denne sensoren på alle datoer. Dette kan ikke angres. Statistikken nullstilles også.",
        "clearHistoryCannotUndo": "Dette sletter permanent alle aktivitetsloggoppføringer for denne sensoren på alle datoer. Dette kan ikke angres.",
        "typeSensorNameToConfirm": "Skriv inn sensornavnet for å bekrefte",
        "deleteSensor": "Slett sensor",
        "deleteWarning": "Fjerner den administrerte posten for {{name}}. Aktivitetshistorikken beholdes med mindre du uttrykkelig tømmer den nedenfor."
      },
      "actions": {
        "injecting": "Injiserer...",
        "clearAllHistory": "Tøm all historikk",
        "addMqttSensor": "Legg til MQTT-sensor",
        "addCustomSensor": "Legg til egendefinert sensor",
        "addHaEntitySensor": "Legg til HA-entitetssensor",
        "addFromDevices": "Legg til fra Enheter",
        "openRfBridge": "Åpne RF Bridge",
        "promoteToMqtt": "Gjør om til MQTT",
        "promoteToCustom": "Gjør om til egendefinert",
        "promoteToHaEntity": "Gjør om til HA-entitet",
        "configureMqttBinding": "Konfigurer MQTT-kobling",
        "configureEntityBinding": "Konfigurer entitetskobling",
        "injectAccepted": "Sensorhendelsen er godtatt for behandling."
      },
      "validation": {
        "sensorIdRequired": "Sensor-ID er påkrevd",
        "sensorIdFormat": "ID må bestå av små bokstaver, sifre eller understreker",
        "sensorNameRequired": "Sensornavn er påkrevd",
        "sensorIdExists": "En sensor med denne ID-en finnes allerede",
        "injectFailed": "Injisering mislyktes",
        "nameDoesNotMatch": "Navnet stemmer ikke – skriv inn sensornavnet nøyaktig for å bekrefte",
        "nameDoesNotMatchClearHistory": "Navnet stemmer ikke – skriv inn sensornavnet nøyaktig for å tømme historikken",
        "labelRequired": "Etikett er påkrevd",
        "eventTypeRequired": "Hendelsestype er påkrevd",
        "sensorIdMappingRequired": "Feltet sensor_id må tilordnes – systemet må kunne identifisere sensoren",
        "binarySensorRequired": "Bruk en binary_sensor-entitet for alarminnganger"
      },
      "externalEventHelp": "Tilordne egendefinerte HA-hendelsestyper til alarmkjeden ved å definere hvilke innkommende hendelsesfelt som tilsvarer sensor_id, navn, type og tilstand. Felt uten tilordning bruker trygge reserveverdier.",
      "noExternalEventSources": "Ingen eksterne hendelseskilder er konfigurert.",
      "externalSources": {
        "notes": {
          "sensorId": "Identifiserer sensoren",
          "sensorName": "Tomt felt bruker sensor-ID-en",
          "state": "For eksempel motion eller open; kan være tomt",
          "time": "Tomt felt bruker gjeldende tidspunkt",
          "unused": "Lagres med hendelsen, men brukes ikke av alarmen"
        },
        "add": "Legg til ekstern hendelseskilde",
        "edit": "Rediger ekstern hendelseskilde"
      },
      "sections": {
        "integratedRfBridge": "Sensorer på den integrerte RF Bridge",
        "integratedRfBridgeDesc": "Sensorer som eies av parings- og importflyten til den integrerte RF Bridge.",
        "mqtt": "MQTT-sensorer",
        "mqttDesc": "Sensorer som styres av generiske MQTT sensor_event-payloads eller av koblinger til MQTT-tilstandstopic per sensor.",
        "haEntity": "Sensorer fra HA-entiteter",
        "haEntityDesc": "Home Assistant binary_sensor-entiteter som er koblet som alarminnganger.",
        "custom": "Egendefinerte sensorer",
        "customDesc": "Manuelle sensorer, plassholdere, testsensorer eller sensorer fra eksterne integrasjoner som ikke hører til en dedikert kildebehandler.",
        "unmanaged": "Uadministrerte sensorer",
        "unmanagedDesc": "Sensorer med aktivitetshistorikk, men uten administrert post.",
        "externalNormalization": "Normalisering av eksterne hendelser",
        "externalNormalizationDesc": "Tilordne egendefinerte Home Assistant-hendelsestyper til alarmkjeden ved å definere hvilke innkommende hendelsesfelt som tilsvarer sensor-ID, navn, type, tilstand og hendelse."
      },
      "empty": {
        "noRfBridgeSensors": "Ingen integrerte RF Bridge-sensorer. Par eller importer sensorer fra fanen RF Bridge.",
        "noMqttSensors": "Ingen MQTT-sensorer ennå.",
        "noHaEntitySensors": "Ingen HA-entitetssensorer. Legg til en fra Enheter -> Alarminnganger.",
        "noCustomSensors": "Ingen egendefinerte sensorer ennå."
      },
      "warnings": {
        "rfBridgeDisabled": "Den integrerte RF Bridge er deaktivert. Eksisterende RF-sensorer er fortsatt tilgjengelige for historikk, soner og innstillinger, men direkte RF-mottak er deaktivert.",
        "mqttDisabled": "MQTT-broen er deaktivert. Eksisterende MQTT-sensorer er lagret, men mottar ikke MQTT-oppdateringer."
      },
      "details": {
        "genericMqttSensorEvent": "Generisk MQTT sensor_event-kilde",
        "entity": "Entitet",
        "rfBridgeBinding": "RF Bridge-kobling",
        "sourceHint": "Kilde",
        "format": "Format"
      },
      "badges": {
        "haEntityExposed": "HA-entitet eksponert",
        "internalOnly": "Bare intern"
      },
      "delete": {
        "title": "Slett sensor",
        "description": "Slett {{name}} ({{id}}) og alle de aktive koblingene permanent.",
        "dependencies": "Berørt aktiv konfigurasjon",
        "bindingsRemoved": "{{count}} koblinger fjernes.",
        "bindingsRemoved_one": "{{count}} kobling fjernes.",
        "membershipsRemoved": "{{count}} sone- eller modusmedlemskap fjernes.",
        "membershipsRemoved_one": "{{count}} sone- eller modusmedlemskap fjernes.",
        "rulesDisabled": "{{count}} sensorvarsel- eller oppskriftsregler deaktiveres.",
        "rulesDisabled_one": "{{count}} sensorvarsel- eller oppskriftsregel deaktiveres.",
        "historyPreserved": "Historisk aktivitet og analyser forblir lesbare.",
        "releaseId": "Sensor-ID {{id}} blir tilgjengelig for umiddelbar gjenbruk.",
        "confirm": "Slett sensor",
        "success": "{{name}} er slettet. ID {{id}} er nå tilgjengelig.",
        "failed": "Sensoren kunne ikke slettes.",
        "instanceMismatch": "Denne sensoren ble endret etter at dialogen åpnet. Oppdater før du sletter den.",
        "idNowAvailable": "ID {{id}} er nå tilgjengelig."
      },
      "help": {
        "openAria": "Åpne hjelp for Sensorer",
        "links": {
          "custom": "Slik fungerer egendefinerte sensorer",
          "ha": "Slik fungerer sensorer fra Home Assistant-entiteter",
          "rf": "Slik fungerer eierskap til RF-sensorer",
          "mqtt": "Slik fungerer MQTT-sensorkoblinger",
          "unmanaged": "Se gjennom uadministrerte aktivitetskilder",
          "externalEvents": "Slik fungerer normalisering av eksterne hendelser"
        },
        "panelDescription": "Administrer sensoridentitet, kildekoblinger, alarmdeltakelse og diagnostikk på tvers av RF, MQTT, Home Assistant og egendefinerte integrasjoner."
      },
      "modern": {
        "summary": {
          "disabled": "Deaktivert",
          "enabled": "Aktivert",
          "alertOnly": "Bare varsling",
          "attention": "Krever oppmerksomhet",
          "total": "Administrerte sensorer",
          "label": "Sensorsammendrag",
          "unassigned": "Ikke tildelt"
        },
        "status": {
          "disabled": "Deaktivert",
          "enabled": "Aktivert",
          "alert_only": "Bare varsling",
          "all": "Alle statuser",
          "needs_attention": "Krever oppmerksomhet",
          "unassigned": "Ikke tildelt"
        },
        "filters": {
          "all": "Alle",
          "unmanaged": "Uadministrert",
          "event_mappings": "Hendelsestilordninger",
          "source": "Filtrer etter kilde",
          "status": "Filtrer etter status",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "custom": "Egendefinert",
          "camera": "Kamera"
        },
        "details": {
          "zone": "Sone",
          "origin": "Opprinnelse",
          "policy": "Policy",
          "bindings": "Koblinger",
          "currentState": "Gjeldende tilstand",
          "activeModes": "Aktiv i moduser",
          "sourceBinding": "Kilde og kobling",
          "participation": "Alarmdeltakelse",
          "zoneModes": "Konsekvenser for soner og moduser",
          "identity": "Identitet og deltakelse",
          "normalPolicy": "Normal alarmdeltakelse",
          "bindingHealth": "Koblingens helse"
        },
        "title": "Sensorer",
        "actions": {
          "configure": "Konfigurer",
          "openRf": "Åpne RF Bridge",
          "openMqtt": "Åpne MQTT-behandler",
          "openZones": "Åpne Soner",
          "openModes": "Åpne Moduser",
          "openAlerts": "Åpne Sensorvarsler",
          "more": "Flere sensorhandlinger",
          "expand": "Utvid sensordetaljer",
          "collapse": "Skjul sensordetaljer",
          "addMapping": "Legg til tilordning",
          "splitCameraChannel": "Skill ut sensor",
          "channelSplit": "Deteksjonen er flyttet til sin egen sensor. Tildel sonen i Soner."
        },
        "addSensor": "Legg til sensor",
        "badges": {
          "alertOnly": "Bare varsling",
          "unassigned": "Ikke tildelt"
        },
        "groups": {
          "count": "{{count}} elementer",
          "count_one": "{{count}} element",
          "mqtt": {
            "title": "MQTT-sensorer",
            "description": "Sensorer som styres av generiske MQTT-hendelser eller koblinger til tilstandstopic."
          },
          "custom": {
            "title": "Egendefinerte sensorer",
            "description": "Manuelle sensorer og sensorer fra eksterne integrasjoner som RUBISE administrerer direkte."
          },
          "unmanaged": {
            "title": "Uadministrerte sensorer",
            "description": "Aktivitetsposter som ennå ikke har en administrert sensoridentitet."
          },
          "attention": "{{count}} krever oppmerksomhet",
          "attention_one": "{{count}} krever oppmerksomhet",
          "ha_entity": {
            "title": "Sensorer fra Home Assistant-entiteter",
            "description": "Home Assistant-entiteter som er koblet som alarminnganger."
          },
          "integrated_rf_bridge": {
            "title": "Sensorer på den integrerte RF Bridge",
            "description": "Parede sensorer som eies av den integrerte RF Bridge."
          },
          "event_mappings": {
            "title": "Normalisering av eksterne hendelser",
            "description": "Tilordninger som oversetter egendefinerte Home Assistant-hendelser til normalisert sensoraktivitet."
          },
          "camera": {
            "title": "Kamerasensorer",
            "description": "Kameradeteksjoner som administreres gjennom den sentrale sensorkjeden."
          }
        },
        "addFromHa": "Legg til fra Home Assistant",
        "pairRf": "Par RF-sensor",
        "search": "Søk etter sensorer",
        "addMqtt": "Legg til MQTT-sensor",
        "health": {
          "healthy": "Koblingen er i orden",
          "available": "Entiteten er tilgjengelig",
          "sourceUnavailable": "Kilden er utilgjengelig",
          "manual": "Ingen automatisk kobling",
          "missingBinding": "Nødvendig kobling mangler",
          "deviceIssue": "Enheten krever oppmerksomhet"
        },
        "addCustom": "Legg til egendefinert sensor",
        "lastActivity": "Siste aktivitet: {{value}}",
        "empty": {
          "noMatchesTitle": "Ingen samsvarende sensorer",
          "noMappings": "Ingen eksterne hendelsestilordninger samsvarer med gjeldende filtre.",
          "noUnmanaged": "Ingen uadministrerte aktivitetsposter samsvarer med gjeldende filtre.",
          "noMatches": "Endre søket eller filtrene, eller legg til en sensor for denne kilden."
        },
        "subtitle": "Administrer sensoridentitet, kildekoblinger, alarmdeltakelse, soner, aktivitet og diagnostikk."
      },
      "guidedTest": {
        "setup": {
          "presets": "Hurtigtestforhåndsvalg",
          "zones": "Soner",
          "sensors": "Sensorer",
          "phases": "Testfaser",
          "name": "Øktnavn",
          "duration": "Øktvarighet",
          "namePlaceholder": "Installasjonstest",
          "noMode": "Ingen referansemodus",
          "session": "Oppsett av testøkt",
          "mode": "Referansearmeringsmodus",
          "acknowledge": "Jeg forstår at dette er en skyggetest og at den ekte alarmen forblir deaktivert.",
          "notificationTarget": "Varslingsmål",
          "credentials": "Legitimasjon og lesere",
          "actionTargets": "Handlings- og sirenemål",
          "outputs": "Varsler og utganger",
          "credentialsHelp": "Velg den ekte legitimasjonen og leserne som kan brukes under skyggeøkten.",
          "outputsHelp": "Velg valgfrie mål for varsler og utganger. Varsler bruker den vanlige leveringskjeden. En valgt utgang kjører bare etter eksplisitt bekreftelse og autorisasjon med administrator-PIN.",
          "readers": "Legitimasjonslesere",
          "sessionType": "Øktype"
        },
        "metrics": {
          "passed": "Bestått",
          "attention": "Krever oppmerksomhet",
          "total": "Valgt",
          "progress": "Fremdrift",
          "credentials": "Observert legitimasjon"
        },
        "actions": {
          "adminPin": "Administrator-PIN",
          "pause": "Pause",
          "resume": "Fortsett",
          "start": "Start test",
          "finish": "Fullfør test",
          "sessions": "Testøkter",
          "run": "Kjør guidet test",
          "inaccessible": "Merk som ikke nåbar",
          "needsReview": "Må gjennomgås",
          "skip": "Hopp over",
          "retest": "Test på nytt",
          "sendNotification": "Send testvarsel",
          "testOutput": "Kjør fokusert test",
          "liveTitle": "Fokusert direktetest av utgang",
          "rehearseDelays": "Kjør skyggeprøve av forsinkelser",
          "none": "Ingen handlings- eller sirenemål ble valgt for denne økten.",
          "confirmOutput": "Kjøre en fokusert direktetest av {target}? Den valgte enheten kan slå seg på, lage lyd eller bevege seg. Alarmtilstanden endres ikke.",
          "liveWarning": "Denne valgfrie testen kan aktivere den valgte enheten. Den krever eksplisitt bekreftelse og en administrator-PIN. Den aktiverer eller deaktiverer aldri RUBISE."
        },
        "tabs": {
          "reports": "Rapporter",
          "session": "Testøkt"
        },
        "phases": {
          "delays": "Gjennomgang av forsinkelser",
          "review": "Sluttgjennomgang",
          "walk_test": "Gangtest av sensorer",
          "notifications": "Gjennomgang av varsler",
          "actions": "Gjennomgang av handlinger og utganger",
          "credentials": "Test av legitimasjon"
        },
        "events": "Observerte hendelser",
        "session": {
          "expires": "Økten utløper {{value}}"
        },
        "phaseResult": {
          "inaccessible": "Kunne ikke nås på en trygg måte i løpet av denne økten.",
          "reviewed": "Gjennomgått i skyggemodus; kontrollert direktebekreftelse kan fortsatt være nødvendig."
        },
        "waiting": "Venter på fysisk sensoraktivitet...",
        "reports": {
          "empty": "Ingen rapporter fra guidede tester er tilgjengelige ennå.",
          "json": "Last ned JSON",
          "csv": "Last ned CSV"
        },
        "shadow": {
          "title": "Skyggetest: den ekte alarmen forblir deaktivert",
          "body": "Valgte fysiske sensor- og legitimasjonshendelser observeres uten å starte inngangsforsinkelse, utløse alarmen, kjøre oppskrifter eller styre maskinvare."
        },
        "notReady": "Testen kan ikke starte før beredskapskontrollene er bestått.",
        "errors": {
          "acknowledge": "Bekreft sikkerhetsbegrensningen for skyggetesten før du starter.",
          "popupBlocked": "Nettleseren blokkerte utskriftsvinduet. Tillat popup-vinduer for Home Assistant og prøv igjen."
        },
        "phaseHelp": {
          "review": "Bekreft resultater, begrensninger og oppfølgingsarbeid før du fullfører rapporten.",
          "delays": "Gå gjennom inngangs- og utgangstiden for den valgte modusen uten å starte en ekte nedtelling.",
          "actions": "Gå gjennom sirener, releer, MQTT, ESPHome og utganger fra oppskrifter. Denne skyggeøkten aktiverer dem ikke.",
          "notifications": "Gå gjennom rutingen og bruk den eksisterende kontrollerte varseltesten når det kreves bekreftelse av levering.",
          "credentials": "Bruk godkjent legitimasjon på de vanlige leserne. Skanningen observeres, men ingen alarmhandling kjøres.",
          "walk_test": "Aktiver hver valgte fysiske sensor. Kontakter må åpnes og lukkes; bevegelsessensorer trenger én aktivering."
        },
        "subtitle": "Verifiser sensorer, legitimasjon, forsinkelser, varsler og utganger i en kontrollert skyggeøkt.",
        "status": {
          "passed": "Bestått",
          "needs_review": "Må gjennomgås",
          "skipped": "Hoppet over",
          "active": "Aktiv",
          "paused": "På pause",
          "cancelled": "Avbrutt",
          "expired": "Utløpt",
          "failed": "Mislyktes",
          "unavailable": "Utilgjengelig",
          "denied": "Avvist",
          "waiting": "Venter",
          "completed": "Fullført",
          "recognized": "Gjenkjent",
          "in_progress": "Pågår",
          "inaccessible": "Ikke nåbar",
          "starting": "Starter",
          "idle": "Kjører ikke"
        },
        "event": {
          "pause": "Testen satt på pause",
          "start": "Testen startet",
          "resume": "Testen fortsatte",
          "finish": "Testen er fullført",
          "cancel": "Testen ble avbrutt",
          "skip": "Sensor hoppet over",
          "phase_result": "Fasens resultat registrert",
          "retest_sensor": "Ny test av sensor startet",
          "sensor_observed": "Fysisk sensor observert",
          "needs_review": "Sensor merket for gjennomgang",
          "observation_ignored": "Utrygg observasjon ignorert",
          "inaccessible": "Sensor merket som ikke nåbar",
          "out_of_scope_sensor_observed": "Sensor utenfor omfanget observert på en trygg måte",
          "credential_observed": "Legitimasjon observert"
        },
        "unknownReader": "Ukjent leser",
        "confirm": {
          "finish": "Fullføre denne guidede testen og opprette rapporten?",
          "cancel": "Avbryte denne guidede testen? Observasjoner som allerede er samlet inn, blir værende i rapporten.",
          "finishIncomplete": "{{count}} valgte sensorer er fortsatt ufullstendige. Fullføre testen og registrere dem som at de krever oppmerksomhet?",
          "finishIncomplete_one": "{{count}} valgt sensor er fortsatt ufullstendig. Fullføre testen og registrere den som at den krever oppmerksomhet?"
        },
        "credentials": {
          "waiting": "Bruk en ekte legitimasjon på en konfigurert leser. Gjenkjenningen registreres, men ingen alarmhandling kjøres."
        },
        "title": "Guidet alarmtest",
        "presets": {
          "credentials": "Legitimasjon og lesere",
          "full_installation": "Full installasjon",
          "sensors": "Alle alarmsensorer",
          "notifications": "Bare varsler",
          "actions": "Bare sirener og handlinger"
        },
        "sessionTypes": {
          "failed_items_retest": "Test mislykkede elementer på nytt",
          "selected_sensors": "Valgte sensorer",
          "selected_zones": "Valgte soner",
          "full_installation": "Full installasjon",
          "post_maintenance": "Kontroll etter vedlikehold"
        },
        "delays": {
          "exit": "Utgangsforsinkelse",
          "entry": "Inngangsforsinkelse",
          "trigger": "Utløserforsinkelse",
          "mode": "Referansemodus",
          "noMode": "Velg en referansemodus når du oppretter økten for å prøve ut tidskonfigurasjonen."
        },
        "readiness": {
          "warningTitle": "Beredskapsadvarsel",
          "session_already_active": "En guidet testøkt er allerede aktiv.",
          "alarm_not_disarmed": "Deaktiver alarmen før du starter en guidet test.",
          "system_restore_active": "Vent til systemgjenopprettingen er ferdig.",
          "rf_pairing_active": "RF-paring er aktiv og kan påvirke sensorobservasjoner.",
          "sos_incident_active": "Løs den aktive SOS- eller tvangshendelsen før du tester.",
          "alarm_transition_or_incident_active": "Vent til den aktive alarmovergangen eller hendelsen er ferdig.",
          "credential_enrollment_active": "Registrering av legitimasjon er aktiv og kan påvirke observasjoner av legitimasjon."
        },
        "notifications": {
          "none": "Ingen varslingsmål ble valgt for denne økten."
        }
      },
      "mqttHealth": {
        "turnOn": "Slå på",
        "online": "Online",
        "offline": "Offline",
        "silent": "Stille",
        "tamper": "Sabotasje",
        "connection": "Tilkobling",
        "unknown": "Ukjent",
        "batteryLabel": "Batteri",
        "refresh": "Oppdater",
        "signal": "Signal",
        "lastMessage": "Siste melding",
        "state": "Tilstand: {{value}}",
        "title": "MQTT-enhet",
        "recent": "Nylige meldinger",
        "battery": "Batteri {{value}} %",
        "subscribed": "Lytter til topic",
        "batteryLow": "Lavt batteri {{value}} %",
        "importZigbee2mqtt": "Importer fra Zigbee2MQTT",
        "notReported": "Ikke rapportert av enheten",
        "listenFailed": "Kunne ikke starte lytting.",
        "listen": "Lytt etter neste melding",
        "listening": "Lytter i 2 minutter. Utløs sensoren nå.",
        "noRecent": "Ingen nylige meldinger. Bruk Lytt, og utløs deretter sensoren.",
        "inputOff": "MQTT-sensorinngang er av. MQTT-sensorer ignoreres til den er på."
      }
    },
    "sensorAlerts": {
      "title": "Sensorvarsler",
      "rules": "Regler",
      "addRule": "Legg til regel",
      "enable": "Aktiver sensorvarsler",
      "enableDescription": "Send varsler når enkeltsensorer utløses utenfor en alarm",
      "noRules": "Ingen regler er konfigurert. Legg til en regel for å motta varsler fra enkeltsensorer.",
      "addRuleDialog": "Legg til regel for sensorvarsel",
      "editRuleDialog": "Rediger regel for sensorvarsel",
      "deleteRule": "Slett regel",
      "monitoring": {
        "title": "Varsler fra Home Assistant binary sensors",
        "description": "Varsler fra Home Assistant binary sensors varsler deg når valgte sensorer oppdager aktivitet, selv når alarmen er deaktivert. De utløser ikke alarmen og endrer ikke alarmtilstanden.",
        "notAlarm": "Varsler fra Home Assistant binary sensors er uavhengige av alarmarmering. De sender varsler og hendelser, men utløser ikke alarmen."
      },
      "tabs": {
        "rules": "Regler",
        "active": "Nylige varsler",
        "settings": "Innstillinger"
      },
      "actions": {
        "addRule": "Legg til varselregel",
        "addMonitoringAlert": "Legg til varsel fra Home Assistant binary sensor",
        "addRuleShort": "Legg til regel",
        "test": "Test",
        "edit": "Rediger",
        "delete": "Slett",
        "acknowledge": "Kvitter",
        "mute": "Demp i 1 time",
        "muteUntilCleared": "Demp til i ro",
        "save": "Lagre",
        "cancel": "Avbryt",
        "createAlert": "Opprett varsel",
        "selectSensors": "Velg sensorer",
        "selectZones": "Velg soner",
        "selectTargets": "Velg mål",
        "advancedSettings": "Avanserte innstillinger",
        "saveSelection": "Lagre valg",
        "saveTargets": "Lagre mål",
        "saveAdvanced": "Lagre avanserte innstillinger",
        "addSensorAlert": "Legg til varselregel",
        "refreshHelp": "Last inn regler for sensorvarsler og status for nylige varsler på nytt"
      },
      "dialog": {
        "addTitle": "Legg til sensorvarsel",
        "editTitle": "Rediger sensorvarsel",
        "subtitle": "Send et varsel når valgte sensorer eller soner blir aktive. Dette utløser ikke alarmen.",
        "selectSensorsTitle": "Velg sensorer",
        "selectTargetsTitle": "Velg varslingsmål",
        "advancedTitle": "Avanserte innstillinger",
        "selectMonitoringSensorsTitle": "Velg overvåkingssensorer"
      },
      "alertTypes": {
        "default": {
          "title": "Standard – all sensoraktivitet",
          "description": "Varsle når valgte sensorer endrer tilstand eller blir aktive."
        },
        "activity": {
          "title": "Aktivitet oppdaget",
          "description": "For bevegelses-, tilstedeværelses-, vibrasjons-, nærværs- og lydsensorer."
        },
        "opened": {
          "title": "Dør/vindu åpnet",
          "description": "For dører, vinduer, porter, garasjeporter og postkassesensorer."
        },
        "leftOpen": {
          "title": "Stått åpen",
          "description": "Varsle hvis en dør, et vindu, en port eller en garasjeport står åpen for lenge."
        },
        "safety": {
          "title": "Sikkerhet oppdaget",
          "description": "For sensorer for vannlekkasje, røyk, CO, gass, varme og sikkerhet."
        },
        "deviceHealth": {
          "title": "Enheten krever oppmerksomhet",
          "description": "For sensorer med lavt batteri, sabotasje, problem, utilgjengelig eller utdatert status."
        },
        "unavailable": {
          "title": "Sensor utilgjengelig",
          "description": "Varsle hvis valgte sensorer forblir utilgjengelige."
        },
        "silent": {
          "title": "Sensor stille for lenge",
          "description": "Varsle hvis valgte sensorer ikke har rapportert på for lenge."
        },
        "custom": {
          "title": "Egendefinert binært varsel",
          "description": "Velg utløseratferden manuelt."
        }
      },
      "steps": {
        "template": "Velg mal"
      },
      "fields": {
        "ruleName": "Regelnavn",
        "sensors": "Sensorer",
        "targets": "Mål",
        "zones": "Soner",
        "eventTypes": "Hendelsestyper",
        "onlySpecificModes": "Bare i bestemte moduser",
        "notifyGroups": "Varsle grupper",
        "notifySpecificDevices": "Varsle bestemte enheter",
        "cooldown": "Ventetid",
        "cooldownSeconds": "Ventetid (sekunder)",
        "ruleEnabled": "Regel aktivert",
        "sensor": "Sensor",
        "trigger": "Utløser",
        "duration": "Varighet (sekunder)",
        "noActivityDuration": "Varighet uten aktivitet (sekunder)",
        "notificationGroups": "Varslingsgrupper",
        "repeat": "Gjenta varsler",
        "repeatInterval": "Gjentakelsesintervall",
        "notifyOnClear": "Varsle når i ro",
        "title": "Varselnavn",
        "message": "Egendefinert melding",
        "messagePreview": "Forhåndsvisning av melding",
        "fireEvents": "Utløs Home Assistant-hendelser",
        "defaultGroup": "Standard varslingsgruppe",
        "showAcknowledged": "Vis kvitterte varsler",
        "severity": "Alvorlighetsgrad",
        "category": "Kategori",
        "alertType": "Varseltype",
        "searchSensors": "Søk etter sensorer...",
        "notify": "Varsle",
        "summary": "Sammendrag",
        "advancedOptions": "Avanserte valg",
        "notifyWhen": "Varsle når",
        "waitBeforeNotifying": "Vent før varsling",
        "activeStates": "Aktive tilstander",
        "clearStates": "Tilstander for i ro",
        "alarmStateCondition": "Bare når alarmen er",
        "groups": "Grupper",
        "mobileDevices": "Mobile enheter",
        "customEventTargets": "Egendefinerte hendelsesmål",
        "sendTo": "Send til",
        "off": "Av",
        "source": "Kilde",
        "schedule": "Tidsplan",
        "searchZones": "Søk etter soner",
        "devices": "Enheter",
        "modeFilter": "Modusfilter",
        "searchMonitoringSensors": "Søk etter overvåkingssensorer",
        "unknownBinaryClass": "Ukjent binær klasse"
      },
      "types": {
        "specificSensors": "Bestemte sensorer",
        "zone": "Sone"
      },
      "eventTypes": {
        "any": "Enhver hendelse",
        "motion": "Bevegelse",
        "contact": "Kontakt (åpen/lukket)",
        "signal": "Signal tapt",
        "vibration": "Vibrasjon",
        "smoke": "Røyk",
        "co": "CO",
        "water": "Vann",
        "activity": "Aktivitet"
      },
      "categories": {
        "activity": "Aktivitet",
        "safety": "Sikkerhet",
        "maintenance": "Vedlikehold",
        "perimeter": "Omkrets",
        "deviceHealth": "Enhetshelse",
        "custom": "Egendefinert"
      },
      "severity": {
        "info": "Info",
        "warning": "Advarsel",
        "critical": "Kritisk",
        "emergency": "Nød"
      },
      "templates": {
        "activityDetected": {
          "title": "Aktivitet oppdaget",
          "description": "Bruk for bevegelses-, tilstedeværelses-, vibrasjons-, lyd- eller nærværsaktivitet."
        },
        "opened": {
          "title": "Dør/vindu åpnet",
          "description": "Bruk for dører, vinduer, åpninger og garasjeporter."
        },
        "leftOpen": {
          "title": "Stått åpen",
          "description": "Varsle hvis en dør, et vindu eller en åpning forblir aktiv en stund."
        },
        "waterLeak": {
          "title": "Vannlekkasje",
          "description": "Kritisk varsel for lekkasje- eller fuktsensorer."
        },
        "smokeFire": {
          "title": "Røyk / brann",
          "description": "Nødvarsel for røyk- eller varmesensorer."
        },
        "coGas": {
          "title": "CO / gass",
          "description": "Nødvarsel for karbonmonoksid- eller gasssensorer."
        },
        "tamperDetected": {
          "title": "Sabotasje oppdaget",
          "description": "Kritisk varsel for sabotasje- eller problemsensorer."
        },
        "batteryLow": {
          "title": "Lavt batteri",
          "description": "Vedlikeholdsvarsel for batteri- eller problemsensorer."
        },
        "sensorUnavailable": {
          "title": "Sensor utilgjengelig",
          "description": "Advar hvis en Home Assistant binary sensor forblir utilgjengelig."
        },
        "sensorSilent": {
          "title": "Sensor stille for lenge",
          "description": "Advar hvis en administrert sensor eller binary sensor ikke har rapportert på for lenge."
        },
        "customBinary": {
          "title": "Egendefinert varsel fra Home Assistant binary sensor",
          "description": "Opprett et egendefinert varsel for administrerte sensorer eller binary_sensor-entiteter."
        }
      },
      "triggers": {
        "becomesActive": "Sensoren blir aktiv",
        "staysActive": "Sensoren forblir aktiv en stund",
        "becomesInactive": "Sensoren blir inaktiv",
        "anyChange": "Sensoren endrer tilstand",
        "unavailableFor": "Sensoren er utilgjengelig",
        "noActivityFor": "Sensoren har ikke rapportert på en stund"
      },
      "durations": {
        "immediately": "Umiddelbart",
        "seconds30": "30 sekunder",
        "minute1": "1 minutt",
        "minutes5": "5 minutter",
        "minutes10": "10 minutter",
        "minutes30": "30 minutter",
        "hour1": "1 time",
        "hours24": "24 timer",
        "custom": "Egendefinert"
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
        "zoneCount": "{{count}} soner",
        "zoneCount_one": "{{count}} sone",
        "default": "{{sensor}} varsler {{targets}} når aktivitet oppdages.",
        "activity": "{{sensor}} varsler {{targets}} når aktivitet oppdages.",
        "opened": "{{sensor}} varsler {{targets}} når den åpnes.",
        "leftOpen": "{{sensor}} varsler {{targets}} hvis den står åpen i {{duration}}.",
        "safety": "{{sensor}} varsler {{targets}} når en sikkerhetstilstand oppdages.",
        "deviceHealth": "{{sensor}} varsler {{targets}} når enheten krever oppmerksomhet.",
        "unavailable": "{{sensor}} varsler {{targets}} hvis den forblir utilgjengelig.",
        "silent": "{{sensor}} varsler {{targets}} hvis den ikke har rapportert på {{duration}}.",
        "custom": "{{sensor}} varsler {{targets}} med den valgte utløseren.",
        "binarySensorWithSeverity": "{{sensors}} binære sensorer -> {{targets}} mål · {{severity}}",
        "managedSensorWithSeverity": "{{sensors}} administrerte sensorer -> {{targets}} mål · {{severity}}",
        "zoneWithSeverity": "{{sensors}} soner -> {{targets}} mål · {{severity}}"
      },
      "conditions": {
        "always": "Alltid",
        "disarmedOnly": "Bare når deaktivert",
        "armedOnly": "Bare når aktivert",
        "selectedStates": "Valgte alarmtilstander"
      },
      "discovery": {
        "recommended": "Anbefalte Home Assistant-sensorer",
        "rubiseManaged": "Sensorer administrert av RUBISE",
        "sourceManaged": "RF Bridge- / MQTT-sensorer",
        "otherBinary": "Andre Home Assistant binary sensors",
        "usesDevicesDiscovery": "Kandidatoppdagelsen gjenbruker datamodellen fra Enheter-visningen.",
        "custom": "Egendefinert",
        "recommendedManaged": "Anbefalte administrerte sensorer",
        "recommendedBinary": "Anbefalte binære sensorer",
        "securityBinary": "Binære sikkerhetssensorer",
        "deviceHealthBinary": "Binære sensorer for enhetshelse",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "HA-entitet"
      },
      "help": {
        "numericThresholds": "For temperatur, fuktighet, CO2 eller andre numeriske terskler, opprett først en Home Assistant threshold- eller template-binary_sensor, og legg den deretter til her.",
        "binaryOnly": "Home Assistant-entitetsmål er begrenset til binary_sensor i denne omgangen, men varsler fra Home Assistant binary sensors kan også overvåke administrerte RUBISE-sensorer direkte.",
        "canAlsoTriggerAlarm": "Dette legger bare til varsler. Hvis en administrert sensor også brukes i Soner, kan den fortsatt utløse alarmen når den er aktivert.",
        "numericSensorsUnsupported": "Numeriske sensorer støttes ikke for varsler fra Home Assistant binary sensors ennå.",
        "safetyBinarySensor": "Sikkerhetssensorer bør vanligvis bruke alvorlighetsgraden Kritisk eller Nød.",
        "severityBehavior": "Alvorlighetsgraden styrer varslingsatferden som de valgte målene bruker.",
        "notificationOnly": "Sensorvarsler sender bare varsler og hendelser. De utløser ikke alarmen.",
        "rulesIntro": "Sensorvarsler varsler valgte mål når sensorer eller soner blir aktive. De fungerer også når alarmen er deaktivert og utløser aldri alarmen.",
        "recentAlerts": "Nylige utløsninger av sensorvarsler vises her. Du legger ikke til varsler manuelt fra denne fanen."
      },
      "sourceTypes": {
        "sensorRule": "Sensorregel",
        "zoneRule": "Soneregel",
        "binaryRule": "Regel for binær sensor",
        "managedSensors": "Administrerte sensorer",
        "zones": "Soner",
        "homeAssistantBinarySensors": "Home Assistant binære sensorer"
      },
      "schedule": {
        "always": "Alltid aktiv",
        "scheduled": "Planlagt",
        "disabled": "Deaktivert",
        "from": "Aktiv fra",
        "to": "Aktiv til",
        "timezone": "Tidspunkt for tidsplan",
        "scheduledRange": "Planlagt {{start}}–{{end}}",
        "overnightHelp": "Nattlige intervaller støttes. For eksempel starter 22:00 til 06:00 på den valgte dagen og fortsetter inn i neste morgen."
      },
      "zonePicker": {
        "title": "Velg soner",
        "subtitle": "Soneregler dekker automatisk sensorene som for øyeblikket er tildelt hver valgte sone.",
        "sensorCount": "{{count}} sensorer",
        "sensorCount_one": "{{count}} sensor",
        "emptyWarning": "Denne sonen har ingen sensorer tildelt.",
        "emptyBadge": "Tom sone"
      },
      "preview": {
        "willNotify": "Vil varsle:"
      },
      "empty": {
        "noSensors": "Ingen sensorer oppdaget",
        "noRulesTitle": "Ingen regler for sensorvarsler ennå",
        "noRulesBody": "Opprett varsler for bevegelse, dører, lekkasjer, røyk, batteri, sabotasje eller utilgjengelige sensorer. Sensorvarsler sender varsler selv når alarmen er deaktivert.",
        "noRules": "Ingen varselregler for Home Assistant binary sensors er konfigurert. Legg til en regel for å motta varsler fra valgte sensorer selv når alarmen er deaktivert.",
        "noActiveAlerts": "Ingen nylige sensorvarsler.",
        "noRecentAlertsTitle": "Ingen nylige sensorvarsler.",
        "noRecentAlertsBody": "Når en regel for sensorvarsler utløses, vises den her med regel, sensor, alvorlighetsgrad, mål og tidspunkt."
      },
      "status": {
        "active": "aktiv",
        "critical": "kritisk",
        "acknowledged": "kvittert"
      },
      "validation": {
        "ruleNameRequired": "Regelnavn er påkrevd",
        "selectSensor": "Velg minst én sensor",
        "selectZone": "Velg minst én sone",
        "selectEventType": "Velg minst én hendelsestype",
        "selectTarget": "Velg minst ett varslingsmål",
        "invalidSchedule": "Rett opp tidsområdet for tidsplanen.",
        "invalidCooldown": "Skriv inn en ventetid fra 0 til 86400 sekunder."
      },
      "description": "Send varsler fra valgte sensorer selv når alarmen er deaktivert.",
      "saved": "Sensorvarselet er lagret.",
      "alertSent": "Testvarselet er sendt.",
      "confirmDelete": "Slette denne regelen for sensorvarsler?",
      "sections": {
        "managed": "Administrerte sensorer",
        "binary": "Home Assistant binære sensorer"
      },
      "sources": {
        "managed": "Administrerte sensorer",
        "managedShort": "Administrert",
        "binary": "Home Assistant binære sensorer",
        "binaryShort": "HA binær",
        "zone": "Soner",
        "zoneShort": "Sone"
      },
      "cooldowns": {
        "none": "Ingen ventetid"
      },
      "alertOnly": {
        "label": "Modus bare for varsling",
        "badge": "Bare varsling",
        "help": "Flytt valgte administrerte sensorer til en sone bare for varsling som ikke utløser. De kan sende varsler fra Sensorvarsler, men utløser ikke hovedalarmen fra den sonen.",
        "zoneName": "Sensorer bare for varsling",
        "unassignWhenUnchecked": "Når dette ikke er avmerket, kan RUBISE fjerne de valgte administrerte sensorene fra sonen for bare varsling og la dem stå uten tildeling.",
        "confirmTitle": "Flytte sensorer til bare varsling?",
        "confirmMessage": "Noen valgte sensorer er tildelt alarmsoner. Når du flytter dem til bare varsling, fjernes de fra disse sonene.",
        "confirmMove": "Flytt til bare varsling",
        "secondaryHelp": "Bruk dette for sensorer du vil overvåke uten å gjøre dem til alarmutløsere."
      },
      "settings": {
        "description": "Disse standardene brukes når nye regler for sensorvarsler ikke angir egne mål, alvorlighetsgrad eller ventetid. Tidsplaner bruker automatisk Home Assistant-tid. De påvirker ikke hovedalarmen.",
        "defaultGroupHelp": "Brukes når en ny regel for sensorvarsler ikke velger sitt eget varslingsmål.",
        "defaultSeverity": "Standard alvorlighetsgrad",
        "defaultSeverityHelp": "Brukes av nye eller uspesifiserte regler for sensorvarsler. Alvorlighetsgraden styrer hvordan den eksisterende varslingsmotoren leverer varselet.",
        "defaultCooldown": "Standard ventetid",
        "defaultCooldownHelp": "Hvor lenge den samme regelen og sensoren må vente før den kan varsle igjen.",
        "scheduleTimezoneHelp": "Brukes for planlagte vinduer for sensorvarsler, inkludert nattlige intervaller som 22:00 til 06:00.",
        "fireEventsHelp": "Send også hendelsen rubise_home_alarm_sensor_alert når et sensorvarsel utløses. Dette er bare for Home Assistant-automatiseringer og logging; det utløser ikke alarmen. Alarmreaksjoner som er koblet til en regel kjører uansett om dette er på eller ikke."
      },
      "sourceDescriptions": {
        "managed": "RUBISE-sensorer administrert av alarmsystemet. Best for dører, bevegelsessensorer, RF Bridge-sensorer og andre konfigurerte alarmsensorer.",
        "zone": "Overvåk alle administrerte sensorer som er tildelt valgte soner. Sensorer som legges til i sonen senere, inkluderes automatisk.",
        "binary": "Sikkerhets- eller tilstedeværelsessensorer fra Home Assistant, for eksempel røyk-, gass-, lekkasje-, dør-, bevegelses-, vibrasjons- eller nærværssensorer."
      },
      "selection": {
        "managedHelp": "Velg en eller flere administrerte RUBISE-sensorer å overvåke.",
        "zoneHelp": "Velg en eller flere soner. Regelen overvåker sensorene som for øyeblikket er tildelt disse sonene.",
        "zonesHelp": "Velg en eller flere soner. Regelen overvåker sensorene som for øyeblikket er tildelt disse sonene.",
        "binaryHelp": "Velg en eller flere Home Assistant binary sensors å overvåke.",
        "missingSaved": "Lagrede sensorer som krever oppmerksomhet",
        "missingSavedHelp": "Denne lagrede sensoren finnes ikke lenger i den gjeldende kandidatkatalogen. Fjern avmerkingen for å fjerne referansen."
      },
      "scheduleDescriptions": {
        "always": "Denne regelen kan varsle når som helst.",
        "scheduled": "Denne regelen varsler bare i valgte tidsvinduer.",
        "disabled": "Regelen er lagret, men varsler ikke før den aktiveres igjen."
      },
      "errors": {
        "invalid_source": "Velg hva denne regelen skal overvåke.",
        "notification_target_required": "Velg et varslingsmål.",
        "unknown_notification_groups": "En av de valgte varslingsgruppene finnes ikke lenger.",
        "unknown_notification_devices": "En av de valgte varslingsenhetene finnes ikke lenger.",
        "invalid_severity": "Velg en gyldig alvorlighetsgrad.",
        "invalid_sensor_alert_severity": "Velg en gyldig standard alvorlighetsgrad.",
        "invalid_schedule_mode": "Velg en gyldig tidsplanmodus.",
        "invalid_schedule_window": "Rett opp tidsområdet for tidsplanen.",
        "scheduled_windows_required": "Legg til et tidsvindu eller velg Alltid aktiv.",
        "invalid_schedule_time": "Bruk gyldige tidspunkter i formatet TT:MM for tidsplanen.",
        "invalid_schedule_day": "Velg gyldige dager for tidsplanen.",
        "invalid_cooldown": "Skriv inn en ventetid fra 0 til 86400 sekunder.",
        "zones_required": "Velg minst én sone.",
        "sensors_required": "Velg minst én sensor.",
        "entities_required": "Velg minst én Home Assistant binary sensor.",
        "only_binary_sensor_supported": "Bare Home Assistant binary_sensor-entiteter kan brukes her.",
        "unknown_managed_sensors": "En av de valgte administrerte sensorene finnes ikke lenger.",
        "rule_not_found": "Denne regelen for sensorvarsler ble ikke funnet.",
        "duplicate_rule_id": "En regel for sensorvarsler med denne ID-en finnes allerede.",
        "no_enabled_notification_targets": "Ingen valgt varslingsmål er for øyeblikket aktivert og klart.",
        "notification_delivery_failed": "Testen kunne ikke leveres til noen valgt varslingsmål.",
        "unknown_notification_users": "En av de valgte personene finnes ikke lenger."
      },
      "badges": {
        "info": "Info",
        "warning": "Advarsel",
        "critical": "Kritisk",
        "emergency": "Nød"
      },
      "recent": {
        "clear": "Tøm nylige varsler",
        "clearConfirmTitle": "Tømme nylige varsler?",
        "clearConfirmBody": "Tømme feeden Nylige varsler? Dette tømmer bare feeden for sensorvarsler. Det sletter ikke alarmhistorikk eller varselregler.",
        "clearSuccess": "Nylige varsler er tømt.",
        "retentionTitle": "Feed for nylige varsler",
        "retentionDescription": "Nylige varsler er en lettvekts feed over utløsninger av sensorvarsler. Den hjelper deg å se hvilken regel som utløstes nylig.",
        "retentionDays": "Behold nylige varsler i",
        "retentionDaysHelp": "Antall dager feedoppføringer for sensorvarsler beholdes. Tillatt område: 1 til 365.",
        "maxEntries": "Maks antall nylige varsler",
        "maxEntriesHelp": "Maks antall oppføringer i feeden for sensorvarsler som beholdes. Tillatt område: 10 til 1000.",
        "notAlarmHistory": "Denne feeden er ikke alarmhistorikken eller revisjonsloggen.",
        "invalidSettings": "Skriv inn verdier for oppbevaring av nylige varsler innenfor det tillatte området.",
        "timeToday": "I dag, {{time}}",
        "timeYesterday": "I går, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Aktiverte regler",
          "user_disabled": "Deaktivert av bruker",
          "needs_attention": "Krever oppmerksomhet / manuell reparasjon",
          "temporarily_suspended": "Midlertidig satt på pause"
        },
        "badges": {
          "needsAttention": "Krever oppmerksomhet",
          "suspended": "Satt på pause"
        },
        "openDevices": "Åpne Enheter",
        "unknownDevice": "fjernet eller deaktivert mål",
        "blockedBy": "Blokkert av avhengighet til varslingsenhet: {{devices}}",
        "descriptions": {
          "enabled": "Disse reglene er ment å kjøre og har ingen blokkerende avhengighet til fjernede enheter.",
          "user_disabled": "Disse reglene ble deaktivert av en administrator og aktiveres aldri automatisk.",
          "needs_attention": "Gjenoppretting er ikke lenger trygg eller mulig. Gå gjennom og lagre et gyldig erstatningsmål før du aktiverer regelen.",
          "temporarily_suspended": "Disse reglene er på, men kan ikke sende noe akkurat nå. Hver regel viser hva den venter på."
        },
        "noPhone": "Ingen ville fått beskjed. Slå på en telefon under Enheter, eller rediger regelen og velg hvem som skal få beskjed."
      },
      "alertSentCount": "Testvarselet ble godtatt av {{count}} mål.",
      "alertSentCount_one": "Testvarselet ble godtatt av {{count}} mål.",
      "testPartial": "Testvarselet ble godtatt av {{accepted}} mål; {{failed}} mål mislyktes.",
      "testOutcomeUnknown": "Varslingsforespørselen fikk tidsavbrudd etter utsendelse og kan likevel ha blitt levert.",
      "testNotSent": "Testen ble ikke sendt. Denne regelen kan ikke levere varsler akkurat nå. Kontroller at regelen og Sensorvarsler er på.",
      "testWouldNotFireNow": "Testen er sendt. Et ekte varsel ville ikke blitt utløst akkurat nå på grunn av tidsplanen eller modusfilteret for denne regelen.",
      "cameraChannels": "Deteksjonskanaler for dette varselet",
      "deviceRules": {
        "help": "Regler opprettet av administrerte enheter, for eksempel et ESPHome-alarmpanel. Rediger dem her eller på enheten.",
        "status": "Status",
        "empty": "Ingen enhetsregler ennå. Administrerte enheter som oppretter egne varselregler, vises her."
      },
      "reactions": {
        "runs": "Kjører: {{reactions}}"
      }
    },
    "devices": {
      "title": "Enheter",
      "mobileDevices": "Mobile enheter",
      "manualAddedDevices": "Manuelt tilføyde enheter",
      "customEventTargets": "Egendefinerte hendelsesmål",
      "alarmInputs": "Alarminnganger – binære sensorer",
      "alarmInputsTab": "Alarminnganger",
      "actionTargets": {
        "title": "Alarmhandlinger",
        "description": "Koble til lys, brytere, knapper, skript, scener, sirener og andre styrbare entiteter slik at Oppskrifter kan reagere når alarmen endrer tilstand.",
        "sections": {
          "connected": "Tilkoblede handlingsenheter",
          "available": "Tilgjengelige handlingsenheter",
          "manual": "Manuell handlingsenhet"
        },
        "actions": {
          "addAsActionDevice": "Legg til som handlingsenhet",
          "useInRecipes": "Bruk i Oppskrifter",
          "addManualActionDevice": "Legg til manuell handlingsenhet"
        }
      },
      "rfBridgeBinarySensors": "RF-Bridge binære sensorer",
      "manualInput": "Manuell inngang",
      "registeredTargets": "Registrerte mål",
      "discoveredOutputEntities": "Oppdagede utgangsentiteter",
      "eventEntities": "Hendelsesentiteter",
      "managedDevices": "Administrerte enheter",
      "notes": {
        "mobileDevices": "Android- og iPhone-mål oppdages fra Home Assistant mobile_app notify-tjenester. Når du åpner Enheter eller Varsler, oppdateres denne listen. Tilgjengelighet er bare informativ.",
        "manualNotify": "Legg til notify-tjenester som ikke oppdages automatisk. Bruk tjenestenavnet slik det vises i HA, for eksempel notify.mobile_app_phone eller mobile_app_phone.",
        "customEventTargets": "Egendefinerte hendelsesmål kan velges overalt der et telefonmål kan velges, men leveringen utløser en Home Assistant-hendelse i stedet for et push-varsel.",
        "rfBridgeBinarySensors": "Disse sensorene administreres av RF Bridge og spores automatisk. Bruk Bind som inngang for å legge til en entitetskobling for tilstandsendringer i sanntid.",
        "manualInput": "Legg til en hvilken som helst HA-entitet som alarminngang – nyttig for entiteter som ikke oppdages automatisk, virtuelle sensorer eller egendefinerte integrasjoner.",
        "registeredTargets": "Disse målene er tilgjengelige i Alarmhandlinger og Tidsplaner. Legg til egendefinerte mål for entiteter som ikke oppdages automatisk.",
        "discoveredOutputs": "Automatisk oppdagede lys, brytere og andre styrbare entiteter.",
        "eventEntities": "Hendelsesentiteter utløses av fysiske handlinger som knappetrykk og dørklokkeringing. Tilstanden deres er alltid et tidsstempel; enhver tilstandsendring betyr at en hendelse inntraff. Legg dem til som sensorkilde nedenfor for å rute hendelser inn i alarmkjeden."
      },
      "empty": {
        "noMobileDevices": "Ingen mobilapp-varslingsenheter er oppdaget ennå.",
        "noManualDevices": "Ingen manuelle varslingsenheter er lagt til.",
        "noCustomEventTargets": "Ingen egendefinerte hendelsesmål for varsler er lagt til.",
        "noBinarySensors": "Ingen kompatible binary sensors funnet.",
        "noRegisteredTargets": "Ingen registrerte mål ennå. Registrer entiteter nedenfor eller legg til egendefinerte.",
        "noOutputEntities": "Ingen utgangsentiteter funnet.",
        "noEventEntities": "Ingen hendelsesentiteter funnet via oppdagelse.",
        "noConnectedEventSources": "Ingen hendelseskilder er tilkoblet ennå. Legg til en fra listen nedenfor."
      },
      "actions": {
        "bindAsInput": "Bind som inngang",
        "scanning": "Søker...",
        "refreshMobileDevices": "Finn varslingsmål",
        "manualNotifyDevice": "Manuell notify-enhet",
        "customEventTarget": "Egendefinert hendelsesmål",
        "addAlarmInput": "Legg til alarminngang",
        "customTarget": "Egendefinert mål",
        "customEvent": "Egendefinert hendelse",
        "registerAsTarget": "Registrer som mål",
        "addAsSensorSource": "Legg til som sensorkilde",
        "addCustomEventEntity": "Legg til egendefinert hendelsesentitet"
      },
      "labels": {
        "customEvent": "Egendefinert hendelse",
        "registered": "Registrert",
        "sensorSourceActive": "Sensorkilde aktiv"
      },
      "intro": {
        "title": "Koble til enheter",
        "body": "Koble Home Assistant-entiteter til RUBISE Home Alarm. Enheter hjelper deg å oppdage og legge til entiteter; langsiktig administrasjon skjer i Sensorer, Oppskrifter og Varsler."
      },
      "tabs": {
        "alarmSensors": "Alarmsensorer",
        "alarmActions": "Alarmhandlinger",
        "eventSources": "Hendelseskilder",
        "notificationDevices": "Varslingsenheter",
        "lifecycle": "Livssyklus"
      },
      "alarmSensors": {
        "title": "Alarmsensorer",
        "description": "Koble til Home Assistant binary sensors, for eksempel dører, vinduer, bevegelsessensorer, røyksensorer og lekkasjesensorer, slik at de kan utløse alarmen.",
        "recommendedDescription": "Anbefalte eksterne Home Assistant binary sensors er vanligvis de beste kandidatene å legge til som alarmsensorer.",
        "rubiseEntitiesDescription": "Disse binary sensors opprettes av RUBISE Home Alarm for synlighet i Home Assistant. De er vanligvis allerede tilkoblet via kildesystemet sitt og trenger ikke legges til igjen som alarmsensorer.",
        "sourceManagedDescription": "Disse entitetene kommer fra MQTT- eller RF Bridge-kilder som RUBISE Home Alarm allerede kan administrere via fanene Sensorer, MQTT-behandler eller RF Bridge. De er skjult her som standard for å unngå dupliserte koblinger.",
        "otherDescription": "Andre binary sensors kan fortsatt være brukbare, men enhetsklassen deres er ikke en av de vanlige alarmsensortypene. Kontroller entitetstilstanden før du legger dem til.",
        "manualDescription": "Legg til en hvilken som helst Home Assistant binary_sensor som alarminngang hvis den ikke ble oppdaget automatisk. Bruk entitets-ID-en nøyaktig slik den vises i Home Assistant.",
        "sections": {
          "connected": "Tilkoblede alarmsensorer",
          "recommended": "Anbefalte Home Assistant-sensorer",
          "rubiseEntities": "RUBISE Home Alarm-entiteter",
          "sourceManaged": "Binary sensors administrert av kilden",
          "mqttBinary": "Binære MQTT-sensorer",
          "rfBridgeBinary": "Binære RF Bridge-sensorer",
          "other": "Andre binary sensors",
          "manual": "Manuell alarmsensor"
        },
        "empty": {
          "noConnected": "Ingen tilkoblede Home Assistant-alarmsensorer ennå.",
          "noRecommended": "Ingen anbefalte eksterne binary sensors funnet.",
          "noOther": "Ingen andre binary sensors funnet."
        },
        "actions": {
          "addAsAlarmSensor": "Legg til som alarmsensor",
          "manageInSensors": "Administrer i Sensorer",
          "viewInSensors": "Vis i Sensorer",
          "alreadyRepresented": "Allerede representert",
          "addManualAlarmSensor": "Legg til manuell alarmsensor",
          "manageInMqttManager": "Administrer i MQTT-behandler",
          "manageInRfBridge": "Administrer i RF Bridge"
        },
        "typesHelp": "Hva betyr disse typene?"
      },
      "eventSources": {
        "title": "Hendelseskilder",
        "description": "Koble til Home Assistant-hendelsesentiteter, for eksempel knapper, dørklokker, fjernkontroller eller engangshandlinger, slik at hendelsene kan gjøres om til alarmsensoraktivitet.",
        "help": "Hendelseskilder oppfører seg ikke som vanlige åpen-/lukket-sensorer. De utløses når en hendelse inntreffer, og går så tilbake til å vente på neste hendelse.",
        "sections": {
          "connected": "Tilkoblede hendelseskilder",
          "available": "Tilgjengelige hendelseskilder",
          "manual": "Manuell hendelseskilde"
        },
        "actions": {
          "addEventSource": "Legg til hendelseskilde",
          "manageNormalization": "Administrer normalisering",
          "addManualEventSource": "Legg til manuell hendelseskilde"
        },
        "lastLabel": "sist",
        "typesLabel": "typer"
      },
      "notificationDevices": {
        "title": "Varslingsenheter",
        "description": "Administrer mål for Companion-appen, HTML5-nettleser-push, notify-entiteter, eldre tjenester og hendelsesutganger.",
        "help": "Finn varslingsmål fra Home Assistant, og gå deretter gjennom og aktiver dem i RUBISE. Manuelle tjenester og hendelsesutganger er fortsatt tilgjengelige for integrasjoner som ikke kan oppdages.",
        "sections": {
          "mobile": "Oppdagede varslingsmål",
          "manual": "Manuelle varslingstjenester",
          "customEvents": "Egendefinerte hendelsesmål for varsler"
        },
        "actions": {
          "configureInNotifications": "Konfigurer i Varsler",
          "addManualNotifyService": "Legg til manuell notify-tjeneste",
          "addCustomEventTarget": "Legg til egendefinert hendelsesmål",
          "removeFromRubise": "Fjern fra RUBISE",
          "restore": "Gjenopprett",
          "deletePermanently": "Slett permanent",
          "completeSetup": "Fullfør oppsett",
          "manage": "Administrer",
          "editEventTarget": "Rediger hendelse"
        },
        "lifecycle": {
          "removedTitle": "Fjernede enheter",
          "removedDescription": "Utelatte mål forblir lagret slik at oppdagelse ikke kan legge dem til igjen. De er deaktivert og koblet fra alle RUBISE-ruter.",
          "empty": "Ingen fjernede varslingsenheter.",
          "removedAt": "Fjernet: {{time}}",
          "stableId": "Stabil ID: {{id}}",
          "notAvailable": "Ikke tilgjengelig",
          "feedback": {
            "removed": "Enheten er fjernet fra RUBISE og {{count}} aktive referanser ble koblet fra. Trygge ruter ble lagret for gjenoppretting.",
            "removed_one": "Enheten er fjernet fra RUBISE og {{count}} aktiv referanse ble koblet fra. Trygge ruter ble lagret for gjenoppretting.",
            "restored": "Enheten er gjenopprettet som deaktivert. {{restored}} trygge ruter ble gjenopprettet; {{conflicts}} konflikter og {{manual}} manuelle avhengigheter må fortsatt gjennomgås.",
            "purged": "Enhetskonfigurasjonen er slettet permanent. Leveringshistorikken er fortsatt tilgjengelig. Regler som var satt på pause og avhengig av den, krever nå manuell reparasjon.",
            "restoredStillOff": "Enheten er gjenopprettet, men fortsatt av, så den mottar ingenting ennå. Slå den på når du er klar.",
            "turnOn": "Slå på"
          },
          "dialog": {
            "title": "Fjerne varslingsenheten fra RUBISE?",
            "detach": "Målet deaktiveres og kobles fra alle RUBISE-varslingsruter.",
            "discovery": "Oppdagelse husker utelatelsen og legger ikke til eller aktiverer dette målet igjen.",
            "homeAssistant": "Den underliggende Home Assistant-entiteten, -enheten, -tjenesten eller HTML5-nettleserregistreringen slettes ikke.",
            "restore": "Du kan gjenopprette det senere, men det kommer tilbake deaktivert og uten ruting."
          },
          "purgeDialog": {
            "title": "Slette denne fjernede enheten permanent?",
            "warning": "Dette sletter permanent RUBISE-enhetskonfigurasjonen, lagrede innstillinger og enhetsspesifikke overstyringer av meldingsmaler. Det kan ikke gjenopprettes.",
            "history": "Eksisterende leveringshistorikk for varsler beholdes.",
            "homeAssistant": "Den underliggende Home Assistant-entiteten, -enheten, -tjenesten eller HTML5-nettleserregistreringen slettes ikke.",
            "suppression": "For mål som er oppdaget av Home Assistant beholder RUBISE bare en skjult undertrykkelsesmarkør slik at oppdagelse ikke kan gjenskape enheten."
          },
          "restoreDialog": {
            "title": "Gjenopprette denne varslingsenheten til RUBISE?",
            "manual": "Pålitelig myndighet uten PIN, myndighet for Hurtigaktivering og tilbakekalte kjøretidshandlinger gjenopprettes aldri automatisk.",
            "disabled": "Enheten kommer tilbake deaktivert. Ruter kan gjenopprettes, men leveringen gjenopptas ikke før en administrator aktiverer enheten."
          },
          "preview": {
            "manual": "Manuell ny godkjenning eller permanent tilbakekalt tilstand",
            "routeCount": "{{count}} trygge rutekoblinger kan kobles fra eller gjenopprettes automatisk.",
            "routeCount_one": "{{count}} trygg rutekobling kan kobles fra eller gjenopprettes automatisk.",
            "sensorAlerts": "{{count}} regler for sensorvarsler kan settes på pause eller gjenopptas avhengig av brukbare aktiverte mål.",
            "sensorAlerts_one": "{{count}} regel for sensorvarsler kan settes på pause eller gjenopptas avhengig av brukbare aktiverte mål.",
            "conflicts": "{{count}} ruter kan ikke gjenopprettes automatisk fordi eieren deres ble redigert eller slettet.",
            "conflicts_one": "{{count}} rute kan ikke gjenopprettes automatisk fordi eieren ble redigert eller slettet.",
            "automatic": "Rutendringer som er trygge for avhengigheter"
          }
        },
        "html5": {
          "status": {
            "available": "Tilgjengelig",
            "entityMissing": "Entitet mangler",
            "disabled": "Deaktivert",
            "unknown": "Status ukjent",
            "pendingReload": "Omlasting pågår",
            "subscriptionExpired": "Abonnementet er utløpt",
            "registrationRemoved": "Registrering fjernet",
            "replacementAvailable": "Erstatning tilgjengelig",
            "temporarilyUnavailable": "Midlertidig utilgjengelig"
          },
          "actions": {
            "sendTest": "Send test",
            "addTarget": "Legg til mål",
            "useReplacement": "Bruk erstatning",
            "reload": "Last inn integrasjonen på nytt",
            "registrationReady": "Jeg har registrert denne nettleseren",
            "repair": "Reparer",
            "recheck": "Kontroller på nytt"
          },
          "candidates": {
            "available": "Tilgjengelig for å legge til",
            "title": "Nye nettleserregistreringer",
            "description": "Disse HTML5-endepunktene er synlige i Home Assistant, men ikke konfigurert i RUBISE. Se gjennom nettlesernavnet før du legger til ett; RUBISE gjetter aldri eierskap ut fra navn."
          },
          "repair": {
            "manualPath": "Manuell sti: {{path}}.",
            "chooseReplacement": "Velg en erstatning",
            "title": "Reparer mål for nettleser-push",
            "endpoint": "Nylig oppdaget HTML5-endepunkt",
            "stepRegister": "Tillat varsler og registrer HTML5-nettleser-push på nytt.",
            "stepOpen": "Åpne Home Assistant i nettleseren som skal motta varsler.",
            "stepRecheck": "Kom tilbake hit og velg Kontroller på nytt. Hvis et nytt endepunkt vises, bytt ut det lagrede endepunktet nedenfor.",
            "preserveReferences": "Erstatning endrer bare Home Assistant-endepunktet. Den stabile RUBISE-mål-ID-en og alle eksisterende referanser bevares.",
            "stepsTitle": "Gjenopprettingstrinn"
          },
          "lastFailure": "Siste sendefeil: {{time}}",
          "reason": {
            "available": "Home Assistant eksponerer for øyeblikket dette målet for nettleser-push.",
            "entityMissing": "Den lagrede Home Assistant-varslingsentiteten er ikke lastet for øyeblikket.",
            "registrationRemoved": "Den forrige nettleserregistreringen finnes ikke lenger i Home Assistant.",
            "disabled": "Denne varslingsentiteten er deaktivert i entitetsregisteret til Home Assistant.",
            "unknown": "RUBISE kunne ikke fastslå gjeldende kjøretidshelse for dette målet.",
            "pendingReload": "RUBISE ba Home Assistant om å laste inn HTML5 Push Notifications på nytt og venter på avstemming.",
            "temporarilyUnavailable": "Det lagrede målet er midlertidig utilgjengelig. Konfigurasjonen og referansene er bevart.",
            "replacementAvailable": "En ny, ukonfigurert nettleserregistrering er tilgjengelig. Se gjennom den før du erstatter det lagrede endepunktet.",
            "subscriptionExpired": "Nettleserabonnementet avviste en sending som utløpt. Registrer nettleser-push på nytt, og bytt deretter ut dette målet med det nye endepunktet."
          },
          "manualPath": "Innstillinger > Enheter og tjenester > HTML5 Push Notifications",
          "feedback": {
            "reloaded": "HTML5 Push Notifications er lastet inn på nytt og kjøretidsstatusen er kontrollert på nytt.",
            "reloadUnavailable": "Automatisk omlasting var ikke tilgjengelig. Åpne {{path}}, last den inn på nytt, og kontroller deretter på nytt.",
            "testAccepted": "Home Assistant godtok testforespørselen. Dette beviser ikke at nettleseren viste den.",
            "testConfirmed": "Nettleseren bekreftet mottak av testvarselet.",
            "testUnconfirmed": "Push-leverandøren til Home Assistant godtok testen, men RUBISE mottok ingen bekreftelse fra nettleseren innen 3 sekunder. Kontroller varslingstillatelsene i nettleseren og operativsystemet, nettstedsdata og service worker, og håndteringen av HTTPS og WebSocket i omvendt proxy.",
            "registrationReady": "Nettleserregistreringen er notert. Last inn HTML5 Push Notifications på nytt, og kontroller deretter om det nye endepunktet er der.",
            "replaced": "Erstatning lagret. Eksisterende grupper, regler og maler refererer fortsatt til det samme RUBISE-målet.",
            "rechecked": "Kjøretidsstatusen er kontrollert på nytt."
          }
        },
        "companionSecurity": {
          "profiles": {
            "personal": "Personlig",
            "notification_only": "Bare varsler",
            "shared_alarm_interface": "Alarmpanel"
          },
          "configured": "konfigurert",
          "notConfigured": "ikke konfigurert",
          "summary": "{{profile}} · sikre handlinger: {{status}}",
          "configure": "Konfigurer i Legitimasjonsbehandler"
        },
        "setup": {
          "assignedUser": "Tildelt RUBISE-bruker",
          "usageProfile": "Bruksprofil for enheten",
          "pinFallback": "Tillat reserve med RUBISE-PIN",
          "testSeverity": "Test alvorlighetsgrad",
          "sendTest": "Send test",
          "browserPush": "Nettleser-push",
          "unassigned": "Ikke tildelt",
          "total": "Mål totalt",
          "delivery": "Motta RUBISE-varsler på denne enheten",
          "companionDevices": "Companion-appenheter",
          "testTitle": "Test varslingsmål",
          "otherServices": "Andre varslingstjenester",
          "companionSecurity": "Sikkerhet for personlig Companion",
          "secureApproval": "Tillat sikker enhetsgodkjenning",
          "title": "Konfigurer varslingsmål",
          "noBrowserPush": "Ingen mål for nettleser-push er konfigurert.",
          "deliveryHelp": "Når dette er aktivert, sender RUBISE alarm- og systemmeldinger til denne enheten. Når du slår det av, settes varsler på pause uten at oppsettet slettes.",
          "securityHelp": "Godkjenning av beskyttede handlinger er sikkerhetsfølsom og lagres umiddelbart via Legitimasjonsbehandler med kontroller for administrator og Konfigurasjonslås.",
          "effectiveMode": "Effektiv modus",
          "addTarget": "Legg til mål",
          "transport": "Transport",
          "useDeviceDefault": "Bruk enhetens standard",
          "readiness": "Oppsettsberedskap",
          "overrideApplied": "Volumoverstyring brukt",
          "receipt": "Kvitteringsstatus",
          "testConfirmed": "Målet bekreftet mottak av testvarselet.",
          "testAccepted": "Home Assistant godtok testen. Kontroller mottakeren for å bekrefte at den ble vist.",
          "testKind": "Testtype",
          "testActionable": "Handlingsknapper",
          "testPlain": "Vanlig varsel",
          "testPlainHelp": "Tester grunnleggende levering uten handlingsknapper.",
          "testActionableHelp": "Sender en ufarlig Åpne RUBISE-knapp. Den aktiverer, deaktiverer, kvitterer eller avslutter ingenting.",
          "testUnconfirmed": "Home Assistant fullførte sendeforespørselen, men RUBISE mottok ingen bekreftelse fra enheten. Kontroller varslingsregistreringen, tillatelsene og push-diagnostikken for Companion-appen.",
          "essentials": "Det viktigste",
          "appRegistration": "Appregistrering",
          "appRegistrationHelp": "Velg den ventende RUBISE-appregistreringen som vises på telefonen du setter opp.",
          "selectAppRegistration": "Velg en appregistrering",
          "appRegistrationRequired": "Velg den ventende RUBISE-appregistreringen for dette varslingsmålet.",
          "saveAndVerify": "Lagre og verifiser",
          "appTitle": "Sett opp RUBISE-appen",
          "savingAndVerifying": "Lagrer og verifiserer…",
          "advancedSecurity": "Policy for beskyttede handlinger",
          "readinessNotChecked": "Lagre og verifiser for å kontrollere denne enheten.",
          "saveFailed": "Companion-appoppsettet kunne ikke lagres.",
          "verifiedReady": "Oppsettet er lagret og denne enheten er klar.",
          "advanced": "Avanserte innstillinger for varsler og sikkerhet",
          "verifiedAttention": "Oppsettet er lagret, men én eller flere beredskapskontroller krever oppmerksomhet.",
          "userRequired": "Velg en tildelt RUBISE-bruker for profilene Personlig eller Delt alarmgrensesnitt.",
          "deliveryReadinessHelp": "Verifiseringen kontrollerer leveringen og kravene til den valgte bruksprofilen.",
          "readinessHelp": "Alle kontroller må bestås før denne personlige enheten kan godkjenne beskyttede alarmhandlinger på en sikker måte.",
          "savedVerificationFailed": "Oppsettet er lagret, men beredskapen kunne ikke kontrolleres. Kontroller tilkoblingen og prøv verifiseringen igjen.",
          "partialSave": "Companion-sikkerheten er lagret, men varslingsinnstillingene ble ikke det. Den lagrede sikkerhetstilstanden er oppdatert; se gjennom feilen og lagre på nytt.",
          "reviewStep": "Gjennomgang",
          "previous": "Tilbake",
          "next": "Neste",
          "identityStep": "Identitet",
          "alertsStep": "Varsler og sikkerhet",
          "progressLabel": "Fremdrift for enhetsoppsett",
          "staleConflict": "Dette oppsettet ble endret et annet sted mens du redigerte. Utkastet ditt er bevart. Se gjennom disse feltene før du lagrer igjen: {{fields}}"
        },
        "status": {
          "ready": "Klar",
          "setupRequired": "Oppsett kreves",
          "needsAttention": "Krever oppmerksomhet"
        },
        "summary": {
          "user": "Bruker: {{user}}",
          "profile": "Profil: {{profile}}",
          "delivery": "Levering: {{status}}",
          "secureActions": "Sikre handlinger: {{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "Appregistreringer",
          "description": "Administrer RUBISE-appinstallasjonene som har koblet til denne Home Assistant-instansen. Registreringsmyndighet er atskilt fra levering til varslingsmål.",
          "status": {
            "pending": "Venter på oppsett",
            "active": "Aktiv",
            "signed_out": "Avlogget",
            "disabled": "Deaktivert",
            "revoked": "Tilbakekalt"
          },
          "select": "Velg {{name}}",
          "reportedName": "Rapportert enhetsnavn: {{name}}",
          "platformVersion": "{{platform}} · app {{version}}",
          "lastSeen": "Sist sett: {{time}}",
          "stableId": "Registrerings-ID: {{id}}",
          "assignedUser": "Tildelt bruker: {{user}}",
          "linkedTarget": "Varslingsmål: {{target}}",
          "notLinked": "Ikke koblet",
          "revokedAt": "Tilbakekalt: {{time}}",
          "manageTarget": "Administrer mål",
          "rename": "Gi nytt navn",
          "enable": "Aktiver igjen",
          "disable": "Deaktiver",
          "revoke": "Tilbakekall",
          "selected": "{{count}} ventende registreringer valgt",
          "selected_one": "{{count}} ventende registrering valgt",
          "revokeSelected": "Tilbakekall valgte",
          "empty": "Ingen RUBISE-appregistreringer har koblet til ennå.",
          "revokedTitle": "Avansert · Registreringshistorikk",
          "revokedDescription": "Tilbakekalte poster skjules fra den primære enhetslisten og fjernes automatisk etter den konfigurerte oppbevaringsperioden.",
          "noRevoked": "Ingen registreringer er tilbakekalt.",
          "feedback": {
            "set_alias": "Registreringsnavnet er lagret.",
            "disable": "{{count}} registreringer deaktivert.",
            "disable_one": "{{count}} registrering deaktivert.",
            "enable": "{{count}} registreringer aktivert igjen.",
            "enable_one": "{{count}} registrering aktivert igjen.",
            "revoke": "{{count}} registreringer tilbakekalt og koblet fra RUBISE.",
            "revoke_one": "{{count}} registrering tilbakekalt og koblet fra RUBISE.",
            "reject_takeover": "Forespørselen om kontoendring er avvist.",
            "approve_takeover": "Kontoendringen er godkjent. Enheten må fullføre oppsettet på nytt.",
            "deny_role_request": "Rolleforespørselen er avslått. Den eksisterende godkjente rollen er uendret.",
            "approve_targetless_panel": "Alarmpanelet er godkjent. Varsellevering forblir ikke koblet.",
            "sos_button_on": "SOS-knappen er slått på for denne telefonen.",
            "sos_button_off": "SOS-knappen er slått av for denne telefonen."
          },
          "manageFailed": "Endringen av appregistreringen kunne ikke lagres.",
          "noTarget": "RUBISE kunne ikke opprette et oppsettsmål for denne appregistreringen ennå. La appen være tilkoblet, og prøv Fullfør oppsett igjen.",
          "renameTitle": "Gi appregistreringen nytt navn",
          "selectTargetTitle": "Velg varslingsmål",
          "revokeTitle": "Tilbakekalle {{count}} appregistreringer?",
          "revokeTitle_one": "Tilbakekalle {{count}} appregistrering?",
          "alias": "Administratoralias",
          "aliasHelp": "Dette navnet lagres bare i RUBISE og overskrives ikke når appen kobler til på nytt. La det stå tomt for å bruke det rapporterte enhetsnavnet.",
          "selectTargetHelp": "Velg Home Assistant-varslingsmålet for {{name}}.",
          "notificationTarget": "Varslingsmål",
          "revokeWarning": "Tilbakekalling er endelig. RUBISE-tilgang, registrerte nøkler, tildelinger og ventende sikre godkjenninger for de valgte registreringene fjernes.",
          "haRegistrationRemains": "RUBISE fjerner også denne telefonens enhet og sensorer fra Home Assistant. Home Assistant Companion-enheter påvirkes ikke.",
          "confirmRevoke": "Tilbakekall registrering",
          "ready": "Klar",
          "setupRequired": "Oppsett kreves",
          "offline": "Offline",
          "needsAttention": "Krever oppmerksomhet",
          "advancedDiagnostics": "Avansert diagnostikk",
          "saveRetention": "Lagre innstillinger for oppbevaring",
          "haCleanup": "Rydd opp i Home Assistant-appenheter",
          "haCleanupHelp": "Fjerner enhetene og sensorene som gamle eller erstattede RUBISE-apppålogginger har latt bli igjen i Home Assistant. Home Assistant Companion-enheter røres aldri.",
          "haCleanupConfirm": "Fjerne {count} utdaterte RUBISE-appenheter fra Home Assistant? {names}",
          "haCleanupNone": "Ingen utdaterte RUBISE-appenheter i Home Assistant.",
          "haCleanupDone": "Fjernet {count} utdaterte RUBISE-appenheter fra Home Assistant.",
          "signedOut": "Avlogget",
          "revocationReason": "Årsak: {{reason}}",
          "rejectTakeover": "Avvis forespørsel",
          "historyPage": "Side {{page}} av {{pages}}",
          "notificationReady": "RUBISE-varsler klare",
          "registrationHistory": "Registreringshistorikk",
          "notificationPaused": "RUBISE-varsler satt på pause",
          "approveTakeover": "Godkjenn kontoendring",
          "rejectTakeoverTitle": "Avvise denne kontoendringen?",
          "lastTrustedActivity": "Siste pålitelige aktivitet: {{time}}",
          "approveTakeoverTitle": "Godkjenne denne kontoendringen?",
          "revokedRetention": "Oppbevaring av tilbakekalte poster (dager)",
          "inactiveExpiry": "Utløp for inaktiv registrering (dager)",
          "rejectTakeoverWarning": "Kontoen som ber om dette, får ingen myndighet. Den gjeldende registreringen og tildelingen forblir uendret.",
          "retentionConfirm": "{{count}} registreringer har allerede overskredet {{days}} dagers inaktivitet og tilbakekalles umiddelbart. Bruke denne kortere utløpstiden?",
          "retentionConfirm_one": "{{count}} registrering har allerede overskredet {{days}} dagers inaktivitet og tilbakekalles umiddelbart. Bruke denne kortere utløpstiden?",
          "retentionHelp": "Ventende, aktive og avloggede enheter tilbakekalles etter 1–365 inaktive dager. Deaktiverte enheter er unntatt. Detaljer om tilbakekalte poster oppbevares i 7–365 dager.",
          "approveTakeoverWarning": "Den forrige tildelingen og hver driftsnøkkel for enheten fjernes. Den nye Home Assistant-kontoen må fullføre oppsettet før den får noen RUBISE-myndighet.",
          "orphanedTransport": "Den erstattede Home Assistant-mobilapptransporten kunne ikke slettes automatisk. Den har ingen RUBISE-myndighet; fjern den gamle Home Assistant-enhetsoppføringen under vedlikehold.",
          "takeoverPending": "En ny tilkobling fra en annen Home Assistant-bruker ble verifisert av denne enheten {{time}}. Ingen myndighet ble overført. Se gjennom kontoen og tilbakekall denne registreringen hvis endringen ikke er forventet.",
          "denyRoleRequest": "Avslå rolleforespørsel",
          "effectiveRole": "Godkjent rolle: {{role}}",
          "approveWithoutNotifications": "Godkjenn uten varsler",
          "roleRequestPending": "Forespurt rolle: {{role}}. Alarmkontroller er satt på pause til denne forespørselen er løst i enhetsoppsettet.",
          "denyRoleConfirm": "Avslå forespørselen om {{role}}? Den gjeldende godkjente rollen og enhetsregistreringen beholdes.",
          "disabled": "Deaktivert",
          "manageRegistration": "Administrer registrering",
          "sosButton": {
            "title": "SOS-knapp",
            "confirm": "Denne telefonen viser en SOS-knapp. Trykk og hold inne for å utløse en nødsituasjon. Ingen PIN trengs.",
            "limit": "Bare personlige telefoner i denne versjonen.",
            "hiddenUntilOn": "Til SOS er slått på, forblir knappen skjult."
          },
          "notifyNameConflict": "Denne RUBISE-registreringen og en annen app på den samme telefonen, vanligvis Home Assistant Companion, deler Home Assistant notify-navnet {{service}}. Automatiseringer som bruker det kan nå feil app. Tilbakekall denne registreringen hvis RUBISE-appen ikke lenger er installert, eller åpne RUBISE-appen slik at den registreres under sitt eget navn.",
          "replacedTargetOff": "Denne telefonen hadde overtatt varsler fra {{name}}, som fortsatt ikke mottar noen varsler.",
          "bringBackReplaced": "Ta {{name}} tilbake"
        },
        "readinessChecks": {
          "target_active": {
            "label": "Enheten er aktiv",
            "help": "Gjenopprett denne enheten hvis den ble fjernet fra RUBISE."
          },
          "target_available": {
            "label": "Home Assistant når appen",
            "help": "Åpne appen og kontroller Home Assistant-varslingsregistreringen og tillatelsene."
          },
          "user_assigned": {
            "label": "En RUBISE-bruker er tildelt",
            "help": "Velg personen som eier eller bruker denne enheten."
          },
          "personal_profile": {
            "label": "Personlig profil er valgt",
            "help": "Sikker enhetsgodkjenning krever profilen Personlig."
          },
          "target_enabled": {
            "label": "RUBISE-varsler er aktivert",
            "help": "Slå på Motta RUBISE-varsler på denne enheten, og lagre på nytt."
          },
          "secure_action_enabled": {
            "label": "Sikker enhetsgodkjenning er aktivert",
            "help": "Aktiver sikker enhetsgodkjenning for beskyttede alarmhandlinger."
          },
          "capability_supported": {
            "label": "Autentiserte handlinger støttes",
            "help": "Oppdater eller registrer RUBISE-appen på nytt slik at Home Assistant rapporterer støtte for autentiserte handlinger."
          },
          "restore_reconciled": {
            "label": "Gjenopprettet sikkerhetstilstand er avstemt",
            "help": "Se gjennom og lagre enhetstildelingen etter at du har gjenopprettet en sikkerhetskopi."
          },
          "user_access": {
            "label": "Den tildelte brukeren har for øyeblikket tilgang",
            "help": "Se gjennom brukerens tilgangstidsplan og tillatelser."
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Dør / port",
          "description": "Rapporterer om en dør, port eller lignende kontaktsensor er åpen eller lukket. Utløser vanligvis alarmen når den blir åpen."
        },
        "window": {
          "label": "Vindu",
          "description": "Rapporterer om en vinduskontaktsensor er åpen eller lukket. Utløser vanligvis alarmen når den blir åpen."
        },
        "opening": {
          "label": "Åpning",
          "description": "Rapporterer om en dør, et vindu, en luke eller en lignende åpning er åpen eller lukket."
        },
        "motion": {
          "label": "Bevegelse",
          "description": "Rapporterer bevegelse. Utløser vanligvis alarmen når bevegelse blir aktiv."
        },
        "occupancy": {
          "label": "Tilstedeværelse",
          "description": "Rapporterer nærvær eller tilstedeværelse. Utløser vanligvis alarmen når nærvær blir aktivt."
        },
        "vibration": {
          "label": "Vibrasjon",
          "description": "Rapporterer risting, sabotasje, støt eller bevegelse på en beskyttet gjenstand."
        },
        "smoke": {
          "label": "Røyk",
          "description": "Rapporterer røykdeteksjon. Brukes vanligvis for sikkerhetsvarsler og hastevarsler."
        },
        "moisture": {
          "label": "Fukt / vannlekkasje",
          "description": "Rapporterer vann- eller fuktdeteksjon. Brukes vanligvis for sikkerhetsvarsler eller automatiseringsreaksjoner."
        },
        "gas": {
          "label": "Gass",
          "description": "Rapporterer deteksjon av farlig gass. Brukes vanligvis for sikkerhetsvarsler og hastevarsler."
        },
        "carbonMonoxide": {
          "label": "Karbonmonoksid",
          "description": "Rapporterer deteksjon av karbonmonoksid. Brukes vanligvis for sikkerhetsvarsler og hastevarsler."
        },
        "tamper": {
          "label": "Sabotasje",
          "description": "Rapporterer at en sensor eller enhet kan ha blitt åpnet, flyttet eller tuklet med."
        },
        "battery": {
          "label": "Batteri",
          "description": "Rapporterer lavt batteri. Nyttig for vedlikeholdsvarsler, ikke som innbruddsutløser."
        },
        "unknown": {
          "label": "Ukjent",
          "description": "Entiteten eksponerer ingen gjenkjent enhetsklasse. Du kan fortsatt legge den til manuelt, men verifiser hvilken tilstand som skal telle som aktiv."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Lys",
          "description": "Kan slås på/av og kan støtte lysstyrke, farge eller effekter."
        },
        "switch": {
          "label": "Bryter",
          "description": "Enkel av/på-enhet, for eksempel et sirenerelé, en plugg eller en strømbryter."
        },
        "button": {
          "label": "Knapp",
          "description": "Kortvarig handling som omstart, puls, test eller utløsing. Knapper blir ikke stående på eller av."
        },
        "script": {
          "label": "Skript",
          "description": "Kjører et Home Assistant-skript. Nyttig for komplekse alarmreaksjoner."
        },
        "scene": {
          "label": "Scene",
          "description": "Aktiverer en lagret Home Assistant-scene."
        },
        "siren": {
          "label": "Sirene",
          "description": "Styrer en sireneentitet hvis den finnes. Nyttig for reaksjoner som utløses av alarmen."
        },
        "select": {
          "label": "Valg",
          "description": "Avansert styrbar entitet med valgbare alternativer. Bruk den bare når du forstår enhetens atferd."
        },
        "number": {
          "label": "Tall",
          "description": "Avansert styrbar entitet med numeriske verdier. Bruk den bare når du forstår enhetens atferd."
        }
      },
      "badges": {
        "connected": "Tilkoblet",
        "available": "Tilgjengelig",
        "unavailable": "Utilgjengelig",
        "unknown": "Ukjent",
        "rubiseEntity": "RUBISE-entitet",
        "sourceManaged": "Administrert av kilde",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "Integrert RF Bridge",
        "externalRfBridge": "Ekstern RF Bridge",
        "autoDiscovered": "Auto"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "Binære RF Bridge-sensorer"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Binary sensors som eksponeres av den integrerte RF Bridge. Disse vises bare når eksponering av RF Bridge binary sensors er aktivert."
      },
      "sourceManaged": {
        "title": "Binary sensors administrert av kilden",
        "description": "Disse entitetene genereres eller administreres av RUBISE Home Alarm-kilder som MQTT eller RF Bridge. De er skjult her som standard for å unngå dupliserte koblinger.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "Ekstern RF Bridge",
          "haEntity": "HA-entitet",
          "rubiseInternal": "RUBISE",
          "unknown": "Ukjent"
        },
        "actions": {
          "manageMqtt": "Administrer i MQTT-behandler",
          "manageRfBridge": "Administrer i RF Bridge",
          "manageSensors": "Administrer i Sensorer",
          "internalSource": "Intern kilde",
          "unknownSource": "Ukjent kilde"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "Slette denne fjernede entiteten permanent fra RUBISE?",
        "homeAssistantUnchanged": "Den underliggende Home Assistant-entiteten eller -enheten slettes ikke.",
        "purgedFeedback": "Den fjernede entiteten ble slettet permanent fra RUBISE-lagringen. Den kan bli oppdaget igjen hvis den fortsatt finnes i Home Assistant.",
        "excludeWarning": "Fjerne denne entiteten fra RUBISE? De aktive RUBISE-koblingene kobles fra, og den forblir tilgjengelig under Fjernede enheter for gjenoppretting.",
        "purgeWarning": "Dette sletter den lagrede utelatelsen og kan ikke angres. Hvis entiteten fortsatt finnes i Home Assistant, kan oppdagelse tilby den igjen som en ny kandidat.",
        "excludedFeedback": "Entiteten ble fjernet fra RUBISE. {{count}} aktive koblinger ble koblet fra.",
        "excludedFeedback_one": "Entiteten ble fjernet fra RUBISE. {{count}} aktiv kobling ble koblet fra.",
        "restoredFeedback": "Entiteten ble gjenopprettet til oppdagelse. Se gjennom og aktiver den på nytt før den kan utløse alarmruter."
      },
      "lifecycle": {
        "sosUse": "SOS-utløserkilder som bruker denne sensoren: {{count}}. De kan ikke starte en SOS mens den er fjernet, og permanent fjerning sletter dem.",
        "recoveryUnavailable": "De lagrede innstillingene for dette elementet mangler, så det kan ikke gjenopprettes. Velg «{{purge}}», deretter «{{forget}}» under «{{suppressed}}», og legg det til på nytt.",
        "views": {
          "active": "Aktiv",
          "suppressed": "Undertrykt",
          "needs_attention": "Krever oppmerksomhet",
          "excluded": "Utelatt"
        },
        "types": {
          "action_target": "Alarmhandling",
          "notification_target": "Varslingsmål",
          "alarm_sensor": "Alarmsensor",
          "event_source": "Hendelseskilde",
          "credential_reader": "Legitimasjonsleser"
        },
        "actions": {
          "enable": "Aktiver",
          "disable": "Deaktiver",
          "restore": "Gjenopprett",
          "purge": "Fjern permanent",
          "forget": "Glem",
          "exclude": "Utelat"
        },
        "selectResource": "Velg {{name}}",
        "selected": "{{count}} valgte",
        "selected_one": "{{count}} valgt",
        "viewsLabel": "Livssyklusvisninger",
        "title": "Livssyklussenter",
        "previewTitle": "Gå gjennom livssyklusendringer",
        "empty": "Ingen ressurser samsvarer med denne livssyklusvisningen.",
        "confirm": {
          "enable": "Bruk under kjøring gjenopptas. Uendrede avhengigheter gjenopptas bare når alle nødvendige ressurser er aktive og aktivert.",
          "disable": "Bruk under kjøring settes på pause, men lagrede avhengigheter forblir koblet til.",
          "forget": "Undertrykkelsesgravsteinen slettes permanent. Oppdagelse kan tilby denne ressursen igjen.",
          "restore": "Ressursen gjenopprettes deaktivert. Regler som avhenger av den forblir satt på pause til du trykker Aktiver. Uendrede trygge relasjoner gjenopprettes nå; sikkerhetsmyndighet krever fortsatt manuell godkjenning.",
          "purge": "Konfigurasjon og gjenopprettingsdata fjernes permanent. En minimal gravstein blir værende slik at oppdagelse ikke kan gjenskape ressursen.",
          "exclude": "Ressursen deaktiveres, kobles fra direkte bruk og undertrykkes fra oppdagelse. Trygge relasjoner beholdes for gjenoppretting med konfliktkontroll."
        },
        "previewDescription": "Gå gjennom {{action}} for {{count}} ressurser. Hele partiet lykkes, ellers lagres ingen endring.",
        "previewDescription_one": "Gå gjennom {{action}} for {{count}} ressurs. Hele partiet lykkes, ellers lagres ingen endring.",
        "description": "Administrer generelle RUBISE-ressurser på ett sted. Ressurser for ESPHome-behandler og RF Bridge forblir i sine egne paneler.",
        "providers": {
          "manual": "Manuell",
          "home_assistant": "Home Assistant",
          "companion_app": "Companion-app",
          "mobile_app": "Mobilapp",
          "ha_entity": "Home Assistant-entitet",
          "mqtt": "MQTT",
          "home_assistant_tag": "Home Assistant-brikke",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "Kamera"
        },
        "availability": {
          "unknown": "Status ukjent",
          "runtime": "Kjøretid",
          "available": "Tilgjengelig",
          "unavailable": "Utilgjengelig"
        }
      },
      "dialogs": {
        "activeStates": "Aktive tilstander (kommaseparert)",
        "activeStatesHelp": "Standard: on",
        "addAlarmInput": "Legg til alarminngang",
        "addCustomEvent": "Legg til egendefinert hendelse",
        "addCustomTarget": "Legg til egendefinert mål",
        "addEvent": "Legg til hendelse",
        "addSensorSource": "Legg til som sensorkilde",
        "addTarget": "Legg til mål",
        "bind": "Bind",
        "bindHeading": "Bind — {{name}}",
        "createNewSensor": "Opprett ny sensor",
        "customEventIntro": "Egendefinerte hendelser vises i handlingsbyggeren i Oppskrifter og utløses via Home Assistant-hendelsesbussen. Bruk dem når du vil utløse dine egne automatiseringer i stedet for å styre enheter direkte.",
        "customEventNameHelp": "Lesbar etikett som vises i handlingsvelgeren i Oppskrifter",
        "customEventTypeHelp": "Home Assistant-hendelsestypestrengen som skal utløses",
        "customEventTypes": "Egendefinerte typer (kommaseparert, valgfritt)",
        "customTargetEntityHelp": "Den fullstendige Home Assistant-entitets-ID-en til enheten",
        "customTargetNameHelp": "Standard er entitetens vennlige navn eller entitets-ID",
        "displayNameHelp": "Standard er en lesbar versjon av tjenestenavnet",
        "displayNameOptional": "Visningsnavn (valgfritt)",
        "displayNamePickerHelp": "Vises i valg av varslingsmål",
        "enableTargetNow": "Aktiver som varslingsmål nå",
        "entityFound": "Funnet: {{name}} — tilstand: {{state}}",
        "entityFoundName": "Funnet: {{name}}",
        "entityId": "Entitets-ID",
        "entityIdHelp": "Full Home Assistant-entitets-ID som skal brukes som alarminngangsutløser",
        "entityLabel": "Entitet",
        "entityNotFound": "Ikke funnet i Home Assistant — blir likevel lagret.",
        "eventType": "Hendelsestype",
        "eventTypeHelp": "Home Assistant-hendelsestypen som utløses når dette målet mottar et varsel",
        "eventTypesFilter": "Filter for hendelsestyper (valgfritt — hvis ingen er valgt, utløser alle hendelser)",
        "label": "Etikett",
        "linkExistingSensor": "Koble til eksisterende sensor",
        "missingEventType": "mangler hendelsestype",
        "notifyEntityHelp": "Velg eller skriv inn en Home Assistant notify-entitet. Mål for nettleser-push bruker HTML5-tilbakekall når det er tilgjengelig.",
        "notifyService": "Notify-tjeneste",
        "notifyServiceHelp": "Bruk navnet på Home Assistant notify-tjenesten. Prefikset notify. er valgfritt.",
        "outputModes": {
          "notificationMirror": "Speil hvert samsvarende varsel",
          "routedTarget": "Rutet mål"
        },
        "payloadPresets": {
          "compact": "Kompakt",
          "custom_fields": "Egendefinerte felt",
          "custom_payload": "Egendefinert payload",
          "full_safe": "Full trygg",
          "standard": "Standard"
        },
        "payloadProfiles": {
          "basicMessage": "Enkel melding",
          "customData": "Egendefinerte data",
          "mobileApp": "Kompatibilitet med mobilapp",
          "titleMessage": "Tittel + melding"
        },
        "selectSensor": "Velg sensor",
        "sensorIdExtHelp": "Må ende på _ext for entitetsbundne sensorer",
        "sensorIdPatternHelp": "Må samsvare med [a-z0-9_]+; å ende på _ext anbefales",
        "staticEventData": "Statiske hendelsesdata JSON",
        "staticEventDataHelp": "Valgfritt objekt som slås sammen med den utløste Home Assistant-hendelsen. Eksempel: {\"route\":\"security\"}",
        "targetExists": "Dette målet finnes allerede. Lagring oppdaterer navnet og aktiveringstilstanden.",
        "targetSensor": "Målsensor"
      },
      "errors": {
        "eventTypeFormat": "Hendelsestypen kan bare inneholde bokstaver, tall og understreker",
        "alreadyRegistered": "Dette målet er allerede registrert",
        "bindingFailed": "Sensorkoblingen mislyktes",
        "entityIdRequired": "Entitets-ID er påkrevd",
        "eventTypeRequired": "Hendelsestype er påkrevd",
        "lifecycleFailed": "Livssyklusendringen for varslingsenheten mislyktes",
        "notifyEntityRequired": "Notify-entitet er påkrevd",
        "notifyServiceRequired": "Notify-tjeneste er påkrevd",
        "selectExistingSensor": "Velg en eksisterende sensor",
        "sensorIdExists": "Sensor-ID finnes allerede",
        "sensorIdFormat": "Sensor-ID må samsvare med [a-z0-9_]+",
        "sensorIdRequired": "Sensor-ID er påkrevd",
        "sensorNameRequired": "Sensornavn er påkrevd",
        "sensorNotFound": "Sensoren ble ikke funnet"
      }
    },
    "recipes": {
      "title": "Oppskrifter",
      "alarmReactions": "Alarmreaksjoner",
      "inputAdapters": "Inndataadaptere",
      "vacationSchedules": "Ferieplaner",
      "addAlarmAction": "Legg til alarmhandling",
      "editAlarmAction": "Rediger alarmhandling",
      "addSchedule": "Legg til tidsplan",
      "editSchedule": "Rediger tidsplan",
      "noAlarmActions": "Ingen alarmhandlinger er konfigurert.",
      "noSchedules": "Ingen tidsplaner er konfigurert.",
      "noActions": "Ingen handlinger",
      "test": "Test",
      "testing": "Tester...",
      "fired": "Utløst!",
      "vacation": {
        "title": "Ferieplaner",
        "haTime": "HA-tid",
        "schedulerStatus": "Planlegger",
        "schedulerActive": "aktiv",
        "schedulerDisabled": "deaktivert",
        "registeredSchedules": "registrerte tidsplaner",
        "invalidSchedulesWarning": "{{count}} ugyldige tidsplaner er ikke registrert.",
        "invalidSchedulesWarning_one": "{{count}} ugyldig tidsplan er ikke registrert.",
        "addSchedule": "Legg til ferieplan",
        "editSchedule": "Rediger tidsplan",
        "empty": {
          "title": "Ingen ferieplaner ennå.",
          "description": "Opprett en enkel tidsplan for å slå på lys eller brytere mens du er borte."
        },
        "name": "Navn på tidsplan",
        "enabled": "Aktivert",
        "manualOn": "Manuelt på",
        "manualOnHelp": "Manuell ferie-modus for denne tidsplanen. Den deaktiverer ikke planlagt kjøring.",
        "days": "Dager",
        "everyDay": "Hver dag",
        "startTime": "Starttidspunkt",
        "endTime": "Sluttidspunkt",
        "startAction": "Starthandling",
        "endActionHelp": "Sluttandlinger kjører bare når tidsplanen har en eksplisitt sluttandling.",
        "test": "Test",
        "nextRun": "Neste",
        "nextRunNone": "Ingen neste kjøring",
        "lastRun": "Sist",
        "neverRun": "Aldri kjørt",
        "lastResult": "Siste resultat",
        "errors": {
          "scheduleFailed": "Tidsplanen mislyktes."
        },
        "validation": {
          "nameRequired": "Navn på tidsplan er påkrevd",
          "daysRequired": "Velg minst én dag",
          "invalidTime": "Skriv inn et gyldig klokkeslett",
          "actionRequired": "Velg et handlingsmål og en tjeneste"
        },
        "requireVacationMode": "Krev Ferie-modus",
        "requireVacationModeHelp": "Når dette er aktivert, kjører denne tidsplanen bare mens alarmen er aktivert ferie.",
        "status": {
          "disabled": "Deaktivert",
          "invalid": "Ugyldig",
          "no_action": "Ingen handling",
          "scheduled": "Planlagt",
          "completed": "Fullført"
        },
        "scope": "Omfang",
        "manualSimulation": {
          "label": "Manuell ferie-simulering",
          "description": "Slår denne tidsplanen på umiddelbart for manuell tilstedeværelsessimulering eller testing. Planlagte start- og sluttidspunkter fungerer fortsatt som normalt.",
          "badge": "Manuell simulering",
          "help": "Kjører denne ferieplanen som om den er aktiv akkurat nå. Nyttig for tilstedeværelsessimulering eller testing. Planlagte start- og sluttidspunkter fungerer fortsatt som normalt.",
          "on": "Manuell simulering på",
          "off": "Manuell simulering av"
        },
        "onlyVacationMode": {
          "label": "Kjør bare i Ferie-modus",
          "description": "Når dette er aktivert, kjører denne tidsplanen bare mens alarmen er aktivert ferie. Slå dette av hvis du vil at den samme tilstedeværelsesrutinen skal kjøre selv når Ferie-modus ikke er aktiv.",
          "badge": "Bare Ferie-modus"
        },
        "startActions": "Starthandlinger",
        "endActions": "Sluttandlinger",
        "actionsHelp": "Starthandlinger kjører på starttidspunktet. Sluttandlinger kjører bare når et sluttidspunkt er konfigurert.",
        "endActionsHelp": "Sluttandlinger kjører på sluttidspunktet. La stå tomt for å la RUBISE utlede trygge motsatte handlinger når det er mulig.",
        "enabledHelp": "Lar denne ferieplanen kjøre på det planlagte tidspunktet.",
        "enabledBadge": "Aktivert",
        "disabledBadge": "Deaktivert",
        "controls": "Kontroller",
        "scheduleControls": "Kontroller for tidsplan",
        "scopeAndControl": "Omfang og kontroll",
        "browserTime": "Nettlesertid",
        "timezoneMismatch": "Tidssonene er forskjellige – tidspunkter i tidsplanen tolkes i Home Assistant-tid."
      },
      "manualOn": "Manuelt PÅ",
      "fields": {
        "label": "Etikett",
        "triggerWhenAlarmStateIs": "Utløs når alarmtilstanden er:",
        "offTime": "Avtid",
        "activeDays": "Aktive dager",
        "onlyVacationMode": "Bare aktiv i Ferie-modus",
        "manualOverrideActive": "Manuell overstyring aktiv",
        "manualOverrideHelp": "Tvinger på-handlinger til å kjøre umiddelbart uavhengig av alarmtilstand. Nyttig for testing.",
        "onTimeActions": "Handlinger ved på-tid (av-tid reverserer turn_on -> turn_off automatisk):",
        "triggerWhenSensorAlertFires": "Når et sensorvarsel utløses:"
      },
      "description": "Oppskrifter kjører enkle handlinger når alarmen endrer tilstand eller en tidsplan nås. De kan styre lys, brytere, scener, skript eller sende kompatibilitetshendelser. Oppskrifter erstatter ikke Home Assistant-automatiseringer; de gir vanlige snarveier som er rettet mot alarmen.",
      "tabs": {
        "alarmReactions": "Alarmreaksjoner",
        "actionSchedules": "Handlingsplaner",
        "vacationSchedules": "Ferieplaner",
        "alarmScheduler": "Alarmplanlegger",
        "smartArmTriggers": "Smarte aktiveringsutløsere",
        "tags": "Brikker"
      },
      "help": {
        "alarmReactions": "Kjør handlinger når alarmen går inn i en valgt tilstand, for eksempel utløst, aktivert borte eller deaktivert, eller når en tilknyttet regel for sensorvarsler utløses.",
        "actionSchedules": "Kjør handlinger på et fast tidspunkt. Du kan eventuelt begrense tidsplanen til én alarmmodus.",
        "vacationSchedules": "Kjør handlinger som ligner tilstedeværelse mens du er borte eller mens Ferie-modus er aktiv.",
        "alarmScheduler": "Aktiver alarmen automatisk til faste tider. Planlagt deaktivering er valgfri og bør brukes med forsiktighet.",
        "smartArmTriggers": "La valgte sensorer be om aktivering gjennom den vanlige alarmkjeden. Smart aktivering kan bare aktivere; den deaktiverer aldri alarmen."
      },
      "actions": {
        "title": "Handlinger",
        "add": "Legg til handling",
        "addReaction": "Legg til reaksjon",
        "deviceAction": "Enhetshandling",
        "deviceActionHelp": "Styr en kjent Home Assistant-entitet som RUBISE kan håndtere direkte, for eksempel et lys, en bryter, en scene, et skript eller en hjelper.",
        "customEvent": "Egendefinert hendelse",
        "customEventHelp": "Egendefinert hendelse utløser en Home Assistant-hendelse for kompatibilitet med automatiseringer eller integrasjoner som RUBISE ikke styrer direkte.",
        "editorHelp": "Velg et registrert mål når det er tilgjengelig. Bruk manuell entitets-ID bare når målet ikke er oppført.",
        "eventType": "Hendelsestype",
        "eventData": "Hendelsesdata JSON",
        "eventDataHelp": "Bruk gyldig JSON. Bruk {} hvis ingen data trengs.",
        "customEvents": "Egendefinerte hendelser",
        "noTargets": "Ingen registrerte mål ennå. Åpne Enheter og registrer et mål, eller skriv inn en entitets-ID manuelt.",
        "entityId": "Entitets-ID",
        "state": "Tilstand",
        "entityNotFound": "Entiteten ble ikke funnet i Home Assistant",
        "selectAction": "Velg handling...",
        "service": "Tjeneste, for eksempel turn_on",
        "types": {
          "device": "Enhetshandling",
          "homeAssistantService": "Home Assistant-tjeneste",
          "sceneScript": "Scene eller skript",
          "customEvent": "Egendefinert hendelse"
        },
        "helpers": {
          "device": "Styr en kjent Home Assistant-entitet som RUBISE kan håndtere direkte, for eksempel et lys, en bryter, en scene, et skript eller en hjelper.",
          "homeAssistantService": "Kall en Home Assistant-tjeneste som light.turn_on, switch.turn_off eller script.turn_on.",
          "sceneScript": "Aktiver en scene eller kjør et skript.",
          "customEvent": "Utløs en Home Assistant-hendelse for kompatibilitet med andre automatiseringer eller integrasjoner.",
          "eventData": "Hendelsesdata må være gyldig JSON. Bruk {} hvis ingen data trengs.",
          "serviceData": "Valgfrie Home Assistant-tjenestedata som JSON. Bruk {} hvis ingen data trengs."
        },
        "editor": {
          "type": "Handlingstype",
          "chooseRegisteredTarget": "Velg registrert mål",
          "manualEntityHelp": "Bruk dette bare når målet ikke er oppført.",
          "noTargets": "Ingen registrerte mål funnet. Skriv inn en Home Assistant-entitets-ID manuelt.",
          "serviceName": "Tjenestenavn",
          "serviceData": "Tjenestedata JSON",
          "addSuccessAction": "Legg til handling ved suksess",
          "addReactionAction": "Legg til reaksjonshandling",
          "addScheduledAction": "Legg til planlagt handling",
          "addStartAction": "Legg til starthandling",
          "addEndAction": "Legg til sluttandling",
          "target": "Mål",
          "manualEntityId": "Manuell entitets-ID",
          "remove": "Fjern handling"
        },
        "validation": {
          "invalidJson": "Hendelsesdata må være gyldig JSON. Bruk {} hvis ingen data trengs."
        },
        "compatibilityAcknowledge": "Jeg forstår at denne kompatibilitetshandlingen kan betjene den valgte Home Assistant-entiteten.",
        "compatibilityWarning": "Avanserte manuelle tjenestekall omgår den registrerte handlingsredigereren. RUBISE validerer fortsatt domene, tjeneste, entitet og data ved kjøring.",
        "devicesGroup": "Enheter",
        "eventOptionPrefix": "[Hendelse] {{name}}"
      },
      "dialogs": {
        "addReaction": "Legg til alarmreaksjon",
        "editReaction": "Rediger alarmreaksjon",
        "reactionSubtitle": "Send en Home Assistant-handling når valgte alarmtilstander inntreffer eller et tilknyttet sensorvarsel utløses.",
        "triggerHelp": "Velg hvilke alarmtilstander som kjører denne reaksjonen. Eksempel: Utløst slår på lys når alarmen går.",
        "actionScheduleSubtitle": "Kjør handlinger på et fast tidspunkt. Du kan eventuelt begrense tidsplanen til én alarmmodus.",
        "vacationSubtitle": "Kjør handlinger som ligner tilstedeværelse mens du er borte eller mens Ferie-modus er aktiv.",
        "alarmScheduleSubtitle": "Be om aktivering eller valgfri deaktivering gjennom den eksisterende alarmkjeden.",
        "overnightHelp": "Nattlige intervaller støttes. For eksempel starter 22:00 til 06:00 på den valgte dagen og fortsetter inn i neste morgen.",
        "sensorAlertTriggerHelp": "Velg regler for sensorvarsler som kjører denne reaksjonen når de utløses, selv om ingen telefon mottar varselet. Bruk alarmtilstander, regler for sensorvarsler, eller begge.",
        "noSensorAlertRules": "Ingen regler for sensorvarsler ennå. Legg til en i fanen Sensorvarsler."
      },
      "validation": {
        "nameRequired": "Navn er påkrevd",
        "daysRequired": "Velg minst én dag",
        "invalidTime": "Skriv inn et gyldig klokkeslett",
        "invalidJson": "Hendelsesdata må være gyldig JSON. Bruk {} hvis ingen data trengs.",
        "triggerRequired": "Velg minst én alarmtilstand eller regel for sensorvarsler"
      },
      "modeFilters": {
        "always": "Alltid",
        "disarmed": "Bare når deaktivert",
        "armedHome": "Bare når aktivert hjemme",
        "armedAway": "Bare når aktivert borte",
        "armedNight": "Bare når aktivert natt",
        "armedVacation": "Bare når aktivert ferie",
        "armedCustomBypass": "Bare når aktivert med tilpasset omgåelse"
      },
      "actionSchedules": {
        "add": "Legg til handlingsplan",
        "edit": "Rediger handlingsplan",
        "modeFilter": "Begrensning av alarmmodus",
        "empty": {
          "title": "Ingen handlingsplaner ennå.",
          "description": "Legg til en tidsplan for å kjøre enkle Home Assistant-handlinger på et fast tidspunkt."
        },
        "startActions": "Starthandlinger",
        "endActions": "Sluttandlinger",
        "regenerateEndActions": "Opprett sluttandlinger på nytt",
        "regenerateConfirm": "Erstatte de gjeldende sluttandlingene med trygge motsatte handlinger utledet fra starthandlingene?",
        "endActionsHelp": "Sluttandlinger kjører på sluttidspunktet i den viste rekkefølgen. De lagres uavhengig av startfasen."
      },
      "scheduler": {
        "add": "Legg til alarmplan",
        "edit": "Rediger alarmplan",
        "alarmAction": "Alarmhandling",
        "time": "Tid",
        "timezone": "Tidssone",
        "allowDisarm": "La denne tidsplanen deaktivere alarmen",
        "allowDisarmHelp": "Planlagt deaktivering kan redusere sikkerheten. Aktiver det bare for pålitelige rutiner.",
        "disarmWarning": "Planlagt deaktivering kan redusere sikkerheten. Bruk det bare for pålitelige rutiner.",
        "disarmBadge": "Planlagt deaktivering",
        "successActions": "Handlinger etter suksess",
        "successActionsHelp": "Valgfrie handlinger som bare kjører etter at den planlagte alarmhandlingen er vellykket.",
        "empty": {
          "title": "Ingen alarmplaner ennå.",
          "description": "Legg til en tidsplan for å aktivere alarmen automatisk."
        },
        "actions": {
          "armHome": "Aktiver hjemme",
          "armAway": "Aktiver borte",
          "armNight": "Aktiver natt",
          "armVacation": "Aktiver ferie",
          "armCustomBypass": "Aktiver tilpasset omgåelse",
          "disarm": "Deaktiver"
        },
        "pinPolicies": {
          "backend": "Bruk alarminnstillingene",
          "always": "Krev alltid PIN",
          "never": "Ingen PIN, bare hvis backend tillater det"
        },
        "validation": {
          "disarmRequiresConfirmation": "Aktiver bekreftelsen for planlagt deaktivering før du lagrer en deaktiveringsplan."
        },
        "approved": "Godkjent",
        "approvalRequired": "Godkjenning kreves",
        "reviewApprove": "Gå gjennom og godkjenn",
        "approvalConfirm": "Godkjenne nøyaktig denne tidsplanen? Senere endringer i handling, tidspunkt, gjentakelse eller suksesshandlinger tilbakekaller godkjenningen. Tiden følger Home Assistant automatisk.",
        "scopedApprovalHelp": "Når du lagrer endringer, tilbakekalles enhver tidligere godkjenning. En administrator må gå gjennom og godkjenne nøyaktig denne definisjonen av handling, tidspunkt, gjentakelse og suksesshandlinger før den kan aktiveres. Tidsplanens tidspunkt følger Home Assistant automatisk."
      },
      "reactions": {
        "add": "Legg til reaksjon",
        "edit": "Rediger reaksjon",
        "sensorAlertBadge": "Sensorvarsel: {{name}}",
        "ruleRemoved": "Regel fjernet"
      },
      "schedules": {
        "addActionSchedule": "Legg til handlingsplan",
        "addVacationSchedule": "Legg til ferieplan"
      },
      "smartArm": {
        "add": "Legg til utløser for Smart aktivering",
        "enableFeature": "Slå på Smarte aktiveringsutløsere",
        "globalStatus": "Smart aktivering",
        "enabled": "Aktivert",
        "disabled": "Deaktivert",
        "invalid": "Ugyldig",
        "rulesConfigured": "regler konfigurert",
        "conditions": "Betingelser",
        "cooldown": "{{seconds}} s ventetid",
        "oncePerWindow": "Én gang per tidsvindu",
        "delay": "ventende forsinkelse",
        "lastResult": "Siste resultat",
        "lastOk": "Klar til å aktivere",
        "test": "Test",
        "testWouldRun": "Testen ville bedt om aktivering",
        "testWouldNotRun": "Testen ville ikke kjørt",
        "sourceUnknown": "Ukjent kilde",
        "safetyNote": "Smarte aktiveringsutløsere ber bare om aktivering gjennom den eksisterende alarmkjeden. De kan ikke deaktivere, omgå PIN-regler eller endre alarmtilstanden direkte.",
        "armOnlyWarning": "Smart aktivering kan bare aktivere. Bruk Alarmplanlegger for klokkebasert deaktivering, og hold deaktivering valgfri der.",
        "empty": {
          "title": "Ingen utløsere for Smart aktivering ennå.",
          "description": "Legg til en utløser slik at en pålitelig sensor kan be om aktivering når de rette betingelsene er oppfylt."
        },
        "pending": {
          "title": "Smart aktivering venter",
          "runsAt": "kjører kl.",
          "cancel": "Avbryt ventende aktivering"
        },
        "dialog": {
          "add": "Legg til utløser for Smart aktivering",
          "edit": "Rediger utløser for Smart aktivering",
          "subtitle": "Velg en sensor, utløser, aktiveringshandling, tidsplan og sikkerhetsmekanismer. Denne funksjonen ber bare om aktivering."
        },
        "templates": {
          "title": "Startmaler",
          "leave_house": {
            "title": "Forlate huset",
            "description": "Bruk en siste utgang, en port eller en ytterdør for å be om Aktiver borte."
          },
          "bedtime": {
            "title": "Leggetid",
            "description": "Bruk en gang- eller soveromssensor for å be om Aktiver natt på kvelden."
          },
          "manual_sensor": {
            "title": "Egendefinert sensor",
            "description": "Start fra en enkel sensorbasert aktiveringsforespørsel."
          },
          "area_protection": {
            "title": "Områdebeskyttelse",
            "description": "Bruk en områdesensor for å be om aktivering av en valgt modus etter en ventende forsinkelse."
          }
        },
        "sections": {
          "source": "Kilde",
          "trigger": "Utløser",
          "action": "Aktiveringsforespørsel",
          "schedule": "Tidsplan",
          "conditions": "Sikkerhetsmekanismer"
        },
        "fields": {
          "name": "Utløsernavn",
          "enabledHelp": "Deaktiverte utløsere for Smart aktivering forblir lagret, men ber ikke om aktivering.",
          "manualEntity": "Manuell Home Assistant-entitets-ID",
          "durationSeconds": "Varighet i sekunder",
          "windowSeconds": "Lukkevindu i sekunder",
          "delaySeconds": "Ventende forsinkelse i sekunder",
          "pinPolicy": "PIN-policy",
          "allowCancel": "Tillat avbrytelse under ventende forsinkelse",
          "allowCancelHelp": "Hvis sensoren skifter tilbake under forsinkelsen, avbrytes den ventende aktiveringen. Dette gjelder ikke «Blir aktiv» og «Åpnes», fordi knapper og bevegelsessensorer går tilbake til ro av seg selv.",
          "from": "Fra",
          "to": "Til",
          "timezone": "Tidssone",
          "blockTriggered": "Blokker mens alarmen er utløst",
          "blockTriggeredHelp": "Unngår å starte en ny aktiveringsforespørsel under en aktiv alarm.",
          "blockPending": "Blokker mens alarmen venter",
          "blockPendingHelp": "Unngår å stable forespørsler om Smart aktivering oppå inngangs- eller utgangsforsinkelse.",
          "blockSos": "Blokker under SOS / Tvang",
          "blockSosHelp": "Nødhendelser hindrer automatiske aktiveringsforespørsler.",
          "cooldownSeconds": "Ventetid i sekunder",
          "disarmBlockSeconds": "Vent etter en deaktivering (sekunder)",
          "disarmBlockHelp": "Sensoren kan ikke aktivere så kort tid etter en deaktivering, så alarmen aktiveres ikke igjen når noen kommer hjem. 0 slår dette av.",
          "oncePerWindow": "Én gang per tidsvindu",
          "oncePerWindowHelp": "Hindrer at den samme utløseren aktiverer gjentatte ganger i løpet av ett planlagt tidsvindu."
        },
        "sources": {
          "choose": "Velg sensorkilde",
          "managed": "Administrerte sensorer",
          "rfBridge": "RF Bridge-sensorer",
          "binarySensors": "Home Assistant binære sensorer",
          "sensor": "Administrert sensor",
          "rf_bridge_sensor": "RF Bridge-sensor",
          "ha_binary_sensor": "Home Assistant binær sensor",
          "service": "Tjenestekilde"
        },
        "sourceHelp": "Bruk pålitelige sensorer som representerer tilsiktet tilstedeværelse eller utgangsatferd. Kilder for Smart aktivering bør ikke være sensorer som ofte svinger eller utløses ved et uhell.",
        "triggers": {
          "becomesActive": "Blir aktiv",
          "becomesInactive": "Blir inaktiv",
          "opens": "Åpnes",
          "closes": "Lukkes",
          "activeFor": "Aktiv i",
          "inactiveFor": "Inaktiv i",
          "opensThenCloses": "Åpnes og lukkes deretter"
        },
        "triggerHelp": "Velg sensorovergangen som skal be om aktivering. Utløsere basert på varighet venter før betingelsene vurderes.",
        "pinPolicies": {
          "useAlarmSettings": "Bruk alarminnstillingene",
          "neverRequirePin": "Ingen PIN, bare hvis backend tillater det",
          "requireConfirmation": "Krev bekreftelse"
        },
        "schedule": {
          "always": "Alltid aktiv",
          "scheduled": "Planlagt",
          "disabled": "Deaktivert"
        },
        "scheduleHelp": {
          "always": "Denne utløseren kan be om aktivering når som helst.",
          "scheduled": "Denne utløseren ber bare om aktivering i det valgte tidsvinduet. Nattlige intervaller støttes.",
          "disabled": "Utløseren er lagret, men ber ikke om aktivering før den aktiveres igjen."
        },
        "validation": {
          "sourceRequired": "Velg en kildesensor eller skriv inn en Home Assistant binary sensor-entitet."
        },
        "blockReasons": {
          "none": "Ingen blokkerende årsak",
          "disabled": "Deaktivert",
          "global_disabled": "Smart aktivering er deaktivert",
          "validation_failed": "Validering mislyktes",
          "schedule_disabled": "Tidsplan deaktivert",
          "outside_schedule": "Utenfor tidsplanen",
          "alarm_state_not_allowed": "Alarmtilstand ikke tillatt",
          "alarm_triggered": "Alarmen er utløst",
          "alarm_pending": "Alarmen venter",
          "sos_active": "SOS / Tvang aktiv",
          "pending_exists": "En annen forespørsel om Smart aktivering venter",
          "cooldown_active": "Ventetid aktiv",
          "already_ran_this_window": "Kjørte allerede i dette tidsvinduet",
          "clear_zone_active": "En påkrevd sone i ro er aktiv",
          "clear_sensor_active": "En påkrevd sensor i ro er aktiv",
          "required_entity_inactive": "En påkrevd entitet er inaktiv",
          "required_entity_active": "En entitet som må være inaktiv, er aktiv",
          "no_motion_window": "Betingelsen om ingen bevegelse er ikke oppfylt",
          "presence_home": "Tilstedeværelsesbetingelsen sier at noen er hjemme",
          "presence_away": "Tilstedeværelsesbetingelsen sier at alle er borte",
          "requires_confirmation": "Bekreftelse kreves",
          "pending_expired": "Forsinkelsen utløp mens Home Assistant var av",
          "confirmation_not_sent": "Ingen telefon kunne bli spurt om bekreftelse",
          "dependency_suspended": "Satt på pause: en sensor som brukes, er deaktivert eller fjernet",
          "no_matching_rule": "Ingen samsvarende regel",
          "source_inactive": "Kilden er inaktiv",
          "rule_not_found": "Regelen ble ikke funnet",
          "disarm_not_supported": "Smart aktivering kan ikke deaktivere",
          "invalid_alarm_action": "Ugyldig aktiveringshandling",
          "source_required": "Kilde påkrevd",
          "invalid_schedule": "Ugyldig tidsplan",
          "days_required": "Velg minst én dag",
          "allowed": "Tillatt",
          "feature_disabled": "Smart aktivering er deaktivert",
          "rule_disabled": "Regel deaktivert",
          "schedule_inactive": "Utenfor tidsplanen",
          "pending_rule_exists": "En annen forespørsel om Smart aktivering venter",
          "already_fired_this_window": "Kjørte allerede i dette tidsvinduet",
          "zone_not_clear": "En påkrevd sone i ro er aktiv",
          "sensor_not_clear": "En påkrevd sensor i ro er aktiv",
          "entity_condition_failed": "Entitetsbetingelse ikke oppfylt",
          "motion_recently_detected": "Betingelsen om nylig bevegelse er ikke oppfylt",
          "manual_disarm_block": "Blokkert etter manuell deaktivering",
          "unknown_source": "Ukjent kilde",
          "trigger_not_matched": "Utløserbetingelsen samsvarte ikke",
          "waiting_for_close": "Venter på lukkehendelse",
          "location_profile_disabled": "Profil for telefonavreise er deaktivert",
          "location_safety_ack_required": "Sikkerhetsbekreftelse kreves",
          "location_entity_required": "Tilstedeværelsesentitet påkrevd",
          "location_invalid_entity": "Ugyldig tilstedeværelsesentitet",
          "location_state_unsafe": "Tilstedeværelsestilstanden er ukjent eller utilgjengelig",
          "location_not_home_before_departure": "Entiteten var ikke Hjemme før avreisen",
          "location_not_away": "Entiteten er ikke borte fra Hjemme",
          "location_not_everyone_away": "Ikke alle valgte er borte",
          "location_stale": "Tilstedeværelsesoppdateringen er for gammel",
          "location_condition_failed": "En betingelse om ikke å aktivere er aktiv",
          "location_episode_active": "En avreiseepisode venter allerede",
          "location_episode_completed": "Denne avreiseepisoden har allerede kjørt",
          "location_alarm_not_disarmed": "Alarmen er ikke deaktivert",
          "household_home": "Noen er hjemme",
          "household_unavailable": "Husstandens tilstedeværelse er utilgjengelig",
          "household_unknown": "Posisjonen til et husstandsmedlem er ukjent",
          "user_absent": "Personen er markert som Fraværende"
        }
      },
      "locationAware": {
        "title": "Aktivering ved telefonavreise",
        "description": "Aktiver eventuelt alarmen når valgte Home Assistant-tilstedeværelsesentiteter forlater Hjemme. Dette bruker bare Hjemme-sonen i Home Assistant.",
        "globalEnabled": "Slå på aktivering ved telefonavreise",
        "add": "Legg til profil for telefonarmering",
        "minutes": "min respitt",
        "episode": "Episode",
        "resetEpisode": "Tilbakestill episode",
        "testWouldArm": "Testen ville bedt om aktivering",
        "testWouldNotArm": "Testen ville ikke aktivert",
        "testArmAccepted": "Testarmering godtatt",
        "testArmFailed": "Testarmering mislyktes",
        "safetyNote": "Aktivering ved telefonavreise er valgfri og konservativ. Den deaktiverer aldri, lagrer bare GPS-posisjoner hvis det er slått på, og kontrollerer at alarmen fortsatt er deaktivert før den ber om aktivering.",
        "armOnlyWarning": "Denne funksjonen kan bare aktivere. Den deaktiverer aldri alarmen og omgår aldri den vanlige alarmkjeden.",
        "policyHelp": "Bestemt person overvåker én valgt person. Hvilken som helst valgt overvåker den første valgte entiteten som forlater Hjemme. Alle valgte venter til alle valgte entiteter er borte.",
        "noPresenceEntities": "Ingen person- eller device_tracker-entiteter ble funnet. Opprett først en Home Assistant-person eller -enhetssporer.",
        "safetyAckText": "Gå gjennom dette nøye før du aktiverer det. Ukjente eller utilgjengelige posisjonstilstander feiler på den trygge siden, og telefoner som allerede er borte etter en omstart aktiverer ikke før de kommer tilbake Hjemme og drar igjen.",
        "empty": {
          "title": "Ingen profiler for telefonavreise ennå.",
          "description": "Legg til en profil for å be om aktivering etter at en valgt telefon eller person forlater Hjemme."
        },
        "dialog": {
          "add": "Legg til aktivering ved telefonavreise",
          "edit": "Rediger aktivering ved telefonavreise",
          "subtitle": "Bruk Home Assistant person- eller device_tracker-entiteter for å be om aktivering etter avreise. Posisjonsverdier lagres ikke av RUBISE."
        },
        "sections": {
          "departure": "Avreiseutløser",
          "armRequest": "Aktiveringsforespørsel",
          "conditions": "Ikke aktiver når",
          "notificationRouting": "Varslingsruting"
        },
        "fields": {
          "name": "Profilnavn",
          "enabledHelp": "Deaktiverte profiler forblir lagret, men ber ikke om aktivering.",
          "triggerPolicy": "Utløserpolicy",
          "entities": "Tilstedeværelsesentiteter",
          "primaryEntity": "Bestemt person",
          "graceMinutes": "Minutter for respitperiode",
          "recentUpdateHours": "Timer for vindu for nylig oppdatering",
          "requireRecentUpdate": "Krev nylig tilstedeværelsesoppdatering",
          "requireRecentUpdateHelp": "Blokkerer aktivering hvis de valgte tilstedeværelsesentitetene ikke har oppdatert nylig.",
          "requireConfirmedLocation": "Vent på en bekreftet posisjon før aktivering",
          "requireConfirmedLocationHelp": "Når dette er av, aktiverer RUBISE når nedtellingen er over, selv om denne telefonen ikke kan sende en fersk posisjon. En melding om at noen er hjemme avbryter det fortsatt.",
          "manualDisarmSuppression": "Undertrykk etter manuell deaktivering",
          "manualDisarmSuppressionHelp": "Etter at denne profilen har aktivert, aktiverer den ikke igjen før avreiseentiteten kommer tilbake Hjem og drar igjen.",
          "safetyAcknowledged": "Jeg forstår at dette kan aktivere alarmen når valgte telefoner forlater Hjemme.",
          "graceRadiusEnabled": "Vis diagnostisk kartmargin",
          "graceRadiusDistance": "Visningsmargin på kartet",
          "graceRadiusUnit": "Enhet",
          "graceRadiusHelp": "Bare visuell hjelp. Tilstanden i Home Assistant avgjør fortsatt Hjemme eller Borte; denne marginen autoriserer aldri aktivering.",
          "behavior": "Etter respitperioden for avreise",
          "targetArmMode": "Målarmeringsmodus",
          "quickArmDevice": "Varslingsenhet for Hurtigaktivering",
          "chooseNotificationDevice": "Velg varslingsenhet",
          "quickArmDeviceHelp": "Avreiseforespørselen sendes bare til denne konfigurerte varslingsenheten.",
          "quickArmAuthentication": "Autentisering for Hurtigaktivering",
          "assignedUser": "Tildelt RUBISE-bruker",
          "chooseUser": "Velg bruker",
          "assignedUserHelp": "Kreves for Hurtigaktivering uten PIN slik at tillatelser kan kontrolleres uten å gjette.",
          "blockedResultRoute": "Varsle når en aktiveringsforespørsel blokkeres",
          "primaryNotificationTarget": "Primært varslingsmål",
          "notificationGroups": "Varslingsgrupper"
        },
        "policies": {
          "specificPerson": "Bestemt person drar",
          "anySelected": "Enhver valgt person drar",
          "everyoneSelected": "Alle valgte er borte"
        },
        "conditions": {
          "help": "Disse valgfrie sikkerhetsmekanismene er adskilt fra avreiseutløseren. Hvis en betingelse ikke kan vurderes, aktiverer ikke profilen.",
          "add": "Legg til betingelse",
          "entity": "Entitets-ID",
          "operator": "Operator",
          "value": "Verdi",
          "operators": {
            "stateEquals": "Tilstanden er lik",
            "stateNotEquals": "Tilstanden er ikke lik",
            "stateIn": "Tilstanden er en av",
            "numericAbove": "Numerisk tilstand over",
            "numericBelow": "Numerisk tilstand under",
            "isUnknown": "Er ukjent",
            "isUnavailable": "Er utilgjengelig"
          }
        },
        "validation": {
          "entityRequired": "Velg minst én person eller enhetssporer.",
          "primaryRequired": "Velg den bestemte personen som skal overvåkes.",
          "safetyAckRequired": "Bekreft sikkerhetsmerknaden før du aktiverer denne profilen.",
          "quickArmDeviceRequired": "Velg varslingsenheten som skal motta forespørselen om Hurtigaktivering.",
          "quickArmUserRequired": "Velg RUBISE-brukeren for Hurtigaktivering uten PIN.",
          "quickArmNoPinAckRequired": "Bekreft advarselen om Hurtigaktivering uten PIN før du lagrer.",
          "notificationTargetRequired": "Velg minst én varslingsenhet eller gruppe for denne avreiseprofilen."
        },
        "setupAndTest": "Sett opp og test",
        "setupPrimary": "Sett opp aktivering ved telefonavreise",
        "onboardingAction": "Legg til profil",
        "viewSetupSteps": "Vis oppsettstrinn",
        "status": {
          "noProfiles": "Av – ingen profiler",
          "paused": "På pause",
          "monitoring": "Overvåker {count} profiler"
        },
        "master": {
          "title": "Automatisering ved telefonavreise",
          "description": "Når dette er av, er alle profiler for telefonavreise satt på pause. Manuelle alarmkontroller og lagrede profilinnstillinger er uendret."
        },
        "readiness": {
          "ready": "Klar",
          "paused": "På pause",
          "needs_home_zone": "Krever oppmerksomhet",
          "needs_presence_entity": "Krever oppmerksomhet",
          "entity_unavailable": "Krever oppmerksomhet",
          "presence_stale": "Krever oppmerksomhet",
          "coordinates_unavailable": "Kartmarkør utilgjengelig",
          "invalid_profile": "Krever oppmerksomhet",
          "condition_error": "Blokkert",
          "blocked": "Blokkert",
          "waiting_for_departure": "Venter på avreise",
          "grace_active": "Respitperiode",
          "already_armed": "Hoppet over",
          "suppressed": "Undertrykt",
          "needs_notification_target": "Trenger varslingsmål"
        },
        "readinessDescriptions": {
          "ready": "Profilen har informasjonen som trengs for en trygg avreiseepisode.",
          "feature_disabled": "Automatisering ved telefonavreise eller Smart aktivering er satt på pause.",
          "location_profile_disabled": "Denne profilen er lagret, men deaktivert.",
          "needs_home_zone": "Posisjonen eller radiusen til Hjemme-sonen i Home Assistant er utilgjengelig.",
          "needs_presence_entity": "Velg en gyldig person- eller device_tracker-entitet.",
          "entity_unavailable": "Den valgte tilstedeværelsesentiteten er ukjent eller utilgjengelig.",
          "presence_stale": "Den valgte telefonen eller personen har ikke levert en nylig oppdatering.",
          "coordinates_unavailable": "Denne trackeren deler bare sonetilstand. Aktivering ved avreise kan fortsatt fungere, men markøren kan ikke vises.",
          "invalid_profile": "Profilen har manglende eller ugyldige innstillinger.",
          "condition_error": "En betingelse om ikke å aktivere kunne ikke vurderes.",
          "location_condition_failed": "En betingelse om ikke å aktivere er aktiv.",
          "already_armed": "Alarmen er ikke deaktivert, så ingen automatisk aktiveringsforespørsel sendes.",
          "waiting_for_departure": "Profilen venter på en ekte overgang fra Hjemme til Borte.",
          "already_away_no_episode": "Den valgte entiteten er allerede borte. Kom tilbake Hjem, og dra deretter igjen for å starte en ny avreiseepisode.",
          "grace_active": "En avreise ble oppdaget og respitperioden pågår.",
          "suppressed": "Beskyttelse mot manuell deaktivering undertrykker en ny automatisk aktiveringsforespørsel for denne avreisen.",
          "allowed": "Gjeldende kontroller er bestått.",
          "location_not_away": "Den valgte entiteten er ikke borte fra Hjemme.",
          "location_not_everyone_away": "Ikke alle valgte er borte ennå.",
          "location_stale": "Tilstedeværelsesdataene er for gamle.",
          "location_alarm_not_disarmed": "Alarmen er ikke deaktivert.",
          "paused_alarm_not_disarmed": "Posisjonsoppdateringen er satt på pause fordi alarmen ikke er deaktivert. Kontrollene gjenopptas når alarmen er deaktivert.",
          "location_grace_radius_unavailable": "Forhåndsvisningen av kartmarginen trenger direktekoordinater for den valgte trackeren.",
          "location_within_grace_radius": "Den valgte trackeren er visuelt innenfor Hjemme-sonen pluss den diagnostiske kartmarginen.",
          "quick_arm_device_required": "Velg varslingsenheten som skal motta forespørselen om Hurtigaktivering.",
          "quick_arm_user_required": "Velg RUBISE-brukeren som er autorisert av denne profilen for Hurtigaktivering uten PIN.",
          "quick_arm_no_pin_ack_required": "Bekreft advarselen om Hurtigaktivering uten PIN før du aktiverer denne profilen.",
          "quick_arm_prompt_failed": "RUBISE kunne ikke sende forespørselen om Hurtigaktivering.",
          "monitor_only": "Denne profilen registrerer avreiseresultatet, men aktiverer ikke og sender ingen handlingsforespørsel.",
          "stale_departure_episode": "Denne handlingen for Hurtigaktivering samsvarer ikke lenger med den gjeldende avreiseepisoden.",
          "notification_target_required": "Velg minst én varslingsenhet eller gruppe før du aktiverer denne profilen.",
          "notification_target_unavailable": "Det konfigurerte varslingsmålet for avreise har ingen aktiverte enheter.",
          "diagnostic_map_margin_only": "Visningsmarginen er bare visuell. Tilstanden Hjemme/Borte i Home Assistant er fortsatt avgjørende.",
          "stale_home_verification_disabled": "Verifisering av utdatert Hjemme er deaktivert for denne profilen.",
          "fresh_home": "Den valgte telefonen eller personen er Hjemme og oppdateringen er fortsatt fersk.",
          "stale_home": "Den valgte telefonen eller personen er fortsatt Hjemme, men har ikke oppdatert nylig.",
          "no_companion_refresh_target": "Ingen kompatibel varslingsenhet for Companion-appen er konfigurert for denne profilen.",
          "multiple_companion_refresh_targets": "Mer enn ett kompatibelt mål for Companion-appen ble funnet. Velg ett varslingsmål.",
          "stale_home_no_refresh_target": "Hjemme-oppdateringen er utdatert, men RUBISE har ingen kompatibel Companion-appenhet å be om en fersk oppdatering fra.",
          "location_refresh_pending": "En forespørsel om posisjonsoppdatering venter allerede på svar.",
          "location_refresh_cooldown": "En posisjonsoppdatering ble nylig forespurt. RUBISE venter før det spør igjen.",
          "location_refresh_no_timely_response": "Home Assistant godtok oppdateringskommandoen, men ingen trackeroppdatering ble observert i vinduet for rettidig svar.",
          "location_refresh_command_received_no_tracker_yet": "Telefonen ser ut til å ha mottatt oppdateringskommandoen, men Home Assistant har ennå ikke mottatt en fersk trackeroppdatering.",
          "location_refresh_phone_ack_no_tracker_update": "Telefonen ser ut til å ha mottatt oppdateringskommandoen, men Home Assistant mottok ingen fersk trackeroppdatering før vinduet for sent svar utløp.",
          "location_refresh_no_phone_ack": "RUBISE kunne ikke bekrefte at telefonen mottok kommandoen om posisjonsoppdatering, og ingen fersk trackeroppdatering ble observert.",
          "location_refresh_no_response": "Ingen fersk posisjonsoppdatering fra Home Assistant ble observert før vinduet for sent svar utløp.",
          "location_refresh_no_response_final": "Ingen trackeroppdatering ble observert før vinduet for sent svar utløp.",
          "location_refresh_request_failed": "Home Assistant avviste forespørselen om posisjonsoppdatering fra Companion.",
          "tracker_updated_after_refresh": "Home Assistant oppdaterte denne trackeren etter oppdateringsforespørselen.",
          "tracker_updated_still_home": "Trackeren ble oppdatert etter oppdateringsforespørselen og er fortsatt Hjemme.",
          "tracker_updated_away": "Trackeren ble oppdatert etter oppdateringsforespørselen og er Borte. En vanlig tilstandsendring fra Hjemme til Borte kreves fortsatt for aktivering.",
          "tracker_updated_unavailable": "Trackeren ble oppdatert etter oppdateringsforespørselen, men er ukjent eller utilgjengelig.",
          "home_update_not_stale": "Den valgte Hjemme-oppdateringen er ikke gammel nok til å be om verifisering av utdatert Hjemme.",
          "not_home": "Den valgte telefonen eller personen er ikke Hjemme for øyeblikket.",
          "companion_location_refresh_unavailable": "Adapteren for posisjonsoppdatering fra Companion er utilgjengelig.",
          "last_update_trigger_push_notification": "Companion-appen rapporterte en utløser for posisjonsoppdatering via push-varsel.",
          "last_update_trigger_observed": "Sensoren for siste oppdateringsutløser i Companion-appen endret seg etter oppdateringsforespørselen.",
          "user_absent": "På pause mens denne personen er markert som Fraværende. Den gjenopptas av seg selv når fraværet tar slutt."
        },
        "map": {
          "title": "Forhåndsvisning av Hjemme-sonen",
          "currentHomeZone": "Gjeldende Hjemme-sone",
          "radius": "Radius: {radius} m",
          "homeZoneNeedsAttention": "Hjemme-sonen krever oppmerksomhet. RUBISE kan ikke trygt bruke aktivering ved telefonavreise før Home Assistant har en gyldig Hjemme-posisjon og radius.",
          "liveLocationNote": "Direkteposisjoner vises bare i denne oppsettsforhåndsvisningen og lagres ikke av RUBISE.",
          "coordinatesUnavailable": "Koordinater utilgjengelige. Denne trackeren gir for øyeblikket bare sonetilstand.",
          "coordinatesUnavailableShort": "Kartmarkør utilgjengelig: denne trackeren gir bare sonetilstand.",
          "lastUpdated": "Sist oppdatert",
          "updatedSeconds": "Oppdatert for {seconds} s siden",
          "accuracy": "Nøyaktighet +/- {meters} m",
          "diagnosticOnly": "Kartet er bare diagnostikk; entitetstilstanden i Home Assistant er fortsatt avgjørende for automatisering.",
          "markerAvailable": "Kartforhåndsvisning tilgjengelig",
          "noSelectedTrackers": "Ingen valgte trackere ennå."
        },
        "test": {
          "safeReadiness": "Kjør sikker beredskapstest",
          "simulateDeparture": "Simuler avreise",
          "noAlarmActionPerformed": "Ingen alarmhandling ble utført.",
          "wouldRequest": "Testen ville bedt om aktivering",
          "wouldNotRequest": "Testen ville ikke aktivert",
          "simulationComplete": "Simuleringen er fullført",
          "simulationWouldArm": "RUBISE ville bedt om {action}"
        },
        "setup": {
          "title": "Sett opp aktivering ved telefonavreise",
          "subtitle": "RUBISE bruker Hjemme-sonen og tilstedeværelsesentitetene i Home Assistant. Den bruker ingen ekstern kartleverandør og deaktiverer aldri automatisk.",
          "homeBoundary": "1. Hjemmegrensen din",
          "homeBoundaryIntro": "RUBISE oppretter ikke sin egen kartgrense. Den bruker sentrum og radius for Hjemme-sonen i Home Assistant, og overvåker deretter den konfigurerte personen eller telefonen for en endring fra Hjemme til Borte.",
          "openZoneSettings": "Åpne sone-innstillingene i Home Assistant",
          "zoneSteps": {
            "openSettings": "Åpne Innstillinger i Home Assistant.",
            "openZones": "Åpne Områder, etiketter og soner.",
            "selectHome": "Velg Hjemme-sonen.",
            "adjust": "Rediger kartposisjonen, GPS-koordinatene eller radiusen om nødvendig.",
            "save": "Lagre, gå deretter tilbake til RUBISE og oppdater denne sjekklisten."
          },
          "phoneTracking": "2. Sett opp sporing av telefonens posisjon",
          "phoneTrackingIntro": "For pålitelig avreisedeteksjon må Home Assistant motta posisjonsoppdateringer i bakgrunnen fra telefonen.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Installer Home Assistant Companion-appen og logg på.",
          "iphoneAlways": "Tillat Posisjonstilgang i iOS-innstillingene: Alltid.",
          "iphonePrecise": "Hold Nøyaktig posisjon aktivert.",
          "androidTitle": "Android",
          "androidInstall": "Installer Home Assistant Companion-appen og logg på.",
          "androidAlways": "Tillat posisjon hele tiden og hold posisjonstjenestene aktivert.",
          "androidBackground": "Aktiver Bakgrunnsposisjon og Sonebasert sporing i Companion-appen.",
          "confirmTracker": "Bekreft at telefonen vises i Home Assistant.",
          "mapPrivacy": "Aktivering ved avreise kan bruke sonetilstanden Hjemme/Borte. Nøyaktige koordinater trengs bare for direktemarkøren på oppsettskartet.",
          "personSetup": "3. Opprett eller kontroller en Home Assistant-person",
          "personIntro": "En Home Assistant-person anbefales når ett husstandsmedlem har mer enn én tracker. For direkte atferd ved telefonavreise kan du også velge en bestemt device_tracker.",
          "openPeopleSettings": "Åpne personinnstillingene i Home Assistant",
          "personCaution": "Obs: hvis en person inkluderer en stasjonær tracker, for eksempel Wi-Fi eller ruternærvær, kan Home Assistant holde den personen Hjemme lenger enn GPS-trackeren i telefonen ville gjort.",
          "createProfile": "4. Velg når RUBISE skal be om aktivering",
          "createProfileIntro": "Velg utløserstilen som passer husstandens rutine.",
          "specificExample": "Den valgte personen forlater Hjemme, respitperioden er over, og deretter ber RUBISE om Aktiver borte. Andre husstandsmedlemmer blokkerer ikke dette med mindre de er lagt til som betingelser om ikke å aktivere.",
          "anyExample": "Den første valgte personen eller telefonen som forlater Hjemme kan starte profilen.",
          "everyoneExample": "RUBISE venter til alle valgte er borte før respitperioden starter.",
          "anyWarning": "Enhver valgt person kan aktivere mens noen andre fortsatt er hjemme. Bruk med forsiktighet.",
          "safetyBehavior": "5. Hva som skjer etter at en telefon drar",
          "lifecycle": "Telefonen er Hjemme -> telefonen forlater Hjemme-sonen i Home Assistant -> respitperioden starter -> RUBISE kontrollerer sikkerhetsbetingelser -> RUBISE ber om vanlig aktivering én gang.",
          "graceExplanation": "Respitperiode: venter før aktivering slik at en kort tur utenfor sonen eller en rask retur Hjem ikke aktiverer alarmen. Valgfri verifisering av utdatert Hjemme kan be en kompatibel telefon med Companion-appen om én fersk oppdatering, men bare en ekte tilstandsendring fra Hjemme til Borte kan starte aktivering.",
          "alreadyArmedProtection": "Allerede aktivert beskyttelse: RUBISE ber om automatisk aktivering bare mens alarmen er Deaktivert.",
          "manualDisarmProtection": "Beskyttelse mot manuell deaktivering: etter automatisk aktivering ved avreise hindrer en manuell deaktivering et nytt forsøk til personen kommer tilbake Hjem og drar igjen.",
          "safeTest": "6. Test før du slår på ekte aktivering",
          "realWorldTest": "Kontrollert test i den virkelige verden",
          "realSteps": {
            "enableAfterSafe": "Aktiver funksjonen først etter at de trygge testene er bestått.",
            "shortGrace": "Angi en kort midlertidig respitperiode, for eksempel 1 minutt.",
            "disarmed": "Sørg for at alarmen er deaktivert og at du kan deaktivere som vanlig.",
            "leave": "Forlat Hjemme-sonen med den valgte telefonen.",
            "confirm": "Vent utenfor Hjemme-sonen til respitperioden er over, og bekreft at RUBISE ber om den valgte aktiveringsmodusen.",
            "disarm": "Kom tilbake eller bruk en autorisert manuell legitimasjon for å deaktivere.",
            "noSecondArm": "Bekreft at ingen ny automatisk aktiveringsforespørsel kommer mens telefonen forblir borte."
          },
          "realCaution": "Ikke kjør en ekte avreisetest hvis noen kan bli overrasket over at alarmen aktiveres.",
          "troubleshooting": "7. Vanlige problemer",
          "reliabilityRefresh": "Valgfri verifisering av utdatert Hjemme kan be en kompatibel telefon med Companion-appen om én fersk oppdatering når den ser ut til å sitte fast på Hjemme. Et svar på en oppdatering aktiverer aldri alarmen av seg selv.",
          "androidPrecise": "Hold nøyaktig posisjon aktivert.",
          "androidSingleAccurate": "Aktiver sensoren Single Accurate Location og unngå et nøyaktighetskrav som er for strengt.",
          "androidNotifications": "Tillat varsler slik at den stille kommandoen for posisjonsoppdatering kan nå appen.",
          "androidBattery": "Deaktiver batterioptimalisering for Home Assistant-appen, eller sett den til ubegrenset.",
          "androidBackgroundData": "Tillat mobildata i bakgrunnen for Home Assistant-appen.",
          "androidChecklist": "Sjekkliste for Android",
          "iosChecklist": "Sjekkliste for iPhone / iPad",
          "iosBackgroundRefresh": "Hold Bakgrunnsoppdatering av apper aktivert der den er tilgjengelig.",
          "iosNotifications": "Tillat varsler fra Home Assistant-appen.",
          "remoteAccess": "Bekreft at ekstern tilgang til Home Assistant fungerer utenfor Wi-Fi.",
          "remoteAccessWarning": "Hvis oppdateringer fungerer på Wi-Fi, men ikke utenfor Wi-Fi, kontroller den eksterne URL-en i Companion-appen, Home Assistant Cloud eller ekstern tilgang, tillatelse til mobildata og TLS/SSL-tilkobling.",
          "refreshTroubleshooting": "Hvorfor oppdatering kanskje ikke fungerer",
          "refreshTroubleshootingIntro": "RUBISE kan be Companion-appen om å be om en posisjonsoppdatering. Telefonen, operativsystemet, nettverket og apptillatelsene kan likevel avslå, forsinke eller hoppe over oppdateringen. RUBISE handler bare etter at Home Assistant har mottatt en fersk trackertilstand.",
          "refreshTarget": "Mål for oppdateringskommandoen",
          "refreshTargetUnavailable": "Ingen kompatibelt notify-mål for Companion-appen er for øyeblikket løst for denne profilen.",
          "refreshWatchedEntities": "Trackersvar som overvåkes",
          "refreshWatchedUnavailable": "Ingen tracker med støtte for oppdatering er løst ennå.",
          "directServiceIntro": "For å verifisere om Home Assistant Companion selv svarer, kjør dette fra Home Assistant Utviklerverktøy -> Tjenester:",
          "directServiceAfter": "Etter at du har kjørt den, kontroller om enhetstrackeren oppdateres, om siste oppdateringsutløser i Companion endres til Push Notification, og om telefonen kan nå Home Assistant utenfor Wi-Fi.",
          "directServiceNeedsProfile": "Opprett eller velg en profil for å generere et nøyaktig Home Assistant-tjenestekall for mobilmålet."
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "Telefonen forlater aldri Hjemme",
            "body": "Kontroller tillatelsen til posisjon i bakgrunnen, posisjonssporing i Companion-appen, Sonebasert sporing på Android, Alltid og Nøyaktig posisjon på iPhone, den valgte entiteten, og om Home Assistant mottar oppdateringer mens telefonen er borte."
          },
          "markerMissing": {
            "title": "Telefonmarkøren vises ikke på kartet",
            "body": "Trackeren sender kanskje bare sonenavn i stedet for nøyaktige koordinater. Aktivering ved avreise kan fortsatt bruke tilstanden Hjemme/Borte."
          },
          "personStaysHome": {
            "title": "Personen forblir Hjemme etter at telefonen drar",
            "body": "Personen bruker kanskje en stasjonær tracker, for eksempel Wi-Fi, Bluetooth eller ruternærvær. Velg telefonens device_tracker direkte for telefonspesifikk avreiseatferd."
          },
          "needsAttention": {
            "title": "Profilen viser Krever oppmerksomhet",
            "body": "Åpne profilens statusdetaljer. RUBISE bør vise det nøyaktige problemet, for eksempel manglende entitet, utilgjengelig entitet, utdatert oppdatering, manglende Hjemme-sone, ugyldig betingelse eller alarmtilstand som ikke er aktuell."
          },
          "didNotArm": {
            "title": "Den aktiverte ikke",
            "body": "Kontroller at en ekte overgang fra Hjemme til Borte skjedde etter at RUBISE startet, at respitperioden var over, at alarmen var Deaktivert, at ingen betingelse om ikke å aktivere traff, at posisjonsdataene var ferske, og at den valgte modusen besto de vanlige aktiveringskontrollene."
          }
        },
        "liveMap": {
          "action": "Direktetest av posisjon",
          "actionShort": "Direktetest",
          "openForProfile": "Åpne direktetesten av posisjon for denne profilen",
          "title": "Direktetest av Hjemme-sonen",
          "description": "Verifiser Hjemme-sonen i Home Assistant og de aktive enhetsposisjonene som brukes av Aktivering ved telefonavreise.",
          "safetyNote": "Dette er bare en direkte diagnosevisning. Den endrer aldri alarmtilstanden, og RUBISE lagrer ikke posisjonshistorikk.",
          "trackedOnly": "Bare sporede enheter",
          "allLocationDevices": "Alle HA-enheter med posisjonsfunksjon",
          "deviceScope": "Omfang for posisjonsenheter",
          "homeZone": "Hjemme-sone",
          "devices": "Enheter og sporingsstatus",
          "available": "Tilgjengelig",
          "unavailable": "Utilgjengelig",
          "needsAttention": "Krever oppmerksomhet",
          "radius": "Radius",
          "sourceHomeAssistant": "Kilde: Home Assistant",
          "centerConfigured": "Senter konfigurert",
          "coordinatesHidden": "Koordinater er skjult i RUBISE-diagnostikken.",
          "homeZoneNeedsAttention": "Home Assistant har ikke levert en brukbar posisjon og radius for Hjemme-sonen.",
          "liveDiagnosticOnly": "Bare direkte diagnostikk",
          "diagnosticOnly": "Bare visuell diagnostikk. Entitetstilstanden i Home Assistant er fortsatt avgjørende for aktivering ved avreise.",
          "coordinatesAvailable": "Koordinater tilgjengelige",
          "coordinatesUnavailable": "Koordinater utilgjengelige",
          "mapPreviewLimited": "Kartforhåndsvisning begrenset",
          "nativeRendererUnavailable": "Innebygd kartgjengiver utilgjengelig",
          "fallbackDiagram": "Diagram over Hjemme-sonens posisjon",
          "retryRenderer": "Prøv kartgjengiveren på nytt",
          "copySafeDiagnostics": "Kopier trygg diagnostikk",
          "copied": "Kopiert",
          "refreshState": "Oppdater direktetilstand",
          "profileSelector": "Profil som testes",
          "allProfiles": "Alle profiler",
          "trackedByRubise": "Sporet av RUBISE",
          "trackedByProfile": "Sporet av {profile}",
          "diagnosticsOnly": "Bare diagnostikk",
          "lastUpdated": "Sist oppdatert",
          "updatedSeconds": "Oppdatert for {seconds} s siden",
          "updatedMinutes": "Oppdatert for {minutes} min siden",
          "updatedHours": "Oppdatert for {hours} t siden",
          "updatedDays": "Oppdatert for {days} dager siden",
          "unknownAge": "Siste oppdatering er ukjent",
          "accuracy": "Nøyaktighet +/- {meters} m",
          "notStored": "Direkteposisjoner vises bare i denne oppsettsforhåndsvisningen og lagres ikke av RUBISE.",
          "noProfiles": "Ingen aktiverte profiler for telefonavreise er konfigurert ennå.",
          "noEntities": "Ingen entiteter med posisjonsfunksjon er synlige for dette valget.",
          "noMarkerExplanation": "Aktivering ved avreise kan fortsatt bruke tilstanden Hjemme/Borte, men ingen direktemarkør er tilgjengelig.",
          "visualOnly": "Diagnostisk diagram",
          "insideVisual": "Visuelt innenfor Hjemme-sonen",
          "outsideVisual": "Visuelt utenfor Hjemme-sonen",
          "mapUnavailable": "Kartforhåndsvisning utilgjengelig. Aktivering ved telefonavreise påvirkes ikke.",
          "diagnosticListAvailable": "Den direkte diagnoselisten er fortsatt tilgjengelig, og ingen alarmhandling utføres.",
          "readinessResult": "Beredskapsresultat",
          "simulationResult": "Avreisesimulering",
          "unnamedProfile": "Profil uten navn",
          "stale": "Utdatert",
          "states": {
            "home": "Hjemme",
            "not_home": "Borte",
            "away": "Borte",
            "unknown": "Ukjent",
            "unavailable": "Utilgjengelig",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "Historisk øyeblikksbilde",
          "historicalDiagnosticSnapshot": "Historisk diagnostisk øyeblikksbilde. Direktetilstanden i Home Assistant er fortsatt avgjørende.",
          "takeoverPending": "En ny tilkobling fra en annen Home Assistant-bruker ble verifisert av denne enheten {{time}}. Ingen myndighet ble overført. Se gjennom kontoen og tilbakekall denne registreringen hvis endringen ikke er forventet.",
          "orphanedTransport": "Den erstattede Home Assistant-mobilapptransporten kunne ikke slettes automatisk. Den har ingen RUBISE-myndighet; fjern den gamle Home Assistant-enhetsoppføringen under vedlikehold.",
          "denyRoleRequest": "Avslå rolleforespørsel",
          "roleRequestPending": "Forespurt rolle: {{role}}. Alarmkontroller er satt på pause til denne forespørselen er løst i enhetsoppsettet.",
          "denyRoleConfirm": "Avslå forespørselen om {{role}}? Den gjeldende godkjente rollen og enhetsregistreringen beholdes."
        },
        "graceRadiusSummary": "+ {distance} {unit} kartmargin",
        "units": {
          "meters": "Meter",
          "feet": "Fot",
          "metersShort": "m",
          "feetShort": "fot"
        },
        "behavior": {
          "autoArm": "Aktiver automatisk",
          "quickArmPrompt": "Send varsel om hurtigaktivering",
          "monitorOnly": "Bare overvåking",
          "help": "Velg hva som skjer etter at respitperioden for avreise er over og alle sikkerhetskontroller er bestått."
        },
        "noNotificationDestination": "Ingen varslingsenheter er konfigurert ennå.",
        "quickArm": {
          "title": "Varsel om Hurtigaktivering",
          "description": "Send personen som drar en varslingsknapp i stedet for å aktivere automatisk.",
          "requirePin": "Krev PIN",
          "noPin": "Ikke krev PIN",
          "noPinWarning": "Hurtigaktivering uten PIN lar denne enheten be om den valgte aktiveringsmodusen uten å skrive inn en PIN. Bruk det bare på en pålitelig personlig enhet.",
          "noPinAck": "Jeg forstår at denne pålitelige enheten kan be om denne aktiveringsmodusen uten PIN under den gjeldende avreiseepisoden."
        },
        "confirmation": {
          "title": "Aktiveringsbekreftelse",
          "description": "Velg hvem som mottar resultatet etter at en avreisearmeringsforespørsel er vellykket eller blokkert.",
          "phoneArmingDevices": "Alle telefoner med telefonarmering",
          "initiatorOnly": "Bare avreise- eller initierende enhet",
          "initiatorPlusSelected": "Avreise- eller initierende enhet pluss valgte mottakere",
          "selectedRecipients": "Bare valgte mottakere",
          "allEnabledDevices": "Alle aktiverte varslingsenheter"
        },
        "blockedRoute": {
          "off": "Av",
          "initiatorOnly": "Bare avreise- eller initierende enhet",
          "fallback": "Valgte reservemottakere"
        },
        "notificationRouting": {
          "title": "Varslingsruting",
          "description": "Velg hvor RUBISE sender forespørsler om Hurtigaktivering og resultater av avreisearmering for denne profilen.",
          "required": "Denne profilen trenger et varslingsmål før den kan aktiveres.",
          "help": "Profiler for Automatisk aktivering og Hurtigaktivering varsler alltid den berørte avreiseenheten eller den valgte ruten. Profiler bare for overvåking kan være stille.",
          "enabledDevices": "aktiverte enheter"
        },
        "reliability": {
          "title": "Posisjonspålitelighet",
          "description": "Valgfrie kontroller for telefoner som ser ut til å sitte fast på Hjemme fordi Home Assistant ikke har mottatt en nylig oppdatering. Disse kontrollene aktiverer aldri av seg selv.",
          "summary": "kontroll av utdatert etter {minutes} min",
          "staleHomeVerification": "Verifiser utdaterte Hjemme-oppdateringer",
          "staleHomeHelp": "Når den valgte telefonen fortsatt er Hjemme, men ikke har oppdatert nylig, kan RUBISE be én kompatibel enhet med Companion-appen om en fersk posisjonsoppdatering.",
          "maxHomeAgeMinutes": "Maksimal alder på Hjemme-oppdatering (minutter)",
          "minRefreshIntervalMinutes": "Minste intervall mellom oppdateringer (minutter)",
          "responseWindowSeconds": "Svarvindu (sekunder)",
          "lateWindowMinutes": "Vindu for sent svar (minutter)",
          "wifiHint": "Bruk Wi-Fi-frakobling som oppdateringshint",
          "wifiHintHelp": "Bare et valgfritt hint. En endring i Wi-Fi-tilstand kan be om en fersk telefonoppdatering, men teller aldri som avreise.",
          "wifiStatusEntity": "Wi-Fi-statusentitet",
          "wifiHintNotice": "Bruk en binary sensor eller hjelper som representerer Wi-Fi-tilkoblingstilstanden. Dette er aldri en aktiveringsutløser.",
          "notifyOnStale": "Varsle når Hjemme-oppdateringen blir utdatert",
          "notifyOnRefreshFailure": "Varsle når en oppdateringsforespørsel mislykkes",
          "notifyOnRecovery": "Varsle når en utdatert tracker er gjenopprettet",
          "requestLocationUpdate": "Be om posisjonsoppdatering fra telefonen",
          "testAction": "Test pålitelighet",
          "testResult": "Pålitelighetstest",
          "refreshResult": "Forespørsel om posisjonsoppdatering",
          "refreshRequested": "Posisjonsoppdatering fra Companion forespurt. Venter i opptil {seconds} s på en rettidig trackeroppdatering; sene svar korreleres fortsatt etterpå.",
          "diagnosticOnly": "Et oppdateringsresultat er bare diagnostikk. Aktivering krever fortsatt en vanlig tilstandsendring fra Hjemme til Borte.",
          "fullTestAction": "Kjør full test av posisjonsoppdatering via Companion",
          "fullTestRunning": "Kjører full oppdateringstest. Dette kan vente i opptil {seconds} s på et rettidig trackersvar.",
          "target": "Mål: {target}",
          "commandLabel": "Kommando: {command}",
          "stagePreflight": "Forhåndskontroll",
          "stageNotify": "Notify-tjenestekall",
          "stageReceipt": "Companion-kvittering",
          "stageUpdateTrigger": "Siste oppdateringsutløser",
          "stageTracker": "Trackeroppdatering",
          "stageResult": "Resultat",
          "stagePassed": "Bestått",
          "notifyAccepted": "Godtatt av Home Assistant via {service}.",
          "receiptRequested": "Kvittering forespurt. Varslingshistorikken viser om en kvitteringshendelse fra Companion samsvarte med denne kommandoen.",
          "receiptNotRequested": "Kvittering ble ikke forespurt for dette målet.",
          "triggerEntitiesWatched": "{count} mulige sensorer for siste oppdateringsutløser overvåkes.",
          "triggerUnavailable": "Ingen sensor for siste oppdateringsutløser i Companion er trygt knyttet til denne profilen.",
          "trackerTimely": "Trackeren ble oppdatert innenfor det rettidige vinduet etter {seconds} s.",
          "trackerLate": "Trackeren ble oppdatert sent etter {seconds} s.",
          "noTimelyResponse": "Ingen trackeroppdatering ble observert innen {seconds} s. Sene svar overvåkes fortsatt.",
          "noResponse": "Ingen trackeroppdatering ble observert før vinduet for sent svar på {minutes} minutter utløp.",
          "waitingForTracker": "Venter i opptil {seconds} s på en rettidig trackeroppdatering.",
          "watchedTrackers": "Overvåkede entiteter for trackersvar: {entities}"
        },
        "history": {
          "title": "Aktivitetshistorikk for telefonavreise",
          "description": "Nylige beslutninger fra Aktivering ved telefonavreise, trackeroppdateringer, oppdateringsforespørsler, respitperioder og aktiveringsresultater. Denne loggen er bare diagnostikk og styrer aldri aktiveringen.",
          "unavailable": "Aktivitetshistorikken for telefonavreise er midlertidig utilgjengelig.",
          "capacityWarning": "Eldre aktivitetsposter for telefonavreise ble ryddet bort fordi sikkerhetsgrensen ble nådd.",
          "retention": "Oppbevaring",
          "retentionHelp": "Poster ryddes automatisk bort etter den valgte oppbevaringsperioden.",
          "days": "{count} dag(er)",
          "coordinatePolicy": "Koordinatøyeblikksbilder",
          "coordinatePolicyHelp": "Standard er ingen. Omtrentlige og nøyaktige øyeblikksbilder er valgfrie feilsøkingsdata og vises aldri i massehistorikk, varsler eller logger.",
          "detailedUpdates": "Registrer detaljerte trackeroppdateringer",
          "detailedUpdatesHelp": "Når dette er aktivert, beholdes meningsfulle observasjoner av trackeroppdateringer i tillegg til sammendragsaktivitet.",
          "coordinateScope": "Omfang for koordinatinnhenting",
          "profileSection": "Aktivitetshistorikk",
          "profileSectionHelp": "Velg om denne profilen registrerer ekstra trackeroppdateringer eller overstyrer den globale policyen for koordinatøyeblikksbilder.",
          "profileDetailedUpdates": "Registrer detaljerte oppdateringer for denne profilen",
          "profileDetailedUpdatesHelp": "Bruk dette når du feilsøker én telefon eller person uten å aktivere detaljert innhenting for alle profiler.",
          "profileCoordinatePolicy": "Profilens policy for koordinatøyeblikksbilder",
          "profileCoordinatePolicyHelp": "Global bruker den systemomfattende innstillingen for Aktivitetshistorikk for telefonavreise.",
          "clearConfirm": "Tømme aktivitetshistorikken for telefonavreise? Alarmhistorikk, varselhistorikk og profilinnstillinger påvirkes ikke.",
          "retry": "Prøv igjen",
          "downloadSnapshot": "Last ned øyeblikksbilde av historikken",
          "downloadSnapshotFailed": "Kunne ikke laste ned øyeblikksbildet av aktivitetshistorikken for telefonavreise.",
          "downloadSnapshotPrivacy": "Dette diagnostiske øyeblikksbildet inneholder bare den trygge massevisningen av historikken. Nøyaktige koordinater, PIN-koder, brikker, legitimasjon, varslingstokener og rå trackerpayloads er ikke inkludert.",
          "clear": "Tøm aktivitetshistorikk",
          "loadMore": "Last inn flere",
          "noRecords": "Ingen aktivitetsposter for telefonavreise samsvarer med denne visningen.",
          "unknownProfile": "Ukjent profil",
          "noReason": "Ingen ekstra årsak ble registrert.",
          "coordinatesStored": "Koordinatøyeblikksbilde lagret",
          "coordinatesHidden": "Ingen koordinatøyeblikksbilde",
          "coordinatesHiddenHelp": "Koordinater er deaktivert for denne posten, utilgjengelige fra Home Assistant eller skjult av policy.",
          "coordinateSnapshotVisible": "Koordinatøyeblikksbildet er bare synlig i denne detaljvisningen fordi det ble eksplisitt aktivert.",
          "ranges": {
            "1": "Siste 24 timer",
            "7": "Siste 7 dager",
            "30": "Siste 30 dager",
            "90": "Siste 90 dager"
          },
          "filters": {
            "timeRange": "Tidsrom",
            "profile": "Profil",
            "entity": "Person eller tracker",
            "category": "Kategori",
            "outcome": "Utfall",
            "detailLevel": "Detaljnivå",
            "coordinates": "Koordinater",
            "allProfiles": "Alle profiler",
            "allEntities": "Alle personer og trackere",
            "allCategories": "Alle kategorier",
            "allOutcomes": "Alle utfall",
            "allDetails": "Sammendrag og detaljert",
            "allCoordinates": "Alle koordinattilstander",
            "withCoordinates": "Med koordinatøyeblikksbilde",
            "withoutCoordinates": "Uten koordinatøyeblikksbilde",
            "clear": "Fjern filtre"
          },
          "summary": {
            "total": "{count} totalt",
            "success": "{count} vellykket",
            "failure": "{count} mislyktes",
            "blocked": "{count} blokkert",
            "cancelled": "{count} avbrutt",
            "with_coordinates": "{count} med koordinater"
          },
          "categories": {
            "tracker": "Tracker",
            "refresh": "Posisjonsoppdatering",
            "episode": "Avreiseepisode",
            "grace": "Respitperiode",
            "arm": "Aktiveringsforespørsel",
            "quick_arm": "Hurtigaktivering",
            "profile": "Profil",
            "system": "System"
          },
          "outcomes": {
            "success": "Vellykket",
            "failure": "Mislyktes",
            "blocked": "Blokkert",
            "skipped": "Hoppet over",
            "cancelled": "Avbrutt",
            "info": "Info",
            "pending": "Venter",
            "no_timely_response": "Ikke noe rettidig svar",
            "no_response": "Ikke noe svar"
          },
          "detailLevels": {
            "summary": "Sammendrag",
            "detailed": "Detaljert"
          },
          "coordinatePolicies": {
            "global": "Bruk global innstilling",
            "none": "Ikke lagre koordinater",
            "approximate": "Lagre omtrentlige øyeblikksbilder",
            "exact": "Lagre nøyaktige øyeblikksbilder"
          },
          "coordinateScopes": {
            "significant": "Bare viktige hendelser",
            "detailed": "Sammendrag og detaljerte oppdateringer"
          },
          "events": {
            "tracker_state_changed": "Trackertilstand endret",
            "tracker_update_observed": "Trackeroppdatering observert",
            "tracker_stale_detected": "Trackeren ble utdatert",
            "tracker_recovered": "Trackeren er gjenopprettet",
            "wifi_hint_detected": "Avreisehint fra Wi-Fi oppdaget",
            "wifi_hint_ignored": "Avreisehint fra Wi-Fi ignorert",
            "location_refresh_planned": "Posisjonsoppdatering planlagt",
            "location_refresh_preflight_blocked": "Posisjonsoppdatering blokkert i forhåndskontroll",
            "location_refresh_requested": "Posisjonsoppdatering forespurt",
            "location_refresh_accepted": "Posisjonsoppdatering godtatt",
            "location_refresh_failed": "Posisjonsoppdatering mislyktes",
            "location_refresh_receipt_confirmed": "Mottak av posisjonsoppdatering bekreftet",
            "location_refresh_command_accepted": "Kommando om posisjonsoppdatering godtatt",
            "location_refresh_command_failed": "Kommando om posisjonsoppdatering mislyktes",
            "location_refresh_update_trigger_observed": "Utløser for posisjonsoppdatering observert",
            "location_refresh_tracker_response_timely": "Rettidig trackersvar observert",
            "location_refresh_tracker_response_late": "Sent trackersvar observert",
            "location_refresh_no_timely_response": "Ikke noe rettidig svar",
            "location_refresh_command_received_no_tracker_yet": "Kommando mottatt, venter på tracker",
            "location_refresh_phone_ack_no_tracker_update": "Telefonen bekreftet, men trackeren ble ikke oppdatert",
            "location_refresh_no_phone_ack": "Ingen bekreftelse fra telefonen",
            "location_refresh_no_response_final": "Ikke noe svar før det sene vinduet utløp",
            "location_refresh_paused_alarm_not_disarmed": "Posisjonsoppdatering satt på pause fordi alarmen ikke er deaktivert",
            "location_refresh_response_fresh": "Fersk posisjonsoppdatering observert",
            "location_refresh_response_late": "Sen posisjonsoppdatering observert",
            "location_refresh_no_response": "Ikke noe svar på posisjonsoppdatering",
            "departure_episode_started": "Avreiseepisode startet",
            "departure_grace_started": "Respitperiode for avreise startet",
            "departure_grace_cancelled": "Respitperiode for avreise avbrutt",
            "departure_grace_completed": "Respitperiode for avreise fullført",
            "quick_arm_prompt_sent": "Forespørsel om Hurtigaktivering sendt",
            "quick_arm_action_used": "Handling for Hurtigaktivering brukt",
            "auto_arm_requested": "Automatisk aktivering forespurt",
            "arm_request_accepted": "Aktiveringsforespørsel godtatt",
            "arm_request_blocked": "Aktiveringsforespørsel blokkert",
            "arm_request_failed": "Aktiveringsforespørsel mislyktes",
            "arm_request_skipped_already_armed": "Aktiveringsforespørsel hoppet over fordi alarmen allerede var aktivert",
            "profile_paused": "Profil satt på pause",
            "profile_resumed": "Profil gjenopptatt",
            "profile_needs_attention": "Profilen krever oppmerksomhet",
            "history_capacity_cleanup": "Opprydding av historikkapasitet"
          },
          "detailTitle": "Detaljer om aktivitet for telefonavreise",
          "detail": {
            "event": "Hendelse",
            "time": "Tid",
            "outcome": "Utfall",
            "profile": "Profil",
            "entity": "Person eller tracker",
            "state": "Tilstandsendring",
            "category": "Kategori",
            "detailLevel": "Detaljnivå",
            "reason": "Årsak",
            "coordinates": "Koordinatøyeblikksbilde",
            "safeSummaryParams": "Trygge sammendragsdata",
            "safeDiagnostics": "Trygg diagnostikk",
            "privacyNote": "Denne detaljvisningen lagrer aldri PIN-koder, brikker, legitimasjon, varslingstokener eller rå trackerpayloads. Koordinatøyeblikksbilder vises bare når de er eksplisitt aktivert."
          },
          "disabledNotice": "Aktivitetshistorikken for telefonavreise er satt på pause. Aktivering ved telefonavreise fungerer fortsatt som normalt, men ny diagnostisk aktivitet registreres ikke.",
          "enabled": "Registrer aktivitetshistorikk for telefonavreise",
          "enabledHelp": "Beholder en kort diagnostisk historikk for endringer i tilstedeværelse, oppdateringsforespørsler, respitperioder og resultater av aktivering ved avreise.",
          "longRetentionConfirm": "Lang oppbevaring kan avsløre husstandens rutiner og øke lagringsbruken raskt. Fortsette med denne oppbevaringsperioden?",
          "exactCoordinatesConfirm": "Nøyaktige posisjonsøyeblikksbilder kan avsløre husstandens reisemønstre og lagres lokalt til opprydding. Aktivere lagring av nøyaktige koordinater?",
          "viewOnMap": "Vis på testkartet for Hjemme-sonen",
          "open": "Åpne aktivitetshistorikk",
          "modalTitle": "Aktivitetshistorikk for telefonavreise",
          "modalDescription": "Gå gjennom nylige trackeroppdateringer, oppdateringsforespørsler, respitperioder og resultater av aktivering ved avreise uten å laste hele loggen på hovedsiden.",
          "settings": "Historikkinnstillinger",
          "advancedFilters": "Filtre",
          "calendarView": "Kalendervisning",
          "monthPrevious": "Forrige måned",
          "monthNext": "Neste måned",
          "calendarUnavailable": "Kalendervisningen er midlertidig utilgjengelig.",
          "coordinateMarker": "{count} posisjon",
          "selectedDay": "Valgt dag: {day}",
          "noActivityForDay": "Ingen aktivitet for telefonavreise ble registrert denne dagen.",
          "lastActivity": "Siste aktivitet",
          "noRecentActivity": "Ingen nylig aktivitet",
          "viewActivity": "Vis aktivitet",
          "closeDetail": "Lukk detaljer",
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
          "title": "Telefonens posisjon kan være forsinket",
          "body": "Aktivering ved telefonavreise avhenger av oppdateringer av tilstedeværelse i Home Assistant. Telefoner kan forsinke GPS-oppdateringer i bakgrunnen på grunn av batteri, mobildata, operativsystem eller begrensninger i Companion-appen. Test denne funksjonen med din egen telefon før du stoler på den.",
          "learnMore": "Åpne oppsetts- og testveiledningen",
          "dismissForever": "Avvis for alltid",
          "dismissConfirmBody": "Skjule denne pålitelighetsadvarselen om Aktivering ved telefonavreise? Du kan vise den igjen fra System > Brukergrensesnittinnstillinger."
        },
        "departureSystem": {
          "peerRefresh": "Be andre telefoner om en ny posisjon når noen drar",
          "peerRefreshHelp": "Aktiveringen venter i opptil 60 sekunder etter respitperioden på svarene deres. Telefoner med posisjonsoppdateringer slått av blir aldri spurt.",
          "state": {
            "home": "Hjemme",
            "away": "Borte",
            "unknown": "Ukjent",
            "absent": "Fraværende"
          },
          "unknownPhone": "en telefon",
          "wifiModes": {
            "wifi_only": "Bare Wi-Fi",
            "wifi_or_location": "Wi-Fi eller posisjon",
            "wifi_and_location": "Wi-Fi og posisjon (tryggest)"
          },
          "householdTitle": "Husstandskontroll",
          "reportingZones": "Bare soneoppdateringer",
          "createdOn": "Opprettet på {name}",
          "reportingOff": "Posisjonsoppdateringer av",
          "exempt": "Ignorerer husstandskontroll",
          "extraPeople": "Tell også disse personene:",
          "reportingInterval": "Oppdateringer hvert {minutes} min",
          "homeNetworks": "{count} Wi-Fi-nettverk hjemme",
          "departureGrace": "Avreiseområde: {meters} m",
          "wifiArming": "Aktivering med hjemme-Wi-Fi",
          "exemptLabel": "Aktiver selv om andre er hjemme",
          "wifiGrace": "Minutter borte fra hjemme-Wi-Fi",
          "unknownAsHome": "Tell medlemmer med ukjent posisjon som hjemme",
          "wifiOnlyAckRequired": "Bekreft advarselen om bare Wi-Fi før du lagrer.",
          "exemptAckRequired": "Bekreft advarselen om husstandskontroll før du lagrer.",
          "wifiOnlyAck": "Jeg forstår risikoen ved å aktivere kun ut fra Wi-Fi",
          "exemptAck": "Jeg forstår at denne regelen kan aktivere alarmen mens folk er inne",
          "unknownAsHomeWarning": "Hvis dette er på, blokkerer en telefon som er av eller offline alle avreiseregler.",
          "exemptHelp": "Hopper over husstandskontrollen for denne regelen. Bruk den bare for modusene Hjemme eller Natt.",
          "householdOffWarning": "Husstandskontrollen er av: hver regel aktiverer på egen hånd, selv om noen andre fortsatt er hjemme.",
          "wifiArmingHelp": "{name} melder fra når den forlater hjemme-Wi-Fi-et ditt. RUBISE avgjør og bruker fortsatt alle husstandskontroller.",
          "wifiOnlyWarning": "Wi-Fi kan falle ut av mange grunner, for eksempel omstart av ruteren eller svakt signal. Med bare Wi-Fi er respitperioden den eneste beskyttelsen.",
          "householdHelp": "Avreiseregler aktiverer ikke så lenge noen andre som RUBISE sporer er hjemme. Alle som overvåkes av en regel teller med, pluss personene du merker av her."
        },
        "pausedAbsent": "På pause: fraværende"
      },
      "operationalStates": {
        "active": "Klar",
        "suspended": "Satt på pause",
        "needs_attention": "Krever oppmerksomhet",
        "invalid": "Ugyldig"
      },
      "issues": {
        "invalid_name": "Navnet er ugyldig",
        "invalid_alarm_action": "Alarmhandlingen er ugyldig",
        "days_required": "Velg minst én ukedag",
        "action_target_removed": "Et handlingsmål ble fjernet",
        "invalid_time": "Det planlagte tidspunktet er ugyldig",
        "approval_schedule_changed": "Tidsplanendringer tilbakekalte godkjenningen",
        "recipe_changed_while_suspended": "Oppskriften ble endret mens den var satt på pause",
        "approval_required": "Godkjenning fra administrator kreves",
        "approval_revoked": "Godkjenningen fra administrator ble tilbakekalt",
        "action_target_purged": "Et handlingsmål ble slettet permanent",
        "invalid_timezone": "Tidssonen er ikke en gyldig IANA-tidssone",
        "scheduled_disarm_not_allowed": "Planlagt deaktivering er ikke eksplisitt tillatt",
        "legacy_pin_migration_review_required": "Gjennomgang kreves etter at eldre lagret PIN-myndighet er fjernet",
        "action_required": "Legg til minst én handling",
        "invalid_start_time": "Starttidspunktet er ugyldig",
        "action_target_disabled": "Et handlingsmål er deaktivert",
        "invalid_mode_filter": "Begrensningen av alarmmodus er ugyldig",
        "id_required": "Oppskriftens identifikator mangler",
        "invalid_trigger_state": "En utløsertilstand støttes ikke",
        "invalid_action": "Handlingsdefinisjonen er ugyldig",
        "trigger_states_required": "Velg minst én alarmtilstand eller regel for sensorvarsler",
        "invalid_json_payload": "Handlingsdataene er ikke gyldig JSON",
        "json_payload_must_be_object": "Handlingsdata må være et JSON-objekt",
        "invalid_event_action": "Handlingen med egendefinert hendelse er ugyldig",
        "invalid_service_action": "Handlingen for Home Assistant-tjenesten er ugyldig",
        "too_many_actions": "Oppskriften inneholder for mange handlinger",
        "action_payload_too_large": "Handlingsdataene overskrider størrelsesgrensen",
        "no_end_action": "Et sluttidspunkt krever en eksplisitt sluttandling",
        "missing_event_type": "Navnet på den egendefinerte hendelsen mangler eller er ugyldig",
        "manual_action_acknowledgement_required": "En kompatibilitetshandling krever bekreftelse fra administrator",
        "invalid_days": "Ugyldige dager",
        "invalid_delay_seconds": "Ugyldig forsinkelse",
        "invalid_cooldown_seconds": "Ugyldig ventetid",
        "invalid_date_range": "Ugyldig datoområde",
        "invalid_time_window": "Ugyldig tidsvindu",
        "invalid_random_offset": "Ugyldig tilfeldig forskyvning",
        "invalid_recurrence": "Ugyldig gjentakelsesinnstilling",
        "nobody_home_requires_arm": "Kontrollen «ingen hjemme» gjelder bare aktivering",
        "invalid_sensor_alert_rule_ids": "En tilknyttet regel for sensorvarsler er ugyldig",
        "too_many_sensor_alert_rules": "Knytt til opptil 16 regler for sensorvarsler"
      },
      "confirmDelete": "Slette {{name}}? Kjøretidstilstanden fjernes også.",
      "testUnnamedRecipe": "denne oppskriften",
      "testLiveConfirm": "Dette er en direktetest av {{name}} og vil utføre {{count}} ekte handlinger. Den kan betjene tilkoblet utstyr eller endre alarmtilstanden. Fortsette?",
      "testLiveConfirm_one": "Dette er en direktetest av {{name}} og vil utføre {{count}} ekte handling. Den kan betjene tilkoblet utstyr eller endre alarmtilstanden. Fortsette?",
      "time": {
        "automaticTimezone": "Bruker Home Assistant-tid automatisk ({{timezone}}). Endringer i tidssone og 12/24-timers visning gjelder uten å redigere denne tidsplanen."
      },
      "dateRange": {
        "from": "Fra",
        "to": "Til",
        "label": "Begrens til datoer",
        "badge": "{{start}} – {{end}}",
        "help": "Kjører bare mellom disse datoene, og slår seg deretter av."
      },
      "results": {
        "skipped_by_user": "Hoppet over",
        "cooldown_active": "Ventetid",
        "household_home": "Noen var hjemme",
        "householdHomeNamed": "{{name}} var hjemme",
        "outside_schedule": "Utenfor dagene eller tidspunktene",
        "mode_filter_inactive": "Alarmmodusen samsvarte ikke",
        "missed_while_offline": "Gikk glipp av mens Home Assistant var offline",
        "household_unavailable": "Husstandens tilstedeværelse var utilgjengelig",
        "state_changed_during_delay": "Alarmtilstanden endret seg under forsinkelsen",
        "household_unknown": "Posisjonen til et husstandsmedlem var ukjent",
        "action_target_not_registered": "Enheten er ikke lagt til under Enheter → Alarmhandlinger",
        "action_target_unavailable": "Enheten er utilgjengelig",
        "action_capability_changed": "Enheten støtter ikke lenger denne handlingen",
        "action_confirmation_required": "Handlingen må bekreftes i oppskriften",
        "action_target_excluded": "Enheten ble fjernet fra Alarmhandlinger",
        "action_validation_failed": "Handlingsinnstillingene passer ikke til enheten",
        "incomplete_action": "En handling er ufullstendig",
        "service_call_timeout": "Home Assistant bekreftet ikke handlingen i tide"
      },
      "repeat": {
        "once": "Én gang",
        "date": "Dato",
        "label": "Gjenta",
        "weekly": "Hver uke",
        "onceOn": "Én gang den {{date}}",
        "dateRequired": "Velg datoen den skal kjøre.",
        "onceHelp": "Kjører én gang på denne datoen, og slår seg deretter av. Du kan aktivere den igjen etterpå."
      },
      "runOnce": {
        "rearm": "Slå på igjen",
        "badge": "Kjører én gang",
        "label": "Kjør én gang, og slå deretter av",
        "help": "Slår seg av etter neste vellykkede kjøring. Aktiver den igjen for å bruke den på nytt."
      },
      "skip": {
        "undo": "Angre hopp over",
        "skipNext": "Hopp over neste kjøring",
        "skipping": "Hopper over {{date}}"
      },
      "nobodyHome": {
        "badge": "Ingen hjemme",
        "label": "Bare når ingen er hjemme",
        "help": "Bruker husstanden fra Telefonavreise, eller alle Home Assistant-personer hvis det ikke finnes noen. Hvis noen er hjemme, eller tilstedeværelse ikke kan kontrolleres, aktiveres ingenting."
      },
      "randomOffset": {
        "badge": "Tilfeldig ±{{minutes}} min",
        "label": "Tilfeldig forskyvning (minutter)",
        "help": "Flytter hver start og slutt med opptil så mange minutter, forskjellig hver dag, slik at huset ikke ser automatisert ut. 0 slår det av."
      },
      "reactionLimits": {
        "title": "Når det skal reageres",
        "delay": "Forsinkelse (sekunder)",
        "delayBadge": "Etter {{seconds}} s",
        "cooldown": "Ventetid (minutter)",
        "mode": "Bare når aktivert som",
        "cooldownBadge": "Ventetid {{minutes}} min",
        "window": "Bare mellom disse tidspunktene",
        "windowHelp": "Området kan krysse midnatt.",
        "modeHelp": "Kontrollerer modusen alarmen ble aktivert i.",
        "delayHelp": "Med en forsinkelse kjører handlingene bare hvis alarmen fortsatt er i samme tilstand når forsinkelsen er over.",
        "sensorAlertNote": "For et sensorvarsel er modusen alarmens gjeldende modus, og Bare når deaktivert samsvarer mens alarmen er deaktivert. Etter en forsinkelse kjører handlingene hvis reaksjonen fortsatt er på og fortsatt koblet til regelen."
      },
      "errors": {
        "invalid_recurrence": "Velg en gyldig innstilling for gjentakelse.",
        "no_next_run": "Det finnes ingen kommende kjøring å hoppe over.",
        "date_range_in_past": "Det datoområdet har allerede tatt slutt.",
        "invalid_delay_seconds": "Forsinkelsen må være 0 til 3600 sekunder.",
        "invalid_time_window": "Velg ulike start- og sluttidspunkter.",
        "once_date_in_past": "Den datoen og det klokkeslettet er allerede passert.",
        "invalid_cooldown_seconds": "Ventetiden må være 0 til 1440 minutter.",
        "invalid_random_offset": "Den tilfeldige forskyvningen må være 0 til 60 minutter.",
        "invalid_date_range": "Velg en startdato som er lik eller før sluttdatoen.",
        "scheduler_unavailable": "Planleggeren kjører ikke ennå. Prøv igjen om et øyeblikk.",
        "nobody_home_requires_arm": "«Bare når ingen er hjemme» gjelder bare aktivering.",
        "smart_arm_rule_revision_conflict": "Denne regelen ble endret et annet sted, for eksempel i RUBISE-appen. Last inn på nytt og prøv igjen.",
        "tag_is_personal": "Dette er noens personlige brikke, så den kan ikke kjøre handlinger.",
        "tag_already_used": "En annen brikke i listen bruker den allerede.",
        "tag_not_in_home_assistant": "Home Assistant har ikke denne brikken lenger.",
        "alarm_step_not_allowed": "Velg hva alarmen gjør, under Alarm, ikke som en handling."
      },
      "tags": {
        "help": "Skann en brikke med en telefon eller et alarmpanel for å bruke den. En brikke beviser aldri hvem som skannet den, så deaktivering kontrolleres på samme måte som med Deaktiver-knappen.",
        "empty": "Ingen brikker ennå. Legg til en for inngangsdøren, nattbordet eller garasjen.",
        "add": "Ny brikke",
        "neverUsed": "Aldri brukt",
        "lastUsed": "Sist brukt: {{details}}",
        "alarmNone": "La den være som den er",
        "alarmSwitch": "Aktiver når den er av, deaktiver når den er på",
        "alarmMode": "Aktiver i denne modusen",
        "actionsAfterAlarm": "Valgfrie handlinger som kjører etter at alarmen godtar forespørselen.",
        "homeAssistant": "Start også automasjoner i Home Assistant",
        "homeAssistantHelp": "Home Assistant får en brikke med dette navnet til automasjonene dine.",
        "who": "Hvem som kan bruke den",
        "onPanel": "På et alarmpanel",
        "ask": "Spør hvem det er",
        "anyone": "Alle",
        "onPanelHelp": "Aktivering og deaktivering krever alltid en PIN-kode eller en personlig brikke.",
        "anyoneWarning": "Alle som står ved panelet, kan kjøre disse handlingene, og en av dem åpner noe eller kjører et skript.",
        "people": "Bare disse personene",
        "devices": "Bare på disse enhetene",
        "noneIsAll": "Velg ingen for å tillate alle.",
        "when": "Når den virker",
        "onlyBetween": "Bare mellom disse tidspunktene",
        "ends": "Stopp etter en dato",
        "lastDay": "Siste dag",
        "pause": "Pause mellom skanninger (sekunder)",
        "link": "Brikken",
        "linkRubise": "RUBISE-klistremerke eller -etikett",
        "linkScanned": "Et klistremerke eller en kode du allerede hadde",
        "linkHomeAssistant": "Home Assistant-brikken «{{name}}»",
        "replace": "Erstatt en mistet brikke",
        "replaceBody": "Det gamle klistremerket eller den gamle etiketten slutter å virke når du lagrer. Skriv eller skriv ut en ny etterpå.",
        "label": "Klistremerke og etikett",
        "nothing": "Legg til en handling, eller velg hva alarmen gjør.",
        "start": {
          "title": "Start med",
          "good_night": "God natt",
          "leaving": "Drar hjemmefra",
          "home": "Jeg er hjemme",
          "lights": "Lys",
          "garage": "Garasje"
        },
        "nextScan": "Ved neste skanning",
        "nextScanHelp": "Legg til handlinger her for at brikken skal veksle: én skanning kjører handlingene over, den neste kjører disse.",
        "whenDisarming": "Når den deaktiverer",
        "whenDisarmingHelp": "La stå tomt for å kjøre de samme handlingene som når den aktiverer.",
        "notify": "Si fra til administratorer når den brukes",
        "notifyHelp": "De får et varsel på telefonen med navnet på brikken, hvem som brukte den, og hvor.",
        "readers": "Også ved disse leserne",
        "readersHelp": "Hvis brikken aktiverer, deaktiverer, åpner noe eller spør hvem det er, skanner personen sin egen brikke eller finger ved leseren rett etterpå.",
        "labelHelp": "Skriv ut koden og sett den der du vil bruke den. Vil du heller skrive et NFC-klistremerke, åpner du brikken i appen under Verktøy > Brikker.",
        "personalNote": "Brikker som viser hvem noen er, finner du i Legitimasjonsbehandleren.",
        "openCredentialManager": "Åpne Legitimasjonsbehandleren"
      }
    },
    "system": {
      "statistics": "Statistikk",
      "sensors": "Sensorer",
      "zones": "Soner",
      "alertRules": "Varselregler",
      "users": "Brukere",
      "uiSettings": "Brukergrensesnittinnstillinger",
      "panelLanguage": "Panelspråk",
      "panelLanguageHelp": "Gjelder for panelene RUBISE Home Alarm og Alarmhistorikk. Varslingsenheter beholder sitt eget språk.",
      "ui": {
        "clockFormat": {
          "label": "Klokkeformat",
          "description": "Styrer hvordan tider vises i panelene til RUBISE Home Alarm. Kjøring av tidsplaner bruker fortsatt lokal tid i Home Assistant.",
          "options": {
            "auto": "Auto",
            "24h": "24-timers",
            "12h": "12-timers"
          }
        }
      },
      "historyAppearance": {
        "title": "Utseende for Alarmhistorikk",
        "description": "Velg fargetemaet som brukes av det innebygde panelet Alarmhistorikk. Lys og mørk modus bytter fortsatt dynamisk i Alarmhistorikk.",
        "theme": {
          "label": "Tema for Alarmhistorikk",
          "description": "Styrer bare fargene og de visuelle effektene i det innebygde panelet Alarmhistorikk.",
          "options": {
            "blue": "Blå / Standard",
            "noir": "Noir",
            "red": "Rød",
            "gold": "Gull",
            "green": "Grønn",
            "pink": "Rosa",
            "barebones": "Minimalistisk"
          },
          "optionDescriptions": {
            "blue": "Standard blått RUBISE-tema med en blå/indigo mørk palett og en cyan lys palett.",
            "noir": "Svarte og gråtonepaletter med minimal fargetone.",
            "red": "Vinrød mørk palett og skarlagenrød lys palett.",
            "gold": "Honninggull mørk palett og gylden gul lys palett.",
            "green": "Smaragdskog mørk palett og limegrønn lys palett.",
            "pink": "Bringebærrosa mørk palett og jordbærrosa lys palett.",
            "barebones": "Rask modus med fulle lyse/mørke paletter og reduserte skygger, glød, uskarphet, gradienter og animasjoner for trege nettlesere eller veggpaneler."
          }
        },
        "themeUiElements": {
          "label": "Temafarger for hendelser",
          "description": "Velg om kontroller for hendelseskategorier beholder kjente farger eller samsvarer med det valgte Historikk-temaet.",
          "options": {
            "semantic": "Behold hendelsesfarger",
            "themed": "Samsvar med valgt tema"
          },
          "optionDescriptions": {
            "semantic": "Alarmutløsning, utløst sensor, sensorhendelse og kontroller for aktivering/deaktivering beholder sine kjente kategorifarger.",
            "themed": "Hendelseskontroller tilpasser seg det valgte temaet for et mer helhetlig uttrykk."
          }
        },
        "note": "Dette endrer bare panelet Alarmhistorikk. Det endrer ikke hovedkonfigurasjonspanelet eller Home Assistant-temaet."
      },
      "hideDisabledArmModes": "Skjul aktiveringsmoduser som er slått av",
      "hideDisabledArmModesHelp": "Vis bare aktiverte moduser i oversiktspanelet",
      "sidebarPanels": "Sidefeltpaneler",
      "configurationPanel": "Konfigurasjonspanel for RUBISE Home Alarm",
      "configurationPanelHelp": "Slå av/på via Innstillinger > Enheter og tjenester > RUBISE Home Alarm > Konfigurer",
      "alarmHistoryPanel": "Panelet Alarmhistorikk",
      "reloadIntegrationHelp": "Last integrasjonen inn på nytt for å bruke endringene",
      "reloadIntegration": "Last inn integrasjonen på nytt",
      "reloadPanelVisibility": "Bruk endringer i panelsynlighet (oppdaterer siden)",
      "integratedRfBridge": "Integrert RF Bridge",
      "integratedRfBridgeEnabled": "Integrert RF Bridge aktivert",
      "integratedRfBridgeEnabledHelp": "Slår på den interne kjøretiden for paring, inntak og RF-register.",
      "consumeExternalRfBridgeEvents": "Eksternt RF-hendelsesinntak er avviklet",
      "consumeExternalRfBridgeEventsHelp": "RUBISE bruker ikke lenger rf_bridge_*-hendelser som utløses eksternt.",
      "emitCompatRfBridgeEvents": "Send eksterne kompatibilitetshendelser",
      "emitCompatRfBridgeEventsHelp": "Publiser validert integrert RF-aktivitet som dokumenterte rf_bridge_*-hendelser for automatiseringer og andre integrasjoner.",
      "createRfBinarySensors": "Opprett RF binary_sensor-entiteter",
      "createRfBinarySensorsHelp": "Eksponer integrerte RF-sensorer som Home Assistant binary_sensor-entiteter.",
      "pairingWindowSeconds": "Sekunder for paringsvindu",
      "pairingWindowSecondsHelp": "Hvor lenge læringsvinduet er åpent før respitperioden.",
      "pairingSafetyEnabled": "Sikkerhetsvindu for paring aktivert",
      "pairingSafetyEnabledHelp": "Godta en kort respitperiode for sene utbrudd etter at det viktigste paringsvinduet lukkes.",
      "pairingSafetySeconds": "Sekunder for sikkerhetsvindu for paring",
      "pairingSafetySecondsHelp": "Lengden på respitperioden for sene utbrudd etter det viktigste læringsvinduet.",
      "maxStoredBursts": "Maks lagrede utbrudd",
      "maxStoredBurstsHelp": "Begrens bufferen for beholdte utbrudd som brukes til diagnostikk og importkontekst.",
      "integratedRuntime": "Integrert kjøretid",
      "standaloneCompatRuntime": "Avviklet kjøretid for eksternt inntak",
      "pairedRfSensors": "Parede RF-sensorer",
      "storedBursts": "Lagrede utbrudd",
      "externalPlatforms": {
        "title": "Eksterne plattformer",
        "alarmEntity": "Alarmentitet",
        "pinPolicy": "PIN-policy for eksterne plattformer",
        "pinPolicyHelp": "Styrer hvordan tjenestekall til alarm_control_panel i Home Assistant oppfører seg for HomeKit, Google Home og andre eksterne plattformer.",
        "codeRequiredForArming": "Kode kreves for aktivering",
        "enabledModes": "Aktiverte moduser",
        "configureInHomeAssistant": "Konfigurer HomeKit og Google Home i Home Assistant, ikke her.",
        "noPinWarning": "Deaktivering uten PIN er aktivert for eksterne plattformer. Bruk dette bare hvis Home Assistant-instansen, stemmeassistentene og nettverket ditt er fullt ut pålitelige.",
        "policies": {
          "armWithoutPin": "Aktiver uten PIN, deaktiver med PIN",
          "alwaysRequirePin": "Krev alltid PIN",
          "noPinRequired": "Tillat aktivering og deaktivering uten PIN"
        }
      },
      "systemInfo": "Systeminfo",
      "haVersion": "Home Assistant-versjon",
      "alarmState": "Alarmtilstand",
      "integration": "Integrasjon",
      "alwaysOn": "PÅ",
      "officialLanguages": "Offisielle språk",
      "funStyles": "Morsomme stiler",
      "selectedLanguage": "Valgt språk: {{language}}",
      "description": "Beskrivelse: {{description}}",
      "panelTabs": {
        "title": "Panelfaner",
        "description": "Velg hvilke konfigurasjonsfaner som vises i toppnavigasjonen. Å skjule en fane deaktiverer ikke funksjonen eller sletter innstillingene.",
        "alwaysVisible": "Alltid synlig",
        "showAll": "Vis alle",
        "hideIntegrationManagers": "Skjul integrasjonsbehandlere",
        "errorCannotHideAll": "Minst én konfigurerbar fane må forbli synlig.",
        "errorInvalidTabs": "Én eller flere fane-ID-er er ikke gyldige."
      },
      "smartCardSetup": {
        "title": "Smart RUBISE Home Alarm-kort",
        "description": "Sett opp det moderne RUBISE-alarmkortet i Home Assistant-dashbordet. Standard alarmentitet i Home Assistant fortsetter å fungere i bakgrunnen.",
        "profile": {
          "expert": {
            "title": "Ekspert",
            "description": "Registrer bare kortet. Best hvis du foretrekker å redigere dashbord selv.",
            "action": "Bruk ekspertoppsett"
          },
          "recommended": {
            "title": "Anbefalt",
            "description": "Legg til RUBISE-kortet i Oversikt og skjul standard alarmkort i Home Assistant der det støttes.",
            "action": "Bruk anbefalt oppsett"
          },
          "compatibility": {
            "title": "Kompatibilitet",
            "description": "Legg til RUBISE-kortet, men la standard alarmkort i Home Assistant også være synlig.",
            "action": "Bruk kompatibilitetsoppsett"
          }
        },
        "resource": {
          "title": "Kortressurs",
          "register": "Registrer ressursen for Smart kort",
          "installed": "Installert",
          "missing": "Mangler",
          "needsReload": "Omlasting kreves",
          "manualRequired": "Manuelt oppsett kreves",
          "unknown": "Ukjent"
        },
        "dashboard": {
          "title": "Dashbordkort",
          "add": "Legg til RUBISE Smart kort i Oversikt",
          "remove": "Fjern kort opprettet av RUBISE",
          "added": "Lagt til",
          "notAdded": "Ikke lagt til",
          "alreadyExists": "Finnes allerede",
          "manualRequired": "Manuelt oppsett kreves",
          "target": "Måldashbord",
          "unknown": "Ukjent"
        },
        "defaultCard": {
          "title": "Standard alarmkort i Home Assistant",
          "hide": "Skjul standard alarmkort i Home Assistant",
          "show": "Vis standard alarmkort i Home Assistant",
          "visible": "Synlig",
          "hidden": "Skjult",
          "notSupported": "Støttes ikke",
          "manualRequired": "Manuelt oppsett kreves",
          "unknown": "Ukjent",
          "description": "Beholder alarmentiteten, automatiseringene, tjenestene og historikken, men skjuler standardkortet fra automatiske Oversikt-dashbord der det støttes."
        },
        "actions": {
          "check": "Kontroller oppsett",
          "copyYaml": "Kopier YAML for manuelt kort",
          "copyResource": "Kopier ressurs-URL",
          "copied": "Kopiert",
          "openHelp": "Åpne oppsettshjelp"
        },
        "manual": {
          "title": "Manuelt oppsett",
          "description": "Bruk disse detaljene hvis Home Assistant ikke kan oppdatere dashbordet trygt automatisk."
        },
        "result": {
          "applied": "Oppsett av Smart kort er brukt.",
          "expertApplied": "Ekspertoppsett av Smart kort er brukt.",
          "recommendedApplied": "Anbefalt oppsett av Smart kort er brukt.",
          "compatibilityApplied": "Kompatibilitetsoppsett av Smart kort er brukt.",
          "resourceRegistered": "Ressursen for Smart kort er registrert.",
          "cardAdded": "RUBISE-kortet er lagt til i Oversikt.",
          "cardRemoved": "Kortet som RUBISE opprettet er fjernet.",
          "defaultHidden": "Standard alarmkort i Home Assistant er skjult.",
          "defaultShown": "Standard alarmkort i Home Assistant er vist.",
          "noDuplicate": "Et RUBISE Home Alarm-kort finnes allerede i dette dashbordet.",
          "notManaged": "Dette kortet ble ikke opprettet av RUBISE og fjernes ikke automatisk.",
          "manualFallback": "Automatisk oppsett var ikke mulig. Du kan fortsatt legge til kortet manuelt.",
          "notSafe": "Dette dashbordet kunne ikke endres trygt, så ingen automatiske endringer ble gjort.",
          "reloadRequired": "Registrert",
          "copied": "Kopiert",
          "copyFailed": "Kopiering mislyktes.",
          "statusFailed": "Oppsettsstatusen kunne ikke kontrolleres.",
          "actionFailed": "Handlingen for oppsett av Smart kort mislyktes.",
          "ok": "Ferdig.",
          "registered": "Ressursen for Smart kort er registrert.",
          "updated": "Ressursen for Smart kort er oppdatert.",
          "removed": "Kortet som RUBISE opprettet er fjernet.",
          "hidden": "Standard alarmkort i Home Assistant er skjult.",
          "visible": "Standard alarmkort i Home Assistant er vist.",
          "notFound": "Fant ikke noe kort opprettet av RUBISE.",
          "addFailed": "RUBISE-kortet kunne ikke legges til automatisk.",
          "manualRequired": "Manuelt oppsett kreves.",
          "targetViewMissing": "Fant ikke visningen i måldashbordet.",
          "entityNotFound": "Fant ikke alarmentiteten i entitetsregisteret.",
          "notManagedOrEdited": "Kortet som RUBISE opprettet er redigert eller kunne ikke verifiseres, så det ble ikke fjernet automatisk.",
          "defaultNotHiddenCardMissing": "Standardkortet ble ikke skjult fordi RUBISE-kortet ikke kunne verifiseres først.",
          "invalidProfile": "Ukjent profil for oppsett av Smart kort."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Alarmkort",
          "description": "Tilpass RUBISE-alarmkortet og dashbordoppsettet fra den dedikerte fanen Alarmkort.",
          "open": "Åpne Alarmkort"
        }
      },
      "guidedSetup": {
        "title": "Guidet oppsett",
        "heading": "Kjør guidet alarmoppsett",
        "description": "Gå gjennom sjekklisten for kjernealarmoppsettet når som helst: brukere, soner, sensorer, aktiveringsmoduser, varsler, handlingsmål, historikk og Smart alarmkort.",
        "run": "Kjør guidet oppsett",
        "lastCompleted": "Sist fullført: {{time}}",
        "never": "aldri"
      },
      "warnings": {
        "title": "Advarsler",
        "phoneDepartureReliability": "Pålitelighetsadvarsel for Aktivering ved telefonavreise",
        "phoneDepartureReliabilityHelp": "Vis den gule oppsettsadvarselen igjen hvis den ble avvist fra siden for Aktivering ved telefonavreise.",
        "showPhoneDepartureReliabilityAgain": "Vis advarselen igjen"
      },
      "storageHealth": {
        "needsAttention": "Krever oppmerksomhet",
        "schema": "Skjema",
        "validate": "Valider nå",
        "notCommitted": "Ikke bekreftet",
        "title": "Lagringshelse",
        "classification": "Klassifisering",
        "lastMigration": "Siste eldre bro",
        "committed": "Bekreftet og verifisert",
        "openRecovery": "Åpne sikkerhetskopi og gjenoppretting",
        "loadFailed": "Lagringshelsen er midlertidig utilgjengelig.",
        "description": "Skrivebeskyttet validering av RUBISE sin aktive lagring. Valideringen skriver aldri om, tilbakestiller eller migrerer data.",
        "status": "Status",
        "valid": "Gyldig",
        "issues": "Problemer",
        "downloadDiagnostics": "Last ned trygg diagnostikk",
        "recommended": "Anbefalt",
        "categories": {
          "access": "Lagringstilgang",
          "integrity": "Lagringsintegritet",
          "general": "Validering av lagring",
          "schema": "Skjema eller migrering",
          "orphaned": "Foreldreløse eller eldre data"
        },
        "unknownIssue": "RUBISE fant en lagringstilstand som må gjennomgås.",
        "guidance": {
          "access": "Kontroller tillatelser for lagring i Home Assistant og ledig diskplass, og valider på nytt.",
          "orphaned": "Gå gjennom elementet før det tas ut. Ikke fjern aktiv lagring bare ut fra navnet.",
          "schema": "Opprett en sikkerhetskopi, og gå deretter gjennom migreringsdiagnostikken før du endrer eller tar ut lagring.",
          "integrity": "Last ned trygg diagnostikk og gjenopprett en kjent god sikkerhetskopi hvis valideringen fortsetter å mislykkes.",
          "general": "Last ned trygg diagnostikk og gå gjennom valideringsdetaljene før du gjør endringer i lagringen."
        },
        "retained": "Beholdt",
        "notPresent": "Ikke til stede",
        "layout": "Lagringsoppsett",
        "migrationRecovery": "Gjenoppretting før migrering",
        "removeMigrationRecovery": "Fjern gjenoppretting etter migrering",
        "removeRecoveryFailed": "Gjenopprettingskopien fra migreringen kunne ikke fjernes.",
        "removeRecoveryPrompt": "Skriv REMOVE MIGRATION RECOVERY for å fjerne den beholdte gjenopprettingskopien fra før migreringen permanent.",
        "recoverAlarmState": "Gjenopprett alarmtilstand",
        "recoverAlarmStateHelp": "Alarmen er i en aktiveringsovergang. Dette gjenopptar tidtakeren eller fullfører en utløpt overgang; den aktiverer aldri før fristen.",
        "transitionRecoveryFailed": "Alarmtilstanden kunne ikke gjenopprettes."
      },
      "navigation": {
        "label": "Systemseksjoner",
        "activitySaving": "Aktivitet og lagring",
        "securityRecovery": "Sikkerhet og gjenoppretting",
        "interface": "Grensesnitt",
        "systemDiagnostics": "System og diagnostikk"
      },
      "help": {
        "title": "Veiledning for systeminnstillinger",
        "description": "Grensesnittkontroller endrer bare presentasjonen. Lagring og plattformkontroller påvirker atferd i bakgrunnen. Sikkerhet og gjenoppretting inneholder beskyttet administrasjon, sikkerhetskopier, validering av lagring og revisjonsposter. Diagnostikk inneholder oppsetts- og kjøretidsinformasjon. RF Bridge-innstillinger finnes nå i fanen RF Bridge."
      },
      "subtitle": "Organiser grensesnittpreferanser, aktivitet og lagring, sikkerhet og gjenoppretting, og diagnoseverktøy.",
      "sync": {
        "status": "Status",
        "copyDiagnostics": "Kopier trygg diagnostikk",
        "copied": "Kopiert",
        "connection": "Tilkobling",
        "states": {
          "synchronized": "Synkronisert",
          "reconciling": "Synkroniserer",
          "conflict": "Gjennomgang kreves",
          "stale": "Revisjonskontroll trengs",
          "error": "Synkroniseringsfeil",
          "offline": "Offline"
        },
        "notAvailable": "Ikke tilgjengelig",
        "reconcileNow": "Synkroniser nå",
        "keepLocal": "Behold lokale redigeringer",
        "lastChecked": "Siste revisjonskontroll",
        "lastReconciled": "Siste avstemming",
        "title": "Panelsynkronisering",
        "revision": "Konfigurasjonsrevisjon",
        "conflictTitle": "Eksterne endringer oppdaget",
        "discardLocal": "Forkast lokale redigeringer og synkroniser",
        "copyFailed": "Kunne ikke kopiere synkroniseringsdiagnostikken.",
        "conflictDescription": "Dette panelet har ulagrede redigeringer. Behold lokale redigeringer flytter dem over på den nyere serverkonfigurasjonen; forkast fjerner dem.",
        "description": "Holder konfigurasjonen og den aktive alarmtilstanden oppdatert uten å laste panelet på nytt eller forkaste lokale redigeringer.",
        "online": "Online",
        "offline": "Offline"
      },
      "appAccess": {
        "label": "Tilgang fra RUBISE-appen",
        "help": "Bare RUBISE-administratorprofiler på aktive personlige telefoner kan åpne Konfigurasjon og Alarmhistorikk.",
        "allowUsers": "La brukerprofiler åpne Konfigurasjon",
        "usersHelp": "Administratorer kan åpne begge panelene. Brukere på aktive personlige telefoner kan åpne Konfigurasjon. Gjester får aldri tilgang.",
        "configLockRecommendation": "Dette gir full konfigurasjonstilgang. Konfigurasjonslås anbefales for å beskytte endringer. Gjester får aldri tilgang.",
        "allowUsersHistory": "La brukerprofiler åpne Alarmhistorikk",
        "historyUsersHelp": "Krever at Alarmhistorikk er aktivert. Konfigurasjonstilgang er adskilt. Gjester har ikke tilgang.",
        "options": {
          "all": "Direkte tilgang",
          "elevation": "Bekreftelse kreves",
          "disabled": "Ikke tillatt"
        },
        "optionDescriptions": {
          "all": "Tillatte profiler kan åpne direkte.",
          "elevation": "Bekreft med opplåsing av telefonen eller administrator-PIN.",
          "disabled": "Ikke tillatt"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Før gjenoppretting",
          "manual": "Manuelt øyeblikksbilde",
          "recovery": "Gjenopprettingsøyeblikksbilde",
          "pre_import": "Før import",
          "scheduled": "Planlagt øyeblikksbilde"
        }
      },
      "pushServices": {
        "title": "Push-tjenester",
        "description": "Hvordan skyvarsler når telefoner når RUBISE ikke er koblet til Home Assistant. Hver telefon velger under Innstillinger > Avansert > Leveringsberedskap > Pushtjeneste. Varsler er ende-til-ende-kryptert uansett hvilken tjeneste som frakter dem.",
        "saved": "Lagret. Telefoner kan nå velge Firebase-prosjektet til dette hjemmet.",
        "removed": "Fjernet. Telefoner som bruker det, faller tilbake til Bare lokalt til de velger en annen tjeneste.",
        "updated": "Oppdatert.",
        "service": {
          "rubiseCloud": "RUBISE-sky",
          "homeFirebase": "Dette hjemmets Firebase-prosjekt",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Bare lokalt"
        },
        "homeFirebase": {
          "title": "Dette hjemmets Firebase-prosjekt",
          "description": "Home Assistant sender varsler gjennom ditt eget Firebase-prosjekt, uten noen RUBISE-gateway imellom. Google frakter dem fortsatt.",
          "project": "Prosjekt",
          "sender": "Sender som",
          "remove": "Fjern",
          "keyWarning": "Tjenestekontonøkkelen kan sende varsler som prosjektet ditt. Home Assistant holder den privat og viser den aldri igjen eller tar den med i sikkerhetskopier.",
          "keyFile": "Tjenestekontonøkkel (JSON)",
          "clientFile": "google-services.json",
          "save": "Bruk dette prosjektet"
        },
        "unifiedpush": {
          "title": "Tillat UnifiedPush",
          "description": "Telefoner kan bruke en UnifiedPush-distributør som ntfy, slik at ingen Google-tjeneste frakter varsler. Adressen må bruke https."
        },
        "phones": {
          "title": "Telefoner",
          "unavailable": "ikke tilgjengelig i dette hjemmet"
        },
        "errors": {
          "projectMismatch": "De to filene tilhører ulike Firebase-prosjekter.",
          "keyInvalid": "Det er ikke en nøkkelfil for en Firebase-tjenestekonto.",
          "clientInvalid": "Den google-services.json-filen har ingen Android-app for eu.rubise.homealarm.",
          "keyRefused": "Google avviste denne nøkkelen. Kontroller at den fortsatt er aktiv og kan sende med Firebase Cloud Messaging.",
          "googleUnreachable": "Google kunne ikke kontrollere denne nøkkelen, så ingenting ble endret. Kontroller internettforbindelsen til Home Assistant og prøv igjen.",
          "failed": "Push-tjenestene kunne ikke endres. Prøv igjen.",
          "filesRequired": "Velg begge filene.",
          "fileTooLarge": "Disse filene er aldri større enn 64 KB.",
          "notJson": "Én av filene er ikke gyldig JSON."
        }
      },
      "safetyDisclaimer": "Sikkerhetsmerknad",
      "disclaimerAccepted": "Godtatt {{date}} (versjon {{version}})",
      "disclaimerNotAccepted": "Ikke godtatt ennå — se den over under Innstillinger › Reparasjoner"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "Integrerte RF-sensorer, paring og diagnostikk",
      "disabledNotice": "Integrert RF Bridge er deaktivert. Du kan fortsatt se gjennom registerdata og diagnostikk her, men paring og handlinger for direkte inntak forblir blokkert til du aktiverer den i RF Bridge-innstillingene.",
      "refreshed": "RF Bridge-data er oppdatert.",
      "views": {
        "overview": "Oversikt",
        "pairing": "Paring",
        "sensors": "Sensorer",
        "importExport": "Import / eksport",
        "diagnostics": "Diagnostikk",
        "help": "Hjelp",
        "settings": "Innstillinger"
      },
      "navSections": "RF Bridge-seksjoner",
      "startPairing": "Start paring",
      "refreshSensors": "Oppdater sensorer",
      "exportSensors": "Eksporter sensorer",
      "downloadDiagnostics": "Last ned diagnostikk",
      "openLiveView": "Åpne direktevisning",
      "notices": {
        "liveOpened": "Direkte sensoraktivitet er åpnet.",
        "liveEnabled": "Direkte sensoraktivitet er aktivert.",
        "livePaused": "Direkte sensoraktivitet er satt på pause.",
        "liveClosed": "Direkte sensoraktivitet er lukket.",
        "liveRefreshed": "Direkte sensoraktivitet er oppdatert.",
        "pairingStarted": "Paringsvinduet er startet{{suffix}}.",
        "manualCreated": "Manuell sensor opprettet som {{sensorId}}.",
        "metadataUpdated": "Sensormetadata er oppdatert.",
        "resetDone": "{{name}} ble tilbakestilt i modus {{mode}}.",
        "codesUpdated": "Kodene er oppdatert.",
        "codesUpdatedResetRecommended": "Kodene er oppdatert. Tilbakestilling av læring anbefales ved betydelige signaturendringer.",
        "importFileLoaded": "Importfilen {{name}} er lastet inn. Valider den før du bruker den.",
        "invalidJson": "Den valgte filen er ikke gyldig JSON.",
        "chooseImportFile": "Velg en importfil først.",
        "importPreviewUpdated": "Importforhåndsvisningen er oppdatert.",
        "importComplete": "Importen er fullført. Lagt til: {{added}}, erstattet: {{replaced}}, hoppet over: {{skipped}}.",
        "noExistingSignatureMatch": "Ingen treff på eksisterende signatur",
        "exactSignatureMatch": "Nøyaktig signatur finnes allerede{{suffix}}",
        "overlappingSignatureMatch": "Overlappende signatur finnes{{suffix}}",
        "onSensor": " på {{name}}",
        "anomalyUpdated": "Avviket er oppdatert.",
        "anomaliesDismissed": "Avvikene er avvist.",
        "guidedPairingSaved": "Veiledet paring lagret {{sensorId}}."
      },
      "confirm": {
        "deletedNotice": "{{name}} ble fjernet fra RF Bridge. Du kan gjenopprette det senere.",
        "resetLearningTitle": "Tilbakestill læring",
        "resetLearningAndOverrideTitle": "Tilbakestill læring og fjern overstyring",
        "resetLearningMessage": "Dette beholder eierskap og brukertype, men fjerner den lærte kjøretidstilstanden.",
        "resetLearningAndOverrideMessage": "Dette beholder eierskap, men fjerner den lærte kjøretidstilstanden og overstyringen av brukertype.",
        "deleteSensorTitle": "Slett sensor",
        "deleteSensorMessage": "Slette {{name}}? Dette fjerner den parede sensoren og dens lærte modell.",
        "editCodesTitle": "Rediger parede koder",
        "editCodesMessage": "Å endre parede koder kan ødelegge gjenkjenningen, ugyldiggjøre lært atferd og kan kreve en tilbakestilling av læringen.",
        "editCodesAcknowledge": "Jeg forstår at dette kan ødelegge gjenkjenningen",
        "fullReplaceTitle": "Import med full erstatning",
        "fullReplaceMessage": "Dette erstatter det gjeldende settet med sensorer med de importerte sensorene.",
        "replaceAll": "Erstatt alle",
        "replaceAllTyped": "REPLACE ALL",
        "currentSensors": "Gjeldende sensorer: {{count}}",
        "currentSensors_one": "Gjeldende sensorer: {{count}}",
        "incomingSensors": "Innkommende sensorer: {{count}}",
        "incomingSensors_one": "Innkommende sensorer: {{count}}",
        "replaceConflictsTitle": "Erstatt motstridende sensorer",
        "replaceConflictsMessage": "Dette kan overskrive eksisterende sensorer som deler overlappende signaturer med importen.",
        "applyImport": "Bruk import",
        "sensorId": "Sensor-ID: {{id}}",
        "type": "Type: {{type}}",
        "signature": "Signatur: {{signature}}",
        "currentSignature": "Gjeldende signatur: {{signature}}",
        "typeToContinue": "Skriv {{value}} for å fortsette",
        "lifecycleDone": "Livssyklushandlingen for RF-sensoren er fullført: {{action}}.",
        "lifecycleForget": "Glem undertrykkelse",
        "lifecycleIrreversibleMessage": "Denne handlingen kan ikke gjenopprette den forrige RF-konfigurasjonen automatisk.",
        "lifecyclePreviewFailed": "Forhåndsvisningen av RF Bridge-livssyklusen mislyktes",
        "lifecyclePurge": "Slett konfigurasjonen permanent",
        "lifecycleRestore": "Gjenopprett deaktivert",
        "lifecycleRestoreMessage": "Avledede RUBISE-poster opprettes på nytt uten utløsermyndighet.",
        "lifecycleTitle": "{{action}}: {{name}}"
      },
      "overview": {
        "systemSummary": "Systemsammendrag",
        "systemSummaryDescription": "Gjeldende RF Bridge-inventar og gjenkjenningsdekning.",
        "pairedSensors": "Parede sensorer",
        "manualOverrides": "Manuelle overstyringer",
        "sensorsWithWarnings": "Sensorer med advarsler",
        "pairingStatus": "Paringsstatus",
        "pairingStatusDescription": "Gjeldende paringstilstand og siste utfall.",
        "pairingIdle": "Paring inaktiv",
        "recentActivitySnapshot": "Øyeblikksbilde av nylig aktivitet",
        "recentActivityDescription": "Sist sette sensorer fra den siste oppdateringen.",
        "noRecentActivity": "Intet øyeblikksbilde av nylig aktivitet",
        "liveViewHint": "Bruk Sensorer > Direktevisning for å overvåke sensoraktivitet i sanntid.",
        "sensorHealth": "Sensorhelse / advarsler",
        "sensorHealthDescription": "Åpne advarselsgrupper og sensorer som må gjennomgås.",
        "diagnosticsHint": "Avanserte detaljer om avvik og læring finnes i Diagnostikk.",
        "quickActions": {
          "title": "Hurtighandlinger",
          "description": "Vanlige vedlikeholdshandlinger for RF Bridge.",
          "pair": {
            "title": "Par en sensor",
            "description": "Åpne paringsvinduet og lær en ny RF-sensor."
          },
          "sensors": {
            "title": "Gå gjennom sensorer",
            "description": "Søk i, inspiser og administrer parede RF-sensorer."
          },
          "importExport": {
            "title": "Sikkerhetskopi eller gjenoppretting",
            "description": "Eksporter parede RF-sensorer eller valider en importfil."
          },
          "diagnostics": {
            "title": "Diagnostikk",
            "description": "Gå gjennom advarsler og last ned diagnostikk for RF Bridge."
          }
        },
        "quickActionsDescription": "Vanlige vedlikeholdshandlinger for RF Bridge.",
        "remaining": "{{seconds}} s igjen",
        "status": {
          "title": "Status for RF Bridge",
          "description": "Gjeldende RF Bridge-inventar og gjenkjenningsdekning."
        },
        "runtime": "Kjøretid",
        "recentActivityCount": "Nylig aktivitet",
        "warnings": {
          "title": "Advarsler"
        },
        "recentActivity": {
          "title": "Øyeblikksbilde av nylig aktivitet",
          "description": "Sist sette sensorer fra den siste oppdateringen.",
          "emptyTitle": "Intet øyeblikksbilde av nylig aktivitet",
          "emptyDescription": "Bruk Sensorer > Direktevisning for å overvåke sensoraktivitet i sanntid."
        },
        "noWarnings": "Ingen sensoradvarsler for RF Bridge.",
        "warningGroups": {
          "mappingPending": "Åpen/lukket er ikke kjent ennå",
          "modeBlocked": "Modus blokkert",
          "suppressed": "Undertrykt",
          "needsReview": "Må gjennomgås",
          "noTriggerAnchor": "Ingen utløseranker",
          "anomaly": "Avvik",
          "override": "Overstyring",
          "sliceEmpty": "Tom del",
          "codeEvidence": "Kodebevis"
        }
      },
      "live": {
        "title": "Direkte sensoraktivitet",
        "description": "Sensortreff i sanntid mens denne skuffen er åpen.",
        "emptyTitle": "Ingen direkte sensoraktivitet ennå",
        "emptyDescription": "Utløs en sensor mens denne skuffen er åpen for å se aktivitet vises her."
      },
      "importExport": {
        "exportTitle": "Eksporter",
        "exportDescription": "Last ned de gjeldende parede sensorene eller et diagnostikkøyeblikksbilde.",
        "exportSensors": "Eksporter sensorer",
        "downloadDiagnostics": "Last ned diagnostikk",
        "importTitle": "Importer",
        "importDescription": "Velg en JSON-fil med sensorer og valider den før du bruker den.",
        "chooseJson": "Velg sensor-JSON",
        "validateImport": "Valider import",
        "previewTitle": "Forhåndsvis / bruk",
        "previewDescription": "Gå gjennom innkommende endringer og velg hvordan de skal brukes.",
        "safe": "Trygg",
        "duplicates": "Duplikater",
        "conflicts": "Konflikter",
        "addSafe": "Legg til trygge",
        "replaceConflicts": "Erstatt konflikter",
        "fullReplace": "Full erstatning",
        "fullReplaceWarning": "Full erstatning fjerner og erstatter eksisterende sensorer.",
        "applyImport": "Bruk import",
        "noPreviewTitle": "Ingen importforhåndsvisning ennå",
        "noPreviewDescription": "Velg en fil og valider den for å forhåndsvise endringene.",
        "table": {
          "nameId": "Navn / ID",
          "type": "Type",
          "action": "Handling",
          "reason": "Årsak"
        },
        "backup": {
          "title": "Sikkerhetskopi",
          "description": "Eksporter parede RF-sensorer eller last ned et diagnostikkøyeblikksbilde."
        },
        "restore": {
          "title": "Gjenopprett",
          "description": "Velg en JSON-fil med sensorer og valider den før du bruker endringene."
        },
        "noPreview": "Ingen importforhåndsvisning ennå."
      },
      "diagnostics": {
        "emptyTitle": "Ingen diagnostikk er lastet",
        "emptyDescription": "Bruk oppdater eller last ned for å laste det nyeste diagnostikkøyeblikksbildet.",
        "snapshotSummary": "Sammendrag av øyeblikksbilde",
        "snapshotDescription": "Totaler for Home Assistant-miljøet og RF Bridge-øyeblikksbildet.",
        "generated": "Generert",
        "haVersion": "HA-versjon",
        "python": "Python",
        "timeZone": "Tidssone",
        "totalSensors": "Sensorer totalt",
        "uniqueCodes": "Unike RF-koder",
        "dominantCodes": {
          "title": "Dominerende RF-koder"
        },
        "sensorSummary": "Sammendrag av sensordiagnostikk",
        "sensorSummaryDescription": "Parede sensorer med gjeldende advarselsgrupper.",
        "anomalies": "Avvik",
        "codeEvidence": "Kodebevis",
        "sliceEmpty": "Tom del",
        "downloadTitle": "Last ned / rå diagnostikk",
        "downloadDescription": "Last ned øyeblikksbildet eller inspiser rå diagnostikk-payload.",
        "downloadJson": "Last ned diagnostikk-JSON",
        "rawJson": "Rå diagnostikk-JSON",
        "snapshot": {
          "title": "Sammendrag av øyeblikksbilde"
        },
        "warnings": {
          "title": "Sensoradvarsler"
        },
        "dominantCodesDescription": "RF-kodene som oftest er observert i gjeldende diagnostikkøyeblikksbilde.",
        "noDominantCodes": "Ingen dominerende RF-koder i dette øyeblikksbildet.",
        "showingTopCodes": "Viser de viktigste RF-kodene.",
        "anomalyReview": {
          "title": "Gjennomgang av avvik",
          "description": "Gå gjennom RF-koder som ser ut til å høre til parede sensorer, men som ikke er pålitelige utløserkoder.",
          "empty": "Ingen uløste RF-avvik.",
          "unresolved": "Uløst",
          "associated": "Tilknyttet",
          "dismissed": "Avvist",
          "doesNotTrigger": "Utløser ikke alarm",
          "associateNonTriggering": "Knytt som ikke-utløsende",
          "dismiss": "Avvis",
          "restore": "Gjenopprett",
          "unassociate": "Fjern tilknytning",
          "markAsBattery": "Merk som batteri",
          "markAsTamper": "Merk som sabotasje",
          "autoEvidenceNote": "Automatiske bevis markerer bare mulige følge- eller statuskoder. En type sabotasje eller status må bekreftes manuelt eller med eksplisitte enhetsbevis. RF Bridge kan ikke oppdage lavt batteri.",
          "seenInLastActivations": "Sett i {{count}} av de siste {{total}} godkjente aktiveringene",
          "seenInLastActivations_one": "Sett i {{count}} av de siste {{total}} godkjente aktiveringene"
        }
      },
      "detail": {
        "selectTitle": "Velg en sensor",
        "selectDescription": "Velg en sensor fra listen for å inspisere den her.",
        "summary": "Sammendrag",
        "summaryDescription": "Administrer sensorens identitet og metadata for overstyring.",
        "name": "Navn",
        "nameHelp": "Visningsnavn som vises i panelet",
        "userTypeOverride": "Overstyring av brukertype",
        "userTypeOverrideHelp": "Valgfri manuell overstyring. La stå uangitt for å beholde utledet atferd.",
        "useInferredType": "Bruk utledet type",
        "sensorId": "Sensor-ID",
        "effectiveType": "Effektiv type",
        "userType": "Brukertype",
        "inherited": "Arvet",
        "inferredType": "Utledet type",
        "managedZone": "Administrert sone",
        "managedOrigin": "Administrert opprinnelse",
        "confidence": "Sikkerhet",
        "created": "Opprettet",
        "saveChanges": "Lagre endringer",
        "resetChanges": "Tilbakestill endringer",
        "alarmRouting": "Alarmruting",
        "alarmRoutingDescription": "Hvordan denne sensoren vurderes av alarmpipelinen akkurat nå.",
        "alarmState": "Alarmtilstand",
        "currentArmMode": "Gjeldende aktiveringsmodus",
        "triggerPathNow": "Utløserbane nå",
        "blockReason": "Blokkeringsårsak",
        "noTriggerContext": "Ingen aktiv utløserkontekst",
        "blocked": "Blokkert",
        "notBlocked": "Ikke blokkert",
        "recognition": "Gjenkjenning",
        "recognitionDescription": "Gjeldende utløsermyndighet og gjenkjenningshelse.",
        "recognitionMode": "Gjenkjenningsmodus",
        "triggerGate": "Utløserport",
        "totalAttempts": "Forsøk totalt",
        "recognizedBursts": "Gjenkjente utbrudd",
        "suppressionRatio": "Undertrykkelsesandel",
        "lastSuppressedReason": "Siste undertrykkelsesårsak",
        "triggerCapableCodes": "Koder som kan utløse",
        "triggerCapableHelp": "Koder som har lov til å utløse denne sensoren",
        "associatedOnlyCodes": "Koder som bare er tilknyttet",
        "associatedOnlyHelp": "Eide koder som ikke er første utløseranker",
        "stateLearning": "Tilstandslæring",
        "stateLearningDescription": "Dørtilstandsbøtter, semantikk og overgangsbevis.",
        "stateKind": "Tilstandstype",
        "learningStatus": "Læringsstatus",
        "semanticMapping": "Semantisk kartlegging",
        "mappingReady": "Kartlegging klar",
        "mappingSource": "Kilde for kartlegging",
        "transitions": "Overganger",
        "longIdleResolutions": "Løsninger etter lang inaktivitet",
        "bucketA": "Signal A",
        "bucketAHelp": "Gjeldende tilstandsbøtte A",
        "bucketB": "Signal B",
        "bucketBHelp": "Gjeldende tilstandsbøtte B",
        "seedBucketA": "Startbøtte A",
        "seedBucketAHelp": "Første paringsfrø for A-siden",
        "seedBucketB": "Startbøtte B",
        "seedBucketBHelp": "Første paringsfrø for B-siden",
        "noStateTitle": "Ingen vedvarende tilstandsmodell",
        "noStateDescription": "Denne sensoren eksponerer for øyeblikket ingen vedvarende tilstandsmodell.",
        "diagnosticsSummary": "Diagnostikksammendrag",
        "diagnosticsSummaryDescription": "Et enkelt sammendrag av dypere kjøretidssignaler. Fullstendige oversikter finnes i Diagnostikk.",
        "anomaliesDetected": "Oppdagede avvik",
        "recognitionSuppressions": "Gjenkjenningsundertrykkelser",
        "sliceEmptyCount": "Antall tomme deler",
        "advancedDiagnostics": "Avansert diagnostikk",
        "availableInDiagnostics": "Tilgjengelig i Diagnostikk",
        "viewDiagnostics": "Vis diagnostikk",
        "codes": "Koder",
        "codesDescription": "Skrivebeskyttede grupper for eierskap og utløserkoder.",
        "primarySignatureCodes": "Primære / signaturkoder",
        "primarySignatureHelp": "Primære eierskapsankre",
        "baseline": "Grunnlinje",
        "baselineHelp": "Eide grunnlinjekoder",
        "triggerCapable": "Kan utløse",
        "triggerCapableInitialHelp": "Første utløseranker",
        "secondaryAssociated": "Sekundære / tilknyttede",
        "secondaryAssociatedHelp": "Eide koder som ikke utløser",
        "editPairedCodes": "Rediger parede koder",
        "actionsDescription": "Trygge, sensitive og farlige vedlikeholdsoperasjoner.",
        "safe": "Trygg",
        "sensitive": "Sensitiv",
        "dangerous": "Farlig",
        "saveNameType": "Lagre navn/type",
        "resetLearning": "Tilbakestill læring",
        "resetLearningAndOverride": "Tilbakestill læring og fjern overstyring",
        "deleteSensor": "Slett sensor",
        "openClosedOverride": "Overstyring av åpen / lukket",
        "needsBothSides": "Krever først både A- og B-siden av døren",
        "mappingConfidence": "Sikkerhet {{confidence}} - {{reason}}",
        "unmapped": "ikke kartlagt",
        "swap": "Bytt",
        "automatic": "Automatisk",
        "lastSeen": "Sist sett",
        "primaryCodes": "Primærkoder",
        "secondaryCodes": "Sekundærkoder",
        "acceptedValues": "Godtatte verdier"
      },
      "codeList": {
        "none": "Ingen",
        "codes": "Koder",
        "copied": "{{title}} kopiert"
      },
      "signature": {
        "title": "Rediger parede koder",
        "warning": "Signaturendringer kan ødelegge gjenkjenningen, ugyldiggjøre lært atferd og kan kreve en tilbakestilling av læringen etterpå.",
        "currentSignature": "Gjeldende signatur",
        "currentBaseline": "Gjeldende grunnlinje",
        "currentTriggerCodes": "Gjeldende koder som kan utløse",
        "proposedSignature": "Foreslått signatur",
        "added": "Lagt til",
        "removed": "Fjernet",
        "validation": "Validering",
        "valid": "Signaturen ser gyldig ut",
        "invalid": "Signaturen kan ikke være tom",
        "likelyConflicts": "Sannsynlige konflikter",
        "exact": "nøyaktig",
        "overlap": "overlapp",
        "acknowledge": "Jeg forstår at dette kan ødelegge gjenkjenningen",
        "typeUpdate": "Skriv UPDATE for å fortsette",
        "saveCodes": "Lagre koder",
        "discardConfirm": "Forkaste ulagrede signaturendringer?"
      },
      "time": {
        "never": "Aldri",
        "none": "Ingen",
        "noRecentActivity": "Ingen nylig aktivitet",
        "justNow": "Akkurat nå",
        "secondsAgo": "{{count}} s siden",
        "secondsAgo_one": "{{count}} s siden",
        "minutesAgo": "{{count}} min siden",
        "minutesAgo_one": "{{count}} min siden",
        "hoursAgo": "{{count}} t siden",
        "hoursAgo_one": "{{count}} t siden"
      },
      "warnings": {
        "mappingPending": {
          "label": "Åpen/lukket er ikke kjent ennå",
          "description": "Denne sensoren må fortsatt gjennomgås før RUBISE helt kan klassifisere RF-aktiviteten.",
          "effect": "Sensoren kan være gjenkjent, men noe atferd er kanskje ikke pålitelig ennå.",
          "recommendedAction": "Åpne Sensorer og gå gjennom sensorkartleggingen."
        },
        "modeBlocked": {
          "label": "Modus blokkert",
          "description": "Denne sensoren har aktivitet som er blokkert for én eller flere alarmmoduser.",
          "effect": "Aktivitet kan bli ignorert i moduser der sensoren ikke har lov til å utløse.",
          "recommendedAction": "Gå gjennom sensorens modusinnstillinger og soneplasseringer."
        },
        "suppressed": {
          "label": "Undertrykt",
          "description": "Denne sensoren har aktivitet som for øyeblikket undertrykkes av sikkerhetsreglene i RF Bridge.",
          "effect": "Undertrykt aktivitet opphøyes ikke til en pålitelig utløser.",
          "recommendedAction": "Åpne Diagnostikk og gå gjennom nylig RF-aktivitet før du endrer atferd."
        },
        "needsReview": {
          "label": "Må gjennomgås",
          "description": "Denne sensoren har lært atferd eller metadata som bør kontrolleres.",
          "effect": "RUBISE kan fortsette å fungere, men sensoren er kanskje ikke optimalt klassifisert.",
          "recommendedAction": "Åpne Sensorer og bekreft sensortype, rom og utløseratferd."
        },
        "noTriggerAnchor": {
          "label": "Ingen utløseranker",
          "description": "RUBISE har ikke identifisert noen pålitelig RF-kode som kan utløse for denne sensoren.",
          "effect": "Sensoren kan kanskje ikke utløse alarmen før en pålitelig kode er lært.",
          "recommendedAction": "Utløs sensoren som vanlig eller par den på nytt slik at RUBISE kan lære riktig kode."
        },
        "common": {
          "whatItMeans": "Hva det betyr:",
          "effect": "Effekt:",
          "recommendedAction": "Hva du bør gjøre:"
        },
        "anomaly": {
          "label": "Avvik",
          "description": "Denne sensoren sender RF-koder som ikke samsvarer med den normale lærte atferden.",
          "effect": "Noen koder kan representere sabotasje, gjenoppretting, status eller enhetsspesifikke signaler.",
          "recommendedAction": "Gå gjennom Diagnostikk og avgjør om de ekstra kodene skal forbli bare tilknyttet eller opphøyes etter gjentatte bevis."
        },
        "override": {
          "label": "Overstyring",
          "description": "Denne sensoren har manuelle innstillinger som overstyrer lært atferd i RF Bridge.",
          "effect": "Manuelle valg har forrang over automatisk læring.",
          "recommendedAction": "Gå gjennom sensoren hvis overstyringen ikke lenger trengs."
        },
        "sliceEmpty": {
          "label": "Tom del",
          "description": "RUBISE kunne ikke utlede en nyttig aktiveringsdel fra nylig RF-aktivitet.",
          "effect": "Læring og diagnostikk kan ha mindre bevis for denne sensoren.",
          "recommendedAction": "Utløs sensoren på nytt og gå gjennom Diagnostikk hvis advarselen vedvarer."
        },
        "codeEvidence": {
          "label": "Kodebevis",
          "description": "Denne sensoren har RF-kodebevis som ennå ikke er sterke nok for automatisk opphøyelse.",
          "effect": "RUBISE holder koden forsiktig til gjentatt aktivitet bekrefter rollen.",
          "recommendedAction": "Bruk sensoren som vanlig og vurder om koden skal forbli bare tilknyttet."
        }
      },
      "status": {
        "idle": "Inaktiv",
        "success": "Vellykket",
        "failed": "Mislyktes",
        "duplicate": "Duplikat",
        "latestOutcome": "Siste paringsresultat",
        "warning": "Advarsel",
        "review": "Må gjennomgås",
        "confirm": "Bekreft"
      },
      "warningFilters": {
        "override": "Overstyring",
        "mapping_pending": "Åpen/lukket er ikke kjent ennå",
        "suppressed": "Undertrykt",
        "mode_blocked": "Modus blokkert",
        "unresolved": "Uløst",
        "no_trigger_anchor": "Ingen utløseranker",
        "anomaly": "Avvik",
        "needs_review": "Må gjennomgås",
        "slice_empty": "Tom del",
        "code_evidence": "Kodebevis"
      },
      "sort": {
        "name": "Navn",
        "activity": "Aktivitet",
        "type": "Type",
        "created": "Opprettet"
      },
      "sensors": {
        "description": "Søk i, filtrer og inspiser parede sensorer.",
        "searchPlaceholder": "Søk etter navn, ID eller koder",
        "type": "Type",
        "warning": "Advarsel",
        "sort": "Sorter",
        "liveViewOpen": "Direktevisning åpen",
        "resetFilters": "Tilbakestill filtre",
        "filtersActive": "Filtre aktive",
        "clearFilters": "Fjern filtre",
        "activeSearch": "Søk: {{value}}",
        "activeType": "Type: {{value}}",
        "activeWarning": "Advarsel: {{value}}",
        "noMatch": "Ingen sensorer samsvarer med gjeldende filtre",
        "noMatchDescription": "Prøv å fjerne søke- eller advarselsfiltrene.",
        "backToSensors": "Tilbake til sensorer",
        "empty": {
          "title": "Ingen parede RF-sensorer ennå",
          "description": "Start paring for å lære en ny RF-dør-, PIR-, fjernkontroll- eller ukjent sensor."
        },
        "details": {
          "triggerCapableCodes": "Koder som kan utløse",
          "triggerCapableDescription": "Koder som er pålitelige for å aktivere denne RF-sensoren.",
          "associatedCodes": "Tilknyttede koder som ikke utløser",
          "associatedDescription": "Koder knyttet til denne sensoren, som sabotasje, overvåking, status eller ukjente sekundære signaler. Disse utløser ikke alarmen.",
          "unresolvedAnomalies": "Uløste avvik",
          "noAssociatedCodes": "Ingen tilknyttede koder som ikke utløser.",
          "noUnresolvedAnomalies": "Ingen uløste avvik."
        },
        "lifecycleRemovedTitle": "Fjernede RF-sensorer",
        "lifecycleRemovedBody": "RF Bridge beholder disse postene slik at de kan gjenopprettes trygt. Gjenopprettede sensorer forblir deaktivert.",
        "lifecycleSuppressedTitle": "Undertrykte RF-signaturer",
        "lifecycleSuppressedBody": "Glem en undertrykt signatur for å la den samme RF-enheten pares på nytt."
      },
      "pairing": {
        "control": "Paringskontroll",
        "controlDescription": "Start et paringsvindu og overvåk tilstanden.",
        "window": "Paringsvindu",
        "windowHelp": "Standard er {{defaultSeconds}} s. Du kan velge et vindu per økt mellom {{minSeconds}} s og {{maxSeconds}} s.",
        "finalizing": "Fullfører – godtar sene utbrudd i {{seconds}} s",
        "active": "Paring aktiv – {{remaining}} s igjen av et vindu på {{window}} s",
        "notRunYet": "Ingen paring er kjørt ennå.",
        "manualAdd": "Legg til sensor manuelt",
        "manualAddDescription": "Reserveløsning kun for avansert bruk for å legge til en sensor direkte fra kjente koder.",
        "optionalDisplayName": "Valgfritt visningsnavn",
        "typeOverride": "Overstyring av type",
        "unknownUnset": "Ukjent / ikke angitt",
        "signatureCodes": "Signaturkoder",
        "signaturePlaceholder": "Én kode per linje, eller kommaseparert",
        "signatureHelp": "Legg bare til de eide signaturkodene. Sensor-ID genereres automatisk.",
        "result": "Paringsresultat",
        "resultDescription": "Siste paringsutfall og eide kodegrupper.",
        "diagnostics": "Paringsdiagnostikk",
        "diagnosticsDescription": "Sammendrag av vinnervalg og paringsprofil.",
        "summaryMode": "Modus",
        "summaryWinnerReject": "Vinner / avvist",
        "summaryCoverage": "Dekning",
        "summaryMargin": "Margin",
        "stateAnchorPrimaryCodes": "Primære tilstandsankerkoder",
        "familyAuxiliaryCodes": "Hjelpekoder for familie",
        "companionOnlyCodes": "Bare følgekoder",
        "rawPairingProfile": "Rå paringsprofil",
        "lastCreated": "Siste paring opprettet {{sensor}}",
        "lastDuplicate": "Siste paring samsvarte med en eksisterende sensor.",
        "lastFailed": "Siste paring mislyktes: {{reason}}",
        "pairedWithAuxiliary": "Paret med hjelpekoder",
        "pairedAsDoorFamilySensor": "Paret som dørfamiliesensor",
        "pairedAsSimpleSensor": "Paret som enkel sensor",
        "matchedExistingSensor": "Samsvarte med eksisterende sensor {{sensor}}",
        "failedGeneric": "Paringen mislyktes.",
        "openSensor": "Åpne sensor",
        "openExistingSensor": "Åpne eksisterende sensor",
        "pairAnother": "Par en til",
        "openDiagnostics": "Åpne diagnostikk",
        "title": "Par RF-sensor",
        "description": "Åpne et midlertidig læringsvindu og utløs én RF-sensor.",
        "disabled": "Paring er utilgjengelig mens RF Bridge er deaktivert.",
        "status": {
          "idle": "Inaktiv",
          "listening": "Lytter",
          "success": "Vellykket",
          "failed": "Mislyktes",
          "duplicate": "Duplikat"
        },
        "profile": {
          "title": "Hva parer du?",
          "auto": {
            "label": "Auto / Smart gjenkjenning",
            "description": "RUBISE analyserer RF-aktiviteten og velger automatisk den beste sensormodellen. Dette er standarden og fungerer godt for de fleste sensorer."
          },
          "doorContact": {
            "label": "Dør- / kontaktsensor",
            "description": "Bruk for åpen/lukket-sensorer som dører, vinduer, porter, skuffer eller kontaktsensorer. RUBISE krever bevis for begge tilstandene før den lagres som en pålitelig dørsensor."
          },
          "pirMotion": {
            "label": "PIR- / bevegelsessensor",
            "description": "Bruk for bevegelsessensorer. RUBISE forventer gjentatt aktivering i bevegelsesstil uten vedvarende åpen/lukket-tilstander."
          },
          "remoteOther": {
            "label": "Fjernkontroll / knapp / annet",
            "description": "Bruk for fjernkontroller, panikknapper, dørklokker, engangssensorer eller ukjente RF-enheter. RUBISE unngår å behandle dette som en dør-/kontaktsensor med mindre du senere gjennomgår den."
          }
        },
        "instructions": {
          "auto": "Bruk den eksisterende automatiske paringslogikken. Best når du er usikker eller når sensoren har uvanlig RF-atferd.",
          "doorContact": "For dør-/kontaktsensorer: gjennomfør 3 fulle åpne/lukke-sykluser under paring. Vent 2 til 3 sekunder mellom hver bevegelse slik at RUBISE tydelig kan skille tilstandene.\n\nEksempel:\nÅpne -> vent 2-3 s -> Lukk -> vent 2-3 s -> Åpne -> vent 2-3 s -> Lukk -> vent 2-3 s -> Åpne -> vent 2-3 s -> Lukk\n\nPar ikke en dørsensor med bare én bevegelse. RUBISE trenger begge tilstandene for å bruke den trygt som dør-/kontaktsensor.",
          "pirMotion": "Utløs bevegelsessensoren flere ganger under paring. Vent noen sekunder mellom utløsningene hvis sensoren har en ventetid.",
          "remoteOther": "Bruk dette for fjernkontroller, knapper, dørklokker, panikknapper eller RF-enheter som ikke representerer en vedvarende åpen/lukket-tilstand."
        },
        "lastNeedsReview": "Siste paring må gjennomgås: {{reason}}",
        "confirm": {
          "title": "Ny RF-sensor funnet",
          "detectedType": "Oppdaget type",
          "expectedProfile": "Forventet profil",
          "triggerCapableCodes": "Koder som kan utløse",
          "nonTriggeringCodes": "Bare tilknyttede / koder som ikke utløser",
          "stateMapping": "Kartlegging av åpen/lukket-tilstand",
          "warnings": "Advarsler"
        },
        "review": {
          "title": "Paringen må gjennomgås"
        },
        "validation": {
          "autoMode": "Auto-modus beholdt den eksisterende paringsatferden.",
          "guidedConfirmRequired": "Gå gjennom den oppdagede RF-sensoren før du lagrer den.",
          "doorTwoStateConfirmed": "Dør-/kontaktparing fant pålitelige bevis for begge tilstandene.",
          "pirStatelessTriggerConfirmed": "Paring i bevegelsesstil fant pålitelige utløserbevis.",
          "remoteStatelessTriggerConfirmed": "Paring av fjernkontroll/knapp fant pålitelige utløserbevis.",
          "doorMissingSecondState": "Dørparingen er ufullstendig. RUBISE oppdaget bare én pålitelig dørtilstand, så den ble ikke lagret som en pålitelig dør-/kontaktsensor.",
          "doorSemanticMappingAmbiguous": "Kartleggingen av dørtilstand er tvetydig. Bekreft åpen/lukket-sidene før du stoler på dette som en dør-/kontaktsensor.",
          "doorSecondSideOnlyAnomaly": "Den andre dørsiden dukket bare opp som avvik eller bevis som ikke utløser.",
          "doorNoTriggerAnchor": "Dørparingen fant ingen ankerkode som kan utløse.",
          "pirLooksTwoState": "Dette ligner mer på en dør-/kontaktsensor enn en PIR-bevegelsessensor.",
          "pirNoReliableTrigger": "PIR-paringen fant ingen pålitelig utløserkode.",
          "remoteLooksTwoState": "Dette ligner mer på en dør-/kontaktsensor enn en fjernkontroll-/knappeenhet.",
          "ownerConflict": "Paringen fant koder som ser ut til å tilhøre en annen sensor.",
          "duplicateSensor": "Paringen samsvarte med en eksisterende sensor.",
          "notEnoughEvidence": "Paringen samlet ikke nok pålitelige RF-bevis."
        },
        "actions": {
          "tryAgain": "Prøv å pare på nytt",
          "saveAsUnknown": "Lagre som ukjent sensor / sensor uten tilstand",
          "saveForReview": "Lagre bare for gjennomgang",
          "confirmSave": "Bekreft lagring",
          "saveAsPirAnyway": "Lagre som PIR likevel",
          "saveAsRemoteAnyway": "Lagre som fjernkontroll/knapp likevel"
        },
        "lastPendingConfirmation": "Siste paring er klar til å bekreftes: {{reason}}",
        "sharedCodesWarning": "Brukes også av en annen sensor: {{codes}}. Disse kodene utløser aldri denne sensoren.",
        "openSettings": "Åpne RF-innstillinger",
        "signalsHeard": "Signaler hørt: {{count}}",
        "failure": {
          "noSignal": "RUBISE hørte ikke noe signal. Kontroller at RF-modulen er på nett, flytt sensoren nærmere og prøv igjen.",
          "tooFew": "RUBISE hørte ikke nok tydelige signaler. Utløs sensoren 3 eller 4 ganger med noen sekunders mellomrom, og prøv igjen."
        },
        "doorNow": {
          "question": "Er døren åpen eller lukket akkurat nå?",
          "help": "Da vet RUBISE hvilket signal som betyr åpen, så det aldri ser ut som en åpning når døren lukkes.",
          "notSure": "Ikke sikker",
          "savedOpen": "Lagret: døren er åpen.",
          "savedClosed": "Lagret: døren er lukket."
        }
      },
      "actions": {
        "startPairing": "Start paring",
        "openSensors": "Åpne sensorer",
        "openImportExport": "Åpne import / eksport",
        "openDiagnostics": "Åpne diagnostikk",
        "openLiveView": "Åpne direktevisning",
        "openSystemSettings": "Åpne RF Bridge-innstillinger",
        "openDiagnosticsFiltered": "Åpne Diagnostikk",
        "openSensorsFiltered": "Åpne Sensorer",
        "openSensor": "Åpne sensor",
        "dismissAllAnomalies": "Avvis alle avvik",
        "openSettings": "Åpne innstillinger"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "Eksponer RF Bridge-sensorer som binary sensors",
          "description": "Opprett binary_sensor-entiteter i Home Assistant for integrerte RF Bridge-sensorer. Slå dette av hvis du bare vil at RUBISE skal administrere RF-sensorer internt.",
          "warningDuplicateAvoidance": "RF Bridge-sensorer administreres uansett i fanen RF Bridge. Deaktiver eksponering for å unngå dupliserte binary_sensor-rader i Home Assistant."
        },
        "title": "RF Bridge-innstillinger",
        "pairing": {
          "title": "Paring og oppbevaring",
          "description": "Juster læringsvinduet, sikkerhetsperioden for sene utbrudd og kapasiteten for diagnostikkutbrudd."
        },
        "runtime": {
          "title": "Kjøretid og eksterne integrasjoner",
          "description": "Styr integrert inntak, utsending av eksterne kompatibilitetshendelser og valgfrie Home Assistant-entiteter."
        },
        "status": {
          "description": "Skrivebeskyttet status for integrert kjøretid, utsending av eksterne kompatibilitetshendelser, parede sensorer og beholdte utbrudd.",
          "title": "Kjøretidsstatus"
        },
        "description": "Konfigurer integrert RF-inntak, utsending av eksterne kompatibilitetshendelser, paringsvinduer og beholdt diagnostikkapasitet."
      },
      "disabled": {
        "title": "RF Bridge er deaktivert",
        "description": "Lagrede RF-sensorer og diagnostikk forblir tilgjengelig. Paring og direkte inntak krever at den integrerte RF Bridge-kjøretiden aktiveres."
      },
      "codeKinds": {
        "batteryLow": "Lavt batteri",
        "tamper": "Sabotasje",
        "supervision": "Overvåking",
        "status": "Statuskode",
        "unknownSecondary": "Ukjent sekundærkode",
        "other": "Annen kode",
        "associated": "Tilknyttet kode",
        "trigger": "Utløserkode",
        "unknownCompanion": "Ukjent følgekode",
        "possibleCompanion": "Mulig følgekode",
        "possibleStatusCompanion": "Mulig status-/følgekode",
        "possibleBatteryStatusCompanion": "Mulig batteri-/statusfølger",
        "possibleTamperStatusCompanion": "Mulig sabotasje-/statusfølger"
      },
      "help": {
        "actions": {
          "openPairing": "Åpne Paring",
          "openSensors": "Åpne Sensorer",
          "openDiagnostics": "Åpne Diagnostikk",
          "openSystem": "Åpne Systeminnstillinger",
          "openImportExport": "Åpne Import / eksport"
        },
        "registry": {
          "services": "RF Bridge-tjenester",
          "sensorTypes": "Administrerte RF-sensortyper",
          "compatibilityEvents": "Valgfrie kompatibilitetshendelser",
          "anomalyActions": "Tilgjengelige handlinger for gjennomgang av avvik",
          "pairingProfiles": "Paringsprofiler som støttes av denne versjonen",
          "warningCategories": "Kategorier for diagnostikkadvarsler"
        },
        "sections": {
          "troubleshooting": {
            "title": "Feilsøking",
            "summary": "Finn feil ved å sjekke transport, eierskap, læring og policy i rekkefølge.",
            "points": {
              "1": "Ingen aktivitet: kontroller strøm til mottakeren, logger, frekvens, støtte for protokollen, antenne og inntakskonfigurasjon.",
              "2": "Paringen finner ingenting: gå nærmere, øk antall bevisste repetisjoner og reduser RF-trafikk i nærheten.",
              "3": "Duplikat avvist: finn den eksisterende eieren i stedet for å opprette en ny post.",
              "4": "Gjenkjent, men ingen alarm: kontroller utløsermyndighet, sensorens aktiverte tilstand, sone, modus og gjeldende alarmtilstand.",
              "5": "Feil åpen/lukket-tilstand: gjenta ren retningstesting og gå gjennom kartleggingsbeviset.",
              "6": "For mange avvik: kontroller mottakerstøy og plassering av maskinvaren før du klassifiserer koder manuelt."
            },
            "intro": "Start ved mottakeren og gå fremover gjennom pipelinen i stedet for å endre flere innstillinger samtidig."
          },
          "esphome": {
            "title": "Forhold til ESPHome",
            "points": {
              "1": "Bruk den dokumenterte RF-inntakstjenesten i RUBISE eller den støttede hendelsesbroen.",
              "2": "Hold hemmeligheter i ESPHome-/Home Assistant-konfigurasjonen, aldri i RF-diagnostikk eller eksporter.",
              "3": "Valider generert ESPHome-YAML før flashing, og test mottaket før du aktiverer alarmsoner."
            },
            "summary": "ESPHome kan transportere RF-observasjoner; RUBISE er fortsatt autoriteten for gjenkjenning.",
            "intro": "En ESPHome-mottaker kan eksponere innfanget data for Home Assistant og RUBISE uten å eie alarmbeslutninger."
          },
          "what": {
            "title": "Hva RF Bridge gjør",
            "summary": "Koble vanlige 433 MHz-sensorer til RUBISEs administrerte alarmpipeline.",
            "points": {
              "1": "Bruk den til kompatible dørkontakter, PIR-bevegelsessensorer, fjernkontroller og lignende enveis RF-enheter.",
              "2": "RF er ofte uautentisert og enveis. Behandle det som en alarminngang, ikke som bevis på identitet.",
              "3": "RF Bridge erstatter ikke brukere, soner, moduser, Sensorbehandler eller alarmens tilstandsmaskin."
            },
            "intro": "Den integrerte RF Bridge mottar radioobservasjoner, grupperer utbrudd, gjenkjenner parede enheter og sender ut normalisert sensoraktivitet."
          },
          "sensorManagement": {
            "title": "Administrere RF-sensorer",
            "points": {
              "1": "En paret RF-sensorpost lagrer metadata for gjenkjenning og læring.",
              "2": "En post i Sensorbehandler styrer navn, type, aktivert tilstand, sone og alarmatferd.",
              "3": "En valgfri binary_sensor i Home Assistant er en bekvemmelighetsprojeksjon, ikke RF-kilden til sannhet.",
              "4": "Å slette eller deaktivere ett lag betyr ikke at alle de andre lagene er fjernet."
            },
            "summary": "Kjenn forskjellen på parede RF-poster, administrerte sensorer og HA-entiteter.",
            "intro": "RF Bridge-registeret eier radioidentiteten; Sensorbehandler eier alarmkonfigurasjonen."
          },
          "edgeCases": {
            "title": "Viktige grensetilfeller",
            "points": {
              "1": "Én fysisk handling skaper ofte mange dupliserte rammer; undertrykkelse av utbrudd er forventet.",
              "2": "Batteri- eller overvåkingsrammer kan komme uten en brukerhandling.",
              "3": "En tapt lukkeramme kan la en projisert kontakttilstand bli utdatert til neste observasjon.",
              "4": "To enheter med overlappende identifikatorer må ikke tildeles motstridende eierskap.",
              "5": "Jamming, avspilling, interferens eller et utladet batteri kan hindre pålitelig mottak."
            },
            "intro": "Enkle RF-enheter har reelle begrensninger som konfigurasjon ikke helt kan fjerne.",
            "summary": "Planlegg for dupliserte rammer, batterimeldinger, interferens og enveis tilstandsusikkerhet."
          },
          "security": {
            "title": "Sikkerhet og personvern",
            "points": {
              "1": "Ikke bruk en RF-fjernkontroll eller sensor som eneste identitetsfaktor for sensitiv deaktiveringsautorisasjon.",
              "2": "Bruk PIN, brikke eller annen administrert legitimasjon gjennom RUBISEs vanlige autorisasjonspipeline.",
              "3": "Publiser aldri rå RF-koder, legitimasjon, PIN-koder eller husstandssignaturer i skjermbilder eller offentlige logger.",
              "4": "Begrens eksponeringen av kompatibilitetshendelser og beskytt tilgangen til Home Assistant, MQTT, ESPHome og nettverket.",
              "5": "Ha en testet sikkerhetskopi og gå gjennom uvanlig RF-aktivitet før du stoler på nye tilordninger."
            },
            "intro": "De fleste rimelige 433 MHz-sensorer gir ikke sterk autentisering eller konfidensialitet.",
            "summary": "Behandle RF som observerbar inndata som kan spilles av igjen, og hold sensitive bevis ute av rutinemessig brukergrensesnitt."
          },
          "frequency": {
            "title": "433 MHz-kompatibilitet",
            "summary": "Frekvensen alene garanterer ikke protokollkompatibilitet.",
            "points": {
              "1": "Bekreft enhetens frekvens og lokale radioforskrifter før du kjøper maskinvare.",
              "2": "Krypterte produkter, produkter med rullerende kode, toveis produkter eller proprietære produkter lar seg kanskje ikke lære.",
              "3": "Rekkevidden avhenger av antenner, vegger, interferens, batterier og plasseringen av mottakeren."
            },
            "intro": "En mottaker må støtte modulasjonen og protokollen som den fysiske sensoren produserer."
          },
          "zonesModes": {
            "title": "Soner og aktiverte moduser",
            "points": {
              "1": "Tilordne den administrerte sensoren til tiltenkt sone etter paring.",
              "2": "Ta med eller utelat den sonen i hver aktivert modus bevisst.",
              "3": "Bruk direkte aktivitet og en kontrollert aktiveringstest for å verifisere hele banen."
            },
            "summary": "Gjenkjenning skjer først; gjeldende alarmpolicy avgjør konsekvensen.",
            "intro": "En gyldig RF-aktivering kan med vilje blokkeres av sone- og modusoppsett."
          },
          "architecture": {
            "title": "Hvordan data når RUBISE",
            "intro": "RUBISE skiller radiotransport fra gjenkjenning og alarmautorisasjon.",
            "points": {
              "1": "En mottaker fanger opp en ramme, og en pålitelig integrasjon videresender en normalisert observasjon.",
              "2": "RF Bridge grupperer gjentatte rammer i utbrudd og kobler dem til en eid paret sensor.",
              "3": "En gjenkjent hendelse går inn i Sensorbehandler, der sone- og modusregler brukes.",
              "4": "Rå RF-rammer må ikke kalle alarmoverganger direkte eller omgå pipelinen for administrerte sensorer."
            },
            "summary": "Mottaker til ESPHome eller integrasjon, deretter gjenkjenning, Sensorbehandler og alarmlogikk."
          },
          "testing": {
            "title": "Sjekkliste for trygg testing",
            "points": {
              "1": "Hold alarmen deaktivert og bekreft at mottakeren ser den fysiske enheten.",
              "2": "Par én enhet og verifiser navn, type og eierskap av signaturen.",
              "3": "Bruk direkte aktivitet til å teste hver tiltenkte tilstand eller bevegelsesaktivering.",
              "4": "Bekreft at følge-/statustrafikk ikke er merket som i stand til å utløse.",
              "5": "Tilordne riktig sone og verifiser at den er med i den tiltenkte aktiverte modusen.",
              "6": "Kjør en kontrollert aktiveringstest med en autorisert deaktiveringsmetode klar."
            },
            "intro": "Et vellykket radioopptak alene er ikke en alarmtest fra ende til ende.",
            "summary": "Verifiser mottak, gjenkjenning, policy og alarmatferd ett lag om gangen."
          },
          "diagnostics": {
            "title": "Diagnostikk og advarsler",
            "points": {
              "1": "«Åpen/lukket er ikke kjent ennå» og ingen utløseranker tyder på ufullstendig læring.",
              "2": "Modus blokkert betyr at gjenkjenningen lyktes, men alarmpolicyen hindret en utløsning.",
              "3": "Undertrykt tyder vanligvis på duplikatutbrudd eller følgetrafikk som ikke utløser.",
              "4": "Må gjennomgås, avvik og kodebevis krever bevisst menneskelig tolkning.",
              "5": "Last ned diagnostikk for støtte, men behandle filen som sensitiv husstandsmetadata."
            },
            "summary": "Les bevis, undertrykkelse og policyblokkeringer uten å eksponere rå husstandssignaler.",
            "intro": "Diagnostikk forklarer gjenkjenningskvaliteten og hvorfor en observasjon ble eller ikke ble en aktivering."
          },
          "sensorBehavior": {
            "title": "Sensoratferd og læring",
            "points": {
              "1": "Primærkoder identifiserer aktiveringsbevis som er lært under bevisst paring.",
              "2": "Sekundærkoder kan representere batteri, sabotasje, overvåking, status eller ukjent følgetrafikk.",
              "3": "Læringen blir bedre med rene, gjentatte observasjoner fra virkeligheten.",
              "4": "Tilbakestill læringen bare når bevisene er utdaterte eller en bevisst maskinvareendring krever det."
            },
            "summary": "Gjentatte observasjoner skiller utløserbevis fra batteri-, sabotasje- og overvåkingstrafikk.",
            "intro": "Mange RF-sensorer sender flere relaterte koder; ikke hver eide kode skal aktivere alarmen."
          },
          "doorMapping": {
            "title": "Kartlegging av dør åpen og lukket",
            "summary": "Dørtilstand krever pålitelige retningsbevis.",
            "points": {
              "1": "Bruk bevisste åpne- og lukkesykluser under paring og unngå å flytte andre RF-enheter.",
              "2": "«Åpen/lukket er ikke kjent ennå» betyr at RUBISE kjenner igjen sensoren, men ikke vet hvilket signal som betyr åpen.",
              "3": "Ikke tving frem en tilstandskartlegging manuelt ut fra en enkelt observasjon.",
              "4": "Test begge overgangene i direkte aktivitet før du stoler på historikken for åpen/lukket."
            },
            "intro": "En paret kontakt kan gjenkjennes før RUBISE med sikkerhet vet hvilken observasjon som betyr åpen eller lukket."
          },
          "importExport": {
            "title": "Import, eksport og gjenoppretting",
            "summary": "Valider registerendringer før du bruker dem.",
            "points": {
              "1": "Eksporter før betydelig vedlikehold av RF-registeret.",
              "2": "Valider en import og gå gjennom trygge, dupliserte og motstridende signaturer.",
              "3": "Trygg tillegging er den konservative standarden; erstatt konflikter og full erstatning krever bevisst gjennomgang.",
              "4": "Importer erstatter ikke en kontrollert fysisk test etter gjenoppretting."
            },
            "intro": "Eksporter bevarer konfigurasjonen av parede sensorer for migrering og gjenoppretting; importer kan komme i konflikt med gjeldende eierskap."
          },
          "binarySensors": {
            "title": "Valgfrie binary sensors i Home Assistant",
            "points": {
              "1": "Disse entitetene speiler administrert RF-tilstand og er valgfrie.",
              "2": "Å slå dem av deaktiverer ikke RUBISEs interne RF-gjenkjenning.",
              "3": "Ikke mat den projiserte entiteten tilbake til RUBISE som en duplisert alarmkilde."
            },
            "intro": "RUBISE kan opprette binary_sensor-entiteter i HA for integrerte RF-sensorer.",
            "summary": "Eksponer gjenkjente tilstander for dashbord og automatiseringer uten å lage en ekstra alarmbane."
          },
          "triggerAuthority": {
            "title": "Eierskap kontra utløsermyndighet",
            "points": {
              "1": "Paring beviser at kodene tilhører én RF-sensorpost.",
              "2": "Koder som kan utløse er en smalere delmengde som støttes av aktiveringsbevis.",
              "3": "Følgekoder som ikke utløser kan oppdatere diagnostikken uten å sende ut en aktivering.",
              "4": "Sensorens aktiverte tilstand, soneinkludering, aktiveringsmodus, omgåelser og alarmtilstand gjelder fortsatt."
            },
            "summary": "En gjenkjent kode har ikke automatisk lov til å utløse.",
            "intro": "Tilknytning gir ikke utløsermyndighet. RUBISE krever eksplisitte lærte utløserbevis og den vanlige alarmpolicyen."
          },
          "compatibility": {
            "title": "Eksterne kompatibilitetshendelser",
            "summary": "Publiser validert integrert RF-aktivitet for automatiseringer og andre integrasjoner.",
            "points": {
              "1": "Aktiver utsending bare når en pålitelig automatisering eller integrasjon trenger den offentlige hendelseskontrakten.",
              "2": "Hendelsesnavnene forblir stabile: rf_bridge_burst, rf_bridge_frame, sensor, battery og paringsresultater.",
              "3": "Hver utsendt hendelse har markører for integrert opprinnelse og normaliserte felt.",
              "4": "Behandle RF-verdier og sensoridentifikatorer som privat husstandstelemetri."
            },
            "intro": "Eksterne kompatibilitetshendelser er valgfrie hendelser som bare sendes ut. RUBISE behandler aldri rf_bridge_*-hendelser som utløses eksternt som RF-inntak."
          },
          "advanced": {
            "title": "Avansert modus og tjenestereferanse",
            "points": {
              "1": "Bruk tjenester til kontrollert inntak, paring, eksport/import, oppstartsmelding og tilbakestilling av læring.",
              "2": "Tjenestekall validerer fortsatt payloads og går gjennom RF Bridge-behandleren.",
              "3": "Unngå å redigere signaturer manuelt med mindre du har fanget opp og verifisert den fysiske atferden."
            },
            "summary": "Bruk lavnivåverktøy bare når den vanlige veiledede arbeidsflyten ikke er tilstrekkelig.",
            "intro": "Avansert modus viser bevis og vedlikeholdskontroller; den løser ikke opp alarmens sikkerhetsregler."
          },
          "setup": {
            "points": {
              "1": "Koble til og valider mottakeren eller ESPHome-broen i Home Assistant.",
              "2": "Aktiver Integrert RF Bridge i Systeminnstillinger.",
              "3": "Velg om frittstående kompatibilitetshendelser skal brukes under migreringen.",
              "4": "Unngå å kjøre doble autoritative pipelines som tar inn den samme rammen to ganger.",
              "5": "Åpne Diagnostikk og bekreft at observasjoner kommer inn før du begynner å pare."
            },
            "summary": "Aktiver én autoritativ kjøretid og kontroller at RF-mottaket er rent.",
            "intro": "Start med maskinvaremottak, aktiver deretter den integrerte behandleren, og par alarmsensorer først etterpå.",
            "title": "Førstegangsoppsett"
          },
          "anomalies": {
            "points": {
              "1": "Knytt bare godt forståtte bevis for sabotasje, overvåking eller status.",
              "2": "Å avvise skjuler et gjennomgått avvik; det gjør ikke koden i stand til å utløse.",
              "3": "Fjern tilknytningen til en kode når senere bevis viser at den ikke hører til sensoren.",
              "4": "Gjenta kontrollert testing etter enhver endring av modellen."
            },
            "intro": "Avvik er observasjoner som ennå ikke passer trygt inn i den lærte modellen.",
            "summary": "Klassifiser eller avvis bevis uten å utilsiktet opphøye det til en alarmutløser.",
            "title": "Gjennomgang av avvik"
          },
          "pairing": {
            "points": {
              "1": "Dørkontakt: start lukket, start paring av dørkontakt, og åpne og lukk den deretter flere ganger.",
              "2": "PIR: la den falle til ro, start paring av PIR-bevegelse, og lag deretter flere adskilte bevegelsesaktiveringer.",
              "3": "Fjernkontroll: start paring av fjernkontroll / annet og trykk bare den tiltenkte knappen gjentatte ganger.",
              "4": "Gå gjennom primære utløserkoder og sekundære bevis/statusbevis før du bekrefter.",
              "5": "En duplikatsignatur avvises fordi én RF-identitet ikke trygt kan tilhøre to poster.",
              "6": "Hvis opptaket er støyfullt eller tvetydig, avbryt og gjenta i stedet for å tvinge frem en tilordning."
            },
            "summary": "Fang opp bevisste, gjentatte fysiske handlinger innenfor et avgrenset paringsvindu.",
            "intro": "Par én enhet om gangen i et rolig RF-miljø og bruk den samsvarende profilen.",
            "title": "Paringsveiledning"
          }
        },
        "backToOverview": "Tilbake til oversikten",
        "context": {
          "what": {
            "title": "Ny med RF Bridge?",
            "description": "Gå gjennom arkitekturen, førstegangsoppsettet og sikkerhetsgrensene før du parer."
          },
          "openGuide": "Åpne relatert veiledning",
          "diagnostics": {
            "title": "Gjør advarsler om til trygge handlinger",
            "description": "Bruk bevis og gjennomgang av avvik uten å opphøye usikre RF-koder."
          },
          "pairing": {
            "title": "Par med en bevisst testsekvens",
            "description": "Se sensorspesifikke paringstrinn, forventede opptak og håndtering av duplikater."
          },
          "sensorManagement": {
            "title": "Forstå eierskap og utløsermyndighet",
            "description": "Lær hvordan parede poster, administrerte sensorer, soner, moduser og valgfrie HA-entiteter skiller seg fra hverandre."
          },
          "importExport": {
            "title": "Ta sikkerhetskopi uten å importere utrygge konflikter",
            "description": "Se gjennom validering, sammenslåingsstrategier og hva en RF-eksport inneholder."
          },
          "settings": {
            "title": "Konfigurer den integrerte kjøretiden",
            "description": "Aktiver RF-behandling, kompatibilitetshendelser, Home Assistant-entiteter og oppbevaring av paring fra denne dedikerte innstillingsvisningen."
          }
        },
        "safetyTitle": "Sikkerhetsgrense",
        "snapshot": {
          "paired": "Parede RF-sensorer",
          "binarySensors": "Binære HA-sensorer",
          "runtime": "Integrert kjøretid",
          "bursts": "Lagrede diagnostikkutbrudd",
          "externalEvents": "Kompatibilitet for frittstående hendelser",
          "compatEvents": "Utsending av eldre hendelser"
        },
        "jumpLabel": "Gå til hjelpeseksjon for RF Bridge",
        "title": "Veiledning for oppsett og sikkerhet for RF Bridge",
        "snapshotTitle": "Øyeblikksbilde av gjeldende installasjon",
        "loadFailed": "Hjelpevisningen kunne ikke lastes.",
        "snapshotUnavailableHelp": "Veiledningen er fortsatt tilgjengelig. Metadata for kjøretid kunne ikke lastes, og ingen RF-atferd ble endret.",
        "snapshotDescription": "Personvernsikre antall og brytere fra det gjeldende RF Bridge-registeret. Rå RF-koder vises aldri her.",
        "failureIsolation": "Paring, gjenkjenning og alarmdrift i RF Bridge påvirkes ikke. Prøv veiledningen på nytt eller fortsett å bruke de andre fanene.",
        "description": "Lær hvordan 433 MHz-enheter når RUBISE, hvordan du parer sensorer trygt, tolker diagnostikk og tester uten å svekke alarmbeskyttelsen.",
        "safetySummary": "Rå RF-rammer må ikke omgå behandleren for paring og gjenkjenning i RF Bridge. Paring fastslår eierskap; vanlige kontroller i Sensorbehandler, soner, moduser og alarm avgjør fortsatt om en hendelse kan utløse.",
        "loading": "Laster RF Bridge-veiledningen...",
        "snapshotUnavailable": "Direkte RF Bridge-øyeblikksbilde er utilgjengelig",
        "eventsOutputOnly": "Disse hendelsene er kun utgående. RUBISE reagerer ikke på rf_bridge_*-hendelser som sendes av andre systemer.",
        "eventField": "Felt",
        "eventFieldType": "Type",
        "eventFieldRequired": "Påkrevd"
      },
      "errors": {
        "codeOwnedByOtherSensor": "Én av disse RF-kodene tilhører allerede en annen sensor, så den ble ikke lagret. Åpne den sensoren, eller par på nytt."
      }
    },
    "esphome": {
      "title": "ESPHome-behandler",
      "yamlBuilder": "YAML-bygger",
      "devices": "Administrerte enheter",
      "managedDevices": "Administrerte ESPHome-enheter",
      "discoveryResults": "Oppdagelsesresultater",
      "relay": "Relé",
      "stateChecker": "Tilstandskontroll",
      "alarmPanel": "Alarmpanel",
      "manager": {
        "intro": "Legg til ESPHome-enheter som allerede er koblet til Home Assistant, tilordne deres RUBISE Home Alarm-rolle og inspiser de rollespesifikke tjenestene som genereres for dem.",
        "discoveryHint": "Oppdagelse er valgfritt. Oppdagede enheter administreres aldri før du legger dem til.",
        "discovering": "Oppdager...",
        "discover": "Oppdag ESPHome",
        "reloadBridge": "Last inn broen på nytt",
        "addManually": "Legg til manuelt",
        "noManagedDevices": "Ingen administrerte ESPHome-enheter ennå. Bruk oppdagelse eller legg til en enhet manuelt.",
        "discoveryIntro": "ESPHome-enheter oppdages fra enhets-/entitetsregistrene i Home Assistant. Rolleutledningen er forsiktig; gå gjennom eller overstyr rollen før du lagrer.",
        "noDiscoveryResults": "Fant ingen ESPHome-enheter. Du kan fortsatt legge til en enhet manuelt med dens ESPHome-node-/tjenesteprefiks.",
        "availableEntities": "Tilgjengelige entiteter",
        "alreadyManaged": "Allerede administrert",
        "addDevice": "Legg til administrert ESPHome-enhet",
        "editDevice": "Rediger administrert ESPHome-enhet",
        "fingerprint": {
          "actions": {
            "diagnostics": "Diagnostikk",
            "refresh": "Oppdater status",
            "openBuilder": "Åpne firmwarebygger",
            "openStage2": "Åpne firmware for trinn 2",
            "reviewUnprotected": "Gå gjennom ubeskyttet modus"
          },
          "permission": {
            "enabled": "Aktivert",
            "disabled": "Deaktivert",
            "unknown": "Ikke verifisert"
          },
          "registration": {
            "ready": "Registrert",
            "unknown": "Ikke verifisert",
            "pending": "Registrering venter"
          },
          "labels": {
            "readinessReason": "Beredskap",
            "actionRegistration": "Nødvendige handlinger",
            "haPermission": "HA-handlingstillatelse",
            "lastManifest": "Siste firmwaremanifest"
          },
          "stage": "trinn {{stage}}",
          "grow": {
            "ready": "Initialisert",
            "unknown": "Ikke verifisert",
            "failed": "Initialisering mislyktes"
          },
          "methods": {
            "unknown": "Ikke rapportert",
            "enhanced_github": "Forbedret GitHub",
            "native_two_flash": "Innebygd to-flash",
            "unprotected_native": "Ubeskyttet innebygd",
            "enhanced_local_copy": "Forbedret lokal kopi"
          },
          "notObserved": "Ikke observert",
          "readiness": {
            "unknown": "Beredskap ukjent"
          },
          "refreshing": "Oppdaterer fingeravtrykkstatus…",
          "statusRefreshed": "Fingeravtrykkberedskapen er oppdatert.",
          "title": "Fingeravtrykksikkerhet og beredskap",
          "openingBuilder": "Åpner den koblede firmwaredefinisjonen…",
          "statusRefreshFailed": "Fingeravtrykkberedskapen kunne ikke oppdateres.",
          "builderUnavailable": "Ingen nøyaktig YAML-byggerdefinisjon er koblet til denne leseren.",
          "help": "ESPHome-behandleren eier firmware og fysisk modulsikkerhet. Legitimasjonsbehandleren eier brukerbindinger og registrering."
        },
        "modern": {
          "notLinked": "Ikke koblet",
          "relayTransport": {
            "healthy": "Frisk",
            "disconnected": "Frakoblet",
            "unknown": "Ingen probe observert",
            "transport_unconfirmed": "Transport ubekreftet",
            "application_error": "Alarmrute til Home Alarm utilgjengelig"
          },
          "groups": {
            "credential_reader": "Legitimasjonsleser",
            "relay": "Reléer",
            "alarm_panel": "Alarmpaneler",
            "other": "Andre enheter",
            "state_checker": "Tilstandskontroller"
          },
          "availability": {
            "online": "Online",
            "unavailable": "Utilgjengelig",
            "waiting": "Venter"
          },
          "actions": {
            "details": "Detaljer",
            "copy": "Kopier",
            "testReader": "Test leser",
            "more": "Flere handlinger",
            "toggle": "Aktiver eller deaktiver {{name}}"
          },
          "sections": {
            "removed": "Fjernede enheter",
            "suppressed": "Undertrykte oppdagelser"
          },
          "discovery": {
            "reachable": "Nåbar",
            "unknownRole": "Ukjent rolle",
            "prefixConflict": "Prefikskonflikt",
            "noLiveEntities": "Ingen aktive entiteter",
            "addressConflict": "HA-adressekonflikt",
            "resolveFirst": "Løs først i HA",
            "cleanupCandidate": "Kandidat for opprydding i HA",
            "identityChanged": "Nodeidentiteten er endret",
            "conflictHelp": "RUBISE kobler den ikke automatisk på nytt. Løs først den motstridende ESPHome-oppføringen i Home Assistant."
          },
          "drawer": {
            "overview": "Oversikt",
            "diagnostics": "Diagnostikk",
            "entities": "Entiteter",
            "services": "Tjenester",
            "navigation": "Enhetsdetaljer"
          },
          "labels": {
            "role": "Rolle",
            "state": "Tilstand",
            "origin": "Opprinnelse",
            "availability": "Tilgjengelighet",
            "entities": "Entiteter",
            "services": "Tjenester",
            "node": "ESPHome-node",
            "lastEvent": "Siste hendelse",
            "lastProbe": "Siste probe",
            "haDevice": "Home Assistant-enhet",
            "capabilities": "Funksjoner",
            "profile": "Rolleprofil",
            "probeResult": "Proberesultat",
            "readerChannel": "Leserkanal",
            "relayTransport": "Relétransport",
            "credentialClass": "Legitimasjonsklasse",
            "inputs": "Legitimasjonsinndata",
            "lastActivity": "Siste trygge aktivitet",
            "lastProbeSuccess": "Siste vellykkede probe",
            "bootAnnouncement": "Oppstartsmelding",
            "transport": "Transport via Native API",
            "synchronization": "Tilstandssynkronisering",
            "pendingReboot": "Årsak til ventende omstart",
            "recoveryLevel": "Gjenopprettingsnivå for tilbaketrekking"
          },
          "manual": "Manuell",
          "deviceCountOne": "1 enhet",
          "deviceCount": "{{count}} enheter",
          "deviceCount_one": "{{count}} enhet",
          "unknownNode": "Ukjent node",
          "outgoingServices": "Home Assistant til ESPHome",
          "navigation": "Visninger i ESPHome-behandler",
          "incomingServices": "ESPHome til Home Alarm",
          "health": {
            "online": "Koblet til Home Assistant.",
            "fingerprintReady": "Fingeravtrykkleseren er klar.",
            "disabled": "Enheten er deaktivert i RUBISE.",
            "waiting": "Venter på tilstanden til en koblet entitet.",
            "fingerprintAction": "Fingeravtrykksikkerheten krever oppmerksomhet.",
            "firmwareAction": "Fingeravtrykk-firmwaren krever oppmerksomhet.",
            "unavailable": "Ingen koblet entitet er tilgjengelig for øyeblikket."
          },
          "subtitle": "{{count}} administrerte enheter",
          "subtitle_one": "{{count}} administrert enhet",
          "copied": "Kopiert til utklippstavlen.",
          "sectionHelp": {
            "removed": "Ekskludert fra oppdagelse.",
            "discovered": "Kandidater funnet i Home Assistant.",
            "suppressed": "Automatisk ny oppdagelse er blokkert."
          },
          "entitySummary": "{{count}} koblede Home Assistant-entiteter",
          "entitySummary_one": "{{count}} koblet Home Assistant-entitet",
          "notObserved": "Ikke observert siden omstart",
          "noEntities": "Ingen Home Assistant-entiteter er koblet.",
          "serviceCount": "{{incoming}} innkommende · {{outgoing}} utgående",
          "copyFailed": "Kunne ikke kopiere til utklippstavlen.",
          "noOutgoingServices": "Ingen utgående tjenester for denne rollen.",
          "noIncomingServices": "Ingen innkommende tjenester for denne rollen.",
          "noFingerprint": "Denne leseren annonserer ikke fingeravtrykkfunksjon.",
          "noReaderDiagnostics": "Ingen leserspesifikk diagnostikk er tilgjengelig for denne enhetsrollen.",
          "bootAnnouncement": {
            "pending": "Venter",
            "received": "Mottatt"
          },
          "synchronization": {
            "pending": "Venter",
            "ready": "Klar",
            "unavailable": "Utilgjengelig",
            "unknown": "Ikke observert"
          },
          "transportHealthySyncUnavailable": "Transporten er frisk, men tilstandssynkronisering er utilgjengelig.",
          "form": {
            "role": "Rolle",
            "chooseRole": "Velg rolle",
            "deviceLabel": "Enhetsetikett",
            "haDeviceId": "HA-enhets-ID",
            "noBuilderLink": "Ingen byggerkobling",
            "bridgeBehavior": "Broatferd",
            "credentialReader": "Legitimasjonsleser",
            "entityIds": "Koblede entitets-ID-er",
            "suggestedRole": "Foreslått rolle: {{role}}.",
            "node": "ESPHome-node / tjenesteprefiks",
            "builderModule": "Koblet YAML-byggermodul",
            "deviceLabelHelp": "Vennlig navn som bare vises i Home Alarm.",
            "roleRequired": "Velg en rolle for den administrerte enheten før du lagrer.",
            "nodeHelp": "Brukes til å bygge tjenestenavn som node_alarm_state_update.",
            "roleHelp": "Styrer den genererte profilen for innkommende og utgående tjenester.",
            "haDeviceIdHelp": "Valgfri enhets-ID fra registeret. Oppdagelse fyller dette ut automatisk når den er tilgjengelig.",
            "entityIdsHelp": "Valgfrie kommaseparerte entiteter som brukes til kontekst og fremtidig funksjonsutledning.",
            "builderModuleHelp": "Bare et valgfritt forhold. YAML fra bygger og direkte enhetsadministrasjon forblir uavhengige.",
            "bridgeBehaviorHelp": "Innkommende ESPHome-tjenester for aktivering og deaktivering bruker den vanlige alarmbanen i Home Assistant med den oppgitte koden eller PIN-koden. De omgår aldri PIN- eller utestengelseskontroller."
          },
          "purge": {
            "title": "Fjern {{name}} permanent",
            "resetSecurity": "Tilbakestill modulsikkerhet",
            "keepSecurityHelp": "Uten denne tilbakestillingen forblir modulen låst. RUBISE beholder passordet, slik at modulen kan legges til igjen.",
            "deleteSlot": "Slett ett malspor",
            "deleteAll": "Slett alle fingeravtrykkmaler",
            "warning": "Slett denne ESPHome-konfigurasjonen permanent. Fingeravtrykklegitimasjon for denne inkarnasjonen tilbakekalles umiddelbart. Maskinvareopprydding kjøres nå når det er mulig, og forblir ventende for nøyaktig den pensjonerte enheten når den er offline."
          },
          "confirm": {
            "restore": "Gjenopprette {{name}}?",
            "rediscovery": "Tillate ny oppdagelse av {{name}}?",
            "remove": "Fjerne {{name}} fra ESPHome-behandleren? Dens RUBISE-tjenester og avledede legitimasjonsmyndighet tilbakekalles, men historikken beholdes og enheten kan gjenopprettes som deaktivert."
          },
          "feedback": {
            "reloaded": "ESPHome-broen er lastet inn på nytt.",
            "purged": "Administrert ESPHome-enhet er fjernet permanent.",
            "enabled": "Enheten er aktivert og broen er lastet inn på nytt.",
            "disabled": "Enheten er deaktivert og broen er lastet inn på nytt.",
            "rediscoveryAllowed": "Automatisk ny oppdagelse er tillatt igjen.",
            "saved": "Administrert ESPHome-enhet er lagret og broen er lastet inn på nytt.",
            "discoveryFound": "Oppdagelsen fant {{count}} kandidater for ESPHome-enheter.",
            "discoveryFound_one": "Oppdagelsen fant {{count}} kandidat for ESPHome-enhet.",
            "excluded": "Administrert ESPHome-enhet er ekskludert og broen er lastet inn på nytt.",
            "restored": "Administrert ESPHome-enhet er gjenopprettet i deaktivert tilstand.",
            "operationFailed": "Operasjonen i ESPHome-behandleren ble ikke fullført. Oppdater enhetsstatusen før du prøver på nytt.",
            "partialFailure": "Konfigurasjonen ble lagret, men en oppfølgingsoperasjon venter fortsatt eller mislyktes. Gå gjennom enhetsstatusen og prøv på nytt."
          }
        },
        "relay": {
          "labels": {
            "actionPermission": "HA-handlingstillatelse",
            "expectedFirmware": "Forventet firmware",
            "observedFirmware": "Observert firmware",
            "connection": "Løst tilkobling",
            "connectionEvidence": "Tilkoblingsbevis",
            "lastIngressResult": "Siste inntaksresultat",
            "actionRegistered": "RF-handling registrert",
            "lastIngress": "Siste godkjente RF-inntak",
            "ingressCounts": "RF-inntak mottatt / godkjent / avvist"
          },
          "actions": {
            "regenerateV3": "Generer ny firmware",
            "openBuilder": "Åpne relé-firmwarebygger"
          },
          "health": {
            "applicationError": "Rundturen via Native API fungerer, men den integrerte RF-ruten er utilgjengelig.",
            "firmwareUpdateRequired": "Firmwaren på denne enheten er for gammel for denne versjonen av RUBISE, så ingenting den sender, kommer fram."
          }
        }
      },
      "help": {
        "title": "Hjelp",
        "optional": "Valgfritt",
        "sensitive": "Sensitiv",
        "roles": {
          "alarm_panel": {
            "title": "Alarmpanel",
            "description": "En tastatur-/skjermenhet som mottar direkteoppdateringer om tilstand og policy og ber om intensjoner for aktivering, deaktivering, legitimasjon, paring og nød gjennom RUBISEs vanlige sikkerhetspipeline."
          },
          "title": "Administrerte roller",
          "state_checker": {
            "title": "Tilstandskontroll",
            "description": "En skjerm- eller LED-statusenhet som mottar oppdateringer om alarmtilstand, utløsning, sensorer, paring og SOS. Home Assistant forblir autoritativ."
          },
          "relay": {
            "title": "RF-mottakerbro",
            "description": "Mottar rå eller normalisert RF-sensoraktivitet og videresender den til RUBISE. Denne rollen er ikke en generisk fysisk sirene-, blits- eller utgangsrelékontroller."
          }
        },
        "copyExample": "Kopier eksempel",
        "builder": {
          "title": "YAML-bygger",
          "description": "YAML-byggeren lager en støttet startkonfigurasjon og tjenestekontrakt for et valgt kort, en valgt skjerm og en RUBISE-rolle.",
          "limit": "Det er ikke ESPHome Dashboard, kompilatoren eller flasheren. Valider den genererte YAML-en i din ESPHome-installasjon, hold hemmeligheter i ESPHome secrets, kompiler den og test den virkelige maskinvaren før du stoler på den.",
          "supportedRoles": "Støttede roller",
          "supportedBoards": "Støttede kortforhåndsinnstillinger",
          "generatorVersion": "Versjon av generatorkontrakten",
          "guideline": "Behandle generert YAML som et fungerende eksempel, ikke som den eneste støttede utformingen. Verdien i ESPHome-behandleren ligger i protokollene: rollebaserte tjenester over Native API, oppdagelse via tjenestesignatur, synkronisering av tilstand og policy, tilkoblingskontroller og RUBISEs kommandosikkerhet. Tilpasset eller håndskrevet YAML som implementerer de samme tjenestene støttes på samme måte."
        },
        "copySuccess": "Eksemplet er kopiert.",
        "direction": {
          "deviceToRubise": "Enhet til RUBISE",
          "rubiseToDevice": "RUBISE til enhet"
        },
        "manager": {
          "title": "Administrerte enheter",
          "description": "Administrerte enheter kobler en ESPHome-node som allerede er registrert i Home Assistant til en RUBISE-rolle. Rollen styrer hvilke nodespesifikke tjenester RUBISE registrerer og kaller.",
          "discovery": "Oppdagelse foreslår bare kandidater. Gå gjennom nodeprefikset og rollen før du legger til en enhet; rolleutledningen er med vilje forsiktig. Last broen inn på nytt etter at du har endret egendefinerte YAML-tjenester."
        },
        "troubleshooting": {
          "title": "Feilsøking",
          "item2": "Ingen tilstandsoppdateringer: send status_ping, bekreft at enheten er aktivert og online, og inspiser deretter ESPHome- og Home Assistant-loggene.",
          "item3": "Kommando avvist: les command_result; kontroller alarmtilstand, modustilgjengelighet, PIN-policy, tillatelser og utestengelse.",
          "item1": "Manglende tjenester: kontroller nodeprefikset, rollen, genererte API-tjenester, ny innlasting av broen og Home Assistant-handlingstillatelsen.",
          "item4": "RF-aktivitet ignorert: bekreft RF-mottakerrollen og send enten gyldige rå rammer eller en komplett normalisert sensorhendelse.",
          "item7": "Et hjelpeeksempel er utdatert: bruk den nøyaktige kjøretidslisten over tjenester som vises her, og rapporter skjemaversjonen sammen med trygg diagnostikk.",
          "item6": "Generert YAML valideres ikke lenger: sammenlign endringer i ESPHome-utgivelsen og generer på nytt, og kjør deretter ESPHome-validering og kompilering på nytt.",
          "item5": "Skjerm eller tastatur oppfører seg feil: sammenlign generert kort, skjerm, rotasjon, dimensjoner, pinner og innstillinger for berørings-/tastematrise med den virkelige maskinvaren."
        },
        "availableRoles": "Tilgjengelig for roller",
        "limitations": {
          "title": "Gjeldende begrensninger",
          "item1": "ESPHome-behandleren kompilerer, flasher, oppdaterer eller gjenoppretter ikke ESPHome-firmware.",
          "item3": "RF-mottakerrollen gir ingen generisk kontrakt for et fysisk relé for alarmutgang.",
          "item2": "Rolleoppdagelse og maskinvareutledning er forslag, ikke bevis på kabling eller funksjon.",
          "item4": "Egendefinert YAML og tredjepartskomponenter forblir administratorens ansvar og kan endre seg mellom ESPHome-utgivelser.",
          "item5": "At en tjeneste godtas bekrefter at RUBISE behandlet en forespørsel; det beviser ikke at en fysisk skjerm, summer, leser eller et relé handlet riktig.",
          "item6": "fingerprint_delete_all kan være deklarert av generert YAML for Alarmpanel som en lokal kompatibilitetskrok, men RUBISE kaller den for øyeblikket ikke via den administrerte kjøretidskontrakten."
        },
        "testing": {
          "title": "Trygg testarbeidsflyt",
          "step1": "Ha en fungerende gjenopprettingsvei og ta sikkerhetskopi av den utplasserte YAML-en.",
          "step4": "Bruk status_ping og inspiser den returnerte tilstanden før du tester kontroller.",
          "step2": "Valider og kompiler før du flasher; advarsler er ikke bevis på at maskinvaren fungerer.",
          "step3": "Bekreft Wi-Fi, Native API, kryptering, OTA og tidssynkronisering.",
          "step5": "Test én autorisert handling om gangen mens alarmen er deaktivert og ingen hendelse er aktiv.",
          "step6": "Verifiser command_result, Historikk, atferd ved PIN-utestengelse, atferd ved gjenoppkobling og fysiske innganger på den faktiske enheten."
        },
        "filterRole": "Filtrer tjenester etter rolle",
        "setup": {
          "title": "Komplett oppsettsveiledning",
          "step1": "Installer ESPHome og legg til ESPHome-integrasjonen i Home Assistant.",
          "step4": "Valider og kompiler YAML-en i din ESPHome-installasjon før du flasher enheten.",
          "step2": "Opprett en YAML-byggermodul, velg rolle og støttet maskinvare, og generer deretter YAML-en.",
          "step3": "Gå gjennom substitusjoner, pinner, skjermkabling, API-kryptering, OTA-autentisering og Wi-Fi-hemmeligheter.",
          "step7": "Last ESPHome-broen inn på nytt og bekreft at de forventede nodespesifikke tjenestene finnes i Utviklerverktøy i Home Assistant.",
          "step5": "Legg enheten til i Home Assistant og aktiver Tillat enheten å utføre Home Assistant-handlinger når den kaller RUBISE-tjenester.",
          "step6": "Åpne Administrerte enheter, oppdag eller legg til noden, verifiser tjenesteprefikset og tilordne den samsvarende rollen.",
          "step8": "Test først statussynkronisering, deretter kommandoer med alarmen deaktivert og en vanlig autorisert legitimasjon."
        },
        "serviceReference": {
          "title": "Komplett tjenestereferanse",
          "description": "Tjenester er avgrenset til ESPHome-noden. Erstatt <NODE> med det konfigurerte tjenesteprefikset. Tjenester fra enhet til RUBISE registreres av RUBISE; tjenester fra RUBISE til enhet må deklareres av enhetens YAML."
        },
        "filterDirection": "Filtrer tjenester etter retning",
        "pinPolicies": "PIN-policyer for eksterne plattformer",
        "copyError": "Eksemplet kunne ikke kopieres.",
        "custom": {
          "title": "Endre generert eller egendefinert YAML",
          "warning": "Generer på nytt til en egen fil og sammenlign endringene før du erstatter utplassert YAML. Valider og kompiler på nytt etter hver endring av ESPHome-versjon, kort, rammeverk, pinne, komponent eller tjenesteskjema.",
          "description": "Du oppfordres til å tilpasse generert YAML, eller skrive din egen, for andre kort, skjermer, tastaturer, oppsett eller ekstra sensorer. Hold nodeprefikset, tjenestenøklene, feltnavnene og felttypene i samsvar med denne kjøretidsreferansen: det er det RUBISE stoler på. Behold eller implementer på nytt den genererte logikken for gjenoppretting og fingeravtrykkbeskyttelse når du skriver den om."
        },
        "noFields": "Denne tjenesten har ingen payload-felt.",
        "sync": {
          "title": "Synkronisering av tilstand, policy og resultat",
          "authority": "Forespørsler om aktivering og deaktivering går inn i RUBISEs vanlige kommandobane. PIN-tillatelser, utestengelse, modustilgjengelighet, regler for utløst tilstand og den globale aktiveringstilstandsvakten håndheves før enheten mottar et kommandoresultat.",
          "description": "En statusping fra enheten ber RUBISE returnere gjeldende alarmtilstand og, for Alarmpaneler, gjeldende kommando-/PIN-policy. Oppdateringer til Tilstandskontroll og Alarmpanel bærer øyeblikksbilder fra backend i stedet for å lage en ekstra alarmtilstandsmaskin."
        },
        "contract": {
          "device_policy_sync": "Sender gjeldende PIN-krav og policy for eksterne plattformer til et Alarmpanel.",
          "state_sync": "Ber om et direkte tilstandsøyeblikksbilde fra backend; Alarmpaneler mottar også synkronisering av kommandopolicy.",
          "intent_pipeline": "Ruter intensjon fra tastatur, legitimasjon, paring, SOS eller tvang inn i den tilsvarende arbeidsflyten i RUBISE.",
          "sensor_pipeline": "Ruter gyldige rå RF-rammer eller normalisert sensoraktivitet gjennom riktig sensorpipeline i RUBISE.",
          "device_feedback": "Returnerer kommandoresultatet fra backend slik at enheten kan vise tilbakemelding om godtatt, avvist, utestengt eller feil.",
          "event_or_state_update": "Sender en hendelse eller et tilstandsøyeblikksbilde med autoritet fra backend til enheten. Leveringsfeil endrer ikke alarmtilstanden.",
          "pairing_event": "Publiserer et paringssignal for den konfigurerte paringsarbeidsflyten i RUBISE; den oppretter ikke direkte en alarmsensor.",
          "command_result": "Kjører den vanlige alarmkommandopipelinen i RUBISE og returnerer et strukturert kommandoresultat til den opprinnelige administrerte enheten når det støttes."
        },
        "unavailable": "ESPHome-hjelp er midlertidig utilgjengelig. Administrerte enheter og YAML-bygger forblir tilgjengelige.",
        "nativeApiNotice": "RUBISE ESPHome-moduler bruker Home Assistants innebygde ESPHome API. MQTT er ikke påkrevd for disse administrerte tjenestekontraktene.",
        "description": "Sett opp ESPHome-enheter for RUBISE, forstå hver administrerte rolle og bruk den komplette tjenestereferansen for Native API.",
        "acceptedValues": "Godtatte verdier",
        "openBuilder": "Åpne YAML-bygger",
        "required": "Påkrevd"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clock": "Clock / SCK",
          "clockHelp": "Påkrevd RC522 SPI-clock.",
          "mosiHelp": "Utgang fra kontrolleren til leseren.",
          "misoHelp": "Utgang fra leseren til kontrolleren.",
          "resetHelp": "Valgfritt. IRQ lar man vanligvis stå frakoblet.",
          "csHelp": "RC522-pinnen merket SDA er SPI chip select, ikke I²C SDA.",
          "cs": "Chip select / SDA",
          "reset": "Reset / RST"
        },
        "spi": {
          "title": "RC522 SPI-buss",
          "useBoardDefaults": "Bruk anbefalte SPI-pinner for dette kortet",
          "custom": "Egendefinert SPI-modus: Clock, MOSI og MISO må alle velges.",
          "resolved": "Hentet fra det valgte kortet: Clock {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "Dette egendefinerte kortet har ingen kjente SPI-standarder. Slå av kortstandarder og velg alle tre SPI-pinnene."
        },
        "enable": "Aktiver RC522 RFID/NFC-leser",
        "powerWarning": "Forsyn RC522 med kun 3,3 V. Å koble den til 5 V kan skade leseren.",
        "description": "RC522 krever en komplett SPI-buss. Clock, MOSI og MISO kommer som standard fra den valgte kortprofilen."
      },
      "gpioPlanner": {
        "planning": "Planlegger…",
        "auto": "Valgt automatisk",
        "removeButton": "Fjern knappen",
        "displayEnable": "Aktiver skjerm",
        "moveUp": "Flytt knappen opp",
        "hold3": "Hold 3–5 sekunder",
        "moveDown": "Flytt knappen ned",
        "risky": "Risikable pinner: {details}.",
        "custom": "Egendefinert tilordning",
        "hold5": "Hold 5–10 sekunder",
        "ledEnable": "Aktiver status-LED-er",
        "addButton": "Legg til fysisk knapp",
        "press": "Trykk (under 3 sekunder)",
        "hold10": "Hold 10 sekunder eller lenger",
        "shared": "{source}; delt {bus}-busslinje.",
        "unverified": "Ikke verifiserte kortpinner: {details}.",
        "applied": "En konfliktfri GPIO-plan ble brukt.",
        "extendedTitle": "Jeg bruker et kort med flere GPIO-er",
        "resolve": "Løs konflikter / bruk anbefalingene på nytt",
        "displayHelp": "Deaktiver dette for paneler med bare knapper, bare legitimasjon eller uten skjerm.",
        "ledHelp": "Deaktiver dette når panelet ikke har noen separat eller RGB-statusindikator.",
        "insufficient": "De valgte modulene trenger flere GPIO-er; gå gjennom de rapporterte tilordningene.",
        "buttonLimit": "Opptil åtte knapper. Hvert fullførte hold kjører nøyaktig én varighetshandling når knappen slippes.",
        "capacity": "Ingen sikker GPIO gjenstår for {roles}. Deaktiver en modul, reduser tastaturstørrelsen eller konfigurer et større kort nedenfor.",
        "extendedHelp": "Tillater manuell oppføring av GPIO0–GPIO99 utenfor den valgte klassiske ESP32-profilen. Det tillater ikke dupliserte kablinger utenfor bussen eller kjente elektrisk ugyldige tilordninger."
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "Kopiert",
          "copyYaml": "Kopier YAML",
          "copyKey": "Kopier nøkkel",
          "download": "Last ned",
          "title": "Generert YAML",
          "downloadStageOne": "Last ned Trinn 1",
          "downloadStageTwo": "Last ned Trinn 2",
          "copyStageOne": "Kopier YAML for Trinn 1",
          "copyStageTwo": "Kopier YAML for Trinn 2",
          "stageOneTitle": "Trinn 1: roter modulpassordet",
          "savedApiKey": "Lagret API-krypteringsnøkkel for denne YAML-en",
          "stageTwoTitle": "Trinn 2: koble til på nytt med det nye passordet",
          "stageTwoLocked": "Bekreft at Trinn 1 er fullført for å vise og aktivere Trinn 2.",
          "stageOneAck": "Jeg har flashet Trinn 1 og beholdt det genererte passordet tilgjengelig.",
          "savedApiKeyHelp": "Denne nøkkelen lagres sammen med denne bygger-modulen og gjenbrukes når YAML-en genereres på nytt.",
          "stageTwoHelp": "Flash denne filen som nummer to. Den bruker det samme genererte passordet og forsøker ikke en ny rotasjon.",
          "stageOneHelp": "Flash denne filen først. Den kobler til med det gjeldende passordet eller fabrikkpassordet og skriver det nye genererte passordet."
        },
        "localTo": "til",
        "consider": "Vurder:",
        "meta": {
          "noManualFiles": "Ingen manuelle filer",
          "oneFlash": "1 firmware-flash",
          "passwordBinding": "Passordbinding",
          "twoFlashes": "2 firmware-flasher",
          "stockEsphome": "Standard ESPHome-komponent",
          "manualCopy": "Manuell komponentkopi",
          "offlineCompile": "Offline etter lokal kopi",
          "noModuleIdentity": "Ingen kontroll av modulidentitet",
          "firstCompileInternet": "Internett for første kompilering",
          "enhanced": "Binding til passord og adresse"
        },
        "default": "Anbefalt standard",
        "title": "Sikkerhet for fingeravtrykkmodul",
        "methods": {
          "native": {
            "title": "Innebygd ESPHome-beskyttelse med to flasher",
            "risk": "Begge flashene er påkrevd. Hvis du mister det genererte passordet eller hopper over Trinn 2, kan modulen bli utilgjengelig.",
            "body": "Bruker standard ESPHome. Trinn 1 endrer modulpassordet; Trinn 2 kobler til på nytt med det samme passordet og fjerner instruksjonen om passordendring."
          },
          "unprotected": {
            "title": "Ubeskyttet innebygd kompatibilitetsmodus",
            "body": "Bruker standard sporbasert fingeravtrykkdrift med én flash og ingen ekstern komponent.",
            "risk": "Vellykket kommunikasjon identifiserer ikke den opprinnelige fysiske modulen. En kompatibel erstatning med samsvarende registrerte spor kan bli godtatt."
          },
          "github": {
            "title": "Forbedret beskyttelse fra fastlåst GitHub-utgivelse",
            "risk": "Den første kompileringen trenger tilgang til GitHub. Utgivelsen er festet og endres bare når du bevisst velger en nyere versjon.",
            "body": "Lim inn én YAML og flash én gang. ESPHome laster ned RUBISEs frittstående fingeravtrykkomponent fra en uforanderlig utgivelse. Etter tilkobling klargjør og verifiserer RUBISE et tilfeldig modulpassord og en adresse."
          },
          "local": {
            "title": "Forbedret beskyttelse fra en lokal komponentkopi",
            "risk": "Du må holde den lokale kopien komplett og oppdatere den manuelt når du velger en nyere komponentprotokoll.",
            "body": "Bruker den samme forbedrede komponenten uten avhengighet av nettbasert kompilering etter at du manuelt kopierer de fem komponentfilene til ESPHomes components-mappe."
          }
        },
        "localFiles": "Målmappen må inneholde nøyaktig:",
        "localIntro": "Kopier utgivelsen med bare komponenten, eller kopier",
        "nativeWarning": "Fullfør Trinn 1 før Trinn 2. Begge genererte filer deler ett passord. Oppbevar det trygt; RUBISE skriver det aldri ut i diagnostikk."
      },
      "builder": {
        "addModule": "Legg til modul/enhet",
        "addModuleHeading": "Legg til ESPHome-modul",
        "cancel": "Avbryt",
        "close": "Lukk",
        "configureRc522": "Konfigurer RC522",
        "copied": "Kopiert!",
        "copySecrets": "Kopier secrets.yaml",
        "currentGenerator": "Gjeldende generator",
        "definitionValid": "Definisjonen er gyldig",
        "definitionValidWarnings": "Definisjonen er gyldig med advarsler",
        "delete": "Slett",
        "deleteConfirm": "Slette {{name}}?",
        "downloadSecrets": "Last ned secrets.yaml",
        "duplicate": "Dupliser",
        "edit": "Rediger",
        "editModule": "Rediger ESPHome-modul",
        "empty": "Ingen maskinvaremoduler ennå. Legg til en Relé-, Tilstandskontroll-, Alarmpanel- eller Legitimasjonsleser-modul for å generere den første ESPHome-YAML-en.",
        "expandedHint": "Utvidet visning av gjeldende kablingsforhåndsvisning.",
        "generate": "Generer",
        "generatedSecrets": "Generert secrets.yaml",
        "generatedSecretsHelp": "Denne filen inneholder de rene verdiene for hemmelighetsnavnene som hoved-YAML-en refererer til. Legg disse oppføringene i ESPHomes secrets.yaml, eller flett dem inn i en eksisterende fil.",
        "intro": "Bygg YAML for Home Alarm-maskinvare fra lagrede moduldefinisjoner. Generering for Relé, Tilstandskontroll, Alarmpanel og Legitimasjonsleser deler denne byggerflyten.",
        "moduleDeleted": "Modulen er slettet.",
        "moduleLabel": "Moduletikett",
        "moduleLabelHelp": "Lagret bygger-navn som vises i dette panelet; det gir også standardverdier for vennlig navn, slug og hemmelighetsnavn.",
        "moduleType": "Modultype",
        "moduleTypeHelp": "Velg maskinvarerollen. Relé, Tilstandskontroll, Alarmpanel og Legitimasjonsleser bruker samme byggerflyt, men viser bare tilhørende kontroller.",
        "needsConfiguration": "Krever konfigurasjon",
        "noYamlUntilValid": "Ingen YAML vises før valideringen består. ESPHome-kompilering skjer fortsatt utenfor Home Assistant.",
        "notValidated": "Ikke validert",
        "save": "Lagre",
        "saving": "Lagrer…",
        "scaffold": "Skisse",
        "scaffoldOnly": "YAML-generering er foreløpig bare en skisse for denne typen i v1.",
        "toolbarHint": "Denne byggeren validerer konfigurasjonen og den genererte strukturen, men kompilerer ikke ESPHome inne i Home Assistant.",
        "validate": "Valider",
        "validationBlocked": "Definisjonsvalideringen blokkerte genereringen.",
        "validationPassed": "Definisjonsvalideringen besto. Validering og kompilering med ESPHome CLI er separate kontroller.",
        "validationWarnings": "Definisjonsvalideringen besto med advarsler. Validering og kompilering med ESPHome CLI er separate kontroller.",
        "wiringPreview": "Forhåndsvisning av kabling",
        "zoomTip": "Tips: nettleserzoom eller klypezoom fungerer godt her for å inspisere trange rutingdetaljer.",
        "guidelineTitle": "Generert YAML er et utgangspunkt",
        "guidelineNotice": "Den fungerer slik den er generert, men behandle den som en rettesnor og tilpass den til din egen maskinvare og dine behov. Den virkelige verdien ligger i protokollene i ESPHome-behandleren: den finner enhver ESPHome-enhet som beholder nodeprefikset og tjenestenavnene og feltene for sin rolle, holder den synkronisert med alarmen, kontrollerer tilkoblingen og sender kommandoene gjennom RUBISEs vanlige sikkerhetskontroller. Hjelp viser alle tjenester."
      },
      "ui": {
        "actionButtons": "Handlingsknapper",
        "activeBuzzer": "Aktiv summer",
        "activeBuzzerSounder": "Aktiv summer / piezo-varsler",
        "advanced": "Avansert",
        "advancedPathBoardsNotListed": "Avansert vei for kort som ikke er oppført ovenfor. Skriv inn den nøyaktige ESPHome-kort-ID-en.",
        "alarmPanelWiringGuide": "Koblingsveiledning for alarmpanelet",
        "alarmPanelWiringPreview": "Forhåndsvisning av koblingen for alarmpanelet",
        "allListedLevelsEmittedExactly": "Alle oppførte nivåer sendes ut nøyaktig slik de er valgt. NONE slår av firmware-loggene; DEBUG, VERBOSE og VERY_VERBOSE slår også på seriell UART-logging med 115200 baud.",
        "allowedControlledBenchSetupBut": "Tillatt for et kontrollert testoppsett, men sterkt frarådet, fordi alle i nærheten kan koble seg til reservetilgangspunktet så lenge det er aktivt.",
        "allowedControlledBenchSetupBut2": "Tillatt for et kontrollert testoppsett, men sterkt frarådet.",
        "alwaysRequirePinLocally": "Krev alltid PIN lokalt",
        "anyInputCapableGpioChoose": "En hvilken som helst GPIO som kan ta inn data, etter eget valg. Koble denne ESP32-pinnen til TX-kontakten på fingeravtrykksmodulen.",
        "anyOutputCapableGpioChoose": "En hvilken som helst GPIO som kan sende ut data, etter eget valg. Koble denne ESP32-pinnen til RX-kontakten på fingeravtrykksmodulen.",
        "apiEncryptionKeyCopied": "API-krypteringsnøkkelen er kopiert.",
        "apiEncryptionKeyGeneratedSave": "API-krypteringsnøkkelen er generert. Lagre modulen for å beholde den i denne YAML-filen.",
        "apiEncryptionKeyValue": "Verdi for API-krypteringsnøkkel",
        "apiSecretName": "Navn på API-hemmeligheten",
        "arduinoDefaultAlarmPanelCredential": "Arduino er standard for bygg av alarmpanel, legitimasjonsleser og statuskontroll, men du kan endre det hvis du må prøve et annet rammeverk.",
        "armingRepeatInterval": "Gjentakelsesintervall ved aktivering",
        "assignManagedSensor": "tildel en administrert sensor",
        "backendStillValidatesEveryCommand": "Backend validerer fortsatt hver kommando; dette valget styrer bare når det fysiske panelet ber om bekreftelse lokalt.",
        "backlightGpio": "GPIO for bakgrunnsbelysning",
        "base64Hint": "ESPHome forventer en base64-verdi generert fra 32 tilfeldige byte.",
        "beepDuringArmingCountdown": "Pip under nedtellingen ved aktivering",
        "beepDuringTrigger": "Pip ved utløsing",
        "beepSensorEvents": "Pip ved sensorhendelser",
        "beepStateChanges": "Pip ved statusendringer",
        "bindEachLed": "Tildel hver LED-utgang til en administrert RUBISE-sensor. Dette erstatter den eldre faste navngivningen {{first}}, {{second}} osv.",
        "blueLed": "Blå LED",
        "boardIdHint": "Velg ESPHome-kort-ID separat fra rammeverket. Releet bruker ESP-IDF som standard; alarmpanel, legitimasjonsleser og statuskontroll bruker Arduino.",
        "boardPreset": "Kortforhåndsvalg",
        "boardSpiDefaults": "Bruk kortets standardverdier for SPI",
        "builderGeneratesEsphomeMatrixKeypad": "Generatoren lager ESPHomes matrix_keypad pluss key_collector. Hvis et trykk på 2 gir 4, eller A gir *, er rad- og kolonnekoblingen byttet om.",
        "buzzerBeepDuration": "Varighet på summerpip",
        "buzzerSignalGpio": "GPIO for summersignal",
        "buzzerVoltage": "Summerspenning",
        "chooseHomeAlarmManagedSensor": "Velg den administrerte RUBISE-sensoren som skal tenne denne LED-en.",
        "clearGpios": "Tøm GPIO",
        "clockFormat": "Klokkeformat",
        "colorTag": "Fargeetikett",
        "columnsFirst": "kolonner først",
        "columnsFirst2": "Kolonner først",
        "commandFeedbackWakeDuration": "Våkentid etter en kommando",
        "commonAnodeShownFourthLed": "Felles anode vises bare som den fjerde LED-pinnen. Forsynings- og felleskobling føres bevisst ikke.",
        "commonCathodeShownFourthLed": "Felles katode vises bare som den fjerde LED-pinnen. Jord- og felleskobling føres bevisst ikke.",
        "compactDashboardLayoutEnabledLarger": "Den kompakte panelutformingen er aktiv for større sensorgrupper.",
        "connectPn532Sck": "Koble til SCK på PN532.",
        "connectorOrder": "Rekkefølge på kontaktene",
        "connectorOrderCurrently": "Gjeldende kontaktrekkefølge er {{order}}.",
        "connectorOrderPreviewNote": "Kontaktrekkefølge: {{order}} · Forhåndsvisningen bruker generatorens gjeldende GPIO-valg.",
        "connectorShort": "Kontakt: {{order}}",
        "controlsSmallClockShownGenerated": "Styrer den lille klokken på de genererte alarmpanelskjermene.",
        "copied": "Kopiert!",
        "copy": "Kopier",
        "copyFailedSelectTextCopy": "Kopieringen mislyktes. Merk teksten og kopier den manuelt.",
        "credentialOutput": "Utgang for legitimasjon",
        "credentials": "Legitimasjon",
        "currentlyDisabled": "for øyeblikket deaktivert",
        "customBoardHasNoKnown": "Dette egendefinerte kortet har ingen kjente standardverdier for SPI. Velg alle tre bussinnene.",
        "customSpiStored": "De egendefinerte SPI-bussinnene lagres i definisjonen til dette panelet.",
        "dedicatedPn532ChipSelectPin": "Dedikert chip select-pinne for PN532.",
        "defaultBackendBehaviorRequiresPin": "Som standard krever backend en PIN for å deaktivere, med mindre RUBISE er konfigurert annerledes.",
        "defaultOneBeepPerSecond": "Som standard høres ett pip per sekund mens panelet venter eller aktiverer.",
        "defaultPathLowCurrentActive": "Standardvei for aktive summere med lavt strømforbruk som kan drives direkte fra en 3,3 V GPIO.",
        "definitionValidationFoundIssues": "Valideringen av definisjonen fant problemer.",
        "definitionValidationPassed": "Valideringen av definisjonen var vellykket.",
        "deviceSlug": "Enhetens slug",
        "disabled": "deaktivert",
        "disabledBecauseSetupApOpen": "Deaktivert fordi oppsettstilgangspunktet er åpent.",
        "discreteLedCount": "Antall enkelt-LED",
        "display": "Skjerm",
        "displayBacklight": "Skjermens bakgrunnsbelysning",
        "displayDisabled": "Skjermen er deaktivert",
        "displayI2cAddress": "Skjermens I2C-adresse",
        "displayPreset": "Skjermforhåndsvalg",
        "displayReset": "Skjermtilbakestilling",
        "displayUpdateInterval": "Oppdateringsintervall for skjermen",
        "displayedHomeAssistantUsedFallback": "Vises i Home Assistant og brukes til navnet på reservetilgangspunktet for oppsett.",
        "displayedHomeAssistantUsedSetup": "Vises i Home Assistant og brukes til etiketten på oppsettstilgangspunktet.",
        "eachLedSlotBindsOne": "Hver LED-plass er knyttet til en administrert sensor. Flere LED kan lyse samtidig.",
        "editMs": "Rediger i ms",
        "editSeconds": "Rediger i sekunder",
        "effectiveMatrixMapping": "Faktisk matrisetilordning",
        "enableActiveBuzzerSounder": "Aktiver aktiv summer / piezo-varsler",
        "enableAs608GrowFingerprintReader": "Aktiver fingeravtrykkleser AS608 / Grow",
        "enableMatrixKeypad": "Aktiver matrisetastatur",
        "enablePhysicalActionButtons": "Aktiver fysiske handlingsknapper",
        "enablePn532NfcReaderSpi": "Aktiver NFC-leser PN532 (SPI)",
        "enabledDefaultPanelSoundsAlive": "Aktivert som standard slik at panelet høres når en alarm utløses.",
        "enabledLedChannels": "Aktiverte LED-kanaler",
        "enablesDetailedFingerprintComponentMessages": "Slår på utfyllende meldinger fra fingeravtrykkskomponenten når loggnivået er DEBUG eller mer detaljert. Det valgte loggnivået gjelder fortsatt, og GPIO1/GPIO3 forblir reservert når leseren bruker dem.",
        "encryptedApiKeyEsphome2026": "Kryptert med API-nøkkelen (ESPHome 2026.9 eller nyere)",
        "esp32ControllerOutputPn532Mosi": "Utgang fra ESP32-kontrolleren til MOSI på PN532.",
        "espIdfDefaultRelayBuilds": "ESP-IDF er standard for relébygg.",
        "espIdfDefaultsCanVery": "Standardverdiene i ESP-IDF kan være for korte for en OLED-kobling på grensen. Bruk 10 ms eller 13 ms når skjermen svarer med NACK eller gir tilfeldige feil.",
        "esphomeApiEncryptionExpectsBase64": "ESPHomes API-kryptering krever base64 generert fra nøyaktig 32 tilfeldige byte.",
        "esphomeDefault50khz": "ESPHome-standard (50 kHz)",
        "esphomeDeviceBuilderOlderThan": "Bruk dette bare hvis ESPHome Device Builder er eldre enn 2026.9 og ikke kjenner OTA-kryptering. Passordet autentiserer oppdateringer, men firmware sendes ukryptert, og ESPHome 2026.9+ advarer om at det sløser flash og RAM. En enhet som allerede kjører kryptert firmware trenger en installasjon fra en builder 2026.9+ i denne modusen (eller flashing via USB) før en eldre builder kan oppdatere den.",
        "esphomeFrameworkDefault": "ESPHome-/rammeverkstandard",
        "esphomeManagerCompatibility": "Kompatibilitet med ESPHome Manager",
        "esphomeNodeNameHaService": "ESPHome-nodens navn. HA-tjenestens prefiks bruker understreker i stedet for bindestreker.",
        "esphomeNodeNameKeepLowercase": "ESPHome-nodens navn. Skriv det med små bokstaver og bindestreker.",
        "esphomeNodeNameLowercaseLetters": "ESPHome-nodens navn. Bruk små bokstaver, tall og bindestreker.",
        "esphomeReportsDisplayCommunicationFailed": "Hvis ESPHome melder at kommunikasjonen med skjermen mislyktes, start med standardverdien eller 50 kHz, bekreft adressen i loggen fra I2C-skanningen, og kontroller deretter SDA/SCL-koblingen og pull-up-motstandene.",
        "esphomeSecretsYamlReferences": "Bruk ESPHomes secrets.yaml-referanser",
        "expandPreview": "Utvid forhåndsvisningen",
        "expandTimingLedBehaviorControls": "Utvid for å se kontrollene for LED-timing og -oppførsel. De er skjult som standard for å holde den vanligste koblingen ryddig.",
        "expandedViewDisplayBusPer": "Utvidet visning for skjermbussen og LED-utgangene per sensor.",
        "expandedViewEsp32RelayBoard": "Utvidet visning for ESP32-relékortet og koblingen av RF-mottakeren.",
        "expandedViewKeypadDisplayLeds": "Utvidet visning for tastatur, skjerm, LED, summer og føring av valgfrie moduler.",
        "fingerprintReader": "Fingeravtrykkleser",
        "fingerprintSensing": "Fingeravtrykkgjenkjenning",
        "fingerprintStartupDiagnostics": "Oppstartsdiagnostikk for fingeravtrykk",
        "fingerprintUartBaudRate": "UART-baudrate for fingeravtrykkleseren",
        "fingerprintWorkflow": "Fingeravtrykkflyten «{{action}}» er åpnet. Se over den genererte firmwaren før du installerer den.",
        "fingerprintWorkflowStage": "Fingeravtrykkflyten «{{action}}» er åpnet for trinn {{stage}}. Se over, last ned og installer det utheva firmware-trinnet.",
        "firmwareUpdatesApiEncryptionKey": "Firmware-oppdateringer bruker API-krypteringsnøkkelen, så overføringen er kryptert og et eget OTA-passord trengs ikke. Krever ESPHome Device Builder 2026.9 eller nyere. Hvis enheten fortsatt kjører firmware bygd med en ESPHome eldre enn 2026.9, sender ikke buildern en kryptert oppdatering til den: installer én gang i eldre modus fra en builder 2026.9+, og bytt deretter tilbake til vanlig modus.",
        "firstKeypadWiresInterpretedColumns": "De første tastaturtrådene leses som kolonner, resten som rader.",
        "firstKeypadWiresInterpretedRows": "De første tastaturtrådene leses som rader, resten som kolonner.",
        "followRubiseBackendPolicy": "Følg RUBISEs backend-policy",
        "framework": "Rammeverk",
        "friendlyDeviceName": "Visningsnavn for enheten",
        "future": "fremtidig",
        "generatedPanelServicesMatchAlarm": "De genererte paneltjenestene samsvarer med rollen alarm_panel: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update og de utgående kallene arm/disarm/keypad_intent. Alarmpaneler bruker Home Assistants ESPHome API-tjenester, ikke MQTT.",
        "generatedServicesMatchCredentialReader": "De genererte tjenestene samsvarer med rollen credential_reader: den kanoniske inngangen credential_scan pluss relaterte tjenester for leserens tilbakemelding, registrering, identifisering og status. Denne enheten viser aldri kommandoer for å aktivere eller deaktivere og autoriserer aldri legitimasjon lokalt.",
        "generationBlockedValidation": "Genereringen ble blokkert av valideringen.",
        "genericSensorType": "generell",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 er den anbefalte standarden for de vanlige ESP32-relébyggene. Pinner over GPIO39 vises for planlegging, men blokkeres av valideringen for ESP32.",
        "gpioAssignments": "GPIO-tildelinger",
        "gpioNumber": "GPIO-nummer",
        "greenLed": "Grønn LED",
        "ground3v3OtherCommonReturn": "Jord, 3V3 og andre felles returer utelates bevisst for å holde føringen lesbar.",
        "groundReturnShownPinoutRouted": "Jord/retur vises bare i pinneoppsettet. Forhåndsvisningen med føring tegner bare signalveien.",
        "howLongDisplayStaysAwake": "Hvor lenge skjermen forblir aktiv etter en statusendring eller en gjentilkobling.",
        "howLongEachSensorLed": "Hvor lenge hver sensor-LED forblir tent etter aktivitet.",
        "howLongPairingSuccessDuplicate": "Hvor lenge meldingene om vellykket, duplisert eller mislykket paring forblir synlige.",
        "howLongSensorActivityStays": "Hvor lenge sensoraktivitet forblir synlig på skjermen.",
        "howLongStartupScreenStays": "Hvor lenge oppstartsskjermen forblir synlig etter at strømmen er slått på.",
        "howLongStartupStatusLed": "Hvor lenge oppstartsstatus og LED-selvtest forblir aktive etter at strømmen er slått på.",
        "howManyPerSensorLeds": "Hvor mange LED per sensor dette panelet skal drive.",
        "i2cAddress": "I2C-adresse",
        "i2cBusSpeed": "I2C-busshastighet",
        "i2cDisplayHeader": "Overskrift for I2C-skjerm",
        "i2cTimeout": "I2C-tidsavbrudd",
        "inputFeedbackWakeDuration": "Våkentid etter en inndata",
        "integratedHomeAlarmRfBridge": "Innebygd RUBISE RF Bridge",
        "keep0DoNotWant": "La stå på 0 hvis heartbeat-trafikk ikke skal vekke panelskjermen.",
        "keypad": "Tastatur",
        "keypadConnectorStatus": "Kontaktrekkefølgen for tastaturet er satt til {{order}}. Faktiske rader: {{rows}}. Faktiske kolonner: {{columns}}.",
        "keypadDisabled": "Tastaturet er deaktivert",
        "keypadRecommendedDefaults": "Anbefalte standardverdier: A = Aktiver hjemme, B = Aktiver borte, C = Tøm inndata, D = Deaktiver. Tasten # kan bekrefte deaktivering, og tasten * kan tømme PIN-koden som er skrevet inn.",
        "keypadSize": "Tastaturstørrelse",
        "keypadTransposedHint": "Hvis tastene ser ut til å være byttet om, endre bryteren for kontaktrekkefølge ovenfor i stedet for å skrive om hver pinne for hånd.",
        "keypadWithSize": "{{size}}-tastatur",
        "label": "Etikett",
        "ledCommandDuration": "Varighet for LED ved kommando",
        "ledCommandFeedback": "LED ved kommandokvittering",
        "ledDuringPairing": "LED under paring",
        "ledHeartbeatDuration": "Varighet for LED-heartbeat",
        "ledHoldDuration": "LED-holdetid",
        "ledPairingResult": "LED ved paringsresultat",
        "ledSelfTestDuration": "Varighet for LED-selvtest",
        "ledSensorEventDuration": "Varighet for LED ved sensorhendelse",
        "ledSensorEvents": "LED ved sensorhendelser",
        "ledSlotCount": "Antall LED-plasser",
        "ledStartupSelfTest": "LED-selvtest ved oppstart",
        "ledStateHeartbeat": "LED ved status-heartbeat",
        "ledStateUpdates": "LED ved statusoppdateringer",
        "ledTriggeredAlarm": "LED ved utløst alarm",
        "ledType": "LED-type",
        "leds": "LED",
        "legacyOtaPasswordEsphomeDevice": "Gammelt OTA-passord (ESPHome Device Builder eldre enn 2026.9)",
        "lengthEachOffBeepPulse": "Varighet for hvert pip.",
        "loggerLevel": "Loggnivå",
        "lowCurrent33vActive": "Aktive 3,3 V-summere med lavt strømforbruk kan ofte drives direkte fra en ESP32-GPIO, men sjekk strømtrekket først.",
        "lowerValuesMakeKeypadPresses": "Lavere verdier får tastetrykk til å vises raskere på skjermen, til prisen av flere omtegninger.",
        "lowerValuesRedrawOledMore": "Lavere verdier tegner OLED-en om oftere og viser endringer tidligere.",
        "managedSensor": "Administrert sensor",
        "managedSensorLabelsComeHome": "Etikettene for administrerte sensorer kommer fra RUBISE. Forsyning og jord er utelatt for å holde signalveien lesbar.",
        "managedSensorLedMap": "LED-kart for administrerte sensorer",
        "manualBoardId": "Manuell kort-ID",
        "mapsOneGpioOutputOne": "Knytt en GPIO-utgang til en aktivitetsindikator for en administrert sensor.",
        "matrixColumns": "Kolonner: {{pins}}",
        "matrixRows": "Rader: {{pins}}",
        "milliseconds": "Millisekunder",
        "moduleDuplicated": "Modulen er duplisert.",
        "moduleSaved": "Modulen er lagret.",
        "mostGrowCompatibleReaders57600": "De fleste Grow-kompatible lesere bruker 57600. Endre det bare hvis leserens dokumentasjon oppgir en annen hastighet.",
        "mostSmallOleds0x3cTry": "De fleste små OLED bruker 0x3C; prøv 0x3D hvis panelet ikke svarer.",
        "mustLeast8CharactersUsed": "Må være minst 8 tegn hvis det brukes.",
        "n100khzStandardMode": "100 kHz – standardmodus",
        "n10khzConservativeOledDefault": "10 kHz – forsiktig verdi for OLED",
        "n10khzTroubleshootingLongWires": "10 kHz – feilsøking / lange ledninger",
        "n10msRecommendedEspIdfOled": "10 ms – anbefalt for feilsøking av OLED med ESP-IDF",
        "n13msEspIdfMaximum": "13 ms – ESP-IDF-maksimum",
        "n1Led": "1 LED",
        "n2Leds": "2 LED",
        "n33vActiveBuzzer": "Aktiv 3,3 V-summer",
        "n33vActiveBuzzerDirect": "Aktiv 3,3 V-summer · direkte GPIO mulig ved lav strøm",
        "n3Leds": "3 LED",
        "n3x3KeypadsCanCollectDigits": "3x3-tastaturer kan bare samle inn sifrene 1–9. Legg til handlingsknapper for kommandoene for å aktivere og deaktivere.",
        "n433MhzRfReceiver": "433 MHz RF-mottaker",
        "n50khzConservative": "50 kHz – forsiktig",
        "n50khzModerate": "50 kHz – moderat",
        "n50msArduinoStyleForgivingTimeout": "50 ms – romslig tidsavbrudd i Arduino-stil",
        "n5vActiveBuzzer": "Aktiv 5 V-summer",
        "n5vActiveBuzzerDriverTransistor": "Aktiv 5 V-summer · driver eller transistor kreves",
        "n5vActiveBuzzersShouldDriven": "Aktive 5 V-summere bør drives via en transistor eller et drivertrinn, ikke direkte fra ESP32-pinnen.",
        "noBoardSelected": "Ingen kort valgt",
        "noManagedSensorsAvailableYet": "Det er ingen administrerte sensorer tilgjengelig ennå. Legg dem først til i området Sensorer/Enheter, og kom deretter tilbake hit for å tildele dem til LED-plasser.",
        "noOutgoingServices": "ingen utgående tjenester",
        "noTagGeneric": "Ingen brikke / generell",
        "none": "ingen",
        "normalizedEsphome": "normalisert i ESPHome",
        "notUsed": "Ikke i bruk",
        "offDefaultBecauseStateChanges": "Av som standard, fordi statusendringer som oftest allerede er synlige på skjermen.",
        "offDefaultKeepNormalActivity": "Av som standard slik at normal aktivitet forblir stille.",
        "oledDisplay": "OLED-skjerm",
        "oneTwoThreeChannelsDepending": "Bruk én, to eller tre kanaler, avhengig av hvor mange LED-farger du faktisk har koblet til.",
        "openSectionTuneDisplayWording": "Åpne denne delen for å justere skjermtekstene ved oppstart, ved sensorhendelser, i alarmoverlegg og under paring.",
        "openSectionTuneTextPrinted": "Åpne denne delen for å justere teksten som vises på panelskjermen. Hver gruppe nedenfor styrer et ulikt øyeblikk i panelets opplevelse.",
        "openSetupApWithoutPassword": "Åpne oppsettstilgangspunktet uten passord",
        "optionalBacklightControlTftPresets": "Valgfri styring av bakgrunnsbelysningen for TFT-forhåndsvalgene.",
        "optionalConnectReaderPinExplicitly": "Valgfritt. Koble bare til en pinne på leseren som uttrykkelig er merket WAKEUP, TOUCH eller fingerregistrering; ellers lar du den stå tom.",
        "optionalModules": "Valgfrie moduler",
        "optionalOledsRequiredSomeTft": "Valgfritt for OLED; kreves av noen TFT-forhåndsvalg.",
        "optionalResetLineDisplaysExpose": "Valgfri tilbakestillingslinje for skjermer som har en.",
        "optionalTftBacklightControl": "Valgfri styring av TFT-bakgrunnsbelysningen.",
        "otaPasswordValue": "Verdi for OTA-passord",
        "otaSecretName": "Navn på OTA-hemmeligheten",
        "otaUpdateSecurity": "Sikkerhet for OTA-oppdateringer",
        "outputStaysConfiguredHoldTime": "Denne utgangen forblir aktiv i den innstilte holdetiden når den tilknyttede sensoren melder aktivitet.",
        "pairingResultWakeDuration": "Våkentid etter paringsresultatet",
        "pathDesignedActiveBuzzersBuilt": "Denne veien er ment for aktive summere med innebygd oscillator. ESP32 slår bare summeren på og av for å lage alarmpippene.",
        "pinMaxLength": "Maksimal PIN-lengde",
        "pinPolicyArming": "PIN-policy for aktivering",
        "pinPolicyDisarming": "PIN-policy for deaktivering",
        "pinoutPreview13Discrete": "Forhåndsvisning av pinneoppsett for 1–3 enkelt-LED",
        "pinsColumnsThenRows": "Pinne 1–{{count}} behandles som kolonner, deretter pinne {{start}}–{{end}} som rader.",
        "pinsColumnsThenRows_one": "Pinne 1–{{count}} behandles som kolonner, deretter pinne {{start}}–{{end}} som rader.",
        "pinsRowsThenColumns": "Pinne 1–{{count}} behandles som rader, deretter pinne {{start}}–{{end}} som kolonner.",
        "pinsRowsThenColumns_one": "Pinne 1–{{count}} behandles som rader, deretter pinne {{start}}–{{end}} som kolonner.",
        "pn532Cs": "PN532 CS",
        "pn532GndGround": "PN532 GND -> Jord",
        "pn532OutputEsp32ControllerInput": "PN532-utgang til ESP32-kontrollerens inngang.",
        "pn532SpiClock": "PN532 SPI-klokke",
        "pn532SpiWiring": "PN532 SPI-kobling",
        "pn532Vcc3v3VerifyBoard": "PN532 VCC -> 3V3 (sjekk kortet ditt)",
        "presetsLimitedVerifiedEsphomeDriver": "Forhåndsvalgene er begrenset til verifiserte driver-/busskombinasjoner i ESPHome, ikke til generelle handelsnavn.",
        "previewShowsCurrentDisplayBus": "Forhåndsvisningen viser den gjeldende koblingen av skjermbussen og kartet over LED-plasser som er knyttet til administrerte RUBISE-sensorer.",
        "previewShowsPhysicalReceiverWiring": "Forhåndsvisningen viser bare mottakerens fysiske kobling.",
        "quickVisualCheckBeforeSaving": "En rask visuell kontroll før du lagrer eller flasher. Viser den gjeldende pinneplanen, kontaktrekkefølgen og valgfrie moduler.",
        "rc522GndGround": "RC522 GND -> Jord",
        "rc522ResetNotConnected": "RC522 RESET -> Ikke tilkoblet",
        "rc522Vcc3v3": "RC522 VCC -> kun 3V3",
        "readsIso14443NfcTags": "Leser NFC-brikker etter ISO 14443-A og sender hver UID til RUBISEs legitimasjonsbehandler.",
        "recommendedAlternativeRc522Rc522Pn532": "Anbefalt alternativ til RC522. RC522 og PN532 utelukker hverandre i samme paneldefinisjon.",
        "recommendedDefaultGpio4DataCommon": "Anbefalt standard: bruk GPIO4 for DATA på de vanlige ESP32-relébyggene. Forhåndsvisningen følger generatorens gjeldende valg.",
        "recommendedGpios": "Bruk anbefalte GPIO",
        "recommendedGpiosMirrorKnownGood": "De anbefalte GPIO-ene speiler det utprøvde oppsettet fra den tidligere kontrolleren. Juster dem hvis koblingen din er annerledes.",
        "recommendedGpiosPreselectedWorkingBaseline": "De anbefalte GPIO-ene er forhåndsvalgt for et fungerende utgangspunkt. Endre hvilken som helst for å passe koblingen din.",
        "recommendedHomeAssistantAllowsAction": "Anbefalt. Når Home Assistant tillater en handling uten PIN, krev et trykk på # før sending for å unngå utilsiktet aktivering.",
        "redLed": "Rød LED",
        "relayConnectionCaption": "Forhåndsvisningen viser bare mottakerens fysiske tilkobling: DATA -> {{pin}}, pluss 3V3 og GND.",
        "relayManagerCompat": "Genererte relé-byger sendes via {{burst}}, noden melder seg med {{ping}}, og releet eksponerer {{outgoing}} for den behandlerstyrte synkroniseringen. Gjeldende rolleprofil for releet: innkommende {{incoming}}.",
        "relayV3SendsRawRf": "Releet sender rå RF-byger via den administrerte veien i den innebygde RF Bridge.",
        "relayV3WorkflowOpenedRegenerate": "Enhetens fil er åpen. Generer den på nytt, se over den og flash enheten selv.",
        "relayWiringGuide": "Koblingsveiledning for releet",
        "relayWiringPreview": "Forhåndsvisning av reléets kobling",
        "requireConfirmationPinFreeActions": "Krev bekreftelse for handlinger uten PIN",
        "resolvedSpiBus": "SPI-bussen er løst: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "RF-byge mottatt",
        "rfBurstTarget": "Mål for RF-bygen",
        "rfReceiverGpio": "GPIO for RF-mottaker",
        "routingLegend": "Tegnforklaring for føringen",
        "rowsFirst": "rader først",
        "rowsFirst2": "Rader først",
        "rubisePanelSetting": "Bruk RUBISE-panelets innstilling",
        "saveBeforeGenerating": "Lagre modulen før du genererer YAML slik at den ombyttede tilordningen blir eksportert.",
        "savedModuleUsedOptionalSecrets": "Lagres med denne modulen og brukes i den valgfrie forhåndsvisningen av secrets.yaml.",
        "savedModuleWrittenDirectlyMain": "Lagres med denne modulen og skrives direkte inn i hoved-YAML.",
        "screenText": "Tekst på skjermen",
        "seconds": "Sekunder",
        "secretsModeExplainer": "Modusen secrets.yaml holder enhetens hoved-YAML ren og viser til navn som er lagret i ESPHomes secrets.yaml. Vanlig modus skriver de faktiske verdiene for nøkler og passord rett inn i den genererte YAML-filen.",
        "secretsModeKeepsMainYaml": "Hemmelighetsmodusen holder hoved-YAML ren og kan generere en tilsvarende forhåndsvisning av secrets.yaml. Vanlig modus skriver de sensitive verdiene rett inn i enhetens YAML.",
        "secretsYamlKeyFallbackProvisioning": "Nøkkelen i secrets.yaml for passordet til reservetilgangspunktet for oppsett. ESPHome-/WPA-passord må være minst 8 tegn.",
        "secretsYamlKeyUsedEsphome": "Nøkkelen i secrets.yaml som ESPHome bruker til API-kryptering.",
        "secretsYamlKeyUsedLegacy": "Nøkkelen i secrets.yaml som brukes til det gamle OTA-passordet i ESPHome.",
        "selectGpio": "Velg GPIO",
        "selectManagedSensor": "Velg administrert sensor",
        "sendWithoutPin": "Send uten PIN",
        "sensorEventRepeatInterval": "Gjentakelsesintervall for sensorhendelser",
        "sensorEventWakeDuration": "Våkentid per sensorhendelse",
        "sensorLeds": "Sensor-LED",
        "sensorOfType": "Sensor av typen {{type}}",
        "sensorWakeDuration": "Våkentid per sensor",
        "sentUpstreamHomeAlarm": "sendt til RUBISE",
        "setHardwareSwitchesJumpersSpi": "Sett maskinvarebrytere/jumpere i SPI-modus før du slår på strømmen",
        "setPn532BoardSwitchesJumpers": "Sett bryterne eller jumperne på PN532-kortet i SPI-modus før du slår på strømmen. Følg spenningskravene som er trykt på akkurat din modul.",
        "setupApPasswordValue": "Verdi for passordet til oppsettstilgangspunktet",
        "setupApSecretName": "Navn på hemmeligheten til oppsettstilgangspunktet",
        "setupApSecurity": "Sikkerhet for oppsettstilgangspunktet",
        "shownHomeAssistantUsedSetup": "Vises i Home Assistant og brukes til navnet på oppsettstilgangspunktet.",
        "showsTimeAlarmStateMost": "Viser klokkeslett, alarmstatus og den siste aktiviteten til en administrert sensor.",
        "signalFlow": "Signalflyt",
        "singleColumnLayoutShownSmaller": "Utformingen med én kolonne vises for mindre sensorgrupper.",
        "singleLedsShownStandardTwo": "Enkelt-LED vises som vanlige komponenter med to pinner. Forsynings- og felles returer vises bare i pinneoppsettet og føres ikke.",
        "spiDisplayHeader": "Overskrift for SPI-skjerm",
        "startupMessageDuration": "Varighet på oppstartsmeldingen",
        "startupScreenDuration": "Varighet på oppstartsskjermen",
        "stateChangeRepeatInterval": "Gjentakelsesintervall for statusendringer",
        "stateCheckerCaption": "Statuskontrollen knytter hver LED-plass til en administrert RUBISE-sensor, slik at panelet på enheten speiler sensorbehandlerens faktiske ID-er i stedet for faste navn.",
        "stateCheckerReusesVerifiedDisplay": "Statuskontrollen gjenbruker alarmpanelets liste over verifiserte skjermforhåndsvalg, men her genereres bare skjerm- og utgangsfunksjonene.",
        "stateCheckerUsesManagedSensor": "Statuskontrollen bruker ID-ene til administrerte RUBISE-sensorer. Tildel sensorene i denne generatoren i stedet for å låse sensor_1, sensor_2 osv.",
        "stateCheckerWiringGuide": "Koblingsveiledning for statuskontrollen",
        "stateCheckerWiringPreview": "Forhåndsvisning av statuskontrollens kobling",
        "stateHeartbeatWakeDuration": "Våkentid per status-heartbeat",
        "stateUpdateWakeDuration": "Våkentid per statusoppdatering",
        "stateWakeDuration": "Våkentid per status",
        "switchBetweenSecondsMillisecondsEditing": "Bytt mellom sekunder og millisekunder mens du redigerer tidene for skjerm og LED.",
        "taggedBlue": "Merket blå",
        "taggedGreen": "Merket grønn",
        "taggedRed": "Merket rød",
        "theseLabelsFeedStraightGenerated": "Disse etikettene mater direkte den genererte skjerm-lambdaen, slik at du kan endre paneltekstene uten å redigere YAML for hånd etter eksporten.",
        "theseLabelsFeedStraightGenerated2": "Disse etikettene mater direkte den genererte skjerm-lambdaen for statuskontrollen, slik at du kan tilpasse paneltekstene uten å redigere YAML for hånd etter eksporten.",
        "timingEditorUnits": "Enheter i tidsredigeringen",
        "timingValuesStoredMillisecondsCan": "Tider lagres i millisekunder. Her kan du redigere dem i sekunder eller i rå millisekunder.",
        "timingsOptionalDisplayWordingState": "Valgfrie tider og skjermtekster for statuskontrollens panel.",
        "transistorDriverStage5vActive": "Bruk en transistor eller et drivertrinn for aktive 5 V-summere. Generatoren beholder samme GPIO-logikk, men maskinvarevegen må være bufret.",
        "triggerRepeatInterval": "Gjentakelsesintervall ved utløsing",
        "triggeredWakeDuration": "Våkentid per utløsing",
        "uartLinesCrossEsp32Tx": "UART-linjene krysses: ESP32 TX → leserens RX og leserens TX → ESP32 RX. Bruk felles jord og den spenningen den nøyaktige lesermodellen krever.",
        "unassigned": "Ikke tildelt",
        "upThreeSeparateSingleColor": "Bruk opptil tre uavhengige énfargede LED. Hvis du merker dem rød, grønn og blå, oppfører de seg som en diskret RGB-indikator.",
        "usedGenerateOptionalSecretsYaml": "Brukes til å generere den valgfrie forhåndsvisningen av secrets.yaml. Må være minst 8 tegn hvis det oppgis.",
        "usedGenerateOptionalSecretsYaml2": "Brukes til å generere den valgfrie forhåndsvisningen av secrets.yaml.",
        "usedOledDisplayBus": "Brukes til bussen for OLED-skjermen.",
        "useful3x3KeypadsPanelsDedicated": "Nyttig for 3x3-tastaturer eller paneler med egne knapper for Hjemme/Borte/Deaktiver.",
        "usesEsphomeFingerprintGrowOver": "Bruker ESPHomes fingerprint_grow over UART. Registrering og autentisering håndteres sentralt av legitimasjonsbehandleren.",
        "vcc3v3GndGroundIrq": "VCC: kun 3V3 · GND: Jord · IRQ: Ikke tilkoblet",
        "visualGuideDisplayBusSensor": "Visuell veiledning for skjermbussen og sensor-LED-utgangene som for øyeblikket er tildelt i generatoren.",
        "visualGuideEsp32RelayBoard": "Visuell veiledning for ESP32-relékortet og koblingen av RF-mottakeren.",
        "wakeDisplayShowState": "Vekk skjermen / vis status",
        "wiringBoardPins": "Ben på kortet ditt",
        "wiringBoardPinsHelp": "Tell benene langs begge kantene av kortet, og velg samme antall her.",
        "wiringBuiltInScreen": "Innebygd i kortet, ingenting å koble til.",
        "wiringChoiceCaution": "{{net}}, brukes også av ESP32 selv",
        "wiringChoiceSwap": "{{net}}, bytt med {{pin}}",
        "wiringChoosePin": "Velg et ben",
        "wiringClear": "Fjern avhukinger",
        "wiringFit": "Tilpass til vinduet",
        "wiringFixAll": "Rett alle",
        "wiringFixMove": "Flytt til {{pins}}",
        "wiringFixScreen": "Bruk disse benene",
        "wiringFixUse": "Bruk {{pins}}",
        "wiringGenericBoard": "RUBISE vet ikke hvor benene sitter på dette kortet, og viser derfor bare de som er i bruk. Gå etter navnene som er trykt på kortet.",
        "wiringIntro": "Pek på en ledning, et ben eller en del for å følge koblingen. Huk av hver kobling når den er gjort.",
        "wiringIssueBoot": "ESP32 sjekker også disse benene ved oppstart: {{pins}}. Hvis kortet ikke starter når alt er tilkoblet, kan du flytte en av dem til et annet ben.",
        "wiringIssueBuiltIn": "Skjermen på dette kortet er koblet til faste ben, så innstillingene må stemme: {{pins}}.",
        "wiringIssueConflict": "{{pin}} brukes mer enn én gang: {{parts}}.",
        "wiringIssueConsole": "USB-tilkoblingen bruker også disse benene: {{pins}}. Opplasting via USB kan mislykkes mens noe er koblet til dem.",
        "wiringIssueFlash": "{{pin}} hører til ESP32s eget minne og kan ikke brukes.",
        "wiringIssueInputOnly": "{{pin}} kan bare lese signaler og kan derfor ikke styre {{parts}}.",
        "wiringIssueMissing": "{{pin}} har ikke noe ben ennå.",
        "wiringIssueNoPull": "{{pin}} har ingen pull-motstand inne i ESP32, så {{parts}} ville kreve at du legger til en selv.",
        "wiringIssueNotOnBoard": "{{pin}} er ikke blant benene på dette kortet.",
        "wiringIssueOctal": "Kort med ekstra minne (modulnavnet slutter på R8 eller R16) bruker disse benene til det: {{pins}}. Sjekk kortet ditt før du kobler til noe der.",
        "wiringMove": "{{pin}} sitter på {{net}}. Velg et opplyst ben for å flytte den. Grønne ben er ledige. Oransje ben er opptatt av en annen ledning, som da bytter plass, eller har en ekstra oppgave på ESP32.",
        "wiringMoveMissing": "{{pin}} har ikke noe ben ennå. Velg et av de opplyste benene.",
        "wiringMoveNone": "Ingen andre ben på dette kortet passer til {{pin}}.",
        "wiringMoveTo": "Flytt til",
        "wiringNeedBaseResistor": "Motstand på 1 kΩ, til transistoren",
        "wiringNeedBreadboard": "Koblingsbrett, eller et kretskort å lodde på",
        "wiringNeedButton": "Trykknapp",
        "wiringNeedBuzzer3": "Aktiv summer, 3,3 V",
        "wiringNeedBuzzer5": "Aktiv summer, 5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "Motstand på 220–330 Ω, til LED-ene",
        "wiringNeedPullResistor": "Motstand på 10 kΩ, til ben uten innebygd motstand",
        "wiringNeedRgbAnode": "RGB-LED, felles anode",
        "wiringNeedRgbCathode": "RGB-LED, felles katode",
        "wiringNeedTransistor": "NPN-transistor, for eksempel BC547 eller 2N2222",
        "wiringNeedUsb": "USB-kabel som også overfører data, ikke bare strøm",
        "wiringNeedWires": "Jumperledninger, gjerne noen ekstra",
        "wiringNeeds": "Dette trenger du",
        "wiringNoFreePin": "Det er ingen ledige ben igjen til dette. Slå av en del, eller bruk et kort med flere ben.",
        "wiringNotConnected": "Ikke tilkoblet",
        "wiringPinCount": "{{count}} ben",
        "wiringPlaceLeft": "Venstre kant av kortet, ben {{hole}} fra antenneenden",
        "wiringPlaceLeftInner": "Venstre side, indre rekke, ben {{hole}} fra antenneenden",
        "wiringPlaceRight": "Høyre kant av kortet, ben {{hole}} fra antenneenden",
        "wiringPlaceRightInner": "Høyre side, indre rekke, ben {{hole}} fra antenneenden",
        "wiringPreview": "Forhåndsvisning av koblingen",
        "wiringPrint": "Skriv ut",
        "wiringPrintCheck": "Sjekk dette før du kobler til noe",
        "wiringPrintPart": "Del",
        "wiringPrintPin": "Ben på delen",
        "wiringPrintPlace": "Hvor det sitter",
        "wiringPrintProblems": "Løs disse problemene før du kobler til noe",
        "wiringPrintTarget": "Kobles til",
        "wiringPrintWires": "Koblinger",
        "wiringProgress": "{{done}} av {{total}} tilkoblet",
        "wiringRail": "{{net}}-skinne",
        "wiringRailHint": "En skinne er en lang rekke på et koblingsbrett, eller en liten rekkeklemme. Én ledning fra kortet forsyner den, og alle deler som trenger {{net}}, kobles til der.",
        "wiringRails": "Strømskinner",
        "wiringResistor": "En motstand på 220–330 Ω i serie med hver farge",
        "wiringSave": "Lagre bilde",
        "wiringStepBack": "Tilbake",
        "wiringStepCount": "Ledning {{step}} av {{total}}",
        "wiringStepDone": "Ferdig, neste",
        "wiringStepPower": "Hold kortet uten strøm mens du kobler til ledningene.",
        "wiringStepSkip": "Hopp over",
        "wiringSteps": "Koble trinn for trinn",
        "wiringStepsFinished": "Alt er tilkoblet",
        "wiringStepsFinishedHelp": "Sjekk en gang til at ingen 3V3- eller 5V-ledning berører GND før du kobler strøm til kortet.",
        "wiringStepsLeave": "Vis alt",
        "wiringTick": "{{part}}: {{pin}} til {{target}}",
        "wiringTransistor": "Bruk en NPN-transistor som BC547 eller 2N2222. Rekkefølgen på benene (C, B, E) varierer mellom typene, så sjekk din.",
        "wiringUartCross": "TX og RX krysses mellom modul og kort",
        "wiringVoltageChoice": "Sjekk modulen din: Noen trenger 3,3 V, andre 5 V.",
        "wiringWhichBoard": "Kortet ditt",
        "wiringWhichBoardHelp": "Kort med denne ID-en finnes i flere utforminger. Velg det som ligner på ditt.",
        "wiringZoomIn": "Zoom inn",
        "wiringZoomOut": "Zoom ut",
        "writePlainValuesYaml": "Skriv vanlige verdier inn i YAML",
        "writtenDirectlyMainYaml": "Skrives direkte inn i hoved-YAML.",
        "writtenDirectlyMainYamlMust": "Skrives direkte inn i hoved-YAML. Må være minst 8 tegn.",
        "yamlCopied": "YAML kopiert.",
        "yamlGenerated": "YAML generert.",
        "messages": {
          "state_checker_startup": {
            "title": "Oppstart og hvile",
            "description": "Åpner teksten som vises mens skjermen starter, venter på klokkeslettet eller er frakoblet fra Home Assistant.",
            "fields": {
              "startup_title": {
                "label": "Oppstartstittel",
                "help": "Øvre overskrift som vises under oppstart."
              },
              "startup_line1": {
                "label": "Oppstartslinje 1",
                "help": "Hovedlinje ved oppstart mens kontrollen kommer på nett."
              },
              "startup_line2": {
                "label": "Oppstartslinje 2",
                "help": "Sekundær oppstartslinje under overskriften."
              },
              "no_time": {
                "label": "Etikett uten tid",
                "help": "Vises når kontrollen ennå ikke har en gyldig klokke."
              },
              "ha_off": {
                "label": "Etikett for HA frakoblet",
                "help": "Vises når Wi-Fi fungerer, men HAs API er frakoblet."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Overlegg for sensorer og alarm",
            "description": "Åpner etikettene for gjeldende sensoraktivitet, reservenavnet på sensoren og meldingene ved aktivering og nedtelling.",
            "fields": {
              "sensor_title": {
                "label": "Tittel for sensorhendelse",
                "help": "Vises så lenge et LED- eller sensorhendelsesoverlegg er aktivt."
              },
              "sensor_fallback": {
                "label": "Reservenavn for sensor",
                "help": "Brukes når Home Assistant ikke oppgir noe sensornavn."
              },
              "alarm_fallback": {
                "label": "Reserveetikett for alarm",
                "help": "Reservetekst hvis en utløst alarm mangler sensoretikett."
              },
              "pending_title": {
                "label": "Tittel ved aktivering",
                "help": "Vises mens systemet teller ned til aktivert tilstand."
              },
              "entry_title": {
                "label": "Tittel ved inngangsforsinkelse",
                "help": "Vises mens inngangsforsinkelsen teller ned og alarmen fortsatt kan deaktiveres."
              },
              "pending_default_mode": {
                "label": "Reservemodus ved aktivering",
                "help": "Brukes når teksten for den aktiverte modusen mangler."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Paringsmeldinger",
            "description": "Åpner etikettene som brukes under paring og for resultatene vellykket, duplikat eller mislykket.",
            "fields": {
              "pairing_title": {
                "label": "Paringstittel",
                "help": "Overskrift som vises så lenge paringsmodusen er aktiv."
              },
              "pairing_result_title": {
                "label": "Tittel for paringsresultat",
                "help": "Overskrift som vises når paringen er ferdig."
              },
              "pairing_success": {
                "label": "Tekst ved vellykket paring",
                "help": "Hovedtekst som vises når paringen lykkes."
              },
              "pairing_duplicate": {
                "label": "Tekst ved duplisert paring",
                "help": "Hovedtekst som vises når sensoren allerede er kjent."
              },
              "pairing_fail": {
                "label": "Tekst ved mislykket paring",
                "help": "Hovedtekst som vises når paringen mislykkes."
              }
            }
          },
          "startup_idle": {
            "title": "Oppstart og hvile",
            "description": "Åpner teksten som vises mens panelet starter, venter på klokkeslettet eller er uvirksomt uten å være helt tilkoblet ennå.",
            "fields": {
              "startup_title": {
                "label": "Oppstartstittel",
                "help": "Øvre overskrift som vises under oppstartsskjermen."
              },
              "startup_line1": {
                "label": "Oppstartslinje 1",
                "help": "Første hovedlinje mens panelet kommer på nett."
              },
              "startup_line2": {
                "label": "Oppstartslinje 2",
                "help": "Sekundær linje som vises under oppstartsmeldingen."
              },
              "no_time": {
                "label": "Etikett uten tid",
                "help": "Vises når panelet ennå ikke har en gyldig klokke."
              },
              "ha_off": {
                "label": "Etikett for HA frakoblet",
                "help": "Vises når panelet har strøm, men Home Assistant ikke er tilkoblet."
              }
            }
          },
          "arming_pin": {
            "title": "Aktivering og PIN-forespørsler",
            "description": "Åpner teksten som brukes til nedtellingen, beredskapen for PIN-inntasting og den lokale tastaturflyten.",
            "fields": {
              "pending_title": {
                "label": "Tittel ved aktivering",
                "help": "Overskrift som vises mens systemet teller ned til en aktivert modus."
              },
              "entry_title": {
                "label": "Tittel ved inngangsforsinkelse",
                "help": "Vises mens inngangsforsinkelsen teller ned og alarmen fortsatt kan deaktiveres."
              },
              "pending_default_mode": {
                "label": "Reservemodus ved aktivering",
                "help": "Reservetekst for modus som vises når den aktuelle aktiverte modusen ikke er tilgjengelig."
              },
              "pin_ready_title": {
                "label": "Tittel for PIN klar",
                "help": "Overskrift som vises etter at sifre er tastet inn, når panelet venter på en handling."
              },
              "pin_ready_detail": {
                "label": "Detalj for PIN klar",
                "help": "Mindre hjelpelinje som vises under overskriften for PIN klar."
              },
              "action_selected_title": {
                "label": "Tittel for valgt handling",
                "help": "Liten overskrift som vises etter at en handling for å aktivere eller deaktivere er valgt, når panelet venter på autentisering."
              },
              "pin_confirm_detail": {
                "label": "Bekreftelsesdetalj",
                "help": "Mindre hjelpelinje som vises etter at en handling er valgt, vanligvis med oppfordringen om å skrive PIN og bekrefte med #."
              },
              "pinless_confirm_detail": {
                "label": "Bekreftelsesdetalj uten PIN",
                "help": "Hjelpelinje som vises når en handling uten PIN venter på bekreftelse."
              },
              "cmd_pin_entry": {
                "label": "Etikett for PIN-inntasting",
                "help": "Tekst i kommandooverlegget som vises mens sifre tastes inn."
              },
              "cmd_pin_ready": {
                "label": "Etikett for PIN klar",
                "help": "Tekst i kommandooverlegget som brukes når tastaturflyten melder at PIN er klar."
              }
            }
          },
          "sensor_alarm": {
            "title": "Overlegg for sensorer og alarm",
            "description": "Åpner etikettene som brukes når sensoraktivitet, reservealarmstatus eller generelle kommandooverlegg vises på skjermen.",
            "fields": {
              "sensor_title": {
                "label": "Tittel for sensorhendelse",
                "help": "Overskrift som vises over det gjeldende sensor- eller hendelsesoverlegget."
              },
              "sensor_fallback": {
                "label": "Reservenavn for sensor",
                "help": "Brukes når intet sensornavn er tilgjengelig fra Home Assistant."
              },
              "alarm_fallback": {
                "label": "Reserveetikett for alarm",
                "help": "Reserveetikett som brukes når panelet trenger et generelt alarmnavn."
              },
              "command_title": {
                "label": "Kommandotittel",
                "help": "Overskrift som vises over midlertidige kommando- eller handlingsmeldinger."
              }
            }
          },
          "pairing": {
            "title": "Paringsmeldinger",
            "description": "Åpner teksten som brukes under paringsmodusen og for resultatene vellykket, duplikat eller mislykket.",
            "fields": {
              "pairing_title": {
                "label": "Paringstittel",
                "help": "Overskrift som vises så lenge paringsmodusen er aktiv."
              },
              "pairing_result_title": {
                "label": "Tittel for paringsresultat",
                "help": "Overskrift som vises når et paringsresultat presenteres."
              },
              "pairing_success": {
                "label": "Tekst ved vellykket paring",
                "help": "Hovedresultattekst som vises ved en vellykket paring."
              },
              "pairing_duplicate": {
                "label": "Tekst ved duplisert paring",
                "help": "Hovedresultattekst som vises når sensoren allerede er kjent."
              },
              "pairing_fail": {
                "label": "Tekst ved mislykket paring",
                "help": "Hovedresultattekst som vises når paringen mislykkes."
              }
            }
          },
          "commands": {
            "title": "Etiketter for kommandoer og handlinger",
            "description": "Åpner de korte etikettene for lokal tilbakemelding når panelet våkner, kobler til, mister Wi-Fi, utfører handlinger eller leser RFID-/fingeravtrykkhendelser.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Panelet er klart",
                "help": "Vises når panelet har startet og er klart."
              },
              "cmd_waiting_for_ha": {
                "label": "Venter på HA",
                "help": "Vises mens en kommando venter på Home Assistant eller når API-tilkoblingen ikke er tilgjengelig."
              },
              "cmd_ha_connected": {
                "label": "HA tilkoblet",
                "help": "Vises når tilkoblingen til HAs API er gjenopprettet."
              },
              "cmd_wifi_lost": {
                "label": "Wi-Fi mistet",
                "help": "Vises når panelet mister Wi-Fi-tilkoblingen."
              },
              "cmd_cleared": {
                "label": "Inndata tømt",
                "help": "Vises etter at handlingen Tøm inndata har slettet den inntastede PIN-koden."
              },
              "cmd_disarm_first": {
                "label": "Advarsel: deaktiver først",
                "help": "Vises når man prøver å aktivere mens alarmen er utløst."
              },
              "cmd_arm_home": {
                "label": "Aktiver hjemme",
                "help": "Handlingsetikett som vises når panelet ber om Aktiver hjemme."
              },
              "cmd_arm_away": {
                "label": "Aktiver borte",
                "help": "Handlingsetikett som vises når panelet ber om Aktiver borte."
              },
              "cmd_arm_night": {
                "label": "Aktiver natt",
                "help": "Handlingsetikett som vises når panelet ber om Aktiver natt."
              },
              "cmd_arm_vacation": {
                "label": "Aktiver ferie",
                "help": "Handlingsetikett som vises når panelet ber om Aktiver ferie."
              },
              "cmd_arm_custom_bypass": {
                "label": "Tilpasset omgåelse",
                "help": "Handlingsetikett som vises når panelet ber om tilpasset omgåelse."
              },
              "cmd_disarm": {
                "label": "Deaktiver",
                "help": "Handlingsetikett som vises når panelet ber om Deaktiver."
              },
              "cmd_pairing": {
                "label": "Paringshandling",
                "help": "Handlingsetikett som vises når panelet starter paring."
              },
              "cmd_no_action": {
                "label": "Ingen handling",
                "help": "Vises når en tast eller knapp bevisst er tilordnet til å ikke gjøre noe."
              },
              "cmd_rfid_tag": {
                "label": "RFID-brikke",
                "help": "Vises når en RFID-/NFC-brikke leses."
              },
              "cmd_finger": {
                "label": "Finger skannes",
                "help": "Vises mens fingeravtrykkleseren venter på en finger."
              },
              "cmd_finger_ok": {
                "label": "Fingeren er gjenkjent",
                "help": "Vises når fingeravtrykkleseren melder om et vellykket treff."
              },
              "cmd_finger_fail": {
                "label": "Fingeren er ikke gjenkjent",
                "help": "Vises når fingeravtrykkleseren melder at det ikke er noe treff."
              }
            }
          }
        },
        "types": {
          "relay": "ESP32 RF-mottakerbro som videresender bufrede 433 MHz-byger til Home Assistant.",
          "state_checker": "ESP32-alarmaktivitetspanel med én LED per sensor og en felles statusskjerm.",
          "alarm_panel": "ESP32-alarmpanel med tastatur og skjerm, med valgfrie knapper, RC522 og fingeravtrykkleser.",
          "credential_reader": "Frittstående ESP32 NFC-/fingeravtrykkleser med valgfri lokal statustilbakemelding."
        }
      }
    },
    "validation": {
      "required": "Påkrevd",
      "invalid": "Ugyldig"
    },
    "dialogs": {
      "confirmDelete": "Bekreft sletting",
      "confirm": "Bekreft"
    },
    "notifications": {
      "title": "Varsler",
      "general": {
        "label": "Generelt",
        "shortcuts": {
          "title": "Snarveier",
          "devices": {
            "title": "Enheter",
            "description": "Gå gjennom varslingsenheter og atferd for volumoverstyring.",
            "action": "Åpne enheter"
          },
          "groups": {
            "title": "Grupper",
            "description": "Opprett og vedlikehold varslingsgrupper.",
            "action": "Åpne grupper"
          },
          "rules": {
            "title": "Regler",
            "description": "Velg hvem som mottar hver alarmhendelse.",
            "action": "Åpne regler"
          },
          "escalation": {
            "title": "Eskalering",
            "description": "Kontakt ekstra mål hvis en alarm- eller SOS-hendelse forblir uløst.",
            "action": "Åpne eskalering"
          },
          "reminder": {
            "title": "Påminnelse",
            "description": "Konfigurer påminnelsesvarsler for fortsatt utløst alarm.",
            "action": "Åpne påminnelse"
          },
          "messageEditor": {
            "title": "Meldingsredigering",
            "description": "Tilpass varslingstekst per språk og hendelse.",
            "action": "Åpne meldingsredigering"
          },
          "actionable": {
            "title": "Handlingsvarsler",
            "description": "La pålitelige mobilvarsler tilby trygge alarm- og SOS-handlinger.",
            "action": "Åpne handlingsvarsler"
          }
        }
      },
      "devices": {
        "label": "Enheter",
        "defaultMode": "Standard varslingsmodus",
        "defaultModeHelp": "Brukes for hver varslingstype uten egen modus på denne enheten, inkludert Alarm utløst og Påminnelse om fortsatt utløst alarm. En alvorlighetsatferd du aldri har endret følger denne modusen og er aldri høyere.",
        "severity": {
          "warning": "Advarsel",
          "info": "Info",
          "critical": "Kritisk",
          "emergency": "Nød"
        },
        "severityBehavior": {
          "title": "Alvorlighetsatferd",
          "description": "Velg om hver alvorlighetsgrad sender lydløse varsler, vibrasjon eller lyd.",
          "osWarning": "Telefonens operativsystem kan fortsatt bruke egne lyd- og fokusregler med mindre volumoverstyring er aktivert.",
          "resetDefaults": "Tilbakestill standarder"
        },
        "volumeOverride": {
          "title": "Volumoverstyring",
          "description": "Bruk kritiske varsel-payloads for valgte alvorlighetsgrader når den effektive modusen er Lyd.",
          "allow": "Tillat overstyring av volum/enhet",
          "severities": "Overstyr alvorlighetsgrader",
          "profile": "Overstyringsprofil",
          "profileCritical": "Kritisk varsel",
          "profileAndroidAlarmStream": "Androids alarmstrøm",
          "profileIosCritical": "Kritisk varsling i iOS",
          "warning": "Aktiver dette bare for alarmalvorligheter som skal bryte gjennom vanlig enhetsvolum.",
          "test": "Send kritisk testvarsel",
          "testSent": "Testvarselet er sendt.",
          "testFailed": "Testvarselet mislyktes.",
          "lastTest": "Detaljer om siste test",
          "effectiveMode": "Effektiv modus",
          "overrideActive": "Overstyring aktiv",
          "service": "Tjeneste",
          "payloadPreview": "Forhåndsvisning av payload",
          "platformUnknownChooseProfile": "Plattformen ble ikke oppdaget. Velg Androids alarmstrøm eller kritisk varsling i iOS manuelt for pålitelig overstyring."
        },
        "platform": {
          "title": "Plattform",
          "detected": "Oppdaget plattform",
          "effective": "Effektiv plattform",
          "source": "Kilde",
          "confidence": {
            "label": "Sikkerhet",
            "high": "Høy",
            "medium": "Middels",
            "low": "Lav",
            "unknown": "Ukjent"
          },
          "override": "Overstyring av plattform",
          "auto": "Automatisk oppdagelse",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Ukjent / konservativ",
          "help": "Automatisk oppdagelse bruker metadata fra Home Assistant-mobilappen når de er tilgjengelige. Hvis oppdagelsen er feil, velg Android eller iOS manuelt.",
          "detectedAndroidRecommendation": "Anbefalt overstyringsprofil: Androids alarmstrøm.",
          "detectedIosRecommendation": "Anbefalt overstyringsprofil: kritisk varsling i iOS.",
          "unknownWarning": "Plattformen ble ikke oppdaget. Velg Androids alarmstrøm eller kritisk varsling i iOS manuelt for pålitelig overstyring.",
          "profileMismatchWarning": "Den valgte profilen samsvarer ikke med den oppdagede plattformen. RUBISE respekterer fortsatt din eksplisitte profil.",
          "sources": {
            "mobile_app_device_info": "Enhetsinfo fra mobilappen",
            "mobile_app_entities": "Entiteter fra mobilappen",
            "service_name": "Navn på varslingstjenesten",
            "device_id": "Enhets-ID",
            "manual": "Manuell overstyring",
            "auto": "Automatisk oppdagelse",
            "unknown": "Ukjent"
          }
        },
        "defaultModeClarification": "En modus valgt for en varslingstype vinner alltid. Ellers bruker varsler om alarm, inngangsforsinkelse, aktivering og påminnelser denne standardmodusen, uansett hvilken alvorlighet den aktiverte modusen eller Meldingsredigering setter. SOS- og Sensorvarsel-regler bruker alvorlighetsatferden nedenfor.",
        "receipts": {
          "title": "Sporing av mottak i Companion",
          "description": "Når det støttes, be Home Assistant Companion-appen om å bekrefte at telefonen mottok dette varselet. Dette beviser ikke at brukeren har lest det.",
          "automatic": "Automatisk",
          "request": "Be alltid om det",
          "disabled": "Deaktivert"
        },
        "setupMoved": {
          "open": "Åpne Varslingsenheter",
          "enabled": "{{count}} aktivert",
          "enabled_one": "{{count}} aktivert",
          "removed": "{{count}} fjernet",
          "removed_one": "{{count}} fjernet",
          "total": "{{count}} aktive mål",
          "total_one": "{{count}} aktivt mål",
          "title": "Oppsettet av varslingsenheter er flyttet",
          "help": "Grupper, hendelsesregler, eskaleringspolicyer, maler i Meldingsredigering og varslingshistorikk forblir i Varsler.",
          "description": "Enhetsoppdagelse, leveringspreferanser, testing, reparasjon, Companion-sikkerhet og fjerning administreres nå samlet under Enheter."
        },
        "lockScreenPrivacy": {
          "full": "Vis hele innholdet",
          "title": "Personvern på låseskjermen",
          "hide_sensitive": "Skjul sensitive detaljer",
          "generic": "Vis et generisk alarmvarsel",
          "hide_names": "Skjul bruker- og sensornavn",
          "duress": "Tvangsvarsler bruker alltid et diskret generisk varsel og viser aldri handlinger eller medier.",
          "companionNote": "I Companion-appen erstatter denne teksten hele varselet, ikke bare visningen på låseskjermen, og skjulte varsler har ingen knapper eller bilder. En Companion-kopi av en telefon som har flyttet til RUBISE følger også den strengere RUBISE-innstillingen.",
          "description": "Velg hva RUBISE-appen kan vise før telefonen er låst opp. Den autoritative varslingsinnboksen er uendret."
        },
        "alarmPresentation": {
          "title": "Varsel om utløst alarm",
          "description": "Hvordan denne enheten viser en utløst alarm eller SOS. Tvangsvarsler forblir alltid diskrete.",
          "defaultsPanel": "Alarmpaneler starter med et fullskjermsvarsel og alarmsirenen.",
          "defaultsPersonal": "Personlige telefoner starter med et vanlig varsel.",
          "style": "Varselstil",
          "styles": {
            "notification": "Varsel",
            "full_screen": "Fullskjerm, over låseskjermen"
          },
          "sound": "Lyd",
          "sounds": {
            "default": "Samme som varslingsinnstillinger",
            "alarm": "Alarmsirene",
            "notification": "Varsellyd",
            "vibrate": "Bare vibrasjon",
            "silent": "Lydløs"
          },
          "persistent": "Behold til det er håndtert",
          "repeatSound": "Gjenta lyden til varselet er åpnet",
          "reset": "Bruk standarder"
        },
        "actionInput": {
          "title": "Alarmknapper",
          "description": "Hvordan denne telefonen bekrefter Deaktiver, Demp sirene og Falsk alarm fra et varsel. Alarm-PIN-en er nok, selv fra låseskjermen.",
          "noScreenLock": "Denne telefonen har ingen skjermlås, så PIN-tastaturet brukes til du angir en.",
          "methods": {
            "device_unlock": "Lås opp denne telefonen (ingen PIN)",
            "pin_keypad": "PIN-tastatur i et lokalt vindu",
            "pin_reply": "Skriv PIN-koden i varselet"
          }
        },
        "receives": {
          "title": "Hva denne enheten mottar",
          "description": "Eieren av hver telefon kan endre disse i RUBISE-appen. Sikkerhetsvarsler og varsler du markerer som alltid på, kan ikke slås av.",
          "loadFailed": "Kunne ikke laste denne listen. Prøv igjen.",
          "skipOwnActions": "Hopp over mine egne handlinger",
          "skipOwnActionsHelp": "Ikke varsle denne enheten når den selv aktiverte eller deaktiverte alarmen. Alarmer, SOS og feil kommer alltid gjennom.",
          "reasons": {
            "groups": "Fra {groups}",
            "direct": "Navngitt i regelen",
            "sensorRules": "Fra reglene {rules}",
            "safety": "Alltid på av hensyn til sikkerheten",
            "admin": "Alltid på (angitt av deg)",
            "opt_in": "Sendes ikke til gruppene; eieren kan slå det på",
            "rule_off": "Slått av i reglene",
            "admins_only": "Bare administratorer kan slå dette på",
            "not_offered": "Ikke tilbudt denne enheten"
          },
          "viaPerson": "som {{name}}"
        },
        "phoneSettings": {
          "title": "Denne telefonen bruker sine egne varslingsinnstillinger",
          "upToDate": "Oppdatert med Home Assistant",
          "waiting": "Venter på at telefonen synkroniserer de siste endringene"
        }
      },
      "groupTab": "Grupper",
      "rules": "Regler",
      "reminder": "Påminnelse",
      "enableNotifications": "Aktiver varsler",
      "enableNotificationsHelp": "Lar RUBISE Home Alarm sende varsler til konfigurerte mål.",
      "noTargets": "Ingen varslingsmål er konfigurert.",
      "silent": "Lydløs",
      "vibrate": "Vibrasjon",
      "sound": "Lyd",
      "sameAsNotificationMode": "Samme som varslingsmodus",
      "customEventMeta": "Egendefinert hendelse: {{event}}",
      "notificationLanguage": "Varslingsspråk",
      "delivery": "Levering",
      "deliveryHelp": "Dette målet sender egendefinerte hendelser i stedet for mobilvarsler.",
      "notificationMode": "Varslingsmodus",
      "notificationModeHelp": "Styrer hvordan denne enheten mottar varsler.",
      "escalation": "Eskalering",
      "escalationHelp": "Gjenta varsler så lenge alarmen forblir aktiv.",
      "repeatInterval": "Gjentakelsesintervall (sekunder)",
      "maxRepeats": "Maks antall gjentakelser",
      "maxRepeatsHelp": "0 = gjenta til alarmen ikke lenger er aktiv.",
      "escalationOverride": "Eskaleringsmodus",
      "virtualAllHelp": "Virtuell gruppe som inneholder alle aktiverte varslingsenheter.",
      "builtInGroupHelp": "Innebygd gruppe som administreres av RUBISE Home Alarm.",
      "customGroupHelp": "Egendefinert gruppe med varslingsmål.",
      "noDevices": "Ingen enheter.",
      "noEnabledDevices": "Ingen aktiverte enheter.",
      "customGroups": "Egendefinerte grupper",
      "customGroupsHelp": "Opprett gjenbrukbare varslingsgrupper for regler.",
      "addGroup": "Legg til gruppe",
      "editGroup": "Rediger gruppe",
      "addNotificationGroup": "Legg til varslingsgruppe",
      "groupName": "Gruppenavn",
      "groupNameRequired": "Gruppenavn er påkrevd.",
      "internalKey": "Intern nøkkel",
      "builtInFixedKey": "Denne innebygde gruppen bruker en fast nøkkel.",
      "members": "Medlemmer",
      "noTargetsConfigured": "Ingen mål er konfigurert.",
      "nobody": "Ingen",
      "ruleHelp": "Velg hvilke grupper eller enheter som mottar hver hendelsestype.",
      "disabled": "deaktivert",
      "enabled": "aktivert",
      "notifyGroups": "Varsle grupper",
      "stillTriggeredReminder": "Påminnelse om fortsatt utløst aktivitet",
      "stillTriggeredReminderHelp": "Etter ventetiden sendes en påminnelse så lenge alarmen forblir utløst. Behold kravet om ny sensoraktivitet for aktivitetsstyrte påminnelser, eller slå det av for tidtakerpåminnelser.",
      "requireNewSensorEvent": "Krev ny sensoraktivitet",
      "requireNewSensorEventHelp": "Når dette er aktivert, sendes påminnelser bare etter at ny sensoraktivitet har skjedd etter ventetiden. Slå dette av for å sende tidtakerbaserte påminnelser så lenge alarmen forblir utløst.",
      "useWatchdogDelay": "Bruk tidsavbruddet for utløsning som ventetid",
      "useWatchdogDelayHelp": "Bruk tidsavbruddet for utløsning i den aktiverte modusen som ventetid for aktivitetspåminnelsen.",
      "customDelay": "Ventetid for aktivitetspåminnelse (sekunder)",
      "eventTypes": {
        "alarm_triggered": "Alarm utløst",
        "alarm_armed": "Alarm aktivert",
        "alarm_disarmed": "Alarm deaktivert",
        "failed_pin": "Feil PIN",
        "locked_out": "Konto utestengt",
        "sensor_anomaly": "Sensoravvik",
        "sos_triggered": "SOS / tvang",
        "entry_delay_started": "Inngangsforsinkelse startet",
        "alarm_still_triggered_reminder": "Alarmen er fortsatt utløst (påminnelse)",
        "sensor_offline": "Sensor offline",
        "sensor_battery_low": "Lavt batteri i sensor",
        "sensor_tamper": "Sabotasje på sensor",
        "sensor_alert": "Sensorvarsler",
        "armed_with_open_sensors": "Aktivert med åpne sensorer"
      },
      "groups": {
        "builtin": {
          "all": "Alle enheter",
          "securityAdmin": "Sikkerhetsadmin"
        }
      },
      "notifyGroupsLabel": "Varsle grupper",
      "modes": {
        "silent": "Lydløs",
        "vibrate": "Vibrasjon",
        "sound": "Lyd"
      },
      "messageEditor": {
        "title": "Meldingsredigering",
        "description": "Tilpass titler og meldinger i varsler. Maler kan overstyres globalt per språk eller for en bestemt varslingsenhet. Hvis en egendefinert mal er ugyldig, faller RUBISE tilbake til trygge standarder slik at varsler aldri blokkeres.",
        "enableCustomTemplates": "Aktiver egendefinerte meldingsmaler",
        "enableCustomTemplatesHelp": "Når dette er deaktivert, bruker RUBISE de innebygde språkstandardene for alle varsler.",
        "language": {
          "label": "Språk",
          "devicesUsing": "{count} enhet(er) bruker dette varslingsspråket.",
          "impact": "Endringer her påvirker {count} enhet(er) med mindre de har sin egen enhetsoverstyring."
        },
        "eventType": {
          "label": "Hendelsestype",
          "defaultDescription": "Mal for denne varslingshendelsen."
        },
        "editor": "Mal",
        "titleField": "Tittel",
        "messageField": "Melding",
        "subtitleField": "Undertittel",
        "imageField": "Varselbilde",
        "imageHelp": "Valgfri Home Assistant-sti som begynner med /api/ eller /local/. RUBISE laster ned ett bilde direkte med den påloggede kontoen; omdirigeringer, typer som ikke støttes og filer over 2 MB avvises.",
        "imagePreview": "Bilde: {path}",
        "advancedActions": "Valgfrie handlingsetiketter",
        "primaryAction": "Etikett for primærhandling",
        "secondaryAction": "Etikett for sekundærhandling",
        "actionLabelsHelp": "Handlingsetiketter lagres for varslingsplattformer som støttes. La stå tomt for å arve standardene.",
        "placeholders": {
          "title": "Tilgjengelige plassholdere",
          "description": "Klikk på en plassholder for å kopiere den. Bare plassholdere i listen er tillatt; ukjente eller usikre plassholdere avvises under validering. Bruk oversatte etikettplassholdere som {mode_label}, {alarm_state_label} og {severity_label} for tekst som er lett å forstå for mottakeren.",
          "translatedLabels": "Oversatte etiketter",
          "translatedLabelsHelp": "Bruk disse for alarmtilstander, moduser, alvorlighet, sensortyper, kilder, handlinger, resultater og årsaker på det valgte varslingsspråket.",
          "namesAndIds": "Navn og ID-er",
          "namesAndIdsHelp": "Navn og identifikatorer fra hendelsen, som detaljer om sensor, sone, bruker, hendelse, regel eller tidsplan.",
          "timing": "Tidspunkt",
          "timingHelp": "Lesbare tidsplassholdere som {duration_text} og {remaining_text} lokaliseres for det valgte varslingsspråket.",
          "rawAdvanced": "Rå avanserte verdier",
          "rawAdvancedHelp": "Rå plassholdere kan være nyttige for diagnostikk eller eksterne automatiseringer, men kan vise lagrede ID-er som armed_home.",
          "other": "Andre plassholdere",
          "otherHelp": "Flere trygge verdier som støttes av denne varslingshendelsen."
        },
        "preview": {
          "title": "Forhåndsvisning",
          "action": "Forhåndsvis melding",
          "ok": "Forhåndsvisning OK",
          "invalid": "Ugyldig mal"
        },
        "defaultPreview": "Språkstandard",
        "customPreview": "Egendefinert forhåndsvisning",
        "resetEvent": "Tilbakestill hendelse",
        "resetLanguage": "Tilbakestill språk",
        "resetAll": "Tilbakestill alle maler",
        "sendTest": "Send test",
        "testTarget": "Testmål",
        "selectTarget": "Velg en enhet eller gruppe",
        "testHelp": "Sender et testvarsel med eksempeldata for hendelsen. Ruting og alvorlighetsatferd forblir uendret.",
        "testSent": "Testvarselet er sendt.",
        "saved": "Varslingsmalen er lagret.",
        "futureReady": "Denne hendelsestypen er tilgjengelig for maler, men sendes kanskje ikke ut av gjeldende pipeline ennå.",
        "emergencyWarning": "Meldinger om SOS, tvang og utløst alarm er nødmeldinger. Hold dem tydelige og lette å kjenne igjen.",
        "fallback": {
          "custom": "Bruker egendefinert mal",
          "languageDefault": "Bruker språkstandard",
          "englishDefault": "Bruker engelsk standard",
          "hardcoded": "Bruker nødreserve"
        },
        "validation": {
          "empty_required": "Dette feltet er påkrevd for denne nødhendelsen",
          "unsupported_syntax": "Bare enkle {name}-plassholdere støttes. Parenteser, hakeparenteser, | og ; er ikke tillatt.",
          "invalid_media_path": "Bruk en trygg Home Assistant-bildesti med /api/ eller /local/",
          "media_placeholders_not_supported": "Bildestier kan ikke inneholde plassholdere",
          "unknown_placeholder": "Ukjent plassholder",
          "sensitive_placeholder": "Sensitive plassholdere er ikke tillatt",
          "too_long": "Teksten er for lang",
          "missing_recommended_placeholder": "Anbefalt plassholder mangler",
          "critical_terms_missing": "Nødmaler må tydelig nevne nødtypen",
          "target_required": "Velg et testmål",
          "save_failed": "Lagring mislyktes",
          "preview_failed": "Forhåndsvisning mislyktes",
          "test_failed": "Testen mislyktes",
          "invalid": "Ugyldig mal",
          "errorTitle": "Malfeil",
          "raw_duration_seconds": "Dette bruker rå sekunder. Bruk {duration_text} eller {remaining_text} for et mer naturlig varsel.",
          "raw_enum_placeholder": "Denne plassholderen setter inn en intern verdi. Bruk den tilsvarende *_label-plassholderen for oversatt varslingstekst."
        },
        "importExport": "Import / eksport",
        "importExportHelp": "Eksporter bare egendefinerte overstyringer. Importer valideres før de erstatter gjeldende overstyringer.",
        "exportTemplates": "Eksporter maler",
        "importTemplates": "Importer maler",
        "importJson": "Mal-JSON",
        "importInvalidJson": "Malimporten må være gyldig JSON.",
        "importFailed": "Import av malene mislyktes.",
        "importSucceeded": "Importen av malene er fullført.",
        "loadFailed": "Kunne ikke laste varslingsmalene.",
        "updateFailed": "Kunne ikke oppdatere varslingsmalene.",
        "resetFailed": "Kunne ikke tilbakestille varslingsmalene.",
        "exportFailed": "Eksport av malene mislyktes.",
        "scope": {
          "label": "Redigeringsomfang",
          "language": "Språk",
          "device": "Enhet"
        },
        "device": {
          "label": "Enhet",
          "fallback": "Enhetsspråk: {language}. Reserverekkefølge: enhetsoverstyring, deretter språkoverstyring, deretter språkstandard, deretter engelsk standard.",
          "inheritsLanguage": "Denne enheten arver for øyeblikket den egendefinerte malen for {language} til du lagrer en enhetsoverstyring."
        },
        "titleTemplate": {
          "label": "Tittelmal"
        },
        "bodyTemplate": {
          "label": "Meldingsmal"
        },
        "resetDevice": "Tilbakestill enhet",
        "fallbackChain": "Enhetsoverstyring -> språkoverstyring -> språkstandard -> engelsk standard -> nødreserve",
        "statusHelp": "Den valgte malen følger reservekjeden automatisk. Ugyldig egendefinert tekst ignoreres ved levering.",
        "actions": {
          "save": "Lagre overstyring",
          "reset": "Tilbakestill til standard",
          "test": "Send testvarsel",
          "import": "Importer maler",
          "export": "Eksporter maler",
          "saveLanguageOverride": "Lagre språkoverstyring",
          "saveDeviceOverride": "Lagre enhetsoverstyring",
          "resetThisEvent": "Tilbakestill denne hendelsen",
          "resetSelectedLanguage": "Tilbakestill valgt språk",
          "resetSelectedDevice": "Tilbakestill valgt enhet",
          "resetAllCustomTemplates": "Tilbakestill alle egendefinerte maler"
        },
        "status": {
          "usingDefault": "Bruker standard",
          "languageOverride": "Egendefinert språkoverstyring er aktiv",
          "deviceOverride": "Egendefinert enhetsoverstyring er aktiv",
          "deviceAndLanguageOverride": "Enhetsoverstyring er aktiv; språkoverstyring finnes også",
          "inheritsLanguageOverride": "Arver språkoverstyring",
          "invalidIgnored": "Ugyldig overstyring ignorert",
          "unsavedChanges": "Ulagrede endringer",
          "languageOverrideActive": "Egendefinert språkoverstyring er aktiv",
          "deviceOverrideActive": "Egendefinert enhetsoverstyring er aktiv",
          "languageOverrideAvailable": "Språkoverstyring tilgjengelig"
        },
        "errors": {
          "unknownPlaceholder": "Ukjent plassholder",
          "noDevices": "Ingen varslingsenheter er konfigurert ennå. Legg til en varslingsenhet før du oppretter enhetsspesifikke meldingsoverstyringer.",
          "saveFailed": "Lagring mislyktes",
          "previewFailed": "Forhåndsvisning mislyktes"
        },
        "confirmReset": {
          "title": "Tilbakestille varslingsmalen?",
          "body": "Tilbakestille denne overstyringen til den arvede standarden? Leveringen fortsetter å bruke reservekjeden.",
          "allBody": "Tilbakestille alle egendefinerte varslingsmaler? Innebygde språkstandarder beholdes."
        },
        "mode": {
          "languageTemplates": "Språkmaler",
          "deviceTemplates": "Enhetsmaler"
        },
        "languageList": {
          "title": "Språkmaler",
          "deviceCount": "{count} enhet(er)",
          "customCount": "{count} egendefinert(e) mal(er)",
          "usingDefaults": "Bruker standarder"
        },
        "deviceList": {
          "title": "Enhetsmaler",
          "customCount": "{count} enhetsoverstyring(er)",
          "usingInherited": "Bruker språk-/standardmaler"
        },
        "inheritedPreview": "Arvet reserve",
        "devicePreview": "Egendefinert enhetsforhåndsvisning",
        "resetOptions": "Tilbakestillingsalternativer",
        "resetOptionsHelp": "Tilbakestillingshandlinger fjerner bare egendefinerte overstyringer. Innebygde standarder og revisjonssikker reserveatferd forblir tilgjengelig.",
        "fallbackOrder": {
          "title": "Reserverekkefølge",
          "view": "Vis reserverekkefølge",
          "deviceOverride": "Enhetsoverstyring",
          "languageOverride": "Språkoverstyring",
          "languageDefault": "Språkstandard",
          "englishDefault": "Engelsk standard",
          "emergencyFallback": "Nødreserve"
        },
        "warnings": {
          "title": "Malvarsel",
          "saveAnyway": "Lagre likevel",
          "ignoreForTemplate": "Ignorer for denne malen",
          "insertPlaceholder": "Sett inn {placeholder}",
          "missingPlaceholder": {
            "title": "Anbefalt plassholder mangler: {placeholder}",
            "description": "Denne plassholderen setter inn RUBISEs oversatte alarmtilstand eller hendelsesverdi, som Utløst, Aktivert hjemme eller Deaktivert. Den kan hjelpe mottakere med å forstå hva som forårsaket varselet, men du kan utelate den hvis din egen ordlyd er tydeligere."
          },
          "emergencyClarity": {
            "title": "Advarsel om nødtydelighet",
            "description": "Dette varselet brukes ved SOS, tvang, panikk eller nødsituasjoner. Gjør nødtypen tydelig for mottakeren. Du kan bruke {incident_type}, {source}, {time} eller din egen tydelige ordlyd på dette språket."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} viser den lagrede verdien, ikke oversatt tekst",
            "description": "Dette setter inn den interne verdien, som armed_home. Bruk {replacement} når mottakere skal se teksten på sitt varslingsspråk."
          }
        },
        "stateLabels": {
          "title": "Tilstandsetiketter",
          "description": "{alarm_state_label}, {mode_label} og {severity_label} bruker RUBISEs oversatte etiketter for det valgte varslingsspråket. Rå plassholdere som {mode} er fortsatt tilgjengelige for avanserte maler eller diagnostikkmaler.",
          "triggered": "Utløst",
          "armedHome": "Aktivert hjemme",
          "armedAway": "Aktivert borte",
          "disarmed": "Deaktivert",
          "pending": "Venter",
          "sosTriggered": "SOS / Tvang utløst",
          "sosCleared": "SOS / Tvang avsluttet"
        },
        "unsaved": {
          "title": "Ulagrede malendringer",
          "body": "Du har ulagrede malendringer. Lagre dem, forkast dem eller avbryt for å fortsette å redigere.",
          "save": "Lagre",
          "discard": "Forkast",
          "cancel": "Avbryt"
        },
        "actionLabels": {
          "acknowledge": "Kvitter",
          "arm": "Aktiver",
          "arm_now": "Aktiver nå",
          "clear": "Avslutt",
          "clear_with_pin": "Avslutt med PIN",
          "disarm": "Deaktiver",
          "disarm_with_pin": "Deaktiver med PIN",
          "false_alarm": "Falsk alarm",
          "false_alarm_with_pin": "Falsk alarm (PIN)",
          "open": "Åpne-handling",
          "open_rubise": "Åpne RUBISE",
          "silence": "Demp-handling",
          "silence_siren": "Demp sirene",
          "silence_siren_with_pin": "Demp sirene (PIN)"
        },
        "delivery": {
          "title": "Leveringsatferd",
          "description": "Velg hvordan denne hendelsen leveres. Dette styrer atferd for lydløs, vibrasjon, lyd og volumoverstyring, ikke meldingsteksten.",
          "resolved": "Løst levering: {behavior} fra {source}.",
          "preview": "Levering: {behavior} fra {source}.",
          "guideTitle": "Veiledning for leveringsatferd",
          "guide": "Hendelsesstandard beholder RUBISEs anbefalte atferd for den valgte varslingstypen. Enhetsstandard bruker hver målenhets standardmodus Lydløs, Vibrasjon eller Lyd. Alvorlighetsalternativene bruker enhetens tabell for alvorlighetsatferd og kan bruke volumoverstyring hvis enheten tillater det.",
          "options": {
            "inherit": "Bruk hendelsesstandard",
            "device_default": "Bruk enhetens standardmodus",
            "info": "Info",
            "warning": "Advarsel",
            "critical": "Kritisk",
            "emergency": "Nød",
            "rule_severity": "Bruk regelens alvorlighet"
          },
          "optionDescriptions": {
            "inherit": "Bruk RUBISEs standard leveringsatferd for denne hendelsestypen.",
            "device_default": "Bruk hver målenhets standard varslingsmodus. Dette er den vanlige banen for alarmens livssyklus.",
            "info": "Lever som Info med hver enhets atferd for alvorlighet Info.",
            "warning": "Lever som Advarsel med hver enhets atferd for alvorlighet Advarsel.",
            "critical": "Lever som Kritisk med hver enhets atferd for alvorlighet Kritisk.",
            "emergency": "Lever som Nød med hver enhets atferd for alvorlighet Nød.",
            "rule_severity": "Bruk alvorligheten som følger med Sensorvarsel-regelen eller hendelseskonteksten."
          },
          "sources": {
            "runtime_override": "overstyring i forhåndsvisning",
            "device_override": "enhetsoverstyring",
            "language_override": "språkoverstyring",
            "event_default": "hendelsesstandard",
            "safe_fallback": "trygg reserve"
          },
          "testResult": "Siste test brukte {behavior} fra {source}. Effektiv modus: {mode}. Volumoverstyring: {override}.",
          "ruleSeverityUnavailable": "Regelens alvorlighet vises bare for varslingstyper som har en regel- eller hendelsesalvorlighet, som Sensorvarsler.",
          "recommendations": {
            "general": "Bruk hendelsesstandard med mindre denne hendelsen trenger en bevisst overstyring av leveringen.",
            "alarm": "Anbefalt for hendelser i alarmens livssyklus: Bruk enhetens standardmodus, slik at alarmrelaterte varsler følger hver enhets standard varslingsmodus.",
            "sos": "Anbefalt for SOS- / Tvang-hendelser: alvorlighet Nød, med mindre en policy for stille tvang bevisst holder leveringen stille.",
            "sensorAlert": "Anbefalt for Sensorvarsler: Bruk regelens alvorlighet, slik at hver varselregel avgjør om varselet er info, advarsel, kritisk eller nød."
          },
          "selected": "Valgt: {behavior}",
          "useEventDefaultWithValue": "Bruk hendelsesstandard · {behavior}",
          "useInheritedWithValue": "Bruk arvet atferd · {behavior} fra {source}",
          "fromSource": "{behavior} fra {source}",
          "effective": "Effektiv: {behavior}",
          "sourceLabel": "Kilde: {source}",
          "behavior": {
            "inherit": "Arvet atferd",
            "device_default": "Enhetens standardmodus",
            "info": "Info",
            "warning": "Advarsel",
            "critical": "Kritisk",
            "emergency": "Nød",
            "rule_severity": "Regelens alvorlighet"
          },
          "source": {
            "runtime_override": "Overstyring i forhåndsvisning",
            "device_override": "Enhetsoverstyring",
            "language_override": "Språkoverstyring",
            "event_default": "Hendelsesstandard",
            "rule_severity": "Sensorvarsel-regel",
            "safe_fallback": "Trygg reserve",
            "invalid_fallback": "Ugyldig reserve",
            "languageOverrideNamed": "Språkoverstyring for {language}",
            "deviceOverrideNamed": "Enhetsoverstyring for {device}"
          },
          "receipts": {
            "title": "Bekreftelse av mottak i Companion",
            "description": "Be Home Assistant Companion-appen om å bekrefte at dette varselet nådde mobilenheten. Mål som ikke støttes vises fortsatt bare som godtatt av Home Assistant.",
            "inherit": "Bruk enhets- og historikkinnstillinger",
            "request": "Be om bekreftelse på mottak",
            "disabled": "Ikke be om mottaksbekreftelse"
          },
          "modeSeverityInheritance": "For Alarm utløst og Påminnelse om fortsatt utløst alarm bruker Arv alvorligheten fra den aktiverte modusen slik den ble registrert da hendelsen startet. Et eksplisitt valg i Meldingsredigering har forrang; å velge Enhetsstandard eksplisitt omgår modusens alvorlighet."
        },
        "testFailed": "Testvarselet kunne ikke sendes.",
        "rubise": {
          "deviceDeliveryNote": "Denne mobilen bruker RUBISE-appen. Tittel, tekst og knappeetiketter vises akkurat slik du skriver dem. Alvorlighetsgraden velger bare mellom kritisk og nødstilfelle; lyd, vibrasjon og overstyring av volum gjelder bare mobiler med Companion-appen.",
          "companionBehavior": "Følger den valgte oppførselen: lyd, vibrasjon, varslingskanal og overstyring av volum, der enheten tillater det.",
          "appBehavior": "Viser tittelen, teksten og knappene dine. Alarm-, SOS- og tvangsvarsler bruker alltid alarmkanalen, alvorlighetsgraden velger mellom kritisk og nødstilfelle, og tvang forblir stille. Mobilens egne varslingsinnstillinger kan gjøre varsler mer diskrete.",
          "lengthHint": "Ved sending via skyen viser mobiler med RUBISE-appen opptil 128 byte tittel og 512 byte tekst.",
          "actionLengthHint": "Ved sending via skyen viser mobiler med RUBISE-appen opptil 40 tegn per knappeetikett.",
          "titleCut": "Denne tittelen er lengre enn 128 byte og blir forkortet ved sending via skyen.",
          "bodyCut": "Denne teksten er lengre enn 512 byte og blir forkortet ved sending via skyen.",
          "speechNote": "Opplesne varsler som ikke skal si navn, bruker teksten din bare hvis den ikke inneholder plassholdere for person, sensor eller sone. Ellers bruker de standardformuleringen.",
          "lockScreenNote": "Hvis en mobil skjuler varseldetaljer på låseskjermen, viser RUBISE-appen sin generelle tekst der i stedet for denne meldingen.",
          "previewTitle": "Forhåndsvisning av RUBISE-appen: {{device}}",
          "previewSeverity": "Vises som: {{severity}}",
          "severity": {
            "emergency": "Nødstilfelle (alarmkanal)",
            "critical": "Kritisk (alarmkanal)",
            "high": "Høy prioritet",
            "app_default": "Appens standard"
          }
        },
        "textFallback": "Uten egen tekst bruker denne hendelsen teksten din for «{{event}}»."
      },
      "messageEvents": {
        "alarmTriggered": "Alarm utløst",
        "alarmDisarmed": "Alarm deaktivert",
        "alarmArmed": "Alarm aktivert",
        "alarmArmedHome": "Aktiver hjemme",
        "alarmArmedAway": "Aktiver borte",
        "alarmArmedNight": "Aktiver natt",
        "alarmArmedVacation": "Aktiver ferie",
        "alarmArmedCustomBypass": "Aktiver tilpasset omgåelse",
        "alarmPending": "Alarm venter",
        "entryDelay": "Inngangsforsinkelse",
        "exitDelay": "Utgangsforsinkelse",
        "invalidPin": "Ugyldig PIN",
        "failedPin": "Feil PIN",
        "pinLockout": "PIN-utestengelse",
        "lockedOut": "Systemutestengelse",
        "sensorAlert": "Sensorvarsel",
        "zoneAlert": "Sonevarsel",
        "sosIncidentCreated": "SOS-hendelse opprettet",
        "sosIncidentCleared": "SOS-hendelse avsluttet",
        "duressIncidentCreated": "Tvangshendelse opprettet",
        "duressIncidentCleared": "Tvangshendelse avsluttet",
        "sosTriggered": "SOS / Tvang utløst",
        "reminderAlarmActive": "Påminnelse om at alarmen fortsatt er aktiv",
        "alarmStillActive": "Alarmen er fortsatt aktiv",
        "reminderSensorOpen": "Påminnelse om at sensor fortsatt er åpen",
        "sensorAnomaly": "Sensoravvik",
        "rfBridgeSensorEvent": "Sensorhendelse fra RF Bridge",
        "rfBridgeWarning": "Advarsel fra RF Bridge",
        "esphomePanelCommandResult": "Kommandoresultat fra ESPHome-panel",
        "vacationScheduleRun": "Ferieplan kjørt",
        "alarmSchedulerRun": "Alarmplanlegger kjørt",
        "actionScheduleRun": "Handlingsplan kjørt",
        "alarmEscalation": "Alarmeskalering",
        "sosEscalation": "SOS-eskalering",
        "duressEscalation": "Tvangseskalering",
        "alarmTriggeredActionable": "Alarm utløst med handlinger",
        "sosIncidentCreatedActionable": "SOS-hendelse opprettet med handlinger",
        "duressIncidentCreatedActionable": "Tvangshendelse opprettet med handlinger",
        "notificationActionResult": "Resultat av varslingshandling",
        "alarmActionDisarmAccepted": "Deaktivering av alarm godtatt",
        "alarmActionDisarmRejected": "Deaktivering av alarm avvist",
        "sosActionClearAccepted": "Avslutting av SOS godtatt",
        "sosActionClearRejected": "Avslutting av SOS avvist",
        "sosActionAcknowledgeAccepted": "Kvittering av SOS godtatt",
        "sosActionAcknowledgeRejected": "Kvittering av SOS avvist",
        "notificationActionExpired": "Varslingshandling utløpt",
        "notificationActionNoLongerApplies": "Varslingshandlingen gjelder ikke lenger",
        "alarmStillTriggeredReminder": "Påminnelse om at alarmen fortsatt er utløst",
        "alarmStillTriggeredReminderActionable": "Påminnelse om at alarmen fortsatt er utløst, med handlinger",
        "sosStillActiveReminder": "Påminnelse om at SOS fortsatt er aktiv",
        "sosStillActiveReminderActionable": "Påminnelse om at SOS fortsatt er aktiv, med handlinger",
        "duressStillActiveReminder": "Påminnelse om at tvang fortsatt er aktiv",
        "duressStillActiveReminderActionable": "Påminnelse om at tvang fortsatt er aktiv, med handlinger",
        "entryDelayStarted": "Inngangsforsinkelse startet",
        "entryDelayStartedActionable": "Inngangsforsinkelse startet med handlinger",
        "entryDelayActionDisarmAccepted": "Deaktivering under inngangsforsinkelse godtatt",
        "entryDelayActionDisarmRejected": "Deaktivering under inngangsforsinkelse avvist",
        "phoneDepartureQuickArmPrompt": "Forespørsel om Hurtigaktivering ved telefonavreise",
        "smartArmConfirmation": "Bekreftelse av smart aktivering",
        "phoneDepartureArmSuccess": "Aktivering ved telefonavreise lyktes",
        "phoneDepartureArmBlocked": "Aktivering ved telefonavreise blokkert",
        "phoneDepartureArmFailed": "Aktivering ved telefonavreise mislyktes",
        "phoneDepartureArmSkipped": "Aktivering ved telefonavreise hoppet over",
        "armRequestAlreadyArmed": "Aktiveringsforespørsel – allerede aktivert",
        "sensorTamper": "Sabotasje på sensor",
        "sensorOffline": "Sensor offline",
        "sensorBatteryLow": "Lavt batteri i sensor",
        "alarmActionSilenceAccepted": "Demping av sirene godtatt",
        "alarmActionSilenceRejected": "Demping av sirene avvist",
        "armedWithOpenSensors": "Aktivert med åpne sensorer",
        "userAbsenceStarted": "Fravær startet",
        "userAbsenceEnded": "Fravær avsluttet",
        "tagUsed": "Brikke brukt"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Sendes når alarmen går inn i utløst tilstand.",
        "alarm_disarmed": "Sendes når alarmen deaktiveres.",
        "alarm_armed": "Sendes når alarmen aktiveres.",
        "alarm_armed_home": "Sendes når modusen Hjemme aktiveres.",
        "alarm_armed_away": "Sendes når modusen Borte aktiveres.",
        "alarm_armed_night": "Sendes når modusen Natt aktiveres.",
        "alarm_armed_vacation": "Sendes når modusen Ferie aktiveres.",
        "alarm_armed_custom_bypass": "Sendes når modusen Tilpasset omgåelse aktiveres.",
        "alarm_pending": "Sendes under inngangs- eller utgangsforsinkelse.",
        "entry_delay": "Sendes når inngangsforsinkelsen starter.",
        "exit_delay": "Sendes når utgangsforsinkelsen starter.",
        "invalid_pin": "Sendes når en ugyldig PIN skrives inn.",
        "failed_pin": "Sendes når et PIN-forsøk mislykkes.",
        "pin_lockout": "Sendes når PIN-utestengelse er aktiv.",
        "locked_out": "Sendes når systemet er utestengt.",
        "sensor_alert": "Sendes når en Sensorvarsel-regel utløses.",
        "zone_alert": "Sendes når en Sonevarsel-regel utløses.",
        "sos_incident_created": "Sendes når en SOS-nødhendelse opprettes.",
        "sos_incident_cleared": "Sendes når en SOS-hendelse avsluttes.",
        "duress_incident_created": "Sendes når en tvangs-PIN eller tvangskilde brukes.",
        "duress_incident_cleared": "Sendes når en tvangshendelse avsluttes.",
        "sos_triggered": "Sendes når SOS eller tvang utløses.",
        "reminder_alarm_active": "Sendes når alarmen fortsatt er aktiv og påminnelser er aktivert.",
        "alarm_still_active": "Sendes mens alarmen forblir aktiv.",
        "reminder_sensor_open": "Sendes når en overvåket sensor forblir åpen.",
        "sensor_anomaly": "Sendes når RUBISE rapporterer et sensoravvik.",
        "rf_bridge_sensor_event": "Sendes for varsler om sensoraktivitet i RF Bridge.",
        "rf_bridge_warning": "Sendes for advarselsvarsler fra RF Bridge.",
        "esphome_panel_command_result": "Sendes når en kommando fra et ESPHome-panel rapporterer et resultat.",
        "vacation_schedule_run": "Sendes når en ferieplan kjøres.",
        "alarm_scheduler_run": "Sendes når en alarmplan kjøres.",
        "action_schedule_run": "Sendes når en handlingsplan kjøres.",
        "alarm_escalation": "Sendes når alarmeskaleringen utløses etter at alarmen har forblitt utløst.",
        "sos_escalation": "Sendes når SOS-eskaleringen utløses etter at en hendelse har forblitt aktiv.",
        "duress_escalation": "Sendes når tvangseskaleringen utløses etter at en tvangshendelse har forblitt aktiv.",
        "alarm_triggered_actionable": "Sendes når alarmen går inn i utløst tilstand og handlingsknapper er aktivert.",
        "sos_incident_created_actionable": "Sendes når en SOS-nødhendelse opprettes og handlingsknapper er aktivert.",
        "duress_incident_created_actionable": "Sendes når en tvangshendelse opprettes og handlingsknapper er aktivert.",
        "notification_action_result": "Sendes etter at en varslingshandling er godtatt eller avvist.",
        "alarm_action_disarm_accepted": "Sendes til enheten som utførte handlingen når deaktivering fra varselet lykkes.",
        "alarm_action_disarm_rejected": "Sendes til enheten som utførte handlingen når deaktivering fra varselet avvises.",
        "sos_action_clear_accepted": "Sendes til enheten som utførte handlingen når avslutting av SOS lykkes.",
        "sos_action_clear_rejected": "Sendes til enheten som utførte handlingen når avslutting av SOS avvises.",
        "sos_action_acknowledge_accepted": "Sendes til enheten som utførte handlingen når kvittering av SOS lykkes.",
        "sos_action_acknowledge_rejected": "Sendes til enheten som utførte handlingen når kvittering av SOS avvises.",
        "notification_action_expired": "Sendes når en varslingshandling uten PIN er utløpt.",
        "notification_action_no_longer_applies": "Sendes når en varslingshandling ikke lenger samsvarer med gjeldende alarm- eller hendelsestilstand.",
        "alarm_still_triggered_reminder": "Sendes når alarmen forblir utløst og påminnelsesvarsler er aktivert.",
        "alarm_still_triggered_reminder_actionable": "Sendes når alarmen forblir utløst og påminnelsesvarsler inneholder handlingsknapper.",
        "sos_still_active_reminder": "Sendes når en SOS-hendelse forblir aktiv og påminnelsesvarsler er aktivert.",
        "sos_still_active_reminder_actionable": "Sendes når en SOS-hendelse forblir aktiv og påminnelsesvarsler inneholder handlingsknapper.",
        "duress_still_active_reminder": "Sendes når en tvangshendelse forblir aktiv og påminnelsesvarsler er aktivert.",
        "duress_still_active_reminder_actionable": "Sendes når en tvangshendelse forblir aktiv og påminnelsesvarsler inneholder handlingsknapper.",
        "entry_delay_started": "Sendes når en beskyttet sensor starter inngangsforsinkelse før alarmen utløses fullt ut.",
        "entry_delay_started_actionable": "Sendes når inngangsforsinkelsen starter og handlingsknapper er aktivert.",
        "entry_delay_action_disarm_accepted": "Sendes til enheten som utførte handlingen når deaktivering under inngangsforsinkelse lykkes.",
        "entry_delay_action_disarm_rejected": "Sendes til enheten som utførte handlingen når deaktivering under inngangsforsinkelse avvises.",
        "phone_departure_quick_arm_prompt": "Sendes til den konfigurerte avreiseenheten når en profil ber om godkjenning for Hurtigaktivering.",
        "smart_arm_confirmation": "Sendes til telefoner som kan aktivere, når en smart aktiveringsutløser krever bekreftelse.",
        "phone_departure_arm_success": "Sendes når en aktiveringsforespørsel ved telefonavreise lykkes.",
        "phone_departure_arm_blocked": "Sendes når en aktiveringsforespørsel ved telefonavreise blokkeres, for eksempel når alarmen allerede er aktivert.",
        "phone_departure_arm_failed": "Sendes når en aktiveringsforespørsel ved telefonavreise ikke består den vanlige valideringen.",
        "phone_departure_arm_skipped": "Sendes når en profil for telefonavreise med vilje hopper over aktivering eller forespørsel.",
        "arm_request_already_armed": "Sendes når en aktiveringsforespørsel avvises fordi alarmen allerede er aktivert.",
        "sensor_tamper": "Sendes når en MQTT-sensor rapporterer sabotasje.",
        "sensor_battery_low": "Sendes når en MQTT-sensor rapporterer lavt batteri.",
        "sensor_offline": "Sendes når en MQTT-sensor rapporterer offline eller slutter å sende meldinger i lengre tid enn overvåkingstiden.",
        "alarm_action_silence_accepted": "Sendes til enheten som utførte handlingen når demping av sirenen fra et varsel lykkes.",
        "alarm_action_silence_rejected": "Sendes til enheten som utførte handlingen når demping av sirenen fra et varsel mislykkes.",
        "armed_with_open_sensors": "Sendes når alarmen blir aktivert mens en dør, et vindu eller en kontakt fortsatt er åpen.",
        "user_absence_started": "Sendes til den fraværende personens egne telefoner når fraværet starter eller sluttidspunktet endres. Plassholderen for «til»-teksten leser «til» pluss sluttidspunktet, eller «til noen avslutter fraværet ditt».",
        "user_absence_ended": "Sendes til personens egne telefoner når fraværet avsluttes eller utløper.",
        "tag_used": "Sendes til administratorer når noen bruker en brikke som er satt til å si fra til dem."
      },
      "actionable": {
        "title": "Med handlinger",
        "description": "Legg til valgfrie knapper i mobilvarsler for alarm- og SOS-/tvangshendelser. Eksisterende varsler forblir uendret mens dette er deaktivert.",
        "defaultOff": "Deaktivert som standard. Aktiver dette bare for pålitelige mobilappenheter. PIN-beskyttede handlinger forblir gyldige og kontrolleres mot gjeldende alarm- eller SOS-tilstand når de trykkes.",
        "enable": "Aktiver handlingsvarsler",
        "enableHelp": "Lar RUBISE legge ved sikre handlingsknapper i utvalgte mobilvarsler.",
        "openUri": "Åpne RUBISE-URI",
        "openUriHelp": "URI som brukes av handlingen Åpne RUBISE, for eksempel /lovelace eller en dashbordsti.",
        "openRubise": "Vis handlingen Åpne RUBISE",
        "requireUnlock": "Krev opplåsing av enheten når det støttes",
        "expiration": "Maks alder for handling (sekunder)",
        "expirationHelp": "Bruk 0 for ingen tidsgrense, eller 60 til 604800 sekunder. Knappen forblir for engangsbruk og fungerer bare så lenge samme hendelse, alarmtilstand, enhetstilordning og brukertillatelse fortsatt gjelder.",
        "display": {
          "title": "Visning av handlingsvarsler",
          "description": "Styrer hvordan alarm- og SOS-varsler med handlinger vises på mobile enheter. Erstatningsmoduser påvirker bare det synlige varselet; de tilbakekaller ikke eldre PIN-beskyttede handlinger.",
          "mode": "Visningsmodus for handlingsvarsler",
          "compatibility": "Kompatibilitetsmodus",
          "compatibilityDescription": "Behold gjeldende varslingsatferd. Best kompatibilitet og standard for eksisterende systemer.",
          "replace_per_incident": "Erstatt per hendelse",
          "replace_per_incidentDescription": "Bruk ett synlig handlingsvarsel per alarm- eller SOS-hendelse. Oppdateringer for inngangsforsinkelse, utløst, påminnelse og eskalering erstatter det forrige hendelsesvarselet i mobilapper som støtter det.",
          "clear_then_replace": "Fjern, deretter erstatt",
          "clear_then_replaceDescription": "Fjern det forrige synlige hendelsesvarselet før det oppdaterte sendes. Bruk dette bare hvis Erstatt per hendelse ikke er pålitelig på Android-enheten din.",
          "warning": "Dette påvirker bare hvordan varsler presenteres. PIN-beskyttede handlinger fra eldre varsler krever fortsatt en gyldig PIN og vurderes mot gjeldende alarm- eller SOS-tilstand."
        },
        "alarm": {
          "title": "Handlinger for utløst alarm",
          "description": "Legger til trygge handlinger i varsler om utløst alarm. Deaktivering ber alltid om en PIN og går gjennom den vanlige alarmpipelinen.",
          "enable": "Aktiver alarmhandlinger",
          "enableHelp": "Legg ved handlinger i varsler om utløst alarm.",
          "disarmWithPin": "Vis Deaktiver med PIN",
          "pinSafety": "Deaktivering fra et varsel omgår aldri PIN-validering eller utestengelse. PIN-beskyttede handlinger kan fortsatt brukes fra eldre varsler, men de kjører alltid mot gjeldende alarmtilstand.",
          "reminderActions": "Vis handlinger i alarmpåminnelser",
          "silenceSiren": "Demp sirene (alarmen forblir utløst; alle RUBISE-paneler blir stille og automatiseringer får en hendelse)",
          "falseAlarm": "Merk som falsk alarm (deaktiverer og registrerer hendelsen som en falsk alarm)"
        },
        "sos": {
          "title": "SOS- / tvangshandlinger",
          "description": "Legger til handlingene kvitter, avslutt og åpne i SOS-/tvangsvarsler. Avslutting forblir beskyttet av den konfigurerte policyen.",
          "enable": "Aktiver SOS- / tvangshandlinger",
          "enableHelp": "Legg ved handlinger i varsler om SOS-/tvangshendelser.",
          "acknowledge": "Vis handlingen Kvitter",
          "acknowledgePolicy": "Policy for kvittering",
          "acknowledgePolicyHelp": "Velg om kvittering fra et varsel krever en administrator-PIN.",
          "clear": "Vis handlingen Avslutt",
          "clearPolicy": "Policy for avslutting",
          "clearPolicyHelp": "Velg hvordan et varsel kan avslutte en aktiv hendelse.",
          "trustedDevices": "Klarerte enheter for avslutting",
          "trustedDevicesHelp": "Bare utvalgte mobile enheter kan avslutte uten en administrator-PIN. Bruk dette sparsomt.",
          "noMobileDevices": "Ingen varslingsenheter med mobilapp er konfigurert.",
          "safety": "Stille tvang forblir rolig på vanlige flater. SOS-handlinger med administrator-PIN forblir varige og gjelder gjeldende hendelse; klarerte handlinger uten PIN forblir begrenset til sin opprinnelige hendelse.",
          "reminderActions": "Vis handlinger i SOS- / tvangspåminnelser"
        },
        "policies": {
          "no_pin": "Ingen PIN",
          "admin_pin": "Administrator-PIN kreves",
          "trusted_device_no_pin": "Klarert enhet, ingen PIN",
          "disabled": "Deaktivert"
        },
        "confirmations": {
          "title": "Bekreftelser av handlingsresultat",
          "description": "Etter at en varslingshandling er behandlet, kan RUBISE sende en bekreftelse etter beste evne tilbake til enheten som trykket på den.",
          "enable": "Aktiver bekreftelser av handlingsresultat",
          "enableHelp": "Bekreftelser sendes bare til enheten som utførte handlingen og inneholder aldri innsendt PIN-tekst.",
          "accepted": "Send bekreftelser for godtatte handlinger",
          "rejected": "Send bekreftelser for avviste handlinger",
          "expired": "Send bekreftelser for utløpte handlinger eller handlinger som ikke lenger gjelder",
          "silentDuressStyle": "Bekreftelsesstil for stille tvang",
          "silentDuressStyleHelp": "Velg hvor mye detalj som skal sendes når en handling ved stille tvang lykkes.",
          "bestEffort": "Levering av bekreftelse skjer etter beste evne. Den angrer aldri en fullført handling hvis bekreftelsesvarselet mislykkes.",
          "styles": {
            "none": "Ingen bekreftelse",
            "generic": "Generisk bekreftelse",
            "full": "Full nøddetalj"
          }
        },
        "entryDelay": {
          "title": "Handlinger for inngangsforsinkelse",
          "description": "Legger til trygge handlinger i varsler om inngangsforsinkelse før alarmen. Disse sendes før alarmen utløses fullt ut.",
          "enable": "Aktiver handlinger for inngangsforsinkelse",
          "enableHelp": "Legg ved handlinger i varsler om inngangsforsinkelse.",
          "disarmWithPin": "Vis Deaktiver med PIN",
          "pinSafety": "Deaktivering under inngangsforsinkelse ber alltid om en PIN og bruker den vanlige alarmpipelinen. Eldre PIN-handlinger godtas bare når gjeldende tilstand og PIN-validering tillater det."
        },
        "secureDevice": {
          "unassigned": "Ikke tilordnet",
          "profiles": {
            "personal": "Personlig",
            "notification_only": "Bare varsling",
            "shared_alarm_interface": "Alarmpanel"
          },
          "policies": {
            "secure_device": "Sikker enhetsgodkjenning",
            "secure_device_with_pin_fallback": "Sikker enhet, med PIN som reserve",
            "rubise_pin": "RUBISE-PIN"
          },
          "notConfigured": "PIN eller bare varsling",
          "openCredentialManager": "Administrer enhetstilordninger",
          "configured": "Sikker godkjenning konfigurert",
          "title": "Autorisasjon for beskyttede handlinger",
          "globalPolicy": "Global policy for beskyttede handlinger",
          "policyHelp": {
            "rubise_pin": "Behold den eksisterende innebygde PIN-arbeidsflyten i RUBISE.",
            "secure_device": "Tilby bare en godkjenningsknapp for engangsbruk, sikker godkjenning, til klare tilordnede personlige enheter.",
            "secure_device_with_pin_fallback": "Foretrekk sikker enhetsgodkjenning; generer den eksisterende PIN-arbeidsflyten når funksjon eller beredskap ikke er tilgjengelig."
          },
          "sosUnchanged": "Kvittering og avslutting av SOS bruker fortsatt sin eksisterende PIN- eller eksplisitt klarerte enhetspolicy.",
          "description": "Velg standarden for hele systemet for alarmhandlinger. Enhetstilordning, bruksprofil, funksjon og overstyringer per handling administreres i Legitimasjonsbehandler."
        }
      },
      "rulesPanel": {
        "title": "Varslingsregler",
        "description": "Velg hvem som mottar hendelser for alarm, SOS, sensorer og system. Konfigurer gjentatte påminnelser for uløste hendelser.",
        "eventRouting": "Hendelsesruting",
        "repeatPolicies": "Policyer for gjentakelse / påminnelse",
        "reminderPolicy": "Policy for påminnelse om fortsatt utløst",
        "reminderPolicyDescription": "Send oppfølgingsvarsler når en alarm- eller SOS-tilstand fortsatt er uløst.",
        "remindersAreFollowUps": "Påminnelser er ikke nye alarmhendelser. De er oppfølgingsvarsler for uløste alarm- eller SOS-tilstander.",
        "diagnostics": "Regeldiagnostikk",
        "diagnosticsDescription": "Raske antall for gjeldende ruting.",
        "routingCount": "{count} hendelsesruter",
        "enabledDevicesCount": "{count} aktiverte enheter",
        "followsRule": "Følger «{rule}» til du endrer det.",
        "phoneChoices": "På folks telefoner",
        "safetyLocked": "Sikkerhetsvarsel: alltid på. En telefon kan bare stoppe alle varsler.",
        "alwaysOn": "Alltid på (folk kan ikke slå det av)",
        "whoCanTurnOn": "Hvem andre kan slå det på",
        "optIn": {
          "anyone": "Alle",
          "admins": "Bare administratorer",
          "none": "Ingen"
        },
        "ringThrough": "Varsle gjennom Lydløs og Ikke forstyrr",
        "ringThroughHelp": "Kommer gjennom telefonens Lydløs og Ikke forstyrr. Hver RUBISE-telefon følger fortsatt sin egen innstilling: vibrasjon forblir vibrasjon."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Påminnelse om fortsatt utløst aktivitet",
          "description": "Etter ventetiden sendes en påminnelse så lenge alarmen forblir utløst."
        },
        "activityGateDescription": "Aktivitetsstyrt modus venter på ny sensoraktivitet etter ventetiden. Tidtakermodus sender når ventetiden utløper mens alarmen forblir utløst. Bruk Eskalering for å varsle ekstra mål eller kjøre automatiseringer.",
        "requireNewSensorEvent": "Krev ny sensoraktivitet",
        "requireNewSensorEventDescription": "Når dette er aktivert, sendes påminnelser bare etter at ny sensoraktivitet har skjedd etter ventetiden. Slå dette av for å sende tidtakerbaserte påminnelser så lenge alarmen forblir utløst.",
        "useWatchdogDelay": "Bruk tidsavbruddet for utløsning som ventetid",
        "useWatchdogDelayDescription": "Bruk tidsavbruddet for utløsning i den aktiverte modusen som ventetid for aktivitetspåminnelsen.",
        "customDelay": "Ventetid for aktivitetspåminnelse",
        "customDelayDescription": "Ny sensoraktivitet må skje etter at denne tiden har gått siden alarmen ble utløst, eller siden forrige aktivitetspåminnelse.",
        "actionableReminder": "Påminnelser med handlinger",
        "actionableReminderDescription": "Når handlingsvarsler er aktivert, kan påminnelser inneholde støttede handlinger. Selve påminnelsen styres fortsatt fra denne fanen.",
        "actionableReminderActive": "Påminnelsesvarsler inneholder nye handlingsknapper når de sendes til støttede mobile enheter."
      },
      "individualDevices": "Enkeltenheter",
      "history": {
        "title": "Historikk",
        "heading": "Varslingshistorikk",
        "description": "Nylige forsøk på varsellevering fra RUBISE Home Alarm. Poster beholdes i opptil 7 dager og ryddes automatisk.",
        "retention": "Oppbevaring",
        "retentionDays": "{days} dag(er)",
        "retentionHelp": "Varslingshistorikken er kortvarig historikk for feilsøking av levering, ikke permanent lagring av hendelser.",
        "storeMessagePreview": "Lagre forhåndsvisning av varselmeldinger i historikken",
        "storeMessagePreviewWarning": "Meldingsforhåndsvisninger kan inneholde alarm- og husstandsinformasjon. La dette være deaktivert med mindre du trenger feilsøking av levering.",
        "retry": "Prøv igjen",
        "clearHistory": "Tøm varslingshistorikk",
        "clearHistoryConfirm": "Tømme varslingshistorikken? Alarmhistorikk, SOS-historikk, hendelser og varslingsinnstillinger påvirkes ikke.",
        "clearHistoryDone": "Varslingshistorikken er tømt.",
        "clearHistoryFailed": "Kunne ikke tømme varslingshistorikken.",
        "settingsSaved": "Innstillingene for varslingshistorikk er lagret.",
        "settingsFailed": "Kunne ikke lagre innstillingene for varslingshistorikk.",
        "last24Hours": "Siste 24 timer",
        "last2Days": "Siste 2 dager",
        "last3Days": "Siste 3 dager",
        "last7Days": "Siste 7 dager",
        "customRange": "Egendefinert område",
        "timeRange": "Tidsrom",
        "destinationDevice": "Målenhet",
        "destinationGroup": "Målgruppe",
        "result": "Resultat",
        "categoryFilter": "Kategori",
        "allDevices": "Alle enheter",
        "allGroups": "Alle grupper",
        "allResults": "Alle resultater",
        "allCategories": "Alle kategorier",
        "clearFilters": "Fjern filtre",
        "loadMore": "Last inn flere",
        "noRecords": "Ingen varslingsforsøk i dette tidsrommet. Send et testvarsel eller vent på neste RUBISE-hendelse.",
        "noMatches": "Ingen varsler samsvarer med disse filtrene.",
        "historyUnavailable": "Varslingshistorikken er midlertidig utilgjengelig. RUBISE kan fortsatt sende varsler som vanlig.",
        "unknownDestination": "Ukjent mål",
        "viaGroup": "via {group}",
        "viewDetails": "Vis",
        "directDevice": "Direkte enhet",
        "defaultSeverity": "Enhetsstandard",
        "detailTitle": "Varsel {status}",
        "messagePreview": "Meldingsforhåndsvisning",
        "column": {
          "time": "Tid",
          "result": "Resultat",
          "destination": "Mål",
          "reason": "Årsak",
          "category": "Kategori",
          "delivery": "Levering",
          "details": "Detaljer"
        },
        "status": {
          "accepted": "Godtatt",
          "failed": "Mislyktes",
          "skipped": "Hoppet over",
          "pending": "Venter",
          "interrupted": "Avbrutt"
        },
        "resultHelp": {
          "accepted": "Home Assistant godtok forespørselen til varslingstjenesten.",
          "failed": "RUBISE kunne ikke sende varslingsforespørselen.",
          "skipped": "RUBISE sendte med vilje ikke dette varselet.",
          "pending": "Varslingsforespørselen har ennå ikke nådd et endelig utfall.",
          "interrupted": "RUBISE ble startet på nytt eller lastet inn på nytt før det endelige utfallet var kjent."
        },
        "category": {
          "alarm_lifecycle": "Alarmens livssyklus",
          "actionable_alarm": "Alarm med handlinger",
          "sos_duress": "SOS / Tvang",
          "sensor_alerts": "Sensorvarsler",
          "temporary_access": "Midlertidig tilgang",
          "phone_departure": "Aktivering ved telefonavreise",
          "system": "System",
          "test": "Test"
        },
        "detail": {
          "result": "Resultat",
          "time": "Tid",
          "destination": "Mål",
          "originalRoute": "Opprinnelig rute",
          "category": "Kategori",
          "reason": "Årsak",
          "severity": "Alvorlighet",
          "deliveryBehavior": "Leveringsatferd",
          "language": "Språk",
          "actionable": "Med handlinger",
          "availableActions": "Tilgjengelige handlinger",
          "sourceEvent": "Kildehendelse",
          "failureReason": "Feilårsak",
          "messagePreview": "Meldingsforhåndsvisning",
          "sendAttemptedAt": "Sendeforsøk",
          "haAcceptedAt": "Home Assistant godtok",
          "deviceDelivery": "Leveringsbekreftelse fra enheten",
          "receipt": "Companion-kvittering",
          "interaction": "Interaksjon",
          "messageEditorScope": "Omfang i Meldingsredigering",
          "effectiveNotificationMode": "Effektiv enhetsmodus",
          "alarmMode": "Øyeblikksbilde av aktivert modus",
          "modeNotificationSeverity": "Modusens varslingsalvorlighet",
          "requestedDeliveryBehavior": "Forespurt leveringsatferd",
          "effectiveDeliveryBehavior": "Effektiv leveringsatferd",
          "deliveryResolutionSource": "Løst fra",
          "authorizationMethod": "Autorisasjonsmetode",
          "assignedUser": "Tildelt bruker",
          "authorizationResult": "Autorisasjonsresultat",
          "authorizationReason": "Autorisasjonsårsak"
        },
        "reason": {
          "alarmTriggered": "Alarm utløst av {sensor_name}",
          "entryDelay": "Inngangsforsinkelse startet for {sensor_name}",
          "stillTriggeredActivity": "Alarmen har vært utløst i {minutes} minutt(er)",
          "alarmEscalation": "Alarmeskalering for uløst utløst alarm",
          "sos": "Varsel om SOS- / Tvang-hendelse",
          "sensorAlert": "Sensorvarsel-regel {rule_name}",
          "temporaryAccess": "Varsel om midlertidig tilgang for {user_name}",
          "locationAutoArm": "Varsel om aktivering ved telefonavreise for {profile_name}",
          "test": "Testvarsel",
          "system": "Systemvarsel"
        },
        "sentAt": "Sendt til Home Assistant kl. {time}",
        "acceptedAt": "Home Assistant godtok kl. {time}",
        "notSent": "Ikke sendt",
        "notAccepted": "Ikke godtatt ennå",
        "deviceDelivery": {
          "not_available": "Ingen leveringskvittering fra enheten er tilgjengelig for dette målet. Home Assistant godtok forespørselen, men RUBISE kan ikke bevise at telefonen viste den.",
          "not_confirmed": "Ikke bekreftet av enheten.",
          "confirmed": "Bekreftet av enheten.",
          "failed": "Levering til enheten mislyktes."
        },
        "receiptThreshold": "Tidsavbrudd for mottak (minutter)",
        "receiptThresholdHelp": "Etter denne tiden vises et godtatt mobilvarsel uten Companion-kvittering som ingen kvittering observert. Tillatt område: 5–60 minutter.",
        "receiptUntil": "venter til {time}",
        "receiptState": {
          "not_requested": "Kvittering ikke forespurt.",
          "awaiting_receipt": "Venter på Companion-kvittering.",
          "receipt_confirmed": "Companion-kvittering bekreftet.",
          "receipt_confirmed_late": "Companion-kvittering bekreftet etter tidsavbruddet.",
          "receipt_event_unmatched": "Kvitteringshendelse fra Companion sett, men ikke samsvart.",
          "no_receipt_observed": "Ingen Companion-kvittering observert.",
          "unsupported": "Sporing av kvittering støttes ikke for dette målet."
        },
        "receiptMatch": {
          "device_alias": "samsvart enhet",
          "no_device_id": "samsvart uten enhets-ID",
          "token_only": "samsvart via kvitteringstoken",
          "fallback_correlation": "samsvart via varselmetadata",
          "fallback_content": "samsvart via varselinnhold",
          "fallback_message": "samsvart via varselmelding"
        },
        "receiptDiagnosticsTitle": "Nylig kvitteringshendelse fra Companion kunne ikke samsvares.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "Telefonen sendte en kvitteringshendelse, men RUBISE kunne ikke koble den til én varslingspost.",
          "unmatched_cleared_event": "Telefonen sendte en hendelse om fjernet varsel, men RUBISE kunne ikke koble den til én varslingspost.",
          "ambiguous_tokenless_receipt": "Kvitteringshendelsen inneholdt ikke noe leveringstoken og samsvarte med mer enn ett ventende varsel.",
          "receipt_not_requested": "Hendelsen samsvarte med et varsel som ikke ba om en Companion-kvittering."
        },
        "interactionState": {
          "none": "Ingen varslingshandling brukt.",
          "action_used": "Varslingshandling brukt.",
          "notification_cleared": "Varselet er fjernet."
        },
        "deliveryBehavior": {
          "device_default": "Enhetsstandard",
          "info": "Info",
          "warning": "Advarsel",
          "critical": "Kritisk",
          "emergency": "Nød",
          "rule_severity": "Regelens alvorlighet"
        },
        "notificationMode": {
          "silent": "Lydløs",
          "vibrate": "Vibrasjon",
          "sound": "Lyd"
        },
        "messageEditorScope": {
          "device": "Enhet",
          "language": "Språk",
          "event": "Hendelse"
        },
        "resolutionSource": {
          "device_default": "Varslingsenhetens standard",
          "message_editor_rule_severity": "Regelens alvorlighet i Meldingsredigering",
          "fallback_device_default": "Trygg reserve for enhetsstandard",
          "message_editor_device": "Enhetsoverstyring i Meldingsredigering",
          "message_editor_language": "Språkoverstyring i Meldingsredigering",
          "arm_mode": "Øyeblikksbilde av hendelse i aktivert modus",
          "message_editor_device_default": "Eksplisitt enhetsstandard i Meldingsredigering",
          "arm_mode_device_default": "Enhetsstandardpolicy for aktivert modus",
          "message_editor_event": "Hendelsesoverstyring i Meldingsredigering"
        },
        "authorizationResults": {
          "accepted": "Godtatt",
          "rejected": "Avvist"
        },
        "authorizationMethods": {
          "secure_device": "Sikker enhetsgodkjenning",
          "trusted_device": "Eksplisitt klarert enhet",
          "rubise_pin": "RUBISE-PIN"
        }
      },
      "compatibility": {
        "targetType": "Måltype",
        "targetTypes": {
          "generic": "Varslingsmål",
          "mobileApp": "Mobilapp",
          "html5Push": "Nettleserpush (HTML5)",
          "notifyEntity": "Notify-entitet",
          "legacyNotifyService": "Eldre notify-tjeneste",
          "eventOutput": "Hendelsesutgang"
        },
        "outputMode": "Utdatamodus",
        "payloadProfile": "Payload-profil",
        "capabilityCount": "{{count}} funksjoner",
        "capabilityCount_one": "{{count}} funksjon",
        "capabilitiesTitle": "Transportfunksjoner",
        "addTarget": "Legg til varslingsmål",
        "eventOutputSummary": "Utløser en personvernsikker Home Assistant-hendelse i modusen {{mode}} med payload-forhåndsinnstillingen {{preset}}.",
        "capabilitiesHelp": "Innstillingene er begrenset til funksjoner dette målet kan representere. Kontroller for mobillyd, kritisk volum og handlinger som ikke støttes brukes ikke.",
        "eventOutputPrivacy": "Hendelsesutganger eksponerer en avgrenset, personvernsikker konvolutt. De inneholder aldri PIN-koder, handlingstokener, legitimasjon eller rå konfigurasjon av varslingstjenesten.",
        "addEventOutput": "Legg til hendelsesutgang",
        "payloadPreset": "Payload-forhåndsinnstilling"
      },
      "targets": {
        "status": {
          "ready": "Klar",
          "disabled": "Deaktivert",
          "needs_attention": "Krever oppmerksomhet"
        },
        "rubiseApp": "RUBISE App",
        "assignedUser": "Tildelt {{user}}",
        "companionApp": "Companion-appen"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Home Assistant-entitet",
          "manual": "Manuell",
          "keypad": "Tastatur",
          "card_gesture": "Kortgest",
          "esphome_panel": "ESPHome-panel",
          "pin": "PIN",
          "service": "Tjeneste",
          "test": "Test",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "Smart alarmkort",
          "esphome": "ESPHome",
          "manual_test": "Test fra konfigurasjonspanelet"
        },
        "results": {
          "success": "Vellykket",
          "failure": "Feil",
          "failed": "Mislyktes",
          "error": "Feil",
          "accepted": "Godtatt",
          "rejected": "Avvist",
          "expired": "Utløpt",
          "cancelled": "Avbrutt",
          "canceled": "Avbrutt",
          "no_longer_applies": "Gjelder ikke lenger",
          "ok": "OK"
        },
        "reasons": {
          "invalid_pin": "Ugyldig PIN",
          "pin_required": "PIN kreves",
          "code_required": "Kode kreves",
          "locked_out": "Utestengt",
          "lockout": "Utestengt",
          "permission_denied": "Tillatelse nektet",
          "not_allowed": "Ikke tillatt",
          "already_disarmed": "Allerede deaktivert",
          "already_armed": "Allerede aktivert",
          "backend_error": "Backend-feil",
          "ha_unavailable": "Home Assistant utilgjengelig",
          "open_sensors": "Åpne sensorer",
          "location_fix_unconfirmed": "Posisjonen kunne ikke bekreftes"
        },
        "incident_types": {
          "duress": "Tvang",
          "emergency": "Nød",
          "sos_incident": "SOS-hendelse",
          "duress_incident": "Tvangshendelse",
          "alarm_notification": "Alarmvarsel",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "MQTT-bro",
      "description": "Koble RUBISE Home Alarm-tilstand, hendelser, kommandoer og valgfrie sensorhendelser gjennom Home Assistant MQTT.",
      "general": {
        "enable": "Aktiver MQTT-bro",
        "status": "MQTT-status",
        "baseTopic": "Basistopic",
        "baseTopicHelp": "Brukes som standard topic-prefiks. Eksisterende egendefinerte topics overskrives ikke.",
        "qos": "QoS",
        "qosHelp": "MQTT quality of service: 0, 1 eller 2."
      },
      "publishing": {
        "title": "Publisering",
        "availability": "Publiser tilgjengelighet",
        "availabilityTopic": "Topic for tilgjengelighet",
        "state": "Publiser tilstand",
        "stateTopic": "Topic for tilstand",
        "status": "Publiser utvidet status",
        "statusTopic": "Topic for status",
        "events": "Publiser hendelser",
        "eventTopic": "Topic for hendelser",
        "sensorActivity": "Publiser sensoraktivitet",
        "sensorActivityHelp": "Publiserer normalisert sensoraktivitet bare når dette er aktivert.",
        "retainState": "Behold tilstand (retain)",
        "retainStateHelp": "Beholder den siste enkle alarmtilstanden for nye abonnenter.",
        "retainStatus": "Behold status (retain)",
        "retainStatusHelp": "Beholder den siste utvidede status-JSON-en for nye abonnenter.",
        "retainEvents": "Behold hendelser (retain)"
      },
      "commands": {
        "title": "Kommandoer",
        "enable": "Aktiver kommando-topic",
        "enableHelp": "Lar MQTT-payloads be om handlinger for aktivering/deaktivering/status gjennom eksisterende PIN-validering.",
        "commandTopic": "Kommando-topic",
        "requireCode": "Krev PIN for kommandoer",
        "requireCodeHelp": "Anbefalt. PIN-koder logges eller publiseres aldri.",
        "allowArmWithoutCode": "Tillat aktivering uten PIN",
        "allowArmWithoutCodeHelp": "Gjelder bare når PIN-kravet er deaktivert.",
        "allowDisarmWithoutCode": "Tillat deaktivering uten PIN",
        "allowDisarmWithoutCodeHelp": "Frarådes sterkt med mindre brokeren og nettverket ditt er fullt ut pålitelige.",
        "publishResults": "Publiser kommandoresultater",
        "publishResultsHelp": "Publiserer godtatte/nektede resultater uten å eksponere PIN-verdier.",
        "commandResultTopic": "Topic for kommandoresultat",
        "allowedSources": "Tillatte kilder",
        "allowedSourcesHelp": "Kildenavn atskilt med komma. La stå tomt for å tillate alle kilder."
      },
      "sensors": {
        "title": "MQTT-sensorer",
        "enableGeneric": "Aktiver generisk topic for sensorhendelser",
        "enableGenericHelp": "Godtar normaliserte JSON-sensorhendelser på det konfigurerte topicet.",
        "sensorEventTopic": "Topic for sensorhendelser",
        "allowUnknown": "Tillat ukjente sensorer",
        "allowUnknownHelp": "Ukjente MQTT-sensorer kan bare logge aktivitet når dette er aktivert eller automatisk opphøyelse er aktivert.",
        "autoPromote": "Opphøy ukjente sensorer automatisk",
        "autoPromoteHelp": "Oppretter poster i Sensorbehandler for nye MQTT-sensor-ID-er.",
        "ignoreRetained": "Ignorer sensorhendelser som er retained",
        "ignoreRetainedHelp": "Anbefalt. Retained MQTT-sensormeldinger bør vanligvis ikke utløse alarmer.",
        "enableBindings": "Aktiver MQTT-sensorbindinger",
        "enableBindingsHelp": "Abonner på MQTT-tilstandstopic-bindinger fra Sensorbehandler for administrerte sensorer."
      },
      "discovery": {
        "title": "Oppdagelse / Avansert",
        "enable": "Aktiver MQTT-oppdagelse",
        "enableHelp": "Publiser valgfrie MQTT-oppdagelseskonfigurasjoner for eksterne forbrukere eller sekundære Home Assistant-instanser.",
        "prefix": "Oppdagelsesprefiks",
        "publishAlarmPanel": "Publiser oppdagelse av alarmkontrollpanel",
        "publishBinarySensors": "Publiser oppdagelse av binary sensor for kjente sensorer",
        "managedSensorSources": "Kilder for administrerte sensorer",
        "managedSensorSourcesHelp": "MQTT-oppdagelse eksponerer administrerte sensorer i RUBISE Home Alarm, inkludert RF Bridge-, MQTT-, ESPHome-, HA-entitetsbundne og manuelt tillagte sensorer.",
        "sourceMqtt": "MQTT-sensorer",
        "sourceRfBridge": "RF Bridge-sensorer",
        "sourceEsphome": "ESPHome-sensorer",
        "sourceHaEntity": "HA-entitetsbundne sensorer",
        "sourceManual": "Egendefinerte / manuelle sensorer",
        "warning": "MQTT-oppdagelse er ment for eksterne MQTT-forbrukere eller sekundære Home Assistant-instanser. Den kan opprette dupliserte entiteter hvis den er aktivert i samme Home Assistant-instans.",
        "publishSensorActivity": "Publiser tilstandstopics per sensor",
        "publishSensorActivityHelp": "Trengs for at binary sensors fra MQTT-oppdagelse skal få PÅ/AV-tilstandsoppdateringer.",
        "retainDiscovery": "Behold oppdagelseskonfigurasjoner (retain)",
        "retainDiscoveryHelp": "Anbefalt slik at eksterne forbrukere beholder oppdagelseskonfigurasjonen sin ved gjenoppkoblinger.",
        "alarmPanelUnavailable": "Alarmoppdagelse er utilgjengelig så lenge kommandohåndteringen fortsatt krever sikker, PIN-bevisst atferd. Den blir først trygg når MQTT-kommandoer er aktivert og både aktivering og deaktivering uttrykkelig er tillatt uten PIN.",
        "statusWarning": "Advarsel om oppdagelse: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "Oppdagelse av alarmpanel ble hoppet over ({{value}}).",
          "binary_sensor_state_topics_disabled": "Sensoroppdagelse er på, men tilstandstopics per sensor er av, så oppdagede sensorer oppdateres ikke.",
          "skipped_rf_bridge_duplicates": "RF Bridge-sensorer ble hoppet over for å unngå dupliserte entiteter: {{value}}.",
          "stale_discovery_clear_failed": "Gamle oppdagelseskonfigurasjoner kunne ikke fjernes.",
          "discovery_publish_failed": "Oppdagelseskonfigurasjoner som ikke ble publisert: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Test publisering",
        "reload": "Last MQTT-broen inn på nytt",
        "publishDiscovery": "Publiser oppdagelse nå",
        "clearDiscovery": "Fjern oppdagelseskonfigurasjoner"
      },
      "warnings": {
        "security": "MQTT-kommandoer kan styre alarmen. Aktiver kommando-topics bare på en pålitelig broker og et pålitelig nettverk.",
        "commands": "Deaktiveringskommandoer bør kreve en PIN. Publiser aldri retained kommandomeldinger.",
        "retainedEvents": "Retained hendelser kan forvirre abonnenter. La dette være av med mindre du vet at du trenger det."
      },
      "status": {
        "available": "tilgjengelig",
        "unavailable": "MQTT utilgjengelig",
        "disabled": "deaktivert",
        "subscriptions": "{{count}} aktive abonnementer",
        "subscriptions_one": "{{count}} aktivt abonnement",
        "lastError": "Siste feil: {{error}}"
      },
      "errors": {
        "reloadFailed": "Ny innlasting av MQTT-broen mislyktes.",
        "testPublishFailed": "Testpublisering til MQTT mislyktes.",
        "discoveryPublishFailed": "Publisering av MQTT-oppdagelse mislyktes.",
        "discoveryClearFailed": "Fjerning av MQTT-oppdagelse mislyktes."
      },
      "tagReaders": {
        "help": "MQTT-brikkelesere godtar skanninger fra konfigurerte MQTT-topics. En leser identifiserer først en bruker; enhver alarmhandling bruker fortsatt den vanlige alarmpipelinen i RUBISE.",
        "safety": "Ukjente lesere og ukjent legitimasjon ignoreres. Retained MQTT-skanningsmeldinger avvises og teller ikke som mislykkede PIN-forsøk.",
        "saved": "MQTT-brikkeleseren er lagret.",
        "deleted": "MQTT-brikkeleseren er slettet.",
        "saveFailed": "Kunne ikke lagre MQTT-brikkeleseren.",
        "deleteFailed": "Kunne ikke slette MQTT-brikkeleseren.",
        "noTopic": "Ingen topic konfigurert",
        "lastScan": "Siste skanning: {{time}}",
        "name": "Lesernavn",
        "topic": "MQTT-topic",
        "payloadFormat": "Payload-format",
        "payloadFormats": {
          "plain": "Ren tekst",
          "json": "JSON"
        },
        "jsonPath": "JSON-sti",
        "format": "Legitimasjonsformat",
        "formats": {
          "mqttUid": "MQTT-UID",
          "nfcUid": "NFC-UID",
          "rfidUid": "RFID-UID",
          "externalUid": "Ekstern UID"
        },
        "normalization": {
          "label": "Normalisering av UID",
          "raw": "Rå",
          "upperHex": "Hex med store bokstaver",
          "lower": "Tekst med små bokstaver",
          "stripSeparators": "Fjern skilletegn",
          "help": "Normaliser skannede legitimasjonsverdier før de sammenlignes med kjente aliaser."
        },
        "operationMode": "Lesermodus",
        "modes": {
          "authenticatePending": "Autentiser ventende handling",
          "identityOnly": "Bare identifiser",
          "directAction": "Direkte handling"
        },
        "authenticationPolicy": "Autentiseringspolicy",
        "authPolicies": {
          "tagOnly": "Bare brikke",
          "tagThenPin": "Brikke, deretter PIN"
        },
        "directAction": "Direkte handling",
        "directActions": {
          "none": "Ingen direkte handling",
          "armHome": "Aktiver hjemme",
          "armAway": "Aktiver borte",
          "armNight": "Aktiver natt",
          "disarm": "Deaktiver"
        },
        "cooldown": "Ventetid for skanning (sekunder)",
        "empty": "Ingen MQTT-brikkelesere er konfigurert ennå.",
        "add": "Legg til MQTT-brikkeleser",
        "subscriptionCount": "{{count}} abonnementer for brikkelesere",
        "subscriptionCount_one": "{{count}} abonnement for brikkeleser",
        "defaultName": "MQTT-brikkeleser",
        "readerIdentity": "Leseridentitet",
        "scanFormat": "Format for innkommende skanning",
        "authenticationBehavior": "Autentiseringsatferd",
        "safetyTiming": "Sikkerhet og timing",
        "nameHelp": "Vennlig navn som vises i RUBISE Home Alarm.",
        "topicHelp": "Nøyaktig topic som denne leseren publiserer brikkeskanninger til.",
        "payloadFormatHelp": "Velg om leseren sender legitimasjonen som ren tekst eller inne i en JSON-payload. Ren tekst bruker hele payloaden som legitimasjonsverdi.",
        "jsonPathHelp": "JSON-feltet som inneholder den skannede brikken eller UID-en.",
        "formatHelp": "Hvordan RUBISE skal tolke legitimasjonsverdien fra denne leseren.",
        "pendingActionHelp": "En vellykket skanning autoriserer én tillatt handling på Smart alarmkort i 30 sekunder. Administrerte paneler kan også vise en handling først og deretter be om skanningen.",
        "identityOnlyHelp": "Skanninger identifiserer kjent legitimasjon, men endrer ikke alarmtilstanden.",
        "directActionHelp": "Skanninger kan be om den valgte handlingen gjennom den vanlige alarmpipelinen.",
        "authenticationPolicyHelp": "Velg om en brikke alene er nok, eller om denne leseren også krever en PIN.",
        "modeReview": "Denne leseren ble tidligere satt til «{{chosen}}» her, men den fungerer fortsatt som «{{current}}». Hvilken vil du bruke?",
        "useMode": "Bruk: {{mode}}",
        "trustLimit": "Leserens tillit er for lav for denne modusen. Skanninger avvises eller identifiserer bare personen.",
        "directActionSelectHelp": "Handling som skal etterspørres når denne leseren er i modusen Direkte handling.",
        "cooldownHelp": "Ignorer gjentatte skanninger av den samme legitimasjonen fra denne leseren i denne tiden.",
        "trust": {
          "trusted": "Klarert",
          "untrusted": "Ikke klarert",
          "enrollmentOnly": "Bare registrering"
        },
        "deleteReader": "Slett leser"
      },
      "diagnostics": {
        "title": "MQTT-diagnostikk",
        "description": "Inspiser brohelse, abonnementer, mottatte payload-byte, bindingsbeslutninger og sensorpipelinen uten å endre alarmtilstanden.",
        "bridgeHealth": "Brohelse",
        "bridge": "MQTT-bro",
        "bridgeEnabled": "Bro aktivert",
        "haMqtt": "Home Assistant MQTT",
        "subscriptions": "Alle abonnementer",
        "bindingSubscriptions": "Topics for sensorbindinger",
        "tagSubscriptions": "Topics for brikkelesere",
        "commandSubscription": "Kommandoabonnement",
        "lastMessage": "Siste MQTT-melding",
        "activeBindings": "MQTT-sensorbindinger",
        "topic": "Topic",
        "expectedActive": "Forventet aktiv/åpen",
        "expectedInactive": "Forventet inaktiv/lukket",
        "lastResult": "Siste resultat",
        "inspect": "Inspiser",
        "listenNext": "Lytt i nærheten",
        "testPayload": "Testdata",
        "openSensor": "Åpne Sensorer",
        "noBindings": "Ingen MQTT-tilstandsbindinger er konfigurert.",
        "liveInspector": "Direkte meldingsinspektør",
        "listening": "Lytter",
        "notListening": "Lytter ikke",
        "scope": "Lytteomfang",
        "scopeConfigured": "Konfigurert bindingstrafikk",
        "scopeBinding": "Valgt binding og topics i nærheten",
        "scopeAllRubise": "All trafikk på RUBISE-basistopicet",
        "binding": "Sensorbinding",
        "duration": "Varighet",
        "startListening": "Start lytting",
        "stopListening": "Stopp lytting",
        "clear": "Tøm diagnostikk",
        "listeningUntil": "Den midlertidige lytteren stopper kl. {{time}}.",
        "noEvents": "Ingen MQTT-meldinger er observert i denne diagnostikkbufferen.",
        "dryRun": "Tørrkjøring",
        "simulateRetained": "Evaluer som en retained melding",
        "evaluate": "Evaluer",
        "wouldAccept": "Denne payloaden ville blitt godtatt.",
        "wouldReject": "Denne payloaden ville blitt avvist.",
        "noPublishNoAlarm": "Denne testen publiserer ikke MQTT, oppdaterer ikke sensoren og påvirker ikke alarmen.",
        "rawPayload": "Rå payload",
        "escapedPayload": "Payload med escape-tegn",
        "hexPreview": "Hex-byte",
        "payloadLength": "Payload-lengde",
        "normalizedPayload": "Normalisert payload",
        "expectedValues": "Forventede verdier",
        "mappingResult": "Kartleggingsresultat",
        "generatedCommands": "Testkommandoer klare til å kopieres",
        "windowsCmd": "Windows Ledetekst",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Windows Ledetekst fjerner ikke enkle anførselstegn. Bruk -m OPEN, ikke -m 'OPEN', ellers blir apostrofene en del av MQTT-payloaden.",
        "retained": "retained",
        "notRetained": "ikke retained",
        "bindingMatched": "Samsvarte med binding {{id}}",
        "noBindingMatched": "Ingen binding samsvarte med dette topicet",
        "closestTopic": "Nærmeste konfigurerte topic: {{topic}}",
        "sensitivePayloadHidden": "Sensitiv payload skjult",
        "loadFailed": "Kunne ikke laste MQTT-diagnostikken.",
        "listenFailed": "Kunne ikke starte MQTT-diagnostikklytteren.",
        "stopFailed": "Kunne ikke stoppe MQTT-diagnostikklytteren.",
        "evaluateFailed": "Kunne ikke evaluere denne MQTT-payloaden.",
        "clearFailed": "Kunne ikke tømme MQTT-diagnostikken.",
        "health": {
          "healthy": "Frisk",
          "never_received": "Venter på første melding",
          "repeated_unmapped_payloads": "Payloads er ikke kartlagt",
          "subscription_missing": "Ikke abonnert",
          "binding_conflict": "Topic-konflikt",
          "sensor_disabled": "Sensor deaktivert",
          "binding_disabled": "Binding deaktivert"
        },
        "results": {
          "observed": "Observert",
          "accepted": "Godtatt",
          "rejected": "Avvist",
          "passed": "Bestått",
          "failed": "Mislyktes",
          "changed": "Endret",
          "unchanged": "Uendret",
          "submitted": "Sendt",
          "presentation_only": "Bare presentasjon",
          "not_reached": "Ikke nådd",
          "not_run_dry_test": "Ikke kjørt i tørrtest",
          "absent": "Fraværende",
          "ignored": "Ignorert"
        },
        "reasons": {
          "invalid_payload": "Payloaden kunne ikke dekodes eller tolkes.",
          "payload_not_mapped": "Den normaliserte verdien samsvarer ikke med noen av bindingens konfigurerte verdier.",
          "sensor_id_mismatch": "Sensor-ID-en i det delte topicet tilhører en annen binding.",
          "retained_message_ignored": "Sikkerhetspolicyen for retained meldinger avviste denne meldingen.",
          "topic_not_matched": "Topicet samsvarer ikke nøyaktig med en konfigurert binding.",
          "internal_error": "Sensorbehandlingspipelinen mislyktes på en trygg måte.",
          "duplicate_state": "Sensoren gjentok tilstanden den allerede hadde rapportert.",
          "auto_clear": "Sensoren gikk tilbake til i ro etter sin forsinkelse for i ro.",
          "retrigger_suppressed": "En gjentakelse av samme hendelse innenfor gjentakelsesvinduet.",
          "retained_state_only": "En retained melding satte gjeldende tilstand uten å utløse.",
          "state_field_absent": "Meldingen har ikke noe tilstandsfelt (for eksempel en oppdatering med bare batteri), så sensortilstanden er uendret."
        },
        "stages": {
          "message_received": "Melding mottatt",
          "binding_match": "Topic samsvarte med binding",
          "binding_enabled": "Binding aktivert",
          "payload_decode": "UTF-8-dekoding",
          "retained_policy": "Policy for retained meldinger",
          "payload_parse": "Tolkning av payload",
          "sensor_id_match": "Sensor-ID i delt topic",
          "normalization": "Normalisering",
          "payload_mapping": "Kartlegging av payload",
          "activity_coalescing": "Sammenslåing av aktivitetshistorikk",
          "sensor_pipeline": "Kanonisk sensorpipeline",
          "state_field": "Tilstandsfelt",
          "payload_size": "Payload-størrelse"
        },
        "pipelineResult": "Sensorpipeline",
        "submittedToPipeline": "Sendt til den vanlige sensorpipelinen for alarm",
        "notSubmittedToPipeline": "Ikke sendt",
        "overviewHelp": "Inspiser abonnementer for sensorbindinger, nylige kartleggingsresultater og trygg payload-diagnostikk.",
        "openDiagnostics": "Åpne Diagnostikk",
        "identicalRepeated": "{{count}} identiske avviste meldinger observert; vist som én avgrenset diagnostikkpost.",
        "identicalRepeated_one": "{{count}} identisk avvist melding observert; vist som én avgrenset diagnostikkpost.",
        "qos": "QoS",
        "scopeTopic": "Ett topic",
        "durationMinutes": "{{count}} min.",
        "durationMinutes_one": "{{count}} min"
      }
    },
    "mqttManager": {
      "title": "MQTT-behandler",
      "subtitle": "Konfigurer den valgfrie MQTT-broen for publisering av tilstand, sikre kommandoer, inntak av sensorhendelser, bindinger per sensor og oppdagelse.",
      "sections": {
        "overview": "Oversikt",
        "publishing": "Publisering",
        "commands": "Kommandoer",
        "sensors": "Sensorer",
        "discovery": "Oppdagelse",
        "advanced": "Avansert",
        "tagReaders": "Brikkelesere",
        "help": "Hjelp",
        "diagnostics": "Diagnostikk"
      },
      "fields": {
        "securityEvents": "Publiser sikkerhetshendelser",
        "integrationEvents": "Publiser integrasjonshendelser",
        "schema": "MQTT-skjema",
        "topicSummary": "Topic-sammendrag",
        "commandExample": "Kommandoeksempel",
        "sensorEventExample": "Eksempel på sensorhendelse"
      },
      "warnings": {
        "mqttUnavailable": "For å gjøre MQTT tilgjengelig, konfigurer Home Assistants MQTT-integrasjon med en broker, og bruk deretter Last MQTT-broen inn på nytt her.",
        "commandTopicEnabled": "MQTT-kommandoer kan styre alarmen. Bruk dette bare med en pålitelig broker og et pålitelig nettverk.",
        "commandsWithoutPin": "Kommandoer uten PIN er mindre trygge. Krev PIN med mindre kilden er fullt ut pålitelig.",
        "disarmWithoutPin": "Deaktivering uten PIN er utrygt med mindre brokeren og nettverket ditt er strengt pålitelige.",
        "genericSensorEvents": "Generiske MQTT-sensorhendelser går inn i den vanlige sensorpipelinen for alarm.",
        "unknownSensors": "Ukjente MQTT-sensorer er tillatt. Gå nøye gjennom kildenavn og ID-er.",
        "autoPromoteSensors": "Automatisk opphøyelse kan opprette administrerte sensorer fra nye MQTT-ID-er.",
        "retainEvents": "Retained hendelsesmeldinger kan forvirre abonnenter og bør vanligvis forbli deaktivert.",
        "discoveryEnabled": "MQTT-oppdagelse er avansert og kan opprette dupliserte entiteter i denne Home Assistant-instansen."
      },
      "actions": {
        "openMqttManager": "Åpne MQTT-behandler",
        "openSensors": "Konfigurer sensorbindinger i Sensorer"
      },
      "status": {
        "bridge": "MQTT-bro",
        "baseTopic": "Basistopic",
        "stateTopic": "Tilstands-topic",
        "commandTopic": "Kommando-topic",
        "genericSensorTopic": "Generisk sensor-topic",
        "sensorBindings": "Sensorbindinger",
        "discovery": "Oppdagelse",
        "reloaded": "Ny innlasting av MQTT-broen er forespurt.",
        "testPublished": "Testpublisering til MQTT er forespurt.",
        "discoveryPublished": "Publisering av MQTT-oppdagelse er forespurt.",
        "discoveryCleared": "Fjerning av MQTT-oppdagelse er forespurt."
      },
      "help": {
        "commands": {
          "summary": "PIN-verdier publiseres aldri tilbake av RUBISE Home Alarm. Kommando-payloads valideres av den eksisterende alarmlogikken.",
          "title": "Kommandoer og kommandoresultater",
          "description": "Abonner først på resultat-topicet, og publiser deretter en forespørsel. Støttede kommandoer er PING, STATUS, ARM_HOME, ARM_AWAY, ARM_NIGHT, ARM_VACATION, ARM_CUSTOM_BYPASS og DISARM.",
          "choose": "Kommandoeksempel",
          "code": "RUBISE-brukerens PIN beholdes som en streng i anførselstegn slik at innledende nuller bevares. PING og STATUS trenger den ikke.",
          "requestId": "Korrelasjonsverdi generert av klienten som kopieres inn i kommandoresultatet.",
          "source": "Stabilt klientnavn som brukes i revisjonskontekst og valgfri filtrering på Tillatte kilder.",
          "resultsTitle": "Håndtering av resultat",
          "results": "accepted rapporterer om RUBISE brukte forespørselen. Et avvist resultat inneholder en trygg årsak og gjeldende utestengelsesstatus.",
          "enabled": "Kommandoabonnementet er for øyeblikket aktivert.",
          "disabled": "Kommandoabonnementet er for øyeblikket deaktivert. Aktiver det under Kommandoer før du tester.",
          "denials": "Vanlige årsaker til avslag er invalid_payload, unknown_command, missing_code, invalid_code, lockout_active, mode_disabled, not_allowed, source_not_allowed og retained_message_ignored."
        },
        "sensors": "Generisk sensor_event godtar normalisert JSON. MQTT-bindinger per sensor konfigureres på hver administrert sensor i fanen Sensorer.",
        "advanced": "Disse verdiene vises for MQTT-klienter og diagnostikk. Dataverdier, modusnøkler, hendelsesnavn og topic-navn forblir tekniske.",
        "securityEvents": "Publiser livssyklushendelser for alarm/sikkerhet, som utestengelse, SOS og avslag på kommandoer, når de er tilgjengelige.",
        "integrationEvents": "Publiser utvalgte bro-/integrasjonshendelser, som RF Bridge- eller ESPHome-aktivitet, når det er aktivert.",
        "intro": "Lær hvordan du kobler MQTT-klienter til brokeren som Home Assistant bruker, forstå RUBISE-topics, og bygg trygge kommandoer, sensorhendelser, bindinger og brikkeskanninger.",
        "platform": "Eksempelformat",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Linux / macOS-shell",
          "raw": "Rå payload eller topic"
        },
        "bridgeAvailable": "MQTT tilgjengelig · {{count}} aktive abonnementer",
        "bridgeAvailable_one": "MQTT tilgjengelig · {{count}} aktivt abonnement",
        "bridgeUnavailable": "MQTT er utilgjengelig eller frakoblet",
        "copy": "Kopier",
        "copied": "Kopiert",
        "copyLabel": "Kopier {{label}}",
        "copySuccess": "MQTT-eksemplet er kopiert.",
        "copyFailed": "Nettleseren kunne ikke kopiere dette MQTT-eksemplet.",
        "broker": {
          "title": "Oppsett av broker og tilkobling",
          "description": "En MQTT-broker er meldingsserveren som deles av Home Assistant, RUBISE og MQTT-klienter. RUBISE bruker Home Assistants MQTT-integrasjon; den kobler ikke direkte til brokeren og lagrer ikke brokerlegitimasjon.",
          "whereTitle": "Hvor brokeren kjører",
          "whereBody": "Bruk tillegget Mosquitto Broker i Home Assistant OS, en annen pålitelig maskin på det lokale nettverket, eller en annen broker som allerede er konfigurert for Home Assistant.",
          "addressTitle": "Hvilken adresse du skal bruke",
          "addressBody": "127.0.0.1 betyr maskinen som kjører mosquitto_pub. Fra en annen datamaskin bruker du brokermaskinens LAN-vertsnavn eller IP-adresse.",
          "integrationTitle": "Tilkobling til Home Assistant",
          "integrationBody": "Konfigurer Innstillinger → Enheter og tjenester → MQTT med brokerens vert, port, autentisering og TLS-innstillinger. MQTT-behandler blir tilgjengelig etter at Home Assistant har koblet til.",
          "securityTitle": "Porter og sikkerhet",
          "securityBody": "Port 1883 betyr vanligvis ukryptert MQTT og 8883 betyr vanligvis MQTT over TLS, men bruk verdiene som er konfigurert på brokeren din. Hold kommando-topics på et pålitelig nettverk.",
          "stepInstall": "Installer eller identifiser MQTT-brokeren og opprett legitimasjon i henhold til brokerens dokumentasjon.",
          "stepIntegration": "Koble Home Assistants MQTT-integrasjon til den brokeren og bekreft at den er tilgjengelig.",
          "stepEnable": "Aktiver MQTT-broen i RUBISE, og aktiver deretter bare de innkommende funksjonene du har tenkt å bruke.",
          "stepSubscribe": "Abonner på et status- eller resultat-topic før du publiserer en testforespørsel.",
          "authNote": "Autentiserte klienter kan trenge -u <USERNAME> og klientens alternativ for sikkert passord. Legg bare til TLS-alternativer som --cafile når brokeren krever det. RUBISE lagrer aldri disse klientargumentene."
        },
        "topics": {
          "title": "Topics og meldingsretning",
          "description": "Et topic er den navngitte kanalen som utgivere og abonnenter bruker. Disse verdiene følger den gjeldende RUBISE-konfigurasjonen.",
          "purpose": "Formål",
          "topic": "Gjeldende topic",
          "direction": "Retning",
          "behavior": "Atferd",
          "availability": "Tilgjengelighet",
          "availabilityDescription": "Retained online/offline-tilstand for broen.",
          "state": "Enkel tilstand",
          "stateDescription": "Retained maskinlesbar alarmtilstand.",
          "status": "Utvidet status",
          "statusDescription": "Retained JSON-status for dashbord og paneler.",
          "events": "Hendelsesstrøm",
          "eventsDescription": "Ikke-retained alarm-, sikkerhets-, integrasjons- og valgfrie sensorhendelser.",
          "commands": "Kommandoer",
          "commandsDescription": "Ikke-retained forespørsler som RUBISE mottar og validerer.",
          "commandResults": "Kommandoresultater",
          "commandResultsDescription": "Ikke-retained godtatt eller nektet resultat, korrelert via request_id.",
          "sensorEvents": "Generiske sensorhendelser",
          "sensorEventsDescription": "Ikke-retained normalisert sensor-JSON som RUBISE mottar.",
          "retainWarning": "Bruk retain for tilgjengelighet, tilstand og status når et gjeldende øyeblikksbilde er nyttig. Bruk aldri retain for kommandoer, generiske sensorhendelser eller brikkeskanninger."
        },
        "direction": {
          "inbound": "Klient → RUBISE",
          "outbound": "RUBISE → broker"
        },
        "genericSensors": {
          "title": "Generiske sensorhendelser",
          "description": "Bruk sensor_event når utgiveren kan sende et komplett normalisert sensorobjekt som inneholder en ID, type, hendelse og tilstand.",
          "enabled": "Inntak av generiske sensorhendelser er for øyeblikket aktivert.",
          "disabled": "Inntak av generiske sensorhendelser er for øyeblikket deaktivert. Aktiver det under Sensorer før du tester.",
          "distinction": "Generiske sensorhendelser beskriver allerede en normalisert RUBISE-hendelse. Bindinger per sensor oversetter i stedet en enhets eksisterende enkle tilstandspayload til den normaliserte formen."
        },
        "bindings": {
          "title": "MQTT-bindinger per sensor",
          "description": "MQTT-tilstandsbindinger konfigureres på administrerte sensorer i fanen Sensorer. De abonnerer på et eksisterende enhets-topic og oversetter dets tekst- eller JSON-tilstand til en RUBISE-sensorhendelse.",
          "openSensors": "Åpne Sensorer",
          "stepNew": "For en ny MQTT-sensor, åpne Sensorer → MQTT-sensorer → Legg til MQTT-sensor.",
          "stepExisting": "For en eksisterende administrert sensor, rediger den og legg til en MQTT-tilstandstopic-binding.",
          "stepConfigure": "Angi nøyaktig topic, payload-format, QoS, godtatte verdier, JSON-stier og policy for retained meldinger.",
          "stepReload": "Lagre sensoren og last MQTT-broen inn på nytt når et endret abonnement ikke er aktivt ennå.",
          "choose": "Konfigurert binding",
          "topic": "Nøyaktig topic",
          "format": "Format og QoS",
          "acceptedActive": "Verdier for åpen / aktiv",
          "acceptedInactive": "Verdier for lukket / inaktiv",
          "paths": "JSON-stier: state={{state}}, sensor-ID={{id}}, påkrevd ID={{match}}. Dette er enkle punktum-stier, ikke full JSONPath.",
          "mapping": "Lister over tekstpayloads er nøyaktige og skiller mellom store og små bokstaver. Kontaktsensorer kartlegger åpen/lukket-verdier til kontakttilstander; bevegelses- og andre sensorer kartlegger konfigurerte aktiv/inaktiv-verdier ut fra den administrerte sensortypen.",
          "observability": "Avviste binding-payloads utløser aldri alarmen. Trygge årsaker logges, og MQTT_SENSOR_EVENT_REJECTED sendes ut på hendelsesstrømmen når hendelsespublisering er tilgjengelig; PIN-koder og legitimasjonshemmeligheter tas ikke med.",
          "noBindings": "Ingen MQTT-tilstandsbindinger er konfigurert. Bruk Åpne Sensorer for å opprette en, og kom deretter tilbake hit for tilpassede eksempler.",
          "bridgeDisabled": "MQTT-broen er deaktivert.",
          "globalDisabled": "Globale MQTT-sensorbindinger er deaktivert.",
          "sensorDisabled": "Den administrerte sensoren er deaktivert.",
          "bindingDisabled": "Denne bindingen er deaktivert.",
          "topicMissing": "Denne bindingen har ikke noe topic.",
          "wildcardTopic": "Jokertegn-topics er ikke tillatt for sensorbindinger.",
          "reservedTopic": "Dette topicet er i konflikt med et reservert RUBISE-topic.",
          "ready": "Denne bindingen er kvalifisert for abonnement.",
          "qos": "QoS"
        },
        "readers": {
          "title": "MQTT-brikkelesere",
          "description": "En brikkeleser abonnerer på ett nøyaktig topic og presenterer legitimasjon for det samlede identitetssystemet. Den er ikke det samme som alarmens kommando-topic.",
          "choose": "Konfigurert leser",
          "topic": "Nøyaktig skanne-topic",
          "payload": "Payload-format og JSON-sti",
          "mode": "Lesermodus",
          "policy": "Autentisering og normalisering",
          "noReaders": "Ingen MQTT-brikkelesere er konfigurert. Legg til en under Brikkelesere for å generere et tilpasset eksempel.",
          "safety": "Ukjent legitimasjon gjør ingenting som standard. Retained skanninger avvises, gjentatte hendelses-ID-er og ventetider hindrer duplikater, og enhver alarmhandling bruker fortsatt den vanlige autorisasjonspipelinen."
        },
        "examples": {
          "subscribeStatus": "Abonner på utvidet status",
          "subscribeResults": "Abonner på kommandoresultater",
          "publishCommand": "Publiser valgt kommando",
          "publishSensorEvent": "Publiser generisk sensorhendelse",
          "publishBindingActive": "Publiser bindingstilstand for åpen eller aktiv",
          "publishBindingInactive": "Publiser bindingstilstand for lukket eller inaktiv",
          "publishTagScan": "Publiser brikkeskanning"
        },
        "rejections": {
          "reason": "Årsak",
          "meaning": "Betydning",
          "action": "Hva du bør sjekke",
          "effect": "Effekt på alarmen",
          "invalidPayload": "Tolkning av JSON eller payload mislyktes.",
          "notMapped": "Den observerte tilstanden samsvarte ikke med noen av de konfigurerte payload-listene.",
          "idMismatch": "En JSON-melding i et delt topic tilhører en annen sensor-ID.",
          "retained": "Brokeren merket meldingen som retained, og sikkerhetspolicyen avviste den.",
          "internal": "Den normaliserte sensorpipelinen var utilgjengelig, eller behandlingen mislyktes.",
          "noSubscription": "Intet abonnement",
          "noSubscriptionMeaning": "RUBISE mottok aldri meldingen fordi broen, den globale bindingen, sensoren, bindingen eller topicet er inaktivt.",
          "checkJson": "Valider JSON og de konfigurerte punktum-stiene.",
          "checkLists": "Match stavemåte og store/små bokstaver nøyaktig mot godtatte verdier.",
          "checkId": "Kontroller json_sensor_id_path og match_sensor_id.",
          "publishWithoutRetain": "Publiser uten retain-flagget.",
          "checkLogs": "Gå gjennom trygge Home Assistant-logger og brotilgjengelighet.",
          "reload": "Aktiver alle porter, bruk et nøyaktig topic som ikke er reservert, og last broen inn på nytt.",
          "noTrigger": "Avvist; ingen alarmutløsning.",
          "intentionalIgnore": "Ignorert for denne bindingen.",
          "notReceived": "Ingen hendelse når sensorpipelinen."
        },
        "troubleshooting": {
          "title": "Feilsøking og sikkerhet",
          "unavailable": "MQTT utilgjengelig betyr at Home Assistant ikke er koblet til en broker, eller at MQTT-integrasjonen ikke er lastet.",
          "noResult": "Hvis kommandoer ikke gir noe resultat: abonner først, verifiser de nøyaktige gjeldende topics, aktiver kommandoresultater og bekreft at kilden er tillatt.",
          "invalidPayload": "Bruk ekte JSON i produksjon. PowerShell-brukere bør foretrekke ConvertTo-Json for å unngå at anførselstegn fjernes.",
          "retained": "Fjern retained kommando-, sensor- eller skannemeldinger fra brokeren før du kobler til klienter på nytt.",
          "reload": "Last MQTT-broen inn på nytt etter å ha endret topics, bindinger, lesere eller oppdagelsesinnstillinger når abonnementer ikke oppdateres.",
          "privacy": "RUBISE tar ikke med PIN-verdier, rå legitimasjon eller brokerpassord i publiserte resultater eller vanlig diagnostikk."
        }
      },
      "errors": {
        "actionFailed": "MQTT-handlingen mislyktes."
      },
      "modern": {
        "editReader": "Rediger leser",
        "attention": "Krever oppmerksomhet",
        "bridgeHealth": "Brohelse",
        "section": "Seksjon i MQTT-behandler",
        "subscriptions": "Abonnementer",
        "inbound": "Innkommende funksjoner",
        "security": "Sikkerhetsstilling",
        "outbound": "Utgående publisering",
        "summary": "Operativt sammendrag for MQTT",
        "collapseReader": "Skjul leserinnstillinger",
        "outboundHelp": "Tilstands- og hendelseskanaler som RUBISE publiserer.",
        "noAttention": "Ingen MQTT-konfigurasjonsadvarsler krever oppmerksomhet.",
        "attentionHelp": "Innstillinger eller kjøretidsforhold som er verdt å gå gjennom.",
        "securityHelp": "Beskyttelser med stor virkning og valgfri oppdagelsesatferd.",
        "schemaHelp": "Gjeldende MQTT-skjema for RUBISE og konfigurert topic-register.",
        "bridgeHealthHelp": "Tilgjengelighet for Home Assistant MQTT og gjeldende tilkoblingssammendrag for RUBISE.",
        "advancedDescription": "Inspiser det aktive skjemaet, topic-registeret og trygge payload-eksempler.",
        "tagReadersDescription": "Administrer pålitelige MQTT-legitimasjonslesere uten å eksponere legitimasjonsverdier.",
        "sensorsDescription": "Motta normaliserte sensorhendelser og administrer MQTT-tilstandsbindinger per sensor.",
        "inboundHelp": "Kommandoer, sensorhendelser, bindinger og legitimasjonslesere som RUBISE godtar.",
        "discoveryDescription": "Publiser valgfrie MQTT Discovery-entiteter i Home Assistant og velg kvalifiserte kilder for administrerte sensorer.",
        "publishingDescription": "Velg hvilke tilstands- og hendelsesstrømmer fra RUBISE som publiseres og hvordan retained tilstand håndteres.",
        "overviewDescription": "Se brohelse, utgående publisering, innkommende kontroller og sikkerhetsinnstillinger med et blikk.",
        "commandsDescription": "Styr alarmen gjennom et pålitelig MQTT-kommando-topic med den eksisterende autorisasjonspipelinen."
      },
      "sensorsTab": {
        "add": "Legg til MQTT-sensor",
        "turnOn": "Slå på",
        "listTitle": "MQTT-sensorer",
        "online": "Online",
        "offline": "Offline",
        "silent": "Stille",
        "tamper": "Sabotasje",
        "healthSensors": "MQTT-sensorer",
        "listen": "Lytt",
        "lowBatteryCount": "Lavt batteri",
        "healthTitle": "Sensorhelse",
        "state": "Tilstand: {{value}}",
        "edit": "Rediger i Sensorer",
        "battery": "Batteri {{value}} %",
        "batteryLow": "Lavt batteri {{value}} %",
        "open": "Åpne MQTT-sensorer",
        "lastMessage": "Siste melding: {{value}}",
        "importZigbee2mqtt": "Importer fra Zigbee2MQTT",
        "genericTitle": "Avansert: delt topic for sensorhendelser",
        "empty": "Ingen MQTT-sensorer ennå. Bruk Legg til MQTT-sensor.",
        "healthHelp": "Online-tilstand, batteri og stillhet for MQTT-sensorer.",
        "inputOff": "MQTT-sensorinndata er av, så MQTT-sensorer ignoreres.",
        "summary": "Sensorer: {{sensors}} · Online: {{online}} · Offline: {{offline}} · Krever oppmerksomhet: {{attention}}",
        "description": "Sensorer som rapporterer via MQTT, med helsetilstand. Legg til sensorer her eller i Sensorer."
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "Aktiver borte",
          "arm_home": "Aktiver hjemme",
          "arm_night": "Aktiver natt",
          "arm_vacation": "Aktiver ferie",
          "arm_custom_bypass": "Aktiver tilpasset omgåelse",
          "disarm": "Deaktiver"
        },
        "compatible": "Kompatibel",
        "title": "Kommandoformat",
        "strict": "Streng (RUBISE)",
        "shellExample": "Test fra kommandolinjen",
        "haExample": "Home Assistant MQTT-alarmpanel",
        "stateNames": "Tilstandsnavn på tilstands-topicet",
        "help": "Velg hva kommando-topicet godtar.",
        "payloadNames": "Kommandonavn (la stå tomt for standardnavnene)",
        "disarmNeedsCode": "I kompatibel modus krever deaktivering alltid en kode.",
        "stateNamesHelp": "La stå tomt for å publisere Home Assistants tilstandsnavn (armed_away, disarmed…). Angi bare et navn hvis tastaturet ditt forventer et annet.",
        "strictHelp": "Hver aktivering eller deaktivering må inneholde en forespørsels-ID og et utløpstidspunkt. Gjentatte eller sene meldinger avvises. Bruk dette for dine egne automatiseringer og RUBISE-enheter.",
        "compatibleHelp": "Godtar det standard MQTT-alarmtastaturer sender: ren ARM_AWAY eller DISARM, eller JSON med command og code. Bruk dette for Home Assistants MQTT-alarmpanel, tastaturer i Alarmo-stil og veggbrett.",
        "compatibleRisk": "Alle som kan publisere til dette topicet kan prøve kommandoer. Deaktivering krever alltid en kode i denne modusen, og feil koder teller mot PIN-utestengelsen. Beskytt brokeren din med brukernavn og passord."
      },
      "getStarted": {
        "fix": {
          "zones": "Åpne Soner",
          "haMqtt": "Sett opp MQTT",
          "broker": "Åpne MQTT-innstillinger"
        },
        "status": {
          "broker": "Broker frakoblet",
          "haMqtt": "Home Assistants MQTT-integrasjon er ikke satt opp"
        },
        "steps": {
          "input": "MQTT-sensorinndata på",
          "haMqtt": "Home Assistant MQTT-integrasjon",
          "sensors": "MQTT-sensorer lagt til: {{count}}",
          "sensors_one": "MQTT-sensorer lagt til: {{count}}",
          "broker": "Tilkoblet MQTT-brokeren",
          "zones": "Sensorer i en sone: {{count}} av {{total}}",
          "zones_one": "Sensorer i en sone: {{count}} av {{total}}"
        },
        "title": "Kom i gang med MQTT-sensorer",
        "help": {
          "input": "Slår på MQTT-broen og bindinger per sensor.",
          "sensors": "Det guidede oppsettet lytter mens du utløser hver sensor.",
          "haMqtt": "Legg til MQTT-integrasjonen under Innstillinger → Enheter og tjenester.",
          "broker": "Kontroller at brokeren kjører og at MQTT-integrasjonen kan logge inn.",
          "zones": "En sensor uten sone teller i alle aktiveringsmoduser."
        },
        "description": "Noen få steg fra ingen MQTT til sensorer som beskytter hjemmet ditt."
      }
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge intern",
      "externalRfBridge": "RF Bridge ekstern",
      "mqtt": "MQTT",
      "haEntity": "HA-entitet",
      "custom": "Egendefinert",
      "unknown": "Ukjent",
      "unmanaged": "Uadministrert",
      "camera": "Kamera"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Deaktivert",
        "arming": "Aktiverer",
        "arming_home": "Aktiverer hjemme",
        "arming_away": "Aktiverer borte",
        "armed_home": "Aktivert hjemme",
        "armed_away": "Aktivert borte",
        "armed_night": "Aktivert natt",
        "armed_vacation": "Aktivert ferie",
        "armed_custom_bypass": "Aktivert tilpasset omgåelse",
        "pending": "Inngangsforsinkelse",
        "triggered": "Utløst",
        "unavailable": "Utilgjengelig",
        "unknown": "Ukjent",
        "lockedOut": "Utestengt"
      },
      "actions": {
        "armHome": "Aktiver hjemme",
        "armAway": "Aktiver borte",
        "armNight": "Aktiver natt",
        "armVacation": "Aktiver ferie",
        "armCustomBypass": "Aktiver tilpasset",
        "disarm": "Deaktiver",
        "clear": "Tøm",
        "enter": "Enter",
        "backspace": "Slett",
        "history": "Historikk",
        "guidedTest": "Kjør guidet alarmtest"
      },
      "timers": {
        "exit_delay": "Utgangsforsinkelse",
        "entry_delay": "Inngangsforsinkelse",
        "trigger_timeout": "Tidsavbrudd for utløsing",
        "lockout": "PIN-utestengelse"
      },
      "messages": {
        "ready": "Klar",
        "readyToArm": "Klar til å aktivere",
        "sensorsActive": "{{count}} sensorer aktive",
        "sensorsActive_one": "{{count}} sensor aktiv",
        "noModesEnabled": "Ingen aktiveringsmoduser er slått på. Konfigurer moduser i RUBISE Home Alarm.",
        "enterPin": "Skriv inn PIN",
        "pinRequired": "PIN kreves",
        "wrongPin": "Feil PIN",
        "pinLocked": "PIN låst",
        "commandAccepted": "Kommando godtatt",
        "commandUnavailable": "Kommando utilgjengelig",
        "commandNotAllowed": "Kommando ikke tillatt",
        "missingCode": "PIN kreves",
        "invalidPayload": "Ugyldig kommando-payload",
        "triggeredBy": "Utløst av {{sensor}}",
        "recentActivity": "Nylig aktivitet",
        "activeSensors": "Aktive sensorer",
        "lastAction": "Siste handling",
        "sourceHealth": "Kildestatus",
        "configError": "Konfigurer en alarm_control_panel-entitet for dette kortet.",
        "eventsUnavailable": "Direkteoppdateringer er utilgjengelige; polling som reserveløsning kan være nødvendig.",
        "safetyGestureEnabled": "Sikkerhetsgest aktivert"
      },
      "editor": {
        "layout": "Layout",
        "autoProfile": "Automatisk profil",
        "updateMode": "Oppdateringsmodus",
        "pinEntryMode": "PIN-inntastingsmodus",
        "showRecentSensors": "Vis nylige sensorer",
        "showActiveSensors": "Vis aktive sensorer",
        "showZones": "Vis soner",
        "showSourceHealth": "Vis kildestatus",
        "sosEnabled": "Sikkerhetsgest",
        "sosGesture": "Gest",
        "sosHoldSeconds": "Holdetid i sekunder",
        "activityTimeFormat": {
          "label": "Aktivitetstid",
          "elapsed": "Hvor lenge siden",
          "clock": "Klokkeslett",
          "both": "Begge"
        },
        "moreViewMode": {
          "label": "Visning av flere detaljer",
          "takeover": "Kortskjerm",
          "dialog": "Popup"
        },
        "iconUrl": {
          "label": "Egendefinert ikon-URL",
          "description": "Valgfri bilde-URL. Hvis den ikke er tilgjengelig, brukes RUBISE-emblemet."
        },
        "hiddenAction": {
          "title": "Skjult handling",
          "enabled": "Aktiver skjult handling",
          "description": "Valgfri skjult gest for nød-/SOS-handlinger uten å vise en synlig SOS-knapp.",
          "gesture": "Gest",
          "gestures": {
            "disabled": "Deaktivert",
            "cornerTopLeft": "Hold øverst til venstre",
            "cornerTopRight": "Hold øverst til høyre",
            "cornerBottomLeft": "Hold nederst til venstre",
            "cornerBottomRight": "Hold nederst til høyre",
            "holdDisarm": "Hold Deaktiver",
            "holdPinButton": "Hold en tastaturknapp"
          },
          "holdSeconds": "Holdetid",
          "pinButton": "Tastaturknapp",
          "confirm": "Krev bekreftelse",
          "disarmWarning": "Hvis Deaktiver åpner PIN-bekreftelse, konfigurer en gest med tastaturknapp som reserve."
        },
        "language": {
          "label": "Språk",
          "auto": "Auto",
          "description": "Auto følger språket i RUBISE-panelet når det er tilgjengelig, deretter språket i Home Assistant, med engelsk som reserve."
        }
      },
      "pin": {
        "code": "Kode",
        "enterCode": "Skriv inn kode",
        "enterCodeForAction": "Skriv inn kode for å {{action}}"
      },
      "status": {
        "ready": "Klar",
        "readyToArm": "Klar til å aktivere",
        "protected": "Beskyttet",
        "stateUnavailable": "Tilstand utilgjengelig",
        "alarmTriggered": "Alarm utløst",
        "triggeredBy": "Utløst av {{sensor}}",
        "entryDelay": "Inngangsforsinkelse · {{time}}",
        "exitDelay": "Utgangsforsinkelse · {{time}}",
        "lockedOutRemaining": "Utestengt · {{time}}",
        "activeSensors": "{{count}} aktive sensorer",
        "activeSensors_one": "{{count}} aktiv sensor",
        "lastSensor": "Siste sensor: {{sensor}}",
        "lastActivity": "Siste aktivitet: {{sensor}}"
      },
      "sections": {
        "activeSensors": "Aktive sensorer",
        "recentActivity": "Nylig aktivitet"
      },
      "sensors": {
        "more": "+ {{count}} til",
        "more_one": "+ {{count}} til",
        "noneActive": "Ingen aktive sensorer",
        "noRecentActivity": "Ingen nylig aktivitet"
      },
      "more": {
        "showAll": "Vis alle",
        "back": "Tilbake",
        "close": "Lukk",
        "recentActivityTitle": "Nylig aktivitet",
        "activeSensorsTitle": "Aktive sensorer",
        "count": "{{count}} elementer",
        "count_one": "{{count}} element"
      },
      "hiddenAction": {
        "ready": "Handling klar",
        "confirm": "Bekreft",
        "cancel": "Avbryt",
        "sent": "Handling sendt",
        "failed": "Handlingen mislyktes",
        "prompt": "Bekreft denne handlingen eller avbryt."
      },
      "sensorStates": {
        "open": "Åpen",
        "closed": "Lukket",
        "detected": "Oppdaget",
        "clear": "I ro",
        "active": "Aktiv",
        "inactive": "Inaktiv",
        "wet": "Våt",
        "dry": "Tørr",
        "on": "På",
        "off": "Av",
        "cleared": "Avsluttet",
        "alarm": "Alarm",
        "triggered": "Utløst",
        "motion": "Bevegelse",
        "no_motion": "Ingen bevegelse",
        "normal": "Normal",
        "idle": "Hviletilstand",
        "activity": "Aktivitet"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "Egendefinert sensor"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "Godtatt",
        "armingHome": "Aktiverer hjemme",
        "armingAway": "Aktiverer borte",
        "armingNight": "Aktiverer natt",
        "armingVacation": "Aktiverer ferie",
        "armingCustom": "Aktiverer tilpasset",
        "disarmed": "Deaktivert",
        "sending": "Sender...",
        "confirming": "Bekrefter...",
        "triggering": "Utløser...",
        "codeRequired": "Kode kreves",
        "invalidCode": "Ugyldig kode",
        "lockedOut": "Utestengt – {{time}}",
        "commandNotAllowed": "Kommando ikke tillatt",
        "cannotArmOpenSensors": "Kan ikke aktivere – sensorer er åpne",
        "alarmUnavailable": "Alarmen er utilgjengelig",
        "commandRejected": "Kommando avvist",
        "sosAcknowledged": "SOS kvittert",
        "sosCleared": "SOS avsluttet"
      },
      "settings": {
        "title": "Oversiktskort",
        "description": "Konfigurer det kompakte alarmkortet som vises på fanen Oversikt.",
        "theme": {
          "label": "Korttema",
          "description": "Velg fargestilen som brukes av alarmkortet i Oversikt.",
          "options": {
            "merlot": "Merlot",
            "rubise": "RUBISE",
            "blue": "Blå",
            "noir": "Noir",
            "red": "Rød",
            "gold": "Gull",
            "green": "Grønn",
            "pink": "Rosa",
            "auto": "Auto"
          }
        },
        "matchThemeElements": {
          "label": "Tilpass kortets kontroller til temaet",
          "description": "Bruk den valgte temafargen på handlingsknapper, tastaturaksenter, aktivitetspaneler, kanter og glød. Kritiske alarmtilstander bruker fortsatt varselfarger."
        },
        "themeGlow": {
          "label": "Temaglød",
          "description": "Gi kortet en myk glød og et skjær av temafargen. Slå av for et vanlig kort.",
          "options": {
            "off": "Av",
            "soft": "Myk",
            "full": "Full"
          }
        },
        "showHeaderIcon": {
          "label": "Vis topptekstikon",
          "description": "Vis RUBISE-emblemet, eller ditt eget bilde, ved siden av korttittelen."
        },
        "activeSensorLimit": {
          "label": "Aktive sensorer som vises",
          "description": "Sett til 0 for å skjule Aktive sensorer. Bruk høyere verdier for monitor- eller veggpanellayouter."
        },
        "recentActivityLimit": {
          "label": "Nylig aktivitet som vises",
          "description": "Sett til 0 for å skjule Nylig aktivitet."
        },
        "keypadMode": {
          "label": "Tastaturatferd",
          "description": "Vis alltid er nyttig for veggpaneler.",
          "options": {
            "auto": "Vis ved behov",
            "always": "Vis alltid tastaturet",
            "hidden": "Skjul tastaturet"
          }
        },
        "pinPromptArm": {
          "label": "PIN-forespørsel ved aktivering",
          "description": "Styrer når kortet ber om PIN før aktivering. PIN-kontroller i backend gjelder fortsatt."
        },
        "pinPromptDisarm": {
          "label": "PIN-forespørsel ved deaktivering",
          "description": "Styrer når kortet ber om PIN før deaktivering. PIN-kontroller i backend gjelder fortsatt."
        },
        "pinPrompt": {
          "options": {
            "system": "Bruk alarminnstillingene",
            "always": "Spør alltid først",
            "onReject": "Spør bare hvis det kreves"
          }
        },
        "fastFeedback": {
          "label": "Rask visuell tilbakemelding",
          "description": "Oppdater kortet umiddelbart mens du venter på at Home Assistant bekrefter alarmtilstanden."
        },
        "showSensorSource": {
          "label": "Vis sensorkilde"
        },
        "showSensorDuration": {
          "label": "Vis sensorvarighet"
        },
        "layout": {
          "label": "Kortlayout",
          "description": "Velg hvor mye informasjon alarmkortet i Oversikt viser.",
          "options": {
            "auto": "Auto",
            "compact": "Kompakt",
            "standard": "Standard",
            "monitor": "Monitor",
            "wallPanel": "Veggpanel"
          }
        },
        "pinTakeoverEnabled": {
          "label": "PIN-bekreftelsesskjerm",
          "description": "Vis en fokusert PIN-bekreftelsesskjerm før beskyttede alarmkommandoer sendes."
        },
        "pinTakeoverTimeout": {
          "label": "Tidsavbrudd for PIN-bekreftelse",
          "description": "Hvor lenge bekreftelsesskjermen forblir åpen før den avbrytes automatisk."
        },
        "keypadButtonSize": {
          "label": "Størrelse på tastaturknapper",
          "description": "Velg størrelsen på tastaturknappene som brukes av alarmkortet i Oversikt."
        },
        "keypadDensity": {
          "label": "Avstand i tastaturet",
          "description": "Velg hvor tett tastaturet er plassert."
        },
        "unavailableGrace": {
          "label": "Frist for utilgjengelig",
          "description": "Behold sist kjente kortstatus synlig i så mange sekunder mens Home Assistant kobler til på nytt. Sett til 0 for å vise utilgjengelig umiddelbart."
        },
        "sos": {
          "title": "Visning av SOS / Tvang",
          "description": "Styr hvordan Smart alarmkort viser aktive nødhendelser. Stille tvang forblir skjult med mindre det aktiveres eksplisitt.",
          "showSosIncidents": {
            "label": "Vis SOS-hendelser",
            "description": "Vis synlige SOS- eller høylytte panikkhendelser på kortet."
          },
          "showDuressIncidents": {
            "label": "Vis tvangshendelser",
            "description": "Vis stille tvangshendelser på dette kortet. La stå av for delte eller offentlige dashbord."
          },
          "showButton": {
            "label": "Vis synlig SOS-knapp",
            "description": "Legger til en SOS-knapp som må holdes inne for å bekrefte. Den er deaktivert som standard for å unngå utilsiktede panikkhandlinger."
          },
          "holdSeconds": {
            "label": "Holdetid for SOS-knappen",
            "description": "Hvor lenge den synlige SOS-knappen må holdes inne før bekreftelsen vises."
          },
          "showAcknowledge": {
            "label": "Vis handlingen Kvitter",
            "description": "La kortet kvittere aktive hendelser når backend-policyen tillater det."
          },
          "showClear": {
            "label": "Vis handlingen Avslutt",
            "description": "La kortet avslutte aktive hendelser når backend-policyen tillater det."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "PIN-bekreftelsesskjerm",
        "pinTakeoverTimeout": "Tidsavbrudd for PIN-bekreftelse",
        "keypadButtonSize": "Størrelse på tastaturknapper",
        "keypadDensity": "Avstand i tastaturet",
        "advancedKeypad": "Tastaturalternativer",
        "keypadMode": "Tastaturatferd",
        "activeSensorLimit": "Aktive sensorer som vises",
        "recentActivityLimit": "Nylig aktivitet som vises"
      },
      "keypad": {
        "size": {
          "auto": "Auto",
          "small": "Liten",
          "medium": "Middels",
          "large": "Stor",
          "xl": "Ekstra stor",
          "custom": "Egendefinert"
        },
        "density": {
          "compact": "Kompakt",
          "balanced": "Balansert",
          "comfortable": "Romslig"
        }
      },
      "takeover": {
        "title": "Bekreft kommando",
        "prompt": "Skriv inn en gyldig PIN for å bekrefte {{action}}.",
        "cancel": "Avbryt",
        "ok": "OK",
        "timeout": "Avbrytes om {{seconds}} s",
        "accepted": "Kommando godtatt",
        "cancelled": "PIN-inntasting avbrutt",
        "expired": "PIN-inntastingen ble tidsavbrutt",
        "invalidPin": "Ugyldig PIN",
        "lockedOut": "Utestengt",
        "commandRejected": "Kommando avvist"
      },
      "layouts": {
        "monitorLabel": "Sensormonitor",
        "recentCount": "{{count}} nylige",
        "recentCount_one": "{{count}} nylig"
      },
      "pin": {
        "sosControlGeneric": "Handling tilgjengelig – skriv inn kontroll-PIN",
        "sosControlAcknowledge": "SOS aktiv – skriv inn SOS-kontroll-PIN for å kvittere",
        "sosControlClear": "SOS aktiv – skriv inn SOS-kontroll-PIN for å avslutte",
        "sosControlAcknowledgeThenClear": "SOS aktiv – skriv inn SOS-kontroll-PIN for å kvittere. Skriv den inn igjen for å avslutte."
      },
      "unavailable": {
        "stateUnavailable": "Tilstand utilgjengelig",
        "reconnecting": "Kobler til på nytt...",
        "lastKnown": "Sist kjent",
        "reconnectingLastKnown": "Kobler til på nytt... viser sist kjente tilstand.",
        "commandNotSent": "Kommandoen kunne ikke sendes. Home Assistant kobler til på nytt."
      },
      "sos": {
        "title": "SOS-hendelse aktiv",
        "duressTitle": "Nødhendelse aktiv",
        "active": "Aktiv",
        "acknowledged": "Kvittert",
        "activeFor": "aktiv i {{time}}",
        "source": "Kilde: {{source}}",
        "acknowledge": "Kvitter",
        "acknowledgeWithPin": "Kvitter med PIN",
        "clear": "Avslutt",
        "clearWithPin": "Avslutt med PIN",
        "acknowledgeCommand": "Kvitter SOS-hendelse",
        "clearCommand": "Avslutt SOS-hendelse",
        "noActiveIncident": "Ingen aktiv SOS-hendelse",
        "button": "SOS",
        "buttonAria": "Hold inne for å starte SOS-nød",
        "buttonHold": "Hold i {{seconds}} s",
        "behaviors": {
          "silent_duress": "Stille tvang",
          "silent_disarm": "Stille tvang",
          "loud_panic": "Høylytt panikk",
          "incident_only": "Bare hendelse",
          "trigger_alarm": "Utløs alarm",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "Fortsatt åpne",
        "consequenceBypass": "Hvis de fortsatt er åpne når alarmen aktiveres, omgås de til de lukkes.",
        "consequenceViolation": "Hvis de fortsatt er åpne når alarmen aktiveres, vil de utløse alarmen.",
        "armAnyway": "Aktiver likevel",
        "cancel": "Avbryt",
        "cancelled": "Aktiveringen ble avbrutt.",
        "armingWithOpen": "Aktiverer. Fortsatt åpne: {{sensors}}",
        "bypassed": "Omgått til de lukkes: {{sensors}}",
        "verificationFailed": "Kunne ikke kontrollere dører og vinduer.",
        "unavailableSensor": "{{name}} (utilgjengelig)"
      }
    },
    "alarmCard": {
      "title": "Alarmkort",
      "description": "Registrer RUBISE-kortressursen, kopier dashbordmaler og administrer reservestandarder for minimalt konfigurerte kort.",
      "sections": {
        "appearance": {
          "title": "Reserveutseende for kort",
          "description": "Styr hvordan RUBISE sitt egendefinerte alarmkort ser ut i dashbord."
        },
        "content": {
          "title": "Reserveinnhold for dashbord",
          "description": "Velg hvor mye sensorinformasjon som vises i kortet."
        },
        "keypad": {
          "title": "Reservetastatur og PIN",
          "description": "Konfigurer hvordan kortet ber om og viser PIN-inntasting."
        },
        "setup": {
          "title": "Oppsett av Smart kort",
          "description": "Registrer den egendefinerte kortressursen og se gjennom veiledningen for manuelt oppsett."
        },
        "manual": {
          "title": "Manuelt oppsett",
          "description": "Kopier ressurs-URL-en eller kort-YAML hvis du heller vil sette opp kortet selv."
        }
      },
      "setupGuidance": {
        "title": "Veiledning for oppsett",
        "description": "Registrer ressursen, start Home Assistant på nytt eller last den inn på nytt, og legg deretter til og konfigurer hvert RUBISE-kort fra dashbordets kortredigerer.",
        "perCard": "Hvert dashbordkort kan ha sin egen layout, størrelse, tema, tastaturatferd og sensorvisning.",
        "globalFallback": "Globale innstillinger er bare reservestandarder. Innstillinger per kort har forrang."
      },
      "templates": {
        "title": "Kortmaler",
        "description": "Kopier en YAML-konfigurasjon å starte med for ulike typer dashbord.",
        "standard": "Standard dashbordkort",
        "mobile": "Kompakt mobilkort",
        "wall": "Kort for nettbrett / veggpanel",
        "monitor": "Sensormonitorkort",
        "compatibility": "Kompatibilitetskort",
        "copy": "Kopier YAML",
        "copied": "Kopiert"
      },
      "everyday": {
        "description": "Standarder for alle RUBISE-kort. Et kort kan overstyre dem i dashbordredigereren."
      },
      "globalFallback": {
        "title": "Globale reservestandarder",
        "description": "Brukes bare når et enkelt RUBISE-kort ikke har egne innstillinger. Konfigurer hvert kort fra dashbordredigereren for layouter per enhet.",
        "advanced": "Avanserte reservestandarder"
      },
      "smartSetup": {
        "title": "Smart RUBISE Home Alarm-kort",
        "description": "Registrer RUBISE-kortets egendefinerte ressurs, og start deretter Home Assistant på nytt eller last den inn på nytt før du legger kortet til i dashbordet.",
        "resource": {
          "title": "Kortressurs",
          "register": "Registrer ressursen for Smart kort",
          "check": "Kontroller ressurs",
          "installed": "Installert",
          "missing": "Mangler",
          "reloadRequired": "Registrert",
          "manualRequired": "Manuelt oppsett kreves",
          "unknown": "Ukjent",
          "registered": "Registrert",
          "refreshNotice": "Ressursen er registrert. Start Home Assistant på nytt eller last den inn på nytt før du legger til RUBISE-kortet i dashbordredigereren.",
          "reloadNotice": "Start Home Assistant på nytt eller last den inn på nytt før du legger til RUBISE-kortet i dashbordredigereren.",
          "refreshHelp": "Hvis kortet ikke vises i kortvelgeren, start Home Assistant på nytt eller last den inn på nytt og åpne deretter dashbordredigereren igjen.",
          "refreshButton": "Last inn Home Assistant på nytt",
          "refreshConfirm": "Laste inn Home Assistant på nytt nå? Ulagrede dashbordendringer kan gå tapt."
        },
        "suggestions": {
          "title": "Oppsettsforslag",
          "expert": {
            "title": "Ekspert",
            "description": "Registrer kortressursen, og legg deretter kortet til manuelt i et hvilket som helst dashbord."
          },
          "recommended": {
            "title": "Anbefalt",
            "description": "Bruk RUBISE-smartkortet som ditt viktigste alarmkort. Legg det til manuelt i Oversikt etter at du har registrert ressursen. Du kan selv fjerne eller skjule standard alarmkort i Home Assistant hvis du bare vil ha ett synlig kort."
          },
          "compatibility": {
            "title": "Kompatibilitet",
            "description": "Bruk begge kortene. La standard alarmkort i Home Assistant være synlig og legg RUBISE-smartkortet ved siden av det."
          }
        },
        "manual": {
          "title": "Manuelt kortoppsett",
          "subtitle": "Ressurs-URL og eksempel på YAML for avansert/manuelt oppsett.",
          "resourceUrl": "Ressurs-URL",
          "resourceType": "Ressurstype",
          "module": "JavaScript-modul",
          "cardYaml": "Kort-YAML",
          "copyResource": "Kopier ressurs-URL",
          "copyYaml": "Kopier kort-YAML",
          "copied": "Kopiert"
        }
      },
      "header": {
        "title": "Alarmkort",
        "description": "Registrer RUBISE-kortressursen, start Home Assistant på nytt eller last den inn på nytt, og legg deretter til og konfigurer hvert RUBISE-kort fra dashbordets kortredigerer.",
        "guidance": "Hvert dashbordkort kan ha sin egen layout, størrelse, tema, tastaturatferd og sensorvisning. Innstillinger per kort har forrang."
      }
    },
    "severity": {
      "info": "Info",
      "warning": "Advarsel",
      "critical": "Kritisk",
      "emergency": "Nød"
    },
    "sos": {
      "title": "SOS / Tvang",
      "description": "Konfigurer stille tvang, panikkhandlinger, kilder bare for nød, hendelsesvarsler og eksterne automatiseringshendelser for SOS.",
      "status": {
        "disabled": "Deaktivert",
        "ready": "Klar",
        "active": "Aktiv hendelse",
        "acknowledged": "Kvittert"
      },
      "profiles": {
        "duress": "Tvang",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "Stille tvang",
        "loudPanic": "Høylytt panikk",
        "incidentOnly": "Bare hendelse",
        "triggerAlarm": "Utløs alarm",
        "silentDuressDescription": "Holder vanlige alarmflater rolige mens en skjult nødhendelse opprettes og pålitelige mål varsles.",
        "loudPanicDescription": "Oppretter en synlig nødhendelse og sender nødvarsler. Kan kombineres med sirener eller nødhandlinger.",
        "incidentOnlyDescription": "Oppretter og varsler om en SOS-/tvangshendelse uten å endre alarmtilstanden.",
        "triggerAlarmDescription": "Oppretter en SOS-/tvangshendelse og utløser alarmen gjennom den vanlige alarmkjeden.",
        "silent_duress": {
          "label": "Stille tvang",
          "description": "Holder vanlige alarmflater rolige mens en skjult nødhendelse opprettes og pålitelige mål varsles."
        },
        "loud_panic": {
          "label": "Høylytt panikk",
          "description": "Oppretter en synlig nødhendelse og sender nødvarsler. Kan kombineres med sirener eller nødhandlinger."
        },
        "incident_only": {
          "label": "Bare hendelse",
          "description": "Oppretter og varsler om en SOS-/tvangshendelse uten å endre alarmtilstanden."
        },
        "trigger_alarm": {
          "label": "Utløs alarm",
          "description": "Oppretter en SOS-/tvangshendelse og utløser alarmen gjennom den vanlige alarmkjeden."
        }
      },
      "behavior": {
        "title": "Atferd",
        "guideTitle": "Atferdsveiledning"
      },
      "fields": {
        "clearAtPanelHelp": "En tvangs- eller SOS-PIN starter en hendelse, og en vanlig PIN som skrives inn på et fysisk panel avslutter den, uansett hva denne innstillingen sier.",
        "enabled": "Aktiver SOS / Tvang",
        "enabledHelp": "Lar nød-PIN-koder, konfigurerte kilder, kortgester og maskinvarepaneler opprette SOS- / tvangshendelser.",
        "defaultDuressBehavior": "Standard tvangsatferd",
        "defaultDuressBehaviorHelp": "Stille tvang holder vanlige alarmflater rolige mens pålitelige mål varsles.",
        "defaultSosBehavior": "Standard SOS-atferd",
        "defaultSosBehaviorHelp": "Høylytt panikk er for eksplisitte nødsignaler og kan konfigureres til å utløse alarmen.",
        "blockAudibleDuringDuress": "Hold automatiseringer stille under tvang",
        "blockAudibleDuringDuressHelp": "Mens en tvangshendelse er aktiv, hopper automatiseringer over trinn som lager lyd, som sirener, høyttalere og talte meldinger. Lys, webhooks og varsler kjører fortsatt. Hvis du slår dette av, kan en automatisering få en sirene til å lyde og avsløre at noen ba om hjelp.",
        "unknownSoundTitle": "RUBISE kan ikke avgjøre om disse trinnene lager lyd",
        "unknownSoundBody": "Disse automatiseringstrinnene fortsetter å kjøre under tvang. Hvis ett av dem styrer en sirene eller høyttaler, kan det avsløre at noen ba om hjelp. Kontroller hvert enkelt og fjern alle trinn som lager lyd.",
        "unknownSoundMore": "Og {{count}} til.",
        "unknownSoundMore_one": "Og {{count}} til.",
        "includeDuressDetailsInEvents": "Ta med tvangsdetaljer i hendelser",
        "includeDuressDetailsInEventsHelp": "Av som standard, slik at Home Assistant-hendelser, MQTT og ESPHome-noder viser en tvangshendelse som en vanlig stille SOS. Slå dette på bare for privat overvåking: alt som abonnerer på Home Assistant-hendelser eller MQTT kan da se at tvang ble brukt. Reaksjoner for «SOS avsluttet» kjører aldri for en tvangshendelse, selv med dette på."
      },
      "incident": {
        "title": "Status for gjeldende hendelse",
        "none": "Ingen aktiv SOS-hendelse.",
        "activeTitle": "Nødhendelse aktiv",
        "acknowledgedTitle": "Nødhendelse kvittert",
        "started": "Startet {{time}}",
        "source": "Kilde: {{source}}",
        "clearHelp": "Avslutning stopper gjentatte varsler og registrerer hvem som løste nødsituasjonen.",
        "acknowledgedBy": "Kvittert av {{actor}} kl. {{time}}",
        "acknowledgeHelp": "Kvittering registrerer at en administrator har sett hendelsen. Hendelsen forblir aktiv til den avsluttes.",
        "acknowledgeDialogHelp": "Skriv inn en administrator-PIN eller en aktivert kontroll-PIN for SOS-hendelser for å kvittere denne hendelsen.",
        "acknowledgeAdminPinHelp": "Skriv inn en administrator-PIN eller en gyldig kontroll-PIN for SOS-hendelser som har lov til å kvittere hendelser.",
        "clearAdminPinHelp": "Skriv inn en administrator-PIN eller en gyldig kontroll-PIN for SOS-hendelser som har lov til å avslutte hendelser."
      },
      "pins": {
        "title": "PIN-innstillinger",
        "duressTitle": "Tvangs-PIN",
        "duressDescription": "Bruk denne når noen tvinges til å deaktivere alarmen. Systemet kan se ut til å deaktivere som normalt mens pålitelige kontakter varsles stille og en tvangshendelse registreres.",
        "sosTitle": "SOS-PIN",
        "sosDescription": "Bruk denne for eksplisitt panikk eller nødaktivering. Den kan opprette høylytt panikk, utløse alarmen eller opprette en nødsituasjon bare som hendelse, avhengig av valgt atferd.",
        "defaultWarning": "Standard nød-PIN-koder er lette å gjette. Endre tvangs-PIN, SOS-PIN og kontroll-PIN for SOS-hendelser før du stoler på SOS- / tvangsmodus, eller kryss av for «Jeg forstår» for å tillate standard-PIN-koder under testing.",
        "newDuressPin": "Ny tvangs-PIN",
        "newSosPin": "Ny SOS-PIN",
        "duressDefaultPin": "Standard tvangs-PIN: {{pin}}",
        "sosDefaultPin": "Standard SOS-PIN: {{pin}}",
        "defaultPinHelp": "Endre denne PIN-en før du stoler på nødmodus. Standard nød-PIN-koder må endres eller bekreftes eksplisitt før aktivering.",
        "confirmDefaultPin": "Jeg forstår og tillater standard nød-PIN-koder",
        "incidentControlSection": "Hendelseskontroll",
        "incidentControlTitle": "Kontroll-PIN for SOS-hendelser",
        "incidentControlDescription": "Valgfri PIN som brukes til å kvittere eller avslutte en aktiv SOS-/tvangshendelse fra det vanlige alarmtastaturet. Denne PIN-en utløser ikke SOS. Den fungerer bare mens en SOS-/tvangshendelse er aktiv.",
        "incidentControlDefaultPin": "Standard kontroll-PIN for SOS-hendelser: {{pin}}",
        "incidentControlMode": "Når denne PIN-en skrives inn",
        "incidentControlModeHelp": "Velg hva denne PIN-en gjør mens en SOS-/tvangshendelse er aktiv.",
        "incidentControlModeHelpAcknowledgeThenClear": "Den første gyldige inntastingen kvitterer den aktive hendelsen og setter påminnelser på pause. En andre gyldig inntasting avslutter den.",
        "incidentControlModes": {
          "disabled": "Gjør ingenting / Deaktivert",
          "acknowledge": "Kvitter hendelse",
          "clear": "Avslutt hendelse",
          "acknowledgeThenClear": "Kvitter først, avslutt ved andre inntasting"
        },
        "newIncidentControlPin": "Ny kontroll-PIN for SOS-hendelser",
        "adminPinDialogHelp": "Skriv inn en eksisterende administrator-PIN for å godkjenne denne endringen av nød-PIN.",
        "defaultPinChanged": "Standard-PIN-en er endret.",
        "offWarning": "SOS / Tvang er slått av, så disse PIN-kodene gjør ingenting ennå."
      },
      "notifications": {
        "title": "Varsler og eskalering",
        "severity": "Alvorlighetsgrad",
        "severityHelp": "Styrer hvordan SOS-/tvangsvarsler leveres av den eksisterende varslingsmotoren, inkludert regler per enhet for lyd, vibrasjon og volumoverstyring.",
        "repeatUntil": "Gjenta varsler",
        "repeatUntilHelp": "Styrer når nødpåminnelser stopper.",
        "repeatInterval": "Gjentakelsesintervall (sekunder)",
        "repeatIntervalHelp": "Minimum 30 sekunder. Standard er 300 sekunder.",
        "groupsHelp": "Varslingsgrupper som mottar SOS- / tvangshendelser.",
        "devicesHelp": "Direkte varslingsenheter som mottar SOS- / tvangshendelser.",
        "volumeOverrideTitle": "Volumoverstyring",
        "volumeOverrideHint": "Volumoverstyring styres per enhet i Varsler > Enheter.",
        "openDevices": "Åpne varslingsenheter",
        "peopleLabel": "Personer som skal varsles",
        "peopleHelp": "Hver person varsles på alle mobilene som er tildelt vedkommende. En mobil med begge appene varsles bare én gang, via RUBISE-appen.",
        "personNoPhone": "Ingen mobil tildelt. Tildel en under Brukere.",
        "noPeople": "Ingen brukere er aktivert ennå. Legg til personer under Brukere.",
        "moreTargets": "Andre mottakere",
        "moreTargetsCount": "Andre mottakere ({{count}} valgt)",
        "moreTargetsCount_one": "Andre mottakere ({{count}} valgt)",
        "moreTargetsHelp": "Varslingsgrupper og enkeltmobiler, for installasjoner som ikke er basert på personer.",
        "volumeOverrideCompanionHint": "Gjelder bare mobiler med Companion-appen og settes per enhet under Varsler > Enheter. Mobiler med RUBISE-appen bruker alarmlyden som er satt i appen."
      },
      "repeat": {
        "never": "Ikke gjenta",
        "acknowledged": "Til kvittert",
        "cleared": "Til avsluttet"
      },
      "sources": {
        "title": "Nødkilder",
        "description": "Dedikerte sensorer og maskinvareinnganger kan opprette SOS- / tvangshendelser uten å bli vanlige alarmkontroller.",
        "addTitle": "Legg til nødkilde",
        "editTitle": "Rediger nødkilde",
        "profile": "Profil",
        "behavior": "Atferd",
        "participation": "Alarmdeltakelse",
        "emergencyOnly": "Kilde bare for nød",
        "alsoAlarmSensor": "Også alarmsensor",
        "emergencyOnlyHelp": "Kilder bare for nød flyttes til en skjult SOS-sone som ikke utløser. Bruk «også alarmsensor» bare hvis den samme inngangen skal delta i vanlige alarmmoduser."
      },
      "actions": {
        "acknowledge": "Kvitter",
        "clearIncident": "Avslutt hendelse",
        "setDuressPin": "Angi tvangs-PIN",
        "setSosPin": "Angi SOS-PIN",
        "addSource": "Legg til kilde",
        "testDuress": "Test tvangshendelse",
        "testSos": "Test SOS-hendelse",
        "setIncidentControlPin": "Angi SOS-kontroll-PIN"
      },
      "recent": {
        "title": "Nylige hendelser",
        "empty": "Ingen nylige hendelser å vise.",
        "description": "Nylig SOS-/tvangsaktivitet vises for rask gjennomgang. Revisjonsposter beholdes selv når denne listen tømmes.",
        "displayWindow": "Visningsvindu for nylige hendelser",
        "displayWindowHelp": "Styrer hvor lenge avsluttede hendelser forblir synlige i denne listen. Det sletter ikke revisjonsposter.",
        "displayWindow7": "7 dager",
        "displayWindow14": "14 dager",
        "displayWindow30": "30 dager",
        "displayWindowAll": "Alle",
        "clear": "Tøm nylige hendelser",
        "clearConfirmTitle": "Tømme nylige hendelser?",
        "clearConfirmBody": "Dette skjuler bare avsluttede hendelser fra listen over nylige SOS- / tvangshendelser. Revisjonsposter og alarmhistorikk beholdes.",
        "emptyAfterClear": "Avsluttede hendelser beholdes fortsatt i revisjonshistorikken."
      },
      "audit": {
        "sos_triggered": "Hendelse opprettet",
        "sos_cleared": "Hendelse avsluttet",
        "sos_acknowledged": "Hendelse kvittert",
        "sos_pin_changed": "SOS-PIN endret",
        "duress_pin_changed": "Tvangs-PIN endret",
        "sos_clear_policy_changed": "Policy for avslutning endret",
        "ack_clear_pin_changed": "Kontroll-PIN for SOS-hendelser endret",
        "sos_acknowledged_by_incident_control_pin": "Hendelse kvittert med kontroll-PIN for SOS-hendelser",
        "sos_cleared_by_incident_control_pin": "Hendelse avsluttet med kontroll-PIN for SOS-hendelser",
        "sos_incident_control_pin_rejected": "Kontroll-PIN for SOS-hendelser avvist",
        "sos_notification_action_rejected": "SOS-varslingshandling avvist",
        "sos_audible_action_blocked": "Automatiseringstrinn holdt stille under tvang"
      },
      "errors": {
        "pinMin6": "Nød-PIN må ha minst 6 sifre",
        "pickSource": "Velg en administrert nødkilde først",
        "confirmDefaultDuressPin": "Endre tvangs-PIN-en eller kryss av for «Jeg forstår» før du aktiverer tvangs-PIN.",
        "confirmDefaultSosPin": "Endre SOS-PIN-en eller kryss av for «Jeg forstår» før du aktiverer SOS-PIN.",
        "confirmDefaultIncidentControlPin": "Endre kontroll-PIN-en for SOS-hendelser eller kryss av for «Jeg forstår» før du aktiverer den."
      },
      "haEvents": {
        "title": "Home Assistant-hendelser",
        "description": "SOS-/tvangshendelser sender også Home Assistant-hendelser slik at avanserte brukere kan bygge automatiseringer utenfor RUBISE Home Alarm.",
        "expand": "Vis hendelsesnavn"
      },
      "incidents": {
        "duressCreated": "Tvangshendelse opprettet",
        "sosCreated": "SOS-hendelse opprettet",
        "cleared": "SOS-hendelse avsluttet",
        "acknowledged": "SOS-hendelse kvittert",
        "event": "SOS- / tvangshendelse",
        "testIncident": "Testhendelse",
        "sourceLine": "Kilde: {{source}}",
        "actorLine": "Kilde: {{source}} · Av: {{actor}}",
        "statusCreated": "Aktiv",
        "statusAcknowledged": "Kvittert",
        "statusCleared": "Avsluttet",
        "acknowledgeAdminPinHelp": "Skriv inn en administrator-PIN eller en gyldig kontroll-PIN for SOS-hendelser som har lov til å kvittere hendelser.",
        "clearAdminPinHelp": "Skriv inn en administrator-PIN eller en gyldig kontroll-PIN for SOS-hendelser som har lov til å avslutte hendelser.",
        "statusHeldBack": "Holdt stille"
      },
      "readiness": {
        "title": "Beredskap for nødsituasjoner",
        "description": "Bruk denne sjekklisten før du stoler på SOS / Tvang i en ekte nødsituasjon. Den er bare en veiledning; backend håndhever fortsatt alle sikkerhetsregler.",
        "readyBadge": "Klar",
        "summaryReady": "Kjerneinnstillingene for SOS / Tvang ser klare ut.",
        "summaryWarnings": "{{count}} elementer kan trenge gjennomgang før du stoler på dette.",
        "summaryWarnings_one": "{{count}} element kan trenge gjennomgang før du stoler på dette.",
        "privacyTitle": "Personvern for stille tvang",
        "privacyDesc": "Stille tvang holder vanlige alarmflater rolige. Admin-/konfigurasjonsgrensesnittet kan fortsatt vise hendelser av hensyn til sikkerhet og revisjon.",
        "systemEnabledTitle": "SOS / Tvang aktivert",
        "systemEnabledDesc": "Nød-PIN-koder, kilder, gester og panelintensjoner kan opprette hendelser.",
        "systemDisabledTitle": "SOS / Tvang deaktivert",
        "systemDisabledDesc": "Nødsignaler oppretter ikke SOS- / tvangshendelser før funksjonen er aktivert.",
        "duressReadyTitle": "Tvangs-PIN klar",
        "duressReadyDesc": "Tvangs-PIN-en er aktivert og bruker ikke standard nød-PIN.",
        "duressDefaultTitle": "Tvangs-PIN er fortsatt standard",
        "duressDefaultDesc": "Endre tvangs-PIN-en eller bekreft standarden eksplisitt før du aktiverer dette for ekte bruk.",
        "duressDisabledTitle": "Tvangs-PIN deaktivert",
        "duressDisabledDesc": "Tvangsavarmering med PIN er av. Andre nødkilder kan fortsatt brukes hvis de er aktivert.",
        "sosReadyTitle": "SOS-PIN klar",
        "sosReadyDesc": "SOS-PIN-en er aktivert og bruker ikke standard nød-PIN.",
        "sosDefaultTitle": "SOS-PIN er fortsatt standard",
        "sosDefaultDesc": "Endre SOS-PIN-en eller bekreft standarden eksplisitt før du aktiverer dette for ekte bruk.",
        "sosDisabledTitle": "SOS-PIN deaktivert",
        "sosDisabledDesc": "Eksplisitt nødaktivering med SOS-PIN er av. Andre nødkilder kan fortsatt brukes hvis de er aktivert.",
        "notificationsReadyTitle": "Varsler tilgjengelige",
        "notificationsReadyDesc": "SOS / Tvang kan bruke den eksisterende varslingsmotoren og leveringsreglene for enheter.",
        "notificationsDisabledTitle": "Varsler deaktivert",
        "notificationsDisabledDesc": "Nødhendelser kan fortsatt registreres, men varsler når kanskje ingen.",
        "targetsReadyTitle": "Varslingsmål valgt",
        "targetsReadyDesc": "Konfigurerte grupper eller enheter mottar SOS- / tvangsvarsler.",
        "targetsMissingTitle": "Ingen SOS- / tvangsmål valgt",
        "targetsMissingDesc": "Velg minst én varslingsgruppe eller enhet slik at pålitelige kontakter varsles.",
        "testReadyTitle": "Test sendt nylig",
        "testReadyDesc": "En SOS- / tvangstest fra konfigurasjonspanelet finnes i revisjonsloggen.",
        "testMissingTitle": "Ingen nylig test funnet",
        "testMissingDesc": "Send en testhendelse etter at du har konfigurert mål og leveringsatferd for enheter.",
        "repeatReadyTitle": "Gjentatte påminnelser aktivert",
        "repeatReadyDesc": "Aktive hendelser gjentas til den konfigurerte stoppbetingelsen.",
        "repeatOffTitle": "Gjentatte påminnelser av",
        "repeatOffDesc": "Nødvarsler sendes én gang med mindre en annen hendelseshandling inntreffer.",
        "clearProtectedTitle": "Avslutning krever administrator-PIN",
        "clearProtectedDesc": "Avslutning av en aktiv hendelse krever bekreftelse fra administrator.",
        "clearUnprotectedTitle": "Avslutning krever ikke administrator-PIN",
        "clearUnprotectedDesc": "Hendelser kan avsluttes fra dette panelet uten å skrive inn en administrator-PIN.",
        "sourcesReadyTitle": "Nødkilder konfigurert",
        "sourcesReadyDesc": "Minst én dedikert sensor eller maskinvarekilde kan opprette hendelser.",
        "sourcesMissingTitle": "Ingen nødkilder konfigurert",
        "sourcesMissingDesc": "Dette er greit hvis du bare bruker nød-PIN-koder eller kortgester.",
        "warningBadgeOne": "1 element",
        "warningBadgeMany": "{{count}} elementer",
        "warningBadgeMany_one": "{{count}} element",
        "summaryWarningOne": "1 element kan trenge gjennomgang før du stoler på dette."
      },
      "testing": {
        "title": "Testing og forhåndsvisning av levering",
        "summary": "Forhåndsvis hvem som varsles og send bevisste testhendelser.",
        "description": "Bruk dette før du stoler på SOS / Tvang. Tester oppretter revisjonsoppføringer, men er merket som tester fra konfigurasjonspanelet.",
        "severity": "Alvorlighetsgrad",
        "targets": "Vil varsle",
        "repeat": "Gjentakelsespolicy",
        "lastTest": "Siste test",
        "noLastTest": "Ingen testhendelse er sendt ennå",
        "lastTestBadge": "Testet",
        "noTestBadge": "Ikke testet",
        "noTargets": "Ingen mål valgt",
        "moreTargets": "+ {{count}} til",
        "moreTargets_one": "+ {{count}} til",
        "deliveryTitle": "Leveringsatferd for enheter",
        "deliveryDesc": "SOS / Tvang bruker den eksisterende varslingsmotoren, inkludert innstillinger per enhet for lyd, vibrasjon, språk og volumoverstyring.",
        "confirm": "Dette sender ekte varsler til alle som mottar SOS- / tvangshendelser og oppretter en testhendelse. Avslutt den når du er ferdig.",
        "send": "Send test"
      },
      "escalation": {
        "summary": "Eskalering for SOS / Tvang konfigureres i Varsler. Den kjører bare hvis en hendelse fortsatt er aktiv etter eskaleringsforsinkelsen.",
        "openSettings": "Åpne eskaleringsinnstillinger"
      },
      "acknowledgement": {
        "title": "Kvitteringsatferd",
        "description": "Kvittering bekrefter at hendelsen er sett. Den avslutter ikke nødsituasjonen i seg selv.",
        "stopReminders": "Kvittering stopper gjentatte påminnelser",
        "stopRemindersHelp": "På som standard. Hendelsen forblir aktiv, men påminnelsesvarsler stopper etter kvittering.",
        "stopEscalation": "Kvittering stopper eskalering",
        "stopEscalationHelp": "Av som standard. La eskaleringen være aktiv med mindre arbeidsflyten din anser kvittering som nok til å stoppe eskaleringen.",
        "sendConfirmation": "Send kvitteringsbekreftelse",
        "sendConfirmationHelp": "Send en resultatbekreftelse tilbake til enheten som kvitterte hendelsen når handlingsbare bekreftelser er aktivert.",
        "requirePin": "Krev PIN for å kvittere",
        "requirePinHelp": "Når dette er aktivert, krever kvittering fra dette panelet en administrator-PIN eller en aktivert kontroll-PIN for SOS-hendelser."
      },
      "recipients": {
        "title": "Hvem får beskjed",
        "noOneElse": "Ingen andre ville fått beskjed. Legg til en annen telefon eller person.",
        "noOneElseHelp": "Du kan fortsatt lagre. Et hjem med én person kan stole på sirener eller automatiseringer.",
        "affected": "Påvirker: {{ways}}",
        "checking": "Sjekker hvem som ville fått beskjed...",
        "unavailable": "Kunne ikke sjekke hvem som ville fått beskjed.",
        "unavailableHelp": "Dette bekrefter ikke at noen ville fått beskjed.",
        "nobodyElse": "Ingen andre",
        "viaEscalation": "{{name}} (senere, hvis ikke avsluttet)",
        "noWays": "Ingen måte å starte SOS på er slått på ennå.",
        "phoneWay": "SOS-knapp på {{name}}",
        "pill": "Sjekk hvem som får beskjed",
        "personNoPhone": "{{name}} har ingen mobil som kan motta alarmvarsler.",
        "personDisabled": "{{name}} er deaktivert eller finnes ikke lenger."
      },
      "guide": {
        "howItEnds": "For å avslutte en hendelse, skriv inn en vanlig PIN på et veggpanel eller tastatur, selv om alarmen allerede viser Deaktivert.",
        "open": "Guidet oppsett",
        "stepOf": "Trinn {{step}} av {{total}}: {{title}}",
        "stepStart": "Hvordan det starter",
        "stepAction": "Hva det gjør",
        "stepWho": "Hvem får beskjed",
        "stepTest": "Sikker test",
        "testHelp": "Dette sender en testmelding til disse telefonene. Ingen sirene, ingen alarm og ingen hendelse.",
        "testSend": "Send test",
        "checkReceipts": "Sjekk kvitteringer",
        "sent": "Sendt",
        "received": "Mottatt",
        "unknown": "Ikke bekreftet",
        "failed": "Ikke mottatt",
        "cooldown": "Vent noen sekunder, og prøv igjen.",
        "testFailed": "Testen kunne ikke sendes."
      }
    },
    "setupWizard": {
      "title": "Guidet alarmoppsett",
      "description": "Konfigurer brukere, soner, moduser, varslingsmål, telefoner med RUBISE-appen, SOS, Enheter/kameraer og et sensorkart – med de fulle fanene ett klikk unna.",
      "loading": "Laster oppsettsstatus...",
      "exit": "Lukk",
      "back": "Tilbake",
      "next": "Neste",
      "skip": "Hopp over foreløpig",
      "finish": "Fullfør gjennomgangen av oppsettet",
      "notCompleted": "Oppsettsveiviseren er ikke fullført ennå.",
      "lastCompleted": "Sist fullført: {{time}}",
      "stepProgress": "Trinn {{current}} av {{total}}",
      "testResult": "{{status}} kl. {{time}}",
      "overviewPrompt": {
        "title": "Fullfør guidet alarmoppsett",
        "description": "En kort veiviser kontrollerer brukere, soner, aktiveringsmoduser, varsler, telefoner med RUBISE-appen, SOS / Tvang, historikk, Enheter/kameraer og hvordan sensorer legges til.",
        "start": "Start guidet oppsett",
        "dismiss": "Avvis"
      },
      "status": {
        "ready": "Klar",
        "warning": "Må gjennomgås",
        "missing": "Mangler",
        "optional": "Valgfritt",
        "skipped": "Hoppet over"
      },
      "overall": {
        "ready": {
          "title": "Oppsettet ser klart ut",
          "description": "Kontrollene for det påkrevde alarmoppsettet er bestått. Valgfrie elementer kan finjusteres senere."
        },
        "warning": {
          "title": "Oppsettet kan brukes, med elementer som bør gjennomgås",
          "description": "Ingen påkrevde oppsettselementer mangler, men ett eller flere områder bør testes eller gjennomgås før du stoler på systemet."
        },
        "missing": {
          "title": "Oppsettet mangler fortsatt påkrevde elementer",
          "description": "Fullfør de manglende elementene før du stoler på RUBISE Home Alarm for beskyttelse."
        }
      },
      "steps": {
        "users": {
          "short": "Brukere",
          "title": "Brukere og PIN-koder",
          "description": "Sørg for at minst én aktivert administrator kan styre og gjenopprette alarmen.",
          "helper": "Opprett en administratorbruker med en PIN eller støttet legitimasjon. PIN-verdier skrives via de samme sikre bruker-API-ene som fanen Brukere."
        },
        "zones": {
          "short": "Soner",
          "title": "Alarmsoner",
          "description": "Opprett de vanlige alarmområdene som sensorer tilhører.",
          "helper": "Bruk soner for ekte alarmdekning. Områder som bare gir varsel og områder som bare er for SOS holdes adskilt fra vanlig alarmutløsning."
        },
        "sensors": {
          "short": "Sensorer",
          "title": "Sensorer",
          "description": "Gå gjennom administrerte sensorer og tildel aktiverte sensorer til vanlige alarmsoner.",
          "helper": "Sensorer konfigureres i den fulle fanen Sensorer, slik at paring, koblinger og gjennomgangskøer forblir synlige."
        },
        "modes": {
          "short": "Moduser",
          "title": "Aktiveringsmoduser",
          "description": "Bekreft at Aktiver hjemme eller Aktiver borte beskytter minst én vanlig sone.",
          "helper": "Se gjennom hvilke soner som deltar i hver aktiveringsmodus. Veiviseren kontrollerer bare beredskap; den aktiverer ikke alarmen."
        },
        "notifications": {
          "short": "Mål",
          "title": "Varslingsmål",
          "description": "Konfigurer minst én aktivert varslingsenhet eller gruppe (Home Assistant notify-tjenester, HTML5 eller andre mål).",
          "helper": "Bruk dette trinnet for generiske notify-tjenester og grupper. Telefoner med RUBISE-appen settes opp i neste trinn under Enheter."
        },
        "notification_test": {
          "short": "Test varsel",
          "title": "Test av varsellevering",
          "description": "Send et trygt testvarsel for oppsettet for å bekrefte at leveringen fungerer.",
          "helper": "Dette sender bare en testmelding. Det utløser ikke alarmen, SOS / Tvang, Sensorvarsler eller oppskrifter."
        },
        "history_card": {
          "short": "Historikk/kort",
          "title": "Historikk og Smart alarmkort",
          "description": "Bekreft at du har en tydelig kontrollflate for daglig bruk og en måte å gå gjennom historikken på.",
          "helper": "Oversikt er et helsedashbord. Smart alarmkort er kontrollflaten, og Historikk er den detaljerte hendelsesloggen."
        },
        "review": {
          "short": "Gjennomgang",
          "title": "Gjennomgang av beredskap",
          "description": "Se gjennom oppsettssammendraget og fullfør veiviseren.",
          "helper": "Når veiviseren fullføres, lagres et beredskapsøyeblikksbilde for brukergrensesnittet. Det endrer ikke alarmtilstand eller atferd."
        },
        "welcome": {
          "short": "Velkommen",
          "title": "Velkommen",
          "description": "Start med det viktigste, og ha avansert konfigurasjon ett klikk unna.",
          "helper": "Bruk denne veiviseren til førstegangsoppsett. Åpne de fulle fanene når du trenger detaljert justering."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Tvang",
          "description": "Se gjennom nød-PIN-koder, stille tvang, panikkatferd og varslingsmål.",
          "helper": "SOS / Tvang er valgfritt, men nødatferd bør være gjennomtenkt før noen stoler på den."
        },
        "mobile": {
          "short": "Telefoner",
          "title": "RUBISE-appen / mobiltelefoner",
          "description": "Registrer Companion-telefoner slik at de blir varslingsmål og senere kan låse opp sikre telefonhandlinger.",
          "helper": "Telefoner registreres under Enheter → Varslingsenheter. Dette trinnet konfigurerer ikke App Check i skyen."
        },
        "devices": {
          "short": "Enheter",
          "title": "Enheter og kameraer",
          "description": "Bruk Enheter-huben for telefoner, kameraer, alarmhandlinger, hendelseskilder og livssyklusverktøy.",
          "helper": "Kameraer som registreres her, oppretter administrerte kamerasensorer som du senere tildeler i Sensorer eller Soner."
        },
        "sensors_guide": {
          "short": "Sensorkart",
          "title": "Hvordan sensorer kommer inn i RUBISE",
          "description": "Sensorer ligger i fanen Sensorer. RF Bridge, MQTT-behandler, ESPHome-behandler og Kameraer mater hver sitt register på ulik måte.",
          "helper": "Dette trinnet forklarer kartet. Det parer ikke maskinvare og redigerer ikke sensorposter."
        }
      },
      "actions": {
        "openUsers": "Åpne Brukere",
        "openZones": "Åpne Soner",
        "openSensors": "Åpne Sensorer",
        "openRfBridge": "Åpne RF Bridge",
        "openModes": "Åpne Moduser",
        "openNotifications": "Åpne Varsler",
        "sendTestNotification": "Send testvarsel",
        "openRecipes": "Åpne Oppskrifter",
        "openAlarmCard": "Åpne Alarmkort",
        "openHistory": "Åpne Historikk",
        "openOverview": "Åpne Oversikt",
        "openDevices": "Åpne Enheter",
        "saveUser": "Lagre bruker",
        "updateUser": "Oppdater bruker",
        "saveZone": "Lagre sone",
        "saveMode": "Lagre modus",
        "saveNotifyTarget": "Lagre mål",
        "saveNotificationGroup": "Lagre gruppe",
        "saveHistoryCard": "Lagre innstillinger for historikk og kort",
        "openSos": "Åpne SOS / Tvang",
        "saveSos": "Lagre grunnleggende SOS / Tvang",
        "openTab": "Åpne fane",
        "markReviewed": "Marker som gjennomgått",
        "openMqttManager": "Åpne MQTT-behandler",
        "openEsphomeManager": "Åpne ESPHome-behandler",
        "openMobileDevices": "Åpne Enheter (telefoner)",
        "openCameras": "Åpne Kameraer",
        "openAlarmActions": "Åpne Alarmhandlinger"
      },
      "fields": {
        "testTarget": "Test mål",
        "severity": "Test alvorlighetsgrad",
        "userToEdit": "Bruker som skal redigeres",
        "createNewUser": "Opprett ny bruker",
        "userName": "Brukernavn",
        "role": "Rolle",
        "userEnabled": "Bruker aktivert",
        "pin": "PIN",
        "confirmPin": "Bekreft PIN",
        "adminPin": "Administrator-PIN",
        "zoneToEdit": "Sone som skal redigeres",
        "createNewZone": "Opprett ny sone",
        "zoneName": "Sonenavn",
        "zoneSensors": "Sensorer i denne sonen",
        "sensorToEdit": "Sensor som skal redigeres",
        "createNewSensor": "Opprett ny sensor",
        "sensorSource": "Sensorkilde",
        "sensorId": "Sensor-ID",
        "sensorIdHelper": "Bruk en stabil ID med små bokstaver, for eksempel entry_door.",
        "sensorName": "Sensornavn",
        "sensorType": "Sensortype",
        "zone": "Sone",
        "noZone": "Ingen sone ennå",
        "recommendedHaSensor": "Anbefalt Home Assistant-sensor",
        "chooseHaSensor": "Velg Home Assistant-sensor",
        "entityId": "Entitets-ID",
        "mqttTopic": "MQTT-topic",
        "mqttTopicHelper": "Bruk topicen per sensor som publiserer tilstanden til denne sensoren.",
        "sensorEnabled": "Sensor aktivert",
        "armMode": "Aktiveringsmodus",
        "modeLabel": "Modusetikett",
        "triggerType": "Utløsertype",
        "exitDelay": "Utgangsforsinkelse",
        "entryDelay": "Inngangsforsinkelse",
        "modeEnabled": "Modus aktivert",
        "activeZones": "Aktive soner",
        "notificationsEnabled": "Varsler aktivert",
        "notifyService": "Notify-tjeneste",
        "notifyServiceHelper": "Eksempel: notify.mobile_app_pixel_9",
        "notifyName": "Målnavn",
        "notificationLanguage": "Varslingsspråk",
        "targetEnabled": "Mål aktivert",
        "groupName": "Gruppenavn",
        "actionType": "Handlingstype",
        "actionName": "Navn på handlingsmål",
        "actionEntityId": "Handlingsentitets-ID",
        "eventType": "Hendelsestype",
        "eventDataJson": "Hendelsesdata JSON",
        "actionTarget": "Handlingsmål",
        "testAction": "Test handling",
        "historyPanel": "Aktiver Historikk-panelet",
        "cardResourceUrl": "Ressurs-URL for Smart alarmkort",
        "sosEnabled": "Aktiver SOS / Tvang",
        "defaultDuressBehavior": "Standard tvangsatferd",
        "defaultSosBehavior": "Standard SOS-atferd"
      },
      "empty": {
        "noNotificationTargets": "Ingen aktiverte varslingsmål",
        "noneYet": "Ingen ennå",
        "noSensors": "Ingen administrerte sensorer ennå",
        "noZones": "Ingen vanlige soner ennå",
        "noActionTargets": "Ingen handlingsmål ennå"
      },
      "errors": {
        "loadFailed": "Kunne ikke laste status for guidet oppsett.",
        "saveFailed": "Kunne ikke lagre fremdriften i guidet oppsett.",
        "testFailed": "Kunne ikke sende oppsettstesten.",
        "nameRequired": "Navn er påkrevd.",
        "pinRequired": "PIN er påkrevd.",
        "pinMismatch": "PIN-verdiene samsvarer ikke.",
        "adminPinRequired": "Administrator-PIN er påkrevd.",
        "userRequired": "Velg en bruker først.",
        "zoneNameRequired": "Sonenavn er påkrevd.",
        "sensorIdRequired": "Sensor-ID er påkrevd.",
        "sensorIdFormat": "Sensor-ID kan bruke bokstaver, tall, understreker og bindestreker.",
        "sensorNameRequired": "Sensornavn er påkrevd.",
        "entityRequired": "Entitets-ID er påkrevd.",
        "topicRequired": "MQTT-topic er påkrevd.",
        "notifyServiceRequired": "Notify-tjeneste er påkrevd.",
        "groupNameRequired": "Gruppenavn er påkrevd.",
        "eventTypeRequired": "Hendelsestype er påkrevd.",
        "jsonRequired": "Hendelsesdata må være gyldig JSON. Bruk {} hvis ingen data trengs.",
        "actionTargetRequired": "Velg et handlingsmål først."
      },
      "metrics": {
        "users": "Brukere",
        "admins": "Administratorer",
        "admin_credentials": "Administratorlegitimasjon",
        "normal_zones": "Vanlige soner",
        "managed": "Administrert",
        "enabled": "Aktivert",
        "assigned_enabled": "Tildelte aktiverte",
        "unassigned_enabled": "Ikke-tildelte aktiverte",
        "rf_bridge_paired": "RF paret",
        "armed_home_sensors": "Sensorer for Aktiver hjemme",
        "armed_away_sensors": "Sensorer for Aktiver borte",
        "notifications_enabled": "Varsler aktivert",
        "enabled_devices": "Aktiverte enheter",
        "groups": "Grupper",
        "unavailable": "Utilgjengelig",
        "ok": "Resultat",
        "target_type": "Måltype",
        "target_id": "Mål",
        "sent_devices": "Sendte enheter",
        "tested_at": "Testet",
        "alarm_reactions": "Alarmreaksjoner",
        "action_targets": "Handlingsmål",
        "last_test": "Siste test",
        "history_enabled": "Historikk aktivert",
        "smart_card_ready": "Smart kort klart",
        "skipped": "Hoppet over",
        "execution": "Kjøring",
        "message": "Melding",
        "enabled_modes": "Aktiverte moduser",
        "armed_home_zones": "Soner for Aktiver hjemme",
        "armed_away_zones": "Soner for Aktiver borte",
        "sos_enabled": "SOS aktivert",
        "duress_pin_enabled": "Tvangs-PIN",
        "sos_pin_enabled": "SOS-PIN",
        "companion_devices": "Companion-telefoner",
        "pending_registrations": "Ventende registreringer",
        "active_registrations": "Aktive registreringer",
        "managed_cameras": "Administrerte kameraer",
        "cameras": "Kameraer",
        "devices_reviewed": "Enheter gjennomgått",
        "enabled_managed": "Aktiverte sensorer"
      },
      "readiness": {
        "ready": "Gjeldende konfigurasjon består denne kontrollen.",
        "warning": "Dette området kan brukes, men bør gjennomgås eller testes.",
        "missing": "Dette påkrevde området må settes opp før du stoler på alarmen.",
        "optional": "Dette trinnet er valgfritt for oppsett som bare bruker varsler, eller manuelle oppsett.",
        "skipped": "Du valgte å hoppe over dette trinnet foreløpig."
      },
      "saved": "Lagret. Guidet oppsett oppdaterte beredskapskontrollene.",
      "welcome": {
        "title": "Sett opp RUBISE Home Alarm uten å forlate veiviseren",
        "description": "Denne assistenten oppretter de nødvendige brukerne, sonene, modusene, varslingsmålene, banen for telefoner med RUBISE-appen, gjennomgangen av SOS / Tvang, historikkinnstillinger, veiledning for Enheter/kameraer og en sensororientering som resten av panelet bruker.",
        "principle": "Veiviseren skriver til den samme konfigurasjonen som de vanlige fanene. Den lagrer bare oppsettsfremdriften separat."
      },
      "lists": {
        "users": "Brukere",
        "zones": "Soner",
        "sensors": "Sensorer",
        "notificationTargets": "Varslingsmål",
        "actionTargets": "Handlingsmål",
        "credentials": "Metadata for ny kobling av legitimasjon",
        "companionTargets": "Companion-mål for RUBISE-appen",
        "cameras": "Administrerte kameraer"
      },
      "direct": {
        "users": {
          "title": "Opprett eller rediger en bruker",
          "enabledHelp": "Deaktiverte brukere forblir lagret, men kan ikke betjene alarmen.",
          "adminPinHelp": "Kreves når eksisterende beskyttede innstillinger krever bekreftelse fra administrator.",
          "firstAdminHelp": "Ingen RUBISE-administrator finnes ennå, så du kan opprette den første administratoren uten en eksisterende administrator-PIN. Admin-profiler kan endre alle innstillinger og åpne konfigurasjonen fra appen. For daglig bruk bør du tildele en Bruker-profil."
        },
        "zones": {
          "title": "Opprett eller rediger en vanlig alarmsone",
          "templates": {
            "entrance": "Inngang",
            "garage": "Garasje",
            "interior": "Innendørs",
            "outdoor": "Utendørs",
            "perimeter": "Omkrets"
          }
        },
        "sensors": {
          "title": "Opprett eller rediger en administrert sensor",
          "enabledHelp": "Deaktiverte sensorer forblir lagret, men deltar ikke i aktiveringsmoduser.",
          "rfHelp": "RF-paring håndteres i fanen RF Bridge, slik at paringsdetaljer ikke går tapt under gjennomgangen."
        },
        "modes": {
          "title": "Konfigurer en vanlig aktiveringsmodus",
          "enabledHelp": "Deaktiverte moduser forblir lagret, men er ikke tilgjengelige som vanlige aktiveringshandlinger.",
          "advancedTitle": "Modusdekning",
          "advancedHelp": "Velg hvilke soner denne modusen beskytter. Inngangs- og utgangsforsinkelser bruker sekunder."
        },
        "notifications": {
          "explanation": "Opprett et aktivert varslingsmål eller en gruppe slik at alarmhendelser når fram til folk.",
          "enabledHelp": "Når du slår av varsler, forblir målene lagret, men vanlig levering stoppes.",
          "targetTitle": "Legg til en notify-tjeneste eller et generisk mål",
          "targetEnabledHelp": "Deaktiverte mål forblir lagret, men brukes ikke til levering.",
          "groupTitle": "Legg til en varslingsgruppe",
          "groupsExisting": "Eksisterende grupper er oppført i Varsler > Grupper.",
          "groupsEmpty": "Ingen varslingsgrupper er konfigurert ennå."
        },
        "actions": {
          "title": "Legg til et trygt handlingsmål",
          "entityHelp": "Bruk en Home Assistant-entitet som kan styres, for eksempel light.hall, switch.siren, scene.night eller script.alert."
        },
        "history": {
          "explanation": "Aktiver Historikk og sørg for at ressursen for Smart alarmkort er tilgjengelig for dashbord.",
          "historyHelp": "Historikk lagrer den detaljerte hendelsesloggen som brukes til gjennomgang og feilsøking.",
          "cardHelp": "Bruk den installerte ressurs-URL-en for Smart alarmkort med mindre du hoster kortet et annet sted."
        },
        "mobile": {
          "explanation": "RUBISE-appen registreres under Enheter → Varslingsenheter. Når telefonen er koblet til, blir den et varslingsmål og kan senere låse opp sikre telefonhandlinger etter beredskapskontrollene for oppsettet.",
          "statusTitle": "Status for telefonregistrering",
          "empty": "Ingen Companion-varslingsmål for RUBISE-appen er koblet til ennå.",
          "pendingHelp": "{{count}} ventende registreringer venter på administratoroppsett i Enheter.",
          "pendingHelp_one": "{{count}} ventende registrering venter på administratoroppsett i Enheter.",
          "helper": "Tillat registrering av personlig telefon for brukeren ved behov, og fullfør deretter den ventende registreringen i Enheter → Varslingsenheter."
        },
        "devices": {
          "explanation": "Enheter er huben for telefoner, kameraer, alarmhandlinger, hendelseskilder og livssyklusverktøy. Tung registrering blir værende i den fanen.",
          "hubTitle": "Enheter-hub",
          "hubBody": "Bruk Varslingsenheter for telefoner med RUBISE-appen, Kameraer for deteksjonskilder, Alarmhandlinger for sirener/lys/skript og Hendelseskilder for egendefinert inngang.",
          "camerasTitle": "Kameraer",
          "camerasBody": "Registrer Home Assistant- eller ONVIF-kameraer, aktiver deteksjonskanaler (for eksempel Person), og tildel deretter de resulterende kamerasensorene i Sensorer eller Soner.",
          "camerasEmpty": "Ingen administrerte kameraer ennå."
        },
        "sensorsGuide": {
          "title": "Legg til sensorene dine",
          "description": "Alarmen reagerer bare på sensorer du legger til. Velg hvor dine kommer fra.",
          "pathsTitle": "Hvor sensorer kommer fra",
          "assignReminder": "Når sensorene finnes, tildel dem til soner og bekreft at Aktiver hjemme / Aktiver borte dekker disse sonene.",
          "paths": {
            "sensors": {
              "title": "Fanen Sensorer",
              "body": "Legg til Home Assistant binary sensors og andre entiteter, gå gjennom uadministrerte kandidater og rediger detaljer for administrerte sensorer."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "Par RF-sensorer her. Parede enheter vises som administrerte RF-sensorer i fanen Sensorer."
            },
            "mqtt_manager": {
              "title": "MQTT-behandler",
              "body": "Aktiver MQTT-koblinger og oppdagelse. Tilkoblede topics blir administrerte MQTT-sensorer."
            },
            "esphome_manager": {
              "title": "ESPHome-behandler",
              "body": "Bygg og administrer tastaturer, paneler og legitimasjonslesere. Denne veien gjelder mer maskinvare/kontroll enn dør-/vindussensorer."
            },
            "cameras": {
              "title": "Enheter → Kameraer",
              "body": "Kameraets deteksjonskanaler oppretter administrerte kamerasensorer som kan utløse eller varsle når de er tildelt."
            }
          }
        }
      },
      "sensorSources": {
        "custom": "Manuell/egendefinert sensor",
        "mqtt": "MQTT-tilstandstopic",
        "ha_entity": "Home Assistant binær sensor"
      },
      "actionTypes": {
        "light": "Lys",
        "switch": "Bryter",
        "siren": "Sirene",
        "scene": "Scene",
        "script": "Skript",
        "helper": "Hjelper",
        "custom_event": "Egendefinert hendelse"
      },
      "testActions": {
        "turnOn": "Slå på",
        "turnOff": "Slå av",
        "toggle": "Bytt"
      },
      "sos": {
        "explanation": "SOS / Tvang håndterer signaler som bare gjelder nød. Tvang er for skjulte situasjoner med tvungen deaktivering; SOS er for eksplisitt panikk eller arbeidsflyter for hjelp nå.",
        "enabledHelp": "Lar nød-PIN-koder, konfigurerte kilder, kortgester og maskinvarepaneler opprette SOS- / tvangshendelser.",
        "duressPinHelp": "Standard tvangs-PIN: {{pin}}. Bruk den når noen tvinger deg til å deaktivere; pålitelige kontakter kan varsles stille.",
        "sosPinHelp": "Standard SOS-PIN: {{pin}}. Bruk den for eksplisitt nødaktivering, høylytt panikk, loggføring bare av hendelsen eller utløsing av alarmen, avhengig av atferden.",
        "defaultPinWarning": "Standard nød-PIN-koder er lette å gjette. Endre begge PIN-kodene før du stoler på SOS- / tvangsmodus, eller tillat standardene eksplisitt for testing.",
        "adminPinHelp": "Påkrevd fordi SOS- / tvangsinnstillinger er sikkerhetsfølsomme.",
        "behaviorGuide": "Atferdsveiledning",
        "targetsConfigured": "SOS / Tvang har {{groups}} varslingsgrupper og {{devices}} direkte enheter valgt.",
        "inheritsNotificationTargets": "Ingen dedikerte SOS- / tvangsmål er valgt ennå. Det kan likevel bruke eksisterende innstillinger for varsellevering; {{count}} aktiverte varslingsmål er tilgjengelige.",
        "inheritsNotificationTargets_one": "Ingen dedikerte SOS- / tvangsmål er valgt ennå. Det kan likevel bruke eksisterende innstillinger for varsellevering; {{count}} aktivert varslingsmål er tilgjengelig.",
        "noNotificationTargets": "Ingen aktiverte varslingsmål er konfigurert ennå. Legg til et varslingsmål før du stoler på SOS- / tvangsvarsler."
      },
      "review": {
        "coreTitle": "Sammendrag av kjerneoppsettet",
        "optionalTitle": "Valgfrie avanserte områder",
        "optionalDescription": "Disse fanene er nyttige, men er ikke påkrevd for å fullføre førstegangsoppsettet. Åpne dem når oppsettet ditt trenger dypere justering.",
        "tabGuideTitle": "Hva hver fane gjør",
        "tabGuideDescription": "Bruk dette hurtigkartet når du trenger å vite hvor en innstilling hører hjemme.",
        "status": {
          "configured": "Konfigurert",
          "reviewed": "Gjennomgått",
          "notReviewed": "Ikke gjennomgått",
          "available": "Tilgjengelig",
          "disabled": "Deaktivert"
        },
        "optionalDetails": {
          "configured": "Konfigurasjon finnes i dette området.",
          "notConfigured": "Ingen oppsett funnet ennå; gå gjennom bare hvis du trenger denne funksjonen.",
          "available": "Tilgjengelig for senere konfigurasjon.",
          "disabled": "Funksjonen er deaktivert eller utilgjengelig."
        },
        "tabs": {
          "overview": {
            "title": "Oversikt",
            "description": "Helsedashbord, beredskapssammendrag, elementer som krever oppmerksomhet, nylig aktivitet og snarveier."
          },
          "users": {
            "title": "Brukere",
            "description": "Personer, administrator-PIN-koder, legitimasjon, PIN-utestengelse og kontotilgang."
          },
          "modes": {
            "title": "Moduser",
            "description": "Aktiver hjemme, Aktiver borte, Natt, Ferie, forsinkelser og sonedeltakelse."
          },
          "zones": {
            "title": "Soner",
            "description": "Navngitte alarmområder som inngang, omkrets, innendørs, garasje eller utendørs."
          },
          "sensors": {
            "title": "Sensorer",
            "description": "Register over administrerte alarmsensorer. HA-entiteter kan legges til her; RF, MQTT, ESPHome og Kameraer mater hver sin del av denne listen."
          },
          "sensor_alerts": {
            "title": "Sensorvarsler",
            "description": "Regler som bare varsler uten å endre hovedalarmens tilstand."
          },
          "sos": {
            "title": "SOS / Tvang",
            "description": "Stille tvang, panikkatferd, nød-PIN-koder, kilder, hendelser og tester."
          },
          "notifications": {
            "title": "Varsler",
            "description": "Varslingsenheter, grupper, regler, eskalering, påminnelser og meldingsmaler."
          },
          "recipes": {
            "title": "Oppskrifter",
            "description": "Alarmreaksjoner, planlagte handlinger, ferieplaner og snarveier til alarmplanleggeren."
          },
          "devices": {
            "title": "Enheter",
            "description": "Varslingsenheter (telefoner med RUBISE-appen), Kameraer, Alarmsensorer, Alarmhandlinger, Hendelseskilder og livssyklusverktøy."
          },
          "mqtt_manager": {
            "title": "MQTT-behandler",
            "description": "Valgfri MQTT-publisering, kommandoer, oppdagelse og MQTT-styrte sensorer."
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "Integrert RF-paring, sensorgjenkjenning, gjennomgangskøer, diagnostikk og import/eksport."
          },
          "esphome_manager": {
            "title": "ESPHome-behandler",
            "description": "Genererte ESPHome-alarmpaneler, tastaturintensjoner, paneler og enhetsstatus."
          },
          "alarm_card": {
            "title": "Alarmkort",
            "description": "Oppsett av Smart alarmkort, ressurser, dashbordatferd og visuelle kortvalg."
          },
          "system": {
            "title": "System",
            "description": "Global konfigurasjon, sikkerhetskopi/gjenoppretting, revisjonslogg, guidet oppsett og vedlikeholdsverktøy."
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "Aktivert",
        "disabled": "Deaktivert",
        "passwordSet": "Administrator-PIN eller konfigurasjonspassord",
        "adminPinOnly": "Bare administrator-PIN"
      },
      "dialog": {
        "title": "Godkjenn konfigurasjonsendring",
        "description": "Konfigurasjonslås er aktivert. Skriv inn en administrator-PIN eller passordet for Konfigurasjonslås for å bruke denne ene endringen.",
        "placeholder": "Administrator-PIN eller passord for Konfigurasjonslås",
        "authorize": "Godkjenn endring",
        "invalidSecret": "Den administrator-PIN-en eller passordet for Konfigurasjonslås ble ikke godtatt.",
        "lockedOut": "Konfigurasjonsendringer er låst i {{seconds}} sekunder etter mislykkede forsøk."
      },
      "system": {
        "title": "Konfigurasjonslås",
        "heading": "Krev autorisasjon for hver konfigurasjonsendring",
        "description": "Når dette er aktivert, forblir panelet synlig, men hver lagring, sletting, paringsgodkjenning, import, tilbakestilling eller oppsettsendring krever en administrator-PIN eller passordet for Konfigurasjonslås. Dette låser ikke opp en økt.",
        "passwordStatus": "Autorisasjonsmetode",
        "lastAuthorized": "Siste godkjente endring",
        "lockoutUntil": "Konfigurasjonsendringer er låst til {{time}} etter mislykkede autorisasjonsforsøk.",
        "noAuthorizer": "Opprett en aktivert administrator-PIN eller angi et passord for Konfigurasjonslås før du aktiverer.",
        "enable": "Aktiver Konfigurasjonslås",
        "disable": "Deaktiver Konfigurasjonslås",
        "setPassword": "Angi konfigurasjonspassord",
        "changePassword": "Endre konfigurasjonspassord",
        "adminPin": "Administrator-PIN",
        "password": "Konfigurasjonspassord",
        "confirmPassword": "Bekreft passord",
        "editor": {
          "enable": "Skriv inn en administrator-PIN. Du kan også angi et passord for Konfigurasjonslås for fremtidige endringer.",
          "disable": "Skriv inn en administrator-PIN for å deaktivere Konfigurasjonslås. Det valgfrie konfigurasjonspassordet alene kan ikke deaktivere den.",
          "change_password": "Skriv inn en administrator-PIN, og angi deretter et nytt passord for Konfigurasjonslås. La passordet stå tomt for å bare bruke administrator-PIN."
        },
        "errors": {
          "adminPinRequired": "Skriv inn en administrator-PIN.",
          "passwordMismatch": "Passordbekreftelsen samsvarer ikke."
        }
      },
      "lockNow": "Lås nå",
      "applyMine": "Bruk min",
      "useCurrent": "Bruk gjeldende",
      "editHistory": "Nylige endringer",
      "editingUntil": "Redigering opplåst til {{time}}",
      "runtimeDegraded": "Lagret; bruk under kjøring mislyktes.",
      "auditPending": "Endringen er gjennomført; registrering av aktiviteten venter på gjenoppretting. Ikke gjenta operasjonen.",
      "setupCodeUnavailable": "Tilbakestillingen er allerede gjennomført. Oppsettskoden kan ikke vises igjen; start en ny tilbakestilling om nødvendig.",
      "saving": "Lagrer..."
    },
    "backup": {
      "title": "Sikkerhetskopi / gjenoppretting",
      "heading": "Assistent for sikkerhetskopi / gjenoppretting",
      "description": "Eksporter en trygg sikkerhetskopi av RUBISE Home Alarm, valider en importert sikkerhetskopi, sammenlign den med dette systemet og gjenopprett valgte seksjoner bevisst.",
      "safety": {
        "title": "Sikkerhet",
        "summary": "Hemmeligheter er utelatt som standard. Gjenoppretting krever autorisasjon for Konfigurasjonslås når Konfigurasjonslås er aktivert.",
        "blocked": "Blokkert: {{blockers}}.",
        "ready": "Klar: alarm- og sikkerhetsarbeidsflyter er inaktive."
      },
      "actions": {
        "createBackup": "Opprett sikkerhetskopi",
        "importBackup": "Importer / sammenlign sikkerhetskopi",
        "download": "Last ned sikkerhetskopi",
        "validate": "Valider sikkerhetskopi",
        "compare": "Sammenlign med gjeldende oppsett",
        "previewRestore": "Forhåndsvis gjenoppretting",
        "applyRestore": "Bruk gjenoppretting"
      },
      "export": {
        "scope": "Omfang for sikkerhetskopi",
        "customSectionsHelp": "Velg nøyaktig hvilke konfigurasjonsseksjoner som skal tas med.",
        "name": "Navn på sikkerhetskopi",
        "note": "Valgfri merknad",
        "namePlaceholder": "Før større konfigurasjonsendring",
        "notePlaceholder": "Beskriv hvorfor denne sikkerhetskopien ble opprettet"
      },
      "exportScope": {
        "full": "Full sikkerhetskopi",
        "core": "Kjernealarmoppsett",
        "rfBridge": "Bare RF Bridge",
        "notifications": "Varsler",
        "recipes": "Oppskrifter",
        "sosDuress": "SOS / Tvang",
        "esphomeManager": "ESPHome-behandler",
        "mqtt": "MQTT",
        "ui": "Panel- og kortgrensesnitt",
        "custom": "Egendefinerte seksjoner",
        "auditLog": "Revisjonslogg for konfigurasjon"
      },
      "exportScopeDescriptions": {
        "full": "Inkluderer alle støttede konfigurasjonsseksjoner med sensitive hemmeligheter fjernet.",
        "core": "Brukere, metadata for ny kobling av legitimasjon, soner, moduser og administrerte sensorer.",
        "rfBridge": "Parede RF-sensorer, parings-metadata og RF Bridge-innstillinger.",
        "notifications": "Varslingsenheter, grupper, regler, Sensorvarsler og meldingsmaler.",
        "recipes": "Alarmreaksjoner, tidsplaner, handlingsmål og utløsere for Smart aktivering.",
        "sosDuress": "SOS- / tvangsinnstillinger og kilder.",
        "esphomeManager": "Konfigurasjon av ESPHome-behandler og bygger.",
        "mqtt": "MQTT-brokerkonfigurasjon uten hemmeligheter.",
        "ui": "Alarmkort, historikkpanel, språk, klokke og kompatibilitetsinnstillinger for grensesnittet.",
        "custom": "Bare seksjonene som er valgt nedenfor.",
        "auditLog": "Arkiverte oppføringer i konfigurasjonsrevisjonen. Dette tas ikke med i vanlige sikkerhetskopier med mindre det velges."
      },
      "sections": {
        "users": "Brukere",
        "zones": "Soner",
        "modes": "Moduser",
        "sensors": "Sensorer",
        "sensorAlerts": "Sensorvarsler",
        "notifications": "Varsler",
        "notificationTemplates": "Varslingsmaler",
        "recipes": "Oppskrifter",
        "smartArmTriggers": "Utløsere for Smart aktivering",
        "sosDuress": "SOS / Tvang",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome-behandler",
        "mqtt": "MQTT",
        "alarmCard": "Alarmkort",
        "history": "Historikk",
        "system": "System",
        "auditLog": "Revisjonslogg for konfigurasjon",
        "deviceCapabilities": "Enhetsfunksjoner",
        "mobileApp": "Metadata for mobilapp (ny registrering kreves)",
        "credentials": "Metadata for ny kobling av legitimasjon",
        "guidedTest": "Kjør guidet alarmtest",
        "escalation": "Eskalering",
        "resourceLifecycle": "Ressurslivssyklus (fjernede og gjenopprettede elementer)"
      },
      "options": {
        "includeHistory": "Ta med aktivitets-/historikkposter",
        "includeSosIncidents": "Ta med brukergrensesnittposter for SOS-hendelser",
        "includeRfEvidence": "Ta med RF Bridge-bevis og paringsgjennomganger",
        "includeHashedCredentials": "Ta med trygge hashede bruker-PIN-koder",
        "hashedCredentialsWarning": "Ta bare med hashede bruker-PIN-koder når du flytter mellom systemer du stoler på. Vanlige PIN-koder, passord for Konfigurasjonslås, tokener og rå legitimasjon eksporteres aldri.",
        "secretSafety": "Portable sikkerhetskopier utelater PIN-hasher, hemmeligheter for Konfigurasjonslås, legitimasjonshasher, tokener, kjøretidstilstand, hendelser og posisjonsdata. Legitimasjonsmetadata gjenopprettes deaktivert og må kobles på nytt.",
        "includeAuditLog": "Ta med revisjonslogg for konfigurasjon",
        "includeRfDetail": "Legger til oppbevarte paringsgjennomganger og RF-utbrudd.",
        "includeAuditDetail": "Legger til den sladdede revisjonsseksjonen for administratorkonfigurasjon.",
        "includeSosDetail": "Legger til oppbevarte hendelsesposter etter portabel hemmelighetsfiltrering.",
        "includeHistoryDetail": "Legger til oppbevart aktivitet, alarmhendelser, varsellevering og avreisehistorikk uten koordinater."
      },
      "import": {
        "file": "Portabel sikkerhetskopifil",
        "fileHelp": "Velg et RUBISE .rubisebackup-arkiv. Manifestet, seksjonene, sjekksummene og sikkerhetsgrensene valideres før sammenligning.",
        "pasteJson": "Lim inn JSON for sikkerhetskopi",
        "placeholder": "Lim inn JSON for sikkerhetskopi her..."
      },
      "summary": {
        "valid": "Sikkerhetskopiarkivet er gyldig",
        "invalid": "Sikkerhetskopiarkivet krever oppmerksomhet",
        "created": "Opprettet: {{time}}",
        "warnings": "Advarsler",
        "errors": "Feil",
        "counts": {
          "users": "Brukere",
          "zones": "Soner",
          "managedSensors": "Administrerte sensorer",
          "rfBridgeSensors": "RF Bridge-sensorer",
          "notificationDevices": "Varslingsenheter",
          "notificationRules": "Varslingsregler",
          "notificationTemplates": "Varslingsmaler",
          "recipes": "Oppskrifter",
          "sosSources": "SOS-kilder",
          "esphomeDevices": "ESPHome-enheter",
          "auditEntries": "Revisjonsposter",
          "registeredActionTargets": "Registrerte handlingsmål"
        }
      },
      "compare": {
        "ready": "Forhåndsvisning av gjenoppretting er klar",
        "blocked": "Forhåndsvisningen av gjenoppretting fant blokkerende konflikter",
        "description": "Se gjennom endrede seksjoner før du bruker en gjenoppretting.",
        "diff": "{{added}} lagt til · {{changed}} endret · {{removed}} fjernet",
        "status": {
          "missing": "Mangler",
          "unchanged": "Uendret",
          "changed": "Endret",
          "added": "Lagt til"
        },
        "revisionBound": "Denne gjenopprettingsplanen er knyttet til den gjeldende konfigurasjonen og utløper etter 15 minutter."
      },
      "restore": {
        "title": "Gjenopprett sikkerhetskopi",
        "description": "Velg seksjoner, forhåndsvis endringer og skriv RESTORE før du bruker. Gjenopprettingen oppdaterer bare konfigurasjonen etter denne eksplisitte bekreftelsen.",
        "sectionsHelp": "Velg seksjonene som skal gjenopprettes. La risikable seksjoner stå uavmerket hvis du bare trenger en del av sikkerhetskopien.",
        "confirmationRequired": "Skriv RESTORE før du bruker denne sikkerhetskopien.",
        "mode": {
          "label": "Gjenopprettingsmodus",
          "selective": "Selektiv erstatning",
          "mergeSafe": "Trygg sammenslåing",
          "fullReplace": "Full erstatning"
        },
        "modeDescriptions": {
          "selective": "Erstatt bare de valgte seksjonene fra sikkerhetskopien.",
          "mergeSafe": "Legg til manglende kompatible elementer og blokker kjente konflikter.",
          "fullReplace": "Erstatt de valgte seksjonene nøyaktig slik de er lagret i sikkerhetskopien."
        },
        "confirm": {
          "label": "Bekreftelse",
          "placeholder": "Skriv RESTORE",
          "description": "Dette hindrer utilsiktede gjenopprettinger. Aktiv alarmatferd endres ikke direkte av sikkerhetskopiassistenten."
        }
      },
      "results": {
        "exportReady": "Nedlastingen av sikkerhetskopien er klar.",
        "fileLoaded": "{{name}} er lastet inn.",
        "restoreComplete": "Gjenopprettingen er fullført for {{count}} seksjoner.",
        "restoreComplete_one": "Gjenopprettingen er fullført for {{count}} seksjon.",
        "restoreCleanupWarning": "Gjenopprettingen er fullført. Noe oppfølgingsarbeid i lagringen krever oppmerksomhet."
      },
      "errors": {
        "requestFailed": "Forespørselen om sikkerhetskopi mislyktes.",
        "exportMissingBackup": "Eksportsvaret inneholdt ingen sikkerhetskopi.",
        "fileReadFailed": "Kunne ikke lese den valgte sikkerhetskopifilen.",
        "backupJsonRequired": "Velg eller lim inn en JSON-fil for sikkerhetskopi.",
        "invalidJson": "JSON for sikkerhetskopien er ugyldig.",
        "noRestoreSections": "Velg minst én seksjon som skal gjenopprettes.",
        "archiveRequired": "Velg en .rubisebackup-fil først.",
        "archiveTooLarge": "Den valgte sikkerhetskopien overskrider grensen på 10 MB.",
        "previewRequired": "Forhåndsvis gjenopprettingen på nytt før du bruker den."
      },
      "recovery": {
        "create": "Opprett lokalt øyeblikksbilde",
        "title": "Lokale gjenopprettingsøyeblikksbilder",
        "restore": "Gjenopprett valgt øyeblikksbilde",
        "created": "Lokalt gjenopprettingsøyeblikksbilde er opprettet.",
        "restored": "Lokalt gjenopprettingsøyeblikksbilde er gjenopprettet.",
        "empty": "Ingen lokale gjenopprettingsøyeblikksbilder er tilgjengelige.",
        "createConfirmation": "Skriv CREATE for å lage et lokalt gjenopprettingsøyeblikksbilde.",
        "restoreConfirmation": "Velg et øyeblikksbilde og skriv RESTORE for å gjenopprette det.",
        "confirmation": "Skriv CREATE for et nytt øyeblikksbilde, eller RESTORE for det valgte øyeblikksbildet",
        "description": "Private øyeblikksbilder fra nøyaktig samme installasjon. De forlater aldri Home Assistant og kan ikke lastes ned."
      }
    },
    "auditLog": {
      "title": "Revisjonslogg for konfigurasjon",
      "heading": "Spor konfigurasjonsendringer",
      "description": "Se hvem som endret innstillinger i RUBISE Home Alarm, når det skjedde og hvilke felt som ble endret. Hemmeligheter er alltid sladdet.",
      "open": "Åpne revisjonslogg",
      "close": "Lukk revisjonslogg",
      "empty": "Ingen revisjonsoppføringer for konfigurasjon samsvarer med gjeldende filtre.",
      "loaded": "{{count}} revisjonsoppføringer er lastet.",
      "loaded_one": "{{count}} revisjonsoppføring er lastet.",
      "exported": "Eksporten av revisjonsloggen er klar.",
      "confirmPurge": "Fjerne revisjonsoppføringer som er eldre enn den valgte oppbevaringsperioden? Denne handlingen oppretter en ny revisjonsoppføring.",
      "purged": "{{count}} revisjonsoppføringer er fjernet.",
      "purged_one": "{{count}} revisjonsoppføring er fjernet.",
      "filters": {
        "category": "Kategori",
        "actor": "Aktør",
        "dateRange": "Datoområde",
        "search": "Søk"
      },
      "actions": {
        "refresh": "Oppdater",
        "export": "Eksporter",
        "exportJson": "Eksporter JSON",
        "exportCsv": "Eksporter CSV",
        "purge": "Fjern gamle oppføringer",
        "viewDetails": "Vis detaljer",
        "hideDetails": "Skjul detaljer"
      },
      "settings": {
        "title": "Revisjonsinnstillinger",
        "enabled": "Revisjonslogg aktivert",
        "retentionDays": "Oppbevaringsperiode",
        "maxEntries": "Maks antall oppføringer",
        "saved": "Revisjonsinnstillingene er lagret."
      },
      "retention": {
        "days": "{{days}} dager",
        "forever": "For alltid"
      },
      "categories": {
        "users": "Brukere",
        "modes": "Moduser",
        "zones": "Soner",
        "sensors": "Sensorer",
        "sensorAlerts": "Sensorvarsler",
        "notifications": "Varsler",
        "notificationTemplates": "Varslingsmaler",
        "recipes": "Oppskrifter",
        "smartArmTriggers": "Smarte aktiveringsutløsere",
        "sosDuress": "SOS / Tvang",
        "rfBridge": "RF Bridge",
        "esphome": "ESPHome-behandler",
        "mqtt": "MQTT",
        "alarmCard": "Alarmkort",
        "system": "System",
        "configLock": "Konfigurasjonslås",
        "backupRestore": "Sikkerhetskopi / gjenoppretting",
        "guidedSetup": "Guidet oppsett",
        "history": "Historikk",
        "auditLog": "Revisjonslogg for konfigurasjon",
        "deviceCapabilityRegistry": "Register over enhetsfunksjoner",
        "guidedTest": "Kjør guidet alarmtest"
      },
      "actor": {
        "system": "System"
      },
      "details": {
        "action": "Handling",
        "method": "Metode",
        "noFieldChanges": "Ingen endringer på feltnivå ble registrert for denne oppføringen."
      },
      "sensitive": {
        "changed": "Endret",
        "set": "Angitt",
        "notSet": "Ikke angitt"
      },
      "summary": {
        "updated": "Konfigurasjon oppdatert",
        "created": "Konfigurasjon opprettet",
        "deleted": "Konfigurasjon slettet",
        "enabled": "Konfigurasjon aktivert",
        "disabled": "Konfigurasjon deaktivert",
        "restored": "Konfigurasjon gjenopprettet",
        "exported": "Konfigurasjon eksportert"
      },
      "errors": {
        "loadFailed": "Kunne ikke laste revisjonsloggen.",
        "exportFailed": "Kunne ikke eksportere revisjonsloggen.",
        "purgeFailed": "Kunne ikke fjerne oppføringer fra revisjonsloggen.",
        "settingsFailed": "Kunne ikke lagre revisjonsinnstillingene."
      }
    },
    "deviceCapabilities": {
      "title": "Register over enhetsfunksjoner",
      "description": "Se gjennom styrbare Home Assistant-entiteter, registrer pålitelige handlingsmål og test handlinger som brukes av alarmoppskrifter.",
      "open": "Åpne registeret",
      "refresh": "Oppdater funksjoner",
      "system": {
        "heading": "Gå gjennom handlingsmål",
        "summary": "{{registered}} registrert · {{available}} tilgjengelige · {{untested}} ikke testet · {{unavailable}} utilgjengelige"
      },
      "summary": {
        "availableEntities": "Tilgjengelige entiteter",
        "registeredTargets": "Registrerte mål",
        "untestedTargets": "Ikke testede mål",
        "unavailableTargets": "Utilgjengelige mål"
      },
      "sections": {
        "registered": "Registrerte handlingsmål",
        "registeredDescription": "Pålitelige mål som RUBISE kan tilby i Oppskrifter, tidsplaner og redigerere for alarmreaksjoner.",
        "available": "Tilgjengelige styrbare entiteter",
        "availableDescription": "Home Assistant-entiteter med kjente trygge handlinger. Ukjente domener kan fortsatt brukes via manuelle tjenestekall.",
        "manual": "Manuelle reserveløsninger",
        "manualDescription": "Registrer en Home Assistant-entitet manuelt, eller fortsett å bruke egendefinerte hendelser og avanserte tjenestekall."
      },
      "filters": {
        "search": "Søk",
        "domain": "Domene",
        "area": "Område",
        "availableOnly": "Bare tilgjengelige",
        "registeredOnly": "Bare registrerte"
      },
      "actions": {
        "registerTarget": "Registrer mål",
        "editTarget": "Rediger mål",
        "deleteTarget": "Slett mål",
        "test": "Test",
        "refresh": "Oppdater"
      },
      "fields": {
        "entity": "Entitet",
        "friendlyName": "Vennlig navn",
        "category": "Kategori",
        "preferredAction": "Foretrukket handling",
        "defaultParameters": "Standardparametere",
        "notes": "Notater",
        "lastTested": "Sist testet"
      },
      "capabilities": {
        "turnOn": "Slå på",
        "turnOff": "Slå av",
        "toggle": "Bytt",
        "activate": "Aktiver",
        "run": "Kjør",
        "lock": "Lås",
        "unlock": "Lås opp",
        "openCover": "Åpne",
        "closeCover": "Lukk",
        "stopCover": "Stopp",
        "press": "Trykk",
        "volumeSet": "Angi volum",
        "manualService": "Manuelt tjenestekall"
      },
      "capabilityDescriptions": {
        "turn_on": "Slå entiteten på.",
        "turn_off": "Slå entiteten av.",
        "toggle": "Bytt entitetens tilstand.",
        "activate_scene": "Aktiver en scene.",
        "run_script": "Kjør et skript.",
        "lock": "Lås en låsentitet.",
        "unlock": "Lås opp en låsentitet.",
        "open_cover": "Åpne en cover.",
        "close_cover": "Lukk en cover.",
        "stop_cover": "Stopp cover-bevegelsen.",
        "press_button": "Trykk på en knappentitet.",
        "volume_set": "Angi volumet til mediespilleren.",
        "manual_service": "Bruk et avansert Home Assistant-tjenestekall."
      },
      "parameters": {
        "brightness": "Lysstyrke",
        "brightnessPct": "Lysstyrke",
        "transition": "Overgang",
        "duration": "Varighet",
        "tone": "Tone",
        "volume": "Volum"
      },
      "status": {
        "available": "Tilgjengelig",
        "unavailable": "Utilgjengelig",
        "unknown": "Ukjent"
      },
      "warnings": {
        "entityUnavailable": "Entiteten er utilgjengelig",
        "entityMissing": "Entiteten mangler",
        "unsupportedAction": "Handlingen støttes ikke",
        "unknownCapability": "Ukjent funksjon",
        "untestedTarget": "Mål som ikke er testet",
        "securitySensitiveAction": "Sikkerhetssensitiv handling",
        "loudActionRequiresConfirmation": "Høylytt handling",
        "manualServiceUsed": "Manuell tjeneste"
      },
      "test": {
        "title": "Test handlingsmål",
        "warningSiren": "Dette kan aktivere en sirene eller en høylytt enhet. Fortsette?",
        "warningUnlock": "Opplåsing er sikkerhetssensitivt og anbefales ikke for alarmautomatiseringer.",
        "confirmRisky": "Denne handlingen kan være høylytt eller sikkerhetssensitiv. Fortsette?",
        "testing": "Tester...",
        "success": "Testen lyktes",
        "failed": "Testen mislyktes"
      }
    },
    "escalation": {
      "title": "Eskalering",
      "description": "Konfigurer flere varsler hvis en alarm- eller SOS-hendelse forblir uløst. Standardmål varsles umiddelbart som før; eskaleringsmål kontaktes først etter forsinkelsen.",
      "enabled": "Aktiver eskalering",
      "delayValue": "{{seconds}} s forsinkelse",
      "delay": {
        "label": "Eskaler etter",
        "default": "Standard er 600 sekunder (10 minutter). Minimum er 60 sekunder."
      },
      "targets": "Eskaleringsmål",
      "targetsHelp": "Velg ekstra varslingsgrupper eller enkeltenheter som bare kontaktes under eskalering.",
      "targetCount": "{{count}} mål",
      "targetCount_one": "{{count}} mål",
      "groups": "Varslingsgrupper",
      "devices": "Enkeltenheter",
      "severity": "Alvorlighetsgrad",
      "fireEvent": "Utløs Home Assistant-hendelse",
      "eventName": "Hendelsesnavn",
      "eventHelp": "Avanserte automatiseringer kan lytte etter denne Home Assistant-hendelsen.",
      "stopWhenAcknowledged": "Stopp når kvittert",
      "alarm": {
        "title": "Alarmeskalering",
        "description": "Eskaler når alarmen forblir utløst etter forsinkelsen.",
        "flowHelp": "Vanlige alarmmål varsles umiddelbart. Eskaleringsmål varsles bare hvis alarmen fortsatt er aktiv etter forsinkelsen."
      },
      "sos": {
        "title": "Eskalering av SOS / Tvang",
        "description": "Eskaler når en SOS- eller tvangshendelse forblir aktiv etter forsinkelsen.",
        "flowHelp": "Vanlige SOS-mål varsles umiddelbart. Eskaleringsmål varsles bare hvis hendelsen fortsatt er aktiv etter forsinkelsen."
      },
      "repeat": {
        "enabled": "Gjenta eskalering",
        "interval": "Gjenta hver",
        "maxRepeats": "Maks antall gjentakelser",
        "maxRepeatsHelp": "0 betyr at den fortsetter å gjenta til alarmen eller hendelsen er løst."
      },
      "warning": {
        "title": "Bruk eskalering med forsiktighet",
        "body": "Eskalering kan varsle flere personer eller utløse eksterne automatiseringer hvis en alarm- eller SOS-hendelse forblir uløst. Test arbeidsflyten og sørg for at mottakerne forstår hva meldingen betyr.",
        "silentDuress": "Eskalering av stille tvang kan avsløre nødstatus for flere mottakere eller automatiseringer. Eskaler bare til pålitelige mål.",
        "autoReset": "Disse modusene tilbakestiller alarmen før forsinkelsen er over, så den eskaleres aldri: {modes}. Bruk en kortere forsinkelse, eller slå av «Tilbakestill automatisk etter tidsavbrudd» for disse modusene."
      },
      "test": {
        "alarmNotification": "Test varsel om alarmeskalering",
        "sosNotification": "Test varsel om SOS-eskalering",
        "event": "Utløs testhendelse for eskalering",
        "success": "Eskaleringstesten er sendt.",
        "failed": "Eskaleringstesten mislyktes."
      },
      "history": {
        "alarmScheduled": "Alarmeskalering planlagt",
        "alarmCancelled": "Alarmeskalering avbrutt",
        "alarmSent": "Alarmeskalering sendt",
        "sosScheduled": "SOS-eskalering planlagt",
        "sosCancelled": "SOS-eskalering avbrutt",
        "sosSent": "SOS-eskalering sendt"
      },
      "events": {
        "alarmEscalated": "Alarm eskalert",
        "sosEscalated": "SOS eskalert"
      },
      "errors": {
        "noTargets": "Velg eskaleringsmål eller aktiver Home Assistant-hendelsen.",
        "invalidDelay": "Eskaleringsforsinkelsen må være minst 60 sekunder.",
        "targetMissing": "Ett eller flere eskaleringsmål finnes ikke lenger."
      },
      "people": "Personer"
    },
    "settingsSave": {
      "saved": "Lagret",
      "unsaved": "{{count}} ulagrede endringer",
      "unsaved_one": "{{count}} ulagret endring",
      "saving": "Lagrer...",
      "discard": "Forkast",
      "retry": "Prøv igjen",
      "failed": "Lagring mislyktes",
      "failedWithReason": "Lagring mislyktes: {{reason}}",
      "configLockRequired": "Opplåsing kreves",
      "conflict": "Innstillingene ble endret et annet sted. Oppdater og se gjennom før du lagrer.",
      "partialFailure": "Noen innstillinger kunne ikke lagres.",
      "reloaded": "Innstillingene er lagret og oppdatert.",
      "noPendingChanges": "Ingen ventende endringer",
      "discardConfirm": "Forkaste {{count}} ulagrede endringer?",
      "discardConfirm_one": "Forkaste {{count}} ulagret endring?",
      "leaveConfirm": "Noen endringer er ennå ikke bekreftet som lagret. Forlate likevel?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Aktivitet og Historikk",
        "description": "Slå sammen gjentatte PIR- eller bevegelsesutbrudd til én lesbar aktivitetsøkt i Oversikt, Historikk og Smart alarmkort. Rå RF Bridge-diagnostikk og vurdering av alarmutløsning er uendret.",
        "enabled": {
          "label": "Slå sammen gjentatt bevegelsesaktivitet",
          "description": "Når dette er aktivert, vises gjentatte bevegelseshendelser fra den samme sensoren som én kort økt i stedet for mange dupliserte rader."
        },
        "viewMode": {
          "label": "Standard aktivitetsvisning",
          "description": "Gruppert visning holder den vanlige historikken lesbar. Rå visning er fortsatt tilgjengelig via aktivitets-API-et med view=raw."
        }
      },
      "viewModes": {
        "grouped": "Grupperte økter",
        "raw": "Rå hendelser"
      },
      "types": {
        "pir": "PIR-bevegelse",
        "motion": "Bevegelse",
        "door": "Dør",
        "contact": "Kontakt",
        "window": "Vindu",
        "generic": "Generell aktivitet"
      },
      "typeHelp": {
        "pir": "Aktivert som standard for vanlige PIR-utbrudd.",
        "motion": "Aktivert som standard for bevegelsesliknende hendelser.",
        "door": "Deaktivert som standard slik at åpne-/lukkehistorikken forblir nøyaktig.",
        "contact": "Deaktivert som standard slik at kontaktoverganger forblir nøyaktige.",
        "window": "Deaktivert som standard slik at åpne-/lukkehistorikken for vinduer forblir nøyaktig.",
        "generic": "Deaktivert som standard for ukjent eller blandet aktivitet."
      },
      "fields": {
        "gapSeconds": "Start ny økt etter",
        "gapSecondsHelp": "Hvis den samme sensoren rapporterer igjen etter så mange sekunder, vises det som en ny aktivitetsrad.",
        "maxSessionSeconds": "Maksimal gruppert økt",
        "maxSessionSecondsHelp": "Lengste tid én sammenslått økt kan dekke før senere hendelser starter en ny økt."
      },
      "sensor": {
        "title": "Sammenslåing av aktivitet",
        "description": "Overstyr aktivitetsgruppering bare for denne sensoren. Alarmutløsning bruker fortsatt den første hendelsen umiddelbart.",
        "modes": {
          "default": "Bruk systemstandard",
          "enabled": "Grupper alltid denne sensoren",
          "disabled": "Grupper aldri denne sensoren"
        }
      },
      "card": {
        "repeatCount": "{{count}} hendelser",
        "repeatCount_one": "{{count}} hendelse"
      },
      "history": {
        "session": "Aktivitetsøkt",
        "sessionSummary": "{{count}} rå hendelser over {{seconds}} s",
        "sessionSummary_one": "{{count}} rå hendelse over {{seconds}} s",
        "started": "Startet",
        "ended": "Avsluttet"
      },
      "defaults": {
        "title": "Standardpolicy for gruppering",
        "description": "Disse tidsinnstillingene brukes av alle aktivitetstyper som er satt til å bruke standardpolicyen."
      },
      "overrides": {
        "title": "Policyer per sensortype",
        "description": "Velg hvilke aktivitetstyper som grupperes. Åpne en rad bare når den typen trenger egendefinert tidsinnstilling.",
        "effectiveTiming": "{{gap}} s mellomrom · {{max}} s maks"
      },
      "status": {
        "enabled": "Aktivert",
        "disabled": "Deaktivert",
        "default": "Bruker standard",
        "custom": "Egendefinert tidsinnstilling"
      },
      "override": {
        "edit": "Rediger",
        "close": "Lukk",
        "done": "Ferdig",
        "reset": "Tilbakestill til standard",
        "policy": "Policy",
        "defaultDescription": "Denne typen bruker den globale standarden: {{gap}} s før en ny økt og {{max}} s maksimal øktvarighet.",
        "disabledDescription": "Denne aktivitetstypen forblir nøyaktig og grupperes ikke.",
        "modes": {
          "default": "Bruk standard",
          "custom": "Egendefinert",
          "disabled": "Deaktivert"
        }
      }
    },
    "help": {
      "shared": {
        "on": "På",
        "off": "Av",
        "action": "? Hjelp",
        "open": {
          "sos": "Åpne SOS / Tvang",
          "mqtt_manager": "Åpne MQTT-behandler",
          "zones": "Åpne Soner",
          "modes": "Åpne Moduser",
          "system": "Åpne System",
          "devices": "Åpne Enheter",
          "sensors": "Åpne Sensorer",
          "alarm_card": "Åpne Alarmkort",
          "esphome_manager": "Åpne ESPHome-behandler",
          "notifications": "Åpne Varsler"
        },
        "close": "Lukk hjelp",
        "contents": "Hjelpinnhold",
        "related": "Relaterte innstillinger",
        "currentSnapshot": "Sammendrag av gjeldende konfigurasjon",
        "readOnly": "Denne veiledningen er skrivebeskyttet. Å åpne den sender ikke inn eller forsinker konfigurasjonsendringer."
      },
      "users": {
        "snapshot": {
          "total": "Brukere",
          "lockout": "PIN-utestengelse",
          "enabled": "Aktiverte brukere",
          "temporary": "Tidsplaner for midlertidig tilgang"
        },
        "title": "Hjelp for brukere",
        "sections": {
          "troubleshooting": {
            "title": "Feilsøking",
            "bullet1": "PIN avvist: bekreft riktig bruker-PIN, vinduet for midlertidig tilgang og gjeldende utestengelsesstatus.",
            "bullet3": "Fingeravtrykk eller RFID mangler: bekreft at den administrerte ESPHome-enheten og registreringstjenesten er tilgjengelige.",
            "body": "Når tilgang nektes, kontroller kontoen, tidsplanen, rollen, legitimasjonen, leseren og utestengelsestilstanden i den rekkefølgen.",
            "bullet5": "Uventet tilgang: deaktiver først brukeren, og gå deretter gjennom hver legitimasjon og nylig aktivitet før du aktiverer noe på nytt.",
            "bullet2": "Brikke ignorert: bekreft at registreringen er fullført, at aliaset er aktivert og at den konfigurerte leseren mottok en ikke-retained skanning.",
            "bullet4": "Handling nektet etter identifisering: legitimasjonen fungerte, men brukerens rolle eller policy for tillatte handlinger tillot ikke den forespurte handlingen."
          },
          "testing": {
            "title": "Test tilgang trygt",
            "bullet1": "Bekreft at brukeren er aktivert og at statusen for midlertidig tilgang er Aktiv eller Ubegrenset.",
            "bullet4": "Tilbakekall testlegitimasjonen etter validering når den ikke er ment for løpende bruk.",
            "bullet2": "Aktiver en lavrisikomodus for testing, og verifiser deretter at den forventede brukeren kan deaktivere når rollen tillater det.",
            "bullet3": "Test én legitimasjon om gangen og inspiser brukeraktivitet eller diagnostikk for den løste identiteten.",
            "warning": "Ikke test utestengelse, tvang eller SOS-atferd uten å varsle andre som kan motta nødvarsler.",
            "body": "Test nye brukere og legitimasjon mens alarmen er deaktivert og en annen deaktiveringsmetode kontrollert av administrator er tilgjengelig."
          },
          "roles": {
            "title": "Roller og tillatelser",
            "bullet2": "Bruker: aktivere og deaktivere gjennom godkjente RUBISE-kontrollbaner.",
            "body": "Rollene Administrator, Bruker og Gjest har med vilje ulik myndighet. Administratorprofiler kan endre alle innstillinger og åpne konfigurasjonen fra appen. For daglig bruk, tilordne en Bruker-profil.",
            "warning": "Velg den minst kraftfulle rollen som fortsatt støtter personens vanlige rutine.",
            "bullet1": "Administrator: aktivere, deaktivere, endre PIN-koder og konfigurere beskyttede tidsinnstillinger.",
            "bullet3": "Gjest: bare aktivere. En Gjest kan ikke deaktivere med mindre rollen eller implementeringen endres av en fremtidig eksplisitt policy.",
            "example": "Eksempel: et husstandsmedlem som vanligvis betjener alarmen bruker Bruker. En kortvarig besøkende som bare skal sikre eiendommen kan bruke Gjest."
          },
          "examples": {
            "title": "Vanlige oppsettsmønstre",
            "bullet3": "Kort besøk: rollen Gjest med et avgrenset vindu for midlertidig tilgang.",
            "body": "Bygg tilgang rundt personer og ansvar, ikke rundt enheter.",
            "bullet1": "Hovedbeboer: rollen Bruker, unik PIN og valgfri personlig brikke eller fingeravtrykk.",
            "bullet2": "Systemvedlikeholder: rollen Administrator med en sterk PIN som bare brukes til beskyttet konfigurasjon.",
            "bullet4": "Mistet brikke: tilbakekall eller slett det aliaset, og registrer deretter en erstatning uten å endre brukerens PIN.",
            "example": "Når én legitimasjon er mistet, fjern bare den legitimasjonen med mindre all tilgang for personen skal stoppe."
          },
          "temporary": {
            "title": "Midlertidig og utløpende tilgang",
            "bullet2": "Et sluttidspunkt er påkrevd når midlertidig tilgang er aktivert.",
            "bullet3": "Valgfrie varsler om start, før utløp og utløp bruker vanlig varslingsruting.",
            "bullet1": "Tider lagres trygt og vises med den konfigurerte tidssonen i Home Assistant og klokkeformatet i RUBISE.",
            "example": "Eksempel: opprett en Gjest hvis tilgang begynner før et planlagt besøk og utløper kort tid etter. Test legitimasjonen mens vinduet er aktivt.",
            "body": "Midlertidig tilgang legger til et start- og sluttvindu for en bruker uten å opprette en separat alarmmotor. Før vinduet er tilgangen planlagt; i vinduet fungerer legitimasjonen normalt; etterpå avslås autorisasjon."
          },
          "overview": {
            "title": "Hvordan brukere og autorisasjon fungerer",
            "bullet1": "Bruk én bruker per person slik at aktivitet og tilgangsbeslutninger forblir forståelige.",
            "bullet3": "Endringer i beskyttede brukerinnstillinger følger den eksisterende policyen for Konfigurasjonslås.",
            "bullet2": "Bruk beskrivende navn, men legg aldri en PIN eller rå legitimasjonsverdi i et navn eller en etikett.",
            "body2": "Å deaktivere en bruker avslår all legitimasjon knyttet til den brukeren. Legitimasjon gir aldri mer tillatelse enn eieren har.",
            "body": "En RUBISE-bruker representerer én person eller tilgangsidentitet. Rollen definerer hvilke alarmhandlinger som er tillatt, mens hver PIN, brikke, RFID-legitimasjon eller hvert fingeravtrykk beviser hvilken bruker som ber om handlingen."
          },
          "lockout": {
            "title": "PIN-utestengelse og mislykkede forsøk",
            "bullet3": "Avvisning fra legitimasjonsleser holdes adskilt fra regnskapet for PIN-feil.",
            "bullet1": "En vellykket PIN-autentisering tilbakestiller den akkumulerte eskaleringstilstanden for utestengelse.",
            "bullet2": "Tomme eller ugyldige numeriske innstillinger avvises i stedet for å i det stille erstatte lagrede verdier.",
            "warning": "Ikke deaktiver utestengelse bare for å gjøre testing enklere. Bruk en dedikert testbruker og bekreft den lagrede PIN-koden i stedet.",
            "body": "PIN-utestengelse bremser gjentatte feil PIN-forsøk. Etter den konfigurerte feilgrensen blokkerer RUBISE PIN-autentisering i den innledende varigheten; senere utestengelser blir lengre ved hjelp av eskaleringsmultiplikatoren."
          },
          "credentials": {
            "title": "PIN-koder, brikker, RFID og fingeravtrykk",
            "bullet2": "RFID- og fingeravtrykkregistrering bruker det valgte administrerte ESPHome-panelet når det støttes.",
            "warning": "Bekreft leseren og brukeren som vises i registreringspanelet før du godtar ny legitimasjon.",
            "bullet1": "Brikkeregistrering krever den forventede leseren og samsvarende verifiseringsskanninger før bekreftelse.",
            "bullet3": "Å deaktivere eller tilbakekalle én legitimasjon deaktiverer ikke automatisk brukeren eller brukerens annen legitimasjon.",
            "bullet4": "Ukjente lesere, ukjent legitimasjon og avviste retained MQTT-skanninger teller ikke som mislykkede PIN-forsøk.",
            "example": "Eksempel: én bruker kan ha en PIN for tastaturet og et brikkealias for en veggleser. Begge løses til samme tillatelser og brukeraktivitetsidentitet.",
            "body": "En PIN verifiseres av RUBISE og vises aldri etter at den er lagret. Brikker og fysisk legitimasjon lagres som beskyttede identiteter eller maskerte aliaser i stedet for å eksponere rå verdier."
          }
        },
        "intro": "Forstå roller, PIN-koder, midlertidig tilgang og legitimasjonen som identifiserer personer overfor RUBISE Home Alarm.",
        "safetyNote": "Legitimasjon autoriserer alarmhandlinger. Deaktiver en konto eller legitimasjon umiddelbart når tilgangen skal stoppe; del ikke administrator-PIN-koder."
      },
      "modes": {
        "title": "Hjelp for moduser",
        "snapshot": {
          "zones": "Navngitte soner",
          "enabled": "Aktiverte moduser",
          "sensors": "Kjente sensorer",
          "total": "Støttede moduser"
        },
        "sections": {
          "troubleshooting": {
            "title": "Feilsøking",
            "bullet3": "Feil forsinkelse: inspiser overstyringen per sone før inngangsforsinkelsen for hele modusen.",
            "bullet5": "Ny sone uventet aktiv: lagre en eksplisitt soneinnstilling i hver berørt modus.",
            "body": "Når en modus oppfører seg uventet, sammenlign sensor-, sone-, utelatelses- og timinglagene.",
            "bullet4": "Alarmen ble uventet tilbakestilt: kontroller om automatisk tilbakestilling av utløsning er aktivert og dens tidsavbrudd.",
            "bullet1": "Modus mangler: bekreft at den er aktivert; skjulte deaktiverte moduser kan også være utelatt av grensesnittinnstillinger.",
            "bullet2": "Sensoren utløste ikke: bekreft at sensoren er aktivert, ikke bare for varsling, ikke utelatt og i en aktiv sone."
          },
          "testing": {
            "title": "Test en modus trygt",
            "bullet4": "Deaktiver under en inngangsforsinkelse og bekreft at ingen Utløst-hendelse følger.",
            "bullet1": "Bekreft at modusen er aktivert og noter forsinkelsene for utgang, inngang og per sone.",
            "warning": "Varsle husstandsmedlemmer og deaktiver sirenehandlinger når en stille test er nødvendig.",
            "body": "Bruk en kontrollert gjennomgang med varsler og en kjent deaktiveringslegitimasjon tilgjengelig.",
            "bullet2": "Aktiver modusen og verifiser at nedtellingen for Aktiverer avsluttes før den beskyttede tilstanden vises.",
            "bullet3": "Aktiver én sensor fra hver aktive sone og bekreft forventet atferd for Venter eller Utløst.",
            "bullet5": "Gå gjennom Alarmhistorikk og Varslingshistorikk for separate livssyklushendelser for inngangsforsinkelse og utløsning."
          },
          "overview": {
            "title": "Hva en aktiveringsmodus styrer",
            "bullet1": "Deaktiverte moduser forblir konfigurert, men kan ikke starte en ny aktiveringsovergang.",
            "bullet3": "En alarm som allerede er aktivert må deaktiveres før en annen modus kan velges.",
            "bullet2": "En utgangsforsinkelse på null aktiverer umiddelbart; en positiv forsinkelse går først inn i tilstanden Aktiverer.",
            "body2": "Den stabile tekniske modusnøkkelen endres ikke når du tilpasser visningsetiketten, så automatiseringer og lagrede referanser forblir kompatible.",
            "body": "En aktiveringsmodus er en lagret beskyttelsespolicy. Den styrer om modusen er tilgjengelig, visningsetiketten, hvilke soner som deltar, hvilke sensorer som er utelatt og hvordan timing for utgang, inngang og utløsning fungerer."
          },
          "zones": {
            "title": "Soner og sensorutelatelser",
            "bullet4": "Å utelate en sensor overstyrer dens aktive sone for den modusen.",
            "bullet3": "Å deaktivere en sone hindrer medlemssensorene i å utløse den modusen.",
            "bullet2": "Ikke tilordnet er en ekte policygruppe for sensorer som ikke er i en navngitt sone.",
            "bullet1": "En sone som ennå ikke er lagret i en eldre modusarkonfigurasjon behandles som aktiv som standard.",
            "warning": "Etter å ha lagt til, flyttet, gitt nytt navn til eller slettet soner, åpne hver aktiverte modus og verifiser sonemedlemskap og forsinkelser.",
            "body": "Soner er brede beskyttelsesgrupper. Sensorutelatelser er smale unntak innenfor én modus. Bruk soner til den vanlige strukturen og utelatelser bare for bevisste forskjeller per sensor."
          },
          "examples": {
            "title": "Modus-eksempler og grensetilfeller",
            "bullet3": "Natt: utvalgt bevegelse i underetasjen utelatt mens ytre åpninger forblir aktive.",
            "bullet1": "Hjemme: inngang og yttergrense aktive, innendørs bevegelse inaktiv, inngangsdør forsinket.",
            "bullet2": "Borte: inngang, yttergrense og innendørs aktive, med nok utgangstid til å forlate huset trygt.",
            "body": "Behandle hver modus som en uavhengig sjekkliste i stedet for å anta at én modus arver en annen.",
            "bullet4": "Åpen sensor ved aktivering: vanlig aktiveringsvalidering kan blokkere eller rapportere tilstanden i henhold til gjeldende policy.",
            "example": "En sensor som er flyttet til en ny sone kan bli aktiv i moduser der den sonen ennå ikke har noen lagret innstilling. Gå gjennom modusen i stedet for å stole på den gamle sonetilordningen."
          },
          "evaluation": {
            "title": "Hvordan sensorhendelser vurderes",
            "bullet2": "En sensor som står i modusens utelatelser ignoreres for den modusen.",
            "bullet1": "Den administrerte sensoren må være aktivert og kvalifisert for alarmutløsning.",
            "bullet5": "En duplisert eller senere hendelse kan ikke omgå de kanoniske reglene for alarmtilstand.",
            "bullet3": "Sensorens navngitte sone, eller Ikke tilordnet når den ikke har noen, må være aktiv i modusen.",
            "bullet4": "Soneoverstyringen av timing brukes; ellers brukes modusens utløsertype og inngangsforsinkelse.",
            "body": "RUBISE vurderer en administrert sensorhendelse i en fast rekkefølge før den starter en inngangsforsinkelse eller utløsning.",
            "example": "Eksempel: en aktivert dørsensor i en aktiv Inngang-sone med en egendefinert sone-forsinkelse på 30 sekunder starter Venter i 30 sekunder, selv om modusens standard er umiddelbar."
          },
          "settings": {
            "title": "Etiketter, forsinkelser og utløseratferd",
            "bullet1": "Umiddelbar utløseratferd bruker ingen inngangsadvarsel for den berørte sonen.",
            "bullet3": "Med automatisk tilbakestilling av forblir Utløst aktiv til en autorisert deaktivering.",
            "bullet4": "Timing per sone kan bruke modusens standard, tvinge umiddelbar atferd eller definere en egendefinert forsinkelse.",
            "bullet2": "Atferd med inngangsforsinkelse starter Venter, og utløser bare hvis alarmen ikke deaktiveres i tide.",
            "warning": "En kort inngangsforsinkelse reduserer responstiden. En lang forsinkelse gir mer tid før alarmen utløses fullt ut.",
            "body": "Utgangsforsinkelsen styrer hvor lenge aktiveringen venter. Inngangsforsinkelsen styrer advarselsperioden før en beskyttet hendelse blir en utløsning. Tidsavbrudd for utløsning gjelder bare når automatisk tilbakestilling av utløsning er aktivert."
          },
          "types": {
            "title": "Hjemme, Borte, Natt, Ferie og Tilpasset omgåelse",
            "bullet3": "Aktiver natt kan tilpasses soveområder og inngangsatferd om natten.",
            "warning": "Modusnavn er bare veiledning. Gå gjennom de aktive sonene som vises i hvert modus-kort.",
            "bullet4": "Aktiver ferie kan bruke strengere eller mer langvarig beskyttelse for en tom eiendom.",
            "bullet1": "Aktiver hjemme beskytter vanligvis innganger og yttergrensesensorer mens folk er inne.",
            "bullet5": "Aktiver tilpasset omgåelse er en ekstra eksplisitt policy, ikke et automatisk midlertidig unntak.",
            "bullet2": "Aktiver borte inkluderer vanligvis innendørs bevegelsessensorer i tillegg til innganger og yttergrensesensorer.",
            "body": "RUBISE støtter fem stabile moduser: Aktiver hjemme, Aktiver borte, Aktiver natt, Aktiver ferie og Aktiver tilpasset omgåelse. Navnene beskriver tiltenkt bruk, men den faktiske beskyttelsen kommer fra din lagrede sone- og timingkonfigurasjon."
          }
        },
        "intro": "Lær hvordan hver aktivert modus velger soner, forsinkelser og sensorunntak før alarmen kan utløses.",
        "safetyNote": "Modusendringer påvirker fremtidig aktivering og utløserbeslutninger. Test endringer mens systemet er deaktivert og verifiser hver beskyttet inngang før du stoler på dem."
      },
      "zones": {
        "title": "Hjelp for Soner",
        "snapshot": {
          "named": "Navngitte soner",
          "empty": "Tomme soner",
          "assigned": "Tilordnede sensorer",
          "unassigned": "Ikke tilordnede sensorer"
        },
        "sections": {
          "overview": {
            "title": "Hva soner gjør",
            "bullet2": "En sone kan være tom mens enheter planlegges eller byttes.",
            "bullet3": "Sensorvarsler og kilder bare for varsling er adskilt fra vanlig vurdering av soneutløsning.",
            "body2": "Sonenavn er for mennesker; RUBISE beholder en stabil intern sonenøkkel når du gir en eksisterende sone nytt navn.",
            "bullet1": "Bruk soner som samsvarer med beskyttelsesatferd, som Inngang, Yttergrense, Innendørs eller en etasje eller et område.",
            "body": "En sone grupperer administrerte alarmsensorer slik at hver modus kan aktivere gruppen og bruke én timingpolicy. En sensor kan tilhøre mer enn én navngitt sone."
          },
          "troubleshooting": {
            "title": "Feilsøking",
            "bullet1": "Sensor mangler: bekreft at den finnes og er aktivert i Sensorer før du tilordner den.",
            "bullet5": "Navn som ser like ut: sammenlign administrerte sensor-ID-er i Sensorer før du endrer medlemskap.",
            "bullet3": "Slettet sone påvirker fortsatt et modussammendrag: åpne og lagre modusen for å fjerne eller erstatte utdaterte timingreferanser.",
            "bullet4": "Sensor utløser mens den antas å være ubeskyttet: inspiser policyen for målsonen eller Ikke tilordnet og modusutelatelser.",
            "bullet2": "Sensor vises under flere policyer: gå gjennom alle dens medlemskap i vanlige soner og de aktive sonene i gjeldende modus.",
            "body": "Når en sensor vises under feil policy, start med dens administrerte sensor-ID, gå gjennom hver vanlig sone som inneholder den, og kontroller deretter hvilke av disse sonene som er aktive i modusen."
          },
          "unassigned": {
            "title": "Ikke tilordnede sensorer",
            "bullet1": "Hver modus kan beskytte eller ignorere Ikke tilordnet uavhengig.",
            "bullet2": "Når en navngitt sone slettes, flyttes sensorene uten noen annen sone automatisk til Ikke tilordnet.",
            "bullet3": "Nye sensorer forblir Ikke tilordnet til du bevisst plasserer dem i en navngitt sone.",
            "warning": "Ikke anta at en ikke tilordnet sensor ignoreres. Standard modus-policy kan beskytte Ikke tilordnet.",
            "body": "Ikke tilordnet er den beregnede gruppen av administrerte sensorer som ikke tilhører noen navngitt sone. Det er ikke en lagret sone som kan gis nytt navn eller slettes."
          },
          "testing": {
            "title": "Test sonendringer trygt",
            "bullet1": "Utvid hver sone og bekreft at den inneholder sensorene du forventer.",
            "bullet3": "Åpne hver aktiverte modus og bekreft aktive soner og forsinkelser per sone.",
            "bullet2": "Kontroller listen Ikke tilordnet for sensorer som er flyttet av en sletting eller en ufullstendig redigering.",
            "bullet4": "Aktiver en kontrollert testmodus og aktiver én representativ sensor per endret sone.",
            "bullet5": "Bekreft forventet inngangsforsinkelse eller umiddelbar utløsning, og deaktiver deretter med en autorisert legitimasjon.",
            "body": "Etter å ha redigert soner, verifiser den resulterende policyen fra både sidene Soner og Moduser før du aktiverer som vanlig."
          },
          "membership": {
            "title": "Legg til, gi nytt navn, flytt og slett",
            "bullet3": "Sletting fjerner den navngitte sonen. Sensorer uten noen annen sone blir Ikke tilordnet.",
            "bullet1": "Å gi nytt navn beholder den eksisterende interne sonenøkkelen og sensormedlemskapet.",
            "bullet4": "Å slette en sone sletter ikke dens sensorer eller deres aktivitetshistorikk.",
            "bullet2": "Å flytte en sensor endrer hvilken sonepolicy og hvilken forsinkelse per sone som gjelder for fremtidige hendelser.",
            "warning": "Gjeldende sletting omskriver ikke automatisk hver lagret referanse til modusforsinkelser. Gå gjennom og lagre berørte moduser etter sletting.",
            "body": "Når du legger til eller redigerer en sone, bestemmer du hvilke sensorer den inneholder. Valgte sensorer blir også værende i andre navngitte soner de tilhører."
          },
          "modeImpact": {
            "title": "Hvordan sonendringer påvirker moduser",
            "bullet3": "En sone som har fått nytt navn beholder policyen sin fordi den interne nøkkelen er uendret.",
            "bullet2": "En nyopprettet sone uten en eksplisitt eldre modusinnstilling behandles som aktiv.",
            "bullet4": "En slettet sone forsvinner fra grensesnittet for Soner; sensorene uten noen annen sone følger policyen for Ikke tilordnet.",
            "bullet1": "En sensor som flyttes til en annen sone følger umiddelbart modus-policyen til målsonen.",
            "example": "Eksempel: å flytte en innendørs bevegelsessensor til Inngang kan gi den en inngangsforsinkelse i modusen Borte hvis Inngang har en forsinket overstyring.",
            "body": "Moduser lagrer valg av aktive soner og valgfrie forsinkelser etter stabil sonenøkkel. Å endre medlemskap kan derfor endre beskyttelsen uten å endre selve modus-kortet."
          },
          "behavior": {
            "title": "Alltid på og bekreftelse fra to sensorer",
            "body": "Hver sone har to valgfrie atferder under Soneatferd i sonedialogen.",
            "bullet1": "Alltid på (24 timer): sonens sensorer utløser alarmen umiddelbart i enhver tilstand, også Deaktivert og under utgangs- eller inngangsforsinkelse. Ingen modus, noe unntak eller omgåelse av åpen sensor kan dempe dem.",
            "bullet2": "Bruk Alltid på for gass-, vann- eller sabotasjesensorer som må utløse sirenen. Uten det sender disse sensorene bare sitt Sensorvarsel mens alarmen er deaktivert.",
            "bullet3": "Trenger en andre sensor: én enkelt utløsning utløser ikke alarmen. En annen sensor i samme sone må også utløses innenfor vinduet (10 til 600 sekunder). En ubekreftet utløsning registreres bare i historikken.",
            "bullet4": "Bekreftelse krever minst to sensorer og kan ikke kombineres med Alltid på. En sensor som også er i en sone uten bekreftelse utløser fortsatt alene.",
            "warning": "En sone med Alltid på går av dag og natt, også mens du er hjemme og alarmen er deaktivert. En enkelt dørkontakt i en bekreftelsessone utløser aldri alarmen alene."
          },
          "examples": {
            "title": "Praktiske oppsett og grensetilfeller",
            "bullet1": "Inngang: dører som brukes ved vanlig ankomst, ofte med en inngangsforsinkelse.",
            "bullet2": "Yttergrense: vinduer og ytre åpninger som kan utløse umiddelbart.",
            "bullet3": "Innendørs: bevegelsessensorer som vanligvis er aktive i Borte og inaktive i Hjemme.",
            "bullet4": "Ikke tilordnet: midlertidig oppbevaringsområde som likevel må gjennomgås i hver modus.",
            "body": "Foretrekk et lite antall atferdsfokuserte soner fremfor mange rom med identiske policyer.",
            "example": "Hvis ett vindu trenger annen atferd enn resten av Yttergrense, bruk en sensorutelatelse i modusen eller en egen sone bare når forskjellen er tilsiktet og vedlikeholdes."
          }
        },
        "intro": "Organiser administrerte sensorer i navngitte beskyttelsesgrupper og forstå hvordan sonendringer påvirker aktiverte moduser.",
        "safetyNote": "Soner organiserer alarmbeslutninger; de erstatter ikke sensoraktivering, modusutelatelser eller timing per modus.",
        "modeReviewWarning": "Viktig: etter enhver endring av sonemedlemskap, nytt navn eller sletting, gå gjennom hver aktiverte modus. Policy for nye eller ikke tilordnede soner kan være aktiv som standard, og timingreferanser til slettede soner kan bli værende i lagrede moduser til modusen oppdateres."
      },
      "sensorAlerts": {
        "severity": {
          "info": "Info",
          "warning": "Advarsel",
          "critical": "Kritisk",
          "emergency": "Nød"
        },
        "snapshot": {
          "total": "Regler",
          "enabled": "Aktiverte regler",
          "recent": "Nylige varsler",
          "scheduled": "Planlagte regler",
          "severity": "Standard alvorlighet",
          "disabled": "Deaktiverte regler"
        },
        "related": {
          "rules": "Åpne Regler",
          "zones": "Åpne Soner",
          "sensors": "Åpne Sensorer",
          "recent": "Åpne Nylige varsler",
          "notifications": "Åpne Varsler",
          "messageEditor": "Åpne Meldingsredigering",
          "history": "Åpne Varslingshistorikk",
          "settings": "Åpne innstillinger for Sensorvarsler"
        },
        "sections": {
          "edgeCases": {
            "title": "14. Grensetilfeller",
            "bullet1": "Deaktiverte eller utilgjengelige kilder gir ikke et varsel og endrer ikke alarmtilstanden.",
            "bullet2": "Endringer i sonemedlemskap trer i kraft under kjøring; tomme eller slettede soner kan ikke utløses.",
            "bullet3": "Et slettet mål eller en tom gruppe kan etterlate ingen aktivert mottaker, så ingen sending hevdes.",
            "warning": "En aktivert alarm kan uavhengig behandle den samme kilden gjennom sin vanlige modus-policy.",
            "bullet4": "Varslingsfeil endrer aldri alarmtilstanden, og andre løste enheter forsøkes fortsatt i rekkefølge.",
            "bullet5": "Regler, innstillinger, Nylige varsler og tidsstempler for ventetid lagres i lagringen for Sensorvarsler; opprydding etter oppbevaring gjelder fortsatt.",
            "body": "Administrerte hendelser vurderes som aktivitet; eksplisitte inaktive hendelser og inaktive tilstander ignoreres. Home Assistant binary sensors utløses bare ved en ekte overgang fra en inaktiv verdi til den konfigurerte aktive verdien, ikke kontinuerlig mens de er aktive."
          },
          "events": {
            "title": "11. Home Assistant-hendelser",
            "warning": "Unngå automatiseringssløyfer som gjentatte ganger endrer den samme kilden. Legg til betingelser og en passende ventetid.",
            "bullet2": "Den er ment for avanserte automatiseringer i Home Assistant. For å kjøre handlinger fra RUBISE selv, koble regelen til en Alarmreaksjon; Sensorvarsler kjører ingen andre handlinger.",
            "bullet1": "Hendelsen inneholder renset metadata om regel, kilde, sensor, sone, alvorlighet, tidsplan og mål der det er tilgjengelig.",
            "body": "Når global hendelsespublisering og regelens hendelsesalternativ er aktivert, utløser RUBISE rubise_home_alarm_sensor_alert etter å ha registrert det kvalifiserte varselet."
          },
          "uses": {
            "title": "13. Vanlig bruk",
            "bullet4": "Port: kontakt, Alltid, ventetid på 30 sekunder.",
            "bullet3": "Medisinskap: kontakt, Alltid, omsorgspersonens enhet, Advarsel.",
            "bullet1": "Bakskur: bevegelse, Alltid, eierens enhet, Advarsel, ventetid på 5 minutter.",
            "bullet2": "Frittstående garasje: sone, 22:00–07:00, sikkerhetsgruppe, Advarsel, ventetid på 2 minutter.",
            "bullet5": "Fryserdør: template binary sensor som bare aktiveres etter ønsket åpen varighet.",
            "body": "Velg en alvorlighet og ventetid som passer til kostnaden ved gjentatt aktivitet, ikke til hvor viktig romnavnet høres ut."
          },
          "recent": {
            "title": "9. Nylige varsler",
            "bullet1": "Det er ikke Alarmhistorikk, Varslingshistorikk eller permanent revisjonslagring.",
            "bullet2": "Oppbevaringsdager og maksimalt antall oppføringer styres i Innstillinger og ryddes automatisk.",
            "bullet3": "Tøm Nylige varsler fjerner bare denne strømmen, ikke regler, sensorer, tidsstempler for ventetid, Alarmhistorikk eller Varslingshistorikk.",
            "body": "Nylige varsler er en kort kjøretidsstrøm av ekte utløsninger av Sensorvarsler som passerte kildematching, tidsplan, ventetid og målløsning. Den kan vise regel, kilde, sone, alvorlighet, mottakersammendrag og tid."
          },
          "testing": {
            "title": "15. Trygg testing",
            "bullet1": "Bruk én testenhet og alvorlighet Info eller Advarsel.",
            "bullet4": "Test en nattlig tidsplan nær starten, midnatt og slutten.",
            "bullet3": "Gjenta innenfor og utenfor ventetiden for å verifisere grensene for undertrykkelse.",
            "bullet2": "Mens alarmen er deaktivert, aktiver kilden og bekreft at hovedalarmen forblir Deaktivert.",
            "bullet5": "Test bare samspill med en aktivert alarm etter å ha gått gjennom sirener, eskaleringer, reaksjoner og en pålitelig deaktiveringsmetode.",
            "warning": "Varsle personer som kan motta sikkerhetsvarsler før du tester atferd for Kritisk, Nød eller aktivert alarm.",
            "body": "Test først ruting, deretter ekte aktivering, ventetid, tidsplan og til slutt samspill med alarmen i et kontrollert miljø."
          },
          "creating": {
            "title": "4. Opprette en regel",
            "bullet2": "Velg alvorlighet Info, Advarsel, Kritisk eller Nød.",
            "bullet1": "Velg én eller flere aktiverte varslingsenheter eller grupper.",
            "bullet3": "Velg Alltid, Planlagt eller Deaktivert og konfigurer en ventetid.",
            "bullet4": "Valgfrie kontroller omfatter en Home Assistant-hendelse og plassering bare for varsling der kildetypen støtter det.",
            "bullet5": "Lagre, og bruk deretter Test for å verifisere ruting og gjengivelse av meldingen uten å simulere en endring av sensortilstand.",
            "example": "Et tydelig navn som Aktivitet i bakskuret er lettere å feilsøke enn en enhetsmodell eller intern entitets-ID.",
            "body": "Åpne Regler, velg Legg til varselregel, gi den et formålsbasert navn, velg deretter Administrert sensor, Home Assistant binary sensor eller Sone, og velg de nøyaktige kildene."
          },
          "troubleshooting": {
            "title": "16. Feilsøking",
            "bullet4": "Feil tid: verifiser tidssonen i Home Assistant, dens preferanse for 12/24 timer og nattvinduets startdag.",
            "bullet5": "Soneregel stoppet: bekreft at sonen fortsatt finnes og inneholder aktiverte sensorer.",
            "bullet2": "Ingen Nylig-oppføring: hendelsen mislyktes i matching, tidsplan, ventetid eller målløsning.",
            "bullet6": "HA-hendelse mangler: aktiver både globale hendelser for Sensorvarsler og regelens hendelsesalternativ.",
            "bullet1": "Nylig oppføring, men ingen telefonvarsel: inspiser Varslingshistorikk og enhetens leveringsatferd.",
            "bullet3": "For mange varsler: forleng ventetiden, snevre inn tidsplanen eller bruk en varighetsbevisst template binary sensor.",
            "body": "Hvis Test fungerer, men ekte aktivitet ikke gjør det, kontroller global aktivering, regelen, kildens tilstandsovergang, tidsplan, ventetid, kildeaktivering, gjeldende sonemedlemskap og målets tilgjengelighet i den rekkefølgen."
          },
          "alertOnly": {
            "title": "8. Sensorer bare for varsling",
            "bullet3": "Å flytte en sensor endrer dens vanlige modus- og sone-atferd.",
            "bullet1": "Bare varsling er et valg for sensororganisering, ikke en varslingsbryter.",
            "warning": "Gå gjennom Moduser og sonemedlemskap før du bekrefter en flytting til bare varsling.",
            "bullet2": "Det gjelder ikke regler for Home Assistant binary sensors eller direkte for soneregler.",
            "body": "Støttede regler for administrerte sensorer kan flytte sensorer inn i det dedikerte området for bare varsling. Sensoren forblir aktivert for Sensorvarsler, men utløser ikke hovedalarmen gjennom den sonetilordningen."
          },
          "targets": {
            "title": "5. Mål og alvorlighet",
            "bullet1": "Info passer for rutinemessig aktivitet.",
            "bullet2": "Advarsel er for aktivitet som krever oppmerksomhet.",
            "bullet3": "Kritisk og Nød kan velge sterkere enhetsatferd og bør brukes bevisst.",
            "bullet4": "Varslingshistorikk registrerer faktiske leveringsforsøk per enhet; Nylige varsler er bare strømmen av utløsninger for Sensorvarsler.",
            "warning": "Rutinemessig bevegelse med alvorlighet Kritisk eller Nød kan gi lyd eller volumoverstyring som er konfigurert for den enheten.",
            "body": "En regel løser valgte grupper og enheter til gjeldende aktiverte varslingsenheter. Grupper bruker sitt gjeldende medlemskap. Hvis ingen aktivert mottaker løses, sender ikke RUBISE og oppretter ikke en vellykket utløsning under Nylige varsler."
          },
          "overview": {
            "title": "1. Hva Sensorvarsler gjør",
            "bullet1": "De aktiverer eller deaktiverer ikke alarmen.",
            "bullet2": "De går ikke inn i Inngangsforsinkelse eller Utløst.",
            "bullet3": "De aktiverer ikke sirener, alarmreaksjoner eller Oppskrifter.",
            "bullet4": "Leveringsinnstillinger for varslingsenheter og atferd i Meldingsredigering gjelder fortsatt.",
            "body2": "Etter at en ekte sending er forsøkt, lagrer RUBISE en renset oppføring under Nylige varsler og kan utløse en valgfri Home Assistant-hendelse.",
            "example": "Bruk Sensorvarsler for et skur, en port, en postkasse, et skap, en fryserdør, et verksted, et lagerrom eller annen aktivitet det er verdt å vite om uten å behandle den som et innbrudd.",
            "body": "Sensorvarsler varsler deg når valgte binære aktivitetskilder blir aktive, selv mens RUBISE Home Alarm er deaktivert. En samsvarende regel kontrollerer sin tidsplan, ventetid per kilde og aktiverte varslingsmål før den sender."
          },
          "sources": {
            "title": "3. Kilder og regeltyper",
            "bullet2": "Soneregler lagrer sone-ID-er og løser gjeldende medlemskap under kjøring.",
            "bullet3": "Å flytte en sensor inn i eller ut av en valgt sone endrer hva soneregelen overvåker.",
            "bullet4": "En tom, slettet eller ugyldig sone kan ikke gi et varsel og krever gjennomgang av konfigurasjonen.",
            "bullet1": "Numeriske entiteter overvåkes ikke direkte; opprett først en threshold- eller template binary sensor i Home Assistant.",
            "example": "Fryser-temperatur over en grense: numerisk sensor -> threshold binary sensor i Home Assistant -> Sensorvarsel-regel.",
            "body": "Regler for administrerte sensorer overvåker kilder administrert av RUBISE, inkludert støttede sensorer fra RF Bridge, MQTT, ESPHome, Home Assistant og egendefinerte sensorer. Regler for Home Assistant binary sensors overvåker valgte binary_sensor-entiteter. Soneregler overvåker de gjeldende medlemmene av valgte RUBISE-soner."
          },
          "settings": {
            "title": "10. Innstillinger for Sensorvarsler",
            "bullet2": "Standarder fyller nye eller ufullstendige regelverdier; de endrer ikke hovedalarmens moduser.",
            "bullet3": "Disse innstillingene endrer ikke inngangsforsinkelse, påminnelser om utløsning, sirener eller alarmvarslingsregler.",
            "bullet1": "Regelspesifikke mål, alvorlighet, ventetid, tidsplan og hendelsesinnstillinger har forrang der de er lagret.",
            "body": "Innstillinger inneholder standarder for Sensorvarsler og grenser for kjøretidsstrømmen: standardgruppe, alvorlighet, ventetid, automatisk Home Assistant-tid, policy for Home Assistant-hendelser og oppbevaring og maksimalt antall oppføringer for Nylige varsler."
          },
          "schedules": {
            "title": "6. Tidsplaner og tidsvinduer",
            "example": "Frittstående garasje: hverdager 22:00–06:00 og helger 23:00–08:00.",
            "bullet1": "Flere vinduer kan dekke ulike perioder på hverdager og i helger.",
            "bullet3": "Endringer mellom sommer- og vintertid følger tidssonedataene fra Home Assistant.",
            "bullet2": "Gjeldende tidssone i Home Assistant brukes automatisk; en ugyldig plattformtidssone faller trygt tilbake til UTC under kjøring.",
            "body2": "Et nattvindu som mandag 22:00 til 06:00 starter mandag kveld og fortsetter inn i tirsdag morgen. Den valgte dagen er startdagen.",
            "body": "Alltid tillater aktivitet når som helst. Planlagt tillater aktivitet bare innenfor ett av de lagrede vinduene. Deaktivert beholder regelen, men lar den aldri utløses."
          },
          "limits": {
            "title": "17. Grenser og automatiseringer i Home Assistant",
            "bullet2": "Bruk Home Assistant-automatiseringer for vilkårlige tjenester, skript, nye forsøk, forgrening eller enhetsstyring.",
            "bullet3": "Bruk hovedalarmen for innbruddstilstand, inngangsforsinkelse, sirener, reaksjoner, påminnelser og eskalering.",
            "bullet1": "Bruk en threshold- eller template binary sensor i Home Assistant for numeriske verdier, varigheter eller sammensatte betingelser.",
            "bullet4": "Bruk Sensorvarsler til kortfattet aktivitetsbevissthet med forutsigbare tidsplaner, ventetider, mål og alvorlighet.",
            "body": "Sensorvarsler overvåker med vilje binær aktivitet og gir ruting bare for varsling. De er ikke en generell automatiseringsmotor."
          },
          "cooldown": {
            "title": "7. Ventetid og gjentatt aktivitet",
            "bullet4": "Å tømme Nylige varsler tilbakestiller ikke tidsstemplene for ventetid i reglene.",
            "bullet1": "Aktivitet innenfor ventetiden forkastes, ikke satt i kø for senere levering.",
            "bullet2": "En aktivering er kvalifisert når medgått tid er lik eller større enn ventetiden.",
            "bullet3": "Tidsstempler for ventetid oppdateres etter at mottakere er løst og varslingsforsøk er fullført.",
            "example": "Med en ventetid på 60 sekunder undertrykkes aktivitet kl. 12:00:20 etter et varsel kl. 12:00:00; aktivitet kl. 12:01:00 kan være kvalifisert.",
            "body": "Ventetiden kontrolleres per regel og per utløsende kilde. I en soneregel undertrykker ikke ventetiden til én sensor automatisk en annen sensor i samme sone."
          },
          "comparison": {
            "title": "2. Sensorvarsler kontra hovedalarmen",
            "bullet1": "Den samme fysiske sensoren kan delta i begge systemene.",
            "bullet2": "Et Sensorvarsel undertrykker aldri en vanlig alarmutløsning når sensoren er kvalifisert i den aktiverte modusen.",
            "bullet3": "Å legge en sensor til i hver modus gjør den til innbruddsdeteksjon; å legge til en varselregel rapporterer bare kvalifisert aktivitet.",
            "warning": "Når du tester en sensor som også tilhører en aktiv alarmsone, forvent begge utfall og planlegg for sirener, eskaleringer og alarmvarsler.",
            "body": "Hovedalarmen beskytter aktive soner i henhold til gjeldende aktiverte modus og kan gå inn i Inngangsforsinkelse eller Utløst. Sensorvarsler er uavhengige regler bare for varsling med egne kilder, tidsplan, mål, alvorlighet og ventetid."
          },
          "tutorials": {
            "title": "12. Veiledninger",
            "bullet1": "Bekreft at Test vises i Varslingshistorikk.",
            "bullet3": "Gjenta innenfor ventetiden og verifiser at ingen andre varsler sendes.",
            "bullet4": "Bruk et kort midlertidig tidsplanvindu for å verifisere atferd innenfor og utenfor.",
            "bullet2": "Bekreft at ekte aktivering vises både i Varslingshistorikk og Nylige varsler.",
            "example": "For en postkassekontakt, velg kontaktkilden, alvorlighet Info, Alltid, én personlig enhet og fjern varsel av.",
            "body": "Start med én kilde med lav risiko og én kjent enhet. Lagre en Alltid-aktiv Info-regel med kort ventetid, bruk Test, og utfør deretter én ekte aktivering mens alarmen er deaktivert."
          }
        },
        "title": "Hjelp for Sensorvarsler",
        "openAria": "Åpne hjelp for Sensorvarsler",
        "intro": "Lær hvordan overvåking av sensorer og soner bare for varsling fungerer uten å endre den viktigste alarmtilstanden.",
        "safetyNote": "Sensorvarsler kan varsle mens alarmen er deaktivert, men de aktiverer, deaktiverer, starter aldri Inngangsforsinkelse, utløser sirener eller kjører alarmreaksjoner."
      },
      "sosDuress": {
        "title": "Hjelp for SOS / Tvang",
        "intro": "Forstå nødprofiler, PIN-koder, hendelser, varsler, kontroller på Smart alarmkort, maskinvarekilder og trygg testing.",
        "openAria": "Åpne hjelp for SOS og Tvang",
        "safetyNote": "SOS og Tvang kan kontakte pålitelige personer, opprette vedvarende nødhendelser eller utløse den vanlige alarmen. Gå gjennom hver atferd og hvert leveringsmål før noen stoler på det.",
        "snapshot": {
          "enabled": "Nødarbeidsflyt",
          "incident": "Gjeldende hendelse",
          "targets": "Direkte ruter",
          "sources": "Aktiverte kilder",
          "repeat": "Gjentakelsespolicy",
          "escalation": "Eskalering"
        },
        "related": {
          "devices": "Åpne Varslingsenheter",
          "messageEditor": "Åpne Meldingsredigering",
          "history": "Åpne Varslingshistorikk",
          "alarmCard": "Åpne innstillinger for Alarmkort",
          "esphome": "Åpne ESPHome-behandler",
          "users": "Åpne Brukere og legitimasjon",
          "system": "Åpne Systeminnstillinger",
          "alarmHistory": "Åpne Alarmhistorikk"
        },
        "sections": {
          "overview": {
            "title": "1. Hva SOS / Tvang er",
            "body": "SOS / Tvang er RUBISEs arbeidsflyt bare for nød. Den oppretter en separat, vedvarende hendelse med en nødprofil, atferd, kilde, varslingsrute og hendelsens livssyklus.",
            "body2": "Den kan forbli uavhengig av den vanlige alarmen eller bevisst gå inn i den vanlige Utløst-banen. Den valgte atferden avgjør hvilken effekt som inntreffer.",
            "bullet1": "Tvang er ment for skjulte situasjoner med tvungen deaktivering.",
            "bullet2": "SOS er ment for eksplisitte panikk- eller hjelp-nå-situasjoner.",
            "bullet3": "En aktiv hendelse kan fortsatt gjennomgås separat selv når den vanlige alarmen virker rolig eller senere endrer tilstand.",
            "example": "En dedikert panikknapp kan opprette en synlig SOS-hendelse, mens en tvangs-PIN kan opprette en skjult hendelse under en tilsynelatende vanlig deaktivering."
          },
          "separation": {
            "title": "2. Hvorfor den er adskilt fra alarmen",
            "body": "Den vanlige alarmtilstanden svarer på om eiendommen er Deaktivert, Aktiverer, Venter, Aktivert eller Utløst. En nødhendelse svarer på om noen meldte SOS eller Tvang og om hjelpere kvitterte eller avsluttet den.",
            "bullet1": "Bare hendelse kan varsle og revidere uten å endre alarmtilstanden.",
            "bullet2": "Stille tvang kan bruke sin skjulte effekt mens hendelsen forblir aktiv.",
            "bullet3": "Utløs alarm oppretter bevisst både en nødhendelse og en vanlig alarmutløsning.",
            "warning": "Ikke se en rolig eller Deaktivert alarmflate som bevis på at ingen tvangshendelse finnes."
          },
          "comparison": {
            "title": "3. Tvang kontra SOS",
            "body": "Profilen uttrykker betydningen av aktiveringen. Tvang prioriterer diskresjon; SOS prioriterer synlig nødrespons. Begge profiler kan kombineres med en kompatibel atferd, men kombinasjonen bør samsvare med den virkelige bruken.",
            "bullet1": "Tvangsprofil: påtvunget interaksjon, skjult rapportering, pålitelige mottakere, diskret grensesnitt som standard.",
            "bullet2": "SOS-profil: eksplisitt panikk, synlig hendelse, nødvarsler, valgfri alarmutløsning.",
            "bullet3": "Bruk ulike PIN-koder og tydelig merkede maskinvarekilder for de to profilene.",
            "warning": "Ikke konfigurer en skjult tvangsarbeidsflyt til å sende ut synlige indikatorer som kan utsette noen for større risiko."
          },
          "behaviors": {
            "title": "4. Atferdsmoduser",
            "body": "Hver aktivering bruker én av fire atferdsmoduser som eies av backend.",
            "bullet1": "Stille tvang: oppretter en skjult hendelse, sender pålitelige varsler og bruker den konfigurerte effekten som ser rolig ut.",
            "bullet2": "Høylytt panikk: oppretter en synlig nødhendelse og kan kombineres med sirener eller nødhandlinger.",
            "bullet3": "Bare hendelse: oppretter og varsler om en hendelse uten å endre den vanlige alarmtilstanden.",
            "bullet4": "Utløs alarm: oppretter en hendelse og går inn i den vanlige alarmutløserpipelinen, inkludert dens reaksjoner og alarmvarsler.",
            "warning": "Utløs alarm kan gi både SOS- / tvangsvarsler og vanlige varsler om Alarm utløst. Test begge rutene."
          },
          "pins": {
            "title": "5. PIN-koder, standarder og utestengelse",
            "body": "Aktivering av tvang, aktivering av SOS og hendelseskontroll bruker separate PIN-innstillinger. Rå PIN-verdier vises aldri av denne veiledningen, returneres aldri av konfigurasjons-API-er og tas aldri med i varsler og hendelser.",
            "bullet1": "Den medfølgende tvangs-PIN-en er 000000. Endre den før reell bruk; støtte for tvangs-PIN starter aktivert i standardkonfigurasjonen.",
            "bullet2": "Den medfølgende SOS-PIN-en er 111111. Støtte for SOS-PIN starter deaktivert.",
            "bullet3": "Den medfølgende PIN-en for hendelseskontroll er 222222. Hendelseskontroll starter deaktivert og kan ikke aktivere SOS.",
            "bullet4": "Standard nød-PIN-koder krever en eksplisitt bekreftelse for testing når de beholdes.",
            "bullet5": "Nødaktivering kan tillates under vanlig PIN-utestengelse etter policy. Tilgang til hendelseskontroll under utestengelse er en separat innstilling og er av som standard.",
            "bullet6": "Konfigurasjonsendringer og avslutting som er beskyttet av administrator følger fortsatt Konfigurasjonslås og backend-autorisasjon.",
            "warning": "Gjenbruk aldri en vanlig bruker-PIN, tvangs-PIN, SOS-PIN eller PIN for hendelseskontroll."
          },
          "lifecycle": {
            "title": "6. Hendelsens livssyklus",
            "body": "En hendelse går gjennom tilstandene Aktiv, Kvittert og Avsluttet. Disse tilstandene er uavhengige av den vanlige alarmtilstanden.",
            "bullet1": "Aktiv: nøden er uløst, og gjentakelser eller eskalering kan fortsette.",
            "bullet2": "Kvittert: en autorisert person registrerer at hendelsen er sett; hendelsen er ikke løst.",
            "bullet3": "Avsluttet: hendelsen er løst, gjentatte varsler stopper, og den som løste den registreres trygt.",
            "bullet4": "Gjentatt aktivering mens en hendelse er aktiv oppdaterer den aktive hendelsen i stedet for å opprette en urelatert vanlig alarmtilstand.",
            "bullet5": "Listen over nylige hendelser er en gjennomgangsflate; revisjon og alarmhistorikk forblir de varige bevisflatene.",
            "warning": "Kvittert betyr ikke trygg og betyr ikke automatisk Avsluttet."
          },
          "notifications": {
            "title": "7. Varsler, gjentakelser og eskalering",
            "body": "SOS / Tvang bruker den vanlige varslingsmotoren, inkludert språk per enhet, alvorlighetsatferd, leveringsatferd, direkte enheter, grupper, maler i Meldingsredigering og Varslingshistorikk.",
            "bullet1": "Gjentakelse kan deaktiveres, fortsette til kvittering eller fortsette til avslutting.",
            "bullet2": "Standard gjentakelsesintervall er fem minutter; validering under kjøring krever minst 30 sekunder.",
            "bullet3": "Kvittering stopper påminnelser når den policyen er aktivert. Avslutting stopper alltid gjentakelsene for den aktive hendelsen.",
            "bullet4": "Eskalering er valgfri og deaktivert som standard. Den kjøres bare mens hendelsen forblir uløst etter den konfigurerte forsinkelsen.",
            "bullet5": "Kvittering stopper eskalering bare når eskaleringspolicyen uttrykkelig sier det; avslutting stopper den.",
            "bullet6": "Varslingshistorikk registrerer forsøk per enhet som Godtatt, Mislyktes, Hoppet over, Venter eller Avbrutt uten å påstå at et menneske har mottatt det.",
            "warning": "Velg bare pålitelige mottakere. Nødmeldinger kan avsløre at en hendelse eller en skjult tvangshendelse har skjedd."
          },
          "incidentControl": {
            "title": "8. Kvittere og avslutte",
            "body": "Kontroller i panelet og på Smart alarmkort bruker backend-flagg for autorisasjon. Avhengig av policy kan en operasjon være tilgjengelig direkte, kreve en PIN for hendelseskontroll eller kreve en administrator-PIN.",
            "bullet1": "Kvitter registrerer at noen har sett hendelsen og kan stoppe påminnelser når det er konfigurert.",
            "bullet2": "Avslutt løser hendelsen, stopper gjentatte varsler og registrerer hvem som løste den.",
            "bullet3": "Krev administrator for å avslutte er aktivert som standard.",
            "bullet4": "Den valgfrie PIN-en for hendelseskontroll kan konfigureres for kvitter, avslutt eller kvitter og deretter avslutt.",
            "bullet5": "Inntasting av PIN for hendelseskontroll fungerer bare mens en SOS- / tvangshendelse er aktiv og utløser ikke SOS selv.",
            "warning": "Ikke avslutt en hendelse bare for å dempe varsler. Bekreft først at nøden er løst."
          },
          "sources": {
            "title": "9. Nødkilder",
            "body": "Dedikerte kildeposter kan identifisere en administrert sensor eller et maskinvaresignal som Tvang eller SOS og velge dens atferd. Kilder kan mates av støttede baner fra RF Bridge, MQTT, Home Assistant, ESPHome eller administrerte sensorer.",
            "bullet1": "Bare nød utelukker kilden fra vanlig alarmdeltakelse.",
            "bullet2": "Også alarmsensor lar kilden forbli kvalifisert for vanlig modusvurdering i tillegg til nødaktivering.",
            "bullet3": "Deaktiverte, manglende, ukjente eller ugyldige kilder får ikke nødmyndighet.",
            "bullet4": "En retained MQTT-skanning eller ukjent legitimasjon avvises av sin egen sikkerhetsbane og blir ikke et nød-PIN-forsøk.",
            "warning": "Bruk Bare nød for dedikerte panikk- eller skjulte inndata med mindre vanlig innbruddsatferd uttrykkelig er nødvendig."
          },
          "smartCard": {
            "title": "10. Oppsett av Smart alarmkort",
            "body": "Innstillingene for Alarmkort styrer synlighet av hendelser, valgfrie handlinger, en synlig SOS-holdeknapp og skjulte bevegelser. Dette er kontroller for presentasjon og inndata; backend validerer fortsatt hver forespørsel.",
            "bullet1": "Synlige SOS-hendelser er på som standard; diskrete tvangshendelser er skjult som standard.",
            "bullet2": "Kontrollene Kvitter og Avslutt er på som standard, men vises bare når hendelsen og backend-policyen tillater det.",
            "bullet3": "Den synlige SOS-knappen er av som standard. Når den er aktivert, bruker den et bekreftet hold med tre sekunder som standard.",
            "bullet4": "Skjulte nødhandlinger er av som standard og kan bruke et hjørnehold øverst til venstre, øverst til høyre, nederst til venstre eller nederst til høyre, hold Deaktiver, eller hold en valgt PIN-knapp.",
            "bullet5": "Skjulte hold er som standard tre sekunder og kan kreve et bekreftelsestrinn.",
            "bullet6": "PIN-beskyttede handlingskontroller er fortsatt underlagt gjeldende hendelsestilstand og autorisasjon når de brukes senere.",
            "warning": "Skjulte bevegelser er ikke sikkerhet gjennom obskuritet. Test risikoen for utilsiktet aktivering på hver telefon- og nettbrettoppsett."
          },
          "hardware": {
            "title": "11. ESPHome og maskinvarepaneler",
            "body": "Administrerte ESPHome-paneler og andre konfigurerte integrasjoner kan sende inn en SOS- / tvangsintensjon gjennom RUBISEs vanlige nødpipeline. Panelet leverer en intensjon; RUBISE eier identitet, autorisasjon, atferd, hendelsesoppretting og varslingsruting.",
            "bullet1": "Ikke legg ekte PIN-koder, brikker eller legitimasjonshemmeligheter i generert YAML, MQTT-topics, logger eller knappeetiketter.",
            "bullet2": "Bruk adskilte kontroller og bevisst holdeatferd for SOS, tvang, kvittering og avslutting.",
            "bullet3": "Bekreft atferd ved offline, gjenoppkobling, dobbelttrykk og utilgjengelig tjeneste før du stoler på maskinvaren.",
            "bullet4": "En suksessindikator på maskinvaren må gjenspeile backend-resultatet, ikke bare et lokalt knappetrykk.",
            "example": "En panikknapp på veggen sender inn en SOS-intensjon. RUBISE oppretter hendelsen og returnerer det godtatte eller avviste resultatet gjennom den administrerte panelbanen."
          },
          "events": {
            "title": "12. Home Assistant-hendelser",
            "body": "Avanserte automatiseringer kan lytte etter rensede livssyklushendelser uten å motta PIN-koder eller legitimasjonshemmeligheter.",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "Automatiseringer må ikke anta at en hendelse er gjennomgått av et menneske. Legg til eksplisitte betingelser, unngå sløyfer og bevar skillet mellom Kvittert og Avsluttet."
          },
          "uses": {
            "title": "13. Anbefalt bruk",
            "body": "Bruk nødprofiler bare i situasjoner der en vedvarende hendelse og en bevisst responsvei er verdifulle.",
            "bullet1": "Skjult rapportering av tvungen deaktivering med en unik tvangs-PIN og pålitelige private mottakere.",
            "bullet2": "En bevisst panikknapp som oppretter en synlig SOS-hendelse.",
            "bullet3": "En medisinsk- eller assistanseknapp med Bare hendelse når vanlig alarmutløsning er upassende.",
            "bullet4": "En nødinngang som med vilje utløser sirener og den vanlige alarmen gjennom Utløs alarm.",
            "bullet5": "Et administrert veggpanel med eksplisitte kontroller for kvittering og avslutting for autoriserte hjelpere."
          },
          "unsafeUses": {
            "title": "14. Utrygg bruk du bør unngå",
            "body": "Nødatferd bør ikke knyttes til rutinemessige, støyende eller tvetydige kontroller.",
            "bullet1": "Ikke bruk en lett gjettet standard-PIN utenfor kontrollert testing.",
            "bullet2": "Ikke send skjulte tvangsvarsler til upålitelige, delte eller godt synlige enheter.",
            "bullet3": "Ikke bruk vanlige bevegelsessensorer som panikkinndata uten sterk filtrering og en tydelig grunn.",
            "bullet4": "Ikke la et enkelt utilsiktet trykk opprette en nødsituasjon; bruk bevisste hold eller beskyttet maskinvare.",
            "bullet5": "Ikke anta at kvittering løser fare, eller at godkjenning av et varsel beviser at en person har sett det.",
            "bullet6": "Ikke opprett Home Assistant-automatiseringer som avslutter hendelser automatisk uten en verifisert sikkerhetsprosess."
          },
          "setup": {
            "title": "15. Komplett oppsettsveiledning",
            "body": "Bygg nødarbeidsflyten fra varslingslevering og innover, og test deretter hvert lag mens alle berørte vet at det er en test.",
            "bullet1": "Legg til og test pålitelige Varslingsenheter, grupper, språk og leveringsatferd.",
            "bullet2": "Aktiver SOS / Tvang og velg separate standardatferder for Tvang og SOS.",
            "bullet3": "Endre hver nød-PIN du planlegger å bruke; la ubrukte PIN-typer være deaktivert.",
            "bullet4": "Velg stoppolicyer for gjentakelse og eskalering og verifiser målene deres.",
            "bullet5": "Konfigurer policyen for hendelseskontroll og administratoravslutting bevisst.",
            "bullet6": "Legg til dedikerte nødkilder og avgjør mellom Bare nød og Også alarmsensor.",
            "bullet7": "Konfigurer synlighet, kontroller, hold og skjulte bevegelser for Smart alarmkort om nødvendig.",
            "bullet8": "Konfigurer og valider ESPHome- eller maskinvareintensjoner uten å bygge inn hemmeligheter.",
            "bullet9": "Send leveringstester, og opprett, kvitter og avslutt deretter én merket testhendelse.",
            "bullet10": "Gå gjennom Varslingshistorikk, Alarmhistorikk og Revisjonslogg for konfigurasjon før du erklærer arbeidsflyten klar.",
            "warning": "Si fra til alle mottakere før tester. Høylytt panikk og Utløs alarm kan aktivere ekte reaksjoner i husstanden."
          },
          "testing": {
            "title": "16. Veiledning for trygg testing",
            "body": "Start med varsler og Bare hendelse før du tester synlig panikk eller en vanlig alarmutløsning.",
            "bullet1": "Bekreft at alarmen er Deaktivert og at en pålitelig administratorlegitimasjon er tilgjengelig.",
            "bullet2": "Bruk leveringstesten i panelet og verifiser hver tiltenkte enhet i Varslingshistorikk.",
            "bullet3": "Opprett en test med Bare hendelse, verifiser Aktiv, kvitter den, verifiser Kvittert, og avslutt den deretter.",
            "bullet4": "Test gjenta-til-kvittert og gjenta-til-avsluttet med et kort trygt intervall, og gjenopprett deretter det tiltenkte intervallet.",
            "bullet5": "Test én maskinvare- eller kortkilde om gangen og verifiser dens profil, atferd, kildeetikett og synlighet for hendelsen.",
            "bullet6": "Test først deretter Stille tvang, Høylytt panikk eller Utløs alarm med kontrollerte sirener og reaksjoner.",
            "warning": "Utfør aldri en uanmeldt tvangs- eller panikktest. Nødmottakere kan reagere som om hendelsen er ekte."
          },
          "edgeCases": {
            "title": "17. Grensetilfeller",
            "body": "Nødhåndteringen forblir konservativ når konfigurasjon, identitet, tilstand eller levering er ufullstendig.",
            "bullet1": "Kvittering kan stoppe påminnelser, men lar hendelsen forbli uløst.",
            "bullet2": "Eskalering kan fortsette etter kvittering med mindre alternativet stopp ved kvittering er aktivert.",
            "bullet3": "En feil i varslingstjenesten sletter eller avslutter ikke hendelsen.",
            "bullet4": "Utløs alarm kan gi både nødvarsler og vanlige varsler om Alarm utløst.",
            "bullet5": "Diskrete tvangshendelser skjules av kortet med mindre det uttrykkelig er aktivert, men forblir aktive i backend.",
            "bullet6": "En deaktivert PIN for hendelseskontroll kan ikke kvittere eller avslutte fra det vanlige tastaturet.",
            "bullet7": "Tilgang til hendelseskontroll under vanlig utestengelse nektes med mindre den er aktivert separat.",
            "bullet8": "Å tømme nylige oppføringer i grensesnittet sletter ikke bevis i revisjon eller alarmhistorikk.",
            "bullet9": "Duplisert eller gjentatt aktivering oppdaterer den aktive nødkonteksten i stedet for å autorisere urelaterte handlinger.",
            "bullet10": "Konfigurasjonslås beskytter innstillingsendringer, men erstatter ikke nødautorisasjon under kjøring."
          },
          "troubleshooting": {
            "title": "18. Feilsøking",
            "body": "Spor arbeidsflyten i rekkefølge: global aktivering, kilde eller PIN, valgt atferd, aktiv hendelse, målløsning, levering per enhet og autorisasjon for hendelseskontroll.",
            "bullet1": "Ingen hendelse: bekreft at SOS / Tvang, PIN-en eller kilden og dens profil er aktivert.",
            "bullet2": "Hendelse, men ingen telefonmelding: inspiser konfigurerte mål, Varslingsenheter og Varslingshistorikk.",
            "bullet3": "Tvang ikke synlig på kortet: diskrete hendelser er skjult som standard; gå gjennom visningsinnstillingen for kortet trygt.",
            "bullet4": "Kvitter eller Avslutt mangler: inspiser kortets synlighet pluss backend-policyen can_acknowledge og can_clear.",
            "bullet5": "Administrator-PIN etterspurt: avslutting er beskyttet av administrator som standard.",
            "bullet6": "Gjentakelsen fortsetter etter kvittering: gjentakelse kan være konfigurert til den avsluttes, eller stopp ved kvittering kan være av.",
            "bullet7": "Eskaleringshendelse mangler: verifiser at eskalering er aktivert, at forsinkelsen er gått, at hendelsen forble uløst og at hendelsesutsending er aktivert.",
            "bullet8": "Maskinvaretrykk avvist: inspiser resultatet fra det administrerte panelet og backend-loggene; stol ikke på en lokal LED alene."
          },
          "security": {
            "title": "19. Grenser for sikkerhet og personvern",
            "body": "RUBISE holder nødautorisasjon og hendelsestilstand i backend. Denne veiledningen og dens direkte sammendrag er skrivebeskyttet og viser aldri konfigurerte PIN-koder, rå brikker, legitimasjonsaliaser, handlingstokener eller varslingslegitimasjon.",
            "bullet1": "PIN-koder verifiseres gjennom beskyttede backend-baner og returneres ikke til panelet.",
            "bullet2": "Varsler og hendelser inneholder renset kontekst, ikke rå legitimasjon.",
            "bullet3": "Hendelses- og revisjonsposter identifiserer trygge aktører og kilder der det er tilgjengelig uten å eksponere hemmeligheter.",
            "bullet4": "Bare autoriserte konfigurasjonsbrukere bør ha tilgang til nødinnstillinger, direkte hendelsesdetaljer og leveringsmål.",
            "bullet5": "Gå gjennom sikkerhetskopi, diagnostikk, MQTT, ESPHome og utdata fra automatiseringer før du deler dem utenfor husstanden.",
            "warning": "SOS / Tvang er et lokalt sikkerhetshjelpemiddel, ikke en overvåket nødtjeneste. Bekreft hvordan ekte hjelp kontaktes der du bor."
          }
        }
      },
      "recipes": {
        "related": {
          "modes": "Åpne Moduser",
          "sensors": "Åpne Sensorer",
          "alarmHistory": "Åpne Alarmhistorikk",
          "alarmScheduler": "Åpne Alarmplanlegger",
          "alarmReactions": "Åpne Alarmreaksjoner",
          "actionSchedules": "Åpne Handlingsplaner",
          "smartArm": "Åpne Smarte aktiveringsutløsere",
          "vacationSchedules": "Åpne Ferieplaner",
          "notificationHistory": "Åpne Varslingshistorikk",
          "phoneDeparture": "Åpne oppsett for Telefonavreise",
          "tags": "Åpne Brikker"
        },
        "snapshot": {
          "current": "Gjeldende visning",
          "reactions": "Aktiverte reaksjoner",
          "alarmSchedules": "Aktiverte alarmplaner",
          "smartArm": "Aktiverte regler for Smart aktivering",
          "actionSchedules": "Aktiverte handlingsplaner",
          "vacationSchedules": "Aktiverte ferieplaner"
        },
        "sections": {
          "edgeCases": {
            "title": "15. Grensetilfeller",
            "bullet3": "Omstarter spiller ikke av tidstilbakekall som ble gått glipp av.",
            "bullet1": "Slettede eller utilgjengelige entiteter blokkerer eller mislykker handlingen sin i stedet for å gjettes.",
            "bullet2": "Overlappende tidsplaner kan begge kjøres med mindre modusgrensene eller tidene forhindrer det.",
            "bullet5": "Dupliserte tilbakekall er beskyttet der det er mulig, men uavhengige oppskrifter forblir uavhengige.",
            "body": "Kontroller under kjøring er med vilje konservative når konfigurasjon eller Home Assistant-tilstand endres uventet.",
            "bullet4": "Den globale aktiveringsvakten avviser hver aktiveringsforespørsel med mindre gjeldende alarmtilstand er Deaktivert."
          },
          "overview": {
            "title": "1. Hva Oppskrifter gjør",
            "bullet3": "Alarmreaksjoner kjører handlinger når valgte livssyklustilstander for alarmen inntreffer.",
            "bullet1": "Alarmplanlegger ber om en aktiverings- eller valgfri deaktiveringshandling på et konfigurert tidspunkt.",
            "bullet4": "Handlings- og ferieplaner kjører registrerte Home Assistant-handlinger eller trygge kompatibilitetshendelser.",
            "bullet2": "Smarte aktiveringsutløsere ber om aktivering etter at en sensor- eller tilstedeværelsesregel har passert sine sikringer.",
            "body": "Oppskrifter gir vanlig alarmfokusert orkestrering uten å kreve en egen Home Assistant-automatisering for hver rutine."
          },
          "alarmScheduler": {
            "title": "5. Alarmplanlegger",
            "warning": "Å teste en oppføring i Alarmplanlegger kan aktivere eller deaktivere den virkelige alarmen.",
            "bullet2": "Planlagt deaktivering er med vilje opt-in fordi den reduserer sikkerheten.",
            "bullet3": "Vanlig modustilgjengelighet, sensorkontroller, autorisasjon og vakter for gjeldende tilstand gjelder fortsatt.",
            "bullet1": "Navn, aktivert tilstand, handling, tid, ukedager, PIN-policy, ventetid og valgfrie suksesshandlinger definerer hver oppføring.",
            "body": "Alarmplanlegger sender Aktiver hjemme, Borte, Natt, Ferie, Tilpasset omgåelse eller en eksplisitt tillatt Deaktiver-forespørsel gjennom den vanlige alarmpipelinen."
          },
          "actionSchedules": {
            "title": "9. Handlingsplaner",
            "bullet2": "Nattlige sluttandlinger kjøres neste dag.",
            "warning": "Test utfører de konfigurerte handlingene mot ekte Home Assistant-mål.",
            "bullet3": "Bare konfigurerte sluttandlinger kjøres; RUBISE utleder ikke hvordan hvert tjenestekall skal reverseres.",
            "bullet1": "Navn, aktivert tilstand, ukedager, start- og sluttid og valgfri grense for alarmmodus styrer kvalifiseringen.",
            "body": "Handlingsplaner kjører en liste med starthandlinger på et fast tidspunkt og kan kjøre sluttandlinger ved slutten av et tidsrom."
          },
          "troubleshooting": {
            "title": "17. Feilsøking",
            "bullet5": "Duplisert handling: se etter overlappende Oppskrifter og Home Assistant-automatiseringer.",
            "bullet1": "Ingen neste kjøring: kontroller aktivert tilstand, ukedager, tid og planleggerstatus.",
            "bullet4": "Feil lokal tid: kontroller tidssonen i Home Assistant og innstillingen for klokkevisning i panelet.",
            "bullet3": "Handling mislyktes: bekreft at målet fortsatt finnes og at tjeneste- eller hendelsesdataene er gyldige.",
            "bullet2": "Blokkert aktivering: kontroller gjeldende alarmtilstand, modustilgjengelighet, PIN-policy, sensorer og betingelser.",
            "body": "Når en oppskrift ikke kjøres, spor dens lagrede aktivering, tidsplan eller utløser, sikringer under kjøring, målløsning og siste resultat i den rekkefølgen."
          },
          "scheduleConcepts": {
            "title": "4. Tidsplanbegreper",
            "bullet3": "Modusgrenser kontrolleres på kjøretidspunktet.",
            "bullet1": "Innstillingene for aktivert og ukedager må begge tillate en kjøring.",
            "warning": "Kontroller tidssonen i Home Assistant før du stoler på uovervåkede tidsplaner.",
            "bullet4": "Kjøringer som ble gått glipp av under en omstart eller et avbrudd spilles ikke av automatisk.",
            "bullet2": "Et nattlig område starter på den valgte dagen og slutter neste morgen.",
            "body": "Tidsplaner bruker lokal tid i Home Assistant. Lagrede tider forblir i 24-timersform selv når panelet viser en 12-timersklokke."
          },
          "vacationSchedules": {
            "title": "10. Ferieplaner",
            "bullet3": "Start- og sluttandlinger forblir eksplisitte, også på tvers av nattlige vinduer.",
            "warning": "Deaktiver eller fjern Manuelt på etter at en midlertidig overstyring ikke lenger trengs.",
            "bullet2": "Bare Ferie-modus kan kreves når rutinen ikke skal kjøres i andre alarmmoduser.",
            "bullet1": "Manuelt på er en bevisst overstyring og er adskilt fra det beregnede tidsplanvinduet.",
            "body": "Ferieplaner gir datolignende tilbakevendende vinduer for rutiner som bare skal kjøres på utvalgte dager og tider."
          },
          "examples": {
            "title": "13. Praktiske eksempler",
            "bullet1": "Aktiver borte hver ukedagskveld med en oppføring i Alarmplanlegger.",
            "bullet2": "Be om Aktiver borte etter at en stabil sensor for siste utgang lukkes ved hjelp av Smart aktivering.",
            "bullet4": "Kjør en lysscene på faste tidspunkter som ligner solnedgang ved hjelp av en Handlingsplan.",
            "bullet3": "Slå på utvalgte lys når alarmen blir Utløst ved hjelp av en Alarmreaksjon.",
            "bullet5": "Bruk en Ferieplan for rutiner som får det til å se bebodd ut mens Ferie-modus er aktiv.",
            "body": "Start med én snever rutine, verifiser den, og legg først deretter til flere betingelser eller mottakere."
          },
          "statusResults": {
            "title": "12. Statuser og resultater",
            "bullet1": "Deaktivert betyr at den lagrede regelen forblir tilgjengelig, men ikke kan kjøres.",
            "bullet2": "Blokkert eller hoppet over forklarer hvorfor ingen forespurt handling ble utført.",
            "bullet4": "Bruk Alarm- og Varslingshistorikk for tilhørende bevis på livssyklus og levering.",
            "bullet3": "Et vellykket handlingsresultat betyr at den konfigurerte pipelinen godtok forespørselen; inspiser målets Home Assistant-tilstand for dets endelige tilstand.",
            "body": "Oppskriftsrader viser lagret aktivering og kjøretidsfakta som neste kjøring, siste kjøring, siste resultat, ventende forsinkelse, klar, blokkert, hoppet over eller deaktivert."
          },
          "safeTesting": {
            "title": "16. Trygg testarbeidsflyt",
            "bullet2": "Bruk tørrkjøringstester der de finnes og les hver blokkering.",
            "bullet1": "Hold oppskriften deaktivert mens du kontrollerer felt og mål.",
            "bullet4": "Verifiser nattlig timing, tidssone, modusgrenser og atferd ved omstart.",
            "bullet5": "Aktiver den endelige oppskriften først når resultatet og historikken er forståelige.",
            "bullet3": "For tester med ekte handlinger, velg et ufarlig mål og følg med på Home Assistant-tilstand og -logger.",
            "body": "Test nye rutiner i et kontrollert vindu med ett observerbart mål før du aktiverer uovervåket kjøring."
          },
          "actions": {
            "title": "3. Handlingstyper og sikkerhet",
            "bullet1": "Foretrekk registrerte mål fordi RUBISE kan validere og beskrive dem tydelig.",
            "bullet2": "Manuelle entitets-ID-er er for mål som ikke er oppført og må samsvare nøyaktig med Home Assistant.",
            "warning": "En manuell handlingstest kan slå på en ekte enhet, kjøre et skript eller sende ut en ekte hendelse.",
            "bullet3": "Egendefinerte hendelsesdata må være gyldig JSON og bør ikke inneholde PIN-koder, tokener eller legitimasjon.",
            "body": "Oppskriftshandlinger kan styre et registrert Home Assistant-mål, kalle en støttet tjeneste, aktivere en scene eller et skript, eller sende ut en egendefinert hendelse."
          },
          "phoneDeparture": {
            "title": "7. Aktivering ved telefonavreise",
            "bullet3": "Det direkte kartet er bare for diagnostikk og avgjør aldri om alarmen kan aktiveres.",
            "bullet2": "Varslingsruting, ferskhet, beredskap for Hjemme-sonen og betingelser for Ikke aktiver må alle bestå.",
            "warning": "Oppdatering av posisjon i Companion skjer etter beste evne. Utdaterte eller utilgjengelige tilstedeværelsesdata blokkerer på en trygg måte.",
            "body": "Profiler for Telefonavreise bruker tilstanden til personer eller enhetssporere i Home Assistant som autoritet for overganger mellom Hjemme og Borte.",
            "bullet1": "Profiler kan overvåke, sende en forespørsel om Hurtigaktivering eller be om automatisk aktivering etter en respitperiode.",
            "bullet4": "Telefonavreise deaktiverer aldri og kan ikke endre en alarm som allerede er aktivert, venter, aktiverer, utløst, ukjent eller utilgjengelig."
          },
          "haAutomations": {
            "title": "2. Oppskrifter og Home Assistant-automatiseringer",
            "bullet1": "Bruk Oppskrifter når de synlige feltene beskriver hele rutinen.",
            "warning": "Unngå å kjøre den samme rutinen i begge systemene med mindre dobbel kjøring er bevisst.",
            "body": "Oppskrifter er vedlikeholdte snarveier for vanlige alarmrutiner. De erstatter ikke Home Assistant-automatiseringer.",
            "bullet2": "Bruk Home Assistant-automatiseringer for kompleks forgrening, maler, numeriske terskler, nye forsøk, lange handlingskjeder eller integrasjoner som ikke er representert her."
          },
          "tests": {
            "title": "11. Test og manuell kjøring",
            "body": "Test betyr ikke det samme i alle områder av Oppskrifter.",
            "bullet2": "Testing av Alarmplanlegger følger den vanlige alarmpipelinen og kan endre alarmtilstanden.",
            "bullet3": "Tester av Alarmreaksjon, Handlingsplan og Ferieplan utfører ekte konfigurerte handlinger.",
            "bullet1": "Testing av Smart aktivering-regler og beredskap eller simulering for Telefonavreise er tørrkjøringer og aktiverer ikke.",
            "warning": "Før testing, identifiser hvert mål og sørg for at sirener, låser, dører, belysning og husstandsmedlemmer er forberedt."
          },
          "limits": {
            "title": "18. Grenser og avansert veiledning",
            "bullet2": "De spiller ikke av tidsplaner som ble gått glipp av etter nedetid.",
            "bullet4": "Flytt avansert logikk til Home Assistant-automatiseringer og behold én tydelig eier for hver rutine.",
            "body": "Oppskrifter foretrekker synlige, forutsigbare rutiner fremfor et generelt automatiseringsspråk.",
            "bullet1": "De gir ikke vilkårlige maler, sløyfer, forgreningsgrafer eller garanterte nye forsøk.",
            "bullet3": "De utleder ikke eierskap, reverserer ikke handlinger og omgår ikke alarmens autorisasjon og sikkerhetskontroller."
          },
          "connections": {
            "title": "14. Koblinger til resten av RUBISE",
            "bullet1": "Modusetiketter og tilgjengelighet kommer fra Moduser.",
            "bullet2": "Kilder for Smart aktivering kommer fra administrerte Sensorer og deres gjeldende tilstand.",
            "bullet3": "Utfall og forespørsler fra Telefonavreise bruker konfigurerte varslingsenheter og grupper.",
            "bullet4": "Alarmhistorikk forklarer tilstandsoverganger; Varslingshistorikk forklarer sendeforsøk og kvitteringer.",
            "body": "Oppskrifter gjenbruker eksisterende Moduser, Sensorer, Brukere, Varsler, handlingsmål, historikk og den kanoniske alarmpipelinen."
          },
          "smartArm": {
            "bullet2": "Smart aktivering kan bare aktivere og deaktiverer aldri.",
            "bullet1": "Maler er utgangspunkt; gå gjennom hvert generert felt.",
            "bullet3": "En ventende forsinkelse avbrytes når regelen ikke lenger kvalifiserer.",
            "warning": "Bruk stabile bevisste kilder, ikke sensorer som ofte flakker eller aktiveres ved et uhell.",
            "bullet4": "Testevalueringen er en tørrkjøring og rapporterer om regelen ville bedt om aktivering.",
            "body": "Smart aktivering observerer en konfigurert administrert sensor og kan be om én aktiveringsmodus etter at dens utløser, forsinkelse, tidsplan, PIN-policy, betingelser og ventetid er passert.",
            "title": "6. Smarte aktiveringsutløsere"
          },
          "alarmReactions": {
            "bullet2": "Handlinger kjøres i rekkefølge gjennom den felles handlingsutføreren.",
            "bullet1": "Etiketten forklarer rutinen; valgte tilstandsbrikker definerer når den kjøres.",
            "warning": "Forhindre sløyfer når en reaksjonshandling kan gi en annen valgt livssyklushendelse.",
            "bullet3": "En reaksjon endrer ikke alarmtilstanden direkte med mindre den konfigurerte handlingen uttrykkelig kaller en alarmtjeneste.",
            "body": "Alarmreaksjoner kjører sin handlingsliste når alarmen går inn i en av de valgte livssyklustilstandene, inkludert aktivert, deaktivert, utløst, venter eller konfigurerte SOS-tilstander.",
            "title": "8. Alarmreaksjoner"
          },
          "tags": {
            "title": "19. Brikker",
            "body": "En brikke er et klistremerke eller en utskrevet kode som aktiverer, deaktiverer eller kjører handlinger når noen skanner den med en telefon eller et alarmpanel.",
            "bullet1": "En brikke beviser aldri hvem som skannet den. Aktivering og deaktivering krever fortsatt en PIN-kode, en personlig brikke eller personens egen telefon.",
            "bullet2": "Velg for hver brikke om alle kan kjøre handlingene på et alarmpanel, eller om panelet først skal spørre hvem det er.",
            "bullet3": "Hvis alarmen avviser forespørselen, kjøres heller ikke de andre handlingene til brikken.",
            "bullet4": "Erstatt en mistet brikke her. Det gamle klistremerket eller den gamle etiketten slutter å virke når du lagrer.",
            "warning": "Alle som ser en utskrevet kode, kan kopiere den. La panelet spørre hvem det er når det gjelder låser, garasjeporter og porter."
          }
        },
        "snapshotTabs": {
          "alarm_scheduler": "Alarmplanlegger",
          "action_schedules": "Handlingsplaner",
          "vacation_schedules": "Ferieplaner",
          "reactions": "Alarmreaksjoner",
          "smart_arm": "Smarte aktiveringsutløsere",
          "tags": "Brikker"
        },
        "openAria": "Åpne hjelp for Oppskrifter",
        "intro": "Forstå RUBISEs alarmfokuserte tidsplaner og handlinger, velg riktig verktøy og test endringer uten overraskelser.",
        "safetyNote": "Noen tester av Oppskrifter utfører ekte handlinger, og tester av Alarmplanlegger kan endre alarmtilstanden. Les testseksjonen før du bruker Test.",
        "title": "Hjelp for Oppskrifter"
      },
      "devices": {
        "related": {
          "mqtt": "Åpne MQTT-behandler",
          "rfBridge": "Åpne RF Bridge",
          "sensors": "Åpne Sensorer",
          "recipes": "Åpne Oppskrifter",
          "esphome": "Åpne ESPHome-behandler",
          "alarmSensors": "Åpne Alarmsensorer",
          "alarmActions": "Åpne Alarmhandlinger",
          "eventSources": "Åpne Hendelseskilder",
          "sensorAlerts": "Åpne Sensorvarsler",
          "notifications": "Åpne Varsler",
          "notificationDevices": "Åpne Varslingsenheter"
        },
        "title": "Hjelp for enheter",
        "snapshotTabs": {
          "inputs": "Alarmsensorer",
          "outputs": "Alarmhandlinger",
          "events": "Hendelseskilder",
          "mobile": "Varslingsenheter"
        },
        "sections": {
          "edgeCases": {
            "title": "13. Grensetilfeller",
            "bullet3": "Duplisert kilde: to bindinger for én fysisk sensor kan skape gjentatt aktivitet.",
            "bullet5": "Endring av skjema for egendefinert hendelse: oppdater feltkartleggingene og test på nytt før du aktiverer alarmkonsekvenser.",
            "warning": "Å slette en Home Assistant-entitet fjerner ikke automatisk alle RUBISE-referanser til dens administrerte sensor eller handlingsmål.",
            "bullet4": "Gjenopprettet entitet: verifiser kildeeierskapet før du kobler til på nytt, slik at et internt speil ikke forveksles med en ekstern kilde.",
            "bullet2": "Fjernet enhet: deaktiver eller slett dens administrerte RUBISE-post etter å ha bekreftet at ingen Oppskrifter, soner eller regler fortsatt refererer til den.",
            "bullet1": "Entitet med nytt navn: oppdater eller opprett bindingen på nytt; den gamle entitets-ID-en blir ikke automatisk den nye i hver lagret post.",
            "body": "Entitetsregistre og fysiske integrasjoner endrer seg over tid. RUBISE bevarer lagret konfigurasjon, så utdaterte referanser krever bevisst gjennomgang."
          },
          "alarmSensors": {
            "title": "4. Alarmsensorer",
            "bullet1": "Opprett ny sensor gir entiteten en ny administrert sensor-ID og et nytt visningsnavn.",
            "bullet3": "Velg sensortype ut fra fysisk atferd, ikke bare ut fra entitetsnavnet.",
            "bullet5": "Etter tilkobling, verifiser aktivert tilstand, bindinger og kildeeierskap i Sensorer.",
            "bullet4": "Bruk bare varsling når aktivitet skal støtte Sensorvarsler uten å utløse den aktiverte alarmen.",
            "example": "For binary_sensor.front_door, opprett en Dørsensor, tilordne den til Inngang, og test overganger fra lukket til åpen mens alarmen er deaktivert.",
            "bullet2": "Koble til eksisterende sensor knytter entiteten til en administrert post som allerede representerer den samme fysiske kilden.",
            "warning": "Ikke koble den samme fysiske kontakten gjennom flere aktive kilder med mindre dupliserte hendelser håndteres med vilje.",
            "body": "Å koble til en ekstern binary_sensor oppretter eller kobler en administrert RUBISE-sensor med en ha_entity_state-binding. Bindingen konverterer tilstandsendringer i Home Assistant til normalisert aktivitet for soner, moduser, historikk og Sensorvarsler."
          },
          "alarmActions": {
            "title": "5. Alarmhandlinger",
            "bullet1": "Lys og brytere støtter vanligvis slå på, slå av og bytt.",
            "bullet4": "Handlinger for opplåsing og sirene er merket som risikable og kan kreve bekreftelse.",
            "bullet3": "Sirener kan eksponere tone, varighet og volum; å aktivere en er en ekte test med stor virkning.",
            "example": "Registrer et gangslys, og bruk deretter en Alarmreaksjon i Oppskrifter til å slå det på bare når Utløst inntreffer.",
            "warning": "Handlingen Test kan kalle den ekte Home Assistant-tjenesten. Varsle de som er til stede og velg en ufarlig tilstand før testing.",
            "bullet5": "En manuell tjenestereserve er avansert, lar seg kanskje ikke teste, og må bruke et nøyaktig domene, en nøyaktig tjeneste og en nøyaktig entitets-ID.",
            "bullet2": "Skript kjøres, scener aktiveres, knapper trykkes, låser låses eller låses opp, og covers åpnes, lukkes eller stoppes når det støttes.",
            "body": "Alarmhandlinger registrerer mål som Oppskrifter kan styre etter alarmhendelser eller tidsplaner. Funksjonsoppdagelse begrenser hvert mål til handlinger som støttes av dets Home Assistant-domene og funksjonsflagg."
          },
          "eventSources": {
            "title": "6. Hendelseskilder",
            "example": "Kartlegg event.doorbell til en administrert Dørklokke-sensor og godta bare hendelsestypen press.",
            "bullet1": "Koble hver kilde til en eksisterende administrert sensor eller opprett en tydelig navngitt målsensor.",
            "bullet4": "Inaktive kartlegginger kan opprette en separat normalisert inaktiv hendelse når kilden leverer en.",
            "bullet3": "For bussendelser kreves den kartlagte sensor-ID-en; manglende eller ukjente mål forkastes trygt.",
            "bullet2": "For hendelsesentiteter, velg de godtatte hendelsestypene når bare noen trykk eller bevegelser skal telle.",
            "warning": "Payload-oppsett for hendelser tilhører kildeintegrasjonen og kan endre seg. Test etter at du har oppdatert den integrasjonen.",
            "body2": "En manuell ekstern hendelseskilde lytter etter ett nøyaktig hendelsesnavn på Home Assistant-bussen og kartlegger valgte payload-felt til sensor-ID, navn, type, tilstand og tidsstempel.",
            "body": "En hendelsesentitet i Home Assistant representerer en engangshendelse som et knappetrykk eller en dørklokkehendelse. RUBISE oppdager endringen i tidsstempelet og kan valgfritt filtrere attributtet event_type før den oppretter normalisert sensoraktivitet."
          },
          "troubleshooting": {
            "title": "15. Feilsøking",
            "bullet7": "Utdatert visning: inspiser synkroniseringsstatusen og løs eventuelle synlige ulagrede endringer eller konflikter.",
            "bullet3": "Inndata inaktiv: bekreft at entiteten endrer tilstand og at den administrerte sensoren og bindingen er aktivert.",
            "bullet2": "Feil kildegruppe: inspiser den administrerte sensorens opprinnelse og binding i Sensorer eller dens kildebehandler.",
            "bullet5": "Hendelse ignorert: bekreft det nøyaktige hendelsesnavnet, filteret for hendelsestype, kartleggingen av sensor-ID og payload-feltene.",
            "bullet4": "Handling utilgjengelig: inspiser funksjonsregisteret, funksjonsflagg, entitetstilgjengelighet og den nøyaktige tjenesten.",
            "body": "Følg kjeden fra den eierskapende integrasjonen til Home Assistant-tilstand, RUBISE-oppdagelse, lagret binding, policy og endelig handling.",
            "bullet1": "Entitet mangler: oppdater, bekreft at den finnes i Home Assistant, og kontroller at domenet støttes av den relevante oppdagelsesvisningen.",
            "bullet6": "Varsel mangler: test den endelige enheten i Varsler og inspiser Varslingshistorikk for Godtatt, Mislyktes eller Hoppet over."
          },
          "overview": {
            "title": "1. Hva Enheter gjør",
            "bullet2": "Alarmhandlinger registrerer styrbare Home Assistant-entiteter for Oppskrifter.",
            "bullet1": "Alarmsensorer kobler aktivitetsinndata til pipelinen for administrerte sensorer.",
            "bullet3": "Hendelseskilder oversetter engangshendelser i Home Assistant til administrert sensoraktivitet.",
            "bullet4": "Varslingsenheter registrerer mobile notify-tjenester, manuelle notify-tjenester eller egendefinerte Home Assistant-hendelsesmål.",
            "example": "En dørkontakt kan oppdages her, kobles til som en Alarmsensor, tilordnes en sone og deretter vurderes av aktiveringsmoduser som er slått på.",
            "body": "Enheter oppdager kompatible entiteter som allerede finnes i Home Assistant og hjelper deg å koble dem til RUBISE. Den erstatter ikke integrasjonen som eier den fysiske enheten.",
            "body2": "Etter introduksjonen administrerer du alarmsensorposter i Sensorer, handlinger i Oppskrifter, varslingsruting i Varsler og kildespesifikk maskinvare i MQTT-behandler, RF Bridge eller ESPHome-behandler."
          },
          "notificationDevices": {
            "title": "7. Varslingsenheter",
            "bullet3": "Notify-entitetsmål kaller en oppdaget notify.*-entitet gjennom den støttede notify-handlingsbanen. De er nyttige for integrasjoner som eksponerer entiteter i stedet for enkeltstående tjenester.",
            "bullet5": "Hendelsesutganger utløser en konfigurert Home Assistant-hendelse med en avgrenset, versjonert konvolutt for automatiseringer og eksterne broer; de er ikke push-enheter.",
            "warning": "At Home Assistant godtar et kall til en notify-tjeneste beviser ikke at en telefon viste varselet eller at en person leste meldingen. For andre måltyper bekrefter godtakelse på samme måte bare at Home Assistant godtok tjeneste-, handlings- eller hendelsesforespørselen.",
            "bullet1": "Mobilapp-mål bruker notify.mobile_app_*-tjenester og kan støtte handlinger, plattformens leveringsatferd og kvitteringshendelser fra Companion.",
            "bullet4": "Mål for eldre notify-tjenester bevarer kompatibilitet med installerte notify-tjenester som ikke kan representeres som en notify-entitet.",
            "bullet2": "HTML5-nettlesermål bruker notify-tjenesten HTML5 i Home Assistant. Nettleser- og tillatelsestilstand påvirker leveringen; kvitteringer bare for Companion og mobilhandlinger er utilgjengelige.",
            "example": "Oppdag en Companion-telefon, et HTML5-nettlesermål eller en notify-entitet her; konfigurer og test målet, og åpne deretter Varsler bare når du trenger grupper, hendelsesruter, maler eller Historikk.",
            "body": "Varslingsenheter registrerer leveringsmål med én felles RUBISE-modell. Støttede mål omfatter Companion-appens Mobilapp-tjenester, HTML5-nettleserpush, notify-entiteter, eldre notify-tjenester og Home Assistant-Hendelsesutganger. Registrering legger ikke automatisk et mål til i alle varslingsregler.",
            "bullet8": "Bruk målets Test-arbeidsflyt og inspiser dens transport, effektive policy og kvitteringsresultat før du stoler på alarm-, SOS- eller Sensorvarsel-ruting.",
            "bullet7": "Konfigurer hvert mål her: aktivering, språk, standard- og alvorlighetsatferd, volumoverstyring, kvitteringer, eskalering og plattformdiagnostikk bruker alle den kanoniske konfigurasjonen i Varsler.",
            "bullet6": "Automatisk oppdagelse registrerer eierskapsmetadata fra Home Assistant og unngår å i det stille slå sammen mål som bare tilfeldigvis har lignende navn.",
            "body2": "Hvert mål deklarerer funksjoner. RUBISE holder ruting, språk, maler, grupper og Historikk konsistent mens den bare aktiverer funksjoner som den valgte transporten trygt kan støtte.",
            "bullet12": "Grupper, hendelsesruting, maler, eierskap til eskaleringspolicy og leveringshistorikk forblir i Varsler. Denne siden redigerer målposten uten å duplisere de lagrene.",
            "bullet10": "HTML5-nettlesermål har veiledning for reparasjon, ny kontroll, innlasting av integrasjonen på nytt, test og eksplisitt erstatning. At tjenesten godtar varselet er ikke bevis for at nettleseren viste det.",
            "bullet9": "For en personlig Companion-enhet, tilordne én RUBISE-bruker og gå gjennom sikker godkjenning, PIN som reserve, standard policy for beskyttede handlinger, overstyringer per handling og beredskap. Delte enheter eller enheter bare for varsling kan ikke utgi seg for å være en bruker.",
            "bullet11": "Fjern fra RUBISE kan angres og undertrykker ny oppdagelse. Gjenopprett returnerer målet som deaktivert; aktiver det bevisst etter å ha gått gjennom gjenopprettede ruter. Permanent sletting beholder reglene for livssyklusundertrykkelse som er dokumentert av RUBISE."
          },
          "examples": {
            "title": "12. Vanlige oppsettseksempler",
            "bullet4": "Alarmlys: registrer et lys og legg til en Utløst-reaksjon i Oppskrifter.",
            "bullet1": "Dørkontakt: koble til binary_sensor.entry_door, velg Dør, tilordne Inngang og konfigurer en inngangsforsinkelse.",
            "bullet5": "Dørklokkehendelse: kartlegg en hendelsesentitet til en administrert kilde og bruk en arbeidsflyt bare for varsling.",
            "body": "Start med én inngang og én ufarlig utgang, verifiser hele banen, og legg deretter til flere enheter.",
            "bullet2": "Bevegelse: koble til en binary sensor for bevegelse, tilordne Innendørs, og aktiver den sonen bare i passende moduser.",
            "example": "Test kilden i Home Assistant, koble den til i Enheter, verifiser den i Sensorer, tilordne dens policy og kjør til slutt en kontrollert test fra ende til ende.",
            "bullet3": "Lekkasjevarsel: koble til en binary sensor for fuktighet og bruk Sensorvarsler eller atferd bare for varsling når den aldri skal utløse tyverialarmen."
          },
          "discovery": {
            "title": "2. Oppdagelse og eierskap",
            "bullet1": "MQTT-eide sensorer administreres i MQTT-behandler.",
            "bullet2": "Integrerte eller eksterne RF Bridge-sensorer administreres i RF Bridge.",
            "bullet3": "Bindinger til Home Assistant-entiteter og egendefinerte administrerte poster administreres i Sensorer.",
            "bullet4": "Speil som RUBISE har opprettet grupperes separat slik at de ikke kobles til en gang til.",
            "bullet5": "Oppdagelse tar ikke eierskapet bort fra Home Assistant-integrasjonen som opprettet en entitet.",
            "warning": "Ikke bind et RUBISE-speil tilbake inn i RUBISE. Bruk kildeadministrasjonshandlingen som vises ved siden av raden.",
            "example": "En integrert binary sensor fra RF Bridge er kun informativ i Enheter fordi den parede administrerte sensoren allerede finnes i RF Bridge og Sensorer.",
            "body": "Oppdater leser aktive tilstander og registermetadata fra Home Assistant. RUBISE klassifiserer administrerte kilder ut fra lagret opprinnelse og bindingsdata før den bruker entitetsmetadata med lavere sikkerhet."
          },
          "safeTesting": {
            "title": "14. Sjekkliste for trygg testing",
            "bullet1": "Verifiser først kildeentitetens tilstand eller hendelse i Home Assistant.",
            "bullet4": "For varsler, send til én testenhet før du tester grupper.",
            "bullet2": "Koble til én enhet og bekreft dens administrerte post og kildeeierskap.",
            "bullet6": "Gå gjennom Alarmhistorikk, Varslingshistorikk og kildediagnostikk etterpå.",
            "bullet3": "For handlinger, velg en ufarlig måltilstand og unngå opplåsing, sirene eller destruktive skript.",
            "body": "Test mens alarmen er deaktivert, folk er informert og en kjent deaktiveringsmetode er tilgjengelig.",
            "warning": "Hjelpedialogen for Enheter er skrivebeskyttet, men Test-kontroller andre steder kan utføre ekte tjenestekall.",
            "bullet5": "For alarminndata, aktiver en kontrollert modus, prøv den tiltenkte forsinkelsen og deaktiver før du eskalerer."
          },
          "compatibility": {
            "title": "3. Kompatible Home Assistant-entiteter",
            "bullet2": "Hendelseskilder bruker event.*-entiteter; eksterne hendelseskilder kan også lytte etter en navngitt hendelse på Home Assistant-bussen.",
            "bullet1": "Enhetsklassen i Home Assistant endrer betydning og visning, men beviser ikke at en sensor er trygg å bruke til alarm.",
            "bullet3": "Utilgjengelige og ukjente entiteter forblir synlige for diagnostikk, men bør ikke stoles på før den eierskapende integrasjonen er frisk.",
            "example": "En numerisk temperatursensor er ikke direkte en alarminngang. Opprett en Threshold-hjelper eller en template binary sensor i Home Assistant, og koble deretter til den binary sensoren.",
            "body2": "Automatisk handlingsoppdagelse viser entiteter av typene light, switch, button, select, number, script, scene og siren. Funksjonsregisteret kan i tillegg modellere mål av typene lock, cover, fan, input_boolean og media_player når de registreres gjennom støttede eller manuelle arbeidsflyter.",
            "body": "Oppdagelse av alarminndata godtar binary_sensor-entiteter. Den gjenkjenner enhetsklassene dør, åpning, bevegelse, vindu, garasjeport, tilstedeværelse, røyk, fuktighet, vibrasjon, gass, karbonmonoksid, sabotasje, lås, lyd, problem, sikkerhet og batteri, mens andre binary sensors forblir tilgjengelige for bevisst manuell gjennomgang."
          },
          "manualFallbacks": {
            "title": "8. Manuelle tillegg og reserveløsninger",
            "bullet1": "Legg til manuell alarmsensor godtar en nøyaktig binary_sensor-entitets-ID.",
            "bullet4": "Manuelle hendelseskilder krever et nøyaktig hendelsesnavn og eksplisitte feltkartlegginger.",
            "bullet2": "Manuelle handlingsmål krever en nøyaktig entitets- eller tjenestesti og bør testes forsiktig.",
            "bullet3": "Manuelle notify-tjenester utelater prefikset notify. når skjemaet beskriver tjeneste-ID-en på den måten.",
            "warning": "Lim aldri inn tilgangstokener, passord, PIN-koder, brikkeverdier, webhook-hemmeligheter eller brokerlegitimasjon i navn eller hendelsesdata.",
            "bullet5": "En manuell oppføring forblir avhengig av den eierskapende Home Assistant-integrasjonen og kan bli utilgjengelig hvis entiteten eller tjenesten får nytt navn.",
            "example": "Hvis en støttet notify-tjeneste er installert, men ikke oppdaget, legg til dens nøyaktige notify-tjeneste og send en test med lav risiko i Varsler.",
            "body": "Manuelle tillegg finnes for entiteter eller tjenester som trygg oppdagelse ikke kan klassifisere. De krever nøyaktige identifikatorer og omgår ikke vanlig validering."
          },
          "statesTesting": {
            "title": "11. Tilstander, tilgjengelighet og testing",
            "bullet2": "Bekreft at hendelsesentiteter oppdateres for hvert tiltenkte trykk eller hver bevegelse.",
            "bullet4": "Bekreft at varslingstjenester er aktivert og test hver endelige løste enhet.",
            "bullet5": "Gjenta tester etter at entiteter har fått nytt navn, integrasjoner er lastet inn på nytt, firmware er oppdatert eller registre er endret.",
            "bullet1": "Bekreft at binary sensors skifter mellom av og på i Utviklerverktøy i Home Assistant før du kobler dem til.",
            "bullet3": "Bekreft at handlingsmål eksponerer den forventede støttede handlingen, og inspiser advarsler før testing.",
            "example": "En dør som vises som utilgjengelig bør repareres i sin eierskapende integrasjon før testing av alarmmoduser.",
            "body": "Entitetstilstanden i Home Assistant er levende driftsdata. RUBISE gjør ikke en utilgjengelig entitet pålitelig ved å registrere den."
          },
          "limits": {
            "title": "16. Grenser og avansert veiledning for Home Assistant",
            "bullet1": "Bare binary_sensor-entiteter er direkte alarminndata i denne arbeidsflyten for Enheter.",
            "bullet3": "Reserveløsninger for egendefinerte hendelser og manuelle tjenester krever avansert kunnskap om Home Assistant.",
            "bullet4": "Bruk Threshold- eller Template-hjelpere i Home Assistant for å normalisere data som ikke støttes før RUBISE.",
            "bullet5": "Bruk MQTT-behandler, RF Bridge eller ESPHome-behandler for kildespesifikk konfigurasjon og diagnostikk.",
            "bullet2": "Oppdagelse er domenebasert og garanterer ikke at en fysisk enhet egner seg for sikkerhetsbruk.",
            "bullet6": "RUBISE reparerer ikke radiodekning, levering av mobil-push, enhetsfirmware eller utilgjengelige Home Assistant-integrasjoner.",
            "example": "Hold komplekse transformasjoner i Home Assistant-hjelpere eller automatiseringer, og eksponer deretter en liten, stabil kontrakt for binary sensor, hendelse eller tjeneste for RUBISE.",
            "body": "Enheter gir med vilje trygg introduksjon, ikke en universell entitetsredigerer eller automatiseringsbygger. Home Assistant forblir ansvarlig for integrasjoner, hjelpere, maler, endringer i entitetsregisteret og tjenestetilgjengelighet."
          },
          "unsupportedData": {
            "title": "10. Gjøre data som ikke støttes kompatible",
            "bullet3": "Tilordne en passende enhetsklasse for binary sensor slik at Home Assistant presenterer på og av på en meningsfull måte.",
            "bullet1": "Bruk en Threshold-hjelper når en numerisk sensor skal bli aktiv over eller under en grense.",
            "bullet2": "Bruk en Template binary sensor for forhold som involverer flere entiteter eller ikke-standardiserte tilstander.",
            "bullet4": "Bruk delay_on eller delay_off i en template binary sensor når kildestøy trenger bevisst stabilisering.",
            "warning": "RUBISE bruker tilstanden til binary sensoren den mottar. En dårlig terskel eller mal kan skape falske alarmer eller skjule en virkelig tilstand.",
            "body": "RUBISE-alarminndata er binære aktivitetskilder. Konverter numeriske data, tekst eller sammensatte data til en meningsfull binary sensor i Home Assistant før du kobler dem til.",
            "example": "Gjeldende YAML-mønster for Home Assistant: template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem. Foretrekk Threshold-hjelperen når én numerisk terskel er nok."
          },
          "customEvents": {
            "title": "9. Hendelsesutganger og kompatibilitetsautomatiseringer",
            "bullet1": "Bruk et stabilt hendelsesnavn med små bokstaver som samsvarer med valideringsreglene i prosjektet, og dokumenter lytteren som eier det.",
            "bullet3": "Minimal utdata utelater valgfrie detaljer for integrasjoner som bare trenger rutings- og resultatkontekst; standard utdata gir de vanlige trygge feilsøkingsfeltene.",
            "bullet4": "Hendelsesforbrukere må validere skjemaversjonen og feltene før de handler, og bør ignorere felt de ikke forstår.",
            "example": "Opprett et Hendelsesutgang-mål, lytt etter dets hendelse i en Home Assistant-automatisering, valider konvoluttversjonen og videresend bare feltene mottakeren trenger.",
            "warning": "Ikke videresend hele hendelseskonvolutten til et upålitelig system. Selv sladdet varslingskontekst kan avsløre informasjon om husstand, alarm, hendelse eller mottaker.",
            "bullet2": "Den kanoniske konvolutten er versjonert og avgrenset. Den identifiserer hendelsen, kategorien, målets øyeblikksbilde, gjengitt innhold, policy, trygg kontekst og tidsstempel uten å eksponere kjørbare handlingshemmeligheter.",
            "body": "Hendelsesutganger lar RUBISE sende ut en Home Assistant-bussendelse for en automatisering eller kompatibilitetsbro. De bruker samme varslingsrutingmodell, men kaller ikke en telefon, nettleser eller notify-tjeneste.",
            "bullet5": "Hold forbrukere idempotente fordi omstarter, nye forsøk eller dupliserte oppstrømshendelser kan påvirke eksterne arbeidsflyter.",
            "body2": "Velg direkte modus for det konfigurerte hendelsesnavnet eller delt modus for en felles RUBISE-utgangshendelse. Standard og minimale forhåndsinnstillinger styrer hvor mye trygg kontekst som tas med."
          }
        },
        "openAria": "Åpne hjelp for Enheter",
        "snapshot": {
          "notifications": "Varslingsmål",
          "inputs": "Oppdagede binary sensors",
          "events": "Oppdagede hendelsesentiteter",
          "outputs": "Oppdagede handlingsentiteter",
          "current": "Gjeldende visning av Enheter"
        },
        "intro": "Lær hvordan RUBISE oppdager Home Assistant-entiteter og kobler til alarmsensorer, handlingsmål, hendelseskilder og varslingsmål.",
        "safetyNote": "Enheter er et introduksjonssenter. Å koble til en entitet endrer RUBISE-konfigurasjonen, men denne skrivebeskyttede veiledningen lagrer, tester eller styrer aldri en enhet."
      },
      "sensors": {
        "related": {
          "rfBridge": "Åpne RF Bridge",
          "sos": "Åpne SOS / Tvang",
          "zones": "Åpne Soner",
          "modes": "Åpne Moduser",
          "sensorAlerts": "Åpne Sensorvarsler",
          "history": "Åpne Alarmhistorikk",
          "mqttDiagnostics": "Åpne MQTT-diagnostikk",
          "recipes": "Åpne Smarte aktiveringsutløsere",
          "mqtt": "Åpne MQTT-sensorinnstillinger",
          "devices": "Åpne alarmsensorer i Enheter"
        },
        "title": "Hjelp for sensorer",
        "sections": {
          "bestPractices": {
            "title": "Beste praksis",
            "body": "Foretrekk eksplisitt identitet, én sannhetskilde og konservative standarder.",
            "bullet2": "Unngå å mate kompatibilitetsspeil tilbake til pipelinen de kommer fra.",
            "bullet4": "Hold ukjente eller utilgjengelige kilder utenfor beskyttede moduser til de er verifisert.",
            "bullet5": "Dokumenter avhengigheter til soner, moduser, varsler, SOS og oppskrifter før du sletter en sensor.",
            "bullet1": "Bruk stabile ID-er og beskrivende navn som identifiserer den fysiske plasseringen og formålet.",
            "bullet3": "Avvis retained alarminndata og valider MQTT- eller hendelseskilder på et pålitelig nettverk."
          },
          "troubleshooting": {
            "title": "Feilsøking",
            "body": "Spor feil fra kildetransport til identitet, kartlegging, policy og endelig alarmutfall.",
            "bullet6": "Uventede duplikater: kontroller flere bindinger, videresending av kompatibilitetshendelser og speilede entiteter.",
            "bullet5": "RF-avvik: gå gjennom det parede protokoll/koden og eventuell kollisjon mellom integrert og ekstern kompatibilitet.",
            "bullet4": "HA-entitet ignorert: bekreft at entiteten fortsatt finnes, er tilgjengelig og gikk inn i en konfigurert aktiv tilstand.",
            "bullet2": "Rad vises, men ingen alarm: kontroller aktivert tilstand, plassering bare for varsling, sone, gjeldende modus, hendelseskartlegging og alarmtilstand.",
            "bullet3": "MQTT ignorert: inspiser abonnementsberedskap, retain-flagg, nøyaktig tekstkartlegging, JSON-sti, delt sensor-ID og diagnostikkårsak.",
            "bullet1": "Ingen rad vises: bekreft at kildebehandleren er aktivert, abonnerer eller lytter, og bruker forventet topic, entitet, kode eller hendelsestype."
          },
          "sources": {
            "title": "Kildeeierskap",
            "bullet3": "HA-entitet: Home Assistant eier kildeentiteten; RUBISE observerer tilstanden gjennom en binding.",
            "bullet4": "Egendefinert: RUBISE eller en ekstern integrasjon eier hendelseslevering for en manuelt opprettet identitet.",
            "bullet5": "Uadministrert: aktivitet finnes uten en kanonisk administrert post og er ikke automatisk pålitelig.",
            "bullet1": "Integrert RF Bridge: RF Bridge eier paring og radiometadata; Sensorbehandler speiler den administrerte identiteten.",
            "bullet6": "Normalisering av eksterne hendelser: en kartlegging oversetter en valgt Home Assistant-hendelse til en administrert sensorhendelse.",
            "bullet2": "MQTT: MQTT-behandler eier abonnementer og payload-transport; bindingen i Sensorer kartlegger payloads til normaliserte hendelser.",
            "body": "Kildeetiketten forteller hvilket delsystem som eier oppdagelse og transport. Sensorbehandler eier den delte identiteten og alarmpolicyen."
          },
          "ha": {
            "title": "Sensorer fra Home Assistant-entiteter",
            "bullet3": "Velg aktive tilstander som samsvarer med entitetens virkelige domene og enhetsklasse.",
            "bullet1": "Bruk Enheter -> Alarmsensorer for å oppdage og koble til støttede binary_sensor-entiteter.",
            "bullet4": "Ikke bind et kompatibilitetsspeil som RUBISE har opprettet tilbake inn i den samme sensorpipelinen.",
            "body": "Bindinger til Home Assistant-entiteter observerer en eksisterende entitet og oversetter konfigurerte aktive tilstander til RUBISE-hendelser.",
            "bullet2": "Kildeentiteten forblir eid av Home Assistant; å slette den der gjør RUBISE-bindingen utilgjengelig til den repareres eller fjernes."
          },
          "zonesModes": {
            "title": "Soner og aktiveringsmoduser",
            "bullet2": "Å flytte en sensor endrer hvilke modusregler på sonenivå som gjelder for den.",
            "bullet3": "Modusspesifikke sensorunntak kan overstyre bredere sone-atferd.",
            "bullet1": "Nye sensorer kan starte i Ikke tilordnet til du bevisst plasserer dem.",
            "body": "Soner grupperer sensorer etter område eller formål. Aktiveringsmoduser avgjør hvilke soner og sensorunntak som er beskyttet.",
            "bullet4": "Gå gjennom policy for inngangsforsinkelse og umiddelbar utløsning etter at du har endret sonen til en dør-, yttergrense- eller innendørssensor."
          },
          "edgeCases": {
            "title": "Viktige grensetilfeller",
            "bullet2": "En utilgjengelig Home Assistant-entitet kan ikke gi en ny overgang.",
            "bullet3": "En retained MQTT-melding kan mottas, men med vilje avvises.",
            "bullet1": "En deaktivert sensor kan fortsatt ha gammel historikk, men deltar ikke normalt.",
            "bullet5": "Å slette og gjenopprette en ID representerer en ny sensorinstans selv når den synlige ID-en gjenbrukes.",
            "body": "En kilde kan være frisk mens bindingen eller policyen hindrer et alarmutfall, og det motsatte kan også skje.",
            "bullet4": "To bindinger for én identitet kan gi dupliserte aktiviteter med mindre kilden leverer stabile hendelses-ID-er eller ventetid."
          },
          "security": {
            "title": "Sikkerhet og personvern",
            "bullet1": "Bruk autentisert MQTT, avgrenset nettverkstilgang, nøyaktige topics og ikke-retained sikkerhetsmeldinger.",
            "bullet4": "Bruk minste privilegium for eksterne integrasjoner og deaktiver en kompromittert kilde før du undersøker den.",
            "bullet2": "Beskytt sensorendringer, sletting, eksterne hendelseskartlegginger og kildeinnstillinger med den eksisterende policyen for Konfigurasjonslås.",
            "bullet3": "Vanlig diagnostikk bør ikke eksponere rå payloads, legitimasjon, PIN-koder, brikker, webhook-hemmeligheter eller koordinater.",
            "body": "Sensorinndata kan starte sikkerhetshandlinger, så transporter og konfigurasjonstilgang må behandles som pålitelige kontrollflater.",
            "warning": "En pålitelig transport gjør ikke hver innkommende sensor-ID pålitelig. Identitet og policy må fortsatt konfigureres bevisst."
          },
          "useCases": {
            "title": "Vanlige oppsettsmønstre",
            "body": "Velg én tydelig eierskapsbane for hver fysiske kilde.",
            "bullet5": "Tredjeparts hendelsesintegrasjon: ekstern hendelseskartlegging til en stabil administrert ID.",
            "bullet2": "Innendørs PIR: kartlegging av aktiv/inaktiv bevegelse med gruppering av aktivitet for lesbar historikk.",
            "bullet4": "Eksisterende MQTT-enhet: nøyaktig topic-binding per sensor med retained meldinger deaktivert.",
            "bullet1": "Dørkontakt: kartlegging av åpen/lukket med tilstand, inngangs- eller yttergrensesone, valgfri inngangsforsinkelse.",
            "bullet3": "Røyk- eller vannsensor: eksplisitt kartlegging av oppdaget/i ro, sikkerhetsfokuserte varsler og nøye valgt alarmdeltakelse."
          },
          "custom": {
            "title": "Egendefinerte administrerte sensorer",
            "bullet3": "Den eksterne integrasjonen er fortsatt ansvarlig for pålitelig levering og deduplisering.",
            "bullet1": "En egendefinert sensor uten binding er inaktiv til en injeksjon eller integrasjon sender inn aktivitet.",
            "warning": "Manuell injeksjon er en operativ test og kan utløse alarmen når gjeldende policy tillater det.",
            "bullet2": "Behold samme sensor-ID i hele levetiden til én fysisk kilde slik at soner, historikk og regler forblir sammenhengende.",
            "body": "En egendefinert sensor er en stabil administrert identitet for manuell testing eller en ekstern integrasjon som ikke bruker en innebygd kildebehandler."
          },
          "overview": {
            "title": "Hva Sensorbehandler gjør",
            "bullet3": "Aktivitetshistorikk alene gjør ikke automatisk en ukjent kilde pålitelig eller i stand til å utløse alarm.",
            "bullet2": "RF Bridge, MQTT, Home Assistant-entiteter, egendefinerte integrasjoner og eksterne hendelser går alle inn i én normalisert sensorpipeline.",
            "bullet1": "En administrert sensor har en stabil sensor-ID, et visningsnavn, en type, en aktivert tilstand, kildemetadata, bindinger og policykontekst.",
            "body": "Sensorbehandler er det kanoniske registeret for sensoridentitet og alarmpolicy. Kildeseksjonene er visninger over de samme administrerte postene, ikke separate sensordatabaser."
          },
          "controls": {
            "title": "Hva kontrollene endrer",
            "warning": "Injiser aktivitet bruker den ekte sensorpipelinen. Bruk det bare til en bevisst test.",
            "bullet2": "Tilbakestill statistikk tømmer avledede tellere, ikke den administrerte sensoren eller dens konfigurasjon.",
            "bullet4": "Slett er kildebevisst og fjerner den administrerte posten pluss eide referanser etter bekreftelse.",
            "body": "Rediger endrer identitets- og policyfelt. Bindingskontroller endrer hvordan en kilde når den identiteten.",
            "bullet3": "Tøm historikk fjerner registrert aktivitet i henhold til vedlikeholdssikringer, ikke sensordefinisjonen.",
            "bullet1": "Aktiver eller deaktiver styrer om sensoren deltar i normal behandling; det sletter ikke historikk."
          },
          "mqtt": {
            "title": "MQTT-sensorer og bindinger",
            "bullet4": "Retained sikkerhetsmeldinger avvises som standard for å hindre avspilling etter omstart.",
            "bullet3": "Delte topics kan kreve en samsvarende sensor-ID slik at én melding bare når den tiltenkte bindingen.",
            "warning": "Publiser aldri kommandoer, legitimasjon, brikkeskanninger eller aktive alarmsensorhendelser med retain-flagget i MQTT.",
            "bullet1": "En binding per sensor abonnerer på ett nøyaktig, ikke-reservert topic og kartlegger konfigurerte tekst- eller JSON-verdier.",
            "bullet2": "Tekstkartlegginger er nøyaktige og skiller som standard mellom store og små bokstaver. JSON-stier er enkle egenskapsstier atskilt med punktum, ikke fulle JSONPath-uttrykk.",
            "bullet5": "Ugyldige, ukartlagte, ikke-samsvarende, retained eller ikke-abonnerte payloads utløser ikke alarmen; se MQTT-diagnostikk for den trygge årsaken.",
            "body": "MQTT kan levere normaliserte generiske sensorhendelser eller enkle tilstandspayloads per sensor. Begge rutene går inn i den vanlige pipelinen for administrerte sensorer."
          },
          "unmanaged": {
            "title": "Uadministrerte aktivitetskilder",
            "bullet2": "Opphøy en kilde først etter å ha identifisert dens opprinnelse, type og tiltenkte sone.",
            "bullet1": "De er synlige for gjennomgang og diagnostikk, men er ikke automatisk pålitelige som vanlige alarmsensorer.",
            "bullet3": "Policyer for automatisk opphøyelse bør begrenses til pålitelige transporter og velformede normaliserte hendelser.",
            "body": "Uadministrerte rader har dukket opp i aktivitet eller statistikk, men har ennå ingen kanonisk administrert sensorpost.",
            "warning": "En ukjent ID kan være støy, en utdatert integrasjon eller en upålitelig hendelseskilde. Undersøk den før opphøyelse."
          },
          "externalEvents": {
            "title": "Normalisering av eksterne hendelser",
            "bullet3": "Forhåndsvisning validerer kartleggingen uten å sende inn en alarmhendelse.",
            "bullet4": "Håndtering av ukjente sensorer avgjør om en ny identitet ignoreres, gjennomgås eller opphøyes.",
            "warning": "Normaliser bare hendelser fra pålitelige integrasjoner. Ellers kan en Home Assistant-hendelse bli en alarminngang.",
            "bullet2": "Bruk en statisk sensor-ID for én dedikert kilde eller en dynamisk sti for en pålitelig hendelsesstrøm med flere sensorer.",
            "body": "En kartlegging av eksterne hendelser lytter etter én Home Assistant-hendelsestype og konverterer feltene til en normalisert RUBISE-sensorhendelse.",
            "bullet1": "Konfigurer hendelsestypen pluss egenskapsstiene for sensor-ID og hendelse; navn, type, tilstand og tidsstempel er valgfrie."
          },
          "testing": {
            "title": "Legg til og test en sensor trygt",
            "bullet4": "Ha en autorisert deaktiveringsmetode tilgjengelig under hver direkte alarmtest.",
            "warning": "Forhåndsvisningsverktøy endrer ingenting; Injiser aktivitet og ekte kildehendelser gjør det.",
            "bullet1": "Bruk først RF-paring, MQTT-diagnostikk, Home Assistant-entitetstilstand eller kildeintegrasjonens egen test.",
            "bullet2": "Bekreft den administrerte ID-en, typen, aktiverte tilstanden, sonen, moduddeltakelsen og forventet kartlegging av aktiv/i ro.",
            "bullet3": "Utfør den første fysiske aktivitetstesten mens alarmen er deaktivert og verifiser historikken før du tester en kontrollert aktivert modus.",
            "body": "Start med kildeeieren, opprett eller oppdag identiteten, verifiser bindingen, og bekreft deretter policyen før en aktivert test."
          },
          "pipeline": {
            "title": "Den normaliserte hendelsespipelinen",
            "bullet4": "En normalisert hendelse kan oppdatere tilstand og historikk uten å utløse alarmen.",
            "bullet1": "Kildetransporten mottar en hendelse og løser den deretter til en administrert sensoridentitet.",
            "bullet2": "Sensorens type og kartlagte hendelse avgjør atferd for aktiv, inaktiv, åpen, lukket, oppdaget eller i ro.",
            "bullet3": "Aktivert tilstand, plassering bare for varsling, sonemedlemskap, modusregler, inngangsforsinkelse og andre sikringer avgjør utfallet.",
            "body": "RUBISE oversetter hver støttet kilde til en normalisert sensorhendelse før sensor-, sone-, modus- og alarmregler brukes."
          },
          "identity": {
            "title": "Sensoridentitet og stabile ID-er",
            "bullet1": "Å endre et visningsnavn endrer ikke sensor-ID-en.",
            "bullet3": "Ekte administrert sletting fjerner eide referanser og frigjør ID-en for bevisst gjenbruk.",
            "warning": "Ikke kod PIN-koder, brikker, legitimasjon, koordinater eller andre hemmeligheter inn i sensor-ID-er eller navn.",
            "bullet2": "Flere bindinger kan mate samme administrerte identitet når de representerer den samme fysiske sensoren.",
            "body": "Sensor-ID-en er RUBISEs interne kontrakt på tvers av bindinger, soner, moduser, historikk, varsler, oppskrifter og integrasjoner."
          },
          "states": {
            "title": "Sensortyper, tilstander og hendelser",
            "bullet1": "Dør-, kontakt- og vindukilder kartlegges vanligvis til åpen og lukket.",
            "bullet4": "Ukjente typer håndteres forsiktig til betydningen er konfigurert.",
            "bullet3": "Røyk, karbonmonoksid, vann og vibrasjon bør bruke eksplisitte kartlegginger for oppdaget/i ro eller våt/tørr.",
            "bullet5": "Fjernkontroll- og knappehendelser krever en eksplisitt policy før de bør be om alarm-, SOS- eller oppskriftshandlinger.",
            "bullet2": "Bevegelses- og PIR-kilder kartlegges vanligvis til aktiv og inaktiv; gjentatt aktivitet kan grupperes for visning uten å forsinke den første alarmhendelsen.",
            "body": "Sensortypen gir hendelsene mening. Dører og kontakter har tilstand; bevegelse, vibrasjon, røyk, vann og fjernkontrollinndata kan bruke ulik semantikk for aktiv og i ro."
          },
          "history": {
            "title": "Historikk, statistikk og varmekart",
            "bullet4": "Alarmhistorikk registrerer alarmutfall, ikke hver melding på transportnivå.",
            "bullet3": "RF-diagnostikk og kildelogger kan beholde transportkontekst separat fra vanlig sensorhistorikk.",
            "bullet2": "Tilbakestilling av statistikk, tømming av aktivitetshistorikk, opprydding i varmekartet og administrert sletting er forskjellige operasjoner.",
            "bullet1": "Gruppering av aktivitet endrer bare presentasjonen; den første normaliserte hendelsen når fortsatt alarmvurderingen umiddelbart.",
            "body": "Sensoraktivitet støtter nylig aktivitet, sensorhistorikk, statistikk, varmekartanalyse og kontekst for alarmhendelser."
          },
          "rf": {
            "title": "Integrerte og eksterne RF-sensorer",
            "warning": "Bekreft protokoll, kode, sensortype og sone før du tester en RF-kilde mens alarmen er aktivert.",
            "bullet3": "Eksterne kompatibilitetshendelser er bare utgående og godtas aldri tilbake i RUBISE som RF-observasjoner.",
            "bullet4": "Å slette en integrert RF-sensor fjerner dens parede RF Bridge-post gjennom den eierskapende behandleren.",
            "bullet1": "Rediger det administrerte navnet eller typen her; integrerte RF-metadata synkroniseres tilbake til den parede posten.",
            "bullet2": "Valgfrie RF binary sensors i Home Assistant er kompatibilitetsspeil, ikke en ekstra kilde som bør mates tilbake til RUBISE.",
            "body": "Par og diagnostiser integrerte 433 MHz-sensorer i RF Bridge. Den parede posten speiles inn i Sensorbehandler med samme stabile sensor-ID."
          },
          "alerts": {
            "title": "Sensorvarsler og sensorer bare for varsling",
            "bullet2": "Aktivitet bare for varsling kan fortsatt vises i sensorhistorikk og diagnostikk.",
            "bullet3": "Tidsplaner, ventetider, mål og leveringsatferd hører til Sensorvarsel-regelen.",
            "warning": "Å flytte en beskyttet sensor til bare varsling fjerner den fra alarmutløsning i alle moduser.",
            "body": "Sensorvarsler kan varsle om sensoraktivitet uavhengig av alarmens hovedlivssyklus.",
            "bullet1": "Den skjulte sonen for bare varsling holder en sensor tilgjengelig for Sensorvarsler mens den holdes utenfor vanlig alarmutløsning."
          },
          "sosRecipes": {
            "title": "SOS, Oppskrifter og fjerninndata",
            "bullet3": "Fjernkontroll- og knappesensorer bør tildeles ett tydelig formål for å unngå dupliserte handlinger.",
            "body": "Nødkilder og automatiseringsutløsere bruker eksplisitte policyer oppå den administrerte sensoridentiteten.",
            "bullet1": "SOS- / tvangskilder konfigureres separat og kan være bare for nød eller også delta i alarmen.",
            "warning": "Test nød- og automatiseringsinndata først etter å ha varslet alle som kan motta varsler eller maskinvarehandlinger.",
            "bullet2": "Smarte aktiveringsutløsere kan be om aktivering gjennom den vanlige alarmpipelinen; de omgår aldri dens tilstands- og autorisasjonsregler."
          }
        },
        "snapshot": {
          "managed": "Administrerte sensorer",
          "enabled": "Aktiverte sensorer",
          "alertOnly": "Sensorer bare for varsling",
          "unassigned": "Ikke tilordnede sensorer",
          "externalMappings": "Eksterne hendelseskartlegginger",
          "unmanaged": "Uadministrerte aktivitetskilder"
        },
        "intro": "Forstå sensoridentitet, kildeeierskap, bindinger, alarmdeltakelse, testing og trygg fjerning i RUBISE Home Alarm.",
        "safetyNote": "Sensorendringer kan endre hva som utløser alarmen. Gå gjennom sensorens sone, aktiverte tilstand, bindinger og modusdeltakelse før du stoler på den."
      },
      "cameras": {
        "snapshot": {
          "managed": "Administrerte kameraer",
          "alerts": "Kanaler med varsler aktivert",
          "alarm": "Kanaler med alarm aktivert"
        },
        "related": {
          "sensors": "Åpne Sensorer",
          "zones": "Åpne Soner",
          "modes": "Åpne Moduser",
          "alerts": "Åpne Sensorvarsler",
          "cameras": "Åpne Kameraer"
        },
        "sections": {
          "testing": {
            "title": "Testing",
            "bullet1": "Testen undertrykker ikke produksjonsbehandling av alarmer. Test forsiktig mens alarmen er aktivert.",
            "bullet2": "Inspiser siste deteksjon, kildetilgjengelighet, kødybde og status for ONVIF-gjenoppkobling.",
            "body": "Kjør den passive kameradeteksjonstesten, utløs Person og generisk Bevegelse hver for seg, og bekreft at bare den konfigurerte Person-sensoren går inn i alarmbanen."
          },
          "privacy": {
            "title": "Personvern",
            "warning": "Ikke legg strøm-URL-er med passord i kameranavn, topics eller manuelle kildeetiketter.",
            "body": "RUBISE lagrer kameraidentitet, deteksjonstype, tidsstempel og alarmkontekst. Den tar ikke opp video, lyd, ansikter eller øyeblikksbilder fra oppsett."
          },
          "onvif": {
            "title": "Direkte ONVIF",
            "bullet1": "Oppdag en lokal enhet eller skriv inn dens private IP-adresse og port, test legitimasjonen, og gå deretter gjennom profiler og topics.",
            "bullet3": "Legitimasjon holdes av HA-konfigurasjonsoppføringen, ikke av RUBISEs kameraregister eller den portable sikkerhetskopien av Sensorer.",
            "bullet2": "Direkte topics starter bare som diagnostikk. Observer det virkelige topicet og det nøyaktige boolske elementet før du opphøyer en Person-kanal.",
            "warning": "En mislykket ONVIF-tilkobling påvirker bare det direkte kameraet; koble legitimasjonen på nytt etter gjenoppretting til en annen HA-installasjon.",
            "body": "Bruk HA ONVIF-entiteter når kameraet allerede er konfigurert i Home Assistant. Direkte ONVIF er for lokale kameraer som trenger en separat hendelsesbane."
          },
          "sources": {
            "title": "Kamerakilder",
            "bullet2": "RTSP, MJPEG, HLS, WebRTC og øyeblikksbilder er medievier, ikke deteksjonskilder.",
            "bullet1": "Bruk manuell binding for NVR-er, malentiteter og analyse utenfor kameraenheten. Skill ut en kanal i Sensorbehandler når den trenger en annen sone.",
            "body": "Home Assistant-kameraenheter eksponerer binary sensors og hendelsesentiteter på samme enhet automatisk, inkludert enheter med flere ONVIF-videoprofiler."
          },
          "overview": {
            "title": "Kameraeierskap",
            "body": "Et kamera er en enhet med uavhengige medie- og deteksjonsfunksjoner. RUBISE bruker deteksjonsmetadata; Home Assistant og kameraintegrasjonen eier video, kodeker, strømmer og leverandørkontroller."
          },
          "alerts": {
            "title": "Varsler og helse",
            "bullet1": "Systemhelse advarer når en aktivert, aktivt brukt kameradeteksjonskilde mangler eller er utilgjengelig.",
            "body": "Varsel og Alarmutløser er uavhengige kanalkontroller. Sensorvarsel-regler kan målrette nøyaktige kanaler på én kamerasensor. Offline medier alene tilbakekaller ikke en frisk deteksjonsentitet."
          },
          "media": {
            "title": "Medier og kontroller",
            "bullet2": "Bruk den eierskapende HA-integrasjonen for leverandørkontroller og strøminnstillinger.",
            "bullet1": "En kilde med bare video kan ikke utløse en alarm uten en deteksjonsentitet.",
            "body": "Åpne kamera bruker kameravisningen i Home Assistant. Ta øyeblikksbilde ber om ett enkelt HA-proxybilde for oppsett og lagrer det ikke i RUBISE."
          },
          "recovery": {
            "title": "Reparasjon og gjenoppretting",
            "bullet2": "Portable sikkerhetskopier av Sensorer inneholder kameramedata og kanaler, men ikke passord for direkte ONVIF.",
            "bullet1": "Deaktiverte kameraer beholder postene sine, men behandler ikke hendelser. Ekskluderte kameraer holdes utenfor aktiv oppdagelse.",
            "body": "Oppdater funksjoner for å legge til nye HA-deteksjonsentiteter uten å erstatte eksisterende tilordninger. Bind en eksisterende kanal på nytt for å bevare dens ID i Sensorbehandler."
          },
          "personOnly": {
            "title": "Alarmoppsett bare for Person",
            "warning": "Nye kanaler observeres passivt; varsel- og alarmruter starter som av.",
            "bullet1": "La generisk Bevegelse bare bli observert, eller aktiver Sensorvarsler uten å aktivere alarmutløsning.",
            "bullet2": "Et kanalnavn kan antyde Person-deteksjon, men beviser ikke at hendelser leveres. Verifiser en direkte overgang først.",
            "body": "Registrer kameraet, aktiver Alarmutløser på den observerte Person-kanalen, og tilordne deretter det administrerte kamerasensoren til en inngangssone i Sensorer eller Soner. Velg deltakelse i aktiverte moduser der."
          }
        },
        "title": "Hjelp for kameraer",
        "intro": "Koble kameradeteksjoner til RUBISE uten å flytte videotransport eller analyse inn i alarmintegrasjonen.",
        "safetyNote": "Endringer i kameradeteksjon kan påvirke alarmdekningen. Verifiser den nøyaktige Person-kilden og dens sone før du stoler på den."
      }
    },
    "notificationDependencyHealth": {
      "action": "Gå gjennom fjernede enheter",
      "notifications": "{{count}} varslingsruter påvirkes av fjernede enheter. Gå gjennom gjenoppretting eller erstatt rutene.",
      "notifications_one": "{{count}} varslingsrute påvirkes av fjernede enheter. Gå gjennom gjenoppretting eller erstatt ruten.",
      "recipes": "{{count}} varslings- eller Hurtigaktivering-avhengigheter for Smart aktivering påvirkes av fjernede enheter.",
      "recipes_one": "{{count}} varslings- eller Hurtigaktivering-avhengighet for Smart aktivering påvirkes av fjernede enheter.",
      "sos": "{{count}} avhengigheter for SOS-levering eller klarerte enheter påvirkes av fjernede enheter. Sikkerhetsmyndighet krever manuell ny godkjenning.",
      "sos_one": "{{count}} avhengighet for SOS-levering eller klarert enhet påvirkes av fjernede enheter. Sikkerhetsmyndighet krever manuell ny godkjenning."
    },
    "fingerprintVault": {
      "actions": {
        "preview": "Forhåndsvis gjenoppretting",
        "package": "Importer kryptert pakke",
        "export": "Eksporter kryptert pakke",
        "apply": "Gjenopprett samsvarende oppføringer",
        "raw": "Gjenopprett rått hvelv og nøkkel",
        "download": "Last ned kryptert pakke"
      },
      "title": "Gjenoppretting av fingeravtrykkhvelv",
      "raw": {
        "vault": "Rå fil for fingeravtrykkhvelvet",
        "key": "Rå nøkkelfil for fingeravtrykkhvelvet"
      },
      "package": {
        "file": "Kryptert gjenopprettingspakke",
        "passphrase": "Passfrase for gjenopprettingspakken",
        "newPassphrase": "Ny passfrase for gjenopprettingspakken"
      },
      "errors": {
        "fileRequired": "Velg alle nødvendige gjenopprettingsfiler.",
        "fileTooLarge": "Gjenopprettingsfiler for fingeravtrykk må være 4 MB eller mindre."
      },
      "preview": "Samsvarte {{matched}}, konflikter {{conflicts}}, ignorert {{ignored}}.",
      "exported": "Kryptert gjenopprettingspakke for fingeravtrykk er lastet ned.",
      "acknowledgement": "Jeg forstår at denne operasjonen håndterer gjenbrukbart autorisasjonsmateriale for moduler.",
      "description": "Gjenopprett gjenbrukbart autorisasjonsmateriale for Grow-moduler atskilt fra vanlige portable sikkerhetskopier.",
      "restored": "Manglende samsvarende hvelvoppføringer er gjenopprettet. Hver berørt leser krever nå ny direkteverifisering.",
      "warning": "Dette materialet kan autorisere beskyttede fingeravtrykkmoduler. Lagre eksporterte pakker offline og ta dem aldri med i diagnostikk eller vanlige sikkerhetskopier."
    },
    "mqttWizard": {
      "title": "Legg til MQTT-sensor",
      "steps": {
        "confirm": "Bekreft",
        "details": "Navn",
        "done": "Ferdig",
        "listen": "Lytt",
        "ecosystem": "Enhetstype",
        "import": "Velg enheter",
        "test": "Test",
        "protect": "Beskytt"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "Sensorer mottatt av en rtl_433-radiomottaker."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Shelly dør-, vindus- og bevegelsessensorer og Shelly-innganger."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Tasmota-brytere og -innganger koblet til en dør-, vindus- eller bevegelseskontakt."
        },
        "generic": {
          "name": "Annen enhet",
          "description": "Enhver annen enhet: skriv inn topicet det skal lyttes til."
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Zigbee-sensorer via Zigbee2MQTT. Du kan også importere dem alle på en gang."
        },
        "tasmota_rf": {
          "name": "Tasmota RF bridge",
          "description": "433 MHz-sensorer mottatt av en Sonoff RF Bridge som kjører Tasmota."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "ESPHome binary sensors som publiserer til MQTT."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "433 MHz-sensorer mottatt av en OpenMQTTGateway."
        }
      },
      "fields": {
        "device": "Enhet",
        "topic": "Topic",
        "code": "Kode",
        "sensorType": "Sensortype",
        "name": "Navn",
        "sensorId": "Sensor-ID",
        "stateField": "Tilstandsfelt",
        "health": "Helserapportering",
        "learnTopic": "Topic å lytte til",
        "baseTopicHelp": "Vanligvis zigbee2mqtt.",
        "baseTopic": "Basistopic for Zigbee2MQTT",
        "sensorIdHelp": "Små bokstaver, tall og understreker.",
        "learnTopicHelp": "For eksempel home/garage/#. Et jokertegn for hele brokeren er ikke tillatt.",
        "protection": "Beskyttelse",
        "advanced": "Avansert"
      },
      "actions": {
        "listen": "Start lytting",
        "stop": "Stopp",
        "back": "Tilbake",
        "next": "Neste",
        "add": "Legg til sensor",
        "refresh": "Oppdater",
        "useSecondCode": "Bruk den",
        "finish": "Fullfør",
        "saving": "Lagrer…",
        "addAnother": "Legg til en til",
        "listenAgain": "Lytt igjen",
        "importDevices": "Importer enheter",
        "importSelected": "Importer {{count}}",
        "importSelected_one": "Importer {{count}}",
        "swap": "Bytt de to verdiene",
        "advanced": "Sett det opp manuelt i stedet",
        "turnOnInput": "Slå på MQTT-sensorinndata",
        "walkTest": "Kjør en full gangtest"
      },
      "values": {
        "open": "Åpen",
        "closed": "Lukket",
        "detected": "Oppdaget",
        "clear": "I ro",
        "active": "Aktiv",
        "inactive": "Inaktiv",
        "wet": "Våt",
        "dry": "Tørr"
      },
      "healthParts": {
        "availability": "online/offline",
        "none": "ingen",
        "tamper": "sabotasje",
        "signal": "signal",
        "battery": "batteri"
      },
      "badges": {
        "likely": "Mest sannsynlig",
        "alreadyAdded": "Allerede lagt til",
        "bothStates": "Begge tilstandene sett",
        "messages": "{{count}} meldinger",
        "messages_one": "{{count}} melding"
      },
      "codeLabel": "Kode {{code}}",
      "errors": {
        "nameRequired": "Skriv inn et navn.",
        "unknown_preset": "Ukjent enhetstype.",
        "invalid_topic": "Topicet er ikke gyldig.",
        "nothingSelected": "Velg minst én enhet.",
        "topic_required": "Skriv inn et topic å lytte til.",
        "invalid_base_topic": "Basistopicet er ikke gyldig.",
        "sensor_id_exists": "En sensor med denne ID-en finnes allerede.",
        "generic": "MQTT-sensoren kunne ikke settes opp.",
        "noActiveValue": "Ingen verdi ble fanget opp for den utløste tilstanden.",
        "binding_overlap": "En annen sensor bruker allerede dette topicet og denne verdien.",
        "idFormat": "Bruk små bokstaver, tall og understreker i sensor-ID-en.",
        "topic_too_broad": "Det topicet ville lyttet til hele brokeren. Bruk et smalere topic.",
        "mqtt_unavailable": "MQTT-broen kjører ikke. Slå først på MQTT-broen i MQTT-behandler.",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT svarte ikke. Kontroller basistopicet og at Zigbee2MQTT kjører.",
        "mqtt_bridge_off": "MQTT-sensorinndata er av. Slå det på først.",
        "unknown_zone": "Den sonen finnes ikke lenger. Velg en annen.",
        "invalid_protection": "Velg hvordan sensoren skal beskytte hjemmet ditt.",
        "ha_mqtt_not_set_up": "Home Assistants MQTT-integrasjon er ikke satt opp. Legg den først til under Innstillinger → Enheter og tjenester.",
        "broker_disconnected": "Home Assistant er ikke koblet til MQTT-brokeren. Kontroller brokeren og MQTT-integrasjonen."
      },
      "listenEnded": "Lyttingen er stoppet",
      "confirmed": "Begge tilstandene er bekreftet.",
      "waiting": "Venter på sensoren…",
      "done": "{{count}} sensor(er) lagt til.",
      "done_one": "{{count}} sensor(er) lagt til.",
      "listening": "Lytter… {{seconds}} s igjen",
      "autoClears": "Går tilbake til i ro av seg selv etter {{seconds}} s",
      "loadingDevices": "Leser enhetslisten for Zigbee2MQTT…",
      "noDevices": "Fant ingen Zigbee2MQTT-sensorer som støttes.",
      "willTurnOnInput": "MQTT-sensorinndata slås på når du lagrer.",
      "nothingHeard": "Ingenting ble hørt. Kontroller enhetstypen og lytt igjen.",
      "triggerNow": {
        "openmqttgateway": "Utløs nå sensoren: åpne døren eller trykk på knappen på fjernkontrollen.",
        "rtl_433": "Utløs nå sensoren: åpne døren eller trykk på knappen på fjernkontrollen.",
        "generic": "Utløs nå sensoren. Enheter som sender en melding vises nedenfor.",
        "tasmota": "Utløs nå sensoren: åpne døren eller vinduet, eller trykk på knappen.",
        "esphome": "Utløs nå sensoren: åpne døren eller vinduet, eller gå forbi bevegelsessensoren.",
        "shelly": "Utløs nå sensoren: åpne døren eller vinduet, eller gå forbi bevegelsessensoren.",
        "zigbee2mqtt": "Utløs nå sensoren: åpne døren eller vinduet, gå foran bevegelsessensoren eller trykk på knappen.",
        "tasmota_rf": "Utløs nå sensoren: åpne døren eller trykk på knappen på fjernkontrollen. RF-sensorer gjentar koden sin flere ganger; det er normalt."
      },
      "unconfirmedNote": "Bare én tilstand ble sett. Du kan fortsette, men kontroller verdiene først.",
      "inputOff": "MQTT-sensorinndata er av, så MQTT-sensorer kan ikke nå alarmen ennå.",
      "doOpposite": "Gjør nå det motsatte (lukk døren eller vinduet) slik at RUBISE kan bekrefte begge tilstandene.",
      "ecosystemIntro": "Hvor sender sensoren MQTT-meldingene sine fra? RUBISE fyller ut topic og verdier for deg.",
      "importIntro": "Velg sensorene som skal legges til. Hver av dem får tilstandsfelt, åpen/lukket-verdier, tilgjengelighet og batteri satt opp for deg.",
      "secondCode": "En annen kode ({{code}}) kom rett etter denne. Hvis dette er en dørsensor med separate koder for åpen og lukket, bruk den som koden for lukket.",
      "readiness": {
        "blocked": {
          "input": "MQTT-sensorinndata er av, så MQTT-sensorer kan ikke nå alarmen ennå.",
          "broker": "Home Assistant kan ikke nå MQTT-brokeren din akkurat nå.",
          "haMqtt": "Home Assistants MQTT-integrasjon er ikke satt opp ennå, så RUBISE kan ikke høre noen MQTT-enhet."
        },
        "haMqtt": {
          "fix": "Sett opp MQTT",
          "label": "Home Assistant MQTT-integrasjon",
          "help": "Legg til MQTT-integrasjonen (for eksempel med tillegget Mosquitto broker) under Innstillinger → Enheter og tjenester."
        },
        "title": "Før du starter",
        "broker": {
          "fix": "Åpne MQTT-innstillinger",
          "label": "Tilkoblet MQTT-brokeren",
          "help": "Kontroller at brokeren kjører og at adressen, brukernavnet og passordet i MQTT-integrasjonen er riktige."
        },
        "input": {
          "label": "MQTT-sensorinndata i RUBISE",
          "help": "Slår på MQTT-broen og bindinger per sensor."
        },
        "allReady": "MQTT er tilkoblet og sensorinndata er på."
      },
      "test": {
        "waiting": "Venter på sensoren…",
        "message": "en melding",
        "received": "Mottatt: {{state}}",
        "policyOff": "Ignoreres når aktivert: {{modes}}.",
        "policyInstant": "{{mode}}: alarmen går med en gang.",
        "trigger": {
          "moment": "Utløs den nå én gang. RUBISE viser her når den hører det.",
          "stateful": "Åpne og lukk den nå én gang. RUBISE viser her når den hører det."
        },
        "policyNotify": "Den varsler {{group}} når som helst og utløser aldri alarmen.",
        "policyDelay": "{{mode}}: du har {{seconds}} s til å deaktivere før alarmen går.",
        "triggerMany": "Utløs hver sensor én gang. Hver av dem får en hake når RUBISE hører den.",
        "sensorAlertsOn": "Sensorvarsler var av og er nå på, slik at farevarsler kan sendes."
      },
      "protect": {
        "none": "Ingen sone",
        "suggested": "Foreslått",
        "notify": "Varsle meg når som helst",
        "noAlarmType": "Knapper og fjernkontroller utløser aldri alarmen; bruk dem i Oppskrifter.",
        "noneHelp": "Ikke anbefalt: sensoren teller i alle aktiveringsmoduser, med hver moduss egen inngangsforsinkelse.",
        "noneWarning": "Uten en sone er denne sensoren aktiv i alle aktiveringsmoduser: {{summary}}.",
        "noTargets": "Ingen er i {{group}} ennå, så varsler ville gått ingensteds. Legg til en telefon i Varsler.",
        "notifyHelp": "Utløser aldri alarmen. Sender et varsel til {{group}} hver gang den utløses, aktivert eller ikke.",
        "introHazard": "Røyk-, lekkasje- og CO-sensorer varsler deg vanligvis når som helst i stedet for å utløse tyverialarmen.",
        "intro": "Hvordan skal denne sensoren beskytte hjemmet ditt? Linjen under hvert valg viser hva den gjør i hver aktiveringsmodus."
      }
    },
    "zonePolicy": {
      "off": "Av",
      "instant": "Umiddelbar",
      "delay": "{{seconds}} s til deaktivering",
      "unassignedWarning": "Ingen sone: aktiv i alle aktiveringsmoduser, med hver moduss egen forsinkelse. Velg en sone i Soner.",
      "autoZone": "RUBISE la {{sensor}} i sonen {{zone}} da den meldte seg første gang.",
      "changeZone": "Bytt sone"
    }
  },
  "history": {
    "title": "Alarmhistorikk",
    "subtitle": "Hendelseslogg · sensoraktivitet · avspilling",
    "panelFailed": "Panelet Alarmhistorikk kunne ikke lastes",
    "loading": "Laster...",
    "failedToLoad": "Kunne ikke laste",
    "failedToLoadData": "Kunne ikke laste data",
    "retry": "Prøv igjen",
    "refresh": "Oppdater",
    "csvLabel": "CSV",
    "exportCsv": "Eksporter CSV",
    "print": "Skriv ut",
    "choosePrint": "Velg hva som skal skrives ut",
    "theme": "Tema",
    "noDataTitle": "Ingen data ennå",
    "noDataDetail": "Hendelser vises her etter hvert som alarmsystemet brukes.",
    "newActivity": "Ny alarmaktivitet oppdaget",
    "dismiss": "Avvis",
    "tabs": {
      "timeline": "Tidslinje",
      "timelineShort": "Tid",
      "alarms": "Alarmer",
      "alarmsShort": "Alrm",
      "sensors": "Sensorer",
      "sensorsShort": "Sens",
      "users": "Brukere",
      "usersShort": "Bruk",
      "heatmap": "Varmekart",
      "heatmapShort": "Varme",
      "maintenance": "Vedlikehold",
      "maintenanceShort": "Vedl"
    },
    "date": {
      "today": "I dag"
    },
    "common": {
      "unknown": "Ukjent",
      "unknownMode": "Ukjent modus",
      "unknownSensor": "Ukjent sensor",
      "unknownAction": "ukjent handling",
      "eventSingular": "{{count}} hendelser",
      "eventSingular_one": "{{count}} hendelse",
      "eventPlural": "{{count}} hendelser",
      "eventPlural_one": "{{count}} hendelse",
      "triggerSingular": "{{count}} utløsninger",
      "triggerSingular_one": "{{count}} utløsning",
      "triggerPlural": "{{count}} utløsninger",
      "triggerPlural_one": "{{count}} utløsning",
      "itemSingular": "{{count}} samsvarende elementer",
      "itemSingular_one": "{{count}} samsvarende element",
      "itemPlural": "{{count}} samsvarende elementer",
      "itemPlural_one": "{{count}} samsvarende element",
      "itemForDaySingular": "{{count}} samsvarende elementer for denne dagen",
      "itemForDaySingular_one": "{{count}} samsvarende element for denne dagen",
      "itemForDayPlural": "{{count}} samsvarende elementer for denne dagen",
      "itemForDayPlural_one": "{{count}} samsvarende element for denne dagen",
      "noEvents": "Ingen hendelser"
    },
    "themes": {
      "light": "Lys",
      "dark": "Mørk",
      "system": "System"
    },
    "themeFamilies": {
      "current": "Gjeldende tema",
      "blue": "Blå / Standard",
      "noir": "Noir",
      "red": "Rød",
      "gold": "Gull",
      "green": "Grønn",
      "pink": "Rosa",
      "barebones": "Minimalistisk"
    },
    "modes": {
      "disarmed": "Deaktivert",
      "armed_home": "Hjemme",
      "armed_away": "Borte",
      "armed_night": "Natt",
      "armed_vacation": "Ferie",
      "armed_custom_bypass": "Tilpasset omgåelse",
      "triggered": "Utløst",
      "pending": "Venter",
      "arming": "Aktiverer"
    },
    "contexts": {
      "instant": "Umiddelbar",
      "triggered": "Utløst"
    },
    "results": {
      "success": "vellykket",
      "failure": "feil",
      "blocked": "blokkert",
      "warn": "advarsel",
      "cancelled": "avbrutt"
    },
    "actions": {
      "arm_home": "Aktiver hjemme",
      "arm_away": "Aktiver borte",
      "arm_night": "Aktiver natt",
      "arm_vacation": "Aktiver ferie",
      "arm_custom_bypass": "Aktiver tilpasset omgåelse",
      "disarm": "Deaktiver",
      "set_pin": "Angi PIN",
      "set_delays": "Angi forsinkelser",
      "failed_pin": "Feil PIN",
      "locked_out": "Systemutestengelse",
      "locked": "Avvist (system utestengt)",
      "command_pin_cancelled": "PIN-inntasting avbrutt",
      "history_purge_recoverable": "Historikk fjernet",
      "history_cleanup": "Opprydding av historikk",
      "history_restore": "Historikk gjenopprettet",
      "history_recovery_deleted": "Gjenopprettingsøyeblikksbilde slettet",
      "history_settings_update": "Historikkinnstillinger oppdatert",
      "armed_with_open_sensors": "Aktivert med åpne sensorer",
      "entry_delay_started": "Inngangsforsinkelse startet",
      "configuration_updated": "Konfigurasjon oppdatert",
      "configuration_auto_configured": "Sensor satt opp automatisk",
      "configuration_created": "Konfigurasjonselement opprettet",
      "configuration_deleted": "Konfigurasjonselement slettet",
      "tag_run": "Brikke brukt"
    },
    "timeline": {
      "filters": {
        "trigger": "Alarmutløsning",
        "trigger_event": "Utløst sensor",
        "sensor": "Sensorhendelse",
        "user": "Aktiver / Deaktiver",
        "system": "System"
      },
      "types": {
        "trigger": "Alarmutløsning",
        "trigger_event": "Utløst sensor",
        "sensor": "Sensorhendelse",
        "user": "Brukerhandling",
        "system": "Systemhendelse"
      },
      "openCalendar": "Åpne kalender",
      "calendar": "Kalender",
      "noMatchingEvents": "Ingen hendelser samsvarer med gjeldende filtre.",
      "replay": "Avspilling",
      "session": "Økt",
      "details": {
        "mode": "Modus",
        "sensor": "Sensor",
        "events": "Hendelser",
        "closed": "Lukket",
        "zone": "Sone",
        "context": "Kontekst",
        "id": "ID",
        "type": "Type",
        "event": "Hendelse",
        "state": "Tilstand",
        "time": "Tid",
        "user": "Bruker",
        "action": "Handling",
        "result": "Resultat",
        "details": "Detaljer"
      }
    },
    "alarms": {
      "noTriggers": "Ingen alarmutløsninger er registrert ennå.",
      "noSubEvents": "Ingen underhendelser registrert."
    },
    "sensors": {
      "noActivity": "Ingen sensoraktivitet er registrert ennå."
    },
    "users": {
      "noActivity": "Ingen brukeraktivitet er registrert ennå.",
      "correctPinLockout": "Riktig PIN – utestengelse håndhevet",
      "failedAttemptBefore": "{{count}} mislykkede forsøk før riktig kode",
      "failedAttemptBefore_one": "{{count}} mislykket forsøk før riktig kode",
      "failedAttemptsBefore": "{{count}} mislykkede forsøk før riktig kode",
      "failedAttemptsBefore_one": "{{count}} mislykket forsøk før riktig kode",
      "timestamp": "Tidsstempel",
      "userId": "Bruker-ID",
      "details": "Detaljer",
      "pinEntered": "PIN skrevet inn",
      "digits": "{{count}} sifre",
      "digits_one": "{{count}} siffer",
      "note": "Merknad",
      "validPinRejected": "Gyldig PIN avvist – systemutestengelse aktiv",
      "unknown": "Ukjent",
      "pinFailures": "PIN-feil",
      "episode": "episode {{number}}",
      "attemptSingular": "{{count}} forsøk",
      "attemptSingular_one": "{{count}} forsøk",
      "attemptPlural": "{{count}} forsøk",
      "attemptPlural_one": "{{count}} forsøk",
      "lockedDuration": "utestengt {{duration}}",
      "noLockout": "ingen utestengelse",
      "failedAttempts": "Mislykkede forsøk",
      "systemLocked": "System utestengt",
      "duringLockout": "Under utestengelse",
      "correctPin": "Riktig PIN",
      "accessRejected": "Tilgang avvist",
      "correctPinBadge": "RIKTIG PIN"
    },
    "heatmap": {
      "noData": "Ingen sensordata tilgjengelig for varmekartet.",
      "activeSensors": "Aktive sensorer",
      "events": "Hendelser",
      "anomalies": "Avvik",
      "days": "{{count}} dager",
      "days_one": "{{count}} dag",
      "sensor": "Sensor",
      "eventSingular": "{{count}} hendelser",
      "eventSingular_one": "{{count}} hendelse",
      "eventPlural": "{{count}} hendelser",
      "eventPlural_one": "{{count}} hendelse",
      "noEvents": "ingen hendelser",
      "anomaly": "Avvik",
      "lastSeen": "Sist sett",
      "avgInterval": "Gj.snitt-intervall",
      "samples": "Prøver",
      "pattern": "Mønster",
      "activeDays": "Aktive dager",
      "totalEvents": "Hendelser totalt",
      "stateBreakdown": "Tilstandsfordeling",
      "lessThanOneDay": "< 1 dag",
      "avgDays": "{{count}} dager",
      "avgDays_one": "{{count}} dag",
      "inRange": "{{count}} i perioden",
      "inRange_one": "{{count}} i perioden",
      "activeInRange": "Aktive i perioden",
      "trackedAnalytics": "Sporet analyse",
      "hiddenRows": "Skjulte rader",
      "showAllAnalytics": "Vis alle analyserader",
      "showAllAnalyticsHelp": "Ta med sporede analyserader selv når sensoren ikke hadde aktivitet i det valgte tidsrommet.",
      "hide": "Skjul",
      "hideFromHeatmap": "Skjul fra varmekart",
      "noActivityInRange": "Ingen sensorer hadde aktivitet i det valgte tidsrommet på {{days}} dager. Bruk Vis alle analyserader for å gå gjennom eldre sporede sensorer.",
      "status": {
        "current": "Gjeldende",
        "inactive": "Inaktiv",
        "removed": "Fjernet",
        "history_only": "Bare historikk",
        "analytics_only": "Bare analyse",
        "hidden": "Skjult"
      }
    },
    "calendar": {
      "previousMonth": "Forrige måned",
      "nextMonth": "Neste måned",
      "close": "Lukk",
      "latest": "Siste",
      "activeDaySingular": "{{count}} aktive dager denne måneden",
      "activeDaySingular_one": "{{count}} aktiv dag denne måneden",
      "activeDayPlural": "{{count}} aktive dager denne måneden",
      "activeDayPlural_one": "{{count}} aktiv dag denne måneden",
      "noActivityThisMonth": "Ingen aktivitet denne måneden",
      "jumpHere": "{{date}} – hopp hit",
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
      "title": "Avspillingsmodus",
      "stop": "Stopp",
      "noEvents": "Ingen hendelser å spille av."
    },
    "printDialog": {
      "title": "Skriv ut {{title}}",
      "description": "Velg dagene og elementtypene som skal tas med før utskriftsforhåndsvisningen genereres.",
      "allDays": "Alle dager",
      "latest7": "Siste 7 dager",
      "latest30": "Siste 30 dager",
      "clearDays": "Fjern dager",
      "allTypes": "Alle {{type}}",
      "clearTypes": "Fjern {{type}}",
      "daysHelp": "Begrens arkivet til akkurat de datoene du vil ha på papir.",
      "typesHelp": "Behold bare de radkategoriene som er viktige for denne rapporten.",
      "noFilters": "Denne fanen har for øyeblikket ingen ekstra utskriftsfiltre, så hele visningen skrives ut.",
      "cancel": "Avbryt",
      "print": "Skriv ut",
      "defaultRecentNote": "Bruker som standard de siste 7 dagene slik at utskriftsforhåndsvisningen forblir lett. Bytt til alle dager når du trenger hele arkivet.",
      "allRowsSummary": "Alle rader fra gjeldende fane",
      "allDaysSummary": "alle dager",
      "allTypesSummary": "alle elementtyper",
      "unableToPrepare": "Kunne ikke klargjøre utskriftsfiltre",
      "printFailed": "Utskrift mislyktes",
      "noDataForView": "Ingen data for denne visningen.",
      "documentTitle": "Alarmhistorikk – {{title}}",
      "eventLog": "Hendelseslogg for RUBISE Home Alarm",
      "printed": "Skrevet ut {{time}}",
      "rows": "Rader: {{count}}",
      "rows_one": "Rader: {{count}}",
      "footer": "Generert av panelet Alarmhistorikk i RUBISE Home Alarm."
    },
    "printDatasets": {
      "timeline": "Tidslinje",
      "alarms": "Alarmer",
      "sensors": "Sensorer",
      "users": "Brukere",
      "heatmap": "Varmekart ({{days}} dager)",
      "days": "Dager",
      "itemTypes": "Elementtyper",
      "timelineItemTypes": "Elementtyper i tidslinjen",
      "alarmItemTypes": "Elementtyper for alarm",
      "sensorEventTypes": "Typer sensorhendelser",
      "userActionTypes": "Typer brukerhandlinger",
      "daysColumns": "Dager / kolonner",
      "sensorStatus": "Sensorstatus",
      "triggerSummary": "Utløsersammendrag",
      "anomalySensors": "Sensorer med avvik",
      "activeSensors": "Aktive sensorer",
      "idleSensors": "Ledige sensorer",
      "statusAnomaly": "Avvik",
      "statusActive": "Aktiv",
      "statusIdle": "Ledig"
    },
    "csv": {
      "ts": "Tidsstempel",
      "type": "Type",
      "title": "Tittel",
      "start": "Start",
      "mode": "Modus",
      "initialSensor": "Første sensor",
      "eventTs": "Tidsstempel for hendelse",
      "eventSensor": "Hendelsessensor",
      "zone": "Sone",
      "context": "Kontekst",
      "day": "Dag",
      "sensorId": "Sensor-ID",
      "sensorName": "Sensornavn",
      "sensorType": "Sensortype",
      "event": "Hendelse",
      "state": "Tilstand",
      "userId": "Bruker-ID",
      "userName": "Brukernavn",
      "action": "Handling",
      "result": "Resultat",
      "details": "Detaljer",
      "time": "Tid",
      "sensor": "Sensor",
      "id": "ID",
      "total": "Totalt",
      "lastSeen": "Sist sett",
      "status": "Status"
    },
    "maintenance": {
      "title": "Vedlikehold av historikk",
      "description": "Rydd opp i gammel aktivitet, administrer oppbevaring og gjenopprett nylige vedlikeholdsendringer. Tidslinje forblir hovedvisningen for historikk.",
      "adminPin": "Administrator-PIN",
      "retention": {
        "title": "Oppbevaringspolicy",
        "description": "Velg hvor lenge RUBISE beholder synlig historikk og gjenopprettingsøyeblikksbilder. Oppbevaringen er låst til 30 dager eller mer, bortsett fra at sikkerhetshendelser kan beholdes for alltid med -1.",
        "security": "Oppbevaringsdager for sikkerhetshendelser",
        "foreverHint": "Bruk -1 for å beholde sikkerhetshendelser for alltid. Enhver annen verdi holdes på 30 dager eller mer.",
        "sensorActivity": "Oppbevaringsdager for sensoraktivitet",
        "heatmap": "Oppbevaringsdager for varmekartanalyse",
        "recovery": "Dager for gjenopprettbar fjerning",
        "minimumHelp": "Minimum 30 dager.",
        "recoveryHelp": "Minimum 30 dager. Gjenopprettingsøyeblikksbilder utløper etter denne oppbevaringspolicyen og slettes ikke manuelt her.",
        "flushInterval": "Lagre historikk hvert (sekunder)",
        "flushIntervalHelp": "2–60 sekunder; standard 10. Et strømbrudd kan miste ulagret informasjonshistorikk. Sikkerhetstellere og kvitteringer lagres umiddelbart.",
        "mergeInterval": "Slå sammen historikk hvert (minutter)",
        "mergeIntervalHelp": "1–1440 minutter; standard 15. Journallagring fortsetter under sammenslåinger.",
        "rfLearningHelp": "Disse intervallene gjelder også RF-læring. Oppbevaring av historikk sletter ikke RF-treningsdata."
      },
      "counts": {
        "visibleEvents": "Synlige hendelser",
        "alarmTriggers": "Alarmutløsninger",
        "sensorActivity": "Sensoraktivitet",
        "sensorProfiles": "Sensorprofiler",
        "visible_events": "Synlige hendelser",
        "activity_days": "Aktivitetsdager",
        "activity_events": "Aktivitetshendelser",
        "user_activity_days": "Brukeraktivitetsdager",
        "user_events": "Brukerhendelser",
        "alarm_triggers": "Alarmutløsninger",
        "alarm_trigger_events": "Utløserhendelser",
        "sensor_stats": "Sensorprofiler",
        "activity_sessions": "Aktivitetsøkter",
        "heatmap_analytics": "Varmekartanalyse",
        "security_events": "Sikkerhetshendelser",
        "internalDiagnostics": "Intern diagnostikk"
      },
      "scopes": {
        "sensorActivity": "Sensoraktivitet",
        "sensorActivityHelp": "Fjerner gamle rader med sensoraktivitet fra Tidslinje og Sensorer.",
        "heatmapAnalytics": "Varmekartanalyse",
        "heatmapAnalyticsHelp": "Fjerner gammel sensorprofilanalyse fra Varmekart.",
        "securityEvents": "Sikkerhetshendelser",
        "securityEventsHelp": "Inkluderer alarmutløsninger og revisjonsrader for bruker/administrator. Bruk bare ved bevisst vedlikehold."
      },
      "cleanup": {
        "title": "Oppryddingsassistent",
        "description": "Forhåndsvis gamle poster før oppryddingen. Et gjenopprettingsøyeblikksbilde opprettes før noe fjernes.",
        "olderThan": "Fjern poster eldre enn (dager)",
        "securityWarning": "Sikkerhetshistorikk er revisjonssensitiv. Ta den bare med når du bevisst vil rydde opp i gamle alarm- og brukerposter.",
        "confirmSecurity": "Jeg forstår at denne oppryddingen inkluderer sikkerhetshendelser.",
        "olderThanHelp": "Minimum 14 dager. Forhåndsvis først for å bekrefte nøyaktig hva som fjernes.",
        "fullWarning": "Denne oppryddingen ville fjernet all synlig Historikk. Bruk dette bare når du bevisst vil ha en opprydding som ligner en fullstendig fjerning.",
        "confirmFull": "Jeg forstår at denne oppryddingen fjerner all synlig Historikk."
      },
      "purge": {
        "title": "Gjenopprettbar fjerning",
        "description": "Tøm synlig Historikk umiddelbart mens et gjenopprettingsøyeblikksbilde beholdes i det konfigurerte gjenopprettingsvinduet.",
        "warning": "Dette skjuler gjeldende data i Historikk-panelet med en gang. Et gjenopprettingsøyeblikksbilde beholdes midlertidig slik at du kan gjenopprette det fra denne fanen.",
        "confirm": "Jeg forstår at dette tømmer synlig Historikk nå.",
        "confirmHelp": "Gjenopprettingsøyeblikksbildet forblir tilgjengelig til oppbevaringspolicyen lar det utløpe.",
        "quotaTitle": "Månedlig grense for fjerning",
        "quotaHelp": "{{remaining}} av {{limit}} gjenopprettbare fjerninger gjenstår for {{month}}.",
        "quotaBlocked": "Den månedlige grensen for gjenopprettbare fjerninger er nådd. Nye øyeblikksbilder for fjerning er blokkert til neste måned."
      },
      "preview": {
        "title": "Forhåndsvisning",
        "cutoff": "{{total}} element(er) ville bli berørt for poster eldre enn {{days}} dager.",
        "total": "{{total}} element(er) ville bli berørt."
      },
      "recovery": {
        "title": "Gjenopprettingsøyeblikksbilder",
        "description": "Øyeblikksbilder opprettes før gjenopprettbar fjerning eller opprydding og utløper automatisk.",
        "snapshotTitle": "Øyeblikksbilde {{id}}",
        "created": "Opprettet {{time}}",
        "expires": "Utløper {{time}}",
        "empty": "Ingen gjenopprettingsøyeblikksbilder er tilgjengelige.",
        "additiveHelp": "Gjenoppretting er additiv: den slår gjenopprettede rader tilbake i gjeldende Historikk uten å erstatte nyere oppføringer.",
        "retentionManagedHelp": "Øyeblikksbilder fjernes bare av oppbevaringspolicyen, ikke fra dette vedlikeholdsgrensesnittet."
      },
      "actions": {
        "saveSettings": "Lagre oppbevaringsinnstillinger",
        "previewCleanup": "Forhåndsvis opprydding",
        "runCleanup": "Kjør opprydding",
        "previewPurge": "Forhåndsvis fjerning",
        "purgeVisible": "Fjern synlig historikk",
        "restoreMerge": "Gjenopprett med sammenslåing",
        "restoreReplace": "Gjenopprett med erstatning",
        "deleteSnapshot": "Slett øyeblikksbilde",
        "restoreSnapshot": "Gjenopprett øyeblikksbilde"
      },
      "messages": {
        "settingsSaved": "Historikkinnstillingene er lagret.",
        "purgeComplete": "Synlig historikk ble fjernet og gjenoppretting er tilgjengelig.",
        "cleanupComplete": "Oppryddingen av historikk er fullført.",
        "restoreComplete": "Gjenopprettingsøyeblikksbildet er gjenopprettet.",
        "snapshotDeleted": "Gjenopprettingsøyeblikksbildet er slettet.",
        "heatmapSensorUnhidden": "Varmekartraden er gjenopprettet."
      },
      "errors": {
        "noHass": "Home Assistant API er ikke klar.",
        "loadFailed": "Kunne ikke laste data for historikkvedlikehold.",
        "saveFailed": "Kunne ikke lagre historikkinnstillingene.",
        "previewFailed": "Kunne ikke forhåndsvise vedlikeholdshandlingen.",
        "purgeFailed": "Kunne ikke fjerne synlig historikk.",
        "cleanupFailed": "Kunne ikke kjøre opprydding.",
        "restoreFailed": "Kunne ikke gjenopprette gjenopprettingsøyeblikksbildet.",
        "deleteFailed": "Kunne ikke slette gjenopprettingsøyeblikksbildet.",
        "heatmapDisplayFailed": "Kunne ikke oppdatere visningsinnstillingene for varmekartet."
      },
      "adminPinAction": "Administrator-PIN for beskyttede handlinger",
      "adminPinActionHelp": "Kreves for å lagre innstillinger, kjøre opprydding, fjerne synlig historikk eller gjenopprette øyeblikksbilder. Forhåndsvisninger trenger ikke PIN.",
      "pinRequired": "Skriv inn en administrator-PIN for å kjøre denne beskyttede handlingen.",
      "heatmapDisplay": {
        "title": "Visning av varmekart",
        "description": "Administrer hvilke analyserader som vises i Varmekartet uten å slette historikk eller sensoranalyse.",
        "explanation": "Varmekartet viser nå som standard sensorer med aktivitet i det valgte tidsrommet. Skjulte rader skjules bare fra visningen; alarmhistorikk og varmekartanalyse forblir tilgjengelig til oppryddingen etter oppbevaringsperioden fjerner dem.",
        "analyticsRetentionHelp": "Oppbevaring av varmekartanalyse styres av oppbevaringspolicyen ovenfor og er uavhengig av varmekartets visningsperiode på 7/14/30 dager.",
        "hiddenTitle": "Skjulte varmekartrader",
        "hiddenEmpty": "Ingen varmekartrader er skjult.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Vis igjen"
      }
    },
    "appearancePreview": {
      "alarm": "Alarmutløsning",
      "sensor": "Sensoraktivitet",
      "user": "Brukerhandling",
      "title": "Forhåndsvisning av utseende"
    },
    "eventColorModes": {
      "themed": "Samsvar med valgt tema",
      "semantic": "Behold kategorifarger"
    },
    "appearance": "Utseende",
    "themeFamily": "Fargetema",
    "navigation": "Historikkvisning",
    "eventColors": "Hendelsesfarger",
    "search": "Søk i historikk",
    "colorMode": "Lys og mørk modus",
    "appearanceDescriptions": {
      "semantic": "Beholder egne farger for alarm, sensor og bruker slik at hendelseskategoriene umiddelbart er gjenkjennelige.",
      "themed": "Bruker det valgte fargetemaet for hendelsesaksenter og bevarer etiketter, ikoner og tilgjengelig tekst.",
      "family": "Endrer panelflater, kanter, aksenter, diagrammer og valgte kontroller uten å endre betydningen av hendelsene."
    },
    "searchPlaceholder": "Søk i navn, handlinger, sensorer, moduser og resultater"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 Alarm utløst",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm aktivert",
      "message": "Modus: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm aktivert",
      "message": "{{user_name}} aktiverte alarmen · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm deaktivert",
      "message": "Systemet er deaktivert"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm deaktivert",
      "message": "{{user_name}} deaktiverte alarmen"
    },
    "failed_pin": {
      "title": "⚠️ Mislykket PIN-forsøk",
      "message": "Mulig uautorisert tilgang"
    },
    "locked_out": {
      "title": "🔒 System utestengt",
      "message": "For mange forsøk. Utestengt i {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "SOS- / tvangsvarsel",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensor stille",
      "message": "{{sensor}} har vært inaktiv i {{days}} dager"
    },
    "sensor_alert": {
      "title": "⚠️ Sensorvarsel",
      "message": "{{sensor}} oppdaget aktivitet"
    },
    "sensor_alert_open": {
      "title": "⚠️ Sensorvarsel",
      "message": "{{sensor_name}} ble åpnet"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Sensorvarsel",
      "message": "{{sensor_name}} oppdaget bevegelse"
    },
    "sensor_alert_water": {
      "title": "⚠️ Sensorvarsel",
      "message": "{{sensor_name}} oppdaget vann"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Sensorvarsel",
      "message": "{{sensor_name}} oppdaget røyk"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Sensorvarsel",
      "message": "{{sensor_name}} oppdaget gass"
    },
    "sensor_alert_test": {
      "title": "🧪 Testvarsel",
      "message": "Test av {{rule_name}}. Alarmen ble ikke utløst."
    },
    "alarm_still_active": {
      "title": "🚨 Alarmen er fortsatt aktiv",
      "message": "Alarmen har vært aktiv i {{duration_text}}."
    },
    "alarm_escalation": {
      "title": "Alarmeskalering",
      "message": "Alarmen er fortsatt aktiv etter {{duration_text}}."
    },
    "sos_escalation": {
      "title": "SOS-eskalering",
      "message": "En SOS- / tvangshendelse er fortsatt aktiv etter {{duration_text}}."
    },
    "duress_escalation": {
      "title": "SOS-eskalering",
      "message": "En SOS- / tvangshendelse er fortsatt aktiv etter {{duration_text}}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm utløst",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS-nød aktiv",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS-nød aktiv",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Deaktivering godtatt",
      "message": "Alarmen ble deaktivert fra varslingshandlingen."
    },
    "alarm_action_disarm_rejected": {
      "title": "Deaktivering avvist",
      "message": "Alarmen kunne ikke deaktiveres fra varslingshandlingen."
    },
    "sos_action_clear_accepted": {
      "title": "SOS avsluttet",
      "message": "SOS-hendelsen ble avsluttet."
    },
    "sos_action_clear_rejected": {
      "title": "Avslutting av SOS avvist",
      "message": "SOS-hendelsen kunne ikke avsluttes."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS kvittert",
      "message": "SOS-hendelsen ble kvittert. Avslutt den når nøden er løst."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Kvittering av SOS avvist",
      "message": "SOS-hendelsen kunne ikke kvitteres."
    },
    "notification_action_expired": {
      "title": "Handlingen er utløpt",
      "message": "Denne varslingshandlingen uten PIN er utløpt. Åpne RUBISE Home Alarm for gjeldende status."
    },
    "notification_action_no_longer_applies": {
      "title": "Handlingen gjelder ikke lenger",
      "message": "Denne varslingshandlingen samsvarer ikke lenger med gjeldende alarm- eller hendelsestilstand."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarmen er fortsatt utløst",
      "message": "Alarmen har vært utløst i {{duration_text}}. Siste sensor: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarmen er fortsatt utløst",
      "message": "Alarmen har vært utløst i {{duration_text}}. Siste sensor: {{sensor}}."
    },
    "sos_still_active_reminder": {
      "title": "SOS-hendelsen er fortsatt aktiv",
      "message": "Hendelse {{incident_id}} har vært aktiv i {{duration_text}}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS-hendelsen er fortsatt aktiv",
      "message": "Hendelse {{incident_id}} har vært aktiv i {{duration_text}}."
    },
    "duress_still_active_reminder": {
      "title": "SOS-hendelsen er fortsatt aktiv",
      "message": "Hendelse {{incident_id}} har vært aktiv i {{duration_text}}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS-hendelsen er fortsatt aktiv",
      "message": "Hendelse {{incident_id}} har vært aktiv i {{duration_text}}."
    },
    "entry_delay_started": {
      "title": "Inngangsforsinkelse startet",
      "message": "{{sensor_name}} ble åpnet mens {{alarm_state_label}}. Deaktiver innen {{remaining_text}} for å forhindre alarmen."
    },
    "entry_delay_started_actionable": {
      "title": "Inngangsforsinkelse startet",
      "message": "{{sensor_name}} ble åpnet mens {{alarm_state_label}}. Deaktiver innen {{remaining_text}} for å forhindre alarmen."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Deaktivert under inngangsforsinkelse",
      "message": "Alarmen ble deaktivert under inngangsforsinkelsen."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Deaktivering under inngangsforsinkelse avvist",
      "message": "Alarmen kunne ikke deaktiveres fra varslingshandlingen under inngangsforsinkelsen."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Hurtigaktivering tilgjengelig",
      "message": "{{departure_entity_name}} forlot hjemmet. Trykk for å aktivere alarmen i {{mode_label}}."
    },
    "smart_arm_confirmation": {
      "title": "Aktivere alarmen?",
      "message": "{{rule_name}} ber om å aktivere alarmen i {{mode_label}}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm aktivert {{mode_label}}",
      "message": "Alarmen ble aktivert ved telefonavreise kl. {{time}} etter at {{departure_subjects}} dro."
    },
    "phone_departure_arm_blocked": {
      "title": "Aktiveringsforespørselen ble ikke brukt",
      "message": "Alarmen er allerede aktivert i {{current_mode}}. Deaktiver og aktiver på nytt for å bytte modus."
    },
    "phone_departure_arm_failed": {
      "title": "Aktivering ved avreise mislyktes",
      "message": "{{mode_label}} kunne ikke forespørres etter avreisen. Årsak: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "Aktivering ved avreise hoppet over",
      "message": "{{profile_name}} ba ikke om aktivering. Årsak: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Aktiveringsforespørselen ble ikke brukt",
      "message": "Alarmen er allerede aktivert i {{current_mode}}. Deaktiver og aktiver på nytt for å bytte modus."
    },
    "sensor_battery_low": {
      "title": "🪫 Lavt batteri",
      "message": "Batteriet i {{sensor}} er lavt"
    },
    "sensor_offline": {
      "title": "📴 Sensor offline",
      "message": "{{sensor}} har sluttet å rapportere"
    },
    "sensor_tamper": {
      "title": "⚠️ Sabotasje på sensor",
      "message": "{{sensor}} rapporterer sabotasje"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirenen er dempet",
      "message": "Sirenen ble dempet. Alarmen er fortsatt utløst."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirenen ble ikke dempet",
      "message": "Sirenen kunne ikke dempes fra varslingshandlingen."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Aktivert med åpne sensorer",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Kortstørrelse",
        "description": "Skaler alarmkortet i Oversikt for dashbord, nettbrett eller veggpaneler.",
        "custom": "Egendefinert størrelse",
        "percent": "{{value}} %"
      },
      "sos": {
        "title": "Visning av SOS / Tvang",
        "description": "Styr hvordan Smart alarmkort viser aktive nødhendelser. Stille tvang forblir skjult med mindre det aktiveres eksplisitt.",
        "showSosIncidents": {
          "label": "Vis SOS-hendelser",
          "description": "Vis synlige SOS- eller høylytte panikkhendelser på kortet."
        },
        "showDuressIncidents": {
          "label": "Vis tvangshendelser",
          "description": "Vis stille tvangshendelser på dette kortet. La stå av for delte eller offentlige dashbord."
        },
        "showButton": {
          "label": "Vis synlig SOS-knapp",
          "description": "Legger til en SOS-knapp som må holdes inne for å bekrefte. Den er deaktivert som standard for å unngå utilsiktede panikkhandlinger."
        },
        "holdSeconds": {
          "label": "Holdetid for SOS-knappen",
          "description": "Hvor lenge den synlige SOS-knappen må holdes inne før bekreftelsen vises."
        },
        "showAcknowledge": {
          "label": "Vis handlingen Kvitter",
          "description": "La kortet kvittere aktive hendelser når backend-policyen tillater det."
        },
        "showClear": {
          "label": "Vis handlingen Avslutt",
          "description": "La kortet avslutte aktive hendelser når backend-policyen tillater det."
        }
      }
    },
    "editor": {
      "size": "Kortstørrelse",
      "custom": "Egendefinert",
      "customSize": "Egendefinert størrelse",
      "theme": "Tema",
      "matchThemeElements": "Tilpass kontroller til temaet",
      "themeGlow": "Temaglød",
      "everyday": "Hverdag",
      "appearance": "Utseende",
      "changed": "Endret",
      "showHeaderIcon": "Vis topptekstikon",
      "pinTakeoverEnabled": "PIN-bekreftelsesskjerm",
      "pinTakeoverTimeout": "Tidsavbrudd for PIN-bekreftelse",
      "keypadButtonSize": "Størrelse på tastaturknapper",
      "keypadDensity": "Avstand i tastaturet",
      "advancedKeypad": "Tastaturalternativer",
      "keypadMode": "Tastaturatferd",
      "activeSensorLimit": "Aktive sensorer som vises",
      "recentActivityLimit": "Nylig aktivitet som vises",
      "general": "Generelt",
      "entity": "Entitet",
      "name": "Navn",
      "content": "Innhold",
      "keypadPin": "Tastatur og PIN",
      "feedback": "Tilbakemelding"
    },
    "keypad": {
      "size": {
        "auto": "Auto",
        "small": "Liten",
        "medium": "Middels",
        "large": "Stor",
        "xl": "Ekstra stor",
        "custom": "Egendefinert"
      },
      "density": {
        "compact": "Kompakt",
        "balanced": "Balansert",
        "comfortable": "Romslig"
      }
    },
    "takeover": {
      "title": "Bekreft kommando",
      "prompt": "Skriv inn en gyldig PIN for å bekrefte {{action}}.",
      "cancel": "Avbryt",
      "ok": "OK",
      "timeout": "Avbrytes om {{seconds}} s",
      "accepted": "Kommando godtatt",
      "cancelled": "PIN-inntasting avbrutt",
      "expired": "PIN-inntastingen ble tidsavbrutt",
      "invalidPin": "Ugyldig PIN",
      "lockedOut": "Utestengt",
      "commandRejected": "Kommando avvist"
    },
    "layouts": {
      "monitorLabel": "Sensormonitor",
      "recentCount": "{{count}} nylige",
      "recentCount_one": "{{count}} nylig"
    },
    "sos": {
      "title": "SOS-hendelse aktiv",
      "duressTitle": "Nødhendelse aktiv",
      "active": "Aktiv",
      "acknowledged": "Kvittert",
      "activeFor": "aktiv i {{time}}",
      "source": "Kilde: {{source}}",
      "acknowledge": "Kvitter",
      "acknowledgeWithPin": "Kvitter med PIN",
      "clear": "Avslutt",
      "clearWithPin": "Avslutt med PIN",
      "acknowledgeCommand": "Kvitter SOS-hendelse",
      "clearCommand": "Avslutt SOS-hendelse",
      "noActiveIncident": "Ingen aktiv SOS-hendelse",
      "button": "SOS",
      "buttonAria": "Hold inne for å starte SOS-nød",
      "buttonHold": "Hold i {{seconds}} s",
      "behaviors": {
        "silent_duress": "Stille tvang",
        "silent_disarm": "Stille tvang",
        "loud_panic": "Høylytt panikk",
        "incident_only": "Bare hendelse",
        "trigger_alarm": "Utløs alarm",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "Siste aktivitet:",
      "lastActivityShortLabel": "Sist:"
    },
    "more": {
      "showAll": "Vis alle",
      "back": "Tilbake",
      "close": "Lukk",
      "recentActivityTitle": "Nylig aktivitet",
      "activeSensorsTitle": "Aktive sensorer",
      "count": "{{count}} elementer",
      "count_one": "{{count}} element"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "Aktivitetstid",
        "elapsed": "Hvor lenge siden",
        "clock": "Klokkeslett",
        "both": "Begge"
      },
      "moreViewMode": {
        "label": "Visning av flere detaljer",
        "takeover": "Kortskjerm",
        "dialog": "Popup"
      },
      "iconUrl": {
        "label": "Egendefinert ikon-URL",
        "description": "Valgfri bilde-URL. Hvis den ikke er tilgjengelig, brukes RUBISE-emblemet."
      },
      "hiddenAction": {
        "title": "Skjult handling",
        "enabled": "Aktiver skjult handling",
        "description": "Valgfri skjult gest for nød-/SOS-handlinger uten å vise en synlig SOS-knapp.",
        "gesture": "Gest",
        "gestures": {
          "disabled": "Deaktivert",
          "cornerTopLeft": "Hold øverst til venstre",
          "cornerTopRight": "Hold øverst til høyre",
          "cornerBottomLeft": "Hold nederst til venstre",
          "cornerBottomRight": "Hold nederst til høyre",
          "holdDisarm": "Hold Deaktiver",
          "holdPinButton": "Hold en tastaturknapp"
        },
        "holdSeconds": "Holdetid",
        "pinButton": "Tastaturknapp",
        "confirm": "Krev bekreftelse",
        "disarmWarning": "Hvis Deaktiver åpner PIN-bekreftelse, konfigurer en gest med tastaturknapp som reserve."
      }
    },
    "hiddenAction": {
      "ready": "Handling klar",
      "confirm": "Bekreft",
      "cancel": "Avbryt",
      "sent": "Handling sendt",
      "failed": "Handlingen mislyktes",
      "prompt": "Bekreft denne handlingen eller avbryt."
    },
    "credentialAuth": {
      "ready": "{{user}} er autentisert",
      "nextAction": "Neste tillatte aktiverings- eller deaktiveringshandling bruker denne legitimasjonen."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Smart RUBISE Home Alarm-kort",
      "description": "Registrer RUBISE-kortets egendefinerte ressurs, og start deretter Home Assistant på nytt eller last den inn på nytt før du legger kortet til i dashbordet.",
      "resource": {
        "title": "Kortressurs",
        "register": "Registrer ressursen for Smart kort",
        "check": "Kontroller ressurs",
        "installed": "Installert",
        "missing": "Mangler",
        "reloadRequired": "Registrert",
        "manualRequired": "Manuelt oppsett kreves",
        "unknown": "Ukjent",
        "registered": "Registrert",
        "refreshNotice": "Ressursen er registrert. Start Home Assistant på nytt eller last den inn på nytt før du legger til RUBISE-kortet i dashbordredigereren.",
        "reloadNotice": "Start Home Assistant på nytt eller last den inn på nytt før du legger til RUBISE-kortet i dashbordredigereren.",
        "refreshHelp": "Hvis kortet ikke vises i kortvelgeren, start Home Assistant på nytt eller last den inn på nytt og åpne deretter dashbordredigereren igjen.",
        "refreshButton": "Last inn Home Assistant på nytt",
        "refreshConfirm": "Laste inn Home Assistant på nytt nå? Ulagrede dashbordendringer kan gå tapt."
      },
      "suggestions": {
        "title": "Oppsettsforslag",
        "expert": {
          "title": "Ekspert",
          "description": "Registrer kortressursen, og legg deretter kortet til manuelt i et hvilket som helst dashbord."
        },
        "recommended": {
          "title": "Anbefalt",
          "description": "Bruk RUBISE-smartkortet som ditt viktigste alarmkort. Legg det til manuelt i Oversikt etter at du har registrert ressursen. Du kan selv fjerne eller skjule standard alarmkort i Home Assistant hvis du bare vil ha ett synlig kort."
        },
        "compatibility": {
          "title": "Kompatibilitet",
          "description": "Bruk begge kortene. La standard alarmkort i Home Assistant være synlig og legg RUBISE-smartkortet ved siden av det."
        }
      },
      "manual": {
        "title": "Manuelt kortoppsett",
        "subtitle": "Ressurs-URL og eksempel på YAML for avansert/manuelt oppsett.",
        "resourceUrl": "Ressurs-URL",
        "resourceType": "Ressurstype",
        "module": "JavaScript-modul",
        "cardYaml": "Kort-YAML",
        "copyResource": "Kopier ressurs-URL",
        "copyYaml": "Kopier kort-YAML",
        "copied": "Kopiert"
      }
    },
    "header": {
      "title": "Alarmkort",
      "description": "Registrer RUBISE-kortressursen, start Home Assistant på nytt eller last den inn på nytt, og legg deretter til og konfigurer hvert RUBISE-kort fra dashbordets kortredigerer.",
      "guidance": "Hvert dashbordkort kan ha sin egen layout, størrelse, tema, tastaturatferd og sensorvisning. Innstillinger per kort har forrang."
    }
  },
  "notificationsHelp": {
    "historyResults": {
      "pending": {
        "title": "Venter",
        "description": "Forespørselen startet, men har ennå ikke noe endelig tjenesteutfall."
      },
      "failed": {
        "title": "Mislyktes",
        "description": "RUBISE forsøkte forespørselen, men den mislyktes eller fikk tidsavbrudd. Forklaringen er renset."
      },
      "skipped": {
        "title": "Hoppet over",
        "description": "RUBISE sendte med vilje ikke til dette målet fordi det var deaktivert, tomt, filtrert, deduplisert eller erstattet."
      },
      "accepted": {
        "title": "Godtatt",
        "description": "Home Assistant fullførte notify-tjenestekallet. Dette beviser ikke at telefonen viste varselet eller at et menneske leste det."
      },
      "interrupted": {
        "title": "Avbrutt",
        "description": "RUBISE ble startet på nytt eller lastet inn på nytt før utfallet var kjent."
      }
    },
    "tab": "Hjelp",
    "copy": "Kopier",
    "sections": {
      "rules": "Regler",
      "groups": "Grupper",
      "general": "Generelt",
      "devices": "Enheter",
      "escalation": "Eskalering",
      "quickSetup": "Komplett oppsett",
      "testing": "Testsjekkliste",
      "troubleshooting": "Feilsøking",
      "history": "Varslingshistorikk",
      "security": "Personvern og sikkerhet",
      "overview": "Hvordan varsler fungerer",
      "actionable": "Handlingsvarsler",
      "reminders": "Påminnelser om fortsatt utløst",
      "editor": "Meldingsredigering",
      "transports": "Måltyper og kompatibilitet"
    },
    "content": {
      "escalationEventTitle": "Home Assistant-hendelse",
      "openRubiseTitle": "Åpne RUBISE",
      "placeholderTitle": "Plassholdere",
      "groupsPurposeTitle": "Hvorfor bruke grupper",
      "ruleSeverityTitle": "Hendelsesalvorlighet",
      "timerModeTitle": "Tidtakerpåminnelse",
      "alarmEscalationTitle": "Alarmeskalering",
      "severityTitle": "Alvorlighetsatferd",
      "escalationTargetsTitle": "Flere mål",
      "actionableOptionalTitle": "Valgfritt etter design",
      "compatibilityTitle": "Kompatibilitetsmodus",
      "languageTemplatesTitle": "Språkmaler",
      "rulesPurposeTitle": "Hendelsesrutingsregler",
      "generalEnableTitle": "Aktiver varsler",
      "groupResolutionTitle": "Utvidelse per enhet",
      "activityGatedTitle": "Krev ny aktivitet",
      "replaceIncidentTitle": "Erstatt per hendelse",
      "deviceLanguageTitle": "Varslingsspråk",
      "platformTitle": "Plattformfunksjoner",
      "sosActionsTitle": "Handlinger for SOS-hendelser",
      "currentRegistryTitle": "Gjeldende hendelsesregister",
      "noPinActionsTitle": "Handlinger uten PIN",
      "validationTitle": "Forhåndsvisning og validering",
      "historyRetentionTitle": "Oppbevaring og tømming",
      "generalShortcutsTitle": "Konfigurasjonssnarveier",
      "writingTitle": "Skrive nyttige meldinger",
      "emptyGroupTitle": "Tomme eller deaktiverte grupper",
      "reminderRepeatTitle": "Gjentakelse og maksimalt antall",
      "defaultModeTitle": "Standard varslingsmodus",
      "deliveryOrderTitle": "Rekkefølge for løsning av atferd",
      "deviceTemplatesTitle": "Enhetsspesifikke maler",
      "sharedEngineTitle": "Én felles leveringsmotor",
      "volumeOverrideTitle": "Volum- og enhetsoverstyring",
      "reminderEscalationTitle": "Påminnelse kontra eskalering",
      "sosEscalationTitle": "SOS- og tvangseskalering",
      "editorDeliveryTitle": "Overstyring av leveringsatferd",
      "historyGroupsTitle": "Grupper og løste enheter",
      "historyDismissedTitle": "Mottatt- og fjernet-hendelser",
      "historyPrivacyTitle": "Meldingsforhåndsvisning og personvern",
      "earlyActivityTitle": "Aktivitet før intervallet",
      "disarmActionTitle": "Deaktivering og PIN-verifisering",
      "receiptTitle": "Kvitteringspolicy for Companion",
      "ruleTemplateDifferenceTitle": "Rutingregler kontra maler",
      "durableActionsTitle": "Varige PIN-beskyttede handlinger",
      "deliveryKeysTitle": "Tilgjengelige nøkler for leveringsatferd",
      "ruleTargetsTitle": "Mål og beskyttelse mot duplikater",
      "deviceIdentityTitle": "Målidentitet og transport",
      "editorReceiptTitle": "Overstyring av kvitteringspolicy",
      "groupHistoryTitle": "Historikk etter konfigurasjonsendringer",
      "receiptKeysTitle": "Tilgjengelige nøkler for kvitteringspolicy",
      "historyReceiptsTitle": "Tjenestegodkjenning kontra kvittering",
      "deviceLanguageBody": "Hver enhet kan motta sitt eget språk uavhengig av panelspråket.",
      "compatibilityBody": "Send livssyklusmeldinger hver for seg for enheter med begrenset støtte for erstatning.",
      "groupsPurposeBody": "Grupper gir gjenbrukbare mottakersett, som administratorer eller nødkontakter.",
      "historyGroupsBody": "En gruppesending oppretter én post per løst enhet og bevarer den opprinnelige ruten.",
      "escalationTargetsBody": "Eskaleringsmål kontaktes etter forsinkelsen og erstatter ikke de umiddelbare hendelsesmålene.",
      "openRubiseBody": "Åpne RUBISE navigerer til det aktuelle panelet. Den endrer ikke selv alarm- eller hendelsestilstand.",
      "activityGatedBody": "En påminnelse sendes bare etter kvalifiserende ny sensoraktivitet mens alarmen forblir utløst.",
      "ruleSeverityBody": "Alvorlighet påvirker enhetsatferd med mindre det finnes en mer spesifikk hendelses- eller Meldingsredigering-overstyring.",
      "actionableOptionalBody": "Et varsel kan forbli rent informativt. Aktiver handlinger bare der fjernstyring er hensiktsmessig.",
      "templateFallbackDiagram": "enhetsoverstyring\n  -> språkoverstyring for hendelsen\n  -> basismal for hendelsen\n  -> trygg innebygd reserve",
      "escalationEventBody": "En valgfri hendelse lar avanserte automatiseringer reagere. Bruk et stabilt navn og unngå hemmeligheter i payloads.",
      "sosActionsBody": "Handlinger for kvittering eller avslutting av SOS bruker policyen for hendelseskontroll og den konfigurerte autorisasjonsbanen.",
      "clearReplaceBody": "Fjern den forrige visningen før det nyere trinnet sendes, uten å gjøre varige handlinger eller historikk ugyldig.",
      "deviceTemplatesBody": "En enhetsoverstyring kan spesialisere ett endepunkt. Hold overstyringer sjeldne slik at felles ordlyd forblir vedlikeholdbar.",
      "ruleTemplateDifferenceBody": "Regler svarer på hvem som mottar en hendelse. Meldingsredigering svarer på hva de ser, og kan overstyre leveringsatferd.",
      "rulesPurposeBody": "Regler avgjør hvilke enheter eller grupper som mottar hver strukturerte hendelse. De matcher ikke gjengitte meldingstitler.",
      "disarmActionBody": "PIN-beskyttet Deaktiver åpner den sikre RUBISE-flyten. PIN-koder lagres aldri i maler eller Varslingshistorikk.",
      "validationBody": "Forhåndsvis hvert språk og test den tiltenkte enheten, lange navn, handlingsetiketter, alvorlighet, atferd og kvitteringer.",
      "historyRetentionBody": "Tømming fjerner bare poster om varsellevering, ikke Alarmhistorikk, SOS-historikk, konfigurasjon eller hendelser.",
      "noPinActionsBody": "Handlinger uten PIN krever eksplisitt konfigurasjon og begrenset omfang; de må ikke bli gjenbrukbare permanente kontroller.",
      "replaceIncidentBody": "Et høyere livssyklustrinn kan visuelt erstatte et tidligere trinn. Alarm utløst må forbli nyere enn Inngangsforsinkelse.",
      "escalationSafety": "Eskalering kan varsle flere personer eller avsløre SOS-tilstand. Test forsinkelser, gjentakelsesgrenser, mottakere og lyttere.",
      "historyDismissedBody": "Støttede tidsstempler for mottatt og fjernet er bevis på enhetsinteraksjon. Fjernet kan bety avvisning eller erstatning.",
      "groupHistoryBody": "Historikk beholder trygge øyeblikksbilder av mål- og gruppenavn i oppbevaringsperioden uten å beholde tjenestelegitimasjon.",
      "placeholderBody": "Bruk bare plassholdere som er oppført for hendelsen. Test manglende valgfri kontekst i stedet for å i det stille sette inn urelaterte data.",
      "quickSetupIntro": "Fullfør disse trinnene i rekkefølge for et forutsigbart førstegangsoppsett. Test hvert lag før du legger til eskalering eller enhetsoverstyringer.",
      "alarmEscalationBody": "Konfigurer forsinkelse, alvorlighet, flere mål, valgfri hendelse, gjentakelsesintervall og maksimalt antall gjentakelser for uløste alarmer.",
      "sosEscalationBody": "SOS-eskalering er uavhengig. Stille tvang kan avsløre nødstatus, så velg pålitelige mål og test arbeidsflyten.",
      "editorDeliveryBody": "Arv beholder normal atferd. Eksplisitt Lydløs, Vibrasjon eller Lyd overstyrer den hendelsesmalen og registreres i historikken.",
      "escalationIntro": "Eskalering kjøres bare når en alarm- eller SOS-hendelse forblir uløst etter forsinkelsen. Umiddelbare mål varsles først.",
      "testingIntro": "Test fra enkel levering til livssyklusatferd. En enkel test beviser ikke alarmruting, overstyring, handlinger eller kvitteringer.",
      "emptyGroupBody": "En gruppe uten aktiverte mål kan ikke levere. RUBISE registrerer et trygt resultat som hoppet over og finner ikke på en reservemottaker.",
      "historyIntro": "Varslingshistorikk er en operativ oversikt med kort oppbevaring som forklarer hvorfor RUBISE valgte et mål og hva den kunne verifisere.",
      "deviceIdentityBody": "Velg det nøyaktige oppdagede målet eller identifikatoren for endepunktet. Et vennlig RUBISE-navn er bare en etikett; leveringen bruker den lagrede måltypen og transportidentifikatoren.",
      "severityBody": "Info, Advarsel, Kritisk og Nød kan løses til lydløs, vibrasjon eller lyd. Eksplisitte overstyringer i Meldingsredigering har forrang.",
      "generalShortcutsBody": "Bruk snarveiene under Generelt for å gå rett til relaterte innstillinger. Å bytte fane bevarer utkastverdier som Varsler allerede har.",
      "reminderRepeatBody": "Gjentakelsestiden styrer senere påminnelser. Et maksimum begrenser antall sendinger; null kan fortsette til løsning der brukergrensesnittet oppgir den atferden.",
      "actionableIntro": "Handlingsvarsler legger til kommandoer som Deaktiver eller Åpne RUBISE. Forespørsler går fortsatt gjennom RUBISEs autorisasjon og tilstandskontroller.",
      "timerModeBody": "Når ny aktivitet ikke kreves, påminner den etter det konfigurerte intervallet. Meldingens fokus forblir hvor lenge alarmen har vært utløst.",
      "actionSecurityWarning": "Behandle handlingsvarsler som fjernkontroller. Foretrekk PIN-beskyttelse, klarerte enheter og det minst kraftfulle handlingssettet som trengs.",
      "languageTemplatesBody": "Rediger én hendelse og ett språk om gangen. Enhetsspråket velger den gjengitte katalogen, og manglende egendefinert tekst følger reservekjeden.",
      "reminderEscalationBody": "Påminnelser holder gjeldende mottakere informert. Eskalering kan kontakte flere mottakere eller utløse en automatiseringshendelse etter en ny forsinkelse.",
      "writingBody": "Start med livssyklusfakta, deretter kilde og tidspunkt. For påminnelser er alarmens varighet hovedsaken, og sensoraktivitet er støttende kontekst.",
      "historyReceiptsBody": "Godtatt betyr at Home Assistant fullførte tjenestekallet. Bekreftet av Companion betyr at en korrelert apphendelse kom. Ingen av dem beviser at et menneske har lest det.",
      "platformBody": "Android og iOS er ulike når det gjelder kanaler, erstatning, kvitteringer og handlinger. RUBISE bruker støttede trygge felt og holder rutingen konsistent.",
      "editorIntro": "Meldingsredigering tilpasser titler, innhold, atferd, kvitteringspolicy og handlinger for registrerte hendelser uten å endre rutingregler.",
      "earlyActivityBody": "Aktivitet kan observeres før en påminnelse forfaller. Motoren venter på den konfigurerte tidsporten i stedet for å sende ukontrollerte duplikater.",
      "editorReceiptBody": "Arv bruker enhetens policy. Be om kvittering ber støttede Companion-apper om korrelasjonshendelser. Ikke forespurt unngår å vente.",
      "globalDisableWarning": "Å deaktivere varsler kan fjerne fjernvarsling og fjernkontroll. Verifiser lokale sirener og paneler uavhengig før du stoler på dette oppsettet.",
      "overrideWarning": "Overstyring av lyd eller volum kan omgå telefonens vanlige volum- eller fokusforventninger. Reserver det for bevisste hastebaner og test hver enhet.",
      "durableActionsBody": "Et nyere varsel eller en visuell erstatning gjør ikke en eldre PIN-beskyttet handling ugyldig. En gyldig PIN og gjeldende tilstand avgjør resultatet.",
      "volumeOverrideBody": "Plattformoverstyrte payloads kan omgå vanlig lydatferd på telefonen for utvalgte alvorlighetsgrader. Støtten varierer mellom operativsystem og appversjon.",
      "securityIntro": "Varsler kan avsløre husstandens tilstand og gi fjernkontroll. Bruk minste privilegium for mottakere, handlinger, forhåndsvisninger og hasteoverstyringer.",
      "historyPrivacyBody": "Lagring av forhåndsvisning er av som standard. PIN-koder, handlingstokener, legitimasjon, brikke-ID-er, koordinater, tjenestehemmeligheter og rå payloads må aldri lagres.",
      "deliveryOrderBody": "RUBISE løser først en eksplisitt overstyring i Meldingsredigering, deretter policy for hendelse og alarmstrøm, deretter alvorlighetsatferd, og til slutt enhetsstandarden.",
      "remindersIntro": "Påminnelser om fortsatt utløst melder at en alarm forblir Utløst. De er adskilt fra det første varselet Alarm utløst og fra varsler som bare gjelder sensorer.",
      "ruleTargetsBody": "Velg bare mottakere som trenger hendelsen. Direkte enheter og grupper kan løses til samme endepunkt; rutingen bruker duplikatbeskyttelse per hendelse og mål.",
      "groupResolutionBody": "Ved sending utvides en gruppe til aktiverte enheter. Hvert mål får sitt eget språk, sin egen atferd, sitt eget tjenestekall og sin egen Historikk-post samtidig som gruppeoppføringen bevares.",
      "defaultModeBody": "Hendelser for alarmutløsning og hendelser uten en mer spesifikk atferd bruker enhetens standard. Alvorlighetsetiketter klassifiserer andre hendelser og erstatter ikke standarden for alarmstrømmen.",
      "currentRegistryBody": "Det kjørende systemet rapporterer {{count}} registrerte definisjoner av varslingshendelser. Tekniske ID-er vises for automatisering og feilsøking; vanlige meldinger bruker oversatte etiketter.",
      "currentRegistryBody_one": "Det kjørende systemet rapporterer {{count}} registrert definisjon av varslingshendelse. Tekniske ID-er vises for automatisering og feilsøking; vanlige meldinger bruker oversatte etiketter.",
      "receiptBody": "At Home Assistant godtar varselet beviser bare at notify-kallet ble fullført. Støttede Companion-apper kan senere sende hendelser om mottatt eller fjernet. Dette er appsignaler, ikke bevis for at en person har lest meldingen.",
      "devicesIntro": "En varslingsenhet er et RUBISE-mål som er støttet av en typet Home Assistant-transport. Den lagrer språk, standardatferd, alvorlighetsatferd, kvitteringspolicy, plattformmetadata og funksjoner uavhengig av det vennlige navnet.",
      "entryTriggeredBoundary": "Inngangsforsinkelse er bare en advarsel før utløsning. Hvis alarmen går over til Utløst, oppretter og ruter RUBISE Alarm utløst uavhengig. Inngangsforsinkelse må aldri undertrykke eller erstatte den.",
      "generalEnableBody": "Den globale bryteren styrer utsendingen av RUBISE-varsler. Å slå den av setter vanlige sendinger på pause, men endrer ikke alarmtilstand, hendelser, regler, enhetsposter eller Home Assistant-varsler som er opprettet andre steder.",
      "overviewIntro": "RUBISE lager en strukturert hendelse, løser regler og mål, gjengir riktig språk og mal, bruker leveringsatferd, ber Home Assistant kalle hver notify-tjeneste og registrerer ett leveringsresultat per løst enhet.",
      "pipelineDiagram": "RUBISE-hendelse\n  -> hendelseskonfigurasjon og rutingregler\n  -> gruppe- og enhetsløsning\n  -> språk og meldingsmal\n  -> alvorlighet og leveringsatferd\n  -> notify-tjeneste i Home Assistant\n  -> valgfri Companion-kvittering\n  -> Varslingshistorikk",
      "sharedEngineBody": "Alarmens livssyklus, SOS, Sensorvarsler, påminnelser, eskalering, midlertidig tilgang, telefonavreise, systemmeldinger og testsendinger bruker samme modell for enhet, gruppe, atferd, språk og historikk. En feil ved skriving til historikken må aldri blokkere et alarm- eller SOS-varsel.",
      "clearReplaceTitle": "Fjern, deretter erstatt",
      "mobileAppTransportTitle": "Mobilapp",
      "html5TransportTitle": "Nettleserpush (HTML5)",
      "notifyEntityTransportTitle": "Notify-entitet",
      "legacyTransportTitle": "Eldre notify-tjeneste",
      "eventOutputTransportTitle": "Hendelsesutgang",
      "transportDiscoveryTitle": "Oppdagelse og eierskap",
      "capabilityNegotiationTitle": "Funksjonsbevisst levering",
      "transportReceiptTitle": "Grenser for godtakelse og kvittering",
      "legacyTransportBody": "Kaller en eksplisitt konfigurert notify-tjeneste for integrasjoner som ikke eksponerer en notify-entitet. Dette bevarer kompatibiliteten, men tjenestespesifikke alternativer behandles ikke som portable funksjoner.",
      "transportsIntro": "RUBISE normaliserer flere Home Assistant-varslingstransporter til én rutingmodell. Måltypen avgjør hvilke leveringsfunksjoner som er tilgjengelige; funksjoner som ikke støttes utelates i stedet for å gjettes.",
      "mobileAppTransportBody": "Kaller en notify.mobile_app_*-tjeneste som eies av en Companion-appregistrering. Dette er den rikeste måltypen og kan støtte handlingsknapper, leveringsalternativer for Android eller iOS, erstatningsatferd og kvitteringshendelser fra Companion.",
      "transportDiscoveryBody": "Oppdagelse bruker registeret og tjenestemetadata i Home Assistant der de er tilgjengelige. Gå manuelt gjennom tvetydige kandidater; RUBISE må ikke tildele eierskap ved uklar navnematching eller i det stille omdirigere et mål til en annen husstandsenhet.",
      "notifyEntityTransportBody": "Kaller en oppdaget notify.*-entitet gjennom Home Assistants støttede notify-handling. Funksjonene avhenger av integrasjonen som eier entiteten, så RUBISE sender den portable tittel- og meldingskonvolutten med mindre rikere støtte er deklarert.",
      "html5TransportBody": "Bruker HTML5-push i Home Assistant for registrerte nettlesere. Nettlesertillatelser, begrensninger for bakgrunnsdrift og abonnementshelse påvirker leveringen. Hvis en registrering utløper, registrer den nettleseren på nytt, last inn HTML5 Push Notifications på nytt, kontroller igjen, og erstatt det lagrede endepunktet når et nytt vises. RUBISE bevarer det stabile målet og rutene dets. Handlinger som bare gjelder mobil, plattformkanaler og kvitteringsbekreftelse fra Companion antas ikke.",
      "capabilityNegotiationBody": "Handlinger, kvitteringsforespørsler, lydoverstyringer, plattformpayloads og metadata for erstatning brukes bare når målet deklarerer støtte. Språk, maler, grupper, regler og Historikk er felles for alle måltyper.",
      "eventOutputTransportBody": "Utløser en Home Assistant-hendelse med en avgrenset, versjonert varslingskonvolutt. Den er ment for automatiseringer og kompatibilitetsbroer, ikke som bevis på levering til enheten. Direkte og delte hendelsesmoduser samt standard eller minimale forhåndsinnstillinger styrer ruting og detaljnivå.",
      "eventOutputPrivacyHelp": "Hendelsesutganger kan eksponere gjengitt varslings- og alarmkontekst for automatiseringer. Bruk minimal utdata der det er mulig, valider skjemaversjonen og videresend bare nødvendige felt. RUBISE tar aldri med PIN-koder, handlingstokener, legitimasjonshemmeligheter eller rå posisjonskoordinater i den kanoniske konvolutten.",
      "transportReceiptBody": "Godtatt betyr at Home Assistant fullførte tjeneste- eller handlingskallet. Støttede Companion-mål kan senere bekrefte en appkvittering, og støttede HTML5-nettlesere kan sende tilbakekall for mottatt, klikket eller lukket. Andre notify-entiteter, eldre tjenester og Hendelsesutganger har kanskje ingen tilsvarende kvittering fra enheten, så Historikk må ikke kalle dem levert eller lest."
    },
    "context": {
      "open": "Åpne hjelp for {{section}}",
      "description": "Trenger du veiledning for denne seksjonen? Åpne det tilhørende emnet uten å forlate Varsler."
    },
    "tests": {
      "group": {
        "title": "Gruppeutvidelse",
        "description": "Bekreft ett historikkresultat for hver løst enhet."
      },
      "severity": {
        "title": "Alvorlighetsatferd",
        "description": "Test kartleggingene for Info, Advarsel, Kritisk og Nød."
      },
      "editor": {
        "title": "Malreserve",
        "description": "Test språk, lange etiketter, manglende kontekst og atferdsoverstyringer."
      },
      "actionable": {
        "title": "Autorisasjon av handlinger",
        "description": "Test gyldige og ugyldige PIN-koder, avvisning på grunn av tilstand, varige eldre handlinger og hendelseskontroll."
      },
      "reminder": {
        "title": "Påminnelse om fortsatt utløst",
        "description": "Verifiser timing, aktivitetsstyring, alarmfokusert ordlyd og stoppatferd."
      },
      "override": {
        "title": "Lyd- og volumoverstyring",
        "description": "Verifiser hastehendelser på den ekte telefonen med dens fokus- og voluminnstillinger."
      },
      "escalation": {
        "title": "Eskaleringsforsinkelse og gjentakelser",
        "description": "Verifiser flere mål, utløsning av hendelser, intervall og maksimalt antall."
      },
      "lifecycle": {
        "title": "Inngangsforsinkelse til Alarm utløst",
        "description": "La inngangsforsinkelsen utløpe og verifiser et separat varsel om Alarm utløst og en egen historikkpost."
      },
      "receipt": {
        "title": "Korrelasjon av kvitteringer",
        "description": "Verifiser at støttede mottatt- eller fjernet-hendelser samsvarer med riktig rad; manglende kvitteringer forblir ukjente."
      },
      "basic": {
        "description": "Send én vanlig test til hver konfigurerte enhet.",
        "title": "Grunnleggende enhetslevering"
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "Ingenting ble sendt",
        "description": "Kontroller den globale bryteren, hendelsesregelen, enheten, notify-tjenesten, gruppemedlemskap og hoppet over i historikken."
      },
      "actionRejected": {
        "title": "En handling ble avvist",
        "description": "Kontroller PIN-autorisasjon, utestengelse, gjeldende tilstand, tillatelser og omfang uten PIN."
      },
      "noSound": {
        "title": "Telefonen forble stille",
        "description": "Kontroller løst atferd, alvorlighetskartlegging, kanal, fokusmodus, volum og plattformbegrensninger."
      },
      "olderAction": {
        "title": "En eldre handling fungerer fortsatt",
        "description": "Dette er forventet for varige PIN-beskyttede handlinger; gyldig PIN og gjeldende tilstand avgjør resultatet."
      },
      "overrideMissing": {
        "title": "Volumoverstyringen ble ikke brukt",
        "description": "Verifiser valgt alvorlighet, effektiv Lyd-atferd, plattformstøtte og historikkdetaljer."
      },
      "editorOverride": {
        "title": "Atferden i Meldingsredigering avviker",
        "description": "En eksplisitt hendelsesoverstyring går foran enhetsstandarder. Velg Arv for å gjenopprette normal løsning."
      },
      "partialGroup": {
        "title": "Bare deler av en gruppe mottok det",
        "description": "Filtrer på gruppe og sammenlign hver enhet for deaktiverte, hoppet over, mislykkede eller ikke-støttede resultater."
      },
      "actionsMissing": {
        "title": "Varslingshandlinger mangler",
        "description": "Bekreft at hendelsen og enheten støtter handlinger, og at sendingen brukte en handlingsbane."
      },
      "receiptMissing": {
        "title": "Ingen Companion-kvittering dukket opp",
        "description": "Støtten varierer. Bekreft at kvittering ble forespurt og inspiser diagnostikk for ikke-samsvarende. Fravær er ukjent, ikke bevis på feil."
      },
      "triggerMissing": {
        "title": "Inngangsforsinkelse kom, men Alarm utløst kom ikke",
        "description": "Bekreft at alarmen nådde Utløst og at Alarm utløst er aktivert og rutet. Inngangsforsinkelse er aldri en erstatning."
      },
      "acceptedNotReceived": {
        "title": "Historikken sier Godtatt, men telefonen viste det ikke",
        "description": "Godtatt betyr bare at Home Assistant godtok kallet. Kontroller nettverk, appregistrering, OS-begrensninger, kanaler og tillatelser."
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "Send en enkel test",
        "description": "Bekreft at Home Assistant godtar tjenestekallet og at det tiltenkte endepunktet mottar det."
      },
      "rules": {
        "title": "Tildel hendelsesregler",
        "description": "Velg mottakere og alvorlighet for registrerte hendelser."
      },
      "editor": {
        "title": "Tilpass meldinger",
        "description": "Forhåndsvis oversettelser, plassholdere, atferd, kvitteringspolicy og handlinger."
      },
      "reminders": {
        "title": "Konfigurer påminnelser",
        "description": "Velg bare tidtaker eller aktivitetsstyring, gjentakelsestid og grenser."
      },
      "configureDevice": {
        "title": "Konfigurer hver enhet",
        "description": "Angi språk, standardmodus, alvorlighetsatferd, kvitteringspolicy og nødvendige plattformoverstyringer."
      },
      "groups": {
        "title": "Bygg mottakergrupper",
        "description": "Opprett gjenbrukbare grupper og verifiser at hvert medlem er aktivert."
      },
      "discover": {
        "title": "Oppdag eller legg til enheter",
        "description": "Registrer hver tiltenkte notify-tjeneste og gi den et tydelig navn."
      },
      "actionable": {
        "title": "Aktiver nødvendige handlinger",
        "description": "Foretrekk PIN-beskyttede handlinger og test avvisning like mye som suksess."
      },
      "escalation": {
        "title": "Legg til eskalering med omhu",
        "description": "Velg forsinkede flere mål, valgfrie hendelser og avgrensede gjentakelser."
      },
      "enable": {
        "title": "Aktiver varsellevering",
        "description": "Slå på Varsler og bekreft at notify-tjenestene i Home Assistant er tilgjengelige."
      },
      "history": {
        "description": "Kontroller forsøk per enhet, ruter, godkjenning, kvitteringer, feil og hoppet over.",
        "title": "Verifiser Varslingshistorikk"
      }
    },
    "title": "Hjelp for varsler",
    "tableOfContents": "Hjelpeemner for varsler",
    "copyAria": "Kopier eksempel til utklippstavlen",
    "unavailable": "Hjelp for varsler er midlertidig utilgjengelig.",
    "deliveryUnaffected": "Varslingskonfigurasjon og levering forblir tilgjengelig.",
    "security": {
      "coordinates": "Varsler og deres historikk må ikke lagre GPS-koordinater eller sporerpayloads.",
      "receipts": "Kvitteringer fra Companion bekrefter en korrelert apphendelse, ikke at en person har lest eller forstått en melding.",
      "tokens": "Handlingssignaturer, webhook-URL-er, tjenestelegitimasjon og rå payloads er utelatt fra historikk og hjelpemetadata som vises for brukeren.",
      "sharedDevices": "Gå gjennom delte nettbrett, grupper, eskaleringsmål og forhåndsvisninger, fordi meldinger kan avsløre husstands- og sikkerhetsinformasjon.",
      "pin": "PIN-koder valideres bare gjennom sikre alarm- eller hendelsesflyter og hører aldri hjemme i maler, forhåndsvisninger, historikk eller diagnostikk."
    },
    "readOnly": "Denne veiledningen er skrivebeskyttet. Å åpne den lagrer ikke innstillinger, forkaster ikke utkast og sender ikke varsler.",
    "metadataUnavailable": "Det aktive varslingsregisteret kunne ikke lastes. Oppsettsveiledningen er fortsatt tilgjengelig, men tekniske lister kan være ufullstendige.",
    "introduction": "Sett opp, test og feilsøk RUBISE-varsler fra ruting til mottak på enheten. Denne veiledningen følger den gjeldende varslingsmotoren.",
    "copied": "Kopiert"
  },
  "credentialManager": {
    "title": "Legitimasjonsbehandler",
    "tabs": {
      "credentials": "Legitimasjon",
      "help": "Hjelp",
      "readers": "Lesere"
    },
    "actions": {
      "activity": "Aktivitet",
      "test": "Test",
      "add": "Legg til legitimasjon",
      "close": "Lukk",
      "next": "Neste",
      "previous": "Forrige",
      "removeSource": "Fjern kilde",
      "applyFilters": "Bruk filtre",
      "removeOverride": "Fjern overstyring",
      "enroll": "Registrer legitimasjon",
      "forgetReader": "Glem utdatert leser",
      "configureBehavior": "Konfigurer leseratferd",
      "configureSource": "Konfigurer eller fjern kilde",
      "addOverride": "Legg til overstyring",
      "runSafeTest": "Kjør sikker test",
      "cleanupNow": "Rydd opp nå",
      "deleteFiltered": "Slett filtrerte",
      "clearAll": "Tøm alle",
      "enableReader": "Aktiver leser",
      "disableReader": "Deaktiver leser",
      "restoreReader": "Gjenopprett leser",
      "configureDefault": "Konfigurer standard",
      "addTag": "Legg til brikke eller fingeravtrykk"
    },
    "labels": {
      "active": "Aktiv",
      "signed_out": "Avlogget",
      "disabled": "Deaktivert",
      "removed": "Fjernet",
      "unavailable": "Utilgjengelig",
      "event": "Hendelse",
      "result": "Resultat",
      "allUsers": "Alle brukere",
      "allCredentials": "All legitimasjon",
      "allReaders": "Alle lesere",
      "chooseCredential": "Velg legitimasjon",
      "chooseReader": "Velg leser",
      "unknownReader": "Ukjent leser",
      "reader": "Leser",
      "replaced": "Erstattet",
      "unknownUser": "Ukjent bruker",
      "securityCapability": "Sikkerhetsfunksjon",
      "additionalVerification": "Ekstra verifisering",
      "orphaned": "Foreldreløs",
      "credential": "Legitimasjon",
      "review": "Gjennomgå",
      "user": "Bruker",
      "label": "Etikett"
    },
    "behavior": {
      "identifyOnly": "Bare identifiser",
      "directAction": "Direktehandling",
      "singleAction": "Enkelthandling",
      "inheritReader": "Arv fra leser",
      "credentialOnly": "Bare legitimasjon",
      "credentialThenPin": "Legitimasjon, deretter PIN",
      "stateAware": "Tilstandsbevisst aktivering / deaktivering",
      "authorizeNextAction": "Autentisering"
    },
    "readers": {
      "overrides": "Overstyringer for legitimasjon og leser",
      "sources": {
        "homeAssistant": "Home Assistant-brikker",
        "esphome": "ESPHome-lesere",
        "mqtt": "MQTT-lesere",
        "rfBridge": "RF Bridge-lesere",
        "external": "Eksterne lesere",
        "companion": "Home Assistant- / Companion-lesere"
      },
      "safeFallback": "Trygg systemreserve",
      "inactiveGroup": "Utilgjengelige, fjernede og foreldreløse",
      "safeFallbackHelp": "Brukes bare når verken en overstyring for legitimasjon og leser eller leserens standard velger en atferd.",
      "overridesHelp": "Bruk disse bare når én legitimasjon skal oppføre seg annerledes på én leser. Parvise overstyringer vinner over legitimasjonens standard; foreldreløse overstyringer forblir synlige, men kan ikke gi myndighet.",
      "retiredHelp": "Denne leseren beholdes for revisjon og for synlighet av foreldreløse policyer. Den kan ikke identifisere, autorisere, registrere eller utføre handlinger.",
      "pairHelp": "Dette unntaket gjelder bare legitimasjonen og leseren som er nevnt ovenfor. Fjern det for å gå tilbake til legitimasjonens standard.",
      "openEsphomeManager": "Åpne ESPHome-behandler",
      "labels": {
        "growStatus": "Grow-modul",
        "desiredMethod": "Ønsket metode",
        "expectedFirmware": "Forventet firmware",
        "observedFirmware": "Observert firmware"
      },
      "readiness": {
        "ready": "Klar for registrering",
        "notReady": "Ikke klar for registrering"
      },
      "chooseExactBinding": "Velg en nøyaktig leserkobling",
      "availableUnlinked": "Tilgjengelige / ikke-koblede ESPHome-lesere",
      "physicalManagedByEsphome": "Fysisk leser administrert av ESPHome-behandler",
      "exactBindingRequired": "Velg en gjeldende leserkobling med bekreftet leseridentitet før du starter registrering av fingeravtrykk.",
      "availableUnlinkedHelp": "Gå gjennom administrerte ESPHome-lesere som ikke er koblet til en gjeldende leserkobling, trenger reparasjon av livssyklus eller er offline.",
      "physicalManagedByEsphomeHelp": "Firmware, modulsikkerhet, gjenoppretting, utskifting og maskinvarediagnostikk styres i ESPHome-behandler. Legitimasjonsbehandler administrerer bare logiske koblinger og registrering.",
      "templatePolicy": "Eksisterende maler",
      "chooseAdoptUser": "Velg brukeren som eier dette fingeravtrykket",
      "templatePolicyAdoptConfirm": "Ta over samsvarende mal",
      "templatePolicyFresh": "Registrer i neste tomme spor",
      "templatePolicyErase": "Slett malene og registrer på nytt",
      "templatePolicyAdopt": "Behold og ta over eksisterende maler (direkte treff)",
      "templatePolicyAdoptMatched": "Samsvarende spor {{slot}}. Velg brukeren og etiketten. Sporsnummeret alene tildeler ikke eierskap.",
      "templatePolicyHelp": "Ta over et direkte treff først etter at det samsvarende sporet er vist; sporsnummer tildeler aldri eierskap. Sletting fjerner alle maler på modulen, også fingeravtrykk som allerede er tildelt brukere.",
      "templateInventory": "Fysisk modulinventar: {{occupied}} av {{capacity}} spor er opptatt.",
      "policySummary": "Atferd: {{behavior}} · Verifisering: {{verification}} · Maks myndighet: {{capability}}"
    },
    "test": {
      "ready": "Klar",
      "needsAttention": "Krever oppmerksomhet",
      "testing": "Tester…",
      "title": "Test brikker og fingeravtrykk",
      "help": "Denne testen avgjør beredskap for gjenkjenning og gjeldende policy. Den registrerer aldri legitimasjon og betjener aldri alarmen.",
      "scanHelp": "Skann en brikke eller finger for å se om den blir gjenkjent. Under testen viser skanninger på denne leseren bare et resultat her. De styrer ikke alarmen. Andre lesere virker som vanlig.",
      "start": "Start testen",
      "stop": "Stopp testen",
      "waiting": "Venter på en skanning. Tid igjen: {{time}}",
      "ended": "Testen er avsluttet.",
      "endedArmed": "Testen ble avsluttet fordi alarmen ikke lenger er deaktivert. Skanninger virker som vanlig igjen.",
      "withoutScan": "Kontroller uten skanning",
      "recognized": "Gjenkjent",
      "notRecognized": "Ikke gjenkjent",
      "refused": "Gjenkjent, men avvist",
      "outcome": "Ved normal bruk: {{result}}",
      "failed": "Skannetesten kunne ikke startes eller oppdateres.",
      "reasons": {
        "credentialDisabled": "Denne legitimasjonen er slått av.",
        "userDisabled": "Kontoen til denne personen er slått av.",
        "access": "Tilgangen til denne personen gjelder ikke akkurat nå.",
        "credentialKind": "Denne leseren godtar ikke denne typen legitimasjon.",
        "role": "Rollen til denne personen er ikke tillatt på denne leseren.",
        "credentialReader": "Denne legitimasjonen er ikke tillatt på denne leseren.",
        "reader": "Denne leseren er slått av eller ikke pålitelig nok.",
        "action": "Denne handlingen er ikke tillatt eller ikke satt opp.",
        "tagContent": "Innholdet på brikken er endret eller kan ikke kontrolleres.",
        "fingerprintModule": "Fingeravtrykkmodulen kunne ikke bekrefte denne skanningen.",
        "tagReader": "Denne brikken er ikke satt opp for denne leseren.",
        "tagLimits": "Brikken kan ikke brukes nå. Sjekk dagene, tidene og siste dag under Oppskrifter."
      }
    },
    "help": {
      "policy": "Policy",
      "troubleshooting": "Feilsøking",
      "present": "Vis",
      "security": "Sikkerhet",
      "ownership": "Eierskap",
      "flow": "Slik fungerer det",
      "applyPolicy": "Bruk policy",
      "flowTitle": "Legitimasjonsflyt",
      "topics": "Hjelpeemner for Legitimasjonsbehandler",
      "presentHelp": "En leser rapporterer et legitimasjonsalias.",
      "verifyHelp": "RUBISE finner brukeren og kontrollerer tilgangen.",
      "applyPolicyHelp": "Overstyring, leserens standard, deretter trygg reserve.",
      "troubleshootingHelp": "Bruk Test for å bekrefte gjenkjenning og gjeldende policy uten å aktivere eller deaktivere. Konfigurer ESPHome- og MQTT-transport fra panelene som eier dem. Fjernede lesere forblir synlige for revisjon til de uttrykkelig glemmes.",
      "verify": "Verifiser"
    },
    "activity": {
      "loading": "Laster…",
      "title": "Legitimasjonsaktivitet",
      "records": "{{count}} poster · side {{page}} av {{pages}}",
      "records_one": "{{count}} post · side {{page}} av {{pages}}",
      "cleanupHelp": "Oppryddingshandlinger krever en administrator-PIN og autorisasjon for Konfigurasjonslås. Slett filtrerte krever minst ett aktivt filter.",
      "entry": "Legitimasjonsaktivitet",
      "actions": {
        "credential_authenticated": "Legitimasjon godtatt",
        "credential_denied": "Legitimasjon avvist",
        "credential_identity_denied": "Legitimasjon avvist",
        "credential_identity_seen": "Legitimasjon gjenkjent",
        "credential_identity_missing": "Ukjent legitimasjon",
        "credential_identity_unknown_reader": "Skanning fra en ukjent leser",
        "credential_identity_created": "Legitimasjon opprettet",
        "credential_identity_deleted": "Legitimasjon slettet",
        "credential_alias_added": "Alias lagt til",
        "credential_alias_deleted": "Alias slettet",
        "credential_alias_revoked": "Alias tilbakekalt",
        "credential_removed": "Legitimasjon fjernet",
        "credential_authorization_defaults_changed": "Autorisasjonsstandarder endret",
        "credential_enrollment_started": "Registrering startet",
        "credential_enrollment_scan_captured": "Registreringsskanning fanget opp",
        "credential_enrollment_verified": "Registrering verifisert",
        "credential_enrollment_completed": "Registrering fullført",
        "credential_enrollment_cancelled": "Registrering avbrutt",
        "credential_enrollment_failed": "Registrering mislyktes",
        "credential_enrollment_confirmation_failed": "Bekreftelse av registrering mislyktes",
        "credential_enrollment_duplicate": "Legitimasjon er allerede registrert",
        "credential_enrollment_mismatch": "Registreringsskanningene samsvarte ikke",
        "credential_enrollment_wrong_device": "Skanning fra feil leser",
        "credential_enrollment_inventory_rejected": "Leserinventar avvist",
        "credential_enrollment_event_ignored": "Registreringshendelse ignorert",
        "credential_enrollment_changed": "Registrering endret",
        "credential_enrollment_update": "Registrering oppdatert",
        "credential_session_started": "Autorisasjon startet",
        "credential_session_consumed": "Autorisasjon brukt",
        "credential_session_denied": "Autorisasjon avvist",
        "credential_session_expired": "Autorisasjon utløpt",
        "credential_session_invalidated": "Autorisasjon avbrutt",
        "credential_session_absent": "Ingen aktiv autorisasjon",
        "credential_issuance_prepared": "Utstedelse av legitimasjon forberedt",
        "credential_issuance_cancelled": "Utstedelse av legitimasjon avbrutt",
        "credential_issued": "Legitimasjon utstedt",
        "fingerprint_backend_mapping_removed": "Fingeravtrykktilordning fjernet",
        "fingerprint_delete_requested": "Sletting av fingeravtrykk forespurt",
        "credential_scan_test_started": "Skannetest startet",
        "credential_scan_test_ended": "Skannetest avsluttet",
        "tag_run": "Brikke brukt"
      },
      "results": {
        "success": "Vellykket",
        "failure": "Mislyktes",
        "denied": "Avvist",
        "accepted": "Godtatt",
        "failed": "Mislyktes",
        "info": "Info",
        "pending": "Venter",
        "cancelled": "Avbrutt"
      }
    },
    "add": {
      "failed": "Legitimasjonen kunne ikke opprettes.",
      "help": "Opprett den logiske legitimasjonen først. Den forblir inaktiv til du registrerer eller kobler et leseralias."
    },
    "discovery": {
      "notAdded": "Ikke lagt til",
      "added": "Lagt til",
      "add": "Legg til deaktivert",
      "deviceId": "Home Assistant-enhets-ID",
      "title": "Finn lesere",
      "scanning": "Finner lesere…",
      "scan": "Finn sannsynlige lesere",
      "showAll": "Vis alle HA-enheter",
      "unknownIntegration": "Ukjent integrasjon",
      "manual": "Avansert: legg til via Home Assistant-enhets-ID",
      "help": "Finn Home Assistant-enheter som sender tag_scanned-hendelser og administrerte ESPHome-lesere. Nye lesere starter deaktivert og med Bare identifiser. En Home Assistant-leser kan også læres trygt når den første skanningen kommer inn.",
      "working": "Jobber…",
      "actions": {
        "enable": "Aktiver leser",
        "restore": "Gjenopprett leser",
        "open": "Åpne leser",
        "diagnose": "Diagnostiser leser",
        "add_to_reader_bindings": "Legg til i leserkoblinger",
        "forget_and_add": "Glem undertrykkelse og legg til",
        "retire_and_add": "Pensjoner utdatert kobling og legg til"
      },
      "states": {
        "not_registered": "Ikke registrert",
        "active_current": "Gjeldende kobling",
        "offline": "Leseren er offline",
        "stale_incarnation": "Utdatert leserinkarnasjon",
        "suppressed": "Ny oppdagelse er undertrykt",
        "disabled_current": "Gjeldende kobling er deaktivert",
        "excluded_current": "Gjeldende kobling er utelatt"
      },
      "actionFailed": "Handlingen for leserens livssyklus kunne ikke fullføres.",
      "noEsphomeReaders": "Ingen tilgjengelige eller ikke-koblede ESPHome-legitimasjonslesere ble funnet."
    },
    "scope": {
      "manualCompatibility": "Avansert: eldre eller eksterne kontroll-ID-er",
      "selectedHelp": "Bare de avmerkede kontrollene i RUBISE eller Home Assistant kan bruke godkjenningen.",
      "anyHelp": "Enhver støttet interaktiv alarmkontroll i RUBISE eller Home Assistant kan bruke den. Bakgrunnsautomatiseringer og administrative operasjoner er fortsatt utelatt.",
      "linkedHelp": "Bare kontroller som er fysisk eller logisk koblet til denne leseren, kan bruke godkjenningen. En dedikert administrert leser kobles til RUBISE sine innebygde interaktive alarmkontroller; et administrert alarmpanel kobles til seg selv. For andre ikke-koblede lesere, bruk Valgte kontroller."
    },
    "policy": {
      "inheritHelp": "Bruk neste konfigurerte policy i prioritetskjeden.",
      "identifyHelp": "Registrer hvem som viste legitimasjonen, men ikke godkjenn eller betjen alarmen.",
      "authenticateHelp": "Opprett en kort engangsgodkjenning for den neste kvalifiserte interaktive alarmhandlingen.",
      "directHelp": "Be umiddelbart om den konfigurerte alarmhandlingen etter at alle tilgangs- og leserkontroller er bestått."
    },
    "defaults": {
      "title": "Standarder for legitimasjon",
      "help": "Velg hva hver legitimasjon vanligvis gjør på alle kompatible lesere. En spesifikk overstyring for legitimasjon og leser vinner fortsatt."
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "Denne firmwaren bruker en beskyttet arbeidsflyt for ny flashing. Åpne den tilknyttede ESPHome Builder-definisjonen, fullfør det angitte flash-trinnet, og kom deretter tilbake hit etter at leseren har koblet til igjen.",
      "shortStates": {
        "offline": "Offline",
        "action_registration_pending": "Handlinger venter",
        "component_failed": "Komponent mislyktes",
        "firmware_manifest_unavailable": "Manifest mangler",
        "firmware_mismatch": "Firmware samsvarer ikke",
        "native_stage2_required": "Trinn 2 kreves",
        "native_stage2_ready": "Innebygd beskyttet",
        "protected_verified": "Beskyttet",
        "unprotected": "Ubeskyttet",
        "provisioning_required": "Oppsett kreves",
        "recovery_required": "Gjenoppretting kreves",
        "inventory_mismatch": "Inventaravvik",
        "replacement_suspected": "Utskifting mistenkt",
        "provisioning": "Klargjør",
        "verification_unavailable": "Verifisering utilgjengelig",
        "disabling": "Deaktiverer",
        "revision_stale": "Prøv Gjenopprett igjen",
        "preview_required": "Åpne Gjenopprett på nytt",
        "service_rejected": "Handling avvist"
      },
      "actions": {
        "recover": "Gjenopprett",
        "provision": "Sett opp leser",
        "replace": "Bytt modul",
        "disable": "Deaktiver beskyttelse",
        "verify": "Verifiser nå",
        "refreshStatus": "Oppdater firmwarestatus",
        "setup_new": "Sett opp denne modulen",
        "verifyCredentials": "Verifiser legitimasjon",
        "restore_credentials": "Gjenopprett legitimasjon",
        "enterCredentials": "Skriv inn modulens autorisasjonslegitimasjon",
        "useFactoryProfile": "Bruk standard fabrikkprofil for Grow",
        "recoverExisting": "Gjenopprett eksisterende modul",
        "reconnectExisting": "Koble til eksisterende modul på nytt",
        "delete_slot": "Slett spor",
        "manageSlots": "Administrer lagrede spor",
        "reviewSlots": "Gå gjennom lagrede fingeravtrykk",
        "setup_with_templates": "Sett opp og gå gjennom maler",
        "reconnect_existing": "Koble til registrert modul på nytt"
      },
      "working": "Jobber…",
      "dialogTitles": {
        "replace": "Bytt fingeravtrykkmodul",
        "recover": "Sett opp eller reparer fingeravtrykkleser",
        "disable": "Deaktiver fingeravtrykkbeskyttelse",
        "provision": "Sikre fingeravtrykkmodul",
        "verify": "Verifiser fingeravtrykkmodul",
        "setup_new": "Beskytt og sett opp modul",
        "restore_credentials": "Gjenopprett verifisert modullegitimasjon",
        "restore_credentials_input": "Skriv inn modulens autorisasjonslegitimasjon",
        "slots": "Lagrede fingeravtrykkspor",
        "delete_slot": "Slett lagret fingeravtrykkspor",
        "setup_with_templates": "Sett opp og gå gjennom lagrede fingeravtrykk",
        "reconnect_existing": "Koble til registrert fingeravtrykkmodul på nytt"
      },
      "title": "Beskyttelse av fingeravtrykkmodulen",
      "failure": "Beskyttelseskontrollen mislyktes: {{reason}}",
      "states": {
        "offline": "Fingeravtrykkleseren er offline.",
        "action_registration_pending": "Leseren er online, men nødvendige Home Assistant-handlinger registreres fortsatt. Vent litt, og oppdater deretter firmwarestatusen.",
        "component_failed": "Fingeravtrykkmodulen svarte ikke over UART. Koble ESP32 TX til modulens RX og ESP32 RX til modulens TX, med felles jord og 57 600 baud. UART-signalene bruker 3,3 V-logikk, men det er ikke nødvendigvis modulens forsyningsspenning: koble modulens V+ til spenningen databladet krever (vanligvis 5 V for optiske Grow-moduler med 300 spor). Ikke koble TX til TX.",
        "firmware_manifest_unavailable": "Leseren har ikke publisert et kompatibelt firmwaremanifest.",
        "firmware_mismatch": "Den aktive firmwaren samsvarer ikke med den konfigurerte sikkerhetsmetoden for fingeravtrykk.",
        "native_stage2_required": "Innebygd beskyttelse trinn 1 er installert. Flash trinn 2 før registrering eller autentisering.",
        "native_stage2_ready": "Innebygd beskyttelse med to flash-trinn, trinn 2, er aktiv.",
        "protected_verified": "Denne leseren er koblet til sin verifiserte fysiske fingeravtrykkmodul.",
        "provisioning": "Modulsikkerheten klargjøres. Fingeravtrykkautorisasjon forblir blokkert.",
        "unprotected": "Modulkoblingen er deaktivert. En annen modul med samsvarende opptatte spor kan bli godtatt.",
        "replacement_suspected": "Den tilkoblede modulen beviste ikke den forventede identiteten. Fingeravtrykkautorisasjon er satt i karantene.",
        "recovery_required": "Den lokale beskyttelseshemmeligheten er utilgjengelig, eller en avbrutt operasjon trenger gjenoppretting av administrator. Grow-moduler kan ikke tilbakestilles via programvare uten et gyldig gjeldende passord; bruk dokumentert gjenoppretting fra leverandøren eller bytt modulen hvis ingen kandidat i hvelvet autentiserer.",
        "inventory_mismatch": "Modulens sporinventar endret seg uventet. Se gjennom modulen før du gjenoppretter fingeravtrykktilgang.",
        "provisioning_required": "Beskyttelsen er aktivert, men den fysiske modulen må sikres før fingeravtrykk kan godkjenne handlinger.",
        "verification_unavailable": "Den siste modulverifiseringen kunne ikke fullføres. Bruk Gjenopprett før du bruker fingeravtrykk.",
        "disabling": "Modulen tilbakestilles til fabrikkens sikkerhetsverdier. Fingeravtrykkautorisasjon forblir blokkert til endringen er varig lagret.",
        "esphome_entry_unavailable": "Leserens ESPHome-integrasjonsoppføring er ikke lastet. Last den inn på nytt og kontroller at noden kobler til igjen.",
        "firmware_update_required": "Den installerte firmwaren kan ikke svare på en forespørsel om fingeravtrykkstatus på forespørsel. Flash den på nytt med en gjeldende RUBISE-definisjon.",
        "firmware_response_timeout": "RUBISE ba om et nytt firmwaremanifest, men leseren svarte ikke i tide. Kontroller HA-handlingstillatelsen, tilkoblingen og den genererte statushandlingen.",
        "ha_actions_disabled": "Home Assistant blokkerer handlinger som sendes av denne ESPHome-enheten. Åpne Innstillinger > Enheter og tjenester > ESPHome, åpne konfigurasjonen til denne enheten, og aktiver ‘Allow the device to perform Home Assistant actions’.",
        "ha_actions_unknown": "RUBISE kunne ikke verifisere tillatelsen for Home Assistant-handlinger for denne ESPHome-enheten. Kontroller at ESPHome-integrasjonsoppføringen fortsatt eier den administrerte enheten, er lastet og tillater Home Assistant-handlinger.",
        "unknown": "Fingeravtrykkberedskapen er ikke bekreftet. Oppdater eller diagnostiser leseren i ESPHome-behandler.",
        "preview_required": "Denne bekreftelsen er utløpt eller samsvarer ikke lenger med leseren. Start handlingen på nytt fra det gjeldende lesekortet.",
        "service_rejected": "Home Assistant avviste payloaden for fingeravtrykkhandlingen. Last RUBISE inn på nytt og prøv Gjenopprett igjen. Hvis det vedvarer, flash leserens YAML på nytt.",
        "revision_stale": "Leserkonfigurasjonen ble endret etter at denne bekreftelsen åpnet. Se gjennom gjeldende status og start handlingen på nytt.",
        "verification_required": "Firmwaren er tilkoblet, men modulens legitimasjon i hvelvet er ikke autentisert i denne oppstartsøkten. Bruk Gjenopprett."
      },
      "freshEnrollmentRequired": "Hvert fingeravtrykk må registreres på nytt på den nye modulen. Eksisterende sporsnummer er ikke pålitelige.",
      "previews": {
        "replace": "RUBISE oppretter en ny generasjon av modulkoblingen. All tidligere fingeravtrykklegitimasjon settes på pause og krever ny registrering.",
        "verify": "RUBISE autentiserer den gjeldende modulen og sammenligner kapasiteten, sikkerhetsnivået og hele sporinventaret med den beskyttede posten.",
        "recover": "RUBISE prøver først den gjeldende hemmeligheten, lagrede delvise trinnpar og lokale gjenopprettingsoppføringer som ikke er i karantene og som ble igjen etter avbrutte operasjoner. Disse kontrollene er skrivebeskyttede; modulens NVM endres først etter at en av dem autentiserer. Fingeravtrykk forblir blokkert til sluttverifiseringen er vellykket.",
        "provision": "RUBISE bevarer eksisterende maler som fysisk finnes, setter et privat modulpassord og en privat adresse, verifiserer sporinventaret og kobler legitimasjon til denne modulen.",
        "disable": "RUBISE autentiserer den gjeldende modulen, tilbakestiller passordet og adressen til fabrikkstandard, og tillater deretter eldre samsvar som bare bruker spor. Dette reduserer beskyttelsen mot utskifting.",
        "restore_credentials_input": "Skriv inn et kjent gjeldende passord og en kjent adresse. RUBISE utfører skrivebeskyttet autentisering og inventarverifisering før det tilbyr å lagre noe.",
        "setup_new": "Denne tomme modulen autentiserte med en kjent fabrikkprofil. Bekreft før RUBISE oppretter en ny koblingsgenerasjon og installerer tilfeldig beskyttelseslegitimasjon.",
        "restore_credentials": "Den innsendte autorisasjonstuppelen autentiserte i gjeldende oppstartsøkt. Bekreft det sladdede resultatet før du gjenoppretter oppføringen i det krypterte hvelvet eller beskytter en tom modul.",
        "delete_slot": "Se gjennom denne fysiske malen uten kobling før du sletter den. Koblet legitimasjon må fjernes i Legitimasjonsbehandler.",
        "slots": "RUBISE autentiserer den beskyttede modulen og leser hele sporinventaret. Dette endrer ikke modulen.",
        "setup_with_templates": "Denne modulen som ses for første gang autentiserte med en kjent fabrikkprofil og inneholder lagrede fingeravtrykk. RUBISE beskytter den uten å slette malene, og åpner deretter gjennomgangen av lagrede fingeravtrykk.",
        "reconnect_existing": "Inventaret til den fabrikkautentiserte modulen samsvarer nøyaktig med denne registrerte leseren. RUBISE gjenoppretter den eksisterende beskyttede tuppelen og bevarer koblingen, generasjonen og legitimasjonstildelingene."
      },
      "refreshingStatus": "Oppdaterer firmwarestatus…",
      "statusReady": "Firmwaren til fingeravtrykkleseren og Grow-modulen er klar for registrering.",
      "credentials": {
        "address": "Gjeldende moduladresse",
        "password": "Gjeldende modulpassord",
        "addressHelp": "Nøyaktig åtte heksadesimale sifre. Standard fabrikkadresse: FFFFFFFF.",
        "passwordHelp": "Nøyaktig åtte heksadesimale sifre. Det verifiseres én gang og sendes aldri tilbake til nettleseren."
      },
      "appearsFactoryDefault": "Ser ut til å være i fabrikkstandard",
      "inventoryCount": "Antall verifiserte maler: {{count}}",
      "inventoryCount_one": "Antall verifiserte maler: {{count}}",
      "detection": {
        "unsupported": "Denne firmwaren kan ikke utføre beskyttet modulopsett.",
        "factory_empty": "Ser ut til å være i fabrikkstandard og tom. Klar for beskyttet oppsett.",
        "unreachable": "Modulen svarte ikke på de avgrensede skrivebeskyttede deteksjonsprøvene.",
        "known_protected": "Den eksisterende autorisasjonstuppelen i hvelvet autentiserer denne modulen.",
        "ambiguous": "Modulen svarte inkonsekvent. Undersøk diagnostikken før du endrer sikkerheten.",
        "credentials_required": "Modulen kommuniserer, men ingen av RUBISE sine kjente autorisasjonstuppeler autentiserer den.",
        "factory_with_templates": "Fabrikklegitimasjon autentiserer, men det finnes maler. Oppsettet er blokkert i påvente av gjennomgang av utskifting eller overtakelse.",
        "known_recoverable": "En lagret autorisasjonstuppel for den samme modulkoblingen autentiserer den. Gjenoppretting bevarer malene, sporene, generasjonen og legitimasjonskoblingene."
      },
      "credentialResults": {
        "restore_known_binding": "Legitimasjonen samsvarer med leserens pålitelige modulkobling.",
        "setup_empty": "Legitimasjonen autentiserer en tom modul. RUBISE erstatter den med ny beskyttet legitimasjon.",
        "inventory_review_required": "Legitimasjonen autentiserer, men inventaret kan ikke arve denne koblingen. Bruk utskifting eller gjennomgang av overtakelse."
      },
      "credentialsAcknowledgement": "Lagre denne legitimasjonen først etter at direkte autentisering og inventarverifisering er vellykket.",
      "credentialsRestored": "Autorisasjonslegitimasjonen til modulen ble verifisert og gjenopprettet. Oppdater beredskapen før registrering.",
      "setupAcknowledgement": "Jeg forstår at modulen blir låst til denne RUBISE-installasjonen til beskyttelsen er deaktivert online.",
      "freshEnrollmentAcknowledgement": "Jeg forstår at tidligere fingeravtrykkoblinger settes på pause og at hvert fingeravtrykk må registreres på nytt.",
      "setupWarnings": "Grow-maskinvaren kan ikke bevise at den er ekte ny. RUBISE endrer permanent passordet og adressen til denne modulen, og den nye legitimasjonen finnes bare i det krypterte lokale hvelvet. Standard- eller fabrikkonfigurasjoner kan ikke bruke den mens beskyttelsen er aktivert. Deaktiver beskyttelsen mens modulen er online før du flytter den til en annen kontroller. Hvis du mister både hvelvet og modulens legitimasjon, kan det kreve gjenoppretting fra leverandøren eller utskifting av modulen. Oppsettet registrerer eller sletter ikke fingeravtrykkmaler.",
      "slots": {
        "delete": "Slett",
        "slot": "Spor {{slot}}",
        "empty": "{{count}} tomme spor",
        "empty_one": "{{count}} tomt spor",
        "identifyAssign": "Identifiser og tildel",
        "bindingSummary": "{{bound}} koblet · {{unbound}} ikke koblet",
        "unbound": "Fysisk mal uten kobling",
        "summary": "{{occupied}} av {{capacity}} spor er opptatt",
        "none": "Modulen har ingen lagrede fingeravtrykkmaler.",
        "bound": "Koblet til {{name}}. Fjern det i Legitimasjonsbehandler.",
        "deleted": "Det lagrede fingeravtrykksporet ble slettet, og det verifiserte inventaret ble oppdatert.",
        "deleteWarning": "Slette fingeravtrykkmalen som er lagret i fysisk spor {{slot}}? Dette kan ikke angres."
      },
      "uiStates": {
        "ready": "Klar",
        "checking": "Kontrollerer modul",
        "reviewTemplates": "Gå gjennom lagrede fingeravtrykk",
        "reconnecting": "Kobler til på nytt automatisk",
        "replacementRequired": "Gjennomgang av utskifting kreves",
        "reconnectRequired": "Bekreftelse av ny tilkobling kreves"
      },
      "reconciliation": {
        "ready": "Modulen ble verifisert automatisk.",
        "recovered": "Avbrutt modulbeskyttelse ble gjenopprettet automatisk.",
        "factory_empty": "Denne modulen ser ut til å være i fabrikkstandard og er klar for oppsett.",
        "unreachable": "Modulen svarte ikke på de avgrensede autorisasjonskontrollene.",
        "ambiguous": "Modulen svarte, men tilstanden kunne ikke klassifiseres på en trygg måte.",
        "disable_completed": "Den avbrutte operasjonen for deaktivering av beskyttelse ble fullført automatisk.",
        "inventory_mismatch": "Inventaret av lagrede fingeravtrykk samsvarer ikke med denne registrerte modulen.",
        "credentials_required": "Modulen kommuniserer, men ingen kjent autorisasjonstuppel autentiserer.",
        "factory_with_templates": "Denne modulen ser ut til å være i fabrikkstandard og inneholder lagrede fingeravtrykk som må gjennomgås.",
        "factory_reconnect_required": "Den registrerte modulen bruker fabrikkautorisasjon og krever bekreftelse av ny tilkobling.",
        "known_protected": "Den registrerte RUBISE-autorisasjonstuppelen autentiserte.",
        "unsupported": "Den installerte firmwaren støtter ikke denne arbeidsflyten for avstemming.",
        "known_recoverable": "En lagret gjenopprettingslegitimasjon autentiserte. Bekreft gjenopprettingen før du bruker denne leseren."
      }
    },
    "companion": {
      "unassigned": "Ikke tildelt",
      "assignedUser": "Tildelt RUBISE-bruker",
      "chooseUser": "Velg en bruker",
      "status": {
        "ready": "Klar",
        "notReady": "Ikke klar"
      },
      "actions": {
        "disarm": "Deaktiver",
        "arm_home": "Aktiver hjemme",
        "arm_away": "Aktiver borte",
        "arm_night": "Aktiver natt",
        "arm_vacation": "Aktiver ferie",
        "arm_custom_bypass": "Aktiver tilpasset omgåelse"
      },
      "profiles": {
        "personal": "Personlig",
        "notification_only": "Bare varsler",
        "shared_alarm_interface": "Alarmpanel"
      },
      "capabilities": {
        "supported": "Støttet",
        "unsupported": "Ikke støttet",
        "unknown": "Funksjon ukjent"
      },
      "check": "Kontroller beredskap",
      "reason": "Beredskap: {{reason}}",
      "configure": "Konfigurer sikkerhet",
      "usageProfile": "Bruksprofil for enheten",
      "actionOverrides": "Overstyringer per handling",
      "dialogTitle": "Sikre handlinger — {{name}}",
      "policies": {
        "inherit": "Arv global policy",
        "secure_device": "Sikker enhetsgodkjenning",
        "secure_device_with_pin_fallback": "Sikker enhet, med PIN som reserve",
        "rubise_pin": "RUBISE-PIN"
      },
      "secureApproval": "Sikker enhetsgodkjenning",
      "title": "Personlige Companion-enheter",
      "pinFallback": "Tillat reserve med RUBISE-PIN",
      "defaultPolicy": "Standardpolicy for beskyttede handlinger",
      "ready": "Sikker enhetsgodkjenning er klar.",
      "userSummary": "{{count}} tildelte Companion-enheter",
      "userSummary_one": "{{count}} tildelt Companion-enhet",
      "saved": "Sikkerheten for Companion-enheten er lagret.",
      "notReady": "Sikker enhetsgodkjenning er ikke klar: {{reason}}.",
      "profileHelp": {
        "notification_only": "Mottar bare varsler og kan ikke godkjenne beskyttede handlinger.",
        "personal": "En enhet som kontrolleres av én tildelt bruker. Kvalifisert for sikker enhetsgodkjenning.",
        "shared_alarm_interface": "En delt alarmkontroll. Den kan motta varsler, men kan ikke opptre som én bruker for sikker godkjenning."
      },
      "empty": "Ingen Companion App-varslingsmål er registrert. Finn ett fra Enheter først.",
      "sosUnchanged": "Kvittering og avslutning av SOS beholder sine eksisterende policyer for RUBISE-PIN og pålitelige enheter; denne innstillingen utvider ikke SOS-myndigheten.",
      "securityWarning": "Tildel bare en personlig enhet som kontrolleres av denne brukeren. Delte alarmnettbrett og enheter som bare mottar varsler kan ikke godkjenne beskyttede handlinger.",
      "pinFallbackHelp": "Generer den eksisterende PIN-handlingen når sikker godkjenning ikke trygt kan tilbys. Et sikkerhetsavvik eller en gjentakelse faller aldri tilbake etter at knappen er trykket.",
      "secureApprovalHelp": "La denne personlige enheten godkjenne en kvalifisert varslingshandling etter enhetsautentisering. Godkjenningen er til engangsbruk, kortvarig og knyttet til denne enheten, brukeren, handlingen og hendelsen.",
      "description": "Tildel pålitelige Companion App-varslingsmål til RUBISE-brukere og velg hvordan beskyttede alarmhandlinger godkjennes. Legitimasjonsbehandler er sannhetskilden for dette sikkerhetsforholdet.",
      "unassign": "Fjern tildeling av enhet"
    },
    "errors": {
      "haReaderAddFailed": "Home Assistant-leseren kunne ikke legges til.",
      "defaultsSaveFailed": "Standardene for legitimasjon kunne ikke lagres.",
      "activityLoadFailed": "Legitimasjonsaktiviteten kunne ikke lastes.",
      "readerPolicySaveFailed": "Leserpolicyen for legitimasjon kunne ikke lagres.",
      "readerRestoreFailed": "Legitimasjonsleseren kunne ikke gjenopprettes.",
      "enrollmentFailed": "Registreringen av legitimasjon kunne ikke fullføres.",
      "bindingSaveFailed": "Leserkoblingen for legitimasjon kunne ikke lagres.",
      "haDiscoveryFailed": "Oppdagelsen av Home Assistant-lesere kunne ikke fullføres.",
      "esphomeDiscoveryFailed": "Oppdagelsen av ESPHome-lesere kunne ikke fullføres.",
      "policyTestFailed": "Testen av legitimasjonspolicyen kunne ikke fullføres.",
      "bindingRemoveFailed": "Leserkoblingen for legitimasjon kunne ikke fjernes.",
      "activityCleanupFailed": "Oppryddingen av legitimasjonsaktivitet kunne ikke fullføres.",
      "fingerprintPreviewFailed": "Forhåndsvisningen av fingeravtrykkbeskyttelse kunne ikke lastes.",
      "enrollmentStatusFailed": "Statusen for registrering av legitimasjon kunne ikke oppdateres.",
      "fingerprintOperationFailed": "Operasjonen for fingeravtrykkbeskyttelse kunne ikke fullføres.",
      "readerLifecycleFailed": "Livssyklusendringen for legitimasjonsleseren kunne ikke fullføres.",
      "alarm_not_disarmed": "Deaktiver alarmen før du starter en test.",
      "test_busy": "En annen test eller registrering pågår. Prøv igjen når den er ferdig."
    },
    "capability": {
      "untrusted": "Ikke pålitelig",
      "identity_only": "Bare identifiser",
      "authentication": "Autentisering",
      "direct_action": "Direktehandling"
    },
    "actionTags": {
      "title": "Brikker som kjører handlinger",
      "count_one": "{{count}} brikke",
      "count": "{{count}} brikker",
      "edit": "Rediger i Oppskrifter",
      "purpose": "Hva skal den brukes til?",
      "person": "Vise hvem noen er",
      "personHelp": "En brikke, et kort eller en finger som slår alarmen på og av som den personen.",
      "actions": "Kjøre handlinger",
      "actionsHelp": "Et klistremerke eller en kode som slår av lys, aktiverer nattmodus og mer. Du setter den opp under Oppskrifter.",
      "homeAssistantTitle": "Brikker i Home Assistant",
      "homeAssistantHelp": "RUBISE har ingen innstillinger for disse. Home Assistant bruker dem kanskje allerede i en automasjon.",
      "giveActions": "Gi den handlinger",
      "makePersonal": "Gjør den personlig",
      "open": "Vis denne brikken",
      "loadFailed": "Brikkene i Home Assistant kunne ikke lastes inn.",
      "labelFailed": "Etiketten kunne ikke åpnes."
    }
  },
  "mqttReliability": {
    "queueDepth": "Meldinger i kø",
    "overflow": "Forkastede meldinger",
    "expired": "Utløpte kommandoer",
    "duplicates": "Dupliserte kommandoer",
    "retainedState": "Lagret brokertilstand",
    "retainedPolicy": "Lagrede avlesninger fra broker",
    "ignore": "Ignorer lagrede avlesninger",
    "cleanup": "Ventende opprydding av topics",
    "state_only": "Vis bare lagret tilstand",
    "trigger": "La lagrede avlesninger utløse handlinger"
  },
  "cameras": {
    "previewOff": "Automatisk forhåndsvisning av",
    "genericMediaOnly": "Generic Camera publiserer video, ikke deteksjonshendelser. Kameratilstanden «idle» betyr ikke bevegelse eller en person. Legg til en leverandør- eller ONVIF-deteksjonskilde, eller velg en eksisterende HA-entitet nedenfor.",
    "availableDetectionSources": "Deteksjonskilder i Home Assistant",
    "chooseDetectionSource": "Velg en deteksjonskilde",
    "sameDevice": "Samme enhet",
    "sameDeviceSources": "ikke tilordnede kilder på denne HA-enheten",
    "noPublishedSources": "Home Assistant har ikke publisert noen deteksjonsentiteter. En kamerastrøm alene kan ikke gi persondeteksjon.",
    "catalogSafety": "Nye kilder starter bare som diagnostikk. Velg en nøyaktig personkilde og en alarmsone før du aktiverer bruk for alarm.",
    "refreshPartial": "Endringen kan ha blitt lagret, men kamerastatusen kunne ikke oppdateres. Oppdater siden før du prøver igjen.",
    "snapshotSourceFailed": "Home Assistant kunne ikke hente et stillbilde. Kontroller kameraets Still Image URL eller strømkilde i Home Assistant.",
    "snapshotNotSupported": "Dette kameraet har ingen fungerende kilde til øyeblikksbilder. Konfigurer en leverandør for stillbilder i Home Assistant eller bruk ONVIF-øyeblikksbilder.",
    "attention": "Krever oppmerksomhet",
    "available": "Tilgjengelig",
    "unavailable": "Utilgjengelig",
    "configure": "Konfigurer",
    "save": "Lagre",
    "close": "Lukk",
    "onvif": {
      "password": "Passord",
      "up": "Tilt opp",
      "zoom_in": "Zoom inn",
      "username": "Brukernavn",
      "left": "Panorer til venstre",
      "zoom_out": "Zoom ut",
      "right": "Panorer til høyre",
      "down": "Tilt ned",
      "port": "ONVIF-port",
      "add": "Legg til kamera",
      "topics": "hendelsestopics",
      "ptzAvailable": "PTZ tilgjengelig",
      "profiles": "medieprofiler",
      "test": "Test tilkobling",
      "select": "Bruk dette kameraet",
      "ptzUnavailable": "Ingen PTZ-funksjon",
      "probeReady": "Tilkoblingen er verifisert",
      "relink": "Koble ONVIF-kamera på nytt",
      "discover": "Finn lokale kameraer",
      "title": "Legg til direkte ONVIF-kamera",
      "host": "Lokal IP-adresse for kameraet",
      "name": "Visningsnavn (valgfritt)",
      "ptzControls": "Panorering, tilt og zoom for kameraet",
      "safeDefaults": "Hendelsestopics starter bare som diagnostikk. Velg en alarminngang eksplisitt etter registreringen.",
      "clockProblem": "Klokken på kameraet går feil eller kan ikke leses, så RUBISE ignorerer registreringene. Still inn dato og klokkeslett på kameraet, og kontroller deretter en live registrering.",
      "haTransportGuidance": "Åpne Innstillinger > Enheter og tjenester > ONVIF > Konfigurer i Home Assistant. For Tapo C200, prøv RTSP-transport UDP først; UDP multicast leverte også Person-hendelser i én test, mens TCP/HTTP ikke gjorde det. RTSP-transporten styrer videoen, så verifiser en direkte Person-hendelse for hvert kamera før bruk for alarm."
    },
    "enable": "Aktiver",
    "disable": "Deaktiver",
    "exclude": "Utelat",
    "restore": "Gjenopprett",
    "forget": "Glem",
    "reconcile": "Oppdater funksjoner",
    "lifecycle": {
      "managed": "Administrert",
      "disabled": "Deaktivert",
      "excluded": "Utelatt"
    },
    "zone": "Sone",
    "destination": {
      "diagnostics": "Bare diagnostikk",
      "ignore": "Ignorer",
      "alert_only": "Bare varsling",
      "alarm_sensor": "Alarmsensor"
    },
    "type": {
      "motion": "Bevegelse",
      "occupancy": "Tilstedeværelse",
      "sound": "Lyd",
      "tamper": "Sabotasje",
      "custom": "Egendefinert",
      "pet": "Kjæledyr",
      "person": "Person",
      "vehicle": "Kjøretøy",
      "package": "Pakke",
      "doorbell": "Dørklokke",
      "intrusion": "Innbrudd",
      "crying": "Babygråt",
      "glass_break": "Knust glass",
      "scene_change": "Scenendring",
      "line_crossing": "Linjekryssing",
      "health_problem": "Kameraproblem"
    },
    "title": "Kameraer",
    "stopTest": "Stopp test",
    "alertOnly": "Bare varsling",
    "working": "Jobber...",
    "openCamera": "Åpne kamera",
    "name": "Kameranavn",
    "destinationLabel": "Bruk i RUBISE",
    "add": "Administrer kamera",
    "takeSnapshot": "Ta øyeblikksbilde",
    "alarmSensors": "Kamerasensorer",
    "lastDetection": "Siste deteksjon",
    "detectionType": "Deteksjonstype",
    "managed": "Administrerte kameraer",
    "candidates": "Home Assistant-kameraer",
    "test": "Test deteksjoner",
    "group": {
      "home_assistant": "Home Assistant-kameraer",
      "onvif": "Direkte ONVIF-kameraer",
      "manual": "Generiske / manuelle kameraer",
      "unavailable": "Utilgjengelig / må repareres"
    },
    "discover": "Finn kameraer",
    "noMedia": "Ingen kameraentitet",
    "detectionSource": "Deteksjonsentitet",
    "snapshotLoading": "Laster øyeblikksbilde",
    "addManual": "Legg til kamerakilde",
    "sourceEventType": "Kildens hendelsestype",
    "onvifTopic": "ONVIF-hendelsestopic",
    "keepZone": "Behold gjeldende sone",
    "detections": "Deteksjonskanaler",
    "mapTopic": "Legg til som diagnostikk",
    "testObserved": "Observerte deteksjoner",
    "addDetection": "Legg til deteksjonskilde",
    "unknownTopics": "ONVIF-topics uten tilordning",
    "snapshotAlt": "Øyeblikksbilde fra kameraoppsett",
    "saved": "Kamerainnstillingene er lagret.",
    "identity": "Stabil kildeidentitet",
    "empty": "Ingen kameraer er administrert ennå.",
    "cameraEntity": "Home Assistant-kameraentitet (valgfritt)",
    "errors": {
      "onvif_ptz_busy": "En annen PTZ-bevegelse pågår.",
      "onvif_credentials_invalid": "Skriv inn brukernavn og passord for kameraet.",
      "onvif_endpoint_invalid": "Skriv inn en gyldig lokal ONVIF-vert og port.",
      "onvif_connect_timeout": "ONVIF-kameraet svarte ikke i tide.",
      "onvif_ptz_failed": "PTZ-kommandoen mislyktes. Deteksjonen er upåvirket.",
      "onvif_endpoint_already_managed": "Dette ONVIF-endepunktet administreres allerede av RUBISE.",
      "sensor_binding_conflict": "Denne entiteten er allerede koblet til en annen administrert sensor.",
      "camera_zone_required": "Velg en sone før du bruker denne deteksjonen for alarmen.",
      "camera_test_already_active": "En kameradeteksjonstest kjører allerede. Stopp den først.",
      "onvif_discovery_failed": "ONVIF-oppdagelsen mislyktes; skriv inn kameraets adresse manuelt.",
      "camera_detection_entity_missing": "Deteksjonsentiteten er for øyeblikket ikke tilgjengelig i Home Assistant.",
      "onvif_probe_busy": "For mange tilkoblingstester for kameraer kjører. Prøv igjen om litt.",
      "onvif_ptz_unsupported": "Denne kameraprofilen støtter ikke trygg kontinuerlig PTZ-bevegelse.",
      "camera_detection_source_conflict": "Denne deteksjonskilden er allerede tildelt en annen kamerakanal.",
      "camera_save_failed": "Kamerakonfigurasjonen kunne ikke lagres. Ingen endringer ble brukt.",
      "onvif_discovery_unavailable": "Lokal ONVIF-oppdagelse er utilgjengelig; skriv inn kameraets adresse manuelt.",
      "onvif_connect_failed": "Kunne ikke koble til ONVIF-kameraet. Kontroller adressen og påloggingsopplysningene.",
      "camera_event_type_required": "Skriv inn den nøyaktige hendelsestypen fra kilden før du bruker denne hendelsen til varsler eller alarmer.",
      "onvif_already_in_home_assistant": "Dette ONVIF-kameraet er allerede konfigurert i Home Assistant. Bruk HA-entitetene dets i stedet.",
      "onvif_dependency_unavailable": "Det valgfrie ONVIF-biblioteket kunne ikke installeres. Kameradeteksjoner i Home Assistant er upåvirket.",
      "onvif_ptz_stop_failed": "PTZ-stoppkommandoen mislyktes. Kontroller kameraets posisjon; tidsavbruddet på enheten bør stoppe bevegelsen."
    },
    "onvifItem": "ONVIF-hendelseselement (nøyaktig inndata, f.eks. ishuman)",
    "snapshotPrivacy": "Denne forhåndsvisningen av oppsettet lagres ikke av RUBISE.",
    "error": "Kameraoperasjonen kunne ikke fullføres.",
    "snapshotUnavailable": "Home Assistant tilbyr ingen proxy for øyeblikksbilder for dette kameraet.",
    "forgetConfirm": "Glemme dette kameraet og eventuelle lagrede direkte ONVIF-påloggingsopplysninger?",
    "snapshotFailed": "Forespørselen om øyeblikksbilde mislyktes; kameradeteksjonen er upåvirket.",
    "noDetections": "Ingen deteksjonskilder er konfigurert. Legg til en støttet Home Assistant-entitet.",
    "discoveryUnavailable": "Kameraoppdagelse er utilgjengelig. Administrerte kameradeteksjoner forblir aktive.",
    "intro": "Bruk kameradeteksjoner som alarmsensorer og varsler. Home Assistant håndterer direktevideo.",
    "manualMediaNote": "Kilder med bare video gir ingen deteksjoner. Koble en binær sensor eller hendelsesentitet for bruk til alarm.",
    "monitor": "Overvåk",
    "manage": "Administrer",
    "previous": "Forrige",
    "next": "Neste",
    "seconds": "sekunder",
    "off": "Av",
    "detectedAt": "Oppdaget",
    "capturedAt": "Tatt opp",
    "refreshPreview": "Oppdater stillbilde",
    "noPreview": "Ingen forhåndsvisning ennå",
    "captureFailed": "Opptaket mislyktes",
    "eventStills": "Stillbilder fra deteksjoner",
    "captureInterval": "Automatisk forhåndsvisning",
    "noEventStills": "Ingen stillbilder fra deteksjoner",
    "captureQueued": "Stillbildet er satt i kø.",
    "eventStillAlt": "Stillbilde fra kameradeteksjon",
    "captureOnDetection": "Ta et stillbilde ved denne deteksjonen",
    "actionsMore": "Flere handlinger",
    "overview": "Oversikt",
    "diagnostics": "Diagnostikk",
    "useForAlerts": "Sensorvarsler",
    "useForAlarm": "Utløs alarm",
    "observedLive": "Direkte aktivitet observert",
    "inferredType": "Typen er utledet fra navnet",
    "advertisedOnly": "Tilgjengelig, ikke observert ennå",
    "addOrRepairSource": "Legg til eller reparer en deteksjonskilde",
    "advancedSource": "Kildedetaljer og manuell tilordning",
    "neverObserved": "Ingen deteksjonsaktivitet er registrert ennå",
    "motionWarning": "Generell bevegelse kan utløses av insekter, kjæledyr eller kamerafølsomhet. Verifiser ekte hendelser før du bruker det for alarmen.",
    "access": "Mobiltilgang",
    "mobileControls": "Mobile kamerakontroller",
    "mobileAccess": "Hvem kan se dette kameraet",
    "mobileAccessModes": {
      "admin_only": "Bare administratorer",
      "all": "Alle mobilprofiler",
      "restricted": "Bare valgte brukere"
    },
    "mobileAccessAllow": "Tillatte brukere",
    "mobileAccessMode": "Visningspolicy",
    "mobileAccessDeny": "Utelatte brukere",
    "addCatalogDetection": "Legg til fra katalogen",
    "addManualDetection": "Legg til manuelt"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "Lagring {used}; gjenoppretting {recovery}; ledig {free}",
      "capacityForecast": "Journalvekst {daily}/dag; reservekapasitet {days} dager (ingen gjenvinning)",
      "capacityWarning": "Lagringen kan nå journalreserven innen 7 dager.",
      "pendingMutations": "Ventende {count}; estimert størrelse {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "Eksporten passer innenfor importgrensene.",
      "importWarning": "Eksporten er nær eller utenfor importgrensene, eller kompatibiliteten er ukjent.",
      "importNearLimit": "Eksporten passer, men er nær en størrelsesgrense for import.",
      "importIncompatible": "Eksporten oppfyller ikke de gjeldende importgrensene eller skjemaet.",
      "importUnknown": "Eksportkompatibiliteten er ukjent fordi HTTP-grensen ikke er tilgjengelig."
    }
  }
};
