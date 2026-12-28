export default {
  "meta": {
    "id": "de",
    "label": "German",
    "nativeLabel": "Deutsch",
    "category": "official"
  },
  "panel": {
    "app": {
      "title": "RUBISE Home Alarm",
      "panelFailed": "Das Panel von RUBISE Home Alarm konnte nicht geladen werden."
    },
    "tabs": {
      "overview": "Übersicht",
      "users": "Benutzer",
      "modes": "Modi",
      "zones": "Zonen",
      "sensors": "Sensoren",
      "rfBridge": "RF Bridge",
      "devices": "Geräte",
      "recipes": "Rezepte",
      "esphomeManager": "ESPHome-Manager",
      "notifications": "Benachrichtigungen",
      "sensorAlerts": "Sensor-Meldungen",
      "system": "System",
      "mqttManager": "MQTT-Manager",
      "help": {
        "overview": "Aktueller Alarmstatus und Einrichtungsübersicht.",
        "users": "PINs, Rollen und Zugangsdaten.",
        "modes": "Verhalten der Scharf-Modi.",
        "zones": "Sensorgruppen und Bereiche.",
        "sensors": "Verwaltete Alarmsensoren.",
        "sensorAlerts": "Meldungsregeln je Sensor.",
        "notifications": "Benachrichtigungsgeräte, Gruppen und Regeln.",
        "recipes": "Durch den Alarm ausgelöste Aktionen und Zeitpläne.",
        "devices": "Entitäten von Home Assistant erkennen.",
        "mqttManager": "MQTT-Bridge und Erkennung.",
        "rfBridge": "Anlernen und Diagnose integrierter RF-Sensoren.",
        "esphomeManager": "ESPHome-Geräte und YAML-Builder.",
        "system": "Globale Einstellungen.",
        "alarmCard": "Alarmkarte des Dashboards und Einrichtungshilfe anpassen.",
        "sos": "Stille Nötigung, Panikquellen und Notfall-Vorfälle."
      },
      "alarmCard": "Alarmkarte",
      "sos": "SOS / Nötigung"
    },
    "common": {
      "actions": "Aktionen",
      "add": "Hinzufügen",
      "adding": "Wird hinzugefügt …",
      "advancedMode": "Erweiterter Modus",
      "alarm": "Alarm",
      "all": "Alle",
      "apply": "Übernehmen",
      "available": "verfügbar",
      "bindings": "Zuordnung(en)",
      "cancel": "Abbrechen",
      "close": "Schließen",
      "change": "Ändern",
      "clear": "Leeren",
      "confirm": "Bestätigen",
      "conflict": "Die Einstellungen wurden an anderer Stelle geändert. Aktualisiere die Seite und prüfe alles, bevor du speicherst.",
      "continue": "Weiter",
      "copy": "Kopieren",
      "copied": "kopiert",
      "delete": "Löschen",
      "disable": "Deaktivieren",
      "diagnostics": "Diagnose",
      "disabled": "deaktiviert",
      "duplicate": "Duplizieren",
      "edit": "Bearbeiten",
      "enable": "Aktivieren",
      "enabled": "aktiviert",
      "error": "Fehler",
      "export": "Exportieren",
      "import": "Importieren",
      "inactive": "Inaktiv",
      "active": "Aktiv",
      "id": "ID",
      "language": "Sprache",
      "loading": "Wird geladen",
      "managed": "Verwaltet",
      "no": "Nein",
      "never": "nie",
      "none": "Keine",
      "refresh": "Aktualisieren",
      "reload": "Neu laden",
      "remove": "Entfernen",
      "replace": "Ersetzen",
      "retry": "Erneut versuchen",
      "reset": "Zurücksetzen",
      "resetStats": "Statistik zurücksetzen",
      "save": "Speichern",
      "saved": "Gespeichert",
      "saving": "Wird gespeichert …",
      "search": "Suchen",
      "settings": "Einstellungen",
      "showAll": "Alle anzeigen ({{count}})",
      "showAll_one": "Alle anzeigen ({{count}})",
      "showLess": "Weniger anzeigen",
      "unavailable": "nicht verfügbar",
      "unknown": "Unbekannt",
      "unsaved": "Nicht gespeichert",
      "validate": "Prüfen",
      "yes": "Ja",
      "states": {
        "disarmed": "Unscharf",
        "armed_home": "Scharf (Zuhause)",
        "armed_away": "Scharf (Abwesend)",
        "armed_night": "Scharf (Nacht)",
        "armed_vacation": "Scharf (Urlaub)",
        "armed_custom_bypass": "Scharf (Benutzerdefinierte Umgehung)",
        "arming_home": "Scharfschaltung (Zuhause)",
        "arming_away": "Scharfschaltung (Abwesend)",
        "arming": "Scharfschaltung",
        "pending": "Ausstehend",
        "triggered": "Ausgelöst",
        "sos_triggered": "SOS / Nötigung ausgelöst",
        "sos_cleared": "SOS / Nötigung beendet"
      },
      "print": "Drucken",
      "deleteConfirm": "{{name}} löschen?",
      "help": "Hilfe",
      "enabledLabel": "Aktiviert",
      "disabledLabel": "Deaktiviert",
      "typeToConfirm": "Gib zur Bestätigung den Text ein",
      "ok": "OK",
      "hide": "Ausblenden"
    },
    "errors": {
      "unexpected": "Ein unerwarteter Fehler ist aufgetreten",
      "loadConfig": "Die Konfiguration konnte nicht geladen werden",
      "panelSectionFailed": "Der Panelbereich konnte nicht geladen werden",
      "saveFailed": "Speichern fehlgeschlagen",
      "adminPinRequired": "Für diese Änderung ist die Admin-PIN erforderlich",
      "reloadFailed": "Neuladen fehlgeschlagen",
      "actionFailed": "Aktion fehlgeschlagen",
      "sectionFailedToLoad": "Der Panelbereich konnte nicht geladen werden",
      "sectionFailedToRender": "Der Panelbereich konnte nicht dargestellt werden",
      "configReloadFailed": "Neuladen der Konfiguration fehlgeschlagen",
      "retry": "Erneut versuchen",
      "reloadPanel": "Panel neu laden",
      "resumeRecovered": "Panel nach Browser-Wiederaufnahme wiederhergestellt",
      "activeTabUnavailable": "Der aktive Bereich ist nicht mehr verfügbar",
      "adminPinTitle": "Mit Admin-PIN bestätigen",
      "admin_pin_required": "Für diese Änderung ist die Admin-PIN erforderlich",
      "transitionRecovered": {
        "title": "Alarmübergang wiederhergestellt",
        "message": "Der vorherige Scharfschaltvorgang wurde nicht abgeschlossen und der Alarm wurde auf „Unscharf“ zurückgesetzt."
      },
      "adminPinNotEntered": "Nicht gespeichert. Diese Änderung braucht eine Admin-PIN.",
      "adminPinWrong": "Nicht gespeichert. Diese Admin-PIN ist falsch.",
      "door_side_unknown": "RUBISE hat die Tür nicht deutlich gehört. Öffne oder schließe sie einmal und antworte dann erneut.",
      "integrated_rf_bridge_disabled": "RF Bridge ist ausgeschaltet. Schalte sie in den RF-Bridge-Einstellungen ein.",
      "notifications_disabled": "Benachrichtigungen sind ausgeschaltet. Schalte sie unter Benachrichtigungen ein.",
      "notification_device_disabled": "Dieses Gerät empfängt noch keine RUBISE-Meldungen. Aktiviere es zuerst.",
      "no_enabled_notification_targets": "Noch ist kein Gerät für Benachrichtigungen aktiviert.",
      "pin_already_in_use": "Diese PIN wird bereits verwendet. Wähle eine andere.",
      "invalid_pin_format": "Eine PIN hat 4 bis 10 Ziffern."
    },
    "overview": {
      "currentState": "Aktueller Status",
      "armDisarm": "Scharf / Unscharf",
      "dashboards": "Dashboard",
      "enterPin": "PIN eingeben",
      "pinRequired": "PIN erforderlich",
      "submit": "Absenden",
      "cancelAction": "Abbrechen",
      "noActiveZones": "Keine aktiven Zonen",
      "sensorsOnline": "Sensoren online",
      "zonesCovered": "Abgedeckte Zonen",
      "recentActivity": "Letzte Aktivität",
      "cards": {
        "notificationTargets": "Benachrichtigungsziele",
        "sensorSummary": "Sensorübersicht",
        "systemSetup": "Systemeinrichtung",
        "automationSummary": "Automatisierungsübersicht",
        "companionTargets": "Companion-Benachrichtigungsziele",
        "cameras": "Verwaltete Kameras"
      },
      "metrics": {
        "enabled": "Aktiviert",
        "available": "Verfügbar",
        "unavailable": "Nicht verfügbar",
        "total": "Gesamt",
        "managed": "Verwaltet",
        "known": "Bekannt",
        "alerts": "Meldungen",
        "armModes": "Scharf-Modi",
        "visibleZones": "Sichtbare Zonen",
        "admins": "Admins",
        "otherUsers": "Weitere Benutzer",
        "alarmActions": "Alarmaktionen",
        "inputAdapters": "Eingangsadapter",
        "schedules": "Zeitpläne",
        "targets": "Ziele",
        "alertRules": "Meldungsregeln",
        "users": "Benutzer",
        "reactions": "Reaktionen",
        "actionSchedules": "Aktionszeitpläne",
        "vacationSchedules": "Urlaubszeitpläne",
        "alarmSchedules": "Alarmzeitpläne",
        "paired": "Angelernt",
        "warnings": "Warnungen",
        "bursts": "Bursts",
        "runtime": "Laufzeit",
        "devices": "Geräte",
        "panels": "Panels"
      },
      "status": {
        "allTargetsReachable": "Alle aktivierten Ziele erreichbar",
        "noEnabledTargets": "Keine aktivierten Benachrichtigungsziele",
        "noActiveSensorAlerts": "Keine aktiven Sensor-Meldungen",
        "historyPanelEnabled": "Verlaufsbereich aktiviert",
        "historyPanelDisabled": "Verlaufsbereich deaktiviert",
        "noAutomationRecipes": "Keine konfigurierten Automatisierungsrezepte",
        "moreUnavailable": "{{count}} weitere nicht verfügbar",
        "moreUnavailable_one": "{{count}} weiteres nicht verfügbar",
        "armModesEnabled": "{{count}} Scharf-Modi aktiviert",
        "armModesEnabled_one": "{{count}} Scharf-Modus aktiviert",
        "usersGuests": "{{users}} Benutzer, {{guests}} Gäste",
        "reactionsSchedules": "{{reactions}} Reaktionen, {{schedules}} Zeitpläne",
        "targetsCount": "{{count}} Ziele",
        "targetsCount_one": "{{count}} Ziel",
        "knownSensorsCount": "{{count}} bekannte Sensoren",
        "knownSensorsCount_one": "{{count}} bekannter Sensor",
        "sensorAlertsCount": "{{count}} Sensor-Meldungen",
        "sensorAlertsCount_one": "{{count}} Sensor-Meldung",
        "actionTargetsCount": "{{count}} Aktionsziele",
        "actionTargetsCount_one": "{{count}} Aktionsziel"
      },
      "hero": {
        "title": "Aktueller Alarmstatus",
        "description": "Die Übersicht ist ein Dashboard für Zustand und Navigation. Zum Scharf- und Unscharfschalten nutze die Smart-Alarm-Karte.",
        "ready": "Bereit",
        "protected": "Geschützt",
        "pending": "Wird scharf geschaltet oder wartet",
        "triggered": "Alarm ausgelöst",
        "triggeredBy": "Ausgelöst durch {{sensor}}",
        "exitDelay": "Ausgangsverzögerung: {{seconds}} s",
        "entryDelay": "Eingangsverzögerung: {{seconds}} s",
        "waiting": "Warte auf Aktualisierung",
        "lastActivity": "Letzte Aktivität: {{sensor}} · {{time}}",
        "noActivity": "Keine aktuelle Sensoraktivität"
      },
      "actions": {
        "openAlarmCard": "Alarmkarte öffnen",
        "openHistory": "Verlauf öffnen",
        "enableHistory": "Verlauf aktivieren",
        "openNotifications": "Benachrichtigungen öffnen",
        "openSensors": "Sensoren öffnen",
        "openSensorAlerts": "Sensor-Meldungen öffnen",
        "openSystem": "System öffnen",
        "openUsers": "Benutzer öffnen",
        "openRecipes": "Rezepte öffnen",
        "openRfBridge": "RF Bridge öffnen",
        "openEspHome": "ESPHome-Manager öffnen"
      },
      "tones": {
        "ok": "OK",
        "info": "Info",
        "warn": "Braucht Aufmerksamkeit",
        "critical": "Kritisch",
        "neutral": "Status"
      },
      "health": {
        "title": "Systemzustand",
        "description": "Kompakte Statuskarten für die wichtigsten Teilsysteme von RUBISE Home Alarm.",
        "notifications": {
          "title": "Benachrichtigungsziele",
          "ok": "Alle aktivierten Ziele erreichbar",
          "unavailable": "{{count}} Ziel(e) nicht verfügbar",
          "unavailable_one": "{{count}} Ziel nicht verfügbar",
          "disabled": "Benachrichtigungen deaktiviert"
        },
        "sensors": {
          "title": "Sensorübersicht",
          "ok": "Keine aktiven Sensoren gemeldet",
          "active": "{{count}} aktive Sensoren",
          "active_one": "{{count}} aktiver Sensor"
        },
        "system": {
          "title": "Systemeinrichtung",
          "ok": "Grundeinrichtung sieht bereit aus",
          "historyOff": "Verlaufsbereich deaktiviert"
        },
        "automation": {
          "title": "Automatisierungsübersicht",
          "summary": "{{reactions}} Reaktionen · {{schedules}} Zeitpläne",
          "invalid": "{{count}} ungültige Zeitpläne",
          "invalid_one": "{{count}} ungültiger Zeitplan"
        },
        "rfBridge": {
          "title": "RF Bridge",
          "active": "Laufzeit aktiv",
          "enabled": "Aktiviert, wartet auf Aktivität",
          "disabled": "Integrierte RF Bridge deaktiviert"
        },
        "esphome": {
          "title": "ESPHome-Manager",
          "summary": "{{count}} verwaltete Geräte",
          "summary_one": "{{count}} verwaltetes Gerät",
          "empty": "Keine verwalteten Geräte"
        }
      },
      "attention": {
        "title": "Braucht Aufmerksamkeit",
        "description": "Handlungsrelevante Punkte mit klarem Grund und klarer Auswirkung.",
        "notificationsDisabled": {
          "title": "Benachrichtigungen sind deaktiviert",
          "description": "RUBISE ist so konfiguriert, dass keine Benachrichtigungen zugestellt werden.",
          "reason": "Der globale Schalter „Benachrichtigungen“ ist aus.",
          "impact": "Alarm-, SOS- und Sensor-Meldungs-Ereignisse werden möglicherweise weiterhin aufgezeichnet, aber über die konfigurierten Ziele wird niemand benachrichtigt."
        },
        "noNotificationTargets": {
          "title": "Keine Benachrichtigungsziele konfiguriert",
          "description": "Es gibt kein Ziel für die Zustellung von Meldungen.",
          "reason": "Es ist weder eine mobile App noch ein Benachrichtigungsdienst oder ein eigenes Ereignisziel konfiguriert.",
          "impact": "Selbst bei aktivierten Benachrichtigungen kann RUBISE Alarm- oder Sensor-Meldungen nirgendwohin senden."
        },
        "notificationUnavailable": {
          "title": "{{count}} Benachrichtigungsziele nicht verfügbar",
          "title_one": "{{count}} Benachrichtigungsziel nicht verfügbar",
          "description": "Mindestens ein aktiviertes Benachrichtigungsziel ist derzeit nicht erreichbar.",
          "reason": "{{count}} aktivierte Ziele melden „nicht verfügbar“ oder keine Verfügbarkeit.",
          "reason_one": "{{count}} aktiviertes Ziel meldet „nicht verfügbar“ oder keine Verfügbarkeit.",
          "impact": "Wichtige Alarm- oder Sensor-Meldungen erreichen möglicherweise nicht jedes vorgesehene Gerät oder jeden Dienst."
        },
        "noManagedSensors": {
          "title": "Keine verwalteten Alarmsensoren",
          "description": "Die Alarmanlage hat keinen verwalteten Sensorbestand zum Auswerten.",
          "reason": "Es sind keine von RUBISE verwalteten Sensoren konfiguriert.",
          "impact": "Zonen und Alarm-Modi können das Haus nicht schützen, solange keine Sensoren hinzugefügt und zugewiesen sind."
        },
        "activeSensors": {
          "title": "{{count}} aktive Sensoren",
          "title_one": "{{count}} aktiver Sensor",
          "description": "Sensoren sind aktiv, solange der Alarmstatus sie relevant macht.",
          "reason": "Der Alarm ist scharf, wird scharf geschaltet, ausstehend oder ausgelöst, und {{count}} Sensoren sind aktiv.",
          "reason_one": "Der Alarm ist scharf, wird scharf geschaltet, ausstehend oder ausgelöst, und {{count}} Sensor ist aktiv.",
          "impact": "Offene oder aktive Sensoren können die Bereitschaft, die Ein- und Ausgangsverzögerung oder den aktuellen Auslösekontext beeinflussen."
        },
        "sensorAlertsDisabled": {
          "title": "Sensor-Meldungen konfiguriert, aber deaktiviert",
          "description": "Stille Präsenzmeldungen sind konfiguriert, werden aber nicht ausgelöst.",
          "reason": "Es gibt {{count}} Sensor-Meldungs-Regeln, während die Funktion „Sensor-Meldungen“ deaktiviert ist.",
          "reason_one": "Es gibt {{count}} Sensor-Meldungs-Regel, während die Funktion „Sensor-Meldungen“ deaktiviert ist.",
          "impact": "Der Hauptalarm bleibt unverändert, aber diese reinen Benachrichtigungsregeln benachrichtigen nicht, wenn passende Sensoren oder Zonen aktiv werden."
        },
        "historyDisabled": {
          "title": "Verlaufsbereich deaktiviert",
          "description": "Der detaillierte native Verlaufsbereich ist nicht registriert.",
          "reason": "Die Einstellung „Alarmverlauf“ ist aus.",
          "impact": "Die Übersicht kann weiterhin eine kurze Zusammenfassung der letzten Aktivität zeigen, aber detaillierte Zeitleisten, Wiedergabe, Heatmaps und Exporte sind über die Seitenleiste nicht verfügbar."
        },
        "noAdmins": {
          "title": "Keine Admin-Benutzer konfiguriert",
          "description": "Derzeit hat kein RUBISE-Benutzer die Admin-Rolle.",
          "reason": "Die Benutzerliste enthält keinen Benutzer mit Admin-Rolle.",
          "impact": "Verwaltungs- und Wiederherstellungsabläufe können unklar werden, weil Admin-Aktionen ein Admin-Konto benötigen."
        },
        "invalidSchedules": {
          "title": "{{count}} ungültige Zeitpläne",
          "title_one": "{{count}} ungültiger Zeitplan",
          "description": "Einige Zeitpläne der Rezepte konnten vom Planer nicht registriert werden.",
          "reason": "{{count}} Zeitpläne haben eine ungültige Zeit-, Tages-, Aktions- oder Sicherheitskonfiguration.",
          "reason_one": "{{count}} Zeitplan hat eine ungültige Zeit-, Tages-, Aktions- oder Sicherheitskonfiguration.",
          "impact": "Diese Zeitpläne laufen nicht, bis ihre Konfiguration korrigiert ist."
        },
        "noNextRun": {
          "title": "{{count}} Zeitpläne ohne nächsten Lauf",
          "title_one": "{{count}} Zeitplan ohne nächsten Lauf",
          "description": "Einige aktivierte Zeitpläne sind derzeit nicht für einen weiteren Lauf vorgesehen.",
          "reason": "{{count}} Zeitpläne sind aktiviert, haben aber keinen künftigen Ausführungszeitpunkt.",
          "reason_one": "{{count}} Zeitplan ist aktiviert, hat aber keinen künftigen Ausführungszeitpunkt.",
          "impact": "Der Zeitplan liegt möglicherweise absichtlich außerhalb des Geltungsbereichs, oder seine Tage, Zeit, Aktionen oder Moduslimits müssen angepasst werden."
        },
        "rfBridgeDisabled": {
          "title": "RF Bridge deaktiviert, obwohl Sensoren angelernt sind",
          "description": "Es gibt angelernte RF-Sensoren, aber die Laufzeit der integrierten RF Bridge ist aus.",
          "reason": "Die RF Bridge hat angelernte Sensoren gespeichert, während die integrierte RF-Aufnahme deaktiviert ist.",
          "impact": "Gespeicherte RF-Sensordefinitionen bleiben erhalten, aber Live-RF-Aktivität wird über die integrierte Bridge nicht verarbeitet."
        },
        "rfWarnings": {
          "title": "{{count}} Warnungen der RF Bridge",
          "title_one": "{{count}} Warnung der RF Bridge",
          "description": "Die Diagnose der RF Bridge hat Warngruppen gefunden, die möglicherweise geprüft werden müssen.",
          "reason": "Derzeit werden {{count}} Warngruppen der RF Bridge gemeldet.",
          "reason_one": "Derzeit wird {{count}} Warngruppe der RF Bridge gemeldet.",
          "impact": "Bei einigen RF-Sensoren kann es Probleme mit Zuordnung, Erkennung, Unterdrückung oder Auslösbarkeit geben."
        },
        "esphomeWarnings": {
          "title": "{{count}} ESPHome-Warnungen",
          "title_one": "{{count}} ESPHome-Warnung",
          "description": "Der ESPHome-Manager hat generierte oder gerätebezogene Warnungen.",
          "reason": "Derzeit werden {{count}} ESPHome-Warnungen gemeldet.",
          "reason_one": "Derzeit wird {{count}} ESPHome-Warnung gemeldet.",
          "impact": "Generierte Panels oder verwaltete Module funktionieren möglicherweise weiterhin, aber ihre Konfiguration sollte geprüft werden, bevor du dich darauf verlässt."
        },
        "labels": {
          "reason": "Grund:",
          "impact": "Warum das wichtig ist:"
        },
        "dismiss": "Ausblenden",
        "dismissAria": "{{title}} ausblenden",
        "dismissedDescription": "Die aktuellen Hinweise sind ausgeblendet. Sie kehren zurück, wenn sich der zugehörige Zustand ändert.",
        "showDismissed": "Ausgeblendete anzeigen ({{count}})",
        "showDismissed_one": "Ausgeblendete anzeigen ({{count}})",
        "notificationRuleNoRecipients": {
          "title": "„{{rule}}“ benachrichtigt niemanden",
          "description": "Diese Benachrichtigung ist aktiv, aber keine ihrer Gruppen hat ein aktiviertes Telefon oder Ziel.",
          "reason": "Jede Gruppe dieser Regel ist leer oder ihre Geräte sind deaktiviert oder keinem Admin zugewiesen.",
          "impact": "Tritt dies ein, zeichnet RUBISE es auf, aber niemand erhält eine Benachrichtigung. Füge der Gruppe ein Gerät hinzu oder wähle eine andere Gruppe."
        }
      },
      "registry": {
        "description": "Aktueller Betriebszustand aus gemeinsamen Backend-Prüfungen. Intakte optionale Systeme bleiben kompakt.",
        "openConfiguration": "Konfiguration prüfen",
        "healthySystems": "Intakte Systeme ({{count}})",
        "healthySystems_one": "Intakte Systeme ({{count}})",
        "loading": "Der Systemzustand wird geladen.",
        "states": {
          "healthy": "OK",
          "informational": "Info",
          "degraded": "Braucht Aufmerksamkeit",
          "critical": "Kritisch",
          "unknown": "Unbekannt",
          "disabled": "Deaktiviert",
          "not_configured": "Nicht konfiguriert"
        },
        "categories": {
          "core_protection": "Kernschutz",
          "communications": "Kommunikation",
          "automation": "Automatisierung",
          "integrity": "Integrität und Wartung"
        },
        "providers": {
          "alarm_runtime": "Alarm-Laufzeit",
          "protection_coverage": "Schutzabdeckung",
          "sensors": "Sensoren",
          "credentials_access": "Zugangsdaten und Zugriff",
          "notifications": "Benachrichtigungszustellung",
          "mqtt": "MQTT",
          "rf_bridge": "RF Bridge",
          "esphome": "ESPHome",
          "recipes": "Rezepte und Zeitpläne",
          "sensor_alerts": "Sensor-Meldungen",
          "storage": "Speicherzustand",
          "backup_recovery": "Sicherung und Wiederherstellung",
          "sos_duress": "SOS / Nötigung",
          "capability_registry": "Alarmaktionen",
          "guided_test": "Geführter Alarmtest",
          "phone_departure": "Telefon-Abgang",
          "history_retention": "Aufbewahrung des Verlaufs",
          "configuration_sync": "Konfigurationsabgleich",
          "cameras": "Kameras"
        },
        "summary": {
          "sos": "SOS-Vorfall aktiv: {{active}}",
          "phoneDeparture": "{{rules}} Smart-Arm-Regeln; {{profiles}} Standortprofile",
          "capabilities": "{{targets}} registrierte Ziele; {{unavailable}} nicht verfügbar",
          "sync": "Konfigurationsrevision {{revision}} ist synchronisiert",
          "history": "Aufbewahrung des Verlaufs: {{days}} Tage",
          "guidedTest": "Status des geführten Tests: {{status}}",
          "alarmRuntime": "Aktueller Status: {{state}}",
          "protection": "{{modes}} aktivierte Modi schützen {{sensors}} Sensoren",
          "sensors": "{{enabled}} aktiviert; {{unavailable}} nicht verfügbar",
          "notifications": "{{available}} von {{eligible}} aktivierten Zielen sind erreichbar",
          "mqtt": "{{subscriptions}} aktive Abonnements",
          "rfBridge": "{{paired}} angelernte Sensoren; Laufzeit aktiv: {{runtime}}",
          "esphome": "{{enabled}} aktivierte Geräte; {{unavailable}} nicht verfügbar; {{unknown}} warten auf Live-Status",
          "recipes": "{{active}} aktive Automatisierungen; {{invalid}} ungültig",
          "sensorAlerts": "{{rules}} Regeln; {{suspended}} ausgesetzt",
          "storage": "Schreibvorgänge im kanonischen Speicher werden überwacht",
          "backup": "{{snapshots}} Wiederherstellungs-Snapshots verfügbar",
          "checkFailed": "Diese Zustandsprüfung konnte nicht abgeschlossen werden",
          "unknown": "Der Zustand ist derzeit unbekannt",
          "access": "{{users}} Benutzer; {{admins}} Administratoren",
          "cameras": "{{enabled}} Kameraerkennungen im Einsatz; {{unavailable}} nicht verfügbar",
          "sosClear": "Kein aktiver SOS-Vorfall · Zustellziele: {{targets}}",
          "sosActive": "SOS-Vorfall aktiv · Zustellziele: {{targets}}",
          "rfBridgeRunning": "Empfänger läuft · angelernte Sensoren: {{paired}}",
          "rfBridgeStopped": "Empfänger gestoppt · angelernte Sensoren: {{paired}}"
        },
        "metrics": {
          "needs_review": "Prüfung nötig",
          "active_incident": "Aktiver Vorfall",
          "delivery_targets": "Zustellziele",
          "profiles": "Profile",
          "targets": "Ziele",
          "revision": "Revision",
          "retention_days": "Aufbewahrungstage",
          "active_session": "Aktive Sitzung",
          "state": "Status",
          "transition": "Übergang",
          "enabled_modes": "Aktivierte Modi",
          "protected_sensors": "Geschützte Sensoren",
          "zones": "Zonen",
          "enabled": "Aktiviert",
          "unavailable": "Nicht verfügbar",
          "active": "Aktiv",
          "users": "Benutzer",
          "admins": "Admins",
          "reachable": "Erreichbar",
          "needs_attention": "Brauchen Aufmerksamkeit",
          "unknown": "Unbekannt",
          "subscriptions": "Abonnements",
          "available": "Verfügbar",
          "paired": "Angelernt",
          "runtime": "Laufzeit",
          "warnings": "Warnungen",
          "invalid": "Ungültig",
          "rules": "Regeln",
          "suspended": "Ausgesetzt",
          "write_failures": "Schreibfehler",
          "blocked": "Schreiben blockiert",
          "recovery_snapshots": "Wiederherstellungs-Snapshots",
          "history_pending": "Verlauf wartet auf Speicherung",
          "oldest_unsaved_seconds": "Älteste ungespeicherte Änderung",
          "unmerged_bytes": "Verlauf noch nicht zusammengeführt",
          "merge_failures": "Fehler beim Zusammenführen",
          "cleanup_backlog": "Bereinigungsrückstand",
          "rf_pending": "RF-Lernen wartet auf Speicherung",
          "rf_unmerged_bytes": "RF-Lernen noch nicht zusammengeführt",
          "rf_commit_ms": "Letzte RF-Speicherzeit",
          "rf_cleanup_backlog": "RF-Bereinigungsrückstand",
          "pending_mutation_estimated_bytes": "Größe ungespeicherter Änderungen",
          "pending_mutation_count": "Ungespeicherte Änderungen",
          "capacity_warning": "Wenig Speicherplatz",
          "capacity_available": "Speicherplatzprüfung läuft",
          "recovery_archive_bytes": "Größe des Wiederherstellungsarchivs"
        },
        "issues": {
          "guidedTest": {
            "title": "Der letzte geführte Test muss geprüft werden",
            "description": "{{count}} Testpunkte sind fehlgeschlagen oder müssen von einem Administrator geprüft werden.",
            "description_one": "{{count}} Testpunkt ist fehlgeschlagen oder muss von einem Administrator geprüft werden.",
            "impact": "Der Schutz sollte erst als vollständig geprüft gelten, wenn diese Testpunkte gelöst sind."
          },
          "alarmUnavailable": {
            "title": "Alarm-Laufzeit nicht verfügbar",
            "description": "Die primäre Alarm-Entität ist derzeit nicht geladen.",
            "impact": "Auf Alarmstatus und Sicherheitsaktionen ist kein Verlass, bis die Laufzeit wieder funktioniert."
          },
          "transition": {
            "title": "Alarm-Übergang muss geprüft werden",
            "description": "Die Übergangsdiagnose meldet einen inkonsistenten oder fehlgeschlagenen Watchdog-Zustand.",
            "impact": "Eine Eingangs- oder Ausgangsverzögerung wird möglicherweise nicht wie erwartet abgeschlossen."
          },
          "noModes": {
            "title": "Keine Alarm-Modi aktiviert",
            "description": "Es kann nicht scharf geschaltet werden, weil jeder Alarm-Modus deaktiviert ist.",
            "impact": "Das Haus hat keinen nutzbaren Scharf-Modus."
          },
          "sensorsUnavailable": {
            "title": "{{count}} aktivierte Sensoren sind nicht verfügbar",
            "title_one": "{{count}} aktivierter Sensor ist nicht verfügbar",
            "description": "Konfigurierte Schutzsensoren fehlen oder sind in Home Assistant nicht verfügbar.",
            "impact": "Betroffene Bereiche melden Einbruchsaktivität möglicherweise nicht."
          },
          "notificationTarget": {
            "title": "Ein Benachrichtigungsziel braucht Aufmerksamkeit",
            "description": "Das aktivierte Ziel ist derzeit nicht verfügbar ({{reason}}).",
            "impact": "Alarm- oder SOS-Nachrichten an dieses Ziel kommen möglicherweise nicht an."
          },
          "mqtt": {
            "title": "MQTT ist aktiviert, aber nicht verfügbar",
            "description": "Die MQTT-Bridge kann die MQTT-Integration von Home Assistant derzeit nicht verwenden.",
            "impact": "Konfigurierte MQTT-Ein- und -Ausgänge werden möglicherweise nicht mehr aktualisiert."
          },
          "rfRuntime": {
            "title": "Laufzeit der RF Bridge inaktiv",
            "description": "Die integrierte RF Bridge ist aktiviert, aber keine Laufzeit ist aktiv.",
            "impact": "Die Aktivität angelernter RF-Sensoren erreicht den Alarm möglicherweise nicht."
          },
          "esphome": {
            "title": "{{name}} ist nicht verfügbar",
            "description": "RUBISE kann den ESPHome-Transport dieses Geräts derzeit nicht bestätigen. Aktuelle Firmware nutzt ihre periodische Zustandsprüfung; der Entitätsstatus ist nur ein Kompatibilitäts-Rückfall für ältere Firmware.",
            "impact": "Dieses Panel oder Modul empfängt oder sendet möglicherweise keine Alarm-Updates."
          },
          "sensorAlerts": {
            "title": "Regeln für Sensor-Meldungen müssen manuell repariert werden",
            "description": "{{count}} Regeln haben Abhängigkeiten von Benachrichtigungen verloren, die nicht automatisch wiederhergestellt werden können.",
            "description_one": "{{count}} Regel hat Abhängigkeiten von Benachrichtigungen verloren, die nicht automatisch wiederhergestellt werden können.",
            "impact": "Diese Regeln stellen keine Meldungen zu, bis ihre Ziele geprüft wurden."
          },
          "sensorAlertsSuspended": {
            "title": "Regeln für Sensor-Meldungen vorübergehend ausgesetzt",
            "description": "{{count}} Regeln warten auf entfernte Benachrichtigungsgeräte.",
            "description_one": "{{count}} Regel wartet auf entfernte Benachrichtigungsgeräte.",
            "impact": "Diese Regeln bleiben erhalten, können aber nichts zustellen, bis wieder ein geeigneter Weg verfügbar ist."
          },
          "storage": {
            "title": "Schreibvorgänge im kanonischen Speicher schlagen fehl",
            "description": "RUBISE hat {{count}} aufeinanderfolgende Schreibfehler im Speicher erkannt.",
            "description_one": "RUBISE hat {{count}} aufeinanderfolgenden Schreibfehler im Speicher erkannt.",
            "impact": "Konfigurationsänderungen überstehen einen Neustart möglicherweise nicht; prüfe sofort den Speicherzustand."
          },
          "backup": {
            "title": "Wiederherstellung fehlgeschlagen",
            "description": "Das letzte Wiederherstellungsprotokoll meldet eine fehlgeschlagene Wiederherstellung oder einen Rollback.",
            "impact": "Die Konfigurationsintegrität muss vor einer weiteren Wiederherstellung geprüft werden."
          },
          "checkFailed": {
            "title": "Eine Systemzustandsprüfung ist fehlgeschlagen",
            "description": "Ein Teilsystem konnte seinen aktuellen Zustand nicht ermitteln.",
            "impact": "Die übrigen Zustandsergebnisse bleiben gültig, aber der Status dieses Teilsystems ist unbekannt."
          },
          "history": {
            "title": "Aufbewahrung des Verlaufs ist ungültig",
            "description": "Der Alarmverlauf ist aktiviert, aber sein Aufbewahrungszeitraum ist ungültig.",
            "impact": "Bereinigung und Aufbewahrung des Verlaufs können nicht verlässlich arbeiten, bis die Einstellung korrigiert ist."
          },
          "sos": {
            "title": "SOS hat keinen Benachrichtigungsweg",
            "impact": "Notfallnachrichten können nicht zugestellt werden, bis ein Benachrichtigungsweg wiederhergestellt ist.",
            "description": "Ein SOS- oder Nötigungs-Vorfall ist aktiv, aber kein aktiviertes Benachrichtigungsziel ist geeignet."
          },
          "capabilities": {
            "title": "Ziele der Alarmaktionen müssen geprüft werden",
            "description": "{{count}} aktivierte Aktionsziele sind ausdrücklich nicht verfügbar.",
            "description_one": "{{count}} aktiviertes Aktionsziel ist ausdrücklich nicht verfügbar.",
            "impact": "Rezepte oder Steuerungen, die diese Ziele nutzen, werden möglicherweise nicht abgeschlossen."
          },
          "phoneDeparture": {
            "title": "Telefon-Abgang-Profile müssen geprüft werden",
            "description": "{{count}} Smart-Arm- oder Standortprofile haben ungültige Abhängigkeiten.",
            "description_one": "{{count}} Smart-Arm- oder Standortprofil hat ungültige Abhängigkeiten.",
            "impact": "Das abgangsbasierte Scharfschalten läuft möglicherweise nicht, bis diese Profile repariert sind."
          },
          "cameraDetection": {
            "title": "{{count}} Kameraerkennungs-Eingänge nicht verfügbar",
            "title_one": "{{count}} Kameraerkennungs-Eingang nicht verfügbar",
            "impact": "Betroffene Kamera-Alarm- oder -Meldekanäle können keine neuen Erkennungen melden.",
            "description": "Eine konfigurierte Kameraerkennungs-Entität fehlt oder ist in Home Assistant nicht verfügbar."
          },
          "noProtectingSensors": {
            "title": "Kein Sensor schützt dein Zuhause",
            "description": "Du hast Sensoren, aber kein aktivierter Scharf-Modus verwendet sie.",
            "impact": "Scharfschalten erkennt nichts, solange kein Modus eine Zone mit Sensoren überwacht."
          },
          "sensorAlertsNoPhone": {
            "description": "Melderegeln ohne Empfänger: {{count}}."
          }
        },
        "noConfigured": "Keine konfigurierten Systeme",
        "details": "Details ({{count}})",
        "details_one": "Details ({{count}})"
      },
      "activity": {
        "title": "Letzte Aktivität",
        "description": "Eine schlanke Ansicht der letzten Sensoraktivität. Das vollständige Ereignisprotokoll findest du im Verlauf.",
        "empty": "Noch keine letzte Aktivität verfügbar.",
        "unknownTime": "Unbekannte Zeit",
        "justNow": "gerade eben",
        "minutesAgo": "vor {{count}} Min.",
        "minutesAgo_one": "vor {{count}} Min.",
        "hoursAgo": "vor {{count}} Std.",
        "hoursAgo_one": "vor {{count}} Std."
      },
      "quickActions": {
        "title": "Schnellaktionen",
        "description": "Spring zum passenden Einrichtungs- oder Verwaltungsbereich.",
        "sensors": "Sensoren",
        "sensorAlerts": "Sensor-Meldungen",
        "notifications": "Benachrichtigungen",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome-Manager",
        "recipes": "Rezepte",
        "alarmCard": "Alarmkarte",
        "history": "Verlauf",
        "guidedTest": "Geführten Alarmtest starten"
      }
    },
    "users": {
      "title": "Benutzer",
      "addUser": "Benutzer hinzufügen",
      "editUser": "Benutzer bearbeiten",
      "name": "Name",
      "role": "Rolle",
      "pin": "PIN",
      "adminPin": "Admin-PIN",
      "adminPinAddHelp": "Erforderlich, um das Hinzufügen eines Benutzers zu autorisieren",
      "accountEnabled": "Konto aktiviert",
      "noUsers": "Keine Benutzer konfiguriert",
      "credentials": "Zugangsdaten",
      "credentialEnrollment": "Erfassung von Zugangsdaten",
      "pinLockout": "PIN-Sperre",
      "sosDuressMode": "Modus SOS / Nötigung",
      "sosSources": "SOS-Quellen",
      "rfidTags": "RFID-Tags",
      "fingerprints": "Fingerabdrücke",
      "roles": {
        "admin": "Admin",
        "user": "Benutzer",
        "guest": "Gast"
      },
      "errors": {
        "adminPinRequiredAdd": "Zum Hinzufügen von Benutzern ist die Admin-PIN erforderlich",
        "nameRequired": "Ein Name ist erforderlich",
        "pinRequired": "Eine PIN ist erforderlich",
        "pinMin4": "Die PIN muss mindestens 4 Ziffern haben",
        "addFailed": "Benutzer konnte nicht hinzugefügt werden",
        "saveFailed": "Benutzer konnte nicht gespeichert werden",
        "currentAdminPinRequired": "Die aktuelle Admin-PIN ist erforderlich",
        "newPinRequired": "Eine neue PIN ist erforderlich",
        "pinsDoNotMatch": "Die PINs stimmen nicht überein",
        "changePinFailed": "Die PIN konnte nicht geändert werden",
        "adminPinRequiredRemove": "Zum Entfernen von Benutzern ist die Admin-PIN erforderlich",
        "removeFailed": "Der Benutzer konnte nicht entfernt werden",
        "lockoutMaxFailures": "Die maximale Zahl an Fehlversuchen muss zwischen 1 und 50 liegen",
        "lockoutInitial": "Die anfängliche Sperrdauer muss zwischen 1 und 86400 Sekunden liegen",
        "lockoutMultiplier": "Der Multiplikator muss zwischen 1 und 100 liegen",
        "confirmDefaultSosPin": "Bestätige die Standard-SOS-PIN, bevor du SOS aktivierst",
        "adminPinRequired": "Die Admin-PIN ist erforderlich",
        "sosPinMin6": "Die SOS-PIN muss mindestens 6 Ziffern haben",
        "pickManagedSensor": "Wähle zuerst einen verwalteten Sensor",
        "managedSensorNotFound": "Verwalteter Sensor nicht gefunden",
        "selectManagedPanel": "Wähle eine verwaltete Alarmzentrale",
        "credentialStartFailed": "Die Erfassung konnte nicht gestartet werden",
        "credentialUpdateFailed": "Die Zugangsdaten konnten nicht aktualisiert werden",
        "credentialRemoveFailed": "Die Zugangsdaten konnten nicht entfernt werden",
        "credentialCancelFailed": "Die Erfassung konnte nicht abgebrochen werden",
        "fingerprint_slot_in_use": "Ein anderer Fingerabdruck nutzt jetzt diesen Slot. Lösche diesen hier und erfasse den Finger neu.",
        "enrollment_active": "Eine andere Erfassung läuft noch. Brich sie zuerst ab oder warte, bis sie endet."
      },
      "lockout": {
        "enable": "Sperre aktivieren",
        "enableHelp": "Zugang nach wiederholten PIN-Fehlern sperren",
        "logFailedAttempts": "Fehlversuche protokollieren",
        "logFailedAttemptsHelp": "Jede falsche PIN im Aktivitätsverlauf aufzeichnen",
        "maxFailures": "Maximale Fehlversuche vor der Sperre",
        "maxFailuresHelp": "Aufeinanderfolgende falsche PINs, die die erste Sperre auslösen",
        "initialDuration": "Anfängliche Sperrdauer",
        "initialDurationHelp": "Wie lange die erste Sperre dauert",
        "escalationMultiplier": "Steigerungsfaktor",
        "escalationMultiplierHelp": "Jede weitere Sperre dauert so viel mal länger",
        "units": {
          "failures": "Fehlversuche",
          "seconds": "Sekunden",
          "multiplier": "x"
        }
      },
      "sos": {
        "warning": "SOS-Quellen sollten eigene, ausschließlich für Notfälle vorgesehene Eingänge sein. Wird hier ein verwalteter Sensor verwendet, wird er in eine versteckte SOS-Zone verschoben und von allen normalen Alarm-Modi ausgenommen.",
        "activeIncident": "Aktiver Vorfall: {{type}} um {{time}}",
        "noActiveIncident": "Kein aktiver SOS-Vorfall",
        "enable": "Modus SOS / Nötigung aktivieren",
        "enableHelp": "Erlaubt der Nötigungs-PIN und den konfigurierten Quellen, SOS-Vorfälle zu erzeugen",
        "confirmDefaultPin": "Standard-SOS-PIN bestätigen",
        "confirmDefaultPinHelp": "Erforderlich vor dem Aktivieren, solange eine Notfall-PIN noch ihren Standardwert verwendet.",
        "enablePin": "SOS-PIN aktivieren",
        "enablePinHelp": "Die dedizierte SOS-PIN für Scharf- und Unscharf-Aktionen erkennen",
        "allowDuringLockout": "Während der Sperre erlauben",
        "allowDuringLockoutHelp": "SOS-PIN und Nötigungs-PIN funktionieren auch während der PIN-Sperre. Nach 3 falschen PINs sind alle PINs blockiert, bis die Sperre endet.",
        "pinBehavior": "PIN-Verhalten",
        "pinBehaviorHelp": "Stilles Unscharfschalten ist für erzwungene Unscharfschaltungen gedacht",
        "sourceBehavior": "Verhalten der Quelle",
        "sourceBehaviorHelp": "Eigenständiges SOS lässt den Alarmstatus unverändert",
        "silentDisarm": "Stilles Unscharfschalten",
        "standaloneSos": "Eigenständiges SOS",
        "logIncidents": "SOS-Vorfälle protokollieren",
        "logIncidentsHelp": "Einträge im SOS-Prüfprotokoll speichern, das nur Admins sehen",
        "requireAdminClear": "Admin-PIN zum Abschließen verlangen",
        "requireAdminClearHelp": "Wenn aktiviert, erfordert das Abschließen eines Vorfalls eine Admin-PIN",
        "notifyGroupsHelp": "Ziele für die Benachrichtigungsregel sos_triggered",
        "notifyDevices": "Geräte benachrichtigen",
        "notifyDevicesHelp": "Direkte Geräteziele für die Benachrichtigungsregel sos_triggered",
        "noEnabledDevices": "Keine aktivierten Geräte",
        "noSources": "Keine SOS-Quellen konfiguriert",
        "sourceMetaManaged": "Verwalteter Sensor {{id}} – {{summary}}",
        "sourceMetaLegacy": "Altquelle",
        "sourceStatus": "{{summary}} – {{state}}",
        "changePin": "SOS-PIN ändern",
        "addSource": "Quelle hinzufügen",
        "changePinTitle": "SOS-PIN ändern",
        "newPin": "Neue SOS-PIN",
        "confirmPin": "SOS-PIN bestätigen",
        "pinMinHelp": "Mindestens 6 Ziffern",
        "clearIncidentTitle": "SOS-Vorfall abschließen",
        "clearWarning": "Das Abschließen von SOS bestätigt den aktiven Vorfall.",
        "clearAdminDisabled": "Die Admin-PIN-Pflicht ist für das Abschließen deaktiviert.",
        "clearPolicyTitle": "Abschluss-Richtlinie",
        "clearPolicyWarning": "Das Ändern dieser Einstellung erfordert eine Admin-PIN.",
        "addSourceTitle": "SOS-Quelle hinzufügen",
        "editSourceTitle": "SOS-Quelle bearbeiten",
        "sourceDialogWarning": "SOS-Quellen müssen zuerst in den Tabs „Sensoren“ oder „Geräte“ als verwaltete Sensoren hinzugefügt werden. Wähle hier einen dedizierten, nur für Notfälle vorgesehenen Sensor; er wird aus den normalen Zonen entfernt und in die versteckte SOS-Zone gelegt.",
        "sourceDialogHelp": "Der gewählte Sensor kann SOS über Ereignisse der RF Bridge, HA-Entitätszuordnungen, externe Ereignisquellen oder manuelle bzw. eigene Sensor-Einspeisungen auslösen, solange diese Eingänge zu diesem verwalteten Sensor führen.",
        "pickManagedSensor": "Verwaltete Sensorquelle wählen …",
        "noManagedSensors": "Keine verwalteten Sensoren verfügbar. Füge den Notfalleingang zuerst unter „Sensoren“ oder „Geräte“ hinzu und kehre dann hierher zurück.",
        "supportedThrough": "Unterstützt über: {{summary}}",
        "movedToTab": "Das Verhalten bei SOS und Nötigung wird jetzt im Tab „SOS / Nötigung“ konfiguriert. Die Zugangsdaten der Benutzer bleiben hier; Notfallverhalten, Quellen und Vorfall-Werkzeuge befinden sich im eigenen Ablauf.",
        "openSosTab": "SOS / Nötigung öffnen"
      },
      "dialogs": {
        "changePinTitle": "PIN ändern – {{name}}",
        "currentAdminPin": "Aktuelle Admin-PIN",
        "newPin": "Neue PIN",
        "confirmNewPin": "Neue PIN bestätigen",
        "removeUserTitle": "Benutzer entfernen – {{name}}",
        "removeUserWarning": "Dadurch wird {{name}} endgültig aus dem System entfernt. Der Name erscheint nicht mehr in künftigen Einträgen des Aktivitätsprotokolls. Um den Verlauf zu behalten und den Zugang dennoch zu verhindern, wähle stattdessen „Bearbeiten“ und deaktiviere das Konto.",
        "removalAuthHelp": "Erforderlich, um das Entfernen zu autorisieren",
        "removeUser": "Benutzer entfernen"
      },
      "credentialsPanel": {
        "help": "Hardware-Zugangsdaten folgen den bestehenden Rollenberechtigungen dieses Benutzers.",
        "addTag": "Tag hinzufügen",
        "addRfid": "RFID hinzufügen",
        "addFingerprint": "Fingerabdruck hinzufügen",
        "rfidTags": "RFID-Tags",
        "fingerprints": "Fingerabdrücke",
        "tagIdentities": "Tag-Identitäten",
        "noRfid": "Keine RFID-Zugangsdaten zugewiesen.",
        "noFingerprints": "Keine Fingerabdruck-Zugangsdaten zugewiesen.",
        "noTagIdentities": "Keine einheitlichen Tag-Identitäten zugewiesen.",
        "rfidTag": "RFID-Tag",
        "fingerprint": "Fingerabdruck",
        "tagIdentity": "Tag-Identität",
        "noTagAliases": "Keine Aliasse",
        "linkAlias": "Alias verknüpfen",
        "revokeAlias": "Alias widerrufen",
        "deleteAlias": "Alias löschen",
        "revoked": "Widerrufen",
        "unverified": "Nicht verifiziert",
        "finger": "Finger {{id}}",
        "maskedUidUnavailable": "Maskierte UID nicht verfügbar",
        "panel": "Panel {{id}}",
        "confidence": "Konfidenz {{value}}",
        "created": "Erstellt {{value}}",
        "lastUsed": "Zuletzt verwendet {{value}}",
        "noActiveEnrollment": "Keine aktive Erfassung von Zugangsdaten.",
        "fingerprintEnrollmentActive": "Fingerabdruck-Erfassung aktiv",
        "rfidEnrollmentActive": "RFID-Erfassung aktiv",
        "tagEnrollmentActive": "Tag-Erfassung aktiv",
        "enrollmentUser": "Benutzer: {{user}}",
        "enrollmentPanel": "Panel: {{panel}}",
        "enrollmentReader": "Leser: {{reader}}",
        "enrollmentStarted": "Gestartet: {{time}}",
        "enrollmentExpires": "Läuft ab: {{time}}",
        "fingerSlot": "Finger-Slot: {{id}}",
        "tagScanProgress": "Tag-Scans aufgenommen: {{count}} von 2. Scanne denselben Tag ein zweites Mal, um ihn zu verifizieren.",
        "tagScanProgress_one": "Tag-Scans aufgenommen: {{count}} von 2. Scanne denselben Tag ein zweites Mal, um ihn zu verifizieren.",
        "capturedAlias": "Erfasster Alias: {{value}}",
        "cancelEnrollment": "Erfassung abbrechen",
        "addCredentialTitle": "{{type}} hinzufügen – {{user}}",
        "addTagTitle": "Tag hinzufügen – {{user}}",
        "linkAliasTitle": "Alias verknüpfen – {{name}}",
        "enrollHelp": "Startet ein Erfassungsfenster von 3 Minuten auf der gewählten verwalteten Alarmzentrale. Der nächste Vorgang „{{event}}“ wird diesem Benutzer zugeordnet.",
        "tagEnrollHelp": "Startet ein geführtes Erfassungsfenster für Tags. Scans während der Erfassung werden nur für die Einrichtung aufgenommen und schalten den Alarm weder scharf noch unscharf. Scanne denselben Tag zweimal und bestätige dann.",
        "linkAliasHelp": "Dadurch wird der gewählten Tag-Identität ein neuer leserspezifischer Alias hinzugefügt. Die bestehende Identität und die Berechtigungen bleiben gleich.",
        "fingerprintCompletion": "Abschluss der Fingerabdruck-Erfassung",
        "rfidScan": "Scan eines RFID-Tags",
        "selectPanel": "Verwaltete Alarmzentrale wählen …",
        "defaultHaTagReader": "Standard-Tag-Leser (Home Assistant)",
        "labelOptional": "Bezeichnung (optional)",
        "fingerprintLabelHelp": "Anzeigename für diesen gespeicherten Fingerabdruck",
        "rfidLabelHelp": "Anzeigename für diesen gespeicherten Tag",
        "tagIdentityLabelHelp": "Anzeigename für diese einheitliche Tag-Identität",
        "startEnrollment": "Erfassung starten",
        "startTagEnrollment": "Tag-Erfassung starten",
        "starting": "Wird gestartet …",
        "confirmTagTitle": "Tag-Erfassung bestätigen",
        "confirmTagHelp": "Bestätige den verifizierten Tag-Alias {{value}}. Rohe Tag-IDs werden in diesem Panel nie angezeigt oder gespeichert.",
        "confirmTag": "Tag bestätigen",
        "confirming": "Wird bestätigt …",
        "confirmTagFailed": "Die Tag-Erfassung konnte nicht bestätigt werden.",
        "tagProtection": "Tag-Schutz",
        "compositeProtected": "UID + NDEF geschützt",
        "compositeProtectedHelp": "Die strenge kombinierte Verifizierung erfordert dieselbe Hardware-UID und den vollständigen, geordneten NDEF-Inhalt an einem PN532-Leser.",
        "uidOnlyLegacy": "Nur UID · schwächer",
        "uidOnlyLegacyHelp": "Diese ältere Zugangsdaten-Art verifiziert nur die Hardware-UID und kann geklont werden. Scanne sie zweimal mit einem PN532-Leser neu, um sie aufzuwerten.",
        "compositeEnrollmentHelp": "Dieser PN532-Leser speichert nach zwei übereinstimmenden Scans einen strengen Fingerabdruck aus UID + vollständigem NDEF.",
        "uidOnlyEnrollmentWarning": "Dieser Leser kann NDEF nicht verifizieren. Die Erfassung erfolgt nur mit UID und bietet schwächeren Schutz gegen Klonen.",
        "tagDetails": "Unkritische Tag-Details",
        "haUuidPresent": "Tag-UUID von Home Assistant vorhanden",
        "haUuidAbsent": "Keine Tag-UUID von Home Assistant",
        "uidStage": "Hardware-UID",
        "ndefStage": "NDEF-Inhalt",
        "haUuidStage": "UUID von Home Assistant",
        "notRequired": "Nicht erforderlich",
        "revokeAliasTitle": "Tag-Alias widerrufen",
        "revokeAliasHelp": "Das Widerrufen von {{value}} deaktiviert diesen Alias, behält aber die Prüfspur und den Eintrag der Tag-Identität.",
        "deleteAliasTitle": "Tag-Alias löschen",
        "deleteAliasHelp": "Das Löschen von {{value}} entfernt diesen Alias aus der Identität. Nutze „Widerrufen“, wenn du einen sichtbaren deaktivierten Eintrag behalten willst.",
        "removeRfidTitle": "RFID-Tag entfernen",
        "removeFingerprintTitle": "Fingerabdruck entfernen",
        "removeHelp": "Dadurch wird {{name}} entfernt. Beim Entfernen eines Fingerabdrucks wird auch der Slot im physischen Leser gelöscht, bevor die Backend-Zuordnung entfernt wird.",
        "removing": "Wird entfernt …",
        "cancelTitle": "Erfassung der Zugangsdaten abbrechen",
        "cancelHelp": "Das Abbrechen aus derselben Sitzung erfordert in der Regel keine Admin-PIN. Fordert das Backend eine an, gib sie hier ein und versuche es erneut.",
        "adminPinOptional": "Admin-PIN (optional)",
        "cancelling": "Wird abgebrochen …",
        "enrollmentErrors": {
          "wrong_reader": "Scanne am gewählten Leser.",
          "wrong_source": "Scanne über den gewählten Quellentyp.",
          "reader_enrollment_disabled": "Die Erfassung ist für diesen Leser deaktiviert.",
          "credential_value_missing": "Der Scan enthielt keinen verwendbaren Tag-Wert.",
          "enrollment_mismatch": "Der zweite Scan stimmte nicht mit dem ersten überein. Scanne denselben Tag erneut.",
          "ndef_unavailable": "Der Leser konnte die für diese Zugangsdaten erforderliche NDEF-Nachricht nicht lesen.",
          "ndef_malformed": "Der Tag lieferte fehlerhaften NDEF-Inhalt.",
          "ndef_too_large": "Die NDEF-Nachricht überschreitet das Sicherheitslimit von 2 KiB.",
          "reader_cannot_verify_composite": "Der gewählte Leser kann keine kombinierten Tag-Zugangsdaten verifizieren. Verwende einen PN532-Leser mit aktueller RUBISE-Firmware.",
          "ha_tag_uuid_invalid": "Die NDEF-Nachricht enthält eine ungültige Tag-UUID von Home Assistant.",
          "device_failed": "Das Fingerabdruckmodul konnte die Erfassung nicht abschließen.",
          "fingerprint_slot_owned": "Dieser Fingerabdruck ist bereits für einen RUBISE-Benutzer erfasst. Es wurde nichts geändert.",
          "storage_write_failed": "Das Modul konnte das Fingerabdruck-Template nicht speichern. Prüfe das Modul und versuche es erneut.",
          "features_not_found": "Der Sensor konnte nicht genug Fingerabdruck-Details extrahieren. Setze den Finger neu auf und versuche es erneut.",
          "sensor_error": "Der Fingerabdrucksensor hat den Erfassungsvorgang abgelehnt. Prüfe seine Verbindung und versuche es erneut.",
          "image_too_messy": "Das Fingerabdruck-Bild war zu unklar. Reinige den Sensor, setze den Finger neu auf und versuche es erneut.",
          "invalid_slot": "Das Modul hat den gewählten Fingerabdruck-Slot abgelehnt. Aktualisiere die Liste der gespeicherten Slots und versuche es erneut.",
          "scans_do_not_match": "Die beiden Fingerabdruck-Scans stimmten nicht überein. Es wurde nichts erfasst; versuche es mit demselben Finger erneut und setze ihn zwischen den Scans neu auf.",
          "wrong_reader_named": "Dieser Scan kam von {{reader}}. Scanne am gewählten Leser, oder brich ab und wähle stattdessen {{reader}}.",
          "wrong_reader_disabled": "Dieser Scan kam von {{reader}}. Dieser Leser ist ausgeschaltet. Brich ab, aktiviere {{reader}} unter „Leserzuordnungen“ und wähle ihn bei der neuen Erfassung aus."
        },
        "tagVerified": "Tag verifiziert – 2 von 2 übereinstimmenden Scans aufgenommen.",
        "waitingForConfirmation": "Warte auf Bestätigung durch einen Admin.",
        "confirmationExpiresIn": "Bestätigung läuft ab in: {{time}}",
        "confirmErrors": {
          "invalid_admin_pin": "Die Admin-PIN wurde nicht akzeptiert. Der verifizierte Tag wartet weiterhin auf Bestätigung.",
          "config_lock_required": "Eine Autorisierung durch die Konfigurationssperre ist erforderlich.",
          "enrollment_not_found": "Diese Erfassungssitzung existiert nicht mehr. Starte die Erfassung erneut.",
          "enrollment_not_verified": "Scanne denselben Tag zweimal, bevor du bestätigst.",
          "enrollment_expired": "Das Fenster für den Tag-Scan ist abgelaufen. Starte die Erfassung erneut.",
          "confirmation_expired": "Das Bestätigungsfenster ist abgelaufen. Starte die Erfassung erneut.",
          "credential_missing": "Die verifizierten Zugangsdaten sind nicht mehr verfügbar. Starte die Erfassung erneut.",
          "credential_already_assigned_same_user": "Dieser Tag ist diesem Benutzer bereits zugewiesen.",
          "credential_already_assigned_other_user": "Dieser Tag ist bereits einem anderen RUBISE-Benutzer zugewiesen. Entferne oder übertrage ihn, bevor du ihn erneut erfasst.",
          "user_not_found": "Der gewählte Benutzer existiert nicht mehr.",
          "reader_not_found": "Der gewählte Tag-Leser existiert nicht mehr.",
          "reader_disabled": "Der gewählte Tag-Leser ist deaktiviert.",
          "storage_failed": "Die Zugangsdaten konnten nicht gespeichert werden. Der verifizierte Tag bleibt verfügbar; versuche es erneut.",
          "instance_reloaded": "Die Erfassung wurde abgebrochen, weil RUBISE Home Alarm neu geladen wurde. Starte die Erfassung erneut."
        },
        "fingerprintSavedAs": "Gespeichert als {{label}}.",
        "enrollmentExpiresIn": "Erfassung läuft ab in: {{time}}",
        "fingerprintSuccess": "Fingerabdruck erfolgreich erfasst.",
        "fingerprintFailed": "Fingerabdruck-Erfassung beendet: {{reason}}",
        "fingerprintProgress": "Fingerabdruck-Aufnahme {{current}} von {{total}} akzeptiert.",
        "fingerprintReposition": "Nimm den Finger weg, setze ihn neu auf und scanne erneut.",
        "fingerprintReady": "Lege denselben Finger {{total}}-mal auf den Sensor. Nimm ihn nach jeder akzeptierten Aufnahme weg und setze ihn neu auf.",
        "fingerprintFinalizing": "Beide Scans wurden akzeptiert. Das gespeicherte Template wird geprüft und seine geschützte Zuordnung festgeschrieben …",
        "tagReaderChoiceHelp": "Wähle den Leser, an dem du den Tag scannst. Scanne den Tag nach dem Start der Erfassung zweimal.",
        "tagScanFirst": "Scanne den Tag am gewählten Leser.",
        "tagReviewHelp": "Prüfe die Details, starte dann die Erfassung und scanne den Tag zweimal an diesem Leser.",
        "tagEnrolled": "Tag erfasst",
        "rfidEnrolled": "RFID-Zugangsdaten erfasst",
        "fingerprintEnrolled": "Fingerabdruck erfasst",
        "enrollmentFailed": "Die Erfassung wurde nicht abgeschlossen",
        "enrollmentEnded": "Erfassung beendet: {{reason}}",
        "panelScannerGroup": "Scanner der Alarmzentrale",
        "panelScannerBusy": "{{panel}} (belegt)",
        "panelScannerHelp": "Das Panel zeigt den Namen der Person an und registriert den nächsten QR-Code, Barcode oder NFC-Tag, den es liest. Ein Scan genügt.",
        "copyNote": "Gedruckte QR-Codes und Barcodes lassen sich kopieren. Verwende sie dort, wo eine Kopie ein vertretbares Risiko ist.",
        "panelScanTitle": "Am Alarm-Panel scannen",
        "panelScanWaiting": "Warte auf einen Scan an {{panel}}.",
        "panelScanRegistered": "Registriert: {{value}}",
        "panelScanSameUser": "Diese Person hat diesen Code oder Tag bereits.",
        "panelScanOtherUser": "Dieser Code oder Tag gehört bereits jemand anderem. Es wurde nichts geändert.",
        "panelScanExpired": "Es wurde nicht rechtzeitig etwas gescannt.",
        "panelScanCancelled": "Die Scan-Anfrage wurde abgebrochen.",
        "panelScanAction": "Am Alarm-Panel scannen",
        "panelScannerChoose": "Oder mit einem Alarm-Panel-Tablet scannen:",
        "panelScanHold": "{{panel}} fordert jetzt zum Scannen für {{user}} auf. Halte den QR-Code, Barcode oder NFC-Tag an die Kamera oder den NFC-Leser.",
        "panelScanHelp": "Registriere einen QR-Code, Barcode oder NFC-Tag mit der Kamera oder dem NFC-Leser eines Tablets, auf dem die RUBISE App als Alarm-Panel läuft. Ein Scan genügt. Administratoren können das auch direkt in der RUBISE App tun: „Codes und Tags registrieren“, am Panel unter „Leser für Zugangsdaten“ oder auf ihrem Telefon unter „Werkzeuge“.",
        "panelScanNoPanels": "Es ist noch kein Alarm-Panel verbunden. Gib einem Tablet in der RUBISE App die Rolle „Alarm-Panel“, um hier damit zu scannen."
      },
      "temporaryAccess": {
        "title": "Befristeter Zugang",
        "addGuest": "Befristeten Gast hinzufügen",
        "enable": "Befristeten Zugang aktivieren",
        "help": "Beschränke diesen Benutzer und alle seine Zugangsdaten auf einen Zeitraum. Nach Ablauf wird der Zugang abgelehnt, der Benutzer aber weder deaktiviert noch gelöscht.",
        "starts": "Beginn",
        "ends": "Ende",
        "timezone": "Zeitzone",
        "quickDuration": "Schnelle Dauer",
        "sharedGuestWarning": "Gemeinsame Gastkonten verringern die Genauigkeit des Prüfprotokolls, weil mehrere Personen dieselbe PIN oder denselben Tag verwenden können.",
        "quick2h": "2 Stunden",
        "quick4h": "4 Stunden",
        "quick1d": "1 Tag",
        "quickWeekend": "Wochenende",
        "quick1w": "1 Woche",
        "credentialsFollow": "Die Zugangsdaten dieses Benutzers folgen demselben befristeten Zugangszeitraum.",
        "unlimited": "Unbefristeter Zugang",
        "activeUntil": "Aktiv bis {{time}}",
        "startsAt": "Beginnt {{time}}",
        "expiredAt": "Abgelaufen {{time}}",
        "status": {
          "unlimited": "Unbefristet",
          "active": "Befristet aktiv",
          "scheduled": "Geplant",
          "expired": "Abgelaufen",
          "disabled": "Deaktiviert"
        },
        "errors": {
          "endRequired": "Wähle eine Endzeit für den befristeten Zugang",
          "invalidRange": "Die Endzeit des befristeten Zugangs muss nach der Startzeit liegen"
        },
        "filters": {
          "all": "Alle",
          "active": "Aktiv",
          "scheduled": "Geplant",
          "expired": "Abgelaufen",
          "disabled": "Deaktiviert",
          "temporary": "Nur befristete"
        },
        "noFilterMatches": "Keine Benutzer entsprechen diesem Filter"
      },
      "modern": {
        "summary": {
          "total": "Benutzer",
          "active": "Aktiv",
          "expired": "Abgelaufen",
          "disabled": "Deaktiviert",
          "scheduled": "Geplant",
          "temporary": "Befristet"
        },
        "status": {
          "active": "Aktiv",
          "expired": "Abgelaufen",
          "disabled": "Deaktiviert",
          "scheduled": "Geplant"
        },
        "noPin": "Keine PIN",
        "setPin": "PIN festlegen",
        "editUser": "Benutzer bearbeiten",
        "configured": "Konfiguriert",
        "expandUser": "{{name}} aufklappen",
        "changePin": "PIN ändern",
        "filterLabel": "Benutzer filtern",
        "search": "Benutzer suchen",
        "userEnabled": "Benutzer aktiviert",
        "collapseUser": "{{name}} zuklappen",
        "accessWindow": "Zugangszeitraum",
        "userId": "Benutzer-ID: {{id}}",
        "currentAccess": "Aktueller Zugang",
        "authentication": "Authentifizierung",
        "notConfigured": "Nicht konfiguriert",
        "lockoutPolicy": "Sperrrichtlinie",
        "pinConfigured": "PIN eingerichtet",
        "securityStatus": "Sicherheitsstatus",
        "credentialSummary": "{{count}} Zugangsdaten",
        "credentialSummary_one": "{{count}} Zugangsmedium",
        "credentialAccess": "Zugriff über Zugangsdaten",
        "accessPermissions": "Zugang und Berechtigungen",
        "noCredentials": "Keine Zugangsdaten zugewiesen",
        "sharedLockoutPolicy": "Verwendet die Systemrichtlinie zur PIN-Sperre",
        "removalImpact": "Vom Entfernen des Benutzers betroffene Zugangsdaten",
        "noMatches": "Keine Benutzer entsprechen diesen Filtern oder dieser Suche.",
        "roleDescriptions": {
          "guest": "Eingeschränkter Alarmzugriff gemäß der konfigurierten Rolle und dem Zugangszeitraum.",
          "user": "Standardzugriff auf die Alarmsteuerung gemäß den konfigurierten Rollenberechtigungen.",
          "admin": "Voller Zugriff auf Konfiguration und Alarmsteuerung, vorbehaltlich der Anforderungen an PIN und Konfigurationssperre. Admin-Profile können jede Einstellung ändern und die Konfiguration über die App öffnen. Weise für den Alltag ein Benutzerprofil zu."
        },
        "roleChangeWarning": "Die Änderung der Rolle von {{from}} zu {{to}} ändert, was dieser Benutzer autorisieren kann.",
        "pinInactiveHelp": "Diese PIN bleibt gespeichert, kann aber keine Aktionen autorisieren, solange der Benutzer inaktiv ist.",
        "securitySummary": "Der aktuelle Zugang ist {{status}}. {{count}} Hardware-Zugangsdaten übernehmen die Rolle und den Zugangszeitraum dieses Benutzers.",
        "securitySummary_one": "Der aktuelle Zugang ist {{status}}. {{count}} Hardware-Zugangsmedium übernimmt die Rolle und den Zugangszeitraum dieses Benutzers.",
        "noCredentialsHelp": "Füge einen Tag, ein RFID-Medium oder einen Fingerabdruck hinzu, damit kompatible vertrauenswürdige Leser diesen Benutzer erkennen.",
        "disableWarning": "Das Deaktivieren dieses Benutzers verhindert sofort, dass seine PIN und seine Zugangsdaten Alarmaktionen autorisieren.",
        "subtitle": "Verwalte Benutzerberechtigungen, PINs, zeitlich begrenzten Zugang und Zugangsdaten wie Tags, RFID und Fingerabdrücke.",
        "pinSecurityHelp": "PINs autorisieren unterstützte Alarmaktionen und unterliegen weiterhin der PIN-Sperre und dem Zugangsstatus dieses Benutzers.",
        "summaryLabel": "Zusammenfassung der Benutzerzugänge",
        "temporary": "Befristet",
        "managePin": "PIN verwalten",
        "adminManagementNote": "Admin-Profile können jede Einstellung ändern und die Konfiguration über die App öffnen. Weise für den Alltag ein Benutzerprofil zu."
      },
      "credentialsManager": {
        "usersTab": "Benutzer",
        "credentialsTab": "Zugangsdaten",
        "summary": {
          "total": "Gesamt",
          "enabled": "Aktiv",
          "disabled": "Deaktiviert",
          "fingerprint": "Fingerabdrücke",
          "tag": "Tags",
          "rfid": "RFID"
        },
        "filterBySource": "Nach Quelle filtern",
        "filters": {
          "fingerprint": "Fingerabdrücke",
          "active": "Aktiv",
          "signed_out": "Abgemeldet",
          "disabled": "Deaktiviert",
          "expired": "Abgelaufen",
          "needs_attention": "Braucht Aufmerksamkeit",
          "all": "Alle Zugangsdaten",
          "tag": "Tags",
          "rfid": "RFID"
        },
        "types": {
          "fingerprint": "Fingerabdruck",
          "tag": "Tag",
          "rfid": "RFID"
        },
        "status": {
          "active": "Aktiv",
          "signed_out": "Abgemeldet",
          "disabled": "Deaktiviert",
          "revoked": "Widerrufen",
          "expired": "Abgelaufen",
          "scheduled": "Geplant",
          "needs_attention": "Braucht Aufmerksamkeit",
          "confirmed": "Bestätigt",
          "pending_cleanup": "Bereinigung ausstehend",
          "offline": "Leser offline"
        },
        "continue": "Weiter",
        "created": "Erstellt",
        "confirmAction": "Bestätigen",
        "owner": "Eigentümer",
        "allUsers": "Alle Benutzer",
        "lastUsed": "Zuletzt verwendet",
        "allReaders": "Alle Leser",
        "allSources": "Alle Quellen",
        "lastReader": "Letzter Leser",
        "neverUsed": "Noch nicht verwendet",
        "chooseUser": "Benutzer wählen",
        "addCredential": "Zugangsdaten hinzufügen",
        "filterByUser": "Nach Benutzer filtern",
        "testCredential": "Bereitschaft testen",
        "credentialType": "Art der Zugangsdaten",
        "allowedActions": "Erlaubte Aktionen",
        "readerBindings": "Leserzuordnungen",
        "filterByReader": "Nach Leser filtern",
        "effectiveStatus": "Effektiver Status",
        "actionTitles": {
          "enable": "Zugangsdaten aktivieren",
          "delete": "Zugangsdaten löschen",
          "disable": "Zugangsdaten deaktivieren",
          "binding_enable": "Leserzuordnung aktivieren",
          "binding_disable": "Leserzuordnung deaktivieren",
          "policy": "Autorisierungsrichtlinie bearbeiten"
        },
        "title": "Zugangsdaten-Manager",
        "manageUser": "Zugangsdaten verwalten",
        "search": "Zugangsdaten suchen",
        "userAccess": "Zugangszeitraum des Benutzers",
        "hardwareAuthority": "Hardware-Eigentum",
        "identityDetails": "Identität und Zugang",
        "attentionOnly": "Nur mit Handlungsbedarf",
        "fingerprintBinding": "{{reader}} · Vorlage {{slot}}",
        "navigationLabel": "Benutzer und Zugangsdaten",
        "anyReader": "Beliebiger kompatibler Leser",
        "filterByTypeStatus": "Nach Typ oder Status filtern",
        "activity": "Letzte Aktivität und Test",
        "expandCredential": "Details der Zugangsdaten aufklappen",
        "collapseCredential": "Details der Zugangsdaten zuklappen",
        "inheritRole": "Übernimmt die Rollenberechtigungen des Benutzers",
        "noActivity": "Keine letzte Aktivität der Zugangsdaten.",
        "security": "Sicherheit und Hardware-Hoheit",
        "testing": "Bereitschaft der Zugangsdaten wird geprüft …",
        "testFailed": "Der Bereitschaftstest der Zugangsdaten ist fehlgeschlagen.",
        "empty": "Keine Zugangsdaten entsprechen diesen Filtern.",
        "actionHelp": {
          "binding_enable": "Diese Hardware-Zuordnung für {{name}} aktivieren.",
          "disable": "{{name}} deaktivieren, ohne seine Aliasse oder Hardware-Zuordnungen zu löschen.",
          "delete": "{{name}} endgültig löschen. Hardware-Zuordnungen müssen zuerst entfernt werden.",
          "binding_disable": "Diese Hardware-Zuordnung deaktivieren, ohne das Template im Gerät zu löschen.",
          "enable": "{{name}} aktivieren und der aktuellen Zugangsrichtlinie des Eigentümers folgen lassen.",
          "policy": "Lege fest, wie sich {{name}} nach einem erfolgreichen Scan verhält. Diese Überschreibung hat Vorrang vor dem Systemstandard, sofern sie nicht durch eine leserspezifische Zuordnung überschrieben wird."
        },
        "noAliases": "Dieser Identität sind keine Aliasse zugeordnet.",
        "noBindings": "Es sind keine Hardware-Leserzuordnungen verknüpft.",
        "chooseUserError": "Wähle den Benutzer, dem diese Zugangsdaten gehören.",
        "emptyHelp": "Setze die Filter zurück oder füge Zugangsdaten ohne PIN hinzu.",
        "testNeedsAttention": "Nicht bereit: {{status}}. Es wurde keine Alarmaktion ausgeführt.",
        "userSummary": "{{total}} gesamt · {{tag}} Tags · {{rfid}} RFID · {{fingerprint}} Fingerabdrücke",
        "testReady": "Bereit. Dieser Test hat nichts scharf oder unscharf geschaltet und keine Aktion authentifiziert.",
        "userSummaryHelp": "PINs bleiben getrennt. Tags, RFID-Zugangsdaten und Fingerabdrücke werden zentral verwaltet.",
        "subtitle": "Verwalte Identitäten ohne PIN, Aliasse, Leserzuordnungen, Zugang, Erfassung und die letzte Aktivität der Zugangsdaten an einem Ort.",
        "hardwareAuthorityHelp": "RUBISE besitzt die logischen Zugangsdaten und die Zugangsrichtlinie. Der Leser oder das ESPHome-Gerät besitzt weiterhin sein physisches Fingerabdruck-/RFID-Template.",
        "aliases": "Aliasse",
        "readerBinding": "Leserzuordnung",
        "summaryLabel": "Übersicht der Zugangsdaten",
        "aliasBindingSummary": "Aliasse: {{aliases}} · Leserzuordnungen: {{bindings}}",
        "authorization": {
          "behavior": "Verhalten",
          "authenticationPolicy": "Authentifizierungsrichtlinie",
          "directAction": "Direkte Aktion",
          "addBinding": "Zuordnung hinzufügen",
          "scope": "Umfang der Freigabe",
          "readerTrust": "Vertrauen in den Leser",
          "chooseReader": "Leser wählen",
          "chooseCredential": "Zugangsdaten wählen",
          "directActionType": "Typ der direkten Aktion",
          "systemDefaults": "Sichere Systemstandards",
          "editPolicy": "Autorisierungsrichtlinie",
          "disarmedAction": "Aktion bei „Unscharf“",
          "controlSurfaces": "Erlaubte Bedienwege",
          "window": "Autorisierungsfenster (Sekunden)",
          "readerOverrides": "Überschreibungen für Zugangsdaten und Leser",
          "noOverrides": "Keine zugangsdatenspezifischen Leser-Überschreibungen.",
          "systemDefaultsHelp": "Werden nur verwendet, wenn weder Zugangsdaten noch Leserzuordnung ein Verhalten festlegen."
        },
        "help": {
          "precedenceTitle": "Rangfolge der Richtlinien",
          "privacyTitle": "Datenschutz und Sicherheit",
          "trustTitle": "Das Vertrauen in den Leser ist eine Obergrenze",
          "title": "Leitfaden zur Autorisierung von Zugangsdaten",
          "directActionTitle": "Direkte und zustandsabhängige Aktionen",
          "ownershipTitle": "Identität und Hardware-Eigentum",
          "nextActionTitle": "Einmalige Autorisierung der nächsten Aktion",
          "intro": "Der Zugangsdaten-Manager ist die zentrale Stelle, an der RUBISE Zugangsdaten ohne PIN zuweist und festlegt, was eine erfolgreiche Vorlage auslösen darf.",
          "trustBody": "Das Vertrauen begrenzt die höchste Befugnis, die ein Leser ausüben darf. Es wählt nie von selbst „Nur identifizieren“, „Nächste Aktion autorisieren“ oder „Direkte Aktion“.",
          "precedenceBody": "Eine aktivierte Überschreibung für Zugangsdaten und Leser gilt zuerst, dann der Standard der Zugangsdaten, dann der Systemstandard. Geerbte Felder gehen zur nächsten Ebene weiter.",
          "ownershipBody": "RUBISE besitzt die logische Identität, Aliasse, Zugang und Autorisierung. MQTT, ESPHome und Home Assistant besitzen nur den Leser-Transport oder die physische Hardware-Konfiguration.",
          "directActionBody": "„Direkte Aktion“ nutzt sofort die normale Alarm-Pipeline. Der zustandsabhängige Modus schaltet nur bei „Unscharf“ scharf und fordert bei „Ausstehend“, „Ausgelöst“ oder „Scharf“ das Unscharfschalten an. Bei unbekanntem Alarmstatus wird keine Aktion ausgeführt.",
          "nextActionBody": "„Nächste Aktion autorisieren“ erzeugt eine einmalige Freigabe im Arbeitsspeicher für die konfigurierten Bedienwege und das Zeitfenster. Der erste passende erlaubte Versuch verbraucht sie. Sie wird beim Neuladen gelöscht und nie in Sicherungen gespeichert.",
          "privacyBody": "Öffentliche Daten enthalten nur maskierte Aliasse und unkritische Aktivität. PINs, rohe UIDs, Fingerabdruck-Templates, Geheimnisse und Laufzeit-Freigaben werden hier nie offengelegt. Alle Aktionen erzwingen weiterhin Benutzerzugang, Berechtigungen, Alarmstatus und Sensorprüfungen."
        },
        "enrollmentHelp": "Starte eine geführte Erfassung, halte die Zugangsdaten an den gewählten Leser und folge dem Live-Countdown und den Bestätigungsschritten.",
        "userGroupSummary": "{{count}} Zugangsdaten · {{active}} aktiv",
        "userGroupSummary_one": "{{count}} Zugangsmedium · {{active}} aktiv",
        "userGroupAttention": "{{count}} brauchen Aufmerksamkeit",
        "userGroupAttention_one": "{{count}} braucht Aufmerksamkeit"
      },
      "profileAuth": {
        "setupRequired": "Einrichtung erforderlich",
        "configured": "Konfiguriert",
        "allowed": "Erlaubt",
        "unlink": "Verknüpfung lösen",
        "password": "Passwort",
        "haUser": "Benutzer von Home Assistant",
        "linkHaUser": "HA-Benutzer verknüpfen",
        "pinLogin": "PIN-Anmeldung",
        "resetPassword": "Passwort zurücksetzen",
        "heading": "Profil-Anmeldung – {{name}}",
        "personalActivation": "Persönliche Telefonaktivierung",
        "setupCodeTitle": "Einmaliger Code zur Passworteinrichtung",
        "noLinks": "Keine Benutzer von Home Assistant verknüpft.",
        "adminApprovalRequired": "Genehmigung durch einen Administrator erforderlich",
        "personalRegistration": "Registrierung persönlicher Telefone erlauben",
        "setupCodeHelp": "Dieser Code wird nur einmal angezeigt und läuft nach 15 Minuten ab.",
        "personalRegistrationHelp": "Der Benutzer darf neue persönliche Telefone aktivieren. Bereits vorhandene Telefone werden bei Deaktivierung nicht widerrufen.",
        "haLinkWarning": "Jeder, der sich bei einem gemeinsam genutzten Konto von Home Assistant anmelden kann, kann von einem genehmigten persönlichen Gerät aus automatisch auf dieses RUBISE-Profil zugreifen.",
        "passwordRequired": "Braucht ein App-Passwort. Administratoren können sich nicht mit ihrer Alarm-PIN in der App anmelden; setze das Passwort zurück, um ihnen einen einmaligen Einrichtungscode zu geben.",
        "open": "Profil-Anmeldung"
      },
      "absence": {
        "open": "Abwesend …",
        "manage": "Abwesenheit …",
        "badge": "Abwesend",
        "badgeUntil": "Abwesend bis {until}",
        "dialogTitle": "{name} ist abwesend",
        "explain": "Markiere jemanden als „Abwesend“, solange die Person unterwegs ist, zum Beispiel auf Reisen. Alles kommt von selbst zurück, wenn die Abwesenheit endet.",
        "effectAlerts": "Ihre Telefone erhalten keine Alarm-Benachrichtigungen.",
        "effectDeparture": "Der Telefon-Abgang ignoriert sie: Ihre eigenen Abgangsregeln pausieren, und sie blockieren oder verzögern das Scharfschalten für die anderen nie.",
        "effectSos": "SOS- und Nötigungs-Meldungen erreichen sie weiterhin, wenn sie SOS-Empfänger sind.",
        "effectApp": "Sie können die App weiterhin öffnen, den Alarm sehen und ihre PIN verwenden.",
        "untilDate": "Bis zu einem Datum und einer Uhrzeit",
        "until": "Abwesend bis",
        "untilTurnedOff": "Bis jemand sie beendet",
        "pinHelp": "Zum Starten, Ändern oder Beenden einer Abwesenheit ist eine Administrator-PIN nötig.",
        "pinRequired": "Gib eine Administrator-PIN ein.",
        "untilInvalid": "Wähle ein gültiges Datum und eine gültige Uhrzeit.",
        "untilPast": "Das Ende muss in der Zukunft liegen.",
        "noAdminWarning": "Alle Administratoren wären abwesend, sodass niemand Sicherheitsmeldungen wie fehlgeschlagene PIN-Versuche erhielte.",
        "start": "Als abwesend markieren",
        "update": "Änderungen speichern",
        "end": "Abwesenheit beenden",
        "saveFailed": "Die Abwesenheit konnte nicht gespeichert werden.",
        "badgeOnHold": "Abwesend · pausiert",
        "householdOnHold": "Damit wären alle im Haushalt als „Abwesend“ markiert, daher wird „Abwesend“ pausiert: Alarm-Meldungen erreichen weiterhin alle, auch sie, bis die Abwesenheit einer Person endet. Schalte bei einer Reise, auf der alle weg sind, stattdessen „Abwesend“ oder „Urlaub“ scharf.",
        "householdUncovered": "Damit wären alle im Haushalt als „Abwesend“ markiert und der Haushalts-Schutz ist aus, sodass niemand informiert würde, wenn der Alarm ausgelöst wird. Schalte bei einer Reise, auf der alle weg sind, stattdessen „Abwesend“ oder „Urlaub“ scharf.",
        "onHoldNow": "Alle im Haushalt sind als „Abwesend“ markiert, daher ist „Abwesend“ pausiert: Alarm-Meldungen erreichen alle, bis die Abwesenheit einer Person endet.",
        "householdUncoveredNow": "Alle im Haushalt sind als „Abwesend“ markiert und der Haushalts-Schutz ist aus: Niemand wird informiert, wenn der Alarm ausgelöst wird.",
        "safeguardTitle": "Abwesende Haushaltsmitglieder",
        "safeguardExplain": "„Abwesend“ wird immer nur von Hand gesetzt. Haushalts-Schutz: Sind alle mit einem Telefon oder Benachrichtigungsziel in RUBISE als „Abwesend“ markiert, wird „Abwesend“ pausiert und Alarm-Meldungen erreichen weiterhin alle. Eine Änderung erfordert eine Administrator-PIN.",
        "safeguardOn": "Haushalts-Schutz an",
        "safeguardOff": "Haushalts-Schutz aus",
        "safeguardTurnOn": "Haushalts-Schutz einschalten",
        "safeguardTurnOff": "Haushalts-Schutz ausschalten",
        "safeguardOffWarning": "Bei ausgeschaltetem Schutz bedeutet „alle abwesend“, dass niemand informiert wird, wenn der Alarm ausgelöst wird."
      },
      "pinRule": "Eine PIN hat 4 bis 10 Ziffern.",
      "guestCannotDisarm": "Ein Gast kann scharf schalten, aber nicht unscharf. Wähle Benutzer, wenn die Person bei eingeschaltetem Alarm hereinkommen muss."
    },
    "modes": {
      "title": "Modi",
      "labels": {
        "disarmed": "Unscharf",
        "armed_home": "Scharf (Zuhause)",
        "armed_away": "Scharf (Abwesend)",
        "armed_night": "Scharf (Nacht)",
        "armed_vacation": "Scharf (Urlaub)",
        "armed_custom_bypass": "Benutzerdefinierte Umgehung",
        "triggered": "Ausgelöst",
        "pending": "Ausstehend",
        "arming": "Scharfschaltung",
        "arming_home": "Scharfschaltung (Zuhause)",
        "arming_away": "Scharfschaltung (Abwesend)",
        "sos_triggered": "SOS / Nötigung ausgelöst",
        "sos_cleared": "SOS / Nötigung beendet"
      },
      "exitDelay": "Ausgangsverzögerung",
      "entryDelay": "Eingangsverzögerung",
      "triggerDelay": "Auslöseverzögerung",
      "enabled": "Modus aktiviert",
      "fields": {
        "modeLabel": "Modusbezeichnung",
        "modeLabelDescription": "Optionaler eigener Name, der im Panel und in der Smart-Alarm-Karte angezeigt wird. Leer lassen, um den übersetzten Standard für die gewählte Sprache zu verwenden.",
        "triggerType": "Auslöseart",
        "triggerTypeDescription": "„Sofort“ löst unmittelbar aus. Die Eingangsverzögerung gibt dir Zeit, unscharf zu schalten, bevor der Alarm ertönt.",
        "exitDelaySeconds": "Ausgangsverzögerung (Sekunden)",
        "exitDelayDescription": "Zeit zum Verlassen, bevor dieser Modus scharf wird.",
        "entryDelaySeconds": "Zeit zum Unscharfschalten, nachdem eine Zone mit Eingangsverzögerung ausgelöst wurde.",
        "triggerTimeoutSeconds": "Auslösedauer (Sekunden)",
        "triggerTimeoutDescription": "Wie lange der Alarm ausgelöst bleiben kann, bevor er automatisch zurückgesetzt wird.",
        "autoResetAfterTimeout": "Automatisch nach Ablauf zurücksetzen",
        "autoResetDescription": "Wenn aus, bleibt der Alarm ausgelöst, bis er unscharf geschaltet wird.",
        "activeZonesAndDelays": "Aktive Zonen",
        "excludedSensors": "Sensor-Ausnahmen",
        "excludedSensorsDescription": "Nimm einzelne Sensoren nur dann von diesem Modus aus, wenn die Zonenauswahl nicht ausreicht.",
        "delay": "Verzögerung",
        "delayMinusOne": "Modusverzögerung verwenden",
        "zoneDelayDescription": "Wähle, welche Zonen in diesem Modus geschützt sind.",
        "useTranslatedDefault": "Übersetzten Standard verwenden"
      },
      "triggerTypes": {
        "instant": "Sofort",
        "entry": "Eingangsverzögerung"
      },
      "delays": {
        "title": "Zeiten",
        "edit": "Lege Ausgangszeit, Eingangszeit und Alarmdauer fest.",
        "exitDelay": "Ausgangsverzögerung",
        "entryDelay": "Eingangsverzögerung",
        "triggerTimeout": "Auslösedauer",
        "autoReset": "Automatisch nach Ablauf zurücksetzen",
        "summary": "Ausgang: {exit} s · Eingang: {entry} s · Auslösedauer: {timeout}",
        "stayTriggeredUntilDisarmed": "Der Alarm bleibt ausgelöst, bis er unscharf geschaltet wird.",
        "untilDisarmed": "Bis zum Unscharfschalten"
      },
      "zoneDelays": {
        "title": "Zonenverzögerungen",
        "description": "Lege für einzelne Zonen abweichende Eingangsverzögerungen fest.",
        "edit": "Zonenverzögerungen bearbeiten",
        "useModeDefault": "Modusverzögerung verwenden",
        "instant": "Sofort",
        "custom": "Eigene Verzögerung",
        "customSeconds": "Eigene Verzögerung in Sekunden",
        "inactive": "Nicht aktiv",
        "summary": {
          "default": "Verwendet die Modusverzögerung",
          "instant": "Sofort",
          "custom": "Eigene Verzögerung: {seconds} s"
        },
        "validation": {
          "invalid": "Gib eine eigene Verzögerung in Sekunden ein."
        },
        "sharedSensorHelp": "Gehört ein Sensor zu mehreren aktiven Zonen, müssen alle diese Zonen ihm dieselbe wirksame Verzögerung geben. Gleiche die Zonenverzögerungen an, bevor du den Modus speicherst."
      },
      "sections": {
        "timing": "Zeiten",
        "protection": "Schutz",
        "zoneDelays": "Zonenverzögerungen",
        "identity": "Modusbezeichnung",
        "exceptions": "Sensor-Ausnahmen",
        "impact": "Auswirkung der Konfiguration",
        "identityHelp": "Lege die angezeigte Bezeichnung fest und wähle, ob Aktivität geschützter Sensoren sofort auslöst oder eine Eingangsverzögerung startet.",
        "impactHelp": "Diese Zahlen beschreiben potenziell geschützte Sensoren laut aktueller Konfiguration. Aktuelle Verfügbarkeit und Alarmbedingungen werden erst bei der Verwendung des Modus ausgewertet.",
        "notifications": "Alarm-Benachrichtigungen",
        "notificationsHelp": "Wähle den Schweregrad, der beim Auslösen in diesem Modus und für spätere Erinnerungen bei weiter bestehender Auslösung gilt. Die Eingangsverzögerung und nicht damit zusammenhängende Benachrichtigungen behalten ihre eigene Richtlinie."
      },
      "summary": {
        "modes": "Modi",
        "zonesUsed": "Genutzte Zonen",
        "enabled": "Aktive Modi",
        "customDelays": "Eigene Verzögerungen",
        "exceptions": "Sensor-Ausnahmen",
        "label": "Zusammenfassung der Moduskonfiguration"
      },
      "card": {
        "emptyZone": "Leere Zone",
        "sensorCount": "{{count}} Sensoren",
        "sensorCount_one": "{{count}} Sensor",
        "exceptionCount": "{{count}} Ausnahmen",
        "exceptionCount_one": "{{count}} Ausnahme",
        "zoneCount": "{{count}} aktive Zonen",
        "zoneCount_one": "{{count}} aktive Zone",
        "customDelayCount": "{{count}} eigene Verzögerungen",
        "customDelayCount_one": "{{count}} eigene Verzögerung",
        "noProtectedZones": "Keine geschützten Zonen",
        "activeExceptions": "Ausnahmen in aktiven Zonen",
        "includesUnassigned": "Enthält nicht zugeordnete Sensoren",
        "potentiallyProtected": "Potenziell geschützte Sensoren",
        "noSensorsConfigured": "Für modusspezifische Ausnahmen sind keine Sensoren verfügbar.",
        "redundantException": "Derzeit in keiner aktiven Zone; für die zukünftige Konfiguration beibehalten",
        "alwaysOnSensor": "In einer Zone „Immer aktiv“; immer aktiv",
        "activateZoneForDelay": "Aktiviere unter „Schutz“ eine Zone, bevor du eine zonenspezifische Verzögerung festlegst.",
        "noZonesConfigured": "Es sind noch keine Schutzzonen konfiguriert. Lege Zonen an, bevor du dich auf diesen Modus verlässt.",
        "noProtectedZonesHelp": "Dieser Modus hat derzeit keine aktiven Schutzzonen. Er kann scharf schalten, aber normale Zonensensoren lösen ihn nicht aus.",
        "unassignedWarning": "Nicht zugeordnete Sensoren sind enthalten. Neue oder unsortierte Sensoren können diesen Modus beeinflussen, bis sie einer normalen Zone zugeordnet sind."
      },
      "expand": "Moduldetails aufklappen",
      "collapse": "Moduldetails zuklappen",
      "subtitle": "Vergleiche und konfiguriere, wie jeder Scharf-Modus Zonen schützt, Zeiten handhabt und einzelne Sensoren ausnimmt.",
      "notificationSeverity": {
        "options": {
          "info": "Info",
          "warning": "Warnung",
          "critical": "Kritisch",
          "emergency": "Notfall",
          "device_default": "Standard des Benachrichtigungsgeräts verwenden"
        },
        "cardSummary": "Benachrichtigungen: {{severity}}",
        "label": "Schweregrad der Alarm-Benachrichtigung",
        "help": {
          "info": "Verwendet das konfigurierte Info-Verhalten jedes Ziels.",
          "warning": "Verwendet das konfigurierte Warnungs-Verhalten jedes Ziels.",
          "device_default": "Jedes Ziel verwendet seinen eigenen Standard-Benachrichtigungsmodus, sofern der Nachrichten-Editor ihn nicht ausdrücklich überschreibt.",
          "emergency": "Verwendet das konfigurierte Notfall-Verhalten jedes Ziels. Dabei kann die stärkste konfigurierte Zustellart zum Einsatz kommen.",
          "critical": "Verwendet das konfigurierte Verhalten „Kritisch“ jedes Ziels. Prüfe die Einstellungen für Ton und Lautstärke-Überschreibung, bevor du dich darauf verlässt."
        },
        "description": "Gilt für die Benachrichtigungen „Alarm ausgelöst“ und „Erinnerung bei weiter bestehender Auslösung“ für Vorfälle, die in diesem Modus begonnen haben. Ein ausdrückliches Zustellverhalten im Nachrichten-Editor hat Vorrang."
      },
      "sharedZones": "Für alle Zonen gemeinsam",
      "openSensors": {
        "title": "Offene Türen und Fenster",
        "description": "Was RUBISE tut, wenn beim Scharfschalten eine Tür, ein Fenster oder ein anderer Kontakt offen ist. Bewegungsmelder werden nicht geprüft.",
        "promptLabel": "Wenn du über die Smart-Alarm-Karte scharf schaltest",
        "prompt": {
          "confirm": "Zur Bestätigung nachfragen",
          "confirmHelp": "Die offenen Sensoren auflisten und erst scharf schalten, nachdem du „Trotzdem scharf schalten“ gewählt hast.",
          "warn": "Scharf schalten, dann warnen",
          "warnHelp": "Sofort scharf schalten und anzeigen, welche Sensoren offen sind."
        },
        "armedLabel": "Wenn beim Scharfschalten noch ein Sensor offen ist",
        "armed": {
          "bypass": "Bis zum Schließen umgehen",
          "bypassHelp": "Der Alarm wird scharf, sendet eine Benachrichtigung „Scharf trotz offener Sensoren“ und ignoriert diesen Sensor, bis er geschlossen wird. Danach schützt er normal.",
          "violation": "Wie ein Öffnen behandeln",
          "violationHelp": "Ein offener Eingangssensor startet die Eingangsverzögerung und ein offener Sofort-Sensor löst den Alarm aus, als wäre er gerade geöffnet worden."
        },
        "unattendedNote": "Zeitpläne, Telefon-Abgang, MQTT, NFC-Tags und HomeKit oder Google können nicht nachfragen, daher schalten sie scharf und warnen. App-Widgets und Benachrichtigungsschaltflächen schalten ebenfalls scharf und warnen.",
        "allowedTitle": "Offen erlaubt",
        "allowedDescription": "Kontakte, die in diesem Modus offen bleiben dürfen, etwa eine Schlafzimmertür in der Nacht. Sie werden nie gemeldet und bleiben im offenen Zustand umgangen, bis sie schließen.",
        "notProtectedInMode": "in diesem Modus nicht geschützt",
        "noContacts": "Es sind keine Tür-, Fenster- oder Kontaktsensoren konfiguriert."
      }
    },
    "zones": {
      "title": "Zonen",
      "addZone": "Zone hinzufügen",
      "editZone": "Zone bearbeiten",
      "noZones": "Keine Zonen konfiguriert",
      "zoneName": "Zonenname",
      "zoneNameRequired": "Ein Zonenname ist erforderlich",
      "options": {
        "title": "Zonenverhalten"
      },
      "alwaysOn": {
        "label": "Immer aktiv (24 Stunden)",
        "help": "Sensoren in dieser Zone lösen den Alarm in jedem Zustand sofort aus, auch bei „Unscharf“ und während der Ausgangs- oder Eingangsverzögerung. Kein Modus kann sie abschalten. Verwende sie für Gas-, Wasser- oder Sabotagesensoren, die die Sirene auslösen müssen.",
        "warning": "Alarm, Sirenen und Alarm-Reaktionen schlagen Tag und Nacht an, auch wenn du zu Hause und unscharf bist. Füge nur Sensoren hinzu, die immer Alarm auslösen müssen.",
        "badge": "Immer aktiv",
        "impact": "Sofort in jedem Zustand, auch bei „Unscharf“"
      },
      "confirmation": {
        "label": "Zweiten Sensor verlangen",
        "help": "Ein einzelner Sensor löst den Alarm nicht aus. Ein anderer Sensor in dieser Zone muss innerhalb des Zeitfensters ebenfalls ansprechen. Verringert Fehlalarme durch einen defekten oder zu empfindlichen Sensor.",
        "notWithAlwaysOn": "Nicht verfügbar für eine Zone „Immer aktiv“, die sofort auslöst.",
        "window": "Bestätigungsfenster",
        "note": "Ein einzelnes Ansprechen wird nur im Verlauf aufgezeichnet. Ein einzelner Türkontakt in dieser Zone löst den Alarm nicht allein aus.",
        "needsTwo": "Die Bestätigung durch zwei Sensoren erfordert mindestens zwei Sensoren in der Zone.",
        "windowRange": "Das Bestätigungsfenster muss 10 bis 600 Sekunden betragen.",
        "badge": "Zweiter Sensor innerhalb von {seconds} s"
      },
      "deleteZone": "Zone löschen",
      "sensorsInZone": "Sensoren in dieser Zone",
      "noSensorsDiscovered": "Noch keine Sensoren erkannt",
      "assignedSensors": "Zugewiesene Sensoren",
      "sensorCount": "{{count}} Sensoren",
      "sensorCount_one": "{{count}} Sensor",
      "unassignedDescription": "{{count}} Sensoren in keiner Zone",
      "unassignedDescription_one": "{{count}} Sensor in keiner Zone",
      "builtin": {
        "entrance": "Eingang",
        "perimeter": "Außenhaut",
        "interior": "Innenbereich",
        "unassigned": "Nicht zugewiesen"
      },
      "summary": {
        "zones": "Zonen",
        "empty": "Leere Zonen",
        "assigned": "Zugewiesene Sensoren",
        "unassigned": "Nicht zugewiesene Sensoren",
        "label": "Zusammenfassung der Zonenkonfiguration"
      },
      "instant": "Sofort",
      "modeImpact": "Auswirkung auf Modi",
      "entryDelay": "Eingangsverzögerung",
      "deleteDialog": {
        "title": "Zone löschen",
        "confirm": "Zone löschen",
        "delays": "Verweise auf eigene Verzögerungen",
        "sensors": "Sensoren ohne andere Zone werden nicht zugewiesen",
        "modes": "Aktivierte Modi verwenden diese Zone",
        "question": "{{zone}} löschen? Prüfe die Auswirkungen, bevor du fortfährst.",
        "result": "Die Sensoren selbst bleiben erhalten. Ein Sensor wird erst dann nicht zugewiesen, wenn er zu keiner anderen normalen Zone gehört. Alarm-Modi und Zeiteinstellungen bleiben ansonsten unverändert."
      },
      "reviewModes": "Modi prüfen",
      "customDelay": "{{seconds}} s eigene",
      "zoneIdentity": "Zonenidentität",
      "manageSensors": "Sensoren verwalten",
      "assignSensors": "Sensoren zuweisen",
      "modeCount": "{{count}} aktive Modi",
      "modeCount_one": "{{count}} aktiver Modus",
      "notUsedByModesShort": "Von keinem Modus genutzt",
      "noSensors": "Keine Sensoren zugewiesen",
      "expand": "Zonendetails aufklappen",
      "entryDelayCount": "{{count}} mit Eingangsverzögerung",
      "entryDelayCount_one": "{{count}} mit Eingangsverzögerung",
      "collapse": "Zonendetails zuklappen",
      "emptyState": {
        "title": "Lege deine erste Schutzzone an",
        "body": "Zonen fassen Sensoren zu Bereichen zusammen, die Scharf-Modi schützen können. Füge jetzt eine Zone hinzu und weise ihr dann erkannte Sensoren zu."
      },
      "unassignedEmpty": "Alle erkannten Sensoren sind zugewiesen",
      "notUsedByModes": "Diese Zone wird von keinem aktivierten Scharf-Modus verwendet.",
      "unassignedHelp": "Neue, noch nicht zugewiesene Sensoren erscheinen hier.",
      "emptyZoneHelp": "Weise jetzt Sensoren zu oder halte diese Zone für künftige Geräte bereit.",
      "modeImpactHelp": "Eine Änderung der Zonenzugehörigkeit betrifft jeden aktivierten Modus, der diese Zone schützt.",
      "sensorPickerHelp": "Wähle die Sensoren, die von dieser Zone geschützt werden. Ein Sensor kann zu mehr als einer normalen Zone gehören.",
      "subtitle": "Ordne Alarmsensoren übersichtlichen Schutzbereichen zu und prüfe, wie jede Zone an den Scharf-Modi beteiligt ist.",
      "membershipWarning": "Die Änderung der Zugehörigkeit betrifft {{count}} aktivierte Modi, die diese Zone verwenden. Prüfe ihren Schutz nach dem Speichern.",
      "membershipWarning_one": "Die Änderung der Zugehörigkeit betrifft {{count}} aktivierten Modus, der diese Zone verwendet. Prüfe seinen Schutz nach dem Speichern.",
      "unassignedWarning": "Diese Sensoren haben keine Zone und zählen deshalb in jedem Scharf-Modus. Wähle für jeden eine Zone.",
      "overlapReview": {
        "back": "Zurück",
        "memberships": "Zonen: {{zones}}",
        "confirm": "Gemeinsame Zugehörigkeit bestätigen",
        "delayConflictTitle": "Zonenverzögerungen vor dem Speichern angleichen",
        "title": "Gemeinsame Sensorzugehörigkeit bestätigen",
        "modes": "Möglicherweise betroffene Modi: {{modes}}",
        "delayConflict": "{{sensor}} hat in {{mode}} widersprüchliche wirksame Verzögerungen: {{zones}}.",
        "body": "Diese Sensoren gehören bereits zu einer anderen normalen Zone. Prüfe den gemeinsamen Schutz vor dem Speichern.",
        "warning": "Die Aktivierung jeder Zone mit einem gemeinsamen Sensor schützt diesen physischen Sensor. Ein Ereignis wird nur einmal ausgewertet."
      },
      "alsoBelongsTo": "Gehört auch zu {{zones}}",
      "chooseZone": "Zone wählen",
      "elsewhere": {
        "updated": "Diese Zone wurde gerade an anderer Stelle geändert. Die Änderungen werden jetzt auch hier angezeigt.",
        "conflict": "Auch an anderer Stelle geändert: {{changes}}. Beim Speichern bleibt deine Version erhalten.",
        "deleted": "Diese Zone wurde an anderer Stelle gelöscht. Schließe dieses Fenster, um fortzufahren."
      },
      "alertOnlyMember": "Derzeit „Nur Meldung“: Er benachrichtigt, löst aber keinen Alarm aus. Hake ihn an, um ihn in diese Zone zu verschieben.",
      "zoneNameTaken": "Es gibt bereits eine Zone namens „{{name}}“. Wähle einen anderen Namen."
    },
    "sensorTypes": {
      "door": "Tür",
      "contact": "Kontakt",
      "window": "Fenster",
      "pir": "Bewegung (PIR)",
      "motion": "Bewegung",
      "rf": "RF-Signal",
      "remote": "Fernbedienung / Taste",
      "vibration": "Vibration",
      "smoke": "Rauch",
      "co": "Kohlenmonoxid",
      "water": "Wasser",
      "unknown": "Unbekannt",
      "camera": "Kamera",
      "garage_door": "Garagentor",
      "garage": "Garagentor",
      "opening": "Öffnung",
      "laser": "Laserschranke",
      "glass_break": "Glasbruch",
      "tamper": "Sabotage",
      "gas": "Gas",
      "moisture": "Wasserleck",
      "leak": "Wasserleck",
      "occupancy": "Belegung",
      "presence": "Anwesenheit",
      "heat": "Hitze",
      "sound": "Geräusch",
      "safety": "Sicherheit"
    },
    "sensors": {
      "title": "Sensoren",
      "managed": "Verwaltete Sensoren",
      "unmanaged": "Nicht verwaltete Sensoren",
      "integratedRfBridge": "Sensoren der integrierten RF Bridge",
      "externalRfBridge": "Kompatibilitätssensoren der externen RF Bridge",
      "external": "Externe Sensoren",
      "custom": "Eigene Sensoren",
      "externalEventNormalization": "Normalisierung externer Ereignisse",
      "addSensor": "Sensor hinzufügen",
      "promoteToManaged": "Zu verwaltet befördern",
      "resetStats": "Statistik zurücksetzen",
      "clearHistory": "Verlauf leeren",
      "inject": "Einspeisen",
      "reportStatistics": "Statistik melden",
      "noCustomSensors": "Noch keine eigenen Sensoren – füge unten einen hinzu, oder sie erscheinen hier, wenn sie befördert werden.",
      "unmanagedDescription": "{{count}} haben einen Aktivitätsverlauf, aber keinen verwalteten Eintrag",
      "unmanagedDescription_one": "{{count}} hat einen Aktivitätsverlauf, aber keinen verwalteten Eintrag",
      "unmanagedHelp": "haben einen Aktivitätsverlauf, aber keinen verwalteten Eintrag",
      "unmanagedBadge": "Nicht verwaltet",
      "lastSeen": "Zuletzt gesehen",
      "origins": {
        "integratedRfBridge": "RF Bridge intern",
        "externalRfBridge": "RF Bridge extern (Kompatibilität)",
        "external": "Extern"
      },
      "fields": {
        "sensorId": "Sensor-ID",
        "sensorIdHelp": "Nur Kleinbuchstaben, Ziffern und Unterstriche",
        "sensorName": "Sensorname",
        "displayName": "Anzeigename",
        "stateOverride": "Status-Überschreibung (optional)",
        "stateOverrideHelp": "z. B. „open“ – leer lassen für automatische Erkennung",
        "alarmStateOverride": "Alarmstatus-Überschreibung (optional)",
        "alarmStateOverrideHelp": "Leer lassen, um den aktuellen Alarmstatus zu verwenden",
        "removeFromZones": "Aus Zonen entfernen",
        "removeFromZonesHelp": "Entfernt diesen Sensor aus allen konfigurierten Alarmzonen.",
        "removeFromHeatmap": "Aus Heatmap entfernen",
        "removeFromHeatmapHelp": "Blendet diesen Sensor in der Heatmap aus, behält aber den regulären Aktivitätsverlauf.",
        "clearHistoryHelp": "Löscht den Aktivitätsverlauf und die Heatmap-/Statistikdaten dieses Sensors endgültig.",
        "eventType": "Ereignistyp",
        "maps": "Zuordnungen",
        "label": "Bezeichnung",
        "haEventType": "HA-Ereignistyp",
        "mqttPerSensorTopic": "State-Topic je Sensor",
        "mqttGenericSensorEvent": "Allgemeines MQTT-sensor_event-Topic",
        "mqttGenericSensorEventHelp": "Dieser Sensor lauscht über das gemeinsame MQTT-sensor_event-Topic. Die Payload muss diese Sensor-ID enthalten.",
        "activeOpenPayloads": "Aktive/offene Payloads",
        "inactiveClosedPayloads": "Inaktive/geschlossene Payloads",
        "binarySensorEntityHelp": "In dieser Version werden nur binary_sensor-Entitäten als Alarmeingänge unterstützt.",
        "sensorType": "Sensortyp"
      },
      "bindings": {
        "entityBindings": "Entitätszuordnungen",
        "noBindings": "Keine Zuordnungen – der Sensor empfängt nur RF-Ereignisse",
        "addBinding": "Zuordnung hinzufügen",
        "addEntityBinding": "Entitätszuordnung hinzufügen",
        "entityBinding": "Entitätszuordnung",
        "rfBridgeEvent": "Ereignis der RF Bridge",
        "manualOnly": "Nur manuell",
        "entityId": "Entitäts-ID",
        "activeStates": "Aktive Zustände (durch Komma getrennt)",
        "activeStatesHelp": "Standard: „on“",
        "kinds": {
          "ha_entity_state": "Entitätszuordnung",
          "rf_bridge_event": "Ereignis der RF Bridge",
          "manual": "Nur manuell",
          "mqtt_state": "MQTT-State-Topic",
          "mqtt_event": "MQTT-sensor_event",
          "mqtt_sensor_event": "MQTT-sensor_event"
        },
        "mqttStateTopic": "MQTT-State-Topic",
        "enableBinding": "Zuordnung aktivieren",
        "mqttHelp": "MQTT-Zuordnungen wandeln vorhandene MQTT-Gerätenachrichten in Sensorereignisse von Home Alarm um.",
        "topic": "Topic",
        "topicHelp": "Platzhalter (Wildcards) werden in v1.1 nicht unterstützt.",
        "payloadFormatText": "Text-Payload",
        "payloadFormatJson": "JSON-Payload",
        "qos": "QoS",
        "ignoreRetained": "Retained-Nachrichten ignorieren",
        "ignoreRetainedHelp": "Empfohlen. Retained-MQTT-Nachrichten sollten in der Regel keinen Alarm auslösen.",
        "retainedCanTriggerAlarm": "Retained-Nachrichten können Alarm auslösen",
        "retainedCanTriggerAlarmHelp": "Aktiviere dies nur, wenn du das Risiko wiederholter Retained-Zustände verstehst.",
        "openPayloads": "Payloads für „offen“",
        "closedPayloads": "Payloads für „geschlossen“",
        "activePayloads": "Payloads für „aktiv“",
        "inactivePayloads": "Payloads für „inaktiv“",
        "wetPayloads": "Payloads für „nass“",
        "dryPayloads": "Payloads für „trocken“",
        "detectedPayloads": "Payloads für „erkannt“",
        "clearPayloads": "Payloads für „Ruhe“",
        "jsonSensorIdPath": "JSON-Pfad der Sensor-ID",
        "jsonSensorIdPathHelp": "Pfad mit Punkten für gemeinsam genutzte Topics, zum Beispiel payload.id",
        "jsonStatePath": "JSON-Pfad des Status",
        "jsonStatePathHelp": "Im JSON-Modus erforderlich, zum Beispiel state oder payload.state",
        "jsonEventPath": "JSON-Pfad des Ereignisses",
        "jsonEventPathHelp": "Optional. Überschreibt das abgeleitete Ereignis, wenn vorhanden.",
        "jsonNamePath": "JSON-Pfad des Namens",
        "jsonNamePathHelp": "Optionale Überschreibung des Anzeigenamens, nur für Verlauf und Protokoll.",
        "matchSensorId": "Sensor-ID abgleichen",
        "matchSensorIdHelp": "Empfohlen für gemeinsam genutzte JSON-Topics, damit ein Topic mehrere verwaltete Sensoren speisen kann.",
        "retainedWarning": "Erlaube Retained-Nachrichten nur dann, Alarm auszulösen, wenn wiederholte Retained-Zustände ausdrücklich in die Alarm-Pipeline gelangen sollen.",
        "validation": {
          "entityIdRequired": "Eine Entitäts-ID ist erforderlich",
          "topicRequired": "Ein Topic ist erforderlich",
          "wildcardsNotSupported": "MQTT-Platzhalter werden hier noch nicht unterstützt",
          "invalidQos": "QoS muss 0, 1 oder 2 sein",
          "payloadMappingRequired": "Füge für den Textmodus mindestens eine Payload-Zuordnung hinzu",
          "jsonStatePathRequired": "Der JSON-Pfad des Status ist erforderlich",
          "payloadMappingOverlap": "Derselbe normalisierte Wert kann nicht gleichzeitig „aktiv“ und „inaktiv“ bedeuten: {{values}}",
          "invalidNumber": "Gib eine ganze Zahl von 0 bis {{max}} ein."
        },
        "editBinding": "Zuordnung bearbeiten",
        "normalization": "Normalisierung der Payload",
        "trimWhitespace": "Umgebende Leerzeichen entfernen",
        "trimWhitespaceHelp": "Entfernt Leerzeichen, Tabulatoren und Zeilenenden vor dem Abgleich.",
        "normalizeLineEndings": "Zeilenenden normalisieren",
        "normalizeLineEndingsHelp": "Behandelt Windows- und Unix-Zeilenenden einheitlich.",
        "caseSensitive": "Groß-/Kleinschreibung beachten",
        "caseSensitiveHelp": "Wenn aktiviert, sind ON und on unterschiedliche Payloads.",
        "stripSurroundingQuotes": "Umgebende Anführungszeichen entfernen",
        "stripSurroundingQuotesHelp": "Erweiterte Kompatibilitätsoption für Geräte, die Anführungszeichen wörtlich mitsenden.",
        "unknownPayloadPolicy": "Verhalten bei unbekannter Payload",
        "rejectKeepState": "Ablehnen und aktuellen Sensorstatus beibehalten",
        "removeKeepsSensor": "Das Entfernen einer Zuordnung behält den verwalteten Sensor und reserviert seine Sensor-ID. Mit „Sensor löschen“ entfernst du den Sensor und gibst seine ID frei.",
        "autoClearSeconds": "Zurück in Ruhe nach (Sekunden)",
        "burstAndHealth": "Wiederholungen und Überwachung",
        "retriggerSeconds": "Wiederholungsfenster (Sekunden)",
        "supervisionHours": "Als fehlend melden nach (Stunden)",
        "presetHealth": "Wird auch durch die geführte Einrichtung festgelegt: {{fields}}.",
        "supervisionHoursHelp": "Den Sensor als stumm markieren und benachrichtigen, wenn so lange nichts eintrifft. 0 oder leer schaltet das aus.",
        "autoClearSecondsHelp": "Für Sensoren, die nur beim Auslösen melden: Nach dieser Zeit in den Ruhezustand zurückkehren. Wird ignoriert, wenn der Sensor selbst einen Ruhewert meldet.",
        "retriggerSecondsHelp": "Wiederholungen derselben aktiven Nachricht innerhalb dieses Fensters zählen als ein Ereignis. Nützlich für RF-Sensoren, die ihren Code mehrfach senden.",
        "entityMissing": "Home Assistant hat keine Entität namens {{entity}}. Prüfe die Schreibweise. Solange es sie nicht gibt, schützt dieser Sensor nichts."
      },
      "dialogs": {
        "injectEvent": "Ereignis einspeisen",
        "injectHelp": "Löst manuell ein Sensorereignis in der Alarm-Pipeline aus, als hätte der Sensor ausgelöst.",
        "resetStatsHelp": "Dadurch werden die Analysedaten für {{name}} auf null gesetzt. Der Aktivitätsverlauf bleibt erhalten und durchsuchbar.",
        "clearHistoryWarning": "Dadurch werden alle Einträge im Aktivitätsprotokoll dieses Sensors für alle Daten endgültig gelöscht. Das kann nicht rückgängig gemacht werden. Auch die Statistik wird auf null gesetzt.",
        "clearHistoryCannotUndo": "Dadurch werden alle Einträge im Aktivitätsprotokoll dieses Sensors für alle Daten endgültig gelöscht. Das kann nicht rückgängig gemacht werden.",
        "typeSensorNameToConfirm": "Gib zur Bestätigung den Sensornamen ein",
        "deleteSensor": "Sensor löschen",
        "deleteWarning": "Entfernt den verwalteten Eintrag für {{name}}. Der Aktivitätsverlauf bleibt erhalten, sofern du ihn unten nicht ausdrücklich leerst."
      },
      "actions": {
        "injecting": "Wird eingespeist …",
        "clearAllHistory": "Gesamten Verlauf leeren",
        "addMqttSensor": "MQTT-Sensor hinzufügen",
        "addCustomSensor": "Eigenen Sensor hinzufügen",
        "addHaEntitySensor": "HA-Entitätssensor hinzufügen",
        "addFromDevices": "Aus Geräten hinzufügen",
        "openRfBridge": "RF Bridge öffnen",
        "promoteToMqtt": "Zu MQTT befördern",
        "promoteToCustom": "Zu eigenem Sensor befördern",
        "promoteToHaEntity": "Zu HA-Entität befördern",
        "configureMqttBinding": "MQTT-Zuordnung konfigurieren",
        "configureEntityBinding": "Entitätszuordnung konfigurieren",
        "injectAccepted": "Sensorereignis zur Verarbeitung akzeptiert."
      },
      "validation": {
        "sensorIdRequired": "Eine Sensor-ID ist erforderlich",
        "sensorIdFormat": "Die ID darf nur aus Kleinbuchstaben, Ziffern oder Unterstrichen bestehen",
        "sensorNameRequired": "Ein Sensorname ist erforderlich",
        "sensorIdExists": "Ein Sensor mit dieser ID existiert bereits",
        "injectFailed": "Einspeisen fehlgeschlagen",
        "nameDoesNotMatch": "Der Name stimmt nicht überein – gib zur Bestätigung den Sensornamen genau ein",
        "nameDoesNotMatchClearHistory": "Der Name stimmt nicht überein – gib zum Leeren des Verlaufs den Sensornamen genau ein",
        "labelRequired": "Eine Bezeichnung ist erforderlich",
        "eventTypeRequired": "Ein Ereignistyp ist erforderlich",
        "sensorIdMappingRequired": "Die Feldzuordnung sensor_id ist erforderlich – das System muss den Sensor identifizieren können",
        "binarySensorRequired": "Verwende für Alarmeingänge eine binary_sensor-Entität"
      },
      "externalEventHelp": "Ordne eigene HA-Ereignistypen der Alarm-Pipeline zu, indem du festlegst, welche Felder eingehender Ereignisse sensor_id, Name, Typ und Status entsprechen. Nicht zugeordnete Felder verwenden sichere Ersatzwerte.",
      "noExternalEventSources": "Keine externen Ereignisquellen konfiguriert.",
      "externalSources": {
        "notes": {
          "sensorId": "Identifiziert den Sensor",
          "sensorName": "Leer: Die Sensor-ID wird verwendet",
          "state": "Zum Beispiel motion oder open; darf leer sein",
          "time": "Leer: Die aktuelle Zeit wird verwendet",
          "unused": "Wird mit dem Ereignis gespeichert, aber von der Alarmanlage nicht verwendet"
        },
        "add": "Externe Ereignisquelle hinzufügen",
        "edit": "Externe Ereignisquelle bearbeiten"
      },
      "sections": {
        "integratedRfBridge": "Sensoren der integrierten RF Bridge",
        "integratedRfBridgeDesc": "Sensoren, die dem Anlern- und Importablauf der integrierten RF Bridge gehören.",
        "mqtt": "MQTT-Sensoren",
        "mqttDesc": "Sensoren, die über allgemeine MQTT-sensor_event-Payloads oder MQTT-State-Topic-Zuordnungen je Sensor gesteuert werden.",
        "haEntity": "HA-Entitätssensoren",
        "haEntityDesc": "binary_sensor-Entitäten von Home Assistant, die als Alarmeingänge zugeordnet sind.",
        "custom": "Eigene Sensoren",
        "customDesc": "Manuelle, Platzhalter-, Test- oder externe Integrationssensoren, die zu keinem eigenen Quellenmanager gehören.",
        "unmanaged": "Nicht verwaltete Sensoren",
        "unmanagedDesc": "Sensoren mit Aktivitätsverlauf, aber ohne verwalteten Eintrag.",
        "externalNormalization": "Normalisierung externer Ereignisse",
        "externalNormalizationDesc": "Ordne eigene Ereignistypen von Home Assistant der Alarm-Pipeline zu, indem du festlegst, welche Felder eingehender Ereignisse Sensor-ID, Name, Typ, Status und Ereignis entsprechen."
      },
      "empty": {
        "noRfBridgeSensors": "Keine Sensoren der integrierten RF Bridge. Lerne Sensoren im Tab „RF Bridge“ an oder importiere sie dort.",
        "noMqttSensors": "Noch keine MQTT-Sensoren.",
        "noHaEntitySensors": "Keine HA-Entitätssensoren. Füge einen unter Geräte -> Alarmeingänge hinzu.",
        "noCustomSensors": "Noch keine eigenen Sensoren."
      },
      "warnings": {
        "rfBridgeDisabled": "Die integrierte RF Bridge ist deaktiviert. Vorhandene RF-Sensoren bleiben für Verlauf, Zonen und Einstellungen verfügbar, aber die Live-RF-Aufnahme ist deaktiviert.",
        "mqttDisabled": "Die MQTT-Bridge ist deaktiviert. Vorhandene MQTT-Sensoren bleiben gespeichert, erhalten aber keine MQTT-Updates."
      },
      "details": {
        "genericMqttSensorEvent": "Allgemeine MQTT-sensor_event-Quelle",
        "entity": "Entität",
        "rfBridgeBinding": "Zuordnung zur RF Bridge",
        "sourceHint": "Quelle",
        "format": "Format"
      },
      "badges": {
        "haEntityExposed": "HA-Entität bereitgestellt",
        "internalOnly": "Nur intern"
      },
      "delete": {
        "title": "Sensor löschen",
        "description": "{{name}} ({{id}}) und alle seine aktiven Zuordnungen endgültig löschen.",
        "dependencies": "Betroffene aktive Konfiguration",
        "bindingsRemoved": "{{count}} Zuordnungen werden entfernt.",
        "bindingsRemoved_one": "{{count}} Zuordnung wird entfernt.",
        "membershipsRemoved": "{{count}} Zonen- oder Modus-Zugehörigkeiten werden entfernt.",
        "membershipsRemoved_one": "{{count}} Zonen- oder Modus-Zugehörigkeit wird entfernt.",
        "rulesDisabled": "{{count}} Regeln für Sensor-Meldungen oder Rezepte werden deaktiviert.",
        "rulesDisabled_one": "{{count}} Regel für Sensor-Meldungen oder Rezepte wird deaktiviert.",
        "historyPreserved": "Der bisherige Aktivitätsverlauf und die Analysen bleiben lesbar.",
        "releaseId": "Die Sensor-ID {{id}} kann sofort wiederverwendet werden.",
        "confirm": "Sensor löschen",
        "success": "{{name}} gelöscht. Die ID {{id}} ist jetzt verfügbar.",
        "failed": "Der Sensor konnte nicht gelöscht werden.",
        "instanceMismatch": "Dieser Sensor hat sich geändert, nachdem der Dialog geöffnet wurde. Aktualisiere die Seite, bevor du ihn löschst.",
        "idNowAvailable": "Die ID {{id}} ist jetzt verfügbar."
      },
      "help": {
        "openAria": "Sensor-Hilfe öffnen",
        "links": {
          "custom": "So funktionieren eigene Sensoren",
          "ha": "So funktionieren Sensoren aus Entitäten von Home Assistant",
          "rf": "So funktioniert die Zuständigkeit für RF-Sensoren",
          "mqtt": "So funktionieren MQTT-Sensorzuordnungen",
          "unmanaged": "Nicht verwaltete Aktivitätsquellen prüfen",
          "externalEvents": "So funktioniert die Normalisierung externer Ereignisse"
        },
        "panelDescription": "Verwalte Sensoridentität, Quellenzuordnungen, Alarmbeteiligung und Diagnose für RF, MQTT, Home Assistant und eigene Integrationen."
      },
      "modern": {
        "actions": {
          "openModes": "Modi öffnen",
          "configure": "Konfigurieren",
          "openRf": "RF Bridge öffnen",
          "openMqtt": "MQTT-Manager öffnen",
          "openZones": "Zonen öffnen",
          "addMapping": "Zuordnung hinzufügen",
          "openAlerts": "Sensor-Meldungen öffnen",
          "more": "Weitere Sensoraktionen",
          "expand": "Sensordetails aufklappen",
          "collapse": "Sensordetails zuklappen",
          "splitCameraChannel": "Sensor abtrennen",
          "channelSplit": "Erkennung in einen eigenen Sensor verschoben. Weise seine Zone unter „Zonen“ zu."
        },
        "filters": {
          "all": "Alle",
          "custom": "Eigene",
          "event_mappings": "Ereigniszuordnungen",
          "source": "Nach Quelle filtern",
          "status": "Nach Status filtern",
          "integrated_rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "ha_entity": "Home Assistant",
          "unmanaged": "Nicht verwaltet",
          "camera": "Kamera"
        },
        "details": {
          "zone": "Zone",
          "origin": "Herkunft",
          "policy": "Richtlinie",
          "bindings": "Zuordnungen",
          "currentState": "Aktueller Status",
          "activeModes": "Aktiv in Modi",
          "sourceBinding": "Quelle und Zuordnung",
          "participation": "Alarmbeteiligung",
          "zoneModes": "Auswirkung auf Zone und Modi",
          "identity": "Identität und Beteiligung",
          "normalPolicy": "Normale Alarmbeteiligung",
          "bindingHealth": "Zustand der Zuordnung"
        },
        "title": "Sensoren",
        "summary": {
          "enabled": "Aktiviert",
          "disabled": "Deaktiviert",
          "alertOnly": "Nur Meldung",
          "attention": "Brauchen Aufmerksamkeit",
          "total": "Verwaltete Sensoren",
          "label": "Sensorübersicht",
          "unassigned": "Nicht zugewiesen"
        },
        "status": {
          "enabled": "Aktiviert",
          "disabled": "Deaktiviert",
          "alert_only": "Nur Meldung",
          "all": "Alle Status",
          "needs_attention": "Braucht Aufmerksamkeit",
          "unassigned": "Nicht zugewiesen"
        },
        "addSensor": "Sensor hinzufügen",
        "badges": {
          "alertOnly": "Nur Meldung",
          "unassigned": "Nicht zugewiesen"
        },
        "groups": {
          "mqtt": {
            "title": "MQTT-Sensoren",
            "description": "Sensoren, die über allgemeine MQTT-Ereignisse oder Zuordnungen zu State-Topics gesteuert werden."
          },
          "attention": "{{count}} brauchen Aufmerksamkeit",
          "attention_one": "{{count}} braucht Aufmerksamkeit",
          "integrated_rf_bridge": {
            "title": "Sensoren der integrierten RF Bridge",
            "description": "Angelernte Sensoren der integrierten RF Bridge."
          },
          "event_mappings": {
            "title": "Normalisierung externer Ereignisse",
            "description": "Zuordnungen, die eigene Ereignisse von Home Assistant in normalisierte Sensoraktivität übersetzen."
          },
          "ha_entity": {
            "description": "Entitäten von Home Assistant, die als Alarmeingänge zugeordnet sind.",
            "title": "Sensoren aus Entitäten von Home Assistant"
          },
          "unmanaged": {
            "description": "Aktivitätseinträge, die noch keine verwaltete Sensoridentität haben.",
            "title": "Nicht verwaltete Sensoren"
          },
          "custom": {
            "description": "Manuelle und externe Integrationssensoren, die direkt von RUBISE verwaltet werden.",
            "title": "Eigene Sensoren"
          },
          "count": "{{count}} Einträge",
          "count_one": "{{count}} Eintrag",
          "camera": {
            "title": "Kamerasensoren",
            "description": "Kameraerkennungen, die über die zentrale Sensor-Pipeline verwaltet werden."
          }
        },
        "addFromHa": "Aus Home Assistant hinzufügen",
        "pairRf": "RF-Sensor anlernen",
        "search": "Sensoren suchen",
        "addMqtt": "MQTT-Sensor hinzufügen",
        "health": {
          "healthy": "Zuordnung intakt",
          "available": "Entität verfügbar",
          "sourceUnavailable": "Quelle nicht verfügbar",
          "manual": "Keine automatische Zuordnung",
          "missingBinding": "Erforderliche Zuordnung fehlt",
          "deviceIssue": "Gerät braucht Aufmerksamkeit"
        },
        "addCustom": "Eigenen Sensor hinzufügen",
        "lastActivity": "Letzte Aktivität: {{value}}",
        "empty": {
          "noMatchesTitle": "Keine passenden Sensoren",
          "noMappings": "Keine Zuordnungen externer Ereignisse passen zu den aktuellen Filtern.",
          "noUnmanaged": "Keine nicht verwalteten Aktivitätseinträge passen zu den aktuellen Filtern.",
          "noMatches": "Ändere die Suche oder die Filter oder füge einen Sensor für diese Quelle hinzu."
        },
        "subtitle": "Verwalte Sensoridentität, Quellenzuordnungen, Alarmbeteiligung, Zonen, Aktivität und Diagnose."
      },
      "guidedTest": {
        "setup": {
          "zones": "Zonen",
          "sensors": "Sensoren",
          "phases": "Testphasen",
          "name": "Sitzungsname",
          "duration": "Sitzungsdauer",
          "namePlaceholder": "Installationstest",
          "noMode": "Kein Referenzmodus",
          "session": "Einrichtung der Testsitzung",
          "mode": "Referenz-Scharf-Modus",
          "acknowledge": "Ich verstehe, dass dies ein Schattentest ist und der echte Alarm unscharf bleibt.",
          "readers": "Leser für Zugangsdaten",
          "notificationTarget": "Benachrichtigungsziel",
          "credentials": "Zugangsdaten und Leser",
          "actionTargets": "Aktions- und Sirenenziele",
          "outputs": "Benachrichtigungen und Ausgänge",
          "credentialsHelp": "Wähle die echten Zugangsdaten und Leser, die während der Schattensitzung verwendet werden dürfen.",
          "outputsHelp": "Wähle optionale Benachrichtigungs- und Ausgangsziele. Benachrichtigungen nutzen den normalen Zustellweg. Ein gewählter Ausgang läuft erst nach ausdrücklicher Bestätigung und Autorisierung per Administrator-PIN.",
          "sessionType": "Sitzungstyp",
          "presets": "Schnelltest-Voreinstellungen"
        },
        "metrics": {
          "passed": "Bestanden",
          "attention": "Braucht Aufmerksamkeit",
          "total": "Ausgewählt",
          "progress": "Fortschritt",
          "credentials": "Beobachtete Zugangsdaten"
        },
        "tabs": {
          "reports": "Berichte",
          "session": "Testsitzung"
        },
        "actions": {
          "start": "Test starten",
          "finish": "Test beenden",
          "sessions": "Testsitzungen",
          "inaccessible": "Als nicht erreichbar markieren",
          "needsReview": "Prüfung nötig",
          "retest": "Erneut testen",
          "run": "Geführten Test starten",
          "resume": "Fortsetzen",
          "pause": "Pausieren",
          "skip": "Überspringen",
          "sendNotification": "Testbenachrichtigung senden",
          "testOutput": "Gezielten Test ausführen",
          "adminPin": "Administrator-PIN",
          "liveTitle": "Gezielter Live-Ausgangstest",
          "rehearseDelays": "Schatten-Verzögerungsprobe ausführen",
          "none": "Für diese Sitzung wurde kein Aktions- oder Sirenenziel gewählt.",
          "confirmOutput": "Einen gezielten Live-Test von {target} ausführen? Das gewählte Gerät kann schalten, ertönen oder sich bewegen. Der Alarmstatus ändert sich nicht.",
          "liveWarning": "Dieser optionale Test kann das gewählte Gerät aktivieren. Er erfordert eine ausdrückliche Bestätigung und eine Administrator-PIN. Er schaltet RUBISE nie scharf oder unscharf."
        },
        "phases": {
          "delays": "Prüfung der Zeiten",
          "review": "Abschlussprüfung",
          "credentials": "Test der Zugangsdaten",
          "walk_test": "Sensor-Begehungstest",
          "notifications": "Prüfung der Benachrichtigungen",
          "actions": "Prüfung der Aktionen und Ausgänge"
        },
        "events": "Beobachtete Ereignisse",
        "title": "Geführter Alarmtest",
        "session": {
          "expires": "Sitzung läuft ab {{value}}"
        },
        "phaseResult": {
          "reviewed": "Im Schattenmodus geprüft; eine kontrollierte Live-Bestätigung kann weiterhin nötig sein.",
          "inaccessible": "Konnte in dieser Sitzung nicht sicher erreicht werden."
        },
        "waiting": "Warte auf physische Sensoraktivität …",
        "reports": {
          "empty": "Es sind noch keine Berichte geführter Tests verfügbar.",
          "json": "JSON herunterladen",
          "csv": "CSV herunterladen"
        },
        "shadow": {
          "title": "Schattentest: Der echte Alarm bleibt unscharf",
          "body": "Ausgewählte physische Sensor- und Zugangsereignisse werden beobachtet, ohne die Eingangsverzögerung zu starten, den Alarm auszulösen, Rezepte auszuführen oder Hardware zu steuern."
        },
        "notReady": "Der Test kann erst starten, wenn die Bereitschaftsprüfungen bestanden sind.",
        "errors": {
          "acknowledge": "Bestätige die Sicherheitseinschränkung des Schattentests, bevor du startest.",
          "popupBlocked": "Der Browser hat das Druckfenster blockiert. Erlaube Pop-ups für Home Assistant und versuche es erneut."
        },
        "phaseHelp": {
          "review": "Bestätige Ergebnisse, Einschränkungen und Folgearbeiten, bevor du den Bericht abschließt.",
          "delays": "Prüfe die Ein- und Ausgangszeiten des gewählten Modus, ohne einen echten Countdown zu starten.",
          "actions": "Prüfe Sirenen, Relais, MQTT, ESPHome und Rezept-Ausgänge. Diese Schattensitzung aktiviert sie nicht.",
          "notifications": "Prüfe das Routing und nutze den vorhandenen kontrollierten Benachrichtigungstest, wenn die Zustellung überprüft werden muss.",
          "credentials": "Halte freigegebene Zugangsdaten an ihre normalen Leser. Der Scan wird beobachtet, aber es wird keine Alarmaktion ausgeführt.",
          "walk_test": "Aktiviere jeden ausgewählten physischen Sensor. Kontakte müssen geöffnet und geschlossen werden; Bewegungsmelder brauchen eine Aktivierung."
        },
        "subtitle": "Prüfe Sensoren, Zugangsdaten, Verzögerungen, Benachrichtigungen und Ausgänge in einer kontrollierten Schattensitzung.",
        "status": {
          "passed": "Bestanden",
          "needs_review": "Prüfung nötig",
          "skipped": "Übersprungen",
          "active": "Aktiv",
          "paused": "Pausiert",
          "cancelled": "Abgebrochen",
          "expired": "Abgelaufen",
          "failed": "Fehlgeschlagen",
          "unavailable": "Nicht verfügbar",
          "denied": "Abgelehnt",
          "waiting": "Wartet",
          "starting": "Startet",
          "completed": "Abgeschlossen",
          "recognized": "Erkannt",
          "in_progress": "In Arbeit",
          "inaccessible": "Nicht erreichbar",
          "idle": "Läuft nicht"
        },
        "event": {
          "pause": "Test pausiert",
          "start": "Test gestartet",
          "resume": "Test fortgesetzt",
          "finish": "Test beendet",
          "cancel": "Test abgebrochen",
          "skip": "Sensor übersprungen",
          "phase_result": "Phasenergebnis aufgezeichnet",
          "retest_sensor": "Neutest des Sensors gestartet",
          "sensor_observed": "Physischer Sensor beobachtet",
          "needs_review": "Sensor zur Prüfung markiert",
          "observation_ignored": "Unsichere Beobachtung ignoriert",
          "inaccessible": "Sensor als nicht erreichbar markiert",
          "out_of_scope_sensor_observed": "Sensor außerhalb des Umfangs sicher beobachtet",
          "credential_observed": "Zugangsdaten beobachtet"
        },
        "unknownReader": "Unbekannter Leser",
        "confirm": {
          "finish": "Diesen geführten Test beenden und seinen Bericht erstellen?",
          "cancel": "Diesen geführten Test abbrechen? Bereits gesammelte Beobachtungen bleiben in seinem Bericht erhalten.",
          "finishIncomplete": "{{count}} ausgewählte Sensoren sind noch unvollständig. Den Test beenden und sie als prüfbedürftig erfassen?",
          "finishIncomplete_one": "{{count}} ausgewählter Sensor ist noch unvollständig. Den Test beenden und ihn als prüfbedürftig erfassen?"
        },
        "credentials": {
          "waiting": "Halte echte Zugangsdaten an einen konfigurierten Leser. Die Erkennung wird aufgezeichnet, aber es wird keine Alarmaktion ausgeführt."
        },
        "presets": {
          "credentials": "Zugangsdaten und Leser",
          "full_installation": "Gesamte Installation",
          "sensors": "Alle Alarmsensoren",
          "notifications": "Nur Benachrichtigungen",
          "actions": "Nur Sirenen und Aktionen"
        },
        "sessionTypes": {
          "selected_sensors": "Ausgewählte Sensoren",
          "selected_zones": "Ausgewählte Zonen",
          "full_installation": "Gesamte Installation",
          "failed_items_retest": "Fehlgeschlagene Punkte erneut testen",
          "post_maintenance": "Prüfung nach Wartung"
        },
        "delays": {
          "exit": "Ausgangsverzögerung",
          "entry": "Eingangsverzögerung",
          "trigger": "Auslöseverzögerung",
          "mode": "Referenzmodus",
          "noMode": "Wähle beim Erstellen der Sitzung einen Referenzmodus, um seine Zeitkonfiguration zu proben."
        },
        "readiness": {
          "warningTitle": "Bereitschaftswarnung",
          "session_already_active": "Eine geführte Testsitzung ist bereits aktiv.",
          "alarm_not_disarmed": "Schalte den Alarm unscharf, bevor du einen geführten Test startest.",
          "system_restore_active": "Warte, bis die Systemwiederherstellung abgeschlossen ist.",
          "rf_pairing_active": "Das RF-Anlernen ist aktiv und kann die Sensorbeobachtung beeinflussen.",
          "sos_incident_active": "Schließe den aktiven SOS- oder Nötigungs-Vorfall vor dem Test ab.",
          "alarm_transition_or_incident_active": "Warte, bis der aktive Alarmübergang oder Vorfall beendet ist.",
          "credential_enrollment_active": "Die Erfassung von Zugangsdaten ist aktiv und kann die Beobachtung von Zugangsdaten beeinflussen."
        },
        "notifications": {
          "none": "Für diese Sitzung wurde kein Benachrichtigungsziel gewählt."
        }
      },
      "mqttHealth": {
        "turnOn": "Einschalten",
        "online": "Online",
        "offline": "Offline",
        "silent": "Stumm",
        "tamper": "Sabotage",
        "connection": "Verbindung",
        "unknown": "Unbekannt",
        "batteryLabel": "Batterie",
        "refresh": "Aktualisieren",
        "signal": "Signal",
        "lastMessage": "Letzte Nachricht",
        "state": "Status: {{value}}",
        "title": "MQTT-Gerät",
        "recent": "Letzte Nachrichten",
        "battery": "Batterie {{value}} %",
        "subscribed": "Hört auf das Topic",
        "batteryLow": "Batterie schwach {{value}} %",
        "importZigbee2mqtt": "Aus Zigbee2MQTT importieren",
        "notReported": "Vom Gerät nicht gemeldet",
        "listenFailed": "Das Lauschen konnte nicht gestartet werden.",
        "listen": "Auf die nächste Nachricht lauschen",
        "listening": "Lausche 2 Minuten lang. Löse den Sensor jetzt aus.",
        "noRecent": "Keine letzten Nachrichten. Tippe auf „Lauschen“ und löse dann den Sensor aus.",
        "inputOff": "Der MQTT-Sensoreingang ist aus. MQTT-Sensoren werden ignoriert, bis er an ist."
      }
    },
    "sensorAlerts": {
      "title": "Sensor-Meldungen",
      "rules": "Regeln",
      "addRule": "Regel hinzufügen",
      "enable": "Sensor-Meldungen aktivieren",
      "enableDescription": "Benachrichtigungen senden, wenn einzelne Sensoren außerhalb eines Alarms auslösen",
      "noRules": "Keine Regeln konfiguriert. Füge eine Regel hinzu, um Meldungen einzelner Sensoren zu erhalten.",
      "addRuleDialog": "Sensor-Meldungsregel hinzufügen",
      "editRuleDialog": "Sensor-Meldungsregel bearbeiten",
      "deleteRule": "Regel löschen",
      "monitoring": {
        "title": "Meldungen von Binärsensoren aus Home Assistant",
        "description": "Meldungen von Binärsensoren aus Home Assistant benachrichtigen dich, wenn ausgewählte Sensoren Aktivität erkennen, auch wenn der Alarm unscharf ist. Sie lösen den Alarm nicht aus und ändern den Alarmzustand nicht.",
        "notAlarm": "Meldungen von Binärsensoren aus Home Assistant sind vom Scharfschalten des Alarms unabhängig. Sie senden Benachrichtigungen und Ereignisse, lösen den Alarm aber nicht aus."
      },
      "tabs": {
        "rules": "Regeln",
        "active": "Letzte Meldungen",
        "settings": "Einstellungen"
      },
      "actions": {
        "addRule": "Meldungsregel hinzufügen",
        "addMonitoringAlert": "Meldung eines Binärsensors aus Home Assistant hinzufügen",
        "addRuleShort": "Regel hinzufügen",
        "test": "Testen",
        "edit": "Bearbeiten",
        "delete": "Löschen",
        "acknowledge": "Bestätigen",
        "mute": "1 Stunde stummschalten",
        "muteUntilCleared": "Stumm bis Ruhe",
        "save": "Speichern",
        "cancel": "Abbrechen",
        "createAlert": "Meldung erstellen",
        "selectSensors": "Sensoren auswählen",
        "selectZones": "Zonen auswählen",
        "selectTargets": "Ziele auswählen",
        "advancedSettings": "Erweiterte Einstellungen",
        "saveSelection": "Auswahl speichern",
        "saveTargets": "Ziele speichern",
        "saveAdvanced": "Erweiterte Einstellungen speichern",
        "addSensorAlert": "Meldungsregel hinzufügen",
        "refreshHelp": "Regeln der Sensor-Meldungen und Status der letzten Meldungen neu laden"
      },
      "dialog": {
        "addTitle": "Sensor-Meldung hinzufügen",
        "editTitle": "Sensor-Meldung bearbeiten",
        "subtitle": "Sendet eine Benachrichtigung, wenn ausgewählte Sensoren oder Zonen aktiv werden. Der Alarm wird dadurch nicht ausgelöst.",
        "selectSensorsTitle": "Sensoren auswählen",
        "selectTargetsTitle": "Benachrichtigungsziele auswählen",
        "advancedTitle": "Erweiterte Einstellungen",
        "selectMonitoringSensorsTitle": "Überwachungssensoren auswählen"
      },
      "alertTypes": {
        "default": {
          "title": "Standard – jede Sensoraktivität",
          "description": "Benachrichtigt, wenn ausgewählte Sensoren wechseln oder aktiv werden."
        },
        "activity": {
          "title": "Aktivität erkannt",
          "description": "Für Bewegungs-, Belegungs-, Vibrations-, Anwesenheits- und Geräuschsensoren."
        },
        "opened": {
          "title": "Tür/Fenster geöffnet",
          "description": "Für Türen, Fenster, Tore, Garagentore und Briefkastensensoren."
        },
        "leftOpen": {
          "title": "Offen gelassen",
          "description": "Benachrichtigt, wenn eine Tür, ein Fenster, ein Tor oder ein Garagentor zu lange offen bleibt."
        },
        "safety": {
          "title": "Gefahr erkannt",
          "description": "Für Wasserleck-, Rauch-, CO-, Gas-, Hitze- und Sicherheitssensoren."
        },
        "deviceHealth": {
          "title": "Gerät braucht Aufmerksamkeit",
          "description": "Für Sensoren mit schwacher Batterie, Sabotage, Störung, Nichtverfügbarkeit oder veralteten Werten."
        },
        "unavailable": {
          "title": "Sensor nicht verfügbar",
          "description": "Benachrichtigt, wenn ausgewählte Sensoren nicht verfügbar bleiben."
        },
        "silent": {
          "title": "Sensor zu lange stumm",
          "description": "Benachrichtigt, wenn ausgewählte Sensoren zu lange nichts gemeldet haben."
        },
        "custom": {
          "title": "Benutzerdefinierte Binärmeldung",
          "description": "Lege das Auslöseverhalten manuell fest."
        }
      },
      "steps": {
        "template": "Vorlage wählen"
      },
      "fields": {
        "ruleName": "Regelname",
        "sensors": "Sensoren",
        "targets": "Ziele",
        "zones": "Zonen",
        "eventTypes": "Ereignistypen",
        "onlySpecificModes": "Nur in bestimmten Modi",
        "notifyGroups": "Gruppen benachrichtigen",
        "notifySpecificDevices": "Bestimmte Geräte benachrichtigen",
        "cooldown": "Sperrzeit",
        "cooldownSeconds": "Sperrzeit (Sekunden)",
        "ruleEnabled": "Regel aktiviert",
        "sensor": "Sensor",
        "trigger": "Auslöser",
        "duration": "Dauer (Sekunden)",
        "noActivityDuration": "Dauer ohne Aktivität (Sekunden)",
        "notificationGroups": "Benachrichtigungsgruppen",
        "repeat": "Benachrichtigungen wiederholen",
        "repeatInterval": "Wiederholungsintervall",
        "notifyOnClear": "Bei Ruhe melden",
        "title": "Meldungsname",
        "message": "Eigene Nachricht",
        "messagePreview": "Nachrichtenvorschau",
        "fireEvents": "Ereignisse in Home Assistant auslösen",
        "defaultGroup": "Standard-Benachrichtigungsgruppe",
        "showAcknowledged": "Bestätigte Meldungen anzeigen",
        "severity": "Schweregrad",
        "category": "Kategorie",
        "alertType": "Meldungstyp",
        "searchSensors": "Sensoren suchen …",
        "notify": "Benachrichtigen",
        "summary": "Zusammenfassung",
        "advancedOptions": "Erweiterte Optionen",
        "notifyWhen": "Benachrichtigen, wenn",
        "waitBeforeNotifying": "Vor dem Benachrichtigen warten",
        "activeStates": "Aktive Zustände",
        "clearStates": "Ruhezustände",
        "alarmStateCondition": "Nur wenn der Alarm",
        "groups": "Gruppen",
        "mobileDevices": "Mobile Geräte",
        "customEventTargets": "Ziele für eigene Ereignisse",
        "sendTo": "Senden an",
        "off": "Aus",
        "source": "Quelle",
        "schedule": "Zeitplan",
        "searchZones": "Zonen suchen",
        "devices": "Geräte",
        "modeFilter": "Modusfilter",
        "searchMonitoringSensors": "Überwachungssensoren suchen",
        "unknownBinaryClass": "Unbekannte Binärklasse"
      },
      "types": {
        "specificSensors": "Bestimmte Sensoren",
        "zone": "Zone"
      },
      "eventTypes": {
        "any": "Jedes Ereignis",
        "motion": "Bewegung",
        "contact": "Kontakt (offen/geschlossen)",
        "signal": "Signal verloren",
        "vibration": "Vibration",
        "smoke": "Rauch",
        "co": "CO",
        "water": "Wasser",
        "activity": "Aktivität"
      },
      "categories": {
        "activity": "Aktivität",
        "safety": "Sicherheit",
        "maintenance": "Wartung",
        "perimeter": "Außenhaut",
        "deviceHealth": "Gerätezustand",
        "custom": "Benutzerdefiniert"
      },
      "severity": {
        "info": "Info",
        "warning": "Warnung",
        "critical": "Kritisch",
        "emergency": "Notfall"
      },
      "templates": {
        "activityDetected": {
          "title": "Aktivität erkannt",
          "description": "Für Aktivität von Bewegungs-, Belegungs-, Vibrations-, Geräusch- oder Anwesenheitssensoren."
        },
        "opened": {
          "title": "Tür/Fenster geöffnet",
          "description": "Für Türen, Fenster, Öffnungen und Garagentore."
        },
        "leftOpen": {
          "title": "Offen gelassen",
          "description": "Benachrichtigt, wenn eine Tür, ein Fenster oder eine Öffnung eine Weile aktiv bleibt."
        },
        "waterLeak": {
          "title": "Wasserleck",
          "description": "Kritische Meldung für Leck- oder Feuchtigkeitssensoren."
        },
        "smokeFire": {
          "title": "Rauch / Feuer",
          "description": "Notfallmeldung für Rauch- oder Hitzesensoren."
        },
        "coGas": {
          "title": "CO / Gas",
          "description": "Notfallmeldung für Kohlenmonoxid- oder Gassensoren."
        },
        "tamperDetected": {
          "title": "Sabotage erkannt",
          "description": "Kritische Meldung für Sabotage- oder Störungssensoren."
        },
        "batteryLow": {
          "title": "Batterie schwach",
          "description": "Wartungsmeldung für Batterie- oder Störungssensoren."
        },
        "sensorUnavailable": {
          "title": "Sensor nicht verfügbar",
          "description": "Warnt, wenn ein Binärsensor aus Home Assistant nicht verfügbar bleibt."
        },
        "sensorSilent": {
          "title": "Sensor zu lange stumm",
          "description": "Warnt, wenn ein verwalteter Sensor oder Binärsensor zu lange nichts gemeldet hat."
        },
        "customBinary": {
          "title": "Eigene Meldung eines Binärsensors aus Home Assistant",
          "description": "Erstellt eine eigene Meldung für verwaltete Sensoren oder binary_sensor-Entitäten."
        }
      },
      "triggers": {
        "becomesActive": "Sensor wird aktiv",
        "staysActive": "Sensor bleibt eine Weile aktiv",
        "becomesInactive": "Sensor wird inaktiv",
        "anyChange": "Sensor ändert seinen Zustand",
        "unavailableFor": "Sensor ist nicht verfügbar",
        "noActivityFor": "Sensor hat eine Weile nichts gemeldet"
      },
      "durations": {
        "immediately": "Sofort",
        "seconds30": "30 Sekunden",
        "minute1": "1 Minute",
        "minutes5": "5 Minuten",
        "minutes10": "10 Minuten",
        "minutes30": "30 Minuten",
        "hour1": "1 Stunde",
        "hours24": "24 Stunden",
        "custom": "Benutzerdefiniert"
      },
      "summary": {
        "selectedSensor": "Ausgewählter Sensor",
        "selectedSensors": "Ausgewählte Sensoren",
        "noSensorsSelected": "0 ausgewählt",
        "noTargetsSelected": "Keine Ziele ausgewählt",
        "oneSensor": "1 Sensor",
        "sensorCount": "{{count}} Sensoren",
        "sensorCount_one": "{{count}} Sensor",
        "targetCount": "{{count}} Ziele",
        "targetCount_one": "{{count}} Ziel",
        "zoneCount": "{{count}} Zonen",
        "zoneCount_one": "{{count}} Zone",
        "default": "Bei erkannter Aktivität von {{sensor}} geht eine Benachrichtigung an {{targets}}.",
        "activity": "Bei erkannter Aktivität von {{sensor}} geht eine Benachrichtigung an {{targets}}.",
        "opened": "Wenn {{sensor}} geöffnet wird, geht eine Benachrichtigung an {{targets}}.",
        "leftOpen": "Wenn {{sensor}} für {{duration}} offen bleibt, geht eine Benachrichtigung an {{targets}}.",
        "safety": "Wenn {{sensor}} eine Gefahr erkennt, geht eine Benachrichtigung an {{targets}}.",
        "deviceHealth": "Wenn {{sensor}} Aufmerksamkeit braucht, geht eine Benachrichtigung an {{targets}}.",
        "unavailable": "Wenn {{sensor}} nicht verfügbar bleibt, geht eine Benachrichtigung an {{targets}}.",
        "silent": "Wenn {{sensor}} für {{duration}} nichts gemeldet hat, geht eine Benachrichtigung an {{targets}}.",
        "custom": "Für {{sensor}} geht mit dem ausgewählten Auslöser eine Benachrichtigung an {{targets}}.",
        "binarySensorWithSeverity": "{{sensors}} Binärsensor(en) -> {{targets}} Ziel(e) · {{severity}}",
        "managedSensorWithSeverity": "{{sensors}} verwaltete(r) Sensor(en) -> {{targets}} Ziel(e) · {{severity}}",
        "zoneWithSeverity": "{{sensors}} Zone(n) -> {{targets}} Ziel(e) · {{severity}}"
      },
      "conditions": {
        "always": "Immer",
        "disarmedOnly": "Nur wenn unscharf",
        "armedOnly": "Nur wenn scharf",
        "selectedStates": "Ausgewählte Alarmzustände"
      },
      "discovery": {
        "recommended": "Empfohlene Sensoren aus Home Assistant",
        "rubiseManaged": "Von RUBISE verwaltete Sensoren",
        "sourceManaged": "Sensoren der RF Bridge / MQTT",
        "otherBinary": "Weitere Binärsensoren aus Home Assistant",
        "usesDevicesDiscovery": "Die Kandidaten-Erkennung verwendet das Datenmodell der Geräteansicht.",
        "custom": "Benutzerdefiniert",
        "recommendedManaged": "Empfohlene verwaltete Sensoren",
        "recommendedBinary": "Empfohlene Binärsensoren",
        "securityBinary": "Sicherheits-Binärsensoren",
        "deviceHealthBinary": "Gerätezustands-Binärsensoren",
        "rfBridge": "RF Bridge",
        "mqtt": "MQTT",
        "haEntity": "HA-Entität"
      },
      "help": {
        "numericThresholds": "Erstelle für Temperatur, Luftfeuchtigkeit, CO2 oder andere numerische Schwellenwerte zuerst einen Schwellenwert- oder Template-binary_sensor in Home Assistant und füge ihn dann hier hinzu.",
        "binaryOnly": "Entitätsziele aus Home Assistant sind in dieser Phase auf binary_sensor beschränkt, aber Meldungen von Binärsensoren aus Home Assistant können auch verwaltete RUBISE-Sensoren direkt überwachen.",
        "canAlsoTriggerAlarm": "Das fügt nur Benachrichtigungen hinzu. Wird ein verwalteter Sensor auch in Zonen verwendet, kann er bei scharfem Alarm weiterhin den Alarm auslösen.",
        "numericSensorsUnsupported": "Numerische Sensoren werden für Meldungen von Binärsensoren aus Home Assistant noch nicht unterstützt.",
        "safetyBinarySensor": "Sicherheitssensoren sollten normalerweise den Schweregrad Kritisch oder Notfall verwenden.",
        "severityBehavior": "Der Schweregrad legt das Benachrichtigungsverhalten für die ausgewählten Ziele fest.",
        "notificationOnly": "Sensor-Meldungen senden nur Benachrichtigungen und Ereignisse. Sie lösen den Alarm nicht aus.",
        "rulesIntro": "Sensor-Meldungen benachrichtigen ausgewählte Ziele, wenn Sensoren oder Zonen aktiv werden. Sie funktionieren auch bei unscharfem Alarm und lösen den Alarm nie aus.",
        "recentAlerts": "Hier erscheinen die zuletzt ausgelösten Sensor-Meldungen. Meldungen fügst du in diesem Tab nicht manuell hinzu."
      },
      "sourceTypes": {
        "sensorRule": "Sensorregel",
        "zoneRule": "Zonenregel",
        "binaryRule": "Binärsensor-Regel",
        "managedSensors": "Verwaltete Sensoren",
        "zones": "Zonen",
        "homeAssistantBinarySensors": "Binärsensoren aus Home Assistant"
      },
      "schedule": {
        "always": "Immer aktiv",
        "scheduled": "Zeitgesteuert",
        "disabled": "Deaktiviert",
        "from": "Aktiv ab",
        "to": "Aktiv bis",
        "timezone": "Zeit des Zeitplans",
        "scheduledRange": "Zeitgesteuert {{start}}–{{end}}",
        "overnightHelp": "Zeiträume über Nacht werden unterstützt. Zum Beispiel beginnt 22:00 bis 06:00 am gewählten Tag und läuft bis zum nächsten Morgen weiter."
      },
      "zonePicker": {
        "title": "Zonen auswählen",
        "subtitle": "Zonenregeln erfassen automatisch die Sensoren, die der jeweiligen ausgewählten Zone aktuell zugewiesen sind.",
        "sensorCount": "{{count}} Sensoren",
        "sensorCount_one": "{{count}} Sensor",
        "emptyWarning": "Dieser Zone sind keine Sensoren zugewiesen.",
        "emptyBadge": "Leere Zone"
      },
      "preview": {
        "willNotify": "Benachrichtigt:"
      },
      "empty": {
        "noSensors": "Keine Sensoren gefunden",
        "noRulesTitle": "Noch keine Sensor-Meldungsregeln",
        "noRulesBody": "Erstelle Meldungen für Bewegungs-, Tür-, Leck-, Rauch-, Batterie-, Sabotage- oder nicht verfügbare Sensoren. Sensor-Meldungen senden Benachrichtigungen auch bei unscharfem Alarm.",
        "noRules": "Keine Meldungsregeln für Binärsensoren aus Home Assistant konfiguriert. Füge eine Regel hinzu, um Benachrichtigungen ausgewählter Sensoren auch bei unscharfem Alarm zu erhalten.",
        "noActiveAlerts": "Keine letzten Sensor-Meldungen.",
        "noRecentAlertsTitle": "Keine letzten Sensor-Meldungen.",
        "noRecentAlertsBody": "Wenn eine Sensor-Meldungsregel auslöst, erscheint sie hier mit Regel, Sensor, Schweregrad, Ziel und Zeit."
      },
      "status": {
        "active": "aktiv",
        "critical": "kritisch",
        "acknowledged": "bestätigt"
      },
      "validation": {
        "ruleNameRequired": "Regelname ist erforderlich",
        "selectSensor": "Wähle mindestens einen Sensor aus",
        "selectZone": "Wähle mindestens eine Zone aus",
        "selectEventType": "Wähle mindestens einen Ereignistyp aus",
        "selectTarget": "Wähle mindestens ein Benachrichtigungsziel aus",
        "invalidSchedule": "Korrigiere den Zeitbereich des Zeitplans.",
        "invalidCooldown": "Gib eine Sperrzeit von 0 bis 86400 Sekunden ein."
      },
      "description": "Sendet Benachrichtigungen ausgewählter Sensoren auch bei unscharfem Alarm.",
      "saved": "Sensor-Meldung gespeichert.",
      "alertSent": "Testmeldung gesendet.",
      "confirmDelete": "Diese Sensor-Meldungsregel löschen?",
      "sections": {
        "managed": "Verwaltete Sensoren",
        "binary": "Binärsensoren aus Home Assistant"
      },
      "sources": {
        "managed": "Verwaltete Sensoren",
        "managedShort": "Verwaltet",
        "binary": "Binärsensoren aus Home Assistant",
        "binaryShort": "HA-Binär",
        "zone": "Zonen",
        "zoneShort": "Zone"
      },
      "cooldowns": {
        "none": "Keine Sperrzeit"
      },
      "alertOnly": {
        "label": "Nur-Meldungs-Modus",
        "badge": "Nur Meldung",
        "help": "Verschiebt ausgewählte verwaltete Sensoren in eine nicht auslösende Nur-Meldungs-Zone. Sie können Sensor-Meldungen senden, lösen aber über diese Zone nicht den Hauptalarm aus.",
        "zoneName": "Nur-Meldungs-Sensoren",
        "unassignWhenUnchecked": "Ohne Häkchen kann RUBISE die ausgewählten verwalteten Sensoren aus der Nur-Meldungs-Zone entfernen und sie nicht zugewiesen lassen.",
        "confirmTitle": "Sensoren in den Nur-Meldungs-Modus verschieben?",
        "confirmMessage": "Einige ausgewählte Sensoren sind Alarmzonen zugewiesen. Beim Verschieben in den Nur-Meldungs-Modus werden sie aus diesen Zonen entfernt.",
        "confirmMove": "In Nur-Meldungs-Modus verschieben",
        "secondaryHelp": "Verwende das für Sensoren, die du überwachen möchtest, ohne dass sie den Alarm auslösen."
      },
      "settings": {
        "description": "Diese Standardwerte gelten, wenn neue Sensor-Meldungsregeln keine eigenen Ziele, keinen eigenen Schweregrad und keine eigene Sperrzeit festlegen. Zeitpläne verwenden automatisch die Zeit von Home Assistant. Sie wirken sich nicht auf den Hauptalarm aus.",
        "defaultGroupHelp": "Wird verwendet, wenn eine neue Sensor-Meldungsregel kein eigenes Benachrichtigungsziel wählt.",
        "defaultSeverity": "Standard-Schweregrad",
        "defaultSeverityHelp": "Wird von neuen oder nicht näher festgelegten Sensor-Meldungsregeln verwendet. Der Schweregrad bestimmt, wie die vorhandene Benachrichtigungs-Engine die Meldung zustellt.",
        "defaultCooldown": "Standard-Sperrzeit",
        "defaultCooldownHelp": "Wie lange dieselbe Regel und derselbe Sensor warten müssen, bevor erneut benachrichtigt werden kann.",
        "scheduleTimezoneHelp": "Wird für zeitgesteuerte Sensor-Meldungsfenster verwendet, auch für Zeiträume über Nacht wie 22:00 bis 06:00.",
        "fireEventsHelp": "Sendet beim Auslösen einer Sensor-Meldung auch das Ereignis rubise_home_alarm_sensor_alert. Das dient nur für Automatisierungen und Protokollierung in Home Assistant; der Alarm wird dadurch nicht ausgelöst. Mit einer Regel verknüpfte Alarm-Reaktionen laufen unabhängig davon, ob das eingeschaltet ist."
      },
      "sourceDescriptions": {
        "managed": "RUBISE-Sensoren, die vom Alarmsystem verwaltet werden. Am besten für Türen, Bewegungsmelder, Sensoren der RF Bridge und andere konfigurierte Alarmsensoren.",
        "zone": "Überwacht jeden verwalteten Sensor, der den ausgewählten Zonen zugewiesen ist. Sensoren, die der Zone später hinzugefügt werden, sind automatisch eingeschlossen.",
        "binary": "Sicherheits- oder Anwesenheitssensoren aus Home Assistant, etwa Rauch-, Gas-, Leck-, Tür-, Bewegungs-, Vibrations- oder Belegungssensoren."
      },
      "selection": {
        "managedHelp": "Wähle einen oder mehrere verwaltete RUBISE-Sensoren zur Überwachung.",
        "zoneHelp": "Wähle eine oder mehrere Zonen. Die Regel überwacht die Sensoren, die diesen Zonen aktuell zugewiesen sind.",
        "zonesHelp": "Wähle eine oder mehrere Zonen. Die Regel überwacht die Sensoren, die diesen Zonen aktuell zugewiesen sind.",
        "binaryHelp": "Wähle einen oder mehrere Binärsensoren aus Home Assistant zur Überwachung.",
        "missingSaved": "Gespeicherte Sensoren mit Handlungsbedarf",
        "missingSavedHelp": "Dieser gespeicherte Sensor ist im aktuellen Kandidatenkatalog nicht mehr vorhanden. Entferne das Häkchen, um den Verweis zu löschen."
      },
      "scheduleDescriptions": {
        "always": "Diese Regel kann jederzeit benachrichtigen.",
        "scheduled": "Diese Regel benachrichtigt nur in den ausgewählten Zeitfenstern.",
        "disabled": "Die Regel ist gespeichert, benachrichtigt aber erst wieder, wenn sie erneut aktiviert wird."
      },
      "errors": {
        "invalid_source": "Wähle aus, was diese Regel überwachen soll.",
        "notification_target_required": "Wähle ein Benachrichtigungsziel.",
        "unknown_notification_groups": "Eine der ausgewählten Benachrichtigungsgruppen existiert nicht mehr.",
        "unknown_notification_devices": "Eines der ausgewählten Benachrichtigungsgeräte existiert nicht mehr.",
        "invalid_severity": "Wähle einen gültigen Schweregrad.",
        "invalid_sensor_alert_severity": "Wähle einen gültigen Standard-Schweregrad.",
        "invalid_schedule_mode": "Wähle einen gültigen Zeitplanmodus.",
        "invalid_schedule_window": "Korrigiere den Zeitbereich des Zeitplans.",
        "scheduled_windows_required": "Füge ein Zeitfenster hinzu oder wähle „Immer aktiv“.",
        "invalid_schedule_time": "Verwende gültige Uhrzeiten im Format HH:MM.",
        "invalid_schedule_day": "Wähle gültige Tage für den Zeitplan.",
        "invalid_cooldown": "Gib eine Sperrzeit von 0 bis 86400 Sekunden ein.",
        "zones_required": "Wähle mindestens eine Zone aus.",
        "sensors_required": "Wähle mindestens einen Sensor aus.",
        "entities_required": "Wähle mindestens einen Binärsensor aus Home Assistant aus.",
        "only_binary_sensor_supported": "Hier können nur binary_sensor-Entitäten aus Home Assistant verwendet werden.",
        "unknown_managed_sensors": "Einer der ausgewählten verwalteten Sensoren existiert nicht mehr.",
        "rule_not_found": "Diese Sensor-Meldungsregel wurde nicht gefunden.",
        "duplicate_rule_id": "Eine Sensor-Meldungsregel mit dieser ID existiert bereits.",
        "no_enabled_notification_targets": "Derzeit ist kein ausgewähltes Benachrichtigungsziel aktiviert und bereit.",
        "notification_delivery_failed": "Der Test konnte an kein ausgewähltes Benachrichtigungsziel zugestellt werden.",
        "unknown_notification_users": "Eine der ausgewählten Personen existiert nicht mehr."
      },
      "badges": {
        "info": "Info",
        "warning": "Warnung",
        "critical": "Kritisch",
        "emergency": "Notfall"
      },
      "recent": {
        "clear": "Letzte Meldungen leeren",
        "clearConfirmTitle": "Letzte Meldungen leeren?",
        "clearConfirmBody": "Den Feed der letzten Meldungen leeren? Dadurch wird nur der Feed der Sensor-Meldungen geleert. Alarmverlauf und Meldungsregeln werden nicht gelöscht.",
        "clearSuccess": "Letzte Meldungen geleert.",
        "retentionTitle": "Feed der letzten Meldungen",
        "retentionDescription": "Die letzten Meldungen sind ein schlanker Feed der ausgelösten Sensor-Meldungen. Er hilft zu prüfen, welche Regel zuletzt ausgelöst hat.",
        "retentionDays": "Letzte Meldungen aufbewahren für",
        "retentionDaysHelp": "Tage, für die Einträge im Feed der Sensor-Meldungen aufbewahrt werden. Zulässiger Bereich: 1 bis 365.",
        "maxEntries": "Maximale Anzahl letzter Meldungen",
        "maxEntriesHelp": "Maximale Anzahl an Einträgen im Feed der Sensor-Meldungen. Zulässiger Bereich: 10 bis 1000.",
        "notAlarmHistory": "Dieser Feed ist nicht der Alarmverlauf und nicht das Prüfprotokoll.",
        "invalidSettings": "Gib Werte für die Aufbewahrung der letzten Meldungen im zulässigen Bereich ein.",
        "timeToday": "Heute, {{time}}",
        "timeYesterday": "Gestern, {{time}}",
        "timeDate": "{{date}}, {{time}}"
      },
      "lifecycle": {
        "sections": {
          "enabled": "Aktivierte Regeln",
          "user_disabled": "Vom Benutzer deaktiviert",
          "needs_attention": "Braucht Aufmerksamkeit / manuelle Reparatur",
          "temporarily_suspended": "Vorübergehend ausgesetzt"
        },
        "badges": {
          "needsAttention": "Braucht Aufmerksamkeit",
          "suspended": "Ausgesetzt"
        },
        "openDevices": "Geräte öffnen",
        "unknownDevice": "entferntes oder deaktiviertes Ziel",
        "blockedBy": "Blockiert durch Abhängigkeit von einem Benachrichtigungsgerät: {{devices}}",
        "descriptions": {
          "enabled": "Diese Regeln sollen laufen und haben keine blockierende Abhängigkeit von entfernten Geräten.",
          "user_disabled": "Diese Regeln wurden von einem Administrator deaktiviert und werden nie automatisch aktiviert.",
          "needs_attention": "Eine Wiederherstellung ist nicht mehr sicher oder möglich. Prüfe und speichere ein gültiges Ersatzziel, bevor du die Regel aktivierst.",
          "temporarily_suspended": "Diese Regeln sind eingeschaltet, können aber gerade nichts senden. Bei jeder steht, worauf sie wartet."
        },
        "noPhone": "Niemand würde benachrichtigt. Schalte unter Geräte ein Telefon ein, oder bearbeite die Regel und wähle, wer benachrichtigt wird."
      },
      "alertSentCount": "Testmeldung von {{count}} Ziel(en) angenommen.",
      "alertSentCount_one": "Testmeldung von {{count}} Ziel angenommen.",
      "testPartial": "Testmeldung von {{accepted}} Ziel(en) angenommen; bei {{failed}} Ziel(en) fehlgeschlagen.",
      "testOutcomeUnknown": "Die Benachrichtigungsanfrage ist nach dem Absenden in eine Zeitüberschreitung gelaufen und wurde möglicherweise trotzdem zugestellt.",
      "testNotSent": "Test nicht gesendet. Diese Regel kann derzeit keine Meldungen zustellen. Prüfe, ob die Regel und die Sensor-Meldungen aktiviert sind.",
      "testWouldNotFireNow": "Test gesendet. Eine echte Meldung würde jetzt wegen des Zeitplans oder Modusfilters dieser Regel nicht auslösen.",
      "cameraChannels": "Erkennungskanäle für diese Meldung",
      "deviceRules": {
        "help": "Regeln, die von verwalteten Geräten angelegt wurden, etwa von einer ESPHome-Alarmzentrale. Bearbeite sie hier oder am Gerät.",
        "status": "Status",
        "empty": "Noch keine Geräteregeln. Verwaltete Geräte, die eigene Meldungsregeln anlegen, listen sie hier auf."
      },
      "reactions": {
        "runs": "Führt aus: {{reactions}}"
      }
    },
    "devices": {
      "title": "Geräte",
      "mobileDevices": "Mobile Geräte",
      "manualAddedDevices": "Manuell hinzugefügte Geräte",
      "customEventTargets": "Ziele für eigene Ereignisse",
      "alarmInputs": "Alarmeingänge – Binärsensoren",
      "alarmInputsTab": "Alarmeingänge",
      "actionTargets": {
        "title": "Alarmaktionen",
        "description": "Verbinde Lichter, Schalter, Tasten, Skripte, Szenen, Sirenen und andere steuerbare Entitäten, damit Rezepte reagieren können, wenn sich der Alarmzustand ändert.",
        "sections": {
          "connected": "Verbundene Aktionsgeräte",
          "available": "Verfügbare Aktionsgeräte",
          "manual": "Manuelles Aktionsgerät"
        },
        "actions": {
          "addAsActionDevice": "Als Aktionsgerät hinzufügen",
          "useInRecipes": "In Rezepten verwenden",
          "addManualActionDevice": "Manuelles Aktionsgerät hinzufügen"
        }
      },
      "rfBridgeBinarySensors": "Binärsensoren der RF Bridge",
      "manualInput": "Manuelle Eingabe",
      "registeredTargets": "Registrierte Ziele",
      "discoveredOutputEntities": "Erkannte Ausgabe-Entitäten",
      "eventEntities": "Ereignis-Entitäten",
      "managedDevices": "Verwaltete Geräte",
      "notes": {
        "mobileDevices": "Android- und iPhone-Ziele werden aus den mobile_app-Notify-Diensten von Home Assistant erkannt. Beim Öffnen von „Geräte“ oder „Benachrichtigungen“ wird diese Liste aktualisiert. Die Verfügbarkeit dient nur zur Information.",
        "manualNotify": "Füge Notify-Dienste hinzu, die nicht automatisch erkannt werden. Verwende den Dienstnamen wie in HA angezeigt, zum Beispiel notify.mobile_app_phone oder mobile_app_phone.",
        "customEventTargets": "Ziele für eigene Ereignisse lassen sich überall auswählen, wo ein Telefonziel auswählbar ist, aber die Zustellung löst ein Ereignis in Home Assistant aus statt einer Push-Benachrichtigung.",
        "rfBridgeBinarySensors": "Diese Sensoren werden von der RF Bridge verwaltet und automatisch erfasst. Mit „Als Eingang binden“ fügst du eine Entitätszuordnung für Zustandsänderungen in Echtzeit hinzu.",
        "manualInput": "Füge jede HA-Entität als Alarmeingang hinzu – nützlich für nicht automatisch erkannte Entitäten, virtuelle Sensoren oder eigene Integrationen.",
        "registeredTargets": "Diese Ziele stehen in den Alarmaktionen und Zeitplänen zur Verfügung. Füge eigene Ziele für nicht automatisch erkannte Entitäten hinzu.",
        "discoveredOutputs": "Automatisch erkannte Lichter, Schalter und andere steuerbare Entitäten.",
        "eventEntities": "Ereignis-Entitäten lösen bei physischen Aktionen wie Tastendrücken und Türklingeln aus. Ihr Zustand ist immer ein Zeitstempel; jede Zustandsänderung bedeutet, dass ein Ereignis eingetreten ist. Füge sie unten als Sensorquelle hinzu, um Ereignisse in die Alarmverarbeitung zu leiten."
      },
      "empty": {
        "noMobileDevices": "Noch keine Benachrichtigungsgeräte mit mobiler App erkannt.",
        "noManualDevices": "Keine manuellen Benachrichtigungsgeräte hinzugefügt.",
        "noCustomEventTargets": "Keine Benachrichtigungsziele für eigene Ereignisse hinzugefügt.",
        "noBinarySensors": "Keine kompatiblen Binärsensoren gefunden.",
        "noRegisteredTargets": "Noch keine registrierten Ziele. Registriere unten Entitäten oder füge eigene hinzu.",
        "noOutputEntities": "Keine Ausgabe-Entitäten gefunden.",
        "noEventEntities": "Keine Ereignis-Entitäten über die Erkennung gefunden.",
        "noConnectedEventSources": "Noch keine Ereignisquellen verbunden. Füge unten aus der Liste eine hinzu."
      },
      "actions": {
        "bindAsInput": "Als Eingang binden",
        "scanning": "Suche läuft …",
        "refreshMobileDevices": "Benachrichtigungsziele erkennen",
        "manualNotifyDevice": "Manuelles Benachrichtigungsgerät",
        "customEventTarget": "Ziel für eigenes Ereignis",
        "addAlarmInput": "Alarmeingang hinzufügen",
        "customTarget": "Eigenes Ziel",
        "customEvent": "Eigenes Ereignis",
        "registerAsTarget": "Als Ziel registrieren",
        "addAsSensorSource": "Als Sensorquelle hinzufügen",
        "addCustomEventEntity": "Eigene Ereignis-Entität hinzufügen"
      },
      "labels": {
        "customEvent": "Eigenes Ereignis",
        "registered": "Registriert",
        "sensorSourceActive": "Sensorquelle aktiv"
      },
      "intro": {
        "title": "Geräte verbinden",
        "body": "Verbinde Entitäten aus Home Assistant mit RUBISE Home Alarm. „Geräte“ hilft dir, Entitäten zu erkennen und hinzuzufügen; die dauerhafte Verwaltung erfolgt unter Sensoren, Rezepte und Benachrichtigungen."
      },
      "tabs": {
        "alarmSensors": "Alarmsensoren",
        "alarmActions": "Alarmaktionen",
        "eventSources": "Ereignisquellen",
        "notificationDevices": "Benachrichtigungsgeräte",
        "lifecycle": "Lebenszyklus"
      },
      "alarmSensors": {
        "title": "Alarmsensoren",
        "description": "Verbinde Binärsensoren aus Home Assistant, etwa Tür-, Fenster-, Bewegungs-, Rauch- und Leckagesensoren, damit sie den Alarm auslösen können.",
        "recommendedDescription": "Empfohlene externe Binärsensoren aus Home Assistant sind meist die besten Kandidaten, um sie als Alarmsensoren hinzuzufügen.",
        "rubiseEntitiesDescription": "Diese Binärsensoren legt RUBISE Home Alarm zur Sichtbarkeit in Home Assistant an. Sie sind meist schon über ihr Quellsystem verbunden und müssen nicht noch einmal als Alarmsensoren hinzugefügt werden.",
        "sourceManagedDescription": "Diese Entitäten stammen aus MQTT-Quellen oder Quellen der RF Bridge, die RUBISE Home Alarm bereits über die Tabs Sensoren, MQTT-Manager oder RF Bridge verwalten kann. Sie sind hier standardmäßig ausgeblendet, um doppelte Zuordnungen zu vermeiden.",
        "otherDescription": "Andere Binärsensoren sind vielleicht trotzdem nutzbar, aber ihre Geräteklasse gehört nicht zu den üblichen Alarmsensortypen. Prüfe den Entitätszustand, bevor du sie hinzufügst.",
        "manualDescription": "Füge jeden binary_sensor aus Home Assistant als Alarmeingang hinzu, falls er nicht automatisch erkannt wurde. Verwende die Entitäts-ID genau so, wie sie in Home Assistant angezeigt wird.",
        "sections": {
          "connected": "Verbundene Alarmsensoren",
          "recommended": "Empfohlene Sensoren aus Home Assistant",
          "rubiseEntities": "Entitäten von RUBISE Home Alarm",
          "sourceManaged": "Binärsensoren, die über die Quelle verwaltet werden",
          "mqttBinary": "MQTT-Binärsensoren",
          "rfBridgeBinary": "Binärsensoren der RF Bridge",
          "other": "Andere Binärsensoren",
          "manual": "Manueller Alarmsensor"
        },
        "empty": {
          "noConnected": "Noch keine verbundenen Alarmsensoren aus Home Assistant.",
          "noRecommended": "Keine empfohlenen externen Binärsensoren gefunden.",
          "noOther": "Keine anderen Binärsensoren gefunden."
        },
        "actions": {
          "addAsAlarmSensor": "Als Alarmsensor hinzufügen",
          "manageInSensors": "Unter „Sensoren“ verwalten",
          "viewInSensors": "Unter „Sensoren“ ansehen",
          "alreadyRepresented": "Bereits vorhanden",
          "addManualAlarmSensor": "Manuellen Alarmsensor hinzufügen",
          "manageInMqttManager": "Im MQTT-Manager verwalten",
          "manageInRfBridge": "In der RF Bridge verwalten"
        },
        "typesHelp": "Was bedeuten diese Typen?"
      },
      "eventSources": {
        "title": "Ereignisquellen",
        "description": "Verbinde Ereignis-Entitäten aus Home Assistant, etwa Tasten, Türklingeln, Fernbedienungen oder einmalige Aktionen, damit ihre Ereignisse in Alarmsensor-Aktivität umgewandelt werden können.",
        "help": "Ereignisquellen verhalten sich nicht wie normale Offen/Geschlossen-Sensoren. Sie lösen aus, wenn ein Ereignis eintritt, und warten dann wieder auf das nächste Ereignis.",
        "sections": {
          "connected": "Verbundene Ereignisquellen",
          "available": "Verfügbare Ereignisquellen",
          "manual": "Manuelle Ereignisquelle"
        },
        "actions": {
          "addEventSource": "Ereignisquelle hinzufügen",
          "manageNormalization": "Normalisierung verwalten",
          "addManualEventSource": "Manuelle Ereignisquelle hinzufügen"
        },
        "lastLabel": "zuletzt",
        "typesLabel": "Typen"
      },
      "notificationDevices": {
        "title": "Benachrichtigungsgeräte",
        "description": "Verwalte Ziele für die Companion-App, HTML5-Browser-Push, Notify-Entitäten, ältere Dienste und Ereignisausgaben.",
        "help": "Erkenne Benachrichtigungsziele aus Home Assistant, prüfe und aktiviere sie dann in RUBISE. Manuelle Dienste und Ereignisausgaben bleiben für Integrationen verfügbar, die nicht erkannt werden können.",
        "sections": {
          "mobile": "Erkannte Benachrichtigungsziele",
          "manual": "Manuelle Benachrichtigungsdienste",
          "customEvents": "Benachrichtigungsziele für eigene Ereignisse"
        },
        "actions": {
          "configureInNotifications": "Unter „Benachrichtigungen“ konfigurieren",
          "addManualNotifyService": "Manuellen Notify-Dienst hinzufügen",
          "addCustomEventTarget": "Ziel für eigenes Ereignis hinzufügen",
          "removeFromRubise": "Aus RUBISE entfernen",
          "restore": "Wiederherstellen",
          "deletePermanently": "Endgültig löschen",
          "completeSetup": "Einrichtung abschließen",
          "manage": "Verwalten",
          "editEventTarget": "Ereignis bearbeiten"
        },
        "lifecycle": {
          "removedTitle": "Entfernte Geräte",
          "removedDescription": "Ausgeschlossene Ziele bleiben gespeichert, damit die Erkennung sie nicht erneut hinzufügt. Sie sind deaktiviert und von jeder RUBISE-Route getrennt.",
          "empty": "Keine entfernten Benachrichtigungsgeräte.",
          "removedAt": "Entfernt: {{time}}",
          "stableId": "Stabile ID: {{id}}",
          "notAvailable": "Nicht verfügbar",
          "feedback": {
            "removed": "Gerät aus RUBISE entfernt und {{count}} aktive Verweise getrennt. Sichere Routen wurden für die Wiederherstellung gespeichert.",
            "removed_one": "Gerät aus RUBISE entfernt und {{count}} aktiver Verweis getrennt. Sichere Routen wurden für die Wiederherstellung gespeichert.",
            "restored": "Gerät deaktiviert wiederhergestellt. {{restored}} sichere Routen wurden wiederhergestellt; {{conflicts}} Konflikte und {{manual}} manuelle Abhängigkeiten müssen noch geprüft werden.",
            "purged": "Die Gerätekonfiguration wurde endgültig gelöscht. Der Zustellverlauf bleibt verfügbar. Ausgesetzte Regeln, die davon abhingen, erfordern jetzt eine manuelle Reparatur.",
            "restoredStillOff": "Das Gerät ist wiederhergestellt, aber noch aus und empfängt daher nichts. Schalte es ein, wenn du bereit bist.",
            "turnOn": "Einschalten"
          },
          "dialog": {
            "title": "Benachrichtigungsgerät aus RUBISE entfernen?",
            "detach": "Das Ziel wird deaktiviert und von allen RUBISE-Benachrichtigungsrouten getrennt.",
            "discovery": "Die Erkennung merkt sich den Ausschluss und fügt dieses Ziel nicht erneut hinzu und aktiviert es nicht.",
            "homeAssistant": "Die zugrunde liegende Entität, das Gerät, der Dienst oder die HTML5-Browser-Registrierung in Home Assistant wird nicht gelöscht.",
            "restore": "Du kannst es später wiederherstellen, es kehrt aber deaktiviert und ohne Routen zurück."
          },
          "purgeDialog": {
            "title": "Dieses entfernte Gerät endgültig löschen?",
            "warning": "Dadurch werden die RUBISE-Gerätekonfiguration, gespeicherte Einstellungen und gerätespezifische Überschreibungen der Nachrichtenvorlagen endgültig gelöscht. Sie lassen sich nicht wiederherstellen.",
            "history": "Der vorhandene Zustellverlauf der Benachrichtigungen bleibt erhalten.",
            "homeAssistant": "Die zugrunde liegende Entität, das Gerät, der Dienst oder die HTML5-Browser-Registrierung in Home Assistant wird nicht gelöscht.",
            "suppression": "Bei Zielen, die aus Home Assistant erkannt wurden, behält RUBISE nur eine verborgene Unterdrückungsmarkierung, damit die Erkennung das Gerät nicht neu anlegen kann."
          },
          "restoreDialog": {
            "title": "Dieses Benachrichtigungsgerät in RUBISE wiederherstellen?",
            "manual": "Vertrauenswürdige Berechtigungen ohne PIN, Berechtigungen für Schnell-Scharfschalten und widerrufene Laufzeitaktionen werden nie automatisch wiederhergestellt.",
            "disabled": "Das Gerät kehrt deaktiviert zurück. Routen können wiederhergestellt werden, aber die Zustellung wird erst fortgesetzt, wenn ein Administrator das Gerät aktiviert."
          },
          "preview": {
            "manual": "Manuelle Neugenehmigung oder dauerhaft widerrufener Zustand",
            "routeCount": "{{count}} sichere Routenzuordnungen können automatisch getrennt oder wiederhergestellt werden.",
            "routeCount_one": "{{count}} sichere Routenzuordnung kann automatisch getrennt oder wiederhergestellt werden.",
            "sensorAlerts": "{{count}} Sensor-Meldungsregeln werden je nach nutzbaren aktivierten Zielen möglicherweise ausgesetzt oder fortgesetzt.",
            "sensorAlerts_one": "{{count}} Sensor-Meldungsregel wird je nach nutzbaren aktivierten Zielen möglicherweise ausgesetzt oder fortgesetzt.",
            "conflicts": "{{count}} Routen können nicht automatisch wiederhergestellt werden, weil ihr Eigentümer bearbeitet oder gelöscht wurde.",
            "conflicts_one": "{{count}} Route kann nicht automatisch wiederhergestellt werden, weil ihr Eigentümer bearbeitet oder gelöscht wurde.",
            "automatic": "Abhängigkeitssichere Routenänderungen"
          }
        },
        "html5": {
          "status": {
            "available": "Verfügbar",
            "entityMissing": "Entität fehlt",
            "disabled": "Deaktiviert",
            "unknown": "Status unbekannt",
            "subscriptionExpired": "Abonnement abgelaufen",
            "registrationRemoved": "Registrierung entfernt",
            "replacementAvailable": "Ersatz verfügbar",
            "temporarilyUnavailable": "Vorübergehend nicht verfügbar",
            "pendingReload": "Neuladen läuft"
          },
          "actions": {
            "sendTest": "Test senden",
            "recheck": "Erneut prüfen",
            "addTarget": "Ziel hinzufügen",
            "useReplacement": "Ersatz verwenden",
            "reload": "Integration neu laden",
            "registrationReady": "Ich habe diesen Browser registriert",
            "repair": "Reparieren"
          },
          "repair": {
            "stepsTitle": "Schritte",
            "manualPath": "Manueller Pfad: {{path}}.",
            "chooseReplacement": "Ersatz auswählen",
            "endpoint": "Neu erkannter HTML5-Endpunkt",
            "stepRegister": "Erlaube Benachrichtigungen und registriere den HTML5-Browser-Push erneut.",
            "stepOpen": "Öffne Home Assistant in dem Browser, der die Benachrichtigungen erhalten soll.",
            "stepRecheck": "Kehre hierher zurück und wähle „Erneut prüfen“. Erscheint ein neuer Endpunkt, ersetze unten den gespeicherten Endpunkt.",
            "preserveReferences": "Der Ersatz ändert nur den Endpunkt in Home Assistant. Die stabile RUBISE-Ziel-ID und alle vorhandenen Verweise bleiben erhalten.",
            "title": "Browser-Push-Ziel reparieren"
          },
          "candidates": {
            "available": "Zum Hinzufügen verfügbar",
            "title": "Neue Browser-Registrierungen",
            "description": "Diese HTML5-Endpunkte sind in Home Assistant sichtbar, aber nicht in RUBISE konfiguriert. Prüfe den Browsernamen, bevor du einen hinzufügst; RUBISE errät die Zugehörigkeit nie anhand des Namens."
          },
          "lastFailure": "Letzter Sendefehler: {{time}}",
          "feedback": {
            "rechecked": "Betriebsstatus erneut geprüft.",
            "reloaded": "HTML5 Push Notifications neu geladen und den Betriebsstatus erneut geprüft.",
            "reloadUnavailable": "Das automatische Neuladen war nicht verfügbar. Öffne {{path}}, lade es neu und prüfe dann erneut.",
            "testAccepted": "Home Assistant hat die Testanfrage angenommen. Das beweist nicht, dass der Browser sie angezeigt hat.",
            "testConfirmed": "Der Browser hat den Empfang der Testbenachrichtigung bestätigt.",
            "testUnconfirmed": "Der Push-Anbieter von Home Assistant hat den Test angenommen, aber RUBISE hat innerhalb von 3 Sekunden keine Bestätigung vom Browser erhalten. Prüfe die Benachrichtigungsberechtigungen von Browser und Betriebssystem, die Website-Daten und den Service Worker sowie HTTPS und WebSocket-Verarbeitung im Reverse-Proxy.",
            "registrationReady": "Browser-Registrierung vermerkt. Lade HTML5 Push Notifications neu und prüfe dann erneut auf den neuen Endpunkt.",
            "replaced": "Ersatz gespeichert. Vorhandene Gruppen, Regeln und Vorlagen verweisen weiterhin auf dasselbe RUBISE-Ziel."
          },
          "reason": {
            "available": "Home Assistant stellt dieses Browser-Push-Ziel derzeit bereit.",
            "entityMissing": "Die gespeicherte Benachrichtigungsentität aus Home Assistant ist derzeit nicht geladen.",
            "registrationRemoved": "Die frühere Browser-Registrierung ist in Home Assistant nicht mehr vorhanden.",
            "disabled": "Diese Benachrichtigungsentität ist in der Entitätsregistrierung von Home Assistant deaktiviert.",
            "unknown": "RUBISE konnte den aktuellen Betriebszustand dieses Ziels nicht ermitteln.",
            "pendingReload": "RUBISE hat Home Assistant gebeten, HTML5 Push Notifications neu zu laden, und wartet auf den Abgleich.",
            "temporarilyUnavailable": "Das gespeicherte Ziel ist vorübergehend nicht verfügbar. Seine Konfiguration und Verweise bleiben erhalten.",
            "replacementAvailable": "Eine neue, nicht konfigurierte Browser-Registrierung ist verfügbar. Prüfe sie, bevor du den gespeicherten Endpunkt ersetzt.",
            "subscriptionExpired": "Das Browser-Abonnement hat einen Sendeversuch als abgelaufen abgelehnt. Registriere den Browser-Push erneut und ersetze dann dieses Ziel durch den neuen Endpunkt."
          },
          "manualPath": "Einstellungen > Geräte & Dienste > HTML5 Push Notifications"
        },
        "companionSecurity": {
          "profiles": {
            "personal": "Persönlich",
            "notification_only": "Nur Benachrichtigungen",
            "shared_alarm_interface": "Alarmzentrale"
          },
          "configured": "konfiguriert",
          "notConfigured": "nicht konfiguriert",
          "summary": "{{profile}} · gesicherte Aktionen: {{status}}",
          "configure": "Im Zugangsdaten-Manager konfigurieren"
        },
        "setup": {
          "assignedUser": "Zugewiesener RUBISE-Benutzer",
          "usageProfile": "Nutzungsprofil des Geräts",
          "pinFallback": "RUBISE-PIN als Ersatz erlauben",
          "testSeverity": "Schweregrad des Tests",
          "sendTest": "Test senden",
          "browserPush": "Browser-Push",
          "unassigned": "Nicht zugewiesen",
          "total": "Ziele insgesamt",
          "delivery": "RUBISE-Meldungen auf diesem Gerät empfangen",
          "companionDevices": "Companion-App-Geräte",
          "testTitle": "Benachrichtigungsziel testen",
          "otherServices": "Andere Benachrichtigungsdienste",
          "companionSecurity": "Sicherheit der persönlichen Companion-App",
          "secureApproval": "Gesicherte Gerätegenehmigung erlauben",
          "title": "Benachrichtigungsziel konfigurieren",
          "noBrowserPush": "Es sind keine Browser-Push-Ziele konfiguriert.",
          "deliveryHelp": "Wenn aktiviert, sendet RUBISE Alarm- und Systemnachrichten an dieses Gerät. Beim Ausschalten werden die Meldungen pausiert, ohne die Einrichtung zu löschen.",
          "securityHelp": "Die Genehmigung geschützter Aktionen ist sicherheitsrelevant und wird sofort über den Zugangsdaten-Manager gespeichert, mit Prüfungen für Administrator und Konfigurationssperre.",
          "effectiveMode": "Wirksamer Modus",
          "addTarget": "Ziel hinzufügen",
          "transport": "Transport",
          "useDeviceDefault": "Gerätestandard verwenden",
          "readiness": "Einrichtungsbereitschaft",
          "overrideApplied": "Lautstärke-Überschreibung angewendet",
          "receipt": "Empfangsstatus",
          "testConfirmed": "Das Ziel hat den Empfang der Testbenachrichtigung bestätigt.",
          "testAccepted": "Home Assistant hat den Test angenommen. Prüfe am Ziel, ob er angezeigt wurde.",
          "testKind": "Testart",
          "testActionable": "Aktionstasten",
          "testPlain": "Einfache Benachrichtigung",
          "testPlainHelp": "Testet die einfache Zustellung ohne Aktionstasten.",
          "testActionableHelp": "Sendet eine harmlose Taste „RUBISE öffnen“. Sie schaltet nichts scharf oder unscharf und bestätigt oder schließt nichts ab.",
          "testUnconfirmed": "Home Assistant hat die Sendeanfrage abgeschlossen, aber RUBISE hat keine Bestätigung vom Gerät erhalten. Prüfe die Benachrichtigungsregistrierung der Companion-App, die Berechtigungen und die Push-Diagnose.",
          "essentials": "Grundlagen",
          "appRegistration": "App-Registrierung",
          "appRegistrationHelp": "Wähle die ausstehende RUBISE-App-Registrierung, die auf dem Telefon angezeigt wird, das du gerade einrichtest.",
          "selectAppRegistration": "App-Registrierung wählen",
          "appRegistrationRequired": "Wähle die ausstehende RUBISE-App-Registrierung für dieses Benachrichtigungsziel.",
          "saveAndVerify": "Speichern und verifizieren",
          "appTitle": "RUBISE App einrichten",
          "savingAndVerifying": "Wird gespeichert und verifiziert …",
          "advancedSecurity": "Richtlinie für geschützte Aktionen",
          "readinessNotChecked": "Speichere und verifiziere, um dieses Gerät zu prüfen.",
          "saveFailed": "Die Einrichtung der Companion-App konnte nicht gespeichert werden.",
          "verifiedReady": "Die Einrichtung wurde gespeichert und dieses Gerät ist bereit.",
          "advanced": "Erweiterte Benachrichtigungs- und Sicherheitseinstellungen",
          "verifiedAttention": "Die Einrichtung wurde gespeichert, aber eine oder mehrere Bereitschaftsprüfungen brauchen Aufmerksamkeit.",
          "userRequired": "Wähle einen zugewiesenen RUBISE-Benutzer für die Profile „Persönlich“ oder „Gemeinsam genutzte Alarmoberfläche“.",
          "deliveryReadinessHelp": "Die Verifizierung prüft die Zustellung und die Anforderungen des ausgewählten Nutzungsprofils.",
          "readinessHelp": "Jede Prüfung muss bestanden sein, bevor dieses persönliche Gerät geschützte Alarmaktionen sicher genehmigen kann.",
          "savedVerificationFailed": "Die Einrichtung wurde gespeichert, aber die Bereitschaft konnte nicht geprüft werden. Prüfe die Verbindung und starte die Verifizierung erneut.",
          "partialSave": "Die Companion-Sicherheit wurde gespeichert, die Benachrichtigungseinstellungen jedoch nicht. Der gespeicherte Sicherheitszustand wurde aktualisiert; prüfe den Fehler und speichere erneut.",
          "reviewStep": "Überprüfung",
          "previous": "Zurück",
          "next": "Weiter",
          "identityStep": "Identität",
          "alertsStep": "Meldungen & Sicherheit",
          "progressLabel": "Fortschritt der Geräteeinrichtung",
          "staleConflict": "Diese Einrichtung wurde während deiner Bearbeitung anderswo geändert. Dein Entwurf bleibt erhalten. Prüfe diese Felder, bevor du erneut speicherst: {{fields}}"
        },
        "status": {
          "ready": "Bereit",
          "setupRequired": "Einrichtung erforderlich",
          "needsAttention": "Braucht Aufmerksamkeit"
        },
        "summary": {
          "user": "Benutzer: {{user}}",
          "profile": "Profil: {{profile}}",
          "delivery": "Zustellung: {{status}}",
          "secureActions": "Gesicherte Aktionen: {{status}}"
        },
        "appLabel": "RUBISE App",
        "registrations": {
          "title": "App-Registrierungen",
          "description": "Verwalte die Installationen der RUBISE App, die sich mit dieser Instanz von Home Assistant verbunden haben. Die Registrierungsberechtigung ist von der Zustellung an Benachrichtigungsziele getrennt.",
          "status": {
            "pending": "Wartet auf Einrichtung",
            "active": "Aktiv",
            "signed_out": "Abgemeldet",
            "disabled": "Deaktiviert",
            "revoked": "Widerrufen"
          },
          "select": "{{name}} auswählen",
          "reportedName": "Gemeldeter Gerätename: {{name}}",
          "platformVersion": "{{platform}} · App {{version}}",
          "lastSeen": "Zuletzt gesehen: {{time}}",
          "stableId": "Registrierungs-ID: {{id}}",
          "assignedUser": "Zugewiesener Benutzer: {{user}}",
          "linkedTarget": "Benachrichtigungsziel: {{target}}",
          "notLinked": "Nicht verknüpft",
          "revokedAt": "Widerrufen: {{time}}",
          "manageTarget": "Ziel verwalten",
          "rename": "Umbenennen",
          "enable": "Wieder aktivieren",
          "disable": "Deaktivieren",
          "revoke": "Widerrufen",
          "selected": "{{count}} ausstehende Registrierungen ausgewählt",
          "selected_one": "{{count}} ausstehende Registrierung ausgewählt",
          "revokeSelected": "Ausgewählte widerrufen",
          "empty": "Noch keine RUBISE-App-Registrierungen verbunden.",
          "revokedTitle": "Erweitert · Registrierungsverlauf",
          "revokedDescription": "Widerrufene Einträge werden aus der Hauptgeräteliste ausgeblendet und nach der konfigurierten Aufbewahrungsdauer automatisch endgültig gelöscht.",
          "noRevoked": "Es wurden keine Registrierungen widerrufen.",
          "feedback": {
            "set_alias": "Registrierungsname gespeichert.",
            "disable": "{{count}} Registrierungen deaktiviert.",
            "disable_one": "{{count}} Registrierung deaktiviert.",
            "enable": "{{count}} Registrierungen wieder aktiviert.",
            "enable_one": "{{count}} Registrierung wieder aktiviert.",
            "revoke": "{{count}} Registrierungen widerrufen und von RUBISE getrennt.",
            "revoke_one": "{{count}} Registrierung widerrufen und von RUBISE getrennt.",
            "reject_takeover": "Anfrage zum Kontowechsel abgelehnt.",
            "approve_takeover": "Kontowechsel genehmigt. Das Gerät muss die Einrichtung erneut abschließen.",
            "deny_role_request": "Rollenanfrage abgelehnt. Die bestehende genehmigte Rolle bleibt unverändert.",
            "approve_targetless_panel": "Alarmzentrale genehmigt. Die Zustellung von Benachrichtigungen bleibt unverknüpft.",
            "sos_button_on": "SOS-Taste für dieses Telefon eingeschaltet.",
            "sos_button_off": "SOS-Taste für dieses Telefon ausgeschaltet."
          },
          "manageFailed": "Die Änderung der App-Registrierung konnte nicht gespeichert werden.",
          "noTarget": "RUBISE konnte für diese App-Registrierung noch kein Einrichtungsziel anlegen. Lass die App verbunden und versuche „Einrichtung abschließen“ erneut.",
          "renameTitle": "App-Registrierung umbenennen",
          "selectTargetTitle": "Benachrichtigungsziel wählen",
          "revokeTitle": "{{count}} App-Registrierungen widerrufen?",
          "revokeTitle_one": "{{count}} App-Registrierung widerrufen?",
          "alias": "Alias des Administrators",
          "aliasHelp": "Dieser Name wird nur in RUBISE gespeichert und nicht überschrieben, wenn sich die App erneut verbindet. Leer lassen, um den gemeldeten Gerätenamen zu verwenden.",
          "selectTargetHelp": "Wähle das Benachrichtigungsziel in Home Assistant für {{name}}.",
          "notificationTarget": "Benachrichtigungsziel",
          "revokeWarning": "Der Widerruf ist endgültig. RUBISE-Zugriff, registrierte Schlüssel, Zuweisungen und ausstehende gesicherte Genehmigungen der ausgewählten Registrierungen werden entfernt.",
          "haRegistrationRemains": "RUBISE entfernt außerdem das Gerät dieses Telefons und seine Sensoren aus Home Assistant. Companion-Geräte von Home Assistant sind nicht betroffen.",
          "confirmRevoke": "Registrierung widerrufen",
          "ready": "Bereit",
          "setupRequired": "Einrichtung erforderlich",
          "offline": "Offline",
          "needsAttention": "Braucht Aufmerksamkeit",
          "advancedDiagnostics": "Erweiterte Diagnose",
          "saveRetention": "Aufbewahrungseinstellungen speichern",
          "haCleanup": "App-Geräte in Home Assistant aufräumen",
          "haCleanupHelp": "Entfernt die Geräte und Sensoren, die alte oder ersetzte Anmeldungen der RUBISE App in Home Assistant hinterlassen haben. Companion-Geräte von Home Assistant werden nie angetastet.",
          "haCleanupConfirm": "{count} veraltete Geräte der RUBISE App aus Home Assistant entfernen? {names}",
          "haCleanupNone": "Keine veralteten Geräte der RUBISE App in Home Assistant.",
          "haCleanupDone": "{count} veraltete Geräte der RUBISE App aus Home Assistant entfernt.",
          "signedOut": "Abgemeldet",
          "revocationReason": "Grund: {{reason}}",
          "rejectTakeover": "Anfrage ablehnen",
          "historyPage": "Seite {{page}} von {{pages}}",
          "notificationReady": "RUBISE-Meldungen bereit",
          "registrationHistory": "Registrierungsverlauf",
          "notificationPaused": "RUBISE-Meldungen pausiert",
          "approveTakeover": "Kontowechsel genehmigen",
          "rejectTakeoverTitle": "Diesen Kontowechsel ablehnen?",
          "lastTrustedActivity": "Letzte vertrauenswürdige Aktivität: {{time}}",
          "approveTakeoverTitle": "Diesen Kontowechsel genehmigen?",
          "revokedRetention": "Aufbewahrung widerrufener Einträge (Tage)",
          "inactiveExpiry": "Ablauf inaktiver Registrierungen (Tage)",
          "rejectTakeoverWarning": "Das anfragende Konto erhält keine Berechtigung. Die aktuelle Registrierung und Zuweisung bleiben unverändert.",
          "retentionConfirm": "{{count}} Registrierung(en) haben {{days}} Tage Inaktivität bereits überschritten und werden sofort widerrufen. Diesen kürzeren Ablauf anwenden?",
          "retentionConfirm_one": "{{count}} Registrierung hat {{days}} Tage Inaktivität bereits überschritten und wird sofort widerrufen. Diesen kürzeren Ablauf anwenden?",
          "retentionHelp": "Ausstehende, aktive und abgemeldete Geräte werden nach 1–365 inaktiven Tagen widerrufen. Deaktivierte Geräte sind ausgenommen. Widerrufene Details werden 7–365 Tage aufbewahrt.",
          "approveTakeoverWarning": "Die bisherige Zuweisung und jeder Betriebsschlüssel des Geräts werden entfernt. Das neue Konto von Home Assistant muss die Einrichtung abschließen, bevor es irgendeine RUBISE-Berechtigung erhält.",
          "orphanedTransport": "Der ersetzte Mobile-App-Transport von Home Assistant konnte nicht automatisch gelöscht werden. Er hat keine RUBISE-Berechtigung; entferne den alten Geräteeintrag in Home Assistant bei Gelegenheit.",
          "takeoverPending": "Dieses Gerät hat am {{time}} bestätigt, dass sich ein anderer Benutzer von Home Assistant erneut verbunden hat. Es wurde keine Berechtigung übertragen. Prüfe das Konto und widerrufe diese Registrierung, wenn die Änderung nicht erwartet war.",
          "denyRoleRequest": "Rollenanfrage ablehnen",
          "effectiveRole": "Genehmigte Rolle: {{role}}",
          "approveWithoutNotifications": "Ohne Benachrichtigungen genehmigen",
          "roleRequestPending": "Angeforderte Rolle: {{role}}. Alarmsteuerungen sind pausiert, bis diese Anfrage in der Geräteeinrichtung geklärt ist.",
          "denyRoleConfirm": "Anfrage für {{role}} ablehnen? Die aktuell genehmigte Rolle und die Geräteregistrierung bleiben erhalten.",
          "disabled": "Deaktiviert",
          "manageRegistration": "Registrierung verwalten",
          "sosButton": {
            "title": "SOS-Taste",
            "confirm": "Dieses Telefon zeigt eine SOS-Taste an. Langes Drücken löst einen Notfall aus. Es ist keine PIN nötig.",
            "limit": "In dieser Version nur für persönliche Telefone.",
            "hiddenUntilOn": "Solange SOS nicht eingeschaltet ist, bleibt die Taste verborgen."
          },
          "notifyNameConflict": "Diese RUBISE-Registrierung und eine andere App auf demselben Telefon, meist die Companion-App von Home Assistant, teilen sich den Notify-Namen {{service}} in Home Assistant. Automatisierungen, die ihn verwenden, erreichen möglicherweise die falsche App. Widerrufe diese Registrierung, wenn die RUBISE App nicht mehr installiert ist, oder öffne die RUBISE App, damit sie sich unter ihrem eigenen Namen registriert.",
          "replacedTargetOff": "Dieses Telefon hatte die Benachrichtigungen von {{name}} übernommen, das noch immer keine Meldungen erhält.",
          "bringBackReplaced": "{{name}} zurückholen"
        },
        "readinessChecks": {
          "target_active": {
            "label": "Gerät ist aktiv",
            "help": "Stelle dieses Gerät wieder her, falls es aus RUBISE entfernt wurde."
          },
          "target_available": {
            "label": "Home Assistant kann die App erreichen",
            "help": "Öffne die App und prüfe ihre Benachrichtigungsregistrierung bei Home Assistant und die Berechtigungen."
          },
          "user_assigned": {
            "label": "Ein RUBISE-Benutzer ist zugewiesen",
            "help": "Wähle die Person, der dieses Gerät gehört oder die es nutzt."
          },
          "personal_profile": {
            "label": "Persönliches Profil ist ausgewählt",
            "help": "Die gesicherte Gerätegenehmigung erfordert das Profil „Persönlich“."
          },
          "target_enabled": {
            "label": "RUBISE-Meldungen sind aktiviert",
            "help": "Schalte „RUBISE-Meldungen auf diesem Gerät empfangen“ ein und speichere dann erneut."
          },
          "secure_action_enabled": {
            "label": "Gesicherte Gerätegenehmigung ist aktiviert",
            "help": "Aktiviere die gesicherte Gerätegenehmigung für geschützte Alarmaktionen."
          },
          "capability_supported": {
            "label": "Authentifizierte Aktionen werden unterstützt",
            "help": "Aktualisiere die RUBISE App oder registriere sie neu, damit Home Assistant die Unterstützung authentifizierter Aktionen meldet."
          },
          "restore_reconciled": {
            "label": "Wiederhergestellter Sicherheitszustand ist abgeglichen",
            "help": "Prüfe und speichere die Gerätezuweisung nach dem Wiederherstellen einer Sicherung."
          },
          "user_access": {
            "label": "Der zugewiesene Benutzer hat derzeit Zugriff",
            "help": "Prüfe den Zugriffszeitplan und die Berechtigungen des Benutzers."
          }
        }
      },
      "deviceClasses": {
        "door": {
          "label": "Tür / Tor",
          "description": "Meldet, ob eine Tür, ein Tor oder ein ähnlicher Kontaktsensor offen oder geschlossen ist. Löst den Alarm in der Regel aus, wenn er offen wird."
        },
        "window": {
          "label": "Fenster",
          "description": "Meldet, ob ein Fensterkontakt offen oder geschlossen ist. Löst den Alarm in der Regel aus, wenn er offen wird."
        },
        "opening": {
          "label": "Öffnung",
          "description": "Meldet, ob eine Tür, ein Fenster, eine Luke oder eine ähnliche Öffnung offen oder geschlossen ist."
        },
        "motion": {
          "label": "Bewegung",
          "description": "Meldet Bewegung. Löst den Alarm in der Regel aus, wenn Bewegung aktiv wird."
        },
        "occupancy": {
          "label": "Belegung",
          "description": "Meldet Anwesenheit oder Belegung. Löst den Alarm in der Regel aus, wenn Anwesenheit aktiv wird."
        },
        "vibration": {
          "label": "Vibration",
          "description": "Meldet Erschütterung, Manipulation, Aufprall oder Bewegung an einem geschützten Objekt."
        },
        "smoke": {
          "label": "Rauch",
          "description": "Meldet Raucherkennung. Wird meist für Sicherheitsmeldungen und dringende Benachrichtigungen verwendet."
        },
        "moisture": {
          "label": "Feuchtigkeit / Wasserleck",
          "description": "Meldet Wasser- oder Feuchtigkeitserkennung. Wird meist für Sicherheitsmeldungen oder Automatisierungsreaktionen verwendet."
        },
        "gas": {
          "label": "Gas",
          "description": "Meldet die Erkennung gefährlichen Gases. Wird meist für Sicherheitsmeldungen und dringende Benachrichtigungen verwendet."
        },
        "carbonMonoxide": {
          "label": "Kohlenmonoxid",
          "description": "Meldet die Erkennung von Kohlenmonoxid. Wird meist für Sicherheitsmeldungen und dringende Benachrichtigungen verwendet."
        },
        "tamper": {
          "label": "Sabotage",
          "description": "Meldet, dass ein Sensor oder Gerät möglicherweise geöffnet, bewegt oder manipuliert wurde."
        },
        "battery": {
          "label": "Batterie",
          "description": "Meldet eine schwache Batterie. Meist nützlich für Wartungsbenachrichtigungen, nicht als Einbruchsauslöser."
        },
        "unknown": {
          "label": "Unbekannt",
          "description": "Die Entität stellt keine erkannte Geräteklasse bereit. Du kannst sie trotzdem manuell hinzufügen, prüfe aber, welcher Zustand als aktiv gelten soll."
        }
      },
      "actionDomains": {
        "light": {
          "label": "Licht",
          "description": "Kann ein- und ausgeschaltet werden und unterstützt eventuell Helligkeit, Farbe oder Effekte."
        },
        "switch": {
          "label": "Schalter",
          "description": "Einfaches Ein/Aus-Gerät, etwa ein Sirenenrelais, eine Steckdose oder ein Netzschalter."
        },
        "button": {
          "label": "Taste",
          "description": "Einmalige Aktion wie Neustart, Impuls, Test oder Auslösen. Tasten bleiben nicht ein- oder ausgeschaltet."
        },
        "script": {
          "label": "Skript",
          "description": "Führt ein Skript in Home Assistant aus. Nützlich für komplexe Alarmreaktionen."
        },
        "scene": {
          "label": "Szene",
          "description": "Aktiviert eine gespeicherte Szene in Home Assistant."
        },
        "siren": {
          "label": "Sirene",
          "description": "Steuert eine Sirenen-Entität, falls vorhanden. Nützlich für Reaktionen auf einen Alarm."
        },
        "select": {
          "label": "Auswahl",
          "description": "Fortgeschrittene steuerbare Entität mit wählbaren Optionen. Verwende sie nur, wenn du das Verhalten des Geräts verstehst."
        },
        "number": {
          "label": "Zahl",
          "description": "Fortgeschrittene steuerbare Entität mit numerischen Werten. Verwende sie nur, wenn du das Verhalten des Geräts verstehst."
        }
      },
      "badges": {
        "connected": "Verbunden",
        "available": "Verfügbar",
        "unavailable": "Nicht verfügbar",
        "unknown": "Unbekannt",
        "rubiseEntity": "RUBISE-Entität",
        "sourceManaged": "Quelle verwaltet",
        "mqtt": "MQTT",
        "rfBridge": "RF Bridge",
        "integratedRfBridge": "Integrierte RF Bridge",
        "externalRfBridge": "Externe RF Bridge",
        "autoDiscovered": "Auto"
      },
      "sections": {
        "rubiseRfBridgeBinarySensors": "Binärsensoren der RF Bridge"
      },
      "help": {
        "rubiseRfBridgeBinarySensors": "Binärsensoren, die von der integrierten RF Bridge bereitgestellt werden. Sie werden nur angezeigt, wenn deren Bereitstellung aktiviert ist."
      },
      "sourceManaged": {
        "title": "Binärsensoren, die über die Quelle verwaltet werden",
        "description": "Diese Entitäten werden von Quellen von RUBISE Home Alarm wie MQTT oder der RF Bridge erzeugt oder verwaltet. Sie sind hier standardmäßig ausgeblendet, um doppelte Zuordnungen zu vermeiden.",
        "badges": {
          "mqtt": "MQTT",
          "rfBridge": "RF Bridge",
          "externalRfBridge": "Externe RF Bridge",
          "haEntity": "HA-Entität",
          "rubiseInternal": "RUBISE",
          "unknown": "Unbekannt"
        },
        "actions": {
          "manageMqtt": "Im MQTT-Manager verwalten",
          "manageRfBridge": "In der RF Bridge verwalten",
          "manageSensors": "Unter „Sensoren“ verwalten",
          "internalSource": "Interne Quelle",
          "unknownSource": "Unbekannte Quelle"
        }
      },
      "entityLifecycle": {
        "purgeTitle": "Diese entfernte Entität endgültig aus RUBISE löschen?",
        "homeAssistantUnchanged": "Die zugrunde liegende Entität oder das Gerät in Home Assistant wird nicht gelöscht.",
        "purgedFeedback": "Die entfernte Entität wurde endgültig aus dem RUBISE-Speicher gelöscht. Sie kann erneut erkannt werden, wenn sie in Home Assistant noch existiert.",
        "excludeWarning": "Diese Entität aus RUBISE entfernen? Ihre aktiven RUBISE-Verknüpfungen werden getrennt, und sie bleibt zur Wiederherstellung unter „Entfernte Geräte“ verfügbar.",
        "purgeWarning": "Dadurch wird der gespeicherte Ausschluss gelöscht; das lässt sich nicht rückgängig machen. Wenn die Entität in Home Assistant noch existiert, kann die Erkennung sie erneut als neuen Kandidaten anbieten.",
        "excludedFeedback": "Die Entität wurde aus RUBISE entfernt. {{count}} aktive Verknüpfungen wurden getrennt.",
        "excludedFeedback_one": "Die Entität wurde aus RUBISE entfernt. {{count}} aktive Verknüpfung wurde getrennt.",
        "restoredFeedback": "Die Entität wurde in die Erkennung zurückgeführt. Prüfe sie und aktiviere sie erneut, bevor sie Alarmrouten auslösen kann."
      },
      "lifecycle": {
        "sosUse": "SOS-Auslösequellen, die diesen Sensor verwenden: {{count}}. Solange er entfernt ist, können sie kein SOS auslösen; endgültiges Löschen löscht auch sie.",
        "recoveryUnavailable": "Die gespeicherten Einstellungen dieses Elements fehlen, daher kann es nicht wiederhergestellt werden. Wähle „{{purge}}“, dann „{{forget}}“ unter „{{suppressed}}“, und füge es erneut hinzu.",
        "views": {
          "active": "Aktiv",
          "suppressed": "Unterdrückt",
          "needs_attention": "Braucht Aufmerksamkeit",
          "excluded": "Ausgeschlossen"
        },
        "types": {
          "action_target": "Alarmaktion",
          "notification_target": "Benachrichtigungsziel",
          "alarm_sensor": "Alarmsensor",
          "event_source": "Ereignisquelle",
          "credential_reader": "Zugangsdaten-Leser"
        },
        "actions": {
          "enable": "Aktivieren",
          "disable": "Deaktivieren",
          "restore": "Wiederherstellen",
          "purge": "Endgültig löschen",
          "forget": "Vergessen",
          "exclude": "Ausschließen"
        },
        "selectResource": "{{name}} auswählen",
        "selected": "{{count}} ausgewählt",
        "selected_one": "{{count}} ausgewählt",
        "viewsLabel": "Lebenszyklus-Ansichten",
        "title": "Lebenszyklus-Zentrale",
        "previewTitle": "Lebenszyklus-Änderungen prüfen",
        "empty": "Keine Ressourcen passen zu dieser Lebenszyklus-Ansicht.",
        "confirm": {
          "enable": "Die Nutzung im Betrieb wird fortgesetzt. Unveränderte Abhängigkeiten werden nur fortgesetzt, wenn jede erforderliche Ressource aktiv und aktiviert ist.",
          "disable": "Die Nutzung im Betrieb pausiert, gespeicherte Abhängigkeiten bleiben aber verknüpft.",
          "forget": "Der Löschmarker der Unterdrückung wird dauerhaft gelöscht. Die Erkennung kann diese Ressource danach erneut anbieten.",
          "restore": "Die Ressource wird deaktiviert wiederhergestellt. Regeln, die von ihr abhängen, bleiben ausgesetzt, bis du „Aktivieren“ drückst. Unveränderte sichere Beziehungen werden jetzt wiederhergestellt; Sicherheitsberechtigungen erfordern weiterhin eine manuelle Freigabe.",
          "purge": "Konfiguration und Wiederherstellungsdaten werden dauerhaft entfernt. Ein minimaler Löschmarker bleibt bestehen, damit die Erkennung die Ressource nicht neu anlegen kann.",
          "exclude": "Die Ressource wird deaktiviert, von der Live-Nutzung getrennt und aus der Erkennung unterdrückt. Sichere Beziehungen bleiben für eine auf Konflikte geprüfte Wiederherstellung erhalten."
        },
        "previewDescription": "Prüfe die Aktion „{{action}}“ für {{count}} Ressource(n). Der gesamte Stapel gelingt, oder es wird keine Änderung gespeichert.",
        "previewDescription_one": "Prüfe die Aktion „{{action}}“ für {{count}} Ressource. Der gesamte Stapel gelingt, oder es wird keine Änderung gespeichert.",
        "description": "Verwalte allgemeine RUBISE-Ressourcen an einem Ort. Ressourcen des ESPHome-Managers und der RF Bridge bleiben in ihren eigenen Bereichen.",
        "providers": {
          "manual": "Manuell",
          "home_assistant": "Home Assistant",
          "companion_app": "Companion-App",
          "mobile_app": "Mobile App",
          "ha_entity": "Entität aus Home Assistant",
          "mqtt": "MQTT",
          "home_assistant_tag": "Tag aus Home Assistant",
          "esphome": "ESPHome",
          "rf_bridge": "RF Bridge",
          "camera": "Kamera"
        },
        "availability": {
          "unknown": "Status unbekannt",
          "runtime": "Laufzeit",
          "available": "Verfügbar",
          "unavailable": "Nicht verfügbar"
        }
      },
      "dialogs": {
        "activeStates": "Aktive Zustände (durch Kommas getrennt)",
        "activeStatesHelp": "Standard: on",
        "addAlarmInput": "Alarmeingang hinzufügen",
        "addCustomEvent": "Eigenes Ereignis hinzufügen",
        "addCustomTarget": "Eigenes Ziel hinzufügen",
        "addEvent": "Ereignis hinzufügen",
        "addSensorSource": "Als Sensorquelle hinzufügen",
        "addTarget": "Ziel hinzufügen",
        "bind": "Binden",
        "bindHeading": "Binden — {{name}}",
        "createNewSensor": "Neuen Sensor erstellen",
        "customEventIntro": "Eigene Ereignisse erscheinen im Aktions-Baukasten der Rezepte und werden über den Ereignisbus von Home Assistant ausgelöst. Nutze sie, wenn du eigene Automatisierungen auslösen möchtest, statt Geräte direkt zu steuern.",
        "customEventNameHelp": "Lesbare Bezeichnung, die in der Aktionsauswahl der Rezepte angezeigt wird",
        "customEventTypeHelp": "Der Ereignistyp in Home Assistant, der ausgelöst werden soll",
        "customEventTypes": "Eigene Typen (durch Kommas getrennt, optional)",
        "customTargetEntityHelp": "Die vollständige Entitäts-ID des Geräts in Home Assistant",
        "customTargetNameHelp": "Standardmäßig der Anzeigename der Entität oder die Entitäts-ID",
        "displayNameHelp": "Standardmäßig eine lesbare Version des Dienstnamens",
        "displayNameOptional": "Anzeigename (optional)",
        "displayNamePickerHelp": "Wird in den Auswahllisten für Benachrichtigungsziele angezeigt",
        "enableTargetNow": "Jetzt als Benachrichtigungsziel aktivieren",
        "entityFound": "Gefunden: {{name}} — Zustand: {{state}}",
        "entityFoundName": "Gefunden: {{name}}",
        "entityId": "Entitäts-ID",
        "entityIdHelp": "Vollständige Entitäts-ID aus Home Assistant, die als Auslöser für den Alarmeingang dient",
        "entityLabel": "Entität",
        "entityNotFound": "In Home Assistant nicht gefunden — wird trotzdem gespeichert.",
        "eventType": "Ereignistyp",
        "eventTypeHelp": "Der Ereignistyp in Home Assistant, der ausgelöst wird, wenn dieses Ziel eine Benachrichtigung erhält",
        "eventTypesFilter": "Filter für Ereignistypen (optional – wenn keiner ausgewählt ist, lösen alle Ereignisse aus)",
        "label": "Bezeichnung",
        "linkExistingSensor": "Mit vorhandenem Sensor verknüpfen",
        "missingEventType": "Ereignistyp fehlt",
        "notifyEntityHelp": "Wähle eine Notify-Entität aus Home Assistant aus oder gib sie ein. Browser-Push-Ziele verwenden HTML5-Callbacks, sofern verfügbar.",
        "notifyService": "Notify-Dienst",
        "notifyServiceHelp": "Verwende den Namen des Notify-Dienstes aus Home Assistant. Das Präfix notify. ist optional.",
        "outputModes": {
          "notificationMirror": "Jede passende Benachrichtigung spiegeln",
          "routedTarget": "Geroutetes Ziel"
        },
        "payloadPresets": {
          "compact": "Kompakt",
          "custom_fields": "Eigene Felder",
          "custom_payload": "Eigene Nutzdaten",
          "full_safe": "Voll, sicher",
          "standard": "Standard"
        },
        "payloadProfiles": {
          "basicMessage": "Einfache Nachricht",
          "customData": "Eigene Daten",
          "mobileApp": "Kompatibilität mit der Mobile App",
          "titleMessage": "Titel + Nachricht"
        },
        "selectSensor": "Sensor auswählen",
        "sensorIdExtHelp": "Muss bei entitätsgebundenen Sensoren auf _ext enden",
        "sensorIdPatternHelp": "Muss [a-z0-9_]+ entsprechen; ein Ende auf _ext wird empfohlen",
        "staticEventData": "JSON mit statischen Ereignisdaten",
        "staticEventDataHelp": "Optionales Objekt, das mit dem ausgelösten Ereignis in Home Assistant zusammengeführt wird. Beispiel: {\"route\":\"security\"}",
        "targetExists": "Dieses Ziel existiert bereits. Beim Speichern werden sein Name und sein Aktivierungsstatus aktualisiert.",
        "targetSensor": "Zielsensor"
      },
      "errors": {
        "eventTypeFormat": "Der Ereignistyp darf nur Buchstaben, Zahlen und Unterstriche enthalten",
        "alreadyRegistered": "Dieses Ziel ist bereits registriert",
        "bindingFailed": "Sensorzuordnung fehlgeschlagen",
        "entityIdRequired": "Entitäts-ID ist erforderlich",
        "eventTypeRequired": "Ereignistyp ist erforderlich",
        "lifecycleFailed": "Lebenszyklus-Änderung des Benachrichtigungsgeräts fehlgeschlagen",
        "notifyEntityRequired": "Notify-Entität ist erforderlich",
        "notifyServiceRequired": "Notify-Dienst ist erforderlich",
        "selectExistingSensor": "Wähle einen vorhandenen Sensor aus",
        "sensorIdExists": "Die Sensor-ID existiert bereits",
        "sensorIdFormat": "Die Sensor-ID muss [a-z0-9_]+ entsprechen",
        "sensorIdRequired": "Sensor-ID ist erforderlich",
        "sensorNameRequired": "Sensorname ist erforderlich",
        "sensorNotFound": "Sensor nicht gefunden"
      }
    },
    "recipes": {
      "title": "Rezepte",
      "alarmReactions": "Alarm-Reaktionen",
      "inputAdapters": "Eingangsadapter",
      "vacationSchedules": "Urlaubs-Zeitpläne",
      "addAlarmAction": "Alarmaktion hinzufügen",
      "editAlarmAction": "Alarmaktion bearbeiten",
      "addSchedule": "Zeitplan hinzufügen",
      "editSchedule": "Zeitplan bearbeiten",
      "noAlarmActions": "Keine Alarmaktionen konfiguriert.",
      "noSchedules": "Keine Zeitpläne konfiguriert.",
      "noActions": "Keine Aktionen",
      "test": "Testen",
      "testing": "Test läuft …",
      "fired": "Ausgelöst!",
      "vacation": {
        "title": "Urlaubs-Zeitpläne",
        "haTime": "HA-Zeit",
        "schedulerStatus": "Planer",
        "schedulerActive": "aktiv",
        "schedulerDisabled": "deaktiviert",
        "registeredSchedules": "registrierte Zeitpläne",
        "invalidSchedulesWarning": "{{count}} ungültige Zeitpläne sind nicht registriert.",
        "invalidSchedulesWarning_one": "{{count}} ungültiger Zeitplan ist nicht registriert.",
        "addSchedule": "Urlaubs-Zeitplan hinzufügen",
        "editSchedule": "Zeitplan bearbeiten",
        "empty": {
          "title": "Noch keine Urlaubs-Zeitpläne.",
          "description": "Lege einen einfachen Zeitplan an, der Lichter oder Schalter einschaltet, während du abwesend bist."
        },
        "name": "Name des Zeitplans",
        "enabled": "Aktiviert",
        "manualOn": "Manuell ein",
        "manualOnHelp": "Manueller Urlaubsmodus für diesen Zeitplan. Die zeitgesteuerte Ausführung wird dadurch nicht deaktiviert.",
        "days": "Tage",
        "everyDay": "Jeden Tag",
        "startTime": "Startzeit",
        "endTime": "Endzeit",
        "startAction": "Startaktion",
        "endActionHelp": "Endaktionen laufen nur, wenn der Zeitplan eine ausdrückliche Endaktion hat.",
        "test": "Testen",
        "nextRun": "Nächste",
        "nextRunNone": "Keine",
        "lastRun": "Letzte",
        "neverRun": "Nie ausgeführt",
        "lastResult": "Letztes Ergebnis",
        "errors": {
          "scheduleFailed": "Der Zeitplan ist fehlgeschlagen."
        },
        "validation": {
          "nameRequired": "Name des Zeitplans ist erforderlich",
          "daysRequired": "Wähle mindestens einen Tag aus",
          "invalidTime": "Gib eine gültige Uhrzeit ein",
          "actionRequired": "Wähle ein Aktionsziel und einen Dienst"
        },
        "requireVacationMode": "Urlaubsmodus verlangen",
        "requireVacationModeHelp": "Wenn aktiviert, läuft dieser Zeitplan nur, solange der Alarm auf Scharf (Urlaub) steht.",
        "status": {
          "disabled": "Deaktiviert",
          "invalid": "Ungültig",
          "no_action": "Keine Aktion",
          "scheduled": "Geplant",
          "completed": "Abgeschlossen"
        },
        "scope": "Umfang",
        "manualSimulation": {
          "label": "Manuelle Urlaubssimulation",
          "description": "Schaltet diesen Zeitplan sofort für eine manuelle Anwesenheitssimulation oder einen Test ein. Geplante Start- und Endzeiten funktionieren weiterhin normal.",
          "badge": "Manuelle Simulation",
          "help": "Führt diesen Urlaubs-Zeitplan aus, als wäre er gerade aktiv. Nützlich für die Anwesenheitssimulation oder Tests. Geplante Start- und Endzeiten funktionieren weiterhin normal.",
          "on": "Manuelle Simulation an",
          "off": "Manuelle Simulation aus"
        },
        "onlyVacationMode": {
          "label": "Nur im Urlaubsmodus ausführen",
          "description": "Wenn aktiviert, läuft dieser Zeitplan nur, solange der Alarm auf Scharf (Urlaub) steht. Schalte das aus, wenn dieselbe Anwesenheitsroutine auch laufen soll, wenn der Urlaubsmodus nicht aktiv ist.",
          "badge": "Nur Urlaubsmodus"
        },
        "startActions": "Startaktionen",
        "endActions": "Endaktionen",
        "actionsHelp": "Startaktionen laufen zur Startzeit. Endaktionen laufen nur, wenn eine Endzeit konfiguriert ist.",
        "endActionsHelp": "Endaktionen laufen zur Endzeit. Lass das Feld leer, damit RUBISE nach Möglichkeit sichere Umkehraktionen ableitet.",
        "enabledHelp": "Erlaubt diesem Urlaubs-Zeitplan, zur geplanten Zeit zu laufen.",
        "enabledBadge": "Aktiviert",
        "disabledBadge": "Deaktiviert",
        "controls": "Steuerung",
        "scheduleControls": "Steuerung des Zeitplans",
        "scopeAndControl": "Umfang und Steuerung",
        "browserTime": "Browserzeit",
        "timezoneMismatch": "Die Zeitzonen unterscheiden sich – Zeiten im Zeitplan werden in der Zeit von Home Assistant interpretiert."
      },
      "manualOn": "Manuell EIN",
      "fields": {
        "label": "Bezeichnung",
        "triggerWhenAlarmStateIs": "Auslösen, wenn der Alarmzustand lautet:",
        "offTime": "Ausschaltzeit",
        "activeDays": "Aktive Tage",
        "onlyVacationMode": "Nur im Urlaubsmodus aktiv",
        "manualOverrideActive": "Manuelle Übersteuerung aktiv",
        "manualOverrideHelp": "Erzwingt, dass die Einschaltaktionen sofort ausgelöst werden, unabhängig vom Alarmzustand. Nützlich zum Testen.",
        "onTimeActions": "Einschaltaktionen (die Ausschaltzeit kehrt turn_on → turn_off automatisch um):",
        "triggerWhenSensorAlertFires": "Wenn eine Sensor-Meldung auslöst:"
      },
      "description": "Rezepte führen einfache Aktionen aus, wenn der Alarm seinen Zustand ändert oder ein Zeitplan erreicht wird. Sie können Lichter, Schalter, Szenen und Skripte steuern oder Kompatibilitätsereignisse senden. Rezepte ersetzen keine Automatisierungen von Home Assistant; sie bieten gängige Abkürzungen rund um den Alarm.",
      "tabs": {
        "alarmReactions": "Alarm-Reaktionen",
        "actionSchedules": "Aktions-Zeitpläne",
        "vacationSchedules": "Urlaubs-Zeitpläne",
        "alarmScheduler": "Alarm-Planer",
        "smartArmTriggers": "Smart-Arm-Auslöser"
      },
      "help": {
        "alarmReactions": "Führe Aktionen aus, wenn der Alarm in einen ausgewählten Zustand wechselt, etwa ausgelöst, Scharf (Abwesend) oder unscharf, oder wenn eine verknüpfte Sensor-Meldungsregel auslöst.",
        "actionSchedules": "Führe Aktionen zu einer festen Uhrzeit aus. Optional kannst du den Zeitplan auf einen Alarmmodus beschränken.",
        "vacationSchedules": "Führe Aktionen im Stil einer Anwesenheitssimulation aus, solange du abwesend bist oder der Urlaubsmodus aktiv ist.",
        "alarmScheduler": "Schalte den Alarm zu festen Zeiten automatisch scharf. Das zeitgesteuerte Unscharfschalten ist optional und sollte mit Bedacht eingesetzt werden.",
        "smartArmTriggers": "Lass ausgewählte Sensoren das Scharfschalten über die normale Alarmverarbeitung anfordern. Smart Arm kann nur scharf schalten; es schaltet den Alarm nie unscharf."
      },
      "actions": {
        "title": "Aktionen",
        "add": "Aktion hinzufügen",
        "addReaction": "Reaktion hinzufügen",
        "deviceAction": "Geräteaktion",
        "deviceActionHelp": "Steuere eine bekannte Entität aus Home Assistant, die RUBISE direkt verarbeiten kann, etwa ein Licht, einen Schalter, eine Szene, ein Skript oder einen Helfer.",
        "customEvent": "Eigenes Ereignis",
        "customEventHelp": "„Eigenes Ereignis“ löst ein Ereignis in Home Assistant aus, aus Kompatibilitätsgründen mit Automatisierungen oder Integrationen, die RUBISE nicht direkt steuert.",
        "editorHelp": "Wähle nach Möglichkeit ein registriertes Ziel. Verwende die manuelle Entitäts-ID nur, wenn das Ziel nicht aufgeführt ist.",
        "eventType": "Ereignistyp",
        "eventData": "Ereignisdaten als JSON",
        "eventDataHelp": "Verwende gültiges JSON. Verwende {}, wenn keine Daten nötig sind.",
        "customEvents": "Eigene Ereignisse",
        "noTargets": "Noch keine registrierten Ziele. Öffne „Geräte“ und registriere ein Ziel, oder gib eine Entitäts-ID manuell ein.",
        "entityId": "Entitäts-ID",
        "state": "Zustand",
        "entityNotFound": "Entität in Home Assistant nicht gefunden",
        "selectAction": "Aktion auswählen …",
        "service": "Dienst, zum Beispiel turn_on",
        "types": {
          "device": "Geräteaktion",
          "homeAssistantService": "Dienst von Home Assistant",
          "sceneScript": "Szene oder Skript",
          "customEvent": "Eigenes Ereignis"
        },
        "helpers": {
          "device": "Steuere eine bekannte Entität aus Home Assistant, die RUBISE direkt verarbeiten kann, etwa ein Licht, einen Schalter, eine Szene, ein Skript oder einen Helfer.",
          "homeAssistantService": "Rufe einen Dienst von Home Assistant auf, etwa light.turn_on, switch.turn_off oder script.turn_on.",
          "sceneScript": "Aktiviere eine Szene oder führe ein Skript aus.",
          "customEvent": "Löse ein Ereignis in Home Assistant aus, aus Kompatibilitätsgründen mit anderen Automatisierungen oder Integrationen.",
          "eventData": "Die Ereignisdaten müssen gültiges JSON sein. Verwende {}, wenn keine Daten nötig sind.",
          "serviceData": "Optionale Dienstdaten für Home Assistant als JSON. Verwende {}, wenn keine Daten nötig sind."
        },
        "editor": {
          "type": "Aktionstyp",
          "chooseRegisteredTarget": "Registriertes Ziel wählen",
          "manualEntityHelp": "Verwende das nur, wenn das Ziel nicht aufgeführt ist.",
          "noTargets": "Keine registrierten Ziele gefunden. Gib eine Entitäts-ID aus Home Assistant manuell ein.",
          "serviceName": "Dienstname",
          "serviceData": "Dienstdaten als JSON",
          "addSuccessAction": "Erfolgsaktion hinzufügen",
          "addReactionAction": "Reaktionsaktion hinzufügen",
          "addScheduledAction": "Geplante Aktion hinzufügen",
          "addStartAction": "Startaktion hinzufügen",
          "addEndAction": "Endaktion hinzufügen",
          "target": "Ziel",
          "manualEntityId": "Manuelle Entitäts-ID",
          "remove": "Aktion entfernen"
        },
        "validation": {
          "invalidJson": "Die Ereignisdaten müssen gültiges JSON sein. Verwende {}, wenn keine Daten nötig sind."
        },
        "compatibilityAcknowledge": "Ich verstehe, dass diese Kompatibilitätsaktion die ausgewählte Entität in Home Assistant bedienen kann.",
        "compatibilityWarning": "Fortgeschrittene manuelle Dienstaufrufe umgehen den Editor für registrierte Aktionen. RUBISE prüft ihre Domain, den Dienst, die Entität und die Daten dennoch bei der Ausführung.",
        "devicesGroup": "Geräte",
        "eventOptionPrefix": "[Ereignis] {{name}}"
      },
      "dialogs": {
        "addReaction": "Alarm-Reaktion hinzufügen",
        "editReaction": "Alarm-Reaktion bearbeiten",
        "reactionSubtitle": "Löse eine Aktion in Home Assistant aus, wenn ausgewählte Alarmzustände eintreten oder eine verknüpfte Sensor-Meldung auslöst.",
        "triggerHelp": "Wähle, bei welchen Alarmzuständen diese Reaktion läuft. Beispiel: „Ausgelöst“ schaltet Lichter ein, wenn der Alarm auslöst.",
        "actionScheduleSubtitle": "Führe Aktionen zu einer festen Uhrzeit aus. Optional kannst du den Zeitplan auf einen Alarmmodus beschränken.",
        "vacationSubtitle": "Führe Aktionen im Stil einer Anwesenheitssimulation aus, solange du abwesend bist oder der Urlaubsmodus aktiv ist.",
        "alarmScheduleSubtitle": "Fordere das Scharfschalten oder optional das Unscharfschalten über die vorhandene Alarmverarbeitung an.",
        "overnightHelp": "Zeiträume über Nacht werden unterstützt. Zum Beispiel beginnt 22:00 bis 06:00 am gewählten Tag und läuft bis zum nächsten Morgen weiter.",
        "sensorAlertTriggerHelp": "Wähle Sensor-Meldungsregeln, die diese Reaktion ausführen, wenn sie auslösen, auch wenn kein Telefon die Meldung erhält. Verwende Alarmzustände, Sensor-Meldungsregeln oder beides.",
        "noSensorAlertRules": "Noch keine Sensor-Meldungsregeln. Füge im Tab „Sensor-Meldungen“ eine hinzu."
      },
      "validation": {
        "nameRequired": "Name ist erforderlich",
        "daysRequired": "Wähle mindestens einen Tag aus",
        "invalidTime": "Gib eine gültige Uhrzeit ein",
        "invalidJson": "Die Ereignisdaten müssen gültiges JSON sein. Verwende {}, wenn keine Daten nötig sind.",
        "triggerRequired": "Wähle mindestens einen Alarmzustand oder eine Sensor-Meldungsregel aus"
      },
      "modeFilters": {
        "always": "Immer",
        "disarmed": "Nur wenn unscharf",
        "armedHome": "Nur wenn Scharf (Zuhause)",
        "armedAway": "Nur wenn Scharf (Abwesend)",
        "armedNight": "Nur wenn Scharf (Nacht)",
        "armedVacation": "Nur wenn Scharf (Urlaub)",
        "armedCustomBypass": "Nur wenn Scharf (Benutzerdefinierte Umgehung)"
      },
      "actionSchedules": {
        "add": "Aktions-Zeitplan hinzufügen",
        "edit": "Aktions-Zeitplan bearbeiten",
        "modeFilter": "Einschränkung des Alarmmodus",
        "empty": {
          "title": "Noch keine Aktions-Zeitpläne.",
          "description": "Füge einen Zeitplan hinzu, um einfache Aktionen in Home Assistant zu einer festen Uhrzeit auszuführen."
        },
        "startActions": "Startaktionen",
        "endActions": "Endaktionen",
        "regenerateEndActions": "Endaktionen neu erzeugen",
        "regenerateConfirm": "Die aktuellen Endaktionen durch sichere Umkehraktionen ersetzen, die aus den Startaktionen abgeleitet werden?",
        "endActionsHelp": "Endaktionen laufen zur Endzeit in der angezeigten Reihenfolge. Sie werden unabhängig von der Startphase gespeichert."
      },
      "scheduler": {
        "add": "Alarm-Zeitplan hinzufügen",
        "edit": "Alarm-Zeitplan bearbeiten",
        "alarmAction": "Alarmaktion",
        "time": "Uhrzeit",
        "timezone": "Zeitzone",
        "allowDisarm": "Diesem Zeitplan erlauben, den Alarm unscharf zu schalten",
        "allowDisarmHelp": "Zeitgesteuertes Unscharfschalten kann die Sicherheit verringern. Aktiviere es nur für vertrauenswürdige Abläufe.",
        "disarmWarning": "Zeitgesteuertes Unscharfschalten kann die Sicherheit verringern. Verwende es nur für vertrauenswürdige Abläufe.",
        "disarmBadge": "Zeitgesteuertes Unscharfschalten",
        "successActions": "Aktionen nach Erfolg",
        "successActionsHelp": "Optionale Aktionen, die erst nach erfolgreicher Ausführung der geplanten Alarmaktion laufen.",
        "empty": {
          "title": "Noch keine Alarm-Zeitpläne.",
          "description": "Füge einen Zeitplan hinzu, um den Alarm automatisch scharf zu schalten."
        },
        "actions": {
          "armHome": "Scharf (Zuhause)",
          "armAway": "Scharf (Abwesend)",
          "armNight": "Scharf (Nacht)",
          "armVacation": "Scharf (Urlaub)",
          "armCustomBypass": "Scharf (Benutzerdefinierte Umgehung)",
          "disarm": "Unscharf"
        },
        "pinPolicies": {
          "backend": "Alarmeinstellungen verwenden",
          "always": "PIN immer verlangen",
          "never": "Keine PIN, nur wenn das Backend es erlaubt"
        },
        "validation": {
          "disarmRequiresConfirmation": "Aktiviere die Bestätigung für zeitgesteuertes Unscharfschalten, bevor du einen Zeitplan zum Unscharfschalten speicherst."
        },
        "approved": "Genehmigt",
        "approvalRequired": "Genehmigung erforderlich",
        "reviewApprove": "Prüfen und genehmigen",
        "approvalConfirm": "Genau diesen Zeitplan genehmigen? Spätere Änderungen an Aktion, Zeitpunkt, Wiederholung oder Erfolgsaktionen widerrufen die Genehmigung. Die Zeit folgt automatisch Home Assistant.",
        "scopedApprovalHelp": "Das Speichern von Änderungen widerruft jede frühere Genehmigung. Ein Administrator muss genau diese Aktion, den Zeitpunkt, die Wiederholung und die Definition der Erfolgsaktionen prüfen und genehmigen, bevor der Zeitplan aktiviert werden kann. Die Zeit des Zeitplans folgt automatisch Home Assistant."
      },
      "reactions": {
        "add": "Reaktion hinzufügen",
        "edit": "Reaktion bearbeiten",
        "sensorAlertBadge": "Sensor-Meldung: {{name}}",
        "ruleRemoved": "Regel entfernt"
      },
      "schedules": {
        "addActionSchedule": "Aktions-Zeitplan hinzufügen",
        "addVacationSchedule": "Urlaubs-Zeitplan hinzufügen"
      },
      "smartArm": {
        "add": "Smart-Arm-Auslöser hinzufügen",
        "enableFeature": "Smart-Arm-Auslöser aktivieren",
        "globalStatus": "Smart Arm",
        "enabled": "Aktiviert",
        "disabled": "Deaktiviert",
        "invalid": "Ungültig",
        "rulesConfigured": "Regeln konfiguriert",
        "conditions": "Bedingungen",
        "cooldown": "{{seconds}} s Sperrzeit",
        "oncePerWindow": "Einmal pro Zeitfenster",
        "delay": "Wartezeit",
        "lastResult": "Letztes Ergebnis",
        "lastOk": "Bereit",
        "test": "Testen",
        "testWouldRun": "Der Test würde das Scharfschalten anfordern",
        "testWouldNotRun": "Der Test würde nicht ausgeführt",
        "sourceUnknown": "Unbekannte Quelle",
        "safetyNote": "Smart-Arm-Auslöser fordern das Scharfschalten nur über die vorhandene Alarmverarbeitung an. Sie können nicht unscharf schalten, keine PIN-Regeln umgehen und den Alarmzustand nicht direkt ändern.",
        "armOnlyWarning": "Smart Arm kann nur scharf schalten. Nutze für uhrzeitbasiertes Unscharfschalten den Alarm-Planer und halte das Unscharfschalten dort freiwillig.",
        "empty": {
          "title": "Noch keine Smart-Arm-Auslöser.",
          "description": "Füge einen Auslöser hinzu, damit ein vertrauenswürdiger Sensor das Scharfschalten anfordern kann, wenn die richtigen Bedingungen erfüllt sind."
        },
        "pending": {
          "title": "Smart Arm ausstehend",
          "runsAt": "läuft um",
          "cancel": "Ausstehendes abbrechen"
        },
        "dialog": {
          "add": "Smart-Arm-Auslöser hinzufügen",
          "edit": "Smart-Arm-Auslöser bearbeiten",
          "subtitle": "Wähle Sensor, Auslöser, Scharfschalt-Aktion, Zeitplan und Schutzvorkehrungen. Diese Funktion fordert nur das Scharfschalten an."
        },
        "templates": {
          "title": "Startvorlagen",
          "leave_house": {
            "title": "Haus verlassen",
            "description": "Verwende einen letzten Ausgang, ein Tor oder eine Außentür, um Scharf (Abwesend) anzufordern."
          },
          "bedtime": {
            "title": "Schlafenszeit",
            "description": "Verwende einen Flur- oder Schlafzimmersensor, um am Abend Scharf (Nacht) anzufordern."
          },
          "manual_sensor": {
            "title": "Eigener Sensor",
            "description": "Beginne mit einer einfachen sensorbasierten Scharfschalt-Anforderung."
          },
          "area_protection": {
            "title": "Bereichsschutz",
            "description": "Verwende einen Bereichssensor, um nach einer Wartezeit das Scharfschalten in einem gewählten Modus anzufordern."
          }
        },
        "sections": {
          "source": "Quelle",
          "trigger": "Auslöser",
          "action": "Anforderung",
          "schedule": "Zeitplan",
          "conditions": "Schutzvorkehrungen"
        },
        "fields": {
          "name": "Name des Auslösers",
          "enabledHelp": "Deaktivierte Smart-Arm-Auslöser bleiben gespeichert, fordern aber kein Scharfschalten an.",
          "manualEntity": "Manuelle Entitäts-ID aus Home Assistant",
          "durationSeconds": "Dauer in Sekunden",
          "windowSeconds": "Schließfenster in Sekunden",
          "delaySeconds": "Wartezeit in Sekunden",
          "pinPolicy": "PIN-Richtlinie",
          "allowCancel": "Abbrechen während der Wartezeit erlauben",
          "allowCancelHelp": "Wechselt der Sensor während der Verzögerung zurück, wird das ausstehende Scharfschalten abgebrochen. Für „Wird aktiv“ und „Öffnet sich“ gilt das nicht, weil Taster und Bewegungsmelder von selbst zurückgehen.",
          "from": "Von",
          "to": "Bis",
          "timezone": "Zeitzone",
          "blockTriggered": "Blockieren, solange der Alarm ausgelöst ist",
          "blockTriggeredHelp": "Verhindert, dass während eines aktiven Alarms eine neue Scharfschalt-Anforderung gestartet wird.",
          "blockPending": "Blockieren, solange der Alarm aussteht",
          "blockPendingHelp": "Verhindert, dass Smart-Arm-Anforderungen sich auf Eingangs- oder Ausgangsverzögerung stapeln.",
          "blockSos": "Während SOS / Nötigung blockieren",
          "blockSosHelp": "Notfallvorfälle verhindern automatische Scharfschalt-Anforderungen.",
          "cooldownSeconds": "Sperrzeit in Sekunden",
          "disarmBlockSeconds": "Wartezeit nach dem Unscharfschalten (Sekunden)",
          "disarmBlockHelp": "So kurz nach dem Unscharfschalten kann der Sensor nicht scharf schalten. So wird der Alarm beim Heimkommen nicht erneut scharf. 0 schaltet das aus.",
          "oncePerWindow": "Einmal pro Zeitfenster",
          "oncePerWindowHelp": "Verhindert, dass derselbe Auslöser innerhalb eines geplanten Zeitfensters wiederholt scharf schaltet."
        },
        "sources": {
          "choose": "Sensorquelle wählen",
          "managed": "Verwaltete Sensoren",
          "rfBridge": "Sensoren der RF Bridge",
          "binarySensors": "Binärsensoren aus Home Assistant",
          "sensor": "Verwalteter Sensor",
          "rf_bridge_sensor": "Sensor der RF Bridge",
          "ha_binary_sensor": "Binärsensor aus Home Assistant",
          "service": "Dienstquelle"
        },
        "sourceHelp": "Verwende vertrauenswürdige Sensoren, die beabsichtigte Anwesenheit oder ein beabsichtigtes Verlassen abbilden. Quellen für Smart Arm sollten keine Sensoren sein, die häufig flattern oder versehentlich auslösen.",
        "triggers": {
          "becomesActive": "Wird aktiv",
          "becomesInactive": "Wird inaktiv",
          "opens": "Öffnet sich",
          "closes": "Schließt sich",
          "activeFor": "Aktiv für",
          "inactiveFor": "Inaktiv für",
          "opensThenCloses": "Öffnet und schließt sich"
        },
        "triggerHelp": "Wähle den Sensorübergang, der das Scharfschalten anfordern soll. Auslöser mit Dauer warten, bevor die Bedingungen geprüft werden.",
        "pinPolicies": {
          "useAlarmSettings": "Alarmeinstellungen verwenden",
          "neverRequirePin": "Keine PIN, nur wenn das Backend es erlaubt",
          "requireConfirmation": "Bestätigung verlangen"
        },
        "schedule": {
          "always": "Immer aktiv",
          "scheduled": "Zeitgesteuert",
          "disabled": "Deaktiviert"
        },
        "scheduleHelp": {
          "always": "Dieser Auslöser kann das Scharfschalten jederzeit anfordern.",
          "scheduled": "Dieser Auslöser fordert das Scharfschalten nur im ausgewählten Zeitfenster an. Zeiträume über Nacht werden unterstützt.",
          "disabled": "Der Auslöser ist gespeichert, fordert aber erst wieder das Scharfschalten an, wenn er erneut aktiviert wird."
        },
        "validation": {
          "sourceRequired": "Wähle einen Quellsensor aus oder gib eine Binärsensor-Entität aus Home Assistant ein."
        },
        "blockReasons": {
          "none": "Kein Blockiergrund",
          "disabled": "Deaktiviert",
          "global_disabled": "Smart Arm deaktiviert",
          "validation_failed": "Validierung fehlgeschlagen",
          "schedule_disabled": "Zeitplan deaktiviert",
          "outside_schedule": "Außerhalb des Zeitplans",
          "alarm_state_not_allowed": "Alarmzustand nicht erlaubt",
          "alarm_triggered": "Alarm ist ausgelöst",
          "alarm_pending": "Alarm steht aus",
          "sos_active": "SOS / Nötigung aktiv",
          "pending_exists": "Eine weitere Smart-Arm-Anforderung steht aus",
          "cooldown_active": "Sperrzeit aktiv",
          "already_ran_this_window": "In diesem Zeitfenster bereits ausgeführt",
          "clear_zone_active": "Eine Zone, die in Ruhe sein muss, ist aktiv",
          "clear_sensor_active": "Ein Sensor, der in Ruhe sein muss, ist aktiv",
          "required_entity_inactive": "Eine erforderliche Entität ist inaktiv",
          "required_entity_active": "Eine Entität, die inaktiv sein muss, ist aktiv",
          "no_motion_window": "Bedingung „keine Bewegung“ nicht erfüllt",
          "presence_home": "Die Anwesenheitsbedingung sagt, dass jemand zu Hause ist",
          "presence_away": "Die Anwesenheitsbedingung sagt, dass alle abwesend sind",
          "requires_confirmation": "Bestätigung erforderlich",
          "pending_expired": "Die Verzögerung endete, während Home Assistant aus war",
          "confirmation_not_sent": "Kein Telefon konnte um Bestätigung gebeten werden",
          "dependency_suspended": "Pausiert: Ein verwendeter Sensor wurde deaktiviert oder entfernt",
          "no_matching_rule": "Keine passende Regel",
          "source_inactive": "Quelle ist inaktiv",
          "rule_not_found": "Regel nicht gefunden",
          "disarm_not_supported": "Smart Arm kann nicht unscharf schalten",
          "invalid_alarm_action": "Ungültige Scharfschalt-Aktion",
          "source_required": "Quelle erforderlich",
          "invalid_schedule": "Ungültiger Zeitplan",
          "days_required": "Wähle mindestens einen Tag aus",
          "allowed": "Erlaubt",
          "feature_disabled": "Smart Arm deaktiviert",
          "rule_disabled": "Regel deaktiviert",
          "schedule_inactive": "Außerhalb des Zeitplans",
          "pending_rule_exists": "Eine weitere Smart-Arm-Anforderung steht aus",
          "already_fired_this_window": "In diesem Zeitfenster bereits ausgeführt",
          "zone_not_clear": "Eine Zone, die in Ruhe sein muss, ist aktiv",
          "sensor_not_clear": "Ein Sensor, der in Ruhe sein muss, ist aktiv",
          "entity_condition_failed": "Entitätsbedingung nicht erfüllt",
          "motion_recently_detected": "Bedingung „kürzliche Bewegung“ nicht erfüllt",
          "manual_disarm_block": "Blockiert nach manuellem Unscharfschalten",
          "unknown_source": "Unbekannte Quelle",
          "trigger_not_matched": "Auslösebedingung nicht erfüllt",
          "waiting_for_close": "Wartet auf das Schließen-Ereignis",
          "location_profile_disabled": "Profil für Telefon-Abgang deaktiviert",
          "location_safety_ack_required": "Sicherheitsbestätigung erforderlich",
          "location_entity_required": "Anwesenheitsentität erforderlich",
          "location_invalid_entity": "Ungültige Anwesenheitsentität",
          "location_state_unsafe": "Anwesenheitsstatus ist unbekannt oder nicht verfügbar",
          "location_not_home_before_departure": "Die Entität war vor dem Abgang nicht zu Hause",
          "location_not_away": "Die Entität ist nicht von zu Hause weg",
          "location_not_everyone_away": "Nicht alle Ausgewählten sind abwesend",
          "location_stale": "Die Anwesenheitsaktualisierung ist zu alt",
          "location_condition_failed": "Eine Bedingung „nicht scharf schalten“ ist aktiv",
          "location_episode_active": "Ein Abgangsvorgang steht bereits aus",
          "location_episode_completed": "Dieser Abgangsvorgang wurde bereits ausgeführt",
          "location_alarm_not_disarmed": "Der Alarm ist nicht unscharf",
          "household_home": "Jemand ist zu Hause",
          "household_unavailable": "Die Anwesenheit des Haushalts ist nicht verfügbar",
          "household_unknown": "Der Aufenthaltsort eines Haushaltsmitglieds ist unbekannt",
          "user_absent": "Person ist als abwesend markiert"
        }
      },
      "locationAware": {
        "title": "Scharfschalten beim Abgang des Telefons",
        "description": "Schaltet den Alarm optional scharf, wenn ausgewählte Anwesenheitsentitäten aus Home Assistant „Zu Hause“ verlassen. Dabei wird nur die Zone „Zuhause“ von Home Assistant verwendet.",
        "globalEnabled": "Scharfschalten beim Abgang des Telefons aktivieren",
        "add": "Telefonprofil zum Scharfschalten hinzufügen",
        "minutes": "Min. Karenzzeit",
        "episode": "Vorgang",
        "resetEpisode": "Vorgang zurücksetzen",
        "testWouldArm": "Der Test würde das Scharfschalten anfordern",
        "testWouldNotArm": "Der Test würde nicht scharf schalten",
        "testArmAccepted": "Test-Scharfschaltung angenommen",
        "testArmFailed": "Test fehlgeschlagen",
        "safetyNote": "Das Scharfschalten beim Abgang des Telefons ist optional und vorsichtig ausgelegt. Es schaltet nie unscharf, speichert GPS-Standorte nur, wenn dies eingeschaltet ist, und prüft vor der Anforderung, dass der Alarm noch unscharf ist.",
        "armOnlyWarning": "Diese Funktion kann nur scharf schalten. Sie schaltet den Alarm nie unscharf und umgeht die normale Alarmverarbeitung nie.",
        "policyHelp": "„Bestimmte Person“ beobachtet eine ausgewählte Person. „Jede Ausgewählte“ beobachtet die erste ausgewählte Entität, die „Zu Hause“ verlässt. „Alle Ausgewählten“ wartet, bis alle ausgewählten Entitäten abwesend sind.",
        "noPresenceEntities": "Es wurden keine person- oder device_tracker-Entitäten gefunden. Lege zuerst eine Person oder einen Device Tracker in Home Assistant an.",
        "safetyAckText": "Prüfe das sorgfältig, bevor du es aktivierst. Unbekannte oder nicht verfügbare Standortzustände führen zum sicheren Abbruch, und Telefone, die nach einem Neustart bereits abwesend sind, schalten erst scharf, wenn sie wieder nach Hause kommen und erneut gehen.",
        "empty": {
          "title": "Noch keine Profile für den Telefon-Abgang.",
          "description": "Füge ein Profil hinzu, um das Scharfschalten anzufordern, nachdem ein ausgewähltes Telefon oder eine Person „Zu Hause“ verlässt."
        },
        "dialog": {
          "add": "Scharfschalten beim Abgang des Telefons hinzufügen",
          "edit": "Scharfschalten beim Abgang des Telefons bearbeiten",
          "subtitle": "Verwende person- oder device_tracker-Entitäten von Home Assistant, um nach dem Abgang das Scharfschalten anzufordern. Standortwerte werden von RUBISE nicht gespeichert."
        },
        "sections": {
          "departure": "Auslöser beim Abgang",
          "armRequest": "Scharfschalt-Anfrage",
          "conditions": "Nicht scharf schalten, wenn",
          "notificationRouting": "Weiterleitung der Benachrichtigungen"
        },
        "fields": {
          "name": "Profilname",
          "enabledHelp": "Deaktivierte Profile bleiben gespeichert, fordern aber kein Scharfschalten an.",
          "triggerPolicy": "Auslöse-Regel",
          "entities": "Anwesenheitsentitäten",
          "primaryEntity": "Bestimmte Person",
          "graceMinutes": "Karenzzeit in Minuten",
          "recentUpdateHours": "Fenster für aktuelle Aktualisierung in Stunden",
          "requireRecentUpdate": "Aktuelle Anwesenheitsaktualisierung verlangen",
          "requireRecentUpdateHelp": "Blockiert das Scharfschalten, wenn die ausgewählten Anwesenheitsentitäten nicht kürzlich aktualisiert wurden.",
          "requireConfirmedLocation": "Vor dem Scharfschalten auf einen bestätigten Standort warten",
          "requireConfirmedLocationHelp": "Wenn aus, schaltet RUBISE nach Ablauf des Countdowns scharf, auch wenn dieses Telefon keinen frischen Standort senden kann. Eine Meldung „zu Hause“ bricht es weiterhin ab.",
          "manualDisarmSuppression": "Nach manuellem Unscharfschalten unterdrücken",
          "manualDisarmSuppressionHelp": "Nachdem dieses Profil scharf geschaltet hat, schaltet es erst wieder scharf, wenn die Abgangsentität nach Hause zurückkehrt und erneut geht.",
          "safetyAcknowledged": "Ich verstehe, dass dies den Alarm scharf schalten kann, wenn ausgewählte Telefone „Zu Hause“ verlassen.",
          "graceRadiusEnabled": "Diagnose-Kartenpuffer anzeigen",
          "graceRadiusDistance": "Kartenpuffer für die Anzeige",
          "graceRadiusUnit": "Einheit",
          "graceRadiusHelp": "Nur eine visuelle Hilfe. Der Zustand in Home Assistant entscheidet weiterhin über „Zu Hause“ oder „Unterwegs“; dieser Puffer erlaubt nie das Scharfschalten.",
          "behavior": "Nach der Karenzzeit beim Abgang",
          "targetArmMode": "Ziel-Scharfschaltmodus",
          "quickArmDevice": "Benachrichtigungsgerät für Schnell-Scharfschalten",
          "chooseNotificationDevice": "Benachrichtigungsgerät wählen",
          "quickArmDeviceHelp": "Die Abfrage beim Abgang wird nur an dieses konfigurierte Benachrichtigungsgerät gesendet.",
          "quickArmAuthentication": "Authentifizierung für Schnell-Scharfschalten",
          "assignedUser": "Zugewiesener RUBISE-Benutzer",
          "chooseUser": "Benutzer wählen",
          "assignedUserHelp": "Für Schnell-Scharfschalten ohne PIN erforderlich, damit Berechtigungen geprüft werden können, ohne zu raten.",
          "blockedResultRoute": "Benachrichtigen, wenn die Scharfschalt-Anforderung blockiert wird",
          "primaryNotificationTarget": "Primäres Benachrichtigungsziel",
          "notificationGroups": "Benachrichtigungsgruppen"
        },
        "policies": {
          "specificPerson": "Bestimmte Person geht",
          "anySelected": "Eine beliebige ausgewählte Person geht",
          "everyoneSelected": "Alle Ausgewählten sind unterwegs"
        },
        "conditions": {
          "help": "Diese optionalen Schutzvorkehrungen sind vom Auslöser beim Abgang getrennt. Kann eine Bedingung nicht ausgewertet werden, schaltet das Profil nicht scharf.",
          "add": "Bedingung hinzufügen",
          "entity": "Entitäts-ID",
          "operator": "Operator",
          "value": "Wert",
          "operators": {
            "stateEquals": "Zustand ist gleich",
            "stateNotEquals": "Zustand ist ungleich",
            "stateIn": "Zustand ist einer von",
            "numericAbove": "Numerischer Zustand größer als",
            "numericBelow": "Numerischer Zustand kleiner als",
            "isUnknown": "Ist unbekannt",
            "isUnavailable": "Ist nicht verfügbar"
          }
        },
        "validation": {
          "entityRequired": "Wähle mindestens eine Person oder einen Device Tracker aus.",
          "primaryRequired": "Wähle die bestimmte Person, die beobachtet werden soll.",
          "safetyAckRequired": "Bestätige den Sicherheitshinweis, bevor du dieses Profil aktivierst.",
          "quickArmDeviceRequired": "Wähle das Benachrichtigungsgerät, das die Abfrage zum Schnell-Scharfschalten erhalten soll.",
          "quickArmUserRequired": "Wähle den RUBISE-Benutzer für das Schnell-Scharfschalten ohne PIN.",
          "quickArmNoPinAckRequired": "Bestätige die Warnung zum Schnell-Scharfschalten ohne PIN, bevor du speicherst.",
          "notificationTargetRequired": "Wähle mindestens ein Benachrichtigungsgerät oder eine Gruppe für dieses Abgangsprofil."
        },
        "setupAndTest": "Einrichten & testen",
        "setupPrimary": "Scharfschalten beim Abgang des Telefons einrichten",
        "onboardingAction": "Profil hinzufügen",
        "viewSetupSteps": "Einrichtungsschritte ansehen",
        "status": {
          "noProfiles": "Aus – keine Profile",
          "paused": "Pausiert",
          "monitoring": "Überwacht {count} Profile"
        },
        "master": {
          "title": "Automatik beim Abgang des Telefons",
          "description": "Wenn ausgeschaltet, sind alle Profile für den Telefon-Abgang pausiert. Manuelle Alarmsteuerungen und gespeicherte Profileinstellungen bleiben unverändert."
        },
        "readiness": {
          "ready": "Bereit",
          "paused": "Pausiert",
          "needs_home_zone": "Braucht Aufmerksamkeit",
          "needs_presence_entity": "Braucht Aufmerksamkeit",
          "entity_unavailable": "Braucht Aufmerksamkeit",
          "presence_stale": "Braucht Aufmerksamkeit",
          "coordinates_unavailable": "Kartenmarker nicht verfügbar",
          "invalid_profile": "Braucht Aufmerksamkeit",
          "condition_error": "Blockiert",
          "blocked": "Blockiert",
          "waiting_for_departure": "Wartet auf Abgang",
          "grace_active": "Karenzzeit",
          "already_armed": "Übersprungen",
          "suppressed": "Unterdrückt",
          "needs_notification_target": "Braucht Benachrichtigungsziel"
        },
        "readinessDescriptions": {
          "ready": "Das Profil hat die nötigen Angaben für einen sicheren Abgangsvorgang.",
          "feature_disabled": "Die Automatik beim Abgang des Telefons oder Smart Arm ist pausiert.",
          "location_profile_disabled": "Dieses Profil ist gespeichert, aber deaktiviert.",
          "needs_home_zone": "Standort oder Radius der Zone „Zuhause“ in Home Assistant ist nicht verfügbar.",
          "needs_presence_entity": "Wähle eine gültige person- oder device_tracker-Entität.",
          "entity_unavailable": "Die ausgewählte Anwesenheitsentität ist unbekannt oder nicht verfügbar.",
          "presence_stale": "Das ausgewählte Telefon oder die ausgewählte Person hat keine aktuelle Aktualisierung geliefert.",
          "coordinates_unavailable": "Dieser Tracker teilt nur den Zonenstatus mit. Das Scharfschalten beim Abgang kann trotzdem funktionieren, aber der Marker kann nicht angezeigt werden.",
          "invalid_profile": "Im Profil fehlen Einstellungen, oder sie sind ungültig.",
          "condition_error": "Eine Bedingung „Nicht scharf schalten“ konnte nicht ausgewertet werden.",
          "location_condition_failed": "Eine Bedingung „Nicht scharf schalten“ ist aktiv.",
          "already_armed": "Der Alarm ist nicht unscharf, daher wird keine automatische Scharfschalt-Anforderung gestellt.",
          "waiting_for_departure": "Das Profil wartet auf einen echten Wechsel von „Zu Hause“ zu „Unterwegs“.",
          "already_away_no_episode": "Die ausgewählte Entität ist bereits unterwegs. Komm nach Hause und geh dann erneut, um einen neuen Abgangsvorgang zu starten.",
          "grace_active": "Ein Abgang wurde erkannt, und die Karenzzeit läuft.",
          "suppressed": "Der Schutz vor erneutem Scharfschalten nach manuellem Unscharfschalten unterdrückt eine weitere automatische Scharfschalt-Anforderung für diesen Abgang.",
          "allowed": "Die aktuellen Prüfungen wurden bestanden.",
          "location_not_away": "Die ausgewählte Entität ist nicht von zu Hause weg.",
          "location_not_everyone_away": "Noch nicht alle Ausgewählten sind abwesend.",
          "location_stale": "Die Anwesenheitsdaten sind zu alt.",
          "location_alarm_not_disarmed": "Der Alarm ist nicht unscharf.",
          "paused_alarm_not_disarmed": "Die Standortaktualisierung ist pausiert, weil der Alarm nicht unscharf ist. Die Prüfungen werden fortgesetzt, sobald der Alarm unscharf ist.",
          "location_grace_radius_unavailable": "Für die Vorschau des Kartenpuffers sind Live-Koordinaten des ausgewählten Trackers nötig.",
          "location_within_grace_radius": "Der ausgewählte Tracker liegt visuell innerhalb der Zone „Zuhause“ plus dem Diagnose-Kartenpuffer.",
          "quick_arm_device_required": "Wähle das Benachrichtigungsgerät, das die Abfrage zum Schnell-Scharfschalten erhalten soll.",
          "quick_arm_user_required": "Wähle den RUBISE-Benutzer, der durch dieses Schnell-Scharfschalten-Profil ohne PIN autorisiert wird.",
          "quick_arm_no_pin_ack_required": "Bestätige die Warnung zum Schnell-Scharfschalten ohne PIN, bevor du dieses Profil aktivierst.",
          "quick_arm_prompt_failed": "RUBISE konnte die Abfrage zum Schnell-Scharfschalten nicht senden.",
          "monitor_only": "Dieses Profil zeichnet das Abgangsergebnis auf, schaltet aber nicht scharf und sendet keine Aktionsabfrage.",
          "stale_departure_episode": "Diese Aktion zum Schnell-Scharfschalten passt nicht mehr zum aktuellen Abgangsvorgang.",
          "notification_target_required": "Wähle mindestens ein Benachrichtigungsgerät oder eine Gruppe, bevor du dieses Profil aktivierst.",
          "notification_target_unavailable": "Das konfigurierte Benachrichtigungsziel für den Abgang hat keine aktivierten Geräte.",
          "diagnostic_map_margin_only": "Der Anzeigepuffer ist rein visuell. Der Zustand Zu Hause/Unterwegs in Home Assistant bleibt maßgeblich.",
          "stale_home_verification_disabled": "Die Prüfung auf veraltetes „Zu Hause“ ist für dieses Profil deaktiviert.",
          "fresh_home": "Das ausgewählte Telefon oder die ausgewählte Person ist zu Hause, und die Aktualisierung ist noch aktuell.",
          "stale_home": "Das ausgewählte Telefon oder die ausgewählte Person ist weiterhin zu Hause, hat sich aber zuletzt nicht aktualisiert.",
          "no_companion_refresh_target": "Für dieses Profil ist kein kompatibles Benachrichtigungsgerät der Companion-App konfiguriert.",
          "multiple_companion_refresh_targets": "Es wurde mehr als ein kompatibles Ziel der Companion-App gefunden. Wähle ein Benachrichtigungsziel.",
          "stale_home_no_refresh_target": "Die Aktualisierung „Zu Hause“ ist veraltet, aber RUBISE hat kein kompatibles Gerät der Companion-App, das es um eine frische Aktualisierung bitten könnte.",
          "location_refresh_pending": "Eine Anfrage zur Standortaktualisierung wartet bereits auf eine Antwort.",
          "location_refresh_cooldown": "Eine Standortaktualisierung wurde kürzlich bereits angefordert. RUBISE wartet, bevor es erneut fragt.",
          "location_refresh_no_timely_response": "Home Assistant hat den Aktualisierungsbefehl angenommen, aber im Zeitfenster für eine rechtzeitige Antwort wurde keine Tracker-Aktualisierung beobachtet.",
          "location_refresh_command_received_no_tracker_yet": "Das Telefon scheint den Aktualisierungsbefehl erhalten zu haben, aber Home Assistant hat noch keine frische Tracker-Aktualisierung empfangen.",
          "location_refresh_phone_ack_no_tracker_update": "Das Telefon scheint den Aktualisierungsbefehl erhalten zu haben, aber Home Assistant hat vor Ablauf des Zeitfensters für späte Antworten keine frische Tracker-Aktualisierung empfangen.",
          "location_refresh_no_phone_ack": "RUBISE konnte nicht bestätigen, dass das Telefon den Befehl zur Standortaktualisierung erhalten hat, und es wurde keine frische Tracker-Aktualisierung beobachtet.",
          "location_refresh_no_response": "Vor Ablauf des Zeitfensters für späte Antworten wurde keine frische Standortaktualisierung in Home Assistant beobachtet.",
          "location_refresh_no_response_final": "Vor Ablauf des Zeitfensters für späte Antworten wurde keine Tracker-Aktualisierung beobachtet.",
          "location_refresh_request_failed": "Home Assistant hat die Anfrage zur Standortaktualisierung der Companion-App abgelehnt.",
          "tracker_updated_after_refresh": "Home Assistant hat diesen Tracker nach der Aktualisierungsanfrage aktualisiert.",
          "tracker_updated_still_home": "Der Tracker wurde nach der Aktualisierungsanfrage aktualisiert und ist weiterhin zu Hause.",
          "tracker_updated_away": "Der Tracker wurde nach der Aktualisierungsanfrage aktualisiert und ist unterwegs. Für das Scharfschalten ist weiterhin ein normaler Wechsel von „Zu Hause“ zu „Unterwegs“ nötig.",
          "tracker_updated_unavailable": "Der Tracker wurde nach der Aktualisierungsanfrage aktualisiert, ist aber unbekannt oder nicht verfügbar.",
          "home_update_not_stale": "Die ausgewählte Aktualisierung „Zu Hause“ ist nicht alt genug, um eine Prüfung auf veraltetes „Zu Hause“ anzufordern.",
          "not_home": "Das ausgewählte Telefon oder die ausgewählte Person ist derzeit nicht zu Hause.",
          "companion_location_refresh_unavailable": "Der Adapter für die Standortaktualisierung der Companion-App ist nicht verfügbar.",
          "last_update_trigger_push_notification": "Die Companion-App hat einen Auslöser der Standortaktualisierung per Push-Benachrichtigung gemeldet.",
          "last_update_trigger_observed": "Der Sensor für den letzten Aktualisierungsauslöser der Companion-App hat sich nach der Aktualisierungsanfrage geändert.",
          "user_absent": "Pausiert, solange diese Person als abwesend markiert ist. Läuft von selbst weiter, wenn die Abwesenheit endet."
        },
        "map": {
          "title": "Vorschau der Zone „Zuhause“",
          "currentHomeZone": "Aktuelle Zone „Zuhause“",
          "radius": "Radius: {radius} m",
          "homeZoneNeedsAttention": "Die Zone „Zuhause“ braucht Aufmerksamkeit. RUBISE kann das Scharfschalten beim Abgang des Telefons erst sicher nutzen, wenn Home Assistant einen gültigen Standort und Radius für „Zuhause“ hat.",
          "liveLocationNote": "Live-Standorte werden nur in dieser Einrichtungsvorschau angezeigt und von RUBISE nicht gespeichert.",
          "coordinatesUnavailable": "Koordinaten nicht verfügbar. Dieser Tracker liefert derzeit nur den Zonenstatus.",
          "coordinatesUnavailableShort": "Kartenmarker nicht verfügbar: Dieser Tracker liefert nur den Zonenstatus.",
          "lastUpdated": "Zuletzt aktualisiert",
          "updatedSeconds": "Vor {seconds} s aktualisiert",
          "accuracy": "Genauigkeit +/- {meters} m",
          "diagnosticOnly": "Die Karte dient nur der Diagnose; für die Automatik bleibt der Entitätszustand in Home Assistant maßgeblich.",
          "markerAvailable": "Kartenvorschau verfügbar",
          "noSelectedTrackers": "Noch keine Tracker ausgewählt."
        },
        "test": {
          "safeReadiness": "Sicheren Bereitschaftstest ausführen",
          "simulateDeparture": "Abgang simulieren",
          "noAlarmActionPerformed": "Es wurde keine Alarmaktion ausgeführt.",
          "wouldRequest": "Der Test würde das Scharfschalten anfordern",
          "wouldNotRequest": "Der Test würde nicht scharf schalten",
          "simulationComplete": "Simulation abgeschlossen",
          "simulationWouldArm": "RUBISE würde {action} anfordern"
        },
        "setup": {
          "title": "Scharfschalten beim Abgang des Telefons einrichten",
          "subtitle": "RUBISE verwendet die Zone „Zuhause“ und die Anwesenheitsentitäten von Home Assistant. Es nutzt keinen externen Kartenanbieter und schaltet nie automatisch unscharf.",
          "homeBoundary": "1. Deine Grenze für „Zuhause“",
          "homeBoundaryIntro": "RUBISE legt keine eigene Kartengrenze an. Es verwendet Mittelpunkt und Radius der Zone „Zuhause“ von Home Assistant und beobachtet dann die konfigurierte Person oder das Telefon auf einen Wechsel von „Zu Hause“ zu „Unterwegs“.",
          "openZoneSettings": "Zoneneinstellungen von Home Assistant öffnen",
          "zoneSteps": {
            "openSettings": "Öffne die Einstellungen von Home Assistant.",
            "openZones": "Öffne „Bereiche, Beschriftungen & Zonen“.",
            "selectHome": "Wähle die Zone „Zuhause“.",
            "adjust": "Bearbeite bei Bedarf Kartenposition, GPS-Koordinaten oder Radius.",
            "save": "Speichere, kehre dann zu RUBISE zurück und aktualisiere diese Checkliste."
          },
          "phoneTracking": "2. Standortverfolgung des Telefons einrichten",
          "phoneTrackingIntro": "Für eine zuverlässige Abgangserkennung muss Home Assistant Standortaktualisierungen im Hintergrund vom Telefon erhalten.",
          "iphoneTitle": "iPhone / iPad",
          "iphoneInstall": "Installiere die Companion-App von Home Assistant und melde dich an.",
          "iphoneAlways": "Erlaube in den iOS-Einstellungen den Standortzugriff: Immer.",
          "iphonePrecise": "Lass „Genauer Standort“ aktiviert.",
          "androidTitle": "Android",
          "androidInstall": "Installiere die Companion-App von Home Assistant und melde dich an.",
          "androidAlways": "Erlaube den Standort jederzeit und lass die Standortdienste aktiviert.",
          "androidBackground": "Aktiviere in der Companion-App „Hintergrundstandort“ und „Zonenbasierte Verfolgung“.",
          "confirmTracker": "Prüfe, dass das Telefon in Home Assistant erscheint.",
          "mapPrivacy": "Das Scharfschalten beim Abgang kann den Zonenzustand Zu Hause/Unterwegs verwenden. Genaue Koordinaten werden nur für den Live-Marker der Einrichtungskarte benötigt.",
          "personSetup": "3. Eine Person in Home Assistant anlegen oder prüfen",
          "personIntro": "Eine Person in Home Assistant wird empfohlen, wenn ein Haushaltsmitglied mehr als einen Tracker hat. Für ein direktes Abgangsverhalten des Telefons kannst du auch einen bestimmten device_tracker wählen.",
          "openPeopleSettings": "Personen-Einstellungen von Home Assistant öffnen",
          "personCaution": "Hinweis: Wenn eine Person einen ortsfesten Tracker wie WLAN- oder Router-Anwesenheit enthält, hält Home Assistant diese Person möglicherweise länger bei „Zu Hause“, als es der GPS-Tracker des Telefons täte.",
          "createProfile": "4. Festlegen, wann RUBISE das Scharfschalten anfordern soll",
          "createProfileIntro": "Wähle die Auslöseart, die zu den Abläufen in deinem Haushalt passt.",
          "specificExample": "Die ausgewählte Person verlässt „Zu Hause“, die Karenzzeit läuft ab, dann fordert RUBISE Scharf (Abwesend) an. Andere Haushaltsmitglieder blockieren das nicht, es sei denn, sie wurden als Bedingungen „Nicht scharf schalten“ hinzugefügt.",
          "anyExample": "Die erste ausgewählte Person oder das erste ausgewählte Telefon, das „Zu Hause“ verlässt, kann das Profil starten.",
          "everyoneExample": "RUBISE wartet, bis alle Ausgewählten unterwegs sind, bevor die Karenzzeit beginnt.",
          "anyWarning": "Jede ausgewählte Person kann scharf schalten, während jemand anderes noch zu Hause ist. Mit Bedacht verwenden.",
          "safetyBehavior": "5. Was geschieht, nachdem ein Telefon gegangen ist",
          "lifecycle": "Telefon ist zu Hause → Telefon verlässt die Zone „Zuhause“ von Home Assistant → Karenzzeit beginnt → RUBISE prüft die Sicherheitsbedingungen → RUBISE fordert einmal das normale Scharfschalten an.",
          "graceExplanation": "Karenzzeit: wartet vor dem Scharfschalten, damit ein kurzer Ausflug außerhalb der Zone oder eine schnelle Rückkehr den Alarm nicht scharf schaltet. Die optionale Prüfung auf veraltetes „Zu Hause“ kann ein kompatibles Telefon mit der Companion-App um eine frische Aktualisierung bitten, aber nur ein echter Wechsel von „Zu Hause“ zu „Unterwegs“ kann das Scharfschalten starten.",
          "alreadyArmedProtection": "Schutz bei bereits scharfem Alarm: RUBISE fordert das automatische Scharfschalten nur an, solange der Alarm unscharf ist.",
          "manualDisarmProtection": "Schutz nach manuellem Unscharfschalten: Nach dem automatischen Scharfschalten beim Abgang verhindert ein manuelles Unscharfschalten einen weiteren Versuch, bis die Person wieder nach Hause kommt und erneut geht.",
          "safeTest": "6. Vor dem echten Scharfschalten testen",
          "realWorldTest": "Kontrollierter Test in der Praxis",
          "realSteps": {
            "enableAfterSafe": "Aktiviere die Funktion erst, wenn die sicheren Tests bestanden sind.",
            "shortGrace": "Stelle eine kurze vorübergehende Karenzzeit ein, etwa 1 Minute.",
            "disarmed": "Stelle sicher, dass der Alarm unscharf ist und du ihn normal unscharf schalten kannst.",
            "leave": "Verlasse die Zone „Zuhause“ mit dem ausgewählten Telefon.",
            "confirm": "Warte außerhalb der Zone „Zuhause“, bis die Karenzzeit abgelaufen ist, und prüfe, dass RUBISE den ausgewählten Scharfschaltmodus anfordert.",
            "disarm": "Kehre zurück oder nutze ein autorisiertes manuelles Zugangsmedium, um unscharf zu schalten.",
            "noSecondArm": "Prüfe, dass keine zweite automatische Scharfschalt-Anforderung erfolgt, solange das Telefon unterwegs bleibt."
          },
          "realCaution": "Führe keinen echten Abgangstest durch, wenn jemand vom Scharfschalten des Alarms überrascht werden könnte.",
          "troubleshooting": "7. Häufige Probleme",
          "reliabilityRefresh": "Die optionale Prüfung auf veraltetes „Zu Hause“ kann ein kompatibles Telefon mit der Companion-App um eine frische Aktualisierung bitten, wenn es scheinbar bei „Zu Hause“ hängt. Eine Antwort auf die Aktualisierung schaltet den Alarm nie von selbst scharf.",
          "androidPrecise": "Lass den genauen Standort aktiviert.",
          "androidSingleAccurate": "Aktiviere den Sensor „Single Accurate Location“ und vermeide eine zu strenge Genauigkeitsanforderung.",
          "androidNotifications": "Erlaube Benachrichtigungen, damit der stille Befehl zur Standortaktualisierung die App erreichen kann.",
          "androidBattery": "Deaktiviere die Akkuoptimierung für die App von Home Assistant oder stelle sie auf „Unbeschränkt“.",
          "androidBackgroundData": "Erlaube der App von Home Assistant mobile Daten im Hintergrund.",
          "androidChecklist": "Android-Checkliste",
          "iosChecklist": "Checkliste für iPhone / iPad",
          "iosBackgroundRefresh": "Lass die Hintergrundaktualisierung der App aktiviert, wo verfügbar.",
          "iosNotifications": "Erlaube Benachrichtigungen der App von Home Assistant.",
          "remoteAccess": "Prüfe, dass der Fernzugriff auf Home Assistant auch außerhalb des WLANs funktioniert.",
          "remoteAccessWarning": "Wenn Aktualisierungen im WLAN funktionieren, aber nicht außerhalb, prüfe die externe URL der Companion-App, Home Assistant Cloud oder den Fernzugriff, die Berechtigung für mobile Daten und die TLS/SSL-Verbindung.",
          "refreshTroubleshooting": "Warum es nicht klappen kann",
          "refreshTroubleshootingIntro": "RUBISE kann die Companion-App bitten, eine Standortaktualisierung anzufordern. Telefon, Betriebssystem, Netzwerk und App-Berechtigungen können die Aktualisierung dennoch verweigern, verzögern oder überspringen. RUBISE handelt erst, nachdem Home Assistant einen frischen Tracker-Zustand erhalten hat.",
          "refreshTarget": "Ziel des Aktualisierungsbefehls",
          "refreshTargetUnavailable": "Für dieses Profil wurde derzeit kein kompatibles Notify-Ziel der Companion-App ermittelt.",
          "refreshWatchedEntities": "Beobachtete Tracker-Antwort",
          "refreshWatchedUnavailable": "Es wurde noch kein Tracker ermittelt, der Aktualisierungen unterstützt.",
          "directServiceIntro": "Um zu prüfen, ob die Companion-App von Home Assistant selbst antwortet, führe dies in Home Assistant unter Entwicklerwerkzeuge → Aktionen aus:",
          "directServiceAfter": "Prüfe danach, ob sich der Device Tracker aktualisiert, der letzte Aktualisierungsauslöser der Companion-App auf „Push Notification“ wechselt und das Telefon Home Assistant auch außerhalb des WLANs erreichen kann.",
          "directServiceNeedsProfile": "Lege ein Profil an oder wähle eines, um einen genauen Dienstaufruf in Home Assistant für sein mobiles Ziel zu erzeugen."
        },
        "troubleshooting": {
          "phoneNeverLeaves": {
            "title": "Telefon verlässt „Zu Hause“ nie",
            "body": "Prüfe die Berechtigung für den Standort im Hintergrund, die Standortverfolgung der Companion-App, unter Android die zonenbasierte Verfolgung, unter iPhone „Immer“ und „Genauer Standort“, die ausgewählte Entität und ob Home Assistant Aktualisierungen erhält, während das Telefon unterwegs ist."
          },
          "markerMissing": {
            "title": "Telefonmarker erscheint nicht auf der Karte",
            "body": "Der Tracker sendet möglicherweise nur Zonennamen statt genauer Koordinaten. Das Scharfschalten beim Abgang kann trotzdem den Zustand Zu Hause/Unterwegs verwenden."
          },
          "personStaysHome": {
            "title": "Person bleibt „Zu Hause“, nachdem das Telefon gegangen ist",
            "body": "Die Person verwendet möglicherweise einen ortsfesten Tracker wie WLAN, Bluetooth oder Router-Anwesenheit. Wähle für ein telefonspezifisches Abgangsverhalten direkt den device_tracker des Telefons."
          },
          "needsAttention": {
            "title": "Profil zeigt „Braucht Aufmerksamkeit“",
            "body": "Öffne die Statusdetails des Profils. RUBISE sollte das genaue Problem anzeigen, etwa fehlende Entität, nicht verfügbare Entität, veraltete Aktualisierung, fehlende Zone „Zuhause“, ungültige Bedingung oder einen Alarmzustand, der nicht zulässig ist."
          },
          "didNotArm": {
            "title": "Es hat nicht scharf geschaltet",
            "body": "Prüfe, dass nach dem Start von RUBISE ein echter Wechsel von „Zu Hause“ zu „Unterwegs“ stattfand, die Karenzzeit abgelaufen ist, der Alarm unscharf war, keine Bedingung „Nicht scharf schalten“ zutraf, die Standortdaten aktuell waren und der ausgewählte Modus die normalen Scharfschalt-Prüfungen bestanden hat."
          }
        },
        "liveMap": {
          "action": "Live-Standorttest",
          "actionShort": "Live-Test",
          "openForProfile": "Live-Standorttest für dieses Profil öffnen",
          "title": "Live-Test der Zone „Zuhause“",
          "description": "Prüfe die Zone „Zuhause“ von Home Assistant und die Live-Standorte der Geräte, die beim Scharfschalten beim Abgang des Telefons verwendet werden.",
          "safetyNote": "Dies ist nur eine Live-Diagnoseansicht. Sie ändert nie den Alarmzustand, und RUBISE speichert keinen Standortverlauf.",
          "trackedOnly": "Nur verfolgte Geräte",
          "allLocationDevices": "Alle HA-Geräte mit Standortfunktion",
          "deviceScope": "Umfang der Standortgeräte",
          "homeZone": "Zone „Zuhause“",
          "devices": "Geräte und Verfolgungsstatus",
          "available": "Verfügbar",
          "unavailable": "Nicht verfügbar",
          "needsAttention": "Braucht Aufmerksamkeit",
          "radius": "Radius",
          "sourceHomeAssistant": "Quelle: Home Assistant",
          "centerConfigured": "Mittelpunkt konfiguriert",
          "coordinatesHidden": "Koordinaten sind in der RUBISE-Diagnose verborgen.",
          "homeZoneNeedsAttention": "Home Assistant hat keinen nutzbaren Standort und Radius für die Zone „Zuhause“ bereitgestellt.",
          "liveDiagnosticOnly": "Nur Live-Diagnose",
          "diagnosticOnly": "Nur visuelle Diagnose. Der Entitätszustand in Home Assistant bleibt für das Scharfschalten beim Abgang maßgeblich.",
          "coordinatesAvailable": "Koordinaten verfügbar",
          "coordinatesUnavailable": "Koordinaten nicht verfügbar",
          "mapPreviewLimited": "Kartenvorschau eingeschränkt",
          "nativeRendererUnavailable": "Native Kartendarstellung nicht verfügbar",
          "fallbackDiagram": "Diagramm zur Lage der Zone „Zuhause“",
          "retryRenderer": "Kartendarstellung erneut versuchen",
          "copySafeDiagnostics": "Sichere Diagnose kopieren",
          "copied": "Kopiert",
          "refreshState": "Live-Status aktualisieren",
          "profileSelector": "Testprofil",
          "allProfiles": "Alle Profile",
          "trackedByRubise": "Von RUBISE verfolgt",
          "trackedByProfile": "Verfolgt von {profile}",
          "diagnosticsOnly": "Nur Diagnose",
          "lastUpdated": "Zuletzt aktualisiert",
          "updatedSeconds": "Vor {seconds} s aktualisiert",
          "updatedMinutes": "Vor {minutes} Min. aktualisiert",
          "updatedHours": "Vor {hours} Std. aktualisiert",
          "updatedDays": "Vor {days} Tagen aktualisiert",
          "unknownAge": "Letzte Aktualisierung unbekannt",
          "accuracy": "Genauigkeit +/- {meters} m",
          "notStored": "Live-Standorte werden nur in dieser Einrichtungsvorschau angezeigt und von RUBISE nicht gespeichert.",
          "noProfiles": "Es sind noch keine aktivierten Profile für den Telefon-Abgang konfiguriert.",
          "noEntities": "Für diese Auswahl sind keine Entitäten mit Standortfunktion sichtbar.",
          "noMarkerExplanation": "Das Scharfschalten beim Abgang kann weiterhin den Zustand Zu Hause/Unterwegs verwenden, aber es ist kein Live-Marker verfügbar.",
          "visualOnly": "Diagnosediagramm",
          "insideVisual": "Visuell innerhalb der Zone „Zuhause“",
          "outsideVisual": "Visuell außerhalb der Zone „Zuhause“",
          "mapUnavailable": "Kartenvorschau nicht verfügbar. Das Scharfschalten beim Abgang des Telefons bleibt davon unberührt.",
          "diagnosticListAvailable": "Die Live-Diagnoseliste ist weiterhin verfügbar, und es wird keine Alarmaktion ausgeführt.",
          "readinessResult": "Bereitschaft",
          "simulationResult": "Abgangssimulation",
          "unnamedProfile": "Profil ohne Namen",
          "stale": "Veraltet",
          "states": {
            "home": "Zu Hause",
            "not_home": "Unterwegs",
            "away": "Unterwegs",
            "unknown": "Unbekannt",
            "unavailable": "Nicht verfügbar",
            "namedZone": "{state}"
          },
          "historicalSnapshot": "Verlaufs-Schnappschuss",
          "historicalDiagnosticSnapshot": "Diagnose-Schnappschuss aus dem Verlauf. Der Live-Zustand in Home Assistant bleibt maßgeblich.",
          "takeoverPending": "Dieses Gerät hat am {{time}} bestätigt, dass sich ein anderer Benutzer von Home Assistant erneut verbunden hat. Es wurde keine Berechtigung übertragen. Prüfe das Konto und widerrufe diese Registrierung, wenn die Änderung nicht erwartet war.",
          "orphanedTransport": "Der ersetzte Mobile-App-Transport von Home Assistant konnte nicht automatisch gelöscht werden. Er hat keine RUBISE-Berechtigung; entferne den alten Geräteeintrag in Home Assistant bei Gelegenheit.",
          "denyRoleRequest": "Rollenanfrage ablehnen",
          "roleRequestPending": "Angeforderte Rolle: {{role}}. Alarmsteuerungen sind pausiert, bis diese Anfrage in der Geräteeinrichtung geklärt ist.",
          "denyRoleConfirm": "Anfrage für {{role}} ablehnen? Die aktuell genehmigte Rolle und die Geräteregistrierung bleiben erhalten."
        },
        "graceRadiusSummary": "+ {distance} {unit} Kartenpuffer",
        "units": {
          "meters": "Meter",
          "feet": "Fuß",
          "metersShort": "m",
          "feetShort": "ft"
        },
        "behavior": {
          "autoArm": "Automatisch scharf schalten",
          "quickArmPrompt": "Schnell-Scharfschalten-Benachrichtigung senden",
          "monitorOnly": "Nur überwachen",
          "help": "Lege fest, was geschieht, nachdem die Karenzzeit beim Abgang abgelaufen ist und alle Sicherheitsprüfungen bestanden sind."
        },
        "noNotificationDestination": "Es sind noch keine Benachrichtigungsgeräte konfiguriert.",
        "quickArm": {
          "title": "Benachrichtigung zum Schnell-Scharfschalten",
          "description": "Sendet der gehenden Person eine Benachrichtigung mit Taste, statt automatisch scharf zu schalten.",
          "requirePin": "PIN verlangen",
          "noPin": "Keine PIN verlangen",
          "noPinWarning": "Schnell-Scharfschalten ohne PIN erlaubt diesem Gerät, den ausgewählten Scharfschaltmodus ohne PIN-Eingabe anzufordern. Verwende es nur auf einem vertrauenswürdigen persönlichen Gerät.",
          "noPinAck": "Ich verstehe, dass dieses vertrauenswürdige Gerät während des aktuellen Abgangsvorgangs diesen Scharfschaltmodus ohne PIN anfordern kann."
        },
        "confirmation": {
          "title": "Bestätigung des Scharfschaltens",
          "description": "Lege fest, wer das Ergebnis erhält, nachdem eine Scharfschalt-Anforderung beim Abgang erfolgreich war oder blockiert wurde.",
          "phoneArmingDevices": "Alle Telefone mit Telefon-Scharfschalten",
          "initiatorOnly": "Nur das Abgangs- oder auslösende Gerät",
          "initiatorPlusSelected": "Abgangs- oder auslösendes Gerät plus ausgewählte Empfänger",
          "selectedRecipients": "Nur ausgewählte Empfänger",
          "allEnabledDevices": "Alle aktivierten Benachrichtigungsgeräte"
        },
        "blockedRoute": {
          "off": "Aus",
          "initiatorOnly": "Nur das Abgangs- oder auslösende Gerät",
          "fallback": "Ausgewählte Ersatzempfänger"
        },
        "notificationRouting": {
          "title": "Weiterleitung der Benachrichtigungen",
          "description": "Lege fest, wohin RUBISE die Abfragen zum Schnell-Scharfschalten und die Ergebnisse des Scharfschaltens beim Abgang für dieses Profil sendet.",
          "required": "Dieses Profil braucht ein Benachrichtigungsziel, bevor es aktiviert werden kann.",
          "help": "Profile für automatisches Scharfschalten und Schnell-Scharfschalten benachrichtigen immer das betroffene Abgangsgerät oder die ausgewählte Route. Profile nur zur Überwachung können stumm bleiben.",
          "enabledDevices": "aktivierte Geräte"
        },
        "reliability": {
          "title": "Zuverlässigkeit des Standorts",
          "description": "Optionale Prüfungen für Telefone, die scheinbar bei „Zu Hause“ hängen, weil Home Assistant keine aktuelle Aktualisierung erhalten hat. Diese Prüfungen schalten nie von selbst scharf.",
          "summary": "Prüfung auf Veralten nach {minutes} Min.",
          "staleHomeVerification": "Veraltete „Zu Hause“-Aktualisierungen prüfen",
          "staleHomeHelp": "Wenn das ausgewählte Telefon weiterhin „Zu Hause“ ist, sich aber nicht kürzlich aktualisiert hat, kann RUBISE ein kompatibles Gerät der Companion-App um eine frische Standortaktualisierung bitten.",
          "maxHomeAgeMinutes": "Maximales Alter der Aktualisierung „Zu Hause“ (Minuten)",
          "minRefreshIntervalMinutes": "Mindestabstand zwischen Aktualisierungen (Minuten)",
          "responseWindowSeconds": "Antwortfenster (Sekunden)",
          "lateWindowMinutes": "Fenster für späte Antworten (Minuten)",
          "wifiHint": "WLAN-Trennung als Hinweis für eine Aktualisierung verwenden",
          "wifiHintHelp": "Nur ein optionaler Hinweis. Ein Wechsel des WLAN-Zustands kann eine frische Aktualisierung des Telefons anfordern, zählt aber nie als Abgang.",
          "wifiStatusEntity": "Entität für den WLAN-Status",
          "wifiHintNotice": "Verwende einen Binärsensor oder Helfer, der den WLAN-Verbindungszustand abbildet. Er ist nie ein Auslöser zum Scharfschalten.",
          "notifyOnStale": "Benachrichtigen, wenn die Aktualisierung „Zu Hause“ veraltet",
          "notifyOnRefreshFailure": "Benachrichtigen, wenn eine Aktualisierungsanfrage fehlschlägt",
          "notifyOnRecovery": "Benachrichtigen, wenn sich ein veralteter Tracker erholt",
          "requestLocationUpdate": "Standortaktualisierung des Telefons anfordern",
          "testAction": "Zuverlässigkeit testen",
          "testResult": "Zuverlässigkeitstest",
          "refreshResult": "Anfrage zur Standortaktualisierung",
          "refreshRequested": "Standortaktualisierung der Companion-App angefordert. Es wird bis zu {seconds} s auf eine rechtzeitige Tracker-Aktualisierung gewartet; späte Antworten werden danach weiterhin zugeordnet.",
          "diagnosticOnly": "Das Ergebnis einer Aktualisierung dient nur der Diagnose. Das Scharfschalten erfordert weiterhin einen normalen Wechsel von „Zu Hause“ zu „Unterwegs“.",
          "fullTestAction": "Vollständigen Test der Standortaktualisierung der Companion-App ausführen",
          "fullTestRunning": "Der vollständige Aktualisierungstest läuft. Er kann bis zu {seconds} s auf eine rechtzeitige Tracker-Antwort warten.",
          "target": "Ziel: {target}",
          "commandLabel": "Befehl: {command}",
          "stagePreflight": "Vorabprüfung",
          "stageNotify": "Aufruf des Notify-Dienstes",
          "stageReceipt": "Companion-Empfang",
          "stageUpdateTrigger": "Letzter Aktualisierungsauslöser",
          "stageTracker": "Tracker-Aktualisierung",
          "stageResult": "Ergebnis",
          "stagePassed": "Bestanden",
          "notifyAccepted": "Von Home Assistant über {service} angenommen.",
          "receiptRequested": "Empfangsbestätigung angefordert. Der Benachrichtigungsverlauf zeigt, ob ein Empfangsereignis der Companion-App zu diesem Befehl passte.",
          "receiptNotRequested": "Für dieses Ziel wurde keine Empfangsbestätigung angefordert.",
          "triggerEntitiesWatched": "{count} mögliche(r) Sensor(en) für den letzten Aktualisierungsauslöser überwacht.",
          "triggerUnavailable": "Diesem Profil ist kein Sensor für den letzten Aktualisierungsauslöser der Companion-App sicher zugeordnet.",
          "trackerTimely": "Der Tracker hat sich nach {seconds} s innerhalb des rechtzeitigen Fensters aktualisiert.",
          "trackerLate": "Der Tracker hat sich nach {seconds} s verspätet aktualisiert.",
          "noTimelyResponse": "Innerhalb von {seconds} s wurde keine Tracker-Aktualisierung beobachtet. Späte Antworten werden weiterhin überwacht.",
          "noResponse": "Vor Ablauf des späten Antwortfensters von {minutes} Minuten wurde keine Tracker-Aktualisierung beobachtet.",
          "waitingForTracker": "Es wird bis zu {seconds} s auf eine rechtzeitige Tracker-Aktualisierung gewartet.",
          "watchedTrackers": "Überwachte Entitäten für Tracker-Antworten: {entities}"
        },
        "history": {
          "title": "Aktivitätsverlauf beim Abgang des Telefons",
          "description": "Letzte Entscheidungen beim Scharfschalten beim Abgang des Telefons, Tracker-Aktualisierungen, Aktualisierungsanfragen, Karenzzeiten und Scharfschalt-Ergebnisse. Dieses Protokoll dient nur der Diagnose und steuert das Scharfschalten nie.",
          "unavailable": "Der Aktivitätsverlauf beim Abgang des Telefons ist vorübergehend nicht verfügbar.",
          "capacityWarning": "Ältere Aktivitätseinträge zum Abgang des Telefons wurden bereinigt, weil die Sicherheitsgrenze erreicht wurde.",
          "retention": "Aufbewahrung",
          "retentionHelp": "Einträge werden nach der gewählten Aufbewahrungsdauer automatisch bereinigt.",
          "days": "{count} Tag(e)",
          "coordinatePolicy": "Koordinaten-Schnappschüsse",
          "coordinatePolicyHelp": "Standard ist „keine“. Ungefähre und genaue Schnappschüsse sind optionale Daten zur Fehlersuche und werden nie in der gesammelten Verlaufsansicht, in Benachrichtigungen oder Protokollen angezeigt.",
          "detailedUpdates": "Detaillierte Tracker-Aktualisierungen aufzeichnen",
          "detailedUpdatesHelp": "Wenn aktiviert, werden aussagekräftige Beobachtungen von Tracker-Aktualisierungen zusätzlich zur Zusammenfassung der Aktivität aufbewahrt.",
          "coordinateScope": "Umfang der Koordinatenerfassung",
          "profileSection": "Aktivitätsverlauf",
          "profileSectionHelp": "Wähle, ob dieses Profil zusätzliche Tracker-Aktualisierungen aufzeichnet oder die globale Richtlinie für Koordinaten-Schnappschüsse überschreibt.",
          "profileDetailedUpdates": "Detaillierte Aktualisierungen für dieses Profil aufzeichnen",
          "profileDetailedUpdatesHelp": "Nutze das bei der Fehlersuche an einem Telefon oder einer Person, ohne die detaillierte Erfassung für jedes Profil zu aktivieren.",
          "profileCoordinatePolicy": "Richtlinie für Koordinaten-Schnappschüsse des Profils",
          "profileCoordinatePolicyHelp": "„Global“ verwendet die systemweite Einstellung des Aktivitätsverlaufs beim Abgang des Telefons.",
          "clearConfirm": "Aktivitätsverlauf beim Abgang des Telefons leeren? Alarmverlauf, Benachrichtigungsverlauf und Profileinstellungen bleiben unberührt.",
          "retry": "Erneut versuchen",
          "downloadSnapshot": "Verlaufs-Schnappschuss herunterladen",
          "downloadSnapshotFailed": "Der Schnappschuss des Aktivitätsverlaufs beim Abgang des Telefons konnte nicht heruntergeladen werden.",
          "downloadSnapshotPrivacy": "Dieser Diagnose-Schnappschuss enthält nur die sichere gesammelte Verlaufsansicht. Genaue Koordinaten, PINs, Tags, Zugangsdaten, Benachrichtigungs-Token und rohe Tracker-Daten sind nicht enthalten.",
          "clear": "Aktivitätsverlauf leeren",
          "loadMore": "Mehr laden",
          "noRecords": "Keine Aktivitätseinträge zum Abgang des Telefons passen zu dieser Ansicht.",
          "unknownProfile": "Unbekanntes Profil",
          "noReason": "Es wurde kein weiterer Grund aufgezeichnet.",
          "coordinatesStored": "Koordinaten-Schnappschuss gespeichert",
          "coordinatesHidden": "Kein Koordinaten-Schnappschuss",
          "coordinatesHiddenHelp": "Koordinaten sind für diesen Eintrag deaktiviert, von Home Assistant nicht verfügbar oder durch die Richtlinie verborgen.",
          "coordinateSnapshotVisible": "Der Koordinaten-Schnappschuss ist nur in dieser Detailansicht sichtbar, weil er ausdrücklich aktiviert wurde.",
          "ranges": {
            "1": "Letzte 24 Stunden",
            "7": "Letzte 7 Tage",
            "30": "Letzte 30 Tage",
            "90": "Letzte 90 Tage"
          },
          "filters": {
            "timeRange": "Zeitraum",
            "profile": "Profil",
            "entity": "Person oder Tracker",
            "category": "Kategorie",
            "outcome": "Ergebnis",
            "detailLevel": "Detailgrad",
            "coordinates": "Koordinaten",
            "allProfiles": "Alle Profile",
            "allEntities": "Alle Personen und Tracker",
            "allCategories": "Alle Kategorien",
            "allOutcomes": "Alle Ergebnisse",
            "allDetails": "Zusammenfassung und Details",
            "allCoordinates": "Alle Koordinatenzustände",
            "withCoordinates": "Mit Koordinaten-Schnappschuss",
            "withoutCoordinates": "Ohne Koordinaten-Schnappschuss",
            "clear": "Filter zurücksetzen"
          },
          "summary": {
            "total": "{count} gesamt",
            "success": "{count} erfolgreich",
            "failure": "{count} fehlgeschlagen",
            "blocked": "{count} blockiert",
            "cancelled": "{count} abgebrochen",
            "with_coordinates": "{count} mit Koordinaten"
          },
          "categories": {
            "tracker": "Tracker",
            "refresh": "Standortaktualisierung",
            "episode": "Abgangsvorgang",
            "grace": "Karenzzeit",
            "arm": "Scharfschalten",
            "quick_arm": "Schnell-Scharfschalten",
            "profile": "Profil",
            "system": "System"
          },
          "outcomes": {
            "success": "Erfolgreich",
            "failure": "Fehlgeschlagen",
            "blocked": "Blockiert",
            "skipped": "Übersprungen",
            "cancelled": "Abgebrochen",
            "info": "Info",
            "pending": "Ausstehend",
            "no_timely_response": "Keine rechtzeitige Antwort",
            "no_response": "Keine Antwort"
          },
          "detailLevels": {
            "summary": "Zusammenfassung",
            "detailed": "Detailliert"
          },
          "coordinatePolicies": {
            "global": "Globale Einstellung verwenden",
            "none": "Koordinaten nicht speichern",
            "approximate": "Ungefähre Schnappschüsse speichern",
            "exact": "Genaue Schnappschüsse speichern"
          },
          "coordinateScopes": {
            "significant": "Nur wichtige Ereignisse",
            "detailed": "Zusammenfassung und detaillierte Aktualisierungen"
          },
          "events": {
            "tracker_state_changed": "Tracker-Zustand geändert",
            "tracker_update_observed": "Tracker-Aktualisierung beobachtet",
            "tracker_stale_detected": "Tracker ist veraltet",
            "tracker_recovered": "Tracker hat sich erholt",
            "wifi_hint_detected": "WLAN-Hinweis auf Abgang erkannt",
            "wifi_hint_ignored": "WLAN-Hinweis auf Abgang ignoriert",
            "location_refresh_planned": "Standortaktualisierung geplant",
            "location_refresh_preflight_blocked": "Vorabprüfung der Standortaktualisierung blockiert",
            "location_refresh_requested": "Standortaktualisierung angefordert",
            "location_refresh_accepted": "Standortaktualisierung angenommen",
            "location_refresh_failed": "Standortaktualisierung fehlgeschlagen",
            "location_refresh_receipt_confirmed": "Empfang der Standortaktualisierung bestätigt",
            "location_refresh_command_accepted": "Befehl zur Standortaktualisierung angenommen",
            "location_refresh_command_failed": "Befehl zur Standortaktualisierung fehlgeschlagen",
            "location_refresh_update_trigger_observed": "Auslöser der Standortaktualisierung beobachtet",
            "location_refresh_tracker_response_timely": "Rechtzeitige Tracker-Antwort beobachtet",
            "location_refresh_tracker_response_late": "Späte Tracker-Antwort beobachtet",
            "location_refresh_no_timely_response": "Keine rechtzeitige Antwort",
            "location_refresh_command_received_no_tracker_yet": "Befehl empfangen, Warten auf Tracker",
            "location_refresh_phone_ack_no_tracker_update": "Telefon hat bestätigt, aber der Tracker hat sich nicht aktualisiert",
            "location_refresh_no_phone_ack": "Keine Bestätigung vom Telefon",
            "location_refresh_no_response_final": "Keine Antwort vor Ablauf des späten Zeitfensters",
            "location_refresh_paused_alarm_not_disarmed": "Standortaktualisierung pausiert, weil der Alarm nicht unscharf ist",
            "location_refresh_response_fresh": "Frische Standortaktualisierung beobachtet",
            "location_refresh_response_late": "Späte Standortaktualisierung beobachtet",
            "location_refresh_no_response": "Keine Antwort auf die Standortaktualisierung",
            "departure_episode_started": "Abgangsvorgang gestartet",
            "departure_grace_started": "Karenzzeit beim Abgang gestartet",
            "departure_grace_cancelled": "Karenzzeit beim Abgang abgebrochen",
            "departure_grace_completed": "Karenzzeit beim Abgang abgeschlossen",
            "quick_arm_prompt_sent": "Schnell-Scharf-Abfrage gesendet",
            "quick_arm_action_used": "Schnell-Scharf-Aktion genutzt",
            "auto_arm_requested": "Automatisches Scharfschalten angefordert",
            "arm_request_accepted": "Scharfschalt-Anforderung angenommen",
            "arm_request_blocked": "Scharfschalt-Anforderung blockiert",
            "arm_request_failed": "Scharfschalten fehlgeschlagen",
            "arm_request_skipped_already_armed": "Scharfschalt-Anforderung übersprungen, weil der Alarm bereits scharf war",
            "profile_paused": "Profil pausiert",
            "profile_resumed": "Profil fortgesetzt",
            "profile_needs_attention": "Profil braucht Aufmerksamkeit",
            "history_capacity_cleanup": "Bereinigung wegen Verlaufskapazität"
          },
          "detailTitle": "Details zur Aktivität beim Abgang des Telefons",
          "detail": {
            "event": "Ereignis",
            "time": "Zeit",
            "outcome": "Ergebnis",
            "profile": "Profil",
            "entity": "Person oder Tracker",
            "state": "Zustandsänderung",
            "category": "Kategorie",
            "detailLevel": "Detailgrad",
            "reason": "Grund",
            "coordinates": "Koordinaten-Schnappschuss",
            "safeSummaryParams": "Sichere Zusammenfassungsdaten",
            "safeDiagnostics": "Sichere Diagnose",
            "privacyNote": "Diese Detailansicht speichert nie PINs, Tags, Zugangsdaten, Benachrichtigungs-Token oder rohe Tracker-Daten. Koordinaten-Schnappschüsse erscheinen nur, wenn sie ausdrücklich aktiviert wurden."
          },
          "disabledNotice": "Der Aktivitätsverlauf beim Abgang des Telefons ist pausiert. Das Scharfschalten beim Abgang funktioniert weiterhin normal, aber neue Diagnoseaktivität wird nicht aufgezeichnet.",
          "enabled": "Aktivitätsverlauf beim Abgang des Telefons aufzeichnen",
          "enabledHelp": "Führt einen kurzen Diagnoseverlauf zu Anwesenheitsänderungen, Aktualisierungsanfragen, Karenzzeiten und Ergebnissen des Scharfschaltens beim Abgang.",
          "longRetentionConfirm": "Eine lange Aufbewahrung kann Gewohnheiten des Haushalts offenlegen und den Speicher schnell wachsen lassen. Mit dieser Aufbewahrungsdauer fortfahren?",
          "exactCoordinatesConfirm": "Genaue Standort-Schnappschüsse können Bewegungsmuster des Haushalts offenlegen und werden bis zur Bereinigung lokal gespeichert. Speicherung genauer Koordinaten aktivieren?",
          "viewOnMap": "Auf der Testkarte der Zone „Zuhause“ ansehen",
          "open": "Aktivitätsverlauf öffnen",
          "modalTitle": "Aktivitätsverlauf beim Abgang des Telefons",
          "modalDescription": "Sieh dir letzte Tracker-Aktualisierungen, Aktualisierungsanfragen, Karenzzeiten und Ergebnisse des Scharfschaltens beim Abgang an, ohne das vollständige Protokoll auf der Hauptseite zu laden.",
          "settings": "Verlaufseinstellungen",
          "advancedFilters": "Filter",
          "calendarView": "Kalenderansicht",
          "monthPrevious": "Vorheriger Monat",
          "monthNext": "Nächster Monat",
          "calendarUnavailable": "Die Kalenderansicht ist vorübergehend nicht verfügbar.",
          "coordinateMarker": "{count} Standort",
          "selectedDay": "Ausgewählter Tag: {day}",
          "noActivityForDay": "Für diesen Tag wurde keine Aktivität beim Abgang des Telefons aufgezeichnet.",
          "lastActivity": "Letzte Aktivität",
          "noRecentActivity": "Keine aktuelle Aktivität",
          "viewActivity": "Aktivität ansehen",
          "closeDetail": "Details schließen",
          "weekdays": {
            "sun": "So",
            "mon": "Mo",
            "tue": "Di",
            "wed": "Mi",
            "thu": "Do",
            "fri": "Fr",
            "sat": "Sa"
          }
        },
        "warning": {
          "title": "Der Standort des Telefons kann verzögert sein",
          "body": "Das Scharfschalten beim Abgang des Telefons hängt von den Anwesenheitsaktualisierungen in Home Assistant ab. Telefone können GPS-Aktualisierungen im Hintergrund wegen Akku, mobiler Daten, Betriebssystem oder Einschränkungen der Companion-App verzögern. Teste diese Funktion mit deinem eigenen Telefon, bevor du dich darauf verlässt.",
          "learnMore": "Anleitung zu Einrichtung und Test öffnen",
          "dismissForever": "Dauerhaft ausblenden",
          "dismissConfirmBody": "Diese Zuverlässigkeitswarnung zum Scharfschalten beim Abgang des Telefons ausblenden? Du kannst sie unter System > UI-Einstellungen wieder anzeigen."
        },
        "departureSystem": {
          "peerRefresh": "Andere Telefone nach einem frischen Standort fragen, wenn jemand geht",
          "peerRefreshHelp": "Das Scharfschalten wartet nach der Karenzzeit bis zu 60 Sekunden auf ihre Antworten. Telefone mit ausgeschalteten Standortaktualisierungen werden nie gefragt.",
          "state": {
            "home": "Zu Hause",
            "away": "Unterwegs",
            "unknown": "Unbekannt",
            "absent": "Abwesend"
          },
          "unknownPhone": "einem Telefon",
          "wifiModes": {
            "wifi_only": "Nur WLAN",
            "wifi_or_location": "WLAN oder Standort",
            "wifi_and_location": "WLAN und Standort (am sichersten)"
          },
          "householdTitle": "Haushaltsprüfung",
          "reportingZones": "Nur Zonenaktualisierungen",
          "createdOn": "Erstellt auf {name}",
          "reportingOff": "Standortaktualisierungen aus",
          "exempt": "Ignoriert die Haushaltsprüfung",
          "extraPeople": "Diese Personen ebenfalls zählen:",
          "reportingInterval": "Aktualisierung alle {minutes} Min.",
          "homeNetworks": "{count} WLAN-Netzwerke zu Hause",
          "departureGrace": "Abgangsbereich: {meters} m",
          "wifiArming": "Scharf per WLAN",
          "exemptLabel": "Auch scharf schalten, wenn andere zu Hause sind",
          "wifiGrace": "Minuten außerhalb des WLANs zu Hause",
          "unknownAsHome": "Mitglieder mit unbekanntem Standort als zu Hause zählen",
          "wifiOnlyAckRequired": "Bestätige die Warnung zu „Nur WLAN“, bevor du speicherst.",
          "exemptAckRequired": "Bestätige die Warnung zur Haushaltsprüfung, bevor du speicherst.",
          "wifiOnlyAck": "Ich verstehe das Risiko, allein aufgrund des WLANs scharf zu schalten",
          "exemptAck": "Ich verstehe, dass diese Regel den Alarm scharf schalten kann, während Personen im Haus sind",
          "unknownAsHomeWarning": "Wenn das eingeschaltet ist, blockiert ein ausgeschaltetes oder offline befindliches Telefon jede Abgangsregel.",
          "exemptHelp": "Überspringt die Haushaltsprüfung für diese Regel. Verwende das nur für die Modi Zuhause oder Nacht.",
          "householdOffWarning": "Die Haushaltsprüfung ist aus: Jede Regel schaltet für sich scharf, auch wenn noch jemand anderes zu Hause ist.",
          "wifiArmingHelp": "{name} meldet, wenn es dein WLAN zu Hause verlässt. RUBISE entscheidet weiterhin und wendet jede Haushaltsprüfung an.",
          "wifiOnlyWarning": "Das WLAN kann aus vielen Gründen ausfallen, etwa bei einem Router-Neustart oder schwachem Signal. Bei „Nur WLAN“ ist die Karenzzeit der einzige Schutz.",
          "householdHelp": "Abgangsregeln schalten nicht scharf, solange eine andere von RUBISE verfolgte Person zu Hause ist. Es zählen alle, die von einer Regel beobachtet werden, plus die Personen, die du hier ankreuzt."
        },
        "pausedAbsent": "Pausiert: abwesend"
      },
      "operationalStates": {
        "active": "Bereit",
        "suspended": "Ausgesetzt",
        "needs_attention": "Braucht Aufmerksamkeit",
        "invalid": "Ungültig"
      },
      "issues": {
        "invalid_name": "Der Name ist ungültig",
        "invalid_alarm_action": "Die Alarmaktion ist ungültig",
        "days_required": "Wähle mindestens einen Wochentag aus",
        "action_target_removed": "Ein Aktionsziel wurde entfernt",
        "invalid_time": "Die geplante Uhrzeit ist ungültig",
        "approval_schedule_changed": "Änderungen am Zeitplan haben die Genehmigung widerrufen",
        "recipe_changed_while_suspended": "Das Rezept wurde im ausgesetzten Zustand geändert",
        "approval_required": "Die Genehmigung eines Administrators ist erforderlich",
        "approval_revoked": "Die Genehmigung des Administrators wurde widerrufen",
        "action_target_purged": "Ein Aktionsziel wurde endgültig gelöscht",
        "invalid_timezone": "Die Zeitzone ist keine gültige IANA-Zeitzone",
        "scheduled_disarm_not_allowed": "Das zeitgesteuerte Unscharfschalten wurde nicht ausdrücklich erlaubt",
        "legacy_pin_migration_review_required": "Nach dem Entfernen der älteren gespeicherten PIN-Berechtigung ist eine Prüfung erforderlich",
        "action_required": "Füge mindestens eine Aktion hinzu",
        "invalid_start_time": "Die Startzeit ist ungültig",
        "action_target_disabled": "Ein Aktionsziel ist deaktiviert",
        "invalid_mode_filter": "Die Einschränkung des Alarmmodus ist ungültig",
        "id_required": "Die Rezeptkennung fehlt",
        "invalid_trigger_state": "Ein Auslösezustand wird nicht unterstützt",
        "invalid_action": "Die Aktionsdefinition ist ungültig",
        "trigger_states_required": "Wähle mindestens einen Alarmzustand oder eine Sensor-Meldungsregel aus",
        "invalid_json_payload": "Die Aktionsdaten sind kein gültiges JSON",
        "json_payload_must_be_object": "Aktionsdaten müssen ein JSON-Objekt sein",
        "invalid_event_action": "Die Aktion für ein eigenes Ereignis ist ungültig",
        "invalid_service_action": "Die Dienstaktion von Home Assistant ist ungültig",
        "too_many_actions": "Das Rezept enthält zu viele Aktionen",
        "action_payload_too_large": "Die Aktionsdaten überschreiten die Größenbegrenzung",
        "no_end_action": "Eine Endzeit erfordert eine ausdrückliche Endaktion",
        "missing_event_type": "Der Name des eigenen Ereignisses fehlt oder ist ungültig",
        "manual_action_acknowledgement_required": "Eine Kompatibilitätsaktion erfordert die Bestätigung eines Administrators",
        "invalid_days": "Ungültige Tage",
        "invalid_delay_seconds": "Ungültige Verzögerung",
        "invalid_cooldown_seconds": "Ungültige Sperrzeit",
        "invalid_date_range": "Ungültiger Datumsbereich",
        "invalid_time_window": "Ungültiges Zeitfenster",
        "invalid_random_offset": "Ungültiger zufälliger Versatz",
        "invalid_recurrence": "Ungültige Wiederholungseinstellung",
        "nobody_home_requires_arm": "Niemand-zu-Hause-Prüfung gilt nur für das Scharfschalten",
        "invalid_sensor_alert_rule_ids": "Eine verknüpfte Sensor-Meldungsregel ist ungültig",
        "too_many_sensor_alert_rules": "Verknüpfe bis zu 16 Sensor-Meldungsregeln"
      },
      "confirmDelete": "{{name}} löschen? Der zugehörige Laufzeitzustand wird ebenfalls entfernt.",
      "testUnnamedRecipe": "dieses Rezept",
      "testLiveConfirm": "Dies ist ein Live-Test von {{name}} und führt {{count}} echte Aktion(en) aus. Dabei können angeschlossene Geräte bedient oder der Alarmzustand geändert werden. Fortfahren?",
      "testLiveConfirm_one": "Dies ist ein Live-Test von {{name}} und führt {{count}} echte Aktion aus. Dabei können angeschlossene Geräte bedient oder der Alarmzustand geändert werden. Fortfahren?",
      "time": {
        "automaticTimezone": "Verwendet automatisch die Zeit von Home Assistant ({{timezone}}). Änderungen an Zeitzone und 12/24-Stunden-Anzeige gelten, ohne diesen Zeitplan zu bearbeiten."
      },
      "dateRange": {
        "from": "Von",
        "to": "Bis",
        "label": "Nur im Zeitraum",
        "badge": "{{start}} – {{end}}",
        "help": "Läuft nur zwischen diesen Daten und schaltet sich dann selbst aus."
      },
      "results": {
        "skipped_by_user": "Übersprungen",
        "cooldown_active": "Sperrzeit",
        "household_home": "Jemand war zu Hause",
        "householdHomeNamed": "{{name}} war zu Hause",
        "outside_schedule": "Außerhalb der Tage oder Zeiten",
        "mode_filter_inactive": "Der Alarmmodus passte nicht",
        "missed_while_offline": "Verpasst, während Home Assistant offline war",
        "household_unavailable": "Die Anwesenheit des Haushalts war nicht verfügbar",
        "state_changed_during_delay": "Der Alarmzustand änderte sich während der Verzögerung",
        "household_unknown": "Der Aufenthaltsort eines Haushaltsmitglieds war unbekannt",
        "action_target_not_registered": "Das Gerät ist nicht unter Geräte → Alarmaktionen hinzugefügt",
        "action_target_unavailable": "Das Gerät ist nicht verfügbar",
        "action_capability_changed": "Das Gerät unterstützt diese Aktion nicht mehr",
        "action_confirmation_required": "Die Aktion muss im Rezept bestätigt werden",
        "action_target_excluded": "Das Gerät wurde aus den Alarmaktionen entfernt",
        "action_validation_failed": "Die Aktionseinstellungen passen nicht zum Gerät",
        "incomplete_action": "Eine Aktion ist unvollständig",
        "service_call_timeout": "Home Assistant hat die Aktion nicht rechtzeitig bestätigt"
      },
      "repeat": {
        "once": "Einmalig",
        "date": "Datum",
        "label": "Wiederholen",
        "weekly": "Jede Woche",
        "onceOn": "Einmalig am {{date}}",
        "dateRequired": "Wähle das Datum für die Ausführung.",
        "onceHelp": "Läuft einmal an diesem Datum und schaltet sich dann selbst aus. Du kannst es danach wieder scharf stellen."
      },
      "runOnce": {
        "rearm": "Wieder einschalten",
        "badge": "Läuft einmal",
        "label": "Einmal ausführen, dann ausschalten",
        "help": "Schaltet sich nach der nächsten erfolgreichen Ausführung selbst aus. Aktiviere es wieder, um es erneut zu nutzen."
      },
      "skip": {
        "undo": "Rückgängig",
        "skipNext": "Nächste überspringen",
        "skipping": "Überspringt {{date}}"
      },
      "nobodyHome": {
        "badge": "Niemand zu Hause",
        "label": "Nur wenn niemand zu Hause ist",
        "help": "Verwendet den Haushalt aus „Abgang des Telefons“ oder, falls es keinen gibt, jede Person aus Home Assistant. Ist jemand zu Hause oder lässt sich die Anwesenheit nicht prüfen, wird nichts scharf geschaltet."
      },
      "randomOffset": {
        "badge": "Zufällig ±{{minutes}} Min.",
        "label": "Zufälliger Versatz (Minuten)",
        "help": "Verschiebt jeden Start und jedes Ende um bis zu so viele Minuten, jeden Tag anders, damit das Haus nicht automatisiert wirkt. 0 schaltet es aus."
      },
      "reactionLimits": {
        "title": "Wann reagiert wird",
        "delay": "Verzögerung (Sekunden)",
        "delayBadge": "Nach {{seconds}} s",
        "cooldown": "Sperrzeit (Minuten)",
        "mode": "Nur wenn scharf als",
        "cooldownBadge": "Sperrzeit {{minutes}} Min.",
        "window": "Nur zwischen diesen Zeiten",
        "windowHelp": "Der Bereich kann über Mitternacht gehen.",
        "modeHelp": "Prüft den Modus, in dem der Alarm scharf geschaltet wurde.",
        "delayHelp": "Bei einer Verzögerung laufen die Aktionen nur, wenn sich der Alarm am Ende der Verzögerung noch im selben Zustand befindet.",
        "sensorAlertNote": "Bei einer Sensor-Meldung ist der Modus der aktuelle Modus des Alarms, und „Nur wenn unscharf“ trifft zu, solange der Alarm unscharf ist. Nach einer Verzögerung laufen die Aktionen, wenn die Reaktion noch eingeschaltet und weiterhin mit der Regel verknüpft ist."
      },
      "errors": {
        "invalid_recurrence": "Wähle eine gültige Wiederholungseinstellung.",
        "no_next_run": "Es gibt keine bevorstehende Ausführung zum Überspringen.",
        "date_range_in_past": "Dieser Datumsbereich ist bereits abgelaufen.",
        "invalid_delay_seconds": "Die Verzögerung muss 0 bis 3600 Sekunden betragen.",
        "invalid_time_window": "Wähle unterschiedliche Start- und Endzeiten.",
        "once_date_in_past": "Dieses Datum mit Uhrzeit liegt bereits in der Vergangenheit.",
        "invalid_cooldown_seconds": "Die Sperrzeit muss 0 bis 1440 Minuten betragen.",
        "invalid_random_offset": "Der zufällige Versatz muss 0 bis 60 Minuten betragen.",
        "invalid_date_range": "Wähle ein Startdatum, das nicht nach dem Enddatum liegt.",
        "scheduler_unavailable": "Der Planer läuft noch nicht. Versuche es gleich noch einmal.",
        "nobody_home_requires_arm": "„Nur wenn niemand zu Hause ist“ gilt nur für das Scharfschalten.",
        "smart_arm_rule_revision_conflict": "Diese Regel wurde anderswo geändert, zum Beispiel in der RUBISE App. Lade neu und versuche es erneut."
      }
    },
    "system": {
      "statistics": "Statistik",
      "sensors": "Sensoren",
      "zones": "Zonen",
      "alertRules": "Meldungsregeln",
      "users": "Benutzer",
      "uiSettings": "UI-Einstellungen",
      "panelLanguage": "Sprache des Panels",
      "panelLanguageHelp": "Gilt für die Panels von RUBISE Home Alarm und Alarmverlauf. Benachrichtigungsgeräte behalten ihre eigene Sprache.",
      "ui": {
        "clockFormat": {
          "label": "Uhrzeitformat",
          "description": "Legt fest, wie Zeiten in den Panels von RUBISE Home Alarm angezeigt werden. Zeitpläne laufen weiterhin nach der Ortszeit von Home Assistant.",
          "options": {
            "auto": "Automatisch",
            "24h": "24-Stunden",
            "12h": "12-Stunden"
          }
        }
      },
      "historyAppearance": {
        "title": "Darstellung des Alarmverlaufs",
        "description": "Wähle das Farbthema für das native Panel „Alarmverlauf“. Hell- und Dunkelmodus wechseln innerhalb des Alarmverlaufs weiterhin dynamisch.",
        "theme": {
          "label": "Thema des Alarmverlaufs",
          "description": "Steuert nur die Farben und visuellen Effekte des nativen Panels „Alarmverlauf“.",
          "options": {
            "blue": "Blau / Standard",
            "noir": "Noir",
            "red": "Rot",
            "gold": "Gold",
            "green": "Grün",
            "pink": "Rosa",
            "barebones": "Minimal"
          },
          "optionDescriptions": {
            "blue": "Standardthema von RUBISE in Blau mit einer blau/indigofarbenen dunklen und einer cyanfarbenen hellen Palette.",
            "noir": "Schwarze und Graustufen-Paletten mit minimalem Farbstich.",
            "red": "Dunkle Palette in Weinrot und helle Palette in Scharlachrot.",
            "gold": "Dunkle Palette in Honiggold und helle Palette in Goldgelb.",
            "green": "Dunkle Palette in Smaragd-Waldgrün und helle Palette in Limettengrün.",
            "pink": "Dunkle Palette in Himbeerrosa und helle Palette in Erdbeerrosa.",
            "barebones": "Schneller Modus mit vollständigen hellen und dunklen Paletten und reduzierten Schatten, Leuchteffekten, Unschärfe, Verläufen und Animationen für langsame Browser oder Wandpanels."
          }
        },
        "themeUiElements": {
          "label": "Ereignisfarben im Thema",
          "description": "Wähle, ob die Steuerelemente der Ereigniskategorien vertraute Farben behalten oder zum gewählten Thema des Verlaufs passen.",
          "options": {
            "semantic": "Ereignisfarben beibehalten",
            "themed": "An gewähltes Thema anpassen"
          },
          "optionDescriptions": {
            "semantic": "Die Steuerelemente für Alarmauslösung, ausgelösten Sensor, Sensorereignis und Scharf-/Unscharfschalten behalten ihre vertrauten Kategoriefarben.",
            "themed": "Die Ereignissteuerelemente passen sich dem gewählten Thema an, für ein einheitlicheres Erscheinungsbild."
          }
        },
        "note": "Dies ändert nur das Panel „Alarmverlauf“. Das Hauptkonfigurationspanel und das Thema von Home Assistant bleiben unverändert."
      },
      "hideDisabledArmModes": "Deaktivierte Scharfschaltmodi ausblenden",
      "hideDisabledArmModesHelp": "Nur aktivierte Modi im Übersichtspanel anzeigen",
      "sidebarPanels": "Panels in der Seitenleiste",
      "configurationPanel": "Konfigurationspanel von RUBISE Home Alarm",
      "configurationPanelHelp": "Umschalten unter Einstellungen > Geräte & Dienste > RUBISE Home Alarm > Konfigurieren",
      "alarmHistoryPanel": "Panel „Alarmverlauf“",
      "reloadIntegrationHelp": "Lade die Integration neu, um die Änderungen anzuwenden",
      "reloadIntegration": "Integration neu laden",
      "reloadPanelVisibility": "Änderungen der Panel-Sichtbarkeit anwenden (lädt die Seite neu)",
      "integratedRfBridge": "Integrierte RF Bridge",
      "integratedRfBridgeEnabled": "Integrierte RF Bridge aktiviert",
      "integratedRfBridgeEnabledHelp": "Schaltet die interne Laufzeit für Anlernen, Aufnahme und RF-Register ein.",
      "consumeExternalRfBridgeEvents": "Eingang externer RF-Ereignisse eingestellt",
      "consumeExternalRfBridgeEventsHelp": "RUBISE verarbeitet extern ausgelöste rf_bridge_*-Ereignisse nicht mehr.",
      "emitCompatRfBridgeEvents": "Externe Kompatibilitätsereignisse senden",
      "emitCompatRfBridgeEventsHelp": "Veröffentlicht geprüfte Aktivität der integrierten RF Bridge als dokumentierte rf_bridge_*-Ereignisse für Automatisierungen und andere Integrationen.",
      "createRfBinarySensors": "RF-Binärsensor-Entitäten erstellen",
      "createRfBinarySensorsHelp": "Stellt integrierte RF-Sensoren als binary_sensor-Entitäten in Home Assistant bereit.",
      "pairingWindowSeconds": "Anlernfenster in Sekunden",
      "pairingWindowSecondsHelp": "Wie lange das Anlernfenster offen bleibt, bevor die Karenzzeit beginnt.",
      "pairingSafetyEnabled": "Anlern-Sicherheitsfenster aktiviert",
      "pairingSafetyEnabledHelp": "Nimmt nach dem Schließen des Hauptanlernfensters für kurze Zeit nachträgliche Bursts an.",
      "pairingSafetySeconds": "Anlern-Sicherheitsfenster in Sekunden",
      "pairingSafetySecondsHelp": "Dauer der Karenzzeit für nachträgliche Bursts nach dem Hauptanlernfenster.",
      "maxStoredBursts": "Max. gespeicherte Bursts",
      "maxStoredBurstsHelp": "Begrenzt den aufbewahrten Burst-Puffer für Diagnose und Importkontext.",
      "integratedRuntime": "Integrierte Laufzeit",
      "standaloneCompatRuntime": "Eingestellte Laufzeit für externen Eingang",
      "pairedRfSensors": "Angelernte RF-Sensoren",
      "storedBursts": "Gespeicherte Bursts",
      "externalPlatforms": {
        "title": "Externe Plattformen",
        "alarmEntity": "Alarm-Entität",
        "pinPolicy": "PIN-Richtlinie für externe Plattformen",
        "pinPolicyHelp": "Legt fest, wie sich Dienstaufrufe von alarm_control_panel in Home Assistant für HomeKit, Google Home und andere externe Plattformen verhalten.",
        "codeRequiredForArming": "Code zum Scharfschalten erforderlich",
        "enabledModes": "Aktivierte Modi",
        "configureInHomeAssistant": "Konfiguriere HomeKit und Google Home in Home Assistant, nicht hier.",
        "noPinWarning": "Unscharfschalten ohne PIN ist für externe Plattformen aktiviert. Verwende das nur, wenn deine Instanz von Home Assistant, Sprachassistenten und dein Netzwerk vollständig vertrauenswürdig sind.",
        "policies": {
          "armWithoutPin": "Scharfschalten ohne PIN, Unscharfschalten mit PIN",
          "alwaysRequirePin": "PIN immer verlangen",
          "noPinRequired": "Scharf- und Unscharfschalten ohne PIN erlauben"
        }
      },
      "systemInfo": "Systeminformationen",
      "haVersion": "Version von Home Assistant",
      "alarmState": "Alarmzustand",
      "integration": "Integration",
      "alwaysOn": "EIN",
      "officialLanguages": "Offizielle Sprachen",
      "funStyles": "Spaßstile",
      "selectedLanguage": "Gewählte Sprache: {{language}}",
      "description": "Beschreibung: {{description}}",
      "panelTabs": {
        "title": "Tabs des Panels",
        "description": "Wähle, welche Konfigurations-Tabs in der oberen Navigation erscheinen. Das Ausblenden eines Tabs deaktiviert die Funktion nicht und löscht keine Einstellungen.",
        "alwaysVisible": "Immer sichtbar",
        "showAll": "Alle anzeigen",
        "hideIntegrationManagers": "Integrations-Manager ausblenden",
        "errorCannotHideAll": "Mindestens ein konfigurierbarer Tab muss sichtbar bleiben.",
        "errorInvalidTabs": "Eine oder mehrere Tab-IDs sind nicht gültig."
      },
      "smartCardSetup": {
        "title": "Smart-Alarm-Karte von RUBISE Home Alarm",
        "description": "Richte die moderne Alarm-Karte von RUBISE auf deinem Dashboard in Home Assistant ein. Die Standard-Alarmentität von Home Assistant funktioniert im Hintergrund weiter.",
        "profile": {
          "expert": {
            "title": "Experte",
            "description": "Registriert nur die Karte. Am besten, wenn du Dashboards lieber selbst bearbeitest.",
            "action": "Experten-Einrichtung anwenden"
          },
          "recommended": {
            "title": "Empfohlen",
            "description": "Fügt die RUBISE-Karte zur Übersicht hinzu und blendet die Standard-Alarmkarte von Home Assistant aus, wo unterstützt.",
            "action": "Empfohlene Einrichtung anwenden"
          },
          "compatibility": {
            "title": "Kompatibilität",
            "description": "Fügt die RUBISE-Karte hinzu, lässt aber auch die Standard-Alarmkarte von Home Assistant sichtbar.",
            "action": "Kompatibilitäts-Einrichtung anwenden"
          }
        },
        "resource": {
          "title": "Kartenressource",
          "register": "Ressource der Smart-Karte registrieren",
          "installed": "Installiert",
          "missing": "Fehlt",
          "needsReload": "Neuladen erforderlich",
          "manualRequired": "Manuelle Einrichtung erforderlich",
          "unknown": "Unbekannt"
        },
        "dashboard": {
          "title": "Dashboard-Karte",
          "add": "RUBISE-Smart-Karte zur Übersicht hinzufügen",
          "remove": "Von RUBISE erstellte Karte entfernen",
          "added": "Hinzugefügt",
          "notAdded": "Nicht hinzugefügt",
          "alreadyExists": "Existiert bereits",
          "manualRequired": "Manuelle Einrichtung erforderlich",
          "target": "Ziel-Dashboard",
          "unknown": "Unbekannt"
        },
        "defaultCard": {
          "title": "Standard-Alarmkarte von Home Assistant",
          "hide": "Standard-Alarmkarte von Home Assistant ausblenden",
          "show": "Standard-Alarmkarte von Home Assistant anzeigen",
          "visible": "Sichtbar",
          "hidden": "Ausgeblendet",
          "notSupported": "Nicht unterstützt",
          "manualRequired": "Manuelle Einrichtung erforderlich",
          "unknown": "Unbekannt",
          "description": "Lässt Alarmentität, Automatisierungen, Dienste und Verlauf weiter funktionieren, blendet aber die Standardkarte in automatischen Übersichts-Dashboards aus, wo unterstützt."
        },
        "actions": {
          "check": "Einrichtung prüfen",
          "copyYaml": "YAML der manuellen Karte kopieren",
          "copyResource": "Ressourcen-URL kopieren",
          "copied": "Kopiert",
          "openHelp": "Hilfe zur Einrichtung öffnen"
        },
        "manual": {
          "title": "Manuelle Einrichtung",
          "description": "Verwende diese Angaben, wenn Home Assistant das Dashboard nicht automatisch sicher aktualisieren kann."
        },
        "result": {
          "applied": "Einrichtung der Smart-Karte angewendet.",
          "expertApplied": "Experten-Einrichtung der Smart-Karte angewendet.",
          "recommendedApplied": "Empfohlene Einrichtung der Smart-Karte angewendet.",
          "compatibilityApplied": "Kompatibilitäts-Einrichtung der Smart-Karte angewendet.",
          "resourceRegistered": "Ressource der Smart-Karte registriert.",
          "cardAdded": "RUBISE-Karte zur Übersicht hinzugefügt.",
          "cardRemoved": "Von RUBISE erstellte Karte entfernt.",
          "defaultHidden": "Standard-Alarmkarte von Home Assistant ausgeblendet.",
          "defaultShown": "Standard-Alarmkarte von Home Assistant angezeigt.",
          "noDuplicate": "Auf diesem Dashboard gibt es bereits eine Karte von RUBISE Home Alarm.",
          "notManaged": "Diese Karte wurde nicht von RUBISE erstellt und wird nicht automatisch entfernt.",
          "manualFallback": "Die automatische Einrichtung war nicht möglich. Du kannst die Karte weiterhin manuell hinzufügen.",
          "notSafe": "Dieses Dashboard konnte nicht sicher geändert werden, daher wurden keine automatischen Änderungen vorgenommen.",
          "reloadRequired": "Registriert",
          "copied": "Kopiert",
          "copyFailed": "Kopieren fehlgeschlagen.",
          "statusFailed": "Der Einrichtungsstatus konnte nicht geprüft werden.",
          "actionFailed": "Die Aktion zur Einrichtung der Smart-Karte ist fehlgeschlagen.",
          "ok": "Fertig.",
          "registered": "Ressource der Smart-Karte registriert.",
          "updated": "Ressource der Smart-Karte aktualisiert.",
          "removed": "Von RUBISE erstellte Karte entfernt.",
          "hidden": "Standard-Alarmkarte von Home Assistant ausgeblendet.",
          "visible": "Standard-Alarmkarte von Home Assistant angezeigt.",
          "notFound": "Es wurde keine von RUBISE erstellte Karte gefunden.",
          "addFailed": "Die RUBISE-Karte konnte nicht automatisch hinzugefügt werden.",
          "manualRequired": "Manuelle Einrichtung erforderlich.",
          "targetViewMissing": "Die Ansicht des Ziel-Dashboards wurde nicht gefunden.",
          "entityNotFound": "Die Alarm-Entität wurde in der Entitätsregistrierung nicht gefunden.",
          "notManagedOrEdited": "Die von RUBISE erstellte Karte wurde bearbeitet oder konnte nicht verifiziert werden und wurde deshalb nicht automatisch entfernt.",
          "defaultNotHiddenCardMissing": "Die Standardkarte wurde nicht ausgeblendet, weil die RUBISE-Karte zuvor nicht verifiziert werden konnte.",
          "invalidProfile": "Unbekanntes Profil für die Einrichtung der Smart-Karte."
        }
      },
      "shortcuts": {
        "alarmCard": {
          "title": "Alarm-Karte",
          "description": "Passe die RUBISE-Alarmkarte und die Dashboard-Einrichtung im eigenen Tab „Alarm-Karte“ an.",
          "open": "Alarm-Karte öffnen"
        }
      },
      "guidedSetup": {
        "title": "Geführte Einrichtung",
        "heading": "Geführte Alarm-Einrichtung ausführen",
        "description": "Gehe die Checkliste der Alarm-Grundeinrichtung jederzeit durch: Benutzer, Zonen, Sensoren, Scharfschaltmodi, Benachrichtigungen, Aktionsziele, Verlauf und die Smart-Alarm-Karte.",
        "run": "Geführte Einrichtung starten",
        "lastCompleted": "Zuletzt abgeschlossen: {{time}}",
        "never": "nie"
      },
      "warnings": {
        "title": "Warnungen",
        "phoneDepartureReliability": "Zuverlässigkeitswarnung zum Scharfschalten beim Abgang des Telefons",
        "phoneDepartureReliabilityHelp": "Zeige die gelbe Einrichtungswarnung erneut an, falls sie auf der Seite zum Scharfschalten beim Abgang des Telefons ausgeblendet wurde.",
        "showPhoneDepartureReliabilityAgain": "Warnung erneut anzeigen"
      },
      "storageHealth": {
        "status": "Status",
        "needsAttention": "Braucht Aufmerksamkeit",
        "issues": "Probleme",
        "validate": "Jetzt prüfen",
        "notCommitted": "Nicht übernommen",
        "classification": "Einstufung",
        "lastMigration": "Letzte Legacy-Brücke",
        "committed": "Übernommen und verifiziert",
        "openRecovery": "Sicherung und Wiederherstellung öffnen",
        "loadFailed": "Der Speicherzustand ist vorübergehend nicht verfügbar.",
        "description": "Rein lesende Prüfung des Live-Speichers von RUBISE. Die Prüfung schreibt, setzt zurück oder migriert nie Daten.",
        "title": "Speicherzustand",
        "valid": "Gültig",
        "schema": "Schema",
        "downloadDiagnostics": "Sichere Diagnose herunterladen",
        "recommended": "Empfohlen",
        "categories": {
          "access": "Speicherzugriff",
          "integrity": "Integrität des Speichers",
          "general": "Prüfung des Speichers",
          "schema": "Schema oder Migration",
          "orphaned": "Verwaiste oder veraltete Daten"
        },
        "unknownIssue": "RUBISE hat einen Speicherzustand gefunden, der geprüft werden muss.",
        "guidance": {
          "access": "Prüfe die Speicherberechtigungen von Home Assistant und den freien Speicherplatz und prüfe dann erneut.",
          "orphaned": "Prüfe den Eintrag vor der Ausmusterung. Entferne keinen Live-Speicher allein anhand seines Namens.",
          "schema": "Erstelle eine Sicherung und prüfe dann die Migrationsdiagnose, bevor du den Speicher änderst oder ausmusterst.",
          "integrity": "Lade die sichere Diagnose herunter und stelle eine bewährte Sicherung wieder her, wenn die Prüfung weiter fehlschlägt.",
          "general": "Lade die sichere Diagnose herunter und prüfe die Details der Prüfung, bevor du Änderungen am Speicher vornimmst."
        },
        "retained": "Aufbewahrt",
        "notPresent": "Nicht vorhanden",
        "layout": "Speicherlayout",
        "migrationRecovery": "Wiederherstellung vor der Migration",
        "removeMigrationRecovery": "Wiederherstellung für Migration entfernen",
        "removeRecoveryFailed": "Die Wiederherstellungskopie der Migration konnte nicht entfernt werden.",
        "removeRecoveryPrompt": "Gib REMOVE MIGRATION RECOVERY ein, um die aufbewahrte Wiederherstellungskopie vor der Migration endgültig zu entfernen.",
        "recoverAlarmState": "Alarmzustand wiederherstellen",
        "recoverAlarmStateHelp": "Der Alarm befindet sich in einem Übergang beim Scharfschalten. Dadurch wird sein Timer fortgesetzt oder ein abgelaufener Übergang abgeschlossen; er schaltet nie vor Ablauf der Frist scharf.",
        "transitionRecoveryFailed": "Der Alarmzustand konnte nicht wiederhergestellt werden."
      },
      "navigation": {
        "interface": "Oberfläche",
        "label": "Bereiche des Systems",
        "activitySaving": "Aktivität & Speichern",
        "securityRecovery": "Sicherheit & Wiederherstellung",
        "systemDiagnostics": "System & Diagnose"
      },
      "help": {
        "title": "Leitfaden zu den Systemeinstellungen",
        "description": "Die Steuerungen der Oberfläche ändern nur die Darstellung. Speicher- und Plattformsteuerungen beeinflussen das Verhalten im Hintergrund. „Sicherheit und Wiederherstellung“ enthält die geschützte Verwaltung, Sicherungen, die Prüfung des Speichers und Prüfprotokolle. „Diagnose“ enthält Informationen zu Einrichtung und Laufzeit. Die Einstellungen der RF Bridge befinden sich jetzt im Tab „RF Bridge“."
      },
      "subtitle": "Ordne Oberflächeneinstellungen, Aktivität und Speichern, Sicherheit und Wiederherstellung sowie Diagnosewerkzeuge.",
      "sync": {
        "status": "Status",
        "copyDiagnostics": "Sichere Diagnose kopieren",
        "copied": "Kopiert",
        "connection": "Verbindung",
        "states": {
          "synchronized": "Synchronisiert",
          "reconciling": "Wird synchronisiert",
          "conflict": "Prüfung erforderlich",
          "stale": "Revisionsprüfung nötig",
          "error": "Synchronisierungsfehler",
          "offline": "Offline"
        },
        "notAvailable": "Nicht verfügbar",
        "reconcileNow": "Jetzt synchronisieren",
        "keepLocal": "Lokale Änderungen behalten",
        "lastChecked": "Letzte Revisionsprüfung",
        "lastReconciled": "Letzter Abgleich",
        "title": "Synchronisierung des Panels",
        "revision": "Konfigurationsrevision",
        "conflictTitle": "Externe Änderungen erkannt",
        "discardLocal": "Lokale Änderungen verwerfen und synchronisieren",
        "copyFailed": "Die Synchronisierungsdiagnose konnte nicht kopiert werden.",
        "conflictDescription": "Dieses Panel hat nicht gespeicherte Änderungen. „Lokale Änderungen behalten“ überträgt sie auf die neuere Serverkonfiguration; „Verwerfen“ entfernt sie.",
        "description": "Hält Konfiguration und Live-Alarmzustand aktuell, ohne das Panel neu zu laden oder lokale Änderungen zu verwerfen.",
        "online": "Online",
        "offline": "Offline"
      },
      "appAccess": {
        "label": "Zugriff über die RUBISE App",
        "help": "Nur RUBISE-Admin-Profile auf aktiven persönlichen Telefonen können Konfiguration und Alarmverlauf öffnen.",
        "allowUsers": "Benutzerprofilen erlauben, die Konfiguration zu öffnen",
        "usersHelp": "Admins können beide Panels öffnen. Benutzer auf aktiven persönlichen Telefonen können die Konfiguration öffnen. Gäste erhalten nie Zugriff.",
        "configLockRecommendation": "Das gewährt vollen Zugriff auf die Konfiguration. Die Konfigurationssperre wird empfohlen, um Änderungen zu schützen. Gäste erhalten nie Zugriff.",
        "allowUsersHistory": "Benutzerprofilen erlauben, den Alarmverlauf zu öffnen",
        "historyUsersHelp": "Erfordert, dass der Alarmverlauf aktiviert ist. Der Zugriff auf die Konfiguration ist davon getrennt. Gäste haben keinen Zugriff.",
        "options": {
          "all": "Direkter Zugriff",
          "elevation": "Bestätigung erforderlich",
          "disabled": "Nicht erlaubt"
        },
        "optionDescriptions": {
          "all": "Erlaubte Profile können direkt öffnen.",
          "elevation": "Mit Entsperren des Telefons oder Admin-PIN bestätigen.",
          "disabled": "Nicht erlaubt"
        }
      },
      "recovery": {
        "reasons": {
          "pre_restore": "Vor Wiederherstellung",
          "manual": "Manueller Snapshot",
          "recovery": "Wiederherstellungs-Snapshot",
          "pre_import": "Vor Import",
          "scheduled": "Geplanter Snapshot"
        }
      },
      "pushServices": {
        "title": "Push-Dienste",
        "description": "Wie Cloud-Meldungen Telefone erreichen, wenn RUBISE nicht mit Home Assistant verbunden ist. Jedes Telefon wählt unter Einstellungen > Erweitert > Zustellungsbereitschaft > Push-Dienst. Meldungen sind Ende-zu-Ende-verschlüsselt, egal welcher Dienst sie transportiert.",
        "saved": "Gespeichert. Telefone können jetzt das Firebase-Projekt dieses Zuhauses wählen.",
        "removed": "Entfernt. Telefone, die es nutzen, fallen auf „Nur lokal“ zurück, bis sie einen anderen Dienst wählen.",
        "updated": "Aktualisiert.",
        "service": {
          "rubiseCloud": "RUBISE Cloud",
          "homeFirebase": "Firebase-Projekt dieses Zuhauses",
          "unifiedpush": "UnifiedPush",
          "localOnly": "Nur lokal"
        },
        "homeFirebase": {
          "title": "Firebase-Projekt dieses Zuhauses",
          "description": "Home Assistant sendet Meldungen über dein eigenes Firebase-Projekt, ohne RUBISE-Gateway dazwischen. Google transportiert sie dennoch.",
          "project": "Projekt",
          "sender": "Sendet als",
          "remove": "Entfernen",
          "keyWarning": "Der Dienstkonto-Schlüssel kann Benachrichtigungen im Namen deines Projekts senden. Home Assistant hält ihn privat und zeigt ihn nie wieder an und nimmt ihn nicht in Sicherungen auf.",
          "keyFile": "Dienstkonto-Schlüssel (JSON)",
          "clientFile": "google-services.json",
          "save": "Dieses Projekt verwenden"
        },
        "unifiedpush": {
          "title": "UnifiedPush erlauben",
          "description": "Telefone können einen UnifiedPush-Distributor wie ntfy nutzen, sodass kein Google-Dienst Meldungen transportiert. Seine Adresse muss https verwenden."
        },
        "phones": {
          "title": "Telefone",
          "unavailable": "in diesem Zuhause nicht verfügbar"
        },
        "errors": {
          "projectMismatch": "Die beiden Dateien gehören zu verschiedenen Firebase-Projekten.",
          "keyInvalid": "Das ist keine Schlüsseldatei eines Firebase-Dienstkontos.",
          "clientInvalid": "Diese google-services.json enthält keine Android-App für eu.rubise.homealarm.",
          "keyRefused": "Google hat diesen Schlüssel abgelehnt. Prüfe, ob er noch aktiv ist und mit Firebase Cloud Messaging senden darf.",
          "googleUnreachable": "Google konnte diesen Schlüssel nicht prüfen, daher wurde nichts geändert. Prüfe die Internetverbindung von Home Assistant und versuche es erneut.",
          "failed": "Die Push-Dienste konnten nicht geändert werden. Versuche es erneut.",
          "filesRequired": "Wähle beide Dateien aus.",
          "fileTooLarge": "Diese Dateien sind nie größer als 64 KB.",
          "notJson": "Eine der Dateien ist kein gültiges JSON."
        }
      },
      "safetyDisclaimer": "Sicherheitshinweis",
      "disclaimerAccepted": "Akzeptiert am {{date}} (Version {{version}})",
      "disclaimerNotAccepted": "Noch nicht akzeptiert — prüfe ihn unter Einstellungen › Reparaturen"
    },
    "rfBridge": {
      "title": "RF Bridge",
      "subtitle": "Integrierte RF-Sensoren, Anlernen und Diagnose",
      "disabledNotice": "Die integrierte RF Bridge ist deaktiviert. Du kannst hier weiterhin Registerdaten und Diagnose ansehen, aber Anlernen und Live-Aufnahme bleiben blockiert, bis du sie in den Einstellungen der RF Bridge aktivierst.",
      "refreshed": "Daten der RF Bridge aktualisiert.",
      "views": {
        "overview": "Übersicht",
        "pairing": "Anlernen",
        "sensors": "Sensoren",
        "importExport": "Import / Export",
        "diagnostics": "Diagnose",
        "help": "Hilfe",
        "settings": "Einstellungen"
      },
      "navSections": "Bereiche der RF Bridge",
      "startPairing": "Anlernen starten",
      "refreshSensors": "Sensoren aktualisieren",
      "exportSensors": "Sensoren exportieren",
      "downloadDiagnostics": "Diagnose herunterladen",
      "openLiveView": "Live-Ansicht öffnen",
      "notices": {
        "liveOpened": "Live-Sensoraktivität geöffnet.",
        "liveEnabled": "Live-Sensoraktivität aktiviert.",
        "livePaused": "Live-Sensoraktivität pausiert.",
        "liveClosed": "Live-Sensoraktivität geschlossen.",
        "liveRefreshed": "Live-Sensoraktivität aktualisiert.",
        "pairingStarted": "Anlernfenster gestartet{{suffix}}.",
        "manualCreated": "Manueller Sensor als {{sensorId}} angelegt.",
        "metadataUpdated": "Sensor-Metadaten aktualisiert.",
        "resetDone": "{{name}} wurde im Modus {{mode}} zurückgesetzt.",
        "codesUpdated": "Codes aktualisiert.",
        "codesUpdatedResetRecommended": "Codes aktualisiert. Bei erheblichen Änderungen der Signatur wird ein Zurücksetzen des Lernens empfohlen.",
        "importFileLoaded": "Importdatei {{name}} geladen. Prüfe sie, bevor du sie anwendest.",
        "invalidJson": "Die ausgewählte Datei ist kein gültiges JSON.",
        "chooseImportFile": "Wähle zuerst eine Importdatei aus.",
        "importPreviewUpdated": "Importvorschau aktualisiert.",
        "importComplete": "Import abgeschlossen. Hinzugefügt: {{added}}, ersetzt: {{replaced}}, übersprungen: {{skipped}}.",
        "noExistingSignatureMatch": "Keine Übereinstimmung mit einer vorhandenen Signatur",
        "exactSignatureMatch": "Genau diese Signatur existiert bereits{{suffix}}",
        "overlappingSignatureMatch": "Eine überlappende Signatur existiert{{suffix}}",
        "onSensor": " bei {{name}}",
        "anomalyUpdated": "Anomalie aktualisiert.",
        "anomaliesDismissed": "Anomalien verworfen.",
        "guidedPairingSaved": "Geführtes Anlernen hat {{sensorId}} gespeichert."
      },
      "confirm": {
        "deletedNotice": "{{name}} wurde aus der RF Bridge entfernt. Du kannst es später wiederherstellen.",
        "resetLearningTitle": "Lernen zurücksetzen",
        "resetLearningAndOverrideTitle": "Lernen zurücksetzen und Übersteuerung löschen",
        "resetLearningMessage": "Dabei bleiben Zugehörigkeit und Benutzertyp erhalten, aber der gelernte Laufzeitzustand wird gelöscht.",
        "resetLearningAndOverrideMessage": "Dabei bleibt die Zugehörigkeit erhalten, aber der gelernte Laufzeitzustand und die Übersteuerung des Benutzertyps werden gelöscht.",
        "deleteSensorTitle": "Sensor löschen",
        "deleteSensorMessage": "{{name}} löschen? Dadurch werden der angelernte Sensor und sein gelerntes Modell entfernt.",
        "editCodesTitle": "Angelernte Codes bearbeiten",
        "editCodesMessage": "Das Ändern angelernter Codes kann die Erkennung stören, gelerntes Verhalten ungültig machen und ein Zurücksetzen des Lernens erfordern.",
        "editCodesAcknowledge": "Ich verstehe, dass dies die Erkennung stören kann",
        "fullReplaceTitle": "Import mit vollständigem Ersetzen",
        "fullReplaceMessage": "Dadurch wird der aktuelle Sensorbestand durch die importierten Sensoren ersetzt.",
        "replaceAll": "Alles ersetzen",
        "replaceAllTyped": "ALLES ERSETZEN",
        "currentSensors": "Aktuelle Sensoren: {{count}}",
        "currentSensors_one": "Aktuelle Sensoren: {{count}}",
        "incomingSensors": "Eingehende Sensoren: {{count}}",
        "incomingSensors_one": "Eingehende Sensoren: {{count}}",
        "replaceConflictsTitle": "Konfliktbehaftete Sensoren ersetzen",
        "replaceConflictsMessage": "Dadurch können vorhandene Sensoren überschrieben werden, deren Signaturen sich mit dem Import überlappen.",
        "applyImport": "Import anwenden",
        "sensorId": "Sensor-ID: {{id}}",
        "type": "Typ: {{type}}",
        "signature": "Signatur: {{signature}}",
        "currentSignature": "Aktuelle Signatur: {{signature}}",
        "typeToContinue": "Gib {{value}} ein, um fortzufahren",
        "lifecycleDone": "Lebenszyklus-Aktion des RF-Sensors abgeschlossen: {{action}}.",
        "lifecycleForget": "Unterdrückung vergessen",
        "lifecycleIrreversibleMessage": "Diese Aktion kann die frühere RF-Konfiguration nicht automatisch wiederherstellen.",
        "lifecyclePreviewFailed": "Die Vorschau des Lebenszyklus der RF Bridge ist fehlgeschlagen",
        "lifecyclePurge": "Konfiguration endgültig löschen",
        "lifecycleRestore": "Deaktiviert wiederherstellen",
        "lifecycleRestoreMessage": "Abgeleitete RUBISE-Einträge werden ohne Auslösebefugnis neu angelegt.",
        "lifecycleTitle": "{{action}}: {{name}}"
      },
      "overview": {
        "systemSummary": "Systemübersicht",
        "systemSummaryDescription": "Aktueller Bestand der RF Bridge und Abdeckung der Erkennung.",
        "pairedSensors": "Angelernte Sensoren",
        "manualOverrides": "Manuelle Übersteuerungen",
        "sensorsWithWarnings": "Sensoren mit Warnungen",
        "pairingStatus": "Anlernstatus",
        "pairingStatusDescription": "Aktueller Anlernzustand und letztes Ergebnis.",
        "pairingIdle": "Anlernen im Leerlauf",
        "recentActivitySnapshot": "Snapshot der letzten Aktivität",
        "recentActivityDescription": "Zuletzt gesehene Sensoren aus der letzten Aktualisierung.",
        "noRecentActivity": "Kein Snapshot der letzten Aktivität",
        "liveViewHint": "Nutze Sensoren > Live-Ansicht, um die Sensoraktivität in Echtzeit zu beobachten.",
        "sensorHealth": "Sensorzustand / Warnungen",
        "sensorHealthDescription": "Offene Warngruppen und Sensoren, die geprüft werden sollten.",
        "diagnosticsHint": "Erweiterte Details zu Anomalien und Lernen findest du unter „Diagnose“.",
        "quickActions": {
          "title": "Schnellaktionen",
          "description": "Gängige Wartungsaktionen der RF Bridge.",
          "pair": {
            "title": "Sensor anlernen",
            "description": "Öffne das Anlernfenster und lerne einen neuen RF-Sensor an."
          },
          "sensors": {
            "title": "Sensoren prüfen",
            "description": "Angelernte RF-Sensoren suchen, ansehen und verwalten."
          },
          "importExport": {
            "title": "Sichern oder wiederherstellen",
            "description": "Angelernte RF-Sensoren exportieren oder eine Importdatei prüfen."
          },
          "diagnostics": {
            "title": "Diagnose",
            "description": "Warnungen ansehen und die Diagnose der RF Bridge herunterladen."
          }
        },
        "quickActionsDescription": "Gängige Wartungsaktionen der RF Bridge.",
        "remaining": "Noch {{seconds}} s",
        "status": {
          "title": "Status der RF Bridge",
          "description": "Aktueller Bestand der RF Bridge und Abdeckung der Erkennung."
        },
        "runtime": "Laufzeit",
        "recentActivityCount": "Letzte Aktivität",
        "warnings": {
          "title": "Warnungen"
        },
        "recentActivity": {
          "title": "Snapshot der letzten Aktivität",
          "description": "Zuletzt gesehene Sensoren aus der letzten Aktualisierung.",
          "emptyTitle": "Kein Snapshot der letzten Aktivität",
          "emptyDescription": "Nutze Sensoren > Live-Ansicht, um die Sensoraktivität in Echtzeit zu beobachten."
        },
        "noWarnings": "Keine Sensorwarnungen der RF Bridge.",
        "warningGroups": {
          "mappingPending": "Offen/geschlossen noch nicht bekannt",
          "modeBlocked": "Modus blockiert",
          "suppressed": "Unterdrückt",
          "needsReview": "Prüfung nötig",
          "noTriggerAnchor": "Kein Auslöseanker",
          "anomaly": "Anomalie",
          "override": "Übersteuerung",
          "sliceEmpty": "Slice leer",
          "codeEvidence": "Code-Nachweis"
        }
      },
      "live": {
        "title": "Live-Sensoraktivität",
        "description": "Sensortreffer in Echtzeit, solange diese Schublade geöffnet ist.",
        "emptyTitle": "Noch keine Live-Sensoraktivität",
        "emptyDescription": "Löse einen Sensor aus, während diese Schublade geöffnet ist, damit die Aktivität hier erscheint."
      },
      "importExport": {
        "exportTitle": "Export",
        "exportDescription": "Lade die aktuellen angelernten Sensoren oder einen Diagnose-Snapshot herunter.",
        "exportSensors": "Sensoren exportieren",
        "downloadDiagnostics": "Diagnose herunterladen",
        "importTitle": "Import",
        "importDescription": "Wähle eine Sensor-JSON-Datei aus und prüfe sie, bevor du sie anwendest.",
        "chooseJson": "Sensor-JSON wählen",
        "validateImport": "Import prüfen",
        "previewTitle": "Vorschau / Anwenden",
        "previewDescription": "Sieh dir eingehende Änderungen an und wähle, wie sie angewendet werden.",
        "safe": "Sicher",
        "duplicates": "Duplikate",
        "conflicts": "Konflikte",
        "addSafe": "Sichere hinzufügen",
        "replaceConflicts": "Konflikte ersetzen",
        "fullReplace": "Alles ersetzen",
        "fullReplaceWarning": "Beim vollständigen Ersetzen werden vorhandene Sensoren entfernt und ersetzt.",
        "applyImport": "Import anwenden",
        "noPreviewTitle": "Noch keine Importvorschau",
        "noPreviewDescription": "Wähle eine Datei und prüfe sie, um die Änderungen in der Vorschau zu sehen.",
        "table": {
          "nameId": "Name / ID",
          "type": "Typ",
          "action": "Aktion",
          "reason": "Grund"
        },
        "backup": {
          "title": "Sicherung",
          "description": "Exportiere angelernte RF-Sensoren oder lade einen Diagnose-Snapshot herunter."
        },
        "restore": {
          "title": "Wiederherstellung",
          "description": "Wähle eine Sensor-JSON-Datei aus und prüfe sie, bevor du Änderungen anwendest."
        },
        "noPreview": "Noch keine Importvorschau."
      },
      "diagnostics": {
        "emptyTitle": "Keine Diagnose geladen",
        "emptyDescription": "Nutze „Aktualisieren“ oder „Herunterladen“, um den neuesten Diagnose-Snapshot zu laden.",
        "snapshotSummary": "Zusammenfassung des Snapshots",
        "snapshotDescription": "Umgebung von Home Assistant und Summen des Snapshots der RF Bridge.",
        "generated": "Erzeugt",
        "haVersion": "HA-Version",
        "python": "Python",
        "timeZone": "Zeitzone",
        "totalSensors": "Sensoren insgesamt",
        "uniqueCodes": "Eindeutige RF-Codes",
        "dominantCodes": {
          "title": "Häufigste RF-Codes"
        },
        "sensorSummary": "Zusammenfassung der Sensordiagnose",
        "sensorSummaryDescription": "Angelernte Sensoren mit aktuellen Warngruppen.",
        "anomalies": "Anomalien",
        "codeEvidence": "Code-Nachweis",
        "sliceEmpty": "Slice leer",
        "downloadTitle": "Download / rohe Diagnose",
        "downloadDescription": "Lade den Snapshot herunter oder sieh dir die rohen Diagnosedaten an.",
        "downloadJson": "Diagnose-JSON herunterladen",
        "rawJson": "Rohes Diagnose-JSON",
        "snapshot": {
          "title": "Zusammenfassung des Snapshots"
        },
        "warnings": {
          "title": "Sensorwarnungen"
        },
        "dominantCodesDescription": "Am häufigsten beobachtete RF-Codes im aktuellen Diagnose-Snapshot.",
        "noDominantCodes": "Keine dominanten RF-Codes in diesem Snapshot.",
        "showingTopCodes": "Es werden die häufigsten RF-Codes angezeigt.",
        "anomalyReview": {
          "title": "Prüfung von Anomalien",
          "description": "Prüfe RF-Codes, die zu angelernten Sensoren zu gehören scheinen, aber keine vertrauenswürdigen Auslösecodes sind.",
          "empty": "Keine ungelösten RF-Anomalien.",
          "unresolved": "Ungelöst",
          "associated": "Zugeordnet",
          "dismissed": "Verworfen",
          "doesNotTrigger": "Löst keinen Alarm aus",
          "associateNonTriggering": "Als nicht auslösend zuordnen",
          "dismiss": "Verwerfen",
          "restore": "Wiederherstellen",
          "unassociate": "Zuordnung aufheben",
          "markAsBattery": "Als Batterie markieren",
          "markAsTamper": "Als Sabotage markieren",
          "autoEvidenceNote": "Automatische Nachweise markieren nur mögliche Begleit- oder Statuscodes. Eine Art wie Sabotage oder Status muss manuell oder durch ausdrückliche Gerätenachweise bestätigt werden. Die RF Bridge kann eine schwache Batterie nicht erkennen.",
          "seenInLastActivations": "In {{count}} der letzten {{total}} akzeptierten Aktivierungen gesehen",
          "seenInLastActivations_one": "In {{count}} der letzten {{total}} akzeptierten Aktivierungen gesehen"
        }
      },
      "detail": {
        "selectTitle": "Sensor auswählen",
        "selectDescription": "Wähle in der Liste einen Sensor aus, um ihn hier anzusehen.",
        "summary": "Zusammenfassung",
        "summaryDescription": "Verwalte die Identität des Sensors und die Metadaten der Übersteuerung.",
        "name": "Name",
        "nameHelp": "Anzeigename im Panel",
        "userTypeOverride": "Übersteuerung des Benutzertyps",
        "userTypeOverrideHelp": "Optionale manuelle Übersteuerung. Lass sie leer, um das abgeleitete Verhalten beizubehalten.",
        "useInferredType": "Abgeleiteten Typ verwenden",
        "sensorId": "Sensor-ID",
        "effectiveType": "Wirksamer Typ",
        "userType": "Benutzertyp",
        "inherited": "Geerbt",
        "inferredType": "Abgeleiteter Typ",
        "managedZone": "Verwaltete Zone",
        "managedOrigin": "Verwaltete Herkunft",
        "confidence": "Konfidenz",
        "created": "Erstellt",
        "saveChanges": "Änderungen speichern",
        "resetChanges": "Änderungen zurücksetzen",
        "alarmRouting": "Alarm-Weiterleitung",
        "alarmRoutingDescription": "Wie dieser Sensor derzeit von der Alarmverarbeitung ausgewertet wird.",
        "alarmState": "Alarmzustand",
        "currentArmMode": "Aktueller Scharfschaltmodus",
        "triggerPathNow": "Auslösepfad jetzt",
        "blockReason": "Blockiergrund",
        "noTriggerContext": "Kein aktiver Auslösekontext",
        "blocked": "Blockiert",
        "notBlocked": "Nicht blockiert",
        "recognition": "Erkennung",
        "recognitionDescription": "Aktuelle Auslösebefugnis und Zustand der Erkennung.",
        "recognitionMode": "Erkennungsmodus",
        "triggerGate": "Auslöse-Schranke",
        "totalAttempts": "Versuche insgesamt",
        "recognizedBursts": "Erkannte Bursts",
        "suppressionRatio": "Unterdrückungsquote",
        "lastSuppressedReason": "Letzter Unterdrückungsgrund",
        "triggerCapableCodes": "Auslösefähige Codes",
        "triggerCapableHelp": "Codes, die diesen Sensor auslösen dürfen",
        "associatedOnlyCodes": "Nur zugeordnete Codes",
        "associatedOnlyHelp": "Zugehörige Codes, die keine anfänglichen Auslöseanker sind",
        "stateLearning": "Zustandslernen",
        "stateLearningDescription": "Türzustands-Buckets, Semantik und Nachweise zu Übergängen.",
        "stateKind": "Zustandsart",
        "learningStatus": "Lernstatus",
        "semanticMapping": "Semantische Zuordnung",
        "mappingReady": "Zuordnung bereit",
        "mappingSource": "Quelle der Zuordnung",
        "transitions": "Übergänge",
        "longIdleResolutions": "Auflösungen nach langer Ruhe",
        "bucketA": "Signal A",
        "bucketAHelp": "Aktueller Zustands-Bucket A",
        "bucketB": "Signal B",
        "bucketBHelp": "Aktueller Zustands-Bucket B",
        "seedBucketA": "Start-Bucket A",
        "seedBucketAHelp": "Anfängliche Anlern-Seeds der A-Seite",
        "seedBucketB": "Start-Bucket B",
        "seedBucketBHelp": "Anfängliche Anlern-Seeds der B-Seite",
        "noStateTitle": "Kein dauerhaftes Zustandsmodell",
        "noStateDescription": "Dieser Sensor stellt derzeit kein dauerhaftes Zustandsmodell bereit.",
        "diagnosticsSummary": "Zusammenfassung der Diagnose",
        "diagnosticsSummaryDescription": "Eine einfache Zusammenfassung tieferer Laufzeitsignale. Die vollständigen Aufschlüsselungen findest du unter „Diagnose“.",
        "anomaliesDetected": "Erkannte Anomalien",
        "recognitionSuppressions": "Unterdrückungen der Erkennung",
        "sliceEmptyCount": "Anzahl „Slice leer“",
        "advancedDiagnostics": "Erweiterte Diagnose",
        "availableInDiagnostics": "In der Diagnose verfügbar",
        "viewDiagnostics": "Diagnose ansehen",
        "codes": "Codes",
        "codesDescription": "Nur lesbare Gruppen von Zugehörigkeits- und Auslösecodes.",
        "primarySignatureCodes": "Primäre Codes / Signaturcodes",
        "primarySignatureHelp": "Primäre Zugehörigkeitsanker",
        "baseline": "Basis",
        "baselineHelp": "Zugehörige Basiscodes",
        "triggerCapable": "Auslösefähig",
        "triggerCapableInitialHelp": "Anfängliche Auslöseanker",
        "secondaryAssociated": "Sekundär / zugeordnet",
        "secondaryAssociatedHelp": "Zugehörige nicht auslösende Codes",
        "editPairedCodes": "Angelernte Codes bearbeiten",
        "actionsDescription": "Sichere, sensible und gefährliche Wartungsvorgänge.",
        "safe": "Sicher",
        "sensitive": "Sensibel",
        "dangerous": "Gefährlich",
        "saveNameType": "Name/Typ speichern",
        "resetLearning": "Lernen zurücksetzen",
        "resetLearningAndOverride": "Lernen zurücksetzen und Übersteuerung löschen",
        "deleteSensor": "Sensor löschen",
        "openClosedOverride": "Übersteuerung offen / geschlossen",
        "needsBothSides": "Es werden zuerst beide Türseiten A und B benötigt",
        "mappingConfidence": "Sicherheit {{confidence}} – {{reason}}",
        "unmapped": "nicht zugeordnet",
        "swap": "Tauschen",
        "automatic": "Automatisch",
        "lastSeen": "Zuletzt gesehen",
        "primaryCodes": "Primäre Codes",
        "secondaryCodes": "Sekundäre Codes",
        "acceptedValues": "Zulässige Werte"
      },
      "codeList": {
        "none": "Keine",
        "codes": "Codes",
        "copied": "{{title}} kopiert"
      },
      "signature": {
        "title": "Angelernte Codes bearbeiten",
        "warning": "Änderungen der Signatur können die Erkennung stören, gelerntes Verhalten ungültig machen und danach ein Zurücksetzen des Lernens erfordern.",
        "currentSignature": "Aktuelle Signatur",
        "currentBaseline": "Aktuelle Basis",
        "currentTriggerCodes": "Aktuelle auslösefähige Codes",
        "proposedSignature": "Vorgeschlagene Signatur",
        "added": "Hinzugefügt",
        "removed": "Entfernt",
        "validation": "Validierung",
        "valid": "Die Signatur sieht gültig aus",
        "invalid": "Die Signatur darf nicht leer sein",
        "likelyConflicts": "Wahrscheinliche Konflikte",
        "exact": "exakt",
        "overlap": "Überlappung",
        "acknowledge": "Ich verstehe, dass dies die Erkennung stören kann",
        "typeUpdate": "Gib UPDATE ein, um fortzufahren",
        "saveCodes": "Codes speichern",
        "discardConfirm": "Nicht gespeicherte Änderungen an der Signatur verwerfen?"
      },
      "time": {
        "never": "Nie",
        "none": "Keine",
        "noRecentActivity": "Keine aktuelle Aktivität",
        "justNow": "Gerade eben",
        "secondsAgo": "vor {{count}} s",
        "secondsAgo_one": "vor {{count}} s",
        "minutesAgo": "vor {{count}} Min.",
        "minutesAgo_one": "vor {{count}} Min.",
        "hoursAgo": "vor {{count}} Std.",
        "hoursAgo_one": "vor {{count}} Std."
      },
      "warnings": {
        "mappingPending": {
          "label": "Offen/geschlossen noch nicht bekannt",
          "description": "Dieser Sensor muss noch geprüft werden, bevor RUBISE seine RF-Aktivität vollständig einordnen kann.",
          "effect": "Der Sensor wird möglicherweise erkannt, aber manches Verhalten ist noch nicht vertrauenswürdig.",
          "recommendedAction": "Öffne „Sensoren“ und prüfe die Zuordnung des Sensors."
        },
        "modeBlocked": {
          "label": "Modus blockiert",
          "description": "Dieser Sensor hat Aktivität, die für einen oder mehrere Alarmmodi blockiert ist.",
          "effect": "Aktivität wird möglicherweise in Modi ignoriert, in denen der Sensor nicht auslösen darf.",
          "recommendedAction": "Prüfe die Moduseinstellungen und Zonenzuweisungen des Sensors."
        },
        "suppressed": {
          "label": "Unterdrückt",
          "description": "Dieser Sensor hat Aktivität, die derzeit durch Sicherheitsregeln der RF Bridge unterdrückt wird.",
          "effect": "Unterdrückte Aktivität wird nicht als vertrauenswürdiger Auslöser aufgewertet.",
          "recommendedAction": "Öffne die Diagnose und prüfe die letzte RF-Aktivität, bevor du das Verhalten änderst."
        },
        "needsReview": {
          "label": "Prüfung nötig",
          "description": "Dieser Sensor hat gelerntes Verhalten oder Metadaten, die geprüft werden sollten.",
          "effect": "RUBISE funktioniert möglicherweise weiter, aber der Sensor ist eventuell nicht optimal eingeordnet.",
          "recommendedAction": "Öffne „Sensoren“ und bestätige Sensortyp, Raum und Auslöseverhalten."
        },
        "noTriggerAnchor": {
          "label": "Kein Auslöseanker",
          "description": "RUBISE hat für diesen Sensor keinen vertrauenswürdigen auslösefähigen RF-Code erkannt.",
          "effect": "Der Sensor kann den Alarm möglicherweise nicht auslösen, bis ein zuverlässiger Code gelernt wurde.",
          "recommendedAction": "Löse den Sensor normal aus oder lerne ihn erneut an, damit RUBISE den richtigen Code lernen kann."
        },
        "common": {
          "whatItMeans": "Was das bedeutet:",
          "effect": "Auswirkung:",
          "recommendedAction": "Was zu tun ist:"
        },
        "anomaly": {
          "label": "Anomalie",
          "description": "Dieser Sensor sendet RF-Codes, die nicht zu seinem normalen gelernten Verhalten passen.",
          "effect": "Manche Codes stehen möglicherweise für Sabotage, Wiederherstellung, Status oder gerätespezifische Signale.",
          "recommendedAction": "Prüfe die Diagnose und entscheide, ob die zusätzlichen Codes nur zugeordnet bleiben oder nach wiederholten Nachweisen aufgewertet werden sollen."
        },
        "override": {
          "label": "Übersteuerung",
          "description": "Dieser Sensor hat manuelle Einstellungen, die das gelernte Verhalten der RF Bridge übersteuern.",
          "effect": "Manuelle Entscheidungen haben Vorrang vor dem automatischen Lernen.",
          "recommendedAction": "Prüfe den Sensor, falls die Übersteuerung nicht mehr nötig ist."
        },
        "sliceEmpty": {
          "label": "Slice leer",
          "description": "RUBISE konnte aus der letzten RF-Aktivität keinen brauchbaren Aktivierungs-Slice ableiten.",
          "effect": "Für Lernen und Diagnose liegen zu diesem Sensor möglicherweise weniger Nachweise vor.",
          "recommendedAction": "Löse den Sensor erneut aus und prüfe die Diagnose, falls die Warnung bleibt."
        },
        "codeEvidence": {
          "label": "Code-Nachweis",
          "description": "Dieser Sensor hat RF-Code-Nachweise, die für eine automatische Aufwertung noch nicht stark genug sind.",
          "effect": "RUBISE behandelt den Code vorsichtig, bis wiederholte Aktivität seine Rolle bestätigt.",
          "recommendedAction": "Nutze den Sensor normal und prüfe, ob der Code nur zugeordnet bleiben soll."
        }
      },
      "status": {
        "idle": "Leerlauf",
        "success": "Erfolgreich",
        "failed": "Fehlgeschlagen",
        "duplicate": "Duplikat",
        "latestOutcome": "Letztes Anlernergebnis",
        "warning": "Warnung",
        "review": "Prüfung nötig",
        "confirm": "Bestätigen"
      },
      "warningFilters": {
        "override": "Übersteuerung",
        "mapping_pending": "Offen/geschlossen noch nicht bekannt",
        "suppressed": "Unterdrückt",
        "mode_blocked": "Modus blockiert",
        "unresolved": "Ungelöst",
        "no_trigger_anchor": "Kein Auslöseanker",
        "anomaly": "Anomalie",
        "needs_review": "Prüfung nötig",
        "slice_empty": "Slice leer",
        "code_evidence": "Code-Nachweis"
      },
      "sort": {
        "name": "Name",
        "activity": "Aktivität",
        "type": "Typ",
        "created": "Erstellt"
      },
      "sensors": {
        "description": "Angelernte Sensoren suchen, filtern und ansehen.",
        "searchPlaceholder": "Name, ID oder Codes suchen",
        "type": "Typ",
        "warning": "Warnung",
        "sort": "Sortieren",
        "liveViewOpen": "Live-Ansicht offen",
        "resetFilters": "Filter zurücksetzen",
        "filtersActive": "Filter aktiv",
        "clearFilters": "Filter löschen",
        "activeSearch": "Suche: {{value}}",
        "activeType": "Typ: {{value}}",
        "activeWarning": "Warnung: {{value}}",
        "noMatch": "Keine Sensoren passen zu den aktuellen Filtern",
        "noMatchDescription": "Lösche die Suche oder die Warnfilter.",
        "backToSensors": "Zurück zu den Sensoren",
        "empty": {
          "title": "Noch keine angelernten RF-Sensoren",
          "description": "Starte das Anlernen, um einen neuen RF-Tür-, PIR-, Fernbedienungs- oder unbekannten Sensor zu lernen."
        },
        "details": {
          "triggerCapableCodes": "Auslösefähige Codes",
          "triggerCapableDescription": "Codes, denen zum Aktivieren dieses RF-Sensors vertraut wird.",
          "associatedCodes": "Zugeordnete nicht auslösende Codes",
          "associatedDescription": "Codes, die zu diesem Sensor gehören, etwa Sabotage-, Überwachungs-, Status- oder unbekannte sekundäre Signale. Sie lösen den Alarm nicht aus.",
          "unresolvedAnomalies": "Ungelöste Anomalien",
          "noAssociatedCodes": "Keine zugeordneten nicht auslösenden Codes.",
          "noUnresolvedAnomalies": "Keine ungelösten Anomalien."
        },
        "lifecycleRemovedTitle": "Entfernte RF-Sensoren",
        "lifecycleRemovedBody": "Die RF Bridge bewahrt diese Datensätze auf, damit sie sicher wiederhergestellt werden können. Wiederhergestellte Sensoren bleiben deaktiviert.",
        "lifecycleSuppressedTitle": "Unterdrückte RF-Signaturen",
        "lifecycleSuppressedBody": "Vergiss eine unterdrückte Signatur, damit sich dasselbe RF-Gerät erneut anlernen lässt."
      },
      "pairing": {
        "control": "Anlernsteuerung",
        "controlDescription": "Starte ein Anlernfenster und beobachte seinen aktuellen Zustand.",
        "window": "Anlernfenster",
        "windowHelp": "Standard sind {{defaultSeconds}} s. Du kannst je Sitzung ein Fenster zwischen {{minSeconds}} s und {{maxSeconds}} s wählen.",
        "finalizing": "Wird abgeschlossen – späte Bursts werden noch {{seconds}} s angenommen",
        "active": "Anlernen aktiv – noch {{remaining}} s eines Fensters von {{window}} s",
        "notRunYet": "Es wurde noch kein Anlernen ausgeführt.",
        "manualAdd": "Sensor manuell hinzufügen",
        "manualAddDescription": "Nur für Fortgeschrittene: Ausweichmöglichkeit, um einen Sensor direkt aus bekannten Codes hinzuzufügen.",
        "optionalDisplayName": "Optionaler Anzeigename",
        "typeOverride": "Typ übersteuern",
        "unknownUnset": "Unbekannt / nicht gesetzt",
        "signatureCodes": "Signaturcodes",
        "signaturePlaceholder": "Ein Code pro Zeile oder durch Kommas getrennt",
        "signatureHelp": "Füge nur die zugehörigen Signaturcodes hinzu. Die Sensor-ID wird automatisch erzeugt.",
        "result": "Anlernergebnis",
        "resultDescription": "Letztes Anlernergebnis und zugehörige Codegruppen.",
        "diagnostics": "Anlerndiagnose",
        "diagnosticsDescription": "Auswahl des Gewinners und Zusammenfassung des Anlernprofils.",
        "summaryMode": "Modus",
        "summaryWinnerReject": "Gewinner / Verworfen",
        "summaryCoverage": "Abdeckung",
        "summaryMargin": "Abstand",
        "stateAnchorPrimaryCodes": "Primäre Codes der Zustandsanker",
        "familyAuxiliaryCodes": "Hilfscodes der Familie",
        "companionOnlyCodes": "Nur Begleitcodes",
        "rawPairingProfile": "Rohes Anlernprofil",
        "lastCreated": "Letztes Anlernen hat {{sensor}} angelegt",
        "lastDuplicate": "Das letzte Anlernen entsprach einem vorhandenen Sensor.",
        "lastFailed": "Das letzte Anlernen ist fehlgeschlagen: {{reason}}",
        "pairedWithAuxiliary": "Mit Hilfscodes angelernt",
        "pairedAsDoorFamilySensor": "Als Sensor der Türfamilie angelernt",
        "pairedAsSimpleSensor": "Als einfacher Sensor angelernt",
        "matchedExistingSensor": "Vorhandenen Sensor {{sensor}} zugeordnet",
        "failedGeneric": "Anlernen fehlgeschlagen.",
        "openSensor": "Sensor öffnen",
        "openExistingSensor": "Vorhandenen Sensor öffnen",
        "pairAnother": "Weiteren anlernen",
        "openDiagnostics": "Diagnose öffnen",
        "title": "RF-Sensor anlernen",
        "description": "Öffne ein temporäres Anlernfenster und löse einen RF-Sensor aus.",
        "disabled": "Anlernen ist nicht verfügbar, solange die RF Bridge deaktiviert ist.",
        "status": {
          "idle": "Leerlauf",
          "listening": "Lauscht",
          "success": "Erfolgreich",
          "failed": "Fehlgeschlagen",
          "duplicate": "Duplikat"
        },
        "profile": {
          "title": "Was lernst du an?",
          "auto": {
            "label": "Auto / Smart-Erkennung",
            "description": "RUBISE analysiert die RF-Aktivität und wählt automatisch das beste Sensormodell. Das ist der Standard und funktioniert bei den meisten Sensoren gut."
          },
          "doorContact": {
            "label": "Tür- / Kontaktsensor",
            "description": "Für Offen/Geschlossen-Sensoren wie Türen, Fenster, Tore, Schubladen oder Kontaktsensoren. RUBISE verlangt Nachweise für beide Zustände, bevor er als vertrauenswürdiger Türsensor gespeichert wird."
          },
          "pirMotion": {
            "label": "PIR- / Bewegungssensor",
            "description": "Für Bewegungsmelder. RUBISE erwartet wiederholte bewegungsartige Aktivierungen ohne dauerhafte Offen/Geschlossen-Zustände."
          },
          "remoteOther": {
            "label": "Fernbedienung / Taste / Sonstiges",
            "description": "Für Fernbedienungen, Panik-Tasten, Türklingeln, Einmal-Sensoren oder unbekannte RF-Geräte. RUBISE behandelt sie nicht als Tür-/Kontaktsensor, es sei denn, du prüfst sie später."
          }
        },
        "instructions": {
          "auto": "Verwendet die vorhandene automatische Anlernlogik. Am besten, wenn du unsicher bist oder der Sensor ein ungewöhnliches RF-Verhalten hat.",
          "doorContact": "Führe bei Tür-/Kontaktsensoren beim Anlernen 3 vollständige Öffnen-/Schließen-Zyklen durch. Warte zwischen den Bewegungen 2 bis 3 Sekunden, damit RUBISE die Zustände klar trennen kann.\n\nBeispiel:\nÖffnen -> 2-3 s warten -> Schließen -> 2-3 s warten -> Öffnen -> 2-3 s warten -> Schließen -> 2-3 s warten -> Öffnen -> 2-3 s warten -> Schließen\n\nLerne einen Türsensor nicht mit nur einer Bewegung an. RUBISE braucht beide Zustände, um ihn sicher als Tür-/Kontaktsensor zu verwenden.",
          "pirMotion": "Löse den Bewegungsmelder beim Anlernen mehrmals aus. Warte zwischen den Auslösungen ein paar Sekunden, falls der Sensor eine Sperrzeit hat.",
          "remoteOther": "Verwende das für Fernbedienungen, Tasten, Türklingeln, Panik-Tasten oder RF-Geräte, die keinen dauerhaften Offen/Geschlossen-Zustand darstellen."
        },
        "lastNeedsReview": "Das letzte Anlernen braucht eine Prüfung: {{reason}}",
        "confirm": {
          "title": "Neuer RF-Sensor gefunden",
          "detectedType": "Erkannter Typ",
          "expectedProfile": "Erwartetes Profil",
          "triggerCapableCodes": "Auslösefähige Codes",
          "nonTriggeringCodes": "Nur zugeordnete / nicht auslösende Codes",
          "stateMapping": "Zuordnung des Zustands offen/geschlossen",
          "warnings": "Warnungen"
        },
        "review": {
          "title": "Anlernen braucht Prüfung"
        },
        "validation": {
          "autoMode": "Der Auto-Modus hat das vorhandene Anlernverhalten beibehalten.",
          "guidedConfirmRequired": "Prüfe den erkannten RF-Sensor, bevor du ihn speicherst.",
          "doorTwoStateConfirmed": "Das Anlernen als Tür-/Kontaktsensor hat vertrauenswürdige Nachweise für beide Zustände gefunden.",
          "pirStatelessTriggerConfirmed": "Das bewegungsartige Anlernen hat zuverlässige Auslösenachweise gefunden.",
          "remoteStatelessTriggerConfirmed": "Das Anlernen als Fernbedienung/Taste hat zuverlässige Auslösenachweise gefunden.",
          "doorMissingSecondState": "Das Anlernen der Tür ist unvollständig. RUBISE hat nur einen zuverlässigen Türzustand erkannt und ihn deshalb nicht als vertrauenswürdigen Tür-/Kontaktsensor gespeichert.",
          "doorSemanticMappingAmbiguous": "Die Zuordnung des Türzustands ist mehrdeutig. Bestätige die Seiten offen/geschlossen, bevor du ihn als Tür-/Kontaktsensor vertraust.",
          "doorSecondSideOnlyAnomaly": "Die zweite Türseite erschien nur als Anomalie oder nicht auslösender Nachweis.",
          "doorNoTriggerAnchor": "Beim Anlernen der Tür wurde kein auslösefähiger Ankercode gefunden.",
          "pirLooksTwoState": "Das sieht eher nach einem Tür-/Kontaktsensor als nach einem PIR-Bewegungsmelder aus.",
          "pirNoReliableTrigger": "Beim Anlernen des PIR wurde kein zuverlässiger Auslösecode gefunden.",
          "remoteLooksTwoState": "Das sieht eher nach einem Tür-/Kontaktsensor als nach einer Fernbedienung/Taste aus.",
          "ownerConflict": "Beim Anlernen wurden Codes gefunden, die anscheinend zu einem anderen Sensor gehören.",
          "duplicateSensor": "Das Anlernen entsprach einem vorhandenen Sensor.",
          "notEnoughEvidence": "Beim Anlernen wurden nicht genug zuverlässige RF-Nachweise gesammelt."
        },
        "actions": {
          "tryAgain": "Anlernen erneut versuchen",
          "saveAsUnknown": "Als unbekannten / zustandslosen Sensor speichern",
          "saveForReview": "Nur zur Prüfung speichern",
          "confirmSave": "Speichern bestätigen",
          "saveAsPirAnyway": "Trotzdem als PIR speichern",
          "saveAsRemoteAnyway": "Trotzdem als Fernbedienung/Taste speichern"
        },
        "lastPendingConfirmation": "Das letzte Anlernen kann bestätigt werden: {{reason}}",
        "sharedCodesWarning": "Wird auch von einem anderen Sensor verwendet: {{codes}}. Diese Codes lösen diesen Sensor nie aus.",
        "openSettings": "RF-Einstellungen öffnen",
        "signalsHeard": "Gehörte Signale: {{count}}",
        "failure": {
          "noSignal": "RUBISE hat kein Signal gehört. Prüfe, ob das RF-Modul online ist, bring den Sensor näher heran und versuche es erneut.",
          "tooFew": "RUBISE hat nicht genug deutliche Signale gehört. Löse den Sensor 3- oder 4-mal im Abstand einiger Sekunden aus und versuche es erneut."
        },
        "doorNow": {
          "question": "Ist die Tür gerade offen oder geschlossen?",
          "help": "So weiß RUBISE, welches Signal „offen“ heißt, und das Schließen der Tür sieht nie wie ein Öffnen aus.",
          "notSure": "Nicht sicher",
          "savedOpen": "Gespeichert: Die Tür ist offen.",
          "savedClosed": "Gespeichert: Die Tür ist geschlossen."
        }
      },
      "actions": {
        "startPairing": "Anlernen starten",
        "openSensors": "Sensoren öffnen",
        "openImportExport": "Import / Export öffnen",
        "openDiagnostics": "Diagnose öffnen",
        "openLiveView": "Live-Ansicht öffnen",
        "openSystemSettings": "Einstellungen der RF Bridge öffnen",
        "openDiagnosticsFiltered": "Diagnose öffnen",
        "openSensorsFiltered": "Sensoren öffnen",
        "openSensor": "Sensor öffnen",
        "dismissAllAnomalies": "Alle Anomalien verwerfen",
        "openSettings": "Einstellungen öffnen"
      },
      "settings": {
        "exposeBinarySensors": {
          "label": "Binärsensoren der RF Bridge bereitstellen",
          "description": "Legt binary_sensor-Entitäten in Home Assistant für integrierte Sensoren der RF Bridge an. Schalte das aus, wenn RUBISE die RF-Sensoren nur intern verwalten soll.",
          "warningDuplicateAvoidance": "Sensoren der RF Bridge werden in jedem Fall im Tab „RF Bridge“ verwaltet. Deaktiviere die Bereitstellung, um doppelte binary_sensor-Zeilen in Home Assistant zu vermeiden."
        },
        "title": "Einstellungen der RF Bridge",
        "status": {
          "title": "Laufzeitstatus",
          "description": "Schreibgeschützter Status für integrierte Laufzeit, Ausgabe externer Kompatibilitätsereignisse, angelernte Sensoren und aufbewahrte Bursts."
        },
        "pairing": {
          "title": "Anlernen und Aufbewahrung",
          "description": "Stelle das Anlernfenster, die Sicherheitsspanne für späte Bursts und die Kapazität für Diagnose-Bursts ein."
        },
        "runtime": {
          "title": "Laufzeit und externe Integrationen",
          "description": "Steuere die integrierte Aufnahme, die Ausgabe externer Kompatibilitätsereignisse und optionale Entitäten in Home Assistant."
        },
        "description": "Konfiguriere die integrierte RF-Aufnahme, die Ausgabe externer Kompatibilitätsereignisse, Anlernfenster und die Kapazität der aufbewahrten Diagnose."
      },
      "disabled": {
        "title": "Die RF Bridge ist deaktiviert",
        "description": "Gespeicherte RF-Sensoren und Diagnose bleiben verfügbar. Anlernen und Live-Aufnahme erfordern, dass die integrierte Laufzeit der RF Bridge aktiviert wird."
      },
      "codeKinds": {
        "batteryLow": "Batterie schwach",
        "tamper": "Sabotage",
        "supervision": "Überwachung",
        "status": "Statuscode",
        "unknownSecondary": "Unbekannter sekundärer Code",
        "other": "Anderer Code",
        "associated": "Zugeordneter Code",
        "trigger": "Auslösecode",
        "unknownCompanion": "Unbekannter Begleitcode",
        "possibleCompanion": "Möglicher Begleitcode",
        "possibleStatusCompanion": "Möglicher Status-/Begleitcode",
        "possibleBatteryStatusCompanion": "Möglicher Batterie-/Statusbegleiter",
        "possibleTamperStatusCompanion": "Möglicher Sabotage-/Statusbegleiter"
      },
      "help": {
        "actions": {
          "openPairing": "Anlernen öffnen",
          "openSensors": "Sensoren öffnen",
          "openSystem": "Systemeinstellungen öffnen",
          "openImportExport": "Import / Export öffnen",
          "openDiagnostics": "Diagnose öffnen"
        },
        "registry": {
          "services": "Dienste der RF Bridge",
          "sensorTypes": "Verwaltete RF-Sensortypen",
          "compatibilityEvents": "Optionale Kompatibilitätsereignisse",
          "anomalyActions": "Verfügbare Aktionen zur Prüfung von Anomalien",
          "pairingProfiles": "Von dieser Version unterstützte Anlernprofile",
          "warningCategories": "Kategorien der Diagnosewarnungen"
        },
        "sections": {
          "setup": {
            "title": "Ersteinrichtung",
            "points": {
              "1": "Verbinde den Empfänger oder die ESPHome-Brücke in Home Assistant und prüfe sie.",
              "2": "Aktiviere die integrierte RF Bridge in den Systemeinstellungen.",
              "3": "Lege fest, ob eigenständige Kompatibilitätsereignisse während der Migration verarbeitet werden sollen.",
              "4": "Vermeide doppelte maßgebliche Pipelines, die denselben Frame zweimal aufnehmen.",
              "5": "Öffne die Diagnose und prüfe, dass Beobachtungen eintreffen, bevor du mit dem Anlernen beginnst."
            },
            "summary": "Aktiviere eine maßgebliche Laufzeit und prüfe einen sauberen RF-Empfang.",
            "intro": "Beginne mit dem Hardware-Empfang, aktiviere dann den integrierten Manager und lerne erst danach Alarmsensoren an."
          },
          "pairing": {
            "title": "Anlern-Leitfaden",
            "points": {
              "1": "Türkontakt: Beginne im geschlossenen Zustand, starte das Anlernen „Tür- / Kontaktsensor“ und öffne und schließe ihn dann mehrmals.",
              "2": "PIR: Lass ihn zur Ruhe kommen, starte das Anlernen „PIR- / Bewegungssensor“ und löse dann mehrmals getrennt Bewegung aus.",
              "3": "Fernbedienung: Starte das Anlernen „Fernbedienung / Taste / Sonstiges“ und drücke wiederholt nur die gewünschte Taste.",
              "4": "Prüfe vor dem Bestätigen die primären Auslösecodes und die sekundären Status-Nachweise.",
              "5": "Eine doppelte Signatur wird abgelehnt, weil eine RF-Identität nicht sicher zu zwei Einträgen gehören kann.",
              "6": "Ist die Aufnahme verrauscht oder mehrdeutig, brich ab und wiederhole sie, statt eine Zuordnung zu erzwingen."
            },
            "summary": "Erfasse gezielte, wiederholte physische Aktionen innerhalb eines begrenzten Anlernfensters.",
            "intro": "Lerne ein Gerät nach dem anderen in einer funkruhigen Umgebung an und verwende das passende Profil."
          },
          "anomalies": {
            "title": "Prüfung von Anomalien",
            "points": {
              "1": "Ordne nur gut verstandene Nachweise zu Sabotage, Überwachung oder Status zu.",
              "2": "Das Verwerfen blendet eine geprüfte Anomalie aus; es macht den Code nicht auslösefähig.",
              "3": "Hebe die Zuordnung eines Codes auf, wenn spätere Nachweise zeigen, dass er nicht zum Sensor gehört.",
              "4": "Wiederhole nach jeder Änderung am Modell kontrollierte Tests."
            },
            "intro": "Anomalien sind Beobachtungen, die noch nicht sicher zum gelernten Modell passen.",
            "summary": "Klassifiziere oder verwirf Nachweise, ohne sie versehentlich zum Alarmauslöser aufzuwerten."
          },
          "troubleshooting": {
            "title": "Fehlerbehebung",
            "summary": "Finde Fehler, indem du Transport, Zugehörigkeit, Lernen und Richtlinie der Reihe nach prüfst.",
            "points": {
              "1": "Keine Aktivität: Prüfe Stromversorgung des Empfängers, Protokolle, Frequenz, Protokollunterstützung, Antenne und Aufnahmekonfiguration.",
              "2": "Anlernen findet nichts: Geh näher heran, erhöhe die gezielten Wiederholungen und verringere den RF-Verkehr in der Nähe.",
              "3": "Duplikat abgelehnt: Suche den bestehenden Eigentümer, statt einen zweiten Eintrag anzulegen.",
              "4": "Erkannt, aber kein Alarm: Prüfe Auslösebefugnis, Aktivierungsstatus des Sensors, Zone, Modus und aktuellen Alarmzustand.",
              "5": "Falscher Zustand offen/geschlossen: Wiederhole saubere Richtungstests und prüfe die Nachweise der Zuordnung.",
              "6": "Zu viele Anomalien: Prüfe Rauschen des Empfängers und Platzierung der Hardware, bevor du Codes manuell klassifizierst."
            },
            "intro": "Beginne am Empfänger und gehe die Verarbeitung der Reihe nach durch, statt mehrere Einstellungen gleichzeitig zu ändern."
          },
          "esphome": {
            "title": "Verhältnis zu ESPHome",
            "points": {
              "1": "Verwende den dokumentierten RF-Aufnahmedienst von RUBISE oder die unterstützte Ereignisbrücke.",
              "2": "Halte Geheimnisse in der Konfiguration von ESPHome/Home Assistant, nie in RF-Diagnosen oder Exporten.",
              "3": "Prüfe das erzeugte ESPHome-YAML vor dem Flashen und teste den Empfang, bevor du Alarmzonen aktivierst."
            },
            "summary": "ESPHome kann RF-Beobachtungen transportieren; RUBISE bleibt die Instanz für die Erkennung.",
            "intro": "Ein ESPHome-Empfänger kann erfasste Daten für Home Assistant und RUBISE bereitstellen, ohne Alarmentscheidungen zu treffen."
          },
          "what": {
            "title": "Was die RF Bridge tut",
            "summary": "Verbindet gängige 433-MHz-Sensoren mit der verwalteten Alarmverarbeitung von RUBISE.",
            "points": {
              "1": "Verwende sie für kompatible Türkontakte, PIR-Bewegungsmelder, Fernbedienungen und ähnliche einseitige RF-Geräte.",
              "2": "RF ist oft nicht authentifiziert und einseitig. Betrachte es als Alarmeingang, nicht als Identitätsnachweis.",
              "3": "Die RF Bridge ersetzt weder Benutzer, Zonen, Modi, den Sensor-Manager noch die Zustandsmaschine des Alarms."
            },
            "intro": "Die integrierte RF Bridge empfängt Funkbeobachtungen, gruppiert Bursts, erkennt angelernte Geräte und gibt normalisierte Sensoraktivität aus."
          },
          "sensorManagement": {
            "title": "RF-Sensoren verwalten",
            "points": {
              "1": "Ein angelernter RF-Sensoreintrag speichert Metadaten zu Erkennung und Lernen.",
              "2": "Ein Eintrag im Sensor-Manager steuert Name, Typ, Aktivierungsstatus, Zone und Alarmverhalten.",
              "3": "Ein optionaler binary_sensor in Home Assistant ist eine Komfortprojektion, nicht die maßgebliche RF-Quelle.",
              "4": "Das Löschen oder Deaktivieren einer Ebene bedeutet nicht, dass jede andere Ebene entfernt wurde."
            },
            "summary": "Kenne den Unterschied zwischen angelernten RF-Einträgen, verwalteten Sensoren und HA-Entitäten.",
            "intro": "Das Register der RF Bridge besitzt die Funkidentität; der Sensor-Manager besitzt die alarmbezogene Konfiguration."
          },
          "edgeCases": {
            "title": "Wichtige Sonderfälle",
            "points": {
              "1": "Eine physische Aktion erzeugt häufig viele doppelte Frames; die Burst-Unterdrückung ist erwartet.",
              "2": "Batterie- oder Überwachungsframes können ohne Benutzeraktion eintreffen.",
              "3": "Ein verlorener Schließen-Frame kann einen projizierten Kontaktzustand bis zur nächsten Beobachtung veraltet lassen.",
              "4": "Zwei Geräte mit überlappenden Kennungen dürfen nicht mit widersprüchlicher Zugehörigkeit zugewiesen werden.",
              "5": "Störsender, Replay, Interferenzen oder eine leere Batterie können einen zuverlässigen Empfang verhindern."
            },
            "intro": "Einfache RF-Geräte haben echte Einschränkungen, die sich durch Konfiguration nicht ganz beseitigen lassen.",
            "summary": "Plane doppelte Frames, Batteriemeldungen, Störungen und die Zustandsunsicherheit einseitiger Geräte ein."
          },
          "security": {
            "title": "Sicherheit und Datenschutz",
            "points": {
              "1": "Verwende keine RF-Fernbedienung oder keinen RF-Sensor als alleinigen Identitätsfaktor für die Autorisierung eines sensiblen Unscharfschaltens.",
              "2": "Nutze PIN, Tag oder andere verwaltete Zugangsdaten über die normale Autorisierungsverarbeitung von RUBISE.",
              "3": "Veröffentliche nie rohe RF-Codes, Zugangsdaten, PINs oder Signaturen des Haushalts in Screenshots oder öffentlichen Protokollen.",
              "4": "Begrenze die Bereitstellung von Kompatibilitätsereignissen und schütze Home Assistant, MQTT, ESPHome und den Netzwerkzugang.",
              "5": "Halte eine getestete Sicherung bereit und prüfe ungewöhnliche RF-Aktivität, bevor du neuen Zuordnungen vertraust."
            },
            "intro": "Die meisten günstigen 433-MHz-Sensoren bieten weder starke Authentifizierung noch Vertraulichkeit.",
            "summary": "Betrachte RF als beobachtbare, wiederholbare Eingabe und halte sensible Nachweise aus der Routine-Oberfläche heraus."
          },
          "frequency": {
            "title": "433-MHz-Kompatibilität",
            "summary": "Die Frequenz allein garantiert keine Protokollkompatibilität.",
            "points": {
              "1": "Prüfe vor dem Kauf von Hardware die Frequenz des Geräts und die örtlichen Funkvorschriften.",
              "2": "Verschlüsselte, Rolling-Code-, bidirektionale oder proprietäre Produkte lassen sich möglicherweise nicht anlernen.",
              "3": "Die Reichweite hängt von Antennen, Wänden, Störungen, Batterien und der Platzierung des Empfängers ab."
            },
            "intro": "Ein Empfänger muss die Modulation und das Protokoll unterstützen, die der physische Sensor erzeugt."
          },
          "zonesModes": {
            "title": "Zonen und Scharfschaltmodi",
            "points": {
              "1": "Weise den verwalteten Sensor nach dem Anlernen der vorgesehenen Zone zu.",
              "2": "Nimm diese Zone in jedem Scharfschaltmodus gezielt auf oder schließe sie aus.",
              "3": "Prüfe mit Live-Aktivität und einem kontrollierten Scharfschalttest den gesamten Weg."
            },
            "summary": "Zuerst erfolgt die Erkennung; die aktuelle Alarmrichtlinie entscheidet über die Folge.",
            "intro": "Eine gültige RF-Aktivierung kann durch die Konfiguration von Zone und Modus absichtlich blockiert werden."
          },
          "architecture": {
            "title": "Wie Daten RUBISE erreichen",
            "intro": "RUBISE trennt den Funktransport von Erkennung und Alarmautorisierung.",
            "points": {
              "1": "Ein Empfänger erfasst einen Frame, und eine vertrauenswürdige Integration leitet eine normalisierte Beobachtung weiter.",
              "2": "Die RF Bridge gruppiert wiederholte Frames zu Bursts und ordnet sie einem zugehörigen angelernten Sensor zu.",
              "3": "Ein erkanntes Ereignis gelangt in den Sensor-Manager, wo die Regeln für Zone und Modus angewendet werden.",
              "4": "Rohe RF-Frames dürfen Alarmübergänge nicht direkt aufrufen oder die verwaltete Sensorverarbeitung umgehen."
            },
            "summary": "Empfänger zu ESPHome oder Integration, dann Erkennung, Sensor-Manager und Alarmlogik."
          },
          "testing": {
            "title": "Checkliste für sicheres Testen",
            "points": {
              "1": "Lass den Alarm unscharf und prüfe, dass der Empfänger das physische Gerät sieht.",
              "2": "Lerne ein Gerät an und prüfe Name, Typ und die Zugehörigkeit der Signatur.",
              "3": "Teste mit der Live-Aktivität jeden vorgesehenen Zustand oder jede Bewegungsauslösung.",
              "4": "Prüfe, dass Begleit-/Statusverkehr nicht als auslösefähig markiert ist.",
              "5": "Weise die richtige Zone zu und prüfe die Aufnahme im vorgesehenen Scharfschaltmodus.",
              "6": "Führe einen kontrollierten Scharfschalttest durch, wobei eine autorisierte Methode zum Unscharfschalten bereitsteht."
            },
            "intro": "Eine erfolgreiche Funkaufnahme allein ist kein Alarmtest von Anfang bis Ende.",
            "summary": "Prüfe Empfang, Erkennung, Richtlinie und Alarmverhalten Ebene für Ebene."
          },
          "diagnostics": {
            "title": "Diagnose und Warnungen",
            "points": {
              "1": "„Offen/geschlossen noch nicht bekannt“ und „kein Auslöseanker“ weisen auf unvollständiges Lernen hin.",
              "2": "„Modus blockiert“ bedeutet, dass die Erkennung gelang, die Alarmrichtlinie aber einen Alarm verhinderte.",
              "3": "„Unterdrückt“ weist meist auf einen doppelten Burst oder nicht auslösenden Begleitverkehr hin.",
              "4": "„Prüfung nötig“, Anomalie und Code-Nachweise erfordern eine bewusste Deutung durch einen Menschen.",
              "5": "Lade die Diagnose für den Support herunter, behandle die Datei aber als sensible Metadaten des Haushalts."
            },
            "summary": "Lies Nachweise, Unterdrückung und Richtlinien-Blockaden, ohne rohe Signale des Haushalts offenzulegen.",
            "intro": "Die Diagnose erklärt die Qualität der Erkennung und warum eine Beobachtung zu einer Aktivierung wurde oder nicht."
          },
          "sensorBehavior": {
            "title": "Sensorverhalten und Lernen",
            "points": {
              "1": "Primäre Codes kennzeichnen Aktivierungsnachweise, die beim gezielten Anlernen gelernt wurden.",
              "2": "Sekundäre Codes können Batterie, Sabotage, Überwachung, Status oder unbekannten Begleitverkehr darstellen.",
              "3": "Das Lernen verbessert sich mit sauberen, wiederholten Beobachtungen aus der Praxis.",
              "4": "Setze das Lernen nur zurück, wenn Nachweise veraltet sind oder eine gezielte Hardwareänderung es erfordert."
            },
            "summary": "Wiederholte Beobachtungen trennen Auslösenachweise von Batterie-, Sabotage- und Überwachungsverkehr.",
            "intro": "Viele RF-Sensoren senden mehrere zusammengehörige Codes; nicht jeder zugehörige Code sollte den Alarm aktivieren."
          },
          "doorMapping": {
            "title": "Zuordnung von Tür offen und geschlossen",
            "summary": "Der Türzustand braucht vertrauenswürdige Richtungsnachweise.",
            "points": {
              "1": "Nutze beim Anlernen gezielte Öffnen-und-Schließen-Zyklen und vermeide, andere RF-Geräte zu bewegen.",
              "2": "„Offen/geschlossen noch nicht bekannt“ bedeutet: RUBISE erkennt den Sensor, weiß aber nicht, welches Signal „offen“ heißt.",
              "3": "Erzwinge keine Zustandszuordnung aus einer einzelnen Beobachtung.",
              "4": "Teste beide Übergänge in der Live-Aktivität, bevor du dich auf den Offen/Geschlossen-Verlauf verlässt."
            },
            "intro": "Ein angelernter Kontakt kann erkannt werden, bevor RUBISE sicher weiß, welche Beobachtung offen oder geschlossen bedeutet."
          },
          "importExport": {
            "title": "Import, Export und Wiederherstellung",
            "summary": "Prüfe Änderungen am Register, bevor du sie anwendest.",
            "points": {
              "1": "Exportiere vor größeren Wartungsarbeiten am RF-Register.",
              "2": "Prüfe einen Import und sieh dir sichere, doppelte und konfliktbehaftete Signaturen an.",
              "3": "„Nur sicher hinzufügen“ ist der vorsichtige Standard; „Konflikte ersetzen“ und „Alles ersetzen“ erfordern eine bewusste Prüfung.",
              "4": "Importe ersetzen nach der Wiederherstellung keinen kontrollierten physischen Test."
            },
            "intro": "Exporte bewahren die Konfiguration angelernter Sensoren für Migration und Wiederherstellung; Importe können mit bestehender Zugehörigkeit in Konflikt geraten."
          },
          "binarySensors": {
            "title": "Optionale Binärsensoren in Home Assistant",
            "points": {
              "1": "Diese Entitäten spiegeln den verwalteten RF-Zustand und sind optional.",
              "2": "Das Ausschalten deaktiviert die interne RF-Erkennung von RUBISE nicht.",
              "3": "Führe die projizierte Entität nicht als doppelte Alarmquelle wieder in RUBISE ein."
            },
            "intro": "RUBISE kann für integrierte RF-Sensoren binary_sensor-Entitäten in HA anlegen.",
            "summary": "Stelle erkannte Zustände für Dashboards und Automatisierungen bereit, ohne einen zweiten Alarmpfad zu schaffen."
          },
          "triggerAuthority": {
            "title": "Zugehörigkeit und Auslösebefugnis",
            "points": {
              "1": "Das Anlernen belegt, dass Codes zu einem RF-Sensoreintrag gehören.",
              "2": "Auslösefähige Codes sind eine engere Teilmenge, die durch Aktivierungsnachweise gestützt wird.",
              "3": "Nicht auslösende Begleitcodes können die Diagnose aktualisieren, ohne eine Aktivierung auszugeben.",
              "4": "Aktivierungsstatus des Sensors, Zonenzugehörigkeit, Scharfschaltmodus, Umgehungen und Alarmzustand gelten weiterhin."
            },
            "summary": "Ein erkannter Code darf nicht automatisch auslösen.",
            "intro": "Zugehörigkeit gewährt keine Auslösebefugnis. RUBISE verlangt ausdrücklich gelernte Auslösenachweise und die normale Alarmrichtlinie."
          },
          "compatibility": {
            "title": "Externe Kompatibilitätsereignisse",
            "summary": "Veröffentliche geprüfte Aktivität der integrierten RF Bridge für Automatisierungen und andere Integrationen.",
            "points": {
              "1": "Aktiviere die Ausgabe nur, wenn eine vertrauenswürdige Automatisierung oder Integration den öffentlichen Ereignisvertrag braucht.",
              "2": "Die Ereignisnamen bleiben stabil: rf_bridge_burst, rf_bridge_frame, Sensor, Batterie und Anlernergebnisse.",
              "3": "Jedes ausgegebene Ereignis trägt Markierungen der integrierten Herkunft und normalisierte Felder.",
              "4": "Behandle RF-Werte und Sensorkennungen als private Telemetrie des Haushalts."
            },
            "intro": "Externe Kompatibilitätsereignisse sind optionale Ereignisse, die nur ausgegeben werden. RUBISE behandelt extern ausgelöste rf_bridge_*-Ereignisse nie als RF-Eingang."
          },
          "advanced": {
            "title": "Erweiterter Modus und Dienstreferenz",
            "points": {
              "1": "Nutze Dienste für kontrollierte Aufnahme, Anlernen, Export/Import, Startmeldung und das Zurücksetzen des Lernens.",
              "2": "Dienstaufrufe prüfen die Nutzdaten weiterhin und laufen über den Manager der RF Bridge.",
              "3": "Bearbeite Signaturen nur manuell, wenn du das physische Verhalten erfasst und überprüft hast."
            },
            "summary": "Verwende Low-Level-Werkzeuge nur, wenn der normale geführte Ablauf nicht ausreicht.",
            "intro": "Der erweiterte Modus zeigt Nachweise und Wartungssteuerungen; er lockert keine Sicherheitsregeln des Alarms."
          }
        },
        "backToOverview": "Zurück zur Übersicht",
        "context": {
          "what": {
            "title": "Neu bei der RF Bridge?",
            "description": "Sieh dir Architektur, Ersteinrichtung und Sicherheitsgrenzen an, bevor du anlernst."
          },
          "openGuide": "Passenden Leitfaden öffnen",
          "diagnostics": {
            "title": "Warnungen in sichere Aktionen umsetzen",
            "description": "Nutze Nachweise und die Prüfung von Anomalien, ohne unsichere RF-Codes aufzuwerten."
          },
          "pairing": {
            "title": "Mit einer gezielten Testfolge anlernen",
            "description": "Sieh dir sensorspezifische Anlernschritte, erwartete Aufnahmen und den Umgang mit Duplikaten an."
          },
          "sensorManagement": {
            "title": "Zugehörigkeit und Auslösebefugnis verstehen",
            "description": "Erfahre, wie sich angelernte Einträge, verwaltete Sensoren, Zonen, Modi und optionale HA-Entitäten unterscheiden."
          },
          "importExport": {
            "title": "Sichern, ohne unsichere Konflikte zu importieren",
            "description": "Sieh dir Validierung, Zusammenführungsstrategien und den Inhalt eines RF-Exports an."
          },
          "settings": {
            "title": "Die integrierte Laufzeit konfigurieren",
            "description": "Aktiviere in dieser eigenen Einstellungsansicht die RF-Verarbeitung, Kompatibilitätsereignisse, Entitäten in Home Assistant und die Aufbewahrung des Anlernens."
          }
        },
        "safetyTitle": "Sicherheitsgrenze",
        "snapshot": {
          "paired": "Angelernte RF-Sensoren",
          "binarySensors": "HA-Binärsensoren",
          "runtime": "Integrierte Laufzeit",
          "compatEvents": "Senden älterer Ereignisse",
          "bursts": "Gespeicherte Diagnose-Bursts",
          "externalEvents": "Kompatibilität eigenständiger Ereignisse"
        },
        "jumpLabel": "Zum Hilfeabschnitt der RF Bridge springen",
        "title": "Leitfaden zu Einrichtung und Sicherheit der RF Bridge",
        "snapshotTitle": "Snapshot der aktuellen Installation",
        "snapshotUnavailable": "Live-Snapshot der RF Bridge nicht verfügbar",
        "loadFailed": "Die Hilfeansicht konnte nicht geladen werden.",
        "snapshotUnavailableHelp": "Der Leitfaden bleibt verfügbar. Die Laufzeit-Metadaten konnten nicht geladen werden, und es wurde kein RF-Verhalten geändert.",
        "snapshotDescription": "Datenschutzfreundliche Zahlen und Schalter aus dem aktuellen Register der RF Bridge. Rohe RF-Codes werden hier nie angezeigt.",
        "failureIsolation": "Anlernen, Erkennung und Alarmbetrieb der RF Bridge sind nicht betroffen. Versuche den Leitfaden erneut oder nutze weiter die anderen Tabs.",
        "description": "Erfahre, wie 433-MHz-Geräte RUBISE erreichen, wie du Sensoren sicher anlernst, die Diagnose deutest und testest, ohne Alarmschutz zu schwächen.",
        "safetySummary": "Rohe RF-Frames dürfen den Anlern- und Erkennungsmanager der RF Bridge nicht umgehen. Das Anlernen legt die Zugehörigkeit fest; die normalen Prüfungen von Sensor-Manager, Zone, Modus und Alarm entscheiden weiterhin, ob ein Ereignis auslösen kann.",
        "loading": "Leitfaden der RF Bridge wird geladen …",
        "eventsOutputOnly": "Diese Ereignisse sind nur ausgehend. RUBISE reagiert nicht auf rf_bridge_*-Ereignisse, die von anderen Systemen ausgelöst werden.",
        "eventField": "Feld",
        "eventFieldType": "Typ",
        "eventFieldRequired": "Erforderlich"
      },
      "errors": {
        "codeOwnedByOtherSensor": "Einer dieser RF-Codes gehört bereits zu einem anderen Sensor und wurde daher nicht gespeichert. Öffne diesen Sensor oder lerne erneut an."
      }
    },
    "esphome": {
      "title": "ESPHome-Manager",
      "yamlBuilder": "YAML-Builder",
      "devices": "Verwaltete Geräte",
      "managedDevices": "Verwaltete ESPHome-Geräte",
      "discoveryResults": "Erkennungsergebnisse",
      "relay": "Relais",
      "stateChecker": "Zustandsprüfer",
      "alarmPanel": "Alarmzentrale",
      "manager": {
        "intro": "Füge ESPHome-Geräte hinzu, die bereits mit Home Assistant verbunden sind, weise ihnen ihre Rolle in RUBISE Home Alarm zu und sieh dir die für sie erzeugten rollenspezifischen Dienste an.",
        "discoveryHint": "Die Erkennung ist freiwillig. Erkannte Geräte werden nie verwaltet, bis du sie hinzufügst.",
        "discovering": "Suche läuft …",
        "discover": "ESPHome erkennen",
        "reloadBridge": "Bridge neu laden",
        "addManually": "Manuell hinzufügen",
        "noManagedDevices": "Noch keine verwalteten ESPHome-Geräte. Nutze die Erkennung oder füge ein Gerät manuell hinzu.",
        "discoveryIntro": "ESPHome-Geräte werden aus den Geräte-/Entitätsregistern von Home Assistant erkannt. Die Ableitung der Rolle ist vorsichtig; prüfe oder übersteuere die Rolle vor dem Speichern.",
        "noDiscoveryResults": "Es wurden keine ESPHome-Geräte gefunden. Du kannst ein Gerät trotzdem manuell über sein ESPHome-Knoten-/Dienstpräfix hinzufügen.",
        "availableEntities": "Verfügbare Entitäten",
        "alreadyManaged": "Bereits verwaltet",
        "addDevice": "Verwaltetes ESPHome-Gerät hinzufügen",
        "editDevice": "Verwaltetes ESPHome-Gerät bearbeiten",
        "fingerprint": {
          "actions": {
            "diagnostics": "Diagnose",
            "refresh": "Status aktualisieren",
            "openBuilder": "Firmware-Builder öffnen",
            "openStage2": "Firmware für Stufe 2 öffnen",
            "reviewUnprotected": "Ungeschützten Modus prüfen"
          },
          "permission": {
            "enabled": "Aktiviert",
            "disabled": "Deaktiviert",
            "unknown": "Nicht verifiziert"
          },
          "registration": {
            "ready": "Registriert",
            "unknown": "Nicht verifiziert",
            "pending": "Registrierung ausstehend"
          },
          "labels": {
            "readinessReason": "Bereitschaft",
            "actionRegistration": "Erforderliche Aktionen",
            "haPermission": "HA-Berechtigung für Aktionen",
            "lastManifest": "Letztes Firmware-Manifest"
          },
          "stage": "Stufe {{stage}}",
          "grow": {
            "ready": "Initialisiert",
            "unknown": "Nicht verifiziert",
            "failed": "Initialisierung fehlgeschlagen"
          },
          "methods": {
            "unknown": "Nicht gemeldet",
            "enhanced_github": "Erweitert über GitHub",
            "native_two_flash": "Nativ mit zwei Flashs",
            "unprotected_native": "Nativ ungeschützt",
            "enhanced_local_copy": "Erweitert mit lokaler Kopie"
          },
          "notObserved": "Nicht beobachtet",
          "readiness": {
            "unknown": "Bereitschaft unbekannt"
          },
          "refreshing": "Fingerabdruck-Status wird aktualisiert …",
          "statusRefreshed": "Fingerabdruck-Bereitschaft aktualisiert.",
          "title": "Fingerabdruck-Sicherheit und Bereitschaft",
          "openingBuilder": "Die verknüpfte Firmware-Definition wird geöffnet …",
          "statusRefreshFailed": "Die Fingerabdruck-Bereitschaft konnte nicht aktualisiert werden.",
          "builderUnavailable": "Mit diesem Leser ist keine passende Definition im YAML-Builder verknüpft.",
          "help": "Der ESPHome-Manager besitzt Firmware und physische Modulsicherheit. Der Zugangsdaten-Manager besitzt Benutzerzuordnungen und das Einlernen."
        },
        "modern": {
          "notLinked": "Nicht verknüpft",
          "relayTransport": {
            "healthy": "In Ordnung",
            "disconnected": "Getrennt",
            "unknown": "Keine Prüfung beobachtet",
            "transport_unconfirmed": "Transport nicht bestätigt",
            "application_error": "Home-Alarm-Route nicht verfügbar"
          },
          "groups": {
            "credential_reader": "Zugangsdaten-Leser",
            "relay": "Relais",
            "alarm_panel": "Alarmzentralen",
            "other": "Andere Geräte",
            "state_checker": "Zustandsprüfer"
          },
          "availability": {
            "online": "Online",
            "unavailable": "Nicht verfügbar",
            "waiting": "Wartet"
          },
          "actions": {
            "details": "Details",
            "copy": "Kopieren",
            "testReader": "Leser testen",
            "more": "Weitere Aktionen",
            "toggle": "{{name}} aktivieren oder deaktivieren"
          },
          "sections": {
            "removed": "Entfernte Geräte",
            "suppressed": "Unterdrückte Erkennungen"
          },
          "discovery": {
            "reachable": "Erreichbar",
            "unknownRole": "Rolle unbekannt",
            "prefixConflict": "Präfix-Konflikt",
            "noLiveEntities": "Keine Live-Entitäten",
            "addressConflict": "HA-Adresskonflikt",
            "resolveFirst": "Zuerst in HA lösen",
            "cleanupCandidate": "Kandidat für HA-Bereinigung",
            "identityChanged": "Knotenidentität geändert",
            "conflictHelp": "RUBISE verknüpft es nicht automatisch neu. Löse zuerst den widersprüchlichen ESPHome-Eintrag in Home Assistant."
          },
          "drawer": {
            "overview": "Übersicht",
            "diagnostics": "Diagnose",
            "entities": "Entitäten",
            "services": "Dienste",
            "navigation": "Gerätedetails"
          },
          "labels": {
            "role": "Rolle",
            "state": "Zustand",
            "origin": "Herkunft",
            "availability": "Verfügbarkeit",
            "entities": "Entitäten",
            "services": "Dienste",
            "node": "ESPHome-Knoten",
            "lastEvent": "Letztes Ereignis",
            "lastProbe": "Letzte Prüfung",
            "haDevice": "Gerät in Home Assistant",
            "capabilities": "Fähigkeiten",
            "profile": "Rollenprofil",
            "probeResult": "Prüfergebnis",
            "readerChannel": "Leserkanal",
            "relayTransport": "Relais-Transport",
            "credentialClass": "Zugangsdaten-Klasse",
            "inputs": "Zugangsdaten-Eingaben",
            "lastActivity": "Letzte sichere Aktivität",
            "lastProbeSuccess": "Letzte erfolgreiche Prüfung",
            "bootAnnouncement": "Startmeldung",
            "transport": "Transport der Native API",
            "synchronization": "Zustandssynchronisierung",
            "pendingReboot": "Grund des ausstehenden Neustarts",
            "recoveryLevel": "Stufe des Wiederherstellungs-Backoffs"
          },
          "manual": "Manuell",
          "deviceCountOne": "1 Gerät",
          "deviceCount": "{{count}} Geräte",
          "deviceCount_one": "{{count}} Gerät",
          "unknownNode": "Unbekannter Knoten",
          "outgoingServices": "Home Assistant an ESPHome",
          "navigation": "Ansichten des ESPHome-Managers",
          "incomingServices": "ESPHome an Home Alarm",
          "health": {
            "online": "Mit Home Assistant verbunden.",
            "fingerprintReady": "Der Fingerabdruck-Leser ist bereit.",
            "disabled": "Das Gerät ist in RUBISE deaktiviert.",
            "waiting": "Wartet auf den Zustand einer verknüpften Entität.",
            "fingerprintAction": "Die Fingerabdruck-Sicherheit braucht Aufmerksamkeit.",
            "firmwareAction": "Die Fingerabdruck-Firmware braucht Aufmerksamkeit.",
            "unavailable": "Derzeit ist keine verknüpfte Entität verfügbar."
          },
          "subtitle": "{{count}} verwaltete Geräte",
          "subtitle_one": "{{count}} verwaltetes Gerät",
          "copied": "In die Zwischenablage kopiert.",
          "sectionHelp": {
            "removed": "Von der Erkennung ausgeschlossen.",
            "discovered": "In Home Assistant gefundene Kandidaten.",
            "suppressed": "Die automatische erneute Erkennung ist blockiert."
          },
          "entitySummary": "{{count}} verknüpfte Entitäten aus Home Assistant",
          "entitySummary_one": "{{count}} verknüpfte Entität aus Home Assistant",
          "notObserved": "Seit dem Neustart nicht beobachtet",
          "noEntities": "Es sind keine Entitäten aus Home Assistant verknüpft.",
          "serviceCount": "{{incoming}} eingehend · {{outgoing}} ausgehend",
          "copyFailed": "Konnte nicht in die Zwischenablage kopiert werden.",
          "noOutgoingServices": "Keine ausgehenden Dienste für diese Rolle.",
          "noIncomingServices": "Keine eingehenden Dienste für diese Rolle.",
          "noFingerprint": "Dieser Leser meldet keine Fingerabdruck-Fähigkeit.",
          "noReaderDiagnostics": "Für diese Geräterolle sind keine leserspezifischen Diagnosen verfügbar.",
          "bootAnnouncement": {
            "pending": "Ausstehend",
            "received": "Empfangen"
          },
          "synchronization": {
            "pending": "Ausstehend",
            "ready": "Bereit",
            "unavailable": "Nicht verfügbar",
            "unknown": "Nicht beobachtet"
          },
          "transportHealthySyncUnavailable": "Transport in Ordnung, Zustandssynchronisierung nicht verfügbar.",
          "form": {
            "role": "Rolle",
            "chooseRole": "Rolle wählen",
            "deviceLabel": "Gerätebezeichnung",
            "haDeviceId": "HA-Geräte-ID",
            "noBuilderLink": "Keine Builder-Verknüpfung",
            "bridgeBehavior": "Verhalten der Bridge",
            "credentialReader": "Zugangsdaten-Leser",
            "entityIds": "Verknüpfte Entitäts-IDs",
            "suggestedRole": "Vorgeschlagene Rolle: {{role}}.",
            "node": "ESPHome-Knoten / Dienstpräfix",
            "builderModule": "Verknüpftes Modul im YAML-Builder",
            "deviceLabelHelp": "Anzeigename, der nur in Home Alarm angezeigt wird.",
            "roleRequired": "Wähle vor dem Speichern eine Rolle für das verwaltete Gerät.",
            "nodeHelp": "Wird verwendet, um Dienstnamen wie node_alarm_state_update zu bilden.",
            "roleHelp": "Legt das erzeugte Dienstprofil für eingehende und ausgehende Dienste fest.",
            "haDeviceIdHelp": "Optionale Geräte-ID aus dem Register. Die Erkennung füllt sie automatisch aus, wenn verfügbar.",
            "entityIdsHelp": "Optionale, durch Kommas getrennte Entitäten, die für Kontext und künftige Ableitung von Fähigkeiten dienen.",
            "builderModuleHelp": "Nur eine optionale Beziehung. Builder-YAML und die Verwaltung des Live-Geräts bleiben unabhängig.",
            "bridgeBehaviorHelp": "Eingehende ESPHome-Dienste zum Scharf- und Unscharfschalten nutzen den normalen Alarmpfad von Home Assistant mit dem übergebenen Code oder der PIN. Sie umgehen nie PIN- oder Sperrprüfungen."
          },
          "purge": {
            "title": "{{name}} endgültig löschen",
            "resetSecurity": "Modulsicherheit zurücksetzen",
            "keepSecurityHelp": "Ohne dieses Zurücksetzen bleibt das Modul gesperrt. RUBISE behält das Passwort, damit das Modul wieder hinzugefügt werden kann.",
            "deleteSlot": "Einen Vorlagen-Slot löschen",
            "deleteAll": "Alle Fingerabdruck-Vorlagen löschen",
            "warning": "Diese ESPHome-Konfiguration endgültig löschen. Fingerabdruck-Zugangsdaten dieser Inkarnation werden sofort widerrufen. Die Bereinigung der Hardware läuft jetzt, wenn möglich, und bleibt für das genaue ausgemusterte Gerät ausstehend, wenn es offline ist."
          },
          "confirm": {
            "restore": "{{name}} wiederherstellen?",
            "rediscovery": "Erneute Erkennung von {{name}} erlauben?",
            "remove": "{{name}} aus dem ESPHome-Manager entfernen? Seine RUBISE-Dienste und abgeleitete Zugangsdaten-Berechtigung werden widerrufen, der Verlauf bleibt aber erhalten, und das Gerät kann deaktiviert wiederhergestellt werden."
          },
          "feedback": {
            "reloaded": "ESPHome-Bridge neu geladen.",
            "purged": "Verwaltetes ESPHome-Gerät endgültig gelöscht.",
            "enabled": "Gerät aktiviert und Bridge neu geladen.",
            "disabled": "Gerät deaktiviert und Bridge neu geladen.",
            "rediscoveryAllowed": "Die automatische erneute Erkennung ist wieder erlaubt.",
            "saved": "Verwaltetes ESPHome-Gerät gespeichert und Bridge neu geladen.",
            "discoveryFound": "Die Erkennung hat {{count}} ESPHome-Gerätekandidaten gefunden.",
            "discoveryFound_one": "Die Erkennung hat {{count}} ESPHome-Gerätekandidaten gefunden.",
            "excluded": "Verwaltetes ESPHome-Gerät ausgeschlossen und Bridge neu geladen.",
            "restored": "Verwaltetes ESPHome-Gerät im deaktivierten Zustand wiederhergestellt.",
            "operationFailed": "Der Vorgang im ESPHome-Manager wurde nicht abgeschlossen. Aktualisiere den Gerätestatus, bevor du es erneut versuchst.",
            "partialFailure": "Die Konfiguration wurde gespeichert, aber ein Folgevorgang steht noch aus oder ist fehlgeschlagen. Prüfe den Gerätestatus und versuche es erneut."
          }
        },
        "relay": {
          "labels": {
            "actionPermission": "HA-Berechtigung für Aktionen",
            "expectedFirmware": "Erwartete Firmware",
            "observedFirmware": "Beobachtete Firmware",
            "connection": "Ermittelte Verbindung",
            "connectionEvidence": "Nachweis der Verbindung",
            "lastIngressResult": "Ergebnis der letzten Aufnahme",
            "actionRegistered": "RF-Aktion registriert",
            "lastIngress": "Letzte akzeptierte RF-Aufnahme",
            "ingressCounts": "Aufnahme empfangen / akzeptiert / abgelehnt"
          },
          "actions": {
            "regenerateV3": "Neu erzeugen und v3 flashen",
            "openBuilder": "Firmware-Builder des Relais öffnen"
          },
          "health": {
            "applicationError": "Der Round-Trip der Native API funktioniert, aber die integrierte RF-Route ist nicht verfügbar.",
            "firmwareUpdateRequired": "Die Firmware des Relais ist inkompatibel oder ihr gespeichertes Artefakt ist veraltet. Neu erzeugen und v3 flashen."
          }
        }
      },
      "help": {
        "title": "Hilfe",
        "required": "Erforderlich",
        "sensitive": "Sensibel",
        "roles": {
          "alarm_panel": {
            "title": "Alarmzentrale",
            "description": "Ein Tastenfeld-/Display-Gerät, das Live-Zustand und Richtlinien-Aktualisierungen erhält und über die normale Sicherheitsverarbeitung von RUBISE Absichten zum Scharf-/Unscharfschalten, für Zugangsdaten, zum Anlernen und für Notfälle anfordert."
          },
          "title": "Verwaltete Rollen",
          "state_checker": {
            "title": "Zustandsprüfer",
            "description": "Ein Anzeige- oder LED-Statusgerät, das Alarmzustand, Auslösung, Sensor-, Anlern- und SOS-Aktualisierungen erhält. Home Assistant bleibt maßgeblich."
          },
          "relay": {
            "title": "RF-Empfänger-Bridge",
            "description": "Empfängt rohe oder normalisierte RF-Sensoraktivität und leitet sie an RUBISE weiter. Diese Rolle ist kein allgemeiner Controller für eine physische Sirene, ein Blitzlicht oder ein Ausgangsrelais."
          }
        },
        "copyExample": "Beispiel kopieren",
        "builder": {
          "title": "YAML-Builder",
          "description": "Der YAML-Builder erstellt eine unterstützte Ausgangskonfiguration und einen Dienstvertrag für ein gewähltes Board, Display und eine RUBISE-Rolle.",
          "limit": "Er ist weder das ESPHome-Dashboard noch Compiler oder Flasher. Prüfe das erzeugte YAML in deiner ESPHome-Installation, halte Geheimnisse in den ESPHome-Secrets, kompiliere es und teste die echte Hardware, bevor du dich darauf verlässt.",
          "supportedRoles": "Unterstützte Rollen",
          "supportedBoards": "Unterstützte Board-Voreinstellungen",
          "generatorVersion": "Version des Generatorvertrags",
          "guideline": "Betrachte erzeugtes YAML als funktionierendes Beispiel, nicht als einzig unterstütztes Design. Der Wert des ESPHome-Managers liegt in seinen Protokollen: rollenbasierte Dienste über die Native API, Erkennung anhand der Dienstsignatur, Synchronisierung von Zustand und Richtlinie, Verbindungsprüfungen und die Befehlssicherheit von RUBISE. Angepasstes oder von Hand geschriebenes YAML, das dieselben Dienste umsetzt, wird auf dieselbe Weise unterstützt."
        },
        "copySuccess": "Beispiel kopiert.",
        "direction": {
          "deviceToRubise": "Gerät an RUBISE",
          "rubiseToDevice": "RUBISE an Gerät"
        },
        "manager": {
          "title": "Verwaltete Geräte",
          "description": "„Verwaltete Geräte“ verbindet einen bereits in Home Assistant registrierten ESPHome-Knoten mit einer RUBISE-Rolle. Die Rolle legt fest, welche knotenbezogenen Dienste RUBISE registriert und aufruft.",
          "discovery": "Die Erkennung schlägt nur Kandidaten vor. Prüfe Knotenpräfix und Rolle, bevor du ein Gerät hinzufügst; die Ableitung der Rolle ist bewusst vorsichtig. Lade die Bridge neu, nachdem du eigene YAML-Dienste geändert hast."
        },
        "troubleshooting": {
          "title": "Fehlerbehebung",
          "item2": "Keine Zustandsaktualisierungen: Sende status_ping, prüfe, dass das Gerät aktiviert und online ist, und sieh dir dann die Protokolle von ESPHome und Home Assistant an.",
          "item3": "Befehl abgelehnt: Lies command_result; prüfe Alarmzustand, Modusverfügbarkeit, PIN-Richtlinie, Berechtigungen und Sperre.",
          "item1": "Fehlende Dienste: Prüfe Knotenpräfix, Rolle, erzeugte API-Dienste, Neuladen der Bridge und die Aktionsberechtigung in Home Assistant.",
          "item4": "RF-Aktivität ignoriert: Prüfe die Rolle des RF-Empfängers und sende entweder gültige rohe Frames oder ein vollständiges normalisiertes Sensorereignis.",
          "item7": "Ein Hilfe-Beispiel ist veraltet: Nutze die genaue hier gezeigte Liste der Laufzeitdienste und melde die Schemaversion zusammen mit der sicheren Diagnose.",
          "item6": "Erzeugtes YAML wird nicht mehr validiert: Vergleiche Änderungen an ESPHome-Releases und erzeuge neu, führe dann die ESPHome-Prüfung und das Kompilieren erneut aus.",
          "item5": "Display oder Tastenfeld verhält sich falsch: Vergleiche erzeugtes Board, Display, Drehung, Abmessungen, Pins und Einstellungen der Touch-/Tastenmatrix mit der echten Hardware."
        },
        "openBuilder": "YAML-Builder öffnen",
        "availableRoles": "Verfügbar für Rollen",
        "limitations": {
          "title": "Aktuelle Einschränkungen",
          "item1": "Der ESPHome-Manager kompiliert, flasht, aktualisiert oder repariert keine ESPHome-Firmware.",
          "item3": "Die Rolle des RF-Empfängers bietet keinen allgemeinen Vertrag für ein physisches Alarm-Ausgangsrelais.",
          "item2": "Rollenerkennung und Hardware-Ableitung sind Vorschläge, kein Nachweis für Verdrahtung oder Fähigkeit.",
          "item4": "Eigenes YAML und Komponenten von Drittanbietern liegen in der Verantwortung des Administrators und können sich zwischen ESPHome-Releases ändern.",
          "item5": "Die Annahme eines Dienstes bestätigt, dass RUBISE eine Anfrage verarbeitet hat; sie beweist nicht, dass ein physisches Display, ein Summer, Leser oder Relais richtig gehandelt hat.",
          "item6": "fingerprint_delete_all kann vom erzeugten YAML der Alarmzentrale als lokaler Kompatibilitäts-Hook deklariert werden, aber RUBISE ruft ihn derzeit nicht über den verwalteten Laufzeitvertrag auf."
        },
        "testing": {
          "title": "Ablauf für sicheres Testen",
          "step1": "Halte einen funktionierenden Wiederherstellungsweg bereit und sichere das bereitgestellte YAML.",
          "step4": "Nutze status_ping und sieh dir den zurückgegebenen Zustand an, bevor du Steuerungen testest.",
          "step2": "Prüfe und kompiliere vor dem Flashen; Warnungen sind kein Nachweis für die Hardware.",
          "step3": "Prüfe WLAN, Native API, Verschlüsselung, OTA und Zeitsynchronisierung.",
          "step5": "Teste jeweils eine autorisierte Aktion, während der Alarm unscharf ist und kein Vorfall aktiv ist.",
          "step6": "Prüfe command_result, Verlauf, PIN-Sperre, Verhalten bei erneuter Verbindung und physische Eingänge am echten Gerät."
        },
        "filterRole": "Dienste nach Rolle filtern",
        "setup": {
          "title": "Vollständige Einrichtungsanleitung",
          "step1": "Installiere ESPHome und füge die ESPHome-Integration zu Home Assistant hinzu.",
          "step4": "Prüfe und kompiliere das YAML in deiner ESPHome-Installation, bevor du das Gerät flashst.",
          "step2": "Lege ein Modul im YAML-Builder an, wähle Rolle und unterstützte Hardware und erzeuge dann das YAML.",
          "step3": "Prüfe Substitutions, Pins, Display-Verdrahtung, API-Verschlüsselung, OTA-Authentifizierung und WLAN-Geheimnisse.",
          "step7": "Lade die ESPHome-Bridge neu und prüfe, dass die erwarteten knotenbezogenen Dienste in den Entwicklerwerkzeugen von Home Assistant vorhanden sind.",
          "step5": "Füge das Gerät zu Home Assistant hinzu und aktiviere „Dem Gerät erlauben, Aktionen in Home Assistant auszuführen“, wenn es RUBISE-Dienste aufruft.",
          "step6": "Öffne „Verwaltete Geräte“, erkenne den Knoten oder füge ihn hinzu, prüfe sein Dienstpräfix und weise die passende Rolle zu.",
          "step8": "Teste zuerst die Zustandssynchronisierung und teste dann Befehle bei unscharfem Alarm und mit einem normalen autorisierten Zugangsmedium."
        },
        "serviceReference": {
          "title": "Vollständige Dienstreferenz",
          "description": "Dienste sind auf den ESPHome-Knoten bezogen. Ersetze <NODE> durch das konfigurierte Dienstpräfix. Dienste vom Gerät an RUBISE werden von RUBISE registriert; Dienste von RUBISE an das Gerät müssen im YAML des Geräts deklariert sein."
        },
        "filterDirection": "Dienste nach Richtung filtern",
        "pinPolicies": "PIN-Richtlinien für externe Plattformen",
        "copyError": "Das Beispiel konnte nicht kopiert werden.",
        "custom": {
          "title": "Erzeugtes oder eigenes YAML ändern",
          "warning": "Erzeuge in eine separate Datei und vergleiche die Änderungen, bevor du bereitgestelltes YAML ersetzt. Prüfe und kompiliere nach jeder Änderung an ESPHome-Version, Board, Framework, Pin, Komponente oder Dienstschema erneut.",
          "description": "Du kannst erzeugtes YAML gern für andere Boards, Displays, Tastenfelder, Layouts oder zusätzliche Sensoren anpassen oder eigenes schreiben. Halte Knotenpräfix, Dienstschlüssel, Feldnamen und Feldtypen an dieser Laufzeitreferenz ausgerichtet: Darauf stützt sich RUBISE. Behalte die erzeugte Wiederherstellungs- und Fingerabdruck-Schutzlogik bei oder setze sie neu um, wenn du sie umschreibst."
        },
        "noFields": "Dieser Dienst hat keine Nutzdatenfelder.",
        "sync": {
          "title": "Synchronisierung von Zustand, Richtlinie und Ergebnis",
          "authority": "Anfragen zum Scharf- und Unscharfschalten laufen über den normalen Befehlspfad von RUBISE. PIN-Berechtigungen, Sperre, Modusverfügbarkeit, Regeln für den ausgelösten Zustand und die globale Sperre des Scharfzustands werden durchgesetzt, bevor das Gerät ein Befehlsergebnis erhält.",
          "description": "Eine Statusabfrage des Geräts bittet RUBISE, den aktuellen Alarmzustand und, bei Alarmzentralen, die aktuelle Befehls-/PIN-Richtlinie zurückzugeben. Aktualisierungen für Zustandsprüfer und Alarmzentralen tragen Snapshots des Backends, statt einen zweiten Zustandsautomaten für den Alarm zu schaffen."
        },
        "contract": {
          "device_policy_sync": "Sendet aktuelle PIN-Anforderungen und die Richtlinie für externe Plattformen an eine Alarmzentrale.",
          "state_sync": "Fordert einen Live-Snapshot des Backend-Zustands an; Alarmzentralen erhalten außerdem die Synchronisierung der Befehlsrichtlinie.",
          "intent_pipeline": "Leitet Absichten von Tastenfeld, Zugangsdaten, Anlernen, SOS oder Nötigung in den entsprechenden Ablauf von RUBISE.",
          "sensor_pipeline": "Leitet gültige rohe RF-Frames oder normalisierte Sensoraktivität durch die passende Sensorverarbeitung von RUBISE.",
          "device_feedback": "Gibt das Befehlsergebnis des Backends zurück, damit das Gerät Rückmeldungen wie akzeptiert, abgelehnt, gesperrt oder Fehler anzeigen kann.",
          "event_or_state_update": "Sendet ein vom Backend verantwortetes Ereignis oder einen Zustands-Snapshot an das Gerät. Ein Zustellfehler ändert den Alarmzustand nicht.",
          "pairing_event": "Veröffentlicht ein Anlernsignal für den konfigurierten Anlernablauf von RUBISE; es legt nicht direkt einen Alarmsensor an.",
          "command_result": "Führt die normale Befehlsverarbeitung des Alarms in RUBISE aus und gibt, sofern unterstützt, ein strukturiertes Befehlsergebnis an das auslösende verwaltete Gerät zurück."
        },
        "unavailable": "Die ESPHome-Hilfe ist vorübergehend nicht verfügbar. Verwaltete Geräte und der YAML-Builder bleiben verfügbar.",
        "nativeApiNotice": "RUBISE-ESPHome-Module verwenden die native ESPHome-API von Home Assistant. MQTT ist für diese verwalteten Dienstverträge nicht erforderlich.",
        "description": "Richte ESPHome-Geräte für RUBISE ein, verstehe jede verwaltete Rolle und nutze die vollständige Referenz der Dienste der Native API.",
        "acceptedValues": "Zulässige Werte",
        "optional": "Optional"
      },
      "rc522": {
        "pins": {
          "mosi": "MOSI",
          "miso": "MISO",
          "clock": "Clock / SCK",
          "clockHelp": "Erforderlicher SPI-Takt des RC522.",
          "mosiHelp": "Ausgang des Controllers zum Leser.",
          "misoHelp": "Ausgang des Lesers zum Controller.",
          "resetHelp": "Optional. IRQ bleibt normalerweise unverbunden.",
          "csHelp": "Der mit SDA beschriftete Pin des RC522 ist der SPI-Chip-Select, nicht das I²C-SDA.",
          "cs": "Chip Select / SDA",
          "reset": "Reset / RST"
        },
        "spi": {
          "title": "SPI-Bus des RC522",
          "useBoardDefaults": "Empfohlene SPI-Pins für dieses Board verwenden",
          "custom": "Eigener SPI-Modus: Clock, MOSI und MISO müssen alle ausgewählt sein.",
          "resolved": "Aus dem ausgewählten Board ermittelt: Clock {clk}, MOSI {mosi}, MISO {miso}.",
          "unknownBoard": "Für dieses eigene Board sind keine SPI-Standardwerte bekannt. Schalte die Board-Standardwerte aus und wähle alle drei SPI-Pins."
        },
        "enable": "RC522-RFID/NFC-Leser aktivieren",
        "powerWarning": "Versorge den RC522 nur mit 3,3 V. Der Anschluss an 5 V kann den Leser beschädigen.",
        "description": "Der RC522 braucht einen vollständigen SPI-Bus. Clock, MOSI und MISO stammen standardmäßig aus dem ausgewählten Board-Profil."
      },
      "gpioPlanner": {
        "unverified": "Nicht verifizierte Board-Pins: {details}.",
        "planning": "Planung läuft …",
        "auto": "Automatisch gewählt",
        "removeButton": "Taste entfernen",
        "displayEnable": "Display aktivieren",
        "moveUp": "Taste nach oben verschieben",
        "hold3": "3–5 Sekunden halten",
        "moveDown": "Taste nach unten verschieben",
        "risky": "Riskante Pins: {details}.",
        "custom": "Eigene Zuweisung",
        "hold5": "5–10 Sekunden halten",
        "ledEnable": "Status-LEDs aktivieren",
        "addButton": "Physische Taste hinzufügen",
        "press": "Drücken (unter 3 Sekunden)",
        "hold10": "10 Sekunden oder länger halten",
        "shared": "{source}; gemeinsame Leitung des Busses {bus}.",
        "applied": "Ein konfliktfreier GPIO-Plan wurde angewendet.",
        "extendedTitle": "Ich verwende ein Board mit zusätzlichen GPIOs",
        "resolve": "Konflikte lösen / Empfehlungen erneut anwenden",
        "displayHelp": "Deaktiviere das bei Panels nur mit Tasten, nur mit Zugangsdaten oder ohne Display.",
        "ledHelp": "Deaktiviere das, wenn das Panel keine einzelne oder RGB-Statusanzeige hat.",
        "insufficient": "Die ausgewählten Module brauchen mehr GPIOs; prüfe die gemeldeten Zuweisungen.",
        "buttonLimit": "Bis zu acht Tasten. Jedes vollständige Halten löst beim Loslassen genau eine Aktion für diese Dauer aus.",
        "capacity": "Für {roles} bleibt kein sicherer GPIO übrig. Deaktiviere ein Modul, verkleinere das Tastenfeld oder konfiguriere unten ein größeres Board.",
        "extendedHelp": "Erlaubt die manuelle Eingabe von GPIO0–GPIO99 außerhalb des ausgewählten klassischen ESP32-Profils. Doppelte Verdrahtung ohne Bus oder bekannte elektrisch ungültige Zuweisungen bleiben dennoch unzulässig."
      },
      "fingerprintSecurity": {
        "output": {
          "copied": "Kopiert",
          "copyYaml": "YAML kopieren",
          "copyKey": "Schlüssel kopieren",
          "download": "Herunterladen",
          "title": "Erzeugtes YAML",
          "downloadStageOne": "Stufe 1 herunterladen",
          "downloadStageTwo": "Stufe 2 herunterladen",
          "copyStageOne": "YAML für Stufe 1 kopieren",
          "copyStageTwo": "YAML für Stufe 2 kopieren",
          "stageOneTitle": "Stufe 1: Modulpasswort wechseln",
          "savedApiKey": "Gespeicherter API-Verschlüsselungsschlüssel für dieses YAML",
          "stageTwoTitle": "Stufe 2: Mit dem neuen Passwort neu verbinden",
          "stageTwoLocked": "Bestätige den Abschluss von Stufe 1, um Stufe 2 anzuzeigen und freizuschalten.",
          "stageOneAck": "Ich habe Stufe 1 erfolgreich geflasht und das erzeugte Passwort griffbereit aufbewahrt.",
          "savedApiKeyHelp": "Dieser Schlüssel wird mit diesem Builder-Modul gespeichert und wiederverwendet, wenn dieses YAML neu erzeugt wird.",
          "stageTwoHelp": "Flashe diese Datei als Zweites. Sie verwendet dasselbe erzeugte Passwort und versucht keinen weiteren Wechsel.",
          "stageOneHelp": "Flashe zuerst diese Datei. Sie verbindet sich mit dem aktuellen oder dem Werkspasswort und schreibt das neue erzeugte Passwort."
        },
        "localTo": "nach",
        "consider": "Bedenke:",
        "meta": {
          "noManualFiles": "Keine manuellen Dateien",
          "oneFlash": "1 Firmware-Flash",
          "passwordBinding": "Bindung an Passwort",
          "twoFlashes": "2 Firmware-Flashs",
          "stockEsphome": "Standardkomponente von ESPHome",
          "manualCopy": "Manuelle Kopie der Komponente",
          "offlineCompile": "Offline nach lokaler Kopie",
          "noModuleIdentity": "Keine Prüfung der Modulidentität",
          "firstCompileInternet": "Internet beim ersten Kompilieren",
          "enhanced": "Bindung an Passwort und Adresse"
        },
        "default": "Empfohlener Standard",
        "title": "Sicherheit des Fingerabdruck-Moduls",
        "methods": {
          "native": {
            "title": "Nativer ESPHome-Schutz mit zwei Flashs",
            "risk": "Beide Flashs sind erforderlich. Geht das erzeugte Passwort verloren oder wird Stufe 2 übersprungen, kann das Modul unzugänglich bleiben.",
            "body": "Verwendet das Standard-ESPHome. Stufe 1 ändert das Modulpasswort; Stufe 2 verbindet sich mit demselben Passwort neu und entfernt die Anweisung zur Passwortänderung."
          },
          "unprotected": {
            "title": "Ungeschützter nativer Kompatibilitätsmodus",
            "body": "Verwendet den Standardbetrieb für Fingerabdrücke mit Slots, mit einem Flash und ohne externe Komponente.",
            "risk": "Eine erfolgreiche Kommunikation identifiziert nicht das ursprüngliche physische Modul. Ein kompatibler Ersatz mit passenden eingelernten Slots wird möglicherweise akzeptiert."
          },
          "github": {
            "title": "Erweiterter Schutz über ein fixiertes GitHub-Release",
            "risk": "Das erste Kompilieren braucht Zugriff auf GitHub. Das Release ist fixiert und ändert sich nur, wenn du bewusst eine neuere Version wählst.",
            "body": "Füge ein YAML ein und flashe einmal. ESPHome lädt die eigenständige Fingerabdruck-Komponente von RUBISE aus einem unveränderlichen Release herunter. Nach der Verbindung richtet RUBISE ein zufälliges Modulpasswort und eine Adresse ein und prüft sie."
          },
          "local": {
            "title": "Erweiterter Schutz über eine lokale Kopie der Komponente",
            "risk": "Du musst die lokale Kopie vollständig halten und manuell aktualisieren, wenn du ein neueres Komponentenprotokoll wählst.",
            "body": "Verwendet dieselbe erweiterte Komponente ohne Online-Abhängigkeit beim Kompilieren, nachdem du die fünf Komponentendateien manuell in den Ordner components von ESPHome kopiert hast."
          }
        },
        "localFiles": "Das Ziel muss genau enthalten:",
        "localIntro": "Kopiere das Release nur mit der Komponente oder kopiere",
        "nativeWarning": "Schließe Stufe 1 vor Stufe 2 ab. Beide erzeugten Dateien verwenden dasselbe Passwort. Bewahre es sicher auf; RUBISE gibt es nie in der Diagnose aus."
      },
      "builder": {
        "addModule": "Modul/Gerät hinzufügen",
        "addModuleHeading": "ESPHome-Modul hinzufügen",
        "cancel": "Abbrechen",
        "close": "Schließen",
        "configureRc522": "RC522 konfigurieren",
        "copied": "Kopiert!",
        "copySecrets": "secrets.yaml kopieren",
        "currentGenerator": "Aktueller Generator",
        "definitionValid": "Definition gültig",
        "definitionValidWarnings": "Definition gültig, mit Warnungen",
        "delete": "Löschen",
        "deleteConfirm": "{{name}} löschen?",
        "downloadSecrets": "secrets.yaml herunterladen",
        "duplicate": "Duplizieren",
        "edit": "Bearbeiten",
        "editModule": "ESPHome-Modul bearbeiten",
        "empty": "Noch keine Hardware-Module. Füge ein Modul vom Typ Relais, Zustandsprüfer, Alarmzentrale oder Zugangsdaten-Leser hinzu, um das erste ESPHome-YAML zu erzeugen.",
        "expandedHint": "Erweiterte Ansicht der aktuellen Verdrahtungsvorschau.",
        "generate": "Erzeugen",
        "generatedSecrets": "Erzeugte secrets.yaml",
        "generatedSecretsHelp": "Diese Datei enthält die Klartextwerte für die Namen der Geheimnisse, auf die das Haupt-YAML verweist. Lege diese Einträge in der secrets.yaml von ESPHome ab oder füge sie einer vorhandenen Datei hinzu.",
        "intro": "Erstelle YAML für Home-Alarm-Hardware aus gespeicherten Moduldefinitionen. Die Erzeugung für Relais, Zustandsprüfer, Alarmzentrale und Zugangsdaten-Leser nutzt denselben Builder-Ablauf.",
        "moduleDeleted": "Modul gelöscht.",
        "moduleLabel": "Modulbezeichnung",
        "moduleLabelHelp": "Gespeicherter Name im Builder, der in diesem Panel angezeigt wird; er bestimmt auch die Vorgaben für Anzeigename, Slug und Namen der Geheimnisse.",
        "moduleType": "Modultyp",
        "moduleTypeHelp": "Wähle die Rolle der Hardware. Relais, Zustandsprüfer, Alarmzentrale und Zugangsdaten-Leser nutzen denselben Builder-Ablauf, zeigen aber nur passende Steuerungen.",
        "needsConfiguration": "Braucht Konfiguration",
        "noYamlUntilValid": "Es wird kein YAML angezeigt, bis die Prüfung bestanden ist. Das Kompilieren von ESPHome findet weiterhin außerhalb von Home Assistant statt.",
        "notValidated": "Nicht geprüft",
        "save": "Speichern",
        "saving": "Wird gespeichert …",
        "scaffold": "Gerüst",
        "scaffoldOnly": "Die YAML-Erzeugung ist für diesen Typ in v1 nur ein Gerüst.",
        "toolbarHint": "Dieser Builder prüft die Konfiguration und die erzeugte Struktur, kompiliert ESPHome aber nicht innerhalb von Home Assistant.",
        "validate": "Prüfen",
        "validationBlocked": "Die Prüfung der Definition hat die Erzeugung blockiert.",
        "validationPassed": "Die Prüfung der Definition ist bestanden. Die Prüfung mit der ESPHome-CLI und das Kompilieren sind separate Prüfungen.",
        "validationWarnings": "Die Prüfung der Definition ist mit Warnungen bestanden. Die Prüfung mit der ESPHome-CLI und das Kompilieren sind separate Prüfungen.",
        "wiringPreview": "Vorschau der Verdrahtung",
        "zoomTip": "Tipp: Der Browser-Zoom oder das Zoomen mit zwei Fingern eignet sich hier gut, um enge Leitungsführungen zu prüfen.",
        "guidelineTitle": "Erzeugtes YAML ist ein Ausgangspunkt",
        "guidelineNotice": "Es funktioniert wie erzeugt, aber betrachte es als Richtlinie und passe es an deine Hardware und Bedürfnisse an. Der eigentliche Wert liegt in den Protokollen des ESPHome-Managers: Er findet jedes ESPHome-Gerät, das den Präfix des Knotens sowie die Dienstnamen und Felder seiner Rolle beibehält, hält es mit dem Alarm synchron, prüft seine Verbindung und leitet seine Befehle durch die normalen Sicherheitsprüfungen von RUBISE. Die Hilfe listet jeden Dienst auf."
      },
      "ui": {
        "actionButtons": "Aktionstasten",
        "activeBuzzer": "Aktiver Summer",
        "activeBuzzerSounder": "Aktiver Summer / Piezo-Signalgeber",
        "advanced": "Erweitert",
        "advancedPathBoardsNotListed": "Erweiterter Weg für Boards, die oben nicht aufgeführt sind. Gib die genaue ESPHome-Board-ID ein.",
        "alarmPanelWiringGuide": "Anschlussanleitung für das Alarmpanel",
        "alarmPanelWiringPreview": "Anschlussvorschau für das Alarmpanel",
        "allListedLevelsEmittedExactly": "Alle aufgeführten Stufen werden genau so ausgegeben, wie sie ausgewählt sind. NONE schaltet die Firmware-Protokolle ab; DEBUG, VERBOSE und VERY_VERBOSE aktivieren zusätzlich die serielle UART-Protokollierung mit 115200 Baud.",
        "allowedControlledBenchSetupBut": "Für einen kontrollierten Testaufbau erlaubt, aber dringend nicht empfohlen, weil sich jeder in Reichweite mit dem Notfall-Zugangspunkt verbinden kann, solange er aktiv ist.",
        "allowedControlledBenchSetupBut2": "Für einen kontrollierten Testaufbau erlaubt, aber dringend nicht empfohlen.",
        "alwaysRequirePinLocally": "PIN immer lokal verlangen",
        "anyInputCapableGpioChoose": "Ein beliebiger eingabefähiger GPIO deiner Wahl. Verbinde diesen ESP32-Pin mit dem TX-Kontakt des Fingerabdruckmoduls.",
        "anyOutputCapableGpioChoose": "Ein beliebiger ausgabefähiger GPIO deiner Wahl. Verbinde diesen ESP32-Pin mit dem RX-Kontakt des Fingerabdruckmoduls.",
        "apiEncryptionKeyCopied": "API-Verschlüsselungsschlüssel kopiert.",
        "apiEncryptionKeyGeneratedSave": "API-Verschlüsselungsschlüssel erzeugt. Speichere das Modul, damit er in dieser YAML erhalten bleibt.",
        "apiEncryptionKeyValue": "Wert des API-Verschlüsselungsschlüssels",
        "apiSecretName": "Name des API-Geheimnisses",
        "arduinoDefaultAlarmPanelCredential": "Arduino ist die Voreinstellung für Alarmpanel-, Zugangsleser- und Statusprüfer-Builds, du kannst es aber ändern, wenn du ein anderes Framework testen musst.",
        "armingRepeatInterval": "Wiederholungsintervall beim Scharfschalten",
        "assignManagedSensor": "einen verwalteten Sensor zuweisen",
        "backendStillValidatesEveryCommand": "Das Backend prüft jeden Befehl trotzdem; diese Option steuert nur, wann das physische Panel lokal eine Bestätigung verlangt.",
        "backlightGpio": "GPIO der Hintergrundbeleuchtung",
        "base64Hint": "ESPHome erwartet einen Base64-Wert, der aus 32 Zufallsbytes erzeugt wurde.",
        "beepDuringArmingCountdown": "Piepton während des Scharfschalt-Countdowns",
        "beepDuringTrigger": "Piepton beim Auslösen",
        "beepSensorEvents": "Piepton bei Sensorereignissen",
        "beepStateChanges": "Piepton bei Statuswechseln",
        "bindEachLed": "Weise jeden LED-Ausgang einem verwalteten RUBISE-Sensor zu. Das ersetzt die frühere feste Benennung {{first}}, {{second}} usw.",
        "blueLed": "Blaue LED",
        "boardIdHint": "Wähle die ESPHome-Board-ID getrennt vom Framework. Das Relais verwendet standardmäßig ESP-IDF; Alarmpanel, Zugangsleser und Statusprüfer verwenden Arduino.",
        "boardPreset": "Board-Voreinstellung",
        "boardSpiDefaults": "SPI-Standardwerte des Boards verwenden",
        "builderGeneratesEsphomeMatrixKeypad": "Der Generator erzeugt ESPHomes matrix_keypad plus key_collector. Wenn das Drücken von 2 eine 4 liefert oder A ein * liefert, sind Zeilen- und Spaltenverdrahtung vertauscht.",
        "buzzerBeepDuration": "Dauer des Summertons",
        "buzzerSignalGpio": "GPIO für das Summersignal",
        "buzzerVoltage": "Summerspannung",
        "chooseHomeAlarmManagedSensor": "Wähle den verwalteten RUBISE-Sensor, der diese LED leuchten lassen soll.",
        "clearGpios": "GPIO löschen",
        "clockFormat": "Uhrformat",
        "colorTag": "Farbbezeichnung",
        "columnsFirst": "Spalten zuerst",
        "columnsFirst2": "Spalten zuerst",
        "commandFeedbackWakeDuration": "Wachhaltezeit nach einem Befehl",
        "commonAnodeShownFourthLed": "Gemeinsame Anode wird nur als vierter LED-Pin dargestellt. Die Verdrahtung von Versorgung und Gemeinsamem wird bewusst nicht geführt.",
        "commonCathodeShownFourthLed": "Gemeinsame Kathode wird nur als vierter LED-Pin dargestellt. Die Verdrahtung von Masse und Gemeinsamem wird bewusst nicht geführt.",
        "compactDashboardLayoutEnabledLarger": "Für größere Sensorgruppen ist das kompakte Panel-Layout aktiv.",
        "connectPn532Sck": "Mit SCK des PN532 verbinden.",
        "connectorOrder": "Anschlussreihenfolge",
        "connectorOrderCurrently": "Die aktuelle Anschlussreihenfolge ist {{order}}.",
        "connectorOrderPreviewNote": "Anschlussreihenfolge: {{order}} · Die Vorschau verwendet die aktuellen GPIO-Auswahlen des Generators.",
        "connectorShort": "Anschluss: {{order}}",
        "controlsSmallClockShownGenerated": "Steuert die kleine Uhr auf den erzeugten Alarmpanel-Displays.",
        "copied": "Kopiert!",
        "copy": "Kopieren",
        "copyFailedSelectTextCopy": "Kopieren fehlgeschlagen. Markiere den Text und kopiere ihn manuell.",
        "credentialOutput": "Ausgabe der Zugangsdaten",
        "credentials": "Zugangsdaten",
        "currentlyDisabled": "derzeit deaktiviert",
        "customBoardHasNoKnown": "Für dieses benutzerdefinierte Board sind keine SPI-Standardwerte bekannt. Wähle alle drei Busleitungen aus.",
        "customSpiStored": "Die Pins des benutzerdefinierten SPI-Busses sind in der Definition dieses Panels gespeichert.",
        "dedicatedPn532ChipSelectPin": "Eigener Chip-Select-Pin des PN532.",
        "defaultBackendBehaviorRequiresPin": "Standardmäßig verlangt das Backend zum Unscharfschalten eine PIN, sofern RUBISE nichts anderes konfiguriert.",
        "defaultOneBeepPerSecond": "Standardmäßig gibt es einen Piepton pro Sekunde, solange das Panel wartet oder scharf schaltet.",
        "defaultPathLowCurrentActive": "Standardweg für aktive Summer mit geringer Stromaufnahme, die sich direkt von einem 3,3-V-GPIO ansteuern lassen.",
        "definitionValidationFoundIssues": "Bei der Prüfung der Definition wurden Probleme gefunden.",
        "definitionValidationPassed": "Die Prüfung der Definition war erfolgreich.",
        "deviceSlug": "Geräte-Slug",
        "disabled": "deaktiviert",
        "disabledBecauseSetupApOpen": "Deaktiviert, weil der Einrichtungs-Zugangspunkt offen ist.",
        "discreteLedCount": "Anzahl einzelner LEDs",
        "display": "Display",
        "displayBacklight": "Display-Hintergrundbeleuchtung",
        "displayDisabled": "Display deaktiviert",
        "displayI2cAddress": "I2C-Adresse des Displays",
        "displayPreset": "Display-Voreinstellung",
        "displayReset": "Display-Reset",
        "displayUpdateInterval": "Aktualisierungsintervall des Displays",
        "displayedHomeAssistantUsedFallback": "Wird in Home Assistant angezeigt und für den Namen des Einrichtungs-Notfall-Zugangspunkts verwendet.",
        "displayedHomeAssistantUsedSetup": "Wird in Home Assistant angezeigt und für die Bezeichnung des Einrichtungs-Zugangspunkts verwendet.",
        "eachLedSlotBindsOne": "Jeder LED-Slot ist einem verwalteten Sensor zugeordnet. Mehrere LEDs können gleichzeitig leuchten.",
        "editMs": "In ms bearbeiten",
        "editSeconds": "In Sekunden bearbeiten",
        "effectiveMatrixMapping": "Tatsächliche Matrixzuordnung",
        "enableActiveBuzzerSounder": "Aktiven Summer / Piezo-Signalgeber aktivieren",
        "enableAs608GrowFingerprintReader": "Fingerabdruckleser AS608 / Grow aktivieren",
        "enableMatrixKeypad": "Matrix-Tastenfeld aktivieren",
        "enablePhysicalActionButtons": "Physische Aktionstasten aktivieren",
        "enablePn532NfcReaderSpi": "NFC-Leser PN532 (SPI) aktivieren",
        "enabledDefaultPanelSoundsAlive": "Standardmäßig aktiviert, damit sich das Panel bei einem ausgelösten Alarm bemerkbar macht.",
        "enabledLedChannels": "Aktivierte LED-Kanäle",
        "enablesDetailedFingerprintComponentMessages": "Aktiviert ausführliche Meldungen der Fingerabdruck-Komponente, wenn die Protokollstufe DEBUG oder ausführlicher ist. Maßgeblich bleibt die ausgewählte Protokollstufe, und GPIO1/GPIO3 bleiben reserviert, wenn der Leser sie verwendet.",
        "encryptedApiKeyEsphome2026": "Mit dem API-Schlüssel verschlüsselt (ESPHome 2026.9 oder neuer)",
        "esp32ControllerOutputPn532Mosi": "Ausgang des ESP32-Controllers zum MOSI des PN532.",
        "espIdfDefaultRelayBuilds": "ESP-IDF ist die Voreinstellung für Relais-Builds.",
        "espIdfDefaultsCanVery": "Die Standardwerte von ESP-IDF können für eine grenzwertige OLED-Verdrahtung zu kurz sein. Verwende 10 ms oder 13 ms, wenn das Display mit NACK antwortet oder sporadisch Fehler meldet.",
        "esphomeApiEncryptionExpectsBase64": "Die API-Verschlüsselung von ESPHome verlangt Base64, das aus genau 32 Zufallsbytes erzeugt wurde.",
        "esphomeDefault50khz": "ESPHome-Standard (50 kHz)",
        "esphomeDeviceBuilderOlderThan": "Verwende dies nur, wenn dein ESPHome Device Builder älter als 2026.9 ist und die OTA-Verschlüsselung nicht kennt. Das Passwort authentifiziert Updates, die Firmware wird aber unverschlüsselt übertragen, und ESPHome 2026.9+ warnt, dass dies Flash und RAM verschwendet. Ein Gerät, auf dem bereits verschlüsselte Firmware läuft, braucht in diesem Modus eine Installation von einem Builder ab 2026.9 (oder ein Flashen per USB), bevor ein älterer Builder es aktualisieren kann.",
        "esphomeFrameworkDefault": "ESPHome-/Framework-Standard",
        "esphomeManagerCompatibility": "Kompatibilität mit dem ESPHome Manager",
        "esphomeNodeNameHaService": "ESPHome-Knotenname. Das HA-Dienstpräfix verwendet Unterstriche statt Bindestriche.",
        "esphomeNodeNameKeepLowercase": "ESPHome-Knotenname. Schreibe ihn klein und mit Bindestrichen.",
        "esphomeNodeNameLowercaseLetters": "ESPHome-Knotenname. Verwende Kleinbuchstaben, Ziffern und Bindestriche.",
        "esphomeReportsDisplayCommunicationFailed": "Meldet ESPHome, dass die Kommunikation mit dem Display fehlgeschlagen ist, beginne mit dem Standardwert oder 50 kHz, prüfe die Adresse im Protokoll des I2C-Scans und kontrolliere dann die SDA/SCL-Verdrahtung und die Pull-up-Widerstände.",
        "esphomeSecretsYamlReferences": "ESPHome-secrets.yaml-Verweise verwenden",
        "expandPreview": "Vorschau erweitern",
        "expandTimingLedBehaviorControls": "Erweitern, um die Steuerelemente für LED-Timing und -Verhalten zu sehen. Sie sind standardmäßig ausgeblendet, damit die häufigste Verdrahtung übersichtlich bleibt.",
        "expandedViewDisplayBusPer": "Erweiterte Ansicht für den Displaybus und die LED-Ausgänge pro Sensor.",
        "expandedViewEsp32RelayBoard": "Erweiterte Ansicht für das ESP32-Relaisboard und die Verdrahtung des RF-Empfängers.",
        "expandedViewKeypadDisplayLeds": "Erweiterte Ansicht für Tastenfeld, Display, LEDs, Summer und die Führung optionaler Module.",
        "fingerprintReader": "Fingerabdruckleser",
        "fingerprintSensing": "Fingerabdruckerkennung",
        "fingerprintStartupDiagnostics": "Start-Diagnose des Fingerabdruckmoduls",
        "fingerprintUartBaudRate": "UART-Baudrate des Fingerabdrucklesers",
        "fingerprintWorkflow": "Fingerabdruck-Ablauf „{{action}}“ geöffnet. Prüfe die erzeugte Firmware, bevor du sie installierst.",
        "fingerprintWorkflowStage": "Fingerabdruck-Ablauf „{{action}}“ für Phase {{stage}} geöffnet. Prüfe, lade und installiere die hervorgehobene Firmware-Phase.",
        "firmwareUpdatesApiEncryptionKey": "Firmware-Updates verwenden den API-Verschlüsselungsschlüssel, die Übertragung ist also verschlüsselt, und ein separates OTA-Passwort ist nicht nötig. Erfordert ESPHome Device Builder 2026.9 oder neuer. Läuft auf dem Gerät noch Firmware, die mit einem ESPHome vor 2026.9 gebaut wurde, sendet der Builder ihm kein verschlüsseltes Update: Installiere einmal im Legacy-Modus von einem Builder ab 2026.9 und wechsle dann zurück zum normalen Modus.",
        "firstKeypadWiresInterpretedColumns": "Die ersten Tastenfeld-Leitungen werden als Spalten gelesen, die übrigen als Zeilen.",
        "firstKeypadWiresInterpretedRows": "Die ersten Tastenfeld-Leitungen werden als Zeilen gelesen, die übrigen als Spalten.",
        "followRubiseBackendPolicy": "Der RUBISE-Backend-Richtlinie folgen",
        "framework": "Framework",
        "friendlyDeviceName": "Anzeigename des Geräts",
        "future": "zukünftig",
        "generatedPanelServicesMatchAlarm": "Die erzeugten Panel-Dienste entsprechen der Rolle alarm_panel: alarm_state_update, alarm_triggered, sensor_activity, pairing, command_result, live command_policy_update sowie die ausgehenden Aufrufe arm/disarm/keypad_intent. Alarmpanels verwenden die ESPHome-API-Dienste von Home Assistant, nicht MQTT.",
        "generatedServicesMatchCredentialReader": "Die erzeugten Dienste entsprechen der Rolle credential_reader: der kanonische Eingang credential_scan plus zugehörige Dienste für Leser-Rückmeldung, Anlernen, Identifizieren und Status. Dieses Gerät stellt nie Befehle zum Scharf- oder Unscharfschalten bereit und autorisiert Zugangsdaten nie lokal.",
        "generationBlockedValidation": "Erzeugung durch die Prüfung blockiert.",
        "genericSensorType": "allgemein",
        "gpio4RecommendedDefaultCommonEsp32": "GPIO4 ist die empfohlene Voreinstellung für die gängigen ESP32-Relais-Builds. Pins über GPIO39 werden zur Planung angezeigt, aber von der Prüfung für den ESP32 blockiert.",
        "gpioAssignments": "GPIO-Zuweisungen",
        "gpioNumber": "GPIO-Nummer",
        "greenLed": "Grüne LED",
        "ground3v3OtherCommonReturn": "Masse, 3V3 und andere gemeinsame Rückleitungen werden bewusst weggelassen, damit die Leitungsführung lesbar bleibt.",
        "groundReturnShownPinoutRouted": "Masse/Rückleitung wird nur in der Pinbelegung gezeigt. Die geführte Vorschau zeichnet nur den Signalweg.",
        "howLongDisplayStaysAwake": "Wie lange das Display nach einem Statuswechsel oder einer erneuten Verbindung aktiv bleibt.",
        "howLongEachSensorLed": "Wie lange jede Sensor-LED nach einer Aktivität leuchtet.",
        "howLongPairingSuccessDuplicate": "Wie lange die Anlern-Meldungen für Erfolg, Duplikat oder Fehler sichtbar bleiben.",
        "howLongSensorActivityStays": "Wie lange eine Sensoraktivität auf dem Display sichtbar bleibt.",
        "howLongStartupScreenStays": "Wie lange der Startbildschirm nach dem Einschalten sichtbar bleibt.",
        "howLongStartupStatusLed": "Wie lange Startstatus und LED-Selbsttest nach dem Einschalten aktiv bleiben.",
        "howManyPerSensorLeds": "Wie viele LEDs pro Sensor dieses Panel ansteuern soll.",
        "i2cAddress": "I2C-Adresse",
        "i2cBusSpeed": "I2C-Busgeschwindigkeit",
        "i2cDisplayHeader": "I2C-Display-Kopfzeile",
        "i2cTimeout": "I2C-Timeout",
        "inputFeedbackWakeDuration": "Wachhaltezeit nach einer Eingabe",
        "integratedHomeAlarmRfBridge": "Integrierte RUBISE RF Bridge",
        "keep0DoNotWant": "Lass 0, wenn Heartbeat-Verkehr das Panel-Display nicht aufwecken soll.",
        "keypad": "Tastenfeld",
        "keypadConnectorStatus": "Anschlussreihenfolge des Tastenfelds auf {{order}} gesetzt. Tatsächliche Zeilen: {{rows}}. Tatsächliche Spalten: {{columns}}.",
        "keypadDisabled": "Tastenfeld deaktiviert",
        "keypadRecommendedDefaults": "Empfohlene Standardwerte: A = Zuhause scharf, B = Abwesend scharf, C = Eingabe löschen, D = Unscharf. Die Taste # kann das Unscharfschalten bestätigen, und die Taste * kann die eingegebene PIN löschen.",
        "keypadSize": "Größe des Tastenfelds",
        "keypadTransposedHint": "Wirken die Tasten vertauscht, ändere oben den Schalter für die Anschlussreihenfolge, statt jeden Pin einzeln neu zu schreiben.",
        "keypadWithSize": "{{size}}-Tastenfeld",
        "label": "Bezeichnung",
        "ledCommandDuration": "Dauer der LED-Befehlsanzeige",
        "ledCommandFeedback": "LED bei Befehlsbestätigung",
        "ledDuringPairing": "LED beim Anlernen",
        "ledHeartbeatDuration": "Dauer der LED-Heartbeat-Anzeige",
        "ledHoldDuration": "Haltedauer der LED",
        "ledPairingResult": "LED bei Anlern-Ergebnis",
        "ledSelfTestDuration": "Dauer des LED-Selbsttests",
        "ledSensorEventDuration": "Dauer der LED bei einem Sensorereignis",
        "ledSensorEvents": "LEDs bei Sensorereignissen",
        "ledSlotCount": "Anzahl der LED-Slots",
        "ledStartupSelfTest": "LED-Selbsttest beim Start",
        "ledStateHeartbeat": "LED beim Status-Heartbeat",
        "ledStateUpdates": "LEDs bei Statusaktualisierungen",
        "ledTriggeredAlarm": "LED bei ausgelöstem Alarm",
        "ledType": "LED-Typ",
        "leds": "LEDs",
        "legacyOtaPasswordEsphomeDevice": "Altes OTA-Passwort (ESPHome Device Builder älter als 2026.9)",
        "lengthEachOffBeepPulse": "Dauer jedes Piepstoßes.",
        "loggerLevel": "Protokollstufe",
        "lowCurrent33vActive": "Aktive 3,3-V-Summer mit geringer Stromaufnahme lassen sich oft direkt von einem ESP32-GPIO ansteuern, prüfe aber zuerst die Stromaufnahme.",
        "lowerValuesMakeKeypadPresses": "Niedrigere Werte lassen Tastendrücke schneller auf dem Bildschirm erscheinen, kosten aber mehr Neuzeichnungen.",
        "lowerValuesRedrawOledMore": "Niedrigere Werte zeichnen das OLED häufiger neu und zeigen Änderungen früher.",
        "managedSensor": "Verwalteter Sensor",
        "managedSensorLabelsComeHome": "Die Bezeichnungen der verwalteten Sensoren stammen von RUBISE. Versorgung und Masse werden weggelassen, damit der Signalweg lesbar bleibt.",
        "managedSensorLedMap": "LED-Zuordnung der verwalteten Sensoren",
        "manualBoardId": "Manuelle Board-ID",
        "mapsOneGpioOutputOne": "Ordne einen GPIO-Ausgang einem Aktivitätsanzeiger eines verwalteten Sensors zu.",
        "matrixColumns": "Spalten: {{pins}}",
        "matrixRows": "Zeilen: {{pins}}",
        "milliseconds": "Millisekunden",
        "moduleDuplicated": "Modul dupliziert.",
        "moduleSaved": "Modul gespeichert.",
        "mostGrowCompatibleReaders57600": "Die meisten Grow-kompatiblen Leser verwenden 57600. Ändere das nur, wenn die Dokumentation deines Lesers eine andere Rate nennt.",
        "mostSmallOleds0x3cTry": "Die meisten kleinen OLEDs verwenden 0x3C; probiere 0x3D, wenn das Panel nicht antwortet.",
        "mustLeast8CharactersUsed": "Muss mindestens 8 Zeichen lang sein, falls verwendet.",
        "n100khzStandardMode": "100 kHz – Standardmodus",
        "n10khzConservativeOledDefault": "10 kHz – vorsichtiger Wert für OLEDs",
        "n10khzTroubleshootingLongWires": "10 kHz – Fehlersuche / lange Leitungen",
        "n10msRecommendedEspIdfOled": "10 ms – empfohlen zur Fehlersuche bei OLEDs mit ESP-IDF",
        "n13msEspIdfMaximum": "13 ms – ESP-IDF-Maximum",
        "n1Led": "1 LED",
        "n2Leds": "2 LEDs",
        "n33vActiveBuzzer": "Aktiver 3,3-V-Summer",
        "n33vActiveBuzzerDirect": "Aktiver 3,3-V-Summer · direkter GPIO bei geringem Strom möglich",
        "n3Leds": "3 LEDs",
        "n3x3KeypadsCanCollectDigits": "3x3-Tastenfelder können nur die Ziffern 1–9 erfassen. Füge Aktionstasten für Befehle zum Scharf- und Unscharfschalten hinzu.",
        "n433MhzRfReceiver": "433-MHz-RF-Empfänger",
        "n50khzConservative": "50 kHz – vorsichtig",
        "n50khzModerate": "50 kHz – moderat",
        "n50msArduinoStyleForgivingTimeout": "50 ms – großzügiges Timeout im Arduino-Stil",
        "n5vActiveBuzzer": "Aktiver 5-V-Summer",
        "n5vActiveBuzzerDriverTransistor": "Aktiver 5-V-Summer · Treiber oder Transistor erforderlich",
        "n5vActiveBuzzersShouldDriven": "Aktive 5-V-Summer sollten über einen Transistor oder eine Treiberstufe angesteuert werden, nicht direkt vom ESP32-Pin.",
        "noBoardSelected": "Kein Board ausgewählt",
        "noManagedSensorsAvailableYet": "Es sind noch keine verwalteten Sensoren verfügbar. Füge sie zuerst im Bereich Sensoren/Geräte hinzu und komm dann hierher zurück, um sie LED-Slots zuzuweisen.",
        "noOutgoingServices": "keine ausgehenden Dienste",
        "noTagGeneric": "Kein Tag / allgemein",
        "none": "keine",
        "normalizedEsphome": "in ESPHome normalisiert",
        "notUsed": "Nicht verwendet",
        "offDefaultBecauseStateChanges": "Standardmäßig aus, weil Statuswechsel meist schon auf dem Bildschirm zu sehen sind.",
        "offDefaultKeepNormalActivity": "Standardmäßig aus, damit normale Aktivität leise bleibt.",
        "oledDisplay": "OLED-Display",
        "oneTwoThreeChannelsDepending": "Verwende einen, zwei oder drei Kanäle, je nachdem, wie viele LED-Farben du tatsächlich angeschlossen hast.",
        "openSectionTuneDisplayWording": "Öffne diesen Bereich, um die Displaytexte beim Start, bei Sensorereignissen, in Alarm-Einblendungen und beim Anlernen anzupassen.",
        "openSectionTuneTextPrinted": "Öffne diesen Bereich, um den Text auf dem Panel-Bildschirm anzupassen. Jede Gruppe unten steuert einen anderen Moment im Panel-Ablauf.",
        "openSetupApWithoutPassword": "Einrichtungs-Zugangspunkt ohne Passwort öffnen",
        "optionalBacklightControlTftPresets": "Optionale Steuerung der Hintergrundbeleuchtung für die TFT-Voreinstellungen.",
        "optionalConnectReaderPinExplicitly": "Optional. Nur mit einem Pin des Lesers verbinden, der ausdrücklich als WAKEUP, TOUCH oder Fingererkennung beschriftet ist; andernfalls leer lassen.",
        "optionalModules": "Optionale Module",
        "optionalOledsRequiredSomeTft": "Bei OLED optional; bei einigen TFT-Voreinstellungen erforderlich.",
        "optionalResetLineDisplaysExpose": "Optionale Reset-Leitung für Displays, die eine anbieten.",
        "optionalTftBacklightControl": "Optionale Steuerung der TFT-Hintergrundbeleuchtung.",
        "otaPasswordValue": "Wert des OTA-Passworts",
        "otaSecretName": "Name des OTA-Geheimnisses",
        "otaUpdateSecurity": "Sicherheit der OTA-Updates",
        "outputStaysConfiguredHoldTime": "Dieser Ausgang bleibt für die eingestellte Haltezeit aktiv, wenn der zugeordnete Sensor Aktivität meldet.",
        "pairingResultWakeDuration": "Wachhaltezeit nach dem Anlern-Ergebnis",
        "pathDesignedActiveBuzzersBuilt": "Dieser Weg ist für aktive Summer mit eingebautem Oszillator gedacht. Der ESP32 schaltet den Summer nur ein und aus, um die Alarmtöne zu erzeugen.",
        "pinMaxLength": "Maximale PIN-Länge",
        "pinPolicyArming": "PIN-Richtlinie fürs Scharfschalten",
        "pinPolicyDisarming": "PIN-Richtlinie fürs Unscharfschalten",
        "pinoutPreview13Discrete": "Pinbelegung für 1–3 einzelne LEDs",
        "pinsColumnsThenRows": "Die Pins 1–{{count}} werden als Spalten behandelt, danach die Pins {{start}}–{{end}} als Zeilen.",
        "pinsColumnsThenRows_one": "Die Pins 1–{{count}} werden als Spalten behandelt, danach die Pins {{start}}–{{end}} als Zeilen.",
        "pinsRowsThenColumns": "Die Pins 1–{{count}} werden als Zeilen behandelt, danach die Pins {{start}}–{{end}} als Spalten.",
        "pinsRowsThenColumns_one": "Die Pins 1–{{count}} werden als Zeilen behandelt, danach die Pins {{start}}–{{end}} als Spalten.",
        "pn532Cs": "PN532-CS",
        "pn532GndGround": "PN532-GND -> Masse",
        "pn532OutputEsp32ControllerInput": "Ausgang des PN532 zum Eingang des ESP32-Controllers.",
        "pn532SpiClock": "PN532-SPI-Takt",
        "pn532SpiWiring": "PN532-SPI-Verdrahtung",
        "pn532Vcc3v3VerifyBoard": "PN532-VCC -> 3V3 (prüfe dein Board)",
        "presetsLimitedVerifiedEsphomeDriver": "Die Voreinstellungen beschränken sich auf geprüfte Treiber-/Bus-Kombinationen von ESPHome, nicht auf allgemeine Handelsnamen.",
        "previewShowsCurrentDisplayBus": "Die Vorschau zeigt die aktuelle Verdrahtung des Displaybusses und die Zuordnung der LED-Slots zu verwalteten RUBISE-Sensoren.",
        "previewShowsPhysicalReceiverWiring": "Die Vorschau zeigt nur die physische Verdrahtung des Empfängers.",
        "quickVisualCheckBeforeSaving": "Ein schneller Sichtcheck vor dem Speichern oder Flashen. Zeigt den aktuellen Pinplan, die Anschlussreihenfolge und optionale Module.",
        "rc522GndGround": "RC522-GND -> Masse",
        "rc522ResetNotConnected": "RC522-RESET -> Nicht verbunden",
        "rc522Vcc3v3": "RC522-VCC -> nur 3V3",
        "readsIso14443NfcTags": "Liest NFC-Tags nach ISO 14443-A und sendet jede UID an den Zugangsdaten-Manager von RUBISE.",
        "recommendedAlternativeRc522Rc522Pn532": "Empfohlene Alternative zum RC522. RC522 und PN532 schließen sich in einer Panel-Definition gegenseitig aus.",
        "recommendedDefaultGpio4DataCommon": "Empfohlene Voreinstellung: GPIO4 für DATA bei den gängigen ESP32-Relais-Builds. Die Vorschau folgt der aktuellen Auswahl des Generators.",
        "recommendedGpios": "Empfohlene GPIOs verwenden",
        "recommendedGpiosMirrorKnownGood": "Die empfohlenen GPIOs entsprechen dem bewährten Layout des früheren Controllers. Passe sie an, wenn deine Verdrahtung anders ist.",
        "recommendedGpiosPreselectedWorkingBaseline": "Die empfohlenen GPIOs sind vorausgewählt, damit du eine funktionierende Basis hast. Ändere beliebige davon passend zu deiner Verdrahtung.",
        "recommendedHomeAssistantAllowsAction": "Empfohlen. Erlaubt Home Assistant eine Aktion ohne PIN, verlange vor dem Senden einen Druck auf #, um versehentliches Auslösen zu vermeiden.",
        "redLed": "Rote LED",
        "relayConnectionCaption": "Die Vorschau zeigt nur den physischen Anschluss des Empfängers: DATA -> {{pin}}, plus 3V3 und GND.",
        "relayManagerCompat": "Erzeugte Relais-Bursts werden über {{burst}} gesendet, der Knoten meldet sich mit {{ping}}, und das Relais stellt {{outgoing}} für die Manager-gesteuerte Synchronisierung bereit. Aktuelles Rollenprofil des Relais: eingehend {{incoming}}.",
        "relayV3SendsRawRf": "Das Relais v3 sendet rohe RF-Bursts über den verwalteten Weg der integrierten RF Bridge.",
        "relayV3WorkflowOpenedRegenerate": "Relais-v3-Ablauf geöffnet. Erzeuge das gespeicherte Artefakt neu, prüfe es und flashe das Relais ausdrücklich.",
        "relayWiringGuide": "Anschlussanleitung für das Relais",
        "relayWiringPreview": "Anschlussvorschau für das Relais",
        "requireConfirmationPinFreeActions": "Bestätigung für Aktionen ohne PIN verlangen",
        "resolvedSpiBus": "SPI-Bus aufgelöst: CLK {{clk}}, MOSI {{mosi}}, MISO {{miso}}.",
        "rfBurstReceived": "RF-Burst empfangen",
        "rfBurstTarget": "Ziel des RF-Bursts",
        "rfReceiverGpio": "GPIO des RF-Empfängers",
        "routingLegend": "Legende der Leitungsführung",
        "rowsFirst": "Zeilen zuerst",
        "rowsFirst2": "Zeilen zuerst",
        "rubisePanelSetting": "Die RUBISE-Panel-Einstellung verwenden",
        "saveBeforeGenerating": "Speichere das Modul, bevor du die YAML erzeugst, damit die vertauschte Zuordnung exportiert wird.",
        "savedModuleUsedOptionalSecrets": "Wird mit diesem Modul gespeichert und für die optionale secrets.yaml-Vorschau verwendet.",
        "savedModuleWrittenDirectlyMain": "Wird mit diesem Modul gespeichert und direkt in die Haupt-YAML geschrieben.",
        "screenText": "Text auf dem Bildschirm",
        "seconds": "Sekunden",
        "secretsModeExplainer": "Der secrets.yaml-Modus hält die Haupt-YAML des Geräts sauber und verweist auf Namen, die in der secrets.yaml von ESPHome gespeichert sind. Der Klartextmodus schreibt die echten Werte für Schlüssel und Passwörter direkt in die erzeugte YAML.",
        "secretsModeKeepsMainYaml": "Der Geheimnis-Modus hält die Haupt-YAML sauber und kann eine passende secrets.yaml-Vorschau erzeugen. Der Klartextmodus schreibt die sensiblen Werte direkt in die YAML des Geräts.",
        "secretsYamlKeyFallbackProvisioning": "Der secrets.yaml-Schlüssel für das Passwort des Notfall-Einrichtungs-Zugangspunkts. ESPHome-/WPA-Passwörter müssen mindestens 8 Zeichen lang sein.",
        "secretsYamlKeyUsedEsphome": "Der secrets.yaml-Schlüssel, den ESPHome für die API-Verschlüsselung verwendet.",
        "secretsYamlKeyUsedLegacy": "Der secrets.yaml-Schlüssel für das alte OTA-Passwort von ESPHome.",
        "selectGpio": "GPIO auswählen",
        "selectManagedSensor": "Verwalteten Sensor auswählen",
        "sendWithoutPin": "Ohne PIN senden",
        "sensorEventRepeatInterval": "Wiederholungsintervall für Sensorereignisse",
        "sensorEventWakeDuration": "Wachhaltezeit pro Sensorereignis",
        "sensorLeds": "Sensor-LEDs",
        "sensorOfType": "Sensor vom Typ {{type}}",
        "sensorWakeDuration": "Wachhaltezeit pro Sensor",
        "sentUpstreamHomeAlarm": "an RUBISE gesendet",
        "setHardwareSwitchesJumpersSpi": "Stelle die Hardware-Schalter/Jumper vor dem Einschalten auf den SPI-Modus",
        "setPn532BoardSwitchesJumpers": "Stelle die Schalter oder Jumper der PN532-Platine vor dem Einschalten auf den SPI-Modus. Beachte die auf deinem Modul aufgedruckten Spannungsanforderungen.",
        "setupApPasswordValue": "Wert des Passworts des Einrichtungs-Zugangspunkts",
        "setupApSecretName": "Name des Geheimnisses des Einrichtungs-Zugangspunkts",
        "setupApSecurity": "Sicherheit des Einrichtungs-Zugangspunkts",
        "shownHomeAssistantUsedSetup": "Wird in Home Assistant angezeigt und für den Namen des Einrichtungs-Zugangspunkts verwendet.",
        "showsTimeAlarmStateMost": "Zeigt Uhrzeit, Alarmstatus und die jüngste Aktivität eines verwalteten Sensors.",
        "signalFlow": "Signalfluss",
        "singleColumnLayoutShownSmaller": "Das einspaltige Layout wird für kleinere Sensorgruppen gezeigt.",
        "singleLedsShownStandardTwo": "Einzelne LEDs werden als normale Bauteile mit zwei Pins dargestellt. Versorgungs- und gemeinsame Rückleitungen erscheinen nur in der Pinbelegung und werden nicht geführt.",
        "spiDisplayHeader": "SPI-Display-Kopfzeile",
        "startupMessageDuration": "Dauer der Startmeldung",
        "startupScreenDuration": "Dauer des Startbildschirms",
        "stateChangeRepeatInterval": "Wiederholungsintervall für Statuswechsel",
        "stateCheckerCaption": "Der Statusprüfer ordnet jeden LED-Slot einem verwalteten RUBISE-Sensor zu, sodass das Panel am Gerät die echten IDs des Sensor-Managers widerspiegelt statt fester Namen.",
        "stateCheckerReusesVerifiedDisplay": "Der Statusprüfer verwendet die Liste geprüfter Display-Voreinstellungen des Alarmpanels wieder, erzeugt hier aber nur die Display- und Ausgabefunktionen.",
        "stateCheckerUsesManagedSensor": "Der Statusprüfer verwendet die IDs der verwalteten RUBISE-Sensoren. Weise die Sensoren in diesem Generator zu, statt sensor_1, sensor_2 usw. fest einzutragen.",
        "stateCheckerWiringGuide": "Anschlussanleitung für den Statusprüfer",
        "stateCheckerWiringPreview": "Anschlussvorschau für den Statusprüfer",
        "stateHeartbeatWakeDuration": "Wachhaltezeit pro Status-Heartbeat",
        "stateUpdateWakeDuration": "Wachhaltezeit pro Statusaktualisierung",
        "stateWakeDuration": "Wachhaltezeit pro Status",
        "switchBetweenSecondsMillisecondsEditing": "Wechsle zwischen Sekunden und Millisekunden, während du die Zeiten für Display und LEDs bearbeitest.",
        "taggedBlue": "Als blau beschriftet",
        "taggedGreen": "Als grün beschriftet",
        "taggedRed": "Als rot beschriftet",
        "theseLabelsFeedStraightGenerated": "Diese Bezeichnungen speisen direkt die erzeugte Display-Lambda, sodass du die Panel-Texte ändern kannst, ohne die YAML nach dem Export von Hand zu bearbeiten.",
        "theseLabelsFeedStraightGenerated2": "Diese Bezeichnungen speisen direkt die erzeugte Display-Lambda des Statusprüfers, sodass du die Panel-Texte anpassen kannst, ohne die YAML nach dem Export von Hand zu bearbeiten.",
        "timingEditorUnits": "Einheiten des Zeiteditors",
        "timingValuesStoredMillisecondsCan": "Zeiten werden in Millisekunden gespeichert. Hier kannst du sie in Sekunden oder in rohen Millisekunden bearbeiten.",
        "timingsOptionalDisplayWordingState": "Optionale Zeiten und Displaytexte für das Panel des Statusprüfers.",
        "transistorDriverStage5vActive": "Verwende für aktive 5-V-Summer einen Transistor oder eine Treiberstufe. Der Generator behält dieselbe GPIO-Logik bei, aber der Hardwareweg muss gepuffert sein.",
        "triggerRepeatInterval": "Wiederholungsintervall beim Auslösen",
        "triggeredWakeDuration": "Wachhaltezeit pro Auslösung",
        "uartLinesCrossEsp32Tx": "Die UART-Leitungen kreuzen sich: ESP32-TX → Leser-RX und Leser-TX → ESP32-RX. Verwende eine gemeinsame Masse und die Spannung, die das genaue Lesermodell verlangt.",
        "unassigned": "Nicht zugewiesen",
        "upThreeSeparateSingleColor": "Verwende bis zu drei unabhängige einfarbige LEDs. Beschriftest du sie als Rot, Grün und Blau, verhalten sie sich wie eine diskrete RGB-Anzeige.",
        "usedGenerateOptionalSecretsYaml": "Dient zur Erzeugung der optionalen secrets.yaml-Vorschau. Muss mindestens 8 Zeichen lang sein, falls angegeben.",
        "usedGenerateOptionalSecretsYaml2": "Dient zur Erzeugung der optionalen secrets.yaml-Vorschau.",
        "usedOledDisplayBus": "Wird für den Bus des OLED-Displays verwendet.",
        "useful3x3KeypadsPanelsDedicated": "Nützlich für 3x3-Tastenfelder oder Panels mit eigenen Tasten für Zuhause/Abwesend/Unscharf.",
        "usesEsphomeFingerprintGrowOver": "Verwendet ESPHomes fingerprint_grow über UART. Anlernen und Authentifizierung übernimmt zentral der Zugangsdaten-Manager.",
        "vcc3v3GndGroundIrq": "VCC: nur 3V3 · GND: Masse · IRQ: Nicht verbunden",
        "visualGuideDisplayBusSensor": "Visuelle Hilfe für den Displaybus und die LED-Ausgänge der Sensoren, die im Generator aktuell zugewiesen sind.",
        "visualGuideEsp32RelayBoard": "Visuelle Hilfe für das ESP32-Relaisboard und die Verdrahtung des RF-Empfängers.",
        "wakeDisplayShowState": "Display aufwecken / Status zeigen",
        "wiringBoardPins": "Pins auf deinem Board",
        "wiringBoardPinsHelp": "Zähle die Pins an beiden Kanten deines Boards und wähle hier dieselbe Anzahl.",
        "wiringBuiltInScreen": "Im Board eingebaut, nichts anzuschließen.",
        "wiringChoiceCaution": "{{net}}, wird auch vom ESP32 selbst verwendet",
        "wiringChoiceSwap": "{{net}}, Tausch mit {{pin}}",
        "wiringChoosePin": "Pin auswählen",
        "wiringClear": "Haken entfernen",
        "wiringFit": "An Fenster anpassen",
        "wiringFixAll": "Alle beheben",
        "wiringFixMove": "Auf {{pins}} verschieben",
        "wiringFixScreen": "Diese Pins verwenden",
        "wiringFixUse": "{{pins}} verwenden",
        "wiringGenericBoard": "RUBISE kennt die Lage der Pins auf diesem Board nicht und listet deshalb nur die verwendeten auf. Richte dich nach den aufgedruckten Namen.",
        "wiringIntro": "Zeige auf eine Leitung, einen Pin oder ein Bauteil, um der Verbindung zu folgen. Hake jede Verbindung ab, sobald sie steckt.",
        "wiringIssueBoot": "Der ESP32 prüft beim Start auch diese Pins: {{pins}}. Wenn das Board mit allen Anschlüssen nicht startet, lege einen davon auf einen anderen Pin.",
        "wiringIssueBuiltIn": "Das Display auf diesem Board ist fest mit bestimmten Pins verbunden, die Einstellungen müssen dazu passen: {{pins}}.",
        "wiringIssueConflict": "{{pin}} wird mehrfach verwendet: {{parts}}.",
        "wiringIssueConsole": "Die USB-Verbindung nutzt auch diese Pins: {{pins}}. Das Hochladen per USB kann fehlschlagen, solange etwas daran angeschlossen ist.",
        "wiringIssueFlash": "{{pin}} gehört zum eigenen Speicher des ESP32 und kann nicht verwendet werden.",
        "wiringIssueInputOnly": "{{pin}} kann Signale nur lesen und deshalb {{parts}} nicht ansteuern.",
        "wiringIssueMissing": "{{pin}} hat noch keinen Pin.",
        "wiringIssueNoPull": "{{pin}} hat im ESP32 keinen Pull-Widerstand. Für {{parts}} müsste von Hand einer ergänzt werden.",
        "wiringIssueNotOnBoard": "{{pin}} gehört nicht zu den Pins dieses Boards.",
        "wiringIssueOctal": "Boards mit Zusatzspeicher (der Modulname endet auf R8 oder R16) nutzen dafür diese Pins: {{pins}}. Prüfe dein Board, bevor du dort etwas anschließt.",
        "wiringMove": "{{pin}} liegt an {{net}}. Wähle einen leuchtenden Pin, um die Leitung umzustecken. Grüne Pins sind frei. Orangefarbene sind durch eine andere Leitung belegt, die dann den Platz tauscht, oder haben am ESP32 eine zweite Aufgabe.",
        "wiringMoveMissing": "{{pin}} hat noch keinen Pin. Wähle einen der leuchtenden Pins.",
        "wiringMoveNone": "Kein anderer Pin auf diesem Board eignet sich für {{pin}}.",
        "wiringMoveTo": "Verschieben nach",
        "wiringNeedBaseResistor": "Widerstand 1 kΩ, für den Transistor",
        "wiringNeedBreadboard": "Steckbrett oder eine Platine zum Löten",
        "wiringNeedButton": "Taster",
        "wiringNeedBuzzer3": "Aktiver Summer, 3,3 V",
        "wiringNeedBuzzer5": "Aktiver Summer, 5 V",
        "wiringNeedLed": "LED",
        "wiringNeedLedResistor": "Widerstand 220–330 Ω, für die LEDs",
        "wiringNeedPullResistor": "Widerstand 10 kΩ, für Pins ohne eigenen Pull-Widerstand",
        "wiringNeedRgbAnode": "RGB-LED, gemeinsame Anode",
        "wiringNeedRgbCathode": "RGB-LED, gemeinsame Kathode",
        "wiringNeedTransistor": "NPN-Transistor, zum Beispiel BC547 oder 2N2222",
        "wiringNeedUsb": "USB-Kabel, das auch Daten überträgt, nicht nur Strom",
        "wiringNeedWires": "Steckbrücken, am besten ein paar mehr",
        "wiringNeeds": "Was du brauchst",
        "wiringNoFreePin": "Dafür ist kein Pin mehr frei. Schalte ein Bauteil aus oder verwende ein Board mit mehr Pins.",
        "wiringNotConnected": "Nicht verbunden",
        "wiringPinCount": "{{count}} Pins",
        "wiringPlaceLeft": "Linke Kante des Boards, Pin {{hole}} von der Antennenseite aus",
        "wiringPlaceLeftInner": "Linke Seite, innere Reihe, Pin {{hole}} von der Antennenseite aus",
        "wiringPlaceRight": "Rechte Kante des Boards, Pin {{hole}} von der Antennenseite aus",
        "wiringPlaceRightInner": "Rechte Seite, innere Reihe, Pin {{hole}} von der Antennenseite aus",
        "wiringPreview": "Verdrahtungsvorschau",
        "wiringPrint": "Drucken",
        "wiringPrintCheck": "Vor dem Anschließen prüfen",
        "wiringPrintPart": "Bauteil",
        "wiringPrintPin": "Pin am Bauteil",
        "wiringPrintPlace": "Wo er zu finden ist",
        "wiringPrintProblems": "Löse diese Probleme, bevor du etwas anschließt",
        "wiringPrintTarget": "Verbinden mit",
        "wiringPrintWires": "Verbindungen",
        "wiringProgress": "{{done}} von {{total}} verbunden",
        "wiringRail": "{{net}}-Schiene",
        "wiringRailHint": "Eine Schiene ist eine durchgehende Reihe auf einem Steckbrett oder ein kleiner Klemmenblock. Eine Leitung vom Board versorgt sie, und alle Bauteile, die {{net}} brauchen, werden daran angeschlossen.",
        "wiringRails": "Versorgungsschienen",
        "wiringResistor": "Je Farbe ein Widerstand 220–330 Ω in Reihe",
        "wiringSave": "Bild speichern",
        "wiringStepBack": "Zurück",
        "wiringStepCount": "Leitung {{step}} von {{total}}",
        "wiringStepDone": "Fertig, weiter",
        "wiringStepPower": "Lass das Board vom Strom getrennt, während du die Leitungen anschließt.",
        "wiringStepSkip": "Überspringen",
        "wiringSteps": "Schritt für Schritt verdrahten",
        "wiringStepsFinished": "Alles ist verbunden",
        "wiringStepsFinishedHelp": "Prüfe noch einmal, dass keine 3V3- oder 5V-Leitung GND berührt, bevor du das Board einsteckst.",
        "wiringStepsLeave": "Alles anzeigen",
        "wiringTick": "{{part}}: {{pin}} an {{target}}",
        "wiringTransistor": "Verwende einen NPN-Transistor wie BC547 oder 2N2222. Die Reihenfolge der Beinchen (C, B, E) ist je nach Typ verschieden, prüfe sie also bei deinem.",
        "wiringUartCross": "TX und RX zwischen Modul und Board kreuzen",
        "wiringVoltageChoice": "Prüfe dein Modul: Manche brauchen 3,3 V, andere 5 V.",
        "wiringWhichBoard": "Dein Board",
        "wiringWhichBoardHelp": "Boards mit dieser Kennung gibt es in mehreren Bauformen. Wähle die, die wie deine aussieht.",
        "wiringZoomIn": "Vergrößern",
        "wiringZoomOut": "Verkleinern",
        "writePlainValuesYaml": "Klartextwerte in die YAML schreiben",
        "writtenDirectlyMainYaml": "Wird direkt in die Haupt-YAML geschrieben.",
        "writtenDirectlyMainYamlMust": "Wird direkt in die Haupt-YAML geschrieben. Muss mindestens 8 Zeichen lang sein.",
        "yamlCopied": "YAML kopiert.",
        "yamlGenerated": "YAML erzeugt.",
        "messages": {
          "state_checker_startup": {
            "title": "Start und Ruhe",
            "description": "Öffnet den Text, der angezeigt wird, während das Display startet, auf die Uhrzeit wartet oder von Home Assistant getrennt ist.",
            "fields": {
              "startup_title": {
                "label": "Starttitel",
                "help": "Obere Kopfzeile während des Starts."
              },
              "startup_line1": {
                "label": "Startzeile 1",
                "help": "Haupt-Startzeile, während der Prüfer online geht."
              },
              "startup_line2": {
                "label": "Startzeile 2",
                "help": "Zweite Startzeile unter der Kopfzeile."
              },
              "no_time": {
                "label": "Bezeichnung ohne Uhrzeit",
                "help": "Wird angezeigt, wenn der Prüfer noch keine gültige Uhrzeit hat."
              },
              "ha_off": {
                "label": "Bezeichnung für HA offline",
                "help": "Wird angezeigt, wenn das WLAN funktioniert, die HA-API aber offline ist."
              }
            }
          },
          "state_checker_sensor_alarm": {
            "title": "Einblendungen für Sensoren und Alarm",
            "description": "Öffnet die Bezeichnungen für die aktuelle Sensoraktivität, den Ersatz-Sensornamen sowie die Meldungen zum Scharfschalten und zum Countdown.",
            "fields": {
              "sensor_title": {
                "label": "Titel des Sensorereignisses",
                "help": "Wird angezeigt, solange eine LED- oder Sensorereignis-Einblendung aktiv ist."
              },
              "sensor_fallback": {
                "label": "Ersatz-Sensorname",
                "help": "Wird verwendet, wenn Home Assistant keinen Sensornamen liefert."
              },
              "alarm_fallback": {
                "label": "Ersatzbezeichnung für den Alarm",
                "help": "Ersatztext, falls ein ausgelöster Alarm keine Sensorbezeichnung hat."
              },
              "pending_title": {
                "label": "Titel beim Scharfschalten",
                "help": "Wird angezeigt, während das System bis zum scharfen Zustand herunterzählt."
              },
              "entry_title": {
                "label": "Titel bei Eingangsverzögerung",
                "help": "Wird angezeigt, während die Eingangsverzögerung abläuft und die Anlage noch unscharf geschaltet werden kann."
              },
              "pending_default_mode": {
                "label": "Ersatzmodus beim Scharfschalten",
                "help": "Wird verwendet, wenn der Text des Scharf-Modus fehlt."
              }
            }
          },
          "state_checker_pairing": {
            "title": "Anlern-Meldungen",
            "description": "Öffnet die Bezeichnungen, die beim Anlernen und für die Ergebnisse Erfolg, Duplikat oder Fehler verwendet werden.",
            "fields": {
              "pairing_title": {
                "label": "Anlern-Titel",
                "help": "Kopfzeile, solange der Anlernmodus aktiv ist."
              },
              "pairing_result_title": {
                "label": "Titel des Anlern-Ergebnisses",
                "help": "Kopfzeile, wenn das Anlernen abgeschlossen ist."
              },
              "pairing_success": {
                "label": "Text bei erfolgreichem Anlernen",
                "help": "Haupttext, wenn das Anlernen gelingt."
              },
              "pairing_duplicate": {
                "label": "Text bei doppeltem Anlernen",
                "help": "Haupttext, wenn der Sensor bereits bekannt ist."
              },
              "pairing_fail": {
                "label": "Text bei fehlgeschlagenem Anlernen",
                "help": "Haupttext, wenn das Anlernen fehlschlägt."
              }
            }
          },
          "startup_idle": {
            "title": "Start und Ruhe",
            "description": "Öffnet den Text, der angezeigt wird, während das Panel startet, auf die Uhrzeit wartet oder untätig ist und noch nicht vollständig verbunden ist.",
            "fields": {
              "startup_title": {
                "label": "Starttitel",
                "help": "Obere Kopfzeile während des Startbildschirms."
              },
              "startup_line1": {
                "label": "Startzeile 1",
                "help": "Erste Haupt-Zeile, während das Panel online geht."
              },
              "startup_line2": {
                "label": "Startzeile 2",
                "help": "Zweite Zeile unter der Startmeldung."
              },
              "no_time": {
                "label": "Bezeichnung ohne Uhrzeit",
                "help": "Wird angezeigt, wenn das Panel noch keine gültige Uhrzeit hat."
              },
              "ha_off": {
                "label": "Bezeichnung für HA offline",
                "help": "Wird angezeigt, wenn das Panel Strom hat, Home Assistant aber nicht verbunden ist."
              }
            }
          },
          "arming_pin": {
            "title": "Scharfschalten und PIN-Abfragen",
            "description": "Öffnet den Text für den Countdown, die Bereitschaft zur PIN-Eingabe und den lokalen Tastenfeld-Ablauf.",
            "fields": {
              "pending_title": {
                "label": "Titel beim Scharfschalten",
                "help": "Kopfzeile, während das System bis zu einem scharfen Modus herunterzählt."
              },
              "entry_title": {
                "label": "Titel bei Eingangsverzögerung",
                "help": "Wird angezeigt, während die Eingangsverzögerung abläuft und die Anlage noch unscharf geschaltet werden kann."
              },
              "pending_default_mode": {
                "label": "Ersatzmodus beim Scharfschalten",
                "help": "Ersatzmodustext, wenn der konkrete Scharf-Modus nicht verfügbar ist."
              },
              "pin_ready_title": {
                "label": "Titel „PIN bereit“",
                "help": "Kopfzeile, nachdem Ziffern eingegeben wurden und das Panel auf eine Aktion wartet."
              },
              "pin_ready_detail": {
                "label": "Detail „PIN bereit“",
                "help": "Kleinere Hilfezeile unter der Kopfzeile „PIN bereit“."
              },
              "action_selected_title": {
                "label": "Titel der gewählten Aktion",
                "help": "Kleine Kopfzeile, nachdem eine Aktion zum Scharf- oder Unscharfschalten gewählt wurde und das Panel auf die Authentifizierung wartet."
              },
              "pin_confirm_detail": {
                "label": "Bestätigungsdetail",
                "help": "Kleinere Hilfezeile, nachdem eine Aktion gewählt wurde; sie fordert meist dazu auf, die PIN einzugeben und mit # zu bestätigen."
              },
              "pinless_confirm_detail": {
                "label": "Bestätigungsdetail ohne PIN",
                "help": "Hilfezeile, wenn eine Aktion ohne PIN auf Bestätigung wartet."
              },
              "cmd_pin_entry": {
                "label": "Bezeichnung der PIN-Eingabe",
                "help": "Text der Befehls-Einblendung, während Ziffern eingegeben werden."
              },
              "cmd_pin_ready": {
                "label": "Bezeichnung „PIN bereit“",
                "help": "Text der Befehls-Einblendung, wenn der Tastenfeld-Ablauf meldet, dass die PIN bereit ist."
              }
            }
          },
          "sensor_alarm": {
            "title": "Einblendungen für Sensoren und Alarm",
            "description": "Öffnet die Bezeichnungen, die verwendet werden, wenn Sensoraktivität, der Ersatz-Alarmstatus oder allgemeine Befehls-Einblendungen auf dem Bildschirm erscheinen.",
            "fields": {
              "sensor_title": {
                "label": "Titel des Sensorereignisses",
                "help": "Kopfzeile über der aktuellen Sensor- oder Ereignis-Einblendung."
              },
              "sensor_fallback": {
                "label": "Ersatz-Sensorname",
                "help": "Wird verwendet, wenn von Home Assistant kein Sensorname verfügbar ist."
              },
              "alarm_fallback": {
                "label": "Ersatzbezeichnung für den Alarm",
                "help": "Ersatzbezeichnung, wenn das Panel einen allgemeinen Alarmnamen braucht."
              },
              "command_title": {
                "label": "Befehlstitel",
                "help": "Kopfzeile über vorübergehenden Befehls- oder Aktionsmeldungen."
              }
            }
          },
          "pairing": {
            "title": "Anlern-Meldungen",
            "description": "Öffnet den Text, der im Anlernmodus und für die Ergebnisse Erfolg, Duplikat oder Fehler verwendet wird.",
            "fields": {
              "pairing_title": {
                "label": "Anlern-Titel",
                "help": "Kopfzeile, solange der Anlernmodus aktiv ist."
              },
              "pairing_result_title": {
                "label": "Titel des Anlern-Ergebnisses",
                "help": "Kopfzeile, wenn ein Anlern-Ergebnis angezeigt wird."
              },
              "pairing_success": {
                "label": "Text bei erfolgreichem Anlernen",
                "help": "Haupt-Ergebnistext bei erfolgreichem Anlernen."
              },
              "pairing_duplicate": {
                "label": "Text bei doppeltem Anlernen",
                "help": "Haupt-Ergebnistext, wenn der Sensor bereits bekannt ist."
              },
              "pairing_fail": {
                "label": "Text bei fehlgeschlagenem Anlernen",
                "help": "Haupt-Ergebnistext, wenn das Anlernen fehlschlägt."
              }
            }
          },
          "commands": {
            "title": "Bezeichnungen für Befehle und Aktionen",
            "description": "Öffnet die kurzen Bezeichnungen für die lokale Rückmeldung, wenn das Panel aufwacht, sich verbindet, das WLAN verliert, Aktionen ausführt oder RFID-/Fingerabdruck-Ereignisse liest.",
            "fields": {
              "cmd_panel_ready": {
                "label": "Panel bereit",
                "help": "Wird angezeigt, wenn das Panel gestartet und bereit ist."
              },
              "cmd_waiting_for_ha": {
                "label": "Warte auf HA",
                "help": "Wird angezeigt, während ein Befehl auf Home Assistant wartet oder die API-Verbindung nicht verfügbar ist."
              },
              "cmd_ha_connected": {
                "label": "HA verbunden",
                "help": "Wird angezeigt, wenn die Verbindung zur HA-API wiederhergestellt ist."
              },
              "cmd_wifi_lost": {
                "label": "WLAN verloren",
                "help": "Wird angezeigt, wenn das Panel die WLAN-Verbindung verliert."
              },
              "cmd_cleared": {
                "label": "Eingabe gelöscht",
                "help": "Wird angezeigt, nachdem die Aktion „Eingabe löschen“ die eingegebene PIN entfernt hat."
              },
              "cmd_disarm_first": {
                "label": "Warnung: zuerst unscharf schalten",
                "help": "Wird angezeigt, wenn ein Scharfschalten versucht wird, während der Alarm ausgelöst ist."
              },
              "cmd_arm_home": {
                "label": "Scharf (Zuhause)",
                "help": "Aktionsbezeichnung, wenn das Panel „Scharf (Zuhause)“ anfordert."
              },
              "cmd_arm_away": {
                "label": "Scharf (Abwesend)",
                "help": "Aktionsbezeichnung, wenn das Panel „Scharf (Abwesend)“ anfordert."
              },
              "cmd_arm_night": {
                "label": "Scharf (Nacht)",
                "help": "Aktionsbezeichnung, wenn das Panel „Scharf (Nacht)“ anfordert."
              },
              "cmd_arm_vacation": {
                "label": "Scharf (Urlaub)",
                "help": "Aktionsbezeichnung, wenn das Panel „Scharf (Urlaub)“ anfordert."
              },
              "cmd_arm_custom_bypass": {
                "label": "Benutzerdefinierte Umgehung",
                "help": "Aktionsbezeichnung, wenn das Panel die benutzerdefinierte Umgehung anfordert."
              },
              "cmd_disarm": {
                "label": "Unscharf",
                "help": "Aktionsbezeichnung, wenn das Panel „Unscharf“ anfordert."
              },
              "cmd_pairing": {
                "label": "Anlern-Aktion",
                "help": "Aktionsbezeichnung, wenn das Panel das Anlernen startet."
              },
              "cmd_no_action": {
                "label": "Keine Aktion",
                "help": "Wird angezeigt, wenn eine Taste oder ein Knopf absichtlich so zugeordnet ist, dass nichts passiert."
              },
              "cmd_rfid_tag": {
                "label": "RFID-Tag",
                "help": "Wird angezeigt, wenn ein RFID-/NFC-Tag gelesen wird."
              },
              "cmd_finger": {
                "label": "Finger wird gelesen",
                "help": "Wird angezeigt, während der Fingerabdruckleser auf einen Finger wartet."
              },
              "cmd_finger_ok": {
                "label": "Finger erkannt",
                "help": "Wird angezeigt, wenn der Fingerabdruckleser einen Treffer meldet."
              },
              "cmd_finger_fail": {
                "label": "Finger nicht erkannt",
                "help": "Wird angezeigt, wenn der Fingerabdruckleser keinen Treffer meldet."
              }
            }
          }
        },
        "types": {
          "relay": "ESP32-RF-Empfängerbrücke, die gepufferte 433-MHz-Bursts an Home Assistant weiterleitet.",
          "state_checker": "ESP32-Alarmaktivitätspanel mit einer LED pro Sensor und einem gemeinsamen Statusdisplay.",
          "alarm_panel": "ESP32-Alarmpanel mit Tastenfeld und Display sowie optionalen Tasten, RC522 und Fingerabdruckleser.",
          "credential_reader": "Eigenständiger ESP32-NFC-/Fingerabdruckleser mit optionaler lokaler Statusrückmeldung."
        }
      }
    },
    "validation": {
      "required": "Erforderlich",
      "invalid": "Ungültig"
    },
    "dialogs": {
      "confirmDelete": "Löschen bestätigen",
      "confirm": "Bestätigen"
    },
    "notifications": {
      "title": "Benachrichtigungen",
      "general": {
        "label": "Allgemein",
        "shortcuts": {
          "title": "Verknüpfungen",
          "devices": {
            "title": "Geräte",
            "description": "Prüfe Benachrichtigungsgeräte und das Verhalten der Lautstärke-Überschreibung.",
            "action": "Geräte öffnen"
          },
          "groups": {
            "title": "Gruppen",
            "description": "Benachrichtigungsgruppen anlegen und pflegen.",
            "action": "Gruppen öffnen"
          },
          "rules": {
            "title": "Regeln",
            "description": "Lege fest, wer jedes Alarmereignis erhält.",
            "action": "Regeln öffnen"
          },
          "escalation": {
            "title": "Eskalation",
            "description": "Kontaktiere zusätzliche Ziele, wenn ein Alarm oder SOS-Vorfall ungelöst bleibt.",
            "action": "Eskalation öffnen"
          },
          "reminder": {
            "title": "Erinnerung",
            "description": "Konfiguriere Erinnerungsbenachrichtigungen für weiterhin ausgelöste Alarme.",
            "action": "Erinnerung öffnen"
          },
          "messageEditor": {
            "title": "Nachrichten-Editor",
            "description": "Passe Benachrichtigungstexte je Sprache und Ereignis an.",
            "action": "Nachrichten-Editor öffnen"
          },
          "actionable": {
            "title": "Interaktive Benachrichtigungen",
            "description": "Erlaube vertrauenswürdigen mobilen Benachrichtigungen, sichere Alarm- und SOS-Aktionen anzubieten.",
            "action": "Interaktive Benachrichtigungen öffnen"
          }
        }
      },
      "devices": {
        "label": "Geräte",
        "defaultMode": "Standard-Benachrichtigungsmodus",
        "defaultModeHelp": "Gilt für jede Benachrichtigungsart ohne eigenen Modus auf diesem Gerät, einschließlich „Alarm ausgelöst“ und „Erinnerung bei weiterhin ausgelöstem Alarm“. Ein Schweregrad-Verhalten, das du nie geändert hast, folgt diesem Modus und ist nie lauter.",
        "severity": {
          "warning": "Warnung",
          "info": "Info",
          "critical": "Kritisch",
          "emergency": "Notfall"
        },
        "severityBehavior": {
          "title": "Schweregrad-Verhalten",
          "description": "Lege fest, ob jeder Schweregrad lautlose, vibrierende oder Ton-Benachrichtigungen sendet.",
          "osWarning": "Betriebssysteme von Telefonen können weiterhin eigene Regeln für Ton und Fokus anwenden, sofern die Lautstärke-Überschreibung nicht aktiviert ist.",
          "resetDefaults": "Standard wiederherstellen"
        },
        "volumeOverride": {
          "title": "Lautstärke-Überschreibung",
          "description": "Verwende kritische Benachrichtigungs-Nutzdaten für ausgewählte Schweregrade, wenn der wirksame Modus „Ton“ ist.",
          "allow": "Lautstärke-/Geräte-Überschreibung erlauben",
          "severities": "Schweregrade überschreiben",
          "profile": "Profil der Überschreibung",
          "profileCritical": "Kritische Benachrichtigung",
          "profileAndroidAlarmStream": "Android-Alarmstream",
          "profileIosCritical": "Kritischer iOS-Alarm",
          "warning": "Aktiviere das nur für Alarm-Schweregrade, die das normale Lautstärkeverhalten des Geräts durchbrechen sollen.",
          "test": "Kritische Testbenachrichtigung senden",
          "testSent": "Testbenachrichtigung gesendet.",
          "testFailed": "Testbenachrichtigung fehlgeschlagen.",
          "lastTest": "Details des letzten Tests",
          "effectiveMode": "Wirksamer Modus",
          "overrideActive": "Überschreibung aktiv",
          "service": "Dienst",
          "payloadPreview": "Vorschau der Nutzdaten",
          "platformUnknownChooseProfile": "Plattform nicht erkannt. Wähle manuell „Android-Alarmstream“ oder „Kritischer iOS-Alarm“ für ein zuverlässiges Überschreibungsverhalten."
        },
        "platform": {
          "title": "Plattform",
          "detected": "Erkannte Plattform",
          "effective": "Wirksame Plattform",
          "source": "Quelle",
          "confidence": {
            "label": "Konfidenz",
            "high": "Hoch",
            "medium": "Mittel",
            "low": "Niedrig",
            "unknown": "Unbekannt"
          },
          "override": "Plattform übersteuern",
          "auto": "Automatisch erkennen",
          "android": "Android",
          "ios": "iOS",
          "unknown": "Unbekannt / vorsichtig",
          "help": "Die automatische Erkennung nutzt, sofern verfügbar, die Metadaten der mobilen App von Home Assistant. Ist die Erkennung falsch, wähle Android oder iOS manuell.",
          "detectedAndroidRecommendation": "Empfohlenes Überschreibungsprofil: Android-Alarmstream.",
          "detectedIosRecommendation": "Empfohlenes Überschreibungsprofil: Kritischer iOS-Alarm.",
          "unknownWarning": "Plattform nicht erkannt. Wähle manuell „Android-Alarmstream“ oder „Kritischer iOS-Alarm“ für ein zuverlässiges Überschreibungsverhalten.",
          "profileMismatchWarning": "Das gewählte Profil passt nicht zur erkannten Plattform. RUBISE respektiert dennoch dein ausdrücklich gewähltes Profil.",
          "sources": {
            "mobile_app_device_info": "Geräteinfo der Mobile App",
            "mobile_app_entities": "Entitäten der Mobile App",
            "service_name": "Name des Notify-Dienstes",
            "device_id": "Geräte-ID",
            "manual": "Manuelle Übersteuerung",
            "auto": "Automatisch erkennen",
            "unknown": "Unbekannt"
          }
        },
        "defaultModeClarification": "Ein für eine Benachrichtigungsart gewählter Modus gilt immer. Andernfalls verwenden Benachrichtigungen zu Alarm, Eingangsverzögerung, Scharfschalten und Erinnerung diesen Standardmodus, unabhängig vom Schweregrad, den der Scharfschaltmodus oder der Nachrichten-Editor festlegt. SOS- und Sensor-Meldungsregeln nutzen das unten stehende Schweregrad-Verhalten.",
        "receipts": {
          "title": "Empfangsverfolgung der Companion-App",
          "description": "Bitte, sofern unterstützt, die Companion-App von Home Assistant zu bestätigen, dass das Telefon diese Benachrichtigung erhalten hat. Das beweist nicht, dass der Benutzer sie gelesen hat.",
          "automatic": "Automatisch",
          "request": "Immer anfordern",
          "disabled": "Deaktiviert"
        },
        "setupMoved": {
          "open": "Benachrichtigungsgeräte öffnen",
          "enabled": "{{count}} aktiviert",
          "enabled_one": "{{count}} aktiviert",
          "removed": "{{count}} entfernt",
          "removed_one": "{{count}} entfernt",
          "total": "{{count}} aktive Ziele",
          "total_one": "{{count}} aktives Ziel",
          "title": "Die Einrichtung von Benachrichtigungsgeräten wurde verschoben",
          "help": "Gruppen, Ereignisregeln, Eskalationsrichtlinien, Vorlagen des Nachrichten-Editors und der Benachrichtigungsverlauf bleiben unter „Benachrichtigungen“.",
          "description": "Geräteerkennung, Zustellvorgaben, Tests, Reparatur, Companion-Sicherheit und Entfernung werden jetzt gemeinsam unter „Geräte“ verwaltet."
        },
        "lockScreenPrivacy": {
          "full": "Vollständigen Inhalt anzeigen",
          "title": "Datenschutz auf dem Sperrbildschirm",
          "hide_sensitive": "Sensible Details ausblenden",
          "generic": "Allgemeine Alarmmeldung anzeigen",
          "hide_names": "Benutzer- und Sensornamen ausblenden",
          "duress": "Nötigungsbenachrichtigungen verwenden immer eine unauffällige allgemeine Meldung und zeigen nie Aktionen oder Medien.",
          "companionNote": "In der Companion-App ersetzt dieser Text die gesamte Meldung, nicht nur die Ansicht auf dem Sperrbildschirm, und ausgeblendete Meldungen haben keine Tasten oder Bilder. Eine Companion-Kopie eines Telefons, das zu RUBISE gewechselt ist, folgt ebenfalls der strengeren RUBISE-Einstellung.",
          "description": "Lege fest, was die RUBISE App anzeigen darf, bevor das Telefon entsperrt ist. Das maßgebliche Benachrichtigungs-Postfach bleibt unverändert."
        },
        "alarmPresentation": {
          "title": "Meldung bei ausgelöstem Alarm",
          "description": "Wie dieses Gerät einen ausgelösten Alarm oder SOS anzeigt. Nötigungsmeldungen bleiben immer unauffällig.",
          "defaultsPanel": "Alarmzentralen starten mit einer Vollbildmeldung und der Alarmsirene.",
          "defaultsPersonal": "Persönliche Telefone starten mit einer normalen Benachrichtigung.",
          "style": "Art der Meldung",
          "styles": {
            "notification": "Benachrichtigung",
            "full_screen": "Vollbild, über dem Sperrbildschirm"
          },
          "sound": "Ton",
          "sounds": {
            "default": "Wie in den Benachrichtigungseinstellungen",
            "alarm": "Alarmsirene",
            "notification": "Benachrichtigungston",
            "vibrate": "Nur vibrieren",
            "silent": "Lautlos"
          },
          "persistent": "Behalten, bis bearbeitet",
          "repeatSound": "Ton wiederholen, bis geöffnet",
          "reset": "Standard verwenden"
        },
        "actionInput": {
          "title": "Alarmtasten",
          "description": "Wie dieses Telefon „Unscharf“, „Sirene stummschalten“ und „Fehlalarm“ aus einer Benachrichtigung bestätigt. Die Alarm-PIN genügt, auch vom Sperrbildschirm aus.",
          "noScreenLock": "Dieses Telefon hat keine Bildschirmsperre, daher wird das PIN-Tastenfeld verwendet, bis du eine einrichtest.",
          "methods": {
            "device_unlock": "Dieses Telefon entsperren (keine PIN)",
            "pin_keypad": "PIN-Tastenfeld als Pop-up",
            "pin_reply": "PIN in der Benachrichtigung eingeben"
          }
        },
        "receives": {
          "title": "Was dieses Gerät erhält",
          "description": "Die Besitzer der Telefone können das in der RUBISE App ändern. Sicherheitsmeldungen und als „immer an“ markierte Meldungen lassen sich nicht ausschalten.",
          "loadFailed": "Diese Liste konnte nicht geladen werden. Versuche es erneut.",
          "skipOwnActions": "Eigene Aktionen überspringen",
          "skipOwnActionsHelp": "Benachrichtigt dieses Gerät nicht, wenn es den Alarm selbst scharf oder unscharf geschaltet hat. Alarme, SOS und Fehler kommen immer durch.",
          "reasons": {
            "groups": "Aus {groups}",
            "direct": "In der Regel benannt",
            "sensorRules": "Aus den Regeln {rules}",
            "safety": "Aus Sicherheitsgründen immer an",
            "admin": "Immer an (von dir festgelegt)",
            "opt_in": "Nicht an seine Gruppen gesendet; der Besitzer kann es einschalten",
            "rule_off": "In den Regeln ausgeschaltet",
            "admins_only": "Nur Administratoren können das einschalten",
            "not_offered": "Diesem Gerät nicht angeboten"
          },
          "viaPerson": "als {{name}}"
        },
        "phoneSettings": {
          "title": "Dieses Telefon wendet seine eigenen Benachrichtigungseinstellungen an",
          "upToDate": "Auf dem Stand von Home Assistant",
          "waiting": "Wartet darauf, dass das Telefon die neuesten Änderungen synchronisiert"
        }
      },
      "groupTab": "Gruppen",
      "rules": "Regeln",
      "reminder": "Erinnerung",
      "enableNotifications": "Benachrichtigungen aktivieren",
      "enableNotificationsHelp": "Erlaubt RUBISE Home Alarm, Benachrichtigungen an konfigurierte Ziele zu senden.",
      "noTargets": "Es sind keine Benachrichtigungsziele konfiguriert.",
      "silent": "Lautlos",
      "vibrate": "Vibration",
      "sound": "Ton",
      "sameAsNotificationMode": "Wie der Benachrichtigungsmodus",
      "customEventMeta": "Eigenes Ereignis: {{event}}",
      "notificationLanguage": "Benachrichtigungssprache",
      "delivery": "Zustellung",
      "deliveryHelp": "Dieses Ziel sendet eigene Ereignisse statt mobiler Benachrichtigungen.",
      "notificationMode": "Benachrichtigungsmodus",
      "notificationModeHelp": "Legt fest, wie dieses Gerät Benachrichtigungen erhält.",
      "escalation": "Eskalation",
      "escalationHelp": "Benachrichtigungen wiederholen, solange der Alarm aktiv bleibt.",
      "repeatInterval": "Wiederholungsintervall (Sekunden)",
      "maxRepeats": "Maximale Wiederholungen",
      "maxRepeatsHelp": "0 = wiederholen, bis der Alarm nicht mehr aktiv ist.",
      "escalationOverride": "Eskalationsmodus",
      "virtualAllHelp": "Virtuelle Gruppe mit jedem aktivierten Benachrichtigungsgerät.",
      "builtInGroupHelp": "Eingebaute Gruppe, verwaltet von RUBISE Home Alarm.",
      "customGroupHelp": "Eigene Gruppe von Benachrichtigungszielen.",
      "noDevices": "Keine Geräte.",
      "noEnabledDevices": "Keine aktivierten Geräte.",
      "customGroups": "Eigene Gruppen",
      "customGroupsHelp": "Lege wiederverwendbare Benachrichtigungsgruppen für Regeln an.",
      "addGroup": "Gruppe hinzufügen",
      "editGroup": "Gruppe bearbeiten",
      "addNotificationGroup": "Benachrichtigungsgruppe hinzufügen",
      "groupName": "Gruppenname",
      "groupNameRequired": "Ein Gruppenname ist erforderlich.",
      "internalKey": "Interner Schlüssel",
      "builtInFixedKey": "Diese eingebaute Gruppe verwendet einen festen Schlüssel.",
      "members": "Mitglieder",
      "noTargetsConfigured": "Keine Ziele konfiguriert.",
      "nobody": "Niemand",
      "ruleHelp": "Wähle, welche Gruppen oder Geräte jede Ereignisart erhalten.",
      "disabled": "deaktiviert",
      "enabled": "aktiviert",
      "notifyGroups": "Gruppen benachrichtigen",
      "stillTriggeredReminder": "Erinnerung bei weiter ausgelöster Aktivität",
      "stillTriggeredReminderHelp": "Sendet nach der Sperrzeit eine Erinnerung, solange der Alarm ausgelöst bleibt. Lass neue Sensoraktivität für aktivitätsgesteuerte Erinnerungen erforderlich oder schalte es für Timer-Erinnerungen aus.",
      "requireNewSensorEvent": "Neue Sensoraktivität verlangen",
      "requireNewSensorEventHelp": "Wenn aktiviert, werden Erinnerungen nur gesendet, nachdem nach der Sperrzeit neue Sensoraktivität aufgetreten ist. Schalte das aus, um timergesteuerte Erinnerungen zu senden, solange der Alarm ausgelöst bleibt.",
      "useWatchdogDelay": "Auslösedauer als Sperrzeit verwenden",
      "useWatchdogDelayHelp": "Verwende die Auslösedauer des Scharfschaltmodus als Sperrzeit der Aktivitätserinnerung.",
      "customDelay": "Sperrzeit der Aktivitätserinnerung (Sekunden)",
      "eventTypes": {
        "alarm_triggered": "Alarm ausgelöst",
        "alarm_armed": "Alarm scharf geschaltet",
        "alarm_disarmed": "Alarm unscharf geschaltet",
        "failed_pin": "Falsche PIN",
        "locked_out": "Konto gesperrt",
        "sensor_anomaly": "Sensor-Auffälligkeit",
        "sos_triggered": "SOS / Nötigung",
        "entry_delay_started": "Eingangsverzögerung gestartet",
        "alarm_still_triggered_reminder": "Alarm weiter ausgelöst (Erinnerung)",
        "sensor_offline": "Sensor offline",
        "sensor_battery_low": "Sensorbatterie schwach",
        "sensor_tamper": "Sensor manipuliert",
        "sensor_alert": "Sensor-Meldungen",
        "armed_with_open_sensors": "Scharf geschaltet bei offenen Sensoren"
      },
      "groups": {
        "builtin": {
          "all": "Alle Geräte",
          "securityAdmin": "Sicherheitsadmin"
        }
      },
      "notifyGroupsLabel": "Gruppen benachrichtigen",
      "modes": {
        "silent": "Lautlos",
        "vibrate": "Vibration",
        "sound": "Ton"
      },
      "messageEditor": {
        "title": "Nachrichten-Editor",
        "description": "Passe Titel und Nachrichten von Benachrichtigungen an. Vorlagen können global je Sprache oder für ein bestimmtes Benachrichtigungsgerät überschrieben werden. Ist eine eigene Vorlage ungültig, fällt RUBISE auf sichere Standards zurück, damit Benachrichtigungen nie blockiert werden.",
        "enableCustomTemplates": "Eigene Nachrichtenvorlagen aktivieren",
        "enableCustomTemplatesHelp": "Wenn deaktiviert, verwendet RUBISE für jede Benachrichtigung die eingebauten Sprachstandards.",
        "language": {
          "label": "Sprache",
          "devicesUsing": "{count} Gerät(e) verwenden diese Benachrichtigungssprache.",
          "impact": "Änderungen hier wirken sich auf {count} Gerät(e) aus, sofern sie keine eigene Geräte-Überschreibung haben."
        },
        "eventType": {
          "label": "Ereignistyp",
          "defaultDescription": "Vorlage für dieses Benachrichtigungsereignis."
        },
        "editor": "Vorlage",
        "titleField": "Titel",
        "messageField": "Nachricht",
        "subtitleField": "Untertitel",
        "imageField": "Benachrichtigungsbild",
        "imageHelp": "Optionaler Pfad in Home Assistant, der mit /api/ oder /local/ beginnt. RUBISE lädt ein Bild direkt mit dem angemeldeten Konto herunter; Weiterleitungen, nicht unterstützte Typen und Dateien über 2 MB werden abgelehnt.",
        "imagePreview": "Bild: {path}",
        "advancedActions": "Optionale Aktionsbezeichnungen",
        "primaryAction": "Bezeichnung der Hauptaktion",
        "secondaryAction": "Bezeichnung der Nebenaktion",
        "actionLabelsHelp": "Aktionsbezeichnungen werden für unterstützte Benachrichtigungsplattformen gespeichert. Leer lassen, um die Standards zu übernehmen.",
        "placeholders": {
          "title": "Verfügbare Platzhalter",
          "description": "Klicke auf einen Platzhalter, um ihn zu kopieren. Nur aufgeführte Platzhalter sind erlaubt; unbekannte oder unsichere Platzhalter werden bei der Prüfung abgelehnt. Nutze übersetzte Bezeichnungs-Platzhalter wie {mode_label}, {alarm_state_label} und {severity_label} für empfängerfreundlichen Text.",
          "translatedLabels": "Übersetzte Bezeichnungen",
          "translatedLabelsHelp": "Nutze sie für Alarmzustände, Modi, Schweregrad, Sensortypen, Quellen, Aktionen, Ergebnisse und Gründe in der gewählten Benachrichtigungssprache.",
          "namesAndIds": "Namen und IDs",
          "namesAndIdsHelp": "Namen und Kennungen aus dem Ereignis, etwa Details zu Sensor, Zone, Benutzer, Vorfall, Regel oder Zeitplan.",
          "timing": "Zeitangaben",
          "timingHelp": "Lesbare Zeit-Platzhalter wie {duration_text} und {remaining_text} werden für die gewählte Benachrichtigungssprache lokalisiert.",
          "rawAdvanced": "Rohwerte für Fortgeschrittene",
          "rawAdvancedHelp": "Rohe Platzhalter können für Diagnose oder externe Automatisierungen nützlich sein, zeigen aber ggf. gespeicherte IDs wie armed_home.",
          "other": "Weitere Platzhalter",
          "otherHelp": "Zusätzliche sichere Werte, die dieses Benachrichtigungsereignis unterstützt."
        },
        "preview": {
          "title": "Vorschau",
          "action": "Vorschau anzeigen",
          "ok": "Vorschau in Ordnung",
          "invalid": "Ungültige Vorlage"
        },
        "defaultPreview": "Sprachstandard",
        "customPreview": "Eigene Vorschau",
        "resetEvent": "Ereignis zurücksetzen",
        "resetLanguage": "Sprache zurücksetzen",
        "resetAll": "Alle Vorlagen zurücksetzen",
        "sendTest": "Test senden",
        "testTarget": "Testziel",
        "selectTarget": "Gerät oder Gruppe wählen",
        "testHelp": "Sendet eine Testbenachrichtigung mit Beispieldaten. Routing und Schweregrad-Verhalten bleiben unverändert.",
        "testSent": "Testbenachrichtigung gesendet.",
        "saved": "Benachrichtigungsvorlage gespeichert.",
        "futureReady": "Diese Ereignisart steht für Vorlagen bereit, wird von der aktuellen Verarbeitung aber womöglich noch nicht ausgegeben.",
        "emergencyWarning": "SOS-, Nötigungs- und Alarm-ausgelöst-Nachrichten sind Notfallnachrichten. Halte sie klar und wiedererkennbar.",
        "fallback": {
          "custom": "Eigene Vorlage in Verwendung",
          "languageDefault": "Sprachstandard in Verwendung",
          "englishDefault": "Englischer Standard in Verwendung",
          "hardcoded": "Notfall-Rückfall in Verwendung"
        },
        "validation": {
          "empty_required": "Dieses Feld ist für dieses Notfallereignis erforderlich",
          "unsupported_syntax": "Nur einfache {name}-Platzhalter werden unterstützt. Klammern, eckige Klammern, | und ; sind nicht erlaubt.",
          "invalid_media_path": "Verwende einen sicheren Bildpfad von Home Assistant mit /api/ oder /local/",
          "media_placeholders_not_supported": "Bildpfade dürfen keine Platzhalter enthalten",
          "unknown_placeholder": "Unbekannter Platzhalter",
          "sensitive_placeholder": "Sensible Platzhalter sind nicht erlaubt",
          "too_long": "Der Text ist zu lang",
          "missing_recommended_placeholder": "Empfohlener Platzhalter fehlt",
          "critical_terms_missing": "Notfallvorlagen müssen die Art des Notfalls klar nennen",
          "target_required": "Testziel wählen",
          "save_failed": "Speichern misslang",
          "preview_failed": "Vorschau fehlgeschlagen",
          "test_failed": "Test fehlgeschlagen",
          "invalid": "Ungültige Vorlage",
          "errorTitle": "Vorlagenfehler",
          "raw_duration_seconds": "Das verwendet rohe Sekunden. Nutze {duration_text} oder {remaining_text} für eine natürlichere Benachrichtigung.",
          "raw_enum_placeholder": "Dieser Platzhalter fügt einen internen Wert ein. Nutze den passenden *_label-Platzhalter für übersetzten Benachrichtigungstext."
        },
        "importExport": "Import / Export",
        "importExportHelp": "Es werden nur eigene Überschreibungen exportiert. Importe werden geprüft, bevor sie die aktuellen Überschreibungen ersetzen.",
        "exportTemplates": "Vorlagen exportieren",
        "importTemplates": "Vorlagen importieren",
        "importJson": "Vorlagen-JSON",
        "importInvalidJson": "Der Vorlagenimport muss gültiges JSON sein.",
        "importFailed": "Vorlagenimport fehlgeschlagen.",
        "importSucceeded": "Vorlagenimport abgeschlossen.",
        "loadFailed": "Benachrichtigungsvorlagen konnten nicht geladen werden.",
        "updateFailed": "Benachrichtigungsvorlagen konnten nicht aktualisiert werden.",
        "resetFailed": "Benachrichtigungsvorlagen konnten nicht zurückgesetzt werden.",
        "exportFailed": "Vorlagenexport fehlgeschlagen.",
        "scope": {
          "label": "Bearbeitungsbereich",
          "language": "Sprache",
          "device": "Gerät"
        },
        "device": {
          "label": "Gerät",
          "fallback": "Gerätesprache: {language}. Rückfall: Geräte-Überschreibung, dann Sprach-Überschreibung, dann Sprachstandard, dann englischer Standard.",
          "inheritsLanguage": "Dieses Gerät übernimmt derzeit die eigene Vorlage für {language}, bis du eine Geräte-Überschreibung speicherst."
        },
        "titleTemplate": {
          "label": "Titelvorlage"
        },
        "bodyTemplate": {
          "label": "Nachrichtenvorlage"
        },
        "resetDevice": "Gerät zurücksetzen",
        "fallbackChain": "Geräte-Überschreibung -> Sprach-Überschreibung -> Sprachstandard -> englischer Standard -> Notfall-Rückfall",
        "statusHelp": "Die gewählte Vorlage folgt automatisch der Rückfallkette. Ungültiger eigener Text wird bei der Zustellung ignoriert.",
        "actions": {
          "save": "Überschreibung speichern",
          "reset": "Auf Standard zurücksetzen",
          "test": "Testbenachrichtigung senden",
          "import": "Vorlagen importieren",
          "export": "Vorlagen exportieren",
          "saveLanguageOverride": "Sprach-Überschreibung speichern",
          "saveDeviceOverride": "Geräte-Überschreibung speichern",
          "resetThisEvent": "Dieses Ereignis zurücksetzen",
          "resetSelectedLanguage": "Gewählte Sprache zurücksetzen",
          "resetSelectedDevice": "Gewähltes Gerät zurücksetzen",
          "resetAllCustomTemplates": "Alle eigenen Vorlagen zurücksetzen"
        },
        "status": {
          "usingDefault": "Standard in Verwendung",
          "languageOverride": "Eigene Sprach-Überschreibung aktiv",
          "deviceOverride": "Eigene Geräte-Überschreibung aktiv",
          "deviceAndLanguageOverride": "Geräte-Überschreibung aktiv; es gibt auch eine Sprach-Überschreibung",
          "inheritsLanguageOverride": "Übernimmt die Sprach-Überschreibung",
          "invalidIgnored": "Ungültige Überschreibung ignoriert",
          "unsavedChanges": "Nicht gespeicherte Änderungen",
          "languageOverrideActive": "Eigene Sprach-Überschreibung aktiv",
          "deviceOverrideActive": "Eigene Geräte-Überschreibung aktiv",
          "languageOverrideAvailable": "Sprach-Überschreibung verfügbar"
        },
        "errors": {
          "unknownPlaceholder": "Unbekannter Platzhalter",
          "noDevices": "Es sind noch keine Benachrichtigungsgeräte konfiguriert. Füge ein Benachrichtigungsgerät hinzu, bevor du gerätespezifische Nachrichten-Überschreibungen anlegst.",
          "saveFailed": "Speichern misslang",
          "previewFailed": "Vorschau fehlgeschlagen"
        },
        "confirmReset": {
          "title": "Benachrichtigungsvorlage zurücksetzen?",
          "body": "Diese Überschreibung auf den geerbten Standard zurücksetzen? Die Zustellung nutzt weiterhin die Rückfallkette.",
          "allBody": "Alle eigenen Benachrichtigungsvorlagen zurücksetzen? Die eingebauten Sprachstandards bleiben erhalten."
        },
        "mode": {
          "languageTemplates": "Sprachvorlagen",
          "deviceTemplates": "Gerätevorlagen"
        },
        "languageList": {
          "title": "Sprachvorlagen",
          "deviceCount": "{count} Gerät(e)",
          "customCount": "{count} eigene Vorlage(n)",
          "usingDefaults": "Standards werden verwendet"
        },
        "deviceList": {
          "title": "Gerätevorlagen",
          "customCount": "{count} Geräte-Überschreibung(en)",
          "usingInherited": "Sprach-/Standardvorlagen werden verwendet"
        },
        "inheritedPreview": "Geerbter Rückfall",
        "devicePreview": "Eigene Gerätevorschau",
        "resetOptions": "Optionen zum Zurücksetzen",
        "resetOptionsHelp": "Zurücksetzen entfernt nur eigene Überschreibungen. Eingebaute Standards und der prüfsichere Rückfall bleiben verfügbar.",
        "fallbackOrder": {
          "title": "Rückfallreihenfolge",
          "view": "Rückfallreihenfolge ansehen",
          "deviceOverride": "Geräte-Überschreibung",
          "languageOverride": "Sprach-Überschreibung",
          "languageDefault": "Sprachstandard",
          "englishDefault": "Englischer Standard",
          "emergencyFallback": "Notfall-Rückfall"
        },
        "warnings": {
          "title": "Vorlagenwarnung",
          "saveAnyway": "Trotzdem speichern",
          "ignoreForTemplate": "Für diese Vorlage ignorieren",
          "insertPlaceholder": "{placeholder} einfügen",
          "missingPlaceholder": {
            "title": "Empfohlener Platzhalter fehlt: {placeholder}",
            "description": "Dieser Platzhalter fügt den übersetzten Alarmzustand oder Ereigniswert von RUBISE ein, etwa „Ausgelöst“, „Scharf (Zuhause)“ oder „Unscharf“. Er kann Empfängern helfen zu verstehen, was die Benachrichtigung ausgelöst hat; du kannst ihn weglassen, wenn dein eigener Wortlaut klarer ist."
          },
          "emergencyClarity": {
            "title": "Warnung zur Klarheit bei Notfällen",
            "description": "Diese Benachrichtigung wird bei SOS, Nötigung, Panik oder Notfällen verwendet. Mache dem Empfänger die Art des Notfalls klar. Du kannst {incident_type}, {source}, {time} oder eigene klare Formulierungen in dieser Sprache nutzen."
          },
          "rawEnumPlaceholder": {
            "title": "{placeholder} zeigt den gespeicherten Wert, keinen übersetzten Text",
            "description": "Das fügt den internen Wert ein, etwa armed_home. Nutze {replacement}, wenn Empfänger den Text in ihrer Benachrichtigungssprache sehen sollen."
          }
        },
        "stateLabels": {
          "title": "Zustandsbezeichnungen",
          "description": "{alarm_state_label}, {mode_label} und {severity_label} verwenden die übersetzten Bezeichnungen von RUBISE für die gewählte Benachrichtigungssprache. Rohe Platzhalter wie {mode} bleiben für fortgeschrittene oder diagnostische Vorlagen verfügbar.",
          "triggered": "Ausgelöst",
          "armedHome": "Scharf (Zuhause)",
          "armedAway": "Scharf (Abwesend)",
          "disarmed": "Unscharf",
          "pending": "Ausstehend",
          "sosTriggered": "SOS / Nötigung ausgelöst",
          "sosCleared": "SOS / Nötigung abgeschlossen"
        },
        "unsaved": {
          "title": "Nicht gespeicherte Vorlagenänderungen",
          "body": "Du hast nicht gespeicherte Vorlagenänderungen. Speichere oder verwirf sie, oder brich ab, um weiter zu bearbeiten.",
          "save": "Speichern",
          "discard": "Verwerfen",
          "cancel": "Abbrechen"
        },
        "actionLabels": {
          "acknowledge": "Bestätigen",
          "arm": "Scharf",
          "arm_now": "Jetzt scharf",
          "clear": "Abschließen",
          "clear_with_pin": "Mit PIN abschließen",
          "disarm": "Unscharf",
          "disarm_with_pin": "Mit PIN unscharf schalten",
          "false_alarm": "Fehlalarm",
          "false_alarm_with_pin": "Fehlalarm (PIN)",
          "open": "Aktion „Öffnen“",
          "open_rubise": "RUBISE öffnen",
          "silence": "Aktion „Stummschalten“",
          "silence_siren": "Sirene stummschalten",
          "silence_siren_with_pin": "Sirene stummschalten (PIN)"
        },
        "delivery": {
          "title": "Zustellverhalten",
          "description": "Lege fest, wie dieses Ereignis zugestellt wird. Das steuert das Verhalten bei lautlos, vibrieren, Ton und Lautstärke-Überschreibung, nicht den Nachrichtentext.",
          "resolved": "Ermittelte Zustellung: {behavior} aus {source}.",
          "preview": "Zustellung: {behavior} aus {source}.",
          "guideTitle": "Leitfaden zum Zustellverhalten",
          "guide": "„Ereignisstandard“ behält das von RUBISE empfohlene Verhalten für die gewählte Benachrichtigungsart bei. „Gerätestandard“ verwendet den Standardmodus Lautlos, Vibration oder Ton des jeweiligen Zielgeräts. Die Optionen zum Schweregrad nutzen die Tabelle zum Schweregrad-Verhalten dieses Geräts und können die Lautstärke-Überschreibung verwenden, wenn das Gerät sie erlaubt.",
          "options": {
            "inherit": "Ereignisstandard verwenden",
            "device_default": "Gerätestandard-Modus verwenden",
            "info": "Info",
            "warning": "Warnung",
            "critical": "Kritisch",
            "emergency": "Notfall",
            "rule_severity": "Regel-Schweregrad verwenden"
          },
          "optionDescriptions": {
            "inherit": "Verwende das Standard-Zustellverhalten von RUBISE für diese Ereignisart.",
            "device_default": "Verwende den Standard-Benachrichtigungsmodus jedes Zielgeräts. Das ist der normale Weg für den Alarm-Lebenszyklus.",
            "info": "Als Info zustellen, mit dem Info-Schweregrad-Verhalten jedes Geräts.",
            "warning": "Als Warnung zustellen, mit dem Warnungs-Schweregrad-Verhalten jedes Geräts.",
            "critical": "Als Kritisch zustellen, mit dem Kritisch-Schweregrad-Verhalten jedes Geräts.",
            "emergency": "Als Notfall zustellen, mit dem Notfall-Schweregrad-Verhalten jedes Geräts.",
            "rule_severity": "Verwende den Schweregrad, den die Sensor-Meldungsregel oder der Ereigniskontext mitbringt."
          },
          "sources": {
            "runtime_override": "Vorschau-Überschreibung",
            "device_override": "Geräte-Überschreibung",
            "language_override": "Sprach-Überschreibung",
            "event_default": "Ereignisstandard",
            "safe_fallback": "sicherer Rückfall"
          },
          "testResult": "Der letzte Test verwendete {behavior} aus {source}. Wirksamer Modus: {mode}. Lautstärke-Überschreibung: {override}.",
          "ruleSeverityUnavailable": "Der Regel-Schweregrad wird nur für Benachrichtigungsarten angezeigt, die einen Regel- oder Ereignis-Schweregrad mitbringen, etwa Sensor-Meldungen.",
          "recommendations": {
            "general": "Verwende den Ereignisstandard, sofern dieses Ereignis keine bewusste Überschreibung der Zustellung braucht.",
            "alarm": "Empfohlen für Alarm-Lebenszyklus-Ereignisse: Gerätestandard-Modus verwenden, damit alarmbezogene Benachrichtigungen dem Standard-Benachrichtigungsmodus jedes Geräts folgen.",
            "sos": "Empfohlen für SOS- / Nötigungsereignisse: Schweregrad Notfall, es sei denn, eine Richtlinie für stille Nötigung hält die Zustellung absichtlich leise.",
            "sensorAlert": "Empfohlen für Sensor-Meldungen: Regel-Schweregrad verwenden, damit jede Meldungsregel selbst entscheidet, ob die Benachrichtigung Info, Warnung, kritisch oder Notfall ist."
          },
          "selected": "Ausgewählt: {behavior}",
          "useEventDefaultWithValue": "Ereignisstandard verwenden · {behavior}",
          "useInheritedWithValue": "Geerbtes Verhalten verwenden · {behavior} aus {source}",
          "fromSource": "{behavior} aus {source}",
          "effective": "Wirksam: {behavior}",
          "sourceLabel": "Quelle: {source}",
          "behavior": {
            "inherit": "Geerbtes Verhalten",
            "device_default": "Gerätestandard-Modus",
            "info": "Info",
            "warning": "Warnung",
            "critical": "Kritisch",
            "emergency": "Notfall",
            "rule_severity": "Regel-Schweregrad"
          },
          "source": {
            "runtime_override": "Vorschau-Überschreibung",
            "device_override": "Geräte-Überschreibung",
            "language_override": "Sprach-Überschreibung",
            "event_default": "Ereignisstandard",
            "rule_severity": "Sensor-Meldungsregel",
            "safe_fallback": "Sicherer Rückfall",
            "invalid_fallback": "Ungültiger Rückfall",
            "languageOverrideNamed": "Sprach-Überschreibung für {language}",
            "deviceOverrideNamed": "Geräte-Überschreibung für {device}"
          },
          "receipts": {
            "title": "Companion-Empfangsbestätigung",
            "description": "Bitte die Companion-App von Home Assistant zu bestätigen, dass diese Benachrichtigung das mobile Gerät erreicht hat. Nicht unterstützte Ziele werden weiterhin nur als von Home Assistant angenommen angezeigt.",
            "inherit": "Geräte- und Verlaufseinstellungen verwenden",
            "request": "Empfangsbestätigung anfordern",
            "disabled": "Keine Empfangsbestätigung anfordern"
          },
          "modeSeverityInheritance": "Bei „Alarm ausgelöst“ und „Erinnerung bei weiterhin ausgelöstem Alarm“ verwendet „Erben“ den Schweregrad des Scharfschaltmodus, der beim Start des Vorfalls erfasst wird. Eine ausdrückliche Wahl im Nachrichten-Editor hat Vorrang; wählst du ausdrücklich „Gerätestandard“, wird der Schweregrad des Modus umgangen."
        },
        "testFailed": "Die Testbenachrichtigung konnte nicht gesendet werden.",
        "rubise": {
          "deviceDeliveryNote": "Dieses Handy verwendet die RUBISE-App. Titel, Text und Tastenbeschriftungen werden so angezeigt, wie du sie schreibst. Der Schweregrad wählt nur zwischen kritisch und Notfall; Ton, Vibration und Lautstärke-Überschreibung gelten nur für Handys mit der Companion-App.",
          "companionBehavior": "Folgt dem gewählten Verhalten: Ton, Vibration, Benachrichtigungskanal und Lautstärke-Überschreibung, soweit das Gerät es zulässt.",
          "appBehavior": "Zeigt deinen Titel, Text und deine Tasten. Alarm-, SOS- und Nötigungsmeldungen nutzen immer den Alarmkanal, der Schweregrad wählt zwischen kritisch und Notfall, und eine Nötigung bleibt stumm. Die Benachrichtigungseinstellungen des Handys selbst können Meldungen dezenter machen.",
          "lengthHint": "Beim Cloud-Versand zeigen Handys mit der RUBISE-App bis zu 128 Byte Titel und 512 Byte Text.",
          "actionLengthHint": "Beim Cloud-Versand zeigen Handys mit der RUBISE-App bis zu 40 Zeichen pro Tastenbeschriftung.",
          "titleCut": "Dieser Titel ist länger als 128 Byte und wird beim Cloud-Versand gekürzt.",
          "bodyCut": "Dieser Text ist länger als 512 Byte und wird beim Cloud-Versand gekürzt.",
          "speechNote": "Gesprochene Meldungen, die keine Namen nennen sollen, verwenden deinen Text nur, wenn er keine Platzhalter für Person, Sensor oder Zone enthält. Andernfalls verwenden sie den Standardwortlaut.",
          "lockScreenNote": "Blendet ein Handy die Details von Meldungen auf dem Sperrbildschirm aus, zeigt die RUBISE-App dort ihren allgemeinen Text statt dieser Nachricht.",
          "previewTitle": "Vorschau der RUBISE-App: {{device}}",
          "previewSeverity": "Angezeigt als: {{severity}}",
          "severity": {
            "emergency": "Notfall (Alarmkanal)",
            "critical": "Kritisch (Alarmkanal)",
            "high": "Hohe Priorität",
            "app_default": "App-Standard"
          }
        },
        "textFallback": "Ohne eigenen Text verwendet dieses Ereignis deinen Text für „{{event}}“."
      },
      "messageEvents": {
        "alarmTriggered": "Alarm ausgelöst",
        "alarmDisarmed": "Alarm unscharf geschaltet",
        "alarmArmed": "Alarm scharf geschaltet",
        "alarmArmedHome": "Scharf (Zuhause)",
        "alarmArmedAway": "Scharf (Abwesend)",
        "alarmArmedNight": "Scharf (Nacht)",
        "alarmArmedVacation": "Scharf (Urlaub)",
        "alarmArmedCustomBypass": "Scharf (Benutzerdefinierte Umgehung)",
        "alarmPending": "Alarm ausstehend",
        "entryDelay": "Eingangsverzögerung",
        "exitDelay": "Ausgangsverzögerung",
        "invalidPin": "Ungültige PIN",
        "failedPin": "Falsche PIN",
        "pinLockout": "PIN-Sperre",
        "lockedOut": "Systemsperre",
        "sensorAlert": "Sensor-Meldung",
        "zoneAlert": "Zonen-Meldung",
        "sosIncidentCreated": "SOS-Vorfall erstellt",
        "sosIncidentCleared": "SOS-Vorfall abgeschlossen",
        "duressIncidentCreated": "Nötigungsvorfall erstellt",
        "duressIncidentCleared": "Nötigungsvorfall abgeschlossen",
        "sosTriggered": "SOS / Nötigung ausgelöst",
        "reminderAlarmActive": "Erinnerung: Alarm weiter aktiv",
        "alarmStillActive": "Alarm weiter aktiv",
        "reminderSensorOpen": "Erinnerung: Sensor weiter offen",
        "sensorAnomaly": "Sensor-Auffälligkeit",
        "rfBridgeSensorEvent": "Sensorereignis der RF Bridge",
        "rfBridgeWarning": "Warnung der RF Bridge",
        "esphomePanelCommandResult": "Befehlsergebnis der ESPHome-Alarmzentrale",
        "vacationScheduleRun": "Ausführung des Urlaubs-Zeitplans",
        "alarmSchedulerRun": "Ausführung des Alarm-Planers",
        "actionScheduleRun": "Ausführung des Aktions-Zeitplans",
        "alarmEscalation": "Alarm-Eskalation",
        "sosEscalation": "SOS-Eskalation",
        "duressEscalation": "Nötigungs-Eskalation",
        "alarmTriggeredActionable": "Alarm ausgelöst mit Aktionen",
        "sosIncidentCreatedActionable": "SOS-Vorfall erstellt mit Aktionen",
        "duressIncidentCreatedActionable": "Nötigungsvorfall erstellt mit Aktionen",
        "notificationActionResult": "Ergebnis der Benachrichtigungsaktion",
        "alarmActionDisarmAccepted": "Unscharfschalten akzeptiert",
        "alarmActionDisarmRejected": "Unscharfschalten abgelehnt",
        "sosActionClearAccepted": "SOS-Abschluss akzeptiert",
        "sosActionClearRejected": "SOS-Abschluss abgelehnt",
        "sosActionAcknowledgeAccepted": "SOS-Bestätigung akzeptiert",
        "sosActionAcknowledgeRejected": "SOS-Bestätigung abgelehnt",
        "notificationActionExpired": "Benachrichtigungsaktion abgelaufen",
        "notificationActionNoLongerApplies": "Benachrichtigungsaktion nicht mehr gültig",
        "alarmStillTriggeredReminder": "Erinnerung: Alarm weiter ausgelöst",
        "alarmStillTriggeredReminderActionable": "Erinnerung: Alarm weiter ausgelöst, mit Aktionen",
        "sosStillActiveReminder": "Erinnerung: SOS weiter aktiv",
        "sosStillActiveReminderActionable": "Erinnerung: SOS weiter aktiv, mit Aktionen",
        "duressStillActiveReminder": "Erinnerung: Nötigung weiter aktiv",
        "duressStillActiveReminderActionable": "Erinnerung: Nötigung weiter aktiv, mit Aktionen",
        "entryDelayStarted": "Eingangsverzögerung gestartet",
        "entryDelayStartedActionable": "Eingangsverzögerung gestartet mit Aktionen",
        "entryDelayActionDisarmAccepted": "Unscharfschalten in der Eingangsverzögerung akzeptiert",
        "entryDelayActionDisarmRejected": "Unscharfschalten in der Eingangsverzögerung abgelehnt",
        "phoneDepartureQuickArmPrompt": "Schnell-Scharfschalten-Anfrage bei Telefon-Abgang",
        "smartArmConfirmation": "Smart-Arm-Bestätigung",
        "phoneDepartureArmSuccess": "Scharfschalten bei Telefon-Abgang erfolgreich",
        "phoneDepartureArmBlocked": "Scharfschalten bei Telefon-Abgang blockiert",
        "phoneDepartureArmFailed": "Scharfschalten bei Telefon-Abgang fehlgeschlagen",
        "phoneDepartureArmSkipped": "Scharfschalten bei Telefon-Abgang übersprungen",
        "armRequestAlreadyArmed": "Scharfschalten angefordert, bereits scharf",
        "sensorTamper": "Sensor-Manipulation",
        "sensorOffline": "Sensor offline",
        "sensorBatteryLow": "Sensorbatterie schwach",
        "alarmActionSilenceAccepted": "Sirene stummgeschaltet (akzeptiert)",
        "alarmActionSilenceRejected": "Sirene stummschalten abgelehnt",
        "armedWithOpenSensors": "Scharf geschaltet bei offenen Sensoren",
        "userAbsenceStarted": "Abwesenheit begonnen",
        "userAbsenceEnded": "Abwesenheit beendet"
      },
      "messageEventDescriptions": {
        "alarm_triggered": "Wird gesendet, wenn der Alarm in den Zustand „Ausgelöst“ wechselt.",
        "alarm_disarmed": "Wird gesendet, wenn der Alarm unscharf geschaltet wird.",
        "alarm_armed": "Wird gesendet, wenn der Alarm scharf geschaltet wird.",
        "alarm_armed_home": "Wird gesendet, wenn der Modus „Zuhause“ scharf geschaltet wird.",
        "alarm_armed_away": "Wird gesendet, wenn der Modus „Abwesend“ scharf geschaltet wird.",
        "alarm_armed_night": "Wird gesendet, wenn der Modus „Nacht“ scharf geschaltet wird.",
        "alarm_armed_vacation": "Wird gesendet, wenn der Modus „Urlaub“ scharf geschaltet wird.",
        "alarm_armed_custom_bypass": "Wird gesendet, wenn der Modus „Benutzerdefinierte Umgehung“ scharf geschaltet wird.",
        "alarm_pending": "Wird während der Eingangs- oder Ausgangsverzögerung gesendet.",
        "entry_delay": "Wird gesendet, wenn die Eingangsverzögerung beginnt.",
        "exit_delay": "Wird gesendet, wenn die Ausgangsverzögerung beginnt.",
        "invalid_pin": "Wird gesendet, wenn eine ungültige PIN eingegeben wird.",
        "failed_pin": "Wird gesendet, wenn ein PIN-Versuch fehlschlägt.",
        "pin_lockout": "Wird gesendet, wenn die PIN-Sperre aktiv ist.",
        "locked_out": "Wird gesendet, wenn das System gesperrt ist.",
        "sensor_alert": "Wird gesendet, wenn eine Sensor-Meldungsregel auslöst.",
        "zone_alert": "Wird gesendet, wenn eine Zonen-Meldungsregel auslöst.",
        "sos_incident_created": "Wird gesendet, wenn ein SOS-Notfallvorfall erstellt wird.",
        "sos_incident_cleared": "Wird gesendet, wenn ein SOS-Vorfall abgeschlossen wird.",
        "duress_incident_created": "Wird gesendet, wenn eine Nötigungs-PIN oder eine Nötigungsquelle verwendet wird.",
        "duress_incident_cleared": "Wird gesendet, wenn ein Nötigungsvorfall abgeschlossen wird.",
        "sos_triggered": "Wird gesendet, wenn SOS oder Nötigung ausgelöst wird.",
        "reminder_alarm_active": "Wird gesendet, wenn der Alarm weiter aktiv ist und Erinnerungen aktiviert sind.",
        "alarm_still_active": "Wird gesendet, solange der Alarm aktiv bleibt.",
        "reminder_sensor_open": "Wird gesendet, wenn ein überwachter Sensor offen bleibt.",
        "sensor_anomaly": "Wird gesendet, wenn RUBISE eine Sensor-Auffälligkeit meldet.",
        "rf_bridge_sensor_event": "Wird für Benachrichtigungen zur Sensoraktivität der RF Bridge gesendet.",
        "rf_bridge_warning": "Wird für Warnbenachrichtigungen der RF Bridge gesendet.",
        "esphome_panel_command_result": "Wird gesendet, wenn ein Befehl der ESPHome-Alarmzentrale ein Ergebnis meldet.",
        "vacation_schedule_run": "Wird gesendet, wenn ein Urlaubs-Zeitplan ausgeführt wird.",
        "alarm_scheduler_run": "Wird gesendet, wenn ein Alarm-Zeitplan ausgeführt wird.",
        "action_schedule_run": "Wird gesendet, wenn ein Aktions-Zeitplan ausgeführt wird.",
        "alarm_escalation": "Wird gesendet, wenn die Alarm-Eskalation auslöst, nachdem der Alarm ausgelöst geblieben ist.",
        "sos_escalation": "Wird gesendet, wenn die SOS-Eskalation auslöst, nachdem ein Vorfall aktiv geblieben ist.",
        "duress_escalation": "Wird gesendet, wenn die Nötigungs-Eskalation auslöst, nachdem ein Nötigungsvorfall aktiv geblieben ist.",
        "alarm_triggered_actionable": "Wird gesendet, wenn der Alarm in den Zustand „Ausgelöst“ wechselt und interaktive Tasten aktiviert sind.",
        "sos_incident_created_actionable": "Wird gesendet, wenn ein SOS-Notfallvorfall erstellt wird und interaktive Tasten aktiviert sind.",
        "duress_incident_created_actionable": "Wird gesendet, wenn ein Nötigungsvorfall erstellt wird und interaktive Tasten aktiviert sind.",
        "notification_action_result": "Wird gesendet, nachdem eine Benachrichtigungsaktion akzeptiert oder abgelehnt wurde.",
        "alarm_action_disarm_accepted": "Wird an das handelnde Gerät gesendet, wenn das Unscharfschalten per Benachrichtigung gelingt.",
        "alarm_action_disarm_rejected": "Wird an das handelnde Gerät gesendet, wenn das Unscharfschalten per Benachrichtigung abgelehnt wird.",
        "sos_action_clear_accepted": "Wird an das handelnde Gerät gesendet, wenn der SOS-Abschluss gelingt.",
        "sos_action_clear_rejected": "Wird an das handelnde Gerät gesendet, wenn der SOS-Abschluss abgelehnt wird.",
        "sos_action_acknowledge_accepted": "Wird an das handelnde Gerät gesendet, wenn die SOS-Bestätigung gelingt.",
        "sos_action_acknowledge_rejected": "Wird an das handelnde Gerät gesendet, wenn die SOS-Bestätigung abgelehnt wird.",
        "notification_action_expired": "Wird gesendet, wenn eine Benachrichtigungsaktion ohne PIN abgelaufen ist.",
        "notification_action_no_longer_applies": "Wird gesendet, wenn eine Benachrichtigungsaktion nicht mehr zum aktuellen Alarm- oder Vorfallzustand passt.",
        "alarm_still_triggered_reminder": "Wird gesendet, wenn der Alarm ausgelöst bleibt und Erinnerungsbenachrichtigungen aktiviert sind.",
        "alarm_still_triggered_reminder_actionable": "Wird gesendet, wenn der Alarm ausgelöst bleibt und Erinnerungsbenachrichtigungen Aktionstasten enthalten.",
        "sos_still_active_reminder": "Wird gesendet, wenn ein SOS-Vorfall aktiv bleibt und Erinnerungsbenachrichtigungen aktiviert sind.",
        "sos_still_active_reminder_actionable": "Wird gesendet, wenn ein SOS-Vorfall aktiv bleibt und Erinnerungsbenachrichtigungen Aktionstasten enthalten.",
        "duress_still_active_reminder": "Wird gesendet, wenn ein Nötigungsvorfall aktiv bleibt und Erinnerungsbenachrichtigungen aktiviert sind.",
        "duress_still_active_reminder_actionable": "Wird gesendet, wenn ein Nötigungsvorfall aktiv bleibt und Erinnerungsbenachrichtigungen Aktionstasten enthalten.",
        "entry_delay_started": "Wird gesendet, wenn ein geschützter Sensor die Eingangsverzögerung startet, bevor der Alarm vollständig auslöst.",
        "entry_delay_started_actionable": "Wird gesendet, wenn die Eingangsverzögerung beginnt und interaktive Tasten aktiviert sind.",
        "entry_delay_action_disarm_accepted": "Wird an das handelnde Gerät gesendet, wenn das Unscharfschalten in der Eingangsverzögerung gelingt.",
        "entry_delay_action_disarm_rejected": "Wird an das handelnde Gerät gesendet, wenn das Unscharfschalten in der Eingangsverzögerung abgelehnt wird.",
        "phone_departure_quick_arm_prompt": "Wird an das konfigurierte Abgangsgerät gesendet, wenn ein Profil um eine Freigabe für Schnell-Scharfschalten bittet.",
        "smart_arm_confirmation": "Wird an Telefone gesendet, die scharf schalten dürfen, wenn ein Smart-Arm-Auslöser eine Bestätigung verlangt.",
        "phone_departure_arm_success": "Wird gesendet, wenn eine Anfrage zum Scharfschalten bei Telefon-Abgang erfolgreich ist.",
        "phone_departure_arm_blocked": "Wird gesendet, wenn eine Anfrage zum Scharfschalten bei Telefon-Abgang blockiert wird, etwa weil der Alarm bereits scharf ist.",
        "phone_departure_arm_failed": "Wird gesendet, wenn eine Anfrage zum Scharfschalten bei Telefon-Abgang die normale Prüfung nicht besteht.",
        "phone_departure_arm_skipped": "Wird gesendet, wenn ein Profil für Telefon-Abgang das Scharfschalten oder Nachfragen absichtlich überspringt.",
        "arm_request_already_armed": "Wird gesendet, wenn eine Anfrage zum Scharfschalten abgelehnt wird, weil der Alarm bereits scharf ist.",
        "sensor_tamper": "Wird gesendet, wenn ein MQTT-Sensor eine Manipulation meldet.",
        "sensor_battery_low": "Wird gesendet, wenn ein MQTT-Sensor eine schwache Batterie meldet.",
        "sensor_offline": "Wird gesendet, wenn ein MQTT-Sensor offline meldet oder länger als seine Überwachungszeit keine Nachrichten mehr sendet.",
        "alarm_action_silence_accepted": "Wird an das handelnde Gerät gesendet, wenn das Stummschalten der Sirene per Benachrichtigung gelingt.",
        "alarm_action_silence_rejected": "Wird an das handelnde Gerät gesendet, wenn das Stummschalten der Sirene per Benachrichtigung fehlschlägt.",
        "armed_with_open_sensors": "Wird gesendet, wenn der Alarm scharf geschaltet wird, während eine Tür, ein Fenster oder ein Kontakt noch offen ist.",
        "user_absence_started": "Wird an die eigenen Telefone der abwesenden Person gesendet, wenn ihre Abwesenheit beginnt oder sich ihre Endzeit ändert. Der Platzhalter für den Bis-Text liest „bis“ plus die Endzeit oder „bis jemand deine Abwesenheit beendet“.",
        "user_absence_ended": "Wird an die eigenen Telefone der Person gesendet, wenn ihre Abwesenheit endet oder abläuft."
      },
      "actionable": {
        "title": "Interaktiv",
        "description": "Füge optionale Tasten in mobilen Benachrichtigungen für Alarm- und SOS-/Nötigungsereignisse hinzu. Bestehende Benachrichtigungen bleiben unverändert, solange das deaktiviert ist.",
        "defaultOff": "Standardmäßig deaktiviert. Aktiviere das nur für vertrauenswürdige Geräte mit der mobilen App. PIN-geschützte Aktionen bleiben gültig und werden beim Antippen gegen den aktuellen Alarm- oder SOS-Zustand geprüft.",
        "enable": "Interaktive Benachrichtigungen aktivieren",
        "enableHelp": "Erlaubt RUBISE, ausgewählten mobilen Benachrichtigungen sichere Aktionstasten hinzuzufügen.",
        "openUri": "RUBISE-URI öffnen",
        "openUriHelp": "URI für die Aktion „RUBISE öffnen“, zum Beispiel /lovelace oder ein Dashboard-Pfad.",
        "openRubise": "Aktion „RUBISE öffnen“ anzeigen",
        "requireUnlock": "Gerät entsperren verlangen, wenn unterstützt",
        "expiration": "Maximales Alter der Aktion (Sekunden)",
        "expirationHelp": "Nutze 0 für kein Zeitlimit oder 60 bis 604800 Sekunden. Die Taste bleibt einmalig nutzbar und funktioniert nur, solange derselbe Vorfall, derselbe Alarmzustand, dieselbe Gerätezuweisung und dieselbe Benutzerberechtigung noch gelten.",
        "display": {
          "title": "Anzeige interaktiver Benachrichtigungen",
          "description": "Legt fest, wie interaktive Alarm- und SOS-Benachrichtigungen auf mobilen Geräten erscheinen. Ersetzende Modi betreffen nur die sichtbare Benachrichtigung; sie widerrufen keine älteren PIN-geschützten Aktionen.",
          "mode": "Anzeigemodus für interaktive Benachrichtigungen",
          "compatibility": "Kompatibilitätsmodus",
          "compatibilityDescription": "Das aktuelle Benachrichtigungsverhalten beibehalten. Beste Kompatibilität und Standard für bestehende Systeme.",
          "replace_per_incident": "Pro Vorfall ersetzen",
          "replace_per_incidentDescription": "Eine sichtbare interaktive Benachrichtigung pro Alarm- oder SOS-Vorfall verwenden. Aktualisierungen zu Eingangsverzögerung, Auslösung, Erinnerung und Eskalation ersetzen auf unterstützten mobilen Apps die vorherige Benachrichtigung des Vorfalls.",
          "clear_then_replace": "Entfernen, dann ersetzen",
          "clear_then_replaceDescription": "Die vorherige sichtbare Benachrichtigung des Vorfalls entfernen, bevor die aktualisierte gesendet wird. Nutze das nur, wenn „Pro Vorfall ersetzen“ auf deinem Android-Gerät nicht zuverlässig funktioniert.",
          "warning": "Das betrifft nur die Darstellung der Benachrichtigung. PIN-geschützte Aktionen aus älteren Benachrichtigungen erfordern weiterhin eine gültige PIN und werden gegen den aktuellen Alarm- oder SOS-Zustand geprüft."
        },
        "alarm": {
          "title": "Aktionen bei ausgelöstem Alarm",
          "description": "Fügt Benachrichtigungen zu ausgelöstem Alarm sichere Aktionen hinzu. Unscharfschalten verlangt immer eine PIN und läuft über die normale Alarmverarbeitung.",
          "enable": "Alarmaktionen aktivieren",
          "enableHelp": "Benachrichtigungen zu ausgelöstem Alarm Aktionen hinzufügen.",
          "disarmWithPin": "„Mit PIN unscharf schalten“ anzeigen",
          "pinSafety": "Das Unscharfschalten per Benachrichtigung umgeht nie die PIN-Prüfung oder die Sperre. PIN-geschützte Aktionen bleiben aus älteren Benachrichtigungen nutzbar, laufen aber immer gegen den aktuellen Alarmzustand.",
          "reminderActions": "Aktionen bei Alarm-Erinnerungen anzeigen",
          "silenceSiren": "Sirene stummschalten (der Alarm bleibt ausgelöst; jede RUBISE-Zentrale wird leise und Automatisierungen erhalten ein Ereignis)",
          "falseAlarm": "Als Fehlalarm markieren (schaltet unscharf und erfasst den Vorfall als Fehlalarm)"
        },
        "sos": {
          "title": "SOS- / Nötigungsaktionen",
          "description": "Fügt SOS-/Nötigungsbenachrichtigungen die Aktionen „Bestätigen“, „Abschließen“ und „Öffnen“ hinzu. Das Abschließen bleibt durch die konfigurierte Richtlinie geschützt.",
          "enable": "SOS- / Nötigungsaktionen aktivieren",
          "enableHelp": "Benachrichtigungen zu SOS-/Nötigungsvorfällen Aktionen hinzufügen.",
          "acknowledge": "Aktion „Bestätigen“ anzeigen",
          "acknowledgePolicy": "Bestätigungsrichtlinie",
          "acknowledgePolicyHelp": "Lege fest, ob das Bestätigen per Benachrichtigung eine Admin-PIN braucht.",
          "clear": "Aktion „Abschließen“ anzeigen",
          "clearPolicy": "Abschlussrichtlinie",
          "clearPolicyHelp": "Lege fest, wie eine Benachrichtigung einen aktiven Vorfall abschließen darf.",
          "trustedDevices": "Vertrauenswürdige Geräte zum Abschließen",
          "trustedDevicesHelp": "Nur ausgewählte mobile Geräte können ohne Admin-PIN abschließen. Setze das sparsam ein.",
          "noMobileDevices": "Es sind keine Benachrichtigungsgeräte mit der mobilen App konfiguriert.",
          "safety": "Stille Nötigung bleibt auf normalen Oberflächen unauffällig. SOS-Aktionen mit Admin-PIN bleiben dauerhaft gültig und gelten für den aktuellen Vorfall; vertrauenswürdige Aktionen ohne PIN bleiben auf ihren ursprünglichen Vorfall beschränkt.",
          "reminderActions": "Aktionen bei SOS- / Nötigungs-Erinnerungen anzeigen"
        },
        "policies": {
          "no_pin": "Keine PIN",
          "admin_pin": "Admin-PIN erforderlich",
          "trusted_device_no_pin": "Vertrauenswürdiges Gerät, keine PIN",
          "disabled": "Deaktiviert"
        },
        "confirmations": {
          "title": "Bestätigungen zum Aktionsergebnis",
          "description": "Nachdem eine Benachrichtigungsaktion verarbeitet wurde, kann RUBISE nach bestem Bemühen eine Bestätigung an das Gerät zurücksenden, das sie angetippt hat.",
          "enable": "Bestätigungen zum Aktionsergebnis aktivieren",
          "enableHelp": "Bestätigungen gehen nur an das handelnde Gerät und enthalten nie den eingegebenen PIN-Text.",
          "accepted": "Bestätigungen bei Erfolg senden",
          "rejected": "Bestätigungen bei Ablehnung senden",
          "expired": "Bestätigungen bei Ablauf oder wenn nicht mehr gültig senden",
          "silentDuressStyle": "Stil der Bestätigung bei stiller Nötigung",
          "silentDuressStyleHelp": "Wähle, wie viele Details gesendet werden, wenn eine stille Nötigungsaktion erfolgreich war.",
          "bestEffort": "Die Zustellung von Bestätigungen erfolgt nach bestem Bemühen. Eine abgeschlossene Aktion wird nie rückgängig gemacht, wenn die Bestätigungsbenachrichtigung fehlschlägt.",
          "styles": {
            "none": "Keine Bestätigung",
            "generic": "Allgemeine Bestätigung",
            "full": "Vollständige Notfalldetails"
          }
        },
        "entryDelay": {
          "title": "Aktionen bei Eingangsverzögerung",
          "description": "Fügt Warnungen zur Eingangsverzögerung vor dem Alarm sichere Aktionen hinzu. Sie werden gesendet, bevor der Alarm vollständig auslöst.",
          "enable": "Aktionen bei Eingangsverzögerung aktivieren",
          "enableHelp": "Warnbenachrichtigungen zur Eingangsverzögerung Aktionen hinzufügen.",
          "disarmWithPin": "„Mit PIN unscharf schalten“ anzeigen",
          "pinSafety": "Das Unscharfschalten in der Eingangsverzögerung verlangt immer eine PIN und nutzt die normale Alarmverarbeitung. Ältere PIN-Aktionen werden nur akzeptiert, wenn aktueller Zustand und PIN-Prüfung sie erlauben."
        },
        "secureDevice": {
          "unassigned": "Nicht zugewiesen",
          "profiles": {
            "personal": "Persönlich",
            "notification_only": "Nur Benachrichtigung",
            "shared_alarm_interface": "Alarmzentrale"
          },
          "policies": {
            "secure_device": "Freigabe über sicheres Gerät",
            "secure_device_with_pin_fallback": "Sicheres Gerät, mit PIN als Rückfall",
            "rubise_pin": "RUBISE-PIN"
          },
          "notConfigured": "PIN oder nur Benachrichtigung",
          "openCredentialManager": "Gerätezuweisungen verwalten",
          "title": "Autorisierung geschützter Aktionen",
          "globalPolicy": "Globale Richtlinie für geschützte Aktionen",
          "policyHelp": {
            "rubise_pin": "Den bestehenden Ablauf mit RUBISE-PIN in der Benachrichtigung beibehalten.",
            "secure_device": "Nur eine einmalig nutzbare Taste zur sicheren Freigabe für bereite, zugewiesene persönliche Geräte anbieten.",
            "secure_device_with_pin_fallback": "Die sichere Gerätefreigabe bevorzugen; den bestehenden PIN-Ablauf erzeugen, wenn Fähigkeit oder Bereitschaft fehlt."
          },
          "sosUnchanged": "SOS-Bestätigung und -Abschluss nutzen weiterhin ihre bestehende PIN-Richtlinie oder die Richtlinie für ausdrücklich vertrauenswürdige Geräte.",
          "description": "Wähle den systemweiten Standard für Alarmaktionen. Gerätezuweisung, Nutzungsprofil, Fähigkeit und Überschreibungen je Aktion werden im Zugangsdaten-Manager verwaltet.",
          "configured": "Sichere Freigabe konfiguriert"
        }
      },
      "rulesPanel": {
        "title": "Benachrichtigungsregeln",
        "description": "Lege fest, wer Alarm-, SOS-, Sensor- und Systemereignisse als Benachrichtigung erhält. Konfiguriere wiederholte Erinnerungen für ungelöste Ereignisse.",
        "eventRouting": "Ereignisweiterleitung",
        "repeatPolicies": "Wiederholungs-/Erinnerungsrichtlinien",
        "reminderPolicy": "Richtlinie für Erinnerungen bei weiterhin ausgelöstem Alarm",
        "reminderPolicyDescription": "Sende Folgebenachrichtigungen, solange ein Alarm- oder SOS-Zustand ungelöst ist.",
        "remindersAreFollowUps": "Erinnerungen sind keine neuen Alarmereignisse. Sie sind Folgebenachrichtigungen zu ungelösten Alarm- oder SOS-Zuständen.",
        "diagnostics": "Diagnose der Regeln",
        "diagnosticsDescription": "Schnelle Zahlen zur aktuellen Routing-Konfiguration.",
        "routingCount": "{count} Ereignisrouten",
        "enabledDevicesCount": "{count} aktivierte Geräte",
        "followsRule": "Folgt der Regel „{rule}“, bis du sie änderst.",
        "phoneChoices": "Auf den Telefonen der Personen",
        "safetyLocked": "Sicherheitsmeldung: immer an. Ein Telefon kann nur alle Meldungen beenden.",
        "alwaysOn": "Immer an (Personen können es nicht ausschalten)",
        "whoCanTurnOn": "Wer es sonst einschalten kann",
        "optIn": {
          "anyone": "Jeder",
          "admins": "Nur Administratoren",
          "none": "Niemand"
        },
        "ringThrough": "Auch bei „Lautlos“ und „Nicht stören“ melden",
        "ringThroughHelp": "Kommt durch „Lautlos“ und „Nicht stören“ des Telefons. Jedes RUBISE-Telefon folgt weiterhin seiner eigenen Einstellung: Vibration bleibt Vibration."
      },
      "reminderPanel": {
        "stillTriggered": {
          "title": "Erinnerung bei weiterhin ausgelöster Aktivität",
          "description": "Sendet nach der Sperrzeit eine Erinnerung, solange der Alarm ausgelöst bleibt."
        },
        "activityGateDescription": "Der aktivitätsgesteuerte Modus wartet nach der Sperrzeit auf neue Sensoraktivität. Der Timer-Modus sendet, wenn die Sperrzeit abläuft und der Alarm ausgelöst bleibt. Nutze die Eskalation, um zusätzliche Ziele zu benachrichtigen oder Automatisierungen auszulösen.",
        "requireNewSensorEvent": "Neue Sensoraktivität verlangen",
        "requireNewSensorEventDescription": "Wenn aktiviert, werden Erinnerungen nur gesendet, nachdem nach der Sperrzeit neue Sensoraktivität aufgetreten ist. Schalte das aus, um timergesteuerte Erinnerungen zu senden, solange der Alarm ausgelöst bleibt.",
        "useWatchdogDelay": "Auslösedauer als Sperrzeit verwenden",
        "useWatchdogDelayDescription": "Verwende die Auslösedauer des Scharfschaltmodus als Sperrzeit der Aktivitätserinnerung.",
        "customDelay": "Sperrzeit der Aktivitätserinnerung",
        "customDelayDescription": "Neue Sensoraktivität muss auftreten, nachdem diese Zeit seit dem Auslösen des Alarms oder seit der vorherigen Aktivitätserinnerung vergangen ist.",
        "actionableReminder": "Interaktive Erinnerungen",
        "actionableReminderDescription": "Wenn interaktive Benachrichtigungen aktiviert sind, können Erinnerungen unterstützte Aktionen enthalten. Die Erinnerung selbst wird weiterhin über diesen Tab gesteuert.",
        "actionableReminderActive": "Erinnerungsbenachrichtigungen enthalten frische Aktionstasten, wenn sie an unterstützte mobile Geräte gesendet werden."
      },
      "individualDevices": "Einzelne Geräte",
      "history": {
        "title": "Verlauf",
        "heading": "Benachrichtigungsverlauf",
        "description": "Aktuelle Zustellversuche von Benachrichtigungen aus RUBISE Home Alarm. Einträge werden bis zu 7 Tage aufbewahrt und automatisch bereinigt.",
        "retention": "Aufbewahrung",
        "retentionDays": "{days} Tag(e)",
        "retentionHelp": "Der Benachrichtigungsverlauf dient kurzfristig der Fehlersuche bei der Zustellung und ist kein dauerhafter Vorfallspeicher.",
        "storeMessagePreview": "Vorschau der Benachrichtigungsnachricht im Verlauf speichern",
        "storeMessagePreviewWarning": "Nachrichtenvorschauen können Alarm- und Haushaltsinformationen enthalten. Lass das deaktiviert, sofern du es nicht für die Fehlersuche bei der Zustellung brauchst.",
        "retry": "Wiederholen",
        "clearHistory": "Benachrichtigungsverlauf löschen",
        "clearHistoryConfirm": "Benachrichtigungsverlauf löschen? Alarmverlauf, SOS-Verlauf, Vorfälle und Benachrichtigungseinstellungen bleiben unberührt.",
        "clearHistoryDone": "Benachrichtigungsverlauf gelöscht.",
        "clearHistoryFailed": "Benachrichtigungsverlauf konnte nicht gelöscht werden.",
        "settingsSaved": "Einstellungen des Benachrichtigungsverlaufs gespeichert.",
        "settingsFailed": "Einstellungen des Benachrichtigungsverlaufs konnten nicht gespeichert werden.",
        "last24Hours": "Letzte 24 Stunden",
        "last2Days": "Letzte 2 Tage",
        "last3Days": "Letzte 3 Tage",
        "last7Days": "Letzte 7 Tage",
        "customRange": "Eigener Zeitraum",
        "timeRange": "Zeitraum",
        "destinationDevice": "Zielgerät",
        "destinationGroup": "Zielgruppe",
        "result": "Ergebnis",
        "categoryFilter": "Kategorie",
        "allDevices": "Alle Geräte",
        "allGroups": "Alle Gruppen",
        "allResults": "Alle Ergebnisse",
        "allCategories": "Alle Kategorien",
        "clearFilters": "Filter zurücksetzen",
        "loadMore": "Mehr laden",
        "noRecords": "Keine Benachrichtigungsversuche in diesem Zeitraum. Sende eine Testbenachrichtigung oder warte auf das nächste RUBISE-Ereignis.",
        "noMatches": "Keine Benachrichtigungen entsprechen diesen Filtern.",
        "historyUnavailable": "Der Benachrichtigungsverlauf ist vorübergehend nicht verfügbar. RUBISE kann weiterhin normal Benachrichtigungen senden.",
        "unknownDestination": "Unbekanntes Ziel",
        "viaGroup": "über {group}",
        "viewDetails": "Ansehen",
        "directDevice": "Direktes Gerät",
        "defaultSeverity": "Gerätestandard",
        "detailTitle": "Benachrichtigung {status}",
        "messagePreview": "Nachrichtenvorschau",
        "column": {
          "time": "Zeit",
          "result": "Ergebnis",
          "destination": "Ziel",
          "reason": "Grund",
          "category": "Kategorie",
          "delivery": "Zustellung",
          "details": "Details"
        },
        "status": {
          "accepted": "Angenommen",
          "failed": "Fehlgeschlagen",
          "skipped": "Übersprungen",
          "pending": "Ausstehend",
          "interrupted": "Unterbrochen"
        },
        "resultHelp": {
          "accepted": "Home Assistant hat die Anfrage des Benachrichtigungsdienstes angenommen.",
          "failed": "RUBISE konnte die Benachrichtigungsanfrage nicht erfolgreich übermitteln.",
          "skipped": "RUBISE hat diese Benachrichtigung absichtlich nicht übermittelt.",
          "pending": "Die Benachrichtigungsanfrage hat noch kein Endergebnis erreicht.",
          "interrupted": "RUBISE wurde neu gestartet oder neu geladen, bevor das Endergebnis bekannt war."
        },
        "category": {
          "alarm_lifecycle": "Alarm-Lebenszyklus",
          "actionable_alarm": "Interaktiver Alarm",
          "sos_duress": "SOS / Nötigung",
          "sensor_alerts": "Sensor-Meldungen",
          "temporary_access": "Temporärer Zugang",
          "phone_departure": "Scharfschalten bei Telefon-Abgang",
          "system": "System",
          "test": "Test"
        },
        "detail": {
          "result": "Ergebnis",
          "time": "Zeit",
          "destination": "Ziel",
          "originalRoute": "Ursprüngliche Route",
          "category": "Kategorie",
          "reason": "Grund",
          "severity": "Schweregrad",
          "deliveryBehavior": "Zustellverhalten",
          "language": "Sprache",
          "actionable": "Interaktiv",
          "availableActions": "Verfügbare Aktionen",
          "sourceEvent": "Quellereignis",
          "failureReason": "Fehlergrund",
          "messagePreview": "Nachrichtenvorschau",
          "sendAttemptedAt": "Sendeversuch",
          "haAcceptedAt": "Von Home Assistant angenommen",
          "deviceDelivery": "Bestätigung der Gerätezustellung",
          "receipt": "Companion-Empfangsbestätigung",
          "interaction": "Interaktion",
          "deliveryResolutionSource": "Ermittelt aus",
          "messageEditorScope": "Bereich im Nachrichten-Editor",
          "effectiveNotificationMode": "Wirksamer Gerätemodus",
          "alarmMode": "Snapshot des Scharfschaltmodus",
          "modeNotificationSeverity": "Benachrichtigungs-Schweregrad des Modus",
          "requestedDeliveryBehavior": "Angefordertes Zustellverhalten",
          "effectiveDeliveryBehavior": "Wirksames Zustellverhalten",
          "authorizationMethod": "Autorisierungsmethode",
          "assignedUser": "Zugewiesener Benutzer",
          "authorizationResult": "Autorisierungsergebnis",
          "authorizationReason": "Autorisierungsgrund"
        },
        "reason": {
          "alarmTriggered": "Alarm ausgelöst durch {sensor_name}",
          "entryDelay": "Eingangsverzögerung gestartet für {sensor_name}",
          "stillTriggeredActivity": "Alarm seit {minutes} Minute(n) ausgelöst",
          "alarmEscalation": "Alarm-Eskalation bei ungelöstem ausgelöstem Alarm",
          "sos": "Benachrichtigung zu SOS- / Nötigungsvorfall",
          "sensorAlert": "Sensor-Meldungsregel {rule_name}",
          "temporaryAccess": "Benachrichtigung zu temporärem Zugang für {user_name}",
          "locationAutoArm": "Benachrichtigung zum Scharfschalten bei Telefon-Abgang für {profile_name}",
          "test": "Testbenachrichtigung",
          "system": "Systembenachrichtigung"
        },
        "sentAt": "An Home Assistant gesendet um {time}",
        "acceptedAt": "Von Home Assistant angenommen um {time}",
        "notSent": "Nicht gesendet",
        "notAccepted": "Noch nicht angenommen",
        "deviceDelivery": {
          "not_available": "Für dieses Ziel ist keine Bestätigung der Gerätezustellung verfügbar. Home Assistant hat die Anfrage angenommen, aber RUBISE kann nicht beweisen, dass das Telefon sie angezeigt hat.",
          "not_confirmed": "Vom Gerät nicht bestätigt.",
          "confirmed": "Vom Gerät bestätigt.",
          "failed": "Gerätezustellung fehlgeschlagen."
        },
        "receiptThreshold": "Zeitlimit für Empfangsbestätigung (Minuten)",
        "receiptThresholdHelp": "Nach dieser Zeit wird eine angenommene mobile Benachrichtigung ohne Companion-Empfangsbestätigung als „keine Bestätigung beobachtet“ angezeigt. Erlaubter Bereich: 5–60 Minuten.",
        "receiptUntil": "wartet bis {time}",
        "receiptState": {
          "not_requested": "Empfangsbestätigung nicht angefordert.",
          "awaiting_receipt": "Warte auf Companion-Empfangsbestätigung.",
          "receipt_confirmed": "Companion-Empfangsbestätigung eingegangen.",
          "receipt_confirmed_late": "Companion-Empfangsbestätigung nach Ablauf des Zeitlimits eingegangen.",
          "receipt_event_unmatched": "Companion-Empfangsereignis gesehen, aber nicht zugeordnet.",
          "no_receipt_observed": "Keine Companion-Empfangsbestätigung beobachtet.",
          "unsupported": "Die Empfangsverfolgung wird für dieses Ziel nicht unterstützt."
        },
        "receiptMatch": {
          "device_alias": "Gerät zugeordnet",
          "no_device_id": "ohne Geräte-ID zugeordnet",
          "token_only": "über Empfangs-Token zugeordnet",
          "fallback_correlation": "über Benachrichtigungs-Metadaten zugeordnet",
          "fallback_content": "über Benachrichtigungsinhalt zugeordnet",
          "fallback_message": "über Benachrichtigungsnachricht zugeordnet"
        },
        "receiptDiagnosticsTitle": "Ein aktuelles Companion-Empfangsereignis konnte nicht zugeordnet werden.",
        "receiptDiagnosticReasons": {
          "unmatched_receipt_event": "Das Telefon hat ein Empfangsereignis gesendet, aber RUBISE konnte es keinem einzelnen Benachrichtigungseintrag zuordnen.",
          "unmatched_cleared_event": "Das Telefon hat ein Ereignis „entfernt“ gesendet, aber RUBISE konnte es keinem einzelnen Benachrichtigungseintrag zuordnen.",
          "ambiguous_tokenless_receipt": "Das Empfangsereignis enthielt kein Zustell-Token und passte zu mehr als einer ausstehenden Benachrichtigung.",
          "receipt_not_requested": "Das Ereignis passte zu einer Benachrichtigung, für die keine Companion-Empfangsbestätigung angefordert wurde."
        },
        "interactionState": {
          "none": "Keine Benachrichtigungsaktion verwendet.",
          "action_used": "Benachrichtigungsaktion verwendet.",
          "notification_cleared": "Benachrichtigung entfernt."
        },
        "deliveryBehavior": {
          "device_default": "Gerätestandard",
          "info": "Info",
          "warning": "Warnung",
          "critical": "Kritisch",
          "emergency": "Notfall",
          "rule_severity": "Regel-Schweregrad"
        },
        "notificationMode": {
          "silent": "Lautlos",
          "vibrate": "Vibration",
          "sound": "Ton"
        },
        "messageEditorScope": {
          "device": "Gerät",
          "language": "Sprache",
          "event": "Ereignis"
        },
        "resolutionSource": {
          "device_default": "Standard des Benachrichtigungsgeräts",
          "message_editor_rule_severity": "Regel-Schweregrad im Nachrichten-Editor",
          "fallback_device_default": "Sicherer Rückfall auf den Gerätestandard",
          "message_editor_event": "Ereignis-Überschreibung im Nachrichten-Editor",
          "message_editor_device": "Geräte-Überschreibung im Nachrichten-Editor",
          "message_editor_language": "Sprach-Überschreibung im Nachrichten-Editor",
          "arm_mode": "Vorfall-Snapshot des Scharfschaltmodus",
          "message_editor_device_default": "Ausdrücklicher Gerätestandard im Nachrichten-Editor",
          "arm_mode_device_default": "Gerätestandard-Richtlinie des Scharfschaltmodus"
        },
        "authorizationResults": {
          "accepted": "Akzeptiert",
          "rejected": "Abgelehnt"
        },
        "authorizationMethods": {
          "secure_device": "Freigabe über sicheres Gerät",
          "trusted_device": "Ausdrücklich vertrauenswürdiges Gerät",
          "rubise_pin": "RUBISE-PIN"
        }
      },
      "compatibility": {
        "targetType": "Zieltyp",
        "targetTypes": {
          "generic": "Benachrichtigungsziel",
          "mobileApp": "Mobile App",
          "notifyEntity": "Notify-Entität",
          "legacyNotifyService": "Veralteter Notify-Dienst",
          "html5Push": "Browser-Push (HTML5)",
          "eventOutput": "Ereignisausgabe"
        },
        "outputMode": "Ausgabemodus",
        "payloadPreset": "Nutzdaten-Voreinstellung",
        "payloadProfile": "Nutzdatenprofil",
        "capabilityCount": "{{count}} Fähigkeiten",
        "capabilityCount_one": "{{count}} Fähigkeit",
        "capabilitiesTitle": "Fähigkeiten des Transports",
        "addTarget": "Benachrichtigungsziel hinzufügen",
        "eventOutputSummary": "Löst ein datenschutzsicheres Ereignis von Home Assistant im Modus {{mode}} mit der Nutzdaten-Voreinstellung {{preset}} aus.",
        "capabilitiesHelp": "Einstellungen sind auf Funktionen beschränkt, die dieses Ziel darstellen kann. Nicht unterstützte Steuerungen für mobilen Ton, kritische Lautstärke und Aktionen werden nicht angewendet.",
        "eventOutputPrivacy": "Ereignisausgaben legen einen begrenzten, datenschutzsicheren Umschlag offen. Sie enthalten nie PINs, Aktions-Token, Zugangsdaten oder rohe Konfiguration des Benachrichtigungsdienstes.",
        "addEventOutput": "Ereignisausgabe hinzufügen"
      },
      "targets": {
        "status": {
          "ready": "Bereit",
          "disabled": "Deaktiviert",
          "needs_attention": "Braucht Aufmerksamkeit"
        },
        "rubiseApp": "RUBISE App",
        "assignedUser": "Zugewiesen an {{user}}",
        "companionApp": "Companion-App"
      },
      "enumLabels": {
        "sources": {
          "ha_entity": "Home-Assistant-Entität",
          "manual": "Manuell",
          "keypad": "Tastenfeld",
          "card_gesture": "Kartengeste",
          "esphome_panel": "ESPHome-Panel",
          "pin": "PIN",
          "service": "Dienst",
          "test": "Test",
          "rf_bridge": "RF Bridge",
          "mqtt": "MQTT",
          "smart_card": "Smart-Alarm-Karte",
          "esphome": "ESPHome",
          "manual_test": "Test im Konfigurationspanel"
        },
        "results": {
          "success": "Erfolgreich",
          "failure": "Fehlschlag",
          "failed": "Fehlgeschlagen",
          "error": "Fehler",
          "accepted": "Akzeptiert",
          "rejected": "Abgelehnt",
          "expired": "Abgelaufen",
          "cancelled": "Abgebrochen",
          "canceled": "Abgebrochen",
          "no_longer_applies": "Trifft nicht mehr zu",
          "ok": "OK"
        },
        "reasons": {
          "invalid_pin": "Ungültige PIN",
          "pin_required": "PIN erforderlich",
          "code_required": "Code erforderlich",
          "locked_out": "Gesperrt",
          "lockout": "Gesperrt",
          "permission_denied": "Berechtigung verweigert",
          "not_allowed": "Nicht erlaubt",
          "already_disarmed": "Bereits unscharf",
          "already_armed": "Bereits scharf",
          "backend_error": "Backend-Fehler",
          "ha_unavailable": "Home Assistant nicht verfügbar",
          "open_sensors": "Offene Sensoren",
          "location_fix_unconfirmed": "Standort konnte nicht bestätigt werden"
        },
        "incident_types": {
          "duress": "Nötigung",
          "emergency": "Notfall",
          "sos_incident": "SOS-Vorfall",
          "duress_incident": "Nötigungsvorfall",
          "alarm_notification": "Alarmbenachrichtigung",
          "sos": "SOS"
        }
      }
    },
    "mqtt": {
      "title": "MQTT-Bridge",
      "description": "Status, Ereignisse, Befehle und optionale Sensorereignisse von RUBISE Home Alarm über das MQTT von Home Assistant bereitstellen.",
      "general": {
        "enable": "MQTT-Bridge aktivieren",
        "status": "MQTT-Status",
        "baseTopic": "Basis-Topic",
        "baseTopicHelp": "Wird als Standardpräfix für Topics verwendet. Vorhandene eigene Topics werden nicht überschrieben.",
        "qos": "QoS",
        "qosHelp": "MQTT-Dienstgüte: 0, 1 oder 2."
      },
      "publishing": {
        "title": "Veröffentlichung",
        "availability": "Verfügbarkeit veröffentlichen",
        "availabilityTopic": "Verfügbarkeits-Topic",
        "state": "Zustand veröffentlichen",
        "stateTopic": "Zustands-Topic",
        "status": "Ausführlichen Status veröffentlichen",
        "statusTopic": "Status-Topic",
        "events": "Ereignisse veröffentlichen",
        "eventTopic": "Ereignis-Topic",
        "sensorActivity": "Sensoraktivität veröffentlichen",
        "sensorActivityHelp": "Veröffentlicht normalisierte Sensoraktivität nur, wenn aktiviert.",
        "retainState": "Zustand beibehalten (Retain)",
        "retainStateHelp": "Behält den letzten einfachen Alarmzustand für neue Abonnenten bei.",
        "retainStatus": "Status beibehalten (Retain)",
        "retainStatusHelp": "Behält den letzten ausführlichen Status als JSON für neue Abonnenten bei.",
        "retainEvents": "Ereignisse beibehalten (Retain)"
      },
      "commands": {
        "title": "Befehle",
        "enable": "Befehls-Topic aktivieren",
        "enableHelp": "Erlaubt MQTT-Payloads, Aktionen wie Scharfschalten, Unscharfschalten und Statusabfrage über die vorhandene PIN-Prüfung anzufordern.",
        "commandTopic": "Befehls-Topic",
        "requireCode": "PIN für Befehle verlangen",
        "requireCodeHelp": "Empfohlen. PINs werden nie protokolliert oder veröffentlicht.",
        "allowArmWithoutCode": "Scharfschalten ohne PIN erlauben",
        "allowArmWithoutCodeHelp": "Gilt nur, wenn die PIN-Pflicht deaktiviert ist.",
        "allowDisarmWithoutCode": "Unscharfschalten ohne PIN erlauben",
        "allowDisarmWithoutCodeHelp": "Dringend nicht empfohlen, außer Broker und Netzwerk sind vollständig vertrauenswürdig.",
        "publishResults": "Befehlsergebnisse veröffentlichen",
        "publishResultsHelp": "Veröffentlicht akzeptierte und abgelehnte Ergebnisse, ohne PIN-Werte preiszugeben.",
        "commandResultTopic": "Ergebnis-Topic für Befehle",
        "allowedSources": "Erlaubte Quellen",
        "allowedSourcesHelp": "Quellennamen, durch Kommas getrennt. Leer lassen, um jede Quelle zu erlauben."
      },
      "sensors": {
        "title": "MQTT-Sensoren",
        "enableGeneric": "Allgemeines Sensorereignis-Topic aktivieren",
        "enableGenericHelp": "Akzeptiert normalisierte JSON-Sensorereignisse im konfigurierten Topic.",
        "sensorEventTopic": "Sensorereignis-Topic",
        "allowUnknown": "Unbekannte Sensoren erlauben",
        "allowUnknownHelp": "Unbekannte MQTT-Sensoren können Aktivität nur protokollieren, wenn dies oder die automatische Übernahme aktiviert ist.",
        "autoPromote": "Unbekannte Sensoren automatisch übernehmen",
        "autoPromoteHelp": "Legt Einträge im Sensor-Manager für neue MQTT-Sensor-IDs an.",
        "ignoreRetained": "Retained-Sensorereignisse ignorieren",
        "ignoreRetainedHelp": "Empfohlen. Retained-MQTT-Sensornachrichten sollten normalerweise keinen Alarm auslösen.",
        "enableBindings": "MQTT-Sensorzuordnungen aktivieren",
        "enableBindingsHelp": "Abonniert die MQTT-Zustands-Topic-Zuordnungen des Sensor-Managers für verwaltete Sensoren."
      },
      "discovery": {
        "title": "Erkennung / Erweitert",
        "enable": "MQTT-Erkennung aktivieren",
        "enableHelp": "Veröffentlicht optionale MQTT-Erkennungskonfigurationen für externe Verbraucher oder sekundäre Home-Assistant-Instanzen.",
        "prefix": "Erkennungspräfix",
        "publishAlarmPanel": "Erkennung des Alarmpanels veröffentlichen",
        "publishBinarySensors": "Binäre Erkennung bekannter Sensoren veröffentlichen",
        "managedSensorSources": "Verwaltete Sensorquellen",
        "managedSensorSourcesHelp": "Die MQTT-Erkennung stellt von RUBISE Home Alarm verwaltete Sensoren bereit, darunter Sensoren von RF Bridge, MQTT, ESPHome, an HA-Entitäten gebundene und manuell hinzugefügte Sensoren.",
        "sourceMqtt": "MQTT-Sensoren",
        "sourceRfBridge": "RF-Bridge-Sensoren",
        "sourceEsphome": "ESPHome-Sensoren",
        "sourceHaEntity": "An HA-Entitäten gebundene Sensoren",
        "sourceManual": "Eigene / manuelle Sensoren",
        "warning": "Die MQTT-Erkennung ist für externe MQTT-Verbraucher oder sekundäre Home-Assistant-Instanzen gedacht. Sie kann doppelte Entitäten erzeugen, wenn sie in derselben Home-Assistant-Instanz aktiviert wird.",
        "publishSensorActivity": "Zustands-Topics je Sensor veröffentlichen",
        "publishSensorActivityHelp": "Nötig, damit binäre Sensoren der MQTT-Erkennung ON/OFF-Zustandsaktualisierungen erhalten.",
        "retainDiscovery": "Erkennungskonfigurationen beibehalten (Retain)",
        "retainDiscoveryHelp": "Empfohlen, damit externe Verbraucher ihre Erkennungskonfiguration über Neuverbindungen hinweg behalten.",
        "alarmPanelUnavailable": "Die Alarm-Erkennung ist nicht verfügbar, solange die Befehlsverarbeitung noch ein sicheres, PIN-bewusstes Verhalten verlangt. Sicher wird sie erst, wenn MQTT-Befehle aktiviert sind und sowohl Scharfschalten als auch Unscharfschalten ausdrücklich ohne PIN erlaubt sind.",
        "statusWarning": "Warnung zur Erkennung: {{warning}}",
        "warnings": {
          "alarm_discovery_skipped": "Die Erkennung des Alarmpanels wurde übersprungen ({{value}}).",
          "binary_sensor_state_topics_disabled": "Die Sensor-Erkennung ist an, aber die Zustands-Topics je Sensor sind aus, daher werden erkannte Sensoren nicht aktualisiert.",
          "skipped_rf_bridge_duplicates": "RF-Bridge-Sensoren übersprungen, um doppelte Entitäten zu vermeiden: {{value}}.",
          "stale_discovery_clear_failed": "Alte Erkennungskonfigurationen konnten nicht gelöscht werden.",
          "discovery_publish_failed": "Erkennungskonfigurationen, die nicht veröffentlicht werden konnten: {{value}}."
        }
      },
      "actions": {
        "testPublish": "Test-Veröffentlichung",
        "reload": "MQTT-Bridge neu laden",
        "publishDiscovery": "Erkennung jetzt veröffentlichen",
        "clearDiscovery": "Erkennungskonfigurationen löschen"
      },
      "warnings": {
        "security": "MQTT-Befehle können den Alarm steuern. Aktiviere Befehls-Topics nur an einem vertrauenswürdigen Broker und Netzwerk.",
        "commands": "Befehle zum Unscharfschalten sollten eine PIN verlangen. Veröffentliche niemals Befehlsnachrichten mit Retain.",
        "retainedEvents": "Retained-Ereignisse können Abonnenten verwirren. Lass dies aus, außer du brauchst es sicher."
      },
      "status": {
        "available": "verfügbar",
        "unavailable": "MQTT nicht verfügbar",
        "disabled": "deaktiviert",
        "subscriptions": "{{count}} aktive Abonnements",
        "subscriptions_one": "{{count}} aktives Abonnement",
        "lastError": "Letzter Fehler: {{error}}"
      },
      "errors": {
        "reloadFailed": "Neuladen der MQTT-Bridge fehlgeschlagen.",
        "testPublishFailed": "Test-Veröffentlichung über MQTT fehlgeschlagen.",
        "discoveryPublishFailed": "Veröffentlichung der MQTT-Erkennung fehlgeschlagen.",
        "discoveryClearFailed": "Löschen der MQTT-Erkennung fehlgeschlagen."
      },
      "tagReaders": {
        "help": "MQTT-Tag-Leser nehmen Scans von konfigurierten MQTT-Topics entgegen. Ein Leser identifiziert zuerst einen Benutzer; jede Alarmaktion läuft weiterhin über die normale RUBISE-Alarm-Pipeline.",
        "safety": "Unbekannte Leser und unbekannte Zugangsdaten werden ignoriert. Retained-MQTT-Scan-Nachrichten werden abgelehnt und zählen nicht als fehlgeschlagene PIN-Versuche.",
        "saved": "MQTT-Tag-Leser gespeichert.",
        "deleted": "MQTT-Tag-Leser gelöscht.",
        "saveFailed": "MQTT-Tag-Leser konnte nicht gespeichert werden.",
        "deleteFailed": "MQTT-Tag-Leser konnte nicht gelöscht werden.",
        "noTopic": "Kein Topic konfiguriert",
        "lastScan": "Letzter Scan: {{time}}",
        "name": "Name des Lesers",
        "topic": "MQTT-Topic",
        "payloadFormat": "Payload-Format",
        "payloadFormats": {
          "plain": "Klartext",
          "json": "JSON"
        },
        "jsonPath": "JSON-Pfad",
        "format": "Format der Zugangsdaten",
        "formats": {
          "mqttUid": "MQTT-UID",
          "nfcUid": "NFC-UID",
          "rfidUid": "RFID-UID",
          "externalUid": "Externe UID"
        },
        "normalization": {
          "label": "UID-Normalisierung",
          "raw": "Unverändert",
          "upperHex": "Hex in Großbuchstaben",
          "lower": "Text in Kleinbuchstaben",
          "stripSeparators": "Trennzeichen entfernen",
          "help": "Normalisiert gescannte Werte der Zugangsdaten, bevor sie mit bekannten Aliassen abgeglichen werden."
        },
        "operationMode": "Lesermodus",
        "modes": {
          "authenticatePending": "Ausstehende Aktion authentifizieren",
          "identityOnly": "Nur identifizieren",
          "directAction": "Direkte Aktion"
        },
        "authenticationPolicy": "Authentifizierungsrichtlinie",
        "authPolicies": {
          "tagOnly": "Nur Tag",
          "tagThenPin": "Tag, dann PIN"
        },
        "directAction": "Direkte Aktion",
        "directActions": {
          "none": "Keine direkte Aktion",
          "armHome": "Scharf (Zuhause)",
          "armAway": "Scharf (Abwesend)",
          "armNight": "Scharf (Nacht)",
          "disarm": "Unscharf"
        },
        "cooldown": "Sperrzeit zwischen Scans (Sekunden)",
        "empty": "Noch keine MQTT-Tag-Leser konfiguriert.",
        "add": "MQTT-Tag-Leser hinzufügen",
        "subscriptionCount": "{{count}} Abonnements von Tag-Lesern",
        "subscriptionCount_one": "{{count}} Abonnement eines Tag-Lesers",
        "defaultName": "MQTT-Tag-Leser",
        "readerIdentity": "Identität des Lesers",
        "scanFormat": "Format des eingehenden Scans",
        "authenticationBehavior": "Authentifizierungsverhalten",
        "safetyTiming": "Sicherheit und Timing",
        "nameHelp": "Anzeigename in RUBISE Home Alarm.",
        "topicHelp": "Genaues Topic, in dem dieser Leser Tag-Scans veröffentlicht.",
        "payloadFormatHelp": "Wähle, ob der Leser die Zugangsdaten als Klartext oder in einer JSON-Payload sendet. Bei Klartext gilt die gesamte Payload als Wert der Zugangsdaten.",
        "jsonPathHelp": "Das JSON-Feld mit dem gescannten Tag oder der UID.",
        "formatHelp": "Wie RUBISE den Wert der Zugangsdaten von diesem Leser interpretieren soll.",
        "pendingActionHelp": "Ein erfolgreicher Scan autorisiert für 30 Sekunden eine erlaubte Aktion der Smart-Alarm-Karte. Verwaltete Panels können auch zuerst eine Aktion anzeigen und danach den Scan anfordern.",
        "identityOnlyHelp": "Scans identifizieren bekannte Zugangsdaten, ändern aber den Alarmzustand nicht.",
        "directActionHelp": "Scans können die gewählte Aktion über die normale Alarm-Pipeline anfordern.",
        "authenticationPolicyHelp": "Wähle, ob ein Tag allein genügt oder dieser Leser zusätzlich eine PIN verlangt.",
        "modeReview": "Dieser Leser wurde hier früher auf „{{chosen}}“ gestellt, arbeitet aber weiterhin als „{{current}}“. Was möchten Sie verwenden?",
        "useMode": "Verwenden: {{mode}}",
        "trustLimit": "Das Vertrauen in den Leser ist für diesen Modus zu niedrig. Scans werden abgelehnt oder identifizieren nur die Person.",
        "directActionSelectHelp": "Aktion, die angefordert wird, wenn dieser Leser im Modus „Direkte Aktion“ ist.",
        "cooldownHelp": "Wiederholte Scans derselben Zugangsdaten von diesem Leser werden für diese Zeit ignoriert.",
        "trust": {
          "trusted": "Vertrauenswürdig",
          "untrusted": "Nicht vertrauenswürdig",
          "enrollmentOnly": "Nur Registrierung"
        },
        "deleteReader": "Leser löschen"
      },
      "diagnostics": {
        "title": "MQTT-Diagnose",
        "description": "Prüfe Zustand der Bridge, Abonnements, empfangene Payload-Bytes, Zuordnungsentscheidungen und die Sensor-Pipeline, ohne den Alarmzustand zu ändern.",
        "bridgeHealth": "Zustand der Bridge",
        "bridge": "MQTT-Bridge",
        "bridgeEnabled": "Bridge aktiviert",
        "haMqtt": "MQTT von Home Assistant",
        "subscriptions": "Alle Abonnements",
        "bindingSubscriptions": "Topics der Sensorzuordnungen",
        "tagSubscriptions": "Topics der Tag-Leser",
        "commandSubscription": "Befehlsabonnement",
        "lastMessage": "Letzte MQTT-Nachricht",
        "activeBindings": "MQTT-Sensorzuordnungen",
        "topic": "Topic",
        "expectedActive": "Erwartet aktiv/offen",
        "expectedInactive": "Erwartet inaktiv/geschlossen",
        "lastResult": "Letztes Ergebnis",
        "inspect": "Prüfen",
        "listenNext": "In der Nähe zuhören",
        "testPayload": "Test-Payload",
        "openSensor": "Sensoren öffnen",
        "noBindings": "Keine MQTT-Zustandszuordnungen konfiguriert.",
        "liveInspector": "Live-Nachrichtenprüfung",
        "listening": "Hört zu",
        "notListening": "Hört nicht zu",
        "scope": "Umfang des Zuhörens",
        "scopeConfigured": "Verkehr der konfigurierten Zuordnungen",
        "scopeBinding": "Gewählte Zuordnung und Topics in der Nähe",
        "scopeAllRubise": "Gesamter Verkehr im RUBISE-Basis-Topic",
        "binding": "Sensorzuordnung",
        "duration": "Dauer",
        "startListening": "Zuhören starten",
        "stopListening": "Zuhören beenden",
        "clear": "Diagnose leeren",
        "listeningUntil": "Der temporäre Listener stoppt um {{time}}.",
        "noEvents": "In diesem Diagnosepuffer wurden keine MQTT-Nachrichten beobachtet.",
        "dryRun": "Testlauf",
        "simulateRetained": "Als Retained-Nachricht auswerten",
        "evaluate": "Auswerten",
        "wouldAccept": "Diese Payload würde akzeptiert.",
        "wouldReject": "Diese Payload würde abgelehnt.",
        "noPublishNoAlarm": "Dieser Test veröffentlicht nichts per MQTT, aktualisiert den Sensor nicht und wirkt sich nicht auf den Alarm aus.",
        "rawPayload": "Rohe Payload",
        "escapedPayload": "Maskierte Payload",
        "hexPreview": "Hex-Bytes",
        "payloadLength": "Länge der Payload",
        "normalizedPayload": "Normalisierte Payload",
        "expectedValues": "Erwartete Werte",
        "mappingResult": "Zuordnungsergebnis",
        "generatedCommands": "Test-Befehle zum Kopieren",
        "windowsCmd": "Windows-Eingabeaufforderung",
        "linuxMac": "Linux / macOS",
        "windowsQuoteWarning": "Die Windows-Eingabeaufforderung entfernt einfache Anführungszeichen nicht. Verwende -m OPEN, nicht -m 'OPEN', sonst werden die Apostrophe Teil der MQTT-Payload.",
        "retained": "Retained",
        "notRetained": "nicht Retained",
        "bindingMatched": "Passende Zuordnung: {{id}}",
        "noBindingMatched": "Keine passende Zuordnung für dieses Topic",
        "closestTopic": "Nächstliegendes konfiguriertes Topic: {{topic}}",
        "sensitivePayloadHidden": "Sensible Payload ausgeblendet",
        "loadFailed": "MQTT-Diagnose konnte nicht geladen werden.",
        "listenFailed": "Der MQTT-Diagnose-Listener konnte nicht gestartet werden.",
        "stopFailed": "Der MQTT-Diagnose-Listener konnte nicht gestoppt werden.",
        "evaluateFailed": "Diese MQTT-Payload konnte nicht ausgewertet werden.",
        "clearFailed": "MQTT-Diagnose konnte nicht geleert werden.",
        "health": {
          "healthy": "In Ordnung",
          "never_received": "Warten auf erste Nachricht",
          "repeated_unmapped_payloads": "Payloads nicht zugeordnet",
          "subscription_missing": "Nicht abonniert",
          "binding_conflict": "Topic-Konflikt",
          "sensor_disabled": "Sensor deaktiviert",
          "binding_disabled": "Zuordnung deaktiviert"
        },
        "results": {
          "observed": "Beobachtet",
          "accepted": "Akzeptiert",
          "rejected": "Abgelehnt",
          "passed": "Bestanden",
          "failed": "Fehlgeschlagen",
          "changed": "Geändert",
          "unchanged": "Unverändert",
          "submitted": "Übergeben",
          "presentation_only": "Nur Anzeige",
          "not_reached": "Nicht erreicht",
          "not_run_dry_test": "Im Testlauf nicht ausgeführt",
          "absent": "Fehlt",
          "ignored": "Ignoriert"
        },
        "reasons": {
          "invalid_payload": "Die Payload konnte nicht dekodiert oder geparst werden.",
          "payload_not_mapped": "Der normalisierte Wert passt zu keinem der konfigurierten Werte dieser Zuordnung.",
          "sensor_id_mismatch": "Die Sensor-ID im gemeinsamen Topic gehört zu einer anderen Zuordnung.",
          "retained_message_ignored": "Die Sicherheitsrichtlinie für Retained-Nachrichten hat diese Nachricht abgelehnt.",
          "topic_not_matched": "Das Topic stimmt nicht genau mit einer konfigurierten Zuordnung überein.",
          "internal_error": "Die Sensorverarbeitungs-Pipeline ist sicher fehlgeschlagen.",
          "duplicate_state": "Der Sensor hat den bereits gemeldeten Zustand wiederholt.",
          "auto_clear": "Der Sensor ist nach seiner Rückstellverzögerung in Ruhe zurückgekehrt.",
          "retrigger_suppressed": "Eine Wiederholung desselben Ereignisses innerhalb des Wiederholungsfensters.",
          "retained_state_only": "Eine Retained-Nachricht hat den aktuellen Zustand gesetzt, ohne auszulösen.",
          "state_field_absent": "Die Nachricht hat kein Zustandsfeld (zum Beispiel eine reine Batterie-Aktualisierung), daher bleibt der Sensorzustand unverändert."
        },
        "stages": {
          "message_received": "Nachricht empfangen",
          "binding_match": "Topic passt zu einer Zuordnung",
          "binding_enabled": "Zuordnung aktiviert",
          "payload_decode": "UTF-8-Dekodierung",
          "retained_policy": "Richtlinie für Retained-Nachrichten",
          "payload_parse": "Payload-Parsing",
          "sensor_id_match": "Sensor-ID im gemeinsamen Topic",
          "normalization": "Normalisierung",
          "payload_mapping": "Payload-Zuordnung",
          "activity_coalescing": "Zusammenfassung im Aktivitätsverlauf",
          "sensor_pipeline": "Kanonische Sensor-Pipeline",
          "state_field": "Zustandsfeld",
          "payload_size": "Payload-Größe"
        },
        "pipelineResult": "Sensor-Pipeline",
        "submittedToPipeline": "An die normale Alarm-Sensor-Pipeline übergeben",
        "notSubmittedToPipeline": "Nicht übergeben",
        "overviewHelp": "Prüfe Abonnements der Sensorzuordnungen, aktuelle Auswertungsergebnisse und sichere Payload-Diagnosen.",
        "openDiagnostics": "Diagnose öffnen",
        "identicalRepeated": "{{count}} identische abgelehnte Nachrichten beobachtet; als ein begrenzter Diagnosedatensatz angezeigt.",
        "identicalRepeated_one": "{{count}} identische abgelehnte Nachricht beobachtet; als ein begrenzter Diagnosedatensatz angezeigt.",
        "qos": "QoS",
        "scopeTopic": "Ein Topic",
        "durationMinutes": "{{count}} Min.",
        "durationMinutes_one": "{{count}} Min."
      }
    },
    "mqttManager": {
      "title": "MQTT-Manager",
      "subtitle": "Konfiguriere die optionale MQTT-Bridge für Zustandsveröffentlichung, sichere Befehle, Sensorereignis-Eingang, Zuordnungen je Sensor und Erkennung.",
      "sections": {
        "overview": "Übersicht",
        "publishing": "Veröffentlichung",
        "commands": "Befehle",
        "sensors": "Sensoren",
        "discovery": "Erkennung",
        "advanced": "Erweitert",
        "tagReaders": "Tag-Leser",
        "help": "Hilfe",
        "diagnostics": "Diagnose"
      },
      "fields": {
        "securityEvents": "Sicherheitsereignisse veröffentlichen",
        "integrationEvents": "Integrationsereignisse veröffentlichen",
        "schema": "MQTT-Schema",
        "topicSummary": "Topic-Übersicht",
        "commandExample": "Befehlsbeispiel",
        "sensorEventExample": "Sensorereignis-Beispiel"
      },
      "warnings": {
        "mqttUnavailable": "Um MQTT verfügbar zu machen, konfiguriere die MQTT-Integration von Home Assistant mit einem Broker und verwende dann hier „MQTT-Bridge neu laden“.",
        "commandTopicEnabled": "MQTT-Befehle können den Alarm steuern. Verwende dies nur mit einem vertrauenswürdigen Broker und Netzwerk.",
        "commandsWithoutPin": "Befehle ohne PIN sind weniger sicher. Verlange eine PIN, außer die Quelle ist vollständig vertrauenswürdig.",
        "disarmWithoutPin": "Unscharfschalten ohne PIN ist unsicher, außer Broker und Netzwerk sind streng vertrauenswürdig.",
        "genericSensorEvents": "Allgemeine MQTT-Sensorereignisse gelangen in die normale Alarm-Sensor-Pipeline.",
        "unknownSensors": "Unbekannte MQTT-Sensoren sind erlaubt. Prüfe Quellennamen und IDs sorgfältig.",
        "autoPromoteSensors": "Die automatische Übernahme kann aus neuen MQTT-IDs verwaltete Sensoren erzeugen.",
        "retainEvents": "Retained-Ereignisnachrichten können Abonnenten verwirren und sollten normalerweise deaktiviert bleiben.",
        "discoveryEnabled": "Die MQTT-Erkennung ist eine erweiterte Funktion und kann in dieser Home-Assistant-Instanz doppelte Entitäten erzeugen."
      },
      "actions": {
        "openMqttManager": "MQTT-Manager öffnen",
        "openSensors": "Sensorzuordnungen unter Sensoren konfigurieren"
      },
      "status": {
        "bridge": "MQTT-Bridge",
        "baseTopic": "Basis-Topic",
        "stateTopic": "Zustands-Topic",
        "commandTopic": "Befehls-Topic",
        "genericSensorTopic": "Allgemeines Sensor-Topic",
        "sensorBindings": "Sensorzuordnungen",
        "discovery": "Erkennung",
        "reloaded": "Neuladen der MQTT-Bridge angefordert.",
        "testPublished": "Test-Veröffentlichung über MQTT angefordert.",
        "discoveryPublished": "Veröffentlichung der MQTT-Erkennung angefordert.",
        "discoveryCleared": "Löschen der MQTT-Erkennung angefordert."
      },
      "help": {
        "commands": {
          "summary": "PIN-Werte werden von RUBISE Home Alarm nie zurückveröffentlicht. Befehls-Payloads werden von der vorhandenen Alarmlogik geprüft.",
          "title": "Befehle und Befehlsergebnisse",
          "description": "Abonniere zuerst das Ergebnis-Topic und veröffentliche dann eine Anfrage. Unterstützte Befehle sind PING, STATUS, ARM_HOME, ARM_AWAY, ARM_NIGHT, ARM_VACATION, ARM_CUSTOM_BYPASS und DISARM.",
          "choose": "Befehlsbeispiel",
          "code": "Die PIN des RUBISE-Benutzers, als Zeichenkette in Anführungszeichen, damit führende Nullen erhalten bleiben. PING und STATUS brauchen sie nicht.",
          "requestId": "Vom Client erzeugter Korrelationswert, der ins Befehlsergebnis kopiert wird.",
          "source": "Beständiger Client-Name für den Prüfkontext und den optionalen Filter „Erlaubte Quellen“.",
          "resultsTitle": "Umgang mit Ergebnissen",
          "results": "accepted gibt an, ob RUBISE die Anfrage angewendet hat. Ein abgelehntes Ergebnis enthält einen sicheren Grund und den aktuellen Sperrstatus.",
          "enabled": "Das Befehlsabonnement ist derzeit aktiviert.",
          "disabled": "Das Befehlsabonnement ist derzeit deaktiviert. Aktiviere es unter Befehle, bevor du testest.",
          "denials": "Häufige Ablehnungsgründe sind invalid_payload, unknown_command, missing_code, invalid_code, lockout_active, mode_disabled, not_allowed, source_not_allowed und retained_message_ignored."
        },
        "sensors": "Das allgemeine sensor_event akzeptiert normalisiertes JSON. MQTT-Zuordnungen je Sensor werden an jedem verwalteten Sensor im Tab „Sensoren“ konfiguriert.",
        "advanced": "Diese Werte werden für MQTT-Clients und Diagnosen angezeigt. Datenwerte, Modus-Schlüssel, Ereignisnamen und Topic-Namen bleiben technisch.",
        "securityEvents": "Veröffentliche Lebenszyklus-Ereignisse von Alarm und Sicherheit wie Sperre, SOS und Befehlsablehnung, sofern verfügbar.",
        "integrationEvents": "Veröffentliche ausgewählte Ereignisse von Bridge und Integration, etwa Aktivität von RF Bridge oder ESPHome, sofern aktiviert.",
        "intro": "Erfahre, wie du MQTT-Clients mit dem von Home Assistant verwendeten Broker verbindest, die RUBISE-Topics verstehst und sichere Befehle, Sensorereignisse, Zuordnungen und Tag-Scans aufbaust.",
        "platform": "Beispielformat",
        "platforms": {
          "powershell": "Windows PowerShell / Mosquitto",
          "posix": "Linux-/macOS-Shell",
          "raw": "Rohe Payload oder Topic"
        },
        "bridgeAvailable": "MQTT verfügbar · {{count}} aktive Abonnements",
        "bridgeAvailable_one": "MQTT verfügbar · {{count}} aktives Abonnement",
        "bridgeUnavailable": "MQTT ist nicht verfügbar oder getrennt",
        "copy": "Kopieren",
        "copied": "Kopiert",
        "copyLabel": "{{label}} kopieren",
        "copySuccess": "MQTT-Beispiel kopiert.",
        "copyFailed": "Der Browser konnte dieses MQTT-Beispiel nicht kopieren.",
        "broker": {
          "title": "Einrichtung von Broker und Verbindung",
          "description": "Ein MQTT-Broker ist der Nachrichtenserver, den Home Assistant, RUBISE und MQTT-Clients gemeinsam nutzen. RUBISE verwendet die MQTT-Integration von Home Assistant; es verbindet sich nicht direkt mit dem Broker und speichert keine Zugangsdaten des Brokers.",
          "whereTitle": "Wo der Broker läuft",
          "whereBody": "Verwende das Add-on Mosquitto broker unter Home Assistant OS, einen anderen vertrauenswürdigen Rechner im lokalen Netzwerk oder einen anderen Broker, der bereits für Home Assistant konfiguriert ist.",
          "addressTitle": "Welche Adresse zu verwenden ist",
          "addressBody": "127.0.0.1 bezeichnet den Rechner, auf dem mosquitto_pub läuft. Verwende von einem anderen Computer aus den LAN-Hostnamen oder die IP-Adresse des Broker-Rechners.",
          "integrationTitle": "Verbindung zu Home Assistant",
          "integrationBody": "Konfiguriere Einstellungen → Geräte & Dienste → MQTT mit Host, Port, Authentifizierung und TLS-Einstellungen des Brokers. Der MQTT-Manager ist verfügbar, sobald Home Assistant verbunden ist.",
          "securityTitle": "Ports und Sicherheit",
          "securityBody": "Port 1883 steht üblicherweise für unverschlüsseltes MQTT und 8883 für MQTT über TLS, verwende aber die Werte, die an deinem Broker konfiguriert sind. Halte Befehls-Topics in einem vertrauenswürdigen Netzwerk.",
          "stepInstall": "Installiere den MQTT-Broker oder finde heraus, welcher es ist, und lege Zugangsdaten gemäß der Dokumentation des Brokers an.",
          "stepIntegration": "Verbinde die MQTT-Integration von Home Assistant mit diesem Broker und prüfe, dass sie verfügbar ist.",
          "stepEnable": "Aktiviere die MQTT-Bridge von RUBISE und aktiviere dann nur die eingehenden Funktionen, die du verwenden willst.",
          "stepSubscribe": "Abonniere ein Status- oder Ergebnis-Topic, bevor du eine Testanfrage veröffentlichst.",
          "authNote": "Authentifizierte Clients brauchen möglicherweise -u <USERNAME> und die sichere Passwortoption ihres Clients. Füge TLS-Optionen wie --cafile nur hinzu, wenn der Broker sie verlangt. RUBISE speichert diese Client-Argumente nie."
        },
        "topics": {
          "title": "Topics und Nachrichtenrichtung",
          "description": "Ein Topic ist der benannte Kanal, den Veröffentlicher und Abonnenten verwenden. Diese Werte folgen der aktuellen RUBISE-Konfiguration.",
          "purpose": "Zweck",
          "topic": "Aktuelles Topic",
          "direction": "Richtung",
          "behavior": "Verhalten",
          "availability": "Verfügbarkeit",
          "availabilityDescription": "Retained-Zustand der Bridge: online/offline.",
          "state": "Einfacher Zustand",
          "stateDescription": "Retained, maschinenlesbarer Alarmzustand.",
          "status": "Ausführlicher Status",
          "statusDescription": "Retained-JSON-Status für Dashboards und Panels.",
          "events": "Ereignisstrom",
          "eventsDescription": "Nicht-Retained-Ereignisse zu Alarm, Sicherheit, Integration und optional Sensoren.",
          "commands": "Befehle",
          "commandsDescription": "Nicht-Retained-Anfragen, die RUBISE empfängt und prüft.",
          "commandResults": "Befehlsergebnisse",
          "commandResultsDescription": "Nicht-Retained-Ergebnis (akzeptiert oder abgelehnt), über request_id zugeordnet.",
          "sensorEvents": "Allgemeine Sensorereignisse",
          "sensorEventsDescription": "Nicht-Retained-normalisiertes Sensor-JSON, das RUBISE empfängt.",
          "retainWarning": "Verwende Retain für Verfügbarkeit, Zustand und Status, wenn ein aktueller Schnappschuss nützlich ist. Verwende Retain nie für Befehle, allgemeine Sensorereignisse oder Tag-Scans."
        },
        "direction": {
          "inbound": "Client → RUBISE",
          "outbound": "RUBISE → Broker"
        },
        "genericSensors": {
          "title": "Allgemeine Sensorereignisse",
          "description": "Verwende sensor_event, wenn der Veröffentlicher ein vollständiges normalisiertes Sensorobjekt mit ID, Typ, Ereignis und Zustand senden kann.",
          "enabled": "Der Eingang für allgemeine Sensorereignisse ist derzeit aktiviert.",
          "disabled": "Der Eingang für allgemeine Sensorereignisse ist derzeit deaktiviert. Aktiviere ihn unter Sensoren, bevor du testest.",
          "distinction": "Allgemeine Sensorereignisse beschreiben bereits ein normalisiertes RUBISE-Ereignis. Zuordnungen je Sensor übersetzen dagegen die vorhandene einfache Zustands-Payload eines Geräts in diese normalisierte Form."
        },
        "bindings": {
          "title": "MQTT-Zuordnungen je Sensor",
          "description": "MQTT-Zustandszuordnungen werden an verwalteten Sensoren im Tab „Sensoren“ konfiguriert. Sie abonnieren ein vorhandenes Geräte-Topic und übersetzen dessen Text- oder JSON-Zustand in ein RUBISE-Sensorereignis.",
          "openSensors": "Sensoren öffnen",
          "stepNew": "Für einen neuen MQTT-Sensor öffne Sensoren → MQTT-Sensoren → MQTT-Sensor hinzufügen.",
          "stepExisting": "Bearbeite bei einem vorhandenen verwalteten Sensor diesen und füge eine MQTT-Zustands-Topic-Zuordnung hinzu.",
          "stepConfigure": "Lege genaues Topic, Payload-Format, QoS, akzeptierte Werte, JSON-Pfade und Richtlinie für Retained-Nachrichten fest.",
          "stepReload": "Speichere den Sensor und lade die MQTT-Bridge neu, wenn ein geändertes Abonnement noch nicht aktiv ist.",
          "choose": "Konfigurierte Zuordnung",
          "topic": "Genaues Topic",
          "format": "Format und QoS",
          "acceptedActive": "Werte für offen / aktiv",
          "acceptedInactive": "Werte für geschlossen / inaktiv",
          "paths": "JSON-Pfade: Zustand={{state}}, Sensor-ID={{id}}, erforderliche ID={{match}}. Das sind einfache Punkt-Pfade, kein vollständiges JSONPath.",
          "mapping": "Listen für Text-Payloads sind exakt und unterscheiden Groß- und Kleinschreibung. Kontaktsensoren ordnen Werte für offen/geschlossen den Kontaktzuständen zu; Bewegungs- und andere Sensoren ordnen die konfigurierten Werte für aktiv/inaktiv anhand des Typs des verwalteten Sensors zu.",
          "observability": "Abgelehnte Zuordnungs-Payloads lösen nie den Alarm aus. Sichere Gründe werden protokolliert und MQTT_SENSOR_EVENT_REJECTED wird im Ereignisstrom ausgegeben, wenn die Ereignisveröffentlichung verfügbar ist; PINs und geheime Zugangsdaten sind nicht enthalten.",
          "noBindings": "Keine MQTT-Zustandszuordnungen konfiguriert. Lege mit „Sensoren öffnen“ eine an und komm dann für passende Beispiele hierher zurück.",
          "bridgeDisabled": "Die MQTT-Bridge ist deaktiviert.",
          "globalDisabled": "Globale MQTT-Sensorzuordnungen sind deaktiviert.",
          "sensorDisabled": "Der verwaltete Sensor ist deaktiviert.",
          "bindingDisabled": "Diese Zuordnung ist deaktiviert.",
          "topicMissing": "Diese Zuordnung hat kein Topic.",
          "wildcardTopic": "Platzhalter-Topics sind für Sensorzuordnungen nicht erlaubt.",
          "reservedTopic": "Dieses Topic steht im Konflikt mit einem reservierten RUBISE-Topic.",
          "ready": "Diese Zuordnung kann abonniert werden.",
          "qos": "QoS"
        },
        "readers": {
          "title": "MQTT-Tag-Leser",
          "description": "Ein Tag-Leser abonniert genau ein Topic und übergibt Zugangsdaten an das einheitliche Identitätssystem. Er ist nicht dasselbe wie das Alarm-Befehls-Topic.",
          "choose": "Konfigurierter Leser",
          "topic": "Genaues Scan-Topic",
          "payload": "Payload-Format und JSON-Pfad",
          "mode": "Lesermodus",
          "policy": "Authentifizierung und Normalisierung",
          "noReaders": "Keine MQTT-Tag-Leser konfiguriert. Füge unter Tag-Leser einen hinzu, um ein passendes Beispiel zu erzeugen.",
          "safety": "Unbekannte Zugangsdaten bewirken standardmäßig nichts. Retained-Scans werden abgelehnt, wiederholte Ereignis-IDs und Sperrzeiten verhindern Duplikate, und jede Alarmaktion läuft weiterhin über die normale Autorisierungs-Pipeline."
        },
        "examples": {
          "subscribeStatus": "Ausführlichen Status abonnieren",
          "subscribeResults": "Befehlsergebnisse abonnieren",
          "publishCommand": "Gewählten Befehl veröffentlichen",
          "publishSensorEvent": "Allgemeines Sensorereignis veröffentlichen",
          "publishBindingActive": "Zuordnungszustand „offen“ oder „aktiv“ veröffentlichen",
          "publishBindingInactive": "Zuordnungszustand „geschlossen“ oder „inaktiv“ veröffentlichen",
          "publishTagScan": "Tag-Leser-Scan veröffentlichen"
        },
        "rejections": {
          "reason": "Grund",
          "meaning": "Bedeutung",
          "action": "Was zu prüfen ist",
          "effect": "Auswirkung auf den Alarm",
          "invalidPayload": "Das Parsen von JSON oder Payload ist fehlgeschlagen.",
          "notMapped": "Der beobachtete Zustand passte zu keiner der konfigurierten Payload-Listen.",
          "idMismatch": "Eine JSON-Nachricht im gemeinsamen Topic gehört zu einer anderen Sensor-ID.",
          "retained": "Der Broker hat die Nachricht als Retained markiert und die Sicherheitsrichtlinie hat sie abgelehnt.",
          "internal": "Die normalisierte Sensor-Pipeline war nicht verfügbar oder die Verarbeitung ist fehlgeschlagen.",
          "noSubscription": "Kein Abonnement",
          "noSubscriptionMeaning": "RUBISE hat die Nachricht nie empfangen, weil Bridge, globale Zuordnung, Sensor, Zuordnung oder Topic inaktiv ist.",
          "checkJson": "Prüfe JSON und die konfigurierten Punkt-Pfade.",
          "checkLists": "Gleiche Schreibweise und Groß-/Kleinschreibung exakt mit den akzeptierten Werten ab.",
          "checkId": "Prüfe json_sensor_id_path und match_sensor_id.",
          "publishWithoutRetain": "Veröffentliche ohne Retain-Flag.",
          "checkLogs": "Sieh dir die sicheren Protokolle von Home Assistant und die Verfügbarkeit der Bridge an.",
          "reload": "Aktiviere alle Schalter, verwende ein genaues, nicht reserviertes Topic und lade die Bridge neu.",
          "noTrigger": "Abgelehnt; keine Alarmauslösung.",
          "intentionalIgnore": "Für diese Zuordnung ignoriert.",
          "notReceived": "Kein Ereignis erreicht die Sensor-Pipeline."
        },
        "troubleshooting": {
          "title": "Fehlerbehebung und Sicherheit",
          "unavailable": "MQTT nicht verfügbar bedeutet, dass Home Assistant nicht mit einem Broker verbunden ist oder die MQTT-Integration nicht geladen ist.",
          "noResult": "Wenn Befehle kein Ergebnis liefern, abonniere zuerst, prüfe die genauen aktuellen Topics, aktiviere Befehlsergebnisse und bestätige, dass die Quelle erlaubt ist.",
          "invalidPayload": "Verwende im Produktivbetrieb echtes JSON. PowerShell-Nutzer sollten ConvertTo-Json bevorzugen, um das Entfernen von Anführungszeichen zu vermeiden.",
          "retained": "Entferne Retained-Befehls-, Sensor- oder Scan-Nachrichten vom Broker, bevor du Clients wieder verbindest.",
          "reload": "Lade die MQTT-Bridge neu, nachdem du Topics, Zuordnungen, Leser oder Erkennungseinstellungen geändert hast, wenn sich Abonnements nicht aktualisieren.",
          "privacy": "RUBISE nimmt keine PIN-Werte, rohen Zugangsdaten oder Broker-Passwörter in veröffentlichte Ergebnisse oder normale Diagnosen auf."
        }
      },
      "errors": {
        "actionFailed": "MQTT-Aktion fehlgeschlagen."
      },
      "modern": {
        "attention": "Braucht Aufmerksamkeit",
        "bridgeHealth": "Zustand der Bridge",
        "editReader": "Leser bearbeiten",
        "section": "Bereich MQTT-Manager",
        "subscriptions": "Abonnements",
        "inbound": "Eingehende Funktionen",
        "security": "Sicherheitslage",
        "outbound": "Ausgehende Veröffentlichung",
        "summary": "MQTT-Betriebsübersicht",
        "collapseReader": "Einstellungen des Lesers einklappen",
        "outboundHelp": "Von RUBISE veröffentlichte Zustands- und Ereigniskanäle.",
        "noAttention": "Keine MQTT-Konfigurationswarnungen brauchen Aufmerksamkeit.",
        "attentionHelp": "Einstellungen oder Laufzeitbedingungen, die einen Blick wert sind.",
        "securityHelp": "Besonders wirksame Schutzmaßnahmen und optionales Verhalten der Erkennung.",
        "schemaHelp": "Aktuelles MQTT-Schema von RUBISE und konfigurierte Topic-Registry.",
        "bridgeHealthHelp": "Verfügbarkeit von MQTT in Home Assistant und die aktuelle Verbindungsübersicht von RUBISE.",
        "advancedDescription": "Prüfe das aktive Schema, die Topic-Registry und sichere Payload-Beispiele.",
        "tagReadersDescription": "Verwalte vertrauenswürdige MQTT-Zugangsdaten-Leser, ohne Werte von Zugangsdaten offenzulegen.",
        "sensorsDescription": "Empfange normalisierte Sensorereignisse und verwalte MQTT-Zustandszuordnungen je Sensor.",
        "inboundHelp": "Befehle, Sensorereignisse, Zuordnungen und Zugangsdaten-Leser, die RUBISE akzeptiert.",
        "discoveryDescription": "Veröffentliche optionale MQTT-Erkennungs-Entitäten für Home Assistant und wähle infrage kommende verwaltete Sensorquellen.",
        "publishingDescription": "Wähle, welche Zustands- und Ereignisströme von RUBISE veröffentlicht werden und wie Retained-Zustände behandelt werden.",
        "overviewDescription": "Prüfe auf einen Blick Zustand der Bridge, ausgehende Veröffentlichung, eingehende Steuerung und Sicherheitseinstellungen.",
        "commandsDescription": "Steuere den Alarm über ein vertrauenswürdiges MQTT-Befehls-Topic mit der vorhandenen Autorisierungs-Pipeline."
      },
      "sensorsTab": {
        "add": "MQTT-Sensor hinzufügen",
        "turnOn": "Einschalten",
        "listTitle": "MQTT-Sensoren",
        "online": "Online",
        "offline": "Offline",
        "silent": "Stumm",
        "tamper": "Sabotage",
        "healthSensors": "MQTT-Sensoren",
        "listen": "Zuhören",
        "lowBatteryCount": "Batterie schwach",
        "healthTitle": "Sensorzustand",
        "state": "Zustand: {{value}}",
        "edit": "Unter Sensoren bearbeiten",
        "battery": "Batterie {{value}} %",
        "batteryLow": "Batterie schwach {{value}} %",
        "open": "MQTT-Sensoren öffnen",
        "lastMessage": "Letzte Nachricht: {{value}}",
        "importZigbee2mqtt": "Aus Zigbee2MQTT importieren",
        "genericTitle": "Erweitert: gemeinsames Sensorereignis-Topic",
        "empty": "Noch keine MQTT-Sensoren. Verwende „MQTT-Sensor hinzufügen“.",
        "healthHelp": "Online-Zustand, Batterie und Stille von MQTT-Sensoren.",
        "inputOff": "Die MQTT-Sensoreingabe ist aus, daher werden MQTT-Sensoren ignoriert.",
        "summary": "Sensoren: {{sensors}} · Online: {{online}} · Offline: {{offline}} · Brauchen Aufmerksamkeit: {{attention}}",
        "description": "Sensoren, die über MQTT melden, mit ihrem Zustand. Füge Sensoren hier oder unter Sensoren hinzu."
      },
      "commandsProtocol": {
        "actions": {
          "arm_away": "Scharf (Abwesend)",
          "arm_home": "Scharf (Zuhause)",
          "arm_night": "Scharf (Nacht)",
          "arm_vacation": "Scharf (Urlaub)",
          "arm_custom_bypass": "Scharf (Benutzerdefinierte Umgehung)",
          "disarm": "Unscharf"
        },
        "compatible": "Kompatibel",
        "title": "Befehlsformat",
        "strict": "Streng (RUBISE)",
        "shellExample": "Test in der Befehlszeile",
        "haExample": "MQTT-Alarmpanel von Home Assistant",
        "stateNames": "Zustandsnamen im Zustands-Topic",
        "help": "Wähle, was das Befehls-Topic akzeptiert.",
        "payloadNames": "Befehlsnamen (leer lassen für die Standardnamen)",
        "disarmNeedsCode": "Im kompatiblen Modus braucht das Unscharfschalten immer einen Code.",
        "stateNamesHelp": "Leer lassen, um die Zustandsnamen von Home Assistant zu veröffentlichen (armed_away, disarmed…). Lege einen Namen nur fest, wenn dein Tastenfeld einen anderen erwartet.",
        "strictHelp": "Jedes Scharf- oder Unscharfschalten muss eine Anfrage-ID und eine Ablaufzeit enthalten. Wiederholte oder verspätete Nachrichten werden abgelehnt. Verwende dies für deine eigenen Automatisierungen und RUBISE-Geräte.",
        "compatibleHelp": "Akzeptiert, was gängige MQTT-Alarm-Tastenfelder senden: reines ARM_AWAY oder DISARM, oder JSON mit Befehl und Code. Verwende dies für das MQTT-Alarmpanel von Home Assistant, Tastenfelder im Alarmo-Stil und Wandtablets.",
        "compatibleRisk": "Jeder, der in dieses Topic veröffentlichen kann, kann Befehle versuchen. Unscharfschalten braucht in diesem Modus immer einen Code, und falsche Codes zählen für die PIN-Sperre. Schütze deinen Broker mit Benutzername und Passwort."
      },
      "getStarted": {
        "fix": {
          "zones": "Zonen öffnen",
          "haMqtt": "MQTT einrichten",
          "broker": "MQTT-Einstellungen öffnen"
        },
        "status": {
          "broker": "Broker getrennt",
          "haMqtt": "Die MQTT-Integration von Home Assistant ist nicht eingerichtet"
        },
        "steps": {
          "input": "MQTT-Sensoreingabe an",
          "haMqtt": "MQTT-Integration von Home Assistant",
          "sensors": "MQTT-Sensoren hinzugefügt: {{count}}",
          "sensors_one": "MQTT-Sensoren hinzugefügt: {{count}}",
          "broker": "Mit dem MQTT-Broker verbunden",
          "zones": "Sensoren in einer Zone: {{count}} von {{total}}",
          "zones_one": "Sensoren in einer Zone: {{count}} von {{total}}"
        },
        "title": "Erste Schritte mit MQTT-Sensoren",
        "help": {
          "input": "Schaltet die MQTT-Bridge und die Zuordnungen je Sensor ein.",
          "sensors": "Die geführte Einrichtung hört zu, während du jeden Sensor auslöst.",
          "haMqtt": "Füge die MQTT-Integration unter Einstellungen → Geräte & Dienste hinzu.",
          "broker": "Prüfe, ob der Broker läuft und die MQTT-Integration sich anmelden kann.",
          "zones": "Ein Sensor ohne Zone zählt in jedem Scharf-Modus."
        },
        "description": "Ein paar Schritte von „kein MQTT“ zu Sensoren, die dein Zuhause schützen."
      }
    },
    "sensorSources": {
      "integratedRfBridge": "RF Bridge intern",
      "externalRfBridge": "RF Bridge extern",
      "mqtt": "MQTT",
      "haEntity": "HA-Entität",
      "custom": "Benutzerdefiniert",
      "unknown": "Unbekannt",
      "unmanaged": "Nicht verwaltet",
      "camera": "Kamera"
    },
    "card": {
      "title": "RUBISE Home Alarm",
      "states": {
        "disarmed": "Unscharf",
        "arming": "Scharfschaltung",
        "arming_home": "Scharfschaltung Zuhause",
        "arming_away": "Scharfschaltung Abwesend",
        "armed_home": "Scharf Zuhause",
        "armed_away": "Scharf Abwesend",
        "armed_night": "Scharf Nacht",
        "armed_vacation": "Scharf Urlaub",
        "armed_custom_bypass": "Scharf Benutzerdef. Umgehung",
        "pending": "Eingangsverzögerung",
        "triggered": "Ausgelöst",
        "unavailable": "Nicht verfügbar",
        "unknown": "Unbekannt",
        "lockedOut": "Gesperrt"
      },
      "actions": {
        "armHome": "Zuhause scharf",
        "armAway": "Abwesend scharf",
        "armNight": "Nacht scharf",
        "armVacation": "Urlaub scharf",
        "armCustomBypass": "Eigene scharf",
        "disarm": "Unscharf",
        "clear": "Leeren",
        "enter": "Eingabe",
        "backspace": "Löschen",
        "history": "Verlauf",
        "guidedTest": "Geführten Alarmtest starten"
      },
      "timers": {
        "exit_delay": "Ausgangsverzögerung",
        "entry_delay": "Eingangsverzögerung",
        "trigger_timeout": "Auslösedauer",
        "lockout": "PIN-Sperre"
      },
      "messages": {
        "ready": "Bereit",
        "readyToArm": "Bereit zum Scharfschalten",
        "sensorsActive": "{{count}} Sensoren aktiv",
        "sensorsActive_one": "{{count}} Sensor aktiv",
        "noModesEnabled": "Keine Scharf-Modi aktiviert. Konfiguriere die Modi in RUBISE Home Alarm.",
        "enterPin": "PIN eingeben",
        "pinRequired": "PIN erforderlich",
        "wrongPin": "Falsche PIN",
        "pinLocked": "PIN gesperrt",
        "commandAccepted": "Befehl akzeptiert",
        "commandUnavailable": "Befehl nicht verfügbar",
        "commandNotAllowed": "Befehl nicht erlaubt",
        "missingCode": "PIN erforderlich",
        "invalidPayload": "Ungültige Befehlsdaten",
        "triggeredBy": "Ausgelöst durch {{sensor}}",
        "recentActivity": "Letzte Aktivität",
        "activeSensors": "Aktive Sensoren",
        "lastAction": "Letzte Aktion",
        "sourceHealth": "Quellenstatus",
        "configError": "Konfiguriere für diese Karte eine alarm_control_panel-Entität.",
        "eventsUnavailable": "Live-Updates nicht verfügbar; möglicherweise ist ein Abfrage-Ersatz nötig.",
        "safetyGestureEnabled": "Sicherheitsgeste aktiviert"
      },
      "editor": {
        "layout": "Layout",
        "autoProfile": "Automatisches Profil",
        "updateMode": "Aktualisierungsmodus",
        "pinEntryMode": "PIN-Eingabemodus",
        "showRecentSensors": "Letzte Sensoren anzeigen",
        "showActiveSensors": "Aktive Sensoren anzeigen",
        "showZones": "Zonen anzeigen",
        "showSourceHealth": "Quellenstatus anzeigen",
        "sosEnabled": "Sicherheitsgeste",
        "sosGesture": "Geste",
        "sosHoldSeconds": "Haltedauer in Sekunden",
        "activityTimeFormat": {
          "label": "Zeit der Aktivität",
          "elapsed": "Wie lange her",
          "clock": "Uhrzeit",
          "both": "Beides"
        },
        "moreViewMode": {
          "label": "Ansicht „Weitere Details“",
          "takeover": "Kartenbildschirm",
          "dialog": "Popup"
        },
        "iconUrl": {
          "label": "URL eines eigenen Symbols",
          "description": "Optionale Bild-URL. Ist sie nicht erreichbar, wird das RUBISE-Emblem verwendet."
        },
        "hiddenAction": {
          "title": "Versteckte Aktion",
          "enabled": "Versteckte Aktion aktivieren",
          "description": "Optionale versteckte Geste für Notfall-/SOS-Aktionen, ohne eine sichtbare SOS-Taste anzuzeigen.",
          "gesture": "Geste",
          "gestures": {
            "disabled": "Deaktiviert",
            "cornerTopLeft": "Obere linke Ecke gedrückt halten",
            "cornerTopRight": "Obere rechte Ecke gedrückt halten",
            "cornerBottomLeft": "Untere linke Ecke gedrückt halten",
            "cornerBottomRight": "Untere rechte Ecke gedrückt halten",
            "holdDisarm": "„Unscharf schalten“ gedrückt halten",
            "holdPinButton": "Taste des Tastenfelds gedrückt halten"
          },
          "holdSeconds": "Haltedauer",
          "pinButton": "Taste des Tastenfelds",
          "confirm": "Bestätigung verlangen",
          "disarmWarning": "Wenn „Unscharf schalten“ die PIN-Bestätigung öffnet, richte als Ersatz eine Geste mit einer Taste des Tastenfelds ein."
        },
        "language": {
          "label": "Sprache",
          "auto": "Auto",
          "description": "„Auto“ folgt der Sprache des RUBISE-Panels, sofern verfügbar, danach der Sprache von Home Assistant, mit Englisch als Rückfall."
        }
      },
      "pin": {
        "code": "Code",
        "enterCode": "Code eingeben",
        "enterCodeForAction": "Code eingeben: {{action}}"
      },
      "status": {
        "ready": "Bereit",
        "readyToArm": "Bereit zum Scharfschalten",
        "protected": "Geschützt",
        "stateUnavailable": "Status nicht verfügbar",
        "alarmTriggered": "Alarm ausgelöst",
        "triggeredBy": "Ausgelöst durch {{sensor}}",
        "entryDelay": "Eingangsverzögerung · {{time}}",
        "exitDelay": "Ausgangsverzögerung · {{time}}",
        "lockedOutRemaining": "Gesperrt · {{time}}",
        "activeSensors": "{{count}} aktive Sensoren",
        "activeSensors_one": "{{count}} aktiver Sensor",
        "lastSensor": "Letzter Sensor: {{sensor}}",
        "lastActivity": "Letzte Aktivität: {{sensor}}"
      },
      "sections": {
        "activeSensors": "Aktive Sensoren",
        "recentActivity": "Letzte Aktivität"
      },
      "sensors": {
        "more": "+ {{count}} weitere",
        "more_one": "+ {{count}} weiterer",
        "noneActive": "Keine aktiven Sensoren",
        "noRecentActivity": "Keine letzte Aktivität"
      },
      "more": {
        "showAll": "Alle anzeigen",
        "back": "Zurück",
        "close": "Schließen",
        "recentActivityTitle": "Letzte Aktivität",
        "activeSensorsTitle": "Aktive Sensoren",
        "count": "{{count}} Einträge",
        "count_one": "{{count}} Eintrag"
      },
      "hiddenAction": {
        "ready": "Aktion bereit",
        "confirm": "Bestätigen",
        "cancel": "Abbrechen",
        "sent": "Aktion gesendet",
        "failed": "Aktion fehlgeschlagen",
        "prompt": "Bestätige diese Aktion oder brich sie ab."
      },
      "sensorStates": {
        "open": "Offen",
        "closed": "Geschlossen",
        "detected": "Erkannt",
        "clear": "Ruhe",
        "active": "Aktiv",
        "inactive": "Inaktiv",
        "wet": "Nass",
        "dry": "Trocken",
        "on": "Ein",
        "off": "Aus",
        "cleared": "Zurück in Ruhe",
        "alarm": "Alarm",
        "triggered": "Ausgelöst",
        "motion": "Bewegung",
        "no_motion": "Keine Bewegung",
        "normal": "Normal",
        "idle": "Inaktiv",
        "activity": "Aktivität"
      },
      "sensorSources": {
        "rf_bridge": "RF Bridge",
        "mqtt": "MQTT",
        "ha_entity": "Home Assistant",
        "custom": "Eigener Sensor"
      }
    },
    "overviewCard": {
      "feedback": {
        "accepted": "Akzeptiert",
        "armingHome": "Scharfschaltung Zuhause",
        "armingAway": "Scharfschaltung Abwesend",
        "armingNight": "Scharfschaltung Nacht",
        "armingVacation": "Scharfschaltung Urlaub",
        "armingCustom": "Scharfschaltung Eigene",
        "disarmed": "Unscharf",
        "sending": "Wird gesendet …",
        "confirming": "Wird bestätigt …",
        "triggering": "Wird ausgelöst …",
        "codeRequired": "Code erforderlich",
        "invalidCode": "Ungültiger Code",
        "lockedOut": "Gesperrt – {{time}}",
        "commandNotAllowed": "Befehl nicht erlaubt",
        "cannotArmOpenSensors": "Scharfschalten nicht möglich – Sensoren offen",
        "alarmUnavailable": "Alarm nicht verfügbar",
        "commandRejected": "Befehl abgelehnt",
        "sosAcknowledged": "SOS bestätigt",
        "sosCleared": "SOS abgeschlossen"
      },
      "settings": {
        "title": "Karte der Übersicht",
        "description": "Konfiguriere die kompakte Alarmkarte auf dem Tab „Übersicht“.",
        "theme": {
          "label": "Kartendesign",
          "description": "Wähle den Farbstil der Alarmkarte in der Übersicht.",
          "options": {
            "merlot": "Merlot",
            "rubise": "RUBISE",
            "blue": "Blau",
            "noir": "Noir",
            "red": "Rot",
            "gold": "Gold",
            "green": "Grün",
            "pink": "Rosa",
            "auto": "Auto"
          }
        },
        "matchThemeElements": {
          "label": "Kartenelemente ans Design anpassen",
          "description": "Übernimmt die gewählte Designfarbe für Aktionstasten, Tastenfeld-Akzente, Aktivitätsbereiche, Rahmen und Leuchteffekt. Kritische Alarmzustände verwenden weiterhin Warnfarben."
        },
        "themeGlow": {
          "label": "Design-Leuchten",
          "description": "Fügt der Karte einen sanften Leuchteffekt und einen Hauch der Designfarbe hinzu. Für eine schlichte Karte ausschalten.",
          "options": {
            "off": "Aus",
            "soft": "Sanft",
            "full": "Voll"
          }
        },
        "showHeaderIcon": {
          "label": "Kopfzeilen-Symbol anzeigen",
          "description": "Zeigt das RUBISE-Emblem oder dein eigenes Bild neben dem Kartentitel."
        },
        "activeSensorLimit": {
          "label": "Angezeigte aktive Sensoren",
          "description": "Auf 0 setzen, um „Aktive Sensoren“ auszublenden. Für Monitor- oder Wandpanel-Layouts höhere Werte verwenden."
        },
        "recentActivityLimit": {
          "label": "Angezeigte letzte Aktivität",
          "description": "Auf 0 setzen, um „Letzte Aktivität“ auszublenden."
        },
        "keypadMode": {
          "label": "Tastenfeld-Verhalten",
          "description": "„Immer anzeigen“ ist für Wandpanels nützlich.",
          "options": {
            "auto": "Bei Bedarf anzeigen",
            "always": "Tastenfeld immer anzeigen",
            "hidden": "Tastenfeld ausblenden"
          }
        },
        "pinPromptArm": {
          "label": "PIN-Abfrage beim Scharfschalten",
          "description": "Legt fest, wann die Karte vor dem Scharfschalten nach einer PIN fragt. Die PIN-Prüfungen im Backend gelten weiterhin."
        },
        "pinPromptDisarm": {
          "label": "PIN-Abfrage beim Unscharfschalten",
          "description": "Legt fest, wann die Karte vor dem Unscharfschalten nach einer PIN fragt. Die PIN-Prüfungen im Backend gelten weiterhin."
        },
        "pinPrompt": {
          "options": {
            "system": "Alarm-Einstellungen verwenden",
            "always": "Immer zuerst fragen",
            "onReject": "Nur bei Bedarf fragen"
          }
        },
        "fastFeedback": {
          "label": "Schnelle visuelle Rückmeldung",
          "description": "Aktualisiert die Karte sofort, während auf die Bestätigung des Alarmstatus durch Home Assistant gewartet wird."
        },
        "showSensorSource": {
          "label": "Sensorquelle anzeigen"
        },
        "showSensorDuration": {
          "label": "Sensordauer anzeigen"
        },
        "layout": {
          "label": "Kartenlayout",
          "description": "Wähle, wie viele Informationen die Alarmkarte in der Übersicht zeigt.",
          "options": {
            "auto": "Auto",
            "compact": "Kompakt",
            "standard": "Standard",
            "monitor": "Monitor",
            "wallPanel": "Wandpanel"
          }
        },
        "pinTakeoverEnabled": {
          "label": "PIN-Bestätigungsbildschirm",
          "description": "Zeigt vor dem Senden geschützter Alarmbefehle einen fokussierten PIN-Bestätigungsbildschirm."
        },
        "pinTakeoverTimeout": {
          "label": "Zeitlimit der PIN-Bestätigung",
          "description": "Wie lange der Bestätigungsbildschirm geöffnet bleibt, bevor er automatisch abbricht."
        },
        "keypadButtonSize": {
          "label": "Größe der Tastenfeld-Tasten",
          "description": "Wähle die Tastengröße des Tastenfelds der Alarmkarte in der Übersicht."
        },
        "keypadDensity": {
          "label": "Tastenfeld-Abstand",
          "description": "Wähle, wie eng das Tastenfeld angeordnet ist."
        },
        "unavailableGrace": {
          "label": "Karenzzeit bei Nichtverfügbarkeit",
          "description": "Zeigt den zuletzt bekannten Kartenstatus so viele Sekunden lang weiter an, während Home Assistant die Verbindung neu aufbaut. Auf 0 setzen, um „nicht verfügbar“ sofort anzuzeigen."
        },
        "sos": {
          "title": "Anzeige SOS / Nötigung",
          "description": "Steuere, wie die Smart-Alarm-Karte aktive Notfall-Vorfälle anzeigt. Stille Nötigung bleibt verborgen, solange sie nicht ausdrücklich aktiviert wird.",
          "showSosIncidents": {
            "label": "SOS-Vorfälle anzeigen",
            "description": "Sichtbare SOS- oder laute Panik-Vorfälle auf der Karte anzeigen."
          },
          "showDuressIncidents": {
            "label": "Nötigungs-Vorfälle anzeigen",
            "description": "Stille Nötigungs-Vorfälle auf dieser Karte anzeigen. Für gemeinsam genutzte oder öffentliche Dashboards ausgeschaltet lassen."
          },
          "showButton": {
            "label": "Sichtbare SOS-Taste anzeigen",
            "description": "Fügt eine SOS-Taste hinzu, die zur Bestätigung gehalten werden muss. Sie ist standardmäßig deaktiviert, um versehentliche Panik-Aktionen zu vermeiden."
          },
          "holdSeconds": {
            "label": "Haltezeit der SOS-Taste",
            "description": "Wie lange die sichtbare SOS-Taste gehalten werden muss, bevor die Bestätigung erscheint."
          },
          "showAcknowledge": {
            "label": "Aktion „Bestätigen“ anzeigen",
            "description": "Der Karte erlauben, aktive Vorfälle zu bestätigen, wenn die Backend-Richtlinie es zulässt."
          },
          "showClear": {
            "label": "Aktion „Abschließen“ anzeigen",
            "description": "Der Karte erlauben, aktive Vorfälle abzuschließen, wenn die Backend-Richtlinie es zulässt."
          }
        }
      },
      "editor": {
        "pinTakeoverEnabled": "PIN-Bestätigungsbildschirm",
        "pinTakeoverTimeout": "Zeitlimit der PIN-Bestätigung",
        "keypadButtonSize": "Größe der Tastenfeld-Tasten",
        "keypadDensity": "Tastenfeld-Abstand",
        "advancedKeypad": "Tastenfeld-Optionen",
        "keypadMode": "Tastenfeld-Verhalten",
        "activeSensorLimit": "Angezeigte aktive Sensoren",
        "recentActivityLimit": "Angezeigte letzte Aktivität"
      },
      "keypad": {
        "size": {
          "auto": "Auto",
          "small": "Klein",
          "medium": "Mittel",
          "large": "Groß",
          "xl": "Extragroß",
          "custom": "Eigene"
        },
        "density": {
          "compact": "Kompakt",
          "balanced": "Ausgewogen",
          "comfortable": "Großzügig"
        }
      },
      "takeover": {
        "title": "Befehl bestätigen",
        "prompt": "Gib eine gültige PIN ein, um {{action}} zu bestätigen.",
        "cancel": "Abbrechen",
        "ok": "OK",
        "timeout": "Abbruch in {{seconds}} s",
        "accepted": "Befehl akzeptiert",
        "cancelled": "PIN-Eingabe abgebrochen",
        "expired": "PIN-Eingabe abgelaufen",
        "invalidPin": "Ungültige PIN",
        "lockedOut": "Gesperrt",
        "commandRejected": "Befehl abgelehnt"
      },
      "layouts": {
        "monitorLabel": "Sensormonitor",
        "recentCount": "{{count}} zuletzt",
        "recentCount_one": "{{count}} zuletzt"
      },
      "pin": {
        "sosControlGeneric": "Aktion verfügbar – Kontroll-PIN eingeben",
        "sosControlAcknowledge": "SOS aktiv – zum Bestätigen die SOS-Kontroll-PIN eingeben",
        "sosControlClear": "SOS aktiv – zum Abschließen die SOS-Kontroll-PIN eingeben",
        "sosControlAcknowledgeThenClear": "SOS aktiv – zum Bestätigen die SOS-Kontroll-PIN eingeben. Zum Abschließen erneut eingeben."
      },
      "unavailable": {
        "stateUnavailable": "Status nicht verfügbar",
        "reconnecting": "Verbindung wird neu aufgebaut …",
        "lastKnown": "Zuletzt bekannt",
        "reconnectingLastKnown": "Verbindung wird neu aufgebaut … Der zuletzt bekannte Status wird angezeigt.",
        "commandNotSent": "Der Befehl konnte nicht gesendet werden. Home Assistant baut die Verbindung neu auf."
      },
      "sos": {
        "title": "SOS-Vorfall aktiv",
        "duressTitle": "Notfall-Vorfall aktiv",
        "active": "Aktiv",
        "acknowledged": "Bestätigt",
        "activeFor": "seit {{time}} aktiv",
        "source": "Quelle: {{source}}",
        "acknowledge": "Bestätigen",
        "acknowledgeWithPin": "Mit PIN bestätigen",
        "clear": "Abschließen",
        "clearWithPin": "Mit PIN abschließen",
        "acknowledgeCommand": "SOS-Vorfall bestätigen",
        "clearCommand": "SOS-Vorfall abschließen",
        "noActiveIncident": "Kein aktiver SOS-Vorfall",
        "button": "SOS",
        "buttonAria": "Gedrückt halten, um den SOS-Notfall zu starten",
        "buttonHold": "{{seconds}} s halten",
        "behaviors": {
          "silent_duress": "Stille Nötigung",
          "silent_disarm": "Stille Nötigung",
          "loud_panic": "Lauter Panikalarm",
          "incident_only": "Nur Vorfall",
          "trigger_alarm": "Alarm auslösen",
          "standalone_sos": "SOS"
        }
      },
      "openSensors": {
        "title": "Noch offen",
        "consequenceBypass": "Sind sie beim Scharfschalten noch offen, werden sie umgangen, bis sie geschlossen werden.",
        "consequenceViolation": "Sind sie beim Scharfschalten noch offen, lösen sie den Alarm aus.",
        "armAnyway": "Trotzdem scharf schalten",
        "cancel": "Abbrechen",
        "cancelled": "Scharfschaltung abgebrochen.",
        "armingWithOpen": "Scharfschaltung. Noch offen: {{sensors}}",
        "bypassed": "Umgangen, bis geschlossen: {{sensors}}",
        "verificationFailed": "Türen und Fenster konnten nicht geprüft werden.",
        "unavailableSensor": "{{name}} (nicht verfügbar)"
      }
    },
    "alarmCard": {
      "title": "Alarmkarte",
      "description": "Registriere die RUBISE-Kartenressource, kopiere Dashboard-Vorlagen und verwalte Rückfall-Standards für minimal konfigurierte Karten.",
      "sections": {
        "appearance": {
          "title": "Rückfall-Kartendarstellung",
          "description": "Lege fest, wie die eigene RUBISE-Alarmkarte in Dashboards aussieht."
        },
        "content": {
          "title": "Rückfall-Dashboard-Inhalt",
          "description": "Wähle, wie viele Sensorinformationen die Karte zeigt."
        },
        "keypad": {
          "title": "Rückfall-Tastenfeld und PIN",
          "description": "Lege fest, wie die Karte die PIN-Eingabe abfragt und anzeigt."
        },
        "setup": {
          "title": "Einrichtung der Smart-Karte",
          "description": "Registriere die eigene Kartenressource und lies die Hinweise zur manuellen Einrichtung."
        },
        "manual": {
          "title": "Manuelle Einrichtung",
          "description": "Kopiere die Ressourcen-URL oder das Karten-YAML, wenn du die Karte lieber selbst einrichtest."
        }
      },
      "setupGuidance": {
        "title": "Einrichtungshinweise",
        "description": "Registriere die Ressource, starte Home Assistant neu oder lade es neu und füge dann jede RUBISE-Karte im Karteneditor des Dashboards hinzu und konfiguriere sie.",
        "perCard": "Jede Dashboard-Karte kann ihr eigenes Layout, ihre eigene Größe, ihr eigenes Design, Tastenfeld-Verhalten und ihre eigene Sensoranzeige haben.",
        "globalFallback": "Globale Einstellungen sind nur Rückfall-Standards. Einstellungen pro Karte haben Vorrang."
      },
      "templates": {
        "title": "Kartenvorlagen",
        "description": "Kopiere eine YAML-Startkonfiguration für verschiedene Dashboard-Typen.",
        "standard": "Standard-Dashboard-Karte",
        "mobile": "Kompakte mobile Karte",
        "wall": "Tablet-/Wandpanel-Karte",
        "monitor": "Sensormonitor-Karte",
        "compatibility": "Kompatibilitätskarte",
        "copy": "YAML kopieren",
        "copied": "Kopiert"
      },
      "everyday": {
        "description": "Standards für jede RUBISE-Karte. Eine Karte kann sie in ihrem Dashboard-Editor überschreiben."
      },
      "globalFallback": {
        "title": "Globale Rückfall-Standards",
        "description": "Gelten nur, wenn eine einzelne RUBISE-Karte keine eigenen Einstellungen definiert. Konfiguriere jede Karte im Dashboard-Editor für gerätespezifische Layouts.",
        "advanced": "Erweiterte Rückfall-Standards"
      },
      "smartSetup": {
        "title": "Smart RUBISE Home Alarm Card",
        "description": "Registriere die eigene RUBISE-Kartenressource und starte Home Assistant neu oder lade es neu, bevor du die Karte zu deinem Dashboard hinzufügst.",
        "resource": {
          "title": "Kartenressource",
          "register": "Smart-Card-Ressource registrieren",
          "check": "Ressource prüfen",
          "installed": "Installiert",
          "missing": "Fehlt",
          "reloadRequired": "Registriert",
          "manualRequired": "Manuelle Einrichtung erforderlich",
          "unknown": "Unbekannt",
          "registered": "Registriert",
          "refreshNotice": "Ressource registriert. Starte Home Assistant neu oder lade es neu, bevor du die RUBISE-Karte im Dashboard-Editor hinzufügst.",
          "reloadNotice": "Starte Home Assistant neu oder lade es neu, bevor du die RUBISE-Karte im Dashboard-Editor hinzufügst.",
          "refreshHelp": "Erscheint die Karte nicht in der Kartenauswahl, starte Home Assistant neu oder lade es neu und öffne dann den Dashboard-Editor erneut.",
          "refreshButton": "Home Assistant neu laden",
          "refreshConfirm": "Home Assistant jetzt neu laden? Nicht gespeicherte Dashboard-Änderungen gehen möglicherweise verloren."
        },
        "suggestions": {
          "title": "Einrichtungsvorschläge",
          "expert": {
            "title": "Experte",
            "description": "Registriere die Kartenressource und füge die Karte dann manuell zu einem beliebigen Dashboard hinzu."
          },
          "recommended": {
            "title": "Empfohlen",
            "description": "Verwende die RUBISE-Smart-Karte als deine Haupt-Alarmkarte. Füge sie nach dem Registrieren der Ressource manuell zur Übersicht hinzu. Die Standard-Alarmkarte von Home Assistant kannst du selbst entfernen oder ausblenden, wenn du nur eine sichtbare Karte möchtest."
          },
          "compatibility": {
            "title": "Kompatibilität",
            "description": "Verwende beide Karten. Lass die Standard-Alarmkarte von Home Assistant sichtbar und füge die RUBISE-Smart-Karte daneben hinzu."
          }
        },
        "manual": {
          "title": "Manuelle Karteneinrichtung",
          "subtitle": "Ressourcen-URL und Beispiel-YAML für die erweiterte bzw. manuelle Einrichtung.",
          "resourceUrl": "Ressourcen-URL",
          "resourceType": "Ressourcentyp",
          "module": "JavaScript-Modul",
          "cardYaml": "Karten-YAML",
          "copyResource": "Ressourcen-URL kopieren",
          "copyYaml": "Karten-YAML kopieren",
          "copied": "Kopiert"
        }
      },
      "header": {
        "title": "Alarmkarte",
        "description": "Registriere die RUBISE-Kartenressource, starte Home Assistant neu oder lade es neu und füge dann jede RUBISE-Karte im Karteneditor des Dashboards hinzu und konfiguriere sie.",
        "guidance": "Jede Dashboard-Karte kann ihr eigenes Layout, ihre eigene Größe, ihr eigenes Design, Tastenfeld-Verhalten und ihre eigene Sensoranzeige haben. Einstellungen pro Karte haben Vorrang."
      }
    },
    "severity": {
      "info": "Info",
      "warning": "Warnung",
      "critical": "Kritisch",
      "emergency": "Notfall"
    },
    "sos": {
      "title": "SOS / Nötigung",
      "description": "Konfiguriere stille Nötigung, Panik-Aktionen, reine Notfallquellen, Vorfall-Benachrichtigungen und externe SOS-Automatisierungsereignisse.",
      "status": {
        "disabled": "Deaktiviert",
        "ready": "Bereit",
        "active": "Aktiver Vorfall",
        "acknowledged": "Bestätigt"
      },
      "profiles": {
        "duress": "Nötigung",
        "sos": "SOS"
      },
      "behaviors": {
        "silentDuress": "Stille Nötigung",
        "loudPanic": "Lauter Panikalarm",
        "incidentOnly": "Nur Vorfall",
        "triggerAlarm": "Alarm auslösen",
        "silentDuressDescription": "Hält die normalen Alarmoberflächen unauffällig, legt aber einen verdeckten Notfallvorfall an und benachrichtigt vertraute Ziele.",
        "loudPanicDescription": "Legt einen sichtbaren Notfallvorfall an und sendet Notfall-Benachrichtigungen. Kann mit Sirenen oder Notfallaktionen kombiniert werden.",
        "incidentOnlyDescription": "Legt einen SOS-/Nötigungsvorfall an und benachrichtigt, ohne den Alarmzustand zu ändern.",
        "triggerAlarmDescription": "Legt einen SOS-/Nötigungsvorfall an und löst den Alarm über die normale Alarmverarbeitung aus.",
        "silent_duress": {
          "label": "Stille Nötigung",
          "description": "Hält die normalen Alarmoberflächen unauffällig, legt aber einen verdeckten Notfallvorfall an und benachrichtigt vertraute Ziele."
        },
        "loud_panic": {
          "label": "Lauter Panikalarm",
          "description": "Legt einen sichtbaren Notfallvorfall an und sendet Notfall-Benachrichtigungen. Kann mit Sirenen oder Notfallaktionen kombiniert werden."
        },
        "incident_only": {
          "label": "Nur Vorfall",
          "description": "Legt einen SOS-/Nötigungsvorfall an und benachrichtigt, ohne den Alarmzustand zu ändern."
        },
        "trigger_alarm": {
          "label": "Alarm auslösen",
          "description": "Legt einen SOS-/Nötigungsvorfall an und löst den Alarm über die normale Alarmverarbeitung aus."
        }
      },
      "behavior": {
        "title": "Verhalten",
        "guideTitle": "Verhaltensleitfaden"
      },
      "fields": {
        "clearAtPanelHelp": "Eine Nötigungs- oder SOS-PIN startet einen Vorfall, und eine normale PIN, die an einer physischen Zentrale eingegeben wird, beendet ihn, unabhängig von dieser Einstellung.",
        "enabled": "SOS / Nötigung aktivieren",
        "enabledHelp": "Erlaubt Notfall-PINs, konfigurierte Quellen, Kartengesten und Hardware-Zentralen, SOS-/Nötigungsvorfälle anzulegen.",
        "defaultDuressBehavior": "Standardverhalten bei Nötigung",
        "defaultDuressBehaviorHelp": "Stille Nötigung hält die normalen Alarmoberflächen unauffällig und benachrichtigt dabei vertraute Ziele.",
        "defaultSosBehavior": "Standardverhalten bei SOS",
        "defaultSosBehaviorHelp": "Lauter Panikalarm ist für ausdrückliche Notfallsignale gedacht und kann so konfiguriert werden, dass er den Alarm auslöst.",
        "blockAudibleDuringDuress": "Automatisierungen bei Nötigung leise halten",
        "blockAudibleDuringDuressHelp": "Solange ein Nötigungsvorfall aktiv ist, überspringen Automatisierungen Schritte, die Geräusche machen, etwa Sirenen, Lautsprecher und gesprochene Nachrichten. Lichter, Webhooks und Benachrichtigungen laufen weiter. Wenn du das ausschaltest, könnte eine Automatisierung eine Sirene ertönen lassen und verraten, dass jemand um Hilfe gebeten hat.",
        "unknownSoundTitle": "RUBISE kann nicht erkennen, ob diese Schritte Geräusche machen",
        "unknownSoundBody": "Diese Automatisierungsschritte laufen bei Nötigung weiter. Wenn einer davon eine Sirene oder einen Lautsprecher ansteuert, könnte er verraten, dass jemand um Hilfe gebeten hat. Prüfe jeden einzelnen und entferne jeden Schritt, der Geräusche macht.",
        "unknownSoundMore": "Und {{count}} weitere.",
        "unknownSoundMore_one": "Und {{count}} weiterer.",
        "includeDuressDetailsInEvents": "Nötigungsdetails in Ereignisse aufnehmen",
        "includeDuressDetailsInEventsHelp": "Standardmäßig aus. Dann zeigen die Ereignisse von Home Assistant, MQTT und ESPHome-Knoten einen Nötigungsvorfall als gewöhnlichen stillen SOS. Schalte das nur für private Überwachung ein: Alles, was die Ereignisse von Home Assistant oder MQTT abonniert hat, könnte dann sehen, dass Nötigung verwendet wurde. Reaktionen auf „SOS abgeschlossen“ laufen bei einem Nötigungsvorfall nie, auch wenn das eingeschaltet ist."
      },
      "incident": {
        "title": "Aktueller Vorfallstatus",
        "none": "Kein aktiver SOS-Vorfall.",
        "activeTitle": "Notfallvorfall aktiv",
        "acknowledgedTitle": "Notfallvorfall bestätigt",
        "started": "Gestartet {{time}}",
        "source": "Quelle: {{source}}",
        "clearHelp": "Das Abschließen beendet wiederholte Benachrichtigungen und hält fest, wer den Notfall beigelegt hat.",
        "acknowledgedBy": "Bestätigt von {{actor}} um {{time}}",
        "acknowledgeHelp": "Die Bestätigung hält fest, dass ein Admin den Vorfall gesehen hat. Der Vorfall bleibt aktiv, bis er abgeschlossen wird.",
        "acknowledgeDialogHelp": "Gib eine Admin-PIN oder eine aktivierte SOS-Kontroll-PIN ein, um diesen Vorfall zu bestätigen.",
        "acknowledgeAdminPinHelp": "Gib eine Admin-PIN oder eine gültige SOS-Kontroll-PIN ein, die Vorfälle bestätigen darf.",
        "clearAdminPinHelp": "Gib eine Admin-PIN oder eine gültige SOS-Kontroll-PIN ein, die Vorfälle abschließen darf."
      },
      "pins": {
        "title": "PIN-Einstellungen",
        "duressTitle": "Nötigungs-PIN",
        "duressDescription": "Verwende sie, wenn jemand gezwungen wird, den Alarm unscharf zu schalten. Das System kann scheinbar normal unscharf werden, während vertraute Kontakte still benachrichtigt werden und ein Nötigungsvorfall aufgezeichnet wird.",
        "sosTitle": "SOS-PIN",
        "sosDescription": "Verwende sie für eine ausdrückliche Panik- oder Notfallauslösung. Je nach gewähltem Verhalten kann sie einen lauten Panikalarm anlegen, den Alarm auslösen oder einen reinen Notfallvorfall anlegen.",
        "defaultWarning": "Standard-Notfall-PINs sind leicht zu erraten. Ändere Nötigungs-PIN, SOS-PIN und SOS-Vorfall-Kontroll-PIN, bevor du dich auf den Modus SOS / Nötigung verlässt, oder setze das Häkchen bei „Ich verstehe“, um Standard-PINs zum Testen zu erlauben.",
        "newDuressPin": "Neue Nötigungs-PIN",
        "newSosPin": "Neue SOS-PIN",
        "duressDefaultPin": "Standard-Nötigungs-PIN: {{pin}}",
        "sosDefaultPin": "Standard-SOS-PIN: {{pin}}",
        "defaultPinHelp": "Ändere diese PIN, bevor du dich auf den Notfallmodus verlässt. Standard-Notfall-PINs müssen geändert oder vor dem Aktivieren ausdrücklich bestätigt werden.",
        "confirmDefaultPin": "Ich verstehe und erlaube Standard-Notfall-PINs",
        "incidentControlSection": "Vorfallkontrolle",
        "incidentControlTitle": "SOS-Vorfall-Kontroll-PIN",
        "incidentControlDescription": "Optionale PIN, um einen aktiven SOS-/Nötigungsvorfall am normalen Alarm-Tastenfeld zu bestätigen oder abzuschließen. Diese PIN löst kein SOS aus. Sie funktioniert nur, solange ein SOS-/Nötigungsvorfall aktiv ist.",
        "incidentControlDefaultPin": "Standard-SOS-Vorfall-Kontroll-PIN: {{pin}}",
        "incidentControlMode": "Wenn diese PIN eingegeben wird",
        "incidentControlModeHelp": "Lege fest, was diese PIN tut, solange ein SOS-/Nötigungsvorfall aktiv ist.",
        "incidentControlModeHelpAcknowledgeThenClear": "Die erste gültige Eingabe bestätigt den aktiven Vorfall und pausiert Erinnerungen. Eine zweite gültige Eingabe schließt ihn ab.",
        "incidentControlModes": {
          "disabled": "Nichts tun / Deaktiviert",
          "acknowledge": "Vorfall bestätigen",
          "clear": "Vorfall abschließen",
          "acknowledgeThenClear": "Erst bestätigen, bei der zweiten Eingabe abschließen"
        },
        "newIncidentControlPin": "Neue SOS-Vorfall-Kontroll-PIN",
        "adminPinDialogHelp": "Gib eine vorhandene Admin-PIN ein, um diese Änderung der Notfall-PIN zu autorisieren.",
        "defaultPinChanged": "Die Standard-PIN wurde geändert.",
        "offWarning": "SOS / Nötigung ist ausgeschaltet, daher bewirken diese PINs noch nichts."
      },
      "notifications": {
        "title": "Benachrichtigungen und Eskalation",
        "severity": "Schweregrad",
        "severityHelp": "Legt fest, wie SOS-/Nötigungs-Benachrichtigungen von der vorhandenen Benachrichtigungs-Engine zugestellt werden, einschließlich der Regeln je Gerät für Ton, Vibration und Lautstärke-Überschreibung.",
        "repeatUntil": "Benachrichtigungen wiederholen",
        "repeatUntilHelp": "Legt fest, wann Notfall-Erinnerungen enden.",
        "repeatInterval": "Wiederholungsintervall (Sekunden)",
        "repeatIntervalHelp": "Mindestens 30 Sekunden. Standard sind 300 Sekunden.",
        "groupsHelp": "Benachrichtigungsgruppen, die SOS-/Nötigungsvorfälle erhalten.",
        "devicesHelp": "Direkte Benachrichtigungsgeräte, die SOS-/Nötigungsvorfälle erhalten.",
        "volumeOverrideTitle": "Lautstärke-Überschreibung",
        "volumeOverrideHint": "Die Lautstärke-Überschreibung wird je Gerät unter Benachrichtigungen > Geräte gesteuert.",
        "openDevices": "Benachrichtigungsgeräte öffnen",
        "peopleLabel": "Zu benachrichtigende Personen",
        "peopleHelp": "Jede Person wird auf allen ihr zugewiesenen Handys benachrichtigt. Ein Handy mit beiden Apps wird nur einmal benachrichtigt, und zwar über die RUBISE-App.",
        "personNoPhone": "Kein Handy zugewiesen. Weise unter Benutzer eines zu.",
        "noPeople": "Es sind noch keine Benutzer aktiviert. Füge unter Benutzer Personen hinzu.",
        "moreTargets": "Weitere Ziele",
        "moreTargetsCount": "Weitere Ziele ({{count}} ausgewählt)",
        "moreTargetsCount_one": "Weitere Ziele ({{count}} ausgewählt)",
        "moreTargetsHelp": "Benachrichtigungsgruppen und einzelne Handys für Installationen, die nicht auf Personen aufbauen.",
        "volumeOverrideCompanionHint": "Gilt nur für Handys mit der Companion-App und wird pro Gerät unter Benachrichtigungen > Geräte festgelegt. Handys mit der RUBISE-App verwenden den in der App eingestellten Alarmton."
      },
      "repeat": {
        "never": "Nicht wiederholen",
        "acknowledged": "Bis zur Bestätigung",
        "cleared": "Bis zum Abschließen"
      },
      "sources": {
        "title": "Notfallquellen",
        "description": "Dedizierte Sensoren und Hardware-Eingänge können SOS-/Nötigungsvorfälle anlegen, ohne zu normalen Alarmbedienelementen zu werden.",
        "addTitle": "Notfallquelle hinzufügen",
        "editTitle": "Notfallquelle bearbeiten",
        "profile": "Profil",
        "behavior": "Verhalten",
        "participation": "Beteiligung am Alarm",
        "emergencyOnly": "Reine Notfallquelle",
        "alsoAlarmSensor": "Auch Alarmsensor",
        "emergencyOnlyHelp": "Reine Notfallquellen werden in eine verborgene, nicht auslösende SOS-Zone verschoben. Verwende „Auch Alarmsensor“ nur, wenn derselbe Eingang auch an normalen Alarmmodi teilnehmen soll."
      },
      "actions": {
        "acknowledge": "Bestätigen",
        "clearIncident": "Vorfall abschließen",
        "setDuressPin": "Nötigungs-PIN festlegen",
        "setSosPin": "SOS-PIN festlegen",
        "addSource": "Quelle hinzufügen",
        "testDuress": "Nötigungsvorfall testen",
        "testSos": "SOS-Vorfall testen",
        "setIncidentControlPin": "SOS-Kontroll-PIN festlegen"
      },
      "recent": {
        "title": "Letzte Vorfälle",
        "empty": "Keine letzten Vorfälle anzuzeigen.",
        "description": "Letzte SOS-/Nötigungsaktivität zur schnellen Durchsicht. Prüfprotokolle bleiben erhalten, auch wenn diese Liste geleert wird.",
        "displayWindow": "Anzeigedauer für letzte Vorfälle",
        "displayWindowHelp": "Legt fest, wie lange abgeschlossene Vorfälle in dieser Liste sichtbar bleiben. Prüfprotokolle werden dabei nicht gelöscht.",
        "displayWindow7": "7 Tage",
        "displayWindow14": "14 Tage",
        "displayWindow30": "30 Tage",
        "displayWindowAll": "Alle",
        "clear": "Letzte Vorfälle leeren",
        "clearConfirmTitle": "Letzte Vorfälle leeren?",
        "clearConfirmBody": "Dadurch werden nur abgeschlossene Vorfälle aus der Liste der letzten SOS-/Nötigungsvorfälle ausgeblendet. Prüfprotokolle und Alarmverlauf bleiben erhalten.",
        "emptyAfterClear": "Abgeschlossene Vorfälle bleiben weiterhin im Prüfverlauf erhalten."
      },
      "audit": {
        "sos_triggered": "Vorfall angelegt",
        "sos_cleared": "Vorfall abgeschlossen",
        "sos_acknowledged": "Vorfall bestätigt",
        "sos_pin_changed": "SOS-PIN geändert",
        "duress_pin_changed": "Nötigungs-PIN geändert",
        "sos_clear_policy_changed": "Abschluss-Regel geändert",
        "ack_clear_pin_changed": "SOS-Vorfall-Kontroll-PIN geändert",
        "sos_acknowledged_by_incident_control_pin": "Vorfall mit SOS-Kontroll-PIN bestätigt",
        "sos_cleared_by_incident_control_pin": "Vorfall mit SOS-Kontroll-PIN abgeschlossen",
        "sos_incident_control_pin_rejected": "SOS-Kontroll-PIN abgelehnt",
        "sos_notification_action_rejected": "SOS-Benachrichtigungsaktion abgelehnt",
        "sos_audible_action_blocked": "Automatisierungsschritt bei Nötigung still gehalten"
      },
      "errors": {
        "pinMin6": "Die Notfall-PIN muss mindestens 6 Ziffern lang sein",
        "pickSource": "Wähle zuerst eine verwaltete Notfallquelle aus",
        "confirmDefaultDuressPin": "Ändere die Nötigungs-PIN oder setze das Häkchen bei „Ich verstehe“, bevor du die Nötigungs-PIN aktivierst.",
        "confirmDefaultSosPin": "Ändere die SOS-PIN oder setze das Häkchen bei „Ich verstehe“, bevor du die SOS-PIN aktivierst.",
        "confirmDefaultIncidentControlPin": "Ändere die SOS-Vorfall-Kontroll-PIN oder setze das Häkchen bei „Ich verstehe“, bevor du sie aktivierst."
      },
      "haEvents": {
        "title": "Ereignisse von Home Assistant",
        "description": "SOS-/Nötigungsvorfälle senden auch Ereignisse von Home Assistant, damit fortgeschrittene Nutzer Automatisierungen außerhalb von RUBISE Home Alarm bauen können.",
        "expand": "Ereignisnamen anzeigen"
      },
      "incidents": {
        "duressCreated": "Nötigungsvorfall angelegt",
        "sosCreated": "SOS-Vorfall angelegt",
        "cleared": "SOS-Vorfall abgeschlossen",
        "acknowledged": "SOS-Vorfall bestätigt",
        "event": "SOS-/Nötigungsereignis",
        "testIncident": "Testvorfall",
        "sourceLine": "Quelle: {{source}}",
        "actorLine": "Quelle: {{source}} · Von: {{actor}}",
        "statusCreated": "Aktiv",
        "statusAcknowledged": "Bestätigt",
        "statusCleared": "Abgeschlossen",
        "acknowledgeAdminPinHelp": "Gib eine Admin-PIN oder eine gültige SOS-Kontroll-PIN ein, die Vorfälle bestätigen darf.",
        "clearAdminPinHelp": "Gib eine Admin-PIN oder eine gültige SOS-Kontroll-PIN ein, die Vorfälle abschließen darf.",
        "statusHeldBack": "Still gehalten"
      },
      "readiness": {
        "title": "Notfallbereitschaft",
        "description": "Nutze diese Checkliste, bevor du dich in einem echten Notfall auf SOS / Nötigung verlässt. Sie ist nur ein Leitfaden; das Backend setzt weiterhin alle Sicherheitsregeln durch.",
        "readyBadge": "Bereit",
        "summaryReady": "Die Kerneinstellungen für SOS / Nötigung sehen bereit aus.",
        "summaryWarnings": "{{count}} Punkte sollten geprüft werden, bevor man sich darauf verlässt.",
        "summaryWarnings_one": "{{count}} Punkt sollte geprüft werden, bevor man sich darauf verlässt.",
        "privacyTitle": "Datenschutz bei stiller Nötigung",
        "privacyDesc": "Stille Nötigung hält die normalen Alarmoberflächen unauffällig. Die Admin-/Konfigurationsoberfläche kann Vorfälle für Sicherheits- und Prüfzwecke weiterhin anzeigen.",
        "systemEnabledTitle": "SOS / Nötigung aktiviert",
        "systemEnabledDesc": "Notfall-PINs, Quellen, Gesten und Zentralen-Aktionen können Vorfälle anlegen.",
        "systemDisabledTitle": "SOS / Nötigung deaktiviert",
        "systemDisabledDesc": "Notfallsignale legen keine SOS-/Nötigungsvorfälle an, bis die Funktion aktiviert wird.",
        "duressReadyTitle": "Nötigungs-PIN bereit",
        "duressReadyDesc": "Die Nötigungs-PIN ist aktiviert und verwendet nicht die Standard-Notfall-PIN.",
        "duressDefaultTitle": "Nötigungs-PIN ist noch die Standard-PIN",
        "duressDefaultDesc": "Ändere die Nötigungs-PIN oder bestätige den Standard ausdrücklich, bevor du das für den echten Einsatz aktivierst.",
        "duressDisabledTitle": "Nötigungs-PIN deaktiviert",
        "duressDisabledDesc": "Nötigung per PIN beim erzwungenen Unscharfschalten ist aus. Andere Notfallquellen können weiterhin genutzt werden, wenn sie aktiviert sind.",
        "sosReadyTitle": "SOS-PIN bereit",
        "sosReadyDesc": "Die SOS-PIN ist aktiviert und verwendet nicht die Standard-Notfall-PIN.",
        "sosDefaultTitle": "SOS-PIN ist noch die Standard-PIN",
        "sosDefaultDesc": "Ändere die SOS-PIN oder bestätige den Standard ausdrücklich, bevor du das für den echten Einsatz aktivierst.",
        "sosDisabledTitle": "SOS-PIN deaktiviert",
        "sosDisabledDesc": "Die ausdrückliche Notfallauslösung per SOS-PIN ist aus. Andere Notfallquellen können weiterhin genutzt werden, wenn sie aktiviert sind.",
        "notificationsReadyTitle": "Benachrichtigungen verfügbar",
        "notificationsReadyDesc": "SOS / Nötigung kann die vorhandene Benachrichtigungs-Engine und die Zustellregeln der Geräte nutzen.",
        "notificationsDisabledTitle": "Benachrichtigungen deaktiviert",
        "notificationsDisabledDesc": "Notfallvorfälle können weiterhin aufgezeichnet werden, aber Benachrichtigungen erreichen möglicherweise niemanden.",
        "targetsReadyTitle": "Benachrichtigungsziele ausgewählt",
        "targetsReadyDesc": "Die konfigurierten Gruppen oder Geräte erhalten SOS-/Nötigungs-Benachrichtigungen.",
        "targetsMissingTitle": "Keine SOS-/Nötigungsziele ausgewählt",
        "targetsMissingDesc": "Wähle mindestens eine Benachrichtigungsgruppe oder ein Gerät, damit vertraute Kontakte alarmiert werden.",
        "testReadyTitle": "Kürzlich getestet",
        "testReadyDesc": "Im Prüfprotokoll gibt es einen SOS-/Nötigungstest aus dem Konfigurationspanel.",
        "testMissingTitle": "Kein aktueller Test gefunden",
        "testMissingDesc": "Sende einen Testvorfall, nachdem du Ziele und das Zustellverhalten der Geräte konfiguriert hast.",
        "repeatReadyTitle": "Wiederholte Erinnerungen aktiviert",
        "repeatReadyDesc": "Aktive Vorfälle werden bis zur konfigurierten Stoppbedingung wiederholt.",
        "repeatOffTitle": "Wiederholte Erinnerungen aus",
        "repeatOffDesc": "Notfall-Benachrichtigungen werden einmal gesendet, sofern nicht eine weitere Vorfallaktion stattfindet.",
        "clearProtectedTitle": "Abschließen erfordert Admin-PIN",
        "clearProtectedDesc": "Zum Abschließen eines aktiven Vorfalls ist eine Admin-Bestätigung nötig.",
        "clearUnprotectedTitle": "Abschließen erfordert keine Admin-PIN",
        "clearUnprotectedDesc": "Vorfälle können über dieses Panel abgeschlossen werden, ohne eine Admin-PIN einzugeben.",
        "sourcesReadyTitle": "Notfallquellen konfiguriert",
        "sourcesReadyDesc": "Mindestens ein dedizierter Sensor oder eine Hardware-Quelle kann Vorfälle anlegen.",
        "sourcesMissingTitle": "Keine Notfallquellen konfiguriert",
        "sourcesMissingDesc": "Das ist in Ordnung, wenn du nur Notfall-PINs oder Kartengesten verwendest.",
        "warningBadgeOne": "1 Punkt",
        "warningBadgeMany": "{{count}} Punkte",
        "warningBadgeMany_one": "{{count}} Punkt",
        "summaryWarningOne": "1 Punkt sollte geprüft werden, bevor man sich darauf verlässt."
      },
      "testing": {
        "title": "Tests und Zustellvorschau",
        "summary": "Zeige vorab, wer benachrichtigt wird, und sende gezielte Testvorfälle.",
        "description": "Nutze das, bevor du dich auf SOS / Nötigung verlässt. Tests erzeugen Prüfprotokoll-Einträge, sind aber als Tests aus dem Konfigurationspanel gekennzeichnet.",
        "severity": "Schweregrad",
        "targets": "Wird benachrichtigen",
        "repeat": "Wiederholungsregel",
        "lastTest": "Letzter Test",
        "noLastTest": "Noch kein Testvorfall gesendet",
        "lastTestBadge": "Getestet",
        "noTestBadge": "Nicht getestet",
        "noTargets": "Keine Ziele ausgewählt",
        "moreTargets": "+ {{count}} weitere",
        "moreTargets_one": "+ {{count}} weiteres",
        "deliveryTitle": "Zustellverhalten der Geräte",
        "deliveryDesc": "SOS / Nötigung nutzt die vorhandene Benachrichtigungs-Engine, einschließlich der Einstellungen je Gerät für Ton, Vibration, Sprache und Lautstärke-Überschreibung.",
        "confirm": "Dadurch werden echte Benachrichtigungen an alle gesendet, die SOS-/Nötigungsvorfälle erhalten, und ein Testvorfall wird angelegt. Schließe ihn ab, wenn du fertig bist.",
        "send": "Test senden"
      },
      "escalation": {
        "summary": "Die Eskalation für SOS / Nötigung wird unter Benachrichtigungen konfiguriert. Sie läuft nur, wenn ein Vorfall nach der Eskalationsverzögerung noch aktiv ist.",
        "openSettings": "Eskalationseinstellungen öffnen"
      },
      "acknowledgement": {
        "title": "Verhalten bei Bestätigung",
        "description": "Die Bestätigung hält fest, dass der Vorfall gesehen wurde. Sie schließt den Notfall nicht von selbst ab.",
        "stopReminders": "Bestätigung beendet wiederholte Erinnerungen",
        "stopRemindersHelp": "Standardmäßig an. Der Vorfall bleibt aktiv, aber nach der Bestätigung enden die Erinnerungen.",
        "stopEscalation": "Bestätigung beendet die Eskalation",
        "stopEscalationHelp": "Standardmäßig aus. Lass die Eskalation aktiv, außer dein Ablauf behandelt eine Bestätigung als ausreichend, um die Eskalation zu beenden.",
        "sendConfirmation": "Bestätigungsrückmeldung senden",
        "sendConfirmationHelp": "Sendet eine Ergebnisbestätigung an das Gerät zurück, das den Vorfall bestätigt hat, wenn interaktive Bestätigungen aktiviert sind.",
        "requirePin": "PIN zum Bestätigen verlangen",
        "requirePinHelp": "Wenn aktiviert, verlangt das Bestätigen über diese Zentrale eine Admin-PIN oder eine aktivierte SOS-Vorfall-Kontroll-PIN."
      },
      "recipients": {
        "title": "Wer benachrichtigt wird",
        "noOneElse": "Niemand sonst würde benachrichtigt. Füge ein weiteres Telefon oder eine weitere Person hinzu.",
        "noOneElseHelp": "Du kannst trotzdem speichern. Ein Ein-Personen-Haushalt kann sich auf Sirenen oder Automatisierungen verlassen.",
        "affected": "Betrifft: {{ways}}",
        "checking": "Es wird geprüft, wer benachrichtigt würde …",
        "unavailable": "Es konnte nicht geprüft werden, wer benachrichtigt würde.",
        "unavailableHelp": "Das bestätigt nicht, dass jemand benachrichtigt würde.",
        "nobodyElse": "Niemand sonst",
        "viaEscalation": "{{name}} (später, falls nicht abgeschlossen)",
        "noWays": "Es ist noch keine Möglichkeit aktiviert, SOS zu starten.",
        "phoneWay": "SOS-Taste an {{name}}",
        "pill": "Empfänger prüfen",
        "personNoPhone": "{{name}} hat kein Handy, das Alarmmeldungen empfangen kann.",
        "personDisabled": "{{name}} ist deaktiviert oder existiert nicht mehr."
      },
      "guide": {
        "howItEnds": "Um einen Vorfall zu beenden, gib an einem Wandpanel oder Tastenfeld eine normale PIN ein, auch wenn der Alarm bereits Unscharf anzeigt.",
        "open": "Geführte Einrichtung",
        "stepOf": "Schritt {{step}} von {{total}}: {{title}}",
        "stepStart": "Wie es startet",
        "stepAction": "Was es bewirkt",
        "stepWho": "Wer benachrichtigt wird",
        "stepTest": "Sicherer Test",
        "testHelp": "Das sendet eine Testmeldung an diese Telefone. Keine Sirene, kein Alarm und kein Vorfall.",
        "testSend": "Test senden",
        "checkReceipts": "Empfangsbestätigungen prüfen",
        "sent": "Gesendet",
        "received": "Empfangen",
        "unknown": "Nicht bestätigt",
        "failed": "Nicht empfangen",
        "cooldown": "Warte ein paar Sekunden und versuche es dann erneut.",
        "testFailed": "Der Test konnte nicht gesendet werden."
      }
    },
    "setupWizard": {
      "title": "Geführte Alarm-Einrichtung",
      "description": "Konfiguriere Benutzer, Zonen, Modi, Benachrichtigungsziele, Telefone mit der RUBISE App, SOS, Geräte/Kameras und eine Sensor-Übersicht – die vollständigen Tabs sind jeweils einen Klick entfernt.",
      "loading": "Einrichtungsstatus wird geladen …",
      "exit": "Schließen",
      "back": "Zurück",
      "next": "Weiter",
      "skip": "Vorerst überspringen",
      "finish": "Einrichtungsprüfung abschließen",
      "notCompleted": "Der Einrichtungsassistent wurde noch nicht abgeschlossen.",
      "lastCompleted": "Zuletzt abgeschlossen: {{time}}",
      "stepProgress": "Schritt {{current}} von {{total}}",
      "testResult": "{{status}} um {{time}}",
      "overviewPrompt": {
        "title": "Geführte Alarm-Einrichtung abschließen",
        "description": "Ein kurzer Assistent prüft Benutzer, Zonen, Scharf-Modi, Benachrichtigungen, Telefone mit der RUBISE App, SOS / Nötigung, den Verlauf, Geräte/Kameras und wie Sensoren hinzugefügt werden.",
        "start": "Geführte Einrichtung starten",
        "dismiss": "Ausblenden"
      },
      "status": {
        "ready": "Bereit",
        "warning": "Prüfung nötig",
        "missing": "Fehlt",
        "optional": "Optional",
        "skipped": "Übersprungen"
      },
      "overall": {
        "ready": {
          "title": "Die Einrichtung sieht bereit aus",
          "description": "Die erforderlichen Prüfungen der Alarm-Einrichtung wurden bestanden. Optionale Punkte kannst du später noch verfeinern."
        },
        "warning": {
          "title": "Die Einrichtung ist mit offenen Prüfpunkten nutzbar",
          "description": "Es fehlt kein erforderlicher Einrichtungspunkt, aber ein oder mehrere Bereiche sollten getestet oder geprüft werden, bevor du dich auf das System verlässt."
        },
        "missing": {
          "title": "Die Einrichtung braucht noch erforderliche Punkte",
          "description": "Vervollständige die fehlenden Punkte, bevor du dich für den Schutz auf RUBISE Home Alarm verlässt."
        }
      },
      "steps": {
        "users": {
          "short": "Benutzer",
          "title": "Benutzer und PINs",
          "description": "Stelle sicher, dass mindestens ein aktivierter Admin den Alarm verwalten und wiederherstellen kann.",
          "helper": "Lege einen Admin-Benutzer mit einer PIN oder unterstützten Zugangsdaten an. PIN-Werte werden über dieselben sicheren Benutzer-APIs wie im Tab „Benutzer“ geschrieben."
        },
        "zones": {
          "short": "Zonen",
          "title": "Alarmzonen",
          "description": "Lege die normalen Alarmbereiche an, zu denen Sensoren gehören.",
          "helper": "Verwende Zonen für echte Alarmabdeckung. Bereiche nur für Meldungen und nur für SOS bleiben von der normalen Alarmauslösung getrennt."
        },
        "sensors": {
          "short": "Sensoren",
          "title": "Sensoren",
          "description": "Prüfe verwaltete Sensoren und weise aktivierte Sensoren normalen Alarmzonen zu.",
          "helper": "Sensoren werden im vollständigen Tab „Sensoren“ konfiguriert, damit Anlernen, Zuordnungen und Prüfwarteschlangen sichtbar bleiben."
        },
        "modes": {
          "short": "Modi",
          "title": "Scharf-Modi",
          "description": "Bestätige, dass „Zuhause scharf“ oder „Abwesend scharf“ mindestens eine normale Zone schützt.",
          "helper": "Prüfe, welche Zonen an jedem Scharf-Modus beteiligt sind. Der Assistent prüft nur die Bereitschaft; er schaltet den Alarm nicht scharf."
        },
        "notifications": {
          "short": "Ziele",
          "title": "Benachrichtigungsziele",
          "description": "Konfiguriere mindestens ein aktiviertes Benachrichtigungsgerät oder eine Gruppe (Notify-Dienste von Home Assistant, HTML5 oder andere Ziele).",
          "helper": "Nutze diesen Schritt für allgemeine Benachrichtigungsdienste und Gruppen. Telefone mit der RUBISE App richtest du im nächsten Schritt unter „Geräte“ ein."
        },
        "notification_test": {
          "short": "Test",
          "title": "Test der Benachrichtigungszustellung",
          "description": "Sende eine ungefährliche Test-Benachrichtigung, um zu bestätigen, dass die Zustellung funktioniert.",
          "helper": "Dabei wird nur eine Testnachricht gesendet. Sie löst weder den Alarm noch SOS / Nötigung, Sensor-Meldungen oder Rezepte aus."
        },
        "history_card": {
          "short": "Verlauf/Karte",
          "title": "Verlauf und Smart-Alarm-Karte",
          "description": "Bestätige, dass du eine klare Bedienoberfläche für den Alltag und eine Möglichkeit zur Prüfung des Verlaufs hast.",
          "helper": "Die Übersicht ist ein Zustands-Dashboard. Die Smart-Alarm-Karte ist die Bedienoberfläche, und der Verlauf ist das detaillierte Ereignisprotokoll."
        },
        "review": {
          "short": "Prüfung",
          "title": "Bereitschaftsprüfung",
          "description": "Prüfe die Einrichtungsübersicht und schließe den Assistenten ab.",
          "helper": "Der Abschluss des Assistenten speichert einen Bereitschafts-Snapshot für die Oberfläche. Er ändert weder den Alarmstatus noch das Verhalten."
        },
        "welcome": {
          "short": "Start",
          "title": "Willkommen",
          "description": "Beginne mit dem Wesentlichen und halte die erweiterte Konfiguration nur einen Klick entfernt.",
          "helper": "Nutze diesen Assistenten für die Ersteinrichtung. Öffne die vollständigen Tabs, wann immer du detailliert feinjustieren willst."
        },
        "sos": {
          "short": "SOS",
          "title": "SOS / Nötigung",
          "description": "Prüfe Notfall-PINs, stille Nötigung, Panikverhalten und Benachrichtigungsziele.",
          "helper": "SOS / Nötigung ist optional, aber das Notfallverhalten sollte bewusst festgelegt sein, bevor sich jemand darauf verlässt."
        },
        "mobile": {
          "short": "Telefone",
          "title": "RUBISE App / mobile Telefone",
          "description": "Registriere Companion-Telefone, damit sie zu Benachrichtigungszielen werden und später sichere Telefonaktionen freischalten können.",
          "helper": "Telefone werden unter Geräte → Benachrichtigungsgeräte erfasst. Dieser Schritt konfiguriert nicht den Cloud-App-Check."
        },
        "devices": {
          "short": "Geräte",
          "title": "Geräte und Kameras",
          "description": "Nutze die Geräte-Zentrale für Telefone, Kameras, Alarmaktionen, Ereignisquellen und Lebenszyklus-Werkzeuge.",
          "helper": "Hier erfasste Kameras erzeugen verwaltete Kamerasensoren, die du später unter „Sensoren“ oder „Zonen“ zuweisen kannst."
        },
        "sensors_guide": {
          "short": "Sensor-Karte",
          "title": "Wie Sensoren zu RUBISE kommen",
          "description": "Sensoren leben im Tab „Sensoren“. RF Bridge, MQTT-Manager, ESPHome-Manager und Kameras speisen diese Registrierung jeweils anders.",
          "helper": "Dieser Schritt erklärt die Übersicht. Er lernt keine Hardware an und bearbeitet keine Sensoreinträge."
        }
      },
      "actions": {
        "openUsers": "Benutzer öffnen",
        "openZones": "Zonen öffnen",
        "openSensors": "Sensoren öffnen",
        "openRfBridge": "RF Bridge öffnen",
        "openModes": "Modi öffnen",
        "openNotifications": "Benachrichtigungen öffnen",
        "sendTestNotification": "Test-Benachrichtigung senden",
        "openRecipes": "Rezepte öffnen",
        "openAlarmCard": "Alarmkarte öffnen",
        "openHistory": "Verlauf öffnen",
        "openOverview": "Übersicht öffnen",
        "openDevices": "Geräte öffnen",
        "saveUser": "Benutzer speichern",
        "updateUser": "Benutzer aktualisieren",
        "saveZone": "Zone speichern",
        "saveMode": "Modus speichern",
        "saveNotifyTarget": "Ziel speichern",
        "saveNotificationGroup": "Gruppe speichern",
        "saveHistoryCard": "Verlaufs- und Karteneinstellungen speichern",
        "openSos": "SOS / Nötigung öffnen",
        "saveSos": "SOS-/Nötigungs-Grundlagen speichern",
        "openTab": "Tab öffnen",
        "markReviewed": "Als geprüft markieren",
        "openMqttManager": "MQTT-Manager öffnen",
        "openEsphomeManager": "ESPHome-Manager öffnen",
        "openMobileDevices": "Geräte (Telefone) öffnen",
        "openCameras": "Kameras öffnen",
        "openAlarmActions": "Alarmaktionen öffnen"
      },
      "fields": {
        "testTarget": "Testziel",
        "severity": "Schweregrad des Tests",
        "userToEdit": "Zu bearbeitender Benutzer",
        "createNewUser": "Neuen Benutzer anlegen",
        "userName": "Benutzername",
        "role": "Rolle",
        "userEnabled": "Benutzer aktiviert",
        "pin": "PIN",
        "confirmPin": "PIN bestätigen",
        "adminPin": "Admin-PIN",
        "zoneToEdit": "Zu bearbeitende Zone",
        "createNewZone": "Neue Zone anlegen",
        "zoneName": "Zonenname",
        "zoneSensors": "Sensoren in dieser Zone",
        "sensorToEdit": "Zu bearbeitender Sensor",
        "createNewSensor": "Neuen Sensor anlegen",
        "sensorSource": "Sensorquelle",
        "sensorId": "Sensor-ID",
        "sensorIdHelper": "Verwende eine stabile ID in Kleinbuchstaben wie entry_door.",
        "sensorName": "Sensorname",
        "sensorType": "Sensortyp",
        "zone": "Zone",
        "noZone": "Noch keine Zone",
        "recommendedHaSensor": "Empfohlener Sensor aus Home Assistant",
        "chooseHaSensor": "Sensor aus Home Assistant wählen",
        "entityId": "Entitäts-ID",
        "mqttTopic": "MQTT-Topic",
        "mqttTopicHelper": "Verwende das Topic je Sensor, das den Status dieses Sensors veröffentlicht.",
        "sensorEnabled": "Sensor aktiviert",
        "armMode": "Scharf-Modus",
        "modeLabel": "Modusbezeichnung",
        "triggerType": "Auslöseart",
        "exitDelay": "Ausgangsverzögerung",
        "entryDelay": "Eingangsverzögerung",
        "modeEnabled": "Modus aktiviert",
        "activeZones": "Aktive Zonen",
        "notificationsEnabled": "Benachrichtigungen aktiviert",
        "notifyService": "Benachrichtigungsdienst",
        "notifyServiceHelper": "Beispiel: notify.mobile_app_pixel_9",
        "notifyName": "Zielname",
        "notificationLanguage": "Sprache der Benachrichtigung",
        "targetEnabled": "Ziel aktiviert",
        "groupName": "Gruppenname",
        "actionType": "Aktionstyp",
        "actionName": "Name des Aktionsziels",
        "actionEntityId": "Entitäts-ID der Aktion",
        "eventType": "Ereignistyp",
        "eventDataJson": "Ereignisdaten (JSON)",
        "actionTarget": "Aktionsziel",
        "testAction": "Aktion testen",
        "historyPanel": "Verlaufsbereich aktivieren",
        "cardResourceUrl": "Ressourcen-URL der Smart-Alarm-Karte",
        "sosEnabled": "SOS / Nötigung aktivieren",
        "defaultDuressBehavior": "Standardverhalten bei Nötigung",
        "defaultSosBehavior": "Standardverhalten bei SOS"
      },
      "empty": {
        "noNotificationTargets": "Keine aktivierten Benachrichtigungsziele",
        "noneYet": "Noch keine",
        "noSensors": "Noch keine verwalteten Sensoren",
        "noZones": "Noch keine normalen Zonen",
        "noActionTargets": "Noch keine Aktionsziele"
      },
      "errors": {
        "loadFailed": "Der Status der geführten Einrichtung konnte nicht geladen werden.",
        "saveFailed": "Der Fortschritt der geführten Einrichtung konnte nicht gespeichert werden.",
        "testFailed": "Der Einrichtungstest konnte nicht gesendet werden.",
        "nameRequired": "Name ist erforderlich.",
        "pinRequired": "PIN ist erforderlich.",
        "pinMismatch": "Die PIN-Eingaben stimmen nicht überein.",
        "adminPinRequired": "Admin-PIN ist erforderlich.",
        "userRequired": "Wähle zuerst einen Benutzer aus.",
        "zoneNameRequired": "Zonenname ist erforderlich.",
        "sensorIdRequired": "Sensor-ID ist erforderlich.",
        "sensorIdFormat": "Die Sensor-ID darf Buchstaben, Ziffern, Unterstriche und Bindestriche enthalten.",
        "sensorNameRequired": "Sensorname ist erforderlich.",
        "entityRequired": "Entitäts-ID ist erforderlich.",
        "topicRequired": "MQTT-Thema ist erforderlich.",
        "notifyServiceRequired": "Notify-Dienst ist erforderlich.",
        "groupNameRequired": "Gruppenname ist erforderlich.",
        "eventTypeRequired": "Ereignistyp ist erforderlich.",
        "jsonRequired": "Die Ereignisdaten müssen gültiges JSON sein. Verwende {}, wenn keine Daten nötig sind.",
        "actionTargetRequired": "Wähle zuerst ein Aktionsziel aus."
      },
      "metrics": {
        "users": "Benutzer",
        "admins": "Admins",
        "admin_credentials": "Admin-Zugangsdaten",
        "normal_zones": "Normale Zonen",
        "managed": "Verwaltet",
        "enabled": "Aktiviert",
        "assigned_enabled": "Zugewiesen, aktiviert",
        "unassigned_enabled": "Nicht zugewiesen, aktiviert",
        "rf_bridge_paired": "RF angelernt",
        "armed_home_sensors": "Sensoren für Scharf (Zuhause)",
        "armed_away_sensors": "Sensoren für Scharf (Abwesend)",
        "notifications_enabled": "Benachrichtigungen aktiviert",
        "enabled_devices": "Aktivierte Geräte",
        "groups": "Gruppen",
        "unavailable": "Nicht verfügbar",
        "ok": "Ergebnis",
        "target_type": "Zieltyp",
        "target_id": "Ziel",
        "sent_devices": "Gesendete Geräte",
        "tested_at": "Getestet um",
        "alarm_reactions": "Alarm-Reaktionen",
        "action_targets": "Aktionsziele",
        "last_test": "Letzter Test",
        "history_enabled": "Verlauf aktiviert",
        "smart_card_ready": "Smart-Karte bereit",
        "skipped": "Übersprungen",
        "execution": "Ausführung",
        "message": "Nachricht",
        "enabled_modes": "Aktivierte Modi",
        "armed_home_zones": "Zonen für Scharf (Zuhause)",
        "armed_away_zones": "Zonen für Scharf (Abwesend)",
        "sos_enabled": "SOS aktiviert",
        "duress_pin_enabled": "Nötigungs-PIN",
        "sos_pin_enabled": "SOS-PIN",
        "companion_devices": "Companion-Telefone",
        "pending_registrations": "Ausstehende Registrierungen",
        "active_registrations": "Aktive Registrierungen",
        "managed_cameras": "Verwaltete Kameras",
        "cameras": "Kameras",
        "devices_reviewed": "Geprüfte Geräte",
        "enabled_managed": "Aktivierte Sensoren"
      },
      "readiness": {
        "ready": "Die aktuelle Konfiguration besteht diese Prüfung.",
        "warning": "Dieser Bereich ist nutzbar, sollte aber geprüft oder getestet werden.",
        "missing": "Dieser erforderliche Bereich muss noch eingerichtet werden, bevor du dich auf den Alarm verlässt.",
        "optional": "Dieser Schritt ist für reine Benachrichtigungs- oder manuelle Setups optional.",
        "skipped": "Du hast entschieden, diesen Schritt vorerst zu überspringen."
      },
      "saved": "Gespeichert. Die geführte Einrichtung hat die Bereitschaftsprüfungen aktualisiert.",
      "welcome": {
        "title": "RUBISE Home Alarm einrichten, ohne den Assistenten zu verlassen",
        "description": "Dieser Assistent legt die wichtigsten Benutzer, Zonen, Modi, Benachrichtigungsziele, den Weg für Telefone mit der RUBISE App, die Prüfung von SOS / Nötigung, Verlaufseinstellungen, Hinweise zu Geräten/Kameras und eine Sensor-Orientierung an, die vom Rest des Panels genutzt werden.",
        "principle": "Der Assistent schreibt in dieselbe Konfiguration wie die normalen Tabs. Nur den Einrichtungsfortschritt speichert er getrennt."
      },
      "lists": {
        "users": "Benutzer",
        "zones": "Zonen",
        "sensors": "Sensoren",
        "notificationTargets": "Benachrichtigungsziele",
        "actionTargets": "Aktionsziele",
        "credentials": "Metadaten zum Neukoppeln von Zugangsdaten",
        "companionTargets": "Companion-Ziele der RUBISE App",
        "cameras": "Verwaltete Kameras"
      },
      "direct": {
        "users": {
          "title": "Benutzer anlegen oder bearbeiten",
          "enabledHelp": "Deaktivierte Benutzer bleiben gespeichert, können den Alarm aber nicht bedienen.",
          "adminPinHelp": "Erforderlich, wenn bestehende geschützte Einstellungen eine Admin-Bestätigung erfordern.",
          "firstAdminHelp": "Es existiert noch kein RUBISE-Admin, daher kannst du den ersten Admin ohne vorhandene Admin-PIN anlegen. Admin-Profile können jede Einstellung ändern und die Konfiguration über die App öffnen. Weise für den Alltag ein Benutzerprofil zu."
        },
        "zones": {
          "title": "Normale Alarmzone anlegen oder bearbeiten",
          "templates": {
            "entrance": "Eingang",
            "garage": "Garage",
            "interior": "Innenbereich",
            "outdoor": "Außenbereich",
            "perimeter": "Außenhaut"
          }
        },
        "sensors": {
          "title": "Verwalteten Sensor anlegen oder bearbeiten",
          "enabledHelp": "Deaktivierte Sensoren bleiben gespeichert, sind aber an keinem Scharf-Modus beteiligt.",
          "rfHelp": "Das RF-Anlernen erfolgt im Tab „RF Bridge“, damit Anlerndetails bei der Prüfung nicht verloren gehen."
        },
        "modes": {
          "title": "Normalen Scharf-Modus konfigurieren",
          "enabledHelp": "Deaktivierte Modi bleiben gespeichert, stehen aber nicht als normale Scharf-Aktionen zur Verfügung.",
          "advancedTitle": "Modusabdeckung",
          "advancedHelp": "Wähle, welche Zonen dieser Modus schützt. Ein- und Ausgangsverzögerungen werden in Sekunden angegeben."
        },
        "notifications": {
          "explanation": "Lege ein aktiviertes Benachrichtigungsziel oder eine Gruppe an, damit Alarmereignisse Personen erreichen können.",
          "enabledHelp": "Wenn du Benachrichtigungen ausschaltest, bleiben die Ziele gespeichert, aber die normale Zustellung stoppt.",
          "targetTitle": "Benachrichtigungsdienst oder allgemeines Ziel hinzufügen",
          "targetEnabledHelp": "Deaktivierte Ziele bleiben gespeichert, werden aber nicht für die Zustellung verwendet.",
          "groupTitle": "Benachrichtigungsgruppe hinzufügen",
          "groupsExisting": "Vorhandene Gruppen sind unter Benachrichtigungen > Gruppen aufgeführt.",
          "groupsEmpty": "Es sind noch keine Benachrichtigungsgruppen konfiguriert."
        },
        "actions": {
          "title": "Sicheres Aktionsziel hinzufügen",
          "entityHelp": "Verwende eine steuerbare Entität aus Home Assistant wie light.hall, switch.siren, scene.night oder script.alert."
        },
        "history": {
          "explanation": "Aktiviere den Verlauf und stelle sicher, dass die Ressource der Smart-Alarm-Karte für Dashboards verfügbar ist.",
          "historyHelp": "Der Verlauf speichert das detaillierte Ereignisprotokoll, das für Prüfung und Fehlersuche verwendet wird.",
          "cardHelp": "Verwende die URL der installierten Ressource der Smart-Alarm-Karte, es sei denn, du hostest die Karte anderswo."
        },
        "mobile": {
          "explanation": "Die RUBISE App registriert sich unter Geräte → Benachrichtigungsgeräte. Nach der Verknüpfung wird das Telefon zu einem Benachrichtigungsziel und kann nach den Bereitschaftsprüfungen der Einrichtung später sichere Telefonaktionen freischalten.",
          "statusTitle": "Status der Telefonregistrierung",
          "empty": "Es sind noch keine Companion-Benachrichtigungsziele der RUBISE App verknüpft.",
          "pendingHelp": "{{count}} ausstehende Registrierungen warten unter „Geräte“ auf die Einrichtung durch einen Admin.",
          "pendingHelp_one": "{{count}} ausstehende Registrierung wartet unter „Geräte“ auf die Einrichtung durch einen Admin.",
          "helper": "Erlaube beim Benutzer bei Bedarf die Registrierung persönlicher Telefone und schließe dann die ausstehende Registrierung unter Geräte → Benachrichtigungsgeräte ab."
        },
        "devices": {
          "explanation": "„Geräte“ ist die Zentrale für Telefone, Kameras, Alarmaktionen, Ereignisquellen und Lebenszyklus-Werkzeuge. Aufwendige Erfassungen bleiben in diesem Tab.",
          "hubTitle": "Geräte-Zentrale",
          "hubBody": "Nutze „Benachrichtigungsgeräte“ für Telefone mit der RUBISE App, „Kameras“ für Erkennungsquellen, „Alarmaktionen“ für Sirenen/Lichter/Skripte und „Ereignisquellen“ für eigene Eingänge.",
          "camerasTitle": "Kameras",
          "camerasBody": "Erfasse Kameras von Home Assistant oder ONVIF, aktiviere Erkennungskanäle (zum Beispiel „Person“) und weise die entstandenen Kamerasensoren dann unter „Sensoren“ oder „Zonen“ zu.",
          "camerasEmpty": "Noch keine verwalteten Kameras."
        },
        "sensorsGuide": {
          "title": "Sensoren hinzufügen",
          "description": "Die Alarmanlage reagiert nur auf Sensoren, die du hinzufügst. Wähle, woher deine kommen.",
          "pathsTitle": "Woher Sensoren kommen",
          "assignReminder": "Sind die Sensoren vorhanden, weise sie Zonen zu und bestätige, dass „Zuhause scharf“ / „Abwesend scharf“ diese Zonen abdeckt.",
          "paths": {
            "sensors": {
              "title": "Tab „Sensoren“",
              "body": "Füge Binärsensoren aus Home Assistant und andere Entitäten hinzu, prüfe nicht verwaltete Kandidaten und bearbeite Details verwalteter Sensoren."
            },
            "rf_bridge": {
              "title": "RF Bridge",
              "body": "Lerne hier RF-Sensoren an. Angelernte Geräte erscheinen im Tab „Sensoren“ als verwaltete RF-Sensoren."
            },
            "mqtt_manager": {
              "title": "MQTT-Manager",
              "body": "Aktiviere MQTT-Zuordnungen und die Erkennung. Zugeordnete Topics werden zu verwalteten MQTT-Sensoren."
            },
            "esphome_manager": {
              "title": "ESPHome-Manager",
              "body": "Baue und verwalte Tastenfelder, Panels und Leser für Zugangsdaten. Dieser Weg betrifft eher Hardware und Steuerung als Tür-/Fenstersensoren."
            },
            "cameras": {
              "title": "Geräte → Kameras",
              "body": "Kameraerkennungskanäle erzeugen verwaltete Kamerasensoren, die nach der Zuweisung auslösen oder melden können."
            }
          }
        }
      },
      "sensorSources": {
        "custom": "Manueller/benutzerdefinierter Sensor",
        "mqtt": "MQTT-Statusthema",
        "ha_entity": "Binärsensor aus Home Assistant"
      },
      "actionTypes": {
        "light": "Licht",
        "switch": "Schalter",
        "siren": "Sirene",
        "scene": "Szene",
        "script": "Skript",
        "helper": "Helfer",
        "custom_event": "Eigenes Ereignis"
      },
      "testActions": {
        "turnOn": "Einschalten",
        "turnOff": "Ausschalten",
        "toggle": "Umschalten"
      },
      "sos": {
        "explanation": "SOS / Nötigung behandelt reine Notfallsignale. Nötigung ist für verdeckte, erzwungene Unscharfschaltungen; SOS für ausdrückliche Panik- oder Hilfe-sofort-Abläufe.",
        "enabledHelp": "Erlaubt Notfall-PINs, konfigurierten Quellen, Kartengesten und Hardware-Panels, SOS-/Nötigungs-Vorfälle zu erzeugen.",
        "duressPinHelp": "Standard-Nötigungs-PIN: {{pin}}. Verwende sie, wenn dich jemand zum Unscharfschalten zwingt; vertrauenswürdige Kontakte können still benachrichtigt werden.",
        "sosPinHelp": "Standard-SOS-PIN: {{pin}}. Verwende sie für die ausdrückliche Notfallaktivierung, lauten Panikalarm, nur Vorfallprotokollierung oder das Auslösen des Alarms, je nach Verhalten.",
        "defaultPinWarning": "Standard-Notfall-PINs sind leicht zu erraten. Ändere beide PINs, bevor du dich auf den Modus SOS / Nötigung verlässt, oder erlaube die Standards ausdrücklich für Tests.",
        "adminPinHelp": "Erforderlich, weil die Einstellungen für SOS / Nötigung sicherheitsrelevant sind.",
        "behaviorGuide": "Verhaltensleitfaden",
        "targetsConfigured": "Für SOS / Nötigung sind {{groups}} Benachrichtigungsgruppe(n) und {{devices}} direkte(s) Gerät(e) ausgewählt.",
        "inheritsNotificationTargets": "Es sind noch keine eigenen Ziele für SOS / Nötigung ausgewählt. Es kann weiterhin die vorhandenen Einstellungen zur Benachrichtigungszustellung nutzen; {{count}} aktivierte Benachrichtigungsziele sind verfügbar.",
        "inheritsNotificationTargets_one": "Es sind noch keine eigenen Ziele für SOS / Nötigung ausgewählt. Es kann weiterhin die vorhandenen Einstellungen zur Benachrichtigungszustellung nutzen; {{count}} aktiviertes Benachrichtigungsziel ist verfügbar.",
        "noNotificationTargets": "Es sind noch keine aktivierten Benachrichtigungsziele konfiguriert. Füge ein Benachrichtigungsziel hinzu, bevor du dich auf SOS-/Nötigungs-Meldungen verlässt."
      },
      "review": {
        "coreTitle": "Zusammenfassung der Grundeinrichtung",
        "optionalTitle": "Optionale erweiterte Bereiche",
        "optionalDescription": "Diese Tabs sind nützlich, aber nicht erforderlich, um die Ersteinrichtung abzuschließen. Öffne sie, wenn deine Einrichtung eine genauere Abstimmung braucht.",
        "tabGuideTitle": "Was jeder Tab macht",
        "tabGuideDescription": "Nutze diese schnelle Karte, wenn du wissen willst, wohin eine Einstellung gehört.",
        "status": {
          "configured": "Konfiguriert",
          "reviewed": "Geprüft",
          "notReviewed": "Nicht geprüft",
          "available": "Verfügbar",
          "disabled": "Deaktiviert"
        },
        "optionalDetails": {
          "configured": "In diesem Bereich ist eine Konfiguration vorhanden.",
          "notConfigured": "Noch keine Einrichtung gefunden; prüfe nur, wenn du diese Funktion brauchst.",
          "available": "Für eine spätere Konfiguration verfügbar.",
          "disabled": "Die Funktion ist deaktiviert oder nicht verfügbar."
        },
        "tabs": {
          "overview": {
            "title": "Übersicht",
            "description": "Zustands-Dashboard, Bereitschaftsübersicht, Punkte mit Handlungsbedarf, letzte Aktivität und Verknüpfungen."
          },
          "users": {
            "title": "Benutzer",
            "description": "Personen, Admin-PINs, Zugangsdaten, PIN-Sperre und Kontozugang."
          },
          "modes": {
            "title": "Modi",
            "description": "Zuhause scharf, Abwesend scharf, Nacht, Urlaub, Verzögerungen und Zonenbeteiligung."
          },
          "zones": {
            "title": "Zonen",
            "description": "Benannte Alarmbereiche wie Eingang, Außenhaut, Innenbereich, Garage oder Außenbereich."
          },
          "sensors": {
            "title": "Sensoren",
            "description": "Register der verwalteten Alarmsensoren. HA-Entitäten können hier hinzugefügt werden; RF, MQTT, ESPHome und Kameras speisen diese Liste jeweils."
          },
          "sensor_alerts": {
            "title": "Sensor-Meldungen",
            "description": "Regeln nur für Meldungen, die benachrichtigen, ohne den Hauptalarmstatus zu ändern."
          },
          "sos": {
            "title": "SOS / Nötigung",
            "description": "Stille Nötigung, Panikverhalten, Notfall-PINs, Quellen, Vorfälle und Tests."
          },
          "notifications": {
            "title": "Benachrichtigungen",
            "description": "Benachrichtigungsgeräte, Gruppen, Regeln, Eskalation, Erinnerungen und Nachrichtenvorlagen."
          },
          "recipes": {
            "title": "Rezepte",
            "description": "Alarm-Reaktionen, geplante Aktionen, Urlaubszeitpläne und Verknüpfungen zum Alarm-Zeitplaner."
          },
          "devices": {
            "title": "Geräte",
            "description": "Benachrichtigungsgeräte (Telefone mit der RUBISE App), Kameras, Alarmsensoren, Alarmaktionen, Ereignisquellen und Lebenszyklus-Werkzeuge."
          },
          "mqtt_manager": {
            "title": "MQTT-Manager",
            "description": "Optionales MQTT-Publishing, Befehle, Erkennung und MQTT-gesteuerte Sensoren."
          },
          "rf_bridge": {
            "title": "RF Bridge",
            "description": "Integriertes RF-Anlernen, Sensor-Erkennung, Prüfwarteschlangen, Diagnose sowie Import/Export."
          },
          "esphome_manager": {
            "title": "ESPHome-Manager",
            "description": "Erzeugte ESPHome-Alarmzentralen, Tastenfeld-Aktionen, Zentralen und Gerätestatus."
          },
          "alarm_card": {
            "title": "Alarm-Karte",
            "description": "Einrichtung der Smart-Alarm-Karte, Ressourcen, Dashboard-Verhalten und visuelle Kartenoptionen."
          },
          "system": {
            "title": "System",
            "description": "Globale Konfiguration, Sicherung/Wiederherstellung, Prüfprotokoll, geführte Einrichtung und Wartungswerkzeuge."
          }
        }
      }
    },
    "configLock": {
      "status": {
        "enabled": "Aktiviert",
        "disabled": "Deaktiviert",
        "passwordSet": "Admin-PIN oder Konfigurationspasswort",
        "adminPinOnly": "Nur Admin-PIN"
      },
      "dialog": {
        "title": "Konfigurationsänderung autorisieren",
        "description": "Die Konfigurationssperre ist aktiviert. Gib eine Admin-PIN oder das Passwort der Konfigurationssperre ein, um diese eine Änderung anzuwenden.",
        "placeholder": "Admin-PIN oder Passwort der Konfigurationssperre",
        "authorize": "Änderung autorisieren",
        "invalidSecret": "Diese Admin-PIN oder dieses Passwort der Konfigurationssperre wurde nicht akzeptiert.",
        "lockedOut": "Konfigurationsänderungen sind nach fehlgeschlagenen Versuchen für {{seconds}} Sekunden gesperrt."
      },
      "system": {
        "title": "Konfigurationssperre",
        "heading": "Für jede Konfigurationsänderung eine Autorisierung verlangen",
        "description": "Wenn aktiviert, bleibt das Panel sichtbar, aber jedes Speichern, Löschen, jede Anlern-Genehmigung, jeder Import, jedes Zurücksetzen und jede Änderung der Einrichtung erfordert eine Admin-PIN oder das Passwort der Konfigurationssperre. Eine Sitzung wird dadurch nicht entsperrt.",
        "passwordStatus": "Autorisierungsmethode",
        "lastAuthorized": "Zuletzt autorisierte Änderung",
        "lockoutUntil": "Konfigurationsänderungen sind nach fehlgeschlagenen Autorisierungsversuchen bis {{time}} gesperrt.",
        "noAuthorizer": "Lege eine aktivierte Admin-PIN an oder setze ein Passwort der Konfigurationssperre, bevor du sie aktivierst.",
        "enable": "Konfigurationssperre aktivieren",
        "disable": "Konfigurationssperre deaktivieren",
        "setPassword": "Konfigurationspasswort festlegen",
        "changePassword": "Konfigurationspasswort ändern",
        "adminPin": "Admin-PIN",
        "password": "Konfigurationspasswort",
        "confirmPassword": "Passwort bestätigen",
        "editor": {
          "enable": "Gib eine Admin-PIN ein. Du kannst außerdem ein Passwort der Konfigurationssperre für künftige Änderungen festlegen.",
          "disable": "Gib eine Admin-PIN ein, um die Konfigurationssperre zu deaktivieren. Das optionale Konfigurationspasswort allein kann sie nicht deaktivieren.",
          "change_password": "Gib eine Admin-PIN ein und lege dann ein neues Passwort der Konfigurationssperre fest. Lass das Passwort leer, um nur die Admin-PIN zu verwenden."
        },
        "errors": {
          "adminPinRequired": "Gib eine Admin-PIN ein.",
          "passwordMismatch": "Die Passwortbestätigung stimmt nicht überein."
        }
      },
      "lockNow": "Jetzt sperren",
      "applyMine": "Meine anwenden",
      "useCurrent": "Aktuelle verwenden",
      "editHistory": "Letzte Änderungen",
      "editingUntil": "Bearbeitung entsperrt bis {{time}}",
      "runtimeDegraded": "Gespeichert; die Anwendung zur Laufzeit ist fehlgeschlagen.",
      "auditPending": "Änderung übernommen; die Aufzeichnung der Aktivität steht noch zur Wiederherstellung aus. Wiederhole den Vorgang nicht.",
      "setupCodeUnavailable": "Das Zurücksetzen ist bereits abgeschlossen. Der zugehörige Einrichtungscode kann nicht erneut angezeigt werden; starte bei Bedarf ein neues Zurücksetzen.",
      "saving": "Wird gespeichert …"
    },
    "backup": {
      "title": "Sicherung / Wiederherstellung",
      "heading": "Assistent für Sicherung / Wiederherstellung",
      "description": "Exportiere eine sichere Sicherung von RUBISE Home Alarm, prüfe eine importierte Sicherung, vergleiche sie mit diesem System und stelle ausgewählte Bereiche gezielt wieder her.",
      "safety": {
        "title": "Sicherheit",
        "summary": "Geheimnisse sind standardmäßig ausgeschlossen. Die Wiederherstellung erfordert eine Autorisierung der Konfigurationssperre, wenn diese aktiviert ist.",
        "blocked": "Blockiert: {{blockers}}.",
        "ready": "Bereit: Alarm und Sicherheitsabläufe sind im Leerlauf."
      },
      "actions": {
        "createBackup": "Sicherung erstellen",
        "importBackup": "Sicherung importieren / vergleichen",
        "download": "Sicherung herunterladen",
        "validate": "Sicherung prüfen",
        "compare": "Mit aktueller Einrichtung vergleichen",
        "previewRestore": "Vorschau der Wiederherstellung",
        "applyRestore": "Wiederherstellung anwenden"
      },
      "export": {
        "scope": "Umfang der Sicherung",
        "customSectionsHelp": "Wähle genau aus, welche Konfigurationsbereiche enthalten sein sollen.",
        "name": "Name der Sicherung",
        "namePlaceholder": "Vor größerer Konfigurationsänderung",
        "notePlaceholder": "Beschreibe, warum diese Sicherung erstellt wurde",
        "note": "Optionale Notiz"
      },
      "exportScope": {
        "full": "Vollständige Sicherung",
        "core": "Grundeinrichtung des Alarms",
        "rfBridge": "Nur RF Bridge",
        "notifications": "Benachrichtigungen",
        "recipes": "Rezepte",
        "sosDuress": "SOS / Nötigung",
        "esphomeManager": "ESPHome-Manager",
        "mqtt": "MQTT",
        "ui": "Oberfläche von Panel und Karte",
        "custom": "Eigene Bereiche",
        "auditLog": "Prüfprotokoll der Konfiguration"
      },
      "exportScopeDescriptions": {
        "full": "Enthält alle unterstützten Konfigurationsbereiche, wobei sensible Geheimnisse entfernt sind.",
        "core": "Benutzer, Metadaten zur Neukopplung von Zugangsdaten, Zonen, Modi und verwaltete Sensoren.",
        "rfBridge": "Angelernte RF-Sensoren, Anlern-Metadaten und Einstellungen der RF Bridge.",
        "notifications": "Benachrichtigungsgeräte, Gruppen, Regeln, Sensor-Meldungen und Nachrichtenvorlagen.",
        "recipes": "Alarm-Reaktionen, Zeitpläne, Aktionsziele und Smart-Arm-Auslöser.",
        "sosDuress": "Einstellungen und Quellen für SOS / Nötigung.",
        "esphomeManager": "Konfiguration des ESPHome-Managers und des Builders.",
        "mqtt": "Konfiguration der MQTT-Bridge ohne Geheimnisse.",
        "ui": "Einstellungen für Alarm-Karte, Verlaufspanel, Sprache, Uhr und Kompatibilitätsoberfläche.",
        "custom": "Nur die unten ausgewählten Bereiche.",
        "auditLog": "Archivierte Einträge des Konfigurations-Prüfprotokolls. Sie sind in normalen Sicherungen nicht enthalten, sofern sie nicht ausgewählt werden."
      },
      "sections": {
        "users": "Benutzer",
        "zones": "Zonen",
        "modes": "Modi",
        "sensors": "Sensoren",
        "sensorAlerts": "Sensor-Meldungen",
        "notifications": "Benachrichtigungen",
        "notificationTemplates": "Benachrichtigungsvorlagen",
        "recipes": "Rezepte",
        "smartArmTriggers": "Smart-Arm-Auslöser",
        "sosDuress": "SOS / Nötigung",
        "rfBridge": "RF Bridge",
        "esphomeManager": "ESPHome-Manager",
        "mqtt": "MQTT",
        "alarmCard": "Alarm-Karte",
        "history": "Verlauf",
        "system": "System",
        "auditLog": "Prüfprotokoll der Konfiguration",
        "deviceCapabilities": "Gerätefähigkeiten",
        "mobileApp": "Metadaten der Mobile App (erneute Registrierung erforderlich)",
        "credentials": "Metadaten zur Neukopplung von Zugangsdaten",
        "guidedTest": "Geführten Alarmtest ausführen",
        "escalation": "Eskalation",
        "resourceLifecycle": "Lebenszyklus der Ressourcen (entfernte und wiederhergestellte Elemente)"
      },
      "options": {
        "includeHistory": "Aktivitäts-/Verlaufseinträge einschließen",
        "includeSosIncidents": "Oberflächeneinträge zu SOS-Vorfällen einschließen",
        "includeRfEvidence": "Nachweise und Anlern-Prüfungen der RF Bridge einschließen",
        "includeHashedCredentials": "Sichere gehashte PIN-Zugangsdaten der Benutzer einschließen",
        "hashedCredentialsWarning": "Schließe gehashte Benutzer-PINs nur ein, wenn du zwischen Systemen wechselst, denen du vertraust. Klartext-PINs, Passwörter der Konfigurationssperre, Token und rohe Zugangsdaten werden nie exportiert.",
        "secretSafety": "Übertragbare Sicherungen enthalten keine PIN-Hashes, Geheimnisse der Konfigurationssperre, Hashes von Zugangsdaten, Token, Laufzeitzustand, Vorfälle und Standortdaten. Metadaten zu Zugangsdaten werden deaktiviert wiederhergestellt und müssen neu gekoppelt werden.",
        "includeAuditLog": "Prüfprotokoll der Konfiguration einschließen",
        "includeRfDetail": "Fügt gespeicherte Anlern-Prüfungen und RF-Bursts hinzu.",
        "includeAuditDetail": "Fügt den geschwärzten Prüfabschnitt zur Konfiguration durch Administratoren hinzu.",
        "includeSosDetail": "Fügt gespeicherte Vorfallseinträge hinzu, nachdem übertragbare Geheimnisse herausgefiltert wurden.",
        "includeHistoryDetail": "Fügt gespeicherte Aktivität, Alarmvorfälle, Zustellung von Benachrichtigungen und Abgangsverlauf ohne Koordinaten hinzu."
      },
      "import": {
        "file": "Übertragbare Sicherungsdatei",
        "fileHelp": "Wähle ein RUBISE-Archiv vom Typ .rubisebackup. Manifest, Bereiche, Prüfsummen und Sicherheitsgrenzen werden vor dem Vergleich geprüft.",
        "pasteJson": "Sicherungs-JSON einfügen",
        "placeholder": "Sicherungs-JSON hier einfügen …"
      },
      "summary": {
        "valid": "Das Sicherungsarchiv ist gültig",
        "invalid": "Das Sicherungsarchiv braucht Aufmerksamkeit",
        "created": "Erstellt: {{time}}",
        "warnings": "Warnungen",
        "errors": "Fehler",
        "counts": {
          "users": "Benutzer",
          "zones": "Zonen",
          "managedSensors": "Verwaltete Sensoren",
          "rfBridgeSensors": "Sensoren der RF Bridge",
          "notificationDevices": "Benachrichtigungsgeräte",
          "notificationRules": "Benachrichtigungsregeln",
          "notificationTemplates": "Benachrichtigungsvorlagen",
          "recipes": "Rezepte",
          "sosSources": "SOS-Quellen",
          "esphomeDevices": "ESPHome-Geräte",
          "auditEntries": "Prüfprotokoll-Einträge",
          "registeredActionTargets": "Registrierte Aktionsziele"
        }
      },
      "compare": {
        "ready": "Vorschau der Wiederherstellung bereit",
        "blocked": "Die Vorschau der Wiederherstellung hat blockierende Konflikte gefunden",
        "description": "Prüfe die geänderten Bereiche, bevor du eine Wiederherstellung anwendest.",
        "diff": "{{added}} hinzugefügt · {{changed}} geändert · {{removed}} entfernt",
        "status": {
          "missing": "Fehlt",
          "unchanged": "Unverändert",
          "changed": "Geändert",
          "added": "Hinzugefügt"
        },
        "revisionBound": "Dieser Wiederherstellungsplan ist an die aktuelle Konfiguration gebunden und läuft nach 15 Minuten ab."
      },
      "restore": {
        "title": "Sicherung wiederherstellen",
        "description": "Wähle Bereiche, sieh dir die Änderungen in der Vorschau an und gib RESTORE ein, bevor du sie anwendest. Die Wiederherstellung ändert die Konfiguration erst nach dieser ausdrücklichen Bestätigung.",
        "sectionsHelp": "Wähle die Bereiche, die wiederhergestellt werden sollen. Lass riskante Bereiche abgewählt, wenn du nur einen Teil der Sicherung brauchst.",
        "confirmationRequired": "Gib RESTORE ein, bevor du diese Sicherung anwendest.",
        "mode": {
          "label": "Wiederherstellungsmodus",
          "selective": "Selektiv ersetzen",
          "mergeSafe": "Sicher zusammenführen",
          "fullReplace": "Vollständig ersetzen"
        },
        "modeDescriptions": {
          "selective": "Ersetzt nur die ausgewählten Bereiche aus der Sicherung.",
          "mergeSafe": "Fügt fehlende kompatible Elemente hinzu und blockiert bekannte Konflikte.",
          "fullReplace": "Ersetzt die ausgewählten Bereiche genau so, wie sie in der Sicherung gespeichert sind."
        },
        "confirm": {
          "label": "Bestätigung",
          "placeholder": "RESTORE eingeben",
          "description": "Das verhindert versehentliche Wiederherstellungen. Das aktive Alarmverhalten wird vom Sicherungsassistenten nicht direkt geändert."
        }
      },
      "results": {
        "exportReady": "Der Download der Sicherung ist bereit.",
        "fileLoaded": "{{name}} geladen.",
        "restoreComplete": "Wiederherstellung für {{count}} Bereiche abgeschlossen.",
        "restoreComplete_one": "Wiederherstellung für {{count}} Bereich abgeschlossen.",
        "restoreCleanupWarning": "Wiederherstellung abgeschlossen. Einige nachgelagerte Arbeiten am Speicher brauchen Aufmerksamkeit."
      },
      "errors": {
        "requestFailed": "Die Sicherungsanfrage ist fehlgeschlagen.",
        "exportMissingBackup": "Die Export-Antwort enthielt keine Sicherung.",
        "fileReadFailed": "Die ausgewählte Sicherungsdatei konnte nicht gelesen werden.",
        "backupJsonRequired": "Wähle eine Sicherungs-JSON-Datei aus oder füge sie ein.",
        "invalidJson": "Das Sicherungs-JSON ist ungültig.",
        "noRestoreSections": "Wähle mindestens einen Bereich zur Wiederherstellung aus.",
        "archiveRequired": "Wähle zuerst eine .rubisebackup-Datei aus.",
        "archiveTooLarge": "Die ausgewählte Sicherung überschreitet das Limit von 10 MB.",
        "previewRequired": "Sieh dir die Wiederherstellung erneut in der Vorschau an, bevor du sie anwendest."
      },
      "recovery": {
        "create": "Lokalen Snapshot erstellen",
        "title": "Lokale Wiederherstellungs-Snapshots",
        "restore": "Ausgewählten Snapshot wiederherstellen",
        "created": "Lokaler Wiederherstellungs-Snapshot erstellt.",
        "restored": "Lokaler Wiederherstellungs-Snapshot wiederhergestellt.",
        "empty": "Es sind keine lokalen Wiederherstellungs-Snapshots verfügbar.",
        "createConfirmation": "Gib CREATE ein, um einen lokalen Wiederherstellungs-Snapshot zu erstellen.",
        "restoreConfirmation": "Wähle einen Snapshot aus und gib RESTORE ein, um ihn wiederherzustellen.",
        "confirmation": "Gib CREATE für einen neuen Snapshot ein oder RESTORE für den ausgewählten Snapshot",
        "description": "Private Snapshots genau derselben Installation. Sie verlassen Home Assistant nie und können nicht heruntergeladen werden."
      }
    },
    "auditLog": {
      "title": "Prüfprotokoll der Konfiguration",
      "heading": "Konfigurationsänderungen nachverfolgen",
      "description": "Sieh nach, wer Einstellungen von RUBISE Home Alarm geändert hat, wann das geschah und welche Felder sich geändert haben. Geheimnisse werden immer geschwärzt.",
      "open": "Prüfprotokoll öffnen",
      "close": "Prüfprotokoll schließen",
      "empty": "Keine Einträge im Prüfprotokoll der Konfiguration passen zu den aktuellen Filtern.",
      "loaded": "{{count}} Prüfprotokoll-Einträge geladen.",
      "loaded_one": "{{count}} Prüfprotokoll-Eintrag geladen.",
      "exported": "Der Export des Prüfprotokolls ist bereit.",
      "confirmPurge": "Prüfprotokoll-Einträge löschen, die älter als die gewählte Aufbewahrungsdauer sind? Dabei wird ein neuer Prüfprotokoll-Eintrag angelegt.",
      "purged": "{{count}} Prüfprotokoll-Einträge gelöscht.",
      "purged_one": "{{count}} Prüfprotokoll-Eintrag gelöscht.",
      "filters": {
        "category": "Kategorie",
        "actor": "Akteur",
        "dateRange": "Zeitraum",
        "search": "Suche"
      },
      "actions": {
        "refresh": "Aktualisieren",
        "export": "Exportieren",
        "exportJson": "JSON exportieren",
        "exportCsv": "CSV exportieren",
        "purge": "Alte Einträge löschen",
        "viewDetails": "Details anzeigen",
        "hideDetails": "Details ausblenden"
      },
      "settings": {
        "title": "Einstellungen",
        "enabled": "Prüfprotokoll aktiviert",
        "retentionDays": "Aufbewahrungsdauer",
        "maxEntries": "Maximale Anzahl an Einträgen",
        "saved": "Gespeichert."
      },
      "retention": {
        "days": "{{days}} Tage",
        "forever": "Unbegrenzt"
      },
      "categories": {
        "users": "Benutzer",
        "modes": "Modi",
        "zones": "Zonen",
        "sensors": "Sensoren",
        "sensorAlerts": "Sensor-Meldungen",
        "notifications": "Benachrichtigungen",
        "notificationTemplates": "Benachrichtigungsvorlagen",
        "recipes": "Rezepte",
        "smartArmTriggers": "Smart-Arm-Auslöser",
        "sosDuress": "SOS / Nötigung",
        "rfBridge": "RF Bridge",
        "esphome": "ESPHome-Manager",
        "mqtt": "MQTT",
        "alarmCard": "Alarm-Karte",
        "system": "System",
        "configLock": "Konfigurationssperre",
        "backupRestore": "Sicherung / Wiederherstellung",
        "guidedSetup": "Geführte Einrichtung",
        "history": "Verlauf",
        "auditLog": "Prüfprotokoll der Konfiguration",
        "deviceCapabilityRegistry": "Register der Gerätefähigkeiten",
        "guidedTest": "Geführten Alarmtest ausführen"
      },
      "actor": {
        "system": "System"
      },
      "details": {
        "action": "Aktion",
        "method": "Methode",
        "noFieldChanges": "Für diesen Eintrag wurden keine Änderungen auf Feldebene aufgezeichnet."
      },
      "sensitive": {
        "changed": "Geändert",
        "set": "Gesetzt",
        "notSet": "Nicht gesetzt"
      },
      "summary": {
        "updated": "Konfiguration aktualisiert",
        "created": "Konfiguration angelegt",
        "deleted": "Konfiguration gelöscht",
        "enabled": "Konfiguration aktiviert",
        "disabled": "Konfiguration deaktiviert",
        "restored": "Konfiguration wiederhergestellt",
        "exported": "Konfiguration exportiert"
      },
      "errors": {
        "loadFailed": "Das Prüfprotokoll konnte nicht geladen werden.",
        "exportFailed": "Das Prüfprotokoll konnte nicht exportiert werden.",
        "purgeFailed": "Das Prüfprotokoll konnte nicht bereinigt werden.",
        "settingsFailed": "Speichern fehlgeschlagen."
      }
    },
    "deviceCapabilities": {
      "title": "Register der Gerätefähigkeiten",
      "description": "Prüfe steuerbare Entitäten aus Home Assistant, registriere vertrauenswürdige Aktionsziele und teste Aktionen, die von Alarm-Rezepten verwendet werden.",
      "open": "Register öffnen",
      "refresh": "Fähigkeiten aktualisieren",
      "system": {
        "heading": "Aktionsziele prüfen",
        "summary": "{{registered}} registriert · {{available}} verfügbar · {{untested}} ungetestet · {{unavailable}} nicht verfügbar"
      },
      "summary": {
        "availableEntities": "Verfügbare Entitäten",
        "registeredTargets": "Registrierte Ziele",
        "untestedTargets": "Ungetestete Ziele",
        "unavailableTargets": "Nicht verfügbare Ziele"
      },
      "sections": {
        "registered": "Registrierte Aktionsziele",
        "registeredDescription": "Vertrauenswürdige Ziele, die RUBISE in Rezepten, Zeitplänen und Editoren für Alarm-Reaktionen anbieten kann.",
        "available": "Verfügbare steuerbare Entitäten",
        "availableDescription": "Entitäten aus Home Assistant mit bekannten sicheren Aktionen. Unbekannte Domains können weiterhin über manuelle Dienstaufrufe genutzt werden.",
        "manual": "Manuelle Ausweichmöglichkeiten",
        "manualDescription": "Registriere eine Entität aus Home Assistant manuell oder nutze weiterhin eigene Ereignisse und fortgeschrittene Dienstaufrufe."
      },
      "filters": {
        "search": "Suche",
        "domain": "Domain",
        "area": "Bereich",
        "availableOnly": "Nur verfügbare",
        "registeredOnly": "Nur registrierte"
      },
      "actions": {
        "registerTarget": "Ziel registrieren",
        "editTarget": "Ziel bearbeiten",
        "deleteTarget": "Ziel löschen",
        "test": "Testen",
        "refresh": "Aktualisieren"
      },
      "fields": {
        "entity": "Entität",
        "friendlyName": "Anzeigename",
        "category": "Kategorie",
        "preferredAction": "Bevorzugte Aktion",
        "defaultParameters": "Standardparameter",
        "notes": "Notizen",
        "lastTested": "Zuletzt getestet"
      },
      "capabilities": {
        "turnOn": "Einschalten",
        "turnOff": "Ausschalten",
        "toggle": "Umschalten",
        "activate": "Aktivieren",
        "run": "Ausführen",
        "lock": "Verriegeln",
        "unlock": "Entriegeln",
        "openCover": "Öffnen",
        "closeCover": "Schließen",
        "stopCover": "Stopp",
        "press": "Drücken",
        "volumeSet": "Lautstärke einstellen",
        "manualService": "Manueller Dienstaufruf"
      },
      "capabilityDescriptions": {
        "turn_on": "Schaltet die Entität ein.",
        "turn_off": "Schaltet die Entität aus.",
        "toggle": "Schaltet den Zustand der Entität um.",
        "activate_scene": "Aktiviert eine Szene.",
        "run_script": "Führt ein Skript aus.",
        "lock": "Verriegelt eine Schloss-Entität.",
        "unlock": "Entriegelt eine Schloss-Entität.",
        "open_cover": "Öffnet eine Abdeckung.",
        "close_cover": "Schließt eine Abdeckung.",
        "stop_cover": "Stoppt die Bewegung einer Abdeckung.",
        "press_button": "Drückt eine Tasten-Entität.",
        "volume_set": "Stellt die Lautstärke eines Mediaplayers ein.",
        "manual_service": "Verwendet einen fortgeschrittenen Dienstaufruf von Home Assistant."
      },
      "parameters": {
        "brightness": "Helligkeit",
        "brightnessPct": "Helligkeit",
        "transition": "Übergang",
        "duration": "Dauer",
        "tone": "Ton",
        "volume": "Lautstärke"
      },
      "status": {
        "available": "Verfügbar",
        "unavailable": "Nicht verfügbar",
        "unknown": "Unbekannt"
      },
      "warnings": {
        "entityUnavailable": "Entität nicht verfügbar",
        "entityMissing": "Entität fehlt",
        "unsupportedAction": "Nicht unterstützte Aktion",
        "unknownCapability": "Unbekannte Fähigkeit",
        "untestedTarget": "Ungetestetes Ziel",
        "securitySensitiveAction": "Sicherheitsrelevante Aktion",
        "loudActionRequiresConfirmation": "Laute Aktion",
        "manualServiceUsed": "Manueller Dienst"
      },
      "test": {
        "title": "Aktionsziel testen",
        "warningSiren": "Das kann eine Sirene oder ein lautes Gerät aktivieren. Fortfahren?",
        "warningUnlock": "Das Entriegeln ist sicherheitsrelevant und wird für Alarm-Automatisierungen nicht empfohlen.",
        "confirmRisky": "Diese Aktion kann laut oder sicherheitsrelevant sein. Fortfahren?",
        "testing": "Test läuft …",
        "success": "Test erfolgreich",
        "failed": "Test fehlgeschlagen"
      }
    },
    "escalation": {
      "title": "Eskalation",
      "description": "Konfiguriere zusätzliche Benachrichtigungen, falls ein Alarm oder SOS-Vorfall ungelöst bleibt. Standardziele werden wie bisher sofort benachrichtigt; Eskalationsziele werden erst nach der Verzögerung kontaktiert.",
      "enabled": "Eskalation aktivieren",
      "delayValue": "{{seconds}} s Verzögerung",
      "delay": {
        "label": "Eskalieren nach",
        "default": "Standard sind 600 Sekunden (10 Minuten). Mindestens 60 Sekunden."
      },
      "targets": "Eskalationsziele",
      "targetsHelp": "Wähle zusätzliche Benachrichtigungsgruppen oder einzelne Geräte, die nur bei einer Eskalation kontaktiert werden.",
      "targetCount": "{{count}} Ziele",
      "targetCount_one": "{{count}} Ziel",
      "groups": "Benachrichtigungsgruppen",
      "devices": "Einzelne Geräte",
      "severity": "Schweregrad",
      "fireEvent": "Ereignis in Home Assistant auslösen",
      "eventName": "Ereignisname",
      "eventHelp": "Fortgeschrittene Automatisierungen können auf dieses Ereignis in Home Assistant lauschen.",
      "stopWhenAcknowledged": "Beenden, wenn bestätigt",
      "alarm": {
        "title": "Alarm-Eskalation",
        "description": "Eskaliert, wenn der Alarm nach der Verzögerung weiterhin ausgelöst ist.",
        "flowHelp": "Normale Alarmziele werden sofort benachrichtigt. Eskalationsziele werden nur benachrichtigt, wenn der Alarm nach der Verzögerung noch aktiv ist."
      },
      "sos": {
        "title": "Eskalation bei SOS / Nötigung",
        "description": "Eskaliert, wenn ein SOS- oder Nötigungsvorfall nach der Verzögerung noch aktiv ist.",
        "flowHelp": "Normale SOS-Ziele werden sofort benachrichtigt. Eskalationsziele werden nur benachrichtigt, wenn der Vorfall nach der Verzögerung noch aktiv ist."
      },
      "repeat": {
        "enabled": "Eskalation wiederholen",
        "interval": "Wiederholen alle",
        "maxRepeats": "Maximale Wiederholungen",
        "maxRepeatsHelp": "0 bedeutet, dass so lange wiederholt wird, bis der Alarm oder Vorfall gelöst ist."
      },
      "warning": {
        "title": "Eskalation mit Bedacht einsetzen",
        "body": "Eine Eskalation kann zusätzliche Personen benachrichtigen oder externe Automatisierungen auslösen, wenn ein Alarm oder SOS-Vorfall ungelöst bleibt. Teste den Ablauf und stelle sicher, dass die Empfänger verstehen, was die Nachricht bedeutet.",
        "silentDuress": "Das Eskalieren einer stillen Nötigung kann den Notfallstatus gegenüber mehr Empfängern oder Automatisierungen offenlegen. Eskaliere nur an vertraute Ziele.",
        "autoReset": "Diese Modi setzen den Alarm zurück, bevor die Verzögerung abläuft, daher wird er nie eskaliert: {modes}. Verwende eine kürzere Verzögerung oder schalte „Automatisch nach Ablauf zurücksetzen“ für diese Modi aus."
      },
      "test": {
        "alarmNotification": "Benachrichtigung zur Alarm-Eskalation testen",
        "sosNotification": "Benachrichtigung zur SOS-Eskalation testen",
        "event": "Test-Eskalationsereignis auslösen",
        "success": "Eskalationstest gesendet.",
        "failed": "Eskalationstest fehlgeschlagen."
      },
      "history": {
        "alarmScheduled": "Alarm-Eskalation geplant",
        "alarmCancelled": "Alarm-Eskalation abgebrochen",
        "alarmSent": "Alarm-Eskalation gesendet",
        "sosScheduled": "SOS-Eskalation geplant",
        "sosCancelled": "SOS-Eskalation abgebrochen",
        "sosSent": "SOS-Eskalation gesendet"
      },
      "events": {
        "alarmEscalated": "Alarm eskaliert",
        "sosEscalated": "SOS eskaliert"
      },
      "errors": {
        "noTargets": "Wähle Eskalationsziele oder aktiviere das Ereignis in Home Assistant.",
        "invalidDelay": "Die Eskalationsverzögerung muss mindestens 60 Sekunden betragen.",
        "targetMissing": "Mindestens ein Eskalationsziel existiert nicht mehr."
      },
      "people": "Personen"
    },
    "settingsSave": {
      "saved": "Gespeichert",
      "unsaved": "{{count}} nicht gespeicherte Änderung(en)",
      "unsaved_one": "{{count}} nicht gespeicherte Änderung",
      "saving": "Wird gespeichert …",
      "discard": "Verwerfen",
      "retry": "Erneut versuchen",
      "failed": "Speichern fehlgeschlagen",
      "failedWithReason": "Speichern fehlgeschlagen: {{reason}}",
      "configLockRequired": "Entsperren erforderlich",
      "conflict": "Die Einstellungen wurden an anderer Stelle geändert. Aktualisiere die Seite und prüfe alles, bevor du speicherst.",
      "partialFailure": "Einige Einstellungen konnten nicht gespeichert werden.",
      "reloaded": "Einstellungen gespeichert und aktualisiert.",
      "noPendingChanges": "Keine ausstehenden Änderungen",
      "discardConfirm": "{{count}} nicht gespeicherte Änderung(en) verwerfen?",
      "discardConfirm_one": "{{count}} nicht gespeicherte Änderung verwerfen?",
      "leaveConfirm": "Einige Änderungen sind noch nicht als gespeichert bestätigt. Trotzdem verlassen?"
    },
    "activityCoalescing": {
      "system": {
        "title": "Aktivität und Verlauf",
        "description": "Fasse wiederholte PIR- oder Bewegungs-Bursts in der Übersicht, im Verlauf und in der Smart-Alarm-Karte zu einer lesbaren Aktivitätssitzung zusammen. Die rohe Diagnose der RF Bridge und die Auswertung der Alarmauslösung bleiben unverändert.",
        "enabled": {
          "label": "Wiederholte Bewegungsaktivität zusammenfassen",
          "description": "Wenn aktiviert, werden wiederholte Bewegungsereignisse desselben Sensors als eine kurze Sitzung statt als viele doppelte Zeilen angezeigt."
        },
        "viewMode": {
          "label": "Standardansicht der Aktivität",
          "description": "Die gruppierte Ansicht hält den normalen Verlauf lesbar. Die Rohansicht ist weiterhin über die Aktivitäts-API mit view=raw verfügbar."
        }
      },
      "viewModes": {
        "grouped": "Gruppierte Sitzungen",
        "raw": "Rohereignisse"
      },
      "types": {
        "pir": "PIR-Bewegung",
        "motion": "Bewegung",
        "door": "Tür",
        "contact": "Kontakt",
        "window": "Fenster",
        "generic": "Allgemeine Aktivität"
      },
      "typeHelp": {
        "pir": "Standardmäßig für übliche PIR-Bursts aktiviert.",
        "motion": "Standardmäßig für bewegungsartige Ereignisse aktiviert.",
        "door": "Standardmäßig deaktiviert, damit der Öffnen-/Schließen-Verlauf exakt bleibt.",
        "contact": "Standardmäßig deaktiviert, damit Kontaktwechsel exakt bleiben.",
        "window": "Standardmäßig deaktiviert, damit der Öffnen-/Schließen-Verlauf von Fenstern exakt bleibt.",
        "generic": "Standardmäßig deaktiviert für unbekannte oder gemischte Aktivität."
      },
      "fields": {
        "gapSeconds": "Neue Sitzung starten nach",
        "gapSecondsHelp": "Meldet derselbe Sensor nach so vielen Sekunden erneut, wird dies als neue Aktivitätszeile angezeigt.",
        "maxSessionSeconds": "Maximale gruppierte Sitzung",
        "maxSessionSecondsHelp": "Längste Zeit, die eine zusammengefasste Sitzung abdecken kann, bevor spätere Ereignisse eine neue Sitzung starten."
      },
      "sensor": {
        "title": "Aktivitätsgruppierung",
        "description": "Überschreibe die Aktivitätsgruppierung nur für diesen Sensor. Die Alarmauslösung nutzt weiterhin sofort das erste Ereignis.",
        "modes": {
          "default": "Systemstandard verwenden",
          "enabled": "Diesen Sensor immer gruppieren",
          "disabled": "Diesen Sensor nie gruppieren"
        }
      },
      "card": {
        "repeatCount": "{{count}} Ereignisse",
        "repeatCount_one": "{{count}} Ereignis"
      },
      "history": {
        "session": "Aktivitätssitzung",
        "sessionSummary": "{{count}} Rohereignisse in {{seconds}} s",
        "sessionSummary_one": "{{count}} Rohereignis in {{seconds}} s",
        "started": "Gestartet",
        "ended": "Beendet"
      },
      "defaults": {
        "title": "Standard-Gruppierungsrichtlinie",
        "description": "Diese Zeiten gelten für jeden Aktivitätstyp, der die Standardrichtlinie verwendet."
      },
      "overrides": {
        "title": "Richtlinien je Sensortyp",
        "description": "Wähle, welche Aktivitätstypen gruppiert werden. Öffne eine Zeile nur, wenn dieser Typ eigene Zeiten braucht.",
        "effectiveTiming": "{{gap}} s Abstand · max. {{max}} s"
      },
      "status": {
        "enabled": "Aktiviert",
        "disabled": "Deaktiviert",
        "default": "Verwendet Standard",
        "custom": "Eigene Zeiten"
      },
      "override": {
        "edit": "Bearbeiten",
        "close": "Schließen",
        "done": "Fertig",
        "reset": "Auf Standard zurücksetzen",
        "policy": "Richtlinie",
        "defaultDescription": "Dieser Typ nutzt den globalen Standard: {{gap}} s bis zu einer neuen Sitzung und {{max}} s maximale Sitzungsdauer.",
        "disabledDescription": "Dieser Aktivitätstyp bleibt exakt und wird nicht gruppiert.",
        "modes": {
          "default": "Standard verwenden",
          "custom": "Eigene",
          "disabled": "Deaktiviert"
        }
      }
    },
    "help": {
      "shared": {
        "on": "An",
        "off": "Aus",
        "action": "? Hilfe",
        "open": {
          "sos": "SOS / Nötigung öffnen",
          "mqtt_manager": "MQTT-Manager öffnen",
          "zones": "Zonen öffnen",
          "system": "System öffnen",
          "sensors": "Sensoren öffnen",
          "alarm_card": "Alarmkarte öffnen",
          "esphome_manager": "ESPHome-Manager öffnen",
          "notifications": "Benachrichtigungen öffnen",
          "devices": "Geräte öffnen",
          "modes": "Modi öffnen"
        },
        "close": "Hilfe schließen",
        "related": "Verwandte Einstellungen",
        "currentSnapshot": "Zusammenfassung der aktuellen Konfiguration",
        "readOnly": "Diese Anleitung ist schreibgeschützt. Sie zu öffnen sendet oder verzögert keine Konfigurationsänderungen.",
        "contents": "Inhalt der Hilfe"
      },
      "users": {
        "snapshot": {
          "total": "Benutzer",
          "lockout": "PIN-Sperre",
          "enabled": "Aktivierte Benutzer",
          "temporary": "Zeitpläne für befristeten Zugang"
        },
        "title": "Hilfe zu Benutzern",
        "sections": {
          "troubleshooting": {
            "title": "Fehlerbehebung",
            "bullet1": "PIN abgelehnt: Prüfe die richtige PIN des Benutzers, das Fenster für den befristeten Zugang und den aktuellen Sperrstatus.",
            "bullet3": "Fingerabdruck oder RFID fehlt: Prüfe, ob das verwaltete ESPHome-Gerät und der Erfassungsdienst verfügbar sind.",
            "body": "Wird der Zugang verweigert, prüfe in dieser Reihenfolge Konto, Zeitplan, Rolle, Zugangsdaten, Leser und Sperrzustand.",
            "bullet5": "Unerwarteter Zugang: Deaktiviere zuerst den Benutzer und prüfe dann jedes Zugangsmedium und die letzte Aktivität, bevor du etwas wieder aktivierst.",
            "bullet2": "Tag ignoriert: Prüfe, ob die Erfassung abgeschlossen ist, der Alias aktiviert ist und der konfigurierte Leser einen nicht beibehaltenen Scan erhalten hat.",
            "bullet4": "Aktion nach der Identifizierung verweigert: Die Zugangsdaten haben funktioniert, aber die Rolle des Benutzers oder die Richtlinie für erlaubte Aktionen hat die angeforderte Aktion nicht zugelassen."
          },
          "testing": {
            "title": "Zugang sicher testen",
            "bullet1": "Prüfe, ob der Benutzer aktiviert ist und der Status des befristeten Zugangs „Aktiv“ oder „Unbefristet“ lautet.",
            "bullet4": "Widerrufe die Testzugangsdaten nach der Prüfung, wenn sie nicht für den dauerhaften Gebrauch gedacht sind.",
            "bullet2": "Schalte einen risikoarmen Testmodus scharf und prüfe dann, ob der erwartete Benutzer unscharf schalten kann, sofern seine Rolle es erlaubt.",
            "bullet3": "Teste jeweils ein Zugangsmedium und prüfe Benutzeraktivität oder Diagnose auf die aufgelöste Identität.",
            "warning": "Teste das Verhalten bei Sperre, Nötigung oder SOS nicht, ohne andere Personen zu warnen, die Notfallbenachrichtigungen erhalten könnten.",
            "body": "Teste neue Benutzer und Zugangsdaten bei unscharfer Anlage und solange eine weitere, vom Administrator kontrollierte Methode zum Unscharfschalten verfügbar ist."
          },
          "roles": {
            "title": "Rollen und Berechtigungen",
            "bullet2": "Benutzer: scharf und unscharf schalten über zugelassene RUBISE-Steuerwege.",
            "body": "Die Rollen Administrator, Benutzer und Gast haben bewusst unterschiedliche Befugnisse. Administrator-Profile können jede Einstellung ändern und die Konfiguration über die App öffnen. Weise für den täglichen Gebrauch ein Benutzer-Profil zu.",
            "warning": "Wähle die Rolle mit den geringsten Rechten, die den normalen Alltag der Person noch ermöglicht.",
            "bullet1": "Administrator: scharf und unscharf schalten, PINs ändern und geschützte Zeiteinstellungen konfigurieren.",
            "bullet3": "Gast: nur scharf schalten. Ein Gast kann nicht unscharf schalten, es sei denn, die Rolle oder die Umsetzung wird durch eine künftige ausdrückliche Richtlinie geändert.",
            "example": "Beispiel: Ein Haushaltsmitglied, das die Anlage normal bedient, nutzt „Benutzer“. Ein kurzzeitiger Besucher, der das Objekt nur sichern soll, kann „Gast“ nutzen."
          },
          "examples": {
            "title": "Gängige Einrichtungsmuster",
            "bullet3": "Kurzer Besuch: Rolle „Gast“ mit einem begrenzten Fenster für befristeten Zugang.",
            "body": "Richte den Zugang an Personen und Verantwortlichkeiten aus, nicht an Geräten.",
            "bullet1": "Hauptbewohner: Rolle „Benutzer“, eindeutige PIN und optional ein persönlicher Tag oder Fingerabdruck.",
            "bullet2": "Systembetreuer: Rolle „Administrator“ mit einer starken PIN, die nur für geschützte Konfiguration verwendet wird.",
            "bullet4": "Verlorener Tag: Widerrufe oder lösche diesen Alias und erfasse dann einen Ersatz, ohne die PIN des Benutzers zu ändern.",
            "example": "Geht ein Zugangsmedium verloren, entferne nur dieses, außer der gesamte Zugang der Person soll enden."
          },
          "temporary": {
            "title": "Befristeter und ablaufender Zugang",
            "bullet2": "Ist befristeter Zugang aktiviert, ist eine Endzeit erforderlich.",
            "bullet3": "Optionale Benachrichtigungen zu Beginn, vor dem Ablauf und beim Ablauf nutzen die normale Benachrichtigungsweiterleitung.",
            "bullet1": "Zeiten werden sicher gespeichert und in der konfigurierten Zeitzone von Home Assistant und im Uhrzeitformat von RUBISE angezeigt.",
            "example": "Beispiel: Lege einen Gast an, dessen Zugang vor einem geplanten Besuch beginnt und kurz danach abläuft. Teste die Zugangsdaten, solange das Fenster aktiv ist.",
            "body": "Befristeter Zugang gibt einem Benutzer ein Start- und Endfenster, ohne eine eigene Alarm-Engine zu erzeugen. Vor dem Fenster ist der Zugang geplant; währenddessen funktionieren die Zugangsdaten normal; danach wird die Autorisierung verweigert."
          },
          "overview": {
            "title": "Wie Benutzer und Autorisierung funktionieren",
            "bullet1": "Verwende einen Benutzer pro Person, damit Aktivität und Zugangsentscheidungen nachvollziehbar bleiben.",
            "bullet3": "Änderungen an geschützten Benutzereinstellungen folgen der vorhandenen Richtlinie der Konfigurationssperre.",
            "bullet2": "Verwende aussagekräftige Namen, aber schreibe niemals eine PIN oder einen Rohwert von Zugangsdaten in einen Namen oder eine Bezeichnung.",
            "body2": "Das Deaktivieren eines Benutzers verweigert alle ihm zugeordneten Zugangsdaten. Zugangsdaten gewähren nie mehr Rechte als ihr Besitzer hat.",
            "body": "Ein RUBISE-Benutzer steht für eine Person oder Zugangsidentität. Die Rolle legt fest, welche Alarmaktionen erlaubt sind, während jede PIN, jeder Tag, jede RFID-Karte und jeder Fingerabdruck belegt, welcher Benutzer die Aktion anfordert."
          },
          "lockout": {
            "title": "PIN-Sperre und fehlgeschlagene Versuche",
            "bullet3": "Die Ablehnung durch den Zugangsdaten-Leser wird getrennt von der Zählung fehlgeschlagener PINs geführt.",
            "bullet1": "Eine erfolgreiche PIN-Authentifizierung setzt den aufgelaufenen Eskalationszustand der Sperre zurück.",
            "bullet2": "Leere oder ungültige Zahleneinstellungen werden abgelehnt, statt gespeicherte Werte stillschweigend zu ersetzen.",
            "warning": "Deaktiviere die Sperre nicht, nur um Tests zu erleichtern. Nutze stattdessen einen eigenen Testbenutzer und prüfe die gespeicherte PIN.",
            "body": "Die PIN-Sperre bremst wiederholte falsche PIN-Eingaben aus. Nach dem konfigurierten Fehlerschwellenwert blockiert RUBISE die PIN-Authentifizierung für die Anfangsdauer; spätere Sperren werden mit dem Eskalationsfaktor länger."
          },
          "credentials": {
            "title": "PINs, Tags, RFID und Fingerabdrücke",
            "bullet2": "Die Erfassung von RFID und Fingerabdruck nutzt, sofern unterstützt, das gewählte verwaltete ESPHome-Panel.",
            "warning": "Prüfe den Leser und den Benutzer im Erfassungsfenster, bevor du neue Zugangsdaten akzeptierst.",
            "bullet1": "Die Erfassung eines Tags erfordert den erwarteten Leser und übereinstimmende Bestätigungs-Scans vor der Bestätigung.",
            "bullet3": "Das Deaktivieren oder Widerrufen eines Zugangsmediums deaktiviert nicht automatisch den Benutzer oder dessen andere Zugangsdaten.",
            "bullet4": "Unbekannte Leser, unbekannte Zugangsdaten und abgelehnte beibehaltene MQTT-Scans zählen nicht als fehlgeschlagene PIN-Versuche.",
            "example": "Beispiel: Ein Benutzer kann eine PIN für das Tastenfeld und einen Tag-Alias für einen Wandleser haben. Beide führen zu denselben Berechtigungen und derselben Benutzeraktivitätsidentität.",
            "body": "Eine PIN wird von RUBISE geprüft und nach dem Speichern nie wieder angezeigt. Tags und Hardware-Zugangsdaten werden als geschützte Identitäten oder maskierte Aliase gespeichert, nicht als offene Rohwerte."
          }
        },
        "intro": "Verstehe Rollen, PINs, befristeten Zugang und die Zugangsdaten, mit denen sich Personen gegenüber RUBISE Home Alarm ausweisen.",
        "safetyNote": "Zugangsdaten autorisieren Alarmaktionen. Deaktiviere ein Konto oder Zugangsdaten sofort, wenn der Zugang enden soll; gib keine Administrator-PINs weiter."
      },
      "modes": {
        "title": "Hilfe zu Modi",
        "snapshot": {
          "zones": "Benannte Zonen",
          "enabled": "Aktivierte Modi",
          "sensors": "Bekannte Sensoren",
          "total": "Unterstützte Modi"
        },
        "sections": {
          "troubleshooting": {
            "title": "Fehlerbehebung",
            "bullet3": "Falsche Verzögerung: Prüfe die Überschreibung je Zone vor der modusweiten Eingangsverzögerung.",
            "bullet5": "Neue Zone unerwartet aktiv: Speichere in jedem betroffenen Modus eine ausdrückliche Zoneneinstellung.",
            "body": "Verhält sich ein Modus unerwartet, vergleiche die Ebenen Sensor, Zone, Ausschluss und Zeitsteuerung.",
            "bullet4": "Alarm unerwartet zurückgesetzt: Prüfe, ob das automatische Zurücksetzen der Auslösung aktiviert ist, und seine Auslösedauer.",
            "bullet1": "Modus fehlt: Prüfe, ob er aktiviert ist; ausgeblendete deaktivierte Modi können auch durch Einstellungen der Oberfläche ausgeschlossen sein.",
            "bullet2": "Sensor hat nicht ausgelöst: Prüfe, ob der Sensor aktiviert ist, nicht „Nur Meldung“ ist, nicht ausgeschlossen ist und in einer aktiven Zone liegt."
          },
          "testing": {
            "title": "Einen Modus sicher testen",
            "bullet4": "Schalte während einer Eingangsverzögerung unscharf und prüfe, dass kein Ereignis „Ausgelöst“ folgt.",
            "bullet1": "Prüfe, ob der Modus aktiviert ist, und notiere Ausgangs-, Eingangs- und Zonenverzögerungen.",
            "warning": "Warne die Haushaltsmitglieder und deaktiviere Sirenenaktionen, wenn ein stiller Test nötig ist.",
            "body": "Nutze einen kontrollierten Durchgang mit verfügbaren Benachrichtigungen und bekannten Zugangsdaten zum Unscharfschalten.",
            "bullet2": "Schalte den Modus scharf und prüfe, dass der Countdown der Scharfschaltung endet, bevor der geschützte Zustand erscheint.",
            "bullet3": "Aktiviere einen Sensor aus jeder aktiven Zone und prüfe das erwartete Verhalten „Ausstehend“ oder „Ausgelöst“.",
            "bullet5": "Prüfe Alarmverlauf und Benachrichtigungsverlauf auf getrennte Ereignisse für Eingangsverzögerung und Auslösung."
          },
          "overview": {
            "title": "Was ein Scharf-Modus steuert",
            "bullet1": "Deaktivierte Modi bleiben konfiguriert, können aber keinen neuen Scharfschalt-Übergang beginnen.",
            "bullet3": "Ein bereits scharfer Alarm muss unscharf geschaltet werden, bevor ein anderer Modus gewählt werden kann.",
            "bullet2": "Bei einer Ausgangsverzögerung von null wird sofort scharf geschaltet; bei einer positiven Verzögerung beginnt zuerst der Zustand „Scharfschaltung“.",
            "body2": "Der stabile technische Modusschlüssel ändert sich nicht, wenn du die Anzeigebezeichnung anpasst. So bleiben Automatisierungen und gespeicherte Verweise kompatibel.",
            "body": "Ein Scharf-Modus ist eine gespeicherte Schutzrichtlinie. Er steuert, ob der Modus verfügbar ist, seine Anzeigebezeichnung, welche Zonen teilnehmen, welche Sensoren ausgeschlossen sind und wie Ausgangs-, Eingangs- und Auslösezeiten funktionieren."
          },
          "zones": {
            "title": "Zonen und Sensor-Ausschlüsse",
            "bullet4": "Das Ausschließen eines Sensors überschreibt für diesen Modus seine aktive Zone.",
            "bullet3": "Das Deaktivieren einer Zone verhindert, dass ihre Sensoren diesen Modus auslösen.",
            "bullet2": "„Nicht zugewiesen“ ist eine echte Richtliniengruppe für Sensoren, die in keiner benannten Zone sind.",
            "bullet1": "Eine Zone, die in einer älteren Modus-Konfiguration noch nicht gespeichert ist, gilt standardmäßig als aktiv.",
            "warning": "Öffne nach dem Hinzufügen, Verschieben, Umbenennen oder Löschen von Zonen jeden aktivierten Modus und prüfe Zonenzugehörigkeit und Verzögerungen.",
            "body": "Zonen sind breite Schutzgruppen. Sensor-Ausschlüsse sind enge Ausnahmen innerhalb eines Modus. Nutze Zonen für die normale Struktur und Ausschlüsse nur für bewusste Unterschiede je Sensor."
          },
          "examples": {
            "title": "Modus-Beispiele und Sonderfälle",
            "bullet3": "Nacht: ausgewählte Bewegungsmelder im Erdgeschoss ausgeschlossen, während Öffnungen nach außen aktiv bleiben.",
            "bullet1": "Zuhause: Eingang und Außenhaut aktiv, Bewegung im Innenbereich inaktiv, Eingangstür verzögert.",
            "bullet2": "Abwesend: Eingang, Außenhaut und Innenbereich aktiv, mit genug Ausgangszeit, um sicher zu gehen.",
            "body": "Behandle jeden Modus als eigene Checkliste und nimm nicht an, dass ein Modus einen anderen erbt.",
            "bullet4": "Offener Sensor beim Scharfschalten: Die normale Prüfung beim Scharfschalten kann den Zustand je nach aktueller Richtlinie blockieren oder melden.",
            "example": "Ein Sensor, der in eine neue Zone verschoben wurde, kann in Modi aktiv werden, in denen diese Zone noch keine gespeicherte Einstellung hat. Prüfe den Modus, statt dich auf die alte Zonenzuweisung zu verlassen."
          },
          "evaluation": {
            "title": "Wie Sensorereignisse ausgewertet werden",
            "bullet2": "Ein Sensor, der in den Ausschlüssen des Modus steht, wird für diesen Modus ignoriert.",
            "bullet1": "Der verwaltete Sensor muss aktiviert und für die Alarmauslösung zugelassen sein.",
            "bullet5": "Ein doppeltes oder späteres Ereignis kann die maßgeblichen Regeln für den Alarmzustand nicht umgehen.",
            "bullet3": "Die benannte Zone des Sensors, oder „Nicht zugewiesen“, wenn er keine hat, muss im Modus aktiv sein.",
            "bullet4": "Die Zeitüberschreibung der Zone wird angewendet; andernfalls gelten Auslöseart und Eingangsverzögerung des Modus.",
            "body": "RUBISE wertet ein verwaltetes Sensorereignis in fester Reihenfolge aus, bevor es eine Eingangsverzögerung oder Auslösung startet.",
            "example": "Beispiel: Ein aktivierter Türsensor in einer aktiven Zone „Eingang“ mit einer eigenen Zonenverzögerung von 30 Sekunden startet 30 Sekunden lang „Ausstehend“, auch wenn der Standard des Modus „Sofort“ ist."
          },
          "settings": {
            "title": "Bezeichnungen, Verzögerungen und Auslöseverhalten",
            "bullet1": "Bei Sofortauslösung gibt es für die betroffene Zone keine Eingangswarnung.",
            "bullet3": "Bei ausgeschaltetem automatischem Zurücksetzen bleibt „Ausgelöst“ aktiv, bis ein berechtigtes Unscharfschalten erfolgt.",
            "bullet4": "Die Zeitsteuerung je Zone kann den Standard des Modus nutzen, Sofortauslösung erzwingen oder eine eigene Verzögerung festlegen.",
            "bullet2": "Bei Eingangsverzögerung beginnt zunächst „Ausstehend“; ausgelöst wird nur, wenn nicht rechtzeitig unscharf geschaltet wird.",
            "warning": "Eine kurze Eingangsverzögerung verkürzt die Reaktionszeit. Eine lange Verzögerung lässt mehr Zeit, bevor der Alarm vollständig auslöst.",
            "body": "Die Ausgangsverzögerung steuert, wie lange das Scharfschalten wartet. Die Eingangsverzögerung steuert die Warnphase, bevor ein geschütztes Ereignis zur Auslösung wird. Die Auslösedauer gilt nur, wenn das automatische Zurücksetzen der Auslösung aktiviert ist."
          },
          "types": {
            "title": "Zuhause, Abwesend, Nacht, Urlaub und Benutzerdefinierte Umgehung",
            "bullet3": "„Nacht scharf“ lässt sich auf Schlafbereiche und das Eingangsverhalten über Nacht abstimmen.",
            "warning": "Modusnamen sind nur Orientierung. Prüfe die aktiven Zonen, die in jeder Modus-Karte angezeigt werden.",
            "bullet4": "„Urlaub scharf“ kann strengeren oder länger andauernden Schutz für ein leeres Objekt nutzen.",
            "bullet1": "„Zuhause scharf“ schützt üblicherweise Eingänge und Außenhautsensoren, während Personen im Haus bleiben.",
            "bullet5": "„Mit benutzerdefinierter Umgehung scharf“ ist eine zusätzliche ausdrückliche Richtlinie, keine automatische vorübergehende Ausnahme.",
            "bullet2": "„Abwesend scharf“ umfasst üblicherweise neben Eingängen und Außenhautsensoren auch Bewegungsmelder im Innenbereich.",
            "body": "RUBISE unterstützt fünf stabile Modi: „Zuhause scharf“, „Abwesend scharf“, „Nacht scharf“, „Urlaub scharf“ und „Mit benutzerdefinierter Umgehung scharf“. Ihre Namen beschreiben den vorgesehenen Einsatz, der tatsächliche Schutz ergibt sich aber aus deiner gespeicherten Zonen- und Zeitkonfiguration."
          }
        },
        "intro": "Erfahre, wie jeder Scharf-Modus Zonen, Verzögerungen und Sensor-Ausnahmen auswählt, bevor der Alarm auslösen kann.",
        "safetyNote": "Änderungen an Modi beeinflussen künftige Scharfschaltungen und Auslöseentscheidungen. Teste Änderungen bei unscharfer Anlage und prüfe jeden geschützten Eingang, bevor du dich darauf verlässt."
      },
      "zones": {
        "title": "Hilfe zu Zonen",
        "snapshot": {
          "named": "Benannte Zonen",
          "empty": "Leere Zonen",
          "assigned": "Zugewiesene Sensoren",
          "unassigned": "Nicht zugewiesene Sensoren"
        },
        "sections": {
          "overview": {
            "title": "Was Zonen leisten",
            "bullet2": "Eine Zone kann leer sein, während Geräte geplant oder ersetzt werden.",
            "bullet3": "Sensor-Meldungen und Quellen nur für Meldungen sind von der normalen Auswertung der Zonenauslösung getrennt.",
            "body2": "Zonennamen sind für Menschen; RUBISE behält beim Umbenennen einer bestehenden Zone einen stabilen internen Zonenschlüssel bei.",
            "bullet1": "Nutze Zonen, die dem Schutzverhalten entsprechen, etwa Eingang, Außenhaut, Innenbereich oder ein Stockwerk oder Bereich.",
            "body": "Eine Zone fasst verwaltete Alarmsensoren zusammen, damit jeder Modus die Gruppe aktivieren und eine einheitliche Zeitsteuerung anwenden kann. Ein Sensor kann zu mehreren benannten Zonen gehören."
          },
          "troubleshooting": {
            "title": "Fehlerbehebung",
            "bullet1": "Sensor fehlt: Prüfe, ob er existiert und unter „Sensoren“ aktiviert ist, bevor du ihn zuweist.",
            "bullet5": "Ähnlich aussehende Namen: Vergleiche die IDs verwalteter Sensoren unter „Sensoren“, bevor du die Mitgliedschaft änderst.",
            "bullet3": "Gelöschte Zone beeinflusst weiter die Modus-Übersicht: Öffne den Modus und speichere ihn, um veraltete Zeitverweise zu entfernen oder zu ersetzen.",
            "bullet4": "Sensor löst aus, obwohl er ungeschützt schien: Prüfe die Richtlinie der Zielzone oder von „Nicht zugewiesen“ sowie die Modus-Ausschlüsse.",
            "bullet2": "Sensor erscheint in mehreren Richtlinien: Prüfe alle seine Mitgliedschaften in normalen Zonen und die aktiven Zonen im aktuellen Modus.",
            "body": "Wenn ein Sensor in der falschen Richtlinie erscheint, beginne mit seiner ID als verwalteter Sensor, prüfe jede normale Zone, die ihn enthält, und kontrolliere dann, welche dieser Zonen im Modus aktiv sind."
          },
          "unassigned": {
            "title": "Nicht zugewiesene Sensoren",
            "bullet1": "Jeder Modus kann „Nicht zugewiesen“ unabhängig schützen oder ignorieren.",
            "bullet2": "Wird eine benannte Zone gelöscht, wechseln ihre Sensoren ohne andere Zone automatisch zu „Nicht zugewiesen“.",
            "bullet3": "Neue Sensoren bleiben „Nicht zugewiesen“, bis du sie bewusst in eine benannte Zone legst.",
            "warning": "Gehe nicht davon aus, dass ein nicht zugewiesener Sensor ignoriert wird. Die Standard-Modusrichtlinie kann „Nicht zugewiesen“ schützen.",
            "body": "„Nicht zugewiesen“ ist die berechnete Gruppe verwalteter Sensoren, die zu keiner benannten Zone gehören. Es ist keine gespeicherte Zone, die umbenannt oder gelöscht werden könnte."
          },
          "testing": {
            "title": "Zonenänderungen sicher testen",
            "bullet1": "Klappe jede Zone auf und prüfe, dass sie die erwarteten Sensoren enthält.",
            "bullet3": "Öffne jeden aktivierten Modus und prüfe aktive Zonen und Verzögerungen je Zone.",
            "bullet2": "Prüfe die Liste „Nicht zugewiesen“ auf Sensoren, die durch eine Löschung oder unvollständige Bearbeitung dorthin verschoben wurden.",
            "bullet4": "Schalte einen kontrollierten Testmodus scharf und aktiviere je geänderter Zone einen repräsentativen Sensor.",
            "bullet5": "Prüfe die erwartete Eingangsverzögerung oder die sofortige Auslösung und schalte dann mit berechtigten Zugangsdaten unscharf.",
            "body": "Prüfe nach dem Bearbeiten von Zonen die resultierende Richtlinie auf den Seiten „Zonen“ und „Modi“, bevor du normal scharf schaltest."
          },
          "membership": {
            "title": "Hinzufügen, umbenennen, verschieben und löschen",
            "bullet3": "Beim Löschen wird die benannte Zone entfernt. Sensoren ohne andere Zone werden „Nicht zugewiesen“.",
            "bullet1": "Beim Umbenennen bleiben der bestehende interne Zonenschlüssel und die Sensorzuordnung erhalten.",
            "bullet4": "Das Löschen einer Zone löscht weder ihre Sensoren noch deren Aktivitätsverlauf.",
            "bullet2": "Wird ein Sensor verschoben, ändert sich, welche Zonenrichtlinie und welche Verzögerung je Zone für künftige Ereignisse gelten.",
            "warning": "Das aktuelle Löschen schreibt nicht automatisch jeden gespeicherten Verweis auf Modusverzögerungen um. Prüfe nach dem Löschen die betroffenen Modi und speichere sie.",
            "body": "Beim Hinzufügen oder Bearbeiten einer Zone legst du fest, welche Sensoren sie enthält. Ausgewählte Sensoren bleiben auch in allen anderen benannten Zonen, zu denen sie gehören."
          },
          "modeImpact": {
            "title": "Wie Zonenänderungen die Modi beeinflussen",
            "bullet3": "Eine umbenannte Zone behält ihre Richtlinie, weil der interne Schlüssel unverändert bleibt.",
            "bullet2": "Eine neu erstellte Zone ohne ausdrückliche ältere Moduseinstellung gilt als aktiv.",
            "bullet4": "Eine gelöschte Zone verschwindet aus der Zonen-Oberfläche; ihre Sensoren ohne andere Zone folgen der Richtlinie für „Nicht zugewiesen“.",
            "bullet1": "Ein in eine andere Zone verschobener Sensor folgt sofort der Modusrichtlinie der Zielzone.",
            "example": "Beispiel: Wird ein Bewegungsmelder im Innenbereich in „Eingang“ verschoben, kann er im Modus „Abwesend“ eine Eingangsverzögerung erhalten, wenn „Eingang“ eine verzögerte Überschreibung hat.",
            "body": "Modi speichern die Auswahl aktiver Zonen und optionale Verzögerungen über den stabilen Zonenschlüssel. Eine geänderte Mitgliedschaft kann daher den Schutz ändern, ohne dass sich die Modus-Karte selbst ändert."
          },
          "behavior": {
            "title": "Immer aktiv und Bestätigung durch zwei Sensoren",
            "body": "Jede Zone hat zwei optionale Verhaltensweisen unter „Zonenverhalten“ im Zonendialog.",
            "bullet1": "Immer aktiv (24 Stunden): Die Sensoren der Zone lösen den Alarm in jedem Zustand sofort aus, auch bei „Unscharf“ und während Ausgangs- oder Eingangsverzögerungen. Kein Modus, keine Ausnahme und keine Umgehung bei offenem Sensor kann sie zum Schweigen bringen.",
            "bullet2": "Nutze „Immer aktiv“ für Gas-, Wasser- oder Sabotagesensoren, die die Sirene auslösen müssen. Ohne diese Einstellung senden diese Sensoren nur ihre Sensor-Meldung, solange der Alarm unscharf ist.",
            "bullet3": "Zweiten Sensor verlangen: Ein einzelnes Ansprechen löst nicht aus. Ein anderer Sensor derselben Zone muss innerhalb des Zeitfensters (10 bis 600 Sekunden) ebenfalls ansprechen. Ein unbestätigtes Ansprechen wird nur im Verlauf aufgezeichnet.",
            "bullet4": "Die Bestätigung benötigt mindestens zwei Sensoren und lässt sich nicht mit „Immer aktiv“ kombinieren. Ein Sensor, der auch in einer Zone ohne Bestätigung liegt, löst weiterhin für sich allein aus.",
            "warning": "Eine Zone mit „Immer aktiv“ schlägt Tag und Nacht an, auch wenn du zu Hause und die Anlage unscharf ist. Ein einzelner Türkontakt in einer Zone mit Bestätigung löst den Alarm nie allein aus."
          },
          "examples": {
            "title": "Praktische Aufteilungen und Sonderfälle",
            "bullet1": "Eingang: Türen für das normale Ankommen, oft mit Eingangsverzögerung.",
            "bullet2": "Außenhaut: Fenster und äußere Öffnungen, die sofort auslösen können.",
            "bullet3": "Innenbereich: Bewegungsmelder, die üblicherweise bei „Abwesend“ aktiv und bei „Zuhause“ inaktiv sind.",
            "bullet4": "Nicht zugewiesen: vorübergehender Sammelbereich, der in jedem Modus trotzdem geprüft werden muss.",
            "body": "Bevorzuge wenige, am Verhalten orientierte Zonen statt vieler Räume mit identischen Richtlinien.",
            "example": "Braucht ein Fenster ein anderes Verhalten als der Rest der Außenhaut, nutze einen Sensor-Ausschluss im Modus oder eine eigene Zone, aber nur, wenn der Unterschied beabsichtigt ist und gepflegt wird."
          }
        },
        "intro": "Ordne verwaltete Sensoren benannten Schutzgruppen zu und verstehe, wie sich Zonenänderungen auf scharfe Modi auswirken.",
        "safetyNote": "Zonen ordnen Alarmentscheidungen; sie ersetzen weder die Aktivierung von Sensoren noch Modus-Ausschlüsse oder die Zeitsteuerung je Modus.",
        "modeReviewWarning": "Wichtig: Prüfe nach jeder Änderung der Zonenmitgliedschaft, jeder Umbenennung oder Löschung jeden aktivierten Modus. Die Richtlinie für neue oder nicht zugewiesene Zonen kann standardmäßig aktiv sein, und Zeitverweise gelöschter Zonen können in den gespeicherten Moduswerten verbleiben, bis der Modus aktualisiert wird."
      },
      "sensorAlerts": {
        "severity": {
          "info": "Info",
          "warning": "Warnung",
          "critical": "Kritisch",
          "emergency": "Notfall"
        },
        "snapshot": {
          "total": "Regeln",
          "enabled": "Aktivierte Regeln",
          "recent": "Letzte Meldungen",
          "disabled": "Deaktivierte Regeln",
          "scheduled": "Geplante Regeln",
          "severity": "Standard-Schweregrad"
        },
        "related": {
          "rules": "Regeln öffnen",
          "zones": "Zonen öffnen",
          "sensors": "Sensoren öffnen",
          "recent": "Letzte Meldungen öffnen",
          "notifications": "Benachrichtigungen öffnen",
          "messageEditor": "Nachrichten-Editor öffnen",
          "history": "Benachrichtigungsverlauf öffnen",
          "settings": "Einstellungen für Sensor-Meldungen öffnen"
        },
        "sections": {
          "edgeCases": {
            "title": "14. Sonderfälle",
            "bullet1": "Deaktivierte oder nicht verfügbare Quellen erzeugen keine Meldung und ändern den Alarmzustand nicht.",
            "bullet2": "Änderungen der Zonenmitgliedschaft wirken zur Laufzeit; leere oder gelöschte Zonen können nicht auslösen.",
            "bullet3": "Ein gelöschtes Ziel oder eine leere Gruppe kann dazu führen, dass kein aktiviertes Ziel übrig bleibt; dann wird kein Senden behauptet.",
            "warning": "Ein scharfer Alarm kann dieselbe Quelle unabhängig davon nach seiner normalen Modusrichtlinie verarbeiten.",
            "bullet4": "Ein Benachrichtigungsfehler ändert nie den Alarmzustand, und die übrigen aufgelösten Geräte werden weiterhin nacheinander versucht.",
            "bullet5": "Regeln, Einstellungen, „Letzte Meldungen“ und Zeitstempel der Sperrzeit werden im Speicher der Sensor-Meldungen abgelegt; die Bereinigung nach Aufbewahrungsdauer gilt weiterhin.",
            "body": "Ereignisse verwalteter Sensoren werden als Aktivität ausgewertet; ausdrückliche Inaktiv-Ereignisse und inaktive Zustände werden ignoriert. Binärsensoren aus Home Assistant lösen nur bei einem echten Übergang von einem inaktiven Wert zum konfigurierten aktiven Wert aus, nicht fortlaufend, solange sie aktiv sind."
          },
          "events": {
            "title": "11. Home-Assistant-Ereignisse",
            "warning": "Vermeide Automatisierungsschleifen, die dieselbe Quelle wiederholt ändern. Füge Bedingungen und eine passende Sperrzeit hinzu.",
            "bullet2": "Es ist für fortgeschrittene Home-Assistant-Automatisierungen gedacht. Um Aktionen von RUBISE selbst auszuführen, verknüpfe die Regel mit einer Alarm-Reaktion; Sensor-Meldungen führen keine anderen Aktionen aus.",
            "bullet1": "Das Ereignis enthält bereinigte Metadaten zu Regel, Quelle, Sensor, Zone, Schweregrad, Zeitplan und Ziel, soweit verfügbar.",
            "body": "Sind das globale Senden von Ereignissen und die Ereignisoption der Regel aktiviert, löst RUBISE nach dem Aufzeichnen der berücksichtigten Meldung rubise_home_alarm_sensor_alert aus."
          },
          "uses": {
            "title": "13. Häufige Einsatzfälle",
            "bullet4": "Tor: Kontakt, Immer, 30 Sekunden Sperrzeit.",
            "bullet3": "Medikamentenschrank: Kontakt, Immer, Gerät der Betreuungsperson, Warnung.",
            "bullet1": "Gartenhaus: Bewegung, Immer, Gerät des Eigentümers, Warnung, 5 Minuten Sperrzeit.",
            "bullet2": "Freistehende Garage: Zone, 22:00-07:00, Sicherheitsgruppe, Warnung, 2 Minuten Sperrzeit.",
            "bullet5": "Gefriertruhentür: Template-Binärsensor, der erst nach der gewünschten Öffnungsdauer aktiv wird.",
            "body": "Wähle Schweregrad und Sperrzeit passend zum Aufwand wiederholter Aktivität und nicht nach der Wichtigkeit des Raumnamens."
          },
          "recent": {
            "title": "9. Letzte Meldungen",
            "bullet1": "Er ist weder Alarmverlauf noch Benachrichtigungsverlauf noch ein dauerhafter Prüfspeicher.",
            "bullet2": "Aufbewahrungstage und maximale Einträge werden in den Einstellungen festgelegt und automatisch bereinigt.",
            "bullet3": "„Letzte Meldungen leeren“ entfernt nur diesen Feed, nicht Regeln, Sensoren, Zeitstempel der Sperrzeit, Alarmverlauf oder Benachrichtigungsverlauf.",
            "body": "„Letzte Meldungen“ ist ein kurzer Laufzeit-Feed echter Auslösungen von Sensor-Meldungen, die Quellenabgleich, Zeitplan, Sperrzeit und Zielauflösung bestanden haben. Er kann Regel, Quelle, Zone, Schweregrad, Zielübersicht und Zeit anzeigen."
          },
          "testing": {
            "title": "15. Sicher testen",
            "bullet1": "Nutze ein Testgerät und den Schweregrad Info oder Warnung.",
            "bullet4": "Teste einen Zeitplan über Nacht kurz nach dem Start, um Mitternacht und kurz vor dem Ende.",
            "bullet3": "Wiederhole innerhalb und nach der Sperrzeit, um die Grenzen der Unterdrückung zu prüfen.",
            "bullet2": "Löse die Quelle bei unscharfer Anlage aus und prüfe, dass der Hauptalarm „Unscharf“ bleibt.",
            "bullet5": "Teste das Zusammenspiel mit scharfem Alarm erst, nachdem du Sirenen, Eskalationen, Reaktionen und eine verlässliche Methode zum Unscharfschalten geprüft hast.",
            "warning": "Warne Personen, die Sicherheitsbenachrichtigungen erhalten könnten, bevor du das Verhalten bei Kritisch, Notfall oder scharfem Alarm testest.",
            "body": "Teste zuerst die Weiterleitung, dann die echte Auslösung, Sperrzeit, Zeitplan und zuletzt das Zusammenspiel mit dem Alarm in einer kontrollierten Umgebung."
          },
          "creating": {
            "title": "4. Regel erstellen",
            "bullet2": "Wähle den Schweregrad Info, Warnung, Kritisch oder Notfall.",
            "bullet1": "Wähle ein oder mehrere aktivierte Benachrichtigungsgeräte oder Gruppen.",
            "bullet3": "Wähle „Immer“, „Geplant“ oder „Deaktiviert“ und lege eine Sperrzeit fest.",
            "bullet4": "Optionale Einstellungen sind ein Home-Assistant-Ereignis und die Zuordnung „Nur Meldung“, sofern der Quelltyp sie unterstützt.",
            "bullet5": "Speichere die Regel und prüfe mit „Testen“ Weiterleitung und Nachrichtendarstellung, ohne einen Sensorzustandswechsel zu simulieren.",
            "example": "Ein klarer Name wie „Aktivität Gartenhaus“ lässt sich leichter auswerten als ein Gerätemodell oder eine interne Entitäts-ID.",
            "body": "Öffne „Regeln“, wähle „Meldungsregel hinzufügen“, vergib einen Namen, der den Zweck beschreibt, und wähle dann „Verwalteter Sensor“, „Binärsensor aus Home Assistant“ oder „Zone“ sowie die genauen Quellen."
          },
          "troubleshooting": {
            "title": "16. Fehlerbehebung",
            "bullet4": "Falsche Uhrzeit: Prüfe die Zeitzone von Home Assistant, die Einstellung für 12-/24-Stunden-Anzeige und den Starttag bei Zeitplänen über Nacht.",
            "bullet5": "Zonenregel funktioniert nicht mehr: Prüfe, ob die Zone noch existiert und aktivierte Sensoren enthält.",
            "bullet2": "Kein Eintrag unter „Letzte Meldungen“: Das Ereignis ist beim Abgleich, im Zeitplan, bei der Sperrzeit oder bei der Zielauflösung gescheitert.",
            "bullet6": "HA-Ereignis fehlt: Aktiviere sowohl die globalen Ereignisse für Sensor-Meldungen als auch die Ereignisoption der Regel.",
            "bullet1": "Eintrag unter „Letzte Meldungen“, aber keine Benachrichtigung aufs Telefon: Prüfe den Benachrichtigungsverlauf und das Zustellverhalten des Geräts.",
            "bullet3": "Zu viele Meldungen: Verlängere die Sperrzeit, schränke den Zeitplan ein oder nutze einen Template-Binärsensor, der die Dauer berücksichtigt.",
            "body": "Wenn der Test funktioniert, die echte Aktivität aber nicht, prüfe in dieser Reihenfolge: globale Aktivierung, Regel, Zustandsübergang der Quelle, Zeitplan, Sperrzeit, Aktivierung der Quelle, aktuelle Zonenmitgliedschaft und Verfügbarkeit der Ziele."
          },
          "alertOnly": {
            "title": "8. Sensoren nur für Meldungen",
            "bullet3": "Das Verschieben eines Sensors ändert sein normales Verhalten in Modi und Zonen.",
            "bullet1": "„Nur Meldung“ ist eine Entscheidung zur Organisation von Sensoren, kein Benachrichtigungsschalter.",
            "warning": "Prüfe Modi und Zonenmitgliedschaft, bevor du das Verschieben nach „Nur Meldung“ bestätigst.",
            "bullet2": "Es gilt nicht für Regeln für Binärsensoren aus Home Assistant und nicht direkt für Zonenregeln.",
            "body": "Unterstützte Regeln für verwaltete Sensoren können Sensoren in den eigenen Bereich „Nur Meldung“ verschieben. Der Sensor bleibt für Sensor-Meldungen aktiviert, löst aber über diese Zonenzuordnung nicht den Hauptalarm aus."
          },
          "targets": {
            "title": "5. Ziele und Schweregrad",
            "bullet1": "Info eignet sich für Routineaktivität.",
            "bullet2": "Warnung ist für Aktivität, die Aufmerksamkeit erfordert.",
            "bullet3": "Kritisch und Notfall können ein stärkeres Geräteverhalten auswählen und sollten bewusst eingesetzt werden.",
            "bullet4": "Der Benachrichtigungsverlauf zeichnet die tatsächlichen Zustellversuche je Gerät auf; „Letzte Meldungen“ ist nur der Feed der Auslösungen von Sensor-Meldungen.",
            "warning": "Routinebewegungen mit dem Schweregrad Kritisch oder Notfall können Ton oder Lautstärke-Überschreibung auslösen, die für dieses Gerät konfiguriert sind.",
            "body": "Eine Regel löst die ausgewählten Gruppen und Geräte in die derzeit aktivierten Benachrichtigungsgeräte auf. Gruppen verwenden ihre aktuellen Mitglieder. Wird kein aktiviertes Ziel aufgelöst, sendet RUBISE nichts und legt keinen erfolgreichen Eintrag unter „Letzte Meldungen“ an."
          },
          "overview": {
            "title": "1. Was Sensor-Meldungen tun",
            "bullet1": "Sie schalten den Alarm nicht scharf oder unscharf.",
            "bullet2": "Sie lösen weder Eingangsverzögerung noch „Ausgelöst“ aus.",
            "bullet3": "Sie aktivieren keine Sirenen, Alarm-Reaktionen oder Rezepte.",
            "bullet4": "Die Zustelleinstellungen der Benachrichtigungsgeräte und das Verhalten des Nachrichten-Editors gelten weiterhin.",
            "body2": "Nachdem ein echter Versand versucht wurde, speichert RUBISE einen bereinigten Eintrag unter „Letzte Meldungen“ und kann ein optionales Ereignis in Home Assistant auslösen.",
            "example": "Nutze Sensor-Meldungen für einen Schuppen, ein Tor, einen Briefkasten, einen Schrank, eine Gefriertruhe, eine Werkstatt, einen Abstellraum oder andere Aktivität, die du wissen willst, ohne sie als Einbruch zu behandeln.",
            "body": "Sensor-Meldungen benachrichtigen dich, wenn ausgewählte binäre Aktivitätsquellen aktiv werden, auch bei unscharfem RUBISE Home Alarm. Eine passende Regel prüft vor dem Senden Zeitplan, Sperrzeit je Quelle und aktivierte Benachrichtigungsziele."
          },
          "sources": {
            "title": "3. Quellen und Regeltypen",
            "bullet2": "Zonenregeln speichern Zonen-IDs und ermitteln die aktuelle Mitgliedschaft zur Laufzeit.",
            "bullet3": "Wird ein Sensor in eine ausgewählte Zone verschoben oder aus ihr entfernt, ändert sich, was seine Zonenregel überwacht.",
            "bullet4": "Eine leere, gelöschte oder ungültige Zone kann keine Meldung erzeugen und erfordert eine Prüfung der Konfiguration.",
            "bullet1": "Numerische Entitäten werden nicht direkt überwacht; erstelle zuerst einen Schwellenwert- oder Template-Binärsensor in Home Assistant.",
            "example": "Gefriertruhen-Temperatur über einem Grenzwert: numerischer Sensor -> Schwellenwert-Binärsensor in Home Assistant -> Regel für Sensor-Meldungen.",
            "body": "Regeln für verwaltete Sensoren überwachen von RUBISE verwaltete Quellen, darunter unterstützte Sensoren von RF Bridge, MQTT, ESPHome und Home Assistant sowie benutzerdefinierte Sensoren. Regeln für Binärsensoren aus Home Assistant überwachen ausgewählte binary_sensor-Entitäten. Zonenregeln überwachen die aktuellen Mitglieder ausgewählter RUBISE-Zonen."
          },
          "settings": {
            "title": "10. Einstellungen für Sensor-Meldungen",
            "bullet2": "Standardwerte füllen neue oder unvollständige Regelwerte; sie ändern die Modi des Hauptalarms nicht.",
            "bullet3": "Diese Einstellungen ändern weder Eingangsverzögerung noch Auslöse-Erinnerungen, Sirenen oder Regeln für Alarm-Benachrichtigungen.",
            "bullet1": "Regelspezifische Ziele, Schweregrade, Sperrzeiten, Zeitpläne und Ereigniseinstellungen haben Vorrang, wo sie gespeichert sind.",
            "body": "Die Einstellungen enthalten Standardwerte für Sensor-Meldungen und Grenzen des Laufzeit-Feeds: Standardgruppe, Schweregrad, Sperrzeit, automatische Home-Assistant-Zeit, Richtlinie für Home-Assistant-Ereignisse sowie Aufbewahrung und maximale Einträge von „Letzte Meldungen“."
          },
          "schedules": {
            "title": "6. Zeitpläne und Zeitfenster",
            "example": "Freistehende Garage: werktags 22:00-06:00 und am Wochenende 23:00-08:00.",
            "bullet1": "Mehrere Zeitfenster können unterschiedliche Zeiträume unter der Woche und am Wochenende abdecken.",
            "bullet3": "Umstellungen zwischen Sommer- und Winterzeit folgen den Zeitzonendaten, die Home Assistant liefert.",
            "bullet2": "Die aktuelle Zeitzone von Home Assistant wird automatisch verwendet; bei einer ungültigen Zeitzone der Plattform wird zur Laufzeit sicher auf UTC zurückgegriffen.",
            "body2": "Ein Zeitfenster über Nacht, etwa Montag 22:00 bis 06:00, beginnt am Montagabend und reicht bis in den Dienstagmorgen. Der gewählte Tag ist der Starttag.",
            "body": "„Immer“ erlaubt Aktivität zu jeder Zeit. „Geplant“ erlaubt Aktivität nur innerhalb eines der gespeicherten Zeitfenster. „Deaktiviert“ behält die Regel, lässt sie aber nie auslösen."
          },
          "limits": {
            "title": "17. Grenzen und Home-Assistant-Automatisierungen",
            "bullet2": "Nutze Home-Assistant-Automatisierungen für beliebige Dienste, Skripte, Wiederholungsversuche, Verzweigungen oder Gerätesteuerung.",
            "bullet3": "Nutze den Hauptalarm für Einbruchzustand, Eingangsverzögerung, Sirenen, Reaktionen, Erinnerungen und Eskalation.",
            "bullet1": "Nutze für numerische Werte, Zeitdauern oder zusammengesetzte Bedingungen einen Schwellenwert- oder Template-Binärsensor in Home Assistant.",
            "bullet4": "Nutze Sensor-Meldungen für knappe Aktivitätshinweise mit vorhersehbaren Zeitplänen, Sperrzeiten, Zielen und Schweregraden.",
            "body": "Sensor-Meldungen überwachen bewusst binäre Aktivität und bieten reine Benachrichtigungsweiterleitung. Sie sind keine allgemeine Automatisierungs-Engine."
          },
          "cooldown": {
            "title": "7. Sperrzeit und wiederholte Aktivität",
            "bullet4": "Das Leeren von „Letzte Meldungen“ setzt die Zeitstempel der Regel-Sperrzeit nicht zurück.",
            "bullet1": "Aktivität innerhalb der Sperrzeit wird verworfen und nicht für eine spätere Zustellung in die Warteschlange gestellt.",
            "bullet2": "Eine Aktivierung wird berücksichtigt, wenn die verstrichene Zeit gleich oder größer als die Sperrzeit ist.",
            "bullet3": "Die Zeitstempel der Sperrzeit werden aktualisiert, nachdem die Ziele aufgelöst und die Benachrichtigungsversuche abgeschlossen sind.",
            "example": "Bei einer Sperrzeit von 60 Sekunden wird Aktivität um 12:00:20 nach einer Meldung um 12:00:00 unterdrückt; Aktivität um 12:01:00 kann berücksichtigt werden.",
            "body": "Die Sperrzeit wird je Regel und je auslösender Quelle geprüft. Bei einer Zonenregel unterdrückt die Sperrzeit eines Sensors nicht automatisch einen anderen Sensor derselben Zone."
          },
          "comparison": {
            "title": "2. Sensor-Meldungen im Vergleich zum Hauptalarm",
            "bullet1": "Derselbe physische Sensor kann an beiden Systemen beteiligt sein.",
            "bullet2": "Eine Sensor-Meldung unterdrückt nie eine normale Alarmauslösung, wenn dieser Sensor im scharfen Modus berücksichtigt wird.",
            "bullet3": "Wer einen Sensor jedem Modus hinzufügt, macht ihn zur Einbruchserkennung; eine Meldungsregel meldet dagegen nur berücksichtigte Aktivität.",
            "warning": "Wenn du einen Sensor testest, der auch zu einer aktiven Alarmzone gehört, rechne mit beiden Ergebnissen und plane Sirenen, Eskalationen und Alarm-Benachrichtigungen ein.",
            "body": "Der Hauptalarm schützt aktive Zonen gemäß dem aktuellen Scharf-Modus und kann „Eingangsverzögerung“ oder „Ausgelöst“ erreichen. Sensor-Meldungen sind unabhängige Regeln nur für Benachrichtigungen, mit eigenen Quellen, Zeitplan, Zielen, Schweregrad und Sperrzeit."
          },
          "tutorials": {
            "title": "12. Anleitungen",
            "bullet1": "Prüfe, dass der Test im Benachrichtigungsverlauf erscheint.",
            "bullet3": "Wiederhole innerhalb der Sperrzeit und prüfe, dass keine zweite Meldung gesendet wird.",
            "bullet4": "Nutze ein kurzes, vorübergehendes Zeitfenster, um das Verhalten innerhalb und außerhalb zu prüfen.",
            "bullet2": "Prüfe, dass die echte Auslösung sowohl im Benachrichtigungsverlauf als auch unter „Letzte Meldungen“ erscheint.",
            "example": "Für einen Briefkastenkontakt wähle die Kontaktquelle, den Schweregrad Info, „Immer“, ein persönliches Gerät und deaktivierte Benachrichtigung bei Rückkehr in Ruhe.",
            "body": "Beginne mit einer risikoarmen Quelle und einem bekannten Gerät. Speichere eine Regel mit „Immer aktiv“, Schweregrad Info und kurzer Sperrzeit, nutze „Testen“ und löse dann einmal real aus, während der Alarm unscharf ist."
          }
        },
        "title": "Hilfe zu Sensor-Meldungen",
        "openAria": "Hilfe zu Sensor-Meldungen öffnen",
        "intro": "Erfahre, wie die reine Benachrichtigungsüberwachung von Sensoren und Zonen funktioniert, ohne den Hauptalarmzustand zu ändern.",
        "safetyNote": "Sensor-Meldungen können benachrichtigen, während der Alarm unscharf ist, aber sie schalten nie scharf oder unscharf, starten keine Eingangsverzögerung, lösen keine Sirenen aus und führen keine Alarm-Reaktionen aus."
      },
      "sosDuress": {
        "title": "Hilfe zu SOS / Nötigung",
        "intro": "Lerne Notfallprofile, PINs, Vorfälle, Benachrichtigungen, Steuerelemente der Smart-Alarm-Karte, Hardwarequellen und sicheres Testen kennen.",
        "openAria": "Hilfe zu SOS und Nötigung öffnen",
        "safetyNote": "SOS und Nötigung können vertraute Personen kontaktieren, dauerhafte Notfallvorfälle anlegen oder den normalen Alarm auslösen. Prüfe jedes Verhalten und jedes Zustellziel, bevor sich jemand darauf verlässt.",
        "snapshot": {
          "enabled": "Notfall-Ablauf",
          "incident": "Aktueller Vorfall",
          "targets": "Direkte Wege",
          "sources": "Aktivierte Quellen",
          "repeat": "Wiederholungsregel",
          "escalation": "Eskalation"
        },
        "related": {
          "devices": "Benachrichtigungsgeräte öffnen",
          "messageEditor": "Nachrichten-Editor öffnen",
          "history": "Benachrichtigungsverlauf öffnen",
          "alarmCard": "Einstellungen der Alarmkarte öffnen",
          "esphome": "ESPHome-Manager öffnen",
          "users": "Benutzer und Zugangsdaten öffnen",
          "system": "Systemeinstellungen öffnen",
          "alarmHistory": "Alarmverlauf öffnen"
        },
        "sections": {
          "overview": {
            "title": "1. Was SOS / Nötigung ist",
            "body": "SOS / Nötigung ist der reine Notfall-Ablauf von RUBISE. Er legt einen eigenen, dauerhaften Vorfall mit Notfallprofil, Verhalten, Quelle, Benachrichtigungsweg und Vorfall-Lebenszyklus an.",
            "body2": "Er kann unabhängig vom normalen Alarm bleiben oder bewusst in den normalen Pfad „Ausgelöst“ übergehen. Das gewählte Verhalten bestimmt, welche Wirkung eintritt.",
            "bullet1": "Nötigung ist für verdeckte Situationen gedacht, in denen jemand zum Unscharfschalten gezwungen wird.",
            "bullet2": "SOS ist für ausdrückliche Panik- oder Hilfe-sofort-Situationen gedacht.",
            "bullet3": "Ein aktiver Vorfall bleibt separat einsehbar, auch wenn der normale Alarm ruhig wirkt oder später seinen Zustand ändert.",
            "example": "Ein eigener Panikknopf kann einen sichtbaren SOS-Vorfall anlegen, während eine Nötigungs-PIN bei einem scheinbar normalen Unscharfschalten einen verdeckten Vorfall anlegen kann."
          },
          "separation": {
            "title": "2. Warum er vom Alarm getrennt ist",
            "body": "Der normale Alarmzustand beantwortet, ob das Objekt Unscharf, Scharfschaltung, Ausstehend, Scharf oder Ausgelöst ist. Ein Notfallvorfall beantwortet, ob jemand SOS oder Nötigung gemeldet hat und ob Einsatzkräfte ihn bestätigt oder abgeschlossen haben.",
            "bullet1": "„Nur Vorfall“ kann benachrichtigen und protokollieren, ohne den Alarmzustand zu ändern.",
            "bullet2": "„Stille Nötigung“ kann ihre verdeckte Wirkung entfalten, solange der Vorfall aktiv bleibt.",
            "bullet3": "„Alarm auslösen“ legt bewusst sowohl einen Notfallvorfall als auch eine normale Alarmauslösung an.",
            "warning": "Betrachte eine ruhige oder unscharfe Alarmanzeige nicht als Beweis, dass kein Nötigungsvorfall besteht."
          },
          "comparison": {
            "title": "3. Nötigung oder SOS",
            "body": "Das Profil drückt die Bedeutung der Aktivierung aus. Nötigung legt Wert auf Diskretion; SOS auf sichtbare Notfallreaktion. Jedes Profil lässt sich mit einem kompatiblen Verhalten kombinieren, die Kombination sollte aber zum tatsächlichen Anwendungsfall passen.",
            "bullet1": "Nötigungsprofil: erzwungene Interaktion, verdeckte Meldung, vertraute Empfänger, standardmäßig unauffällige Oberfläche.",
            "bullet2": "SOS-Profil: ausdrückliche Panik, sichtbarer Vorfall, Notfall-Benachrichtigungen, optionale Alarmauslösung.",
            "bullet3": "Verwende für die beiden Profile unterschiedliche PINs und eindeutig beschriftete Hardwarequellen.",
            "warning": "Konfiguriere keinen verdeckten Nötigungs-Ablauf so, dass er sichtbare Hinweise aussendet, die jemanden in größere Gefahr bringen könnten."
          },
          "behaviors": {
            "title": "4. Verhaltensmodi",
            "body": "Jede Aktivierung nutzt einen von vier im Backend festgelegten Verhaltensmodi.",
            "bullet1": "Stille Nötigung: legt einen verdeckten Vorfall an, sendet Benachrichtigungen an vertraute Personen und wendet die konfigurierte, unauffällig wirkende Reaktion an.",
            "bullet2": "Lauter Panikalarm: legt einen sichtbaren Notfallvorfall an und kann mit Sirenen oder Notfallaktionen kombiniert werden.",
            "bullet3": "Nur Vorfall: legt einen Vorfall an und benachrichtigt, ohne den normalen Alarmzustand zu ändern.",
            "bullet4": "Alarm auslösen: legt einen Vorfall an und tritt in die normale Alarmauslösung ein, einschließlich ihrer Reaktionen und Alarm-Benachrichtigungen.",
            "warning": "„Alarm auslösen“ kann sowohl Benachrichtigungen zu SOS / Nötigung als auch normale Benachrichtigungen zu „Alarm ausgelöst“ erzeugen. Teste beide Wege."
          },
          "pins": {
            "title": "5. PINs, Standardwerte und Sperre",
            "body": "Aktivierung von Nötigung, Aktivierung von SOS und Vorfallkontrolle nutzen getrennte PIN-Einstellungen. Rohe PIN-Werte werden von dieser Anleitung nie angezeigt, von Konfigurations-APIs nie zurückgegeben und nie in Benachrichtigungen oder Ereignisse aufgenommen.",
            "bullet1": "Die ausgelieferte Nötigungs-PIN ist 000000. Ändere sie vor dem echten Einsatz; die Unterstützung der Nötigungs-PIN ist in der Standardkonfiguration aktiviert.",
            "bullet2": "Die ausgelieferte SOS-PIN ist 111111. Die Unterstützung der SOS-PIN ist anfangs deaktiviert.",
            "bullet3": "Die ausgelieferte PIN zur Vorfallkontrolle ist 222222. Die Vorfallkontrolle ist anfangs deaktiviert und kann SOS nicht aktivieren.",
            "bullet4": "Beibehaltene Standard-Notfall-PINs erfordern eine ausdrückliche Bestätigung, dass es sich um einen Test handelt.",
            "bullet5": "Die Notfallaktivierung darf per Richtlinie auch bei normaler PIN-Sperre erlaubt sein. Der Zugriff der Vorfallkontrolle bei Sperre ist eine eigene Einstellung und standardmäßig aus.",
            "bullet6": "Konfigurationsänderungen und das durch Administratoren geschützte Abschließen unterliegen weiterhin der Konfigurationssperre und der Backend-Autorisierung.",
            "warning": "Verwende nie eine normale Benutzer-PIN, Nötigungs-PIN, SOS-PIN oder PIN zur Vorfallkontrolle mehrfach."
          },
          "lifecycle": {
            "title": "6. Lebenszyklus eines Vorfalls",
            "body": "Ein Vorfall durchläuft die Zustände Aktiv, Bestätigt und Abgeschlossen. Diese Zustände sind unabhängig vom normalen Alarmzustand.",
            "bullet1": "Aktiv: Der Notfall ist ungelöst, Wiederholungen oder Eskalation können weiterlaufen.",
            "bullet2": "Bestätigt: Eine berechtigte Person vermerkt, dass der Vorfall gesehen wurde; der Vorfall ist nicht gelöst.",
            "bullet3": "Abgeschlossen: Der Vorfall ist gelöst, wiederholte Benachrichtigungen enden, und wer ihn gelöst hat, wird sicher vermerkt.",
            "bullet4": "Eine wiederholte Aktivierung bei aktivem Vorfall aktualisiert den aktiven Vorfall, statt einen davon unabhängigen normalen Alarmzustand anzulegen.",
            "bullet5": "Die Liste der letzten Vorfälle dient der Ansicht; Prüfprotokoll und Alarmverlauf bleiben die dauerhaften Nachweise.",
            "warning": "„Bestätigt“ bedeutet nicht sicher und automatisch auch nicht „Abgeschlossen“."
          },
          "notifications": {
            "title": "7. Benachrichtigungen, Wiederholungen und Eskalation",
            "body": "SOS / Nötigung nutzt die normale Benachrichtigungs-Engine, einschließlich Sprache je Gerät, Schweregrad-Verhalten, Zustellverhalten, direkter Geräte, Gruppen, Vorlagen des Nachrichten-Editors und des Benachrichtigungsverlaufs.",
            "bullet1": "Die Wiederholung kann deaktiviert werden, bis zur Bestätigung weiterlaufen oder bis zum Abschließen weiterlaufen.",
            "bullet2": "Das Standard-Wiederholungsintervall beträgt fünf Minuten; die Laufzeitprüfung erzwingt mindestens 30 Sekunden.",
            "bullet3": "Die Bestätigung beendet Erinnerungen, wenn diese Richtlinie aktiviert ist. Das Abschließen beendet die Wiederholungen des aktiven Vorfalls immer.",
            "bullet4": "Die Eskalation ist optional und standardmäßig deaktiviert. Sie läuft nur, solange der Vorfall nach der konfigurierten Verzögerung ungelöst bleibt.",
            "bullet5": "Die Bestätigung beendet die Eskalation nur, wenn die Eskalationsrichtlinie das ausdrücklich vorsieht; das Abschließen beendet sie.",
            "bullet6": "Der Benachrichtigungsverlauf zeichnet Versuche je Gerät als Akzeptiert, Fehlgeschlagen, Übersprungen, Ausstehend oder Unterbrochen auf, ohne zu behaupten, dass ein Mensch sie erhalten hat.",
            "warning": "Wähle nur vertraute Empfänger. Notfallnachrichten können verraten, dass ein Vorfall oder ein verdecktes Nötigungsereignis stattgefunden hat."
          },
          "incidentControl": {
            "title": "8. Bestätigen und abschließen",
            "body": "Die Steuerelemente von Panel und Smart-Alarm-Karte nutzen Autorisierungs-Flags des Backends. Je nach Richtlinie kann ein Vorgang direkt verfügbar sein, eine PIN zur Vorfallkontrolle oder eine Administrator-PIN erfordern.",
            "bullet1": "„Bestätigen“ vermerkt, dass jemand den Vorfall gesehen hat, und kann bei entsprechender Konfiguration Erinnerungen beenden.",
            "bullet2": "„Abschließen“ löst den Vorfall, beendet wiederholte Benachrichtigungen und vermerkt, wer ihn gelöst hat.",
            "bullet3": "„Admin-PIN zum Abschließen verlangen“ ist standardmäßig aktiviert.",
            "bullet4": "Die optionale PIN zur Vorfallkontrolle kann für Bestätigen, Abschließen oder Bestätigen und anschließend Abschließen konfiguriert werden.",
            "bullet5": "Die Eingabe der PIN zur Vorfallkontrolle funktioniert nur, solange ein Vorfall von SOS / Nötigung aktiv ist, und löst selbst kein SOS aus.",
            "warning": "Schließe einen Vorfall nicht allein ab, um Benachrichtigungen zum Schweigen zu bringen. Vergewissere dich zuerst, dass der Notfall gelöst ist."
          },
          "sources": {
            "title": "9. Notfallquellen",
            "body": "Eigene Quelleneinträge können einen verwalteten Sensor oder ein Hardwaresignal als Nötigung oder SOS kennzeichnen und sein Verhalten festlegen. Quellen können über unterstützte Pfade von RF Bridge, MQTT, Home Assistant, ESPHome oder verwalteten Sensoren gespeist werden.",
            "bullet1": "„Reine Notfallquelle“ schließt die Quelle von der normalen Alarmbeteiligung aus.",
            "bullet2": "„Auch Alarmsensor“ lässt die Quelle neben der Notfallaktivierung auch für die normale Modusauswertung zu.",
            "bullet3": "Deaktivierte, fehlende, unbekannte oder ungültige Quellen erhalten keine Notfallberechtigung.",
            "bullet4": "Ein beibehaltener MQTT-Scan oder unbekannte Zugangsdaten werden von ihrem eigenen Sicherheitspfad abgelehnt und werden nicht zu einem Versuch mit einer Notfall-PIN.",
            "warning": "Verwende „Reine Notfallquelle“ für eigene Panik- oder verdeckte Eingänge, außer normales Einbruchverhalten ist ausdrücklich gewünscht."
          },
          "smartCard": {
            "title": "10. Einrichtung der Smart-Alarm-Karte",
            "body": "Die Einstellungen der Alarmkarte steuern die Sichtbarkeit von Vorfällen, optionale Aktionen, eine sichtbare SOS-Halten-Taste und versteckte Gesten. Das sind Darstellungs- und Eingabesteuerungen; das Backend prüft weiterhin jede Anfrage.",
            "bullet1": "Sichtbare SOS-Vorfälle sind standardmäßig an; unauffällige Nötigungsvorfälle sind standardmäßig verborgen.",
            "bullet2": "Die Steuerelemente „Bestätigen“ und „Abschließen“ sind standardmäßig an, erscheinen aber nur, wenn Vorfall und Backend-Richtlinie sie erlauben.",
            "bullet3": "Die sichtbare SOS-Taste ist standardmäßig aus. Wenn aktiviert, nutzt sie ein bestätigtes Gedrückthalten mit einem Standard von drei Sekunden.",
            "bullet4": "Versteckte Notfallaktionen sind standardmäßig aus und können das Gedrückthalten einer Ecke (oben links, oben rechts, unten links oder unten rechts), das Gedrückthalten von „Unscharf“ oder das Gedrückthalten einer ausgewählten PIN-Taste nutzen.",
            "bullet5": "Versteckte Gesten zum Gedrückthalten sind standardmäßig auf drei Sekunden eingestellt und können einen Bestätigungsschritt verlangen.",
            "bullet6": "PIN-geschützte, interaktive Steuerelemente unterliegen bei späterer Nutzung weiterhin dem aktuellen Vorfallzustand und der Autorisierung.",
            "warning": "Versteckte Gesten sind keine Sicherheit durch Verschleierung. Teste das Risiko versehentlicher Aktivierung bei jedem Telefon- und Tablet-Layout."
          },
          "hardware": {
            "title": "11. ESPHome und Hardware-Panels",
            "body": "Verwaltete ESPHome-Panels und andere konfigurierte Integrationen können eine SOS-/Nötigungs-Absicht über die normale Notfall-Pipeline von RUBISE übermitteln. Das Panel liefert eine Absicht; RUBISE verantwortet Identität, Autorisierung, Verhalten, Vorfallanlage und Benachrichtigungsweg.",
            "bullet1": "Lege keine echten PINs, Tags oder geheimen Zugangsdaten in erzeugtem YAML, MQTT-Topics, Protokollen oder Tastenbeschriftungen ab.",
            "bullet2": "Nutze getrennte Bedienelemente und bewusstes Gedrückthalten für SOS, Nötigung, Bestätigen und Abschließen.",
            "bullet3": "Prüfe das Verhalten bei Offline, Wiederverbindung, doppeltem Tastendruck und nicht verfügbarem Dienst, bevor du dich auf Hardware verlässt.",
            "bullet4": "Eine Erfolgsanzeige der Hardware muss das Ergebnis des Backends widerspiegeln, nicht nur einen lokalen Tastendruck.",
            "example": "Ein Panikknopf an der Wand übermittelt eine SOS-Absicht. RUBISE legt den Vorfall an und gibt das akzeptierte oder abgelehnte Ergebnis über den Pfad des verwalteten Panels zurück."
          },
          "events": {
            "title": "12. Home-Assistant-Ereignisse",
            "body": "Fortgeschrittene Automatisierungen können auf bereinigte Lebenszyklus-Ereignisse lauschen, ohne PINs oder geheime Zugangsdaten zu erhalten.",
            "bullet1": "rubise_home_alarm_sos_incident_created",
            "bullet2": "rubise_home_alarm_sos_incident_acknowledged",
            "bullet3": "rubise_home_alarm_sos_incident_cleared",
            "bullet4": "rubise_home_alarm_sos_escalated",
            "warning": "Automatisierungen dürfen nicht annehmen, dass ein Ereignis von einem Menschen geprüft wurde. Füge ausdrückliche Bedingungen hinzu, vermeide Schleifen und erhalte die Unterscheidung zwischen „Bestätigt“ und „Abgeschlossen“."
          },
          "uses": {
            "title": "13. Empfohlene Einsatzfälle",
            "body": "Nutze Notfallprofile nur für Situationen, in denen ein dauerhafter Vorfall und ein bewusster Reaktionsweg sinnvoll sind.",
            "bullet1": "Verdeckte Meldung bei erzwungenem Unscharfschalten mit einer eigenen Nötigungs-PIN und vertrauten, privaten Empfängern.",
            "bullet2": "Ein bewusster Panikknopf, der einen sichtbaren SOS-Vorfall anlegt.",
            "bullet3": "Ein Medizin- oder Hilfeknopf mit „Nur Vorfall“, wenn eine normale Alarmauslösung unpassend ist.",
            "bullet4": "Ein Notfalleingang, der über „Alarm auslösen“ absichtlich Sirenen und den normalen Alarm auslöst.",
            "bullet5": "Ein verwaltetes Wandpanel mit ausdrücklichen Steuerelementen zum Bestätigen und Abschließen für berechtigte Einsatzkräfte."
          },
          "unsafeUses": {
            "title": "14. Unsichere Nutzung vermeiden",
            "body": "Notfallverhalten sollte nicht an alltägliche, störanfällige oder mehrdeutige Bedienelemente gekoppelt werden.",
            "bullet1": "Verwende außerhalb kontrollierter Tests keine leicht zu erratende Standard-PIN.",
            "bullet2": "Sende verdeckte Nötigungs-Benachrichtigungen nicht an nicht vertrauenswürdige, gemeinsam genutzte oder gut sichtbare Geräte.",
            "bullet3": "Verwende gewöhnliche Bewegungsmelder nicht ohne starke Filterung und triftigen Grund als Paniksensoren.",
            "bullet4": "Lass nicht einen einzigen versehentlichen Fingertipp einen Notfall anlegen; nutze bewusstes Gedrückthalten oder geschützte Hardware.",
            "bullet5": "Gehe nicht davon aus, dass eine Bestätigung die Gefahr beseitigt oder dass eine akzeptierte Benachrichtigung beweist, dass ein Mensch sie gesehen hat.",
            "bullet6": "Lege keine Home-Assistant-Automatisierungen an, die Vorfälle automatisch abschließen, ohne ein überprüftes Sicherheitsverfahren."
          },
          "setup": {
            "title": "15. Vollständige Einrichtungsanleitung",
            "body": "Baue den Notfall-Ablauf von der Benachrichtigungszustellung nach innen auf und teste dann jede Ebene, während alle Betroffenen wissen, dass es ein Test ist.",
            "bullet1": "Füge vertraute Benachrichtigungsgeräte, Gruppen, Sprache und Zustellverhalten hinzu und teste sie.",
            "bullet2": "Aktiviere SOS / Nötigung und wähle getrennte Standardverhalten für Nötigung und SOS.",
            "bullet3": "Ändere jede Notfall-PIN, die du nutzen willst; lass nicht genutzte PIN-Typen deaktiviert.",
            "bullet4": "Wähle die Richtlinien zum Beenden von Wiederholung und Eskalation und prüfe deren Ziele.",
            "bullet5": "Konfiguriere die Vorfallkontrolle und die Richtlinie zum Abschließen durch Administratoren bewusst.",
            "bullet6": "Füge eigene Notfallquellen hinzu und entscheide zwischen „Reine Notfallquelle“ und „Auch Alarmsensor“.",
            "bullet7": "Konfiguriere bei Bedarf Sichtbarkeit, Steuerelemente, Gedrückthalten und versteckte Gesten der Smart-Alarm-Karte.",
            "bullet8": "Konfiguriere und prüfe ESPHome- oder Hardware-Absichten, ohne Geheimnisse einzubetten.",
            "bullet9": "Sende Zustelltests und lege dann einen markierten Testvorfall an, bestätige ihn und schließe ihn ab.",
            "bullet10": "Prüfe Benachrichtigungsverlauf, Alarmverlauf und das Prüfprotokoll der Konfiguration, bevor du den Ablauf für einsatzbereit erklärst.",
            "warning": "Informiere vor Tests jeden Empfänger. „Lauter Panikalarm“ und „Alarm auslösen“ können echte Reaktionen im Haushalt aktivieren."
          },
          "testing": {
            "title": "16. Anleitung zum sicheren Testen",
            "body": "Beginne mit Benachrichtigungen und „Nur Vorfall“, bevor du sichtbare Panik oder eine normale Alarmauslösung testest.",
            "bullet1": "Prüfe, dass der Alarm unscharf ist und eine verlässliche Administrator-Zugangsmöglichkeit zur Verfügung steht.",
            "bullet2": "Nutze den Zustelltest des Panels und prüfe jedes vorgesehene Gerät im Benachrichtigungsverlauf.",
            "bullet3": "Lege einen Test mit „Nur Vorfall“ an, prüfe „Aktiv“, bestätige ihn, prüfe „Bestätigt“ und schließe ihn dann ab.",
            "bullet4": "Teste Wiederholen bis zur Bestätigung und Wiederholen bis zum Abschließen mit einem kurzen, sicheren Intervall und stelle danach das vorgesehene Intervall wieder her.",
            "bullet5": "Teste jeweils nur eine Hardware- oder Kartenquelle und prüfe Profil, Verhalten, Quellenbezeichnung und Sichtbarkeit des Vorfalls.",
            "bullet6": "Teste erst danach „Stille Nötigung“, „Lauter Panikalarm“ oder „Alarm auslösen“, wobei Sirenen und Reaktionen kontrolliert sind.",
            "warning": "Führe nie einen unangekündigten Nötigungs- oder Paniktest durch. Notfallempfänger könnten reagieren, als wäre der Vorfall echt."
          },
          "edgeCases": {
            "title": "17. Sonderfälle",
            "body": "Die Notfallbehandlung bleibt vorsichtig, wenn Konfiguration, Identität, Zustand oder Zustellung unvollständig sind.",
            "bullet1": "Das Bestätigen kann Erinnerungen beenden, lässt den Vorfall aber ungelöst.",
            "bullet2": "Die Eskalation kann nach der Bestätigung weiterlaufen, sofern ihre Option zum Beenden bei Bestätigung nicht aktiviert ist.",
            "bullet3": "Der Ausfall eines Benachrichtigungsdienstes löscht den Vorfall nicht und schließt ihn nicht ab.",
            "bullet4": "„Alarm auslösen“ kann sowohl Notfall-Benachrichtigungen als auch normale Benachrichtigungen zu „Alarm ausgelöst“ erzeugen.",
            "bullet5": "Unauffällige Nötigungsvorfälle werden von der Karte verborgen, sofern nicht ausdrücklich aktiviert, bleiben aber im Backend aktiv.",
            "bullet6": "Eine deaktivierte PIN zur Vorfallkontrolle kann am normalen Tastenfeld weder bestätigen noch abschließen.",
            "bullet7": "Der Zugriff der Vorfallkontrolle bei normaler Sperre wird verweigert, sofern er nicht eigens aktiviert ist.",
            "bullet8": "Das Leeren letzter Einträge der Oberfläche löscht keine Nachweise aus Prüfprotokoll oder Alarmverlauf.",
            "bullet9": "Eine doppelte oder wiederholte Aktivierung aktualisiert den aktiven Notfallkontext, statt davon unabhängige Aktionen zu autorisieren.",
            "bullet10": "Die Konfigurationssperre schützt Einstellungsänderungen, ersetzt aber nicht die Notfall-Autorisierung zur Laufzeit."
          },
          "troubleshooting": {
            "title": "18. Fehlerbehebung",
            "body": "Verfolge den Ablauf der Reihe nach: globale Aktivierung, Quelle oder PIN, gewähltes Verhalten, aktiver Vorfall, Zielauflösung, Zustellung je Gerät und Autorisierung der Vorfallkontrolle.",
            "bullet1": "Kein Vorfall: Prüfe, ob SOS / Nötigung, die PIN oder Quelle und deren Profil aktiviert sind.",
            "bullet2": "Vorfall, aber keine Nachricht aufs Telefon: Prüfe die konfigurierten Ziele, die Benachrichtigungsgeräte und den Benachrichtigungsverlauf.",
            "bullet3": "Nötigung auf der Karte nicht sichtbar: Unauffällige Vorfälle sind standardmäßig verborgen; prüfe die Anzeigeeinstellung der Karte mit Bedacht.",
            "bullet4": "„Bestätigen“ oder „Abschließen“ fehlt: Prüfe die Sichtbarkeit auf der Karte sowie die Backend-Richtlinie can_acknowledge und can_clear.",
            "bullet5": "Admin-PIN wird verlangt: Das Abschließen ist standardmäßig durch Administratoren geschützt.",
            "bullet6": "Wiederholung läuft nach Bestätigung weiter: Die Wiederholung ist evtl. bis zum Abschließen konfiguriert, oder das Beenden bei Bestätigung ist aus.",
            "bullet7": "Eskalationsereignis fehlt: Prüfe, ob die Eskalation aktiviert ist, die Verzögerung verstrichen ist, der Vorfall ungelöst blieb und das Senden von Ereignissen aktiviert ist.",
            "bullet8": "Hardware-Tastendruck abgelehnt: Prüfe das Ergebnis des verwalteten Panels und die Backend-Protokolle; verlasse dich nicht allein auf eine lokale LED."
          },
          "security": {
            "title": "19. Sicherheits- und Datenschutzgrenzen",
            "body": "RUBISE hält Notfall-Autorisierung und Vorfallzustand im Backend. Diese Anleitung und ihre Live-Übersicht sind schreibgeschützt und zeigen nie konfigurierte PINs, rohe Tags, Aliase von Zugangsdaten, Aktions-Token oder Zugangsdaten für Benachrichtigungen an.",
            "bullet1": "PINs werden über geschützte Backend-Pfade geprüft und nicht an das Panel zurückgegeben.",
            "bullet2": "Benachrichtigungen und Ereignisse enthalten bereinigten Kontext, keine rohen Zugangsdaten.",
            "bullet3": "Vorfall- und Prüfeinträge nennen, soweit verfügbar, sichere Akteure und Quellen, ohne Geheimnisse preiszugeben.",
            "bullet4": "Nur berechtigte Konfigurationsbenutzer sollten auf Notfalleinstellungen, Live-Vorfalldetails und Zustellziele zugreifen.",
            "bullet5": "Prüfe Ausgaben von Sicherung, Diagnose, MQTT, ESPHome und Automatisierungen, bevor du sie außerhalb des Haushalts teilst.",
            "warning": "SOS / Nötigung ist eine lokale Sicherheitshilfe, kein überwachter Notrufdienst. Kläre, wie echte Hilfe an deinem Standort erreicht wird."
          }
        }
      },
      "recipes": {
        "related": {
          "modes": "Modi öffnen",
          "sensors": "Sensoren öffnen",
          "alarmHistory": "Alarmverlauf öffnen",
          "alarmScheduler": "Alarm-Planer öffnen",
          "alarmReactions": "Alarm-Reaktionen öffnen",
          "actionSchedules": "Aktions-Zeitpläne öffnen",
          "smartArm": "Smart-Arm-Auslöser öffnen",
          "vacationSchedules": "Urlaubs-Zeitpläne öffnen",
          "notificationHistory": "Benachrichtigungsverlauf öffnen",
          "phoneDeparture": "Einrichtung Telefon-Abgang öffnen"
        },
        "title": "Hilfe zu Rezepten",
        "snapshot": {
          "current": "Aktuelle Ansicht",
          "reactions": "Aktivierte Reaktionen",
          "alarmSchedules": "Aktivierte Alarm-Zeitpläne",
          "smartArm": "Aktivierte Smart-Arm-Regeln",
          "actionSchedules": "Aktivierte Aktions-Zeitpläne",
          "vacationSchedules": "Aktivierte Urlaubs-Zeitpläne"
        },
        "sections": {
          "edgeCases": {
            "title": "15. Sonderfälle",
            "bullet3": "Neustarts holen verpasste Zeit-Callbacks nicht nach.",
            "bullet1": "Gelöschte oder nicht verfügbare Entitäten blockieren ihre Aktion oder lassen sie fehlschlagen, statt geraten zu werden.",
            "bullet2": "Sich überschneidende Zeitpläne können beide ausgeführt werden, sofern Modusgrenzen oder Zeiten das nicht verhindern.",
            "bullet5": "Doppelte Callbacks werden nach Möglichkeit abgefangen, unabhängige Rezepte bleiben aber unabhängig.",
            "body": "Laufzeitprüfungen sind bewusst vorsichtig, wenn sich Konfiguration oder Home-Assistant-Zustand unerwartet ändern.",
            "bullet4": "Die globale Schutzprüfung lehnt jede Scharfschaltanforderung ab, solange der aktuelle Alarmzustand nicht „Unscharf“ ist."
          },
          "overview": {
            "title": "1. Was Rezepte leisten",
            "bullet3": "Alarm-Reaktionen führen Aktionen aus, wenn ausgewählte Alarm-Lebenszyklus-Zustände eintreten.",
            "bullet1": "Der Alarm-Planer fordert zu einer festgelegten Zeit eine Scharfschaltung oder optional eine Unscharfschaltung an.",
            "bullet4": "Aktions- und Urlaubs-Zeitpläne führen registrierte Home-Assistant-Aktionen oder sichere Kompatibilitätsereignisse aus.",
            "bullet2": "Smart-Arm-Auslöser fordern das Scharfschalten an, nachdem eine Sensor- oder Anwesenheitsregel ihre Schutzprüfungen bestanden hat.",
            "body": "Rezepte bieten gängige, auf den Alarm ausgerichtete Abläufe, ohne für jede Routine eine eigene Home-Assistant-Automatisierung zu benötigen."
          },
          "alarmScheduler": {
            "title": "5. Alarm-Planer",
            "warning": "Der Test eines Eintrags im Alarm-Planer kann den echten Alarm scharf oder unscharf schalten.",
            "bullet2": "Das geplante Unscharfschalten ist bewusst freiwillig, weil es die Sicherheit verringert.",
            "bullet3": "Verfügbarkeit des Modus, Sensorprüfungen, Autorisierung und Schutzprüfungen des aktuellen Zustands gelten weiterhin.",
            "bullet1": "Name, Aktivierungszustand, Aktion, Uhrzeit, Wochentage, PIN-Richtlinie, Sperrzeit und optionale Erfolgsaktionen definieren jeden Eintrag.",
            "body": "Der Alarm-Planer sendet über die normale Alarm-Pipeline eine Anforderung für Scharf (Zuhause), Scharf (Abwesend), Scharf (Nacht), Scharf (Urlaub), Scharf (Benutzerdefinierte Umgehung) oder ein ausdrücklich erlaubtes Unscharfschalten."
          },
          "alarmReactions": {
            "title": "8. Alarm-Reaktionen",
            "bullet2": "Aktionen laufen der Reihe nach über den gemeinsamen Aktions-Executor.",
            "bullet1": "Die Bezeichnung erklärt die Routine; ausgewählte Zustands-Chips legen fest, wann sie läuft.",
            "warning": "Verhindere Schleifen, wenn eine Reaktionsaktion ein weiteres ausgewähltes Lebenszyklus-Ereignis erzeugen kann.",
            "bullet3": "Eine Reaktion ändert den Alarmzustand nicht direkt, es sei denn, ihre konfigurierte Aktion ruft ausdrücklich einen Alarmdienst auf.",
            "body": "Alarm-Reaktionen führen ihre Aktionsliste aus, wenn der Alarm in einen der ausgewählten Lebenszyklus-Zustände eintritt, darunter scharf, unscharf, ausgelöst, ausstehend oder konfigurierte SOS-Zustände."
          },
          "actionSchedules": {
            "title": "9. Aktions-Zeitpläne",
            "bullet2": "Endaktionen über Nacht laufen am folgenden Tag.",
            "warning": "„Testen“ führt die konfigurierten Aktionen gegen echte Home-Assistant-Ziele aus.",
            "bullet3": "Es laufen nur konfigurierte Endaktionen; RUBISE schließt nicht selbst darauf, wie jeder Dienstaufruf umzukehren ist.",
            "bullet1": "Name, Aktivierungszustand, Wochentage, Start- und Endzeit sowie die optionale Begrenzung auf Alarmmodi steuern die Berechtigung.",
            "body": "Aktions-Zeitpläne führen zu einer festen Zeit eine Start-Aktionsliste aus und können am Ende eines Zeitraums Endaktionen ausführen."
          },
          "troubleshooting": {
            "title": "17. Fehlerbehebung",
            "bullet5": "Doppelte Aktion: Suche nach sich überschneidenden Rezepten und Home-Assistant-Automatisierungen.",
            "bullet1": "Keine nächste Ausführung: Prüfe Aktivierungszustand, Wochentage, Uhrzeit und Planerstatus.",
            "bullet4": "Falsche Ortszeit: Prüfe die Zeitzone von Home Assistant und die Einstellung zur Uhranzeige des Panels.",
            "bullet3": "Aktion fehlgeschlagen: Prüfe, ob das Ziel noch existiert und die Dienst- oder Ereignisdaten gültig sind.",
            "bullet2": "Scharfschalten blockiert: Prüfe aktuellen Alarmzustand, Modusverfügbarkeit, PIN-Richtlinie, Sensoren und Bedingungen.",
            "body": "Wenn ein Rezept nicht läuft, verfolge in dieser Reihenfolge gespeicherte Aktivierung, Zeitplan oder Auslöser, Laufzeit-Schutzprüfungen, Zielauflösung und letztes Ergebnis."
          },
          "scheduleConcepts": {
            "title": "4. Zeitplan-Konzepte",
            "bullet3": "Modusgrenzen werden zum Ausführungszeitpunkt geprüft.",
            "bullet1": "Die Einstellungen für „Aktiviert“ und Wochentage müssen beide eine Ausführung erlauben.",
            "warning": "Prüfe die Zeitzone von Home Assistant, bevor du dich auf unbeaufsichtigte Zeitpläne verlässt.",
            "bullet4": "Verpasste Ausführungen während eines Neustarts oder Ausfalls werden nicht automatisch nachgeholt.",
            "bullet2": "Ein Zeitraum über Nacht beginnt am gewählten Tag und endet am folgenden Morgen.",
            "body": "Zeitpläne nutzen die lokale Zeit von Home Assistant. Gespeicherte Zeiten bleiben im 24-Stunden-Format, auch wenn das Panel eine 12-Stunden-Uhr anzeigt."
          },
          "vacationSchedules": {
            "title": "10. Urlaubs-Zeitpläne",
            "bullet3": "Start- und Endaktionen bleiben ausdrücklich festgelegt, auch über Zeitfenster über Nacht.",
            "warning": "Schalte „Manuell ein“ aus oder setze es zurück, wenn eine vorübergehende Überschreibung nicht mehr nötig ist.",
            "bullet2": "Es kann ausschließlich der Urlaubsmodus verlangt werden, wenn die Routine in anderen Alarmmodi nicht laufen darf.",
            "bullet1": "„Manuell ein“ ist eine bewusste Überschreibung und von dem berechneten Zeitfenster getrennt.",
            "body": "Urlaubs-Zeitpläne bieten datumsähnliche, wiederkehrende Zeitfenster für Routinen, die nur an ausgewählten Tagen und zu bestimmten Zeiten laufen sollen."
          },
          "examples": {
            "title": "13. Praktische Beispiele",
            "bullet1": "Jeden Werktagabend mit einem Eintrag im Alarm-Planer Scharf (Abwesend) schalten.",
            "bullet2": "Mit Smart Arm Scharf (Abwesend) anfordern, nachdem ein stabiler Sensor an der letzten Ausgangstür geschlossen hat.",
            "bullet4": "Mit einem Aktions-Zeitplan zu festen, sonnenuntergangsähnlichen Zeiten eine Lichtszene ausführen.",
            "bullet3": "Mit einer Alarm-Reaktion ausgewählte Lichter einschalten, wenn der Alarm „Ausgelöst“ wird.",
            "bullet5": "Einen Urlaubs-Zeitplan für Routinen nutzen, die Anwesenheit vortäuschen, solange der Urlaubsmodus aktiv ist.",
            "body": "Beginne mit einer eng gefassten Routine, prüfe sie und füge erst dann weitere Bedingungen oder Empfänger hinzu."
          },
          "statusResults": {
            "title": "12. Status und Ergebnisse",
            "bullet1": "Deaktiviert bedeutet, dass die gespeicherte Regel verfügbar bleibt, aber nicht laufen kann.",
            "bullet2": "Blockiert oder übersprungen erklärt, warum keine angeforderte Aktion angewendet wurde.",
            "bullet4": "Nutze Alarm- und Benachrichtigungsverlauf für zugehörige Nachweise zu Lebenszyklus und Zustellung.",
            "bullet3": "Ein erfolgreiches Aktionsergebnis bedeutet, dass die konfigurierte Pipeline die Anforderung akzeptiert hat; prüfe den Home-Assistant-Zustand des Ziels für den endgültigen Zustand.",
            "body": "Rezeptzeilen zeigen den gespeicherten Aktivierungszustand und Laufzeitangaben wie nächste Ausführung, letzte Ausführung, letztes Ergebnis, ausstehende Verzögerung, bereit, blockiert, übersprungen oder deaktiviert."
          },
          "safeTesting": {
            "title": "16. Ablauf zum sicheren Testen",
            "bullet2": "Nutze Probelauf-Tests, wo verfügbar, und lies jede Blockade.",
            "bullet1": "Lass das Rezept deaktiviert, während du Felder und Ziele prüfst.",
            "bullet4": "Prüfe Zeitablauf über Nacht, Zeitzone, Modusgrenzen und Verhalten nach einem Neustart.",
            "bullet5": "Aktiviere das endgültige Rezept erst, wenn Ergebnis und Verlauf nachvollziehbar sind.",
            "bullet3": "Wähle für Tests mit echten Aktionen ein harmloses Ziel und beobachte Zustand und Protokolle von Home Assistant.",
            "body": "Teste neue Routinen in einem kontrollierten Zeitfenster mit einem beobachtbaren Ziel, bevor du die unbeaufsichtigte Ausführung aktivierst."
          },
          "actions": {
            "title": "3. Aktionstypen und Sicherheit",
            "bullet1": "Bevorzuge registrierte Ziele, da RUBISE sie prüfen und klar beschreiben kann.",
            "bullet2": "Manuelle Entitäts-IDs sind für Ziele gedacht, die nicht aufgelistet sind, und müssen exakt zu Home Assistant passen.",
            "warning": "Der Test einer manuellen Aktion kann ein echtes Gerät schalten, ein Skript ausführen oder ein echtes Ereignis senden.",
            "bullet3": "Benutzerdefinierte Ereignisdaten müssen gültiges JSON sein und dürfen keine PINs, Token oder Zugangsdaten enthalten.",
            "body": "Rezeptaktionen können ein registriertes Home-Assistant-Ziel steuern, einen unterstützten Dienst aufrufen, eine Szene oder ein Skript aktivieren oder ein benutzerdefiniertes Ereignis senden."
          },
          "phoneDeparture": {
            "title": "7. Scharfschalten beim Abgang des Telefons",
            "bullet3": "Die Live-Karte dient nur der Diagnose und entscheidet nie, ob der Alarm scharf geschaltet werden darf.",
            "bullet2": "Benachrichtigungsweg, Aktualität, Bereitschaft der Zone „Zu Hause“ und Bedingungen „Nicht scharf schalten“ müssen bestanden werden.",
            "warning": "Die Aktualisierung des Companion-Standorts erfolgt nach bestem Bemühen. Veraltete oder nicht verfügbare Anwesenheitsdaten blockieren sicherheitshalber.",
            "body": "Profile für den Telefon-Abgang nutzen den Zustand von Person oder Geräte-Tracker in Home Assistant als maßgebliche Quelle für Wechsel zwischen „Zu Hause“ und „Unterwegs“.",
            "bullet1": "Profile können überwachen, eine Schnell-Scharf-Abfrage senden oder nach einer Karenzzeit automatisches Scharfschalten anfordern.",
            "bullet4": "Der Telefon-Abgang schaltet nie unscharf und kann einen Alarm nicht ändern, der bereits scharf, ausstehend, in Scharfschaltung, ausgelöst, unbekannt oder nicht verfügbar ist."
          },
          "haAutomations": {
            "title": "2. Rezepte und Home-Assistant-Automatisierungen",
            "bullet1": "Nutze Rezepte, wenn die sichtbaren Felder die ganze Routine beschreiben.",
            "warning": "Vermeide es, dieselbe Routine in beiden Systemen auszuführen, außer die doppelte Ausführung ist beabsichtigt.",
            "body": "Rezepte sind gepflegte Kurzwege für gängige Alarmroutinen. Sie ersetzen Home-Assistant-Automatisierungen nicht.",
            "bullet2": "Nutze Home-Assistant-Automatisierungen für komplexe Verzweigungen, Templates, numerische Schwellenwerte, Wiederholungsversuche, lange Aktionsketten oder Integrationen, die hier nicht abgebildet sind."
          },
          "tests": {
            "title": "11. Verhalten von Test und manueller Ausführung",
            "body": "„Testen“ bedeutet nicht in jedem Bereich der Rezepte dasselbe.",
            "bullet2": "Das Testen des Alarm-Planers folgt der normalen Alarm-Pipeline und kann den Alarmzustand ändern.",
            "bullet3": "Tests von Alarm-Reaktionen, Aktions-Zeitplänen und Urlaubs-Zeitplänen führen echte konfigurierte Aktionen aus.",
            "bullet1": "Das Testen von Smart-Arm-Regeln sowie Bereitschaft oder Simulation des Telefon-Abgangs sind Probeläufe und schalten nicht scharf.",
            "warning": "Bestimme vor dem Testen jedes Ziel und stelle sicher, dass Sirenen, Schlösser, Türen, Beleuchtung und Haushaltsmitglieder darauf vorbereitet sind."
          },
          "limits": {
            "title": "18. Grenzen und weiterführende Hinweise",
            "bullet2": "Sie holen verpasste Zeitpläne nach Ausfallzeiten nicht nach.",
            "bullet4": "Verlagere komplexe Logik in Home-Assistant-Automatisierungen und halte für jede Routine genau einen klaren Verantwortlichen.",
            "body": "Rezepte bevorzugen sichtbare, vorhersehbare Routinen gegenüber einer allgemeinen Automatisierungssprache.",
            "bullet1": "Sie bieten keine beliebigen Templates, Schleifen, Verzweigungsgraphen oder garantierten Wiederholungsversuche.",
            "bullet3": "Sie schließen nicht selbst auf Zuständigkeiten, kehren keine Aktionen um und umgehen weder Alarm-Autorisierung noch Sicherheitsprüfungen."
          },
          "connections": {
            "title": "14. Verbindungen zum Rest von RUBISE",
            "bullet1": "Modusbezeichnungen und Verfügbarkeit stammen aus den Modi.",
            "bullet2": "Quellen für Smart Arm stammen aus den verwalteten Sensoren und ihrem aktuellen Zustand.",
            "bullet3": "Ergebnisse und Abfragen des Telefon-Abgangs nutzen konfigurierte Benachrichtigungsgeräte und Gruppen.",
            "bullet4": "Der Alarmverlauf erklärt Zustandsübergänge; der Benachrichtigungsverlauf erklärt Sendeversuche und Empfangsbestätigungen.",
            "body": "Rezepte nutzen vorhandene Modi, Sensoren, Benutzer, Benachrichtigungen, Aktionsziele, Verläufe und die kanonische Alarm-Pipeline."
          },
          "smartArm": {
            "bullet2": "Smart Arm kann nur scharf schalten und schaltet nie unscharf.",
            "bullet1": "Vorlagen sind Ausgangspunkte; prüfe jedes erzeugte Feld.",
            "bullet3": "Eine ausstehende Verzögerung wird abgebrochen, wenn die Regel nicht mehr zutrifft.",
            "warning": "Nutze stabile, bewusst gewählte Quellen, keine Sensoren, die häufig flattern oder versehentlich aktiviert werden.",
            "bullet4": "Die Testauswertung ist ein Probelauf und meldet, ob die Regel das Scharfschalten anfordern würde.",
            "body": "Smart Arm beobachtet einen konfigurierten verwalteten Sensor und kann einen Scharfschaltmodus anfordern, nachdem Auslöser, Verzögerung, Zeitplan, PIN-Richtlinie, Bedingungen und Sperrzeit bestanden sind.",
            "title": "6. Smart-Arm-Auslöser"
          }
        },
        "snapshotTabs": {
          "alarm_scheduler": "Alarm-Planer",
          "reactions": "Alarm-Reaktionen",
          "action_schedules": "Aktions-Zeitpläne",
          "vacation_schedules": "Urlaubs-Zeitpläne",
          "smart_arm": "Smart-Arm-Auslöser"
        },
        "openAria": "Hilfe zu Rezepten öffnen",
        "intro": "Lerne die auf den Alarm ausgerichteten Zeitpläne und Aktionen von RUBISE kennen, wähle das passende Werkzeug und teste Änderungen ohne Überraschungen.",
        "safetyNote": "Einige Rezepttests führen echte Aktionen aus, und Tests des Alarm-Planers können den Alarmzustand ändern. Lies den Abschnitt zum Testen, bevor du „Testen“ verwendest."
      },
      "devices": {
        "related": {
          "mqtt": "MQTT-Manager öffnen",
          "rfBridge": "RF Bridge öffnen",
          "sensors": "Sensoren öffnen",
          "esphome": "ESPHome-Manager öffnen",
          "alarmSensors": "Alarmsensoren öffnen",
          "alarmActions": "Alarmaktionen öffnen",
          "sensorAlerts": "Sensor-Meldungen öffnen",
          "notifications": "Benachrichtigungen öffnen",
          "notificationDevices": "Benachrichtigungsgeräte öffnen",
          "recipes": "Rezepte öffnen",
          "eventSources": "Ereignisquellen öffnen"
        },
        "title": "Hilfe zu Geräten",
        "snapshotTabs": {
          "inputs": "Alarmsensoren",
          "outputs": "Alarmaktionen",
          "mobile": "Benachrichtigungsgeräte",
          "events": "Ereignisquellen"
        },
        "sections": {
          "edgeCases": {
            "title": "13. Sonderfälle",
            "bullet3": "Doppelte Quelle: Zwei Zuordnungen für einen physischen Sensor können wiederholte Aktivität erzeugen.",
            "bullet5": "Änderung am Schema eigener Ereignisse: Aktualisiere die Feldzuordnungen und teste erneut, bevor du Alarmfolgen aktivierst.",
            "warning": "Das Löschen einer Entität in Home Assistant entfernt nicht automatisch jeden Verweis in RUBISE auf ihren verwalteten Sensor oder ihr Aktionsziel.",
            "bullet4": "Wiederhergestellte Entität: Prüfe die Zuständigkeit der Quelle vor dem erneuten Verbinden, damit ein interner Spiegel nicht für eine externe Quelle gehalten wird.",
            "bullet2": "Entferntes Gerät: Deaktiviere oder lösche seinen verwalteten RUBISE-Eintrag, nachdem du bestätigt hast, dass keine Rezepte, Zonen oder Regeln mehr darauf verweisen.",
            "bullet1": "Umbenannte Entität: Aktualisiere oder erstelle die Zuordnung neu; die alte Entitäts-ID wird nicht automatisch in jedem gespeicherten Eintrag zur neuen.",
            "body": "Entitäts-Registries und physische Integrationen ändern sich mit der Zeit. RUBISE bewahrt die gespeicherte Konfiguration, daher müssen veraltete Verweise bewusst geprüft werden."
          },
          "alarmSensors": {
            "title": "4. Alarmsensoren",
            "bullet1": "„Neuen Sensor erstellen“ gibt der Entität eine neue verwaltete Sensor-ID und einen neuen Anzeigenamen.",
            "bullet3": "Wähle den Sensortyp nach dem physischen Verhalten, nicht nur nach dem Entitätsnamen.",
            "bullet5": "Prüfe nach dem Verbinden Aktivierungsstatus, Zuordnungen und Quellenzuständigkeit unter „Sensoren“.",
            "bullet4": "Verwende „Nur Meldung“, wenn Aktivität Sensor-Meldungen unterstützen soll, ohne den scharfen Alarm auszulösen.",
            "example": "Erstelle für binary_sensor.front_door einen Sensor vom Typ „Tür“, weise ihn „Eingang“ zu und teste Übergänge von geschlossen zu offen bei unscharfer Anlage.",
            "bullet2": "„Mit vorhandenem Sensor verknüpfen“ hängt die Entität an einen verwalteten Eintrag, der dieselbe physische Quelle bereits darstellt.",
            "warning": "Verbinde denselben physischen Kontakt nicht über mehrere aktive Quellen, es sei denn, doppelte Ereignisse werden bewusst behandelt.",
            "body": "Das Verbinden eines externen binary_sensor erstellt oder verknüpft einen verwalteten RUBISE-Sensor mit einer Zuordnung ha_entity_state. Die Zuordnung wandelt Zustandsänderungen in Home Assistant in normalisierte Aktivität für Zonen, Modi, Verlauf und Sensor-Meldungen um."
          },
          "alarmActions": {
            "title": "5. Alarmaktionen",
            "bullet1": "Lichter und Schalter unterstützen üblicherweise Einschalten, Ausschalten und Umschalten.",
            "bullet4": "Aktionen zum Entriegeln und für Sirenen gelten als riskant und können eine Bestätigung erfordern.",
            "bullet3": "Sirenen können Ton, Dauer und Lautstärke anbieten; sie zu aktivieren ist ein echter Test mit großer Wirkung.",
            "example": "Registriere ein Flurlicht und nutze dann eine Alarm-Reaktion unter „Rezepte“, um es nur einzuschalten, wenn „Ausgelöst“ eintritt.",
            "warning": "Die Aktion „Testen“ kann den echten Dienst von Home Assistant aufrufen. Warne die Anwesenden und wähle einen harmlosen Zustand, bevor du testest.",
            "bullet5": "Ein manueller Dienst-Rückfall ist fortgeschritten, lässt sich eventuell nicht testen und muss eine exakte Domain, einen exakten Dienst und eine exakte Entitäts-ID verwenden.",
            "bullet2": "Skripte laufen, Szenen werden aktiviert, Tasten gedrückt, Schlösser ver- oder entriegelt, und Abdeckungen öffnen, schließen oder stoppen, sofern unterstützt.",
            "body": "Alarmaktionen registrieren Ziele, die Rezepte nach Alarmereignissen oder nach Zeitplänen steuern dürfen. Die Fähigkeitserkennung beschränkt jedes Ziel auf Aktionen, die seine Domain in Home Assistant und seine Feature-Flags unterstützen."
          },
          "troubleshooting": {
            "title": "15. Fehlerbehebung",
            "bullet7": "Veraltete Ansicht: Prüfe den Synchronisierungsstatus und löse sichtbare ungespeicherte Änderungen oder Konflikte auf.",
            "bullet3": "Eingang inaktiv: Prüfe, ob die Entität ihren Zustand ändert und der verwaltete Sensor sowie die Zuordnung aktiviert sind.",
            "bullet2": "Falsche Quellengruppe: Prüfe Herkunft und Zuordnung des verwalteten Sensors unter „Sensoren“ oder in seinem Quellen-Manager.",
            "bullet5": "Ereignis ignoriert: Prüfe den exakten Ereignisnamen, den Filter für den Ereignistyp, die Zuordnung der Sensor-ID und die Nutzdatenfelder.",
            "bullet4": "Aktion nicht verfügbar: Prüfe die Fähigkeiten-Registry, Feature-Flags, die Verfügbarkeit der Entität und den exakten Dienst.",
            "body": "Folge der Kette von der zuständigen Integration über den Zustand in Home Assistant, die Erkennung in RUBISE, die gespeicherte Zuordnung und die Richtlinie bis zur endgültigen Aktion.",
            "bullet1": "Entität fehlt: Aktualisiere, prüfe, ob sie in Home Assistant existiert, und ob ihre Domain von der jeweiligen Erkennungsansicht unterstützt wird.",
            "bullet6": "Benachrichtigung fehlt: Teste das endgültige Gerät unter „Benachrichtigungen“ und sieh im Benachrichtigungsverlauf nach „Angenommen“, „Fehlgeschlagen“ oder „Übersprungen“."
          },
          "overview": {
            "title": "1. Was „Geräte“ tut",
            "bullet2": "Alarmaktionen registrieren steuerbare Entitäten von Home Assistant für Rezepte.",
            "bullet1": "Alarmsensoren verbinden Aktivitätseingänge mit der verwalteten Sensor-Pipeline.",
            "bullet3": "Ereignisquellen übersetzen einmalige Ereignisse von Home Assistant in verwaltete Sensoraktivität.",
            "bullet4": "Benachrichtigungsgeräte registrieren mobile Notify-Dienste, manuelle Notify-Dienste oder eigene Ereignisziele in Home Assistant.",
            "example": "Ein Türkontakt kann hier erkannt, als Alarmsensor verbunden, einer Zone zugewiesen und dann von den aktivierten Scharf-Modi ausgewertet werden.",
            "body": "„Geräte“ erkennt kompatible Entitäten, die bereits in Home Assistant vorhanden sind, und hilft, sie mit RUBISE zu verbinden. Es ersetzt nicht die Integration, die das physische Gerät verantwortet.",
            "body2": "Verwalte nach dem Einrichten die Alarmsensor-Einträge unter „Sensoren“, Aktionen unter „Rezepte“, die Benachrichtigungsweiterleitung unter „Benachrichtigungen“ und quellenspezifische Hardware im MQTT-Manager, in der RF Bridge oder im ESPHome-Manager."
          },
          "notificationDevices": {
            "title": "7. Benachrichtigungsgeräte",
            "bullet3": "Ziele vom Typ Notify-Entität rufen eine erkannte notify.*-Entität über den unterstützten Notify-Aktionspfad auf. Sie sind nützlich für Integrationen, die Entitäten statt einzelner Dienste bereitstellen.",
            "bullet5": "Ereignisausgaben lösen ein konfiguriertes Ereignis von Home Assistant mit einem begrenzten, versionierten Umschlag für Automatisierungen und externe Brücken aus; es sind keine Push-Geräte.",
            "warning": "Dass Home Assistant einen Notify-Dienstaufruf annimmt, beweist nicht, dass ein Telefon die Nachricht angezeigt oder eine Person sie gelesen hat. Bei anderen Zieltypen bestätigt die Annahme ebenfalls nur, dass Home Assistant die Anfrage für Dienst, Aktion oder Ereignis angenommen hat.",
            "bullet1": "Ziele der Mobile App nutzen notify.mobile_app_*-Dienste und können Aktionen, plattformspezifisches Zustellverhalten und Companion-Empfangsereignisse unterstützen.",
            "bullet4": "Ziele mit älteren Notify-Diensten erhalten die Kompatibilität mit installierten Notify-Diensten, die sich nicht als Notify-Entität abbilden lassen.",
            "bullet2": "HTML5-Browser-Push-Ziele nutzen den HTML5-Notify-Dienst von Home Assistant. Browser und Berechtigungsstatus beeinflussen die Zustellung; reine Companion-Empfangsbestätigungen und mobile Aktionen sind nicht verfügbar.",
            "example": "Erkenne hier ein Companion-Telefon, ein HTML5-Browser-Ziel oder eine Notify-Entität; konfiguriere und teste das Ziel und öffne „Benachrichtigungen“ erst, wenn du Gruppen, Ereignisrouten, Vorlagen oder den Verlauf brauchst.",
            "body": "Benachrichtigungsgeräte registriert Zustellziele nach einem gemeinsamen RUBISE-Modell. Unterstützte Ziele sind Dienste der Companion App (Mobile App), HTML5-Browser-Push, Notify-Entitäten, ältere Notify-Dienste und Ereignisausgaben von Home Assistant. Das Registrieren fügt ein Ziel nicht automatisch jeder Benachrichtigungsregel hinzu.",
            "bullet8": "Nutze den Testablauf des Ziels und prüfe Transport, wirksame Richtlinie und Ergebnis der Empfangsbestätigung, bevor du dich auf die Weiterleitung von Alarm, SOS oder Sensor-Meldungen verlässt.",
            "bullet7": "Konfiguriere jedes Ziel hier: Aktivierung, Sprache, Standard- und Schweregradverhalten, Lautstärke-Überschreibung, Empfangsbestätigungen, Eskalation und Plattformdiagnose nutzen alle die maßgebliche Konfiguration unter „Benachrichtigungen“.",
            "bullet6": "Die automatische Erkennung hält die Zuständigkeits-Metadaten von Home Assistant fest und vermeidet es, Ziele stillschweigend zusammenzuführen, die nur zufällig ähnliche Namen haben.",
            "body2": "Jedes Ziel gibt seine Fähigkeiten an. RUBISE hält Weiterleitung, Sprache, Vorlagen, Gruppen und Verlauf konsistent und aktiviert nur Funktionen, die der gewählte Transport sicher unterstützen kann.",
            "bullet12": "Gruppen, Ereignisweiterleitung, Vorlagen, Zuständigkeit für die Eskalationsrichtlinie und Zustellungsverlauf bleiben unter „Benachrichtigungen“. Diese Seite bearbeitet den Zieleintrag, ohne diese Speicher zu duplizieren.",
            "bullet10": "HTML5-Browser-Ziele bieten Reparatur, erneute Prüfung, Neuladen der Integration, Test und ausdrückliche Hinweise zum Ersetzen. Die Annahme durch den Dienst beweist nicht, dass der Browser die Benachrichtigung angezeigt hat.",
            "bullet9": "Weise einem persönlichen Companion-Gerät genau einen RUBISE-Benutzer zu und prüfe die sichere Freigabe, den PIN-Rückfall, die Standardrichtlinie für geschützte Aktionen, Einstellungen je Aktion und die Bereitschaft. Gemeinsam genutzte Geräte oder Geräte nur für Benachrichtigungen können keinen Benutzer vertreten.",
            "bullet11": "„Aus RUBISE entfernen“ ist umkehrbar und unterdrückt die erneute Erkennung. „Wiederherstellen“ bringt das Ziel deaktiviert zurück; aktiviere es bewusst, nachdem du die wiederhergestellten Routen geprüft hast. Dauerhaftes Löschen behält die dokumentierten Unterdrückungsregeln von RUBISE für den Lebenszyklus bei."
          },
          "examples": {
            "title": "12. Gängige Einrichtungsbeispiele",
            "bullet4": "Alarmlicht: Registriere ein Licht und füge unter „Rezepte“ eine Reaktion auf „Ausgelöst“ hinzu.",
            "bullet1": "Türkontakt: Verbinde binary_sensor.entry_door, wähle „Tür“, weise „Eingang“ zu und konfiguriere eine Eingangsverzögerung.",
            "bullet5": "Türklingel-Ereignis: Ordne eine Ereignisentität einer verwalteten Quelle zu und nutze einen Ablauf nur für Benachrichtigungen.",
            "body": "Beginne mit einem Eingang und einer harmlosen Ausgabe, prüfe den kompletten Weg und füge dann weitere Geräte hinzu.",
            "bullet2": "Bewegung: Verbinde einen binären Bewegungssensor, weise „Innenbereich“ zu und aktiviere diese Zone nur in passenden Modi.",
            "example": "Teste die Quelle in Home Assistant, verbinde sie unter „Geräte“, prüfe sie unter „Sensoren“, weise ihre Richtlinie zu und führe zuletzt einen kontrollierten Test von Anfang bis Ende durch.",
            "bullet3": "Leckwarnung: Verbinde einen binären Feuchtigkeitssensor und nutze Sensor-Meldungen oder das Verhalten „Nur Meldung“, wenn er nie den Einbruchalarm auslösen soll."
          },
          "discovery": {
            "title": "2. Erkennung und Zuständigkeit",
            "bullet1": "Sensoren, die MQTT gehören, werden im MQTT-Manager verwaltet.",
            "bullet2": "Integrierte oder externe Sensoren der RF Bridge werden in der RF Bridge verwaltet.",
            "bullet3": "Zuordnungen zu Entitäten von Home Assistant und eigene verwaltete Einträge werden unter „Sensoren“ verwaltet.",
            "bullet4": "Von RUBISE erzeugte Spiegel werden getrennt gruppiert, damit sie nicht ein zweites Mal verbunden werden.",
            "bullet5": "Die Erkennung nimmt der Integration in Home Assistant, die eine Entität erstellt hat, nicht die Zuständigkeit.",
            "warning": "Binde keinen RUBISE-Spiegel zurück in RUBISE. Nutze die Verwaltungsaktion neben der Zeile.",
            "example": "Ein binärer Sensor der integrierten RF Bridge ist unter „Geräte“ nur zur Information da, weil sein angelernter verwalteter Sensor bereits in der RF Bridge und unter „Sensoren“ existiert.",
            "body": "„Aktualisieren“ liest die aktuellen Zustände und Registry-Metadaten von Home Assistant. RUBISE ordnet verwaltete Quellen anhand gespeicherter Herkunfts- und Zuordnungsdaten ein, bevor es weniger verlässliche Entitäts-Metadaten heranzieht."
          },
          "safeTesting": {
            "title": "14. Checkliste für sicheres Testen",
            "bullet1": "Prüfe zuerst Zustand oder Ereignis der Quellentität in Home Assistant.",
            "bullet4": "Sende bei Benachrichtigungen zuerst an ein Testgerät, bevor du Gruppen testest.",
            "bullet2": "Verbinde ein Gerät und prüfe seinen verwalteten Eintrag und die Zuständigkeit der Quelle.",
            "bullet6": "Prüfe anschließend Alarmverlauf, Benachrichtigungsverlauf und Quellendiagnose.",
            "bullet3": "Wähle bei Aktionen einen harmlosen Zielzustand und vermeide Entriegeln, Sirene oder zerstörerische Skripte.",
            "body": "Teste bei unscharfer Anlage, nachdem die Anwesenden informiert sind und eine bekannte Methode zum Unscharfschalten bereitsteht.",
            "warning": "Der Hilfedialog zu „Geräte“ ist schreibgeschützt, aber Test-Steuerelemente an anderer Stelle können echte Dienstaufrufe ausführen.",
            "bullet5": "Schalte bei Alarmeingängen einen kontrollierten Modus scharf, durchlaufe die vorgesehene Verzögerung und schalte unscharf, bevor du eskalierst."
          },
          "compatibility": {
            "title": "3. Kompatible Entitäten in Home Assistant",
            "bullet2": "Ereignisquellen nutzen event.*-Entitäten; externe Ereignisquellen können auch auf ein benanntes Bus-Ereignis von Home Assistant lauschen.",
            "bullet1": "Die Geräteklasse in Home Assistant ändert Bedeutung und Anzeige, beweist aber nicht, dass ein Sensor für den Alarmeinsatz sicher ist.",
            "bullet3": "Nicht verfügbare und unbekannte Entitäten bleiben zur Diagnose sichtbar, sollten aber erst genutzt werden, wenn ihre zuständige Integration einwandfrei läuft.",
            "example": "Ein numerischer Temperatursensor ist nicht direkt ein Alarmeingang. Erstelle in Home Assistant einen Schwellwert-Helfer oder einen binären Vorlagensensor und verbinde dann diesen binären Sensor.",
            "body2": "Die automatische Aktionserkennung listet Entitäten für Licht, Schalter, Taste, Auswahl, Zahl, Skript, Szene und Sirene auf. Die Fähigkeiten-Registry kann zusätzlich Ziele für Schloss, Abdeckung, Ventilator, input_boolean und media_player abbilden, wenn sie über unterstützte oder manuelle Abläufe registriert werden.",
            "body": "Die Erkennung von Alarmeingängen akzeptiert binary_sensor-Entitäten. Sie erkennt die Geräteklassen Tür, Öffnung, Bewegung, Fenster, Garagentor, Anwesenheit, Rauch, Feuchtigkeit, Vibration, Gas, Kohlenmonoxid, Sabotage, Schloss, Geräusch, Problem, Sicherheit und Batterie; andere binäre Sensoren bleiben für eine bewusste manuelle Prüfung verfügbar."
          },
          "manualFallbacks": {
            "title": "8. Manuelle Ergänzungen und Rückfälle",
            "bullet1": "„Manuellen Alarmsensor hinzufügen“ akzeptiert eine exakte binary_sensor-Entitäts-ID.",
            "bullet4": "Manuelle Ereignisquellen erfordern einen exakten Ereignisnamen und ausdrückliche Feldzuordnungen.",
            "bullet2": "Manuelle Aktionsziele erfordern einen exakten Entitäts- oder Dienstpfad und sollten vorsichtig getestet werden.",
            "bullet3": "Bei manuellen Notify-Diensten entfällt das Präfix notify., wenn das Formular die Dienst-ID so beschreibt.",
            "warning": "Füge niemals Zugriffstoken, Passwörter, PINs, Tag-Werte, Webhook-Geheimnisse oder Broker-Zugangsdaten in Namen oder Ereignisdaten ein.",
            "bullet5": "Ein manueller Eintrag bleibt von der zuständigen Integration in Home Assistant abhängig und kann nicht verfügbar werden, wenn diese Entität oder dieser Dienst umbenannt wird.",
            "example": "Ist ein unterstützter Notify-Dienst installiert, aber nicht erkannt, füge seinen exakten Notify-Dienst hinzu und sende unter „Benachrichtigungen“ einen risikoarmen Test.",
            "body": "Manuelle Ergänzungen gibt es für Entitäten oder Dienste, die die sichere Erkennung nicht einordnen kann. Sie erfordern exakte Bezeichner und umgehen die normale Validierung nicht."
          },
          "statesTesting": {
            "title": "11. Zustände, Verfügbarkeit und Tests",
            "bullet2": "Prüfe, dass Ereignisentitäten bei jedem vorgesehenen Tastendruck oder jeder Geste aktualisiert werden.",
            "bullet4": "Prüfe, dass Benachrichtigungsdienste aktiviert sind, und teste jedes endgültig aufgelöste Gerät.",
            "bullet5": "Wiederhole die Tests nach Umbenennungen von Entitäten, Neuladen von Integrationen, Firmware-Updates oder Änderungen an der Registry.",
            "bullet1": "Prüfe in den Entwicklerwerkzeugen von Home Assistant, dass binäre Sensoren zwischen „aus“ und „an“ wechseln, bevor du sie verbindest.",
            "bullet3": "Prüfe, dass Aktionsziele die erwartete unterstützte Aktion anbieten, und sieh dir Warnungen an, bevor du testest.",
            "example": "Eine als nicht verfügbar angezeigte Tür sollte in ihrer zuständigen Integration repariert werden, bevor du die Alarm-Modi testest.",
            "body": "Der Entitätszustand in Home Assistant sind Live-Betriebsdaten. RUBISE macht eine nicht verfügbare Entität nicht dadurch zuverlässig, dass es sie registriert."
          },
          "limits": {
            "title": "16. Grenzen und fortgeschrittene Hinweise zu Home Assistant",
            "bullet1": "In diesem Ablauf unter „Geräte“ sind nur binary_sensor-Entitäten direkte Alarmeingänge.",
            "bullet3": "Eigene Ereignisse und manuelle Dienst-Rückfälle erfordern fortgeschrittene Kenntnisse in Home Assistant.",
            "bullet4": "Nutze die Helfer „Schwellwert“ oder „Vorlage“ von Home Assistant, um nicht unterstützte Daten vor RUBISE zu normalisieren.",
            "bullet5": "Nutze den MQTT-Manager, die RF Bridge oder den ESPHome-Manager für quellenspezifische Konfiguration und Diagnose.",
            "bullet2": "Die Erkennung basiert auf Domains und garantiert nicht, dass ein physisches Gerät für den Sicherheitseinsatz geeignet ist.",
            "bullet6": "RUBISE behebt weder Funkabdeckung, Zustellung mobiler Push-Nachrichten, Geräte-Firmware noch nicht verfügbare Integrationen von Home Assistant.",
            "example": "Halte komplexe Umwandlungen in Helfern oder Automatisierungen von Home Assistant und stelle RUBISE dann einen kleinen, stabilen Vertrag aus binärem Sensor, Ereignis oder Dienst bereit.",
            "body": "„Geräte“ bietet bewusst ein sicheres Onboarding, keinen universellen Entitäts-Editor und keinen Automatisierungs-Builder. Home Assistant bleibt zuständig für Integrationen, Helfer, Vorlagen, Änderungen an der Entitäts-Registry und die Verfügbarkeit von Diensten."
          },
          "unsupportedData": {
            "title": "10. Nicht unterstützte Daten kompatibel machen",
            "bullet3": "Weise eine passende Geräteklasse für binäre Sensoren zu, damit Home Assistant „An“ und „Aus“ sinnvoll darstellt.",
            "bullet1": "Verwende einen Schwellwert-Helfer, wenn ein numerischer Sensor über oder unter einem Grenzwert aktiv werden soll.",
            "bullet2": "Verwende einen binären Vorlagensensor für Bedingungen mit mehreren Entitäten oder nicht standardmäßigen Zuständen.",
            "bullet4": "Verwende delay_on oder delay_off in einem binären Vorlagensensor, wenn Rauschen der Quelle bewusst stabilisiert werden muss.",
            "warning": "RUBISE nutzt den Zustand des binären Sensors, den es erhält. Ein schlechter Schwellwert oder eine schlechte Vorlage kann Fehlalarme erzeugen oder einen echten Zustand verbergen.",
            "body": "Alarmeingänge in RUBISE sind binäre Aktivitätsquellen. Wandle numerische, Text- oder zusammengesetzte Daten in einen aussagekräftigen binären Sensor in Home Assistant um, bevor du sie verbindest.",
            "example": "Aktuelles YAML-Muster für Home Assistant: template: - binary_sensor: - name: Freezer Too Warm; state: '{{ states(\"sensor.freezer_temperature\") | float(0) > -10 }}'; device_class: problem. Bevorzuge den Schwellwert-Helfer, wenn ein einzelner numerischer Schwellwert genügt."
          },
          "customEvents": {
            "title": "9. Ereignisausgaben und Kompatibilitäts-Automatisierungen",
            "bullet1": "Verwende einen stabilen Ereignisnamen in Kleinbuchstaben, der den Validierungsregeln des Projekts entspricht, und dokumentiere den Listener, dem er gehört.",
            "bullet3": "Die minimale Ausgabe lässt optionale Details für Integrationen weg, die nur Routing- und Ergebniskontext brauchen; die Standardausgabe liefert die üblichen sicheren Felder zur Fehlersuche.",
            "bullet4": "Ereignisverbraucher müssen Schemaversion und Felder prüfen, bevor sie handeln, und sollten Felder ignorieren, die sie nicht verstehen.",
            "example": "Erstelle ein Ziel „Ereignisausgabe“, lausche in einer Automatisierung von Home Assistant auf sein Ereignis, prüfe die Version des Umschlags und leite nur die Felder weiter, die das Ziel braucht.",
            "warning": "Leite den vollständigen Ereignisumschlag nicht an ein nicht vertrauenswürdiges System weiter. Selbst bereinigter Benachrichtigungskontext kann Informationen über Haushalt, Alarm, Vorfall oder Empfänger verraten.",
            "bullet2": "Der maßgebliche Umschlag ist versioniert und begrenzt. Er benennt Ereignis, Kategorie, Zielabbild, gerenderten Inhalt, Richtlinie, sicheren Kontext und Zeitstempel, ohne ausführbare Aktionsgeheimnisse preiszugeben.",
            "body": "Mit Ereignisausgaben kann RUBISE ein Bus-Ereignis von Home Assistant für eine Automatisierung oder Kompatibilitätsbrücke aussenden. Sie nutzen dasselbe Weiterleitungsmodell für Benachrichtigungen, rufen aber kein Telefon, keinen Browser und keinen Notify-Dienst auf.",
            "bullet5": "Halte Verbraucher idempotent, denn Neustarts, Wiederholungen oder doppelte Ereignisse aus der Quelle können externe Abläufe beeinflussen.",
            "body2": "Wähle den Direktmodus für den konfigurierten Ereignisnamen oder den gemeinsamen Modus für ein gemeinsames RUBISE-Ausgabeereignis. Die Voreinstellungen „Standard“ und „Minimal“ bestimmen, wie viel sicherer Kontext enthalten ist."
          },
          "eventSources": {
            "example": "Ordne event.doorbell einem verwalteten Sensor „Türklingel“ zu und akzeptiere nur den Ereignistyp „Tastendruck“.",
            "bullet1": "Verknüpfe jede Quelle mit einem vorhandenen verwalteten Sensor oder erstelle einen eindeutig benannten Zielsensor.",
            "bullet4": "Inaktiv-Zuordnungen können ein eigenes normalisiertes Inaktiv-Ereignis erzeugen, wenn die Quelle eines liefert.",
            "bullet3": "Bei Bus-Ereignissen ist die zugeordnete Sensor-ID erforderlich; fehlende oder unbekannte Ziele werden sicher verworfen.",
            "bullet2": "Wähle bei Ereignisentitäten die akzeptierten Ereignistypen, wenn nur manche Tastendrücke oder Gesten zählen sollen.",
            "warning": "Die Struktur der Ereignis-Nutzdaten gehört der Quellintegration und kann sich ändern. Teste nach einer Aktualisierung dieser Integration.",
            "body2": "Eine manuelle externe Ereignisquelle lauscht auf genau einen Bus-Ereignisnamen von Home Assistant und ordnet ausgewählte Nutzdatenfelder Sensor-ID, Name, Typ, Zustand und Zeitstempel zu.",
            "body": "Eine Ereignisentität in Home Assistant steht für ein einmaliges Vorkommnis wie einen Tastendruck oder ein Türklingel-Ereignis. RUBISE erkennt die Änderung ihres Zeitstempels und kann optional das Attribut event_type filtern, bevor normalisierte Sensoraktivität entsteht.",
            "title": "6. Ereignisquellen"
          }
        },
        "openAria": "Hilfe zu Geräten öffnen",
        "snapshot": {
          "notifications": "Benachrichtigungsziele",
          "current": "Aktuelle Ansicht „Geräte“",
          "inputs": "Erkannte binäre Sensoren",
          "events": "Erkannte Ereignisentitäten",
          "outputs": "Erkannte Aktionsentitäten"
        },
        "intro": "Erfahre, wie RUBISE Entitäten von Home Assistant erkennt und Alarmsensoren, Aktionsziele, Ereignisquellen und Benachrichtigungsziele verbindet.",
        "safetyNote": "„Geräte“ ist ein Einstiegsbereich. Das Verbinden einer Entität ändert die Konfiguration von RUBISE, doch diese schreibgeschützte Anleitung speichert, testet oder steuert nie ein Gerät."
      },
      "sensors": {
        "related": {
          "modes": "Modi öffnen",
          "rfBridge": "RF Bridge öffnen",
          "sos": "SOS / Nötigung öffnen",
          "zones": "Zonen öffnen",
          "sensorAlerts": "Sensor-Meldungen öffnen",
          "history": "Alarmverlauf öffnen",
          "mqttDiagnostics": "MQTT-Diagnose öffnen",
          "recipes": "Smart-Arm-Auslöser öffnen",
          "mqtt": "MQTT-Sensoreinstellungen öffnen",
          "devices": "Alarmsensoren unter „Geräte“ öffnen"
        },
        "title": "Hilfe zu Sensoren",
        "sections": {
          "bestPractices": {
            "title": "Bewährte Vorgehensweisen",
            "body": "Bevorzuge eine ausdrückliche Identität, eine einzige Quelle der Wahrheit und vorsichtige Standardwerte.",
            "bullet2": "Speise Kompatibilitätsspiegel nicht in die Pipeline zurück, aus der sie stammen.",
            "bullet4": "Halte unbekannte oder nicht verfügbare Quellen aus geschützten Modi heraus, bis sie überprüft sind.",
            "bullet5": "Dokumentiere Abhängigkeiten von Zonen, Modi, Meldungen, SOS und Rezepten, bevor du einen Sensor löschst.",
            "bullet1": "Verwende stabile IDs und aussagekräftige Namen, die den physischen Ort und den Zweck erkennen lassen.",
            "bullet3": "Lehne beibehaltene Alarmeingänge ab und prüfe MQTT- oder Ereignisquellen in einem vertrauenswürdigen Netzwerk."
          },
          "troubleshooting": {
            "title": "Fehlerbehebung",
            "body": "Verfolge Fehler vom Quellentransport über Identität, Zuordnung und Richtlinie bis zum endgültigen Alarmergebnis.",
            "bullet6": "Unerwartete Duplikate: Prüfe mehrere Zuordnungen, die Weiterleitung von Kompatibilitätsereignissen und gespiegelte Entitäten.",
            "bullet5": "RF-Abweichung: Prüfe das angelernte Protokoll bzw. den Code und mögliche Kollisionen zwischen integrierten und externen Kompatibilitätsereignissen.",
            "bullet4": "HA-Entität ignoriert: Prüfe, ob die Entität noch existiert, verfügbar ist und einen konfigurierten aktiven Zustand erreicht hat.",
            "bullet2": "Zeile erscheint, aber kein Alarm: Prüfe Aktivierungsstatus, Platzierung nur für Meldungen, Zone, aktuellen Modus, Ereigniszuordnung und Alarmzustand.",
            "bullet3": "MQTT ignoriert: Prüfe Abonnementbereitschaft, Retain-Flag, exakte Textzuordnung, JSON-Pfad, gemeinsame Sensor-ID und die Begründung in der Diagnose.",
            "bullet1": "Keine Zeile erscheint: Prüfe, ob der Quellen-Manager aktiviert ist, abonniert hat oder lauscht und das erwartete Topic, die erwartete Entität, den erwarteten Code oder Ereignistyp nutzt."
          },
          "sources": {
            "title": "Zuständigkeit der Quelle",
            "bullet3": "HA-Entität: Home Assistant verantwortet die Quellentität; RUBISE beobachtet ihren Zustand über eine Zuordnung.",
            "bullet4": "Benutzerdefiniert: RUBISE oder eine externe Integration verantwortet die Ereigniszustellung für eine manuell erstellte Identität.",
            "bullet5": "Nicht verwaltet: Es gibt Aktivität ohne maßgeblichen verwalteten Eintrag, und sie wird nicht automatisch als vertrauenswürdig behandelt.",
            "bullet1": "Integrierte RF Bridge: Die RF Bridge verantwortet das Anlernen und die Funk-Metadaten; der Sensor-Manager spiegelt die verwaltete Identität.",
            "bullet6": "Normalisierung externer Ereignisse: Eine Zuordnung übersetzt ein gewähltes Ereignis von Home Assistant in ein verwaltetes Sensorereignis.",
            "bullet2": "MQTT: Der MQTT-Manager verantwortet Abonnements und den Transport der Payloads; die Zuordnung unter „Sensoren“ übersetzt Payloads in normalisierte Ereignisse.",
            "body": "Die Quellenbezeichnung zeigt dir, welches Subsystem Erkennung und Transport verantwortet. Der Sensor-Manager verantwortet die gemeinsame Identität und die Alarmrichtlinie."
          },
          "ha": {
            "title": "Sensoren aus Entitäten von Home Assistant",
            "bullet3": "Wähle aktive Zustände, die zur tatsächlichen Domain und Geräteklasse der Entität passen.",
            "bullet1": "Nutze „Geräte“ → „Alarmsensoren“, um unterstützte binary_sensor-Entitäten zu erkennen und zu verbinden.",
            "bullet4": "Binde keinen von RUBISE erzeugten Kompatibilitätsspiegel in dieselbe Sensor-Pipeline zurück.",
            "body": "Zuordnungen zu Entitäten von Home Assistant beobachten eine vorhandene Entität und übersetzen konfigurierte aktive Zustände in RUBISE-Ereignisse.",
            "bullet2": "Die Quellentität bleibt in der Hand von Home Assistant; wird sie dort gelöscht, bleibt die RUBISE-Zuordnung nicht verfügbar, bis sie repariert oder entfernt wird."
          },
          "zonesModes": {
            "title": "Zonen und Scharf-Modi",
            "bullet2": "Das Verschieben eines Sensors ändert, welche Modusregeln auf Zonenebene für ihn gelten.",
            "bullet3": "Modusspezifische Sensor-Ausnahmen können das allgemeinere Zonenverhalten überschreiben.",
            "bullet1": "Neue Sensoren können zunächst „Nicht zugewiesen“ sein, bis du sie bewusst platzierst.",
            "body": "Zonen gruppieren Sensoren nach Bereich oder Zweck. Die Scharf-Modi bestimmen, welche Zonen und Sensor-Ausnahmen geschützt sind.",
            "bullet4": "Prüfe die Richtlinie für Eingangsverzögerung und Sofortauslösung, nachdem du die Zone eines Tür-, Außenhaut- oder Innensensors geändert hast."
          },
          "edgeCases": {
            "title": "Wichtige Sonderfälle",
            "bullet2": "Eine nicht verfügbare Entität in Home Assistant kann keinen neuen Übergang liefern.",
            "bullet3": "Eine beibehaltene MQTT-Nachricht kann empfangen und dennoch absichtlich abgelehnt werden.",
            "bullet1": "Ein deaktivierter Sensor kann noch alten Verlauf haben, nimmt aber nicht normal teil.",
            "bullet5": "Das Löschen und Neuanlegen einer ID stellt eine neue Sensorinstanz dar, auch wenn die sichtbare ID wiederverwendet wird.",
            "body": "Eine Quelle kann intakt sein, während ihre Zuordnung oder Richtlinie ein Alarmergebnis verhindert, und auch das Gegenteil kann vorkommen.",
            "bullet4": "Zwei Zuordnungen für eine Identität können doppelte Aktivität erzeugen, sofern die Quelle keine stabilen Ereignis-IDs oder kein Sperrzeitverhalten liefert."
          },
          "security": {
            "title": "Sicherheit und Datenschutz",
            "bullet1": "Nutze authentifiziertes MQTT, eingeschränkten Netzwerkzugriff, exakte Topics und nicht beibehaltene Sicherheitsnachrichten.",
            "bullet4": "Wende bei externen Integrationen das Prinzip der geringsten Rechte an und deaktiviere eine kompromittierte Quelle, bevor du sie untersuchst.",
            "bullet2": "Schütze Sensoränderungen, das Löschen, Zuordnungen externer Ereignisse und Quelleneinstellungen mit der vorhandenen Richtlinie der Konfigurationssperre.",
            "bullet3": "Die normale Diagnose sollte keine Rohdaten, Zugangsdaten, PINs, Tags, Webhook-Geheimnisse oder Koordinaten preisgeben.",
            "body": "Sensoreingänge können Sicherheitsaktionen anstoßen. Daher müssen Transporte und der Zugriff auf die Konfiguration als vertrauenswürdige Steuerflächen behandelt werden.",
            "warning": "Ein vertrauenswürdiger Transport macht nicht jede eingehende Sensor-ID vertrauenswürdig. Identität und Richtlinie müssen weiterhin bewusst konfiguriert werden."
          },
          "useCases": {
            "title": "Gängige Einrichtungsmuster",
            "body": "Wähle für jede physische Quelle einen klaren Zuständigkeitsweg.",
            "bullet5": "Integration von Drittanbieter-Ereignissen: Zuordnung externer Ereignisse auf eine stabile verwaltete ID.",
            "bullet2": "Innen-PIR: Bewegungszuordnung aktiv/inaktiv mit Gruppierung der Aktivität für einen lesbaren Verlauf.",
            "bullet4": "Vorhandenes MQTT-Gerät: Zuordnung je Sensor zu einem exakten Topic, mit deaktivierten Retain-Nachrichten.",
            "bullet1": "Türkontakt: Zuordnung mit Zustand offen/geschlossen, Eingangs- oder Außenhautzone, optional Eingangsverzögerung.",
            "bullet3": "Rauch- oder Wassersensor: ausdrückliche Zuordnung erkannt/zurück in Ruhe, auf Sicherheit ausgerichtete Meldungen und sorgfältig gewählte Alarmbeteiligung."
          },
          "custom": {
            "title": "Benutzerdefinierte verwaltete Sensoren",
            "bullet3": "Die externe Integration bleibt für zuverlässige Zustellung und Deduplizierung verantwortlich.",
            "bullet1": "Ein benutzerdefinierter Sensor ohne Zuordnung bleibt untätig, bis eine Einspeisung oder eine Integration Aktivität übermittelt.",
            "warning": "Manuelles Einspeisen ist ein Betriebstest und kann den Alarm auslösen, wenn die aktuelle Richtlinie es zulässt.",
            "bullet2": "Behalte für die Lebensdauer einer physischen Quelle dieselbe Sensor-ID, damit Zonen, Verlauf und Regeln zusammenhängend bleiben.",
            "body": "Ein benutzerdefinierter Sensor ist eine stabile verwaltete Identität für manuelle Tests oder eine externe Integration, die keinen eingebauten Quellen-Manager nutzt."
          },
          "overview": {
            "title": "Was der Sensor-Manager tut",
            "bullet3": "Allein ein Aktivitätsverlauf macht eine unbekannte Quelle nicht automatisch vertrauenswürdig oder alarmfähig.",
            "bullet2": "RF Bridge, MQTT, Entitäten von Home Assistant, eigene Integrationen und externe Ereignisse laufen alle in eine einheitliche normalisierte Sensor-Pipeline.",
            "bullet1": "Ein verwalteter Sensor hat eine stabile Sensor-ID, einen Anzeigenamen, einen Typ, einen Aktivierungsstatus, Quellen-Metadaten, Zuordnungen und einen Richtlinienkontext.",
            "body": "Der Sensor-Manager ist das maßgebliche Register für Sensoridentität und Alarmrichtlinie. Die Quellenbereiche sind Ansichten auf dieselben verwalteten Einträge, keine getrennten Sensordatenbanken."
          },
          "controls": {
            "title": "Was die Steuerelemente ändern",
            "warning": "„Aktivität einspeisen“ nutzt die echte Sensor-Pipeline. Verwende es nur für einen bewussten Test.",
            "bullet2": "„Statistiken zurücksetzen“ leert abgeleitete Zähler, nicht den verwalteten Sensor oder seine Konfiguration.",
            "bullet4": "„Löschen“ berücksichtigt die Quelle und entfernt nach Bestätigung den verwalteten Eintrag samt zugehöriger Verweise.",
            "body": "„Bearbeiten“ ändert Identitäts- und Richtlinienfelder. Die Zuordnungssteuerung ändert, wie eine Quelle diese Identität erreicht.",
            "bullet3": "„Verlauf leeren“ entfernt aufgezeichnete Aktivität gemäß den Wartungsschutzmechanismen, nicht die Sensordefinition.",
            "bullet1": "„Aktivieren oder deaktivieren“ steuert, ob der Sensor an der normalen Verarbeitung teilnimmt; der Verlauf wird dabei nicht gelöscht."
          },
          "mqtt": {
            "title": "MQTT-Sensoren und Zuordnungen",
            "bullet4": "Beibehaltene Sicherheitsnachrichten (Retain) werden standardmäßig abgelehnt, um eine Wiedergabe nach einem Neustart zu verhindern.",
            "bullet3": "Gemeinsam genutzte Topics können eine passende Sensor-ID verlangen, sodass eine Nachricht nur ihre vorgesehene Zuordnung erreicht.",
            "warning": "Veröffentliche niemals Befehle, Zugangsdaten, Tag-Scans oder aktive Alarmsensor-Ereignisse mit dem MQTT-Retain-Flag.",
            "bullet1": "Eine Zuordnung je Sensor abonniert genau ein nicht reserviertes Topic und übersetzt konfigurierte Text- oder JSON-Werte.",
            "bullet2": "Textzuordnungen sind standardmäßig exakt und beachten die Groß- und Kleinschreibung. JSON-Pfade sind einfache, durch Punkte getrennte Eigenschaftspfade, keine vollständigen JSONPath-Ausdrücke.",
            "bullet5": "Fehlerhafte, nicht zugeordnete, nicht passende, nicht abonnierte oder Retained-Payloads lösen den Alarm nicht aus; die sichere Begründung findest du in der MQTT-Diagnose.",
            "body": "MQTT kann normalisierte generische Sensorereignisse oder einfache Zustandsnutzdaten je Sensor liefern. Beide Wege münden in die normale verwaltete Sensor-Pipeline."
          },
          "unmanaged": {
            "title": "Nicht verwaltete Aktivitätsquellen",
            "bullet2": "Übernimm eine Quelle erst, nachdem du Herkunft, Typ und vorgesehene Zone geklärt hast.",
            "bullet1": "Sie sind zur Prüfung und Diagnose sichtbar, werden aber nicht automatisch als vertrauenswürdige, normale Alarmsensoren behandelt.",
            "bullet3": "Automatische Übernahmerichtlinien sollten auf vertrauenswürdige Transporte und wohlgeformte normalisierte Ereignisse beschränkt sein.",
            "body": "Nicht verwaltete Zeilen sind in Aktivität oder Statistiken aufgetaucht, haben aber noch keinen maßgeblichen verwalteten Sensoreintrag.",
            "warning": "Eine unbekannte ID kann Rauschen, eine veraltete Integration oder eine nicht vertrauenswürdige Ereignisquelle sein. Untersuche sie vor einer Übernahme."
          },
          "externalEvents": {
            "title": "Normalisierung externer Ereignisse",
            "bullet3": "Die Vorschau prüft die Zuordnung, ohne ein Alarmereignis zu übermitteln.",
            "bullet4": "Die Behandlung unbekannter Sensoren bestimmt, ob eine neue Identität ignoriert, geprüft oder übernommen wird.",
            "warning": "Normalisiere nur Ereignisse vertrauenswürdiger Integrationen. Sonst kann ein Ereignis von Home Assistant zu einem Alarmeingang werden.",
            "bullet2": "Verwende eine feste Sensor-ID für eine dedizierte Quelle oder einen dynamischen Pfad für einen vertrauenswürdigen Ereignisstrom mit mehreren Sensoren.",
            "body": "Eine Zuordnung externer Ereignisse lauscht auf einen Ereignistyp von Home Assistant und wandelt seine Felder in ein normalisiertes RUBISE-Sensorereignis um.",
            "bullet1": "Lege den Ereignistyp sowie die Eigenschaftspfade für Sensor-ID und Ereignis fest; Name, Typ, Zustand und Zeitstempel sind optional."
          },
          "testing": {
            "title": "Einen Sensor sicher hinzufügen und testen",
            "bullet4": "Halte bei jedem Live-Alarmtest eine autorisierte Methode zum Unscharfschalten bereit.",
            "warning": "Vorschau-Werkzeuge verändern nichts; „Aktivität einspeisen“ und echte Quellenereignisse tun das schon.",
            "bullet1": "Nutze zuerst das RF-Anlernen, die MQTT-Diagnose, den Entitätszustand in Home Assistant oder den eigenen Test der Quellintegration.",
            "bullet2": "Prüfe die verwaltete ID, den Typ, den Aktivierungsstatus, die Zone, die Modusbeteiligung und die erwartete Zuordnung von aktiv und zurück in Ruhe.",
            "bullet3": "Führe den ersten physischen Aktivitätstest bei unscharfer Anlage durch und prüfe den Verlauf, bevor du in einem kontrollierten Scharf-Modus testest.",
            "body": "Beginne beim Eigentümer der Quelle, erstelle oder erkenne die Identität, prüfe ihre Zuordnung und bestätige dann die Richtlinie, bevor du bei scharfer Anlage testest."
          },
          "pipeline": {
            "title": "Die normalisierte Ereignis-Pipeline",
            "bullet4": "Ein normalisiertes Ereignis kann Zustand und Verlauf aktualisieren, ohne den Alarm auszulösen.",
            "bullet1": "Der Quellentransport empfängt ein Ereignis und ordnet es dann einer verwalteten Sensoridentität zu.",
            "bullet2": "Sensortyp und zugeordnetes Ereignis bestimmen das Verhalten für aktiv, inaktiv, offen, geschlossen, erkannt oder zurück in Ruhe.",
            "bullet3": "Aktivierungsstatus, Platzierung nur für Meldungen, Zonenzugehörigkeit, Moduslogik, Eingangsverzögerung und weitere Schutzmechanismen entscheiden über das Ergebnis.",
            "body": "RUBISE übersetzt jede unterstützte Quelle in ein normalisiertes Sensorereignis, bevor Sensor-, Zonen-, Modus- und Alarmregeln angewendet werden."
          },
          "identity": {
            "title": "Sensoridentität und stabile IDs",
            "bullet1": "Das Ändern eines Anzeigenamens ändert die Sensor-ID nicht.",
            "bullet3": "Echtes verwaltetes Löschen entfernt die zugehörigen Verweise und gibt die ID für eine bewusste Wiederverwendung frei.",
            "warning": "Lege keine PINs, Tags, Zugangsdaten, Koordinaten oder anderen Geheimnisse in Sensor-IDs oder -Namen ab.",
            "bullet2": "Mehrere Zuordnungen können dieselbe verwaltete Identität speisen, wenn sie denselben physischen Sensor darstellen.",
            "body": "Die Sensor-ID ist der interne Vertrag von RUBISE über Zuordnungen, Zonen, Modi, Verlauf, Meldungen, Rezepte und Integrationen hinweg."
          },
          "states": {
            "title": "Sensortypen, Zustände und Ereignisse",
            "bullet1": "Tür-, Kontakt- und Fensterquellen werden normalerweise auf offen und geschlossen abgebildet.",
            "bullet4": "Unbekannte Typen werden vorsichtig behandelt, bis ihre Bedeutung konfiguriert ist.",
            "bullet3": "Rauch, Kohlenmonoxid, Wasser und Vibration sollten ausdrückliche Zuordnungen erkannt/zurück in Ruhe oder nass/trocken verwenden.",
            "bullet5": "Fernbedienungs- und Tastenereignisse brauchen eine ausdrückliche Richtlinie, bevor sie Alarm-, SOS- oder Rezeptaktionen anfordern dürfen.",
            "bullet2": "Bewegungs- und PIR-Quellen werden normalerweise auf aktiv und inaktiv abgebildet; wiederholte Aktivität kann für die Anzeige gruppiert werden, ohne das erste Alarmereignis zu verzögern.",
            "body": "Der Sensortyp gibt Ereignissen ihre Bedeutung. Türen und Kontakte haben einen Zustand; Bewegung, Vibration, Rauch, Wasser und Fernbedienungseingänge können andere Semantik für „aktiv“ und „zurück in Ruhe“ nutzen."
          },
          "sosRecipes": {
            "title": "SOS, Rezepte und Fernbedienungseingänge",
            "bullet3": "Fernbedienungs- und Tastensensoren sollten genau einen klaren Zweck haben, um doppelte Aktionen zu vermeiden.",
            "body": "Notfallquellen und Automatisierungsauslöser nutzen ausdrückliche Richtlinien auf Basis der verwalteten Sensoridentität.",
            "bullet1": "SOS- / Nötigungsquellen werden getrennt konfiguriert und können nur für Notfälle gelten oder auch am Alarm teilnehmen.",
            "warning": "Teste Notfall- und Automatisierungseingänge erst, nachdem du alle Personen gewarnt hast, die Benachrichtigungen oder Hardwareaktionen erhalten könnten.",
            "bullet2": "Smart-Arm-Auslöser können das Scharfschalten über die normale Alarmverarbeitung anfordern; sie umgehen niemals deren Zustands- und Autorisierungsregeln."
          },
          "history": {
            "title": "Verlauf, Statistiken und Heatmap",
            "bullet4": "Der Alarmverlauf hält Alarmergebnisse fest, nicht jede Nachricht auf Transportebene.",
            "bullet3": "RF-Diagnose und Quellenprotokolle können Transportkontext getrennt vom normalen Sensorverlauf aufbewahren.",
            "bullet2": "Statistiken zurücksetzen, Aktivitätsverlauf leeren, Heatmap bereinigen und verwaltetes Löschen sind getrennte Vorgänge.",
            "bullet1": "Die Gruppierung von Aktivität ändert nur die Darstellung; das erste normalisierte Ereignis erreicht die Alarmauswertung weiterhin sofort.",
            "body": "Sensoraktivität speist die jüngste Aktivität, den Sensorverlauf, Statistiken, die Heatmap-Auswertung und den Kontext von Alarmvorfällen."
          },
          "rf": {
            "title": "Integrierte und externe RF-Sensoren",
            "warning": "Prüfe Protokoll, Code, Sensortyp und Zone, bevor du eine RF-Quelle testest, während die Anlage scharf ist.",
            "bullet3": "Externe Kompatibilitätsereignisse sind nur Ausgaben und werden nie als RF-Beobachtungen in RUBISE zurückgenommen.",
            "bullet4": "Das Löschen eines integrierten RF-Sensors entfernt seinen angelernten Eintrag in der RF Bridge über den zuständigen Manager.",
            "bullet1": "Bearbeite hier den verwalteten Namen oder Typ; die integrierten RF-Metadaten werden zum angelernten Eintrag zurücksynchronisiert.",
            "bullet2": "Optionale binäre RF-Sensoren in Home Assistant sind Kompatibilitätsspiegel, keine zweite Quelle, die in RUBISE zurückgespeist werden sollte.",
            "body": "Lerne integrierte 433-MHz-Sensoren in der RF Bridge an und diagnostiziere sie dort. Der angelernte Eintrag wird mit derselben stabilen Sensor-ID in den Sensor-Manager gespiegelt."
          },
          "alerts": {
            "title": "Sensor-Meldungen und Sensoren nur für Meldungen",
            "bullet2": "Aktivität eines Sensors nur für Meldungen kann weiterhin im Sensorverlauf und in der Diagnose erscheinen.",
            "bullet3": "Zeitpläne, Sperrzeiten, Ziele und Zustellverhalten gehören zur Regel der Sensor-Meldungen.",
            "warning": "Wird ein geschützter Sensor auf „Nur Meldung“ gesetzt, löst er in keinem Modus mehr den Alarm aus.",
            "body": "Sensor-Meldungen können bei Sensoraktivität unabhängig vom Hauptablauf des Alarms benachrichtigen.",
            "bullet1": "Die ausgeblendete Zone „Nur Meldung“ hält einen Sensor für Sensor-Meldungen verfügbar und schließt ihn von der normalen Alarmauslösung aus."
          }
        },
        "snapshot": {
          "managed": "Verwaltete Sensoren",
          "enabled": "Aktivierte Sensoren",
          "alertOnly": "Sensoren nur für Meldungen",
          "unassigned": "Nicht zugewiesene Sensoren",
          "externalMappings": "Zuordnungen externer Ereignisse",
          "unmanaged": "Nicht verwaltete Aktivitätsquellen"
        },
        "intro": "Verstehe Sensoridentität, Quellenzuständigkeit, Zuordnungen, Alarmbeteiligung, Tests und sicheres Entfernen in RUBISE Home Alarm.",
        "safetyNote": "Änderungen an Sensoren können verändern, was den Alarm auslöst. Prüfe Zone, Aktivierungsstatus, Zuordnungen und Modusbeteiligung des Sensors, bevor du dich darauf verlässt."
      },
      "cameras": {
        "snapshot": {
          "managed": "Verwaltete Kameras",
          "alerts": "Kanäle mit Meldungen",
          "alarm": "Kanäle mit Alarm"
        },
        "related": {
          "sensors": "Sensoren öffnen",
          "zones": "Zonen öffnen",
          "modes": "Modi öffnen",
          "alerts": "Sensor-Meldungen öffnen",
          "cameras": "Kameras öffnen"
        },
        "sections": {
          "testing": {
            "title": "Testen",
            "bullet1": "Der Test unterdrückt die Alarmverarbeitung im Normalbetrieb nicht. Teste mit Vorsicht, während die Anlage scharf ist.",
            "bullet2": "Prüfe die letzte Erkennung, die Verfügbarkeit der Quelle, die Warteschlangentiefe und den ONVIF-Wiederverbindungsstatus.",
            "body": "Führe den passiven Kameraerkennungstest aus, löse „Person“ und die allgemeine „Bewegung“ getrennt aus und prüfe, dass nur der konfigurierte Personensensor in den Alarmpfad gelangt."
          },
          "privacy": {
            "title": "Datenschutz",
            "warning": "Lege keine Stream-URLs mit Passwörtern in Kameranamen, Topics oder Bezeichnungen manueller Quellen ab.",
            "body": "RUBISE speichert Kameraidentität, Erkennungstyp, Zeitstempel und Alarmkontext. Es zeichnet kein Video, kein Audio, keine Gesichter und keine Einrichtungs-Snapshots auf."
          },
          "onvif": {
            "title": "Direktes ONVIF",
            "bullet1": "Erkenne ein lokales Gerät oder gib seine private IP-Adresse und den Port ein, teste die Zugangsdaten und prüfe dann Profile und Topics.",
            "bullet3": "Die Zugangsdaten liegen im Konfigurationseintrag von HA, nicht in der Kameraregistrierung von RUBISE oder in der portablen Sensoren-Sicherung.",
            "bullet2": "Direkte Topics beginnen nur als Diagnose. Beobachte das echte Topic und das genaue boolesche Element, bevor du einen Kanal „Person“ übernimmst.",
            "warning": "Eine fehlgeschlagene ONVIF-Verbindung betrifft nur diese direkte Kamera; koppele die Zugangsdaten nach einer Wiederherstellung auf einer anderen HA-Installation neu.",
            "body": "Verwende die ONVIF-Entitäten von HA, wenn die Kamera bereits in Home Assistant eingerichtet ist. Direktes ONVIF ist für lokale Kameras gedacht, die einen eigenen Ereignisweg brauchen."
          },
          "sources": {
            "title": "Kameraquellen",
            "bullet2": "RTSP, MJPEG, HLS, WebRTC und Snapshots sind Medienpfade, keine Erkennungsquellen.",
            "bullet1": "Nutze die manuelle Zuordnung für NVRs, Vorlagenentitäten und Analysen außerhalb des Kamerageräts. Trenne einen Kanal im Sensor-Manager ab, wenn er eine andere Zone braucht.",
            "body": "Kamerageräte in Home Assistant stellen ihre binären Sensoren und Ereignisentitäten desselben Geräts automatisch bereit, auch Geräte mit mehreren ONVIF-Videoprofilen."
          },
          "overview": {
            "title": "Zuständigkeit bei Kameras",
            "body": "Eine Kamera ist ein Gerät mit unabhängigen Medien- und Erkennungsfunktionen. RUBISE verarbeitet Erkennungs-Metadaten; Home Assistant und die Kameraintegration verantworten Video, Codecs, Streams und herstellerspezifische Steuerung."
          },
          "alerts": {
            "title": "Meldungen und Zustand",
            "bullet1": "Der Systemzustand warnt, wenn eine aktivierte, aktiv genutzte Kameraerkennungsquelle fehlt oder nicht verfügbar ist.",
            "body": "Meldung und Alarmauslösung sind voneinander unabhängige Kanalsteuerungen. Regeln für Sensor-Meldungen können bestimmte Kanäle an einem Kamerasensor ansprechen. Offline-Medien allein entziehen einer intakten Erkennungsentität nicht die Gültigkeit."
          },
          "media": {
            "title": "Medien und Steuerung",
            "bullet2": "Nutze die zuständige HA-Integration für herstellerspezifische Steuerung und Stream-Einstellungen.",
            "bullet1": "Eine reine Videoquelle kann ohne Erkennungsentität keinen Alarm auslösen.",
            "body": "„Kamera öffnen“ nutzt die Kameraansicht von Home Assistant. „Snapshot aufnehmen“ fordert für die Einrichtung ein einmaliges Bild über den HA-Proxy an und speichert es nicht in RUBISE."
          },
          "recovery": {
            "title": "Reparatur und Wiederherstellung",
            "bullet2": "Portable Sensoren-Sicherungen enthalten Kamera-Metadaten und Kanäle, aber keine Passwörter für direktes ONVIF.",
            "bullet1": "Deaktivierte Kameras behalten ihre Einträge, verarbeiten aber keine Ereignisse. Ausgeschlossene Kameras bleiben aus der aktiven Erkennung heraus.",
            "body": "Aktualisiere die Fähigkeiten, um neue HA-Erkennungsentitäten hinzuzufügen, ohne bestehende Zuordnungen zu ersetzen. Binde einen vorhandenen Kanal neu, um seine Sensor-Manager-ID zu erhalten."
          },
          "personOnly": {
            "title": "Alarm-Einrichtung nur für Personen",
            "warning": "Neue Kanäle werden passiv beobachtet; Meldungs- und Alarmrouten sind zunächst aus.",
            "bullet1": "Lass die allgemeine „Bewegung“ nur beobachten oder aktiviere Sensor-Meldungen, ohne die Alarmauslösung zu aktivieren.",
            "bullet2": "Ein Kanalname kann auf eine Personenerkennung hindeuten, beweist aber nicht, dass Ereignisse zugestellt werden. Prüfe zuerst einen echten Übergang.",
            "body": "Erfasse die Kamera, aktiviere „Alarmauslösung“ auf ihrem beobachteten Kanal „Person“ und weise ihren verwalteten Kamerasensor dann unter „Sensoren“ oder „Zonen“ einer Eingangszone zu. Dort legst du auch die Teilnahme an den Scharf-Modi fest."
          }
        },
        "title": "Hilfe zu Kameras",
        "intro": "Verbinde Kameraerkennungen mit RUBISE, ohne Videoübertragung und -analyse in die Alarmintegration zu verlagern.",
        "safetyNote": "Änderungen an der Kameraerkennung können die Alarmabdeckung beeinflussen. Prüfe die genaue Quelle „Person“ und ihre Zone, bevor du dich darauf verlässt."
      }
    },
    "notificationDependencyHealth": {
      "action": "Entfernte Geräte prüfen",
      "notifications": "{{count}} Benachrichtigungswege sind von entfernten Geräten betroffen. Prüfe die Wiederherstellung oder ersetze die Wege.",
      "notifications_one": "{{count}} Benachrichtigungsweg ist von entfernten Geräten betroffen. Prüfe die Wiederherstellung oder ersetze den Weg.",
      "recipes": "{{count}} Abhängigkeiten von Smart-Arm-Benachrichtigungen oder Schnell-Scharfschalten sind von entfernten Geräten betroffen.",
      "recipes_one": "{{count}} Abhängigkeit von Smart-Arm-Benachrichtigungen oder Schnell-Scharfschalten ist von entfernten Geräten betroffen.",
      "sos": "{{count}} SOS-Zustell- oder Vertrauensgeräte-Abhängigkeiten sind von entfernten Geräten betroffen. Die Sicherheitsberechtigung erfordert eine manuelle erneute Freigabe.",
      "sos_one": "{{count}} SOS-Zustell- oder Vertrauensgeräte-Abhängigkeit ist von entfernten Geräten betroffen. Die Sicherheitsberechtigung erfordert eine manuelle erneute Freigabe."
    },
    "fingerprintVault": {
      "actions": {
        "preview": "Vorschau",
        "package": "Verschlüsseltes Paket importieren",
        "export": "Verschlüsseltes Paket exportieren",
        "apply": "Passende Einträge wiederherstellen",
        "raw": "Rohen Tresor und Schlüssel wiederherstellen",
        "download": "Verschlüsseltes Paket herunterladen"
      },
      "title": "Wiederherstellung des Fingerabdruck-Tresors",
      "raw": {
        "vault": "Rohe Datei des Fingerabdruck-Tresors",
        "key": "Rohe Schlüsseldatei des Fingerabdruck-Tresors"
      },
      "package": {
        "file": "Verschlüsseltes Wiederherstellungspaket",
        "passphrase": "Passphrase des Wiederherstellungspakets",
        "newPassphrase": "Neue Passphrase des Wiederherstellungspakets"
      },
      "errors": {
        "fileRequired": "Wähle jede erforderliche Wiederherstellungsdatei aus.",
        "fileTooLarge": "Wiederherstellungsdateien für Fingerabdrücke dürfen höchstens 4 MB groß sein."
      },
      "preview": "{{matched}} zugeordnet, {{conflicts}} Konflikte, {{ignored}} ignoriert.",
      "exported": "Verschlüsseltes Wiederherstellungspaket für Fingerabdrücke heruntergeladen.",
      "acknowledgement": "Ich verstehe, dass dieser Vorgang wiederverwendbares Autorisierungsmaterial der Module verarbeitet.",
      "description": "Stelle wiederverwendbares Autorisierungsmaterial der Grow-Module getrennt von gewöhnlichen übertragbaren Sicherungen wieder her.",
      "restored": "Fehlende passende Tresoreinträge wiederhergestellt. Jeder betroffene Leser erfordert nun eine neue Live-Verifizierung.",
      "warning": "Dieses Material kann geschützte Fingerabdruck-Module autorisieren. Bewahre exportierte Pakete offline auf und nimm sie nie in Diagnosen oder gewöhnliche Sicherungen auf."
    },
    "mqttWizard": {
      "title": "MQTT-Sensor hinzufügen",
      "steps": {
        "confirm": "Bestätigen",
        "details": "Name",
        "done": "Fertig",
        "listen": "Zuhören",
        "ecosystem": "Gerätetyp",
        "import": "Geräte wählen",
        "test": "Test",
        "protect": "Schutz"
      },
      "presets": {
        "rtl_433": {
          "name": "rtl_433",
          "description": "Sensoren, die von einem rtl_433-Funkempfänger empfangen werden."
        },
        "shelly": {
          "name": "Shelly",
          "description": "Shelly-Tür-, Fenster- und Bewegungssensoren sowie Shelly-Eingänge."
        },
        "tasmota": {
          "name": "Tasmota",
          "description": "Tasmota-Schalter und -Eingänge, die an einen Tür-, Fenster- oder Bewegungskontakt angeschlossen sind."
        },
        "generic": {
          "name": "Anderes Gerät",
          "description": "Jedes andere Gerät: Gib das Topic ein, auf das gehört werden soll."
        },
        "zigbee2mqtt": {
          "name": "Zigbee2MQTT",
          "description": "Zigbee-Sensoren über Zigbee2MQTT. Du kannst sie auch alle auf einmal importieren."
        },
        "tasmota_rf": {
          "name": "Tasmota-RF-Bridge",
          "description": "433-MHz-Sensoren, die von einer Sonoff RF Bridge mit Tasmota empfangen werden."
        },
        "esphome": {
          "name": "ESPHome (MQTT)",
          "description": "ESPHome-Binärsensoren, die per MQTT veröffentlichen."
        },
        "openmqttgateway": {
          "name": "OpenMQTTGateway",
          "description": "433-MHz-Sensoren, die von einem OpenMQTTGateway empfangen werden."
        }
      },
      "fields": {
        "device": "Gerät",
        "topic": "Topic",
        "code": "Code",
        "sensorType": "Sensortyp",
        "name": "Name",
        "sensorId": "Sensor-ID",
        "stateField": "Zustandsfeld",
        "health": "Zustandsmeldung",
        "learnTopic": "Topic zum Zuhören",
        "baseTopicHelp": "Normalerweise zigbee2mqtt.",
        "baseTopic": "Basis-Topic von Zigbee2MQTT",
        "sensorIdHelp": "Kleinbuchstaben, Ziffern und Unterstriche.",
        "learnTopicHelp": "Zum Beispiel home/garage/#. Ein Platzhalter für den ganzen Broker ist nicht erlaubt.",
        "protection": "Schutz",
        "advanced": "Erweitert"
      },
      "actions": {
        "listen": "Zuhören starten",
        "stop": "Stopp",
        "back": "Zurück",
        "next": "Weiter",
        "add": "Sensor hinzufügen",
        "refresh": "Aktualisieren",
        "useSecondCode": "Verwenden",
        "finish": "Fertigstellen",
        "saving": "Speichern…",
        "addAnother": "Weiteren hinzufügen",
        "listenAgain": "Erneut zuhören",
        "importDevices": "Geräte importieren",
        "importSelected": "{{count}} importieren",
        "importSelected_one": "{{count}} importieren",
        "swap": "Die beiden Werte tauschen",
        "advanced": "Stattdessen manuell einrichten",
        "turnOnInput": "MQTT-Sensoreingabe einschalten",
        "walkTest": "Vollständigen Begehungstest durchführen"
      },
      "values": {
        "open": "Offen",
        "closed": "Geschlossen",
        "detected": "Erkannt",
        "clear": "Ruhe",
        "active": "Aktiv",
        "inactive": "Inaktiv",
        "wet": "Nass",
        "dry": "Trocken"
      },
      "healthParts": {
        "availability": "online/offline",
        "none": "keine",
        "tamper": "Sabotage",
        "signal": "Signal",
        "battery": "Batterie"
      },
      "badges": {
        "likely": "Am wahrscheinlichsten",
        "alreadyAdded": "Bereits hinzugefügt",
        "bothStates": "Beide Zustände gesehen",
        "messages": "{{count}} Nachrichten",
        "messages_one": "{{count}} Nachricht"
      },
      "codeLabel": "Code {{code}}",
      "errors": {
        "nameRequired": "Gib einen Namen ein.",
        "unknown_preset": "Unbekannter Gerätetyp.",
        "invalid_topic": "Das Topic ist ungültig.",
        "nothingSelected": "Wähle mindestens ein Gerät.",
        "topic_required": "Gib ein Topic zum Zuhören ein.",
        "invalid_base_topic": "Das Basis-Topic ist ungültig.",
        "sensor_id_exists": "Ein Sensor mit dieser ID existiert bereits.",
        "generic": "Der MQTT-Sensor konnte nicht eingerichtet werden.",
        "noActiveValue": "Für den ausgelösten Zustand wurde kein Wert erfasst.",
        "binding_overlap": "Ein anderer Sensor verwendet dieses Topic und diesen Wert bereits.",
        "idFormat": "Verwende für die Sensor-ID Kleinbuchstaben, Ziffern und Unterstriche.",
        "topic_too_broad": "Dieses Topic würde den ganzen Broker abhören. Verwende ein engeres Topic.",
        "mqtt_unavailable": "Die MQTT-Bridge läuft nicht. Schalte zuerst die MQTT-Bridge im MQTT-Manager ein.",
        "zigbee2mqtt_devices_unavailable": "Zigbee2MQTT hat nicht geantwortet. Prüfe das Basis-Topic und ob Zigbee2MQTT läuft.",
        "mqtt_bridge_off": "Die MQTT-Sensoreingabe ist aus. Schalte sie zuerst ein.",
        "unknown_zone": "Diese Zone existiert nicht mehr. Wähle eine andere.",
        "invalid_protection": "Wähle, wie der Sensor dein Zuhause schützen soll.",
        "ha_mqtt_not_set_up": "Die MQTT-Integration von Home Assistant ist nicht eingerichtet. Füge sie zuerst unter Einstellungen → Geräte & Dienste hinzu.",
        "broker_disconnected": "Home Assistant ist nicht mit dem MQTT-Broker verbunden. Prüfe den Broker und die MQTT-Integration."
      },
      "listenEnded": "Zuhören beendet",
      "confirmed": "Beide Zustände bestätigt.",
      "waiting": "Warte auf den Sensor…",
      "done": "{{count}} Sensoren hinzugefügt.",
      "done_one": "{{count}} Sensor hinzugefügt.",
      "listening": "Hört zu… noch {{seconds}} s",
      "autoClears": "Geht nach {{seconds}} s von selbst zurück in Ruhe",
      "loadingDevices": "Geräteliste von Zigbee2MQTT wird gelesen…",
      "noDevices": "Es wurden keine unterstützten Zigbee2MQTT-Sensoren gefunden.",
      "willTurnOnInput": "Die MQTT-Sensoreingabe wird beim Speichern eingeschaltet.",
      "nothingHeard": "Es wurde nichts gehört. Prüfe den Gerätetyp und höre erneut zu.",
      "triggerNow": {
        "openmqttgateway": "Löse den Sensor jetzt aus: Öffne die Tür oder drücke die Fernbedienungstaste.",
        "rtl_433": "Löse den Sensor jetzt aus: Öffne die Tür oder drücke die Fernbedienungstaste.",
        "generic": "Löse den Sensor jetzt aus. Geräte, die eine Nachricht senden, erscheinen unten.",
        "tasmota": "Löse den Sensor jetzt aus: Öffne die Tür oder das Fenster oder drücke die Taste.",
        "esphome": "Löse den Sensor jetzt aus: Öffne die Tür oder das Fenster oder geh am Bewegungsmelder vorbei.",
        "shelly": "Löse den Sensor jetzt aus: Öffne die Tür oder das Fenster oder geh am Bewegungsmelder vorbei.",
        "zigbee2mqtt": "Löse den Sensor jetzt aus: Öffne die Tür oder das Fenster, geh vor dem Bewegungsmelder entlang oder drücke die Taste.",
        "tasmota_rf": "Löse den Sensor jetzt aus: Öffne die Tür oder drücke die Fernbedienungstaste. RF-Sensoren wiederholen ihren Code mehrfach; das ist normal."
      },
      "unconfirmedNote": "Es wurde nur ein Zustand gesehen. Du kannst fortfahren, prüfe aber zuerst die Werte.",
      "inputOff": "Die MQTT-Sensoreingabe ist aus, daher können MQTT-Sensoren den Alarm noch nicht erreichen.",
      "doOpposite": "Mach jetzt das Gegenteil (schließe die Tür oder das Fenster), damit RUBISE beide Zustände bestätigen kann.",
      "ecosystemIntro": "Von wo sendet der Sensor seine MQTT-Nachrichten? RUBISE trägt Topic und Werte für dich ein.",
      "importIntro": "Wähle die Sensoren zum Hinzufügen. Für jeden werden Zustandsfeld, Werte für Offen/Geschlossen, Verfügbarkeit und Batterie für dich eingerichtet.",
      "secondCode": "Kurz nach diesem Code kam ein weiterer Code ({{code}}) an. Wenn dies ein Türsensor mit getrennten Codes für Offen und Geschlossen ist, verwende ihn als Code für Geschlossen.",
      "readiness": {
        "blocked": {
          "input": "Die MQTT-Sensoreingabe ist aus, daher können MQTT-Sensoren den Alarm noch nicht erreichen.",
          "broker": "Home Assistant kann deinen MQTT-Broker gerade nicht erreichen.",
          "haMqtt": "Die MQTT-Integration von Home Assistant ist noch nicht eingerichtet, daher kann RUBISE kein MQTT-Gerät hören."
        },
        "haMqtt": {
          "fix": "MQTT einrichten",
          "label": "MQTT-Integration von Home Assistant",
          "help": "Füge die MQTT-Integration (zum Beispiel mit dem Add-on Mosquitto broker) unter Einstellungen → Geräte & Dienste hinzu."
        },
        "title": "Bevor du anfängst",
        "broker": {
          "fix": "MQTT-Einstellungen öffnen",
          "label": "Mit dem MQTT-Broker verbunden",
          "help": "Prüfe, ob der Broker läuft und ob Adresse, Benutzername und Passwort der MQTT-Integration stimmen."
        },
        "input": {
          "label": "MQTT-Sensoreingabe von RUBISE",
          "help": "Schaltet die MQTT-Bridge und die Zuordnungen je Sensor ein."
        },
        "allReady": "MQTT ist verbunden und die Sensoreingabe ist an."
      },
      "test": {
        "waiting": "Warte auf den Sensor…",
        "message": "eine Nachricht",
        "received": "Empfangen: {{state}}",
        "policyOff": "Wird bei Scharfschaltung ignoriert: {{modes}}.",
        "policyInstant": "{{mode}}: Der Alarm ertönt sofort.",
        "trigger": {
          "moment": "Löse ihn jetzt einmal aus. RUBISE zeigt hier an, wenn es ihn hört.",
          "stateful": "Öffne und schließe ihn jetzt einmal. RUBISE zeigt hier an, wenn es ihn hört."
        },
        "policyNotify": "Benachrichtigt {{group}} jederzeit und löst nie den Alarm aus.",
        "policyDelay": "{{mode}}: Du hast {{seconds}} s zum Unscharfschalten, bevor der Alarm ertönt.",
        "triggerMany": "Löse jeden Sensor einmal aus. Jeder bekommt ein Häkchen, sobald RUBISE ihn hört.",
        "sensorAlertsOn": "Sensor-Meldungen waren aus und sind jetzt an, damit Gefahrenmeldungen gesendet werden können."
      },
      "protect": {
        "none": "Keine Zone",
        "suggested": "Empfohlen",
        "notify": "Jederzeit benachrichtigen",
        "noAlarmType": "Tasten und Fernbedienungen lösen nie den Alarm aus; verwende sie unter Rezepte.",
        "noneHelp": "Nicht empfohlen: Der Sensor zählt in jedem Scharf-Modus, mit der eigenen Eingangsverzögerung des Modus.",
        "noneWarning": "Ohne Zone ist dieser Sensor in jedem Scharf-Modus aktiv: {{summary}}.",
        "noTargets": "In {{group}} ist noch niemand, daher würden Benachrichtigungen ins Leere gehen. Füge unter Benachrichtigungen ein Telefon hinzu.",
        "notifyHelp": "Löst nie den Alarm aus. Sendet bei jeder Auslösung eine Benachrichtigung an {{group}}, egal ob scharf oder unscharf.",
        "introHazard": "Rauch-, Wasser- und CO-Sensoren benachrichtigen dich meist jederzeit, statt den Einbruchalarm auszulösen.",
        "intro": "Wie soll dieser Sensor dein Zuhause schützen? Die Zeile unter jeder Auswahl zeigt, was sie in jedem Scharf-Modus bewirkt."
      }
    },
    "zonePolicy": {
      "off": "Aus",
      "instant": "Sofort",
      "delay": "{{seconds}} s zum Unscharfschalten",
      "unassignedWarning": "Keine Zone: in jedem Scharf-Modus aktiv, mit der eigenen Verzögerung des Modus. Wähle unter Zonen eine Zone.",
      "autoZone": "RUBISE hat {{sensor}} bei der ersten Meldung in die Zone „{{zone}}“ gelegt.",
      "changeZone": "Zone ändern"
    }
  },
  "history": {
    "title": "Alarmverlauf",
    "subtitle": "Ereignisprotokoll · Sensoraktivität · Wiedergabe",
    "panelFailed": "Das Panel „Alarmverlauf“ konnte nicht geladen werden",
    "loading": "Wird geladen…",
    "failedToLoad": "Laden fehlgeschlagen",
    "failedToLoadData": "Daten konnten nicht geladen werden",
    "retry": "Erneut versuchen",
    "refresh": "Aktualisieren",
    "csvLabel": "CSV",
    "exportCsv": "CSV exportieren",
    "print": "Drucken",
    "choosePrint": "Wähle, was gedruckt werden soll",
    "theme": "Thema",
    "noDataTitle": "Noch keine Daten",
    "noDataDetail": "Ereignisse erscheinen hier, sobald deine Alarmanlage verwendet wird.",
    "newActivity": "Neue Alarmaktivität erkannt",
    "dismiss": "Schließen",
    "tabs": {
      "timeline": "Zeitleiste",
      "timelineShort": "Zeit",
      "alarms": "Alarme",
      "alarmsShort": "Alarm",
      "sensors": "Sensoren",
      "sensorsShort": "Sens.",
      "users": "Benutzer",
      "usersShort": "User",
      "heatmap": "Heatmap",
      "heatmapShort": "Heat",
      "maintenance": "Wartung",
      "maintenanceShort": "Wart."
    },
    "date": {
      "today": "Heute"
    },
    "common": {
      "unknown": "Unbekannt",
      "unknownMode": "Unbekannter Modus",
      "unknownSensor": "Unbekannter Sensor",
      "unknownAction": "unbekannte Aktion",
      "eventSingular": "{{count}} Ereignis",
      "eventSingular_one": "{{count}} Ereignis",
      "eventPlural": "{{count}} Ereignisse",
      "eventPlural_one": "{{count}} Ereignis",
      "triggerSingular": "{{count}} Auslösung",
      "triggerSingular_one": "{{count}} Auslösung",
      "triggerPlural": "{{count}} Auslösungen",
      "triggerPlural_one": "{{count}} Auslösung",
      "itemSingular": "{{count}} passendes Element",
      "itemSingular_one": "{{count}} passendes Element",
      "itemPlural": "{{count}} passende Elemente",
      "itemPlural_one": "{{count}} passendes Element",
      "itemForDaySingular": "{{count}} passendes Element für diesen Tag",
      "itemForDaySingular_one": "{{count}} passendes Element für diesen Tag",
      "itemForDayPlural": "{{count}} passende Elemente für diesen Tag",
      "itemForDayPlural_one": "{{count}} passendes Element für diesen Tag",
      "noEvents": "Keine Ereignisse"
    },
    "themes": {
      "light": "Hell",
      "dark": "Dunkel",
      "system": "System"
    },
    "themeFamilies": {
      "current": "Aktuelles Thema",
      "blue": "Blau / Standard",
      "noir": "Noir",
      "red": "Rot",
      "gold": "Gold",
      "green": "Grün",
      "pink": "Rosa",
      "barebones": "Schlicht"
    },
    "modes": {
      "disarmed": "Unscharf",
      "armed_home": "Zuhause",
      "armed_away": "Abwesend",
      "armed_night": "Nacht",
      "armed_vacation": "Urlaub",
      "armed_custom_bypass": "Benutzerdefinierte Umgehung",
      "triggered": "Ausgelöst",
      "pending": "Ausstehend",
      "arming": "Wird scharf geschaltet"
    },
    "contexts": {
      "instant": "Sofort",
      "triggered": "Ausgelöst"
    },
    "results": {
      "success": "Erfolg",
      "failure": "Fehlschlag",
      "blocked": "blockiert",
      "warn": "Warnung",
      "cancelled": "abgebrochen"
    },
    "actions": {
      "arm_home": "Zuhause scharf schalten",
      "arm_away": "Abwesend scharf schalten",
      "arm_night": "Nacht scharf schalten",
      "arm_vacation": "Urlaub scharf schalten",
      "arm_custom_bypass": "Mit benutzerdefinierter Umgehung scharf schalten",
      "disarm": "Unscharf schalten",
      "set_pin": "PIN festlegen",
      "set_delays": "Verzögerungen festlegen",
      "failed_pin": "Falsche PIN",
      "locked_out": "Systemsperre",
      "locked": "Abgelehnt (System gesperrt)",
      "command_pin_cancelled": "PIN-Eingabe abgebrochen",
      "history_purge_recoverable": "Verlauf geleert",
      "history_cleanup": "Verlaufsbereinigung",
      "history_restore": "Verlauf wiederhergestellt",
      "history_recovery_deleted": "Wiederherstellungs-Snapshot gelöscht",
      "history_settings_update": "Verlaufseinstellungen aktualisiert",
      "armed_with_open_sensors": "Mit offenen Sensoren scharf geschaltet",
      "entry_delay_started": "Eingangsverzögerung gestartet",
      "configuration_updated": "Konfiguration aktualisiert",
      "configuration_auto_configured": "Sensor automatisch eingerichtet",
      "configuration_created": "Konfigurationselement erstellt",
      "configuration_deleted": "Konfigurationselement gelöscht"
    },
    "timeline": {
      "filters": {
        "trigger": "Alarmauslösung",
        "trigger_event": "Ausgelöster Sensor",
        "sensor": "Sensorereignis",
        "user": "Scharf- / Unscharfschalten",
        "system": "System"
      },
      "types": {
        "trigger": "Alarmauslösung",
        "trigger_event": "Ausgelöster Sensor",
        "sensor": "Sensorereignis",
        "user": "Benutzeraktion",
        "system": "Systemereignis"
      },
      "openCalendar": "Kalender öffnen",
      "calendar": "Kalender",
      "noMatchingEvents": "Keine Ereignisse entsprechen den aktuellen Filtern.",
      "replay": "Wiedergabe",
      "session": "Sitzung",
      "details": {
        "mode": "Modus",
        "sensor": "Sensor",
        "events": "Ereignisse",
        "closed": "Geschlossen",
        "zone": "Zone",
        "context": "Kontext",
        "id": "ID",
        "type": "Typ",
        "event": "Ereignis",
        "state": "Zustand",
        "time": "Zeit",
        "user": "Benutzer",
        "action": "Aktion",
        "result": "Ergebnis",
        "details": "Details"
      }
    },
    "alarms": {
      "noTriggers": "Noch keine Alarmauslösungen aufgezeichnet.",
      "noSubEvents": "Keine Unterereignisse aufgezeichnet."
    },
    "sensors": {
      "noActivity": "Noch keine Sensoraktivität aufgezeichnet."
    },
    "users": {
      "noActivity": "Noch keine Benutzeraktivität aufgezeichnet.",
      "correctPinLockout": "Richtige PIN – Sperre durchgesetzt",
      "failedAttemptBefore": "{{count}} fehlgeschlagener Versuch vor dem richtigen Code",
      "failedAttemptBefore_one": "{{count}} fehlgeschlagener Versuch vor dem richtigen Code",
      "failedAttemptsBefore": "{{count}} fehlgeschlagene Versuche vor dem richtigen Code",
      "failedAttemptsBefore_one": "{{count}} fehlgeschlagener Versuch vor dem richtigen Code",
      "timestamp": "Zeitstempel",
      "userId": "Benutzer-ID",
      "details": "Details",
      "pinEntered": "Eingegebene PIN",
      "digits": "{{count}} Ziffern",
      "digits_one": "{{count}} Ziffer",
      "note": "Hinweis",
      "validPinRejected": "Gültige PIN abgelehnt – Systemsperre aktiv",
      "unknown": "Unbekannt",
      "pinFailures": "PIN-Fehlversuche",
      "episode": "Episode {{number}}",
      "attemptSingular": "{{count}} Versuch",
      "attemptSingular_one": "{{count}} Versuch",
      "attemptPlural": "{{count}} Versuche",
      "attemptPlural_one": "{{count}} Versuch",
      "lockedDuration": "gesperrt {{duration}}",
      "noLockout": "keine Sperre",
      "failedAttempts": "Fehlgeschlagene Versuche",
      "systemLocked": "System gesperrt",
      "duringLockout": "Während der Sperre",
      "correctPin": "Richtige PIN",
      "accessRejected": "Zugriff abgelehnt",
      "correctPinBadge": "RICHTIGE PIN"
    },
    "heatmap": {
      "noData": "Keine Sensordaten für die Heatmap verfügbar.",
      "activeSensors": "Aktive Sensoren",
      "events": "Ereignisse",
      "anomalies": "Auffälligkeiten",
      "days": "{{count}} Tage",
      "days_one": "{{count}} Tag",
      "sensor": "Sensor",
      "eventSingular": "{{count}} Ereignis",
      "eventSingular_one": "{{count}} Ereignis",
      "eventPlural": "{{count}} Ereignisse",
      "eventPlural_one": "{{count}} Ereignis",
      "noEvents": "keine Ereignisse",
      "anomaly": "Auffälligkeit",
      "lastSeen": "Zuletzt gesehen",
      "avgInterval": "Durchschn. Intervall",
      "samples": "Stichproben",
      "pattern": "Muster",
      "activeDays": "Aktive Tage",
      "totalEvents": "Ereignisse gesamt",
      "stateBreakdown": "Zustandsaufschlüsselung",
      "lessThanOneDay": "< 1 Tag",
      "avgDays": "{{count}} Tage",
      "avgDays_one": "{{count}} Tag",
      "inRange": "{{count}} im Zeitraum",
      "inRange_one": "{{count}} im Zeitraum",
      "activeInRange": "Im Zeitraum aktiv",
      "trackedAnalytics": "Erfasste Analysen",
      "hiddenRows": "Ausgeblendete Zeilen",
      "showAllAnalytics": "Alle Analysezeilen anzeigen",
      "showAllAnalyticsHelp": "Erfasste Analysezeilen auch dann einbeziehen, wenn der Sensor im gewählten Zeitraum keine Aktivität hatte.",
      "hide": "Ausblenden",
      "hideFromHeatmap": "In der Heatmap ausblenden",
      "noActivityInRange": "Im gewählten Zeitraum von {{days}} Tagen hatte kein Sensor Aktivität. Verwende „Alle Analysezeilen anzeigen“, um ältere erfasste Sensoren anzusehen.",
      "status": {
        "current": "Aktuell",
        "inactive": "Inaktiv",
        "removed": "Entfernt",
        "history_only": "Nur im Verlauf",
        "analytics_only": "Nur in Analysen",
        "hidden": "Ausgeblendet"
      }
    },
    "calendar": {
      "previousMonth": "Voriger Monat",
      "nextMonth": "Nächster Monat",
      "close": "Schließen",
      "latest": "Neueste",
      "activeDaySingular": "{{count}} aktiver Tag in diesem Monat",
      "activeDaySingular_one": "{{count}} aktiver Tag in diesem Monat",
      "activeDayPlural": "{{count}} aktive Tage in diesem Monat",
      "activeDayPlural_one": "{{count}} aktiver Tag in diesem Monat",
      "noActivityThisMonth": "Keine Aktivität in diesem Monat",
      "jumpHere": "{{date}} – hierher springen",
      "weekdays": {
        "su": "So",
        "mo": "Mo",
        "tu": "Di",
        "we": "Mi",
        "th": "Do",
        "fr": "Fr",
        "sa": "Sa",
        "mon": "Mo",
        "tue": "Di",
        "wed": "Mi",
        "thu": "Do",
        "fri": "Fr",
        "sat": "Sa",
        "sun": "So"
      }
    },
    "replay": {
      "title": "Wiedergabemodus",
      "stop": "Stopp",
      "noEvents": "Keine Ereignisse zum Wiedergeben."
    },
    "printDialog": {
      "title": "{{title}} drucken",
      "description": "Wähle die Tage und Elementtypen aus, die einbezogen werden sollen, bevor die Druckvorschau erzeugt wird.",
      "allDays": "Alle Tage",
      "latest7": "Letzte 7 Tage",
      "latest30": "Letzte 30 Tage",
      "clearDays": "Tage abwählen",
      "allTypes": "Alle {{type}}",
      "clearTypes": "{{type}} abwählen",
      "daysHelp": "Kürze das Archiv auf die Tage, die du wirklich auf Papier haben willst.",
      "typesHelp": "Behalte nur die Zeilenkategorien, die für diesen Bericht wichtig sind.",
      "noFilters": "Dieser Tab bietet derzeit keine zusätzlichen Druckfilter, daher wird die gesamte Ansicht gedruckt.",
      "cancel": "Abbrechen",
      "print": "Drucken",
      "defaultRecentNote": "Standardmäßig die letzten 7 Tage, damit die Druckvorschau schlank bleibt. Wechsle zu allen Tagen, wenn du das vollständige Archiv brauchst.",
      "allRowsSummary": "Alle Zeilen des aktuellen Tabs",
      "allDaysSummary": "alle Tage",
      "allTypesSummary": "alle Elementtypen",
      "unableToPrepare": "Druckfilter konnten nicht vorbereitet werden",
      "printFailed": "Drucken fehlgeschlagen",
      "noDataForView": "Keine Daten für diese Ansicht.",
      "documentTitle": "Alarmverlauf – {{title}}",
      "eventLog": "Ereignisprotokoll von RUBISE Home Alarm",
      "printed": "Gedruckt {{time}}",
      "rows": "Zeilen: {{count}}",
      "rows_one": "Zeilen: {{count}}",
      "footer": "Erzeugt vom Verlaufspanel von RUBISE Home Alarm."
    },
    "printDatasets": {
      "timeline": "Zeitleiste",
      "alarms": "Alarme",
      "sensors": "Sensoren",
      "users": "Benutzer",
      "heatmap": "Heatmap ({{days}} Tage)",
      "days": "Tage",
      "itemTypes": "Elementtypen",
      "timelineItemTypes": "Elementtypen der Zeitleiste",
      "alarmItemTypes": "Elementtypen der Alarme",
      "sensorEventTypes": "Typen der Sensorereignisse",
      "userActionTypes": "Typen der Benutzeraktionen",
      "daysColumns": "Tage / Spalten",
      "sensorStatus": "Sensorstatus",
      "triggerSummary": "Auslösungsübersicht",
      "anomalySensors": "Auffällige Sensoren",
      "activeSensors": "Aktive Sensoren",
      "idleSensors": "Ruhende Sensoren",
      "statusAnomaly": "Auffällig",
      "statusActive": "Aktiv",
      "statusIdle": "Ruhend"
    },
    "csv": {
      "ts": "Zeitstempel",
      "type": "Typ",
      "title": "Titel",
      "start": "Beginn",
      "mode": "Modus",
      "initialSensor": "Erster Sensor",
      "eventTs": "Zeitstempel des Ereignisses",
      "eventSensor": "Sensor des Ereignisses",
      "zone": "Zone",
      "context": "Kontext",
      "day": "Tag",
      "sensorId": "Sensor-ID",
      "sensorName": "Sensorname",
      "sensorType": "Sensortyp",
      "event": "Ereignis",
      "state": "Zustand",
      "userId": "Benutzer-ID",
      "userName": "Benutzername",
      "action": "Aktion",
      "result": "Ergebnis",
      "details": "Details",
      "time": "Zeit",
      "sensor": "Sensor",
      "id": "ID",
      "total": "Gesamt",
      "lastSeen": "Zuletzt gesehen",
      "status": "Status"
    },
    "maintenance": {
      "title": "Verlaufswartung",
      "description": "Bereinige alte Aktivität, verwalte die Aufbewahrung und stelle aktuelle Wartungsänderungen wieder her. Die Zeitleiste bleibt die wichtigste Verlaufsansicht.",
      "adminPin": "Admin-PIN",
      "retention": {
        "title": "Aufbewahrungsrichtlinie",
        "description": "Wähle, wie lange RUBISE den sichtbaren Verlauf und Wiederherstellungs-Snapshots aufbewahrt. Die Aufbewahrung ist auf mindestens 30 Tage festgelegt; nur Sicherheitsereignisse können mit -1 für immer aufbewahrt werden.",
        "security": "Aufbewahrungstage für Sicherheitsereignisse",
        "foreverHint": "Verwende -1, um Sicherheitsereignisse für immer aufzubewahren. Jeder andere Wert wird auf mindestens 30 Tage gehalten.",
        "sensorActivity": "Aufbewahrungstage für Sensoraktivität",
        "heatmap": "Aufbewahrungstage für Heatmap-Analysen",
        "recovery": "Tage für wiederherstellbares Leeren",
        "minimumHelp": "Mindestens 30 Tage.",
        "recoveryHelp": "Mindestens 30 Tage. Wiederherstellungs-Snapshots laufen nach dieser Aufbewahrungsrichtlinie ab und werden hier nicht manuell gelöscht.",
        "flushInterval": "Verlauf speichern alle (Sekunden)",
        "flushIntervalHelp": "2–60 Sekunden; Standard 10. Bei einem Stromausfall können nicht gespeicherte informative Verlaufsdaten verloren gehen. Sicherheitszähler und Empfangsbestätigungen werden sofort gespeichert.",
        "mergeInterval": "Verlauf zusammenführen alle (Minuten)",
        "mergeIntervalHelp": "1–1440 Minuten; Standard 15. Das Speichern des Journals läuft während des Zusammenführens weiter.",
        "rfLearningHelp": "Diese Intervalle gelten auch für das RF-Lernen. Die Aufbewahrung des Verlaufs löscht keine RF-Trainingsdaten."
      },
      "counts": {
        "visibleEvents": "Sichtbare Ereignisse",
        "alarmTriggers": "Alarmauslösungen",
        "sensorActivity": "Sensoraktivität",
        "sensorProfiles": "Sensorprofile",
        "visible_events": "Sichtbare Ereignisse",
        "activity_days": "Aktivitätstage",
        "activity_events": "Aktivitätsereignisse",
        "user_activity_days": "Tage mit Benutzeraktivität",
        "user_events": "Benutzerereignisse",
        "alarm_triggers": "Alarmauslösungen",
        "alarm_trigger_events": "Auslöseereignisse",
        "sensor_stats": "Sensorprofile",
        "activity_sessions": "Aktivitätssitzungen",
        "heatmap_analytics": "Heatmap-Analysen",
        "security_events": "Sicherheitsereignisse",
        "internalDiagnostics": "Interne Diagnose"
      },
      "scopes": {
        "sensorActivity": "Sensoraktivität",
        "sensorActivityHelp": "Entfernt alte Zeilen der Sensoraktivität aus Zeitleiste und Sensoren.",
        "heatmapAnalytics": "Heatmap-Analysen",
        "heatmapAnalyticsHelp": "Entfernt alte Analysen der Sensorprofile aus der Heatmap.",
        "securityEvents": "Sicherheitsereignisse",
        "securityEventsHelp": "Enthält Alarmauslösungen und Prüfzeilen zu Benutzern/Admins. Nur für bewusste Wartung verwenden."
      },
      "cleanup": {
        "title": "Bereinigungsassistent",
        "description": "Zeige alte Datensätze vor der Bereinigung in der Vorschau. Vor dem Entfernen wird ein Wiederherstellungs-Snapshot erstellt.",
        "olderThan": "Datensätze entfernen, die älter sind als (Tage)",
        "securityWarning": "Der Sicherheitsverlauf ist prüfrelevant. Beziehe ihn nur ein, wenn du absichtlich alte Alarm- und Benutzerdatensätze bereinigen willst.",
        "confirmSecurity": "Ich verstehe, dass diese Bereinigung Sicherheitsereignisse einschließt.",
        "olderThanHelp": "Mindestens 14 Tage. Sieh dir zuerst die Vorschau an, um genau zu prüfen, was entfernt wird.",
        "fullWarning": "Diese Bereinigung würde den gesamten derzeit sichtbaren Verlauf entfernen. Verwende sie nur, wenn du bewusst eine Bereinigung wie beim Leeren willst.",
        "confirmFull": "Ich verstehe, dass diese Bereinigung den gesamten derzeit sichtbaren Verlauf entfernt."
      },
      "purge": {
        "title": "Wiederherstellbares Leeren",
        "description": "Leert den sichtbaren Verlauf sofort und behält für das konfigurierte Wiederherstellungsfenster einen Wiederherstellungs-Snapshot.",
        "warning": "Dies blendet die aktuellen Daten des Verlaufspanels sofort aus. Ein Wiederherstellungs-Snapshot wird vorübergehend aufbewahrt, damit du ihn in diesem Tab wiederherstellen kannst.",
        "confirm": "Ich verstehe, dass dies den sichtbaren Verlauf jetzt leert.",
        "confirmHelp": "Der Wiederherstellungs-Snapshot bleibt verfügbar, bis die Aufbewahrungsrichtlinie ihn ablaufen lässt.",
        "quotaTitle": "Monatliches Limit für das Leeren",
        "quotaHelp": "{{remaining}} von {{limit}} wiederherstellbaren Leerungen bleiben für {{month}}.",
        "quotaBlocked": "Das monatliche Limit für wiederherstellbares Leeren ist erreicht. Neue Snapshots beim Leeren sind bis nächsten Monat gesperrt."
      },
      "preview": {
        "title": "Vorschau",
        "cutoff": "{{total}} Element(e) wären betroffen bei Datensätzen, die älter als {{days}} Tage sind.",
        "total": "{{total}} Element(e) wären betroffen."
      },
      "recovery": {
        "title": "Wiederherstellungs-Snapshots",
        "description": "Snapshots werden vor wiederherstellbarem Leeren oder einer Bereinigung erstellt und laufen automatisch ab.",
        "snapshotTitle": "Snapshot {{id}}",
        "created": "Erstellt {{time}}",
        "expires": "Läuft ab {{time}}",
        "empty": "Keine Wiederherstellungs-Snapshots verfügbar.",
        "additiveHelp": "Die Wiederherstellung ist additiv: Sie führt wiederhergestellte Zeilen wieder in den aktuellen Verlauf ein, ohne neuere Einträge zu ersetzen.",
        "retentionManagedHelp": "Snapshots werden nur von der Aufbewahrungsrichtlinie entfernt, nicht über diese Wartungsoberfläche."
      },
      "actions": {
        "saveSettings": "Aufbewahrungseinstellungen speichern",
        "previewCleanup": "Bereinigung in der Vorschau",
        "runCleanup": "Bereinigung ausführen",
        "previewPurge": "Leeren in der Vorschau",
        "purgeVisible": "Sichtbaren Verlauf leeren",
        "restoreMerge": "Wiederherstellen (zusammenführen)",
        "restoreReplace": "Wiederherstellen (ersetzen)",
        "deleteSnapshot": "Snapshot löschen",
        "restoreSnapshot": "Snapshot wiederherstellen"
      },
      "messages": {
        "settingsSaved": "Verlaufseinstellungen gespeichert.",
        "purgeComplete": "Der sichtbare Verlauf wurde geleert und kann wiederhergestellt werden.",
        "cleanupComplete": "Verlaufsbereinigung abgeschlossen.",
        "restoreComplete": "Wiederherstellungs-Snapshot wiederhergestellt.",
        "snapshotDeleted": "Wiederherstellungs-Snapshot gelöscht.",
        "heatmapSensorUnhidden": "Heatmap-Zeile wiederhergestellt."
      },
      "errors": {
        "noHass": "Die Home-Assistant-API ist nicht bereit.",
        "loadFailed": "Wartungsdaten des Verlaufs konnten nicht geladen werden.",
        "saveFailed": "Verlaufseinstellungen konnten nicht gespeichert werden.",
        "previewFailed": "Wartungsaktion konnte nicht in der Vorschau angezeigt werden.",
        "purgeFailed": "Sichtbarer Verlauf konnte nicht geleert werden.",
        "cleanupFailed": "Bereinigung konnte nicht ausgeführt werden.",
        "restoreFailed": "Wiederherstellungs-Snapshot konnte nicht wiederhergestellt werden.",
        "deleteFailed": "Wiederherstellungs-Snapshot konnte nicht gelöscht werden.",
        "heatmapDisplayFailed": "Einstellungen der Heatmap-Anzeige konnten nicht aktualisiert werden."
      },
      "adminPinAction": "Admin-PIN für geschützte Aktionen",
      "adminPinActionHelp": "Erforderlich, um Einstellungen zu speichern, eine Bereinigung auszuführen, den sichtbaren Verlauf zu leeren oder Snapshots wiederherzustellen. Vorschau-Aktionen brauchen keine PIN.",
      "pinRequired": "Gib eine Admin-PIN ein, um diese geschützte Aktion auszuführen.",
      "heatmapDisplay": {
        "title": "Heatmap-Anzeige",
        "description": "Verwalte, welche Analysezeilen in der Heatmap erscheinen, ohne Verlauf oder Sensoranalysen zu löschen.",
        "explanation": "Die Heatmap zeigt jetzt standardmäßig Sensoren mit Aktivität im gewählten Zeitraum. Ausgeblendete Zeilen werden nur in der Anzeige ausgeblendet; Alarmverlauf und Heatmap-Analysen bleiben verfügbar, bis die Bereinigung nach der Aufbewahrung sie entfernt.",
        "analyticsRetentionHelp": "Die Aufbewahrung der Heatmap-Analysen wird von der Aufbewahrungsrichtlinie oben gesteuert und ist unabhängig vom Zeitraum der Heatmap-Ansicht von 7/14/30 Tagen.",
        "hiddenTitle": "Ausgeblendete Heatmap-Zeilen",
        "hiddenEmpty": "Keine Heatmap-Zeilen ausgeblendet.",
        "hiddenMeta": "{{id}} · {{status}}",
        "unhide": "Einblenden"
      }
    },
    "appearancePreview": {
      "alarm": "Alarmauslösung",
      "sensor": "Sensoraktivität",
      "user": "Benutzeraktion",
      "title": "Vorschau der Darstellung"
    },
    "eventColorModes": {
      "themed": "Zum gewählten Thema passend",
      "semantic": "Kategoriefarben beibehalten"
    },
    "appearance": "Darstellung",
    "themeFamily": "Farbthema",
    "navigation": "Ansicht des Verlaufs",
    "eventColors": "Ereignisfarben",
    "search": "Verlauf durchsuchen",
    "colorMode": "Hell- und Dunkelmodus",
    "appearanceDescriptions": {
      "semantic": "Behält getrennte Farben für Alarm, Sensor und Benutzer bei, damit Ereigniskategorien sofort erkennbar bleiben.",
      "themed": "Verwendet das gewählte Farbthema für Ereignisakzente und behält dabei Beschriftungen, Symbole und barrierefreien Text bei.",
      "family": "Ändert Oberflächen, Rahmen, Akzente, Diagramme und ausgewählte Bedienelemente des Panels, ohne die Bedeutung von Ereignissen zu ändern."
    },
    "searchPlaceholder": "Namen, Aktionen, Sensoren, Modi und Ergebnisse durchsuchen"
  },
  "notifications": {
    "alarm_triggered": {
      "title": "🚨 Alarm ausgelöst",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm scharf",
      "message": "Modus: {{mode_label}}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm scharf",
      "message": "{{user_name}} hat den Alarm scharf geschaltet · {{mode_label}}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm unscharf",
      "message": "System unscharf geschaltet"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm unscharf",
      "message": "{{user_name}} hat den Alarm unscharf geschaltet"
    },
    "failed_pin": {
      "title": "⚠️ Falscher PIN-Versuch",
      "message": "Möglicher unbefugter Zugriff"
    },
    "locked_out": {
      "title": "🔒 System gesperrt",
      "message": "Zu viele Versuche. Gesperrt für {{lockout_text}}"
    },
    "sos_triggered": {
      "title": "SOS- / Nötigungsalarm",
      "message": "{{trigger}} • {{mode_label}}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensor still",
      "message": "{{sensor}} seit {{days}} Tagen inaktiv"
    },
    "sensor_alert": {
      "title": "⚠️ Sensor-Meldung",
      "message": "{{sensor}} hat Aktivität erkannt"
    },
    "sensor_alert_open": {
      "title": "⚠️ Sensor-Meldung",
      "message": "{{sensor_name}} wurde geöffnet"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Sensor-Meldung",
      "message": "{{sensor_name}} hat Bewegung erkannt"
    },
    "sensor_alert_water": {
      "title": "⚠️ Sensor-Meldung",
      "message": "{{sensor_name}} hat Wasser erkannt"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Sensor-Meldung",
      "message": "{{sensor_name}} hat Rauch erkannt"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Sensor-Meldung",
      "message": "{{sensor_name}} hat Gas erkannt"
    },
    "sensor_alert_test": {
      "title": "🧪 Testmeldung",
      "message": "Test von {{rule_name}}. Der Alarm wurde nicht ausgelöst."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm weiterhin aktiv",
      "message": "Der Alarm ist seit {{duration_text}} aktiv."
    },
    "alarm_escalation": {
      "title": "Alarm-Eskalation",
      "message": "Der Alarm ist nach {{duration_text}} weiterhin aktiv."
    },
    "sos_escalation": {
      "title": "SOS-Eskalation",
      "message": "Ein SOS- / Nötigungsvorfall ist nach {{duration_text}} weiterhin aktiv."
    },
    "duress_escalation": {
      "title": "SOS-Eskalation",
      "message": "Ein SOS- / Nötigungsvorfall ist nach {{duration_text}} weiterhin aktiv."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm ausgelöst",
      "message": "{{sensor}} • {{mode_label}}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS-Notfall aktiv",
      "message": "{{trigger}} • {{source_label}}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS-Notfall aktiv",
      "message": "{{trigger}} • {{source_label}}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{{state_label}}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Unscharfschalten akzeptiert",
      "message": "Der Alarm wurde über die Benachrichtigungsaktion unscharf geschaltet."
    },
    "alarm_action_disarm_rejected": {
      "title": "Unscharfschalten abgelehnt",
      "message": "Der Alarm konnte über die Benachrichtigungsaktion nicht unscharf geschaltet werden."
    },
    "sos_action_clear_accepted": {
      "title": "SOS abgeschlossen",
      "message": "Der SOS-Vorfall wurde abgeschlossen."
    },
    "sos_action_clear_rejected": {
      "title": "Abschließen des SOS abgelehnt",
      "message": "Der SOS-Vorfall konnte nicht abgeschlossen werden."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS bestätigt",
      "message": "Der SOS-Vorfall wurde bestätigt. Schließe ihn ab, wenn der Notfall behoben ist."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Bestätigen des SOS abgelehnt",
      "message": "Der SOS-Vorfall konnte nicht bestätigt werden."
    },
    "notification_action_expired": {
      "title": "Aktion abgelaufen",
      "message": "Diese Benachrichtigungsaktion ohne PIN ist abgelaufen. Öffne RUBISE Home Alarm für den aktuellen Status."
    },
    "notification_action_no_longer_applies": {
      "title": "Aktion trifft nicht mehr zu",
      "message": "Diese Benachrichtigungsaktion passt nicht mehr zum aktuellen Alarm- oder Vorfallzustand."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm weiterhin ausgelöst",
      "message": "Der Alarm ist seit {{duration_text}} ausgelöst. Letzter Sensor: {{sensor}}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm weiterhin ausgelöst",
      "message": "Der Alarm ist seit {{duration_text}} ausgelöst. Letzter Sensor: {{sensor}}."
    },
    "sos_still_active_reminder": {
      "title": "SOS-Vorfall weiterhin aktiv",
      "message": "Vorfall {{incident_id}} ist seit {{duration_text}} aktiv."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS-Vorfall weiterhin aktiv",
      "message": "Vorfall {{incident_id}} ist seit {{duration_text}} aktiv."
    },
    "duress_still_active_reminder": {
      "title": "SOS-Vorfall weiterhin aktiv",
      "message": "Vorfall {{incident_id}} ist seit {{duration_text}} aktiv."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS-Vorfall weiterhin aktiv",
      "message": "Vorfall {{incident_id}} ist seit {{duration_text}} aktiv."
    },
    "entry_delay_started": {
      "title": "Eingangsverzögerung gestartet",
      "message": "{{sensor_name}} wurde geöffnet (Status: {{alarm_state_label}}). Schalte innerhalb von {{remaining_text}} unscharf, um den Alarm zu verhindern."
    },
    "entry_delay_started_actionable": {
      "title": "Eingangsverzögerung gestartet",
      "message": "{{sensor_name}} wurde geöffnet (Status: {{alarm_state_label}}). Schalte innerhalb von {{remaining_text}} unscharf, um den Alarm zu verhindern."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Eingangsverzögerung unscharf geschaltet",
      "message": "Die Warnung der Eingangsverzögerung wurde unscharf geschaltet."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Unscharfschalten der Eingangsverzögerung abgelehnt",
      "message": "Die Warnung der Eingangsverzögerung konnte über die Benachrichtigungsaktion nicht unscharf geschaltet werden."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Schnell-Scharfschalten verfügbar",
      "message": "{{departure_entity_name}} hat Zuhause verlassen. Tippe, um den Alarm im Modus {{mode_label}} scharf zu schalten."
    },
    "smart_arm_confirmation": {
      "title": "Alarm scharf schalten?",
      "message": "{{rule_name}} möchte den Alarm im Modus {{mode_label}} scharf schalten."
    },
    "phone_departure_arm_success": {
      "title": "Alarm scharf: {{mode_label}}",
      "message": "Alarm um {{time}} per Abgang des Telefons scharf geschaltet, nachdem {{departure_subjects}} gegangen waren."
    },
    "phone_departure_arm_blocked": {
      "title": "Scharfschaltung nicht angewendet",
      "message": "Der Alarm ist bereits im Modus {{current_mode}} scharf. Schalte unscharf und erneut scharf, um den Modus zu ändern."
    },
    "phone_departure_arm_failed": {
      "title": "Scharfschalten beim Verlassen fehlgeschlagen",
      "message": "{{mode_label}} konnte nach dem Verlassen nicht angefordert werden. Grund: {{reason_label}}."
    },
    "phone_departure_arm_skipped": {
      "title": "Scharfschalten beim Verlassen übersprungen",
      "message": "{{profile_name}} hat kein Scharfschalten angefordert. Grund: {{reason_label}}."
    },
    "arm_request_already_armed": {
      "title": "Scharfschaltung nicht angewendet",
      "message": "Der Alarm ist bereits im Modus {{current_mode}} scharf. Schalte unscharf und erneut scharf, um den Modus zu ändern."
    },
    "sensor_battery_low": {
      "title": "🪫 Batterie schwach",
      "message": "Die Batterie von {{sensor}} ist schwach"
    },
    "sensor_offline": {
      "title": "📴 Sensor offline",
      "message": "{{sensor}} meldet sich nicht mehr"
    },
    "sensor_tamper": {
      "title": "⚠️ Sensor-Sabotage",
      "message": "{{sensor}} meldet Sabotage"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirene stummgeschaltet",
      "message": "Die Sirene wurde stummgeschaltet. Der Alarm ist weiterhin ausgelöst."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirene nicht stummgeschaltet",
      "message": "Die Sirene konnte über die Benachrichtigungsaktion nicht stummgeschaltet werden."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Scharf bei offenen Sensoren",
      "message": "{{sensor}} • {{mode_label}}"
    }
  },
  "overviewCard": {
    "settings": {
      "size": {
        "label": "Kartengröße",
        "description": "Skaliere die Alarmkarte der Übersicht für Dashboards, Tablets oder Wandpanels.",
        "custom": "Eigene Größe",
        "percent": "{{value}} %"
      },
      "sos": {
        "title": "Anzeige SOS / Nötigung",
        "description": "Steuere, wie die Smart-Alarm-Karte aktive Notfall-Vorfälle anzeigt. Stille Nötigung bleibt verborgen, solange sie nicht ausdrücklich aktiviert wird.",
        "showSosIncidents": {
          "label": "SOS-Vorfälle anzeigen",
          "description": "Sichtbare SOS- oder laute Panik-Vorfälle auf der Karte anzeigen."
        },
        "showDuressIncidents": {
          "label": "Nötigungs-Vorfälle anzeigen",
          "description": "Stille Nötigungs-Vorfälle auf dieser Karte anzeigen. Für gemeinsam genutzte oder öffentliche Dashboards ausgeschaltet lassen."
        },
        "showButton": {
          "label": "Sichtbare SOS-Taste anzeigen",
          "description": "Fügt eine SOS-Taste hinzu, die zur Bestätigung gehalten werden muss. Sie ist standardmäßig deaktiviert, um versehentliche Panik-Aktionen zu vermeiden."
        },
        "holdSeconds": {
          "label": "Haltezeit der SOS-Taste",
          "description": "Wie lange die sichtbare SOS-Taste gehalten werden muss, bevor die Bestätigung erscheint."
        },
        "showAcknowledge": {
          "label": "Aktion „Bestätigen“ anzeigen",
          "description": "Der Karte erlauben, aktive Vorfälle zu bestätigen, wenn die Backend-Richtlinie es zulässt."
        },
        "showClear": {
          "label": "Aktion „Abschließen“ anzeigen",
          "description": "Der Karte erlauben, aktive Vorfälle abzuschließen, wenn die Backend-Richtlinie es zulässt."
        }
      }
    },
    "editor": {
      "size": "Kartengröße",
      "custom": "Eigene",
      "customSize": "Eigene Größe",
      "theme": "Design",
      "matchThemeElements": "Bedienelemente ans Design anpassen",
      "themeGlow": "Design-Leuchten",
      "everyday": "Alltag",
      "appearance": "Darstellung",
      "changed": "Geändert",
      "showHeaderIcon": "Kopfzeilen-Symbol anzeigen",
      "pinTakeoverEnabled": "PIN-Bestätigungsbildschirm",
      "pinTakeoverTimeout": "Zeitlimit der PIN-Bestätigung",
      "keypadButtonSize": "Größe der Tastenfeld-Tasten",
      "keypadDensity": "Tastenfeld-Abstand",
      "advancedKeypad": "Tastenfeld-Optionen",
      "keypadMode": "Tastenfeld-Verhalten",
      "activeSensorLimit": "Angezeigte aktive Sensoren",
      "recentActivityLimit": "Angezeigte letzte Aktivität",
      "general": "Allgemein",
      "entity": "Entität",
      "name": "Name",
      "content": "Inhalt",
      "keypadPin": "Tastenfeld und PIN",
      "feedback": "Rückmeldung"
    },
    "keypad": {
      "size": {
        "auto": "Auto",
        "small": "Klein",
        "medium": "Mittel",
        "large": "Groß",
        "xl": "Extragroß",
        "custom": "Eigene"
      },
      "density": {
        "compact": "Kompakt",
        "balanced": "Ausgewogen",
        "comfortable": "Großzügig"
      }
    },
    "takeover": {
      "title": "Befehl bestätigen",
      "prompt": "Gib eine gültige PIN ein, um {{action}} zu bestätigen.",
      "cancel": "Abbrechen",
      "ok": "OK",
      "timeout": "Abbruch in {{seconds}} s",
      "accepted": "Befehl akzeptiert",
      "cancelled": "PIN-Eingabe abgebrochen",
      "expired": "PIN-Eingabe abgelaufen",
      "invalidPin": "Ungültige PIN",
      "lockedOut": "Gesperrt",
      "commandRejected": "Befehl abgelehnt"
    },
    "layouts": {
      "monitorLabel": "Sensormonitor",
      "recentCount": "{{count}} zuletzt",
      "recentCount_one": "{{count}} zuletzt"
    },
    "sos": {
      "title": "SOS-Vorfall aktiv",
      "duressTitle": "Notfall-Vorfall aktiv",
      "active": "Aktiv",
      "acknowledged": "Bestätigt",
      "activeFor": "seit {{time}} aktiv",
      "source": "Quelle: {{source}}",
      "acknowledge": "Bestätigen",
      "acknowledgeWithPin": "Mit PIN bestätigen",
      "clear": "Abschließen",
      "clearWithPin": "Mit PIN abschließen",
      "acknowledgeCommand": "SOS-Vorfall bestätigen",
      "clearCommand": "SOS-Vorfall abschließen",
      "noActiveIncident": "Kein aktiver SOS-Vorfall",
      "button": "SOS",
      "buttonAria": "Gedrückt halten, um den SOS-Notfall zu starten",
      "buttonHold": "{{seconds}} s halten",
      "behaviors": {
        "silent_duress": "Stille Nötigung",
        "silent_disarm": "Stille Nötigung",
        "loud_panic": "Lauter Panikalarm",
        "incident_only": "Nur Vorfall",
        "trigger_alarm": "Alarm auslösen",
        "standalone_sos": "SOS"
      }
    }
  },
  "card": {
    "status": {
      "lastActivityLabel": "Letzte Aktivität:",
      "lastActivityShortLabel": "Zuletzt:"
    },
    "more": {
      "showAll": "Alle anzeigen",
      "back": "Zurück",
      "close": "Schließen",
      "recentActivityTitle": "Letzte Aktivität",
      "activeSensorsTitle": "Aktive Sensoren",
      "count": "{{count}} Einträge",
      "count_one": "{{count}} Eintrag"
    },
    "editor": {
      "activityTimeFormat": {
        "label": "Zeit der Aktivität",
        "elapsed": "Wie lange her",
        "clock": "Uhrzeit",
        "both": "Beides"
      },
      "moreViewMode": {
        "label": "Ansicht „Weitere Details“",
        "takeover": "Kartenbildschirm",
        "dialog": "Popup"
      },
      "iconUrl": {
        "label": "URL eines eigenen Symbols",
        "description": "Optionale Bild-URL. Ist sie nicht erreichbar, wird das RUBISE-Emblem verwendet."
      },
      "hiddenAction": {
        "title": "Versteckte Aktion",
        "enabled": "Versteckte Aktion aktivieren",
        "description": "Optionale versteckte Geste für Notfall-/SOS-Aktionen, ohne eine sichtbare SOS-Taste anzuzeigen.",
        "gesture": "Geste",
        "gestures": {
          "disabled": "Deaktiviert",
          "cornerTopLeft": "Obere linke Ecke gedrückt halten",
          "cornerTopRight": "Obere rechte Ecke gedrückt halten",
          "cornerBottomLeft": "Untere linke Ecke gedrückt halten",
          "cornerBottomRight": "Untere rechte Ecke gedrückt halten",
          "holdDisarm": "„Unscharf schalten“ gedrückt halten",
          "holdPinButton": "Taste des Tastenfelds gedrückt halten"
        },
        "holdSeconds": "Haltedauer",
        "pinButton": "Taste des Tastenfelds",
        "confirm": "Bestätigung verlangen",
        "disarmWarning": "Wenn „Unscharf schalten“ die PIN-Bestätigung öffnet, richte als Ersatz eine Geste mit einer Taste des Tastenfelds ein."
      }
    },
    "hiddenAction": {
      "ready": "Aktion bereit",
      "confirm": "Bestätigen",
      "cancel": "Abbrechen",
      "sent": "Aktion gesendet",
      "failed": "Aktion fehlgeschlagen",
      "prompt": "Bestätige diese Aktion oder brich sie ab."
    },
    "credentialAuth": {
      "ready": "{{user}} authentifiziert",
      "nextAction": "Die nächste zulässige Scharf- oder Unscharf-Aktion verwendet diese Zugangsdaten."
    }
  },
  "alarmCard": {
    "smartSetup": {
      "title": "Smart RUBISE Home Alarm Card",
      "description": "Registriere die RUBISE-Kartenressource und starte Home Assistant neu oder lade es neu, bevor du die Karte zu deinem Dashboard hinzufügst.",
      "resource": {
        "title": "Kartenressource",
        "register": "Smart-Card-Ressource registrieren",
        "check": "Ressource prüfen",
        "installed": "Installiert",
        "missing": "Fehlt",
        "reloadRequired": "Registriert",
        "manualRequired": "Manuelle Einrichtung erforderlich",
        "unknown": "Unbekannt",
        "registered": "Registriert",
        "refreshNotice": "Ressource registriert. Starte Home Assistant neu oder lade es neu, bevor du die RUBISE-Karte im Dashboard-Editor hinzufügst.",
        "reloadNotice": "Starte Home Assistant neu oder lade es neu, bevor du die RUBISE-Karte im Dashboard-Editor hinzufügst.",
        "refreshHelp": "Erscheint die Karte nicht in der Kartenauswahl, starte Home Assistant neu oder lade es neu und öffne dann den Dashboard-Editor erneut.",
        "refreshButton": "Home Assistant neu laden",
        "refreshConfirm": "Home Assistant jetzt neu laden? Nicht gespeicherte Dashboard-Änderungen gehen möglicherweise verloren."
      },
      "suggestions": {
        "title": "Einrichtungsvorschläge",
        "expert": {
          "title": "Experte",
          "description": "Registriere die Kartenressource und füge die Karte dann manuell zu einem beliebigen Dashboard hinzu."
        },
        "recommended": {
          "title": "Empfohlen",
          "description": "Verwende die RUBISE-Smart-Karte als deine Haupt-Alarmkarte. Füge sie nach dem Registrieren der Ressource manuell zur Übersicht hinzu. Die Standard-Alarmkarte von Home Assistant kannst du selbst entfernen oder ausblenden, wenn du nur eine sichtbare Karte möchtest."
        },
        "compatibility": {
          "title": "Kompatibilität",
          "description": "Verwende beide Karten. Lass die Standard-Alarmkarte von Home Assistant sichtbar und füge die RUBISE-Smart-Karte daneben hinzu."
        }
      },
      "manual": {
        "title": "Manuelle Karteneinrichtung",
        "subtitle": "Ressourcen-URL und Beispiel-YAML für die erweiterte bzw. manuelle Einrichtung.",
        "resourceUrl": "Ressourcen-URL",
        "resourceType": "Ressourcentyp",
        "module": "JavaScript-Modul",
        "cardYaml": "Karten-YAML",
        "copyResource": "Ressourcen-URL kopieren",
        "copyYaml": "Karten-YAML kopieren",
        "copied": "Kopiert"
      }
    },
    "header": {
      "title": "Alarmkarte",
      "description": "Registriere die RUBISE-Kartenressource, starte Home Assistant neu oder lade es neu und füge dann jede RUBISE-Karte im Karteneditor des Dashboards hinzu und konfiguriere sie.",
      "guidance": "Jede Dashboard-Karte kann ihr eigenes Layout, ihre eigene Größe, ihr eigenes Design, Tastenfeld-Verhalten und ihre eigene Sensoranzeige haben. Einstellungen pro Karte haben Vorrang."
    }
  },
  "notificationsHelp": {
    "tab": "Hilfe",
    "copy": "Kopieren",
    "sections": {
      "rules": "Regeln",
      "groups": "Gruppen",
      "general": "Allgemein",
      "devices": "Geräte",
      "escalation": "Eskalation",
      "quickSetup": "Vollständige Einrichtung",
      "testing": "Testliste",
      "troubleshooting": "Fehlerbehebung",
      "history": "Benachrichtigungsverlauf",
      "security": "Datenschutz und Sicherheit",
      "overview": "So funktionieren Benachrichtigungen",
      "actionable": "Interaktive Benachrichtigungen",
      "reminders": "Erinnerungen bei weiterhin ausgelöstem Alarm",
      "editor": "Nachrichten-Editor",
      "transports": "Zieltypen und Kompatibilität"
    },
    "historyResults": {
      "failed": {
        "title": "Fehlgeschlagen",
        "description": "RUBISE hat die Anfrage versucht, sie ist aber fehlgeschlagen oder hat das Zeitlimit überschritten. Die Erklärung ist bereinigt."
      },
      "skipped": {
        "title": "Übersprungen",
        "description": "RUBISE hat dieses Ziel absichtlich nicht übermittelt, weil es deaktiviert, leer, gefiltert, dedupliziert oder überholt war."
      },
      "accepted": {
        "title": "Angenommen",
        "description": "Home Assistant hat den Aufruf des Notify-Dienstes abgeschlossen. Das beweist weder die Anzeige auf dem Telefon noch, dass ein Mensch die Nachricht gelesen hat."
      },
      "interrupted": {
        "title": "Unterbrochen",
        "description": "RUBISE wurde neu gestartet oder neu geladen, bevor das Ergebnis bekannt war."
      },
      "pending": {
        "description": "Die Anfrage wurde gestartet, hat aber noch kein endgültiges Dienstergebnis.",
        "title": "Ausstehend"
      }
    },
    "content": {
      "escalationEventTitle": "Ereignis in Home Assistant",
      "groupsPurposeTitle": "Warum Gruppen verwenden",
      "ruleSeverityTitle": "Schweregrad des Ereignisses",
      "timerModeTitle": "Zeitgesteuerte Erinnerung",
      "alarmEscalationTitle": "Alarm-Eskalation",
      "severityTitle": "Verhalten je Schweregrad",
      "escalationTargetsTitle": "Zusätzliche Ziele",
      "compatibilityTitle": "Kompatibilitätsmodus",
      "languageTemplatesTitle": "Sprachvorlagen",
      "rulesPurposeTitle": "Routing-Regeln für Ereignisse",
      "generalEnableTitle": "Benachrichtigungen aktivieren",
      "groupResolutionTitle": "Auflösung je Gerät",
      "activityGatedTitle": "Neue Aktivität verlangen",
      "replaceIncidentTitle": "Pro Vorfall ersetzen",
      "deviceLanguageTitle": "Sprache der Benachrichtigungen",
      "platformTitle": "Plattformfähigkeiten",
      "sosActionsTitle": "SOS-Vorfall-Aktionen",
      "currentRegistryTitle": "Aktuelles Ereignisregister",
      "noPinActionsTitle": "Aktionen ohne PIN",
      "validationTitle": "Vorschau und Validierung",
      "historyRetentionTitle": "Aufbewahrung und Löschen",
      "generalShortcutsTitle": "Konfigurationsverknüpfungen",
      "writingTitle": "Nützliche Nachrichten schreiben",
      "emptyGroupTitle": "Leere oder deaktivierte Gruppen",
      "reminderRepeatTitle": "Wiederholung und Höchstanzahl",
      "defaultModeTitle": "Standardmodus der Benachrichtigung",
      "deliveryOrderTitle": "Reihenfolge der Verhaltensauflösung",
      "deviceTemplatesTitle": "Gerätespezifische Vorlagen",
      "sharedEngineTitle": "Eine gemeinsame Zustell-Engine",
      "volumeOverrideTitle": "Lautstärke und Geräte-Überschreibung",
      "reminderEscalationTitle": "Erinnerung im Vergleich zur Eskalation",
      "sosEscalationTitle": "Eskalation bei SOS und Nötigung",
      "editorDeliveryTitle": "Überschreibung des Zustellverhaltens",
      "historyGroupsTitle": "Gruppen und aufgelöste Geräte",
      "historyDismissedTitle": "Empfangene und gelöschte Ereignisse",
      "historyPrivacyTitle": "Nachrichtenvorschau und Datenschutz",
      "earlyActivityTitle": "Aktivität vor dem Intervall",
      "disarmActionTitle": "Unscharfschalten und PIN-Prüfung",
      "receiptTitle": "Empfangsrichtlinie der Companion-App",
      "ruleTemplateDifferenceTitle": "Weiterleitungsregeln im Vergleich zu Vorlagen",
      "durableActionsTitle": "Dauerhafte PIN-geschützte Aktionen",
      "deliveryKeysTitle": "Verfügbare Schlüssel für das Zustellverhalten",
      "ruleTargetsTitle": "Ziele und Schutz vor Duplikaten",
      "deviceIdentityTitle": "Identität und Transport des Ziels",
      "editorReceiptTitle": "Überschreibung der Empfangsrichtlinie",
      "groupHistoryTitle": "Verlauf nach Konfigurationsänderungen",
      "receiptKeysTitle": "Verfügbare Schlüssel für die Empfangsrichtlinie",
      "historyReceiptsTitle": "Annahme durch den Dienst im Vergleich zur Empfangsbestätigung",
      "deviceLanguageBody": "Jedes Gerät kann seine eigene Sprache unabhängig von der Sprache des Panels erhalten.",
      "compatibilityBody": "Sendet Nachrichten der einzelnen Phasen getrennt, für Geräte mit eingeschränkter Unterstützung für das Ersetzen.",
      "groupsPurposeBody": "Gruppen bieten wiederverwendbare Empfängergruppen, etwa Administratoren oder Notfallkontakte.",
      "historyGroupsBody": "Eine Gruppensendung erzeugt pro aufgelöstem Gerät einen Eintrag und bewahrt die ursprüngliche Route.",
      "escalationTargetsBody": "Eskalationsziele werden nach der Verzögerung kontaktiert und ersetzen die sofortigen Ereignisziele nicht.",
      "openRubiseBody": "„RUBISE öffnen“ führt zum passenden Panel. Es ändert selbst weder den Alarm- noch den Vorfallzustand.",
      "activityGatedBody": "Eine Erinnerung wird nur gesendet, wenn neue passende Sensoraktivität auftritt, während der Alarm ausgelöst bleibt.",
      "ruleSeverityBody": "Der Schweregrad bestimmt das Verhalten des Geräts, sofern keine spezifischere Überschreibung für das Ereignis oder im Nachrichten-Editor vorhanden ist.",
      "actionableOptionalBody": "Eine Benachrichtigung kann rein informativ bleiben. Aktiviere Aktionen nur dort, wo eine Fernsteuerung angemessen ist.",
      "templateFallbackDiagram": "Geräte-Überschreibung\n  -> Sprach-Ereignis-Überschreibung\n  -> Basis-Ereignisvorlage\n  -> sicherer integrierter Rückfall",
      "escalationEventBody": "Ein optionales Ereignis ermöglicht es fortgeschrittenen Automatisierungen zu reagieren. Verwende einen stabilen Namen und lege keine Geheimnisse in die Nutzdaten.",
      "sosActionsBody": "Die Aktionen zum Bestätigen oder Abschließen eines SOS-Vorfalls nutzen die Richtlinie für die Vorfallkontrolle und den konfigurierten Autorisierungsweg.",
      "clearReplaceBody": "Die vorherige Anzeige wird gelöscht, bevor die neuere Phase gesendet wird, ohne dauerhafte Aktionen oder den Verlauf ungültig zu machen.",
      "deviceTemplatesBody": "Eine Geräte-Überschreibung kann einen einzelnen Endpunkt gesondert behandeln. Halte Überschreibungen selten, damit gemeinsame Formulierungen wartbar bleiben.",
      "ruleTemplateDifferenceBody": "Regeln legen fest, wer ein Ereignis erhält. Der Nachrichten-Editor legt fest, was die Empfänger sehen, und kann das Zustellverhalten überschreiben.",
      "rulesPurposeBody": "Regeln legen fest, welche Geräte oder Gruppen jedes strukturierte Ereignis erhalten. Sie gleichen nicht mit gerenderten Nachrichtentiteln ab.",
      "disarmActionBody": "Ein durch PIN geschütztes „Unscharf“ öffnet den sicheren RUBISE-Ablauf. PINs werden niemals in Vorlagen oder im Benachrichtigungsverlauf gespeichert.",
      "validationBody": "Zeige jede Sprache in der Vorschau an und teste das vorgesehene Gerät, lange Namen, Aktionsbeschriftungen, Schweregrad, Verhalten und Empfangsbestätigungen.",
      "historyRetentionBody": "Das Löschen entfernt nur Zustellungsprotokolle der Benachrichtigungen, nicht den Alarmverlauf, den SOS-Verlauf, die Konfiguration oder Vorfälle.",
      "noPinActionsBody": "Aktionen ohne PIN erfordern eine ausdrückliche Konfiguration und einen begrenzten Umfang. Sie dürfen nicht zu wiederverwendbaren, dauerhaften Steuerelementen werden.",
      "replaceIncidentBody": "Eine höhere Phase kann eine frühere Phase visuell ersetzen. „Alarm ausgelöst“ muss neuer bleiben als „Eingangsverzögerung“.",
      "escalationSafety": "Die Eskalation kann zusätzliche Personen benachrichtigen oder den SOS-Status verraten. Teste Verzögerungen, Wiederholungsgrenzen, Empfänger und Listener.",
      "historyDismissedBody": "Unterstützte Zeitstempel für „empfangen“ und „gelöscht“ sind Belege für eine Geräteinteraktion. „Gelöscht“ kann Verwerfen oder Ersetzen bedeuten.",
      "groupHistoryBody": "Der Verlauf behält für sein Aufbewahrungsfenster sichere Schnappschüsse der Namen von Zielen und Gruppen, ohne Zugangsdaten von Diensten aufzubewahren.",
      "placeholderBody": "Verwende nur die für das Ereignis aufgeführten Platzhalter. Teste fehlenden optionalen Kontext, statt stillschweigend unpassende Daten einzufügen.",
      "quickSetupIntro": "Führe diese Schritte der Reihe nach aus, damit die erste Einrichtung berechenbar verläuft. Teste jede Ebene, bevor du Eskalation oder Geräte-Überschreibungen hinzufügst.",
      "alarmEscalationBody": "Lege Verzögerung, Schweregrad, zusätzliche Ziele, optionales Ereignis, Wiederholungsintervall und maximale Wiederholungen für ungelöste Alarme fest.",
      "sosEscalationBody": "Die SOS-Eskalation ist unabhängig. Eine stille Nötigung kann den Notfallstatus verraten. Wähle deshalb vertrauenswürdige Ziele und teste den Ablauf.",
      "editorDeliveryBody": "„Erben“ behält das normale Verhalten bei. Ein ausdrückliches „Lautlos“, „Vibration“ oder „Ton“ überschreibt diese Ereignisvorlage und wird im Verlauf festgehalten.",
      "escalationIntro": "Die Eskalation läuft nur, wenn ein Alarm oder SOS-Vorfall nach seiner Verzögerung ungelöst bleibt. Zuerst werden die sofortigen Ziele benachrichtigt.",
      "testingIntro": "Teste von einfacher Zustellung bis zum Verhalten im gesamten Ablauf. Ein einfacher Test beweist weder Alarmweiterleitung noch Überschreibung, Aktionen oder Empfangsbestätigungen.",
      "emptyGroupBody": "Eine Gruppe ohne aktivierte Ziele kann nichts zustellen. RUBISE zeichnet ein sicheres Ergebnis „übersprungen“ auf und erfindet keinen Ersatzempfänger.",
      "historyIntro": "Der Benachrichtigungsverlauf ist ein kurzlebiges Betriebsprotokoll. Es erklärt, warum RUBISE ein Ziel gewählt hat und was überprüft werden konnte.",
      "deviceIdentityBody": "Wähle das genaue erkannte Ziel oder den Bezeichner des Endpunkts. Ein freundlicher RUBISE-Name ist nur eine Beschriftung; die Zustellung nutzt den gespeicherten Zieltyp und den Transportbezeichner.",
      "severityBody": "Info, Warnung, Kritisch und Notfall können als lautlos, Vibration oder Ton aufgelöst werden. Ausdrückliche Überschreibungen im Nachrichten-Editor haben Vorrang.",
      "generalShortcutsBody": "Nutze die Verknüpfungen unter Allgemein, um direkt zu verwandten Einstellungen zu springen. Beim Wechsel der Tabs bleiben bereits vorhandene Entwurfswerte der Benachrichtigungen erhalten.",
      "reminderRepeatBody": "Die Wiederholungszeit steuert spätere Erinnerungen. Eine Höchstanzahl begrenzt die Sendungen; null kann bis zur Auflösung weiterlaufen, wo die Oberfläche dieses Verhalten nennt.",
      "actionableIntro": "Interaktive Benachrichtigungen fügen Befehle wie „Unscharf“ oder „RUBISE öffnen“ hinzu. Anfragen durchlaufen weiterhin die Autorisierung und die Zustandsprüfungen von RUBISE.",
      "timerModeBody": "Wenn keine neue Aktivität erforderlich ist, wird im eingestellten Intervall erinnert. Im Mittelpunkt der Nachricht steht weiterhin, wie lange der Alarm schon ausgelöst ist.",
      "actionSecurityWarning": "Behandle interaktive Benachrichtigungen wie Fernbedienungen. Bevorzuge PIN-Schutz, vertrauenswürdige Geräte und den kleinstmöglichen Satz an Aktionen.",
      "languageTemplatesBody": "Bearbeite jeweils ein Ereignis in einer Sprache. Die Gerätesprache wählt den angezeigten Katalog, und fehlender eigener Text folgt der Rückfallkette.",
      "reminderEscalationBody": "Erinnerungen halten die aktuellen Empfänger auf dem Laufenden. Die Eskalation kann nach einer weiteren Verzögerung zusätzliche Empfänger kontaktieren oder ein Automatisierungsereignis auslösen.",
      "writingBody": "Beginne mit der Tatsache aus dem Ablauf, dann Quelle und Zeitpunkt. Bei Erinnerungen steht die Alarmdauer im Vordergrund, die Sensoraktivität ist unterstützender Kontext.",
      "historyReceiptsBody": "„Angenommen“ bedeutet, dass Home Assistant den Dienstaufruf abgeschlossen hat. „Von Companion bestätigt“ bedeutet, dass ein zugeordnetes App-Ereignis eingetroffen ist. Beides beweist nicht, dass ein Mensch die Nachricht gelesen hat.",
      "platformBody": "Android und iOS unterscheiden sich bei Kanälen, Ersetzung, Empfangsbestätigungen und Aktionen. RUBISE wendet unterstützte sichere Felder an und hält das Routing einheitlich.",
      "editorIntro": "Der Nachrichten-Editor passt Titel, Texte, Verhalten, Empfangsrichtlinie und Aktionen der registrierten Ereignisse an, ohne die Weiterleitungsregeln zu ändern.",
      "earlyActivityBody": "Aktivität kann beobachtet werden, bevor eine Erinnerung fällig ist. Die Engine wartet auf das eingestellte Zeitfenster, statt unkontrolliert Duplikate zu senden.",
      "editorReceiptBody": "„Erben“ übernimmt die Richtlinie des Geräts. „Empfangsbestätigung anfordern“ bittet unterstützte Companion Apps um Korrelationsereignisse. „Nicht angefordert“ vermeidet das Warten.",
      "globalDisableWarning": "Das Deaktivieren von Benachrichtigungen kann Wege für Fernwarnung und Fernsteuerung entfernen. Prüfe lokale Sirenen und Panels unabhängig, bevor du dich auf diese Einrichtung verlässt.",
      "overrideWarning": "Eine Überschreibung von Ton oder Lautstärke kann die übliche Lautstärke oder die Fokus-Einstellungen eines Telefons umgehen. Reserviere sie für bewusste dringende Wege und teste jedes Gerät.",
      "durableActionsBody": "Eine neuere Benachrichtigung oder eine visuelle Ersetzung macht eine ältere PIN-geschützte Aktion nicht ungültig. Eine gültige PIN und der aktuelle Zustand entscheiden über das Ergebnis.",
      "volumeOverrideBody": "Payloads zur Plattform-Überschreibung können das normale Tonverhalten des Telefons für ausgewählte Schweregrade umgehen. Die Unterstützung unterscheidet sich je nach Betriebssystem und App-Version.",
      "securityIntro": "Benachrichtigungen können den Zustand des Haushalts offenlegen und eine Fernsteuerung ermöglichen. Wende bei Empfängern, Aktionen, Vorschauen und dringenden Überschreibungen das Prinzip der geringsten Rechte an.",
      "historyPrivacyBody": "Die Speicherung der Vorschau ist standardmäßig aus. PINs, Aktions-Token, Zugangsdaten, Tag-IDs, Koordinaten, Dienstgeheimnisse und Rohdaten dürfen niemals gespeichert werden.",
      "deliveryOrderBody": "RUBISE löst zuerst eine ausdrückliche Überschreibung im Nachrichten-Editor auf, dann die Richtlinie für Ereignis und Alarmstrom, dann das Verhalten je Schweregrad und zuletzt den Standard des Geräts.",
      "remindersIntro": "Erinnerungen bei weiterhin ausgelöstem Alarm melden, dass ein Alarm noch ausgelöst ist. Sie sind getrennt von der ursprünglichen Benachrichtigung „Alarm ausgelöst“ und von reinen Sensor-Meldungen.",
      "ruleTargetsBody": "Wähle nur Empfänger, die das Ereignis brauchen. Direkte Geräte und Gruppen können denselben Endpunkt ergeben; das Routing wendet je Ereignis und Ziel einen Schutz vor Duplikaten an.",
      "groupResolutionBody": "Beim Senden wird eine Gruppe in die aktivierten Geräte aufgelöst. Jedes Ziel erhält eigene Sprache, eigenes Verhalten, einen eigenen Dienstaufruf und einen eigenen Verlaufseintrag, wobei der Weg der Gruppe erhalten bleibt.",
      "defaultModeBody": "Alarmauslösungen und Ereignisse ohne spezifischeres Verhalten verwenden den Standard des Geräts. Schweregrade ordnen andere Ereignisse ein und ersetzen nicht den Standard des Alarmstroms.",
      "currentRegistryBody": "Das laufende System meldet {{count}} registrierte Definitionen von Benachrichtigungsereignissen. Technische IDs werden für Automatisierung und Fehlerbehebung angezeigt; normale Nachrichten verwenden übersetzte Beschriftungen.",
      "currentRegistryBody_one": "Das laufende System meldet {{count}} registrierte Definition eines Benachrichtigungsereignisses. Technische IDs werden für Automatisierung und Fehlerbehebung angezeigt; normale Nachrichten verwenden übersetzte Beschriftungen.",
      "receiptBody": "Die Annahme durch Home Assistant beweist nur, dass der Notify-Aufruf abgeschlossen wurde. Unterstützte Companion-Apps können später Ereignisse „empfangen“ oder „gelöscht“ senden. Das sind App-Signale, kein Beweis, dass eine Person die Nachricht gelesen hat.",
      "devicesIntro": "Ein Benachrichtigungsgerät ist ein RUBISE-Ziel, das auf einem typisierten Transport von Home Assistant beruht. Es speichert Sprache, Standardverhalten, Verhalten je Schweregrad, Empfangsrichtlinie, Plattformmetadaten und Fähigkeiten unabhängig von seiner Anzeigebezeichnung.",
      "entryTriggeredBoundary": "Die Eingangsverzögerung ist nur eine Vorwarnung vor der Auslösung. Wechselt der Alarm zu „Ausgelöst“, erzeugt und leitet RUBISE „Alarm ausgelöst“ eigenständig weiter. Die Eingangsverzögerung darf diese Benachrichtigung niemals unterdrücken oder ersetzen.",
      "generalEnableBody": "Der globale Schalter steuert den Versand von RUBISE-Benachrichtigungen. Wenn du ihn ausschaltest, pausiert der normale Versand, aber Alarmzustand, Vorfälle, Regeln, Geräteeinträge und anderswo erzeugte Benachrichtigungen von Home Assistant ändern sich nicht.",
      "overviewIntro": "RUBISE erzeugt ein strukturiertes Ereignis, ermittelt Regeln und Ziele, rendert die richtige Sprache und Vorlage, wendet das Zustellverhalten an, bittet Home Assistant, jeden Notify-Dienst aufzurufen, und zeichnet pro ermitteltem Gerät ein Zustellergebnis auf.",
      "pipelineDiagram": "RUBISE-Ereignis\n  -> Ereigniskonfiguration und Routing-Regeln\n  -> Auflösung von Gruppen und Geräten\n  -> Sprache und Nachrichtenvorlage\n  -> Schweregrad und Zustellverhalten\n  -> Notify-Dienst von Home Assistant\n  -> optionale Companion-Empfangsbestätigung\n  -> Benachrichtigungsverlauf",
      "sharedEngineBody": "Alarmablauf, SOS, Sensor-Meldungen, Erinnerungen, Eskalation, temporärer Zugang, Abgang des Telefons, Systemnachrichten und Testsendungen verwenden dasselbe Modell aus Geräten, Gruppen, Verhalten, Sprache und Verlauf. Ein Fehler beim Schreiben des Verlaufs darf nie eine Alarm- oder SOS-Benachrichtigung blockieren.",
      "actionableOptionalTitle": "Bewusst optional",
      "openRubiseTitle": "RUBISE öffnen",
      "clearReplaceTitle": "Löschen, dann ersetzen",
      "placeholderTitle": "Platzhalter",
      "mobileAppTransportTitle": "Mobile App",
      "html5TransportTitle": "Browser-Push (HTML5)",
      "notifyEntityTransportTitle": "Notify-Entität",
      "legacyTransportTitle": "Älterer Notify-Dienst",
      "eventOutputTransportTitle": "Ereignisausgabe",
      "transportDiscoveryTitle": "Erkennung und Zuständigkeit",
      "capabilityNegotiationTitle": "Zustellung nach Fähigkeiten",
      "transportReceiptTitle": "Grenzen von Annahme und Empfangsbestätigung",
      "legacyTransportBody": "Ruft einen ausdrücklich konfigurierten Notify-Dienst für Integrationen auf, die keine Notify-Entität bereitstellen. Das erhält die Kompatibilität, aber dienstspezifische Optionen gelten nicht als portable Fähigkeiten.",
      "transportsIntro": "RUBISE vereinheitlicht mehrere Benachrichtigungstransporte von Home Assistant in einem Routing-Modell. Der Zieltyp bestimmt, welche Zustellfunktionen verfügbar sind; nicht unterstützte Funktionen werden weggelassen statt erraten.",
      "mobileAppTransportBody": "Ruft einen Dienst notify.mobile_app_* auf, der zur Registrierung einer Companion-App gehört. Das ist der leistungsfähigste Zieltyp und kann Aktionstasten, Zustelloptionen für Android oder iOS, Ersetzungsverhalten und Empfangsereignisse der Companion-App unterstützen.",
      "transportDiscoveryBody": "Die Erkennung nutzt, soweit vorhanden, das Register und die Dienstmetadaten von Home Assistant. Prüfe mehrdeutige Kandidaten manuell; RUBISE darf Zuständigkeit nicht per unscharfem Namensabgleich zuweisen oder ein Ziel stillschweigend auf ein anderes Gerät des Haushalts umleiten.",
      "notifyEntityTransportBody": "Ruft über die unterstützte Notify-Aktion von Home Assistant eine erkannte Entität notify.* auf. Die Fähigkeiten hängen von der Integration ab, der die Entität gehört; RUBISE sendet daher den portablen Umschlag aus Titel und Nachricht, solange keine umfangreichere Unterstützung deklariert ist.",
      "html5TransportBody": "Nutzt HTML5-Push von Home Assistant für registrierte Browser. Browserberechtigungen, Einschränkungen im Hintergrund und der Zustand des Abonnements beeinflussen die Zustellung. Wenn eine Registrierung abläuft, registriere diesen Browser erneut, lade HTML5 Push Notifications neu, prüfe erneut und ersetze den gespeicherten Endpunkt, sobald ein neuer erscheint. RUBISE behält das stabile Ziel und seine Wege bei. Aktionen nur für Mobilgeräte, Plattformkanäle und eine Empfangsbestätigung der Companion-App werden nicht vorausgesetzt.",
      "capabilityNegotiationBody": "Aktionen, Empfangsanfragen, Ton-Überschreibungen, Plattform-Payloads und Ersetzungsmetadaten werden nur angewendet, wenn das Ziel Unterstützung deklariert. Sprache, Vorlagen, Gruppen, Regeln und Verlauf bleiben für jeden Zieltyp gleich.",
      "eventOutputTransportBody": "Löst ein Ereignis in Home Assistant mit einem begrenzten, versionierten Benachrichtigungsumschlag aus. Gedacht für Automatisierungen und Kompatibilitätsbrücken, nicht als Nachweis der Zustellung an ein Gerät. Direkte und gemeinsame Ereignismodi sowie Standard- oder Minimal-Voreinstellungen steuern Routing und Detailgrad.",
      "eventOutputPrivacyHelp": "Ereignisausgaben können gerenderten Benachrichtigungs- und Alarmkontext für Automatisierungen offenlegen. Verwende möglichst die minimale Ausgabe, prüfe die Schemaversion und leite nur erforderliche Felder weiter. RUBISE nimmt nie PINs, Aktions-Token, geheime Zugangsdaten oder rohe Standortkoordinaten in den kanonischen Umschlag auf.",
      "transportReceiptBody": "Akzeptiert bedeutet, dass Home Assistant den Dienst- oder Aktionsaufruf abgeschlossen hat. Unterstützte Companion-Ziele können später einen App-Empfang bestätigen, und unterstützte HTML5-Browser können Rückrufe für empfangen, angeklickt oder geschlossen senden. Andere Notify-Entitäten, ältere Dienste und Ereignisausgaben haben möglicherweise keine vergleichbare Empfangsbestätigung auf dem Gerät, daher darf der Verlauf sie nicht als zugestellt oder gelesen bezeichnen."
    },
    "context": {
      "open": "Hilfe zu {{section}} öffnen",
      "description": "Brauchst du Hilfe zu diesem Abschnitt? Öffne das passende Thema, ohne Benachrichtigungen zu verlassen."
    },
    "tests": {
      "group": {
        "title": "Gruppenauflösung",
        "description": "Prüfe, dass es für jedes aufgelöste Gerät ein Ergebnis im Verlauf gibt."
      },
      "severity": {
        "title": "Verhalten je Schweregrad",
        "description": "Teste die Zuordnungen für Info, Warnung, Kritisch und Notfall."
      },
      "editor": {
        "title": "Rückfall der Vorlage",
        "description": "Teste Sprachen, lange Beschriftungen, fehlenden Kontext und Verhaltensüberschreibungen."
      },
      "actionable": {
        "title": "Autorisierung von Aktionen",
        "description": "Teste gültige und ungültige PINs, Ablehnung wegen des Zustands, dauerhafte ältere Aktionen und Vorfallkontrolle."
      },
      "basic": {
        "title": "Einfache Gerätezustellung",
        "description": "Sende einen normalen Test an jedes konfigurierte Gerät."
      },
      "reminder": {
        "title": "Erinnerung bei weiterhin ausgelöstem Alarm",
        "description": "Prüfe Zeitpunkt, Aktivitätsabhängigkeit, auf den Alarm bezogene Formulierung und das Ende der Erinnerungen."
      },
      "override": {
        "title": "Überschreibung von Ton und Lautstärke",
        "description": "Prüfe dringende Ereignisse auf dem echten Telefon mit dessen Fokus- und Lautstärkeeinstellungen."
      },
      "escalation": {
        "title": "Eskalationsverzögerung und Wiederholungen",
        "description": "Prüfe zusätzliche Ziele, Ereignisauslösung, Intervall und Höchstanzahl."
      },
      "lifecycle": {
        "title": "Eingangsverzögerung bis Alarm ausgelöst",
        "description": "Lass die Eingangsverzögerung ablaufen und prüfe, dass eine eigene Benachrichtigung „Alarm ausgelöst“ und ein eigener Verlaufseintrag entstehen."
      },
      "receipt": {
        "title": "Zuordnung der Empfangsbestätigung",
        "description": "Prüfe, dass unterstützte Ereignisse „empfangen“ oder „gelöscht“ zur richtigen Zeile passen; fehlende Bestätigungen bleiben unbekannt."
      }
    },
    "troubleshooting": {
      "nothingSent": {
        "title": "Es wurde nichts gesendet",
        "description": "Prüfe den globalen Schalter, die Ereignisregel, das Gerät, den Notify-Dienst, die Gruppenmitgliedschaft und die übersprungenen Einträge im Verlauf."
      },
      "actionRejected": {
        "title": "Eine Aktion wurde abgelehnt",
        "description": "Prüfe PIN-Autorisierung, Sperre, aktuellen Zustand, Berechtigungen und den Umfang der Aktionen ohne PIN."
      },
      "noSound": {
        "title": "Das Telefon blieb stumm",
        "description": "Prüfe das aufgelöste Verhalten, die Zuordnung des Schweregrads, den Kanal, den Fokusmodus, die Lautstärke und Einschränkungen der Plattform."
      },
      "olderAction": {
        "title": "Eine ältere Aktion funktioniert noch",
        "description": "Das ist bei dauerhaften PIN-geschützten Aktionen zu erwarten; eine gültige PIN und der aktuelle Zustand entscheiden über das Ergebnis."
      },
      "overrideMissing": {
        "title": "Lautstärke-Überschreibung wurde nicht angewendet",
        "description": "Prüfe den gewählten Schweregrad, das wirksame Verhalten „Ton“, die Unterstützung der Plattform und die Details im Verlauf."
      },
      "editorOverride": {
        "title": "Das Verhalten im Nachrichten-Editor weicht ab",
        "description": "Eine ausdrückliche Ereignis-Überschreibung hat Vorrang vor den Gerätestandards. Wähle „Erben“, um die normale Auflösung wiederherzustellen."
      },
      "partialGroup": {
        "title": "Nur ein Teil einer Gruppe hat sie erhalten",
        "description": "Filtere nach der Gruppe und vergleiche jedes Gerät auf deaktivierte, übersprungene, fehlgeschlagene oder nicht unterstützte Ergebnisse."
      },
      "actionsMissing": {
        "title": "Benachrichtigungsaktionen fehlen",
        "description": "Prüfe, ob Ereignis und Gerät Aktionen unterstützen und die Sendung einen interaktiven Weg genutzt hat."
      },
      "receiptMissing": {
        "title": "Keine Companion-Empfangsbestätigung erschienen",
        "description": "Die Unterstützung variiert. Prüfe, ob eine Empfangsbestätigung angefordert wurde, und sieh dir die nicht zugeordneten Diagnosen an. Fehlen ist unbekannt, kein Beweis für einen Fehler."
      },
      "triggerMissing": {
        "title": "Eingangsverzögerung kam an, „Alarm ausgelöst“ aber nicht",
        "description": "Prüfe, ob der Alarm den Zustand „Ausgelöst“ erreicht hat und „Alarm ausgelöst“ aktiviert und weitergeleitet wird. Die Eingangsverzögerung ist niemals ein Ersatz."
      },
      "acceptedNotReceived": {
        "title": "Der Verlauf zeigt „Angenommen“, das Telefon hat sie aber nicht angezeigt",
        "description": "„Angenommen“ bedeutet nur, dass Home Assistant den Aufruf angenommen hat. Prüfe Netzwerk, App-Registrierung, Einschränkungen des Betriebssystems, Kanäle und Berechtigungen."
      }
    },
    "quickSetup": {
      "basicTest": {
        "title": "Einfachen Test senden",
        "description": "Prüfe, ob Home Assistant den Dienstaufruf annimmt und der vorgesehene Endpunkt die Nachricht erhält."
      },
      "rules": {
        "title": "Ereignisregeln zuweisen",
        "description": "Wähle Empfänger und Schweregrad für die registrierten Ereignisse."
      },
      "editor": {
        "title": "Nachrichten anpassen",
        "description": "Zeige Übersetzungen, Platzhalter, Verhalten, Empfangsrichtlinie und Aktionen in der Vorschau an."
      },
      "reminders": {
        "title": "Erinnerungen konfigurieren",
        "description": "Wähle nur Zeitsteuerung oder Aktivitätsabhängigkeit, Wiederholungszeit und Grenzen."
      },
      "configureDevice": {
        "title": "Jedes Gerät konfigurieren",
        "description": "Lege Sprache, Standardmodus, Verhalten je Schweregrad, Empfangsrichtlinie und nötige Plattform-Überschreibungen fest."
      },
      "groups": {
        "title": "Empfängergruppen erstellen",
        "description": "Erstelle wiederverwendbare Gruppen und prüfe, ob jedes Mitglied aktiviert ist."
      },
      "discover": {
        "title": "Geräte erkennen oder hinzufügen",
        "description": "Registriere jeden vorgesehenen Notify-Dienst und gib ihm einen eindeutigen Namen."
      },
      "actionable": {
        "title": "Benötigte Aktionen aktivieren",
        "description": "Bevorzuge PIN-geschützte Aktionen und teste sowohl die Ablehnung als auch den Erfolg."
      },
      "escalation": {
        "title": "Eskalation sorgfältig hinzufügen",
        "description": "Wähle verzögerte zusätzliche Ziele, optionale Ereignisse und begrenzte Wiederholungen."
      },
      "history": {
        "title": "Benachrichtigungsverlauf prüfen",
        "description": "Prüfe Versuche je Gerät, Routen, Annahme, Empfangsbestätigungen, Fehler und übersprungene Einträge."
      },
      "enable": {
        "title": "Benachrichtigungszustellung aktivieren",
        "description": "Schalte Benachrichtigungen ein und prüfe, ob die Notify-Dienste von Home Assistant verfügbar sind."
      }
    },
    "title": "Hilfe zu Benachrichtigungen",
    "tableOfContents": "Hilfethemen zu Benachrichtigungen",
    "copyAria": "Beispiel in die Zwischenablage kopieren",
    "unavailable": "Die Benachrichtigungshilfe ist vorübergehend nicht verfügbar.",
    "deliveryUnaffected": "Konfiguration und Zustellung von Benachrichtigungen bleiben verfügbar.",
    "security": {
      "coordinates": "Benachrichtigungen und ihr Verlauf dürfen keine GPS-Koordinaten oder Tracker-Nutzdaten speichern.",
      "receipts": "Companion-Empfangsbestätigungen belegen ein zugeordnetes App-Ereignis, nicht dass eine Person eine Nachricht gelesen oder verstanden hat.",
      "tokens": "Aktionssignaturen, Webhook-URLs, Dienstzugangsdaten und Rohdaten sind vom für Benutzer sichtbaren Verlauf und von den Hilfe-Metadaten ausgeschlossen.",
      "sharedDevices": "Prüfe gemeinsam genutzte Tablets, Gruppen, Eskalationsziele und Vorschauen, denn Nachrichten können Informationen über Haushalt und Sicherheit verraten.",
      "pin": "PINs werden nur über sichere Alarm- oder Vorfallabläufe geprüft und gehören niemals in Vorlagen, Vorschauen, den Verlauf oder Diagnosen."
    },
    "readOnly": "Diese Anleitung ist schreibgeschützt. Sie zu öffnen speichert keine Einstellungen, verwirft keine Entwürfe und sendet keine Benachrichtigungen.",
    "metadataUnavailable": "Das Live-Register der Benachrichtigungen konnte nicht geladen werden. Die Einrichtungsanleitung bleibt verfügbar, technische Listen können aber unvollständig sein.",
    "introduction": "Richte RUBISE-Benachrichtigungen ein, teste sie und behebe Probleme, vom Routing bis zum Empfang auf dem Gerät. Diese Anleitung folgt der aktuellen Benachrichtigungs-Engine.",
    "copied": "Kopiert"
  },
  "credentialManager": {
    "title": "Zugangsdaten-Manager",
    "tabs": {
      "credentials": "Zugangsdaten",
      "help": "Hilfe",
      "readers": "Leser"
    },
    "actions": {
      "activity": "Aktivität",
      "test": "Test",
      "add": "Zugangsdaten hinzufügen",
      "close": "Schließen",
      "next": "Weiter",
      "previous": "Zurück",
      "addOverride": "Überschreibung hinzufügen",
      "removeSource": "Quelle entfernen",
      "applyFilters": "Filter anwenden",
      "runSafeTest": "Sicheren Test ausführen",
      "removeOverride": "Überschreibung entfernen",
      "enroll": "Zugangsdaten erfassen",
      "forgetReader": "Veralteten Leser vergessen",
      "configureBehavior": "Leserverhalten konfigurieren",
      "configureSource": "Quelle konfigurieren oder entfernen",
      "cleanupNow": "Jetzt bereinigen",
      "deleteFiltered": "Gefilterte löschen",
      "clearAll": "Alle leeren",
      "enableReader": "Leser aktivieren",
      "disableReader": "Leser deaktivieren",
      "restoreReader": "Leser wiederherstellen",
      "configureDefault": "Standard konfigurieren"
    },
    "labels": {
      "active": "Aktiv",
      "signed_out": "Abgemeldet",
      "disabled": "Deaktiviert",
      "removed": "Entfernt",
      "unavailable": "Nicht verfügbar",
      "event": "Ereignis",
      "result": "Ergebnis",
      "allUsers": "Alle Benutzer",
      "allCredentials": "Alle Zugangsdaten",
      "allReaders": "Alle Leser",
      "chooseCredential": "Zugangsdaten wählen",
      "chooseReader": "Leser wählen",
      "unknownReader": "Unbekannter Leser",
      "reader": "Leser",
      "replaced": "Ersetzt",
      "credential": "Zugangsdaten",
      "unknownUser": "Unbekannter Benutzer",
      "securityCapability": "Sicherheitsfähigkeit",
      "additionalVerification": "Zusätzliche Verifizierung",
      "orphaned": "Verwaist",
      "review": "Prüfen",
      "user": "Benutzer",
      "label": "Bezeichnung"
    },
    "behavior": {
      "identifyOnly": "Nur identifizieren",
      "directAction": "Direkte Aktion",
      "singleAction": "Einzelne Aktion",
      "inheritReader": "Vom Leser erben",
      "credentialOnly": "Nur Zugangsdaten",
      "credentialThenPin": "Zugangsdaten, dann PIN",
      "stateAware": "Zustandsabhängig scharf / unscharf",
      "authorizeNextAction": "Nächste Aktion autorisieren"
    },
    "readers": {
      "overrides": "Überschreibungen für Zugangsdaten und Leser",
      "sources": {
        "homeAssistant": "Tags von Home Assistant",
        "esphome": "ESPHome-Leser",
        "mqtt": "MQTT-Leser",
        "rfBridge": "Leser der RF Bridge",
        "external": "Externe Leser",
        "companion": "Leser von Home Assistant / Companion"
      },
      "safeFallback": "Sicherer System-Rückfall",
      "safeFallbackHelp": "Wird nur verwendet, wenn weder eine Überschreibung für Zugangsdaten und Leser noch der Standard des Lesers ein Verhalten festlegt.",
      "overridesHelp": "Nutze diese nur, wenn sich eine Zugangsdaten-Art an einem Leser anders verhalten soll. Paar-Überschreibungen haben Vorrang vor dem Standard der Zugangsdaten; verwaiste Überschreibungen bleiben sichtbar, können aber keine Befugnis erteilen.",
      "retiredHelp": "Dieser Leser wird für die Prüfung und die Sichtbarkeit verwaister Richtlinien behalten. Er kann nicht identifizieren, autorisieren, erfassen oder Aktionen ausführen.",
      "inactiveGroup": "Nicht verfügbar, entfernt und verwaist",
      "pairHelp": "Diese Ausnahme gilt nur für die oben genannten Zugangsdaten und den genannten Leser. Entferne sie, um zum Standard der Zugangsdaten zurückzukehren.",
      "openEsphomeManager": "ESPHome-Manager öffnen",
      "labels": {
        "growStatus": "Grow-Modul",
        "desiredMethod": "Gewünschte Methode",
        "expectedFirmware": "Erwartete Firmware",
        "observedFirmware": "Beobachtete Firmware"
      },
      "readiness": {
        "ready": "Bereit für die Erfassung",
        "notReady": "Nicht bereit für die Erfassung"
      },
      "chooseExactBinding": "Eine genaue Leserzuordnung wählen",
      "availableUnlinked": "Verfügbare / nicht verknüpfte ESPHome-Leser",
      "physicalManagedByEsphome": "Physischer Leser, verwaltet vom ESPHome-Manager",
      "exactBindingRequired": "Wähle eine aktuelle Leserzuordnung mit verifizierter Leseridentität, bevor du die Fingerabdruck-Erfassung startest.",
      "availableUnlinkedHelp": "Prüfe verwaltete ESPHome-Leser, die nicht mit einer aktuellen Leserzuordnung verknüpft sind, eine Reparatur des Lebenszyklus brauchen oder offline sind.",
      "physicalManagedByEsphomeHelp": "Firmware, Modulsicherheit, Wiederherstellung, Austausch und Hardware-Diagnose werden im ESPHome-Manager gesteuert. Der Zugangsdaten-Manager verwaltet nur logische Zuordnungen und die Erfassung.",
      "templatePolicy": "Vorhandene Templates",
      "chooseAdoptUser": "Wähle den Benutzer, dem dieser Fingerabdruck gehört",
      "templatePolicyAdoptConfirm": "Übereinstimmendes Template übernehmen",
      "templatePolicyFresh": "Im nächsten freien Slot erfassen",
      "templatePolicyErase": "Templates löschen und neu erfassen",
      "templatePolicyAdopt": "Vorhandene Templates behalten und übernehmen (Live-Abgleich)",
      "templatePolicyAdoptMatched": "Übereinstimmender Slot {{slot}}. Wähle den Benutzer und die Bezeichnung. Die Slot-Nummer allein weist kein Eigentum zu.",
      "templatePolicyHelp": "Übernimm einen Live-Abgleich erst, nachdem der übereinstimmende Slot angezeigt wurde; Slot-Nummern weisen nie Eigentum zu. Das Löschen entfernt jedes Template im Modul, auch bereits Benutzern zugewiesene Fingerabdrücke.",
      "templateInventory": "Inventar des physischen Moduls: {{occupied}} von {{capacity}} Slots belegt.",
      "policySummary": "Verhalten: {{behavior}} · Verifizierung: {{verification}} · Höchste Befugnis: {{capability}}"
    },
    "test": {
      "ready": "Bereit",
      "needsAttention": "Braucht Aufmerksamkeit",
      "testing": "Wird getestet …",
      "title": "Tags und Fingerabdrücke testen",
      "help": "Dieser Test ermittelt die Erkennungsbereitschaft und die wirksame Richtlinie. Er erfasst nie Zugangsdaten und bedient nie den Alarm.",
      "scanHelp": "Halte einen Tag oder Finger an den Leser, um zu sehen, ob er erkannt wird. Während des Tests zeigen Scans an diesem Leser hier nur ein Ergebnis. Sie steuern den Alarm nicht. Andere Leser funktionieren wie gewohnt.",
      "start": "Test starten",
      "stop": "Test beenden",
      "waiting": "Warten auf einen Scan. Restzeit: {{time}}",
      "ended": "Der Test ist beendet.",
      "endedArmed": "Der Test wurde beendet, weil der Alarm nicht mehr unscharf ist. Scans funktionieren wieder normal.",
      "withoutScan": "Ohne Scan prüfen",
      "recognized": "Erkannt",
      "notRecognized": "Nicht erkannt",
      "refused": "Erkannt, aber abgelehnt",
      "outcome": "Im normalen Betrieb: {{result}}",
      "failed": "Der Scan-Test konnte nicht gestartet oder aktualisiert werden.",
      "reasons": {
        "credentialDisabled": "Diese Zugangsdaten sind deaktiviert.",
        "userDisabled": "Das Konto dieser Person ist deaktiviert.",
        "access": "Der Zugang dieser Person ist im Moment nicht gültig.",
        "credentialKind": "Dieser Leser akzeptiert diese Art von Zugangsdaten nicht.",
        "role": "Die Rolle dieser Person ist an diesem Leser nicht zugelassen.",
        "credentialReader": "Diese Zugangsdaten sind an diesem Leser nicht zugelassen.",
        "reader": "Dieser Leser ist deaktiviert oder nicht vertrauenswürdig genug.",
        "action": "Diese Aktion ist nicht erlaubt oder nicht eingerichtet.",
        "tagContent": "Der Inhalt des Tags hat sich geändert oder kann nicht geprüft werden.",
        "fingerprintModule": "Das Fingerabdruckmodul konnte diesen Scan nicht verifizieren."
      }
    },
    "help": {
      "policy": "Richtlinie",
      "troubleshooting": "Fehlerbehebung",
      "verify": "Verifizieren",
      "present": "Vorlegen",
      "security": "Sicherheit",
      "ownership": "Zuständigkeit",
      "flow": "So funktioniert es",
      "applyPolicy": "Richtlinie anwenden",
      "flowTitle": "Ablauf der Zugangsdaten",
      "topics": "Hilfethemen des Zugangsdaten-Managers",
      "presentHelp": "Ein Leser meldet einen Alias der Zugangsdaten.",
      "verifyHelp": "RUBISE ordnet den Benutzer zu und prüft den Zugang.",
      "applyPolicyHelp": "Überschreibung, Leserstandard, dann sicherer Rückfall.",
      "troubleshootingHelp": "Nutze „Test“, um Erkennung und wirksame Richtlinie ohne Scharf- oder Unscharfschalten zu bestätigen. Konfiguriere den ESPHome- und MQTT-Transport in den zuständigen Bereichen. Entfernte Leser bleiben für die Prüfung sichtbar, bis sie ausdrücklich vergessen werden."
    },
    "activity": {
      "loading": "Wird geladen …",
      "title": "Aktivität der Zugangsdaten",
      "records": "{{count}} Einträge · Seite {{page}} von {{pages}}",
      "records_one": "{{count}} Eintrag · Seite {{page}} von {{pages}}",
      "cleanupHelp": "Bereinigungsaktionen erfordern eine Admin-PIN und die Autorisierung durch die Konfigurationssperre. „Gefilterte löschen“ erfordert mindestens einen aktiven Filter.",
      "entry": "Aktivität der Zugangsdaten",
      "actions": {
        "credential_authenticated": "Zugangsdaten akzeptiert",
        "credential_denied": "Zugangsdaten abgelehnt",
        "credential_identity_denied": "Zugangsdaten abgelehnt",
        "credential_identity_seen": "Zugangsdaten erkannt",
        "credential_identity_missing": "Unbekannte Zugangsdaten",
        "credential_identity_unknown_reader": "Scan an einem unbekannten Leser",
        "credential_identity_created": "Zugangsdaten angelegt",
        "credential_identity_deleted": "Zugangsdaten gelöscht",
        "credential_alias_added": "Alias hinzugefügt",
        "credential_alias_deleted": "Alias gelöscht",
        "credential_alias_revoked": "Alias widerrufen",
        "credential_removed": "Zugangsdaten entfernt",
        "credential_authorization_defaults_changed": "Autorisierungs-Standards geändert",
        "credential_enrollment_started": "Erfassung gestartet",
        "credential_enrollment_scan_captured": "Scan der Erfassung aufgenommen",
        "credential_enrollment_verified": "Erfassung verifiziert",
        "credential_enrollment_completed": "Erfassung abgeschlossen",
        "credential_enrollment_cancelled": "Erfassung abgebrochen",
        "credential_enrollment_failed": "Erfassung fehlgeschlagen",
        "credential_enrollment_confirmation_failed": "Bestätigung der Erfassung fehlgeschlagen",
        "credential_enrollment_duplicate": "Zugangsdaten bereits erfasst",
        "credential_enrollment_mismatch": "Scans der Erfassung stimmten nicht überein",
        "credential_enrollment_wrong_device": "Scan am falschen Leser",
        "credential_enrollment_inventory_rejected": "Leser-Inventar abgelehnt",
        "credential_enrollment_event_ignored": "Erfassungsereignis ignoriert",
        "credential_enrollment_changed": "Erfassung geändert",
        "credential_enrollment_update": "Erfassung aktualisiert",
        "credential_session_started": "Autorisierung gestartet",
        "credential_session_consumed": "Autorisierung verwendet",
        "credential_session_denied": "Autorisierung abgelehnt",
        "credential_session_expired": "Autorisierung abgelaufen",
        "credential_session_invalidated": "Autorisierung abgebrochen",
        "credential_session_absent": "Keine aktive Autorisierung",
        "credential_issuance_prepared": "Ausgabe der Zugangsdaten vorbereitet",
        "credential_issuance_cancelled": "Ausgabe der Zugangsdaten abgebrochen",
        "credential_issued": "Zugangsdaten ausgegeben",
        "fingerprint_backend_mapping_removed": "Fingerabdruck-Zuordnung entfernt",
        "fingerprint_delete_requested": "Löschen des Fingerabdrucks angefordert",
        "credential_scan_test_started": "Scan-Test gestartet",
        "credential_scan_test_ended": "Scan-Test beendet"
      },
      "results": {
        "success": "Erfolgreich",
        "failure": "Fehlgeschlagen",
        "denied": "Abgelehnt",
        "accepted": "Akzeptiert",
        "failed": "Fehlgeschlagen",
        "info": "Info",
        "pending": "Ausstehend",
        "cancelled": "Abgebrochen"
      }
    },
    "add": {
      "failed": "Die Zugangsdaten konnten nicht angelegt werden.",
      "help": "Lege zuerst die logischen Zugangsdaten an. Sie bleiben inaktiv, bis du einen Leser-Alias erfasst oder verknüpfst."
    },
    "discovery": {
      "notAdded": "Nicht hinzugefügt",
      "added": "Hinzugefügt",
      "add": "Deaktiviert hinzufügen",
      "deviceId": "Geräte-ID von Home Assistant",
      "title": "Leser suchen",
      "scanning": "Leser werden gesucht …",
      "scan": "Wahrscheinliche Leser suchen",
      "showAll": "Alle HA-Geräte anzeigen",
      "unknownIntegration": "Unbekannte Integration",
      "manual": "Erweitert: per Geräte-ID von Home Assistant hinzufügen",
      "help": "Suche Geräte in Home Assistant, die tag_scanned-Ereignisse senden, und verwaltete ESPHome-Leser. Neue Leser starten deaktiviert und mit „Nur identifizieren“. Ein Leser von Home Assistant kann auch sicher gelernt werden, sobald sein erster Scan eintrifft.",
      "working": "Wird bearbeitet …",
      "actions": {
        "enable": "Leser aktivieren",
        "restore": "Leser wiederherstellen",
        "open": "Leser öffnen",
        "diagnose": "Leser diagnostizieren",
        "add_to_reader_bindings": "Zu den Leserzuordnungen hinzufügen",
        "forget_and_add": "Unterdrückung aufheben und hinzufügen",
        "retire_and_add": "Veraltete Zuordnung ausmustern und hinzufügen"
      },
      "states": {
        "not_registered": "Nicht registriert",
        "active_current": "Aktuelle Zuordnung",
        "offline": "Leser ist offline",
        "stale_incarnation": "Veraltete Leser-Inkarnation",
        "suppressed": "Die erneute Erkennung ist unterdrückt",
        "disabled_current": "Die aktuelle Zuordnung ist deaktiviert",
        "excluded_current": "Die aktuelle Zuordnung ist ausgeschlossen"
      },
      "actionFailed": "Die Aktion zum Lebenszyklus des Lesers konnte nicht abgeschlossen werden.",
      "noEsphomeReaders": "Es wurden keine verfügbaren oder nicht verknüpften ESPHome-Leser für Zugangsdaten gefunden."
    },
    "defaults": {
      "title": "Standards für Zugangsdaten",
      "help": "Lege fest, was jede Zugangsdaten-Art normalerweise an jedem kompatiblen Leser tut. Eine spezifische Überschreibung für Zugangsdaten und Leser gilt weiterhin vorrangig."
    },
    "scope": {
      "manualCompatibility": "Erweitert: ältere oder externe Steuerungs-IDs",
      "selectedHelp": "Nur die angekreuzten Bedienelemente von RUBISE oder Home Assistant dürfen die Autorisierung verbrauchen.",
      "anyHelp": "Jedes unterstützte interaktive Alarm-Bedienelement von RUBISE oder Home Assistant darf sie verbrauchen. Hintergrund-Automatisierungen und administrative Vorgänge bleiben ausgeschlossen.",
      "linkedHelp": "Nur Bedienelemente, die physisch oder logisch mit diesem Leser verknüpft sind, dürfen die Autorisierung verbrauchen. Ein dedizierter verwalteter Leser ist mit den integrierten interaktiven Alarmsteuerungen von RUBISE verknüpft; eine verwaltete Alarmzentrale mit sich selbst. Verwende für andere, nicht verknüpfte Leser „Ausgewählte Bedienelemente“."
    },
    "policy": {
      "inheritHelp": "Die nächste konfigurierte Richtlinie in der Rangfolge verwenden.",
      "identifyHelp": "Aufzeichnen, wer die Zugangsdaten vorgelegt hat, aber den Alarm weder autorisieren noch bedienen.",
      "authenticateHelp": "Eine kurze, einmalige Autorisierung für die nächste zulässige interaktive Alarmaktion erzeugen.",
      "directHelp": "Die konfigurierte Alarmaktion sofort anfordern, nachdem alle Zugangs- und Leserprüfungen bestanden sind."
    },
    "fingerprintProtection": {
      "nativeReflashRequired": "Diese Firmware verwendet einen geschützten Reflash-Ablauf. Öffne die verknüpfte Definition im ESPHome-Builder, schließe die angegebene Flash-Stufe ab und kehre hierher zurück, sobald der Leser wieder verbunden ist.",
      "shortStates": {
        "offline": "Offline",
        "action_registration_pending": "Aktionen ausstehend",
        "component_failed": "Komponente ausgefallen",
        "firmware_manifest_unavailable": "Manifest fehlt",
        "firmware_mismatch": "Firmware passt nicht",
        "native_stage2_required": "Stufe 2 erforderlich",
        "native_stage2_ready": "Nativ geschützt",
        "protected_verified": "Geschützt",
        "unprotected": "Ungeschützt",
        "provisioning_required": "Einrichtung erforderlich",
        "recovery_required": "Wiederherstellung erforderlich",
        "verification_unavailable": "Verifizierung nicht verfügbar",
        "inventory_mismatch": "Inventar weicht ab",
        "replacement_suspected": "Austausch vermutet",
        "provisioning": "Wird bereitgestellt",
        "disabling": "Wird deaktiviert",
        "revision_stale": "Wiederherstellen erneut versuchen",
        "preview_required": "Wiederherstellen erneut öffnen",
        "service_rejected": "Aktion abgelehnt"
      },
      "actions": {
        "recover": "Wiederherstellen",
        "verify": "Jetzt verifizieren",
        "replace": "Modul ersetzen",
        "disable": "Schutz deaktivieren",
        "provision": "Leser einrichten",
        "refreshStatus": "Firmware-Status aktualisieren",
        "setup_new": "Dieses Modul einrichten",
        "verifyCredentials": "Zugangsdaten verifizieren",
        "restore_credentials": "Zugangsdaten wiederherstellen",
        "enterCredentials": "Autorisierungsdaten des Moduls eingeben",
        "useFactoryProfile": "Standard-Werksprofil für Grow verwenden",
        "recoverExisting": "Vorhandenes Modul wiederherstellen",
        "reconnectExisting": "Vorhandenes Modul wieder verbinden",
        "delete_slot": "Slot löschen",
        "manageSlots": "Gespeicherte Slots verwalten",
        "reviewSlots": "Gespeicherte Fingerabdrücke prüfen",
        "setup_with_templates": "Einrichten und Templates prüfen",
        "reconnect_existing": "Registriertes Modul wieder verbinden"
      },
      "working": "Wird bearbeitet …",
      "dialogTitles": {
        "provision": "Fingerabdruckmodul sichern",
        "verify": "Fingerabdruckmodul verifizieren",
        "replace": "Fingerabdruckmodul ersetzen",
        "recover": "Fingerabdruck-Leser einrichten oder reparieren",
        "disable": "Fingerabdruck-Schutz deaktivieren",
        "setup_new": "Modul schützen und einrichten",
        "restore_credentials": "Verifizierte Zugangsdaten des Moduls wiederherstellen",
        "restore_credentials_input": "Autorisierungsdaten des Moduls eingeben",
        "slots": "Gespeicherte Fingerabdruck-Slots",
        "delete_slot": "Gespeicherten Fingerabdruck-Slot löschen",
        "setup_with_templates": "Einrichten und gespeicherte Fingerabdrücke prüfen",
        "reconnect_existing": "Registriertes Fingerabdruckmodul wieder verbinden"
      },
      "title": "Schutz des Fingerabdruckmoduls",
      "failure": "Schutzprüfung fehlgeschlagen: {{reason}}",
      "states": {
        "offline": "Der Fingerabdruck-Leser ist offline.",
        "action_registration_pending": "Der Leser ist online, aber erforderliche Aktionen von Home Assistant werden noch registriert. Warte kurz und aktualisiere dann den Firmware-Status.",
        "component_failed": "Das Fingerabdruckmodul hat nicht über UART geantwortet. Verbinde ESP32-TX mit Modul-RX und ESP32-RX mit Modul-TX, mit gemeinsamer Masse und 57.600 Baud. Die UART-Signale arbeiten mit 3,3-V-Logik, das ist aber nicht zwingend die Versorgungsspannung des Moduls: Verbinde Modul-V+ mit der laut Datenblatt erforderlichen Spannung (üblicherweise 5 V bei optischen Grow-Modulen mit 300 Slots). Verbinde nicht TX mit TX.",
        "firmware_manifest_unavailable": "Der Leser hat kein kompatibles Firmware-Manifest veröffentlicht.",
        "firmware_mismatch": "Die Live-Firmware passt nicht zur konfigurierten Fingerabdruck-Sicherheitsmethode.",
        "native_stage2_required": "Der native Schutz Stufe 1 ist installiert. Flashe Stufe 2, bevor du erfasst oder authentifizierst.",
        "native_stage2_ready": "Der native Zwei-Flash-Schutz Stufe 2 ist aktiv.",
        "protected_verified": "Dieser Leser ist an sein verifiziertes physisches Fingerabdruckmodul gebunden.",
        "provisioning": "Die Modulsicherheit wird bereitgestellt. Die Fingerabdruck-Autorisierung bleibt gesperrt.",
        "unprotected": "Die Modulzuordnung ist deaktiviert. Ein anderes Modul mit passend belegten Slots wird möglicherweise akzeptiert.",
        "replacement_suspected": "Das verbundene Modul hat die erwartete Identität nicht nachgewiesen. Die Fingerabdruck-Autorisierung ist unter Quarantäne gestellt.",
        "recovery_required": "Das lokale Schutzgeheimnis ist nicht verfügbar, oder ein unterbrochener Vorgang erfordert eine Wiederherstellung durch einen Administrator. Grow-Module lassen sich ohne gültiges aktuelles Passwort nicht per Software zurücksetzen; nutze die dokumentierte Herstellerwiederherstellung oder ersetze das Modul, wenn kein Kandidat aus dem Tresor authentifiziert.",
        "inventory_mismatch": "Das Slot-Inventar des Moduls hat sich unerwartet geändert. Prüfe das Modul, bevor du den Fingerabdruck-Zugang wiederherstellst.",
        "provisioning_required": "Der Schutz ist aktiviert, aber das physische Modul muss gesichert werden, bevor Fingerabdrücke Aktionen autorisieren können.",
        "verification_unavailable": "Die letzte Modulverifizierung konnte nicht abgeschlossen werden. Nutze „Wiederherstellen“, bevor du Fingerabdrücke verwendest.",
        "disabling": "Das Modul wird auf die Werks-Sicherheitswerte zurückgesetzt. Die Fingerabdruck-Autorisierung bleibt gesperrt, bis die Änderung dauerhaft gespeichert ist.",
        "esphome_entry_unavailable": "Der ESPHome-Integrationseintrag des Lesers ist nicht geladen. Lade ihn neu und prüfe, ob der Knoten wieder verbindet.",
        "firmware_update_required": "Die installierte Firmware kann keine Fingerabdruck-Statusanfrage auf Abruf beantworten. Flashe sie neu mit einer aktuellen RUBISE-Definition.",
        "firmware_response_timeout": "RUBISE hat ein frisches Firmware-Manifest angefordert, aber der Leser hat nicht rechtzeitig geantwortet. Prüfe die Berechtigung für HA-Aktionen, die Konnektivität und die generierte Status-Aktion.",
        "ha_actions_disabled": "Home Assistant blockiert Aktionen, die dieses ESPHome-Gerät sendet. Öffne Einstellungen > Geräte & Dienste > ESPHome, öffne die Konfiguration dieses Geräts und aktiviere „Dem Gerät erlauben, Home Assistant-Aktionen durchzuführen“.",
        "ha_actions_unknown": "RUBISE konnte die Berechtigung für Aktionen von Home Assistant für dieses ESPHome-Gerät nicht verifizieren. Prüfe, ob der ESPHome-Integrationseintrag das verwaltete Gerät weiterhin besitzt, geladen ist und Aktionen von Home Assistant erlaubt.",
        "unknown": "Die Bereitschaft des Fingerabdruck-Lesers wurde nicht bestätigt. Aktualisiere oder diagnostiziere den Leser im ESPHome-Manager.",
        "preview_required": "Diese Bestätigung ist abgelaufen oder passt nicht mehr zum Leser. Starte die Aktion erneut über die aktuelle Leserkarte.",
        "service_rejected": "Home Assistant hat die Nutzlast der Fingerabdruck-Aktion abgelehnt. Lade RUBISE neu und versuche „Wiederherstellen“ erneut. Besteht das Problem weiter, flashe die YAML des Lesers neu.",
        "revision_stale": "Die Leserkonfiguration hat sich geändert, nachdem diese Bestätigung geöffnet wurde. Prüfe den aktuellen Status und starte die Aktion erneut.",
        "verification_required": "Die Firmware ist verbunden, aber die Modul-Zugangsdaten aus dem Tresor wurden in dieser Boot-Sitzung nicht authentifiziert. Nutze „Wiederherstellen“."
      },
      "freshEnrollmentRequired": "Jeder Fingerabdruck muss auf dem Ersatzmodul neu erfasst werden. Vorhandene Slot-Nummern werden nicht vertraut.",
      "previews": {
        "replace": "RUBISE erzeugt eine neue Generation der Modulzuordnung. Alle bisherigen Fingerabdruck-Zugangsdaten werden ausgesetzt und müssen neu erfasst werden.",
        "verify": "RUBISE authentifiziert das aktuelle Modul und vergleicht seine Kapazität, Sicherheitsstufe und das vollständige Slot-Inventar mit dem geschützten Datensatz.",
        "recover": "RUBISE probiert zuerst das aktuelle Geheimnis, gespeicherte Teilstufen-Paare und nicht unter Quarantäne gestellte lokale Wiederherstellungseinträge aus unterbrochenen Vorgängen. Diese Prüfungen sind nur lesend; der NVM des Moduls wird erst nach erfolgreicher Authentifizierung geändert. Fingerabdrücke bleiben gesperrt, bis die abschließende Verifizierung erfolgreich ist.",
        "provision": "RUBISE behält die physisch vorhandenen Templates, legt ein privates Modulpasswort und eine private Moduladresse fest, verifiziert das Slot-Inventar und bindet die Zugangsdaten an dieses Modul.",
        "disable": "RUBISE authentifiziert das aktuelle Modul, setzt Passwort und Adresse auf die Werkseinstellungen zurück und erlaubt dann den älteren reinen Slot-Abgleich. Das verringert den Schutz vor Austausch.",
        "restore_credentials_input": "Gib ein bekanntes aktuelles Passwort und eine bekannte Adresse ein. RUBISE führt eine rein lesende Authentifizierung und Inventarprüfung durch, bevor etwas zum Speichern angeboten wird.",
        "setup_new": "Dieses leere Modul hat sich mit einem bekannten Werksprofil authentifiziert. Bestätige, bevor RUBISE eine neue Generation der Zuordnung erzeugt und zufällige Schutz-Zugangsdaten installiert.",
        "restore_credentials": "Das übermittelte Autorisierungs-Tupel hat sich in der aktuellen Boot-Sitzung authentifiziert. Bestätige das geschwärzte Ergebnis, bevor der verschlüsselte Tresoreintrag wiederhergestellt oder ein leeres Modul geschützt wird.",
        "delete_slot": "Prüfe dieses nicht zugeordnete physische Template, bevor du es löschst. Zugeordnete Zugangsdaten müssen im Zugangsdaten-Manager entfernt werden.",
        "slots": "RUBISE authentifiziert das geschützte Modul und liest sein vollständiges Slot-Inventar. Das Modul wird dadurch nicht verändert.",
        "setup_with_templates": "Dieses erstmals gesehene Modul hat sich mit einem bekannten Werksprofil authentifiziert und enthält gespeicherte Fingerabdrücke. RUBISE schützt es, ohne Templates zu löschen, und öffnet dann die Prüfung der gespeicherten Fingerabdrücke.",
        "reconnect_existing": "Das mit Werksdaten authentifizierte Modulinventar stimmt genau mit diesem registrierten Leser überein. RUBISE stellt das vorhandene geschützte Tupel wieder her und bewahrt Zuordnung, Generation und Zugangsdaten-Zuweisungen."
      },
      "refreshingStatus": "Firmware-Status wird aktualisiert …",
      "statusReady": "Firmware des Fingerabdruck-Lesers und Grow-Modul sind bereit für die Erfassung.",
      "credentials": {
        "address": "Aktuelle Moduladresse",
        "password": "Aktuelles Modulpasswort",
        "addressHelp": "Genau acht Hexadezimalziffern. Standard-Werksadresse: FFFFFFFF.",
        "passwordHelp": "Genau acht Hexadezimalziffern. Es wird einmal verifiziert und nie an den Browser zurückgegeben."
      },
      "appearsFactoryDefault": "Scheint im Werkszustand zu sein",
      "inventoryCount": "Anzahl verifizierter Templates: {{count}}",
      "inventoryCount_one": "Anzahl verifizierter Templates: {{count}}",
      "detection": {
        "unsupported": "Diese Firmware kann die geschützte Modul-Einrichtung nicht durchführen.",
        "factory_empty": "Scheint im Werkszustand und leer zu sein. Bereit für die geschützte Einrichtung.",
        "unreachable": "Das Modul hat die begrenzten, rein lesenden Erkennungsabfragen nicht beantwortet.",
        "known_protected": "Das vorhandene Autorisierungs-Tupel im Tresor authentifiziert dieses Modul.",
        "ambiguous": "Das Modul hat widersprüchlich geantwortet. Prüfe die Diagnose, bevor du die Sicherheit änderst.",
        "credentials_required": "Das Modul kommuniziert, aber keines der bekannten Autorisierungs-Tupel von RUBISE authentifiziert es.",
        "factory_with_templates": "Die Werks-Zugangsdaten authentifizieren, aber es sind Templates vorhanden. Die Einrichtung ist gesperrt, bis Austausch oder Übernahme geprüft wurden.",
        "known_recoverable": "Ein gespeichertes Autorisierungs-Tupel für dieselbe Modulzuordnung authentifiziert es. Die Wiederherstellung bewahrt seine Templates, Slots, Generation und Zugangsdaten-Zuordnungen."
      },
      "credentialResults": {
        "restore_known_binding": "Die Zugangsdaten passen zur vertrauenswürdigen Modulzuordnung dieses Lesers.",
        "setup_empty": "Die Zugangsdaten authentifizieren ein leeres Modul. RUBISE ersetzt sie durch neue geschützte Zugangsdaten.",
        "inventory_review_required": "Die Zugangsdaten authentifizieren, aber das Inventar kann diese Zuordnung nicht erben. Nutze Austausch oder Übernahmeprüfung."
      },
      "credentialsAcknowledgement": "Speichere diese Zugangsdaten erst, nachdem die Live-Authentifizierung und die Inventarprüfung erfolgreich waren.",
      "credentialsRestored": "Die Autorisierungsdaten des Moduls wurden verifiziert und wiederhergestellt. Aktualisiere die Bereitschaft vor der Erfassung.",
      "setupAcknowledgement": "Ich verstehe, dass das Modul an diese RUBISE-Installation gebunden bleibt, bis der Schutz online deaktiviert wird.",
      "freshEnrollmentAcknowledgement": "Ich verstehe, dass bisherige Fingerabdruck-Zuordnungen ausgesetzt werden und jeder Fingerabdruck neu erfasst werden muss.",
      "setupWarnings": "Grow-Hardware kann nicht beweisen, dass sie wirklich neu ist. RUBISE ändert das Passwort und die Adresse dieses Moduls dauerhaft, und die neuen Zugangsdaten existieren nur im verschlüsselten lokalen Tresor. Standard- oder Werkskonfigurationen können es bei aktiviertem Schutz nicht nutzen. Deaktiviere den Schutz bei online befindlichem Modul, bevor du es an einen anderen Controller umsetzt. Gehen sowohl der Tresor als auch die Zugangsdaten des Moduls verloren, kann eine Wiederherstellung durch den Hersteller oder ein Modulaustausch nötig sein. Die Einrichtung erfasst oder löscht keine Fingerabdruck-Templates.",
      "slots": {
        "delete": "Löschen",
        "slot": "Slot {{slot}}",
        "empty": "{{count}} leere Slots",
        "empty_one": "{{count}} leerer Slot",
        "identifyAssign": "Identifizieren und zuweisen",
        "bindingSummary": "{{bound}} zugeordnet · {{unbound}} nicht zugeordnet",
        "unbound": "Nicht zugeordnetes physisches Template",
        "summary": "{{occupied}} von {{capacity}} Slots belegt",
        "none": "Das Modul hat keine gespeicherten Fingerabdruck-Templates.",
        "bound": "Zugeordnet zu {{name}}. Entferne es im Zugangsdaten-Manager.",
        "deleted": "Der gespeicherte Fingerabdruck-Slot wurde gelöscht und das verifizierte Inventar aktualisiert.",
        "deleteWarning": "Das im physischen Slot {{slot}} gespeicherte Fingerabdruck-Template löschen? Das kann nicht rückgängig gemacht werden."
      },
      "uiStates": {
        "ready": "Bereit",
        "checking": "Modul wird geprüft",
        "reviewTemplates": "Gespeicherte Fingerabdrücke prüfen",
        "reconnecting": "Automatische Wiederverbindung",
        "replacementRequired": "Prüfung des Austauschs erforderlich",
        "reconnectRequired": "Bestätigung zum Wiederverbinden erforderlich"
      },
      "reconciliation": {
        "ready": "Modul automatisch verifiziert.",
        "recovered": "Der unterbrochene Modulschutz wurde automatisch wiederhergestellt.",
        "factory_empty": "Dieses Modul scheint im Werkszustand zu sein und ist bereit für die Einrichtung.",
        "unreachable": "Das Modul hat die begrenzten Autorisierungsprüfungen nicht beantwortet.",
        "ambiguous": "Das Modul hat geantwortet, aber sein Zustand konnte nicht sicher eingeordnet werden.",
        "disable_completed": "Der unterbrochene Vorgang zum Deaktivieren des Schutzes wurde automatisch abgeschlossen.",
        "inventory_mismatch": "Das gespeicherte Fingerabdruck-Inventar passt nicht zu diesem registrierten Modul.",
        "credentials_required": "Das Modul kommuniziert, aber kein bekanntes Autorisierungs-Tupel authentifiziert.",
        "factory_with_templates": "Dieses Modul scheint im Werkszustand zu sein und enthält gespeicherte Fingerabdrücke, die geprüft werden müssen.",
        "factory_reconnect_required": "Das registrierte Modul nutzt die Werksautorisierung und erfordert eine Bestätigung zum Wiederverbinden.",
        "known_protected": "Das registrierte RUBISE-Autorisierungs-Tupel wurde authentifiziert.",
        "unsupported": "Die installierte Firmware unterstützt diesen Abgleich-Ablauf nicht.",
        "known_recoverable": "Ein gespeicherter Wiederherstellungs-Zugangsschlüssel wurde authentifiziert. Bestätige die Wiederherstellung, bevor du diesen Leser verwendest."
      }
    },
    "companion": {
      "unassigned": "Nicht zugewiesen",
      "assignedUser": "Zugewiesener RUBISE-Benutzer",
      "chooseUser": "Benutzer wählen",
      "status": {
        "ready": "Bereit",
        "notReady": "Nicht bereit"
      },
      "actions": {
        "disarm": "Unscharf schalten",
        "arm_home": "Zuhause scharf schalten",
        "arm_away": "Abwesend scharf schalten",
        "arm_night": "Nacht scharf schalten",
        "arm_vacation": "Urlaub scharf schalten",
        "arm_custom_bypass": "Mit benutzerdefinierter Umgehung scharf schalten"
      },
      "profiles": {
        "personal": "Persönlich",
        "notification_only": "Nur Benachrichtigung",
        "shared_alarm_interface": "Alarm-Panel"
      },
      "capabilities": {
        "supported": "Unterstützt",
        "unsupported": "Nicht unterstützt",
        "unknown": "Fähigkeit unbekannt"
      },
      "check": "Bereitschaft prüfen",
      "reason": "Bereitschaft: {{reason}}",
      "unassign": "Gerät-Zuweisung aufheben",
      "configure": "Sicherheit konfigurieren",
      "usageProfile": "Nutzungsprofil des Geräts",
      "actionOverrides": "Überschreibungen je Aktion",
      "dialogTitle": "Sichere Aktionen – {{name}}",
      "policies": {
        "inherit": "Globale Richtlinie erben",
        "secure_device": "Sichere Geräte-Genehmigung",
        "secure_device_with_pin_fallback": "Sicheres Gerät, mit PIN-Ersatz",
        "rubise_pin": "RUBISE-PIN"
      },
      "secureApproval": "Sichere Geräte-Genehmigung",
      "title": "Persönliche Companion-Geräte",
      "pinFallback": "PIN-Ersatz von RUBISE erlauben",
      "ready": "Die sichere Geräte-Genehmigung ist bereit.",
      "userSummary": "{{count}} zugewiesene Companion-Geräte",
      "userSummary_one": "{{count}} zugewiesenes Companion-Gerät",
      "saved": "Die Sicherheit des Companion-Geräts wurde gespeichert.",
      "notReady": "Die sichere Geräte-Genehmigung ist nicht bereit: {{reason}}.",
      "profileHelp": {
        "notification_only": "Erhält nur Benachrichtigungen und kann geschützte Aktionen nicht genehmigen.",
        "personal": "Ein Gerät, das von einem zugewiesenen Benutzer kontrolliert wird. Für die sichere Geräte-Genehmigung geeignet.",
        "shared_alarm_interface": "Eine gemeinsam genutzte Alarmsteuerung. Sie kann Benachrichtigungen erhalten, aber nicht einen einzelnen Benutzer für die sichere Genehmigung vertreten."
      },
      "empty": "Es sind keine Benachrichtigungsziele der Companion App registriert. Erkenne zuerst eines unter „Geräte“.",
      "sosUnchanged": "Das Bestätigen und Abschließen von SOS behält die bestehenden RUBISE-PIN- und Richtlinien für vertrauenswürdige Geräte; diese Einstellung erweitert die SOS-Befugnisse nicht.",
      "securityWarning": "Weise nur ein persönliches Gerät zu, das dieser Benutzer kontrolliert. Gemeinsam genutzte Alarm-Tablets und reine Benachrichtigungsgeräte können geschützte Aktionen nicht genehmigen.",
      "pinFallbackHelp": "Die vorhandene PIN-Aktion erzeugen, wenn die sichere Genehmigung nicht sicher angeboten werden kann. Bei einer Sicherheitsabweichung oder einem Replay gibt es nach dem Antippen der Schaltfläche nie einen Rückfall.",
      "secureApprovalHelp": "Erlaubt diesem persönlichen Gerät, nach der Geräte-Authentifizierung eine zulässige Benachrichtigungsaktion zu genehmigen. Die Freigabe gilt einmalig, ist kurzlebig und an dieses Gerät, diesen Benutzer, diese Aktion und diesen Vorfall gebunden.",
      "description": "Weise vertrauenswürdige Benachrichtigungsziele der Companion App RUBISE-Benutzern zu und lege fest, wie geschützte Alarmaktionen genehmigt werden. Der Zugangsdaten-Manager ist die maßgebliche Quelle für diese Sicherheitsbeziehung.",
      "defaultPolicy": "Standardrichtlinie für geschützte Aktionen"
    },
    "errors": {
      "haReaderAddFailed": "Der Leser von Home Assistant konnte nicht hinzugefügt werden.",
      "defaultsSaveFailed": "Die Standards für Zugangsdaten konnten nicht gespeichert werden.",
      "activityLoadFailed": "Die Aktivität der Zugangsdaten konnte nicht geladen werden.",
      "readerPolicySaveFailed": "Die Leserrichtlinie für Zugangsdaten konnte nicht gespeichert werden.",
      "readerRestoreFailed": "Der Leser für Zugangsdaten konnte nicht wiederhergestellt werden.",
      "enrollmentFailed": "Die Erfassung der Zugangsdaten konnte nicht abgeschlossen werden.",
      "bindingSaveFailed": "Die Leserzuordnung der Zugangsdaten konnte nicht gespeichert werden.",
      "haDiscoveryFailed": "Die Lesersuche in Home Assistant konnte nicht abgeschlossen werden.",
      "esphomeDiscoveryFailed": "Die Lesersuche in ESPHome konnte nicht abgeschlossen werden.",
      "policyTestFailed": "Der Test der Richtlinie für Zugangsdaten konnte nicht abgeschlossen werden.",
      "bindingRemoveFailed": "Die Leserzuordnung der Zugangsdaten konnte nicht entfernt werden.",
      "activityCleanupFailed": "Die Bereinigung der Aktivität der Zugangsdaten konnte nicht abgeschlossen werden.",
      "fingerprintPreviewFailed": "Die Vorschau des Fingerabdruck-Schutzes konnte nicht geladen werden.",
      "enrollmentStatusFailed": "Der Status der Erfassung der Zugangsdaten konnte nicht aktualisiert werden.",
      "fingerprintOperationFailed": "Der Vorgang zum Fingerabdruck-Schutz konnte nicht abgeschlossen werden.",
      "readerLifecycleFailed": "Die Änderung im Lebenszyklus des Lesers für Zugangsdaten konnte nicht abgeschlossen werden.",
      "alarm_not_disarmed": "Schalte den Alarm unscharf, bevor du einen Test startest.",
      "test_busy": "Es läuft bereits ein anderer Test oder eine Erfassung. Versuche es danach noch einmal."
    },
    "capability": {
      "untrusted": "Nicht vertrauenswürdig",
      "identity_only": "Nur identifizieren",
      "authentication": "Authentifizierung",
      "direct_action": "Direkte Aktion"
    }
  },
  "mqttReliability": {
    "queueDepth": "Nachrichten in der Warteschlange",
    "overflow": "Verworfene Nachrichten",
    "expired": "Abgelaufene Befehle",
    "duplicates": "Doppelte Befehle",
    "retainedState": "Gespeicherter Broker-Status",
    "retainedPolicy": "Gespeicherte Broker-Werte",
    "ignore": "Gespeicherte Werte ignorieren",
    "cleanup": "Ausstehende Topic-Bereinigung",
    "state_only": "Nur gespeicherten Status anzeigen",
    "trigger": "Gespeicherten Werten erlauben, Aktionen auszulösen"
  },
  "cameras": {
    "previewOff": "Automatische Vorschau aus",
    "genericMediaOnly": "Eine generische Kamera liefert Video, keine Erkennungsereignisse. Der Kamerastatus „idle“ zeigt weder Bewegung noch eine Person an. Füge eine Herstellerquelle oder ONVIF-Erkennungsquelle hinzu oder wähle unten eine vorhandene HA-Entität.",
    "availableDetectionSources": "Erkennungsquellen von Home Assistant",
    "chooseDetectionSource": "Erkennungsquelle wählen",
    "sameDevice": "Gleiches Gerät",
    "sameDeviceSources": "nicht zugeordnete Quellen an diesem HA-Gerät",
    "noPublishedSources": "Home Assistant hat keine Erkennungsentitäten veröffentlicht. Ein Kamerabild allein kann keine Personenerkennung liefern.",
    "catalogSafety": "Neue Quellen starten nur als Diagnose. Wähle eine genaue Personenquelle und eine Alarmzone, bevor du sie für den Alarm aktivierst.",
    "refreshPartial": "Die Änderung wurde möglicherweise gespeichert, aber der Kamerastatus konnte nicht aktualisiert werden. Aktualisiere die Seite, bevor du es erneut versuchst.",
    "snapshotSourceFailed": "Home Assistant konnte kein Standbild abrufen. Prüfe in Home Assistant die Standbild-URL oder die Stream-Quelle der Kamera.",
    "snapshotNotSupported": "Diese Kamera hat keine funktionierende Snapshot-Quelle. Konfiguriere in Home Assistant einen Standbild-Anbieter oder nutze ONVIF-Snapshots.",
    "attention": "Brauchen Aufmerksamkeit",
    "available": "Verfügbar",
    "unavailable": "Nicht verfügbar",
    "configure": "Konfigurieren",
    "save": "Speichern",
    "close": "Schließen",
    "onvif": {
      "password": "Passwort",
      "up": "Nach oben neigen",
      "zoom_in": "Hineinzoomen",
      "username": "Benutzername",
      "left": "Nach links schwenken",
      "zoom_out": "Herauszoomen",
      "right": "Nach rechts schwenken",
      "down": "Nach unten neigen",
      "port": "ONVIF-Port",
      "add": "Kamera hinzufügen",
      "topics": "Ereignis-Topics",
      "ptzAvailable": "PTZ verfügbar",
      "profiles": "Medienprofile",
      "test": "Verbindung testen",
      "select": "Diese Kamera verwenden",
      "ptzUnavailable": "Keine PTZ-Fähigkeit",
      "probeReady": "Verbindung bestätigt",
      "relink": "ONVIF-Kamera neu koppeln",
      "discover": "Lokale Kameras suchen",
      "title": "Direkte ONVIF-Kamera hinzufügen",
      "host": "Lokale IP-Adresse der Kamera",
      "name": "Anzeigename (optional)",
      "ptzControls": "Kamera schwenken, neigen und zoomen",
      "safeDefaults": "Ereignis-Topics starten nur als Diagnose. Wähle nach der Erfassung ausdrücklich einen Alarmeingang.",
      "clockProblem": "Die Uhr der Kamera geht falsch oder ist nicht lesbar, daher ignoriert RUBISE ihre Erkennungen. Stelle Datum und Uhrzeit der Kamera ein und prüfe dann eine Live-Erkennung.",
      "haTransportGuidance": "Öffne in Home Assistant Einstellungen > Geräte & Dienste > ONVIF > Konfigurieren. Probiere bei der Tapo C200 zuerst den RTSP-Transport UDP; in einem Test lieferte auch UDP-Multicast Personen-Ereignisse, TCP/HTTP dagegen nicht. Der RTSP-Transport steuert das Video, prüfe daher vor der Alarmnutzung für jede Kamera ein echtes Personen-Ereignis live."
    },
    "enable": "Aktivieren",
    "disable": "Deaktivieren",
    "exclude": "Ausschließen",
    "restore": "Wiederherstellen",
    "forget": "Vergessen",
    "reconcile": "Fähigkeiten aktualisieren",
    "lifecycle": {
      "managed": "Verwaltet",
      "disabled": "Deaktiviert",
      "excluded": "Ausgeschlossen"
    },
    "zone": "Zone",
    "destination": {
      "diagnostics": "Nur Diagnose",
      "ignore": "Ignorieren",
      "alert_only": "Nur Meldung",
      "alarm_sensor": "Alarmsensor"
    },
    "type": {
      "motion": "Bewegung",
      "occupancy": "Belegung",
      "sound": "Geräusch",
      "tamper": "Sabotage",
      "custom": "Eigene",
      "pet": "Haustier",
      "person": "Person",
      "vehicle": "Fahrzeug",
      "package": "Paket",
      "doorbell": "Türklingel",
      "intrusion": "Eindringen",
      "crying": "Baby weint",
      "glass_break": "Glasbruch",
      "scene_change": "Szenenwechsel",
      "line_crossing": "Linienüberschreitung",
      "health_problem": "Kameraproblem"
    },
    "title": "Kameras",
    "stopTest": "Test beenden",
    "alertOnly": "Nur Meldung",
    "working": "Wird bearbeitet …",
    "openCamera": "Kamera öffnen",
    "name": "Kameraname",
    "destinationLabel": "Verwendung in RUBISE",
    "add": "Kamera verwalten",
    "takeSnapshot": "Snapshot aufnehmen",
    "alarmSensors": "Kamerasensoren",
    "lastDetection": "Letzte Erkennung",
    "detectionType": "Erkennungstyp",
    "managed": "Verwaltete Kameras",
    "candidates": "Kameras von Home Assistant",
    "test": "Erkennungen testen",
    "group": {
      "home_assistant": "Kameras von Home Assistant",
      "onvif": "Direkte ONVIF-Kameras",
      "manual": "Generische / manuelle Kameras",
      "unavailable": "Nicht verfügbar / Reparatur nötig"
    },
    "discover": "Kameras suchen",
    "noMedia": "Keine Kamera-Entität",
    "detectionSource": "Erkennungs-Entität",
    "snapshotLoading": "Snapshot wird geladen",
    "addManual": "Kameraquelle hinzufügen",
    "sourceEventType": "Ereignistyp der Quelle",
    "onvifTopic": "ONVIF-Ereignis-Topic",
    "keepZone": "Aktuelle Zone beibehalten",
    "detections": "Erkennungskanäle",
    "mapTopic": "Als Diagnose hinzufügen",
    "testObserved": "Beobachtete Erkennungen",
    "addDetection": "Erkennungsquelle hinzufügen",
    "unknownTopics": "Nicht zugeordnete ONVIF-Topics",
    "snapshotAlt": "Snapshot der Kameraeinrichtung",
    "saved": "Kameraeinstellungen gespeichert.",
    "identity": "Stabile Quellenidentität",
    "empty": "Noch keine Kameras verwaltet.",
    "cameraEntity": "Kamera-Entität von Home Assistant (optional)",
    "errors": {
      "onvif_ptz_busy": "Eine andere PTZ-Bewegung läuft gerade.",
      "onvif_credentials_invalid": "Gib den Benutzernamen und das Passwort der Kamera ein.",
      "onvif_endpoint_invalid": "Gib einen gültigen lokalen ONVIF-Host und -Port ein.",
      "onvif_connect_timeout": "Die ONVIF-Kamera hat nicht rechtzeitig geantwortet.",
      "onvif_ptz_failed": "Der PTZ-Befehl ist fehlgeschlagen. Die Erkennung bleibt unberührt.",
      "onvif_endpoint_already_managed": "Dieser ONVIF-Endpunkt wird bereits von RUBISE verwaltet.",
      "sensor_binding_conflict": "Diese Entität ist bereits an einen anderen verwalteten Sensor gebunden.",
      "camera_zone_required": "Wähle eine Zone, bevor du diese Erkennung für den Alarm verwendest.",
      "camera_test_already_active": "Ein Test der Kameraerkennung läuft bereits. Beende ihn zuerst.",
      "onvif_discovery_failed": "Die ONVIF-Suche ist fehlgeschlagen; gib die Kameraadresse manuell ein.",
      "camera_detection_entity_missing": "Die Erkennungs-Entität ist in Home Assistant derzeit nicht verfügbar.",
      "onvif_probe_busy": "Es laufen zu viele Kamera-Verbindungstests. Versuche es gleich noch einmal.",
      "onvif_ptz_unsupported": "Dieses Kameraprofil unterstützt keine sichere kontinuierliche PTZ-Bewegung.",
      "camera_detection_source_conflict": "Diese Erkennungsquelle ist bereits einem anderen Kamerakanal zugewiesen.",
      "camera_save_failed": "Die Kamerakonfiguration konnte nicht gespeichert werden. Es wurden keine Änderungen übernommen.",
      "onvif_discovery_unavailable": "Die lokale ONVIF-Suche ist nicht verfügbar; gib die Kameraadresse manuell ein.",
      "onvif_connect_failed": "Es konnte keine Verbindung zur ONVIF-Kamera hergestellt werden. Prüfe Adresse und Zugangsdaten.",
      "camera_event_type_required": "Gib den genauen Ereignistyp der Quelle ein, bevor du dieses Ereignis für Meldungen oder Alarme verwendest.",
      "onvif_already_in_home_assistant": "Diese ONVIF-Kamera ist bereits in Home Assistant konfiguriert. Verwende stattdessen ihre HA-Entitäten.",
      "onvif_dependency_unavailable": "Die optionale ONVIF-Bibliothek konnte nicht installiert werden. Die Kameraerkennungen von Home Assistant bleiben unberührt.",
      "onvif_ptz_stop_failed": "Der PTZ-Stopp-Befehl ist fehlgeschlagen. Prüfe die Kameraposition; das Zeitlimit im Gerät sollte die Bewegung stoppen."
    },
    "onvifItem": "ONVIF-Ereignis-Item (genaue Eingabe, z. B. ishuman)",
    "snapshotPrivacy": "Diese Einrichtungsvorschau wird von RUBISE nicht gespeichert.",
    "error": "Der Kameravorgang konnte nicht abgeschlossen werden.",
    "snapshotUnavailable": "Home Assistant stellt für diese Kamera keinen Snapshot-Proxy bereit.",
    "forgetConfirm": "Diese Kamera und alle gespeicherten direkten ONVIF-Zugangsdaten vergessen?",
    "snapshotFailed": "Die Snapshot-Anfrage ist fehlgeschlagen; die Kameraerkennung bleibt unberührt.",
    "noDetections": "Keine Erkennungsquellen konfiguriert. Füge eine unterstützte Entität von Home Assistant hinzu.",
    "discoveryUnavailable": "Die Kamerasuche ist nicht verfügbar. Verwaltete Kameraerkennungen bleiben aktiv.",
    "intro": "Nutze Kameraerkennungen als Alarmsensoren und für Meldungen. Das Live-Video übernimmt Home Assistant.",
    "manualMediaNote": "Nur-Video-Quellen liefern keine Erkennungen. Verknüpfe für die Alarmnutzung einen Binärsensor oder eine Ereignis-Entität.",
    "monitor": "Überwachen",
    "manage": "Verwalten",
    "previous": "Zurück",
    "next": "Weiter",
    "seconds": "Sekunden",
    "off": "Aus",
    "detectedAt": "Erkannt",
    "capturedAt": "Aufgenommen",
    "refreshPreview": "Standbild aktualisieren",
    "noPreview": "Noch keine Vorschau",
    "captureFailed": "Aufnahme fehlgeschlagen",
    "eventStills": "Standbilder der Erkennung",
    "captureInterval": "Automatische Vorschau",
    "noEventStills": "Keine Standbilder der Erkennung",
    "captureQueued": "Standbild-Aufnahme eingereiht.",
    "eventStillAlt": "Standbild der Kameraerkennung",
    "captureOnDetection": "Bei dieser Erkennung ein Standbild aufnehmen",
    "actionsMore": "Weitere Aktionen",
    "overview": "Übersicht",
    "diagnostics": "Diagnose",
    "useForAlerts": "Sensor-Meldungen",
    "useForAlarm": "Alarmauslöser",
    "observedLive": "Live-Aktivität beobachtet",
    "inferredType": "Typ aus dem Namen abgeleitet",
    "advertisedOnly": "Verfügbar, noch nicht beobachtet",
    "addOrRepairSource": "Erkennungsquelle hinzufügen oder reparieren",
    "advancedSource": "Quellendetails und manuelle Zuordnung",
    "neverObserved": "Noch keine Erkennungsaktivität aufgezeichnet",
    "motionWarning": "Allgemeine Bewegung kann durch Insekten, Haustiere oder die Kameraempfindlichkeit ausgelöst werden. Prüfe echte Ereignisse, bevor du sie für den Alarm verwendest.",
    "access": "Mobiler Zugriff",
    "mobileControls": "Mobile Kamerasteuerung",
    "mobileAccess": "Wer diese Kamera ansehen darf",
    "mobileAccessModes": {
      "admin_only": "Nur Admins",
      "all": "Alle mobilen Profile",
      "restricted": "Nur ausgewählte Benutzer"
    },
    "mobileAccessAllow": "Erlaubte Benutzer",
    "mobileAccessMode": "Ansichtsrichtlinie",
    "mobileAccessDeny": "Ausgeschlossene Benutzer",
    "addCatalogDetection": "Aus Katalog hinzufügen",
    "addManualDetection": "Manuell hinzufügen"
  },
  "system": {
    "storageHealth": {
      "capacityUsage": "Speicher {used}; Wiederherstellung {recovery}; frei {free}",
      "capacityForecast": "Journalwachstum {daily}/Tag; Reserve reicht noch {days} Tage (ohne Rückgewinnung)",
      "capacityWarning": "Der Speicher könnte seine Journalreserve innerhalb von 7 Tagen erreichen.",
      "pendingMutations": "Ausstehend {count}; geschätzte Größe {bytes}"
    }
  },
  "backup": {
    "results": {
      "importFits": "Der Export passt in die Grenzen des Importers.",
      "importWarning": "Der Export liegt nahe an oder außerhalb der Grenzen des Importers, oder die Kompatibilität ist unbekannt.",
      "importNearLimit": "Der Export passt, liegt aber nahe an einer Größengrenze des Importers.",
      "importIncompatible": "Der Export erfüllt die aktuellen Grenzen oder das Schema des Importers nicht.",
      "importUnknown": "Die Kompatibilität des Exports ist unbekannt, weil das HTTP-Limit nicht verfügbar ist."
    }
  }
};
