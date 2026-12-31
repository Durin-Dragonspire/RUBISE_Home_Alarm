export default {
  "meta": {
    "id": "nl",
    "label": "Dutch",
    "nativeLabel": "Nederlands",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "Het paneel van RUBISE Home Alarm kon niet worden geladen."
    },
    "tabs": {
      "overview": "Overzicht",
      "users": "Gebruikers",
      "modes": "Modi",
      "zones": "Zones",
      "sensors": "Sensoren",
      "rfBridge": "RF Bridge",
      "devices": "Apparaten",
      "recipes": "Recepten",
      "esphomeManager": "ESPHome Manager",
      "notifications": "Meldingen",
      "sensorAlerts": "Sensormeldingen",
      "system": "Systeem",
      "mqttManager": "MQTT Manager",
      "help": {
        "overview": "Huidige alarmstatus en installatieoverzicht.",
        "users": "PIN-codes, rollen en toegangsmiddelen.",
        "modes": "Gedrag van de inschakelmodi.",
        "zones": "Sensorgroepen en gebieden.",
        "sensors": "Beheerde alarmsensoren.",
        "sensorAlerts": "Meldingsregels per sensor.",
        "notifications": "Meldingsapparaten, groepen en regels.",
        "recipes": "Door het alarm geactiveerde acties en schema's.",
        "devices": "Home Assistant-entiteiten zoeken.",
        "mqttManager": "MQTT-bridge en detectie.",
        "rfBridge": "Koppeling en diagnostiek van geïntegreerde RF-sensoren.",
        "esphomeManager": "ESPHome-apparaten en YAML-builder.",
        "system": "Algemene instellingen.",
        "alarmCard": "Pas de alarmkaart van het dashboard en de installatiehulp aan.",
        "sos": "Stille dwang, paniekbronnen en noodincidenten."
      },
      "alarmCard": "Alarmkaart",
      "sos": "SOS / dwang"
    },
    "common": {
      "actions": "Acties",
      "add": "Toevoegen",
      "adding": "Toevoegen...",
      "advancedMode": "Geavanceerde modus",
      "alarm": "Alarm",
      "all": "Alle",
      "apply": "Toepassen",
      "available": "beschikbaar",
      "bindings": "koppeling(en)",
      "cancel": "Annuleren",
      "close": "Sluiten",
      "change": "Wijzigen",
      "clear": "Wissen",
      "confirm": "Bevestigen",
      "conflict": "De instellingen zijn elders gewijzigd. Vernieuw en controleer voordat je opslaat.",
      "continue": "Doorgaan",
      "copy": "Kopiëren",
      "copied": "gekopieerd",
      "delete": "Verwijderen",
      "disable": "Uitschakelen",
      "diagnostics": "Diagnostiek",
      "disabled": "uitgeschakeld",
      "duplicate": "Dupliceren",
      "edit": "Bewerken",
      "enable": "Inschakelen",
      "enabled": "ingeschakeld",
      "error": "Fout",
      "export": "Exporteren",
      "import": "Importeren",
      "inactive": "Inactief",
      "active": "Actief",
      "id": "ID",
      "language": "Taal",
      "loading": "Laden",
      "managed": "Beheerd",
      "no": "Nee",
      "never": "nooit",
      "none": "Geen",
      "refresh": "Vernieuwen",
      "reload": "Opnieuw laden",
      "remove": "Verwijderen",
      "replace": "Vervangen",
      "retry": "Opnieuw proberen",
      "reset": "Resetten",
      "resetStats": "Statistieken resetten",
      "save": "Opslaan",
      "saved": "Opgeslagen",
      "saving": "Opslaan...",
      "search": "Zoeken",
      "settings": "Instellingen",
      "showAll": "Alles tonen ({{count}})",
      "showAll_one": "Alles tonen ({{count}})",
      "showLess": "Minder tonen",
      "unavailable": "niet beschikbaar",
      "unknown": "Onbekend",
      "unsaved": "Niet opgeslagen",
      "validate": "Valideren",
      "yes": "Ja",
      "states": {
        "disarmed": "Uitgeschakeld",
        "armed_home": "Ingeschakeld (thuis)",
        "armed_away": "Ingeschakeld (afwezig)",
        "armed_night": "Ingeschakeld (nacht)",
        "armed_vacation": "Ingeschakeld (vakantie)",
        "armed_custom_bypass": "Ingeschakeld (aangepaste bypass)",
        "arming_home": "Thuis schakelt in",
        "arming_away": "Afwezig schakelt in",
        "arming": "Schakelt in",
        "pending": "In afwachting",
        "triggered": "Geactiveerd",
        "sos_triggered": "SOS / dwang geactiveerd",
        "sos_cleared": "SOS / dwang beëindigd"
      },
      "print": "Afdrukken",
      "deleteConfirm": "{{name}} verwijderen?",
      "help": "Help",
      "enabledLabel": "Ingeschakeld",
      "disabledLabel": "Uitgeschakeld",
      "typeToConfirm": "Typ de zin om te bevestigen",
      "ok": "OK",
      "hide": "Verbergen"
    },
    "errors": {
      "unexpected": "Er is een onverwachte fout opgetreden",
      "loadConfig": "De configuratie kon niet worden geladen",
      "panelSectionFailed": "Paneelsectie kon niet worden geladen",
      "saveFailed": "Opslaan mislukt",
      "adminPinRequired": "PIN-code van beheerder vereist voor deze wijziging",
      "reloadFailed": "Opnieuw laden mislukt",
      "actionFailed": "Actie mislukt",
      "sectionFailedToLoad": "Paneelsectie kon niet worden geladen",
      "sectionFailedToRender": "Paneelsectie kon niet worden weergegeven",
      "configReloadFailed": "Configuratie opnieuw laden mislukt",
      "retry": "Opnieuw proberen",
      "reloadPanel": "Paneel opnieuw laden",
      "resumeRecovered": "Paneel hersteld na hervatten van de browser",
      "activeTabUnavailable": "De actieve sectie is niet meer beschikbaar",
      "adminPinTitle": "Bevestigen met PIN-code van beheerder",
      "admin_pin_required": "PIN-code van beheerder vereist voor deze wijziging",
      "transitionRecovered": {
        "title": "Alarmovergang hersteld",
        "message": "De vorige inschakelbewerking is niet voltooid en het alarm is teruggezet naar Uitgeschakeld."
      },
      "adminPinNotEntered": "Niet opgeslagen. Voor deze wijziging is een beheerderspincode nodig.",
      "adminPinWrong": "Niet opgeslagen. Die beheerderspincode is onjuist.",
      "door_side_unknown": "RUBISE heeft de deur niet duidelijk gehoord. Open of sluit de deur één keer en antwoord opnieuw.",
      "integrated_rf_bridge_disabled": "RF Bridge staat uit. Zet hem aan in de RF Bridge-instellingen.",
      "notifications_disabled": "Meldingen staan uit. Zet ze aan bij Meldingen.",
      "notification_device_disabled": "Dit apparaat ontvangt nog geen RUBISE-meldingen. Schakel het eerst in.",
      "no_enabled_notification_targets": "Er is nog geen apparaat ingeschakeld voor meldingen.",
      "pin_already_in_use": "Deze pincode is al in gebruik. Kies een andere.",
      "invalid_pin_format": "Een pincode heeft 4 tot 10 cijfers."
    },
    "overview": {
      "currentState": "Huidige status",
      "armDisarm": "Inschakelen / uitschakelen",
      "dashboards": "Dashboard",
      "enterPin": "Voer PIN-code in",
      "pinRequired": "PIN-code vereist",
      "submit": "Verzenden",
      "cancelAction": "Annuleren",
      "noActiveZones": "Geen actieve zones",
      "sensorsOnline": "Sensoren online",
      "zonesCovered": "Gedekte zones",
      "recentActivity": "Recente activiteit",
      "cards": {
        "notificationTargets": "Meldingsbestemmingen",
        "sensorSummary": "Sensoroverzicht",
        "systemSetup": "Systeeminstallatie",
        "automationSummary": "Automatiseringsoverzicht",
        "companionTargets": "Companion-meldingsbestemmingen",
        "cameras": "Beheerde camera's"
      },
      "metrics": {
        "enabled": "Ingeschakeld",
        "available": "Beschikbaar",
        "unavailable": "Niet beschikbaar",
        "total": "Totaal",
        "managed": "Beheerd",
        "known": "Bekend",
        "alerts": "Meldingen",
        "armModes": "Inschakelmodi",
        "visibleZones": "Zichtbare zones",
        "admins": "Beheerders",
        "otherUsers": "Andere gebruikers",
        "alarmActions": "Alarmacties",
        "inputAdapters": "Invoeradapters",
        "schedules": "Schema's",
        "targets": "Bestemmingen",
        "alertRules": "Meldingsregels",
        "users": "Gebruikers",
        "reactions": "Reacties",
        "actionSchedules": "Actieschema's",
        "vacationSchedules": "Vakantieschema's",
        "alarmSchedules": "Alarmschema's",
        "paired": "Gekoppeld",
        "warnings": "Waarschuwingen",
        "bursts": "Bursts",
        "runtime": "Runtime",
        "devices": "Apparaten",
        "panels": "Panelen"
      },
      "status": {
        "allTargetsReachable": "Alle ingeschakelde bestemmingen bereikbaar",
        "noEnabledTargets": "Geen ingeschakelde meldingsbestemmingen",
        "noActiveSensorAlerts": "Geen actieve sensormeldingen",
        "historyPanelEnabled": "Geschiedenispaneel ingeschakeld",
        "historyPanelDisabled": "Geschiedenispaneel uitgeschakeld",
        "noAutomationRecipes": "Geen geconfigureerde automatiseringsrecepten",
        "moreUnavailable": "nog {{count}} niet beschikbaar",
        "moreUnavailable_one": "nog {{count}} niet beschikbaar",
        "armModesEnabled": "{{count}} inschakelmodi ingeschakeld",
        "armModesEnabled_one": "{{count}} inschakelmodus ingeschakeld",
        "usersGuests": "{{users}} gebruikers, {{guests}} gasten",
        "reactionsSchedules": "{{reactions}} reacties, {{schedules}} schema's",
        "targetsCount": "{{count}} bestemmingen",
        "targetsCount_one": "{{count}} bestemming",
        "knownSensorsCount": "{{count}} bekende sensoren",
        "knownSensorsCount_one": "{{count}} bekende sensor",
        "sensorAlertsCount": "{{count}} sensormeldingen",
        "sensorAlertsCount_one": "{{count}} sensormelding",
        "actionTargetsCount": "{{count}} actiebestemmingen",
        "actionTargetsCount_one": "{{count}} actiebestemming"
      },
      "hero": {
        "title": "Huidige alarmstatus",
        "description": "Overzicht is een dashboard voor status en navigatie. Gebruik de Slimme alarmkaart om in en uit te schakelen.",
        "ready": "Gereed",
        "protected": "Beschermd",
        "pending": "Inschakelen of wachten",
        "triggered": "Alarm geactiveerd",
        "triggeredBy": "Geactiveerd door {{sensor}}",
        "exitDelay": "Uitgangsvertraging: {{seconds}}s",
        "entryDelay": "Ingangsvertraging: {{seconds}}s",
        "waiting": "Wachten op update",
        "lastActivity": "Laatste activiteit: {{sensor}} · {{time}}",
        "noActivity": "Geen recente sensoractiviteit"
      },
      "actions": {
        "openAlarmCard": "Alarmkaart openen",
        "openHistory": "Geschiedenis openen",
        "enableHistory": "Geschiedenis inschakelen",
        "openNotifications": "Meldingen openen",
        "openSensors": "Sensoren openen",
        "openSensorAlerts": "Sensormeldingen openen",
        "openSystem": "Systeem openen",
        "openUsers": "Gebruikers openen",
        "openRecipes": "Recepten openen",
        "openRfBridge": "RF Bridge openen",
        "openEspHome": "ESPHome Manager openen"
      },
      "tones": {
        "ok": "OK",
        "info": "Info",
        "warn": "Aandacht nodig",
        "critical": "Kritiek",
        "neutral": "Status"
      },
      "health": {
        "title": "Systeemstatus",
        "description": "Compacte statuskaarten voor de belangrijkste subsystemen van RUBISE Home Alarm.",
        "notifications": {
          "title": "Meldingsbestemmingen",
          "ok": "Alle ingeschakelde bestemmingen bereikbaar",
          "unavailable": "{{count}} bestemmingen niet beschikbaar",
          "unavailable_one": "{{count}} bestemming niet beschikbaar",
          "disabled": "Meldingen uitgeschakeld"
        },
        "sensors": {
          "title": "Sensoroverzicht",
          "ok": "Geen actieve sensoren gemeld",
          "active": "{{count}} actieve sensoren",
          "active_one": "{{count}} actieve sensor"
        },
        "system": {
          "title": "Systeeminstallatie",
          "ok": "De basisinstallatie lijkt gereed",
          "historyOff": "Geschiedenispaneel uitgeschakeld"
        },
        "automation": {
          "title": "Automatiseringsoverzicht",
          "summary": "{{reactions}} reacties · {{schedules}} schema's",
          "invalid": "{{count}} ongeldige schema's",
          "invalid_one": "{{count}} ongeldig schema"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "Runtime actief",
          "enabled": "Ingeschakeld, wacht op activiteit",
          "disabled": "Geïntegreerde RF Bridge uitgeschakeld"
        },
        "esphome": {
          "title": "ESPHome Manager",
          "summary": "{{count}} beheerde apparaten",
          "summary_one": "{{count}} beheerd apparaat",
          "empty": "Geen beheerde apparaten"
        }
      },
      "attention": {
        "title": "Aandacht nodig",
        "description": "Items waar je iets mee kunt, met een duidelijke reden en impact.",
        "notificationsDisabled": {
          "title": "Meldingen zijn uitgeschakeld",
          "description": "RUBISE is zo ingesteld dat er geen meldingen worden verzonden.",
          "reason": "De algemene schakelaar Meldingen staat uit.",
          "impact": "Alarm-, SOS- en sensormeldingen kunnen nog steeds worden vastgelegd, maar niemand wordt via de ingestelde bestemmingen op de hoogte gebracht."
        },
        "noNotificationTargets": {
          "title": "Geen meldingsbestemmingen ingesteld",
          "description": "Er is geen bestemming voor het verzenden van meldingen.",
          "reason": "Er is geen mobiele app, notify-service of eigen gebeurtenisbestemming ingesteld.",
          "impact": "Ook als meldingen zijn ingeschakeld, heeft RUBISE nergens naartoe om alarm- of sensormeldingen te sturen."
        },
        "notificationUnavailable": {
          "title": "{{count}} meldingsbestemmingen niet beschikbaar",
          "title_one": "{{count}} meldingsbestemming niet beschikbaar",
          "description": "Een of meer ingeschakelde meldingsbestemmingen zijn momenteel niet bereikbaar.",
          "reason": "{{count}} ingeschakelde bestemmingen melden zich als niet beschikbaar of zonder beschikbaarheidsinformatie.",
          "reason_one": "{{count}} ingeschakelde bestemming meldt zich als niet beschikbaar of zonder beschikbaarheidsinformatie.",
          "impact": "Belangrijke alarm- of sensormeldingen bereiken mogelijk niet elk bedoeld apparaat of elke bedoelde service."
        },
        "noManagedSensors": {
          "title": "Geen beheerde alarmsensoren",
          "description": "Het alarm heeft geen beheerde sensorinventaris om te beoordelen.",
          "reason": "Er zijn geen door RUBISE beheerde sensoren ingesteld.",
          "impact": "Zones en alarmmodi kunnen het huis niet beschermen totdat sensoren zijn toegevoegd en toegewezen."
        },
        "activeSensors": {
          "title": "{{count}} actieve sensoren",
          "title_one": "{{count}} actieve sensor",
          "description": "Sensoren zijn actief zolang de alarmstatus ze relevant maakt.",
          "reason": "Het alarm is ingeschakeld, schakelt in, is in afwachting of is geactiveerd en {{count}} sensoren zijn actief.",
          "reason_one": "Het alarm is ingeschakeld, schakelt in, is in afwachting of is geactiveerd en {{count}} sensor is actief.",
          "impact": "Open of actieve sensoren kunnen invloed hebben op de gereedheid, de ingangs-/uitgangsvertraging of de huidige activeringscontext."
        },
        "sensorAlertsDisabled": {
          "title": "Sensormeldingen ingesteld maar uitgeschakeld",
          "description": "Stille aanwezigheidsmeldingen zijn ingesteld maar gaan niet af.",
          "reason": "Er zijn {{count}} regels voor sensormeldingen terwijl de functie Sensormeldingen is uitgeschakeld.",
          "reason_one": "Er is {{count}} regel voor sensormeldingen terwijl de functie Sensormeldingen is uitgeschakeld.",
          "impact": "Het hoofdalarm blijft ongewijzigd, maar die regels die alleen melden, sturen geen melding wanneer bijbehorende sensoren of zones actief worden."
        },
        "historyDisabled": {
          "title": "Geschiedenispaneel uitgeschakeld",
          "description": "Het uitgebreide eigen geschiedenispaneel is niet geregistreerd.",
          "reason": "De instelling voor het alarmgeschiedenispaneel staat uit.",
          "impact": "Overzicht kan nog steeds een korte samenvatting van recente activiteit tonen, maar uitgebreide tijdlijnen, terugspelen, heatmaps en exports zijn niet beschikbaar via de zijbalk."
        },
        "noAdmins": {
          "title": "Geen beheerders ingesteld",
          "description": "Geen enkele RUBISE-gebruiker heeft momenteel de rol van beheerder.",
          "reason": "De lijst Gebruikers bevat geen enkele gebruiker met de beheerdersrol.",
          "impact": "Beheer- en herstelprocedures kunnen onduidelijk worden, omdat acties die een beheerder vereisen een beheerdersaccount nodig hebben."
        },
        "invalidSchedules": {
          "title": "{{count}} ongeldige schema's",
          "title_one": "{{count}} ongeldig schema",
          "description": "Enkele receptenschema's kon de planner niet registreren.",
          "reason": "{{count}} schema's hebben een ongeldige tijd, dag, actie of veiligheidsconfiguratie.",
          "reason_one": "{{count}} schema heeft een ongeldige tijd, dag, actie of veiligheidsconfiguratie.",
          "impact": "Die schema's worden pas uitgevoerd als hun configuratie is gecorrigeerd."
        },
        "noNextRun": {
          "title": "{{count}} schema's hebben geen volgende uitvoering",
          "title_one": "{{count}} schema heeft geen volgende uitvoering",
          "description": "Enkele ingeschakelde schema's zullen naar verwachting niet meer worden uitgevoerd.",
          "reason": "{{count}} schema's zijn ingeschakeld maar hebben geen toekomstige uitvoertijd.",
          "reason_one": "{{count}} schema is ingeschakeld maar heeft geen toekomstige uitvoertijd.",
          "impact": "Het schema valt mogelijk bewust buiten bereik, of de dagen, tijd, acties of modusbeperkingen moeten worden aangepast."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge uitgeschakeld met gekoppelde sensoren",
          "description": "Er zijn gekoppelde RF-sensoren, maar de runtime van de geïntegreerde RF Bridge staat uit.",
          "reason": "De RF Bridge heeft opgeslagen gekoppelde sensoren terwijl de geïntegreerde RF-verwerking is uitgeschakeld.",
          "impact": "De opgeslagen RF-sensordefinities blijven bestaan, maar live RF-activiteit wordt niet via de geïntegreerde bridge verwerkt."
        },
        "rfWarnings": {
          "title": "{{count}} waarschuwingen van RF Bridge",
          "title_one": "{{count}} waarschuwing van RF Bridge",
          "description": "De diagnostiek van de RF Bridge vond waarschuwingsgroepen die mogelijk moeten worden bekeken.",
          "reason": "Er worden momenteel {{count}} waarschuwingsgroepen van de RF Bridge gemeld.",
          "reason_one": "Er wordt momenteel {{count}} waarschuwingsgroep van de RF Bridge gemeld.",
          "impact": "Bij sommige RF-sensoren kunnen problemen zijn met toewijzing, herkenning, onderdrukking of activeerbaarheid."
        },
        "esphomeWarnings": {
          "title": "{{count}} ESPHome-waarschuwingen",
          "title_one": "{{count}} ESPHome-waarschuwing",
          "description": "ESPHome Manager heeft gegenereerde waarschuwingen of waarschuwingen op apparaatniveau.",
          "reason": "Er worden momenteel {{count}} ESPHome-waarschuwingen gemeld.",
          "reason_one": "Er wordt momenteel {{count}} ESPHome-waarschuwing gemeld.",
          "impact": "Gegenereerde panelen of beheerde modules werken mogelijk nog, maar hun configuratie moet worden gecontroleerd voordat je erop vertrouwt."
        },
        "labels": {
          "reason": "Reden:",
          "impact": "Waarom dit ertoe doet:"
        },
        "dismiss": "Negeren",
        "dismissAria": "{{title}} negeren",
        "showDismissed": "Genegeerde tonen ({{count}})",
        "showDismissed_one": "Genegeerde tonen ({{count}})",
        "dismissedDescription": "De huidige berichten zijn genegeerd. Ze komen terug als de bijbehorende status verandert.",
        "notificationRuleNoRecipients": {
          "title": "“{{rule}}” brengt niemand op de hoogte",
          "description": "Deze melding staat aan, maar geen van de groepen heeft een ingeschakelde telefoon of bestemming.",
          "reason": "Elke groep van deze regel is leeg, of de apparaten ervan zijn uitgeschakeld of niet aan een beheerder toegewezen.",
          "impact": "Wanneer dit gebeurt, legt RUBISE het vast, maar ontvangt niemand een melding. Voeg een apparaat toe aan de groep of kies een andere groep."
        }
      },
      "registry": {
        "description": "Actuele operationele status uit gedeelde backendcontroles. Gezonde optionele systemen blijven compact.",
        "openConfiguration": "Configuratie controleren",
        "healthySystems": "Gezonde systemen ({{count}})",
        "healthySystems_one": "Gezonde systemen ({{count}})",
        "loading": "De systeemstatus wordt geladen.",
        "states": {
          "healthy": "OK",
          "informational": "Info",
          "degraded": "Aandacht nodig",
          "critical": "Kritiek",
          "unknown": "Onbekend",
          "disabled": "Uitgeschakeld",
          "not_configured": "Niet geconfigureerd"
        },
        "categories": {
          "core_protection": "Kernbescherming",
          "communications": "Communicatie",
          "automation": "Automatisering",
          "integrity": "Integriteit en onderhoud"
        },
        "providers": {
          "alarm_runtime": "Alarmruntime",
          "protection_coverage": "Beschermingsdekking",
          "sensors": "Sensoren",
          "credentials_access": "Toegangsmiddelen en toegang",
          "notifications": "Verzending van meldingen",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "Recepten en schema's",
          "sensor_alerts": "Sensormeldingen",
          "storage": "Opslagstatus",
          "backup_recovery": "Back-up en herstel",
          "sos_duress": "SOS / dwang",
          "capability_registry": "Alarmacties",
          "guided_test": "Begeleide alarmtest",
          "phone_departure": "Vertrek van de telefoon",
          "history_retention": "Bewaartermijn geschiedenis",
          "configuration_sync": "Configuratiesynchronisatie",
          "cameras": "Camera's"
        },
        "summary": {
          "sos": "SOS-incident actief: {{active}}",
          "phoneDeparture": "{{rules}} regels voor Slim inschakelen; {{profiles}} locatieprofielen",
          "capabilities": "{{targets}} geregistreerde bestemmingen; {{unavailable}} niet beschikbaar",
          "sync": "Configuratierevisie {{revision}} is gesynchroniseerd",
          "history": "Bewaartermijn geschiedenis: {{days}} dagen",
          "guidedTest": "Status van begeleide test: {{status}}",
          "alarmRuntime": "Huidige status: {{state}}",
          "protection": "{{modes}} ingeschakelde modi beschermen {{sensors}} sensoren",
          "sensors": "{{enabled}} ingeschakeld; {{unavailable}} niet beschikbaar",
          "notifications": "{{available}} van {{eligible}} ingeschakelde bestemmingen zijn bereikbaar",
          "mqtt": "{{subscriptions}} actieve abonnementen",
          "rfBridge": "{{paired}} gekoppelde sensoren; runtime actief: {{runtime}}",
          "esphome": "{{enabled}} ingeschakelde apparaten; {{unavailable}} niet beschikbaar; {{unknown}} wachten op live status",
          "recipes": "{{active}} actieve automatiseringen; {{invalid}} ongeldig",
          "sensorAlerts": "{{rules}} regels; {{suspended}} onderbroken",
          "storage": "Schrijfacties naar de hoofdopslag worden bewaakt",
          "backup": "{{snapshots}} herstelmomentopnamen beschikbaar",
          "checkFailed": "Deze statuscontrole kon niet worden voltooid",
          "unknown": "De status is momenteel onbekend",
          "access": "{{users}} gebruikers; {{admins}} beheerders",
          "cameras": "{{enabled}} cameradetecties in gebruik; {{unavailable}} niet beschikbaar",
          "sosClear": "Geen actief SOS-incident · verzendbestemmingen: {{targets}}",
          "sosActive": "SOS-incident actief · verzendbestemmingen: {{targets}}",
          "rfBridgeRunning": "Ontvanger actief · gekoppelde sensoren: {{paired}}",
          "rfBridgeStopped": "Ontvanger gestopt · gekoppelde sensoren: {{paired}}"
        },
        "metrics": {
          "needs_review": "Controle nodig",
          "active_incident": "Actief incident",
          "delivery_targets": "Verzendbestemmingen",
          "profiles": "Profielen",
          "targets": "Bestemmingen",
          "revision": "Revisie",
          "retention_days": "Bewaardagen",
          "active_session": "Actieve sessie",
          "state": "Status",
          "transition": "Overgang",
          "enabled_modes": "Ingeschakelde modi",
          "protected_sensors": "Beschermde sensoren",
          "zones": "Zones",
          "enabled": "Ingeschakeld",
          "unavailable": "Niet beschikbaar",
          "active": "Actief",
          "users": "Gebruikers",
          "admins": "Beheerders",
          "reachable": "Bereikbaar",
          "needs_attention": "Aandacht nodig",
          "unknown": "Onbekend",
          "subscriptions": "Abonnementen",
          "available": "Beschikbaar",
          "paired": "Gekoppeld",
          "runtime": "Runtime",
          "warnings": "Waarschuwingen",
          "invalid": "Ongeldig",
          "rules": "Regels",
          "suspended": "Onderbroken",
          "write_failures": "Schrijffouten",
          "blocked": "Schrijven geblokkeerd",
          "recovery_snapshots": "Herstelmomentopnamen",
          "history_pending": "Geschiedenis wacht op opslaan",
          "oldest_unsaved_seconds": "Oudste niet-opgeslagen wijziging",
          "unmerged_bytes": "Geschiedenis nog niet samengevoegd",
          "merge_failures": "Mislukte samenvoegingen",
          "cleanup_backlog": "Opruimachterstand",
          "rf_pending": "RF-leerdata wacht op opslaan",
          "rf_unmerged_bytes": "RF-leerdata nog niet samengevoegd",
          "rf_commit_ms": "Laatste RF-opslagtijd",
          "rf_cleanup_backlog": "RF-opruimachterstand",
          "pending_mutation_estimated_bytes": "Omvang niet-opgeslagen wijzigingen",
          "pending_mutation_count": "Niet-opgeslagen wijzigingen",
          "capacity_warning": "Weinig schijfruimte",
          "capacity_available": "Schijfcontrole werkt",
          "recovery_archive_bytes": "Omvang herstelarchief"
        },
        "issues": {
          "guidedTest": {
            "title": "De laatste begeleide test moet worden bekeken",
            "description": "{{count}} testonderdelen zijn mislukt of moeten door een beheerder worden bekeken.",
            "description_one": "{{count}} testonderdeel is mislukt of moet door een beheerder worden bekeken.",
            "impact": "De bescherming mag niet als volledig geverifieerd worden beschouwd totdat die testonderdelen zijn opgelost."
          },
          "alarmUnavailable": {
            "title": "Alarmruntime is niet beschikbaar",
            "description": "De primaire alarmentiteit is momenteel niet geladen.",
            "impact": "Op de alarmstatus en veiligheidsacties kan niet worden vertrouwd totdat de runtime is hersteld."
          },
          "transition": {
            "title": "Alarmovergang moet worden bekeken",
            "description": "De overgangsdiagnostiek meldt een inconsistente of mislukte watchdogstatus.",
            "impact": "Een ingangs- of uitgangsvertraging wordt mogelijk niet zoals verwacht voltooid."
          },
          "noModes": {
            "title": "Er zijn geen alarmmodi ingeschakeld",
            "description": "Er kan niet worden ingeschakeld omdat elke alarmmodus is uitgeschakeld.",
            "impact": "Het huis heeft geen bruikbare ingeschakelde beschermingsmodus."
          },
          "sensorsUnavailable": {
            "title": "{{count}} ingeschakelde sensoren zijn niet beschikbaar",
            "title_one": "{{count}} ingeschakelde sensor is niet beschikbaar",
            "description": "Geconfigureerde beveiligingssensoren ontbreken of zijn niet beschikbaar in Home Assistant.",
            "impact": "Getroffen gebieden melden mogelijk geen inbraakactiviteit."
          },
          "notificationTarget": {
            "title": "Een meldingsbestemming heeft aandacht nodig",
            "description": "De ingeschakelde bestemming is momenteel niet beschikbaar ({{reason}}).",
            "impact": "Alarm- of SOS-berichten die naar deze bestemming worden gestuurd, komen mogelijk niet aan."
          },
          "mqtt": {
            "title": "MQTT is ingeschakeld maar niet beschikbaar",
            "description": "De MQTT-bridge kan momenteel de MQTT-integratie van Home Assistant niet gebruiken.",
            "impact": "Geconfigureerde MQTT-invoer en -uitvoer worden mogelijk niet meer bijgewerkt."
          },
          "rfRuntime": {
            "title": "Runtime van RF Bridge is inactief",
            "description": "De geïntegreerde RF Bridge is ingeschakeld, maar er is geen runtime actief.",
            "impact": "Activiteit van gekoppelde RF-sensoren bereikt het alarm mogelijk niet."
          },
          "esphome": {
            "title": "{{name}} is niet beschikbaar",
            "description": "RUBISE kan niet bevestigen dat dit apparaat werkt. Een werkend apparaat meldt zich minstens één keer per minuut, en er is de laatste tijd niets binnengekomen. Home Assistant toont het misschien nog als beschikbaar.",
            "impact": "Dit paneel of deze module ontvangt of verstuurt mogelijk geen alarmupdates."
          },
          "sensorAlerts": {
            "title": "Regels voor sensormeldingen moeten handmatig worden hersteld",
            "description": "{{count}} regels zijn afhankelijkheden van meldingen kwijtgeraakt die niet automatisch kunnen worden hersteld.",
            "description_one": "{{count}} regel is afhankelijkheden van meldingen kwijtgeraakt die niet automatisch kunnen worden hersteld.",
            "impact": "Die regels versturen geen meldingen totdat hun bestemmingen zijn gecontroleerd."
          },
          "sensorAlertsSuspended": {
            "title": "Regels voor sensormeldingen zijn tijdelijk onderbroken",
            "description": "{{count}} regels wachten op verwijderde meldingsapparaten.",
            "description_one": "{{count}} regel wacht op verwijderde meldingsapparaten.",
            "impact": "Die regels blijven veilig, maar kunnen niets versturen totdat er weer een geschikte route beschikbaar is."
          },
          "storage": {
            "title": "Schrijfacties naar de hoofdopslag mislukken",
            "description": "RUBISE heeft {{count}} opeenvolgende schrijffouten in de opslag vastgesteld.",
            "description_one": "RUBISE heeft {{count}} opeenvolgende schrijffout in de opslag vastgesteld.",
            "impact": "Configuratiewijzigingen blijven mogelijk niet behouden na een herstart; controleer de opslagstatus direct."
          },
          "backup": {
            "title": "Herstel uit back-up mislukt",
            "description": "Het laatste herstellogboek meldt een mislukt herstel of een mislukte terugdraaiing.",
            "impact": "De integriteit van de configuratie moet worden gecontroleerd voordat je opnieuw herstelt."
          },
          "checkFailed": {
            "title": "Een systeemstatuscontrole is mislukt",
            "description": "Eén subsysteem kon zijn huidige status niet berekenen.",
            "impact": "De andere statusresultaten blijven geldig, maar de status van dit subsysteem is onbekend."
          },
          "history": {
            "title": "De bewaartermijn van de geschiedenis is ongeldig",
            "description": "Alarmgeschiedenis is ingeschakeld, maar de bewaartermijn is niet geldig.",
            "impact": "Opruimen of bewaren van de geschiedenis kan niet voorspelbaar werken totdat de instelling is gecorrigeerd."
          },
          "sos": {
            "title": "SOS heeft geen meldingsroute",
            "impact": "Noodberichten kunnen niet worden verzonden totdat er weer een meldingsroute beschikbaar is.",
            "description": "Er is een SOS- of dwangincident actief, maar geen enkele ingeschakelde meldingsbestemming komt in aanmerking."
          },
          "capabilities": {
            "title": "Bestemmingen van alarmacties moeten worden bekeken",
            "description": "{{count}} ingeschakelde actiebestemmingen zijn expliciet niet beschikbaar.",
            "description_one": "{{count}} ingeschakelde actiebestemming is expliciet niet beschikbaar.",
            "impact": "Recepten of bediening die die bestemmingen gebruiken, worden mogelijk niet voltooid."
          },
          "phoneDeparture": {
            "title": "Profielen voor vertrek van de telefoon moeten worden bekeken",
            "description": "{{count}} profielen voor Slim inschakelen of locatie hebben ongeldige afhankelijkheden.",
            "description_one": "{{count}} profiel voor Slim inschakelen of locatie heeft ongeldige afhankelijkheden.",
            "impact": "Inschakelen op basis van vertrek wordt mogelijk niet uitgevoerd totdat die profielen zijn hersteld."
          },
          "cameraDetection": {
            "title": "{{count}} camera-detectie-invoeren zijn niet beschikbaar",
            "title_one": "{{count}} camera-detectie-invoer is niet beschikbaar",
            "impact": "Getroffen camera-alarm- of meldingskanalen kunnen geen nieuwe detecties melden.",
            "description": "Een geconfigureerde camera-detectie-entiteit ontbreekt of is niet beschikbaar in Home Assistant."
          },
          "noProtectingSensors": {
            "title": "Geen enkele sensor beschermt je huis",
            "description": "Je hebt sensoren, maar geen enkele ingeschakelde inschakelmodus gebruikt ze.",
            "impact": "Inschakelen detecteert niets zolang geen modus een zone met sensoren bewaakt."
          },
          "sensorAlertsNoPhone": {
            "description": "Meldingsregels zonder ontvanger: {{count}}."
          },
          "esphomeFirmware": {
            "title": "{{name}} heeft nieuwe firmware nodig",
            "description": "De firmware van dit apparaat is te oud voor deze versie van RUBISE, dus niets van wat het verstuurt komt aan. Open ESPHome Manager in het RUBISE-paneel, genereer het bestand van het apparaat opnieuw en flash het.",
            "impact": "Tot dan kan een toetsenpaneel of lezer niet in- of uitschakelen, en geeft een relais zijn 433MHz-sensoren niet door."
          },
          "esphomeRfSensors": {
            "title": "433MHz-sensoren tonen mogelijk een oude status",
            "description": "Van geen enkel relais is bevestigd dat het werkt, dus RUBISE hoort niets van je 433MHz-sensoren ({{count}}). Elke sensor blijft zijn laatste status tonen.",
            "impact": "Een open deur kan als gesloten worden getoond, en deze sensoren kunnen het alarm niet laten afgaan."
          }
        },
        "noConfigured": "Geen geconfigureerde systemen",
        "details": "Details ({{count}})",
        "details_one": "Details ({{count}})"
      },
      "activity": {
        "title": "Recente activiteit",
        "description": "Een lichtgewicht weergave van recente sensoractiviteit. Open Geschiedenis voor het volledige gebeurtenislogboek.",
        "empty": "Er is nog geen recente activiteit beschikbaar.",
        "unknownTime": "Onbekende tijd",
        "justNow": "zojuist",
        "minutesAgo": "{{count}} min geleden",
        "minutesAgo_one": "{{count}} min geleden",
        "hoursAgo": "{{count}} u geleden",
        "hoursAgo_one": "{{count}} u geleden"
      },
      "quickActions": {
        "title": "Snelle acties",
        "description": "Ga naar het juiste installatie- of beheergedeelte.",
        "sensors": "Sensoren",
        "sensorAlerts": "Sensormeldingen",
        "notifications": "Meldingen",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome Manager",
        "recipes": "Recepten",
        "alarmCard": "Alarmkaart",
        "history": "Geschiedenis",
        "guidedTest": "Begeleide alarmtest uitvoeren"
      }
    },
    "users": {
      "title": "Gebruikers",
      "addUser": "Gebruiker toevoegen",
      "editUser": "Gebruiker bewerken",
      "name": "Naam",
      "role": "Rol",
      "pin": "PIN-code",
      "adminPin": "PIN-code beheerder",
      "adminPinAddHelp": "Vereist om het toevoegen van een gebruiker te autoriseren",
      "accountEnabled": "Account ingeschakeld",
      "noUsers": "Geen gebruikers geconfigureerd",
      "credentials": "Toegangsmiddelen",
      "credentialEnrollment": "Registratie van toegangsmiddelen",
      "pinLockout": "PIN-blokkering",
      "sosDuressMode": "SOS- / dwangmodus",
      "sosSources": "SOS-bronnen",
      "rfidTags": "RFID-tags",
      "fingerprints": "Vingerafdrukken",
      "roles": {
        "admin": "Beheerder",
        "user": "Gebruiker",
        "guest": "Gast"
      },
      "errors": {
        "adminPinRequiredAdd": "PIN-code van beheerder is vereist om gebruikers toe te voegen",
        "nameRequired": "Naam is vereist",
        "pinRequired": "PIN-code is vereist",
        "pinMin4": "De PIN-code moet minstens 4 cijfers hebben",
        "addFailed": "Gebruiker toevoegen mislukt",
        "saveFailed": "Gebruiker opslaan mislukt",
        "currentAdminPinRequired": "Huidige PIN-code van beheerder is vereist",
        "newPinRequired": "Nieuwe PIN-code is vereist",
        "pinsDoNotMatch": "De PIN-codes komen niet overeen",
        "changePinFailed": "PIN-code wijzigen mislukt",
        "adminPinRequiredRemove": "PIN-code van beheerder is vereist om gebruikers te verwijderen",
        "removeFailed": "Gebruiker verwijderen mislukt",
        "lockoutMaxFailures": "Het maximum aantal pogingen moet tussen 1 en 50 liggen",
        "lockoutInitial": "De eerste blokkeringsduur moet tussen 1 en 86400 seconden liggen",
        "lockoutMultiplier": "De vermenigvuldiger moet tussen 1 en 100 liggen",
        "confirmDefaultSosPin": "Bevestig de standaard SOS-PIN-code voordat je SOS inschakelt",
        "adminPinRequired": "PIN-code van beheerder is vereist",
        "sosPinMin6": "De SOS-PIN-code moet minstens 6 cijfers hebben",
        "pickManagedSensor": "Kies eerst een beheerde sensor",
        "managedSensorNotFound": "Beheerde sensor niet gevonden",
        "selectManagedPanel": "Kies een beheerd alarmpaneel",
        "credentialStartFailed": "Registratie starten mislukt",
        "credentialUpdateFailed": "Toegangsmiddel bijwerken mislukt",
        "credentialRemoveFailed": "Toegangsmiddel verwijderen mislukt",
        "credentialCancelFailed": "Registratie annuleren mislukt",
        "fingerprint_slot_in_use": "Een andere vingerafdruk gebruikt nu dit slot. Verwijder deze en registreer de vinger opnieuw.",
        "enrollment_active": "Er loopt nog een andere registratie. Annuleer die eerst of wacht tot die klaar is."
      },
      "lockout": {
        "enable": "Blokkering inschakelen",
        "enableHelp": "Toegang blokkeren na herhaalde foute PIN-codes",
        "logFailedAttempts": "Mislukte pogingen loggen",
        "logFailedAttemptsHelp": "Leg elke foute PIN-code vast in de activiteitsgeschiedenis",
        "maxFailures": "Maximaal aantal fouten vóór blokkering",
        "maxFailuresHelp": "Opeenvolgende foute PIN-codes die de eerste blokkering activeren",
        "initialDuration": "Eerste blokkeringsduur",
        "initialDurationHelp": "Hoe lang de eerste blokkering duurt",
        "escalationMultiplier": "Escalatievermenigvuldiger",
        "escalationMultiplierHelp": "Elke volgende blokkering duurt zoveel keer langer",
        "units": {
          "failures": "fouten",
          "seconds": "seconden",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "SOS-bronnen moeten speciale ingangen zijn die alleen voor noodgevallen dienen. Als hier een beheerde sensor wordt gebruikt, wordt die naar een verborgen SOS-zone verplaatst en uitgesloten van alle normale alarmmodi.",
        "activeIncident": "Actief incident: {{type}} om {{time}}",
        "noActiveIncident": "Geen actief SOS-incident",
        "enable": "SOS- / dwangmodus inschakelen",
        "enableHelp": "Laat de dwang-PIN-code en ingestelde bronnen SOS-incidenten aanmaken",
        "confirmDefaultPin": "Standaard SOS-PIN-code bevestigen",
        "confirmDefaultPinHelp": "Vereist voordat je inschakelt zolang een nood-PIN-code nog de standaardwaarde gebruikt.",
        "enablePin": "SOS-PIN-code inschakelen",
        "enablePinHelp": "Herken de speciale SOS-PIN-code bij inschakelen en uitschakelen",
        "allowDuringLockout": "Toestaan tijdens blokkering",
        "allowDuringLockoutHelp": "Laat de SOS-PIN-code en de dwang-PIN-code werken tijdens de PIN-blokkering. Na 3 foute PIN-codes werkt geen enkele PIN-code meer tot de blokkering voorbij is.",
        "pinBehavior": "Gedrag van PIN-code",
        "pinBehaviorHelp": "Stil uitschakelen is bedoeld voor situaties waarin je gedwongen wordt uit te schakelen",
        "sourceBehavior": "Gedrag van bron",
        "sourceBehaviorHelp": "Zelfstandige SOS laat de alarmstatus ongewijzigd",
        "silentDisarm": "Stil uitschakelen",
        "standaloneSos": "Zelfstandige SOS",
        "logIncidents": "SOS-incidenten loggen",
        "logIncidentsHelp": "Sla items op in het SOS-auditlogboek dat alleen voor beheerders toegankelijk is",
        "requireAdminClear": "PIN-code van beheerder vereisen om af te sluiten",
        "requireAdminClearHelp": "Als dit is ingeschakeld, is voor het afsluiten van een incident een PIN-code van een beheerder nodig",
        "notifyGroupsHelp": "Bestemmingen voor de meldingsregel sos_triggered",
        "notifyDevices": "Apparaten op de hoogte brengen",
        "notifyDevicesHelp": "Directe apparaatbestemmingen voor de meldingsregel sos_triggered",
        "noEnabledDevices": "Geen ingeschakelde apparaten",
        "noSources": "Geen SOS-bronnen geconfigureerd",
        "sourceMetaManaged": "Beheerde sensor {{id}} - {{summary}}",
        "sourceMetaLegacy": "oude bron",
        "sourceStatus": "{{summary}} - {{state}}",
        "changePin": "SOS-PIN-code wijzigen",
        "addSource": "Bron toevoegen",
        "changePinTitle": "SOS-PIN-code wijzigen",
        "newPin": "Nieuwe SOS-PIN-code",
        "confirmPin": "SOS-PIN-code bevestigen",
        "pinMinHelp": "Minimaal 6 cijfers",
        "clearIncidentTitle": "SOS-incident afsluiten",
        "clearWarning": "Door SOS af te sluiten, wordt het actieve incident bevestigd.",
        "clearAdminDisabled": "De vereiste PIN-code van een beheerder is uitgeschakeld voor het afsluiten.",
        "clearPolicyTitle": "Afsluitbeleid",
        "clearPolicyWarning": "Voor het wijzigen van deze instelling is een PIN-code van een beheerder nodig.",
        "addSourceTitle": "SOS-bron toevoegen",
        "editSourceTitle": "SOS-bron bewerken",
        "sourceDialogWarning": "SOS-bronnen moeten eerst als beheerde sensoren worden toegevoegd op de tabbladen Sensoren of Apparaten. Kies hier een sensor die uitsluitend voor noodgevallen dient; hij wordt uit de normale zones verwijderd en in de verborgen SOS-zone geplaatst.",
        "sourceDialogHelp": "De gekozen sensor kan SOS activeren via RF Bridge-gebeurtenissen, HA-entiteitskoppelingen, externe gebeurtenisbronnen of handmatige/eigen sensorinjecties, zolang die invoer naar deze beheerde sensor wordt herleid.",
        "pickManagedSensor": "Kies beheerde sensorbron...",
        "noManagedSensors": "Er zijn geen beheerde sensoren beschikbaar. Voeg eerst de noodingang toe onder Sensoren of Apparaten en kom daarna hier terug.",
        "supportedThrough": "Ondersteund via: {{summary}}",
        "movedToTab": "Het gedrag bij SOS en dwang wordt nu ingesteld op het tabblad SOS / dwang. Gebruikerstoegangsmiddelen blijven hier; noodgedrag, bronnen en incidenttools vind je in de speciale werkwijze.",
        "openSosTab": "SOS / dwang openen"
      },
      "dialogs": {
        "changePinTitle": "PIN-code wijzigen - {{name}}",
        "currentAdminPin": "Huidige PIN-code van beheerder",
        "newPin": "Nieuwe PIN-code",
        "confirmNewPin": "Nieuwe PIN-code bevestigen",
        "removeUserTitle": "Gebruiker verwijderen - {{name}}",
        "removeUserWarning": "Hiermee wordt {{name}} permanent uit het systeem verwijderd. De naam komt dan niet meer voor in toekomstige items van het activiteitenlogboek. Om de geschiedenis intact te houden en toegang toch te voorkomen, kies je Bewerken -> het account uitschakelen.",
        "removalAuthHelp": "Vereist om het verwijderen te autoriseren",
        "removeUser": "Gebruiker verwijderen"
      },
      "credentialsPanel": {
        "help": "Hardwaretoegangsmiddelen volgen de bestaande rolrechten van deze gebruiker.",
        "addTag": "Tag toevoegen",
        "addRfid": "RFID toevoegen",
        "addFingerprint": "Vingerafdruk toevoegen",
        "rfidTags": "RFID-tags",
        "fingerprints": "Vingerafdrukken",
        "tagIdentities": "Tagidentiteiten",
        "noRfid": "Geen RFID-toegangsmiddelen toegewezen.",
        "noFingerprints": "Geen vingerafdruktoegangsmiddelen toegewezen.",
        "noTagIdentities": "Geen verenigde tagidentiteiten toegewezen.",
        "rfidTag": "RFID-tag",
        "fingerprint": "Vingerafdruk",
        "tagIdentity": "Tagidentiteit",
        "noTagAliases": "Geen aliassen",
        "linkAlias": "Alias koppelen",
        "revokeAlias": "Alias intrekken",
        "deleteAlias": "Alias verwijderen",
        "revoked": "Ingetrokken",
        "unverified": "Niet geverifieerd",
        "finger": "Vinger {{id}}",
        "maskedUidUnavailable": "Gemaskeerde UID niet beschikbaar",
        "panel": "Paneel {{id}}",
        "confidence": "Betrouwbaarheid {{value}}",
        "created": "Aangemaakt {{value}}",
        "lastUsed": "Laatst gebruikt {{value}}",
        "noActiveEnrollment": "Geen actieve registratie van toegangsmiddelen.",
        "fingerprintEnrollmentActive": "Registratie van vingerafdruk actief",
        "rfidEnrollmentActive": "Registratie van RFID actief",
        "tagEnrollmentActive": "Registratie van tag actief",
        "enrollmentUser": "Gebruiker: {{user}}",
        "enrollmentPanel": "Paneel: {{panel}}",
        "enrollmentReader": "Lezer: {{reader}}",
        "enrollmentStarted": "Gestart: {{time}}",
        "enrollmentExpires": "Verloopt: {{time}}",
        "fingerSlot": "Vingerslot: {{id}}",
        "tagScanProgress": "Tagscans vastgelegd: {{count}} van 2. Scan dezelfde tag een tweede keer om hem te verifiëren.",
        "tagScanProgress_one": "Tagscans vastgelegd: {{count}} van 2. Scan dezelfde tag een tweede keer om hem te verifiëren.",
        "capturedAlias": "Vastgelegde alias: {{value}}",
        "cancelEnrollment": "Registratie annuleren",
        "addCredentialTitle": "{{type}} toevoegen - {{user}}",
        "addTagTitle": "Tag toevoegen - {{user}}",
        "linkAliasTitle": "Alias koppelen - {{name}}",
        "enrollHelp": "Start een registratievenster van 3 minuten op het gekozen beheerde alarmpaneel. De volgende {{event}} wordt aan deze gebruiker gekoppeld.",
        "tagEnrollHelp": "Start een begeleid registratievenster voor tags. Scans tijdens de registratie worden alleen voor de installatie vastgelegd en schakelen het alarm niet in of uit. Scan dezelfde tag twee keer en bevestig daarna.",
        "linkAliasHelp": "Hiermee koppel je een nieuwe lezerspecifieke alias aan de gekozen tagidentiteit. De bestaande identiteit en rechten blijven hetzelfde.",
        "fingerprintCompletion": "voltooiing van de vingerafdrukregistratie",
        "rfidScan": "RFID-tagscan",
        "selectPanel": "Kies beheerd alarmpaneel...",
        "defaultHaTagReader": "Standaard tag-lezer van Home Assistant",
        "labelOptional": "Label (optioneel)",
        "fingerprintLabelHelp": "Vriendelijke naam voor deze opgeslagen vingerafdruk",
        "rfidLabelHelp": "Vriendelijke naam voor deze opgeslagen tag",
        "tagIdentityLabelHelp": "Vriendelijke naam voor deze verenigde tagidentiteit",
        "startEnrollment": "Registratie starten",
        "startTagEnrollment": "Tagregistratie starten",
        "starting": "Starten...",
        "confirmTagTitle": "Tagregistratie bevestigen",
        "confirmTagHelp": "Bevestig de geverifieerde tagalias {{value}}. Ruwe tag-ID's worden in dit paneel nooit getoond of opgeslagen.",
        "confirmTag": "Tag bevestigen",
        "confirming": "Bevestigen...",
        "confirmTagFailed": "Tagregistratie bevestigen mislukt.",
        "tagProtection": "Tagbescherming",
        "compositeProtected": "Beveiligd met UID + NDEF",
        "compositeProtectedHelp": "Strikte samengestelde verificatie vereist dezelfde hardware-UID en de volledige geordende NDEF-inhoud op een PN532-lezer.",
        "uidOnlyLegacy": "Alleen UID · zwakker",
        "uidOnlyLegacyHelp": "Dit oudere toegangsmiddel verifieert alleen de hardware-UID en kan worden gekloond. Scan het twee keer opnieuw met een PN532-lezer om het te upgraden.",
        "compositeEnrollmentHelp": "Deze PN532-lezer slaat na twee overeenkomende scans een strikte UID + volledige NDEF-vingerafdruk op.",
        "uidOnlyEnrollmentWarning": "Deze lezer kan NDEF niet verifiëren. De registratie is alleen op UID gebaseerd en biedt zwakkere bescherming tegen klonen.",
        "tagDetails": "Veilige tagdetails",
        "haUuidPresent": "UUID van Home Assistant-tag aanwezig",
        "haUuidAbsent": "Geen UUID van Home Assistant-tag",
        "uidStage": "Hardware-UID",
        "ndefStage": "NDEF-inhoud",
        "haUuidStage": "UUID van Home Assistant",
        "notRequired": "Niet vereist",
        "revokeAliasTitle": "Tagalias intrekken",
        "revokeAliasHelp": "Als je {{value}} intrekt, wordt deze alias uitgeschakeld, maar blijven het audittraject en het record van de tagidentiteit behouden.",
        "deleteAliasTitle": "Tagalias verwijderen",
        "deleteAliasHelp": "Als je {{value}} verwijdert, wordt deze alias uit de identiteit gehaald. Gebruik intrekken als je een zichtbaar uitgeschakeld record wilt.",
        "removeRfidTitle": "RFID-tag verwijderen",
        "removeFingerprintTitle": "Vingerafdruk verwijderen",
        "removeHelp": "Hiermee wordt {{name}} verwijderd. Bij het verwijderen van een vingerafdruk wordt ook het slot op de fysieke lezer verwijderd voordat de backendtoewijzing wordt verwijderd.",
        "removing": "Verwijderen...",
        "cancelTitle": "Registratie van toegangsmiddel annuleren",
        "cancelHelp": "Annuleren vanuit dezelfde sessie vereist meestal geen PIN-code van een beheerder. Als de backend er een vraagt, voer die dan hier in en probeer het opnieuw.",
        "adminPinOptional": "PIN-code van beheerder (optioneel)",
        "cancelling": "Annuleren...",
        "enrollmentErrors": {
          "wrong_reader": "Scan vanaf de gekozen lezer.",
          "wrong_source": "Scan vanaf het gekozen brontype.",
          "reader_enrollment_disabled": "Registratie is uitgeschakeld voor deze lezer.",
          "credential_value_missing": "De scan bevatte geen bruikbare tagwaarde.",
          "enrollment_mismatch": "De tweede scan kwam niet overeen met de eerste. Scan dezelfde tag opnieuw.",
          "ndef_unavailable": "De lezer kon het NDEF-bericht dat dit toegangsmiddel vereist niet lezen.",
          "ndef_malformed": "De tag gaf misvormde NDEF-inhoud terug.",
          "ndef_too_large": "Het NDEF-bericht overschrijdt de veiligheidslimiet van 2 KiB.",
          "reader_cannot_verify_composite": "De gekozen lezer kan een samengesteld tagtoegangsmiddel niet verifiëren. Gebruik een PN532-lezer met actuele RUBISE-firmware.",
          "ha_tag_uuid_invalid": "Het NDEF-bericht bevat een ongeldige UUID van een Home Assistant-tag.",
          "device_failed": "De vingerafdrukmodule kon de registratie niet voltooien.",
          "fingerprint_slot_owned": "Deze vingerafdruk is al geregistreerd voor een RUBISE-gebruiker. Er is niets gewijzigd.",
          "storage_write_failed": "De module kon het vingerafdruksjabloon niet opslaan. Controleer de module en probeer het opnieuw.",
          "features_not_found": "De sensor kon onvoldoende vingerafdrukdetails uitlezen. Leg de vinger anders neer en probeer het opnieuw.",
          "sensor_error": "De vingerafdruksensor heeft de registratie geweigerd. Controleer de verbinding en probeer het opnieuw.",
          "image_too_messy": "Het vingerafdrukbeeld was te onduidelijk. Maak de sensor schoon, leg de vinger anders neer en probeer het opnieuw.",
          "invalid_slot": "De module heeft het gekozen vingerafdrukslot geweigerd. Vernieuw de inventaris van opgeslagen sloten en probeer het opnieuw.",
          "scans_do_not_match": "De twee vingerafdrukscans kwamen niet overeen. Er is niets geregistreerd; probeer het opnieuw met dezelfde vinger en leg hem tussen de scans anders neer.",
          "wrong_reader_named": "Die scan kwam van {{reader}}. Scan op de gekozen lezer, of annuleer en kies {{reader}}.",
          "wrong_reader_disabled": "Die scan kwam van {{reader}}, die uitgeschakeld is. Annuleer, schakel {{reader}} in onder Lezerkoppelingen en kies die lezer als je opnieuw registreert.",
          "credential_used_by_action_tag": "Deze tag voert al acties uit, dus het kan geen persoonlijke tag zijn."
        },
        "tagVerified": "Tag geverifieerd - 2 van 2 overeenkomende scans vastgelegd.",
        "waitingForConfirmation": "Wachten op bevestiging door een beheerder.",
        "confirmationExpiresIn": "Bevestiging verloopt over: {{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "De PIN-code van de beheerder is niet geaccepteerd. De geverifieerde tag wacht nog op bevestiging.",
          "config_lock_required": "Autorisatie via Configuratievergrendeling is vereist.",
          "enrollment_not_found": "Deze registratiesessie bestaat niet meer. Start de registratie opnieuw.",
          "enrollment_not_verified": "Scan dezelfde tag twee keer voordat je bevestigt.",
          "enrollment_expired": "Het scanvenster voor tags is verlopen. Start de registratie opnieuw.",
          "confirmation_expired": "Het bevestigingsvenster is verlopen. Start de registratie opnieuw.",
          "credential_missing": "Het geverifieerde toegangsmiddel is niet meer beschikbaar. Start de registratie opnieuw.",
          "credential_already_assigned_same_user": "Deze tag is al aan deze gebruiker toegewezen.",
          "credential_already_assigned_other_user": "Deze tag is al aan een andere RUBISE-gebruiker toegewezen. Verwijder of verplaats hem voordat je opnieuw registreert.",
          "user_not_found": "De gekozen gebruiker bestaat niet meer.",
          "reader_not_found": "De gekozen taglezer bestaat niet meer.",
          "reader_disabled": "De gekozen taglezer is uitgeschakeld.",
          "storage_failed": "Het toegangsmiddel kon niet worden opgeslagen. De geverifieerde tag blijft beschikbaar; probeer het opnieuw.",
          "instance_reloaded": "De registratie is geannuleerd omdat RUBISE Home Alarm opnieuw is geladen. Start de registratie opnieuw."
        },
        "fingerprintSavedAs": "Opgeslagen als {{label}}.",
        "enrollmentExpiresIn": "Registratie verloopt over: {{time}}",
        "fingerprintSuccess": "Vingerafdruk succesvol geregistreerd.",
        "fingerprintFailed": "Registratie van vingerafdruk beëindigd: {{reason}}",
        "fingerprintProgress": "Vingerafdrukopname {{current}} van {{total}} geaccepteerd.",
        "fingerprintReposition": "Haal je vinger weg, leg hem anders neer en scan opnieuw.",
        "fingerprintReady": "Leg dezelfde vinger {{total}} keer op de sensor. Haal hem na elke geaccepteerde opname weg en leg hem anders neer.",
        "fingerprintFinalizing": "Beide scans zijn geaccepteerd. Het opgeslagen sjabloon wordt geverifieerd en de beveiligde koppeling wordt vastgelegd...",
        "tagReaderChoiceHelp": "Kies de lezer waarop je de tag gaat scannen. Scan de tag twee keer nadat je de registratie hebt gestart.",
        "tagScanFirst": "Scan de tag op de gekozen lezer.",
        "tagReviewHelp": "Controleer de details, start daarna de registratie en scan de tag twee keer op deze lezer.",
        "tagEnrolled": "Tag geregistreerd",
        "rfidEnrolled": "RFID-toegangsmiddel geregistreerd",
        "fingerprintEnrolled": "Vingerafdruk geregistreerd",
        "enrollmentFailed": "Registratie is niet voltooid",
        "enrollmentEnded": "Registratie beëindigd: {{reason}}",
        "panelScannerGroup": "Scanner van het alarmpaneel",
        "panelScannerBusy": "{{panel}} (bezet)",
        "panelScannerHelp": "Het paneel toont de naam van de persoon en registreert de eerstvolgende QR-code, streepjescode of NFC-tag die het leest. Eén scan is voldoende.",
        "copyNote": "Afgedrukte QR-codes en streepjescodes kunnen worden gekopieerd. Gebruik ze alleen waar een kopie een aanvaardbaar risico is.",
        "panelScanTitle": "Scannen op een alarmpaneel",
        "panelScanWaiting": "Wachten op een scan op {{panel}}.",
        "panelScanRegistered": "Geregistreerd: {{value}}",
        "panelScanSameUser": "Deze persoon heeft deze code of tag al.",
        "panelScanOtherUser": "Deze code of tag is al van iemand anders. Er is niets gewijzigd.",
        "panelScanExpired": "Er is niets op tijd gescand.",
        "panelScanCancelled": "Het scanverzoek is geannuleerd.",
        "panelScanAction": "Scannen op alarmpaneel",
        "panelScannerChoose": "Of scan met een tablet als alarmpaneel:",
        "panelScanHold": "{{panel}} vraagt nu om een scan voor {{user}}. Houd de QR-code, streepjescode of NFC-tag voor de camera of NFC-lezer.",
        "panelScanHelp": "Registreer een QR-code, streepjescode of NFC-tag met de camera of NFC-lezer van een tablet waarop de RUBISE app als alarmpaneel draait. Eén scan is voldoende. Beheerders kunnen dit ook in de RUBISE app doen, onder Hulpmiddelen → Tags.",
        "panelScanNoPanels": "Er is nog geen alarmpaneel verbonden. Geef een tablet in de RUBISE app de rol Alarmpaneel om hier mee te scannen."
      },
      "temporaryAccess": {
        "title": "Tijdelijke toegang",
        "addGuest": "Tijdelijke gast toevoegen",
        "enable": "Tijdelijke toegang inschakelen",
        "help": "Beperk deze gebruiker en al zijn toegangsmiddelen tot een tijdvenster. Na afloop wordt de toegang geweigerd, maar de gebruiker wordt niet uitgeschakeld of verwijderd.",
        "starts": "Begint",
        "ends": "Eindigt",
        "timezone": "Tijdzone",
        "quickDuration": "Snelle duur",
        "sharedGuestWarning": "Gedeelde gastaccounts verminderen de nauwkeurigheid van de audit, omdat meerdere personen dezelfde PIN-code of tag kunnen gebruiken.",
        "quick2h": "2 uur",
        "quick4h": "4 uur",
        "quick1d": "1 dag",
        "quickWeekend": "Weekend",
        "quick1w": "1 week",
        "credentialsFollow": "De toegangsmiddelen van deze gebruiker volgen hetzelfde tijdelijke toegangsvenster.",
        "unlimited": "Onbeperkte toegang",
        "activeUntil": "Actief tot {{time}}",
        "startsAt": "Begint {{time}}",
        "expiredAt": "Verlopen {{time}}",
        "status": {
          "unlimited": "Onbeperkt",
          "active": "Tijdelijk actief",
          "scheduled": "Gepland",
          "expired": "Verlopen",
          "disabled": "Uitgeschakeld"
        },
        "errors": {
          "endRequired": "Kies een eindtijd voor de tijdelijke toegang",
          "invalidRange": "De eindtijd van de tijdelijke toegang moet na de starttijd liggen"
        },
        "filters": {
          "all": "Alle",
          "active": "Actief",
          "scheduled": "Gepland",
          "expired": "Verlopen",
          "disabled": "Uitgeschakeld",
          "temporary": "Alleen tijdelijk"
        },
        "noFilterMatches": "Geen gebruikers komen overeen met dit filter"
      },
      "modern": {
        "summary": {
          "total": "Gebruikers",
          "active": "Actief",
          "expired": "Verlopen",
          "disabled": "Uitgeschakeld",
          "scheduled": "Gepland",
          "temporary": "Tijdelijk"
        },
        "status": {
          "active": "Actief",
          "expired": "Verlopen",
          "disabled": "Uitgeschakeld",
          "scheduled": "Gepland"
        },
        "noPin": "Geen PIN-code",
        "temporary": "Tijdelijk",
        "editUser": "Gebruiker bewerken",
        "configured": "Ingesteld",
        "expandUser": "{{name}} uitklappen",
        "changePin": "PIN-code wijzigen",
        "filterLabel": "Gebruikers filteren",
        "search": "Gebruikers zoeken",
        "userEnabled": "Gebruiker ingeschakeld",
        "accessWindow": "Toegangsvenster",
        "userId": "Gebruikers-ID: {{id}}",
        "currentAccess": "Huidige toegang",
        "authentication": "Verificatie",
        "notConfigured": "Niet ingesteld",
        "lockoutPolicy": "Blokkeringsbeleid",
        "pinConfigured": "PIN-code ingesteld",
        "securityStatus": "Beveiligingsstatus",
        "credentialSummary": "{{count}} toegangsmiddelen",
        "credentialSummary_one": "{{count}} toegangsmiddel",
        "credentialAccess": "Toegang met toegangsmiddelen",
        "accessPermissions": "Toegang en rechten",
        "noCredentials": "Geen toegangsmiddelen toegewezen",
        "sharedLockoutPolicy": "Gebruikt het PIN-blokkeringsbeleid van het systeem",
        "removalImpact": "Toegangsmiddelen die door het verwijderen van de gebruiker worden getroffen",
        "noMatches": "Geen gebruikers komen overeen met deze filters of zoekopdracht.",
        "roleDescriptions": {
          "guest": "Beperkte alarmtoegang volgens de ingestelde rol en het toegangsvenster.",
          "user": "Standaardtoegang tot alarmbediening volgens de ingestelde rolrechten.",
          "admin": "Volledige toegang tot configuratie en alarmbediening, afhankelijk van de eisen voor PIN-code en Configuratievergrendeling. Beheerdersprofielen kunnen elke instelling wijzigen en de configuratie vanuit de app openen. Wijs voor dagelijks gebruik een Gebruikersprofiel toe."
        },
        "roleChangeWarning": "Als je de rol van {{from}} naar {{to}} wijzigt, verandert wat deze gebruiker kan autoriseren.",
        "pinInactiveHelp": "Deze PIN-code blijft opgeslagen, maar kan geen acties autoriseren zolang de gebruiker inactief is.",
        "securitySummary": "De huidige toegang is {{status}}. {{count}} hardwaretoegangsmiddelen nemen de rol en het toegangsvenster van deze gebruiker over.",
        "securitySummary_one": "De huidige toegang is {{status}}. {{count}} hardwaretoegangsmiddel neemt de rol en het toegangsvenster van deze gebruiker over.",
        "noCredentialsHelp": "Voeg een tag, RFID-toegangsmiddel of vingerafdruk toe, zodat compatibele vertrouwde lezers deze gebruiker kunnen herkennen.",
        "disableWarning": "Als je deze gebruiker uitschakelt, kunnen zijn PIN-code en toegangsmiddelen meteen geen alarmacties meer autoriseren.",
        "subtitle": "Beheer gebruikersrechten, PIN-codes, tijdelijke toegang en toegangsmiddelen zoals tags, RFID en vingerafdrukken.",
        "pinSecurityHelp": "PIN-codes autoriseren ondersteunde alarmacties en blijven onderworpen aan de PIN-blokkering en de toegangsstatus van deze gebruiker.",
        "summaryLabel": "Overzicht van gebruikerstoegang",
        "managePin": "PIN-code beheren",
        "collapseUser": "{{name}} inklappen",
        "setPin": "PIN-code instellen",
        "adminManagementNote": "Beheerdersprofielen kunnen elke instelling wijzigen en de configuratie vanuit de app openen. Wijs voor dagelijks gebruik een Gebruikersprofiel toe."
      },
      "credentialsManager": {
        "usersTab": "Gebruikers",
        "credentialsTab": "Toegangsmiddelen",
        "summary": {
          "total": "Totaal",
          "enabled": "Actief",
          "disabled": "Uitgeschakeld",
          "fingerprint": "Vingerafdrukken",
          "tag": "Tags",
          "rfid": "RFID",
          "action_tag": "Actietags"
        },
        "filterBySource": "Filteren op bron",
        "filters": {
          "fingerprint": "Vingerafdrukken",
          "active": "Actief",
          "signed_out": "Afgemeld",
          "disabled": "Uitgeschakeld",
          "expired": "Verlopen",
          "needs_attention": "Aandacht nodig",
          "all": "Alle toegangsmiddelen",
          "tag": "Tags",
          "rfid": "RFID",
          "action_tag": "Voert acties uit"
        },
        "types": {
          "fingerprint": "Vingerafdruk",
          "tag": "Tag",
          "rfid": "RFID",
          "action_tag": "Voert acties uit"
        },
        "status": {
          "active": "Actief",
          "signed_out": "Afgemeld",
          "disabled": "Uitgeschakeld",
          "revoked": "Ingetrokken",
          "expired": "Verlopen",
          "scheduled": "Gepland",
          "needs_attention": "Aandacht nodig",
          "pending_cleanup": "Opruiming in afwachting",
          "confirmed": "Bevestigd",
          "offline": "Lezer offline"
        },
        "continue": "Doorgaan",
        "created": "Aangemaakt",
        "confirmAction": "Bevestigen",
        "owner": "Eigenaar",
        "allUsers": "Alle gebruikers",
        "lastUsed": "Laatst gebruikt",
        "allReaders": "Alle lezers",
        "allSources": "Alle bronnen",
        "lastReader": "Laatste lezer",
        "neverUsed": "Nog niet gebruikt",
        "chooseUser": "Kies een gebruiker",
        "addCredential": "Toegangsmiddel toevoegen",
        "filterByUser": "Filteren op gebruiker",
        "testCredential": "Gereedheid testen",
        "credentialType": "Type toegangsmiddel",
        "allowedActions": "Toegestane acties",
        "filterByReader": "Filteren op lezer",
        "effectiveStatus": "Effectieve status",
        "actionTitles": {
          "enable": "Toegangsmiddel inschakelen",
          "delete": "Toegangsmiddel verwijderen",
          "binding_disable": "Lezerkoppeling uitschakelen",
          "disable": "Toegangsmiddel uitschakelen",
          "binding_enable": "Lezerkoppeling inschakelen",
          "policy": "Autorisatiebeleid bewerken"
        },
        "manageUser": "Toegangsmiddelen beheren",
        "summaryLabel": "Overzicht van toegangsmiddelen",
        "search": "Toegangsmiddelen zoeken",
        "userAccess": "Toegangsvenster van de gebruiker",
        "hardwareAuthority": "Hardware-eigendom",
        "identityDetails": "Identiteit en toegang",
        "attentionOnly": "Alleen met aandacht nodig",
        "fingerprintBinding": "{{reader}} · sjabloon {{slot}}",
        "navigationLabel": "Gebruikers en toegangsmiddelen",
        "anyReader": "Elke compatibele lezer",
        "filterByTypeStatus": "Filteren op type of status",
        "activity": "Recente activiteit en test",
        "expandCredential": "Details van toegangsmiddel uitklappen",
        "collapseCredential": "Details van toegangsmiddel inklappen",
        "inheritRole": "Neemt de rolrechten van de gebruiker over",
        "noActivity": "Geen recente activiteit van toegangsmiddelen.",
        "security": "Beveiliging en hardwaregezag",
        "testing": "Gereedheid van het toegangsmiddel controleren...",
        "testFailed": "De gereedheidstest van het toegangsmiddel is mislukt.",
        "empty": "Geen toegangsmiddelen komen overeen met deze filters.",
        "actionHelp": {
          "binding_enable": "Schakel deze hardwarekoppeling in voor {{name}}.",
          "disable": "Schakel {{name}} uit zonder de aliassen of hardwarekoppelingen te verwijderen.",
          "delete": "{{name}} permanent verwijderen. Hardwarekoppelingen moeten eerst worden verwijderd.",
          "binding_disable": "Schakel deze hardwarekoppeling uit zonder het sjabloon op het apparaat te verwijderen.",
          "enable": "Schakel {{name}} in en laat het het huidige toegangsbeleid van de eigenaar volgen.",
          "policy": "Kies hoe {{name}} zich gedraagt na een geslaagde scan. Deze overschrijving heeft voorrang op de systeemstandaard, tenzij een lezerspecifieke koppeling hem overschrijft."
        },
        "noAliases": "Er zijn geen aliassen aan deze identiteit gekoppeld.",
        "noBindings": "Er zijn geen hardwarelezerkoppelingen gekoppeld.",
        "chooseUserError": "Kies de gebruiker die eigenaar is van dit toegangsmiddel.",
        "emptyHelp": "Wis de filters of voeg een toegangsmiddel zonder PIN-code toe.",
        "testNeedsAttention": "Niet gereed: {{status}}. Er is geen alarmactie uitgevoerd.",
        "userSummary": "{{total}} totaal · {{tag}} tags · {{rfid}} RFID · {{fingerprint}} vingerafdrukken",
        "testReady": "Gereed. Deze test heeft geen actie ingeschakeld, uitgeschakeld of geverifieerd.",
        "userSummaryHelp": "PIN-codes blijven apart. Tags, RFID-toegangsmiddelen en vingerafdrukken worden centraal beheerd.",
        "subtitle": "Beheer identiteiten zonder PIN-code, aliassen, lezerkoppelingen, toegang, registratie en recente activiteit van toegangsmiddelen op één plek.",
        "hardwareAuthorityHelp": "RUBISE beheert het logische toegangsmiddel en het toegangsbeleid. De lezer of het ESPHome-apparaat beheert nog steeds zijn fysieke vingerafdruk-/RFID-sjabloon.",
        "aliases": "Aliassen",
        "readerBinding": "Lezerkoppeling",
        "readerBindings": "Lezerkoppelingen",
        "title": "Beheer van toegangsmiddelen",
        "aliasBindingSummary": "Aliassen: {{aliases}} · Lezerkoppelingen: {{bindings}}",
        "authorization": {
          "behavior": "Gedrag",
          "authenticationPolicy": "Verificatiebeleid",
          "directAction": "Directe actie",
          "addBinding": "Koppeling toevoegen",
          "scope": "Reikwijdte van de toestemming",
          "readerTrust": "Vertrouwen in de lezer",
          "chooseReader": "Kies lezer",
          "chooseCredential": "Kies toegangsmiddel",
          "directActionType": "Type directe actie",
          "systemDefaults": "Veilige systeemstandaarden",
          "editPolicy": "Autorisatiebeleid",
          "disarmedAction": "Actie bij uitgeschakeld alarm",
          "controlSurfaces": "Toegestane bedieningsoppervlakken",
          "window": "Autorisatievenster (seconden)",
          "readerOverrides": "Overschrijvingen per toegangsmiddel en lezer",
          "noOverrides": "Geen toegangsmiddelspecifieke lezeroverschrijvingen.",
          "systemDefaultsHelp": "Wordt alleen gebruikt als noch een toegangsmiddel, noch een lezerkoppeling een gedrag kiest."
        },
        "help": {
          "title": "Gids voor autorisatie van toegangsmiddelen",
          "precedenceTitle": "Voorrang van beleid",
          "privacyTitle": "Privacy en veiligheid",
          "trustTitle": "Vertrouwen in de lezer is een plafond",
          "directActionTitle": "Directe en statusbewuste acties",
          "ownershipTitle": "Identiteit en hardware-eigendom",
          "nextActionTitle": "Eenmalige autorisatie van de volgende actie",
          "intro": "Het beheer van toegangsmiddelen is de enige plek waar RUBISE toegangsmiddelen zonder PIN-code toewijst en bepaalt wat een geslaagde aanbieding mag doen.",
          "trustBody": "Vertrouwen beperkt het maximale gezag dat een lezer mag uitoefenen. Het kiest zelf nooit Alleen identificeren, Volgende actie autoriseren of Directe actie.",
          "precedenceBody": "Een ingeschakelde overschrijving voor toegangsmiddel en lezer wint als eerste, daarna de standaard van het toegangsmiddel, daarna de systeemstandaard. Overgenomen velden gaan door naar het volgende niveau.",
          "ownershipBody": "RUBISE beheert de logische identiteit, aliassen, toegang en autorisatie. De pagina's van MQTT, ESPHome en Home Assistant beheren alleen het lezertransport of de fysieke hardwareconfiguratie.",
          "directActionBody": "Directe actie gebruikt meteen de normale alarmpijplijn. De statusbewuste modus schakelt alleen in wanneer het alarm is uitgeschakeld en vraagt om uit te schakelen wanneer het in afwachting, geactiveerd of ingeschakeld is. Bij een onbekende alarmstatus wordt geen actie uitgevoerd.",
          "nextActionBody": "Volgende actie autoriseren maakt één goedkeuring in het geheugen aan voor de ingestelde bedieningsoppervlakken en het tijdvenster. De eerste overeenkomende toegestane poging verbruikt die. Ze wordt bij opnieuw laden gewist en nooit in back-ups opgeslagen.",
          "privacyBody": "Openbare gegevens bevatten alleen gemaskeerde aliassen en veilige activiteit. PIN-codes, ruwe UID's, vingerafdruksjablonen, geheimen en runtime-goedkeuringen worden hier nooit getoond. Alle acties dwingen nog steeds gebruikerstoegang, rechten, alarmstatus en sensorcontroles af."
        },
        "enrollmentHelp": "Start een begeleide registratie, bied het toegangsmiddel aan de gekozen lezer aan en volg de live aftelling en bevestigingsstappen.",
        "userGroupSummary": "{{count}} toegangsmiddelen · {{active}} actief",
        "userGroupSummary_one": "{{count}} toegangsmiddel · {{active}} actief",
        "userGroupAttention": "{{count}} hebben aandacht nodig",
        "userGroupAttention_one": "{{count}} heeft aandacht nodig"
      },
      "profileAuth": {
        "setupRequired": "Installatie vereist",
        "configured": "Ingesteld",
        "allowed": "Toegestaan",
        "unlink": "Ontkoppelen",
        "password": "Wachtwoord",
        "haUser": "Home Assistant-gebruiker",
        "linkHaUser": "HA-gebruiker koppelen",
        "pinLogin": "Aanmelden met PIN-code",
        "resetPassword": "Wachtwoord resetten",
        "heading": "Profielaanmelding - {{name}}",
        "personalActivation": "Activering van persoonlijke telefoon",
        "setupCodeTitle": "Eenmalige installatiecode voor wachtwoord",
        "noLinks": "Er zijn geen Home Assistant-gebruikers gekoppeld.",
        "adminApprovalRequired": "Goedkeuring van een beheerder vereist",
        "personalRegistration": "Registratie van persoonlijke telefoon toestaan",
        "setupCodeHelp": "Deze code wordt één keer getoond en verloopt na 15 minuten.",
        "personalRegistrationHelp": "De gebruiker mag nieuwe persoonlijke telefoons activeren. Bestaande telefoons worden niet ingetrokken als dit wordt uitgeschakeld.",
        "haLinkWarning": "Iedereen die zich kan aanmelden bij een gedeeld Home Assistant-account, kan automatisch vanaf een goedgekeurd persoonlijk apparaat bij dit RUBISE-profiel.",
        "passwordRequired": "Heeft een app-wachtwoord nodig. Beheerders kunnen zich niet met hun alarm-PIN-code in de app aanmelden; reset het wachtwoord om ze een eenmalige installatiecode te geven.",
        "open": "Profielaanmelding"
      },
      "absence": {
        "open": "Afwezig…",
        "manage": "Afwezigheid…",
        "badge": "Afwezig",
        "badgeUntil": "Afwezig tot {until}",
        "dialogTitle": "{name} is weg",
        "explain": "Markeer iemand als Afwezig terwijl die persoon weg is, bijvoorbeeld op reis. Alles komt vanzelf terug wanneer de afwezigheid eindigt.",
        "effectAlerts": "Hun telefoons krijgen geen alarmmeldingen.",
        "effectDeparture": "Vertrek van de telefoon negeert hen: hun eigen vertrekregels worden gepauzeerd en ze blokkeren of vertragen het inschakelen voor anderen nooit.",
        "effectSos": "SOS- en dwangmeldingen bereiken hen nog steeds als ze een SOS-ontvanger zijn.",
        "effectApp": "Ze kunnen de app nog steeds openen, het alarm zien en hun PIN-code gebruiken.",
        "untilDate": "Tot een datum en tijd",
        "until": "Afwezig tot",
        "untilTurnedOff": "Tot iemand het beëindigt",
        "pinHelp": "Een PIN-code van een beheerder is nodig om een afwezigheid te starten, te wijzigen of te beëindigen.",
        "pinRequired": "Voer een PIN-code van een beheerder in.",
        "untilInvalid": "Kies een geldige datum en tijd.",
        "untilPast": "Het einde moet in de toekomst liggen.",
        "noAdminWarning": "Elke beheerder zou afwezig zijn, waardoor niemand beveiligingsmeldingen zou ontvangen, zoals mislukte PIN-pogingen.",
        "start": "Markeren als afwezig",
        "update": "Wijzigingen opslaan",
        "end": "Afwezigheid beëindigen",
        "saveFailed": "De afwezigheid kon niet worden opgeslagen.",
        "badgeOnHold": "Afwezig · in de wacht",
        "householdOnHold": "Iedereen in het huishouden zou dan als Afwezig zijn gemarkeerd, dus Afwezig gaat in de wacht: alarmmeldingen blijven iedereen bereiken, hen ook, totdat de afwezigheid van één persoon eindigt. Schakel voor een reis waarop iedereen vertrekt liever Afwezig of Vakantie in.",
        "householdUncovered": "Iedereen in het huishouden zou dan als Afwezig zijn gemarkeerd en de huishoudbeveiliging staat uit, dus niemand zou het horen als het alarm afgaat. Schakel voor een reis waarop iedereen vertrekt liever Afwezig of Vakantie in.",
        "onHoldNow": "Iedereen in het huishouden is als Afwezig gemarkeerd, dus Afwezig is in de wacht: alarmmeldingen bereiken iedereen totdat de afwezigheid van één persoon eindigt.",
        "householdUncoveredNow": "Iedereen in het huishouden is als Afwezig gemarkeerd en de huishoudbeveiliging staat uit: niemand hoort het als het alarm afgaat.",
        "safeguardTitle": "Afwezige huisgenoten",
        "safeguardExplain": "Afwezig wordt alleen met de hand ingesteld. Huishoudbeveiliging: als iedereen met een telefoon of meldingsbestemming in RUBISE als Afwezig is gemarkeerd, gaat Afwezig in de wacht en blijven alarmmeldingen iedereen bereiken. Voor het wijzigen hiervan is een PIN-code van een beheerder nodig.",
        "safeguardOn": "Huishoudbeveiliging aan",
        "safeguardOff": "Huishoudbeveiliging uit",
        "safeguardTurnOn": "Huishoudbeveiliging inschakelen",
        "safeguardTurnOff": "Huishoudbeveiliging uitschakelen",
        "safeguardOffWarning": "Als de huishoudbeveiliging uit staat, hoort niemand het als het alarm afgaat wanneer je iedereen als Afwezig markeert."
      },
      "pinRule": "Een pincode heeft 4 tot 10 cijfers.",
      "guestCannotDisarm": "Een gast kan inschakelen, maar niet uitschakelen. Kies Gebruiker als die persoon binnen moet kunnen komen terwijl het alarm aanstaat."
    },
    "modes": {
      "title": "Modi",
      "labels": {
        "disarmed": "Uitgeschakeld",
        "armed_home": "Thuis",
        "armed_away": "Afwezig",
        "armed_night": "Nacht",
        "armed_vacation": "Vakantie",
        "armed_custom_bypass": "Aangepaste bypass",
        "triggered": "Geactiveerd",
        "pending": "In afwachting",
        "arming": "Schakelt in",
        "arming_home": "Thuis schakelt in",
        "arming_away": "Afwezig schakelt in",
        "sos_triggered": "SOS / dwang geactiveerd",
        "sos_cleared": "SOS / dwang beëindigd"
      },
      "exitDelay": "Uitgangsvertraging",
      "entryDelay": "Ingangsvertraging",
      "triggerDelay": "Activeringsvertraging",
      "enabled": "Modus ingeschakeld",
      "fields": {
        "modeLabel": "Naam van de modus",
        "modeLabelDescription": "Optionele eigen naam die in het paneel en op de Slimme alarmkaart wordt getoond. Laat leeg om de vertaalde standaardnaam voor de gekozen taal te gebruiken.",
        "triggerType": "Type activering",
        "triggerTypeDescription": "Direct activeert meteen. Ingangsvertraging geeft je tijd om uit te schakelen voordat het alarm afgaat.",
        "exitDelaySeconds": "Uitgangsvertraging (seconden)",
        "exitDelayDescription": "Tijd om weg te gaan voordat deze modus is ingeschakeld.",
        "entryDelaySeconds": "Tijd om uit te schakelen nadat een zone met ingangsvertraging is geactiveerd.",
        "triggerTimeoutSeconds": "Alarmduur (seconden)",
        "triggerTimeoutDescription": "Hoe lang het alarm geactiveerd kan blijven voordat het automatisch wordt gereset.",
        "autoResetAfterTimeout": "Automatisch resetten na afloop",
        "autoResetDescription": "Als dit uit staat, blijft het alarm geactiveerd totdat het wordt uitgeschakeld.",
        "activeZonesAndDelays": "Actieve zones",
        "excludedSensors": "Sensoruitzonderingen",
        "excludedSensorsDescription": "Sluit afzonderlijke sensoren alleen voor deze modus uit als de zonekeuze niet volstaat.",
        "delay": "Vertraging",
        "delayMinusOne": "Modusvertraging gebruiken",
        "zoneDelayDescription": "Kies welke zones in deze modus worden beschermd.",
        "useTranslatedDefault": "Vertaalde standaardnaam gebruiken"
      },
      "triggerTypes": {
        "instant": "Direct",
        "entry": "Ingangsvertraging"
      },
      "delays": {
        "title": "Timing",
        "edit": "Stel uitgangstijd, ingangstijd en alarmduur in.",
        "exitDelay": "Uitgangsvertraging",
        "entryDelay": "Ingangsvertraging",
        "triggerTimeout": "Alarmduur",
        "autoReset": "Automatisch resetten na afloop",
        "summary": "Uitgang: {exit}s · Ingang: {entry}s · Alarmduur: {timeout}",
        "stayTriggeredUntilDisarmed": "Het alarm blijft geactiveerd totdat het wordt uitgeschakeld.",
        "untilDisarmed": "Tot uitgeschakeld"
      },
      "zoneDelays": {
        "title": "Zonevertragingen",
        "description": "Stel voor afzonderlijke zones verschillende ingangsvertragingen in.",
        "edit": "Zonevertragingen bewerken",
        "useModeDefault": "Modusvertraging gebruiken",
        "instant": "Direct",
        "custom": "Aangepaste vertraging",
        "customSeconds": "Seconden aangepaste vertraging",
        "inactive": "Niet actief",
        "summary": {
          "default": "Gebruikt modusvertraging",
          "instant": "Direct",
          "custom": "Aangepaste vertraging: {seconds}s"
        },
        "validation": {
          "invalid": "Voer een aangepaste vertraging in seconden in."
        },
        "sharedSensorHelp": "Als een sensor bij meerdere actieve zones hoort, moet elke zone waar hij in zit dezelfde effectieve vertraging voor hem hebben. Stem die zonevertragingen op elkaar af voordat je de modus opslaat."
      },
      "summary": {
        "modes": "Modi",
        "zonesUsed": "Gebruikte zones",
        "enabled": "Ingeschakelde modi",
        "customDelays": "Aangepaste vertragingen",
        "exceptions": "Sensoruitzonderingen",
        "label": "Samenvatting van de modusconfiguratie"
      },
      "sections": {
        "protection": "Bescherming",
        "timing": "Timing",
        "zoneDelays": "Zonevertragingen",
        "identity": "Identiteit van de modus",
        "exceptions": "Sensoruitzonderingen",
        "impact": "Impact van de configuratie",
        "identityHelp": "Stel de weergavenaam in en kies of activiteit van beschermde sensoren direct een alarm activeert of een ingangsvertraging start.",
        "impactHelp": "Deze cijfers beschrijven mogelijk beschermde sensoren volgens de huidige configuratie. De actuele beschikbaarheid en alarmcondities worden beoordeeld wanneer de modus wordt gebruikt.",
        "notifications": "Alarmmeldingen",
        "notificationsHelp": "Kies de ernst die wordt gebruikt wanneer deze modus een alarm activeert en voor latere herinneringen dat het alarm nog actief is. Ingangsvertraging en niet-gerelateerde meldingen houden hun eigen beleid."
      },
      "card": {
        "emptyZone": "Lege zone",
        "sensorCount": "{{count}} sensoren",
        "sensorCount_one": "{{count}} sensor",
        "exceptionCount": "{{count}} uitzonderingen",
        "exceptionCount_one": "{{count}} uitzondering",
        "zoneCount": "{{count}} actieve zones",
        "zoneCount_one": "{{count}} actieve zone",
        "customDelayCount": "{{count}} aangepaste vertragingen",
        "customDelayCount_one": "{{count}} aangepaste vertraging",
        "noProtectedZones": "Geen beschermde zones",
        "activeExceptions": "Uitzonderingen in actieve zones",
        "includesUnassigned": "Bevat niet-toegewezen sensoren",
        "potentiallyProtected": "Mogelijk beschermde sensoren",
        "noSensorsConfigured": "Er zijn geen sensoren beschikbaar voor modusspecifieke uitzonderingen.",
        "redundantException": "Momenteel niet in een actieve zone; bewaard voor toekomstige configuratie",
        "alwaysOnSensor": "In een zone Altijd actief; altijd actief",
        "activateZoneForDelay": "Activeer een zone onder Bescherming voordat je een zonespecifieke vertraging instelt.",
        "noZonesConfigured": "Er zijn nog geen beschermingszones geconfigureerd. Maak zones aan voordat je op deze modus vertrouwt.",
        "noProtectedZonesHelp": "Deze modus heeft momenteel geen actieve beschermingszones. Je kunt hem wel inschakelen, maar gewone zonesensoren activeren het alarm dan niet.",
        "unassignedWarning": "Niet-toegewezen sensoren zijn inbegrepen. Nieuwe of niet-geordende sensoren kunnen van invloed zijn op deze modus totdat ze aan een gewone zone zijn toegewezen."
      },
      "expand": "Details van de modus uitklappen",
      "collapse": "Details van de modus inklappen",
      "subtitle": "Vergelijk en configureer hoe elke ingeschakelde modus zones beschermt, de timing regelt en afzonderlijke sensoren uitsluit.",
      "notificationSeverity": {
        "options": {
          "info": "Info",
          "warning": "Waarschuwing",
          "critical": "Kritiek",
          "emergency": "Noodgeval",
          "device_default": "Standaard van het meldingsapparaat gebruiken"
        },
        "cardSummary": "Meldingen: {{severity}}",
        "label": "Ernst van de alarmmelding",
        "help": {
          "info": "Gebruikt het ingestelde Info-gedrag van elke bestemming.",
          "warning": "Gebruikt het ingestelde Waarschuwing-gedrag van elke bestemming.",
          "device_default": "Elke bestemming gebruikt zijn eigen standaard meldingsmodus, tenzij de Berichteneditor die expliciet overschrijft.",
          "emergency": "Gebruikt het ingestelde Noodgeval-gedrag van elke bestemming. Hierbij kan de sterkste ingestelde verzendmethode worden gebruikt.",
          "critical": "Gebruikt het ingestelde Kritiek-gedrag van elke bestemming. Controleer de instellingen voor geluid en volume-overschrijving voordat je erop vertrouwt."
        },
        "description": "Geldt voor de meldingen Alarm geactiveerd en Herinnering alarm nog actief bij incidenten die in deze modus zijn gestart. Expliciet verzendgedrag in de Berichteneditor heeft voorrang."
      },
      "sharedZones": "Gedeeld over zones",
      "openSensors": {
        "title": "Open deuren en ramen",
        "description": "Wat RUBISE doet als een deur, raam of ander contact open is tijdens het inschakelen. Bewegingssensoren worden niet gecontroleerd.",
        "promptLabel": "Wanneer je inschakelt vanaf de Slimme alarmkaart",
        "prompt": {
          "confirm": "Om bevestiging vragen",
          "confirmHelp": "Toon de open sensoren en schakel pas in nadat je Toch inschakelen kiest.",
          "warn": "Inschakelen en dan waarschuwen",
          "warnHelp": "Schakel meteen in en toon welke sensoren open zijn."
        },
        "armedLabel": "Als een sensor nog open is wanneer het alarm wordt ingeschakeld",
        "armed": {
          "bypass": "Negeren tot hij sluit",
          "bypassHelp": "Het alarm wordt ingeschakeld, stuurt een melding Ingeschakeld met open sensoren en negeert die sensor totdat hij sluit. Daarna beschermt het weer normaal.",
          "violation": "Behandelen als een opening",
          "violationHelp": "Een open ingangssensor start de ingangsvertraging en een open directe sensor activeert het alarm, alsof hij net was geopend."
        },
        "unattendedNote": "Schema's, vertrek van de telefoon, MQTT, NFC-tags en HomeKit of Google kunnen niet vragen, dus ze schakelen in en waarschuwen. Widgets in de app en meldingsknoppen schakelen ook in en waarschuwen.",
        "allowedTitle": "Open toegestaan",
        "allowedDescription": "Contacten die in deze modus open mogen blijven, zoals een slaapkamerdeur 's nachts. Ze worden nooit gemeld en blijven genegeerd zolang ze open zijn, totdat ze sluiten.",
        "notProtectedInMode": "niet beschermd in deze modus",
        "noContacts": "Er zijn geen deur-, raam- of contactsensoren geconfigureerd."
      }
    },
    "zones": {
      "title": "Zones",
      "addZone": "Zone toevoegen",
      "editZone": "Zone bewerken",
      "noZones": "Geen zones geconfigureerd",
      "zoneName": "Naam van de zone",
      "zoneNameRequired": "Naam van de zone is vereist",
      "options": {
        "title": "Gedrag van de zone"
      },
      "alwaysOn": {
        "label": "Altijd actief (24 uur)",
        "help": "Sensoren in deze zone activeren het alarm direct in elke status, ook bij Uitgeschakeld en tijdens uitgangs- of ingangsvertragingen. Geen enkele modus kan ze uitzetten. Gebruik dit voor gas-, water- of sabotagesensoren die de sirene moeten laten klinken.",
        "warning": "Het alarm, de sirenes en de alarmreacties gaan dag en nacht af, ook als je thuis bent en het alarm is uitgeschakeld. Voeg alleen sensoren toe die altijd het alarm moeten laten afgaan.",
        "badge": "Altijd actief",
        "impact": "Direct in elke status, ook bij Uitgeschakeld"
      },
      "confirmation": {
        "label": "Tweede sensor nodig",
        "help": "Eén enkele sensor activeert het alarm niet. Een andere sensor in deze zone moet binnen het tijdvenster ook aanslaan. Beperkt valse alarmen door één defecte of te gevoelige sensor.",
        "notWithAlwaysOn": "Niet beschikbaar voor een zone Altijd actief, die direct activeert.",
        "window": "Bevestigingsvenster",
        "note": "Eén enkele detectie wordt alleen in de geschiedenis vastgelegd. Eén deurcontact in deze zone activeert het alarm niet op zichzelf.",
        "needsTwo": "Bevestiging met twee sensoren vereist minstens twee sensoren in de zone.",
        "windowRange": "Het bevestigingsvenster moet 10 tot 600 seconden zijn.",
        "badge": "Tweede sensor binnen {seconds}s"
      },
      "deleteZone": "Zone verwijderen",
      "sensorsInZone": "Sensoren in deze zone",
      "noSensorsDiscovered": "Nog geen sensoren gevonden",
      "assignedSensors": "Toegewezen sensoren",
      "sensorCount": "{{count}} sensoren",
      "sensorCount_one": "{{count}} sensor",
      "unassignedDescription": "{{count}} sensoren in geen enkele zone",
      "unassignedDescription_one": "{{count}} sensor in geen enkele zone",
      "builtin": {
        "entrance": "Ingang",
        "perimeter": "Omtrek",
        "interior": "Binnen",
        "unassigned": "Niet toegewezen"
      },
      "instant": "Direct",
      "modeImpact": "Impact op modi",
      "entryDelay": "Ingangsvertraging",
      "summary": {
        "zones": "Zones",
        "empty": "Lege zones",
        "assigned": "Toegewezen sensoren",
        "unassigned": "Niet-toegewezen sensoren",
        "label": "Samenvatting van de zoneconfiguratie"
      },
      "deleteDialog": {
        "title": "Zone verwijderen",
        "confirm": "Zone verwijderen",
        "delays": "Verwijzingen naar aangepaste vertragingen",
        "sensors": "Sensoren zonder andere zone worden niet-toegewezen",
        "modes": "Ingeschakelde modi gebruiken deze zone",
        "question": "{{zone}} verwijderen? Bekijk de gevolgen voordat je doorgaat.",
        "result": "De sensoren zelf blijven bewaard. Een sensor wordt pas niet-toegewezen als hij bij geen enkele andere gewone zone hoort. Alarmmodi en timinginstellingen worden verder niet gewijzigd."
      },
      "reviewModes": "Modi bekijken",
      "customDelay": "{{seconds}} s aangepast",
      "zoneIdentity": "Identiteit van de zone",
      "manageSensors": "Sensoren beheren",
      "assignSensors": "Sensoren toewijzen",
      "modeCount": "{{count}} actieve modi",
      "modeCount_one": "{{count}} actieve modus",
      "notUsedByModesShort": "Niet gebruikt door modi",
      "noSensors": "Geen sensoren toegewezen",
      "expand": "Zonedetails uitklappen",
      "entryDelayCount": "{{count}} met ingangsvertraging",
      "entryDelayCount_one": "{{count}} met ingangsvertraging",
      "collapse": "Zonedetails inklappen",
      "emptyState": {
        "title": "Maak je eerste beschermingszone",
        "body": "Zones groeperen sensoren in gebieden die ingeschakelde modi kunnen beschermen. Voeg nu een zone toe en wijs daarna gevonden sensoren toe."
      },
      "unassignedEmpty": "Alle gevonden sensoren zijn toegewezen",
      "notUsedByModes": "Deze zone wordt door geen enkele ingeschakelde inschakelmodus gebruikt.",
      "unassignedHelp": "Nieuwe sensoren die nog niet zijn toegewezen, verschijnen hier.",
      "emptyZoneHelp": "Wijs nu sensoren toe of houd deze zone klaar voor toekomstige apparaten.",
      "modeImpactHelp": "Een wijziging van het zonelidmaatschap heeft gevolgen voor elke ingeschakelde modus die deze zone beschermt.",
      "sensorPickerHelp": "Kies de sensoren die door deze zone worden beschermd. Een sensor kan bij meer dan één gewone zone horen.",
      "subtitle": "Orden alarmsensoren in duidelijke beschermingsgebieden en bekijk hoe elke zone aan de ingeschakelde modi deelneemt.",
      "membershipWarning": "Het wijzigen van het lidmaatschap heeft gevolgen voor {{count}} ingeschakelde modi die deze zone gebruiken. Controleer hun bescherming na het opslaan.",
      "membershipWarning_one": "Het wijzigen van het lidmaatschap heeft gevolgen voor {{count}} ingeschakelde modus die deze zone gebruikt. Controleer de bescherming ervan na het opslaan.",
      "unassignedWarning": "Deze sensoren hebben geen zone en tellen daarom in elke inschakelmodus mee. Kies voor elke sensor een zone.",
      "overlapReview": {
        "back": "Terug",
        "delayConflictTitle": "Stem de zonevertragingen op elkaar af voordat je opslaat",
        "modes": "Mogelijk getroffen modi: {{modes}}",
        "delayConflict": "{{sensor}} heeft tegenstrijdige effectieve vertragingen in {{mode}}: {{zones}}.",
        "body": "Deze sensoren horen al bij een andere gewone zone. Controleer de gedeelde bescherming voordat je opslaat.",
        "warning": "Het activeren van een zone met een gedeelde sensor beschermt die fysieke sensor. Eén gebeurtenis wordt maar één keer beoordeeld.",
        "memberships": "Zones: {{zones}}",
        "confirm": "Gedeeld lidmaatschap bevestigen",
        "title": "Gedeeld sensorlidmaatschap bevestigen"
      },
      "alsoBelongsTo": "Hoort ook bij {{zones}}",
      "chooseZone": "Kies een zone",
      "elsewhere": {
        "updated": "Deze zone is zojuist elders gewijzigd. Die wijzigingen zijn nu ook hier te zien.",
        "conflict": "Dit is ook elders gewijzigd: {{changes}}. Bij opslaan blijft jouw versie behouden.",
        "deleted": "Deze zone is elders verwijderd. Sluit dit venster om verder te gaan."
      },
      "alertOnlyMember": "Nu alleen melden: hij stuurt een melding, maar laat het alarm niet afgaan. Vink hem aan om hem naar deze zone te verplaatsen.",
      "zoneNameTaken": "Er bestaat al een zone met de naam \"{{name}}\". Kies een andere naam."
    },
    "sensorTypes": {
      "door": "Deur",
      "contact": "Contact",
      "window": "Raam",
      "pir": "Beweging (PIR)",
      "motion": "Beweging",
      "rf": "RF-signaal",
      "remote": "Afstandsbediening / knop",
      "vibration": "Trilling",
      "smoke": "Rook",
      "co": "Koolmonoxide",
      "water": "Water",
      "unknown": "Onbekend",
      "camera": "Camera",
      "garage_door": "Garagedeur",
      "garage": "Garagedeur",
      "opening": "Opening",
      "laser": "Laserstraal",
      "glass_break": "Glasbreuk",
      "tamper": "Sabotage",
      "gas": "Gas",
      "moisture": "Waterlek",
      "leak": "Waterlek",
      "occupancy": "Bezetting",
      "presence": "Aanwezigheid",
      "heat": "Hitte",
      "sound": "Geluid",
      "safety": "Veiligheid"
    },
    "sensors": {
      "title": "Sensoren",
      "managed": "Beheerde sensoren",
      "unmanaged": "Onbeheerde sensoren",
      "integratedRfBridge": "Sensoren van de geïntegreerde RF Bridge",
      "externalRfBridge": "Compatibiliteitssensoren van externe RF Bridge",
      "external": "Externe sensoren",
      "custom": "Eigen sensoren",
      "externalEventNormalization": "Normalisatie van externe gebeurtenissen",
      "addSensor": "Sensor toevoegen",
      "promoteToManaged": "Opwaarderen naar beheerd",
      "resetStats": "Statistieken resetten",
      "clearHistory": "Geschiedenis wissen",
      "inject": "Injecteren",
      "reportStatistics": "Statistieken rapporteren",
      "noCustomSensors": "Nog geen eigen sensoren - voeg er hieronder een toe, of ze verschijnen hier wanneer ze worden opgewaardeerd.",
      "unmanagedDescription": "{{count}} hebben een activiteitsgeschiedenis maar geen beheerd record",
      "unmanagedDescription_one": "{{count}} heeft een activiteitsgeschiedenis maar geen beheerd record",
      "unmanagedHelp": "hebben een activiteitsgeschiedenis maar geen beheerd record",
      "unmanagedBadge": "Onbeheerd",
      "lastSeen": "Laatst gezien",
      "origins": {
        "integratedRfBridge": "RF Bridge intern",
        "externalRfBridge": "RF Bridge extern (compat.)",
        "external": "Extern"
      },
      "fields": {
        "sensorId": "Sensor-ID",
        "sensorIdHelp": "Alleen kleine letters, cijfers en underscores",
        "sensorName": "Naam van de sensor",
        "displayName": "Weergavenaam",
        "stateOverride": "Statusoverschrijving (optioneel)",
        "stateOverrideHelp": "bijv. “open” - laat leeg voor automatische detectie",
        "alarmStateOverride": "Overschrijving van alarmstatus (optioneel)",
        "alarmStateOverrideHelp": "Laat leeg om de huidige alarmstatus te gebruiken",
        "removeFromZones": "Uit zones verwijderen",
        "removeFromZonesHelp": "Verwijder deze sensor uit alle ingestelde alarmzones.",
        "removeFromHeatmap": "Uit heatmap verwijderen",
        "removeFromHeatmapHelp": "Verberg deze sensor in de Heatmap, maar behoud de gewone activiteitsgeschiedenis.",
        "clearHistoryHelp": "Verwijder de activiteitsgeschiedenis en heatmap-/statistiekgegevens van deze sensor permanent.",
        "eventType": "Type gebeurtenis",
        "maps": "Wijst toe aan",
        "label": "Label",
        "haEventType": "Type HA-gebeurtenis",
        "mqttPerSensorTopic": "Statustopic per sensor",
        "mqttGenericSensorEvent": "Generiek MQTT-topic sensor_event",
        "mqttGenericSensorEventHelp": "Deze sensor luistert via het gedeelde MQTT-topic sensor_event. De payload moet de ID van deze sensor bevatten.",
        "activeOpenPayloads": "Payloads voor actief/open",
        "inactiveClosedPayloads": "Payloads voor inactief/gesloten",
        "binarySensorEntityHelp": "In deze versie worden alleen binary_sensor-entiteiten als alarmingang ondersteund.",
        "sensorType": "Type sensor"
      },
      "bindings": {
        "entityBindings": "Entiteitskoppelingen",
        "noBindings": "Geen koppelingen - de sensor ontvangt alleen RF-gebeurtenissen",
        "addBinding": "Koppeling toevoegen",
        "addEntityBinding": "Entiteitskoppeling toevoegen",
        "entityBinding": "Entiteitskoppeling",
        "rfBridgeEvent": "RF Bridge-gebeurtenis",
        "manualOnly": "Alleen handmatig",
        "entityId": "Entiteits-ID",
        "activeStates": "Actieve statussen (gescheiden door komma's)",
        "activeStatesHelp": "Standaard: “on”",
        "kinds": {
          "ha_entity_state": "Entiteitskoppeling",
          "rf_bridge_event": "RF Bridge-gebeurtenis",
          "manual": "Alleen handmatig",
          "mqtt_state": "MQTT-statustopic",
          "mqtt_event": "MQTT sensor_event",
          "mqtt_sensor_event": "MQTT sensor_event"
        },
        "mqttStateTopic": "MQTT-statustopic",
        "enableBinding": "Koppeling inschakelen",
        "mqttHelp": "MQTT-koppelingen zetten bestaande MQTT-apparaatberichten om in sensorgebeurtenissen van Home Alarm.",
        "topic": "Topic",
        "topicHelp": "Jokertekens worden in v1.1 niet ondersteund.",
        "payloadFormatText": "Tekstpayload",
        "payloadFormatJson": "JSON-payload",
        "qos": "QoS",
        "ignoreRetained": "Behouden berichten negeren",
        "ignoreRetainedHelp": "Aanbevolen. Behouden (retained) MQTT-berichten horen meestal geen alarm te activeren.",
        "retainedCanTriggerAlarm": "Behouden berichten kunnen alarm activeren",
        "retainedCanTriggerAlarmHelp": "Schakel dit alleen in als je het risico van opnieuw afgespeelde behouden statussen begrijpt.",
        "openPayloads": "Payloads voor open",
        "closedPayloads": "Payloads voor gesloten",
        "activePayloads": "Payloads voor actief",
        "inactivePayloads": "Payloads voor inactief",
        "wetPayloads": "Payloads voor nat",
        "dryPayloads": "Payloads voor droog",
        "detectedPayloads": "Payloads voor gedetecteerd",
        "clearPayloads": "Payloads voor in rust",
        "jsonSensorIdPath": "JSON-pad voor sensor-ID",
        "jsonSensorIdPathHelp": "Puntpad dat voor gedeelde topics wordt gebruikt, bijvoorbeeld payload.id",
        "jsonStatePath": "JSON-pad voor status",
        "jsonStatePathHelp": "Vereist in JSON-modus, bijvoorbeeld state of payload.state",
        "jsonEventPath": "JSON-pad voor gebeurtenis",
        "jsonEventPathHelp": "Optioneel. Overschrijft de afgeleide gebeurtenis als die aanwezig is.",
        "jsonNamePath": "JSON-pad voor naam",
        "jsonNamePathHelp": "Optionele overschrijving van de weergavenaam, alleen voor geschiedenis/logboek.",
        "matchSensorId": "Sensor-ID vergelijken",
        "matchSensorIdHelp": "Aanbevolen voor gedeelde JSON-topics, zodat één topic meerdere beheerde sensoren kan voeden.",
        "retainedWarning": "Sta niet toe dat behouden berichten alarmen activeren, tenzij je uitdrukkelijk wilt dat een opnieuw afgespeelde behouden status in de alarmpijplijn terechtkomt.",
        "validation": {
          "entityIdRequired": "Entiteits-ID is vereist",
          "topicRequired": "Topic is vereist",
          "wildcardsNotSupported": "MQTT-jokertekens worden hier nog niet ondersteund",
          "invalidQos": "QoS moet 0, 1 of 2 zijn",
          "payloadMappingRequired": "Voeg minstens één payloadtoewijzing toe voor de tekstmodus",
          "jsonStatePathRequired": "JSON-pad voor status is vereist",
          "payloadMappingOverlap": "Dezelfde genormaliseerde waarde kan niet zowel actief als inactief betekenen: {{values}}",
          "invalidNumber": "Voer een geheel getal van 0 tot {{max}} in."
        },
        "editBinding": "Koppeling bewerken",
        "normalization": "Normalisatie van payloads",
        "trimWhitespace": "Omringende witruimte verwijderen",
        "trimWhitespaceHelp": "Verwijdert spaties, tabs en regeleinden vóór het vergelijken.",
        "normalizeLineEndings": "Regeleinden normaliseren",
        "normalizeLineEndingsHelp": "Behandelt Windows- en Unix-regeleinden op dezelfde manier.",
        "caseSensitive": "Hoofdlettergevoelig vergelijken",
        "caseSensitiveHelp": "Als dit is ingeschakeld, zijn ON en on verschillende payloads.",
        "stripSurroundingQuotes": "Omringende aanhalingstekens verwijderen",
        "stripSurroundingQuotesHelp": "Geavanceerde compatibiliteitsoptie voor apparaten die letterlijke aanhalingstekens meesturen.",
        "unknownPayloadPolicy": "Gedrag bij onbekende payload",
        "rejectKeepState": "Weigeren en de huidige sensorstatus behouden",
        "removeKeepsSensor": "Als je een koppeling verwijdert, blijft de beheerde sensor bestaan en blijft de sensor-ID gereserveerd. Gebruik Sensor verwijderen om de sensor te verwijderen en de ID vrij te geven.",
        "autoClearSeconds": "Terug in rust na (seconden)",
        "burstAndHealth": "Herhalingen en bewaking",
        "retriggerSeconds": "Herhalingsvenster (seconden)",
        "supervisionHours": "Als ontbrekend melden na (uur)",
        "presetHealth": "Ook ingesteld door de begeleide installatie: {{fields}}.",
        "supervisionHoursHelp": "Markeer de sensor als stil en geef een melding wanneer er zo lang niets binnenkomt. 0 of leeg schakelt dit uit.",
        "autoClearSecondsHelp": "Voor sensoren die alleen melden wanneer ze worden geactiveerd: ga na deze tijd terug naar in rust. Wordt genegeerd als de sensor zelf een waarde voor in rust meldt.",
        "retriggerSecondsHelp": "Herhalingen van hetzelfde actieve bericht binnen dit venster tellen als één gebeurtenis. Handig voor RF-sensoren die hun code meerdere keren verzenden.",
        "entityMissing": "Home Assistant heeft geen entiteit met de naam {{entity}}. Controleer de spelling. Zolang die niet bestaat, beveiligt deze sensor niets."
      },
      "dialogs": {
        "injectEvent": "Gebeurtenis injecteren",
        "injectHelp": "Activeert handmatig een sensorgebeurtenis in de alarmpijplijn, alsof de sensor was geactiveerd.",
        "resetStatsHelp": "Hiermee worden de analysegegevens van {{name}} op nul gezet. De activiteitsgeschiedenis blijft intact en doorzoekbaar.",
        "clearHistoryWarning": "Hiermee worden alle activiteitsitems van deze sensor voor alle datums permanent verwijderd. Dit kan niet ongedaan worden gemaakt. De statistieken worden ook op nul gezet.",
        "clearHistoryCannotUndo": "Hiermee worden alle activiteitsitems van deze sensor voor alle datums permanent verwijderd. Dit kan niet ongedaan worden gemaakt.",
        "typeSensorNameToConfirm": "Typ de naam van de sensor om te bevestigen",
        "deleteSensor": "Sensor verwijderen",
        "deleteWarning": "Verwijdert het beheerde record van {{name}}. De activiteitsgeschiedenis blijft behouden, tenzij je die hieronder expliciet wist."
      },
      "actions": {
        "injecting": "Injecteren...",
        "clearAllHistory": "Alle geschiedenis wissen",
        "addMqttSensor": "MQTT-sensor toevoegen",
        "addCustomSensor": "Eigen sensor toevoegen",
        "addHaEntitySensor": "Sensor van HA-entiteit toevoegen",
        "addFromDevices": "Toevoegen vanuit Apparaten",
        "openRfBridge": "RF Bridge openen",
        "promoteToMqtt": "Opwaarderen naar MQTT",
        "promoteToCustom": "Opwaarderen naar eigen sensor",
        "promoteToHaEntity": "Opwaarderen naar HA-entiteit",
        "configureMqttBinding": "MQTT-koppeling configureren",
        "configureEntityBinding": "Entiteitskoppeling configureren",
        "injectAccepted": "Sensorgebeurtenis geaccepteerd voor verwerking."
      },
      "validation": {
        "sensorIdRequired": "Sensor-ID is vereist",
        "sensorIdFormat": "De ID mag alleen uit kleine letters, cijfers of underscores bestaan",
        "sensorNameRequired": "Naam van de sensor is vereist",
        "sensorIdExists": "Er bestaat al een sensor met deze ID",
        "injectFailed": "Injecteren mislukt",
        "nameDoesNotMatch": "De naam komt niet overeen - typ de naam van de sensor exact om te bevestigen",
        "nameDoesNotMatchClearHistory": "De naam komt niet overeen - typ de naam van de sensor exact om de geschiedenis te wissen",
        "labelRequired": "Label is vereist",
        "eventTypeRequired": "Type gebeurtenis is vereist",
        "sensorIdMappingRequired": "Veldtoewijzing voor sensor_id is vereist - het systeem moet de sensor kunnen identificeren",
        "binarySensorRequired": "Gebruik een binary_sensor-entiteit voor alarmingangen"
      },
      "externalEventHelp": "Wijs eigen HA-gebeurtenistypen toe aan de alarmpijplijn door te bepalen welke velden van een binnenkomende gebeurtenis overeenkomen met sensor_id, naam, type en status. Niet-toegewezen velden gebruiken veilige terugvalwaarden.",
      "noExternalEventSources": "Geen externe gebeurtenisbronnen ingesteld.",
      "externalSources": {
        "notes": {
          "sensorId": "Identificeert de sensor",
          "sensorName": "Leeg gebruikt de sensor-ID",
          "state": "Bijvoorbeeld motion of open; mag leeg zijn",
          "time": "Leeg gebruikt de huidige tijd",
          "unused": "Wordt bij de gebeurtenis opgeslagen, maar niet door het alarm gebruikt"
        },
        "add": "Externe gebeurtenisbron toevoegen",
        "edit": "Externe gebeurtenisbron bewerken"
      },
      "sections": {
        "integratedRfBridge": "Sensoren van de geïntegreerde RF Bridge",
        "integratedRfBridgeDesc": "Sensoren die horen bij de koppeling en import van de geïntegreerde RF Bridge.",
        "mqtt": "MQTT-sensoren",
        "mqttDesc": "Sensoren die worden aangestuurd door generieke MQTT-sensor_event-payloads of MQTT-koppelingen met een statustopic per sensor.",
        "haEntity": "Sensoren van HA-entiteiten",
        "haEntityDesc": "Home Assistant-binary_sensor-entiteiten die als alarmingang zijn gekoppeld.",
        "custom": "Eigen sensoren",
        "customDesc": "Handmatige sensoren, plaatsaanduidingen, testsensoren of sensoren van externe integraties die niet bij een speciale bronbeheerder horen.",
        "unmanaged": "Onbeheerde sensoren",
        "unmanagedDesc": "Sensoren met een activiteitsgeschiedenis maar zonder beheerd record.",
        "externalNormalization": "Normalisatie van externe gebeurtenissen",
        "externalNormalizationDesc": "Wijs eigen Home Assistant-gebeurtenistypen toe aan de alarmpijplijn door te bepalen welke velden van een binnenkomende gebeurtenis overeenkomen met sensor-ID, naam, type, status en gebeurtenis."
      },
      "empty": {
        "noRfBridgeSensors": "Geen sensoren van de geïntegreerde RF Bridge. Koppel of importeer sensoren via het tabblad RF Bridge.",
        "noMqttSensors": "Nog geen MQTT-sensoren.",
        "noHaEntitySensors": "Geen sensoren van HA-entiteiten. Voeg er een toe via Apparaten -> Alarmingangen.",
        "noCustomSensors": "Nog geen eigen sensoren."
      },
      "warnings": {
        "rfBridgeDisabled": "De geïntegreerde RF Bridge is uitgeschakeld. Bestaande RF-sensoren blijven beschikbaar voor geschiedenis, zones en instellingen, maar live RF-verwerking is uitgeschakeld.",
        "mqttDisabled": "De MQTT-bridge is uitgeschakeld. Bestaande MQTT-sensoren blijven opgeslagen maar ontvangen geen MQTT-updates."
      },
      "details": {
        "genericMqttSensorEvent": "Generieke MQTT-bron sensor_event",
        "entity": "Entiteit",
        "rfBridgeBinding": "Koppeling met RF Bridge",
        "sourceHint": "Bron",
        "format": "Indeling"
      },
      "badges": {
        "haEntityExposed": "HA-entiteit beschikbaar gesteld",
        "internalOnly": "Alleen intern"
      },
      "delete": {
        "title": "Sensor verwijderen",
        "description": "{{name}} ({{id}}) en al zijn actieve koppelingen permanent verwijderen.",
        "dependencies": "Betrokken actieve configuratie",
        "bindingsRemoved": "{{count}} koppelingen worden verwijderd.",
        "bindingsRemoved_one": "{{count}} koppeling wordt verwijderd.",
        "membershipsRemoved": "{{count}} zone- of modus-lidmaatschappen worden verwijderd.",
        "membershipsRemoved_one": "{{count}} zone- of modus-lidmaatschap wordt verwijderd.",
        "rulesDisabled": "{{count}} regels voor sensormeldingen of recepten worden uitgeschakeld.",
        "rulesDisabled_one": "{{count}} regel voor sensormeldingen of recepten wordt uitgeschakeld.",
        "historyPreserved": "Eerdere activiteit en analyses blijven leesbaar.",
        "releaseId": "Sensor-ID {{id}} komt direct weer beschikbaar voor hergebruik.",
        "confirm": "Sensor verwijderen",
        "success": "{{name}} verwijderd. ID {{id}} is nu beschikbaar.",
        "failed": "De sensor kon niet worden verwijderd.",
        "instanceMismatch": "Deze sensor is gewijzigd nadat het dialoogvenster werd geopend. Vernieuw voordat je hem verwijdert.",
        "idNowAvailable": "ID {{id}} is nu beschikbaar."
      },
      "help": {
        "openAria": "Help voor Sensoren openen",
        "links": {
          "unmanaged": "Onbeheerde activiteitsbronnen bekijken",
          "custom": "Hoe eigen sensoren werken",
          "ha": "Hoe sensoren van Home Assistant-entiteiten werken",
          "rf": "Hoe eigendom van RF-sensoren werkt",
          "mqtt": "Hoe MQTT-sensorkoppelingen werken",
          "externalEvents": "Hoe normalisatie van externe gebeurtenissen werkt"
        },
        "panelDescription": "Beheer de identiteit van sensoren, bronkoppelingen, deelname aan het alarm en diagnostiek voor RF, MQTT, Home Assistant en eigen integraties."
      },
      "modern": {
        "actions": {
          "openRf": "RF Bridge openen",
          "openMqtt": "MQTT Manager openen",
          "openZones": "Zones openen",
          "openModes": "Modi openen",
          "openAlerts": "Sensormeldingen openen",
          "more": "Meer sensoracties",
          "expand": "Sensordetails uitklappen",
          "configure": "Configureren",
          "addMapping": "Toewijzing toevoegen",
          "collapse": "Sensordetails inklappen",
          "splitCameraChannel": "Sensor afsplitsen",
          "channelSplit": "De detectie is naar een eigen sensor verplaatst. Wijs de zone ervan toe onder Zones."
        },
        "filters": {
          "all": "Alle",
          "custom": "Aangepast",
          "unmanaged": "Onbeheerd",
          "source": "Filteren op bron",
          "status": "Filteren op status",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "event_mappings": "Gebeurtenistoewijzingen",
          "camera": "Camera"
        },
        "details": {
          "zone": "Zone",
          "origin": "Herkomst",
          "policy": "Beleid",
          "bindings": "Koppelingen",
          "currentState": "Huidige status",
          "sourceBinding": "Bron en koppeling",
          "participation": "Deelname aan het alarm",
          "zoneModes": "Impact op zone en modi",
          "identity": "Identiteit en deelname",
          "normalPolicy": "Normale deelname aan het alarm",
          "bindingHealth": "Status van koppeling",
          "activeModes": "Actief in modi"
        },
        "title": "Sensoren",
        "summary": {
          "disabled": "Uitgeschakeld",
          "unassigned": "Niet toegewezen",
          "attention": "Aandacht nodig",
          "total": "Beheerde sensoren",
          "label": "Sensoroverzicht",
          "enabled": "Ingeschakeld",
          "alertOnly": "Alleen melden"
        },
        "status": {
          "disabled": "Uitgeschakeld",
          "unassigned": "Niet toegewezen",
          "all": "Alle statussen",
          "needs_attention": "Aandacht nodig",
          "enabled": "Ingeschakeld",
          "alert_only": "Alleen melden"
        },
        "addSensor": "Sensor toevoegen",
        "badges": {
          "unassigned": "Niet toegewezen",
          "alertOnly": "Alleen melden"
        },
        "groups": {
          "mqtt": {
            "title": "MQTT-sensoren",
            "description": "Sensoren die worden aangestuurd door generieke MQTT-gebeurtenissen of koppelingen met statustopics."
          },
          "custom": {
            "title": "Eigen sensoren",
            "description": "Handmatige sensoren en sensoren van externe integraties die rechtstreeks door RUBISE worden beheerd."
          },
          "unmanaged": {
            "title": "Onbeheerde sensoren",
            "description": "Activiteitsrecords die nog geen beheerde sensoridentiteit hebben."
          },
          "attention": "{{count}} hebben aandacht nodig",
          "attention_one": "{{count}} heeft aandacht nodig",
          "ha_entity": {
            "title": "Sensoren uit Home Assistant-entiteiten",
            "description": "Home Assistant-entiteiten die als alarmingang zijn gekoppeld."
          },
          "integrated_rf_bridge": {
            "title": "Sensoren van de geïntegreerde RF Bridge",
            "description": "Gekoppelde sensoren van de geïntegreerde RF Bridge."
          },
          "event_mappings": {
            "title": "Normalisatie van externe gebeurtenissen",
            "description": "Toewijzingen die eigen Home Assistant-gebeurtenissen omzetten in genormaliseerde sensoractiviteit."
          },
          "count": "{{count}} items",
          "count_one": "{{count}} item",
          "camera": {
            "title": "Camerasensoren",
            "description": "Cameradetecties die via de centrale sensorpijplijn worden beheerd."
          }
        },
        "addFromHa": "Toevoegen vanuit Home Assistant",
        "pairRf": "RF-sensor koppelen",
        "search": "Sensoren zoeken",
        "addMqtt": "MQTT-sensor toevoegen",
        "health": {
          "healthy": "Koppeling in orde",
          "available": "Entiteit beschikbaar",
          "manual": "Geen automatische koppeling",
          "missingBinding": "Vereiste koppeling ontbreekt",
          "sourceUnavailable": "Bron niet beschikbaar",
          "deviceIssue": "Apparaat heeft aandacht nodig"
        },
        "addCustom": "Eigen sensor toevoegen",
        "lastActivity": "Laatste activiteit: {{value}}",
        "empty": {
          "noMatchesTitle": "Geen overeenkomende sensoren",
          "noMappings": "Geen externe gebeurtenistoewijzingen komen overeen met de huidige filters.",
          "noUnmanaged": "Geen onbeheerde activiteitsrecords komen overeen met de huidige filters.",
          "noMatches": "Wijzig de zoekopdracht of filters, of voeg een sensor voor deze bron toe."
        },
        "subtitle": "Beheer de identiteit van sensoren, bronkoppelingen, deelname aan het alarm, zones, activiteit en diagnostiek."
      },
      "guidedTest": {
        "setup": {
          "presets": "Snelle testvoorinstellingen",
          "zones": "Zones",
          "sensors": "Sensoren",
          "phases": "Testfasen",
          "namePlaceholder": "Installatietest",
          "noMode": "Geen referentiemodus",
          "session": "Testsessie instellen",
          "mode": "Referentie-inschakelmodus",
          "acknowledge": "Ik begrijp dat dit een schaduwtest is en dat het echte alarm uitgeschakeld blijft.",
          "readers": "Lezers van toegangsmiddelen",
          "notificationTarget": "Meldingsbestemming",
          "credentials": "Toegangsmiddelen en lezers",
          "actionTargets": "Actie- en sirenebestemmingen",
          "outputs": "Meldingen en uitgangen",
          "credentialsHelp": "Kies de echte toegangsmiddelen en lezers die tijdens de schaduwsessie mogen worden aangeboden.",
          "outputsHelp": "Kies optionele meldings- en uitgangsbestemmingen. Meldingen gebruiken de normale verzendroute. Een gekozen uitgang wordt pas uitgevoerd na expliciete bevestiging en autorisatie met de PIN-code van een beheerder.",
          "name": "Naam van de sessie",
          "duration": "Duur van de sessie",
          "sessionType": "Type sessie"
        },
        "metrics": {
          "passed": "Geslaagd",
          "attention": "Aandacht nodig",
          "credentials": "Waargenomen toegangsmiddelen",
          "total": "Gekozen",
          "progress": "Voortgang"
        },
        "actions": {
          "testOutput": "Gerichte test uitvoeren",
          "rehearseDelays": "Schaduwrepetitie van vertragingen uitvoeren",
          "adminPin": "PIN-code van beheerder",
          "pause": "Onderbreken",
          "start": "Test starten",
          "finish": "Test afronden",
          "sessions": "Testsessies",
          "inaccessible": "Markeren als ontoegankelijk",
          "needsReview": "Controle nodig",
          "retest": "Opnieuw testen",
          "run": "Begeleide test uitvoeren",
          "resume": "Hervatten",
          "skip": "Overslaan",
          "sendNotification": "Testmelding verzenden",
          "liveTitle": "Gerichte live-test van uitgang",
          "none": "Voor deze sessie is geen actie- of sirenebestemming gekozen.",
          "confirmOutput": "Een gerichte live-test van {target} uitvoeren? Het gekozen apparaat kan schakelen, geluid maken of bewegen. De alarmstatus verandert niet.",
          "liveWarning": "Deze optionele test kan het gekozen apparaat activeren. Hiervoor is expliciete bevestiging en de PIN-code van een beheerder nodig. De test schakelt RUBISE nooit in of uit."
        },
        "tabs": {
          "reports": "Rapporten",
          "session": "Testsessie"
        },
        "events": "Waargenomen gebeurtenissen",
        "phases": {
          "credentials": "Test van toegangsmiddelen",
          "notifications": "Controle van meldingen",
          "actions": "Controle van acties en uitgangen",
          "walk_test": "Looptest van sensoren",
          "delays": "Controle van vertragingen",
          "review": "Eindcontrole"
        },
        "title": "Begeleide alarmtest",
        "session": {
          "expires": "Sessie verloopt {{value}}"
        },
        "phaseResult": {
          "reviewed": "Bekeken in schaduwmodus; gecontroleerde live-bevestiging kan nog nodig zijn.",
          "inaccessible": "Kon tijdens deze sessie niet veilig worden bereikt."
        },
        "waiting": "Wachten op fysieke sensoractiviteit...",
        "reports": {
          "empty": "Er zijn nog geen rapporten van begeleide tests beschikbaar.",
          "json": "JSON downloaden",
          "csv": "CSV downloaden"
        },
        "shadow": {
          "title": "Schaduwtest: het echte alarm blijft uitgeschakeld",
          "body": "Gekozen fysieke sensor- en toegangsmiddelgebeurtenissen worden waargenomen zonder een ingangsvertraging te starten, het alarm te activeren, recepten uit te voeren of hardware aan te sturen."
        },
        "notReady": "De test kan pas starten als de gereedheidscontroles zijn geslaagd.",
        "errors": {
          "acknowledge": "Bevestig de veiligheidsbeperking van de schaduwtest voordat je start.",
          "popupBlocked": "De browser heeft het afdrukvenster geblokkeerd. Sta pop-ups toe voor Home Assistant en probeer het opnieuw."
        },
        "phaseHelp": {
          "review": "Bevestig resultaten, beperkingen en vervolgwerk voordat je het rapport afrondt.",
          "delays": "Bekijk de ingangs- en uitgangstiming van de gekozen modus zonder een live aftelling te starten.",
          "actions": "Bekijk de uitgangen van sirenes, relais, MQTT, ESPHome en recepten. Deze schaduwsessie activeert ze niet.",
          "notifications": "Bekijk de routering en gebruik de bestaande gecontroleerde meldingstest wanneer verificatie van de verzending nodig is.",
          "credentials": "Bied goedgekeurde toegangsmiddelen aan via hun normale lezers. De scan wordt waargenomen, maar er wordt geen alarmactie uitgevoerd.",
          "walk_test": "Activeer elke gekozen fysieke sensor. Contacten moeten worden geopend en gesloten; bewegingssensoren hebben één activering nodig."
        },
        "subtitle": "Controleer sensoren, toegangsmiddelen, vertragingen, meldingen en uitgangen in een gecontroleerde schaduwsessie.",
        "status": {
          "passed": "Geslaagd",
          "needs_review": "Controle nodig",
          "skipped": "Overgeslagen",
          "active": "Actief",
          "paused": "Onderbroken",
          "cancelled": "Geannuleerd",
          "expired": "Verlopen",
          "failed": "Mislukt",
          "unavailable": "Niet beschikbaar",
          "denied": "Geweigerd",
          "waiting": "Wachten",
          "starting": "Wordt gestart",
          "recognized": "Herkend",
          "in_progress": "Bezig",
          "inaccessible": "Ontoegankelijk",
          "completed": "Voltooid",
          "idle": "Niet actief"
        },
        "event": {
          "start": "Test gestart",
          "resume": "Test hervat",
          "cancel": "Test geannuleerd",
          "skip": "Sensor overgeslagen",
          "phase_result": "Fasenresultaat vastgelegd",
          "retest_sensor": "Hertest van sensor gestart",
          "sensor_observed": "Fysieke sensor waargenomen",
          "needs_review": "Sensor gemarkeerd voor controle",
          "observation_ignored": "Onveilige waarneming genegeerd",
          "inaccessible": "Sensor gemarkeerd als ontoegankelijk",
          "out_of_scope_sensor_observed": "Sensor buiten bereik veilig waargenomen",
          "pause": "Test onderbroken",
          "finish": "Test afgerond",
          "credential_observed": "Toegangsmiddel waargenomen"
        },
        "unknownReader": "Onbekende lezer",
        "confirm": {
          "finish": "Deze begeleide test afronden en het rapport maken?",
          "cancel": "Deze begeleide test annuleren? Al verzamelde waarnemingen blijven in het rapport staan.",
          "finishIncomplete": "{{count}} gekozen sensoren zijn nog niet voltooid. De test afronden en ze registreren als aandacht vereisend?",
          "finishIncomplete_one": "{{count}} gekozen sensor is nog niet voltooid. De test afronden en hem registreren als aandacht vereisend?"
        },
        "credentials": {
          "waiting": "Bied een echt toegangsmiddel aan bij een geconfigureerde lezer. De herkenning wordt vastgelegd, maar er wordt geen alarmactie uitgevoerd."
        },
        "presets": {
          "credentials": "Toegangsmiddelen en lezers",
          "full_installation": "Volledige installatie",
          "sensors": "Alle alarmsensoren",
          "notifications": "Alleen meldingen",
          "actions": "Alleen sirenes en acties"
        },
        "sessionTypes": {
          "selected_sensors": "Gekozen sensoren",
          "selected_zones": "Gekozen zones",
          "full_installation": "Volledige installatie",
          "failed_items_retest": "Mislukte onderdelen opnieuw testen",
          "post_maintenance": "Controle na onderhoud"
        },
        "delays": {
          "exit": "Uitgangsvertraging",
          "entry": "Ingangsvertraging",
          "trigger": "Activeringsvertraging",
          "mode": "Referentiemodus",
          "noMode": "Kies bij het maken van de sessie een referentiemodus om de timingconfiguratie ervan te repeteren."
        },
        "readiness": {
          "warningTitle": "Gereedheidswaarschuwing",
          "session_already_active": "Er is al een begeleide testsessie actief.",
          "alarm_not_disarmed": "Schakel het alarm uit voordat je een begeleide test start.",
          "system_restore_active": "Wacht tot het systeemherstel is afgerond.",
          "rf_pairing_active": "RF-koppeling is actief en kan de waarnemingen van sensoren beïnvloeden.",
          "sos_incident_active": "Sluit het actieve SOS- of dwangincident af voordat je test.",
          "alarm_transition_or_incident_active": "Wacht tot de actieve alarmovergang of het incident is afgerond.",
          "credential_enrollment_active": "Het registreren van toegangsmiddelen is actief en kan de waarnemingen van toegangsmiddelen beïnvloeden."
        },
        "notifications": {
          "none": "Voor deze sessie is geen meldingsbestemming gekozen."
        }
      },
      "mqttHealth": {
        "turnOn": "Inschakelen",
        "online": "Online",
        "offline": "Offline",
        "silent": "Stil",
        "tamper": "Sabotage",
        "connection": "Verbinding",
        "unknown": "Onbekend",
        "batteryLabel": "Batterij",
        "refresh": "Vernieuwen",
        "signal": "Signaal",
        "lastMessage": "Laatste bericht",
        "state": "Status: {{value}}",
        "title": "MQTT-apparaat",
        "recent": "Recente berichten",
        "battery": "Batterij {{value}}%",
        "subscribed": "Luistert naar topic",
        "batteryLow": "Batterij bijna leeg {{value}}%",
        "importZigbee2mqtt": "Importeren uit Zigbee2MQTT",
        "notReported": "Niet gemeld door het apparaat",
        "listenFailed": "Kon niet beginnen met luisteren.",
        "listen": "Luisteren naar het volgende bericht",
        "listening": "Luistert 2 minuten. Activeer nu de sensor.",
        "noRecent": "Geen recente berichten. Gebruik Luisteren en activeer daarna de sensor.",
        "inputOff": "MQTT-sensorinvoer staat uit. MQTT-sensoren worden genegeerd totdat die aan staat."
      }
    },
    "sensorAlerts": {
      "title": "Sensormeldingen",
      "rules": "Regels",
      "addRule": "Regel toevoegen",
      "enable": "Sensormeldingen inschakelen",
      "enableDescription": "Stuur meldingen wanneer afzonderlijke sensoren activeren buiten een alarm om",
      "noRules": "Geen regels ingesteld. Voeg een regel toe om meldingen van afzonderlijke sensoren te ontvangen.",
      "addRuleDialog": "Regel voor sensormelding toevoegen",
      "editRuleDialog": "Regel voor sensormelding bewerken",
      "deleteRule": "Regel verwijderen",
      "monitoring": {
        "title": "Meldingen van binaire Home Assistant-sensoren",
        "description": "Meldingen van binaire Home Assistant-sensoren waarschuwen je wanneer geselecteerde sensoren activiteit detecteren, ook als het alarm is uitgeschakeld. Ze activeren het alarm niet en wijzigen de alarmstatus niet.",
        "notAlarm": "Meldingen van binaire Home Assistant-sensoren staan los van het inschakelen van het alarm. Ze sturen meldingen en gebeurtenissen, maar activeren het alarm niet."
      },
      "tabs": {
        "rules": "Regels",
        "active": "Recente meldingen",
        "settings": "Instellingen"
      },
      "actions": {
        "addRule": "Meldingsregel toevoegen",
        "addMonitoringAlert": "Melding van binaire Home Assistant-sensor toevoegen",
        "addRuleShort": "Regel toevoegen",
        "test": "Testen",
        "edit": "Bewerken",
        "delete": "Verwijderen",
        "acknowledge": "Bevestigen",
        "mute": "1 uur dempen",
        "muteUntilCleared": "Dempen tot weer in rust",
        "save": "Opslaan",
        "cancel": "Annuleren",
        "createAlert": "Melding aanmaken",
        "selectSensors": "Sensoren selecteren",
        "selectZones": "Zones selecteren",
        "selectTargets": "Bestemmingen selecteren",
        "advancedSettings": "Geavanceerde instellingen",
        "saveSelection": "Selectie opslaan",
        "saveTargets": "Bestemmingen opslaan",
        "saveAdvanced": "Geavanceerde instellingen opslaan",
        "addSensorAlert": "Meldingsregel toevoegen",
        "refreshHelp": "Regels voor sensormeldingen en de status van recente meldingen opnieuw laden"
      },
      "dialog": {
        "addTitle": "Sensormelding toevoegen",
        "editTitle": "Sensormelding bewerken",
        "subtitle": "Stuur een melding wanneer geselecteerde sensoren of zones actief worden. Dit activeert het alarm niet.",
        "selectSensorsTitle": "Sensoren selecteren",
        "selectTargetsTitle": "Meldingsbestemmingen selecteren",
        "advancedTitle": "Geavanceerde instellingen",
        "selectMonitoringSensorsTitle": "Bewakingssensoren selecteren"
      },
      "alertTypes": {
        "default": {
          "title": "Standaard - elke sensoractiviteit",
          "description": "Melden wanneer geselecteerde sensoren veranderen of actief worden."
        },
        "activity": {
          "title": "Activiteit gedetecteerd",
          "description": "Voor sensoren voor beweging, bezetting, trilling, aanwezigheid en geluid."
        },
        "opened": {
          "title": "Deur/raam geopend",
          "description": "Voor sensoren van deuren, ramen, poorten, garagedeuren en brievenbussen."
        },
        "leftOpen": {
          "title": "Open gelaten",
          "description": "Melden als een deur, raam, poort of garagedeur te lang open blijft."
        },
        "safety": {
          "title": "Veiligheid gemeld",
          "description": "Voor sensoren voor waterlekkage, rook, CO, gas, hitte en veiligheid."
        },
        "deviceHealth": {
          "title": "Apparaat heeft aandacht nodig",
          "description": "Voor sensoren met een lege batterij, sabotage, een probleem, die niet beschikbaar zijn of verouderde gegevens geven."
        },
        "unavailable": {
          "title": "Sensor niet beschikbaar",
          "description": "Melden als geselecteerde sensoren niet beschikbaar blijven."
        },
        "silent": {
          "title": "Sensor te lang stil",
          "description": "Melden als geselecteerde sensoren te lang niets hebben doorgegeven."
        },
        "custom": {
          "title": "Eigen binaire melding",
          "description": "Kies zelf het activeringsgedrag."
        }
      },
      "steps": {
        "template": "Sjabloon kiezen"
      },
      "fields": {
        "ruleName": "Naam van de regel",
        "sensors": "Sensoren",
        "targets": "Bestemmingen",
        "zones": "Zones",
        "eventTypes": "Soorten gebeurtenissen",
        "onlySpecificModes": "Alleen in bepaalde modi",
        "notifyGroups": "Groepen waarschuwen",
        "notifySpecificDevices": "Specifieke apparaten waarschuwen",
        "cooldown": "Wachttijd",
        "cooldownSeconds": "Wachttijd (seconden)",
        "ruleEnabled": "Regel ingeschakeld",
        "sensor": "Sensor",
        "trigger": "Trigger",
        "duration": "Duur (seconden)",
        "noActivityDuration": "Duur zonder activiteit (seconden)",
        "notificationGroups": "Meldingsgroepen",
        "repeat": "Meldingen herhalen",
        "repeatInterval": "Herhalingsinterval",
        "notifyOnClear": "Melden wanneer weer in rust",
        "title": "Naam van de melding",
        "message": "Eigen bericht",
        "messagePreview": "Voorbeeld van het bericht",
        "fireEvents": "Home Assistant-gebeurtenissen activeren",
        "defaultGroup": "Standaardmeldingsgroep",
        "showAcknowledged": "Bevestigde meldingen tonen",
        "severity": "Ernst",
        "category": "Categorie",
        "alertType": "Soort melding",
        "searchSensors": "Sensoren zoeken...",
        "notify": "Melden",
        "summary": "Samenvatting",
        "advancedOptions": "Geavanceerde opties",
        "notifyWhen": "Melden wanneer",
        "waitBeforeNotifying": "Wachten voor het melden",
        "activeStates": "Actieve statussen",
        "clearStates": "Statussen van rust",
        "alarmStateCondition": "Alleen als het alarm is",
        "groups": "Groepen",
        "mobileDevices": "Mobiele apparaten",
        "customEventTargets": "Bestemmingen voor eigen gebeurtenissen",
        "sendTo": "Sturen naar",
        "off": "Uit",
        "source": "Bron",
        "schedule": "Schema",
        "searchZones": "Zones zoeken",
        "devices": "Apparaten",
        "modeFilter": "Modusfilter",
        "searchMonitoringSensors": "Bewakingssensoren zoeken",
        "unknownBinaryClass": "Onbekende binaire klasse"
      },
      "types": {
        "specificSensors": "Specifieke sensoren",
        "zone": "Zone"
      },
      "eventTypes": {
        "any": "Elke gebeurtenis",
        "motion": "Beweging",
        "contact": "Contact (open/dicht)",
        "signal": "Signaal verloren",
        "vibration": "Trilling",
        "smoke": "Rook",
        "co": "CO",
        "water": "Water",
        "activity": "Activiteit"
      },
      "categories": {
        "activity": "Activiteit",
        "safety": "Veiligheid",
        "maintenance": "Onderhoud",
        "perimeter": "Omtrek",
        "deviceHealth": "Apparaatstatus",
        "custom": "Eigen"
      },
      "severity": {
        "info": "Info",
        "warning": "Waarschuwing",
        "critical": "Kritiek",
        "emergency": "Noodgeval"
      },
      "templates": {
        "activityDetected": {
          "title": "Activiteit gedetecteerd",
          "description": "Gebruik voor activiteit van beweging, bezetting, trilling, geluid of aanwezigheid."
        },
        "opened": {
          "title": "Deur/raam geopend",
          "description": "Gebruik voor deuren, ramen, openingen en garagedeuren."
        },
        "leftOpen": {
          "title": "Open gelaten",
          "description": "Melden als een deur, raam of opening een tijd lang actief blijft."
        },
        "waterLeak": {
          "title": "Waterlek",
          "description": "Kritieke melding voor lek- of vochtsensoren."
        },
        "smokeFire": {
          "title": "Rook / brand",
          "description": "Noodmelding voor rook- of hittesensoren."
        },
        "coGas": {
          "title": "CO / gas",
          "description": "Noodmelding voor koolmonoxide- of gassensoren."
        },
        "tamperDetected": {
          "title": "Sabotage gedetecteerd",
          "description": "Kritieke melding voor sabotage- of probleemsensoren."
        },
        "batteryLow": {
          "title": "Batterij bijna leeg",
          "description": "Onderhoudsmelding voor batterij- of probleemsensoren."
        },
        "sensorUnavailable": {
          "title": "Sensor niet beschikbaar",
          "description": "Waarschuw als een binaire Home Assistant-sensor niet beschikbaar blijft."
        },
        "sensorSilent": {
          "title": "Sensor te lang stil",
          "description": "Waarschuw als een beheerde sensor of binaire sensor te lang niets heeft doorgegeven."
        },
        "customBinary": {
          "title": "Eigen melding van binaire Home Assistant-sensor",
          "description": "Maak een eigen melding voor beheerde sensoren of binary_sensor-entiteiten."
        }
      },
      "triggers": {
        "becomesActive": "Sensor wordt actief",
        "staysActive": "Sensor blijft een tijd lang actief",
        "becomesInactive": "Sensor wordt inactief",
        "anyChange": "Sensor wijzigt van status",
        "unavailableFor": "Sensor is niet beschikbaar",
        "noActivityFor": "Sensor heeft een tijd lang niets doorgegeven"
      },
      "durations": {
        "immediately": "Onmiddellijk",
        "seconds30": "30 seconden",
        "minute1": "1 minuut",
        "minutes5": "5 minuten",
        "minutes10": "10 minuten",
        "minutes30": "30 minuten",
        "hour1": "1 uur",
        "hours24": "24 uur",
        "custom": "Eigen"
      },
      "summary": {
        "selectedSensor": "Geselecteerde sensor",
        "selectedSensors": "Geselecteerde sensoren",
        "noSensorsSelected": "0 geselecteerd",
        "noTargetsSelected": "Geen bestemmingen geselecteerd",
        "oneSensor": "1 sensor",
        "sensorCount": "{{count}} sensoren",
        "sensorCount_one": "{{count}} sensor",
        "targetCount": "{{count}} bestemmingen",
        "targetCount_one": "{{count}} bestemming",
        "zoneCount": "{{count}} zones",
        "zoneCount_one": "{{count}} zone",
        "default": "{{sensor}} waarschuwt {{targets}} wanneer activiteit wordt gedetecteerd.",
        "activity": "{{sensor}} waarschuwt {{targets}} wanneer activiteit wordt gedetecteerd.",
        "opened": "{{sensor}} waarschuwt {{targets}} wanneer deze opent.",
        "leftOpen": "{{sensor}} waarschuwt {{targets}} als deze {{duration}} open blijft.",
        "safety": "{{sensor}} waarschuwt {{targets}} wanneer een veiligheidsprobleem wordt gedetecteerd.",
        "deviceHealth": "{{sensor}} waarschuwt {{targets}} wanneer het apparaat aandacht nodig heeft.",
        "unavailable": "{{sensor}} waarschuwt {{targets}} als deze niet beschikbaar blijft.",
        "silent": "{{sensor}} waarschuwt {{targets}} als deze {{duration}} niets heeft doorgegeven.",
        "custom": "{{sensor}} waarschuwt {{targets}} met de geselecteerde trigger.",
        "binarySensorWithSeverity": "{{sensors}} binaire sensor(en) -> {{targets}} bestemming(en) · {{severity}}",
        "managedSensorWithSeverity": "{{sensors}} beheerde sensor(en) -> {{targets}} bestemming(en) · {{severity}}",
        "zoneWithSeverity": "{{sensors}} zone(s) -> {{targets}} bestemming(en) · {{severity}}"
      },
      "conditions": {
        "always": "Altijd",
        "disarmedOnly": "Alleen als uitgeschakeld",
        "armedOnly": "Alleen als ingeschakeld",
        "selectedStates": "Geselecteerde alarmstatussen"
      },
      "discovery": {
        "recommended": "Aanbevolen Home Assistant-sensoren",
        "rubiseManaged": "Door RUBISE beheerde sensoren",
        "sourceManaged": "RF Bridge- / MQTT-sensoren",
        "otherBinary": "Andere binaire Home Assistant-sensoren",
        "usesDevicesDiscovery": "Detectie van kandidaten hergebruikt het gegevensmodel van de weergave Apparaten.",
        "custom": "Eigen",
        "recommendedManaged": "Aanbevolen beheerde sensoren",
        "recommendedBinary": "Aanbevolen binaire sensoren",
        "securityBinary": "Binaire beveiligingssensoren",
        "deviceHealthBinary": "Binaire sensoren voor apparaatstatus",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "HA-entiteit"
      },
      "help": {
        "numericThresholds": "Voor temperatuur, vochtigheid, CO2 of andere numerieke drempels maak je eerst een drempel- of sjabloon-binary_sensor in Home Assistant en voeg je die hier toe.",
        "binaryOnly": "Home Assistant-entiteitsbestemmingen zijn in deze versie beperkt tot binary_sensor, maar meldingen van binaire Home Assistant-sensoren kunnen ook rechtstreeks door RUBISE beheerde sensoren bewaken.",
        "canAlsoTriggerAlarm": "Dit voegt alleen meldingen toe. Als een beheerde sensor ook in Zones wordt gebruikt, kan deze het alarm nog steeds activeren wanneer het is ingeschakeld.",
        "numericSensorsUnsupported": "Numerieke sensoren worden nog niet ondersteund voor meldingen van binaire Home Assistant-sensoren.",
        "safetyBinarySensor": "Veiligheidssensoren gebruiken meestal best de ernst Kritiek of Noodgeval.",
        "severityBehavior": "De ernst bepaalt het meldingsgedrag van de geselecteerde bestemmingen.",
        "notificationOnly": "Sensormeldingen sturen alleen meldingen en gebeurtenissen. Ze activeren het alarm niet.",
        "rulesIntro": "Sensormeldingen waarschuwen geselecteerde bestemmingen wanneer sensoren of zones actief worden. Ze werken ook als het alarm is uitgeschakeld en activeren het alarm nooit.",
        "recentAlerts": "Recente activeringen van sensormeldingen verschijnen hier. Je voegt op dit tabblad zelf geen meldingen toe."
      },
      "sourceTypes": {
        "sensorRule": "Sensorregel",
        "zoneRule": "Zoneregel",
        "binaryRule": "Regel voor binaire sensor",
        "managedSensors": "Beheerde sensoren",
        "zones": "Zones",
        "homeAssistantBinarySensors": "Binaire Home Assistant-sensoren"
      },
      "schedule": {
        "always": "Altijd actief",
        "scheduled": "Gepland",
        "disabled": "Uitgeschakeld",
        "from": "Actief vanaf",
        "to": "Actief tot",
        "timezone": "Tijd van het schema",
        "scheduledRange": "Gepland {{start}}-{{end}}",
        "overnightHelp": "Nachtelijke bereiken worden ondersteund. Bijvoorbeeld: 22:00 tot 06:00 begint op de geselecteerde dag en loopt door tot de volgende ochtend."
      },
      "zonePicker": {
        "title": "Zones selecteren",
        "subtitle": "Zoneregels omvatten automatisch de sensoren die op dat moment aan elke geselecteerde zone zijn toegewezen.",
        "sensorCount": "{{count}} sensoren",
        "sensorCount_one": "{{count}} sensor",
        "emptyWarning": "Aan deze zone zijn geen sensoren toegewezen.",
        "emptyBadge": "Lege zone"
      },
      "preview": {
        "willNotify": "Waarschuwt:"
      },
      "empty": {
        "noSensors": "Geen sensoren gevonden",
        "noRulesTitle": "Nog geen regels voor sensormeldingen",
        "noRulesBody": "Maak meldingen voor beweging, deuren, lekkages, rook, batterij, sabotage of niet-beschikbare sensoren. Sensormeldingen sturen meldingen, ook als het alarm is uitgeschakeld.",
        "noRules": "Er zijn geen regels voor meldingen van binaire Home Assistant-sensoren ingesteld. Voeg een regel toe om meldingen van geselecteerde sensoren te ontvangen, ook als het alarm is uitgeschakeld.",
        "noActiveAlerts": "Geen recente sensormeldingen.",
        "noRecentAlertsTitle": "Geen recente sensormeldingen.",
        "noRecentAlertsBody": "Wanneer een regel voor sensormeldingen wordt geactiveerd, verschijnt die hier met regel, sensor, ernst, bestemming en tijd."
      },
      "status": {
        "active": "actief",
        "critical": "kritiek",
        "acknowledged": "bevestigd"
      },
      "validation": {
        "ruleNameRequired": "Naam van de regel is verplicht",
        "selectSensor": "Selecteer minstens één sensor",
        "selectZone": "Selecteer minstens één zone",
        "selectEventType": "Selecteer minstens één soort gebeurtenis",
        "selectTarget": "Selecteer minstens één meldingsbestemming",
        "invalidSchedule": "Corrigeer het tijdbereik van het schema.",
        "invalidCooldown": "Voer een wachttijd in van 0 tot 86400 seconden."
      },
      "description": "Stuur meldingen van geselecteerde sensoren, ook als het alarm is uitgeschakeld.",
      "saved": "Sensormelding opgeslagen.",
      "alertSent": "Testmelding verstuurd.",
      "confirmDelete": "Deze regel voor sensormeldingen verwijderen?",
      "sections": {
        "managed": "Beheerde sensoren",
        "binary": "Binaire Home Assistant-sensoren"
      },
      "sources": {
        "managed": "Beheerde sensoren",
        "managedShort": "Beheerd",
        "binary": "Binaire Home Assistant-sensoren",
        "binaryShort": "Binair (HA)",
        "zone": "Zones",
        "zoneShort": "Zone"
      },
      "cooldowns": {
        "none": "Geen wachttijd"
      },
      "alertOnly": {
        "label": "Modus alleen melden",
        "badge": "Alleen melden",
        "help": "Verplaats geselecteerde beheerde sensoren naar een zone die alleen meldt en niet activeert. Ze kunnen sensormeldingen sturen, maar activeren vanuit die zone het hoofdalarm niet.",
        "zoneName": "Sensoren die alleen melden",
        "unassignWhenUnchecked": "Als dit niet is aangevinkt, kan RUBISE de geselecteerde beheerde sensoren uit de zone voor alleen melden verwijderen en ze niet toegewezen laten.",
        "confirmTitle": "Sensoren verplaatsen naar alleen melden?",
        "confirmMessage": "Sommige geselecteerde sensoren zijn aan alarmzones toegewezen. Door ze naar alleen melden te verplaatsen, worden ze uit die zones verwijderd.",
        "confirmMove": "Verplaatsen naar alleen melden",
        "secondaryHelp": "Gebruik dit voor sensoren die je wilt bewaken zonder dat ze het alarm activeren."
      },
      "settings": {
        "description": "Deze standaardwaarden worden gebruikt wanneer nieuwe regels voor sensormeldingen geen eigen bestemmingen, ernst of wachttijd opgeven. Schema's gebruiken automatisch de tijd van Home Assistant. Ze hebben geen invloed op het hoofdalarm.",
        "defaultGroupHelp": "Wordt gebruikt wanneer een nieuwe regel voor sensormeldingen geen eigen meldingsbestemming kiest.",
        "defaultSeverity": "Standaardernst",
        "defaultSeverityHelp": "Wordt gebruikt door nieuwe of ongespecificeerde regels voor sensormeldingen. De ernst bepaalt hoe de bestaande meldingsengine de melding verstuurt.",
        "defaultCooldown": "Standaardwachttijd",
        "defaultCooldownHelp": "Hoe lang dezelfde regel en sensor moeten wachten voordat opnieuw een melding kan volgen.",
        "scheduleTimezoneHelp": "Wordt gebruikt voor geplande tijdvensters van sensormeldingen, ook nachtelijke bereiken zoals 22:00 tot 06:00.",
        "fireEventsHelp": "Zend ook de gebeurtenis rubise_home_alarm_sensor_alert uit wanneer een sensormelding wordt geactiveerd. Dit is alleen voor Home Assistant-automatiseringen en logboeken; het activeert het alarm niet. Alarmreacties die aan een regel zijn gekoppeld, worden altijd uitgevoerd, of dit nu aan staat of niet."
      },
      "sourceDescriptions": {
        "managed": "RUBISE-sensoren die door het alarmsysteem worden beheerd. Het best voor deuren, bewegingssensoren, RF Bridge-sensoren en andere ingestelde alarmsensoren.",
        "zone": "Bewaak elke beheerde sensor die aan de geselecteerde zones is toegewezen. Sensoren die later aan de zone worden toegevoegd, worden automatisch meegenomen.",
        "binary": "Veiligheids- of aanwezigheidssensoren van Home Assistant, zoals sensoren voor rook, gas, lekkage, deuren, beweging, trilling of bezetting."
      },
      "selection": {
        "managedHelp": "Kies een of meer door RUBISE beheerde sensoren om te bewaken.",
        "zoneHelp": "Kies een of meer zones. De regel bewaakt de sensoren die op dat moment aan die zones zijn toegewezen.",
        "zonesHelp": "Kies een of meer zones. De regel bewaakt de sensoren die op dat moment aan die zones zijn toegewezen.",
        "binaryHelp": "Kies een of meer binaire Home Assistant-sensoren om te bewaken.",
        "missingSaved": "Opgeslagen sensoren die aandacht nodig hebben",
        "missingSavedHelp": "Deze opgeslagen sensor staat niet meer in de huidige lijst met kandidaten. Vink hem uit om de verwijzing te verwijderen."
      },
      "scheduleDescriptions": {
        "always": "Deze regel kan op elk moment een melding sturen.",
        "scheduled": "Deze regel stuurt alleen meldingen tijdens geselecteerde tijdvensters.",
        "disabled": "De regel is opgeslagen, maar stuurt geen meldingen totdat hij weer wordt ingeschakeld."
      },
      "errors": {
        "invalid_source": "Kies wat deze regel moet bewaken.",
        "notification_target_required": "Kies een meldingsbestemming.",
        "unknown_notification_groups": "Een van de geselecteerde meldingsgroepen bestaat niet meer.",
        "unknown_notification_devices": "Een van de geselecteerde meldingsapparaten bestaat niet meer.",
        "invalid_severity": "Kies een geldige ernst.",
        "invalid_sensor_alert_severity": "Kies een geldige standaardernst.",
        "invalid_schedule_mode": "Kies een geldige schemamodus.",
        "invalid_schedule_window": "Corrigeer het tijdbereik van het schema.",
        "scheduled_windows_required": "Voeg een tijdvenster toe of kies Altijd actief.",
        "invalid_schedule_time": "Gebruik geldige schematijden in het formaat UU:MM.",
        "invalid_schedule_day": "Kies geldige schemadagen.",
        "invalid_cooldown": "Voer een wachttijd in van 0 tot 86400 seconden.",
        "zones_required": "Selecteer minstens één zone.",
        "sensors_required": "Selecteer minstens één sensor.",
        "entities_required": "Selecteer minstens één binaire Home Assistant-sensor.",
        "only_binary_sensor_supported": "Hier kunnen alleen Home Assistant-entiteiten van het type binary_sensor worden gebruikt.",
        "unknown_managed_sensors": "Een van de geselecteerde beheerde sensoren bestaat niet meer.",
        "rule_not_found": "Deze regel voor sensormeldingen is niet gevonden.",
        "duplicate_rule_id": "Er bestaat al een regel voor sensormeldingen met deze ID.",
        "no_enabled_notification_targets": "Geen enkele geselecteerde meldingsbestemming is op dit moment ingeschakeld en gereed.",
        "notification_delivery_failed": "De test kon bij geen enkele geselecteerde meldingsbestemming worden bezorgd.",
        "unknown_notification_users": "Een van de gekozen personen bestaat niet meer."
      },
      "badges": {
        "info": "Info",
        "warning": "Waarschuwing",
        "critical": "Kritiek",
        "emergency": "Noodgeval"
      },
      "recent": {
        "clear": "Recente meldingen wissen",
        "clearConfirmTitle": "Recente meldingen wissen?",
        "clearConfirmBody": "De feed Recente meldingen wissen? Dit wist alleen de feed van sensormeldingen. Het verwijdert geen alarmgeschiedenis of meldingsregels.",
        "clearSuccess": "Recente meldingen gewist.",
        "retentionTitle": "Feed met recente meldingen",
        "retentionDescription": "Recente meldingen is een lichte feed van activeringen van sensormeldingen. Zo kun je nagaan welke regel recent is geactiveerd.",
        "retentionDays": "Recente meldingen bewaren gedurende",
        "retentionDaysHelp": "Aantal dagen dat items in de feed van sensormeldingen worden bewaard. Toegestaan bereik: 1 tot 365.",
        "maxEntries": "Maximaal aantal recente meldingen",
        "maxEntriesHelp": "Maximaal aantal items in de feed van sensormeldingen dat wordt bewaard. Toegestaan bereik: 10 tot 1000.",
        "notAlarmHistory": "Deze feed is niet de alarmgeschiedenis of het auditlogboek.",
        "invalidSettings": "Voer waarden voor het bewaren van recente meldingen in binnen het toegestane bereik.",
        "timeToday": "Vandaag, {{time}}",
        "timeYesterday": "Gisteren, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Ingeschakelde regels",
          "user_disabled": "Uitgeschakeld door gebruiker",
          "needs_attention": "Aandacht nodig / handmatig herstel",
          "temporarily_suspended": "Tijdelijk opgeschort"
        },
        "badges": {
          "needsAttention": "Aandacht nodig",
          "suspended": "Opgeschort"
        },
        "openDevices": "Apparaten openen",
        "unknownDevice": "verwijderde of uitgeschakelde bestemming",
        "blockedBy": "Geblokkeerd door afhankelijkheid van een meldingsapparaat: {{devices}}",
        "descriptions": {
          "enabled": "Deze regels zijn bedoeld om te draaien en hebben geen blokkade door een verwijderd apparaat.",
          "user_disabled": "Deze regels zijn door een beheerder uitgeschakeld en worden nooit automatisch ingeschakeld.",
          "needs_attention": "Herstel is niet meer veilig of mogelijk. Controleer en sla een geldige vervangende bestemming op voordat je de regel inschakelt.",
          "temporarily_suspended": "Deze regels staan aan, maar kunnen nu niets versturen. Bij elke regel staat waarop die wacht."
        },
        "noPhone": "Niemand zou bericht krijgen. Zet een telefoon aan bij Apparaten, of bewerk de regel en kies wie bericht krijgt."
      },
      "alertSentCount": "Testmelding geaccepteerd door {{count}} bestemming(en).",
      "alertSentCount_one": "Testmelding geaccepteerd door {{count}} bestemming.",
      "testPartial": "Testmelding geaccepteerd door {{accepted}} bestemming(en); bij {{failed}} bestemming(en) mislukt.",
      "testOutcomeUnknown": "Het meldingsverzoek is na verzending verlopen en is mogelijk toch bezorgd.",
      "testNotSent": "Test niet verstuurd. Deze regel kan nu geen meldingen bezorgen. Controleer of de regel en Sensormeldingen zijn ingeschakeld.",
      "testWouldNotFireNow": "Test verstuurd. Een echte melding zou nu niet worden geactiveerd vanwege het schema of het modusfilter van deze regel.",
      "cameraChannels": "Detectiekanalen voor deze melding",
      "deviceRules": {
        "help": "Regels die door beheerde apparaten worden aangemaakt, zoals een ESPHome-alarmpaneel. Bewerk ze hier of op het apparaat.",
        "status": "Status",
        "empty": "Nog geen apparaatregels. Beheerde apparaten die hun eigen meldingsregels aanmaken, staan hier."
      },
      "reactions": {
        "runs": "Voert uit: {{reactions}}"
      }
    },
    "devices": {
      "title": "Apparaten",
      "mobileDevices": "Mobiele apparaten",
      "manualAddedDevices": "Handmatig toegevoegde apparaten",
      "customEventTargets": "Bestemmingen voor eigen gebeurtenissen",
      "alarmInputs": "Alarminvoer - binaire sensoren",
      "alarmInputsTab": "Alarminvoer",
      "actionTargets": {
        "title": "Alarmacties",
        "description": "Verbind lampen, schakelaars, knoppen, scripts, scènes, sirenes en andere bedienbare entiteiten, zodat Recepten kunnen reageren wanneer het alarm van status verandert.",
        "sections": {
          "connected": "Verbonden actie-apparaten",
          "available": "Beschikbare actie-apparaten",
          "manual": "Handmatig actie-apparaat"
        },
        "actions": {
          "addAsActionDevice": "Toevoegen als actie-apparaat",
          "useInRecipes": "Gebruiken in Recepten",
          "addManualActionDevice": "Handmatig actie-apparaat toevoegen"
        }
      },
      "rfBridgeBinarySensors": "Binaire RF Bridge-sensoren",
      "manualInput": "Handmatige invoer",
      "registeredTargets": "Geregistreerde bestemmingen",
      "discoveredOutputEntities": "Gedetecteerde uitvoerentiteiten",
      "eventEntities": "Gebeurtenisentiteiten",
      "managedDevices": "Beheerde apparaten",
      "notes": {
        "mobileDevices": "Android- en iPhone-bestemmingen worden ontdekt via de mobile_app-notify-services van Home Assistant. Het openen van Apparaten of Meldingen vernieuwt deze lijst. Beschikbaarheid is alleen ter informatie.",
        "manualNotify": "Voeg notify-services toe die niet automatisch worden ontdekt. Gebruik de servicenaam zoals getoond in HA, bijvoorbeeld notify.mobile_app_phone of mobile_app_phone.",
        "customEventTargets": "Bestemmingen voor eigen gebeurtenissen zijn overal te kiezen waar een telefoonbestemming te kiezen is, maar bij verzending wordt een Home Assistant-gebeurtenis geactiveerd in plaats van een pushmelding.",
        "rfBridgeBinarySensors": "Deze sensoren worden door de RF Bridge beheerd en automatisch bijgehouden. Gebruik Koppelen als invoer om een entiteitskoppeling toe te voegen voor statuswijzigingen in realtime.",
        "manualInput": "Voeg elke HA-entiteit toe als alarminvoer - handig voor entiteiten die niet automatisch worden ontdekt, virtuele sensoren of eigen integraties.",
        "registeredTargets": "Deze bestemmingen zijn beschikbaar in Alarmacties en Schema's. Voeg eigen bestemmingen toe voor entiteiten die niet automatisch worden ontdekt.",
        "discoveredOutputs": "Automatisch ontdekte lampen, schakelaars en andere bedienbare entiteiten.",
        "eventEntities": "Gebeurtenisentiteiten worden geactiveerd bij fysieke handelingen zoals knopdrukken en deurbelgeluiden. Hun status is altijd een tijdstempel; elke statuswijziging betekent dat er een gebeurtenis is geweest. Voeg ze hieronder toe als sensorbron om gebeurtenissen in de alarmpijplijn te sturen."
      },
      "empty": {
        "noMobileDevices": "Nog geen meldingsapparaten met de mobiele app ontdekt.",
        "noManualDevices": "Geen handmatige meldingsapparaten toegevoegd.",
        "noCustomEventTargets": "Geen meldingsbestemmingen voor eigen gebeurtenissen toegevoegd.",
        "noBinarySensors": "Geen compatibele binaire sensoren gevonden.",
        "noRegisteredTargets": "Nog geen geregistreerde bestemmingen. Registreer hieronder entiteiten of voeg eigen toe.",
        "noOutputEntities": "Geen uitvoerentiteiten gevonden.",
        "noEventEntities": "Geen gebeurtenisentiteiten gevonden via detectie.",
        "noConnectedEventSources": "Nog geen gebeurtenisbronnen verbonden. Voeg er een toe uit de lijst hieronder."
      },
      "actions": {
        "bindAsInput": "Koppelen als invoer",
        "scanning": "Scannen...",
        "refreshMobileDevices": "Meldingsbestemmingen ontdekken",
        "manualNotifyDevice": "Handmatig notify-apparaat",
        "customEventTarget": "Bestemming voor eigen gebeurtenis",
        "addAlarmInput": "Alarminvoer toevoegen",
        "customTarget": "Eigen bestemming",
        "customEvent": "Eigen gebeurtenis",
        "registerAsTarget": "Registreren als bestemming",
        "addAsSensorSource": "Toevoegen als sensorbron",
        "addCustomEventEntity": "Eigen gebeurtenisentiteit toevoegen"
      },
      "labels": {
        "customEvent": "Eigen gebeurtenis",
        "registered": "Geregistreerd",
        "sensorSourceActive": "Sensorbron actief"
      },
      "intro": {
        "title": "Apparaten verbinden",
        "body": "Verbind Home Assistant-entiteiten met RUBISE Home Alarm. Met Apparaten ontdek en voeg je entiteiten toe; het langetermijnbeheer gebeurt in Sensoren, Recepten en Meldingen."
      },
      "tabs": {
        "alarmSensors": "Alarmsensoren",
        "alarmActions": "Alarmacties",
        "eventSources": "Gebeurtenisbronnen",
        "notificationDevices": "Meldingsapparaten",
        "lifecycle": "Levenscyclus"
      },
      "alarmSensors": {
        "title": "Alarmsensoren",
        "description": "Verbind binaire Home Assistant-sensoren, zoals sensoren voor deuren, ramen, beweging, rook en lekkage, zodat ze het alarm kunnen activeren.",
        "recommendedDescription": "Aanbevolen externe binaire Home Assistant-sensoren zijn meestal de beste kandidaten om als alarmsensor toe te voegen.",
        "rubiseEntitiesDescription": "Deze binaire sensoren worden door RUBISE Home Alarm aangemaakt voor zichtbaarheid in Home Assistant. Ze zijn meestal al verbonden via hun bronsysteem en hoeven niet opnieuw als alarmsensor te worden toegevoegd.",
        "sourceManagedDescription": "Deze entiteiten komen uit MQTT- of RF Bridge-bronnen die RUBISE Home Alarm al kan beheren via de tabbladen Sensoren, MQTT Manager of RF Bridge. Ze zijn hier standaard verborgen om dubbele koppelingen te voorkomen.",
        "otherDescription": "Andere binaire sensoren zijn mogelijk nog bruikbaar, maar hun apparaatklasse is geen van de gangbare alarmsensortypen. Controleer de entiteitsstatus voordat je ze toevoegt.",
        "manualDescription": "Voeg elke binary_sensor van Home Assistant toe als alarminvoer als deze niet automatisch is ontdekt. Gebruik de entiteits-ID precies zoals getoond in Home Assistant.",
        "sections": {
          "connected": "Verbonden alarmsensoren",
          "recommended": "Aanbevolen Home Assistant-sensoren",
          "rubiseEntities": "RUBISE Home Alarm-entiteiten",
          "sourceManaged": "Binaire sensoren beheerd door de bron",
          "mqttBinary": "Binaire MQTT-sensoren",
          "rfBridgeBinary": "Binaire RF Bridge-sensoren",
          "other": "Andere binaire sensoren",
          "manual": "Handmatige alarmsensor"
        },
        "empty": {
          "noConnected": "Nog geen verbonden Home Assistant-alarmsensoren.",
          "noRecommended": "Geen aanbevolen externe binaire sensoren gevonden.",
          "noOther": "Geen andere binaire sensoren gevonden."
        },
        "actions": {
          "addAsAlarmSensor": "Toevoegen als alarmsensor",
          "manageInSensors": "Beheren in Sensoren",
          "viewInSensors": "Bekijken in Sensoren",
          "alreadyRepresented": "Al vertegenwoordigd",
          "addManualAlarmSensor": "Handmatige alarmsensor toevoegen",
          "manageInMqttManager": "Beheren in MQTT Manager",
          "manageInRfBridge": "Beheren in RF Bridge"
        },
        "typesHelp": "Wat betekenen deze typen?"
      },
      "eventSources": {
        "title": "Gebeurtenisbronnen",
        "description": "Verbind Home Assistant-gebeurtenisentiteiten, zoals knoppen, deurbellen, afstandsbedieningen of eenmalige acties, zodat hun gebeurtenissen kunnen worden omgezet in alarmsensoractiviteit.",
        "help": "Gebeurtenisbronnen gedragen zich niet als gewone open/dicht-sensoren. Ze worden geactiveerd wanneer er een gebeurtenis is en wachten daarna weer op de volgende.",
        "sections": {
          "connected": "Verbonden gebeurtenisbronnen",
          "available": "Beschikbare gebeurtenisbronnen",
          "manual": "Handmatige gebeurtenisbron"
        },
        "actions": {
          "addEventSource": "Gebeurtenisbron toevoegen",
          "manageNormalization": "Normalisatie beheren",
          "addManualEventSource": "Handmatige gebeurtenisbron toevoegen"
        },
        "lastLabel": "laatste",
        "typesLabel": "typen"
      },
      "notificationDevices": {
        "title": "Meldingsapparaten",
        "description": "Beheer bestemmingen voor de Companion App, HTML5-browserpush, notify-entiteiten, oudere services en gebeurtenisuitvoer.",
        "help": "Ontdek meldingsbestemmingen vanuit Home Assistant en controleer en activeer ze daarna in RUBISE. Handmatige services en gebeurtenisuitvoer blijven beschikbaar voor integraties die niet kunnen worden ontdekt.",
        "sections": {
          "mobile": "Ontdekte meldingsbestemmingen",
          "manual": "Handmatige meldingsservices",
          "customEvents": "Meldingsbestemmingen voor eigen gebeurtenissen"
        },
        "actions": {
          "configureInNotifications": "Instellen in Meldingen",
          "addManualNotifyService": "Handmatige notify-service toevoegen",
          "addCustomEventTarget": "Bestemming voor eigen gebeurtenis toevoegen",
          "removeFromRubise": "Verwijderen uit RUBISE",
          "restore": "Herstellen",
          "deletePermanently": "Definitief verwijderen",
          "completeSetup": "Installatie voltooien",
          "manage": "Beheren",
          "editEventTarget": "Gebeurtenis bewerken"
        },
        "lifecycle": {
          "removedTitle": "Verwijderde apparaten",
          "removedDescription": "Uitgesloten bestemmingen blijven opgeslagen, zodat de detectie ze niet opnieuw kan toevoegen. Ze zijn uitgeschakeld en losgekoppeld van elke RUBISE-route.",
          "empty": "Geen verwijderde meldingsapparaten.",
          "removedAt": "Verwijderd: {{time}}",
          "stableId": "Vaste ID: {{id}}",
          "notAvailable": "Niet beschikbaar",
          "feedback": {
            "removed": "Apparaat uit RUBISE verwijderd en {{count}} actieve verwijzingen losgekoppeld. Veilige routes zijn voor herstel opgeslagen.",
            "removed_one": "Apparaat uit RUBISE verwijderd en {{count}} actieve verwijzing losgekoppeld. Veilige routes zijn voor herstel opgeslagen.",
            "restored": "Apparaat uitgeschakeld hersteld. {{restored}} veilige routes zijn hersteld; {{conflicts}} conflicten en {{manual}} handmatige afhankelijkheden moeten nog worden bekeken.",
            "purged": "De apparaatconfiguratie is definitief verwijderd. De verzendgeschiedenis blijft beschikbaar. Opgeschorte regels die ervan afhingen, vereisen nu handmatig herstel.",
            "restoredStillOff": "Het apparaat is hersteld maar staat nog uit, dus het ontvangt nog niets. Zet het aan wanneer je er klaar voor bent.",
            "turnOn": "Aanzetten"
          },
          "dialog": {
            "title": "Meldingsapparaat uit RUBISE verwijderen?",
            "detach": "De bestemming wordt uitgeschakeld en losgekoppeld van alle RUBISE-meldingsroutes.",
            "discovery": "De detectie onthoudt de uitsluiting en voegt deze bestemming niet opnieuw toe en schakelt hem niet in.",
            "homeAssistant": "De onderliggende Home Assistant-entiteit, -apparaat, -service of HTML5-browserregistratie wordt niet verwijderd.",
            "restore": "Je kunt het later herstellen, maar het komt terug uitgeschakeld en zonder routes."
          },
          "purgeDialog": {
            "title": "Dit verwijderde apparaat definitief verwijderen?",
            "warning": "Hiermee worden de RUBISE-apparaatconfiguratie, opgeslagen voorkeuren en apparaatspecifieke overschrijvingen van berichtsjablonen definitief verwijderd. Dit kan niet worden hersteld.",
            "history": "De bestaande verzendgeschiedenis van meldingen blijft behouden.",
            "homeAssistant": "De onderliggende Home Assistant-entiteit, -apparaat, -service of HTML5-browserregistratie wordt niet verwijderd.",
            "suppression": "Voor bestemmingen die door Home Assistant zijn ontdekt, bewaart RUBISE alleen een verborgen onderdrukkingsmarkering, zodat de detectie het apparaat niet opnieuw kan aanmaken."
          },
          "preview": {
            "automatic": "Routewijzigingen die veilig zijn voor afhankelijkheden",
            "manual": "Handmatige nieuwe goedkeuring of definitief ingetrokken status",
            "routeCount": "{{count}} veilige routekoppelingen kunnen automatisch worden losgekoppeld of hersteld.",
            "routeCount_one": "{{count}} veilige routekoppeling kan automatisch worden losgekoppeld of hersteld.",
            "sensorAlerts": "{{count}} regels voor sensormeldingen kunnen worden opgeschort of hervat, afhankelijk van bruikbare ingeschakelde bestemmingen.",
            "sensorAlerts_one": "{{count}} regel voor sensormeldingen kan worden opgeschort of hervat, afhankelijk van bruikbare ingeschakelde bestemmingen.",
            "conflicts": "{{count}} routes kunnen niet automatisch worden hersteld omdat hun eigenaar is bewerkt of verwijderd.",
            "conflicts_one": "{{count}} route kan niet automatisch worden hersteld omdat de eigenaar is bewerkt of verwijderd."
          },
          "restoreDialog": {
            "title": "Dit meldingsapparaat in RUBISE herstellen?",
            "manual": "Vertrouwde bevoegdheid zonder PIN-code, Quick Arm-bevoegdheid en ingetrokken runtime-acties worden nooit automatisch hersteld.",
            "disabled": "Het apparaat komt uitgeschakeld terug. Routes kunnen worden hersteld, maar de verzending wordt pas hervat nadat een beheerder het apparaat inschakelt."
          }
        },
        "html5": {
          "status": {
            "available": "Beschikbaar",
            "entityMissing": "Entiteit ontbreekt",
            "disabled": "Uitgeschakeld",
            "unknown": "Status onbekend",
            "subscriptionExpired": "Abonnement verlopen",
            "registrationRemoved": "Registratie verwijderd",
            "replacementAvailable": "Vervanging beschikbaar",
            "temporarilyUnavailable": "Tijdelijk niet beschikbaar",
            "pendingReload": "Herladen bezig"
          },
          "actions": {
            "sendTest": "Test versturen",
            "recheck": "Opnieuw controleren",
            "addTarget": "Bestemming toevoegen",
            "useReplacement": "Vervanging gebruiken",
            "reload": "Integratie herladen",
            "registrationReady": "Ik heb deze browser geregistreerd",
            "repair": "Herstellen"
          },
          "repair": {
            "stepsTitle": "Herstelstappen",
            "manualPath": "Handmatig pad: {{path}}.",
            "chooseReplacement": "Kies een vervanging",
            "endpoint": "Nieuw ontdekt HTML5-eindpunt",
            "stepRegister": "Sta meldingen toe en registreer HTML5-browserpush opnieuw.",
            "stepOpen": "Open Home Assistant in de browser die meldingen moet ontvangen.",
            "stepRecheck": "Kom hier terug en selecteer Opnieuw controleren. Als er een nieuw eindpunt verschijnt, vervang je hieronder het opgeslagen eindpunt.",
            "preserveReferences": "De vervanging wijzigt alleen het Home Assistant-eindpunt. De vaste RUBISE-bestemmings-ID en alle bestaande verwijzingen blijven behouden.",
            "title": "Browserpushbestemming herstellen"
          },
          "candidates": {
            "available": "Beschikbaar om toe te voegen",
            "title": "Nieuwe browserregistraties",
            "description": "Deze HTML5-eindpunten zijn zichtbaar in Home Assistant maar niet ingesteld in RUBISE. Controleer de browsernaam voordat je er een toevoegt; RUBISE raadt het eigendom nooit op basis van de naam."
          },
          "lastFailure": "Laatste verzendfout: {{time}}",
          "feedback": {
            "rechecked": "Werkingsstatus opnieuw gecontroleerd.",
            "reloaded": "HTML5 Push Notifications opnieuw geladen en de werkingsstatus opnieuw gecontroleerd.",
            "reloadUnavailable": "Automatisch herladen was niet beschikbaar. Open {{path}}, laad het opnieuw en controleer daarna opnieuw.",
            "testAccepted": "Home Assistant heeft het testverzoek geaccepteerd. Dit bewijst niet dat de browser de melding heeft getoond.",
            "testConfirmed": "De browser heeft de ontvangst van de testmelding bevestigd.",
            "testUnconfirmed": "De pushprovider van Home Assistant heeft de test geaccepteerd, maar RUBISE kreeg binnen 3 seconden geen bevestiging van de browser. Controleer de meldingsrechten van browser en besturingssysteem, de sitegegevens en de service worker, en de HTTPS- en WebSocket-afhandeling van de reverse proxy.",
            "registrationReady": "Browserregistratie genoteerd. Laad HTML5 Push Notifications opnieuw en controleer daarna opnieuw op het nieuwe eindpunt.",
            "replaced": "Vervanging opgeslagen. Bestaande groepen, regels en sjablonen verwijzen nog steeds naar dezelfde RUBISE-bestemming."
          },
          "reason": {
            "available": "Home Assistant biedt deze browserpushbestemming momenteel aan.",
            "entityMissing": "De opgeslagen Home Assistant-meldingsentiteit is momenteel niet geladen.",
            "registrationRemoved": "De vorige browserregistratie is niet meer aanwezig in Home Assistant.",
            "disabled": "Deze meldingsentiteit is uitgeschakeld in het entiteitenregister van Home Assistant.",
            "unknown": "RUBISE kon de huidige werkingsstatus van deze bestemming niet bepalen.",
            "pendingReload": "RUBISE heeft Home Assistant gevraagd HTML5 Push Notifications opnieuw te laden en wacht op afstemming.",
            "temporarilyUnavailable": "De opgeslagen bestemming is tijdelijk niet beschikbaar. De configuratie en verwijzingen blijven bewaard.",
            "replacementAvailable": "Er is een nieuwe, nog niet ingestelde browserregistratie beschikbaar. Bekijk die voordat je het opgeslagen eindpunt vervangt.",
            "subscriptionExpired": "Het browserabonnement heeft een verzending als verlopen geweigerd. Registreer browserpush opnieuw en vervang daarna deze bestemming door het nieuwe eindpunt."
          },
          "manualPath": "Instellingen > Apparaten en services > HTML5 Push Notifications"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "Persoonlijk",
            "notification_only": "Alleen meldingen",
            "shared_alarm_interface": "Alarmpaneel"
          },
          "configured": "ingesteld",
          "notConfigured": "niet ingesteld",
          "summary": "{{profile}} · beveiligde acties: {{status}}",
          "configure": "Instellen in Beheer van toegangsmiddelen"
        },
        "setup": {
          "assignedUser": "Toegewezen RUBISE-gebruiker",
          "pinFallback": "RUBISE-PIN-code als terugvaloptie toestaan",
          "testSeverity": "Ernst van de test",
          "sendTest": "Test versturen",
          "browserPush": "Browserpush",
          "unassigned": "Niet toegewezen",
          "total": "Totaal aantal bestemmingen",
          "delivery": "RUBISE-meldingen op dit apparaat ontvangen",
          "usageProfile": "Gebruiksprofiel van het apparaat",
          "companionDevices": "Companion App-apparaten",
          "testTitle": "Meldingsbestemming testen",
          "otherServices": "Andere meldingsservices",
          "companionSecurity": "Persoonlijke Companion-beveiliging",
          "secureApproval": "Beveiligde apparaatgoedkeuring toestaan",
          "title": "Meldingsbestemming configureren",
          "noBrowserPush": "Er zijn geen browserpushbestemmingen ingesteld.",
          "deliveryHelp": "Wanneer dit is ingeschakeld, stuurt RUBISE alarm- en systeemberichten naar dit apparaat. Uitschakelen pauzeert de meldingen zonder de installatie te verwijderen.",
          "securityHelp": "Goedkeuring van beschermde acties is beveiligingsgevoelig en wordt direct opgeslagen via Beheer van toegangsmiddelen, met controles op beheerder en Configuratievergrendeling.",
          "effectiveMode": "Effectieve modus",
          "addTarget": "Bestemming toevoegen",
          "transport": "Transport",
          "useDeviceDefault": "Apparaatstandaard gebruiken",
          "readiness": "Gereedheid van de installatie",
          "overrideApplied": "Volume-overschrijving toegepast",
          "receipt": "Ontvangststatus",
          "testConfirmed": "De bestemming heeft de ontvangst van de testmelding bevestigd.",
          "testAccepted": "Home Assistant heeft de test geaccepteerd. Controleer op de bestemming of die is weergegeven.",
          "testKind": "Soort test",
          "testActionable": "Actieknoppen",
          "testPlain": "Gewone melding",
          "testPlainHelp": "Test de basisverzending zonder actieknoppen.",
          "testActionableHelp": "Stuurt een onschuldige knop Open RUBISE. Er wordt niets ingeschakeld, uitgeschakeld, bevestigd of afgesloten.",
          "testUnconfirmed": "Home Assistant heeft het verzoek afgerond, maar RUBISE heeft geen bevestiging van het apparaat ontvangen. Controleer de meldingsregistratie van de Companion App, de rechten en de pushdiagnostiek.",
          "essentials": "Basis",
          "appRegistration": "App-registratie",
          "appRegistrationHelp": "Kies de openstaande RUBISE App-registratie die op de telefoon staat die je instelt.",
          "selectAppRegistration": "Kies een app-registratie",
          "appRegistrationRequired": "Kies de openstaande RUBISE App-registratie voor deze meldingsbestemming.",
          "saveAndVerify": "Opslaan en verifiëren",
          "appTitle": "RUBISE App instellen",
          "savingAndVerifying": "Opslaan en verifiëren…",
          "advancedSecurity": "Beleid voor beschermde acties",
          "readinessNotChecked": "Sla op en verifieer om dit apparaat te controleren.",
          "saveFailed": "De installatie van de Companion App kon niet worden opgeslagen.",
          "verifiedReady": "De installatie is opgeslagen en dit apparaat is gereed.",
          "advanced": "Geavanceerde melding- en beveiligingsinstellingen",
          "verifiedAttention": "De installatie is opgeslagen, maar een of meer gereedheidscontroles hebben aandacht nodig.",
          "userRequired": "Kies een toegewezen RUBISE-gebruiker voor de profielen Persoonlijk of Gedeelde alarminterface.",
          "deliveryReadinessHelp": "De verificatie controleert de verzending en de vereisten van het geselecteerde gebruiksprofiel.",
          "readinessHelp": "Elke controle moet slagen voordat dit persoonlijke apparaat beschermde alarmacties veilig kan goedkeuren.",
          "savedVerificationFailed": "De installatie is opgeslagen, maar de gereedheid kon niet worden gecontroleerd. Controleer de verbinding en verifieer opnieuw.",
          "partialSave": "De Companion-beveiliging is opgeslagen, maar de meldingsinstellingen niet. De opgeslagen beveiligingsstatus is vernieuwd; bekijk de fout en sla opnieuw op.",
          "reviewStep": "Controleren",
          "previous": "Terug",
          "next": "Volgende",
          "identityStep": "Identiteit",
          "alertsStep": "Meldingen en beveiliging",
          "progressLabel": "Voortgang van de apparaatinstallatie",
          "staleConflict": "Deze installatie is elders gewijzigd terwijl je bezig was met bewerken. Je concept blijft bewaard. Controleer deze velden voordat je opnieuw opslaat: {{fields}}"
        },
        "status": {
          "ready": "Gereed",
          "setupRequired": "Installatie vereist",
          "needsAttention": "Aandacht nodig"
        },
        "summary": {
          "user": "Gebruiker: {{user}}",
          "profile": "Profiel: {{profile}}",
          "delivery": "Verzending: {{status}}",
          "secureActions": "Beveiligde acties: {{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "App-registraties",
          "description": "Beheer de installaties van de RUBISE App die met deze Home Assistant-instantie verbonden zijn. De registratiebevoegdheid staat los van de verzending naar meldingsbestemmingen.",
          "status": {
            "pending": "Wacht op installatie",
            "active": "Actief",
            "signed_out": "Afgemeld",
            "disabled": "Uitgeschakeld",
            "revoked": "Ingetrokken"
          },
          "select": "{{name}} selecteren",
          "reportedName": "Gemelde apparaatnaam: {{name}}",
          "platformVersion": "{{platform}} · app {{version}}",
          "lastSeen": "Laatst gezien: {{time}}",
          "stableId": "Registratie-ID: {{id}}",
          "assignedUser": "Toegewezen gebruiker: {{user}}",
          "linkedTarget": "Meldingsbestemming: {{target}}",
          "notLinked": "Niet gekoppeld",
          "revokedAt": "Ingetrokken: {{time}}",
          "manageTarget": "Bestemming beheren",
          "rename": "Hernoemen",
          "enable": "Opnieuw inschakelen",
          "disable": "Uitschakelen",
          "revoke": "Intrekken",
          "selected": "{{count}} openstaande registraties geselecteerd",
          "selected_one": "{{count}} openstaande registratie geselecteerd",
          "revokeSelected": "Selectie intrekken",
          "empty": "Er hebben zich nog geen RUBISE App-registraties verbonden.",
          "revokedTitle": "Geavanceerd · Registratiegeschiedenis",
          "revokedDescription": "Ingetrokken records worden verborgen in de hoofdlijst met apparaten en na de ingestelde bewaartermijn automatisch verwijderd.",
          "noRevoked": "Er zijn geen registraties ingetrokken.",
          "feedback": {
            "set_alias": "Naam van de registratie opgeslagen.",
            "disable": "{{count}} registraties uitgeschakeld.",
            "disable_one": "{{count}} registratie uitgeschakeld.",
            "enable": "{{count}} registraties opnieuw ingeschakeld.",
            "enable_one": "{{count}} registratie opnieuw ingeschakeld.",
            "revoke": "{{count}} registraties ingetrokken en losgekoppeld van RUBISE.",
            "revoke_one": "{{count}} registratie ingetrokken en losgekoppeld van RUBISE.",
            "reject_takeover": "Verzoek tot accountwijziging afgewezen.",
            "approve_takeover": "Accountwijziging goedgekeurd. Het apparaat moet de installatie opnieuw voltooien.",
            "deny_role_request": "Rolverzoek afgewezen. De bestaande goedgekeurde rol is ongewijzigd.",
            "approve_targetless_panel": "Alarmpaneel goedgekeurd. De meldingsverzending blijft ontkoppeld.",
            "sos_button_on": "SOS-knop ingeschakeld voor deze telefoon.",
            "sos_button_off": "SOS-knop uitgeschakeld voor deze telefoon."
          },
          "manageFailed": "De wijziging van de app-registratie kon niet worden opgeslagen.",
          "noTarget": "RUBISE kon nog geen installatiebestemming voor deze app-registratie aanmaken. Houd de app verbonden en probeer Installatie voltooien opnieuw.",
          "renameTitle": "App-registratie hernoemen",
          "selectTargetTitle": "Meldingsbestemming kiezen",
          "revokeTitle": "{{count}} app-registraties intrekken?",
          "revokeTitle_one": "{{count}} app-registratie intrekken?",
          "alias": "Alias van de beheerder",
          "aliasHelp": "Deze naam wordt alleen in RUBISE opgeslagen en niet overschreven wanneer de app opnieuw verbindt. Laat leeg om de gemelde apparaatnaam te gebruiken.",
          "selectTargetHelp": "Kies de Home Assistant-meldingsbestemming voor {{name}}.",
          "notificationTarget": "Meldingsbestemming",
          "revokeWarning": "Intrekken is definitief. De RUBISE-toegang, geregistreerde sleutels, toewijzingen en openstaande beveiligde goedkeuringen voor de geselecteerde registraties worden verwijderd.",
          "haRegistrationRemains": "RUBISE verwijdert ook het apparaat van deze telefoon en de bijbehorende sensoren uit Home Assistant. Home Assistant Companion-apparaten worden niet beïnvloed.",
          "confirmRevoke": "Registratie intrekken",
          "ready": "Gereed",
          "setupRequired": "Installatie vereist",
          "offline": "Offline",
          "needsAttention": "Aandacht nodig",
          "advancedDiagnostics": "Geavanceerde diagnostiek",
          "saveRetention": "Bewaarinstellingen opslaan",
          "haCleanup": "Home Assistant-appapparaten opruimen",
          "haCleanupHelp": "Verwijdert de apparaten en sensoren die oude of vervangen RUBISE-app-aanmeldingen in Home Assistant hebben achtergelaten. Home Assistant Companion-apparaten worden nooit aangeraakt.",
          "haCleanupConfirm": "{count} verouderde RUBISE-appapparaten uit Home Assistant verwijderen? {names}",
          "haCleanupNone": "Geen verouderde RUBISE-appapparaten in Home Assistant.",
          "haCleanupDone": "{count} verouderde RUBISE-appapparaten uit Home Assistant verwijderd.",
          "signedOut": "Afgemeld",
          "revocationReason": "Reden: {{reason}}",
          "rejectTakeover": "Verzoek afwijzen",
          "historyPage": "Pagina {{page}} van {{pages}}",
          "notificationReady": "RUBISE-meldingen gereed",
          "registrationHistory": "Registratiegeschiedenis",
          "notificationPaused": "RUBISE-meldingen gepauzeerd",
          "approveTakeover": "Accountwijziging goedkeuren",
          "rejectTakeoverTitle": "Deze accountwijziging afwijzen?",
          "lastTrustedActivity": "Laatste vertrouwde activiteit: {{time}}",
          "approveTakeoverTitle": "Deze accountwijziging goedkeuren?",
          "revokedRetention": "Bewaartermijn van ingetrokken records (dagen)",
          "inactiveExpiry": "Verval van inactieve registraties (dagen)",
          "rejectTakeoverWarning": "Het aanvragende account krijgt geen bevoegdheid. De huidige registratie en toewijzing blijven ongewijzigd.",
          "retentionConfirm": "{{count}} registratie(s) zijn al langer dan {{days}} dagen inactief en worden direct ingetrokken. Deze kortere termijn toepassen?",
          "retentionConfirm_one": "{{count}} registratie is al langer dan {{days}} dagen inactief en wordt direct ingetrokken. Deze kortere termijn toepassen?",
          "retentionHelp": "Openstaande, actieve en afgemelde apparaten worden na 1–365 dagen inactiviteit ingetrokken. Uitgeschakelde apparaten zijn uitgezonderd. Details van ingetrokken registraties worden 7–365 dagen bewaard.",
          "approveTakeoverWarning": "De vorige toewijzing en elke operationele apparaatsleutel worden verwijderd. Het nieuwe Home Assistant-account moet de installatie voltooien voordat het enige RUBISE-bevoegdheid krijgt.",
          "orphanedTransport": "Het vervangen transport van de Home Assistant-mobile-app kon niet automatisch worden verwijderd. Het heeft geen RUBISE-bevoegdheid; verwijder het oude Home Assistant-apparaat tijdens onderhoud.",
          "takeoverPending": "Een herverbinding vanuit een andere Home Assistant-gebruiker is op {{time}} door dit apparaat geverifieerd. Er is geen bevoegdheid overgedragen. Controleer het account en trek deze registratie in als de wijziging niet de bedoeling is.",
          "denyRoleRequest": "Rolverzoek afwijzen",
          "effectiveRole": "Goedgekeurde rol: {{role}}",
          "approveWithoutNotifications": "Goedkeuren zonder meldingen",
          "roleRequestPending": "Gevraagde rol: {{role}}. De alarmbediening is gepauzeerd totdat dit verzoek in de apparaatinstallatie is afgehandeld.",
          "denyRoleConfirm": "Het verzoek om {{role}} afwijzen? De huidige goedgekeurde rol en de apparaatregistratie blijven behouden.",
          "disabled": "Uitgeschakeld",
          "manageRegistration": "Registratie beheren",
          "sosButton": {
            "title": "SOS-knop",
            "confirm": "Deze telefoon toont een SOS-knop. Ingedrukt houden activeert een noodgeval. Er is geen PIN-code nodig.",
            "limit": "In deze versie alleen voor persoonlijke telefoons.",
            "hiddenUntilOn": "Zolang SOS uit staat, blijft de knop verborgen."
          },
          "notifyNameConflict": "Deze RUBISE-registratie en een andere app op dezelfde telefoon, meestal de Home Assistant Companion, delen de Home Assistant-notifynaam {{service}}. Automatiseringen die deze gebruiken, bereiken mogelijk de verkeerde app. Trek deze registratie in als de RUBISE App niet meer is geïnstalleerd, of open de RUBISE App zodat die zich onder een eigen naam registreert.",
          "replacedTargetOff": "Deze telefoon had de meldingen van {{name}} overgenomen, en die ontvangt nog steeds geen meldingen.",
          "bringBackReplaced": "{{name}} terugzetten"
        },
        "readinessChecks": {
          "target_active": {
            "label": "Apparaat is actief",
            "help": "Herstel dit apparaat als het uit RUBISE is verwijderd."
          },
          "target_available": {
            "label": "Home Assistant kan de app bereiken",
            "help": "Open de app en controleer de Home Assistant-meldingsregistratie en de rechten."
          },
          "user_assigned": {
            "label": "Er is een RUBISE-gebruiker toegewezen",
            "help": "Kies de persoon die eigenaar is van dit apparaat of het gebruikt."
          },
          "personal_profile": {
            "label": "Persoonlijk profiel is geselecteerd",
            "help": "Voor beveiligde apparaatgoedkeuring is het profiel Persoonlijk vereist."
          },
          "target_enabled": {
            "label": "RUBISE-meldingen zijn ingeschakeld",
            "help": "Zet Ontvang RUBISE-meldingen op dit apparaat aan en sla daarna opnieuw op."
          },
          "secure_action_enabled": {
            "label": "Beveiligde apparaatgoedkeuring is ingeschakeld",
            "help": "Schakel beveiligde apparaatgoedkeuring in voor beschermde alarmacties."
          },
          "capability_supported": {
            "label": "Geauthenticeerde acties worden ondersteund",
            "help": "Werk de RUBISE App bij of registreer haar opnieuw, zodat Home Assistant ondersteuning voor geauthenticeerde acties meldt."
          },
          "restore_reconciled": {
            "label": "Herstelde beveiligingsstatus is afgestemd",
            "help": "Controleer en sla de apparaattoewijzing op na het herstellen van een back-up."
          },
          "user_access": {
            "label": "De toegewezen gebruiker heeft op dit moment toegang",
            "help": "Controleer het toegangsschema en de rechten van de gebruiker."
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Deur / poort",
          "description": "Meldt of een deur, poort of vergelijkbare contactsensor open of dicht is. Activeert meestal het alarm zodra hij open gaat."
        },
        "window": {
          "label": "Raam",
          "description": "Meldt of een raamcontact open of dicht is. Activeert meestal het alarm zodra het open gaat."
        },
        "opening": {
          "label": "Opening",
          "description": "Meldt of een deur, raam, luik of vergelijkbare opening open of dicht is."
        },
        "motion": {
          "label": "Beweging",
          "description": "Meldt beweging. Activeert meestal het alarm zodra beweging actief wordt."
        },
        "occupancy": {
          "label": "Bezetting",
          "description": "Meldt aanwezigheid of bezetting. Activeert meestal het alarm zodra aanwezigheid actief wordt."
        },
        "vibration": {
          "label": "Trilling",
          "description": "Meldt schudden, sabotage, impact of beweging op een beschermd voorwerp."
        },
        "smoke": {
          "label": "Rook",
          "description": "Meldt rookdetectie. Wordt meestal gebruikt voor veiligheidsmeldingen en dringende berichten."
        },
        "moisture": {
          "label": "Vocht / waterlek",
          "description": "Meldt water- of vochtdetectie. Wordt meestal gebruikt voor veiligheidsmeldingen of automatiseringsreacties."
        },
        "gas": {
          "label": "Gas",
          "description": "Meldt detectie van gevaarlijk gas. Wordt meestal gebruikt voor veiligheidsmeldingen en dringende berichten."
        },
        "carbonMonoxide": {
          "label": "Koolmonoxide",
          "description": "Meldt koolmonoxidedetectie. Wordt meestal gebruikt voor veiligheidsmeldingen en dringende berichten."
        },
        "tamper": {
          "label": "Sabotage",
          "description": "Meldt dat een sensor of apparaat mogelijk is geopend, verplaatst of gemanipuleerd."
        },
        "battery": {
          "label": "Batterij",
          "description": "Meldt een lege batterij. Meestal nuttig voor onderhoudsmeldingen, niet als trigger voor een inbraakalarm."
        },
        "unknown": {
          "label": "Onbekend",
          "description": "De entiteit toont geen herkende apparaatklasse. Je kunt haar nog steeds handmatig toevoegen, maar controleer welke status als actief moet gelden."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Lamp",
          "description": "Kan worden aan- en uitgezet en ondersteunt mogelijk helderheid, kleur of effecten."
        },
        "switch": {
          "label": "Schakelaar",
          "description": "Eenvoudig aan/uit-apparaat zoals een sirenerelais, stekker of stroomschakelaar."
        },
        "button": {
          "label": "Knop",
          "description": "Eenmalige actie zoals herstarten, pulseren, testen of activeren. Knoppen blijven niet aan of uit."
        },
        "script": {
          "label": "Script",
          "description": "Voert een Home Assistant-script uit. Handig voor complexe alarmreacties."
        },
        "scene": {
          "label": "Scène",
          "description": "Activeert een opgeslagen Home Assistant-scène."
        },
        "siren": {
          "label": "Sirene",
          "description": "Bedient een sirene-entiteit indien beschikbaar. Handig voor reacties die door het alarm worden geactiveerd."
        },
        "select": {
          "label": "Selectie",
          "description": "Geavanceerde bedienbare entiteit met selecteerbare opties. Gebruik dit alleen als je het gedrag van het apparaat begrijpt."
        },
        "number": {
          "label": "Getal",
          "description": "Geavanceerde bedienbare entiteit met numerieke waarden. Gebruik dit alleen als je het gedrag van het apparaat begrijpt."
        }
      },
      "badges": {
        "connected": "Verbonden",
        "available": "Beschikbaar",
        "unavailable": "Niet beschikbaar",
        "unknown": "Onbekend",
        "rubiseEntity": "RUBISE-entiteit",
        "sourceManaged": "Door bron beheerd",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "Geïntegreerde RF Bridge",
        "externalRfBridge": "Externe RF Bridge",
        "autoDiscovered": "Auto"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "Binaire RF Bridge-sensoren"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Binaire sensoren die door de geïntegreerde RF Bridge worden aangeboden. Ze worden alleen getoond als de aanbieding van binaire RF Bridge-sensoren is ingeschakeld."
      },
      "sourceManaged": {
        "title": "Binaire sensoren beheerd door de bron",
        "description": "Deze entiteiten worden gegenereerd of beheerd door bronnen van RUBISE Home Alarm, zoals MQTT of RF Bridge. Ze zijn hier standaard verborgen om dubbele koppelingen te voorkomen.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "Externe RF Bridge",
          "haEntity": "HA-entiteit",
          "rubiseInternal": "RUBISE",
          "unknown": "Onbekend"
        },
        "actions": {
          "manageMqtt": "Beheren in MQTT Manager",
          "manageRfBridge": "Beheren in RF Bridge",
          "manageSensors": "Beheren in Sensoren",
          "internalSource": "Interne bron",
          "unknownSource": "Onbekende bron"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "Deze verwijderde entiteit definitief uit RUBISE verwijderen?",
        "homeAssistantUnchanged": "De onderliggende Home Assistant-entiteit of -apparaat wordt niet verwijderd.",
        "purgedFeedback": "De verwijderde entiteit is definitief uit de RUBISE-opslag verwijderd. Ze kan opnieuw worden ontdekt als ze nog in Home Assistant bestaat.",
        "excludeWarning": "Deze entiteit uit RUBISE verwijderen? De actieve RUBISE-koppelingen worden losgekoppeld en de entiteit blijft beschikbaar onder Verwijderde apparaten voor herstel.",
        "purgeWarning": "Hiermee wordt de opgeslagen uitsluiting verwijderd; dit kan niet ongedaan worden gemaakt. Als de entiteit nog in Home Assistant bestaat, kan de detectie haar opnieuw als nieuwe kandidaat aanbieden.",
        "excludedFeedback": "De entiteit is uit RUBISE verwijderd. {{count}} actieve koppelingen zijn losgekoppeld.",
        "excludedFeedback_one": "De entiteit is uit RUBISE verwijderd. {{count}} actieve koppeling is losgekoppeld.",
        "restoredFeedback": "De entiteit is teruggezet in de detectie. Controleer haar en schakel haar opnieuw in voordat ze alarmroutes kan activeren."
      },
      "lifecycle": {
        "sosUse": "SOS-triggerbronnen die deze sensor gebruiken: {{count}}. Ze kunnen geen SOS starten zolang hij verwijderd is, en definitief verwijderen wist ze.",
        "recoveryUnavailable": "De opgeslagen instellingen van dit item ontbreken, dus het kan niet worden hersteld. Kies ‘{{purge}}’, daarna ‘{{forget}}’ onder ‘{{suppressed}}’, en voeg het opnieuw toe.",
        "views": {
          "active": "Actief",
          "suppressed": "Onderdrukt",
          "needs_attention": "Aandacht nodig",
          "excluded": "Uitgesloten"
        },
        "types": {
          "action_target": "Alarmactie",
          "notification_target": "Meldingsbestemming",
          "event_source": "Gebeurtenisbron",
          "credential_reader": "Lezer voor toegangsmiddelen",
          "alarm_sensor": "Alarmsensor"
        },
        "actions": {
          "enable": "Inschakelen",
          "disable": "Uitschakelen",
          "restore": "Herstellen",
          "forget": "Vergeten",
          "exclude": "Uitsluiten",
          "purge": "Definitief verwijderen"
        },
        "selectResource": "{{name}} selecteren",
        "selected": "{{count}} geselecteerd",
        "selected_one": "{{count}} geselecteerd",
        "viewsLabel": "Levenscyclusweergaven",
        "previewTitle": "Levenscycluswijzigingen controleren",
        "empty": "Geen resources komen overeen met deze levenscyclusweergave.",
        "confirm": {
          "enable": "Het gebruik in bedrijf wordt hervat. Ongewijzigde afhankelijkheden worden alleen hervat als elke vereiste resource actief en ingeschakeld is.",
          "disable": "Het gebruik in bedrijf wordt gepauzeerd, maar opgeslagen afhankelijkheden blijven gekoppeld.",
          "forget": "De onderdrukkingsmarkering wordt definitief verwijderd. De detectie kan deze resource opnieuw aanbieden.",
          "restore": "De resource wordt uitgeschakeld hersteld. Regels die ervan afhankelijk zijn, blijven opgeschort totdat je op Inschakelen drukt. Ongewijzigde veilige relaties worden nu hersteld; voor beveiligingsbevoegdheid is nog handmatige goedkeuring nodig.",
          "purge": "Configuratie en herstelgegevens worden definitief verwijderd. Er blijft een minimale markering over, zodat detectie de resource niet opnieuw kan aanmaken.",
          "exclude": "De resource wordt uitgeschakeld, losgekoppeld van het live gebruik en onderdrukt in de detectie. Veilige relaties blijven bewaard voor herstel met conflictcontrole."
        },
        "previewDescription": "Controleer {{action}} voor {{count}} resource(s). De hele batch slaagt, of er wordt niets opgeslagen.",
        "previewDescription_one": "Controleer {{action}} voor {{count}} resource. De hele batch slaagt, of er wordt niets opgeslagen.",
        "description": "Beheer algemene RUBISE-resources op één plek. Resources van ESPHome Manager en RF Bridge blijven in hun eigen panelen.",
        "title": "Levenscycluscentrum",
        "providers": {
          "manual": "Handmatig",
          "home_assistant": "Home Assistant",
          "companion_app": "Companion-app",
          "mobile_app": "Mobiele app",
          "ha_entity": "Home Assistant-entiteit",
          "mqtt": "MQTT",
          "home_assistant_tag": "Home Assistant-tag",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "Camera"
        },
        "availability": {
          "unknown": "Status onbekend",
          "runtime": "In bedrijf",
          "available": "Beschikbaar",
          "unavailable": "Niet beschikbaar"
        }
      },
      "dialogs": {
        "activeStates": "Actieve statussen (kommagescheiden)",
        "activeStatesHelp": "Standaard: on",
        "addAlarmInput": "Alarminvoer toevoegen",
        "addCustomEvent": "Eigen gebeurtenis toevoegen",
        "addCustomTarget": "Eigen bestemming toevoegen",
        "addEvent": "Gebeurtenis toevoegen",
        "addSensorSource": "Toevoegen als sensorbron",
        "addTarget": "Bestemming toevoegen",
        "bind": "Koppelen",
        "bindHeading": "Koppelen — {{name}}",
        "createNewSensor": "Nieuwe sensor aanmaken",
        "customEventIntro": "Eigen gebeurtenissen verschijnen in de actiebouwer van Recepten en worden geactiveerd via de gebeurtenisbus van Home Assistant. Gebruik ze als je je eigen automatiseringen wilt starten in plaats van apparaten rechtstreeks te bedienen.",
        "customEventNameHelp": "Leesbaar label dat in de actiekiezer van Recepten wordt getoond",
        "customEventTypeHelp": "De Home Assistant-gebeurtenistypestring die moet worden geactiveerd",
        "customEventTypes": "Eigen typen (kommagescheiden, optioneel)",
        "customTargetEntityHelp": "De volledige Home Assistant-entiteits-ID van het apparaat",
        "customTargetNameHelp": "Standaard de vriendelijke naam van de entiteit of de entiteits-ID",
        "displayNameHelp": "Standaard een leesbare versie van de servicenaam",
        "displayNameOptional": "Weergavenaam (optioneel)",
        "displayNamePickerHelp": "Getoond in keuzelijsten voor meldingsbestemmingen",
        "enableTargetNow": "Nu inschakelen als meldingsbestemming",
        "entityFound": "Gevonden: {{name}} — status: {{state}}",
        "entityFoundName": "Gevonden: {{name}}",
        "entityId": "Entiteits-ID",
        "entityIdHelp": "Volledige Home Assistant-entiteits-ID om als trigger voor alarminvoer te gebruiken",
        "entityLabel": "Entiteit",
        "entityNotFound": "Niet gevonden in Home Assistant — wordt toch opgeslagen.",
        "eventType": "Soort gebeurtenis",
        "eventTypeHelp": "Het Home Assistant-gebeurtenistype dat wordt geactiveerd wanneer deze bestemming een melding ontvangt",
        "eventTypesFilter": "Filter op soort gebeurtenis (optioneel — als er geen is geselecteerd, activeren alle gebeurtenissen)",
        "label": "Label",
        "linkExistingSensor": "Koppelen aan bestaande sensor",
        "missingEventType": "ontbrekend gebeurtenistype",
        "notifyEntityHelp": "Selecteer of voer een Home Assistant-notify-entiteit in. Browser Push-bestemmingen gebruiken HTML5-callbacks wanneer beschikbaar.",
        "notifyService": "Notify-service",
        "notifyServiceHelp": "Gebruik de naam van de Home Assistant-notify-service. Het voorvoegsel notify. is optioneel.",
        "outputModes": {
          "notificationMirror": "Elke overeenkomende melding spiegelen",
          "routedTarget": "Gerouteerde bestemming"
        },
        "payloadPresets": {
          "compact": "Compact",
          "custom_fields": "Eigen velden",
          "custom_payload": "Eigen payload",
          "full_safe": "Volledig veilig",
          "standard": "Standaard"
        },
        "payloadProfiles": {
          "basicMessage": "Eenvoudig bericht",
          "customData": "Eigen gegevens",
          "mobileApp": "Compatibiliteit met mobiele app",
          "titleMessage": "Titel + bericht"
        },
        "selectSensor": "Sensor selecteren",
        "sensorIdExtHelp": "Moet eindigen op _ext voor aan entiteiten gebonden sensoren",
        "sensorIdPatternHelp": "Moet overeenkomen met [a-z0-9_]+; eindigen op _ext wordt aanbevolen",
        "staticEventData": "JSON met statische gebeurtenisgegevens",
        "staticEventDataHelp": "Optioneel object dat wordt samengevoegd met de geactiveerde Home Assistant-gebeurtenis. Voorbeeld: {\"route\":\"security\"}",
        "targetExists": "Deze bestemming bestaat al. Bij opslaan worden de naam en de ingeschakelde status bijgewerkt.",
        "targetSensor": "Doelsensor"
      },
      "errors": {
        "eventTypeFormat": "Het gebeurtenistype mag alleen letters, cijfers en underscores bevatten",
        "alreadyRegistered": "Dit doel is al geregistreerd",
        "bindingFailed": "Koppelen van de sensor mislukt",
        "entityIdRequired": "Entiteits-ID is verplicht",
        "eventTypeRequired": "Soort gebeurtenis is verplicht",
        "lifecycleFailed": "Wijziging van de levenscyclus van het meldingsapparaat mislukt",
        "notifyEntityRequired": "Notify-entiteit is verplicht",
        "notifyServiceRequired": "Notify-service is verplicht",
        "selectExistingSensor": "Selecteer een bestaande sensor",
        "sensorIdExists": "Sensor-ID bestaat al",
        "sensorIdFormat": "De sensor-ID moet overeenkomen met [a-z0-9_]+",
        "sensorIdRequired": "Sensor-ID is verplicht",
        "sensorNameRequired": "Sensornaam is verplicht",
        "sensorNotFound": "Sensor niet gevonden"
      }
    },
    "recipes": {
      "title": "Recepten",
      "alarmReactions": "Alarmreacties",
      "inputAdapters": "Invoeradapters",
      "vacationSchedules": "Vakantieschema's",
      "addAlarmAction": "Alarmactie toevoegen",
      "editAlarmAction": "Alarmactie bewerken",
      "addSchedule": "Schema toevoegen",
      "editSchedule": "Schema bewerken",
      "noAlarmActions": "Geen alarmacties ingesteld.",
      "noSchedules": "Geen schema's ingesteld.",
      "noActions": "Geen acties",
      "test": "Testen",
      "testing": "Testen...",
      "fired": "Geactiveerd!",
      "vacation": {
        "title": "Vakantieschema's",
        "haTime": "HA-tijd",
        "schedulerStatus": "Planner",
        "schedulerActive": "actief",
        "schedulerDisabled": "uitgeschakeld",
        "registeredSchedules": "geregistreerde schema's",
        "invalidSchedulesWarning": "{{count}} ongeldige schema's zijn niet geregistreerd.",
        "invalidSchedulesWarning_one": "{{count}} ongeldig schema is niet geregistreerd.",
        "addSchedule": "Vakantieschema toevoegen",
        "editSchedule": "Schema bewerken",
        "empty": {
          "title": "Nog geen vakantieschema's.",
          "description": "Maak een eenvoudig schema om lampen of schakelaars aan te zetten terwijl je weg bent."
        },
        "name": "Naam van het schema",
        "enabled": "Ingeschakeld",
        "manualOn": "Handmatig aan",
        "manualOnHelp": "Handmatige vakantiemodus voor dit schema. Dit schakelt de geplande uitvoering niet uit.",
        "days": "Dagen",
        "everyDay": "Elke dag",
        "startTime": "Starttijd",
        "endTime": "Eindtijd",
        "startAction": "Startactie",
        "endActionHelp": "Eindacties worden alleen uitgevoerd als het schema een expliciete eindactie heeft.",
        "test": "Testen",
        "nextRun": "Volgende",
        "nextRunNone": "Geen volgende uitvoering",
        "lastRun": "Laatste",
        "neverRun": "Nooit uitgevoerd",
        "lastResult": "Laatste resultaat",
        "errors": {
          "scheduleFailed": "Schema mislukt."
        },
        "validation": {
          "nameRequired": "Naam van het schema is verplicht",
          "daysRequired": "Selecteer minstens één dag",
          "invalidTime": "Voer een geldige tijd in",
          "actionRequired": "Kies een actiebestemming en service"
        },
        "requireVacationMode": "Modus Vakantie vereisen",
        "requireVacationModeHelp": "Als dit aan staat, wordt dit schema alleen uitgevoerd zolang het alarm is ingeschakeld (vakantie).",
        "status": {
          "disabled": "Uitgeschakeld",
          "invalid": "Ongeldig",
          "no_action": "Geen actie",
          "scheduled": "Gepland",
          "completed": "Voltooid"
        },
        "scope": "Bereik",
        "manualSimulation": {
          "label": "Handmatige vakantiesimulatie",
          "description": "Zet dit schema direct aan voor handmatige aanwezigheidssimulatie of testen. De geplande begin- en eindtijden werken nog gewoon.",
          "badge": "Handmatige simulatie",
          "help": "Voert dit vakantieschema uit alsof het nu actief is. Handig voor aanwezigheidssimulatie of testen. De geplande begin- en eindtijden werken nog gewoon.",
          "on": "Handmatige simulatie aan",
          "off": "Handmatige simulatie uit"
        },
        "onlyVacationMode": {
          "label": "Alleen uitvoeren in modus Vakantie",
          "description": "Als dit aan staat, wordt dit schema alleen uitgevoerd zolang het alarm is ingeschakeld (vakantie). Zet dit uit als dezelfde aanwezigheidsroutine ook moet draaien wanneer de modus Vakantie niet actief is.",
          "badge": "Alleen modus Vakantie"
        },
        "startActions": "Startacties",
        "endActions": "Eindacties",
        "actionsHelp": "Startacties worden op de starttijd uitgevoerd. Eindacties worden alleen uitgevoerd als er een eindtijd is ingesteld.",
        "endActionsHelp": "Eindacties worden op de eindtijd uitgevoerd. Laat leeg om RUBISE waar mogelijk veilige tegenacties te laten afleiden.",
        "enabledHelp": "Laat dit vakantieschema op de geplande tijd uitvoeren.",
        "enabledBadge": "Ingeschakeld",
        "disabledBadge": "Uitgeschakeld",
        "controls": "Bediening",
        "scheduleControls": "Schemabediening",
        "scopeAndControl": "Bereik en bediening",
        "browserTime": "Browsertijd",
        "timezoneMismatch": "De tijdzones verschillen — schematijden worden in de tijd van Home Assistant geïnterpreteerd."
      },
      "manualOn": "Handmatig AAN",
      "fields": {
        "label": "Label",
        "triggerWhenAlarmStateIs": "Activeren wanneer de alarmstatus is:",
        "offTime": "Uitschakeltijd",
        "activeDays": "Actieve dagen",
        "onlyVacationMode": "Alleen actief in modus Vakantie",
        "manualOverrideActive": "Handmatige overschrijving actief",
        "manualOverrideHelp": "Dwingt aan-acties direct uit te voeren, ongeacht de alarmstatus. Handig om te testen.",
        "onTimeActions": "Acties op de aanzettijd (de uitschakeltijd keert turn_on -> turn_off automatisch om):",
        "triggerWhenSensorAlertFires": "Wanneer een sensormelding wordt geactiveerd:"
      },
      "description": "Recepten voeren eenvoudige acties uit wanneer het alarm van status verandert of een schema wordt bereikt. Ze kunnen lampen, schakelaars, scènes en scripts bedienen of compatibiliteitsgebeurtenissen uitzenden. Recepten vervangen geen Home Assistant-automatiseringen; ze bieden veelgebruikte snelkoppelingen voor het alarm.",
      "tabs": {
        "alarmReactions": "Alarmreacties",
        "actionSchedules": "Actieschema's",
        "vacationSchedules": "Vakantieschema's",
        "alarmScheduler": "Alarmplanner",
        "smartArmTriggers": "Slim inschakelen",
        "tags": "Tags"
      },
      "help": {
        "alarmReactions": "Voer acties uit wanneer het alarm een geselecteerde status bereikt, zoals geactiveerd, ingeschakeld (afwezig) of uitgeschakeld, of wanneer een gekoppelde regel voor sensormeldingen wordt geactiveerd.",
        "actionSchedules": "Voer acties uit op een vast tijdstip. Je kunt het schema eventueel beperken tot één alarmmodus.",
        "vacationSchedules": "Voer acties uit die aanwezigheid nabootsen terwijl je weg bent of de modus Vakantie actief is.",
        "alarmScheduler": "Schakel het alarm automatisch in op vaste tijden. Gepland uitschakelen is optioneel en moet met zorg worden gebruikt.",
        "smartArmTriggers": "Laat geselecteerde sensoren het inschakelen aanvragen via de normale alarmpijplijn. Slim inschakelen kan alleen inschakelen; het schakelt het alarm nooit uit."
      },
      "actions": {
        "title": "Acties",
        "add": "Actie toevoegen",
        "addReaction": "Reactie toevoegen",
        "deviceAction": "Apparaatactie",
        "deviceActionHelp": "Bedien een bekende Home Assistant-entiteit die RUBISE rechtstreeks kan verwerken, zoals een lamp, schakelaar, scène, script of helper.",
        "customEvent": "Eigen gebeurtenis",
        "customEventHelp": "Eigen gebeurtenis activeert een Home Assistant-gebeurtenis, voor compatibiliteit met automatiseringen of integraties die RUBISE niet rechtstreeks bedient.",
        "editorHelp": "Kies een geregistreerde bestemming indien beschikbaar. Gebruik een handmatige entiteits-ID alleen als de bestemming niet in de lijst staat.",
        "eventType": "Soort gebeurtenis",
        "eventData": "JSON met gebeurtenisgegevens",
        "eventDataHelp": "Gebruik geldige JSON. Gebruik {} als er geen gegevens nodig zijn.",
        "customEvents": "Eigen gebeurtenissen",
        "noTargets": "Nog geen geregistreerde bestemmingen. Open Apparaten en registreer een bestemming, of voer handmatig een entiteits-ID in.",
        "entityId": "Entiteits-ID",
        "state": "Status",
        "entityNotFound": "Entiteit niet gevonden in Home Assistant",
        "selectAction": "Actie selecteren...",
        "service": "Service, bijvoorbeeld turn_on",
        "types": {
          "device": "Apparaatactie",
          "homeAssistantService": "Home Assistant-service",
          "sceneScript": "Scène of script",
          "customEvent": "Eigen gebeurtenis"
        },
        "helpers": {
          "device": "Bedien een bekende Home Assistant-entiteit die RUBISE rechtstreeks kan verwerken, zoals een lamp, schakelaar, scène, script of helper.",
          "homeAssistantService": "Roep een Home Assistant-service aan, zoals light.turn_on, switch.turn_off of script.turn_on.",
          "sceneScript": "Activeer een scène of voer een script uit.",
          "customEvent": "Activeer een Home Assistant-gebeurtenis, voor compatibiliteit met andere automatiseringen of integraties.",
          "eventData": "Gebeurtenisgegevens moeten geldige JSON zijn. Gebruik {} als er geen gegevens nodig zijn.",
          "serviceData": "Optionele Home Assistant-servicegegevens als JSON. Gebruik {} als er geen gegevens nodig zijn."
        },
        "editor": {
          "type": "Actietype",
          "chooseRegisteredTarget": "Geregistreerde bestemming kiezen",
          "manualEntityHelp": "Gebruik dit alleen als de bestemming niet in de lijst staat.",
          "noTargets": "Geen geregistreerde bestemmingen gevonden. Voer handmatig een Home Assistant-entiteits-ID in.",
          "serviceName": "Servicenaam",
          "serviceData": "JSON met servicegegevens",
          "addSuccessAction": "Actie na succes toevoegen",
          "addReactionAction": "Reactieactie toevoegen",
          "addScheduledAction": "Geplande actie toevoegen",
          "addStartAction": "Startactie toevoegen",
          "addEndAction": "Eindactie toevoegen",
          "target": "Bestemming",
          "manualEntityId": "Handmatige entiteits-ID",
          "remove": "Actie verwijderen"
        },
        "validation": {
          "invalidJson": "Gebeurtenisgegevens moeten geldige JSON zijn. Gebruik {} als er geen gegevens nodig zijn."
        },
        "compatibilityAcknowledge": "Ik begrijp dat deze compatibiliteitsactie de geselecteerde Home Assistant-entiteit kan bedienen.",
        "compatibilityWarning": "Geavanceerde handmatige service-aanroepen omzeilen de geregistreerde actie-editor. RUBISE valideert hun domein, service, entiteit en gegevens nog steeds op het moment van uitvoering.",
        "devicesGroup": "Apparaten",
        "eventOptionPrefix": "[Gebeurtenis] {{name}}"
      },
      "dialogs": {
        "addReaction": "Alarmreactie toevoegen",
        "editReaction": "Alarmreactie bewerken",
        "reactionSubtitle": "Stuur een Home Assistant-actie wanneer geselecteerde alarmstatussen zich voordoen of een gekoppelde sensormelding wordt geactiveerd.",
        "triggerHelp": "Kies welke alarmstatussen deze reactie uitvoeren. Voorbeeld: Geactiveerd zet lampen aan wanneer het alarm afgaat.",
        "actionScheduleSubtitle": "Voer acties uit op een vast tijdstip. Je kunt het schema eventueel beperken tot één alarmmodus.",
        "vacationSubtitle": "Voer acties uit die aanwezigheid nabootsen terwijl je weg bent of de modus Vakantie actief is.",
        "alarmScheduleSubtitle": "Vraag het inschakelen of eventueel uitschakelen van het alarm aan via de bestaande alarmpijplijn.",
        "overnightHelp": "Nachtelijke bereiken worden ondersteund. Bijvoorbeeld: 22:00 tot 06:00 begint op de geselecteerde dag en loopt door tot de volgende ochtend.",
        "sensorAlertTriggerHelp": "Kies regels voor sensormeldingen die deze reactie uitvoeren wanneer ze worden geactiveerd, ook als geen enkele telefoon de melding ontvangt. Gebruik alarmstatussen, regels voor sensormeldingen, of beide.",
        "noSensorAlertRules": "Nog geen regels voor sensormeldingen. Voeg er een toe op het tabblad Sensormeldingen."
      },
      "validation": {
        "nameRequired": "Naam is verplicht",
        "daysRequired": "Selecteer minstens één dag",
        "invalidTime": "Voer een geldige tijd in",
        "invalidJson": "Gebeurtenisgegevens moeten geldige JSON zijn. Gebruik {} als er geen gegevens nodig zijn.",
        "triggerRequired": "Selecteer minstens één alarmstatus of regel voor sensormeldingen"
      },
      "modeFilters": {
        "always": "Altijd",
        "disarmed": "Alleen als uitgeschakeld",
        "armedHome": "Alleen als ingeschakeld (thuis)",
        "armedAway": "Alleen als ingeschakeld (afwezig)",
        "armedNight": "Alleen als ingeschakeld (nacht)",
        "armedVacation": "Alleen als ingeschakeld (vakantie)",
        "armedCustomBypass": "Alleen als ingeschakeld (aangepaste bypass)"
      },
      "actionSchedules": {
        "add": "Actieschema toevoegen",
        "edit": "Actieschema bewerken",
        "modeFilter": "Beperking op alarmmodus",
        "empty": {
          "title": "Nog geen actieschema's.",
          "description": "Voeg een schema toe om eenvoudige Home Assistant-acties op een vast tijdstip uit te voeren."
        },
        "startActions": "Startacties",
        "endActions": "Eindacties",
        "regenerateEndActions": "Eindacties opnieuw genereren",
        "regenerateConfirm": "De huidige eindacties vervangen door veilige tegenacties, afgeleid van de startacties?",
        "endActionsHelp": "Eindacties worden op de eindtijd uitgevoerd in de getoonde volgorde. Ze worden los van de startfase opgeslagen."
      },
      "scheduler": {
        "add": "Alarmschema toevoegen",
        "edit": "Alarmschema bewerken",
        "alarmAction": "Alarmactie",
        "time": "Tijd",
        "timezone": "Tijdzone",
        "allowDisarm": "Dit schema toestaan het alarm uit te schakelen",
        "allowDisarmHelp": "Gepland uitschakelen kan de beveiliging verminderen. Schakel het alleen in voor vertrouwde routines.",
        "disarmWarning": "Gepland uitschakelen kan de beveiliging verminderen. Gebruik het alleen voor vertrouwde routines.",
        "disarmBadge": "Gepland uitschakelen",
        "successActions": "Acties na succes",
        "successActionsHelp": "Optionele acties die alleen worden uitgevoerd nadat de geplande alarmactie is geslaagd.",
        "empty": {
          "title": "Nog geen alarmschema's.",
          "description": "Voeg een schema toe om het alarm automatisch in te schakelen."
        },
        "actions": {
          "armHome": "Thuis inschakelen",
          "armAway": "Afwezig inschakelen",
          "armNight": "Nacht inschakelen",
          "armVacation": "Vakantie inschakelen",
          "armCustomBypass": "Aangepaste bypass inschakelen",
          "disarm": "Uitschakelen"
        },
        "pinPolicies": {
          "backend": "Alarminstellingen gebruiken",
          "always": "PIN-code altijd vereisen",
          "never": "Geen PIN-code, alleen als de backend het toestaat"
        },
        "validation": {
          "disarmRequiresConfirmation": "Schakel de bevestiging voor gepland uitschakelen in voordat je een schema voor uitschakelen opslaat."
        },
        "approved": "Goedgekeurd",
        "approvalRequired": "Goedkeuring vereist",
        "reviewApprove": "Controleren en goedkeuren",
        "approvalConfirm": "Dit exacte schema goedkeuren? Latere wijzigingen aan de actie, timing, herhaling of acties na succes trekken de goedkeuring in. De tijd volgt automatisch Home Assistant.",
        "scopedApprovalHelp": "Door wijzigingen op te slaan wordt eerdere goedkeuring ingetrokken. Een beheerder moet precies deze actie, timing, herhaling en definitie van acties na succes controleren en goedkeuren voordat het kan worden ingeschakeld. De schematijd volgt automatisch Home Assistant."
      },
      "reactions": {
        "add": "Reactie toevoegen",
        "edit": "Reactie bewerken",
        "sensorAlertBadge": "Sensormelding: {{name}}",
        "ruleRemoved": "Regel verwijderd"
      },
      "schedules": {
        "addActionSchedule": "Actieschema toevoegen",
        "addVacationSchedule": "Vakantieschema toevoegen"
      },
      "smartArm": {
        "add": "Trigger voor Slim inschakelen toevoegen",
        "enableFeature": "Triggers voor Slim inschakelen inschakelen",
        "globalStatus": "Slim inschakelen",
        "enabled": "Ingeschakeld",
        "disabled": "Uitgeschakeld",
        "invalid": "Ongeldig",
        "rulesConfigured": "regels ingesteld",
        "conditions": "Voorwaarden",
        "cooldown": "{{seconds}} s wachttijd",
        "oncePerWindow": "Eenmaal per schemavenster",
        "delay": "openstaande vertraging",
        "lastResult": "Laatste resultaat",
        "lastOk": "Klaar om in te schakelen",
        "test": "Testen",
        "testWouldRun": "De test zou het inschakelen aanvragen",
        "testWouldNotRun": "De test zou niet worden uitgevoerd",
        "sourceUnknown": "Onbekende bron",
        "safetyNote": "Triggers voor Slim inschakelen vragen het inschakelen alleen aan via de bestaande alarmpijplijn. Ze kunnen niet uitschakelen, PIN-regels niet omzeilen en de alarmstatus niet rechtstreeks wijzigen.",
        "armOnlyWarning": "Slim inschakelen kan alleen inschakelen. Gebruik de Alarmplanner voor uitschakelen op klokbasis, en houd uitschakelen daar opt-in.",
        "empty": {
          "title": "Nog geen triggers voor Slim inschakelen.",
          "description": "Voeg een trigger toe zodat een vertrouwde sensor het inschakelen kan aanvragen wanneer aan de juiste voorwaarden is voldaan."
        },
        "pending": {
          "title": "Slim inschakelen in afwachting",
          "runsAt": "wordt uitgevoerd om",
          "cancel": "Openstaande inschakeling annuleren"
        },
        "dialog": {
          "add": "Trigger voor Slim inschakelen toevoegen",
          "edit": "Trigger voor Slim inschakelen bewerken",
          "subtitle": "Kies een sensor, trigger, inschakelactie, schema en beveiligingen. Deze functie vraagt alleen om in te schakelen."
        },
        "templates": {
          "title": "Startsjablonen",
          "leave_house": {
            "title": "Het huis verlaten",
            "description": "Gebruik een laatste uitgang, poort of buitendeur om Afwezig inschakelen aan te vragen."
          },
          "bedtime": {
            "title": "Bedtijd",
            "description": "Gebruik een gang- of slaapkamersensor om 's avonds Nacht inschakelen aan te vragen."
          },
          "manual_sensor": {
            "title": "Eigen sensor",
            "description": "Begin met een eenvoudig verzoek om in te schakelen op basis van een sensor."
          },
          "area_protection": {
            "title": "Gebiedsbeveiliging",
            "description": "Gebruik een gebiedssensor om na een openstaande vertraging een gekozen modus aan te vragen."
          }
        },
        "sections": {
          "source": "Bron",
          "trigger": "Trigger",
          "action": "Inschakelverzoek",
          "schedule": "Schema",
          "conditions": "Beveiligingen"
        },
        "fields": {
          "name": "Naam van de trigger",
          "enabledHelp": "Uitgeschakelde triggers voor Slim inschakelen blijven opgeslagen maar vragen het inschakelen niet aan.",
          "manualEntity": "Handmatige Home Assistant-entiteits-ID",
          "durationSeconds": "Duur in seconden",
          "windowSeconds": "Sluitvenster in seconden",
          "delaySeconds": "Openstaande vertraging in seconden",
          "pinPolicy": "PIN-beleid",
          "allowCancel": "Annuleren toestaan tijdens openstaande vertraging",
          "allowCancelHelp": "Als de sensor tijdens de vertraging terugschakelt, wordt het openstaande inschakelen geannuleerd. Dit geldt niet voor ‘Wordt actief’ en ‘Gaat open’, omdat knoppen en bewegingssensoren vanzelf terug naar rust gaan.",
          "from": "Van",
          "to": "Tot",
          "timezone": "Tijdzone",
          "blockTriggered": "Blokkeren terwijl het alarm is geactiveerd",
          "blockTriggeredHelp": "Voorkomt dat tijdens een actief alarm een nieuw verzoek om in te schakelen start.",
          "blockPending": "Blokkeren terwijl het alarm in afwachting is",
          "blockPendingHelp": "Voorkomt dat verzoeken voor Slim inschakelen zich opstapelen bovenop de ingangs- of uitgangsvertraging.",
          "blockSos": "Blokkeren tijdens SOS / Dwang",
          "blockSosHelp": "Noodincidenten voorkomen automatische verzoeken om in te schakelen.",
          "cooldownSeconds": "Wachttijd in seconden",
          "disarmBlockSeconds": "Wachten na uitschakelen (seconden)",
          "disarmBlockHelp": "De sensor kan niet zo kort na het uitschakelen inschakelen, zodat thuiskomen het alarm niet opnieuw inschakelt. 0 zet dit uit.",
          "oncePerWindow": "Eenmaal per schemavenster",
          "oncePerWindowHelp": "Voorkomt dat dezelfde trigger tijdens één schemavenster herhaaldelijk inschakelt."
        },
        "sources": {
          "choose": "Sensorbron kiezen",
          "managed": "Beheerde sensoren",
          "rfBridge": "RF Bridge-sensoren",
          "binarySensors": "Binaire Home Assistant-sensoren",
          "sensor": "Beheerde sensor",
          "rf_bridge_sensor": "RF Bridge-sensor",
          "ha_binary_sensor": "Binaire Home Assistant-sensor",
          "service": "Servicebron"
        },
        "sourceHelp": "Gebruik vertrouwde sensoren die bewust aanwezigheid of vertrekgedrag weergeven. Bronnen voor Slim inschakelen mogen geen sensoren zijn die vaak heen en weer springen of per ongeluk activeren.",
        "triggers": {
          "becomesActive": "Wordt actief",
          "becomesInactive": "Wordt inactief",
          "opens": "Gaat open",
          "closes": "Gaat dicht",
          "activeFor": "Actief gedurende",
          "inactiveFor": "Inactief gedurende",
          "opensThenCloses": "Gaat open en dan dicht"
        },
        "triggerHelp": "Kies de sensorovergang die het inschakelen moet aanvragen. Triggers met een duur wachten voordat de voorwaarden worden beoordeeld.",
        "pinPolicies": {
          "useAlarmSettings": "Alarminstellingen gebruiken",
          "neverRequirePin": "Geen PIN-code, alleen als de backend het toestaat",
          "requireConfirmation": "Bevestiging vereisen"
        },
        "schedule": {
          "always": "Altijd actief",
          "scheduled": "Gepland",
          "disabled": "Uitgeschakeld"
        },
        "scheduleHelp": {
          "always": "Deze trigger kan op elk moment het inschakelen aanvragen.",
          "scheduled": "Deze trigger vraagt het inschakelen alleen aan binnen het geselecteerde tijdvenster. Nachtelijke bereiken worden ondersteund.",
          "disabled": "De trigger is opgeslagen maar vraagt het inschakelen niet aan totdat hij weer wordt ingeschakeld."
        },
        "validation": {
          "sourceRequired": "Selecteer een bronsensor of voer een entiteit van een binaire Home Assistant-sensor in."
        },
        "blockReasons": {
          "none": "Geen blokkeringsreden",
          "disabled": "Uitgeschakeld",
          "global_disabled": "Slim inschakelen uitgeschakeld",
          "validation_failed": "Validatie mislukt",
          "schedule_disabled": "Schema uitgeschakeld",
          "outside_schedule": "Buiten het schema",
          "alarm_state_not_allowed": "Alarmstatus niet toegestaan",
          "alarm_triggered": "Alarm is geactiveerd",
          "alarm_pending": "Alarm is in afwachting",
          "sos_active": "SOS / Dwang actief",
          "pending_exists": "Er is nog een verzoek voor Slim inschakelen in afwachting",
          "cooldown_active": "Wachttijd actief",
          "already_ran_this_window": "Al uitgevoerd tijdens dit schemavenster",
          "clear_zone_active": "Een vereiste zone in rust is actief",
          "clear_sensor_active": "Een vereiste sensor in rust is actief",
          "required_entity_inactive": "Een vereiste entiteit is inactief",
          "required_entity_active": "Een entiteit die inactief moet zijn, is actief",
          "no_motion_window": "Voorwaarde voor geen beweging niet voldaan",
          "presence_home": "Volgens de aanwezigheidsvoorwaarde is er iemand thuis",
          "presence_away": "Volgens de aanwezigheidsvoorwaarde is iedereen weg",
          "requires_confirmation": "Bevestiging vereist",
          "pending_expired": "De vertraging eindigde terwijl Home Assistant uit stond",
          "confirmation_not_sent": "Er kon geen telefoon om bevestiging worden gevraagd",
          "dependency_suspended": "Gepauzeerd: een gebruikte sensor is uitgezet of verwijderd",
          "no_matching_rule": "Geen overeenkomende regel",
          "source_inactive": "Bron is inactief",
          "rule_not_found": "Regel niet gevonden",
          "disarm_not_supported": "Slim inschakelen kan niet uitschakelen",
          "invalid_alarm_action": "Ongeldige inschakelactie",
          "source_required": "Bron vereist",
          "invalid_schedule": "Ongeldig schema",
          "days_required": "Selecteer minstens één dag",
          "allowed": "Toegestaan",
          "feature_disabled": "Slim inschakelen uitgeschakeld",
          "rule_disabled": "Regel uitgeschakeld",
          "schedule_inactive": "Buiten het schema",
          "pending_rule_exists": "Er is nog een verzoek voor Slim inschakelen in afwachting",
          "already_fired_this_window": "Al uitgevoerd tijdens dit schemavenster",
          "zone_not_clear": "Een vereiste zone in rust is actief",
          "sensor_not_clear": "Een vereiste sensor in rust is actief",
          "entity_condition_failed": "Entiteitsvoorwaarde niet voldaan",
          "motion_recently_detected": "Voorwaarde voor recente beweging niet voldaan",
          "manual_disarm_block": "Geblokkeerd na handmatig uitschakelen",
          "unknown_source": "Onbekende bron",
          "trigger_not_matched": "Triggervoorwaarde niet voldaan",
          "waiting_for_close": "Wacht op sluitgebeurtenis",
          "location_profile_disabled": "Profiel voor vertrek van de telefoon uitgeschakeld",
          "location_safety_ack_required": "Bevestiging van veiligheid vereist",
          "location_entity_required": "Aanwezigheidsentiteit vereist",
          "location_invalid_entity": "Ongeldige aanwezigheidsentiteit",
          "location_state_unsafe": "Aanwezigheidsstatus is onbekend of niet beschikbaar",
          "location_not_home_before_departure": "Entiteit was niet Thuis vóór het vertrek",
          "location_not_away": "Entiteit is niet weg van Thuis",
          "location_not_everyone_away": "Niet iedereen die is geselecteerd is weg",
          "location_stale": "Aanwezigheidsupdate is te oud",
          "location_condition_failed": "Een voorwaarde om niet in te schakelen is actief",
          "location_episode_active": "Er is al een vertrekepisode in afwachting",
          "location_episode_completed": "Deze vertrekepisode is al uitgevoerd",
          "location_alarm_not_disarmed": "Alarm is niet uitgeschakeld",
          "household_home": "Er is iemand thuis",
          "household_unavailable": "Aanwezigheid van het huishouden is niet beschikbaar",
          "household_unknown": "De locatie van een huishoudlid is onbekend",
          "user_absent": "Persoon is als Afwezig gemarkeerd"
        }
      },
      "locationAware": {
        "title": "Inschakelen bij vertrek van de telefoon",
        "description": "Schakel het alarm optioneel in wanneer geselecteerde Home Assistant-aanwezigheidsentiteiten Thuis verlaten. Hierbij wordt alleen de zone Thuis van Home Assistant gebruikt.",
        "globalEnabled": "Inschakelen bij vertrek van de telefoon aanzetten",
        "add": "Telefoonprofiel voor inschakelen toevoegen",
        "minutes": "min respijt",
        "episode": "Episode",
        "resetEpisode": "Episode resetten",
        "testWouldArm": "De test zou het inschakelen aanvragen",
        "testWouldNotArm": "De test zou niet inschakelen",
        "testArmAccepted": "Testinschakeling geaccepteerd",
        "testArmFailed": "Testinschakeling mislukt",
        "safetyNote": "Inschakelen bij vertrek van de telefoon is optioneel en voorzichtig. Het schakelt nooit uit, slaat gps-locaties alleen op als die optie aanstaat en controleert of het alarm nog is uitgeschakeld voordat het inschakelen wordt aangevraagd.",
        "armOnlyWarning": "Deze functie kan alleen inschakelen. Het schakelt het alarm nooit uit en omzeilt de normale alarmpijplijn nooit.",
        "policyHelp": "Specifieke persoon bewaakt één geselecteerde persoon. Elke geselecteerde bewaakt de eerste geselecteerde entiteit die Thuis verlaat. Iedereen geselecteerd wacht totdat alle geselecteerde entiteiten weg zijn.",
        "noPresenceEntities": "Er zijn geen person- of device_tracker-entiteiten gevonden. Maak eerst een Home Assistant-persoon of apparaattracker aan.",
        "safetyAckText": "Bekijk dit zorgvuldig voordat je het inschakelt. Onbekende of niet-beschikbare locatiestatussen leiden tot niet inschakelen, en telefoons die na een herstart al weg zijn, schakelen pas in nadat ze weer Thuis zijn gekomen en opnieuw zijn vertrokken.",
        "empty": {
          "title": "Nog geen profielen voor vertrek van de telefoon.",
          "description": "Voeg een profiel toe om het inschakelen aan te vragen nadat een geselecteerde telefoon of persoon Thuis verlaat."
        },
        "dialog": {
          "add": "Inschakelen bij vertrek van de telefoon toevoegen",
          "edit": "Inschakelen bij vertrek van de telefoon bewerken",
          "subtitle": "Gebruik person- of device_tracker-entiteiten van Home Assistant om het inschakelen na vertrek aan te vragen. RUBISE slaat locatiewaarden niet op."
        },
        "sections": {
          "departure": "Vertrektrigger",
          "armRequest": "Verzoek om in te schakelen",
          "conditions": "Niet inschakelen wanneer",
          "notificationRouting": "Meldingsroutering"
        },
        "fields": {
          "name": "Profielnaam",
          "enabledHelp": "Uitgeschakelde profielen blijven opgeslagen maar vragen het inschakelen niet aan.",
          "triggerPolicy": "Triggerbeleid",
          "entities": "Aanwezigheidsentiteiten",
          "primaryEntity": "Specifieke persoon",
          "graceMinutes": "Minuten respijtperiode",
          "recentUpdateHours": "Uren voor het venster van recente updates",
          "requireRecentUpdate": "Recente aanwezigheidsupdate vereisen",
          "requireRecentUpdateHelp": "Blokkeert het inschakelen als de geselecteerde aanwezigheidsentiteiten niet recent zijn bijgewerkt.",
          "requireConfirmedLocation": "Wachten op een bevestigde locatie voordat wordt ingeschakeld",
          "requireConfirmedLocationHelp": "Als dit uit staat, schakelt RUBISE in wanneer het aftellen eindigt, ook als deze telefoon geen nieuwe locatie kan sturen. Een melding dat iemand thuis is, annuleert het nog steeds.",
          "manualDisarmSuppression": "Onderdrukken na handmatig uitschakelen",
          "manualDisarmSuppressionHelp": "Nadat dit profiel heeft ingeschakeld, schakelt het pas weer in als de vertrekentiteit weer Thuis komt en opnieuw vertrekt.",
          "safetyAcknowledged": "Ik begrijp dat dit het alarm kan inschakelen wanneer geselecteerde telefoons Thuis verlaten.",
          "graceRadiusEnabled": "Diagnostische kaartmarge tonen",
          "graceRadiusDistance": "Weergavemarge op de kaart",
          "graceRadiusUnit": "Eenheid",
          "graceRadiusHelp": "Alleen visuele hulp. De status in Home Assistant bepaalt nog steeds Thuis of Weg; deze marge geeft nooit toestemming om in te schakelen.",
          "behavior": "Na de respijtperiode van vertrek",
          "targetArmMode": "Doelmodus voor inschakelen",
          "quickArmDevice": "Meldingsapparaat voor Snel inschakelen",
          "chooseNotificationDevice": "Meldingsapparaat kiezen",
          "quickArmDeviceHelp": "De vertrekprompt wordt alleen naar dit ingestelde meldingsapparaat gestuurd.",
          "quickArmAuthentication": "Authenticatie voor Snel inschakelen",
          "assignedUser": "Toegewezen RUBISE-gebruiker",
          "chooseUser": "Gebruiker kiezen",
          "assignedUserHelp": "Vereist voor Snel inschakelen zonder PIN-code, zodat de rechten kunnen worden gecontroleerd zonder te raden.",
          "blockedResultRoute": "Melden wanneer het verzoek om in te schakelen wordt geblokkeerd",
          "primaryNotificationTarget": "Primaire meldingsbestemming",
          "notificationGroups": "Meldingsgroepen"
        },
        "policies": {
          "specificPerson": "Specifieke persoon vertrekt",
          "anySelected": "Elke geselecteerde persoon vertrekt",
          "everyoneSelected": "Iedereen die is geselecteerd is weg"
        },
        "conditions": {
          "help": "Deze optionele beveiligingen staan los van de vertrektrigger. Als een voorwaarde niet kan worden beoordeeld, schakelt het profiel niet in.",
          "add": "Voorwaarde toevoegen",
          "entity": "Entiteits-ID",
          "operator": "Operator",
          "value": "Waarde",
          "operators": {
            "stateEquals": "Status is gelijk aan",
            "stateNotEquals": "Status is niet gelijk aan",
            "stateIn": "Status is een van",
            "numericAbove": "Numerieke status boven",
            "numericBelow": "Numerieke status onder",
            "isUnknown": "Is onbekend",
            "isUnavailable": "Is niet beschikbaar"
          }
        },
        "validation": {
          "entityRequired": "Selecteer minstens één persoon of apparaattracker.",
          "primaryRequired": "Kies de specifieke persoon die moet worden bewaakt.",
          "safetyAckRequired": "Bevestig de veiligheidsopmerking voordat je dit profiel inschakelt.",
          "quickArmDeviceRequired": "Kies het meldingsapparaat dat de prompt voor Snel inschakelen moet ontvangen.",
          "quickArmUserRequired": "Kies de RUBISE-gebruiker voor Snel inschakelen zonder PIN-code.",
          "quickArmNoPinAckRequired": "Bevestig de waarschuwing voor Snel inschakelen zonder PIN-code voordat je opslaat.",
          "notificationTargetRequired": "Kies minstens één meldingsapparaat of -groep voor dit vertrekprofiel."
        },
        "setupAndTest": "Instellen en testen",
        "setupPrimary": "Inschakelen bij vertrek van de telefoon instellen",
        "onboardingAction": "Profiel toevoegen",
        "viewSetupSteps": "Installatiestappen bekijken",
        "status": {
          "noProfiles": "Uit - geen profielen",
          "paused": "Gepauzeerd",
          "monitoring": "{count} profielen worden bewaakt"
        },
        "master": {
          "title": "Automatisering bij vertrek van de telefoon",
          "description": "Als dit uit staat, zijn alle profielen voor vertrek van de telefoon gepauzeerd. De handmatige alarmbediening en opgeslagen profielinstellingen blijven ongewijzigd."
        },
        "readiness": {
          "ready": "Gereed",
          "paused": "Gepauzeerd",
          "needs_home_zone": "Aandacht nodig",
          "needs_presence_entity": "Aandacht nodig",
          "entity_unavailable": "Aandacht nodig",
          "presence_stale": "Aandacht nodig",
          "coordinates_unavailable": "Kaartmarkering niet beschikbaar",
          "invalid_profile": "Aandacht nodig",
          "condition_error": "Geblokkeerd",
          "blocked": "Geblokkeerd",
          "waiting_for_departure": "Wacht op vertrek",
          "grace_active": "Respijtperiode",
          "already_armed": "Overgeslagen",
          "suppressed": "Onderdrukt",
          "needs_notification_target": "Meldingsbestemming nodig"
        },
        "readinessDescriptions": {
          "ready": "Het profiel heeft de informatie die nodig is voor een veilige vertrekepisode.",
          "feature_disabled": "De automatisering bij vertrek van de telefoon of Slim inschakelen is gepauzeerd.",
          "location_profile_disabled": "Dit profiel is opgeslagen maar uitgeschakeld.",
          "needs_home_zone": "De locatie of straal van de zone Thuis in Home Assistant is niet beschikbaar.",
          "needs_presence_entity": "Kies een geldige person- of device_tracker-entiteit.",
          "entity_unavailable": "De geselecteerde aanwezigheidsentiteit is onbekend of niet beschikbaar.",
          "presence_stale": "De geselecteerde telefoon of persoon heeft geen recente update gegeven.",
          "coordinates_unavailable": "Deze tracker deelt alleen de zonestatus. Inschakelen bij vertrek kan nog werken, maar de markering kan niet worden getoond.",
          "invalid_profile": "Het profiel heeft ontbrekende of ongeldige instellingen.",
          "condition_error": "Een voorwaarde om niet in te schakelen kon niet worden beoordeeld.",
          "location_condition_failed": "Een voorwaarde om niet in te schakelen is actief.",
          "already_armed": "Het alarm is niet uitgeschakeld, dus er wordt geen automatisch verzoek om in te schakelen gedaan.",
          "waiting_for_departure": "Het profiel wacht op een echte overgang van Thuis naar Weg.",
          "already_away_no_episode": "De geselecteerde entiteit is al weg. Kom terug Thuis en vertrek dan opnieuw om een nieuwe vertrekepisode te starten.",
          "grace_active": "Er is een vertrek gedetecteerd en de respijtperiode loopt.",
          "suppressed": "De bescherming tegen handmatig uitschakelen onderdrukt een ander automatisch verzoek om in te schakelen voor dit vertrek.",
          "allowed": "De huidige controles zijn geslaagd.",
          "location_not_away": "De geselecteerde entiteit is niet weg van Thuis.",
          "location_not_everyone_away": "Nog niet iedereen die is geselecteerd is weg.",
          "location_stale": "De aanwezigheidsgegevens zijn te oud.",
          "location_alarm_not_disarmed": "Het alarm is niet uitgeschakeld.",
          "paused_alarm_not_disarmed": "Het vernieuwen van de locatie is gepauzeerd omdat het alarm niet is uitgeschakeld. De controles worden hervat zodra het alarm is uitgeschakeld.",
          "location_grace_radius_unavailable": "Het voorbeeld van de kaartmarge heeft live coördinaten van de geselecteerde tracker nodig.",
          "location_within_grace_radius": "De geselecteerde tracker bevindt zich visueel binnen de zone Thuis plus de diagnostische kaartmarge.",
          "quick_arm_device_required": "Kies het meldingsapparaat dat de prompt voor Snel inschakelen moet ontvangen.",
          "quick_arm_user_required": "Kies de RUBISE-gebruiker die door dit profiel voor Snel inschakelen zonder PIN-code is gemachtigd.",
          "quick_arm_no_pin_ack_required": "Bevestig de waarschuwing voor Snel inschakelen zonder PIN-code voordat je dit profiel inschakelt.",
          "quick_arm_prompt_failed": "RUBISE kon de prompt voor Snel inschakelen niet versturen.",
          "monitor_only": "Dit profiel registreert het vertrekresultaat maar schakelt niet in en stuurt geen actieprompt.",
          "stale_departure_episode": "Deze actie voor Snel inschakelen komt niet meer overeen met de huidige vertrekepisode.",
          "notification_target_required": "Kies minstens één meldingsapparaat of -groep voordat je dit profiel inschakelt.",
          "notification_target_unavailable": "De ingestelde meldingsbestemming voor vertrek heeft geen ingeschakelde apparaten.",
          "diagnostic_map_margin_only": "De weergavemarge is alleen visueel. De Thuis/Weg-status in Home Assistant blijft bepalend.",
          "stale_home_verification_disabled": "Verificatie van verouderde Thuis-status is voor dit profiel uitgeschakeld.",
          "fresh_home": "De geselecteerde telefoon of persoon is Thuis en de update is nog recent.",
          "stale_home": "De geselecteerde telefoon of persoon is nog Thuis maar heeft recent niet bijgewerkt.",
          "no_companion_refresh_target": "Voor dit profiel is geen compatibel Companion App-meldingsapparaat ingesteld.",
          "multiple_companion_refresh_targets": "Er is meer dan één compatibele Companion App-bestemming gevonden. Kies één meldingsbestemming.",
          "stale_home_no_refresh_target": "De Thuis-update is verouderd, maar RUBISE heeft geen compatibel Companion App-apparaat om een nieuwe update aan te vragen.",
          "location_refresh_pending": "Een verzoek om de locatie te vernieuwen wacht al op antwoord.",
          "location_refresh_cooldown": "Er is onlangs al een verzoek om de locatie te vernieuwen gedaan. RUBISE wacht voordat het opnieuw vraagt.",
          "location_refresh_no_timely_response": "Home Assistant heeft de vernieuwingsopdracht geaccepteerd, maar er is binnen het tijdige antwoordvenster geen trackerupdate waargenomen.",
          "location_refresh_command_received_no_tracker_yet": "De telefoon lijkt de vernieuwingsopdracht te hebben ontvangen, maar Home Assistant heeft nog geen nieuwe trackerupdate ontvangen.",
          "location_refresh_phone_ack_no_tracker_update": "De telefoon lijkt de vernieuwingsopdracht te hebben ontvangen, maar Home Assistant ontving geen nieuwe trackerupdate voordat het late antwoordvenster verstreek.",
          "location_refresh_no_phone_ack": "RUBISE kon niet bevestigen dat de telefoon de opdracht om de locatie te vernieuwen heeft ontvangen, en er is geen nieuwe trackerupdate waargenomen.",
          "location_refresh_no_response": "Er is geen nieuwe locatie-update van Home Assistant waargenomen voordat het late antwoordvenster verstreek.",
          "location_refresh_no_response_final": "Er is geen trackerupdate waargenomen voordat het late antwoordvenster verstreek.",
          "location_refresh_request_failed": "Home Assistant heeft het verzoek om de Companion-locatie te vernieuwen geweigerd.",
          "tracker_updated_after_refresh": "Home Assistant heeft deze tracker bijgewerkt na het vernieuwingsverzoek.",
          "tracker_updated_still_home": "De tracker is na het vernieuwingsverzoek bijgewerkt en is nog steeds Thuis.",
          "tracker_updated_away": "De tracker is na het vernieuwingsverzoek bijgewerkt en is Weg. Voor het inschakelen blijft een normale statuswijziging van Thuis naar Weg vereist.",
          "tracker_updated_unavailable": "De tracker is na het vernieuwingsverzoek bijgewerkt maar is onbekend of niet beschikbaar.",
          "home_update_not_stale": "De geselecteerde Thuis-update is niet oud genoeg om verificatie van een verouderde Thuis-status aan te vragen.",
          "not_home": "De geselecteerde telefoon of persoon is op dit moment niet Thuis.",
          "companion_location_refresh_unavailable": "De adapter voor het vernieuwen van de Companion-locatie is niet beschikbaar.",
          "last_update_trigger_push_notification": "De Companion App meldde een trigger voor een locatie-update via pushmelding.",
          "last_update_trigger_observed": "De sensor voor de laatste updatetrigger van de Companion App is veranderd na het vernieuwingsverzoek.",
          "user_absent": "Gepauzeerd terwijl deze persoon als Afwezig is gemarkeerd. Het wordt vanzelf hervat wanneer de afwezigheid eindigt."
        },
        "map": {
          "title": "Voorbeeld van de zone Thuis",
          "currentHomeZone": "Huidige zone Thuis",
          "radius": "Straal: {radius} m",
          "homeZoneNeedsAttention": "De zone Thuis heeft aandacht nodig. RUBISE kan Inschakelen bij vertrek van de telefoon pas veilig gebruiken als Home Assistant een geldige locatie en straal voor Thuis heeft.",
          "liveLocationNote": "Live locaties worden alleen in dit voorbeeld van de installatie getoond en niet door RUBISE opgeslagen.",
          "coordinatesUnavailable": "Coördinaten niet beschikbaar. Deze tracker levert momenteel alleen de zonestatus.",
          "coordinatesUnavailableShort": "Kaartmarkering niet beschikbaar: deze tracker levert alleen de zonestatus.",
          "lastUpdated": "Laatst bijgewerkt",
          "updatedSeconds": "{seconds} s geleden bijgewerkt",
          "accuracy": "Nauwkeurigheid +/- {meters} m",
          "diagnosticOnly": "De kaart is alleen diagnostisch; de entiteitsstatus in Home Assistant blijft bepalend voor automatisering.",
          "markerAvailable": "Kaartvoorbeeld beschikbaar",
          "noSelectedTrackers": "Nog geen trackers geselecteerd."
        },
        "test": {
          "safeReadiness": "Veilige gereedheidstest uitvoeren",
          "simulateDeparture": "Vertrek simuleren",
          "noAlarmActionPerformed": "Er is geen alarmactie uitgevoerd.",
          "wouldRequest": "De test zou het inschakelen aanvragen",
          "wouldNotRequest": "De test zou niet inschakelen",
          "simulationComplete": "Simulatie voltooid",
          "simulationWouldArm": "RUBISE zou {action} aanvragen"
        },
        "setup": {
          "title": "Inschakelen bij vertrek van de telefoon instellen",
          "subtitle": "RUBISE gebruikt de zone Thuis en de aanwezigheidsentiteiten van Home Assistant. Het gebruikt geen externe kaartprovider en schakelt nooit automatisch uit.",
          "homeBoundary": "1. Je grens van Thuis",
          "homeBoundaryIntro": "RUBISE maakt geen eigen kaartgrens. Het gebruikt het middelpunt en de straal van de zone Thuis van Home Assistant en bewaakt daarna de ingestelde persoon of telefoon op een wijziging van Thuis naar Weg.",
          "openZoneSettings": "Zone-instellingen van Home Assistant openen",
          "zoneSteps": {
            "openSettings": "Open de Home Assistant-instellingen.",
            "openZones": "Open Gebieden, labels en zones.",
            "selectHome": "Selecteer de zone Thuis.",
            "adjust": "Pas indien nodig de kaartpositie, de gps-coördinaten of de straal aan.",
            "save": "Sla op, ga terug naar RUBISE en vernieuw deze checklist."
          },
          "phoneTracking": "2. Het volgen van de telefoonlocatie instellen",
          "phoneTrackingIntro": "Voor betrouwbare vertrekdetectie moet Home Assistant locatie-updates op de achtergrond van de telefoon ontvangen.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Installeer de Home Assistant Companion App en meld je aan.",
          "iphoneAlways": "Sta in de iOS-instellingen Locatietoegang toe: Altijd.",
          "iphonePrecise": "Houd Nauwkeurige locatie ingeschakeld.",
          "androidTitle": "Android",
          "androidInstall": "Installeer de Home Assistant Companion App en meld je aan.",
          "androidAlways": "Sta locatie altijd toe en houd locatiediensten ingeschakeld.",
          "androidBackground": "Schakel Achtergrondlocatie en Zonegebaseerde tracking in de Companion App in.",
          "confirmTracker": "Controleer of de telefoon in Home Assistant verschijnt.",
          "mapPrivacy": "Inschakelen bij vertrek kan de zonestatus Thuis/Weg gebruiken. Exacte coördinaten zijn alleen nodig voor de live markering op de installatiekaart.",
          "personSetup": "3. Een Home Assistant-persoon aanmaken of controleren",
          "personIntro": "Een Home Assistant-persoon wordt aanbevolen als één huishoudlid meer dan één tracker heeft. Voor direct vertrekgedrag van de telefoon kun je ook een specifieke device_tracker selecteren.",
          "openPeopleSettings": "Personen-instellingen van Home Assistant openen",
          "personCaution": "Let op: als een persoon een stationaire tracker bevat, zoals wifi- of routeraanwezigheid, kan Home Assistant die persoon langer op Thuis houden dan de gps-tracker van de telefoon zou doen.",
          "createProfile": "4. Kies wanneer RUBISE het inschakelen moet aanvragen",
          "createProfileIntro": "Kies de triggerstijl die bij je huishoudelijke routine past.",
          "specificExample": "De geselecteerde persoon verlaat Thuis, de respijtperiode is voorbij, en dan vraagt RUBISE Afwezig inschakelen aan. Andere huishoudleden blokkeren dit niet, tenzij ze als voorwaarden om niet in te schakelen zijn toegevoegd.",
          "anyExample": "De eerste geselecteerde persoon of telefoon die Thuis verlaat, kan het profiel starten.",
          "everyoneExample": "RUBISE wacht tot iedereen die is geselecteerd weg is voordat de respijtperiode begint.",
          "anyWarning": "Elke geselecteerde persoon kan het alarm inschakelen terwijl iemand anders nog thuis is. Gebruik dit met zorg.",
          "safetyBehavior": "5. Wat er gebeurt nadat een telefoon vertrekt",
          "lifecycle": "Telefoon is Thuis -> telefoon verlaat de zone Thuis van Home Assistant -> respijtperiode begint -> RUBISE controleert de veiligheidsvoorwaarden -> RUBISE vraagt eenmaal het normale inschakelen aan.",
          "graceExplanation": "Respijtperiode: wacht voor het inschakelen, zodat een kort uitstapje buiten de zone of een snelle terugkeer naar Thuis het alarm niet inschakelt. Optionele verificatie van een verouderde Thuis-status kan een compatibele telefoon met de Companion App om één nieuwe update vragen, maar alleen een echte statuswijziging van Thuis naar Weg kan het inschakelen starten.",
          "alreadyArmedProtection": "Bescherming tegen al ingeschakeld: RUBISE vraagt automatisch inschakelen alleen aan zolang het alarm Uitgeschakeld is.",
          "manualDisarmProtection": "Bescherming tegen handmatig uitschakelen: na automatisch inschakelen bij vertrek voorkomt handmatig uitschakelen een nieuwe poging totdat de persoon weer Thuis komt en opnieuw vertrekt.",
          "safeTest": "6. Testen voordat je echt inschakelen aanzet",
          "realWorldTest": "Gecontroleerde test in de praktijk",
          "realSteps": {
            "enableAfterSafe": "Schakel de functie pas in nadat de veilige tests zijn geslaagd.",
            "shortGrace": "Stel tijdelijk een korte respijtperiode in, bijvoorbeeld 1 minuut.",
            "disarmed": "Zorg dat het alarm is uitgeschakeld en dat je het normaal kunt uitschakelen.",
            "leave": "Verlaat de zone Thuis met de geselecteerde telefoon.",
            "confirm": "Wacht buiten de zone Thuis tot de respijtperiode voorbij is en controleer of RUBISE de geselecteerde inschakelmodus aanvraagt.",
            "disarm": "Kom terug of gebruik een gemachtigd handmatig toegangsmiddel om uit te schakelen.",
            "noSecondArm": "Controleer dat er geen tweede automatisch verzoek om in te schakelen komt zolang de telefoon weg blijft."
          },
          "realCaution": "Voer geen echte vertrektest uit als iemand door het inschakelen van het alarm verrast kan worden.",
          "troubleshooting": "7. Veelvoorkomende problemen",
          "reliabilityRefresh": "Optionele verificatie van een verouderde Thuis-status kan een compatibele telefoon met de Companion App om één nieuwe update vragen als die vastzit op Thuis. Een antwoord op een vernieuwing schakelt het alarm nooit op zichzelf in.",
          "androidPrecise": "Houd nauwkeurige locatie ingeschakeld.",
          "androidSingleAccurate": "Schakel de sensor Single Accurate Location in en vermijd een te strenge nauwkeurigheidseis.",
          "androidNotifications": "Sta meldingen toe, zodat de stille opdracht om de locatie te vernieuwen de app kan bereiken.",
          "androidBattery": "Schakel batterij-optimalisatie voor de Home Assistant-app uit of stel die in op onbeperkt.",
          "androidBackgroundData": "Sta mobiele data op de achtergrond toe voor de Home Assistant-app.",
          "androidChecklist": "Android-checklist",
          "iosChecklist": "iPhone / iPad-checklist",
          "iosBackgroundRefresh": "Houd Achtergrond-appvernieuwing ingeschakeld waar beschikbaar.",
          "iosNotifications": "Sta meldingen van de Home Assistant-app toe.",
          "remoteAccess": "Controleer of Home Assistant op afstand werkt buiten de wifi.",
          "remoteAccessWarning": "Als updates op wifi werken maar niet buiten de wifi, controleer dan de externe URL van de Companion App, Home Assistant Cloud of toegang op afstand, de toestemming voor mobiele data en de TLS/SSL-verbinding.",
          "refreshTroubleshooting": "Waarom vernieuwen mogelijk niet werkt",
          "refreshTroubleshootingIntro": "RUBISE kan de Companion App vragen een locatie-update aan te vragen. De telefoon, het besturingssysteem, het netwerk en de app-rechten kunnen de update nog steeds weigeren, vertragen of overslaan. RUBISE handelt pas nadat Home Assistant een nieuwe trackerstatus ontvangt.",
          "refreshTarget": "Bestemming van de vernieuwingsopdracht",
          "refreshTargetUnavailable": "Er is momenteel geen compatibele Companion App-notify-bestemming voor dit profiel vastgesteld.",
          "refreshWatchedEntities": "Bewaakt trackerantwoord",
          "refreshWatchedUnavailable": "Er is nog geen tracker vastgesteld die kan vernieuwen.",
          "directServiceIntro": "Om te controleren of Home Assistant Companion zelf reageert, voer je dit uit via Ontwikkelaarstools → Acties in Home Assistant:",
          "directServiceAfter": "Controleer na het uitvoeren of de apparaattracker wordt bijgewerkt, of de laatste updatetrigger van Companion verandert naar Pushmelding en of de telefoon Home Assistant buiten de wifi kan bereiken.",
          "directServiceNeedsProfile": "Maak een profiel aan of selecteer er een om een exacte Home Assistant-serviceaanroep voor de mobiele bestemming te genereren."
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "Telefoon verlaat Thuis nooit",
            "body": "Controleer de toestemming voor achtergrondlocatie, het volgen van de locatie in de Companion App, Zonegebaseerde tracking op Android, Altijd en Nauwkeurige locatie op iPhone, de geselecteerde entiteit en of Home Assistant updates ontvangt terwijl de telefoon weg is."
          },
          "markerMissing": {
            "title": "Telefoonmarkering verschijnt niet op de kaart",
            "body": "De tracker stuurt mogelijk alleen zonenamen in plaats van exacte coördinaten. Inschakelen bij vertrek kan nog steeds de status Thuis/Weg gebruiken."
          },
          "personStaysHome": {
            "title": "Persoon blijft Thuis nadat de telefoon is vertrokken",
            "body": "De persoon gebruikt mogelijk een stationaire tracker, zoals wifi, Bluetooth of routeraanwezigheid. Selecteer de device_tracker van de telefoon rechtstreeks voor telefoonspecifiek vertrekgedrag."
          },
          "needsAttention": {
            "title": "Profiel toont Aandacht nodig",
            "body": "Open de statusdetails van het profiel. RUBISE hoort het exacte probleem te tonen, zoals een ontbrekende entiteit, niet-beschikbare entiteit, verouderde update, ontbrekende zone Thuis, ongeldige voorwaarde of een alarmstatus die niet in aanmerking komt."
          },
          "didNotArm": {
            "title": "Het heeft niet ingeschakeld",
            "body": "Controleer of er een echte overgang van Thuis naar Weg heeft plaatsgevonden nadat RUBISE was gestart, of de respijtperiode voorbij was, of het alarm Uitgeschakeld was, of geen voorwaarde om niet in te schakelen van toepassing was, of de locatiegegevens recent waren en of de geselecteerde modus de normale controles voor inschakelen heeft doorstaan."
          }
        },
        "liveMap": {
          "action": "Live locatietest",
          "actionShort": "Livetest",
          "openForProfile": "Live locatietest voor dit profiel openen",
          "title": "Live test van de zone Thuis",
          "description": "Controleer de Home Assistant-zone Thuis en de live apparaatlocaties die Inschakelen bij vertrek van de telefoon gebruikt.",
          "safetyNote": "Dit is alleen een live diagnoseweergave. Het wijzigt nooit de alarmstatus en RUBISE slaat geen locatiegeschiedenis op.",
          "trackedOnly": "Alleen gevolgde apparaten",
          "allLocationDevices": "Alle HA-apparaten met locatie",
          "deviceScope": "Bereik van locatieapparaten",
          "homeZone": "Zone Thuis",
          "devices": "Apparaten en volgstatus",
          "available": "Beschikbaar",
          "unavailable": "Niet beschikbaar",
          "needsAttention": "Aandacht nodig",
          "radius": "Straal",
          "sourceHomeAssistant": "Bron: Home Assistant",
          "centerConfigured": "Middelpunt ingesteld",
          "coordinatesHidden": "Coördinaten worden verborgen in de diagnostiek van RUBISE.",
          "homeZoneNeedsAttention": "Home Assistant heeft geen bruikbare locatie en straal van de zone Thuis geleverd.",
          "liveDiagnosticOnly": "Alleen live diagnose",
          "diagnosticOnly": "Alleen visuele diagnose. De entiteitsstatus in Home Assistant blijft bepalend voor inschakelen bij vertrek.",
          "coordinatesAvailable": "Coördinaten beschikbaar",
          "coordinatesUnavailable": "Coördinaten niet beschikbaar",
          "mapPreviewLimited": "Kaartvoorbeeld beperkt",
          "nativeRendererUnavailable": "Eigen kaartweergave niet beschikbaar",
          "fallbackDiagram": "Locatiediagram van de zone Thuis",
          "retryRenderer": "Kaartweergave opnieuw proberen",
          "copySafeDiagnostics": "Veilige diagnostiek kopiëren",
          "copied": "Gekopieerd",
          "refreshState": "Live status vernieuwen",
          "profileSelector": "Testprofiel",
          "allProfiles": "Alle profielen",
          "trackedByRubise": "Gevolgd door RUBISE",
          "trackedByProfile": "Gevolgd door {profile}",
          "diagnosticsOnly": "Alleen diagnostiek",
          "lastUpdated": "Laatst bijgewerkt",
          "updatedSeconds": "{seconds} s geleden bijgewerkt",
          "updatedMinutes": "{minutes} min geleden bijgewerkt",
          "updatedHours": "{hours} u geleden bijgewerkt",
          "updatedDays": "{days} dagen geleden bijgewerkt",
          "unknownAge": "Laatste update onbekend",
          "accuracy": "Nauwkeurigheid +/- {meters} m",
          "notStored": "Live locaties worden alleen in dit voorbeeld van de installatie getoond en niet door RUBISE opgeslagen.",
          "noProfiles": "Er zijn nog geen ingeschakelde profielen voor vertrek van de telefoon ingesteld.",
          "noEntities": "Voor deze selectie zijn geen entiteiten met locatie zichtbaar.",
          "noMarkerExplanation": "Inschakelen bij vertrek kan nog steeds de status Thuis/Weg gebruiken, maar er is geen live markering beschikbaar.",
          "visualOnly": "Diagnosediagram",
          "insideVisual": "Visueel binnen de zone Thuis",
          "outsideVisual": "Visueel buiten de zone Thuis",
          "mapUnavailable": "Kaartvoorbeeld niet beschikbaar. Inschakelen bij vertrek van de telefoon blijft onaangetast.",
          "diagnosticListAvailable": "De live diagnoselijst is nog beschikbaar en er wordt geen alarmactie uitgevoerd.",
          "readinessResult": "Gereedheidsresultaat",
          "simulationResult": "Vertreksimulatie",
          "unnamedProfile": "Profiel zonder naam",
          "stale": "Verouderd",
          "states": {
            "home": "Thuis",
            "not_home": "Weg",
            "away": "Weg",
            "unknown": "Onbekend",
            "unavailable": "Niet beschikbaar",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "Historische momentopname",
          "historicalDiagnosticSnapshot": "Historische diagnostische momentopname. De live status van Home Assistant blijft bepalend.",
          "takeoverPending": "Een herverbinding vanuit een andere Home Assistant-gebruiker is op {{time}} door dit apparaat geverifieerd. Er is geen bevoegdheid overgedragen. Controleer het account en trek deze registratie in als de wijziging niet de bedoeling is.",
          "orphanedTransport": "Het vervangen transport van de Home Assistant-mobile-app kon niet automatisch worden verwijderd. Het heeft geen RUBISE-bevoegdheid; verwijder het oude Home Assistant-apparaat tijdens onderhoud.",
          "denyRoleRequest": "Rolverzoek afwijzen",
          "roleRequestPending": "Gevraagde rol: {{role}}. De alarmbediening is gepauzeerd totdat dit verzoek in de apparaatinstallatie is afgehandeld.",
          "denyRoleConfirm": "Het verzoek om {{role}} afwijzen? De huidige goedgekeurde rol en de apparaatregistratie blijven behouden."
        },
        "graceRadiusSummary": "+ {distance} {unit} kaartmarge",
        "units": {
          "meters": "Meter",
          "feet": "Voet",
          "metersShort": "m",
          "feetShort": "ft"
        },
        "behavior": {
          "autoArm": "Automatisch inschakelen",
          "quickArmPrompt": "Melding voor snel inschakelen sturen",
          "monitorOnly": "Alleen bewaken",
          "help": "Kies wat er gebeurt nadat de respijtperiode voor vertrek is verstreken en alle veiligheidscontroles zijn geslaagd."
        },
        "noNotificationDestination": "Er zijn nog geen meldingsapparaten ingesteld.",
        "quickArm": {
          "title": "Melding voor Snel inschakelen",
          "description": "Stuur de vertrekkende persoon een meldingsknop in plaats van automatisch in te schakelen.",
          "requirePin": "PIN-code vereisen",
          "noPin": "Geen PIN-code vereisen",
          "noPinWarning": "Snel inschakelen zonder PIN-code laat dit apparaat de geselecteerde inschakelmodus aanvragen zonder een PIN-code in te voeren. Gebruik dit alleen op een vertrouwd persoonlijk apparaat.",
          "noPinAck": "Ik begrijp dat dit vertrouwde apparaat tijdens de huidige vertrekepisode deze inschakelmodus zonder PIN-code kan aanvragen."
        },
        "confirmation": {
          "title": "Bevestiging van inschakelen",
          "description": "Kies wie het resultaat ontvangt nadat een verzoek om in te schakelen bij vertrek is geslaagd of geblokkeerd.",
          "phoneArmingDevices": "Alle telefoons met inschakelen via telefoon",
          "initiatorOnly": "Alleen het vertrekkende of initiërende apparaat",
          "initiatorPlusSelected": "Het vertrekkende of initiërende apparaat plus geselecteerde ontvangers",
          "selectedRecipients": "Alleen geselecteerde ontvangers",
          "allEnabledDevices": "Alle ingeschakelde meldingsapparaten"
        },
        "blockedRoute": {
          "off": "Uit",
          "initiatorOnly": "Alleen het vertrekkende of initiërende apparaat",
          "fallback": "Geselecteerde terugvalontvangers"
        },
        "notificationRouting": {
          "title": "Meldingsroutering",
          "description": "Kies waar RUBISE de prompts voor Snel inschakelen en de resultaten van het inschakelen bij vertrek voor dit profiel naartoe stuurt.",
          "required": "Dit profiel heeft een meldingsbestemming nodig voordat het kan worden ingeschakeld.",
          "help": "Profielen voor automatisch inschakelen en Snel inschakelen waarschuwen altijd het betrokken vertrekapparaat of de geselecteerde route. Profielen die alleen bewaken, kunnen stil blijven.",
          "enabledDevices": "ingeschakelde apparaten"
        },
        "reliability": {
          "title": "Betrouwbaarheid van locatie",
          "description": "Optionele controles voor telefoons die lijken vast te zitten op Thuis omdat Home Assistant geen recente update heeft ontvangen. Deze controles schakelen nooit op zichzelf in.",
          "summary": "controle op veroudering {minutes} min",
          "staleHomeVerification": "Verouderde Thuis-updates verifiëren",
          "staleHomeHelp": "Wanneer de geselecteerde telefoon nog Thuis is maar niet recent is bijgewerkt, kan RUBISE één compatibel Companion App-apparaat om een nieuwe locatie-update vragen.",
          "maxHomeAgeMinutes": "Maximale leeftijd van Thuis-update (minuten)",
          "minRefreshIntervalMinutes": "Minimaal interval tussen vernieuwingen (minuten)",
          "responseWindowSeconds": "Antwoordvenster (seconden)",
          "lateWindowMinutes": "Venster voor laat antwoord (minuten)",
          "wifiHint": "Wifi-verbreking gebruiken als vernieuwingshint",
          "wifiHintHelp": "Alleen een optionele hint. Een wijziging van de wifistatus kan een nieuwe telefoonupdate aanvragen, maar telt nooit als vertrek.",
          "wifiStatusEntity": "Entiteit voor wifistatus",
          "wifiHintNotice": "Gebruik een binaire sensor of helper die de wifiverbinding weergeeft. Dit is nooit een trigger om in te schakelen.",
          "notifyOnStale": "Melden wanneer de Thuis-update verouderd raakt",
          "notifyOnRefreshFailure": "Melden wanneer een vernieuwingsverzoek mislukt",
          "notifyOnRecovery": "Melden wanneer een verouderde tracker herstelt",
          "requestLocationUpdate": "Telefoonlocatie-update aanvragen",
          "testAction": "Betrouwbaarheid testen",
          "testResult": "Betrouwbaarheidstest",
          "refreshResult": "Verzoek om locatie te vernieuwen",
          "refreshRequested": "Locatie-update van Companion aangevraagd. Wacht tot {seconds} s op een tijdige trackerupdate; late antwoorden worden daarna nog steeds gekoppeld.",
          "diagnosticOnly": "Een vernieuwingsresultaat is alleen diagnostisch. Voor het inschakelen is nog steeds een normale statuswijziging van Thuis naar Weg nodig.",
          "fullTestAction": "Volledige test van Companion-locatievernieuwing uitvoeren",
          "fullTestRunning": "Volledige vernieuwingstest wordt uitgevoerd. Dit kan tot {seconds} s wachten op een tijdig trackerantwoord.",
          "target": "Bestemming: {target}",
          "commandLabel": "Opdracht: {command}",
          "stagePreflight": "Voorcontrole",
          "stageNotify": "Notify-service aanroepen",
          "stageReceipt": "Ontvangstbevestiging van Companion",
          "stageUpdateTrigger": "Laatste updatetrigger",
          "stageTracker": "Trackerupdate",
          "stageResult": "Resultaat",
          "stagePassed": "Geslaagd",
          "notifyAccepted": "Geaccepteerd door Home Assistant via {service}.",
          "receiptRequested": "Ontvangstbevestiging aangevraagd. De meldingsgeschiedenis toont of een ontvangstgebeurtenis van Companion bij deze opdracht hoorde.",
          "receiptNotRequested": "Voor deze bestemming is geen ontvangstbevestiging aangevraagd.",
          "triggerEntitiesWatched": "{count} mogelijke sensor(en) voor de laatste updatetrigger bewaakt.",
          "triggerUnavailable": "Er is geen sensor voor de laatste updatetrigger van Companion veilig aan dit profiel gekoppeld.",
          "trackerTimely": "Tracker is bijgewerkt binnen het tijdige venster na {seconds} s.",
          "trackerLate": "Tracker is laat bijgewerkt na {seconds} s.",
          "noTimelyResponse": "Binnen {seconds} s is geen trackerupdate waargenomen. Late antwoorden worden nog steeds bewaakt.",
          "noResponse": "Er is geen trackerupdate waargenomen voordat het venster voor laat antwoord van {minutes} minuten verstreek.",
          "waitingForTracker": "Wacht tot {seconds} s op een tijdige trackerupdate.",
          "watchedTrackers": "Bewaakte entiteiten voor trackerantwoord: {entities}"
        },
        "history": {
          "title": "Activiteitsgeschiedenis van vertrek van de telefoon",
          "description": "Recente beslissingen van Inschakelen bij vertrek van de telefoon, trackerupdates, vernieuwingsverzoeken, respijtperiodes en resultaten van het inschakelen. Dit logboek is alleen diagnostisch en bestuurt het inschakelen nooit.",
          "unavailable": "De activiteitsgeschiedenis van vertrek van de telefoon is tijdelijk niet beschikbaar.",
          "capacityWarning": "Oudere activiteitsrecords van vertrek van de telefoon zijn opgeruimd omdat de veiligheidslimiet werd bereikt.",
          "retention": "Bewaartermijn",
          "retentionHelp": "Records worden na de geselecteerde bewaartermijn automatisch opgeruimd.",
          "days": "{count} dag(en)",
          "coordinatePolicy": "Momentopnamen van coördinaten",
          "coordinatePolicyHelp": "Standaard is geen. Geschatte en exacte momentopnamen zijn optionele gegevens voor probleemoplossing en worden nooit getoond in de bulkgeschiedenis, meldingen of logboeken.",
          "detailedUpdates": "Gedetailleerde trackerupdates vastleggen",
          "detailedUpdatesHelp": "Als dit aan staat, worden betekenisvolle waarnemingen van trackerupdates bewaard naast de samenvattende activiteit.",
          "coordinateScope": "Bereik van coördinatenregistratie",
          "profileSection": "Activiteitsgeschiedenis",
          "profileSectionHelp": "Kies of dit profiel extra trackerupdates vastlegt of het algemene beleid voor momentopnamen van coördinaten overschrijft.",
          "profileDetailedUpdates": "Gedetailleerde updates voor dit profiel vastleggen",
          "profileDetailedUpdatesHelp": "Gebruik dit om één telefoon of persoon te onderzoeken zonder gedetailleerde registratie voor elk profiel in te schakelen.",
          "profileCoordinatePolicy": "Beleid voor momentopnamen van coördinaten van het profiel",
          "profileCoordinatePolicyHelp": "Algemeen gebruikt de systeemwijde instelling voor de activiteitsgeschiedenis van vertrek van de telefoon.",
          "clearConfirm": "De activiteitsgeschiedenis van vertrek van de telefoon wissen? Alarmgeschiedenis, meldingsgeschiedenis en profielinstellingen blijven ongewijzigd.",
          "retry": "Opnieuw proberen",
          "downloadSnapshot": "Momentopname van geschiedenis downloaden",
          "downloadSnapshotFailed": "De momentopname van de activiteitsgeschiedenis van vertrek van de telefoon kon niet worden gedownload.",
          "downloadSnapshotPrivacy": "Deze diagnostische momentopname bevat alleen de veilige bulkweergave van de geschiedenis. Exacte coördinaten, PIN-codes, tags, toegangsmiddelen, meldingstokens en ruwe trackergegevens zijn niet inbegrepen.",
          "clear": "Activiteitsgeschiedenis wissen",
          "loadMore": "Meer laden",
          "noRecords": "Geen activiteitsrecords van vertrek van de telefoon komen overeen met deze weergave.",
          "unknownProfile": "Onbekend profiel",
          "noReason": "Er is geen extra reden vastgelegd.",
          "coordinatesStored": "Momentopname van coördinaten opgeslagen",
          "coordinatesHidden": "Geen momentopname van coördinaten",
          "coordinatesHiddenHelp": "Coördinaten zijn voor dit record uitgeschakeld, niet beschikbaar via Home Assistant of door beleid verborgen.",
          "coordinateSnapshotVisible": "De momentopname van coördinaten is alleen in deze detailweergave zichtbaar omdat dit uitdrukkelijk is ingeschakeld.",
          "ranges": {
            "1": "Laatste 24 uur",
            "7": "Laatste 7 dagen",
            "30": "Laatste 30 dagen",
            "90": "Laatste 90 dagen"
          },
          "filters": {
            "timeRange": "Tijdsbereik",
            "profile": "Profiel",
            "entity": "Persoon of tracker",
            "category": "Categorie",
            "outcome": "Resultaat",
            "detailLevel": "Detail",
            "coordinates": "Coördinaten",
            "allProfiles": "Alle profielen",
            "allEntities": "Alle personen en trackers",
            "allCategories": "Alle categorieën",
            "allOutcomes": "Alle resultaten",
            "allDetails": "Samenvatting en gedetailleerd",
            "allCoordinates": "Alle coördinatenstatussen",
            "withCoordinates": "Met momentopname van coördinaten",
            "withoutCoordinates": "Zonder momentopname van coördinaten",
            "clear": "Filters wissen"
          },
          "summary": {
            "total": "{count} totaal",
            "success": "{count} geslaagd",
            "failure": "{count} mislukt",
            "blocked": "{count} geblokkeerd",
            "cancelled": "{count} geannuleerd",
            "with_coordinates": "{count} met coördinaten"
          },
          "categories": {
            "tracker": "Tracker",
            "refresh": "Locatie vernieuwen",
            "episode": "Vertrekepisode",
            "grace": "Respijtperiode",
            "arm": "Verzoek om in te schakelen",
            "quick_arm": "Snel inschakelen",
            "profile": "Profiel",
            "system": "Systeem"
          },
          "outcomes": {
            "success": "Geslaagd",
            "failure": "Mislukt",
            "blocked": "Geblokkeerd",
            "skipped": "Overgeslagen",
            "cancelled": "Geannuleerd",
            "info": "Info",
            "pending": "In afwachting",
            "no_timely_response": "Geen tijdig antwoord",
            "no_response": "Geen antwoord"
          },
          "detailLevels": {
            "summary": "Samenvatting",
            "detailed": "Gedetailleerd"
          },
          "coordinatePolicies": {
            "global": "Algemene instelling gebruiken",
            "none": "Geen coördinaten opslaan",
            "approximate": "Geschatte momentopnamen opslaan",
            "exact": "Exacte momentopnamen opslaan"
          },
          "coordinateScopes": {
            "significant": "Alleen belangrijke gebeurtenissen",
            "detailed": "Samenvattende en gedetailleerde updates"
          },
          "events": {
            "tracker_state_changed": "Trackerstatus gewijzigd",
            "tracker_update_observed": "Trackerupdate waargenomen",
            "tracker_stale_detected": "Tracker is verouderd",
            "tracker_recovered": "Tracker hersteld",
            "wifi_hint_detected": "Wifi-hint voor vertrek gedetecteerd",
            "wifi_hint_ignored": "Wifi-hint voor vertrek genegeerd",
            "location_refresh_planned": "Locatievernieuwing gepland",
            "location_refresh_preflight_blocked": "Voorcontrole van locatievernieuwing geblokkeerd",
            "location_refresh_requested": "Locatievernieuwing aangevraagd",
            "location_refresh_accepted": "Locatievernieuwing geaccepteerd",
            "location_refresh_failed": "Locatievernieuwing mislukt",
            "location_refresh_receipt_confirmed": "Ontvangst van locatievernieuwing bevestigd",
            "location_refresh_command_accepted": "Opdracht voor locatievernieuwing geaccepteerd",
            "location_refresh_command_failed": "Opdracht voor locatievernieuwing mislukt",
            "location_refresh_update_trigger_observed": "Trigger voor locatie-update waargenomen",
            "location_refresh_tracker_response_timely": "Tijdig antwoord van tracker waargenomen",
            "location_refresh_tracker_response_late": "Laat antwoord van tracker waargenomen",
            "location_refresh_no_timely_response": "Geen tijdig antwoord",
            "location_refresh_command_received_no_tracker_yet": "Opdracht ontvangen, wacht op tracker",
            "location_refresh_phone_ack_no_tracker_update": "Telefoon bevestigde maar tracker is niet bijgewerkt",
            "location_refresh_no_phone_ack": "Geen bevestiging van de telefoon",
            "location_refresh_no_response_final": "Geen antwoord voordat het late venster verstreek",
            "location_refresh_paused_alarm_not_disarmed": "Locatievernieuwing gepauzeerd omdat het alarm niet is uitgeschakeld",
            "location_refresh_response_fresh": "Nieuwe locatie-update waargenomen",
            "location_refresh_response_late": "Laat locatie-update waargenomen",
            "location_refresh_no_response": "Geen antwoord op locatievernieuwing",
            "departure_episode_started": "Vertrekepisode gestart",
            "departure_grace_started": "Respijtperiode van vertrek gestart",
            "departure_grace_cancelled": "Respijtperiode van vertrek geannuleerd",
            "departure_grace_completed": "Respijtperiode van vertrek voltooid",
            "quick_arm_prompt_sent": "Prompt voor Snel inschakelen verstuurd",
            "quick_arm_action_used": "Actie voor Snel inschakelen gebruikt",
            "auto_arm_requested": "Automatisch inschakelen aangevraagd",
            "arm_request_accepted": "Verzoek om in te schakelen geaccepteerd",
            "arm_request_blocked": "Verzoek om in te schakelen geblokkeerd",
            "arm_request_failed": "Verzoek om in te schakelen mislukt",
            "arm_request_skipped_already_armed": "Verzoek om in te schakelen overgeslagen omdat het alarm al was ingeschakeld",
            "profile_paused": "Profiel gepauzeerd",
            "profile_resumed": "Profiel hervat",
            "profile_needs_attention": "Profiel heeft aandacht nodig",
            "history_capacity_cleanup": "Opruiming van geschiedeniscapaciteit"
          },
          "detailTitle": "Details van activiteit bij vertrek van de telefoon",
          "detail": {
            "event": "Gebeurtenis",
            "time": "Tijd",
            "outcome": "Resultaat",
            "profile": "Profiel",
            "entity": "Persoon of tracker",
            "state": "Statuswijziging",
            "category": "Categorie",
            "detailLevel": "Detailniveau",
            "reason": "Reden",
            "coordinates": "Momentopname van coördinaten",
            "safeSummaryParams": "Veilige samenvattingsgegevens",
            "safeDiagnostics": "Veilige diagnostiek",
            "privacyNote": "Deze detailweergave slaat nooit PIN-codes, tags, toegangsmiddelen, meldingstokens of ruwe trackergegevens op. Momentopnamen van coördinaten verschijnen alleen als dat uitdrukkelijk is ingeschakeld."
          },
          "disabledNotice": "De activiteitsgeschiedenis van vertrek van de telefoon is gepauzeerd. Inschakelen bij vertrek van de telefoon werkt nog normaal, maar nieuwe diagnostische activiteit wordt niet vastgelegd.",
          "enabled": "Activiteitsgeschiedenis van vertrek van de telefoon vastleggen",
          "enabledHelp": "Bewaart een korte diagnostische geschiedenis van aanwezigheidswijzigingen, vernieuwingsverzoeken, respijtperiodes en resultaten van inschakelen bij vertrek.",
          "longRetentionConfirm": "Een lange bewaartermijn kan huishoudelijke routines onthullen en de opslag snel doen groeien. Doorgaan met deze bewaartermijn?",
          "exactCoordinatesConfirm": "Exacte locatiemomentopnamen kunnen reispatronen van het huishouden onthullen en worden lokaal bewaard tot ze worden opgeruimd. Opslag van exacte coördinaten inschakelen?",
          "viewOnMap": "Bekijken op de testkaart van de zone Thuis",
          "open": "Activiteitsgeschiedenis openen",
          "modalTitle": "Activiteitsgeschiedenis van vertrek van de telefoon",
          "modalDescription": "Bekijk recente trackerupdates, vernieuwingsverzoeken, respijtperiodes en resultaten van inschakelen bij vertrek, zonder het volledige logboek op de hoofdpagina te laden.",
          "settings": "Geschiedenisinstellingen",
          "advancedFilters": "Filters",
          "calendarView": "Kalenderweergave",
          "monthPrevious": "Vorige maand",
          "monthNext": "Volgende maand",
          "calendarUnavailable": "De kalenderweergave is tijdelijk niet beschikbaar.",
          "coordinateMarker": "{count} locatie",
          "selectedDay": "Geselecteerde dag: {day}",
          "noActivityForDay": "Voor deze dag is geen activiteit van vertrek van de telefoon vastgelegd.",
          "lastActivity": "Laatste activiteit",
          "noRecentActivity": "Geen recente activiteit",
          "viewActivity": "Activiteit bekijken",
          "closeDetail": "Details sluiten",
          "weekdays": {
            "sun": "zo",
            "mon": "ma",
            "tue": "di",
            "wed": "wo",
            "thu": "do",
            "fri": "vr",
            "sat": "za"
          }
        },
        "warning": {
          "title": "De telefoonlocatie kan vertraagd zijn",
          "body": "Inschakelen bij vertrek van de telefoon hangt af van aanwezigheidsupdates van Home Assistant. Telefoons kunnen gps-updates op de achtergrond vertragen door beperkingen van batterij, mobiele data, besturingssysteem of Companion App. Test deze functie met je eigen telefoon voordat je erop vertrouwt.",
          "learnMore": "Handleiding voor installatie en testen openen",
          "dismissForever": "Voor altijd negeren",
          "dismissConfirmBody": "Deze waarschuwing over de betrouwbaarheid van Inschakelen bij vertrek van de telefoon verbergen? Je kunt haar opnieuw tonen via Systeem > Interface-instellingen."
        },
        "departureSystem": {
          "peerRefresh": "Vraag andere telefoons om een nieuwe locatie wanneer iemand vertrekt",
          "peerRefreshHelp": "Het inschakelen wacht na de respijtperiode maximaal 60 seconden op hun antwoorden. Telefoons waarop locatie-updates zijn uitgeschakeld, worden nooit gevraagd.",
          "state": {
            "home": "Thuis",
            "away": "Weg",
            "unknown": "Onbekend",
            "absent": "Afwezig"
          },
          "unknownPhone": "een telefoon",
          "wifiModes": {
            "wifi_only": "Alleen wifi",
            "wifi_or_location": "Wifi of locatie",
            "wifi_and_location": "Wifi en locatie (veiligst)"
          },
          "householdTitle": "Controle van het huishouden",
          "reportingZones": "Alleen zone-updates",
          "createdOn": "Aangemaakt op {name}",
          "reportingOff": "Locatie-updates uit",
          "exempt": "Negeert controle van het huishouden",
          "extraPeople": "Tel ook deze mensen mee:",
          "reportingInterval": "Updates elke {minutes} min",
          "homeNetworks": "{count} thuis-wifinetwerken",
          "departureGrace": "Vertrekbereik: {meters} m",
          "wifiArming": "Inschakelen via thuis-wifi",
          "exemptLabel": "Inschakelen ook als anderen thuis zijn",
          "wifiGrace": "Minuten weg van thuis-wifi",
          "unknownAsHome": "Leden met onbekende locatie als thuis tellen",
          "wifiOnlyAckRequired": "Bevestig de waarschuwing voor Alleen wifi voordat je opslaat.",
          "exemptAckRequired": "Bevestig de waarschuwing voor de controle van het huishouden voordat je opslaat.",
          "wifiOnlyAck": "Ik begrijp het risico van inschakelen op basis van alleen wifi",
          "exemptAck": "Ik begrijp dat deze regel het alarm kan inschakelen terwijl er mensen binnen zijn",
          "unknownAsHomeWarning": "Als dit aan staat, blokkeert een telefoon die uit staat of offline is elke vertrekregel.",
          "exemptHelp": "Slaat de controle van het huishouden voor deze regel over. Gebruik dit alleen voor de modi Thuis of Nacht.",
          "householdOffWarning": "De controle van het huishouden is uit: elke regel schakelt op zichzelf in, ook als iemand anders nog thuis is.",
          "wifiArmingHelp": "{name} meldt wanneer hij je thuis-wifi verlaat. RUBISE beslist nog steeds over elke controle van het huishouden en past die toe.",
          "wifiOnlyWarning": "Wifi kan om vele redenen wegvallen, zoals een herstart van de router of een zwak signaal. Bij Alleen wifi is de respijtperiode de enige bescherming.",
          "householdHelp": "Vertrekregels schakelen niet in zolang iemand anders die RUBISE volgt thuis is. Iedereen die door een regel wordt bewaakt telt mee, plus de mensen die je hier aanvinkt."
        },
        "pausedAbsent": "Gepauzeerd: afwezig"
      },
      "operationalStates": {
        "active": "Gereed",
        "suspended": "Opgeschort",
        "needs_attention": "Aandacht nodig",
        "invalid": "Ongeldig"
      },
      "issues": {
        "invalid_name": "De naam is ongeldig",
        "invalid_alarm_action": "De alarmactie is ongeldig",
        "days_required": "Selecteer minstens één weekdag",
        "action_target_removed": "Een actiebestemming is verwijderd",
        "invalid_time": "De geplande tijd is ongeldig",
        "approval_schedule_changed": "Wijzigingen aan het schema hebben de goedkeuring ingetrokken",
        "recipe_changed_while_suspended": "Het recept is gewijzigd terwijl het was opgeschort",
        "approval_required": "Goedkeuring van een beheerder is vereist",
        "approval_revoked": "De goedkeuring van een beheerder is ingetrokken",
        "action_target_purged": "Een actiebestemming is definitief verwijderd",
        "invalid_timezone": "De tijdzone is geen geldige IANA-tijdzone",
        "scheduled_disarm_not_allowed": "Gepland uitschakelen is niet uitdrukkelijk toegestaan",
        "legacy_pin_migration_review_required": "Controle is vereist na het verwijderen van de oude opgeslagen PIN-bevoegdheid",
        "action_required": "Voeg minstens één actie toe",
        "invalid_start_time": "De starttijd is ongeldig",
        "action_target_disabled": "Een actiebestemming is uitgeschakeld",
        "invalid_mode_filter": "De beperking op alarmmodus is ongeldig",
        "id_required": "De recept-ID ontbreekt",
        "invalid_trigger_state": "Een triggerstatus wordt niet ondersteund",
        "invalid_action": "De actiedefinitie is ongeldig",
        "trigger_states_required": "Selecteer minstens één alarmstatus of regel voor sensormeldingen",
        "invalid_json_payload": "De actiegegevens zijn geen geldige JSON",
        "json_payload_must_be_object": "Actiegegevens moeten een JSON-object zijn",
        "invalid_event_action": "De actie voor een eigen gebeurtenis is ongeldig",
        "invalid_service_action": "De actie voor een Home Assistant-service is ongeldig",
        "too_many_actions": "Het recept bevat te veel acties",
        "action_payload_too_large": "De actiegegevens overschrijden de groottelimiet",
        "no_end_action": "Een eindtijd vereist een expliciete eindactie",
        "missing_event_type": "De naam van de eigen gebeurtenis ontbreekt of is ongeldig",
        "manual_action_acknowledgement_required": "Een compatibiliteitsactie vereist bevestiging door een beheerder",
        "invalid_days": "Ongeldige dagen",
        "invalid_delay_seconds": "Ongeldige vertraging",
        "invalid_cooldown_seconds": "Ongeldige wachttijd",
        "invalid_date_range": "Ongeldig datumbereik",
        "invalid_time_window": "Ongeldig tijdvenster",
        "invalid_random_offset": "Ongeldige willekeurige verschuiving",
        "invalid_recurrence": "Ongeldige herhaalinstelling",
        "nobody_home_requires_arm": "De controle Niemand thuis is alleen voor inschakelen",
        "invalid_sensor_alert_rule_ids": "Een gekoppelde regel voor sensormeldingen is ongeldig",
        "too_many_sensor_alert_rules": "Koppel maximaal 16 regels voor sensormeldingen"
      },
      "confirmDelete": "{{name}} verwijderen? De werkingsstatus ervan wordt ook verwijderd.",
      "testUnnamedRecipe": "dit recept",
      "testLiveConfirm": "Dit is een live test van {{name}} en voert {{count}} echte actie(s) uit. Het kan aangesloten apparatuur bedienen of de alarmstatus wijzigen. Doorgaan?",
      "testLiveConfirm_one": "Dit is een live test van {{name}} en voert {{count}} echte actie uit. Het kan aangesloten apparatuur bedienen of de alarmstatus wijzigen. Doorgaan?",
      "time": {
        "automaticTimezone": "Gebruikt automatisch de tijd van Home Assistant ({{timezone}}). Wijzigingen van tijdzone en 12/24-uursweergave gelden zonder dit schema te bewerken."
      },
      "dateRange": {
        "from": "Van",
        "to": "Tot",
        "label": "Beperken tot datums",
        "badge": "{{start}} – {{end}}",
        "help": "Wordt alleen tussen deze datums uitgevoerd en schakelt zichzelf daarna uit."
      },
      "results": {
        "skipped_by_user": "Overgeslagen",
        "cooldown_active": "Wachttijd",
        "household_home": "Er was iemand thuis",
        "householdHomeNamed": "{{name}} was thuis",
        "outside_schedule": "Buiten de dagen of tijden",
        "mode_filter_inactive": "De alarmmodus kwam niet overeen",
        "missed_while_offline": "Gemist terwijl Home Assistant offline was",
        "household_unavailable": "Aanwezigheid van het huishouden was niet beschikbaar",
        "state_changed_during_delay": "De alarmstatus is tijdens de vertraging gewijzigd",
        "household_unknown": "De locatie van een huishoudlid was onbekend",
        "action_target_not_registered": "Het apparaat is niet toegevoegd onder Apparaten → Alarmacties",
        "action_target_unavailable": "Het apparaat is niet beschikbaar",
        "action_capability_changed": "Het apparaat ondersteunt deze actie niet meer",
        "action_confirmation_required": "De actie moet in het recept worden bevestigd",
        "action_target_excluded": "Het apparaat is uit Alarmacties verwijderd",
        "action_validation_failed": "De actie-instellingen passen niet bij het apparaat",
        "incomplete_action": "Een actie is onvolledig",
        "service_call_timeout": "Home Assistant heeft de actie niet op tijd bevestigd"
      },
      "repeat": {
        "once": "Eenmalig",
        "date": "Datum",
        "label": "Herhalen",
        "weekly": "Elke week",
        "onceOn": "Eenmalig op {{date}}",
        "dateRequired": "Kies de datum waarop het moet worden uitgevoerd.",
        "onceHelp": "Wordt eenmaal op deze datum uitgevoerd en schakelt zichzelf daarna uit. Je kunt het daarna opnieuw inschakelen."
      },
      "runOnce": {
        "rearm": "Weer aanzetten",
        "badge": "Voert eenmaal uit",
        "label": "Eenmaal uitvoeren, daarna uitschakelen",
        "help": "Schakelt zichzelf uit na de eerstvolgende geslaagde uitvoering. Schakel het opnieuw in om het weer te gebruiken."
      },
      "skip": {
        "undo": "Overslaan ongedaan maken",
        "skipNext": "Volgende uitvoering overslaan",
        "skipping": "{{date}} wordt overgeslagen"
      },
      "nobodyHome": {
        "badge": "Niemand thuis",
        "label": "Alleen als niemand thuis is",
        "help": "Gebruikt het huishouden uit Vertrek van de telefoon, of anders elke persoon in Home Assistant. Als iemand thuis is, of aanwezigheid niet kan worden gecontroleerd, wordt niets ingeschakeld."
      },
      "randomOffset": {
        "badge": "Willekeurig ±{{minutes}} min",
        "label": "Willekeurige verschuiving (minuten)",
        "help": "Verschuift elk begin en einde met maximaal dit aantal minuten, elke dag anders, zodat het huis niet geautomatiseerd lijkt. 0 schakelt dit uit."
      },
      "reactionLimits": {
        "title": "Wanneer reageren",
        "delay": "Vertraging (seconden)",
        "delayBadge": "Na {{seconds}} s",
        "cooldown": "Wachttijd (minuten)",
        "mode": "Alleen bij inschakeling als",
        "cooldownBadge": "Wachttijd {{minutes}} min",
        "window": "Alleen tussen deze tijden",
        "windowHelp": "Het bereik kan over middernacht heen gaan.",
        "modeHelp": "Controleert de modus waarin het alarm is ingeschakeld.",
        "delayHelp": "Bij een vertraging worden de acties alleen uitgevoerd als het alarm aan het einde van de vertraging nog in dezelfde status is.",
        "sensorAlertNote": "Bij een sensormelding is de modus de huidige modus van het alarm, en Alleen als uitgeschakeld komt overeen zolang het alarm is uitgeschakeld. Na een vertraging worden de acties uitgevoerd als de reactie nog aan staat en nog aan de regel is gekoppeld."
      },
      "errors": {
        "invalid_recurrence": "Kies een geldige herhaalinstelling.",
        "no_next_run": "Er is geen komende uitvoering om over te slaan.",
        "date_range_in_past": "Dat datumbereik is al afgelopen.",
        "invalid_delay_seconds": "De vertraging moet 0 tot 3600 seconden zijn.",
        "invalid_time_window": "Kies een andere begin- en eindtijd.",
        "once_date_in_past": "Die datum en tijd zijn al verstreken.",
        "invalid_cooldown_seconds": "De wachttijd moet 0 tot 1440 minuten zijn.",
        "invalid_random_offset": "De willekeurige verschuiving moet 0 tot 60 minuten zijn.",
        "invalid_date_range": "Kies een begindatum op of vóór de einddatum.",
        "scheduler_unavailable": "De planner draait nog niet. Probeer het zo meteen opnieuw.",
        "nobody_home_requires_arm": "“Alleen als niemand thuis is” is alleen voor inschakelen.",
        "smart_arm_rule_revision_conflict": "Deze regel is elders gewijzigd, bijvoorbeeld in de RUBISE app. Laad opnieuw en probeer het nog eens.",
        "tag_is_personal": "Dit is iemands persoonlijke tag, dus die kan geen acties uitvoeren.",
        "tag_already_used": "Een andere tag in deze lijst gebruikt hem al.",
        "tag_not_in_home_assistant": "Home Assistant heeft deze tag niet meer.",
        "alarm_step_not_allowed": "Kies onder Alarm wat het alarm doet, niet als actie."
      },
      "tags": {
        "help": "Scan een tag met een telefoon of een alarmpaneel om hem te gebruiken. Een tag bewijst nooit wie hem scant, dus uitschakelen wordt net zo gecontroleerd als bij de knop Uitschakelen.",
        "empty": "Nog geen tags. Voeg er een toe voor de voordeur, het nachtkastje of de garage.",
        "add": "Nieuwe tag",
        "neverUsed": "Nooit gebruikt",
        "lastUsed": "Laatst gebruikt: {{details}}",
        "alarmNone": "Niets veranderen",
        "alarmSwitch": "Inschakelen als het uit is, uitschakelen als het aan is",
        "alarmMode": "Inschakelen in deze modus",
        "actionsAfterAlarm": "Optionele acties die worden uitgevoerd nadat het alarm het verzoek heeft geaccepteerd.",
        "homeAssistant": "Ook automatiseringen in Home Assistant starten",
        "homeAssistantHelp": "Home Assistant krijgt een tag met deze naam voor je automatiseringen.",
        "who": "Wie hem mag gebruiken",
        "onPanel": "Op een alarmpaneel",
        "ask": "Vragen wie het is",
        "anyone": "Iedereen",
        "onPanelHelp": "Voor in- en uitschakelen is altijd een PIN-code of persoonlijke tag nodig.",
        "anyoneWarning": "Iedereen die bij het paneel staat kan deze acties uitvoeren, en een ervan opent iets of voert een script uit.",
        "people": "Alleen deze personen",
        "devices": "Alleen op deze apparaten",
        "noneIsAll": "Kies niets om alles toe te staan.",
        "when": "Wanneer hij werkt",
        "onlyBetween": "Alleen tussen deze tijden",
        "ends": "Stoppen na een datum",
        "lastDay": "Laatste dag",
        "pause": "Pauze tussen scans (seconden)",
        "link": "De tag",
        "linkRubise": "RUBISE-sticker of -label",
        "linkScanned": "Een sticker of code die je al had",
        "linkHomeAssistant": "Home Assistant-tag ‘{{name}}’",
        "replace": "Een verloren tag vervangen",
        "replaceBody": "De oude sticker of het oude label werkt niet meer zodra je opslaat. Schrijf of druk daarna een nieuwe.",
        "label": "Sticker en label",
        "nothing": "Voeg een actie toe of kies wat het alarm doet.",
        "start": {
          "title": "Beginnen met",
          "good_night": "Welterusten",
          "leaving": "Ik ga weg",
          "home": "Ik ben thuis",
          "lights": "Lampen",
          "garage": "Garage"
        },
        "nextScan": "Bij de volgende scan",
        "nextScanHelp": "Voeg hier acties toe om de tag te laten afwisselen: de ene scan voert de acties hierboven uit, de volgende scan deze.",
        "whenDisarming": "Bij uitschakelen",
        "whenDisarmingHelp": "Laat dit leeg om dezelfde acties uit te voeren als bij inschakelen.",
        "notify": "Beheerders laten weten dat hij is gebruikt",
        "notifyHelp": "Ze krijgen een melding op hun telefoon met de naam van de tag, wie hem heeft gebruikt en waar.",
        "readers": "Ook bij deze lezers",
        "readersHelp": "Als de tag in- of uitschakelt, iets opent of vraagt wie het is, scant die persoon direct daarna een eigen tag of vinger bij de lezer.",
        "labelHelp": "Druk deze code af en plak hem waar je hem wilt gebruiken. Wil je liever een NFC-sticker schrijven, open de tag dan in de app onder Hulpmiddelen > Tags.",
        "personalNote": "Tags die laten zien wie iemand is, staan in Beheer van toegangsmiddelen.",
        "openCredentialManager": "Beheer van toegangsmiddelen openen"
      }
    },
    "system": {
      "statistics": "Statistieken",
      "sensors": "Sensoren",
      "zones": "Zones",
      "alertRules": "Meldingsregels",
      "users": "Gebruikers",
      "uiSettings": "Interface-instellingen",
      "panelLanguage": "Paneltaal",
      "panelLanguageHelp": "Geldt voor de panelen RUBISE Home Alarm en Alarmgeschiedenis. Meldingsapparaten behouden hun eigen taal.",
      "ui": {
        "clockFormat": {
          "label": "Klokformaat",
          "description": "Bepaalt hoe tijden in de panelen van RUBISE Home Alarm worden getoond. De uitvoering van schema's gebruikt nog steeds de lokale tijd van Home Assistant.",
          "options": {
            "auto": "Automatisch",
            "24h": "24-uurs",
            "12h": "12-uurs"
          }
        }
      },
      "historyAppearance": {
        "title": "Weergave van Alarmgeschiedenis",
        "description": "Kies het kleurenthema van het eigen paneel Alarmgeschiedenis. De lichte en donkere modus wisselen nog steeds dynamisch binnen Alarmgeschiedenis.",
        "theme": {
          "label": "Thema van Alarmgeschiedenis",
          "description": "Bepaalt alleen de kleuren en visuele effecten van het eigen paneel Alarmgeschiedenis.",
          "options": {
            "blue": "Blauw / standaard",
            "noir": "Noir",
            "red": "Rood",
            "gold": "Goud",
            "green": "Groen",
            "pink": "Roze",
            "barebones": "Barebones"
          },
          "optionDescriptions": {
            "blue": "Standaard RUBISE-blauw thema met een blauw/indigo donker palet en een cyaan licht palet.",
            "noir": "Zwarte en grijstinten met een minimale kleurzweem.",
            "red": "Wijnrood donker palet en scharlaken rood licht palet.",
            "gold": "Honinggoud donker palet en goudgeel licht palet.",
            "green": "Smaragdgroen bosachtig donker palet en limoengroen licht palet.",
            "pink": "Frambozenroze donker palet en aardbeienroze licht palet.",
            "barebones": "Snelle modus met volledige lichte/donkere paletten en minder schaduwen, gloed, vervaging, kleurverlopen en animaties, voor trage browsers of wandpanelen."
          }
        },
        "themeUiElements": {
          "label": "Gebeurteniskleuren van thema",
          "description": "Kies of de bedieningselementen voor gebeurteniscategorieën vertrouwde kleuren behouden of bij het geselecteerde thema van Geschiedenis passen.",
          "options": {
            "semantic": "Gebeurteniskleuren behouden",
            "themed": "Bij geselecteerd thema passen"
          },
          "optionDescriptions": {
            "semantic": "Bedieningselementen voor alarmactivering, geactiveerde sensor, sensorgebeurtenis en in-/uitschakelen behouden hun vertrouwde categoriekleuren.",
            "themed": "Gebeurtenisbediening past zich aan het geselecteerde thema aan voor een meer uniforme uitstraling."
          }
        },
        "note": "Dit wijzigt alleen het paneel Alarmgeschiedenis. Het wijzigt niet het hoofdconfiguratiepaneel of het thema van Home Assistant."
      },
      "hideDisabledArmModes": "Uitgeschakelde inschakelmodi verbergen",
      "hideDisabledArmModesHelp": "Toon alleen ingeschakelde modi op het overzichtspaneel",
      "sidebarPanels": "Zijbalkpanelen",
      "configurationPanel": "Configuratiepaneel van RUBISE Home Alarm",
      "configurationPanelHelp": "Schakel in via Instellingen > Apparaten en services > RUBISE Home Alarm > Configureren",
      "alarmHistoryPanel": "Paneel Alarmgeschiedenis",
      "reloadIntegrationHelp": "Laad de integratie opnieuw om wijzigingen toe te passen",
      "reloadIntegration": "Integratie herladen",
      "reloadPanelVisibility": "Wijzigingen in paneelzichtbaarheid toepassen (vernieuwt de pagina)",
      "integratedRfBridge": "Geïntegreerde RF Bridge",
      "integratedRfBridgeEnabled": "Geïntegreerde RF Bridge ingeschakeld",
      "integratedRfBridgeEnabledHelp": "Schakelt de interne koppeling, invoer en RF-registerruntime in.",
      "consumeExternalRfBridgeEvents": "Invoer van externe RF-gebeurtenissen buiten gebruik",
      "consumeExternalRfBridgeEventsHelp": "RUBISE verwerkt extern geactiveerde rf_bridge_*-gebeurtenissen niet meer.",
      "emitCompatRfBridgeEvents": "Externe compatibiliteitsgebeurtenissen uitzenden",
      "emitCompatRfBridgeEventsHelp": "Publiceer gevalideerde geïntegreerde RF-activiteit als gedocumenteerde rf_bridge_*-gebeurtenissen voor automatiseringen en andere integraties.",
      "createRfBinarySensors": "Binaire RF-sensorentiteiten aanmaken",
      "createRfBinarySensorsHelp": "Bied geïntegreerde RF-sensoren aan als binary_sensor-entiteiten van Home Assistant.",
      "pairingWindowSeconds": "Koppelvenster in seconden",
      "pairingWindowSecondsHelp": "Hoe lang het leervenster open blijft vóór de respijtperiode.",
      "pairingSafetyEnabled": "Veiligheidsvenster voor koppelen ingeschakeld",
      "pairingSafetyEnabledHelp": "Accepteer een korte respijtperiode voor late bursts nadat het hoofdkoppelvenster is gesloten.",
      "pairingSafetySeconds": "Veiligheidsvenster voor koppelen in seconden",
      "pairingSafetySecondsHelp": "Lengte van de respijtperiode voor late bursts na het hoofdleervenster.",
      "maxStoredBursts": "Maximaal aantal opgeslagen bursts",
      "maxStoredBurstsHelp": "Beperk de bewaarde burstbuffer die voor diagnostiek en importcontext wordt gebruikt.",
      "integratedRuntime": "Geïntegreerde runtime",
      "standaloneCompatRuntime": "Runtime van buiten gebruik gestelde externe invoer",
      "pairedRfSensors": "Gekoppelde RF-sensoren",
      "storedBursts": "Opgeslagen bursts",
      "externalPlatforms": {
        "title": "Externe platforms",
        "alarmEntity": "Alarmentiteit",
        "pinPolicy": "PIN-beleid voor externe platforms",
        "pinPolicyHelp": "Bepaalt hoe service-aanroepen van de Home Assistant alarm_control_panel zich gedragen voor HomeKit, Google Home en andere externe platforms.",
        "codeRequiredForArming": "Code vereist voor inschakelen",
        "enabledModes": "Ingeschakelde modi",
        "configureInHomeAssistant": "Configureer HomeKit en Google Home in Home Assistant, niet hier.",
        "noPinWarning": "Uitschakelen zonder PIN-code is ingeschakeld voor externe platforms. Gebruik dit alleen als je Home Assistant-instantie, spraakassistenten en netwerk volledig vertrouwd zijn.",
        "policies": {
          "armWithoutPin": "Inschakelen zonder PIN-code, uitschakelen met PIN-code",
          "alwaysRequirePin": "PIN-code altijd vereisen",
          "noPinRequired": "Inschakelen en uitschakelen zonder PIN-code toestaan"
        }
      },
      "systemInfo": "Systeeminfo",
      "haVersion": "Home Assistant-versie",
      "alarmState": "Alarmstatus",
      "integration": "Integratie",
      "alwaysOn": "AAN",
      "officialLanguages": "Officiële talen",
      "funStyles": "Speelse stijlen",
      "selectedLanguage": "Geselecteerde taal: {{language}}",
      "description": "Beschrijving: {{description}}",
      "panelTabs": {
        "title": "Paneeltabbladen",
        "description": "Kies welke configuratietabbladen in de bovenste navigatie verschijnen. Het verbergen van een tabblad schakelt die functie niet uit en verwijdert de instellingen niet.",
        "alwaysVisible": "Altijd zichtbaar",
        "showAll": "Alles tonen",
        "hideIntegrationManagers": "Integratiebeheerders verbergen",
        "errorCannotHideAll": "Minstens één configureerbaar tabblad moet zichtbaar blijven.",
        "errorInvalidTabs": "Een of meer tabblad-ID's zijn ongeldig."
      },
      "smartCardSetup": {
        "title": "Slimme RUBISE Home Alarm-kaart",
        "description": "Stel de moderne RUBISE-alarmkaart in op je Home Assistant-dashboard. De standaard alarmentiteit van Home Assistant blijft op de achtergrond werken.",
        "profile": {
          "expert": {
            "title": "Expert",
            "description": "Registreer alleen de kaart. Het best als je dashboards liever zelf bewerkt.",
            "action": "Expertinstallatie toepassen"
          },
          "recommended": {
            "title": "Aanbevolen",
            "description": "Voeg de RUBISE-kaart toe aan Overzicht en verberg waar ondersteund de standaard alarmkaart van Home Assistant.",
            "action": "Aanbevolen installatie toepassen"
          },
          "compatibility": {
            "title": "Compatibiliteit",
            "description": "Voeg de RUBISE-kaart toe, maar laat ook de standaard alarmkaart van Home Assistant zichtbaar.",
            "action": "Compatibiliteitsinstallatie toepassen"
          }
        },
        "resource": {
          "title": "Kaartresource",
          "register": "Resource van de slimme kaart registreren",
          "installed": "Geïnstalleerd",
          "missing": "Ontbreekt",
          "needsReload": "Herladen vereist",
          "manualRequired": "Handmatige installatie vereist",
          "unknown": "Onbekend"
        },
        "dashboard": {
          "title": "Dashboardkaart",
          "add": "RUBISE Slimme kaart aan Overzicht toevoegen",
          "remove": "Door RUBISE aangemaakte kaart verwijderen",
          "added": "Toegevoegd",
          "notAdded": "Niet toegevoegd",
          "alreadyExists": "Bestaat al",
          "manualRequired": "Handmatige installatie vereist",
          "target": "Doeldashboard",
          "unknown": "Onbekend"
        },
        "defaultCard": {
          "title": "Standaard alarmkaart van Home Assistant",
          "hide": "Standaard alarmkaart van Home Assistant verbergen",
          "show": "Standaard alarmkaart van Home Assistant tonen",
          "visible": "Zichtbaar",
          "hidden": "Verborgen",
          "notSupported": "Niet ondersteund",
          "manualRequired": "Handmatige installatie vereist",
          "unknown": "Onbekend",
          "description": "Houdt de alarmentiteit, automatiseringen, services en geschiedenis werkend, maar verbergt waar ondersteund de standaardkaart op automatische Overzicht-dashboards."
        },
        "actions": {
          "check": "Installatie controleren",
          "copyYaml": "Handmatige kaart-YAML kopiëren",
          "copyResource": "Resource-URL kopiëren",
          "copied": "Gekopieerd",
          "openHelp": "Installatiehulp openen"
        },
        "manual": {
          "title": "Handmatige installatie",
          "description": "Gebruik deze gegevens als Home Assistant het dashboard niet veilig automatisch kan bijwerken."
        },
        "result": {
          "applied": "Installatie van de slimme kaart toegepast.",
          "expertApplied": "Expertinstallatie van de slimme kaart toegepast.",
          "recommendedApplied": "Aanbevolen installatie van de slimme kaart toegepast.",
          "compatibilityApplied": "Compatibiliteitsinstallatie van de slimme kaart toegepast.",
          "resourceRegistered": "Resource van de slimme kaart geregistreerd.",
          "cardAdded": "RUBISE-kaart aan Overzicht toegevoegd.",
          "cardRemoved": "Door RUBISE aangemaakte kaart verwijderd.",
          "defaultHidden": "Standaard alarmkaart van Home Assistant verborgen.",
          "defaultShown": "Standaard alarmkaart van Home Assistant getoond.",
          "noDuplicate": "Er bestaat al een RUBISE Home Alarm-kaart op dit dashboard.",
          "notManaged": "Deze kaart is niet door RUBISE aangemaakt en wordt niet automatisch verwijderd.",
          "manualFallback": "Automatische installatie was niet mogelijk. Je kunt de kaart nog steeds handmatig toevoegen.",
          "notSafe": "Dit dashboard kon niet veilig worden gewijzigd, dus er zijn geen automatische wijzigingen gedaan.",
          "reloadRequired": "Geregistreerd",
          "copied": "Gekopieerd",
          "copyFailed": "Kopiëren mislukt.",
          "statusFailed": "De installatiestatus kon niet worden gecontroleerd.",
          "actionFailed": "Actie voor installatie van de slimme kaart mislukt.",
          "ok": "Klaar.",
          "registered": "Resource van de slimme kaart geregistreerd.",
          "updated": "Resource van de slimme kaart bijgewerkt.",
          "removed": "Door RUBISE aangemaakte kaart verwijderd.",
          "hidden": "Standaard alarmkaart van Home Assistant verborgen.",
          "visible": "Standaard alarmkaart van Home Assistant getoond.",
          "notFound": "Er is geen door RUBISE aangemaakte kaart gevonden.",
          "addFailed": "De RUBISE-kaart kon niet automatisch worden toegevoegd.",
          "manualRequired": "Handmatige installatie vereist.",
          "targetViewMissing": "De doelweergave van het dashboard is niet gevonden.",
          "entityNotFound": "De alarmentiteit is niet gevonden in het entiteitenregister.",
          "notManagedOrEdited": "De door RUBISE aangemaakte kaart is bewerkt of kon niet worden geverifieerd, dus is niet automatisch verwijderd.",
          "defaultNotHiddenCardMissing": "De standaardkaart is niet verborgen omdat de RUBISE-kaart eerst niet kon worden geverifieerd.",
          "invalidProfile": "Onbekend installatieprofiel voor de slimme kaart."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Alarmkaart",
          "description": "Pas de RUBISE-alarmkaart en de dashboardinstallatie aan via het speciale tabblad Alarmkaart.",
          "open": "Alarmkaart openen"
        }
      },
      "guidedSetup": {
        "title": "Begeleide installatie",
        "heading": "Begeleide alarminstallatie uitvoeren",
        "description": "Bekijk de checklist voor de basisinstallatie van het alarm wanneer je maar wilt: gebruikers, zones, sensoren, inschakelmodi, meldingen, actiebestemmingen, geschiedenis en de Slimme alarmkaart.",
        "run": "Begeleide installatie uitvoeren",
        "lastCompleted": "Laatst voltooid: {{time}}",
        "never": "nooit"
      },
      "warnings": {
        "title": "Waarschuwingen",
        "phoneDepartureReliability": "Betrouwbaarheidswaarschuwing voor Inschakelen bij vertrek van de telefoon",
        "phoneDepartureReliabilityHelp": "Toon de gele installatiewaarschuwing opnieuw als die op de pagina Inschakelen bij vertrek van de telefoon is genegeerd.",
        "showPhoneDepartureReliabilityAgain": "Waarschuwing opnieuw tonen"
      },
      "storageHealth": {
        "status": "Status",
        "needsAttention": "Aandacht nodig",
        "issues": "Problemen",
        "validate": "Nu valideren",
        "notCommitted": "Niet doorgevoerd",
        "classification": "Classificatie",
        "lastMigration": "Laatste oude brug",
        "committed": "Doorgevoerd en geverifieerd",
        "openRecovery": "Back-up en herstel openen",
        "loadFailed": "De opslagstatus is tijdelijk niet beschikbaar.",
        "description": "Alleen-lezen validatie van de live opslag van RUBISE. De validatie herschrijft, reset of migreert nooit gegevens.",
        "title": "Opslagstatus",
        "valid": "Geldig",
        "schema": "Schema",
        "downloadDiagnostics": "Veilige diagnostiek downloaden",
        "recommended": "Aanbevolen",
        "categories": {
          "schema": "Schema of migratie",
          "orphaned": "Verweesde of oude gegevens",
          "integrity": "Integriteit van de opslag",
          "access": "Toegang tot de opslag",
          "general": "Opslagvalidatie"
        },
        "unknownIssue": "RUBISE heeft een opslagtoestand gevonden die moet worden bekeken.",
        "guidance": {
          "access": "Controleer de opslagrechten van Home Assistant en de vrije schijfruimte, en valideer daarna opnieuw.",
          "orphaned": "Bekijk het item voordat je het buiten gebruik stelt. Verwijder live opslag niet op basis van de naam alleen.",
          "schema": "Maak een back-up en bekijk daarna de migratiediagnostiek voordat je opslag wijzigt of buiten gebruik stelt.",
          "integrity": "Download veilige diagnostiek en herstel een bekende goede back-up als de validatie blijft mislukken.",
          "general": "Download veilige diagnostiek en bekijk de validatiedetails voordat je de opslag wijzigt."
        },
        "retained": "Bewaard",
        "notPresent": "Niet aanwezig",
        "layout": "Opslagindeling",
        "migrationRecovery": "Herstel van vóór de migratie",
        "removeMigrationRecovery": "Migratieherstel verwijderen",
        "removeRecoveryFailed": "De herstelkopie van de migratie kon niet worden verwijderd.",
        "removeRecoveryPrompt": "Typ REMOVE MIGRATION RECOVERY om de bewaarde herstelkopie van vóór de migratie definitief te verwijderen.",
        "recoverAlarmState": "Alarmstatus herstellen",
        "recoverAlarmStateHelp": "Het alarm bevindt zich in een inschakelovergang. Hiermee wordt de timer hervat of een verlopen overgang voltooid; het schakelt nooit in vóór de deadline.",
        "transitionRecoveryFailed": "De alarmstatus kon niet worden hersteld."
      },
      "navigation": {
        "interface": "Interface",
        "activitySaving": "Activiteit en opslaan",
        "label": "Systeemonderdelen",
        "securityRecovery": "Beveiliging en herstel",
        "systemDiagnostics": "Systeem en diagnostiek"
      },
      "subtitle": "Beheer interfacevoorkeuren, activiteit en opslaan, beveiliging en herstel, en diagnosehulpmiddelen.",
      "help": {
        "description": "Interfaceopties wijzigen alleen de weergave. Opslag- en platformopties beïnvloeden het gedrag op de achtergrond. Beveiliging en herstel bevat beschermd beheer, back-ups, opslagvalidatie en auditrecords. Diagnostiek bevat installatie- en runtime-informatie. De instellingen van RF Bridge staan nu op het tabblad RF Bridge.",
        "title": "Gids voor systeeminstellingen"
      },
      "sync": {
        "status": "Status",
        "copyDiagnostics": "Veilige diagnostiek kopiëren",
        "copied": "Gekopieerd",
        "connection": "Verbinding",
        "states": {
          "synchronized": "Gesynchroniseerd",
          "reconciling": "Synchroniseren",
          "conflict": "Controle vereist",
          "stale": "Revisiecontrole nodig",
          "error": "Synchronisatiefout",
          "offline": "Offline"
        },
        "notAvailable": "Niet beschikbaar",
        "reconcileNow": "Nu synchroniseren",
        "keepLocal": "Lokale bewerkingen behouden",
        "lastChecked": "Laatste revisiecontrole",
        "lastReconciled": "Laatste afstemming",
        "title": "Paneelsynchronisatie",
        "revision": "Configuratierevisie",
        "conflictTitle": "Externe wijzigingen gedetecteerd",
        "discardLocal": "Lokale bewerkingen weggooien en synchroniseren",
        "copyFailed": "De synchronisatiediagnostiek kon niet worden gekopieerd.",
        "conflictDescription": "Dit paneel heeft niet-opgeslagen bewerkingen. Met Lokale bewerkingen behouden worden ze op de nieuwere serverconfiguratie toegepast; weggooien verwijdert ze.",
        "description": "Houdt de configuratie en de live alarmstatus actueel zonder het paneel te herladen of lokale bewerkingen weg te gooien.",
        "online": "Online",
        "offline": "Offline"
      },
      "appAccess": {
        "label": "Toegang vanuit de RUBISE app",
        "help": "Alleen RUBISE-beheerdersprofielen op actieve persoonlijke telefoons kunnen Configuratie en Alarmgeschiedenis openen.",
        "allowUsers": "Gebruikersprofielen toestaan Configuratie te openen",
        "usersHelp": "Beheerders kunnen beide panelen openen. Gebruikers op actieve persoonlijke telefoons kunnen Configuratie openen. Gasten krijgen nooit toegang.",
        "configLockRecommendation": "Dit geeft volledige toegang tot de configuratie. Configuratievergrendeling wordt aanbevolen om wijzigingen te beveiligen. Gasten krijgen nooit toegang.",
        "allowUsersHistory": "Gebruikersprofielen toestaan Alarmgeschiedenis te openen",
        "historyUsersHelp": "Vereist dat Alarmgeschiedenis is ingeschakeld. Toegang tot Configuratie staat hier los van. Gasten hebben geen toegang.",
        "options": {
          "all": "Directe toegang",
          "elevation": "Bevestiging vereist",
          "disabled": "Niet toegestaan"
        },
        "optionDescriptions": {
          "all": "Toegestane profielen kunnen direct openen.",
          "elevation": "Bevestig met het ontgrendelen van de telefoon of een beheerders-PIN-code.",
          "disabled": "Niet toegestaan"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Vóór herstel",
          "manual": "Handmatige momentopname",
          "recovery": "Herstelmomentopname",
          "pre_import": "Vóór import",
          "scheduled": "Geplande momentopname"
        }
      },
      "pushServices": {
        "title": "Pushservices",
        "description": "Hoe cloudmeldingen telefoons bereiken wanneer RUBISE niet met Home Assistant is verbonden. Elke telefoon kiest onder Instellingen > Geavanceerd > Gereedheid voor verzending > Pushdienst. Meldingen zijn end-to-end versleuteld, welke service ze ook vervoert.",
        "saved": "Opgeslagen. Telefoons kunnen nu het Firebase-project van dit huis kiezen.",
        "removed": "Verwijderd. Telefoons die het gebruiken, vallen terug op Alleen lokaal totdat ze een andere service kiezen.",
        "updated": "Bijgewerkt.",
        "service": {
          "rubiseCloud": "RUBISE-cloud",
          "homeFirebase": "Firebase-project van dit huis",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Alleen lokaal"
        },
        "homeFirebase": {
          "title": "Firebase-project van dit huis",
          "description": "Home Assistant verstuurt meldingen via je eigen Firebase-project, zonder RUBISE-gateway ertussen. Google vervoert ze nog steeds.",
          "project": "Project",
          "sender": "Verstuurt als",
          "remove": "Verwijderen",
          "keyWarning": "De sleutel van het serviceaccount kan meldingen versturen namens je project. Home Assistant houdt hem privé en toont hem nooit meer en neemt hem niet op in back-ups.",
          "keyFile": "Sleutel van het serviceaccount (JSON)",
          "clientFile": "google-services.json",
          "save": "Dit project gebruiken"
        },
        "unifiedpush": {
          "title": "UnifiedPush toestaan",
          "description": "Telefoons kunnen een UnifiedPush-distributeur zoals ntfy gebruiken, zodat geen enkele Google-service meldingen vervoert. Het adres moet https gebruiken."
        },
        "phones": {
          "title": "Telefoons",
          "unavailable": "niet beschikbaar in dit huis"
        },
        "errors": {
          "projectMismatch": "De twee bestanden horen bij verschillende Firebase-projecten.",
          "keyInvalid": "Dat is geen sleutelbestand van een Firebase-serviceaccount.",
          "clientInvalid": "Die google-services.json heeft geen Android-app voor eu.rubise.homealarm.",
          "keyRefused": "Google heeft deze sleutel geweigerd. Controleer of hij nog actief is en met Firebase Cloud Messaging mag verzenden.",
          "googleUnreachable": "Google kon deze sleutel niet controleren, dus er is niets gewijzigd. Controleer de internetverbinding van Home Assistant en probeer het opnieuw.",
          "failed": "De pushservices konden niet worden gewijzigd. Probeer het opnieuw.",
          "filesRequired": "Kies beide bestanden.",
          "fileTooLarge": "Deze bestanden zijn nooit groter dan 64 KB.",
          "notJson": "Een van de bestanden is geen geldige JSON."
        }
      },
      "safetyDisclaimer": "Veiligheidsmelding",
      "disclaimerAccepted": "Geaccepteerd op {{date}} (versie {{version}})",
      "disclaimerNotAccepted": "Nog niet geaccepteerd — bekijk het onder Instellingen › Reparaties"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "Geïntegreerde RF-sensoren, koppeling en diagnostiek",
      "disabledNotice": "De geïntegreerde RF Bridge is uitgeschakeld. Je kunt hier nog registergegevens en diagnostiek bekijken, maar koppelen en live invoer blijven geblokkeerd totdat je hem inschakelt in de RF Bridge-instellingen.",
      "refreshed": "RF Bridge-gegevens vernieuwd.",
      "views": {
        "overview": "Overzicht",
        "pairing": "Koppelen",
        "sensors": "Sensoren",
        "importExport": "Import / export",
        "diagnostics": "Diagnostiek",
        "help": "Help",
        "settings": "Instellingen"
      },
      "navSections": "RF Bridge-onderdelen",
      "startPairing": "Koppelen starten",
      "refreshSensors": "Sensoren vernieuwen",
      "exportSensors": "Sensoren exporteren",
      "downloadDiagnostics": "Diagnostiek downloaden",
      "openLiveView": "Live weergave openen",
      "notices": {
        "liveOpened": "Live sensoractiviteit geopend.",
        "liveEnabled": "Live sensoractiviteit ingeschakeld.",
        "livePaused": "Live sensoractiviteit gepauzeerd.",
        "liveClosed": "Live sensoractiviteit gesloten.",
        "liveRefreshed": "Live sensoractiviteit vernieuwd.",
        "pairingStarted": "Koppelvenster gestart{{suffix}}.",
        "manualCreated": "Handmatige sensor aangemaakt als {{sensorId}}.",
        "metadataUpdated": "Metagegevens van de sensor bijgewerkt.",
        "resetDone": "{{name}} is gereset in modus {{mode}}.",
        "codesUpdated": "Codes bijgewerkt.",
        "codesUpdatedResetRecommended": "Codes bijgewerkt. Bij ingrijpende wijzigingen van de signatuur wordt een reset van het leren aanbevolen.",
        "importFileLoaded": "Importbestand {{name}} geladen. Valideer het voordat je het toepast.",
        "invalidJson": "Het geselecteerde bestand is geen geldige JSON.",
        "chooseImportFile": "Kies eerst een importbestand.",
        "importPreviewUpdated": "Importvoorbeeld bijgewerkt.",
        "importComplete": "Import voltooid. Toegevoegd: {{added}}, vervangen: {{replaced}}, overgeslagen: {{skipped}}.",
        "noExistingSignatureMatch": "Geen bestaande overeenkomende signatuur",
        "exactSignatureMatch": "Exacte signatuur bestaat al{{suffix}}",
        "overlappingSignatureMatch": "Overlappende signatuur bestaat{{suffix}}",
        "onSensor": " op {{name}}",
        "anomalyUpdated": "Anomalie bijgewerkt.",
        "anomaliesDismissed": "Anomalieën verworpen.",
        "guidedPairingSaved": "Begeleid koppelen heeft {{sensorId}} opgeslagen."
      },
      "confirm": {
        "deletedNotice": "{{name}} is uit RF Bridge verwijderd. Je kunt het later herstellen.",
        "resetLearningTitle": "Leren resetten",
        "resetLearningAndOverrideTitle": "Leren resetten en overschrijving wissen",
        "resetLearningMessage": "Dit behoudt het eigendom en het gebruikerstype, maar wist de geleerde runtimestatus.",
        "resetLearningAndOverrideMessage": "Dit behoudt het eigendom, maar wist de geleerde runtimestatus en de overschrijving van het gebruikerstype.",
        "deleteSensorTitle": "Sensor verwijderen",
        "deleteSensorMessage": "{{name}} verwijderen? Hiermee worden de gekoppelde sensor en het geleerde model verwijderd.",
        "editCodesTitle": "Gekoppelde codes bewerken",
        "editCodesMessage": "Het wijzigen van gekoppelde codes kan de herkenning verstoren, geleerd gedrag ongeldig maken en een reset van het leren vereisen.",
        "editCodesAcknowledge": "Ik begrijp dat dit de herkenning kan verstoren",
        "fullReplaceTitle": "Import met volledig vervangen",
        "fullReplaceMessage": "Dit vervangt de huidige set sensoren door de geïmporteerde sensoren.",
        "replaceAll": "Alles vervangen",
        "replaceAllTyped": "ALLES VERVANGEN",
        "currentSensors": "Huidige sensoren: {{count}}",
        "currentSensors_one": "Huidige sensoren: {{count}}",
        "incomingSensors": "Inkomende sensoren: {{count}}",
        "incomingSensors_one": "Inkomende sensoren: {{count}}",
        "replaceConflictsTitle": "Conflicterende sensoren vervangen",
        "replaceConflictsMessage": "Dit kan bestaande sensoren overschrijven die overlappende signaturen met de import delen.",
        "applyImport": "Import toepassen",
        "sensorId": "Sensor-ID: {{id}}",
        "type": "Type: {{type}}",
        "signature": "Signatuur: {{signature}}",
        "currentSignature": "Huidige signatuur: {{signature}}",
        "typeToContinue": "Typ {{value}} om door te gaan",
        "lifecycleDone": "Actie in de levenscyclus van de RF-sensor voltooid: {{action}}.",
        "lifecycleForget": "Onderdrukking vergeten",
        "lifecycleIrreversibleMessage": "Deze actie kan de vorige RF-configuratie niet automatisch herstellen.",
        "lifecyclePreviewFailed": "Voorbeeld van de levenscyclus van de RF Bridge mislukt",
        "lifecyclePurge": "Configuratie definitief verwijderen",
        "lifecycleRestore": "Uitgeschakeld herstellen",
        "lifecycleRestoreMessage": "Afgeleide RUBISE-records worden opnieuw aangemaakt zonder triggerbevoegdheid.",
        "lifecycleTitle": "{{action}}: {{name}}"
      },
      "overview": {
        "systemSummary": "Systeemoverzicht",
        "systemSummaryDescription": "Huidige inventaris en herkenningsdekking van de RF Bridge.",
        "pairedSensors": "Gekoppelde sensoren",
        "manualOverrides": "Handmatige overschrijvingen",
        "sensorsWithWarnings": "Sensoren met waarschuwingen",
        "pairingStatus": "Koppelstatus",
        "pairingStatusDescription": "Huidige koppelstatus en meest recente resultaat.",
        "pairingIdle": "Koppelen inactief",
        "recentActivitySnapshot": "Momentopname van recente activiteit",
        "recentActivityDescription": "Meest recent geziene sensoren uit de laatste vernieuwing.",
        "noRecentActivity": "Geen momentopname van recente activiteit",
        "liveViewHint": "Gebruik Sensoren > Live weergave om sensoractiviteit in realtime te volgen.",
        "sensorHealth": "Sensorstatus / waarschuwingen",
        "sensorHealthDescription": "Open waarschuwingsgroepen en sensoren die moeten worden bekeken.",
        "diagnosticsHint": "Geavanceerde details over anomalieën en leren staan in Diagnostiek.",
        "quickActions": {
          "title": "Snelle acties",
          "description": "Gangbare onderhoudsacties voor de RF Bridge.",
          "pair": {
            "title": "Een sensor koppelen",
            "description": "Open het koppelvenster en leer een nieuwe RF-sensor."
          },
          "sensors": {
            "title": "Sensoren bekijken",
            "description": "Zoek, inspecteer en beheer gekoppelde RF-sensoren."
          },
          "importExport": {
            "title": "Back-up of herstel",
            "description": "Exporteer gekoppelde RF-sensoren of valideer een importbestand."
          },
          "diagnostics": {
            "title": "Diagnostiek",
            "description": "Bekijk waarschuwingen en download RF Bridge-diagnostiek."
          }
        },
        "quickActionsDescription": "Gangbare onderhoudsacties voor de RF Bridge.",
        "remaining": "Nog {{seconds}} s",
        "status": {
          "title": "Status van de RF Bridge",
          "description": "Huidige inventaris en herkenningsdekking van de RF Bridge."
        },
        "runtime": "Runtime",
        "recentActivityCount": "Recente activiteit",
        "warnings": {
          "title": "Waarschuwingen"
        },
        "recentActivity": {
          "title": "Momentopname van recente activiteit",
          "description": "Meest recent geziene sensoren uit de laatste vernieuwing.",
          "emptyTitle": "Geen momentopname van recente activiteit",
          "emptyDescription": "Gebruik Sensoren > Live weergave om sensoractiviteit in realtime te volgen."
        },
        "noWarnings": "Geen waarschuwingen voor RF Bridge-sensoren.",
        "warningGroups": {
          "mappingPending": "Open/dicht nog niet bekend",
          "modeBlocked": "Modus geblokkeerd",
          "suppressed": "Onderdrukt",
          "needsReview": "Beoordeling nodig",
          "noTriggerAnchor": "Geen triggeranker",
          "anomaly": "Anomalie",
          "override": "Overschrijving",
          "sliceEmpty": "Segment leeg",
          "codeEvidence": "Codebewijs"
        }
      },
      "live": {
        "title": "Live sensoractiviteit",
        "description": "Sensortreffers in realtime zolang deze lade open is.",
        "emptyTitle": "Nog geen live sensoractiviteit",
        "emptyDescription": "Activeer een sensor terwijl deze lade open is om de activiteit hier te zien verschijnen."
      },
      "importExport": {
        "exportTitle": "Exporteren",
        "exportDescription": "Download de huidige gekoppelde sensoren of een momentopname van diagnostiek.",
        "exportSensors": "Sensoren exporteren",
        "downloadDiagnostics": "Diagnostiek downloaden",
        "importTitle": "Importeren",
        "importDescription": "Selecteer een JSON-bestand met sensoren en valideer het voordat je het toepast.",
        "chooseJson": "Sensoren-JSON kiezen",
        "validateImport": "Import valideren",
        "previewTitle": "Voorbeeld / toepassen",
        "previewDescription": "Bekijk de inkomende wijzigingen en kies hoe je ze toepast.",
        "safe": "Veilig",
        "duplicates": "Duplicaten",
        "conflicts": "Conflicten",
        "addSafe": "Veilig toevoegen",
        "replaceConflicts": "Conflicten vervangen",
        "fullReplace": "Volledig vervangen",
        "fullReplaceWarning": "Volledig vervangen verwijdert bestaande sensoren en vervangt ze.",
        "applyImport": "Import toepassen",
        "noPreviewTitle": "Nog geen importvoorbeeld",
        "noPreviewDescription": "Kies een bestand en valideer het om een voorbeeld van de wijzigingen te zien.",
        "table": {
          "nameId": "Naam / ID",
          "type": "Type",
          "action": "Actie",
          "reason": "Reden"
        },
        "backup": {
          "title": "Back-up",
          "description": "Exporteer gekoppelde RF-sensoren of download een momentopname van diagnostiek."
        },
        "restore": {
          "title": "Herstellen",
          "description": "Kies een JSON-bestand met sensoren en valideer het voordat je wijzigingen toepast."
        },
        "noPreview": "Nog geen importvoorbeeld."
      },
      "diagnostics": {
        "emptyTitle": "Geen diagnostiek geladen",
        "emptyDescription": "Gebruik vernieuwen of downloaden om de nieuwste momentopname van diagnostiek te laden.",
        "snapshotSummary": "Samenvatting van de momentopname",
        "snapshotDescription": "Totalen van de Home Assistant-omgeving en de RF Bridge-momentopname.",
        "generated": "Gegenereerd",
        "haVersion": "HA-versie",
        "python": "Python",
        "timeZone": "Tijdzone",
        "totalSensors": "Totaal aantal sensoren",
        "uniqueCodes": "Unieke RF-codes",
        "dominantCodes": {
          "title": "Dominante RF-codes"
        },
        "sensorSummary": "Samenvatting van sensordiagnostiek",
        "sensorSummaryDescription": "Gekoppelde sensoren met huidige waarschuwingsgroepen.",
        "anomalies": "Anomalieën",
        "codeEvidence": "Codebewijs",
        "sliceEmpty": "Segment leeg",
        "downloadTitle": "Downloaden / ruwe diagnostiek",
        "downloadDescription": "Download de momentopname of bekijk de ruwe diagnostiekpayload.",
        "downloadJson": "Diagnostiek-JSON downloaden",
        "rawJson": "Ruwe diagnostiek-JSON",
        "snapshot": {
          "title": "Samenvatting van de momentopname"
        },
        "warnings": {
          "title": "Sensorwaarschuwingen"
        },
        "dominantCodesDescription": "Meest waargenomen RF-codes in de huidige diagnostische momentopname.",
        "noDominantCodes": "Geen dominante RF-codes in deze momentopname.",
        "showingTopCodes": "De belangrijkste RF-codes worden getoond.",
        "anomalyReview": {
          "title": "Anomaliebeoordeling",
          "description": "Bekijk RF-codes die verband lijken te houden met gekoppelde sensoren maar geen vertrouwde triggercodes zijn.",
          "empty": "Geen onopgeloste RF-anomalieën.",
          "unresolved": "Onopgelost",
          "associated": "Gekoppeld",
          "dismissed": "Verworpen",
          "doesNotTrigger": "Activeert het alarm niet",
          "associateNonTriggering": "Koppelen als niet-activerend",
          "dismiss": "Verwerpen",
          "restore": "Herstellen",
          "unassociate": "Ontkoppelen",
          "markAsBattery": "Markeren als batterij",
          "markAsTamper": "Markeren als sabotage",
          "autoEvidenceNote": "Automatisch bewijs markeert alleen mogelijke begeleidende of statuscodes. Een soort sabotage of status moet handmatig of met uitdrukkelijk apparaatbewijs worden bevestigd. De RF Bridge kan een lege batterij niet detecteren.",
          "seenInLastActivations": "Gezien in {{count}} van de laatste {{total}} geaccepteerde activeringen",
          "seenInLastActivations_one": "Gezien in {{count}} van de laatste {{total}} geaccepteerde activeringen"
        }
      },
      "detail": {
        "selectTitle": "Selecteer een sensor",
        "selectDescription": "Kies een sensor uit de lijst om die hier te bekijken.",
        "summary": "Samenvatting",
        "summaryDescription": "Beheer de identiteit van de sensor en de metagegevens van overschrijvingen.",
        "name": "Naam",
        "nameHelp": "Weergavenaam die in het paneel wordt getoond",
        "userTypeOverride": "Overschrijving van gebruikerstype",
        "userTypeOverrideHelp": "Optionele handmatige overschrijving. Laat leeg om het afgeleide gedrag te behouden.",
        "useInferredType": "Afgeleid type gebruiken",
        "sensorId": "Sensor-ID",
        "effectiveType": "Effectief type",
        "userType": "Gebruikerstype",
        "inherited": "Overgenomen",
        "inferredType": "Afgeleid type",
        "managedZone": "Beheerde zone",
        "managedOrigin": "Beheerde herkomst",
        "confidence": "Betrouwbaarheid",
        "created": "Aangemaakt",
        "saveChanges": "Wijzigingen opslaan",
        "resetChanges": "Wijzigingen resetten",
        "alarmRouting": "Alarmroutering",
        "alarmRoutingDescription": "Hoe deze sensor momenteel door de alarmpijplijn wordt beoordeeld.",
        "alarmState": "Alarmstatus",
        "currentArmMode": "Huidige inschakelmodus",
        "triggerPathNow": "Triggerpad nu",
        "blockReason": "Reden van blokkade",
        "noTriggerContext": "Geen actieve triggercontext",
        "blocked": "Geblokkeerd",
        "notBlocked": "Niet geblokkeerd",
        "recognition": "Herkenning",
        "recognitionDescription": "Huidige triggerbevoegdheid en herkenningsstatus.",
        "recognitionMode": "Herkenningsmodus",
        "triggerGate": "Triggerpoort",
        "totalAttempts": "Totaal aantal pogingen",
        "recognizedBursts": "Herkende bursts",
        "suppressionRatio": "Onderdrukkingsratio",
        "lastSuppressedReason": "Laatste reden van onderdrukking",
        "triggerCapableCodes": "Codes die kunnen activeren",
        "triggerCapableHelp": "Codes die deze sensor mogen activeren",
        "associatedOnlyCodes": "Alleen geassocieerde codes",
        "associatedOnlyHelp": "Eigen codes die geen eerste triggeranker zijn",
        "stateLearning": "Statusleren",
        "stateLearningDescription": "Deurstatusbuckets, semantiek en overgangsbewijs.",
        "stateKind": "Soort status",
        "learningStatus": "Leerstatus",
        "semanticMapping": "Semantische toewijzing",
        "mappingReady": "Toewijzing gereed",
        "mappingSource": "Bron van de toewijzing",
        "transitions": "Overgangen",
        "longIdleResolutions": "Oplossingen na lange inactiviteit",
        "bucketA": "Signaal A",
        "bucketAHelp": "Huidige statusbucket A",
        "bucketB": "Signaal B",
        "bucketBHelp": "Huidige statusbucket B",
        "seedBucketA": "Startbucket A",
        "seedBucketAHelp": "Eerste koppelstartwaarden van kant A",
        "seedBucketB": "Startbucket B",
        "seedBucketBHelp": "Eerste koppelstartwaarden van kant B",
        "noStateTitle": "Geen persistent statusmodel",
        "noStateDescription": "Deze sensor biedt momenteel geen persistent statusmodel.",
        "diagnosticsSummary": "Samenvatting van diagnostiek",
        "diagnosticsSummaryDescription": "Een eenvoudige samenvatting van diepere runtimesignalen. Volledige uitsplitsingen staan in Diagnostiek.",
        "anomaliesDetected": "Gedetecteerde anomalieën",
        "recognitionSuppressions": "Onderdrukkingen van herkenning",
        "sliceEmptyCount": "Aantal lege segmenten",
        "advancedDiagnostics": "Geavanceerde diagnostiek",
        "availableInDiagnostics": "Beschikbaar in Diagnostiek",
        "viewDiagnostics": "Diagnostiek bekijken",
        "codes": "Codes",
        "codesDescription": "Alleen-lezen groepen voor eigendom en triggercodes.",
        "primarySignatureCodes": "Primaire / signatuurcodes",
        "primarySignatureHelp": "Primaire eigendomsankers",
        "baseline": "Basislijn",
        "baselineHelp": "Eigen basislijncodes",
        "triggerCapable": "Kan activeren",
        "triggerCapableInitialHelp": "Eerste triggerankers",
        "secondaryAssociated": "Secundair / geassocieerd",
        "secondaryAssociatedHelp": "Eigen codes die niet activeren",
        "editPairedCodes": "Gekoppelde codes bewerken",
        "actionsDescription": "Veilige, gevoelige en gevaarlijke onderhoudsacties.",
        "safe": "Veilig",
        "sensitive": "Gevoelig",
        "dangerous": "Gevaarlijk",
        "saveNameType": "Naam/type opslaan",
        "resetLearning": "Leren resetten",
        "resetLearningAndOverride": "Leren resetten en overschrijving wissen",
        "deleteSensor": "Sensor verwijderen",
        "openClosedOverride": "Overschrijving open / dicht",
        "needsBothSides": "Heeft eerst beide deurkanten A en B nodig",
        "mappingConfidence": "Betrouwbaarheid {{confidence}} - {{reason}}",
        "unmapped": "niet toegewezen",
        "swap": "Omwisselen",
        "automatic": "Automatisch",
        "lastSeen": "Laatst gezien",
        "primaryCodes": "Primaire codes",
        "secondaryCodes": "Secundaire codes",
        "acceptedValues": "Geaccepteerde waarden"
      },
      "codeList": {
        "none": "Geen",
        "codes": "Codes",
        "copied": "{{title}} gekopieerd"
      },
      "signature": {
        "title": "Gekoppelde codes bewerken",
        "warning": "Wijzigingen van de signatuur kunnen de herkenning verstoren, geleerd gedrag ongeldig maken en daarna een reset van het leren vereisen.",
        "currentSignature": "Huidige signatuur",
        "currentBaseline": "Huidige basislijn",
        "currentTriggerCodes": "Huidige codes die kunnen activeren",
        "proposedSignature": "Voorgestelde signatuur",
        "added": "Toegevoegd",
        "removed": "Verwijderd",
        "validation": "Validatie",
        "valid": "Signatuur lijkt geldig",
        "invalid": "Signatuur mag niet leeg zijn",
        "likelyConflicts": "Waarschijnlijke conflicten",
        "exact": "exact",
        "overlap": "overlap",
        "acknowledge": "Ik begrijp dat dit de herkenning kan verstoren",
        "typeUpdate": "Typ UPDATE om door te gaan",
        "saveCodes": "Codes opslaan",
        "discardConfirm": "Niet-opgeslagen wijzigingen van de signatuur weggooien?"
      },
      "time": {
        "never": "Nooit",
        "none": "Geen",
        "noRecentActivity": "Geen recente activiteit",
        "justNow": "Zojuist",
        "secondsAgo": "{{count}} s geleden",
        "secondsAgo_one": "{{count}} s geleden",
        "minutesAgo": "{{count}} min geleden",
        "minutesAgo_one": "{{count}} min geleden",
        "hoursAgo": "{{count}} u geleden",
        "hoursAgo_one": "{{count}} u geleden"
      },
      "warnings": {
        "mappingPending": {
          "label": "Open/dicht nog niet bekend",
          "description": "Deze sensor moet nog worden bekeken voordat RUBISE de RF-activiteit volledig kan classificeren.",
          "effect": "De sensor wordt mogelijk herkend, maar sommig gedrag wordt mogelijk nog niet vertrouwd.",
          "recommendedAction": "Open Sensoren en bekijk de toewijzing van de sensor."
        },
        "modeBlocked": {
          "label": "Modus geblokkeerd",
          "description": "Deze sensor heeft activiteit die voor een of meer alarmmodi is geblokkeerd.",
          "effect": "Activiteit kan worden genegeerd in modi waarin de sensor niet mag activeren.",
          "recommendedAction": "Controleer de modusinstellingen en zonetoewijzingen van de sensor."
        },
        "suppressed": {
          "label": "Onderdrukt",
          "description": "Deze sensor heeft activiteit die momenteel door de veiligheidsregels van de RF Bridge wordt onderdrukt.",
          "effect": "Onderdrukte activiteit wordt niet gepromoot tot vertrouwde trigger.",
          "recommendedAction": "Open Diagnostiek en bekijk recente RF-activiteit voordat je gedrag wijzigt."
        },
        "needsReview": {
          "label": "Beoordeling nodig",
          "description": "Deze sensor heeft geleerd gedrag of metagegevens die gecontroleerd moeten worden.",
          "effect": "RUBISE kan blijven werken, maar de sensor is mogelijk niet optimaal geclassificeerd.",
          "recommendedAction": "Open Sensoren en bevestig het sensortype, de ruimte en het triggergedrag."
        },
        "noTriggerAnchor": {
          "label": "Geen triggeranker",
          "description": "RUBISE heeft geen vertrouwde RF-code voor deze sensor gevonden die kan activeren.",
          "effect": "De sensor kan het alarm mogelijk niet activeren totdat een betrouwbare code is geleerd.",
          "recommendedAction": "Activeer de sensor normaal of koppel hem opnieuw, zodat RUBISE de juiste code kan leren."
        },
        "common": {
          "whatItMeans": "Wat het betekent:",
          "effect": "Effect:",
          "recommendedAction": "Wat te doen:"
        },
        "anomaly": {
          "label": "Anomalie",
          "description": "Deze sensor zendt RF-codes uit die niet bij zijn normale geleerde gedrag passen.",
          "effect": "Sommige codes kunnen sabotage, herstel, status of apparaatspecifieke signalen vertegenwoordigen.",
          "recommendedAction": "Bekijk Diagnostiek en beslis of de extra codes alleen geassocieerd moeten blijven of na herhaald bewijs moeten worden gepromoot."
        },
        "override": {
          "label": "Overschrijving",
          "description": "Deze sensor heeft handmatige instellingen die het geleerde gedrag van de RF Bridge overschrijven.",
          "effect": "Handmatige keuzes gaan voor op automatisch leren.",
          "recommendedAction": "Bekijk de sensor als de overschrijving niet meer nodig is."
        },
        "sliceEmpty": {
          "label": "Segment leeg",
          "description": "RUBISE kon uit recente RF-activiteit geen bruikbaar activeringssegment afleiden.",
          "effect": "Leren en diagnostiek hebben mogelijk minder bewijs voor deze sensor.",
          "recommendedAction": "Activeer de sensor opnieuw en bekijk Diagnostiek als de waarschuwing blijft."
        },
        "codeEvidence": {
          "label": "Codebewijs",
          "description": "Deze sensor heeft RF-codebewijs dat nog niet sterk genoeg is voor automatische promotie.",
          "effect": "RUBISE blijft voorzichtig met de code totdat herhaalde activiteit de rol bevestigt.",
          "recommendedAction": "Gebruik de sensor normaal en bekijk of de code alleen geassocieerd moet blijven."
        }
      },
      "status": {
        "idle": "Inactief",
        "success": "Geslaagd",
        "failed": "Mislukt",
        "duplicate": "Duplicaat",
        "latestOutcome": "Laatste koppelresultaat",
        "warning": "Waarschuwing",
        "review": "Beoordeling nodig",
        "confirm": "Bevestigen"
      },
      "warningFilters": {
        "override": "Overschrijving",
        "mapping_pending": "Open/dicht nog niet bekend",
        "suppressed": "Onderdrukt",
        "mode_blocked": "Modus geblokkeerd",
        "unresolved": "Onopgelost",
        "no_trigger_anchor": "Geen triggeranker",
        "anomaly": "Anomalie",
        "needs_review": "Beoordeling nodig",
        "slice_empty": "Segment leeg",
        "code_evidence": "Codebewijs"
      },
      "sort": {
        "name": "Naam",
        "activity": "Activiteit",
        "type": "Type",
        "created": "Aangemaakt"
      },
      "sensors": {
        "description": "Zoek, filter en inspecteer gekoppelde sensoren.",
        "searchPlaceholder": "Zoek op naam, ID of codes",
        "type": "Type",
        "warning": "Waarschuwing",
        "sort": "Sorteren",
        "liveViewOpen": "Live weergave open",
        "resetFilters": "Filters resetten",
        "filtersActive": "Filters actief",
        "clearFilters": "Filters wissen",
        "activeSearch": "Zoeken: {{value}}",
        "activeType": "Type: {{value}}",
        "activeWarning": "Waarschuwing: {{value}}",
        "noMatch": "Geen sensoren komen overeen met de huidige filters",
        "noMatchDescription": "Probeer de zoek- of waarschuwingsfilters te wissen.",
        "backToSensors": "Terug naar sensoren",
        "empty": {
          "title": "Nog geen gekoppelde RF-sensoren",
          "description": "Start het koppelen om een nieuwe RF-deur-, PIR-, afstandsbedienings- of onbekende sensor te leren."
        },
        "details": {
          "triggerCapableCodes": "Codes die kunnen activeren",
          "triggerCapableDescription": "Codes die vertrouwd zijn om deze RF-sensor te activeren.",
          "associatedCodes": "Geassocieerde codes die niet activeren",
          "associatedDescription": "Codes die bij deze sensor horen, zoals sabotage, bewaking, status of onbekende secundaire signalen. Deze activeren het alarm niet.",
          "unresolvedAnomalies": "Onopgeloste anomalieën",
          "noAssociatedCodes": "Geen geassocieerde codes die niet activeren.",
          "noUnresolvedAnomalies": "Geen onopgeloste anomalieën."
        },
        "lifecycleRemovedTitle": "Verwijderde RF-sensoren",
        "lifecycleRemovedBody": "De RF Bridge bewaart deze records zodat ze veilig kunnen worden hersteld. Herstelde sensoren blijven uitgeschakeld.",
        "lifecycleSuppressedTitle": "Onderdrukte RF-handtekeningen",
        "lifecycleSuppressedBody": "Vergeet een onderdrukte handtekening zodat hetzelfde RF-apparaat opnieuw kan worden gekoppeld."
      },
      "pairing": {
        "control": "Koppelbediening",
        "controlDescription": "Start een koppelvenster en volg de huidige status.",
        "window": "Koppelvenster",
        "windowHelp": "Standaard is {{defaultSeconds}} s. Je kunt per sessie een venster kiezen tussen {{minSeconds}} s en {{maxSeconds}} s.",
        "finalizing": "Afronden - late bursts worden nog {{seconds}} s geaccepteerd",
        "active": "Koppelen actief - nog {{remaining}} s van een venster van {{window}} s",
        "notRunYet": "Er is nog niet gekoppeld.",
        "manualAdd": "Sensor handmatig toevoegen",
        "manualAddDescription": "Alleen geavanceerd: terugvaloptie om een sensor rechtstreeks toe te voegen uit bekende codes.",
        "optionalDisplayName": "Optionele weergavenaam",
        "typeOverride": "Overschrijving van type",
        "unknownUnset": "Onbekend / niet ingesteld",
        "signatureCodes": "Signatuurcodes",
        "signaturePlaceholder": "Eén code per regel, of kommagescheiden",
        "signatureHelp": "Voeg alleen de eigen signatuurcodes toe. De sensor-ID wordt automatisch gegenereerd.",
        "result": "Koppelresultaat",
        "resultDescription": "Laatste koppelresultaat en eigen codegroepen.",
        "diagnostics": "Koppeldiagnostiek",
        "diagnosticsDescription": "Selectie van de winnaar en samenvatting van het koppelprofiel.",
        "summaryMode": "Modus",
        "summaryWinnerReject": "Winnaar / afgewezen",
        "summaryCoverage": "Dekking",
        "summaryMargin": "Marge",
        "stateAnchorPrimaryCodes": "Primaire codes van het statusanker",
        "familyAuxiliaryCodes": "Aanvullende familiecodes",
        "companionOnlyCodes": "Alleen begeleidende codes",
        "rawPairingProfile": "Ruw koppelprofiel",
        "lastCreated": "Het laatste koppelen heeft {{sensor}} aangemaakt",
        "lastDuplicate": "Het laatste koppelen kwam overeen met een bestaande sensor.",
        "lastFailed": "Het laatste koppelen is mislukt: {{reason}}",
        "pairedWithAuxiliary": "Gekoppeld met aanvullende codes",
        "pairedAsDoorFamilySensor": "Gekoppeld als sensor van de deurfamilie",
        "pairedAsSimpleSensor": "Gekoppeld als eenvoudige sensor",
        "matchedExistingSensor": "Komt overeen met bestaande sensor {{sensor}}",
        "failedGeneric": "Koppelen mislukt.",
        "openSensor": "Sensor openen",
        "openExistingSensor": "Bestaande sensor openen",
        "pairAnother": "Nog een koppelen",
        "openDiagnostics": "Diagnostiek openen",
        "title": "RF-sensor koppelen",
        "description": "Open een tijdelijk leervenster en activeer één RF-sensor.",
        "disabled": "Koppelen is niet beschikbaar zolang de RF Bridge is uitgeschakeld.",
        "status": {
          "idle": "Inactief",
          "listening": "Luistert",
          "success": "Geslaagd",
          "failed": "Mislukt",
          "duplicate": "Duplicaat"
        },
        "profile": {
          "title": "Wat koppel je?",
          "auto": {
            "label": "Auto / slimme detectie",
            "description": "RUBISE analyseert de RF-activiteit en bepaalt automatisch het beste sensormodel. Dit is de standaard en werkt goed voor de meeste sensoren."
          },
          "doorContact": {
            "label": "Deur- / contactsensor",
            "description": "Gebruik voor open/dicht-sensoren zoals deuren, ramen, poorten, laden of contactsensoren. RUBISE vereist bewijs van beide statussen voordat de sensor als vertrouwde deursensor wordt opgeslagen."
          },
          "pirMotion": {
            "label": "PIR- / bewegingssensor",
            "description": "Gebruik voor bewegingssensoren. RUBISE verwacht herhaalde activering in bewegingsstijl zonder blijvende open/dicht-statussen."
          },
          "remoteOther": {
            "label": "Afstandsbediening / knop / overig",
            "description": "Gebruik voor afstandsbedieningen, paniekknoppen, deurbellen, eenmalige sensoren of onbekende RF-apparaten. RUBISE behandelt dit niet als deur-/contactsensor, tenzij je het later controleert."
          }
        },
        "instructions": {
          "auto": "Gebruik de bestaande automatische koppellogica. Het best als je het niet zeker weet of als de sensor ongewoon RF-gedrag vertoont.",
          "doorContact": "Doe voor deur-/contactsensoren tijdens het koppelen 3 volledige open/dicht-cycli. Wacht 2 tot 3 seconden tussen elke beweging, zodat RUBISE de statussen duidelijk kan scheiden.\n\nVoorbeeld:\nOpen -> wacht 2-3 s -> Dicht -> wacht 2-3 s -> Open -> wacht 2-3 s -> Dicht -> wacht 2-3 s -> Open -> wacht 2-3 s -> Dicht\n\nKoppel een deursensor niet met slechts één beweging. RUBISE heeft beide statussen nodig om hem veilig als deur-/contactsensor te gebruiken.",
          "pirMotion": "Activeer de bewegingssensor tijdens het koppelen meerdere keren. Wacht een paar seconden tussen de activeringen als de sensor een wachttijd heeft.",
          "remoteOther": "Gebruik dit voor afstandsbedieningen, knoppen, deurbellen, paniekknoppen of RF-apparaten die geen blijvende open/dicht-status vertegenwoordigen."
        },
        "lastNeedsReview": "Het laatste koppelen moet worden bekeken: {{reason}}",
        "confirm": {
          "title": "Nieuwe RF-sensor gevonden",
          "detectedType": "Gedetecteerd type",
          "expectedProfile": "Verwacht profiel",
          "triggerCapableCodes": "Codes die kunnen activeren",
          "nonTriggeringCodes": "Alleen geassocieerde codes / codes die niet activeren",
          "stateMapping": "Toewijzing van open/dicht-status",
          "warnings": "Waarschuwingen"
        },
        "review": {
          "title": "Koppelen moet worden bekeken"
        },
        "validation": {
          "autoMode": "De automatische modus heeft het bestaande koppelgedrag behouden.",
          "guidedConfirmRequired": "Bekijk de gedetecteerde RF-sensor voordat je hem opslaat.",
          "doorTwoStateConfirmed": "Het koppelen van deur/contact vond vertrouwd bewijs voor beide statussen.",
          "pirStatelessTriggerConfirmed": "Het koppelen in bewegingsstijl vond betrouwbaar triggerbewijs.",
          "remoteStatelessTriggerConfirmed": "Het koppelen van afstandsbediening/knop vond betrouwbaar triggerbewijs.",
          "doorMissingSecondState": "Deurkoppeling onvolledig. RUBISE detecteerde maar één betrouwbare deurstatus, dus is de sensor niet als vertrouwde deur-/contactsensor opgeslagen.",
          "doorSemanticMappingAmbiguous": "De toewijzing van de deurstatus is dubbelzinnig. Bevestig de open- en dichtkant voordat je deze als deur-/contactsensor vertrouwt.",
          "doorSecondSideOnlyAnomaly": "De tweede deurkant verscheen alleen als anomalie of bewijs dat niet activeert.",
          "doorNoTriggerAnchor": "Het koppelen van de deur vond geen ankercode die kan activeren.",
          "pirLooksTwoState": "Dit lijkt meer op een deur-/contactsensor dan op een PIR-bewegingssensor.",
          "pirNoReliableTrigger": "Het koppelen van de PIR vond geen betrouwbare triggercode.",
          "remoteLooksTwoState": "Dit lijkt meer op een deur-/contactsensor dan op een afstandsbediening of knop.",
          "ownerConflict": "Bij het koppelen zijn codes gevonden die van een andere sensor lijken te zijn.",
          "duplicateSensor": "Het koppelen kwam overeen met een bestaande sensor.",
          "notEnoughEvidence": "Het koppelen heeft onvoldoende betrouwbaar RF-bewijs verzameld."
        },
        "actions": {
          "tryAgain": "Opnieuw koppelen proberen",
          "saveAsUnknown": "Opslaan als onbekende sensor / sensor zonder status",
          "saveForReview": "Alleen opslaan voor beoordeling",
          "confirmSave": "Opslaan bevestigen",
          "saveAsPirAnyway": "Toch als PIR opslaan",
          "saveAsRemoteAnyway": "Toch als afstandsbediening/knop opslaan"
        },
        "lastPendingConfirmation": "Het laatste koppelen is klaar om te bevestigen: {{reason}}",
        "sharedCodesWarning": "Ook gebruikt door een andere sensor: {{codes}}. Deze codes activeren deze sensor nooit.",
        "openSettings": "RF-instellingen openen",
        "signalsHeard": "Signalen gehoord: {{count}}",
        "failure": {
          "noSignal": "RUBISE heeft geen signaal gehoord. Controleer of de RF-module online is, breng de sensor dichterbij en probeer het opnieuw.",
          "tooFew": "RUBISE heeft niet genoeg duidelijke signalen gehoord. Activeer de sensor 3 of 4 keer met een paar seconden ertussen en probeer het opnieuw."
        },
        "doorNow": {
          "question": "Is de deur nu open of dicht?",
          "help": "Zo weet RUBISE welk signaal open betekent en lijkt het sluiten van de deur nooit op openen.",
          "notSure": "Weet ik niet",
          "savedOpen": "Opgeslagen: de deur is open.",
          "savedClosed": "Opgeslagen: de deur is dicht."
        }
      },
      "actions": {
        "startPairing": "Koppelen starten",
        "openSensors": "Sensoren openen",
        "openImportExport": "Import / export openen",
        "openDiagnostics": "Diagnostiek openen",
        "openLiveView": "Live weergave openen",
        "openSystemSettings": "RF Bridge-instellingen openen",
        "openDiagnosticsFiltered": "Diagnostiek openen",
        "openSensorsFiltered": "Sensoren openen",
        "openSensor": "Sensor openen",
        "dismissAllAnomalies": "Alle anomalieën verwerpen",
        "openSettings": "Instellingen openen"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "Binaire RF Bridge-sensoren aanbieden",
          "description": "Maak binary_sensor-entiteiten in Home Assistant voor geïntegreerde RF Bridge-sensoren. Zet dit uit als je wilt dat RUBISE RF-sensoren alleen intern beheert.",
          "warningDuplicateAvoidance": "RF Bridge-sensoren blijven in beide gevallen op het tabblad RF Bridge beheerd. Schakel het aanbieden uit om dubbele binary_sensor-rijen in Home Assistant te vermijden."
        },
        "title": "RF Bridge-instellingen",
        "pairing": {
          "title": "Koppelen en bewaren",
          "description": "Stel het leervenster, de veiligheidsperiode voor late bursts en de capaciteit voor diagnostische bursts af."
        },
        "runtime": {
          "title": "Runtime en externe integraties",
          "description": "Beheer de geïntegreerde invoer, het uitzenden van externe compatibiliteitsgebeurtenissen en optionele Home Assistant-entiteiten."
        },
        "status": {
          "description": "Alleen-lezen status voor de geïntegreerde runtime, het uitzenden van externe compatibiliteitsgebeurtenissen, gekoppelde sensoren en bewaarde bursts.",
          "title": "Runtimestatus"
        },
        "description": "Stel de geïntegreerde RF-invoer, het uitzenden van externe compatibiliteitsgebeurtenissen, koppelvensters en de bewaarcapaciteit voor diagnostiek in."
      },
      "disabled": {
        "title": "RF Bridge is uitgeschakeld",
        "description": "Opgeslagen RF-sensoren en diagnostiek blijven beschikbaar. Voor koppelen en live invoer moet de geïntegreerde RF Bridge-runtime worden ingeschakeld."
      },
      "codeKinds": {
        "batteryLow": "Batterij bijna leeg",
        "tamper": "Sabotage",
        "supervision": "Bewaking",
        "status": "Statuscode",
        "unknownSecondary": "Onbekende secundaire code",
        "other": "Andere code",
        "associated": "Geassocieerde code",
        "trigger": "Triggercode",
        "unknownCompanion": "Onbekende begeleidende code",
        "possibleCompanion": "Mogelijke begeleidende code",
        "possibleStatusCompanion": "Mogelijke status- / begeleidende code",
        "possibleBatteryStatusCompanion": "Mogelijke batterij-/statusbegeleider",
        "possibleTamperStatusCompanion": "Mogelijke sabotage-/statusbegeleider"
      },
      "help": {
        "actions": {
          "openSensors": "Sensoren openen",
          "openSystem": "Systeeminstellingen openen",
          "openPairing": "Koppelen openen",
          "openDiagnostics": "Diagnostiek openen",
          "openImportExport": "Import / export openen"
        },
        "registry": {
          "services": "RF Bridge-services",
          "sensorTypes": "Beheerde RF-sensortypen",
          "warningCategories": "Categorieën diagnostische waarschuwingen",
          "compatibilityEvents": "Optionele compatibiliteitsgebeurtenissen",
          "anomalyActions": "Beschikbare acties voor anomaliebeoordeling",
          "pairingProfiles": "Koppelprofielen die deze versie ondersteunt"
        },
        "sections": {
          "setup": {
            "title": "Eerste installatie",
            "points": {
              "1": "Sluit de ontvanger of ESPHome-brug aan en valideer die in Home Assistant.",
              "2": "Schakel de geïntegreerde RF Bridge in via de Systeeminstellingen.",
              "3": "Kies of zelfstandige compatibiliteitsgebeurtenissen tijdens de migratie moeten worden verwerkt.",
              "4": "Vermijd dubbele gezaghebbende pijplijnen die hetzelfde frame twee keer verwerken.",
              "5": "Open Diagnostiek en controleer of waarnemingen binnenkomen voordat je begint met koppelen."
            },
            "summary": "Schakel één gezaghebbende runtime in en controleer of de RF-ontvangst schoon is.",
            "intro": "Begin met de hardware-ontvangst, schakel dan de geïntegreerde beheerder in en koppel pas daarna alarmsensoren."
          },
          "pairing": {
            "title": "Koppelgids",
            "points": {
              "1": "Deurcontact: begin gesloten, start het koppelen van Deur- / contactsensor en open en sluit het daarna meerdere keren.",
              "2": "PIR: laat hem tot rust komen, start het koppelen van PIR- / bewegingssensor en veroorzaak daarna meerdere van elkaar gescheiden bewegingsactiveringen.",
              "3": "Afstandsbediening: start het koppelen van Afstandsbediening / knop / overig en druk herhaaldelijk alleen op de bedoelde knop.",
              "4": "Controleer de primaire triggercodes en het secundaire bewijs of statusbewijs voordat je bevestigt.",
              "5": "Een dubbele signatuur wordt geweigerd, omdat één RF-identiteit niet veilig bij twee records kan horen.",
              "6": "Als de opname rumoerig of dubbelzinnig is, annuleer en herhaal dan in plaats van een toewijzing te forceren."
            },
            "summary": "Leg bewuste, herhaalde fysieke handelingen vast binnen een afgebakend koppelvenster.",
            "intro": "Koppel één apparaat tegelijk in een rustige RF-omgeving en gebruik het passende profiel."
          },
          "troubleshooting": {
            "title": "Problemen oplossen",
            "summary": "Lokaliseer fouten door transport, eigendom, leren en beleid in volgorde te controleren.",
            "points": {
              "1": "Geen activiteit: controleer de voeding van de ontvanger, logboeken, frequentie, protocolondersteuning, antenne en invoerconfiguratie.",
              "2": "Koppelen vindt niets: ga dichterbij staan, doe meer bewuste herhalingen en beperk RF-verkeer in de buurt.",
              "3": "Duplicaat geweigerd: zoek de bestaande eigenaar in plaats van een tweede record aan te maken.",
              "4": "Herkend maar geen alarm: controleer triggerbevoegdheid, ingeschakelde status van de sensor, zone, modus en huidige alarmstatus.",
              "5": "Verkeerde open/dicht-status: herhaal schone richtingstests en bekijk het bewijs van de toewijzing.",
              "6": "Te veel anomalieën: controleer eerst ontvangerruis en hardwareplaatsing voordat je codes handmatig classificeert."
            },
            "intro": "Begin bij de ontvanger en werk door de pijplijn vooruit, in plaats van meerdere instellingen tegelijk te wijzigen."
          },
          "esphome": {
            "title": "Relatie met ESPHome",
            "points": {
              "1": "Gebruik de gedocumenteerde RF-invoerservice van RUBISE of de ondersteunde gebeurtenisbrug.",
              "2": "Bewaar geheimen in de configuratie van ESPHome/Home Assistant, nooit in RF-diagnostiek of exports.",
              "3": "Valideer gegenereerde ESPHome-YAML vóór het flashen en test de ontvangst voordat je alarmzones inschakelt."
            },
            "summary": "ESPHome kan RF-waarnemingen doorgeven; RUBISE blijft de herkenningsautoriteit.",
            "intro": "Een ESPHome-ontvanger kan vastgelegde gegevens aan Home Assistant en RUBISE aanbieden zonder alarmbeslissingen te nemen."
          },
          "what": {
            "title": "Wat de RF Bridge doet",
            "summary": "Verbind gangbare 433 MHz-sensoren met de beheerde alarmpijplijn van RUBISE.",
            "points": {
              "1": "Gebruik hem voor compatibele deurcontacten, PIR-bewegingssensoren, afstandsbedieningen en vergelijkbare eenrichtings-RF-apparaten.",
              "2": "RF is vaak niet-geauthenticeerd en eenrichtingsverkeer. Beschouw het als alarminvoer, niet als bewijs van identiteit.",
              "3": "De RF Bridge vervangt gebruikers, zones, modi, Sensorbeheer of de alarmstatusmachine niet."
            },
            "intro": "De geïntegreerde RF Bridge ontvangt radiowaarnemingen, groepeert bursts, herkent gekoppelde apparaten en zendt genormaliseerde sensoractiviteit uit."
          },
          "sensorManagement": {
            "title": "RF-sensoren beheren",
            "points": {
              "1": "Een gekoppeld RF-sensorrecord slaat herkennings- en leermetagegevens op.",
              "2": "Een record van Sensorbeheer bepaalt naam, type, ingeschakelde status, zone en alarmgedrag.",
              "3": "Een optionele binary_sensor van Home Assistant is een gemaksprojectie, niet de bron van waarheid voor RF.",
              "4": "Het verwijderen of uitschakelen van één laag betekent niet dat elke andere laag is verwijderd."
            },
            "summary": "Ken het verschil tussen gekoppelde RF-records, beheerde sensoren en HA-entiteiten.",
            "intro": "Het register van de RF Bridge bezit de radio-identiteit; Sensorbeheer bezit de alarmgerichte configuratie."
          },
          "edgeCases": {
            "title": "Belangrijke randgevallen",
            "points": {
              "1": "Eén fysieke handeling veroorzaakt meestal veel dubbele frames; het onderdrukken van bursts is normaal.",
              "2": "Batterij- of bewakingsframes kunnen zonder handeling van een gebruiker binnenkomen.",
              "3": "Een verloren sluitframe kan een geprojecteerde contactstatus verouderd laten tot de volgende waarneming.",
              "4": "Twee apparaten met overlappende identificatoren mogen geen conflicterend eigendom krijgen.",
              "5": "Jamming, replay, storing of een lege batterij kan betrouwbare ontvangst verhinderen."
            },
            "intro": "Eenvoudige RF-apparaten hebben echte beperkingen die configuratie niet volledig kan wegnemen.",
            "summary": "Houd rekening met dubbele frames, batterijberichten, storing en onzekerheid over de status bij eenrichtingsverkeer."
          },
          "security": {
            "title": "Beveiliging en privacy",
            "points": {
              "1": "Gebruik een RF-afstandsbediening of -sensor niet als enige identiteitsfactor voor gevoelige autorisatie om uit te schakelen.",
              "2": "Gebruik PIN-code, tag of andere beheerde toegangsmiddelen via de normale autorisatiepijplijn van RUBISE.",
              "3": "Publiceer nooit ruwe RF-codes, toegangsgegevens, PIN-codes of huishoudelijke signaturen in screenshots of openbare logboeken.",
              "4": "Beperk de blootstelling van compatibiliteitsgebeurtenissen en beveilig Home Assistant, MQTT, ESPHome en netwerktoegang.",
              "5": "Bewaar een geteste back-up en bekijk ongebruikelijke RF-activiteit voordat je nieuwe toewijzingen vertrouwt."
            },
            "intro": "De meeste goedkope 433 MHz-sensoren bieden geen sterke authenticatie of vertrouwelijkheid.",
            "summary": "Behandel RF als waarneembare, herhaalbare invoer en houd gevoelig bewijs uit de gewone interface."
          },
          "frequency": {
            "title": "433 MHz-compatibiliteit",
            "summary": "De frequentie alleen garandeert geen protocolcompatibiliteit.",
            "points": {
              "1": "Controleer de frequentie van het apparaat en de lokale radioregels voordat je hardware koopt.",
              "2": "Versleutelde producten, producten met rollende codes, tweerichtingsproducten of eigen producten zijn mogelijk niet te leren.",
              "3": "Het bereik hangt af van antennes, muren, storing, batterijen en de plaatsing van de ontvanger."
            },
            "intro": "Een ontvanger moet de modulatie en het protocol ondersteunen die de fysieke sensor gebruikt."
          },
          "zonesModes": {
            "title": "Zones en ingeschakelde modi",
            "points": {
              "1": "Wijs de beheerde sensor na het koppelen toe aan de beoogde zone.",
              "2": "Neem die zone in elke ingeschakelde modus bewust wel of niet mee.",
              "3": "Gebruik live activiteit en een gecontroleerde inschakeltest om het volledige pad te verifiëren."
            },
            "summary": "Eerst komt de herkenning; het huidige alarmbeleid bepaalt het gevolg.",
            "intro": "Een geldige RF-activering kan bewust worden geblokkeerd door de configuratie van zones en modi."
          },
          "architecture": {
            "title": "Hoe gegevens RUBISE bereiken",
            "intro": "RUBISE scheidt het radiotransport van herkenning en alarmautorisatie.",
            "points": {
              "1": "Een ontvanger legt een frame vast en een vertrouwde integratie stuurt een genormaliseerde waarneming door.",
              "2": "De RF Bridge groepeert herhaalde frames tot bursts en koppelt ze aan een eigen gekoppelde sensor.",
              "3": "Een herkende gebeurtenis komt in Sensorbeheer, waar het beleid voor zones en modi wordt toegepast.",
              "4": "Ruwe RF-frames mogen niet rechtstreeks alarmovergangen aanroepen of de beheerde sensorpijplijn omzeilen."
            },
            "summary": "Ontvanger naar ESPHome of integratie, daarna herkenning, Sensorbeheer en alarmlogica."
          },
          "testing": {
            "title": "Checklist voor veilig testen",
            "points": {
              "1": "Houd het alarm uitgeschakeld en controleer of de ontvanger het fysieke apparaat ziet.",
              "2": "Koppel één apparaat en controleer de naam, het type en het eigendom van de signatuur.",
              "3": "Gebruik live activiteit om elke beoogde status of bewegingsactivering te testen.",
              "4": "Controleer dat begeleidend verkeer en statusverkeer niet als trigger-geschikt is gemarkeerd.",
              "5": "Wijs de juiste zone toe en controleer of die in de beoogde inschakelmodus is opgenomen.",
              "6": "Voer een gecontroleerde inschakeltest uit met een geautoriseerde uitschakelmethode bij de hand."
            },
            "intro": "Een geslaagde radio-opname alleen is geen end-to-end alarmtest.",
            "summary": "Verifieer ontvangst, herkenning, beleid en alarmgedrag laag voor laag."
          },
          "diagnostics": {
            "title": "Diagnostiek en waarschuwingen",
            "points": {
              "1": "\"Open/dicht nog niet bekend\" en geen triggeranker wijzen op onvolledig leren.",
              "2": "Modus geblokkeerd betekent dat de herkenning slaagde maar het alarmbeleid een trigger verhinderde.",
              "3": "Onderdrukt wijst meestal op een dubbele burst of begeleidend verkeer dat niet activeert.",
              "4": "Beoordeling nodig, anomalie en codebewijs vereisen bewuste menselijke interpretatie.",
              "5": "Download diagnostiek voor support, maar behandel het bestand als gevoelige huishoudelijke metagegevens."
            },
            "summary": "Lees bewijs, onderdrukking en beleidsblokkades zonder ruwe huishoudelijke signalen bloot te geven.",
            "intro": "Diagnostiek verklaart de herkenningskwaliteit en waarom een waarneming wel of niet een activering werd."
          },
          "sensorBehavior": {
            "title": "Sensorgedrag en leren",
            "points": {
              "1": "Primaire codes identificeren het activeringsbewijs dat tijdens het bewuste koppelen is geleerd.",
              "2": "Secundaire codes kunnen batterij, sabotage, bewaking, status of onbekend begeleidend verkeer vertegenwoordigen.",
              "3": "Het leren verbetert met schone, herhaalde waarnemingen in de praktijk.",
              "4": "Reset het leren alleen als het bewijs verouderd is of een bewuste hardwarewijziging dit vereist."
            },
            "summary": "Herhaalde waarnemingen scheiden triggerbewijs van batterij-, sabotage- en bewakingsverkeer.",
            "intro": "Veel RF-sensoren zenden meerdere verwante codes uit; niet elke eigen code hoort het alarm te activeren."
          },
          "doorMapping": {
            "title": "Toewijzing van deur open en dicht",
            "summary": "De deurstatus vereist betrouwbaar richtingsbewijs.",
            "points": {
              "1": "Gebruik bewuste cycli van openen en sluiten tijdens het koppelen en vermijd het bewegen van andere RF-apparaten.",
              "2": "\"Open/dicht nog niet bekend\" betekent dat RUBISE de sensor herkent, maar niet weet welk signaal open betekent.",
              "3": "Forceer een statustoewijzing niet handmatig op basis van één waarneming.",
              "4": "Test beide overgangen in de live activiteit voordat je op de open/dicht-geschiedenis vertrouwt."
            },
            "intro": "Een gekoppeld contact kan worden herkend voordat RUBISE zeker weet welke waarneming open of dicht betekent."
          },
          "importExport": {
            "title": "Importeren, exporteren en herstel",
            "summary": "Valideer registerwijzigingen voordat je ze toepast.",
            "points": {
              "1": "Exporteer vóór belangrijk onderhoud aan het RF-register.",
              "2": "Valideer een import en bekijk veilige, dubbele en conflicterende signaturen.",
              "3": "Veilig toevoegen is de voorzichtige standaard; conflicten vervangen en volledig vervangen vereisen bewuste controle.",
              "4": "Imports vervangen geen gecontroleerde fysieke test na het herstel."
            },
            "intro": "Exports bewaren de configuratie van gekoppelde sensoren voor migratie en herstel; imports kunnen botsen met het huidige eigendom."
          },
          "binarySensors": {
            "title": "Optionele binaire sensoren van Home Assistant",
            "points": {
              "1": "Deze entiteiten weerspiegelen de beheerde RF-status en zijn optioneel.",
              "2": "Ze uitschakelen schakelt de interne RF-herkenning van RUBISE niet uit.",
              "3": "Voer de geprojecteerde entiteit niet terug in RUBISE als dubbele alarmbron."
            },
            "intro": "RUBISE kan binary_sensor-entiteiten in HA aanmaken voor geïntegreerde RF-sensoren.",
            "summary": "Bied herkende statussen aan voor dashboards en automatiseringen zonder een tweede alarmpad te maken."
          },
          "triggerAuthority": {
            "title": "Eigendom versus triggerbevoegdheid",
            "points": {
              "1": "Koppelen bewijst dat codes bij één RF-sensorrecord horen.",
              "2": "Codes die kunnen activeren, zijn een smallere subset die door activeringsbewijs wordt ondersteund.",
              "3": "Begeleidende codes die niet activeren, kunnen de diagnostiek bijwerken zonder een activering uit te zenden.",
              "4": "De ingeschakelde status van de sensor, zonedeelname, inschakelmodus, bypasses en alarmstatus blijven van toepassing."
            },
            "summary": "Een herkende code mag niet automatisch activeren.",
            "intro": "Associatie geeft geen triggerbevoegdheid. RUBISE vereist expliciet geleerd triggerbewijs en het normale alarmbeleid."
          },
          "compatibility": {
            "title": "Externe compatibiliteitsgebeurtenissen",
            "summary": "Publiceer gevalideerde geïntegreerde RF-activiteit voor automatiseringen en andere integraties.",
            "points": {
              "1": "Schakel het uitzenden alleen in als een vertrouwde automatisering of integratie het openbare gebeurteniscontract nodig heeft.",
              "2": "De gebeurtenisnamen blijven stabiel: rf_bridge_burst, rf_bridge_frame, sensor, batterij en koppelresultaten.",
              "3": "Elke uitgezonden gebeurtenis bevat markeringen van geïntegreerde herkomst en genormaliseerde velden.",
              "4": "Behandel RF-waarden en sensor-ID's als privé telemetrie van het huishouden."
            },
            "intro": "Externe compatibiliteitsgebeurtenissen zijn optionele gebeurtenissen die alleen uitvoer zijn. RUBISE behandelt extern geactiveerde rf_bridge_*-gebeurtenissen nooit als RF-invoer."
          },
          "advanced": {
            "title": "Geavanceerde modus en servicereferentie",
            "points": {
              "1": "Gebruik services voor gecontroleerde invoer, koppelen, export/import, opstartmelding en het resetten van het leren.",
              "2": "Service-aanroepen valideren de payloads nog steeds en lopen via het beheer van de RF Bridge.",
              "3": "Vermijd het handmatig bewerken van signaturen, tenzij je het fysieke gedrag hebt vastgelegd en geverifieerd."
            },
            "summary": "Gebruik low-levelhulpmiddelen alleen als de normale begeleide werkwijze niet volstaat.",
            "intro": "De geavanceerde modus toont bewijs en onderhoudsopties; hij versoepelt de alarmveiligheidsregels niet."
          },
          "anomalies": {
            "points": {
              "1": "Koppel alleen goed begrepen bewijs van sabotage, bewaking of status.",
              "2": "Verwerpen verbergt een beoordeelde anomalie; het maakt de code niet geschikt om te activeren.",
              "3": "Ontkoppel een code als later bewijs aantoont dat hij niet bij de sensor hoort.",
              "4": "Herhaal gecontroleerd testen na elke wijziging van het model."
            },
            "intro": "Anomalieën zijn waarnemingen die nog niet met vertrouwen in het geleerde model passen.",
            "summary": "Classificeer of verwerp bewijs zonder het per ongeluk te promoveren tot alarmtrigger.",
            "title": "Anomaliebeoordeling"
          }
        },
        "backToOverview": "Terug naar overzicht",
        "context": {
          "what": {
            "title": "Nieuw bij de RF Bridge?",
            "description": "Bekijk de architectuur, de eerste installatie en de veiligheidsgrenzen voordat je koppelt."
          },
          "diagnostics": {
            "title": "Maak van waarschuwingen veilige acties",
            "description": "Gebruik bewijs en anomaliebeoordeling zonder onzekere RF-codes te bevorderen."
          },
          "pairing": {
            "title": "Koppel met een bewuste testvolgorde",
            "description": "Zie sensorspecifieke koppelstappen, verwachte opnamen en de omgang met dubbele signalen."
          },
          "sensorManagement": {
            "title": "Begrijp eigendom en triggerbevoegdheid",
            "description": "Lees hoe gekoppelde records, beheerde sensoren, zones, modi en optionele HA-entiteiten van elkaar verschillen."
          },
          "importExport": {
            "title": "Maak een back-up zonder onveilige conflicten te importeren",
            "description": "Bekijk validatie, samenvoegstrategieën en wat een RF-export bevat."
          },
          "openGuide": "Bijbehorende gids openen",
          "settings": {
            "description": "Schakel vanuit deze eigen instellingenweergave RF-verwerking, compatibiliteitsgebeurtenissen, Home Assistant-entiteiten en het bewaren van koppelingen in.",
            "title": "Stel de geïntegreerde runtime in"
          }
        },
        "safetyTitle": "Beveiligingsgrens",
        "snapshot": {
          "paired": "Gekoppelde RF-sensoren",
          "binarySensors": "Binaire HA-sensoren",
          "runtime": "Geïntegreerde runtime",
          "bursts": "Opgeslagen diagnostische bursts",
          "externalEvents": "Compatibiliteit met zelfstandige gebeurtenissen",
          "compatEvents": "Uitzenden van oude gebeurtenissen"
        },
        "jumpLabel": "Naar een onderdeel van de RF Bridge-help springen",
        "snapshotTitle": "Momentopname van de huidige installatie",
        "loadFailed": "De weergave Help kon niet worden geladen.",
        "snapshotUnavailableHelp": "De gids blijft beschikbaar. Metagegevens van de runtime konden niet worden geladen en er is geen RF-gedrag gewijzigd.",
        "snapshotDescription": "Privacyveilige aantallen en schakelaars uit het huidige RF Bridge-register. Ruwe RF-codes worden hier nooit getoond.",
        "failureIsolation": "Koppelen, herkennen en alarmwerking van de RF Bridge worden niet beïnvloed. Probeer de gids opnieuw of gebruik de andere tabbladen.",
        "description": "Lees hoe 433 MHz-apparaten RUBISE bereiken, hoe je sensoren veilig koppelt, hoe je diagnostiek interpreteert en hoe je test zonder alarmbeveiligingen te verzwakken.",
        "safetySummary": "Ruwe RF-frames mogen het koppel- en herkenningsbeheer van de RF Bridge niet omzeilen. Koppelen stelt het eigendom vast; de gewone controles van Sensorbeheer, zone, modus en alarm bepalen nog steeds of een gebeurtenis kan activeren.",
        "title": "Installatie- en veiligheidsgids voor de RF Bridge",
        "loading": "RF Bridge-gids laden...",
        "snapshotUnavailable": "Live momentopname van de RF Bridge niet beschikbaar",
        "eventsOutputOnly": "Deze gebeurtenissen zijn alleen uitgaand. RUBISE reageert niet op rf_bridge_*-gebeurtenissen die door andere systemen worden verzonden.",
        "eventField": "Veld",
        "eventFieldType": "Type",
        "eventFieldRequired": "Vereist"
      },
      "errors": {
        "codeOwnedByOtherSensor": "Een van deze RF-codes hoort al bij een andere sensor, dus is niet opgeslagen. Open die sensor, of koppel opnieuw."
      }
    },
    "esphome": {
      "title": "ESPHome Manager",
      "yamlBuilder": "YAML-builder",
      "devices": "Beheerde apparaten",
      "managedDevices": "Beheerde ESPHome-apparaten",
      "discoveryResults": "Detectieresultaten",
      "relay": "Relais",
      "stateChecker": "Statuscontrole",
      "alarmPanel": "Alarmpaneel",
      "manager": {
        "intro": "Voeg ESPHome-apparaten toe die al met Home Assistant zijn verbonden, wijs hun RUBISE Home Alarm-rol toe en bekijk de rolspecifieke services die ervoor zijn gegenereerd.",
        "discoveryHint": "Detectie is opt-in. Gedetecteerde apparaten worden pas beheerd nadat je ze toevoegt.",
        "discovering": "Detecteren...",
        "discover": "ESPHome detecteren",
        "reloadBridge": "Brug herladen",
        "addManually": "Handmatig toevoegen",
        "noManagedDevices": "Nog geen beheerde ESPHome-apparaten. Gebruik detectie of voeg handmatig een apparaat toe.",
        "discoveryIntro": "ESPHome-apparaten worden gedetecteerd via de apparaat-/entiteitenregisters van Home Assistant. Het afleiden van de rol is voorzichtig; controleer of overschrijf de rol voordat je opslaat.",
        "noDiscoveryResults": "Er zijn geen ESPHome-apparaten gevonden. Je kunt nog steeds handmatig een apparaat toevoegen met het ESPHome-knooppunt-/servicevoorvoegsel.",
        "availableEntities": "Beschikbare entiteiten",
        "alreadyManaged": "Al beheerd",
        "addDevice": "Beheerd ESPHome-apparaat toevoegen",
        "editDevice": "Beheerd ESPHome-apparaat bewerken",
        "fingerprint": {
          "actions": {
            "diagnostics": "Diagnostiek",
            "refresh": "Status vernieuwen",
            "openBuilder": "Firmwarebuilder openen",
            "openStage2": "Firmware van fase 2 openen",
            "reviewUnprotected": "Onbeveiligde modus bekijken"
          },
          "permission": {
            "enabled": "Ingeschakeld",
            "disabled": "Uitgeschakeld",
            "unknown": "Niet geverifieerd"
          },
          "registration": {
            "ready": "Geregistreerd",
            "unknown": "Niet geverifieerd",
            "pending": "Registratie in behandeling"
          },
          "labels": {
            "readinessReason": "Gereedheid",
            "actionRegistration": "Vereiste acties",
            "haPermission": "Toestemming voor HA-acties",
            "lastManifest": "Laatste firmwaremanifest"
          },
          "stage": "fase {{stage}}",
          "grow": {
            "ready": "Geïnitialiseerd",
            "unknown": "Niet geverifieerd",
            "failed": "Initialisatie mislukt"
          },
          "methods": {
            "unknown": "Niet gemeld",
            "enhanced_github": "Verbeterd via GitHub",
            "native_two_flash": "Standaard met twee flashes",
            "unprotected_native": "Onbeveiligd standaard",
            "enhanced_local_copy": "Verbeterd via lokale kopie"
          },
          "notObserved": "Niet waargenomen",
          "readiness": {
            "unknown": "Gereedheid onbekend"
          },
          "refreshing": "Status van vingerafdrukken vernieuwen…",
          "statusRefreshed": "Gereedheid van vingerafdrukken vernieuwd.",
          "title": "Beveiliging en gereedheid van vingerafdrukken",
          "openingBuilder": "De gekoppelde firmwaredefinitie openen…",
          "statusRefreshFailed": "De gereedheid van vingerafdrukken kon niet worden vernieuwd.",
          "builderUnavailable": "Er is geen exacte YAML-builderdefinitie aan deze lezer gekoppeld.",
          "help": "ESPHome Manager beheert de firmware en de fysieke modulebeveiliging. Beheer van toegangsmiddelen beheert de koppelingen met gebruikers en de registratie."
        },
        "modern": {
          "notLinked": "Niet gekoppeld",
          "relayTransport": {
            "healthy": "In orde",
            "disconnected": "Verbinding verbroken",
            "unknown": "Geen test waargenomen",
            "transport_unconfirmed": "Transport onbevestigd",
            "application_error": "Route naar Home Alarm niet beschikbaar"
          },
          "groups": {
            "credential_reader": "Lezers voor toegangsmiddelen",
            "relay": "Relais",
            "alarm_panel": "Alarmpanelen",
            "other": "Andere apparaten",
            "state_checker": "Statuscontroles"
          },
          "availability": {
            "online": "Online",
            "unavailable": "Niet beschikbaar",
            "waiting": "Wacht"
          },
          "actions": {
            "details": "Details",
            "copy": "Kopiëren",
            "testReader": "Lezer testen",
            "more": "Meer acties",
            "toggle": "{{name}} in- of uitschakelen"
          },
          "sections": {
            "removed": "Verwijderde apparaten",
            "suppressed": "Onderdrukte detecties"
          },
          "discovery": {
            "reachable": "Bereikbaar",
            "unknownRole": "Rol onbekend",
            "prefixConflict": "Voorvoegselconflict",
            "noLiveEntities": "Geen live entiteiten",
            "addressConflict": "HA-adresconflict",
            "resolveFirst": "Eerst in HA oplossen",
            "cleanupCandidate": "Kandidaat voor HA-opruiming",
            "identityChanged": "Knooppuntidentiteit gewijzigd",
            "conflictHelp": "RUBISE koppelt het niet automatisch opnieuw. Los eerst de conflicterende ESPHome-vermelding in Home Assistant op."
          },
          "drawer": {
            "overview": "Overzicht",
            "diagnostics": "Diagnostiek",
            "entities": "Entiteiten",
            "services": "Services",
            "navigation": "Apparaatdetails"
          },
          "labels": {
            "role": "Rol",
            "state": "Status",
            "origin": "Herkomst",
            "availability": "Beschikbaarheid",
            "entities": "Entiteiten",
            "services": "Services",
            "node": "ESPHome-knooppunt",
            "lastEvent": "Laatste gebeurtenis",
            "lastProbe": "Laatste test",
            "haDevice": "Home Assistant-apparaat",
            "capabilities": "Mogelijkheden",
            "profile": "Rolprofiel",
            "probeResult": "Testresultaat",
            "readerChannel": "Lezerkanaal",
            "relayTransport": "Relaistransport",
            "credentialClass": "Klasse van toegangsmiddel",
            "inputs": "Invoer van toegangsmiddelen",
            "lastActivity": "Laatste veilige activiteit",
            "lastProbeSuccess": "Laatste geslaagde test",
            "bootAnnouncement": "Opstartmelding",
            "transport": "Native API-transport",
            "synchronization": "Statussynchronisatie",
            "pendingReboot": "Reden van openstaande herstart",
            "recoveryLevel": "Herstelniveau (backoff)"
          },
          "manual": "Handmatig",
          "deviceCountOne": "1 apparaat",
          "deviceCount": "{{count}} apparaten",
          "deviceCount_one": "{{count}} apparaat",
          "unknownNode": "Onbekend knooppunt",
          "outgoingServices": "Home Assistant naar ESPHome",
          "navigation": "Weergaven van ESPHome Manager",
          "incomingServices": "ESPHome naar Home Alarm",
          "health": {
            "online": "Verbonden met Home Assistant.",
            "fingerprintReady": "De vingerafdruklezer is gereed.",
            "disabled": "Het apparaat is uitgeschakeld in RUBISE.",
            "waiting": "Wacht op de status van een gekoppelde entiteit.",
            "fingerprintAction": "De beveiliging van vingerafdrukken heeft aandacht nodig.",
            "firmwareAction": "De firmware voor vingerafdrukken heeft aandacht nodig.",
            "unavailable": "Er is momenteel geen gekoppelde entiteit beschikbaar."
          },
          "subtitle": "{{count}} beheerde apparaten",
          "subtitle_one": "{{count}} beheerd apparaat",
          "copied": "Naar het klembord gekopieerd.",
          "sectionHelp": {
            "removed": "Uitgesloten van detectie.",
            "discovered": "Kandidaten gevonden in Home Assistant.",
            "suppressed": "Automatisch opnieuw detecteren is geblokkeerd."
          },
          "entitySummary": "{{count}} gekoppelde Home Assistant-entiteiten",
          "entitySummary_one": "{{count}} gekoppelde Home Assistant-entiteit",
          "notObserved": "Sinds herstart niet waargenomen",
          "noEntities": "Er zijn geen Home Assistant-entiteiten gekoppeld.",
          "serviceCount": "{{incoming}} inkomend · {{outgoing}} uitgaand",
          "copyFailed": "Kon niet naar het klembord kopiëren.",
          "noOutgoingServices": "Geen uitgaande services voor deze rol.",
          "noIncomingServices": "Geen inkomende services voor deze rol.",
          "noFingerprint": "Deze lezer meldt geen vingerafdrukmogelijkheid.",
          "noReaderDiagnostics": "Er is geen lezerspecifieke diagnostiek beschikbaar voor deze apparaatrol.",
          "bootAnnouncement": {
            "pending": "In afwachting",
            "received": "Ontvangen"
          },
          "synchronization": {
            "pending": "In afwachting",
            "ready": "Gereed",
            "unavailable": "Niet beschikbaar",
            "unknown": "Niet waargenomen"
          },
          "transportHealthySyncUnavailable": "Transport in orde, statussynchronisatie niet beschikbaar.",
          "form": {
            "role": "Rol",
            "chooseRole": "Rol kiezen",
            "deviceLabel": "Apparaatlabel",
            "haDeviceId": "HA-apparaat-ID",
            "noBuilderLink": "Geen builderkoppeling",
            "bridgeBehavior": "Gedrag van de brug",
            "credentialReader": "Lezer voor toegangsmiddelen",
            "entityIds": "Gekoppelde entiteits-ID's",
            "suggestedRole": "Voorgestelde rol: {{role}}.",
            "node": "ESPHome-knooppunt / servicevoorvoegsel",
            "builderModule": "Gekoppelde YAML-buildermodule",
            "deviceLabelHelp": "Vriendelijke naam die alleen in Home Alarm wordt getoond.",
            "roleRequired": "Kies een rol voor het beheerde apparaat voordat je opslaat.",
            "nodeHelp": "Wordt gebruikt om servicenamen op te bouwen, zoals node_alarm_state_update.",
            "roleHelp": "Bepaalt het gegenereerde profiel van inkomende en uitgaande services.",
            "haDeviceIdHelp": "Optionele register-ID van het apparaat. De detectie vult dit automatisch in wanneer beschikbaar.",
            "entityIdsHelp": "Optionele kommagescheiden entiteiten die worden gebruikt voor context en toekomstige afleiding van mogelijkheden.",
            "builderModuleHelp": "Alleen een optionele relatie. Builder-YAML en live apparaatbeheer blijven onafhankelijk.",
            "bridgeBehaviorHelp": "Inkomende ESPHome-services voor in- en uitschakelen gebruiken het normale alarmpad van Home Assistant met de opgegeven code of PIN-code. Ze omzeilen PIN- of vergrendelingscontroles nooit."
          },
          "purge": {
            "title": "{{name}} definitief verwijderen",
            "resetSecurity": "Modulebeveiliging resetten",
            "keepSecurityHelp": "Zonder deze reset blijft de module vergrendeld. RUBISE bewaart het wachtwoord, zodat de module opnieuw kan worden toegevoegd.",
            "deleteSlot": "Eén templateslot verwijderen",
            "deleteAll": "Alle vingerafdruktemplates verwijderen",
            "warning": "Verwijder deze ESPHome-configuratie definitief. Vingerafdrukgegevens van deze incarnatie worden onmiddellijk ingetrokken. Hardware-opruiming wordt nu uitgevoerd als dat kan en blijft in behandeling voor het exacte buiten gebruik gestelde apparaat als het offline is."
          },
          "confirm": {
            "restore": "{{name}} herstellen?",
            "rediscovery": "Opnieuw detecteren van {{name}} toestaan?",
            "remove": "{{name}} uit ESPHome Manager verwijderen? De RUBISE-services en afgeleide toegangsbevoegdheid worden ingetrokken, maar de geschiedenis blijft bewaard en het apparaat kan uitgeschakeld worden hersteld."
          },
          "feedback": {
            "reloaded": "ESPHome-brug herladen.",
            "purged": "Beheerd ESPHome-apparaat definitief verwijderd.",
            "enabled": "Apparaat ingeschakeld en brug herladen.",
            "disabled": "Apparaat uitgeschakeld en brug herladen.",
            "rediscoveryAllowed": "Automatisch opnieuw detecteren is weer toegestaan.",
            "saved": "Beheerd ESPHome-apparaat opgeslagen en brug herladen.",
            "discoveryFound": "De detectie vond {{count}} kandidaat-ESPHome-apparaten.",
            "discoveryFound_one": "De detectie vond {{count}} kandidaat-ESPHome-apparaat.",
            "excluded": "Beheerd ESPHome-apparaat uitgesloten en brug herladen.",
            "restored": "Beheerd ESPHome-apparaat uitgeschakeld hersteld.",
            "operationFailed": "De bewerking van ESPHome Manager is niet voltooid. Vernieuw de apparaatstatus voordat je het opnieuw probeert.",
            "partialFailure": "De configuratie is opgeslagen, maar een vervolgactie is nog in behandeling of mislukt. Bekijk de apparaatstatus en probeer opnieuw."
          }
        },
        "relay": {
          "labels": {
            "actionPermission": "Toestemming voor HA-acties",
            "expectedFirmware": "Verwachte firmware",
            "observedFirmware": "Waargenomen firmware",
            "connection": "Vastgestelde verbinding",
            "connectionEvidence": "Bewijs van de verbinding",
            "lastIngressResult": "Resultaat van de laatste invoer",
            "actionRegistered": "RF-actie geregistreerd",
            "lastIngress": "Laatste geaccepteerde RF-invoer",
            "ingressCounts": "Invoer ontvangen / geaccepteerd / geweigerd"
          },
          "actions": {
            "regenerateV3": "Nieuwe firmware genereren",
            "openBuilder": "Relaisfirmwarebuilder openen"
          },
          "health": {
            "applicationError": "De round trip van de Native API werkt, maar de geïntegreerde RF-route is niet beschikbaar.",
            "firmwareUpdateRequired": "De firmware van dit apparaat is te oud voor deze versie van RUBISE, dus niets van wat het verstuurt komt aan."
          }
        }
      },
      "help": {
        "title": "Help",
        "sensitive": "Gevoelig",
        "roles": {
          "alarm_panel": {
            "title": "Alarmpaneel",
            "description": "Een codepaneel-/displayapparaat dat live status- en beleidsupdates ontvangt en via de normale beveiligingspijplijn van RUBISE verzoeken om in te schakelen, uit te schakelen, toegangsmiddelen, koppelen en noodgevallen doet."
          },
          "title": "Beheerde rollen",
          "relay": {
            "title": "RF-ontvangerbrug",
            "description": "Ontvangt ruwe of genormaliseerde RF-sensoractiviteit en stuurt die door naar RUBISE. Deze rol is geen algemene fysieke sirene-, flits- of uitvoerrelaisbesturing."
          },
          "state_checker": {
            "description": "Een display of LED-statusapparaat dat updates over alarmstatus, activering, sensoren, koppelen en SOS ontvangt. Home Assistant blijft bepalend.",
            "title": "Statuscontrole"
          }
        },
        "copyExample": "Voorbeeld kopiëren",
        "builder": {
          "title": "YAML-builder",
          "description": "De YAML-builder maakt een ondersteunde startconfiguratie en servicecontract voor een geselecteerd bord, display en RUBISE-rol.",
          "limit": "Het is niet het ESPHome Dashboard, de compiler of de flasher. Valideer de gegenereerde YAML in je ESPHome-installatie, houd geheimen in de ESPHome-secrets, compileer hem en test de echte hardware voordat je erop vertrouwt.",
          "supportedRoles": "Ondersteunde rollen",
          "supportedBoards": "Ondersteunde bordpresets",
          "generatorVersion": "Versie van het generatorcontract",
          "guideline": "Zie gegenereerde YAML als een werkend voorbeeld, niet als het enige ondersteunde ontwerp. De waarde van ESPHome Manager zijn de protocollen: rolgebaseerde services via de native API, detectie op servicesignatuur, synchronisatie van status en beleid, verbindingscontroles en de opdrachtbeveiliging van RUBISE. Aangepaste of zelfgeschreven YAML die dezelfde services implementeert, wordt op dezelfde manier ondersteund."
        },
        "copySuccess": "Voorbeeld gekopieerd.",
        "manager": {
          "title": "Beheerde apparaten",
          "description": "Beheerde apparaten koppelt een ESPHome-knooppunt dat al in Home Assistant is geregistreerd aan een RUBISE-rol. De rol bepaalt welke knooppuntspecifieke services RUBISE registreert en aanroept.",
          "discovery": "De detectie stelt alleen kandidaten voor. Controleer het knooppuntvoorvoegsel en de rol voordat je een apparaat toevoegt; het afleiden van de rol is bewust voorzichtig. Laad de brug opnieuw na het wijzigen van eigen YAML-services."
        },
        "troubleshooting": {
          "title": "Problemen oplossen",
          "item2": "Geen statusupdates: stuur status_ping, controleer of het apparaat is ingeschakeld en online is, en bekijk daarna de ESPHome- en Home Assistant-logboeken.",
          "item3": "Opdracht geweigerd: lees command_result; controleer alarmstatus, modusbeschikbaarheid, PIN-beleid, rechten en vergrendeling.",
          "item1": "Ontbrekende services: controleer het knooppuntvoorvoegsel, de rol, de gegenereerde API-services, het herladen van de brug en de toestemming voor Home Assistant-acties.",
          "item4": "RF-activiteit genegeerd: controleer de rol van RF-ontvanger en stuur geldige ruwe frames of een volledige genormaliseerde sensorgebeurtenis.",
          "item7": "Een Help-voorbeeld is verouderd: gebruik de exacte runtime-servicelijst die hier staat en meld de schemaversie met veilige diagnostiek.",
          "item6": "Gegenereerde YAML valideert niet meer: vergelijk de wijzigingen in de ESPHome-release en genereer opnieuw, voer daarna ESPHome-validatie en compilatie opnieuw uit.",
          "item5": "Display of codepaneel gedraagt zich verkeerd: vergelijk het gegenereerde bord, display, de rotatie, afmetingen, pinnen en instellingen van de aanraak-/toetsenmatrix met de echte hardware."
        },
        "availableRoles": "Beschikbaar voor rollen",
        "limitations": {
          "title": "Huidige beperkingen",
          "item1": "ESPHome Manager compileert, flasht, werkt niet bij en herstelt geen ESPHome-firmware.",
          "item3": "De rol van RF-ontvanger biedt geen algemeen contract voor een fysiek alarmuitvoerrelais.",
          "item2": "Het ontdekken van rollen en het afleiden van hardware zijn suggesties, geen bewijs van bedrading of mogelijkheden.",
          "item4": "Eigen YAML en componenten van derden blijven de verantwoordelijkheid van de beheerder en kunnen veranderen tussen ESPHome-releases.",
          "item5": "Dat een service een verzoek accepteert, bevestigt dat RUBISE het heeft verwerkt; het bewijst niet dat een fysiek display, zoemer, lezer of relais correct heeft gehandeld.",
          "item6": "fingerprint_delete_all kan door gegenereerde YAML voor Alarmpaneel worden gedeclareerd als lokale compatibiliteitshaak, maar RUBISE roept het momenteel niet aan via het beheerde runtimecontract."
        },
        "testing": {
          "title": "Veilige testwerkwijze",
          "step1": "Houd een werkend herstelpad bij de hand en maak een back-up van de uitgerolde YAML.",
          "step4": "Gebruik status_ping en bekijk de teruggegeven status voordat je de bediening test.",
          "step2": "Valideer en compileer vóór het flashen; waarschuwingen zijn geen hardwarebewijs.",
          "step3": "Controleer wifi, native API, versleuteling, OTA en tijdsynchronisatie.",
          "step5": "Test één geautoriseerde actie tegelijk terwijl het alarm is uitgeschakeld en er geen incident actief is.",
          "step6": "Controleer command_result, Geschiedenis, het gedrag van PIN-vergrendeling, het gedrag bij opnieuw verbinden en de fysieke ingangen op het echte apparaat."
        },
        "filterRole": "Services filteren op rol",
        "setup": {
          "title": "Volledige installatiehandleiding",
          "step1": "Installeer ESPHome en voeg de ESPHome-integratie toe aan Home Assistant.",
          "step4": "Valideer en compileer de YAML in je ESPHome-installatie voordat je het apparaat flasht.",
          "step2": "Maak een YAML-buildermodule, kies de rol en ondersteunde hardware en genereer daarna de YAML.",
          "step3": "Controleer substituties, pinnen, displaybedrading, API-versleuteling, OTA-authenticatie en wifigeheimen.",
          "step7": "Laad de ESPHome-brug opnieuw en controleer of de verwachte knooppuntspecifieke services bestaan in de Ontwikkelaarstools van Home Assistant.",
          "step5": "Voeg het apparaat toe aan Home Assistant en schakel Sta het apparaat toe om Home Assistant-acties uit te voeren in wanneer het RUBISE-services aanroept.",
          "step6": "Open Beheerde apparaten, detecteer of voeg het knooppunt toe, controleer het servicevoorvoegsel en wijs de bijpassende rol toe.",
          "step8": "Test eerst de statussynchronisatie en test daarna opdrachten met het alarm uitgeschakeld en een normaal geautoriseerd toegangsmiddel."
        },
        "serviceReference": {
          "title": "Volledige servicereferentie",
          "description": "Services zijn gekoppeld aan het ESPHome-knooppunt. Vervang <NODE> door het ingestelde servicevoorvoegsel. Services van apparaat naar RUBISE worden door RUBISE geregistreerd; services van RUBISE naar apparaat moeten in de YAML van het apparaat worden gedeclareerd."
        },
        "filterDirection": "Services filteren op richting",
        "pinPolicies": "PIN-beleid voor externe platforms",
        "copyError": "Het voorbeeld kon niet worden gekopieerd.",
        "custom": {
          "title": "Gegenereerde of eigen YAML wijzigen",
          "warning": "Genereer opnieuw in een apart bestand en vergelijk de wijzigingen voordat je uitgerolde YAML vervangt. Valideer en compileer opnieuw na elke wijziging van ESPHome-versie, bord, framework, pin, component of serviceschema.",
          "description": "Je wordt aangemoedigd gegenereerde YAML aan te passen, of je eigen te schrijven, voor andere borden, displays, codepanelen, indelingen of extra sensoren. Houd het knooppuntvoorvoegsel, de servicesleutels, veldnamen en veldtypen in lijn met deze runtimereferentie: daar vertrouwt RUBISE op. Behoud of implementeer de gegenereerde logica voor herstel en vingerafdrukbeveiliging opnieuw wanneer je die herschrijft."
        },
        "noFields": "Deze service heeft geen payloadvelden.",
        "sync": {
          "title": "Synchronisatie van status, beleid en resultaat",
          "authority": "Verzoeken om in te schakelen en uit te schakelen volgen het normale opdrachtpad van RUBISE. PIN-rechten, vergrendeling, modusbeschikbaarheid, regels voor de geactiveerde status en de algemene bewaking van de inschakelstatus worden afgedwongen voordat het apparaat een opdrachtresultaat ontvangt.",
          "description": "Een statusping van het apparaat vraagt RUBISE de huidige alarmstatus terug te geven en, voor alarmpanelen, het huidige opdracht-/PIN-beleid. Updates voor Statuscontrole en Alarmpaneel dragen backendmomentopnamen in plaats van een tweede alarmstatusmachine te maken."
        },
        "contract": {
          "device_policy_sync": "Stuurt de huidige PIN-vereisten en het beleid voor externe platforms naar een Alarmpaneel.",
          "state_sync": "Vraagt een live momentopname van de backendstatus op; Alarmpanelen ontvangen ook synchronisatie van het opdrachtbeleid.",
          "intent_pipeline": "Stuurt codepaneel-, toegangsmiddel-, koppel-, SOS- of dwangintenties naar de bijbehorende werkstroom van RUBISE.",
          "sensor_pipeline": "Stuurt geldige ruwe RF-frames of genormaliseerde sensoractiviteit door de juiste sensorpijplijn van RUBISE.",
          "device_feedback": "Geeft het opdrachtresultaat van de backend terug, zodat het apparaat geaccepteerde, geweigerde, vergrendelde of foutmeldingen kan tonen.",
          "event_or_state_update": "Stuurt een gebeurtenis of statusmomentopname van de backend naar het apparaat. Een mislukte verzending verandert de alarmstatus niet.",
          "pairing_event": "Publiceert een koppelsignaal voor de ingestelde koppelwerkstroom van RUBISE; het maakt niet rechtstreeks een alarmsensor aan.",
          "command_result": "Voert de normale alarmopdrachtpijplijn van RUBISE uit en geeft, indien ondersteund, een gestructureerd opdrachtresultaat terug aan het beheerde apparaat dat de opdracht gaf."
        },
        "unavailable": "ESPHome Help is tijdelijk niet beschikbaar. Beheerde apparaten en YAML-builder blijven beschikbaar.",
        "nativeApiNotice": "RUBISE ESPHome-modules gebruiken de native ESPHome-API van Home Assistant. MQTT is niet nodig voor deze beheerde servicecontracten.",
        "description": "Stel ESPHome-apparaten in voor RUBISE, begrijp elke beheerde rol en gebruik de volledige servicereferentie van de native API.",
        "acceptedValues": "Geaccepteerde waarden",
        "openBuilder": "YAML-builder openen",
        "required": "Vereist",
        "optional": "Optioneel",
        "direction": {
          "deviceToRubise": "Apparaat naar RUBISE",
          "rubiseToDevice": "RUBISE naar apparaat"
        }
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clockHelp": "Vereiste SPI-clock van de RC522.",
          "mosiHelp": "Uitvoer van de controller naar de lezer.",
          "misoHelp": "Uitvoer van de lezer naar de controller.",
          "resetHelp": "Optioneel. IRQ blijft normaal losgekoppeld.",
          "csHelp": "De pin van de RC522 met het label SDA is SPI-chip select, niet I²C-SDA.",
          "clock": "Clock / SCK",
          "cs": "Chip select / SDA",
          "reset": "Reset / RST"
        },
        "spi": {
          "title": "SPI-bus van de RC522",
          "useBoardDefaults": "Aanbevolen SPI-pinnen voor dit bord gebruiken",
          "custom": "Eigen SPI-modus: Clock, MOSI en MISO moeten alle drie worden geselecteerd.",
          "resolved": "Bepaald uit het geselecteerde bord: Clock {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "Dit eigen bord heeft geen bekende SPI-standaardwaarden. Schakel de bordstandaarden uit en kies alle drie de SPI-pinnen."
        },
        "enable": "RC522 RFID/NFC-lezer inschakelen",
        "powerWarning": "Voed de RC522 alleen met 3,3 V. Aansluiten op 5 V kan de lezer beschadigen.",
        "description": "De RC522 heeft een volledige SPI-bus nodig. Clock, MOSI en MISO komen standaard uit het geselecteerde bordprofiel."
      },
      "gpioPlanner": {
        "planning": "Plannen…",
        "auto": "Automatisch gekozen",
        "removeButton": "Knop verwijderen",
        "displayEnable": "Display inschakelen",
        "moveUp": "Knop omhoog verplaatsen",
        "hold3": "3–5 seconden vasthouden",
        "moveDown": "Knop omlaag verplaatsen",
        "risky": "Riskante pinnen: {details}.",
        "custom": "Eigen toewijzing",
        "hold5": "5–10 seconden vasthouden",
        "ledEnable": "Status-LED's inschakelen",
        "addButton": "Fysieke knop toevoegen",
        "press": "Indrukken (korter dan 3 seconden)",
        "hold10": "10 seconden of langer vasthouden",
        "shared": "{source}; gedeelde buslijn {bus}.",
        "unverified": "Niet-geverifieerde bordpinnen: {details}.",
        "applied": "Er is een GPIO-plan zonder conflicten toegepast.",
        "extendedTitle": "Ik gebruik een bord met extra GPIO's",
        "resolve": "Conflicten oplossen / aanbevelingen opnieuw toepassen",
        "displayHelp": "Schakel dit uit voor panelen met alleen knoppen, alleen toegangsmiddelen of zonder display.",
        "ledHelp": "Schakel dit uit wanneer het paneel geen aparte of RGB-statusindicator heeft.",
        "insufficient": "De geselecteerde modules hebben meer GPIO's nodig; bekijk de gemelde toewijzingen.",
        "buttonLimit": "Maximaal acht knoppen. Elke voltooide druk met vasthouden voert bij het loslaten precies één duuractie uit.",
        "capacity": "Er blijft geen veilige GPIO over voor {roles}. Schakel een module uit, verklein het codepaneel of stel hieronder een groter bord in.",
        "extendedHelp": "Staat handmatige invoer van GPIO0–GPIO99 toe buiten het geselecteerde klassieke ESP32-profiel. Het staat geen dubbele bedrading buiten een bus toe en geen bekende elektrisch ongeldige toewijzingen."
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "Gekopieerd",
          "copyYaml": "YAML kopiëren",
          "copyKey": "Sleutel kopiëren",
          "download": "Downloaden",
          "title": "Gegenereerde YAML",
          "downloadStageOne": "Fase 1 downloaden",
          "downloadStageTwo": "Fase 2 downloaden",
          "copyStageOne": "YAML van fase 1 kopiëren",
          "copyStageTwo": "YAML van fase 2 kopiëren",
          "stageOneTitle": "Fase 1: het modulewachtwoord vervangen",
          "savedApiKey": "Opgeslagen API-versleutelingssleutel voor deze YAML",
          "stageTwoTitle": "Fase 2: opnieuw verbinden met het nieuwe wachtwoord",
          "stageTwoLocked": "Bevestig dat fase 1 is voltooid om fase 2 te tonen en in te schakelen.",
          "stageOneAck": "Ik heb fase 1 succesvol geflasht en het gegenereerde wachtwoord bewaard.",
          "savedApiKeyHelp": "Deze sleutel wordt bij deze buildermodule opgeslagen en hergebruikt wanneer deze YAML opnieuw wordt gegenereerd.",
          "stageTwoHelp": "Flash dit bestand als tweede. Het gebruikt hetzelfde gegenereerde wachtwoord en probeert geen nieuwe wachtwoordwissel.",
          "stageOneHelp": "Flash dit bestand eerst. Het maakt verbinding met het huidige of fabriekswachtwoord en schrijft het nieuwe gegenereerde wachtwoord."
        },
        "localTo": "naar",
        "consider": "Overweeg:",
        "meta": {
          "noManualFiles": "Geen handmatige bestanden",
          "oneFlash": "1 firmware-flash",
          "passwordBinding": "Wachtwoordbinding",
          "twoFlashes": "2 firmware-flashes",
          "stockEsphome": "Standaard ESPHome-component",
          "manualCopy": "Handmatige componentkopie",
          "offlineCompile": "Offline na lokale kopie",
          "noModuleIdentity": "Geen controle van de module-identiteit",
          "firstCompileInternet": "Internet voor de eerste compilatie",
          "enhanced": "Wachtwoord- en adresbinding"
        },
        "default": "Aanbevolen standaard",
        "title": "Beveiliging van de vingerafdrukmodule",
        "methods": {
          "native": {
            "title": "Standaard ESPHome-beveiliging met twee flashes",
            "risk": "Beide flashes zijn vereist. Als je het gegenereerde wachtwoord kwijtraakt of fase 2 overslaat, kan de module ontoegankelijk worden.",
            "body": "Gebruikt standaard ESPHome. Fase 1 wijzigt het modulewachtwoord; fase 2 maakt opnieuw verbinding met datzelfde wachtwoord en verwijdert de instructie voor het wijzigen van het wachtwoord."
          },
          "unprotected": {
            "title": "Onbeveiligde standaard compatibiliteitsmodus",
            "body": "Gebruikt de standaard slotgebaseerde werking van vingerafdrukken met één flash en zonder externe component.",
            "risk": "Een geslaagde communicatie identificeert de oorspronkelijke fysieke module niet. Een compatibele vervanging met overeenkomende geregistreerde slots kan worden geaccepteerd."
          },
          "github": {
            "title": "Verbeterde beveiliging via vastgezette GitHub-release",
            "risk": "De eerste compilatie heeft toegang tot GitHub nodig. De release is vastgezet en verandert alleen als je bewust een nieuwere versie kiest.",
            "body": "Plak één YAML en flash één keer. ESPHome downloadt de zelfstandige vingerafdrukcomponent van RUBISE uit een onveranderlijke release. Na de verbinding richt RUBISE een willekeurig modulewachtwoord en -adres in en verifieert die."
          },
          "local": {
            "title": "Verbeterde beveiliging via een lokale componentkopie",
            "risk": "Je moet de lokale kopie compleet houden en handmatig bijwerken wanneer je een nieuwer componentprotocol kiest.",
            "body": "Gebruikt dezelfde verbeterde component zonder online compilatie-afhankelijkheid nadat je de vijf componentbestanden handmatig naar de componentenmap van ESPHome hebt gekopieerd."
          }
        },
        "localFiles": "De bestemming moet precies bevatten:",
        "localIntro": "Kopieer de release met alleen de component, of kopieer",
        "nativeWarning": "Voltooi fase 1 vóór fase 2. Beide gegenereerde bestanden delen één wachtwoord. Bewaar het veilig; RUBISE toont het nooit in diagnostiek."
      },
      "builder": {
        "addModule": "Module/apparaat toevoegen",
        "addModuleHeading": "ESPHome-module toevoegen",
        "cancel": "Annuleren",
        "close": "Sluiten",
        "configureRc522": "RC522 configureren",
        "copied": "Gekopieerd!",
        "copySecrets": "secrets.yaml kopiëren",
        "currentGenerator": "Huidige generator",
        "definitionValid": "Definitie geldig",
        "definitionValidWarnings": "Definitie geldig met waarschuwingen",
        "delete": "Verwijderen",
        "deleteConfirm": "{{name}} verwijderen?",
        "downloadSecrets": "secrets.yaml downloaden",
        "duplicate": "Dupliceren",
        "edit": "Bewerken",
        "editModule": "ESPHome-module bewerken",
        "empty": "Nog geen hardwaremodules. Voeg een module Relais, Statuscontrole, Alarmpaneel of Lezer voor toegangsmiddelen toe om de eerste ESPHome-YAML te genereren.",
        "expandedHint": "Uitgebreide weergave van het huidige voorbeeld van de bedrading.",
        "generate": "Genereren",
        "generatedSecrets": "Gegenereerde secrets.yaml",
        "generatedSecretsHelp": "Dit bestand bevat de leesbare waarden voor de geheimnamen waarnaar de hoofd-YAML verwijst. Plaats deze items in de secrets.yaml van ESPHome, of voeg ze samen met een bestaand bestand.",
        "intro": "Bouw hardware-YAML voor Home Alarm uit opgeslagen moduledefinities. Het genereren voor Relais, Statuscontrole, Alarmpaneel en Lezer voor toegangsmiddelen deelt deze builderflow.",
        "moduleDeleted": "Module verwijderd.",
        "moduleLabel": "Modulelabel",
        "moduleLabelHelp": "Opgeslagen buildernaam die in dit paneel wordt getoond; het levert ook de standaardwaarden voor vriendelijke naam, slug en geheimnamen.",
        "moduleType": "Moduletype",
        "moduleTypeHelp": "Kies de hardwarerol. Relais, Statuscontrole, Alarmpaneel en Lezer voor toegangsmiddelen gebruiken dezelfde builderflow, maar tonen alleen de bijbehorende opties.",
        "needsConfiguration": "Configuratie nodig",
        "noYamlUntilValid": "Er wordt geen YAML getoond totdat de validatie slaagt. ESPHome-compilatie gebeurt nog steeds buiten Home Assistant.",
        "notValidated": "Niet gevalideerd",
        "save": "Opslaan",
        "saving": "Opslaan…",
        "scaffold": "Skelet",
        "scaffoldOnly": "YAML-generatie is voor dit type in v1 alleen een skelet.",
        "toolbarHint": "Deze builder valideert de configuratie en de gegenereerde structuur, maar compileert ESPHome niet binnen Home Assistant.",
        "validate": "Valideren",
        "validationBlocked": "Validatie van de definitie blokkeerde het genereren.",
        "validationPassed": "Validatie van de definitie geslaagd. Validatie en compilatie met de ESPHome-CLI zijn aparte controles.",
        "validationWarnings": "Validatie van de definitie geslaagd met waarschuwingen. Validatie en compilatie met de ESPHome-CLI zijn aparte controles.",
        "wiringPreview": "Voorbeeld van de bedrading",
        "zoomTip": "Tip: browserzoom of knijpzoom werkt hier goed om krappe routeringsdetails te bekijken.",
        "guidelineTitle": "Gegenereerde YAML is een startpunt",
        "guidelineNotice": "Het werkt zoals gegenereerd, maar zie het als richtlijn en pas het aan je eigen hardware en behoeften aan. De echte waarde zit in de protocollen van ESPHome Manager: die vindt elk ESPHome-apparaat dat het knooppuntvoorvoegsel en de servicenamen en velden van zijn rol behoudt, houdt het synchroon met het alarm, controleert de verbinding en laat de opdrachten via de normale beveiligingscontroles van RUBISE lopen. Help vermeldt elke service."
      },
      "ui": {
        "actionButtons": "Actieknoppen",
        "activeBuzzer": "Actieve zoemer",
        "activeBuzzerSounder": "Actieve zoemer / piëzo-signaalgever",
        "advanced": "Geavanceerd",
        "advancedPathBoardsNotListed": "Geavanceerd pad voor boards die hierboven niet staan. Voer de exacte ESPHome-board-id in.",
        "alarmPanelWiringGuide": "Bedradingsgids voor het alarmpaneel",
        "alarmPanelWiringPreview": "Bedradingsvoorbeeld voor het alarmpaneel",
        "allListedLevelsEmittedExactly": "Alle genoemde niveaus worden precies zo uitgevoerd als geselecteerd. NONE zet de firmwarelogs uit; DEBUG, VERBOSE en VERY_VERBOSE zetten ook de seriële UART-logging op 115200 baud aan.",
        "allowedControlledBenchSetupBut": "Toegestaan voor een gecontroleerde proefopstelling, maar sterk afgeraden, omdat iedereen in de buurt verbinding kan maken met het nood-toegangspunt zolang het actief is.",
        "allowedControlledBenchSetupBut2": "Toegestaan voor een gecontroleerde proefopstelling, maar sterk afgeraden.",
        "alwaysRequirePinLocally": "Altijd lokaal een pincode vereisen",
        "anyInputCapableGpioChoose": "Elke GPIO die invoer aankan, naar keuze. Verbind deze ESP32-pin met het TX-contact van de vingerafdrukmodule.",
        "anyOutputCapableGpioChoose": "Elke GPIO die uitvoer aankan, naar keuze. Verbind deze ESP32-pin met het RX-contact van de vingerafdrukmodule.",
        "apiEncryptionKeyCopied": "API-versleutelingssleutel gekopieerd.",
        "apiEncryptionKeyGeneratedSave": "API-versleutelingssleutel gegenereerd. Sla de module op om hem in deze YAML te bewaren.",
        "apiEncryptionKeyValue": "Waarde van de API-versleutelingssleutel",
        "apiSecretName": "Naam van het API-geheim",
        "arduinoDefaultAlarmPanelCredential": "Arduino is de standaard voor builds van alarmpaneel, toegangslezer en statuscontrole, maar je kunt het wijzigen als je een ander framework wilt proberen.",
        "armingRepeatInterval": "Herhaalinterval tijdens het inschakelen",
        "assignManagedSensor": "een beheerde sensor toewijzen",
        "backendStillValidatesEveryCommand": "De backend valideert elke opdracht nog steeds; deze optie bepaalt alleen wanneer het fysieke paneel lokaal om bevestiging vraagt.",
        "backlightGpio": "GPIO voor achtergrondverlichting",
        "base64Hint": "ESPHome verwacht een base64-waarde die uit 32 willekeurige bytes is gegenereerd.",
        "beepDuringArmingCountdown": "Piep tijdens het aftellen voor inschakelen",
        "beepDuringTrigger": "Piep bij activering",
        "beepSensorEvents": "Piep bij sensorgebeurtenissen",
        "beepStateChanges": "Piep bij statuswijzigingen",
        "bindEachLed": "Wijs elke led-uitgang toe aan een beheerde RUBISE-sensor. Dit vervangt de oude vaste naamgeving {{first}}, {{second}} enzovoort.",
        "blueLed": "Blauwe led",
        "boardIdHint": "Kies de ESPHome-board-id los van het framework. Het relais gebruikt standaard ESP-IDF; alarmpaneel, toegangslezer en statuscontrole gebruiken Arduino.",
        "boardPreset": "Board-voorinstelling",
        "boardSpiDefaults": "Standaard SPI-waarden van het board gebruiken",
        "builderGeneratesEsphomeMatrixKeypad": "De generator maakt ESPHome's matrix_keypad plus key_collector. Als een druk op 2 een 4 geeft, of A een * geeft, zijn de rij- en kolombedrading verwisseld.",
        "buzzerBeepDuration": "Duur van de zoemerpiep",
        "buzzerSignalGpio": "GPIO voor het zoemersignaal",
        "buzzerVoltage": "Zoemerspanning",
        "chooseHomeAlarmManagedSensor": "Kies de beheerde RUBISE-sensor die deze led moet laten branden.",
        "clearGpios": "GPIO wissen",
        "clockFormat": "Klokformaat",
        "colorTag": "Kleurlabel",
        "columnsFirst": "kolommen eerst",
        "columnsFirst2": "Kolommen eerst",
        "commandFeedbackWakeDuration": "Wektijd na een opdracht",
        "commonAnodeShownFourthLed": "Gemeenschappelijke anode wordt alleen als vierde ledpin getoond. De voedings- en gemeenschappelijke bedrading wordt bewust niet getekend.",
        "commonCathodeShownFourthLed": "Gemeenschappelijke kathode wordt alleen als vierde ledpin getoond. De massa- en gemeenschappelijke bedrading wordt bewust niet getekend.",
        "compactDashboardLayoutEnabledLarger": "De compacte paneelindeling is actief voor grotere sensorgroepen.",
        "connectPn532Sck": "Verbind met SCK van de PN532.",
        "connectorOrder": "Volgorde van de connectoren",
        "connectorOrderCurrently": "De huidige connectorvolgorde is {{order}}.",
        "connectorOrderPreviewNote": "Connectorvolgorde: {{order}} · Het voorbeeld gebruikt de huidige GPIO-keuzes van de generator.",
        "connectorShort": "Connector: {{order}}",
        "controlsSmallClockShownGenerated": "Bepaalt de kleine klok op de gegenereerde displays van het alarmpaneel.",
        "copied": "Gekopieerd!",
        "copy": "Kopiëren",
        "copyFailedSelectTextCopy": "Kopiëren mislukt. Selecteer de tekst en kopieer hem handmatig.",
        "credentialOutput": "Uitvoer van toegangsmiddelen",
        "credentials": "Toegangsmiddelen",
        "currentlyDisabled": "momenteel uitgeschakeld",
        "customBoardHasNoKnown": "Dit aangepaste board heeft geen bekende SPI-standaardwaarden. Selecteer alle drie de buspinnen.",
        "customSpiStored": "De pinnen van de aangepaste SPI-bus staan in de definitie van dit paneel opgeslagen.",
        "dedicatedPn532ChipSelectPin": "Aparte chip-select-pin van de PN532.",
        "defaultBackendBehaviorRequiresPin": "Standaard vereist de backend een pincode om uit te schakelen, tenzij RUBISE anders is ingesteld.",
        "defaultOneBeepPerSecond": "Standaard klinkt er één piep per seconde terwijl het paneel wacht of inschakelt.",
        "defaultPathLowCurrentActive": "Standaardpad voor actieve zoemers met laag stroomverbruik die rechtstreeks door een 3,3 V-GPIO kunnen worden aangestuurd.",
        "definitionValidationFoundIssues": "De validatie van de definitie heeft problemen gevonden.",
        "definitionValidationPassed": "De validatie van de definitie is geslaagd.",
        "deviceSlug": "Apparaat-slug",
        "disabled": "uitgeschakeld",
        "disabledBecauseSetupApOpen": "Uitgeschakeld omdat het installatie-toegangspunt open is.",
        "discreteLedCount": "Aantal losse leds",
        "display": "Display",
        "displayBacklight": "Achtergrondverlichting van het display",
        "displayDisabled": "Display uitgeschakeld",
        "displayI2cAddress": "I2C-adres van het display",
        "displayPreset": "Display-voorinstelling",
        "displayReset": "Display-reset",
        "displayUpdateInterval": "Verversingsinterval van het display",
        "displayedHomeAssistantUsedFallback": "Wordt getoond in Home Assistant en gebruikt voor de naam van het nood-toegangspunt voor de installatie.",
        "displayedHomeAssistantUsedSetup": "Wordt getoond in Home Assistant en gebruikt voor het label van het installatie-toegangspunt.",
        "eachLedSlotBindsOne": "Elke led-slot is gekoppeld aan een beheerde sensor. Meerdere leds kunnen tegelijk branden.",
        "editMs": "Bewerken in ms",
        "editSeconds": "Bewerken in seconden",
        "effectiveMatrixMapping": "Effectieve matrixtoewijzing",
        "enableActiveBuzzerSounder": "Actieve zoemer / piëzo-signaalgever inschakelen",
        "enableAs608GrowFingerprintReader": "AS608 / Grow-vingerafdruklezer inschakelen",
        "enableMatrixKeypad": "Matrixtoetsenpaneel inschakelen",
        "enablePhysicalActionButtons": "Fysieke actieknoppen inschakelen",
        "enablePn532NfcReaderSpi": "PN532 NFC-lezer (SPI) inschakelen",
        "enabledDefaultPanelSoundsAlive": "Standaard ingeschakeld, zodat het paneel van zich laat horen bij een geactiveerd alarm.",
        "enabledLedChannels": "Ingeschakelde ledkanalen",
        "enablesDetailedFingerprintComponentMessages": "Schakelt uitgebreide meldingen van de vingerafdrukcomponent in wanneer het logniveau DEBUG of uitgebreider is. Het gekozen logniveau blijft bepalend, en GPIO1/GPIO3 blijven gereserveerd wanneer de lezer ze gebruikt.",
        "encryptedApiKeyEsphome2026": "Versleuteld met de API-sleutel (ESPHome 2026.9 of nieuwer)",
        "esp32ControllerOutputPn532Mosi": "Uitgang van de ESP32-controller naar MOSI van de PN532.",
        "espIdfDefaultRelayBuilds": "ESP-IDF is de standaard voor relais-builds.",
        "espIdfDefaultsCanVery": "De standaardwaarden van ESP-IDF kunnen te kort zijn voor een OLED-bedrading op de rand. Gebruik 10 ms of 13 ms wanneer het display met NACK antwoordt of onregelmatig fouten geeft.",
        "esphomeApiEncryptionExpectsBase64": "De API-versleuteling van ESPHome vereist base64 dat uit precies 32 willekeurige bytes is gegenereerd.",
        "esphomeDefault50khz": "ESPHome-standaard (50 kHz)",
        "esphomeDeviceBuilderOlderThan": "Gebruik dit alleen als je ESPHome Device Builder ouder is dan 2026.9 en OTA-versleuteling niet kent. Het wachtwoord authenticeert updates, maar de firmware wordt onversleuteld verzonden, en ESPHome 2026.9+ waarschuwt dat dit flash en RAM verspilt. Een apparaat dat al versleutelde firmware draait, heeft in deze modus een installatie vanaf een builder 2026.9+ nodig (of een flash via USB) voordat een oudere builder het kan bijwerken.",
        "esphomeFrameworkDefault": "ESPHome-/frameworkstandaard",
        "esphomeManagerCompatibility": "Compatibiliteit met ESPHome Manager",
        "esphomeNodeNameHaService": "ESPHome-knooppuntnaam. Het HA-dienstvoorvoegsel gebruikt underscores in plaats van koppeltekens.",
        "esphomeNodeNameKeepLowercase": "ESPHome-knooppuntnaam. Houd hem in kleine letters met koppeltekens.",
        "esphomeNodeNameLowercaseLetters": "ESPHome-knooppuntnaam. Gebruik kleine letters, cijfers en koppeltekens.",
        "esphomeReportsDisplayCommunicationFailed": "Meldt ESPHome dat de communicatie met het display is mislukt, begin dan met de standaardwaarde of 50 kHz, controleer het adres in het log van de I2C-scan en controleer daarna de SDA/SCL-bedrading en de pull-upweerstanden.",
        "esphomeSecretsYamlReferences": "ESPHome secrets.yaml-verwijzingen gebruiken",
        "expandPreview": "Voorbeeld uitklappen",
        "expandTimingLedBehaviorControls": "Klap uit om de instellingen voor ledtiming en -gedrag te zien. Ze zijn standaard verborgen om de meest gebruikelijke bedrading overzichtelijk te houden.",
        "expandedViewDisplayBusPer": "Uitgeklapte weergave voor de displaybus en de led-uitgangen per sensor.",
        "expandedViewEsp32RelayBoard": "Uitgeklapte weergave voor het ESP32-relaisboard en de bedrading van de RF-ontvanger.",
        "expandedViewKeypadDisplayLeds": "Uitgeklapte weergave voor toetsenpaneel, display, leds, zoemer en de routering van optionele modules.",
        "fingerprintReader": "Vingerafdruklezer",
        "fingerprintSensing": "Vingerafdrukdetectie",
        "fingerprintStartupDiagnostics": "Opstartdiagnose van de vingerafdruk",
        "fingerprintUartBaudRate": "UART-baudrate van de vingerafdruklezer",
        "fingerprintWorkflow": "Vingerafdrukflow ‘{{action}}’ geopend. Controleer de gegenereerde firmware voordat je hem installeert.",
        "fingerprintWorkflowStage": "Vingerafdrukflow ‘{{action}}’ geopend voor fase {{stage}}. Controleer, download en installeer de gemarkeerde firmwarefase.",
        "firmwareUpdatesApiEncryptionKey": "Firmware-updates gebruiken de API-versleutelingssleutel, dus de overdracht is versleuteld en een apart OTA-wachtwoord is niet nodig. Vereist ESPHome Device Builder 2026.9 of nieuwer. Draait het apparaat nog firmware die met een ESPHome ouder dan 2026.9 is gebouwd, dan stuurt de builder er geen versleutelde update naartoe: installeer één keer in de legacy-modus vanaf een builder 2026.9+ en schakel daarna terug naar de normale modus.",
        "firstKeypadWiresInterpretedColumns": "De eerste draden van het toetsenpaneel worden als kolommen gelezen, de overige als rijen.",
        "firstKeypadWiresInterpretedRows": "De eerste draden van het toetsenpaneel worden als rijen gelezen, de overige als kolommen.",
        "followRubiseBackendPolicy": "Het RUBISE-backendbeleid volgen",
        "framework": "Framework",
        "friendlyDeviceName": "Weergavenaam van het apparaat",
        "future": "toekomstig",
        "generatedPanelServicesMatchAlarm": "De gegenereerde paneeldiensten komen overeen met de rol alarm_panel: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update en de uitgaande aanroepen arm/disarm/keypad_intent. Alarmpanelen gebruiken de ESPHome-API-diensten van Home Assistant, niet MQTT.",
        "generatedServicesMatchCredentialReader": "De gegenereerde diensten komen overeen met de rol credential_reader: de canonieke invoer credential_scan plus gerelateerde diensten voor lezerfeedback, registratie, identificatie en status. Dit apparaat biedt nooit opdrachten voor inschakelen of uitschakelen en autoriseert toegangsmiddelen nooit lokaal.",
        "generationBlockedValidation": "Genereren geblokkeerd door de validatie.",
        "genericSensorType": "algemeen",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 is de aanbevolen standaard voor de gangbare ESP32-relais-builds. Pinnen boven GPIO39 worden voor de planning getoond, maar door de validatie voor de ESP32 geblokkeerd.",
        "gpioAssignments": "GPIO-toewijzingen",
        "gpioNumber": "GPIO-nummer",
        "greenLed": "Groene led",
        "ground3v3OtherCommonReturn": "Massa, 3V3 en andere gemeenschappelijke retouren worden bewust weggelaten om de routering leesbaar te houden.",
        "groundReturnShownPinoutRouted": "Massa/retour wordt alleen in de pinindeling getoond. Het gerouteerde voorbeeld tekent alleen het signaalpad.",
        "howLongDisplayStaysAwake": "Hoe lang het display actief blijft na een statuswijziging of een herverbinding.",
        "howLongEachSensorLed": "Hoe lang elke sensorled blijft branden na activiteit.",
        "howLongPairingSuccessDuplicate": "Hoe lang de koppelmeldingen voor gelukt, duplicaat of fout zichtbaar blijven.",
        "howLongSensorActivityStays": "Hoe lang sensoractiviteit zichtbaar blijft op het display.",
        "howLongStartupScreenStays": "Hoe lang het opstartscherm zichtbaar blijft na het inschakelen van de stroom.",
        "howLongStartupStatusLed": "Hoe lang de opstartstatus en de led-zelftest actief blijven na het inschakelen van de stroom.",
        "howManyPerSensorLeds": "Hoeveel leds per sensor dit paneel moet aansturen.",
        "i2cAddress": "I2C-adres",
        "i2cBusSpeed": "I2C-busfrequentie",
        "i2cDisplayHeader": "Koptekst van het I2C-display",
        "i2cTimeout": "I2C-time-out",
        "inputFeedbackWakeDuration": "Wektijd na een invoer",
        "integratedHomeAlarmRfBridge": "Geïntegreerde RUBISE RF Bridge",
        "keep0DoNotWant": "Laat 0 staan als heartbeat-verkeer het paneeldisplay niet mag wekken.",
        "keypad": "Toetsenpaneel",
        "keypadConnectorStatus": "Connectorvolgorde van het toetsenpaneel ingesteld op {{order}}. Effectieve rijen: {{rows}}. Effectieve kolommen: {{columns}}.",
        "keypadDisabled": "Toetsenpaneel uitgeschakeld",
        "keypadRecommendedDefaults": "Aanbevolen standaardwaarden: A = Thuis inschakelen, B = Afwezig inschakelen, C = Invoer wissen, D = Uitschakelen. De #-toets kan het uitschakelen bevestigen en de *-toets kan de ingevoerde pincode wissen.",
        "keypadSize": "Grootte van het toetsenpaneel",
        "keypadTransposedHint": "Lijken de toetsen verwisseld, wijzig dan hierboven de schakelaar voor de connectorvolgorde in plaats van elke pin handmatig te herschrijven.",
        "keypadWithSize": "{{size}}-toetsenpaneel",
        "label": "Label",
        "ledCommandDuration": "Duur van de led bij een opdracht",
        "ledCommandFeedback": "Led bij bevestiging van een opdracht",
        "ledDuringPairing": "Led tijdens het koppelen",
        "ledHeartbeatDuration": "Duur van de led-heartbeat",
        "ledHoldDuration": "Aanhoudtijd van de led",
        "ledPairingResult": "Led bij het koppelresultaat",
        "ledSelfTestDuration": "Duur van de led-zelftest",
        "ledSensorEventDuration": "Duur van de led bij een sensorgebeurtenis",
        "ledSensorEvents": "Leds bij sensorgebeurtenissen",
        "ledSlotCount": "Aantal led-slots",
        "ledStartupSelfTest": "Led-zelftest bij het opstarten",
        "ledStateHeartbeat": "Led bij de status-heartbeat",
        "ledStateUpdates": "Leds bij statusupdates",
        "ledTriggeredAlarm": "Led bij geactiveerd alarm",
        "ledType": "Soort led",
        "leds": "Leds",
        "legacyOtaPasswordEsphomeDevice": "Oud OTA-wachtwoord (ESPHome Device Builder ouder dan 2026.9)",
        "lengthEachOffBeepPulse": "Duur van elke piep.",
        "loggerLevel": "Logniveau",
        "lowCurrent33vActive": "Actieve 3,3 V-zoemers met laag stroomverbruik kunnen vaak rechtstreeks door een ESP32-GPIO worden aangestuurd, maar controleer eerst de stroomopname.",
        "lowerValuesMakeKeypadPresses": "Lagere waarden laten toetsaanslagen sneller op het scherm verschijnen, ten koste van meer hertekenen.",
        "lowerValuesRedrawOledMore": "Lagere waarden tekenen de OLED vaker opnieuw en tonen wijzigingen eerder.",
        "managedSensor": "Beheerde sensor",
        "managedSensorLabelsComeHome": "De labels van beheerde sensoren komen van RUBISE. Voeding en massa zijn weggelaten om het signaalpad leesbaar te houden.",
        "managedSensorLedMap": "Led-toewijzing van beheerde sensoren",
        "manualBoardId": "Handmatige board-id",
        "mapsOneGpioOutputOne": "Wijs een GPIO-uitgang toe aan een activiteitsindicator van een beheerde sensor.",
        "matrixColumns": "Kolommen: {{pins}}",
        "matrixRows": "Rijen: {{pins}}",
        "milliseconds": "Milliseconden",
        "moduleDuplicated": "Module gedupliceerd.",
        "moduleSaved": "Module opgeslagen.",
        "mostGrowCompatibleReaders57600": "De meeste Grow-compatibele lezers gebruiken 57600. Wijzig dit alleen als de documentatie van je lezer een andere snelheid noemt.",
        "mostSmallOleds0x3cTry": "De meeste kleine OLED's gebruiken 0x3C; probeer 0x3D als het paneel niet reageert.",
        "mustLeast8CharactersUsed": "Moet minstens 8 tekens lang zijn, indien gebruikt.",
        "n100khzStandardMode": "100 kHz – standaardmodus",
        "n10khzConservativeOledDefault": "10 kHz – voorzichtige waarde voor OLED",
        "n10khzTroubleshootingLongWires": "10 kHz – probleemoplossing / lange draden",
        "n10msRecommendedEspIdfOled": "10 ms – aanbevolen om OLED-problemen met ESP-IDF op te lossen",
        "n13msEspIdfMaximum": "13 ms – ESP-IDF-maximum",
        "n1Led": "1 led",
        "n2Leds": "2 leds",
        "n33vActiveBuzzer": "Actieve 3,3 V-zoemer",
        "n33vActiveBuzzerDirect": "Actieve 3,3 V-zoemer · directe GPIO mogelijk bij lage stroom",
        "n3Leds": "3 leds",
        "n3x3KeypadsCanCollectDigits": "3x3-toetsenpanelen kunnen alleen de cijfers 1–9 verzamelen. Voeg actieknoppen toe voor de opdrachten voor inschakelen en uitschakelen.",
        "n433MhzRfReceiver": "433 MHz RF-ontvanger",
        "n50khzConservative": "50 kHz – voorzichtig",
        "n50khzModerate": "50 kHz – gemiddeld",
        "n50msArduinoStyleForgivingTimeout": "50 ms – ruime time-out in Arduino-stijl",
        "n5vActiveBuzzer": "Actieve 5 V-zoemer",
        "n5vActiveBuzzerDriverTransistor": "Actieve 5 V-zoemer · driver of transistor vereist",
        "n5vActiveBuzzersShouldDriven": "Actieve 5 V-zoemers moeten via een transistor of driverschakeling worden aangestuurd, niet rechtstreeks vanaf de ESP32-pin.",
        "noBoardSelected": "Geen board geselecteerd",
        "noManagedSensorsAvailableYet": "Er zijn nog geen beheerde sensoren beschikbaar. Voeg ze eerst toe in het gedeelte Sensoren/Apparaten en kom dan hier terug om ze aan led-slots toe te wijzen.",
        "noOutgoingServices": "geen uitgaande diensten",
        "noTagGeneric": "Geen tag / algemeen",
        "none": "geen",
        "normalizedEsphome": "genormaliseerd in ESPHome",
        "notUsed": "Niet gebruikt",
        "offDefaultBecauseStateChanges": "Standaard uit, omdat statuswijzigingen meestal al op het scherm te zien zijn.",
        "offDefaultKeepNormalActivity": "Standaard uit, zodat normale activiteit stil blijft.",
        "oledDisplay": "OLED-display",
        "oneTwoThreeChannelsDepending": "Gebruik één, twee of drie kanalen, afhankelijk van hoeveel ledkleuren je echt hebt aangesloten.",
        "openSectionTuneDisplayWording": "Open dit gedeelte om de displayteksten aan te passen bij het opstarten, bij sensorgebeurtenissen, in alarmoverlays en tijdens het koppelen.",
        "openSectionTuneTextPrinted": "Open dit gedeelte om de tekst op het paneelscherm aan te passen. Elke groep hieronder bepaalt een ander moment van de paneelervaring.",
        "openSetupApWithoutPassword": "Installatie-toegangspunt zonder wachtwoord openen",
        "optionalBacklightControlTftPresets": "Optionele bediening van de achtergrondverlichting voor de TFT-voorinstellingen.",
        "optionalConnectReaderPinExplicitly": "Optioneel. Verbind alleen met een pin van de lezer die uitdrukkelijk als WAKEUP, TOUCH of vingerdetectie is gelabeld; laat anders leeg.",
        "optionalModules": "Optionele modules",
        "optionalOledsRequiredSomeTft": "Optioneel voor OLED; vereist bij sommige TFT-voorinstellingen.",
        "optionalResetLineDisplaysExpose": "Optionele resetlijn voor displays die er een hebben.",
        "optionalTftBacklightControl": "Optionele bediening van de TFT-achtergrondverlichting.",
        "otaPasswordValue": "Waarde van het OTA-wachtwoord",
        "otaSecretName": "Naam van het OTA-geheim",
        "otaUpdateSecurity": "Beveiliging van OTA-updates",
        "outputStaysConfiguredHoldTime": "Deze uitgang blijft aan voor de ingestelde aanhoudtijd wanneer de gekoppelde sensor activiteit meldt.",
        "pairingResultWakeDuration": "Wektijd na het koppelresultaat",
        "pathDesignedActiveBuzzersBuilt": "Dit pad is bedoeld voor actieve zoemers met ingebouwde oscillator. De ESP32 schakelt de zoemer alleen aan en uit om de alarmpiepjes te maken.",
        "pinMaxLength": "Maximale lengte van de pincode",
        "pinPolicyArming": "Pincodebeleid voor inschakelen",
        "pinPolicyDisarming": "Pincodebeleid voor uitschakelen",
        "pinoutPreview13Discrete": "Pinindeling voor 1-3 losse leds",
        "pinsColumnsThenRows": "Pinnen 1-{{count}} worden als kolommen behandeld, daarna pinnen {{start}}-{{end}} als rijen.",
        "pinsColumnsThenRows_one": "Pinnen 1-{{count}} worden als kolommen behandeld, daarna pinnen {{start}}-{{end}} als rijen.",
        "pinsRowsThenColumns": "Pinnen 1-{{count}} worden als rijen behandeld, daarna pinnen {{start}}-{{end}} als kolommen.",
        "pinsRowsThenColumns_one": "Pinnen 1-{{count}} worden als rijen behandeld, daarna pinnen {{start}}-{{end}} als kolommen.",
        "pn532Cs": "PN532-CS",
        "pn532GndGround": "PN532-GND -> Massa",
        "pn532OutputEsp32ControllerInput": "Uitgang van de PN532 naar de ingang van de ESP32-controller.",
        "pn532SpiClock": "PN532-SPI-klok",
        "pn532SpiWiring": "PN532-SPI-bedrading",
        "pn532Vcc3v3VerifyBoard": "PN532-VCC -> 3V3 (controleer je board)",
        "presetsLimitedVerifiedEsphomeDriver": "De voorinstellingen beperken zich tot geverifieerde driver-/buscombinaties van ESPHome, niet tot algemene handelsnamen.",
        "previewShowsCurrentDisplayBus": "Het voorbeeld toont de huidige bedrading van de displaybus en de kaart van led-slots die aan beheerde RUBISE-sensoren zijn gekoppeld.",
        "previewShowsPhysicalReceiverWiring": "Het voorbeeld toont alleen de fysieke bedrading van de ontvanger.",
        "quickVisualCheckBeforeSaving": "Een snelle visuele controle voor het opslaan of flashen. Toont het huidige pinplan, de connectorvolgorde en de optionele modules.",
        "rc522GndGround": "RC522-GND -> Massa",
        "rc522ResetNotConnected": "RC522-RESET -> Niet aangesloten",
        "rc522Vcc3v3": "RC522-VCC -> alleen 3V3",
        "readsIso14443NfcTags": "Leest NFC-tags volgens ISO 14443-A en stuurt elke UID naar de toegangsmiddelenbeheerder van RUBISE.",
        "recommendedAlternativeRc522Rc522Pn532": "Aanbevolen alternatief voor de RC522. RC522 en PN532 sluiten elkaar uit in dezelfde paneeldefinitie.",
        "recommendedDefaultGpio4DataCommon": "Aanbevolen standaard: gebruik GPIO4 voor DATA bij de gangbare ESP32-relais-builds. Het voorbeeld volgt de huidige selectie van de generator.",
        "recommendedGpios": "Aanbevolen GPIO's gebruiken",
        "recommendedGpiosMirrorKnownGood": "De aanbevolen GPIO's volgen de beproefde indeling van de eerdere controller. Pas ze aan als je bedrading anders is.",
        "recommendedGpiosPreselectedWorkingBaseline": "De aanbevolen GPIO's zijn vooraf geselecteerd voor een werkende basis. Wijzig ze naar wens zodat ze bij je bedrading passen.",
        "recommendedHomeAssistantAllowsAction": "Aanbevolen. Als Home Assistant een actie zonder pincode toestaat, vraag dan eerst een druk op # voordat je verzendt, om per ongeluk activeren te voorkomen.",
        "redLed": "Rode led",
        "relayConnectionCaption": "Het voorbeeld toont alleen de fysieke aansluiting van de ontvanger: DATA -> {{pin}}, plus 3V3 en GND.",
        "relayManagerCompat": "Gegenereerde relaisbursts worden verzonden via {{burst}}, het knooppunt meldt zich aan met {{ping}} en het relais biedt {{outgoing}} aan voor de door de beheerder aangestuurde synchronisatie. Huidig rolprofiel van het relais: inkomend {{incoming}}.",
        "relayV3SendsRawRf": "Het relais verzendt ruwe RF-bursts via het beheerde pad van de geïntegreerde RF Bridge.",
        "relayV3WorkflowOpenedRegenerate": "Het bestand van het apparaat is geopend. Genereer het opnieuw, controleer het en flash het apparaat zelf.",
        "relayWiringGuide": "Bedradingsgids voor het relais",
        "relayWiringPreview": "Bedradingsvoorbeeld voor het relais",
        "requireConfirmationPinFreeActions": "Bevestiging vereisen voor acties zonder pincode",
        "resolvedSpiBus": "SPI-bus bepaald: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "RF-burst ontvangen",
        "rfBurstTarget": "Bestemming van de RF-burst",
        "rfReceiverGpio": "GPIO van de RF-ontvanger",
        "routingLegend": "Legenda van de routering",
        "rowsFirst": "rijen eerst",
        "rowsFirst2": "Rijen eerst",
        "rubisePanelSetting": "De RUBISE-paneelinstelling gebruiken",
        "saveBeforeGenerating": "Sla de module op voordat je de YAML genereert, zodat de omgewisselde toewijzing wordt geëxporteerd.",
        "savedModuleUsedOptionalSecrets": "Wordt met deze module opgeslagen en gebruikt in het optionele secrets.yaml-voorbeeld.",
        "savedModuleWrittenDirectlyMain": "Wordt met deze module opgeslagen en rechtstreeks in de hoofd-YAML geschreven.",
        "screenText": "Tekst op het scherm",
        "seconds": "Seconden",
        "secretsModeExplainer": "De secrets.yaml-modus houdt de hoofd-YAML van het apparaat schoon en verwijst naar namen die in de secrets.yaml van ESPHome staan. De platte modus schrijft de echte waarden van sleutels en wachtwoorden rechtstreeks in de gegenereerde YAML.",
        "secretsModeKeepsMainYaml": "De geheimenmodus houdt de hoofd-YAML schoon en kan een bijpassend secrets.yaml-voorbeeld genereren. De platte modus schrijft de gevoelige waarden rechtstreeks in de YAML van het apparaat.",
        "secretsYamlKeyFallbackProvisioning": "De secrets.yaml-sleutel voor het wachtwoord van het nood-installatietoegangspunt. ESPHome-/WPA-wachtwoorden moeten minstens 8 tekens lang zijn.",
        "secretsYamlKeyUsedEsphome": "De secrets.yaml-sleutel die ESPHome voor de API-versleuteling gebruikt.",
        "secretsYamlKeyUsedLegacy": "De secrets.yaml-sleutel voor het oude OTA-wachtwoord van ESPHome.",
        "selectGpio": "GPIO selecteren",
        "selectManagedSensor": "Beheerde sensor selecteren",
        "sendWithoutPin": "Zonder pincode verzenden",
        "sensorEventRepeatInterval": "Herhaalinterval voor sensorgebeurtenissen",
        "sensorEventWakeDuration": "Wektijd per sensorgebeurtenis",
        "sensorLeds": "Sensorleds",
        "sensorOfType": "Sensor van het type {{type}}",
        "sensorWakeDuration": "Wektijd per sensor",
        "sentUpstreamHomeAlarm": "naar RUBISE verzonden",
        "setHardwareSwitchesJumpersSpi": "Zet de hardwareschakelaars/jumpers op SPI-modus voordat je de stroom inschakelt",
        "setPn532BoardSwitchesJumpers": "Zet de schakelaars of jumpers van de PN532-print op SPI-modus voordat je hem van stroom voorziet. Houd je aan de spanningsvereisten die op je specifieke module staan afgedrukt.",
        "setupApPasswordValue": "Waarde van het wachtwoord van het installatie-toegangspunt",
        "setupApSecretName": "Naam van het geheim van het installatie-toegangspunt",
        "setupApSecurity": "Beveiliging van het installatie-toegangspunt",
        "shownHomeAssistantUsedSetup": "Wordt getoond in Home Assistant en gebruikt voor de naam van het installatie-toegangspunt.",
        "showsTimeAlarmStateMost": "Toont de tijd, de alarmstatus en de meest recente activiteit van een beheerde sensor.",
        "signalFlow": "Signaalverloop",
        "singleColumnLayoutShownSmaller": "De indeling met één kolom wordt getoond voor kleinere sensorgroepen.",
        "singleLedsShownStandardTwo": "Losse leds worden als standaardcomponenten met twee pinnen getoond. De voedings- en gemeenschappelijke retouren staan alleen in de pinindeling en worden niet gerouteerd.",
        "spiDisplayHeader": "Koptekst van het SPI-display",
        "startupMessageDuration": "Duur van het opstartbericht",
        "startupScreenDuration": "Duur van het opstartscherm",
        "stateChangeRepeatInterval": "Herhaalinterval voor statuswijzigingen",
        "stateCheckerCaption": "De statuscontrole koppelt elk led-slot aan een beheerde RUBISE-sensor, zodat het paneel op het apparaat de echte id's van de sensorbeheerder weergeeft in plaats van vaste namen.",
        "stateCheckerReusesVerifiedDisplay": "De statuscontrole hergebruikt de lijst met geverifieerde displayvoorinstellingen van het alarmpaneel, maar hier worden alleen de display- en uitvoerfuncties gegenereerd.",
        "stateCheckerUsesManagedSensor": "De statuscontrole gebruikt de id's van beheerde RUBISE-sensoren. Wijs de sensoren in deze generator toe in plaats van sensor_1, sensor_2 enzovoort vast te leggen.",
        "stateCheckerWiringGuide": "Bedradingsgids voor de statuscontrole",
        "stateCheckerWiringPreview": "Bedradingsvoorbeeld voor de statuscontrole",
        "stateHeartbeatWakeDuration": "Wektijd per status-heartbeat",
        "stateUpdateWakeDuration": "Wektijd per statusupdate",
        "stateWakeDuration": "Wektijd per status",
        "switchBetweenSecondsMillisecondsEditing": "Schakel tussen seconden en milliseconden terwijl je de tijden van display en leds bewerkt.",
        "taggedBlue": "Blauw gelabeld",
        "taggedGreen": "Groen gelabeld",
        "taggedRed": "Rood gelabeld",
        "theseLabelsFeedStraightGenerated": "Deze labels voeden rechtstreeks de gegenereerde display-lambda, zodat je de paneelteksten kunt wijzigen zonder de YAML na het exporteren met de hand te bewerken.",
        "theseLabelsFeedStraightGenerated2": "Deze labels voeden rechtstreeks de gegenereerde display-lambda van de statuscontrole, zodat je de paneelteksten kunt aanpassen zonder de YAML na het exporteren met de hand te bewerken.",
        "timingEditorUnits": "Eenheden van de tijdseditor",
        "timingValuesStoredMillisecondsCan": "Tijden worden in milliseconden opgeslagen. Hier kun je ze in seconden of in ruwe milliseconden bewerken.",
        "timingsOptionalDisplayWordingState": "Optionele tijden en displayteksten voor het paneel van de statuscontrole.",
        "transistorDriverStage5vActive": "Gebruik voor actieve 5 V-zoemers een transistor of driverschakeling. De generator houdt dezelfde GPIO-logica aan, maar het hardwarepad moet gebufferd zijn.",
        "triggerRepeatInterval": "Herhaalinterval bij activering",
        "triggeredWakeDuration": "Wektijd per activering",
        "uartLinesCrossEsp32Tx": "De UART-lijnen kruisen: ESP32-TX → lezer-RX en lezer-TX → ESP32-RX. Gebruik een gemeenschappelijke massa en de spanning die het exacte lezermodel vereist.",
        "unassigned": "Niet toegewezen",
        "upThreeSeparateSingleColor": "Gebruik maximaal drie onafhankelijke leds van één kleur. Door ze rood, groen en blauw te labelen, gedragen ze zich als een losse RGB-indicator.",
        "usedGenerateOptionalSecretsYaml": "Wordt gebruikt om het optionele secrets.yaml-voorbeeld te genereren. Moet minstens 8 tekens lang zijn, indien ingevuld.",
        "usedGenerateOptionalSecretsYaml2": "Wordt gebruikt om het optionele secrets.yaml-voorbeeld te genereren.",
        "usedOledDisplayBus": "Wordt gebruikt voor de bus van het OLED-display.",
        "useful3x3KeypadsPanelsDedicated": "Handig voor 3x3-toetsenpanelen of panelen met eigen knoppen voor Thuis/Afwezig/Uitschakelen.",
        "usesEsphomeFingerprintGrowOver": "Gebruikt fingerprint_grow van ESPHome via UART. Registratie en authenticatie worden centraal door de toegangsmiddelenbeheerder afgehandeld.",
        "vcc3v3GndGroundIrq": "VCC: alleen 3V3 · GND: Massa · IRQ: Niet aangesloten",
        "visualGuideDisplayBusSensor": "Visuele gids voor de displaybus en de led-uitgangen van sensoren die nu in de generator zijn toegewezen.",
        "visualGuideEsp32RelayBoard": "Visuele gids voor het ESP32-relaisboard en de bedrading van de RF-ontvanger.",
        "wakeDisplayShowState": "Display wekken / status tonen",
        "wiringBoardPins": "Pinnen op je board",
        "wiringBoardPinsHelp": "Tel de pinnen langs beide randen van je board en kies hier hetzelfde aantal.",
        "wiringBuiltInScreen": "Ingebouwd in het board, niets aan te sluiten.",
        "wiringChoiceCaution": "{{net}}, ook gebruikt door de ESP32 zelf",
        "wiringChoiceSwap": "{{net}}, wisselen met {{pin}}",
        "wiringChoosePin": "Kies een pin",
        "wiringClear": "Vinkjes wissen",
        "wiringFit": "Passend in venster",
        "wiringFixAll": "Alles oplossen",
        "wiringFixMove": "Verplaatsen naar {{pins}}",
        "wiringFixScreen": "Deze pinnen gebruiken",
        "wiringFixUse": "{{pins}} gebruiken",
        "wiringGenericBoard": "RUBISE weet niet waar de pinnen op dit board zitten en toont daarom alleen de gebruikte. Ga uit van de namen die op het board staan.",
        "wiringIntro": "Wijs een draad, pin of onderdeel aan om de verbinding te volgen. Vink elke verbinding af zodra je die hebt gemaakt.",
        "wiringIssueBoot": "De ESP32 controleert bij het opstarten ook deze pinnen: {{pins}}. Start het board niet op als alles is aangesloten, verplaats dan een ervan naar een andere pin.",
        "wiringIssueBuiltIn": "Het scherm van dit board zit vast op bepaalde pinnen, dus de instellingen moeten daarmee overeenkomen: {{pins}}.",
        "wiringIssueConflict": "{{pin}} wordt meer dan één keer gebruikt: {{parts}}.",
        "wiringIssueConsole": "De USB-verbinding gebruikt ook deze pinnen: {{pins}}. Uploaden via USB kan mislukken zolang er iets op is aangesloten.",
        "wiringIssueFlash": "{{pin}} hoort bij het eigen geheugen van de ESP32 en kan niet worden gebruikt.",
        "wiringIssueInputOnly": "{{pin}} kan alleen signalen lezen en kan {{parts}} dus niet aansturen.",
        "wiringIssueMissing": "{{pin}} heeft nog geen pin.",
        "wiringIssueNoPull": "{{pin}} heeft geen pull-weerstand in de ESP32, dus voor {{parts}} zou je er zelf een moeten toevoegen.",
        "wiringIssueNotOnBoard": "{{pin}} hoort niet bij de pinnen van dit board.",
        "wiringIssueOctal": "Boards met extra geheugen (de modulenaam eindigt op R8 of R16) gebruiken daarvoor deze pinnen: {{pins}}. Controleer je board voordat je daar iets op aansluit.",
        "wiringMove": "{{pin}} zit op {{net}}. Kies een verlichte pin om de draad te verplaatsen. Groene pinnen zijn vrij. Oranje pinnen zijn bezet door een andere draad, die dan van plaats wisselt, of hebben een tweede taak op de ESP32.",
        "wiringMoveMissing": "{{pin}} heeft nog geen pin. Kies een van de verlichte pinnen.",
        "wiringMoveNone": "Geen enkele andere pin op dit board is geschikt voor {{pin}}.",
        "wiringMoveTo": "Verplaatsen naar",
        "wiringNeedBaseResistor": "Weerstand van 1 kΩ, voor de transistor",
        "wiringNeedBreadboard": "Breadboard, of een printplaat om op te solderen",
        "wiringNeedButton": "Drukknop",
        "wiringNeedBuzzer3": "Actieve zoemer, 3,3 V",
        "wiringNeedBuzzer5": "Actieve zoemer, 5 V",
        "wiringNeedLed": "Led",
        "wiringNeedLedResistor": "Weerstand van 220–330 Ω, voor de leds",
        "wiringNeedPullResistor": "Weerstand van 10 kΩ, voor pinnen zonder ingebouwde weerstand",
        "wiringNeedRgbAnode": "RGB-led, gemeenschappelijke anode",
        "wiringNeedRgbCathode": "RGB-led, gemeenschappelijke kathode",
        "wiringNeedTransistor": "NPN-transistor, zoals een BC547 of 2N2222",
        "wiringNeedUsb": "USB-kabel die ook data doorgeeft, niet alleen stroom",
        "wiringNeedWires": "Jumperdraden, liefst een paar extra",
        "wiringNeeds": "Wat je nodig hebt",
        "wiringNoFreePin": "Hiervoor is geen vrije pin meer over. Schakel een onderdeel uit of gebruik een board met meer pinnen.",
        "wiringNotConnected": "Niet aangesloten",
        "wiringPinCount": "{{count}} pinnen",
        "wiringPlaceLeft": "Linkerrand van het board, pin {{hole}} vanaf de antennekant",
        "wiringPlaceLeftInner": "Linkerkant, binnenste rij, pin {{hole}} vanaf de antennekant",
        "wiringPlaceRight": "Rechterrand van het board, pin {{hole}} vanaf de antennekant",
        "wiringPlaceRightInner": "Rechterkant, binnenste rij, pin {{hole}} vanaf de antennekant",
        "wiringPreview": "Bedradingsvoorbeeld",
        "wiringPrint": "Afdrukken",
        "wiringPrintCheck": "Controleer dit voordat je iets aansluit",
        "wiringPrintPart": "Onderdeel",
        "wiringPrintPin": "Pin op het onderdeel",
        "wiringPrintPlace": "Waar je die vindt",
        "wiringPrintProblems": "Los deze problemen op voordat je iets aansluit",
        "wiringPrintTarget": "Aansluiten op",
        "wiringPrintWires": "Verbindingen",
        "wiringProgress": "{{done}} van {{total}} verbonden",
        "wiringRail": "{{net}}-rail",
        "wiringRailHint": "Een rail is een lange rij van een breadboard, of een klein aansluitblok. Eén draad vanaf het board voedt de rail, en elk onderdeel dat {{net}} nodig heeft, sluit je daarop aan.",
        "wiringRails": "Voedingsrails",
        "wiringResistor": "Per kleur een weerstand van 220–330 Ω in serie",
        "wiringSave": "Afbeelding opslaan",
        "wiringStepBack": "Terug",
        "wiringStepCount": "Draad {{step}} van {{total}}",
        "wiringStepDone": "Klaar, volgende",
        "wiringStepPower": "Laat het board van de stroom af terwijl je de draden aansluit.",
        "wiringStepSkip": "Overslaan",
        "wiringSteps": "Stap voor stap aansluiten",
        "wiringStepsFinished": "Alles is aangesloten",
        "wiringStepsFinishedHelp": "Controleer nog één keer dat geen enkele 3V3- of 5V-draad GND raakt voordat je het board op de stroom aansluit.",
        "wiringStepsLeave": "Alles tonen",
        "wiringTick": "{{part}}: {{pin}} naar {{target}}",
        "wiringTransistor": "Gebruik een NPN-transistor zoals een BC547 of 2N2222. De volgorde van de pootjes (C, B, E) verschilt per type, dus controleer die van jou.",
        "wiringUartCross": "TX en RX worden tussen module en board gekruist",
        "wiringVoltageChoice": "Controleer je module: sommige hebben 3,3 V nodig, andere 5 V.",
        "wiringWhichBoard": "Je board",
        "wiringWhichBoardHelp": "Boards met deze id bestaan in meer dan één vorm. Kies het board dat op dat van jou lijkt.",
        "wiringZoomIn": "Inzoomen",
        "wiringZoomOut": "Uitzoomen",
        "writePlainValuesYaml": "Platte waarden in de YAML schrijven",
        "writtenDirectlyMainYaml": "Rechtstreeks in de hoofd-YAML geschreven.",
        "writtenDirectlyMainYamlMust": "Rechtstreeks in de hoofd-YAML geschreven. Moet minstens 8 tekens lang zijn.",
        "yamlCopied": "YAML gekopieerd.",
        "yamlGenerated": "YAML gegenereerd.",
        "messages": {
          "state_checker_startup": {
            "title": "Opstarten en rust",
            "description": "Opent de tekst die wordt getoond terwijl het display opstart, op de tijd wacht of van Home Assistant is losgekoppeld.",
            "fields": {
              "startup_title": {
                "label": "Opstarttitel",
                "help": "Bovenste koptekst tijdens het opstarten."
              },
              "startup_line1": {
                "label": "Opstartregel 1",
                "help": "Hoofdregel bij het opstarten terwijl de controle online komt."
              },
              "startup_line2": {
                "label": "Opstartregel 2",
                "help": "Tweede opstartregel onder de koptekst."
              },
              "no_time": {
                "label": "Label zonder tijd",
                "help": "Wordt getoond wanneer de controle nog geen geldige klok heeft."
              },
              "ha_off": {
                "label": "Label HA offline",
                "help": "Wordt getoond wanneer wifi werkt maar de HA-API offline is."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Overlays voor sensoren en alarm",
            "description": "Opent de labels voor de huidige sensoractiviteit, de terugvalnaam van de sensor en de berichten voor inschakelen en aftellen.",
            "fields": {
              "sensor_title": {
                "label": "Titel van de sensorgebeurtenis",
                "help": "Wordt getoond zolang een led- of sensorgebeurtenis-overlay actief is."
              },
              "sensor_fallback": {
                "label": "Terugvalnaam van de sensor",
                "help": "Wordt gebruikt wanneer Home Assistant geen sensornaam levert."
              },
              "alarm_fallback": {
                "label": "Terugvallabel van het alarm",
                "help": "Terugvaltekst als een geactiveerd alarm geen sensorlabel heeft."
              },
              "pending_title": {
                "label": "Titel bij inschakelen",
                "help": "Wordt getoond terwijl het systeem aftelt naar de ingeschakelde staat."
              },
              "entry_title": {
                "label": "Titel bij ingangsvertraging",
                "help": "Wordt getoond terwijl de ingangsvertraging aftelt en het alarm nog kan worden uitgeschakeld."
              },
              "pending_default_mode": {
                "label": "Terugvalmodus bij inschakelen",
                "help": "Wordt gebruikt wanneer de tekst van de ingeschakelde modus ontbreekt."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Koppelberichten",
            "description": "Opent de labels die tijdens het koppelen en voor de resultaten gelukt, duplicaat of mislukt worden gebruikt.",
            "fields": {
              "pairing_title": {
                "label": "Koppeltitel",
                "help": "Koptekst die wordt getoond zolang de koppelmodus actief is."
              },
              "pairing_result_title": {
                "label": "Titel van het koppelresultaat",
                "help": "Koptekst die wordt getoond wanneer het koppelen klaar is."
              },
              "pairing_success": {
                "label": "Tekst bij geslaagd koppelen",
                "help": "Hoofdtekst die wordt getoond wanneer het koppelen slaagt."
              },
              "pairing_duplicate": {
                "label": "Tekst bij dubbel koppelen",
                "help": "Hoofdtekst die wordt getoond wanneer de sensor al bekend is."
              },
              "pairing_fail": {
                "label": "Tekst bij mislukt koppelen",
                "help": "Hoofdtekst die wordt getoond wanneer het koppelen mislukt."
              }
            }
          },
          "startup_idle": {
            "title": "Opstarten en rust",
            "description": "Opent de tekst die wordt getoond terwijl het paneel opstart, op de tijd wacht of stilstaat zonder al volledig verbonden te zijn.",
            "fields": {
              "startup_title": {
                "label": "Opstarttitel",
                "help": "Bovenste koptekst tijdens het opstartscherm."
              },
              "startup_line1": {
                "label": "Opstartregel 1",
                "help": "Eerste hoofdregel terwijl het paneel online komt."
              },
              "startup_line2": {
                "label": "Opstartregel 2",
                "help": "Tweede regel onder het opstartbericht."
              },
              "no_time": {
                "label": "Label zonder tijd",
                "help": "Wordt getoond wanneer het paneel nog geen geldige klok heeft."
              },
              "ha_off": {
                "label": "Label HA offline",
                "help": "Wordt getoond wanneer het paneel stroom heeft maar Home Assistant niet is verbonden."
              }
            }
          },
          "arming_pin": {
            "title": "Inschakelen en pincodevragen",
            "description": "Opent de tekst voor het aftellen, de gereedheid voor pincode-invoer en de lokale toetsenpaneelflow.",
            "fields": {
              "pending_title": {
                "label": "Titel bij inschakelen",
                "help": "Koptekst die wordt getoond terwijl het systeem aftelt naar een ingeschakelde modus."
              },
              "entry_title": {
                "label": "Titel bij ingangsvertraging",
                "help": "Wordt getoond terwijl de ingangsvertraging aftelt en het alarm nog kan worden uitgeschakeld."
              },
              "pending_default_mode": {
                "label": "Terugvalmodus bij inschakelen",
                "help": "Terugvalmodustekst die wordt getoond wanneer de specifieke ingeschakelde modus niet beschikbaar is."
              },
              "pin_ready_title": {
                "label": "Titel pincode gereed",
                "help": "Koptekst die wordt getoond nadat cijfers zijn ingevoerd en het paneel op een actie wacht."
              },
              "pin_ready_detail": {
                "label": "Detail pincode gereed",
                "help": "Kleinere hulpregel onder de koptekst voor pincode gereed."
              },
              "action_selected_title": {
                "label": "Titel van de gekozen actie",
                "help": "Kleine koptekst die wordt getoond nadat een actie voor inschakelen of uitschakelen is gekozen en het paneel op authenticatie wacht."
              },
              "pin_confirm_detail": {
                "label": "Bevestigingsdetail",
                "help": "Kleinere hulpregel die wordt getoond nadat een actie is gekozen; meestal vraagt die de gebruiker de pincode in te voeren en met # te bevestigen."
              },
              "pinless_confirm_detail": {
                "label": "Bevestigingsdetail zonder pincode",
                "help": "Hulpregel die wordt getoond wanneer een actie zonder pincode op bevestiging wacht."
              },
              "cmd_pin_entry": {
                "label": "Label voor pincode-invoer",
                "help": "Tekst van de opdrachtoverlay die wordt getoond terwijl cijfers worden ingevoerd."
              },
              "cmd_pin_ready": {
                "label": "Label pincode gereed",
                "help": "Tekst van de opdrachtoverlay wanneer de toetsenpaneelflow meldt dat de pincode gereed is."
              }
            }
          },
          "sensor_alarm": {
            "title": "Overlays voor sensoren en alarm",
            "description": "Opent de labels die worden gebruikt wanneer sensoractiviteit, de terugvalalarmstatus of algemene opdrachtoverlays op het scherm verschijnen.",
            "fields": {
              "sensor_title": {
                "label": "Titel van de sensorgebeurtenis",
                "help": "Koptekst boven de huidige sensor- of gebeurtenisoverlay."
              },
              "sensor_fallback": {
                "label": "Terugvalnaam van de sensor",
                "help": "Wordt gebruikt wanneer er geen sensornaam van Home Assistant beschikbaar is."
              },
              "alarm_fallback": {
                "label": "Terugvallabel van het alarm",
                "help": "Terugvallabel wanneer het paneel een algemene alarmnaam nodig heeft."
              },
              "command_title": {
                "label": "Opdrachttitel",
                "help": "Koptekst boven tijdelijke opdracht- of actieberichten."
              }
            }
          },
          "pairing": {
            "title": "Koppelberichten",
            "description": "Opent de tekst die tijdens de koppelmodus en voor de resultaten gelukt, duplicaat of mislukt wordt gebruikt.",
            "fields": {
              "pairing_title": {
                "label": "Koppeltitel",
                "help": "Koptekst die wordt getoond zolang de koppelmodus actief is."
              },
              "pairing_result_title": {
                "label": "Titel van het koppelresultaat",
                "help": "Koptekst die wordt getoond wanneer een koppelresultaat verschijnt."
              },
              "pairing_success": {
                "label": "Tekst bij geslaagd koppelen",
                "help": "Hoofdresultaattekst bij een geslaagde koppeling."
              },
              "pairing_duplicate": {
                "label": "Tekst bij dubbel koppelen",
                "help": "Hoofdresultaattekst wanneer de sensor al bekend is."
              },
              "pairing_fail": {
                "label": "Tekst bij mislukt koppelen",
                "help": "Hoofdresultaattekst wanneer het koppelen mislukt."
              }
            }
          },
          "commands": {
            "title": "Labels voor opdrachten en acties",
            "description": "Opent de korte labels voor de lokale feedback wanneer het paneel wakker wordt, verbindt, wifi verliest, acties uitvoert of RFID-/vingerafdrukgebeurtenissen leest.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Paneel gereed",
                "help": "Wordt getoond wanneer het paneel is opgestart en klaar is."
              },
              "cmd_waiting_for_ha": {
                "label": "Wachten op HA",
                "help": "Wordt getoond terwijl een opdracht op Home Assistant wacht of wanneer de API-verbinding niet beschikbaar is."
              },
              "cmd_ha_connected": {
                "label": "HA verbonden",
                "help": "Wordt getoond wanneer de verbinding met de HA-API is hersteld."
              },
              "cmd_wifi_lost": {
                "label": "Wifi verloren",
                "help": "Wordt getoond wanneer het paneel de wifi-verbinding verliest."
              },
              "cmd_cleared": {
                "label": "Invoer gewist",
                "help": "Wordt getoond nadat de actie Invoer wissen de ingevoerde pincode heeft verwijderd."
              },
              "cmd_disarm_first": {
                "label": "Waarschuwing: eerst uitschakelen",
                "help": "Wordt getoond wanneer wordt geprobeerd in te schakelen terwijl het alarm is geactiveerd."
              },
              "cmd_arm_home": {
                "label": "Thuis inschakelen",
                "help": "Actielabel dat wordt getoond wanneer het paneel Thuis inschakelen aanvraagt."
              },
              "cmd_arm_away": {
                "label": "Afwezig inschakelen",
                "help": "Actielabel dat wordt getoond wanneer het paneel Afwezig inschakelen aanvraagt."
              },
              "cmd_arm_night": {
                "label": "Nacht inschakelen",
                "help": "Actielabel dat wordt getoond wanneer het paneel Nacht inschakelen aanvraagt."
              },
              "cmd_arm_vacation": {
                "label": "Vakantie inschakelen",
                "help": "Actielabel dat wordt getoond wanneer het paneel Vakantie inschakelen aanvraagt."
              },
              "cmd_arm_custom_bypass": {
                "label": "Aangepaste bypass",
                "help": "Actielabel dat wordt getoond wanneer het paneel de aangepaste bypass aanvraagt."
              },
              "cmd_disarm": {
                "label": "Uitschakelen",
                "help": "Actielabel dat wordt getoond wanneer het paneel Uitschakelen aanvraagt."
              },
              "cmd_pairing": {
                "label": "Koppelactie",
                "help": "Actielabel dat wordt getoond wanneer het paneel het koppelen start."
              },
              "cmd_no_action": {
                "label": "Geen actie",
                "help": "Wordt getoond wanneer een toets of knop bewust zo is toegewezen dat er niets gebeurt."
              },
              "cmd_rfid_tag": {
                "label": "RFID-tag",
                "help": "Wordt getoond wanneer een RFID-/NFC-tag wordt gelezen."
              },
              "cmd_finger": {
                "label": "Vinger wordt gescand",
                "help": "Wordt getoond terwijl de vingerafdruklezer op een vinger wacht."
              },
              "cmd_finger_ok": {
                "label": "Vinger herkend",
                "help": "Wordt getoond wanneer de vingerafdruklezer een geslaagde match meldt."
              },
              "cmd_finger_fail": {
                "label": "Vinger niet herkend",
                "help": "Wordt getoond wanneer de vingerafdruklezer geen match meldt."
              }
            }
          }
        },
        "types": {
          "relay": "ESP32 RF-ontvangerbrug die gebufferde 433 MHz-bursts naar Home Assistant doorstuurt.",
          "state_checker": "ESP32-alarmactiviteitspaneel met één led per sensor en een gedeeld statusdisplay.",
          "alarm_panel": "ESP32-alarmpaneel met toetsenpaneel en display, met optionele knoppen, RC522 en vingerafdruklezer.",
          "credential_reader": "Een zelfstandige ESP32 NFC-/vingerafdruklezer met optionele lokale statusfeedback."
        }
      }
    },
    "validation": {
      "required": "Vereist",
      "invalid": "Ongeldig"
    },
    "dialogs": {
      "confirmDelete": "Verwijderen bevestigen",
      "confirm": "Bevestigen"
    },
    "notifications": {
      "title": "Meldingen",
      "general": {
        "label": "Algemeen",
        "shortcuts": {
          "title": "Snelkoppelingen",
          "devices": {
            "title": "Apparaten",
            "description": "Bekijk meldingsapparaten en het gedrag van volume-overschrijving.",
            "action": "Apparaten openen"
          },
          "groups": {
            "title": "Groepen",
            "description": "Maak en onderhoud meldingsgroepen.",
            "action": "Groepen openen"
          },
          "rules": {
            "title": "Regels",
            "description": "Kies wie elke alarmgebeurtenis ontvangt.",
            "action": "Regels openen"
          },
          "escalation": {
            "title": "Escalatie",
            "description": "Waarschuw extra bestemmingen als een alarm of SOS-incident onopgelost blijft.",
            "action": "Escalatie openen"
          },
          "reminder": {
            "title": "Herinnering",
            "description": "Stel herinneringsmeldingen in voor een alarm dat nog steeds is geactiveerd.",
            "action": "Herinnering openen"
          },
          "messageEditor": {
            "title": "Berichteneditor",
            "description": "Pas meldingsteksten aan per taal en gebeurtenis.",
            "action": "Berichteneditor openen"
          },
          "actionable": {
            "title": "Actiemeldingen",
            "description": "Laat vertrouwde mobiele meldingen veilige alarm- en SOS-acties aanbieden.",
            "action": "Actiemeldingen openen"
          }
        }
      },
      "devices": {
        "label": "Apparaten",
        "defaultMode": "Standaard meldingsmodus",
        "defaultModeHelp": "Wordt gebruikt voor elk soort melding zonder eigen modus op dit apparaat, inclusief Alarm geactiveerd en Herinnering bij aanhoudend alarm. Een ernstgedrag dat je nooit hebt gewijzigd, volgt deze modus en is nooit luider.",
        "severity": {
          "warning": "Waarschuwing",
          "info": "Info",
          "critical": "Kritiek",
          "emergency": "Noodgeval"
        },
        "severityBehavior": {
          "title": "Ernstgedrag",
          "description": "Kies of elke ernst stille, trillende of geluidsmeldingen verstuurt.",
          "osWarning": "Besturingssystemen van telefoons kunnen nog steeds hun eigen geluids- en focusregels toepassen, tenzij volume-overschrijving is ingeschakeld.",
          "resetDefaults": "Standaardwaarden herstellen"
        },
        "volumeOverride": {
          "title": "Volume-overschrijving",
          "description": "Gebruik kritieke meldingspayloads voor geselecteerde ernstniveaus wanneer de effectieve modus Geluid is.",
          "allow": "Volume-/apparaatoverschrijving toestaan",
          "severities": "Ernstniveaus met overschrijving",
          "profile": "Profiel voor overschrijving",
          "profileCritical": "Kritieke melding",
          "profileAndroidAlarmStream": "Android-alarmstream",
          "profileIosCritical": "Kritieke melding van iOS",
          "warning": "Schakel dit alleen in voor alarmernstniveaus die het normale volumegedrag van het apparaat moeten doorbreken.",
          "test": "Kritieke testmelding versturen",
          "testSent": "Testmelding verstuurd.",
          "testFailed": "Testmelding mislukt.",
          "lastTest": "Details van de laatste test",
          "effectiveMode": "Effectieve modus",
          "overrideActive": "Overschrijving actief",
          "service": "Service",
          "payloadPreview": "Voorbeeld van de payload",
          "platformUnknownChooseProfile": "Platform niet gedetecteerd. Kies handmatig Android-alarmstream of kritieke melding van iOS voor betrouwbaar overschrijvingsgedrag."
        },
        "platform": {
          "title": "Platform",
          "detected": "Gedetecteerd platform",
          "effective": "Effectief platform",
          "source": "Bron",
          "confidence": {
            "label": "Zekerheid",
            "high": "Hoog",
            "medium": "Gemiddeld",
            "low": "Laag",
            "unknown": "Onbekend"
          },
          "override": "Platformoverschrijving",
          "auto": "Automatisch detecteren",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Onbekend / voorzichtig",
          "help": "Automatisch detecteren gebruikt metagegevens van de Home Assistant-mobiele app wanneer beschikbaar. Als de detectie onjuist is, kies handmatig Android of iOS.",
          "detectedAndroidRecommendation": "Aanbevolen profiel voor overschrijving: Android-alarmstream.",
          "detectedIosRecommendation": "Aanbevolen profiel voor overschrijving: kritieke melding van iOS.",
          "unknownWarning": "Platform niet gedetecteerd. Kies handmatig Android-alarmstream of kritieke melding van iOS voor betrouwbaar overschrijvingsgedrag.",
          "profileMismatchWarning": "Het geselecteerde profiel komt niet overeen met het gedetecteerde platform. RUBISE respecteert nog steeds je expliciete profiel.",
          "sources": {
            "mobile_app_device_info": "Apparaatgegevens van de mobiele app",
            "mobile_app_entities": "Entiteiten van de mobiele app",
            "service_name": "Naam van de notify-service",
            "device_id": "Apparaat-ID",
            "manual": "Handmatige overschrijving",
            "auto": "Automatisch detecteren",
            "unknown": "Onbekend"
          }
        },
        "defaultModeClarification": "Een modus die voor een soort melding is gekozen, gaat altijd voor. Anders gebruiken alarm-, ingangsvertragings-, inschakel- en herinneringsmeldingen deze standaardmodus, welke ernst de inschakelmodus of de Berichteneditor ook instelt. SOS- en Sensormeldingsregels gebruiken het ernstgedrag hieronder.",
        "receipts": {
          "title": "Ontvangstbevestiging van Companion",
          "description": "Vraag, indien ondersteund, de Home Assistant Companion App te bevestigen dat de telefoon deze melding heeft ontvangen. Dit bewijst niet dat de gebruiker hem heeft gelezen.",
          "automatic": "Automatisch",
          "request": "Altijd aanvragen",
          "disabled": "Uitgeschakeld"
        },
        "setupMoved": {
          "open": "Meldingsapparaten openen",
          "enabled": "{{count}} ingeschakeld",
          "enabled_one": "{{count}} ingeschakeld",
          "removed": "{{count}} verwijderd",
          "removed_one": "{{count}} verwijderd",
          "total": "{{count}} actieve bestemmingen",
          "total_one": "{{count}} actieve bestemming",
          "title": "De installatie van meldingsapparaten is verplaatst",
          "help": "Groepen, gebeurtenisregels, escalatiebeleid, sjablonen van de Berichteneditor en de meldingsgeschiedenis blijven in Meldingen.",
          "description": "Detectie van apparaten, verzendvoorkeuren, testen, herstel, Companion-beveiliging en verwijderen worden nu samen beheerd onder Apparaten."
        },
        "lockScreenPrivacy": {
          "full": "Volledige inhoud tonen",
          "title": "Privacy op het vergrendelscherm",
          "hide_sensitive": "Gevoelige details verbergen",
          "generic": "Een algemene alarmmelding tonen",
          "hide_names": "Namen van gebruikers en sensoren verbergen",
          "duress": "Dwangmeldingen gebruiken altijd een discrete algemene melding en tonen nooit acties of media.",
          "companionNote": "In de Companion-app vervangt deze tekst de hele melding, niet alleen de weergave op het vergrendelscherm, en verborgen meldingen hebben geen knoppen of afbeeldingen. Een Companion-kopie van een telefoon die naar RUBISE is verhuisd, volgt ook de strengere RUBISE-instelling.",
          "description": "Kies wat de RUBISE app mag tonen voordat de telefoon is ontgrendeld. De gezaghebbende meldingeninbox blijft ongewijzigd."
        },
        "alarmPresentation": {
          "title": "Melding van geactiveerd alarm",
          "description": "Hoe dit apparaat een geactiveerd alarm of SOS toont. Dwangmeldingen blijven altijd discreet.",
          "defaultsPanel": "Alarmpanelen starten met een melding op volledig scherm en de alarmsirene.",
          "defaultsPersonal": "Persoonlijke telefoons starten met een gewone melding.",
          "style": "Meldingsstijl",
          "styles": {
            "notification": "Melding",
            "full_screen": "Volledig scherm, over het vergrendelscherm"
          },
          "sound": "Geluid",
          "sounds": {
            "default": "Hetzelfde als de meldingsinstellingen",
            "alarm": "Alarmsirene",
            "notification": "Meldingsgeluid",
            "vibrate": "Alleen trillen",
            "silent": "Stil"
          },
          "persistent": "Blijven staan tot afgehandeld",
          "repeatSound": "Het geluid herhalen tot geopend",
          "reset": "Standaardwaarden gebruiken"
        },
        "actionInput": {
          "title": "Alarmknoppen",
          "description": "Hoe deze telefoon Uitschakelen, Sirene stilzetten en Vals alarm vanuit een melding bevestigt. De PIN-code van het alarm is genoeg, zelfs vanaf het vergrendelscherm.",
          "noScreenLock": "Deze telefoon heeft geen schermvergrendeling, dus het PIN-toetsenbord wordt gebruikt totdat je er een instelt.",
          "methods": {
            "device_unlock": "Deze telefoon ontgrendelen (geen PIN-code)",
            "pin_keypad": "Pop-up met PIN-toetsenbord",
            "pin_reply": "De PIN-code in de melding typen"
          }
        },
        "receives": {
          "title": "Wat dit apparaat ontvangt",
          "description": "De eigenaar van elke telefoon kan dit aanpassen in de RUBISE app. Veiligheidsmeldingen en meldingen die jij als altijd aan markeert, kunnen niet worden uitgezet.",
          "loadFailed": "Kon deze lijst niet laden. Probeer het opnieuw.",
          "skipOwnActions": "Mijn eigen acties overslaan",
          "skipOwnActionsHelp": "Waarschuw dit apparaat niet wanneer het zelf het alarm in- of uitschakelde. Alarmen, SOS en fouten komen altijd door.",
          "reasons": {
            "groups": "Van {groups}",
            "direct": "Genoemd in de regel",
            "sensorRules": "Van de regels {rules}",
            "safety": "Altijd aan voor veiligheid",
            "admin": "Altijd aan (door jou ingesteld)",
            "opt_in": "Niet verstuurd naar de groepen; de eigenaar kan het aanzetten",
            "rule_off": "Uitgezet in de regels",
            "admins_only": "Alleen beheerders kunnen dit aanzetten",
            "not_offered": "Niet aangeboden aan dit apparaat"
          },
          "viaPerson": "als {{name}}"
        },
        "phoneSettings": {
          "title": "Deze telefoon past zijn eigen meldingsinstellingen toe",
          "upToDate": "Actueel met Home Assistant",
          "waiting": "Wacht tot de telefoon de laatste wijzigingen synchroniseert"
        }
      },
      "groupTab": "Groepen",
      "rules": "Regels",
      "reminder": "Herinnering",
      "enableNotifications": "Meldingen inschakelen",
      "enableNotificationsHelp": "Laat RUBISE Home Alarm meldingen naar de ingestelde bestemmingen sturen.",
      "noTargets": "Er zijn geen meldingsbestemmingen ingesteld.",
      "silent": "Stil",
      "vibrate": "Trillen",
      "sound": "Geluid",
      "sameAsNotificationMode": "Hetzelfde als de meldingsmodus",
      "customEventMeta": "Eigen gebeurtenis: {{event}}",
      "notificationLanguage": "Meldingstaal",
      "delivery": "Verzending",
      "deliveryHelp": "Deze bestemming verstuurt eigen gebeurtenissen in plaats van mobiele meldingen.",
      "notificationMode": "Meldingsmodus",
      "notificationModeHelp": "Bepaalt hoe dit apparaat meldingen ontvangt.",
      "escalation": "Escalatie",
      "escalationHelp": "Herhaal meldingen zolang het alarm actief blijft.",
      "repeatInterval": "Herhalingsinterval (seconden)",
      "maxRepeats": "Maximaal aantal herhalingen",
      "maxRepeatsHelp": "0 = herhalen totdat het alarm niet meer actief is.",
      "escalationOverride": "Escalatiemodus",
      "virtualAllHelp": "Virtuele groep met elk ingeschakeld meldingsapparaat.",
      "builtInGroupHelp": "Ingebouwde groep die door RUBISE Home Alarm wordt beheerd.",
      "customGroupHelp": "Eigen groep van meldingsbestemmingen.",
      "noDevices": "Geen apparaten.",
      "noEnabledDevices": "Geen ingeschakelde apparaten.",
      "customGroups": "Eigen groepen",
      "customGroupsHelp": "Maak herbruikbare meldingsgroepen voor regels.",
      "addGroup": "Groep toevoegen",
      "editGroup": "Groep bewerken",
      "addNotificationGroup": "Meldingsgroep toevoegen",
      "groupName": "Naam van de groep",
      "groupNameRequired": "De naam van de groep is verplicht.",
      "internalKey": "Interne sleutel",
      "builtInFixedKey": "Deze ingebouwde groep gebruikt een vaste sleutel.",
      "members": "Leden",
      "noTargetsConfigured": "Geen bestemmingen ingesteld.",
      "nobody": "Niemand",
      "ruleHelp": "Kies welke groepen of apparaten elk soort gebeurtenis ontvangen.",
      "disabled": "uitgeschakeld",
      "enabled": "ingeschakeld",
      "notifyGroups": "Groepen waarschuwen",
      "stillTriggeredReminder": "Herinnering voor aanhoudende activiteit na activering",
      "stillTriggeredReminderHelp": "Stuur na de wachttijd een herinnering zolang het alarm geactiveerd blijft. Laat nieuwe sensoractiviteit vereist voor herinneringen met activiteitspoort, of zet dit uit voor timerherinneringen.",
      "requireNewSensorEvent": "Nieuwe sensoractiviteit vereisen",
      "requireNewSensorEventHelp": "Als dit aan staat, worden herinneringen pas verstuurd nadat er na de wachttijd nieuwe sensoractiviteit is. Zet dit uit om herinneringen op timerbasis te versturen zolang het alarm geactiveerd blijft.",
      "useWatchdogDelay": "Alarmduur als wachttijd gebruiken",
      "useWatchdogDelayHelp": "Gebruik de alarmduur van de ingeschakelde modus als wachttijd voor de activiteitsherinnering.",
      "customDelay": "Wachttijd voor activiteitsherinnering (seconden)",
      "eventTypes": {
        "alarm_triggered": "Alarm geactiveerd",
        "alarm_armed": "Alarm ingeschakeld",
        "alarm_disarmed": "Alarm uitgeschakeld",
        "failed_pin": "Mislukte PIN-code",
        "locked_out": "Account vergrendeld",
        "sensor_anomaly": "Sensoranomalie",
        "sos_triggered": "SOS / dwang",
        "entry_delay_started": "Ingangsvertraging gestart",
        "alarm_still_triggered_reminder": "Alarm nog geactiveerd (herinnering)",
        "sensor_offline": "Sensor offline",
        "sensor_battery_low": "Batterij van sensor bijna leeg",
        "sensor_tamper": "Sabotage aan sensor",
        "sensor_alert": "Sensormeldingen",
        "armed_with_open_sensors": "Ingeschakeld met open sensoren"
      },
      "groups": {
        "builtin": {
          "all": "Alle apparaten",
          "securityAdmin": "Beveiligingsbeheerder"
        }
      },
      "notifyGroupsLabel": "Groepen waarschuwen",
      "modes": {
        "silent": "Stil",
        "vibrate": "Trillen",
        "sound": "Geluid"
      },
      "messageEditor": {
        "title": "Berichteneditor",
        "description": "Pas titels en berichten van meldingen aan. Sjablonen kunnen globaal per taal of voor een specifiek meldingsapparaat worden overschreven. Als een eigen sjabloon ongeldig is, valt RUBISE terug op veilige standaardwaarden, zodat meldingen nooit worden geblokkeerd.",
        "enableCustomTemplates": "Eigen berichtsjablonen inschakelen",
        "enableCustomTemplatesHelp": "Als dit is uitgeschakeld, gebruikt RUBISE voor elke melding de ingebouwde standaardwaarden van de taal.",
        "language": {
          "label": "Taal",
          "devicesUsing": "{count} apparaat/apparaten gebruiken deze meldingstaal.",
          "impact": "Wijzigingen hier gelden voor {count} apparaat/apparaten, tenzij ze een eigen apparaatoverschrijving hebben."
        },
        "eventType": {
          "label": "Soort gebeurtenis",
          "defaultDescription": "Sjabloon voor deze meldingsgebeurtenis."
        },
        "editor": "Sjabloon",
        "titleField": "Titel",
        "messageField": "Bericht",
        "subtitleField": "Ondertitel",
        "imageField": "Meldingsafbeelding",
        "imageHelp": "Optioneel Home Assistant-pad dat begint met /api/ of /local/. RUBISE downloadt één afbeelding rechtstreeks met het ingelogde account; omleidingen, niet-ondersteunde typen en bestanden groter dan 2 MB worden geweigerd.",
        "imagePreview": "Afbeelding: {path}",
        "advancedActions": "Optionele actielabels",
        "primaryAction": "Label van primaire actie",
        "secondaryAction": "Label van secundaire actie",
        "actionLabelsHelp": "Actielabels worden opgeslagen voor ondersteunde meldingsplatforms. Laat leeg om de standaardwaarden over te nemen.",
        "placeholders": {
          "title": "Beschikbare variabelen",
          "description": "Klik op een variabele om die te kopiëren. Alleen de vermelde variabelen zijn toegestaan; onbekende of onveilige variabelen worden bij de validatie geweigerd. Gebruik vertaalde labelvariabelen zoals {mode_label}, {alarm_state_label} en {severity_label} voor tekst die ontvangers goed begrijpen.",
          "translatedLabels": "Vertaalde labels",
          "translatedLabelsHelp": "Gebruik deze voor alarmstatussen, modi, ernst, sensortypen, bronnen, acties, resultaten en redenen in de geselecteerde meldingstaal.",
          "namesAndIds": "Namen en ID's",
          "namesAndIdsHelp": "Namen en identificatoren uit de gebeurtenis, zoals gegevens over sensor, zone, gebruiker, incident, regel of schema.",
          "timing": "Timing",
          "timingHelp": "Leesbare tijdvariabelen zoals {duration_text} en {remaining_text} worden gelokaliseerd voor de geselecteerde meldingstaal.",
          "rawAdvanced": "Ruwe geavanceerde waarden",
          "rawAdvancedHelp": "Ruwe variabelen kunnen nuttig zijn voor diagnostiek of externe automatiseringen, maar kunnen opgeslagen id's zoals armed_home tonen.",
          "other": "Andere variabelen",
          "otherHelp": "Aanvullende veilige waarden die deze meldingsgebeurtenis ondersteunt."
        },
        "preview": {
          "title": "Voorbeeld",
          "action": "Voorbeeld van bericht",
          "ok": "Voorbeeld OK",
          "invalid": "Ongeldig sjabloon"
        },
        "defaultPreview": "Standaard van de taal",
        "customPreview": "Voorbeeld van eigen tekst",
        "resetEvent": "Gebeurtenis resetten",
        "resetLanguage": "Taal resetten",
        "resetAll": "Alle sjablonen resetten",
        "sendTest": "Test versturen",
        "testTarget": "Testbestemming",
        "selectTarget": "Kies een apparaat of groep",
        "testHelp": "Stuurt een testmelding met voorbeeldgegevens van de gebeurtenis. Routering en ernstgedrag blijven ongewijzigd.",
        "testSent": "Testmelding verstuurd.",
        "saved": "Meldingssjabloon opgeslagen.",
        "futureReady": "Dit soort gebeurtenis is beschikbaar voor sjablonen, maar wordt door de huidige pijplijn mogelijk nog niet uitgezonden.",
        "emergencyWarning": "SOS-, dwang- en alarmgeactiveerd-berichten zijn noodberichten. Houd ze duidelijk en herkenbaar.",
        "fallback": {
          "custom": "Eigen sjabloon in gebruik",
          "languageDefault": "Taalstandaard in gebruik",
          "englishDefault": "Engelse standaard in gebruik",
          "hardcoded": "Noodterugvaloptie in gebruik"
        },
        "validation": {
          "empty_required": "Dit veld is verplicht voor deze noodgebeurtenis",
          "unsupported_syntax": "Alleen eenvoudige {name}-variabelen worden ondersteund. Haakjes, vierkante haken, | en ; zijn niet toegestaan.",
          "invalid_media_path": "Gebruik een veilig Home Assistant-afbeeldingspad met /api/ of /local/",
          "media_placeholders_not_supported": "Afbeeldingspaden mogen geen variabelen bevatten",
          "unknown_placeholder": "Onbekende variabele",
          "sensitive_placeholder": "Gevoelige variabelen zijn niet toegestaan",
          "too_long": "De tekst is te lang",
          "missing_recommended_placeholder": "Aanbevolen variabele ontbreekt",
          "critical_terms_missing": "Noodsjablonen moeten het soort noodgeval duidelijk noemen",
          "target_required": "Kies een testbestemming",
          "save_failed": "Opslaan mislukt",
          "preview_failed": "Voorbeeld mislukt",
          "test_failed": "Test mislukt",
          "invalid": "Ongeldig sjabloon",
          "errorTitle": "Sjabloonfout",
          "raw_duration_seconds": "Dit gebruikt ruwe seconden. Gebruik {duration_text} of {remaining_text} voor een natuurlijker melding.",
          "raw_enum_placeholder": "Deze variabele voegt een interne waarde in. Gebruik de bijbehorende *_label-variabele voor vertaalde meldingstekst."
        },
        "importExport": "Import / export",
        "importExportHelp": "Exporteer alleen eigen overschrijvingen. Imports worden gevalideerd voordat ze de huidige overschrijvingen vervangen.",
        "exportTemplates": "Sjablonen exporteren",
        "importTemplates": "Sjablonen importeren",
        "importJson": "Sjabloon-JSON",
        "importInvalidJson": "De import van sjablonen moet geldige JSON zijn.",
        "importFailed": "Import van sjablonen mislukt.",
        "importSucceeded": "Import van sjablonen voltooid.",
        "loadFailed": "De meldingssjablonen konden niet worden geladen.",
        "updateFailed": "De meldingssjablonen konden niet worden bijgewerkt.",
        "resetFailed": "De meldingssjablonen konden niet worden gereset.",
        "exportFailed": "Export van sjablonen mislukt.",
        "scope": {
          "label": "Bereik van bewerking",
          "language": "Taal",
          "device": "Apparaat"
        },
        "device": {
          "label": "Apparaat",
          "fallback": "Taal van het apparaat: {language}. Terugval: apparaatoverschrijving, dan taaloverschrijving, dan taalstandaard, dan Engelse standaard.",
          "inheritsLanguage": "Dit apparaat neemt momenteel het eigen sjabloon voor {language} over totdat je een apparaatoverschrijving opslaat."
        },
        "titleTemplate": {
          "label": "Titelsjabloon"
        },
        "bodyTemplate": {
          "label": "Berichtsjabloon"
        },
        "resetDevice": "Apparaat resetten",
        "fallbackChain": "Apparaatoverschrijving -> taaloverschrijving -> taalstandaard -> Engelse standaard -> noodterugvaloptie",
        "statusHelp": "Het geselecteerde sjabloon volgt automatisch de terugvalketen. Ongeldige eigen tekst wordt bij de verzending genegeerd.",
        "actions": {
          "save": "Overschrijving opslaan",
          "reset": "Terugzetten naar standaard",
          "test": "Testmelding versturen",
          "import": "Sjablonen importeren",
          "export": "Sjablonen exporteren",
          "saveLanguageOverride": "Taaloverschrijving opslaan",
          "saveDeviceOverride": "Apparaatoverschrijving opslaan",
          "resetThisEvent": "Deze gebeurtenis resetten",
          "resetSelectedLanguage": "Geselecteerde taal resetten",
          "resetSelectedDevice": "Geselecteerd apparaat resetten",
          "resetAllCustomTemplates": "Alle eigen sjablonen resetten"
        },
        "status": {
          "usingDefault": "Standaard in gebruik",
          "languageOverride": "Eigen taaloverschrijving actief",
          "deviceOverride": "Eigen apparaatoverschrijving actief",
          "deviceAndLanguageOverride": "Apparaatoverschrijving actief; er bestaat ook een taaloverschrijving",
          "inheritsLanguageOverride": "Taaloverschrijving wordt overgenomen",
          "invalidIgnored": "Ongeldige overschrijving genegeerd",
          "unsavedChanges": "Niet-opgeslagen wijzigingen",
          "languageOverrideActive": "Eigen taaloverschrijving actief",
          "deviceOverrideActive": "Eigen apparaatoverschrijving actief",
          "languageOverrideAvailable": "Taaloverschrijving beschikbaar"
        },
        "errors": {
          "unknownPlaceholder": "Onbekende variabele",
          "noDevices": "Er zijn nog geen meldingsapparaten ingesteld. Voeg een meldingsapparaat toe voordat je apparaatspecifieke berichtoverschrijvingen maakt.",
          "saveFailed": "Opslaan mislukt",
          "previewFailed": "Voorbeeld mislukt"
        },
        "confirmReset": {
          "title": "Meldingssjabloon resetten?",
          "body": "Deze overschrijving terugzetten naar de overgenomen standaard? De verzending blijft de terugvalketen gebruiken.",
          "allBody": "Alle eigen meldingssjablonen resetten? De ingebouwde standaardwaarden van de taal blijven behouden."
        },
        "mode": {
          "languageTemplates": "Taalsjablonen",
          "deviceTemplates": "Apparaatsjablonen"
        },
        "languageList": {
          "title": "Taalsjablonen",
          "deviceCount": "{count} apparaat/apparaten",
          "customCount": "{count} eigen sjabloon/sjablonen",
          "usingDefaults": "Standaardwaarden in gebruik"
        },
        "deviceList": {
          "title": "Apparaatsjablonen",
          "customCount": "{count} apparaatoverschrijving(en)",
          "usingInherited": "Taal-/standaardsjablonen in gebruik"
        },
        "inheritedPreview": "Overgenomen terugvaloptie",
        "devicePreview": "Voorbeeld van eigen apparaattekst",
        "resetOptions": "Opties voor resetten",
        "resetOptionsHelp": "Resetacties verwijderen alleen eigen overschrijvingen. De ingebouwde standaardwaarden en de auditveilige terugvaloptie blijven beschikbaar.",
        "fallbackOrder": {
          "title": "Terugvalvolgorde",
          "view": "Terugvalvolgorde bekijken",
          "deviceOverride": "Apparaatoverschrijving",
          "languageOverride": "Taaloverschrijving",
          "languageDefault": "Taalstandaard",
          "englishDefault": "Engelse standaard",
          "emergencyFallback": "Noodterugvaloptie"
        },
        "warnings": {
          "title": "Sjabloonwaarschuwing",
          "saveAnyway": "Toch opslaan",
          "ignoreForTemplate": "Negeren voor dit sjabloon",
          "insertPlaceholder": "{placeholder} invoegen",
          "missingPlaceholder": {
            "title": "Aanbevolen variabele ontbreekt: {placeholder}",
            "description": "Deze variabele voegt de vertaalde alarmstatus of gebeurteniswaarde van RUBISE in, zoals Geactiveerd, Ingeschakeld (thuis) of Uitgeschakeld. Het kan ontvangers helpen te begrijpen wat de melding veroorzaakte, maar je mag hem weglaten als je eigen formulering duidelijker is."
          },
          "emergencyClarity": {
            "title": "Waarschuwing over duidelijkheid bij nood",
            "description": "Deze melding wordt gebruikt voor SOS, dwang, paniek of noodsituaties. Maak het soort noodgeval duidelijk voor de ontvanger. Je kunt {incident_type}, {source}, {time} of je eigen duidelijke bewoording in deze taal gebruiken."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} toont de opgeslagen waarde, geen vertaalde tekst",
            "description": "Dit voegt de interne waarde in, zoals armed_home. Gebruik {replacement} wanneer ontvangers tekst in hun meldingstaal moeten zien."
          }
        },
        "stateLabels": {
          "title": "Statuslabels",
          "description": "{alarm_state_label}, {mode_label} en {severity_label} gebruiken de vertaalde labels van RUBISE voor de geselecteerde meldingstaal. Ruwe variabelen zoals {mode} blijven beschikbaar voor geavanceerde of diagnostische sjablonen.",
          "triggered": "Geactiveerd",
          "armedHome": "Ingeschakeld (thuis)",
          "armedAway": "Ingeschakeld (afwezig)",
          "disarmed": "Uitgeschakeld",
          "pending": "In afwachting",
          "sosTriggered": "SOS / Dwang geactiveerd",
          "sosCleared": "SOS / Dwang afgesloten"
        },
        "unsaved": {
          "title": "Niet-opgeslagen sjabloonwijzigingen",
          "body": "Je hebt niet-opgeslagen sjabloonwijzigingen. Sla ze op, gooi ze weg of annuleer om verder te bewerken.",
          "save": "Opslaan",
          "discard": "Weggooien",
          "cancel": "Annuleren"
        },
        "actionLabels": {
          "acknowledge": "Bevestigen",
          "arm": "Inschakelen",
          "arm_now": "Nu inschakelen",
          "clear": "Afsluiten",
          "clear_with_pin": "Afsluiten met PIN-code",
          "disarm": "Uitschakelen",
          "disarm_with_pin": "Uitschakelen met PIN-code",
          "false_alarm": "Vals alarm",
          "false_alarm_with_pin": "Vals alarm (PIN)",
          "open": "Actie openen",
          "open_rubise": "RUBISE openen",
          "silence": "Actie stilzetten",
          "silence_siren": "Sirene stilzetten",
          "silence_siren_with_pin": "Sirene stilzetten (PIN)"
        },
        "delivery": {
          "title": "Verzendgedrag",
          "description": "Kies hoe deze gebeurtenis wordt verzonden. Dit bepaalt stil, trillen, geluid en volume-overschrijving, niet de berichttekst.",
          "resolved": "Bepaalde verzending: {behavior} van {source}.",
          "preview": "Verzending: {behavior} van {source}.",
          "guideTitle": "Gids voor verzendgedrag",
          "guide": "Gebeurtenisstandaard behoudt het aanbevolen gedrag van RUBISE voor het geselecteerde soort melding. Apparaatstandaard gebruikt de standaardmodus Stil, Trillen of Geluid van elk doelapparaat. Ernstopties gebruiken de tabel met ernstgedrag van dat apparaat en kunnen volume-overschrijving gebruiken als het apparaat dat toestaat.",
          "options": {
            "inherit": "Gebeurtenisstandaard gebruiken",
            "device_default": "Standaardmodus van het apparaat gebruiken",
            "info": "Info",
            "warning": "Waarschuwing",
            "critical": "Kritiek",
            "emergency": "Noodgeval",
            "rule_severity": "Ernst van de regel gebruiken"
          },
          "optionDescriptions": {
            "inherit": "Gebruik het standaard verzendgedrag van RUBISE voor dit soort gebeurtenis.",
            "device_default": "Gebruik de standaard meldingsmodus van elk doelapparaat. Dit is het normale pad voor de alarmlevenscyclus.",
            "info": "Verzenden als Info met het ernstgedrag Info van elk apparaat.",
            "warning": "Verzenden als Waarschuwing met het ernstgedrag Waarschuwing van elk apparaat.",
            "critical": "Verzenden als Kritiek met het ernstgedrag Kritiek van elk apparaat.",
            "emergency": "Verzenden als Noodgeval met het ernstgedrag Noodgeval van elk apparaat.",
            "rule_severity": "Gebruik de ernst uit de regel voor sensormeldingen of de gebeurteniscontext."
          },
          "sources": {
            "runtime_override": "overschrijving van voorbeeld",
            "device_override": "apparaatoverschrijving",
            "language_override": "taaloverschrijving",
            "event_default": "gebeurtenisstandaard",
            "safe_fallback": "veilige terugvaloptie"
          },
          "testResult": "De laatste test gebruikte {behavior} van {source}. Effectieve modus: {mode}. Volume-overschrijving: {override}.",
          "ruleSeverityUnavailable": "De ernst van de regel wordt alleen getoond voor soorten meldingen met een regel- of gebeurtenisernst, zoals Sensormeldingen.",
          "recommendations": {
            "general": "Gebruik de gebeurtenisstandaard, tenzij deze gebeurtenis een bewuste overschrijving van de verzending nodig heeft.",
            "alarm": "Aanbevolen voor gebeurtenissen in de alarmlevenscyclus: Standaardmodus van het apparaat gebruiken, zodat alarmmeldingen de standaard meldingsmodus van elk apparaat volgen.",
            "sos": "Aanbevolen voor SOS- / dwanggebeurtenissen: ernst Noodgeval, tenzij een beleid voor stille dwang de verzending bewust stil houdt.",
            "sensorAlert": "Aanbevolen voor Sensormeldingen: Ernst van de regel gebruiken, zodat elke meldingsregel bepaalt of de melding info, waarschuwing, kritiek of noodgeval is."
          },
          "selected": "Geselecteerd: {behavior}",
          "useEventDefaultWithValue": "Gebeurtenisstandaard gebruiken · {behavior}",
          "useInheritedWithValue": "Overgenomen gedrag gebruiken · {behavior} van {source}",
          "fromSource": "{behavior} van {source}",
          "effective": "Effectief: {behavior}",
          "sourceLabel": "Bron: {source}",
          "behavior": {
            "inherit": "Overgenomen gedrag",
            "device_default": "Standaardmodus van het apparaat",
            "info": "Info",
            "warning": "Waarschuwing",
            "critical": "Kritiek",
            "emergency": "Noodgeval",
            "rule_severity": "Ernst van de regel"
          },
          "source": {
            "runtime_override": "Overschrijving van voorbeeld",
            "device_override": "Apparaatoverschrijving",
            "language_override": "Taaloverschrijving",
            "event_default": "Gebeurtenisstandaard",
            "rule_severity": "Regel voor sensormeldingen",
            "safe_fallback": "Veilige terugvaloptie",
            "invalid_fallback": "Ongeldige terugvaloptie",
            "languageOverrideNamed": "Taaloverschrijving voor {language}",
            "deviceOverrideNamed": "Apparaatoverschrijving voor {device}"
          },
          "receipts": {
            "title": "Ontvangstbevestiging van Companion",
            "description": "Vraag de Home Assistant Companion App te bevestigen dat deze melding het mobiele apparaat heeft bereikt. Niet-ondersteunde bestemmingen tonen nog steeds alleen dat Home Assistant het heeft geaccepteerd.",
            "inherit": "Apparaat- en geschiedenisinstellingen gebruiken",
            "request": "Ontvangstbevestiging aanvragen",
            "disabled": "Geen ontvangstbevestiging aanvragen"
          },
          "modeSeverityInheritance": "Voor Alarm geactiveerd en Herinnering bij aanhoudend alarm gebruikt Overnemen de ernst van de ingeschakelde modus die bij het begin van het incident is vastgelegd. Een expliciete keuze in de Berichteneditor gaat voor; expliciet Apparaatstandaard kiezen omzeilt de ernst van de modus."
        },
        "testFailed": "De testmelding kon niet worden verstuurd.",
        "rubise": {
          "deviceDeliveryNote": "Deze telefoon gebruikt de RUBISE-app. Titel, tekst en knoplabels worden getoond zoals je ze schrijft. De ernst kiest alleen tussen kritiek en noodgeval; geluid, trillen en volume-overschrijving gelden alleen voor telefoons met de Companion-app.",
          "companionBehavior": "Volgt het gekozen gedrag: geluid, trillen, meldingskanaal en volume-overschrijving, voor zover het apparaat dat toestaat.",
          "appBehavior": "Toont je titel, tekst en knoppen. Alarm-, SOS- en dwangmeldingen gebruiken altijd het alarmkanaal, de ernst kiest tussen kritiek en noodgeval, en dwang blijft stil. De meldingsinstellingen van de telefoon zelf kunnen meldingen discreter maken.",
          "lengthHint": "Bij verzending via de cloud tonen telefoons met de RUBISE-app tot 128 bytes titel en 512 bytes tekst.",
          "actionLengthHint": "Bij verzending via de cloud tonen telefoons met de RUBISE-app tot 40 tekens per knoplabel.",
          "titleCut": "Deze titel is langer dan 128 bytes en wordt bij verzending via de cloud ingekort.",
          "bodyCut": "Deze tekst is langer dan 512 bytes en wordt bij verzending via de cloud ingekort.",
          "speechNote": "Uitgesproken meldingen die geen namen mogen noemen, gebruiken je tekst alleen als die geen plaatsaanduiders voor persoon, sensor of zone bevat. Anders gebruiken ze de standaardformulering.",
          "lockScreenNote": "Als een telefoon de details van meldingen op het vergrendelscherm verbergt, toont de RUBISE-app daar zijn algemene tekst in plaats van dit bericht.",
          "previewTitle": "Voorbeeld van de RUBISE-app: {{device}}",
          "previewSeverity": "Getoond als: {{severity}}",
          "severity": {
            "emergency": "Noodgeval (alarmkanaal)",
            "critical": "Kritiek (alarmkanaal)",
            "high": "Hoge prioriteit",
            "app_default": "App-standaard"
          }
        },
        "textFallback": "Zonder eigen tekst gebruikt deze gebeurtenis jouw tekst voor \"{{event}}\"."
      },
      "messageEvents": {
        "alarmTriggered": "Alarm geactiveerd",
        "alarmDisarmed": "Alarm uitgeschakeld",
        "alarmArmed": "Alarm ingeschakeld",
        "alarmArmedHome": "Thuis inschakelen",
        "alarmArmedAway": "Afwezig inschakelen",
        "alarmArmedNight": "Nacht inschakelen",
        "alarmArmedVacation": "Vakantie inschakelen",
        "alarmArmedCustomBypass": "Aangepaste bypass inschakelen",
        "alarmPending": "Alarm in afwachting",
        "entryDelay": "Ingangsvertraging",
        "exitDelay": "Uitgangsvertraging",
        "invalidPin": "Ongeldige PIN-code",
        "failedPin": "Mislukte PIN-code",
        "pinLockout": "PIN-vergrendeling",
        "lockedOut": "Systeemvergrendeling",
        "sensorAlert": "Sensormelding",
        "zoneAlert": "Zonemelding",
        "sosIncidentCreated": "SOS-incident aangemaakt",
        "sosIncidentCleared": "SOS-incident afgesloten",
        "duressIncidentCreated": "Dwangincident aangemaakt",
        "duressIncidentCleared": "Dwangincident afgesloten",
        "sosTriggered": "SOS / dwang geactiveerd",
        "reminderAlarmActive": "Herinnering: alarm nog actief",
        "alarmStillActive": "Alarm nog actief",
        "reminderSensorOpen": "Herinnering: sensor nog open",
        "sensorAnomaly": "Sensoranomalie",
        "rfBridgeSensorEvent": "Sensorgebeurtenis van de RF Bridge",
        "rfBridgeWarning": "Waarschuwing van de RF Bridge",
        "esphomePanelCommandResult": "Resultaat van opdracht van ESPHome-paneel",
        "vacationScheduleRun": "Uitvoering van vakantieschema",
        "alarmSchedulerRun": "Uitvoering van alarmplanner",
        "actionScheduleRun": "Uitvoering van actieschema",
        "alarmEscalation": "Alarmescalatie",
        "sosEscalation": "SOS-escalatie",
        "duressEscalation": "Dwangescalatie",
        "alarmTriggeredActionable": "Alarm geactiveerd met acties",
        "sosIncidentCreatedActionable": "SOS-incident aangemaakt met acties",
        "duressIncidentCreatedActionable": "Dwangincident aangemaakt met acties",
        "notificationActionResult": "Resultaat van meldingsactie",
        "alarmActionDisarmAccepted": "Uitschakelen van alarm geaccepteerd",
        "alarmActionDisarmRejected": "Uitschakelen van alarm geweigerd",
        "sosActionClearAccepted": "SOS afsluiten geaccepteerd",
        "sosActionClearRejected": "SOS afsluiten geweigerd",
        "sosActionAcknowledgeAccepted": "SOS bevestigen geaccepteerd",
        "sosActionAcknowledgeRejected": "SOS bevestigen geweigerd",
        "notificationActionExpired": "Meldingsactie verlopen",
        "notificationActionNoLongerApplies": "Meldingsactie is niet meer van toepassing",
        "alarmStillTriggeredReminder": "Herinnering: alarm nog geactiveerd",
        "alarmStillTriggeredReminderActionable": "Herinnering: alarm nog geactiveerd, met acties",
        "sosStillActiveReminder": "Herinnering: SOS nog actief",
        "sosStillActiveReminderActionable": "Herinnering: SOS nog actief, met acties",
        "duressStillActiveReminder": "Herinnering: dwang nog actief",
        "duressStillActiveReminderActionable": "Herinnering: dwang nog actief, met acties",
        "entryDelayStarted": "Ingangsvertraging gestart",
        "entryDelayStartedActionable": "Ingangsvertraging gestart met acties",
        "entryDelayActionDisarmAccepted": "Uitschakelen tijdens ingangsvertraging geaccepteerd",
        "entryDelayActionDisarmRejected": "Uitschakelen tijdens ingangsvertraging geweigerd",
        "phoneDepartureQuickArmPrompt": "Prompt voor Snel inschakelen bij vertrek van de telefoon",
        "smartArmConfirmation": "Bevestiging van slim inschakelen",
        "phoneDepartureArmSuccess": "Inschakelen bij vertrek van de telefoon geslaagd",
        "phoneDepartureArmBlocked": "Inschakelen bij vertrek van de telefoon geblokkeerd",
        "phoneDepartureArmFailed": "Inschakelen bij vertrek van de telefoon mislukt",
        "phoneDepartureArmSkipped": "Inschakelen bij vertrek van de telefoon overgeslagen",
        "armRequestAlreadyArmed": "Verzoek om in te schakelen terwijl al ingeschakeld",
        "sensorTamper": "Sabotage aan sensor",
        "sensorOffline": "Sensor offline",
        "sensorBatteryLow": "Batterij van sensor bijna leeg",
        "alarmActionSilenceAccepted": "Sirene stilzetten geaccepteerd",
        "alarmActionSilenceRejected": "Sirene stilzetten geweigerd",
        "armedWithOpenSensors": "Ingeschakeld met open sensoren",
        "userAbsenceStarted": "Afwezigheid gestart",
        "userAbsenceEnded": "Afwezigheid beëindigd",
        "tagUsed": "Tag gebruikt"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Verstuurd wanneer het alarm de status geactiveerd krijgt.",
        "alarm_disarmed": "Verstuurd wanneer het alarm wordt uitgeschakeld.",
        "alarm_armed": "Verstuurd wanneer het alarm wordt ingeschakeld.",
        "alarm_armed_home": "Verstuurd wanneer de modus Thuis wordt ingeschakeld.",
        "alarm_armed_away": "Verstuurd wanneer de modus Afwezig wordt ingeschakeld.",
        "alarm_armed_night": "Verstuurd wanneer de modus Nacht wordt ingeschakeld.",
        "alarm_armed_vacation": "Verstuurd wanneer de modus Vakantie wordt ingeschakeld.",
        "alarm_armed_custom_bypass": "Verstuurd wanneer de modus Aangepaste bypass wordt ingeschakeld.",
        "alarm_pending": "Verstuurd tijdens de ingangs- of uitgangsvertraging.",
        "entry_delay": "Verstuurd wanneer de ingangsvertraging begint.",
        "exit_delay": "Verstuurd wanneer de uitgangsvertraging begint.",
        "invalid_pin": "Verstuurd wanneer een ongeldige PIN-code wordt ingevoerd.",
        "failed_pin": "Verstuurd wanneer een PIN-poging mislukt.",
        "pin_lockout": "Verstuurd wanneer de PIN-vergrendeling actief is.",
        "locked_out": "Verstuurd wanneer het systeem is vergrendeld.",
        "sensor_alert": "Verstuurd wanneer een regel voor sensormeldingen wordt geactiveerd.",
        "zone_alert": "Verstuurd wanneer een regel voor zonemeldingen wordt geactiveerd.",
        "sos_incident_created": "Verstuurd wanneer een SOS-noodincident wordt aangemaakt.",
        "sos_incident_cleared": "Verstuurd wanneer een SOS-incident wordt afgesloten.",
        "duress_incident_created": "Verstuurd wanneer een dwang-PIN-code of dwangbron wordt gebruikt.",
        "duress_incident_cleared": "Verstuurd wanneer een dwangincident wordt afgesloten.",
        "sos_triggered": "Verstuurd wanneer SOS of dwang wordt geactiveerd.",
        "reminder_alarm_active": "Verstuurd wanneer het alarm nog actief is en herinneringen zijn ingeschakeld.",
        "alarm_still_active": "Verstuurd zolang het alarm actief blijft.",
        "reminder_sensor_open": "Verstuurd wanneer een bewaakte sensor open blijft.",
        "sensor_anomaly": "Verstuurd wanneer RUBISE een sensoranomalie meldt.",
        "rf_bridge_sensor_event": "Verstuurd voor meldingen over activiteit van RF Bridge-sensoren.",
        "rf_bridge_warning": "Verstuurd voor waarschuwingsmeldingen van de RF Bridge.",
        "esphome_panel_command_result": "Verstuurd wanneer een opdracht van een ESPHome-paneel een resultaat meldt.",
        "vacation_schedule_run": "Verstuurd wanneer een vakantieschema wordt uitgevoerd.",
        "alarm_scheduler_run": "Verstuurd wanneer een alarmschema wordt uitgevoerd.",
        "action_schedule_run": "Verstuurd wanneer een actieschema wordt uitgevoerd.",
        "alarm_escalation": "Verstuurd wanneer de alarmescalatie start nadat het alarm geactiveerd bleef.",
        "sos_escalation": "Verstuurd wanneer de SOS-escalatie start nadat een incident actief bleef.",
        "duress_escalation": "Verstuurd wanneer de dwangescalatie start nadat een dwangincident actief bleef.",
        "alarm_triggered_actionable": "Verstuurd wanneer het alarm de status geactiveerd krijgt en actieknoppen zijn ingeschakeld.",
        "sos_incident_created_actionable": "Verstuurd wanneer een SOS-noodincident wordt aangemaakt en actieknoppen zijn ingeschakeld.",
        "duress_incident_created_actionable": "Verstuurd wanneer een dwangincident wordt aangemaakt en actieknoppen zijn ingeschakeld.",
        "notification_action_result": "Verstuurd nadat een meldingsactie is geaccepteerd of geweigerd.",
        "alarm_action_disarm_accepted": "Verstuurd naar het handelende apparaat wanneer uitschakelen vanuit een melding slaagt.",
        "alarm_action_disarm_rejected": "Verstuurd naar het handelende apparaat wanneer uitschakelen vanuit een melding wordt geweigerd.",
        "sos_action_clear_accepted": "Verstuurd naar het handelende apparaat wanneer het afsluiten van SOS slaagt.",
        "sos_action_clear_rejected": "Verstuurd naar het handelende apparaat wanneer het afsluiten van SOS wordt geweigerd.",
        "sos_action_acknowledge_accepted": "Verstuurd naar het handelende apparaat wanneer het bevestigen van SOS slaagt.",
        "sos_action_acknowledge_rejected": "Verstuurd naar het handelende apparaat wanneer het bevestigen van SOS wordt geweigerd.",
        "notification_action_expired": "Verstuurd wanneer een meldingsactie zonder PIN-code is verlopen.",
        "notification_action_no_longer_applies": "Verstuurd wanneer een meldingsactie niet meer overeenkomt met de huidige alarm- of incidentstatus.",
        "alarm_still_triggered_reminder": "Verstuurd wanneer het alarm geactiveerd blijft en herinneringsmeldingen zijn ingeschakeld.",
        "alarm_still_triggered_reminder_actionable": "Verstuurd wanneer het alarm geactiveerd blijft en herinneringsmeldingen actieknoppen bevatten.",
        "sos_still_active_reminder": "Verstuurd wanneer een SOS-incident actief blijft en herinneringsmeldingen zijn ingeschakeld.",
        "sos_still_active_reminder_actionable": "Verstuurd wanneer een SOS-incident actief blijft en herinneringsmeldingen actieknoppen bevatten.",
        "duress_still_active_reminder": "Verstuurd wanneer een dwangincident actief blijft en herinneringsmeldingen zijn ingeschakeld.",
        "duress_still_active_reminder_actionable": "Verstuurd wanneer een dwangincident actief blijft en herinneringsmeldingen actieknoppen bevatten.",
        "entry_delay_started": "Verstuurd wanneer een beschermde sensor de ingangsvertraging start voordat het alarm volledig wordt geactiveerd.",
        "entry_delay_started_actionable": "Verstuurd wanneer de ingangsvertraging begint en actieknoppen zijn ingeschakeld.",
        "entry_delay_action_disarm_accepted": "Verstuurd naar het handelende apparaat wanneer uitschakelen tijdens de ingangsvertraging slaagt.",
        "entry_delay_action_disarm_rejected": "Verstuurd naar het handelende apparaat wanneer uitschakelen tijdens de ingangsvertraging wordt geweigerd.",
        "phone_departure_quick_arm_prompt": "Verstuurd naar het ingestelde vertrekapparaat wanneer een profiel om goedkeuring voor Snel inschakelen vraagt.",
        "smart_arm_confirmation": "Verstuurd naar telefoons die mogen inschakelen wanneer een trigger voor slim inschakelen bevestiging vereist.",
        "phone_departure_arm_success": "Verstuurd wanneer een verzoek om in te schakelen bij vertrek van de telefoon slaagt.",
        "phone_departure_arm_blocked": "Verstuurd wanneer een verzoek om in te schakelen bij vertrek van de telefoon wordt geblokkeerd, bijvoorbeeld omdat het alarm al is ingeschakeld.",
        "phone_departure_arm_failed": "Verstuurd wanneer een verzoek om in te schakelen bij vertrek van de telefoon de normale validatie niet doorstaat.",
        "phone_departure_arm_skipped": "Verstuurd wanneer een profiel voor vertrek van de telefoon het inschakelen of de prompt bewust overslaat.",
        "arm_request_already_armed": "Verstuurd wanneer een verzoek om in te schakelen wordt geweigerd omdat het alarm al is ingeschakeld.",
        "sensor_tamper": "Verstuurd wanneer een MQTT-sensor sabotage meldt.",
        "sensor_battery_low": "Verstuurd wanneer een MQTT-sensor een lege batterij meldt.",
        "sensor_offline": "Verstuurd wanneer een MQTT-sensor offline meldt of langer dan de bewakingstijd geen berichten meer stuurt.",
        "alarm_action_silence_accepted": "Verstuurd naar het handelende apparaat wanneer het stilzetten van de sirene vanuit een melding slaagt.",
        "alarm_action_silence_rejected": "Verstuurd naar het handelende apparaat wanneer het stilzetten van de sirene vanuit een melding mislukt.",
        "armed_with_open_sensors": "Verstuurd wanneer het alarm wordt ingeschakeld terwijl een deur, raam of contact nog open is.",
        "user_absence_started": "Verstuurd naar de eigen telefoons van de afwezige persoon wanneer de afwezigheid begint of de eindtijd verandert. De variabele voor de tekst met “tot” leest “tot” plus de eindtijd, of “tot iemand je afwezigheid beëindigt”.",
        "user_absence_ended": "Verstuurd naar de eigen telefoons van de persoon wanneer de afwezigheid eindigt of verloopt.",
        "tag_used": "Gaat naar beheerders als iemand een tag gebruikt waarbij dit is ingesteld."
      },
      "actionable": {
        "title": "Met acties",
        "description": "Voeg optionele knoppen voor mobiele meldingen toe voor alarm- en SOS-/dwanggebeurtenissen. Bestaande meldingen blijven ongewijzigd zolang dit is uitgeschakeld.",
        "defaultOff": "Standaard uitgeschakeld. Schakel dit alleen in voor vertrouwde apparaten met de mobiele app. Acties die met een PIN-code zijn beveiligd, blijven geldig en worden bij het aantikken gecontroleerd aan de huidige alarm- of SOS-status.",
        "enable": "Actiemeldingen inschakelen",
        "enableHelp": "Laat RUBISE beveiligde actieknoppen aan geselecteerde mobiele meldingen toevoegen.",
        "openUri": "RUBISE-URI openen",
        "openUriHelp": "URI die de actie RUBISE openen gebruikt, bijvoorbeeld /lovelace of een dashboardpad.",
        "openRubise": "Actie RUBISE openen tonen",
        "requireUnlock": "Ontgrendelen van het apparaat vereisen indien ondersteund",
        "expiration": "Maximale leeftijd van een actie (seconden)",
        "expirationHelp": "Gebruik 0 voor geen tijdslimiet, of 60 tot 604800 seconden. De knop blijft voor eenmalig gebruik en werkt alleen zolang hetzelfde incident, dezelfde alarmstatus, apparaattoewijzing en gebruikersrechten nog gelden.",
        "display": {
          "title": "Weergave van actiemeldingen",
          "description": "Bepaalt hoe alarm- en SOS-actiemeldingen op mobiele apparaten verschijnen. Vervangende modi beïnvloeden alleen de zichtbare melding; ze trekken oudere acties met PIN-beveiliging niet in.",
          "mode": "Weergavemodus van actiemeldingen",
          "compatibility": "Compatibiliteitsmodus",
          "compatibilityDescription": "Behoud het huidige meldingsgedrag. Beste compatibiliteit en de standaard voor bestaande systemen.",
          "replace_per_incident": "Vervangen per incident",
          "replace_per_incidentDescription": "Gebruik één zichtbare actiemelding per alarm- of SOS-incident. Updates voor ingangsvertraging, activering, herinnering en escalatie vervangen de vorige incidentmelding in ondersteunde mobiele apps.",
          "clear_then_replace": "Wissen en dan vervangen",
          "clear_then_replaceDescription": "Wis de vorige zichtbare incidentmelding voordat de bijgewerkte wordt verstuurd. Gebruik dit alleen als Vervangen per incident niet betrouwbaar werkt op je Android-apparaat.",
          "warning": "Dit beïnvloedt alleen de weergave van meldingen. Acties met PIN-beveiliging uit oudere meldingen vereisen nog steeds een geldige PIN-code en worden beoordeeld aan de huidige alarm- of SOS-status."
        },
        "alarm": {
          "title": "Acties bij geactiveerd alarm",
          "description": "Voegt veilige acties toe aan meldingen van een geactiveerd alarm. Uitschakelen vraagt altijd om een PIN-code en loopt via de normale alarmpijplijn.",
          "enable": "Alarmacties inschakelen",
          "enableHelp": "Voeg acties toe aan meldingen van een geactiveerd alarm.",
          "disarmWithPin": "Uitschakelen met PIN-code tonen",
          "pinSafety": "Uitschakelen vanuit een melding omzeilt de PIN-validatie of vergrendeling nooit. Acties met PIN-beveiliging blijven bruikbaar vanuit oudere meldingen, maar worden altijd uitgevoerd tegen de huidige alarmstatus.",
          "reminderActions": "Acties tonen bij alarmherinneringen",
          "silenceSiren": "Sirene stilzetten (het alarm blijft geactiveerd; elk RUBISE-paneel wordt stil en automatiseringen krijgen een gebeurtenis)",
          "falseAlarm": "Vals alarm markeren (schakelt uit en legt het incident vast als vals alarm)"
        },
        "sos": {
          "title": "SOS- / dwangacties",
          "description": "Voegt acties voor bevestigen, afsluiten en openen toe aan SOS-/dwangmeldingen. Afsluiten blijft beschermd door het ingestelde beleid.",
          "enable": "SOS- / dwangacties inschakelen",
          "enableHelp": "Voeg acties toe aan meldingen van SOS-/dwangincidenten.",
          "acknowledge": "Actie Bevestigen tonen",
          "acknowledgePolicy": "Beleid voor bevestigen",
          "acknowledgePolicyHelp": "Kies of bevestigen vanuit een melding een beheerders-PIN-code nodig heeft.",
          "clear": "Actie Afsluiten tonen",
          "clearPolicy": "Beleid voor afsluiten",
          "clearPolicyHelp": "Kies hoe een melding een actief incident mag afsluiten.",
          "trustedDevices": "Vertrouwde apparaten om af te sluiten",
          "trustedDevicesHelp": "Alleen geselecteerde mobiele apparaten kunnen zonder beheerders-PIN-code afsluiten. Gebruik dit spaarzaam.",
          "noMobileDevices": "Er zijn geen meldingsapparaten met de mobiele app ingesteld.",
          "safety": "Stille dwang blijft rustig op gewone oppervlakken. SOS-acties met beheerders-PIN-code blijven duurzaam en gelden voor het huidige incident; vertrouwde acties zonder PIN-code blijven beperkt tot hun oorspronkelijke incident.",
          "reminderActions": "Acties tonen bij SOS- / dwangherinneringen"
        },
        "policies": {
          "no_pin": "Geen PIN-code",
          "admin_pin": "Beheerders-PIN-code vereist",
          "trusted_device_no_pin": "Vertrouwd apparaat, geen PIN-code",
          "disabled": "Uitgeschakeld"
        },
        "confirmations": {
          "title": "Bevestigingen van actieresultaten",
          "description": "Nadat een meldingsactie is verwerkt, kan RUBISE naar beste vermogen een bevestiging terugsturen naar het apparaat dat erop tikte.",
          "enable": "Bevestigingen van actieresultaten inschakelen",
          "enableHelp": "Bevestigingen worden alleen naar het handelende apparaat gestuurd en bevatten nooit de ingevoerde PIN-tekst.",
          "accepted": "Bevestigingen van geaccepteerde acties versturen",
          "rejected": "Bevestigingen van geweigerde acties versturen",
          "expired": "Bevestigingen van verlopen of niet meer geldende acties versturen",
          "silentDuressStyle": "Bevestigingsstijl bij stille dwang",
          "silentDuressStyleHelp": "Kies hoeveel details er worden verstuurd wanneer een stille dwangactie slaagt.",
          "bestEffort": "Het versturen van bevestigingen gebeurt naar beste vermogen. Een voltooide actie wordt nooit teruggedraaid als de bevestigingsmelding mislukt.",
          "styles": {
            "none": "Geen bevestiging",
            "generic": "Algemene bevestiging",
            "full": "Volledige noodgegevens"
          }
        },
        "entryDelay": {
          "title": "Acties bij ingangsvertraging",
          "description": "Voegt veilige acties toe aan waarschuwingen over de ingangsvertraging vóór het alarm. Deze worden verstuurd voordat het alarm volledig wordt geactiveerd.",
          "enable": "Acties bij ingangsvertraging inschakelen",
          "enableHelp": "Voeg acties toe aan waarschuwingsmeldingen over de ingangsvertraging.",
          "disarmWithPin": "Uitschakelen met PIN-code tonen",
          "pinSafety": "Uitschakelen tijdens de ingangsvertraging vraagt altijd om een PIN-code en gebruikt de normale alarmpijplijn. Oudere PIN-acties worden alleen geaccepteerd als de huidige status en PIN-validatie dat toestaan."
        },
        "secureDevice": {
          "unassigned": "Niet toegewezen",
          "profiles": {
            "personal": "Persoonlijk",
            "notification_only": "Alleen meldingen",
            "shared_alarm_interface": "Alarmpaneel"
          },
          "notConfigured": "PIN-code of alleen melding",
          "openCredentialManager": "Apparaattoewijzingen beheren",
          "title": "Autorisatie van beschermde acties",
          "globalPolicy": "Algemeen beleid voor beschermde acties",
          "policies": {
            "secure_device_with_pin_fallback": "Beveiligd apparaat, met PIN-code als terugvaloptie",
            "rubise_pin": "RUBISE-PIN-code",
            "secure_device": "Beveiligde apparaatgoedkeuring"
          },
          "policyHelp": {
            "rubise_pin": "Behoud de bestaande inline-werkwijze met de RUBISE-PIN-code.",
            "secure_device": "Bied alleen een beveiligde goedkeuringsknop voor eenmalig gebruik aan op gereed toegewezen persoonlijke apparaten.",
            "secure_device_with_pin_fallback": "Geef de voorkeur aan beveiligde apparaatgoedkeuring; gebruik de bestaande PIN-werkwijze wanneer mogelijkheid of gereedheid ontbreekt."
          },
          "sosUnchanged": "Het bevestigen en afsluiten van SOS blijft hun bestaande beleid voor PIN-code of uitdrukkelijk vertrouwde apparaten gebruiken.",
          "description": "Kies de systeembrede standaard voor alarmacties. Apparaattoewijzing, gebruiksprofiel, mogelijkheden en instellingen per actie worden beheerd in Beheer van toegangsmiddelen.",
          "configured": "Beveiligde goedkeuring ingesteld"
        }
      },
      "rulesPanel": {
        "title": "Meldingsregels",
        "description": "Kies wie alarm-, SOS-, sensor- en systeemmeldingen ontvangt. Stel herhaalde herinneringen in voor onopgeloste gebeurtenissen.",
        "eventRouting": "Routering van gebeurtenissen",
        "repeatPolicies": "Beleid voor herhalen / herinneren",
        "reminderPolicy": "Beleid voor herinneringen bij aanhoudend alarm",
        "reminderPolicyDescription": "Stuur vervolgmeldingen wanneer een alarm- of SOS-status nog onopgelost is.",
        "remindersAreFollowUps": "Herinneringen zijn geen nieuwe alarmgebeurtenissen. Het zijn vervolgmeldingen voor onopgeloste alarm- of SOS-statussen.",
        "diagnostics": "Regeldiagnostiek",
        "diagnosticsDescription": "Snelle aantallen voor de huidige routeringsconfiguratie.",
        "routingCount": "{count} gebeurtenisroutes",
        "enabledDevicesCount": "{count} ingeschakelde apparaten",
        "followsRule": "Volgt “{rule}” totdat je het wijzigt.",
        "phoneChoices": "Op de telefoons van mensen",
        "safetyLocked": "Veiligheidsmelding: altijd aan. Een telefoon kan alleen alle meldingen stoppen.",
        "alwaysOn": "Altijd aan (mensen kunnen het niet uitzetten)",
        "whoCanTurnOn": "Wie het verder kan aanzetten",
        "optIn": {
          "anyone": "Iedereen",
          "admins": "Alleen beheerders",
          "none": "Niemand"
        },
        "ringThrough": "Melden ondanks Stil en Niet storen",
        "ringThroughHelp": "Komt door Stil en Niet storen van de telefoon heen. Elke RUBISE-telefoon volgt nog steeds zijn eigen instelling: trillen blijft trillen."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Herinnering voor aanhoudende activiteit na activering",
          "description": "Stuur na de wachttijd een herinnering zolang het alarm geactiveerd blijft."
        },
        "activityGateDescription": "De modus met activiteitspoort wacht na de wachttijd op nieuwe sensoractiviteit. De timermodus verstuurt wanneer de wachttijd verloopt terwijl het alarm geactiveerd blijft. Gebruik Escalatie om extra bestemmingen te waarschuwen of automatiseringen te starten.",
        "requireNewSensorEvent": "Nieuwe sensoractiviteit vereisen",
        "requireNewSensorEventDescription": "Als dit aan staat, worden herinneringen pas verstuurd nadat er na de wachttijd nieuwe sensoractiviteit is. Zet dit uit om herinneringen op timerbasis te versturen zolang het alarm geactiveerd blijft.",
        "useWatchdogDelay": "Alarmduur als wachttijd gebruiken",
        "useWatchdogDelayDescription": "Gebruik de alarmduur van de ingeschakelde modus als wachttijd voor de activiteitsherinnering.",
        "customDelay": "Wachttijd voor activiteitsherinnering",
        "customDelayDescription": "Nieuwe sensoractiviteit moet plaatsvinden nadat deze tijd is verstreken sinds het alarm werd geactiveerd, of sinds de vorige activiteitsherinnering.",
        "actionableReminder": "Herinneringen met acties",
        "actionableReminderDescription": "Wanneer actiemeldingen zijn ingeschakeld, kunnen herinneringen ondersteunde acties bevatten. De herinnering zelf blijft door dit tabblad bepaald.",
        "actionableReminderActive": "Herinneringsmeldingen bevatten nieuwe actieknoppen wanneer ze naar ondersteunde mobiele apparaten worden gestuurd."
      },
      "individualDevices": "Afzonderlijke apparaten",
      "history": {
        "title": "Geschiedenis",
        "heading": "Meldingsgeschiedenis",
        "description": "Recente pogingen tot het verzenden van meldingen door RUBISE Home Alarm. Records worden maximaal 7 dagen bewaard en automatisch opgeruimd.",
        "retention": "Bewaartermijn",
        "retentionDays": "{days} dag(en)",
        "retentionHelp": "De meldingsgeschiedenis is een kortetermijngeschiedenis om verzendproblemen op te lossen, geen permanente opslag van incidenten.",
        "storeMessagePreview": "Voorbeeld van meldingsbericht in de geschiedenis opslaan",
        "storeMessagePreviewWarning": "Voorbeelden van berichten kunnen alarm- en huishoudinformatie bevatten. Laat dit uitgeschakeld tenzij je verzendproblemen wilt oplossen.",
        "retry": "Opnieuw proberen",
        "clearHistory": "Meldingsgeschiedenis wissen",
        "clearHistoryConfirm": "De meldingsgeschiedenis wissen? Alarmgeschiedenis, SOS-geschiedenis, incidenten en meldingsinstellingen blijven ongewijzigd.",
        "clearHistoryDone": "Meldingsgeschiedenis gewist.",
        "clearHistoryFailed": "De meldingsgeschiedenis kon niet worden gewist.",
        "settingsSaved": "Instellingen voor de meldingsgeschiedenis opgeslagen.",
        "settingsFailed": "De instellingen voor de meldingsgeschiedenis konden niet worden opgeslagen.",
        "last24Hours": "Laatste 24 uur",
        "last2Days": "Laatste 2 dagen",
        "last3Days": "Laatste 3 dagen",
        "last7Days": "Laatste 7 dagen",
        "customRange": "Eigen bereik",
        "timeRange": "Tijdsbereik",
        "destinationDevice": "Bestemmingsapparaat",
        "destinationGroup": "Bestemmingsgroep",
        "result": "Resultaat",
        "categoryFilter": "Categorie",
        "allDevices": "Alle apparaten",
        "allGroups": "Alle groepen",
        "allResults": "Alle resultaten",
        "allCategories": "Alle categorieën",
        "clearFilters": "Filters wissen",
        "loadMore": "Meer laden",
        "noRecords": "Geen meldingspogingen in dit tijdsbereik. Stuur een testmelding of wacht op de volgende RUBISE-gebeurtenis.",
        "noMatches": "Geen meldingen komen overeen met deze filters.",
        "historyUnavailable": "De meldingsgeschiedenis is tijdelijk niet beschikbaar. RUBISE kan nog gewoon meldingen versturen.",
        "unknownDestination": "Onbekende bestemming",
        "viaGroup": "via {group}",
        "viewDetails": "Bekijken",
        "directDevice": "Direct apparaat",
        "defaultSeverity": "Apparaatstandaard",
        "detailTitle": "Melding {status}",
        "messagePreview": "Voorbeeld van bericht",
        "column": {
          "time": "Tijd",
          "result": "Resultaat",
          "destination": "Bestemming",
          "reason": "Reden",
          "category": "Categorie",
          "delivery": "Verzending",
          "details": "Details"
        },
        "status": {
          "accepted": "Geaccepteerd",
          "failed": "Mislukt",
          "skipped": "Overgeslagen",
          "pending": "In afwachting",
          "interrupted": "Onderbroken"
        },
        "resultHelp": {
          "accepted": "Home Assistant heeft het verzoek aan de meldingsservice geaccepteerd.",
          "failed": "RUBISE kon het meldingsverzoek niet met succes indienen.",
          "skipped": "RUBISE heeft deze melding bewust niet ingediend.",
          "pending": "Het meldingsverzoek heeft nog geen eindresultaat bereikt.",
          "interrupted": "RUBISE is herstart of herladen voordat het eindresultaat bekend was."
        },
        "category": {
          "alarm_lifecycle": "Alarmlevenscyclus",
          "actionable_alarm": "Alarm met acties",
          "sos_duress": "SOS / Dwang",
          "sensor_alerts": "Sensormeldingen",
          "temporary_access": "Tijdelijke toegang",
          "phone_departure": "Inschakelen bij vertrek van de telefoon",
          "system": "Systeem",
          "test": "Test"
        },
        "detail": {
          "result": "Resultaat",
          "time": "Tijd",
          "destination": "Bestemming",
          "originalRoute": "Oorspronkelijke route",
          "category": "Categorie",
          "reason": "Reden",
          "severity": "Ernst",
          "deliveryBehavior": "Verzendgedrag",
          "language": "Taal",
          "actionable": "Met acties",
          "availableActions": "Beschikbare acties",
          "sourceEvent": "Brongebeurtenis",
          "failureReason": "Reden van mislukking",
          "messagePreview": "Voorbeeld van bericht",
          "sendAttemptedAt": "Verzendpoging",
          "haAcceptedAt": "Door Home Assistant geaccepteerd",
          "deviceDelivery": "Bevestiging van verzending op het apparaat",
          "receipt": "Ontvangstbevestiging van Companion",
          "interaction": "Interactie",
          "deliveryResolutionSource": "Bepaald uit",
          "effectiveNotificationMode": "Effectieve apparaatmodus",
          "alarmMode": "Momentopname van ingeschakelde modus",
          "modeNotificationSeverity": "Meldingsernst van de modus",
          "requestedDeliveryBehavior": "Gevraagd verzendgedrag",
          "effectiveDeliveryBehavior": "Effectief verzendgedrag",
          "messageEditorScope": "Bereik van de Berichteneditor",
          "authorizationMethod": "Autorisatiemethode",
          "assignedUser": "Toegewezen gebruiker",
          "authorizationResult": "Autorisatieresultaat",
          "authorizationReason": "Autorisatiereden"
        },
        "reason": {
          "alarmTriggered": "Alarm geactiveerd door {sensor_name}",
          "entryDelay": "Ingangsvertraging gestart voor {sensor_name}",
          "stillTriggeredActivity": "Het alarm is al {minutes} minuut/minuten geactiveerd",
          "alarmEscalation": "Alarmescalatie voor onopgelost geactiveerd alarm",
          "sos": "Melding van SOS- / dwangincident",
          "sensorAlert": "Regel voor sensormelding {rule_name}",
          "temporaryAccess": "Melding over tijdelijke toegang voor {user_name}",
          "locationAutoArm": "Melding over inschakelen bij vertrek van de telefoon voor {profile_name}",
          "test": "Testmelding",
          "system": "Systeemmelding"
        },
        "sentAt": "Om {time} naar Home Assistant verstuurd",
        "acceptedAt": "Om {time} door Home Assistant geaccepteerd",
        "notSent": "Niet verstuurd",
        "notAccepted": "Nog niet geaccepteerd",
        "deviceDelivery": {
          "not_available": "Voor deze bestemming is geen ontvangstbevestiging van het apparaat beschikbaar. Home Assistant heeft het verzoek geaccepteerd, maar RUBISE kan niet bewijzen dat de telefoon het heeft getoond.",
          "not_confirmed": "Niet bevestigd door het apparaat.",
          "confirmed": "Bevestigd door het apparaat.",
          "failed": "Verzending naar het apparaat mislukt."
        },
        "receiptThreshold": "Time-out voor ontvangstbevestiging (minuten)",
        "receiptThresholdHelp": "Na deze tijd wordt een geaccepteerde mobiele melding zonder ontvangstbevestiging van Companion getoond als geen ontvangstbevestiging waargenomen. Toegestaan bereik: 5–60 minuten.",
        "receiptUntil": "wacht tot {time}",
        "receiptState": {
          "not_requested": "Geen ontvangstbevestiging aangevraagd.",
          "awaiting_receipt": "Wacht op ontvangstbevestiging van Companion.",
          "receipt_confirmed": "Ontvangstbevestiging van Companion bevestigd.",
          "receipt_confirmed_late": "Ontvangstbevestiging van Companion bevestigd na de time-out.",
          "receipt_event_unmatched": "Ontvangstgebeurtenis van Companion gezien maar niet gekoppeld.",
          "no_receipt_observed": "Geen ontvangstbevestiging van Companion waargenomen.",
          "unsupported": "Ontvangstbevestiging wordt voor deze bestemming niet ondersteund."
        },
        "receiptMatch": {
          "device_alias": "gekoppeld aan apparaat",
          "no_device_id": "gekoppeld zonder apparaat-ID",
          "token_only": "gekoppeld via ontvangsttoken",
          "fallback_correlation": "gekoppeld via metagegevens van de melding",
          "fallback_content": "gekoppeld via inhoud van de melding",
          "fallback_message": "gekoppeld via bericht van de melding"
        },
        "receiptDiagnosticsTitle": "Een recente ontvangstgebeurtenis van Companion kon niet worden gekoppeld.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "De telefoon zond een ontvangstgebeurtenis uit, maar RUBISE kon die niet aan één meldingsrecord koppelen.",
          "unmatched_cleared_event": "De telefoon zond een gebeurtenis voor gewist uit, maar RUBISE kon die niet aan één meldingsrecord koppelen.",
          "ambiguous_tokenless_receipt": "De ontvangstgebeurtenis bevatte geen verzendtoken en kwam overeen met meer dan één openstaande melding.",
          "receipt_not_requested": "De gebeurtenis kwam overeen met een melding die geen ontvangstbevestiging van Companion aanvroeg."
        },
        "interactionState": {
          "none": "Geen meldingsactie gebruikt.",
          "action_used": "Meldingsactie gebruikt.",
          "notification_cleared": "Melding gewist."
        },
        "deliveryBehavior": {
          "device_default": "Apparaatstandaard",
          "info": "Info",
          "warning": "Waarschuwing",
          "critical": "Kritiek",
          "emergency": "Noodgeval",
          "rule_severity": "Ernst van de regel"
        },
        "notificationMode": {
          "silent": "Stil",
          "vibrate": "Trillen",
          "sound": "Geluid"
        },
        "messageEditorScope": {
          "device": "Apparaat",
          "language": "Taal",
          "event": "Gebeurtenis"
        },
        "resolutionSource": {
          "device_default": "Standaard van het meldingsapparaat",
          "message_editor_rule_severity": "Ernst van de regel in de Berichteneditor",
          "fallback_device_default": "Veilige terugvaloptie naar de apparaatstandaard",
          "message_editor_language": "Taaloverschrijving in de Berichteneditor",
          "arm_mode": "Momentopname van het incident in de ingeschakelde modus",
          "message_editor_device_default": "Expliciete apparaatstandaard in de Berichteneditor",
          "arm_mode_device_default": "Beleid van de ingeschakelde modus met apparaatstandaard",
          "message_editor_event": "Gebeurtenisoverschrijving in de Berichteneditor",
          "message_editor_device": "Apparaatoverschrijving in de Berichteneditor"
        },
        "authorizationResults": {
          "accepted": "Geaccepteerd",
          "rejected": "Geweigerd"
        },
        "authorizationMethods": {
          "trusted_device": "Uitdrukkelijk vertrouwd apparaat",
          "rubise_pin": "RUBISE-PIN-code",
          "secure_device": "Beveiligde apparaatgoedkeuring"
        }
      },
      "compatibility": {
        "targetType": "Soort bestemming",
        "targetTypes": {
          "generic": "Meldingsbestemming",
          "mobileApp": "Mobiele app",
          "eventOutput": "Gebeurtenisuitvoer",
          "html5Push": "Browserpush (HTML5)",
          "notifyEntity": "Notify-entiteit",
          "legacyNotifyService": "Oude notify-service"
        },
        "outputMode": "Uitvoermodus",
        "payloadPreset": "Payloadvoorinstelling",
        "payloadProfile": "Payloadprofiel",
        "addEventOutput": "Gebeurtenisuitvoer toevoegen",
        "capabilityCount": "{{count}} mogelijkheden",
        "capabilityCount_one": "{{count}} mogelijkheid",
        "capabilitiesTitle": "Mogelijkheden van het transport",
        "addTarget": "Meldingsbestemming toevoegen",
        "eventOutputSummary": "Activeert een privacyveilige Home Assistant-gebeurtenis in de modus {{mode}} met de payloadvoorinstelling {{preset}}.",
        "capabilitiesHelp": "Instellingen zijn beperkt tot functies die deze bestemming kan weergeven. Niet-ondersteunde bedieningen voor mobiel geluid, kritiek volume en acties worden niet toegepast.",
        "eventOutputPrivacy": "Gebeurtenisuitvoer toont een begrensde, privacyveilige envelop. Ze bevatten nooit PIN-codes, actietokens, toegangsgegevens of ruwe configuratie van de meldingsservice."
      },
      "targets": {
        "status": {
          "ready": "Gereed",
          "disabled": "Uitgeschakeld",
          "needs_attention": "Aandacht nodig"
        },
        "rubiseApp": "RUBISE App",
        "assignedUser": "Toegewezen aan {{user}}",
        "companionApp": "Companion-app"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Home Assistant-entiteit",
          "manual": "Handmatig",
          "keypad": "Toetsenpaneel",
          "card_gesture": "Kaartgebaar",
          "esphome_panel": "ESPHome-paneel",
          "pin": "PIN-code",
          "service": "Service",
          "test": "Test",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "Smart Alarm Card",
          "esphome": "ESPHome",
          "manual_test": "Test in het configuratiepaneel"
        },
        "results": {
          "success": "Gelukt",
          "failure": "Mislukt",
          "failed": "Mislukt",
          "error": "Fout",
          "accepted": "Geaccepteerd",
          "rejected": "Geweigerd",
          "expired": "Verlopen",
          "cancelled": "Geannuleerd",
          "canceled": "Geannuleerd",
          "no_longer_applies": "Niet meer van toepassing",
          "ok": "OK"
        },
        "reasons": {
          "invalid_pin": "Ongeldige PIN-code",
          "pin_required": "PIN-code vereist",
          "code_required": "Code vereist",
          "locked_out": "Vergrendeld",
          "lockout": "Vergrendeld",
          "permission_denied": "Toestemming geweigerd",
          "not_allowed": "Niet toegestaan",
          "already_disarmed": "Al uitgeschakeld",
          "already_armed": "Al ingeschakeld",
          "backend_error": "Fout in de backend",
          "ha_unavailable": "Home Assistant niet beschikbaar",
          "open_sensors": "Open sensoren",
          "location_fix_unconfirmed": "Locatie kon niet worden bevestigd"
        },
        "incident_types": {
          "duress": "Dwang",
          "emergency": "Noodgeval",
          "sos_incident": "SOS-incident",
          "duress_incident": "Dwangincident",
          "alarm_notification": "Alarmmelding",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "MQTT-brug",
      "description": "Koppel de status, gebeurtenissen en opdrachten van RUBISE Home Alarm en optioneel sensorgebeurtenissen via Home Assistant MQTT.",
      "general": {
        "enable": "MQTT-brug inschakelen",
        "status": "MQTT-status",
        "baseTopic": "Basistopic",
        "baseTopicHelp": "Wordt gebruikt als standaardvoorvoegsel voor topics. Bestaande eigen topics worden niet overschreven.",
        "qos": "QoS",
        "qosHelp": "MQTT-servicekwaliteit: 0, 1 of 2."
      },
      "publishing": {
        "title": "Publiceren",
        "availability": "Beschikbaarheid publiceren",
        "availabilityTopic": "Beschikbaarheidstopic",
        "state": "Status publiceren",
        "stateTopic": "Statustopic",
        "status": "Uitgebreide status publiceren",
        "statusTopic": "Uitgebreide-statustopic",
        "events": "Gebeurtenissen publiceren",
        "eventTopic": "Gebeurtenistopic",
        "sensorActivity": "Sensoractiviteit publiceren",
        "sensorActivityHelp": "Publiceert genormaliseerde sensoractiviteit alleen als dit is ingeschakeld.",
        "retainState": "Status behouden (retain)",
        "retainStateHelp": "Bewaart de laatste eenvoudige alarmstatus voor nieuwe abonnees.",
        "retainStatus": "Uitgebreide status behouden (retain)",
        "retainStatusHelp": "Bewaart de laatste uitgebreide status-JSON voor nieuwe abonnees.",
        "retainEvents": "Gebeurtenissen behouden (retain)"
      },
      "commands": {
        "title": "Opdrachten",
        "enable": "Opdrachttopic inschakelen",
        "enableHelp": "Laat MQTT-berichten toe om via de bestaande PIN-validatie acties voor in- of uitschakelen en status aan te vragen.",
        "commandTopic": "Opdrachttopic",
        "requireCode": "PIN-code vereisen voor opdrachten",
        "requireCodeHelp": "Aanbevolen. PIN-codes worden nooit gelogd of gepubliceerd.",
        "allowArmWithoutCode": "Inschakelen zonder PIN-code toestaan",
        "allowArmWithoutCodeHelp": "Geldt alleen als de PIN-vereiste is uitgeschakeld.",
        "allowDisarmWithoutCode": "Uitschakelen zonder PIN-code toestaan",
        "allowDisarmWithoutCodeHelp": "Sterk afgeraden, tenzij je broker en netwerk volledig vertrouwd zijn.",
        "publishResults": "Opdrachtresultaten publiceren",
        "publishResultsHelp": "Publiceert geaccepteerde en geweigerde resultaten zonder PIN-waarden bloot te geven.",
        "commandResultTopic": "Topic voor opdrachtresultaten",
        "allowedSources": "Toegestane bronnen",
        "allowedSourcesHelp": "Bronnamen gescheiden door komma's. Laat leeg om elke bron toe te staan."
      },
      "sensors": {
        "title": "MQTT-sensoren",
        "enableGeneric": "Algemeen topic voor sensorgebeurtenissen inschakelen",
        "enableGenericHelp": "Accepteert genormaliseerde JSON-sensorgebeurtenissen op het ingestelde topic.",
        "sensorEventTopic": "Topic voor sensorgebeurtenissen",
        "allowUnknown": "Onbekende sensoren toestaan",
        "allowUnknownHelp": "Onbekende MQTT-sensoren kunnen alleen activiteit loggen als dit is ingeschakeld of automatisch promoveren aan staat.",
        "autoPromote": "Onbekende sensoren automatisch promoveren",
        "autoPromoteHelp": "Maakt records in Sensorbeheer aan voor nieuwe MQTT-sensor-ID's.",
        "ignoreRetained": "Behouden sensorgebeurtenissen negeren",
        "ignoreRetainedHelp": "Aanbevolen. Behouden (retained) MQTT-sensorberichten horen meestal geen alarm te activeren.",
        "enableBindings": "MQTT-sensorkoppelingen inschakelen",
        "enableBindingsHelp": "Abonneer op de statustopic-koppelingen van MQTT in Sensorbeheer voor beheerde sensoren."
      },
      "discovery": {
        "title": "Discovery / geavanceerd",
        "enable": "MQTT-discovery inschakelen",
        "enableHelp": "Publiceer optionele MQTT-discoveryconfiguraties voor externe consumenten of secundaire Home Assistant-instanties.",
        "prefix": "Discovery-voorvoegsel",
        "publishAlarmPanel": "Discovery voor alarmbedieningspaneel publiceren",
        "publishBinarySensors": "Binaire discovery voor bekende sensoren publiceren",
        "managedSensorSources": "Beheerde sensorbronnen",
        "managedSensorSourcesHelp": "MQTT-discovery maakt de beheerde sensoren van RUBISE Home Alarm beschikbaar, waaronder RF Bridge-, MQTT-, ESPHome-, aan HA-entiteiten gekoppelde en handmatig toegevoegde sensoren.",
        "sourceMqtt": "MQTT-sensoren",
        "sourceRfBridge": "RF Bridge-sensoren",
        "sourceEsphome": "ESPHome-sensoren",
        "sourceHaEntity": "Aan HA-entiteiten gekoppelde sensoren",
        "sourceManual": "Eigen / handmatige sensoren",
        "warning": "MQTT-discovery is bedoeld voor externe MQTT-consumenten of secundaire Home Assistant-instanties. Het kan dubbele entiteiten opleveren als het in dezelfde Home Assistant-instantie is ingeschakeld.",
        "publishSensorActivity": "Statustopics per sensor publiceren",
        "publishSensorActivityHelp": "Nodig zodat binaire MQTT-discoverysensoren AAN/UIT-statusupdates ontvangen.",
        "retainDiscovery": "Discoveryconfiguraties behouden (retain)",
        "retainDiscoveryHelp": "Aanbevolen, zodat externe consumenten hun discoveryconfiguratie na een herverbinding behouden.",
        "alarmPanelUnavailable": "Alarmdiscovery is niet beschikbaar zolang de opdrachtverwerking nog PIN-bewust gedrag vereist. Het wordt pas veilig als MQTT-opdrachten zijn ingeschakeld en zowel in- als uitschakelen uitdrukkelijk zonder PIN-code zijn toegestaan.",
        "statusWarning": "Discoverywaarschuwing: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "Discovery van het alarmpaneel is overgeslagen ({{value}}).",
          "binary_sensor_state_topics_disabled": "Sensordiscovery staat aan, maar de statustopics per sensor staan uit, dus gevonden sensoren worden niet bijgewerkt.",
          "skipped_rf_bridge_duplicates": "RF Bridge-sensoren overgeslagen om dubbele entiteiten te voorkomen: {{value}}.",
          "stale_discovery_clear_failed": "Oude discoveryconfiguraties konden niet worden gewist.",
          "discovery_publish_failed": "Discoveryconfiguraties waarvan publiceren mislukte: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Testpublicatie",
        "reload": "MQTT-brug opnieuw laden",
        "publishDiscovery": "Discovery nu publiceren",
        "clearDiscovery": "Discoveryconfiguraties wissen"
      },
      "warnings": {
        "security": "MQTT-opdrachten kunnen het alarm bedienen. Schakel opdrachttopics alleen in op een vertrouwde broker en een vertrouwd netwerk.",
        "commands": "Opdrachten voor uitschakelen horen een PIN-code te vereisen. Publiceer nooit behouden (retained) opdrachtberichten.",
        "retainedEvents": "Behouden gebeurtenissen kunnen abonnees in verwarring brengen. Laat dit uit tenzij je het zeker nodig hebt."
      },
      "status": {
        "available": "beschikbaar",
        "unavailable": "MQTT niet beschikbaar",
        "disabled": "uitgeschakeld",
        "subscriptions": "{{count}} actieve abonnementen",
        "subscriptions_one": "{{count}} actief abonnement",
        "lastError": "Laatste fout: {{error}}"
      },
      "errors": {
        "reloadFailed": "MQTT-brug opnieuw laden mislukt.",
        "testPublishFailed": "MQTT-testpublicatie mislukt.",
        "discoveryPublishFailed": "MQTT-discovery publiceren mislukt.",
        "discoveryClearFailed": "MQTT-discovery wissen mislukt."
      },
      "tagReaders": {
        "help": "MQTT-tagreaders accepteren scans van ingestelde MQTT-topics. Een reader herkent eerst een gebruiker; elke alarmactie loopt nog steeds via de normale RUBISE-alarmpijplijn.",
        "safety": "Onbekende readers en onbekende toegangsmiddelen worden genegeerd. Behouden MQTT-scanberichten worden geweigerd en tellen niet als mislukte PIN-pogingen.",
        "saved": "MQTT-tagreader opgeslagen.",
        "deleted": "MQTT-tagreader verwijderd.",
        "saveFailed": "MQTT-tagreader opslaan mislukt.",
        "deleteFailed": "MQTT-tagreader verwijderen mislukt.",
        "noTopic": "Geen topic ingesteld",
        "lastScan": "Laatste scan: {{time}}",
        "name": "Naam van de reader",
        "topic": "MQTT-topic",
        "payloadFormat": "Payloadformaat",
        "payloadFormats": {
          "plain": "Platte tekst",
          "json": "JSON"
        },
        "jsonPath": "JSON-pad",
        "format": "Formaat van het toegangsmiddel",
        "formats": {
          "mqttUid": "MQTT-UID",
          "nfcUid": "NFC-UID",
          "rfidUid": "RFID-UID",
          "externalUid": "Externe UID"
        },
        "normalization": {
          "label": "UID-normalisatie",
          "raw": "Ongewijzigd",
          "upperHex": "Hexadecimaal in hoofdletters",
          "lower": "Tekst in kleine letters",
          "stripSeparators": "Scheidingstekens verwijderen",
          "help": "Normaliseer gescande waarden van toegangsmiddelen voordat ze met bekende aliassen worden vergeleken."
        },
        "operationMode": "Modus van de reader",
        "modes": {
          "authenticatePending": "Actie in afwachting authenticeren",
          "identityOnly": "Alleen identificeren",
          "directAction": "Directe actie"
        },
        "authenticationPolicy": "Authenticatiebeleid",
        "authPolicies": {
          "tagOnly": "Alleen tag",
          "tagThenPin": "Tag en dan PIN-code"
        },
        "directAction": "Directe actie",
        "directActions": {
          "none": "Geen directe actie",
          "armHome": "Thuis inschakelen",
          "armAway": "Afwezig inschakelen",
          "armNight": "Nacht inschakelen",
          "disarm": "Uitschakelen"
        },
        "cooldown": "Wachttijd tussen scans in seconden",
        "empty": "Er zijn nog geen MQTT-tagreaders ingesteld.",
        "add": "MQTT-tagreader toevoegen",
        "subscriptionCount": "{{count}} abonnementen van tagreaders",
        "subscriptionCount_one": "{{count}} abonnement van een tagreader",
        "defaultName": "MQTT-tagreader",
        "readerIdentity": "Identiteit van de reader",
        "scanFormat": "Formaat van inkomende scans",
        "authenticationBehavior": "Gedrag bij authenticatie",
        "safetyTiming": "Veiligheid en timing",
        "nameHelp": "Vriendelijke naam die in RUBISE Home Alarm wordt getoond.",
        "topicHelp": "Exact topic waarnaar deze reader tagscans publiceert.",
        "payloadFormatHelp": "Kies of de reader het toegangsmiddel als platte tekst of binnen een JSON-payload verstuurt. Bij platte tekst geldt de hele payload als waarde van het toegangsmiddel.",
        "jsonPathHelp": "Het JSON-veld met de gescande tag of UID.",
        "formatHelp": "Hoe RUBISE de waarde van het toegangsmiddel van deze reader moet interpreteren.",
        "pendingActionHelp": "Een geslaagde scan autoriseert 30 seconden lang één toegestane Smart Alarm Card-actie. Beheerde panelen kunnen ook eerst een actie tonen en daarna om de scan vragen.",
        "identityOnlyHelp": "Scans herkennen een bekend toegangsmiddel maar wijzigen de alarmstatus niet.",
        "directActionHelp": "Scans kunnen via de normale alarmpijplijn de gekozen actie aanvragen.",
        "authenticationPolicyHelp": "Kies of een tag alleen volstaat of dat deze reader ook een PIN-code vereist.",
        "modeReview": "Deze reader is hier eerder ingesteld op ‘{{chosen}}’, maar werkt nog steeds als ‘{{current}}’. Welke wilt u gebruiken?",
        "useMode": "Gebruiken: {{mode}}",
        "trustLimit": "Het vertrouwen in de lezer is te laag voor deze modus. Scans worden geweigerd of identificeren alleen de persoon.",
        "directActionSelectHelp": "Actie die wordt aangevraagd als deze reader in de modus Directe actie staat.",
        "cooldownHelp": "Negeer herhaalde scans van hetzelfde toegangsmiddel van deze reader gedurende deze tijd.",
        "trust": {
          "trusted": "Vertrouwd",
          "untrusted": "Niet vertrouwd",
          "enrollmentOnly": "Alleen registratie"
        },
        "deleteReader": "Reader verwijderen"
      },
      "diagnostics": {
        "title": "MQTT-diagnostiek",
        "description": "Bekijk de gezondheid van de brug, abonnementen, ontvangen payload-bytes, koppelingsbeslissingen en de sensorpijplijn zonder de alarmstatus te wijzigen.",
        "bridgeHealth": "Gezondheid van de brug",
        "bridge": "MQTT-brug",
        "bridgeEnabled": "Brug ingeschakeld",
        "haMqtt": "Home Assistant MQTT",
        "subscriptions": "Alle abonnementen",
        "bindingSubscriptions": "Topics van sensorkoppelingen",
        "tagSubscriptions": "Topics van tagreaders",
        "commandSubscription": "Abonnement op opdrachten",
        "lastMessage": "Laatste MQTT-bericht",
        "activeBindings": "MQTT-sensorkoppelingen",
        "topic": "Topic",
        "expectedActive": "Verwacht actief/open",
        "expectedInactive": "Verwacht inactief/gesloten",
        "lastResult": "Laatste resultaat",
        "inspect": "Inspecteren",
        "listenNext": "Meeluisteren",
        "testPayload": "Testpayload",
        "openSensor": "Open sensoren",
        "noBindings": "Er zijn geen MQTT-statuskoppelingen ingesteld.",
        "liveInspector": "Live berichteninspecteur",
        "listening": "Luistert",
        "notListening": "Luistert niet",
        "scope": "Luisterbereik",
        "scopeConfigured": "Verkeer van ingestelde koppelingen",
        "scopeBinding": "Geselecteerde koppeling en topics in de buurt",
        "scopeAllRubise": "Al het verkeer op het RUBISE-basistopic",
        "binding": "Sensorkoppeling",
        "duration": "Duur",
        "startListening": "Beginnen met luisteren",
        "stopListening": "Stoppen met luisteren",
        "clear": "Diagnostiek wissen",
        "listeningUntil": "De tijdelijke luisteraar stopt om {{time}}.",
        "noEvents": "In deze diagnostiekbuffer zijn geen MQTT-berichten waargenomen.",
        "dryRun": "Proefrun",
        "simulateRetained": "Beoordelen als behouden (retained) bericht",
        "evaluate": "Beoordelen",
        "wouldAccept": "Deze payload zou worden geaccepteerd.",
        "wouldReject": "Deze payload zou worden geweigerd.",
        "noPublishNoAlarm": "Deze test publiceert geen MQTT, werkt de sensor niet bij en heeft geen invloed op het alarm.",
        "rawPayload": "Ruwe payload",
        "escapedPayload": "Payload met escapetekens",
        "hexPreview": "Hexbytes",
        "payloadLength": "Lengte van de payload",
        "normalizedPayload": "Genormaliseerde payload",
        "expectedValues": "Verwachte waarden",
        "mappingResult": "Resultaat van de toewijzing",
        "generatedCommands": "Testopdrachten om te kopiëren",
        "windowsCmd": "Windows-opdrachtprompt",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "De Windows-opdrachtprompt verwijdert enkele aanhalingstekens niet. Gebruik -m OPEN, niet -m 'OPEN', anders worden de apostroffen onderdeel van de MQTT-payload.",
        "retained": "behouden (retained)",
        "notRetained": "niet behouden",
        "bindingMatched": "Koppeling {{id}} komt overeen",
        "noBindingMatched": "Geen koppeling komt overeen met dit topic",
        "closestTopic": "Dichtstbijzijnde ingestelde topic: {{topic}}",
        "sensitivePayloadHidden": "Gevoelige payload verborgen",
        "loadFailed": "MQTT-diagnostiek laden mislukt.",
        "listenFailed": "De MQTT-diagnostieklistener starten mislukt.",
        "stopFailed": "De MQTT-diagnostieklistener stoppen mislukt.",
        "evaluateFailed": "Deze MQTT-payload beoordelen mislukt.",
        "clearFailed": "MQTT-diagnostiek wissen mislukt.",
        "health": {
          "healthy": "In orde",
          "never_received": "Wacht op eerste bericht",
          "repeated_unmapped_payloads": "Payloads niet toegewezen",
          "subscription_missing": "Niet geabonneerd",
          "binding_conflict": "Topicconflict",
          "sensor_disabled": "Sensor uitgeschakeld",
          "binding_disabled": "Koppeling uitgeschakeld"
        },
        "results": {
          "observed": "Waargenomen",
          "accepted": "Geaccepteerd",
          "rejected": "Geweigerd",
          "passed": "Geslaagd",
          "failed": "Mislukt",
          "changed": "Gewijzigd",
          "unchanged": "Ongewijzigd",
          "submitted": "Aangeboden",
          "presentation_only": "Alleen presentatie",
          "not_reached": "Niet bereikt",
          "not_run_dry_test": "Niet uitgevoerd in proeftest",
          "absent": "Afwezig",
          "ignored": "Genegeerd"
        },
        "reasons": {
          "invalid_payload": "De payload kon niet worden gedecodeerd of verwerkt.",
          "payload_not_mapped": "De genormaliseerde waarde komt met geen van de ingestelde waarden van deze koppeling overeen.",
          "sensor_id_mismatch": "De sensor-ID van het gedeelde topic hoort bij een andere koppeling.",
          "retained_message_ignored": "Het veiligheidsbeleid voor behouden berichten heeft dit bericht geweigerd.",
          "topic_not_matched": "Het topic komt niet exact overeen met een ingestelde koppeling.",
          "internal_error": "De verwerkingspijplijn van de sensor is veilig mislukt.",
          "duplicate_state": "De sensor herhaalde de status die al was gemeld.",
          "auto_clear": "De sensor keerde na zijn herstelvertraging terug naar rust.",
          "retrigger_suppressed": "Een herhaling van dezelfde gebeurtenis binnen het herhalingsvenster.",
          "retained_state_only": "Een behouden bericht zette de huidige status zonder te activeren.",
          "state_field_absent": "Het bericht heeft geen statusveld (bijvoorbeeld een update met alleen de batterij), dus de sensorstatus blijft ongewijzigd."
        },
        "stages": {
          "message_received": "Bericht ontvangen",
          "binding_match": "Topic komt overeen met koppeling",
          "binding_enabled": "Koppeling ingeschakeld",
          "payload_decode": "UTF-8-decodering",
          "retained_policy": "Beleid voor behouden berichten",
          "payload_parse": "Payload verwerken",
          "sensor_id_match": "Sensor-ID van gedeeld topic",
          "normalization": "Normalisatie",
          "payload_mapping": "Toewijzing van de payload",
          "activity_coalescing": "Samenvoegen van activiteitsgeschiedenis",
          "sensor_pipeline": "Canonieke sensorpijplijn",
          "state_field": "Statusveld",
          "payload_size": "Grootte van de payload"
        },
        "pipelineResult": "Sensorpijplijn",
        "submittedToPipeline": "Aangeboden aan de normale sensorpijplijn van het alarm",
        "notSubmittedToPipeline": "Niet aangeboden",
        "overviewHelp": "Bekijk abonnementen van sensorkoppelingen, recente toewijzingsresultaten en veilige payloaddiagnostiek.",
        "openDiagnostics": "Diagnostiek openen",
        "identicalRepeated": "{{count}} identieke geweigerde berichten waargenomen; weergegeven als één begrensd diagnostisch record.",
        "identicalRepeated_one": "{{count}} identiek geweigerd bericht waargenomen; weergegeven als één begrensd diagnostisch record.",
        "qos": "QoS",
        "scopeTopic": "Eén topic",
        "durationMinutes": "{{count}} min",
        "durationMinutes_one": "{{count}} min"
      }
    },
    "mqttManager": {
      "title": "MQTT-beheer",
      "subtitle": "Stel de optionele MQTT-brug in voor het publiceren van de status, beveiligde opdrachten, ontvangst van sensorgebeurtenissen, koppelingen per sensor en Discovery.",
      "sections": {
        "overview": "Overzicht",
        "publishing": "Publiceren",
        "commands": "Opdrachten",
        "sensors": "Sensoren",
        "discovery": "Discovery",
        "advanced": "Geavanceerd",
        "tagReaders": "Tagreaders",
        "help": "Help",
        "diagnostics": "Diagnostiek"
      },
      "fields": {
        "securityEvents": "Beveiligingsgebeurtenissen publiceren",
        "integrationEvents": "Integratiegebeurtenissen publiceren",
        "schema": "MQTT-schema",
        "topicSummary": "Topicoverzicht",
        "commandExample": "Voorbeeld van een opdracht",
        "sensorEventExample": "Voorbeeld van een sensorgebeurtenis"
      },
      "warnings": {
        "mqttUnavailable": "Om MQTT beschikbaar te maken, stel je de MQTT-integratie van Home Assistant in met een broker en gebruik je hier Reload MQTT bridge.",
        "commandTopicEnabled": "MQTT-opdrachten kunnen het alarm bedienen. Gebruik dit alleen met een vertrouwde broker en een vertrouwd netwerk.",
        "commandsWithoutPin": "Opdrachten zonder PIN-code zijn minder veilig. Vereis een PIN-code tenzij de bron volledig wordt vertrouwd.",
        "disarmWithoutPin": "Uitschakelen zonder PIN-code is onveilig, tenzij je broker en netwerk strikt worden vertrouwd.",
        "genericSensorEvents": "Algemene MQTT-sensorgebeurtenissen komen in de normale sensorpijplijn van het alarm terecht.",
        "unknownSensors": "Onbekende MQTT-sensoren zijn toegestaan. Controleer bronnamen en ID's zorgvuldig.",
        "autoPromoteSensors": "Automatisch promoveren kan beheerde sensoren aanmaken op basis van nieuwe MQTT-ID's.",
        "retainEvents": "Behouden (retained) gebeurtenisberichten kunnen abonnees in verwarring brengen en blijven normaal uitgeschakeld.",
        "discoveryEnabled": "MQTT Discovery is geavanceerd en kan dubbele entiteiten aanmaken in deze Home Assistant-instantie."
      },
      "actions": {
        "openMqttManager": "MQTT-beheer openen",
        "openSensors": "Sensorkoppelingen instellen bij Sensoren"
      },
      "status": {
        "bridge": "MQTT-brug",
        "baseTopic": "Basistopic",
        "stateTopic": "Statustopic",
        "commandTopic": "Opdrachttopic",
        "genericSensorTopic": "Algemeen sensortopic",
        "sensorBindings": "Sensorkoppelingen",
        "discovery": "Discovery",
        "reloaded": "Het opnieuw laden van de MQTT-brug is aangevraagd.",
        "testPublished": "Een MQTT-testpublicatie is aangevraagd.",
        "discoveryPublished": "Het publiceren van MQTT-discovery is aangevraagd.",
        "discoveryCleared": "Het wissen van MQTT-discovery is aangevraagd."
      },
      "help": {
        "commands": {
          "summary": "PIN-codes worden nooit door RUBISE Home Alarm teruggepubliceerd. Opdrachtpayloads worden gevalideerd door de bestaande alarmlogica.",
          "title": "Opdrachten en opdrachtresultaten",
          "description": "Abonneer je eerst op het resultaattopic en publiceer daarna een verzoek. Ondersteunde opdrachten zijn PING, STATUS, ARM_HOME, ARM_AWAY, ARM_NIGHT, ARM_VACATION, ARM_CUSTOM_BYPASS en DISARM.",
          "choose": "Voorbeeldopdracht",
          "code": "PIN-code van de RUBISE-gebruiker, als tekst tussen aanhalingstekens zodat voorloopnullen behouden blijven. PING en STATUS hebben die niet nodig.",
          "requestId": "Door de client gegenereerde correlatiewaarde die in het opdrachtresultaat wordt overgenomen.",
          "source": "Vaste clientnaam die wordt gebruikt in de auditcontext en voor het optionele filter Toegestane bronnen.",
          "resultsTitle": "Resultaatafhandeling",
          "results": "accepted geeft aan of RUBISE het verzoek heeft uitgevoerd. Een afgewezen resultaat bevat een veilige reden en de huidige vergrendelingsstatus.",
          "enabled": "Het abonnement op opdrachten is momenteel ingeschakeld.",
          "disabled": "Het abonnement op opdrachten is momenteel uitgeschakeld. Schakel het in onder Opdrachten voordat je gaat testen.",
          "denials": "Veelvoorkomende weigeringsredenen zijn invalid_payload, unknown_command, missing_code, invalid_code, lockout_active, mode_disabled, not_allowed, source_not_allowed en retained_message_ignored."
        },
        "sensors": "Generieke sensor_event accepteert genormaliseerde JSON. MQTT-koppelingen per sensor stel je in op elke beheerde sensor op het tabblad Sensoren.",
        "advanced": "Deze waarden worden getoond voor MQTT-clients en diagnostiek. Gegevenswaarden, modussleutels, gebeurtenisnamen en topicnamen blijven technisch.",
        "securityEvents": "Publiceer alarm-/beveiligingsgebeurtenissen zoals vergrendeling, SOS en geweigerde opdrachten wanneer beschikbaar.",
        "integrationEvents": "Publiceer geselecteerde bridge-/integratiegebeurtenissen, zoals RF Bridge- of ESPHome-activiteit, wanneer ingeschakeld.",
        "intro": "Leer hoe je MQTT-clients verbindt met de broker die Home Assistant gebruikt, begrijp de topics van RUBISE en bouw veilige opdrachten, sensorgebeurtenissen, koppelingen en tagscans.",
        "platform": "Voorbeeldformaat",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Linux- / macOS-shell",
          "raw": "Ruwe payload of topic"
        },
        "bridgeAvailable": "MQTT beschikbaar · {{count}} actieve abonnementen",
        "bridgeAvailable_one": "MQTT beschikbaar · {{count}} actief abonnement",
        "bridgeUnavailable": "MQTT is niet beschikbaar of de verbinding is verbroken",
        "copy": "Kopiëren",
        "copied": "Gekopieerd",
        "copyLabel": "{{label}} kopiëren",
        "copySuccess": "MQTT-voorbeeld gekopieerd.",
        "copyFailed": "De browser kon dit MQTT-voorbeeld niet kopiëren.",
        "broker": {
          "title": "Instelling van broker en verbinding",
          "description": "Een MQTT-broker is de berichtenserver die Home Assistant, RUBISE en MQTT-clients delen. RUBISE gebruikt de MQTT-integratie van Home Assistant; het verbindt niet rechtstreeks met de broker en bewaart geen brokergegevens.",
          "whereTitle": "Waar de broker draait",
          "whereBody": "Gebruik de Mosquitto Broker-add-on op Home Assistant OS, een andere vertrouwde machine in het lokale netwerk of een andere broker die al voor Home Assistant is ingesteld.",
          "addressTitle": "Welk adres je gebruikt",
          "addressBody": "127.0.0.1 is de machine waarop mosquitto_pub draait. Gebruik vanaf een andere computer de LAN-hostnaam of het IP-adres van de brokermachine.",
          "integrationTitle": "Verbinding met Home Assistant",
          "integrationBody": "Stel Instellingen → Apparaten en services → MQTT in met de brokerhost, poort, authenticatie en TLS-instellingen. MQTT Manager is beschikbaar zodra Home Assistant verbinding heeft gemaakt.",
          "securityTitle": "Poorten en beveiliging",
          "securityBody": "Poort 1883 betekent meestal onversleutelde MQTT en 8883 meestal MQTT via TLS, maar gebruik de waarden die op jouw broker zijn ingesteld. Houd opdrachttopics binnen een vertrouwd netwerk.",
          "stepInstall": "Installeer of bepaal de MQTT-broker en maak inloggegevens aan volgens de documentatie van de broker.",
          "stepIntegration": "Verbind de MQTT-integratie van Home Assistant met die broker en controleer of die beschikbaar is.",
          "stepEnable": "Schakel de RUBISE MQTT-bridge in en schakel daarna alleen de inkomende functies in die je wilt gebruiken.",
          "stepSubscribe": "Abonneer je op een status- of resultaattopic voordat je een testverzoek publiceert.",
          "authNote": "Geauthenticeerde clients hebben mogelijk -u <USERNAME> en de beveiligde wachtwoordoptie van hun client nodig. Voeg TLS-opties zoals --cafile alleen toe als de broker dat vereist. RUBISE slaat deze clientargumenten nooit op."
        },
        "topics": {
          "title": "Topics en berichtrichting",
          "description": "Een topic is het benoemde kanaal dat publishers en subscribers gebruiken. Deze waarden volgen de huidige RUBISE-configuratie.",
          "purpose": "Doel",
          "topic": "Huidig topic",
          "direction": "Richting",
          "behavior": "Gedrag",
          "availability": "Beschikbaarheid",
          "availabilityDescription": "Behouden online/offline-status van de bridge.",
          "state": "Eenvoudige status",
          "stateDescription": "Behouden, machineleesbare alarmstatus.",
          "status": "Uitgebreide status",
          "statusDescription": "Behouden JSON-status voor dashboards en panelen.",
          "events": "Gebeurtenissenstroom",
          "eventsDescription": "Niet-behouden alarm-, beveiligings-, integratie- en optionele sensorgebeurtenissen.",
          "commands": "Opdrachten",
          "commandsDescription": "Niet-behouden verzoeken die RUBISE ontvangt en valideert.",
          "commandResults": "Opdrachtresultaten",
          "commandResultsDescription": "Niet-behouden resultaat (geaccepteerd of geweigerd), gekoppeld via request_id.",
          "sensorEvents": "Generieke sensorgebeurtenissen",
          "sensorEventsDescription": "Niet-behouden genormaliseerde sensor-JSON die RUBISE ontvangt.",
          "retainWarning": "Behoud beschikbaarheid, status en uitgebreide status wanneer een actuele momentopname nuttig is. Behoud nooit opdrachten, generieke sensorgebeurtenissen of tagscans."
        },
        "direction": {
          "inbound": "Client → RUBISE",
          "outbound": "RUBISE → broker"
        },
        "genericSensors": {
          "title": "Generieke sensorgebeurtenissen",
          "description": "Gebruik sensor_event wanneer de publisher een volledig genormaliseerd sensorobject kan sturen met een ID, type, gebeurtenis en status.",
          "enabled": "Generieke sensorgebeurtenissen worden momenteel geaccepteerd.",
          "disabled": "Generieke sensorgebeurtenissen worden momenteel niet geaccepteerd. Schakel dit in onder Sensoren voordat je gaat testen.",
          "distinction": "Generieke sensorgebeurtenissen beschrijven al een genormaliseerde RUBISE-gebeurtenis. Koppelingen per sensor vertalen in plaats daarvan de bestaande eenvoudige statuspayload van een apparaat naar die genormaliseerde vorm."
        },
        "bindings": {
          "title": "MQTT-koppelingen per sensor",
          "description": "MQTT-statuskoppelingen stel je in op beheerde sensoren op het tabblad Sensoren. Ze abonneren zich op een bestaand apparaattopic en vertalen de tekst- of JSON-status naar een RUBISE-sensorgebeurtenis.",
          "openSensors": "Sensoren openen",
          "stepNew": "Voor een nieuwe MQTT-sensor open je Sensoren → MQTT-sensoren → MQTT-sensor toevoegen.",
          "stepExisting": "Bewerk een bestaande beheerde sensor en voeg een MQTT-statustopickoppeling toe.",
          "stepConfigure": "Stel het exacte topic, het payloadformaat, QoS, geaccepteerde waarden, JSON-paden en het beleid voor behouden berichten in.",
          "stepReload": "Sla de sensor op en laad de MQTT-bridge opnieuw als een gewijzigd abonnement nog niet actief is.",
          "choose": "Ingestelde koppeling",
          "topic": "Exacte topic",
          "format": "Formaat en QoS",
          "acceptedActive": "Open- / actieve waarden",
          "acceptedInactive": "Gesloten / inactieve waarden",
          "paths": "JSON-paden: status={{state}}, sensor-ID={{id}}, vereist ID={{match}}. Dit zijn eenvoudige puntpaden, geen volledige JSONPath.",
          "mapping": "Lijsten met tekstpayloads zijn exact en hoofdlettergevoelig. Contactsensoren koppelen open/gesloten-waarden aan contactstatussen; bewegingssensoren en andere sensoren koppelen de ingestelde actieve/inactieve waarden op basis van het type beheerde sensor.",
          "observability": "Afgewezen koppelingspayloads activeren het alarm nooit. Veilige redenen worden gelogd en MQTT_SENSOR_EVENT_REJECTED wordt op de gebeurtenissenstroom uitgezonden als het publiceren van gebeurtenissen beschikbaar is; PIN-codes en geheimen van toegangsmiddelen zijn daarin niet opgenomen.",
          "noBindings": "Er zijn geen MQTT-statuskoppelingen ingesteld. Gebruik Sensoren openen om er een te maken en kom dan terug voor voorbeelden op maat.",
          "bridgeDisabled": "De MQTT-bridge is uitgeschakeld.",
          "globalDisabled": "Algemene MQTT-sensorkoppelingen zijn uitgeschakeld.",
          "sensorDisabled": "De beheerde sensor is uitgeschakeld.",
          "bindingDisabled": "Deze koppeling is uitgeschakeld.",
          "topicMissing": "Deze koppeling heeft geen topic.",
          "wildcardTopic": "Wildcardtopics zijn niet toegestaan voor sensorkoppelingen.",
          "reservedTopic": "Dit topic botst met een gereserveerd RUBISE-topic.",
          "ready": "Deze koppeling komt in aanmerking voor een abonnement.",
          "qos": "QoS"
        },
        "readers": {
          "title": "MQTT-tagreaders",
          "description": "Een tagreader abonneert zich op één exact topic en biedt een toegangsmiddel aan het uniforme identiteitssysteem aan. Dit is niet hetzelfde als het opdrachttopic van het alarm.",
          "choose": "Ingestelde reader",
          "topic": "Exact scantopic",
          "payload": "Payloadformaat en JSON-pad",
          "mode": "Readermodus",
          "policy": "Authenticatie en normalisatie",
          "noReaders": "Er zijn geen MQTT-tagreaders ingesteld. Voeg er een toe onder Tagreaders om een voorbeeld op maat te maken.",
          "safety": "Onbekende toegangsmiddelen doen standaard niets. Behouden scans worden geweigerd, herhaalde gebeurtenis-ID's en wachttijden voorkomen dubbele meldingen, en elke alarmactie loopt nog steeds via de normale autorisatieketen."
        },
        "examples": {
          "subscribeStatus": "Op uitgebreide status abonneren",
          "subscribeResults": "Op opdrachtresultaten abonneren",
          "publishCommand": "Geselecteerde opdracht publiceren",
          "publishSensorEvent": "Generieke sensorgebeurtenis publiceren",
          "publishBindingActive": "Open of actieve koppelingsstatus publiceren",
          "publishBindingInactive": "Gesloten of inactieve koppelingsstatus publiceren",
          "publishTagScan": "Scan van tagreader publiceren"
        },
        "rejections": {
          "reason": "Reden",
          "meaning": "Betekenis",
          "action": "Wat je controleert",
          "effect": "Effect op alarm",
          "invalidPayload": "Het verwerken van de JSON of payload is mislukt.",
          "notMapped": "De waargenomen status kwam met geen van de ingestelde payloadlijsten overeen.",
          "idMismatch": "Een JSON-bericht op een gedeeld topic hoort bij een andere sensor-ID.",
          "retained": "De broker markeerde het bericht als behouden en het veiligheidsbeleid heeft het geweigerd.",
          "internal": "De genormaliseerde sensorverwerking was niet beschikbaar of de verwerking is mislukt.",
          "noSubscription": "Geen abonnement",
          "noSubscriptionMeaning": "RUBISE heeft het bericht nooit ontvangen omdat de bridge, de algemene koppeling, de sensor, de koppeling of het topic niet actief is.",
          "checkJson": "Controleer de JSON en de ingestelde puntpaden.",
          "checkLists": "Controleer of spelling en hoofdletters exact overeenkomen met de geaccepteerde waarden.",
          "checkId": "Controleer json_sensor_id_path en match_sensor_id.",
          "publishWithoutRetain": "Publiceer zonder de retain-vlag.",
          "checkLogs": "Bekijk de veilige Home Assistant-logs en de beschikbaarheid van de bridge.",
          "reload": "Schakel alle vereisten in, gebruik een exact, niet-gereserveerd topic en laad de bridge opnieuw.",
          "noTrigger": "Afgewezen; geen alarmactivering.",
          "intentionalIgnore": "Genegeerd voor deze koppeling.",
          "notReceived": "Er bereikt geen gebeurtenis de sensorverwerking."
        },
        "troubleshooting": {
          "title": "Probleemoplossing en veiligheid",
          "unavailable": "MQTT niet beschikbaar betekent dat Home Assistant geen verbinding heeft met een broker of dat de MQTT-integratie niet is geladen.",
          "noResult": "Als opdrachten geen resultaat opleveren, abonneer je eerst, controleer je de exacte huidige topics, schakel je opdrachtresultaten in en controleer je of de bron is toegestaan.",
          "invalidPayload": "Gebruik echte JSON in productie. Gebruikers van PowerShell kunnen beter ConvertTo-Json gebruiken om te voorkomen dat aanhalingstekens verdwijnen.",
          "retained": "Verwijder behouden opdracht-, sensor- of scanberichten van de broker voordat je clients opnieuw verbindt.",
          "reload": "Laad de MQTT-bridge opnieuw na het wijzigen van topics, koppelingen, readers of Discovery-instellingen als abonnementen niet worden bijgewerkt.",
          "privacy": "RUBISE neemt geen PIN-codes, ruwe toegangsgegevens of brokerwachtwoorden op in gepubliceerde resultaten of normale diagnostiek."
        }
      },
      "errors": {
        "actionFailed": "MQTT-actie mislukt."
      },
      "modern": {
        "outbound": "Uitgaand publiceren",
        "inbound": "Inkomende functies",
        "attention": "Aandacht nodig",
        "bridgeHealth": "Gezondheid van de brug",
        "editReader": "Reader bewerken",
        "section": "Sectie van MQTT-beheer",
        "subscriptions": "Abonnementen",
        "security": "Beveiligingshouding",
        "summary": "Operationeel MQTT-overzicht",
        "collapseReader": "Instellingen van de reader inklappen",
        "outboundHelp": "Status- en gebeurteniskanalen die RUBISE publiceert.",
        "noAttention": "Er zijn geen MQTT-configuratiewaarschuwingen die aandacht nodig hebben.",
        "attentionHelp": "Instellingen of omstandigheden tijdens het draaien die de moeite van een controle waard zijn.",
        "securityHelp": "Beschermingen met grote impact en optioneel discovery-gedrag.",
        "schemaHelp": "Huidig MQTT-schema van RUBISE en het ingestelde topicregister.",
        "bridgeHealthHelp": "Beschikbaarheid van Home Assistant MQTT en het huidige verbindingsoverzicht van RUBISE.",
        "advancedDescription": "Bekijk het actieve schema, het topicregister en veilige voorbeeldpayloads.",
        "tagReadersDescription": "Beheer vertrouwde MQTT-readers voor toegangsmiddelen zonder waarden van toegangsmiddelen bloot te geven.",
        "sensorsDescription": "Ontvang genormaliseerde sensorgebeurtenissen en beheer MQTT-statuskoppelingen per sensor.",
        "inboundHelp": "Opdrachten, sensorgebeurtenissen, koppelingen en readers voor toegangsmiddelen die RUBISE accepteert.",
        "discoveryDescription": "Publiceer optionele entiteiten voor Home Assistant MQTT Discovery en kies welke beheerde sensorbronnen in aanmerking komen.",
        "publishingDescription": "Kies welke status- en gebeurtenisstromen van RUBISE worden gepubliceerd en hoe behouden (retained) status wordt behandeld.",
        "overviewDescription": "Bekijk in één oogopslag de gezondheid van de brug, het uitgaande publiceren, de inkomende besturing en de veiligheidsinstellingen.",
        "commandsDescription": "Bedien het alarm via een vertrouwd MQTT-opdrachttopic met de bestaande autorisatiepijplijn."
      },
      "sensorsTab": {
        "add": "MQTT-sensor toevoegen",
        "turnOn": "Inschakelen",
        "listTitle": "MQTT-sensoren",
        "online": "Online",
        "offline": "Offline",
        "silent": "Stil",
        "tamper": "Sabotage",
        "healthSensors": "MQTT-sensoren",
        "listen": "Luisteren",
        "lowBatteryCount": "Batterij bijna leeg",
        "healthTitle": "Gezondheid van sensoren",
        "state": "Status: {{value}}",
        "edit": "Bewerken bij Sensoren",
        "battery": "Batterij {{value}}%",
        "batteryLow": "Batterij bijna leeg {{value}}%",
        "open": "MQTT-sensoren openen",
        "lastMessage": "Laatste bericht: {{value}}",
        "importZigbee2mqtt": "Importeren uit Zigbee2MQTT",
        "genericTitle": "Geavanceerd: gedeeld topic voor sensorgebeurtenissen",
        "empty": "Nog geen MQTT-sensoren. Gebruik MQTT-sensor toevoegen.",
        "healthHelp": "Onlinestatus, batterij en stilte van MQTT-sensoren.",
        "inputOff": "MQTT-sensorinvoer staat uit, dus MQTT-sensoren worden genegeerd.",
        "summary": "Sensoren: {{sensors}} · Online: {{online}} · Offline: {{offline}} · Aandacht nodig: {{attention}}",
        "description": "Sensoren die via MQTT melden, met hun gezondheid. Voeg sensoren hier of bij Sensoren toe."
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "Afwezig inschakelen",
          "arm_home": "Thuis inschakelen",
          "arm_night": "Nacht inschakelen",
          "arm_vacation": "Vakantie inschakelen",
          "arm_custom_bypass": "Aangepaste bypass inschakelen",
          "disarm": "Uitschakelen"
        },
        "compatible": "Compatibel",
        "title": "Opdrachtformaat",
        "strict": "Strikt (RUBISE)",
        "shellExample": "Test via de opdrachtregel",
        "haExample": "MQTT-alarmpaneel van Home Assistant",
        "stateNames": "Statusnamen op het statustopic",
        "help": "Kies wat het opdrachttopic accepteert.",
        "payloadNames": "Opdrachtnamen (laat leeg voor de standaardnamen)",
        "disarmNeedsCode": "In de compatibele modus vereist uitschakelen altijd een code.",
        "stateNamesHelp": "Laat leeg om de statusnamen van Home Assistant te publiceren (armed_away, disarmed…). Stel alleen een naam in als je toetsenpaneel een andere verwacht.",
        "strictHelp": "Elke opdracht voor in- of uitschakelen moet een aanvraag-ID en een verlooptijd bevatten. Herhaalde of late berichten worden geweigerd. Gebruik dit voor je eigen automatiseringen en RUBISE-apparaten.",
        "compatibleHelp": "Accepteert wat standaard MQTT-alarmtoetsenpanelen sturen: platte ARM_AWAY of DISARM, of JSON met command en code. Gebruik dit voor het MQTT-alarmpaneel van Home Assistant, toetsenpanelen in Alarmo-stijl en tablets aan de muur.",
        "compatibleRisk": "Iedereen die naar dit topic kan publiceren, kan opdrachten proberen. Uitschakelen vereist in deze modus altijd een code, en foute codes tellen mee voor de PIN-vergrendeling. Beveilig je broker met een gebruikersnaam en wachtwoord."
      },
      "getStarted": {
        "fix": {
          "zones": "Zones openen",
          "haMqtt": "MQTT instellen",
          "broker": "MQTT-instellingen openen"
        },
        "status": {
          "broker": "Broker niet verbonden",
          "haMqtt": "De MQTT-integratie van Home Assistant is niet ingesteld"
        },
        "steps": {
          "input": "MQTT-sensorinvoer aan",
          "haMqtt": "MQTT-integratie van Home Assistant",
          "sensors": "Toegevoegde MQTT-sensoren: {{count}}",
          "sensors_one": "Toegevoegde MQTT-sensoren: {{count}}",
          "broker": "Verbonden met de MQTT-broker",
          "zones": "Sensoren in een zone: {{count}} van {{total}}",
          "zones_one": "Sensoren in een zone: {{count}} van {{total}}"
        },
        "title": "Aan de slag met MQTT-sensoren",
        "help": {
          "input": "Schakelt de MQTT-brug en de koppelingen per sensor in.",
          "sensors": "De begeleide instelling luistert terwijl je elke sensor activeert.",
          "haMqtt": "Voeg de MQTT-integratie toe bij Instellingen → Apparaten en services.",
          "broker": "Controleer of de broker draait en of de MQTT-integratie kan inloggen.",
          "zones": "Een sensor zonder zone telt in elke inschakelmodus mee."
        },
        "description": "Een paar stappen van nog geen MQTT naar sensoren die je huis beschermen."
      }
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge intern",
      "externalRfBridge": "RF Bridge extern",
      "mqtt": "MQTT",
      "haEntity": "HA-entiteit",
      "custom": "Eigen",
      "unknown": "Onbekend",
      "unmanaged": "Onbeheerd",
      "camera": "Camera"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Uitgeschakeld",
        "arming": "Schakelt in",
        "arming_home": "Thuis schakelt in",
        "arming_away": "Afwezig schakelt in",
        "armed_home": "Ingeschakeld (thuis)",
        "armed_away": "Ingeschakeld (afwezig)",
        "armed_night": "Ingeschakeld (nacht)",
        "armed_vacation": "Ingeschakeld (vakantie)",
        "armed_custom_bypass": "Ingeschakeld (aangepaste bypass)",
        "pending": "Ingangsvertraging",
        "triggered": "Geactiveerd",
        "unavailable": "Niet beschikbaar",
        "unknown": "Onbekend",
        "lockedOut": "Geblokkeerd"
      },
      "actions": {
        "armHome": "Thuis inschakelen",
        "armAway": "Afwezig inschakelen",
        "armNight": "Nacht inschakelen",
        "armVacation": "Vakantie inschakelen",
        "armCustomBypass": "Aangepast inschakelen",
        "disarm": "Uitschakelen",
        "clear": "Wissen",
        "enter": "Enter",
        "backspace": "Backspace",
        "history": "Geschiedenis",
        "guidedTest": "Begeleide alarmtest uitvoeren"
      },
      "timers": {
        "exit_delay": "Uitgangsvertraging",
        "entry_delay": "Ingangsvertraging",
        "trigger_timeout": "Alarmduur",
        "lockout": "PIN-blokkering"
      },
      "messages": {
        "ready": "Gereed",
        "readyToArm": "Klaar om in te schakelen",
        "sensorsActive": "{{count}} sensoren actief",
        "sensorsActive_one": "{{count}} sensor actief",
        "noModesEnabled": "Geen inschakelmodi ingeschakeld. Configureer modi in RUBISE Home Alarm.",
        "enterPin": "Voer PIN-code in",
        "pinRequired": "PIN-code vereist",
        "wrongPin": "Onjuiste PIN-code",
        "pinLocked": "PIN-code geblokkeerd",
        "commandAccepted": "Opdracht geaccepteerd",
        "commandUnavailable": "Opdracht niet beschikbaar",
        "commandNotAllowed": "Opdracht niet toegestaan",
        "missingCode": "PIN-code vereist",
        "invalidPayload": "Ongeldige opdrachtpayload",
        "triggeredBy": "Geactiveerd door {{sensor}}",
        "recentActivity": "Recente activiteit",
        "activeSensors": "Actieve sensoren",
        "lastAction": "Laatste actie",
        "sourceHealth": "Status van bron",
        "configError": "Configureer een alarm_control_panel-entiteit voor deze kaart.",
        "eventsUnavailable": "Live-updates niet beschikbaar; mogelijk is terugvallen op polling nodig.",
        "safetyGestureEnabled": "Veiligheidsgebaar ingeschakeld"
      },
      "editor": {
        "layout": "Indeling",
        "autoProfile": "Automatisch profiel",
        "updateMode": "Updatemodus",
        "pinEntryMode": "Modus voor PIN-invoer",
        "showRecentSensors": "Recente sensoren tonen",
        "showActiveSensors": "Actieve sensoren tonen",
        "showZones": "Zones tonen",
        "showSourceHealth": "Status van bronnen tonen",
        "sosEnabled": "Veiligheidsgebaar",
        "sosGesture": "Gebaar",
        "sosHoldSeconds": "Seconden ingedrukt houden",
        "activityTimeFormat": {
          "label": "Activiteitstijd",
          "elapsed": "Hoe lang geleden",
          "clock": "Kloktijd",
          "both": "Beide"
        },
        "moreViewMode": {
          "label": "Weergave van meer details",
          "takeover": "Kaartscherm",
          "dialog": "Pop-up"
        },
        "iconUrl": {
          "label": "URL van eigen pictogram",
          "description": "Optionele afbeeldings-URL. Als die niet beschikbaar is, wordt het RUBISE-embleem gebruikt."
        },
        "hiddenAction": {
          "title": "Verborgen actie",
          "enabled": "Verborgen actie inschakelen",
          "description": "Optioneel verborgen gebaar voor nood-/SOS-acties zonder zichtbare SOS-knop.",
          "gesture": "Gebaar",
          "gestures": {
            "disabled": "Uitgeschakeld",
            "cornerTopLeft": "Linkerbovenhoek ingedrukt houden",
            "cornerTopRight": "Rechterbovenhoek ingedrukt houden",
            "cornerBottomLeft": "Linkerbenedenhoek ingedrukt houden",
            "cornerBottomRight": "Rechterbenedenhoek ingedrukt houden",
            "holdDisarm": "Uitschakelen ingedrukt houden",
            "holdPinButton": "Toets van het codepaneel ingedrukt houden"
          },
          "holdSeconds": "Duur van ingedrukt houden",
          "pinButton": "Toets van het codepaneel",
          "confirm": "Bevestiging vereisen",
          "disarmWarning": "Als Uitschakelen om PIN-codebevestiging vraagt, stel dan als reserve een gebaar met een toets van het codepaneel in."
        },
        "language": {
          "label": "Taal",
          "auto": "Auto",
          "description": "Auto volgt de taal van het RUBISE-paneel als die beschikbaar is, daarna de taal van Home Assistant, met Engels als terugval."
        }
      },
      "pin": {
        "code": "Code",
        "enterCode": "Voer code in",
        "enterCodeForAction": "Voer code in om {{action}}"
      },
      "status": {
        "ready": "Gereed",
        "readyToArm": "Klaar om in te schakelen",
        "protected": "Beschermd",
        "stateUnavailable": "Status niet beschikbaar",
        "alarmTriggered": "Alarm geactiveerd",
        "triggeredBy": "Geactiveerd door {{sensor}}",
        "entryDelay": "Ingangsvertraging · {{time}}",
        "exitDelay": "Uitgangsvertraging · {{time}}",
        "lockedOutRemaining": "Geblokkeerd · {{time}}",
        "activeSensors": "{{count}} actieve sensoren",
        "activeSensors_one": "{{count}} actieve sensor",
        "lastSensor": "Laatste sensor: {{sensor}}",
        "lastActivity": "Laatste activiteit: {{sensor}}"
      },
      "sections": {
        "activeSensors": "Actieve sensoren",
        "recentActivity": "Recente activiteit"
      },
      "sensors": {
        "more": "+ {{count}} meer",
        "more_one": "+ {{count}} meer",
        "noneActive": "Geen actieve sensoren",
        "noRecentActivity": "Geen recente activiteit"
      },
      "more": {
        "showAll": "Alles tonen",
        "back": "Terug",
        "close": "Sluiten",
        "recentActivityTitle": "Recente activiteit",
        "activeSensorsTitle": "Actieve sensoren",
        "count": "{{count}} items",
        "count_one": "{{count}} item"
      },
      "hiddenAction": {
        "ready": "Actie gereed",
        "confirm": "Bevestigen",
        "cancel": "Annuleren",
        "sent": "Actie verzonden",
        "failed": "Actie mislukt",
        "prompt": "Bevestig deze actie of annuleer."
      },
      "sensorStates": {
        "open": "Open",
        "closed": "Gesloten",
        "detected": "Gedetecteerd",
        "clear": "In rust",
        "active": "Actief",
        "inactive": "Inactief",
        "wet": "Nat",
        "dry": "Droog",
        "on": "Aan",
        "off": "Uit",
        "cleared": "In rust",
        "alarm": "Alarm",
        "triggered": "Geactiveerd",
        "motion": "Beweging",
        "no_motion": "Geen beweging",
        "normal": "Normaal",
        "idle": "Inactief",
        "activity": "Activiteit"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "Eigen sensor"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "Geaccepteerd",
        "armingHome": "Thuis schakelt in",
        "armingAway": "Afwezig schakelt in",
        "armingNight": "Nacht schakelt in",
        "armingVacation": "Vakantie schakelt in",
        "armingCustom": "Aangepast schakelt in",
        "disarmed": "Uitgeschakeld",
        "sending": "Verzenden...",
        "confirming": "Bevestigen...",
        "triggering": "Activeren...",
        "codeRequired": "Code vereist",
        "invalidCode": "Ongeldige code",
        "lockedOut": "Geblokkeerd - {{time}}",
        "commandNotAllowed": "Opdracht niet toegestaan",
        "cannotArmOpenSensors": "Inschakelen niet mogelijk - sensoren open",
        "alarmUnavailable": "Alarm niet beschikbaar",
        "commandRejected": "Opdracht geweigerd",
        "sosAcknowledged": "SOS bevestigd",
        "sosCleared": "SOS afgesloten"
      },
      "settings": {
        "title": "Overzichtskaart",
        "description": "Configureer de compacte alarmkaart op het tabblad Overzicht.",
        "theme": {
          "label": "Kaartthema",
          "description": "Kies de kleurstijl van de alarmkaart van Overzicht.",
          "options": {
            "merlot": "Merlot",
            "rubise": "RUBISE",
            "blue": "Blauw",
            "noir": "Noir",
            "red": "Rood",
            "gold": "Goud",
            "green": "Groen",
            "pink": "Roze",
            "auto": "Auto"
          }
        },
        "matchThemeElements": {
          "label": "Bedieningselementen van de kaart aan thema aanpassen",
          "description": "Pas de gekozen themakleur toe op actieknoppen, accenten van het codepaneel, activiteitspanelen, randen en gloed. Kritieke alarmstatussen gebruiken nog steeds waarschuwingskleuren."
        },
        "themeGlow": {
          "label": "Gloed van het thema",
          "description": "Geef de kaart een zachte gloed en een vleugje van de themakleur. Zet uit voor een effen kaart.",
          "options": {
            "off": "Uit",
            "soft": "Zacht",
            "full": "Vol"
          }
        },
        "showHeaderIcon": {
          "label": "Koptekstpictogram tonen",
          "description": "Toon het RUBISE-embleem, of je eigen afbeelding, naast de kaarttitel."
        },
        "activeSensorLimit": {
          "label": "Getoonde actieve sensoren",
          "description": "Stel in op 0 om Actieve sensoren te verbergen. Gebruik hogere waarden voor monitor- of wandpaneelindelingen."
        },
        "recentActivityLimit": {
          "label": "Getoonde recente activiteit",
          "description": "Stel in op 0 om Recente activiteit te verbergen."
        },
        "keypadMode": {
          "label": "Gedrag van het codepaneel",
          "description": "Altijd tonen is handig voor wandpanelen.",
          "options": {
            "auto": "Tonen wanneer nodig",
            "always": "Codepaneel altijd tonen",
            "hidden": "Codepaneel verbergen"
          }
        },
        "pinPromptArm": {
          "label": "PIN-vraag bij inschakelen",
          "description": "Bepaalt wanneer de kaart om een PIN-code vraagt voordat wordt ingeschakeld. De PIN-controles van de backend blijven gelden."
        },
        "pinPromptDisarm": {
          "label": "PIN-vraag bij uitschakelen",
          "description": "Bepaalt wanneer de kaart om een PIN-code vraagt voordat wordt uitgeschakeld. De PIN-controles van de backend blijven gelden."
        },
        "pinPrompt": {
          "options": {
            "system": "Alarminstellingen gebruiken",
            "always": "Altijd eerst vragen",
            "onReject": "Alleen vragen als het nodig is"
          }
        },
        "fastFeedback": {
          "label": "Snelle visuele feedback",
          "description": "Werk de kaart direct bij terwijl Home Assistant nog de alarmstatus moet bevestigen."
        },
        "showSensorSource": {
          "label": "Sensorbron tonen"
        },
        "showSensorDuration": {
          "label": "Sensorduur tonen"
        },
        "layout": {
          "label": "Kaartindeling",
          "description": "Kies hoeveel informatie de alarmkaart van Overzicht toont.",
          "options": {
            "auto": "Auto",
            "compact": "Compact",
            "standard": "Standaard",
            "monitor": "Monitor",
            "wallPanel": "Wandpaneel"
          }
        },
        "pinTakeoverEnabled": {
          "label": "Scherm voor PIN-bevestiging",
          "description": "Toon een gericht scherm voor PIN-bevestiging voordat beveiligde alarmopdrachten worden verzonden."
        },
        "pinTakeoverTimeout": {
          "label": "Time-out voor PIN-bevestiging",
          "description": "Hoe lang het bevestigingsscherm open blijft voordat het automatisch wordt geannuleerd."
        },
        "keypadButtonSize": {
          "label": "Grootte van de toetsen",
          "description": "Kies de toetsgrootte voor de alarmkaart van Overzicht."
        },
        "keypadDensity": {
          "label": "Afstand tussen toetsen",
          "description": "Kies hoe dicht de toetsen bij elkaar staan."
        },
        "unavailableGrace": {
          "label": "Respijtperiode bij niet beschikbaar",
          "description": "Houd de laatst bekende kaartstatus zoveel seconden zichtbaar terwijl Home Assistant opnieuw verbinding maakt. Stel in op 0 om Niet beschikbaar meteen te tonen."
        },
        "sos": {
          "title": "Weergave van SOS / dwang",
          "description": "Bepaal hoe de Slimme alarmkaart actieve noodincidenten toont. Stille dwang blijft verborgen, tenzij je dit expliciet inschakelt.",
          "showSosIncidents": {
            "label": "SOS-incidenten tonen",
            "description": "Toon zichtbare SOS- of luide paniekincidenten op de kaart."
          },
          "showDuressIncidents": {
            "label": "Dwangincidenten tonen",
            "description": "Toon stille dwangincidenten op deze kaart. Laat dit uit voor gedeelde of openbare dashboards."
          },
          "showButton": {
            "label": "Zichtbare SOS-knop tonen",
            "description": "Voegt een SOS-knop toe die je ingedrukt moet houden om te bevestigen. Standaard uitgeschakeld om onbedoelde paniekacties te voorkomen."
          },
          "holdSeconds": {
            "label": "Houdtijd van de SOS-knop",
            "description": "Hoe lang de zichtbare SOS-knop ingedrukt moet blijven voordat de bevestiging verschijnt."
          },
          "showAcknowledge": {
            "label": "Actie Bevestigen tonen",
            "description": "Laat de kaart actieve incidenten bevestigen wanneer het beleid van de backend dat toestaat."
          },
          "showClear": {
            "label": "Actie Afsluiten tonen",
            "description": "Laat de kaart actieve incidenten afsluiten wanneer het beleid van de backend dat toestaat."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "Scherm voor PIN-bevestiging",
        "pinTakeoverTimeout": "Time-out voor PIN-bevestiging",
        "keypadButtonSize": "Grootte van de toetsen",
        "keypadDensity": "Afstand tussen toetsen",
        "advancedKeypad": "Opties voor codepaneel",
        "keypadMode": "Gedrag van het codepaneel",
        "activeSensorLimit": "Getoonde actieve sensoren",
        "recentActivityLimit": "Getoonde recente activiteit"
      },
      "keypad": {
        "size": {
          "auto": "Auto",
          "small": "Klein",
          "medium": "Gemiddeld",
          "large": "Groot",
          "xl": "Extra groot",
          "custom": "Aangepast"
        },
        "density": {
          "compact": "Compact",
          "balanced": "Gebalanceerd",
          "comfortable": "Ruim"
        }
      },
      "takeover": {
        "title": "Opdracht bevestigen",
        "prompt": "Voer een geldige PIN-code in om {{action}} te bevestigen.",
        "cancel": "Annuleren",
        "ok": "OK",
        "timeout": "Annuleert over {{seconds}}s",
        "accepted": "Opdracht geaccepteerd",
        "cancelled": "Invoer van PIN-code geannuleerd",
        "expired": "Time-out bij invoer van PIN-code",
        "invalidPin": "Ongeldige PIN-code",
        "lockedOut": "Geblokkeerd",
        "commandRejected": "Opdracht geweigerd"
      },
      "layouts": {
        "monitorLabel": "Sensormonitor",
        "recentCount": "{{count}} recent",
        "recentCount_one": "{{count}} recent"
      },
      "pin": {
        "sosControlGeneric": "Actie beschikbaar - voer de PIN-code voor beheer in",
        "sosControlAcknowledge": "SOS actief - voer de SOS-PIN-code in om te bevestigen",
        "sosControlClear": "SOS actief - voer de SOS-PIN-code in om af te sluiten",
        "sosControlAcknowledgeThenClear": "SOS actief - voer de SOS-PIN-code in om te bevestigen. Voer hem nogmaals in om af te sluiten."
      },
      "unavailable": {
        "stateUnavailable": "Status niet beschikbaar",
        "reconnecting": "Opnieuw verbinden...",
        "lastKnown": "Laatst bekend",
        "reconnectingLastKnown": "Opnieuw verbinden... de laatst bekende status wordt getoond.",
        "commandNotSent": "De opdracht kon niet worden verzonden. Home Assistant maakt opnieuw verbinding."
      },
      "sos": {
        "title": "SOS-incident actief",
        "duressTitle": "Noodincident actief",
        "active": "Actief",
        "acknowledged": "Bevestigd",
        "activeFor": "{{time}} actief",
        "source": "Bron: {{source}}",
        "acknowledge": "Bevestigen",
        "acknowledgeWithPin": "Bevestigen met PIN-code",
        "clear": "Afsluiten",
        "clearWithPin": "Afsluiten met PIN-code",
        "acknowledgeCommand": "SOS-incident bevestigen",
        "clearCommand": "SOS-incident afsluiten",
        "noActiveIncident": "Geen actief SOS-incident",
        "button": "SOS",
        "buttonAria": "Ingedrukt houden om SOS-noodmelding te starten",
        "buttonHold": "{{seconds}}s ingedrukt houden",
        "behaviors": {
          "silent_duress": "Stille dwang",
          "silent_disarm": "Stille dwang",
          "loud_panic": "Luide paniek",
          "incident_only": "Alleen incident",
          "trigger_alarm": "Alarm activeren",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "Nog open",
        "consequenceBypass": "Als ze nog open zijn wanneer het alarm wordt ingeschakeld, worden ze genegeerd totdat ze sluiten.",
        "consequenceViolation": "Als ze nog open zijn wanneer het alarm wordt ingeschakeld, activeren ze het alarm.",
        "armAnyway": "Toch inschakelen",
        "cancel": "Annuleren",
        "cancelled": "Inschakelen geannuleerd.",
        "armingWithOpen": "Schakelt in. Nog open: {{sensors}}",
        "bypassed": "Genegeerd tot gesloten: {{sensors}}",
        "verificationFailed": "Kon deuren en ramen niet controleren.",
        "unavailableSensor": "{{name}} (niet beschikbaar)"
      }
    },
    "alarmCard": {
      "title": "Alarmkaart",
      "description": "Registreer de RUBISE-kaartresource, kopieer dashboardsjablonen en beheer de terugvalstandaarden voor minimaal geconfigureerde kaarten.",
      "sections": {
        "appearance": {
          "title": "Uiterlijk van de terugvalkaart",
          "description": "Bepaal hoe de aangepaste RUBISE-alarmkaart op dashboards verschijnt."
        },
        "content": {
          "title": "Terugvalinhoud van het dashboard",
          "description": "Kies hoeveel sensorinformatie in de kaart verschijnt."
        },
        "keypad": {
          "title": "Terugval voor codepaneel en PIN",
          "description": "Configureer hoe de kaart om PIN-invoer vraagt en die toont."
        },
        "setup": {
          "title": "Installatie van de slimme kaart",
          "description": "Registreer de aangepaste kaartresource en bekijk de handleiding voor handmatige installatie."
        },
        "manual": {
          "title": "Handmatige installatie",
          "description": "Kopieer de resource-URL of de kaart-YAML als je de kaart liever zelf instelt."
        }
      },
      "setupGuidance": {
        "title": "Installatiehulp",
        "description": "Registreer de resource, start Home Assistant opnieuw op of laad het opnieuw, en voeg daarna elke RUBISE-kaart toe en configureer hem in de kaarteditor van het dashboard.",
        "perCard": "Elke dashboardkaart kan een eigen indeling, grootte, thema, codepaneelgedrag en sensorweergave hebben.",
        "globalFallback": "Algemene instellingen zijn alleen terugvalstandaarden. Instellingen per kaart hebben voorrang."
      },
      "templates": {
        "title": "Kaartsjablonen",
        "description": "Kopieer een YAML-configuratie als startpunt voor verschillende soorten dashboards.",
        "standard": "Standaard dashboardkaart",
        "mobile": "Compacte mobiele kaart",
        "wall": "Kaart voor tablet / wandpaneel",
        "monitor": "Sensormonitorkaart",
        "compatibility": "Compatibiliteitskaart",
        "copy": "YAML kopiëren",
        "copied": "Gekopieerd"
      },
      "everyday": {
        "description": "Standaardwaarden voor elke RUBISE-kaart. Een kaart kan ze in de dashboardeditor overschrijven."
      },
      "globalFallback": {
        "title": "Algemene terugvalstandaarden",
        "description": "Alleen gebruikt wanneer een afzonderlijke RUBISE-kaart geen eigen instellingen heeft. Configureer elke kaart in de dashboardeditor voor indelingen per apparaat.",
        "advanced": "Geavanceerde terugvalstandaarden"
      },
      "smartSetup": {
        "title": "Slimme RUBISE Home Alarm-kaart",
        "description": "Registreer de aangepaste kaartresource van RUBISE en start Home Assistant daarna opnieuw op of laad het opnieuw voordat je de kaart aan je dashboard toevoegt.",
        "resource": {
          "title": "Kaartresource",
          "register": "Slimme-kaartresource registreren",
          "check": "Resource controleren",
          "installed": "Geïnstalleerd",
          "missing": "Ontbreekt",
          "reloadRequired": "Geregistreerd",
          "manualRequired": "Handmatige installatie vereist",
          "unknown": "Onbekend",
          "registered": "Geregistreerd",
          "refreshNotice": "Resource geregistreerd. Start Home Assistant opnieuw op of laad het opnieuw voordat je de RUBISE-kaart in de dashboardeditor toevoegt.",
          "reloadNotice": "Start Home Assistant opnieuw op of laad het opnieuw voordat je de RUBISE-kaart in de dashboardeditor toevoegt.",
          "refreshHelp": "Als de kaart niet in de kaartkiezer verschijnt, start Home Assistant dan opnieuw op of laad het opnieuw en open daarna de dashboardeditor opnieuw.",
          "refreshButton": "Home Assistant opnieuw laden",
          "refreshConfirm": "Home Assistant nu opnieuw laden? Niet-opgeslagen dashboardwijzigingen kunnen verloren gaan."
        },
        "suggestions": {
          "title": "Installatiesuggesties",
          "expert": {
            "title": "Expert",
            "description": "Registreer de kaartresource en voeg de kaart daarna handmatig toe aan een willekeurig dashboard."
          },
          "recommended": {
            "title": "Aanbevolen",
            "description": "Gebruik de slimme RUBISE-kaart als je hoofdalarmkaart. Voeg hem na het registreren van de resource handmatig toe aan Overzicht. Je kunt de standaard alarmkaart van Home Assistant zelf verwijderen of verbergen als je maar één zichtbare kaart wilt."
          },
          "compatibility": {
            "title": "Compatibiliteit",
            "description": "Gebruik beide kaarten. Laat de standaard alarmkaart van Home Assistant zichtbaar en voeg de slimme RUBISE-kaart ernaast toe."
          }
        },
        "manual": {
          "title": "Handmatige kaartinstallatie",
          "subtitle": "Resource-URL en voorbeeld-YAML voor geavanceerde/handmatige installatie.",
          "resourceUrl": "Resource-URL",
          "resourceType": "Resourcetype",
          "module": "JavaScript-module",
          "cardYaml": "Kaart-YAML",
          "copyResource": "Resource-URL kopiëren",
          "copyYaml": "Kaart-YAML kopiëren",
          "copied": "Gekopieerd"
        }
      },
      "header": {
        "title": "Alarmkaart",
        "description": "Registreer de RUBISE-kaartresource, start Home Assistant opnieuw op of laad het opnieuw, en voeg daarna elke RUBISE-kaart toe en configureer hem in de kaarteditor van het dashboard.",
        "guidance": "Elke dashboardkaart kan een eigen indeling, grootte, thema, codepaneelgedrag en sensorweergave hebben. Instellingen per kaart hebben voorrang."
      }
    },
    "severity": {
      "info": "Info",
      "warning": "Waarschuwing",
      "critical": "Kritiek",
      "emergency": "Noodgeval"
    },
    "sos": {
      "title": "SOS / dwang",
      "description": "Configureer stille dwang, paniekacties, bronnen alleen voor noodgevallen, incidentmeldingen en externe SOS-automatiseringsgebeurtenissen.",
      "status": {
        "disabled": "Uitgeschakeld",
        "ready": "Gereed",
        "active": "Actief incident",
        "acknowledged": "Bevestigd"
      },
      "profiles": {
        "duress": "Dwang",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "Stille dwang",
        "loudPanic": "Luide paniek",
        "incidentOnly": "Alleen incident",
        "triggerAlarm": "Alarm activeren",
        "silentDuressDescription": "Houdt de normale alarmoppervlakken rustig terwijl een verborgen noodincident wordt aangemaakt en vertrouwde bestemmingen worden gewaarschuwd.",
        "loudPanicDescription": "Maakt een zichtbaar noodincident aan en verstuurt noodmeldingen. Kan worden gecombineerd met sirenes of noodacties.",
        "incidentOnlyDescription": "Maakt een SOS-/dwangincident aan en meldt het zonder de alarmstatus te wijzigen.",
        "triggerAlarmDescription": "Maakt een SOS-/dwangincident aan en activeert het alarm via de normale alarmpijplijn.",
        "silent_duress": {
          "label": "Stille dwang",
          "description": "Houdt de normale alarmoppervlakken rustig terwijl een verborgen noodincident wordt aangemaakt en vertrouwde bestemmingen worden gewaarschuwd."
        },
        "loud_panic": {
          "label": "Luide paniek",
          "description": "Maakt een zichtbaar noodincident aan en verstuurt noodmeldingen. Kan worden gecombineerd met sirenes of noodacties."
        },
        "incident_only": {
          "label": "Alleen incident",
          "description": "Maakt een SOS-/dwangincident aan en meldt het zonder de alarmstatus te wijzigen."
        },
        "trigger_alarm": {
          "label": "Alarm activeren",
          "description": "Maakt een SOS-/dwangincident aan en activeert het alarm via de normale alarmpijplijn."
        }
      },
      "behavior": {
        "title": "Gedrag",
        "guideTitle": "Gedragsgids"
      },
      "fields": {
        "clearAtPanelHelp": "Een dwang- of SOS-PIN-code start een incident, en een gewone PIN-code die op een fysiek paneel wordt ingevoerd beëindigt het, wat deze instelling ook zegt.",
        "enabled": "SOS / dwang inschakelen",
        "enabledHelp": "Staat toe dat nood-PIN-codes, ingestelde bronnen, kaartgebaren en hardwarepanelen SOS- / dwangincidenten aanmaken.",
        "defaultDuressBehavior": "Standaardgedrag bij dwang",
        "defaultDuressBehaviorHelp": "Stille dwang houdt de normale alarmoppervlakken rustig terwijl vertrouwde bestemmingen worden gewaarschuwd.",
        "defaultSosBehavior": "Standaardgedrag bij SOS",
        "defaultSosBehaviorHelp": "Luide paniek is voor expliciete noodsignalen en kan zo worden ingesteld dat het alarm wordt geactiveerd.",
        "blockAudibleDuringDuress": "Automatiseringen stil houden bij dwang",
        "blockAudibleDuringDuressHelp": "Zolang een dwangincident actief is, slaan automatiseringen stappen over die geluid maken, zoals sirenes, luidsprekers en gesproken berichten. Lampen, webhooks en meldingen werken gewoon door. Als je dit uitzet, kan een automatisering een sirene laten klinken en verraden dat iemand om hulp heeft gevraagd.",
        "unknownSoundTitle": "RUBISE kan niet zien of deze stappen geluid maken",
        "unknownSoundBody": "Deze automatiseringsstappen blijven tijdens dwang doorlopen. Als er een sirene of luidspreker mee wordt aangestuurd, kan dat verraden dat iemand om hulp heeft gevraagd. Controleer ze stuk voor stuk en verwijder stappen die geluid maken.",
        "unknownSoundMore": "En nog {{count}}.",
        "unknownSoundMore_one": "En nog {{count}}.",
        "includeDuressDetailsInEvents": "Dwangdetails opnemen in gebeurtenissen",
        "includeDuressDetailsInEventsHelp": "Standaard uit, zodat Home Assistant-gebeurtenissen, MQTT en ESPHome-knooppunten een dwangincident als een gewone stille SOS tonen. Zet dit alleen aan voor privébewaking: alles wat op Home Assistant-gebeurtenissen of MQTT is geabonneerd, kan dan zien dat dwang is gebruikt. Reacties op “SOS afgesloten” worden bij een dwangincident nooit uitgevoerd, ook niet als dit aan staat."
      },
      "incident": {
        "title": "Status van het huidige incident",
        "none": "Geen actief SOS-incident.",
        "activeTitle": "Noodincident actief",
        "acknowledgedTitle": "Noodincident bevestigd",
        "started": "Gestart {{time}}",
        "source": "Bron: {{source}}",
        "clearHelp": "Afsluiten stopt herhaalde meldingen en legt vast wie de noodsituatie heeft opgelost.",
        "acknowledgedBy": "Bevestigd door {{actor}} om {{time}}",
        "acknowledgeHelp": "Bevestigen legt vast dat een beheerder het incident heeft gezien. Het incident blijft actief totdat het wordt afgesloten.",
        "acknowledgeDialogHelp": "Voer een PIN-code van een beheerder of een ingeschakelde PIN-code voor SOS-incidentbeheer in om dit incident te bevestigen.",
        "acknowledgeAdminPinHelp": "Voer een PIN-code van een beheerder in, of een geldige PIN-code voor SOS-incidentbeheer die incidenten mag bevestigen.",
        "clearAdminPinHelp": "Voer een PIN-code van een beheerder in, of een geldige PIN-code voor SOS-incidentbeheer die incidenten mag afsluiten."
      },
      "pins": {
        "title": "PIN-code-instellingen",
        "duressTitle": "Dwang-PIN-code",
        "duressDescription": "Gebruik dit wanneer iemand wordt gedwongen het alarm uit te schakelen. Het systeem kan er normaal uitgeschakeld uitzien, terwijl vertrouwde contacten stil worden gewaarschuwd en een dwangincident wordt vastgelegd.",
        "sosTitle": "SOS-PIN-code",
        "sosDescription": "Gebruik dit voor expliciete paniek- of noodactivering. Afhankelijk van het gekozen gedrag kan het luide paniek veroorzaken, het alarm activeren of een noodsituatie alleen als incident aanmaken.",
        "defaultWarning": "Standaard nood-PIN-codes zijn makkelijk te raden. Wijzig de dwang-PIN-code, de SOS-PIN-code en de PIN-code voor SOS-incidentbeheer voordat je op de SOS- / dwangmodus vertrouwt, of vink “Ik begrijp het” aan om standaard PIN-codes voor tests toe te staan.",
        "newDuressPin": "Nieuwe dwang-PIN-code",
        "newSosPin": "Nieuwe SOS-PIN-code",
        "duressDefaultPin": "Standaard dwang-PIN-code: {{pin}}",
        "sosDefaultPin": "Standaard SOS-PIN-code: {{pin}}",
        "defaultPinHelp": "Wijzig deze PIN-code voordat je op de noodmodus vertrouwt. Standaard nood-PIN-codes moeten worden gewijzigd of expliciet worden bevestigd voordat je inschakelt.",
        "confirmDefaultPin": "Ik begrijp het en sta standaard nood-PIN-codes toe",
        "incidentControlSection": "Incidentbeheer",
        "incidentControlTitle": "PIN-code voor SOS-incidentbeheer",
        "incidentControlDescription": "Optionele PIN-code om een actief SOS-/dwangincident te bevestigen of af te sluiten via het normale codepaneel van het alarm. Deze PIN-code activeert geen SOS. Hij werkt alleen zolang een SOS-/dwangincident actief is.",
        "incidentControlDefaultPin": "Standaard PIN-code voor SOS-incidentbeheer: {{pin}}",
        "incidentControlMode": "Wanneer deze PIN-code wordt ingevoerd",
        "incidentControlModeHelp": "Kies wat deze PIN-code doet zolang een SOS-/dwangincident actief is.",
        "incidentControlModeHelpAcknowledgeThenClear": "De eerste geldige invoer bevestigt het actieve incident en pauzeert herinneringen. Een tweede geldige invoer sluit het af.",
        "incidentControlModes": {
          "disabled": "Niets doen / uitgeschakeld",
          "acknowledge": "Incident bevestigen",
          "clear": "Incident afsluiten",
          "acknowledgeThenClear": "Eerst bevestigen, bij de tweede invoer afsluiten"
        },
        "newIncidentControlPin": "Nieuwe PIN-code voor SOS-incidentbeheer",
        "adminPinDialogHelp": "Voer een bestaande PIN-code van een beheerder in om deze wijziging van een nood-PIN-code te autoriseren.",
        "defaultPinChanged": "De standaard-PIN-code is gewijzigd.",
        "offWarning": "SOS / dwang staat uit, dus deze PIN-codes doen nog niets."
      },
      "notifications": {
        "title": "Meldingen en escalatie",
        "severity": "Ernst",
        "severityHelp": "Bepaalt hoe SOS-/dwangmeldingen door de bestaande meldingsengine worden verzonden, inclusief de overschrijvingsregels voor geluid, trillen en volume per apparaat.",
        "repeatUntil": "Meldingen herhalen",
        "repeatUntilHelp": "Bepaalt wanneer noodherinneringen stoppen.",
        "repeatInterval": "Herhalingsinterval (seconden)",
        "repeatIntervalHelp": "Minimaal 30 seconden. Standaard is 300 seconden.",
        "groupsHelp": "Meldingsgroepen die SOS- / dwangincidenten ontvangen.",
        "devicesHelp": "Directe meldingsapparaten die SOS- / dwangincidenten ontvangen.",
        "volumeOverrideTitle": "Volume-overschrijving",
        "volumeOverrideHint": "De volume-overschrijving wordt per apparaat ingesteld onder Meldingen > Apparaten.",
        "openDevices": "Meldingsapparaten openen",
        "peopleLabel": "Te waarschuwen personen",
        "peopleHelp": "Elke persoon wordt gewaarschuwd op alle telefoons die aan die persoon zijn toegewezen. Een telefoon met beide apps wordt maar één keer gewaarschuwd, via de RUBISE-app.",
        "personNoPhone": "Geen telefoon toegewezen. Wijs er een toe onder Gebruikers.",
        "noPeople": "Er zijn nog geen gebruikers ingeschakeld. Voeg personen toe onder Gebruikers.",
        "moreTargets": "Andere bestemmingen",
        "moreTargetsCount": "Andere bestemmingen ({{count}} gekozen)",
        "moreTargetsCount_one": "Andere bestemmingen ({{count}} gekozen)",
        "moreTargetsHelp": "Meldingsgroepen en losse telefoons, voor installaties die niet op personen zijn gebaseerd.",
        "volumeOverrideCompanionHint": "Geldt alleen voor telefoons met de Companion-app en wordt per apparaat ingesteld onder Meldingen > Apparaten. Telefoons met de RUBISE-app gebruiken het alarmgeluid dat in de app is ingesteld."
      },
      "repeat": {
        "never": "Niet herhalen",
        "acknowledged": "Tot bevestigd",
        "cleared": "Tot afgesloten"
      },
      "sources": {
        "title": "Noodbronnen",
        "description": "Speciale sensoren en hardware-ingangen kunnen SOS- / dwangincidenten aanmaken zonder normale alarmbedieningen te worden.",
        "addTitle": "Noodbron toevoegen",
        "editTitle": "Noodbron bewerken",
        "profile": "Profiel",
        "behavior": "Gedrag",
        "participation": "Deelname aan het alarm",
        "emergencyOnly": "Bron alleen voor noodgevallen",
        "alsoAlarmSensor": "Ook alarmsensor",
        "emergencyOnlyHelp": "Bronnen alleen voor noodgevallen worden verplaatst naar een verborgen SOS-zone die niet activeert. Gebruik ‘ook alarmsensor’ alleen als dezelfde ingang aan de normale alarmmodi moet deelnemen."
      },
      "actions": {
        "acknowledge": "Bevestigen",
        "clearIncident": "Incident afsluiten",
        "setDuressPin": "Dwang-PIN-code instellen",
        "setSosPin": "SOS-PIN-code instellen",
        "addSource": "Bron toevoegen",
        "testDuress": "Dwangincident testen",
        "testSos": "SOS-incident testen",
        "setIncidentControlPin": "SOS-beheerPIN-code instellen"
      },
      "recent": {
        "title": "Recente incidenten",
        "empty": "Geen recente incidenten om te tonen.",
        "description": "Recente SOS-/dwangactiviteit voor snelle controle. Auditrecords blijven bewaard, ook als deze lijst wordt gewist.",
        "displayWindow": "Weergavevenster voor recente incidenten",
        "displayWindowHelp": "Bepaalt hoe lang afgesloten incidenten zichtbaar blijven in deze lijst. Er worden geen auditrecords verwijderd.",
        "displayWindow7": "7 dagen",
        "displayWindow14": "14 dagen",
        "displayWindow30": "30 dagen",
        "displayWindowAll": "Alles",
        "clear": "Recente incidenten wissen",
        "clearConfirmTitle": "Recente incidenten wissen?",
        "clearConfirmBody": "Hiermee worden alleen afgesloten incidenten uit de recente lijst van SOS / Dwang verborgen. Auditrecords en alarmgeschiedenis blijven bewaard.",
        "emptyAfterClear": "Gewiste incidenten blijven bewaard in de auditgeschiedenis."
      },
      "audit": {
        "sos_triggered": "Incident aangemaakt",
        "sos_cleared": "Incident afgesloten",
        "sos_acknowledged": "Incident bevestigd",
        "sos_pin_changed": "SOS-PIN-code gewijzigd",
        "duress_pin_changed": "Dwang-PIN-code gewijzigd",
        "sos_clear_policy_changed": "Afsluitbeleid gewijzigd",
        "ack_clear_pin_changed": "PIN-code voor SOS-incidentbeheer gewijzigd",
        "sos_acknowledged_by_incident_control_pin": "Incident bevestigd met PIN-code voor SOS-incidentbeheer",
        "sos_cleared_by_incident_control_pin": "Incident afgesloten met PIN-code voor SOS-incidentbeheer",
        "sos_incident_control_pin_rejected": "PIN-code voor SOS-incidentbeheer geweigerd",
        "sos_notification_action_rejected": "SOS-meldingsactie geweigerd",
        "sos_audible_action_blocked": "Automatiseringsstap stil gehouden tijdens dwang"
      },
      "errors": {
        "pinMin6": "De nood-PIN-code moet minstens 6 cijfers hebben",
        "pickSource": "Kies eerst een beheerde noodbron",
        "confirmDefaultDuressPin": "Wijzig de dwang-PIN-code of vink “Ik begrijp het” aan voordat je de dwang-PIN-code inschakelt.",
        "confirmDefaultSosPin": "Wijzig de SOS-PIN-code of vink “Ik begrijp het” aan voordat je de SOS-PIN-code inschakelt.",
        "confirmDefaultIncidentControlPin": "Wijzig de PIN-code voor SOS-incidentbeheer of vink “Ik begrijp het” aan voordat je die inschakelt."
      },
      "haEvents": {
        "title": "Home Assistant-gebeurtenissen",
        "description": "SOS-/dwangincidenten sturen ook Home Assistant-gebeurtenissen uit, zodat gevorderde gebruikers automatiseringen buiten RUBISE Home Alarm kunnen bouwen.",
        "expand": "Gebeurtenisnamen tonen"
      },
      "incidents": {
        "duressCreated": "Dwangincident aangemaakt",
        "sosCreated": "SOS-incident aangemaakt",
        "cleared": "SOS-incident afgesloten",
        "acknowledged": "SOS-incident bevestigd",
        "event": "SOS- / dwanggebeurtenis",
        "testIncident": "Testincident",
        "sourceLine": "Bron: {{source}}",
        "actorLine": "Bron: {{source}} · Door: {{actor}}",
        "statusCreated": "Actief",
        "statusAcknowledged": "Bevestigd",
        "statusCleared": "Afgesloten",
        "acknowledgeAdminPinHelp": "Voer een beheerders-PIN-code in of een geldige PIN-code voor SOS-incidentbeheer die incidenten mag bevestigen.",
        "clearAdminPinHelp": "Voer een beheerders-PIN-code in of een geldige PIN-code voor SOS-incidentbeheer die incidenten mag afsluiten.",
        "statusHeldBack": "Stil gehouden"
      },
      "readiness": {
        "title": "Noodgereedheid",
        "description": "Gebruik deze checklist voordat je in een echte noodsituatie op SOS / dwang vertrouwt. Het is alleen een leidraad; de backend dwingt nog steeds alle beveiligingsregels af.",
        "readyBadge": "Gereed",
        "summaryReady": "De kerninstellingen voor SOS / dwang lijken gereed.",
        "summaryWarnings": "{{count}} items moeten mogelijk worden bekeken voordat hierop wordt vertrouwd.",
        "summaryWarnings_one": "{{count}} item moet mogelijk worden bekeken voordat hierop wordt vertrouwd.",
        "privacyTitle": "Privacy bij stille dwang",
        "privacyDesc": "Stille dwang houdt de normale alarmoppervlakken rustig. De beheer-/configuratie-UI kan incidenten voor veiligheids- en auditdoeleinden nog steeds tonen.",
        "systemEnabledTitle": "SOS / dwang ingeschakeld",
        "systemEnabledDesc": "Nood-PIN-codes, bronnen, gebaren en paneelintenties kunnen incidenten aanmaken.",
        "systemDisabledTitle": "SOS / dwang uitgeschakeld",
        "systemDisabledDesc": "Noodsignalen maken geen SOS-/dwangincidenten aan totdat de functie is ingeschakeld.",
        "duressReadyTitle": "Dwang-PIN-code gereed",
        "duressReadyDesc": "De dwang-PIN-code is ingeschakeld en gebruikt niet de standaard nood-PIN-code.",
        "duressDefaultTitle": "Dwang-PIN-code is nog de standaard",
        "duressDefaultDesc": "Wijzig de dwang-PIN-code of bevestig de standaardwaarde expliciet voordat je dit in het echt inschakelt.",
        "duressDisabledTitle": "Dwang-PIN-code uitgeschakeld",
        "duressDisabledDesc": "Dwang door gedwongen uitschakelen met een PIN-code staat uit. Andere noodbronnen kunnen nog worden gebruikt als ze zijn ingeschakeld.",
        "sosReadyTitle": "SOS-PIN-code gereed",
        "sosReadyDesc": "De SOS-PIN-code is ingeschakeld en gebruikt niet de standaard nood-PIN-code.",
        "sosDefaultTitle": "SOS-PIN-code is nog de standaard",
        "sosDefaultDesc": "Wijzig de SOS-PIN-code of bevestig de standaardwaarde expliciet voordat je dit in het echt inschakelt.",
        "sosDisabledTitle": "SOS-PIN-code uitgeschakeld",
        "sosDisabledDesc": "Expliciete noodactivering met de SOS-PIN-code staat uit. Andere noodbronnen kunnen nog worden gebruikt als ze zijn ingeschakeld.",
        "notificationsReadyTitle": "Meldingen beschikbaar",
        "notificationsReadyDesc": "SOS / dwang kan de bestaande meldingsengine en de verzendregels per apparaat gebruiken.",
        "notificationsDisabledTitle": "Meldingen uitgeschakeld",
        "notificationsDisabledDesc": "Noodincidenten kunnen nog worden vastgelegd, maar meldingen bereiken mogelijk niemand.",
        "targetsReadyTitle": "Meldingsbestemmingen gekozen",
        "targetsReadyDesc": "Ingestelde groepen of apparaten ontvangen SOS- / dwangmeldingen.",
        "targetsMissingTitle": "Geen SOS- / dwangbestemmingen gekozen",
        "targetsMissingDesc": "Kies minstens één meldingsgroep of -apparaat, zodat vertrouwde contacten worden gewaarschuwd.",
        "testReadyTitle": "Recent getest",
        "testReadyDesc": "Er staat een SOS-/dwangtest vanuit het configuratiepaneel in het auditlogboek.",
        "testMissingTitle": "Geen recente test gevonden",
        "testMissingDesc": "Verstuur een testincident nadat je bestemmingen en het verzendgedrag van apparaten hebt ingesteld.",
        "repeatReadyTitle": "Herhaalde herinneringen ingeschakeld",
        "repeatReadyDesc": "Actieve incidenten worden herhaald tot de ingestelde stopvoorwaarde.",
        "repeatOffTitle": "Herhaalde herinneringen uit",
        "repeatOffDesc": "Noodmeldingen worden één keer verzonden, tenzij een andere incidentactie plaatsvindt.",
        "clearProtectedTitle": "Afsluiten vereist PIN-code van beheerder",
        "clearProtectedDesc": "Voor het afsluiten van een actief incident is bevestiging door een beheerder nodig.",
        "clearUnprotectedTitle": "Afsluiten vereist geen PIN-code van beheerder",
        "clearUnprotectedDesc": "Incidenten kunnen vanaf dit paneel worden afgesloten zonder een PIN-code van een beheerder in te voeren.",
        "sourcesReadyTitle": "Noodbronnen ingesteld",
        "sourcesReadyDesc": "Minstens één speciale sensor of hardwarebron kan incidenten aanmaken.",
        "sourcesMissingTitle": "Geen noodbronnen ingesteld",
        "sourcesMissingDesc": "Dat is prima als je alleen nood-PIN-codes of kaartgebaren gebruikt.",
        "warningBadgeOne": "1 item",
        "warningBadgeMany": "{{count}} items",
        "warningBadgeMany_one": "{{count}} item",
        "summaryWarningOne": "1 item moet mogelijk worden bekeken voordat hierop wordt vertrouwd."
      },
      "testing": {
        "title": "Testen en voorbeeld van verzending",
        "summary": "Bekijk wie er wordt gewaarschuwd en verstuur bewuste testincidenten.",
        "description": "Gebruik dit voordat je op SOS / dwang vertrouwt. Tests maken auditregels aan, maar worden gemarkeerd als tests vanuit het configuratiepaneel.",
        "severity": "Ernst",
        "targets": "Waarschuwt",
        "repeat": "Herhalingsbeleid",
        "lastTest": "Laatste test",
        "noLastTest": "Nog geen testincident verzonden",
        "lastTestBadge": "Getest",
        "noTestBadge": "Niet getest",
        "noTargets": "Geen bestemmingen gekozen",
        "moreTargets": "+ {{count}} meer",
        "moreTargets_one": "+ {{count}} meer",
        "deliveryTitle": "Verzendgedrag per apparaat",
        "deliveryDesc": "SOS / dwang gebruikt de bestaande meldingsengine, inclusief de instellingen voor geluid, trillen, taal en volume-overschrijving per apparaat.",
        "confirm": "Dit verstuurt echte meldingen naar iedereen die SOS- / dwangincidenten ontvangt en maakt een testincident aan. Sluit het af wanneer je klaar bent.",
        "send": "Test verzenden"
      },
      "escalation": {
        "summary": "Escalatie bij SOS / dwang wordt ingesteld onder Meldingen. Ze wordt alleen uitgevoerd als een incident na de escalatievertraging actief blijft.",
        "openSettings": "Escalatie-instellingen openen"
      },
      "acknowledgement": {
        "title": "Gedrag bij bevestigen",
        "description": "Bevestigen laat weten dat het incident is gezien. Het sluit de noodsituatie niet zelf af.",
        "stopReminders": "Bevestigen stopt herhaalde herinneringen",
        "stopRemindersHelp": "Standaard aan. Het incident blijft actief, maar herinneringsmeldingen stoppen na het bevestigen.",
        "stopEscalation": "Bevestigen stopt escalatie",
        "stopEscalationHelp": "Standaard uit. Laat escalatie actief, tenzij bevestigen in jouw werkwijze genoeg is om escalatie te stoppen.",
        "sendConfirmation": "Bevestigingsmelding van het bevestigen verzenden",
        "sendConfirmationHelp": "Stuur een resultaatbevestiging terug naar het apparaat dat het incident heeft bevestigd, wanneer actiemeldingen met bevestiging zijn ingeschakeld.",
        "requirePin": "PIN-code vereisen om te bevestigen",
        "requirePinHelp": "Als dit is ingeschakeld, is voor bevestigen vanaf dit paneel een PIN-code van een beheerder of een ingeschakelde PIN-code voor SOS-incidentbeheer nodig."
      },
      "recipients": {
        "title": "Wie wordt gewaarschuwd",
        "noOneElse": "Er wordt verder niemand gewaarschuwd. Voeg nog een telefoon of persoon toe.",
        "noOneElseHelp": "Je kunt toch opslaan. Een woning met één persoon kan op sirenes of automatiseringen vertrouwen.",
        "affected": "Betreft: {{ways}}",
        "checking": "Controleren wie wordt gewaarschuwd...",
        "unavailable": "Kon niet controleren wie wordt gewaarschuwd.",
        "unavailableHelp": "Dit bevestigt niet dat iemand wordt gewaarschuwd.",
        "nobodyElse": "Verder niemand",
        "viaEscalation": "{{name}} (later, als niet afgesloten)",
        "noWays": "Er is nog geen manier om SOS te starten ingeschakeld.",
        "phoneWay": "SOS-knop op {{name}}",
        "pill": "Controleer wie wordt gewaarschuwd",
        "personNoPhone": "{{name}} heeft geen telefoon die alarmmeldingen kan ontvangen.",
        "personDisabled": "{{name}} is uitgeschakeld of bestaat niet meer."
      },
      "guide": {
        "howItEnds": "Om een incident te beëindigen, voer je een gewone PIN-code in op een wandpaneel of codepaneel, ook als het alarm al Uitgeschakeld toont.",
        "open": "Begeleide installatie",
        "stepOf": "Stap {{step}} van {{total}}: {{title}}",
        "stepStart": "Hoe het begint",
        "stepAction": "Wat het doet",
        "stepWho": "Wie wordt gewaarschuwd",
        "stepTest": "Veilige test",
        "testHelp": "Hiermee wordt een testbericht naar deze telefoons gestuurd. Geen sirene, geen alarm en geen incident.",
        "testSend": "Test versturen",
        "checkReceipts": "Ontvangst controleren",
        "sent": "Verstuurd",
        "received": "Ontvangen",
        "unknown": "Niet bevestigd",
        "failed": "Niet ontvangen",
        "cooldown": "Wacht een paar seconden en probeer het opnieuw.",
        "testFailed": "De test kon niet worden verstuurd."
      }
    },
    "setupWizard": {
      "title": "Begeleide alarminstallatie",
      "description": "Configureer gebruikers, zones, modi, meldingsbestemmingen, telefoons met de RUBISE App, SOS, Apparaten/camera's en een sensorenkaart — met de volledige tabbladen op één klik afstand.",
      "loading": "Installatiestatus laden...",
      "exit": "Sluiten",
      "back": "Terug",
      "next": "Volgende",
      "skip": "Nu overslaan",
      "finish": "Installatiecontrole afronden",
      "notCompleted": "De installatiewizard is nog niet voltooid.",
      "lastCompleted": "Laatst voltooid: {{time}}",
      "stepProgress": "Stap {{current}} van {{total}}",
      "testResult": "{{status}} om {{time}}",
      "overviewPrompt": {
        "title": "Begeleide alarminstallatie afronden",
        "description": "Een korte wizard controleert gebruikers, zones, inschakelmodi, meldingen, telefoons met de RUBISE App, SOS / dwang, geschiedenis, Apparaten/camera's en hoe sensoren worden toegevoegd.",
        "start": "Begeleide installatie starten",
        "dismiss": "Negeren"
      },
      "status": {
        "ready": "Gereed",
        "warning": "Controle nodig",
        "missing": "Ontbreekt",
        "optional": "Optioneel",
        "skipped": "Overgeslagen"
      },
      "overall": {
        "ready": {
          "title": "De installatie lijkt gereed",
          "description": "De vereiste controles van de alarminstallatie zijn geslaagd. Optionele onderdelen kun je later nog verfijnen."
        },
        "warning": {
          "title": "De installatie is bruikbaar, met nog te bekijken onderdelen",
          "description": "Er ontbreekt geen vereist installatie-onderdeel, maar een of meer gebieden moeten worden getest of bekeken voordat je op het systeem vertrouwt."
        },
        "missing": {
          "title": "De installatie heeft nog vereiste onderdelen nodig",
          "description": "Voltooi de ontbrekende onderdelen voordat je op RUBISE Home Alarm vertrouwt voor bescherming."
        }
      },
      "steps": {
        "users": {
          "short": "Gebruikers",
          "title": "Gebruikers en PIN-codes",
          "description": "Zorg dat minstens één ingeschakelde beheerder het alarm kan beheren en herstellen.",
          "helper": "Maak een beheerder aan met een PIN-code of een ondersteund toegangsmiddel. PIN-codes worden via dezelfde beveiligde gebruikers-API's geschreven als op het tabblad Gebruikers."
        },
        "zones": {
          "short": "Zones",
          "title": "Alarmzones",
          "description": "Maak de gewone alarmgebieden aan waartoe sensoren behoren.",
          "helper": "Gebruik zones voor echte alarmdekking. Gebieden met alleen meldingen en alleen SOS blijven gescheiden van de normale alarmactivering."
        },
        "sensors": {
          "short": "Sensoren",
          "title": "Sensoren",
          "description": "Bekijk de beheerde sensoren en wijs ingeschakelde sensoren toe aan gewone alarmzones.",
          "helper": "Sensoren worden geconfigureerd op het volledige tabblad Sensoren, zodat koppelingen, bindingen en beoordelingswachtrijen zichtbaar blijven."
        },
        "modes": {
          "short": "Modi",
          "title": "Inschakelmodi",
          "description": "Controleer of Thuis inschakelen of Afwezig inschakelen minstens één gewone zone beschermt.",
          "helper": "Bekijk welke zones aan elke inschakelmodus deelnemen. De wizard controleert alleen de gereedheid; hij schakelt het alarm niet in."
        },
        "notifications": {
          "short": "Bestemmingen",
          "title": "Meldingsbestemmingen",
          "description": "Configureer minstens één ingeschakeld meldingsapparaat of één ingeschakelde groep (notify-services van Home Assistant, HTML5 of andere bestemmingen).",
          "helper": "Gebruik deze stap voor generieke notify-services en groepen. Telefoons met de RUBISE App stel je in de volgende stap in onder Apparaten."
        },
        "notification_test": {
          "short": "Testmelding",
          "title": "Test van meldingsverzending",
          "description": "Stuur een veilige testmelding van de installatie om te bevestigen dat de verzending werkt.",
          "helper": "Dit verstuurt alleen een testbericht. Het activeert niet het alarm, SOS / dwang, sensormeldingen of recepten."
        },
        "history_card": {
          "short": "Geschiedenis/kaart",
          "title": "Geschiedenis en Slimme alarmkaart",
          "description": "Controleer of je een duidelijke bediening voor dagelijks gebruik hebt en een manier om de geschiedenis te bekijken.",
          "helper": "Overzicht is een statusdashboard. De Slimme alarmkaart is de bediening en Geschiedenis is het gedetailleerde gebeurtenislogboek."
        },
        "review": {
          "short": "Controle",
          "title": "Gereedheidscontrole",
          "description": "Bekijk het installatieoverzicht en rond de wizard af.",
          "helper": "Als je de wizard voltooit, wordt een gereedheidsmomentopname voor de UI opgeslagen. Dit verandert de alarmstatus of het gedrag niet."
        },
        "welcome": {
          "short": "Welkom",
          "title": "Welkom",
          "description": "Begin met de essentie en houd geavanceerde configuratie één klik weg.",
          "helper": "Gebruik deze wizard voor de eerste installatie. Open de volledige tabbladen wanneer je gedetailleerd wilt afstellen."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / dwang",
          "description": "Bekijk nood-PIN-codes, stille dwang, paniekgedrag en meldingsbestemmingen.",
          "helper": "SOS / dwang is optioneel, maar het noodgedrag moet weloverwogen zijn voordat iemand erop vertrouwt."
        },
        "mobile": {
          "short": "Telefoons",
          "title": "RUBISE App / mobiele telefoons",
          "description": "Registreer Companion-telefoons, zodat ze meldingsbestemmingen worden en later beveiligde telefoonacties kunnen ontgrendelen.",
          "helper": "Telefoons worden geregistreerd onder Apparaten → Meldingsapparaten. Deze stap configureert geen cloud App Check."
        },
        "devices": {
          "short": "Apparaten",
          "title": "Apparaten en camera's",
          "description": "Gebruik de hub Apparaten voor telefoons, camera's, alarmacties, gebeurtenisbronnen en levenscyclustools.",
          "helper": "Hier geregistreerde camera's maken beheerde camerasensoren aan die je later toewijst in Sensoren of Zones."
        },
        "sensors_guide": {
          "short": "Sensorenkaart",
          "title": "Hoe sensoren in RUBISE komen",
          "description": "Sensoren staan op het tabblad Sensoren. RF Bridge, MQTT Manager, ESPHome Manager en Camera's voeden dat register elk op een andere manier.",
          "helper": "Deze stap legt de kaart uit. Hij koppelt geen hardware en bewerkt geen sensorrecords."
        }
      },
      "actions": {
        "openUsers": "Gebruikers openen",
        "openZones": "Zones openen",
        "openSensors": "Sensoren openen",
        "openRfBridge": "RF Bridge openen",
        "openModes": "Modi openen",
        "openNotifications": "Meldingen openen",
        "sendTestNotification": "Testmelding verzenden",
        "openRecipes": "Recepten openen",
        "openAlarmCard": "Alarmkaart openen",
        "openHistory": "Geschiedenis openen",
        "openOverview": "Overzicht openen",
        "openDevices": "Apparaten openen",
        "saveUser": "Gebruiker opslaan",
        "updateUser": "Gebruiker bijwerken",
        "saveZone": "Zone opslaan",
        "saveMode": "Modus opslaan",
        "saveNotifyTarget": "Bestemming opslaan",
        "saveNotificationGroup": "Groep opslaan",
        "saveHistoryCard": "Instellingen voor geschiedenis en kaart opslaan",
        "openSos": "SOS / dwang openen",
        "saveSos": "Basis van SOS / dwang opslaan",
        "openTab": "Tabblad openen",
        "markReviewed": "Markeren als bekeken",
        "openMqttManager": "MQTT Manager openen",
        "openEsphomeManager": "ESPHome Manager openen",
        "openMobileDevices": "Apparaten (telefoons) openen",
        "openCameras": "Camera's openen",
        "openAlarmActions": "Alarmacties openen"
      },
      "fields": {
        "testTarget": "Testbestemming",
        "severity": "Ernst van de test",
        "userToEdit": "Te bewerken gebruiker",
        "createNewUser": "Nieuwe gebruiker aanmaken",
        "userName": "Gebruikersnaam",
        "role": "Rol",
        "userEnabled": "Gebruiker ingeschakeld",
        "pin": "PIN-code",
        "confirmPin": "PIN-code bevestigen",
        "adminPin": "PIN-code beheerder",
        "zoneToEdit": "Te bewerken zone",
        "createNewZone": "Nieuwe zone aanmaken",
        "zoneName": "Naam van de zone",
        "zoneSensors": "Sensoren in deze zone",
        "sensorToEdit": "Te bewerken sensor",
        "createNewSensor": "Nieuwe sensor aanmaken",
        "sensorSource": "Sensorbron",
        "sensorId": "Sensor-ID",
        "sensorIdHelper": "Gebruik een stabiele ID in kleine letters, zoals entry_door.",
        "sensorName": "Naam van de sensor",
        "sensorType": "Type sensor",
        "zone": "Zone",
        "noZone": "Nog geen zone",
        "recommendedHaSensor": "Aanbevolen Home Assistant-sensor",
        "chooseHaSensor": "Kies een Home Assistant-sensor",
        "entityId": "Entiteits-ID",
        "mqttTopic": "MQTT-topic",
        "mqttTopicHelper": "Gebruik het topic per sensor dat de status van deze sensor publiceert.",
        "sensorEnabled": "Sensor ingeschakeld",
        "armMode": "Inschakelmodus",
        "modeLabel": "Naam van de modus",
        "triggerType": "Type activering",
        "exitDelay": "Uitgangsvertraging",
        "entryDelay": "Ingangsvertraging",
        "modeEnabled": "Modus ingeschakeld",
        "activeZones": "Actieve zones",
        "notificationsEnabled": "Meldingen ingeschakeld",
        "notifyService": "Notify-service",
        "notifyServiceHelper": "Voorbeeld: notify.mobile_app_pixel_9",
        "notifyName": "Naam van de bestemming",
        "notificationLanguage": "Taal van de meldingen",
        "targetEnabled": "Bestemming ingeschakeld",
        "groupName": "Naam van de groep",
        "actionType": "Type actie",
        "actionName": "Naam van de actiebestemming",
        "actionEntityId": "Entiteits-ID van de actie",
        "eventType": "Type gebeurtenis",
        "eventDataJson": "JSON met gebeurtenisgegevens",
        "actionTarget": "Actiebestemming",
        "testAction": "Testactie",
        "historyPanel": "Geschiedenispaneel inschakelen",
        "cardResourceUrl": "Resource-URL van de Slimme alarmkaart",
        "sosEnabled": "SOS / dwang inschakelen",
        "defaultDuressBehavior": "Standaardgedrag bij dwang",
        "defaultSosBehavior": "Standaardgedrag bij SOS"
      },
      "empty": {
        "noNotificationTargets": "Geen ingeschakelde meldingsbestemmingen",
        "noneYet": "Nog geen",
        "noSensors": "Nog geen beheerde sensoren",
        "noZones": "Nog geen gewone zones",
        "noActionTargets": "Nog geen actiebestemmingen"
      },
      "errors": {
        "loadFailed": "De status van de begeleide installatie kon niet worden geladen.",
        "saveFailed": "De voortgang van de begeleide installatie kon niet worden opgeslagen.",
        "testFailed": "De installatietest kon niet worden verzonden.",
        "nameRequired": "Naam is vereist.",
        "pinRequired": "PIN-code is vereist.",
        "pinMismatch": "De PIN-codes komen niet overeen.",
        "adminPinRequired": "PIN-code van beheerder is vereist.",
        "userRequired": "Kies eerst een gebruiker.",
        "zoneNameRequired": "Naam van de zone is vereist.",
        "sensorIdRequired": "Sensor-ID is vereist.",
        "sensorIdFormat": "De sensor-ID mag letters, cijfers, underscores en koppeltekens bevatten.",
        "sensorNameRequired": "Naam van de sensor is vereist.",
        "entityRequired": "Entiteits-ID is vereist.",
        "topicRequired": "MQTT-topic is vereist.",
        "notifyServiceRequired": "Notify-service is vereist.",
        "groupNameRequired": "Naam van de groep is vereist.",
        "eventTypeRequired": "Type gebeurtenis is vereist.",
        "jsonRequired": "Gebeurtenisgegevens moeten geldige JSON zijn. Gebruik {} als er geen gegevens nodig zijn.",
        "actionTargetRequired": "Kies eerst een actiebestemming."
      },
      "metrics": {
        "users": "Gebruikers",
        "admins": "Beheerders",
        "admin_credentials": "Inloggegevens van beheerders",
        "normal_zones": "Gewone zones",
        "managed": "Beheerd",
        "enabled": "Ingeschakeld",
        "assigned_enabled": "Toegewezen ingeschakeld",
        "unassigned_enabled": "Niet-toegewezen ingeschakeld",
        "rf_bridge_paired": "RF gekoppeld",
        "armed_home_sensors": "Sensoren voor Thuis",
        "armed_away_sensors": "Sensoren voor Afwezig",
        "notifications_enabled": "Meldingen ingeschakeld",
        "enabled_devices": "Ingeschakelde apparaten",
        "groups": "Groepen",
        "unavailable": "Niet beschikbaar",
        "ok": "Resultaat",
        "target_type": "Type bestemming",
        "target_id": "Bestemming",
        "sent_devices": "Verzonden apparaten",
        "tested_at": "Getest op",
        "alarm_reactions": "Alarmreacties",
        "action_targets": "Actiebestemmingen",
        "last_test": "Laatste test",
        "history_enabled": "Geschiedenis ingeschakeld",
        "smart_card_ready": "Slimme kaart gereed",
        "skipped": "Overgeslagen",
        "execution": "Uitvoering",
        "message": "Bericht",
        "enabled_modes": "Ingeschakelde modi",
        "armed_home_zones": "Zones voor Thuis",
        "armed_away_zones": "Zones voor Afwezig",
        "sos_enabled": "SOS ingeschakeld",
        "duress_pin_enabled": "Dwang-PIN-code",
        "sos_pin_enabled": "SOS-PIN-code",
        "companion_devices": "Companion-telefoons",
        "pending_registrations": "Openstaande registraties",
        "active_registrations": "Actieve registraties",
        "managed_cameras": "Beheerde camera's",
        "cameras": "Camera's",
        "devices_reviewed": "Beoordeelde apparaten",
        "enabled_managed": "Ingeschakelde sensoren"
      },
      "readiness": {
        "ready": "De huidige configuratie slaagt voor deze controle.",
        "warning": "Dit gebied is bruikbaar, maar moet worden bekeken of getest.",
        "missing": "Dit vereiste gebied moet nog worden ingesteld voordat je op het alarm vertrouwt.",
        "optional": "Deze stap is optioneel voor installaties met alleen meldingen of handmatige installaties.",
        "skipped": "Je hebt ervoor gekozen deze stap voorlopig over te slaan."
      },
      "saved": "Opgeslagen. Begeleide installatie heeft de gereedheidscontroles vernieuwd.",
      "welcome": {
        "title": "Stel RUBISE Home Alarm in zonder de wizard te verlaten",
        "description": "Deze assistent maakt de essentiële gebruikers, zones, modi, meldingsbestemmingen, het pad voor telefoons met de RUBISE App, de SOS- / dwangcontrole, geschiedenisinstellingen, richtlijnen voor Apparaten/camera's en een sensororiëntatie aan die de rest van het paneel gebruikt.",
        "principle": "De wizard schrijft naar dezelfde configuratie als de gewone tabbladen. Alleen de installatievoortgang wordt apart opgeslagen."
      },
      "lists": {
        "users": "Gebruikers",
        "zones": "Zones",
        "sensors": "Sensoren",
        "notificationTargets": "Meldingsbestemmingen",
        "actionTargets": "Actiebestemmingen",
        "credentials": "Metagegevens voor opnieuw koppelen van toegangsmiddelen",
        "companionTargets": "Companion-bestemmingen van de RUBISE App",
        "cameras": "Beheerde camera's"
      },
      "direct": {
        "users": {
          "title": "Een gebruiker aanmaken of bewerken",
          "enabledHelp": "Uitgeschakelde gebruikers blijven opgeslagen, maar kunnen het alarm niet bedienen.",
          "adminPinHelp": "Vereist wanneer bestaande beveiligde instellingen bevestiging door een beheerder vereisen.",
          "firstAdminHelp": "Er bestaat nog geen RUBISE-beheerder, dus je kunt de eerste beheerder aanmaken zonder bestaande PIN-code van een beheerder. Beheerdersprofielen kunnen elke instelling wijzigen en de configuratie vanuit de app openen. Wijs voor dagelijks gebruik een Gebruikersprofiel toe."
        },
        "zones": {
          "title": "Een gewone alarmzone aanmaken of bewerken",
          "templates": {
            "entrance": "Ingang",
            "garage": "Garage",
            "interior": "Binnen",
            "outdoor": "Buiten",
            "perimeter": "Omtrek"
          }
        },
        "sensors": {
          "title": "Een beheerde sensor aanmaken of bewerken",
          "enabledHelp": "Uitgeschakelde sensoren blijven opgeslagen, maar nemen niet deel aan inschakelmodi.",
          "rfHelp": "RF-koppeling wordt afgehandeld op het tabblad RF Bridge, zodat koppelingsgegevens tijdens de controle niet verloren gaan."
        },
        "modes": {
          "title": "Een gewone inschakelmodus configureren",
          "enabledHelp": "Uitgeschakelde modi blijven opgeslagen, maar zijn niet beschikbaar als gewone inschakelacties.",
          "advancedTitle": "Dekking van de modus",
          "advancedHelp": "Kies welke zones deze modus beschermt. Ingangs- en uitgangsvertragingen gebruiken seconden."
        },
        "notifications": {
          "explanation": "Maak een ingeschakelde meldingsbestemming of groep aan, zodat alarmgebeurtenissen mensen bereiken.",
          "enabledHelp": "Als je meldingen uitzet, blijven bestemmingen opgeslagen maar stopt de normale verzending.",
          "targetTitle": "Een notify-service of generieke bestemming toevoegen",
          "targetEnabledHelp": "Uitgeschakelde bestemmingen blijven opgeslagen, maar worden niet voor verzending gebruikt.",
          "groupTitle": "Een meldingsgroep toevoegen",
          "groupsExisting": "Bestaande groepen staan onder Meldingen > Groepen.",
          "groupsEmpty": "Er zijn nog geen meldingsgroepen geconfigureerd."
        },
        "actions": {
          "title": "Een veilige actiebestemming toevoegen",
          "entityHelp": "Gebruik een bedienbare Home Assistant-entiteit zoals light.hall, switch.siren, scene.night of script.alert."
        },
        "history": {
          "explanation": "Schakel Geschiedenis in en zorg dat de resource van de Slimme alarmkaart voor dashboards beschikbaar is.",
          "historyHelp": "Geschiedenis slaat het gedetailleerde gebeurtenislogboek op dat wordt gebruikt voor controle en probleemoplossing.",
          "cardHelp": "Gebruik de geïnstalleerde resource-URL van de Slimme alarmkaart, tenzij je de kaart elders host."
        },
        "mobile": {
          "explanation": "De RUBISE App registreert zich onder Apparaten → Meldingsapparaten. Zodra de telefoon is gekoppeld, wordt hij een meldingsbestemming en kan hij na de gereedheidscontroles van de installatie later beveiligde telefoonacties ontgrendelen.",
          "statusTitle": "Registratiestatus van telefoons",
          "empty": "Er zijn nog geen Companion-meldingsbestemmingen van de RUBISE App gekoppeld.",
          "pendingHelp": "{{count}} openstaande registraties wachten op installatie door een beheerder onder Apparaten.",
          "pendingHelp_one": "{{count}} openstaande registratie wacht op installatie door een beheerder onder Apparaten.",
          "helper": "Sta indien nodig persoonlijke telefoonregistratie toe bij de gebruiker en voltooi daarna de openstaande registratie onder Apparaten → Meldingsapparaten."
        },
        "devices": {
          "explanation": "Apparaten is de hub voor telefoons, camera's, alarmacties, gebeurtenisbronnen en levenscyclustools. Uitgebreide registratie blijft op dat tabblad.",
          "hubTitle": "Hub Apparaten",
          "hubBody": "Gebruik Meldingsapparaten voor telefoons met de RUBISE App, Camera's voor detectiebronnen, Alarmacties voor sirenes/lampen/scripts en Gebeurtenisbronnen voor eigen invoer.",
          "camerasTitle": "Camera's",
          "camerasBody": "Registreer Home Assistant- of ONVIF-camera's, schakel detectiekanalen in (bijvoorbeeld Persoon) en wijs daarna de resulterende camerasensoren toe in Sensoren of Zones.",
          "camerasEmpty": "Nog geen beheerde camera's."
        },
        "sensorsGuide": {
          "title": "Voeg je sensoren toe",
          "description": "Het alarm reageert alleen op sensoren die je toevoegt. Kies waar die van jou vandaan komen.",
          "pathsTitle": "Waar sensoren vandaan komen",
          "assignReminder": "Wijs sensoren nadat ze bestaan toe aan zones en controleer of Thuis inschakelen / Afwezig inschakelen die zones dekt.",
          "paths": {
            "sensors": {
              "title": "Tabblad Sensoren",
              "body": "Voeg binaire sensoren en andere entiteiten van Home Assistant toe, bekijk onbeheerde kandidaten en bewerk de details van beheerde sensoren."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "Koppel hier RF-sensoren. Gekoppelde apparaten verschijnen als beheerde RF-sensoren op het tabblad Sensoren."
            },
            "mqtt_manager": {
              "title": "MQTT Manager",
              "body": "Schakel MQTT-koppelingen en detectie in. Gekoppelde topics worden beheerde MQTT-sensoren."
            },
            "esphome_manager": {
              "title": "ESPHome Manager",
              "body": "Bouw en beheer codepanelen, panelen en lezers van toegangsmiddelen. Dit pad gaat meer over hardware/bediening dan over deur-/raamsensoren."
            },
            "cameras": {
              "title": "Apparaten → Camera's",
              "body": "Cameradetectiekanalen maken beheerde camerasensoren aan die het alarm kunnen activeren of een melding kunnen geven wanneer ze zijn toegewezen."
            }
          }
        }
      },
      "sensorSources": {
        "custom": "Handmatige/eigen sensor",
        "mqtt": "MQTT-statustopic",
        "ha_entity": "Binaire sensor van Home Assistant"
      },
      "actionTypes": {
        "light": "Lamp",
        "switch": "Schakelaar",
        "siren": "Sirene",
        "scene": "Scène",
        "script": "Script",
        "helper": "Helper",
        "custom_event": "Eigen gebeurtenis"
      },
      "testActions": {
        "turnOn": "Inschakelen",
        "turnOff": "Uitzetten",
        "toggle": "Omschakelen"
      },
      "sos": {
        "explanation": "SOS / dwang verwerkt signalen die alleen voor noodgevallen zijn. Dwang is voor heimelijke situaties waarin je wordt gedwongen uit te schakelen; SOS is voor expliciete paniek- of hulp-nu-situaties.",
        "enabledHelp": "Staat toe dat nood-PIN-codes, ingestelde bronnen, kaartgebaren en hardwarepanelen SOS- / dwangincidenten aanmaken.",
        "duressPinHelp": "Standaard dwang-PIN-code: {{pin}}. Gebruik deze wanneer iemand je dwingt uit te schakelen; vertrouwde contacten kunnen stil worden gewaarschuwd.",
        "sosPinHelp": "Standaard SOS-PIN-code: {{pin}}. Gebruik deze voor expliciete noodactivering, luide paniek, alleen incidentregistratie of het activeren van het alarm, afhankelijk van het gedrag.",
        "defaultPinWarning": "Standaard nood-PIN-codes zijn makkelijk te raden. Wijzig beide PIN-codes voordat je op de SOS- / dwangmodus vertrouwt, of sta de standaardwaarden expliciet toe voor tests.",
        "adminPinHelp": "Vereist omdat SOS- / dwanginstellingen beveiligingsgevoelig zijn.",
        "behaviorGuide": "Gedragsgids",
        "targetsConfigured": "Voor SOS / dwang zijn {{groups}} meldingsgroep(en) en {{devices}} directe apparaten gekozen.",
        "inheritsNotificationTargets": "Er zijn nog geen speciale SOS- / dwangbestemmingen gekozen. Het kan nog steeds de bestaande meldingsinstellingen voor verzending gebruiken; er zijn {{count}} ingeschakelde meldingsbestemmingen beschikbaar.",
        "inheritsNotificationTargets_one": "Er zijn nog geen speciale SOS- / dwangbestemmingen gekozen. Het kan nog steeds de bestaande meldingsinstellingen voor verzending gebruiken; er is {{count}} ingeschakelde meldingsbestemming beschikbaar.",
        "noNotificationTargets": "Er zijn nog geen ingeschakelde meldingsbestemmingen geconfigureerd. Voeg een meldingsbestemming toe voordat je op SOS- / dwangmeldingen vertrouwt."
      },
      "review": {
        "coreTitle": "Samenvatting van de basisinstallatie",
        "optionalTitle": "Optionele geavanceerde gebieden",
        "optionalDescription": "Deze tabbladen zijn nuttig, maar niet vereist om de eerste installatie af te ronden. Open ze wanneer je installatie dieper afstellen nodig heeft.",
        "tabGuideTitle": "Wat elk tabblad doet",
        "tabGuideDescription": "Gebruik deze snelle kaart wanneer je wilt weten waar een instelling thuishoort.",
        "status": {
          "configured": "Ingesteld",
          "reviewed": "Bekeken",
          "notReviewed": "Niet bekeken",
          "available": "Beschikbaar",
          "disabled": "Uitgeschakeld"
        },
        "optionalDetails": {
          "configured": "Er bestaat configuratie in dit gebied.",
          "notConfigured": "Nog geen installatie gevonden; bekijk dit alleen als je deze functie nodig hebt.",
          "available": "Beschikbaar voor latere configuratie.",
          "disabled": "De functie is uitgeschakeld of niet beschikbaar."
        },
        "tabs": {
          "overview": {
            "title": "Overzicht",
            "description": "Statusdashboard, gereedheidsoverzicht, aandachtspunten, recente activiteit en snelkoppelingen."
          },
          "users": {
            "title": "Gebruikers",
            "description": "Mensen, PIN-codes van beheerders, toegangsmiddelen, PIN-blokkering en accounttoegang."
          },
          "modes": {
            "title": "Modi",
            "description": "Thuis inschakelen, Afwezig inschakelen, Nacht, Vakantie, vertragingen en zonedeelname."
          },
          "zones": {
            "title": "Zones",
            "description": "Benoemde alarmgebieden zoals ingang, omtrek, binnen, garage of buiten."
          },
          "sensors": {
            "title": "Sensoren",
            "description": "Register van beheerde alarmsensoren. HA-entiteiten kunnen hier worden toegevoegd; RF, MQTT, ESPHome en Camera's voeden elk deze lijst."
          },
          "sensor_alerts": {
            "title": "Sensormeldingen",
            "description": "Regels die alleen melden en de hoofdalarmstatus niet wijzigen."
          },
          "sos": {
            "title": "SOS / dwang",
            "description": "Stille dwang, paniekgedrag, nood-PIN-codes, bronnen, incidenten en tests."
          },
          "notifications": {
            "title": "Meldingen",
            "description": "Meldingsapparaten, groepen, regels, escalatie, herinneringen en berichtsjablonen."
          },
          "recipes": {
            "title": "Recepten",
            "description": "Alarmreacties, geplande acties, vakantieschema's en snelkoppelingen naar de alarmplanner."
          },
          "devices": {
            "title": "Apparaten",
            "description": "Meldingsapparaten (telefoons met de RUBISE App), Camera's, Alarmsensoren, Alarmacties, Gebeurtenisbronnen en levenscyclustools."
          },
          "mqtt_manager": {
            "title": "MQTT Manager",
            "description": "Optionele MQTT-publicatie, opdrachten, detectie en MQTT-gestuurde sensoren."
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "Geïntegreerde RF-koppeling, sensorherkenning, beoordelingswachtrijen, diagnostiek en import/export."
          },
          "esphome_manager": {
            "title": "ESPHome Manager",
            "description": "Gegenereerde ESPHome-alarmpanelen, intenties van codepanelen, panelen en apparaatstatus."
          },
          "alarm_card": {
            "title": "Alarmkaart",
            "description": "Installatie van de Slimme alarmkaart, resources, dashboardgedrag en visuele kaartopties."
          },
          "system": {
            "title": "Systeem",
            "description": "Algemene configuratie, back-up/herstel, auditlogboek, begeleide installatie en onderhoudstools."
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "Ingeschakeld",
        "disabled": "Uitgeschakeld",
        "passwordSet": "Beheerders-PIN-code of configuratiewachtwoord",
        "adminPinOnly": "Alleen beheerders-PIN-code"
      },
      "dialog": {
        "title": "Configuratiewijziging autoriseren",
        "description": "Configuratievergrendeling is ingeschakeld. Voer een beheerders-PIN-code of het wachtwoord van Configuratievergrendeling in om deze ene wijziging toe te passen.",
        "placeholder": "Beheerders-PIN-code of wachtwoord van Configuratievergrendeling",
        "authorize": "Wijziging autoriseren",
        "invalidSecret": "Die beheerders-PIN-code of dat wachtwoord van Configuratievergrendeling is niet geaccepteerd.",
        "lockedOut": "Configuratiewijzigingen zijn {{seconds}} seconden vergrendeld na mislukte pogingen."
      },
      "system": {
        "title": "Configuratievergrendeling",
        "heading": "Autorisatie vereisen voor elke configuratiewijziging",
        "description": "Als dit is ingeschakeld, blijft het paneel zichtbaar, maar vereist elke opslag-, verwijder-, koppelingsgoedkeuring-, import-, reset- of installatiewijziging een beheerders-PIN-code of wachtwoord van Configuratievergrendeling. Dit ontgrendelt geen sessie.",
        "passwordStatus": "Autorisatiemethode",
        "lastAuthorized": "Laatst geautoriseerde wijziging",
        "lockoutUntil": "Configuratiewijzigingen zijn vergrendeld tot {{time}} na mislukte autorisatiepogingen.",
        "noAuthorizer": "Maak een ingeschakelde beheerders-PIN-code aan of stel een wachtwoord voor Configuratievergrendeling in voordat je inschakelt.",
        "enable": "Configuratievergrendeling inschakelen",
        "disable": "Configuratievergrendeling uitschakelen",
        "setPassword": "Configuratiewachtwoord instellen",
        "changePassword": "Configuratiewachtwoord wijzigen",
        "adminPin": "Beheerders-PIN-code",
        "password": "Configuratiewachtwoord",
        "confirmPassword": "Wachtwoord bevestigen",
        "editor": {
          "enable": "Voer een beheerders-PIN-code in. Je kunt ook een wachtwoord voor Configuratievergrendeling instellen voor toekomstige wijzigingen.",
          "disable": "Voer een beheerders-PIN-code in om Configuratievergrendeling uit te schakelen. Het optionele configuratiewachtwoord alleen kan het niet uitschakelen.",
          "change_password": "Voer een beheerders-PIN-code in en stel daarna een nieuw wachtwoord voor Configuratievergrendeling in. Laat het wachtwoord leeg om alleen de beheerders-PIN-code te gebruiken."
        },
        "errors": {
          "adminPinRequired": "Voer een beheerders-PIN-code in.",
          "passwordMismatch": "De wachtwoordbevestiging komt niet overeen."
        }
      },
      "lockNow": "Nu vergrendelen",
      "applyMine": "Mijn versie toepassen",
      "useCurrent": "Huidige gebruiken",
      "editHistory": "Recente wijzigingen",
      "editingUntil": "Bewerken ontgrendeld tot {{time}}",
      "runtimeDegraded": "Opgeslagen; toepassen in bedrijf mislukt.",
      "auditPending": "Wijziging doorgevoerd; het vastleggen van de activiteit wacht op herstel. Herhaal de handeling niet.",
      "setupCodeUnavailable": "De reset is al doorgevoerd. De installatiecode kan niet opnieuw worden getoond; start zo nodig een nieuwe reset.",
      "saving": "Opslaan..."
    },
    "backup": {
      "title": "Back-up / herstel",
      "heading": "Assistent voor back-up en herstel",
      "description": "Exporteer een veilige back-up van RUBISE Home Alarm, valideer een geïmporteerde back-up, vergelijk die met dit systeem en herstel geselecteerde onderdelen bewust.",
      "safety": {
        "title": "Veiligheid",
        "summary": "Geheimen worden standaard uitgesloten. Voor herstel is autorisatie van Configuratievergrendeling nodig als die is ingeschakeld.",
        "blocked": "Geblokkeerd: {{blockers}}.",
        "ready": "Gereed: alarm- en beveiligingsworkflows zijn inactief."
      },
      "actions": {
        "createBackup": "Back-up maken",
        "importBackup": "Back-up importeren / vergelijken",
        "download": "Back-up downloaden",
        "validate": "Back-up valideren",
        "compare": "Vergelijken met huidige installatie",
        "previewRestore": "Voorbeeld van herstel",
        "applyRestore": "Herstel toepassen"
      },
      "export": {
        "scope": "Reikwijdte van de back-up",
        "customSectionsHelp": "Kies precies welke configuratieonderdelen moeten worden opgenomen.",
        "name": "Naam van de back-up",
        "note": "Optionele notitie",
        "namePlaceholder": "Vóór grote configuratiewijziging",
        "notePlaceholder": "Beschrijf waarom deze back-up is gemaakt"
      },
      "exportScope": {
        "full": "Volledige back-up",
        "core": "Basisalarminstallatie",
        "rfBridge": "Alleen RF Bridge",
        "notifications": "Meldingen",
        "recipes": "Recepten",
        "sosDuress": "SOS / Dwang",
        "esphomeManager": "ESPHome Manager",
        "mqtt": "MQTT",
        "ui": "Paneel- en kaartinterface",
        "custom": "Eigen onderdelen",
        "auditLog": "Auditlogboek van de configuratie"
      },
      "exportScopeDescriptions": {
        "full": "Bevat alle ondersteunde configuratieonderdelen, zonder gevoelige geheimen.",
        "core": "Gebruikers, metagegevens voor het opnieuw koppelen van toegangsmiddelen, zones, modi en beheerde sensoren.",
        "rfBridge": "Gekoppelde RF-sensoren, koppelingsmetagegevens en RF Bridge-instellingen.",
        "notifications": "Meldingsapparaten, groepen, regels, sensormeldingen en berichtsjablonen.",
        "recipes": "Alarmreacties, schema's, actiebestemmingen en triggers voor slim inschakelen.",
        "sosDuress": "SOS- / dwanginstellingen en -bronnen.",
        "esphomeManager": "Configuratie van ESPHome Manager en de builder.",
        "mqtt": "MQTT-bridgeconfiguratie zonder geheimen.",
        "ui": "Instellingen voor Alarmkaart, geschiedenispaneel, taal, klok en compatibiliteitsinterface.",
        "custom": "Alleen de hieronder geselecteerde onderdelen.",
        "auditLog": "Gearchiveerde auditvermeldingen van de configuratie. Dit zit niet in normale back-ups tenzij geselecteerd."
      },
      "sections": {
        "users": "Gebruikers",
        "zones": "Zones",
        "modes": "Modi",
        "sensors": "Sensoren",
        "sensorAlerts": "Sensormeldingen",
        "notifications": "Meldingen",
        "notificationTemplates": "Meldingssjablonen",
        "recipes": "Recepten",
        "smartArmTriggers": "Triggers voor slim inschakelen",
        "sosDuress": "SOS / Dwang",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome Manager",
        "mqtt": "MQTT",
        "alarmCard": "Alarmkaart",
        "history": "Geschiedenis",
        "system": "Systeem",
        "auditLog": "Auditlogboek van de configuratie",
        "deviceCapabilities": "Apparaatmogelijkheden",
        "mobileApp": "Metagegevens van de mobiele app (opnieuw inschrijven vereist)",
        "credentials": "Metagegevens voor opnieuw koppelen van toegangsmiddelen",
        "guidedTest": "Begeleide alarmtest uitvoeren",
        "escalation": "Escalatie",
        "resourceLifecycle": "Levenscyclus van resources (verwijderde en herstelde items)"
      },
      "options": {
        "includeHistory": "Activiteits-/geschiedenisrecords opnemen",
        "includeSosIncidents": "Interfacerecords van SOS-incidenten opnemen",
        "includeRfEvidence": "RF Bridge-bewijs en koppelingscontroles opnemen",
        "includeHashedCredentials": "Veilig gehashte PIN-gegevens van gebruikers opnemen",
        "hashedCredentialsWarning": "Neem gehashte gebruikers-PIN-codes alleen op bij verhuizing tussen systemen die je vertrouwt. PIN-codes in leesbare tekst, wachtwoorden van Configuratievergrendeling, tokens en ruwe toegangsgegevens worden nooit geëxporteerd.",
        "secretSafety": "Overdraagbare back-ups bevatten geen PIN-hashes, geheimen van Configuratievergrendeling, hashes van toegangsmiddelen, tokens, status in bedrijf, incidenten en locatiegegevens. Metagegevens van toegangsmiddelen worden uitgeschakeld hersteld en moeten opnieuw worden gekoppeld.",
        "includeAuditLog": "Auditlogboek van de configuratie opnemen",
        "includeRfDetail": "Voegt bewaarde koppelingscontroles en RF-bursts toe.",
        "includeAuditDetail": "Voegt het geredigeerde auditonderdeel van de beheerdersconfiguratie toe.",
        "includeSosDetail": "Voegt bewaarde incidentrecords toe na filtering van overdraagbare geheimen.",
        "includeHistoryDetail": "Voegt bewaarde activiteit, alarmincidenten, meldingsverzending en vertrekgeschiedenis zonder coördinaten toe."
      },
      "import": {
        "file": "Overdraagbaar back-upbestand",
        "fileHelp": "Kies een RUBISE-archief van het type .rubisebackup. Het manifest, de onderdelen, de controlesommen en de veiligheidslimieten worden gevalideerd vóór de vergelijking.",
        "pasteJson": "Back-up-JSON plakken",
        "placeholder": "Plak hier de back-up-JSON..."
      },
      "summary": {
        "valid": "Back-uparchief is geldig",
        "invalid": "Back-uparchief heeft aandacht nodig",
        "created": "Aangemaakt: {{time}}",
        "warnings": "Waarschuwingen",
        "errors": "Fouten",
        "counts": {
          "users": "Gebruikers",
          "zones": "Zones",
          "managedSensors": "Beheerde sensoren",
          "rfBridgeSensors": "RF Bridge-sensoren",
          "notificationDevices": "Meldingsapparaten",
          "notificationRules": "Meldingsregels",
          "notificationTemplates": "Meldingssjablonen",
          "recipes": "Recepten",
          "sosSources": "SOS-bronnen",
          "esphomeDevices": "ESPHome-apparaten",
          "auditEntries": "Auditvermeldingen",
          "registeredActionTargets": "Geregistreerde actiebestemmingen"
        }
      },
      "compare": {
        "ready": "Voorbeeld van herstel gereed",
        "blocked": "Het voorbeeld van herstel vond blokkerende conflicten",
        "description": "Controleer gewijzigde onderdelen voordat je een herstel toepast.",
        "diff": "{{added}} toegevoegd · {{changed}} gewijzigd · {{removed}} verwijderd",
        "status": {
          "missing": "Ontbreekt",
          "unchanged": "Ongewijzigd",
          "changed": "Gewijzigd",
          "added": "Toegevoegd"
        },
        "revisionBound": "Dit herstelplan is gekoppeld aan de huidige configuratie en verloopt na 15 minuten."
      },
      "restore": {
        "title": "Back-up herstellen",
        "description": "Kies onderdelen, bekijk een voorbeeld van de wijzigingen en typ RESTORE voordat je toepast. Het herstel werkt de configuratie pas bij na deze uitdrukkelijke bevestiging.",
        "sectionsHelp": "Selecteer de onderdelen die moeten worden hersteld. Laat riskante onderdelen uitgevinkt als je maar een deel van de back-up nodig hebt.",
        "confirmationRequired": "Typ RESTORE voordat je deze back-up toepast.",
        "mode": {
          "label": "Herstelmodus",
          "selective": "Selectief vervangen",
          "mergeSafe": "Veilig samenvoegen",
          "fullReplace": "Volledig vervangen"
        },
        "modeDescriptions": {
          "selective": "Vervang alleen de geselecteerde onderdelen uit de back-up.",
          "mergeSafe": "Voeg ontbrekende compatibele items toe en blokkeer bekende conflicten.",
          "fullReplace": "Vervang de geselecteerde onderdelen precies zoals ze in de back-up zijn opgeslagen."
        },
        "confirm": {
          "label": "Bevestiging",
          "placeholder": "Typ RESTORE",
          "description": "Dit voorkomt onbedoeld herstel. Het actieve alarmgedrag wordt niet rechtstreeks door de back-upassistent gewijzigd."
        }
      },
      "results": {
        "exportReady": "De back-up is klaar om te downloaden.",
        "fileLoaded": "{{name}} geladen.",
        "restoreComplete": "Herstel voltooid voor {{count}} onderdeel/onderdelen.",
        "restoreComplete_one": "Herstel voltooid voor {{count}} onderdeel.",
        "restoreCleanupWarning": "Herstel voltooid. Voor sommige vervolgwerkzaamheden in de opslag is aandacht nodig."
      },
      "errors": {
        "requestFailed": "Back-upverzoek mislukt.",
        "exportMissingBackup": "Het exportantwoord bevatte geen back-up.",
        "fileReadFailed": "Het geselecteerde back-upbestand kon niet worden gelezen.",
        "backupJsonRequired": "Kies of plak een back-up-JSON-bestand.",
        "invalidJson": "De back-up-JSON is ongeldig.",
        "noRestoreSections": "Selecteer minstens één onderdeel om te herstellen.",
        "archiveRequired": "Kies eerst een .rubisebackup-bestand.",
        "archiveTooLarge": "De geselecteerde back-up overschrijdt de limiet van 10 MB.",
        "previewRequired": "Bekijk het herstel opnieuw in een voorbeeld voordat je het toepast."
      },
      "recovery": {
        "create": "Lokale momentopname maken",
        "title": "Lokale herstelmomentopnamen",
        "restore": "Geselecteerde momentopname herstellen",
        "created": "Lokale herstelmomentopname gemaakt.",
        "restored": "Lokale herstelmomentopname hersteld.",
        "empty": "Er zijn geen lokale herstelmomentopnamen beschikbaar.",
        "createConfirmation": "Typ CREATE om een lokale herstelmomentopname te maken.",
        "restoreConfirmation": "Selecteer een momentopname en typ RESTORE om die te herstellen.",
        "confirmation": "Typ CREATE voor een nieuwe momentopname of RESTORE voor de geselecteerde momentopname",
        "description": "Privé, exacte momentopnamen van dezelfde installatie. Ze verlaten Home Assistant nooit en kunnen niet worden gedownload."
      }
    },
    "auditLog": {
      "title": "Auditlogboek van de configuratie",
      "heading": "Configuratiewijzigingen bijhouden",
      "description": "Bekijk wie de instellingen van RUBISE Home Alarm heeft gewijzigd, wanneer dat gebeurde en welke velden zijn gewijzigd. Geheimen worden altijd afgeschermd.",
      "open": "Auditlogboek openen",
      "close": "Auditlogboek sluiten",
      "empty": "Geen auditvermeldingen van de configuratie komen overeen met de huidige filters.",
      "loaded": "{{count}} auditvermeldingen geladen.",
      "loaded_one": "{{count}} auditvermelding geladen.",
      "exported": "De export van het auditlogboek is klaar.",
      "confirmPurge": "Auditvermeldingen ouder dan de geselecteerde bewaartermijn verwijderen? Deze handeling maakt een nieuwe auditvermelding aan.",
      "purged": "{{count}} auditvermeldingen verwijderd.",
      "purged_one": "{{count}} auditvermelding verwijderd.",
      "filters": {
        "category": "Categorie",
        "actor": "Uitvoerder",
        "dateRange": "Datumbereik",
        "search": "Zoeken"
      },
      "actions": {
        "refresh": "Vernieuwen",
        "export": "Exporteren",
        "exportJson": "JSON exporteren",
        "exportCsv": "CSV exporteren",
        "purge": "Oude vermeldingen verwijderen",
        "viewDetails": "Details bekijken",
        "hideDetails": "Details verbergen"
      },
      "settings": {
        "title": "Auditinstellingen",
        "enabled": "Auditlogboek ingeschakeld",
        "retentionDays": "Bewaartermijn",
        "maxEntries": "Maximaal aantal vermeldingen",
        "saved": "Auditinstellingen opgeslagen."
      },
      "retention": {
        "days": "{{days}} dagen",
        "forever": "Voor altijd"
      },
      "categories": {
        "users": "Gebruikers",
        "modes": "Modi",
        "zones": "Zones",
        "sensors": "Sensoren",
        "sensorAlerts": "Sensormeldingen",
        "notifications": "Meldingen",
        "notificationTemplates": "Meldingssjablonen",
        "recipes": "Recepten",
        "smartArmTriggers": "Triggers voor slim inschakelen",
        "sosDuress": "SOS / Dwang",
        "rfBridge": "RF Bridge",
        "esphome": "ESPHome Manager",
        "mqtt": "MQTT",
        "alarmCard": "Alarmkaart",
        "system": "Systeem",
        "configLock": "Configuratievergrendeling",
        "backupRestore": "Back-up / herstel",
        "guidedSetup": "Begeleide installatie",
        "history": "Geschiedenis",
        "auditLog": "Auditlogboek van de configuratie",
        "deviceCapabilityRegistry": "Register van apparaatmogelijkheden",
        "guidedTest": "Begeleide alarmtest uitvoeren"
      },
      "actor": {
        "system": "Systeem"
      },
      "details": {
        "action": "Actie",
        "method": "Methode",
        "noFieldChanges": "Voor deze vermelding zijn geen wijzigingen op veldniveau vastgelegd."
      },
      "sensitive": {
        "changed": "Gewijzigd",
        "set": "Ingesteld",
        "notSet": "Niet ingesteld"
      },
      "summary": {
        "updated": "Configuratie bijgewerkt",
        "created": "Configuratie aangemaakt",
        "deleted": "Configuratie verwijderd",
        "enabled": "Configuratie ingeschakeld",
        "disabled": "Configuratie uitgeschakeld",
        "restored": "Configuratie hersteld",
        "exported": "Configuratie geëxporteerd"
      },
      "errors": {
        "loadFailed": "Het auditlogboek kon niet worden geladen.",
        "exportFailed": "Het auditlogboek kon niet worden geëxporteerd.",
        "purgeFailed": "Het auditlogboek kon niet worden opgeschoond.",
        "settingsFailed": "De auditinstellingen konden niet worden opgeslagen."
      }
    },
    "deviceCapabilities": {
      "title": "Register van apparaatmogelijkheden",
      "description": "Bekijk bedienbare Home Assistant-entiteiten, registreer vertrouwde actiebestemmingen en test acties die door alarmrecepten worden gebruikt.",
      "open": "Register openen",
      "refresh": "Mogelijkheden vernieuwen",
      "system": {
        "heading": "Actiebestemmingen controleren",
        "summary": "{{registered}} geregistreerd · {{available}} beschikbaar · {{untested}} niet getest · {{unavailable}} niet beschikbaar"
      },
      "summary": {
        "availableEntities": "Beschikbare entiteiten",
        "registeredTargets": "Geregistreerde bestemmingen",
        "untestedTargets": "Niet-geteste bestemmingen",
        "unavailableTargets": "Niet-beschikbare bestemmingen"
      },
      "sections": {
        "registered": "Geregistreerde actiebestemmingen",
        "registeredDescription": "Vertrouwde bestemmingen die RUBISE kan aanbieden in Recepten, schema's en editors voor alarmreacties.",
        "available": "Beschikbare bedienbare entiteiten",
        "availableDescription": "Home Assistant-entiteiten met bekende veilige acties. Onbekende domeinen kunnen nog steeds via handmatige service-aanroepen worden gebruikt.",
        "manual": "Handmatige terugvaloptie",
        "manualDescription": "Registreer handmatig een Home Assistant-entiteit of blijf eigen gebeurtenissen en geavanceerde service-aanroepen gebruiken."
      },
      "filters": {
        "search": "Zoeken",
        "domain": "Domein",
        "area": "Gebied",
        "availableOnly": "Alleen beschikbaar",
        "registeredOnly": "Alleen geregistreerd"
      },
      "actions": {
        "registerTarget": "Bestemming registreren",
        "editTarget": "Bestemming bewerken",
        "deleteTarget": "Bestemming verwijderen",
        "test": "Testen",
        "refresh": "Vernieuwen"
      },
      "fields": {
        "entity": "Entiteit",
        "friendlyName": "Vriendelijke naam",
        "category": "Categorie",
        "preferredAction": "Voorkeursactie",
        "defaultParameters": "Standaardparameters",
        "notes": "Notities",
        "lastTested": "Laatst getest"
      },
      "capabilities": {
        "turnOn": "Aanzetten",
        "turnOff": "Uitzetten",
        "toggle": "Omschakelen",
        "activate": "Activeren",
        "run": "Uitvoeren",
        "lock": "Vergrendelen",
        "unlock": "Ontgrendelen",
        "openCover": "Openen",
        "closeCover": "Sluiten",
        "stopCover": "Stoppen",
        "press": "Indrukken",
        "volumeSet": "Volume instellen",
        "manualService": "Handmatige service-aanroep"
      },
      "capabilityDescriptions": {
        "turn_on": "Zet de entiteit aan.",
        "turn_off": "Zet de entiteit uit.",
        "toggle": "Schakel de status van de entiteit om.",
        "activate_scene": "Activeer een scène.",
        "run_script": "Voer een script uit.",
        "lock": "Vergrendel een slotentiteit.",
        "unlock": "Ontgrendel een slotentiteit.",
        "open_cover": "Open een afdekking.",
        "close_cover": "Sluit een afdekking.",
        "stop_cover": "Stop de beweging van een afdekking.",
        "press_button": "Druk op een knopentiteit.",
        "volume_set": "Stel het volume van een mediaspeler in.",
        "manual_service": "Gebruik een geavanceerde Home Assistant-service-aanroep."
      },
      "parameters": {
        "brightness": "Helderheid",
        "brightnessPct": "Helderheid",
        "transition": "Overgang",
        "duration": "Duur",
        "tone": "Toon",
        "volume": "Volume"
      },
      "status": {
        "available": "Beschikbaar",
        "unavailable": "Niet beschikbaar",
        "unknown": "Onbekend"
      },
      "warnings": {
        "entityUnavailable": "Entiteit niet beschikbaar",
        "entityMissing": "Entiteit ontbreekt",
        "unsupportedAction": "Niet-ondersteunde actie",
        "unknownCapability": "Onbekende mogelijkheid",
        "untestedTarget": "Niet-geteste bestemming",
        "securitySensitiveAction": "Beveiligingsgevoelige actie",
        "loudActionRequiresConfirmation": "Luide actie",
        "manualServiceUsed": "Handmatige service"
      },
      "test": {
        "title": "Actiebestemming testen",
        "warningSiren": "Dit kan een sirene of luid apparaat activeren. Doorgaan?",
        "warningUnlock": "Ontgrendelen is beveiligingsgevoelig en wordt niet aanbevolen voor alarmautomatiseringen.",
        "confirmRisky": "Deze actie kan luid of beveiligingsgevoelig zijn. Doorgaan?",
        "testing": "Testen...",
        "success": "Test geslaagd",
        "failed": "Test mislukt"
      }
    },
    "escalation": {
      "title": "Escalatie",
      "description": "Stel extra meldingen in voor als een alarm of SOS-incident onopgelost blijft. Standaardbestemmingen worden zoals voorheen direct gewaarschuwd; escalatiebestemmingen pas na de vertraging.",
      "enabled": "Escalatie inschakelen",
      "delayValue": "{{seconds}} s vertraging",
      "delay": {
        "label": "Escaleren na",
        "default": "Standaard is 600 seconden (10 minuten). Minimum is 60 seconden."
      },
      "targets": "Escalatiebestemmingen",
      "targetsHelp": "Kies extra meldingsgroepen of afzonderlijke apparaten die alleen bij escalatie worden gewaarschuwd.",
      "targetCount": "{{count}} bestemmingen",
      "targetCount_one": "{{count}} bestemming",
      "groups": "Meldingsgroepen",
      "devices": "Afzonderlijke apparaten",
      "severity": "Ernst",
      "fireEvent": "Home Assistant-gebeurtenis activeren",
      "eventName": "Naam van de gebeurtenis",
      "eventHelp": "Geavanceerde automatiseringen kunnen naar deze Home Assistant-gebeurtenis luisteren.",
      "stopWhenAcknowledged": "Stoppen zodra bevestigd",
      "alarm": {
        "title": "Alarmescalatie",
        "description": "Escaleer als het alarm na de vertraging nog steeds is geactiveerd.",
        "flowHelp": "Normale alarmbestemmingen worden direct gewaarschuwd. Escalatiebestemmingen alleen als het alarm na de vertraging nog actief is."
      },
      "sos": {
        "title": "SOS- / dwangescalatie",
        "description": "Escaleer als een SOS- of dwangincident na de vertraging nog actief is.",
        "flowHelp": "Normale SOS-bestemmingen worden direct gewaarschuwd. Escalatiebestemmingen alleen als het incident na de vertraging nog actief is."
      },
      "repeat": {
        "enabled": "Escalatie herhalen",
        "interval": "Herhalen elke",
        "maxRepeats": "Maximaal aantal herhalingen",
        "maxRepeatsHelp": "0 betekent blijven herhalen totdat het alarm of incident is opgelost."
      },
      "warning": {
        "title": "Gebruik escalatie met zorg",
        "body": "Escalatie kan extra mensen waarschuwen of externe automatiseringen starten als een alarm of SOS-incident onopgelost blijft. Test de werkwijze en zorg dat ontvangers begrijpen wat het bericht betekent.",
        "silentDuress": "Het escaleren van stille dwang kan de noodstatus onthullen aan meer ontvangers of automatiseringen. Escaleer alleen naar vertrouwde bestemmingen.",
        "autoReset": "Deze modi resetten het alarm voordat de vertraging voorbij is, dus het escaleert nooit: {modes}. Gebruik een kortere vertraging of zet ‘Automatisch resetten na afloop’ uit voor deze modi."
      },
      "test": {
        "alarmNotification": "Alarmescalatiemelding testen",
        "sosNotification": "SOS-escalatiemelding testen",
        "event": "Testescalatiegebeurtenis activeren",
        "success": "Escalatietest verstuurd.",
        "failed": "Escalatietest mislukt."
      },
      "history": {
        "alarmScheduled": "Alarmescalatie gepland",
        "alarmCancelled": "Alarmescalatie geannuleerd",
        "alarmSent": "Alarmescalatie verstuurd",
        "sosScheduled": "SOS-escalatie gepland",
        "sosCancelled": "SOS-escalatie geannuleerd",
        "sosSent": "SOS-escalatie verstuurd"
      },
      "events": {
        "alarmEscalated": "Alarm geëscaleerd",
        "sosEscalated": "SOS geëscaleerd"
      },
      "errors": {
        "noTargets": "Kies escalatiebestemmingen of schakel de Home Assistant-gebeurtenis in.",
        "invalidDelay": "De escalatievertraging moet minstens 60 seconden zijn.",
        "targetMissing": "Een of meer escalatiebestemmingen bestaan niet meer."
      },
      "people": "Personen"
    },
    "settingsSave": {
      "saved": "Opgeslagen",
      "unsaved": "{{count}} niet-opgeslagen wijzigingen",
      "unsaved_one": "{{count}} niet-opgeslagen wijziging",
      "saving": "Opslaan...",
      "discard": "Verwerpen",
      "retry": "Opnieuw proberen",
      "failed": "Opslaan mislukt",
      "failedWithReason": "Opslaan mislukt: {{reason}}",
      "configLockRequired": "Ontgrendelen vereist",
      "conflict": "De instellingen zijn elders gewijzigd. Vernieuw en controleer voordat je opslaat.",
      "partialFailure": "Sommige instellingen konden niet worden opgeslagen.",
      "reloaded": "Instellingen opgeslagen en vernieuwd.",
      "noPendingChanges": "Geen openstaande wijzigingen",
      "discardConfirm": "{{count}} niet-opgeslagen wijzigingen verwerpen?",
      "discardConfirm_one": "{{count}} niet-opgeslagen wijziging verwerpen?",
      "leaveConfirm": "Sommige wijzigingen zijn nog niet als opgeslagen bevestigd. Toch weggaan?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Activiteit en geschiedenis",
        "description": "Voeg herhaalde PIR- of bewegingsbursts samen tot één leesbare activiteitssessie in Overzicht, Geschiedenis en de Slimme alarmkaart. Ruwe diagnostiek van de RF Bridge en de beoordeling van alarmactiveringen blijven ongewijzigd.",
        "enabled": {
          "label": "Herhaalde bewegingsactiviteit samenvoegen",
          "description": "Als dit is ingeschakeld, worden herhaalde bewegingsgebeurtenissen van dezelfde sensor als één korte sessie getoond in plaats van als veel dubbele rijen."
        },
        "viewMode": {
          "label": "Standaard activiteitsweergave",
          "description": "De gegroepeerde weergave houdt de normale geschiedenis leesbaar. De ruwe weergave blijft beschikbaar via de activiteiten-API met view=raw."
        }
      },
      "viewModes": {
        "grouped": "Gegroepeerde sessies",
        "raw": "Ruwe gebeurtenissen"
      },
      "types": {
        "pir": "PIR-beweging",
        "motion": "Beweging",
        "door": "Deur",
        "contact": "Contact",
        "window": "Raam",
        "generic": "Algemene activiteit"
      },
      "typeHelp": {
        "pir": "Standaard ingeschakeld voor gangbare PIR-bursts.",
        "motion": "Standaard ingeschakeld voor gebeurtenissen van het bewegingstype.",
        "door": "Standaard uitgeschakeld, zodat de open/dicht-geschiedenis exact blijft.",
        "contact": "Standaard uitgeschakeld, zodat contactovergangen exact blijven.",
        "window": "Standaard uitgeschakeld, zodat de open/dicht-geschiedenis van ramen exact blijft.",
        "generic": "Standaard uitgeschakeld voor onbekende of gemengde activiteit."
      },
      "fields": {
        "gapSeconds": "Nieuwe sessie starten na",
        "gapSecondsHelp": "Als dezelfde sensor na zoveel seconden opnieuw meldt, wordt dit als een nieuwe activiteitsrij getoond.",
        "maxSessionSeconds": "Maximale gegroepeerde sessie",
        "maxSessionSecondsHelp": "De langste tijd die één samengevoegde sessie kan beslaan voordat latere gebeurtenissen een nieuwe sessie starten."
      },
      "sensor": {
        "title": "Activiteit groeperen",
        "description": "Overschrijf het groeperen van activiteit alleen voor deze sensor. Het activeren van het alarm gebruikt nog steeds direct de eerste gebeurtenis.",
        "modes": {
          "default": "Systeemstandaard gebruiken",
          "enabled": "Deze sensor altijd groeperen",
          "disabled": "Deze sensor nooit groeperen"
        }
      },
      "card": {
        "repeatCount": "{{count}} gebeurtenissen",
        "repeatCount_one": "{{count}} gebeurtenis"
      },
      "history": {
        "session": "Activiteitssessie",
        "sessionSummary": "{{count}} ruwe gebeurtenissen in {{seconds}}s",
        "sessionSummary_one": "{{count}} ruwe gebeurtenis in {{seconds}}s",
        "started": "Gestart",
        "ended": "Beëindigd"
      },
      "defaults": {
        "title": "Standaardbeleid voor groeperen",
        "description": "Deze timings worden gebruikt voor elk activiteitstype dat het standaardbeleid gebruikt."
      },
      "overrides": {
        "title": "Beleid per sensortype",
        "description": "Kies welke activiteitstypen worden gegroepeerd. Open een rij alleen als dat type een eigen timing nodig heeft.",
        "effectiveTiming": "{{gap}}s tussenpoos · {{max}}s max"
      },
      "status": {
        "enabled": "Ingeschakeld",
        "disabled": "Uitgeschakeld",
        "default": "Gebruikt standaard",
        "custom": "Eigen timing"
      },
      "override": {
        "edit": "Bewerken",
        "close": "Sluiten",
        "done": "Klaar",
        "reset": "Terugzetten naar standaard",
        "policy": "Beleid",
        "defaultDescription": "Dit type gebruikt de algemene standaard: {{gap}}s voordat een nieuwe sessie begint en {{max}}s maximale sessieduur.",
        "disabledDescription": "Dit activiteitstype blijft exact en wordt niet gegroepeerd.",
        "modes": {
          "default": "Standaard gebruiken",
          "custom": "Aangepast",
          "disabled": "Uitgeschakeld"
        }
      }
    },
    "help": {
      "shared": {
        "on": "Aan",
        "off": "Uit",
        "action": "? Help",
        "open": {
          "system": "Systeem openen",
          "devices": "Apparaten openen",
          "sensors": "Sensoren openen",
          "notifications": "Meldingen openen",
          "sos": "SOS / Dwang openen",
          "mqtt_manager": "MQTT Manager openen",
          "esphome_manager": "ESPHome Manager openen",
          "zones": "Zones openen",
          "alarm_card": "Alarmkaart openen",
          "modes": "Modi openen"
        },
        "related": "Gerelateerde instellingen",
        "currentSnapshot": "Samenvatting van de huidige configuratie",
        "close": "Help sluiten",
        "contents": "Inhoud van de help",
        "readOnly": "Deze gids is alleen-lezen. Het openen ervan verstuurt of vertraagt geen configuratiewijzigingen."
      },
      "users": {
        "snapshot": {
          "total": "Gebruikers",
          "lockout": "PIN-blokkering",
          "enabled": "Ingeschakelde gebruikers",
          "temporary": "Schema's voor tijdelijke toegang"
        },
        "title": "Help bij gebruikers",
        "sections": {
          "troubleshooting": {
            "title": "Problemen oplossen",
            "bullet1": "PIN-code geweigerd: controleer de juiste PIN-code van de gebruiker, het tijdelijke venster en de huidige blokkeringsstatus.",
            "bullet3": "Vingerafdruk of RFID ontbreekt: controleer of het beheerde ESPHome-apparaat en de registratieservice beschikbaar zijn.",
            "body": "Controleer bij geweigerde toegang in deze volgorde het account, het schema, de rol, het toegangsmiddel, de lezer en de blokkeringsstatus.",
            "bullet5": "Onverwachte toegang: schakel eerst de gebruiker uit en bekijk daarna elk toegangsmiddel en de recente activiteit voordat je iets weer inschakelt.",
            "bullet2": "Tag genegeerd: controleer of de registratie is voltooid, de alias is ingeschakeld en de ingestelde lezer een niet-behouden scan ontving.",
            "bullet4": "Actie geweigerd na identificatie: het toegangsmiddel werkte, maar de rol of het beleid voor toegestane acties van de gebruiker stond de gevraagde actie niet toe."
          },
          "testing": {
            "title": "Toegang veilig testen",
            "bullet1": "Controleer of de gebruiker is ingeschakeld en de status van tijdelijke toegang Actief of Onbeperkt is.",
            "bullet4": "Trek het testtoegangsmiddel na validatie in als het niet voor doorlopend gebruik bedoeld is.",
            "bullet2": "Schakel een testmodus met laag risico in en controleer daarna of de verwachte gebruiker kan uitschakelen wanneer zijn rol dat toestaat.",
            "bullet3": "Test één toegangsmiddel per keer en bekijk de gebruikersactiviteit of diagnostiek voor de herkende identiteit.",
            "warning": "Test geen gedrag van blokkering, dwang of SOS zonder anderen te waarschuwen die noodmeldingen kunnen ontvangen.",
            "body": "Test nieuwe gebruikers en toegangsmiddelen terwijl het alarm uitgeschakeld is en er een andere, door een beheerder bestuurde methode om uit te schakelen beschikbaar is."
          },
          "roles": {
            "title": "Rollen en rechten",
            "bullet2": "Gebruiker: inschakelen en uitschakelen via goedgekeurde RUBISE-bedieningspaden.",
            "body": "De rollen Beheerder, Gebruiker en Gast hebben bewust verschillende bevoegdheden. Beheerdersprofielen kunnen alle instellingen wijzigen en de configuratie vanuit de app openen. Wijs voor dagelijks gebruik een profiel Gebruiker toe.",
            "warning": "Kies de minst krachtige rol die de normale routine van de persoon nog ondersteunt.",
            "bullet1": "Beheerder: inschakelen, uitschakelen, PIN-codes wijzigen en beveiligde tijdsinstellingen configureren.",
            "bullet3": "Gast: alleen inschakelen. Een Gast kan niet uitschakelen, tenzij de rol of de implementatie door een toekomstig expliciet beleid wordt gewijzigd.",
            "example": "Voorbeeld: een huishoudlid dat het alarm normaal bedient, gebruikt Gebruiker. Een kortstondige bezoeker die alleen het pand moet beveiligen, kan Gast gebruiken."
          },
          "examples": {
            "title": "Gangbare installatiepatronen",
            "bullet3": "Kort bezoek: rol Gast met een begrensd venster voor tijdelijke toegang.",
            "body": "Bouw toegang rond mensen en verantwoordelijkheden, niet rond apparaten.",
            "bullet1": "Hoofdbewoner: rol Gebruiker, unieke PIN-code en optioneel een persoonlijke tag of vingerafdruk.",
            "bullet2": "Systeembeheerder: rol Beheerder met een sterke PIN-code die alleen voor beveiligde configuratie wordt gebruikt.",
            "bullet4": "Verloren tag: trek die alias in of verwijder hem en registreer een vervanger zonder de PIN-code van de gebruiker te wijzigen.",
            "example": "Als één toegangsmiddel verloren is, verwijder dan alleen dat middel, tenzij alle toegang van de persoon moet stoppen."
          },
          "temporary": {
            "title": "Tijdelijke en aflopende toegang",
            "bullet2": "Een eindtijd is verplicht wanneer tijdelijke toegang is ingeschakeld.",
            "bullet3": "Optionele meldingen bij start, vóór het verlopen en bij het verlopen gebruiken de normale meldingsroutering.",
            "bullet1": "Tijden worden veilig opgeslagen en weergegeven met de ingestelde tijdzone van Home Assistant en de klokopmaak van RUBISE.",
            "example": "Voorbeeld: maak een Gast aan van wie de toegang vóór een geplande visite begint en kort daarna verloopt. Test het toegangsmiddel terwijl het venster actief is.",
            "body": "Tijdelijke toegang voegt een start- en eindvenster toe aan een gebruiker, zonder een aparte alarmengine te maken. Vóór het venster is toegang gepland; tijdens het venster werken de toegangsmiddelen normaal; erna wordt autorisatie geweigerd."
          },
          "overview": {
            "title": "Hoe gebruikers en autorisatie werken",
            "bullet1": "Gebruik één gebruiker per persoon, zodat activiteit en toegangsbeslissingen begrijpelijk blijven.",
            "bullet3": "Wijzigingen in beveiligde gebruikersinstellingen volgen het bestaande beleid van Configuratievergrendeling.",
            "bullet2": "Gebruik beschrijvende namen, maar zet nooit een PIN-code of ruwe waarde van een toegangsmiddel in een naam of label.",
            "body2": "Als je een gebruiker uitschakelt, worden alle toegangsmiddelen van die gebruiker geweigerd. Een toegangsmiddel geeft nooit meer rechten dan de eigenaar heeft.",
            "body": "Een RUBISE-gebruiker vertegenwoordigt één persoon of toegangsidentiteit. De rol bepaalt welke alarmacties zijn toegestaan, terwijl elke PIN-code, tag, RFID-pas of vingerafdruk bewijst welke gebruiker de actie aanvraagt."
          },
          "lockout": {
            "title": "PIN-blokkering en mislukte pogingen",
            "bullet3": "Weigering door een lezer van toegangsmiddelen wordt gescheiden gehouden van de telling van mislukte PIN-codepogingen.",
            "bullet1": "Een geslaagde PIN-codeauthenticatie reset de opgebouwde escalatiestatus van de blokkering.",
            "bullet2": "Lege of ongeldige numerieke instellingen worden geweigerd in plaats van opgeslagen waarden stilzwijgend te vervangen.",
            "warning": "Schakel blokkering niet uit alleen om testen makkelijker te maken. Gebruik een aparte testgebruiker en bevestig in plaats daarvan de opgeslagen PIN-code.",
            "body": "PIN-blokkering vertraagt herhaalde onjuiste PIN-codepogingen. Na de ingestelde drempel voor mislukkingen blokkeert RUBISE de PIN-codeauthenticatie voor de beginduur; latere blokkeringen duren steeds langer door de escalatiefactor."
          },
          "credentials": {
            "title": "PIN-codes, tags, RFID en vingerafdrukken",
            "bullet2": "Registratie van RFID en vingerafdrukken gebruikt het geselecteerde beheerde ESPHome-paneel, indien ondersteund.",
            "warning": "Controleer de lezer en gebruiker in het registratiepaneel voordat je een nieuw toegangsmiddel accepteert.",
            "bullet1": "Voor het registreren van een tag zijn de verwachte lezer en overeenkomende verificatiescans nodig vóór de bevestiging.",
            "bullet3": "Het uitschakelen of intrekken van één toegangsmiddel schakelt de gebruiker of andere toegangsmiddelen niet automatisch uit.",
            "bullet4": "Onbekende lezers, onbekende toegangsmiddelen en geweigerde behouden MQTT-scans tellen niet als mislukte PIN-codepogingen.",
            "example": "Voorbeeld: één gebruiker kan een PIN-code voor het codepaneel en een tag-alias voor een wandlezer hebben. Beide leiden tot dezelfde rechten en dezelfde identiteit in de gebruikersactiviteit.",
            "body": "Een PIN-code wordt door RUBISE geverifieerd en na het opslaan nooit meer getoond. Tags en hardwaretoegangsmiddelen worden opgeslagen als beveiligde identiteiten of gemaskeerde aliassen, niet als ruwe waarden."
          }
        },
        "intro": "Begrijp rollen, PIN-codes, tijdelijke toegang en de toegangsmiddelen waarmee mensen zich bij RUBISE Home Alarm identificeren.",
        "safetyNote": "Toegangsmiddelen autoriseren alarmacties. Schakel een account of toegangsmiddel meteen uit wanneer de toegang moet stoppen; deel geen PIN-codes van beheerders."
      },
      "modes": {
        "snapshot": {
          "zones": "Benoemde zones",
          "enabled": "Ingeschakelde modi",
          "sensors": "Bekende sensoren",
          "total": "Ondersteunde modi"
        },
        "sections": {
          "troubleshooting": {
            "title": "Probleemoplossing",
            "bullet3": "Verkeerde vertraging: controleer de overschrijving per zone vóór de ingangsvertraging van de hele modus.",
            "bullet5": "Nieuwe zone onverwacht actief: sla in elke betrokken modus een expliciete zone-instelling op.",
            "body": "Vergelijk bij onverwacht gedrag van een modus de lagen van sensor, zone, uitsluiting en timing.",
            "bullet4": "Alarm onverwacht gereset: controleer of automatisch resetten van de activering is ingeschakeld en wat de alarmduur is.",
            "bullet1": "Modus ontbreekt: controleer of hij is ingeschakeld; verborgen uitgeschakelde modi kunnen ook door UI-instellingen zijn uitgesloten.",
            "bullet2": "Sensor activeerde niet: controleer of de sensor is ingeschakeld, niet op Alleen melden staat, niet is uitgesloten en in een actieve zone zit."
          },
          "testing": {
            "title": "Een modus veilig testen",
            "bullet4": "Schakel uit tijdens een ingangsvertraging en bevestig dat er geen Geactiveerd-gebeurtenis volgt.",
            "bullet1": "Controleer of de modus is ingeschakeld en noteer de uitgangs-, ingangs- en vertragingen per zone.",
            "warning": "Waarschuw de huisgenoten en schakel sireneacties uit wanneer een stille test nodig is.",
            "body": "Gebruik een gecontroleerde doorloop met meldingen en een bekend toegangsmiddel om uit te schakelen binnen handbereik.",
            "bullet2": "Schakel de modus in en controleer dat het aftellen van Schakelt in eindigt voordat de beveiligde status verschijnt.",
            "bullet3": "Activeer één sensor uit elke actieve zone en bevestig het verwachte gedrag van In afwachting of Geactiveerd.",
            "bullet5": "Bekijk de Alarmgeschiedenis en Meldingsgeschiedenis voor afzonderlijke levenscyclusgebeurtenissen van ingangsvertraging en activering."
          },
          "overview": {
            "title": "Wat een inschakelmodus regelt",
            "bullet1": "Uitgeschakelde modi blijven ingesteld, maar kunnen geen nieuwe inschakelovergang starten.",
            "bullet3": "Een alarm dat al is ingeschakeld, moet worden uitgeschakeld voordat een andere modus kan worden gekozen.",
            "bullet2": "Bij een uitgangsvertraging van nul wordt direct ingeschakeld; bij een positieve vertraging gaat het systeem eerst naar de status Schakelt in.",
            "body2": "De stabiele technische modussleutel verandert niet wanneer je het weergavelabel aanpast, zodat automatiseringen en opgeslagen verwijzingen compatibel blijven.",
            "body": "Een inschakelmodus is een opgeslagen beveiligingsbeleid. Het bepaalt of de modus beschikbaar is, het weergavelabel, welke zones meedoen, welke sensoren zijn uitgesloten en hoe de timing van uitgang, ingang en activering werkt."
          },
          "zones": {
            "title": "Zones en sensoruitsluitingen",
            "bullet4": "Het uitsluiten van een sensor overschrijft zijn actieve zone voor die modus.",
            "bullet3": "Als je een zone uitschakelt, kunnen de bijbehorende sensoren die modus niet meer activeren.",
            "bullet2": "Niet toegewezen is een echte beleidsgroep voor sensoren die niet in een benoemde zone zitten.",
            "bullet1": "Een zone die nog niet in een oudere modusconfiguratie is opgeslagen, wordt standaard als actief behandeld.",
            "warning": "Open na het toevoegen, verplaatsen, hernoemen of verwijderen van zones elke ingeschakelde modus en controleer het zonelidmaatschap en de vertragingen.",
            "body": "Zones zijn brede beveiligingsgroepen. Sensoruitsluitingen zijn smalle uitzonderingen binnen één modus. Gebruik zones voor de normale structuur en uitsluitingen alleen voor bewuste verschillen per sensor."
          },
          "examples": {
            "title": "Voorbeelden en randgevallen van modi",
            "bullet3": "Nacht: geselecteerde bewegingssensoren beneden uitgesloten terwijl buitenopeningen actief blijven.",
            "bullet1": "Thuis: ingang en omtrek actief, bewegingssensoren binnen inactief, ingangsdeur vertraagd.",
            "bullet2": "Afwezig: ingang, omtrek en binnen actief, met genoeg uitgangstijd om veilig te vertrekken.",
            "body": "Behandel elke modus als een onafhankelijke checklist in plaats van aan te nemen dat de ene modus de andere overerft.",
            "bullet4": "Open sensor bij inschakelen: de normale controle bij inschakelen kan de situatie blokkeren of melden volgens het huidige beleid.",
            "example": "Een sensor die naar een nieuwe zone is verplaatst, kan actief worden in modi waarin die zone nog geen opgeslagen instelling heeft. Controleer de modus in plaats van op de oude zonetoewijzing te vertrouwen."
          },
          "evaluation": {
            "title": "Hoe sensorgebeurtenissen worden beoordeeld",
            "bullet2": "Een sensor die in de uitsluitingen van de modus staat, wordt voor die modus genegeerd.",
            "bullet1": "De beheerde sensor moet zijn ingeschakeld en in aanmerking komen voor alarmactivering.",
            "bullet5": "Een dubbele of latere gebeurtenis kan de canonieke alarmstatusregels niet omzeilen.",
            "bullet3": "De benoemde zone van de sensor, of Niet toegewezen als hij er geen heeft, moet in de modus actief zijn.",
            "bullet4": "De timingoverschrijving van de zone wordt toegepast; anders worden het activeringstype en de ingangsvertraging van de modus gebruikt.",
            "body": "RUBISE beoordeelt een gebeurtenis van een beheerde sensor in een vaste volgorde voordat een ingangsvertraging of activering begint.",
            "example": "Voorbeeld: een ingeschakelde deursensor in een actieve zone Ingang met een aangepaste zonevertraging van 30 seconden begint 30 seconden met In afwachting, ook als de standaard van de modus direct is."
          },
          "settings": {
            "title": "Labels, vertragingen en activeringsgedrag",
            "bullet1": "Direct activeringsgedrag gebruikt geen ingangswaarschuwing voor de betreffende zone.",
            "bullet3": "Als automatisch resetten uit staat, blijft Geactiveerd actief tot een bevoegde uitschakeling.",
            "bullet4": "De timing per zone kan de standaard van de modus gebruiken, direct gedrag afdwingen of een aangepaste vertraging definiëren.",
            "bullet2": "Gedrag met ingangsvertraging begint met In afwachting en activeert alleen als het alarm niet op tijd wordt uitgeschakeld.",
            "warning": "Een korte ingangsvertraging verkort de reactietijd. Een lange vertraging laat meer tijd voordat het alarm volledig activeert.",
            "body": "De uitgangsvertraging bepaalt hoe lang het inschakelen wacht. De ingangsvertraging bepaalt de waarschuwingsperiode voordat een beveiligde gebeurtenis een activering wordt. De alarmduur geldt alleen wanneer automatisch resetten van de activering is ingeschakeld."
          },
          "types": {
            "title": "Thuis, Afwezig, Nacht, Vakantie en Aangepaste bypass",
            "bullet3": "Nacht inschakelen kan worden afgestemd op slaapruimtes en gedrag bij binnenkomst 's nachts.",
            "warning": "Modusnamen zijn slechts een richtlijn. Controleer de actieve zones die in elke modus-kaart worden getoond.",
            "bullet4": "Vakantie inschakelen kan strengere of langer durende beveiliging gebruiken voor een leegstaand pand.",
            "bullet1": "Thuis inschakelen beveiligt doorgaans ingangen en omtreksensoren terwijl mensen binnen blijven.",
            "bullet5": "Aangepaste bypass inschakelen is een extra, expliciet beleid en geen automatische tijdelijke uitzondering.",
            "bullet2": "Afwezig inschakelen omvat doorgaans naast ingangen en omtreksensoren ook bewegingssensoren binnen.",
            "body": "RUBISE ondersteunt vijf stabiele modi: Thuis inschakelen, Afwezig inschakelen, Nacht inschakelen, Vakantie inschakelen en Aangepaste bypass inschakelen. Hun namen beschrijven het bedoelde gebruik, maar de werkelijke beveiliging komt voort uit je opgeslagen zone- en timingconfiguratie."
          }
        },
        "intro": "Leer hoe elke ingeschakelde modus zones, vertragingen en sensoruitzonderingen selecteert voordat het alarm kan activeren.",
        "safetyNote": "Wijzigingen in modi beïnvloeden toekomstige beslissingen over inschakelen en activeren. Test wijzigingen terwijl het systeem is uitgeschakeld en controleer elke beveiligde ingang voordat je erop vertrouwt.",
        "title": "Help bij Modi"
      },
      "zones": {
        "snapshot": {
          "named": "Benoemde zones",
          "empty": "Lege zones",
          "assigned": "Toegewezen sensoren",
          "unassigned": "Niet-toegewezen sensoren"
        },
        "sections": {
          "overview": {
            "title": "Wat zones doen",
            "bullet2": "Een zone kan leeg zijn terwijl apparaten worden gepland of vervangen.",
            "bullet3": "Sensormeldingen en bronnen met Alleen melden staan los van de normale beoordeling van zoneactiveringen.",
            "body2": "Zonenamen zijn voor mensen; RUBISE houdt een stabiele interne zonesleutel wanneer je een bestaande zone hernoemt.",
            "bullet1": "Gebruik zones die passen bij het beveiligingsgedrag, zoals Ingang, Omtrek, Binnen of een verdieping of gebied.",
            "body": "Een zone groepeert beheerde alarmsensoren, zodat elke modus de groep kan inschakelen en één timingbeleid kan toepassen. Een sensor kan bij meer dan één benoemde zone horen."
          },
          "troubleshooting": {
            "title": "Probleemoplossing",
            "bullet1": "Sensor ontbreekt: controleer of hij bestaat en is ingeschakeld in Sensoren voordat je hem toewijst.",
            "bullet5": "Namen die op duplicaten lijken: vergelijk de beheerde sensor-ID's in Sensoren voordat je het lidmaatschap wijzigt.",
            "bullet3": "Verwijderde zone beïnvloedt nog een modusoverzicht: open en sla de modus op om verouderde timingverwijzingen te verwijderen of te vervangen.",
            "bullet4": "Sensor activeert terwijl je dacht dat hij onbeveiligd was: controleer het beleid van de doelzone of van Niet toegewezen en de modusuitsluitingen.",
            "bullet2": "Sensor valt onder meerdere beleidsregels: controleer al zijn lidmaatschappen van normale zones en de actieve zones in de huidige modus.",
            "body": "Als een sensor onder het verkeerde beleid valt, begin dan met zijn beheerde sensor-ID, controleer elke normale zone die hem bevat en controleer daarna welke van die zones actief zijn in de modus."
          },
          "unassigned": {
            "title": "Niet-toegewezen sensoren",
            "bullet1": "Elke modus kan Niet toegewezen onafhankelijk beveiligen of negeren.",
            "bullet2": "Als je een benoemde zone verwijdert, gaan de sensoren zonder andere zone automatisch naar Niet toegewezen.",
            "bullet3": "Nieuwe sensoren blijven Niet toegewezen totdat je ze bewust in een benoemde zone plaatst.",
            "warning": "Ga er niet van uit dat een niet-toegewezen sensor wordt genegeerd. Het standaard modusbeleid kan Niet toegewezen beveiligen.",
            "body": "Niet toegewezen is de berekende groep beheerde sensoren die niet tot een benoemde zone behoren. Het is geen opgeslagen zone die kan worden hernoemd of verwijderd."
          },
          "testing": {
            "title": "Zonewijzigingen veilig testen",
            "bullet1": "Vouw elke zone uit en controleer dat de verwachte sensoren erin zitten.",
            "bullet3": "Open elke ingeschakelde modus en controleer de actieve zones en de vertragingen per zone.",
            "bullet2": "Controleer de lijst Niet toegewezen op sensoren die door een verwijdering of onvolledige bewerking zijn verplaatst.",
            "bullet4": "Schakel een gecontroleerde testmodus in en activeer één representatieve sensor per gewijzigde zone.",
            "bullet5": "Bevestig de verwachte ingangsvertraging of directe activering en schakel daarna uit met een bevoegd toegangsmiddel.",
            "body": "Controleer na het bewerken van zones het resulterende beleid op zowel de pagina Zones als Modi voordat je normaal inschakelt."
          },
          "membership": {
            "title": "Toevoegen, hernoemen, verplaatsen en verwijderen",
            "bullet3": "Verwijderen haalt de benoemde zone weg. Sensoren zonder andere zone worden Niet toegewezen.",
            "bullet1": "Bij hernoemen blijven de bestaande interne zonesleutel en het sensorlidmaatschap behouden.",
            "bullet4": "Het verwijderen van een zone verwijdert haar sensoren of hun activiteitsgeschiedenis niet.",
            "bullet2": "Het verplaatsen van een sensor wijzigt welk zonebeleid en welke vertraging per zone gelden voor toekomstige gebeurtenissen.",
            "warning": "Het huidige verwijderen herschrijft niet automatisch elke opgeslagen verwijzing naar modusvertragingen. Controleer en sla de betrokken modi op na het verwijderen.",
            "body": "Als je een zone toevoegt of bewerkt, bepaal je welke sensoren erin zitten. Geselecteerde sensoren blijven ook in de andere benoemde zones waar ze bij horen."
          },
          "modeImpact": {
            "title": "Hoe zonewijzigingen modi beïnvloeden",
            "bullet3": "Een hernoemde zone behoudt haar beleid, omdat de interne sleutel niet verandert.",
            "bullet2": "Een nieuw aangemaakte zone zonder expliciete oudere modusinstelling wordt als actief behandeld.",
            "bullet4": "Een verwijderde zone verdwijnt uit de Zones-UI; haar sensoren zonder andere zone volgen het beleid voor Niet toegewezen.",
            "bullet1": "Een sensor die naar een andere zone is verplaatst, volgt onmiddellijk het modusbeleid van de doelzone.",
            "example": "Voorbeeld: een bewegingssensor binnen naar Ingang verplaatsen kan hem in de modus Afwezig een ingangsvertraging geven als Ingang een vertraagde overschrijving heeft.",
            "body": "Modi slaan keuzes voor actieve zones en optionele vertragingen op via de stabiele zonesleutel. Een wijziging van het lidmaatschap kan dus de beveiliging veranderen zonder dat de modus-kaart zelf verandert."
          },
          "behavior": {
            "title": "Altijd actief en bevestiging door twee sensoren",
            "body": "Elke zone heeft twee optionele gedragingen onder Gedrag van de zone in het zonedialoogvenster.",
            "bullet1": "Altijd actief (24 uur): de sensoren van de zone activeren het alarm onmiddellijk in elke status, ook Uitgeschakeld en tijdens uitgangs- of ingangsvertragingen. Geen modus, uitzondering of bypass van een open sensor kan ze het zwijgen opleggen.",
            "bullet2": "Gebruik Altijd actief voor gas-, water- of sabotagesensoren die de sirene moeten laten afgaan. Zonder deze optie sturen deze sensoren alleen hun Sensormelding terwijl het alarm is uitgeschakeld.",
            "bullet3": "Tweede sensor nodig: één enkele activering triggert niet. Een andere sensor in dezelfde zone moet ook binnen het venster (10 tot 600 seconden) afgaan. Een onbevestigde activering wordt alleen in de geschiedenis vastgelegd.",
            "bullet4": "Bevestiging vereist minstens twee sensoren en kan niet worden gecombineerd met Altijd actief. Een sensor die ook in een zone zonder bevestiging zit, activeert nog steeds op zichzelf.",
            "warning": "Een zone met Altijd actief gaat dag en nacht af, ook terwijl je thuis bent en het alarm is uitgeschakeld. Een enkel deurcontact in een bevestigingszone activeert het alarm nooit op zichzelf."
          },
          "examples": {
            "title": "Praktische indelingen en randgevallen",
            "bullet1": "Ingang: deuren voor normale aankomst, vaak met een ingangsvertraging.",
            "bullet2": "Omtrek: ramen en buitenopeningen die direct kunnen activeren.",
            "bullet3": "Binnen: bewegingssensoren die doorgaans actief zijn in Afwezig en inactief in Thuis.",
            "bullet4": "Niet toegewezen: tijdelijke ruimte die nog in elke modus gecontroleerd moet worden.",
            "body": "Geef de voorkeur aan een klein aantal zones gericht op gedrag boven veel kamers met identiek beleid.",
            "example": "Als één raam ander gedrag nodig heeft dan de rest van Omtrek, gebruik dan een sensoruitsluiting per modus of een aparte zone, maar alleen wanneer het verschil bewust is en onderhouden wordt."
          }
        },
        "intro": "Organiseer beheerde sensoren in benoemde beveiligingsgroepen en begrijp hoe zonewijzigingen ingeschakelde modi beïnvloeden.",
        "safetyNote": "Zones organiseren alarmbeslissingen; ze vervangen het inschakelen van sensoren, uitsluitingen per modus of timing per modus niet.",
        "modeReviewWarning": "Belangrijk: controleer na elke wijziging van zonelidmaatschap, hernoemen of verwijderen elke ingeschakelde modus. Beleid voor nieuwe of niet-toegewezen zones kan standaard actief zijn, en verwijzingen naar de timing van verwijderde zones kunnen in opgeslagen modusgegevens blijven staan totdat de modus wordt bijgewerkt.",
        "title": "Help bij Zones"
      },
      "sensorAlerts": {
        "related": {
          "zones": "Zones openen",
          "rules": "Regels openen",
          "sensors": "Sensoren openen",
          "recent": "Recente meldingen openen",
          "notifications": "Meldingen openen",
          "messageEditor": "Berichteneditor openen",
          "history": "Meldingsgeschiedenis openen",
          "settings": "Instellingen voor Sensormeldingen openen"
        },
        "severity": {
          "info": "Info",
          "warning": "Waarschuwing",
          "emergency": "Noodgeval",
          "critical": "Kritiek"
        },
        "snapshot": {
          "total": "Regels",
          "enabled": "Ingeschakelde regels",
          "recent": "Recente meldingen",
          "disabled": "Uitgeschakelde regels",
          "scheduled": "Geplande regels",
          "severity": "Standaardernst"
        },
        "sections": {
          "events": {
            "title": "11. Home Assistant-gebeurtenissen",
            "warning": "Vermijd automatiseringslussen die dezelfde bron herhaaldelijk wijzigen. Voeg voorwaarden en een passende wachttijd toe.",
            "bullet2": "Ze is bedoeld voor geavanceerde Home Assistant-automatiseringen. Om acties vanuit RUBISE zelf uit te voeren, koppel je de regel aan een Alarmreactie; Sensormeldingen voeren geen andere acties uit.",
            "bullet1": "De gebeurtenis bevat gesaneerde metadata over regel, bron, sensor, zone, ernst, schema en bestemming, voor zover beschikbaar.",
            "body": "Wanneer het globale publiceren van gebeurtenissen en de gebeurtenisoptie van de regel zijn ingeschakeld, activeert RUBISE rubise_home_alarm_sensor_alert nadat de in aanmerking komende melding is vastgelegd."
          },
          "uses": {
            "title": "13. Veelvoorkomend gebruik",
            "bullet3": "Medicijnkast: contact, Altijd, apparaat van de verzorger, Waarschuwing.",
            "bullet1": "Achterschuur: beweging, Altijd, apparaat van de eigenaar, Waarschuwing, wachttijd van 5 minuten.",
            "bullet2": "Aparte garage: zone, 22:00-07:00, beveiligingsgroep, Waarschuwing, wachttijd van 2 minuten.",
            "bullet5": "Vriezerdeur: binaire template-sensor die pas activeert na de gewenste openingsduur.",
            "body": "Kies een ernst en wachttijd die passen bij de kosten van herhaalde activiteit, niet bij het belang van de kamernaam.",
            "bullet4": "Poort: contact, Altijd, wachttijd van 30 seconden."
          },
          "recent": {
            "title": "9. Recente meldingen",
            "bullet1": "Het is niet de Alarmgeschiedenis, de Meldingsgeschiedenis of permanente auditopslag.",
            "bullet2": "Bewaardagen en maximaal aantal items worden in Instellingen beheerd en automatisch opgeschoond.",
            "bullet3": "Recente meldingen wissen verwijdert alleen deze feed, niet de regels, sensoren, tijdstempels van wachttijden, Alarmgeschiedenis of Meldingsgeschiedenis.",
            "body": "Recente meldingen is een korte runtimefeed van echte Sensormeldingen die de bronvergelijking, het schema, de wachttijd en de bepaling van bestemmingen hebben doorstaan. Het kan de regel, bron, zone, ernst, bestemmingsoverzicht en tijd tonen."
          },
          "testing": {
            "title": "15. Veilig testen",
            "bullet1": "Gebruik één testapparaat en de ernst Info of Waarschuwing.",
            "bullet4": "Test een schema over de nacht vlak bij het begin, rond middernacht en vlak bij het einde.",
            "bullet3": "Herhaal binnen en na de wachttijd om de grenzen van de onderdrukking te controleren.",
            "bullet2": "Activeer de bron terwijl het alarm is uitgeschakeld en bevestig dat het hoofdalarm Uitgeschakeld blijft.",
            "bullet5": "Test een interactie met een ingeschakeld alarm pas nadat je sirenes, escalaties, reacties en een betrouwbare uitschakelmethode hebt gecontroleerd.",
            "warning": "Waarschuw mensen die beveiligingsmeldingen kunnen ontvangen voordat je het gedrag bij Kritiek, Noodgeval of een ingeschakeld alarm test.",
            "body": "Test eerst de routering, daarna echte activering, wachttijd, schema en ten slotte de interactie met het alarm in een gecontroleerde omgeving."
          },
          "creating": {
            "title": "4. Een regel aanmaken",
            "bullet2": "Kies de ernst Info, Waarschuwing, Kritiek of Noodgeval.",
            "bullet1": "Selecteer een of meer ingeschakelde meldingsapparaten of groepen.",
            "bullet3": "Kies Altijd, Gepland of Uitgeschakeld en stel een wachttijd in.",
            "bullet4": "Optionele instellingen zijn een Home Assistant-gebeurtenis en plaatsing als Alleen melden, waar het brontype dat ondersteunt.",
            "bullet5": "Sla op en gebruik daarna Testen om routering en berichtweergave te controleren zonder een sensorstatuswijziging te simuleren.",
            "example": "Een duidelijke naam zoals Activiteit achterschuur is makkelijker te onderzoeken dan een apparaatmodel of een intern entiteits-ID.",
            "body": "Open Regels, kies Meldingsregel toevoegen, geef de regel een naam op basis van het doel, kies daarna Beheerde sensor, Binaire Home Assistant-sensor of Zone en selecteer de exacte bronnen."
          },
          "troubleshooting": {
            "title": "16. Probleemoplossing",
            "bullet4": "Verkeerde tijd: controleer de tijdzone van Home Assistant, de voorkeur voor 12 of 24 uur en de startdag van het venster over de nacht.",
            "bullet5": "Zoneregel gestopt: controleer of de zone nog bestaat en ingeschakelde sensoren bevat.",
            "bullet2": "Geen item in Recente meldingen: de gebeurtenis voldeed niet aan de bronvergelijking, het schema, de wachttijd of de bepaling van bestemmingen.",
            "bullet6": "HA-gebeurtenis ontbreekt: schakel zowel de globale gebeurtenissen van Sensormeldingen als de gebeurtenisoptie van de regel in.",
            "bullet1": "Item in Recente meldingen maar geen telefoonmelding: controleer de Meldingsgeschiedenis en het verzendgedrag van het apparaat.",
            "bullet3": "Te veel meldingen: verleng de wachttijd, beperk het schema of gebruik een binaire template-sensor die rekening houdt met de duur.",
            "body": "Als Testen werkt maar echte activiteit niet, controleer dan in deze volgorde de globale inschakeling, de regel, de statusovergang van de bron, het schema, de wachttijd, de inschakeling van de bron, het huidige zonelidmaatschap en de beschikbaarheid van de bestemming."
          },
          "alertOnly": {
            "title": "8. Sensoren die alleen melden",
            "bullet3": "Het verplaatsen van een sensor wijzigt zijn normale gedrag voor modus en zone.",
            "bullet1": "Alleen melden is een keuze voor het indelen van sensoren, geen meldingsschakelaar.",
            "warning": "Controleer Modi en het zonelidmaatschap voordat je een verplaatsing naar Alleen melden bevestigt.",
            "bullet2": "Het geldt niet voor regels voor binaire Home Assistant-sensoren en niet rechtstreeks voor zoneregels.",
            "body": "Ondersteunde regels voor beheerde sensoren kunnen sensoren naar het speciale gebied Alleen melden verplaatsen. De sensor blijft ingeschakeld voor Sensormeldingen, maar activeert het hoofdalarm niet via die zonetoewijzing."
          },
          "targets": {
            "title": "5. Bestemmingen en ernst",
            "bullet1": "Info is geschikt voor routineactiviteit.",
            "bullet2": "Waarschuwing is voor activiteit die aandacht nodig heeft.",
            "bullet3": "Kritiek en Noodgeval kunnen sterker apparaatgedrag selecteren en moeten bewust worden gebruikt.",
            "bullet4": "De Meldingsgeschiedenis registreert de werkelijke verzendpogingen per apparaat; Recente meldingen is alleen de feed van afgegane Sensormeldingen.",
            "warning": "Routinebeweging met de ernst Kritiek of Noodgeval kan geluid of de volume-overschrijving veroorzaken die voor dat apparaat is ingesteld.",
            "body": "Een regel zet de geselecteerde groepen en apparaten om in de momenteel ingeschakelde meldingsapparaten. Groepen gebruiken hun huidige leden. Als er geen ingeschakelde bestemming overblijft, verzendt RUBISE niets en maakt het geen geslaagde melding aan bij Recente meldingen."
          },
          "overview": {
            "title": "1. Wat Sensormeldingen doen",
            "bullet1": "Ze schakelen het alarm niet in of uit.",
            "bullet2": "Ze gaan niet naar Ingangsvertraging of Geactiveerd.",
            "bullet3": "Ze activeren geen sirenes, alarmreacties of Recepten.",
            "bullet4": "De verzendinstellingen van het meldingsapparaat en het gedrag van de Berichteneditor blijven gelden.",
            "body2": "Nadat een echte verzending is geprobeerd, slaat RUBISE een gesaneerd item op bij Recente meldingen en kan het een optionele Home Assistant-gebeurtenis activeren.",
            "example": "Gebruik Sensormeldingen voor een schuur, poort, brievenbus, kast, vriezerdeur, werkplaats, berging of andere activiteit die je wilt weten zonder haar als inbraak te behandelen.",
            "body": "Sensormeldingen laten je weten wanneer geselecteerde binaire activiteitsbronnen actief worden, ook terwijl RUBISE Home Alarm is uitgeschakeld. Een passende regel controleert vóór het verzenden het schema, de wachttijd per bron en de ingeschakelde meldingsbestemmingen."
          },
          "sources": {
            "title": "3. Bronnen en regeltypen",
            "bullet2": "Zoneregels slaan zone-ID's op en bepalen het huidige lidmaatschap tijdens de uitvoering.",
            "bullet3": "Een sensor naar een geselecteerde zone of eruit verplaatsen wijzigt wat de zoneregel volgt.",
            "bullet4": "Een lege, verwijderde of ongeldige zone kan geen melding geven en vereist een controle van de configuratie.",
            "bullet1": "Numerieke entiteiten worden niet rechtstreeks gevolgd; maak eerst een binaire Home Assistant-drempel- of template-sensor aan.",
            "example": "Vriezertemperatuur boven een grens: numerieke sensor -> binaire Home Assistant-drempelsensor -> regel voor Sensormelding.",
            "body": "Regels voor beheerde sensoren volgen door RUBISE beheerde bronnen, waaronder ondersteunde RF Bridge-, MQTT-, ESPHome-, Home Assistant- en aangepaste sensoren. Regels voor binaire Home Assistant-sensoren volgen geselecteerde binary_sensor-entiteiten. Zoneregels volgen de huidige leden van geselecteerde RUBISE-zones."
          },
          "settings": {
            "title": "10. Instellingen voor Sensormeldingen",
            "bullet2": "Standaardwaarden vullen nieuwe of onvolledige regelwaarden aan; ze wijzigen de hoofdalarmmodi niet.",
            "bullet3": "Deze instellingen wijzigen de ingangsvertraging, activeringsherinneringen, sirenes of alarmmeldingsregels niet.",
            "bullet1": "Bestemmingen, ernst, wachttijd, schema en gebeurtenisinstellingen die per regel zijn opgeslagen, gaan voor.",
            "body": "Instellingen bevat de standaardwaarden voor Sensormeldingen en de limieten van de runtimefeed: standaardgroep, ernst, wachttijd, automatische Home Assistant-tijd, beleid voor Home Assistant-gebeurtenissen en bewaring en maximaal aantal items van Recente meldingen."
          },
          "schedules": {
            "title": "6. Schema's en tijdvensters",
            "example": "Aparte garage: werkdagen 22:00-06:00 en weekenden 23:00-08:00.",
            "bullet1": "Meerdere vensters kunnen verschillende periodes in de week en in het weekend dekken.",
            "bullet3": "Wijzigingen voor zomertijd volgen de tijdzonegegevens van Home Assistant.",
            "bullet2": "De huidige tijdzone van Home Assistant wordt automatisch gebruikt; een ongeldige platformtijdzone valt tijdens de uitvoering veilig terug op UTC.",
            "body2": "Een venster over de nacht, zoals maandag 22:00 tot 06:00, begint maandagnacht en loopt door tot dinsdagochtend. De geselecteerde dag is de startdag.",
            "body": "Altijd staat activiteit op elk moment toe. Gepland staat activiteit alleen toe binnen een van de opgeslagen vensters. Uitgeschakeld bewaart de regel maar laat hem nooit afgaan."
          },
          "limits": {
            "title": "17. Beperkingen en Home Assistant-automatiseringen",
            "bullet2": "Gebruik Home Assistant-automatiseringen voor willekeurige services, scripts, nieuwe pogingen, vertakkingen of apparaatbediening.",
            "bullet3": "Gebruik het hoofdalarm voor inbraakstatus, ingangsvertraging, sirenes, reacties, herinneringen en escalatie.",
            "bullet1": "Gebruik een binaire Home Assistant-drempel- of template-sensor voor numerieke waarden, duren of samengestelde voorwaarden.",
            "bullet4": "Gebruik Sensormeldingen voor beknopt activiteitsinzicht met voorspelbare schema's, wachttijden, bestemmingen en ernst.",
            "body": "Sensormeldingen volgen bewust binaire activiteit en bieden routering die alleen meldt. Ze zijn geen algemene automatiseringsengine."
          },
          "cooldown": {
            "title": "7. Wachttijd en herhaalde activiteit",
            "bullet4": "Het wissen van Recente meldingen stelt de tijdstempels van de regelwachttijd niet opnieuw in.",
            "bullet1": "Activiteit binnen de wachttijd wordt verworpen en niet in de wachtrij gezet voor latere verzending.",
            "bullet2": "Een activering komt in aanmerking wanneer de verstreken tijd gelijk is aan of groter is dan de wachttijd.",
            "bullet3": "De tijdstempels van de wachttijd worden bijgewerkt nadat de bestemmingen zijn bepaald en de meldingspogingen zijn voltooid.",
            "example": "Bij een wachttijd van 60 seconden wordt activiteit om 12:00:20 onderdrukt na een melding van 12:00:00; activiteit om 12:01:00 kan in aanmerking komen.",
            "body": "De wachttijd wordt per regel en per activerende bron gecontroleerd. In een zoneregel onderdrukt de wachttijd van de ene sensor niet automatisch een andere sensor in dezelfde zone."
          },
          "comparison": {
            "title": "2. Sensormeldingen versus het hoofdalarm",
            "bullet1": "Dezelfde fysieke sensor kan in beide systemen meedoen.",
            "bullet2": "Een Sensormelding onderdrukt nooit een normale alarmactivering wanneer die sensor in de ingeschakelde modus in aanmerking komt.",
            "bullet3": "Een sensor aan elke modus toevoegen maakt er inbraakdetectie van; een meldingsregel toevoegen meldt alleen in aanmerking komende activiteit.",
            "warning": "Houd bij het testen van een sensor die ook bij een actieve alarmzone hoort rekening met beide uitkomsten en plan voor sirenes, escalaties en alarmmeldingen.",
            "body": "Het hoofdalarm beveiligt actieve zones volgens de huidige ingeschakelde modus en kan naar Ingangsvertraging of Geactiveerd gaan. Sensormeldingen zijn onafhankelijke regels die alleen melden, met eigen bronnen, schema, bestemmingen, ernst en wachttijd."
          },
          "tutorials": {
            "title": "12. Handleidingen",
            "bullet1": "Controleer dat de test in de Meldingsgeschiedenis verschijnt.",
            "bullet3": "Herhaal binnen de wachttijd en controleer dat er geen tweede melding wordt verzonden.",
            "bullet4": "Gebruik een kort tijdelijk schemavenster om het gedrag binnen en buiten het venster te controleren.",
            "bullet2": "Controleer dat een echte activering zowel in de Meldingsgeschiedenis als in Recente meldingen verschijnt.",
            "example": "Kies voor een brievenbuscontact de contactbron, de ernst Info, Altijd, één persoonlijk apparaat en de melding wissen uit.",
            "body": "Begin met één bron met laag risico en één bekend apparaat. Sla een regel Info op die Altijd actief is met een korte wachttijd, gebruik Testen en voer daarna één echte activering uit terwijl het alarm is uitgeschakeld."
          },
          "edgeCases": {
            "bullet1": "Uitgeschakelde of niet-beschikbare bronnen geven geen melding en wijzigen de alarmstatus niet.",
            "bullet2": "Wijzigingen in het zonelidmaatschap werken tijdens de uitvoering door; lege of verwijderde zones kunnen niet afgaan.",
            "bullet3": "Een verwijderde bestemming of lege groep kan geen ingeschakelde bestemming overlaten, dus er wordt geen verzending beweerd.",
            "warning": "Een ingeschakeld alarm kan dezelfde bron onafhankelijk verwerken volgens zijn normale modusbeleid.",
            "bullet4": "Het mislukken van een melding wijzigt nooit de alarmstatus en andere bepaalde apparaten worden nog steeds na elkaar geprobeerd.",
            "bullet5": "Regels, instellingen, Recente meldingen en tijdstempels van wachttijden worden opgeslagen in de opslag van Sensormeldingen; opschoning volgens de bewaartermijn blijft van kracht.",
            "body": "Beheerde gebeurtenissen worden als activiteit beoordeeld; expliciete inactieve gebeurtenissen en inactieve statussen worden genegeerd. Binaire Home Assistant-sensoren melden alleen bij een echte overgang van een inactieve waarde naar de ingestelde actieve waarde, niet voortdurend zolang ze actief zijn.",
            "title": "14. Randgevallen"
          }
        },
        "openAria": "Help bij Sensormeldingen openen",
        "intro": "Leer hoe monitoring van sensoren en zones met alleen meldingen werkt, zonder de hoofdalarmstatus te wijzigen.",
        "safetyNote": "Sensormeldingen kunnen melden terwijl het alarm is uitgeschakeld, maar ze schakelen nooit in of uit, starten nooit een ingangsvertraging, activeren nooit sirenes en voeren nooit alarmreacties uit.",
        "title": "Help bij Sensormeldingen"
      },
      "sosDuress": {
        "title": "Help bij SOS / dwang",
        "intro": "Begrijp noodprofielen, PIN-codes, incidenten, meldingen, bediening van de Slimme alarmkaart, hardwarebronnen en veilig testen.",
        "openAria": "Help bij SOS en dwang openen",
        "safetyNote": "SOS en dwang kunnen vertrouwde mensen waarschuwen, blijvende noodincidenten aanmaken of het normale alarm activeren. Controleer elk gedrag en elke verzendbestemming voordat iemand erop vertrouwt.",
        "snapshot": {
          "enabled": "Noodwerkwijze",
          "incident": "Huidig incident",
          "targets": "Directe routes",
          "sources": "Ingeschakelde bronnen",
          "repeat": "Herhaalbeleid",
          "escalation": "Escalatie"
        },
        "related": {
          "devices": "Meldingsapparaten openen",
          "messageEditor": "Berichteneditor openen",
          "history": "Meldingsgeschiedenis openen",
          "alarmCard": "Instellingen van de Alarmkaart openen",
          "esphome": "ESPHome Manager openen",
          "users": "Gebruikers en toegangsmiddelen openen",
          "system": "Systeeminstellingen openen",
          "alarmHistory": "Alarmgeschiedenis openen"
        },
        "sections": {
          "overview": {
            "title": "1. Wat SOS / dwang is",
            "body": "SOS / dwang is de noodwerkwijze van RUBISE, uitsluitend voor noodgevallen. Het maakt een apart, blijvend incident aan met een noodprofiel, gedrag, bron, meldingsroute en incidentlevenscyclus.",
            "body2": "Het kan onafhankelijk van het normale alarm blijven of bewust het normale pad van Geactiveerd ingaan. Het gekozen gedrag bepaalt welk effect optreedt.",
            "bullet1": "Dwang is bedoeld voor heimelijke situaties waarin iemand gedwongen wordt uit te schakelen.",
            "bullet2": "SOS is bedoeld voor expliciete paniek- of hulp-nu-situaties.",
            "bullet3": "Een actief incident blijft apart te bekijken, ook wanneer het normale alarm rustig lijkt of later van status verandert.",
            "example": "Een speciale paniekknop kan een zichtbaar SOS-incident aanmaken, terwijl een dwang-PIN-code een heimelijk incident kan aanmaken tijdens een ogenschijnlijk normale uitschakeling."
          },
          "separation": {
            "title": "2. Waarom het los staat van het alarm",
            "body": "De normale alarmstatus beantwoordt of het pand Uitgeschakeld, Schakelt in, In afwachting, Ingeschakeld of Geactiveerd is. Een noodincident beantwoordt of iemand SOS of dwang heeft gemeld en of hulpverleners het hebben bevestigd of afgesloten.",
            "bullet1": "Alleen incident kan melden en vastleggen zonder de alarmstatus te wijzigen.",
            "bullet2": "Stille dwang kan zijn heimelijke effect toepassen terwijl het incident actief blijft.",
            "bullet3": "Alarm activeren maakt bewust zowel een noodincident als een normale alarmactivering aan.",
            "warning": "Beschouw een rustig of Uitgeschakeld alarmoppervlak niet als bewijs dat er geen dwangincident bestaat."
          },
          "comparison": {
            "title": "3. Dwang versus SOS",
            "body": "Het profiel drukt de betekenis van de activering uit. Dwang geeft voorrang aan discretie; SOS geeft voorrang aan zichtbare noodrespons. Beide profielen kunnen worden gecombineerd met een compatibel gedrag, maar de combinatie moet bij het echte gebruik passen.",
            "bullet1": "Dwangprofiel: gedwongen interactie, heimelijke melding, vertrouwde ontvangers, standaard discrete UI.",
            "bullet2": "SOS-profiel: expliciete paniek, zichtbaar incident, noodmeldingen, optionele alarmactivering.",
            "bullet3": "Gebruik verschillende PIN-codes en duidelijk benoemde hardwarebronnen voor de twee profielen.",
            "warning": "Configureer een heimelijke dwangworkflow niet zo dat deze zichtbare signalen uitzendt die iemand in groter gevaar kunnen brengen."
          },
          "behaviors": {
            "title": "4. Gedragsmodi",
            "body": "Elke activering gebruikt een van de vier gedragsmodi die door de backend worden beheerd.",
            "bullet1": "Stille dwang: maakt een heimelijk incident aan, stuurt vertrouwde meldingen en past het ingestelde, rustig ogende effect toe.",
            "bullet2": "Luide paniek: maakt een zichtbaar noodincident aan en kan worden gecombineerd met sirenes of noodacties.",
            "bullet3": "Alleen incident: maakt een incident aan en meldt het, zonder de normale alarmstatus te wijzigen.",
            "bullet4": "Alarm activeren: maakt een incident aan en gaat het normale alarmactiveringspad in, inclusief de reacties en alarmmeldingen.",
            "warning": "Alarm activeren kan zowel SOS- / dwangmeldingen als gewone meldingen van Alarm geactiveerd veroorzaken. Test beide routes."
          },
          "pins": {
            "title": "5. PIN-codes, standaardwaarden en vergrendeling",
            "body": "Dwangactivering, SOS-activering en incidentbeheer gebruiken afzonderlijke PIN-code-instellingen. Ruwe PIN-codewaarden worden nooit door deze handleiding getoond, door configuratie-API's teruggegeven of in meldingen en gebeurtenissen opgenomen.",
            "bullet1": "De meegeleverde dwang-PIN-code is 000000. Wijzig die voor echt gebruik; ondersteuning voor de dwang-PIN-code staat in de standaardconfiguratie ingeschakeld.",
            "bullet2": "De meegeleverde SOS-PIN-code is 111111. Ondersteuning voor de SOS-PIN-code staat standaard uitgeschakeld.",
            "bullet3": "De meegeleverde PIN-code voor incidentbeheer is 222222. Incidentbeheer staat standaard uitgeschakeld en kan SOS niet activeren.",
            "bullet4": "Standaard noodgeval-PIN-codes vereisen een expliciete bevestiging voor testen wanneer ze worden behouden.",
            "bullet5": "Noodactivering kan volgens het beleid zijn toegestaan tijdens de normale PIN-codevergrendeling. Toegang voor incidentbeheer tijdens vergrendeling is een aparte instelling en staat standaard uit.",
            "bullet6": "Configuratiewijzigingen en door beheerders beveiligd afsluiten volgen nog steeds de Configuratievergrendeling en de autorisatie van de backend.",
            "warning": "Hergebruik nooit een normale gebruikers-PIN-code, dwang-PIN-code, SOS-PIN-code of PIN-code voor incidentbeheer."
          },
          "lifecycle": {
            "title": "6. Levenscyclus van een incident",
            "body": "Een incident doorloopt de statussen Actief, Bevestigd en Afgesloten. Deze statussen staan los van de normale alarmstatus.",
            "bullet1": "Actief: de noodsituatie is nog niet opgelost en herhalingen of escalatie kunnen doorgaan.",
            "bullet2": "Bevestigd: een bevoegd persoon legt vast dat het incident is gezien; het incident is niet opgelost.",
            "bullet3": "Afgesloten: het incident is opgelost, herhaalde meldingen stoppen en wie het heeft opgelost wordt veilig vastgelegd.",
            "bullet4": "Herhaalde activering terwijl een incident actief is, werkt het actieve incident bij in plaats van een niet-gerelateerde normale alarmstatus aan te maken.",
            "bullet5": "De lijst met recente incidenten is een overzichtsweergave; audit- en alarmgeschiedenis blijven de blijvende bewijsbronnen.",
            "warning": "Bevestigd betekent niet veilig en betekent niet automatisch Afgesloten."
          },
          "notifications": {
            "title": "7. Meldingen, herhalingen en escalatie",
            "body": "SOS / dwang gebruikt de normale meldingsengine, inclusief taal per apparaat, ernstgedrag, verzendgedrag, directe apparaten, groepen, sjablonen van de Berichteneditor en Meldingsgeschiedenis.",
            "bullet1": "Herhalen kan worden uitgeschakeld, doorgaan tot bevestiging of doorgaan tot afsluiten.",
            "bullet2": "Het standaard herhaalinterval is vijf minuten; runtimevalidatie dwingt een minimum van 30 seconden af.",
            "bullet3": "Bevestigen stopt herinneringen wanneer dat beleid is ingeschakeld. Afsluiten stopt altijd de herhalingen van het actieve incident.",
            "bullet4": "Escalatie is optioneel en staat standaard uit. Ze wordt alleen uitgevoerd zolang het incident na de ingestelde vertraging onopgelost blijft.",
            "bullet5": "Bevestigen stopt escalatie alleen wanneer het escalatiebeleid dat expliciet zegt; afsluiten stopt haar.",
            "bullet6": "De Meldingsgeschiedenis legt pogingen per apparaat vast als Geaccepteerd, Mislukt, Overgeslagen, In afwachting of Onderbroken, zonder te beweren dat een mens het heeft ontvangen.",
            "warning": "Kies alleen vertrouwde ontvangers. Noodberichten kunnen onthullen dat er een incident of een heimelijke dwanggebeurtenis heeft plaatsgevonden."
          },
          "incidentControl": {
            "title": "8. Bevestigen en afsluiten",
            "body": "De bediening op het paneel en de Slimme alarmkaart gebruikt autorisatievlaggen van de backend. Afhankelijk van het beleid kan een handeling direct beschikbaar zijn, een PIN-code voor incidentbeheer vereisen of een PIN-code van een beheerder.",
            "bullet1": "Bevestigen legt vast dat iemand het incident heeft gezien en kan herinneringen stoppen wanneer dat is ingesteld.",
            "bullet2": "Afsluiten lost het incident op, stopt herhaalde meldingen en legt vast wie het heeft opgelost.",
            "bullet3": "PIN-code van beheerder vereisen om af te sluiten staat standaard aan.",
            "bullet4": "De optionele PIN-code voor incidentbeheer kan worden ingesteld voor bevestigen, afsluiten of bevestigen en daarna afsluiten.",
            "bullet5": "Invoer van de PIN-code voor incidentbeheer werkt alleen terwijl een SOS- / dwangincident actief is en activeert zelf geen SOS.",
            "warning": "Sluit een incident niet af alleen om meldingen te laten zwijgen. Bevestig eerst dat de noodsituatie is opgelost."
          },
          "sources": {
            "title": "9. Noodbronnen",
            "body": "Speciale bronrecords kunnen een beheerde sensor of hardwaresignaal aanwijzen als dwang of SOS en het gedrag ervan kiezen. Bronnen kunnen worden gevoed via ondersteunde paden van RF Bridge, MQTT, Home Assistant, ESPHome of beheerde sensoren.",
            "bullet1": "Alleen voor noodgevallen sluit de bron uit van normale deelname aan het alarm.",
            "bullet2": "Ook alarmsensor laat de bron naast noodactivering ook in aanmerking komen voor normale modusbeoordeling.",
            "bullet3": "Uitgeschakelde, ontbrekende, onbekende of ongeldige bronnen krijgen geen noodbevoegdheid.",
            "bullet4": "Een bewaarde MQTT-scan of onbekend toegangsmiddel wordt door zijn eigen veiligheidspad geweigerd en wordt geen noodpoging met een PIN-code.",
            "warning": "Gebruik Alleen voor noodgevallen voor speciale paniek- of heimelijke ingangen, tenzij normaal inbraakgedrag bewust vereist is."
          },
          "smartCard": {
            "title": "10. Slimme alarmkaart instellen",
            "body": "De instellingen van de Alarmkaart bepalen de zichtbaarheid van incidenten, optionele acties, een zichtbare SOS-knop met ingedrukt houden en verborgen gebaren. Dit zijn presentatie- en invoerbesturingen; de backend valideert nog steeds elk verzoek.",
            "bullet1": "Zichtbare SOS-incidenten staan standaard aan; discrete dwangincidenten zijn standaard verborgen.",
            "bullet2": "De knoppen Bevestigen en Afsluiten staan standaard aan, maar verschijnen alleen wanneer het incident en het beleid van de backend ze toestaan.",
            "bullet3": "De zichtbare SOS-knop staat standaard uit. Wanneer hij is ingeschakeld, gebruikt hij een bevestigd ingedrukt houden met standaard drie seconden.",
            "bullet4": "Verborgen noodacties staan standaard uit en kunnen een hoek (linksboven, rechtsboven, linksonder of rechtsonder) ingedrukt houden, Uitschakelen ingedrukt houden of een geselecteerde PIN-codetoets ingedrukt houden gebruiken.",
            "bullet5": "Verborgen ingedrukt houden is standaard drie seconden en kan een bevestigingsstap vereisen.",
            "bullet6": "Met een PIN-code beveiligde bediening met acties blijft later bij gebruik onderworpen aan de huidige incidentstatus en autorisatie.",
            "warning": "Verborgen gebaren zijn geen beveiliging door onduidelijkheid. Test het risico op onbedoelde activering op elke telefoon- en tabletindeling."
          },
          "hardware": {
            "title": "11. ESPHome en hardwarepanelen",
            "body": "Beheerde ESPHome-panelen en andere ingestelde integraties kunnen een SOS- / dwangintentie indienen via de normale noodpijplijn van RUBISE. Het paneel levert een intentie; RUBISE beheert identiteit, autorisatie, gedrag, het aanmaken van incidenten en meldingsroutering.",
            "bullet1": "Plaats geen echte PIN-codes, tags of geheimen van toegangsmiddelen in gegenereerde YAML, MQTT-topics, logboeken of knoplabels.",
            "bullet2": "Gebruik aparte bedieningselementen en bewust ingedrukt houden voor SOS, dwang, bevestigen en afsluiten.",
            "bullet3": "Bevestig het gedrag bij offline, opnieuw verbinden, dubbel indrukken en niet-beschikbare services voordat je op hardware vertrouwt.",
            "bullet4": "Een succesindicator op de hardware moet het resultaat van de backend weergeven, niet alleen een lokale druk op de knop.",
            "example": "Een paniekknop aan de muur dient een SOS-intentie in. RUBISE maakt het incident aan en geeft het geaccepteerde of geweigerde resultaat terug via het beheerde paneelpad."
          },
          "events": {
            "title": "12. Home Assistant-gebeurtenissen",
            "body": "Geavanceerde automatiseringen kunnen luisteren naar gesaneerde levenscyclusgebeurtenissen zonder PIN-codes of geheimen van toegangsmiddelen te ontvangen.",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "Automatiseringen mogen er niet van uitgaan dat een gebeurtenis door een mens is beoordeeld. Voeg expliciete voorwaarden toe, vermijd lussen en behoud het onderscheid tussen Bevestigd en Afgesloten."
          },
          "uses": {
            "title": "13. Aanbevolen gebruik",
            "body": "Gebruik noodprofielen alleen voor situaties waarin een blijvend incident en een bewust responspad waardevol zijn.",
            "bullet1": "Heimelijke melding van gedwongen uitschakeling met een unieke dwang-PIN-code en vertrouwde, privé-ontvangers.",
            "bullet2": "Een bewuste paniekknop die een zichtbaar SOS-incident aanmaakt.",
            "bullet3": "Een medische of hulpknop met Alleen incident wanneer normale alarmactivering niet gepast is.",
            "bullet4": "Een noodingang die bewust sirenes en het normale alarm activeert via Alarm activeren.",
            "bullet5": "Een beheerd wandpaneel met expliciete bediening voor bevestigen en afsluiten voor bevoegde hulpverleners."
          },
          "unsafeUses": {
            "title": "14. Onveilig gebruik om te vermijden",
            "body": "Noodgedrag moet niet worden gekoppeld aan routinematige, lawaaierige of dubbelzinnige bediening.",
            "bullet1": "Gebruik buiten gecontroleerd testen geen gemakkelijk te raden standaard PIN-code.",
            "bullet2": "Stuur heimelijke dwangmeldingen niet naar onvertrouwde of gedeelde apparaten of apparaten die prominent zichtbaar zijn.",
            "bullet3": "Gebruik gewone bewegingssensoren niet als paniekingang zonder sterke filtering en een duidelijke reden.",
            "bullet4": "Laat niet toe dat één onbedoelde tik een noodgeval aanmaakt; gebruik bewust ingedrukt houden of beveiligde hardware.",
            "bullet5": "Ga er niet van uit dat bevestiging het gevaar oplost of dat acceptatie van een melding bewijst dat een persoon haar heeft gezien.",
            "bullet6": "Maak geen Home Assistant-automatiseringen die incidenten automatisch afsluiten zonder een geverifieerd veiligheidsproces."
          },
          "setup": {
            "title": "15. Volledige installatiehandleiding",
            "body": "Bouw de noodworkflow van de meldingsverzending naar binnen op en test elke laag terwijl iedereen die erbij betrokken is weet dat het een test is.",
            "bullet1": "Voeg vertrouwde Meldingsapparaten, groepen, taal en verzendgedrag toe en test ze.",
            "bullet2": "Schakel SOS / dwang in en kies afzonderlijke standaardgedragingen voor dwang en SOS.",
            "bullet3": "Wijzig elke nood-PIN-code die je wilt gebruiken; laat ongebruikte typen PIN-code uitgeschakeld.",
            "bullet4": "Kies de stopbeleidsregels voor herhalen en escalatie en controleer hun bestemmingen.",
            "bullet5": "Stel het beleid voor incidentbeheer en afsluiten door beheerders bewust in.",
            "bullet6": "Voeg speciale noodbronnen toe en bepaal Alleen voor noodgevallen versus Ook alarmsensor.",
            "bullet7": "Stel indien nodig de zichtbaarheid van de Slimme alarmkaart, de bediening, het ingedrukt houden en verborgen gebaren in.",
            "bullet8": "Stel ESPHome- of hardware-intenties in en valideer ze zonder geheimen in te sluiten.",
            "bullet9": "Stuur verzendtests en maak, bevestig en sluit daarna één gemarkeerd testincident af.",
            "bullet10": "Bekijk de Meldingsgeschiedenis, de Alarmgeschiedenis en het Auditlogboek van de configuratie voordat je de workflow gereed verklaart.",
            "warning": "Informeer elke ontvanger vóór tests. Luide paniek en Alarm activeren kunnen echte reacties in het huishouden activeren."
          },
          "testing": {
            "title": "16. Handleiding voor veilig testen",
            "body": "Begin met meldingen en Alleen incident voordat je zichtbare paniek of een normale alarmactivering test.",
            "bullet1": "Controleer of het alarm Uitgeschakeld is en of een betrouwbaar toegangsmiddel van een beheerder beschikbaar is.",
            "bullet2": "Gebruik de verzendtest van het paneel en controleer elk bedoeld apparaat in de Meldingsgeschiedenis.",
            "bullet3": "Maak een test met Alleen incident aan, controleer dat het Actief is, bevestig het, controleer dat het Bevestigd is en sluit het daarna af.",
            "bullet4": "Test herhalen tot bevestigd en herhalen tot afgesloten met een kort, veilig interval en herstel daarna het bedoelde interval.",
            "bullet5": "Test steeds één hardware- of kaartbron en controleer het profiel, het gedrag, het bronlabel en de zichtbaarheid van het incident.",
            "bullet6": "Test pas daarna Stille dwang, Luide paniek of Alarm activeren, met gecontroleerde sirenes en reacties.",
            "warning": "Voer nooit een onaangekondigde dwang- of paniektest uit. Noodontvangers kunnen reageren alsof het incident echt is."
          },
          "edgeCases": {
            "title": "17. Randgevallen",
            "body": "De noodafhandeling blijft voorzichtig wanneer configuratie, identiteit, status of verzending onvolledig is.",
            "bullet1": "Bevestigen kan herinneringen stoppen, maar laat het incident onopgelost.",
            "bullet2": "Escalatie kan na bevestiging doorgaan, tenzij de optie om bij bevestiging te stoppen is ingeschakeld.",
            "bullet3": "Het mislukken van een meldingsservice wist of sluit het incident niet af.",
            "bullet4": "Alarm activeren kan zowel noodmeldingen als normale meldingen van Alarm geactiveerd genereren.",
            "bullet5": "Discrete dwangincidenten worden door de kaart verborgen tenzij dat expliciet is ingeschakeld, maar blijven actief in de backend.",
            "bullet6": "Een uitgeschakelde PIN-code voor incidentbeheer kan via het normale codepaneel niet bevestigen of afsluiten.",
            "bullet7": "Toegang voor incidentbeheer tijdens de normale vergrendeling wordt geweigerd, tenzij die apart is ingeschakeld.",
            "bullet8": "Het wissen van recente UI-items verwijdert geen audit- of alarmgeschiedenisbewijs.",
            "bullet9": "Dubbele of herhaalde activering werkt de actieve noodcontext bij in plaats van niet-gerelateerde acties te autoriseren.",
            "bullet10": "De Configuratievergrendeling beschermt wijzigingen van instellingen, maar vervangt de autorisatie voor noodgevallen tijdens de uitvoering niet."
          },
          "troubleshooting": {
            "title": "18. Probleemoplossing",
            "body": "Volg de workflow in volgorde: globale inschakeling, bron of PIN-code, geselecteerd gedrag, actief incident, bepaling van bestemmingen, verzending per apparaat en autorisatie voor incidentbeheer.",
            "bullet1": "Geen incident: controleer of SOS / dwang, de PIN-code of bron en het bijbehorende profiel zijn ingeschakeld.",
            "bullet2": "Incident maar geen telefoonbericht: controleer de ingestelde bestemmingen, Meldingsapparaten en de Meldingsgeschiedenis.",
            "bullet3": "Dwang niet zichtbaar op de kaart: discrete incidenten zijn standaard verborgen; controleer de weergave-instelling van de kaart op een veilige manier.",
            "bullet4": "Bevestigen of Afsluiten ontbreekt: controleer de zichtbaarheid op de kaart en het backendbeleid can_acknowledge en can_clear.",
            "bullet5": "Beheerders-PIN-code gevraagd: afsluiten is standaard beveiligd voor beheerders.",
            "bullet6": "Herhaling gaat door na bevestiging: herhalen kan zijn ingesteld tot afsluiten, of stoppen bij bevestiging staat mogelijk uit.",
            "bullet7": "Escalatiegebeurtenis ontbreekt: controleer of escalatie is ingeschakeld, de vertraging is verstreken, het incident onopgelost bleef en het uitzenden van gebeurtenissen is ingeschakeld.",
            "bullet8": "Hardwaredruk geweigerd: controleer het resultaat van het beheerde paneel en de backendlogboeken; vertrouw niet op een lokale led alleen."
          },
          "security": {
            "title": "19. Grenzen van beveiliging en privacy",
            "body": "RUBISE houdt noodautorisatie en incidentstatus in de backend. Deze handleiding en haar live samenvatting zijn alleen-lezen en tonen nooit ingestelde PIN-codes, ruwe tags, aliassen van toegangsmiddelen, actietokens of meldingsgegevens.",
            "bullet1": "PIN-codes worden gecontroleerd via beveiligde backendpaden en worden niet naar het paneel teruggestuurd.",
            "bullet2": "Meldingen en gebeurtenissen bevatten gesaneerde context, geen ruwe toegangsgegevens.",
            "bullet3": "Incident- en auditrecords identificeren veilige acteurs en bronnen, voor zover beschikbaar, zonder geheimen bloot te geven.",
            "bullet4": "Alleen bevoegde configuratiegebruikers mogen toegang hebben tot noodinstellingen, live incidentdetails en verzendbestemmingen.",
            "bullet5": "Controleer back-ups, diagnostiek en uitvoer van MQTT, ESPHome en automatiseringen voordat je ze buiten het huishouden deelt.",
            "warning": "SOS / dwang is een lokaal veiligheidshulpmiddel, geen bewaakte alarmdienst. Controleer hoe je op jouw locatie echte hulp bereikt."
          }
        }
      },
      "recipes": {
        "related": {
          "modes": "Modi openen",
          "sensors": "Sensoren openen",
          "alarmHistory": "Alarmgeschiedenis openen",
          "alarmReactions": "Alarmreacties openen",
          "actionSchedules": "Actieschema's openen",
          "smartArm": "Triggers voor slim inschakelen openen",
          "vacationSchedules": "Vakantieschema's openen",
          "notificationHistory": "Meldingsgeschiedenis openen",
          "phoneDeparture": "Instelling Vertrek van de telefoon openen",
          "alarmScheduler": "Alarmplanner openen",
          "tags": "Tags openen"
        },
        "title": "Help bij Recepten",
        "snapshot": {
          "current": "Huidige weergave",
          "reactions": "Ingeschakelde reacties",
          "alarmSchedules": "Ingeschakelde alarmschema's",
          "smartArm": "Ingeschakelde regels voor slim inschakelen",
          "actionSchedules": "Ingeschakelde actieschema's",
          "vacationSchedules": "Ingeschakelde vakantieschema's"
        },
        "snapshotTabs": {
          "action_schedules": "Actieschema's",
          "vacation_schedules": "Vakantieschema's",
          "alarm_scheduler": "Alarmplanner",
          "reactions": "Alarmreacties",
          "smart_arm": "Triggers voor slim inschakelen",
          "tags": "Tags"
        },
        "sections": {
          "overview": {
            "title": "1. Wat Recepten doen",
            "bullet3": "Alarmreacties voeren acties uit wanneer geselecteerde levenscyclusstatussen van het alarm optreden.",
            "bullet1": "De Alarmplanner vraagt op een ingestelde tijd om een inschakel- of optionele uitschakelactie.",
            "bullet4": "Actie- en Vakantieschema's voeren geregistreerde Home Assistant-acties of veilige compatibiliteitsgebeurtenissen uit.",
            "bullet2": "Triggers voor slim inschakelen vragen om in te schakelen nadat een sensor- of aanwezigheidsregel de waarborgen heeft doorstaan.",
            "body": "Recepten bieden gangbare, op alarm gerichte orkestratie zonder dat voor elke routine een aparte Home Assistant-automatisering nodig is."
          },
          "actionSchedules": {
            "title": "9. Actieschema's",
            "bullet2": "Eindacties over de nacht worden de volgende dag uitgevoerd.",
            "warning": "Testen voert de ingestelde acties uit op echte Home Assistant-doelen.",
            "bullet3": "Alleen ingestelde eindacties worden uitgevoerd; RUBISE leidt niet af hoe elke serviceaanroep moet worden teruggedraaid.",
            "bullet1": "Naam, ingeschakelde status, weekdagen, start- en eindtijd en een optionele beperking tot alarmmodi bepalen de geschiktheid.",
            "body": "Actieschema's voeren op een vast tijdstip een lijst met startacties uit en kunnen aan het einde van een tijdbereik eindacties uitvoeren."
          },
          "troubleshooting": {
            "title": "17. Probleemoplossing",
            "bullet5": "Dubbele actie: zoek naar overlappende Recepten en Home Assistant-automatiseringen.",
            "bullet1": "Geen volgende uitvoering: controleer de ingeschakelde status, weekdagen, tijd en schedulerstatus.",
            "bullet4": "Verkeerde lokale tijd: controleer de tijdzone van Home Assistant en de instelling voor de klokweergave van het paneel.",
            "bullet3": "Actie mislukt: controleer of het doel nog bestaat en of de service- of gebeurtenisgegevens geldig zijn.",
            "bullet2": "Inschakelen geblokkeerd: controleer de huidige alarmstatus, de beschikbaarheid van de modus, het PIN-codebeleid, sensoren en voorwaarden.",
            "body": "Als een recept niet wordt uitgevoerd, volg dan in deze volgorde de opgeslagen inschakeling, het schema of de trigger, de waarborgen tijdens de uitvoering, het bepalen van het doel en het laatste resultaat."
          },
          "scheduleConcepts": {
            "title": "4. Schemaconcepten",
            "bullet3": "Modusbeperkingen worden gecontroleerd op het moment van uitvoering.",
            "bullet1": "Zowel de instelling Ingeschakeld als de weekdagen moeten een uitvoering toestaan.",
            "warning": "Controleer de tijdzone van Home Assistant voordat je op onbewaakte schema's vertrouwt.",
            "bullet4": "Gemiste uitvoeringen tijdens een herstart of storing worden niet automatisch opnieuw afgespeeld.",
            "bullet2": "Een bereik over de nacht begint op de geselecteerde dag en eindigt de volgende ochtend.",
            "body": "Schema's gebruiken de lokale tijd van Home Assistant. Opgeslagen tijden blijven in 24-uursnotatie, ook wanneer het paneel een 12-uursklok toont."
          },
          "vacationSchedules": {
            "title": "10. Vakantieschema's",
            "bullet3": "Start- en eindacties blijven expliciet, ook bij vensters over de nacht.",
            "warning": "Schakel Handmatig aan uit of wis het wanneer een tijdelijke overschrijving niet meer nodig is.",
            "bullet2": "Alleen de modus Vakantie kan vereist zijn wanneer de routine niet in andere alarmmodi mag draaien.",
            "bullet1": "Handmatig aan is een bewuste overschrijving en staat los van het berekende schemavenster.",
            "body": "Vakantieschema's bieden datumachtige, terugkerende vensters voor routines die alleen op geselecteerde dagen en tijden mogen worden uitgevoerd."
          },
          "examples": {
            "title": "13. Praktische voorbeelden",
            "bullet1": "Afwezig inschakelen op elke werkdagavond met een item van de Alarmplanner.",
            "bullet2": "Vraag Afwezig inschakelen nadat een stabiele sensor bij de laatste uitgang sluit, met slim inschakelen.",
            "bullet4": "Voer op vaste tijden rond zonsondergang een verlichtingsscène uit met een Actieschema.",
            "bullet3": "Zet geselecteerde lampen aan wanneer het alarm Geactiveerd wordt, met een Alarmreactie.",
            "bullet5": "Gebruik een Vakantieschema voor routines die bewoning nabootsen zolang de modus Vakantie actief is.",
            "body": "Begin met één beperkte routine, controleer die en voeg pas daarna meer voorwaarden of ontvangers toe."
          },
          "statusResults": {
            "title": "12. Statussen en resultaten",
            "bullet1": "Uitgeschakeld betekent dat de opgeslagen regel beschikbaar blijft maar niet kan worden uitgevoerd.",
            "bullet2": "Geblokkeerd of overgeslagen verklaart waarom geen gevraagde actie is toegepast.",
            "bullet4": "Gebruik de Alarm- en Meldingsgeschiedenis voor bijbehorend bewijs van levenscyclus en verzending.",
            "bullet3": "Een geslaagd actieresultaat betekent dat de ingestelde pijplijn het verzoek heeft geaccepteerd; controleer de Home Assistant-status van het doel voor de uiteindelijke toestand.",
            "body": "Receptrijen tonen opgeslagen inschakeling en runtimegegevens zoals volgende uitvoering, laatste uitvoering, laatste resultaat, lopende vertraging, gereed, geblokkeerd, overgeslagen of uitgeschakeld."
          },
          "safeTesting": {
            "title": "16. Werkwijze voor veilig testen",
            "bullet2": "Gebruik waar mogelijk proefruns en lees elke blokkade.",
            "bullet1": "Houd het recept uitgeschakeld terwijl je velden en doelen controleert.",
            "bullet4": "Controleer de timing over de nacht, de tijdzone, de modusbeperkingen en het gedrag bij herstart.",
            "bullet5": "Schakel het uiteindelijke recept pas in wanneer het resultaat en de geschiedenis begrijpelijk zijn.",
            "bullet3": "Kies voor tests met echte acties een onschuldig doel en let op de Home Assistant-status en logboeken.",
            "body": "Test nieuwe routines in een gecontroleerd tijdvenster met één waarneembaar doel voordat je onbewaakte uitvoering inschakelt."
          },
          "actions": {
            "title": "3. Actietypen en veiligheid",
            "bullet1": "Geef de voorkeur aan geregistreerde doelen, omdat RUBISE ze kan valideren en duidelijk kan beschrijven.",
            "bullet2": "Handmatige entiteits-ID's zijn voor doelen die niet in de lijst staan en moeten exact overeenkomen met Home Assistant.",
            "warning": "Een handmatige actietest kan een echt apparaat schakelen, een script uitvoeren of een echte gebeurtenis uitzenden.",
            "bullet3": "Aangepaste gebeurtenisgegevens moeten geldige JSON zijn en mogen geen PIN-codes, tokens of toegangsgegevens bevatten.",
            "body": "Receptacties kunnen een geregistreerd Home Assistant-doel bedienen, een ondersteunde service aanroepen, een scène of script activeren of een aangepaste gebeurtenis uitzenden."
          },
          "phoneDeparture": {
            "title": "7. Inschakelen bij vertrek van de telefoon",
            "bullet3": "De live kaart is alleen diagnostisch en bepaalt nooit of het alarm mag inschakelen.",
            "bullet2": "Meldingsroutering, actualiteit, gereedheid van de zone Thuis en voorwaarden om niet in te schakelen moeten doorstaan worden.",
            "warning": "Het vernieuwen van de Companion-locatie is naar beste vermogen. Verouderde of niet-beschikbare aanwezigheidsgegevens blokkeren op een veilige manier.",
            "body": "Profielen voor Vertrek van de telefoon gebruiken de status van een Home Assistant-persoon of apparaattracker als gezaghebbende bron voor overgangen tussen Thuis en Weg.",
            "bullet1": "Profielen kunnen monitoren, een melding voor Snel inschakelen sturen of na een respijtperiode om automatisch inschakelen vragen.",
            "bullet4": "Vertrek van de telefoon schakelt nooit uit en kan een alarm dat al is ingeschakeld, in afwachting is, inschakelt, geactiveerd, onbekend of niet beschikbaar is niet wijzigen."
          },
          "haAutomations": {
            "title": "2. Recepten en Home Assistant-automatiseringen",
            "bullet1": "Gebruik Recepten wanneer de zichtbare velden de hele routine beschrijven.",
            "warning": "Voer dezelfde routine niet in beide systemen uit, tenzij dubbele uitvoering bedoeld is.",
            "body": "Recepten zijn onderhouden snelkoppelingen voor gangbare alarmroutines. Ze vervangen Home Assistant-automatiseringen niet.",
            "bullet2": "Gebruik Home Assistant-automatiseringen voor complexe vertakkingen, templates, numerieke drempels, nieuwe pogingen, lange actieketens of integraties die hier niet zijn vertegenwoordigd."
          },
          "tests": {
            "title": "11. Gedrag bij testen en handmatig uitvoeren",
            "body": "Testen betekent niet in elk onderdeel van Recepten hetzelfde.",
            "bullet2": "Het testen van de Alarmplanner volgt de normale alarmpijplijn en kan de alarmstatus wijzigen.",
            "bullet3": "Tests van Alarmreacties, Actieschema's en Vakantieschema's voeren echte ingestelde acties uit.",
            "bullet1": "Het testen van een regel voor slim inschakelen en gereedheid of simulatie van Vertrek van de telefoon zijn proefruns en schakelen niet in.",
            "warning": "Bepaal vóór het testen elk doel en zorg dat sirenes, sloten, deuren, verlichting en huisgenoten voorbereid zijn."
          },
          "limits": {
            "title": "18. Beperkingen en geavanceerde richtlijnen",
            "bullet2": "Ze spelen gemiste schema's na downtime niet opnieuw af.",
            "bullet4": "Verplaats geavanceerde logica naar Home Assistant-automatiseringen en houd voor elke routine één duidelijke eigenaar.",
            "body": "Recepten verkiezen zichtbare, voorspelbare routines boven een algemene automatiseringstaal.",
            "bullet1": "Ze bieden geen willekeurige templates, lussen, vertakkingsgrafieken of gegarandeerde nieuwe pogingen.",
            "bullet3": "Ze leiden geen eigendom af, draaien geen acties terug en omzeilen de alarmautorisatie en veiligheidscontroles niet."
          },
          "connections": {
            "title": "14. Verbindingen met de rest van RUBISE",
            "bullet1": "Modusnamen en beschikbaarheid komen uit Modi.",
            "bullet2": "Bronnen voor slim inschakelen komen uit beheerde Sensoren en hun huidige status.",
            "bullet3": "Uitkomsten en meldingen van Vertrek van de telefoon gebruiken ingestelde meldingsapparaten en groepen.",
            "bullet4": "De Alarmgeschiedenis verklaart statusovergangen; de Meldingsgeschiedenis verklaart verzendpogingen en ontvangstbevestigingen.",
            "body": "Recepten hergebruiken bestaande Modi, Sensoren, Gebruikers, Meldingen, actiedoelen, geschiedenis en de canonieke alarmpijplijn."
          },
          "smartArm": {
            "title": "6. Triggers voor slim inschakelen",
            "bullet2": "Slim inschakelen kan alleen inschakelen en schakelt nooit uit.",
            "bullet1": "Sjablonen zijn uitgangspunten; controleer elk gegenereerd veld.",
            "bullet3": "Een lopende vertraging wordt geannuleerd wanneer de regel niet meer aan de voorwaarden voldoet.",
            "warning": "Gebruik stabiele, bewuste bronnen, geen sensoren die vaak flapperen of per ongeluk activeren.",
            "bullet4": "De testevaluator is een proefrun en meldt of de regel om inschakelen zou vragen.",
            "body": "Slim inschakelen volgt een ingestelde beheerde sensor en kan om één inschakelmodus vragen nadat de trigger, vertraging, het schema, PIN-codebeleid, de voorwaarden en wachttijd zijn doorstaan."
          },
          "edgeCases": {
            "bullet3": "Herstarts spelen gemiste tijdcallbacks niet opnieuw af.",
            "bullet1": "Verwijderde of niet-beschikbare entiteiten blokkeren hun actie of laten die mislukken in plaats van te raden.",
            "bullet2": "Overlappende schema's kunnen allebei worden uitgevoerd, tenzij hun modusbeperkingen of tijden dat voorkomen.",
            "bullet5": "Dubbele callbacks worden waar mogelijk beschermd, maar onafhankelijke recepten blijven onafhankelijk.",
            "body": "Controles tijdens de uitvoering zijn bewust voorzichtig wanneer de configuratie of Home Assistant-status onverwacht verandert.",
            "bullet4": "De globale inschakelbewaking weigert elk inschakelverzoek, tenzij de huidige alarmstatus Uitgeschakeld is.",
            "title": "15. Randgevallen"
          },
          "alarmReactions": {
            "bullet2": "Acties worden op volgorde uitgevoerd via de gedeelde actieuitvoerder.",
            "bullet1": "Het label verklaart de routine; geselecteerde statuschips bepalen wanneer ze wordt uitgevoerd.",
            "warning": "Voorkom lussen wanneer een reactieactie een andere geselecteerde levenscyclusgebeurtenis kan veroorzaken.",
            "bullet3": "Een reactie wijzigt de alarmstatus niet rechtstreeks, tenzij haar ingestelde actie expliciet een alarmservice aanroept.",
            "body": "Alarmreacties voeren hun actielijst uit wanneer het alarm een van de geselecteerde levenscyclusstatussen ingaat, waaronder ingeschakeld, uitgeschakeld, geactiveerd, in afwachting of ingestelde SOS-statussen.",
            "title": "8. Alarmreacties"
          },
          "alarmScheduler": {
            "warning": "Het testen van een item van de Alarmplanner kan het echte alarm in- of uitschakelen.",
            "bullet2": "Gepland uitschakelen is bewust opt-in, omdat het de beveiliging verlaagt.",
            "bullet3": "De normale beschikbaarheid van modi, sensorcontroles, autorisatie en bewakingen van de huidige status blijven gelden.",
            "bullet1": "Naam, ingeschakelde status, actie, tijd, weekdagen, PIN-codebeleid, wachttijd en optionele succesacties bepalen elk item.",
            "body": "De Alarmplanner stuurt een verzoek Thuis inschakelen, Afwezig inschakelen, Nacht inschakelen, Vakantie inschakelen, Aangepaste bypass inschakelen of een expliciet toegestaan Uitschakelen via de normale alarmpijplijn.",
            "title": "5. Alarmplanner"
          },
          "tags": {
            "title": "19. Tags",
            "body": "Een tag is een sticker of afgedrukte code die inschakelt, uitschakelt of acties uitvoert als iemand hem scant met een telefoon of een alarmpaneel.",
            "bullet1": "Een tag bewijst nooit wie hem scant. Voor in- en uitschakelen blijft een PIN-code, een persoonlijke tag of iemands eigen telefoon nodig.",
            "bullet2": "Kies per tag of op een alarmpaneel iedereen de acties mag uitvoeren of dat het paneel eerst vraagt wie het is.",
            "bullet3": "Als het alarm het verzoek weigert, worden de andere acties van de tag ook niet uitgevoerd.",
            "bullet4": "Vervang een verloren tag hier. De oude sticker of het oude label werkt niet meer zodra je opslaat.",
            "warning": "Wie een afgedrukte code ziet, kan hem kopiëren. Laat het paneel bij sloten, garagedeuren en poorten vragen wie het is."
          }
        },
        "intro": "Begrijp de op alarm gerichte schema's en acties van RUBISE, kies het juiste hulpmiddel en test wijzigingen zonder verrassingen.",
        "safetyNote": "Sommige tests van Recepten voeren echte acties uit en tests van de Alarmplanner kunnen de alarmstatus wijzigen. Lees het gedeelte over testen voordat je Testen gebruikt.",
        "openAria": "Help bij Recepten openen"
      },
      "devices": {
        "related": {
          "mqtt": "MQTT Manager openen",
          "rfBridge": "RF Bridge openen",
          "esphome": "ESPHome Manager openen",
          "sensors": "Sensoren openen",
          "recipes": "Recepten openen",
          "sensorAlerts": "Sensormeldingen openen",
          "notifications": "Meldingen openen",
          "notificationDevices": "Meldingsapparaten openen",
          "alarmSensors": "Alarmsensoren openen",
          "alarmActions": "Alarmacties openen",
          "eventSources": "Gebeurtenisbronnen openen"
        },
        "title": "Help bij apparaten",
        "snapshotTabs": {
          "inputs": "Alarmsensoren",
          "events": "Gebeurtenisbronnen",
          "mobile": "Meldingsapparaten",
          "outputs": "Alarmacties"
        },
        "sections": {
          "alarmSensors": {
            "title": "4. Alarmsensoren",
            "bullet1": "Nieuwe sensor aanmaken geeft de entiteit een nieuw beheerd sensor-ID en een weergavenaam.",
            "bullet3": "Kies het sensortype op basis van het fysieke gedrag, niet alleen op basis van de entiteitsnaam.",
            "bullet5": "Controleer na het verbinden in Sensoren de ingeschakelde status, de bindingen en het bronseigendom.",
            "bullet4": "Gebruik Alleen melden wanneer activiteit Sensormeldingen moet ondersteunen zonder het ingeschakelde alarm te activeren.",
            "example": "Maak voor binary_sensor.front_door een Deur-sensor aan, wijs die toe aan Ingang en test de overgangen van gesloten naar open terwijl het alarm is uitgeschakeld.",
            "bullet2": "Koppelen aan bestaande sensor koppelt de entiteit aan een beheerd record dat al dezelfde fysieke bron vertegenwoordigt.",
            "warning": "Verbind hetzelfde fysieke contact niet via meerdere actieve bronnen, tenzij dubbele gebeurtenissen bewust worden afgehandeld.",
            "body": "Als je een externe binary_sensor verbindt, maakt dat een beheerde RUBISE-sensor aan of koppelt het aan een bestaande, met een ha_entity_state-binding. De binding zet statuswijzigingen van Home Assistant om in genormaliseerde activiteit voor zones, modi, geschiedenis en Sensormeldingen."
          },
          "eventSources": {
            "title": "6. Gebeurtenisbronnen",
            "example": "Koppel event.doorbell aan een beheerde Deurbel-sensor en accepteer alleen het gebeurtenistype press.",
            "bullet1": "Koppel elke bron aan een bestaande beheerde sensor of maak een duidelijk benoemde doelsensor aan.",
            "bullet4": "Inactieve koppelingen kunnen een aparte genormaliseerde inactieve gebeurtenis aanmaken wanneer de bron er een levert.",
            "bullet3": "Bij busgebeurtenissen is het gekoppelde sensor-ID vereist; ontbrekende of onbekende doelen worden veilig genegeerd.",
            "bullet2": "Selecteer bij gebeurtenisentiteiten de geaccepteerde gebeurtenistypen wanneer alleen bepaalde indrukken of gebaren mogen meetellen.",
            "warning": "De opbouw van gebeurtenispayloads hoort bij de bronintegratie en kan veranderen. Test na het bijwerken van die integratie.",
            "body2": "Een handmatige externe gebeurtenisbron luistert naar één exacte Home Assistant-busgebeurtenisnaam en koppelt geselecteerde payloadvelden aan sensor-ID, naam, type, status en tijdstempel.",
            "body": "Een Home Assistant-gebeurtenisentiteit vertegenwoordigt een eenmalige gebeurtenis, zoals een druk op een knop of een deurbelsignaal. RUBISE detecteert de wijziging van de tijdstempel en kan optioneel het attribuut event_type filteren voordat genormaliseerde sensoractiviteit wordt aangemaakt."
          },
          "troubleshooting": {
            "title": "15. Probleemoplossing",
            "bullet7": "Verouderde weergave: controleer de synchronisatiestatus en los zichtbare niet-opgeslagen wijzigingen of conflicten op.",
            "bullet3": "Ingang inactief: controleer of de entiteit van status verandert en of de beheerde sensor en binding zijn ingeschakeld.",
            "bullet2": "Verkeerde brongroep: controleer de herkomst en binding van de beheerde sensor in Sensoren of in het bronbeheer.",
            "bullet5": "Gebeurtenis genegeerd: controleer de exacte gebeurtenisnaam, het filter op gebeurtenistype, de koppeling met het sensor-ID en de payloadvelden.",
            "bullet4": "Actie niet beschikbaar: controleer het capaciteitenregister, de functievlaggen, de beschikbaarheid van de entiteit en de exacte service.",
            "body": "Volg de keten van de integratie die eigenaar is naar de Home Assistant-status, RUBISE-detectie, opgeslagen binding, beleid en uiteindelijke actie.",
            "bullet1": "Entiteit ontbreekt: vernieuw, controleer of ze in Home Assistant bestaat en controleer of haar domein door de betreffende detectieweergave wordt ondersteund.",
            "bullet6": "Melding ontbreekt: test het uiteindelijke apparaat in Meldingen en controleer in de Meldingsgeschiedenis op Geaccepteerd, Mislukt of Overgeslagen."
          },
          "overview": {
            "title": "1. Wat Apparaten doet",
            "bullet2": "Alarmacties registreren bedienbare Home Assistant-entiteiten voor Recepten.",
            "bullet1": "Alarmsensoren verbinden activiteitsingangen met de beheerde sensorpijplijn.",
            "bullet3": "Gebeurtenisbronnen zetten eenmalige Home Assistant-gebeurtenissen om in beheerde sensoractiviteit.",
            "bullet4": "Meldingsapparaten registreren mobiele notify-services, handmatige notify-services of aangepaste Home Assistant-gebeurtenisbestemmingen.",
            "example": "Een deurcontact kan hier worden gedetecteerd, als alarmsensor worden verbonden, aan een zone worden toegewezen en daarna worden beoordeeld door de ingeschakelde inschakelmodi.",
            "body": "Apparaten detecteert compatibele entiteiten die al in Home Assistant aanwezig zijn en helpt ze met RUBISE te verbinden. Het vervangt de integratie die eigenaar is van het fysieke apparaat niet.",
            "body2": "Beheer na de installatie de alarmsensorrecords in Sensoren, acties in Recepten, meldingsroutering in Meldingen en bronspecifieke hardware in MQTT Manager, RF Bridge of ESPHome Manager."
          },
          "notificationDevices": {
            "title": "7. Meldingsapparaten",
            "bullet3": "Notify-entiteitsbestemmingen roepen een gedetecteerde notify.*-entiteit aan via het ondersteunde notify-actiepad. Ze zijn nuttig voor integraties die entiteiten beschikbaar stellen in plaats van losse services.",
            "bullet5": "Gebeurtenisuitvoer activeert een ingestelde Home Assistant-gebeurtenis met een begrensde, geversioneerde envelop voor automatiseringen en externe bruggen; het zijn geen pushapparaten.",
            "warning": "Dat Home Assistant een notify-serviceaanroep accepteert, bewijst niet dat een telefoon het bericht heeft getoond of dat iemand het heeft gelezen. Ook bij andere bestemmingstypen bevestigt acceptatie alleen dat Home Assistant het service-, actie- of gebeurtenisverzoek heeft geaccepteerd.",
            "bullet1": "Bestemmingen voor de mobiele app gebruiken notify.mobile_app_*-services en kunnen acties, platformspecifiek verzendgedrag en Companion-ontvangstgebeurtenissen ondersteunen.",
            "bullet4": "Bestemmingen met een oude notify-service behouden de compatibiliteit met geïnstalleerde notify-services die niet als notify-entiteit kunnen worden weergegeven.",
            "bullet2": "HTML5-browserpushbestemmingen gebruiken de Home Assistant HTML5 notify-service. De status van browser en toestemmingen beïnvloedt de verzending; ontvangstbevestigingen die alleen Companion kent en mobiele acties zijn niet beschikbaar.",
            "example": "Detecteer hier een Companion-telefoon, een HTML5-browserbestemming of een notify-entiteit; stel de bestemming in en test hem, en open Meldingen alleen wanneer je groepen, gebeurtenisroutes, sjablonen of Geschiedenis nodig hebt.",
            "body": "Meldingsapparaten registreert verzendbestemmingen met één gedeeld RUBISE-model. Ondersteunde bestemmingen zijn onder meer Companion App-services voor de mobiele app, HTML5-browserpush, notify-entiteiten, oudere notify-services en Home Assistant-gebeurtenisuitvoer. Registratie voegt een bestemming niet automatisch toe aan elke meldingsregel.",
            "bullet8": "Gebruik de testprocedure van de bestemming en controleer het transport, het effectieve beleid en het ontvangstresultaat voordat je vertrouwt op de routering van alarm, SOS of Sensormeldingen.",
            "bullet7": "Stel elke bestemming hier in: activering, taal, standaard- en ernstgedrag, volume-overschrijving, ontvangstbevestigingen, escalatie en platformdiagnose gebruiken allemaal de canonieke Meldingen-configuratie.",
            "bullet6": "Automatische detectie legt Home Assistant-eigendomsmetadata vast en voorkomt dat bestemmingen stilzwijgend worden samengevoegd alleen omdat hun namen op elkaar lijken.",
            "body2": "Elke bestemming geeft haar mogelijkheden op. RUBISE houdt routering, taal, sjablonen, groepen en Geschiedenis consistent en schakelt alleen functies in die het gekozen transport veilig kan ondersteunen.",
            "bullet12": "Groepen, gebeurtenisroutering, sjablonen, eigendom van escalatiebeleid en verzendgeschiedenis blijven in Meldingen. Deze pagina bewerkt het bestemmingsrecord zonder die gegevensopslag te dupliceren.",
            "bullet10": "HTML5-browserbestemmingen bevatten aanwijzingen voor herstel, hercontrole, het opnieuw laden van de integratie, testen en expliciete vervanging. Acceptatie door de service is geen bewijs dat de browser de melding heeft getoond.",
            "bullet9": "Wijs voor een persoonlijk Companion-apparaat één RUBISE-gebruiker toe en controleer veilige goedkeuring, PIN-code als terugvaloptie, het standaardbeleid voor beveiligde acties, instellingen per actie en gereedheid. Gedeelde apparaten of apparaten alleen voor meldingen kunnen zich niet als gebruiker voordoen.",
            "bullet11": "Verwijderen uit RUBISE is omkeerbaar en onderdrukt nieuwe detectie. Herstellen zet de bestemming uitgeschakeld terug; schakel hem bewust in nadat je de herstelde routes hebt gecontroleerd. Definitief verwijderen behoudt de door RUBISE beschreven onderdrukkingsregels voor de levenscyclus."
          },
          "examples": {
            "title": "12. Veelvoorkomende installatievoorbeelden",
            "bullet4": "Alarmverlichting: registreer een lamp en voeg in Recepten een reactie voor Geactiveerd toe.",
            "bullet1": "Deurcontact: verbind binary_sensor.entry_door, kies Deur, wijs Ingang toe en stel een ingangsvertraging in.",
            "bullet5": "Deurbelgebeurtenis: koppel een gebeurtenisentiteit aan een beheerde bron en gebruik een werkwijze die alleen meldt.",
            "body": "Begin met één ingang en één onschuldige uitgang, controleer het volledige pad en voeg daarna meer apparaten toe.",
            "bullet2": "Beweging: verbind een binaire bewegingssensor, wijs Binnen toe en schakel die zone alleen in geschikte modi in.",
            "example": "Test de bron in Home Assistant, verbind hem in Apparaten, controleer hem in Sensoren, wijs het beleid toe en voer ten slotte een gecontroleerde test van begin tot eind uit.",
            "bullet3": "Lekwaarschuwing: verbind een binaire vochtsensor en gebruik Sensormeldingen of het gedrag Alleen melden wanneer die het inbraakalarm nooit mag activeren."
          },
          "discovery": {
            "title": "2. Detectie en eigendom",
            "bullet1": "Sensoren van MQTT worden beheerd in MQTT Manager.",
            "bullet2": "Geïntegreerde of externe RF Bridge-sensoren worden beheerd in RF Bridge.",
            "bullet3": "Home Assistant-entiteitsbindingen en aangepaste beheerde records worden beheerd in Sensoren.",
            "bullet4": "Door RUBISE aangemaakte spiegels worden apart gegroepeerd, zodat ze niet een tweede keer worden verbonden.",
            "bullet5": "Detectie neemt het eigendom niet over van de Home Assistant-integratie die een entiteit heeft aangemaakt.",
            "warning": "Bind een RUBISE-spiegel niet terug aan RUBISE. Gebruik de bronbeheeractie naast de rij.",
            "example": "Een geïntegreerde RF Bridge-binaire sensor is in Apparaten alleen informatief, omdat de bijbehorende beheerde sensor al bestaat in RF Bridge en Sensoren.",
            "body": "Vernieuwen leest de actuele Home Assistant-statussen en registermetadata. RUBISE classificeert beheerde bronnen op basis van opgeslagen herkomst- en bindingsgegevens, voordat het metadata van entiteiten met lagere betrouwbaarheid gebruikt."
          },
          "safeTesting": {
            "title": "14. Checklist voor veilig testen",
            "bullet1": "Controleer eerst de status of gebeurtenis van de bronentiteit in Home Assistant.",
            "bullet4": "Stuur voor meldingen eerst naar één testapparaat voordat je groepen test.",
            "bullet2": "Verbind één apparaat en bevestig het beheerde record en het bronseigendom.",
            "bullet6": "Bekijk daarna de Alarmgeschiedenis, de Meldingsgeschiedenis en de brondiagnose.",
            "bullet3": "Kies voor acties een onschuldige doelstatus en vermijd ontgrendelen, sirenes of destructieve scripts.",
            "body": "Test terwijl het alarm is uitgeschakeld, mensen zijn geïnformeerd en een bekende uitschakelmethode beschikbaar is.",
            "warning": "Het Help-dialoogvenster van Apparaten is alleen-lezen, maar testknoppen elders kunnen echte serviceaanroepen uitvoeren.",
            "bullet5": "Schakel voor alarmingangen een gecontroleerde modus in, doorloop de bedoelde vertraging en schakel uit voordat je escaleert."
          },
          "compatibility": {
            "title": "3. Compatibele Home Assistant-entiteiten",
            "bullet2": "Gebeurtenisbronnen gebruiken event.*-entiteiten; externe gebeurtenisbronnen kunnen ook luisteren naar een benoemde Home Assistant-busgebeurtenis.",
            "bullet1": "De Home Assistant-apparaatklasse verandert de betekenis en weergave, maar bewijst niet dat een sensor veilig is voor alarmgebruik.",
            "bullet3": "Niet-beschikbare en onbekende entiteiten blijven zichtbaar voor diagnose, maar je moet er niet op vertrouwen totdat de integratie die er eigenaar van is in orde is.",
            "example": "Een numerieke temperatuursensor is niet rechtstreeks een alarmingang. Maak in Home Assistant een Threshold-helper of een binaire template-sensor aan en verbind daarna die binaire sensor.",
            "body2": "Automatische actiedetectie toont light-, switch-, button-, select-, number-, script-, scene- en siren-entiteiten. Het capaciteitenregister kan daarnaast lock-, cover-, fan-, input_boolean- en media_player-doelen modelleren wanneer die via ondersteunde of handmatige werkwijzen zijn geregistreerd.",
            "body": "Detectie van alarmingangen accepteert binary_sensor-entiteiten. De apparaatklassen deur, opening, beweging, raam, garagedeur, aanwezigheid, rook, vocht, trilling, gas, koolmonoxide, sabotage, slot, geluid, probleem, veiligheid en batterij worden herkend; andere binaire sensoren blijven beschikbaar voor bewuste handmatige controle."
          },
          "manualFallbacks": {
            "title": "8. Handmatige toevoegingen en terugvalopties",
            "bullet1": "Handmatige alarmsensor toevoegen accepteert een exact binary_sensor-entiteits-ID.",
            "bullet4": "Handmatige gebeurtenisbronnen vereisen een exacte gebeurtenisnaam en expliciete veldkoppelingen.",
            "bullet2": "Handmatige actiedoelen vereisen een exact entiteits- of servicepad en moeten voorzichtig worden getest.",
            "bullet3": "Bij handmatige notify-services laat je het voorvoegsel notify. weg wanneer het formulier de service-ID zo beschrijft.",
            "warning": "Plak nooit toegangstokens, wachtwoorden, PIN-codes, tagwaarden, webhookgeheimen of brokergegevens in namen of gebeurtenisgegevens.",
            "bullet5": "Een handmatige invoer blijft afhankelijk van de Home Assistant-integratie die er eigenaar van is en kan niet-beschikbaar worden als die entiteit of service een andere naam krijgt.",
            "example": "Als een ondersteunde notify-service is geïnstalleerd maar niet wordt gedetecteerd, voeg dan de exacte notify-service toe en stuur in Meldingen een testmelding met laag risico.",
            "body": "Handmatige toevoegingen zijn er voor entiteiten of services die veilige detectie niet kan classificeren. Ze vereisen exacte identificaties en omzeilen de normale validatie niet."
          },
          "statesTesting": {
            "title": "11. Statussen, beschikbaarheid en testen",
            "bullet2": "Controleer of gebeurtenisentiteiten worden bijgewerkt bij elke bedoelde druk of elk bedoeld gebaar.",
            "bullet4": "Controleer of meldingsservices zijn ingeschakeld en test elk uiteindelijk bepaald apparaat.",
            "bullet5": "Herhaal de tests na het hernoemen van entiteiten, het opnieuw laden van integraties, firmware-updates of registerwijzigingen.",
            "bullet1": "Controleer in de Home Assistant-ontwikkelaarstools of binaire sensoren wisselen tussen uit en aan voordat je ze verbindt.",
            "bullet3": "Controleer of actiedoelen de verwachte ondersteunde actie beschikbaar stellen en bekijk de waarschuwingen voordat je test.",
            "example": "Een deur die als niet beschikbaar wordt getoond, moet worden hersteld in de integratie die er eigenaar van is voordat je de alarmmodi test.",
            "body": "De status van een Home Assistant-entiteit is live operationele data. RUBISE maakt een niet-beschikbare entiteit niet betrouwbaar door haar te registreren."
          },
          "limits": {
            "title": "16. Beperkingen en geavanceerde Home Assistant-richtlijnen",
            "bullet1": "Alleen binary_sensor-entiteiten zijn in deze Apparaten-werkwijze rechtstreekse alarmingangen.",
            "bullet3": "Aangepaste gebeurtenissen en handmatige servicevervangers vereisen geavanceerde kennis van Home Assistant.",
            "bullet4": "Gebruik Home Assistant Threshold- of Template-helpers om niet-ondersteunde gegevens te normaliseren voordat ze bij RUBISE komen.",
            "bullet5": "Gebruik MQTT Manager, RF Bridge of ESPHome Manager voor bronspecifieke configuratie en diagnose.",
            "bullet2": "Detectie is domeingebaseerd en garandeert niet dat een fysiek apparaat geschikt is voor beveiligingsgebruik.",
            "bullet6": "RUBISE herstelt geen radiobereik, mobiele pushverzending, apparaatfirmware of niet-beschikbare Home Assistant-integraties.",
            "example": "Houd complexe transformaties in Home Assistant-helpers of -automatiseringen en bied RUBISE een klein, stabiel contract van binaire sensor, gebeurtenis of service aan.",
            "body": "Apparaten biedt bewust veilige installatie, geen universele entiteitseditor of automatiseringsbouwer. Home Assistant blijft verantwoordelijk voor integraties, helpers, templates, wijzigingen in het entiteitsregister en beschikbaarheid van services."
          },
          "unsupportedData": {
            "title": "10. Niet-ondersteunde gegevens compatibel maken",
            "bullet3": "Wijs een passende apparaatklasse voor binaire sensoren toe, zodat Home Assistant aan en uit zinvol weergeeft.",
            "bullet1": "Gebruik een Threshold-helper wanneer een numerieke sensor actief moet worden boven of onder een grens.",
            "bullet2": "Gebruik een binaire Template-sensor voor voorwaarden met meerdere entiteiten of niet-standaard statussen.",
            "bullet4": "Gebruik delay_on of delay_off in een binaire template-sensor wanneer bronruis bewust gestabiliseerd moet worden.",
            "warning": "RUBISE gebruikt de status van de binaire sensor die het ontvangt. Een slechte drempel of template kan valse alarmen veroorzaken of een echte situatie verbergen.",
            "body": "RUBISE-alarmingangen zijn binaire activiteitsbronnen. Zet numerieke, tekst- of samengestelde gegevens om in een zinvolle binaire Home Assistant-sensor voordat je ze verbindt.",
            "example": "Huidig Home Assistant-YAML-patroon: template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem. Gebruik bij voorkeur de Threshold-helper wanneer één numerieke drempel volstaat."
          },
          "customEvents": {
            "title": "9. Gebeurtenisuitvoer en compatibiliteitsautomatiseringen",
            "bullet1": "Gebruik een stabiele gebeurtenisnaam in kleine letters die voldoet aan de validatieregels van het project en documenteer welke listener er eigenaar van is.",
            "bullet3": "Minimale uitvoer laat optionele details weg voor integraties die alleen routering en resultaatcontext nodig hebben; standaarduitvoer levert de gebruikelijke veilige velden voor probleemoplossing.",
            "bullet4": "Gebeurtenisverwerkers moeten de schemaversie en de velden valideren voordat ze handelen en moeten velden negeren die ze niet begrijpen.",
            "example": "Maak een doel voor Gebeurtenisuitvoer aan, luister in een Home Assistant-automatisering naar de gebeurtenis, valideer de enveloppeversie en stuur alleen de velden door die de bestemming nodig heeft.",
            "warning": "Stuur de volledige gebeurtenisenvelop niet door naar een onvertrouwd systeem. Zelfs geredigeerde meldingscontext kan informatie over het huishouden, het alarm, incidenten of ontvangers onthullen.",
            "bullet2": "De canonieke envelop is geversioneerd en begrensd. Hij identificeert de gebeurtenis, categorie, momentopname van de bestemming, weergegeven inhoud, beleid, veilige context en tijdstempel, zonder uitvoerbare actiegeheimen bloot te geven.",
            "body": "Met gebeurtenisuitvoer kan RUBISE een Home Assistant-busgebeurtenis uitzenden voor een automatisering of compatibiliteitsbrug. Ze gebruiken hetzelfde meldingsroutermodel, maar roepen geen telefoon, browser of notify-service aan.",
            "bullet5": "Houd verwerkers idempotent, want herstarts, nieuwe pogingen of dubbele upstream-gebeurtenissen kunnen externe workflows beïnvloeden.",
            "body2": "Kies de directe modus voor de ingestelde gebeurtenisnaam of de gedeelde modus voor een gemeenschappelijke RUBISE-uitvoergebeurtenis. De voorinstellingen standaard en minimaal bepalen hoeveel veilige context wordt meegestuurd."
          },
          "alarmActions": {
            "bullet1": "Lampen en schakelaars ondersteunen doorgaans aanzetten, uitzetten en omschakelen.",
            "bullet4": "Ontgrendel- en sireneacties worden als riskant gemarkeerd en kunnen bevestiging vereisen.",
            "bullet3": "Sirenes kunnen toon, duur en volume beschikbaar stellen; het activeren van een sirene is een echte test met grote impact.",
            "example": "Registreer een gangverlichting en gebruik daarna een Alarmreactie in Recepten om die alleen aan te zetten wanneer Geactiveerd optreedt.",
            "warning": "De actie Testen kan de echte Home Assistant-service aanroepen. Waarschuw de bewoners en kies een onschuldige status voordat je test.",
            "bullet5": "Een handmatige servicevervanger is geavanceerd, is mogelijk niet testbaar en moet een exact domein, een exacte service en een exact entiteits-ID gebruiken.",
            "bullet2": "Scripts worden uitgevoerd, scènes geactiveerd, knoppen ingedrukt, sloten vergrendeld of ontgrendeld en afdekkingen geopend, gesloten of gestopt, voor zover ondersteund.",
            "body": "Alarmacties registreert doelen die Recepten kunnen bedienen na alarmgebeurtenissen of volgens schema's. Capaciteitsdetectie beperkt elk doel tot acties die door het Home Assistant-domein en de functievlaggen worden ondersteund.",
            "title": "5. Alarmacties"
          },
          "edgeCases": {
            "bullet3": "Dubbele bron: twee bindingen voor één fysieke sensor kunnen herhaalde activiteit veroorzaken.",
            "bullet5": "Wijziging van het aangepaste gebeurtenisschema: werk de veldkoppelingen bij en test opnieuw voordat je alarmgevolgen inschakelt.",
            "warning": "Het verwijderen van een Home Assistant-entiteit verwijdert niet automatisch elke RUBISE-verwijzing naar de beheerde sensor of het actiedoel.",
            "bullet4": "Herstelde entiteit: controleer het bronseigendom voordat je opnieuw verbindt, zodat een interne spiegel niet voor een externe bron wordt aangezien.",
            "bullet2": "Verwijderd apparaat: schakel het beheerde RUBISE-record uit of verwijder het nadat je hebt bevestigd dat geen Recepten, zones of regels er nog naar verwijzen.",
            "bullet1": "Hernoemde entiteit: werk de binding bij of maak hem opnieuw aan; het oude entiteits-ID wordt niet in elk opgeslagen record automatisch het nieuwe.",
            "body": "Entiteitsregisters en fysieke integraties veranderen na verloop van tijd. RUBISE bewaart de opgeslagen configuratie, dus verouderde verwijzingen vereisen een bewuste controle.",
            "title": "13. Randgevallen"
          }
        },
        "openAria": "Help bij apparaten openen",
        "snapshot": {
          "notifications": "Meldingsbestemmingen",
          "current": "Huidige weergave van Apparaten",
          "inputs": "Gedetecteerde binaire sensoren",
          "events": "Gedetecteerde gebeurtenisentiteiten",
          "outputs": "Gedetecteerde actie-entiteiten"
        },
        "intro": "Lees hoe RUBISE Home Assistant-entiteiten detecteert en alarmsensoren, actiebestemmingen, gebeurtenisbronnen en meldingsbestemmingen verbindt.",
        "safetyNote": "Apparaten is een startpunt voor onboarding. Het verbinden van een entiteit wijzigt de RUBISE-configuratie, maar deze alleen-lezen gids slaat nooit iets op, test of bedient geen apparaat."
      },
      "sensors": {
        "related": {
          "rfBridge": "RF Bridge openen",
          "zones": "Zones openen",
          "modes": "Modi openen",
          "sos": "SOS / Dwang openen",
          "sensorAlerts": "Sensormeldingen openen",
          "history": "Alarmgeschiedenis openen",
          "mqttDiagnostics": "MQTT-diagnostiek openen",
          "recipes": "Triggers voor slim inschakelen openen",
          "mqtt": "MQTT-sensorinstellingen openen",
          "devices": "Alarmsensoren van Apparaten openen"
        },
        "title": "Help bij sensoren",
        "snapshot": {
          "managed": "Beheerde sensoren",
          "enabled": "Ingeschakelde sensoren",
          "alertOnly": "Sensoren die alleen melden",
          "unassigned": "Niet-toegewezen sensoren",
          "externalMappings": "Koppelingen van externe gebeurtenissen",
          "unmanaged": "Onbeheerde activiteitsbronnen"
        },
        "sections": {
          "troubleshooting": {
            "title": "Problemen oplossen",
            "body": "Volg fouten van het brontransport via identiteit, koppeling en beleid tot de uiteindelijke alarmuitkomst.",
            "bullet6": "Onverwachte duplicaten: controleer meerdere koppelingen, doorsturen van compatibiliteitsgebeurtenissen en gespiegelde entiteiten.",
            "bullet5": "RF komt niet overeen: controleer het gekoppelde protocol en de code en eventuele botsing tussen geïntegreerde en externe compatibiliteit.",
            "bullet4": "HA-entiteit genegeerd: controleer of de entiteit nog bestaat, beschikbaar is en een ingestelde actieve status bereikte.",
            "bullet2": "Rij verschijnt maar geen alarm: controleer de ingeschakelde status, plaatsing als alleen melden, zone, huidige modus, gebeurteniskoppeling en alarmstatus.",
            "bullet3": "MQTT genegeerd: controleer of het abonnement gereed is, de retain-vlag, de exacte tekstkoppeling, het JSON-pad, het gedeelde sensor-ID en de reden in de diagnostiek.",
            "bullet1": "Geen rij verschijnt: controleer of de bronmanager is ingeschakeld, geabonneerd of luistert, en het verwachte topic, de entiteit, code of het gebeurtenistype gebruikt."
          },
          "sources": {
            "title": "Eigenaarschap van bronnen",
            "bullet3": "HA-entiteit: Home Assistant beheert de bronentiteit; RUBISE observeert de status via een koppeling.",
            "bullet4": "Aangepast: RUBISE of een externe integratie beheert de gebeurtenisaflevering voor een handmatig aangemaakte identiteit.",
            "bullet5": "Onbeheerd: er is activiteit zonder canoniek beheerd record en die wordt niet automatisch vertrouwd.",
            "bullet1": "Geïntegreerde RF Bridge: de RF Bridge beheert koppeling en radiometadata; Sensorbeheer spiegelt de beheerde identiteit.",
            "bullet6": "Normalisatie van externe gebeurtenissen: een koppeling vertaalt een gekozen Home Assistant-gebeurtenis naar een beheerde sensorgebeurtenis.",
            "bullet2": "MQTT: MQTT Manager beheert abonnementen en payloadtransport; de koppeling in Sensoren zet payloads om in genormaliseerde gebeurtenissen.",
            "body": "Het bronlabel vertelt welk subsysteem detectie en transport beheert. Sensorbeheer beheert de gedeelde identiteit en het alarmbeleid."
          },
          "ha": {
            "title": "Sensoren van Home Assistant-entiteiten",
            "bullet3": "Kies actieve statussen die passen bij het echte domein en de apparaatklasse van de entiteit.",
            "bullet1": "Gebruik Apparaten -> Alarmsensoren om ondersteunde binary_sensor-entiteiten te detecteren en te verbinden.",
            "bullet4": "Koppel geen door RUBISE gemaakte compatibiliteitsspiegel terug aan dezelfde sensorketen.",
            "body": "Koppelingen met Home Assistant-entiteiten observeren een bestaande entiteit en vertalen ingestelde actieve statussen naar RUBISE-gebeurtenissen.",
            "bullet2": "De bronentiteit blijft eigendom van Home Assistant; als je die daar verwijdert, blijft de RUBISE-koppeling niet beschikbaar totdat die is hersteld of verwijderd."
          },
          "zonesModes": {
            "title": "Zones en inschakelmodi",
            "bullet2": "Het verplaatsen van een sensor wijzigt welke moduscregels op zoneniveau voor die sensor gelden.",
            "bullet3": "Sensoruitzonderingen per modus kunnen breder zonegedrag overschrijven.",
            "bullet1": "Nieuwe sensoren kunnen beginnen als Niet toegewezen totdat je ze bewust plaatst.",
            "body": "Zones groeperen sensoren per gebied of doel. Inschakelmodi bepalen welke zones en sensoruitzonderingen worden beschermd.",
            "bullet4": "Controleer het beleid voor ingangsvertraging en direct activeren nadat je de zone van een deur-, rand- of binnensensor hebt gewijzigd."
          },
          "edgeCases": {
            "title": "Belangrijke randgevallen",
            "bullet2": "Een niet-beschikbare Home Assistant-entiteit kan geen nieuwe statuswijziging leveren.",
            "bullet3": "Een behouden MQTT-bericht kan worden ontvangen en toch bewust worden geweigerd.",
            "bullet1": "Een uitgeschakelde sensor kan nog oude geschiedenis hebben, maar neemt niet normaal deel.",
            "bullet5": "Een ID verwijderen en opnieuw aanmaken is een nieuwe sensorinstantie, ook als het zichtbare ID hergebruikt wordt.",
            "body": "Een bron kan gezond zijn terwijl de koppeling of het beleid een alarmuitkomst voorkomt, en andersom kan ook.",
            "bullet4": "Twee koppelingen voor één identiteit kunnen dubbele activiteit opleveren, tenzij de bron vaste gebeurtenis-ID's of wachttijdgedrag levert."
          },
          "security": {
            "title": "Beveiliging en privacy",
            "bullet1": "Gebruik geauthenticeerde MQTT, beperkte netwerktoegang, exacte topics en niet-behouden beveiligingsberichten.",
            "bullet4": "Pas minimale rechten toe op externe integraties en schakel een gecompromitteerde bron uit voordat je die onderzoekt.",
            "bullet2": "Beveilig sensorwijzigingen, verwijderen, koppelingen van externe gebeurtenissen en broninstellingen met het bestaande beleid van Configuratievergrendeling.",
            "bullet3": "Normale diagnostiek hoort geen ruwe payloads, toegangsgegevens, PIN-codes, tags, webhookgeheimen of coördinaten te tonen.",
            "body": "Sensorinvoer kan beveiligingsacties starten, dus transporten en toegang tot de configuratie moeten als vertrouwde bedieningsoppervlakken worden behandeld.",
            "warning": "Een vertrouwd transport maakt niet elk binnenkomend sensor-ID betrouwbaar. Identiteit en beleid moeten nog steeds bewust worden ingesteld."
          },
          "useCases": {
            "title": "Gangbare installatiepatronen",
            "body": "Kies voor elke fysieke bron één duidelijk eigenaarschapspad.",
            "bullet5": "Gebeurtenisintegratie van derden: koppeling van externe gebeurtenissen aan een vast beheerd ID.",
            "bullet2": "PIR binnen: actief/inactief-bewegingskoppeling met activiteitsgroepering voor een leesbare geschiedenis.",
            "bullet4": "Bestaand MQTT-apparaat: koppeling met exact topic per sensor en uitgeschakelde behouden berichten.",
            "bullet1": "Deurcontact: open/gesloten-koppeling met status, ingangs- of randzone, optionele ingangsvertraging.",
            "bullet3": "Rook- of watersensor: expliciete koppeling gedetecteerd/in rust, op veiligheid gerichte meldingen en zorgvuldig gekozen deelname aan het alarm."
          },
          "overview": {
            "title": "Wat Sensorbeheer doet",
            "bullet3": "Alleen activiteitsgeschiedenis maakt een onbekende bron niet automatisch vertrouwd of geschikt voor alarm.",
            "bullet2": "RF Bridge, MQTT, Home Assistant-entiteiten, aangepaste integraties en externe gebeurtenissen komen allemaal in één genormaliseerde sensorketen.",
            "bullet1": "Een beheerde sensor heeft een vast sensor-ID, weergavenaam, type, ingeschakelde status, bronmetadata, koppelingen en beleidscontext.",
            "body": "Sensorbeheer is het canonieke register voor sensoridentiteit en alarmbeleid. De bronsecties zijn weergaven van dezelfde beheerde records, geen afzonderlijke sensordatabases."
          },
          "controls": {
            "title": "Wat de bediening wijzigt",
            "warning": "Activiteit injecteren gebruikt de echte sensorketen. Gebruik dit alleen voor een bewuste test.",
            "bullet2": "Statistieken resetten wist afgeleide tellers, niet de beheerde sensor of de configuratie ervan.",
            "bullet4": "Verwijderen houdt rekening met de bron en verwijdert na bevestiging het beheerde record plus eigen verwijzingen.",
            "body": "Bewerken wijzigt identiteits- en beleidsvelden. Koppelingsbediening wijzigt hoe een bron die identiteit bereikt.",
            "bullet3": "Geschiedenis wissen verwijdert vastgelegde activiteit volgens de onderhoudswaarborgen, niet de sensordefinitie.",
            "bullet1": "In- of uitschakelen bepaalt of de sensor aan de normale verwerking deelneemt; de geschiedenis wordt niet verwijderd."
          },
          "mqtt": {
            "title": "MQTT-sensoren en koppelingen",
            "bullet4": "Behouden beveiligingsberichten worden standaard geweigerd om herhaling na een herstart te voorkomen.",
            "bullet3": "Gedeelde topics kunnen een overeenkomend sensor-ID vereisen, zodat één bericht alleen de bedoelde koppeling bereikt.",
            "warning": "Publiceer nooit opdrachten, toegangsgegevens, tagscans of actieve alarmsensorgebeurtenissen met de retain-vlag van MQTT.",
            "bullet1": "Een koppeling per sensor abonneert zich op één exact, niet-gereserveerd topic en koppelt ingestelde tekst- of JSON-waarden.",
            "bullet2": "Tekstkoppelingen zijn standaard exact en hoofdlettergevoelig. JSON-paden zijn eenvoudige, door punten gescheiden eigenschapspaden, geen volledige JSONPath-expressies.",
            "bullet5": "Misvormde, niet-gekoppelde, niet-overeenkomende, behouden of niet-geabonneerde payloads activeren het alarm niet; bekijk MQTT-diagnostiek voor de veilige reden.",
            "body": "MQTT kan genormaliseerde generieke sensorgebeurtenissen of eenvoudige statuspayloads per sensor leveren. Beide routes komen in de normale beheerde sensorketen."
          },
          "unmanaged": {
            "title": "Onbeheerde activiteitsbronnen",
            "bullet2": "Promoveer een bron pas nadat je de herkomst, het type en de bedoelde zone hebt vastgesteld.",
            "bullet1": "Ze zijn zichtbaar voor controle en diagnostiek, maar worden niet automatisch als normale alarmsensoren vertrouwd.",
            "bullet3": "Beleid voor automatische promotie moet beperkt blijven tot vertrouwde transporten en goed gevormde genormaliseerde gebeurtenissen.",
            "body": "Onbeheerde rijen zijn in activiteit of statistieken verschenen, maar hebben nog geen canoniek beheerd sensorrecord.",
            "warning": "Een onbekend ID kan ruis, een verouderde integratie of een onvertrouwde gebeurtenisbron zijn. Onderzoek het voordat je promoveert."
          },
          "externalEvents": {
            "title": "Normalisatie van externe gebeurtenissen",
            "bullet3": "Voorbeeld controleert de koppeling zonder een alarmgebeurtenis in te dienen.",
            "bullet4": "De afhandeling van onbekende sensoren bepaalt of een nieuwe identiteit wordt genegeerd, beoordeeld of gepromoveerd.",
            "warning": "Normaliseer alleen gebeurtenissen van vertrouwde integraties. Anders kan een Home Assistant-gebeurtenis een alarminvoer worden.",
            "bullet2": "Gebruik een statisch sensor-ID voor één specifieke bron, of een dynamisch pad voor een vertrouwde gebeurtenisstroom met meerdere sensoren.",
            "body": "Een koppeling van een externe gebeurtenis luistert naar één Home Assistant-gebeurtenistype en zet de velden om in een genormaliseerde RUBISE-sensorgebeurtenis.",
            "bullet1": "Configureer het gebeurtenistype plus de eigenschapspaden voor sensor-ID en gebeurtenis; naam, type, status en tijdstempel zijn optioneel."
          },
          "testing": {
            "title": "Een sensor veilig toevoegen en testen",
            "bullet4": "Houd tijdens elke live alarmtest een geautoriseerde methode om uit te schakelen binnen handbereik.",
            "warning": "Voorbeeldhulpmiddelen wijzigen niets; Activiteit injecteren en echte brongebeurtenissen wel.",
            "bullet1": "Gebruik eerst RF-koppeling, MQTT-diagnostiek, de entiteitsstatus van Home Assistant of de eigen test van de broncomponent.",
            "bullet2": "Controleer het beheerde ID, type, de ingeschakelde status, zone, deelname aan modi en de verwachte koppeling actief/in rust.",
            "bullet3": "Voer de eerste fysieke activiteitstest uit terwijl het alarm uitgeschakeld is en controleer de geschiedenis voordat je een gecontroleerde ingeschakelde modus test.",
            "body": "Begin bij de bronbeheerder, maak of detecteer de identiteit, controleer de koppeling en bevestig daarna het beleid voordat je met een ingeschakeld alarm test."
          },
          "pipeline": {
            "title": "De genormaliseerde gebeurtenisketen",
            "bullet4": "Een genormaliseerde gebeurtenis kan de status en geschiedenis bijwerken zonder het alarm te activeren.",
            "bullet1": "Het brontransport ontvangt een gebeurtenis en koppelt die daarna aan een beheerde sensoridentiteit.",
            "bullet2": "Het type van de sensor en de gekoppelde gebeurtenis bepalen het gedrag actief, inactief, open, gesloten, gedetecteerd of in rust.",
            "bullet3": "Ingeschakelde status, plaatsing als alleen melden, zonelidmaatschap, modusbeleid, ingangsvertraging en andere waarborgen bepalen de uitkomst.",
            "body": "RUBISE vertaalt elke ondersteunde bron naar een genormaliseerde sensorgebeurtenis voordat sensor-, zone-, modus- en alarmregels worden toegepast."
          },
          "identity": {
            "title": "Sensoridentiteit en vaste ID's",
            "bullet1": "Het wijzigen van een weergavenaam verandert het sensor-ID niet.",
            "bullet3": "Echt beheerd verwijderen haalt eigen verwijzingen weg en geeft het ID vrij voor bewust hergebruik.",
            "warning": "Verwerk geen PIN-codes, tags, toegangsgegevens, coördinaten of andere geheimen in sensor-ID's of namen.",
            "bullet2": "Meerdere koppelingen kunnen dezelfde beheerde identiteit voeden als ze dezelfde fysieke sensor vertegenwoordigen.",
            "body": "Het sensor-ID is het interne contract van RUBISE voor koppelingen, zones, modi, geschiedenis, meldingen, recepten en integraties."
          },
          "states": {
            "title": "Sensortypen, statussen en gebeurtenissen",
            "bullet1": "Bronnen voor deuren, contacten en ramen worden normaal gekoppeld aan open en gesloten.",
            "bullet4": "Onbekende typen worden voorzichtig behandeld totdat hun betekenis is ingesteld.",
            "bullet3": "Rook, koolmonoxide, water en trilling horen expliciete koppelingen te gebruiken, zoals gedetecteerd/in rust of nat/droog.",
            "bullet5": "Afstandsbediening en knopgebeurtenissen vereisen een expliciet beleid voordat ze alarm-, SOS- of receptacties mogen aanvragen.",
            "bullet2": "Bronnen voor beweging en PIR worden normaal gekoppeld aan actief en inactief; herhaalde activiteit kan voor weergave worden gegroepeerd zonder de eerste alarmgebeurtenis te vertragen.",
            "body": "Het sensortype geeft gebeurtenissen hun betekenis. Deuren en contacten hebben een status; beweging, trilling, rook, water en afstandsbedieningen kunnen andere semantiek voor actief en in rust gebruiken."
          },
          "sosRecipes": {
            "title": "SOS, recepten en afstandsinvoer",
            "bullet3": "Afstandsbedienings- en knopsensoren krijgen best één duidelijk doel, om dubbele acties te voorkomen.",
            "body": "Noodbronnen en automatiseringstriggers gebruiken expliciet beleid bovenop de beheerde sensoridentiteit.",
            "bullet1": "SOS- / dwangbronnen worden apart ingesteld en kunnen alleen voor noodgevallen zijn of ook aan het alarm deelnemen.",
            "warning": "Test nood- en automatiseringsinvoer pas nadat je iedereen hebt gewaarschuwd die meldingen of hardwareacties kan ontvangen.",
            "bullet2": "Triggers voor slim inschakelen kunnen inschakeling aanvragen via de normale alarmketen; ze omzeilen nooit de status- en autorisatieregels."
          },
          "history": {
            "title": "Geschiedenis, statistieken en heatmap",
            "bullet4": "Alarmgeschiedenis legt alarmuitkomsten vast, niet elk bericht op transportniveau.",
            "bullet3": "RF-diagnostiek en bronlogs kunnen transportcontext apart van de normale sensorgeschiedenis bewaren.",
            "bullet2": "Statistieken resetten, activiteitsgeschiedenis wissen, heatmap opschonen en beheerd verwijderen zijn aparte handelingen.",
            "bullet1": "Het groeperen van activiteit wijzigt alleen de weergave; de eerste genormaliseerde gebeurtenis bereikt de alarmevaluatie nog steeds meteen.",
            "body": "Sensoractiviteit ondersteunt recente activiteit, sensorgeschiedenis, statistieken, heatmapanalyses en context van alarmincidenten."
          },
          "rf": {
            "title": "Geïntegreerde en externe RF-sensoren",
            "warning": "Controleer protocol, code, sensortype en zone voordat je een RF-bron test terwijl het alarm is ingeschakeld.",
            "bullet3": "Externe compatibiliteitsgebeurtenissen zijn alleen voor uitvoer en worden nooit als RF-waarnemingen terug in RUBISE geaccepteerd.",
            "bullet4": "Het verwijderen van een geïntegreerde RF-sensor verwijdert het gekoppelde record van de RF Bridge via de beherende manager.",
            "bullet1": "Bewerk hier de beheerde naam of het type; geïntegreerde RF-metadata wordt teruggesynchroniseerd naar het gekoppelde record.",
            "bullet2": "Optionele binaire RF-sensoren van Home Assistant zijn compatibiliteitsspiegels, geen tweede bron die weer naar RUBISE moet worden gevoerd.",
            "body": "Koppel en diagnosticeer geïntegreerde 433 MHz-sensoren in de RF Bridge. Het gekoppelde record wordt met hetzelfde vaste sensor-ID in Sensorbeheer gespiegeld."
          },
          "alerts": {
            "title": "Sensormeldingen en sensoren die alleen melden",
            "bullet2": "Activiteit van sensoren die alleen melden kan nog steeds in de sensorgeschiedenis en diagnostiek verschijnen.",
            "bullet3": "Schema's, wachttijden, bestemmingen en verzendgedrag horen bij de regel voor Sensormeldingen.",
            "warning": "Als je een beschermde sensor naar Alleen melden verplaatst, activeert hij het alarm in geen enkele modus meer.",
            "body": "Sensormeldingen kunnen bij sensoractiviteit waarschuwen, los van de hoofdlevenscyclus van het alarm.",
            "bullet1": "De verborgen zone Alleen melden houdt een sensor beschikbaar voor Sensormeldingen en sluit hem uit van het normale activeren van het alarm."
          },
          "bestPractices": {
            "title": "Beste werkwijzen",
            "body": "Geef de voorkeur aan expliciete identiteit, één bron van waarheid en voorzichtige standaardwaarden.",
            "bullet2": "Voer compatibiliteitsspiegels niet terug naar de keten waaruit ze afkomstig zijn.",
            "bullet4": "Houd onbekende of niet-beschikbare bronnen uit beschermde modi totdat ze zijn gecontroleerd.",
            "bullet5": "Leg afhankelijkheden van zones, modi, meldingen, SOS en recepten vast voordat je een sensor verwijdert.",
            "bullet1": "Gebruik vaste ID's en beschrijvende namen die de fysieke locatie en het doel aangeven.",
            "bullet3": "Weiger behouden alarminvoer en valideer MQTT- of gebeurtenisbronnen op een vertrouwd netwerk."
          },
          "custom": {
            "title": "Aangepaste beheerde sensoren",
            "bullet3": "De externe integratie blijft verantwoordelijk voor betrouwbare aflevering en ontdubbeling.",
            "bullet1": "Een aangepaste sensor zonder koppeling doet niets totdat een injectie of integratie activiteit aanlevert.",
            "warning": "Handmatige injectie is een operationele test en kan het alarm activeren als het huidige beleid dat toestaat.",
            "bullet2": "Houd hetzelfde sensor-ID aan voor de hele levensduur van één fysieke bron, zodat zones, geschiedenis en regels samenhangend blijven.",
            "body": "Een aangepaste sensor is een vaste beheerde identiteit voor handmatig testen of voor een externe integratie die geen ingebouwde bronmanager gebruikt."
          }
        },
        "intro": "Begrijp sensoridentiteit, eigenaarschap van bronnen, koppelingen, deelname aan het alarm, testen en veilig verwijderen in RUBISE Home Alarm.",
        "safetyNote": "Sensorwijzigingen kunnen veranderen wat het alarm activeert. Controleer de zone, de ingeschakelde status, koppelingen en deelname aan modi van de sensor voordat je erop vertrouwt."
      },
      "cameras": {
        "snapshot": {
          "managed": "Beheerde camera's",
          "alerts": "Kanalen met meldingen ingeschakeld",
          "alarm": "Kanalen met alarm ingeschakeld"
        },
        "related": {
          "sensors": "Sensoren openen",
          "zones": "Zones openen",
          "modes": "Modi openen",
          "alerts": "Sensormeldingen openen",
          "cameras": "Camera's openen"
        },
        "sections": {
          "testing": {
            "title": "Testen",
            "bullet1": "De test onderdrukt de productieverwerking van alarmen niet. Test voorzichtig terwijl het alarm is ingeschakeld.",
            "bullet2": "Bekijk de laatste detectie, bronbeschikbaarheid, wachtrijdiepte en de herverbindingsstatus van ONVIF.",
            "body": "Voer de passieve cameradetectietest uit, activeer Persoon en algemene Beweging afzonderlijk en controleer dat alleen de ingestelde persoonssensor het alarmpad ingaat."
          },
          "privacy": {
            "title": "Privacy",
            "warning": "Plaats geen stream-URL's met wachtwoorden in cameranamen, topics of labels van handmatige bronnen.",
            "body": "RUBISE slaat cameraidentiteit, detectietype, tijdstempel en alarmcontext op. Het legt geen video, audio, gezichten of installatiesnapshots vast."
          },
          "onvif": {
            "title": "Directe ONVIF",
            "bullet1": "Detecteer een lokaal apparaat of voer het privé-IP-adres en de poort in, test de inloggegevens en bekijk daarna profielen en topics.",
            "bullet3": "Inloggegevens worden bewaard door de HA-configuratie-invoer, niet door het cameraregister van RUBISE of de overdraagbare back-up van Sensoren.",
            "bullet2": "Directe topics beginnen alleen als diagnostiek. Bekijk het echte topic en het exacte booleaanse item voordat je een kanaal Persoon promoveert.",
            "warning": "Een mislukte ONVIF-verbinding treft alleen die directe camera; koppel de inloggegevens opnieuw na herstel naar een andere HA-installatie.",
            "body": "Gebruik HA ONVIF-entiteiten als de camera al in Home Assistant is ingesteld. Directe ONVIF is voor lokale camera's die een apart gebeurtenispad nodig hebben."
          },
          "sources": {
            "title": "Camerabronnen",
            "bullet2": "RTSP, MJPEG, HLS, WebRTC en snapshots zijn mediapaden, geen detectiebronnen.",
            "bullet1": "Gebruik handmatige koppeling voor NVR's, sjabloonentiteiten en analyses buiten het cameraapparaat. Splits een kanaal af in Sensorbeheer als het een andere zone nodig heeft.",
            "body": "Camera-apparaten van Home Assistant maken hun binaire sensoren en gebeurtenisentiteiten van hetzelfde apparaat automatisch beschikbaar, ook apparaten met meerdere ONVIF-videoprofielen."
          },
          "overview": {
            "title": "Eigenaarschap van camera's",
            "body": "Een camera is een apparaat met onafhankelijke media- en detectiemogelijkheden. RUBISE gebruikt detectiemetadata; Home Assistant en de camera-integratie beheren video, codecs, streams en fabrikantbediening."
          },
          "alerts": {
            "title": "Meldingen en status",
            "bullet1": "Systeemstatus waarschuwt wanneer een ingeschakelde, actief gebruikte cameradetectiebron ontbreekt of niet beschikbaar is.",
            "body": "Melding en Alarmactivering zijn onafhankelijke kanaalinstellingen. Regels voor sensormeldingen kunnen exacte kanalen van één camerasensor als doel hebben. Offline media zelf trekt een gezonde detectie-entiteit niet in."
          },
          "media": {
            "title": "Media en bediening",
            "bullet2": "Gebruik de HA-integratie die de camera beheert voor fabrikantbediening en streaminstellingen.",
            "bullet1": "Een bron met alleen video kan geen alarm activeren zonder detectie-entiteit.",
            "body": "Camera openen gebruikt de camerabeeldweergave van Home Assistant. Snapshot maken vraagt een eenmalig HA-proxybeeld op voor de installatie en slaat dat niet op in RUBISE."
          },
          "recovery": {
            "title": "Herstel en reparatie",
            "bullet2": "Overdraagbare back-ups van Sensoren bevatten cameragegevens en kanalen, maar geen wachtwoorden van directe ONVIF.",
            "bullet1": "Uitgeschakelde camera's behouden hun records, maar verwerken geen gebeurtenissen. Uitgesloten camera's blijven buiten de actieve detectie.",
            "body": "Vernieuw de mogelijkheden om nieuwe HA-detectie-entiteiten toe te voegen zonder bestaande koppelingen te vervangen. Koppel een bestaand kanaal opnieuw om het ID in Sensorbeheer te behouden."
          },
          "personOnly": {
            "title": "Alarminstelling alleen voor personen",
            "warning": "Nieuwe kanalen worden passief waargenomen; melding- en alarmroutes staan uit.",
            "bullet1": "Laat algemene Beweging alleen waarnemen, of schakel Sensormeldingen in zonder alarmactivering in te schakelen.",
            "bullet2": "Een kanaalnaam kan op persoonsdetectie wijzen, maar bewijst niet dat gebeurtenissen worden geleverd. Controleer eerst een echte statuswijziging.",
            "body": "Registreer de camera, schakel Alarmactivering in op het waargenomen kanaal Persoon en wijs de bijbehorende beheerde camerasensor toe aan een ingangszone in Sensoren of Zones. Kies daar de deelname aan ingeschakelde modi."
          }
        },
        "title": "Help bij camera's",
        "intro": "Koppel cameradetecties aan RUBISE zonder videotransport of -analyse naar de alarmintegratie te verplaatsen.",
        "safetyNote": "Wijzigingen in cameradetectie kunnen de alarmdekking beïnvloeden. Controleer de exacte bron voor Persoon en de bijbehorende zone voordat je erop vertrouwt."
      }
    },
    "notificationDependencyHealth": {
      "action": "Verwijderde apparaten bekijken",
      "notifications": "{{count}} meldingsroutes worden beïnvloed door verwijderde apparaten. Controleer het herstel of vervang de routes.",
      "notifications_one": "{{count}} meldingsroute wordt beïnvloed door verwijderde apparaten. Controleer het herstel of vervang de route.",
      "recipes": "{{count}} afhankelijkheden van meldingen voor Slim inschakelen of van Snel inschakelen worden beïnvloed door verwijderde apparaten.",
      "recipes_one": "{{count}} afhankelijkheid van meldingen voor Slim inschakelen of van Snel inschakelen wordt beïnvloed door verwijderde apparaten.",
      "sos": "{{count}} afhankelijkheden van SOS-verzending of vertrouwde apparaten worden beïnvloed door verwijderde apparaten. Beveiligingsbevoegdheid vereist handmatige herbevestiging.",
      "sos_one": "{{count}} afhankelijkheid van SOS-verzending of vertrouwde apparaten wordt beïnvloed door verwijderde apparaten. Beveiligingsbevoegdheid vereist handmatige herbevestiging."
    },
    "fingerprintVault": {
      "actions": {
        "preview": "Voorbeeld van herstel",
        "package": "Versleuteld pakket importeren",
        "export": "Versleuteld pakket exporteren",
        "apply": "Overeenkomende vermeldingen herstellen",
        "raw": "Ruwe kluis en sleutel herstellen",
        "download": "Versleuteld pakket downloaden"
      },
      "title": "Herstel van de vingerafdrukkluis",
      "raw": {
        "vault": "Bestand met de ruwe vingerafdrukkluis",
        "key": "Bestand met de ruwe sleutel van de vingerafdrukkluis"
      },
      "package": {
        "file": "Versleuteld herstelpakket",
        "passphrase": "Wachtzin van het herstelpakket",
        "newPassphrase": "Nieuwe wachtzin van het herstelpakket"
      },
      "errors": {
        "fileRequired": "Kies elk vereist herstelbestand.",
        "fileTooLarge": "Herstelbestanden voor vingerafdrukken mogen maximaal 4 MB groot zijn."
      },
      "preview": "{{matched}} overeenkomend, {{conflicts}} conflicten, {{ignored}} genegeerd.",
      "exported": "Versleuteld herstelpakket voor vingerafdrukken gedownload.",
      "acknowledgement": "Ik begrijp dat deze handeling herbruikbaar autorisatiemateriaal van modules verwerkt.",
      "description": "Herstel herbruikbaar autorisatiemateriaal van Grow-modules, los van gewone overdraagbare back-ups.",
      "restored": "Ontbrekende overeenkomende kluisvermeldingen hersteld. Elke betrokken lezer vereist nu een nieuwe live verificatie.",
      "warning": "Dit materiaal kan beschermde vingerafdrukmodules autoriseren. Bewaar geëxporteerde pakketten offline en neem ze nooit op in diagnostiek of gewone back-ups."
    },
    "mqttWizard": {
      "title": "MQTT-sensor toevoegen",
      "steps": {
        "confirm": "Bevestigen",
        "details": "Naam",
        "done": "Klaar",
        "listen": "Luisteren",
        "ecosystem": "Apparaattype",
        "import": "Apparaten kiezen",
        "test": "Testen",
        "protect": "Beveiligen"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "Sensoren die worden ontvangen door een rtl_433-radio-ontvanger."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Shelly-sensoren voor deuren, ramen en beweging, en Shelly-ingangen."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Tasmota-schakelaars en -ingangen die op een deur-, raam- of bewegingscontact zijn aangesloten."
        },
        "generic": {
          "name": "Ander apparaat",
          "description": "Elk ander apparaat: voer het topic in waarnaar je wilt luisteren."
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Zigbee-sensoren via Zigbee2MQTT. Je kunt ze ook allemaal tegelijk importeren."
        },
        "tasmota_rf": {
          "name": "Tasmota RF-bridge",
          "description": "433 MHz-sensoren die worden ontvangen door een Sonoff RF Bridge met Tasmota."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "Binaire ESPHome-sensoren die naar MQTT publiceren."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "433 MHz-sensoren die worden ontvangen door een OpenMQTTGateway."
        }
      },
      "fields": {
        "device": "Apparaat",
        "topic": "Topic",
        "code": "Code",
        "sensorType": "Sensortype",
        "name": "Naam",
        "sensorId": "Sensor-ID",
        "stateField": "Statusveld",
        "health": "Gezondheidsmeldingen",
        "learnTopic": "Topic om naar te luisteren",
        "baseTopicHelp": "Meestal zigbee2mqtt.",
        "baseTopic": "Basistopic van Zigbee2MQTT",
        "sensorIdHelp": "Kleine letters, cijfers en underscores.",
        "learnTopicHelp": "Bijvoorbeeld home/garage/#. Een wildcard voor de hele broker is niet toegestaan.",
        "protection": "Beveiliging",
        "advanced": "Geavanceerd"
      },
      "actions": {
        "listen": "Beginnen met luisteren",
        "stop": "Stoppen",
        "back": "Terug",
        "next": "Volgende",
        "add": "Sensor toevoegen",
        "refresh": "Vernieuwen",
        "useSecondCode": "Gebruiken",
        "finish": "Voltooien",
        "saving": "Opslaan…",
        "addAnother": "Nog een toevoegen",
        "listenAgain": "Opnieuw luisteren",
        "importDevices": "Apparaten importeren",
        "importSelected": "{{count}} importeren",
        "importSelected_one": "{{count}} importeren",
        "swap": "De twee waarden omwisselen",
        "advanced": "In plaats daarvan handmatig instellen",
        "turnOnInput": "MQTT-sensorinvoer inschakelen",
        "walkTest": "Een volledige looptest uitvoeren"
      },
      "values": {
        "open": "Open",
        "closed": "Gesloten",
        "detected": "Gedetecteerd",
        "clear": "Rustig",
        "active": "Actief",
        "inactive": "Inactief",
        "wet": "Nat",
        "dry": "Droog"
      },
      "healthParts": {
        "availability": "online/offline",
        "none": "geen",
        "tamper": "sabotage",
        "signal": "signaal",
        "battery": "batterij"
      },
      "badges": {
        "likely": "Meest waarschijnlijk",
        "alreadyAdded": "Al toegevoegd",
        "bothStates": "Beide statussen gezien",
        "messages": "{{count}} berichten",
        "messages_one": "{{count}} bericht"
      },
      "codeLabel": "Code {{code}}",
      "errors": {
        "nameRequired": "Voer een naam in.",
        "unknown_preset": "Onbekend apparaattype.",
        "invalid_topic": "Het topic is ongeldig.",
        "nothingSelected": "Kies minstens één apparaat.",
        "topic_required": "Voer een topic in om naar te luisteren.",
        "invalid_base_topic": "Het basistopic is ongeldig.",
        "sensor_id_exists": "Er bestaat al een sensor met deze ID.",
        "generic": "De MQTT-sensor kon niet worden ingesteld.",
        "noActiveValue": "Er is geen waarde vastgelegd voor de geactiveerde status.",
        "binding_overlap": "Een andere sensor gebruikt dit topic en deze waarde al.",
        "idFormat": "Gebruik kleine letters, cijfers en underscores voor de sensor-ID.",
        "topic_too_broad": "Dat topic zou naar de hele broker luisteren. Gebruik een specifieker topic.",
        "mqtt_unavailable": "De MQTT-brug draait niet. Schakel eerst de MQTT-brug in bij MQTT-beheer.",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT gaf geen antwoord. Controleer het basistopic en of Zigbee2MQTT draait.",
        "mqtt_bridge_off": "MQTT-sensorinvoer staat uit. Schakel die eerst in.",
        "unknown_zone": "Die zone bestaat niet meer. Kies een andere.",
        "invalid_protection": "Kies hoe de sensor je huis moet beschermen.",
        "ha_mqtt_not_set_up": "De MQTT-integratie van Home Assistant is niet ingesteld. Voeg die eerst toe bij Instellingen → Apparaten en services.",
        "broker_disconnected": "Home Assistant is niet verbonden met de MQTT-broker. Controleer de broker en de MQTT-integratie."
      },
      "listenEnded": "Luisteren gestopt",
      "confirmed": "Beide statussen bevestigd.",
      "waiting": "Wachten op de sensor…",
      "done": "{{count}} sensoren toegevoegd.",
      "done_one": "{{count}} sensor toegevoegd.",
      "listening": "Luistert… nog {{seconds}} s",
      "autoClears": "Herstelt zichzelf na {{seconds}} s",
      "loadingDevices": "De apparatenlijst van Zigbee2MQTT lezen…",
      "noDevices": "Er zijn geen ondersteunde Zigbee2MQTT-sensoren gevonden.",
      "willTurnOnInput": "MQTT-sensorinvoer wordt ingeschakeld wanneer je opslaat.",
      "nothingHeard": "Er is niets ontvangen. Controleer het apparaattype en luister opnieuw.",
      "triggerNow": {
        "openmqttgateway": "Activeer nu de sensor: open de deur of druk op de knop van de afstandsbediening.",
        "rtl_433": "Activeer nu de sensor: open de deur of druk op de knop van de afstandsbediening.",
        "generic": "Activeer nu de sensor. Apparaten die een bericht sturen verschijnen hieronder.",
        "tasmota": "Activeer nu de sensor: open de deur of het raam, of druk op de knop.",
        "esphome": "Activeer nu de sensor: open de deur of het raam of loop langs de bewegingssensor.",
        "shelly": "Activeer nu de sensor: open de deur of het raam of loop langs de bewegingssensor.",
        "zigbee2mqtt": "Activeer nu de sensor: open de deur of het raam, loop langs de bewegingssensor of druk op de knop.",
        "tasmota_rf": "Activeer nu de sensor: open de deur of druk op de knop van de afstandsbediening. RF-sensoren herhalen hun code meerdere keren; dat is normaal."
      },
      "unconfirmedNote": "Er is maar één status gezien. Je kunt doorgaan, maar controleer eerst de waarden.",
      "inputOff": "MQTT-sensorinvoer staat uit, dus MQTT-sensoren kunnen het alarm nog niet bereiken.",
      "doOpposite": "Doe nu het tegenovergestelde (sluit de deur of het raam) zodat RUBISE beide statussen kan bevestigen.",
      "ecosystemIntro": "Van waaruit stuurt de sensor zijn MQTT-berichten? RUBISE vult het topic en de waarden voor je in.",
      "importIntro": "Kies de sensoren die je wilt toevoegen. Voor elke sensor worden het statusveld, de waarden voor open/gesloten, de beschikbaarheid en de batterij voor je ingesteld.",
      "secondCode": "Direct na deze code kwam er nog een code ({{code}}) binnen. Als dit een deursensor is met aparte codes voor open en gesloten, gebruik hem dan als code voor gesloten.",
      "readiness": {
        "blocked": {
          "input": "MQTT-sensorinvoer staat uit, dus MQTT-sensoren kunnen het alarm nog niet bereiken.",
          "broker": "Home Assistant kan je MQTT-broker nu niet bereiken.",
          "haMqtt": "De MQTT-integratie van Home Assistant is nog niet ingesteld, dus RUBISE kan geen MQTT-apparaat horen."
        },
        "haMqtt": {
          "fix": "MQTT instellen",
          "label": "MQTT-integratie van Home Assistant",
          "help": "Voeg de MQTT-integratie toe (bijvoorbeeld met de add-on Mosquitto broker) bij Instellingen → Apparaten en services."
        },
        "title": "Voordat je begint",
        "broker": {
          "fix": "MQTT-instellingen openen",
          "label": "Verbonden met de MQTT-broker",
          "help": "Controleer of de broker draait en of het adres, de gebruikersnaam en het wachtwoord van de MQTT-integratie kloppen."
        },
        "input": {
          "label": "MQTT-sensorinvoer van RUBISE",
          "help": "Schakelt de MQTT-brug en de koppelingen per sensor in."
        },
        "allReady": "MQTT is verbonden en de sensorinvoer staat aan."
      },
      "test": {
        "waiting": "Wachten op de sensor…",
        "message": "een bericht",
        "received": "Ontvangen: {{state}}",
        "policyOff": "Genegeerd als ingeschakeld: {{modes}}.",
        "policyInstant": "{{mode}}: het alarm gaat meteen af.",
        "trigger": {
          "moment": "Activeer hem nu één keer. RUBISE toont hier wanneer hij hem hoort.",
          "stateful": "Open en sluit hem nu één keer. RUBISE toont hier wanneer hij hem hoort."
        },
        "policyNotify": "Waarschuwt {{group}} op elk moment en laat het alarm nooit afgaan.",
        "policyDelay": "{{mode}}: je hebt {{seconds}} s om uit te schakelen voordat het alarm afgaat.",
        "triggerMany": "Activeer elke sensor één keer. Elke sensor krijgt een vinkje zodra RUBISE hem hoort.",
        "sensorAlertsOn": "Sensormeldingen stonden uit en staan nu aan, zodat gevarenmeldingen kunnen worden verstuurd."
      },
      "protect": {
        "none": "Geen zone",
        "suggested": "Voorgesteld",
        "notify": "Altijd waarschuwen",
        "noAlarmType": "Knoppen en afstandsbedieningen laten het alarm nooit afgaan; gebruik ze in Recepten.",
        "noneHelp": "Niet aanbevolen: de sensor telt in elke inschakelmodus mee, met de eigen ingangsvertraging van die modus.",
        "noneWarning": "Zonder zone is deze sensor in elke inschakelmodus actief: {{summary}}.",
        "noTargets": "Er zit nog niemand in {{group}}, dus meldingen zouden nergens aankomen. Voeg een telefoon toe bij Meldingen.",
        "notifyHelp": "Laat het alarm nooit afgaan. Stuurt een melding naar {{group}} zodra de sensor activeert, ingeschakeld of niet.",
        "introHazard": "Rook-, lek- en CO-sensoren waarschuwen je meestal op elk moment, in plaats van het inbraakalarm te laten klinken.",
        "intro": "Hoe moet deze sensor je huis beschermen? De regel onder elke keuze laat zien wat er in elke inschakelmodus gebeurt."
      }
    },
    "zonePolicy": {
      "off": "Uit",
      "instant": "Direct",
      "delay": "{{seconds}} s om uit te schakelen",
      "unassignedWarning": "Geen zone: actief in elke inschakelmodus, met de eigen vertraging van die modus. Kies een zone bij Zones.",
      "autoZone": "RUBISE heeft {{sensor}} in de zone {{zone}} gezet toen die zich voor het eerst meldde.",
      "changeZone": "Zone wijzigen"
    }
  },
  "history": {
    "title": "Alarmgeschiedenis",
    "subtitle": "Gebeurtenislogboek · sensoractiviteit · terugspelen",
    "panelFailed": "Het paneel Alarmgeschiedenis kan niet worden geladen",
    "loading": "Laden...",
    "failedToLoad": "Laden mislukt",
    "failedToLoadData": "Gegevens laden mislukt",
    "retry": "Opnieuw proberen",
    "refresh": "Vernieuwen",
    "csvLabel": "CSV",
    "exportCsv": "CSV exporteren",
    "print": "Afdrukken",
    "choosePrint": "Kies wat je afdrukt",
    "theme": "Thema",
    "noDataTitle": "Nog geen gegevens",
    "noDataDetail": "Gebeurtenissen verschijnen hier zodra je alarmsysteem wordt gebruikt.",
    "newActivity": "Nieuwe alarmactiviteit gedetecteerd",
    "dismiss": "Sluiten",
    "tabs": {
      "timeline": "Tijdlijn",
      "timelineShort": "Tijd",
      "alarms": "Alarmen",
      "alarmsShort": "Alrm",
      "sensors": "Sensoren",
      "sensorsShort": "Sens",
      "users": "Gebruikers",
      "usersShort": "Gebr",
      "heatmap": "Heatmap",
      "heatmapShort": "Heat",
      "maintenance": "Onderhoud",
      "maintenanceShort": "Ond"
    },
    "date": {
      "today": "Vandaag"
    },
    "common": {
      "unknown": "Onbekend",
      "unknownMode": "Onbekende modus",
      "unknownSensor": "Onbekende sensor",
      "unknownAction": "onbekende actie",
      "eventSingular": "{{count}} gebeurtenis",
      "eventSingular_one": "{{count}} gebeurtenis",
      "eventPlural": "{{count}} gebeurtenissen",
      "eventPlural_one": "{{count}} gebeurtenis",
      "triggerSingular": "{{count}} activering",
      "triggerSingular_one": "{{count}} activering",
      "triggerPlural": "{{count}} activeringen",
      "triggerPlural_one": "{{count}} activering",
      "itemSingular": "{{count}} overeenkomend item",
      "itemSingular_one": "{{count}} overeenkomend item",
      "itemPlural": "{{count}} overeenkomende items",
      "itemPlural_one": "{{count}} overeenkomend item",
      "itemForDaySingular": "{{count}} overeenkomend item voor deze dag",
      "itemForDaySingular_one": "{{count}} overeenkomend item voor deze dag",
      "itemForDayPlural": "{{count}} overeenkomende items voor deze dag",
      "itemForDayPlural_one": "{{count}} overeenkomend item voor deze dag",
      "noEvents": "Geen gebeurtenissen"
    },
    "themes": {
      "light": "Licht",
      "dark": "Donker",
      "system": "Systeem"
    },
    "themeFamilies": {
      "current": "Huidig thema",
      "blue": "Blauw / standaard",
      "noir": "Noir",
      "red": "Rood",
      "gold": "Goud",
      "green": "Groen",
      "pink": "Roze",
      "barebones": "Barebones"
    },
    "modes": {
      "disarmed": "Uitgeschakeld",
      "armed_home": "Thuis",
      "armed_away": "Afwezig",
      "armed_night": "Nacht",
      "armed_vacation": "Vakantie",
      "armed_custom_bypass": "Aangepaste bypass",
      "triggered": "Geactiveerd",
      "pending": "In afwachting",
      "arming": "Bezig met inschakelen"
    },
    "contexts": {
      "instant": "Direct",
      "triggered": "Geactiveerd"
    },
    "results": {
      "success": "geslaagd",
      "failure": "mislukt",
      "blocked": "geblokkeerd",
      "warn": "waarschuwing",
      "cancelled": "geannuleerd"
    },
    "actions": {
      "arm_home": "Thuis inschakelen",
      "arm_away": "Afwezig inschakelen",
      "arm_night": "Nacht inschakelen",
      "arm_vacation": "Vakantie inschakelen",
      "arm_custom_bypass": "Aangepaste bypass inschakelen",
      "disarm": "Uitschakelen",
      "set_pin": "PIN-code instellen",
      "set_delays": "Vertragingen instellen",
      "failed_pin": "Mislukte PIN-code",
      "locked_out": "Systeemvergrendeling",
      "locked": "Geweigerd (systeem vergrendeld)",
      "command_pin_cancelled": "PIN-code-invoer geannuleerd",
      "history_purge_recoverable": "Geschiedenis gewist",
      "history_cleanup": "Geschiedenis opgeschoond",
      "history_restore": "Geschiedenis hersteld",
      "history_recovery_deleted": "Herstelmomentopname verwijderd",
      "history_settings_update": "Geschiedenisinstellingen bijgewerkt",
      "armed_with_open_sensors": "Ingeschakeld met open sensoren",
      "entry_delay_started": "Ingangsvertraging gestart",
      "configuration_updated": "Configuratie bijgewerkt",
      "configuration_auto_configured": "Sensor automatisch ingesteld",
      "configuration_created": "Configuratie-item aangemaakt",
      "configuration_deleted": "Configuratie-item verwijderd",
      "tag_run": "Tag gebruikt"
    },
    "timeline": {
      "filters": {
        "trigger": "Alarmactivering",
        "trigger_event": "Geactiveerde sensor",
        "sensor": "Sensorgebeurtenis",
        "user": "Inschakelen / uitschakelen",
        "system": "Systeem"
      },
      "types": {
        "trigger": "Alarmactivering",
        "trigger_event": "Geactiveerde sensor",
        "sensor": "Sensorgebeurtenis",
        "user": "Gebruikersactie",
        "system": "Systeemgebeurtenis"
      },
      "openCalendar": "Kalender openen",
      "calendar": "Kalender",
      "noMatchingEvents": "Geen gebeurtenissen komen overeen met de huidige filters.",
      "replay": "Terugspelen",
      "session": "Sessie",
      "details": {
        "mode": "Modus",
        "sensor": "Sensor",
        "events": "Gebeurtenissen",
        "closed": "Gesloten",
        "zone": "Zone",
        "context": "Context",
        "id": "ID",
        "type": "Type",
        "event": "Gebeurtenis",
        "state": "Status",
        "time": "Tijd",
        "user": "Gebruiker",
        "action": "Actie",
        "result": "Resultaat",
        "details": "Details"
      }
    },
    "alarms": {
      "noTriggers": "Nog geen alarmactiveringen vastgelegd.",
      "noSubEvents": "Geen subgebeurtenissen vastgelegd."
    },
    "sensors": {
      "noActivity": "Nog geen sensoractiviteit vastgelegd."
    },
    "users": {
      "noActivity": "Nog geen gebruikersactiviteit vastgelegd.",
      "correctPinLockout": "Juiste PIN-code - vergrendeling afgedwongen",
      "failedAttemptBefore": "{{count}} mislukte poging vóór de juiste code",
      "failedAttemptBefore_one": "{{count}} mislukte poging vóór de juiste code",
      "failedAttemptsBefore": "{{count}} mislukte pogingen vóór de juiste code",
      "failedAttemptsBefore_one": "{{count}} mislukte poging vóór de juiste code",
      "timestamp": "Tijdstempel",
      "userId": "Gebruikers-ID",
      "details": "Details",
      "pinEntered": "PIN-code ingevoerd",
      "digits": "{{count}} cijfers",
      "digits_one": "{{count}} cijfer",
      "note": "Opmerking",
      "validPinRejected": "Geldige PIN-code geweigerd - systeemvergrendeling actief",
      "unknown": "Onbekend",
      "pinFailures": "Foute PIN-codes",
      "episode": "episode {{number}}",
      "attemptSingular": "{{count}} poging",
      "attemptSingular_one": "{{count}} poging",
      "attemptPlural": "{{count}} pogingen",
      "attemptPlural_one": "{{count}} poging",
      "lockedDuration": "vergrendeld {{duration}}",
      "noLockout": "geen vergrendeling",
      "failedAttempts": "Mislukte pogingen",
      "systemLocked": "Systeem vergrendeld",
      "duringLockout": "Tijdens vergrendeling",
      "correctPin": "Juiste PIN-code",
      "accessRejected": "Toegang geweigerd",
      "correctPinBadge": "JUISTE PIN-CODE"
    },
    "heatmap": {
      "noData": "Geen sensorgegevens beschikbaar voor de heatmap.",
      "activeSensors": "Actieve sensoren",
      "events": "Gebeurtenissen",
      "anomalies": "Afwijkingen",
      "days": "{{count}} dagen",
      "days_one": "{{count}} dag",
      "sensor": "Sensor",
      "eventSingular": "{{count}} gebeurtenis",
      "eventSingular_one": "{{count}} gebeurtenis",
      "eventPlural": "{{count}} gebeurtenissen",
      "eventPlural_one": "{{count}} gebeurtenis",
      "noEvents": "geen gebeurtenissen",
      "anomaly": "Afwijking",
      "lastSeen": "Laatst gezien",
      "avgInterval": "Gem. interval",
      "samples": "Steekproeven",
      "pattern": "Patroon",
      "activeDays": "Actieve dagen",
      "totalEvents": "Totaal aantal gebeurtenissen",
      "stateBreakdown": "Verdeling per status",
      "lessThanOneDay": "< 1 dag",
      "avgDays": "{{count}} dagen",
      "avgDays_one": "{{count}} dag",
      "inRange": "{{count}} in bereik",
      "inRange_one": "{{count}} in bereik",
      "activeInRange": "Actief in bereik",
      "trackedAnalytics": "Gevolgde analyses",
      "hiddenRows": "Verborgen rijen",
      "showAllAnalytics": "Alle analyserijen tonen",
      "showAllAnalyticsHelp": "Toon ook gevolgde analyserijen als de sensor in het gekozen bereik geen activiteit had.",
      "hide": "Verbergen",
      "hideFromHeatmap": "Verbergen in heatmap",
      "noActivityInRange": "Geen sensoren hadden activiteit in het gekozen bereik van {{days}} dagen. Gebruik Alle analyserijen tonen om oudere gevolgde sensoren te bekijken.",
      "status": {
        "current": "Huidig",
        "inactive": "Inactief",
        "removed": "Verwijderd",
        "history_only": "Alleen geschiedenis",
        "analytics_only": "Alleen analyses",
        "hidden": "Verborgen"
      }
    },
    "calendar": {
      "previousMonth": "Vorige maand",
      "nextMonth": "Volgende maand",
      "close": "Sluiten",
      "latest": "Laatste",
      "activeDaySingular": "{{count}} actieve dag deze maand",
      "activeDaySingular_one": "{{count}} actieve dag deze maand",
      "activeDayPlural": "{{count}} actieve dagen deze maand",
      "activeDayPlural_one": "{{count}} actieve dag deze maand",
      "noActivityThisMonth": "Geen activiteit deze maand",
      "jumpHere": "{{date}} - ga hierheen",
      "weekdays": {
        "su": "Zo",
        "mo": "Ma",
        "tu": "Di",
        "we": "Wo",
        "th": "Do",
        "fr": "Vr",
        "sa": "Za",
        "mon": "Maa",
        "tue": "Din",
        "wed": "Woe",
        "thu": "Don",
        "fri": "Vri",
        "sat": "Zat",
        "sun": "Zon"
      }
    },
    "replay": {
      "title": "Terugspeelmodus",
      "stop": "Stoppen",
      "noEvents": "Geen gebeurtenissen om terug te spelen."
    },
    "printDialog": {
      "title": "{{title}} afdrukken",
      "description": "Kies de dagen en itemtypen die je wilt opnemen voordat het afdrukvoorbeeld wordt gemaakt.",
      "allDays": "Alle dagen",
      "latest7": "Laatste 7 dagen",
      "latest30": "Laatste 30 dagen",
      "clearDays": "Dagen wissen",
      "allTypes": "Alle {{type}}",
      "clearTypes": "{{type}} wissen",
      "daysHelp": "Beperk het archief tot precies de datums die je op papier wilt.",
      "typesHelp": "Houd alleen de rijcategorieën over die voor dit rapport van belang zijn.",
      "noFilters": "Dit tabblad heeft momenteel geen extra afdrukfilters, dus de hele weergave wordt afgedrukt.",
      "cancel": "Annuleren",
      "print": "Afdrukken",
      "defaultRecentNote": "Standaard de laatste 7 dagen, zodat het afdrukvoorbeeld licht blijft. Schakel over naar alle dagen wanneer je het volledige archief nodig hebt.",
      "allRowsSummary": "Alle rijen van het huidige tabblad",
      "allDaysSummary": "alle dagen",
      "allTypesSummary": "alle itemtypen",
      "unableToPrepare": "Afdrukfilters voorbereiden mislukt",
      "printFailed": "Afdrukken mislukt",
      "noDataForView": "Geen gegevens voor deze weergave.",
      "documentTitle": "Alarmgeschiedenis - {{title}}",
      "eventLog": "RUBISE Home Alarm-gebeurtenislogboek",
      "printed": "Afgedrukt {{time}}",
      "rows": "Rijen: {{count}}",
      "rows_one": "Rijen: {{count}}",
      "footer": "Gegenereerd door het paneel Geschiedenis van RUBISE Home Alarm."
    },
    "printDatasets": {
      "timeline": "Tijdlijn",
      "alarms": "Alarmen",
      "sensors": "Sensoren",
      "users": "Gebruikers",
      "heatmap": "Heatmap ({{days}} dagen)",
      "days": "Dagen",
      "itemTypes": "Itemtypen",
      "timelineItemTypes": "Itemtypen van tijdlijn",
      "alarmItemTypes": "Itemtypen van alarmen",
      "sensorEventTypes": "Typen sensorgebeurtenissen",
      "userActionTypes": "Typen gebruikersacties",
      "daysColumns": "Dagen / kolommen",
      "sensorStatus": "Sensorstatus",
      "triggerSummary": "Samenvatting van activeringen",
      "anomalySensors": "Sensoren met afwijking",
      "activeSensors": "Actieve sensoren",
      "idleSensors": "Inactieve sensoren",
      "statusAnomaly": "Afwijking",
      "statusActive": "Actief",
      "statusIdle": "Inactief"
    },
    "csv": {
      "ts": "Tijdstempel",
      "type": "Type",
      "title": "Titel",
      "start": "Start",
      "mode": "Modus",
      "initialSensor": "Eerste sensor",
      "eventTs": "Tijdstempel gebeurtenis",
      "eventSensor": "Sensor van gebeurtenis",
      "zone": "Zone",
      "context": "Context",
      "day": "Dag",
      "sensorId": "Sensor-ID",
      "sensorName": "Sensornaam",
      "sensorType": "Sensortype",
      "event": "Gebeurtenis",
      "state": "Status",
      "userId": "Gebruikers-ID",
      "userName": "Gebruikersnaam",
      "action": "Actie",
      "result": "Resultaat",
      "details": "Details",
      "time": "Tijd",
      "sensor": "Sensor",
      "id": "ID",
      "total": "Totaal",
      "lastSeen": "Laatst gezien",
      "status": "Status"
    },
    "maintenance": {
      "title": "Onderhoud van geschiedenis",
      "description": "Ruim oude activiteit op, beheer de bewaartermijn en herstel recente onderhoudswijzigingen. De tijdlijn blijft de belangrijkste geschiedenisweergave.",
      "adminPin": "Beheerders-PIN-code",
      "retention": {
        "title": "Bewaarbeleid",
        "description": "Kies hoe lang RUBISE de zichtbare geschiedenis en herstelmomentopnamen bewaart. De bewaartermijn is vergrendeld op 30 dagen of meer, behalve beveiligingsgebeurtenissen: die kun je met -1 voor altijd bewaren.",
        "security": "Bewaardagen voor beveiligingsgebeurtenissen",
        "foreverHint": "Gebruik -1 om beveiligingsgebeurtenissen voor altijd te bewaren. Elke andere waarde wordt op minstens 30 dagen gehouden.",
        "sensorActivity": "Bewaardagen voor sensoractiviteit",
        "heatmap": "Bewaardagen voor heatmapanalyses",
        "recovery": "Dagen voor herstelbare wissing",
        "minimumHelp": "Minimaal 30 dagen.",
        "recoveryHelp": "Minimaal 30 dagen. Herstelmomentopnamen verlopen volgens dit bewaarbeleid en worden hier niet handmatig verwijderd.",
        "flushInterval": "Geschiedenis opslaan elke (seconden)",
        "flushIntervalHelp": "2-60 seconden; standaard 10. Bij stroomuitval kan niet-opgeslagen informatieve geschiedenis verloren gaan. Beveiligingstellers en ontvangstbevestigingen worden direct opgeslagen.",
        "mergeInterval": "Geschiedenis samenvoegen elke (minuten)",
        "mergeIntervalHelp": "1-1440 minuten; standaard 15. Het opslaan van het journaal gaat door tijdens het samenvoegen.",
        "rfLearningHelp": "Deze intervallen gelden ook voor RF-leren. Het bewaarbeleid van de geschiedenis verwijdert geen RF-trainingsgegevens."
      },
      "counts": {
        "visibleEvents": "Zichtbare gebeurtenissen",
        "alarmTriggers": "Alarmactiveringen",
        "sensorActivity": "Sensoractiviteit",
        "sensorProfiles": "Sensorprofielen",
        "visible_events": "Zichtbare gebeurtenissen",
        "activity_days": "Activiteitsdagen",
        "activity_events": "Activiteitsgebeurtenissen",
        "user_activity_days": "Dagen met gebruikersactiviteit",
        "user_events": "Gebruikersgebeurtenissen",
        "alarm_triggers": "Alarmactiveringen",
        "alarm_trigger_events": "Activeringsgebeurtenissen",
        "sensor_stats": "Sensorprofielen",
        "activity_sessions": "Activiteitssessies",
        "heatmap_analytics": "Heatmapanalyses",
        "security_events": "Beveiligingsgebeurtenissen",
        "internalDiagnostics": "Interne diagnostiek"
      },
      "scopes": {
        "sensorActivity": "Sensoractiviteit",
        "sensorActivityHelp": "Verwijdert oude sensoractiviteitsrijen uit Tijdlijn en Sensoren.",
        "heatmapAnalytics": "Heatmapanalyses",
        "heatmapAnalyticsHelp": "Verwijdert oude analyses van sensorprofielen uit de Heatmap.",
        "securityEvents": "Beveiligingsgebeurtenissen",
        "securityEventsHelp": "Omvat alarmactiveringen en auditrijen van gebruikers/beheerders. Gebruik dit alleen voor bewust onderhoud."
      },
      "cleanup": {
        "title": "Opschoonassistent",
        "description": "Bekijk oude records vooraf voordat je opschoont. Voordat er iets wordt verwijderd, wordt een herstelmomentopname gemaakt.",
        "olderThan": "Records verwijderen die ouder zijn dan (dagen)",
        "securityWarning": "Beveiligingsgeschiedenis is gevoelig voor audits. Neem die alleen mee als je bewust oude alarm- en gebruikersrecords wilt opschonen.",
        "confirmSecurity": "Ik begrijp dat deze opschoning beveiligingsgebeurtenissen omvat.",
        "olderThanHelp": "Minimaal 14 dagen. Bekijk eerst het voorbeeld om precies te zien wat er wordt verwijderd.",
        "fullWarning": "Deze opschoning zou alle nu zichtbare Geschiedenis verwijderen. Gebruik dit alleen als je bewust een opschoning wilt die op een volledige wissing lijkt.",
        "confirmFull": "Ik begrijp dat deze opschoning alle nu zichtbare Geschiedenis verwijdert."
      },
      "purge": {
        "title": "Herstelbare wissing",
        "description": "Wis de zichtbare Geschiedenis meteen en bewaar een herstelmomentopname voor de ingestelde hersteltermijn.",
        "warning": "Hiermee verdwijnen de huidige gegevens van het paneel Geschiedenis direct uit beeld. Een herstelmomentopname wordt tijdelijk bewaard, zodat je die via dit tabblad kunt herstellen.",
        "confirm": "Ik begrijp dat hiermee de zichtbare Geschiedenis nu wordt gewist.",
        "confirmHelp": "De herstelmomentopname blijft beschikbaar totdat het bewaarbeleid die laat verlopen.",
        "quotaTitle": "Maandelijkse wissingslimiet",
        "quotaHelp": "Er zijn nog {{remaining}} van {{limit}} herstelbare wissingen over voor {{month}}.",
        "quotaBlocked": "De maandelijkse limiet voor herstelbare wissingen is bereikt. Nieuwe wissingsmomentopnamen zijn geblokkeerd tot volgende maand."
      },
      "preview": {
        "title": "Voorbeeld",
        "cutoff": "{{total}} item(s) zouden worden getroffen voor records ouder dan {{days}} dagen.",
        "total": "{{total}} item(s) zouden worden getroffen."
      },
      "recovery": {
        "title": "Herstelmomentopnamen",
        "description": "Momentopnamen worden gemaakt vóór een herstelbare wissing of opschoning en verlopen automatisch.",
        "snapshotTitle": "Momentopname {{id}}",
        "created": "Gemaakt {{time}}",
        "expires": "Verloopt {{time}}",
        "empty": "Er zijn geen herstelmomentopnamen beschikbaar.",
        "additiveHelp": "Herstellen is aanvullend: herstelde rijen worden samengevoegd met de huidige Geschiedenis, zonder nieuwere vermeldingen te vervangen.",
        "retentionManagedHelp": "Momentopnamen worden alleen door het bewaarbeleid verwijderd, niet via deze onderhoudsinterface."
      },
      "actions": {
        "saveSettings": "Bewaarinstellingen opslaan",
        "previewCleanup": "Voorbeeld van opschoning",
        "runCleanup": "Opschoning uitvoeren",
        "previewPurge": "Voorbeeld van wissing",
        "purgeVisible": "Zichtbare geschiedenis wissen",
        "restoreMerge": "Samenvoegend herstellen",
        "restoreReplace": "Vervangend herstellen",
        "deleteSnapshot": "Momentopname verwijderen",
        "restoreSnapshot": "Momentopname herstellen"
      },
      "messages": {
        "settingsSaved": "Geschiedenisinstellingen opgeslagen.",
        "purgeComplete": "De zichtbare geschiedenis is gewist en herstel is beschikbaar.",
        "cleanupComplete": "Opschoning van de geschiedenis voltooid.",
        "restoreComplete": "Herstelmomentopname hersteld.",
        "snapshotDeleted": "Herstelmomentopname verwijderd.",
        "heatmapSensorUnhidden": "Heatmaprij hersteld."
      },
      "errors": {
        "noHass": "De Home Assistant-API is niet gereed.",
        "loadFailed": "Onderhoudsgegevens van de geschiedenis laden mislukt.",
        "saveFailed": "Geschiedenisinstellingen opslaan mislukt.",
        "previewFailed": "Voorbeeld van onderhoudsactie mislukt.",
        "purgeFailed": "Zichtbare geschiedenis wissen mislukt.",
        "cleanupFailed": "Opschoning uitvoeren mislukt.",
        "restoreFailed": "Herstelmomentopname herstellen mislukt.",
        "deleteFailed": "Herstelmomentopname verwijderen mislukt.",
        "heatmapDisplayFailed": "Heatmapweergave-instellingen bijwerken mislukt."
      },
      "adminPinAction": "Beheerders-PIN-code voor beveiligde acties",
      "adminPinActionHelp": "Vereist om instellingen op te slaan, opschoning uit te voeren, zichtbare geschiedenis te wissen of momentopnamen te herstellen. Voor voorbeeldweergaven is geen PIN-code nodig.",
      "pinRequired": "Voer een beheerders-PIN-code in om deze beveiligde actie uit te voeren.",
      "heatmapDisplay": {
        "title": "Heatmapweergave",
        "description": "Beheer welke analyserijen in de Heatmap verschijnen, zonder geschiedenis of sensoranalyses te verwijderen.",
        "explanation": "De Heatmap toont nu standaard sensoren met activiteit in het gekozen bereik. Verborgen rijen zijn alleen uit de weergave verborgen; alarmgeschiedenis en heatmapanalyses blijven beschikbaar totdat de opschoning volgens de bewaartermijn ze verwijdert.",
        "analyticsRetentionHelp": "De bewaartermijn van heatmapanalyses wordt bepaald door het bewaarbeleid hierboven en staat los van het Heatmap-bereik van 7/14/30 dagen.",
        "hiddenTitle": "Verborgen heatmaprijen",
        "hiddenEmpty": "Er zijn geen heatmaprijen verborgen.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Zichtbaar maken"
      }
    },
    "appearancePreview": {
      "alarm": "Alarmactivering",
      "sensor": "Sensoractiviteit",
      "user": "Gebruikersactie",
      "title": "Voorbeeld van weergave"
    },
    "eventColorModes": {
      "themed": "Gekozen thema volgen",
      "semantic": "Categoriekleuren behouden"
    },
    "appearance": "Weergave",
    "themeFamily": "Kleurthema",
    "navigation": "Geschiedenisweergave",
    "eventColors": "Gebeurteniskleuren",
    "search": "Geschiedenis doorzoeken",
    "colorMode": "Lichte en donkere modus",
    "appearanceDescriptions": {
      "semantic": "Behoudt aparte kleuren voor alarm, sensor en gebruiker, zodat gebeurteniscategorieën meteen herkenbaar blijven.",
      "themed": "Gebruikt het gekozen kleurthema voor gebeurtenisaccenten, met behoud van labels, pictogrammen en toegankelijke tekst.",
      "family": "Wijzigt paneeloppervlakken, randen, accenten, grafieken en geselecteerde bedieningselementen zonder de betekenis van gebeurtenissen te veranderen."
    },
    "searchPlaceholder": "Zoek op namen, acties, sensoren, modi en resultaten"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 Alarm geactiveerd",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm ingeschakeld",
      "message": "Modus: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm ingeschakeld",
      "message": "{{user_name}} heeft het alarm ingeschakeld · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm uitgeschakeld",
      "message": "Systeem uitgeschakeld"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm uitgeschakeld",
      "message": "{{user_name}} heeft het alarm uitgeschakeld"
    },
    "failed_pin": {
      "title": "⚠️ Mislukte PIN-codepoging",
      "message": "Mogelijk onbevoegde toegang"
    },
    "locked_out": {
      "title": "🔒 Systeem vergrendeld",
      "message": "Te veel pogingen. Vergrendeld voor {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "SOS- / dwangmelding",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensor stil",
      "message": "{{sensor}} is {{days}} dagen inactief"
    },
    "sensor_alert": {
      "title": "⚠️ Sensormelding",
      "message": "{{sensor}} heeft activiteit gedetecteerd"
    },
    "sensor_alert_open": {
      "title": "⚠️ Sensormelding",
      "message": "{{sensor_name}} is geopend"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Sensormelding",
      "message": "{{sensor_name}} heeft beweging gedetecteerd"
    },
    "sensor_alert_water": {
      "title": "⚠️ Sensormelding",
      "message": "{{sensor_name}} heeft water gedetecteerd"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Sensormelding",
      "message": "{{sensor_name}} heeft rook gedetecteerd"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Sensormelding",
      "message": "{{sensor_name}} heeft gas gedetecteerd"
    },
    "sensor_alert_test": {
      "title": "🧪 Testmelding",
      "message": "Test van {{rule_name}}. Het alarm is niet geactiveerd."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm nog steeds actief",
      "message": "Het alarm is al {{duration_text}} actief."
    },
    "alarm_escalation": {
      "title": "Alarmescalatie",
      "message": "Het alarm is na {{duration_text}} nog steeds actief."
    },
    "sos_escalation": {
      "title": "SOS-escalatie",
      "message": "Een SOS- / dwangincident is na {{duration_text}} nog steeds actief."
    },
    "duress_escalation": {
      "title": "SOS-escalatie",
      "message": "Een SOS- / dwangincident is na {{duration_text}} nog steeds actief."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm geactiveerd",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS-noodgeval actief",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS-noodgeval actief",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Uitschakelen geaccepteerd",
      "message": "Het alarm is uitgeschakeld via de meldingsactie."
    },
    "alarm_action_disarm_rejected": {
      "title": "Uitschakelen geweigerd",
      "message": "Het alarm kon niet worden uitgeschakeld via de meldingsactie."
    },
    "sos_action_clear_accepted": {
      "title": "SOS afgesloten",
      "message": "Het SOS-incident is afgesloten."
    },
    "sos_action_clear_rejected": {
      "title": "SOS afsluiten geweigerd",
      "message": "Het SOS-incident kon niet worden afgesloten."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS bevestigd",
      "message": "Het SOS-incident is bevestigd. Sluit het af zodra het noodgeval is opgelost."
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS bevestigen geweigerd",
      "message": "Het SOS-incident kon niet worden bevestigd."
    },
    "notification_action_expired": {
      "title": "Actie verlopen",
      "message": "Deze meldingsactie zonder PIN-code is verlopen. Open RUBISE Home Alarm voor de actuele status."
    },
    "notification_action_no_longer_applies": {
      "title": "Actie is niet meer van toepassing",
      "message": "Deze meldingsactie komt niet meer overeen met de huidige alarm- of incidentstatus."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm nog steeds geactiveerd",
      "message": "Het alarm is al {{duration_text}} geactiveerd. Laatste sensor: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm nog steeds geactiveerd",
      "message": "Het alarm is al {{duration_text}} geactiveerd. Laatste sensor: {{sensor}}."
    },
    "sos_still_active_reminder": {
      "title": "SOS-incident nog steeds actief",
      "message": "Incident {{incident_id}} is al {{duration_text}} actief."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS-incident nog steeds actief",
      "message": "Incident {{incident_id}} is al {{duration_text}} actief."
    },
    "duress_still_active_reminder": {
      "title": "SOS-incident nog steeds actief",
      "message": "Incident {{incident_id}} is al {{duration_text}} actief."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS-incident nog steeds actief",
      "message": "Incident {{incident_id}} is al {{duration_text}} actief."
    },
    "entry_delay_started": {
      "title": "Ingangsvertraging gestart",
      "message": "{{sensor_name}} is geopend terwijl {{alarm_state_label}}. Schakel uit binnen {{remaining_text}} om het alarm te voorkomen."
    },
    "entry_delay_started_actionable": {
      "title": "Ingangsvertraging gestart",
      "message": "{{sensor_name}} is geopend terwijl {{alarm_state_label}}. Schakel uit binnen {{remaining_text}} om het alarm te voorkomen."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Ingangsvertraging uitgeschakeld",
      "message": "De waarschuwing voor de ingangsvertraging is uitgeschakeld."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Uitschakelen tijdens ingangsvertraging geweigerd",
      "message": "De waarschuwing voor de ingangsvertraging kon niet worden uitgeschakeld via de meldingsactie."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Snel inschakelen beschikbaar",
      "message": "{{departure_entity_name}} heeft Thuis verlaten. Tik om het alarm in te schakelen in {{mode_label}}."
    },
    "smart_arm_confirmation": {
      "title": "Het alarm inschakelen?",
      "message": "{{rule_name}} vraagt om het alarm in te schakelen in {{mode_label}}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm ingeschakeld {{mode_label}}",
      "message": "Alarm ingeschakeld door vertrek van de telefoon om {{time}}, nadat {{departure_subjects}} was vertrokken."
    },
    "phone_departure_arm_blocked": {
      "title": "Inschakelverzoek niet toegepast",
      "message": "Het alarm is al ingeschakeld in {{current_mode}}. Schakel uit en schakel opnieuw in om de modus te wijzigen."
    },
    "phone_departure_arm_failed": {
      "title": "Inschakelen bij vertrek mislukt",
      "message": "{{mode_label}} kon na vertrek niet worden aangevraagd. Reden: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "Inschakelen bij vertrek overgeslagen",
      "message": "{{profile_name}} heeft geen inschakeling aangevraagd. Reden: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Inschakelverzoek niet toegepast",
      "message": "Het alarm is al ingeschakeld in {{current_mode}}. Schakel uit en schakel opnieuw in om de modus te wijzigen."
    },
    "sensor_battery_low": {
      "title": "🪫 Batterij bijna leeg",
      "message": "De batterij van {{sensor}} is bijna leeg"
    },
    "sensor_offline": {
      "title": "📴 Sensor offline",
      "message": "{{sensor}} meldt zich niet meer"
    },
    "sensor_tamper": {
      "title": "⚠️ Sensorsabotage",
      "message": "{{sensor}} meldt sabotage"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirene tot zwijgen gebracht",
      "message": "De sirene is tot zwijgen gebracht. Het alarm is nog steeds geactiveerd."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirene niet tot zwijgen gebracht",
      "message": "De sirene kon niet via de meldingsactie tot zwijgen worden gebracht."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Ingeschakeld met open sensoren",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Kaartgrootte",
        "description": "Schaal de alarmkaart van Overzicht voor dashboards, tablets of wandpanelen.",
        "custom": "Eigen grootte",
        "percent": "{{value}}%"
      },
      "sos": {
        "title": "Weergave van SOS / dwang",
        "description": "Bepaal hoe de Slimme alarmkaart actieve noodincidenten toont. Stille dwang blijft verborgen, tenzij je dit expliciet inschakelt.",
        "showSosIncidents": {
          "label": "SOS-incidenten tonen",
          "description": "Toon zichtbare SOS- of luide paniekincidenten op de kaart."
        },
        "showDuressIncidents": {
          "label": "Dwangincidenten tonen",
          "description": "Toon stille dwangincidenten op deze kaart. Laat dit uit voor gedeelde of openbare dashboards."
        },
        "showButton": {
          "label": "Zichtbare SOS-knop tonen",
          "description": "Voegt een SOS-knop toe die je ingedrukt moet houden om te bevestigen. Standaard uitgeschakeld om onbedoelde paniekacties te voorkomen."
        },
        "holdSeconds": {
          "label": "Houdtijd van de SOS-knop",
          "description": "Hoe lang de zichtbare SOS-knop ingedrukt moet blijven voordat de bevestiging verschijnt."
        },
        "showAcknowledge": {
          "label": "Actie Bevestigen tonen",
          "description": "Laat de kaart actieve incidenten bevestigen wanneer het beleid van de backend dat toestaat."
        },
        "showClear": {
          "label": "Actie Afsluiten tonen",
          "description": "Laat de kaart actieve incidenten afsluiten wanneer het beleid van de backend dat toestaat."
        }
      }
    },
    "editor": {
      "size": "Kaartgrootte",
      "custom": "Aangepast",
      "customSize": "Eigen grootte",
      "theme": "Thema",
      "matchThemeElements": "Bedieningselementen aan thema aanpassen",
      "themeGlow": "Gloed van het thema",
      "everyday": "Dagelijks",
      "appearance": "Uiterlijk",
      "changed": "Gewijzigd",
      "showHeaderIcon": "Koptekstpictogram tonen",
      "pinTakeoverEnabled": "Scherm voor PIN-bevestiging",
      "pinTakeoverTimeout": "Time-out voor PIN-bevestiging",
      "keypadButtonSize": "Grootte van de toetsen",
      "keypadDensity": "Afstand tussen toetsen",
      "advancedKeypad": "Opties voor codepaneel",
      "keypadMode": "Gedrag van het codepaneel",
      "activeSensorLimit": "Getoonde actieve sensoren",
      "recentActivityLimit": "Getoonde recente activiteit",
      "general": "Algemeen",
      "entity": "Entiteit",
      "name": "Naam",
      "content": "Inhoud",
      "keypadPin": "Codepaneel en PIN",
      "feedback": "Feedback"
    },
    "keypad": {
      "size": {
        "auto": "Auto",
        "small": "Klein",
        "medium": "Gemiddeld",
        "large": "Groot",
        "xl": "Extra groot",
        "custom": "Aangepast"
      },
      "density": {
        "compact": "Compact",
        "balanced": "Gebalanceerd",
        "comfortable": "Ruim"
      }
    },
    "takeover": {
      "title": "Opdracht bevestigen",
      "prompt": "Voer een geldige PIN-code in om {{action}} te bevestigen.",
      "cancel": "Annuleren",
      "ok": "OK",
      "timeout": "Annuleert over {{seconds}}s",
      "accepted": "Opdracht geaccepteerd",
      "cancelled": "Invoer van PIN-code geannuleerd",
      "expired": "Time-out bij invoer van PIN-code",
      "invalidPin": "Ongeldige PIN-code",
      "lockedOut": "Geblokkeerd",
      "commandRejected": "Opdracht geweigerd"
    },
    "layouts": {
      "monitorLabel": "Sensormonitor",
      "recentCount": "{{count}} recent",
      "recentCount_one": "{{count}} recent"
    },
    "sos": {
      "title": "SOS-incident actief",
      "duressTitle": "Noodincident actief",
      "active": "Actief",
      "acknowledged": "Bevestigd",
      "activeFor": "{{time}} actief",
      "source": "Bron: {{source}}",
      "acknowledge": "Bevestigen",
      "acknowledgeWithPin": "Bevestigen met PIN-code",
      "clear": "Afsluiten",
      "clearWithPin": "Afsluiten met PIN-code",
      "acknowledgeCommand": "SOS-incident bevestigen",
      "clearCommand": "SOS-incident afsluiten",
      "noActiveIncident": "Geen actief SOS-incident",
      "button": "SOS",
      "buttonAria": "Ingedrukt houden om SOS-noodmelding te starten",
      "buttonHold": "{{seconds}}s ingedrukt houden",
      "behaviors": {
        "silent_duress": "Stille dwang",
        "silent_disarm": "Stille dwang",
        "loud_panic": "Luide paniek",
        "incident_only": "Alleen incident",
        "trigger_alarm": "Alarm activeren",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "Laatste activiteit:",
      "lastActivityShortLabel": "Laatste:"
    },
    "more": {
      "showAll": "Alles tonen",
      "back": "Terug",
      "close": "Sluiten",
      "recentActivityTitle": "Recente activiteit",
      "activeSensorsTitle": "Actieve sensoren",
      "count": "{{count}} items",
      "count_one": "{{count}} item"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "Activiteitstijd",
        "elapsed": "Hoe lang geleden",
        "clock": "Kloktijd",
        "both": "Beide"
      },
      "moreViewMode": {
        "label": "Weergave van meer details",
        "takeover": "Kaartscherm",
        "dialog": "Pop-up"
      },
      "iconUrl": {
        "label": "URL van eigen pictogram",
        "description": "Optionele afbeeldings-URL. Als die niet beschikbaar is, wordt het RUBISE-embleem gebruikt."
      },
      "hiddenAction": {
        "title": "Verborgen actie",
        "enabled": "Verborgen actie inschakelen",
        "description": "Optioneel verborgen gebaar voor nood-/SOS-acties zonder zichtbare SOS-knop.",
        "gesture": "Gebaar",
        "gestures": {
          "disabled": "Uitgeschakeld",
          "cornerTopLeft": "Linkerbovenhoek ingedrukt houden",
          "cornerTopRight": "Rechterbovenhoek ingedrukt houden",
          "cornerBottomLeft": "Linkerbenedenhoek ingedrukt houden",
          "cornerBottomRight": "Rechterbenedenhoek ingedrukt houden",
          "holdDisarm": "Uitschakelen ingedrukt houden",
          "holdPinButton": "Toets van het codepaneel ingedrukt houden"
        },
        "holdSeconds": "Duur van ingedrukt houden",
        "pinButton": "Toets van het codepaneel",
        "confirm": "Bevestiging vereisen",
        "disarmWarning": "Als Uitschakelen om PIN-codebevestiging vraagt, stel dan als reserve een gebaar met een toets van het codepaneel in."
      }
    },
    "hiddenAction": {
      "ready": "Actie gereed",
      "confirm": "Bevestigen",
      "cancel": "Annuleren",
      "sent": "Actie verzonden",
      "failed": "Actie mislukt",
      "prompt": "Bevestig deze actie of annuleer."
    },
    "credentialAuth": {
      "ready": "{{user}} is geverifieerd",
      "nextAction": "De volgende toegestane inschakel- of uitschakelactie gebruikt dit toegangsmiddel."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Slimme RUBISE Home Alarm-kaart",
      "description": "Registreer de aangepaste kaartresource van RUBISE en start Home Assistant daarna opnieuw op of laad het opnieuw voordat je de kaart aan je dashboard toevoegt.",
      "resource": {
        "title": "Kaartresource",
        "register": "Slimme-kaartresource registreren",
        "check": "Resource controleren",
        "installed": "Geïnstalleerd",
        "missing": "Ontbreekt",
        "reloadRequired": "Geregistreerd",
        "manualRequired": "Handmatige installatie vereist",
        "unknown": "Onbekend",
        "registered": "Geregistreerd",
        "refreshNotice": "Resource geregistreerd. Start Home Assistant opnieuw op of laad het opnieuw voordat je de RUBISE-kaart in de dashboardeditor toevoegt.",
        "reloadNotice": "Start Home Assistant opnieuw op of laad het opnieuw voordat je de RUBISE-kaart in de dashboardeditor toevoegt.",
        "refreshHelp": "Als de kaart niet in de kaartkiezer verschijnt, start Home Assistant dan opnieuw op of laad het opnieuw en open daarna de dashboardeditor opnieuw.",
        "refreshButton": "Home Assistant opnieuw laden",
        "refreshConfirm": "Home Assistant nu opnieuw laden? Niet-opgeslagen dashboardwijzigingen kunnen verloren gaan."
      },
      "suggestions": {
        "title": "Installatiesuggesties",
        "expert": {
          "title": "Expert",
          "description": "Registreer de kaartresource en voeg de kaart daarna handmatig toe aan een willekeurig dashboard."
        },
        "recommended": {
          "title": "Aanbevolen",
          "description": "Gebruik de slimme RUBISE-kaart als je hoofdalarmkaart. Voeg hem na het registreren van de resource handmatig toe aan Overzicht. Je kunt de standaard alarmkaart van Home Assistant zelf verwijderen of verbergen als je maar één zichtbare kaart wilt."
        },
        "compatibility": {
          "title": "Compatibiliteit",
          "description": "Gebruik beide kaarten. Laat de standaard alarmkaart van Home Assistant zichtbaar en voeg de slimme RUBISE-kaart ernaast toe."
        }
      },
      "manual": {
        "title": "Handmatige kaartinstallatie",
        "subtitle": "Resource-URL en voorbeeld-YAML voor geavanceerde/handmatige installatie.",
        "resourceUrl": "Resource-URL",
        "resourceType": "Resourcetype",
        "module": "JavaScript-module",
        "cardYaml": "Kaart-YAML",
        "copyResource": "Resource-URL kopiëren",
        "copyYaml": "Kaart-YAML kopiëren",
        "copied": "Gekopieerd"
      }
    },
    "header": {
      "title": "Alarmkaart",
      "description": "Registreer de RUBISE-kaartresource, start Home Assistant opnieuw op of laad het opnieuw, en voeg daarna elke RUBISE-kaart toe en configureer hem in de kaarteditor van het dashboard.",
      "guidance": "Elke dashboardkaart kan een eigen indeling, grootte, thema, codepaneelgedrag en sensorweergave hebben. Instellingen per kaart hebben voorrang."
    }
  },
  "notificationsHelp": {
    "sections": {
      "escalation": "Escalatie",
      "rules": "Regels",
      "groups": "Groepen",
      "general": "Algemeen",
      "devices": "Apparaten",
      "quickSetup": "Volledige installatie",
      "troubleshooting": "Problemen oplossen",
      "history": "Meldingsgeschiedenis",
      "security": "Privacy en beveiliging",
      "overview": "Hoe meldingen werken",
      "reminders": "Herinneringen bij blijvende activering",
      "actionable": "Actiemeldingen",
      "editor": "Berichteneditor",
      "testing": "Testchecklist",
      "transports": "Bestemmingstypen en compatibiliteit"
    },
    "tab": "Help",
    "copy": "Kopiëren",
    "historyResults": {
      "skipped": {
        "title": "Overgeslagen",
        "description": "RUBISE heeft deze bestemming bewust niet verstuurd omdat die was uitgeschakeld, leeg, gefilterd, ontdubbeld of vervangen."
      },
      "accepted": {
        "title": "Geaccepteerd",
        "description": "Home Assistant heeft de notify-service-aanroep voltooid. Dit bewijst niet dat de telefoon het toonde of dat iemand het las."
      },
      "interrupted": {
        "title": "Onderbroken",
        "description": "RUBISE is opnieuw gestart of opnieuw geladen voordat de uitkomst bekend was."
      },
      "pending": {
        "description": "Het verzoek is gestart, maar heeft nog geen definitieve serviceuitkomst.",
        "title": "In behandeling"
      },
      "failed": {
        "description": "RUBISE heeft het verzoek geprobeerd, maar het is mislukt of verlopen. De uitleg is opgeschoond.",
        "title": "Mislukt"
      }
    },
    "content": {
      "escalationEventTitle": "Home Assistant-gebeurtenis",
      "placeholderTitle": "Variabelen",
      "groupsPurposeTitle": "Waarom groepen gebruiken",
      "ruleSeverityTitle": "Ernst van gebeurtenis",
      "timerModeTitle": "Timerherinnering",
      "alarmEscalationTitle": "Alarmescalatie",
      "severityTitle": "Gedrag per ernst",
      "escalationTargetsTitle": "Aanvullende bestemmingen",
      "actionableOptionalTitle": "Bewust optioneel",
      "compatibilityTitle": "Compatibiliteitsmodus",
      "clearReplaceTitle": "Wissen en dan vervangen",
      "languageTemplatesTitle": "Taalsjablonen",
      "rulesPurposeTitle": "Routeringsregels voor gebeurtenissen",
      "generalEnableTitle": "Meldingen inschakelen",
      "groupResolutionTitle": "Uitbreiding per apparaat",
      "activityGatedTitle": "Nieuwe activiteit vereisen",
      "replaceIncidentTitle": "Vervangen per incident",
      "deviceLanguageTitle": "Taal van meldingen",
      "platformTitle": "Platformmogelijkheden",
      "sosActionsTitle": "Acties voor SOS-incidenten",
      "currentRegistryTitle": "Huidig gebeurtenisregister",
      "noPinActionsTitle": "Acties zonder PIN-code",
      "validationTitle": "Voorbeeld en validatie",
      "historyRetentionTitle": "Bewaartermijn en wissen",
      "generalShortcutsTitle": "Snelkoppelingen naar configuratie",
      "writingTitle": "Nuttige berichten schrijven",
      "emptyGroupTitle": "Lege of uitgeschakelde groepen",
      "reminderRepeatTitle": "Herhaling en maximaal aantal",
      "defaultModeTitle": "Standaardmodus voor meldingen",
      "deliveryOrderTitle": "Volgorde voor het bepalen van gedrag",
      "deviceTemplatesTitle": "Apparaatspecifieke sjablonen",
      "sharedEngineTitle": "Eén gedeelde verzendengine",
      "volumeOverrideTitle": "Volume en apparaatoverschrijving",
      "sosEscalationTitle": "Escalatie bij SOS en dwang",
      "historyGroupsTitle": "Groepen en bepaalde apparaten",
      "historyDismissedTitle": "Gebeurtenissen voor ontvangen en gewist",
      "historyPrivacyTitle": "Berichtvoorbeeld en privacy",
      "earlyActivityTitle": "Activiteit vóór het interval",
      "disarmActionTitle": "Uitschakelen en PIN-codeverificatie",
      "receiptTitle": "Ontvangstbeleid van de Companion App",
      "durableActionsTitle": "Duurzame acties met PIN-code",
      "deliveryKeysTitle": "Beschikbare sleutels voor verzendgedrag",
      "ruleTargetsTitle": "Bestemmingen en bescherming tegen duplicaten",
      "deviceIdentityTitle": "Identiteit en transport van de bestemming",
      "editorReceiptTitle": "Overschrijving van ontvangstbeleid",
      "groupHistoryTitle": "Geschiedenis na configuratiewijzigingen",
      "receiptKeysTitle": "Beschikbare sleutels voor ontvangstbeleid",
      "historyReceiptsTitle": "Serviceacceptatie versus ontvangst",
      "deviceLanguageBody": "Elk apparaat kan een eigen taal ontvangen, los van de taal van het paneel.",
      "compatibilityBody": "Verstuur levenscyclusberichten apart voor apparaten met beperkte ondersteuning voor vervanging.",
      "groupsPurposeBody": "Groepen bieden herbruikbare ontvangerssets, zoals beheerders of noodcontacten.",
      "historyGroupsBody": "Een groepsverzending maakt één record per bepaald apparaat en behoudt de oorspronkelijke route.",
      "escalationTargetsBody": "Escalatiebestemmingen worden na de vertraging gecontacteerd en vervangen de directe gebeurtenisbestemmingen niet.",
      "openRubiseBody": "RUBISE openen navigeert naar het relevante paneel. Het wijzigt zelf de alarm- of incidentstatus niet.",
      "activityGatedBody": "Een herinnering wordt pas verstuurd na kwalificerende nieuwe sensoractiviteit terwijl het alarm geactiveerd blijft.",
      "ruleSeverityBody": "De ernst beïnvloedt het apparaatgedrag, tenzij er een specifiekere gebeurtenis- of Berichteneditor-overschrijving bestaat.",
      "actionableOptionalBody": "Een melding kan informatief blijven. Schakel acties alleen in waar bediening op afstand gepast is.",
      "templateFallbackDiagram": "apparaatoverschrijving\n  -> overschrijving van gebeurtenis per taal\n  -> basissjabloon van gebeurtenis\n  -> veilige ingebouwde terugvaloptie",
      "escalationEventBody": "Een optionele gebeurtenis laat geavanceerde automatiseringen reageren. Gebruik een vaste naam en vermijd geheimen in payloads.",
      "sosActionsBody": "Acties om SOS te bevestigen of af te sluiten gebruiken het beleid voor incidentbeheer en het ingestelde autorisatiepad.",
      "clearReplaceBody": "Wis de vorige weergave voordat je de nieuwere fase verstuurt, zonder duurzame acties of geschiedenis ongeldig te maken.",
      "deviceTemplatesBody": "Een apparaatoverschrijving kan één eindpunt specialiseren. Houd overschrijvingen zeldzaam, zodat gedeelde formuleringen beheersbaar blijven.",
      "ruleTemplateDifferenceBody": "Regels bepalen wie een gebeurtenis ontvangt. De Berichteneditor bepaalt wat zij te zien krijgen en kan het verzendgedrag overschrijven.",
      "rulesPurposeBody": "Regels bepalen welke apparaten of groepen elke gestructureerde gebeurtenis ontvangen. Ze vergelijken niet met gerenderde berichttitels.",
      "disarmActionBody": "Uitschakelen met PIN-code beveiliging opent de beveiligde RUBISE-flow. PIN-codes worden nooit opgeslagen in sjablonen of de Meldingsgeschiedenis.",
      "validationBody": "Bekijk een voorbeeld van elke taal en test het beoogde apparaat, lange namen, actielabels, ernst, gedrag en ontvangstbevestigingen.",
      "historyRetentionBody": "Wissen verwijdert alleen verzendrecords van meldingen, niet de Alarmgeschiedenis, SOS-geschiedenis, configuratie of incidenten.",
      "noPinActionsBody": "Acties zonder PIN-code vereisen expliciete configuratie en een beperkte reikwijdte; ze mogen geen herbruikbare permanente bediening worden.",
      "replaceIncidentBody": "Een hogere levenscyclusfase kan een eerdere fase visueel vervangen. Alarm geactiveerd moet nieuwer blijven dan Ingangsvertraging.",
      "escalationSafety": "Escalatie kan extra mensen waarschuwen of de SOS-status onthullen. Test vertragingen, herhaallimieten, ontvangers en luisteraars.",
      "historyDismissedBody": "Ondersteunde tijdstempels voor ontvangen en gewist zijn bewijs van interactie met het apparaat. Gewist kan wegvegen of vervanging betekenen.",
      "groupHistoryBody": "Geschiedenis bewaart veilige momentopnamen van bestemmings- en groepsnamen gedurende de bewaartermijn, zonder servicegegevens te bewaren.",
      "placeholderBody": "Gebruik alleen variabelen die voor de gebeurtenis zijn vermeld. Test ontbrekende optionele context in plaats van stilzwijgend niet-verwante gegevens in te voegen.",
      "quickSetupIntro": "Voer deze stappen in volgorde uit voor een voorspelbare eerste installatie. Test elke laag voordat je escalatie of apparaatoverschrijvingen toevoegt.",
      "alarmEscalationBody": "Stel de vertraging, ernst, aanvullende bestemmingen, optionele gebeurtenis, herhaalinterval en het maximale aantal herhalingen in voor onopgeloste alarmen.",
      "sosEscalationBody": "SOS-escalatie staat los van de rest. Stille dwang kan de noodstatus onthullen, dus kies vertrouwde bestemmingen en test de werkwijze.",
      "editorDeliveryBody": "Overnemen behoudt het normale gedrag. Expliciet Stil, Trillen of Geluid overschrijft dat gebeurtenissjabloon en wordt in de geschiedenis vastgelegd.",
      "escalationIntro": "Escalatie wordt alleen uitgevoerd als een alarm of SOS-incident na de ingestelde vertraging onopgelost blijft. Directe bestemmingen worden eerst gewaarschuwd.",
      "testingIntro": "Test van eenvoudige verzending tot levenscyclusgedrag. Een basistest bewijst geen alarmroutering, overschrijvingen, acties of ontvangstbevestigingen.",
      "emptyGroupBody": "Een groep zonder ingeschakelde bestemmingen kan niets verzenden. RUBISE legt een veilig resultaat 'overgeslagen' vast en verzint geen terugvalontvanger.",
      "historyIntro": "Meldingsgeschiedenis is een operationeel logboek met korte bewaartermijn dat uitlegt waarom RUBISE een bestemming koos en wat het kon verifiëren.",
      "deviceIdentityBody": "Kies de exacte gedetecteerde bestemming of identificatie voor het eindpunt. Een vriendelijke RUBISE-naam is slechts een label; de verzending gebruikt het opgeslagen bestemmingstype en de transportidentificatie.",
      "severityBody": "Info, Waarschuwing, Kritiek en Noodgeval kunnen leiden tot stil, trillen of geluid. Expliciete overschrijvingen in de Berichteneditor gaan voor.",
      "generalShortcutsBody": "Gebruik de snelkoppelingen onder Algemeen om direct naar verwante instellingen te gaan. Bij het wisselen van tabblad blijven concepten die Meldingen al bevat behouden.",
      "reminderRepeatBody": "De herhaaltiming bepaalt latere herinneringen. Een maximum beperkt het aantal verzendingen; nul kan doorgaan tot het is opgelost, mits de interface dat gedrag vermeldt.",
      "actionableIntro": "Actiemeldingen voegen opdrachten toe, zoals Uitschakelen of RUBISE openen. Verzoeken doorlopen nog steeds de RUBISE-autorisatie en statuscontroles.",
      "timerModeBody": "Als nieuwe activiteit niet vereist is, herinnert het systeem op het ingestelde interval. De kern van het bericht blijft hoe lang het alarm al geactiveerd is.",
      "actionSecurityWarning": "Behandel actiemeldingen als afstandsbedieningen. Geef de voorkeur aan PIN-codebeveiliging, vertrouwde apparaten en de minst krachtige set acties die nodig is.",
      "languageTemplatesBody": "Bewerk één gebeurtenis en taal tegelijk. De apparaattaal bepaalt de gerenderde catalogus en ontbrekende eigen tekst volgt de terugvalketen.",
      "reminderEscalationBody": "Herinneringen houden de huidige ontvangers op de hoogte. Escalatie kan na een extra vertraging aanvullende ontvangers contacteren of een automatiseringsgebeurtenis activeren.",
      "writingBody": "Begin met het feit uit de levenscyclus, daarna bron en timing. Bij herinneringen is de alarmduur het belangrijkste en de sensoractiviteit aanvullende context.",
      "historyReceiptsBody": "Geaccepteerd betekent dat Home Assistant de service-aanroep heeft voltooid. Bevestigd door Companion betekent dat een gecorreleerde appgebeurtenis is binnengekomen. Geen van beide bewijst dat iemand het heeft gelezen.",
      "platformBody": "Android en iOS verschillen in kanalen, vervanging, ontvangstbevestigingen en acties. RUBISE past ondersteunde veilige velden toe en houdt de routering consistent.",
      "editorIntro": "De Berichteneditor past titels, teksten, gedrag, ontvangstbeleid en acties van geregistreerde gebeurtenissen aan, zonder routeringsregels te wijzigen.",
      "earlyActivityBody": "Activiteit kan worden waargenomen voordat een herinnering aan de beurt is. De engine wacht op de ingestelde timingpoort in plaats van ongecontroleerde duplicaten te sturen.",
      "editorReceiptBody": "Overnemen gebruikt het apparaatbeleid. Ontvangstbevestiging aanvragen vraagt ondersteunde Companion Apps om correlatiegebeurtenissen. Niet aangevraagd voorkomt wachten.",
      "globalDisableWarning": "Het uitschakelen van meldingen kan waarschuwings- en bedieningspaden op afstand verwijderen. Controleer lokale sirenes en panelen afzonderlijk voordat je op deze installatie vertrouwt.",
      "overrideWarning": "Een overschrijving van geluid of volume kan de gebruikelijke volume- of focusinstellingen van een telefoon omzeilen. Bewaar dit voor bewust gekozen urgente paden en test elk apparaat.",
      "durableActionsBody": "Een nieuwere melding of visuele vervanging maakt een oudere actie met PIN-code niet ongeldig. Een geldige PIN-code en de huidige status bepalen het resultaat.",
      "volumeOverrideBody": "Platformspecifieke overschrijvingspayloads kunnen het gewone geluidsgedrag van de telefoon omzeilen voor geselecteerde ernstniveaus. De ondersteuning verschilt per besturingssysteem en appversie.",
      "securityIntro": "Meldingen kunnen de status van het huishouden onthullen en bediening op afstand bieden. Pas het principe van minimale rechten toe op ontvangers, acties, voorbeelden en urgente overschrijvingen.",
      "historyPrivacyBody": "Het opslaan van voorbeelden staat standaard uit. PIN-codes, actietokens, toegangsgegevens, tag-ID's, coördinaten, servicegeheimen en ruwe payloads mogen nooit worden opgeslagen.",
      "deliveryOrderBody": "RUBISE bepaalt eerst een expliciete overschrijving in de Berichteneditor, daarna het beleid voor gebeurtenissen en de alarmstroom, vervolgens het gedrag per ernst en ten slotte de apparaatstandaard.",
      "remindersIntro": "Herinneringen bij blijvende activering melden dat een alarm geactiveerd blijft. Ze staan los van de eerste melding Alarm geactiveerd en van meldingen die alleen van een sensor komen.",
      "ruleTargetsBody": "Selecteer alleen ontvangers die de gebeurtenis nodig hebben. Directe apparaten en groepen kunnen naar hetzelfde eindpunt leiden; de routering past bescherming tegen duplicaten toe per gebeurtenis en bestemming.",
      "groupResolutionBody": "Bij het verzenden wordt een groep uitgebreid tot de ingeschakelde apparaten. Elke bestemming krijgt een eigen taal, eigen gedrag, eigen service-aanroep en eigen Geschiedenis-record, waarbij de groepsroute behouden blijft.",
      "defaultModeBody": "Alarmactiveringen en gebeurtenissen zonder specifieker gedrag gebruiken de apparaatstandaard. Ernstlabels classificeren andere gebeurtenissen en vervangen de standaard van de alarmstroom niet.",
      "currentRegistryBody": "Het draaiende systeem meldt {{count}} geregistreerde definities van meldingsgebeurtenissen. Technische ID's worden getoond voor automatisering en probleemoplossing; normale berichten gebruiken vertaalde labels.",
      "currentRegistryBody_one": "Het draaiende systeem meldt {{count}} geregistreerde definitie van een meldingsgebeurtenis. Technische ID's worden getoond voor automatisering en probleemoplossing; normale berichten gebruiken vertaalde labels.",
      "receiptBody": "Acceptatie door Home Assistant bewijst alleen dat de notify-aanroep is voltooid. Ondersteunde Companion Apps kunnen later gebeurtenissen voor ontvangen of gewist sturen. Dit zijn app-signalen, geen bewijs dat iemand het bericht heeft gelezen.",
      "devicesIntro": "Een meldingsapparaat is een RUBISE-bestemming die wordt ondersteund door een getypeerd Home Assistant-transport. Het slaat taal, standaardgedrag, gedrag per ernst, ontvangstbeleid, platformmetadata en mogelijkheden op, los van het vriendelijke label.",
      "entryTriggeredBoundary": "Ingangsvertraging is alleen een waarschuwing vóór de activering. Als het alarm overgaat naar Geactiveerd, maakt en routeert RUBISE Alarm geactiveerd zelfstandig. Ingangsvertraging mag die melding nooit onderdrukken of vervangen.",
      "generalEnableBody": "De algemene schakelaar bepaalt het verzenden van RUBISE-meldingen. Uitschakelen pauzeert de normale verzending, maar wijzigt de alarmstatus, incidenten, regels, apparaatgegevens of elders aangemaakte Home Assistant-meldingen niet.",
      "overviewIntro": "RUBISE maakt een gestructureerde gebeurtenis, bepaalt regels en bestemmingen, rendert de juiste taal en sjabloon, past het verzendgedrag toe, vraagt Home Assistant elke notify-service aan te roepen en legt per bepaald apparaat één verzendresultaat vast.",
      "pipelineDiagram": "RUBISE-gebeurtenis\n  -> gebeurtenisconfiguratie en routeringsregels\n  -> groeps- en apparaatbepaling\n  -> taal en berichtsjabloon\n  -> ernst en verzendgedrag\n  -> Home Assistant notify-service\n  -> optionele Companion-ontvangstbevestiging\n  -> Meldingsgeschiedenis",
      "sharedEngineBody": "Alarmverloop, SOS, sensormeldingen, herinneringen, escalatie, tijdelijke toegang, vertrek van de telefoon, systeemberichten en testverzendingen gebruiken hetzelfde model voor apparaten, groepen, gedrag, taal en geschiedenis. Een mislukte schrijfactie naar de geschiedenis mag nooit een alarm- of SOS-melding blokkeren.",
      "ruleTemplateDifferenceTitle": "Routeringsregels versus sjablonen",
      "reminderEscalationTitle": "Herinnering versus escalatie",
      "openRubiseTitle": "RUBISE openen",
      "editorDeliveryTitle": "Overschrijving van verzendgedrag",
      "mobileAppTransportTitle": "Mobiele app",
      "html5TransportTitle": "Browserpush (HTML5)",
      "notifyEntityTransportTitle": "Notify-entiteit",
      "legacyTransportTitle": "Oude notify-service",
      "eventOutputTransportTitle": "Gebeurtenisuitvoer",
      "transportDiscoveryTitle": "Detectie en eigenaarschap",
      "transportReceiptTitle": "Grenzen van acceptatie en ontvangst",
      "legacyTransportBody": "Roept een expliciet ingestelde notify-service aan voor integraties die geen notify-entiteit aanbieden. Dit behoudt de compatibiliteit, maar servicespecifieke opties gelden niet als draagbare mogelijkheden.",
      "transportsIntro": "RUBISE normaliseert meerdere Home Assistant-meldingstransporten tot één routeringsmodel. Het bestemmingstype bepaalt welke verzendfuncties beschikbaar zijn; niet-ondersteunde functies worden weggelaten in plaats van geraden.",
      "capabilityNegotiationTitle": "Verzending op basis van mogelijkheden",
      "mobileAppTransportBody": "Roept een notify.mobile_app_*-service aan die bij een registratie van de Companion App hoort. Dit is het rijkste bestemmingstype en kan actieknoppen, Android- of iOS-verzendopties, vervangingsgedrag en ontvangstgebeurtenissen van de Companion ondersteunen.",
      "transportDiscoveryBody": "Detectie gebruikt waar mogelijk het register en de servicemetadata van Home Assistant. Controleer dubbelzinnige kandidaten handmatig; RUBISE mag geen eigenaarschap toewijzen via ongeveer passende namen en een bestemming niet stilzwijgend omleiden naar een ander apparaat van het huishouden.",
      "notifyEntityTransportBody": "Roept een gedetecteerde notify.*-entiteit aan via de ondersteunde notify-actie van Home Assistant. De mogelijkheden hangen af van de integratie waartoe de entiteit behoort, dus RUBISE stuurt de draagbare envelop met titel en bericht, tenzij uitgebreidere ondersteuning wordt gemeld.",
      "html5TransportBody": "Gebruikt HTML5-push van Home Assistant voor geregistreerde browsers. Browsertoestemmingen, beperkingen op de achtergrond en de status van het abonnement beïnvloeden de verzending. Als een registratie verloopt, registreer die browser dan opnieuw, laad HTML5 Push Notifications opnieuw, controleer opnieuw en vervang het opgeslagen eindpunt zodra er een nieuw verschijnt. RUBISE behoudt de stabiele bestemming en de bijbehorende routes. Acties die alleen voor mobiel gelden, platformkanalen en ontvangstbevestiging van de Companion worden niet verondersteld.",
      "capabilityNegotiationBody": "Acties, ontvangstverzoeken, geluidsoverschrijvingen, platformpayloads en vervangingsmetadata worden alleen toegepast als de bestemming ondersteuning meldt. Taal, sjablonen, groepen, regels en Geschiedenis blijven gemeenschappelijk voor elk bestemmingstype.",
      "eventOutputTransportBody": "Activeert een Home Assistant-gebeurtenis met een begrensde, geversioneerde meldingsenvelop. Bedoeld voor automatiseringen en compatibiliteitsbruggen, niet als bewijs van aflevering op een apparaat. Directe en gedeelde gebeurtenismodi en standaard- of minimale voorinstellingen bepalen routering en detail.",
      "eventOutputPrivacyHelp": "Gebeurtenisuitvoer kan gerenderde meldings- en alarmcontext beschikbaar maken voor automatiseringen. Gebruik waar mogelijk minimale uitvoer, valideer de schemaversie en stuur alleen vereiste velden door. RUBISE neemt nooit PIN-codes, actietokens, geheimen van toegangsmiddelen of ruwe locatiecoördinaten op in de canonieke envelop.",
      "transportReceiptBody": "Geaccepteerd betekent dat Home Assistant de service- of actie-aanroep heeft voltooid. Ondersteunde Companion-bestemmingen kunnen later een appontvangst bevestigen en ondersteunde HTML5-browsers kunnen callbacks voor ontvangen, aangeklikt of gesloten sturen. Andere notify-entiteiten, oude services en gebeurtenisuitvoer hebben mogelijk geen vergelijkbare ontvangstbevestiging aan apparaatzijde, dus Geschiedenis mag ze niet als bezorgd of gelezen aanduiden."
    },
    "tests": {
      "group": {
        "title": "Groepsuitbreiding",
        "description": "Controleer dat er voor elk bepaald apparaat één geschiedenisresultaat is."
      },
      "severity": {
        "title": "Gedrag per ernst",
        "description": "Test de koppelingen voor Info, Waarschuwing, Kritiek en Noodgeval."
      },
      "editor": {
        "title": "Terugval van sjablonen",
        "description": "Test talen, lange labels, ontbrekende context en gedragsoverschrijvingen."
      },
      "actionable": {
        "title": "Autorisatie van acties",
        "description": "Test geldige en ongeldige PIN-codes, weigering op basis van status, duurzame oudere acties en incidentbeheer."
      },
      "reminder": {
        "title": "Herinnering bij blijvende activering",
        "description": "Controleer timing, activiteitsfilter, op het alarm gerichte formulering en stopgedrag."
      },
      "override": {
        "title": "Overschrijving van geluid en volume",
        "description": "Controleer urgente gebeurtenissen op de echte telefoon met de bijbehorende focus- en volume-instellingen."
      },
      "escalation": {
        "title": "Escalatievertraging en herhalingen",
        "description": "Controleer aanvullende bestemmingen, het activeren van gebeurtenissen, het interval en het maximale aantal."
      },
      "lifecycle": {
        "title": "Van Ingangsvertraging naar Alarm geactiveerd",
        "description": "Laat de ingangsvertraging verlopen en controleer of er een aparte melding Alarm geactiveerd en een geschiedenisrecord komen."
      },
      "receipt": {
        "title": "Correlatie van ontvangstbevestigingen",
        "description": "Controleer of ondersteunde gebeurtenissen voor ontvangen of gewist bij de juiste rij horen; ontbrekende ontvangstbevestigingen blijven onbekend."
      },
      "basic": {
        "description": "Verstuur één gewone test naar elk ingesteld apparaat.",
        "title": "Basisverzending naar apparaten"
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "Er is niets verzonden",
        "description": "Controleer de algemene schakelaar, de gebeurtenisregel, het apparaat, de notify-service, het groepslidmaatschap en de overgeslagen items in de geschiedenis."
      },
      "actionRejected": {
        "title": "Een actie is geweigerd",
        "description": "Controleer PIN-codeautorisatie, blokkering, de huidige status, rechten en de reikwijdte zonder PIN-code."
      },
      "noSound": {
        "title": "De telefoon bleef stil",
        "description": "Controleer het bepaalde gedrag, de ernstkoppeling, het kanaal, de focusmodus, het volume en platformbeperkingen."
      },
      "olderAction": {
        "title": "Een oudere actie werkt nog",
        "description": "Dit is te verwachten bij duurzame acties met PIN-code; een geldige PIN-code en de huidige status bepalen het resultaat."
      },
      "overrideMissing": {
        "title": "Volume-overschrijving is niet toegepast",
        "description": "Controleer de gekozen ernst, het effectieve gedrag Geluid, platformondersteuning en de details in de geschiedenis."
      },
      "editorOverride": {
        "title": "Gedrag van de Berichteneditor wijkt af",
        "description": "Een expliciete gebeurtenisoverschrijving gaat voor op apparaatstandaarden. Kies Overnemen om de normale bepaling te herstellen."
      },
      "partialGroup": {
        "title": "Slechts een deel van de groep ontving het",
        "description": "Filter op groep en vergelijk elk apparaat op uitgeschakelde, overgeslagen, mislukte of niet-ondersteunde resultaten."
      },
      "actionsMissing": {
        "title": "Meldingsacties ontbreken",
        "description": "Controleer of de gebeurtenis en het apparaat acties ondersteunen en of de verzending een actiepad gebruikte."
      },
      "receiptMissing": {
        "title": "Geen ontvangstbevestiging van de Companion verschenen",
        "description": "De ondersteuning verschilt. Controleer of een ontvangstbevestiging is aangevraagd en bekijk niet-gekoppelde diagnostiek. Afwezigheid is onbekend, geen bewijs van falen."
      },
      "triggerMissing": {
        "title": "Ingangsvertraging kwam binnen, maar Alarm geactiveerd niet",
        "description": "Controleer of het alarm Geactiveerd bereikte en of Alarm geactiveerd is ingeschakeld en gerouteerd. Ingangsvertraging is nooit een vervanging."
      },
      "acceptedNotReceived": {
        "title": "Geschiedenis zegt Geaccepteerd, maar de telefoon toonde niets",
        "description": "Geaccepteerd betekent alleen dat Home Assistant de aanroep heeft geaccepteerd. Controleer netwerk, appregistratie, beperkingen van het besturingssysteem, kanalen en rechten."
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "Een basistest versturen",
        "description": "Controleer of Home Assistant de service-aanroep accepteert en het bedoelde eindpunt de melding ontvangt."
      },
      "rules": {
        "title": "Gebeurtenisregels toewijzen",
        "description": "Kies ontvangers en ernst voor geregistreerde gebeurtenissen."
      },
      "editor": {
        "title": "Berichten aanpassen",
        "description": "Bekijk een voorbeeld van vertalingen, variabelen, gedrag, ontvangstbeleid en acties."
      },
      "groups": {
        "title": "Ontvangergroepen samenstellen",
        "description": "Maak herbruikbare groepen en controleer of elk lid is ingeschakeld."
      },
      "discover": {
        "title": "Apparaten detecteren of toevoegen",
        "description": "Registreer elke bedoelde notify-service en geef die een duidelijke naam."
      },
      "actionable": {
        "title": "Vereiste acties inschakelen",
        "description": "Geef de voorkeur aan acties met PIN-codebeveiliging en test zowel weigering als succes."
      },
      "escalation": {
        "title": "Escalatie zorgvuldig toevoegen",
        "description": "Selecteer vertraagde aanvullende bestemmingen, optionele gebeurtenissen en begrensde herhalingen."
      },
      "history": {
        "title": "Meldingsgeschiedenis controleren",
        "description": "Controleer pogingen per apparaat, routes, acceptatie, ontvangstbevestigingen, fouten en overgeslagen items."
      },
      "reminders": {
        "description": "Kies een timer zonder meer of een activiteitsfilter, herhaaltiming en limieten.",
        "title": "Herinneringen instellen"
      },
      "enable": {
        "description": "Schakel Meldingen in en controleer of de notify-services van Home Assistant beschikbaar zijn.",
        "title": "Meldingsverzending inschakelen"
      },
      "configureDevice": {
        "description": "Stel taal, standaardmodus, gedrag per ernst, ontvangstbeleid en noodzakelijke platformoverschrijvingen in.",
        "title": "Elk apparaat configureren"
      }
    },
    "title": "Help bij meldingen",
    "tableOfContents": "Helponderwerpen over meldingen",
    "unavailable": "De help bij meldingen is tijdelijk niet beschikbaar.",
    "deliveryUnaffected": "Meldingsconfiguratie en verzending blijven beschikbaar.",
    "security": {
      "coordinates": "Meldingen en hun geschiedenis mogen geen GPS-coördinaten of trackerpayloads opslaan.",
      "receipts": "Ontvangstbevestigingen van de Companion bevestigen een gecorreleerde appgebeurtenis, niet dat iemand een bericht heeft gelezen of begrepen.",
      "tokens": "Actiehandtekeningen, webhook-URL's, servicegegevens en ruwe payloads zijn uitgesloten van de geschiedenis en helpmetadata die gebruikers zien.",
      "sharedDevices": "Controleer gedeelde tablets, groepen, escalatiebestemmingen en voorbeelden, want berichten kunnen informatie over het huishouden en de beveiliging onthullen.",
      "pin": "PIN-codes worden alleen gevalideerd via beveiligde alarm- of incidentflows en horen nooit thuis in sjablonen, voorbeelden, geschiedenis of diagnostiek."
    },
    "context": {
      "description": "Hulp nodig bij dit onderdeel? Open het bijbehorende onderwerp zonder Meldingen te verlaten.",
      "open": "Help over {{section}} openen"
    },
    "readOnly": "Deze gids is alleen-lezen. Het openen ervan slaat geen instellingen op, gooit geen concepten weg en verstuurt geen meldingen.",
    "metadataUnavailable": "Het actuele meldingsregister kon niet worden geladen. De installatiegids blijft beschikbaar, maar technische lijsten zijn mogelijk onvolledig.",
    "introduction": "Stel RUBISE-meldingen in, test ze en los problemen op, van routering tot ontvangst op het apparaat. Deze gids volgt de huidige meldingsengine.",
    "copied": "Gekopieerd",
    "copyAria": "Voorbeeld naar het klembord kopiëren"
  },
  "credentialManager": {
    "title": "Beheer van toegangsmiddelen",
    "tabs": {
      "credentials": "Toegangsmiddelen",
      "help": "Help",
      "readers": "Lezers"
    },
    "actions": {
      "activity": "Activiteit",
      "test": "Testen",
      "add": "Toegangsmiddel toevoegen",
      "close": "Sluiten",
      "next": "Volgende",
      "previous": "Vorige",
      "addOverride": "Overschrijving toevoegen",
      "removeSource": "Bron verwijderen",
      "applyFilters": "Filters toepassen",
      "runSafeTest": "Veilige test uitvoeren",
      "removeOverride": "Overschrijving verwijderen",
      "enroll": "Toegangsmiddel registreren",
      "forgetReader": "Verouderde lezer vergeten",
      "configureSource": "Bron configureren of verwijderen",
      "configureBehavior": "Gedrag van lezer configureren",
      "deleteFiltered": "Gefilterde verwijderen",
      "cleanupNow": "Nu opruimen",
      "clearAll": "Alles wissen",
      "disableReader": "Lezer uitschakelen",
      "restoreReader": "Lezer terugzetten",
      "enableReader": "Lezer inschakelen",
      "configureDefault": "Standaard configureren",
      "addTag": "Tag of vingerafdruk toevoegen"
    },
    "labels": {
      "active": "Actief",
      "signed_out": "Afgemeld",
      "disabled": "Uitgeschakeld",
      "removed": "Verwijderd",
      "unavailable": "Niet beschikbaar",
      "event": "Gebeurtenis",
      "result": "Resultaat",
      "allUsers": "Alle gebruikers",
      "allCredentials": "Alle toegangsmiddelen",
      "allReaders": "Alle lezers",
      "chooseCredential": "Kies toegangsmiddel",
      "chooseReader": "Kies lezer",
      "unknownReader": "Onbekende lezer",
      "orphaned": "Verweesd",
      "replaced": "Vervangen",
      "credential": "Toegangsmiddel",
      "unknownUser": "Onbekende gebruiker",
      "securityCapability": "Beveiligingsmogelijkheid",
      "additionalVerification": "Aanvullende verificatie",
      "reader": "Lezer",
      "review": "Controleren",
      "user": "Gebruiker",
      "label": "Label"
    },
    "behavior": {
      "identifyOnly": "Alleen identificeren",
      "directAction": "Directe actie",
      "inheritReader": "Lezer overnemen",
      "credentialOnly": "Alleen toegangsmiddel",
      "credentialThenPin": "Toegangsmiddel, daarna PIN-code",
      "stateAware": "Statusbewust inschakelen / uitschakelen",
      "authorizeNextAction": "Verificatie",
      "singleAction": "Enkele actie"
    },
    "readers": {
      "overrides": "Overschrijvingen per toegangsmiddel en lezer",
      "sources": {
        "homeAssistant": "Home Assistant-tags",
        "esphome": "ESPHome-lezers",
        "mqtt": "MQTT-lezers",
        "rfBridge": "RF Bridge-lezers",
        "external": "Externe lezers",
        "companion": "Home Assistant- / Companion-lezers"
      },
      "inactiveGroup": "Niet beschikbaar, verwijderd en verweesd",
      "safeFallbackHelp": "Wordt alleen gebruikt als noch een overschrijving voor toegangsmiddel en lezer, noch de lezerstandaard een gedrag kiest.",
      "overridesHelp": "Gebruik deze alleen wanneer één toegangsmiddel zich bij één lezer anders moet gedragen. Overschrijvingen per paar winnen van de standaard van het toegangsmiddel; verweesde overschrijvingen blijven zichtbaar maar kunnen geen gezag verlenen.",
      "retiredHelp": "Deze lezer wordt bewaard voor audit en zichtbaarheid van verweesd beleid. Hij kan geen acties identificeren, autoriseren, registreren of uitvoeren.",
      "safeFallback": "Veilige systeemterugval",
      "pairHelp": "Deze uitzondering geldt alleen voor het hierboven genoemde toegangsmiddel en de genoemde lezer. Verwijder haar om terug te keren naar de standaard van het toegangsmiddel.",
      "openEsphomeManager": "ESPHome Manager openen",
      "labels": {
        "growStatus": "Grow-module",
        "desiredMethod": "Gewenste methode",
        "expectedFirmware": "Verwachte firmware",
        "observedFirmware": "Waargenomen firmware"
      },
      "readiness": {
        "ready": "Gereed voor registratie",
        "notReady": "Niet gereed voor registratie"
      },
      "chooseExactBinding": "Kies een exacte lezerkoppeling",
      "availableUnlinked": "Beschikbare / niet-gekoppelde ESPHome-lezers",
      "physicalManagedByEsphome": "Fysieke lezer beheerd door ESPHome Manager",
      "exactBindingRequired": "Kies een actuele lezerkoppeling met een geverifieerde lezeridentiteit voordat je de registratie van vingerafdrukken start.",
      "availableUnlinkedHelp": "Bekijk beheerde ESPHome-lezers die niet aan een actuele lezerkoppeling zijn gekoppeld, levenscyclusherstel nodig hebben of offline zijn.",
      "physicalManagedByEsphomeHelp": "Firmware, modulebeveiliging, herstel, vervanging en hardwarediagnostiek worden beheerd in ESPHome Manager. Het beheer van toegangsmiddelen beheert alleen logische koppelingen en registratie.",
      "templatePolicy": "Bestaande sjablonen",
      "chooseAdoptUser": "Kies de gebruiker aan wie deze vingerafdruk toebehoort",
      "templatePolicyAdoptConfirm": "Overeenkomend sjabloon overnemen",
      "templatePolicyFresh": "Registreren in het volgende lege slot",
      "templatePolicyErase": "Sjablonen wissen en opnieuw registreren",
      "templatePolicyAdopt": "Bestaande sjablonen behouden en overnemen (live overeenkomst)",
      "templatePolicyAdoptMatched": "Overeenkomend slot {{slot}}. Kies de gebruiker en het label. Het slotnummer alleen wijst geen eigendom toe.",
      "templatePolicyHelp": "Neem een live overeenkomst pas over nadat het overeenkomende slot is getoond; slotnummers wijzen nooit eigendom toe. Wissen verwijdert elk sjabloon op de module, ook vingerafdrukken die al aan gebruikers zijn toegewezen.",
      "templateInventory": "Inventaris van de fysieke module: {{occupied}} van {{capacity}} sloten bezet.",
      "policySummary": "Gedrag: {{behavior}} · Verificatie: {{verification}} · Maximaal gezag: {{capability}}"
    },
    "test": {
      "ready": "Gereed",
      "needsAttention": "Aandacht nodig",
      "testing": "Testen…",
      "title": "Tags en vingerafdrukken testen",
      "help": "Deze test bepaalt de herkenningsgereedheid en het effectieve beleid. Hij registreert nooit een toegangsmiddel en bedient het alarm nooit.",
      "scanHelp": "Scan een tag of vinger om te zien of die wordt herkend. Tijdens de test tonen scans bij deze lezer hier alleen een resultaat. Ze bedienen het alarm niet. Andere lezers werken zoals altijd.",
      "start": "Test starten",
      "stop": "Test stoppen",
      "waiting": "Wachten op een scan. Resterende tijd: {{time}}",
      "ended": "De test is afgelopen.",
      "endedArmed": "De test is gestopt omdat het alarm niet meer uitgeschakeld is. Scans werken weer normaal.",
      "withoutScan": "Controleren zonder scan",
      "recognized": "Herkend",
      "notRecognized": "Niet herkend",
      "refused": "Herkend, maar geweigerd",
      "outcome": "Bij normaal gebruik: {{result}}",
      "failed": "De scantest kon niet worden gestart of bijgewerkt.",
      "reasons": {
        "credentialDisabled": "Dit toegangsmiddel is uitgeschakeld.",
        "userDisabled": "Het account van deze persoon is uitgeschakeld.",
        "access": "De toegang van deze persoon is nu niet geldig.",
        "credentialKind": "Deze lezer accepteert dit soort toegangsmiddel niet.",
        "role": "De rol van deze persoon is niet toegestaan bij deze lezer.",
        "credentialReader": "Dit toegangsmiddel is niet toegestaan bij deze lezer.",
        "reader": "Deze lezer is uitgeschakeld of niet betrouwbaar genoeg.",
        "action": "Deze actie is niet toegestaan of niet ingesteld.",
        "tagContent": "De inhoud van de tag is veranderd of kan niet worden gecontroleerd.",
        "fingerprintModule": "De vingerafdrukmodule kon deze scan niet verifiëren.",
        "tagReader": "Deze tag is niet ingesteld voor deze lezer.",
        "tagLimits": "De tag kan nu niet worden gebruikt. Controleer de dagen, tijden en laatste dag bij Recepten."
      }
    },
    "help": {
      "policy": "Beleid",
      "troubleshooting": "Problemen oplossen",
      "verify": "Verifiëren",
      "present": "Aanbieden",
      "security": "Beveiliging",
      "ownership": "Eigendom",
      "flow": "Hoe het werkt",
      "applyPolicy": "Beleid toepassen",
      "flowTitle": "Verloop van toegangsmiddelen",
      "presentHelp": "Een lezer meldt een alias van een toegangsmiddel.",
      "verifyHelp": "RUBISE bepaalt de gebruiker en controleert de toegang.",
      "applyPolicyHelp": "Overschrijving, lezerstandaard, daarna veilige terugval.",
      "troubleshootingHelp": "Gebruik Testen om de herkenning en het effectieve beleid te bevestigen zonder in of uit te schakelen. Configureer het ESPHome- en MQTT-transport in hun eigen panelen. Verwijderde lezers blijven zichtbaar voor audit totdat je ze expliciet vergeet.",
      "topics": "Helponderwerpen voor beheer van toegangsmiddelen"
    },
    "activity": {
      "loading": "Laden…",
      "title": "Activiteit van toegangsmiddelen",
      "records": "{{count}} records · pagina {{page}} van {{pages}}",
      "records_one": "{{count}} record · pagina {{page}} van {{pages}}",
      "cleanupHelp": "Opruimacties vereisen een PIN-code van een beheerder en autorisatie via Configuratievergrendeling. Gefilterde verwijderen vereist minstens één actief filter.",
      "entry": "Activiteit van toegangsmiddel",
      "actions": {
        "credential_authenticated": "Toegangsmiddel geaccepteerd",
        "credential_denied": "Toegangsmiddel geweigerd",
        "credential_identity_denied": "Toegangsmiddel geweigerd",
        "credential_identity_seen": "Toegangsmiddel herkend",
        "credential_identity_missing": "Onbekend toegangsmiddel",
        "credential_identity_unknown_reader": "Scan van een onbekende lezer",
        "credential_identity_created": "Toegangsmiddel aangemaakt",
        "credential_identity_deleted": "Toegangsmiddel verwijderd",
        "credential_alias_added": "Alias toegevoegd",
        "credential_alias_deleted": "Alias verwijderd",
        "credential_alias_revoked": "Alias ingetrokken",
        "credential_removed": "Toegangsmiddel verwijderd",
        "credential_authorization_defaults_changed": "Autorisatiestandaarden gewijzigd",
        "credential_enrollment_started": "Registratie gestart",
        "credential_enrollment_scan_captured": "Registratiescan vastgelegd",
        "credential_enrollment_verified": "Registratie geverifieerd",
        "credential_enrollment_completed": "Registratie voltooid",
        "credential_enrollment_cancelled": "Registratie geannuleerd",
        "credential_enrollment_failed": "Registratie mislukt",
        "credential_enrollment_confirmation_failed": "Bevestiging van registratie mislukt",
        "credential_enrollment_duplicate": "Toegangsmiddel al geregistreerd",
        "credential_enrollment_mismatch": "Registratiescans kwamen niet overeen",
        "credential_enrollment_wrong_device": "Scan van de verkeerde lezer",
        "credential_enrollment_inventory_rejected": "Lezerinventaris geweigerd",
        "credential_enrollment_event_ignored": "Registratiegebeurtenis genegeerd",
        "credential_enrollment_changed": "Registratie gewijzigd",
        "credential_enrollment_update": "Registratie bijgewerkt",
        "credential_session_started": "Autorisatie gestart",
        "credential_session_consumed": "Autorisatie gebruikt",
        "credential_session_denied": "Autorisatie geweigerd",
        "credential_session_expired": "Autorisatie verlopen",
        "credential_session_invalidated": "Autorisatie geannuleerd",
        "credential_session_absent": "Geen actieve autorisatie",
        "credential_issuance_prepared": "Uitgifte van toegangsmiddel voorbereid",
        "credential_issuance_cancelled": "Uitgifte van toegangsmiddel geannuleerd",
        "credential_issued": "Toegangsmiddel uitgegeven",
        "fingerprint_backend_mapping_removed": "Vingerafdruktoewijzing verwijderd",
        "fingerprint_delete_requested": "Verwijdering van vingerafdruk aangevraagd",
        "credential_scan_test_started": "Scantest gestart",
        "credential_scan_test_ended": "Scantest beëindigd",
        "tag_run": "Tag gebruikt"
      },
      "results": {
        "success": "Geslaagd",
        "failure": "Mislukt",
        "denied": "Geweigerd",
        "accepted": "Geaccepteerd",
        "failed": "Mislukt",
        "info": "Info",
        "pending": "In afwachting",
        "cancelled": "Geannuleerd"
      }
    },
    "add": {
      "failed": "Het toegangsmiddel kon niet worden aangemaakt.",
      "help": "Maak eerst het logische toegangsmiddel aan. Het blijft inactief totdat je een lezeralias registreert of koppelt."
    },
    "discovery": {
      "notAdded": "Niet toegevoegd",
      "added": "Toegevoegd",
      "add": "Uitgeschakeld toevoegen",
      "deviceId": "Home Assistant-apparaat-ID",
      "title": "Lezers zoeken",
      "scanning": "Lezers zoeken…",
      "scan": "Waarschijnlijke lezers zoeken",
      "showAll": "Alle HA-apparaten tonen",
      "unknownIntegration": "Onbekende integratie",
      "manual": "Geavanceerd: toevoegen via Home Assistant-apparaat-ID",
      "help": "Zoek Home Assistant-apparaten die tag_scanned-gebeurtenissen uitzenden en beheerde ESPHome-lezers. Nieuwe lezers beginnen uitgeschakeld en op Alleen identificeren. Een Home Assistant-lezer kan ook veilig worden aangeleerd wanneer zijn eerste scan binnenkomt.",
      "working": "Bezig…",
      "actions": {
        "enable": "Lezer inschakelen",
        "restore": "Lezer terugzetten",
        "open": "Lezer openen",
        "diagnose": "Lezer diagnosticeren",
        "add_to_reader_bindings": "Aan lezerkoppelingen toevoegen",
        "forget_and_add": "Onderdrukking vergeten en toevoegen",
        "retire_and_add": "Verouderde koppeling beëindigen en toevoegen"
      },
      "states": {
        "not_registered": "Niet geregistreerd",
        "active_current": "Huidige koppeling",
        "offline": "Lezer is offline",
        "stale_incarnation": "Verouderde lezerincarnatie",
        "suppressed": "Opnieuw ontdekken is onderdrukt",
        "disabled_current": "Huidige koppeling is uitgeschakeld",
        "excluded_current": "Huidige koppeling is uitgesloten"
      },
      "actionFailed": "De levenscyclusactie van de lezer kon niet worden voltooid.",
      "noEsphomeReaders": "Er zijn geen beschikbare of niet-gekoppelde ESPHome-lezers voor toegangsmiddelen gevonden."
    },
    "defaults": {
      "title": "Standaardwaarden voor toegangsmiddelen",
      "help": "Kies wat elk toegangsmiddel normaal gesproken doet op elke compatibele lezer. Een specifieke overschrijving voor toegangsmiddel en lezer wint nog steeds."
    },
    "scope": {
      "manualCompatibility": "Geavanceerd: oude of externe bedienings-ID's",
      "selectedHelp": "Alleen de aangevinkte bedieningen van RUBISE of Home Assistant mogen de autorisatie gebruiken.",
      "anyHelp": "Elke ondersteunde interactieve alarmbediening van RUBISE of Home Assistant mag hem gebruiken. Achtergrondautomatiseringen en beheerhandelingen blijven uitgesloten.",
      "linkedHelp": "Alleen bedieningen die fysiek of logisch aan deze lezer zijn gekoppeld, mogen de autorisatie gebruiken. Een speciale beheerde lezer koppelt aan de ingebouwde interactieve alarmbediening van RUBISE; een beheerd alarmpaneel koppelt aan zichzelf. Gebruik voor andere niet-gekoppelde lezers Gekozen bedieningen."
    },
    "policy": {
      "inheritHelp": "Gebruik het volgende ingestelde beleid in de voorrangsketen.",
      "identifyHelp": "Leg vast wie het toegangsmiddel heeft aangeboden, maar autoriseer of bedien het alarm niet.",
      "authenticateHelp": "Maak een korte autorisatie voor eenmalig gebruik voor de volgende in aanmerking komende interactieve alarmactie.",
      "directHelp": "Vraag de ingestelde alarmactie direct aan nadat alle toegangs- en lezercontroles zijn geslaagd."
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "Deze firmware gebruikt een beschermde reflash-procedure. Open de gekoppelde ESPHome Builder-definitie, voltooi de aangegeven flashfase en kom hier terug nadat de lezer opnieuw verbinding heeft gemaakt.",
      "shortStates": {
        "offline": "Offline",
        "action_registration_pending": "Acties in afwachting",
        "component_failed": "Component mislukt",
        "firmware_manifest_unavailable": "Manifest ontbreekt",
        "firmware_mismatch": "Firmware komt niet overeen",
        "native_stage2_required": "Fase 2 vereist",
        "native_stage2_ready": "Native beschermd",
        "protected_verified": "Beschermd",
        "unprotected": "Onbeveiligd",
        "provisioning_required": "Installatie vereist",
        "recovery_required": "Herstel vereist",
        "verification_unavailable": "Verificatie niet beschikbaar",
        "inventory_mismatch": "Inventaris wijkt af",
        "replacement_suspected": "Vervanging vermoed",
        "provisioning": "Inrichten",
        "disabling": "Uitschakelen",
        "revision_stale": "Herstellen opnieuw",
        "preview_required": "Herstellen heropenen",
        "service_rejected": "Actie geweigerd"
      },
      "working": "Bezig…",
      "actions": {
        "verify": "Nu verifiëren",
        "replace": "Module vervangen",
        "disable": "Bescherming uitschakelen",
        "provision": "Lezer installeren",
        "recover": "Herstellen",
        "refreshStatus": "Firmwarestatus vernieuwen",
        "setup_new": "Deze module installeren",
        "verifyCredentials": "Gegevens verifiëren",
        "restore_credentials": "Gegevens terugzetten",
        "enterCredentials": "Autorisatiegegevens van de module invoeren",
        "useFactoryProfile": "Standaard Grow-fabrieksprofiel gebruiken",
        "recoverExisting": "Bestaande module herstellen",
        "reconnectExisting": "Bestaande module opnieuw verbinden",
        "delete_slot": "Slot verwijderen",
        "manageSlots": "Opgeslagen sloten beheren",
        "reviewSlots": "Opgeslagen vingerafdrukken bekijken",
        "setup_with_templates": "Installeren en sjablonen controleren",
        "reconnect_existing": "Geregistreerde module opnieuw verbinden"
      },
      "dialogTitles": {
        "verify": "Vingerafdrukmodule verifiëren",
        "replace": "Vingerafdrukmodule vervangen",
        "recover": "Vingerafdruklezer installeren of herstellen",
        "disable": "Vingerafdrukbescherming uitschakelen",
        "provision": "Vingerafdrukmodule beveiligen",
        "setup_new": "Module beschermen en installeren",
        "restore_credentials": "Geverifieerde modulegegevens terugzetten",
        "restore_credentials_input": "Autorisatiegegevens van de module invoeren",
        "slots": "Opgeslagen vingerafdrukslots",
        "delete_slot": "Opgeslagen vingerafdrukslot verwijderen",
        "setup_with_templates": "Installeren en opgeslagen vingerafdrukken controleren",
        "reconnect_existing": "Geregistreerde vingerafdrukmodule opnieuw verbinden"
      },
      "title": "Bescherming van de vingerafdrukmodule",
      "failure": "Beschermingscontrole mislukt: {{reason}}",
      "states": {
        "offline": "De vingerafdruklezer is offline.",
        "action_registration_pending": "De lezer is online, maar de vereiste Home Assistant-acties worden nog geregistreerd. Wacht even en vernieuw daarna de firmwarestatus.",
        "component_failed": "De vingerafdrukmodule antwoordde niet via UART. Verbind ESP32 TX met module RX en ESP32 RX met module TX, met een gemeenschappelijke massa en 57.600 baud. De UART-signalen gebruiken 3,3 V-logica, maar dat is niet noodzakelijk de voedingsspanning van de module: verbind module V+ met de spanning die het datasheet vereist (meestal 5 V voor optische Grow-modules met 300 sloten). Verbind TX niet met TX.",
        "firmware_manifest_unavailable": "De lezer heeft geen compatibel firmwaremanifest gepubliceerd.",
        "firmware_mismatch": "De live firmware komt niet overeen met de ingestelde beveiligingsmethode voor vingerafdrukken.",
        "native_stage2_required": "Native beveiligingsfase 1 is geïnstalleerd. Flash fase 2 vóór registratie of verificatie.",
        "native_stage2_ready": "Native tweestapsbeveiliging, fase 2, is actief.",
        "protected_verified": "Deze lezer is gekoppeld aan zijn geverifieerde fysieke vingerafdrukmodule.",
        "provisioning": "De modulebeveiliging wordt ingericht. Autorisatie met vingerafdrukken blijft geblokkeerd.",
        "unprotected": "De modulekoppeling is uitgeschakeld. Een andere module met overeenkomende bezette sloten kan worden geaccepteerd.",
        "replacement_suspected": "De aangesloten module bewees de verwachte identiteit niet. Autorisatie met vingerafdrukken is in quarantaine geplaatst.",
        "recovery_required": "Het lokale beveiligingsgeheim is niet beschikbaar of een onderbroken bewerking vereist herstel door een beheerder. Grow-modules kunnen zonder geldig huidig wachtwoord niet via software worden gereset; gebruik het gedocumenteerde herstel van de fabrikant of vervang de module als geen kandidaat uit de kluis verifieert.",
        "inventory_mismatch": "De slotinventaris van de module is onverwacht gewijzigd. Controleer de module voordat je vingerafdruktoegang herstelt.",
        "provisioning_required": "De bescherming is ingeschakeld, maar de fysieke module moet worden beveiligd voordat vingerafdrukken acties kunnen autoriseren.",
        "verification_unavailable": "De laatste moduleverificatie kon niet worden voltooid. Gebruik Herstellen voordat je vingerafdrukken gebruikt.",
        "disabling": "De module wordt teruggezet naar de fabrieksbeveiligingswaarden. Autorisatie met vingerafdrukken blijft geblokkeerd totdat de wijziging duurzaam is opgeslagen.",
        "esphome_entry_unavailable": "De ESPHome-integratie van de lezer is niet geladen. Laad haar opnieuw en controleer of het knooppunt weer verbinding maakt.",
        "firmware_update_required": "De geïnstalleerde firmware kan geen vingerafdrukstatus op aanvraag beantwoorden. Flash opnieuw met een actuele RUBISE-definitie.",
        "firmware_response_timeout": "RUBISE vroeg om een nieuw firmwaremanifest, maar de lezer antwoordde niet op tijd. Controleer de HA-actietoestemming, de connectiviteit en de gegenereerde statusactie.",
        "ha_actions_disabled": "Home Assistant blokkeert acties die door dit ESPHome-apparaat worden verzonden. Open Instellingen > Apparaten en services > ESPHome, open de configuratie van dit apparaat en schakel ‘Allow the device to perform Home Assistant actions’ in.",
        "ha_actions_unknown": "RUBISE kon de toestemming voor Home Assistant-acties van dit ESPHome-apparaat niet verifiëren. Controleer of de ESPHome-integratie nog eigenaar is van het beheerde apparaat, is geladen en Home Assistant-acties toestaat.",
        "unknown": "De gereedheid van de vingerafdruk is niet bevestigd. Vernieuw of diagnosticeer de lezer in ESPHome Manager.",
        "preview_required": "Deze bevestiging is verlopen of komt niet meer overeen met de lezer. Start de actie opnieuw vanaf de huidige lezerkaart.",
        "service_rejected": "Home Assistant heeft de payload van de vingerafdrukactie geweigerd. Laad RUBISE opnieuw en probeer Herstellen opnieuw. Als het probleem blijft, flash dan de YAML van de lezer opnieuw.",
        "revision_stale": "De lezerconfiguratie is gewijzigd nadat deze bevestiging werd geopend. Bekijk de huidige status en start de actie opnieuw.",
        "verification_required": "De firmware is verbonden, maar de modulegegevens uit de kluis zijn in deze opstartsessie niet geverifieerd. Gebruik Herstellen."
      },
      "freshEnrollmentRequired": "Elke vingerafdruk moet opnieuw op de vervangende module worden geregistreerd. Bestaande slotnummers worden niet vertrouwd.",
      "previews": {
        "replace": "RUBISE maakt een nieuwe generatie modulekoppeling. Alle eerdere vingerafdruktoegangsmiddelen worden opgeschort en moeten opnieuw worden geregistreerd.",
        "verify": "RUBISE verifieert de huidige module en vergelijkt de capaciteit, het beveiligingsniveau en de volledige slotinventaris met het beschermde record.",
        "recover": "RUBISE probeert eerst het huidige geheim, bewaarde gedeeltelijke fasesets en niet-in-quarantaine geplaatste lokale herstelitems die door onderbroken bewerkingen zijn achtergebleven. Deze controles zijn alleen-lezen; het NVM van de module wordt pas gewijzigd nadat er één is geverifieerd. Vingerafdrukken blijven geblokkeerd totdat de eindverificatie slaagt.",
        "provision": "RUBISE behoudt bestaande sjablonen die fysiek aanwezig zijn, stelt een privéwachtwoord en -adres voor de module in, verifieert de slotinventaris en koppelt de gegevens aan deze module.",
        "disable": "RUBISE verifieert de huidige module, zet het wachtwoord en het adres terug naar de fabriekswaarden en staat daarna de oude vergelijking op alleen slots toe. Dit vermindert de bescherming tegen vervanging.",
        "restore_credentials_input": "Voer een bekend huidig wachtwoord en adres in. RUBISE voert alleen-lezen verificatie en inventarisverificatie uit voordat het aanbiedt iets op te slaan.",
        "setup_new": "Deze lege module is geverifieerd met een bekend fabrieksprofiel. Bevestig voordat RUBISE een nieuwe koppelingsgeneratie maakt en willekeurige beschermingsgegevens installeert.",
        "restore_credentials": "De ingediende autorisatieset is in de huidige opstartsessie geverifieerd. Bevestig het geredigeerde resultaat voordat je het versleutelde kluisitem terugzet of een lege module beschermt.",
        "delete_slot": "Bekijk dit niet-gekoppelde fysieke sjabloon voordat je het verwijdert. Gekoppelde toegangsmiddelen moeten worden verwijderd in het beheer van toegangsmiddelen.",
        "slots": "RUBISE verifieert de beschermde module en leest de volledige slotinventaris. Hierdoor verandert de module niet.",
        "setup_with_templates": "Deze voor het eerst geziene module is geverifieerd met een bekend fabrieksprofiel en bevat opgeslagen vingerafdrukken. RUBISE beschermt hem zonder sjablonen te wissen en opent daarna de beoordeling van opgeslagen vingerafdrukken.",
        "reconnect_existing": "De inventaris van de met fabrieksgegevens geverifieerde module komt exact overeen met deze geregistreerde lezer. RUBISE herstelt de bestaande beschermde set en behoudt de koppeling, generatie en toewijzingen van toegangsmiddelen."
      },
      "refreshingStatus": "Firmwarestatus vernieuwen…",
      "statusReady": "De firmware van de vingerafdruklezer en de Grow-module zijn gereed voor registratie.",
      "credentials": {
        "address": "Huidig moduleadres",
        "password": "Huidig modulewachtwoord",
        "addressHelp": "Precies acht hexadecimale cijfers. Standaard fabrieksadres: FFFFFFFF.",
        "passwordHelp": "Precies acht hexadecimale cijfers. Het wordt eenmaal geverifieerd en nooit naar de browser teruggestuurd."
      },
      "appearsFactoryDefault": "Lijkt de fabrieksinstelling",
      "inventoryCount": "Aantal geverifieerde sjablonen: {{count}}",
      "inventoryCount_one": "Aantal geverifieerde sjablonen: {{count}}",
      "detection": {
        "unsupported": "Deze firmware kan geen beschermde moduleinstallatie uitvoeren.",
        "factory_empty": "Lijkt de fabrieksinstelling en leeg. Gereed voor beschermde installatie.",
        "unreachable": "De module reageerde niet op de begrensde, alleen-lezen detectiesondes.",
        "known_protected": "De bestaande autorisatieset in de kluis verifieert deze module.",
        "ambiguous": "De module antwoordde inconsistent. Bekijk de diagnostiek voordat je de beveiliging wijzigt.",
        "credentials_required": "De module communiceert, maar geen van de bekende autorisatiesets van RUBISE verifieert hem.",
        "factory_with_templates": "Fabrieksgegevens verifiëren, maar er bestaan sjablonen. De installatie is geblokkeerd in afwachting van een beoordeling van vervanging of overname.",
        "known_recoverable": "Een bewaarde autorisatieset voor dezelfde modulekoppeling verifieert de module. Herstel behoudt de sjablonen, sloten, generatie en toegangsmiddelkoppelingen."
      },
      "credentialResults": {
        "restore_known_binding": "De gegevens komen overeen met de vertrouwde modulekoppeling van deze lezer.",
        "setup_empty": "De gegevens verifiëren een lege module. RUBISE vervangt ze door nieuwe beschermde gegevens.",
        "inventory_review_required": "De gegevens verifiëren, maar de inventaris kan deze koppeling niet overnemen. Gebruik een beoordeling van vervanging of overname."
      },
      "credentialsAcknowledgement": "Sla deze gegevens pas op nadat live verificatie en inventarisverificatie zijn geslaagd.",
      "credentialsRestored": "De autorisatiegegevens van de module zijn geverifieerd en hersteld. Vernieuw de gereedheid vóór de registratie.",
      "setupAcknowledgement": "Ik begrijp dat de module aan deze RUBISE-installatie wordt vergrendeld totdat de bescherming online wordt uitgeschakeld.",
      "freshEnrollmentAcknowledgement": "Ik begrijp dat eerdere vingerafdrukkoppelingen worden opgeschort en dat elke vingerafdruk opnieuw moet worden geregistreerd.",
      "setupWarnings": "Grow-hardware kan niet bewijzen dat ze echt nieuw is. RUBISE wijzigt het wachtwoord en het adres van deze module permanent, en de nieuwe inloggegevens bestaan alleen in de versleutelde lokale kluis. Standaard- of fabrieksconfiguraties kunnen de module niet gebruiken zolang de bescherming is ingeschakeld. Schakel de bescherming uit terwijl de module online is voordat je hem naar een andere controller verplaatst. Als je zowel de kluis als de modulegegevens kwijtraakt, is mogelijk herstel door de fabrikant of vervanging van de module nodig. De installatie registreert of wist geen vingerafdruksjablonen.",
      "slots": {
        "delete": "Verwijderen",
        "slot": "Slot {{slot}}",
        "empty": "{{count}} lege sloten",
        "empty_one": "{{count}} leeg slot",
        "identifyAssign": "Identificeren en toewijzen",
        "bindingSummary": "{{bound}} gekoppeld · {{unbound}} niet gekoppeld",
        "unbound": "Niet-gekoppeld fysiek sjabloon",
        "summary": "{{occupied}} van {{capacity}} sloten bezet",
        "none": "De module heeft geen opgeslagen vingerafdruksjablonen.",
        "bound": "Gekoppeld aan {{name}}. Verwijder het in het beheer van toegangsmiddelen.",
        "deleted": "Het opgeslagen vingerafdrukslot is verwijderd en de geverifieerde inventaris is bijgewerkt.",
        "deleteWarning": "Het vingerafdruksjabloon in fysiek slot {{slot}} verwijderen? Dit kan niet ongedaan worden gemaakt."
      },
      "uiStates": {
        "ready": "Gereed",
        "checking": "Module controleren",
        "reviewTemplates": "Opgeslagen vingerafdrukken bekijken",
        "reconnecting": "Automatisch opnieuw verbinden",
        "replacementRequired": "Beoordeling van vervanging vereist",
        "reconnectRequired": "Bevestiging van opnieuw verbinden vereist"
      },
      "reconciliation": {
        "ready": "Module automatisch geverifieerd.",
        "recovered": "Onderbroken modulebescherming is automatisch hersteld.",
        "factory_empty": "Deze module lijkt de fabrieksinstelling te hebben en is gereed voor installatie.",
        "unreachable": "De module reageerde niet op de begrensde autorisatiecontroles.",
        "ambiguous": "De module antwoordde, maar de status kon niet veilig worden geclassificeerd.",
        "disable_completed": "Het onderbroken uitschakelen van de bescherming is automatisch voltooid.",
        "inventory_mismatch": "De opgeslagen vingerafdrukinventaris komt niet overeen met deze geregistreerde module.",
        "credentials_required": "De module communiceert, maar geen enkele bekende autorisatieset verifieert.",
        "factory_with_templates": "Deze module lijkt de fabrieksinstelling te hebben en bevat opgeslagen vingerafdrukken die moeten worden bekeken.",
        "factory_reconnect_required": "De geregistreerde module gebruikt fabrieksautorisatie en vereist bevestiging van opnieuw verbinden.",
        "known_protected": "De geregistreerde RUBISE-autorisatieset is geverifieerd.",
        "unsupported": "De geïnstalleerde firmware ondersteunt deze afstemmingsprocedure niet.",
        "known_recoverable": "Een opgeslagen herstelgegeven is geverifieerd. Bevestig het herstel voordat je deze lezer gebruikt."
      }
    },
    "companion": {
      "unassigned": "Niet toegewezen",
      "assignedUser": "Toegewezen RUBISE-gebruiker",
      "chooseUser": "Kies een gebruiker",
      "status": {
        "ready": "Gereed",
        "notReady": "Niet gereed"
      },
      "actions": {
        "disarm": "Uitschakelen",
        "arm_home": "Thuis inschakelen",
        "arm_away": "Afwezig inschakelen",
        "arm_night": "Nacht inschakelen",
        "arm_vacation": "Vakantie inschakelen",
        "arm_custom_bypass": "Aangepaste bypass inschakelen"
      },
      "profiles": {
        "personal": "Persoonlijk",
        "notification_only": "Alleen meldingen",
        "shared_alarm_interface": "Alarmpaneel"
      },
      "capabilities": {
        "supported": "Ondersteund",
        "unsupported": "Niet ondersteund",
        "unknown": "Mogelijkheid onbekend"
      },
      "check": "Gereedheid controleren",
      "reason": "Gereedheid: {{reason}}",
      "actionOverrides": "Instellingen per actie",
      "dialogTitle": "Veilige acties — {{name}}",
      "policies": {
        "inherit": "Algemeen beleid overnemen",
        "secure_device_with_pin_fallback": "Veilig apparaat, met PIN-codeterugval",
        "rubise_pin": "RUBISE-PIN-code",
        "secure_device": "Veilige goedkeuring via het apparaat"
      },
      "pinFallback": "RUBISE-PIN-codeterugval toestaan",
      "defaultPolicy": "Standaardbeleid voor beveiligde acties",
      "userSummary": "{{count}} toegewezen Companion-apparaten",
      "userSummary_one": "{{count}} toegewezen Companion-apparaat",
      "profileHelp": {
        "notification_only": "Ontvangt alleen meldingen en kan geen beveiligde acties goedkeuren.",
        "personal": "Een apparaat dat door één toegewezen gebruiker wordt beheerd. Komt in aanmerking voor veilige goedkeuring via het apparaat.",
        "shared_alarm_interface": "Een gedeelde alarmbediening. Het kan meldingen ontvangen, maar kan zich niet voor één gebruiker uitgeven voor veilige goedkeuring."
      },
      "empty": "Er zijn geen meldingsbestemmingen van de Companion-app geregistreerd. Zoek er eerst een via Apparaten.",
      "sosUnchanged": "Bevestigen en afsluiten van SOS behouden hun bestaande RUBISE-PIN-code- en vertrouwde-apparaatbeleid; deze instelling vergroot het SOS-gezag niet.",
      "securityWarning": "Wijs alleen een persoonlijk apparaat toe dat door deze gebruiker wordt beheerd. Gedeelde alarmtablets en apparaten die alleen meldingen ontvangen kunnen geen beveiligde acties goedkeuren.",
      "pinFallbackHelp": "Genereer de bestaande PIN-codeactie wanneer veilige goedkeuring niet veilig kan worden aangeboden. Bij een beveiligingsafwijking of replay wordt nooit teruggevallen nadat op de knop is getikt.",
      "secureApprovalHelp": "Sta toe dat dit persoonlijke apparaat na verificatie op het apparaat een in aanmerking komende meldingsactie goedkeurt. De toestemming is eenmalig, kortlevend en gebonden aan dit apparaat, deze gebruiker, deze actie en dit incident.",
      "description": "Wijs vertrouwde meldingsbestemmingen van de Companion-app toe aan RUBISE-gebruikers en kies hoe beveiligde alarmacties worden goedgekeurd. Het beheer van toegangsmiddelen is de bron van waarheid voor deze beveiligingsrelatie.",
      "unassign": "Apparaat ontkoppelen",
      "configure": "Beveiliging configureren",
      "usageProfile": "Gebruiksprofiel van het apparaat",
      "secureApproval": "Veilige goedkeuring via het apparaat",
      "title": "Persoonlijke Companion-apparaten",
      "ready": "Veilige goedkeuring via het apparaat is gereed.",
      "saved": "De beveiliging van het Companion-apparaat is opgeslagen.",
      "notReady": "Veilige goedkeuring via het apparaat is niet gereed: {{reason}}."
    },
    "errors": {
      "haReaderAddFailed": "De Home Assistant-lezer kon niet worden toegevoegd.",
      "defaultsSaveFailed": "De standaardwaarden voor toegangsmiddelen konden niet worden opgeslagen.",
      "activityLoadFailed": "De activiteit van het toegangsmiddel kon niet worden geladen.",
      "readerPolicySaveFailed": "Het lezerbeleid voor toegangsmiddelen kon niet worden opgeslagen.",
      "readerRestoreFailed": "De lezer van toegangsmiddelen kon niet worden hersteld.",
      "enrollmentFailed": "De registratie van het toegangsmiddel kon niet worden voltooid.",
      "bindingSaveFailed": "De lezerkoppeling voor het toegangsmiddel kon niet worden opgeslagen.",
      "haDiscoveryFailed": "De detectie van Home Assistant-lezers kon niet worden voltooid.",
      "esphomeDiscoveryFailed": "De detectie van ESPHome-lezers kon niet worden voltooid.",
      "policyTestFailed": "De test van het beleid voor toegangsmiddelen kon niet worden voltooid.",
      "bindingRemoveFailed": "De lezerkoppeling voor het toegangsmiddel kon niet worden verwijderd.",
      "activityCleanupFailed": "Het opruimen van de activiteit van het toegangsmiddel kon niet worden voltooid.",
      "fingerprintPreviewFailed": "Het voorbeeld van de vingerafdrukbescherming kon niet worden geladen.",
      "enrollmentStatusFailed": "De registratiestatus van het toegangsmiddel kon niet worden vernieuwd.",
      "fingerprintOperationFailed": "De bewerking voor vingerafdrukbescherming kon niet worden voltooid.",
      "readerLifecycleFailed": "De levenscyclusverandering van de lezer van toegangsmiddelen kon niet worden voltooid.",
      "alarm_not_disarmed": "Schakel het alarm uit voordat je een test start.",
      "test_busy": "Er loopt al een andere test of registratie. Probeer het opnieuw als die klaar is."
    },
    "capability": {
      "untrusted": "Niet vertrouwd",
      "identity_only": "Alleen identificeren",
      "authentication": "Verificatie",
      "direct_action": "Directe actie"
    },
    "actionTags": {
      "title": "Tags die acties uitvoeren",
      "count_one": "{{count}} tag",
      "count": "{{count}} tags",
      "edit": "Bewerken in Recepten",
      "purpose": "Waar is het voor?",
      "person": "Laten zien wie iemand is",
      "personHelp": "Een tag, kaart of vinger die als die persoon in- en uitschakelt.",
      "actions": "Acties uitvoeren",
      "actionsHelp": "Een sticker of code die lampen uitdoet, de nachtstand inschakelt en meer. Je stelt hem in bij Recepten.",
      "homeAssistantTitle": "Tags van Home Assistant",
      "homeAssistantHelp": "RUBISE heeft hier geen instellingen voor. Misschien gebruikt Home Assistant ze al in een automatisering.",
      "giveActions": "Acties geven",
      "makePersonal": "Persoonlijk maken",
      "open": "Deze tag tonen",
      "loadFailed": "De tags van Home Assistant konden niet worden geladen.",
      "labelFailed": "Het label kon niet worden geopend."
    }
  },
  "mqttReliability": {
    "queueDepth": "Berichten in de wachtrij",
    "overflow": "Weggelaten berichten",
    "expired": "Verlopen opdrachten",
    "duplicates": "Dubbele opdrachten",
    "retainedState": "Opgeslagen brokerstatus",
    "retainedPolicy": "Opgeslagen brokerwaarden",
    "ignore": "Opgeslagen waarden negeren",
    "cleanup": "Openstaande topicopruiming",
    "state_only": "Alleen opgeslagen status tonen",
    "trigger": "Opgeslagen waarden acties laten activeren"
  },
  "cameras": {
    "previewOff": "Automatisch voorbeeld uit",
    "genericMediaOnly": "Generic Camera publiceert video, geen detectiegebeurtenissen. De camerastatus ‘idle’ wijst niet op beweging of een persoon. Voeg een detectiebron van de fabrikant of via ONVIF toe, of kies hieronder een bestaande HA-entiteit.",
    "availableDetectionSources": "Detectiebronnen van Home Assistant",
    "chooseDetectionSource": "Kies een detectiebron",
    "sameDevice": "Hetzelfde apparaat",
    "sameDeviceSources": "niet-toegewezen bronnen op dit HA-apparaat",
    "noPublishedSources": "Home Assistant heeft geen detectie-entiteiten gepubliceerd. Een camerabeeld alleen kan geen persoonsdetectie bieden.",
    "catalogSafety": "Nieuwe bronnen beginnen alleen als diagnostiek. Kies een exacte persoonsbron en alarmzone voordat je ze voor het alarm inschakelt.",
    "refreshPartial": "De wijziging is mogelijk opgeslagen, maar de camerastatus kon niet worden vernieuwd. Vernieuw de pagina voordat je het opnieuw probeert.",
    "snapshotSourceFailed": "Home Assistant kon geen stilstaand beeld ophalen. Controleer de Still Image URL of de streambron van de camera in Home Assistant.",
    "snapshotNotSupported": "Deze camera heeft geen werkende snapshotbron. Configureer een provider voor stilstaande beelden in Home Assistant of gebruik ONVIF-snapshots.",
    "attention": "Aandacht nodig",
    "available": "Beschikbaar",
    "unavailable": "Niet beschikbaar",
    "configure": "Configureren",
    "save": "Opslaan",
    "close": "Sluiten",
    "onvif": {
      "password": "Wachtwoord",
      "up": "Omhoog kantelen",
      "zoom_in": "Inzoomen",
      "username": "Gebruikersnaam",
      "left": "Naar links pannen",
      "zoom_out": "Uitzoomen",
      "right": "Naar rechts pannen",
      "down": "Omlaag kantelen",
      "port": "ONVIF-poort",
      "add": "Camera toevoegen",
      "topics": "gebeurtenistopics",
      "ptzAvailable": "PTZ beschikbaar",
      "profiles": "mediaprofielen",
      "test": "Verbinding testen",
      "select": "Deze camera gebruiken",
      "ptzUnavailable": "Geen PTZ-mogelijkheid",
      "probeReady": "Verbinding geverifieerd",
      "relink": "ONVIF-camera opnieuw koppelen",
      "discover": "Lokale camera's zoeken",
      "title": "Directe ONVIF-camera toevoegen",
      "host": "Lokaal IP-adres van de camera",
      "name": "Weergavenaam (optioneel)",
      "ptzControls": "Camera pannen, kantelen en zoomen",
      "safeDefaults": "Gebeurtenistopics beginnen alleen als diagnostiek. Kies na de registratie expliciet een alarmingang.",
      "clockProblem": "De klok van de camera loopt verkeerd of kan niet worden gelezen, dus RUBISE negeert de detecties. Stel de datum en tijd van de camera in en controleer daarna een live detectie.",
      "haTransportGuidance": "Open in Home Assistant Instellingen > Apparaten en services > ONVIF > Configureren. Probeer voor de Tapo C200 eerst RTSP-transport UDP; UDP-multicast leverde in één test ook Person-gebeurtenissen, terwijl TCP/HTTP dat niet deed. Het RTSP-transport bepaalt de video, dus controleer voor elke camera een live Person-gebeurtenis voordat je de camera voor het alarm gebruikt."
    },
    "enable": "Inschakelen",
    "disable": "Uitschakelen",
    "exclude": "Uitsluiten",
    "restore": "Herstellen",
    "forget": "Vergeten",
    "reconcile": "Mogelijkheden vernieuwen",
    "lifecycle": {
      "managed": "Beheerd",
      "disabled": "Uitgeschakeld",
      "excluded": "Uitgesloten"
    },
    "zone": "Zone",
    "destination": {
      "diagnostics": "Alleen diagnostiek",
      "ignore": "Negeren",
      "alert_only": "Alleen melden",
      "alarm_sensor": "Alarmsensor"
    },
    "type": {
      "motion": "Beweging",
      "occupancy": "Aanwezigheid",
      "sound": "Geluid",
      "tamper": "Sabotage",
      "custom": "Aangepast",
      "pet": "Huisdier",
      "person": "Persoon",
      "vehicle": "Voertuig",
      "package": "Pakket",
      "doorbell": "Deurbel",
      "intrusion": "Binnendringing",
      "crying": "Huilende baby",
      "glass_break": "Brekend glas",
      "scene_change": "Scèneverandering",
      "line_crossing": "Lijnoverschrijding",
      "health_problem": "Cameraprobleem"
    },
    "title": "Camera's",
    "stopTest": "Test stoppen",
    "alertOnly": "Alleen melden",
    "working": "Bezig...",
    "openCamera": "Camera openen",
    "name": "Naam van de camera",
    "destinationLabel": "Gebruik in RUBISE",
    "add": "Camera beheren",
    "takeSnapshot": "Snapshot maken",
    "alarmSensors": "Camerasensoren",
    "lastDetection": "Laatste detectie",
    "detectionType": "Type detectie",
    "managed": "Beheerde camera's",
    "candidates": "Camera's van Home Assistant",
    "test": "Detecties testen",
    "group": {
      "home_assistant": "Camera's van Home Assistant",
      "onvif": "Directe ONVIF-camera's",
      "manual": "Generieke / handmatige camera's",
      "unavailable": "Niet beschikbaar / herstel nodig"
    },
    "discover": "Camera's zoeken",
    "noMedia": "Geen camera-entiteit",
    "detectionSource": "Detectie-entiteit",
    "snapshotLoading": "Snapshot laden",
    "addManual": "Camerabron toevoegen",
    "sourceEventType": "Type brongebeurtenis",
    "onvifTopic": "ONVIF-gebeurtenistopic",
    "keepZone": "Huidige zone behouden",
    "detections": "Detectiekanalen",
    "mapTopic": "Toevoegen als diagnostiek",
    "testObserved": "Waargenomen detecties",
    "addDetection": "Detectiebron toevoegen",
    "unknownTopics": "Niet-toegewezen ONVIF-topics",
    "snapshotAlt": "Snapshot van camera-installatie",
    "saved": "Camera-instellingen opgeslagen.",
    "identity": "Stabiele bronidentiteit",
    "empty": "Nog geen camera's beheerd.",
    "cameraEntity": "Camera-entiteit van Home Assistant (optioneel)",
    "errors": {
      "onvif_ptz_busy": "Er is al een andere PTZ-beweging bezig.",
      "onvif_credentials_invalid": "Voer de gebruikersnaam en het wachtwoord van de camera in.",
      "onvif_endpoint_invalid": "Voer een geldige lokale ONVIF-host en -poort in.",
      "onvif_connect_timeout": "De ONVIF-camera reageerde niet op tijd.",
      "onvif_ptz_failed": "De PTZ-opdracht is mislukt. De detectie wordt hierdoor niet beïnvloed.",
      "onvif_endpoint_already_managed": "Dit ONVIF-eindpunt wordt al door RUBISE beheerd.",
      "sensor_binding_conflict": "Deze entiteit is al aan een andere beheerde sensor gekoppeld.",
      "camera_zone_required": "Kies een zone voordat je deze detectie voor het alarm gebruikt.",
      "camera_test_already_active": "Er loopt al een test van cameradetectie. Stop die eerst.",
      "onvif_discovery_failed": "ONVIF-detectie is mislukt; voer het cameraadres handmatig in.",
      "camera_detection_entity_missing": "De detectie-entiteit is momenteel niet beschikbaar in Home Assistant.",
      "onvif_probe_busy": "Er lopen te veel cameraverbindingstests. Probeer het zo meteen opnieuw.",
      "onvif_ptz_unsupported": "Dit cameraprofiel ondersteunt geen veilige continue PTZ-beweging.",
      "camera_detection_source_conflict": "Deze detectiebron is al aan een ander camerakanaal toegewezen.",
      "camera_save_failed": "De cameraconfiguratie kon niet worden opgeslagen. Er zijn geen wijzigingen toegepast.",
      "onvif_discovery_unavailable": "Lokale ONVIF-detectie is niet beschikbaar; voer het cameraadres handmatig in.",
      "onvif_connect_failed": "Kon geen verbinding maken met de ONVIF-camera. Controleer het adres en de inloggegevens.",
      "camera_event_type_required": "Voer het exacte type brongebeurtenis in voordat je deze gebeurtenis voor meldingen of alarmen gebruikt.",
      "onvif_already_in_home_assistant": "Deze ONVIF-camera is al geconfigureerd in Home Assistant. Gebruik in plaats daarvan de HA-entiteiten ervan.",
      "onvif_dependency_unavailable": "De optionele ONVIF-bibliotheek kon niet worden geïnstalleerd. Cameradetecties van Home Assistant worden hierdoor niet beïnvloed.",
      "onvif_ptz_stop_failed": "De PTZ-stopopdracht is mislukt. Controleer de camerapositie; de time-out aan de apparaatkant zou de beweging moeten stoppen."
    },
    "onvifItem": "ONVIF-gebeurtenisitem (exacte invoer, bijv. ishuman)",
    "snapshotPrivacy": "Dit voorbeeld voor de installatie wordt niet door RUBISE opgeslagen.",
    "error": "De camerabewerking kon niet worden voltooid.",
    "snapshotUnavailable": "Home Assistant biedt voor deze camera geen snapshotproxy.",
    "forgetConfirm": "Deze camera en alle opgeslagen directe ONVIF-inloggegevens vergeten?",
    "snapshotFailed": "Het snapshotverzoek is mislukt; de cameradetectie wordt hierdoor niet beïnvloed.",
    "noDetections": "Er zijn geen detectiebronnen ingesteld. Voeg een ondersteunde Home Assistant-entiteit toe.",
    "discoveryUnavailable": "Camera's zoeken is niet beschikbaar. Beheerde cameradetecties blijven actief.",
    "intro": "Gebruik cameradetecties als alarmsensoren en meldingen. Home Assistant verzorgt de live video.",
    "manualMediaNote": "Bronnen met alleen video bieden geen detecties. Koppel een binaire sensor of gebeurtenisentiteit voor gebruik bij het alarm.",
    "monitor": "Monitor",
    "manage": "Beheren",
    "previous": "Vorige",
    "next": "Volgende",
    "seconds": "seconden",
    "off": "Uit",
    "detectedAt": "Gedetecteerd",
    "capturedAt": "Vastgelegd",
    "refreshPreview": "Stilstaand beeld vernieuwen",
    "noPreview": "Nog geen voorbeeld",
    "captureFailed": "Opname mislukt",
    "eventStills": "Stilstaande beelden van detecties",
    "captureInterval": "Automatisch voorbeeld",
    "noEventStills": "Geen stilstaande beelden van detecties",
    "captureQueued": "Opname van stilstaand beeld in de wachtrij.",
    "eventStillAlt": "Stilstaand beeld van cameradetectie",
    "captureOnDetection": "Een stilstaand beeld vastleggen bij deze detectie",
    "actionsMore": "Meer acties",
    "overview": "Overzicht",
    "diagnostics": "Diagnostiek",
    "useForAlerts": "Sensormeldingen",
    "useForAlarm": "Alarmactivering",
    "observedLive": "Live activiteit waargenomen",
    "inferredType": "Type afgeleid uit de naam",
    "advertisedOnly": "Beschikbaar, nog niet waargenomen",
    "addOrRepairSource": "Een detectiebron toevoegen of herstellen",
    "advancedSource": "Brongegevens en handmatige toewijzing",
    "neverObserved": "Nog geen detectieactiviteit vastgelegd",
    "motionWarning": "Algemene beweging kan worden geactiveerd door insecten, huisdieren of de gevoeligheid van de camera. Controleer echte gebeurtenissen voordat je dit voor het alarm gebruikt.",
    "access": "Toegang via mobiel",
    "mobileControls": "Camerabediening op mobiel",
    "mobileAccess": "Wie deze camera mag bekijken",
    "mobileAccessModes": {
      "admin_only": "Alleen beheerders",
      "all": "Alle mobiele profielen",
      "restricted": "Alleen gekozen gebruikers"
    },
    "mobileAccessAllow": "Toegestane gebruikers",
    "mobileAccessMode": "Weergavebeleid",
    "mobileAccessDeny": "Uitgesloten gebruikers",
    "addCatalogDetection": "Toevoegen uit catalogus",
    "addManualDetection": "Handmatig toevoegen"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "Opslag {used}; herstel {recovery}; vrij {free}",
      "capacityForecast": "Groei van het journaal {daily}/dag; reserve voor {days} dagen (zonder terugwinning)",
      "capacityWarning": "De opslag kan binnen 7 dagen de journaalreserve bereiken.",
      "pendingMutations": "In behandeling {count}; geschatte grootte {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "De export past binnen de limieten van de importer.",
      "importWarning": "De export zit dicht bij of buiten de limieten van de importer, of de compatibiliteit is onbekend.",
      "importNearLimit": "De export past, maar zit dicht bij een groottelimiet van de importer.",
      "importIncompatible": "De export voldoet niet aan de huidige limieten of het schema van de importer.",
      "importUnknown": "De compatibiliteit van de export is onbekend, omdat de HTTP-limiet niet beschikbaar is."
    }
  }
};
